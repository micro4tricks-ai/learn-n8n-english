// Python week 15, day 5 — fetch: what "later" means, await, reading an answer and its errors, sending to n8n, CORS, and the four states of a page that loads.
// Checked 2026-12-29 in Chromium with two local servers: an answer with no CORS header is refused by the browser while a plain POST still reached the other server; 404 raises no error;
// an HTML answer gives SyntaxError; AbortSignal.timeout gives TimeoutError. n8n 2.42.5: the Webhook node answers every origin until "Allowed Origins (CORS)" is set.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const JS = (task, starter, check, hints, solution, opts) => Object.assign(D(task, starter, check, hints, solution, opts), { kind: 'js' });
module.exports = {
  title: B('جلب البيانات وإرسالها: fetch', 'Getting and sending data: fetch'),
  goal: B('تجلب الصفحة بياناتها من خدمة، وترسل إلى n8n، وتعرف ما تعرضه أثناء الانتظار وعند الخطأ.',
    'The page gets its data from a service, sends to n8n, and knows what to show while it waits and when something goes wrong.'),
  learn: [
    L(B('لاحقاً: الوعد و`await`', 'Later: the promise and `await`'),
      B('في بايثون `requests.get(url)` تتوقف حتى يصل الجواب. ولو توقفت JavaScript في المتصفح لتجمدت الصفحة كلها: لا ضغطة ولا تمرير.\n\nلذلك ما يحتاج وقتاً يعود فوراً بـ **وعد** (Promise): كائن يقول «سيكون هنا ناتج لاحقاً». و`await` تنتظر الناتج، وتترك الصفحة تعمل في أثناء ذلك.\n\n- `await` تُكتب داخل دالة أمامها `async`.\n- والدالة `async` تعيد وعداً **دائماً**، ولو كتبت `return 5`. فمن يناديها يكتب `await` أيضاً.\n- الوعد إما **يتحقق** بقيمة، أو **يُرفض** بخطأ. ومع `await` يصير الرفض خطأً عادياً يمسكه `try`.\n\n**نسيان `await` أكثر خطأ اليوم.** لا تظهر رسالة، بل قيم غريبة: `[object Promise]` في الصفحة، أو `undefined` لأنك قرأت حقلاً من الوعد نفسه.\n\nوستجد في كود قديم `.then((x) => ...)` و`.catch(...)`. هو المعنى نفسه بصورة أخرى.',
        'In Python, `requests.get(url)` stops until the answer comes. If JavaScript stopped in the browser, the whole page would freeze: no press and no scrolling.\n\nSo what needs time comes back at once with a **promise**: an object that says “there will be a result here later”. `await` waits for the result, and lets the page work in the meantime.\n\n- `await` is written inside a function with `async` before it.\n- An `async` function **always** returns a promise, even if you write `return 5`. So who calls it writes `await` too.\n- A promise is either **fulfilled** with a value or **rejected** with an error. With `await`, a rejection becomes a normal error that a `try` catches.\n\n**Forgetting an `await` is the most common mistake of today.** No message shows, but odd values do: `[object Promise]` in the page, or `undefined`, as you read a field of the promise itself.\n\nIn old code you will find `.then((x) => ...)` and `.catch(...)`. It is the same meaning in another form.'),
      `const wait = (ms, value) => new Promise((done) => setTimeout(() => done(value), ms));

async function getOrder(id) {               // it looks like a slow service
  await wait(50);
  if (id > 100) throw new Error("no order " + id);
  return { id, customer: "Sara" };
}

async function main() {
  console.log("1 before");
  const order = await getOrder(7);
  console.log("3 after:", order.customer);

  const forgot = getOrder(7);               // no await
  console.log(String(forgot), forgot.customer);        // → [object Promise] undefined

  try {
    await getOrder(999);
  } catch (error) {
    console.log("caught:", error.message);             // → caught: no order 999
  }
}

main();
console.log("2 the page goes on");`,
      B('`try { getOrder(999); } catch ...` دون `await`: الخطأ يقع بعد أن تنتهي `try`، فلا يمسكه أحد، ويظهر في Console باسم `Uncaught (in promise)`.', '`try { getOrder(999); } catch ...` with no `await`: the error comes after the `try` has ended, nobody catches it, and it shows in the Console as `Uncaught (in promise)`.'),
      { run: 'js' }),
    L(B('طلب واحد مكتوب جيداً', 'One request, written well'),
      B('`fetch(url)` تعمل على مرحلتين: `await` الأولى حتى يصل رأس الجواب، والثانية حتى يُقرأ جسمه:\n\n```\nconst response = await fetch(url);\nconst data = await response.json();\n```\n\n**ثلاث طرق للفشل، ولكل منها شكل:**\n\n| ما حدث | ما تراه |\n|---|---|\n| لا إنترنت، أو الخادم متوقف، أو المتصفح منع القراءة | خطأ `TypeError: Failed to fetch` |\n| الخادم أجاب 404 أو 500 | **لا خطأ!** و`response.ok` هي `false` |\n| الجواب صفحة HTML لا JSON | خطأ `SyntaxError: Unexpected token \'<\'` |\n\nالصف الثاني هو الفخ. هي مثل `requests` تماماً دون `raise_for_status()`. فاكتب السطر بنفسك:\n\n`if (!response.ok) throw new Error("HTTP " + response.status);`\n\n**ولا مهلة في `fetch`**، فقد تنتظر دقائق. أضفها: `fetch(url, { signal: AbortSignal.timeout(8000) })`، وعند انتهائها يأتي خطأ اسمه `TimeoutError`.\n\nوابنِ العنوان بـ `URLSearchParams` كما فعلت أمس، لا بلصق النصوص.',
        '`fetch(url)` works in two steps: the first `await` is until the head of the answer comes, and the second until its body is read:\n\n```\nconst response = await fetch(url);\nconst data = await response.json();\n```\n\n**Three ways to fail, each with its own form:**\n\n| What happened | What you see |\n|---|---|\n| no internet, the server is down, or the browser refused the reading | an error `TypeError: Failed to fetch` |\n| the server answered 404 or 500 | **no error!** and `response.ok` is `false` |\n| the answer is an HTML page and not JSON | an error `SyntaxError: Unexpected token \'<\'` |\n\nThe second row is the trap. It is just like `requests` with no `raise_for_status()`. So write the line yourself:\n\n`if (!response.ok) throw new Error("HTTP " + response.status);`\n\n**`fetch` has no time limit**, so it may wait for minutes. Add one: `fetch(url, { signal: AbortSignal.timeout(8000) })`, and when it is over there is an error named `TimeoutError`.\n\nBuild the address with `URLSearchParams`, as you did yesterday, and not by sticking texts together.'),
      `async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

const box = document.querySelector("#weather");
const params = new URLSearchParams({
  latitude: 24.71, longitude: 46.68, current: "temperature_2m,wind_speed_10m", timezone: "Asia/Riyadh",
});

async function show() {
  box.textContent = "Loading…";
  try {
    const data = await getJson("https://api.open-meteo.com/v1/forecast?" + params);
    box.textContent = \`Riyadh now: \${data.current.temperature_2m} °C, wind \${data.current.wind_speed_10m} km/h\`;
  } catch (error) {
    box.textContent = "The weather did not load. Check your connection and press again.";
    console.log("weather failed: " + error.message);
  }
}

document.querySelector("button").addEventListener("click", show);
show();`,
      B('عرض `error.message` للمستخدم. `Failed to fetch` لا تعني له شيئاً. قل له ما يفعل، واكتب التفاصيل في Console لك أنت.', 'Showing `error.message` to the user. `Failed to fetch` means nothing to them. Tell them what to do, and write the details in the Console for yourself.'),
      { run: 'js', html: '<p id="weather" role="status"></p><button type="button">Again</button>' }),
    L(B('CORS: لماذا يعمل في بايثون ولا يعمل هنا', 'CORS: why it works in Python and not here'),
      B('العنوان نفسه يعمل في بايثون وفي شريط العنوان، وفي صفحتك يقول:\n\n> `blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present`\n\n**السبب:** المتصفح مفتوح على بريدك وبنكك أيضاً. ولو قرأت أي صفحة جواب أي موقع، لقرأت صفحة خبيثة بريدك. فالقاعدة: الكود يقرأ من **أصله** فقط (البروتوكول والاسم والمنفذ)، إلا إذا قال الموقع الآخر في رأس جوابه إنه يسمح.\n\nفمن يصلحه؟ **الخادم الآخر**، لا أنت. وليس في JavaScript سطر يلغيه.\n\n**ما الذي تفعله؟**\n\n- خدمة عامة تسمح للجميع بـ `*`: تعمل مباشرة، مثل الطقس في الدرس السابق.\n- خدمة لا تسمح: اجعل **n8n أو بايثون** يطلبها، وصفحتك تقرأ منه. وليس على بايثون هذا القيد، لأنه لا يحمل بريدك.\n- وعقدة Webhook في n8n تسمح لكل المواقع ما لم تحدد **Allowed Origins (CORS)** في خياراتها.\n\n**وشيئان يفاجئان الجميع:**\n\n1. ملف تفتحه بضغطتين أصله `null`. و`fetch("data.json")` منه تفشل. شغّل `python -m http.server` في المجلد، وافتح `http://localhost:8000`.\n2. المنع **للقراءة**. الطلب نفسه قد يصل. في تجربتنا مُنعت الصفحة من قراءة الجواب، ووصل الـ POST إلى الخادم. فـ CORS لا يحمي خادمك، والحماية بمفتاح أو توقيع.',
        'The same address works in Python and in the address bar, and in your page it says:\n\n> `blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present`\n\n**The reason:** your browser is also open on your mail and your bank. If any page could read the answer of any site, a bad page would read your mail. So the rule is: code reads only from its own **origin** (the protocol, the name and the port), unless the other site says in the head of its answer that it allows it.\n\nWho repairs it? **The other server**, not you. No line of JavaScript turns it off.\n\n**What do you do?**\n\n- A public service that allows everybody with `*`: it just works, like the weather in the last lesson.\n- A service that does not allow it: let **n8n or Python** ask for it, and your page reads from there. Python does not have this limit, as it does not carry your mail.\n- The Webhook node of n8n allows all sites until you set **Allowed Origins (CORS)** in its options.\n\n**Two things that surprise everybody:**\n\n1. A file that you open with a double click has the origin `null`. A `fetch("data.json")` from it fails. Run `python -m http.server` in the folder, and open `http://localhost:8000`.\n2. What is refused is the **reading**. The request itself may arrive. In our trial the page was not allowed to read the answer, and the POST did get to the server. So CORS does not protect your server; a key or a signature does.'),
      `// three addresses, and what the origin of each is
for (const address of [
  "http://localhost:8000/orders.html",
  "http://localhost:5678/webhook/orders",
  "https://api.open-meteo.com/v1/forecast",
]) {
  console.log(new URL(address).origin);
}

const sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;
console.log(sameOrigin("http://localhost:8000/a.html", "http://localhost:8000/data.json"));    // → true
console.log(sameOrigin("http://localhost:8000/a.html", "http://localhost:5678/webhook/x"));    // the port is part of it
console.log(sameOrigin("http://shop.example/", "https://shop.example/"));                      // and so is the protocol
console.log(sameOrigin("https://shop.example/", "https://www.shop.example/"));                 // → false`,
      B('وضع `mode: "no-cors"` كما ينصح بعضهم. الخطأ يختفي من Console، والجواب يأتي **فارغاً**: `status` صفر، ولا تقرأ منه شيئاً.', 'Adding `mode: "no-cors"`, as some advise. The error goes from the Console, and the answer comes **empty**: a `status` of 0, and nothing for you to read.'),
      { run: 'js' }),
    L(B('الإرسال إلى n8n', 'Sending to n8n'),
      B('```\nconst response = await fetch(url, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(order),\n  signal: AbortSignal.timeout(8000),\n});\n```\n\nالفرق عن `requests.post(url, json=order)`: تحول إلى JSON **بنفسك**، وتكتب النوع بنفسك. نسيت `JSON.stringify`؟ يُرسل النص `[object Object]`. ونسيت النوع؟ يصل نصاً عادياً، وقد لا تجد الحقول في n8n.\n\n**الضغطة المزدوجة.** المستخدم لا يرى شيئاً فيضغط ثانية، فيصل الطلب مرتين. ثلاث حمايات معاً:\n\n1. `button.disabled = true` قبل الإرسال، وإعادته في `finally`.\n2. كلمة على الزر: `Sending…`.\n3. رقم فريد تصنعه مرة لكل طلب: `crypto.randomUUID()`، ويتجاهل n8n الرقم المكرر. وهي وحدها تحمي عند إعادة المحاولة بعد انقطاع.\n\n**ولا مفتاح في الصفحة أبداً.** كل ما في JavaScript يراه الزائر في F12، ولو كان في ملف آخر أو مخفياً. المفاتيح تبقى في n8n أو بايثون: الصفحة ترسل إلى n8n، وn8n يرسل إلى الخدمة ومعه المفتاح.\n\nوعنوان webhook نفسه يصير معروفاً، فاجعل المسار يتحقق من كل ما يصله، ولا ينفذ شيئاً خطيراً دون سؤال أحد.',
        '```\nconst response = await fetch(url, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(order),\n  signal: AbortSignal.timeout(8000),\n});\n```\n\nThe difference from `requests.post(url, json=order)`: you turn it into JSON **yourself**, and write the type yourself. You forgot `JSON.stringify`? The text `[object Object]` is sent. You forgot the type? It arrives as plain text, and you may not find the fields in n8n.\n\n**The double press.** The user sees nothing and presses again, and the order arrives twice. Three guards together:\n\n1. `button.disabled = true` before sending, and back again in a `finally`.\n2. A word on the button: `Sending…`.\n3. A unique number that you make once for each order: `crypto.randomUUID()`, with n8n passing over a number it has seen. It is the only one that protects when you try again after a cut.\n\n**Never a key in the page.** The visitor sees everything in JavaScript with F12, even if it is in another file or hidden. Keys stay in n8n or Python: the page sends to n8n, and n8n sends to the service with the key.\n\nThe webhook address itself becomes known, so let the workflow check all that comes to it, and do nothing dangerous without asking a person.'),
      `// a stand-in for the network: the first try is cut, the second gets through
let tries = 0;
const received = [];
async function fakeFetch(url, options) {
  tries += 1;
  if (tries === 1) throw new TypeError("Failed to fetch");
  received.push(JSON.parse(options.body));
  return { ok: true, status: 200 };
}

const button = document.querySelector("button");
const status = document.querySelector("#status");
const order = { key: "k-1", customer: "Sara", total: 1200 };   // in a real page: key: crypto.randomUUID()

async function send() {
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    const response = await fakeFetch("http://localhost:5678/webhook/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    status.textContent = "Sent.";
  } catch (error) {
    status.textContent = "Not sent. Your order is still here: press again.";
  } finally {
    button.disabled = false;
    button.textContent = "Send";
  }
}
button.addEventListener("click", send);

async function trial() {
  await send(); console.log(status.textContent);          // → Not sent. Your order is still here: press again.
  await send(); console.log(status.textContent);          // → Sent.
  console.log(received.length, received[0].key, String({ a: 1 }));    // → 1 k-1 [object Object]
}
trial();`,
      B('صنع الرقم الفريد داخل `send`. كل محاولة تصير طلباً جديداً، ويضيع معنى الرقم. اصنعه عندما يبدأ الطلب، وغيّره بعد نجاح الإرسال.', 'Making the unique number inside `send`. Each try becomes a new order, and the number loses its meaning. Make it when the order begins, and change it after it was sent.'),
      { run: 'js', html: '<button type="button">Send</button> <span id="status" role="status"></span>' }),
    L(B('أربع حالات، وعدة طلبات', 'Four states, and many requests'),
      B('كل جزء يحمّل بياناته له **أربع حالات**، ومن ينسى واحدة يترك المستخدم أمام فراغ:\n\n1. **تحميل**: كلمة أو شكل ساكن، لا فراغ.\n2. **خطأ**: ماذا حدث، وزر «حاول مرة أخرى».\n3. **فارغ**: وصل الجواب ولا شيء فيه.\n4. **بيانات**.\n\nضعها في الحالة، `state.status = "loading"`، وارسم منها كما تعلمت.\n\n**عدة طلبات:** ثلاثة أسطر `await` متتالية تنتظر واحداً بعد الآخر. وإذا كان كل طلب مستقلاً، فأرسلها معاً:\n\n- `await Promise.all([a(), b()])` سريعة، لكن فشل واحد يفشلها كلها.\n- `await Promise.allSettled([...])` تنتظر الجميع، ولكل واحد `status` و`value` أو `reason`. وهي أنسب للوحة: جزء ينقص والباقي يظهر.\n\n**الجواب المتأخر.** بحث المستخدم عن `sa` ثم `sara`. وقد يصل جواب `sa` أخيراً فيغطي الصحيح. فاحفظ رقماً لآخر طلب، وتجاهل ما ليس له:\n\n```\nconst mine = ++last;\nconst data = await search(text);\nif (mine !== last) return;\n```',
        'Every part that loads its data has **four states**, and who forgets one leaves the user before a blank:\n\n1. **Loading**: a word or a still shape, not a blank.\n2. **Error**: what happened, and a “try again” button.\n3. **Empty**: the answer came with nothing in it.\n4. **Data**.\n\nPut it in the state, `state.status = "loading"`, and draw from it as you learned.\n\n**Many requests:** three `await` lines one after the other wait for one, then the next. If they do not need each other, send them together:\n\n- `await Promise.all([a(), b()])` is quick, but if one fails they all fail.\n- `await Promise.allSettled([...])` waits for all of them, each with a `status` and a `value` or a `reason`. It is better for a dashboard: one part is missing and the others show.\n\n**The late answer.** The user searched for `sa` and then for `sara`. The answer for `sa` may come last and cover the right one. So keep a number for the last request, and pass over what is not its own:\n\n```\nconst mine = ++last;\nconst data = await search(text);\nif (mine !== last) return;\n```'),
      `const wait = (ms, value) => new Promise((done) => setTimeout(() => done(value), ms));
const orders = () => wait(60, 14);
const stock = () => wait(60).then(() => { throw new Error("HTTP 500"); });
const rate = () => wait(60, 3.75);

let last = 0;
async function search(text, ms) {
  const mine = ++last;
  const result = await wait(ms, "results for " + text);
  if (mine !== last) { console.log("too late:", text); return; }
  document.querySelector("#found").textContent = result;
}

async function main() {
  const start = Date.now();
  const parts = await Promise.allSettled([orders(), stock(), rate()]);
  console.log("together:", Date.now() - start < 150);                    // → together: true
  console.log(parts.map((p) => p.status).join(" "));                     // → fulfilled rejected fulfilled
  console.log(parts.map((p) => p.value ?? "not available: " + p.reason.message).join(" | "));

  try { await Promise.all([orders(), stock()]); }
  catch (error) { console.log("all of it is lost:", error.message); }

  search("sa", 120);              // slow
  await search("sara", 30);       // quick
  await wait(150);
  console.log(document.querySelector("#found").textContent);             // → results for sara
}
main();`,
      B('`orders.forEach(async (o) => { await send(o); })`: لا تنتظر `forEach` أحداً، فتكتب «تم» قبل أن يُرسل شيء. استعمل `for...of` ومعها `await`.', '`orders.forEach(async (o) => { await send(o); })`: `forEach` waits for nobody, so you write “done” before anything was sent. Use a `for...of` with an `await`.'),
      { run: 'js', html: '<p id="found"></p>' })
  ],
  practice: [
    P('في Console على أي صفحة: `await (await fetch("https://api.open-meteo.com/v1/forecast?latitude=21.5&longitude=39.2&current=temperature_2m")).json()`.', 'In the Console, on any page: `await (await fetch("https://api.open-meteo.com/v1/forecast?latitude=21.5&longitude=39.2&current=temperature_2m")).json()`.',
      'حرارة جدة الآن. وبعض المواقع تمنع الطلب بقاعدة خاصة بها، فجرّب من صفحة فارغة.', 'The temperature in Jeddah now. Some sites refuse the request with a rule of their own, so try from an empty page.'),
    P('شغّل مثال الطقس، ثم في F12 اختر Network ثم Offline، واضغط Again.', 'Run the weather example, then in F12 choose Network and Offline, and press Again.', 'جملتك أنت لا جملة المتصفح، والزر ما زال يعمل. أعد الاتصال واضغط.', 'Your sentence and not the browser’s, and the button still works. Connect again and press.'),
    P('ضع `orders.json` بجانب `index.html`، واطلبه بـ `fetch("orders.json")`. افتح الصفحة بضغطتين، ثم من `python -m http.server`.', 'Put an `orders.json` beside `index.html`, and ask for it with `fetch("orders.json")`. Open the page with a double click, and then from `python -m http.server`.',
      'الأولى خطأ CORS، والثانية تعمل. الملف نفسه، والأصل اختلف.', 'The first is a CORS error, the second works. The same file, another origin.'),
    P('في n8n أنشئ Webhook بـ POST، واضغط Listen، وأرسل إليه من Console صفحتك المحلية.', 'In n8n make a Webhook with POST, press Listen, and send to it from the Console of your local page.', 'الحقول في `body` داخل n8n. وفي Network ترى طلبين: OPTIONS ثم POST. الأول يسأل عن الإذن.', 'The fields are in `body` inside n8n. In Network you see two requests: OPTIONS and then POST. The first asks for permission.'),
    P('أرسل دون `Content-Type`، وقارن ما يصل.', 'Send with no `Content-Type`, and compare what arrives.', 'النوع `text/plain`، والبيانات ليست حقولاً مرتبة كما كانت.', 'The type is `text/plain`, and the data is not neat fields as it was.'),
    P('في Network اختر Slow 4G، واضغط زر الإرسال مرتين بسرعة.', 'In Network choose Slow 4G, and press the send button twice quickly.', 'طلب واحد فقط إذا عطلت الزر. احذف سطر `disabled` وأعد، وانظر.', 'Only one request if you disabled the button. Take out the `disabled` line, try again, and look.')
  ],
  drills: [
    JS(B('اكتب `getJson(url, fetchIt)`: `fetchIt` تعمل مثل `fetch`، وتُمرر حتى يمكن الفحص. تعيد البيانات، وترفع `Error` رسالتها `HTTP 404` (برقم الجواب) إذا لم يكن الجواب سليماً.', 'Write `getJson(url, fetchIt)`: `fetchIt` works like `fetch`, and is passed in so that it can be tested. It returns the data, and throws an `Error` with the message `HTTP 404` (with the number of the answer) if the answer is not a good one.'),
      'async function getJson(url, fetchIt) {\n  const response = fetchIt(url);\n  return response.json();\n}\n',
      { test: 'const fake = (status, body) => async (url) => ({ ok: status < 300, status, json: async () => body, url });\nexpect(await getJson("/a", fake(200, { n: 5 })), { n: 5 }, "a good answer");\nfor (const status of [404, 500]) {\n  let message = null;\n  try { await getJson("/a", fake(status, { error: "x" })); } catch (e) { message = e.message; }\n  expect(message, "HTTP " + status);\n}' },
      [B('ينقص `await` قبل `fetchIt`.', 'An `await` is missing before `fetchIt`.'), B('افحص `response.ok` قبل قراءة الجسم.', 'Check `response.ok` before you read the body.')],
      'async function getJson(url, fetchIt) {\n  const response = await fetchIt(url);\n  if (!response.ok) throw new Error("HTTP " + response.status);\n  return response.json();\n}\n'),
    JS(B('اكتب `retry(work, times, ms)`: تنادي الدالة `work` وتعيد ناتجها. وإذا فشلت تنتظر `ms` وتعيد، حتى `times` محاولات في المجموع. وإذا فشلت كلها ترفع **آخر** خطأ.', 'Write `retry(work, times, ms)`: it calls the function `work` and returns its result. If that fails, it waits `ms` and tries again, up to `times` tries in all. If they all fail, it throws the **last** error.'),
      'async function retry(work, times, ms) {\n  return work();\n}\n',
      { test: 'let n = 0;\nexpect(await retry(async () => { n += 1; if (n < 3) throw new Error("cut " + n); return "ok " + n; }, 5, 5), "ok 3", "the third try");\nn = 0;\nlet message = null;\ntry { await retry(async () => { n += 1; throw new Error("cut " + n); }, 3, 5); } catch (e) { message = e.message; }\nexpect([n, message], [3, "cut 3"], "three tries, the last error");\nn = 0;\nawait retry(async () => { n += 1; }, 3, 5);\nexpect(n, 1, "a good one runs once");' },
      [B('حلقة `for (let i = 1; i <= times; i++)` وفيها `try { return await work(); }`. و`await` هنا ضرورية ليمسك `catch` الخطأ.', 'A loop `for (let i = 1; i <= times; i++)` with a `try { return await work(); }` in it. The `await` is needed here for the `catch` to catch it.'), B('`if (i === times) throw error;`', '`if (i === times) throw error;`')],
      'async function retry(work, times, ms) {\n  for (let i = 1; i <= times; i++) {\n    try {\n      return await work();\n    } catch (error) {\n      if (i === times) throw error;\n      await new Promise((done) => setTimeout(done, ms));\n    }\n  }\n}\n'),
    JS(B('اكتب `loadParts(jobs)`: `jobs` كائن مثل `{ orders: fn, stock: fn }`، وكل دالة تعيد وعداً. شغّلها **معاً**، وأعد `{ data, failed }`: في `data` ناتج ما نجح باسمه، وفي `failed` أسماء ما فشل.', 'Write `loadParts(jobs)`: `jobs` is an object such as `{ orders: fn, stock: fn }`, each function returning a promise. Run them **together**, and return `{ data, failed }`: in `data` the result of what worked, by name, and in `failed` the names of what did not.'),
      'async function loadParts(jobs) {\n  const data = {};\n  for (const [name, job] of Object.entries(jobs)) data[name] = await job();\n  return { data, failed: [] };\n}\n',
      { test: 'const wait = (ms, v) => new Promise((d) => setTimeout(() => d(v), ms));\nconst start = Date.now();\nconst got = await loadParts({ orders: () => wait(80, 14), stock: () => wait(80).then(() => { throw new Error("x"); }), rate: () => wait(80, 0) });\nexpect(got, { data: { orders: 14, rate: 0 }, failed: ["stock"] });\nassert(Date.now() - start < 200, "they must run together");\nexpect(await loadParts({}), { data: {}, failed: [] }, "nothing to load");' },
      [B('`const names = Object.keys(jobs);` ثم `await Promise.allSettled(names.map((n) => jobs[n]()))`.', '`const names = Object.keys(jobs);` and then `await Promise.allSettled(names.map((n) => jobs[n]()))`.'), B('النتائج بترتيب الأسماء نفسه.', 'The results are in the same order as the names.')],
      'async function loadParts(jobs) {\n  const names = Object.keys(jobs);\n  const results = await Promise.allSettled(names.map((name) => jobs[name]()));\n  const data = {}, failed = [];\n  results.forEach((result, i) => {\n    if (result.status === "fulfilled") data[names[i]] = result.value;\n    else failed.push(names[i]);\n  });\n  return { data, failed };\n}\n'),
    JS(B('اكتب `latest(search)`: تعيد دالة تأخذ نصاً وتنادي `search(text)`. إذا نوديت مرة أخرى قبل وصول الجواب، فالجواب القديم يصير `null`، ولا يعود بنتائجه.', 'Write `latest(search)`: it returns a function that takes a text and calls `search(text)`. If it is called again before the answer came, the old answer becomes `null` and does not bring its results.'),
      'function latest(search) {\n  return async (text) => {\n    return await search(text);\n  };\n}\n',
      { test: 'const slow = { sa: 60, sara: 10, x: 5 };\nconst find = latest((text) => new Promise((d) => setTimeout(() => d("for " + text), slow[text])));\nconst both = await Promise.all([find("sa"), find("sara")]);\nexpect(both, [null, "for sara"], "the slow old answer");\nexpect(await find("x"), "for x", "a search alone");' },
      [B('عداد في الدالة الخارجية: `let last = 0;`', 'A counter in the outer function: `let last = 0;`'), B('`const mine = ++last;` قبل الانتظار، والمقارنة بعده.', '`const mine = ++last;` before the wait, and the comparison after it.')],
      'function latest(search) {\n  let last = 0;\n  return async (text) => {\n    const mine = ++last;\n    const result = await search(text);\n    return mine === last ? result : null;\n  };\n}\n'),
    JS(B('صحّح `sendAll(orders, send)`: يجب أن ترسل الطلبات واحداً بعد الآخر، وتعيد `{ sent, failed }` فيها أرقام `id`. فشل واحد لا يوقف الباقي. الكود الحالي يعود قبل أن يُرسل شيء.', 'Repair `sendAll(orders, send)`: it should send the orders one after the other, and return `{ sent, failed }` with the `id` numbers. One that fails does not stop the others. The code now returns before anything is sent.'),
      'async function sendAll(orders, send) {\n  const sent = [], failed = [];\n  orders.forEach((order) => {\n    send(order).then(() => sent.push(order.id), () => failed.push(order.id));\n  });\n  return { sent, failed };\n}\n',
      { test: 'let open = 0, most = 0;\nconst send = async (o) => { open += 1; most = Math.max(most, open); await new Promise((d) => setTimeout(d, 10)); open -= 1; if (o.id === 2) throw new Error("no"); };\nexpect(await sendAll([{ id: 1 }, { id: 2 }, { id: 3 }], send), { sent: [1, 3], failed: [2] });\nexpect(most, 1, "one at a time");' },
      [B('`for (const order of orders)` تنتظر، و`forEach` لا تنتظر.', '`for (const order of orders)` waits, and `forEach` does not.'), B('`try` و`catch` داخل الحلقة لا حولها.', 'The `try` and the `catch` go inside the loop, not around it.')],
      'async function sendAll(orders, send) {\n  const sent = [], failed = [];\n  for (const order of orders) {\n    try {\n      await send(order);\n      sent.push(order.id);\n    } catch (error) {\n      failed.push(order.id);\n    }\n  }\n  return { sent, failed };\n}\n')
  ],
  code: [
    C(B('دالة واحدة لكل طلبات صفحتك', 'One function for all of the requests of your page'), `// api("orders")                          GET
// api("orders", { body: { id: 7 } })      POST with JSON
const BASE = "http://localhost:5678/webhook/";

async function api(path, { body, ms = 8000 } = {}) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(ms),
    });
  } catch (error) {
    throw new Error(error.name === "TimeoutError" ? "The server is slow. Try again." : "No connection to the server.", { cause: error });
  }
  if (!response.ok) throw new Error("The server answered " + response.status + ".");
  const text = await response.text();
  return text ? JSON.parse(text) : null;          // some answers have no body
}

// use: try { render(await api("orders")); } catch (error) { show(error.message); }`, { lang: 'js' }),
    C(B('رسم أعمدة بمكتبة Chart.js', 'A bar chart with the Chart.js library'), `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sales by city</title>
<h1>Sales by city</h1>
<div style="max-width: 40rem; height: 18rem"><canvas id="chart" role="img" aria-label="Riyadh 6,300, Jeddah 4,150 and Abha 900 SAR"></canvas></div>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.4/dist/chart.umd.min.js"></script>
<script>
const sales = { Riyadh: 6300, Jeddah: 4150, Abha: 900 };
const chart = new Chart(document.querySelector("#chart"), {
  type: "bar",
  data: {
    labels: Object.keys(sales),
    datasets: [{ label: "SAR", data: Object.values(sales), backgroundColor: "#1f6f8b" }],
  },
  options: {
    maintainAspectRatio: false,                       // follow the height of the box
    plugins: { legend: { display: false } },          // one series: the title says it
    scales: { y: { beginAtZero: true } },
  },
});

// new data: change it in the chart, do not make a second one on the same canvas
// chart.data.datasets[0].data = [7000, 4150, 900]; chart.update();
</script>
</html>`, { lang: 'html' })
  ],
  words: [
    W('promise', 'كائن يمثل ناتجاً سيصل لاحقاً', 'an object that stands for a result that comes later', 'fetch returns a promise.'),
    W('to await', 'أن تنتظر ناتج وعد دون أن تجمد الصفحة', 'to wait for the result of a promise without freezing the page', 'Await the answer, then read it.'),
    W('origin', 'البروتوكول والاسم والمنفذ معاً', 'the protocol, the name and the port together', 'The page and the API have different origins.'),
    W('CORS', 'إذن من موقع بأن تقرأ صفحات غيره جوابه', 'permission from a site for the pages of others to read its answer', 'The error says CORS, so the server must allow it.'),
    W('unique', 'لا يتكرر', 'never repeated', 'Each order has a unique key.'),
    W('to load', 'أن تأتي بالبيانات وتعرضها', 'to bring the data and show it', 'The orders did not load.')
  ],
  read: [
    R('MDN: Using the Fetch API', 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', 'الطلب والجواب والأخطاء بأمثلة.', 'The request, the answer and the errors, with examples.'),
    R('MDN: CORS', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS', 'عندما ترى الخطأ، ارجع إلى هنا لا إلى المنتديات.', 'When you see the error, come here and not to a forum.')
  ],
  challenge: B('صفحة صغيرة تعمل مع مسارين في n8n: `GET orders` يعيد طلبات من جدول، و`POST orders` يضيف طلباً. تعرض الصفحة الحالات الأربع، والنموذج يحمل رقماً فريداً، والمسار يتجاهل الرقم المكرر. جرّبها مع إيقاف n8n في منتصف الإرسال، ثم إعادة تشغيله: كم صفاً في الجدول؟',
    'A small page that works with two workflows in n8n: `GET orders` returns the orders of a table, and `POST orders` adds one. The page shows the four states, the form carries a unique number, and the workflow passes over a number it has seen. Try it with n8n stopped in the middle of a sending, and then started again: how many rows are in the table?'),
  quiz: [
    Q(B('الخادم أجاب 500. ماذا تفعل `await fetch(url)`؟', 'The server answered 500. What does `await fetch(url)` do?'), [B('تعيد جواباً فيه `ok` هي `false`', 'It returns an answer whose `ok` is `false`'), B('ترفع خطأ `HTTPError` كما في بايثون', 'It raises an `HTTPError`, as in Python'), B('تعيد `null` بدلاً من الجواب', 'It returns `null` in place of the answer'), B('تعيد الطلب وحدها مرة أخرى', 'It tries the request again by itself')], B('الخطأ يُرفع فقط إذا لم يصل جواب. افحص `response.ok` بنفسك.', 'An error is raised only when no answer came. Check `response.ok` yourself.')),
    Q(B('ظهر في الصفحة `[object Promise]`. ما السبب؟', 'The page shows `[object Promise]`. What is the cause?'), [B('نسيت `await`', 'A missing `await`'), B('الجواب ليس JSON', 'The answer is not JSON'), B('الخادم بطيء جداً', 'The server is very slow'), B('المتصفح قديم', 'The browser is old')], B('عرضت الوعد نفسه لا ناتجه. ابحث عن أقرب دالة `async` ناديتها.', 'You showed the promise and not its result. Look for the nearest `async` function that you called.')),
    Q(B('طلبك يعمل في بايثون، ويمنعه المتصفح بـ CORS. من يحله؟', 'Your request works in Python, and the browser refuses it with CORS. Who solves it?'), [B('الخادم الآخر، أو وسيط عندك مثل n8n', 'The other server, or n8n between you'), B('أنت، بإضافة رأس في طلب `fetch` نفسه', 'You, with a header in the `fetch` itself'), B('المستخدم، بتحديث متصفحه إلى آخر إصدار', 'The user, by updating the browser'), B('لا أحد، فالخدمة لا تعمل من الإنترنت', 'Nobody, the service is not on the web')], B('الإذن في رأس **الجواب**، ولا يكتبه إلا الخادم. وn8n وبايثون ليس عليهما هذا القيد.', 'The permission is in the head of the **answer**, and only the server writes it. n8n and Python do not have this limit.')),
    Q(B('أين تضع مفتاح خدمة تحتاجه صفحتك العامة؟', 'Where do you put the key of a service that your public page needs?'), [B('في n8n أو الخادم، والصفحة تطلب منه', 'In n8n or a server that the page asks'), B('في ملف `config.js` منفصل عن الصفحة', 'In a `config.js` file, apart from the page'), B('في `localStorage` عند أول زيارة', 'In `localStorage` at the first visit'), B('في الصفحة بعد تحويله إلى base64', 'In the page, turned into base64')], B('كل ما يصل إلى المتصفح يقرؤه صاحبه في F12، مهما كان شكله.', 'Whatever gets to the browser can be read in F12, in any form.')),
    Q(B('لوحة فيها أربعة أجزاء مستقلة. ما الأنسب؟', 'A dashboard has four parts that do not need each other. What fits best?'), ['Promise.allSettled([...])', 'Promise.all([...])', B('أربعة `await` متتالية', 'Four `await` in a row'), B('`forEach` مع `async`', '`forEach` with `async`')], B('معاً فتسرع، وفشل جزء لا يخفي الثلاثة الباقية.', 'Together, so it is quick, and one that fails does not hide the other three.')),
    Q(B('المستخدم ضغط «إرسال» وانقطع الاتصال، ثم ضغط ثانية. كيف لا يُسجل الطلب مرتين؟', 'The user pressed “send”, the connection was cut, and they pressed again. How is the order not kept twice?'), [B('رقم فريد مع الطلب، ويتجاهل الخادم المكرر', 'A unique number, and the server skips repeats'), B('زر يتعطل ثانيتين بعد كل ضغطة عليه', 'A button that is off for two seconds'), B('مهلة أطول للطلب الأول قبل أن يفشل', 'A longer time limit for the first request'), B('رسالة تطلب منه ألا يضغط مرتين', 'A message that asks them not to press twice')], B('قد يكون الأول وصل وضاع جوابه. ولا يعرف ذلك إلا الخادم، بالرقم.', 'The first may have arrived with its answer lost. Only the server can tell, by the number.')),
    T(B('ما الكلمة التي تُكتب قبل `function` لتستعمل `await` داخلها؟', 'Which word goes before `function` so that you can use `await` inside it?'), ['async'], B('ومعها تعيد الدالة وعداً دائماً، فمن يناديها ينتظر أيضاً.', 'With it the function always returns a promise, so who calls it waits as well.')),
    T(B('أكمل، لترسل الكائن `order` نصاً: `body: JSON.___(order)`', 'Complete, to send the object `order` as text: `body: JSON.___(order)`'), ['stringify', 'JSON.stringify', 'stringify(order)', 'JSON.stringify(order)'], B('ودونها يصل النص `[object Object]`، ولا يمكن إصلاحه في الخادم.', 'Without it the text `[object Object]` arrives, and it cannot be repaired on the server.')),
    O(B('رتّب ما تفعله دالة الإرسال الجيدة.', 'Put in order what a good sending function does.'), [B('تعطل الزر', 'Turns the button off'), B('ترسل وتنتظر الجواب', 'Sends, and waits for the answer'), B('تفحص `response.ok`', 'Checks `response.ok`'), B('تعرض النتيجة للمستخدم', 'Shows the result to the user'), B('تعيد الزر في `finally`', 'Turns the button on again in `finally`')], B('و`finally` تعمل في النجاح والفشل، فلا يبقى الزر معطلاً إلى الأبد.', '`finally` runs when it works and when it fails, so the button is not left off for ever.'))
  ]
};
