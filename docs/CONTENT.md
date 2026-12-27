# Writing a week

Each track (`n8n`, `english`, `python`, `js`) has 48 weeks over 12 months: months 1–3 are an intensive start (about 3 hours a day), then about 2 hours a day. A week is one file, `content/<track>/weeks/wNN.js`, loaded only when a learner opens that week.

You don't edit `weeks/` by hand. You write the source in `content/<track>/src/wNN.js` and build it:

```bash
node tools/build_weeks.js n8n            # or english / python / js — writes weeks/, terms.js and outline ready[]
node tools/build_weeks.js n8n --check    # validate only
```

A source is a Node module (`module.exports = { level, title, goal, days }`, with `const B = (ar, en) => ({ ar, en })` for texts). It has the same shape as the week file below, plus shortcuts that pull shared content so it stays consistent with the rest of the page:

| In the source | Becomes |
|---|---|
| `words: ['webhook', …]` | the bank entry (n8n glossary / English vocabulary) with its meaning and example |
| `words: [{ t, m: B(…), ex }]` | a new word; it's also added to `content/<track>/terms.js` so it shows in the glossary |
| `learn: ['g:<heading>']` (English) | a grammar rule from the page: heading, explanation, wrong → right |
| `read: ['lib:<title>']` or `{ lib, what }` | a library entry (from the page data or `content/library/<track>.js`) |
| `read: [{ t, url, what: B(…) }]` | a direct link (`https://…`, or a page of this site like `python.html#journey`) |

Python and JavaScript weeks have no word bank: every word is written as `{ t, m, ex }`. A `learn` item's example can carry extra fields:

| Field | Means |
|---|---|
| `run: 1` | Python that runs on the page (Pyodide); `stdin: '…'` feeds `input()` |
| `run: 'html'` / `run: 'js'` | runs in a sandboxed frame; `html: '…'` is the page a `js` example works on |
| `err: 1` | the example fails on purpose (the checker expects an error) |
| `show: 1` | shown only, never run (needs a file, a key or a server) |
| `lang: 'html' / 'css' / 'js' / 'text'` | a snippet that isn't Python (`js` snippets must parse) |
| `node: 1` (JavaScript track) | a Node.js script, run by the checker as `main.mjs` in a fresh folder; `files: { name: text }` are written next to it, `stdin` feeds it, `err: 1` must fail, `net: 1` is skipped with `--offline` |
| `node: 1, ts: 1` | the same as TypeScript (`main.ts`, types stripped by Node 23.6+) |
| `lang: 'ts' / 'jsx'` | TypeScript or JSX shown only |

`npm test` runs every `run: 1` example in a fresh folder with your Python (`PYTHON=path/to/python` to pick one; examples whose libraries aren't installed are skipped), every `run: 'js'` example in jsdom and every `node: 1` example with your Node. `node tools/run_week_examples.js N` runs one week's examples. In sources, regex escapes are written `\\d` (the build stops on a single backslash).

The build stops when a word is already taught in another week of the same track, a reference isn't found, or a bank entry has no English.

Months 1–3 of the n8n, English and Python journeys also have an «intensive hour» per week in `content/<track>/intensive/wNN.js` (extra deep-dive examples, marked ⚡ on the page).

## The full standard (`std: 2`)

A week is shown as «complete» on the map when its source says `std: 2` and `checked: 'YYYY-MM-DD'` (the day its facts were
checked against the official docs). `node tools/test_content.js` then refuses the week unless it holds all of this:

| Where | Needs |
|---|---|
| each study day | 4+ `learn`, 5+ `practice` each with `see` (what the learner should see) or `out` (the exact output), 3+ `drills`, 6+ `quiz` of which 2+ are typed or order questions, every `why` a real sentence (40+ characters) |
| day 6 | a test bank of 40+ (each attempt draws 15) with 8+ typed or order questions, `doneIf` (5+ checks of the project), `solution` (and `solutionCode`), `pitfalls` (3+ usual mistakes), optional `data` (test data to copy) |

Weeks that are not there yet say so on the page. Upgrade them in order, from week 1. `content/n8n/src/w01.js` (its days are in
`w01/`, helpers in `lib.js`) is the model.

Extra fields: a `learn` item may carry `trap` (a common mistake). Wrong options must not be shorter than the right one as a
habit: `node tools/check_quiz.js` reports it.

### Question kinds (`quiz` and `test`)

| Kind | Shape |
|---|---|
| multiple choice | `{ q, o: [4 options], a: index, why }` |
| typed | `{ k: 'text', q, accept: ['every right answer'], why }`; case and repeated spaces are ignored, `cs: 1` keeps the case, `sp: 0` ignores every space (code). The answer must not need Arabic typing. |
| order | `{ k: 'order', q, o: [3–7 steps in the right order], why }`; the page shuffles them |

### Drills: graded practice inside a day (`drills`)

Saved as `done['dr<dayKey>_<position>']`; a day is done only when all of them pass.

| `kind` | Fields | Checked by |
|---|---|---|
| `js` / `py` | as a code exercise below (`input` = an n8n Code node body) | the page's runner |
| `expr` | `starter`, `solution`, `cases: [{ input: [json…], expect }]` (or `match`: a regex) — two cases stop a fixed answer | the practice evaluator `assets/js/lab-expr.js` |
| `json` | `starter`, `solution`, `expect` (the value it must parse to) | `JSON.parse` |
| `cmd` | `solution`, and `accept: [whole commands]` or `re: [regex sources that must all match]`; optional `out` (what the terminal would print, shown after a pass). Spaces are collapsed and a copied prompt sign is dropped | a string comparison in the page |
| `cron` | `solution`, `fire: ["YYYY-MM-DD HH:MM"…]` (1+) and `skip: […]` (2+): the times it must and must not run. Five fields with `*`, lists, ranges, steps, the names MON… and JAN…, 7 = Sunday; both day fields restricted means either one fires, as in cron | a matcher in the page (`X.cronCheck`) |
| `n8n` | `id`, `path`, `t`, `start`, `sol`, `cases: [[body sent, fields the reply must hold]]` — the spec of `assets/js/n8n-wf.js` | the learner's own n8n; `npm run test:n8n` runs every solution on a real n8n |
| `ping` | `task` only | passes when the learner's n8n answers |

The node specs of an `n8n` drill (`start` and `sol` are lists of them, chained after the Webhook): `{ set: [[name, value, type]] }`, `{ code }`, `{ http: { method, url, query, body, headers, full } }` (`full`: Never Error + Include Response Headers and Status), and `{ if: [left, operation, right, type], yes: spec, no: spec }`.

More specs: `{ if: [left, op, right, type], yes, no }` where `yes` and `no` are one spec or a list (a chain, which may hold another If); `{ respond: 201 }` — a Respond to Webhook node answering with that status code and the first incoming item (the drill then needs `respond: true`, which sets the Webhook to «Using 'Respond to Webhook' Node»); `{ hmac: [value, secret] }` — a Crypto node (HMAC-SHA256, hex) writing to `data`. A case may carry the status code the reply must have: `[body, reply fields, 422]`; without one the reply must be a success. `N8N_ONLY='^(w5|w6)' npm run test:n8n` checks only the drills whose id matches.

Also: `{ set: […], keep: true | { except: 'a, b' } | { only: 'a, b' } }` turns on Include Other Input Fields; `{ code, all: true }` is a Code node in Run Once for All Items; `{ merge: 'append' | { by: 'field' | ['input 1 field', 'input 2 field'], join: 'enrichInput1' }, side: [specs] }` is a Merge whose input 1 is the chain so far and whose input 2 is the `side` chain, which also starts at the Webhook.

Branching specs (week 11): an If takes one condition or a list of them, `{ if: [[left, op, right, type], […]], any: true }` (AND, or OR with `any`); `{ switch: [[left, op, right, type, 'output name'], [[cond], [cond], 'output name']], outs: [spec or chain per rule], fallback: spec }` is a Switch in Rules mode (a rule may hold several conditions, all of which must hold; `fallback` turns on Fallback Output = Extra Output); `join: spec | [chain]` on an If or a Switch brings every branch back into one node (the same input; a Merge takes each branch on its own input); `{ splitOut: 'body.lines' }` and `{ aggregate: 'lines' }` (All Item Data into that field) split a list and gather it again; `merge: 'position'` is Combine By Position.

HTML spec (week 15): `{ extractHtml: 'body.html', values: [[key, css selector, 'text' | 'html' | 'attribute' | 'value', attribute name, return array]] }` is an HTML node, Extract HTML Content, reading a JSON field. Measured on n8n 2.42.5: without Return Array a value is the first match only; no match gives `""` (or `[]`); Text wraps a long text with a new line at about 80 characters, so a `<script type="application/ld+json">` is read with the `'html'` return value (then JSON.parse); `new URL()` exists neither in the Code node nor in expressions; blocks returned as HTML, split out and read by a second HTML node give rows.

Loop spec (week 16): `{ loop: 2, body: [chain] }` is a Loop Over Items node with that Batch Size; the `body` chain hangs on its loop output and its last node is wired back into the loop, and the chain goes on from the done output. Measured on n8n 2.42.5: 5 items in batches of 2 run the body three times, and the done output carries what the body returned for every batch.

`py` drills are also offered in the n8n journey from week 16 (n8n.html loads `pyrun.js`); they run in the page through Pyodide and in the tests on the local Python 3. Measured on n8n 2.42.5 installed with npm on Windows: a Code node set to Python fails with "Python runner unavailable: Virtual environment is missing from this system", and a workflow holding an Execute Command node fails with "Unrecognized node type", so the week teaches Python as a service called through the HTTP Request node. Also measured: a request to `http://localhost:<port>` of a uvicorn service fails with `connect ECONNREFUSED ::1:<port>` while `http://127.0.0.1:<port>` works; the built-in pagination returns one item per page; "Response Is Empty" does not stop on a body such as `{"quotes": []}`.

Weeks 17 to 20 (the AI month) add no drill kind and no engine spec: their drills are the code standing around a model (prompt building, output checks, gates, tool contracts, JSON-RPC shapes), so they need no model to run. What was measured with local models (Ollama, a 3B chat model and an embedding model) on n8n 2.42.5 is written at the top of each day file, and the lessons say which parts follow the documentation instead.

Week 21 (Docker and a VPS) was run for real on 2026-12-27 with Docker 29.10.1 and the official image: a single container with and without a volume, a compose project of n8n 2.42.5 + postgres:16, and Caddy 2.10 in front of it with the site name `localhost`. Facts the lessons rely on: the tag `latest` gave n8n 3.7.6 that day while the course runs on 2.42.5, so every example pins the tag; n8n 2.42.5 prints a notice with Postgres 16 asking for 17 or newer (17 itself was not run); `/healthz/readiness` answers 503 while the database is away. Not run, and said so in the lessons: a rented server (day 4 follows the documentation of Ubuntu, OpenSSH, ufw and Docker), and a real domain with a public certificate. When a later week is rewritten on a newer n8n, re-check these before repeating them.

Week 22 (security and backups) was run for real on 2026-12-27 in throw-away compose projects. Facts the lessons rely on: `n8n audit` prints three reports (credentials, nodes, instance) and its JSON is preceded by notice lines; a credential is one encrypted text in `credentials_entity`; a dump restored with the same key works, and with another key n8n does not start ("Deployment key 'signing.hmac' cannot be read with this instance encryption key"); an upgrade 2.42.5 → 3.7.6 took the `migrations` table from 286 to 424 rows, and returning the tag alone let the old code start on the newer database, so the lesson teaches restoring the pre-upgrade dump as the only real way back; with `EXECUTIONS_DATA_SAVE_ON_SUCCESS=none` the execution row is marked deleted but its data was still in `execution_data` 15 to 20 seconds later. Not run, and said so: users and two-step verification, a custom `NODES_EXCLUDE`, a cron job and an off-server copy on a real server, the pruning variables. The week project receives names, dates and sizes only: no lesson asks the learner to send a real secret to a Webhook.

Week 23 (queue mode, monitoring, the API, custom nodes, performance) was run for real on 2026-12-27 in throw-away containers, with `valkey/valkey:8.1` as the Redis server. Facts the lessons rely on: in queue mode the main logs "Enqueued execution" and the worker "Worker finished execution"; with no worker a call gets no reply and the execution waits with the status `new`; a scheduled heartbeat workflow is executed by a worker, so it proves the whole chain; the public API answers 401 to a wrong key and 403 to a key lacking the scope; one workflow measured in five shapes showed per-item steps (an Edit Fields expression, a Code node in Run Once for Each Item) taking 70 to 88 seconds for 100,000 items against about 3 seconds for a Code node in Run Once for All Items. Not run, and said so: building a custom node (it needs npm downloads; day 4 reads real descriptions from `n8n export:nodes` instead, and week 37 builds one), an outside monitoring service, several mains. js drill tests are synchronous: no existing drill awaits, so the cursor-pagination drill takes a synchronous `fetchPage`.

Week 24 (freelancing and the capstone) is about work with people, so its rules are about honesty rather than measurement: no market price, income figure, success rate or client review is given or invented; every number is the learner's own or an example of arithmetic labelled as one; the contract lesson is a list to review with someone qualified and says it is no legal advice; the progress record on this site is called a training record, never an accredited certificate, and the word "expert" appears only as something not to claim. Its drills still run for real (the case-study check, the proposal check, the quote, the handover pack, the order lines), and the month capstone ("the order desk") is checked on a real n8n with both limits tested from both sides. Weeks 25 onward keep these rules for anything said about clients, prices or results.

Week 25 (design patterns and workflow architecture, the start of month 7) was run for real on 2026-12-27. Facts the lessons rely on: a sub-workflow must be published to be called ("Workflow is not active and cannot be executed."); only the inputs defined on its trigger reach it, and a wrong input type fails in the calling node before it runs; "Run once for each item" gives one execution of the service per item; a thrown error rises to the caller with the service's message; with Wait For Sub-Workflow Completion off the calling node returns the caller's own items; `$vars` on a Community instance is an object with no keys; workflow static data is saved for published executions, and 20 calls at the same moment lost 18 of its updates, so the lessons keep it for one writer and put counters in the database; two sessions claiming jobs with `FOR UPDATE SKIP LOCKED` never took the same row, and without it the second waited for the first. The engine has no spec for calling a sub-workflow or for Postgres, so the week project builds its stages as nodes of one workflow handing one envelope from one to the next, and the sql drill claims jobs without the locking clause (the page's SQL engine is not Postgres).

Week 26 (advanced data: files, merging, aggregation, big data) was run for real on 2026-12-27 on the official image 2.42.5. Facts the lessons rely on: a file on an item is metadata (`binary.data.data` was the text `filesystem-v2`), the bytes sitting under `/home/node/.n8n/storage/workflows/<id>/executions/<n>/binary_data/`; CSV written by Convert to File starts with a BOM, and read back at the defaults every value is a text and the first key is `\uFEFFid` unless `enableBOM` is on; `fromLine` makes that line the header. Merge v3.2 on four orders and three customers: append 7, keep matches 3, keep everything 5, enrich input 1 4, keep non-matches 2, by position 3 (wrong customer on order 3), all combinations 12; keys match character by character; a repeated key on input 2 emits the order twice; nothing matching emits zero items. Summarize names its fields `sum_amount`, `count_id`, `unique_count_customerId`; the sum of a missing field and of numbers written as text is 0 with no error, and max of texts compares as text. Remove Duplicates keeps the first of each key. Memory (peak of the container, idle about 800 MiB, a published workflow called through its Webhook): 100,000 small items 1.4 s and 875 MiB, 1,000,000 14.5 s and 2617 MiB, 2,000,000 32.5 s and 4086 MiB, 5,000,000 killed the n8n process ("JavaScript heap out of memory", exit code 134, the container stopped, the caller's connection dropped); 100,000 items through Loop Over Items by 1000 took 20.3 s and 1293 MiB (slower and heavier than straight through); 1,000,000 rows as 100 sub-workflow pieces each returning one summary took 16.7 s and 1592 MiB, the database growing 122 MB because the pieces' executions were saved; one Code node summing 1,000,000 rows without building items took 0.2 s. NOT run, and said so in the lessons: binary data kept in memory, pruning of binary data, a raised heap limit, a container memory limit, a piece workflow with saving turned off, queue mode. The numbers are from one machine: the lessons tell the learner to measure their own. The week project `sales-rollup` (guard, enrich by a unified key, rollup with shares, reconciliation) runs on real nodes.

Week 27 (reliability) was run for real on 2026-12-27 on the official image 2.42.5 and postgres:16. Facts the lessons rely on: the error item of an HTTP Request node carries `error.message`, `error.code` and, when the service answered, `error.status` (a timeout: "timeout of 1000ms exceeded" with ECONNABORTED and no status; a closed port: ECONNREFUSED; a 500: ERR_BAD_RESPONSE with status 500; a 429: status 429 with a message holding no number, "Try spacing your requests out using the batching settings under 'Options'"), so lessons classify by status and code, never by the message. With no Timeout option the node waited a 5 s server out; a workflow timeout of 2 s answered the Webhook's caller HTTP 500 "There was a problem executing the workflow"; an unhandled node failure answers HTTP 500 {"message":"Error in workflow"}. A server recording an order before a 3 s reply, called with a 1 s timeout and three tries, recorded three orders while the caller saw three timeouts. Retry On Fail retried a 404 three times, ignored Retry-After, and capped at 5 tries (maxTries counts every try). A hand-built loop (Never Error + full response, attempt from `$runIndex + 1`, If, Wait back to the call) gave up on a 404 after one call and waited the Retry-After. A Remove Duplicates node (processed in previous executions) on the key cut three orders to one, but answered the repeat HTTP 500 "No item to return was found". `INSERT … ON CONFLICT (key) DO NOTHING RETURNING key` returned a row once, then none; a claiming `UPDATE … WHERE id = … AND status = 'new' RETURNING id` likewise. A hand-built circuit breaker (threshold 3, cool-down 5 s, state in static data, calls one after another) answered in about 0.05 s while open instead of about 1.1 s, reopened after a failed half-open trial and closed after a passing one. NOT run, and said so in the lessons: a real payment provider's idempotency header, a broker's dead-letter queue, the breaker's state in a table under concurrent calls, jitter on a real crowd, a first execution failing after its key was recorded. The week project `delivery-desk` (guard, classify, decide, Switch with a fallback to quarantine) runs on real nodes.

Week 28 (testing, versions, environments, the month 7 project) was run for real on 2026-12-27 on the official image 2.42.5 and in a scratch Git repository. Facts the lessons rely on: a test runner built as a workflow (cases, an HTTP Request with Never Error and the full response, a comparing Code node) answered {"cases":4,"passed":4,"failed":0} on a sound workflow and 1 passed / 3 failed on a deliberately broken one, HTTP 200 both times, and the case "zero" passed on the broken version; pinned data was ignored by a production call and by "n8n execute", and "pinData" is a key of the exported file; `$env` in an expression or a Code node fails with "access to env vars denied" at the defaults and works with N8N_BLOCK_ENV_ACCESS_IN_NODE=false (`process` is never defined in a Code node); an exported workflow names a credential by id and name and holds no secret, and the same file sent each instance's own value where the credential id was the same; export is ONE line by default, 92 lines with --pretty, one file per workflow named by id with --separate, and --backup is all three; two exports with no change are identical; a one-line code change shows as 5 insertions and 5 deletions in the pretty file (jsCode, active, versionId, activeVersionId, versionCounter); importing over a published workflow logs "Deactivating workflow", and a restart before publishing leaves the Webhook at 404; "n8n publish:workflow" has no effect on a running instance ("Changes will not take effect if n8n is running"); after import + publish + restart there was no answer for about 5 s, the first Webhook answer came at 7 to 9 s, and in three polled runs of four the OLD version answered first (one reply in two runs, about 10 s in another) before the new one (answering by 18, 8, 9 and 10 s); version ids are per instance ("Version … not found for workflow …" with another instance's id), and "publish:workflow --id --versionId" with an id of the same instance rolls back; one compose.yaml with two env files gives two isolated projects with their own volumes. NOT run, and said so in the lessons: n8n's Evaluations, the paid source-control and environments feature, a remote Git host and pull requests, updating a workflow through the API, a deploy changing database tables, pinned data inside the editor. The month project `release-gate` (guard, check, decide, Switch whose fallback is the rollback) runs on real nodes.

Week 29 (CRMs and sales systems, the start of month 8) was prepared on 2026-12-27 WITHOUT any CRM account (creating one needs the owner), and every lesson says so. What was run for real: a small CRM model on postgres:16, and n8n 2.42.5's own node descriptions. Facts the lessons rely on: the CRM nodes' resources (HubSpot: company, contact, contactList, deal, engagement, ticket; Pipedrive: activity, deal, dealProduct, file, lead, note, organization, person, product; Salesforce and Zoho CRM likewise); HubSpot contact has "upsert" and no "create", Pipedrive person has "create", "search" and "update" and no "upsert"; the HubSpot Trigger and the Pipedrive Trigger are webhook nodes (18 events on the first, deal.propertyChange among them), the Salesforce Trigger is a polling node; a UNIQUE index on lower(email) with INSERT … ON CONFLICT (lower(email)) DO UPDATE … RETURNING id, (xmax = 0) AS inserted kept one row for two letter cases (inserted t, then f), and a plain insert of a third case threw "duplicate key value violates unique constraint"; serial ids skip numbers after conflicting or failed inserts (1, then 5, 6, 7); COALESCE in the update list keeps a filled field, and a column left out of the list (the first source) is never overwritten; ON CONFLICT (domain) DO NOTHING RETURNING id returns no row the second time; a foreign key refuses a deal for a missing contact and the deletion of a contact owning a deal; a CHECK refuses a stage outside the list; a one-statement round robin (FOR UPDATE SKIP LOCKED, clock_timestamp()) gave Sara, Omar, Sara with a third, inactive person never picked; a stage move guarded by the stage it leaves and written with its history returned a row once and none the second time; open deals idle more than 7 days came back and a won one did not; GROUP BY shows no line for an empty stage; the win rate with NULLIF is empty when nothing is closed and "division by zero" without it; a last-write-wins guard (WHERE mirror.updated_at < EXCLUDED.updated_at) returned no row for an older write. NOT run, and said so in the lessons: any call to a real CRM, its stage ids and payloads, its rate limits, two assignments racing against the round-robin statement, two systems with different clocks. Every number in the examples comes from four invented deals and says nothing about real sales; no figure is given for what scoring does to sales. The week project `lead-desk` (guard, clean, score with reasons, assign, Switch whose fallback is the refusal) runs on real nodes.

Week 30 (e-commerce, payments and webhook signatures) was prepared on 2026-12-27 WITHOUT any shop, payment-gateway or carrier account (creating one needs the owner) and with no real payment, and every lesson says so. What was run for real, on the official image 2.42.5 and postgres:16. Facts the lessons rely on: the Webhook node's Raw Body option keeps the parsed `body` and adds a binary property `data` holding the exact bytes (49 for the spaced sample); the Crypto node (Action HMAC, Binary File on, property `data`) over those bytes gave a valid signature for a compact, a spaced and an Arabic body and a different one for a tampered body; the same HMAC over `JSON.stringify($json.body)` was INVALID for the spaced body (42 bytes rewritten against 49 signed) and for `100.0` (rewritten as `100`); `require('crypto')` in a Code node is refused by default ("Module 'crypto' is disallowed") and works with `NODE_FUNCTION_ALLOW_BUILTIN=crypto`; the node descriptions list 152 events on the Stripe Trigger, 59 topics on the Shopify Trigger and 12 events on the WooCommerce Trigger (created, updated, deleted, no "paid"). In Postgres: `(19.99::float8 * 100)::text` is `1998.9999999999998`, so money is whole numbers in minor units; a status move guarded by the state being left moves 0 rows on a repeat or a forbidden move; a payment inserted twice with a unique provider reference lands once; a guarded stock decrement with two concurrent buyers for the last item gave one row to the first and, after waiting, 0 rows to the second; reservations make the available equal stock minus reserved; a refund guarded by the sum of earlier refunds inserted nothing past what was paid; a FULL OUTER JOIN reconciliation gave four verdicts (matched, amount_mismatch, missing_at_provider, unknown_to_us) where the totals were 16500 against 15100; a ledger is corrected with an opposite line. NOT run: any provider's real signature scheme (its header, signed content, encoding, time), payloads, fees or settlement reports — the lessons send the learner to the provider's documentation, and what goes into a client's books is their accountant's decision. The week project `payment-desk` (verify, match, decide; the Switch's fallback is the refusal, answering with no reason) passed its 12 cases on a real n8n; in it `signatureValid`, `order` and `seenEvents` arrive in the request as a test stand-in for the Crypto node and the two tables, and the project text says so.

Week 31 (WhatsApp, email and messaging at scale) was prepared on 2026-12-27 WITHOUT any WhatsApp Business account, Meta app or mail-provider account (creating one needs the owner); no WhatsApp message was sent and no mail left the computer, and every lesson says so. What was run for real, on the official image 2.42.5 and postgres:16. Facts the lessons rely on: the Send Email node 2.1 into a local SMTP sink sent the headers From, To, Subject (an Arabic subject as `=?UTF-8?B?…?=`), Message-ID, Date (+0000), MIME-Version and a folded Content-Type `multipart/alternative`, with a text/plain and a text/html part; by default the HTML part (not the text part) ends with "This email was sent automatically with n8n", the option Append n8n Attribution turning it off; a BCC address is in `RCPT TO` and in no header; the node's Options are Append n8n Attribution, Attachments (Inline), Attachments (File), CC Email, BCC Email, Ignore SSL Issues (Insecure) and Reply To — no custom headers, so no `List-Unsubscribe` (the SendGrid, Mailgun and Microsoft Outlook nodes offer custom headers; Gmail, Brevo and AWS SES do not); an accepted message returns `accepted`, `rejected`, `response` ("250 2.0.0 queued as 1"), `envelope` and `messageId`; a recipient refused with 550 or 451 fails the node with "Can't send mail - all recipients were rejected: 550 5.1.1 no such user" (or "… 451 4.7.1 try again later"), an address that is no address with "No recipients defined"; two recipients of whom one is refused make the node SUCCEED with the refused one in `rejected` and `rejectedErrors`; On Error = Continue (regular output) leaves a failed item as `{ "error": … }` alone, the error output keeping the input fields; Loop Over Items (batch 4) with a 2-second Wait sent 10 messages at +0, +2.1 and +4.2 seconds and answered after 6.4 seconds, each message on its own SMTP connection; the Crypto node's HMAC over a text equals Node's own, and a signed unsubscribe link answered `unsubscribed` (twice the same) for the right token and `invalid_link` for another address, another list or no token. From the node descriptions: the WhatsApp Business Cloud node (base URL graph.facebook.com/v13.0) has the message operations send, sendAndWait and sendTemplate (the default), seven send types, "max 4096 characters" for the text body, and the media operations mediaUpload, mediaUrlGet and mediaDelete; the WhatsApp Trigger allows one trigger per Facebook app, lists ten "Trigger On" kinds and offers messageStatusUpdates (all, deleted, delivered, failed, read, sent). In Postgres: an outbox with UNIQUE (campaign, recipient, channel) queued 10 then 12 recipients into 12 rows (the new ids being 21 and 22: a serial id is no counter); a claim with FOR UPDATE SKIP LOCKED gave worker B its rows after about 0.3 s while worker A held its own for 4 s (about 3.3 s without SKIP LOCKED), with no shared row either way; a status rank guard moved 1 row for `read` and 0 for a late `delivered` or an unknown id; a suppression list keyed by the lower-cased address kept one row for three inserts and left 7 of 9 queued rows to send; the 24-hour window, quiet hours with AT TIME ZONE (08:59 hold, 09:00 send, 20:59 send, 21:00 hold), a cap of 2 marketing messages in 7 days, and campaign numbers with FILTER and NULLIF (5 accepted, 3 delivered, 60.0%, NULL for an empty campaign). Public DNS read on that date: gmail.com `v=spf1 redirect=_spf.google.com` with DMARC `p=none`, n8n.io with three includes ending `-all` and DMARC `p=reject`, example.com `v=spf1 -all` with DMARC `p=reject`. NOT run: any call to Meta or a mail provider, a template's approval, limits, prices, DKIM signing, inbox placement, late bounces, real statuses or incoming messages; WhatsApp's rules (permission, the 24-hour window, templates) are Meta's as documented when written, the bulk-sender rules Google's, and nothing in the week is legal advice — the lessons send the learner to the provider's documentation and the client's legal adviser. How `failed` is treated against the other statuses, the retry waits (15, 30, 60 minutes), the quiet hours (9 to 21) and the cap (2 in 7 days) are the course's design choices, stated as such. The week project `message-desk` (address, gate, kind, decide; the Switch's fallback blocks) passed its 16 cases on a real n8n; it sends nothing, and the contact's state arrives in the request as a test stand-in for the tables, as the project text says.

Week 32 (documents, OCR and the month 8 project) was prepared on 2026-12-27 and 28 on a machine with NO OCR program and NO vision model (a download needs the owner), so no OCR and no vision model was run and the lessons quote no accuracy, speed or price for them; no HTML-to-PDF converter and no e-signature provider was run either, and every lesson says so. What was run for real, on the official image 2.42.5, postgres:16 and a local Ollama 0.40.19 with the text model qwen2.5:3b, on sample PDFs made locally with PyMuPDF. Facts the lessons rely on: a multipart field `file` arrives at the Webhook as the binary property `file` (fileName, mimeType, fileExtension, fileSize as a text, bytes as a number); the Crypto node (Hash, SHA256, Binary File) adds the hash to the json and its output item carries NO binary, so a node after it fails with "This operation expects the node's input data to contain a binary file 'file', but none was found [item 0]" (the file goes to two branches joined by a Merge, Combine by position; or Extract From PDF runs first with Keep Source = Both, which keeps the binary); Extract From PDF on a text invoice returns numpages, numrender, info, text and version, the text keeping the lines and collapsing every run of spaces to one; on a scanned PDF it returns NO error and an empty text; on a mixed file numpages 2 and the text of the text page only; with Join Pages off `text` is an array with one entry per page (lengths [257], [0], [257, 0]); Max Pages limits the entries, numpages staying the real count; a locked PDF gives "No password given", a wrong password "Incorrect Password", a text file named .pdf "Invalid PDF structure."; an Arabic text PDF made with PyMuPDF came back as presentation forms with the spaces between words lost and some letters wrong, normalize('NFKC') repairing the letters' forms only (one file from one tool, stated as such); the same invoice saved again has the same text and another SHA256. Field extraction through an HTTP Request to Ollama /api/chat with a JSON schema in `format` and temperature 0 gave the same right answer three times (9.3 s the first time, then 2.9 s); an invoice printed with a wrong total had the wrong number copied and the rule "subtotal + vat = total" caught it; on an EMPTY text the model answered in the right shape with two INVENTED lines ("Product A", "Product B"). A Wait node resumed on a webhook call gives `$execution.resumeUrl` = …/webhook-waiting/<execution id>?signature=<64 hex>; a POST resumes once, a second POST answers 409 ("The execution … has finished already."), a missing or wrong signature 401 ("Invalid token"), and the resume still works after n8n restarts. The HTML node (Generate HTML Template) does NOT escape the values expressions put in; Convert to File (Convert to Text File, File Name x.html) gives the binary property `data` with the type text/plain; none of Convert to File's operations makes a PDF; the same input generates the same SHA256, one changed character another one at the same size. In Postgres: a UNIQUE fingerprint stops the same file twice and a UNIQUE (supplier, invoice_no) stops the saved-again copy; statuses move under a guard and a CHECK list; corrections are counted with FILTER and IS DISTINCT FROM (the sample of twelve review lines is made up for the query, not a measured rate); an archive with a UNIQUE path and a keep_until date (the periods are examples, not law). NOT run: any OCR, any vision or cloud model, n8n's own AI nodes for this task, a converter, a signature provider, a review screen, and how long a Wait may last; nothing in the week is legal advice. Day 3 is titled "Extraction with a model" (not "with a vision model") for that reason. The review limits (10,000.00, one in twenty), the 20-character page limit and the retention months are the course's design choices, stated as such. The month 8 project `paid-order-desk` (verify, document, message, decide; the Switch's fallback refuses with no reason) passed its 15 cases on a real n8n — the real run also caught a mistake in its own sample data (lines summing to 600 against a total of 690 with no tax field), fixed by adding `vatMinor`; it has no side effects, the signature verdict, the order and the contact arriving in the request as a test stand-in, as the project text says.

Week 33 (multi-agent systems and memory, the start of month 9) was measured on 2026-12-28 with ONE small local model (qwen2.5:3b through Ollama 0.40.19, temperature 0) on a handful of questions, on the npm n8n 2.42.5 (AI Agent 3.1, AI Agent Tool 3, Code Tool 1.3, Simple Memory and Postgres Chat Memory 1.3) and postgres:16; every lesson calls these observations, not rates. Facts the lessons rely on: Ollama's prompt_eval_count for the same system message and question was 53 with no tools, 246 with 2, 471 with 6 and 1307 with 20 (first run about 0.6, 0.9, 1.2 and 3.2 s; the identical request again about 0.3 s), while n8n's tokenUsageEstimate said 41 for the 2-tool and the 6-tool agent alike (it counts the messages, not the tool definitions); one agent with six tools made 2 model calls per question, including a two-part question answered completely with both tools called in one step; a fixed router (one Basic LLM Chain call, an If, one specialist agent) made 3; an orchestrator with two AI Agent Tool specialists made 4, returned the order answer shorter than its specialist's (the total and the date dropped), and sent the whole two-part question to the orders specialist only, the customer being told returns information was not available; model time for the order question was 2.2 s (one agent, 6 tools), 1.7 s (2 tools), 1.5 s (router) and 3.7 s (orchestrator), and 7.6 s for a first call with the model not loaded; a Code Tool with no input schema was called with an invented argument name and failed ("query is not defined [line 2]") while the execution stayed "success" and the agent asked the customer for the order number again; Simple Memory with Context Window Length 1 / 2 / 3 gave 66 / 104 / 127 estimated prompt tokens on the fourth message and recalled the name and city only with 3; with the history present (123 tokens) the model REFUSED "What is my name and where do I live?" as personal information; Simple Memory forgot across two executions (a new process each), Postgres Chat Memory remembered and created `n8n_chat_histories` (id, session_id, message jsonb; one row per message), another session key not knowing it; facts placed in the system message answered in one call; an orchestrator's intermediateSteps hold the specialist's name, the input and its answer, not the specialist's own tool calls. NOT run: any cloud model or price (the prices in the drills are example numbers), Redis / MongoDB / Zep / Xata memory, a vector-store memory, streaming, an outside tracing service, alerts on real traffic. The cures proposed for what failed (agent cards with a "does NOT know" list, an output contract of `name: value` lines and `not_my_area`, checks on the trace) and the limits (8 tools for one agent, 5 for a specialist, a window of at most 10) are the course's design rules to be tried on the learner's own model, stated as such. The week project `agent-desk` (shortcut, budget, plan, decide; the Switch's fallback blocks) asks no model and passed its 13 cases on a real n8n; the classification, cache, usage and facts arrive in the request as a test stand-in, as the project text says.

File specs (week 14): `{ toFile: 'csv' | 'xlsx' | 'toJson' | 'toText' …, options: { delimiter, headerRow, fileName, sheetName … }, source: 'field' }` is a Convert to File node (`source` is the text field of 'toText'; the file lands in `binary.data`), and `{ fromFile: 'csv' | 'xlsx' | 'fromJson' | 'text' | 'pdf' …, options: { delimiter, enableBOM, includeEmptyCells, sheetName … } }` an Extract from File node reading it. Measured on n8n 2.42.5: Convert to CSV writes a BOM and Extract From CSV keeps it in the first column name unless `enableBOM` is set; CSV values come back as text and empty cells are dropped unless `includeEmptyCells`; XLSX keeps the types.

Error specs (week 12): any node spec takes `onError: 'continue'` (On Error = Continue) or `onError: 'errorOutput'` with `error: spec | [chain]` wired to the node's second output, and `retry: [max tries, wait in ms]` (Retry On Fail); `{ stop: 'message' }` is a Stop and Error node (the webhook then answers 500 `{"message":"Error in workflow"}`, so such a case names its status: `[body, { message: 'Error in workflow' }, 500]`).

The project of a week may be checked the same way: day 6 carries `check: { id, path, t, sol, cases }` (no `start`: the learner builds it). The page shows the cases with «صحّح كل الحالات», saved as `done['pj<dayKey>']`; `npm run test:n8n` runs `sol` on a real n8n.

`css` (n8n journey): `html` (the snippet searched, shown to the learner), `starter`, `solution` (selectors), and optionally `attr` (compare that attribute of the picked elements instead of their text). The learner's selector must pick the same elements as the solution's, in order. It runs with DOMParser in the page and jsdom in the tests, so no script in the snippet ever runs.

`sql` (n8n journey): `schema` (a list of SQL statements building the practice database, with a CREATE TABLE), `starter`, `solution`; optional `verify` (a SELECT run after the learner's statement, for INSERT / UPDATE / CREATE TABLE drills), `after` (statements run before `verify`, each allowed to fail: the rows a constraint must refuse) and `ordered` (compare the rows in order; by default only when the solution has ORDER BY). It runs on sql.js (SQLite) in the page, on a fresh database per check, so teach the SQL that reads the same in Postgres. The page needs `'wasm-unsafe-eval'` in its policy (tools/build_csp.js gives it to n8n.html; tools/test_content.js checks it).

All kinds but `ping` need `task` and `hints`. `node tools/test_exercises.js` runs every solution (it must pass) and starter (it must not).

## Code exercises: `content/<track>/exercises/wNN.js` (python, js, n8n)

Code the learner writes under the week and grades with «تحقّق». The file exports a list; the build copies it into the week as `exercises`.

```js
const B = (ar, en) => ({ ar, en });
module.exports = [ {
  task: B('…', '…'),                 // names the function, or gives the exact output
  starter: 'def total(prices):\n    pass\n',
  check: { test: 'assert total([1, 2]) == 3, "total([1, 2]) -> 3"' },   // or { out: '3' }
  hints: [B('…', '…'), B('…', '…')],   // opened one at a time
  solution: 'def total(prices):\n    return sum(prices)\n'              // shown after a pass or three attempts
} ];
```

- `check.out` compares what was printed (trailing spaces ignored). `check.test` is code run after the learner's: Python `assert`, JavaScript `expect(got, want, label)` and `assert(value, label)` (both may `await`).
- Python: `stdin` feeds `input()`. It runs in Pyodide, so standard library only: no files you did not write, network, threads, processes or `asyncio.run`.
- JavaScript runs in a worker: no DOM, `fetch`, `require` or `import`. Ask for pure functions. With `input: [{ json: … }]` the code is an n8n Code node body (`$input`, `$json`, `items`, and its `return` is `result` in the test).
- A pass is saved by position (`done['exwNN_0']`): add new exercises at the end. Passing counts for no unlock rule.
- `node tools/test_exercises.js` checks that every solution passes and every starter fails.

## 1. The outline

`content/<track>/outline.js` lists the 12 months, the 48 week titles, and `ready`: the weeks that have a file. The build updates `ready` for you. A week that isn't in `ready` shows "coming soon" on the map.

## Quiz overrides: `content/<track>/quiz/wNN.js`

Optional, merged by the build. It can replace the **wrong** options of a question and add weekly-test questions, without touching the answer index, so saved progress stays valid.

```js
const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {                      // 'd2q0' = day 2, quiz question 0; 't3' = weekly test question 3 (0-based, as built)
    d1q0: [B('…', '…'), B('…', '…'), B('…', '…')]   // 3 wrong options: they take the old wrong places, the last is appended
  },
  test: [ { q: B('…', '…'), o: [B('…', '…'), '…', '…', '…'], a: 2, why: B('…', '…') } ]   // appended to the day-6 test
};
```

`node tools/check_quiz.js [track] --list` reports weak questions: fewer than 4 options, the right option being the longest in more than 35% of a week, throwaway options, duplicates, and a test bank under 24 (the learner gets 12 of them per attempt).

## 2. The week file

```js
JOURNEY.week({
  track: 'english', n: 2, month: 1, level: 'A1',          // level may also be {ar, en}
  title: { ar: '…', en: '…' },
  goal:  { ar: '…', en: '…' },
  days: [
    { d: 1, title: {ar, en}, goal: {ar, en}, minutes: 120,          // optional: weeks 1–12 default to 180, later weeks to 120
      learn:    [ { h: {ar, en}, p: {ar, en}, ex: 'code or an English example' } ],   // 3 or more
      practice: [ {ar, en} ],                                                          // 3 or more tasks to check off
      code:     [ { u: {ar, en}, p: 'a snippet to copy' } ],                          // optional
      words:    [ { t: 'term', m: {ar, en}, ex: 'An English example.' } ],            // 5 or more
      read:     [ { t: 'Title', url: 'https://…', what: {ar, en} } ],                 // 1 or more
      challenge: {ar, en},                                                             // optional
      quiz:     [ { q: {ar, en}, o: [ {ar, en} or 'plain', … ], a: 1, why: {ar, en} } ] // 3 or more
    },
    // … days 2–5 have the same shape …
    { d: 6, title: {ar, en}, goal: {ar, en}, minutes: 120,
      review:  [ {ar, en} ],             // 3 or more
      project: {ar, en},
      test:    [ /* 10 or more questions, same shape as quiz */ ] }
  ]
});
```

Rules the validator enforces (`node tools/test_content.js`, also part of `npm test`):

- exactly 6 days, numbered 1–6; `n` matches the file name and `track` the folder;
- every text is `{ar, en}` with both filled and no Arabic in `en` — a plain string is allowed only when it has no Arabic (code, English examples, answer options like `$json`);
- questions have 2–5 options and `a` is a valid option index;
- every link is `https://` (a `read` link may also be a page of this site).

## 3. How a learner moves through it

- A study day (1–5) is done when every `practice` task is checked **and** at least 60% of its `quiz` is right. The next day opens after that.
- Day 6 opens when days 1–5 are done. The weekly `test` is answered in full, then submitted; every attempt is saved. The next week opens when the best attempt is **70% or more**.
- Monthly exams (`m1-exam` … `m11-exam`) open when the month's 4 weekly tests are passed; each attempt draws 5 questions per week from that month's quizzes and tests. The final exam (`final-exam`) opens after week 48 and draws 1 question per week from all 48 weeks. 70% passes; passing the final shows a printable certificate. So every quiz and test question you write can also appear in an exam — write it so it makes sense on its own.
- Progress keys use the day key `wNNdD`, so don't reorder `practice` or `quiz` items after a week is published — add new ones at the end instead.

## 4. Writing guidelines

- About 120 minutes a day from month 4 (~30 min understand, ~40–50 min practice, ~15–20 min words, ~15–20 min reading, ~10 min quiz); about 180 minutes in months 1–3, with more practice and the intensive hour.
- Every word is unique within a track: check before you add one (the build tells you which week already teaches it).
- Examples are written for this site. Topics may follow a reference book, but never copy its text or examples; link to free or official resources only.
- Sample keys and secrets must never look like a real provider’s format (use `example-…` values).
- Interface text, headings and descriptions are Modern Standard Arabic (not dialect). All page content (lessons, tips, prompts, cheat sheets, workplace English, speaking practice, Lab tasks) is plain Modern Standard Arabic too; dialect only in quoted speech and sample data. English is simple and correct. The `why` of every question explains the right answer, not just repeats it.
- Test questions check the week's goals, not trivia. Mix recall, reading code/text, and "what would you do" questions.

## 5. Check your work

```bash
node tools/test_content.js   # structure of every week file
npm test                     # plus the journey rules and both pages in Arabic and English
npm run serve                # then open http://localhost:8000/english.html#journey
```

Bump the `?v=` number on the script tags in the pages when you release, so browsers load the new files.

## 6. The library

The original entries live in `assets/js/<track>-data.js` (`{ar, en}` pairs). New entries go in `content/library/<track>.js` as rows with both languages:

```js
// [category, title, url, type, level, whyAr, whyEn, readAr, readEn, lang?]
['n8n', 'n8n Docs: If node', D + 'if/', 'doc', 'b', 'الشروط…', 'Conditions…', 'Conditions.', 'Conditions.'],
```

- Link only free or official resources, and check every link before you add it.
- Say exactly what to read (a chapter, a page, a section), not "read it all".
- The level filter reads the `lvl` text: beginner / intermediate / advanced, a range, or "all levels".

## Model names and image versions

Write `__CLAUDE_OPUS__`, `__CLAUDE_SONNET__`, `__CLAUDE_HAIKU__` or `__PYTHON_IMAGE__` in week sources. The values live in `content/versions.js`.
