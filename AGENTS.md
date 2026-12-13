# Rules for AI coding tools

The owner is not a programmer and maintains this project only through AI tools. This file is the safety net.

## How the site is built
1. A static site (HTML, CSS, plain JavaScript) on GitHub Pages. No framework, no build step at run time.
2. Sources are in `content/` and `assets/js/`; `npm run build` regenerates data files, which are committed.
3. Journey weeks: edit `content/<track>/src/` (and `quiz/`, `intensive/`), never `weeks/`.
4. Tool pages are data: `content/sections/<page>.js`, listed in `content/pages.js`.
5. All four journey pages are section pages with `{ar, en}` data. Only the shared scripts and `index.html` use a dictionary (`tools/i18n/`, built into `assets/js/common-en.js`).
6. Optional accounts use Supabase (`supabase/schema.sql`); without them everything stays in the browser.
7. `sw.js` is the offline app, generated.
8. CI runs the build and the tests on every push; the site deploys only when they pass.
9. Details: `docs/ARCHITECTURE.md`, `docs/CONTENT.md`.

## Never
- Add `allow-same-origin` to the code-runner iframe: learner code could read progress and the sign-in token.
- Edit generated files (`content/*/weeks`, `content/*/terms.js`, `assets/data`, `sw.js`, `assets/js/common-en.js`, the CSP / meta / preload blocks in HTML): the next build overwrites them.
- Delete or reorder `practice`, `quiz` or `test` items in a published week, or move the right answer: saved progress is stored by position. Add at the end.
- Put a secret in the repo. Only the Supabase *publishable* key is allowed.
- Add a third-party script or host without updating `tools/build_csp.js`, `docs/ARCHITECTURE.md` and `content/sections/privacy.js`.
- Weaken or delete a test to make it pass.
- Change the backup app id `learn-n8n-english`: old backups would be rejected.
- Call a record or badge an accredited certificate, or promise a CEFR level or «expert».

## Commands
- Content fix: edit the source → `npm run build` → `npm test` → `node tools/check_quiz.js`.
- New page: `npm run new:page -- <id> "<عربي>" "<English>"` → edit the section file → `npm run build && npm test`.
- UI text change in the shared scripts or `index.html`: `npm run i18n:missing` → `node tools/apply_translations.js <file.json>` → `npm run i18n:build`.
- Release: `npm run release` → look at it with `npm run serve` → commit.

## Before every commit
- `npm run build && npm test` passes (check the exit code, not just the last lines), and generated files are committed.
- Both languages checked, phone width checked, no Arabic left in English mode.

## Working with the owner
- Work on a branch and open a pull request. Do not push to `main`.
- Explain each change in simple, non-technical Arabic: what changed, why, what could break, and how to undo it (`git revert <commit>`).
- Arabic in the interface is simple Modern Standard Arabic; lessons, tips, prompts, cheat sheets, workplace English, speaking practice and Lab tasks are plain Modern Standard Arabic too (no dialect, except quoted speech and sample data).
