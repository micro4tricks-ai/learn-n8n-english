// JavaScript week 14, day 5 — much, slow and limited: pages of a long list, a pace that the service allows, really cancelling a request, a search that asks while you type, and the last message of a page.
// Checked 2027-01-02 in Node 24, and the pages in Edge. The times of the connection (164 and then about 60 ms) were measured that day against developer.mozilla.org from one computer.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كثير، وبطيء، ومحدود', 'Much, slow and limited'),
  goal: B('تقرأ قائمة طويلة كاملة دون أن تُحجب، وتلغي ما لم يعد مفيداً، وتبني بحثاً يسأل أثناء الكتابة ولا يعرض جواباً قديماً.',
        'You read a long list to the end without being blocked, cancel what is of no use any more, and build a search that asks while people type and never shows an old answer.'),
  learn: [
    L(B('القائمة تأتي صفحات', 'A list comes in pages'),
      B('طلبت هدى مجموع كل الطلبات. سألت `/orders`، وجمعت، والرقم أصغر بكثير من الحقيقة. **وصلت عشرة طلبات من سبعة وأربعين.** لا خطأ ولا تحذير. معظم الـAPIs تعطيك جزءاً، ومعه ما يدلك على الباقي:\n\n```json\n{ "orders": [ … ], "page": 1, "pages": 5, "total": 47 }\n```\n\n**كل API تقوله بطريقة، والفكرة واحدة:**\n\n| الطريقة | كيف تطلب التالي | متى تتوقف |\n| --- | --- | --- |\n| رقم الصفحة | `page=2` | الصفحة هي الأخيرة |\n| تخطٍّ | `offset=20&limit=10` | وصل أقل مما طلبت |\n| **مؤشر** (cursor) | `cursor=eyJpZCI6…` من الجواب السابق | لا يوجد مؤشر تالٍ |\n| رابط جاهز | `next` في الجسم أو في `link` | لا يوجد رابط |\n\nوالحلقة واحدة: اسأل، أضف، هل يوجد تالٍ؟ اسأل.\n\n**فخ الصفحات المتحركة.** قرأت الصفحة الأولى، وحُذف منها طلب في هذه اللحظة. كل ما بعده تقدّم خطوة، وأول طلب في الصفحة الثانية **صار في الأولى**، فلن تراه. وإن أُضيف طلب في البداية رأيت واحداً مرتين. المثال يريك الطلب 1006 يختفي.\n\n**لذلك:**\n\n- المؤشر أفضل إن وُجد: معناه «بعد الطلب 1005»، وليس «بعد عشرة».\n- رتّب من الأقدم إلى الأحدث إن سُمح لك، فالجديد يأتي في الآخر.\n- خزّن في `Map` بالرقم، فلا يتكرر شيء.\n- قارن عددك مع `total`.\n\n**وضع حداً للحلقة.** ‏API فيها عيب تعيد الصفحة نفسها إلى الأبد. ألف صفحة حد معقول، وبعده خطأ واضح.',
        'Huda asked for the sum of all orders. You asked `/orders`, added them up, and the number is far below the truth. **Ten orders came, of forty-seven.** There was no error and no warning. Most APIs give you a part, and something that leads you to the rest:\n\n```json\n{ "orders": [ … ], "page": 1, "pages": 5, "total": 47 }\n```\n\n**Each API says it in its own way, and the idea is the same:**\n\n| The way | How you ask for the next | When you stop |\n| --- | --- | --- |\n| a page number | `page=2` | this page is the last |\n| skipping | `offset=20&limit=10` | fewer came than you asked for |\n| **a cursor** | `cursor=eyJpZCI6…` from the last answer | there is no next cursor |\n| a ready link | `next` in the body, or in `link` | there is no link |\n\nAnd there is one loop for all: ask, add, is there a next one? Ask.\n\n**The trap of pages that move.** You read page one, and at that moment an order on it is removed. All that follow move up by one, and the first order of page two **is now on page one**, so you will never see it. If an order is added at the beginning, you see one twice. The example shows how order 1006 disappears.\n\n**So:**\n\n- A cursor is better if there is one: it means “after order 1005”, and not “after ten”.\n- Sort from old to new if you may, as new ones then come at the end.\n- Keep them in a `Map` by number, so nothing comes twice.\n- Compare how many you have with `total`.\n\n**And give the loop a limit.** An API with a fault may give you the same page for ever. A thousand pages is a fair limit, and after it a clear error.'),
      `import { BASE } from "./api.mjs";
const getJson = async path => (await fetch(BASE + path)).json();

async function allOrders(size, afterEach = async () => {}) {
  const found = new Map();
  for (let page = 1; page <= 1000; page += 1) {
    const answer = await getJson(\`/orders?page=\${page}&size=\${size}\`);
    for (const order of answer.orders) found.set(order.id, order);
    await afterEach(page);
    if (page >= answer.pages) return [...found.values()];
  }
  throw new Error("more than 1000 pages: something is wrong");
}

const first = await getJson("/orders");
console.log("one question:", first.orders.length, "of", first.total);
console.log("all pages   :", (await allOrders(10)).length);

// somebody removes order 1002 while we are reading
const moved = await allOrders(5, async page => { if (page === 1) await fetch(\`\${BASE}/orders/1002\`, { method: "DELETE" }); });
console.log(moved.slice(3, 7).map(order => order.id).join(" "), "<- where is 1006?");`,
      B('كتبت `size=1000` لتأخذ الكل دفعة واحدة. كثير من الخدمات لها حد أعلى، فتعطيك 20 أو 100 بلا أي رسالة. لا تثق بما طلبت، واقرأ ما جاء.', 'You wrote `size=1000` to get all in one go. Many services have a highest size, and give you 20 or 100 without a word. Do not trust what you asked for, and read what came.'), { node: 1 }),
    L(B('بسرعة يسمح بها الخادم', 'At a pace that the server allows'),
      B('تكتب الخدمة في وثائقها: **60 سؤالاً في الدقيقة.** وعندك 300 منتج. العمّال الأربعة من الأسبوع الماضي يسألون عشرين في الثانية، فتُحجب بعد ثلاث ثوانٍ.\n\n**حدّان مختلفان، وقد تحتاج إلى الاثنين:**\n\n| | يحدّ | مثال |\n| --- | --- | --- |\n| كم سؤالاً **مفتوحاً معاً** | العمّال (`pool`) | أربعة في اللحظة |\n| كم سؤالاً **في الزمن** | المسافة بين بداية وبداية | واحد كل ثانية |\n\n60 في الدقيقة تعني سؤالاً كل 1000 جزء من الألف. والأداة قصيرة: تحجز لكل سؤال موعد بدايته.\n\n```js\nfunction createPace(gap) {\n  let next = 0;\n  return function turn() {\n    const now = Date.now(), at = Math.max(now, next);\n    next = at + gap;                              // the next one starts later\n    return new Promise(ready => setTimeout(ready, at - now));\n  };\n}\n\nconst turn = createPace(1000);\nawait turn();                                     // before each question\n```\n\nوهي تعمل مع العمّال: كلهم يحجزون من الدفتر نفسه.\n\n**ومع ذلك قد تأتي `429`،** فقد يستعمل زميلك المفتاح نفسه. الانتظار من `retry-after` يبقى في مكانه، وهذه الأداة تجعله نادراً.\n\n**واسأل أقل قبل أن تسأل أسرع:**\n\n- هل توجد نقطة تعطي مئة منتج في سؤال واحد؟\n- هل تستطيع أن تطلب ما تغيّر منذ أمس فقط؟\n- هل الجواب عندك من قبل؟ احفظه ساعة.\n- هل تستطيع الخدمة أن تخبرك هي عند التغيير؟ هذا هو الـwebhook.\n\n300 سؤال بواحد في الثانية هي خمس دقائق. لعمل ليلي هذا ممتاز، ولا يحتاج إلى أي تسريع.',
        'The documentation of a service says: **60 questions a minute.** And you have 300 products. The four workers of last week ask twenty in a second, so you are blocked after three seconds.\n\n**There are two different limits, and you may need both:**\n\n| | What it limits | An example |\n| --- | --- | --- |\n| how many questions are **open at once** | the workers (`pool`) | four at a moment |\n| how many questions **in a time** | the gap from one start to the next | one each second |\n\n60 a minute means one question each 1000 milliseconds. The tool is short: it books the time at which each question may start.\n\n```js\nfunction createPace(gap) {\n  let next = 0;\n  return function turn() {\n    const now = Date.now(), at = Math.max(now, next);\n    next = at + gap;                              // the next one starts later\n    return new Promise(ready => setTimeout(ready, at - now));\n  };\n}\n\nconst turn = createPace(1000);\nawait turn();                                     // before each question\n```\n\nIt works with workers too: they all book from the same list.\n\n**Even so, a `429` may come,** as somebody else may use the same key. The wait from `retry-after` stays where it is, and this tool makes it rare.\n\n**And ask less before you ask faster:**\n\n- Is there an endpoint that gives a hundred products for one question?\n- Can you ask only for what changed since yesterday?\n- Do you have the answer already? Keep it for an hour.\n- Can the service tell you when something changes? That is a webhook.\n\n300 questions at one a second take five minutes. For a job at night that is fine, and needs no speeding up.'),
      `import { BASE } from "./api.mjs";       // /limited allows five questions in two seconds

function createPace(gap) {
  let next = 0;
  return function turn() {
    const now = Date.now(), at = Math.max(now, next);
    next = at + gap;
    return new Promise(ready => setTimeout(ready, at - now));
  };
}
const ask = async () => (await fetch(\`\${BASE}/limited\`)).status;

const fast = await Promise.all(Array.from({ length: 8 }, ask));
console.log("all at once:", fast.join(" "));

await new Promise(ready => setTimeout(ready, 2100));            // a new window
const turn = createPace(450), start = Date.now();
const calm = await Promise.all(Array.from({ length: 8 }, async () => { await turn(); return ask(); }));
console.log("with a pace:", calm.join(" "), \`| \${((Date.now() - start) / 1000).toFixed(1)} s\`);`,
      B('وضعت `await pause(1000)` داخل كل عامل من الأربعة، فصارت أربعة أسئلة في الثانية. المسافة تُقاس بين كل الأسئلة، وليس داخل كل عامل.', 'You put `await pause(1000)` into each of the four workers, and that makes four questions a second. The gap is between all questions, and not inside each worker.'), { node: 1 }),
    L(B('إلغاء حقيقي', 'Cancelling for real'),
      B('في الأسبوع الماضي كانت المهلة تقول «لن أنتظر»، والعمل يستمر. أما `fetch` فتقبل **إشارة**، فيُغلق السؤال نفسه:\n\n```js\nconst response = await fetch(url, { signal: AbortSignal.timeout(8000) });\n```\n\nسطر واحد بدل الدالة `within` كلها، والمؤقت ينظف نفسه. **والمهلة تشمل قراءة الجسم أيضاً:** لو وصل الرقم بسرعة وتوقف الباقي في الطريق، رمت `response.json()` الخطأ.\n\n**ومن يضغط «إلغاء»؟** متحكم، كما في الأسبوع الماضي. والاثنان معاً: `AbortSignal.any`، وأيهما جاء أولاً يكفي.\n\n```js\nconst control = new AbortController();\ncancelButton.onclick = () => control.abort();\nconst signal = AbortSignal.any([control.signal, AbortSignal.timeout(8000)]);\n```\n\n| `error.name` | من أوقفه | ماذا تعرض |\n| --- | --- | --- |\n| `TimeoutError` | المهلة | «الخادم بطيء. حاول مرة أخرى» |\n| `AbortError` | الزائر، أو سؤال أحدث | **لا شيء** |\n| `TypeError` | الشبكة | «تحقق من الاتصال» |\n\n**ما الذي يُلغى؟** الخط، والباقي من الجواب. أما العمل عند الخادم فقد يكتمل إن كان قد بدأ. الإلغاء يوفّر عليك أنت، ولا يسحب طلباً وصل.\n\n**وبلا أي مهلة؟** ‏Node تنتظر فتح الباب نحو عشر ثوانٍ، ثم تنتظر بداية الجواب **خمس دقائق**. المتصفحات لها أرقام أخرى. ضع رقمك.\n\n**وفتح الخط له ثمن.** أربعة أسئلة متتالية إلى موقع على الإنترنت أخذت 164 ثم 59 ثم 61 ثم 61 جزءاً من الألف. الأول فتح الخط واتفق على التشفير، والبقية استعملته وهو مفتوح. `fetch` تفعل هذا وحدها، بشرط أن **تقرأ الجسم** أو تلغيه. جواب لا يقرؤه أحد قد يُبقي خطه محجوزاً.',
        'Last week the time limit said “I will not wait”, and the work went on. But `fetch` takes a **signal**, and the question itself is closed:\n\n```js\nconst response = await fetch(url, { signal: AbortSignal.timeout(8000) });\n```\n\nOne line in place of the whole function `within`, and the timer cleans up after itself. **The limit covers the reading of the body too:** if the number came fast and the rest got stuck on the way, `response.json()` throws the error.\n\n**And who presses “cancel”?** A controller, as last week. And for both together there is `AbortSignal.any`, where the one that comes first is enough.\n\n```js\nconst control = new AbortController();\ncancelButton.onclick = () => control.abort();\nconst signal = AbortSignal.any([control.signal, AbortSignal.timeout(8000)]);\n```\n\n| `error.name` | Who stopped it | What you show |\n| --- | --- | --- |\n| `TimeoutError` | the time limit | “The server is slow. Please try again” |\n| `AbortError` | the visitor, or a newer question | **nothing** |\n| `TypeError` | the network | “Please check your connection” |\n\n**What is cancelled?** The line, and the rest of the answer. But work at the server may be finished if it had begun. Cancelling saves you something, and does not take back an order that arrived.\n\n**And with no limit at all?** Node waits about ten seconds for the door to open, and then **five minutes** for the beginning of an answer. Browsers have other numbers. Set your own.\n\n**And opening a line has a price.** Four questions in a row to a site on the internet took 164, then 59, 61 and 61 milliseconds. The first opened the line and agreed on the encryption, and the others used it while it was open. `fetch` does this by itself, as long as you **read the body** or cancel it. An answer that nobody reads may keep its line busy.'),
      `import { BASE } from "./api.mjs";

async function ask(path, signal) {
  const start = Date.now();
  let result;
  try { result = (await fetch(BASE + path, { signal })).status; }
  catch (error) {
    result = error.name === "TimeoutError" ? "slow, please try again"
      : error.name === "AbortError" ? "(nothing is shown)"
      : "please check your connection";
  }
  return \`\${result}  after about \${Math.round((Date.now() - start) / 100) / 10} s\`;
}

console.log("fast  :", await ask("/slow?ms=100", AbortSignal.timeout(1000)));
console.log("slow  :", await ask("/slow?ms=3000", AbortSignal.timeout(500)));

const control = new AbortController();
setTimeout(() => control.abort(), 200);                       // the visitor presses “cancel”
console.log("cancel:", await ask("/slow?ms=3000", AbortSignal.any([control.signal, AbortSignal.timeout(5000)])));`,
      B('صنعت `AbortSignal.timeout(8000)` مرة في أول الملف واستعملتها لكل الأسئلة. بعد ثماني ثوانٍ تفشل كلها فوراً. لكل سؤال إشارته.', 'You made one `AbortSignal.timeout(8000)` at the top of the file and used it for all questions. After eight seconds they all fail at once. Each question needs a signal of its own.'), { node: 1 }),
    L(B('بحث يسأل وأنت تكتب', 'A search that asks while you type'),
      B('في الأسبوع 12 كان البحث داخل قائمة موجودة في الصفحة. والمتجر الكبير لا يرسل عشرة آلاف منتج، فالبحث عند الخادم. وكلمة من ستة أحرف ستة أسئلة، **وأجوبتها قد تصل بترتيب آخر.**\n\nثلاث عادات معاً، وكل منها سطر أو اثنان:\n\n1. **انتظر حتى تتوقف الأصابع:** مؤقت من ربع ثانية، يُلغى مع كل حرف.\n2. **ألغِ السؤال السابق** حين يبدأ سؤال جديد. جوابه لم يعد يهم أحداً.\n3. **لا تسأل عن الفارغ.** من مسح الخانة يريد البداية.\n\n```js\nlet timer, control;\ninput.addEventListener("input", () => {\n  clearTimeout(timer);\n  control?.abort();                               // the old question is of no use now\n  const word = input.value.trim();\n  if (word === "") return draw([]);\n  timer = setTimeout(async () => {\n    control = new AbortController();\n    try { draw(await search(word, control.signal)); }\n    catch (error) { if (error.name !== "AbortError") showError(error); }\n  }, 250);\n});\n```\n\n**لماذا يكفي الإلغاء لمشكلة الترتيب؟** السؤال الملغى يرمي `AbortError`، فلا يصل إلى `draw` أبداً. لا حاجة إلى رقم متسلسل ما دامت كل خطوة بعد السؤال تحترم الإشارة. فإن كان بعده عمل طويل لا يعرف الإشارة فأضف بعد كل انتظار: `if (signal.aborted) return;`.\n\n**وما يراه الزائر:** اترك النتائج القديمة مكانها مع علامة صغيرة أثناء البحث. شاشة تفرغ وتمتلئ مع كل حرف تتعب العين.\n\nاكتب في المثال `gri` بسرعة، وانظر إلى عدد الأسئلة. ثم اجعل الانتظار 0 بدل 250 وجرّب من جديد.',
        'In week 12 the search was inside a list that the page had. A large shop does not send ten thousand products, so the search is at the server. A word of six letters is six questions, **and their answers may come in another order.**\n\nThere are three habits, and each is a line or two:\n\n1. **Wait until the fingers stop:** a timer of a quarter of a second, which each letter cancels.\n2. **Cancel the last question** when a new one begins. Nobody cares about its answer any more.\n3. **Do not ask for nothing.** Who empties the field wants the beginning.\n\n```js\nlet timer, control;\ninput.addEventListener("input", () => {\n  clearTimeout(timer);\n  control?.abort();                               // the old question is of no use now\n  const word = input.value.trim();\n  if (word === "") return draw([]);\n  timer = setTimeout(async () => {\n    control = new AbortController();\n    try { draw(await search(word, control.signal)); }\n    catch (error) { if (error.name !== "AbortError") showError(error); }\n  }, 250);\n});\n```\n\n**Why is cancelling enough for the order of the answers?** A cancelled question throws an `AbortError`, so it never gets to `draw`. You need no running number as long as each step after the question respects the signal. If a long job follows that does not know the signal, add after each wait: `if (signal.aborted) return;`.\n\n**And what the visitor sees:** leave the old results where they are, with a small sign that you are searching. A screen that empties and fills with each letter is hard on the eyes.\n\nIn the example type `gri` fast, and look at the number of questions. Then make the wait 0 in place of 250, and try again.'),
      `<label>Search <input id="word" autocomplete="off"></label>
<p id="state">Type: blend, gri, box…</p>
<ul id="list"></ul>
<script>
const names = ["House blend", "Yirgacheffe", "Decaf", "Brava grinder", "Gift box"];
let asked = 0;
// stands in for the server: the shorter the word, the slower the answer
const search = (word, signal) => new Promise((ready, failed) => {
  asked += 1;
  const timer = setTimeout(() => ready(names.filter(n => n.toLowerCase().includes(word.toLowerCase()))), 1500 / word.length);
  signal.addEventListener("abort", () => { clearTimeout(timer); failed(signal.reason); });
});

const input = document.querySelector("#word"), state = document.querySelector("#state"), list = document.querySelector("#list");
function draw(found) {
  list.replaceChildren(...found.map(name => { const li = document.createElement("li"); li.textContent = name; return li; }));
}
let timer, control;
input.addEventListener("input", () => {
  clearTimeout(timer);
  control?.abort();
  const word = input.value.trim();
  if (word === "") { draw([]); state.textContent = "Type a word"; return; }
  timer = setTimeout(async () => {
    control = new AbortController();
    state.textContent = \`Searching for “\${word}”…\`;
    try {
      const found = await search(word, control.signal);
      draw(found);
      state.textContent = \`\${found.length} for “\${word}”, after \${asked} questions\`;
    } catch (error) { if (error.name !== "AbortError") state.textContent = "The search did not work."; }
  }, 250);
});
</script>`,
      B('عرضت رسالة خطأ حمراء مع كل حرف، لأن `catch` لم تفرّق. ‏`AbortError` ليس عطلاً، فأنت من ألغى.', 'A red error message showed with each letter, as the `catch` did not tell them apart. An `AbortError` is no fault, as you cancelled it yourself.'), { run: 'html' }),
    L(B('آخر كلمة قبل أن يغادر', 'The last word before they leave'),
      B('تريد أن تعرف هدى: كم سلة تُركت ولم تُرسل؟ يجب أن ترسل الصفحة رسالة قصيرة **وهي تُغلق**. و`fetch` عادية تُلغى مع الصفحة.\n\nالأداة المخصصة لهذا:\n\n```js\ndocument.addEventListener("visibilitychange", () => {\n  if (document.visibilityState === "hidden") navigator.sendBeacon("/visits", JSON.stringify(basket));\n});\n```\n\n‏`sendBeacon` تسلّم الرسالة للمتصفح، وهو يرسلها حين يستطيع، ولو أُغلقت الصفحة. لا جواب ولا تأكيد: تعيد `true` إن قبلها المتصفح.\n\n**لماذا `visibilitychange`؟** على الهاتف ينتقل الزائر إلى تطبيق آخر، ثم يغلق النظام الصفحة بعد ساعة **بلا أي حدث**. لحظة الاختفاء هي آخر لحظة مضمونة. و`unload` القديم لا يصل غالباً على الهاتف، ويبطئ زر الرجوع.\n\nومعنى ذلك أن الرسالة قد تُرسل أكثر من مرة: يخفي الصفحة ثم يعود. فضع فيها رقماً للزيارة، وعند الخادم الأخيرة تكفي.\n\n**ونوع الجسم له فخ رأيناه أمس.** النص العادي سؤال بسيط. أما `Blob` من نوع `application/json` إلى مصدر آخر فيسبقه سؤال، ويطلب من الخادم إذناً إضافياً، فيفشل بصمت في كثير من الأحيان. **أرسل نصاً، واقرأه في الخادم كـJSON.**\n\n| | `sendBeacon` | `fetch` مع `keepalive: true` |\n| --- | --- | --- |\n| الفعل | `POST` فقط | أي فعل |\n| معلومات مثل `authorization` | لا | نعم |\n| الجواب | لا | إن بقيت الصفحة |\n| الحجم | نحو 64 كيلوبايت | مثله |\n\n**ولا ترسل بها ما لا يجوز أن يضيع.** الطلب يُرسل بزر وجواب. وهذه للأعداد فقط. **ولا تجمع عن الناس ما لا تحتاج إليه:** عدد الأكياس يكفي، والاسم والجوال لا.',
        'Huda wants to know: how many baskets are left and never sent? The page has to send a short message **while it is closing**. A plain `fetch` is cancelled together with the page.\n\nThere is a tool made for this:\n\n```js\ndocument.addEventListener("visibilitychange", () => {\n  if (document.visibilityState === "hidden") navigator.sendBeacon("/visits", JSON.stringify(basket));\n});\n```\n\n`sendBeacon` hands the message to the browser, which sends it when it can, even if the page is closed. There is no answer and no receipt: it returns `true` if the browser took it.\n\n**Why `visibilitychange`?** On a phone the visitor goes to another app, and an hour later the system closes the page **without any event**. The moment when it is hidden is the last one that is sure. The old `unload` mostly does not come on a phone, and makes the back button slower.\n\nIt also means that the message may be sent more than once: the page is hidden, and the visitor comes back. So give the visit a number, and at the server the last one counts.\n\n**And the kind of body has a trap that we saw yesterday.** A plain text is a simple question. But a `Blob` of the kind `application/json` to another origin has a question before it, and needs one more permission from the server, so it often fails in silence. **Send a text, and read it as JSON at the server.**\n\n| | `sendBeacon` | `fetch` with `keepalive: true` |\n| --- | --- | --- |\n| the method | only `POST` | any |\n| headers such as `authorization` | no | yes |\n| the answer | no | if the page is still there |\n| the size | about 64 kilobytes | the same |\n\n**And do not send with it what must not get lost.** An order is sent with a button and an answer. This is only for counting. **And do not collect about people what you do not need:** the number of bags is enough, and the name and phone number are not.'),
      `<p>Go to another tab, come back, and read the list. Try it a few times.</p>
<button id="add">Add a bag</button> <span id="count">0</span>
<ol id="log"></ol>
<script>
const visit = Math.random().toString(36).slice(2, 8);       // one number for the visit, and nothing about the person
let bags = 0;
document.querySelector("#add").onclick = () => { bags += 1; document.querySelector("#count").textContent = bags; };

// in your page: const send = text => navigator.sendBeacon("https://your-server.example/visits", text);
const send = text => {
  const li = document.createElement("li");
  li.textContent = \`\${new Date().toLocaleTimeString("en-GB")}  \${text}\`;
  document.querySelector("#log").append(li);
  return true;
};

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") send(JSON.stringify({ visit, bags }));
});
</script>`,
      B('أرسلت السلة كل خمس ثوانٍ «كي لا يضيع شيء». ألف زائر يعني مئتي سؤال في الثانية. اللحظة الواحدة عند الاختفاء تكفي.', 'You sent the basket each five seconds “so that nothing gets lost”. A thousand visitors make two hundred questions a second. The one moment when the page is hidden is enough.'), { run: 'html' })
  ],
  practice: [
    P('شغّل مثال الصفحات، ثم غيّر `size` من 10 إلى 1000 واطبع `orders.length` من أول جواب.', 'Run the example about pages, then change the `size` from 10 to 1000 and print `orders.length` of the first answer.', '‏`20`: الخادم له حد أعلى، ولم يقل لك شيئاً.', '`20`: the server has a highest size, and told you nothing.'),
    P('في مثال السرعة غيّر 450 إلى 200 وشغّله.', 'In the example about the pace change 450 to 200 and run it.', 'تعود `429` في السطر الثاني: السرعة أعلى من خمسة أسئلة في ثانيتين.', 'The `429` is back in the second line: the pace is higher than five questions in two seconds.'),
    P('والخادم يعمل في نافذة أخرى، شغّل مثال الإلغاء، وانظر إلى نافذة الخادم بعد ثلاث ثوانٍ.', 'With the server running in another window, run the example about cancelling, and look at the window of the server after three seconds.', 'أسطر `/slow` كلها `200`، حتى التي أُلغيت. الخادم أكمل عمله ولم يسمعه أحد.', 'All lines for `/slow` say `200`, even the cancelled ones. The server finished its work, and nobody was listening.'),
    P('في مثال البحث اكتب `gri` بسرعة، ثم امسحه واكتبه ببطء شديد.', 'In the example of the search type `gri` fast, then clear it and type it very slowly.', 'مع السرعة سؤال واحد. ومع البطء ثلاثة أسئلة أخرى، والنتيجة نفسها.', 'Fast, it is one question. Slowly, it is three more, with the same result.'),
    P('في أدوات المطور، على موقع فيه بحث كبير، افتح `Network` واكتب في خانته كلمة من ستة أحرف.', 'In the developer tools, on a site with a large search, open `Network` and type a word of six letters into its field.', 'عدد الأسئلة، وبعضها مكتوب عنده `(canceled)`. العادات نفسها عند غيرك.', 'The number of questions, and some of them say `(canceled)`. Others have the same habits.'),
    P('في n8n افتح عقدة HTTP Request، ثم `Options`، وأضف `Pagination` ثم `Batching`.', 'In n8n open an HTTP Request node, go to `Options`, and add `Pagination` and then `Batching`.', 'رقم الصفحة أو الرابط التالي، وعدد الأسئلة والمسافة بينها. هي الدرسان الأول والثاني.', 'The page number or the next link, and the number of questions with the gap between them. They are lessons one and two.')
  ],
  drills: [
    D(B('اكتب `readAll(getPage)`: ‏`getPage(cursor)` تعيد وعداً بـ`{ items, next }`. ابدأ بـ`null`، وتوقف حين لا يوجد `next`. وإن عاد المؤشر نفسه الذي أرسلته فارمِ خطأ.', 'Write `readAll(getPage)`: `getPage(cursor)` returns a promise of `{ items, next }`. Begin with `null`, and stop when there is no `next`. If the same cursor comes back that you sent, throw an error.'),
      `async function readAll(getPage) {
  const page = await getPage(null);
  return page.items;
}`,
      { test: `const pages = { null: { items: [1, 2], next: "b" }, b: { items: [], next: "c" }, c: { items: [3], next: null } }, asked = [];
expect(await readAll(async cursor => { asked.push(cursor); return pages[cursor]; }), [1, 2, 3], "three pages, one of them empty");
expect(asked, [null, "b", "c"], "the cursors that were asked");
expect(await readAll(async () => ({ items: [9] })), [9], "one page without a next");
let n = 0, error;
try { await readAll(async () => { n += 1; if (n > 50) throw new Error("stop"); return { items: [1], next: "b" }; }); } catch (e) { error = e; }
assert(error && n <= 3, "the same cursor again and again has to end in an error, and it was asked " + n + " times");` },
      [B('صفحة فارغة ليست الأخيرة. انظر إلى `next` وليس إلى عدد العناصر.', 'An empty page is not the last. Look at `next`, and not at the number of items.'), B('حلقة `do { … } while (cursor)`، وقبل التغيير قارن `next` مع المؤشر الذي أرسلته.', 'A loop `do { … } while (cursor)`, and before you change it, compare `next` with the cursor that you sent.')],
      `async function readAll(getPage) {
  const all = [];
  let cursor = null;
  do {
    const { items, next } = await getPage(cursor);
    all.push(...items);
    if (next && next === cursor) throw new Error(\`the cursor \${next} came back again\`);
    cursor = next;
  } while (cursor);
  return all;
}`),
    D(B('اكتب `createPace(gap, now)`: تعيد دالة تقول **كم ننتظر** قبل السؤال التالي. الأول صفر، ثم مسافة `gap` بين كل بداية وبداية. و`now()` تعطي الوقت. من تأخر وحده لا ينتظر.', 'Write `createPace(gap, now)`: it returns a function that says **how long to wait** before the next question. The first is zero, and then there is a `gap` from each start to the next. `now()` gives the time. Who is late anyway does not wait.'),
      `function createPace(gap, now) {
  return () => gap;
}`,
      { test: `let time = 5000;
const waitFor = createPace(1000, () => time);
expect([waitFor(), waitFor(), waitFor()], [0, 1000, 2000], "three at the same moment");
time = 7500;
expect(waitFor(), 500, "2.5 seconds later");
time = 20000;
expect([waitFor(), waitFor()], [0, 1000], "after a long quiet time");` },
      [B('‏`let next = 0;` خارج الدالة الداخلية: موعد البداية التالية.', '`let next = 0;` outside the inner function: when the next one may start.'), B('‏`const at = Math.max(now(), next);` ثم `next = at + gap` والجواب `at - now()`.', '`const at = Math.max(now(), next);`, then `next = at + gap`, and the answer is `at - now()`.')],
      `function createPace(gap, now) {
  let next = 0;
  return () => {
    const time = now(), at = Math.max(time, next);
    next = at + gap;
    return at - time;
  };
}`),
    D(B('اكتب `messageFor(error)`: ‏`""` مع `AbortError`، و`"slow"` مع `TimeoutError`، و`"offline"` مع `TypeError`، و`"server"` إن كان في الخطأ `status` من 500، وأي شيء آخر `"problem"`.', 'Write `messageFor(error)`: `""` for an `AbortError`, `"slow"` for a `TimeoutError`, `"offline"` for a `TypeError`, `"server"` if the error has a `status` from 500 up, and `"problem"` for anything else.'),
      `function messageFor(error) {
  return error.message;
}`,
      { test: `const named = name => Object.assign(new Error("x"), { name });
expect(messageFor(named("AbortError")), "", "AbortError");
expect(messageFor(named("TimeoutError")), "slow", "TimeoutError");
expect(messageFor(new TypeError("Failed to fetch")), "offline", "TypeError");
expect(messageFor(Object.assign(new Error("x"), { status: 503 })), "server", "503");
expect(messageFor(Object.assign(new Error("x"), { status: 404 })), "problem", "404");
expect(messageFor(new Error("x")), "problem", "an error without a status");` },
      [B('كائن من الأسماء إلى الرسائل أقصر من أربع `if`.', 'An object from names to messages is shorter than four `if`.'), B('‏`""` قيمة صحيحة هنا، فاستعمل `??` وليس `||`.', '`""` is a right value here, so use `??` and not `||`.')],
      `function messageFor(error) {
  const byName = { AbortError: "", TimeoutError: "slow", TypeError: "offline" };
  return byName[error.name] ?? (error.status >= 500 ? "server" : "problem");
}`),
    D(B('اكتب `createLatest(ask)`: تعيد دالة `latest(value)` تنادي `ask(value, signal)`. كل نداء جديد يلغي إشارة السابق. والنداء الذي أُلغي يعيد `null` بدل أن يرمي، وأي خطأ آخر يُرمى.', 'Write `createLatest(ask)`: it returns a function `latest(value)` that calls `ask(value, signal)`. Each new call aborts the signal of the one before. A call that was aborted returns `null` and does not throw, and any other error is thrown.'),
      `function createLatest(ask) {
  return async function latest(value) {
    return ask(value);
  };
}`,
      { test: `if (typeof AbortController === "undefined") globalThis.AbortController = class { constructor() { const list = []; this.signal = { aborted: false, addEventListener: (_, f) => list.push(f) }; this.abort = () => { if (this.signal.aborted) return; this.signal.aborted = true; this.signal.reason = Object.assign(new Error("aborted"), { name: "AbortError" }); list.forEach(f => f()); }; } };
const signals = [], open = {};
const ask = (word, signal) => new Promise((ready, failed) => { signals.push(signal); open[word] = ready; signal?.addEventListener("abort", () => failed(signal.reason)); if (word === "bad") failed(new Error("down")); });
const latest = createLatest(ask);
const first = latest("g"), second = latest("gr");
expect(signals.map(signal => signal?.aborted), [true, false], "aborted, after a second call");
open.g("old"); open.gr("new");
expect([await first, await second], [null, "new"], "the two answers");
const third = latest("gri"); open.gri("newest");
expect(await third, "newest", "the third");
let error; try { await latest("bad"); } catch (e) { error = e; }
expect(error?.message, "down", "another error is thrown");` },
      [B('‏`let control;` خارج `latest`، وفي أولها `control?.abort()`.', '`let control;` outside `latest`, and `control?.abort()` at its beginning.'), B('‏`return await ask(…)` داخل `try`، وفي `catch`: إن كان `error.name === "AbortError"` أعد `null`.', '`return await ask(…)` inside a `try`, and in the `catch`: if `error.name === "AbortError"`, return `null`.')],
      `function createLatest(ask) {
  let control;
  return async function latest(value) {
    control?.abort();
    control = new AbortController();
    try { return await ask(value, control.signal); }
    catch (error) {
      if (error.name === "AbortError") return null;
      throw error;
    }
  };
}`),
    G('js', B('خانة البحث تسأل الخادم مع كل حرف، وقد يظهر جواب قديم. اجعلها تنتظر 200 جزء من الألف بعد آخر حرف، وتلغي السؤال السابق، ولا تسأل عن الفارغ بل تفرّغ القائمة. ‏`search(word, signal)` جاهزة.', 'The search field asks the server at each letter, and an old answer may show. Make it wait 200 milliseconds after the last letter, cancel the question before, and not ask for nothing but empty the list. `search(word, signal)` is ready.'),
      `const input = document.querySelector("#word"), list = document.querySelector("#list");

function draw(names) {
  list.replaceChildren(...names.map(name => {
    const li = document.createElement("li");
    li.textContent = name;
    return li;
  }));
}

input.addEventListener("input", async () => {
  draw(await search(input.value));
});`,
      `const names = () => $$('#list li').map(li => li.textContent)
type('#word', 'g'); await wait(60); type('#word', 'gi'); await wait(60); type('#word', 'gif')
expect(asked.length, 0, 'questions while the fingers are moving')
await wait(260); expect(asked, ['gif'], 'questions after a pause')
await wait(500); expect(names(), ['answer for gif'], 'the list')
type('#word', 'b'); await wait(260); type('#word', 'box'); await wait(900)
expect(asked, ['gif', 'b', 'box'], 'questions')
expect(stopped, ['b'], 'questions that were cancelled')
expect(names(), ['answer for box'], 'the slow answer for b must not show')
type('#word', '  '); await wait(300)
expect([asked.length, names().length], [3, 0], 'an empty field: questions, and lines in the list')
type('#word', 'tea'); await wait(50); type('#word', ''); await wait(500)
expect([asked.length, names().length], [3, 0], 'typed and emptied at once: questions, and lines in the list')`,
      [B('‏`let timer, control;` خارج المستمع. وفي أوله: `clearTimeout(timer)` و`control?.abort()`.', '`let timer, control;` outside the listener. At its beginning: `clearTimeout(timer)` and `control?.abort()`.'), B('داخل المؤقت: متحكم جديد، ثم `try`. و`AbortError` وحده يُهمل بصمت.', 'Inside the timer: a new controller, and then a `try`. Only an `AbortError` is dropped in silence.')],
      `const input = document.querySelector("#word"), list = document.querySelector("#list");

function draw(names) {
  list.replaceChildren(...names.map(name => {
    const li = document.createElement("li");
    li.textContent = name;
    return li;
  }));
}

let timer, control;
input.addEventListener("input", () => {
  clearTimeout(timer);
  control?.abort();
  const word = input.value.trim();
  if (word === "") return draw([]);
  timer = setTimeout(async () => {
    control = new AbortController();
    try { draw(await search(word, control.signal)); }
    catch (error) { if (error.name !== "AbortError") throw error; }
  }, 200);
});`, { html: `<label>Search <input id="word" autocomplete="off"></label>
<ul id="list"></ul>
<script>
// stands in for the server: a short word takes longer
var asked = [], stopped = [];
function search(word, signal) {
  asked.push(word);
  return new Promise((ready, failed) => {
    let open = true;
    const timer = setTimeout(() => { open = false; ready(["answer for " + word]); }, word.length === 1 ? 700 : 150);
    signal?.addEventListener("abort", () => { clearTimeout(timer); if (open) stopped.push(word); failed(signal.reason); });
  });
}
</script>`, h: 180 })
  ],
  code: [
    C(B('كل الصفحات، بمسافة وبمهلة', 'All pages, with a pace and a time limit'), `// const orders = await readPages(page => \`https://api.example.com/orders?page=\${page}\`, { gap: 1000 });
export async function readPages(urlFor, { gap = 0, ms = 15_000, most = 1000 } = {}) {
  const all = [];
  for (let page = 1; page <= most; page += 1) {
    const response = await fetch(urlFor(page), { signal: AbortSignal.timeout(ms) });
    if (!response.ok) throw new Error(\`\${response.status} for page \${page}\`);
    const { orders, pages } = await response.json();        // the names differ in each API
    all.push(...orders);
    if (page >= pages) return all;
    await new Promise(ready => setTimeout(ready, gap));
  }
  throw new Error(\`more than \${most} pages: something is wrong\`);
}`, { node: 1 })
  ],
  words: [
    W('pagination', 'تقسيم قائمة طويلة إلى صفحات', 'a long list given in pages', 'Without pagination the answer is too large.'),
    W('cursor', 'علامة تقول من أين نكمل', 'a mark that says where to go on', 'Send the cursor of the last answer.'),
    W('pace', 'السرعة التي نسأل بها', 'how fast we ask', 'A pace of one question a second.'),
    W('connection', 'الخط المفتوح بين برنامجين', 'the open line between two programs', 'The second request uses the same connection.'),
    W('latency', 'الزمن حتى يبدأ الجواب', 'the time until the answer begins', 'The latency is high on a weak network.'),
    W('beacon', 'رسالة قصيرة ترسلها الصفحة وهي تُغلق', 'a short message that a page sends while it closes', 'The beacon carries the number of bags.')
  ],
  read: [
    R('MDN: AbortSignal', 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal', '‏`timeout()` و`any()` مع أمثلة جاهزة.', '`timeout()` and `any()`, with ready examples.'),
    R('MDN: Navigator.sendBeacon()', 'https://developer.mozilla.org/en-US/docs/Web/API/Navigator/sendBeacon', 'لماذا `visibilitychange` وليس `unload`، بالتفصيل.', 'Why `visibilitychange` and not `unload`, in detail.')
  ],
  challenge: B('أضف إلى `products.html` من أمس بحثاً يسأل `/products?q=` أثناء الكتابة بالعادات الثلاث. ثم اكتب `report.mjs`: يقرأ كل الطلبات بصفحات من خمسة وبمسافة 100 جزء من الألف، ويطبع العدد والمجموع لكل حالة (`new` و`paid` و`shipped`)، ويقارن عدده مع `total`، ويحذّر إن اختلفا.',
        'Give yesterday\'s `products.html` a search that asks `/products?q=` while you type, with the three habits. Then write `report.mjs`: it reads all orders in pages of five with a gap of 100 milliseconds, prints the number and the sum for each status (`new`, `paid` and `shipped`), compares its number with `total`, and warns if they differ.'),
  quiz: [
    T(B('الحد 120 سؤالاً في الدقيقة. كم جزءاً من الألف بين كل بداية وبداية؟', 'The limit is 120 questions a minute. How many milliseconds are there from one start to the next?'), ['500', '500 ms'], B('‏60000 ÷ 120. والمسافة بين كل الأسئلة معاً، وليس لكل عامل.', '60000 ÷ 120. And the gap is between all questions together, not for each worker.'), {}),
    T(B('أي خطأ (`error.name`) ترميه `fetch` حين تنتهي `AbortSignal.timeout(8000)`؟', 'Which error (`error.name`) does `fetch` throw when an `AbortSignal.timeout(8000)` is up?'), ['TimeoutError'], B('أما `control.abort()` فتعطي `AbortError`، ولكل منهما رسالة مختلفة للزائر.', 'But `control.abort()` gives an `AbortError`, and the visitor sees a different message for each.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst total = 47, size = 10;\nconsole.log(Math.ceil(total / size));\n```', 'What is printed?\n\n```js\nconst total = 47, size = 10;\nconsole.log(Math.ceil(total / size));\n```'), ['5'], B('الصفحة الأخيرة فيها سبعة فقط، وهي صفحة كاملة في العدّ.', 'The last page has only seven, and it counts as a page.'), {}),
    Q(B('سألت `/orders` مرة واحدة وجمعت، والمجموع أصغر من الحقيقة. ما السبب الأقرب؟', 'You asked `/orders` once and added up, and the sum is too small. What is the most likely reason?'), [
      B('وصلت الصفحة الأولى فقط', 'only the first page came'),
      B('بعض الأرقام وصلت كنصوص', 'some numbers came as texts'),
      B('الجواب قُرئ قبل أن يكتمل', 'the answer was read before it was complete'),
      B('الخادم يقرّب الأرقام إلى أسفل', 'the server rounds the numbers down')
    ], B('قارن عدد ما وصل مع `total` في أول مرة تستعمل أي قائمة.', 'Compare what came with `total` the first time that you use any list.')),
    Q(B('لماذا المؤشر أفضل من رقم الصفحة في قائمة تتغير؟', 'Why is a cursor better than a page number for a list that changes?'), [
      B('يكمل بعد عنصر بعينه', 'it goes on after a certain item'),
      B('يجعل الجواب أصغر حجماً', 'it makes the answer smaller'),
      B('يعمل بلا أي مفتاح دخول', 'it works without a login key'),
      B('يعطي كل الصفحات معاً', 'it gives all pages together')
    ], B('حذف عنصر سابق لا يحرّك مكانك، فلا يضيع شيء ولا يتكرر.', 'If an earlier item is removed, your place does not move, so nothing is lost or comes twice.')),
    Q(B('أربعة عمّال، وكل منهم ينتظر ثانية بين سؤالين. كم سؤالاً في الدقيقة تقريباً؟', 'There are four workers, and each waits a second between two questions. About how many questions a minute is that?'), [
      B('240', '240'),
      B('60', '60'),
      B('15', '15'),
      B('4', '4')
    ], B('لكل عامل ستون. إن كان الحد 60 فالموعد يُحجز من مكان واحد للجميع.', 'Each worker makes sixty. If the limit is 60, the times are booked in one place for all.')),
    Q(B('ألغيت `POST /orders` بعد ثانية. ما الذي تعرفه؟', 'You cancelled a `POST /orders` after a second. What do you know?'), [
      B('ربما أُنشئ الطلب', 'the order may have been made'),
      B('الطلب لم يُنشأ', 'the order was not made'),
      B('الخادم حذف الطلب', 'the server removed the order'),
      B('سيصل الجواب لاحقاً', 'the answer will come later')
    ], B('الإلغاء يغلق الخط عندك، ولا يسحب ما وصل. والمفتاح يحل ذلك.', 'To cancel closes the line on your side, and takes nothing back that arrived. The key solves that.')),
    Q(B('أي لحظة تختار لإرسال آخر رسالة من صفحة على هاتف؟', 'Which moment do you choose for the last message of a page on a phone?'), [
      B('حين تختفي الصفحة', 'when the page is hidden'),
      B('حين يأتي `unload`', 'when `unload` comes'),
      B('كل خمس ثوانٍ', 'each five seconds'),
      B('حين تُفتح الصفحة', 'when the page opens')
    ], B('بعد الاختفاء قد يغلقها النظام بلا أي حدث، فهذه آخر لحظة مضمونة.', 'After that the system may close it without any event, so this is the last moment that is sure.')),
    O(B('كتب الزائر `b` ثم توقف، ثم كتب `box`. رتّب ما يحدث في بحث سليم.', 'A visitor typed `b`, stopped, and then typed `box`. Put in order what happens in a sound search.'), [
      B('تمر ربع ثانية بعد `b`', 'a quarter of a second passes after `b`'),
      B('يُسأل الخادم عن `b`', 'the server is asked for `b`'),
      B('تأتي أحرف جديدة', 'new letters come'),
      B('يُلغى سؤال `b`', 'the question for `b` is cancelled'),
      B('يُسأل عن `box`', '`box` is asked for'),
      B('تظهر نتائج `box`', 'the results of `box` show')
    ], B('جواب `b` لا يصل إلى الشاشة أبداً، مهما تأخر.', 'The answer for `b` never gets to the screen, however late it comes.'))
  ]
};
