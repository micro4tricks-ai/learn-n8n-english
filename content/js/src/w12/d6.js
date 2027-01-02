// JavaScript week 12, day 6 — review, the project of month three (the order page of the shop: shelf, basket, form, storage, one sending), and the test of the week.
// The project was checked 2027-01-02 in Edge and Chrome: the solution gets 20 of 20, an empty file gets 0, and each of 38 single mistakes put in on purpose gets less than 20.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('صفحة الطلب تعمل', 'The order page works'),
  goal: B('تجمع الشهر الثالث كله في صفحة واحدة: رف يُبنى من البيانات، وسلة لا تكذب، ونموذج يرسل مرة واحدة، وذاكرة تصمد. ثم اختبار الأسبوع.',
        'You bring the whole of month three together in one page: a shelf built from data, a basket that does not lie, a form that sends once, and a memory that holds. Then the test of the week.'),
  review: [
    B('الصفحة شجرة عناصر. ‏`querySelector` يعطي الأول أو `null`، و`closest` يصعد من الزر إلى بطاقته.', 'The page is a tree of elements. `querySelector` gives the first or `null`, and `closest` goes up from a button to its card.'),
    B('كل ما لم تكتبه بنفسك يدخل بـ`textContent`. والشكل في `<template>`، والنسخة بـ`cloneNode(true)`.', 'All that you did not write yourself goes in with `textContent`. The look is in a `<template>`, and the copy comes from `cloneNode(true)`.'),
    B('الحقيقة في متغير واحد. الضغطة تغيّر البيانات، ثم ترسم `render()` الشاشة منها.', 'The truth is in one variable. A press changes the data, and then `render()` draws the screen from them.'),
    B('مستمع واحد على القائمة يكفي مئة زر، ويعمل مع ما يُرسم غداً.', 'One listener on the list is enough for a hundred buttons, and works with what is drawn tomorrow.'),
    B('النموذج: نظّف ثم افحص، والرسالة بعد مغادرة الحقل، وأربع حالات للإرسال، ومفتاح واحد لكل طلب.', 'The form: clean and then check, a message after a field was left, four states of sending, and one key for each order.'),
    B('المخزن راحة وليس شرطاً: قد يكون ممنوعاً أو ممتلئاً أو تالفاً أو قديماً، والصفحة تعمل.', 'The store is a comfort and not a condition: it may be blocked, full, damaged or old, and the page works.')
  ],
  project: B('**مشروع الشهر الثالث: صفحة الطلب.** ريم تفتحها على هاتفها في الطريق، تضع القهوة في السلة، وتكتب اسمها، وترسل. والشبكة ضعيفة. الـHTML والتنسيق والمنتجات جاهزة، ولا شيء يتحرك. اكتب ملفاً واحداً: `app.js`. **لا تغيّر بقية الملفات.**\n\n```text\nshop/\n  index.html   style.css\n  data.js            PRODUCTS, DELIVERY, MOST\n  send.js            sendOrder(order, done): stands in for the internet\n  app.js             <- you write this one\n  check-app.js       the checker\n```\n\nضع هذا السطر مؤقتاً **فوق** سطر `data.js`، وافتح الصفحة في Chrome أو Edge:\n\n```html\n<script src="check-app.js"></script>\n```\n\nيستعمل الفاحص صفحتك كما يستعملها عميل، عشرات المرات في إطارات مخفية. له مخزن خاص به وإرسال خاص به، فلا يمس سلتك ولا يرسل شيئاً. والنتيجة من 20 في آخر الصفحة.\n\n**المطلوب:**\n\n1. **الرف:** بطاقة لكل منتج من قالب `#card`، وكل اسم نصّ. والمنتهي زره معطّل ومكتوب عليه `Sold out`.\n2. **السلة:** سطر لكل منتج من قالب `#line`. الأزرار تزيد وتنقص وتحذف، والإنقاص عند 1 يحذف السطر، ولا أكثر من `MOST`.\n3. **الأرقام:** العدد في الأعلى، والبضاعة، والتوصيل (`DELIVERY`: مجاني من 150)، والمجموع. والسلة الفارغة تُظهر `#empty`، وتُخفي `#sums` و`#clear`، وتعطّل `#send`.\n4. **البحث:** يرشّح مع كل حرف بلا فرق بين الكبير والصغير، ويبقى بعد الإضافة. والعدد في `#found`.\n5. **الذاكرة:** السلة في `localStorage` بالمفتاح `mokha-basket` والشكل `{ version: 1, lines: [{ id, bags }] }`. الصفحة تعمل ولو مُنع المخزن أو تلف، وتتجاهل نسخة أخرى ومنتجاً لم يعد يُباع، وتتبع السلة إن تغيّرت في نافذة أخرى. **ولا شيء عن العميل في المخزن.**\n6. **الرسائل:** بعد مغادرة الحقل، وتذهب حين يصح، ومعها `aria-invalid`. الجوال بأرقام عربية أو مسافات أو `+966` صحيح.\n7. **الطلب:** ‏`{ key, name, phone, branch, extras, note, lines }` نظيفاً، و`extras` مصفوفة، وبلا أي سعر.\n8. **الإرسال:** مرة واحدة ولو ضُغط خمس مرات. والفشل لا يمسح شيئاً، والمحاولة التالية بالمفتاح نفسه. والنجاح يعرض رقم الطلب ويفرّغ السلة والنموذج.\n9. **الإفراغ:** يسأل بنافذة `#sure` أولاً. وEscape معناه لا.\n\n**طريقة العمل:** ابدأ بـ`drawShelf()`، ثم `render()` من سلة مكتوبة بيدك، ثم الضغطات، ثم المخزن، ثم النموذج. احفظ في git بعد كل جزء. لا تنظر إلى الحل قبل 15 من 20.\n\n**جرّب الفشل بعينك:** افتح الصفحة وفي آخر عنوانها `?fail`. أول محاولة لكل طلب تضيع.\n\n**وإن أردت طلباً حقيقياً:** ضع دالة اليوم الرابع مكان التي في `send.js`، بعنوان Webhook من n8n عندك. ويجب أن يرد بـJSON فيه `id`.',
        '**The project of month three: the order page.** Reem opens it on a phone on the way, puts coffee into the basket, writes a name, and sends. And the network is weak. The HTML, the style and the products are ready, and nothing moves. Write one file: `app.js`. **Do not change the other files.**\n\n```text\nshop/\n  index.html   style.css\n  data.js            PRODUCTS, DELIVERY, MOST\n  send.js            sendOrder(order, done): stands in for the internet\n  app.js             <- you write this one\n  check-app.js       the checker\n```\n\nFor now, put this line **above** the line of `data.js`, and open the page in Chrome or Edge:\n\n```html\n<script src="check-app.js"></script>\n```\n\nThe checker uses your page as a customer does, dozens of times, in hidden frames. It has a storage and a sending of its own, so it does not touch your basket and sends nothing. The result, out of 20, is at the end of the page.\n\n**What is asked:**\n\n1. **The shelf:** a card for each product from the template `#card`, and every name is text. What is sold out has a disabled button that says `Sold out`.\n2. **The basket:** a line for each product from the template `#line`. The buttons add, take away and remove. One less at 1 removes the line, and there are never more than `MOST`.\n3. **The numbers:** the count at the top, the goods, the delivery (`DELIVERY`: free from 150), and the total. An empty basket shows `#empty`, hides `#sums` and `#clear`, and disables `#send`.\n4. **The search:** it filters with each letter, large or small, and stays after something was added. The count is in `#found`.\n5. **The memory:** the basket is in `localStorage`, with the key `mokha-basket` and the shape `{ version: 1, lines: [{ id, bags }] }`. The page works even when the storage is blocked or damaged, ignores another version and a product that is no longer sold, and follows when the basket changes in another tab. **And nothing about the customer is in the storage.**\n6. **The messages:** after a field was left, and gone when it is right, with `aria-invalid`. A mobile number in Arabic digits, with spaces or with `+966`, is right.\n7. **The order:** a clean `{ key, name, phone, branch, extras, note, lines }`, with `extras` as an array, and without any price.\n8. **The sending:** once, even after five presses. A failure wipes out nothing, and the next try has the same key. Success shows the number of the order and empties basket and form.\n9. **Emptying:** it asks first, with the window `#sure`. And Escape means no.\n\n**How to work:** start with `drawShelf()`, then `render()` from a basket that you wrote by hand, then the presses, then the storage, then the form. Save to git after each part. Do not look at the solution before 15 of 20.\n\n**See the failure with your own eyes:** open the page with `?fail` at the end of its address. The first try of each order gets lost.\n\n**And if you want a real order:** put the function of day 4 in place of the one in `send.js`, with the address of a Webhook in your own n8n. It has to answer with JSON that has an `id`.'),
  data: `// ----- index.html -----
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Order | Mokha Coffee</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="bar">
    <strong>Mokha Coffee</strong>
    <a href="#basket">Basket: <b id="count">0</b></a>
  </header>

  <main>
    <section aria-labelledby="t-shelf">
      <h1 id="t-shelf">Order for today</h1>
      <p><label>Find <input id="q" type="search"></label> <span role="status"><b id="found"></b> products</span></p>
      <div id="shelf"></div>
    </section>

    <section id="basket" aria-labelledby="t-basket">
      <h2 id="t-basket">Your basket</h2>
      <p id="empty">Nothing here yet.</p>
      <ul id="lines"></ul>
      <dl id="sums" hidden>
        <dt>Goods</dt><dd id="goods"></dd>
        <dt>Delivery</dt><dd id="delivery"></dd>
        <dt>Total, SAR</dt><dd id="total"></dd>
      </dl>
      <button type="button" id="clear" class="quiet" hidden>Empty the basket</button>
    </section>

    <form id="order" novalidate aria-labelledby="t-order">
      <h2 id="t-order">Who is it for?</h2>
      <p><label>Name <input name="name" required autocomplete="name" aria-describedby="e-name"></label>
        <span class="error" id="e-name"></span></p>
      <p><label>Mobile <input name="phone" required type="tel" autocomplete="tel" aria-describedby="e-phone"></label>
        <span class="error" id="e-phone"></span></p>
      <p><label>Nearest branch
        <select name="branch" required aria-describedby="e-branch">
          <option value="">Choose…</option><option>Olaya</option><option>Malqa</option><option>Airport</option>
        </select></label>
        <span class="error" id="e-branch"></span></p>
      <fieldset>
        <legend>With the order</legend>
        <label><input type="checkbox" name="extras" value="wrapping"> wrapping</label>
        <label><input type="checkbox" name="extras" value="card"> a card</label>
        <label><input type="checkbox" name="extras" value="grinding"> grind it</label>
      </fieldset>
      <p><label>Note <textarea name="note" rows="2"></textarea></label></p>
      <button id="send">Send the order</button>
      <p id="state" role="status"></p>
    </form>
  </main>

  <dialog id="sure" aria-labelledby="t-sure">
    <h2 id="t-sure">Empty the whole basket?</h2>
    <form method="dialog">
      <button value="no" class="quiet">No</button>
      <button value="yes">Empty it</button>
    </form>
  </dialog>

  <template id="card">
    <article class="card">
      <h3></h3>
      <p><b class="price"></b> SAR</p>
      <button type="button" data-do="more"><span aria-hidden="true">+</span> Add</button>
    </article>
  </template>

  <template id="line">
    <li>
      <span class="name"></span>
      <button type="button" data-do="less" aria-label="One less">−</button>
      <b class="bags"></b>
      <button type="button" data-do="more" aria-label="One more">+</button>
      <span class="sum"></span>
      <button type="button" data-do="remove" class="quiet">Remove</button>
    </li>
  </template>

  <script src="data.js"></script>
  <script src="send.js"></script>
  <script src="app.js"></script>
</body>
</html>

// ----- style.css -----
/* The look is ready. The classes are used by the HTML; your app.js needs none of them. */
:root {
  color-scheme: light dark;
  --brand: light-dark(hsl(30 70% 26%), hsl(30 60% 65%));
  --on-brand: light-dark(white, hsl(30 25% 10%));
  --text: light-dark(hsl(30 25% 13%), hsl(33 40% 90%));
  --page: light-dark(hsl(33 50% 97%), hsl(28 23% 9%));
  --panel: light-dark(hsl(34 47% 91%), hsl(28 20% 15%));
  --line: light-dark(hsl(30 25% 60%), hsl(30 15% 45%));
  --error: light-dark(hsl(3 65% 38%), hsl(5 80% 75%));
}
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.5; color: var(--text); background: var(--page); }
h1, h2, h3, p, ul, dl, dd { margin: 0; }
h1 { font-size: 1.75rem; line-height: 1.25; }
h2 { font-size: 1.25rem; }
h3 { font-size: 1rem; overflow-wrap: anywhere; }
button, input, select, textarea { font: inherit; }
input:not([type="checkbox"]), select, textarea { width: 100%; min-height: 44px; padding: 8px; border: 1px solid var(--line); border-radius: 8px; color: inherit; background: var(--page); }
:is(input, select, textarea)[aria-invalid="true"] { border-color: var(--error); border-width: 2px; }
button { min-width: 44px; min-height: 44px; padding: 0 16px; border: 0; border-radius: 8px; font-weight: 700; color: var(--on-brand); background: var(--brand); cursor: pointer; }
button:disabled { opacity: 0.55; cursor: default; }
button.quiet { color: var(--brand); background: none; border: 1px solid currentColor; }
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }
.bar { position: sticky; top: 0; z-index: 10; display: flex; justify-content: space-between; align-items: center; min-height: 52px; padding: 0 16px; background: var(--panel); }
.bar a { color: var(--brand); }
main { display: grid; gap: 32px; max-width: 64rem; margin-inline: auto; padding: 16px; grid-template-columns: minmax(0, 1fr); }
[id] { scroll-margin-top: 68px; }
section, form#order { display: grid; gap: 16px; align-content: start; }
#shelf { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr)); }
.card { display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 8px; background: var(--panel); }
.card button { margin-top: auto; }
#lines { display: grid; gap: 8px; padding: 0; list-style: none; }
#lines li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid var(--line); }
#lines .name { flex: 1 1 100%; }
#lines .sum { margin-inline-start: auto; }
#sums { display: grid; grid-template-columns: 1fr auto; gap: 4px 16px; }
#sums dd { text-align: end; font-variant-numeric: tabular-nums; }
#total { font-weight: 700; }
fieldset { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 0; border: 1px solid var(--line); border-radius: 8px; }
fieldset label { display: flex; align-items: center; gap: 8px; min-height: 44px; }
.error { color: var(--error); }
dialog { border: 0; border-radius: 8px; padding: 24px; color: var(--text); background: var(--page); }
dialog::backdrop { background: rgb(0 0 0 / 0.5); }
dialog form { display: flex; gap: 12px; margin-top: 16px; }
@media (width >= 56rem) {
  main { grid-template-columns: minmax(0, 1fr) 20rem; }
  main > :first-child { grid-row: span 2; }
}

// ----- data.js -----
// What the shop sells today, and its rules. In week 14 this list comes from a server.
const PRODUCTS = [
  { id: "house", name: "House blend", price: 25 },
  { id: "yirga", name: "Yirgacheffe", price: 30 },
  { id: "decaf", name: "Decaf", price: 28, soldOut: true },
  { id: "papers", name: "Filter papers <100 in a box>", price: 12.5 },
  { id: "gift", name: "Gift box", price: 150 },
  { id: "brava", name: "Brava grinder", price: 420 }
];
const DELIVERY = { price: 20, freeFrom: 150 };   // SAR; free when the goods cost 150 or more
const MOST = 20;                                  // of one product, in one order

// ----- send.js -----
// Stands in for the internet: an answer takes a second. It calls done(error), or done(null, { id }).
// Open the page with ?fail at the end of its address, and the first try of each order gets no answer.
// When your page is ready, put the function of day 4 here, with the address of your own webhook.
const tried = new Set();
let lastId = 1044;
function sendOrder(order, done) {
  console.log("sent:", structuredClone(order));
  const lost = location.search === "?fail" && !tried.has(order.key);
  tried.add(order.key);
  setTimeout(() => lost ? done(new Error("no answer")) : done(null, { id: ++lastId }), 1000);
}

// ----- check-app.js -----
// The checker of the month project. Put this line ABOVE the line of data.js, and take it out when you have finished:
//   <script src="check-app.js"></script>
// It opens your page again and again in hidden frames and uses it like a customer. It brings its own storage and its own
// sendOrder, so your basket stays as it is, and nothing is sent.
{
  const head = document.head.innerHTML, holder = document.createElement("div");
  holder.innerHTML = document.body.innerHTML;                     // before app.js has touched it
  holder.querySelectorAll("script").forEach(s => s.remove());
  const body = holder.innerHTML;

  const START = \`<script>
    const box = frameElement.box, mode = frameElement.mode, stop = name => { throw new DOMException("the checker says so", name); };
    const fake = { getItem: k => mode === "blocked" ? stop("SecurityError") : box.get(String(k)) ?? null,
      setItem: (k, v) => { if (mode === "full" || mode === "blocked") stop(mode === "full" ? "QuotaExceededError" : "SecurityError"); box.set(String(k), String(v)); },
      removeItem: k => { box.delete(String(k)); }, clear: () => box.clear(), key: i => [...box.keys()][i] ?? null, get length() { return box.size; } };
    Object.defineProperty(window, "localStorage", { configurable: true, get: () => mode === "blocked" ? stop("SecurityError") : fake });
    window.broken = []; addEventListener("error", e => broken.push(e.message));
    window.sent = []; window.alert = () => broken.push("an alert");
  <\\/script><script src="data.js"><\\/script><script>
    if (mode === "tag") PRODUCTS[4].name = "Gift box <i>new</i>";
    function sendOrder(order, done) { sent.push({ order: structuredClone(order), done }); }
  <\\/script><script src="app.js"><\\/script>\`;

  const nap = ms => new Promise(r => setTimeout(r, ms ?? 20));
  const open = (box = new Map(), mode = "") => new Promise(ready => {
    const frame = document.createElement("iframe");
    frame.style.cssText = "all: initial; position: fixed; left: -6000px; top: 0; border: 0; width: 900px; height: 900px";
    Object.assign(frame, { box, mode });
    frame.onload = () => {
      const win = frame.contentWindow, doc = frame.contentDocument, $ = s => doc.querySelector(s), $$ = s => [...doc.querySelectorAll(s)];
      const need = (s, where = doc) => where.querySelector(s) ?? (() => { throw new Error("there is no " + s); })();
      const fire = (el, type) => el.dispatchEvent(new win.Event(type, { bubbles: true }));
      const F = { win, doc, box, $, $$, need, text: s => need(s).textContent.trim(),
        card: id => $$("#shelf .card")[win.eval("PRODUCTS").findIndex(p => p.id === id)] ?? (() => { throw new Error("there is no card for " + id); })(),
        add: (id, times = 1) => { for (let i = 0; i < times; i++) need("button", F.card(id)).click(); },
        lines: () => $$("#lines > li").map(li => need(".name", li).textContent + " " + need(".bags", li).textContent),
        press: (row, what) => need(\`[data-do=\${what}]\`, $$("#lines > li")[row]).click(),
        sums: () => ["#goods", "#delivery", "#total"].map(s => Number(F.text(s).replace(",", "")) || 0),
        write: (name, value) => { const el = need(\`#order [name=\${name}]\`); el.value = value; fire(el, "input"); fire(el, "change"); },
        leave: name => need(\`#order [name=\${name}]\`).dispatchEvent(new win.FocusEvent("focusout", { bubbles: true })),
        errors: () => ["name", "phone", "branch"].filter(n => F.text("#e-" + n)),
        fill: () => { F.write("name", "  Reem "); F.write("phone", "٠٥٠ ١٢٣-٤٥٦٧"); F.write("branch", "Malqa"); need("#order [value=card]").checked = need("#order [value=grinding]").checked = true; F.write("note", "ring twice "); },
        send: () => need("#order").dispatchEvent(new win.Event("submit", { bubbles: true, cancelable: true })) };
      setTimeout(ready, 30, F);
    };
    frame.srcdoc = \`<!doctype html><html lang="en"><head>\${head}</head><body>\${body}\${START}</body></html>\`;
    document.body.append(frame);
  });

  addEventListener("load", async () => {
    const results = [], show = v => JSON.stringify(v), same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want)} and found \${show(got)}\`;
    const check = async (title, test) => {
      let why;
      try { why = await test(); } catch (error) { why = error.message; }
      const first = [...document.querySelectorAll("iframe")].flatMap(f => f.contentWindow?.broken ?? [])[0];
      document.querySelectorAll("iframe").forEach(f => { if (f.box) f.remove(); });
      results.push({ title, why: why || (first ? "a red line in the console: " + first : "") });
    };
    const all = (...tests) => tests.find(Boolean) ?? "";

    await check("the shelf shows every product, and names stay text", async () => { const F = await open(new Map(), "tag"), P = F.win.eval("PRODUCTS"); F.add("gift"); return all(same(F.$$("#shelf .card h3").map(h => h.textContent), P.map(p => p.name), "the names"), same(F.$$("#shelf .price").map(p => Number(p.textContent)), P.map(p => p.price), "the prices"), same(F.lines(), ["Gift box <i>new</i> 1"], "a name with a tag in the basket")); });
    await check("what is sold out cannot be added", async () => { const F = await open(), b = F.need("button", F.card("decaf")); b.click(); return all(!b.disabled && "the button of Decaf can be pressed", !b.textContent.toLowerCase().includes("sold out") && "the button does not say “Sold out”", F.need("button", F.card("house")).disabled && "House blend is not sold out"); });
    await check("adding: one line for each product, and the number at the top", async () => { const F = await open(); F.add("house", 2); F.add("papers"); F.need("span", F.card("house")).click(); return all(same(F.lines(), ["House blend 3", "Filter papers <100 in a box> 1"], "the lines"), same(F.text("#count"), "4", "#count")); });
    await check("the sums: goods, delivery, total", async () => { const F = await open(); F.add("house", 2); F.add("papers"); const a = F.sums(); F.add("house", 3); F.add("papers"); const b = F.sums(); return all(same(a, [62.5, 20, 82.5], "2 House and 1 papers"), same(b, [150, 0, 150], "goods of exactly 150")); });
    await check("more, less and remove", async () => { const F = await open(); F.add("house"); F.add("yirga", 2); F.press(0, "more"); F.press(1, "less"); const a = F.lines(); F.press(1, "less"); const b = F.lines(); F.press(0, "remove"); return all(same(a, ["House blend 2", "Yirgacheffe 1"], "more on the first, less on the second"), same(b, ["House blend 2"], "less at 1 takes the line away"), same([F.lines().length, F.text("#count")], [0, "0"], "after remove")); });
    await check("an empty basket: its words show, the sums do not, and nothing can be sent", async () => { const F = await open(), see = () => [F.need("#empty").hidden, F.need("#sums").hidden, F.need("#clear").hidden, F.need("#send").disabled]; const a = see(); F.add("gift"); const b = see(); F.press(0, "remove"); return all(same(a, [false, true, true, true], "at the start: #empty hidden, #sums hidden, #clear hidden, #send disabled"), same(b, [true, false, false, false], "with one product"), same(see(), [false, true, true, true], "empty again")); });
    await check("20 of one product, and not more", async () => { const F = await open(); F.add("house", 25); F.press(0, "more"); return same(F.lines(), ["House blend 20"], "after 26 presses"); });
    await check("the search filters while typing, and adding still works", async () => { const F = await open(), q = F.need("#q"), find = v => { q.value = v; q.dispatchEvent(new F.win.Event("input", { bubbles: true })); return F.$$("#shelf .card").filter(c => c.offsetHeight > 0).map(c => c.querySelector("h3").textContent); }; const start = F.text("#found"), a = find("  GR "), n = F.text("#found"); F.add("brava"); const kept = [q.value, F.$$("#shelf .card").filter(c => c.offsetHeight > 0).length]; return all(same(start, "6", "#found at the start"), same([a, n], [["Brava grinder"], "1"], "for “  GR ”"), same(kept, ["  GR ", 1], "the search after adding"), same(find("").length, 6, "with an empty field")); });
    await check("the basket is there after loading again", async () => { const F = await open(); F.add("house", 2); F.add("gift"); F.press(0, "more"); const G = await open(F.box); return all(same(G.lines(), ["House blend 3", "Gift box 1"], "the second visit"), same(G.sums(), [225, 0, 225], "its sums")); });
    await check("blocked or full storage: the page works all the same", async () => { for (const mode of ["blocked", "full"]) { const F = await open(new Map(), mode); F.add("house"); const bad = same([F.$$("#shelf .card").length, F.lines()], [6, ["House blend 1"]], \`storage \${mode}: cards, lines\`); if (bad) return bad; } });
    await check("damaged and old data: the page opens, and keeps only what it can sell", async () => { const F = await open(); F.add("house"); const key = [...F.box.keys()][0]; if (!key) return "nothing was kept"; const good = F.box.get(key); for (const text of ["{\\"ver", "null", "5", "[1,2]", "{}"]) { const G = await open(new Map([[key, text]])); G.add("gift"); const bad = same(G.lines(), ["Gift box 1"], \`with \${text} in the storage\`); if (bad) return bad; } const H = await open(new Map([[key, good.replaceAll("house", "decaf")]])); const I = await open(new Map([[key, good.replaceAll("house", "gold")]])); const J = await open(new Map([[key, good.replace(/"version":\\s*1/, '"version":99')]])); return all(good.includes('"version":1') && same(J.lines(), [], "a basket of version 99"), !good.includes('"version":1') && "what is kept has no version 1", same(H.lines(), [], "a kept product that is sold out now"), same(I.lines(), [], "a kept product that is gone")); });
    await check("another tab changed the basket", async () => { const F = await open(), G = await open(F.box); G.add("gift", 2); const key = [...F.box.keys()][0]; F.win.dispatchEvent(new F.win.StorageEvent("storage", { key, newValue: F.box.get(key) })); return same(F.lines(), ["Gift box 2"], "the first tab shows"); });
    await check("messages come when a field was left, and go when it is right", async () => { const F = await open(); F.add("house"); const a = F.errors(); F.write("phone", "050"); const b = F.errors(); F.leave("phone"); const c = [F.errors(), F.need("[name=phone]").getAttribute("aria-invalid")]; F.write("phone", "+966 50 123 4567"); return all(same(a, [], "at the start"), same(b, [], "while typing"), same(c, [["phone"], "true"], "after leaving: messages, aria-invalid"), same([F.errors(), F.need("[name=phone]").getAttribute("aria-invalid") === "true"], [[], false], "corrected")); });
    await check("sent with mistakes: all messages, the cursor at the first, nothing goes out", async () => { const F = await open(); F.add("house"); F.write("name", "   "); F.write("phone", "0112345678"); const loads = F.send(); return all(loads && "the browser would load the page again (preventDefault is missing)", same(F.errors(), ["name", "phone", "branch"], "messages"), same(F.win.sent.length, 0, "orders that went out"), same(F.doc.activeElement.name, "name", "the cursor is in")); });
    await check("the order is clean and complete", async () => { const F = await open(); F.add("house", 2); F.add("papers"); F.fill(); F.send(); const o = F.win.sent[0]?.order; if (!o) return "nothing was sent"; const { key, ...rest } = o, sorted = Object.fromEntries(Object.keys(rest).sort().map(k => [k, rest[k]])); return all(!(typeof key === "string" && key.length >= 8) && "it has no key", same(sorted, { branch: "Malqa", extras: ["card", "grinding"], lines: [{ id: "house", bags: 2 }, { id: "papers", bags: 1 }], name: "Reem", note: "ring twice", phone: "0501234567" }, "the order")); });
    await check("one press or five, one order", async () => { const F = await open(); F.add("house"); F.fill(); for (let i = 0; i < 5; i++) F.send(); return all(same(F.win.sent.length, 1, "orders that went out"), same(F.need("#send").disabled, true, "#send is disabled while sending"), F.text("#send") === "Send the order" && "the button still says “Send the order”"); });
    await check("no answer: nothing is lost, and the next try has the same key", async () => { const F = await open(); F.add("house"); F.fill(); F.send(); F.win.sent[0].done(new F.win.Error("no answer")); await nap(); const a = [F.need("#send").disabled, F.text("#state") !== "", F.need("[name=phone]").value !== "", F.lines()]; F.send(); return all(same(a, [false, true, true, ["House blend 1"]], "#send disabled, words in #state, the phone is still there, the lines"), same(F.win.sent.length, 2, "tries"), F.win.sent[0].order.key !== F.win.sent[1].order.key && "the second try has another key"); });
    await check("the answer came: its number shows, basket and form are empty, the next order has a new key", async () => { const F = await open(); F.add("house"); F.fill(); F.send(); F.win.sent[0].done(null, { id: 2077 }); await nap(); const words = F.text("#state"), a = [F.lines(), F.need("[name=name]").value, F.errors(), F.need("#order [value=card]").checked]; const again = await open(F.box); F.add("gift"); F.fill(); F.send(); return all(!words.includes("2077") && \`#state says “\${words}”, without the number 2077\`, same(a, [[], "", [], false], "lines, name, messages, card ticked"), same(again.lines(), [], "after loading again"), same(F.win.sent.length, 2, "the next order went out"), F.win.sent[0].order.key === F.win.sent[1].order.key && "the next order has the old key"); });
    await check("emptying asks first", async () => { const F = await open(), d = F.need("#sure"); F.add("house", 3); F.need("#clear").click(); const o = [d.open, d.matches(":modal"), F.lines().length]; F.need("#sure [value=no]").click(); await nap(60); const a = F.lines().length; F.need("#clear").click(); F.need("#sure [value=yes]").click(); await nap(60); const b = F.lines().length; F.add("gift"); F.need("#clear").click(); d.close(); await nap(60); return all(same(o, [true, true, 1], "after the press: open, modal, lines"), same([a, b, F.lines().length], [1, 0, 1], "lines after No, after Empty it, and after Escape the next time")); });
    await check("nothing about the customer stays on the device", async () => { const F = await open(); F.add("house"); F.fill(); F.leave("phone"); await nap(700); F.send(); F.win.sent[0].done(new F.win.Error("no answer")); await nap(); const kept = [...F.box.values()].join(" "); return all(!F.box.size && "nothing was kept at all, not even the basket", ["Reem", "0501234567", "٠٥٠", "ring twice"].some(x => kept.includes(x)) && "name, phone or note are in the storage of a shared tablet"); });

    const good = results.filter(r => !r.why).length, panel = document.createElement("section");
    panel.dir = "ltr"; panel.style.cssText = "all:initial;display:block;font:16px/1.6 system-ui;padding:16px;background:#fff;color:#111;border-top:4px solid #111";
    const title = document.createElement("b"); title.textContent = \`Checker: \${good} of \${results.length}\`; panel.append(title);
    for (const r of results) { const line = document.createElement("div"); line.textContent = r.why ? \`✗ \${r.title}: \${r.why}\` : \`✓ \${r.title}\`; panel.append(line); }
    document.body.append(panel);
    console.log(title.textContent); results.filter(r => r.why).forEach(r => console.log(\`✗ \${r.title}: \${r.why}\`));
  });
}`,
  doneIf: [
    B('الفاحص يقول 20 من 20.', 'The checker says 20 of 20.'),
    B('جرّبت `?fail`: بقي كل ما كتبته، ونجحت المحاولة الثانية، وفي الكونسول المفتاح نفسه مرتين.', 'You tried `?fail`: all that you wrote stayed, the second try worked, and the console shows the same key twice.'),
    B('فتحت الصفحة في نافذتين، وأضفت في الأولى فظهر في الثانية.', 'You opened the page in two tabs, added something in the first, and it showed in the second.'),
    B('طلبت قهوة كاملة بلوحة المفاتيح وحدها، ولم يضع التركيز بعد الضغط على `+`.', 'You ordered a coffee with nothing but the keyboard, and the focus was not lost after a press on `+`.'),
    B('جرّبتها بعرض 360، أو على هاتف حقيقي.', 'You tried it at a width of 360, or on a real phone.'),
    B('لا يوجد `innerHTML` في `app.js`، ولا مستمع داخل `render()`.', 'There is no `innerHTML` in `app.js`, and no listener inside `render()`.'),
    B('حذفت سطر `check-app.js`، وحفظت العمل في git.', 'You took out the line of `check-app.js`, and saved the work in git.')
  ],
  solution: B('**اقرأه من الأعلى:** المخزن، ثم الحقيقة، ثم الرسم، ثم الضغطات، ثم النموذج. لا يلمس الشاشة إلا الرسم، ولا يغيّر السلة إلا `change` ونافذة أخرى.\n\n**أربعة متغيرات فقط:** `basket` و`state` و`message` و`key`. المجموع والعدد والتوصيل تُحسب كل مرة، فلا يمكن أن تختلف.\n\n**الرف يُرسم مرة واحدة.** لا يتغير مع السلة، فلا سبب لرسمه في `render()`. ولو رُسم هناك لضاع البحث مع كل إضافة.\n\n**السطر القديم يُستعمل من جديد** بـ`old.get(line.id)`، ثم يعود التركيز إلى الزر. لذلك يمكن ضغط `+` عشر مرات بـEnter.\n\n**‏`load()` لا تصدّق المخزن.** قد تغيّره يد أو نسخة قديمة. ما ليس في `PRODUCTS` أو انتهى أو عدده غريب لا يدخل.\n\n**المفتاح يولد مع أول محاولة** (`key ??=`)، ويموت مع النجاح. هذا كل ما يلزم من جهة الصفحة.\n\n**‏`sure.returnValue = ""` قبل الفتح.** النافذة تتذكر آخر جواب. من أفرغ السلة مرة، ثم فتحها وضغط Escape، يجد السلة فارغة بدون هذا السطر.\n\n**وحدّ صريح لهذا الحل:** وصل الطلب وضاع الرد، ثم أضافت ريم علبة هدية وأعادت الإرسال بالمفتاح نفسه. الخادم يرى مفتاحاً يعرفه، فيعيد الجواب الأول، والعلبة ضاعت. ومفتاح جديد عند كل تغيير يصنع طلبين. لا تستطيع الصفحة وحدها حل هذا. على الخادم أن يقارن المحتوى ويقول: هذا المفتاح وصل بطلب مختلف. نعود إليه في الأسبوع الرابع عشر.',
        '**Read it from the top:** the store, then the truth, then the drawing, then the presses, then the form. Only the drawing touches the screen, and only `change` and another tab change the basket.\n\n**Just four variables:** `basket`, `state`, `message` and `key`. The total, the count and the delivery are worked out each time, so they can never differ.\n\n**The shelf is drawn once.** It does not change with the basket, so there is no reason to draw it in `render()`. If it were drawn there, the search would be lost each time something is added.\n\n**The old line is used again** with `old.get(line.id)`, and then the button gets the focus back. So you can press `+` ten times with Enter.\n\n**`load()` does not believe the storage.** A hand or an old version may have changed it. What is not in `PRODUCTS`, is sold out or has a strange number does not get in.\n\n**The key is born with the first try** (`key ??=`), and dies with success. That is all that the page has to do.\n\n**`sure.returnValue = ""` before it opens.** The window remembers its last answer. Somebody who emptied the basket once, then opened the window and pressed Escape, finds the basket empty without this line.\n\n**And an honest limit of this solution:** the order arrived and the answer got lost. Then Reem added a gift box and sent it again, with the same key. The server sees a key that it knows, gives the first answer again, and the box is lost. And a new key at each change makes two orders. The page cannot solve this alone. The server has to compare what is in it, and say: this key came with a different order. We come back to it in week fourteen.'),
  solutionCode: `// ----- app.js -----
// The order page of Mokha Coffee. Data change in one place, and the page is drawn from them.
const $ = (selector, root = document) => root.querySelector(selector);
const money = amount => amount.toFixed(2);
const productOf = id => PRODUCTS.find(product => product.id === id);

// ---------- the store: a comfort, never a condition ----------
const KEY = "mokha-basket", VERSION = 1;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.version !== VERSION || !Array.isArray(saved.lines)) return [];
    return saved.lines.filter(line => {                        // it may be old, or changed by hand
      const product = productOf(line?.id);
      return product && !product.soldOut && Number.isInteger(line.bags) && line.bags >= 1 && line.bags <= MOST;
    });
  } catch { return []; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, lines: basket })); }
  catch { /* blocked or full: the page works, and does not remember */ }
}

// ---------- the truth ----------
let basket = load();          // [{ id, bags }]
let state = "ready";          // ready, sending, failed, sent
let message = "";
let key = null;               // one key for one order, the same at each try

function change(next) {
  basket = next;
  if (state !== "sending") { state = "ready"; message = ""; }
  save();
  render();
}
function setBags(id, bags) {
  const has = basket.some(line => line.id === id);
  if (bags < 1) return change(basket.filter(line => line.id !== id));
  if (bags > MOST) return;
  change(has ? basket.map(line => line.id === id ? { id, bags } : line) : [...basket, { id, bags }]);
}

// ---------- drawing ----------
function copy(id) { return $(id).content.firstElementChild.cloneNode(true); }

function drawShelf() {
  $("#shelf").replaceChildren(...PRODUCTS.map(product => {
    const card = copy("#card"), button = $("button", card);
    card.dataset.id = product.id;
    $("h3", card).textContent = product.name;
    $(".price", card).textContent = money(product.price);
    if (product.soldOut) { button.disabled = true; button.textContent = "Sold out"; }
    return card;
  }));
}

function render() {
  const goods = basket.reduce((sum, line) => sum + productOf(line.id).price * line.bags, 0);
  const delivery = goods >= DELIVERY.freeFrom ? 0 : DELIVERY.price;
  const any = basket.length > 0;

  $("#count").textContent = basket.reduce((sum, line) => sum + line.bags, 0);
  $("#empty").hidden = any;
  $("#sums").hidden = $("#clear").hidden = !any;
  $("#goods").textContent = money(goods);
  $("#delivery").textContent = delivery ? money(delivery) : "free";
  $("#total").textContent = money(goods + delivery);

  const old = new Map([...$("#lines").children].map(li => [li.dataset.id, li])), active = document.activeElement;
  $("#lines").replaceChildren(...basket.map(line => {
    const li = old.get(line.id) ?? copy("#line"), product = productOf(line.id);
    li.dataset.id = line.id;
    $(".name", li).textContent = product.name;
    $(".bags", li).textContent = line.bags;
    $(".sum", li).textContent = money(product.price * line.bags);
    $("[data-do=more]", li).disabled = line.bags >= MOST;
    return li;
  }));
  if (active?.isConnected && active !== document.activeElement) active.focus();      // the keyboard stays where it was

  $("#send").disabled = state === "sending" || !any;
  $("#send").textContent = { sending: "Sending…", failed: "Try again" }[state] ?? "Send the order";
  $("#state").textContent = message;
}

// ---------- presses: one listener for shelf and basket ----------
document.addEventListener("click", event => {
  const button = event.target.closest("[data-do]");
  if (!button || state === "sending") return;
  const id = button.closest("[data-id]").dataset.id;
  const bags = basket.find(line => line.id === id)?.bags ?? 0;
  if (button.dataset.do === "more") setBags(id, bags + 1);
  if (button.dataset.do === "less") setBags(id, bags - 1);
  if (button.dataset.do === "remove") setBags(id, 0);
});

const sure = $("#sure");
$("#clear").addEventListener("click", () => { sure.returnValue = ""; sure.showModal(); });
sure.addEventListener("close", () => { if (sure.returnValue === "yes") change([]); });

window.addEventListener("storage", event => {                  // another tab changed the basket
  if (event.key !== KEY || state === "sending") return;
  basket = load();
  render();
});

// ---------- search ----------
function filter() {
  const word = $("#q").value.trim().toLowerCase(), cards = [...$("#shelf").children];
  for (const card of cards) card.hidden = !$("h3", card).textContent.toLowerCase().includes(word);
  $("#found").textContent = cards.filter(card => !card.hidden).length;
}
$("#q").addEventListener("input", filter);

// ---------- the form ----------
const form = $("#order"), visited = new Set();
const ARABIC = "٠١٢٣٤٥٦٧٨٩";

function mobile(text) {                                        // "0501234567", or null
  let digits = [...text].map(c => ARABIC.includes(c) ? String(ARABIC.indexOf(c)) : c).filter(c => c >= "0" && c <= "9").join("");
  if (digits.startsWith("00966")) digits = digits.slice(2);
  if (digits.startsWith("966")) digits = "0" + digits.slice(3);
  return digits.length === 10 && digits.startsWith("05") ? digits : null;
}
const RULES = {
  name: value => value.trim() ? "" : "Write a name for the order",
  phone: value => mobile(value) ? "" : "Write a mobile number, like 0501234567",
  branch: value => value ? "" : "Choose a branch"
};
const wrong = name => RULES[name](form.elements[name].value);

function showErrors() {
  for (const name of Object.keys(RULES)) {
    const words = visited.has(name) ? wrong(name) : "";
    $("#e-" + name).textContent = words;
    form.elements[name].setAttribute("aria-invalid", String(words !== ""));
  }
}
form.addEventListener("focusout", event => { visited.add(event.target.name); showErrors(); });
form.addEventListener("input", showErrors);

function toOrder() {
  const data = new FormData(form);
  return {
    key,
    name: data.get("name").trim(),
    phone: mobile(data.get("phone")),
    branch: data.get("branch"),
    extras: data.getAll("extras"),
    note: data.get("note").trim(),
    lines: basket                                              // ids and bags; the prices are known on the other side
  };
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (state === "sending" || basket.length === 0) return;
  Object.keys(RULES).forEach(name => visited.add(name));
  showErrors();
  const first = Object.keys(RULES).find(wrong);
  if (first) return form.elements[first].focus();

  key ??= crypto.randomUUID();
  state = "sending"; message = "";
  render();
  sendOrder(toOrder(), (error, answer) => {
    if (error) {
      state = "failed"; message = "The order did not arrive. What you wrote is still here.";
      return render();
    }
    key = null;
    form.reset();
    visited.clear();
    showErrors();
    state = "sent";
    change([]);
    message = \`Thank you. Your order has the number \${answer.id}.\`;
    render();
  });
});

drawShelf();
filter();
render();`,
  pitfalls: [
    B('الفاحص يقول `there is no card for house`: الرف فارغ. افتح الكونسول، فغالباً خطأ في أول سطر من `app.js`.', 'The checker says `there is no card for house`: the shelf is empty. Open the console, as there is mostly an error in the first lines of `app.js`.'),
    B('نتيجة غريبة في كل الفحوص: سطر الفاحص تحت `app.js`. مكانه فوق `data.js`.', 'Strange results in all checks: the line of the checker is below `app.js`. It belongs above `data.js`.'),
    B('ضغطة واحدة تضيف كيسين ثم أربعة: يوجد `addEventListener` داخل `render()`.', 'One press adds two bags, and then four: there is an `addEventListener` inside `render()`.'),
    B('السلة تعود بعد الإفراغ: غيّرت `basket` ولم تحفظ. اجعل كل تغيير يمر من `change`.', 'The basket comes back after it was emptied: you changed `basket` and did not save. Let each change go through `change`.'),
    B('تتغير السلة في نافذة أخرى ولا يحدث شيء: حدث `storage` يصل إلى `window`، ولا يصل إلى النافذة التي حفظت.', 'The basket changes in another tab and nothing happens: the event `storage` comes to `window`, and never to the tab that did the saving.')
  ],
  test: [
    T(B('أي دالة تصعد من زر إلى أول أب يطابق المحدد؟ أكمل: `button.____(".card")`', 'Which method goes up from a button to the first parent that fits a selector? Complete: `button.____(".card")`'), ['closest'], B('تبدأ من العنصر نفسه ثم تصعد، وتعيد `null` إن لم تجد.', 'It starts from the element itself and goes up, and gives `null` if nothing fits.'), {}),
    T(B('ماذا يعيد `box.dataset.orderId`؟\n\n```html\n<div id="box" data-order-id="1042">Reem</div>\n```', 'What does `box.dataset.orderId` return?\n\n```html\n<div id="box" data-order-id="1042">Reem</div>\n```'), ['1042', '"1042"', '\'1042\''], B('الشرطة صارت حرفاً كبيراً، والقيمة نص دائماً.', 'The dash became a capital letter, and the value is always a text.'), {}),
    T(B('أعلى زر عند 300، وتريد تلميحاً ارتفاعه 40 فوقه بمسافة 10. كم يكون `top` للتلميح؟', 'The top of a button is at 300. You want a hint that is 40 high above it, with 10 between them. What is the `top` of the hint?'), ['250', '250px'], B('‏300 − 10 − 40. الأعلى رقم أصغر في الشاشة.', '300 − 10 − 40. Higher up on a screen is a smaller number.'), {}),
    T(B('أي خاصية للعنصر `<template>` تحمل ما في داخله؟ أكمل: `box.____.firstElementChild`', 'Which property of a `<template>` holds what is inside it? Complete: `box.____.firstElementChild`'), ['content'], B('العنصر نفسه يبدو فارغاً من الخارج، وأبناؤه هناك.', 'The element itself looks empty from outside, and its children are there.'), {}),
    T(B('ماذا يُطبع؟ فكّر في المفتاح الذي تقرؤه من الصفحة.\n\n```js\nconst rows = new Map([["7", "Reem"]]);\nconsole.log(rows.get(7) ?? "new row");\n```', 'What is printed? Think of a key that you read from the page.\n\n```js\nconst rows = new Map([["7", "Reem"]]);\nconsole.log(rows.get(7) ?? "new row");\n```'), ['new row'], B('‏`7` رقم و`"7"` نص، و`Map` يفرّق بينهما. فحوّل بـ`String`.', '`7` is a number and `"7"` a text, and a `Map` tells them apart. So use `String`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst basket = JSON.parse(null) ?? [];\nconsole.log(basket.length);\n```', 'What is printed?\n\n```js\nconst basket = JSON.parse(null) ?? [];\nconsole.log(basket.length);\n```'), ['0'], B('‏`JSON.parse(null)` تعطي `null`، فتأخذ `??` المصفوفة الفارغة.', '`JSON.parse(null)` gives `null`, so the `??` takes the empty array.'), {}),
    T(B('حُفظ العدد كنص كما يفعل المخزن. ماذا يُطبع؟\n\n```js\nconst kept = String(2);\nconsole.log(kept + 1);\n```', 'A number was kept as a text, as the storage does it. What is printed?\n\n```js\nconst kept = String(2);\nconsole.log(kept + 1);\n```'), ['21'], B('النص مع الجمع يلتصق. حوّل بـ`Number` أو احفظ بـ`JSON`.', 'A text with a plus is glued on. Use `Number`, or keep it as `JSON`.'), {}),
    T(B('حدث يصل مع كل حرف يُكتب أو يُلصق في الحقل. ما اسمه؟', 'An event comes with each letter that is typed or pasted into a field. What is it called?'), ['input'], B('أما `change` فتنتظر حتى تكتمل القيمة ويُغادَر الحقل.', 'And `change` waits until the value is complete and the field is left.'), {}),
    T(B('أي دالة تلغي موعداً صنعته `setTimeout`؟', 'Which function cancels an appointment made by `setTimeout`?'), ['clearTimeout', 'clearTimeout()', 'clearTimeout(timer)'], B('وهي نصف فكرة الانتظار حتى تتوقف الكتابة في البحث.', 'It is half of the idea of waiting until the typing stops.'), {}),
    T(B('أي خاصية للنافذة `<dialog>` تحمل قيمة الزر الذي أُغلقت به؟ أكمل: `sure.____`', 'Which property of a `<dialog>` holds the value of the button that closed it? Complete: `sure.____`'), ['returnValue'], B('وتبقى من المرة السابقة، فأفرغها قبل كل فتح.', 'And it stays from the last time, so empty it before each opening.'), {}),
    O(B('سامي ضغط «حذف» على الطلب 1042 في قائمة عليها مستمع واحد. رتّب ما يحدث.', 'Sami pressed “remove” on order 1042, in a list with one listener. Put what happens in order.'), [
      B('الضغطة تقع على أيقونة في الزر', 'the press lands on an icon in the button'),
      B('الحدث يصعد حتى القائمة', 'the event goes up to the list'),
      B('‏`closest` تجد الزر ثم سطره', '`closest` finds the button, and then its row'),
      B('الطلب يخرج من المصفوفة', 'the order goes out of the array'),
      B('‏`render()` ترسم القائمة', '`render()` draws the list')
    ], B('البيانات تتغير أولاً، والشاشة تتبعها دائماً.', 'The data change first, and the screen always follows.')),
    O(B('رتّب عمل دالة الإرسال حين يُضغط «أرسل» والبيانات صحيحة.', 'Put in order what the sending function does when “send” is pressed and the data are right.'), [
      B('تمنع إعادة تحميل الصفحة', 'it stops the page from loading again'),
      B('تسأل: هل نرسل الآن فعلاً؟', 'it asks: are we sending already?'),
      B('تفحص الحقول', 'it checks the fields'),
      B('تصير الحالة «يُرسَل»', 'the state becomes “sending”'),
      B('يخرج الطلب ومعه مفتاحه', 'the order goes out with its key'),
      B('يصل الرد فتُفرَّغ السلة', 'the answer comes, and the basket is emptied')
    ], B('لا شيء يُمسح قبل أن يصل الرد، فقد تفشل المحاولة.', 'Nothing is wiped out before the answer has come.')),
    Q(B('قائمة رسمها JavaScript. فتحت «مصدر الصفحة» فوجدت `<ul></ul>` فارغة. ما التفسير؟', 'JavaScript drew a list. You open the “page source” and find an empty `<ul></ul>`. Why?'), [
      B('المصدر هو الملف كما وصل', 'it is the file as it arrived'),
      B('القائمة لم تُرسم في الواقع', 'the list was never really drawn on screen'),
      B('المتصفح أخفاها لأسباب أمنية', 'the browser hid it for security'),
      B('يجب حفظ الصفحة أولاً', 'the page has to be saved first')
    ], B('الشجرة الحالية في `Elements` ضمن أدوات المطور.', 'The tree as it is now is in `Elements`, in the developer tools.')),
    Q(B('‏`document.querySelectorAll(".late").map(…)` تعطي خطأ. ما الإصلاح؟', '`document.querySelectorAll(".late").map(…)` gives an error. What is the repair?'), [
      B('‏`[...rows].map(…)`', '`[...rows].map(…)`'),
      B('‏`rows.content.map(…)`', '`rows.content.map(…)`'),
      B('‏`rows.toArray().map(…)`', '`rows.toArray().map(…)`'),
      B('‏`map(rows, …)`', '`map(rows, …)`')
    ], B('هي قائمة عناصر لها `forEach`، وليست مصفوفة كاملة.', 'It is a list of elements with a `forEach`, and not a full array.')),
    Q(B('كتب الزائر 5 في حقل قيمته في HTML ‏`value="1"`. ماذا تعطي `input.getAttribute("value")`؟', 'A visitor typed 5 into a field whose HTML says `value="1"`. What does `input.getAttribute("value")` give?'), [
      '`"1"`',
      '`"5"`',
      '`5`',
      '`null`'
    ], B('هذه قيمة البداية المكتوبة. ما كُتب الآن في `input.value`.', 'That is the value written at the start. What was typed is in `input.value`.')),
    Q(B('أي شرط يصدق لهذا السطر حين لم يُدفع؟\n\n```html\n<li data-paid="false">1042</li>\n```', 'Which condition is true for this row, which is not paid?\n\n```html\n<li data-paid="false">1042</li>\n```'), [
      '`li.dataset.paid === "false"`',
      '`li.dataset.paid === false`',
      '`!li.dataset.paid`',
      '`li.dataset.paid == 0`'
    ], B('كل ما في `dataset` نص، و`"false"` نص غير فارغ فهو صحيح.', 'All in `dataset` is text, and `"false"` is a text that is not empty, so it counts as true.')),
    Q(B('كل طلب تأخر ثم وصل بقي أحمر. أين الخطأ غالباً؟', 'Each order that was late and then arrived stays red. Where is the mistake, most likely?'), [
      B('‏`add` بلا `remove` مقابلة', 'an `add` without its `remove`'),
      B('لون CSS يحتاج إلى `!important`', 'the colour in the CSS needs an `!important`'),
      B('الصنف `late` محجوز في المتصفح', 'the browser keeps `late` for itself'),
      B('‏`classList` تعمل مرة واحدة للعنصر', '`classList` works once for each element')
    ], B('‏`toggle("late", شرط)` تكتب الحالتين في سطر واحد.', '`toggle("late", condition)` has both cases in one line.')),
    Q(B('قستَ عرض عنصر فكان 0، وهو ظاهر بعد ثانية. ما الذي حدث؟', 'You measured an element and its width was 0, and a second later it is there. What happened?'), [
      B('كان مخفياً وقت القياس', 'it was hidden when you measured'),
      B('القياس يعمل في Chrome وحده', 'measuring works only in Chrome'),
      B('العرض يُقرأ من CSS وحده', 'a width is only read from the CSS'),
      B('الشاشة كثافتها عالية', 'the screen has a high density')
    ], B('ما كان `display: none` ليس له صندوق. أظهره ثم قسه.', 'What is `display: none` has no box. Show it, and then measure.')),
    Q(B('‏`ready.append(row)`، و`row` موجود في قائمة `new`. ما النتيجة؟', 'You write `ready.append(row)`, and `row` is in the list `new`. What is the result?'), [
      B('ينتقل من `new` إلى `ready`', 'it moves from `new` to `ready`'),
      B('يظهر في القائمتين معاً', 'it shows in both lists'),
      B('خطأ، فلهذا العنصر أب آخر الآن', 'an error, as it has another parent'),
      B('لا شيء قبل `remove()`', 'nothing before a `remove()`')
    ], B('العنصر في مكان واحد. للنسخ اكتب `cloneNode(true)`.', 'An element is in one place. To copy it, write `cloneNode(true)`.')),
    Q(B('أي سطر يفتح باباً لبرنامج غريب؟', 'Which line opens a door for a strange program?'), [
      '`li.innerHTML = review.text`',
      '`li.textContent = review.text`',
      '`li.append(review.text)`',
      '`li.title = review.text`'
    ], B('هو وحده يقرأ النص كأنه HTML. والبقية تُدخله كما هو.', 'It alone reads the text as HTML. The others put it in as it is.')),
    Q(B('عميل كتب رابط موقعه، وأنت تضعه في `a.href`. ماذا تفحص؟', 'A customer wrote the link of a site, and you put it into `a.href`. What do you check?'), [
      B('أنه يبدأ بـ`https://`', 'that it starts with `https://`'),
      B('أنه أقصر من مئة حرف', 'that it is below 100 letters'),
      B('أنه مكتوب بلا أي مسافات', 'that it has no spaces'),
      B('أن فيه اسم العميل', 'that it has the customer\'s name')
    ], B('رابط يبدأ بـ`javascript:` يشغّل برنامجاً عند الضغط.', 'A link that starts with `javascript:` runs a program when it is pressed.')),
    Q(B('نسخت القالب بـ`cloneNode()` بلا شيء في القوسين، فظهرت بطاقات فارغة. لماذا؟', 'You copied a template with `cloneNode()` and nothing in the brackets, and the cards are empty. Why?'), [
      B('نُسخ الغلاف بلا ما فيه', 'only the cover was copied'),
      B('القالب يعطي نسخة واحدة فقط', 'a template gives only one copy'),
      B('القالب يُحذف بعد أول قراءة', 'a template is deleted after reading'),
      B('ينقص `display` في CSS', 'a `display` is missing in the CSS')
    ], B('‏`true` معناها: مع كل ما في الداخل مهما كان عميقاً.', '`true` means: with all that is inside, however deep.')),
    Q(B('الأعلى يقول 3 أكياس، والسلة تعرض 2. ما العلاج الدائم؟', 'The top says 3 bags, and the basket shows 2. What is the lasting cure?'), [
      B('‏`render()` تحسب الاثنين', '`render()` works out both'),
      B('كل زر يحدّث الرقمين معاً', 'each button updates both numbers'),
      B('الأعلى يقرأ رقمه من القائمة', 'the top reads its number from the list'),
      B('تُعاد الصفحة كل دقيقة', 'the page loads again each minute')
    ], B('حقيقة واحدة ورسم واحد، فلا يمكن أن يختلف الرقمان.', 'One truth and one drawing, so the two numbers cannot differ.')),
    Q(B('لماذا لا نأخذ المجموع من `Number(total.textContent)`؟', 'Why do we not take the total from `Number(total.textContent)`?'), [
      B('الشاشة قد تكتبه `1,153.00`', 'the screen may write it as `1,153.00`'),
      B('قراءة الشاشة ممنوعة في المتصفح', 'the browser forbids reading the screen'),
      B('‏`textContent` تعمل مع العناوين فقط', '`textContent` works only with headings'),
      B('‏`Number` لا تقبل الكسور', '`Number` takes no fractions')
    ], B('ما على الشاشة مكتوب للعين. وهذه الفاصلة تعطي `NaN`.', 'What is on the screen is written for the eye. That comma gives `NaN`.')),
    Q(B('في مشروعنا يُرسم الرف خارج `render()`. ما الذي يضيع لو رُسم داخلها؟', 'In our project the shelf is drawn outside `render()`. What would be lost if it were drawn inside?'), [
      B('نتيجة البحث مع كل إضافة', 'the result of the search'),
      B('أسعار المنتجات', 'the prices of the products'),
      B('السلة المحفوظة', 'the basket that was kept'),
      B('مستمع الضغطات على الصفحة', 'the listener for the presses')
    ], B('تُصنع بطاقات جديدة ظاهرة كلها، وكلمة البحث ما زالت مكتوبة.', 'New cards are made and all of them show, while the word is still in the search field.')),
    Q(B('ماذا يُطبع أولاً؟\n\n```js\nconst save = () => console.log("saved");\nconst listen = fn => console.log("waiting");\nlisten(save());\n```', 'What is printed first?\n\n```js\nconst save = () => console.log("saved");\nconst listen = fn => console.log("waiting");\nlisten(save());\n```'), [
      '`saved`',
      '`waiting`',
      '`undefined`',
      B('لا شيء، فهو ينتظر الضغطة', 'nothing, as it waits for the press')
    ], B('القوسان يشغّلان `save` الآن، قبل أن تبدأ `listen` نفسها.', 'The brackets run `save` now, before `listen` itself begins.')),
    Q(B('زر «أضف سطراً» داخل النموذج يرسل الطلب. ما الناقص؟', 'The button “add a line” in a form sends the order. What is missing?'), [
      '`type="button"`',
      '`name="add"`',
      '`role="button"`',
      '`value="add"`'
    ], B('نوع الزر داخل النموذج `submit` ما لم تقل غير ذلك.', 'In a form, the type of a button is `submit` unless you say otherwise.')),
    Q(B('‏`event.preventDefault()` في آخر سطر من دالة الإرسال، والصفحة تُعاد أحياناً. لماذا؟', '`event.preventDefault()` is the last line of the sending function, and the page sometimes loads again. Why?'), [
      B('خطأ قبله أوقف الدالة', 'an error stopped it earlier'),
      B('تعمل مع الروابط وحدها', 'it works only with links'),
      B('النموذج أطول من الشاشة', 'the form is longer than the screen'),
      B('تحتاج إلى `return` بعدها', 'it needs a `return` after it')
    ], B('ضعه أول سطر، فيعمل مهما حدث بعده، ويبقى الخطأ في الكونسول.', 'Put it first. Then it works whatever happens, and the error stays in the console.')),
    Q(B('الضغط على كلمة «أضف» يعمل، وعلى الأيقونة بجانبها لا يعمل. الكود: `if (event.target.dataset.do)`. ما الإصلاح؟', 'A press on the word “add” works, and one on the icon next to it does not. The code is `if (event.target.dataset.do)`. What is the repair?'), [
      '`event.target.closest("[data-do]")`',
      '`event.currentTarget.dataset.do`',
      '`event.preventDefault()`',
      '`event.target.parentElement.dataset.do`'
    ], B('الهدف هو الأيقونة، والزر فوقها في الشجرة. و`currentTarget` هي القائمة.', 'The target is the icon, and the button is above it in the tree. And `currentTarget` is the list.')),
    Q(B('اختصار الحرف `/` يفتح البحث. ما الذي يجب أن تسأل عنه أولاً؟', 'The shortcut `/` opens the search. What must you ask first?'), [
      B('هل الزائر يكتب الآن؟', 'is somebody typing now?'),
      B('هل الشاشة واسعة بما يكفي؟', 'is the screen wide enough?'),
      B('هل السلة فارغة الآن؟', 'is the basket empty now?'),
      B('هل الصفحة بالإنجليزية؟', 'is the page in English?')
    ], B('وإلا قفز منه المؤشر وهو يكتب عنواناً فيه `/`.', 'Or the cursor jumps away from those who write an address with a `/` in it.')),
    Q(B('‏`debounce(search, 300)` تُستدعى داخل المستمع مع كل حرف. ما النتيجة؟', '`debounce(search, 300)` is called inside the listener, at each letter. What is the result?'), [
      B('يُرسل الكل، متأخراً فقط', 'all are sent, only later'),
      B('لا يُرسل أي سؤال إلى الخادم', 'no question is sent at all'),
      B('يُرسل الأول وحده', 'only the first one is sent'),
      B('تعمل كما نريد تماماً', 'it works just as we want')
    ], B('كل حرف يصنع مؤقتاً خاصاً لا يعرف غيره، فلا يلغيه أحد.', 'Each letter makes its own timer that knows no other, so none is cancelled.')),
    Q(B('اختار العميل التغليف والبطاقة والطحن، ووصل الطحن وحده. أي سطر فعل ذلك؟', 'A customer chose wrapping, a card and grinding, and only the grinding arrived. Which line did it?'), [
      '`Object.fromEntries(data)`',
      '`data.getAll("extras")`',
      '`data.has("extras")`',
      '`new FormData(form)`'
    ], B('للكائن خانة واحدة لكل اسم، فيكتب الأخير فوق ما قبله.', 'An object has one place for each name, so the last one is written over the others.')),
    Q(B('حقل الفرع `disabled` لأن له اختياراً واحداً، ولا يصل في `FormData`. ماذا تفعل؟', 'The field for the branch is `disabled`, as there is only one choice, and it is not in the `FormData`. What do you do?'), [
      B('أضيف القيمة بنفسي في `toOrder`', 'I add the value myself in `toOrder`'),
      B('أضع له `id` بجانب `name`', 'I give it an `id` next to the `name`'),
      B('أستعمل `getAll("branch")` مكان `get`', 'I use `getAll` in place of `get`'),
      B('أقرؤه بعد الإرسال بثانية', 'I read it a second after sending')
    ], B('الحقل المعطّل لا يدخل في الإرسال أبداً، فلا فائدة من اسم أو انتظار.', 'A disabled field is never a part of what is sent, so a name or waiting does not help.')),
    Q(B('لماذا لا نكتب `Number(phone)` بعد تنظيف الجوال؟', 'Why do we not write `Number(phone)` after cleaning a mobile number?'), [
      B('يضيع الصفر الأول', 'the first zero is lost'),
      B('الرقم أطول مما يُحسب', 'it is too long to count with'),
      B('‏`Number` لا تقرأ النصوص', '`Number` does not read texts'),
      B('يصير الرقم سالباً', 'the number becomes negative')
    ], B('رقم الجوال ليس كمية، ولن تجمع رقمين. فيبقى نصاً.', 'A phone number is no amount, and you never add two of them. So it stays a text.')),
    Q(B('كتبت `setCustomValidity("عشرة أرقام")` حين كان الجوال ناقصاً. صححه الزائر، والنموذج ما زال يرفض. لماذا؟', 'You wrote `setCustomValidity("Ten digits")` when the phone was too short. The visitor corrected it, and the form still refuses. Why?'), [
      B('لم تُعد النص إلى `""`', 'the text was not set back to `""`'),
      B('الرسالة بالعربية لا تُقبل', 'only some languages are allowed'),
      B('يجب إعادة تحميل الصفحة', 'the page has to be loaded again'),
      B('الحقل يحتاج إلى `required`', 'the field needs a `required`')
    ], B('أي نص غير فارغ معناه خطأ، ويبقى حتى تفرغه بنفسك.', 'Any text that is not empty means wrong, and it stays until you empty it.')),
    Q(B('فشل الإرسال، فضغطت ريم «حاول مرة أخرى». لماذا نرسل المفتاح نفسه؟', 'The sending failed, and Reem pressed “Try again”. Why do we send the same key?'), [
      B('ربما وصل الأول وضاع الرد', 'the first may have arrived after all'),
      B('المفتاح يسرّع الإرسال الثاني', 'the key makes the second try faster'),
      B('المتصفح لا يصنع مفتاحين', 'a browser cannot make two keys'),
      B('ليعرف الخادم من ريم', 'so the server knows who Reem is')
    ], B('من المفتاح يعرف الخادم أنه الطلب نفسه، فلا يكتبه مرتين.', 'By the key the server knows that it is the same order, and does not write it twice.')),
    Q(B('وصل إلى n8n طلب فيه `"price": 1` لمطحنة سعرها 420. ماذا يفعل؟', 'An order reaches n8n with `"price": 1` for a grinder that costs 420. What does it do?'), [
      B('يأخذ السعر من قائمته', 'it takes the price from its own list'),
      B('يقبله، فالصفحة فحصته', 'it accepts it, as the page checked it'),
      B('يأخذ متوسط السعرين', 'it takes the middle of the two'),
      B('يسأل الصفحة عن السعر', 'it asks the page for the price')
    ], B('أي شخص يستطيع الإرسال إلى العنوان بلا صفحتك أصلاً.', 'Anybody can send to that address without your page at all.')),
    Q(B('أين تضع مفتاح API للدفع في صفحة الطلب؟', 'Where in the order page do you put the API key for payments?'), [
      B('لا مكان له في الصفحة', 'it has no place in the page'),
      B('في `data-key` على النموذج', 'in a `data-key` on the form'),
      B('في `localStorage` مشفّراً', 'in the `localStorage`, encrypted'),
      B('في ملف `.js` منفصل', 'in a `.js` file of its own')
    ], B('كل ما يصل إلى المتصفح يقرؤه الزائر. المفاتيح عند الخادم أو n8n.', 'A visitor can read all that reaches the browser. Keys stay with the server or n8n.')),
    Q(B('الصفحة بيضاء تماماً عند زائر يمنع التخزين. أين الخطأ؟', 'For a visitor who blocks storage the page is all white. Where is the mistake?'), [
      B('قراءة المخزن بلا `try`', 'reading it without a `try`'),
      B('المتصفح قديم جداً', 'the browser is much too old'),
      B('السلة كبيرة على المخزن', 'the basket is too large for it'),
      B('ينقص `JSON.stringify`', 'a `JSON.stringify` is missing')
    ], B('كلمة `localStorage` نفسها ترمي الخطأ، فيتوقف الملف عند أول سطر.', 'The word `localStorage` itself throws, and the file stops at its first line.')),
    Q(B('غيّرت شكل السلة المحفوظة في نسخة اليوم. ماذا تفعل لمن زار الموقع الشهر الماضي؟', 'In today\'s version you changed the shape of the basket that is kept. What do you do for those who came last month?'), [
      B('أرفع رقم النسخة وأحوّل القديم', 'I raise the version and convert the old one'),
      B('لا شيء، فالمتصفح يحوّله بنفسه', 'nothing, as the browser changes it by itself'),
      B('أطلب من الزائر مسح متصفحه', 'I ask the visitor to clear the browser'),
      B('أغيّر اسم الموقع', 'I change the name of the site')
    ], B('القديم لا يعطي خطأ، بل `undefined` في مكان بعيد. والرقم يكشفه.', 'Old data give no error, only an `undefined` far away. The number shows them.')),
    Q(B('هاتف لوحي مشترك في المحل. ماذا لا تحفظ عليه؟', 'A tablet is shared in the shop. What do you not keep on it?'), [
      B('اسم العميل وجواله', 'the name and phone of a customer'),
      B('اللغة المختارة', 'the language that was chosen'),
      B('الوضع الداكن', 'the dark mode'),
      B('عدد الأكياس في السلة', 'the number of bags in the basket')
    ], B('من يأتي بعده يفتح الصفحة نفسها، ويقرأ كل ما حُفظ فيها.', 'The next person opens the same page, and can read all that was kept.')),
    Q(B('نافذتان مفتوحتان. في الأولى `localStorage.setItem`، والمستمع `storage` في الاثنتين. أين يعمل؟', 'Two tabs are open. The first does a `localStorage.setItem`, and both listen to `storage`. Where does it run?'), [
      B('في الثانية وحدها', 'only in the second'),
      B('في الأولى وحدها', 'only in the first'),
      B('في الاثنتين معاً', 'in both of them'),
      B('في التي أمام الزائر', 'in the one that is in front')
    ], B('التي حفظت تعرف ما فعلت. فارسم فيها بنفسك بعد الحفظ.', 'The one that did the saving knows it. So draw there yourself after saving.')),
    Q(B('قاعدة IndexedDB في إصدارها الثالث، وعند الزائر الإصدار 1. أي شروط تعمل في `onupgradeneeded`؟', 'An IndexedDB database is in its third version, and a visitor has version 1. Which conditions run in `onupgradeneeded`?'), [
      B('‏`from < 2` ثم `from < 3`', '`from < 2` and then `from < 3`'),
      B('‏`from < 3` وحدها', 'only `from < 3`'),
      B('‏`from < 1` ثم `from < 2`', '`from < 1` and then `from < 2`'),
      B('كلها من البداية', 'all of them, from the start')
    ], B('‏1 أصغر من 2 ومن 3. الخطوة الأولى صُنعت عنده من قبل.', '1 is below 2 and below 3. The first step was done there long ago.')),
    Q(B('«هل تحذف الطلب؟» سؤال يجب أن يُجاب قبل أي شيء آخر. ما الأنسب؟', '“Remove the order?” has to be answered before anything else. What fits best?'), [
      B('‏`<dialog>` مع `showModal()`', 'a `<dialog>` with `showModal()`'),
      B('‏`<dialog open>` مكتوبة في HTML من البداية', 'a `<dialog open>` written in the HTML'),
      B('‏`popover` بجانب الزر', 'a `popover` next to the button'),
      B('‏`<details>` مفتوحة', 'a `<details>` that is open')
    ], B('هي وحدها توقف ما خلفها وتحبس التركيز فيها.', 'It alone stops what is behind it and keeps the focus inside.')),
    Q(B('في نافذة التأكيد ضغط الزائر Escape، وحُذف الطلب! مرة سابقة كان قد ضغط «احذف». ما السبب؟', 'In the window that asks, a visitor pressed Escape, and the order was removed! Once before, “Remove” had been pressed. Why?'), [
      B('بقي الجواب القديم محفوظاً', 'the old answer was still kept'),
      B('‏Escape تضغط الزر الأخير', 'Escape presses the last button'),
      B('حدث `close` يصل مرتين', 'the event `close` comes twice'),
      B('النافذة فُتحت بـ`show()`', 'the window was opened with `show()`')
    ], B('‏Escape تغلق بلا قيمة جديدة. فأفرغ `returnValue` قبل كل فتح.', 'Escape closes it without a new value. So empty the `returnValue` before each opening.'))
  ]
};
