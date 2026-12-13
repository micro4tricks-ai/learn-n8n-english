-- Supabase project "developer-journey": optional accounts for the learning site.
-- progress:      one row per user and track, the same JSON the browser keeps in localStorage.
-- test_attempts: every weekly/monthly test attempt (score, answers, time), kept as a log.
-- Row-level security: every user reads and writes only their own rows.

create table if not exists public.progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  track text not null check (track in ('english', 'n8n', 'python', 'js')),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, track)
);

create table if not exists public.test_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  track text not null check (track in ('english', 'n8n', 'python', 'js')),
  test_id text not null check (char_length(test_id) <= 40),
  score int not null check (score >= 0),
  total int not null check (total > 0 and score <= total),
  answers jsonb not null default '[]'::jsonb,
  taken_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, track, test_id, taken_at)
);
create index if not exists test_attempts_user on public.test_attempts (user_id, track, test_id);

-- tracks: the allowed journeys (re-run safely on an existing database when a journey is added)
alter table public.progress drop constraint if exists progress_track_check;
alter table public.progress add constraint progress_track_check check (track in ('english', 'n8n', 'python', 'js'));
alter table public.test_attempts drop constraint if exists test_attempts_track_check;
alter table public.test_attempts add constraint test_attempts_track_check check (track in ('english', 'n8n', 'python', 'js'));

alter table public.progress enable row level security;
alter table public.test_attempts enable row level security;

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "own attempts read" on public.test_attempts;
create policy "own attempts read" on public.test_attempts
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "own attempts insert" on public.test_attempts;
create policy "own attempts insert" on public.test_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);

-- keep the progress JSON a sane size (a full 48-week journey is well under 1 MB)
alter table public.progress drop constraint if exists progress_size;
alter table public.progress add constraint progress_size check (pg_column_size(data) < 1000000);

-- user_store: the site's other synced stores (review cards, mistakes notebook, lab, prompts, favourites,
-- speaking scores, finished lessons), one row per user and store key. Each `data` is a map {id: {…, at}};
-- the browser merges item by item (newer `at` wins), so edits from two devices both survive.
create table if not exists public.user_store (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null check (key ~ '^[a-z][a-z0-9_-]{0,31}$'),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.user_store enable row level security;
drop policy if exists "own store" on public.user_store;
create policy "own store" on public.user_store
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
alter table public.user_store drop constraint if exists user_store_size;
alter table public.user_store add constraint user_store_size check (pg_column_size(data) < 2000000);

-- hardening (2026-10-03): least privilege and per-user limits.
-- Visitors who are not signed in (anon) get nothing; signed-in users keep only what the site uses
-- (row-level security still decides which rows). TRUNCATE, TRIGGER and REFERENCES are never needed from the browser.
revoke all on public.progress, public.test_attempts, public.user_store from anon;
revoke truncate, trigger, references on public.progress, public.test_attempts, public.user_store from authenticated;
revoke update, delete on public.test_attempts from authenticated;   -- the attempts log is append-only
alter table public.test_attempts drop constraint if exists test_attempts_answers_size;
alter table public.test_attempts add constraint test_attempts_answers_size check (pg_column_size(answers) < 20000);
-- one account can't fill the database: at most 40 store keys and 5000 test attempts.
-- Only a NEW row counts: an upsert of a row that already exists (every sync) is never blocked.
create or replace function public.limit_store_rows() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.user_store where user_id = new.user_id and key = new.key)
     and (select count(*) from public.user_store where user_id = new.user_id) >= 40 then
    raise exception 'too many stores for this user';
  end if;
  return new;
end $$;
create or replace function public.limit_attempt_rows() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.test_attempts where user_id = new.user_id and track = new.track and test_id = new.test_id and taken_at = new.taken_at)
     and (select count(*) from public.test_attempts where user_id = new.user_id) >= 5000 then
    raise exception 'too many test attempts for this user';
  end if;
  return new;
end $$;
drop trigger if exists user_store_limit on public.user_store;
drop trigger if exists test_attempts_limit on public.test_attempts;
drop function if exists public.limit_rows();
revoke all on function public.limit_store_rows() from public, anon, authenticated;
revoke all on function public.limit_attempt_rows() from public, anon, authenticated;
create trigger user_store_limit before insert on public.user_store for each row execute function public.limit_store_rows();
create trigger test_attempts_limit before insert on public.test_attempts for each row execute function public.limit_attempt_rows();

-- hardening (2026-10-05): a ceiling on how much one account can sync in total. Each store is already < 2 MB and
-- an account has at most 40, which still allowed ~80 MB per account; a real learner syncs well under 1 MB.
-- The check counts the account's other stores plus the new value, so normal syncs (upserts) are never blocked.
create or replace function public.limit_store_total() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  if (select coalesce(sum(pg_column_size(data)), 0) from public.user_store where user_id = new.user_id and key <> new.key)
     + pg_column_size(new.data) > 10000000 then
    raise exception 'too much synced data for this user';
  end if;
  return new;
end $$;
revoke all on function public.limit_store_total() from public, anon, authenticated;
drop trigger if exists user_store_total on public.user_store;
create trigger user_store_total before insert or update on public.user_store for each row execute function public.limit_store_total();

-- delete_my_account(): the signed-in user removes their own synced data and sign-in (the «Delete my account» button).
-- SECURITY DEFINER so it can reach auth.users and the append-only attempts log; it only ever touches auth.uid().
create or replace function public.delete_my_account() returns void
  language plpgsql security definer set search_path = '' as $$
declare uid uuid := (select auth.uid());
begin
  if uid is null then raise exception 'not signed in'; end if;
  delete from public.progress where user_id = uid;
  delete from public.test_attempts where user_id = uid;
  delete from public.user_store where user_id = uid;
  delete from auth.users where id = uid;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
