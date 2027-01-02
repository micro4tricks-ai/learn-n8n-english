// JavaScript week 18, day 1 — a server without any package: the first one, method and path, reading a body with a limit, one shape for every answer and error, and who can reach it.
// Checked 2027-01-02 in Node 24 on Windows 11: listen(port) alone answers on the network address too; an async handler that throws ends the whole server; new servers wait up to 300 s for a request.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خادم بلا أي مكتبة', 'A server without any library'),
  goal: B('تفهم ما يحدث بين طلب وجواب: تقرأ الطريقة والمسار والجسم، وتجيب بشكل واحد، ولا يُسقطك خطأ ولا غريب، وتعرف من يستطيع الوصول.',
        'You understand what happens between a request and an answer: you read the method, the path and the body, answer in one shape, are not brought down by an error or a stranger, and know who can reach you.'),
  learn: [
    L(B('أنت الآن من يجيب', 'Now you are the one who answers'),
      B('منذ الأسبوع التاسع تستعمل `serve.mjs` و`api.mjs` و`shop.mjs` كما هي. قلنا إن شرحها سيأتي، وهذا يومه. في كل منها السطر نفسه:\n\n```js\nimport { createServer } from "node:http";\n\nconst server = createServer((req, res) => {\n  res.end("hello");\n});\nserver.listen(3000, "127.0.0.1");\n```\n\n**الخادم برنامج لا ينتهي.** ينتظر. وحين يأتي طلب يستدعي دالتك، مرة لكل طلب:\n\n| الاسم | ما فيه |\n| --- | --- |\n| ‏`req.method` | ‏`GET` أو `POST`… |\n| ‏`req.url` | المسار وما بعده: ‏`/orders?status=paid`. **بلا** اسم الخادم |\n| ‏`req.headers` | الترويسات، وأسماؤها بأحرف صغيرة |\n| ‏`res.writeHead(200, { … })` | أول سطر من الجواب، وترويساته |\n| ‏`res.end(text)` | الجسم، ونهاية الجواب |\n\n**‏`res.end` لا تُنسى.** إن نسيتها بقي المتصفح يدور وينتظر. لا خطأ، ولا جواب.\n\n**والمنفذ** رقم باب في الجهاز. إن فتح برنامج آخر الباب نفسه جاء `EADDRINUSE`. غالباً نسختك الأولى ما زالت تعمل في نافذة أخرى. و`listen(0)` تعني: أي باب فارغ، وهذا ما تحتاج إليه التجارب.\n\n**وفي أمثلتنا** يعيش الخادم والسائل في برنامج واحد: نفتح، ونسأل بـ`fetch`، ونغلق بـ`server.close()`. في الحياة هما برنامجان.',
        'Since week nine you have used `serve.mjs`, `api.mjs` and `shop.mjs` as they are. We said that the explanation would come, and this is its day. Each of them has the same line:\n\n```js\nimport { createServer } from "node:http";\n\nconst server = createServer((req, res) => {\n  res.end("hello");\n});\nserver.listen(3000, "127.0.0.1");\n```\n\n**A server is a program that does not end.** It waits. And when a request comes, it calls your function, once for each request:\n\n| The name | What is in it |\n| --- | --- |\n| `req.method` | `GET`, `POST`… |\n| `req.url` | the path and what follows it: `/orders?status=paid`. **Without** the name of the server |\n| `req.headers` | the headers, with their names in small letters |\n| `res.writeHead(200, { … })` | the first line of the answer, and its headers |\n| `res.end(text)` | the body, and the end of the answer |\n\n**Never forget `res.end`.** Without it the browser keeps turning and waiting. There is no error, and no answer.\n\n**And the port** is the number of a door in the computer. If another program has opened the same door, you get `EADDRINUSE`. Most of the time your own first copy is still running in another window. And `listen(0)` means any free door, which is what tests need.\n\n**In our examples** the server and the one who asks live in one program: we open, ask with `fetch`, and close with `server.close()`. In life they are two programs.'),
      `import { createServer } from "node:http";

const server = createServer((req, res) => {
  console.log("a request came:", req.method, req.url);
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end(\`Mokha Coffee is open. You asked for \${req.url}\`);
});

server.listen(0, "127.0.0.1", async () => {                               // 0: any free port. The function runs when the door is open
  const base = \`http://127.0.0.1:\${server.address().port}\`;
  const answer = await fetch(\`\${base}/orders?status=paid\`);
  console.log(answer.status, await answer.text());
  server.close();
});
server.on("close", () => console.log("closed"));`,
      B('كتبت `if (req.url === "/health") res.end("ok")` ونسيت `return`. السطر التالي أجاب مرة ثانية: ‏`ERR_HTTP_HEADERS_SENT`، وتوقف الخادم كله.', 'You wrote `if (req.url === "/health") res.end("ok")` and forgot the `return`. The next line answered a second time: `ERR_HTTP_HEADERS_SENT`, and the whole server stopped.'), { node: 1 }),
    L(B('الطريقة والمسار: ماذا يريد؟', 'Method and path: what do they want?'),
      B('سؤال واحد يقرر كل شيء: **ما الطريقة، وما المسار؟**\n\n```text\nGET    /orders?status=paid     a list\nGET    /orders/1001            one\nPOST   /orders                 a new one\nGET    /health                 are you alive?\n```\n\nهذا الجدول يُكتب **قبل** الكود. كل سطر فيه *route*.\n\n‏`req.url` نص خام. لا تقطعه بيدك: فيه علامة استفهام، وحروف عربية مرمّزة، وربما شرطة زائدة. ‏`URL` تعرف كل هذا، وتحتاج فقط إلى بداية:\n\n```js\nconst url = new URL(req.url, "http://localhost");\nurl.pathname                      // "/orders"\nurl.searchParams.get("status")    // "paid", or null\n```\n\n**وللجزء المتغيّر** مثل 1001 نقارن القطع واحدة واحدة: ‏`/orders/:id` تطابق `/orders/1001`، و`:id` تأخذ القيمة. دالة من ستة أسطر، وهي في مثال هذا الدرس.\n\n**ثلاثة أجوبة لمن يخطئ:**\n\n| الحال | الرقم |\n| --- | --- |\n| المسار غير موجود | ‏404 |\n| المسار موجود، والطريقة لا | ‏405، مع ترويسة `allow: GET, POST` |\n| المسار سليم، والطلب رقم 9999 غير موجود | ‏404 أيضاً، برسالة أخرى |\n\n**و`GET` لا تغيّر شيئاً أبداً.** المتصفح يعيدها بلا سؤال، والبرامج الآلية تزور كل رابط. ‏`GET /orders/1001/delete` ستُنفذ يوماً من برنامج يفهرس الصفحات.',
        'One question decides everything: **which method, and which path?**\n\n```text\nGET    /orders?status=paid     a list\nGET    /orders/1001            one\nPOST   /orders                 a new one\nGET    /health                 are you alive?\n```\n\nThis table is written **before** the code. Each line of it is a *route*.\n\n`req.url` is raw text. Do not cut it by hand: it has a question mark, encoded Arabic letters, and perhaps a slash too many. `URL` knows all of that, and only needs a beginning:\n\n```js\nconst url = new URL(req.url, "http://localhost");\nurl.pathname                      // "/orders"\nurl.searchParams.get("status")    // "paid", or null\n```\n\n**And for the part that changes,** such as 1001, we compare the pieces one by one: `/orders/:id` fits `/orders/1001`, and `:id` takes the value. It is a function of six lines, and you find it in the example of this lesson.\n\n**Three answers for whoever is wrong:**\n\n| The case | The number |\n| --- | --- |\n| there is no such path | 404 |\n| there is such a path, and not with this method | 405, with a header `allow: GET, POST` |\n| the path is right, and there is no order 9999 | 404 too, with another message |\n\n**And a `GET` never changes anything.** Browsers repeat it without asking, and robots visit every link. One day a `GET /orders/1001/delete` is carried out by a program that only collects pages.'),
      `import { createServer } from "node:http";

const orders = [{ id: 1001, name: "Reem", status: "paid" }, { id: 1002, name: "Fahad", status: "new" }];

function match(pattern, path) {                                          // "/orders/:id" and "/orders/1001" -> { id: "1001" }
  const want = pattern.split("/"), got = path.split("/"), params = {};
  if (want.length !== got.length) return null;
  for (const [i, part] of want.entries()) {
    if (part.startsWith(":") && got[i]) params[part.slice(1)] = decodeURIComponent(got[i]);
    else if (part !== got[i]) return null;
  }
  return params;
}
const routes = [
  ["GET", "/orders", ({ query }) => [200, orders.filter(o => !query.get("status") || o.status === query.get("status"))]],
  ["GET", "/orders/:id", ({ params }) => { const one = orders.find(o => o.id === Number(params.id)); return one ? [200, one] : [404, { error: \`no order \${params.id}\` }]; }],
];
function answer(method, address) {
  const { pathname, searchParams } = new URL(address, "http://localhost");
  const fits = routes.filter(([, pattern]) => match(pattern, pathname));
  if (fits.length === 0) return [404, { error: \`no path \${pathname}\` }];
  const route = fits.find(([name]) => name === method);
  return route ? route[2]({ params: match(route[1], pathname), query: searchParams }) : [405, { error: \`no \${method} here\` }];
}
const server = createServer((req, res) => {
  const [status, body] = answer(req.method, req.url);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
});
server.listen(0, "127.0.0.1", async () => {
  for (const [method, path] of [["GET", "/orders?status=paid"], ["GET", "/orders/1002"], ["GET", "/orders/9999"], ["DELETE", "/orders"], ["GET", "/tea"]]) {
    const reply = await fetch(\`http://127.0.0.1:\${server.address().port}\${path}\`, { method });
    console.log(method.padEnd(6), path.padEnd(20), reply.status, await reply.text());
  }
  server.close();
});`,
      B('‏`decodeURIComponent("%")` ترمي خطأ. ومن يكتب `/orders/%` في المتصفح يوقف خادماً لم يتوقعه. ستحرس هذا في الدرس الرابع.', '`decodeURIComponent("%")` throws an error. And whoever types `/orders/%` into a browser stops a server that did not expect it. You will guard that in lesson four.'), { node: 1 }),
    L(B('جسم الطلب: قطع، وله حد', 'The body of a request: pieces, and a limit'),
      B('الترويسات وصلت، والدالة بدأت، **والجسم ما زال في الطريق.** يأتي قطعاً، ولا يوجد `req.body`. تجمعه أنت:\n\n```js\nconst parts = [];\nfor await (const part of req) parts.push(part);\nconst text = Buffer.concat(parts).toString("utf8");\n```\n\n‏`Buffer.concat` أولاً، ثم النص. لو حوّلت كل قطعة وحدها لانكسر الحرف العربي الذي وقع نصفه في قطعة ونصفه في التالية.\n\n**هذا الكود فيه باب مفتوح.** لم يسأل أحد: كم سيرسل؟ طلب واحد بحجم 2 غيغابايت يملأ الذاكرة، ويسقط الخادم على كل الزبائن. ضع حداً، وعُدّ **أثناء** القراءة:\n\n```js\nsize += part.length;\nif (size > LIMIT) throw httpError(413, "the body is too large");\n```\n\nلا تكتفِ بترويسة `content-length`: من يريد الضرر يكذب فيها، أو لا يرسلها.\n\n**وبعد القراءة ثلاثة أسئلة بالترتيب:**\n\n1. هل النوع `application/json`؟ لا: ‏**415**.\n2. هل هو JSON سليم؟ لا: ‏**400**.\n3. هل معناه سليم؟ (هاتف، وكمية…) لا: ‏**422**. وهذا موضوع اليوم الثالث.\n\n**ولا تثق بالصبر أيضاً.** من يرسل حرفاً كل عشر ثوانٍ يحجز مكاناً. ‏Node تقطع من لم يكمل طلبه في 300 ثانية. لخدمة صغيرة يكفي `server.requestTimeout = 30_000`.',
        'The headers have arrived, your function has begun, **and the body is still on its way.** It comes in pieces, and there is no `req.body`. You gather it yourself:\n\n```js\nconst parts = [];\nfor await (const part of req) parts.push(part);\nconst text = Buffer.concat(parts).toString("utf8");\n```\n\nFirst `Buffer.concat`, and then the text. If you turned each piece into text by itself, an Arabic letter with one half in this piece and the other half in the next would break.\n\n**This code has an open door.** Nobody asked how much they are going to send. One request of 2 gigabytes fills the memory, and the server goes down for all customers. Set a limit, and count **while** you read:\n\n```js\nsize += part.length;\nif (size > LIMIT) throw httpError(413, "the body is too large");\n```\n\nThe header `content-length` is not enough: whoever means harm lies in it, or does not send it.\n\n**And after the reading come three questions, in this order:**\n\n1. Is the type `application/json`? No: **415**.\n2. Is it sound JSON? No: **400**.\n3. Does it make sense? (the phone, the amount…) No: **422**. That is the subject of day three.\n\n**And do not trust in patience either.** Whoever sends one letter every ten seconds keeps a place busy. Node cuts off a request that is not complete after 300 seconds. For a small service `server.requestTimeout = 30_000` is enough.'),
      `import { createServer } from "node:http";

const LIMIT = 200;                                                        // bytes: small, so that we can see it
const httpError = (status, message) => Object.assign(new Error(message), { status });

async function readJson(req) {
  if (!(req.headers["content-type"] ?? "").startsWith("application/json")) throw httpError(415, "send application/json");
  const parts = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > LIMIT) throw httpError(413, \`the body is larger than \${LIMIT} bytes\`);
    parts.push(part);
  }
  try { return JSON.parse(Buffer.concat(parts).toString("utf8")); }
  catch { throw httpError(400, "this is not JSON"); }
}
const server = createServer(async (req, res) => {
  let status = 201, body;
  try { const order = await readJson(req); body = { id: 1003, name: order.name }; }
  catch (error) { status = error.status ?? 500; body = { error: error.status ? error.message : "something went wrong" }; }
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", connection: "close" });
  res.end(JSON.stringify(body));
});
server.listen(0, "127.0.0.1", async () => {
  const json = { "content-type": "application/json" };
  const tries = { good: [json, '{"name":"نورة"}'], broken: [json, '{"name":'], large: [json, JSON.stringify({ name: "x".repeat(500) })], form: [{ "content-type": "text/plain" }, "name=Noura"] };
  for (const [what, [headers, body]] of Object.entries(tries)) {
    const reply = await fetch(\`http://127.0.0.1:\${server.address().port}/orders\`, { method: "POST", headers, body });
    console.log(what.padEnd(7), reply.status, await reply.text());
  }
  server.close();
});`,
      B('حوّلت كل قطعة إلى نص وحدها. ملايين الطلبات سليمة، وكل بضعة أيام يصل اسم فيه `��`. لا يمكنك إعادة الخطأ على جهازك.', 'You turned each piece into text by itself. Millions of requests are fine, and every few days a name comes with `��` in it. You cannot make it happen on your own computer.'), { node: 1 }),
    L(B('خطأ واحد لا يُسقط الخادم', 'One error does not bring the server down'),
      B('جرّبنا هذا الخادم:\n\n```js\ncreateServer(async (req, res) => { throw new Error("boom"); });\n```\n\nجاء طلب واحد. **توقف البرنامج كله**، برقم خروج 1. وكل من كان ينتظر جواباً آخر فقد جوابه. ‏`node:http` لا تنتظر وعد دالتك، فصار الخطأ رفضاً لا يمسكه أحد.\n\n**إذن لكل طلب شبكة أمان واحدة، في الأعلى:**\n\n```js\nconst server = createServer(async (req, res) => {\n  try { await handle(req, res); }\n  catch (error) { fail(res, error); }\n});\n```\n\n**وما الذي يراه السائل؟** نوعان من الخطأ، كما في الأسبوع الماضي:\n\n- **خطأ تعرفه،** له `status`: ‏404، و413… رسالته مكتوبة له، فأرسلها.\n- **خطأ لا تعرفه:** ‏`TypeError: Cannot read properties of undefined`. السائل يرى `something went wrong` ورقماً. **والتفاصيل في سجلك أنت.** المكدس يخبر الغريب بمجلداتك، وأسماء ملفاتك، وما تستعمله.\n\nوالرقم يربط الاثنين: ‏`{"error":"something went wrong","request":"k3f9a1"}`. يتصل الزبون ويقرؤه، وتجد السطر في ثوانٍ.\n\n**وشكل واحد لكل خطأ.** من يستعمل خادمك يكتب كوداً واحداً: ‏`data.error`. إن كان مرة نصاً، ومرة `{ message }`، ومرة صفحة HTML، كتب ثلاثة، ونسي الرابع.\n\n**وإن بدأ الجواب ثم وقع الخطأ؟** لا يمكن تغيير الرقم بعد أن خرج. اسأل `res.headersSent`، وأغلق الخط: ‏`res.destroy()`. السائل يرى انقطاعاً، وهذا أصدق من نصف جواب يبدو كاملاً.',
        'We tried this server:\n\n```js\ncreateServer(async (req, res) => { throw new Error("boom"); });\n```\n\nOne request came. **The whole program stopped,** with the exit code 1. And everybody who was waiting for another answer lost it. `node:http` does not wait for the promise of your function, so the error became a rejection that nobody caught.\n\n**So each request gets one safety net, at the top:**\n\n```js\nconst server = createServer(async (req, res) => {\n  try { await handle(req, res); }\n  catch (error) { fail(res, error); }\n});\n```\n\n**And what does the one who asked get to see?** There are two kinds of errors, as last week:\n\n- **An error that you know,** with a `status`: 404, 413… Its message was written for them, so send it.\n- **An error that you do not know:** `TypeError: Cannot read properties of undefined`. They see `something went wrong` and a number. **And the details are in your own log.** A stack tells a stranger about your folders, the names of your files, and what you use.\n\nAnd the number ties the two together: `{"error":"something went wrong","request":"k3f9a1"}`. The customer calls and reads it out, and you find the line in seconds.\n\n**And one shape for each error.** Whoever uses your server writes one piece of code: `data.error`. If it is a text now, a `{ message }` then, and an HTML page another time, they write three, and forget the fourth.\n\n**And if the answer has begun, and then the error comes?** The number cannot be changed once it is out. Ask `res.headersSent`, and cut the line: `res.destroy()`. They see a break, and that is more honest than half an answer that looks whole.'),
      `import { createServer } from "node:http";

const httpError = (status, message) => Object.assign(new Error(message), { status });
const send = (res, status, body) => { res.writeHead(status, { "content-type": "application/json; charset=utf-8" }); res.end(JSON.stringify(body)); };

async function handle(req, res) {
  const { pathname } = new URL(req.url, "http://localhost");
  if (pathname === "/health") return send(res, 200, { ok: true });
  if (pathname === "/orders/9999") throw httpError(404, "no order 9999");
  if (pathname.startsWith("/customers/")) return send(res, 200, { name: decodeURIComponent(pathname.split("/")[2]) });
  const settings = undefined;
  return send(res, 200, settings.price);                                  // a real mistake
}
const server = createServer(async (req, res) => {
  const request = Math.random().toString(36).slice(2, 8);
  try { await handle(req, res); }
  catch (error) {
    if (!error.status) console.log("  in our log:", error.name, "-", error.message);       // and the stack, and \`request\`
    if (res.headersSent) return res.destroy();
    send(res, error.status ?? 500, { error: error.status ? error.message : "something went wrong", ...(!error.status && { request: request && "k3f9a1" }) });
  }
});
server.listen(0, "127.0.0.1", async () => {
  for (const path of ["/orders/9999", "/price", "/customers/%", "/health"]) {
    const reply = await fetch(\`http://127.0.0.1:\${server.address().port}\${path}\`);
    console.log(path, reply.status, await reply.text());
  }
  server.close();
});`,
      B('‏`catch (error) { res.end(error.stack) }` كي تجد الأخطاء بسرعة. ووجدها غيرك أيضاً: اسم قاعدة البيانات كان في السطر الثاني.', '`catch (error) { res.end(error.stack) }`, so that you find errors quickly. Others found them too: the name of the database was on the second line.'), { node: 1 }),
    L(B('من يستطيع أن يصل إليه؟', 'Who can reach it?'),
      B('كل الأمثلة فيها `"127.0.0.1"`. جرّبنا الخادم نفسه بها وبدونها، وسألناه من عنوان الجهاز على الشبكة:\n\n| السطر | من الجهاز نفسه | من جهاز آخر في الشبكة |\n| --- | --- | --- |\n| ‏`listen(3000, "127.0.0.1")` | يجيب | ‏`ECONNREFUSED` |\n| ‏`listen(3000)` | يجيب | **يجيب** |\n\n‏`listen(3000)` وحدها تفتح الباب على كل شبكة يتصل بها الجهاز. في المكتب زملاؤك. وفي المقهى كل من يستعمل الشبكة نفسها.\n\n**فاكتب العنوان دائماً:**\n\n- **‏`127.0.0.1`** وأنت تطوّر، وعلى خادم حقيقي خلف برنامج آخر يستقبل الناس (اليوم الخامس).\n- **‏`0.0.0.0`** داخل حاوية Docker، لأن `127.0.0.1` فيها تعني الحاوية وحدها. هذا سبب الشكوى المعروفة: «يعمل عندي، ولا يعمل في Docker».\n- وعندك سبب آخر؟ اكتبه في تعليق.\n\n**والآن تستطيع أن تقرأ `serve.mjs`.** ثلاثة أشياء تعرفها: خادم، ومسار، وملف. وسطر واحد خطير: المسار من الغريب يصير مسار ملف على القرص. ‏`/../../secret.txt` يخرج من المجلد. لذلك يحسب المسار الكامل، ويسأل: هل ما زلنا في الداخل؟ رأيت السؤال نفسه في الأسبوع 16.\n\n```js\nconst file = resolve(folder, `.${decodeURIComponent(pathname)}`);\nif (!file.startsWith(folder + sep)) throw httpError(404, "not found");\n```\n\n**وخادم ملفاتك الصغير هذا للتطوير.** أمام الناس يقوم بذلك برنامج صُنع له، وهو أسرع ويعرف ما لا نعرفه.',
        'All examples have a `"127.0.0.1"` in them. We tried the same server with it and without, and asked it from the address of the computer on the network:\n\n| The line | From the same computer | From another one on the network |\n| --- | --- | --- |\n| `listen(3000, "127.0.0.1")` | it answers | `ECONNREFUSED` |\n| `listen(3000)` | it answers | **it answers** |\n\n`listen(3000)` alone opens the door to every network that the computer is on. At the office those are your colleagues. And in a café it is everybody who uses the same network.\n\n**So always write the address:**\n\n- **`127.0.0.1`** while you develop, and on a real server behind another program that receives the public (day five).\n- **`0.0.0.0`** inside a Docker container, because `127.0.0.1` in there means the container alone. That is the reason for the well-known complaint “it works here, and not in Docker”.\n- Do you have another reason? Write it into a comment.\n\n**And now you can read `serve.mjs`.** You know three things in it: a server, a path and a file. And one line is dangerous: a path from a stranger becomes the path of a file on the disk. `/../../secret.txt` leads out of the folder. That is why it works out the full path, and asks whether we are still inside. You saw the same question in week 16.\n\n```js\nconst file = resolve(folder, `.${decodeURIComponent(pathname)}`);\nif (!file.startsWith(folder + sep)) throw httpError(404, "not found");\n```\n\n**And this small file server of yours is for development.** In front of the public a program does that which was made for it, is faster, and knows what we do not.'),
      `import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { connect } from "node:net";

await mkdir("site", { recursive: true });
await writeFile("site/index.html", "<h1>Mokha Coffee</h1>");
await writeFile("secret.txt", "the key of the shop");

const folder = resolve("site"), TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(req.url.split("?")[0]), file = resolve(folder, \`.\${path === "/" ? "/index.html" : path}\`);
    if (!file.startsWith(folder + sep)) throw new Error("outside");
    const bytes = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    res.end(bytes);
  } catch { res.writeHead(404); res.end("not found"); }                  // the same answer for both: a stranger learns nothing
});
const raw = path => new Promise(ready => {                               // fetch tidies up "..", so we speak to the server by hand
  let text = "";
  const line = connect(server.address().port, "127.0.0.1", () => line.write(\`GET \${path} HTTP/1.0\\r\\n\\r\\n\`));
  line.setEncoding("utf8").on("data", part => { text += part; }).on("close", () => ready(\`\${text.split("\\r\\n")[0]} | \${text.split("\\r\\n\\r\\n")[1]}\`));
});
server.listen(0, "127.0.0.1", async () => {
  for (const path of ["/", "/tea.html", "/../secret.txt", "/%2e%2e/secret.txt"]) console.log(path.padEnd(20), await raw(path));
  server.close();
});`,
      B('جرّبت `/../secret.txt` في المتصفح، ولم يخرج. فظننت أنك آمن. المتصفح نظّف المسار قبل أن يرسله، ومن يهاجم لا يستعمل متصفحاً.', 'You tried `/../secret.txt` in the browser, and nothing came out. So you thought you were safe. The browser tidied the path before it sent it, and an attacker does not use a browser.'), { node: 1 })
  ],
  practice: [
    P('اكتب أول خادم على المنفذ 3000، وافتحه في المتصفح، وراقب ما يُطبع.', 'Write the first server on port 3000, open it in the browser, and watch what is printed.', 'طلبان وليس واحداً: المتصفح يسأل عن `/favicon.ico` وحده.', 'Two requests, and not one: the browser asks for `/favicon.ico` by itself.'),
    P('شغّل الخادم نفسه في نافذة ثانية، بلا أن تغلق الأولى.', 'Start the same server in a second window without closing the first.', '‏`EADDRINUSE`. اكتب رسالة مفهومة لهذا الرمز: ماذا يفعل من رآها؟', '`EADDRINUSE`. Write a clear message for that code: what should the reader do?'),
    P('احذف `res.end` من أحد الطرق، واطلبه من المتصفح ثم بـ`fetch` مع `AbortSignal.timeout`.', 'Take the `res.end` out of one route, and ask for it in the browser and then with `fetch` and an `AbortSignal.timeout`.', 'المتصفح يدور، و`fetch` ترمي `TimeoutError`. والخادم لا يقول شيئاً.', 'The browser keeps turning, and `fetch` throws a `TimeoutError`. The server says nothing.'),
    P('أرسل طلباً من الطرفية: ‏`curl.exe -i http://127.0.0.1:3000/orders`.', 'Send a request from the terminal: `curl.exe -i http://127.0.0.1:3000/orders`.', 'ترى الجواب كما يسافر: سطر الحال، والترويسات، وسطر فارغ، والجسم.', 'You see the answer as it travels: the status line, the headers, an empty line and the body.'),
    P('شغّل الخادم بـ`127.0.0.1`، وافتحه من هاتفك على الشبكة نفسها. ثم بـ`0.0.0.0`.', 'Start the server with `127.0.0.1`, and open it from your phone on the same network. Then with `0.0.0.0`.', 'الأولى لا تفتح أبداً. والثانية تفتح، وقد يسألك جدار الحماية أولاً. أعده كما كان بعد التجربة.', 'The first never opens. The second does, and the firewall may ask you first. Put it back after the trial.'),
    P('افتح `serve.mjs` من الأسبوع التاسع، واكتب بجانب كل سطر ما يفعله.', 'Open `serve.mjs` from week nine, and write next to each line what it does.', 'إن بقي سطر لا تعرفه فابحث عنه في دروس اليوم أو الأسبوع 16.', 'If a line is left that you do not know, look for it in the lessons of today or of week 16.')
  ],
  drills: [
    D(B('اكتب `match(pattern, path)`: ‏`/orders/:id` مع `/orders/1001` تعطي `{ id: "1001" }`. بلا أجزاء متغيّرة وتطابق تام: ‏`{}`. وبلا تطابق: ‏`null`. القيمة تُفك رموزها (`%20` مسافة)، وقيمة فارغة لا تطابق، ورمز تالف مثل `%` يعطي `null`.', 'Write `match(pattern, path)`: `/orders/:id` with `/orders/1001` gives `{ id: "1001" }`. Without parts that change, and an exact fit: `{}`. Without a fit: `null`. The value is decoded (`%20` is a space), an empty value does not fit, and a broken code such as `%` gives `null`.'),
      `function match(pattern, path) {
  return pattern === path ? {} : null;
}`,
      { test: `expect(match("/orders", "/orders"), {}, "no part that changes");
expect(match("/orders/:id", "/orders/1001"), { id: "1001" }, "one part");
expect(match("/branches/:branch/days/:day", "/branches/olaya/days/2027-01-02"), { branch: "olaya", day: "2027-01-02" }, "two parts");
expect([match("/orders/:id", "/orders"), match("/orders", "/orders/1"), match("/orders/:id", "/products/1")], [null, null, null], "no fit");
expect(match("/orders/:id", "/orders/"), null, "an empty value");
expect([match("/customers/:name", "/customers/Abu%20Ali"), match("/customers/:name", "/customers/%")], [{ name: "Abu Ali" }, null], "decoded, or null");` },
      [B('قطّع الاثنين عند `/`، وقارن الطول أولاً.', 'Cut both at the `/`, and compare the lengths first.'), B('‏`try` حول `decodeURIComponent` وحدها.', 'Put a `try` around `decodeURIComponent` alone.')],
      `function match(pattern, path) {
  const want = pattern.split("/"), got = path.split("/"), params = {};
  if (want.length !== got.length) return null;
  for (const [i, part] of want.entries()) {
    if (!part.startsWith(":")) { if (part !== got[i]) return null; continue; }
    if (!got[i]) return null;
    try { params[part.slice(1)] = decodeURIComponent(got[i]); } catch { return null; }
  }
  return params;
}`),
    D(B('اكتب `route(table, method, path)`: ‏`table` كائن مثل `{ "/orders": ["GET", "POST"] }`. أعد `{ status: 200 }`، أو `{ status: 404 }`، أو `{ status: 405, allow: "GET, POST" }`. ومن يسمح بـ`GET` يسمح بـ`HEAD`. وشرطة في آخر المسار لا تهم: ‏`/orders/`.', 'Write `route(table, method, path)`: `table` is an object such as `{ "/orders": ["GET", "POST"] }`. Return `{ status: 200 }`, or `{ status: 404 }`, or `{ status: 405, allow: "GET, POST" }`. What allows a `GET` allows a `HEAD`. A slash at the end of the path does not matter: `/orders/`.'),
      `function route(table, method, path) {
  return table[path]?.includes(method) ? { status: 200 } : { status: 404 };
}`,
      { test: `const table = { "/": ["GET"], "/orders": ["GET", "POST"], "/hooks": ["POST"] };
expect([route(table, "GET", "/orders"), route(table, "POST", "/orders"), route(table, "GET", "/")], [{ status: 200 }, { status: 200 }, { status: 200 }], "it fits");
expect([route(table, "GET", "/tea"), route(table, "GET", "/constructor"), route(table, "GET", "constructor")], [{ status: 404 }, { status: 404 }, { status: 404 }], "no such path");
expect(route(table, "DELETE", "/orders"), { status: 405, allow: "GET, POST" }, "no such method here");
expect([route(table, "HEAD", "/orders"), route(table, "HEAD", "/hooks")], [{ status: 200 }, { status: 405, allow: "POST" }], "HEAD goes with GET");
expect(route(table, "GET", "/orders/"), { status: 200 }, "a slash at the end");` },
      [B('‏`Object.hasOwn(table, path)` قبل أن تقرأ.', '`Object.hasOwn(table, path)` before you read.'), B('المسار `/` وحده يبقى كما هو.', 'The path `/` alone stays as it is.')],
      `function route(table, method, path) {
  const clean = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  if (!Object.hasOwn(table, clean)) return { status: 404 };
  const allowed = table[clean];
  if (allowed.includes(method === "HEAD" ? "GET" : method)) return { status: 200 };
  return { status: 405, allow: allowed.join(", ") };
}`),
    D(B('اكتب `readText(parts, limit)`: ‏`parts` تُقرأ بـ`for await`، وكل قطعة `Uint8Array`. أعد النص كله بـUTF-8، ولو انقسم حرف بين قطعتين. وإن زاد المجموع على `limit` بايت فارمِ خطأ له `status` قيمته 413، **في الحال** وبلا أن تقرأ الباقي.', 'Write `readText(parts, limit)`: `parts` is read with `for await`, and each piece is a `Uint8Array`. Return the whole text as UTF-8, even if a letter is split between two pieces. If the sum is more than `limit` bytes, throw an error with a `status` of 413, **at once** and without reading the rest.'),
      `async function readText(parts, limit) {
  let text = "";
  for await (const part of parts) text += new TextDecoder().decode(part);
  return text;
}`,
      { test: `const bytes = new TextEncoder().encode("قهوة Mokha");
const pieces = (...cuts) => cuts.map((cut, i) => bytes.slice(cuts[i - 1] ?? 0, cut));
expect(await readText(pieces(4, bytes.length), 100), "قهوة Mokha", "two pieces");
expect(await readText(pieces(3, 5, bytes.length), 100), "قهوة Mokha", "a letter in two halves");
expect(await readText([], 100), "", "no body");
expect(await readText(pieces(4, bytes.length), bytes.length), "قهوة Mokha", "exactly the limit");
let read = 0, status = "no error";
const endless = { [Symbol.asyncIterator]: () => ({ next: async () => { read += 1; return read > 50 ? { done: true } : { done: false, value: new Uint8Array(10) }; }, return: async () => ({ done: true }) }) };
try { await readText(endless, 35); } catch (error) { status = error.status; }
expect([status, read], [413, 4], "it stops at the fourth piece");` },
      [B('عُدّ `part.length` قبل أن تحتفظ بالقطعة.', 'Count `part.length` before you keep the piece.'), B('‏`TextDecoder` واحد لكل القطع، مع `{ stream: true }`، ثم `decode()` في الآخر.', 'One `TextDecoder` for all pieces, with `{ stream: true }`, and a last `decode()` at the end.')],
      `async function readText(parts, limit) {
  const decoder = new TextDecoder();
  let text = "", size = 0;
  for await (const part of parts) {
    size += part.length;
    if (size > limit) throw Object.assign(new Error("the body is too large"), { status: 413 });
    text += decoder.decode(part, { stream: true });
  }
  return text + decoder.decode();
}`),
    D(B('اكتب `toAnswer(error, id)`: ماذا يرى السائل؟ خطأ له `status` من 400 إلى 499: ‏`{ status, body: { error: message } }`. وكل شيء آخر، حتى ما ليس `Error`: ‏`{ status: 500, body: { error: "something went wrong", request: id } }`. وخطأ له `status` قيمته 503 يبقى 503، بالرسالة العامة.', 'Write `toAnswer(error, id)`: what does the one who asked see? An error with a `status` from 400 to 499: `{ status, body: { error: message } }`. Everything else, even what is no `Error`: `{ status: 500, body: { error: "something went wrong", request: id } }`. An error with a `status` of 503 stays a 503, with the general message.'),
      `function toAnswer(error, id) {
  return { status: error.status, body: { error: error.message } };
}`,
      { test: `const e = (message, status) => Object.assign(new Error(message), status && { status });
const general = { error: "something went wrong", request: "k3" };
expect(toAnswer(e("no order 9999", 404), "k3"), { status: 404, body: { error: "no order 9999" } }, "an error that we know");
expect(toAnswer(e("connect to 10.0.0.4 failed"), "k3"), { status: 500, body: general }, "one that we do not know");
expect(toAnswer(e("the database at 10.0.0.4 is full", 503), "k3"), { status: 503, body: general }, "a 503 keeps its number, and hides its message");
expect([toAnswer("oops", "k3"), toAnswer(undefined, "k3"), toAnswer(e("x", 200), "k3"), toAnswer(e("x", "404"), "k3")], Array(4).fill({ status: 500, body: general }), "no error, or a strange number");` },
      [B('‏`const status = error?.status;` ثم `Number.isInteger`.', '`const status = error?.status;`, and then `Number.isInteger`.'), B('رقم من 400 إلى 499 له رسالة. ومن 500 إلى 599 له رقمه فقط.', 'A number from 400 to 499 has its message. One from 500 to 599 has only its number.')],
      `function toAnswer(error, id) {
  const status = Number.isInteger(error?.status) ? error.status : 500;
  if (status >= 400 && status < 500) return { status, body: { error: error.message } };
  return { status: status >= 500 && status < 600 ? status : 500, body: { error: "something went wrong", request: id } };
}`),
    D(B('اكتب `safeFile(folder, address)`: مسار الملف الذي يطلبه `address` داخل `folder`، أو `null`. احذف ما بعد `?`، وفك الرموز، واجعل `\\\\` شرطة `/`، واحسب `.` و`..`. ‏`/` تعطي `index.html`. وما يخرج من المجلد أو رمزه تالف أو فيه حرف `\\0` يعطي `null`.', 'Write `safeFile(folder, address)`: the path of the file that `address` asks for inside `folder`, or `null`. Drop what follows the `?`, decode, turn a `\\\\` into a `/`, and work out `.` and `..`. `/` gives `index.html`. What leads out of the folder, has a broken code, or has the letter `\\0` in it gives `null`.'),
      `function safeFile(folder, address) {
  return folder + decodeURIComponent(address.split("?")[0]);
}`,
      { test: `const f = address => safeFile("/site", address);
expect([f("/"), f("/app.js"), f("/img/cup.png?v=2")], ["/site/index.html", "/site/app.js", "/site/img/cup.png"], "the plain ones");
expect([f("/img/../app.js"), f("/./app.js"), f("//app.js")], ["/site/app.js", "/site/app.js", "/site/app.js"], "dots inside, and a slash too many");
expect([f("/../secret.txt"), f("/%2e%2e/secret.txt"), f("/img/../../site/../secret.txt"), f("/..%5csecret.txt")], [null, null, null, null], "out of the folder");
expect([f("/%"), f("/app.js%00.png")], [null, null], "a broken code, and a zero letter");
expect(f("/%D9%82%D9%87%D9%88%D8%A9.html"), "/site/قهوة.html", "an Arabic name");` },
      [B('قائمة: قطعة عادية تُضاف، و`..` تحذف الأخيرة.', 'Use a list: a plain piece is added, and `..` removes the last one.'), B('إن كانت القائمة فارغة عند `..` فقد خرجنا.', 'If the list is empty at a `..`, we have left the folder.')],
      `function safeFile(folder, address) {
  let path;
  try { path = decodeURIComponent(address.split("?")[0]).replaceAll("\\\\", "/"); } catch { return null; }
  if (path.includes("\\0")) return null;
  const parts = [];
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue;
    if (part !== "..") { parts.push(part); continue; }
    if (parts.length === 0) return null;
    parts.pop();
  }
  return [folder, ...(parts.length ? parts : ["index.html"])].join("/");
}`)
  ],
  code: [
    C(B('‏server.mjs: خادم صغير بلا أي حزمة', 'server.mjs: a small server without any package'), `// server.mjs      node server.mjs      a server for JSON, with everything of day 1. Put your own routes into \`routes\`
import { createServer } from "node:http";

const LIMIT = 100_000;                                                 // the largest body, in bytes
export const httpError = (status, message) => Object.assign(new Error(message), { status });

async function readJson(req) {
  if (!(req.headers["content-type"] ?? "").toLowerCase().startsWith("application/json")) throw httpError(415, "send application/json");
  const parts = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > LIMIT) throw httpError(413, \`the body is larger than \${LIMIT} bytes\`);
    parts.push(part);
  }
  try { return JSON.parse(Buffer.concat(parts).toString("utf8")); } catch { throw httpError(400, "this is not JSON"); }
}
function match(pattern, path) {
  const want = pattern.split("/"), got = path.split("/"), params = {};
  if (want.length !== got.length) return null;
  for (const [i, part] of want.entries()) {
    if (part.startsWith(":") && got[i]) { try { params[part.slice(1)] = decodeURIComponent(got[i]); } catch { return null; } }
    else if (part !== got[i]) return null;
  }
  return params;
}
function send(res, status, body, headers = {}) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", ...headers });
  res.end(JSON.stringify(body));
}

// routes: [method, pattern, async ({ params, query, body, headers }) => ({ status, body })]
export function createApp(routes, { log = console.error } = {}) {
  const server = createServer(async (req, res) => {
    const began = Date.now(), request = Math.random().toString(36).slice(2, 8);
    res.on("close", () => log(\`\${request} \${req.method} \${req.url} \${res.statusCode} \${Date.now() - began} ms\`));
    try {
      const { pathname, searchParams: query } = new URL(req.url, "http://localhost");
      const fits = routes.filter(([, pattern]) => match(pattern, pathname));
      if (fits.length === 0) throw httpError(404, \`there is no \${pathname}\`);
      const route = fits.find(([method]) => method === req.method);
      if (!route) return send(res, 405, { error: \`no \${req.method} here\` }, { allow: [...new Set(fits.map(([method]) => method))].join(", ") });
      const body = ["POST", "PUT", "PATCH"].includes(req.method) ? await readJson(req) : undefined;
      const answer = await route[2]({ params: match(route[1], pathname), query, body, headers: req.headers });
      send(res, answer.status ?? 200, answer.body, answer.headers);
    } catch (error) {
      const known = error.status >= 400 && error.status < 500;
      if (!known) log(\`\${request} \${error.stack ?? error}\`);
      if (res.headersSent) return res.destroy();
      send(res, known ? error.status : 500, known ? { error: error.message } : { error: "something went wrong", request }, { connection: "close" });
    }
  });
  server.requestTimeout = 30_000;
  return server;
}

if (import.meta.main) {
  const orders = [{ id: 1001, name: "Reem", status: "paid" }];
  const server = createApp([
    ["GET", "/health", () => ({ body: { ok: true } })],
    ["GET", "/orders", ({ query }) => ({ body: orders.filter(o => !query.get("status") || o.status === query.get("status")) })],
    ["GET", "/orders/:id", ({ params }) => { const one = orders.find(o => String(o.id) === params.id); if (!one) throw httpError(404, \`no order \${params.id}\`); return { body: one }; }],
    ["POST", "/orders", ({ body }) => { const one = { id: 1001 + orders.length, name: String(body?.name ?? ""), status: "new" }; orders.push(one); return { status: 201, body: one }; }],
  ]);
  server.on("error", error => { console.error(error.code === "EADDRINUSE" ? "port 3000 is in use: is another copy running?" : error.message); process.exitCode = 1; });
  server.listen(3000, "127.0.0.1", () => console.error("http://127.0.0.1:3000/orders"));
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('method not allowed', 'المسار موجود، لكن ليس بهذه الطريقة (405)', 'the path is there, but not with this method (405)', 'A DELETE gives `405 Method Not Allowed`.'),
    W('route', 'طريقة ومسار لهما دالة تجيب', 'a method and a path with a function that answers', 'Add a route for new orders.'),
    W('handler function', 'الدالة التي تعمل لكل طلب', 'the function that runs for each request', 'The handler function ends with `res.end`.'),
    W('body limit', 'أكبر حجم نقبله لجسم الطلب', 'the largest body of a request that we take', 'The body limit is 100 KB.'),
    W('bind address', 'العنوان الذي يستمع عليه الخادم', 'the address on which the server listens', 'The bind address is 127.0.0.1.'),
    W('safety net', 'مكان واحد يمسك كل خطأ فات غيره', 'the one place that catches each error that the others missed', 'Each request has a safety net.')
  ],
  read: [
    R('Node.js: Anatomy of an HTTP transaction', 'https://nodejs.org/en/learn/http/anatomy-of-an-http-transaction', 'الأحداث التي وراء `for await`، خطوة خطوة.', 'The events behind the `for await`, step by step.'),
    R('Node.js: http.createServer', 'https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener', 'اقرأ الخيارات التي فيها كلمة Timeout.', 'Read the options with the word Timeout in them.')
  ],
  challenge: B('حوّل متجر الأسبوع 14 إلى خادمك أنت: المنتجات والطلبات في الذاكرة، بالمسارات الأربعة في الجدول. ثم اطلب من صديق على شبكتك أن يسأله من هاتفه عشر دقائق، ويحاول أن يُسقطه: مسارات غريبة، وجسم كبير، وJSON تالف، ورمز `%` وحده. اكتب كل ما أسقطه، وأصلحه، وأعد العنوان إلى `127.0.0.1`.',
        'Turn the shop of week 14 into a server of your own: the products and orders in memory, with the four paths of the table. Then ask a friend on your network to talk to it from their phone for ten minutes and try to bring it down: strange paths, a large body, broken JSON, a `%` alone. Write down all that brought it down, repair it, and set the address back to `127.0.0.1`.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst url = new URL("/orders?status=paid&page=2", "http://localhost");\nconsole.log(url.pathname);\n```', 'What is printed?\n\n```js\nconst url = new URL("/orders?status=paid&page=2", "http://localhost");\nconsole.log(url.pathname);\n```'), ['/orders'], B('ما بعد `?` في `searchParams`، ولا يدخل في المسار.', 'What follows the `?` is in `searchParams`, and is no part of the path.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst error = Object.assign(new Error("no order 9"), { status: 404 });\nconst known = error.status >= 400 && error.status < 500;\nconsole.log(known ? error.message : "something went wrong");\n```', 'What is printed?\n\n```js\nconst error = Object.assign(new Error("no order 9"), { status: 404 });\nconst known = error.status >= 400 && error.status < 500;\nconsole.log(known ? error.message : "something went wrong");\n```'), ['no order 9'], B('الخطأ له رقم نعرفه، فرسالته كُتبت لمن يسأل.', 'It has a number that we know, so its message was written for the one who asked.'), {}),
    T(B('أي رمز خطأ يعطيه `listen` حين يكون المنفذ مع برنامج آخر؟', 'Which error code does `listen` give when another program has the port?'), ['EADDRINUSE'], B('غالباً هي نسختك الأولى، في نافذة نسيتها.', 'Most of the time it is your own first copy, in a window that you forgot.'), {}),
    Q(B('الصفحة تدور وتدور، ولا خطأ في أي مكان. ما السبب الأول؟', 'The page keeps turning, and there is no error anywhere. What is the first suspect?'), [
      B('طريق لا يصل إلى `res.end`', 'a way that never gets to `res.end`'),
      B('رقم الحال غير صحيح', 'the status number is wrong'),
      B('المنفذ مشغول ببرنامج آخر', 'another program has the port'),
      B('الترويسات بأحرف كبيرة', 'the headers are in capital letters')
    ], B('الجواب لم ينته، فالمتصفح ينتظر. وغالباً هو `if` بلا `else`.', 'The answer has not ended, so the browser waits. Most of the time it is an `if` without an `else`.')),
    Q(B('‏`PUT /orders`، والمسار موجود لـ`GET` و`POST` فقط. بماذا نجيب؟', 'A `PUT /orders` comes, and the path is there only for `GET` and `POST`. What do we answer?'), [
      B('‏405 مع ترويسة `allow`', '405 with an `allow` header'),
      B('‏404 بلا أي شرح', '404 without any word'),
      B('‏400 مع نص المسار', '400 with the text of the path'),
      B('‏200 مع قائمة فارغة', '200 with an empty list')
    ], B('المسار سليم والطريقة لا. و`allow` تقول له ما المسموح.', 'The path is right and the method is not. And `allow` tells them what is allowed.')),
    Q(B('لماذا نعدّ البايتات، ولا نكتفي بـ`content-length`؟', 'Why do we count the bytes, and not just look at `content-length`?'), [
      B('قد تكذب، أو لا تأتي أصلاً', 'it may lie, or not come at all'),
      B('هي بالحروف وليست بالبايت', 'it counts letters and not bytes'),
      B('لا تصل إلا بعد الجسم', 'it only comes after the body'),
      B('لا يقرؤها `node:http`', '`node:http` does not read it')
    ], B('كل ما يأتي من الشبكة يكتبه شخص لا تعرفه. العدّ وحده حقيقة.', 'Whatever comes from the network is written by someone you do not know. Only the count is true.')),
    Q(B('دالة `async` رمت خطأ في خادم `node:http` بلا `try`. ما الذي يتوقف؟', 'An `async` function threw an error in a `node:http` server without a `try`. What stops?'), [
      B('الخادم كله، لكل الناس', 'the whole server, for everybody'),
      B('هذا الطلب وحده', 'this one request'),
      B('الطلبات من هذا العنوان', 'the requests from that address'),
      B('لا شيء، ويصل 500', 'nothing, and a 500 goes out')
    ], B('جرّبناه: رقم الخروج 1. لذلك شبكة أمان واحدة حول كل طلب.', 'We tried it: the exit code was 1. That is why there is one safety net around each request.')),
    Q(B('الخادم يعمل في Docker، ولا يصل إليه أحد من الخارج. ما السبب المعروف؟', 'The server runs in Docker, and nobody gets to it from outside. What is the well-known reason?'), [
      B('يستمع على `127.0.0.1` في الداخل', 'it listens on `127.0.0.1` in there'),
      B('‏Docker تمنع المنفذ 3000', 'Docker forbids the port 3000'),
      B('‏`fetch` لا تعمل في حاوية', '`fetch` does not work in a container'),
      B('الصورة أصغر مما يلزم', 'the image is smaller than it has to be')
    ], B('في الحاوية هذا العنوان يعني الحاوية وحدها. هناك اكتب `0.0.0.0`.', 'In a container that address means the container alone. In there you write `0.0.0.0`.')),
    O(B('رتّب ما يحدث لطلب `POST` سليم.', 'Put in order what happens to a sound `POST`.'), [
      B('نقرأ الطريقة والمسار', 'we read the method and the path'),
      B('نقرأ الجسم قطعة قطعة', 'we read the body piece by piece'),
      B('نحوّل النص إلى كائن', 'we turn the text into an object'),
      B('نعمل ونحفظ', 'we do the work and save'),
      B('نرسل الرقم والترويسات', 'we send the number and the headers'),
      B('نرسل الجسم وننهي', 'we send the body and end')
    ], B('الرقم يخرج أولاً في الجواب، فلا بد أن تعرف النتيجة قبله.', 'The number goes out first in the answer, so you have to know the result before that.'))
  ]
};
