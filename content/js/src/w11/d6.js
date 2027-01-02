// JavaScript week 11, day 6 — review, the project (the layout of the shop's board from a drawing, in one layout.css, with a checker that opens the page at four widths), and the test of the week.
// The project was checked 2027-01-02 in Edge and Chrome: the solution gets 20 of 20, an empty file gets 5, and each of 28 single mistakes put in on purpose gets less than 20.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع: لوحة اليوم', 'Review and project: the board of the day'),
  goal: B('تحوّل رسماً بالقلم إلى لوحة عمل حقيقية بملف تخطيط واحد: هاتف وحاسوب، وشريط لاصق، وجدول يتمرر، وبطاقات تعرف مكانها. ويفتحها فاحص بأربعة مقاسات ويقيس.',
        'You turn a drawing in pencil into a real board with one file of layout: a phone and a computer, a bar that sticks, a table that scrolls, and cards that know their place. A checker opens it at four widths and measures.'),
  review: [
    B('صف واحد: فلِكس. صفوف وأعمدة تستوي معاً: شبكة. وشيء فوق شيء: `absolute` داخل `relative`.', 'One row: flexbox. Rows and columns that line up: a grid. One thing on another: `absolute` inside `relative`.'),
    B('ابن فلِكس أو عمود `1fr` لا يصغر عن أطول كلمة فيه: ‏`min-width: 0` أو `minmax(0, 1fr)`.', 'A flex child or a column of `1fr` does not get smaller than its longest word: `min-width: 0`, or `minmax(0, 1fr)`.'),
    B('‏`repeat(auto-fit, minmax(min(200px, 100%), 1fr))`: بطاقات تختار عددها بلا شرط.', '`repeat(auto-fit, minmax(min(200px, 100%), 1fr))`: cards that choose their number without a condition.'),
    B('الهاتف أولاً بلا شرط، ثم `@media (width >= …)` حيث يسوء الشكل. والقطعة تسأل مكانها بـ`@container`.', 'The phone first, without a condition, and then `@media (width >= …)` where it looks bad. And a part asks its own place, with `@container`.'),
    B('رقم `z-index` أكبر لا يخرج من مجموعة أبيه. واللاصق يحتاج إلى `top`، وإلى آباء بلا `overflow`.', 'A larger `z-index` does not leave the group of its parent. And what sticks needs a `top`, and parents without an `overflow`.'),
    B('ترتيب HTML هو ترتيب القراءة وTab والهاتف. والتنسيق يرسم فوقه ولا يغيّره.', 'The order of the HTML is the order of reading, of Tab and of the phone. The style draws on top of it and does not change it.')
  ],
  project: B('**المشروع: لوحة اليوم.** سامي يفتحها على هاتفه بين الطاولات، وهدى على حاسوبها. الصفحة مكتوبة، والألوان جاهزة، ولا تخطيط. اكتب ملفاً واحداً: `layout.css`. **لا تغيّر الـHTML ولا `base.css`**.\n\nهذا رسم هدى:\n\n```text\nphone                    computer\n+-------------------+    +--------------------------------------+\n| Mokha  Sat  [New] |    | Mokha  Saturday              [New]   |\n| Today Stock Cust> |    +-------+----------------------+-------+\n| +-------+-------+ |    | Today | 3    4    8    1,153 | low   |\n| | 3     | 4     | |    | Stock |                      | +---+ |\n| +-------+-------+ |    | Cust. | all orders           | |   | |\n| | 8     | 1,153 | |    | Cour. | .................... | +---+ |\n| +-------+-------+ |    | Rep.  | .................... | name  |\n| all orders      > |    |       | .................... | +---+ |\n| low: [pic] name   |    |       |                      | |   | |\n+-------------------+    +-------+----------------------+-------+\n```\n\n**جهّز المجلد** من الملفات في الأسفل:\n\n```text\nboard/\n  index.html\n  base.css\n  layout.css        <- you write this one\n  check-layout.js\n  img/bag.svg   img/cup.svg   img/box.svg\n```\n\nوضع هذا السطر قبل `</body>` مؤقتاً:\n\n```html\n<script src="check-layout.js"></script>\n```\n\nالفاحص يفتح صفحتك في إطارات مخفية بعرض 320 و360 و768 و1280، ويقيس. يظهر في آخر الصفحة عدد ما نجح من 20. افتحها في Chrome أو Edge.\n\n**المطلوب:**\n\n1. هاتف: عمود واحد بترتيب الكود، والقائمة سطر يتمرر وحده، وكل ما يُضغط 44.\n2. حاسوب: القائمة في البداية، والطلبات في الوسط ولها أكثر العرض، والمخزون في النهاية.\n3. الشريط الأعلى يلتصق، ولا يغطي عنواناً تذهب إليه برابط.\n4. الأرقام: اثنان في الصف على الهاتف، وأربعة على الحاسوب. و`1 late` على زاوية بطاقتها.\n5. الجدول يتمرر في صندوقه، ورقم الطلب ثابت.\n6. بطاقة المخزون تختار شكلها **من عرض مكانها**، وصورها الثلاث بشكل واحد.\n7. تصمد أمام اسم من ستين حرفاً، وتدور مع العربية، وذيلها في أسفل الشاشة ولو كانت فارغة.\n8. ولا يفحصه البرنامج: تُطبع نظيفة في ورقة.\n\n**طريقة العمل:** الهاتف كاملاً أولاً، جزءاً بعد جزء، والمتصفح بعرض 360. ثم وسّعه حتى يسوء الشكل، وضع الشرط هناك. واحفظ في git بعد كل جزء. لا تنظر إلى الحل قبل 15 من 20.',
        '**The project: the board of the day.** Sami opens it on a phone between the tables, and Huda on her computer. The page is written and the colours are ready, but there is no layout. Write one file: `layout.css`. **Do not change the HTML or `base.css`**.\n\nThis is Huda\'s drawing:\n\n```text\nphone                    computer\n+-------------------+    +--------------------------------------+\n| Mokha  Sat  [New] |    | Mokha  Saturday              [New]   |\n| Today Stock Cust> |    +-------+----------------------+-------+\n| +-------+-------+ |    | Today | 3    4    8    1,153 | low   |\n| | 3     | 4     | |    | Stock |                      | +---+ |\n| +-------+-------+ |    | Cust. | all orders           | |   | |\n| | 8     | 1,153 | |    | Cour. | .................... | +---+ |\n| +-------+-------+ |    | Rep.  | .................... | name  |\n| all orders      > |    |       | .................... | +---+ |\n| low: [pic] name   |    |       |                      | |   | |\n+-------------------+    +-------+----------------------+-------+\n```\n\n**Make the folder** from the files below:\n\n```text\nboard/\n  index.html\n  base.css\n  layout.css        <- you write this one\n  check-layout.js\n  img/bag.svg   img/cup.svg   img/box.svg\n```\n\nAnd for now put this line before `</body>`:\n\n```html\n<script src="check-layout.js"></script>\n```\n\nThe checker opens your page in hidden frames that are 320, 360, 768 and 1280 wide, and measures them. At the end of the page you see how many of the 20 passed. Open it in Chrome or Edge.\n\n**What is asked:**\n\n1. A phone: one column in the order of the code, a menu that is one line and scrolls by itself, and 44 for all that is pressed.\n2. A computer: the menu at the start, the orders in the middle with most of the width, and the stock at the end.\n3. The bar at the top sticks, and does not cover a heading that you go to by a link.\n4. The numbers: two in a row on a phone, four on a computer. And `1 late` is on the corner of its card.\n5. The table scrolls in its box, and the order number stays.\n6. The card of the stock chooses its shape **by the width of its place**, and its three pictures have one shape.\n7. It holds a name of sixty letters, turns with Arabic, and has its foot at the bottom of the screen even when it is empty.\n8. And the program does not check this one: it prints clean, on one sheet.\n\n**How to work:** first the whole phone, part by part, with the browser at 360. Then make it wider until it looks bad, and put the condition there. Save to git after each part. Do not look at the solution before 15 of 20.'),
  data: `// ----- index.html -----
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Orders of today | Mokha Coffee</title>
  <link rel="stylesheet" href="base.css">
  <link rel="stylesheet" href="layout.css">
</head>
<body>
  <div class="page">
    <header class="bar">
      <a class="skip" href="#main">Skip to the orders</a>
      <strong class="name">Mokha</strong>
      <span class="day">Saturday 2 January</span>
      <button type="button" class="new">New order</button>
    </header>

    <nav class="menu" aria-label="Main">
      <ul>
        <li><a href="#today">Today</a></li>
        <li><a href="#stock">Stock</a></li>
        <li><a href="customers.html">Customers</a></li>
        <li><a href="couriers.html">Couriers</a></li>
        <li><a href="reports.html">Reports</a></li>
      </ul>
    </nav>

    <main id="main" tabindex="-1">
      <h1 id="today">Orders of today</h1>

      <section class="numbers" aria-label="The day in numbers">
        <div class="number"><b>3</b> waiting <span class="late">1 late</span></div>
        <div class="number"><b>4</b> ready</div>
        <div class="number"><b>8</b> orders</div>
        <div class="number"><b>1,153.00</b> SAR</div>
      </section>

      <section class="orders" aria-labelledby="t">
        <h2 id="t">All orders</h2>
        <div class="scroll" tabindex="0" role="region" aria-labelledby="t">
          <table>
            <thead><tr><th scope="col">Order</th><th scope="col">Customer</th><th scope="col">What</th><th scope="col">Branch</th><th scope="col">Courier</th><th scope="col">Time</th><th scope="col" class="amount">SAR</th><th scope="col">State</th></tr></thead>
            <tbody>
            <tr><th scope="row">1041</th><td>Reem</td><td>Yirgacheffe × 3</td><td>Airport</td><td>Swift</td><td>08:10</td><td class="amount">90.00</td><td>Ready</td></tr>
            <tr><th scope="row">1042</th><td>Fahad</td><td>House blend × 1</td><td>Olaya</td><td>Camel</td><td>08:25</td><td class="amount">25.00</td><td>Ready</td></tr>
            <tr><th scope="row">1043</th><td>Maha</td><td>Gift box × 1</td><td>Malqa</td><td>Swift</td><td>08:40</td><td class="amount">150.00</td><td>Waiting</td></tr>
            <tr><th scope="row">1044</th><td>Abu Ali</td><td>House blend 1 kg × 1</td><td>Olaya</td><td>Falcon</td><td>09:05</td><td class="amount">92.00</td><td>Late</td></tr>
            <tr><th scope="row">1045</th><td>Reem</td><td>Decaf × 2</td><td>Airport</td><td>Swift</td><td>09:15</td><td class="amount">56.00</td><td>Ready</td></tr>
            <tr><th scope="row">1046</th><td>Mohammed Abdulrahman</td><td>Brava grinder × 1</td><td>Malqa</td><td>Camel</td><td>09:30</td><td class="amount">420.00</td><td>Waiting</td></tr>
            <tr><th scope="row">1047</th><td>Fahad</td><td>Yirgacheffe 1 kg × 2</td><td>Olaya</td><td>Camel</td><td>09:50</td><td class="amount">220.00</td><td>Ready</td></tr>
            <tr><th scope="row">1048</th><td>Maha</td><td>House blend × 4</td><td>Malqa</td><td>Falcon</td><td>10:05</td><td class="amount">100.00</td><td>Waiting</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <aside class="low" aria-labelledby="stock">
      <h2 id="stock">Running low</h2>
      <div class="place">
        <article class="product">
          <img src="img/bag.svg" width="200" height="320" alt="">
          <div class="about"><h3>House blend, 250 g</h3><p>4 bags left</p></div>
        </article>
      </div>
      <div class="place">
        <article class="product">
          <img src="img/cup.svg" width="480" height="240" alt="">
          <div class="about"><h3>Brava grinder</h3><p>1 piece left</p></div>
        </article>
      </div>
      <div class="place">
        <article class="product">
          <img src="img/box.svg" width="480" height="180" alt="">
          <div class="about"><h3>Gift box with two cups and a wooden spoon</h3><p>6 boxes left</p></div>
        </article>
      </div>
    </aside>

    <footer class="foot"><small>Mokha Coffee, for the staff only</small></footer>
  </div>
</body>
</html>

// ----- base.css -----
/* Colours and letters, as in week 10. There is no layout here: that is your file, layout.css. */
:root {
  color-scheme: light dark;
  --brand: light-dark(hsl(30 70% 26%), hsl(30 60% 65%));
  --on-brand: light-dark(white, hsl(30 25% 10%));
  --text: light-dark(hsl(30 25% 13%), hsl(33 40% 90%));
  --soft: light-dark(hsl(30 12% 36%), hsl(33 15% 72%));
  --page: light-dark(hsl(33 50% 97%), hsl(28 23% 9%));
  --panel: light-dark(hsl(34 47% 91%), hsl(28 20% 15%));
  --line: light-dark(hsl(30 25% 76%), hsl(30 15% 32%));
  --late: light-dark(hsl(3 65% 38%), hsl(5 80% 75%));
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.5; color: var(--text); background: var(--page); }
h1, h2, h3, p, ul { margin: 0; }
h1 { font-size: 1.75rem; line-height: 1.25; }
h2 { font-size: 1.25rem; }
h3 { font-size: 1rem; }
a { color: var(--brand); }
ul { padding: 0; list-style: none; }
button { border: 0; border-radius: 8px; font: inherit; font-weight: 700; color: var(--on-brand); background: var(--brand); cursor: pointer; }
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }
.bar, .number, .product { background: var(--panel); }
.number, .product { border-radius: 8px; }
.number b { display: block; font-size: 1.5rem; }
.late { color: var(--late); font-weight: 700; }
.skip:not(:focus) { position: absolute; top: -80px; }
.day, small, .about p { color: var(--soft); }
table { border-collapse: collapse; white-space: nowrap; }
th, td { border-bottom: 1px solid var(--line); text-align: start; }
.amount { text-align: right; font-variant-numeric: tabular-nums; }

// ----- check-layout.js -----
// The checker of week 11. Put this line just before </body>, and take it out when you have finished:
//   <script src="check-layout.js"></script>
// It opens your page again in hidden frames, as wide as a phone, a tablet and a computer, and measures them.
addEventListener("load", async () => {
  const me = document.querySelector('script[src*="check-layout"]'), copy = document.documentElement.cloneNode(true);
  copy.querySelectorAll("script").forEach(s => s.remove());
  const open = (width, height) => new Promise(done => {
    const frame = document.createElement("iframe");
    frame.style.cssText = \`all: initial; position: fixed; left: -6000px; top: 0; border: 0; width: \${width}px; height: \${height}px\`;
    frame.onload = () => setTimeout(done, 150, {
      w: width, h: height, win: frame.contentWindow, doc: frame.contentDocument,
      $: sel => frame.contentDocument.querySelector(sel), $$: sel => [...frame.contentDocument.querySelectorAll(sel)],
      css: (el, name) => frame.contentWindow.getComputedStyle(el).getPropertyValue(name),
      out: () => [...frame.contentDocument.querySelectorAll(".page, .page *")].filter(el => !el.parentElement.closest(".scroll, .menu") && !el.closest(".skip")).filter(el => { const r = el.getBoundingClientRect(), edge = frame.contentDocument.documentElement.clientWidth; return r.width && (r.right > edge + 1 || r.left < -1); }),
    });
    frame.srcdoc = "<!doctype html>" + copy.outerHTML;
    document.body.append(frame);
  });
  const fresh = { small: [320, 640], phone: [360, 740], tablet: [768, 1024], computer: [1280, 900] };
  const box = el => el.getBoundingClientRect(), near = (a, b, by = 1.5) => Math.abs(a - b) <= by, name = el => el.tagName.toLowerCase() + (el.className ? "." + el.className : "");
  const first = pairs => (pairs.find(([wrong]) => wrong) ?? [])[1];
  const S = await open(...fresh.small), P = await open(...fresh.phone), T = await open(...fresh.tablet), C = await open(...fresh.computer);
  const results = [], check = async (title, test) => { let why; try { why = await test(); } catch (error) { why = error.message; } results.push({ title, why: why || "" }); };
  const rows = list => new Set(list.map(el => Math.round(box(el).top))).size, mid = r => r.top + r.height / 2;
  const words = el => { const range = el.ownerDocument.createRange(); range.selectNodeContents(el); return range.getBoundingClientRect(); };
  const nap = () => new Promise(r => setTimeout(r, 80));

  await check("layout.css arrives, and the HTML stays clean", () => first([[![...document.styleSheets].some(s => s.href?.endsWith("layout.css")), "no layout.css came"], [P.$("style, .page [style]"), "no style element and no style attribute"]]));
  await check("nothing runs out at 320, 360, 768 and 1280", () => { for (const F of [S, P, T, C]) { const bad = F.out(); if (bad.length) return \`at \${F.w}: \${name(bad.find(el => !bad.includes(el.parentElement)))}\`; } });
  await check("phone: one column, in the order of the code", () => { const parts = [".bar", ".menu", "main", ".low", ".foot"].map(s => box(P.$(s))); return first([[parts.some((r, i) => i && r.top < parts[i - 1].bottom - 1), "the parts do not follow each other"], [parts.some(r => r.width < 320), "a part is not as wide as the phone"]]); });
  await check("phone: the words do not touch the edge", () => { const bad = [P.$("h1"), P.$(".number"), P.$(".place"), P.$(".foot small")].find(el => box(el).left < 11.5); return bad && \`\${name(bad)} is nearer than 12 pixels to the edge\`; });
  await check("phone: the menu is one line that scrolls by itself", () => { const links = P.$$(".menu li"), ul = links[0].parentElement, holder = [ul, ul.parentElement].find(el => ["auto", "scroll"].includes(P.css(el, "overflow-x"))); return first([[rows(links) > 1, "the links take more than one line"], [!holder && box(links.at(-1)).right > P.w, "the last link cannot be reached: nothing scrolls"]]); });
  await check("phone: all that is pressed is 44 high", () => { const bad = P.$$(".menu a, .new").find(el => box(el).height < 43.5); return bad && \`\${name(bad)} “\${bad.textContent}” is \${Math.round(box(bad).height)} high\`; });
  await check("computer: menu, orders and stock side by side", () => { const [m, o, l] = [".menu", "main", ".low"].map(s => box(C.$(s))); return first([[!near(m.top, o.top, 30) || !near(l.top, o.top, 30), "the three do not begin at the same height"], [!(m.right <= o.left + 1 && o.right <= l.left + 1), "they do not stand in the order menu, orders, stock"], [o.width < 700 || m.width > 260 || l.width > 340, "the orders need most of the width"], [rows(C.$$(".menu li")) !== 5, "here the links of the menu stand below each other"]]); });
  await check("computer: the bar and the foot take the whole width", () => [".bar", ".foot"].map(s => box(C.$(s))).some(r => r.width < C.doc.documentElement.clientWidth - 2) && "one of them is narrower than the page");
  await check("tablet: nothing is squeezed", () => box(T.$("main")).width < 560 && \`the orders have only \${Math.round(box(T.$("main")).width)} of 768\`);
  await check("the numbers: two in a row on a phone, four on a computer", () => { const count = F => F.$$(".number").length / rows(F.$$(".number")), widths = C.$$(".number").map(el => box(el).width); return first([[count(P) !== 2, \`phone: \${count(P)} in a row\`], [count(C) !== 4, \`computer: \${count(C)} in a row\`], [Math.max(...widths) - Math.min(...widths) > 1, "they are not equally wide"]]); });
  await check("the bar: the name at the start, the button at the end, all in the middle", () => { for (const F of [P, C]) { const bar = box(F.$(".bar")), n = box(F.$(".name")), b = box(F.$(".new")); const bad = first([[n.left - bar.left > 40, "the name is not at the start"], [bar.right - b.right > 40, "the button is not at the end"], [!near(mid(words(F.$(".name"))), mid(bar), 3) || !near(mid(b), mid(bar), 3), "they are not in the middle of the height"], [bar.height > 96, \`it is \${Math.round(bar.height)} high, too much for a small screen\`]]); if (bad) return \`at \${F.w}: \${bad}\`; } });
  await check("the bar sticks, and nothing is seen through it", async () => { P.win.scrollTo(0, 500); await nap(); const r = box(P.$(".bar")), hit = P.doc.elementFromPoint(r.left + 30, r.top + r.height / 2), moved = P.win.scrollY; P.win.scrollTo(0, 0); return first([[moved < 300, "the page cannot be scrolled"], [!near(r.top, 0), "it is gone after scrolling"], [!hit?.closest(".bar"), "something lies on top of it"]]); });
  await check("a link to a part stops below the bar", async () => { P.win.scrollTo(0, 9999); await nap(); P.$("#t").scrollIntoView(); await nap(); const gap = box(P.$("#t")).top - box(P.$(".bar")).bottom; P.win.scrollTo(0, 0); return gap < -1 && "the heading “All orders” is hidden behind the bar"; });
  await check("the table scrolls in its own box, and the order number stays", async () => { const s = P.$(".scroll"), th = P.$("tbody th"); if (s.scrollWidth <= s.clientWidth + 1 || !["auto", "scroll"].includes(P.css(s, "overflow-x"))) return "the box does not scroll"; s.scrollLeft = 200; await nap(); const gap = box(th).left - box(s).left, clear = P.css(th, "background-color"); s.scrollLeft = 0; return first([[!near(gap, 0, 2), "the order number goes away"], [clear === "rgba(0, 0, 0, 0)", "words are seen through the order number"]]); });
  await check("cells with room", () => { const c = C.$("tbody td"); return (parseFloat(C.css(c, "padding-left")) < 8 || parseFloat(C.css(c, "padding-top")) < 6) && "8 at the sides and 6 above, at least"; });
  await check("“late” sits on the corner of its card", () => { const card = box(C.$(".number")), l = box(C.$(".late")); return first([[C.css(C.$(".late"), "position") !== "absolute", "it is still in the line"], [l.top - card.top > 16 || l.top < card.top || card.right - l.right > 16 || l.right > card.right, "it is not in the corner at the end"]]); });
  await check("the pictures have one shape, and are not stretched", () => { const all = P.$$(".product img"), shape = all.map(i => box(i).width / box(i).height); return first([[Math.max(...shape) - Math.min(...shape) > 0.03, "their shapes differ: " + shape.map(x => x.toFixed(2)).join(", ")], [all.some(i => P.css(i, "object-fit") === "fill"), "they are stretched: look at object-fit"]]); });
  await check("a product looks at its own place, not at the screen", async () => { const look = async w => { const place = T.$(".place"); place.style.width = w + "px"; await nap(); const i = box(place.querySelector("img")), a = box(place.querySelector(".about")); place.style.width = ""; return a.top < i.bottom - 1 ? "next to" : "below"; }; const wide = await look(360), narrow = await look(240); return first([[wide !== "next to", "in a place of 360 the words stand below the picture"], [narrow !== "below", "in a place of 240 the words stand next to the picture"]]); });
  await check("it holds the worst data", async () => { const cell = P.$("tbody td"), title = P.$("h3"), sum = P.$(".number:last-child b"), day = P.$(".day"), old = [cell, title, sum, day].map(el => el.textContent); cell.textContent = "x".repeat(60); title.textContent = "https://mokha.example/products/yirgacheffe-from-a-small-farm-250g"; sum.textContent = "1,284,500.75"; day.textContent = "Wednesday 30 September, the day of the large order"; await nap(); const bad = [...P.out(), ...P.$$(".product, .number").filter(el => el.scrollWidth > el.clientWidth + 1)], b = box(P.$(".new")); [cell, title, sum, day].forEach((el, i) => { el.textContent = old[i]; }); return first([[bad.length, \`\${bad[0] && name(bad[0])} runs out with long words\`], [b.right > P.w || b.height > 60, "a long day pushes the button away"]]); });
  await check("it turns with Arabic, and a short page has its foot at the bottom", async () => { C.doc.documentElement.dir = "rtl"; await nap(); const m = box(C.$(".menu")), o = box(C.$("main")), bad = C.out(), l = box(C.$(".late")), card = box(C.$(".number")); C.doc.documentElement.dir = ""; const turned = m.left > o.left && !bad.length && l.left - card.left < 17; C.$$("tbody tr, .place").forEach(el => el.remove()); await nap(); return first([[!turned, "with dir=\\"rtl\\" something keeps its side"], [!near(box(C.$(".foot")).bottom, C.h, 2), "on a short page the foot is not at the bottom of the screen"]]); });

  document.querySelectorAll("iframe").forEach(f => f.remove());
  const good = results.filter(r => !r.why).length, panel = document.createElement("section");
  panel.dir = "ltr"; panel.style.cssText = "all:initial;display:block;font:16px/1.6 system-ui;padding:16px;background:#fff;color:#111;border-top:4px solid #111";
  panel.innerHTML = \`<b>Checker: \${good} of \${results.length}</b>\`;
  for (const r of results) { const line = document.createElement("div"); line.textContent = r.why ? \`✗ \${r.title}: \${r.why}\` : \`✓ \${r.title}\`; panel.append(line); }
  document.body.append(panel);
  console.log(\`Checker: \${good} of \${results.length}\`); results.filter(r => r.why).forEach(r => console.log(\`✗ \${r.title}: \${r.why}\`));
});

// ----- bag.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="320" viewBox="0 0 200 320">
  <rect width="200" height="320" fill="#f3e9dc"/>
  <path d="M40 60h120v220a16 16 0 0 1-16 16H56a16 16 0 0 1-16-16z" fill="#704214"/>
  <path d="M40 60l12-28h96l12 28z" fill="#54300e"/>
  <rect x="62" y="130" width="76" height="76" rx="8" fill="#f3e9dc"/>
</svg>

// ----- cup.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240">
  <rect width="480" height="240" fill="#f3e9dc"/>
  <path d="M150 80h150v60a60 60 0 0 1-60 60h-30a60 60 0 0 1-60-60z" fill="#704214"/>
  <path d="M300 95h20a28 28 0 0 1 0 56h-22" fill="none" stroke="#704214" stroke-width="12"/>
  <path d="M190 60q-12-14 0-28M225 60q-12-14 0-28M260 60q-12-14 0-28" fill="none" stroke="#a58a6f" stroke-width="6"/>
</svg>

// ----- box.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="180" viewBox="0 0 480 180">
  <rect width="480" height="180" fill="#dfe9e3"/>
  <rect x="140" y="60" width="200" height="90" rx="6" fill="#234f3b"/>
  <rect x="130" y="40" width="220" height="30" rx="6" fill="#1a3b2c"/>
  <rect x="230" y="40" width="20" height="110" fill="#f3e9dc"/>
</svg>`,
  doneIf: [
    B('الفاحص يقول 20 من 20.', 'The checker says 20 of 20.'),
    B('‏`git diff` يقول إن `index.html` و`base.css` لم يتغيرا، إلا سطر الفاحص.', '`git diff` says that `index.html` and `base.css` did not change, but for the line of the checker.'),
    B('سحبت العرض ببطء من 320 إلى 1400، ولم ينكسر شيء بين المقاسات.', 'You pulled the width slowly from 320 to 1400, and nothing broke between the sizes.'),
    B('مررت بـTab: يمشي التركيز كما تقرأ العين، على الهاتف وعلى الحاسوب.', 'You went through with Tab: the focus goes as the eye reads, on a phone and on a computer.'),
    B('في نافذة الطباعة: ورقة واحدة فيها الأرقام والطلبات فقط.', 'In the window of the printer there is one sheet, with only the numbers and the orders.'),
    B('جرّبتها على هاتف حقيقي، أو سألت شخصاً أن يجد الطلب 1044 بيد واحدة.', 'You tried it on a real phone, or asked somebody to find order 1044 with one hand.'),
    B('حذفت سطر `check-layout.js`، وحفظت العمل في git.', 'You took out the line of `check-layout.js`, and saved the work in git.')
  ],
  solution: B('**رسمان وكلمات.** الصفحة شبكة بأسماء: رسم للهاتف، ورسم بعد `70rem`. لم يتحرك أي جزء بغير الرسم، لذلك بقي ترتيب الكود والعين واحداً.\n\n**لماذا `70rem` لا `48rem`؟** جرّبت 48: القائمة 176 والمخزون 240 تركا للطلبات 320 بكسل. الشرط حيث يتسع المكان لثلاثة، لا حيث «يبدأ الجهاز اللوحي».\n\n**لماذا `minmax(0, 1fr)` في كل مكان؟** داخل `main` جدول واسع. بعمود `1fr` وحدها يتسع العمود بقدر الجدول، فلا يجد صندوقه سبباً ليتمرر. جرّب: احذف الصفر من `main` وانظر إلى الهاتف.\n\n**البطاقة بـ`@container`.** على الهاتف مكانها 328 بكسل فالصورة بجانب الكلام. وعلى الحاسوب مكانها أضيق، 224، فالصورة فوقه. مع `@media` تحصل على العكس تماماً.\n\n**‏`height: auto` على الصور.** في الـHTML ‏`height="320"`. بدون هذا السطر لا تعمل `aspect-ratio`.\n\n**‏`z-index: 10` على الشريط.** رقم الطلب اللاصق له `position` ويأتي بعد الشريط في الكود، فيمر فوقه. رقم واحد يكفي.\n\n**‏`scroll-margin-top: 76px`:** ارتفاع الشريط 60، و16 مسافة.\n\n**وما لا يراه الفاحص:** هل عين سامي تقع على المتأخر أولاً؟ جرّب أن تقف بعيداً عن الشاشة مترين. ما الذي تراه؟',
        '**Two drawings, and names.** The page is a grid with names: one drawing for the phone, and another from `70rem` on. No part was moved by anything but the drawing, so the order of the code and that of the eye stayed the same.\n\n**Why `70rem` and not `48rem`?** I tried 48: a menu of 176 and a stock of 240 left 320 pixels for the orders. The condition goes where there is room for three, and not where “the tablet begins”.\n\n**Why `minmax(0, 1fr)` everywhere?** In `main` there is a wide table. With a plain `1fr` the column gets as wide as the table, and its box has no reason to scroll. Try it: take the zero out of `main` and look at the phone.\n\n**The card uses `@container`.** On a phone its place is 328 pixels, so the picture is next to the words. On a computer its place is narrower, 224, so the picture is above them. With `@media` you get exactly the opposite.\n\n**`height: auto` on the pictures.** The HTML says `height="320"`. Without this line the `aspect-ratio` does not work.\n\n**`z-index: 10` on the bar.** The order number that sticks has a `position` and comes after the bar in the code, so it goes over it. One number is enough.\n\n**`scroll-margin-top: 76px`:** the bar is 60 high, and 16 are for space.\n\n**And what the checker does not see:** does Sami\'s eye find the late one first? Stand two metres away from the screen. What do you see?'),
  solutionCode: `// ----- layout.css -----
/* The board of Mokha Coffee: only the layout. Phone first. */

/* ---------- the page ---------- */
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto 1fr auto auto;
  grid-template-areas: "bar" "menu" "main" "low" "foot";
  gap: 16px;
  min-height: 100dvh;
}
.bar  { grid-area: bar; }
.menu { grid-area: menu; }
main  { grid-area: main; }
.low  { grid-area: low; }
.foot { grid-area: foot; }
.menu, main, .low, .foot { padding-inline: 16px; }
.foot { padding-block: 16px; }

/* ---------- the bar at the top ---------- */
.bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
}
.day { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.new { flex: none; min-height: 44px; padding-inline: 16px; }
[id] { scroll-margin-top: 76px; }

/* ---------- the menu: a row that scrolls on a phone ---------- */
.menu ul { display: flex; gap: 8px; overflow-x: auto; }
.menu li { flex: none; }
.menu a { display: flex; align-items: center; min-height: 44px; padding-inline: 8px; }

/* ---------- the main part ---------- */
main { display: grid; gap: 24px; align-content: start; grid-template-columns: minmax(0, 1fr); }
.numbers { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
.number { position: relative; padding: 12px; }
.late { position: absolute; inset-block-start: 8px; inset-inline-end: 8px; }

.scroll { overflow-x: auto; margin-top: 8px; }
table { width: 100%; }
th, td { padding: 8px; }
tbody th { position: sticky; inset-inline-start: 0; background: var(--page); }

/* ---------- the products: each looks at its own place ---------- */
.low { display: grid; gap: 12px; align-content: start; grid-template-columns: minmax(0, 1fr); }
.place { container-type: inline-size; }
.product { display: grid; gap: 12px; padding: 12px; grid-template-columns: minmax(0, 1fr); }
.product img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 4px; }
.about { min-width: 0; overflow-wrap: anywhere; }
@container (width >= 20rem) {
  .product { grid-template-columns: 96px minmax(0, 1fr); align-items: center; }
}

/* ---------- more room ---------- */
@media (width >= 48rem) {
  .low { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .low h2 { grid-column: 1 / -1; }
}
@media (width >= 70rem) {
  .page {
    grid-template-columns: 11rem minmax(0, 1fr) 15rem;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "bar  bar  bar"
      "menu main low"
      "foot foot foot";
  }
  .menu ul { flex-direction: column; gap: 0; }
  .menu { padding-inline-end: 0; }
  .low { grid-template-columns: minmax(0, 1fr); }
  .low { padding-inline-start: 0; }
}

/* ---------- paper ---------- */
@media print {
  .menu, .low, .new { display: none; }
  .page { display: block; }
  .bar { position: static; }
  .scroll { overflow: visible; }
  tr { break-inside: avoid; }
}`,
  pitfalls: [
    B('الفاحص لا يظهر: افتح الكونسول. أو السطر ليس قبل `</body>`، أو اسم الملف `check-layout.js.txt`.', 'The checker does not show: open the console. Or its line is not before `</body>`, or the file is called `check-layout.js.txt`.'),
    B('كل الأجزاء تكدست: كلمة ناقصة في صف من `grid-template-areas`. عُدّ الكلمات في كل صف.', 'All parts are piled up: a word is missing in a row of `grid-template-areas`. Count the words of each row.'),
    B('شيء يخرج عند 320 ولا تعرف ما هو: الفاحص يكتب اسمه. ابدأ من أول اسم، فالباقي يتبعه.', 'Something runs out at 320 and you do not know what: the checker writes its name. Start from the first name, as the rest only follow.'),
    B('البطاقة لا تتغير أبداً: ‏`container-type` على `.place` لا على `.product`.', 'The card never changes: the `container-type` goes on `.place`, and not on `.product`.'),
    B('الشريط لا يلتصق: ابحث عن `overflow` على `.page` أو `body`. ولا تعالج به صفحة تتحرك إلى الجانب.', 'The bar does not stick: look for an `overflow` on `.page` or on the `body`. And do not use it to cure a page that moves sideways.')
  ],
  test: [
    T(B('كم بكسلاً عرض كل ابن من ثلاثة؟\n\n```css\n.row { display: flex; gap: 30px; width: 660px; }\n.row > * { flex: 1; }\n```', 'How many pixels wide is each of the three children?\n\n```css\n.row { display: flex; gap: 30px; width: 660px; }\n.row > * { flex: 1; }\n```'), ['200', '200px'], B('‏(660 − 60) ÷ 3. بين الأبناء الثلاثة مسافتان لا ثلاث.', '(660 − 60) ÷ 3. Three children have two gaps.'), {}),
    T(B('للأب ابنان: الأول عرضه 100، والثاني حصته كما ترى. كم بكسلاً عرض الثاني؟\n\n```css\n.row { display: flex; gap: 20px; width: 400px; }\n.first { flex: none; width: 100px; }\n.second { flex: 1; }\n```', 'The parent has two children: the first is 100 wide, and the second has the share you see. How many pixels wide is the second?\n\n```css\n.row { display: flex; gap: 20px; width: 400px; }\n.first { flex: none; width: 100px; }\n.second { flex: 1; }\n```'), ['280', '280px'], B('يأخذ الثاني كل ما بقي في الصف: 400 − 20 − 100.', 'It takes all that is left: 400 − 20 − 100.'), {}),
    T(B('كم بكسلاً عرض العمود الثاني؟\n\n```css\n.page { display: grid; width: 500px; gap: 20px;\n  grid-template-columns: 100px 3fr 1fr; }\n```', 'How many pixels wide is the second column?\n\n```css\n.page { display: grid; width: 500px; gap: 20px;\n  grid-template-columns: 100px 3fr 1fr; }\n```'), ['270', '270px'], B('الباقي 500 − 40 − 100 = 360، أربع حصص، وله ثلاث.', 'What is left is 500 − 40 − 100 = 360, four shares, and it has three.'), {}),
    T(B('الأب عرضه 660. كم عموداً يتسع؟\n\n```css\n.cards { display: grid; gap: 20px;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }\n```', 'The parent is 660 wide. How many columns fit?\n\n```css\n.cards { display: grid; gap: 20px;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }\n```'), ['4', 'four'], B('‏(660 + 20) ÷ (150 + 20) = 4 بالضبط، بلا أي باقٍ.', '(660 + 20) ÷ (150 + 20) is exactly 4.'), {}),
    T(B('شبكة من أربعة أعمدة. كم خطاً عمودياً فيها؟', 'A grid has four columns. How many upright lines does it have?'), ['5', 'five'], B('هناك خط قبل كل عمود، وخط واحد بعد العمود الأخير.', 'One before each column, and one after the last.'), {}),
    T(B('أي خاصية على ابن فلِكس تأخذ القيمة `auto` فتدفعه هو وما بعده إلى آخر السطر، في الاتجاهين؟', 'Which property of a flex child takes the value `auto` and pushes it, with all after it, to the end of the line, in both directions?'), ['margin-inline-start', 'margin-inline-start: auto', 'margin-inline-start: auto;'], B('الهامش `auto` يأخذ كل الفراغ الباقي قبل العنصر.', 'An `auto` margin takes all the free space in front of the element.'), {}),
    T(B('الشاشة عرضها 1000. كم بكسلاً الحشوة؟\n\n```css\n.page { padding: clamp(16px, 4vw, 32px); }\n```', 'The screen is 1000 wide. How many pixels is the padding?\n\n```css\n.page { padding: clamp(16px, 4vw, 32px); }\n```'), ['32', '32px'], B('‏`4vw` هنا 40 بكسل، وهذا فوق الحد الأعلى.', '`4vw` is 40, and that is above the most.'), {}),
    T(B('عنصر ارتفاعه يتبع عرضه بنسبة `3 / 2`، وعرضه 240. كم ارتفاعه؟', 'The height of an element follows its width with a ratio of `3 / 2`, and it is 240 wide. How high is it?'), ['160', '160px'], B('‏240 ÷ 3 × 2. العرض يأتي أولاً في النسبة.', '240 ÷ 3 × 2. The width comes first in a ratio.'), {}),
    T(B('أي قيمة لـ`object-fit` تُظهر الصورة كلها بلا قص ولا مط؟', 'Which value of `object-fit` shows the whole picture, with nothing cut off or stretched?'), ['contain', 'object-fit: contain', 'object-fit: contain;'], B('ويبقى فراغ حول الصورة إن اختلف شكلها عن مكانها.', 'Some space stays around it when the two shapes differ.'), {}),
    T(B('أي قيمة لـ`position` تُخرج العنصر من الصف وتثبته على الشاشة حتى مع التمرير؟', 'Which value of `position` takes an element out of the line and keeps it on the screen while you scroll?'), ['fixed', 'position: fixed', 'position: fixed;'], B('وهو يغطي ما تحته، فأضف إلى الصفحة حشوة بارتفاعه.', 'It covers what is below it, so add padding as high as it is.'), {}),
    T(B('اكتب الكلمة التي تأتي بعد `@` لقاعدة تسأل عن عرض أقرب أب يُقاس، لا عن الشاشة.', 'Write the word after the `@` of a rule that asks for the width of the nearest parent that is measured, and not of the screen.'), ['container', '@container'], B('والأب يعلن عن نفسه بـ`container-type: inline-size`.', 'And the parent says so with `container-type: inline-size`.'), {}),
    Q(B('ستة أزرار بأطوال مختلفة، تنزل إلى سطر جديد حين يضيق المكان. ما الأنسب؟', 'Six buttons of different lengths go to a new line when there is no room. What fits best?'), [
      B('فلِكس مع `flex-wrap: wrap`', 'flexbox with `flex-wrap: wrap`'),
      B('شبكة بستة أعمدة من `1fr`', 'a grid with six columns of `1fr`'),
      B('‏`position: absolute` لكل زر', '`position: absolute` for each button'),
      B('جدول بصف واحد وست خلايا', 'a table of one row with six cells')
    ], B('الكلام يقرر عرض كل زر، ولا أعمدة تحتاج أن تستوي.', 'The words decide how wide each is, and no columns have to line up.')),
    Q(B('‏`align-items: center` على صف لم يغيّر شيئاً. ما التفسير الأقرب؟', '`align-items: center` on a row changed nothing. What is the most likely reason?'), [
      B('الأب بارتفاع أبنائه، فلا فراغ', 'the parent is as high as its children'),
      B('الخاصية تعمل في الشبكة وحدها', 'the property works only in a grid'),
      B('تحتاج إلى `text-align: center` أولاً', 'it needs a `text-align: center` first'),
      B('الأبناء أكثر من ثلاثة', 'there are more than three children')
    ], B('التوسيط يقسم الفراغ. أعطِ الأب ارتفاعاً أكبر فترى الفرق.', 'To center is to share free space. Make the parent higher, and you see it.')),
    Q(B('في عمود فلِكس (`column`) تريد دفع الزر إلى أسفل البطاقة. ماذا تكتب عليه؟', 'In a flex `column` you want to push the button to the bottom of its card. What do you write on it?'), [
      '`margin-top: auto`',
      '`margin-bottom: auto`',
      '`align-self: end`',
      '`bottom: 0`'
    ], B('الهامش يأخذ الفراغ الذي فوقه. و`align-self` تعمل على العرض هنا.', 'The margin takes the space above it. And `align-self` works on the width here.')),
    Q(B('أيقونة 24 تصير 11 حين يطول الاسم بجانبها. ما السبب؟', 'An icon of 24 becomes 11 when the name next to it is long. Why?'), [
      B('الأبناء يصغرون ما لم تمنعهم', 'children shrink unless you stop them'),
      B('الاسم أخذ `flex-grow` من الأيقونة', 'the name took the icon\'s `flex-grow`'),
      B('الأيقونات لا تقبل عرضاً ثابتاً في فلِكس', 'icons take no fixed width in flexbox'),
      B('‏`gap` أكبر من اللازم', 'the `gap` is too large')
    ], B('الأصل `flex-shrink: 1`. اكتب على الأيقونة `flex: none`.', 'The default is `flex-shrink: 1`. Write a `flex: none` on the icon.')),
    Q(B('بطاقات بـ`flex-wrap`، وفي السطر الأخير بطاقة واحدة بعرض الصفحة. تريدها بحجم أخواتها. ماذا تغيّر؟', 'Cards use `flex-wrap`, and the last line has one card as wide as the page. You want it like its sisters. What do you change?'), [
      B('شبكة مع `auto-fill`', 'a grid with `auto-fill`'),
      B('‏`flex: 1` على الأخيرة', '`flex: 1` on the last one'),
      B('‏`gap` أصغر بين البطاقات', 'a smaller `gap` between them'),
      B('‏`order: -1` على الأخيرة', '`order: -1` on the last one')
    ], B('الأعمدة تُرسم أولاً، فتجلس البطاقة الأخيرة في عمودها وحده.', 'The columns are drawn first, and the last one sits in its own.')),
    Q(B('ماذا تفعل النقطة في `"top top" "menu ."`؟', 'What does the dot do in `"top top" "menu ."`?'), [
      B('تترك الخانة فارغة', 'it leaves the cell empty'),
      B('تمد `menu` إلى آخر الصف', 'it stretches `menu` to the end'),
      B('تكرر الاسم الذي فوقها', 'it repeats the name above it'),
      B('تضيف عموداً جديداً', 'it adds one more column')
    ], B('لكل خانة كلمة، والنقطة كلمة معناها «لا أحد».', 'Each cell needs a word, and the dot is the word for “nobody”.')),
    Q(B('أي رسم ترفضه الشبكة كله؟', 'Which drawing does the grid refuse as a whole?'), [
      '`"a a" "a b"`',
      '`"a b" "a b"`',
      '`"a a" "b b"`',
      '`"a b" "c c"`'
    ], B('الجزء `a` على شكل حرف L، والجزء يجب أن يكون مستطيلاً.', 'The part `a` has the shape of an L, and a part has to be a rectangle.')),
    Q(B('عناوين البطاقات بأطوال مختلفة، وتريد أن تستوي الأسعار تحتها في كل البطاقات. ما الأداة؟', 'The titles of the cards differ in length, and you want the prices below them to line up in all cards. Which tool?'), [
      '`subgrid`',
      '`z-index`',
      '`float`',
      '`aspect-ratio`'
    ], B('البطاقة تستعير صفوف أبيها، فيصير لكل العناوين ارتفاع واحد.', 'A card borrows the rows of its parent, so all titles get one height.')),
    Q(B('كلمة «جديد» طارت إلى زاوية الشاشة بدلاً من زاوية بطاقتها. ماذا نسيت؟', 'The word “new” flew to the corner of the screen, and not to the corner of its card. What did you forget?'), [
      B('‏`position: relative` على البطاقة', '`position: relative` on the card'),
      B('‏`z-index` أكبر على الكلمة', 'a larger `z-index` on the word'),
      B('‏`display: flex` على البطاقة', '`display: flex` on the card'),
      B('عرضاً ثابتاً للكلمة', 'a fixed width for the word')
    ], B('‏`absolute` تقيس من أقرب أب له `position`، فلم تجد أحداً.', '`absolute` measures from the nearest parent with a `position`, and found none.')),
    Q(B('عنوان الجدول لاصق، ويُقرأ كلام الصفوف من خلاله. ما الناقص؟', 'The heading of a table sticks, and the words of the rows are read through it. What is missing?'), [
      B('لون خلفية للعنوان', 'a background for the heading'),
      B('‏`top: 0` على العنوان', 'a `top: 0` on the heading'),
      B('‏`overflow: hidden` للجدول', '`overflow: hidden` for the table'),
      B('خط أعرض للعنوان', 'bolder letters in the heading')
    ], B('هو يلتصق فعلاً، لكنه شفاف. فالأصل أن لا خلفية لأي خلية.', 'It does stick, but it is clear. By default no cell has a background.')),
    Q(B('رأس لاصق داخل `<header>` قصير، لا شيء غيره فيه. لماذا يختفي مع التمرير؟', 'A bar that should stick is alone in a short `<header>`. Why does it go away when you scroll?'), [
      B('اللاصق لا يخرج من أبيه', 'it does not leave its own parent'),
      B('‏`<header>` لا يقبل `sticky`', 'a `<header>` takes no `sticky`'),
      B('الصفحة أقصر من اللازم', 'the page is too short for it'),
      B('يحتاج إلى `fixed` معها', 'it needs a `fixed` as well')
    ], B('ينتهي أبوه فينتهي معه. لذلك ضع `sticky` على `<header>` نفسه.', 'Its parent ends, and it ends too. Put the `sticky` on the `<header>` itself.')),
    Q(B('أي سطر يصنع مجموعة طبقات دون أن تقصد؟', 'Which line makes a group of layers without your meaning it?'), [
      '`opacity: 0.95`',
      '`color: inherit`',
      '`display: block`',
      '`margin: 0 auto`'
    ], B('فتُحبس داخله أرقام `z-index` لكل ما فيه من عناصر.', 'And the `z-index` numbers of all that is in it are shut in.')),
    Q(B('شريط «اطلب الآن» ثابت في أسفل الهاتف، وآخر سطر في الصفحة لا يُقرأ. ما الإصلاح؟', 'The bar “Order now” is fixed at the bottom of a phone, and the last line of the page cannot be read. What is the repair?'), [
      B('حشوة في آخر الصفحة بارتفاعه', 'padding at the end, as high as the bar'),
      B('‏`z-index: -1` على الشريط نفسه', '`z-index: -1` on the bar itself'),
      B('خط أصغر في آخر الصفحة', 'smaller letters at the end of the page'),
      B('‏`overflow: hidden` على الصفحة', '`overflow: hidden` on the page')
    ], B('‏`fixed` لا يحجز مكاناً، فاحجزه له بيدك.', 'A `fixed` element keeps no place, so keep one for it yourself.')),
    Q(B('الصفحة تتحرك إلى الجانب على الهاتف. ما أول خطوة؟', 'On a phone the page moves sideways. What is the first step?'), [
      B('أجد العنصر الذي يتجاوز العرض', 'I find the element that is too wide'),
      B('أضيف `overflow-x: hidden` إلى `body`', 'I add `overflow-x: hidden` to the `body`'),
      B('أصغّر كل الخطوط في الصفحة', 'I make all letters smaller'),
      B('أمنع التكبير في سطر `viewport`', 'I forbid zooming in the `viewport` line')
    ], B('غالباً جدول أو كود أو رابط طويل. عالج ذلك وحده.', 'Mostly it is a table, some code or a long link. Cure only that.')),
    Q(B('صورة شخص طويلة في مربع بـ`cover`، والرأس مقصوص. ما السطر؟', 'A tall photo of a person is in a square with `cover`, and the head is cut off. Which line helps?'), [
      '`object-position: 50% 0`',
      '`object-fit: fill`',
      '`aspect-ratio: auto`',
      '`overflow: visible`'
    ], B('يُبقي هذا السطر أعلى الصورة، ويقص من أسفلها وحده.', 'It keeps the top of the picture, and cuts from the bottom.')),
    Q(B('كتبت `aspect-ratio: 1` على صورة في HTML لها `height="600"`، وبقيت طويلة. لماذا؟', 'You wrote `aspect-ratio: 1` for a picture with `height="600"` in the HTML, and it stayed tall. Why?'), [
      B('ينقص `height: auto` في CSS', 'the CSS has no `height: auto`'),
      B('النسبة للفيديو لا للصور', 'ratios are for videos, not for pictures'),
      B('يجب حذف `alt` من الصورة', 'the `alt` has to be removed'),
      B('النسبة تُكتب `1 / 1` دائماً', 'a ratio is always written `1 / 1`')
    ], B('الارتفاع معروف من HTML، فلا يُحسب من العرض.', 'The height is known from the HTML, so it is not worked out from the width.')),
    Q(B('لماذا نكتب شرط العرض بـ`rem` لا بـ`px`؟', 'Why is the condition for a width written in `rem` and not in `px`?'), [
      B('ليتبع حجم الخط الذي اختاره الزائر', 'so it follows the letters the visitor chose'),
      B('لأن `px` لا تعمل داخل `@media` أبداً', 'because `px` never works inside a `@media`'),
      B('لأن الهواتف لا تعرف البكسل', 'because phones do not know pixels'),
      B('ليصير الملف أصغر', 'so that the file gets smaller')
    ], B('من كبّر خطه يحتاج إلى العمود الواحد أبكر.', 'Those with larger letters need the one column sooner.')),
    Q(B('شرطك `@media (width >= 48rem)` صحيح، ولا يغيّر شيئاً. القاعدة نفسها مكتوبة مرة أخرى بعده. ما السبب؟', 'Your `@media (width >= 48rem)` is right and changes nothing. The same rule is written once more below it. Why?'), [
      B('الشرط لا يزيد القوة، والأخير يفوز', 'a condition adds no strength, the last wins'),
      B('لا يُسمح بأكثر من شرط في الملف', 'a file may have only one condition'),
      B('الشرط يعمل على الهواتف وحدها', 'the condition works only on phones'),
      B('القاعدتان تُلغي إحداهما الأخرى', 'the two rules cancel each other')
    ], B('فاكتب الأصل أولاً، ثم الشروط من الأضيق إلى الأوسع.', 'So write the base first, and then the conditions from narrow to wide.')),
    Q(B('عنوان حجمه `5vw` فقط. ما الذي لا يستطيع الزائر فعله؟', 'A heading has a size of `5vw` and nothing more. What can a visitor not do?'), [
      B('تكبيره بتكبير الصفحة', 'make it larger by zooming'),
      B('نسخه إلى مكان آخر', 'copy it to another place'),
      B('قراءته بقارئ الشاشة', 'hear it with a screen reader'),
      B('طباعته على ورقة', 'print it on a sheet')
    ], B('‏`vw` تتبع الشاشة لا الخط. أضف إليها جزءاً بـ`rem`.', 'A `vw` follows the screen and not the letters. Add a part in `rem`.')),
    Q(B('‏`srcset="a.jpg 400w, b.jpg 1200w" sizes="200px"`، وكثافة الشاشة 3. أي ملف يُحمَّل غالباً؟', '`srcset="a.jpg 400w, b.jpg 1200w" sizes="200px"`, on a screen with a density of 3. Which file is mostly loaded?'), [
      B('‏`b.jpg`، فالحاجة إلى 600', '`b.jpg`, as 600 are needed'),
      B('‏`a.jpg`، فالمكان 200 فقط', '`a.jpg`, as the place is only 200'),
      B('الملفان معاً في وقت واحد', 'both files at the same time'),
      B('لا شيء حتى يُضغط عليها', 'none until it is pressed')
    ], B('‏200 × 3 = 600 بكسل، وملف عرضه 400 لا يكفي لها.', '200 × 3 = 600, and 400 are not enough for that.')),
    Q(B('متى تحتاج إلى `<picture>` لا إلى `srcset` وحدها؟', 'When do you need a `<picture>`, and not a `srcset` alone?'), [
      B('حين تختلف الصورة نفسها بين الشاشات', 'when it is another picture on each screen'),
      B('حين تكون الصورة أكبر من ميجابايت', 'when the picture is more than a megabyte'),
      B('حين يكون للصورة `alt` طويل', 'when the picture has a long `alt`'),
      B('حين تكون في أول الصفحة', 'when it is at the top of the page')
    ], B('مثل مشهد واسع على الحاسوب، وتفصيل قريب على الهاتف.', 'A wide view on a computer, and something close on a phone.')),
    Q(B('أيقونة 20 بكسل في شريط الهاتف. كيف تصير سهلة للإصبع دون أن تكبر؟', 'An icon of 20 pixels is in the bar of a phone. How does it get easy for a finger without getting larger?'), [
      B('حشوة 12 حولها، فالمساحة 44', 'a padding of 12 makes the area 44'),
      B('لون أغمق حتى يراها الإصبع', 'a darker colour, so that it is seen'),
      B('‏`:hover` يكبّرها عند المرور', 'a `:hover` that makes it larger'),
      B('هامش 44 من جهة واحدة منها', 'a margin of 44 on one side of it')
    ], B('الإصبع يضغط الصندوق كله مع حشوته، لا الرسم وحده.', 'A finger presses the whole box, and not only the drawing.')),
    Q(B('لماذا نضع `:hover` داخل `@media (hover: hover)`؟', 'Why do we put a `:hover` inside `@media (hover: hover)`?'), [
      B('على الهاتف قد يلتصق اللون بعد الضغط', 'on a phone the colour may stay after a press'),
      B('لأن `:hover` لا تعمل بدونها على الحاسوب', 'because without it `:hover` fails on computers'),
      B('ليعمل مع لوحة المفاتيح أيضاً', 'so that it works with the keyboard too'),
      B('لتصير الحركة أسرع', 'so that the movement gets faster')
    ], B('فيبقى الزر بلون المرور وكأنه ما زال مضغوطاً.', 'And the button keeps the colour as if it were still pressed.')),
    Q(B('بطاقة عليها `container-type: inline-size` والشرط `@container` يغيّر أعمدة البطاقة نفسها. ماذا يحدث؟', 'A card has `container-type: inline-size`, and the `@container` changes the columns of that card. What happens?'), [
      B('لا شيء، فالعنصر لا يسأل نفسه', 'nothing, it does not ask about itself'),
      B('تعمل، وهي أقصر طريقة لكتابتها', 'it works, and is the shortest way'),
      B('تتغير مرة واحدة فقط عند التحميل', 'it changes once, when the page loads'),
      B('يظهر خطأ في الكونسول', 'an error shows in the console')
    ], B('ضع `container-type` على غلاف حول البطاقة.', 'Put the `container-type` on a wrapper around the card.')),
    Q(B('حوّلت الجدول إلى بطاقات بـ`display: block`. من خسر شيئاً؟', 'You turned a table into cards with `display: block`. Who lost something?'), [
      B('من يستخدم قارئ الشاشة', 'those with a screen reader'),
      B('من عنده شاشة كثيفة', 'those with a dense screen'),
      B('من يستخدم الفأرة', 'those who use a mouse'),
      B('لا أحد، فالشكل فقط تغيّر', 'nobody, as only the look changed')
    ], B('لم يعد يسمع صفوفاً وأعمدة، بل كلاماً متتابعاً.', 'They no longer hear rows and columns, but words in a row.')),
    Q(B('أي تجربة تكشف أكثر العيوب في أقل وقت؟', 'Which trial shows the most faults in the least time?'), [
      B('اسم طويل جداً، ثم لا بيانات أصلاً', 'a very long name, and then no data at all'),
      B('تغيير لون الخلفية مرتين وتصويرها', 'another background colour, twice'),
      B('فتح الصفحة في الصباح ثم في المساء', 'the page in the morning and the evening'),
      B('قراءة ملف CSS من أوله', 'reading the CSS from the start')
    ], B('الطرفان يكسران ما بُني للحالة الجميلة في الوسط.', 'The two ends break what was built for the nice middle.')),
    Q(B('جدول في صندوق يتمرر، وعند الطباعة ظهرت ثلاثة أعمدة من ثمانية. ما السطر داخل `@media print`؟', 'A table is in a box that scrolls, and on paper three of its eight columns show. Which line goes into `@media print`?'), [
      '`overflow: visible`',
      '`overflow: scroll`',
      '`display: none`',
      '`position: fixed`'
    ], B('الورقة لا تتمرر، فافتح الصندوق ليظهر كله.', 'Paper does not scroll, so open the box and let it all show.')),
    O(B('رتّب من الأبعد عن العين إلى الأقرب:', 'Put them in order from the farthest to the nearest to the eye.'), [
      B('عنصر عادي بلا `position`', 'a plain element without a `position`'),
      B('عنصر `relative` بلا رقم', 'a `relative` element without a number'),
      B('عنصر برقم `z-index: 5`', 'an element with `z-index: 5`'),
      B('عنصر برقم `z-index: 10`', 'an element with `z-index: 10`'),
      B('‏`<dialog>` مفتوحة فوق الصفحة', 'a `<dialog>` that is open on the page')
    ], B('كلهم في مجموعة واحدة، والنافذة في طبقة وحدها فوق الجميع.', 'All are in one group, and the window has a layer of its own above them.')),
    O(B('رتّب بناء لوحة من رسم:', 'Put the building of a board from a drawing in order.'), [
      B('أسمّي الأجزاء بـ`grid-area`', 'I name the parts with `grid-area`'),
      B('أرسم الهاتف بعمود واحد', 'I draw the phone in one column'),
      B('أرتّب داخل كل جزء', 'I arrange what is in each part'),
      B('أوسّع النافذة وأضع الشرط', 'I make it wider and add the condition'),
      B('أجرّب اسماً طويلاً والعربية', 'I try a long name, and Arabic')
    ], B('من الكبير إلى الصغير، ومن الضيق إلى الواسع، ثم الكسر.', 'From large to small, from narrow to wide, and then you try to break it.'))
  ]
};
