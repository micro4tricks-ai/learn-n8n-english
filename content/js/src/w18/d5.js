// JavaScript week 18, day 5 — a server in front of people: who stands before it (502 and 504), the real address and too many requests, pages of other sites and safe headers, is it well, and how it stops without losing anybody.
// Measured 2027-01-02: Node 24 behind Caddy 2.10 in Docker on this computer (no app: 502 at once; 8 s of work with a limit of 3 s: 504 after 3.0 s; a dropped connection: 502; a forged X-Forwarded-For was replaced), with Express 5.1.0, cors 2.8.6, helmet 8.1.0 and express-rate-limit 7.5.0.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خادم أمام الناس', 'A server in front of people'),
  goal: B('تضع خادمك خلف وسيط، وتعرف من قال 502 ومن قال 504، وتحدّ من الطلبات بالعنوان الصحيح، ويقف خادمك عند التحديث بلا أن يفقد أحداً.',
        'You put your server behind a proxy, know who said 502 and who said 504, limit requests by the right address, and your server stops for an update without losing anybody.'),
  learn: [
    L(B('بواب أمام خادمك', 'A doorkeeper before your server'),
      B('خادمك يعمل على `127.0.0.1:3000`. والزائر يكتب `https://shop.example`. من يصل بينهما؟ برنامج اسمه **وسيط عكسي** (reverse proxy)، مثل Caddy أو nginx:\n\n```text\nvisitor ──https, port 443──▶ Caddy ──http, port 3000──▶ your server\n```\n\n**ماذا يفعل عنك؟** القفل (HTTPS) وتجديد شهادته، والملفات الثابتة، والضغط، وعدة برامج على عنوان واحد. هذا ملف Caddy كامل:\n\n```text\nshop.example {\n	reverse_proxy 127.0.0.1:3000\n}\n```\n\nثلاثة أسطر، ويطلب الشهادة ويجددها وحده حين يشير الاسم إلى الخادم.\n\n**ولماذا لا نفتح Node للناس مباشرة؟** ممكن، لكنك تكتب عندها بنفسك ما يتقنه هذا البرنامج منذ سنوات. وبرنامجك يعاد تشغيله كل تحديث، والبواب يبقى.\n\n**وثلاثة أشياء تتغيّر عندك:**\n\n1. **كل الطلبات تأتي من عنوان واحد:** عنوان البواب. والعنوان الحقيقي في ترويسة `X-Forwarded-For`.\n2. **الطلب يصلك بلا قفل،** و`X-Forwarded-Proto: https` تخبرك أن الزائر جاء به.\n3. **الترويسة يكتبها أي أحد.** Caddy يمحو ما أرسله الزائر ويكتب الحقيقة. لكن من يصل إلى منفذك **مباشرة** يكتب ما يشاء. ولهذا `127.0.0.1` في اليوم الأول: لا طريق إلا من الباب.\n\nالمثال بواب صغير بـNode، كي ترى ما بداخله. لا تستعمله في الحقيقة.',
        'Your server works on `127.0.0.1:3000`. And the visitor types `https://shop.example`. Who joins the two? A program that is called a **reverse proxy**, such as Caddy or nginx:\n\n```text\nvisitor ──https, port 443──▶ Caddy ──http, port 3000──▶ your server\n```\n\n**What does it do for you?** The lock (HTTPS) and the renewing of its certificate, the static files, the compression, and several programs at one address. This is a complete file for Caddy:\n\n```text\nshop.example {\n	reverse_proxy 127.0.0.1:3000\n}\n```\n\nThree lines, and it fetches the certificate and renews it by itself, once the name points to the server.\n\n**And why not open Node to people directly?** It can be done, but then you write yourself what this program has done well for years. And your program is restarted with each update, while the doorkeeper stays.\n\n**And three things change for you:**\n\n1. **All requests come from one address:** that of the doorkeeper. The real address is in the header `X-Forwarded-For`.\n2. **The request reaches you without the lock,** and `X-Forwarded-Proto: https` tells you that the visitor came with one.\n3. **Anybody can write that header.** Caddy wipes what the visitor sent, and writes the truth. But whoever reaches your port **directly** writes what they like. That is the reason for the `127.0.0.1` of day one: there is no way in except through the door.\n\nThe example is a small doorkeeper in Node, for you to see what is inside. Do not use it for real.'),
      `import { createServer, request } from "node:http";

const listen = server => new Promise(ready => server.listen(0, "127.0.0.1", () => ready(server.address().port)));
const app = createServer((req, res) => {                                  // your server: it reads what the door told it
  res.end(\`\${req.method} \${req.url}, from \${req.headers["x-forwarded-for"] ?? "nobody said"}, with \${req.headers["x-forwarded-proto"] ?? "no word about a lock"}\`);
});
const appPort = await listen(app);
const door = createServer((req, res) => {
  const headers = { ...req.headers, "x-forwarded-for": req.socket.remoteAddress, "x-forwarded-proto": "https" };      // what the visitor wrote there is gone
  const inside = request({ host: "127.0.0.1", port: appPort, path: req.url, method: req.method, headers }, answer => {
    res.writeHead(answer.statusCode, answer.headers);
    answer.pipe(res);
  });
  req.pipe(inside);
});
const doorPort = await listen(door), forged = { headers: { "x-forwarded-for": "9.9.9.9" } };
const ask = async (port, options) => (await fetch(\`http://127.0.0.1:\${port}/orders?page=2\`, options)).text();
console.log("through the door         :", await ask(doorPort));
console.log("through it, with a lie   :", await ask(doorPort, forged));
console.log("past the door, with a lie:", await ask(appPort, forged));
door.close(); app.close();`,
      B('فتحت المنفذ 3000 «مؤقتاً» لتجرّب من هاتفك. ظل مفتوحاً سنة، بلا قفل وبلا بواب، ووجده برنامج يفتش العناوين في أول ليلة.', 'You opened port 3000 “for a moment” to try it from your phone. It stayed open for a year, without a lock and without a doorkeeper, and a program that searches addresses found it in the first night.'), { node: 1 }),
    L(B('‏502 و504: من يتكلم؟', '502 and 504: who is speaking?'),
      B('ظهرت صفحة «502 Bad Gateway». تبحث عن `502` في كودك، ولا تجده. **لم يكتبه خادمك، بل البواب:** ذهبت إليه ولم أجد جواباً. جرّبنا كل حالة بـCaddy أمام خادم Node:\n\n| ما حدث | ما رآه الزائر | ما في سجل Caddy |\n|---|---|---|\n| الخادم متوقف | 502 فوراً | `connection refused` |\n| الخادم قطع الاتصال في الوسط | 502 فوراً | `EOF` |\n| الخادم يعمل 8 ثوانٍ، والمهلة 3 | 504 بعد 3 ثوانٍ | `timeout awaiting response headers` |\n\n**فاسأل بهذا الترتيب:**\n\n1. **‏502:** هل البرنامج يعمل؟ على أي منفذ، وأي عنوان؟ هل مات الآن؟ السجل عندك، لا عند البواب.\n2. **‏504:** يعمل، لكنه بطيء. أي طلب؟ وماذا ينتظر؟\n3. **‏500:** هذا كلامك أنت. خطأ في الكود، وعندك سطره.\n4. **‏503:** «لا أستطيع الآن»، وقلته عمداً. سيأتي في الدرس الخامس.\n\n**والحاوية (Docker) تضيف سبباً:** خادم يستمع على `127.0.0.1` داخل حاويته لا يصل إليه أحد من خارجها. هناك نستمع على `0.0.0.0`، والحاوية هي الجدار.\n\n**وأهم ما في 504: لا يعني أن العمل لم يتم.** البواب ملّ وانصرف، وخادمك أكمل وحفظ الطلب. فيضغط الزائر مرة ثانية، ويصير عندك طلبان. شاهد المثال. الحل تعرفه: مفتاح عدم التكرار، أو جواب سريع ثم عمل.\n\n**ولا ترفع المهلة إلى خمس دقائق.** لن ينتظر أحد أمام صفحة بيضاء. العمل الطويل: ‏202 ورقم، ثم يسأل عنه.',
        'A page says “502 Bad Gateway”. You search for `502` in your code and do not find it. **Your server did not write it. The doorkeeper did:** I went there, and got no answer. We tried each case with Caddy before a Node server:\n\n| What happened | What the visitor saw | What the log of Caddy says |\n|---|---|---|\n| the server is off | 502 at once | `connection refused` |\n| the server dropped the connection halfway | 502 at once | `EOF` |\n| the server works for 8 seconds, and the limit is 3 | 504 after 3 seconds | `timeout awaiting response headers` |\n\n**So ask in this order:**\n\n1. **502:** does the program run? On which port, and which address? Did it die just now? The log is with you, and not with the doorkeeper.\n2. **504:** it runs, but it is slow. Which request? And what does it wait for?\n3. **500:** this is your own voice. There is a mistake in the code, and you have its line.\n4. **503:** “I cannot at the moment”, and you said it on purpose. It comes in lesson five.\n\n**And a container (Docker) adds one more reason:** a server that listens on `127.0.0.1` inside its container can be reached by nobody outside it. There we listen on `0.0.0.0`, and the container is the wall.\n\n**And the most important about a 504: it does not mean that the work was not done.** The doorkeeper lost patience and left, and your server went on and saved the order. So the visitor presses again, and you have two orders. See the example. You know the answer: an idempotency key, or a quick reply and the work later.\n\n**And do not raise the limit to five minutes.** Nobody waits in front of a white page. For long work: a 202 and a number, and they ask for it later.'),
      `import { createServer, request } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

const listen = (server, port = 0) => new Promise(ready => server.listen(port, "127.0.0.1", () => ready(server.address().port)));
const orders = [];
const app = createServer(async (req, res) => {
  if (req.url === "/crash") return req.socket.destroy();                   // as if the program died in the middle
  await wait(req.url === "/slow" ? 400 : 0);
  orders.push(req.url);
  res.writeHead(201).end("saved");
});
const appPort = await listen(app);
const door = createServer((req, res) => {
  const say = status => { if (!res.headersSent) res.writeHead(status).end("the doorkeeper wrote this"); };
  const inside = request({ host: "127.0.0.1", port: appPort, path: req.url, method: req.method }, answer => { clearTimeout(timer); res.writeHead(answer.statusCode); answer.pipe(res); });
  const timer = setTimeout(() => { say(504); inside.destroy(); }, 150);
  inside.on("error", () => { clearTimeout(timer); say(502); });
  req.pipe(inside);
});
const url = \`http://127.0.0.1:\${await listen(door)}\`;
const press = async path => { const reply = await fetch(url + path, { method: "POST" }); console.log(path.padEnd(7), reply.status, await reply.text()); };
await press("/quick");
await press("/crash");
await press("/slow");
await press("/slow");                                                     // the visitor presses again
await wait(500);
console.log("saved orders:", orders);
app.close(); app.closeAllConnections();
await press("/quick");
door.close();`,
      B('أعدت تشغيل البواب ثلاث مرات لأن 502 كتب اسمه. كان برنامجك قد مات منذ ساعة، وسبب موته في سجله هو.', 'You restarted the doorkeeper three times, because the 502 had its name on it. Your own program had died an hour before, and the reason was in its own log.'), { node: 1 }),
    L(B('من هذا؟ وكم مرة جاء؟', 'Who is this? And how often did they come?'),
      B('برنامج يجرّب ألف رمز خصم في الدقيقة. أو زر عالق يرسل مئة طلب. نضع حداً: كذا طلباً في الدقيقة **لكل عنوان**، والزائد **429**، ومعه `Retry-After`.\n\n```bash\nnpm install express-rate-limit\n```\n\n**لكن ما عنوان الزائر خلف البواب؟** ‏`req.ip` هو عنوان البواب نفسه، للجميع. فيُحسب كل الناس شخصاً واحداً، ويُغلق الباب على المدينة كلها. قل لـExpress كم بواباً أمامك:\n\n```js\napp.set("trust proxy", 1);          // exactly one doorkeeper in front: believe the last address he wrote\n```\n\n**وانتبه: العدد، لا `true`.** جرّبنا خمسة طلبات من زائر واحد يكذب في الترويسة، والحد ثلاثة:\n\n| الإعداد | `req.ip` | النتيجة |\n|---|---|---|\n| لا شيء | عنوان البواب | ثلاثة تمر ثم 429، **لكن للجميع معاً** |\n| `1` | العنوان الذي كتبه البواب | ثلاثة تمر ثم 429 |\n| `true` | ما كتبه الزائر بنفسه | **الخمسة تمر** |\n\nمع `true` يأخذ أول عنوان في القائمة، وهو الذي يكتبه الكاذب. يكتب كل مرة عنواناً جديداً فلا حد له.\n\n**وثلاثة حدود أفضل من واحد:** واسع لكل الموقع، وضيق للدخول والرموز، وأضيق لما يكلّف مالاً مثل إرسال رسالة.\n\n**واعرف ما لا يفعله:**\n\n- العدّ في ذاكرة البرنامج: يعود إلى الصفر مع كل تشغيل، وكل نسخة تعدّ وحدها.\n- مكتب كامل، أو شركة هاتف، قد يخرج بعنوان واحد. فلا تجعله ضيقاً على من يشتري.\n- من دخل بحسابه يُعدّ بحسابه لا بعنوانه.',
        'A program tries a thousand discount codes a minute. Or a stuck button sends a hundred requests. So we set a limit: so many requests a minute **for each address**, and for more a **429** with a `Retry-After`.\n\n```bash\nnpm install express-rate-limit\n```\n\n**But what is the address of a visitor behind the doorkeeper?** `req.ip` is the address of the doorkeeper himself, for everybody. So all people count as one person, and the door closes on the whole town. Tell Express how many doorkeepers stand before you:\n\n```js\napp.set("trust proxy", 1);          // exactly one doorkeeper in front: believe the last address he wrote\n```\n\n**And careful: the number, and not `true`.** We tried five requests of one visitor who lies in the header, with a limit of three:\n\n| The setting | `req.ip` | The result |\n|---|---|---|\n| nothing | the address of the doorkeeper | three pass and then 429, **but for everybody together** |\n| `1` | the address that the doorkeeper wrote | three pass and then 429 |\n| `true` | what the visitor wrote | **all five pass** |\n\nWith `true` it takes the first address of the list, and that is the one which the liar writes. They write a new one each time, and there is no limit for them.\n\n**And three limits are better than one:** a wide one for the whole site, a narrow one for signing in and for codes, and a narrower one for what costs money, such as sending a text message.\n\n**And know what it does not do:**\n\n- It counts in the memory of the program: it goes back to zero with each start, and each copy counts on its own.\n- A whole office, or a phone company, may come out with one address. So do not make it narrow for those who buy.\n- Those who signed in are counted by account, and not by address.'),
      `import express from "express";
import { rateLimit } from "express-rate-limit";

for (const trust of [1, true]) {
  const app = express();
  app.set("trust proxy", trust);
  app.use(rateLimit({ windowMs: 60_000, limit: 3, standardHeaders: "draft-8", legacyHeaders: false, validate: false, message: { error: "too many requests, wait a minute" } }));      // validate: false only here. It would warn about \`true\`
  app.get("/", (req, res) => res.json({ ip: req.ip }));

  const server = app.listen(0, "127.0.0.1");
  await new Promise(ready => server.once("listening", ready));
  const seen = [];
  for (let i = 1; i <= 5; i += 1) {
    const headers = { "x-forwarded-for": \`9.9.9.\${i}, 5.5.5.5\` };                 // the visitor wrote 9.9.9.…, and the doorkeeper added 5.5.5.5
    const reply = await fetch(\`http://127.0.0.1:\${server.address().port}\`, { headers });
    seen.push(reply.ok ? (await reply.json()).ip : \`\${reply.status} (wait \${reply.headers.get("retry-after")} s)\`);
  }
  console.log("trust proxy", trust, "->", seen.join(", "));
  server.close();
}
// trust proxy 1 -> 5.5.5.5, 5.5.5.5, 5.5.5.5, 429 (wait 60 s), 429 (wait 60 s)
// trust proxy true -> 9.9.9.1, 9.9.9.2, 9.9.9.3, 9.9.9.4, 9.9.9.5`,
      B('حدّ مئة طلب في الدقيقة، بلا `trust proxy`. ليلة التخفيضات جاء ثلاثمئة شخص، فرأى أكثرهم 429، وكتب أحدهم: «الموقع يطردنا».', 'The limit was a hundred requests a minute, without `trust proxy`. On the night of the sale three hundred people came, most of them saw a 429, and one wrote: “the site throws us out”.'), { show: 1, lang: 'js' }),
    L(B('صفحات من مواقع أخرى', 'Pages from other sites'),
      B('صفحة المتجر على `https://shop.example`، وخادم الطلبات على `https://api.shop.example`. عنوانان مختلفان، فيمنع **المتصفح** الصفحة من قراءة الجواب. عرفت هذا في الأسبوع 14 من جهة الصفحة، واليوم أنت من يأذن:\n\n```js\nimport cors from "cors";\n\napp.use(cors({ origin: ["https://shop.example"], methods: ["GET", "POST"] }));      // names, and not "*"\n```\n\n**والأسهل: لا حاجة إليه.** ضع الاثنين خلف بواب واحد: الصفحة على `/`، والخادم على `/api`. عنوان واحد، ولا إذن.\n\n**وأكبر سوء فهم: CORS لا يحمي خادمك.** جرّبنا: طلب من `https://evil.example` إلى خادم لا يأذن إلا للمتجر:\n\n```text\nhttps://evil.example   POST /orders   201, and the order was made. Only the header of permission is missing\n```\n\nنُفّذ الطلب. لا يُمنع إلا أن **تقرأ** صفحة أخرى الجواب في المتصفح. و`curl` لا يعرف هذا أصلاً. الحماية: من أنت، وماذا يحق لك، وفحص ما يدخل.\n\n**وترويسات تحمي الزائر.** ‏`app.use(helmet())` تضيف نحو اثنتي عشرة ترويسة وتحذف `X-Powered-By`. أهمها:\n\n| الترويسة | ماذا تقول للمتصفح |\n|---|---|\n| `Content-Security-Policy` | من أين يحق لهذه الصفحة أن تأخذ كوداً وصوراً |\n| `X-Content-Type-Options: nosniff` | صدّق نوع الملف الذي قلته، ولا تخمّن |\n| `X-Frame-Options` | لا تضع صفحتي داخل إطار في موقع آخر |\n| `Strict-Transport-Security` | لا تأتِ إليّ بلا قفل، سنة كاملة |\n\n**وتستحق اثنتان الحذر:**\n\n- الأولى تمنع كوداً داخل الصفحة وخطوطاً من موقع آخر لم تذكره. جرّب الصفحة والطرفية مفتوحة بعد إضافتها.\n- والأخيرة **لا رجعة فيها بسهولة**: يحفظها متصفح كل زائر سنة، ومعها كل الأسماء الفرعية. ابدأ بيوم واحد.',
        'The page of the shop is at `https://shop.example`, and the server for orders at `https://api.shop.example`. They are two addresses, so the **browser** does not let the page read the answer. You met this in week 14 from the side of the page, and today you are the one who gives the permission:\n\n```js\nimport cors from "cors";\n\napp.use(cors({ origin: ["https://shop.example"], methods: ["GET", "POST"] }));      // names, and not "*"\n```\n\n**And the easier way is not to need it.** Put both behind one doorkeeper: the page at `/`, and the server at `/api`. It is one address, and no permission is needed.\n\n**And the greatest misunderstanding: CORS does not protect your server.** We tried a request from `https://evil.example` to a server that permits only the shop:\n\n```text\nhttps://evil.example   POST /orders   201, and the order was made. Only the header of permission is missing\n```\n\nThe request was carried out. All that is stopped is another page **reading** the answer in the browser. And `curl` does not know about it at all. What protects is: who you are, what you may do, and checking what comes in.\n\n**And there are headers that protect the visitor.** `app.use(helmet())` adds about twelve headers and removes `X-Powered-By`. The main ones:\n\n| The header | What it tells the browser |\n|---|---|\n| `Content-Security-Policy` | from where this page may take code and pictures |\n| `X-Content-Type-Options: nosniff` | believe the kind of file I told you, and do not guess |\n| `X-Frame-Options` | do not put my page into a frame on another site |\n| `Strict-Transport-Security` | do not come to me without the lock, for a whole year |\n\n**And two of them deserve care:**\n\n- The first stops code inside the page, and fonts from another site that you did not name. Try the page with the console open after you add it.\n- And the last **cannot easily be taken back**: the browser of each visitor keeps it for a year, and for all the names below yours too. Begin with one day.'),
      `import cors from "cors";
import express from "express";
import helmet from "helmet";

const app = express(), orders = [];
app.use(helmet({ strictTransportSecurity: { maxAge: 86_400, includeSubDomains: false } }));      // one day to begin with
app.use(cors({ origin: ["https://shop.example"], methods: ["GET", "POST"] }));
app.post("/orders", (req, res) => { orders.push(req.get("origin")); res.status(201).json({ ok: true }); });

const server = app.listen(0, "127.0.0.1");
await new Promise(ready => server.once("listening", ready));
for (const origin of ["https://shop.example", "https://evil.example"]) {
  const reply = await fetch(\`http://127.0.0.1:\${server.address().port}/orders\`, { method: "POST", headers: { origin } });
  console.log(origin, reply.status, "| may the page read it?", reply.headers.get("access-control-allow-origin") ?? "no");
  if (origin.includes("evil")) for (const name of ["x-powered-by", "x-content-type-options", "strict-transport-security"]) console.log("  ", name, "=", reply.headers.get(name));
}
console.log("orders that were made:", orders);
server.close();
// https://shop.example 201 | may the page read it? https://shop.example
// https://evil.example 201 | may the page read it? no
//    x-powered-by = null
//    x-content-type-options = nosniff
//    strict-transport-security = max-age=86400
// orders that were made: [ 'https://shop.example', 'https://evil.example' ]`,
      B('كتبت `origin: "*"` كي يختفي الخطأ الأحمر. اختفى، وصار أي موقع في العالم يقرأ قائمة طلباتك من متصفح موظف داخل الشبكة.', 'You wrote `origin: "*"` to make the red error go away. It went, and now any site in the world reads your list of orders through the browser of somebody inside your network.'), { show: 1, lang: 'js' }),
    L(B('هل هو بخير؟ وكيف يقف؟', 'Is it well? And how does it stop?'),
      B('**من يسأل عن صحة خادمك كل عشر ثوانٍ؟** البواب، أو Docker، أو خدمة مراقبة. وهناك سؤالان مختلفان، فلهما عنوانان:\n\n| العنوان | السؤال | إن كان الجواب «لا» |\n|---|---|---|\n| `/health` | هل أنت حي؟ | **يعاد تشغيلك** |\n| `/ready` | هل تستطيع العمل الآن؟ | لا يُرسل إليك أحد، وتُترك وشأنك |\n\n**ولا تسأل قاعدة البيانات داخل `/health`.** إن توقفت هي قلت «لست حياً»، فيعاد تشغيلك، ثم مرة أخرى، وأنت سليم. مكان هذا السؤال `/ready`: ‏503، ومعه ما ينقص.\n\n**ولا تقل للعالم تفاصيل.** ‏`{ "ok": true }` يكفي. أرقام النسخ والعناوين في السجل.\n\n**والوقوف.** كل تحديث يوقف برنامجك. تصل إشارة `SIGTERM`، وبعد ثوانٍ يُقتل إن لم يخرج. في هذه الثواني:\n\n```text\n1. /ready says 503           nobody new is sent to you\n2. server.close()            no new connections. Those inside finish\n3. finish the work in hand, close the files and the database\n4. exit. And after 10 seconds exit anyway\n```\n\n**وشيء قسناه:** ‏`server.close()` انتظرت ثلاث ثوانٍ ونصفاً بعد آخر جواب. لماذا؟ المتصفح يبقي الاتصال مفتوحاً ليستعمله ثانية، وهو فارغ. الحل سطر يغلق الفارغ منها كل عُشر ثانية: ‏`server.closeIdleConnections()`.\n\n**وعلى Windows لا تصل `SIGTERM` إلى برنامجك:** يُقتل فوراً. جرّب بـ`Ctrl+C`، وهي `SIGINT`، واكتب الاثنتين.\n\n**وإن قُتل مع ذلك؟** ستنقطع الكهرباء يوماً. لذلك كان الحفظ قبل الجواب في درس أمس. الوقوف الجميل للزوار، والحفظ للمال.',
        '**Who asks about the health of your server every ten seconds?** The doorkeeper, or Docker, or a watching service. And there are two different questions, so they have two addresses:\n\n| The address | The question | If the answer is “no” |\n|---|---|---|\n| `/health` | are you alive? | **you are restarted** |\n| `/ready` | can you work at the moment? | nobody is sent to you, and you are left alone |\n\n**And do not ask the database inside `/health`.** If the database is off, you say “I am not alive”, and are restarted, and then again, while there is nothing wrong with you. The place for that question is `/ready`: a 503, with what is missing.\n\n**And do not tell the world the details.** `{ "ok": true }` is enough. Versions and addresses go into the log.\n\n**And the stopping.** Each update stops your program. The signal `SIGTERM` arrives, and some seconds later it is killed if it has not left. In these seconds:\n\n```text\n1. /ready says 503           nobody new is sent to you\n2. server.close()            no new connections. Those inside finish\n3. finish the work in hand, close the files and the database\n4. exit. And after 10 seconds exit anyway\n```\n\n**And something that we measured:** `server.close()` waited three and a half seconds after the last answer. Why? The other side keeps the connection open to use it again, and it is empty. The answer is a line that closes the empty ones every tenth of a second: `server.closeIdleConnections()`.\n\n**And on Windows `SIGTERM` does not reach your program:** it is killed at once. Try it with `Ctrl+C`, which is `SIGINT`, and write both.\n\n**And if it is killed all the same?** The power will go one day. That is why the saving came before the answer in the lesson of yesterday. The fine stop is for the visitors, and the saving is for the money.'),
      `import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

let stopping = false;
const checks = { disk: async () => true };                                // what you cannot work without
const server = createServer(async (req, res) => {
  const send = (status, body) => res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
  if (req.url === "/health") return send(200, { ok: true });
  if (req.url === "/ready") {
    const missing = stopping ? ["stopping"] : [];
    for (const [name, check] of Object.entries(checks)) if (!await check().catch(() => false)) missing.push(name);
    return send(missing.length === 0 ? 200 : 503, { ok: missing.length === 0, missing });
  }
  await wait(300);                                                        // an order takes its time
  send(201, { order: 1001 });
});
async function stop() {                                                   // in life: process.once("SIGTERM", stop) and SIGINT
  stopping = true;
  await wait(100);                                                        // the doorkeeper needs a moment to notice: 2 to 5 seconds in life
  const sweep = setInterval(() => server.closeIdleConnections(), 100);
  await new Promise(done => server.close(done));
  clearInterval(sweep);
}
await new Promise(ready => server.listen(0, "127.0.0.1", ready));
const url = \`http://127.0.0.1:\${server.address().port}\`, ask = async path => { const reply = await fetch(url + path); return \`\${reply.status} \${await reply.text()}\`; };
console.log("ready? ", await ask("/ready"));
checks.disk = async () => { throw new Error("full"); };
console.log("ready? ", await ask("/ready"), "| alive?", await ask("/health"));
checks.disk = async () => true;
const order = ask("/orders"), began = performance.now();
await wait(50);
const stopped = stop();
console.log("ready? ", await ask("/ready"));
console.log("the order that was inside:", await order);
await stopped;
console.log("closed in less than a second:", performance.now() - began < 1000, "| a new visitor:", await ask("/orders").catch(error => error.cause.code));`,
      B('كتبت فحص قاعدة البيانات في `/health`. توقفت القاعدة دقيقة واحدة، فأعيد تشغيل الخادم كل عشر ثوانٍ، واستمر العطل نصف ساعة بعد عودتها.', 'You put the check of the database into `/health`. The database was off for one minute, the server was restarted every ten seconds, and the trouble went on for half an hour after it was back.'), { node: 1 })
  ],
  practice: [
    P('إن كان Docker عندك: شغّل Caddy أمام خادمك، واجلب الثلاثة بنفسك: 502 بإيقاف الخادم، و504 بعمل طويل ومهلة 3 ثوانٍ، و200.', 'If you have Docker: run Caddy before your server, and get all three yourself: a 502 by stopping the server, a 504 with long work and a limit of 3 seconds, and a 200.', 'المهلة في Caddy اسمها `response_header_timeout`. واقرأ سجله مع كل واحدة.', 'The limit is called `response_header_timeout` in Caddy. And read its log with each one.'),
    P('أرسل `X-Forwarded-For: 1.2.3.4` إلى خادمك مباشرة، ثم عبر البواب.', 'Send an `X-Forwarded-For: 1.2.3.4` to your server directly, and then through the doorkeeper.', 'مباشرة يصدّق الكذبة، وعبر Caddy تُمحى. لذلك لا طريق إلا الباب.', 'Directly it believes the lie, and Caddy wipes it. So let there be no way but the door.'),
    P('افتح موقعاً تعرفه في أدوات المطور، واقرأ ترويسات الصفحة الأولى.', 'Open a site that you know in the developer tools, and read the headers of its first page.', 'ابحث عن الأربع في جدول الدرس الرابع. أيها ناقص؟ وهل يقول الموقع اسم برنامجه؟', 'Look for the four of the table in lesson four. Which is missing? And does the site tell the name of its program?'),
    P('شغّل مثال الدرس الخامس بلا سطر `closeIdleConnections`.', 'Run the example of lesson five without the line with `closeIdleConnections`.', 'لم يعد يغلق في أقل من ثانية. هذه الثواني هي التي يُقتل البرنامج بعدها.', 'It no longer closes in less than a second. These are the seconds after which a program gets killed.'),
    P('أضف حداً من خمس محاولات في الدقيقة لطريق واحد فقط، ثم أرسل عشرة طلبات بحلقة.', 'Add a limit of five tries a minute to one route only, and then send ten requests in a loop.', 'خمسة تمر ثم 429، وبقية الموقع تعمل. اقرأ `Retry-After`.', 'Five pass and then come 429s, and the rest of the site works. Read the `Retry-After`.'),
    P('اكتب على ورقة ما يحدث لطلب فهد إن ضغط «أرسل» في لحظة تحديث الخادم، ثانية بثانية.', 'Write on paper what happens to an order of Fahad who presses “send” at the moment when the server is updated, second by second.', 'إن لم تستطع الجواب عن ثانية منها، فتلك هي التي تجرّبها.', 'If you cannot answer for one of the seconds, that is the one to try.')
  ],
  drills: [
    D(B('اكتب `realAddress(remote, forwarded, hops)`: ‏`remote` من اتصل بنا، و`forwarded` نص الترويسة `"a, b, c"` أو `undefined`، و`hops` عدد البوابين الذين نثق بهم. مع 0 نعيد `remote`. ومع 1 آخر عنوان في الترويسة، ومع 2 الذي قبله، وهكذا. إن كانت القائمة أقصر فأول ما فيها، وإن كانت فارغة ف`remote`.', 'Write `realAddress(remote, forwarded, hops)`: `remote` is who connected to us, `forwarded` is the text of the header `"a, b, c"` or `undefined`, and `hops` is the number of doorkeepers that we trust. With 0 return `remote`. With 1 the last address of the header, with 2 the one before it, and so on. If the list is shorter, take its first, and if it is empty, `remote`.'),
      `function realAddress(remote, forwarded, hops) {
  return forwarded ? forwarded.split(",")[0] : remote;
}`,
      { test: `expect(realAddress("10.0.0.1", "9.9.9.9, 5.5.5.5", 1), "5.5.5.5", "one doorkeeper, and a lie in front");
expect(realAddress("10.0.0.1", "9.9.9.9, 5.5.5.5, 10.0.0.2", 2), "5.5.5.5", "two doorkeepers");
expect(realAddress("7.7.7.7", "9.9.9.9", 0), "7.7.7.7", "no doorkeeper: the header is not believed");
expect([realAddress("10.0.0.1", "5.5.5.5", 3), realAddress("10.0.0.1", undefined, 1), realAddress("10.0.0.1", "", 1), realAddress("10.0.0.1", " , ", 1)], ["5.5.5.5", "10.0.0.1", "10.0.0.1", "10.0.0.1"], "short and empty lists");` },
      [B('القائمة الكاملة: العناوين ثم `remote` في آخرها. تحرّك من آخرها `hops` خطوات.', 'The full list is the addresses, with `remote` at the end. Go `hops` steps back from its end.'), B('‏`list[Math.max(0, list.length - 1 - hops)]`.', '`list[Math.max(0, list.length - 1 - hops)]`.')],
      `function realAddress(remote, forwarded, hops) {
  const list = [...(forwarded ?? "").split(",").map(one => one.trim()).filter(Boolean), remote];
  return list[Math.max(0, list.length - 1 - hops)];
}`),
    D(B('اكتب `createLimiter({ limit, seconds, now })`: لها `take(key)` و`size()`. ‏`now()` تعطي الثواني. يمر `limit` طلباً لكل مفتاح في أي `seconds` ثانية متتالية، والمرفوض لا يُحسب. أعد `{ ok: true, left }`، أو `{ ok: false, retry }` حيث `retry` الثواني حتى يُقبل الطلب التالي. والمفاتيح التي لم يبق لها شيء تُنسى: ‏`size()` عدد المحفوظ منها بعد آخر `take`.', 'Write `createLimiter({ limit, seconds, now })` with `take(key)` and `size()`. `now()` gives the seconds. For each key `limit` requests pass in any `seconds` seconds in a row, and a refused one does not count. Return `{ ok: true, left }`, or `{ ok: false, retry }`, where `retry` is the seconds until the next request is taken. And keys with nothing left are forgotten: `size()` is the number of those kept after the last `take`.'),
      `function createLimiter({ limit, seconds, now }) {
  const counts = new Map();
  return {
    take(key) {
      const count = (counts.get(key) ?? 0) + 1;
      counts.set(key, count);
      return count <= limit ? { ok: true, left: limit - count } : { ok: false, retry: seconds };
    },
    size: () => counts.size
  };
}`,
      { test: `let time = 1000;
const limiter = createLimiter({ limit: 3, seconds: 60, now: () => time });
expect([limiter.take("a"), limiter.take("a")], [{ ok: true, left: 2 }, { ok: true, left: 1 }], "two requests");
time = 1040; expect(limiter.take("a"), { ok: true, left: 0 }, "the third");
time = 1050; expect([limiter.take("a"), limiter.take("b")], [{ ok: false, retry: 10 }, { ok: true, left: 2 }], "the fourth has to wait, and another key does not");
time = 1059; expect(limiter.take("a"), { ok: false, retry: 1 }, "one second early");
time = 1060; expect([limiter.take("a"), limiter.take("a"), limiter.take("a")], [{ ok: true, left: 1 }, { ok: true, left: 0 }, { ok: false, retry: 40 }], "the first two are old now, and the refused ones were not counted");
expect(limiter.size(), 2, "two keys"); time = 5000; limiter.take("c"); expect(limiter.size(), 1, "old keys are forgotten");` },
      [B('لكل مفتاح قائمة أوقات، لا عدد. احذف ما مضى عليه `seconds` أو أكثر.', 'Keep a list of times for each key, and not a count. Drop those that are `seconds` old or more.'), B('‏`retry` = أقدم وقت + `seconds` − الآن.', '`retry` = the oldest time + `seconds` − now.')],
      `function createLimiter({ limit, seconds, now }) {
  const times = new Map();
  return {
    take(key) {
      const t = now();
      for (const [name, list] of times) {
        const fresh = list.filter(one => t - one < seconds);
        if (fresh.length > 0) times.set(name, fresh); else times.delete(name);
      }
      const list = times.get(key) ?? [];
      if (list.length >= limit) return { ok: false, retry: list[0] + seconds - t };
      times.set(key, [...list, t]);
      return { ok: true, left: limit - list.length - 1 };
    },
    size: () => times.size
  };
}`),
    D(B('اكتب `permit({ method, origin, ask }, allowed)` لـCORS. ‏`allowed` فيه `origins` و`methods`. أعد `{ status, headers }`: لطلب بلا `origin`: ‏`{ status: null, headers: {} }` (أكمل كالعادة). لكل طلب من موقع، مأذون أو لا: ‏`Vary: "Origin"`. للمأذون أيضاً `Access-Control-Allow-Origin` باسمه هو. و`OPTIONS` مع `ask` (الطريقة المطلوبة) سؤال مسبق: ‏`status: 204`، وللمأذون `Access-Control-Allow-Methods` مفصولة بـ`", "`. غير ذلك `status: null`. والمقارنة تامة.', 'Write `permit({ method, origin, ask }, allowed)` for CORS. `allowed` has `origins` and `methods`. Return `{ status, headers }`: for a request without an `origin`: `{ status: null, headers: {} }` (go on as usual). For each request from a site, permitted or not: `Vary: "Origin"`. For a permitted one also an `Access-Control-Allow-Origin` with its own name. An `OPTIONS` with `ask` (the wanted method) is a question in advance: `status: 204`, and if permitted an `Access-Control-Allow-Methods` joined with `", "`. Otherwise `status: null`. And names are compared exactly.'),
      `function permit({ method, origin }, allowed) {
  return { status: method === "OPTIONS" ? 204 : null, headers: { "Access-Control-Allow-Origin": "*" } };
}`,
      { test: `const allowed = { origins: ["https://shop.example", "http://localhost:5173"], methods: ["GET", "POST"] };
expect(permit({ method: "GET" }, allowed), { status: null, headers: {} }, "curl, or the same site");
expect(permit({ method: "POST", origin: "https://shop.example" }, allowed), { status: null, headers: { Vary: "Origin", "Access-Control-Allow-Origin": "https://shop.example" } }, "the shop");
expect([permit({ method: "POST", origin: "https://evil.example" }, allowed), permit({ method: "POST", origin: "https://shop.example.evil.example" }, allowed), permit({ method: "GET", origin: "null" }, allowed)], Array(3).fill({ status: null, headers: { Vary: "Origin" } }), "others");
expect(permit({ method: "OPTIONS", origin: "http://localhost:5173", ask: "POST" }, allowed), { status: 204, headers: { Vary: "Origin", "Access-Control-Allow-Origin": "http://localhost:5173", "Access-Control-Allow-Methods": "GET, POST" } }, "the question in advance");
expect(permit({ method: "OPTIONS", origin: "https://evil.example", ask: "POST" }, allowed), { status: 204, headers: { Vary: "Origin" } }, "the question of a stranger");
expect(permit({ method: "OPTIONS", origin: "https://shop.example" }, allowed).status, null, "OPTIONS that asks for nothing");` },
      [B('ابدأ بـ`if (!origin) return …`، ثم ابنِ `headers` سطراً سطراً.', 'Begin with `if (!origin) return …`, and then build `headers` line by line.'), B('‏`allowed.origins.includes(origin)`، لا `startsWith`.', '`allowed.origins.includes(origin)`, and not `startsWith`.')],
      `function permit({ method, origin, ask }, allowed) {
  if (!origin) return { status: null, headers: {} };
  const headers = { Vary: "Origin" }, good = allowed.origins.includes(origin), question = method === "OPTIONS" && Boolean(ask);
  if (good) headers["Access-Control-Allow-Origin"] = origin;
  if (good && question) headers["Access-Control-Allow-Methods"] = allowed.methods.join(", ");
  return { status: question ? 204 : null, headers };
}`),
    D(B('اكتب `readiness(checks, { limit, wait })`: ‏`checks` كائن دوال تعيد وعوداً. شغّلها **معاً**. الفحص سليم إن أعاد قيمة صادقة قبل `limit` ثانية. ‏`wait(seconds)` معطاة. أعد `{ status, body }`: ‏200 و`{ ok: true, missing: [] }`، أو 503 وأسماء الناقص بترتيبها في `checks`. فحص يرمي خطأ، ولو مباشرة بلا وعد، ناقص ولا يكسر الباقي.', 'Write `readiness(checks, { limit, wait })`: `checks` is an object of functions that return promises. Run them **together**. A check is good if it gives a truthy value before `limit` seconds. `wait(seconds)` is given. Return `{ status, body }`: 200 and `{ ok: true, missing: [] }`, or 503 and the names of what is missing in the order of `checks`. A check that throws, even at once and without a promise, is missing, and does not break the others.'),
      `async function readiness(checks, { limit, wait }) {
  const missing = [];
  for (const [name, check] of Object.entries(checks)) if (!await check()) missing.push(name);
  return { status: 200, body: { ok: true, missing } };
}`,
      { test: `const sleep = globalThis.setTimeout.bind(globalThis), after = (ms, value) => new Promise(ready => sleep(() => ready(value), ms));
const waits = [], options = { limit: 2, wait: seconds => { waits.push(seconds); return after(60); } };
expect(await readiness({ disk: async () => true, database: () => after(5, "yes") }, options), { status: 200, body: { ok: true, missing: [] } }, "all is well"); assert(waits.length > 0 && waits.every(one => one === 2), "wait gets the limit");
expect(await readiness({ mail: () => { throw new Error("no address"); }, disk: async () => true, database: async () => { throw new Error("refused"); }, stock: async () => false }, options), { status: 503, body: { ok: false, missing: ["mail", "database", "stock"] } }, "three are missing");
expect(await readiness({ slow: () => after(300, true), never: () => new Promise(() => {}), disk: async () => true }, options), { status: 503, body: { ok: false, missing: ["slow", "never"] } }, "too slow");
const began = Date.now(); await readiness(Object.fromEntries(Array.from({ length: 8 }, (_, i) => [\`c\${i}\`, () => after(40, true)])), options); assert(Date.now() - began < 200, "the checks should run together");
expect(await readiness({}, options), { status: 200, body: { ok: true, missing: [] } }, "nothing to check");` },
      [B('‏`Promise.race([check, wait(limit)])`: ‏`wait` تعيد `undefined`، وهي ليست صادقة.', '`Promise.race([check, wait(limit)])`: `wait` gives `undefined`, and that is not truthy.'), B('ضع `check()` داخل دالة `async` فيها `try`، ثم `Promise.all`.', 'Put `check()` into an `async` function with a `try`, and then use `Promise.all`.')],
      `async function readiness(checks, { limit, wait }) {
  const good = async check => {
    try { return Boolean(await Promise.race([check(), wait(limit)])); } catch { return false; }
  };
  const names = Object.keys(checks), results = await Promise.all(names.map(name => good(checks[name])));
  const missing = names.filter((_, i) => !results[i]);
  return { status: missing.length === 0 ? 200 : 503, body: { ok: missing.length === 0, missing } };
}`),
    D(B('اكتب `createDoor({ wait })`: لها `handle(work)` و`stop(seconds)`. ‏`handle` تنفّذ `work` وتعيد نتيجتها، أو ترمي خطأها. بعد `stop` ترمي `handle` خطأ رسالته `"stopping"` ولا تنفّذ. و`stop` تنتظر من في الداخل وتعيد `"clean"`، أو بعد `await wait(seconds)` تعيد `"late: 2"` بعدد من بقي. ونداء `stop` مرتين يعيد الوعد نفسه.', 'Write `createDoor({ wait })` with `handle(work)` and `stop(seconds)`. `handle` runs `work` and returns its result, or throws its error. After `stop`, `handle` throws an error with the message `"stopping"` and runs nothing. `stop` waits for those inside and returns `"clean"`, or after `await wait(seconds)` returns `"late: 2"` with the number of those left. And calling `stop` twice gives the same promise.'),
      `function createDoor({ wait }) {
  return {
    handle: async work => work(),
    stop: async seconds => "clean"
  };
}`,
      { test: `const sleep = globalThis.setTimeout.bind(globalThis), after = (ms, value) => new Promise(ready => sleep(() => ready(value), ms)), never = () => new Promise(() => {});
let door = createDoor({ wait: never }); const done = [];
expect(await door.handle(async () => 5), 5, "the result"); let said = ""; await door.handle(async () => { throw new Error("no stock"); }).catch(error => { said = error.message; }); expect(said, "no stock", "the error");
const inside = door.handle(async () => { await after(40); done.push("order"); return "saved"; }), stopped = door.stop(10).then(how => { done.push(how); return how; });
said = ""; let ran = false; await door.handle(async () => { ran = true; }).catch(error => { said = error.message; }); expect([said, ran], ["stopping", false], "nobody new comes in");
expect([await inside, await stopped, done], ["saved", "clean", ["order", "clean"]], "stop waits for those inside");
door = createDoor({ wait: never }); await door.handle(async () => { throw new Error("x"); }).catch(() => {}); expect(await door.stop(10), "clean", "one that failed is not inside any more");
const waits = []; door = createDoor({ wait: async seconds => { waits.push(seconds); await after(20); } }); door.handle(never); door.handle(never); door.handle(() => after(5)); const twice = door.stop(10); assert(twice === door.stop(10), "the same promise"); expect([await twice, waits], ["late: 2", [10]], "those who do not finish");` },
      [B('عدّاد `inside`، ودالة `tell` تُنادى حين يصير صفراً بعد الوقوف.', 'A counter `inside`, and a function `tell` that is called when it becomes zero after the stop.'), B('‏`finally { inside -= 1; if (inside === 0) tell(); }`.', '`finally { inside -= 1; if (inside === 0) tell(); }`.')],
      `function createDoor({ wait }) {
  let inside = 0, stopping, tell = () => {};
  return {
    async handle(work) {
      if (stopping) throw new Error("stopping");
      inside += 1;
      try { return await work(); }
      finally { inside -= 1; if (inside === 0) tell(); }
    },
    stop(seconds) {
      stopping ??= Promise.race([
        new Promise(ready => { tell = () => ready("clean"); if (inside === 0) tell(); }),
        wait(seconds).then(() => \`late: \${inside}\`)
      ]);
      return stopping;
    }
  };
}`)
  ],
  code: [
    C(B('‏front.mjs: ما يلزم كل خادم قبل أن يراه الناس', 'front.mjs: what each server needs before people see it'), `// front.mjs      const app = createFront({ origins: ["https://shop.example"], checks: { disk: … } });
//                app.use("/api", router);  app.finish();  await app.start(3000);
import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { randomUUID } from "node:crypto";

const note = (level, event, more) => console.log(JSON.stringify({ time: new Date().toISOString(), level, event, ...more }));

export function createFront({ origins = [], checks = {}, proxies = 1, perMinute = 120 } = {}) {
  const app = express();
  let server, stopping = false;
  app.set("trust proxy", proxies);                                      // how many doorkeepers stand in front: a number, never true
  app.use(helmet({ strictTransportSecurity: { maxAge: 86_400, includeSubDomains: false } }));      // one day. Longer when all is well

  app.get("/health", (req, res) => res.json({ ok: true }));             // alive. Asks nobody else
  app.get("/ready", async (req, res) => {
    const names = Object.keys(checks);
    const good = await Promise.all(names.map(async name => { try { return Boolean(await Promise.race([checks[name](), new Promise(ready => setTimeout(ready, 2000).unref())])); } catch { return false; } }));
    const missing = [...(stopping ? ["stopping"] : []), ...names.filter((_, i) => !good[i])];
    res.status(missing.length === 0 ? 200 : 503).json({ ok: missing.length === 0, missing });
  });

  app.use((req, res, next) => {                                         // a number for each request, in the answer and in the log
    req.id = randomUUID();
    res.set("X-Request-Id", req.id);
    const began = performance.now(), path = req.path;
    res.once("close", () => note(res.statusCode >= 500 ? "error" : "info", "request", { id: req.id, method: req.method, path, status: res.statusCode, ms: Math.round(performance.now() - began), finished: res.writableFinished }));
    next();
  });
  if (origins.length > 0) app.use(cors({ origin: origins }));
  app.use(rateLimit({ windowMs: 60_000, limit: perMinute, standardHeaders: "draft-8", legacyHeaders: false, message: { error: "too many requests, wait a minute" } }));
  app.use(express.json({ limit: "100kb" }));

  app.finish = () => {                                                  // after all your routes
    app.use((req, res) => res.status(404).json({ error: "not found" }));
    app.use((error, req, res, next) => {
      if (res.headersSent) return next(error);
      const status = error.status >= 400 && error.status < 500 ? error.status : 500;
      if (status === 500) note("error", "crash", { id: req.id, message: error.message, stack: error.stack });
      res.status(status).json({ error: status === 500 ? "something went wrong" : error.message, id: req.id });
    });
  };

  app.start = (port, host = "127.0.0.1") => new Promise((ready, fail) => {
    server = app.listen(port, host, error => { if (error) return fail(error); note("info", "start", { port: server.address().port }); ready(server.address().port); });
    for (const signal of ["SIGTERM", "SIGINT"]) process.once(signal, () => app.stop(signal).then(() => process.exit(0)));
  });
  app.stop = async (why = "asked", { notice = 3000, limit = 10_000 } = {}) => {
    note("info", "stop", { why });
    stopping = true;                                                    // /ready says 503, and the doorkeeper sends nobody new
    await new Promise(ready => setTimeout(ready, notice));
    const sweep = setInterval(() => server.closeIdleConnections(), 100);
    const late = setTimeout(() => { note("error", "late", {}); server.closeAllConnections(); }, limit);
    await new Promise(done => server.close(done));
    clearInterval(sweep); clearTimeout(late);
  };
  return app;
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('reverse proxy', 'برنامج يقف أمام خادمك ويمرر الطلبات إليه', 'a program that stands before your server and passes the requests on to it', 'Caddy is our reverse proxy.'),
    W('upstream', 'الخادم الذي يقف خلف الوسيط', 'the server that stands behind the proxy', 'The proxy could not reach the upstream.'),
    W('health check', 'سؤال متكرر: هل البرنامج حي؟', 'a question asked again and again: is the program alive?', 'The health check asks every ten seconds.'),
    W('readiness', 'هل يستطيع البرنامج أن يعمل الآن؟', 'whether the program can take work at the moment', 'Readiness says 503 while the disk is full.'),
    W('security headers', 'ترويسات تقول للمتصفح كيف يحمي الزائر', 'headers that tell the browser how to protect the visitor', 'Helmet adds the security headers.'),
    W('tunnel', 'عنوان عام مؤقت يصل إلى جهازك', 'a public address for a while that leads to your computer', 'Close the tunnel after the trial.')
  ],
  read: [
    R('Caddy: reverse_proxy', 'https://caddyserver.com/docs/caddyfile/directives/reverse_proxy', 'اقرأ البداية، وابحث عن `response_header_timeout`.', 'Read the beginning, and search for `response_header_timeout`.'),
    R('Express: Production best practices, security', 'https://expressjs.com/en/advanced/best-practice-security.html', 'ضع علامة أمام ما في قالب اليوم، واكتب ما ينقصه.', 'Tick what the template of today has, and write down what it lacks.')
  ],
  challenge: B('حدّث خادماً والناس فيه. اكتب `crowd.mjs` يرسل عشرين طلباً في الثانية دقيقة كاملة، ويعدّ كل جواب ليس 2xx. ثم شغّل نسختين من خادمك على منفذين خلف Caddy، وأوقف إحداهما وشغّلها، ثم الأخرى. الهدف: صفر أخطاء عند الناس. إن رأيت 502 واحداً فاكتب في أي ثانية جاء، وما الذي كان الخادم يفعله فيها، ثم أصلح تلك الثانية. الأوامر في صفحة `reverse_proxy`: اثنان خلف باب واحد، و`health_uri /ready`.',
        'Update a server while people are in it. Write a `crowd.mjs` that sends twenty requests a second for a whole minute, and counts each answer that is not a 2xx. Then run two copies of your server on two ports behind Caddy, stop one of them and start it again, and then the other. The goal is zero errors for the people. If you see a single 502, write down in which second it came and what the server was doing in it, and then repair that second. The commands are on the page of `reverse_proxy`: two behind one door, and `health_uri /ready`.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst header = "9.9.9.9, 5.5.5.5";\nconst list = header.split(", ");\nconsole.log(list.at(-1));\n```', 'What is printed?\n\n```js\nconst header = "9.9.9.9, 5.5.5.5";\nconst list = header.split(", ");\nconsole.log(list.at(-1));\n```'), ['5.5.5.5'], B('هذا ما كتبه البواب. وما قبله كتبه الزائر، وقد يكون كذباً.', 'This is what the doorkeeper wrote. What stands before it came from the visitor, and may be a lie.'), {}),
    T(B('خادمك متوقف، وCaddy أمامه يعمل. أي رقم حال يرى الزائر؟', 'Your server is off, and the Caddy before it runs. Which status number does the visitor see?'), ['502'], B('ذهب البواب إلى المنفذ فلم يجد أحداً: ‏`connection refused`.', 'The doorkeeper went to the port and found nobody: `connection refused`.'), {}),
    T(B('أي رقم حال تعيد لمن تجاوز الحد من الطلبات؟', 'Which status number do you return to those who sent too many requests?'), ['429'], B('ومعه `Retry-After` كي يعرف المرسل متى يعود.', 'And with it a `Retry-After`, so that the sender knows when to come back.'), {}),
    Q(B('رأى الزائر 504 بعد أن ضغط «أرسل الطلب». ماذا نعرف؟', 'The visitor saw a 504 after pressing “send the order”. What do we know?'), [
      B('قد يكون الطلب حُفظ', 'the order may have been saved'),
      B('لم يصل الطلب إلى الخادم', 'the order never reached the server'),
      B('الخادم متوقف منذ مدة', 'the server has been off for a while'),
      B('في الطلب حقل خاطئ', 'a field of the order is wrong')
    ], B('البواب توقف عن الانتظار، والخادم قد يكمل بعده.', 'The doorkeeper stopped waiting, and the server may go on after that.')),
    Q(B('لماذا `trust proxy` رقم لا `true`؟', 'Why is `trust proxy` a number, and not `true`?'), [
      B('مع `true` نصدّق ما كتبه الزائر', 'with `true` we believe what the visitor wrote'),
      B('مع `true` يبطئ كل طلب', 'with `true` every request takes longer'),
      B('مع `true` يختفي القفل', 'with `true` the lock is gone'),
      B('مع `true` لا تعمل الملفات الثابتة', 'with `true` the static files do not work')
    ], B('يأخذ أول عنوان في القائمة، وهو بيد من يكذب، فلا حدّ له.', 'It takes the first address of the list, which is in the hands of a liar, who then has no limit.')),
    Q(B('طلب من موقع غير مأذون في CORS. ماذا يحدث؟', 'A request comes from a site that CORS does not permit. What happens?'), [
      B('يُنفّذ، ولا تقرأ الصفحة الجواب', 'it is carried out, and the page cannot read the answer'),
      B('يرفضه الخادم بـ403 قبل التنفيذ', 'the server refuses it with a 403 before it does anything'),
      B('لا يرسله أي برنامج', 'no program is able to send it'),
      B('يصل بلا جسم', 'it arrives without a body')
    ], B('رأينا الطلب الثاني في القائمة. الحماية من مكان آخر.', 'We saw the second order in the list. Protection comes from somewhere else.')),
    Q(B('توقفت قاعدة البيانات. ما الجواب السليم؟', 'The database is off. What is the sound answer?'), [
      B('‏`/health` ‏200 و`/ready` ‏503', '`/health` 200 and `/ready` 503'),
      B('‏`/health` ‏503 و`/ready` ‏200', '`/health` 503 and `/ready` 200'),
      B('الاثنان 503', 'both of them 503'),
      B('الاثنان 200', 'both of them 200')
    ], B('إعادة التشغيل لا تصلح قاعدة غيرك. ولا تقل إنك جاهز.', 'A restart does not repair the database of somebody else. And do not say that you are ready.')),
    Q(B('`server.close()` لا تنتهي بعد آخر جواب بثوانٍ. لماذا؟', '`server.close()` does not finish for seconds after the last answer. Why?'), [
      B('اتصالات فارغة بقيت مفتوحة', 'empty connections were kept open'),
      B('الذاكرة تُنظف أولاً', 'the memory is cleaned first'),
      B('السجل لم يُكتب بعد', 'the log has not been written yet'),
      B('البواب يمنع الخادم من الإغلاق', 'the doorkeeper forbids the closing')
    ], B('تُحفظ ليُعاد استعمالها. ‏`closeIdleConnections` تغلقها.', 'They are kept to be used again. `closeIdleConnections` closes them.')),
    O(B('رتّب وقوف الخادم عند تحديثه.', 'Put in order how a server stops for an update.'), [
      B('تصل إشارة الوقوف', 'the signal to stop arrives'),
      B('‏`/ready` تجيب 503', '`/ready` answers 503'),
      B('لا اتصالات جديدة', 'no new connections are taken'),
      B('ينتهي من في الداخل', 'those inside finish'),
      B('تُغلق القاعدة والملفات', 'the database and the files are closed'),
      B('يخرج البرنامج', 'the program leaves')
    ], B('لو أغلقت القاعدة أولاً لفشل من في الداخل.', 'If the database were closed first, those inside would fail.'))
  ]
};
