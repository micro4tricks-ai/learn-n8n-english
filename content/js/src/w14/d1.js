// JavaScript week 14, day 1 — a question and an answer: what fetch sends and gets, the parts of an address, building addresses without glue, the Response object, and why a 404 is not an error for fetch.
// Checked 2027-01-02 in Node 24 and Edge, against the practice API of the week (files.js).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('سؤال وجواب', 'A question and an answer'),
  goal: B('تسأل خادماً من برنامجك، وتبني العنوان بلا لصق، وتعرف من الرقم كيف سار الأمر قبل أن تقرأ الجواب.',
        'You ask a server from your program, build the address without glue, and know from a number how it went before you read the answer.'),
  learn: [
    L(B('سؤال يذهب، وجواب يعود', 'A question goes out, and an answer comes back'),
      B('قائمة منتجات هدى مكتوبة في `data.js`. غيّرت السعر في برنامج المحاسبة، والصفحة ما زالت تعرض القديم. **القائمة يجب أن تأتي من مكان واحد، وكل برنامج يسأله.**\n\nهذا المكان اسمه **خادم** (server): برنامج يعمل دائماً وينتظر الأسئلة. والذي يسأل اسمه **عميل** (client): صفحة، أو برنامج Node، أو n8n. والطريقة المتفق عليها بين البرامج اسمها **API**.\n\n| السؤال (request) | الجواب (response) |\n| --- | --- |\n| ماذا تريد: `GET` يعني «أعطني» | رقم يقول كيف سار الأمر: `200` |\n| من أين: العنوان | معلومات عن الجواب: نوعه، تاريخه |\n| معلومات عن السائل | الجواب نفسه، وغالباً JSON |\n\n**هذا الأسبوع لك متجر تسأله.** انسخ `api.mjs` من أسفل الصفحة إلى مجلد `week14`. إنه خادم صغير على جهازك، بلا إنترنت وبلا حساب. اسم جهازك من داخله `localhost`، و`3900` رقم الباب الذي ينتظر عنده.\n\n```bash\nnode api.mjs\n```\n\nافتح في المتصفح `http://localhost:3900/products`. ترى القائمة كنص، وترى السؤال مكتوباً في الطرفية.\n\n**ومن برنامجك** الدالة هي `fetch`، وفيها انتظاران:\n\n```js\nconst response = await fetch("http://localhost:3900/products");\nconst products = await response.json();\n```\n\nالأول ينتهي حين يصل **أول الجواب**: الرقم والمعلومات. والثاني حين يصل **كله** ويُقرأ كـJSON. قائمة كبيرة تصل أجزاءً، فقد يطول الثاني.\n\nالسطر الأول في المثال يفتح المتجر داخل برنامجك، فتكفيك نافذة واحدة.',
        'Huda\'s list of products is written in `data.js`. The price was changed in the accounting program, and the page still shows the old one. **The list has to come from one place, and every program asks there.**\n\nThat place is called a **server**: a program that is always running and waits for questions. The one who asks is called a **client**: a page, a Node program, or n8n. And the way that programs agreed on is called an **API**.\n\n| The question (request) | The answer (response) |\n| --- | --- |\n| what you want: `GET` means “give me” | a number that says how it went: `200` |\n| from where: the address | facts about the answer: its kind, its date |\n| facts about the one who asks | the answer itself, mostly JSON |\n\n**This week you have a shop to ask.** Copy `api.mjs` from the bottom of the page into a folder `week14`. It is a small server on your own computer, without internet and without an account. From the inside, your computer is called `localhost`, and `3900` is the number of the door where it waits.\n\n```bash\nnode api.mjs\n```\n\nOpen `http://localhost:3900/products` in the browser. You see the list as text, and the question is written in the terminal.\n\n**And from your program** the function is `fetch`, with two waits:\n\n```js\nconst response = await fetch("http://localhost:3900/products");\nconst products = await response.json();\n```\n\nThe first ends when the **beginning of the answer** is there: the number and the facts. The second ends when **all of it** is there and was read as JSON. A large list comes in parts, so the second may take longer.\n\nThe first line in the example opens the shop inside your program, so one window is enough.'),
      `import { BASE } from "./api.mjs";        // the practice shop: copy it from this page first

const response = await fetch(\`\${BASE}/products\`);
console.log(response.status, response.headers.get("content-type"));

const products = await response.json();
for (const p of products) console.log(p.name.padEnd(14), p.price, p.stock === 0 ? "sold out" : "");`,
      B('نسيت `await` قبل `response.json()`، فصار `products` وعداً. ورسالة الخطأ: `products is not iterable`. كل `fetch` فيها انتظاران.', 'The `await` before `response.json()` is missing, so `products` is a promise. The error says: `products is not iterable`. Each `fetch` has two waits.'), { node: 1 }),
    L(B('العنوان، قطعة قطعة', 'The address, part by part'),
      B('`http://localhost:3900/orders?status=paid&page=2#top`\n\nيبدو سطراً واحداً، وفيه ست قطع. والدالة `new URL` تفصلها لك:\n\n| القطعة | هنا | المعنى |\n| --- | --- | --- |\n| `protocol` | `http:` | كيف نتكلم. على الإنترنت `https:`، وهي مشفّرة |\n| `hostname` | `localhost` | أي جهاز |\n| `port` | `3900` | أي باب في الجهاز. إن لم يُكتب: 443 مع `https` |\n| `pathname` | `/orders` | أي شيء عند هذا الخادم |\n| `search` | `?status=paid&page=2` | تفاصيل السؤال |\n| `hash` | `#top` | مكان داخل الصفحة. **لا يُرسل إلى الخادم أبداً** |\n\n**المسار مع الفعل اسمه نقطة نهاية** (endpoint): ‏`GET /orders` واحدة، و`GET /orders/1001` أخرى. وثائق أي API قائمة من هذه النقاط.\n\n**وما بعد علامة الاستفهام** أزواج: اسم يساوي قيمة، وبينها `&`. اقرأها من `url.searchParams`:\n\n- ‏`get("status")` تعطي القيمة، أو `null` إن لم توجد.\n- ‏`getAll("city")` تعطي مصفوفة، فقد يتكرر الاسم.\n- **كل قيمة نص.** الرقم 2 يصل `"2"`، فحوّله.\n\n**متى المسار ومتى الاستفهام؟** الشيء نفسه في المسار: `/orders/1001`. وطريقة العرض بعد الاستفهام: المدفوع فقط، الصفحة الثانية.',
        '`http://localhost:3900/orders?status=paid&page=2#top`\n\nIt looks like one line, and it has six parts. `new URL` takes them apart for you:\n\n| The part | Here | What it means |\n| --- | --- | --- |\n| `protocol` | `http:` | how we talk. On the internet it is `https:`, which is encrypted |\n| `hostname` | `localhost` | which computer |\n| `port` | `3900` | which door of the computer. If it is not written: 443 with `https` |\n| `pathname` | `/orders` | which thing at this server |\n| `search` | `?status=paid&page=2` | the details of the question |\n| `hash` | `#top` | a place inside the page. **It is never sent to the server** |\n\n**A path together with what you want is an endpoint:** `GET /orders` is one, and `GET /orders/1001` is another. The documentation of an API is a list of these.\n\n**After the question mark** there are pairs: a name equals a value, with `&` between them. Read them from `url.searchParams`:\n\n- `get("status")` gives the value, or `null` if there is none.\n- `getAll("city")` gives an array, as a name may come more than once.\n- **Each value is a text.** The number 2 arrives as `"2"`, so turn it into a number.\n\n**When the path, and when the question mark?** The thing itself is in the path: `/orders/1001`. How you want to see things comes after the question mark: only the paid ones, the second page.'),
      `const url = new URL("http://localhost:3900/orders?status=paid&page=2&city=RYD&city=JED#top");

for (const part of ["protocol", "hostname", "port", "pathname", "search", "hash"]) {
  console.log(part.padEnd(9), url[part]);
}
console.log(url.searchParams.get("page") + 1);              // 21: a text
console.log(Number(url.searchParams.get("page")) + 1);
console.log(url.searchParams.getAll("city"), url.searchParams.get("name"));`,
      B('لا تضع اسم عميل ولا جواله ولا كلمة سر في العنوان. العنوان يُحفظ في سجل المتصفح، وفي سجلات كل خادم يمر به.', 'Put no name, phone number or password of a customer into an address. Addresses are kept in the history of the browser, and in the logs of each server on the way.'), { run: 'js' }),
    L(B('لا تلصق العناوين بيدك', 'Do not glue addresses by hand'),
      B('سامي كتب البحث هكذا، وعمل شهراً كاملاً:\n\n```js\nfetch(`${BASE}/products?q=${word}&max=50`)\n```\n\nثم بحث عميل عن `salt & pepper`. العلامة `&` تبدأ زوجاً جديداً، فوصل إلى الخادم `q = "salt "` وشيء غريب اسمه `pepper`. **القيمة كسرت العنوان.** ومثلها `#`، فكل ما بعدها لا يُرسل، و`+` تصير مسافة.\n\n**العلاج أداتان:**\n\n```js\nconst url = new URL("/products", BASE);\nurl.searchParams.set("q", word);\nurl.searchParams.set("max", 50);\nconst response = await fetch(url);\n```\n\n‏`searchParams` تحوّل كل حرف خطر إلى رمز آمن، وتصل القيمة كما كتبها العميل. و`fetch` تقبل الكائن `url` مباشرة. ولديك تفاصيل كثيرة في كائن؟ ‏`new URLSearchParams({ q: word, max: 50 })` تصنعها دفعة واحدة.\n\n**وفي المسار** استعمل `encodeURIComponent`: لو كان الرقم `a/b` صار `a%2Fb` بدل أن يصير مجلدين.\n\n**وفي `new URL(path, base)` فخ الشرطة الأولى.** كثير من الـAPIs عنوانها الأساسي فيه مسار، مثل `https://api.example.com/v2/`:\n\n| `path` | `base` | النتيجة |\n| --- | --- | --- |\n| `orders` | `…/v2/` | `…/v2/orders` ✓ |\n| `/orders` | `…/v2/` | `…/orders` ✗ ضاعت `v2` |\n| `orders` | `…/v2` | `…/orders` ✗ ضاعت `v2` |\n\n**القاعدة:** الأساس ينتهي بشرطة، والمسار لا يبدأ بها.',
        'Sami wrote the search like this, and it worked for a whole month:\n\n```js\nfetch(`${BASE}/products?q=${word}&max=50`)\n```\n\nThen a customer searched for `salt & pepper`. The sign `&` begins a new pair, so the server got `q = "salt "` and something strange called `pepper`. **The value broke the address.** So does a `#`, as nothing after it is sent, and a `+` becomes a space.\n\n**Two tools cure it:**\n\n```js\nconst url = new URL("/products", BASE);\nurl.searchParams.set("q", word);\nurl.searchParams.set("max", 50);\nconst response = await fetch(url);\n```\n\n`searchParams` turns each dangerous letter into a safe sign, and the value arrives as the customer wrote it. `fetch` takes the object `url` as it is. Are there many details in an object? `new URLSearchParams({ q: word, max: 50 })` makes them in one go.\n\n**In the path** use `encodeURIComponent`: a number like `a/b` becomes `a%2Fb`, and not two folders.\n\n**And `new URL(path, base)` has a trap: the first slash.** Many APIs have a base address with a path in it, such as `https://api.example.com/v2/`:\n\n| `path` | `base` | The result |\n| --- | --- | --- |\n| `orders` | `…/v2/` | `…/v2/orders` ✓ |\n| `/orders` | `…/v2/` | `…/orders` ✗ the `v2` is lost |\n| `orders` | `…/v2` | `…/orders` ✗ the `v2` is lost |\n\n**The rule:** the base ends with a slash, and the path does not begin with one.'),
      `const word = "salt & pepper #1";
const glued = new URL(\`https://api.example.com/v2/products?q=\${word}&max=50\`);
console.log("glued :", [...glued.searchParams]);

const built = new URL("products", "https://api.example.com/v2/");
built.searchParams.set("q", word);
built.searchParams.set("max", 50);
console.log("built :", [...built.searchParams]);
console.log(built.href);

// the first slash, and v2 is gone
console.log(new URL("/orders", "https://api.example.com/v2/").href);
console.log(new URL("orders", "https://api.example.com/v2/").href);`,
      B('‏`params.set("status", undefined)` ترسل الكلمة `undefined`. أضف التفاصيل الموجودة فقط.', '`params.set("status", undefined)` sends the word `undefined`. Add only the details that are there.'), { run: 'js' }),
    L(B('الجواب صندوق، وليس البيانات', 'The answer is a box, and not the data'),
      B('ما تعيده `fetch` كائن اسمه **Response**. فيه ما يلزم لتقرر قبل أن تقرأ:\n\n| | ماذا يقول |\n| --- | --- |\n| `response.status` | الرقم: `200`، `404`، `503` |\n| `response.ok` | `true` إن كان الرقم من 200 إلى 299 |\n| `response.headers.get("…")` | معلومة واحدة، أو `null`. والاسم بأي حالة أحرف |\n| `response.url` | العنوان الأخير، فقد يحوّلك الخادم إلى غيره |\n| `response.redirected` | هل حُوّلت؟ |\n\n**ثم تقرأ الجسم بإحدى هذه، وكلها وعود:**\n\n- ‏`json()`: يُقرأ كـJSON ويصير كائناً.\n- ‏`text()`: نص كما هو. الأنسب حين تبحث عن خطأ.\n- ‏`blob()`: ملف، مثل صورة أو PDF.\n\n**الجسم يُقرأ مرة واحدة.** هو مثل شريط يمر أمامك. القراءة الثانية ترمي `TypeError`. من أراد النص والكائن معاً يقرأ `text()`، ثم يحوّل بـ`JSON.parse`.\n\n**وتستطيع أن تصنع `Response` بيدك**، كما في المثال. هذا ينفع في التجارب: دالة تجيب كأنها خادم، بلا شبكة. وسترى ذلك في تدريبات هذا الأسبوع.',
        'What `fetch` gives you is an object called a **Response**. It has what you need to decide before you read:\n\n| | What it says |\n| --- | --- |\n| `response.status` | the number: `200`, `404`, `503` |\n| `response.ok` | `true` if the number is from 200 to 299 |\n| `response.headers.get("…")` | one fact, or `null`. Capital letters do not matter in the name |\n| `response.url` | the last address, as a server may send you on to another one |\n| `response.redirected` | were you sent on? |\n\n**Then you read the body with one of these, and they are all promises:**\n\n- `json()`: it is read as JSON and becomes an object.\n- `text()`: the text as it is. This is best when you look for a fault.\n- `blob()`: a file, such as a picture or a PDF.\n\n**The body can be read once.** It is like a tape that runs past you. A second reading throws a `TypeError`. If you want the text and the object, read `text()` and then use `JSON.parse`.\n\n**And you can make a `Response` by hand**, as in the example. It helps in trials: a function that answers as if it were a server, with no network. You will meet it in the drills of this week.'),
      `// a function that answers like a server: no network is needed
const fakeFetch = async path => path === "/products/house"
  ? Response.json({ name: "House blend", price: 25 })
  : Response.json({ error: "no such product" }, { status: 404 });

(async () => {
  const good = await fakeFetch("/products/house");
  console.log(good.status, good.ok, good.headers.get("Content-Type"));
  console.log(await good.json());
  try { await good.json(); } catch (error) { console.log("a second time:", error.name); }

  const bad = await fakeFetch("/products/tea");
  console.log(bad.status, bad.ok, await bad.text());
})();`,
      B('كتبت `console.log(await response.text())` لترى الجواب، ثم `response.json()` في السطر التالي، فتعطّل ما كان يعمل. القراءة الأولى أخذت الجسم.', 'You added `console.log(await response.text())` to see the answer, and the next line with `response.json()` stopped working. The first reading took the body.'), { run: 'js' }),
    L(B('‏404 ليس خطأ عند `fetch`', 'A 404 is no error for `fetch`'),
      B('هذا أشهر فخ في `fetch`. صفحة تعرض `undefined SAR` منذ يومين، ولا خطأ في الكونسول:\n\n```js\nconst response = await fetch(`${BASE}/products/tea`);\nconst product = await response.json();\nconsole.log(`${product.price} SAR`);          // undefined SAR\n```\n\nالخادم قال `404: no such product`. و`fetch` راضية: **سألت، ووصل جواب.** هي لا ترمي خطأ إلا حين **لا يصل جواب أصلاً**.\n\nلذلك يأتي فحص بين الانتظارين، في كل مرة:\n\n```js\nif (!response.ok) throw new Error(`${response.status} for ${response.url}`);\n```\n\nولأنه «في كل مرة»، اكتبه مرة واحدة:\n\n```js\nasync function getJson(url) {\n  const response = await fetch(url);\n  if (!response.ok) throw new Error(`${response.status} for ${response.url}`);\n  return response.json();\n}\n```\n\nمن هنا لا تكتب `fetch` وحدها في برنامجك. كل سؤال يمر من `getJson`، وحين تضيف غداً المهلة والإعادة تضيفها في مكان واحد.\n\n**والعنوان في الرسالة مهم.** ‏«404» وحدها تعني ساعة من البحث. و«404 for …/products/tea» تعني دقيقة.',
        'This is the best-known trap of `fetch`. For two days a page has been showing `undefined SAR`, and the console has no error:\n\n```js\nconst response = await fetch(`${BASE}/products/tea`);\nconst product = await response.json();\nconsole.log(`${product.price} SAR`);          // undefined SAR\n```\n\nThe server said `404: no such product`. And `fetch` is content: **you asked, and an answer came.** It throws an error only when **no answer comes at all**.\n\nSo there is a check between the two waits, each time:\n\n```js\nif (!response.ok) throw new Error(`${response.status} for ${response.url}`);\n```\n\nAnd because it is “each time”, write it once:\n\n```js\nasync function getJson(url) {\n  const response = await fetch(url);\n  if (!response.ok) throw new Error(`${response.status} for ${response.url}`);\n  return response.json();\n}\n```\n\nFrom now on, no `fetch` stands alone in your program. Each question goes through `getJson`, and when you add the time limit and the second try tomorrow, you add them in one place.\n\n**And the address in the message matters.** “404” alone means an hour of searching. “404 for …/products/tea” means a minute.'),
      `import { BASE } from "./api.mjs";

const silent = await (await fetch(\`\${BASE}/products/tea\`)).json();
console.log(\`\${silent.price} SAR\`);   // undefined SAR, and no error

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(\`\${response.status} for \${response.url}\`);
  return response.json();
}

console.log((await getJson(\`\${BASE}/products/yirga\`)).price, "SAR");
try { await getJson(\`\${BASE}/products/tea\`); }
catch (error) { console.log(error.message); }

try { await getJson("http://localhost:3999/products"); }  // nobody is at this door
catch (error) { console.log(error.name + ":", error.message); }`,
      B('‏`response.status === 200` أضيق من اللازم: إنشاء طلب يجيب بـ201، والحذف بـ204، وكلاهما نجاح. استعمل `response.ok`.', '`response.status === 200` is too narrow: a new order answers with 201 and a removal with 204, and both went well. Use `response.ok`.'), { node: 1 })
  ],
  practice: [
    P('انسخ `api.mjs`، وشغّله بـ`node api.mjs`، وافتح في المتصفح `/products` ثم `/orders/1001` ثم `/tea`.', 'Copy `api.mjs`, start it with `node api.mjs`, and open `/products`, then `/orders/1001`, then `/tea` in the browser.', 'ثلاثة أجوبة في المتصفح، وثلاثة أسطر في الطرفية، آخرها ينتهي بـ`404`.', 'Three answers in the browser and three lines in the terminal. The last ends with `404`.'),
    P('والصفحة مفتوحة على `/products`، افتح أدوات المطور ثم `Network` وأعد التحميل، واضغط على السؤال. اقرأ `Headers` ثم `Response`.', 'With `/products` open, open the developer tools, go to `Network`, load the page again and press the question. Read `Headers` and then `Response`.', 'الفعل `GET`، والرقم `200`، و`content-type: application/json`، ثم القائمة نفسها.', 'The method `GET`, the number `200`, `content-type: application/json`, and then the list itself.'),
    P('اكتب `orders.mjs` يطبع عدد الطلبات المدفوعة من `/orders?status=paid`. الرقم في `total`.', 'Write `orders.mjs`, which prints how many orders are paid, from `/orders?status=paid`. The number is in `total`.', 'الرقم `16`.', 'The number `16`.'),
    P('اطبع اسم أول عميل في كل صفحة من الصفحات الخمس للطلبات، بـ`URLSearchParams` وليس باللصق.', 'Print the name of the first customer on each of the five pages of orders, with `URLSearchParams` and not with glue.', 'خمسة أسماء: `Reem`، `Maha`، `Reem`، `Maha`، `Reem`.', 'Five names: `Reem`, `Maha`, `Reem`, `Maha`, `Reem`.'),
    P('اسأل `/old-products`، واطبع `status` و`redirected` و`url`.', 'Ask `/old-products`, and print `status`, `redirected` and `url`.', '‏`200 true` والعنوان ينتهي بـ`/products`. حُوّلت دون أن تكتب شيئاً.', '`200 true`, and the address ends with `/products`. You were sent on without writing anything.'),
    P('أوقف الخادم بـCtrl+C، وشغّل `orders.mjs` بعنوان مكتوب بيدك بدل سطر `import`.', 'Stop the server with Ctrl+C, and run `orders.mjs` with an address written by hand in place of the `import` line.', '‏`TypeError: fetch failed`، وتحتها `ECONNREFUSED`. هنا فقط ترمي `fetch` خطأ.', '`TypeError: fetch failed`, and below it `ECONNREFUSED`. Only here does `fetch` throw an error.')
  ],
  drills: [
    D(B('أكمل `getJson`: تسأل، وترمي خطأ فيه الرقم والعنوان إن لم ينجح السؤال، وإلا تعيد البيانات.', 'Complete `getJson`: it asks, throws an error with the number and the address if it did not go well, and otherwise returns the data.'),
      `async function getJson(url) {
  const response = await fetch(url);
  return response.json();
}`,
      { test: `const asked = [];
globalThis.fetch = async url => { asked.push(String(url)); return String(url).endsWith("house") ? Response.json({ price: 25 }) : Response.json({ error: "no" }, { status: 404 }); };
expect(await getJson("https://shop.example/products/house"), { price: 25 }, "a good answer");
let error;
try { await getJson("https://shop.example/products/tea"); } catch (e) { error = e; }
assert(error, "a 404 has to throw an error");
assert(error.message.includes("404") && error.message.includes("/products/tea"), "the message has the number and the address, and not: " + error.message);` },
      [B('الفحص بين السطرين: `if (!response.ok) …`.', 'The check goes between the two lines: `if (!response.ok) …`.'), B('الرسالة: `${response.status} for ${url}`.', 'The message: `${response.status} for ${url}`.')],
      `async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(\`\${response.status} for \${url}\`);
  return response.json();
}`),
    D(B('اكتب `searchUrl(base, filters)`: تعيد نص العنوان لـ`products` تحت `base`، ومعه كل تفصيل له قيمة. ما كانت قيمته `undefined` أو `""` لا يُضاف.', 'Write `searchUrl(base, filters)`: it returns the address of `products` under `base` as a text, with each filter that has a value. Those with `undefined` or `""` are left out.'),
      `function searchUrl(base, filters) {
  return \`\${base}products?q=\${filters.q}&max=\${filters.max}\`;
}`,
      { test: `const read = text => { const url = new URL(text); return [url.origin + url.pathname, Object.fromEntries(url.searchParams)]; };
expect(read(searchUrl("https://api.example.com/v2/", { q: "salt & pepper", max: 50 })), ["https://api.example.com/v2/products", { q: "salt & pepper", max: "50" }], "salt & pepper");
expect(read(searchUrl("https://api.example.com/v2/", { q: "", max: undefined })), ["https://api.example.com/v2/products", {}], "filters without a value");
expect(read(searchUrl("https://api.example.com/", { max: 0 })), ["https://api.example.com/products", { max: "0" }], "zero is a value");` },
      [B('‏`new URL("products", base)`، بلا شرطة في البداية.', '`new URL("products", base)`, with no slash in front.'), B('حلقة على `Object.entries(filters)`، والشرط: ليس `undefined` وليس `""`. الصفر قيمة.', 'A loop over `Object.entries(filters)`, with the condition: not `undefined` and not `""`. Zero is a value.')],
      `function searchUrl(base, filters) {
  const url = new URL("products", base);
  for (const [name, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") url.searchParams.set(name, value);
  }
  return url.href;
}`),
    D(B('اكتب `readFilters(address)`: تأخذ عنوان صفحة وتعيد `{ status, page, cities }`. الغائب: `status` تكون `null`، و`page` تكون 1، و`cities` مصفوفة فارغة.', 'Write `readFilters(address)`: it takes the address of a page and returns `{ status, page, cities }`. If they are missing, `status` is `null`, `page` is 1 and `cities` is an empty array.'),
      `function readFilters(address) {
  const params = new URL(address).searchParams;
  return { status: params.get("status"), page: params.get("page"), cities: params.get("city") };
}`,
      { test: `expect(readFilters("https://shop.example/orders?status=paid&page=3&city=RYD&city=JED"), { status: "paid", page: 3, cities: ["RYD", "JED"] }, "all of them");
expect(readFilters("https://shop.example/orders"), { status: null, page: 1, cities: [] }, "none of them");` },
      [B('القيم نصوص: `Number(…)`.', 'The values are texts: `Number(…)`.'), B('‏`params.get("page") ?? 1`، و`getAll` للمدن.', '`params.get("page") ?? 1`, and `getAll` for the cities.')],
      `function readFilters(address) {
  const params = new URL(address).searchParams;
  return { status: params.get("status"), page: Number(params.get("page") ?? 1), cities: params.getAll("city") };
}`),
    D(B('هذه الدالة تطبع الجواب الخام ثم تعيد البيانات، وتتعطل لأن الجسم يُقرأ مرتين. أصلحها، واترك سطر `seen.push`.', 'This function keeps the raw answer and then returns the data, and it breaks, as the body is read twice. Repair it, and keep the line with `seen.push`.'),
      `const seen = [];
async function getLogged(url) {
  const response = await fetch(url);
  seen.push(await response.text());
  return response.json();
}`,
      { test: `const asked = [];
globalThis.fetch = async url => { asked.push(String(url)); return Response.json({ id: 1001, name: "Reem" }); };
expect(await getLogged("https://shop.example/orders/1001"), { id: 1001, name: "Reem" }, "the data");
expect(seen, ['{"id":1001,"name":"Reem"}'], "the raw text that was kept");
expect(asked.length, 1, "questions to the server");` },
      [B('اقرأ النص مرة واحدة واحفظه في متغير.', 'Read the text once and keep it in a variable.'), B('‏`JSON.parse(text)` تصنع الكائن من النص.', '`JSON.parse(text)` makes the object from the text.')],
      `const seen = [];
async function getLogged(url) {
  const response = await fetch(url);
  const text = await response.text();
  seen.push(text);
  return JSON.parse(text);
}`),
    D(B('اكتب `getProducts(base, ids)`: تسأل عن كل منتج **في الوقت نفسه** من `products/<id>`، وتعيد من وُجد منها فقط بترتيب `ids`. ‏404 تعني أنه غير موجود، وأي رقم سيئ آخر خطأ يُرمى.', 'Write `getProducts(base, ids)`: it asks for each product **at the same time**, from `products/<id>`, and returns only those that were found, in the order of `ids`. A 404 means that there is none, and any other bad number is thrown as an error.'),
      `async function getProducts(base, ids) {
  const found = [];
  for (const id of ids) {
    const response = await fetch(base + "products/" + id);
    found.push(await response.json());
  }
  return found;
}`,
      { test: `let open = 0, most = 0; const asked = [];
globalThis.fetch = async url => {
  asked.push(String(url)); open += 1; most = Math.max(most, open);
  await new Promise(ready => setTimeout(ready, 20)); open -= 1;
  const id = decodeURIComponent(String(url).split("/").pop());
  if (id === "broken") return Response.json({ error: "oops" }, { status: 500 });
  return id === "tea" ? Response.json({ error: "no such product" }, { status: 404 }) : Response.json({ id });
};
expect(await getProducts("https://shop.example/", ["house", "tea", "a/b"]), [{ id: "house" }, { id: "a/b" }], "house, tea and a/b");
expect(asked.at(-1), "https://shop.example/products/a%2Fb", "the address of a/b");
expect(most, 3, "questions at the same time");
let error; try { await getProducts("https://shop.example/", ["house", "broken"]); } catch (e) { error = e; }
assert(error?.message.includes("500"), "a 500 has to be thrown, with its number");` },
      [B('‏`Promise.all(ids.map(async id => { … }))`، و`encodeURIComponent(id)` في المسار.', '`Promise.all(ids.map(async id => { … }))`, and `encodeURIComponent(id)` in the path.'), B('عند 404 أعد `null`، ثم رشّح في النهاية.', 'Return `null` for a 404, and filter at the end.')],
      `async function getProducts(base, ids) {
  const answers = await Promise.all(ids.map(async id => {
    const response = await fetch(\`\${base}products/\${encodeURIComponent(id)}\`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(\`\${response.status} for \${id}\`);
    return response.json();
  }));
  return answers.filter(product => product !== null);
}`)
  ],
  code: [
    C(B('‏`api.mjs`: متجر التدريب لهذا الأسبوع. انسخه إلى مجلد `week14`', '`api.mjs`: the practice shop of this week. Copy it into a folder `week14`'), `// api.mjs: a small shop API to practise with. It lives in memory: each start is a new day.
//   node api.mjs                     in a window of its own; it shows each question that comes. Ctrl+C ends it
//   import { BASE } from "./api.mjs"  inside a program: the shop opens with it, and closes with it
// How it is built is the subject of week 18. Use it this week as you use any API: from outside.
import { createServer } from "node:http";
export const BASE = "http://localhost:3900";

const products = [
  { id: "house", name: "House blend", price: 25, stock: 40 }, { id: "yirga", name: "Yirgacheffe", price: 30, stock: 12 },
  { id: "decaf", name: "Decaf", price: 28, stock: 0 }, { id: "grinder", name: "Brava grinder", price: 420, stock: 3 },
  { id: "box", name: "Gift box", price: 150, stock: 9 }
];
const orders = Array.from({ length: 47 }, (_, i) => ({
  id: 1001 + i, name: ["Reem", "Fahad", "Maha", "Abu Ali"][i % 4], status: ["new", "paid", "shipped"][i % 3], total: 50 + i * 7 % 90
}));
const keys = new Map(), seen = new Map();
let window = { start: 0, used: 0 };
const wait = ms => new Promise(ready => { const timer = setTimeout(ready, ms); if (!import.meta.main) timer.unref(); });
const findOrder = id => orders.find(order => order.id === Number(id));
const no = (status, error, more) => ({ status, body: { error, ...more } });

// [method, path, what it does]. \`a\` has: id, query, body (from JSON), headers, and what the client is called
const routes = [
  ["GET", "/products", a => ({ body: products.filter(p => p.name.toLowerCase().includes((a.query.get("q") ?? "").toLowerCase()) && p.price <= Number(a.query.get("max") ?? Infinity)) })],
  ["GET", "/products/:id", a => { const p = products.find(p => p.id === a.id); return p ? { body: p } : no(404, "no such product"); }],
  ["GET", "/orders", a => {
    const size = Math.min(Number(a.query.get("size") ?? 10), 20), page = Number(a.query.get("page") ?? 1), status = a.query.get("status");
    const all = orders.filter(order => !status || order.status === status);
    return { body: { orders: all.slice((page - 1) * size, page * size), page, pages: Math.ceil(all.length / size), total: all.length } };
  }],
  ["GET", "/orders/:id", a => { const order = findOrder(a.id); return order ? { body: order } : no(404, "no such order"); }],
  ["POST", "/orders", a => {
    const fields = {}, product = products.find(p => p.id === a.body?.product), bags = a.body?.bags;
    if (!a.body?.name) fields.name = "is missing";
    if (!product) fields.product = "is not sold here";
    if (!Number.isInteger(bags) || bags < 1) fields.bags = "must be a whole number from 1";
    if (Object.keys(fields).length) return no(422, "please correct the order", { fields });
    const key = a.headers["idempotency-key"], text = JSON.stringify(a.body), before = keys.get(key);
    if (before) return before.text === text ? before.answer : no(409, "this key came with a different order");
    const order = { id: orders.at(-1).id + 1, name: a.body.name, status: "new", total: product.price * bags };
    orders.push(order);
    const answer = { status: 201, headers: { location: \`/orders/\${order.id}\` }, body: order };
    if (key) keys.set(key, { text, answer });
    return answer;
  }],
  ["PATCH", "/orders/:id", a => { const order = findOrder(a.id); if (!order) return no(404, "no such order"); if (!["new", "paid", "shipped"].includes(a.body?.status)) return no(422, "please correct the order", { fields: { status: "must be new, paid or shipped" } }); order.status = a.body.status; return { body: order }; }],
  ["DELETE", "/orders/:id", a => { const i = orders.findIndex(order => order.id === Number(a.id)); if (i < 0) return no(404, "no such order"); orders.splice(i, 1); return { status: 204 }; }],
  ["GET", "/sales", a => {                                                 // only for those who may see it
    const who = { "Bearer practice-huda": "owner", "Bearer practice-sami": "staff" }[a.headers.authorization];
    if (!who) return { ...no(401, "who are you?"), headers: { "www-authenticate": "Bearer" } };
    return who === "owner" ? { body: { orders: orders.length, sales: orders.reduce((sum, order) => sum + order.total, 0) } } : no(403, "this is only for the owner");
  }],
  ["GET", "/busy", a => {                                                  // two times busy, and then fine; then again
    const n = (seen.get(a.who) ?? 0) + 1; seen.set(a.who, n % 3);
    return n < 3 ? { ...no(503, "busy, please try later"), headers: { "retry-after": "1" } } : { body: { fine: true, tries: n } };
  }],
  ["GET", "/limited", () => {                                              // five questions in two seconds
    if (Date.now() - window.start > 2000) window = { start: Date.now(), used: 0 };
    window.used += 1;
    return window.used <= 5 ? { body: { left: 5 - window.used } } : { ...no(429, "too many questions"), headers: { "retry-after": "2" } };
  }],
  ["GET", "/slow", async a => { await wait(Number(a.query.get("ms") ?? 3000)); return { body: { done: true } }; }],
  ["GET", "/down", () => ({ status: 502, html: "<html><h1>Bad gateway</h1></html>" })],
  ["GET", "/repair", () => ({ html: "<!doctype html><h1>We are back soon</h1>" })],       // 200, and not JSON
  ["GET", "/cut", () => ({ cut: true })],                                   // the line breaks in the middle
  ["GET", "/old-products", () => ({ status: 301, headers: { location: "/products" } })],
  ["POST", "/echo", a => ({ body: { type: a.headers["content-type"] ?? null, length: a.text.length, text: a.text } })]
];

const server = createServer(async (request, response) => {
  const url = new URL(request.url, BASE), [, first, id] = url.pathname.split("/");
  let text = ""; for await (const part of request) text += part;
  const allowed = { "access-control-allow-origin": "http://localhost:8000", "access-control-allow-headers": "content-type, authorization, idempotency-key", "access-control-allow-methods": "GET, POST, PATCH, DELETE" };
  const send = (status, headers, body) => { response.writeHead(status, { ...allowed, ...headers }).end(body); if (import.meta.main && first !== "favicon.ico") console.log(\`\${request.method} \${request.url} -> \${status}\`); };
  if (request.method === "OPTIONS") return send(204, {});
  const fits = routes.filter(([, path]) => path === \`/\${first}\${id === undefined ? "" : "/:id"}\`), route = fits.find(([method]) => method === request.method);
  let answer, body;
  try { body = text && (request.headers["content-type"] ?? "").includes("json") ? JSON.parse(text) : undefined; }
  catch { answer = no(400, "this is not JSON"); }
  answer ??= route ? await route[2]({ id, query: url.searchParams, headers: request.headers, body, text, who: url.searchParams.get("who") ?? "" }) : fits.length ? no(405, "not with this method") : no(404, "no such address");
  if (answer.cut) return request.socket.destroy();
  if (answer.html) return send(answer.status ?? 200, { "content-type": "text/html; charset=utf-8", ...answer.headers }, answer.html);
  send(answer.status ?? 200, { ...(answer.body ? { "content-type": "application/json" } : {}), ...answer.headers }, answer.body && JSON.stringify(answer.body));
});
await new Promise((ready, failed) => {
  server.once("error", error => error.code === "EADDRINUSE" && !import.meta.main ? ready() : failed(error));   // it is open in another window: use that one
  server.listen(3900, "localhost", ready);
});
if (import.meta.main) console.log(\`The shop is open: \${BASE}/products\`);
else { server.unref(); server.on("connection", socket => socket.unref()); }`, { show: 1, lang: 'js' }),
    C(B('اسأل، وافحص، واقرأ', 'Ask, check, read'), `// use this in place of a bare fetch
export async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(\`\${response.status} for \${response.url}\`);
  return response.json();
}

// const url = new URL("orders", "https://api.example.com/v2/");   // the base ends with a slash
// url.searchParams.set("status", "paid");
// const page = await getJson(url);`, { node: 1 })
  ],
  words: [
    W('request', 'سؤال يُرسل إلى خادم', 'a question that is sent to a server', 'Each request has a method and an address.'),
    W('server', 'برنامج ينتظر الأسئلة ويجيب', 'a program that waits for questions and answers', 'The server answers on port 3900.'),
    W('client', 'البرنامج الذي يسأل', 'the program that asks', 'A page and n8n are both clients.'),
    W('endpoint', 'فعل ومسار عند خادم، له عمل واحد', 'a method and a path at a server, with one job', 'GET /orders is the endpoint for the list.'),
    W('query string', 'التفاصيل بعد علامة الاستفهام', 'the details after the question mark', 'The page number is in the query string.'),
    W('base URL', 'بداية العنوان المشتركة بين كل الأسئلة', 'the beginning that all addresses share', 'The base URL ends with a slash.')
  ],
  read: [
    R('MDN: Using the Fetch API', 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', 'اقرأ البداية وفحص حالة الجواب، واترك الباقي لبقية الأسبوع.', 'Read the beginning and the part about checking the status, and leave the rest for the other days.'),
    R('MDN: What is a URL?', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL', 'قطع العنوان بصورة توضيحية.', 'The parts of an address, with a picture.')
  ],
  challenge: B('اكتب `shop.mjs`: يأخذ كلمة بحث وأعلى سعر من سطر الأوامر (`node shop.mjs blend 50`)، ويسأل المتجر، ويطبع جدولاً مرتباً: الاسم والسعر والمتوفر. بلا نتائج يقول ذلك بوضوح، والخادم المغلق له رسالة مفهومة وليس أثر خطأ طويلاً. جرّبه بكلمة فيها `&`.',
        'Write `shop.mjs`: it takes a word and a highest price from the command line (`node shop.mjs blend 50`), asks the shop, and prints a neat table with the name, the price and the stock. With no results it says so clearly, and a closed server gets a message that people understand, and not a long stack trace. Try it with a word that has an `&`.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst url = new URL("/orders", "https://api.example.com/v2/");\nconsole.log(url.pathname);\n```', 'What is printed?\n\n```js\nconst url = new URL("/orders", "https://api.example.com/v2/");\nconsole.log(url.pathname);\n```'), ['/orders'], B('الشرطة الأولى تعيد المسار إلى البداية، فتضيع `v2`.', 'The first slash sets the path back to the start, so the `v2` is lost.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst params = new URLSearchParams("page=2&size=10");\nconsole.log(params.get("page") + 1);\n```', 'What is printed?\n\n```js\nconst params = new URLSearchParams("page=2&size=10");\nconsole.log(params.get("page") + 1);\n```'), ['21'], B('كل قيمة في العنوان نص، والنص مع 1 يلتصق.', 'Each value in an address is a text, and a text with a 1 is glued on.'), {}),
    T(B('أي خاصية للجواب تكون `true` للأرقام من 200 إلى 299؟ أكمل: `response.____`', 'Which property of the response is `true` for the numbers from 200 to 299? Complete: `response.____`'), ['ok'], B('أوسع من المقارنة بـ200 وحدها، فالـ201 والـ204 نجاح.', 'It is wider than comparing with 200 alone, as 201 and 204 went well too.'), {}),
    Q(B('الخادم أجاب بـ404. ماذا تفعل `fetch`؟', 'The server answers with 404. What does `fetch` do?'), [
      B('تعطيك الجواب كالمعتاد', 'gives you the response as usual'),
      B('ترمي خطأ اسمه `NotFound`', 'throws an error called `NotFound`'),
      B('تعيد `null` بدل الجواب', 'returns `null` in place of it'),
      B('تسأل الخادم مرة أخرى', 'asks the server once more')
    ], B('وصل جواب، فهي راضية. الفحص بـ`response.ok` عملك أنت.', 'An answer came, so it is content. To check `response.ok` is your job.')),
    Q(B('لماذا في `fetch` انتظاران؟', 'Why are there two waits with `fetch`?'), [
      B('بداية الجواب تصل قبل الجسم', 'the beginning of the answer comes before the body'),
      B('الأول للسؤال عن الإذن، والثاني للسؤال نفسه', 'the first asks for permission, and the second asks the question'),
      B('الأول يفتح الملف على القرص، والثاني يغلقه', 'the first opens a file on the disk, and the second closes it'),
      B('لأن كل سؤال يُرسل مرتين للأمان', 'because each question is sent twice, to be safe')
    ], B('الرقم والمعلومات أولاً، فتستطيع أن تقرر قبل أن تقرأ الباقي.', 'The number and the facts come first, so you can decide before you read the rest.')),
    Q(B('عميل بحث عن `A&B` ولم يجد شيئاً، والمنتج موجود. ما السبب الأقرب؟', 'A customer searched for `A&B` and found nothing, and the product exists. What is the most likely reason?'), [
      B('القيمة لُصقت في العنوان', 'the value was glued into the address'),
      B('الخادم لا يقبل الأحرف الكبيرة', 'the server takes no capital letters'),
      B('البحث يحتاج إلى ثلاثة أحرف', 'a search needs three letters'),
      B('الجواب قُرئ مرتين', 'the answer was read twice')
    ], B('‏`&` بدأت زوجاً جديداً، فوصل `A` فقط. استعمل `searchParams`.', 'The `&` began a new pair, so only `A` arrived. Use `searchParams`.')),
    Q(B('أين تضع «الطلبات المدفوعة فقط» في العنوان؟', 'Where in the address do you put “only the paid orders”?'), [
      '`/orders?status=paid`',
      '`/orders#status=paid`',
      '`/paid=true/orders`',
      '`/orders&status=paid`'
    ], B('الشيء في المسار، وطريقة العرض بعد علامة الاستفهام. وما بعد `#` لا يُرسل.', 'The thing is in the path, and how to see it comes after the question mark. What follows a `#` is not sent.')),
    Q(B('ظهر `TypeError: fetch failed` ولا يوجد رقم. ماذا تعرف؟', 'You see `TypeError: fetch failed`, and there is no number. What do you know?'), [
      B('لم يصل جواب', 'no answer came'),
      B('الصفحة غير موجودة', 'the page does not exist'),
      B('الجواب ليس JSON', 'the answer is not JSON'),
      B('الخادم رفض السؤال', 'the server said no')
    ], B('الرقم يأتي مع الجواب. هنا الخادم مغلق، أو العنوان خطأ، أو الشبكة مقطوعة.', 'A number comes with an answer. Here the server is closed, the address is wrong, or the network is down.')),
    O(B('رتّب ما يحدث في `getJson`.', 'Put in order what happens in `getJson`.'), [
      B('يُرسل السؤال', 'the question is sent'),
      B('يصل الرقم والمعلومات', 'the number and the facts arrive'),
      B('نفحص `response.ok`', 'we check `response.ok`'),
      B('يصل الجسم كله', 'the whole body arrives'),
      B('يصير النص كائناً', 'the text becomes an object')
    ], B('الفحص في الوسط: نعرف بالفشل قبل أن نقرأ البيانات.', 'The check is in the middle: we know of a failure before we read any data.'))
  ]
};
