# Accounts (Supabase)

Accounts are optional. The site works fully without them; with `assets/js/config.js` empty, the account button doesn't appear.

## What is stored

| Table | Row | Who can read it |
|---|---|---|
| `progress` | one per user and track (`english`, `n8n`, `python`, `js`): the same JSON the browser keeps (`done`, `answers`, `tests`) | only that user |
| `test_attempts` | one per test attempt: `test_id` (`wNN-test`, `wNN-skip` for a skip test under 85%, `mN-exam`, `final-exam`), `score`, `total`, `answers`, `taken_at` | only that user |
| `user_store` | one per user and store key (`srs`, `mistakes`, `lab`, `prompts`, `fav`, `speak`, `done`, `links`): a map `{id: {…, at}}` | only that user |

Signed-in users can delete their account and all its rows from «My account» (the `delete_my_account` function). Row-level security is in [`supabase/schema.sql`](../supabase/schema.sql). The anon key in `config.js` is public by design; it can't read anyone's rows.

## How sync works (`assets/js/account.js`)

1. Sign-in sends a sign-in link to the email (and a one-time code once custom SMTP is set up). No passwords.
2. After sign-in, the page reads the user's `progress` row for its track and **merges** it with the browser's copy: anything done on either device stays done, and every test attempt from both is kept (see `JOURNEY.mergeProgress`).
3. The merged copy is saved in the browser and uploaded. New test attempts are also added to `test_attempts`, once each.
4. Later changes upload about 2 seconds after they happen, and again when the tab comes back into view or the connection returns. If the server can't be reached, the page keeps working and says so in the account dialog.
5. On every page (the tool pages too) the `user_store` rows are read, merged item by item with the browser's stores (the newer `at` wins; removals are kept as `{del: 1}`), and only the rows that changed are written back. See `SITE.merge` in `assets/js/site.js`. The `user_store` table was added on 2026-09-30; until it exists, the journey still syncs and the stores stay local.

## The live project

- Organization `micro4tricks`, project `developer-journey`, ref `ilppscstjzmrxqkeybfi` (region eu-central-1, free plan), created 2026-12-22 with the whole of `supabase/schema.sql`. It replaces the first project (`ndlqwuzqkwbddtsfzyak`), which no longer exists: accounts made before that date sign in again with the same email, and the progress kept in the browser uploads by itself.
- Site URL and redirect URLs must be set in the dashboard as below (step 3): sign-in emails point at `localhost` until they are.
- The key in `config.js` is the **publishable** key (`sb_publishable_…`), which is safe in the browser.
- Email templates can't be edited on the built-in sender, so the sign-in email has a **link** (no code). The dialog accepts a code too, for when custom SMTP with a `{{ .Token }}` template is added.

## Setting up the project

1. Create a project named `developer-journey` (free tier, region Frankfurt) in the `micro4tricks` organization.
2. SQL editor → run `supabase/schema.sql`.
3. Authentication → URL configuration:
   - Site URL: `https://micro4tricks-ai.github.io/learn-n8n-english/`
   - Redirect URLs: `https://micro4tricks-ai.github.io/learn-n8n-english/**` and `http://localhost:8000/**` for local testing.
4. Authentication → Email templates → "Magic link": include both the code and the link, for example:

   ```html
   <h2>Your sign-in code</h2>
   <p style="font-size:24px;letter-spacing:4px"><b>{{ .Token }}</b></p>
   <p>Or <a href="{{ .ConfirmationURL }}">sign in with this link</a>.</p>
   ```

5. Project settings → API: copy the project URL and the anon (publishable) key into `assets/js/config.js`.
6. The built-in email sender allows only a few emails per hour. For real traffic, add custom SMTP (Authentication → SMTP settings).

## Checking row-level security

With two test accounts, A and B: sign in as B, then run `client.from('progress').select('*')` in the browser console — it must return only B's rows, and inserting a row with A's `user_id` must fail.
