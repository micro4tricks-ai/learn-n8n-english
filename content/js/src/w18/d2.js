// JavaScript week 18, day 2 — Express: the same server with less code, the chain of middleware, what comes in as text, one place for errors, and an app that can be tested.
// Every Express example was run 2027-01-02 with Express 5.1.0 in Node 24 (the newest was 5.3.0); the outputs in the comments are theirs.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('Express', 'Express'),
  goal: B('تبني خادماً منظماً بـExpress: طرق، وسلسلة من الدوال بترتيب تفهمه، ومدخلات تُحوّل عند الباب، ومكان واحد للأخطاء، وتطبيق تختبره.',
        'You build an orderly server with Express: routes, a chain of functions in an order that you understand, input converted at the door, one place for errors, and an app that you can test.'),
  learn: [
    L(B('الخادم نفسه، بكود أقل', 'The same server with less code'),
      B('كتبت أمس سبعين سطراً ليس فيها كلمة عن القهوة: مطابقة مسارات، وقراءة جسم، وترويسات. يكتبها كل من يبني خادماً، لذلك توجد مكتبات. وأكثرها استعمالاً في Node منذ سنوات هي **Express**.\n\n```bash\nnpm init -y\nnpm pkg set type=module\nnpm install express\n```\n\n**والمقابل لكل شيء كتبته:**\n\n| أمس | مع Express |\n| --- | --- |\n| ‏`match("/orders/:id", path)` | ‏`app.get("/orders/:id", …)` ثم `req.params.id` |\n| ‏`searchParams.get("status")` | ‏`req.query.status` |\n| ‏`readJson(req)` مع حدها | ‏`express.json({ limit: "100kb" })` ثم `req.body` |\n| ‏`writeHead` ثم `end(JSON.stringify(…))` | ‏`res.status(201).json(order)` |\n| ‏`createServer(…)` | ‏`app.listen(3000, "127.0.0.1")` |\n\n‏`req` و`res` هما اللذان عرفتهما أمس، وعليهما إضافات. كل ما تعلمته ما زال صحيحاً: العنوان، و`res.end` التي لا تُنسى، والإغلاق.\n\n**وهل تحتاج إلى مكتبة؟** ورقة القرار من الأسبوع 15: طريقان في أداة داخلية لا تستحق. وعشرون طريقاً، وزميل يعرفها، وشرح لها في كل مكان: نعم.\n\n**وانظر إلى رقمها.** خادم أمام الناس، فأخبار الأمان تهمك. ‏`npm audit` كل أسبوع، وليس مرة عند التثبيت. مثال حقيقي: أصلحت النسخة 5.3.0 خطأً كان يُهمل فيه حد الجسم بصمت إن كُتب بشكل غير مفهوم.',
        'Yesterday you wrote seventy lines without one word about coffee: matching paths, reading a body, headers. Everybody who builds a server writes them, and that is why there are libraries. The one most used in Node for years is **Express**.\n\n```bash\nnpm init -y\nnpm pkg set type=module\nnpm install express\n```\n\n**And here is what stands for each thing that you wrote:**\n\n| Yesterday | With Express |\n| --- | --- |\n| `match("/orders/:id", path)` | `app.get("/orders/:id", …)`, and then `req.params.id` |\n| `searchParams.get("status")` | `req.query.status` |\n| `readJson(req)` with its limit | `express.json({ limit: "100kb" })`, and then `req.body` |\n| `writeHead` and then `end(JSON.stringify(…))` | `res.status(201).json(order)` |\n| `createServer(…)` | `app.listen(3000, "127.0.0.1")` |\n\n`req` and `res` are the two that you met yesterday, with additions. All that you learned is still true: the address, the `res.end` that must not be forgotten, and the closing.\n\n**And do you need a library?** Think of the decision paper of week 15: two routes in a tool for yourselves are not worth it. Twenty routes, a colleague who knows it, and explanations everywhere: yes.\n\n**And look at its number.** This is a server in front of the public, so security news concerns you. Run `npm audit` every week, and not once when you install. A real example: version 5.3.0 repaired a fault in which the limit of the body was silently ignored if it was written in a form that could not be understood.'),
      `import express from "express";

const orders = [{ id: 1001, name: "Reem", status: "paid" }, { id: 1002, name: "Fahad", status: "new" }];
const app = express();
app.use(express.json({ limit: "100kb" }));                               // gives us req.body

app.get("/orders", (req, res) => {
  res.json(orders.filter(order => !req.query.status || order.status === req.query.status));
});
app.get("/orders/:id", (req, res) => {
  const order = orders.find(one => one.id === Number(req.params.id));
  if (!order) return res.status(404).json({ error: \`no order \${req.params.id}\` });
  res.json(order);
});
app.post("/orders", (req, res) => {
  const order = { id: 1001 + orders.length, name: req.body.name, status: "new" };
  orders.push(order);
  res.status(201).location(\`/orders/\${order.id}\`).json(order);           // location: where the new one is
});

const server = app.listen(0, "127.0.0.1", async () => {
  const base = \`http://127.0.0.1:\${server.address().port}\`;
  console.log(await (await fetch(\`\${base}/orders?status=paid\`)).text());
  const made = await fetch(\`\${base}/orders\`, { method: "POST", headers: { "content-type": "application/json" }, body: '{"name":"Huda"}' });
  console.log(made.status, made.headers.get("location"), await made.text());
  console.log((await fetch(\`\${base}/orders/9999\`)).status);
  server.close();
});
// [{"id":1001,"name":"Reem","status":"paid"}]
// 201 /orders/1003 {"id":1003,"name":"Huda","status":"new"}
// 404`,
      B('نسخت مثالاً من مقال قديم: ‏`app.get("*", …)`. في Express 5 يتوقف البرنامج عند البدء: ‏`Missing parameter name`. اسم للنجمة: ‏`/files/*path`.', 'You copied an example from an old article: `app.get("*", …)`. In Express 5 the program stops at the start with `Missing parameter name`. The star needs a name: `/files/*path`.'), { show: 1, lang: 'js' }),
    L(B('سلسلة من الدوال: middleware', 'A chain of functions: middleware'),
      B('كل الطلبات تحتاج إلى سطر في السجل. وبعضها يحتاج إلى مفتاح. لا تكتب هذا في كل طريق. اكتب دالة **تقف في الطريق**:\n\n```js\nfunction log(req, res, next) {\n  const began = Date.now();\n  res.on("finish", () => console.error(req.method, req.originalUrl, res.statusCode, Date.now() - began));\n  next();\n}\napp.use(log);\n```\n\nلكل دالة ثلاثة خيارات فقط:\n\n1. **تجيب** وينتهي الطلب: ‏`res.status(401).json(…)`.\n2. **تمرر** إلى التالية: ‏`next()`.\n3. **تبلّغ عن خطأ:** ‏`throw`، أو `next(error)`.\n\n**من ينسى الثلاثة يعلّق الطلب.** جرّبناه: لا خطأ، ولا جواب، والمتصفح يدور.\n\n**والترتيب هو البرنامج.** تعمل الدوال كما كُتبت من أعلى إلى أسفل:\n\n```js\napp.post("/before", handler);      // req.body: undefined\napp.use(express.json());\napp.post("/after", handler);       // req.body: { a: 1 }\n```\n\nولهذا أيضاً: من يريد `/orders/today` يكتبه **قبل** `/orders/:id`. وإلا صار `today` رقم طلب.\n\n**ولطريق واحد** ضع الدالة في الوسط: ‏`app.delete("/orders/:id", requireKey, handler)`. أو لمسار كامل: ‏`app.use("/admin", requireKey)`.\n\n**وكيف تعمل من الداخل؟** قائمة ورقم. في المثال Express صغيرة من اثني عشر سطراً. من كتبها مرة لا يخاف من أي خطأ فيها.',
        'Every request needs a line in the log. And some need a key. Do not write that into each route. Write a function that **stands in the way**:\n\n```js\nfunction log(req, res, next) {\n  const began = Date.now();\n  res.on("finish", () => console.error(req.method, req.originalUrl, res.statusCode, Date.now() - began));\n  next();\n}\napp.use(log);\n```\n\nEach function has only three choices:\n\n1. **It answers,** and the request ends: `res.status(401).json(…)`.\n2. **It passes on** to the next one: `next()`.\n3. **It reports an error:** `throw`, or `next(error)`.\n\n**Whoever forgets all three leaves the request hanging.** We tried it: no error, no answer, and the browser keeps turning.\n\n**And the order is the program.** The functions run as they are written, from top to bottom:\n\n```js\napp.post("/before", handler);      // req.body: undefined\napp.use(express.json());\napp.post("/after", handler);       // req.body: { a: 1 }\n```\n\nFor the same reason, whoever wants `/orders/today` writes it **before** `/orders/:id`. Otherwise `today` becomes the number of an order.\n\n**And for one route** put the function in the middle: `app.delete("/orders/:id", requireKey, handler)`. Or for a whole path: `app.use("/admin", requireKey)`.\n\n**And how does it work inside?** It is a list and a number. The example has a small Express of twelve lines. Whoever has written it once is not afraid of any error in it.'),
      `function run(chain, req, res) {                                           // what Express does, made small
  let at = 0;
  const next = error => {
    const step = chain[at];
    at += 1;
    if (!step) return res.end(error ? 500 : 404, error ? "nobody took care of the error" : "nobody answered");
    if (Boolean(error) !== (step.length === 4)) return next(error);       // functions with four parameters are for errors
    try { error ? step(error, req, res, next) : step(req, res, next); }
    catch (fresh) { next(fresh); }
  };
  next();
}
const log = (req, res, next) => { console.log("  log     ", req.path); next(); };
const key = (req, res, next) => { if (req.key !== "1234") return res.end(401, "no key"); next(); };
const work = (req, res) => { if (req.path === "/bad") throw new Error("boom"); res.end(200, "done"); };
const caught = (error, req, res, next) => res.end(500, \`caught: \${error.message}\`);

for (const req of [{ path: "/good", key: "1234" }, { path: "/good" }, { path: "/bad", key: "1234" }]) {
  run([log, key, work, caught], req, { end: (status, text) => console.log("  answer  ", status, text) });
}`,
      B('وضعت `app.use(requireKey)` تحت الطرق لا فوقها. كل شيء يعمل، والاختبار أخضر. ولا يُسأل أحد عن مفتاح.', 'You put `app.use(requireKey)` below the routes and not above them. Everything works, and the tests are green. And nobody is ever asked for a key.'), { run: 'js' }),
    L(B('كل ما يأتي نص، أو أغرب', 'All that comes in is text, or stranger'),
      B('هذه الأسئلة وصلت إلى خادم Express، وهذا ما كان في `req.query`:\n\n| العنوان | ‏`req.query` | النوع |\n| --- | --- | --- |\n| ‏`?page=2` | ‏`{ page: "2" }` | نص |\n| ‏`?page=2&page=3` | ‏`{ page: ["2", "3"] }` | **قائمة** |\n| ‏`?page=` | ‏`{ page: "" }` | نص فارغ |\n| لا شيء | ‏`{}` | ‏`undefined` |\n\nفكم خطأ في هذا السطر؟\n\n```js\nconst list = orders.slice(req.query.page * 20, (req.query.page + 1) * 20);\n```\n\n‏`"2" + 1` هي `"21"`. تطلب صفحة واحدة، فتأخذ كل ما بقي حتى الطلب 420. ولا خطأ.\n\n**القاعدة: حوّل عند الباب، واعمل بعد ذلك بقيم نظيفة.**\n\n```js\nfunction wholeNumber(value, { min, max, fallback }) {\n  if (value === undefined) return fallback;\n  const number = Number(value);\n  if (typeof value !== "string" || value.trim() === "" || !Number.isInteger(number) || number < min || number > max)\n    throw httpError(400, `I need a whole number from ${min} to ${max}`);\n  return number;\n}\n```\n\n**والحد الأعلى ليس ترفاً:** ‏`?size=1000000` سؤال واحد يقرأ القاعدة كلها.\n\n**وكذلك `req.params.id`** نص دائماً. والمقارنة `order.id === req.params.id` لا تصح أبداً مع رقم.\n\n**و`req.body` أغرب:** قد يكون `undefined` (بلا جسم، أو بنوع آخر)، أو قائمة. لا تكتب `req.body.name` قبل أن تعرف أنه كائن. موضوع الغد كله.\n\n**لاحظ أيضاً:** ‏`/Orders/` و`/orders` طريق واحد عند Express، ما لم تطلب غير ذلك.',
        'These questions came to an Express server, and this is what was in `req.query`:\n\n| The address | `req.query` | The type |\n| --- | --- | --- |\n| `?page=2` | `{ page: "2" }` | text |\n| `?page=2&page=3` | `{ page: ["2", "3"] }` | **a list** |\n| `?page=` | `{ page: "" }` | an empty text |\n| nothing | `{}` | `undefined` |\n\nSo how many mistakes are in this line?\n\n```js\nconst list = orders.slice(req.query.page * 20, (req.query.page + 1) * 20);\n```\n\n`"2" + 1` is `"21"`. You ask for one page, and get everything that is left up to order 420. And there is no error.\n\n**The rule: convert at the door, and after that work with clean values.**\n\n```js\nfunction wholeNumber(value, { min, max, fallback }) {\n  if (value === undefined) return fallback;\n  const number = Number(value);\n  if (typeof value !== "string" || value.trim() === "" || !Number.isInteger(number) || number < min || number > max)\n    throw httpError(400, `I need a whole number from ${min} to ${max}`);\n  return number;\n}\n```\n\n**And the upper limit is no luxury:** `?size=1000000` is one question that reads the whole database.\n\n**In the same way `req.params.id`** is always text. And the comparison `order.id === req.params.id` is never true with a number.\n\n**And `req.body` is stranger still:** it may be `undefined` (no body, or another type), or a list. Do not write `req.body.name` before you know that it is an object. That is the whole subject of tomorrow.\n\n**Notice this too:** `/Orders/` and `/orders` are one route for Express, unless you ask for something else.'),
      `const httpError = (status, message) => Object.assign(new Error(message), { status });

function wholeNumber(value, name, { min, max, fallback }) {
  if (value === undefined) return fallback;
  const number = Number(value);
  if (typeof value !== "string" || value.trim() === "" || !Number.isInteger(number) || number < min || number > max) throw httpError(400, \`\${name}: I need a whole number from \${min} to \${max}\`);
  return number;
}
const orders = Array.from({ length: 95 }, (_, i) => 1001 + i);

const careless = ({ page }) => orders.slice(page * 20, (page + 1) * 20);   // counts pages from 0
function page(query) {
  const at = wholeNumber(query.page, "page", { min: 1, max: 10_000, fallback: 1 }), size = wholeNumber(query.size, "size", { min: 1, max: 100, fallback: 20 });
  return { page: at, of: Math.ceil(orders.length / size), orders: orders.slice((at - 1) * size, at * size) };
}
console.log("careless, one page:", careless({ page: 2 }).length, 'orders with 2, and', careless({ page: "2" }).length, 'with "2"');
for (const query of [{}, { page: "5" }, { page: ["2", "3"] }, { page: "" }, { page: "1.5" }, { size: "1000000" }]) {
  try { const got = page(query); console.log(JSON.stringify(query), "->", \`page \${got.page} of \${got.of}:\`, got.orders.length, "orders, from", got.orders[0]); }
  catch (error) { console.log(JSON.stringify(query), "->", error.status, error.message); }
}`,
      B('‏`req.query.name.toLowerCase()` تعمل منذ سنة. ثم كتب أحدهم `?name=a&name=b`. القائمة ليس لها `toLowerCase`، وجاء 500 بدلاً من 400.', '`req.query.name.toLowerCase()` has worked for a year. Then somebody typed `?name=a&name=b`. A list has no `toLowerCase`, and a 500 came where a 400 belongs.'), { run: 'js' }),
    L(B('مكان واحد لكل خطأ', 'One place for every error'),
      B('أمس كتبت شبكة الأمان بيدك. في Express هي دالة **بأربعة معاملات**، في **آخر** الملف:\n\n```js\napp.use((req, res) => res.status(404).json({ error: `there is no ${req.path}` }));\n\napp.use((error, req, res, next) => {\n  if (res.headersSent) return next(error);\n  …\n});\n```\n\n**جرّبنا كل طريقة لكتابتها خطأً:**\n\n| ما كتبناه | ما حدث |\n| --- | --- |\n| ثلاثة معاملات: ‏`(error, req, res)` | ليست لها. تعمل كدالة عادية، وتخطئ في كل طلب |\n| في أول الملف | لا تُستدعى أبداً |\n| لا شيء | ‏Express تجيب بصفحة HTML **فيها المكدس كله**، ومسارات جهازك |\n\nوالأخيرة حال كل مثال في الإنترنت. مع `NODE_ENV=production` تختفي التفاصيل. لكن من يتذكر المتغير في كل مرة؟ اكتب الدالة.\n\n**وفي Express 5 دالة `async` ترمي خطأ، فيصل إليها وحده.** في النسخة 4 كان الطلب يتعلق. لذلك ترى في الكود القديم `try/catch` مع `next(error)` في كل طريق، أو حزمة اسمها `express-async-errors`. لم تعد تحتاج إلى هذا.\n\n**إلا في مكان واحد:** ما يرمي **داخل** `setTimeout` أو مستمع لا يعرفه أحد، ويُسقط البرنامج.\n\n**وأخطاء Express نفسها تمر من هنا:** ‏JSON تالف يأتي ومعه `status` قيمته 400، وجسم كبير ومعه 413. فشكل أخطائك واحد حتى في ما لم تكتبه أنت. والرسالة؟ ‏`Unexpected token } in JSON`. قل أنت شيئاً أوضح.',
        'Yesterday you wrote the safety net by hand. In Express it is a function **with four parameters**, at the **end** of the file:\n\n```js\napp.use((req, res) => res.status(404).json({ error: `there is no ${req.path}` }));\n\napp.use((error, req, res, next) => {\n  if (res.headersSent) return next(error);\n  …\n});\n```\n\n**We tried every way to write it wrongly:**\n\n| What we wrote | What happened |\n| --- | --- |\n| three parameters: `(error, req, res)` | it is not for errors. It runs as a normal function, and fails for each request |\n| at the top of the file | it is never called |\n| nothing | Express answers with an HTML page **with the whole stack**, and the paths of your computer |\n\nThe last is the state of every example on the internet. With `NODE_ENV=production` the details vanish. But who remembers that variable each time? Write the function.\n\n**And in Express 5 an `async` function throws, and the error gets there by itself.** In version 4 the request was left hanging. That is why old code has a `try/catch` with a `next(error)` in each route, or a package called `express-async-errors`. You no longer need that.\n\n**With one exception:** what throws **inside** a `setTimeout` or a listener is known to nobody, and brings the program down.\n\n**And the errors of Express itself pass through here:** broken JSON comes with a `status` of 400, and a large body with 413. So your errors have one shape even where you did not write them. And the message? `Unexpected token } in JSON`. Say something clearer yourself.'),
      `import express from "express";

const httpError = (status, message) => Object.assign(new Error(message), { status });
const app = express();
app.disable("x-powered-by");                                             // no need to tell what we use
app.use(express.json({ limit: "1kb" }));

app.get("/orders/:id", async req => { throw httpError(404, \`no order \${req.params.id}\`); });
app.get("/report", async () => { throw new TypeError("cannot read 'price' of undefined"); });
app.post("/orders", (req, res) => res.status(201).json(req.body));

app.use((req, res) => res.status(404).json({ error: \`there is no \${req.path}\` }));       // nobody answered
app.use((error, req, res, next) => {                                     // four parameters, and the last of all
  if (res.headersSent) return next(error);
  const words = { "entity.parse.failed": "this is not JSON", "entity.too.large": "the body is too large" };
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.log("  in our log:", error.message);
  res.status(status).json({ error: status === 500 ? "something went wrong" : words[error.type] ?? error.message });
});

const server = app.listen(0, "127.0.0.1", async () => {
  const ask = async (path, options) => { const reply = await fetch(\`http://127.0.0.1:\${server.address().port}\${path}\`, options); console.log(reply.status, await reply.text()); };
  const post = body => ({ method: "POST", headers: { "content-type": "application/json" }, body });
  await ask("/orders/9999");
  await ask("/report");
  await ask("/tea");
  await ask("/orders", post("{broken"));
  await ask("/orders", post(JSON.stringify("x".repeat(2000))));
  server.close();
});
// 404 {"error":"no order 9999"}
//   in our log: cannot read 'price' of undefined
// 500 {"error":"something went wrong"}
// 404 {"error":"there is no /tea"}
// 400 {"error":"this is not JSON"}
// 413 {"error":"the body is too large"}`,
      B('محررك يقول إن `next` غير مستعملة في دالة الأخطاء، فحذفتها. صار لها ثلاثة معاملات، ولم تعد دالة أخطاء.', 'Your editor says that `next` is not used in the error function, so you deleted it. Now it has three parameters, and is no error function any more.'), { show: 1, lang: 'js' }),
    L(B('تطبيق بلا باب: كي تختبره', 'An app without a door, so that you can test it'),
      B('ملف واحد فيه ثلاثون طريقاً، وفي آخره `app.listen(3000)`. من يستورده في اختبار يفتح المنفذ. والبيانات الحقيقية تأتي معه.\n\n**قسّم إلى ثلاثة:**\n\n```text\nshop/\n  main.mjs            reads the settings, opens the door, listens for Ctrl+C\n  app.mjs             createApp({ orders, log })     makes the app, and opens nothing\n  routes/orders.mjs   ordersRouter({ orders })       the routes of one subject\n```\n\n**‏`Router` تطبيق صغير** لموضوع واحد. تكتب فيه `/` و`/:id`، ومن يركّبه يقرر أين:\n\n```js\napp.use("/orders", ordersRouter({ orders }));\n```\n\n**والبيانات تدخل من الباب** معاملاً، ولا تُستورد. في الحياة هي قاعدة بيانات، وفي الاختبار `Map`. قلنا هذا في الأسبوع 15 عن الساعة.\n\n**فيصير الاختبار سهلاً:** تطبيق جديد لكل اختبار، وباب `0`، و`fetch` حقيقي، وإغلاق. لا شيء مزيف بينك وبين الحقيقة: الترويسات، والترتيب، والأخطاء، كلها تُختبر.\n\n**ومن أين يأتي المنفذ؟** من البيئة: ‏`process.env.PORT ?? 3000`. الخدمات التي ستضع عليها برنامجك تختار الرقم هي.\n\n**والملفات الثابتة** (`index.html`، وصور): ‏`app.use(express.static("public"))`. تحسب الأنواع، وتمنع الخروج من المجلد، ولا تعطي ملفاً يبدأ بنقطة مثل `.env`. جرّبنا الثلاثة. لكن لا تضع فيه مجلد المشروع كله أبداً: ‏`package.json` ليس سراً يبدأ بنقطة.',
        'One file with thirty routes, and `app.listen(3000)` at its end. Whoever imports it in a test opens the port. And the real data comes along.\n\n**Split it into three:**\n\n```text\nshop/\n  main.mjs            reads the settings, opens the door, listens for Ctrl+C\n  app.mjs             createApp({ orders, log })     makes the app, and opens nothing\n  routes/orders.mjs   ordersRouter({ orders })       the routes of one subject\n```\n\n**A `Router` is a small app** for one subject. In it you write `/` and `/:id`, and whoever mounts it decides where:\n\n```js\napp.use("/orders", ordersRouter({ orders }));\n```\n\n**And the data comes in through the door** as a parameter, and is not imported. In life it is a database, and in a test a `Map`. We said that in week 15 about the clock.\n\n**So testing gets easy:** a new app for each test, the door `0`, a real `fetch`, and closing. Nothing false stands between you and the truth: headers, order and errors are all tested.\n\n**And where does the port come from?** From the environment: `process.env.PORT ?? 3000`. The services on which you will put your program choose the number themselves.\n\n**And for fixed files** (`index.html`, pictures): `app.use(express.static("public"))`. It works out the types, stops anybody from leaving the folder, and does not give out a file that begins with a dot, such as `.env`. We tried all three. But never put the whole folder of your project there: `package.json` is no secret that begins with a dot.'),
      `import express from "express";

// --- routes/orders.mjs
function ordersRouter({ orders }) {
  const router = express.Router();
  router.get("/", (req, res) => res.json([...orders.values()]));
  router.get("/:id", (req, res) => orders.has(req.params.id) ? res.json(orders.get(req.params.id)) : res.status(404).json({ error: "no such order" }));
  router.delete("/:id", (req, res) => { orders.delete(req.params.id); res.status(204).end(); });
  return router;
}
// --- app.mjs
function createApp({ orders }) {
  const app = express();
  app.use("/orders", ordersRouter({ orders }));
  app.get("/health", (req, res) => res.json({ ok: true }));
  return app;
}
// --- a test: a fresh app, a free door, and real questions
async function withApp(use) {
  const server = createApp({ orders: new Map([["1001", { id: "1001", name: "Reem" }]]) }).listen(0, "127.0.0.1");
  await new Promise(ready => server.once("listening", ready));
  try { await use((path, options) => fetch(\`http://127.0.0.1:\${server.address().port}\${path}\`, options)); }
  finally { server.close(); }
}
const check = (name, good) => console.log(good ? "✓" : "✗", name);

await withApp(async ask => check("an order is found", (await (await ask("/orders/1001")).json()).name === "Reem"));
await withApp(async ask => {
  check("delete answers 204", (await ask("/orders/1001", { method: "DELETE" })).status === 204);
  check("and it is gone", (await ask("/orders/1001")).status === 404);
});
await withApp(async ask => check("the next test starts fresh", (await ask("/orders/1001")).status === 200));
// ✓ an order is found
// ✓ delete answers 204
// ✓ and it is gone
// ✓ the next test starts fresh`,
      B('‏`app.use(express.static("."))` كي تظهر الصفحة بسرعة. وظهر معها `data/orders.json` لكل من كتب اسمه.', '`app.use(express.static("."))`, to see the page quickly. With it came `data/orders.json`, for everyone who typed its name.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('أنشئ مجلداً، وثبّت Express، وشغّل مثال الدرس الأول.', 'Make a folder, install Express, and run the example of lesson one.', 'ثلاثة أسطر كما في التعليق. وافتح `package-lock.json`: كم حزمة جاءت معها؟', 'Three lines, as in the comment. And open `package-lock.json`: how many packages came along?'),
    P('انقل `app.use(express.json())` إلى آخر الملف، وأرسل طلباً جديداً.', 'Move `app.use(express.json())` to the end of the file, and send a new order.', '‏`req.body` هي `undefined`، فيأتي 500 من سطر `req.body.name`.', '`req.body` is `undefined`, so a 500 comes from the line with `req.body.name`.'),
    P('اكتب middleware للسجل: الطريقة، والمسار، والرقم، والمدة. وأخرى تنسى `next`.', 'Write a middleware for the log with the method, path, number and time. And another that forgets `next`.', 'مع الثانية لا سطر في السجل: ‏`finish` لا تأتي، لأن الجواب لم ينته.', 'With the second there is no line in the log: `finish` never comes, because the answer has not ended.'),
    P('احذف دالة الأخطاء، وافتح في المتصفح طريقاً يرمي خطأ. ثم أعدها.', 'Take the error function away, and open a route that throws in the browser. Then put it back.', 'ترى مسارات جهازك في صفحة عامة. التقط صورة، وتذكرها عند كل مشروع جديد.', 'You see the paths of your computer on a public page. Take a picture, and remember it with each new project.'),
    P('اكتب `/orders/today` بعد `/orders/:id`، ثم قبله.', 'Write `/orders/today` after `/orders/:id`, and then before it.', 'في الأولى تصل إلى طريق الرقم، و`req.params.id` قيمتها `today`.', 'The first time you land in the route for a number, and `req.params.id` is `today`.'),
    P('قسّم خادم أمس إلى `main` و`app` و`routes/orders`، واكتب خمسة اختبارات بـ`node --test`.', 'Split the server of yesterday into `main`, `app` and `routes/orders`, and write five tests with `node --test`.', 'تعمل الاختبارات والخادم الحقيقي مفتوح على 3000 في نافذة أخرى.', 'The tests run while the real server is open on 3000 in another window.')
  ],
  drills: [
    D(B('اكتب `run(chain, req, res)`: دوال بثلاثة معاملات `(req, res, next)` للعادي، وبأربعة `(error, req, res, next)` للأخطاء. ‏`next()` إلى التالية العادية، و`next(error)` أو `throw` إلى التالية التي للأخطاء. وإن انتهت السلسلة: ‏`res.end(404)`، أو `res.end(500)` إن كان معنا خطأ.', 'Write `run(chain, req, res)`: functions with three parameters `(req, res, next)` are for the normal case, and those with four `(error, req, res, next)` for errors. `next()` goes to the next normal one, and `next(error)` or a `throw` to the next one for errors. If the chain ends: `res.end(404)`, or `res.end(500)` if we have an error.'),
      `function run(chain, req, res) {
  for (const step of chain) step(req, res, () => {});
}`,
      { test: `const go = (...chain) => { const seen = []; run(chain.map(make => make(seen)), {}, { end: status => seen.push(status) }); return seen; };
const pass = name => seen => (req, res, next) => { seen.push(name); next(); };
const answer = seen => (req, res, next) => { seen.push("answer"); };
const bad = seen => (req, res, next) => { throw new Error("x"); };
const tell = seen => (req, res, next) => next(new Error("y"));
const caught = seen => (error, req, res, next) => { seen.push(\`caught \${error.message}\`); };
const again = seen => (error, req, res, next) => { seen.push("again"); next(error); };
expect(go(pass("a"), pass("b"), answer, pass("c")), ["a", "b", "answer"], "one after another, until one answers");
expect(go(pass("a")), ["a", 404], "nobody answered");
expect(go(bad, pass("a"), caught, pass("b")), ["caught x"], "a throw jumps to the one for errors");
expect(go(pass("a"), caught, tell, again), ["a", "again", 500], "next(error), and nobody takes care of it");` },
      [B('دالة `next` داخلية، ورقم يزيد.', 'A `next` function inside, and a number that grows.'), B('‏`step.length` تقول كم معاملاً للدالة.', '`step.length` says how many parameters a function has.'), B('دالة لا تناسب: ‏`return next(error)`.', 'A function that does not fit: `return next(error)`.')],
      `function run(chain, req, res) {
  let at = 0;
  const next = error => {
    const step = chain[at];
    at += 1;
    if (!step) return res.end(error ? 500 : 404);
    if (Boolean(error) !== (step.length === 4)) return next(error);
    try { error ? step(error, req, res, next) : step(req, res, next); }
    catch (fresh) { next(fresh); }
  };
  next();
}`),
    D(B('اكتب `readQuery(query)`: أعد `{ page, size, status }` نظيفة. ‏`page` رقم صحيح من 1، وبدونه 1. ‏`size` من 1 إلى 100، وبدونه 20. ‏`status` واحد من `new` و`paid` و`sent`، وبدونه `null`. كل شيء آخر (قائمة، ونص فارغ، و`1.5`) خطأ له `status` قيمته 400، واسم الحقل في رسالته.', 'Write `readQuery(query)`: return a clean `{ page, size, status }`. `page` is a whole number from 1, and 1 without it. `size` is from 1 to 100, and 20 without it. `status` is one of `new`, `paid` and `sent`, and `null` without it. Everything else (a list, an empty text, `1.5`) is an error with a `status` of 400 and the name of the field in its message.'),
      `function readQuery(query) {
  return { page: Number(query.page ?? 1), size: Number(query.size ?? 20), status: query.status ?? null };
}`,
      { test: `expect(readQuery({}), { page: 1, size: 20, status: null }, "nothing given");
expect(readQuery({ page: "3", size: "100", status: "paid" }), { page: 3, size: 100, status: "paid" }, "all three given");
const fail = query => { try { return readQuery(query); } catch (error) { return [error.status, error.message]; } };
for (const [query, name] of [[{ page: "0" }, "page"], [{ page: "1.5" }, "page"], [{ page: "" }, "page"], [{ page: ["2", "3"] }, "page"], [{ page: ["2"] }, "page"], [{ size: "101" }, "size"], [{ size: "x" }, "size"], [{ status: "gone" }, "status"], [{ status: ["paid"] }, "status"], [{ status: "" }, "status"]]) {
  const got = fail(query);
  assert(Array.isArray(got) && got[0] === 400 && got[1].includes(name), \`\${JSON.stringify(query)} should be a 400 that names \${name}\`);
}` },
      [B('دالة واحدة لـ`page` و`size`، بحدين وقيمة معتادة.', 'One function for both `page` and `size`, with two limits and a usual value.'), B('‏`["2"]` تتحول بـ`Number` إلى 2. اسأل عن `typeof` أولاً.', '`Number` turns `["2"]` into 2. Ask for the `typeof` first.')],
      `function readQuery(query) {
  const fail = (name, what) => { throw Object.assign(new Error(\`\${name}: \${what}\`), { status: 400 }); };
  const whole = (name, min, max, usual) => {
    const value = query[name], number = Number(value);
    if (value === undefined) return usual;
    if (typeof value !== "string" || value.trim() === "" || !Number.isInteger(number) || number < min || number > max) fail(name, \`a whole number from \${min} to \${max}\`);
    return number;
  };
  const status = query.status ?? null;
  if (status !== null && !["new", "paid", "sent"].includes(status)) fail("status", "new, paid or sent");
  return { page: whole("page", 1, 1e6, 1), size: whole("size", 1, 100, 20), status };
}`),
    D(B('اكتب `requireKey(keys)`: تعيد middleware. الترويسة `x-api-key` في `req.headers`، و`keys` مثل `{ "k-1": { name: "n8n", can: ["GET"] } }`. بلا مفتاح أو بمفتاح غير معروف: ‏401. والمفتاح معروف والطريقة ليست في `can`: ‏403. والباقي: ‏`req.client` اسم صاحب المفتاح، ثم `next()` مرة واحدة. الجواب دائماً `{ error }`، ولا يُذكر فيه المفتاح.', 'Write `requireKey(keys)`: it returns a middleware. The header `x-api-key` is in `req.headers`, and `keys` is like `{ "k-1": { name: "n8n", can: ["GET"] } }`. Without a key, or with one that is not known: 401. A known key and a method that is not in `can`: 403. Otherwise: `req.client` is the name of the owner, and then `next()` once. The answer is always `{ error }`, and never has the key in it.'),
      `function requireKey(keys) {
  return (req, res, next) => {
    req.client = keys[req.headers["x-api-key"]].name;
    next();
  };
}`,
      { test: `const keys = { "k-1": { name: "n8n", can: ["GET"] }, "k-2": { name: "till", can: ["GET", "POST"] } };
function go(method, key) {
  const req = { method, headers: key === undefined ? {} : { "x-api-key": key } }, seen = [];
  const res = { status(code) { seen.push(code); return res; }, json(body) { seen.push(body); return res; } };
  requireKey(keys)(req, res, () => seen.push(\`next for \${req.client}\`));
  return seen;
}
expect([go("GET", "k-1"), go("POST", "k-2")], [["next for n8n"], ["next for till"]], "a key that may");
for (const key of [undefined, "", "k-9", "constructor"]) { const got = go("GET", key); assert(got.length === 2 && got[0] === 401 && typeof got[1]?.error === "string", \`the key \${key} should give a 401 with { error }, and no next\`); }
const not = go("POST", "k-1");
assert(not.length === 2 && not[0] === 403 && typeof not[1]?.error === "string", "a known key that may not: 403, and no next");
assert(!JSON.stringify([go("GET", "k-9"), not]).includes("k-"), "the key should not be in the answer");` },
      [B('‏`Object.hasOwn(keys, key)`، لأن `constructor` موجودة في كل كائن.', '`Object.hasOwn(keys, key)`, because every object has a `constructor`.'), B('‏`return res.status(401).json(…)` كي لا تصل إلى `next`.', '`return res.status(401).json(…)`, so that you do not get to `next`.')],
      `function requireKey(keys) {
  return (req, res, next) => {
    const key = req.headers["x-api-key"];
    if (!key || !Object.hasOwn(keys, key)) return res.status(401).json({ error: "a valid x-api-key is needed" });
    const owner = keys[key];
    if (!owner.can.includes(req.method)) return res.status(403).json({ error: \`this key may not \${req.method}\` });
    req.client = owner.name;
    next();
  };
}`),
    D(B('اكتب `listRoutes(app)`: التطبيق قائمة. عنصر طريق: ‏`["GET", "/orders"]`. وعنصر راوتر: ‏`["/orders", [ … ]]`، وداخله مثل ذلك. أعد قائمة نصوص مثل `GET /orders/:id`، بترتيب الكتابة. ‏`/` داخل راوتر هو مسار الراوتر نفسه. وطريق كُتب مرتين يُذكر مرة واحدة: الثاني لا يصل إليه أحد.', 'Write `listRoutes(app)`: an app is a list. A route is `["GET", "/orders"]`. A router is `["/orders", [ … ]]`, with the same things inside. Return a list of texts such as `GET /orders/:id`, in the order in which they are written. A `/` inside a router is the path of the router itself. And a route that is written twice is listed once: nobody gets to the second.'),
      `function listRoutes(app) {
  return app.map(([method, path]) => \`\${method} \${path}\`);
}`,
      { test: `expect(listRoutes([["GET", "/health"], ["GET", "/"]]), ["GET /health", "GET /"], "plain routes");
expect(listRoutes([["/orders", [["GET", "/"], ["GET", "/:id"], ["POST", "/"]]], ["GET", "/health"]]), ["GET /orders", "GET /orders/:id", "POST /orders", "GET /health"], "one router");
expect(listRoutes([["/api", [["/v1", [["GET", "/"], ["/orders", [["DELETE", "/:id"]]]]]]]]), ["GET /api/v1", "DELETE /api/v1/orders/:id"], "a router in a router");
expect(listRoutes([["GET", "/a"], ["/a", [["GET", "/"], ["POST", "/"]]]]), ["GET /a", "POST /a"], "written twice");
expect(listRoutes([]), [], "nothing");` },
      [B('دالة داخلية تأخذ القائمة والبداية، وتستدعي نفسها.', 'A function inside takes the list and the beginning, and calls itself.'), B('الراوتر هو ما ثانيه قائمة: ‏`Array.isArray`.', 'A router is what has a list in the second place: `Array.isArray`.'), B('‏`Set` تحذف المكرر وتحفظ الترتيب.', 'A `Set` drops what is there twice, and keeps the order.')],
      `function listRoutes(app) {
  const walk = (list, base) => list.flatMap(([first, second]) => {
    if (Array.isArray(second)) return walk(second, base + first);
    return [\`\${first} \${second === "/" ? base || "/" : base + second}\`];
  });
  return [...new Set(walk(app, ""))];
}`),
    D(B('اكتب `ordersHandlers(orders)`: ‏`orders` هي `Map` من نص الرقم إلى الطلب. أعد `{ list, one, add, remove }`، كل منها `(req, res)`. ‏`one`: الطلب، أو خطأ له `status` 404 يُرمى. ‏`add`: رقم جديد بعد الأكبر (أو 1001)، ويجيب 201 مع `location`، ويأخذ من `req.body` الاسم فقط. ‏`remove`: يجيب 204 بـ`end()`، ولو لم يكن موجوداً.', 'Write `ordersHandlers(orders)`: `orders` is a `Map` from the number as text to the order. Return `{ list, one, add, remove }`, each a `(req, res)`. `one`: the order, or an error with a `status` of 404 that is thrown. `add`: a new number after the largest (or 1001), an answer of 201 with a `location`, and only the name is taken from `req.body`. `remove`: it answers 204 with an `end()`, even if it was not there.'),
      `function ordersHandlers(orders) {
  return {
    list: (req, res) => res.json(orders),
    one: (req, res) => res.json(orders.get(req.params.id)),
    add: (req, res) => { orders.set(String(orders.size + 1001), req.body); res.status(201).json(req.body); },
    remove: (req, res) => { orders.delete(req.params.id); res.status(204).end(); }
  };
}`,
      { test: `const fake = () => { const seen = { status: 200 }; const res = { seen, status(code) { seen.status = code; return res; }, location(to) { seen.location = to; return res; }, json(body) { seen.body = body; return res; }, end() { seen.ended = true; return res; } }; return res; };
const orders = new Map([["1001", { id: 1001, name: "Reem", status: "paid" }], ["1007", { id: 1007, name: "Fahad", status: "new" }]]), h = ordersHandlers(orders);
const ask = (name, req) => { const res = fake(); h[name]({ params: {}, body: {}, ...req }, res); return res.seen; };
expect(ask("list").body?.map?.(o => o.id), [1001, 1007], "list gives a list");
expect(ask("one", { params: { id: "1007" } }).body?.name, "Fahad", "one");
let error; try { ask("one", { params: { id: "5" } }); } catch (e) { error = e; }
expect(error?.status, 404, "one that is not there is thrown");
expect(ask("add", { body: { name: "Huda", status: "paid", id: 1 } }), { status: 201, location: "/orders/1008", body: { id: 1008, name: "Huda", status: "new" } }, "add");
expect(orders.get("1008"), { id: 1008, name: "Huda", status: "new" }, "and it is kept");
expect([ask("remove", { params: { id: "1008" } }), ask("remove", { params: { id: "1008" } }), orders.has("1008")], [{ status: 204, ended: true }, { status: 204, ended: true }, false], "remove, two times");
orders.clear();
expect(ask("add", { body: { name: "Omar" } }).body.id, 1001, "the first of all");` },
      [B('‏`[...orders.values()]` قائمة، و`Map` في JSON تصير `{}`.', '`[...orders.values()]` is a list, and a `Map` in JSON becomes `{}`.'), B('‏`Math.max(1000, ...أرقام) + 1`.', '`Math.max(1000, ...numbers) + 1`.')],
      `function ordersHandlers(orders) {
  return {
    list: (req, res) => res.json([...orders.values()]),
    one: (req, res) => {
      const order = orders.get(req.params.id);
      if (!order) throw Object.assign(new Error(\`no order \${req.params.id}\`), { status: 404 });
      res.json(order);
    },
    add: (req, res) => {
      const id = Math.max(1000, ...[...orders.keys()].map(Number)) + 1, order = { id, name: req.body.name, status: "new" };
      orders.set(String(id), order);
      res.status(201).location(\`/orders/\${id}\`).json(order);
    },
    remove: (req, res) => { orders.delete(req.params.id); res.status(204).end(); }
  };
}`)
  ],
  code: [
    C(B('‏app.mjs: بداية كل خادم Express', 'app.mjs: the beginning of every Express server'), `// app.mjs      createApp makes the app and opens nothing, so that tests can use it. npm install express
import express from "express";

export const httpError = (status, message) => Object.assign(new Error(message), { status });
const WORDS = { "entity.parse.failed": "this is not JSON", "entity.too.large": "the body is too large" };

export function createApp({ orders, log = line => console.error(line) }) {
  const app = express();
  app.disable("x-powered-by");

  app.use((req, res, next) => {                                        // 1. the log: first, so that it sees everything
    const began = Date.now();
    req.id = Math.random().toString(36).slice(2, 8);
    res.on("close", () => log(\`\${req.id} \${req.method} \${req.originalUrl} \${res.writableFinished ? res.statusCode : "cut off"} \${Date.now() - began} ms\`));
    next();
  });
  app.use(express.json({ limit: "100kb" }));                           // 2. the body

  app.get("/health", (req, res) => res.json({ ok: true }));            // 3. the routes
  app.use("/orders", ordersRouter({ orders }));

  app.use((req, res) => res.status(404).json({ error: \`there is no \${req.method} \${req.path}\` }));      // 4. nobody answered
  app.use((error, req, res, next) => {                                 // 5. the errors: last, and with four parameters
    const known = error.status >= 400 && error.status < 500;
    if (!known) log(\`\${req.id} \${error.stack ?? error}\`);
    if (res.headersSent) return next(error);
    res.status(known ? error.status : 500).json(known ? { error: WORDS[error.type] ?? error.message } : { error: "something went wrong", request: req.id });
  });
  return app;
}

function ordersRouter({ orders }) {                                    // in a file of its own: routes/orders.mjs
  const router = express.Router();
  router.get("/", (req, res) => res.json([...orders.values()]));
  router.get("/:id", (req, res) => {
    const order = orders.get(req.params.id);
    if (!order) throw httpError(404, \`no order \${req.params.id}\`);
    res.json(order);
  });
  return router;
}

if (import.meta.main) {                                                // main.mjs: the only place that opens a door
  const server = createApp({ orders: new Map([["1001", { id: 1001, name: "Reem" }]]) }).listen(Number(process.env.PORT ?? 3000), "127.0.0.1", error => {
    if (error) { console.error(error.code === "EADDRINUSE" ? "the port is in use: is another copy running?" : error.message); process.exitCode = 1; return; }
    console.error(\`http://127.0.0.1:\${server.address().port}/orders\`);
  });
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('middleware', 'دالة تقف بين الطلب والجواب، فتجيب أو تمرر', 'a function between the request and the answer, which answers or passes on', 'The log is a middleware.'),
    W('route parameter', 'الجزء المتغيّر من المسار، مثل رقم الطلب', 'the part of the path that changes, such as the number of an order', 'The route parameter is `:id`.'),
    W('error handler', 'دالة بأربعة معاملات تجيب عن كل خطأ', 'a function with four parameters that answers for each error', 'The error handler comes last.'),
    W('router', 'تطبيق صغير لموضوع واحد، يُركّب على مسار', 'a small app for one subject, mounted on a path', 'The router for orders has five routes.'),
    W('mount', 'أن تضع راوتر على مسار', 'to put a router on a path', 'We mount the router on `/orders`.'),
    W('framework', 'مكتبة تعطي البرنامج هيكله وتستدعي كودك', 'a library that gives the program its shape, and calls your code', 'Express is a small framework.')
  ],
  read: [
    R('Express: Writing middleware', 'https://expressjs.com/en/guide/writing-middleware.html', '‏`next` وأنواعها، بأمثلة قصيرة.', 'About `next` and its kinds, with short examples.'),
    R('Express: Migrating to version 5', 'https://expressjs.com/en/guide/migrating-5.html', 'مفتاحك لقراءة كل مثال قديم.', 'Your key to each old example.')
  ],
  challenge: B('خذ خادم اليوم الأول كما هو، واكتب له عشرين اختباراً بـ`fetch`. ثم اكتب خادماً آخر بـExpress يمر من الاختبارات نفسها، بلا أن تغيّر حرفاً فيها. عدّ الأسطر في الاثنين، واكتب سطرين: ما الذي كسبته، وما الذي صرت تعتمد عليه؟',
        'Take the server of day one as it is, and write twenty tests for it with `fetch`. Then write another server with Express that passes the same tests, without changing a letter in them. Count the lines of both, and write two sentences: what did you gain, and what do you now depend on?'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst query = { page: "2" };\nconsole.log(query.page + 1);\n```', 'What is printed?\n\n```js\nconst query = { page: "2" };\nconsole.log(query.page + 1);\n```'), ['21'], B('القيمة نص، و`+` مع نص تلصق. حوّل عند الباب أولاً.', 'The value is text, and a `+` with text glues. Convert it at the door first.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst a = (req, res, next) => {};\nconst b = (error, req, res, next) => {};\nconsole.log(b.length - a.length);\n```', 'What is printed?\n\n```js\nconst a = (req, res, next) => {};\nconst b = (error, req, res, next) => {};\nconsole.log(b.length - a.length);\n```'), ['1'], B('بهذا العدد وحده تعرف Express دالة الأخطاء من غيرها.', 'By this count alone Express tells an error function from the others.'), {}),
    T(B('أي قيمة تكون في `req.body` حين يأتي الطلب بلا جسم، في Express 5؟', 'What is in `req.body` when a request comes without a body, in Express 5?'), ['undefined'], B('فالسطر `req.body.name` يرمي خطأ. افحص أولاً.', 'So the line `req.body.name` throws an error. Check first.'), {}),
    Q(B('middleware لا تجيب، ولا تستدعي `next`، ولا ترمي. ماذا يرى السائل؟', 'A middleware does not answer, call `next` or throw. What does the one who asked see?'), [
      B('لا شيء: ينتظر حتى يملّ', 'nothing: they wait until they give up'),
      B('‏404 بعد الدالة الأخيرة', 'a 404 after the last function'),
      B('‏500 مع المكدس كله', 'a 500 with the whole stack'),
      B('جواباً فارغاً برقم 204', 'an empty answer with a 204')
    ], B('الطلب معلق، ولا سطر في السجل أيضاً إن انتظرت `finish`.', 'The request hangs, and there is no line in the log either if you wait for `finish`.')),
    Q(B('‏`/orders/today` تعطي «no order today». أين الخطأ؟', '`/orders/today` gives “no order today”. Where is the mistake?'), [
      B('‏`/orders/:id` مكتوبة قبلها', '`/orders/:id` comes first'),
      B('‏`today` كلمة محجوزة', '`today` is a reserved word'),
      B('تنقصها `express.json`', '`express.json` is missing'),
      B('يلزمها `mergeParams`', 'it needs `mergeParams`')
    ], B('أول طريق يناسب هو الذي يعمل، و`:id` تقبل أي كلمة.', 'The first route that fits is the one that runs, and `:id` takes any word.')),
    Q(B('أين تضع دالة الأخطاء؟', 'Where do you put the error function?'), [
      B('بعد كل الطرق و404', 'after all routes and the 404'),
      B('قبل `express.json`', 'before `express.json`'),
      B('في أول سطر من الملف', 'on the first line of the file'),
      B('داخل كل راوتر وحده', 'in each router by itself')
    ], B('الخطأ يذهب إلى الأمام فقط. ما كُتب قبله لا يراه.', 'An error only goes forward. What is written before it never sees it.')),
    Q(B('كود قديم يلف كل طريق بـ`try/catch` و`next(error)`. لماذا؟', 'Old code wraps each route in a `try/catch` with `next(error)`. Why?'), [
      B('‏Express 4 لا تنتظر `async`', 'Express 4 does not wait for `async`'),
      B('‏`throw` ممنوعة في Express', '`throw` is forbidden in Express'),
      B('كي يُكتب السجل مرتين', 'so that the log is written twice'),
      B('لأن `next` أسرع من `throw`', 'because `next` is faster than `throw`')
    ], B('في النسخة 5 يصل الخطأ وحده. والكود القديم يبقى سليماً.', 'In version 5 the error gets there by itself. The old code still works.')),
    Q(B('لماذا لا تُكتب `app.listen` في الملف الذي يصنع التطبيق؟', 'Why is `app.listen` not in the file that makes the app?'), [
      B('كي يستورده الاختبار بلا باب', 'so that a test can import it without a door'),
      B('لأنها تعمل مرة واحدة فقط', 'because it works only once'),
      B('كي يصير الخادم أسرع', 'so that the server gets faster'),
      B('لأن `Router` لا تقبلها', 'because a `Router` does not take it')
    ], B('كل اختبار يصنع تطبيقه ببياناته، ويفتح باباً فارغاً، ويغلقه.', 'Each test makes its own app with its own data, opens a free door, and closes it.')),
    O(B('رتّب ملف `app.mjs` من أعلى إلى أسفل.', 'Put `app.mjs` in order from top to bottom.'), [
      B('السجل', 'the log'),
      B('قراءة الجسم', 'reading the body'),
      B('فحص المفتاح', 'checking the key'),
      B('الطرق', 'the routes'),
      B('‏404 لما لم يجب عنه أحد', 'the 404 for what nobody answered'),
      B('دالة الأخطاء', 'the error function')
    ], B('السجل أولاً كي يرى حتى ما رُفض، والأخطاء آخراً كي ترى الكل.', 'The log is first, to see even what was refused, and the errors are last, to see everything.'))
  ]
};
