// JavaScript week 14, day 6 — review, the project (one API client, and the evening job that brings the paid orders to a courier in a bad mood), and the test of the week.
// The project was checked 2027-01-02 in Node 24: the solution gets 20 of 20, an empty file does not start, and each of 70 single mistakes put in on purpose gets less than 20 (one more changes nothing that can be seen). The evening job was run with the token, without it, and with a wrong one.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('عميل واحد لكل الخدمات', 'One client for all services'),
  goal: B('تجمع الأسبوع كله في ملف واحد يسأل أي خدمة: بعنوان سليم، وخطأ مفهوم، وإعادة لا تضر، ومهلة وسرعة. ثم اختبار الأسبوع.',
        'You bring the whole week together in one file that asks any service: with a sound address, an error that says something, a second try that does no harm, a time limit and a pace. Then the test of the week.'),
  review: [
    B('السؤال له طريقة وعنوان وترويسات وجسم. والجواب رقم أولاً، ثم جسم يحتاج إلى `await` ثانية.', 'A question has a method, an address, headers and a body. The answer is a number first, and then a body that needs a second `await`.'),
    B('‏`fetch` لا ترمي خطأ مع 404 ولا 500. ترميه فقط حين لا يصل جواب. افحص `response.ok` دائماً.', '`fetch` throws nothing for a 404 or a 500. It throws only when no answer comes. Always look at `response.ok`.'),
    B('‏4xx: صحّح سؤالك. ‏5xx و429: أعد لاحقاً، وكما يقول `retry-after`. ولا رقم: اسأل هل وصل سؤالك أم لا.', '4xx: correct your question. 5xx and 429: again later, as `retry-after` says. No number: ask yourself whether your question arrived.'),
    B('‏`POST` لا يُعاد بلا مفتاح. والمفتاح يُصنع قبل الإرسال الأول، ويبقى نفسه في كل محاولة.', 'A `POST` is not sent again without a key. The key is made before the first sending, and stays the same in each try.'),
    B('السر في `.env` وفي الترويسة، وليس في الكود ولا في العنوان ولا في صفحة. ورسالة CORS يحلها الخادم.', 'A secret is in `.env` and in the header, and never in the code, the address or a page. And a CORS message is solved at the server.'),
    B('القائمة تأتي صفحات، والخادم له سرعة. اقرأ حتى النهاية، وبسرعة يسمح بها، وبحدّ للحلقة.', 'A list comes in pages, and a server has a pace. Read to the end, at the pace it allows, and with a limit for the loop.')
  ],
  project: B('**مشروع الأسبوع: عميل واحد لكل الخدمات.** كل مساء تفتح سارة صفحة المتجر وصفحة شركة الشحن، وتنسخ الطلبات المدفوعة من الأولى إلى الثانية. البرنامج يستطيع ذلك، لكن شركة الشحن متقلبة: مشغولة أحياناً، وتعيد صفحة ويب مكان JSON أحياناً، وتصنع الطرد أحياناً ويضيع جوابها.\n\nفي كل برنامج كتبته هذا الأسبوع كررت الأسطر نفسها: العنوان، والترويسات، و`response.ok`، والإعادة. **اكتبها هذه المرة مرة واحدة:** ملف `client.mjs`، ويستعمله برنامج المساء الجاهز مع المتجر ومع شركة الشحن.\n\n```text\nevening/\n  api.mjs         the shop: the same file as in day one\n  courier.mjs     the courier, on port 3901\n  evening.mjs     the job of the evening, ready\n  client.mjs      <- you write this one\n  check.mjs       the checker\n  .env            <- you make this one:  COURIER_TOKEN=practice-courier\n  .gitignore      <- and this one:       .env\n```\n\n**الدالة:** ‏`export function createClient(options)`\n\n| في `options` | المعنى | إن لم يُعطَ |\n| --- | --- | --- |\n| `base` | العنوان الأساسي، بشرطة في آخره أو بدونها | مطلوب |\n| `token` | المفتاح | لا يوجد |\n| `ms` | مهلة كل محاولة | `10000` |\n| `tries` | عدد المحاولات كلها | `4` |\n| `first` | الانتظار الأول قبل الإعادة | `500` |\n| `longest` | أطول انتظار نقبله | `60000` |\n| `gap` | أقل مدة بين بداية سؤالين | `0` |\n| `wait` | الدالة التي تنتظر: `wait(ms)` | مؤقت عادي |\n| `now` | الوقت الآن بالميلي ثانية | `Date.now` |\n\n**وتعيد كائناً فيه ثلاث دوال:**\n\n- ‏`get(path, query, { signal })`: تعيد البيانات.\n- ‏`send(method, path, data, { key, signal })`: تعيد البيانات، أو `null` إن كان الجسم فارغاً.\n- ‏`all(path, query, name, { signal })`: تقرأ كل الصفحات، وتعيد قائمة واحدة مما في `answer[name]`. وعدد الصفحات في `answer.pages`.\n\n**المطلوب:**\n\n1. **العنوان:** ‏`orders` و`/orders` يعطيان الشيء نفسه، ولا يضيع `v2` من الأساس. وفي الاستعلام تُترك القيم `undefined` و`null` و`""`، ويبقى الصفر.\n2. **المفتاح السري:** في `authorization: Bearer …` فقط. لا يظهر في العنوان ولا في رسالة خطأ. وبلا `token` لا توجد هذه الترويسة.\n3. **الإرسال:** ‏JSON ومعه `content-type`، إن كانت هناك بيانات فقط. والطريقة بحروف كبيرة ولو كُتبت صغيرة. و`key` في `idempotency-key`.\n4. **الخطأ:** في رسالته الرقم والطريقة والعنوان والسبب من `data.error`. وعليه `status` و`fields` و`temporary`. المؤقت: 408 و429 و5xx، وكل سؤال بلا جواب.\n5. **جواب ليس JSON:** خطأ فيه `not JSON` وبداية النص، ولو كان الرقم 200. ولا يُعاد إلا إن كان الرقم مؤقتاً.\n6. **الإعادة:** للخطأ المؤقت فقط، **وفقط إن كانت لا تضر**: ‏`GET` و`PUT` و`DELETE`، أو معه مفتاح، أو الرقم 429، أو لم يصل السؤال أصلاً (`ENOTFOUND` و`ECONNREFUSED` و`UND_ERR_CONNECT_TIMEOUT`).\n7. **الانتظار:** كما يقول `retry-after`، بالثواني أو كوقت. وإلا فحتى `first`، ثم ضعفه، ثم ضعف الضعف، والمدة الفعلية عشوائية بين نصف ذلك وكله. وإن كان أطول من `longest` فالخطأ في الحال.\n8. **المهلة:** لكل محاولة مهلتها، وتشمل قراءة الجسم. وفي الرسالة عدد الميلي ثوانٍ.\n9. **الإلغاء من الخارج:** ‏`AbortError`، ولا سؤال بعده، ولو جاء الإلغاء أثناء الانتظار.\n10. **القائمة الطويلة:** حتى آخر صفحة، ومع المرشحات في كل صفحة، وبحد أقصى ألف صفحة ثم خطأ.\n11. **السرعة:** ‏`gap` واحد لكل أسئلة العميل، ولو بدأت كلها معاً.\n\n**طريقة العمل:** ابدأ بـ`get` وحدها بلا إعادة، وشغّل الفاحص. ثم أضف الأجزاء بترتيب القائمة، واحفظ في git بعد كل جزء. كل جزء كتبته في تدريبات هذا الأسبوع، فابحث عنه هناك. لا تنظر إلى الحل قبل 15 من 20.\n\n```bash\nnode check.mjs\nnode --env-file=.env evening.mjs\n```\n\nالفاحص له خادم صغير خاص به، ولا ينتظر انتظاراً حقيقياً، فينتهي في ثانيتين تقريباً.',
        '**The project of the week: one client for all services.** Each evening Sara opens the page of the shop and the page of the courier, and copies the paid orders from one to the other. A program can do that, but this courier has its moods: now it is busy, now it sends a web page in place of JSON, and now it makes the parcel and its answer gets lost.\n\nIn each program of this week you wrote the same lines again: the address, the headers, `response.ok`, the second try. **This time write them once:** a file `client.mjs`, which the ready evening program uses for the shop and for the courier.\n\n```text\nevening/\n  api.mjs         the shop: the same file as in day one\n  courier.mjs     the courier, on port 3901\n  evening.mjs     the job of the evening, ready\n  client.mjs      <- you write this one\n  check.mjs       the checker\n  .env            <- you make this one:  COURIER_TOKEN=practice-courier\n  .gitignore      <- and this one:       .env\n```\n\n**The function:** `export function createClient(options)`\n\n| In `options` | What it means | If it is not given |\n| --- | --- | --- |\n| `base` | the base URL, with or without a slash at its end | it is needed |\n| `token` | the secret key | there is none |\n| `ms` | the time limit of each try | `10000` |\n| `tries` | the number of tries in all | `4` |\n| `first` | the first wait before another try | `500` |\n| `longest` | the longest wait that we accept | `60000` |\n| `gap` | the shortest time between two starts | `0` |\n| `wait` | the function that waits: `wait(ms)` | a plain timer |\n| `now` | the time now in milliseconds | `Date.now` |\n\n**It returns an object with three functions:**\n\n- `get(path, query, { signal })`: returns the data.\n- `send(method, path, data, { key, signal })`: returns the data, or `null` if the body is empty.\n- `all(path, query, name, { signal })`: reads all pages, and returns one list of what is in `answer[name]`. The number of pages is in `answer.pages`.\n\n**What it has to do:**\n\n1. **The address:** `orders` and `/orders` give the same, and the `v2` of the base does not get lost. In the query, `undefined`, `null` and `""` are left out, and a zero stays.\n2. **The secret key:** only in `authorization: Bearer …`. It never shows in the address or in an error message. Without a `token` there is no such header.\n3. **Sending:** JSON with its `content-type`, and only if there is data. The method goes in capital letters, even if it was written small. And `key` goes into `idempotency-key`.\n4. **The error:** its message has the number, the method, the address and the reason from `data.error`. It carries `status`, `fields` and `temporary`. Temporary are 408, 429 and 5xx, and each question without an answer.\n5. **An answer that is not JSON:** an error with `not JSON` and the beginning of the text, even with a 200. It is tried again only if the number is a temporary one.\n6. **Trying again:** only for a temporary error, **and only if it does no harm**: `GET`, `PUT` and `DELETE`, or with a key, or with a 429, or if the question never arrived (`ENOTFOUND`, `ECONNREFUSED`, `UND_ERR_CONNECT_TIMEOUT`).\n7. **The wait:** as `retry-after` says, in seconds or as a time. Otherwise up to `first`, then twice that, then twice again, and the real wait is by chance between half of it and all of it. If it is longer than `longest`, the error comes at once.\n8. **The time limit:** each try has its own, and it covers the reading of the body. The message says how many milliseconds.\n9. **Cancelling from outside:** an `AbortError`, and no question after it, even if it comes during a wait.\n10. **The long list:** to the last page, with the filters in each page, and at most a thousand pages and then an error.\n11. **The pace:** one `gap` for all questions of the client, even if they all start at once.\n\n**How to work:** begin with `get` alone and no second try, and run the checker. Then add the parts in the order of the list, and save in git after each. You wrote each part in the drills of this week, so look for it there. Do not look at the solution before 15 of 20.\n\n```bash\nnode check.mjs\nnode --env-file=.env evening.mjs\n```\n\nThe checker has a small server of its own and does not really wait, so it ends in about two seconds.'),
  data: `// ----- courier.mjs -----
// courier.mjs: the API of a courier that is not always in a good mood. It lives in memory, next to your program.
//   POST /v1/parcels   { order, name, total }   with "authorization: Bearer …" and "idempotency-key"   -> 201 { parcel }
//   GET  /v1/parcels   ?page=1                  -> { parcels: […], page, pages, total }
import { createServer } from "node:http";
export const COURIER = "http://localhost:3901/v1/";
const parcels = [], keys = new Map();
let n = 0;

const server = createServer(async (request, response) => {
  let text = ""; for await (const part of request) text += part;
  const url = new URL(request.url, COURIER), send = (status, body, headers) => response.writeHead(status, { "content-type": "application/json", ...headers }).end(JSON.stringify(body));
  if (request.headers.authorization !== "Bearer practice-courier") return send(401, { error: "who are you?" });
  if (url.pathname !== "/v1/parcels") return send(404, { error: "no such address" });
  n += 1;
  if (n % 7 === 3) return send(503, { error: "busy" }, { "retry-after": "1" });
  if (n % 11 === 0) return response.writeHead(502, { "content-type": "text/html" }).end("<html><h1>Bad gateway</h1></html>");
  if (request.method === "GET") {
    const page = Number(url.searchParams.get("page") ?? 1);
    return send(200, { parcels: parcels.slice((page - 1) * 5, page * 5), page, pages: Math.ceil(parcels.length / 5), total: parcels.length });
  }
  const key = request.headers["idempotency-key"], order = JSON.parse(text);
  if (order.total > 130) return send(422, { error: "please correct the parcel", fields: { phone: "is needed above 130 SAR" } });
  if (!key || !keys.has(key)) { parcels.push({ parcel: \`SW-\${2001 + parcels.length}\`, order: order.order }); if (key) keys.set(key, parcels.at(-1)); }
  if (n % 7 === 5) return request.socket.destroy();                       // the parcel is made, and the answer gets lost
  if (n % 7 === 0) await new Promise(ready => setTimeout(ready, 5000).unref());      // … or comes much too late
  send(201, key ? keys.get(key) : parcels.at(-1));
});
await new Promise(ready => server.listen(3901, "localhost", ready));
server.unref(); server.on("connection", socket => socket.unref());

// ----- evening.mjs -----
// node --env-file=.env evening.mjs      every evening: the paid orders of the shop go to the courier
// .env:   COURIER_TOKEN=practice-courier
import { BASE } from "./api.mjs";
import { COURIER } from "./courier.mjs";
import { createClient } from "./client.mjs";

const token = process.env.COURIER_TOKEN;
if (!token) throw new Error("COURIER_TOKEN is missing: put it into .env, and run with --env-file=.env");
const shop = createClient({ base: BASE }), courier = createClient({ base: COURIER, token, ms: 1000, first: 200, gap: 50 });
const start = Date.now(), refused = [], problems = [];

const orders = await shop.all("orders", { status: "paid" }, "orders");
for (const order of orders) {
  const parcel = { order: order.id, name: order.name, total: order.total };
  try { await courier.send("POST", "parcels", parcel, { key: \`parcel-\${order.id}\` }); }
  catch (error) {
    if (error.status === 401) throw error;                       // nothing will work today
    (error.status === 422 ? refused : problems).push(\`  \${order.id} \${error.fields ? Object.entries(error.fields).flat().join(" ") : error.message}\`);
  }
}

const parcels = await courier.all("parcels", {}, "parcels");
console.log(\`\${orders.length} paid orders, \${parcels.length} parcels, \${((Date.now() - start) / 1000).toFixed(1)} s\`);
if (refused.length) console.log("Refused, a person has to look:\\n" + refused.join("\\n"));
if (problems.length) console.log("Not clear, ask the courier:\\n" + problems.join("\\n"));
if (new Set(parcels.map(p => p.order)).size !== parcels.length) console.log("AN ORDER HAS TWO PARCELS!");
if (refused.length || problems.length) process.exitCode = 1;

// ----- check.mjs -----
// node check.mjs: twenty checks of your client.mjs, against a small server of its own. Nothing leaves your computer.
import { createServer } from "node:http";
import { createClient } from "./client.mjs";

const pause = ms => new Promise(ready => setTimeout(ready, ms));
const show = value => JSON.stringify(value), same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want)} and found \${show(got)}\`;
const all = (...tests) => tests.find(Boolean) || "";

// each check says in \`answers\` what the server does, one after the other; the last one is used again and again
let answers = [], seen = [];
const server = createServer(async (request, response) => {
  let text = ""; for await (const part of request) text += part;
  seen.push({ method: request.method, url: request.url, headers: request.headers, text });
  let step = answers[Math.min(seen.length, answers.length) - 1];
  if (typeof step === "function") step = step(seen.at(-1));
  if (step === "cut") return request.socket.destroy();
  if (step === "silent") return;
  const [status, body, headers = {}] = step;
  if (body === "stuck") { response.writeHead(status, { "content-type": "application/json" }); return response.write('{"half":'); }
  response.writeHead(status, { "content-type": typeof body === "string" ? "text/html" : "application/json", ...headers }).end(body === undefined ? "" : typeof body === "string" ? body : show(body));
});
await new Promise(ready => server.listen(0, "127.0.0.1", ready));
const closed = createServer(); await new Promise(ready => closed.listen(0, "127.0.0.1", ready));
const CLOSED = \`http://127.0.0.1:\${closed.address().port}/\`; await new Promise(ready => closed.close(ready));     // nobody is at this door any more
const ROOT = \`http://127.0.0.1:\${server.address().port}\`, TIME = Date.UTC(2027, 0, 2, 12);

// a client whose waits are written down and not waited for
function setup(steps, more = {}) {
  answers = steps; seen = [];
  const waits = [], client = createClient({ base: \`\${ROOT}/v2/\`, ms: 300, tries: 4, first: 100, longest: 10_000, now: () => TIME, wait: async ms => { waits.push(ms); }, ...more });
  return { client, waits };
}
const caught = async promise => { try { return { data: await promise }; } catch (error) { return { error }; } };
const inSteps = (waits, count) => waits.length === count && waits.every((ms, i) => ms >= 50 * 2 ** i && ms <= 100 * 2 ** i) ? "" : \`the waits were \${show(waits.map(Math.round))}; I expected \${count}, up to 100, 200, 400, and at least half of that\`;
const fine = [200, { fine: true }], key = { key: "order-7" };

const results = [], loose = [];
process.on("unhandledRejection", error => loose.push(error?.message ?? String(error)));
async function check(title, test) {
  let why, timer;
  try { why = await Promise.race([test(), new Promise(ready => { timer = setTimeout(ready, 5000, "it did not end in 5 seconds"); })]); }
  catch (error) { why = \`\${error.name}: \${error.message}\`; }
  clearTimeout(timer); await pause(1);
  if (!why && loose.length) why = \`an error that nobody caught: \${loose[0]}\`;
  loose.length = 0;
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("get: a question, and the data of the answer", async () => { const { client } = setup([[200, { id: 7 }]]); const data = await client.get("orders/7"); return all(same(data, { id: 7 }, "the data"), same([seen[0].method, seen[0].url, seen.length], ["GET", "/v2/orders/7", 1], "method, address, questions")); });
await check("the base with or without a slash at its end, and the path with or without one in front", async () => { const got = []; for (const base of [\`\${ROOT}/v2\`, \`\${ROOT}/v2/\`]) for (const path of ["orders", "/orders"]) { const { client } = setup([fine], { base }); await client.get(path); got.push(seen[0].url); } return same(got, Array(4).fill("/v2/orders"), "the addresses"); });
await check("query: dangerous letters are safe, empty ones are left out, and zero stays", async () => { const { client } = setup([fine]); await client.get("orders", { q: "salt & pepper #1", city: "", from: undefined, to: null, min: 0, open: false }); return same(Object.fromEntries(new URL(seen[0].url, ROOT).searchParams), { q: "salt & pepper #1", min: "0", open: "false" }, "what arrived"); });
await check("the token goes in the headers; without one there is no such header", async () => { const a = setup([fine], { token: "secret-123" }); await a.client.get("orders"); const one = seen[0]; const b = setup([fine]); await b.client.get("orders"); return same([one.headers.authorization, one.url.includes("secret"), seen[0].headers.authorization ?? null], ["Bearer secret-123", false, null], "with a token, is it in the address, and without one"); });
await check("send: the method, JSON and its type, and the key", async () => { const { client } = setup([[201, { id: 8 }]]); const data = await client.send("POST", "orders", { bags: 2 }, key); const { method, text, headers } = seen[0]; await client.send("POST", "orders", { bags: 2 }); return all(same(seen[1].headers["idempotency-key"] ?? null, null, "the key when none was given"), same([method, text, data], ["POST", '{"bags":2}', { id: 8 }], "method, body, answer"), same([headers["content-type"], headers["idempotency-key"]], ["application/json", "order-7"], "content-type and key")); });
await check("send: a method in small letters, and a removal with no data and an empty answer", async () => { const a = setup([fine]); await a.client.send("patch", "orders/7", { status: "paid" }, key); const method = seen[0].method; const b = setup([[204]]); const data = await b.client.send("DELETE", "orders/7"); return same([method, seen[0].method, seen[0].headers["content-type"] ?? null, data], ["PATCH", "DELETE", null, null], "patch, the removal, its content-type, its answer"); });
await check("404: an error that says what, where and why, and no second question", async () => { const { client, waits } = setup([[404, { error: "no such order" }]], { token: "secret-123" }); const { error } = await caught(client.get("orders/9")); const text = error?.message ?? ""; return all(!error && "there was no error", same([error.status, error.temporary, seen.length, waits.length], [404, false, 1, 0], "status, temporary, questions, waits"), !(text.includes("404") && text.includes("orders/9") && text.includes("no such order")) && \`the message needs the number, the address and the reason: \${text}\`, text.includes("secret") && "the token is in the message"); });
await check("422: the fields are on the error", async () => { const { client } = setup([[422, { error: "please correct", fields: { phone: "is missing" } }]]); const { error } = await caught(client.send("POST", "orders", {}, key)); return same([error?.status, error?.fields, seen.length], [422, { phone: "is missing" }, 1], "status, fields, questions"); });
await check("a web page in place of data: with 200 an error at once, and with 502 another try", async () => { const a = setup([[200, "<h1>Back soon</h1>"]]); const { error } = await caught(a.client.get("orders")); const asked = seen.length; const b = setup([[502, "<h1>Bad gateway</h1>"], fine]); const second = await caught(b.client.get("orders")); return all(!error && "a web page with 200 gave no error", !(error.message.includes("not JSON") && error.message.includes("Back soon")) && \`the message needs “not JSON” and the beginning of the page: \${error.message}\`, same([error.status, asked, second.data, seen.length], [200, 1, { fine: true }, 2], "status and questions with 200, answer and questions with 502")); });
await check("503 twice, and then fine: the wait doubles, with a little chance", async () => { const { client, waits } = setup([[503, { error: "busy" }], [503, { error: "busy" }], fine]); const { data } = await caught(client.get("orders")); const chance = []; for (let i = 0; i < 6; i += 1) { const one = setup([[503, {}], fine]); await one.client.get("orders"); chance.push(one.waits[0]); } return all(same([data, waits.length], [{ fine: true }, 2], "answer, waits"), inSteps(waits, 2), new Set(chance).size < 3 && \`six first waits were \${show(chance)}: there is no chance in them\`); });
await check("always 500: four tries, three waits, and the error", async () => { const { client, waits } = setup([[500, { error: "oops" }]]); const { error } = await caught(client.get("orders")); return all(same([seen.length, error?.status, error?.temporary], [4, 500, true], "questions, status, temporary"), inSteps(waits, 3)); });
await check("retry-after: in seconds, and as a time", async () => { const a = setup([[429, {}, { "retry-after": "7" }], fine]); await a.client.get("orders"); const b = setup([[503, {}, { "retry-after": new Date(TIME + 5000).toUTCString() }], fine]); await b.client.get("orders"); return same([a.waits, b.waits], [[7000], [5000]], "the waits"); });
await check("retry-after is longer than we can wait: an error at once", async () => { const { client, waits } = setup([[429, { error: "slow down" }, { "retry-after": "3600" }], fine]); const { error } = await caught(client.get("orders")); return same([error?.status, seen.length, waits.length], [429, 1, 0], "status, questions, waits"); });
await check("POST without a key: not again after 500 or a broken line, and again after 429", async () => { const got = []; for (const step of [[500, {}], "cut", [429, {}]]) { const { client } = setup([step, [201, { id: 8 }]]); const { data } = await caught(client.send("POST", "orders", { bags: 1 })); got.push([seen.length, data?.id ?? "error"]); } return same(got, [[1, "error"], [1, "error"], [2, 8]], "questions and result after 500, a broken line, and 429"); });
await check("POST with a key: again after a broken line and after 500, with the same key", async () => { const { client } = setup(["cut", [500, {}], [201, { id: 8 }]]); const { data } = await caught(client.send("POST", "orders", { bags: 1 }, key)); return same([data, seen.map(q => q.headers["idempotency-key"]), new Set(seen.map(q => q.text)).size], [{ id: 8 }, ["order-7", "order-7", "order-7"], 1], "answer, keys, different bodies"); });
await check("nobody at the door: again, even for a POST without a key, as it never arrived", async () => { const { client, waits } = setup([fine], { base: CLOSED }); const { error } = await caught(client.send("POST", "orders", {})); return all(same([error?.temporary, waits.length], [true, 3], "temporary, waits"), !error.message.includes("orders") && \`the message needs the address: \${error.message}\`); });
await check("no answer, or half of one: each try has a time limit of its own", async () => { const a = setup(["silent", [200, "stuck"], fine], { ms: 120 }); const start = Date.now(), { data } = await caught(a.client.get("orders")); const time = Date.now() - start; const b = setup(["silent"], { ms: 60, tries: 2 }); const { error } = await caught(b.client.get("orders")); return all(same([data, seen.length], [{ fine: true }, 2], "answer after a silence and half an answer, and questions of the second client"), time > 1500 && \`it took \${time} ms\`, !error && "there was no error", !error.message.includes("60") && \`the message should say how long we waited: \${error.message}\`); });
await check("stopped from outside: an AbortError, and no more questions", async () => { const control = new AbortController(), a = setup(["silent"], { ms: 2000 }); setTimeout(() => control.abort(), 60); const first = await caught(a.client.get("orders", {}, { signal: control.signal })), asked = seen.length; const during = new AbortController(), b = setup([[503, {}]], { wait: async () => during.abort() }); const second = await caught(b.client.get("orders", {}, { signal: during.signal })); return same([first.error?.name, asked, a.waits.length, second.error?.name, seen.length], ["AbortError", 1, 0, "AbortError", 1], "stopped in a question: error, questions, waits; stopped in a wait: error, questions"); });
await check("all: each page, with the filters, and a limit for a server that never ends", async () => { const page = q => Number(new URL(q.url, ROOT).searchParams.get("page")); const { client } = setup([q => [200, { orders: page(q) === 2 ? [] : [page(q) * 10, page(q) * 10 + 1], page: page(q), pages: 3 }]]); const list = await client.all("orders", { status: "paid" }, "orders"); const first = [list, seen.length, seen.every(q => q.url.includes("status=paid"))]; const b = setup([q => [200, { orders: [1], page: page(q), pages: page(q) + 1 }]]); const { error } = await caught(b.client.all("orders", {}, "orders")); return all(same(first, [[10, 11, 30, 31], 3, true], "the list, questions, is the filter in each"), !error && "the endless list gave no error", seen.length > 1001 && \`it asked \${seen.length} times\`); });
await check("gap: one pace for all questions of the client, also for those at the same time", async () => { const { client, waits } = setup([fine], { gap: 1000 }); await Promise.all([1, 2, 3, 4].map(id => client.get(\`orders/\${id}\`))); return same([seen.length, waits.filter(ms => ms > 0)], [4, [1000, 2000, 3000]], "questions, waits"); });

console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exit(results.every(Boolean) ? 0 : 1);`,
  doneIf: [
    B('الفاحص يقول 20 من 20، ثلاث مرات متتالية.', 'The checker says 20 of 20, three times in a row.'),
    B('برنامج المساء يقول: 16 طلباً مدفوعاً و15 طرداً، والطلب 1026 مرفوض لأن الجوال ناقص.', 'The evening program says 16 paid orders and 15 parcels, and that order 1026 was refused as the phone is needed.'),
    B('شغّلته بدون `--env-file=.env`، فقال لك ما الناقص.', 'You ran it without `--env-file=.env`, and it told you what is missing.'),
    B('غيّرت المفتاح في `.env` إلى كلمة خاطئة: توقف عند أول طلب برقم 401، ولا يظهر المفتاح في الرسالة.', 'You changed the token in `.env` to a wrong word: it stopped at the first order with a 401, and the token is not in the message.'),
    B('أزلت `key` من `evening.mjs` وشغّلته ورأيت الفرق، ثم أعدته.', 'You took `key` out of `evening.mjs`, ran it, saw the difference, and put it back.'),
    B('كتبت في سطرين ما الذي تفعله هدى مع الطلب 1026.', 'You wrote in two lines what Huda does with order 1026.'),
    B('حفظت العمل في git، و`git status` لا يذكر `.env`.', 'You saved the work in git, and `git status` does not mention `.env`.')
  ],
  solution: B('**كل شيء يمر من دالة واحدة:** ‏`get` و`send` و`all` أسطر قليلة، والعمل كله في `ask`. فإن تعلّمت الخدمة شيئاً جديداً غيّرت مكاناً واحداً.\n\n**السؤالان المهمان منفصلان:** هل الخطأ **مؤقت**؟ وهل الإعادة **لا تضر**؟ الأول عن الخادم، والثاني عن سؤالك. ‏`POST` بلا مفتاح بعد 500: مؤقت، لكن الطرد ربما صُنع، فلا نعيد.\n\n**‏`readAnswer` تقرأ نصاً ثم تحلله.** لو نادينا `response.json()` على صفحة ويب لحصلنا على `Unexpected token \'<\'`، ولضاع النص الذي يقول ما حدث.\n\n**المهلة تُصنع داخل الحلقة.** لو صنعناها قبلها لتقاسمتها المحاولات كلها، والمحاولة الثانية تبدأ وقد انتهى وقتها.\n\n**‏`turn` تحجز المكان قبل أن تنتظر.** أربعة أسئلة معاً تجد كل منها `next` أبعد من التي قبلها. ولو كتبنا `next` بعد الانتظار لأخذت الأربعة الدور نفسه.\n\n**‏`wait` و`now` تأتيان من الخارج.** لهذا يستطيع الفاحص أن يجرّب انتظار ساعة في لحظة.\n\n**وثلاثة حدود صريحة لهذا الحل:**\n\n- **برنامج المساء يعتمد على ذاكرة الشركة.** لو شغّلته مرتين أرسل الطلبات نفسها، والمفتاح وحده يمنع طرداً ثانياً. وكثير من الخدمات ينسى المفتاح بعد مدة، مثل يوم. العمل الحقيقي يكتب في المتجر أن الطلب سُلّم للشحن.\n- **من يأخذ 429 ينتظر وحده.** الأسئلة الأخرى للعميل نفسه تكمل بسرعتها، وقد تأخذ 429 هي أيضاً. اضبط `gap` على ما تسمح به الخدمة، فلا تصل إلى ذلك.\n- **شكل البيانات لا يُفحص.** جواب 200 فيه `{}` يمر من `get` كما هو. فحص الشكل يأتي مع TypeScript.',
        '**All goes through one function:** `get`, `send` and `all` are a few lines, and the work is in `ask`. If the service gets a new rule, you change one place.\n\n**The two big questions are apart:** is the error **temporary**? And does another try do **no harm**? The first is about the server, and the second about your question. A `POST` without a key after a 500 is temporary, but the parcel may have been made, so we do not send it again.\n\n**`readAnswer` reads a text and then parses it.** With `response.json()` on a web page we would get `Unexpected token \'<\'`, and the text that says what happened would be lost.\n\n**The time limit is made inside the loop.** If we made it before, all tries would share it, and the second try would begin with its time already up.\n\n**`turn` books its place before it waits.** Of four questions at once, each finds a `next` that is later than the one before. If we wrote `next` after the wait, all four would take the same turn.\n\n**`wait` and `now` come from outside.** That is why the checker can try a wait of an hour in a moment.\n\n**And three honest limits of this solution:**\n\n- **The evening program relies on the memory of the courier.** If you run it twice, it sends the same orders again, and only the key prevents a second parcel. Many services forget a key after some time, such as a day. A real job writes into the shop that the order was handed over.\n- **Who gets a 429 waits alone.** The other questions of the same client go on at their pace, and may get a 429 too. Set the `gap` to what the service allows, so that it does not come to that.\n- **The shape of the data is not checked.** A 200 with `{}` comes through `get` as it is. Checking the shape comes with TypeScript.'),
  solutionCode: `// ----- client.mjs -----
// createClient({ base, token, ms, tries, first, longest, gap, wait, now }) → { get, send, all }
const pause = ms => new Promise(ready => setTimeout(ready, ms));
const CLEAR = ["ENOTFOUND", "ECONNREFUSED", "UND_ERR_CONNECT_TIMEOUT"];      // the question never arrived
const REPEATABLE = ["GET", "PUT", "DELETE"];                                  // twice has the effect of once

async function readAnswer(response, where) {
  const { status } = response, text = await response.text();
  let data = null, why = "";
  try { if (text !== "") data = JSON.parse(text); }
  catch { why = \`not JSON: \${text.slice(0, 80)}\`; }
  if (response.ok && !why) return data;
  throw Object.assign(new Error(\`\${status} \${where}: \${why || (data?.error ?? "no reason was given")}\`), {
    status, fields: data?.fields, temporary: status === 408 || status === 429 || status >= 500
  });
}

function askedWait(response, now) {                      // from retry-after: seconds, or a time
  const value = response?.headers.get("retry-after") ?? null;
  if (value === null) return null;
  const ms = Number.isNaN(Number(value)) ? new Date(value) - now : Number(value) * 1000;
  return ms >= 0 ? ms : null;
}

export function createClient({ base, token, ms = 10_000, tries = 4, first = 500, longest = 60_000, gap = 0, wait = pause, now = Date.now }) {
  const root = base.endsWith("/") ? base : \`\${base}/\`;
  let next = 0;

  async function turn() {                                // one pace for all questions of this client
    const time = now(), at = Math.max(time, next);
    next = at + gap;
    if (at > time) await wait(at - time);
  }

  async function ask(method, path, { query = {}, data, key, signal } = {}) {
    const url = new URL(path.replace(/^\\/+/, ""), root), where = \`\${method} \${url}\`;
    for (const [name, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== "") url.searchParams.set(name, value);
    }
    const headers = {
      ...(token && { authorization: \`Bearer \${token}\` }),
      ...(data !== undefined && { "content-type": "application/json" }),
      ...(key && { "idempotency-key": key })
    };
    const body = data === undefined ? undefined : JSON.stringify(data);

    for (let n = 1; ; n += 1) {
      await turn();
      signal?.throwIfAborted();
      let response, error;
      try {
        const limit = AbortSignal.timeout(ms);
        response = await fetch(url, { method, headers, body, signal: signal ? AbortSignal.any([signal, limit]) : limit });
        return await readAnswer(response, where);
      } catch (problem) { error = problem; }
      if (signal?.aborted) throw signal.reason;

      if (error.status === undefined) {                  // no answer, or only a part of one
        const reason = error.name === "TimeoutError" ? \`no answer in \${ms} ms\` : error.cause?.code ?? error.message;
        error = Object.assign(new Error(\`\${where}: \${reason}\`, { cause: error.cause }), { temporary: true });
      }
      const harmless = REPEATABLE.includes(method) || key || error.status === 429 || CLEAR.includes(error.cause?.code);
      const most = first * 2 ** (n - 1), pauseFor = askedWait(response, now()) ?? most / 2 + Math.random() * most / 2;
      if (!error.temporary || !harmless || n === tries || pauseFor > longest) throw error;
      await wait(pauseFor);
    }
  }

  return {
    get: (path, query, options) => ask("GET", path, { ...options, query }),
    send: (method, path, data, options) => ask(method.toUpperCase(), path, { ...options, data }),
    async all(path, query, name, options) {
      const list = [];
      for (let page = 1; page <= 1000; page += 1) {
        const answer = await ask("GET", path, { ...options, query: { ...query, page } });
        list.push(...answer[name]);
        if (page >= answer.pages) return list;
      }
      throw new Error(\`more than 1000 pages of \${path}: something is wrong\`);
    }
  };
}`,
  pitfalls: [
    B('‏`COURIER_TOKEN is missing`: شغّلت البرنامج بدون `--env-file=.env`، أو الملف اسمه `.env.txt`. أظهر امتدادات الملفات في Windows.', '`COURIER_TOKEN is missing`: you ran the program without `--env-file=.env`, or the file is called `.env.txt`. Make Windows show the ends of file names.'),
    B('‏`EADDRINUSE`: خادم المتجر ما زال يعمل في نافذة أخرى. ‏`evening.mjs` يشغّله بنفسه، فأوقف الآخر.', '`EADDRINUSE`: the shop server still runs in another window. `evening.mjs` starts it by itself, so stop the other one.'),
    B('عدد الطرود أكبر من عدد الطلبات: المفتاح يُصنع داخل الحلقة، أو لا يصل إلى الترويسة.', 'There are more parcels than orders: the key is made inside the loop, or it does not get into the header.'),
    B('‏`Body is unusable`: قرأت الجسم مرتين. اقرأه نصاً مرة واحدة، ثم حلّل النص.', '`Body is unusable`: you read the body twice. Read it once as a text, and then parse the text.'),
    B('الإلغاء يظهر كخطأ عادي مع رسالة: افحص `signal?.aborted` قبل أن تصنع خطأك أنت.', 'Cancelling shows up as a plain error with a message: look at `signal?.aborted` before you make an error of your own.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconst url = new URL("orders", "https://api.example.com/v2");\nconsole.log(url.pathname);\n```', 'What is printed?\n\n```js\nconst url = new URL("orders", "https://api.example.com/v2");\nconsole.log(url.pathname);\n```'), ['/orders'], B('بلا شرطة في آخر الأساس يُعد `v2` ملفاً، فيأخذ `orders` مكانه.', 'Without a slash at the end of the base, `v2` counts as a file, and `orders` takes its place.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst params = new URLSearchParams();\nparams.set("q", "salt & pepper");\nconsole.log(params.toString());\n```', 'What is printed?\n\n```js\nconst params = new URLSearchParams();\nparams.set("q", "salt & pepper");\nconsole.log(params.toString());\n```'), ['q=salt+%26+pepper'], B('المسافة تصير `+`، و`&` تصير `%26` فلا تقطع الاستعلام.', 'A space becomes `+`, and `&` becomes `%26`, so it does not cut the query.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst response = new Response(\'{"id":7}\', { status: 404 });\nconsole.log(response.ok);\n```', 'What is printed?\n\n```js\nconst response = new Response(\'{"id":7}\', { status: 404 });\nconsole.log(response.ok);\n```'), ['false'], B('‏`ok` صحيحة من 200 إلى 299 فقط، ولو كان في الجسم JSON سليم.', '`ok` is true only from 200 to 299, even if the body has sound JSON in it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst order = { bags: 2, note: undefined };\nconsole.log(JSON.stringify(order));\n```', 'What is printed?\n\n```js\nconst order = { bags: 2, note: undefined };\nconsole.log(JSON.stringify(order));\n```'), ['{"bags":2}'], B('‏`undefined` لا مكان له في JSON، فيختفي الحقل بصمت.', 'There is no `undefined` in JSON, so the field disappears in silence.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst a = new URL("https://shop.example/a").origin;\nconst b = new URL("http://shop.example/b").origin;\nconsole.log(a === b);\n```', 'What is printed?\n\n```js\nconst a = new URL("https://shop.example/a").origin;\nconst b = new URL("http://shop.example/b").origin;\nconsole.log(a === b);\n```'), ['false'], B('‏`http` و`https` أصلان مختلفان، ولو كان الاسم واحداً. والمسار لا يُحسب.', '`http` and `https` are two origins, even with the same name. And the path does not count.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst headers = new Headers({ "Retry-After": "30" });\nconsole.log(headers.get("retry-after") * 2);\n```', 'What is printed?\n\n```js\nconst headers = new Headers({ "Retry-After": "30" });\nconsole.log(headers.get("retry-after") * 2);\n```'), ['60'], B('أسماء الترويسات لا تهتم بالحروف الكبيرة. والقيمة نص حوّله الضرب إلى رقم.', 'The names of headers do not care about capital letters. And the value is a text, which the `*` turned into a number.'), {}),
    T(B('الخدمة تسمح بأربعين سؤالاً في الدقيقة. كم ميلي ثانية بين بداية سؤال والذي يليه؟', 'A service allows forty questions a minute. How many milliseconds are there from one start to the next?'), ['1500', '1500 ms', '1,500'], B('في الدقيقة 60000، نقسمها على 40. ومن الأسلم أن تزيد قليلاً.', '60000 ÷ 40. And it is safer to add a little.'), {}),
    T(B('‏230 طلباً، و50 في الصفحة. كم سؤالاً تحتاج لقراءتها كلها؟', 'There are 230 orders, and 50 on a page. How many questions do you need to read them all?'), ['5'], B('أربع صفحات كاملة، وخامسة فيها الثلاثون الباقية.', 'Four full pages, and a fifth one with thirty.'), {}),
    T(B('أي رقم يعني: تم، ولا يوجد جسم في الجواب؟', 'Which number means: it is done, and the answer has no body?'), ['204'], B('يأتي كثيراً بعد الحذف. و`response.json()` معه ترمي خطأ.', 'It often comes after a removal. And `response.json()` throws an error with it.'), {}),
    T(B('أكمل الترويسة بكلمة واحدة: `authorization: "____ abc123"`', 'Complete the header with one word: `authorization: "____ abc123"`'), ['Bearer'], B('معناها: من يحمل هذا المفتاح يدخل. لذلك لا يراه غيرك.', 'It means: whoever carries this key gets in. So nobody else may see it.'), {}),
    O(B('رتّب عمل دالة تقرأ الجواب دون أن تضيع شيئاً.', 'Put in order how a function reads an answer so that nothing gets lost.'), [
      B('يصل الرقم والترويسات', 'the number and the headers come'),
      B('نقرأ الجسم كله نصاً', 'we read the whole body as a text'),
      B('نحلّل النص إن لم يكن فارغاً', 'we parse the text if it is not empty'),
      B('نسأل: هل `ok` صحيحة؟', 'we ask: is `ok` true?'),
      B('نعيد البيانات، أو نرمي خطأ فيه السبب', 'we return the data, or throw an error with the reason')
    ], B('النص أولاً، فإن لم يكن JSON بقيت بدايته لرسالة الخطأ.', 'The text comes first, so if it is not JSON, its beginning is still there for the message.')),
    O(B('رتّب قراءة قائمة من ثلاث صفحات.', 'Put in order the reading of a list of three pages.'), [
      B('نسأل عن الصفحة 1', 'we ask for page 1'),
      B('نضيف ما فيها إلى القائمة', 'we add what is in it to the list'),
      B('نسأل عن الصفحة 2، ثم 3', 'we ask for page 2, and then 3'),
      B('نرى أنها الصفحة الأخيرة', 'we see that it is the last page'),
      B('نقارن عددنا مع `total`', 'we compare our number with `total`')
    ], B('المقارنة في الآخر تكشف ما تحرّك بين صفحة وأخرى.', 'The comparison at the end shows what moved between one page and the next.')),
    O(B('رتّب ما يحدث عند أول سؤال إلى خادم لم تتصل به من قبل.', 'Put in order what happens with the first question to a server that you have not met before.'), [
      B('يُبحث عن رقم الجهاز من اسمه', 'the number of the computer is looked up from its name'),
      B('يُفتح الاتصال', 'the connection is opened'),
      B('يتفق الطرفان على التشفير', 'the two sides agree on the encryption'),
      B('يُرسل السؤال', 'the question is sent'),
      B('يعود الرقم، ثم الجسم', 'the number comes back, and then the body')
    ], B('الثلاثة الأولى تحدث مرة واحدة، لذلك السؤال الثاني أسرع.', 'The first three happen once, so the second question is faster.')),
    O(B('جاء 503 ومعه `retry-after: 2`. رتّب ما يفعله عميل جيد.', 'A 503 came with `retry-after: 2`. Put in order what a good client does.'), [
      B('يرى أن الرقم مؤقت', 'it sees that the number is a temporary one'),
      B('يرى أن الإعادة لا تضر', 'it sees that another try does no harm'),
      B('يرى أن ثانيتين مدة مقبولة', 'it sees that two seconds are acceptable'),
      B('ينتظر ثانيتين', 'it waits two seconds'),
      B('يسأل السؤال نفسه من جديد', 'it asks the same question again')
    ], B('كل سؤال من الثلاثة قد يوقف الإعادة. والانتظار بعدها كلها.', 'Each of the three may stop the second try. And the wait comes after all of them.')),
    Q(B('‏`const data = fetch(url).json();` لا يعمل. ما السبب؟', '`const data = fetch(url).json();` does not work. Why?'), [
      B('‏`fetch` تعيد وعداً، وليس جواباً', '`fetch` returns a promise, and not an answer'),
      B('‏`json` تحتاج إلى العنوان بين القوسين', '`json` needs the address in its brackets'),
      B('‏`const` لا تقبل ما يأتي من الشبكة', '`const` does not take what comes from the network'),
      B('يجب أن تُكتب `JSON.parse` قبل `fetch`', '`JSON.parse` has to be written before `fetch`')
    ], B('تحتاج إلى `await` للجواب، و`await` ثانية لجسمه.', 'You need an `await` for the answer, and a second `await` for its body.')),
    Q(B('تعرض صفحة «لا توجد طلبات»، والخادم أعاد 500. أين الخطأ غالباً؟', 'A page shows “no orders”, and the server had sent a 500. Where is the fault, most likely?'), [
      B('لم تُفحص `response.ok`', '`response.ok` was not looked at'),
      B('قاعدة البيانات فارغة', 'the database is empty'),
      B('المتصفح حفظ صفحة قديمة', 'the browser kept an old page'),
      B('العنوان ينقصه رقم الصفحة', 'the address has no page number')
    ], B('‏`fetch` لا ترمي خطأ مع 500، فمرّ الجسم كأنه بيانات بلا طلبات.', '`fetch` throws nothing for a 500, so the body went on as data with no orders in it.')),
    Q(B('أين تضع مدينة البحث في `GET /orders`؟', 'Where does the city of a search go in `GET /orders`?'), [
      B('في الاستعلام: `?city=Riyadh`', 'in the query: `?city=Riyadh`'),
      B('في الجسم: `{ "city": "Riyadh" }`', 'in the body: `{ "city": "Riyadh" }`'),
      B('في ترويسة اسمها `city`', 'in a header called `city`'),
      B('في اسم الخادم قبل النقطة', 'in the name of the server, before the dot')
    ], B('‏`GET` بلا جسم. والاستعلام يبقى في العنوان، فيمكن حفظه وإرساله لغيرك.', 'A `GET` has no body. And the query stays in the address, so you can keep it and send it to others.')),
    Q(B('الخطأ يقول `ECONNREFUSED`. ماذا تفعل أولاً؟', 'The error says `ECONNREFUSED`. What do you do first?'), [
      B('أتأكد أن الخادم يعمل على هذا المنفذ', 'see whether the server runs on this port'),
      B('أصنع مفتاحاً جديداً من صفحة الحساب', 'make a new key on the page of the account'),
      B('أبحث عن خطأ كتابة في اسم الحقل', 'look for a typing mistake in a field name'),
      B('أطلب من الخادم أن يسمح لأصل الصفحة', 'ask the server to allow the origin of the page')
    ], B('الجهاز موجود، ولا أحد يسمع عند هذا الباب. السؤال لم يصل إلى أي كود.', 'The computer is there, and nobody listens at this door. The question did not get to any code.')),
    Q(B('الخطأ يقول `ENOTFOUND`. ما الأقرب؟', 'The error says `ENOTFOUND`. What is the most likely reason?'), [
      B('اسم الخادم مكتوب خطأ', 'the name of the server has a mistake in it'),
      B('المنتج حُذف من المتجر', 'the product was taken out of the shop'),
      B('الصفحة المطلوبة غير موجودة', 'the page that you asked for is not there'),
      B('المفتاح انتهت صلاحيته', 'the key is too old')
    ], B('هذا عن اسم الجهاز، ولم نصل إلى الخادم. أما الصفحة الناقصة فرقمها 404.', 'This is about the name of the computer, and we never got to the server. A page that is not there has the number 404.')),
    Q(B('‏`POST /orders` وانتهت المهلة بعد عشر ثوانٍ، وبلا مفتاح. ماذا تقول للعميل؟', 'A `POST /orders` without a key, and the time was up after ten seconds. What do you tell the customer?'), [
      B('لا نعرف بعد، وسنتأكد من القائمة', 'we do not know yet, and will look in the list of orders'),
      B('لم يصل طلبك، فاضغط الزر من جديد الآن', 'your order did not arrive, so press the button again now'),
      B('تم طلبك بنجاح، ويصلك خلال يومين', 'your order is done, and will be with you in two days'),
      B('طلبك مرفوض، فصحّح البيانات ثم أرسله', 'your order was refused, so correct the data and send it')
    ], B('المهلة تعني أن الجواب لم يصل. ربما صُنع الطلب.', 'A time limit that is up means that no answer came. The order may have been made.')),
    Q(B('جاء 429 على `POST` بلا مفتاح. هل نعيد؟', 'A `POST` without a key got a 429. Do we send it again?'), [
      B('نعم بعد الانتظار، فهو لم يُنفّذ', 'yes after the wait, as it was not carried out'),
      B('لا، فقد يتكرر الطلب عند الخادم', 'no, as the order could be made twice'),
      B('نعم في الحال، قبل أن يمتلئ الحد', 'yes at once, before the limit is full'),
      B('لا، والعميل محظور من الآن', 'no, and the customer is blocked from now on')
    ], B('‏429 جواب واضح: رُفض السؤال قبل أن يعمل شيئاً.', 'A 429 is a clear answer: the question was turned away before it did anything.')),
    Q(B('أي رد يستحق إعادة السؤال كما هو؟', 'After which answer does it make sense to ask the same question again?'), [
      '`503`',
      '`400`',
      '`403`',
      '`422`'
    ], B('‏503: الخادم مشغول الآن. والبقية تقول إن سؤالك نفسه يحتاج إلى تغيير.', '503: the server is busy just now. The others say that your question itself has to change.')),
    Q(B('لماذا نضيف عشوائية إلى الانتظار قبل الإعادة؟', 'Why do we add a little chance to the wait before another try?'), [
      B('كي لا تعود كل الأجهزة معاً', 'so that not all devices come back together'),
      B('كي لا يعرف الخادم من نحن', 'so that the server does not know who we are'),
      B('كي يقصر الانتظار في المتوسط', 'so that the wait is shorter on average'),
      B('كي يختلف المفتاح كل مرة', 'so that the key is different each time')
    ], B('الخادم الذي عاد للتو لا يحتمل ألف سؤال في اللحظة نفسها.', 'A server that has just come back cannot take a thousand questions at the same moment.')),
    Q(B('ما الفرق بين `PUT` و`PATCH`؟', 'What is the difference between `PUT` and `PATCH`?'), [
      B('‏`PUT` تضع الشيء كله، و`PATCH` تغيّر جزءاً', '`PUT` puts the whole thing, and `PATCH` changes a part'),
      B('‏`PUT` للملفات والصور، و`PATCH` للنصوص القصيرة وحدها', '`PUT` is for files and pictures, and `PATCH` is for short texts alone'),
      B('‏`PUT` تحتاج إلى مفتاح، و`PATCH` لا تحتاج', '`PUT` needs a key, and `PATCH` does not'),
      B('لا فرق، وهما اسمان للطريقة نفسها', 'there is none, and they are two names of one method')
    ], B('مع `PUT` يضيع من الطلب كل حقل نسيت أن ترسله.', 'With a `PUT`, a field that you forgot to send is gone.')),
    Q(B('لماذا لا يضر إرسال `PUT /orders/7` مرتين بالجسم نفسه؟', 'Why does it do no harm to send `PUT /orders/7` twice with the same body?'), [
      B('النتيجة بعد الثانية هي نفسها', 'after the second, the result is the same'),
      B('الخادم يتجاهل كل سؤال ثانٍ يأتيه', 'the server drops each second question'),
      B('المتصفح يمنع الثانية وحده', 'the browser stops the second by itself'),
      B('‏`PUT` لا تغيّر شيئاً أصلاً', 'a `PUT` never changes anything')
    ], B('الطلب 7 «يصير هكذا» مرتين. أما `POST` فتعني «اصنع واحداً جديداً».', 'Order 7 “becomes like this” twice. But a `POST` means “make a new one”.')),
    Q(B('متى تصنع مفتاح عدم التكرار (`idempotency-key`) لطلب؟', 'When do you make the `idempotency-key` of an order?'), [
      B('مرة واحدة قبل الإرسال الأول', 'once, before the first sending'),
      B('قبل كل محاولة من المحاولات', 'before each of the tries'),
      B('بعد أن يضيع أول جواب', 'after the first answer got lost'),
      B('حين يطلبه الخادم برقم 409', 'when the server asks for it with a 409')
    ], B('المفتاح الجديد لكل محاولة معناه عند الخادم طلب جديد كل مرة.', 'A new key for each try means a new order to the server each time.')),
    Q(B('الخادم قال `{ "fields": { "phone": "is missing" } }` مع 422. أين تظهر الرسالة؟', 'The server said `{ "fields": { "phone": "is missing" } }` with a 422. Where does the message go?'), [
      B('بجوار حقل الجوال', 'next to the field of the phone'),
      B('في `console` فقط', 'only into the `console`'),
      B('في `alert` فوق الصفحة', 'into an `alert` over the page'),
      B('في صفحة خطأ جديدة', 'on a new error page')
    ], B('تظهر حيث يصححها العميل. وما كتبه يبقى كما هو.', 'Where the customer corrects it. And what was typed stays as it is.')),
    Q(B('أرسلت صورة بـ`FormData` وكتبت `content-type` بيدك، فقال الخادم إن الجسم فارغ. لماذا؟', 'You sent a picture with `FormData` and wrote the `content-type` by hand, and the server said that the body is empty. Why?'), [
      B('ضاع الفاصل الذي يكتبه المتصفح', 'the mark between the parts got lost'),
      B('الصور تُرسل مع `GET` فقط', 'pictures are sent only with `GET`'),
      B('‏`FormData` لا تقبل إلا النصوص', '`FormData` takes nothing but texts'),
      B('الخادم لا يقرأ الترويسات أبداً', 'the server never reads headers')
    ], B('النوع يحمل الفاصل بين الأجزاء. اترك المتصفح يكتبه.', 'The browser writes that mark into the type, and the server needs it. Leave the header out.')),
    Q(B('أين يكون مفتاح خدمة الرسائل في مشروعك؟', 'Where is the key of the message service in your project?'), [
      B('في `.env`، وهو في `.gitignore`', 'in `.env`, which is in `.gitignore`'),
      B('في أول سطر من `client.mjs`', 'in the first line of `client.mjs`'),
      B('في `README` ليجده الفريق', 'in the `README`, where the team finds it'),
      B('في صفحة HTML داخل تعليق', 'in a comment of the HTML page')
    ], B('ما يدخل git يبقى في تاريخه ولو حذفته بعد دقيقة.', 'What gets into git stays in its history, even if you remove it a minute later.')),
    Q(B('لماذا لا يوضع المفتاح السري في العنوان، مثل `?token=…`؟', 'Why does a secret key not go into the address, as in `?token=…`?'), [
      B('العناوين تُكتب في السجلات', 'addresses are written into logs'),
      B('العنوان لا يقبل الأرقام', 'an address takes no digits'),
      B('الخادم لا يقرأ الاستعلام', 'the server does not read the query'),
      B('المفتاح يصير أبطأ هناك', 'the key is slower there')
    ], B('سجل الخادم، والمتصفح، والوسيط بينهما. الترويسة لا تُكتب هناك عادة.', 'The log of the server, the browser, and what is between them. A header is mostly not written there.')),
    Q(B('‏401 أم 403: دخلت سارة بحسابها وطلبت صفحة الرواتب الخاصة بهدى.', '401 or 403: Sara is logged in, and asks for the page of the wages that is for Huda alone.'), [
      B('‏403: نعرفك، وهذا ليس لك', '403: we know you, and this is not for you'),
      B('‏401: لا نعرف من أنت', '401: we do not know who you are'),
      B('‏401: كلمة المرور قديمة', '401: the password is an old one'),
      B('‏403: الصفحة حُذفت أمس', '403: the page was removed yesterday')
    ], B('الدخول من جديد لا يغيّر شيئاً. تحتاج إلى صلاحية.', 'To log in again changes nothing. Sara needs to be allowed.')),
    Q(B('رسالة CORS حمراء في صفحتك. من يكتب `access-control-allow-origin`؟', 'There is a red CORS message on your page. Who writes `access-control-allow-origin`?'), [
      B('الخادم، في جوابه', 'the server, in its answer'),
      B('الصفحة، في سؤالها', 'the page, in its question'),
      B('المتصفح، في إعداداته', 'the browser, in its settings'),
      B('العميل، في العنوان', 'the visitor, in the address')
    ], B('هي إذن من صاحب البيانات. ولو كتبتها الصفحة لما كان للإذن معنى.', 'It is a permission from the one who owns the data. If the page could write it, it would be worth nothing.')),
    Q(B('‏`POST` بسيط ظهرت معه رسالة CORS. هل صُنع الطلب عند الخادم؟', 'A simple `POST` gave a CORS message. Was the order made at the server?'), [
      B('ربما، فالمنع على قراءة الجواب', 'maybe, as only the reading of the answer is blocked'),
      B('لا، فالمتصفح أوقفه قبل أن يخرج منه', 'no, as the browser stopped it before it went out'),
      B('نعم دائماً، والرسالة بلا معنى', 'yes, always, and the message means nothing'),
      B('لا، إلا إن كان الجسم فارغاً', 'no, unless the body is empty')
    ], B('السؤال البسيط يخرج بلا استئذان. لذلك لا تعتمد على CORS لحماية خادمك.', 'A simple question goes out without asking. So do not rely on CORS to protect your server.')),
    Q(B('الأسئلة من Node تعمل، ومن المتصفح تُمنع. لماذا لا يوجد CORS في Node؟', 'The questions work from Node and are blocked in the browser. Why is there no CORS in Node?'), [
      B('لا توجد صفحة غريبة تحمل دخول الزائر', 'there is no strange page that uses the visitor\'s login'),
      B('‏Node أسرع من أن يلاحظها الخادم', 'Node is too fast for the server to notice'),
      B('‏Node يكتب الترويسة بنفسه', 'Node writes the header by itself'),
      B('الخادم يعرف عنوان جهازك', 'the server knows the address of your computer')
    ], B('القاعدة تحمي زائر المتصفح. وبرنامجك لا يحمل إلا مفتاحه هو.', 'The rule protects the visitor of a browser. And your program carries nothing but its own key.')),
    Q(B('القائمة فيها `"total": 230`، ووصلك خمسون. ماذا تفعل؟', 'The list says `"total": 230`, and you got fifty. What do you do?'), [
      B('أسأل عن الصفحات الباقية', 'ask for the pages that are left'),
      B('أضرب مجموعي في خمسة تقريباً', 'take about five times my sum'),
      B('أكرر السؤال نفسه خمس مرات', 'ask the same question five times'),
      B('أكتفي بها، فهي الأحدث', 'leave it at that, as they are the newest')
    ], B('نقرأ حتى آخر صفحة، ثم نقارن العدد مع `total`.', 'We read to the last page, and then compare our number with `total`.')),
    Q(B('لماذا نضع حداً أقصى لعدد الصفحات؟', 'Why do we set a highest number of pages?'), [
      B('عيب في الخادم قد يجعلها بلا نهاية', 'a fault in the server may make them endless'),
      B('المصفوفة لا تتسع لأكثر من ألف', 'an array has no room for more than a thousand'),
      B('‏`fetch` تتوقف بعد ألف سؤال', '`fetch` stops after a thousand questions'),
      B('الصفحات الأخيرة قديمة دائماً', 'the last pages are always old')
    ], B('خطأ واضح بعد ألف صفحة أفضل من برنامج يدور طوال الليل.', 'A clear error after a thousand pages is better than a program that goes round all night.')),
    Q(B('‏`fetch(url, { signal: AbortSignal.timeout(5000) })` وصل الرقم بعد ثانية، والجسم بطيء جداً. ماذا يحدث؟', 'With `fetch(url, { signal: AbortSignal.timeout(5000) })` the number came after a second, and the body is very slow. What happens?'), [
      B('تنقطع قراءة الجسم بعد الثواني الخمس', 'the reading of the body is cut off after the five seconds'),
      B('تبدأ المهلة من جديد مع وصول الجسم', 'the time limit begins again with the body'),
      B('تنتهي المهلة مع وصول الرقم وحده', 'the time limit ends as soon as the number is there'),
      B('يعود الجسم ناقصاً وبلا أي خطأ', 'the body comes back with a part missing and no error')
    ], B('الإشارة للسؤال كله. لذلك ضع `try` حول قراءة الجسم أيضاً.', 'The signal is for the whole question. So put the `try` around the reading of the body too.')),
    Q(B('الزائر أغلق نافذة البحث، فألغيت السؤال. ما الذي تعرضه حين يأتي `AbortError`؟', 'The visitor closed the search, and you cancelled the question. What do you show for the `AbortError`?'), [
      B('لا شيء، فهذا ما أردناه', 'nothing, as this is what we wanted'),
      B('«الخادم لا يعمل الآن»', '“the server is down just now”'),
      B('«تأكد من اتصالك»', '“please check your connection”'),
      B('نافذة فيها نص الخطأ', 'a window with the text of the error')
    ], B('الإلغاء قرارنا، وليس عطلاً يعرفه الزائر.', 'To cancel was our choice, and it is no fault that the visitor should hear of.')),
    Q(B('لماذا السؤال الثاني إلى الخادم نفسه أسرع غالباً؟', 'Why is the second question to the same server mostly faster?'), [
      B('الاتصال مفتوح من قبل', 'the connection is already open'),
      B('الخادم حفظ اسم الزائر', 'the server kept the name of the visitor'),
      B('الجواب الثاني أقصر دائماً', 'the second answer is always shorter'),
      B('‏`fetch` تتخطى الترويسات', '`fetch` leaves the headers out')
    ], B('البحث عن الاسم والاتصال والتشفير دُفع ثمنها مرة واحدة.', 'Looking up the name, connecting and the encryption were paid once.')),
    Q(B('برنامج المساء أخذ 401 مع أول طلب. ماذا يفعل؟', 'The evening program got a 401 with the first order. What does it do?'), [
      B('يتوقف ويقول إن المفتاح مرفوض', 'it stops, and says that the key was refused'),
      B('يكمل، فقد ينجح الطلب التالي', 'it goes on, as the next order may work'),
      B('يعيد كل طلب أربع مرات', 'it tries each order four times'),
      B('يرسل الطلبات بلا مفتاح', 'it sends the orders without a key')
    ], B('المفتاح نفسه مع كل طلب، فالجواب نفسه ست عشرة مرة.', 'Each order has the same key, so the same answer would come sixteen times.'))
  ]
};
