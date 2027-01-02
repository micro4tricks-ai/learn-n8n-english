// JavaScript week 18, day 6 — review, the project (a gateway for orders: a server that takes orders and signed events, and loses none of them) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 and in Node 26 in a Linux container: the solution gets 24 of 24, a folder with only the given files gets 0, and each of 110 single mistakes put in on purpose gets less than 24.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع: بوابة الطلبات', 'Review, and the project: a gateway for orders'),
  goal: B('تبني خادماً كاملاً يقف في الشارع: يأخذ الطلبات، ويصدّق الدفع بالتوقيع فقط، ولا يفقد ما أجاب عنه حتى إن قُتل في الوسط.',
        'You build a whole server that stands on the street: it takes orders, believes a payment only with its signature, and never loses what it has answered, even if it is killed in the middle.'),
  review: [
    B('الخادم دالة: طلب يدخل، وجواب يخرج. لكل طلب جواب واحد، ورقم حال صادق، ولا يموت البرنامج من طلب غريب.', 'A server is a function: a request goes in, and an answer comes out. Each request gets one answer and an honest status, and no strange request kills the program.'),
    B('‏Express سلسلة بالترتيب: سجل، ثم جسم، ثم مسارات، ثم «لا يوجد»، ثم الأخطاء بأربعة معاملات في الآخر.', 'Express is a chain in order: the log, the body, the routes, “nothing here”, and last the errors with four parameters.'),
    B('لا شيء يدخل بلا فحص: خذ الحقول التي تعرفها باسمها، والسعر من عندك، وقل كل الأخطاء مرة واحدة.', 'Nothing comes in without a check: take the fields that you know by name, the price from your own list, and tell all the faults at once.'),
    B('الحدث الموقّع: بايتات خام، وسر، ووقت، ومقارنة ثابتة. ثم احفظ، ثم أجب، ثم اعمل.', 'A signed event: raw bytes, a secret, a time, and a comparison in constant time. Then save, then answer, and then work.'),
    B('الشيء نفسه قد يأتي مرتين، أو بترتيب مقلوب، أو لا يأتي. رقم الحدث، والوقت الذي فيه، وسؤال كل ليلة.', 'The same thing may come twice, or in the wrong order, or not at all. Use the id of the event, the time in it, and a question each night.'),
    B('أمام الناس: بواب يحمل القفل، وعنوان حقيقي واحد موثوق، وحد للطلبات، ووقوف لا يقطع أحداً.', 'In front of people: a doorkeeper with the lock, one real address that you trust, a limit for requests, and a stop that cuts nobody off.')
  ],
  project: B('**مشروع الأسبوع: بوابة الطلبات.** صفحة المتجر ترسل طلباً. شركة الدفع تخبرك أنه دُفع. وهدى تريد قائمة صحيحة في المساء. كل هذا باب واحد، والباب في الشارع: يطرقه الزبون، والآلي، والفضولي. المطلوب خادم **لا يضيع عنده طلب أجاب عنه**، ولا يصدّق أحداً بلا دليل.\n\n```text\ngateway/\n  send.mjs       given: you play the payment company, and send signed events\n  check.mjs      given: the checker. It wants nothing but  node server.mjs\n  server.mjs     <- yours. Split it into files as you like\n  .env           <- yours: API_KEY and HOOK_SECRET. Never into git\n```\n\nبمكتبة أو بلا مكتبة، كما تحب. الحل هنا بلا أي حزمة. وإن اخترت Express فثبّتها في المجلد نفسه.\n\n**الإعدادات من البيئة:**\n\n| الاسم | المعنى | إن غاب |\n| --- | --- | --- |\n| `API_KEY` | مفتاح هدى لقراءة الطلبات | ينتهي البرنامج بـ1 ويذكر الاسم |\n| `HOOK_SECRET` | السر المشترك مع شركة الدفع | مثله |\n| `PORT` | المنفذ، على `127.0.0.1` فقط | 3000 |\n| `DATA_DIR` | مجلد البيانات، ويُصنع إن غاب | ‏`data` بجانب البرنامج |\n| `ORIGIN` | عنوان صفحة المتجر | ‏`https://shop.example` |\n| `LIMIT` | طلبات جديدة في الدقيقة لكل عنوان | 60 |\n\n**الأسعار بالهللة وبلا ضريبة:** ‏`house-blend` ‏9200، و`decaf` ‏10000، و`yirgacheffe` ‏11000، و`drip-bag` ‏450، و`filter-paper` ‏1250.\n\n**المسارات:**\n\n| الطريق | من | العمل |\n| --- | --- | --- |\n| `GET /health` و`GET /ready` | الجميع | ‏`{ "ok": true }`. و`/ready` ‏503 أثناء الوقوف |\n| `POST /orders` | الجميع، بحد | ‏201 و`Location` والطلب كاملاً |\n| `GET /orders?status=&limit=` | بالمفتاح | ‏`{ total, orders }`، الأحدث أولاً. الحد من 1 إلى 100، والمعتاد 20 |\n| `GET /orders/:id` | بالمفتاح | الطلب، أو 404 |\n| `GET /problems` | بالمفتاح | ‏`[{ event, type, why }]` |\n| `POST /hooks/pay` | بالتوقيع | ‏200 بعد الحفظ |\n\nالمفتاح في `Authorization: Bearer …`. وغيره 401، حتى لطلب غير موجود.\n\n**الطلب:** يدخل `{ name, phone, items: [{ product, bags }] }`، ويخرج معه `id` (من 1001) و`status` و`at` و`net` و`vat` و`total`. الاسم من 2 إلى 80 حرفاً بعد قص أطرافه، والهاتف 10 أرقام تبدأ بـ05، ومن 1 إلى 20 صنفاً، ومن 1 إلى 50 كيساً. والضريبة 15% من مجموع `net`، ونصف الهللة يُرفع.\n\n**القواعد:**\n\n1. **كل خطأ JSON** فيه `error`. ‏400 ليس JSON، و404، و405 مع `Allow`، و413 فوق 100,000 بايت، و415 لغير `application/json`، و422 للطلب الخاطئ. ولا مكدس أخطاء أبداً.\n2. **‏422 فيه `fields`**: كل الحقول الخاطئة معاً، بأسماء مثل `items.0.product`. والحقل الذي لا تعرفه خطأ أيضاً.\n3. **‏`Idempotency-Key`:** المفتاح نفسه والطلب نفسه: الطلب الأول ذاته. ومع طلب آخر: ‏422. والطلب المرفوض لا يستهلك مفتاحه.\n4. **التوقيع:** ‏`x-signature: t=<seconds>,v1=<hex>`، وهو HMAC SHA-256 على `t` ثم نقطة ثم الجسم كما وصل. خمس دقائق في الاتجاهين. وقد تأتي `v1` أكثر من مرة.\n5. **الأحداث:** ‏`payment.done` تجعله `paid`، و`payment.refunded` تجعله `refunded`. الأحدث بحسب `at` هو الذي يبقى. والمكرر 200 بلا أثر. ونوع لا تعرفه: ‏200 فقط.\n6. **طلب غير موجود، أو مبلغ مختلف:** لا يتغيّر الطلب، ويدخل الحدث في `/problems` ومعه السبب. والجواب 200.\n7. **‏201 و200 وعد:** قُتل البرنامج بعدها مباشرة؟ كل شيء موجود عند التشغيل التالي: الطلبات، والمفاتيح، والأحداث.\n8. **الحد** على `POST /orders` وحده: ‏429 مع `Retry-After`. أمامك بواب واحد، فالعنوان آخر ما في `X-Forwarded-For`.\n9. **صفحة المتجر وحدها** تأخذ إذن CORS، ومعها الترويستان `content-type` و`idempotency-key`. حتى على جواب الخطأ.\n10. **السجل** على `stdout`، كل سطر JSON. لكل طلب: ‏`time` و`level` و`id` و`method` و`path` و`status` و`ms`. و`id` هو `X-Request-Id` في الجواب. بلا مفتاح، ولا توقيع، ولا هاتف.\n11. **الوقوف** عند `SIGTERM` أو `SIGINT` أو الرسالة `shutdown` من البرنامج الذي شغّلك (لا توجد `SIGTERM` على Windows): من في الداخل يكمل، ولا أحد جديد، وخمس ثوانٍ على الأكثر، ثم رقم الخروج 0.\n\n**طريقة العمل:**\n\n1. ‏`/health` و404 و405، ثم `node check.mjs`. واقرأ أول علامة ✗.\n2. ثم `POST /orders` في الذاكرة: الفحص والسعر. ثم القراءة بالمفتاح.\n3. ثم الملف على القرص. اقتل البرنامج بيدك، وشغّله، وانظر.\n4. ثم `/hooks/pay`. جرّب بـ`send.mjs --wrong` و`--old` و`--twice`.\n5. وفي الآخر: الحد، وCORS، والسجل، والوقوف.\n\n**وفي النهاية** ضعه خلف Caddy على جهازك، وافتح صفحة الأسبوع التاسع عليه.',
        '**The project of the week: the gateway for orders.** The page of the shop sends an order. The payment company tells you that it was paid. And Huda wants a correct list in the evening. All of this is one door, and the door is on the street: customers knock on it, and robots, and the curious. What we need is a server that **never loses an order that it has answered**, and that believes nobody without proof.\n\n```text\ngateway/\n  send.mjs       given: you play the payment company, and send signed events\n  check.mjs      given: the checker. It wants nothing but  node server.mjs\n  server.mjs     <- yours. Split it into files as you like\n  .env           <- yours: API_KEY and HOOK_SECRET. Never into git\n```\n\nWith a library or without, as you like. The solution here uses no package at all. If you choose Express, install it in the same folder.\n\n**The settings come from the environment:**\n\n| The name | What it means | If it is missing |\n| --- | --- | --- |\n| `API_KEY` | the key with which Huda reads the orders | the program ends with 1 and names it |\n| `HOOK_SECRET` | the secret shared with the payment company | the same |\n| `PORT` | the port, on `127.0.0.1` only | 3000 |\n| `DATA_DIR` | the folder for the data, which is made if it is not there | `data` next to the program |\n| `ORIGIN` | the address of the page of the shop | `https://shop.example` |\n| `LIMIT` | new orders a minute for each address | 60 |\n\n**The prices in halalas and without VAT:** `house-blend` 9200, `decaf` 10000, `yirgacheffe` 11000, `drip-bag` 450 and `filter-paper` 1250.\n\n**The routes:**\n\n| The route | For whom | What it does |\n| --- | --- | --- |\n| `GET /health` and `GET /ready` | everybody | `{ "ok": true }`. And `/ready` is a 503 while stopping |\n| `POST /orders` | everybody, with a limit | 201, a `Location`, and the whole order |\n| `GET /orders?status=&limit=` | with the key | `{ total, orders }`, the newest first. The limit is 1 to 100, and usually 20 |\n| `GET /orders/:id` | with the key | the order, or a 404 |\n| `GET /problems` | with the key | `[{ event, type, why }]` |\n| `POST /hooks/pay` | with the signature | 200 after saving |\n\nThe key is in `Authorization: Bearer …`. Anything else is a 401, even for an order that is not there.\n\n**An order:** `{ name, phone, items: [{ product, bags }] }` goes in, and with it come out an `id` (from 1001), `status`, `at`, `net`, `vat` and `total`. The name has 2 to 80 letters after its ends are trimmed, the phone 10 digits that begin with 05, there are 1 to 20 items, and 1 to 50 bags. VAT is 15% of the whole `net`, and half a halala goes up.\n\n**The rules:**\n\n1. **Each error is JSON** with an `error`. 400 is no JSON, then 404, 405 with `Allow`, 413 above 100,000 bytes, 415 for anything but `application/json`, and 422 for a faulty order. There is never a stack.\n2. **A 422 has `fields`**: all faulty fields at once, with names such as `items.0.product`. A field that you do not know is a fault too.\n3. **`Idempotency-Key`:** the same key with the same order gives the first order again. With another order: 422. And a refused order does not use up its key.\n4. **The signature:** `x-signature: t=<seconds>,v1=<hex>`, an HMAC SHA-256 over `t`, a dot, and the body as it came. Five minutes in both directions. And `v1` may come more than once.\n5. **The events:** `payment.done` makes it `paid`, and `payment.refunded` makes it `refunded`. The newest by its `at` is the one that stays. A repeated one is a 200 without any effect. And for a type that you do not know: only a 200.\n6. **An order that is not there, or another amount:** the order does not change, and the event goes into `/problems` with the reason. The answer is 200.\n7. **A 201 and a 200 are promises:** was the program killed right after one? Everything is there at the next start: orders, keys and events.\n8. **The limit** is for `POST /orders` only: 429 with a `Retry-After`. One doorkeeper stands before you, so the address is the last one in `X-Forwarded-For`.\n9. **Only the page of the shop** gets the permission of CORS, with the headers `content-type` and `idempotency-key`. Also on an answer that is an error.\n10. **The log** goes to `stdout`, and each line is JSON. For each request: `time`, `level`, `id`, `method`, `path`, `status` and `ms`. The `id` is the `X-Request-Id` of the answer. Without any key, signature or phone.\n11. **Stopping** on `SIGTERM`, `SIGINT`, or the message `shutdown` from the program that started you (Windows has no `SIGTERM`): those inside finish, nobody new comes in, five seconds at most, and then the exit code 0.\n\n**How to work:**\n\n1. `/health`, 404 and 405, and then `node check.mjs`. Read the first ✗.\n2. Then `POST /orders` in memory: the check and the price. Then the reading with the key.\n3. Then the file on the disk. Kill the program by hand, start it, and look.\n4. Then `/hooks/pay`. Try it with `send.mjs --wrong`, `--old` and `--twice`.\n5. And last the limit, CORS, the log and the stopping.\n\n**At the end** put it behind Caddy on your computer, and open the page of week nine on it.'),
  data: `// ----- send.mjs (given) -----
// send.mjs: you are the payment company. It signs an event and sends it to your gateway.
//   node send.mjs done 1001 10580             the order 1001 was paid: 105.80 SAR, in halalas
//   node send.mjs refunded 1001 10580         the money went back
//   and with --wrong (another secret), --old (signed an hour ago) or --twice
// It reads HOOK_SECRET and PORT as your server does: node --env-file=.env send.mjs …
import { createHmac, randomUUID } from "node:crypto";

const words = process.argv.slice(2).filter(word => !word.startsWith("--")), has = name => process.argv.includes(\`--\${name}\`);
const [what, order, total] = words, { HOOK_SECRET, PORT = "3000" } = process.env;
if (!["done", "refunded"].includes(what) || !Number(order) || !Number(total) || !HOOK_SECRET) {
  console.error("node --env-file=.env send.mjs <done|refunded> <order> <total in halalas> [--wrong] [--old] [--twice]");
  process.exit(2);
}
const event = { id: \`evt_\${randomUUID().slice(0, 8)}\`, type: \`payment.\${what}\`, at: new Date().toISOString(), data: { order: Number(order), total: Number(total) } };
const raw = JSON.stringify(event, null, 1), time = Math.floor(Date.now() / 1000) - (has("old") ? 3600 : 0);
const signature = createHmac("sha256", has("wrong") ? "a guess" : HOOK_SECRET).update(\`\${time}.\${raw}\`).digest("hex");
for (let n = 0; n < (has("twice") ? 2 : 1); n += 1) {
  try {
    const reply = await fetch(\`http://127.0.0.1:\${PORT}/hooks/pay\`, { method: "POST", headers: { "content-type": "application/json", "x-signature": \`t=\${time},v1=\${signature}\` }, body: raw });
    console.log(event.id, event.type, "->", reply.status, await reply.text());
  } catch (error) { console.error(\`nobody answers on port \${PORT}: \${error.cause?.code}\`); process.exitCode = 1; }
}

// ----- check.mjs (given) -----
// node check.mjs: twenty-four checks of server.mjs. It starts your server again and again, each time on a free port and with a
// data folder of its own in the temp folder: your data and your .env are not touched. It takes less than a minute.
import { spawn } from "node:child_process";
import { createHmac } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer, request } from "node:http";
import { networkInterfaces, tmpdir } from "node:os";
import { join } from "node:path";

const wait = ms => new Promise(ready => setTimeout(ready, ms));
const root = mkdtempSync(join(tmpdir(), "mokha check ")), KEY = "key-for-the-check-5512", SECRET = "secret-for-the-check-7781", SHOP = "https://shop.check";
let folders = 0;
const freePort = () => new Promise(ready => { const server = createServer().listen(0, "127.0.0.1", () => { const { port } = server.address(); server.close(() => ready(port)); }); });
const running = new Set();

// --- start a server, and wait until it answers
function launch(env) {
  const child = spawn(process.execPath, [join(import.meta.dirname, "server.mjs")], { cwd: root, env: { ...process.env, API_KEY: KEY, HOOK_SECRET: SECRET, ORIGIN: SHOP, LIMIT: "100000", ...env }, stdio: ["ignore", "pipe", "pipe", "ipc"] });
  const box = { child, out: "", err: "" };
  running.add(child);
  child.stdout.setEncoding("utf8").on("data", text => { box.out += text; });
  child.stderr.setEncoding("utf8").on("data", text => { box.err += text; });
  box.ended = new Promise(ready => child.on("close", code => { running.delete(child); ready(code); }));
  return box;
}
async function start({ data = join(root, \`data \${folders += 1}\`), ...env } = {}) {
  const port = await freePort(), box = Object.assign(launch({ DATA_DIR: data, PORT: String(port), ...env }), { port, data, url: \`http://127.0.0.1:\${port}\` });
  for (let n = 0; n < 200; n += 1) {
    if (box.child.exitCode !== null) throw new Error(\`the server ended at the start: \${box.err.trim().split("\\n")[0] || "without a word"}\`);
    try { await fetch(\`\${box.url}/health\`); return box; } catch { await wait(50); }
  }
  throw new Error("nobody answered GET /health within 10 seconds");
}
const kill = async box => { box.child.kill("SIGKILL"); await box.ended; };
const within = (promise, ms, other) => { let timer; return Promise.race([promise, new Promise(ready => { timer = setTimeout(() => ready(other), ms); })]).finally(() => clearTimeout(timer)); };

// --- ask
async function ask(box, method, path, { body, headers = {}, key = false } = {}) {
  const reply = await fetch(box.url + path, { method, signal: AbortSignal.timeout(10_000), headers: { ...(body !== undefined && { "content-type": "application/json" }), ...(key && { authorization: \`Bearer \${KEY}\` }), ...headers }, body: body === undefined || typeof body === "string" ? body : JSON.stringify(body) });
  const text = await reply.text();
  let json; try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: reply.status, headers: reply.headers, text, json };
}
const GOOD = { name: "Reem", phone: "0500000000", items: [{ product: "decaf", bags: 2 }] };
const order = (box, body = GOOD, headers) => ask(box, "POST", "/orders", { body, headers });
const look = async (box, id) => (await ask(box, "GET", \`/orders/\${id}\`, { key: true })).json;
const list = async (box, query = "") => (await ask(box, "GET", \`/orders\${query}\`, { key: true })).json;
const problems = async box => (await ask(box, "GET", "/problems", { key: true })).json;
const sign = (raw, time, secret = SECRET) => \`t=\${time},v1=\${createHmac("sha256", secret).update(\`\${time}.\${raw}\`).digest("hex")}\`;
const now = () => Math.floor(Date.now() / 1000);
const hook = (box, event, header) => { const raw = typeof event === "string" ? event : JSON.stringify(event); return ask(box, "POST", "/hooks/pay", { body: raw, headers: { ...(header !== null && { "x-signature": header ?? sign(raw, now()) }) } }); };
const pay = (id, orderId, total, at = "2027-01-02T10:00:00.000Z", type = "payment.done") => ({ id, type, at, data: { order: orderId, total } });

// --- compare
const show = value => JSON.stringify(value) ?? "nothing";
const same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want).slice(0, 170)} and found \${show(got).slice(0, 170)}\`;
const all = (...tests) => tests.find(Boolean) || "";
const has = (reply, status, what) => reply.status === status ? "" : \`\${what}: the status is \${reply.status}, and not \${status}\${reply.text ? \` (\${reply.text.slice(0, 90)})\` : ""}\`;
const noStack = (text, where) => text.includes("\\n    at ") || text.includes("\\\\n    at ") ? \`there is a stack in \${where}\` : "";

const results = [];
async function check(title, test) {
  let why;
  try { why = await within(test(), 60_000, "this check did not come to an end within a minute"); } catch (error) { why = error.name === "TimeoutError" ? "no answer within 10 seconds" : \`\${error.message}\${error.cause?.code ? \` (\${error.cause.code}): is the server still alive?\` : ""}\`.split("\\n")[0]; }
  for (const child of running) child.kill("SIGKILL");
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("without a secret, or on a port in use, it ends with 1 and says why", async () => {
  for (const name of ["API_KEY", "HOOK_SECRET"]) { const box = launch({ [name]: "", DATA_DIR: join(root, "none"), PORT: String(await freePort()) }), code = await within(box.ended, 5000, "nothing: it went on"), why = all(same(code, 1, \`without \${name} the exit code\`), !box.err.includes(name) && \`stderr does not name \${name}\`, noStack(box.err, "stderr")); if (why) return why; }
  const first = await start(), second = launch({ DATA_DIR: join(root, "second"), PORT: String(first.port) }), code = await within(second.ended, 5000, "nothing: it went on");
  return all(same(code, 1, "on a port in use the exit code"), !second.err.includes(String(first.port)) && "stderr does not name the port", noStack(second.err, "stderr"));
});
await check("/health and /ready answer without a key, and only on this computer", async () => {
  const box = await start(), health = await ask(box, "GET", "/health"), ready = await ask(box, "GET", "/ready"), address = Object.values(networkInterfaces()).flat().find(one => one.family === "IPv4" && !one.internal)?.address;
  const open = address && await fetch(\`http://\${address}:\${box.port}/health\`, { signal: AbortSignal.timeout(1500) }).then(() => true, () => false);
  return all(has(health, 200, "/health"), same(health.json, { ok: true }, "/health"), has(ready, 200, "/ready"), open && \`it answers on \${address} too: everybody in the network can reach it\`);
});
await check("an unknown address is a 404 in JSON, and a wrong method a 405 with Allow", async () => {
  const box = await start();
  for (const path of ["/", "/order", "/toString", "/orders/1/2"]) { const reply = await ask(box, "GET", path, { key: true }), why = all(has(reply, 404, path), !reply.json?.error && \`\${path}: there is no error in JSON\`); if (why) return why; }
  const reply = await ask(box, "DELETE", "/orders", { key: true }), allow = (reply.headers.get("allow") ?? "").split(",").map(one => one.trim());
  return all(has(reply, 405, "DELETE /orders"), !(allow.includes("GET") && allow.includes("POST")) && \`Allow is \${show(reply.headers.get("allow"))}\`);
});
await check("an order is priced by the server: 201, Location, and the sums in halalas", async () => {
  const box = await start(), reply = await order(box, { name: "  Reem ", phone: "0500000000", items: [{ product: "drip-bag", bags: 1 }, { product: "filter-paper", bags: 1 }, { product: "house-blend", bags: 2 }] }), { id, status, name, net, vat, total, at } = reply.json ?? {};
  const half = (await order(box, { ...GOOD, items: [{ product: "drip-bag", bags: 1 }] })).json;
  return all(has(reply, 201, "POST /orders"), same({ id, status, name, net, vat, total }, { id: 1001, status: "new", name: "Reem", net: 20100, vat: 3015, total: 23115 }, "the order"), same(reply.headers.get("location"), "/orders/1001", "Location"), !(Math.abs(Date.now() - Date.parse(at)) < 60_000) && "\`at\` is not now", same([half?.net, half?.vat, half?.total], [450, 68, 518], "half a halala goes up"));
});
await check("a faulty order is a 422 that names every field at once", async () => {
  const box = await start(), reply = await order(box, { name: "R", phone: "05 0000 000", status: "paid", items: [{ product: "tea", bags: 1 }, { product: "decaf", bags: 0, price: 1 }] }), got = Object.keys(reply.json?.fields ?? {}).sort();
  return all(has(reply, 422, "the order"), same(got, ["items.0.product", "items.1.bags", "items.1.price", "name", "phone", "status"], "the names in \`fields\`"), same((await list(box))?.total, 0, "orders that were saved"));
});
await check("strange orders never bring a 500: null, a list, a word, 1.5 bags, a name from Object", async () => {
  const box = await start(), item = more => ({ ...GOOD, items: [{ product: "decaf", bags: 1, ...more }] });
  for (const body of [null, [], "\\"x\\"", 5, {}, { ...GOOD, items: {} }, { ...GOOD, items: [] }, { ...GOOD, items: [null] }, { ...GOOD, name: 5 }, { ...GOOD, phone: 500000000 }, { ...GOOD, phone: "050000000x" }, { ...GOOD, phone: "0600000000" }, { ...GOOD, phone: "05000000000" }, { ...GOOD, name: "x".repeat(81) }, item({ bags: 1.5 }), item({ bags: "2" }), item({ bags: 51 }), item({ product: "constructor" }), item({ product: ["decaf"] })]) { const reply = await order(box, body === null ? "null" : body), why = has(reply, 422, show(body).slice(0, 60)); if (why) return why; }
});
await check("what is no JSON is a 400, another type a 415, and too much a 413", async () => {
  const box = await start(), big = await order(box, { ...GOOD, name: "x".repeat(150_000) });
  return all(has(await order(box, "{\\"name\\":"), 400, "half a JSON"), has(await order(box, ""), 400, "an empty body"), has(await order(box, GOOD, { "content-type": "text/plain" }), 415, "text/plain"), has(big, 413, "150 kB"), has(await order(box), 201, "a good order after them"));
});
await check("the same key twice at once is one order, and later it is still the same", async () => {
  const box = await start(), headers = { "idempotency-key": "k-1" }, [a, b] = await Promise.all([order(box, GOOD, headers), order(box, GOOD, headers)]), c = await order(box, GOOD, headers);
  await order(box); await order(box);
  return all(has(a, 201, "the first"), has(b, 201, "the second"), same([b.json, c.json], [a.json, a.json], "the answers"), same((await list(box))?.total, 3, "orders in all: one with the key, and two without"));
});
await check("a key with another order is a 422, and a refused order does not use up its key", async () => {
  const box = await start(), headers = { "idempotency-key": "k-2" }, bad = await order(box, { ...GOOD, name: "" }, headers), good = await order(box, GOOD, headers), other = await order(box, { ...GOOD, name: "Maha" }, headers);
  return all(has(bad, 422, "the faulty order"), has(good, 201, "the repaired one with the same key"), has(other, 422, "another order with this key"), same((await list(box))?.total, 1, "orders"));
});
await check("fifty at once: fifty numbers from 1001 on, and none of them twice", async () => {
  const box = await start(), replies = await Promise.all(Array.from({ length: 50 }, (_, i) => order(box, { ...GOOD, name: \`Guest \${i}\` })));
  const ids = replies.map(one => one.json?.id).sort((a, b) => a - b), wrong = replies.findIndex(one => one.json?.name !== \`Guest \${replies.indexOf(one)}\`);
  return all(same(ids, Array.from({ length: 50 }, (_, i) => 1001 + i), "the numbers"), wrong >= 0 && \`the answer for Guest \${wrong} belongs to somebody else\`);
});
await check("orders and problems open only with the key", async () => {
  const box = await start(); await order(box);
  for (const path of ["/orders", "/orders/1001", "/orders/999", "/problems"]) for (const authorization of [undefined, "", KEY, "Bearer", "Bearer ", \`Bearer \${KEY}x\`, \`Bearer \${KEY.slice(0, -1)}\`, \`Basic \${KEY}\`]) { const reply = await ask(box, "GET", path, { headers: authorization === undefined ? {} : { authorization } }), why = all(has(reply, 401, \`GET \${path} with \${show(authorization)}\`), reply.text.includes("Reem") && \`GET \${path}: the name of a customer is in the 401\`); if (why) return why; }
  return has(await ask(box, "GET", "/orders", { key: true }), 200, "with the right key");
});
await check("the list: newest first, by status, with a limit, and with the whole number", async () => {
  const box = await start(); for (let i = 0; i < 25; i += 1) await order(box); await hook(box, pay("evt_a", 1003, 23000)); await hook(box, pay("evt_b", 1007, 23000));
  const ids = async query => { const { total, orders } = await list(box, query); return [total, orders.map(one => one.id)]; }, down = (from, count) => Array.from({ length: count }, (_, i) => from - i);
  const why = all(same(await ids(""), [25, down(1025, 20)], "GET /orders"), same(await ids("?limit=3"), [25, down(1025, 3)], "?limit=3"), same(await ids("?status=paid"), [2, [1007, 1003]], "?status=paid"), same(await ids("?status=new&limit=1"), [23, [1025]], "?status=new&limit=1"), same(await ids("?status=refunded"), [0, []], "?status=refunded"));
  if (why) return why;
  for (const query of ["?status=eaten", "?status=toString", "?limit=0", "?limit=101", "?limit=2.5", "?limit=all"]) { const bad = has(await ask(box, "GET", \`/orders\${query}\`, { key: true }), 400, query); if (bad) return bad; }
});
await check("one order by its number, and a 404 for what is none", async () => {
  const box = await start(), made = (await order(box)).json, first = same(await look(box, 1001), made, "GET /orders/1001"); if (first) return first;
  for (const id of ["1002", "1001x", "-1", "constructor", "%zz", "%00"]) { const why = has(await ask(box, "GET", \`/orders/\${id}\`, { key: true }), 404, \`/orders/\${id}\`); if (why) return why; }
});
await check("a signed event pays the order, and the signature is over the bytes as they came", async () => {
  const box = await start(); await order(box); const raw = '{ "id": "evt_1",\\n "type": "payment.done", "at": "2027-01-02T10:00:00.000Z", "data": { "order": 1001, "total": 23000.0, "by": "\\\\u0631\\\\u064a\\\\u0645", "note": "☕" } }', reply = await hook(box, raw);
  return all(has(reply, 200, "the event"), same((await look(box, 1001))?.status, "paid", "the order after it"), same(await problems(box), [], "/problems"), has(await hook(box, pay("evt_2", 1001, 23000, "2027-01-02T10:01:00.000Z"), sign(JSON.stringify(pay("evt_2", 1001, 23000, "2027-01-02T10:01:00.000Z")), now()).replace(",", ", v1=00ff,")), 200, "two signatures, and the second is right"));
});
await check("a wrong, missing, old or moved signature is a 401, and changes nothing", async () => {
  const box = await start(); await order(box); const event = pay("evt_1", 1001, 23000), raw = JSON.stringify(event), t = now();
  for (const [what, header] of [["no signature", null], ["an empty one", ""], ["another secret", sign(raw, t, "a guess")], ["the signature of another body", sign(raw.replace("23000", "1"), t)], ["six minutes old", sign(raw, t - 360)], ["six minutes ahead", sign(raw, t + 360)], ["an old one with a new time", sign(raw, t - 9999).replace(/t=\\d+/, \`t=\${t}\`)], ["no time", sign(raw, t).split(",")[1]], ["a word as the time", sign(raw, "now")], ["a short one", \`t=\${t},v1=ab\`], ["the right one without its last letter", sign(raw, t).slice(0, -1)]]) { const why = has(await hook(box, raw, header), 401, what); if (why) return why; }
  return all(same((await look(box, 1001))?.status, "new", "the order"), same(await problems(box), [], "/problems"), has(await hook(box, raw, sign(raw, t - 240)), 200, "four minutes old, and right"));
});
await check("the same event again is a 200, and counts once", async () => {
  const box = await start(); await order(box); const lost = pay("evt_x", 5000, 1), twice = await Promise.all([hook(box, lost), hook(box, lost)]), third = await hook(box, lost);
  return all(same([...twice, third].map(one => one.status), [200, 200, 200], "the three answers"), same((await problems(box))?.length, 1, "how many problems"));
});
await check("events in the wrong order: the newest \`at\` wins", async () => {
  const box = await start(); await order(box); await hook(box, pay("evt_2", 1001, 23000, "2027-01-02T11:00:00.000Z", "payment.refunded")); const late = await hook(box, pay("evt_1", 1001, 23000, "2027-01-02T10:00:00.000Z")), after = (await look(box, 1001))?.status;
  await hook(box, pay("evt_3", 1001, 23000, "2027-01-02T12:00:00.000Z"));
  return all(has(late, 200, "the late event"), same(after, "refunded", "after refunded (11:00) and then done (10:00)"), same((await look(box, 1001))?.status, "paid", "after a new payment (12:00)"));
});
await check("an unknown order or a wrong amount becomes a problem for a person, and an unknown type does not", async () => {
  const box = await start(); await order(box); const replies = [await hook(box, pay("evt_1", 4040, 23000)), await hook(box, pay("evt_2", 1001, 230)), await hook(box, { id: "evt_3", type: "customer.birthday", at: "x" }), await hook(box, pay("evt_4", 1001, 23000, undefined, "toString"))], found = await problems(box);
  return all(same(replies.map(one => one.status), [200, 200, 200, 200], "the answers"), same(found?.map(one => one.event), ["evt_1", "evt_2"], "the events in /problems"), !(found[0].why?.includes("4040") && found[1].why?.includes("23000")) && "\`why\` should name the order, and the right amount", same((await look(box, 1001))?.status, "new", "the order"), has(await hook(box, "{half"), 400, "signed, but no JSON"), has(await hook(box, "{}"), 400, "signed, but without an id"));
});
await check("killed and started again, twice: orders, keys, payments and events are all there", async () => {
  const one = await start(), headers = { "idempotency-key": "k-9" }, made = (await order(one, GOOD, headers)).json; await order(one); await hook(one, pay("evt_1", 1001, 23000)); await hook(one, pay("evt_2", 77, 1)); await kill(one);
  const two = await start({ data: one.data }), again = (await order(two, GOOD, headers)).json; await hook(two, pay("evt_2", 77, 1));
  const why = all(same((await list(two))?.orders?.map(({ id, status }) => [id, status]), [[1002, "new"], [1001, "paid"]], "the orders"), same(again?.id, made.id, "the order of the old key"), same((await problems(two))?.length, 1, "problems, after evt_2 came again"), same((await order(two)).json?.id, 1003, "the next number"));
  if (why) return why;
  await kill(two); const three = await start({ data: one.data });
  return same((await list(three))?.orders?.map(({ id, status }) => [id, status]), [[1003, "new"], [1002, "new"], [1001, "paid"]], "the orders after the second restart");
});
await check("killed in the middle of the rush: every order that got its 201 is there", async () => {
  const one = await start(), sure = []; let cut = 0; const rush = Array.from({ length: 300 }, (_, i) => order(one, { ...GOOD, name: \`Guest \${i}\` }).then(reply => { if (reply.status === 201) sure.push([reply.json.id, reply.json.name]); if (sure.length === 40) one.child.kill("SIGKILL"); }, () => { cut += 1; })); await Promise.all(rush);
  if (sure.length < 40) return \`only \${sure.length} of 300 orders at once were answered with 201\`;
  await one.ended; if (cut === 0) return "I came too late to kill it: try again";
  const two = await start({ data: one.data }); for (const [id, name] of sure) { const why = same((await look(two, id))?.name, name, \`order \${id}, which was answered with 201\`); if (why) return why; }
  return has(await order(two), 201, "a new order after it");
});
await check("more than LIMIT orders a minute from one address: 429 with Retry-After", async () => {
  const box = await start({ LIMIT: "3" }), from = address => order(box, GOOD, { "x-forwarded-for": address }), codes = []; for (let i = 0; i < 5; i += 1) codes.push((await from(\`9.9.9.\${i}, 5.5.5.5\`)).status);
  const late = await from("5.5.5.5"), seconds = Number(late.headers.get("retry-after"));
  return all(same(codes, [201, 201, 201, 429, 429], "five orders of 5.5.5.5, with a new lie in front each time"), !(seconds > 0 && seconds <= 60) && \`Retry-After is \${show(late.headers.get("retry-after"))}\`, has(await from("6.6.6.6"), 201, "another address"), has(await ask(box, "GET", "/orders", { key: true, headers: { "x-forwarded-for": "5.5.5.5" } }), 200, "reading is not limited"), has(await hook(box, pay("evt_1", 1001, 23000)), 200, "the payment company is not limited"));
});
await check("the page of the shop may ask and read, and other pages may not", async () => {
  const box = await start(), before = origin => ask(box, "OPTIONS", "/orders", { headers: { origin, "access-control-request-method": "POST", "access-control-request-headers": "content-type,idempotency-key" } }), shop = await before(SHOP), evil = await before(\`\${SHOP}.evil.example\`), made = await order(box, GOOD, { origin: SHOP }), bad = await order(box, {}, { origin: SHOP }), names = (shop.headers.get("access-control-allow-headers") ?? "").toLowerCase();
  return all(has(shop, 204, "the question in advance"), same([shop, made, bad].map(one => one.headers.get("access-control-allow-origin")), [SHOP, SHOP, SHOP], "Access-Control-Allow-Origin for the question, a 201 and a 422"), !(names.includes("content-type") && names.includes("idempotency-key")) && \`Access-Control-Allow-Headers is \${show(names)}\`, same(evil.headers.get("access-control-allow-origin"), null, "the permission of a strange page"), same((await order(box, GOOD)).headers.get("access-control-allow-origin"), null, "without Origin"));
});
await check("each request is a line of JSON with its X-Request-Id, and no secret and no phone is in it", async () => {
  const box = await start(), made = await order(box), bad = await ask(box, "GET", "/orders?status=paid", { headers: { authorization: "Bearer a-wrong-key-99" } }); await ask(box, "GET", "/orders/1001", { key: true }); await hook(box, pay("evt_1", 1001, 23000)); await wait(200);
  const lines = []; for (const line of box.out.split("\\n").filter(Boolean)) { try { lines.push(JSON.parse(line)); } catch { return \`this line on stdout is no JSON: \${line.slice(0, 80)}\`; } }
  const of = reply => lines.find(one => one.id && one.id === reply.headers.get("x-request-id")), pick = one => one && { method: one.method, path: one.path, status: one.status }, text = box.out + box.err;
  return all(same(pick(of(made)), { method: "POST", path: "/orders", status: 201 }, "the line of the order"), same(pick(of(bad)), { method: "GET", path: "/orders", status: 401 }, "the line of the refused one"), !(of(made).ms >= 0 && Math.abs(Date.now() - Date.parse(of(made).time)) < 60_000) && "\`ms\` or \`time\` is missing", [KEY, SECRET, "a-wrong-key-99", "0500000000", "v1="].filter(one => text.includes(one)).map(one => \`\${show(one)} is in the log\`)[0]);
});
await check("told to stop: who is inside finishes, nobody new comes in, and it ends with 0", async () => {
  const box = await start(), raw = JSON.stringify(GOOD), open = () => { const req = request(\`\${box.url}/orders\`, { method: "POST", agent: false, headers: { "content-type": "application/json", "content-length": raw.length } }); const answer = new Promise(ready => req.on("response", res => { res.resume(); ready(res.statusCode); }).on("error", error => ready(error.code))); req.write(raw.slice(0, 20)); return { req, answer }; };
  const inside = open(), stuck = open(); await ask(box, "GET", "/health"); await wait(150); box.child.send("shutdown"); await wait(200);
  const ready = await ask(box, "GET", "/ready", { headers: { connection: "close" } }).then(one => one.status, () => "refused"); if (ready !== 503 && ready !== "refused") return \`/ready after the word to stop: I expected 503, or nobody, and found \${ready}\`;
  await wait(700); inside.req.end(raw.slice(20)); const status = await within(inside.answer, 3000, "no answer"), code = await within(box.ended, 9000, "nothing: it did not end, and one visitor never finished"); stuck.req.destroy();
  return all(same(status, 201, "the order that was inside"), same(code, 0, "the exit code"), same((await list(await start({ data: box.data })))?.total, 1, "orders after the next start"));
});

for (const child of running) child.kill("SIGKILL");
await wait(200);
rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
const right = results.filter(Boolean).length;
console.log(\`\\n\${right} of \${results.length}\${right === results.length ? ": the gate is open, and guarded" : ""}\`);
process.exit(right === results.length ? 0 : 1);`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`، مرتين متتاليتين.', '`node check.mjs` says `24 of 24`, two times in a row.'),
    B('دفعت طلباً بـ`send.mjs`، ورأيته `paid`، ثم جرّبت الخيارات الثلاثة وعرفت كل جواب قبل أن يأتي.', 'You paid an order with `send.mjs`, saw it `paid`, and then tried the three options and knew each answer before it came.'),
    B('قتلت البرنامج بيدك بعد طلب مباشرة، وشغّلته، والطلب موجود.', 'You killed the program by hand right after an order, started it again, and the order is there.'),
    B('قرأت السجل بعد ساعة عمل، ولم تجد فيه شيئاً تخجل أن يراه غريب.', 'You read the log after an hour of work, and found nothing in it that a stranger should not see.'),
    B('‏`.env` في `.gitignore`، و`git log` لا يعرف السر.', '`.env` is in `.gitignore`, and `git log` does not know the secret.'),
    B('تستطيع أن تقول لزميل، بلا كود، ماذا يحدث لدفع وصل والخادم مغلق.', 'You can tell a colleague, without code, what happens to a payment that arrives while the server is off.')
  ],
  solution: B('الحل خمسة ملفات، ولكل ملف سؤال واحد:\n\n- **‏`order.mjs`: ما الطلب السليم، وكم ثمنه؟** لا خادم فيه ولا قرص، فتختبره بسطر.\n- **‏`guard.mjs`: من هذا، وكم مرة جاء؟** المفتاح، والتوقيع، والحد.\n- **‏`store.mjs`: ماذا نعرف؟** ملف واحد تُضاف إليه سطور، ونسخة في الذاكرة للقراءة.\n- **‏`app.mjs`:** المسارات. يأخذ كل شيء جاهزاً، ولا يفتح باباً ولا يقرأ إعداداً.\n- **‏`server.mjs`:** الإعدادات، والباب، والوقوف.\n\n**أربعة قرارات تستحق النظر:**\n\n1. **دالة واحدة تغيّر ما نعرفه:** ‏`learn`. تُنادى بعد كل حفظ، وتُنادى لكل سطر عند التشغيل. فلا توجد طريقة ثانية لقراءة الماضي تختلف عن الأولى.\n2. **السطر يبدأ بسطر جديد، ولا ينتهي به.** إن انقطع البرنامج في نصف سطر، فالتالي يبدأ على سطر نظيف، ولا يفسد إلا ما لم نُجب عنه.\n3. **الرقم والمفتاح يُحجزان قبل أول `await`.** لذلك لا يأخذ اثنان الرقم نفسه، ومن جاء بالمفتاح نفسه في اللحظة نفسها ينتظر وعد الأول.\n4. **البصمتان قبل المقارنة:** ‏`timingSafeEqual` ترمي خطأ إن اختلف الطول. فنقارن بصمتي النصين، وطولهما واحد دائماً.\n\n**وما لا يفعله:** كل الطلبات في الذاكرة، فهو لمتجر لا لسوق. ونسختان من البرنامج على الملف نفسه تفسدانه، فلا تشغّل إلا واحدة. والحد يعود إلى الصفر مع كل تشغيل. قاعدة البيانات في الأسبوع 33 تحل الثلاثة.',
        'The solution is five files, and each has one question:\n\n- **`order.mjs`: what is a sound order, and what does it cost?** There is no server in it and no disk, so you test it with one line.\n- **`guard.mjs`: who is this, and how often did they come?** The key, the signature and the limit.\n- **`store.mjs`: what do we know?** One file to which lines are added, and a copy in memory for reading.\n- **`app.mjs`:** the routes. All is handed to it, and it opens no door and reads no setting.\n- **`server.mjs`:** the settings, the door and the stopping.\n\n**Four decisions are worth a look:**\n\n1. **One function changes what we know:** `learn`. It is called after each saving, and for each line at the start. So there is no second way to read the past that differs from the first.\n2. **A line begins with a line break, and does not end with one.** If the program stops in the middle of a line, the next one begins on a clean line, and nothing is spoiled but what we had not answered.\n3. **The number and the key are taken before the first `await`.** So two never get the same number, and whoever comes with the same key at the same moment waits for the promise of the first.\n4. **Fingerprints before the comparison:** `timingSafeEqual` throws if the lengths differ. So we compare the fingerprints of the two texts, and those always have one length.\n\n**And what it does not do:** all orders are in memory, so it is for a shop and not for a market. Two copies of the program on the same file spoil it, so run only one. And the limit goes back to zero with each start. The database of week 33 solves all three.'),
  solutionCode: `// ----- server.mjs -----
// server.mjs: the settings, the door, and the end. node --env-file=.env server.mjs
import { join } from "node:path";
import { createApp } from "./app.mjs";
import { openStore } from "./store.mjs";

const log = entry => console.log(JSON.stringify({ time: new Date().toISOString(), ...entry }));
const { API_KEY, HOOK_SECRET, PORT = "3000", DATA_DIR, ORIGIN = "https://shop.example", LIMIT = "60" } = process.env;

try {
  for (const [name, value] of Object.entries({ API_KEY, HOOK_SECRET })) if (!value) throw new Error(\`\${name} is missing. Put it into .env\`);
  const store = await openStore(DATA_DIR || join(import.meta.dirname, "data"));
  let stopping = false;
  const server = createApp({ store, apiKey: API_KEY, hookSecret: HOOK_SECRET, origin: ORIGIN, perMinute: Number(LIMIT), isStopping: () => stopping, log });
  await new Promise((ready, fail) => server.once("error", fail).listen(Number(PORT), "127.0.0.1", ready));
  log({ level: "info", event: "start", port: Number(PORT) });

  const stop = async why => {
    if (stopping) return;
    stopping = true;                                                 // /ready says 503 from now on
    log({ level: "info", event: "stop", why });
    await new Promise(ready => setTimeout(ready, 500));              // the doorkeeper needs a moment to see it
    const sweep = setInterval(() => server.closeIdleConnections(), 100), late = setTimeout(() => server.closeAllConnections(), 5000);
    await new Promise(ready => server.close(ready));                 // those inside finish
    clearInterval(sweep); clearTimeout(late);
    await store.close();
    if (process.connected) process.disconnect();                     // nothing is left to do, so the program ends by itself
  };
  for (const signal of ["SIGTERM", "SIGINT"]) process.once(signal, () => stop(signal));
  process.on("message", message => { if (message === "shutdown") stop("message"); });      // Windows has no SIGTERM
} catch (error) {
  console.error(error.code === "EADDRINUSE" ? \`port \${PORT} is in use: is another copy running?\` : error.message);
  process.exitCode = 1;
  if (process.connected) process.disconnect();
}

// ----- app.mjs -----
// app.mjs: the routes. It opens no door and reads no settings: all of it is handed in
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { createLimiter, hasKey, isSigned } from "./guard.mjs";
import { checkOrder } from "./order.mjs";

const LIMIT = 100_000, STATUSES = ["new", "paid", "refunded"];
const fault = (status, message, more) => Object.assign(new Error(message), { status, more });

async function readBody(req) {                                       // the bytes as they came
  const parts = [];
  let size = 0;
  for await (const part of req.iterator({ destroyOnReturn: false })) {
    size += part.length;
    if (size > LIMIT) throw fault(413, \`the body is larger than \${LIMIT} bytes\`);
    parts.push(part);
  }
  return Buffer.concat(parts);
}
const parse = raw => { try { return JSON.parse(raw.toString("utf8")); } catch { throw fault(400, "this is not JSON"); } };

export function createApp({ store, apiKey, hookSecret, origin, perMinute, isStopping, log }) {
  const waitFor = createLimiter(perMinute);
  const onlyWithKey = req => { if (!hasKey(req.headers.authorization, apiKey)) throw fault(401, "the key is not right"); };

  const routes = {
    "/health": { GET: () => ({ body: { ok: true } }) },
    "/ready": { GET: () => ({ status: isStopping() ? 503 : 200, body: { ok: !isStopping() } }) },
    "/orders": {
      async POST(req) {
        const who = (req.headers["x-forwarded-for"] ?? "").split(",").at(-1).trim() || req.socket.remoteAddress, seconds = waitFor(who);      // one doorkeeper: his is the last
        if (seconds > 0) throw fault(429, "too many orders, wait a little", { headers: { "retry-after": seconds } });
        if (!(req.headers["content-type"] ?? "").toLowerCase().startsWith("application/json")) throw fault(415, "send application/json");
        const { order, fields } = checkOrder(parse(await readBody(req)));
        if (fields) throw fault(422, "the order has faults", { body: { fields } });
        const saved = await store.add(order, req.headers["idempotency-key"]);
        if (!saved) throw fault(422, "this idempotency-key was used for another order");
        return { status: 201, headers: { location: \`/orders/\${saved.id}\` }, body: saved };
      },
      GET(req, url) {
        onlyWithKey(req);
        const status = url.searchParams.get("status"), limit = Number(url.searchParams.get("limit") || "20");
        if (status !== null && !STATUSES.includes(status)) throw fault(400, \`status is one of: \${STATUSES.join(", ")}\`);
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw fault(400, "limit is a whole number from 1 to 100");
        const all = [...store.orders.values()].filter(order => status === null || order.status === status).sort((a, b) => b.id - a.id);
        return { body: { total: all.length, orders: all.slice(0, limit) } };
      }
    },
    "/orders/:id": {
      GET(req, url) {
        onlyWithKey(req);
        const order = store.orders.get(Number(url.pathname.slice("/orders/".length)));
        if (!order) throw fault(404, "there is no such order");
        return { body: order };
      }
    },
    "/problems": { GET(req) { onlyWithKey(req); return { body: store.problems }; } },
    "/hooks/pay": {
      async POST(req) {
        const raw = await readBody(req);
        if (!isSigned(raw, req.headers["x-signature"], hookSecret)) throw fault(401, "the signature is not right");
        const event = parse(raw);
        if (typeof event?.id !== "string" || event.id === "") throw fault(400, "the event has no id");
        await store.take(event);                                     // on the disk, and only then 200
        return { body: { ok: true } };
      }
    }
  };
  const find = path => Object.hasOwn(routes, path) ? routes[path] : path.startsWith("/orders/") && !path.slice(8).includes("/") ? routes["/orders/:id"] : undefined;

  return createServer(async (req, res) => {
    const id = randomUUID(), began = performance.now(), path = req.url.split("?")[0];
    res.setHeader("x-request-id", id);
    res.setHeader("x-content-type-options", "nosniff");
    res.on("close", () => log({ level: res.statusCode >= 500 ? "error" : "info", event: "request", id, method: req.method, path, status: res.writableFinished ? res.statusCode : "cut off", ms: Math.round(performance.now() - began) }));
    const send = (status, body, headers = {}) => { res.writeHead(status, { ...(body && { "content-type": "application/json; charset=utf-8" }), ...(isStopping() && { connection: "close" }), ...headers }); res.end(body && JSON.stringify(body)); };
    try {
      if (req.headers.origin) {
        res.setHeader("vary", "Origin");
        if (req.headers.origin === origin) res.setHeader("access-control-allow-origin", origin);
        if (req.method === "OPTIONS") return send(204, undefined, { "access-control-allow-methods": "GET, POST", "access-control-allow-headers": "content-type, idempotency-key" });
      }
      const route = find(path);
      if (!route) throw fault(404, "there is nothing at this address");
      if (!Object.hasOwn(route, req.method)) throw fault(405, \`no \${req.method} here\`, { headers: { allow: Object.keys(route).join(", ") } });
      const { status = 200, body, headers } = await route[req.method](req, new URL(path + req.url.slice(path.length), "http://localhost"));
      send(status, body, headers);
    } catch (error) {
      if (!error.status) log({ level: "error", event: "crash", id, message: error.message, stack: error.stack });
      if (res.headersSent || req.destroyed && !req.complete) return res.destroy();
      send(error.status ?? 500, { error: error.status ? error.message : "something went wrong", ...error.more?.body, request: id }, { ...error.more?.headers, ...(!req.complete && { connection: "close" }) });
    }
  });
}

// ----- order.mjs -----
// order.mjs: what may come in, and what it costs. No server in here, and no disk
const PRICES = { "house-blend": 9200, "decaf": 10000, "yirgacheffe": 11000, "drip-bag": 450, "filter-paper": 1250 };      // halalas, without VAT
const isObject = value => typeof value === "object" && value !== null && !Array.isArray(value);

export function checkOrder(body) {                                   // { order } or { fields }: every fault at once
  const fields = {};
  if (!isObject(body)) return { fields: { body: "an object is needed" } };
  const only = (value, names, at) => { for (const name of Object.keys(value)) if (!names.includes(name)) fields[at + name] = "this field is not known"; };
  only(body, ["name", "phone", "items"], "");
  const name = typeof body.name === "string" ? body.name.trim() : "", phone = typeof body.phone === "string" ? body.phone : "";
  if (name.length < 2 || name.length > 80) fields.name = "2 to 80 letters";
  if (phone.length !== 10 || !phone.startsWith("05") || [...phone].some(c => c < "0" || c > "9")) fields.phone = "10 digits that begin with 05";
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 20) fields.items = "1 to 20 items";
  else body.items.forEach((item, i) => {
    if (!isObject(item)) { fields[\`items.\${i}\`] = "an object is needed"; return; }
    only(item, ["product", "bags"], \`items.\${i}.\`);
    if (typeof item.product !== "string" || !Object.hasOwn(PRICES, item.product)) fields[\`items.\${i}.product\`] = \`one of: \${Object.keys(PRICES).join(", ")}\`;
    if (!Number.isInteger(item.bags) || item.bags < 1 || item.bags > 50) fields[\`items.\${i}.bags\`] = "a whole number from 1 to 50";
  });
  if (Object.keys(fields).length > 0) return { fields };
  const items = body.items.map(({ product, bags }) => ({ product, bags }));
  const net = items.reduce((sum, { product, bags }) => sum + PRICES[product] * bags, 0), vat = Math.round(net * 15 / 100);
  return { order: { name, phone, items, net, vat, total: net + vat } };
}

// ----- guard.mjs -----
// guard.mjs: who is it, and how often do they come?
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const TOLERANCE = 300;                                               // seconds, in both directions
const print = text => createHash("sha256").update(text).digest();
const same = (a, b) => timingSafeEqual(print(a), print(b));          // the prints have one length, whatever came in

export const hasKey = (header, key) => same(header ?? "", \`Bearer \${key}\`);

export function isSigned(raw, header, secret, now = Date.now() / 1000) {
  const parts = (header ?? "").split(",").map(part => part.trim()), t = parts.find(part => part.startsWith("t="))?.slice(2);
  if (!t || !(Math.abs(now - Number(t)) <= TOLERANCE)) return false;
  const want = createHmac("sha256", secret).update(\`\${t}.\`).update(raw).digest("hex");
  return parts.some(part => part.startsWith("v1=") && same(part.slice(3), want));
}

export function createLimiter(limit, seconds = 60) {
  const times = new Map();
  return who => {                                                    // 0: come in. Otherwise the seconds to wait
    const now = Date.now() / 1000;
    for (const [name, list] of times) { const fresh = list.filter(one => now - one < seconds); if (fresh.length > 0) times.set(name, fresh); else times.delete(name); }
    const list = times.get(who) ?? [];
    if (list.length >= limit) return Math.ceil(list[0] + seconds - now);
    times.set(who, [...list, now]);
    return 0;
  };
}

// ----- store.mjs -----
// store.mjs: all that we know. One file to which lines are added, and the same in memory for reading
import { mkdir, open, readFile } from "node:fs/promises";
import { join } from "node:path";

const STATUS = { "payment.done": "paid", "payment.refunded": "refunded" };

export async function openStore(folder) {
  const orders = new Map(), keys = new Map(), events = new Map(), problems = [];
  let nextId = 1001, writing = Promise.resolve();

  function learn({ order, key, print, event }) {                     // the only place that changes what we know: at the start, and after each saving
    if (order) {
      orders.set(order.id, order);
      nextId = Math.max(nextId, order.id + 1);
      if (key) keys.set(key, { print, order: Promise.resolve(order) });
      return;
    }
    events.set(event.id, Promise.resolve());
    if (!Object.hasOwn(STATUS, event.type)) return;                  // not for us
    const { order: id, total } = event.data ?? {}, one = orders.get(id), time = Date.parse(event.at);
    const why = !one ? \`there is no order \${id}\` : total !== one.total ? \`order \${id} costs \${one.total}, and not \${total}\` : Number.isNaN(time) ? "the event has no time" : "";
    if (why) problems.push({ event: event.id, type: event.type, why });
    else if (!(time <= Date.parse(one.changed))) orders.set(id, { ...one, status: STATUS[event.type], changed: event.at });      // an older one comes too late
  }

  await mkdir(folder, { recursive: true });
  const path = join(folder, "gateway.jsonl");
  const text = await readFile(path, "utf8").catch(error => { if (error.code === "ENOENT") return ""; throw error; });
  for (const line of text.split("\\n")) { let entry; try { entry = JSON.parse(line); } catch { continue; } learn(entry); }      // half a line: it was never answered
  const file = await open(path, "a");

  const save = entry => {                                            // one after another. It is on the disk, and then it is true
    const saving = writing.then(async () => { await file.appendFile(\`\\n\${JSON.stringify(entry)}\`); await file.datasync(); learn(entry); });
    writing = saving.catch(() => {});
    return saving;
  };
  return {
    orders, problems,
    async add(order, key) {                                          // undefined: this key belongs to another order
      const print = JSON.stringify(order), before = keys.get(key);
      if (before) return before.print === print ? before.order : undefined;
      const full = { id: nextId++, status: "new", at: new Date().toISOString(), ...order };
      const saving = save({ order: full, key, print }).then(() => full);
      if (key) { keys.set(key, { print, order: saving }); saving.catch(() => keys.delete(key)); }
      return saving;
    },
    async take(event) {
      if (!events.has(event.id)) { const saving = save({ event }); events.set(event.id, saving); saving.catch(() => events.delete(event.id)); }
      await events.get(event.id);
    },
    async close() { await writing; await file.close(); }
  };
}`,
  pitfalls: [
    B('‏`await save()` بعد الجواب لا قبله. يعمل كل يوم، إلى يوم تنقطع فيه الكهرباء بين السطرين.', 'An `await save()` after the answer, and not before it. It works each day, until the day when the power goes between the two lines.'),
    B('قراءة الجسم كـJSON لكل المسارات، ثم البحث عن سبب خطأ التوقيع في دالة التوقيع.', 'Reading the body as JSON for all routes, and then looking for the wrong signature in the signing function.'),
    B('‏404 لطلب غير موجود قبل فحص المفتاح. الغريب يعرف الآن أي الأرقام موجودة.', 'A 404 for an order that is not there, before the key is checked. Now a stranger learns which numbers exist.'),
    B('رقم الطلب من `orders.size`. مع أول طلب محذوف، أو بعد تشغيل ناقص، يأخذ اثنان الرقم نفسه.', 'The number of an order from `orders.size`. With the first deleted order, two get the same number.'),
    B('‏500 حين يرسل أحد `null`. ‏`typeof null` هي `object`، فاسأل عنه باسمه.', 'A 500 when somebody sends `null`. The `typeof null` is `object`, so ask for it by name.'),
    B('ترويسة CORS على الجواب الناجح فقط. فترى الصفحة عند الخطأ «مشكلة شبكة»، ولا تعرف أن الهاتف ناقص رقماً.', 'The CORS header on good answers only. So with an error the page sees “a network problem”, and never learns that the phone lacks a digit.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconst url = new URL("/orders?status=paid&limit=5", "http://localhost");\nconsole.log(url.pathname);\n```', 'What is printed?\n\n```js\nconst url = new URL("/orders?status=paid&limit=5", "http://localhost");\nconsole.log(url.pathname);\n```'), ['/orders'], B('ما بعد علامة السؤال ليس من المسار، بل في `searchParams`.', 'What comes after the question mark is not part of the path. It is in `searchParams`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst query = new URLSearchParams("limit=5");\nconsole.log(typeof query.get("limit"));\n```', 'What is printed?\n\n```js\nconst query = new URLSearchParams("limit=5");\nconsole.log(typeof query.get("limit"));\n```'), ['string'], B('كل ما يأتي في العنوان نص. حوّله، ثم افحص الناتج.', 'All that comes in an address is text. Turn it into a number, and then check the result.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst body = null;\nconsole.log(typeof body === "object");\n```', 'What is printed?\n\n```js\nconst body = null;\nconsole.log(typeof body === "object");\n```'), ['true'], B('لذلك نضيف `body !== null` قبل أن نقرأ أي حقل منه.', 'That is why we add a `body !== null` before we read any field of it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst PRICES = { decaf: 10000 };\nconsole.log("toString" in PRICES, Object.hasOwn(PRICES, "toString"));\n```', 'What is printed?\n\n```js\nconst PRICES = { decaf: 10000 };\nconsole.log("toString" in PRICES, Object.hasOwn(PRICES, "toString"));\n```'), ['true false'], B('‏`in` ترى ما يرثه كل كائن. ونحن نسأل عن أصنافنا فقط.', '`in` sees what every object inherits. We ask only about our own products.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst net = 450;\nconsole.log(Math.round(net * 15 / 100));\n```', 'What is printed?\n\n```js\nconst net = 450;\nconsole.log(Math.round(net * 15 / 100));\n```'), ['68'], B('الناتج 67.5، ونصف الهللة يُرفع. ونحسب من المجموع لا من كل سطر.', 'The result is 67.5, and half a halala goes up. We work it out from the whole sum, and not for each line.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst given = "t=100,v1=ab,v1=cd";\nconst signs = given.split(",").filter(part => part.startsWith("v1="));\nconsole.log(signs.length);\n```', 'What is printed?\n\n```js\nconst given = "t=100,v1=ab,v1=cd";\nconst signs = given.split(",").filter(part => part.startsWith("v1="));\nconsole.log(signs.length);\n```'), ['2'], B('قد يأتي توقيعان وقت تغيير السر. نقبل إن صح أي منهما.', 'Two signatures may come while the secret is changed. We accept it if any of them is right.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst now = 1000, time = 1290;\nconsole.log(Math.abs(now - time) <= 300 ? "in time" : "refused");\n```', 'What is printed?\n\n```js\nconst now = 1000, time = 1290;\nconsole.log(Math.abs(now - time) <= 300 ? "in time" : "refused");\n```'), ['in time'], B('الساعة عندهم قد تسبق ساعتك. لذلك نقيس في الاتجاهين.', 'Their clock may be ahead of yours. That is why we measure in both directions.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst order = { status: "refunded", changed: 11 };\nconst event = { status: "paid", at: 10 };\nif (event.at > order.changed) order.status = event.status;\nconsole.log(order.status);\n```', 'What is printed?\n\n```js\nconst order = { status: "refunded", changed: 11 };\nconst event = { status: "paid", at: 10 };\nif (event.at > order.changed) order.status = event.status;\nconsole.log(order.status);\n```'), ['refunded'], B('وصل متأخراً، وهو أقدم مما عندنا. ترتيب الوصول ليس ترتيب الحدوث.', 'It came late, and is older than what we have. The order of arrival is not the order of what happened.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nlet next = 1001;\nconst take = async () => { const id = next++; await null; return id; };\nPromise.all([take(), take()]).then(ids => console.log(ids.join(" ")));\n```', 'What is printed?\n\n```js\nlet next = 1001;\nconst take = async () => { const id = next++; await null; return id; };\nPromise.all([take(), take()]).then(ids => console.log(ids.join(" ")));\n```'), ['1001 1002'], B('الرقم يُؤخذ قبل أول `await`، فلا يدخل أحد بين السؤال والأخذ.', 'The number is taken before the first `await`, so nobody gets in between the asking and the taking.'), {}),
    T(B('أي رقم حال لطلب JSON سليم الشكل، وهاتفه ناقص رقماً، كما اتفقنا؟', 'Which status is for an order that is sound JSON, with a phone that lacks a digit, as we agreed?'), ['422'], B('فهمنا الشكل ورفضنا المحتوى. و400 لما ليس JSON أصلاً.', 'We understood the form and refused the content. A 400 is for what is no JSON at all.'), {}),
    T(B('أي رقم حال لمسار موجود بطريقة لا يقبلها، مثل `DELETE /orders`؟', 'Which status is for a path that is there, with a method that it does not take, such as `DELETE /orders`?'), ['405'], B('ومعه ترويسة `Allow` فيها الطرق المقبولة.', 'And with it comes the header `Allow`, with the methods that it does take.'), {}),
    T(B('أي رقم حال حين يأتي طلب القراءة بلا مفتاح؟', 'Which status is for a request to read that comes without a key?'), ['401'], B('لا نعرف من أنت. و403 لمن نعرفه ولا يحق له.', 'We do not know who you are. A 403 is for somebody we know, who may not do this.'), {}),
    T(B('ما اسم الترويسة التي تقول في جواب 201 أين الطلب الجديد؟', 'What is the name of the header that says in a 201 where the new order is?'), ['Location', 'location'], B('مثل `/orders/1001`. ولا فرق بين الحروف الكبيرة والصغيرة في أسماء الترويسات.', 'For example `/orders/1001`. Capital and small letters make no difference in the names of headers.'), {}),
    T(B('كم معاملاً لدالة الأخطاء في Express؟ اكتب الرقم.', 'How many parameters does an error handler in Express have? Write the digit.'), ['4'], B('‏`(error, req, res, next)`. بثلاثة تصير حلقة عادية ولا يصلها الخطأ.', '`(error, req, res, next)`. With three it is an ordinary link of the chain, and no error ever reaches it.'), {}),
    T(B('أكمل: ‏`createHmac("sha256", secret).update(raw).digest("____")` لتوقيع مثل `5f8a…`.', 'Complete: `createHmac("sha256", secret).update(raw).digest("____")` for a signature such as `5f8a…`.'), ['hex'], B('بعض الشركات تكتبه بـbase64. اقرأ وثائقها، فالفكرة واحدة.', 'Some companies write it in base64. Read their documentation, for the idea is the same.'), {}),
    T(B('أي رمز خطأ يأتي حين تستمع على منفذ يستعمله برنامج آخر؟', 'Which error code comes when you listen on a port that another program uses?'), ['EADDRINUSE'], B('غالباً نسخة ثانية من برنامجك لم تُغلق بعد.', 'Most often it is a second copy of your own program, which was not closed.'), {}),
    Q(B('لماذا نستمع على `127.0.0.1` خلف البواب؟', 'Why do we listen on `127.0.0.1` behind a doorkeeper?'), [
      B('كي لا يصل أحد إلا من الباب', 'so that nobody gets in except by the door'),
      B('لأن Node أسرع على هذا العنوان', 'because Node is faster on this address'),
      B('كي تعمل الشهادة', 'so that the certificate works'),
      B('لأن المنفذ 3000 يشترط ذلك', 'because the port 3000 demands it')
    ], B('من يصل مباشرة يكتب الترويسات التي يشاء، ولا قفل بينكما.', 'Whoever comes directly writes the headers they like, and there is no lock between you.')),
    Q(B('لماذا نحدّ حجم الجسم أثناء القراءة، لا بعدها؟', 'Why do we limit the size of a body while reading it, and not afterwards?'), [
      B('بعدها تكون الذاكرة قد امتلأت', 'afterwards the memory is full already'),
      B('بعدها لا نعرف الحجم', 'afterwards the size is not known'),
      B('لأن `JSON.parse` ترفض النص الطويل', 'because `JSON.parse` refuses a long text'),
      B('كي يصل الجواب مضغوطاً', 'so that the answer arrives compressed')
    ], B('من يرسل عشرة غيغابايت لا ينتظر رأيك في آخرها.', 'Whoever sends ten gigabytes does not wait for your opinion at the end of them.')),
    Q(B('دالة `async` رمت خطأ في خادم `node:http` بلا `try`. ماذا يحدث؟', 'An `async` function throws in a `node:http` server without a `try`. What happens?'), [
      B('يموت البرنامج لكل الزوار', 'the program dies for all visitors'),
      B('يأخذ هذا الزائر 500 وحده', 'only this visitor gets a 500'),
      B('يُعاد الطلب مرة ثانية', 'the request is tried a second time'),
      B('لا شيء، ويُكتب تحذير', 'nothing, and a warning is written')
    ], B('وعد مرفوض بلا من يمسكه ينهي Node برقم خروج 1.', 'A rejected promise that nobody catches ends Node with the exit code 1.')),
    Q(B('أين تضع `app.use(express.json())` وعندك طريق `/hooks/pay`؟', 'Where do you put `app.use(express.json())` if you have a route `/hooks/pay`?'), [
      B('بعد طريق الحدث', 'after the route for events'),
      B('في أول سطر دائماً', 'in the very first line of the file'),
      B('بعد دالة الأخطاء', 'after the error handler'),
      B('داخل كل طريق مرتين', 'inside each route, twice')
    ], B('هذا الطريق يحتاج إلى البايتات كما وصلت، قبل أن يقرأها أحد.', 'That route needs the bytes as they came, before anybody has read them.')),
    Q(B('لماذا لا تُظهر للزائر رسالة خطأ 500 كما هي؟', 'Why do you not show the visitor the message of a 500 as it is?'), [
      B('قد تكشف مساراً أو اسم جدول', 'it may give away a path or the name of a table'),
      B('لأنها طويلة على الشاشة الصغيرة', 'because it is too long for a small screen'),
      B('لأن JSON لا يحمل نصاً كهذا', 'because JSON cannot carry such a text'),
      B('لأن المتصفح يخفيها', 'because the browser hides it anyway')
    ], B('الزائر يأخذ رقم الطلب، والتفاصيل تحت الرقم نفسه في السجل.', 'The visitor gets the number of the request, and the details are in the log under that number.')),
    Q(B('ما فائدة أن يعيد `createApp` تطبيقاً بلا أن يفتح منفذاً؟', 'What is the use of a `createApp` that returns an app and opens no port?'), [
      B('نختبره على منفذ نختاره', 'a test can run it on a port of its own'),
      B('يعمل بلا ذاكرة تقريباً', 'it works with almost no memory'),
      B('لا يحتاج إلى دالة أخطاء', 'it needs no error handler'),
      B('يمنع وصول الغرباء إليه', 'it keeps strangers away from it')
    ], B('والملف الرئيسي وحده يقرأ الإعدادات ويفتح الباب.', 'And only the main file reads the settings and opens the door.')),
    Q(B('أرسلت الصفحة `{ product: "decaf", bags: 2, price: 1 }`. ماذا يفعل خادمنا؟', 'The page sent `{ product: "decaf", bags: 2, price: 1 }`. What does our server do?'), [
      B('يرفضه ويذكر `price`', 'it refuses it and names `price`'),
      B('يأخذ السعر ويحسب به', 'it takes the price and works with it'),
      B('يقبله ويحسب متوسط السعرين', 'it takes it and uses the average of both prices'),
      B('يجيب بـ500 فقط', 'it answers with a plain 500')
    ], B('السعر من قائمتنا. وحقل لا نعرفه خطأ يستحق أن يعرفه المرسل.', 'The price comes from our list. And a field that we do not know is a mistake the sender should hear about.')),
    Q(B('لماذا تعيد كل الحقول الخاطئة في جواب واحد؟', 'Why do you return all faulty fields in one answer?'), [
      B('كي يصلحها الزبون مرة واحدة', 'so that they are repaired in one go'),
      B('لأن 422 لا يُرسل مرتين', 'because a 422 cannot be sent twice'),
      B('كي يصغر حجم السجل', 'so that the log stays small'),
      B('كي نعرف أي متصفح يستعمله', 'so that we know which browser was used')
    ], B('خطأ بعد خطأ بعد خطأ: ثلاث محاولات، ثم يغلق الصفحة.', 'One error after another after another: three tries, and then they close the page.')),
    Q(B('المفتاح `k-1` جاء ثانية ومعه طلب **مختلف**. ما الجواب؟', 'The key `k-1` comes again with a **different** order. What is the answer?'), [
      B('‏422: المفتاح لطلب آخر', '422: the key belongs to another order'),
      B('‏201 بالطلب الأول كما هو', '201 with the first order, just as it was before'),
      B('‏201 بطلب جديد', '201 with a new order'),
      B('‏200 بلا جسم', '200 without a body')
    ], B('إن أعدنا الأول ظن المرسل أن طلبه الثاني حُفظ.', 'If we returned the first, the sender would think that the second order was saved.')),
    Q(B('لماذا نحفظ **وعد** الحفظ في قائمة المفاتيح، لا نتيجته؟', 'Why do we keep the **promise** of the saving in the list of keys, and not its result?'), [
      B('كي يجده من يأتي قبل أن ينتهي', 'so that a second press finds it in time'),
      B('لأن الوعد أصغر في الذاكرة', 'because a promise is smaller in memory'),
      B('كي نستطيع إلغاءه لاحقاً', 'so that we can cancel it later'),
      B('لأن `Map` تقبل الوعود فقط', 'because a `Map` takes only promises')
    ], B('ضغطتان في اللحظة نفسها: الثانية تنتظر الأولى وتأخذ جوابها.', 'Two presses at the same moment: the second waits for the first, and gets its answer.')),
    Q(B('عنوان الـwebhook طويل ولا يُخمَّن. هل يكفي؟', 'The address of the webhook is long and cannot be guessed. Is that enough?'), [
      B('لا، فقد يظهر في سجل أو صورة', 'no, it may show up in a log or a picture'),
      B('نعم، إن كان أطول من 32 حرفاً', 'yes, if it is longer than 32 letters'),
      B('نعم، ما دام الموقع بقفل', 'yes, as long as the site has the lock'),
      B('لا، لأن العناوين الطويلة بطيئة', 'no, because long addresses are slower to open')
    ], B('والتوقيع يثبت المرسل حتى لو عرف الجميع العنوان.', 'And a signature proves the sender, even if everybody knows the address.')),
    Q(B('لماذا `timingSafeEqual` وليس `===`؟', 'Why a `timingSafeEqual`, and not a `===`?'), [
      B('وقتها لا يكشف كم حرفاً صحيحاً', 'its time does not tell how many letters were right'),
      B('لأن `===` لا تقارن النصوص الطويلة', 'because `===` cannot compare long texts'),
      B('لأنها أسرع على كل حال', 'because it is faster in every case'),
      B('لأنها تتجاهل حالة الحروف', 'because it ignores capital letters')
    ], B('والتي تتوقف عند أول اختلاف تخبر من يقيس الوقت بشيء.', 'One that stops at the first difference tells something to whoever measures the time.')),
    Q(B('شركة الدفع أرسلت الحدث نفسه ثلاث مرات. لماذا غالباً؟', 'The payment company sent the same event three times. Why, most likely?'), [
      B('تأخر جوابك عن مهلتهم', 'your answer came after their time limit'),
      B('دفع الزبون ثلاث مرات', 'the customer paid three times'),
      B('السر المشترك قديم', 'the shared secret is an old one'),
      B('كل حدث يُرسل ثلاثاً دائماً', 'each event is always sent three times over')
    ], B('احفظ وأجب فوراً، ثم اعمل. والمكرر يُعرف برقمه.', 'Save and answer at once, and work afterwards. And a repeated one is known by its id.')),
    Q(B('وصل دفع بمبلغ 2.30 لطلب ثمنه 230. ما الصواب؟', 'A payment of 2.30 arrives for an order of 230. What is right?'), [
      B('لا يتغيّر الطلب، وينظر إنسان', 'the order stays as it is, and a person looks'),
      B('يصير مدفوعاً، فالتوقيع صحيح', 'it becomes paid, for the signature is right'),
      B('نجيب بـ422 كي يعيدوه', 'we answer with a 422, so that they repeat it'),
      B('نحذف الطلب ونعتذر', 'we delete the order and say sorry')
    ], B('التوقيع يقول من أرسل، لا أن المبلغ صحيح. والإعادة لا تصلحه.', 'A signature tells who sent it, and not that the amount is right. And repeating does not repair it.')),
    Q(B('كان الخادم مغلقاً ساعتين. كيف تعرف أنه لم يفتك دفع؟', 'The server was off for two hours. How do you know that you missed no payment?'), [
      B('تسأل الشركة عن قائمتها وتقارن', 'you ask the company for its list, and compare'),
      B('تنتظر شكوى الزبون', 'you wait for a customer to complain'),
      B('تقرأ سجلك لهاتين الساعتين', 'you read your own log of these two hours'),
      B('لا يفوت شيء أبداً مع webhook', 'with a webhook nothing is ever missed')
    ], B('سجلك لا يعرف ما لم يصل. والحقيقة عندهم، فاسأل كل ليلة.', 'Your log does not know what did not arrive. The truth is with them, so ask each night.')),
    Q(B('صفحة 502 ظهرت، وسجل خادمك ساكت. أين تبدأ؟', 'A 502 page shows up, and the log of your server is silent. Where do you begin?'), [
      B('هل يعمل الخادم على هذا المنفذ؟', 'does the server run on that port?'),
      B('هل كلمة السر صحيحة؟', 'is the password the right one?'),
      B('هل صفحة المتجر محفوظة بـUTF-8؟', 'is the page of the shop saved as UTF-8?'),
      B('هل متصفح الزائر قديم؟', 'does the visitor have an old browser?')
    ], B('البواب يقول إنه لم يجد أحداً. فابدأ بمن لم يكن موجوداً.', 'The doorkeeper says that nobody was there. So begin with the one who was missing.')),
    Q(B('لماذا لا يُحسب طلب شركة الدفع في حد الطلبات؟', 'Why do the requests of the payment company not count for the limit?'), [
      B('كلها من عنوان واحد وموقّعة', 'they are signed, and all from one address'),
      B('لأنها لا تمر بالبواب', 'because they do not pass the doorkeeper'),
      B('لأنها أصغر من أن تُحسب', 'because they are too small to be counted'),
      B('لأن 429 لا يعمل مع POST', 'because a 429 does not work with a POST')
    ], B('ليلة التخفيضات تأتي مئات الأحداث من خادم واحد.', 'On the night of a sale, hundreds of events come from a single server.')),
    Q(B('أي شيء يحمي `POST /orders` من برنامج ليس متصفحاً؟', 'What protects `POST /orders` from a program that is no browser?'), [
      B('الفحص والحد', 'the check and the limit'),
      B('إذن CORS للمتجر وحده', 'the permission of CORS for the shop alone'),
      B('ترويسات helmet كلها', 'all the headers of helmet'),
      B('إخفاء العنوان في الصفحة', 'hiding the address in the page')
    ], B('‏CORS والترويسات يطبقها المتصفح. وبرنامج آخر لا يقرؤها أصلاً.', 'CORS and those headers are carried out by the browser. Another program does not even read them.')),
    Q(B('أين تسأل: هل قاعدة البيانات تعمل؟', 'Where do you ask whether the database works?'), [
      B('في `/ready`', 'in `/ready`'),
      B('في `/health`', 'in `/health`'),
      B('في الاثنين معاً', 'in both of them'),
      B('لا تسأل أبداً', 'you never ask that')
    ], B('‏`/health` السلبي يعيد تشغيلك، وهذا لا يصلح قاعدة متوقفة.', 'A bad `/health` gets you restarted, and that does not repair a database that is off.')),
    Q(B('وصلت إشارة الوقوف، وطلب في منتصفه. ماذا يفعل الخادم؟', 'The signal to stop arrives, and one request is halfway. What does the server do?'), [
      B('يكمله، ولا يأخذ جديداً', 'it finishes it, and takes no new one'),
      B('يقطعه ويخرج فوراً', 'it cuts it off and leaves at once'),
      B('يكمله، ثم ينتظر غيره ساعة', 'it finishes it, and then waits an hour for others'),
      B('يتجاهل الإشارة', 'it ignores the signal')
    ], B('ومعه حد من الثواني، كي لا يمنعه زائر واحد لا ينتهي.', 'And with a limit of some seconds, so that one visitor who never ends cannot hold it.')),
    T(B('أكمل النداء الذي يغلق الاتصالات الفارغة: ‏`server.____()`', 'Complete the call that closes the empty connections: `server.____()`'), ['closeIdleConnections'], B('بدونها تنتظر `close` ثوانيَ على اتصالات لا يستعملها أحد.', 'Without it `close` waits for seconds on connections that nobody uses.'), {}),
    O(B('رتّب طريق طلب جديد داخل البوابة.', 'Put in order the way of a new order through the gateway.'), [
      B('الحد لكل عنوان', 'the limit for each address'),
      B('قراءة الجسم بحد للحجم', 'reading the body, with a limit of its size'),
      B('فحص كل الحقول', 'checking all fields'),
      B('حساب السعر', 'working out the price'),
      B('الحفظ على القرص', 'saving on the disk'),
      B('‏201 مع `Location`', '201 with a `Location`')
    ], B('الأرخص أولاً: من تجاوز الحد لا نقرأ جسمه حتى.', 'The cheapest first: if somebody is over the limit, we do not even read the body.')),
    O(B('رتّب سلسلة Express في تطبيق سليم.', 'Put in order the chain of a sound Express app.'), [
      B('السجل ورقم الطلب', 'the log and the number of the request'),
      B('طريق الأحداث بالجسم الخام', 'the route for events, with the raw body'),
      B('‏`express.json()`', '`express.json()`'),
      B('بقية المسارات', 'the other routes'),
      B('«لا يوجد» 404', '“nothing here”, 404'),
      B('دالة الأخطاء', 'the error handler')
    ], B('كل حلقة ترى ما مر بما قبلها، والأخطاء تقع في آخرها.', 'Each link sees what came through the ones before it, and the errors fall to the last.')),
    O(B('دفع وصل مرتين، والثانية بعد دقيقة. رتّب ما حدث.', 'A payment arrived twice, the second time a minute later. Put in order what happened.'), [
      B('وصل الحدث وحُفظ', 'the event arrived and was saved'),
      B('ضاع الجواب 200 في الطريق', 'the answer 200 was lost on its way'),
      B('انتهت مهلة المرسل', 'the time limit of the sender ran out'),
      B('أرسله ثانية بالرقم نفسه', 'it was sent again with the same id'),
      B('وجدنا الرقم في الدفتر', 'we found the id in the notebook'),
      B('أجبنا 200 بلا عمل', 'we answered 200 and did no work')
    ], B('لم يخطئ أحد هنا. هذا يوم عادي في شبكة حقيقية.', 'Nobody made a mistake here. It is an ordinary day on a real network.'))
  ]
};
