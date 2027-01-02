// JavaScript week 14, day 4 — who is asking: tokens, 401 and 403, keys outside the code, why a page cannot keep a secret, CORS and the question before the question, and a shelf that comes from a server.
// Checked 2027-01-02 in Node 24, and in Edge with serve.mjs (port 8000) and the practice API (port 3900).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من يسأل؟', 'Who is asking?'),
  goal: B('تدخل إلى خدمة بمفتاح لا يظهر في الكود، وتعرف لماذا لا تحفظ الصفحة سراً، وتحل رسالة CORS من مكانها الصحيح.',
        'You get into a service with a key that is not in the code, know why a page cannot keep a secret, and solve a CORS message in the right place.'),
  learn: [
    L(B('من أنت؟ وهل هذا لك؟', 'Who are you? And is this for you?'),
      B('قائمة المنتجات للجميع. والمبيعات لهدى وحدها. لذلك يسأل الخادم سؤالين مختلفين، ولكل منهما رقم:\n\n| السؤال | إن كان الجواب لا | ماذا تفعل |\n| --- | --- | --- |\n| **من أنت؟** | `401` | أرسل المفتاح، أو جدّده |\n| **وهل هذا مسموح لك؟** | `403` | اطلب صلاحية. المفتاح نفسه لن ينفع |\n\nوالمفتاح يُرسل في معلومات السؤال، باسم `authorization`:\n\n```js\nawait fetch(`${BASE}/sales`, { headers: { authorization: `Bearer ${token}` } });\n```\n\nكلمة **Bearer** تعني «حامل»: من يحمل هذا الرمز يدخل، مثل تذكرة السينما. لا أحد يسأل عن اسمك. **فمن سرقه صار أنت.**\n\n**والأنواع التي ستقابلها:**\n\n| النوع | كيف يُرسل | ملاحظة |\n| --- | --- | --- |\n| مفتاح API | `authorization: Bearer …` أو اسم خاص مثل `x-api-key` | ثابت، إلى أن تلغيه |\n| اسم وكلمة سر | `authorization: Basic …` | الترميز base64، **وهو ليس تشفيراً** |\n| رمز مؤقت (OAuth) | `authorization: Bearer …` | ينتهي بعد ساعة مثلاً، ومعه رمز آخر لتجديده |\n\nمع الرمز المؤقت يأتي `401` في منتصف العمل وهو أمر عادي: جدّد **مرة واحدة**، وأعد السؤال **مرة واحدة**. وإن جاء `401` مرة أخرى فتوقف.\n\n**ولا تضعه في العنوان** (`?token=…`)، فالعناوين تُكتب في السجلات. بعض الخدمات لا تقبل غيره، وعندها لا تطبع العنوان في رسائل الخطأ.',
        'The list of products is for everybody. The sales are for Huda alone. So the server asks two different questions, and each has its number:\n\n| The question | If the answer is no | What you do |\n| --- | --- | --- |\n| **Who are you?** | `401` | send the key, or renew it |\n| **And are you allowed to do this?** | `403` | ask for permission. The same key will not help |\n\nThe key goes into the headers of the question, with the name `authorization`:\n\n```js\nawait fetch(`${BASE}/sales`, { headers: { authorization: `Bearer ${token}` } });\n```\n\nThe word **Bearer** means “the one who carries it”: who carries this token gets in, like a cinema ticket. Nobody asks for your name. **So who steals it is you.**\n\n**The kinds that you will meet:**\n\n| The kind | How it is sent | Note |\n| --- | --- | --- |\n| an API key | `authorization: Bearer …`, or a name such as `x-api-key` | it stays the same until you cancel it |\n| a name and a password | `authorization: Basic …` | written as base64, **which is no encryption** |\n| a token for a time (OAuth) | `authorization: Bearer …` | it ends after an hour, say, and comes with another one to renew it |\n\nWith a token for a time, a `401` in the middle of the work is normal: renew it **once**, and ask again **once**. If a `401` comes again, stop.\n\n**And do not put it into the address** (`?token=…`), as addresses are written into logs. Some services take nothing else, and then you do not print the address in your error messages.'),
      `import { BASE } from "./api.mjs";

const sales = async token => {
  const response = await fetch(\`\${BASE}/sales\`, { headers: token ? { authorization: \`Bearer \${token}\` } : {} });
  return \`\${response.status} \${await response.text()}\`;
};

console.log("nobody :", await sales());
console.log("Sami   :", await sales("practice-sami"));
console.log("Huda   :", await sales("practice-huda"));

const basic = Buffer.from("huda:tea-and-cake").toString("base64");
console.log("Basic  :", basic, "->", Buffer.from(basic, "base64").toString());   // anybody can read it`,
      B('نسيت كلمة `Bearer` والمسافة بعدها، والمفتاح صحيح، والجواب `401`. ولصقت المفتاح ومعه سطر جديد في آخره، والجواب `401` أيضاً. جرّب `token.trim()`.', 'You forgot the word `Bearer` and the space after it, the key is right, and the answer is `401`. Or the key was pasted with a new line at its end, and the answer is `401` too. Try `token.trim()`.'), { node: 1 }),
    L(B('المفتاح خارج الكود', 'The key stays out of the code'),
      B('```js\nconst token = "practice-huda";       // never like this\n```\n\nهذا السطر ينتقل إلى git، ثم إلى GitHub، ثم إلى كل من يفتح المشروع. والبرامج التي تبحث عن المفاتيح المنشورة تجدها خلال دقائق. **وحذف السطر لا يكفي:** التاريخ يحفظه. المفتاح المنشور يُلغى ويُصنع غيره، فوراً.\n\n**المكان الصحيح ملف `.env` بجانب البرنامج:**\n\n```text\nSHOP_TOKEN=practice-huda\n```\n\nو`.env` مكتوب في `.gitignore` **قبل** أول حفظ. وبجانبه ملف `.env.example` فيه الأسماء بلا قيم، ويُحفظ في git، ليعرف غيرك ما يحتاج إليه.\n\n**وكيف يصل إلى البرنامج؟** Node تقرؤه بلا أي مكتبة:\n\n```bash\nnode --env-file=.env sales.mjs\n```\n\nأو `process.loadEnvFile()` في أول البرنامج. ثم تجد القيمة في `process.env.SHOP_TOKEN`. وكل ما في `process.env` نص.\n\n**افحص في البداية، وليس عند الاستعمال.** برنامج يعمل ساعة ثم يكتشف أن المفتاح غائب أضاع ساعة:\n\n```js\nconst token = process.env.SHOP_TOKEN;\nif (!token) throw new Error("SHOP_TOKEN is missing. Copy .env.example to .env and fill it in.");\n```\n\n**ولا تطبع المفتاح أبداً.** حتى أثناء البحث عن خطأ. تريد أن تعرف أي مفتاح تستعمل؟ اطبع آخر أربعة أحرف.\n\nوفي n8n المكان الصحيح هو **Credentials**، وليس حقلاً في العقدة.',
        '```js\nconst token = "practice-huda";       // never like this\n```\n\nThis line goes into git, then to GitHub, and then to everybody who opens the project. Programs that look for published keys find them within minutes. **And taking the line out is not enough:** the history keeps it. A key that was published is cancelled, and a new one is made, at once.\n\n**The right place is a file `.env` next to the program:**\n\n```text\nSHOP_TOKEN=practice-huda\n```\n\nAnd `.env` is written in `.gitignore` **before** the first commit. Next to it there is a file `.env.example` with the names and no values, which is kept in git, so that others know what they need.\n\n**And how does it get into the program?** Node reads it with no library:\n\n```bash\nnode --env-file=.env sales.mjs\n```\n\nOr `process.loadEnvFile()` at the beginning of the program. Then the value is in `process.env.SHOP_TOKEN`. All that is in `process.env` is text.\n\n**Check at the start, and not when you use it.** A program that works for an hour and then finds that the key is missing has lost an hour:\n\n```js\nconst token = process.env.SHOP_TOKEN;\nif (!token) throw new Error("SHOP_TOKEN is missing. Copy .env.example to .env and fill it in.");\n```\n\n**And never print the key.** Not even while you look for a fault. Do you want to know which key is in use? Print its last four letters.\n\nIn n8n the right place is **Credentials**, and not a field of the node.'),
      `// .env (in this folder):   SHOP_TOKEN=practice-huda
import { BASE } from "./api.mjs";

process.loadEnvFile();                                   // reads .env
const token = process.env.SHOP_TOKEN;
if (!token) throw new Error("SHOP_TOKEN is missing. Copy .env.example to .env and fill it in.");
console.log("using the key that ends with", token.slice(-4));

const response = await fetch(\`\${BASE}/sales\`, { headers: { authorization: \`Bearer \${token}\` } });
console.log(response.status, await response.json());`,
      B('أضفت `.env` إلى `.gitignore` بعد أن حفظته مرة. ‏git ما زالت تتبعه. نفّذ `git rm --cached .env`، وألغِ المفتاح، فهو في التاريخ.', 'You added `.env` to `.gitignore` after it had been committed once. Git still follows it. Run `git rm --cached .env`, and cancel the key, as it is in the history.'), { node: 1, files: { '.env': 'SHOP_TOKEN=practice-huda\n' } }),
    L(B('الصفحة لا تحفظ سراً', 'A page cannot keep a secret'),
      B('سامي وضع مفتاح خدمة الرسائل في `app.js` لأن «الكود مضغوط ولا يُقرأ». بعد أسبوعين وصلت فاتورة بأربعين ألف رسالة.\n\n**كل ما يصل إلى متصفح الزائر يستطيع أن يقرأه.** الكود، والعناوين، والمعلومات المرسلة مع كل سؤال، كلها في `Network`. لا يوجد إخفاء، ولا ضغط، ولا `.env` ينفع: أداة البناء تكتب القيمة داخل الملف الذي ينزل.\n\n**الحل طرف في الوسط يحمل المفتاح:**\n\n```text\npage  ->  your own server, or an n8n webhook  ->  the service\n          (the key is here)\n```\n\nالصفحة تسأل خادمك بلا مفتاح: «أرسل رسالة للطلب 1042». والخادم يفحص، ثم يضيف المفتاح ويسأل الخدمة. والزائر لا يرى إلا سؤالاً صغيراً محدوداً.\n\n**والوسط ليس أنبوباً.** إن كان يرسل ما يأتيه كما هو، فأي زائر يستعمل مفتاحك من خلاله. لذلك:\n\n- يقبل الحد الأدنى: رقم الطلب، وليس نص الرسالة ورقم المستلم.\n- يفحص أن السائل له هذا الطلب.\n- يحدد عدد الأسئلة لكل زائر.\n\n**هل كل مفتاح سر؟** لا. بعض الخدمات تعطي مفتاحاً **عاماً** مخصصاً للصفحات، مثل مفاتيح الخرائط والمفتاح العام في شركات الدفع. الحماية هنا في مكان آخر: يعمل من موقعك فقط، أو يسمح بأقل القليل. اقرأ في الوثائق أيهما عندك: `publishable` أم `secret`؟',
        'Sami put the key of the message service into `app.js`, because “the code is squeezed and nobody can read it”. Two weeks later a bill came for forty thousand messages.\n\n**Everything that gets to the browser of a visitor can be read there.** The code, the addresses, and the headers of each question are all in `Network`. Hiding does not help, squeezing does not, and a `.env` does not either: the build tool writes the value into the file that is downloaded.\n\n**The cure is somebody in the middle who carries the key:**\n\n```text\npage  ->  your own server, or an n8n webhook  ->  the service\n          (the key is here)\n```\n\nThe page asks your server without a key: “send a message for order 1042”. The server checks, adds the key, and asks the service. The visitor sees only a small question with limits.\n\n**And the one in the middle is not a pipe.** If it sends on whatever comes, any visitor uses your key through it. So:\n\n- It takes as little as possible: the number of the order, and not the text and the phone number.\n- It checks that this order belongs to the one who asks.\n- It limits how many questions each visitor may ask.\n\n**Is each key a secret?** No. Some services give you a **public** key that is made for pages, such as those for maps, or the public key of a payment company. The protection is elsewhere: it works only from your site, or allows very little. Read in the documentation which one you have: `publishable` or `secret`?'),
      `// what any visitor can do with your page, in the console
const loadMessages = () => fetch("https://messages.example/v1/send", {
  headers: { authorization: "Bearer practice-secret-key" }
});

const source = loadMessages.toString();
const at = source.indexOf("Bearer");
console.log("found:", source.slice(at, source.indexOf('"', at)));

// what the page should send to the one in the middle instead
console.log(JSON.stringify({ order: 1042, message: "ready" }));`,
      B('«سأضع المفتاح مؤقتاً للتجربة». الصفحة المنشورة تُحفظ عند محركات البحث وفي ذاكرة المتصفحات. المؤقت ينشر السر كالدائم.', '“I will put the key there just for a trial.” A published page is kept by search engines and in the stores of browsers. For a while gives the secret away as well as for ever.'), { run: 'js' }),
    L(B('المتصفح يسأل الخادم: هل أسمح؟', 'The browser asks the server: may I?'),
      B('سؤالك يعمل في Node وفي `curl` وفي n8n. والسؤال نفسه في صفحة يعطي:\n\n```text\nAccess to fetch at \'http://localhost:3900/products\' from origin \'http://127.0.0.1:8000\'\nhas been blocked by CORS policy\n```\n\n**لا عطل هنا. هذا حارس في المتصفح.** كل صفحة لها **مصدر** (origin): البروتوكول والاسم والباب معاً. `http://localhost:8000` مصدر، و`http://localhost:3900` مصدر آخر. والصفحة لا **تقرأ** جواباً من مصدر آخر إلا إن قال ذلك الخادم إنه يسمح:\n\n```text\naccess-control-allow-origin: http://localhost:8000\n```\n\n**لماذا؟** أنت داخل حسابك في البنك، وفتحت صفحة غريبة في نافذة أخرى. بلا هذا الحارس تستطيع أن تسأل البنك باسمك وتقرأ رصيدك.\n\n**ومن يحل المشكلة؟ صاحب الخادم، دائماً:**\n\n| الخادم | الحل |\n| --- | --- |\n| لك | أضف مصدر صفحتك. وفي Webhook من n8n: ‏`Allowed Origins (CORS)` |\n| لغيرك، ويسمح للصفحات | اقرأ الوثائق، فقد تسجل موقعك عندهم |\n| لغيرك، ولا يسمح | الطرف في الوسط من الدرس السابق |\n\n**وما لا ينفع:**\n\n- ‏`mode: "no-cors"`: تختفي الرسالة، ويأتي جواب رقمه 0 وجسمه فارغ. لا تقرأ منه شيئاً.\n- إضافة للمتصفح تعطّل الحارس: تعمل عندك وحدك.\n- فتح الملف بنقرتين: مصدره `null`. شغّله من خادم كما فعلت منذ الأسبوع السادس.\n\n**ولا تظن أنه يحمي الخادم.** الحارس يمنع **قراءة الجواب**. وسؤال بسيط مثل نموذج يصل إلى الخادم ويُنفّذ، ولو ظهرت الرسالة الحمراء. جرّبه في التدريب العملي الخامس.',
        'Your question works in Node, in `curl` and in n8n. The same question in a page gives:\n\n```text\nAccess to fetch at \'http://localhost:3900/products\' from origin \'http://127.0.0.1:8000\'\nhas been blocked by CORS policy\n```\n\n**Nothing is broken here. This is a guard in the browser.** Each page has an **origin**: the protocol, the name and the door together. `http://localhost:8000` is one origin, and `http://localhost:3900` is another. A page may not **read** an answer from another origin, unless that server says that it is allowed:\n\n```text\naccess-control-allow-origin: http://localhost:8000\n```\n\n**Why?** You are logged in at your bank, and you opened a strange page in another tab. Without this guard it could ask the bank in your name and read how much you have.\n\n**And who solves it? The owner of the server, always:**\n\n| The server is | What to do |\n| --- | --- |\n| yours | add the origin of your page. In an n8n Webhook: `Allowed Origins (CORS)` |\n| somebody else\'s, and open to pages | read the documentation, as you may have to register your site |\n| somebody else\'s, and not open | the one in the middle, from the last lesson |\n\n**And what does not help:**\n\n- `mode: "no-cors"`: the message is gone, and an answer comes with the number 0 and an empty body. You can read nothing from it.\n- An extension that turns the guard off: it works for you alone.\n- Opening the file with a double click: its origin is `null`. Open it through a server, as you have done since week six.\n\n**And do not think that it protects the server.** The guard stops the **reading of the answer**. A simple question, like that of a form, gets to the server and is carried out, even if the red message shows. Try it in the fifth practice.'),
      `import { BASE } from "./api.mjs";

// Node has no guard: the answer comes, and we can look at the line that a browser looks at
const response = await fetch(\`\${BASE}/products\`);
const allowed = response.headers.get("access-control-allow-origin");
console.log(response.status, "allowed:", allowed);

const mayRead = page => {
  const { origin } = new URL(page);
  return \`\${origin} -> \${allowed === "*" || allowed === origin ? "may read" : "blocked"}\`;
};
console.log(mayRead("http://localhost:8000/products.html"));
console.log(mayRead("http://localhost:8000/deep/inside.html"));     // the path does not count
console.log(mayRead("http://127.0.0.1:8000/products.html"));        // the same computer, another name`,
      B('كتبت `access-control-allow-origin: http://localhost:8000/` بشرطة في آخرها، والصفحة ما زالت ممنوعة. المصدر بلا مسار وبلا شرطة، ويُقارن حرفاً بحرف.', 'You wrote `access-control-allow-origin: http://localhost:8000/` with a slash at the end, and the page is still blocked. An origin has no path and no slash, and is compared letter by letter.'), { node: 1 }),
    L(B('السؤال قبل السؤال', 'The question before the question'),
      B('فتحت `Network` لترى طلباً واحداً، فوجدت اثنين: `OPTIONS` ثم `POST`. الأول لم تكتبه أنت.\n\nبعض الأسئلة قد تغيّر شيئاً عند الخادم، فلا يكفي منع قراءة الجواب. لذلك يسأل المتصفح **أولاً**: «صفحة من هذا المصدر تريد أن ترسل `POST` ومعها `content-type` و`idempotency-key`. هل تسمح؟» هذا اسمه **preflight**. وإن لم يسمح الخادم لا يُرسل السؤال الحقيقي أبداً.\n\n| بلا سؤال قبله | يسبقه سؤال |\n| --- | --- |\n| `GET` و`POST` عاديان | `PATCH` و`PUT` و`DELETE` |\n| نموذج، أو نص عادي | `content-type: application/json` |\n| | أي معلومة تضيفها: `authorization`، `idempotency-key` |\n\nإذن **معظم أسئلة الـAPIs يسبقها سؤال**. والجواب المطلوب من الخادم على `OPTIONS`:\n\n```text\naccess-control-allow-origin: http://localhost:8000\naccess-control-allow-methods: GET, POST, PATCH, DELETE\naccess-control-allow-headers: content-type, authorization, idempotency-key\n```\n\n**وهذا يفسر أغرب الشكاوى:** «القراءة تعمل والإرسال لا». القراءة سؤال بسيط. والإرسال سبقه سؤال، والخادم لا يعرف `OPTIONS`، أو لم يذكر معلومة أضفتها أمس. اقرأ آخر الرسالة الحمراء، فهي تسمي الغائب: `Request header field x-shop is not allowed`.\n\n**وخادم يطلب الدخول لكل شيء** يرد على `OPTIONS` بـ`401`، فيفشل كل شيء. المتصفح لا يرسل مفتاحك مع هذا السؤال.\n\n**وفي الجواب أيضاً سطر ناقص أحياناً:** الصفحة تقرأ من معلومات الجواب القليل، مثل `content-type`. أما `location` و`retry-after` فتعود `null`، إلا إن سمح الخادم بـ`access-control-expose-headers`.',
        'You opened `Network` to see one request, and there are two: `OPTIONS` and then `POST`. You did not write the first.\n\nSome questions may change something at the server, so it is not enough to stop the reading of the answer. So the browser asks **first**: “A page from this origin wants to send a `POST` with `content-type` and `idempotency-key`. Is that allowed?” This is called a **preflight**. If the server does not allow it, the real question is never sent.\n\n| No question before | A question comes before |\n| --- | --- |\n| a plain `GET` or `POST` | `PATCH`, `PUT` and `DELETE` |\n| a form, or plain text | `content-type: application/json` |\n| | any header that you add: `authorization`, `idempotency-key` |\n\nSo **most questions to an API have one before them**. And this is what the server has to answer to `OPTIONS`:\n\n```text\naccess-control-allow-origin: http://localhost:8000\naccess-control-allow-methods: GET, POST, PATCH, DELETE\naccess-control-allow-headers: content-type, authorization, idempotency-key\n```\n\n**This explains the strangest complaints:** “reading works, and sending does not”. Reading is a simple question. The sending had one before it, and the server does not know `OPTIONS`, or does not name a header that you added yesterday. Read the end of the red message, as it names what is missing: `Request header field x-shop is not allowed`.\n\n**And a server that wants a login for everything** answers the `OPTIONS` with a `401`, and then nothing works. The browser does not send your key with this question.\n\n**Now and then a line is missing for the answer too:** a page can read only a few headers of an answer, such as `content-type`. But `location` and `retry-after` come back as `null`, unless the server allows them with `access-control-expose-headers`.'),
      `import { BASE } from "./api.mjs";

// we ask what a browser asks before it sends an order
const before = await fetch(\`\${BASE}/orders\`, { method: "OPTIONS" });
const list = name => (before.headers.get(name) ?? "").split(", ").map(text => text.toLowerCase());
const methods = list("access-control-allow-methods"), headers = list("access-control-allow-headers");

const simple = (method, type) => ["GET", "POST"].includes(method) && (!type || type === "text/plain");
function plan(method, wanted, type) {
  if (simple(method, type) && wanted.length === 0) return "sent at once";
  const all = type ? ["content-type", ...wanted] : wanted;
  const missing = [...(methods.includes(method.toLowerCase()) ? [] : [method]), ...all.filter(h => !headers.includes(h))];
  return missing.length ? \`OPTIONS, and then nothing: \${missing} is not allowed\` : "OPTIONS, and then sent";
}
console.log("GET            ", plan("GET", []));
console.log("POST, JSON     ", plan("POST", ["idempotency-key"], "application/json"));
console.log("GET, own header", plan("GET", ["x-shop"]));
console.log("PUT            ", plan("PUT", [], "application/json"));`,
      B('أضفت `cache-control` إلى كل سؤال «للاحتياط»، فصار أمام كل قراءة بسيطة سؤال آخر، والخادم لا يسمح بها. المعلومة الزائدة ليست بلا ثمن.', 'You added `cache-control` to each question “to be on the safe side”. Now each simple reading has another question before it, and the server does not allow it. A header more is not free.'), { node: 1 })
  ],
  practice: [
    P('انسخ `serve.mjs` و`products.html` من أسفل الصفحة إلى `week14`. شغّل `node api.mjs` في نافذة و`node serve.mjs` في أخرى، وافتح `http://localhost:8000/products.html`.', 'Copy `serve.mjs` and `products.html` from the bottom of the page into `week14`. Run `node api.mjs` in one window and `node serve.mjs` in another, and open `http://localhost:8000/products.html`.', 'خمسة منتجات، و`Decaf` مكتوب عندها `Sold out`. الرف جاء من الخادم.', 'Five products, and `Decaf` says `Sold out`. The shelf came from the server.'),
    P('أوقف `api.mjs` فقط وأعد تحميل الصفحة. ثم شغّله واضغط `Try again`.', 'Stop only `api.mjs` and load the page again. Then start it, and press `Try again`.', 'رسالة مفهومة وزر، ثم المنتجات الخمسة بلا إعادة تحميل.', 'A clear message and a button, and then the five products without loading the page again.'),
    P('افتح الصفحة نفسها بعنوان `http://127.0.0.1:8000/products.html` والكونسول مفتوح.', 'Open the same page as `http://127.0.0.1:8000/products.html`, with the console open.', '‏`blocked by CORS policy`. الجهاز نفسه، والاسم مختلف، فالمصدر مختلف.', '`blocked by CORS policy`. It is the same computer with another name, so it is another origin.'),
    P('من كونسول الصفحة السليمة (`localhost`) غيّر حالة طلب: `fetch("http://localhost:3900/orders/1001", { method: "PATCH", headers: { "content-type": "application/json" }, body: \'{"status":"paid"}\' })`، وانظر إلى نافذة الخادم.', 'From the console of the good page (`localhost`) change an order: `fetch("http://localhost:3900/orders/1001", { method: "PATCH", headers: { "content-type": "application/json" }, body: \'{"status":"paid"}\' })`, and look at the window of the server.', 'سطران: `OPTIONS /orders/1001 -> 204` ثم `PATCH /orders/1001 -> 200`.', 'Two lines: `OPTIONS /orders/1001 -> 204` and then `PATCH /orders/1001 -> 200`.'),
    P('من كونسول الصفحة الممنوعة (`127.0.0.1`) نفّذ: `fetch("http://localhost:3900/echo", { method: "POST", body: "hello" })`، وانظر إلى نافذة الخادم.', 'From the console of the blocked page (`127.0.0.1`) run: `fetch("http://localhost:3900/echo", { method: "POST", body: "hello" })`, and look at the window of the server.', 'رسالة حمراء في المتصفح، **و`POST /echo -> 200` عند الخادم**. وصل السؤال ونُفّذ، ومُنعت القراءة فقط.', 'A red message in the browser, **and `POST /echo -> 200` at the server**. The question arrived and was carried out, and only the reading was stopped.'),
    P('في n8n افتح عقدة Webhook، ثم `Options`، وأضف `Allowed Origins (CORS)`.', 'In n8n open a Webhook node, go to `Options`, and add `Allowed Origins (CORS)`.', 'حقل تكتب فيه مصدر موقعك. والقيمة `*` تعني: أي صفحة.', 'A field for the origin of your site. The value `*` means: any page.')
  ],
  drills: [
    D(B('اكتب `askAs(token, url)`: ترسل السؤال ومعه المفتاح بصيغة Bearer، بعد إزالة المسافات حوله. وتعيد `"ok"` أو `"log in"` مع 401 أو `"not allowed"` مع 403.', 'Write `askAs(token, url)`: it sends the question with the key as a Bearer token, without the spaces around it. It returns `"ok"`, or `"log in"` with a 401, or `"not allowed"` with a 403.'),
      `async function askAs(token, url) {
  const response = await fetch(url + "?token=" + token);
  return "ok";
}`,
      { test: `let sent;
globalThis.fetch = async (url, options = {}) => { const who = new Headers(options.headers).get("authorization"); sent = String(url); return new Response("", { status: { "Bearer huda": 200, "Bearer sami": 403 }[who] ?? 401 }); };
expect(await askAs("huda", "https://shop.example/sales"), "ok", "huda");
expect(sent, "https://shop.example/sales", "the address, without the key");
expect(await askAs(" huda\\n", "https://shop.example/sales"), "ok", "a key that was pasted with a new line");
expect(await askAs("sami", "https://shop.example/sales"), "not allowed", "sami");
expect(await askAs("nobody", "https://shop.example/sales"), "log in", "a wrong key");` },
      [B('‏`headers: { authorization: `Bearer ${token.trim()}` }`.', '`headers: { authorization: `Bearer ${token.trim()}` }`.'), B('افحص `response.status` مرتين قبل `return "ok"`.', 'Check `response.status` twice before the `return "ok"`.')],
      `async function askAs(token, url) {
  const response = await fetch(url, { headers: { authorization: \`Bearer \${token.trim()}\` } });
  if (response.status === 401) return "log in";
  if (response.status === 403) return "not allowed";
  return "ok";
}`),
    D(B('اكتب `sameOrigin(a, b)`: هل العنوانان من مصدر واحد؟', 'Write `sameOrigin(a, b)`: do the two addresses have the same origin?'),
      `function sameOrigin(a, b) {
  return new URL(a).hostname === new URL(b).hostname;
}`,
      { test: `const yes = (a, b) => expect(sameOrigin(a, b), true, a + "  and  " + b), no = (a, b) => expect(sameOrigin(a, b), false, a + "  and  " + b);
yes("https://shop.example/a", "https://shop.example/b?x=1#y");
yes("https://shop.example/", "https://shop.example:443/");
no("http://localhost:8000/", "http://localhost:3900/");
no("http://shop.example/", "https://shop.example/");
no("https://shop.example/", "https://api.shop.example/");` },
      [B('المصدر ثلاثة: البروتوكول والاسم والباب.', 'An origin is three things: the protocol, the name and the door.'), B('‏`new URL(a).origin` تجمعها، وتعرف أن 443 هو باب `https` المعتاد.', '`new URL(a).origin` puts them together, and knows that 443 is the usual door of `https`.')],
      `function sameOrigin(a, b) {
  return new URL(a).origin === new URL(b).origin;
}`),
    D(B('اكتب `needsPreflight(method, headers)`: هل يسأل المتصفح أولاً؟ نعم إن لم يكن الفعل `GET` أو `POST`، أو إن كان `content-type` هو JSON، أو إن وُجدت أي معلومة أخرى. والأسماء بأي حالة أحرف.', 'Write `needsPreflight(method, headers)`: does the browser ask first? Yes if the method is not `GET` or `POST`, if the `content-type` is JSON, or if there is any other header. The names come in small or capital letters.'),
      `function needsPreflight(method, headers) {
  return method !== "GET";
}`,
      { test: `const cases = [["GET", {}, false], ["POST", {}, false], ["DELETE", {}, true], ["PATCH", {}, true],
  ["POST", { "content-type": "text/plain" }, false], ["POST", { "Content-Type": "application/x-www-form-urlencoded" }, false],
  ["POST", { "Content-Type": "application/json" }, true], ["GET", { authorization: "Bearer x" }, true], ["POST", { "idempotency-key": "1" }, true]];
for (const [method, headers, want] of cases) expect(needsPreflight(method, headers), want, method + " " + JSON.stringify(headers));` },
      [B('حلقة أو `some` على `Object.entries(headers)`.', 'A loop, or `some`, over `Object.entries(headers)`.'), B('المسموح وحده: الاسم `content-type` والقيمة ليست JSON.', 'Only this is fine: the name is `content-type`, and the value is not JSON.')],
      `function needsPreflight(method, headers) {
  if (method !== "GET" && method !== "POST") return true;
  return Object.entries(headers).some(([name, value]) => name.toLowerCase() !== "content-type" || value.includes("json"));
}`),
    D(B('اكتب `createAsk(renew)`: تعيد دالة `ask(url)` تحفظ الرمز وترسله. لا رمز بعد؟ تأخذه من `await renew()`. وعند `401` تجدده **مرة واحدة** وتعيد السؤال مرة واحدة. وإن جاء `401` من جديد ترمي خطأ.', 'Write `createAsk(renew)`: it returns a function `ask(url)` which keeps the token and sends it. If there is none yet, it gets one from `await renew()`. With a `401` it renews it **once** and asks again once. If a `401` comes again, it throws an error.'),
      `function createAsk(renew) {
  return async function ask(url) {
    const token = await renew();
    const response = await fetch(url, { headers: { authorization: \`Bearer \${token}\` } });
    return response.json();
  };
}`,
      { test: `let good = "t1", renewed = 0, asked = 0;
globalThis.fetch = async (url, options) => { asked += 1; const ok = new Headers(options.headers).get("authorization") === "Bearer " + good; return Response.json(ok ? { fine: true } : { error: "who are you?" }, { status: ok ? 200 : 401 }); };
const ask = createAsk(async () => { renewed += 1; return "t" + renewed; });
expect(await ask("https://shop.example/a"), { fine: true }, "the first question");
await ask("https://shop.example/b");
expect([renewed, asked], [1, 2], "renewed and asked, after two questions");
good = "t2";
expect(await ask("https://shop.example/c"), { fine: true }, "the time of the token was over");
expect([renewed, asked], [2, 4], "renewed and asked, after that");
good = "never"; asked = 0;
let error; try { await ask("https://shop.example/d"); } catch (e) { error = e; }
assert(error, "a second 401 has to be thrown");
expect(asked, 2, "questions before giving up");` },
      [B('‏`let token;` خارج `ask` وداخل `createAsk`، ثم `token ??= await renew()`.', '`let token;` outside `ask` and inside `createAsk`, and then `token ??= await renew()`.'), B('اكتب دالة صغيرة ترسل، ونادها مرة، ثم مرة أخرى بعد التجديد إن كان الرقم 401.', 'Write a small function that sends. Call it once, and once more after the renewal if the number is 401.')],
      `function createAsk(renew) {
  let token;
  const send = url => fetch(url, { headers: { authorization: \`Bearer \${token}\` } });
  return async function ask(url) {
    token ??= await renew();
    let response = await send(url);
    if (response.status === 401) {
      token = await renew();
      response = await send(url);
    }
    if (!response.ok) throw new Error(\`\${response.status} for \${url}\`);
    return response.json();
  };
}`),
    D(B('رسائل الخطأ تذهب إلى السجل، وفيها عناوين قد تحمل مفاتيح. اكتب `safeUrl(address)`: تضع `hidden` مكان قيمة `token` و`key` و`api_key` إن وُجدت، وتترك الباقي.', 'Error messages go to the log, with addresses that may carry keys. Write `safeUrl(address)`: it puts `hidden` in place of the value of `token`, `key` and `api_key` if they are there, and leaves the rest.'),
      `function safeUrl(address) {
  return address.split("?")[0];
}`,
      { test: `expect(safeUrl("https://a.example/x?token=abc123&page=2"), "https://a.example/x?token=hidden&page=2", "token");
expect(safeUrl("https://a.example/x?page=2&api_key=abc&key=def"), "https://a.example/x?page=2&api_key=hidden&key=hidden", "api_key and key");
expect(safeUrl("https://a.example/x?page=2"), "https://a.example/x?page=2", "no key: nothing is added");` },
      [B('حلقة على الأسماء الثلاثة، مع `url.searchParams.has(name)`.', 'A loop over the three names, with `url.searchParams.has(name)`.'), B('‏`set` على اسم غائب تضيفه، لذلك تحتاج إلى `has`.', 'A `set` on a name that is missing adds it, and that is why you need the `has`.')],
      `function safeUrl(address) {
  const url = new URL(address);
  for (const name of ["token", "key", "api_key"]) {
    if (url.searchParams.has(name)) url.searchParams.set(name, "hidden");
  }
  return url.href;
}`)
  ],
  code: [
    C(B('‏`serve.mjs`: خادم الصفحات، كما في الأسبوع السادس', '`serve.mjs`: the server for your pages, as in week six'), `// node serve.mjs     then open http://localhost:8000/products.html      Ctrl+C ends it
import { createReadStream, existsSync } from "node:fs";
import { createServer } from "node:http";
import { basename, extname } from "node:path";
const kinds = { ".html": "text/html; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css" };
createServer((request, response) => {
  const name = basename(new URL(request.url, "http://localhost").pathname) || "index.html";   // only files of this folder
  const kind = kinds[extname(name)];
  if (kind === undefined || !existsSync(name)) return response.writeHead(404).end("There is no such file.");
  response.writeHead(200, { "content-type": kind, "cache-control": "no-store" });
  createReadStream(name).pipe(response);
}).listen(8000, () => console.log("http://localhost:8000/products.html"));`, { show: 1, lang: 'js' }),
    C(B('‏`products.html`: رف يأتي من الخادم، بحالاته الأربع', '`products.html`: a shelf that comes from a server, with its four states'), `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mokha Coffee</title>
<style>
  body { font: 1rem/1.5 system-ui, sans-serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; }
  li { display: flex; justify-content: space-between; padding: .5rem 0; border-bottom: 1px solid #ddd; }
</style>
<h1>Mokha Coffee</h1>
<p id="state" role="status">Loading the products…</p>
<button id="again" type="button" hidden>Try again</button>
<ul id="shelf"></ul>
<script type="module">
  const API = "http://localhost:3900", $ = id => document.getElementById(id);

  function draw(products) {
    $("shelf").replaceChildren(...products.map(product => {
      const row = document.createElement("li"), name = document.createElement("span"), price = document.createElement("span");
      name.textContent = product.name;
      price.textContent = product.stock === 0 ? "Sold out" : \`\${product.price} SAR\`;
      row.append(name, price);
      return row;
    }));
  }

  async function load() {
    $("again").hidden = true;
    $("state").textContent = "Loading the products…";
    try {
      const response = await fetch(\`\${API}/products\`, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(\`\${response.status} for \${response.url}\`);
      const products = await response.json();
      draw(products);
      $("state").textContent = products.length === 0 ? "Nothing is for sale today." : \`\${products.length} products\`;
    } catch (error) {
      console.error(error);                              // for you
      $("state").textContent = "We could not load the products. Please check your connection.";   // for the visitor
      $("again").hidden = false;
    }
  }
  $("again").addEventListener("click", load);
  load();
</script>
</html>`, { show: 1, lang: 'html' })
  ],
  words: [
    W('credential', 'ما يثبت من أنت: مفتاح أو كلمة سر', 'what proves who you are: a key or a password', 'Keep each credential out of the code.'),
    W('bearer token', 'رمز يدخل به من يحمله', 'a token that lets in whoever carries it', 'The bearer token goes in the headers.'),
    W('API key', 'رمز ثابت يعرّف برنامجك عند خدمة', 'a fixed code that tells a service who your program is', 'Cancel an API key that was published.'),
    W('origin', 'البروتوكول والاسم والباب معاً', 'the protocol, the name and the door together', 'The page and the API have different origins.'),
    W('CORS', 'إذن من الخادم لتقرأ صفحة من مصدر آخر جوابه', 'the permission of a server for pages from another origin to read its answer', 'CORS is solved at the server.'),
    W('preflight', 'سؤال يرسله المتصفح قبل السؤال الحقيقي', 'a question that the browser sends before the real one', 'The preflight uses OPTIONS.')
  ],
  read: [
    R('MDN: Cross-Origin Resource Sharing (CORS)', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS', 'اقرأ البداية و`Simple requests` و`Preflighted requests`.', 'Read the beginning, `Simple requests` and `Preflighted requests`.'),
    R('Node.js: environment variables', 'https://nodejs.org/api/environment_variables.html', 'ملفات `.env` في Node: كيف تُكتب وكيف تُقرأ.', 'The files `.env` in Node: how they are written and how they are read.')
  ],
  challenge: B('أضف إلى `products.html` خانة بحث ترسل `q` إلى الخادم حين يُضغط زر، وأربع حالات واضحة: تحميل، وخطأ مع زر، ولا نتائج، ونتائج. ثم صفحة ثانية `sales.html` تطلب الرمز من هدى في حقل كلمة سر، وتستعمله لسؤال `/sales`، ولا تحفظه في أي مكان. اختبرها برمز سامي أيضاً: رسالة `403` مختلفة عن رسالة `401`.',
        'Give `products.html` a search field that sends `q` to the server when a button is pressed, with four clear states: loading, an error with a button, no results, and results. Then make a second page `sales.html` which asks Huda for the token in a password field, uses it to ask `/sales`, and keeps it nowhere. Try it with the token of Sami too: the message for a `403` is not the one for a `401`.'),
  quiz: [
    T(B('أي رقم يعني «أعرف من أنت، وهذا ليس لك»؟', 'Which number means “I know who you are, and this is not for you”?'), ['403'], B('أما 401 فتعني أن الخادم لا يعرفك بعد، والمفتاح غائب أو انتهى.', 'A 401 means that the server does not know you yet: the key is missing or its time is over.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst url = new URL("https://shop.example:8443/orders?page=2");\nconsole.log(url.origin);\n```', 'What is printed?\n\n```js\nconst url = new URL("https://shop.example:8443/orders?page=2");\nconsole.log(url.origin);\n```'), ['https://shop.example:8443'], B('المصدر بروتوكول واسم وباب، بلا مسار وبلا شرطة في آخره.', 'An origin is a protocol, a name and a door, with no path and no slash at its end.'), {}),
    T(B('أي فعل يستعمله المتصفح في السؤال الذي يسبق السؤال الحقيقي؟', 'Which method does the browser use for the question before the real one?'), ['OPTIONS'], B('يسأل به هل الفعل والمعلومات مسموحة، قبل أن يرسل شيئاً يغيّر.', 'It asks if the method and the headers are allowed, before it sends anything that changes things.'), {}),
    Q(B('السؤال يعمل في n8n، وفي الصفحة `blocked by CORS`. من يستطيع حل ذلك؟', 'A question works in n8n, and in the page it is `blocked by CORS`. Who can solve it?'), [
      B('صاحب الخادم', 'the owner of the server'),
      B('الزائر من إعدادات المتصفح', 'the visitor, in the browser settings'),
      B('‏`mode: "no-cors"` في الصفحة', '`mode: "no-cors"` in the page'),
      B('مفتاح API أقوى من الحالي', 'an API key that is stronger')
    ], B('الخادم هو الذي يعلن أي مصدر يقرأ. وn8n بلا هذا الحارس.', 'It is the server that names the origins which may read. And n8n has no such guard.')),
    Q(B('نشرت مفتاحاً سرياً على GitHub وحذفته بعد دقيقة. ماذا تفعل؟', 'You published a secret key on GitHub and took it out a minute later. What do you do?'), [
      B('ألغيه وأصنع غيره', 'cancel it and make a new one'),
      B('لا شيء، فقد حُذف', 'nothing, as it is gone'),
      B('أجعل المستودع خاصاً', 'make the repository private'),
      B('أغيّر اسم المتغير', 'give the variable another name')
    ], B('دقيقة تكفي البرامج التي تبحث عنها، والتاريخ ما زال يحفظه.', 'A minute is enough for the programs that look for keys, and the history still has it.')),
    Q(B('أين تضع مفتاح خدمة رسائل تستعملها صفحة موقعك؟', 'A page of your site uses a message service. Where does the key go?'), [
      B('عند خادم أو n8n في الوسط', 'with a server or n8n in the middle'),
      B('في ملف `.env` مع أداة البناء', 'in a `.env` file, with a build tool'),
      B('في `localStorage` عند الزائر', 'in the `localStorage` of the visitor'),
      B('في `app.js` بعد ضغط الكود', 'in `app.js`, with the code squeezed')
    ], B('كل ما يصل إلى المتصفح يُقرأ. وأداة البناء تكتب القيمة في الملف.', 'All that gets to the browser can be read. And a build tool writes the value into the file.')),
    Q(B('ظهرت رسالة CORS حمراء على `POST` بسيط. هل وصل السؤال إلى الخادم؟', 'A simple `POST` gives a red CORS message. Did the question get to the server?'), [
      B('نعم، ومُنعت قراءة الجواب فقط', 'yes, and only the reading was stopped'),
      B('لا، منعه المتصفح قبل الإرسال', 'no, the browser stopped it before sending'),
      B('لا، رفضه الخادم بـ403', 'no, the server refused it with a 403'),
      B('نعم، وسيُعاد تلقائياً بعد قليل', 'yes, and it is sent again by itself soon')
    ], B('النموذج والنص العادي لا يسبقهما سؤال. لذلك لا يحمي هذا الحارس خادمك.', 'A form and a plain text have no question before them. So this guard does not protect your server.')),
    Q(B('قراءة المنتجات تعمل، وإرسال الطلب يُمنع، من الصفحة نفسها. ما السبب الأقرب؟', 'From the same page, reading the products works and sending an order is blocked. What is the most likely reason?'), [
      B('الخادم لا يجيب عن `OPTIONS` كما يجب', 'the server does not answer `OPTIONS` as it should'),
      B('الصفحة فُتحت بنقرتين، ومصدرها الآن `null`', 'the page was opened with a double click, and its origin is now `null`'),
      B('المتصفح يسمح بسؤال واحد فقط لكل صفحة', 'the browser allows one question for each page'),
      B('‏JSON الطلب أطول مما يقبله المتصفح', 'the JSON of the order is longer than a browser takes')
    ], B('‏JSON يسبقها سؤال، والقراءة البسيطة لا. ولو كان المصدر هو السبب لفشلت الاثنتان.', 'JSON has a question before it, and a plain reading has none. If the origin were the reason, both would fail.')),
    O(B('رتّب ما يحدث حين ترسل صفحة طلباً بـJSON إلى مصدر آخر.', 'Put in order what happens when a page sends an order as JSON to another origin.'), [
      B('الصفحة تنادي `fetch`', 'the page calls `fetch`'),
      B('المتصفح يرسل `OPTIONS`', 'the browser sends `OPTIONS`'),
      B('الخادم يعلن ما يسمح به', 'the server says what it allows'),
      B('المتصفح يرسل `POST`', 'the browser sends the `POST`'),
      B('الصفحة تقرأ الجواب', 'the page reads the answer')
    ], B('كتبت أنت السطر الأول والأخير، والمتصفح فعل ما بينهما.', 'You wrote the first and the last, and the browser did what is between them.'))
  ]
};
