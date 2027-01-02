# How the site works · for whoever maintains it

A static site (HTML, CSS, plain JavaScript) on GitHub Pages. No framework and no build step at run time:
the build scripts only regenerate data files, which are committed. Everything a page needs is in this repo,
except the optional services listed under [Outside services](#outside-services).

## The pages

| Page | What it is | Built from |
|---|---|---|
| `index.html` | Home | static HTML + the tool cards from `content/pages.js` |
| `n8n.html` | The n8n journey and its reference sections | sections (`content/sections/n8n.js`) + `assets/js/n8n-data.js`, `n8n-app.js` (types `journey`, `examples`, `terms`) + `journey.js` + the week files |
| `english.html` | The English journey and its reference sections | sections (`content/sections/english.js`) + `assets/js/english-data.js`, `english-app.js` (its own types) + `journey.js` + the week files |
| `python.html` | The Python journey, built like a tool page | sections (`content/sections/python.js`, `python-ref.js`) + `assets/js/code-app.js` + `journey.js` + the week files |
| `js.html` | The JavaScript journey, built the same way | sections (`content/sections/js.js`, `js-ref.js`) + `assets/js/code-app.js` + `journey.js` + the week files |
| `review.html` | Spaced review (FSRS), mistakes notebook, stats, backup | sections (`content/sections/review.js`) + `assets/js/review.js` |
| `lab.html` | Workflow viewer/checker, template search, playgrounds | sections + `assets/js/lab.js`, `assets/js/lab-expr.js` |
| `work.html` | Workplace English: 51 dialogue modules (A2 27, B1 24) with a quiz each and a 20-question exam per level; modules done go to the `done` store (`a2:<id>`, `work-exam:<level>`) | sections + `assets/js/work.js` (types `workmods`, `workexam`) |
| `speak.html` | Pronunciation, shadowing, dictation, work situations | sections + `assets/js/speak.js` |
| `prompts.html` | Prompt library, prompt course, my prompts | sections + `assets/js/prompts.js` |
| `sheets.html` | Printable cheat sheets | sections only |
| `errors.html` | The error messages of the four journeys in one list (track filter, search; `#errors?f=<track>&q=…`). The track pages point at it (`SITE.viewLink`) | sections (`content/sections/errors.js`) + `assets/js/errors.js`, reading `N8N_DATA.ERRORS`, `EN_DATA.ERRORS` and `python-ref.js` / `js-ref.js` |
| `library.html` | The libraries of the four journeys in one list (`#library?f=<track>&q=…`). «Read» marks stay in `n8n_plan_v2.lib`, `eng_plan_v1.lib` and the `done` store (`pylib:`, `jslib:`) | sections (`content/sections/library.js`) + `assets/js/library.js`, reading the four data files and `content/library/*.js` |
| `tips.html` | Computer and phone tips, checklists, shortcut sheets, glossary | sections only (`content/sections/tips*.js`) |
| `modules.html` | Topics the journeys share (Regex, SQL, Docker, Git, freelancing, and the wider engineering topics: networks, Linux, PowerShell, security, algorithms and so on), linked from week reading lists | sections (`content/sections/modules*.js`, type `module`) + `assets/js/modules.js`. A module may end with a short `quiz` (`{q, o, a, why}`, answered in place, not saved). An example with `run` (`py`, `node`, `sql`, `git`, `bash`, `pwsh`, `docker`, `compose`) was run when written and `out` is its output; after changing one run `node tools/check_modules.js` (add `--docker` for the Docker ones); SQL examples start from the tables of the SQL module, or from the section’s own `sqlSetup` |
| `progress.html` | «My achievements»: the four journeys read from the browser, a printable summary, a self-study badge per passed monthly exam | sections (`content/sections/progress.js`) + `assets/js/achieve.js` + the four outlines |

Runnable examples: `journey.js` adds a Run/Edit bar to any example with `run`, and calls the page's `runCode`; Node.js examples (`node: 1`) show a note on running them locally instead. On `python.html` that is `assets/js/pyrun.js` (Pyodide in a module worker: loads the libraries the code imports, 15 s limit, returns printed output and saved images) for Python, and a `sandbox="allow-scripts"` iframe for HTML/JavaScript. The lab's Python playground uses the same `pyrun.js`.

Every page loads, in this order: `i18n.js` → `<script>I18N.en('common-en', …)</script>` → `content/pages.js` → `config.js` →
`site.js` → `store.js` → `backup.js` → `speech.js` → `search.js` → `tools.js` → `shell.js` → (page data and app) → `plan.js` → `ui.js` → `account.js`.

Kept light on a phone:
- **English dictionaries** load on English pages only: `I18N.en(names…)` writes their `<script>` tags in place when the language is English (an Arabic page never downloads them). The jsdom tools swap the call for plain tags first (`tools/dicts.js`). A text kept from an Arabic page as `{ar: x, en: x}` is looked up again when shown in English. There is one dictionary, `common-en.js`, for the shared scripts and the static text of `index.html`; page data and section pages carry `{ar, en}`.
- **Supabase** (~200 KB) loads only for a saved session, an email link being opened, or the account window (`account.js: ready()`).
- **Folded sections are drawn when first opened**: `SITE.whenOpen(id, draw)` draws now if the section starts open, otherwise on its first opening (`ui.js` calls `SITE.opened(id)`; printing draws them all). The sections engine does this for every section (a section marked `eager: true` is drawn at once, for one that listens to another section, like «my prompts»); the journey apps for their terms, library, grammar, phrases and readings. The Python and JavaScript terms files load when their section opens.
- **Card lists** (the `cards` type) show 24 cards and «show more»; long card grids use `content-visibility:auto`.
- Generated week and terms files are written without indentation.
- «و» right before a Latin word gets a narrow no-break space on screen (Arabic pages only, `i18n.js`), because «وSQL» reads like «gSQL» in the Arabic fonts. The source text is unchanged.

## The shared pieces

| File | Job |
|---|---|
| `assets/js/i18n.js` | Arabic/English switch. `T()`, `TF()`, `TDEEP()` translate Arabic source text through the dictionaries; `{ar, en}` values pick the language directly. `I18N.bi(s)` gives `{ar, en}` for a dictionary string. |
| `content/pages.js` | **The list of pages.** The top menu (one dropdown per group in `SITE_GROUPS`), the footer, the home page cards and the search all read it. |
| `assets/js/site.js` | The base of the shell: frame guard, bilingual text and escaping helpers, small markdown, copy, script loading, deep link parameters (`#section?q=…`), events, file download, the page list. Everything of the shell is on `window.SITE`; the files below add to it and load right after it, in this order. |
| `assets/js/store.js` | Safe writes to the browser, the synced stores, mistakes notebook, `SITE.addCard` (put a card in the review), activity, streak and heatmap. |
| `assets/js/backup.js` | Backup export and import, and the reminder. |
| `assets/js/speech.js` | English speech through the browser’s voices. |
| `assets/js/search.js` | Site search (Ctrl+K or `/`) over `assets/data/search-<part>.js`. |
| `assets/js/tools.js` | `SITE.dialog()`, the learner’s own n8n (`SITE.n8n`: `base/setBase/ping/open/call`), «open in VS Code» (`SITE.openInEditor(code, ext, name)`: downloads the file, then `vscode://file/<downloads folder>/<name>`; or vscode.dev by paste) and the session data meter (`SITE.netPage/netSession/netAdd`: resource timing, plus what the code-runner’s workers report through `sandbox.js`). |
| `assets/js/shell.js` | Menu and footer from `content/pages.js`, sections drawn when first opened (`SITE.whenOpen`), links to the shared views, giscus comments, GoatCounter, service worker registration. Deep links are followed by `ui.js` (`?m=<id>` opens a module or lesson, `sheets.html#sheets?f=<track>` filters the sheets). |
| `assets/js/sections.js` | Builds a page from data (see below). |
| `assets/js/ui.js` | The settings menu (text size, light/dark, data used), collapsible sections, following deep links (fills a section's search box or finds the card), the back-to-top button, and the keyboard shortcuts (`?` lists them; `G` + letter opens a page, `[` `]` move between days, `T`, `U`, `L`, `+`/`−`). |
| `assets/js/journey.js` | The 48-week engine (12 months; months 1–3 intensive with 180-minute days and the «intensive hour»): unlock rules, day view, tests, exams, certificate. Emits `journey:change` / `journey:attempt`, records wrong answers with `SITE.mistake()`, opens `#journey?w=5&d=2`. |
| `assets/js/plan.js` | The daily plan (`SITE.plan`): study minutes (counted while a page is visible and used), pace (`site_pace`: intense 180 / normal 120 / light 45 min → daily goal and expected finish), a daily reminder as a repeating calendar event (.ics), each journey's progress read from the browser (`summary(id)`: weeks passed, current week and day, passed exams), the first-day card on a journey a learner has not started (instead of empty stats), today's goal bar, «continue where you stopped» and the 4-question journey quiz on the home page, and the «read more» fold of a long page intro on phones. |
| `assets/js/account.js` | Optional sign-in by email link (Supabase) and sync of the journey progress, test attempts and every `SITE` store. |
| `sw.js` | The offline app. Generated by `tools/build_sw.js`: the shared shell (~300 KB) is kept on the first visit; each page's data when it is first used; everything (with all 192 weeks) when the learner presses «Download the whole site» on the review page. |

### Stores (the data a learner creates)

`SITE.get(key)`, `SITE.setItem(key, id, item)`, `SITE.removeItem(key, id)`, `SITE.items(key)`.
A store is a map `{id: {…, at}}` in `localStorage` under `site_<key>`. A removed item stays as `{del: 1, at}`,
so removals sync too. Merging keeps the newer `at` per id (`SITE.merge`).

The synced keys are `SITE.SYNC_KEYS`: `srs` (review schedule), `mistakes`, `lab` (solved challenges),
`links` (project links),
`prompts` (my prompts), `fav` (starred cards), `speak` (best scores), `done` (finished lessons).
To sync a new store, add its key there — `account.js` does the rest (table `user_store`, one row per key).

Other keys: `journey_<track>_v1` (journey progress, synced as `progress`), `eng_plan_v1` / `n8n_plan_v2`
(the reference sections), `site_activity`, `site_review_log`, `site_review_prefs`, `site_lab_draft`,
`site_lang`, `site_zoom`, `site_open_<page>`, `eng_voice`. The backup (review page) exports all of them.

## Pages built from sections

A tool page is an HTML shell (generated from `tools/page.template.html`) plus a content file that adds sections:

```js
SECTIONS.add({
  page: 'prompts',            // the page id (content/pages.js)
  id: 'library',              // the section id = its link: prompts.html#library
  order: 1,
  kind: 'pr',                 // optional: put the items in the site search (see KINDS in search.js)
  title: { ar: '…', en: '…' },
  nav: { ar: '…', en: '…' },  // optional short name for the section bar
  desc: { ar: '…', en: '…' }, // small markdown: `code`, **bold**, [link](https://…), lists
  type: 'cards',              // cards | lessons | sheets | a type a page script adds
  // …the type's own fields
});
```

### Built-in types

**`cards`** — searchable cards with category tabs and favourites.
Section fields: `cats: [{id, t}]`, `items`, optional `searchHint`, `saveLabel` (shows a button that emits `sections:save`).
Item fields: `id`, `cat`, `lvl` (`b`/`i`/`a`), `t`, `body`, `code` (text to copy; `{{name}}` becomes a box to fill —
n8n expressions such as `{{ $json.x }}` are left alone), `vars: {name: {ar, en}}`, `tip`, `bad` + `badWhy`
(a weak version to compare), `links: [{t, url}]`, `tags`, `rtl`.

**`lessons`** — numbered lessons, one open at a time, with a «done» mark (store `done`).
Item fields: `id`, `t`, `min`, `body`, `example` (shown as code), `try`, `links`. Optional section field `doneLabel: {ar, en}` replaces the «I finished this lesson» text (e.g. for checklists).

**`sheets`** — printable sheets. Item fields: `id`, `t`, `sub`, `groups: [{t, rows: [[code, meaning]]}]`. `track` (n8n, python, js, english, tools) feeds the filter; all sheets are sections of `sheets.html` (`content/sections/sheets*.js`), and a track page points there with type `sheetlink`.

### A page type of your own

```js
SECTIONS.type('mytype', function(el, sec){ el.innerHTML = '…'; });
```

Put it in `assets/js/<page>.js` and list that file in the page's `scripts` in `content/pages.js`.
Use `SITE.B('عربي', 'English')` / `SITE.L({ar, en})` for text, so no dictionary work is needed.

The lab's types live in `assets/js/lab.js`: `workflow`, `templates`, `playground` and `n8nlocal` (the exercises on the learner's own n8n: each item has `path`, `start` and `sol` — the nodes after a Webhook, written as `{set}`, `{code}` or `{if, yes, no}` — and `cases: [[body, expected fields]]`; `LAB.exWorkflow(item, 'start'|'sol')` turns it into n8n workflow JSON). The format is described at the top of that section in `content/sections/lab.js`.

## Adding a new tab (a page)

```bash
npm run new:page -- tools-x "أدوات جديدة" "New tools"
# → tools-x.html, content/sections/tools-x.js (one example section), and its entry in content/pages.js
```

1. Edit `content/sections/tools-x.js` (and the `desc` of its entry in `content/pages.js`).
2. `npm run build` (search index + offline list), then `npm test`.
3. Add its checks to `tools/smoke_pages.js` (the `checks` object) if it has its own interactions.

After changing `tools/page.template.html`, rewrite every tool page with `node tools/new_page.js --all`.

## Build, test, release

| Command | Does |
|---|---|
| `npm run build` | Builds the week files from `content/<track>/src`, the search index (one file per journey, plus one for the other pages: `assets/data/search-*.js`) and the review deck (`assets/data/deck.js`), the sharing tags of every page + `sitemap.xml` (`tools/build_meta.js`), and `sw.js` |
| `npm test` | Old pages in both languages (jsdom), journey rules, content validation, every lab challenge against its solution (Python through the local `python`), every runnable example of the Python and JavaScript journeys (`tools/test_python_examples.js`; `tools/test_web_examples.js` runs browser examples in jsdom, Node.js/TypeScript examples with your Node, and parses the shown snippets), the tool pages and the search |
| `npm run release` | Bumps `?v=` on every page (`tools/bump_version.js`), builds, tests |
| `npm run links` | Checks every external link → `tools/links-report.md` (also runs every Monday on GitHub) |
| `npm run a11y` | Accessibility audit (axe-core) of every page in Chrome; fails on any serious or critical violation (it was brought to zero on 2026-09-30) |
| `npm run e2e` | Opens every tool page in a real Chrome (Playwright): Python, SQL, workers, the offline app, the template search, phone layout; screenshots in `tools/e2e-shots/` |
| `npm run test:n8n` | Imports every «n8n on your computer» exercise (solution and starter) into a throw-away real n8n (`N8N_BIN=<n8n command>`, own folder and port), publishes them, and POSTs every case with the site's Origin: answers, CORS headers, and that no starter already passes. `N8N_TEST_PORT=5678 N8N_KEEP=1` keeps it running to try the lab page against it. Not in `npm test` (needs n8n) |
| `npm run new:page` | See above |
| `npm run i18n:missing` / `i18n:apply` / `i18n:build` | Dictionary work for Arabic strings in the shared scripts and `index.html` (see README) |

GitHub Actions: `.github/workflows/test.yml` runs the build (it fails if the generated files are not committed)
and the tests on every push; `links.yml` checks the links weekly.

**Release checklist:** `npm run release` → look at the pages locally (`npm run serve`) → commit → push to `main`
(GitHub Pages publishes it in about a minute).

## Outside services

| Service | Used for | When |
|---|---|---|
| Supabase (`config.js`) | Optional accounts and sync | only after sign-in |
| cdn.jsdelivr.net | Luxon (expressions), Pyodide (Python), the TypeScript compiler (hash checked), loaded only inside the sandboxed runner | only when a page runs that language |
| api.n8n.io | Template search | only when searching templates |
| The browser's speech recognition (Google in Chrome) | Clarity practice (speech to text) | only when you press 🎙 |
| giscus.app (`config.js`) | Comments as GitHub Discussions | only when a discussion box is opened |
| GoatCounter (`config.js`) | Visit counts, no cookies | only when a code is set (empty by default) |
| The learner's own n8n (`localhost`, `127.0.0.1` or `*.app.n8n.cloud`) | The lab's «n8n on your computer» tests and «open in my n8n» | only when the learner uses them; straight from the browser |

## Security

- **Script preloading** (`tools/build_preload.js`, part of `npm run build`): every page lists its own scripts as `<link rel="preload" as="script">` in the head. The inline `I18N.en()` call (document.write) stops the browser's look-ahead, so without the hints the scripts downloaded one by one (tips.html: 30 files, 6.8 s on a slow phone → 2.8 s). They still run in page order.
- **Content-Security-Policy** in every page (`tools/build_csp.js`, part of `npm run build`): scripts only from this site, the page's own inline scripts by hash, and giscus (sql.js, which runs on the lab page itself, is served from `assets/js/vendor/sqljs`, never a CDN); connections only to this site, the services below, and the learner's own n8n on `localhost`/`127.0.0.1`/n8n Cloud (`SITE.n8n.setBase` refuses any other address); no plugins, no `<base>`, forms post only here. A new outside service must be added there.
- **Learners' code runs isolated.** Python (Pyodide), TypeScript (`assets/js/tsrun.js`), tests (`assets/js/vtrun.js`, a small copy of Vitest written for this site), the lab's JavaScript/expressions and the HTML/JS examples run in `run.html` inside `<iframe sandbox="allow-scripts">` (`assets/js/sandbox.js` → `assets/js/runhost.js`). The frame has no origin of its own, so the code can't read localStorage (progress, the sign-in session), IndexedDB, cookies or the offline cache. Never add `allow-same-origin` to it. The frame of a page example or page drill also has `allow-forms`, so that a form fires its `submit` event there; `run.html` says `form-action 'none'`, so no form in it can send anything.
- **Everything from outside is text.** Pasted workflow JSON, template API answers, synced stores, imported backups and the URL hash go through `esc()` / `S.inline()`; workflow positions and sizes are coerced to numbers before they reach the SVG.
- `npm run security` (`tools/xss_fuzz.js`, also in CI) fills every store, the URL hash, the search box, a pasted workflow and the template API with HTML/JS payloads on every page in both languages, fails if anything runs or becomes markup, and checks that the runner can't reach the site's storage.
- **Not inside another site's frame.** GitHub Pages can't send `X-Frame-Options`, so `site.js` hides a page that another origin puts in a frame and shows a link that opens it in its own tab (the claude.ai copy, `window.SITE_EMBED`, is exempt). `npm run e2e` checks it.
- **One origin, three sites.** `micro4tricks-ai.github.io` also serves Mihrab and Rozma, which share this origin's localStorage and Cache Storage. Each site's worker must delete only its own caches; this one deletes only `site-<version>`. A separate domain would separate the storage too.
- Supabase: row-level security on every table; each user can read and write only their own rows, at most 40 stores of < 2 MB and 10 MB in all.
- How to report a problem privately: [SECURITY.md](../SECURITY.md).

## Things that must stay true

- Arabic is the source text; every visible string has English too (`npm test` fails on Arabic left in English mode).
- Only free or official resources are linked; no copied book content; examples are written for this site.
- Secrets never go in the repo. The Supabase key in `config.js` is the public (publishable) key; row-level security protects the data.
- No age-group pages.
