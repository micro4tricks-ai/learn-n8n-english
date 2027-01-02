// JavaScript week 11, day 5 — from a drawing to a page: boxes on paper, a part that looks at its own place (@container), a table on a phone, trying to break the page, and the page on paper.
// Checked 2027-01-02 in Edge; the widths and what runs out are measured on the page. The rules for print are tried by switching their condition on.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من الرسم إلى صفحة لا تنكسر', 'From a drawing to a page that does not break'),
  goal: B('تحوّل رسماً بالقلم إلى صناديق ثم إلى صفحة، وتبني قطعة تختار شكلها بحسب مكانها، وتضع جدولاً واسعاً على هاتف، وتجرّب الصفحة بأسوأ البيانات، وتطبعها نظيفة.',
        'You turn a drawing in pencil into boxes and then into a page, build a part that chooses its shape by its place, put a wide table on a phone, try the page with the worst data, and print it clean.'),
  learn: [
    L(B('من ورقة إلى صناديق', 'From paper to boxes'),
      B('هدى أرسلت صورة لرسم بالقلم: «نريد لوحة لطلبات اليوم». قبل أن تكتب سطراً، خمس دقائق على ورقة:\n\n**1. ماذا في الصفحة، بترتيب الأهمية؟** اكتب قائمة كلام، لا أشكالاً: ما ينتظر الآن، أرقام اليوم، كل الطلبات، تنبيهات المخزون. **هذا هو ترتيب الهاتف**، وترتيب HTML.\n\n**2. ارسم صناديق للهاتف ثم للحاسوب:**\n\n```text\nphone              computer\n+---------+        +------+------------------+\n| top     |        | top                     |\n| numbers |        +------+------------------+\n| orders  |        | menu | 12 | 8 | 540 | 3 |\n| stock   |        |      +-------------+-----+\n| menu    |        |      | orders      |stock|\n+---------+        +------+-------------+-----+\n```\n\n**3. عند كل صندوق سؤالان:** من يقرر العرض: الكلام (فلِكس) أم خطوط ترسمها (شبكة)؟ ومن يتمدد حين يزيد المكان؟\n\n| الصندوق | الجواب |\n|---|---|\n| الصفحة | شبكة بأسماء |\n| الأرقام الأربعة | شبكة `auto-fit` |\n| رأس الصفحة | فلِكس، والاسم في جهة |\n| الطلبات | `minmax(0, 1fr)`: تتمدد وتتمرر |\n| المخزون | ‏`16rem` ثابتة |\n\n**4. اكتب HTML كاملاً** وجرّبه بلا تنسيق. ثم الهاتف. ثم الشرط.\n\n**لا تبدأ من اللون.** لوحة جميلة ترتيبها خطأ تُعاد من أولها. والورقة تُرمى بلا ندم.',
        'Huda sent a photo of a drawing in pencil: “we want a board with today\'s orders”. Before you write a line, take five minutes on paper:\n\n**1. What is on the page, the most important first?** Write a list of words and no shapes: what is waiting now, the numbers of the day, all orders, warnings about the stock. **That is the order of the phone**, and of the HTML.\n\n**2. Draw boxes for the phone and then for the computer:**\n\n```text\nphone              computer\n+---------+        +------+------------------+\n| top     |        | top                     |\n| numbers |        +------+------------------+\n| orders  |        | menu | 12 | 8 | 540 | 3 |\n| stock   |        |      +-------------+-----+\n| menu    |        |      | orders      |stock|\n+---------+        +------+-------------+-----+\n```\n\n**3. Two questions for each box:** who decides on the width, the words (flexbox) or lines that you draw (grid)? And who stretches when there is more room?\n\n| The box | The answer |\n|---|---|\n| The page | a grid with names |\n| The four numbers | a grid with `auto-fit` |\n| The top | flexbox, with the name on one side |\n| The orders | `minmax(0, 1fr)`: they stretch, and scroll |\n| The stock | a fixed `16rem` |\n\n**4. Write all of the HTML** and try it without any style. Then the phone. Then the condition.\n\n**Do not begin with the colour.** A beautiful board in the wrong order is made again from the start. And paper is thrown away without regret.'),
      `<style>
  * { box-sizing: border-box; }
  .board { display: grid; gap: 8px; grid-template-areas: "top" "numbers" "orders" "stock" "menu"; }
  .wide { grid-template-columns: 90px minmax(0, 1fr) 120px; grid-template-areas: "top top top" "menu numbers numbers" "menu orders stock"; }
  .board > * { background: #f3e9dc; padding: 6px; }
  .top { grid-area: top; } .numbers { grid-area: numbers; display: grid; gap: 4px; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); }
  .orders { grid-area: orders; } .stock { grid-area: stock; } .menu { grid-area: menu; }
</style>
<div class="board" style="width: 200px">
  <div class="top">top</div><div class="numbers"><b>12</b><b>8</b><b>540</b><b>3</b></div>
  <div class="orders">orders</div><div class="stock">stock</div><div class="menu">menu</div>
</div>

<script>
  const board = document.querySelector(".board");
  function show(label) {
    const home = board.getBoundingClientRect();
    console.log(label);
    for (const el of board.children) { const r = el.getBoundingClientRect(); console.log("  ", el.className.padEnd(8), "from", String(r.left - home.left).padStart(3), "| wide", r.width); }
  }
  show("phone:");
  board.classList.add("wide"); board.style.width = "520px";
  show("computer:");
</script>`,
      B('بدأ زميلك من رسم الحاسوب، والقائمة فيه أولاً لأنها على الجانب. فصارت أولاً في الكود، وعلى الهاتف تمر على عشرة روابط قبل أن ترى طلباً واحداً.', 'A colleague started from the drawing of the computer, where the menu comes first as it is at the side. So it came first in the code too, and on a phone you pass ten links before you see one order.'), { run: 'html' }),
    L(B('قطعة تسأل عن مكانها هي', 'A part that asks about its own place'),
      B('بطاقة المنتج: على عرض كبير صورة وبجانبها كلام، وعلى عرض ضيق تحت بعضها. كتبت لها `@media`. ثم وضعتها هدى في **عمود جانبي ضيق** على حاسوب: الشاشة واسعة، فالشرط صحيح، والبطاقة مكسورة.\n\nالسؤال الصحيح ليس «كم الشاشة؟» بل «**كم مكاني أنا؟**». هذا `@container`:\n\n```css\n.place { container-type: inline-size; }\n\n.card { display: grid; gap: 8px; }\n\n@container (width >= 24rem) {\n  .card { grid-template-columns: 120px minmax(0, 1fr); }\n}\n```\n\n1. **الأب** يعلن أنه مكان يُقاس: ‏`container-type: inline-size`.\n2. ‏`@container` تسأل **أقرب** أب أعلن ذلك.\n\nفتضع البطاقة في الصفحة الرئيسية، وفي العمود الجانبي، وفي رسالة، وتختار كل واحدة شكلها. هكذا تصير **قطعة** (component) تعمل في أي مكان.\n\n**قاعدتان:**\n\n- **العنصر لا يسأل عن نفسه.** لا تكتب `container-type` على `.card` ثم تغيّر أعمدة `.card` من الشرط؛ لا شيء يحدث. غلّفها.\n- **المكان لا يأخذ عرضه من كلامه بعد ذلك.** داخل صف فلِكس قد يصير عرضه صفراً. أعطه `flex: 1` أو عرضاً.\n\n| متى؟ | |\n|---|---|\n| تخطيط الصفحة كلها | `@media` |\n| قطعة تُستخدم في أماكن | `@container` |\n\nتعمل في كل المتصفحات الكبيرة منذ شتاء 2023.',
        'The card of a product: with much room it has a picture with words next to it, and with little room they stand below each other. You wrote a `@media` for it. Then Huda put it in a **narrow column at the side** on a computer: the screen is wide, so the condition is true, and the card is broken.\n\nThe right question is not “how wide is the screen?” but “**how wide is my place?**”. That is `@container`:\n\n```css\n.place { container-type: inline-size; }\n\n.card { display: grid; gap: 8px; }\n\n@container (width >= 24rem) {\n  .card { grid-template-columns: 120px minmax(0, 1fr); }\n}\n```\n\n1. **The parent** says that it is a place to be measured: `container-type: inline-size`.\n2. `@container` asks the **nearest** parent that said so.\n\nNow put the card on the first page, in the side column and in a message, and each one chooses its own shape. So it becomes a **component**, a part that works anywhere.\n\n**Two rules:**\n\n- **An element does not ask about itself.** Do not write `container-type` on the `.card` and then change the columns of the `.card` in the condition; nothing happens. Wrap it.\n- **A place no longer takes its width from its words.** In a flex row its width may become zero. Give it a `flex: 1` or a width.\n\n| When? | |\n|---|---|\n| the layout of the whole page | `@media` |\n| a part that is used in several places | `@container` |\n\nIt works in all large browsers since the winter of 2023.'),
      `<style>
  * { box-sizing: border-box; }
  .place { container-type: inline-size; margin-bottom: 10px; }
  .card { display: grid; gap: 8px; background: #f3e9dc; padding: 8px; }
  .pic { height: 40px; background: #704214; }
  @container (width >= 300px) { .card { grid-template-columns: 100px minmax(0, 1fr); } }
  .self { container-type: inline-size; }
</style>
<div class="place" style="width: 200px"><div class="card"><div class="pic"></div><div>Decaf, 28 SAR</div></div></div>
<div class="place" style="width: 420px"><div class="card"><div class="pic"></div><div>Decaf, 28 SAR</div></div></div>
<div style="width: 420px"><div class="card self"><div class="pic"></div><div>Decaf, 28 SAR</div></div></div>

<script>
  for (const card of document.querySelectorAll(".card")) {
    const [pic, words] = [...card.children].map(el => el.getBoundingClientRect());
    console.log("place", card.parentElement.offsetWidth, card.matches(".self") ? "(asks about itself)" : "", "->", words.top < pic.bottom ? "next to each other" : "below each other");
  }
</script>`,
      B('نسيت `container-type` على الأب. ‏`@container` لا تجد من تسأله، فلا تعمل ولا تشتكي. إن لم يتغير شيء فانظر إلى الأب قبل الشرط.', 'You forgot the `container-type` on the parent. `@container` finds nobody to ask, so it does not work and does not complain. When nothing changes, look at the parent before you look at the condition.'), { run: 'html' }),
    L(B('جدول واسع على هاتف ضيق', 'A wide table on a narrow phone'),
      B('ثلاثة حلول، وكل واحد لنوع من الأسئلة:\n\n| السؤال | الحل |\n|---|---|\n| «قارن الأرقام في الأعمدة» | **يتمرر** في صندوقه |\n| «أرني طلباً واحداً» | **بطاقة** لكل صف |\n| «أحتاج إلى ثلاثة أعمدة من ثمانية» | اعرضها، والباقي في صفحة الطلب |\n\n**التمرير** تعلمته: سطر واحد. ثبّت العمود الأول حتى يعرف القارئ أي صف هذا:\n\n```css\n.scroll { overflow-x: auto; }\n.scroll th[scope="row"] { position: sticky; inset-inline-start: 0; background: var(--page); }\n```\n\n**البطاقات:** الصف يصير كتلة، وكل خلية تكتب عنوان عمودها من خاصية في HTML:\n\n```html\n<td data-label="Total">90 SAR</td>\n```\n\n```css\n@media (width < 40rem) {\n  thead { display: none; }\n  tr, td, tbody, table { display: block; }\n  td { display: flex; justify-content: space-between; }\n  td::before { content: attr(data-label); font-weight: 700; }\n}\n```\n\n‏`attr()` تقرأ الخاصية، و`::before` تكتبها قبل الخلية.\n\n**والثمن حقيقي:** ‏`display: block` على جدول **تنزع معناه**. قارئ الشاشة لم يعد يرى صفوفاً ولا أعمدة، بل كلاماً متتابعاً. لذلك ابدأ بالتمرير، واترك البطاقات لقائمة يُقرأ كل صف فيها وحده. وإن كانت كذلك دائماً فلعلها قائمة `<ul>` من الأصل.\n\n**وفي الحالتين:** الأرقام إلى اليمين، و`white-space: nowrap` على المبلغ والتاريخ، حتى لا ينكسر `90 SAR` إلى سطرين.',
        'Three answers, and each is for one kind of question:\n\n| The question | The answer |\n|---|---|\n| “Compare the numbers in the columns” | it **scrolls** in its box |\n| “Show me one order” | a **card** for each row |\n| “I need three of the eight columns” | show those, the rest on the page of the order |\n\n**Scrolling** you know: one line. Let the first column stay, so that a reader knows which row it is:\n\n```css\n.scroll { overflow-x: auto; }\n.scroll th[scope="row"] { position: sticky; inset-inline-start: 0; background: var(--page); }\n```\n\n**Cards:** the row becomes a block, and each cell writes the heading of its column from an attribute in the HTML:\n\n```html\n<td data-label="Total">90 SAR</td>\n```\n\n```css\n@media (width < 40rem) {\n  thead { display: none; }\n  tr, td, tbody, table { display: block; }\n  td { display: flex; justify-content: space-between; }\n  td::before { content: attr(data-label); font-weight: 700; }\n}\n```\n\n`attr()` reads the attribute, and `::before` writes it in front of the cell.\n\n**And the price is real:** a `display: block` on a table **takes its meaning away**. A screen reader no longer sees rows and columns, but words that follow each other. So start with scrolling, and keep the cards for a list in which each row is read alone. And if that is always so, it may have been a `<ul>` from the start.\n\n**In both cases:** numbers go to the right, with a `white-space: nowrap` on amounts and dates, so that `90 SAR` does not break into two lines.'),
      `<style>
  * { box-sizing: border-box; }
  .phone { width: 260px; margin-bottom: 12px; border: 1px solid gray; }
  table { border-collapse: collapse; } td, th { padding: 6px 12px; white-space: nowrap; text-align: start; }
  .scroll { overflow-x: auto; }
  .scroll tbody th { position: sticky; left: 0; background: #f3e9dc; }
  .cards table, .cards tbody, .cards tr, .cards td, .cards th { display: block; }
  .cards td { display: flex; justify-content: space-between; }
  .cards td::before { content: attr(data-label); font-weight: 700; }
</style>
<div class="phone scroll"><table><tbody><tr><th scope="row">1041</th><td data-label="Customer">Reem</td><td data-label="Branch">Airport</td><td data-label="Total">90 SAR</td></tr></tbody></table></div>
<div class="phone cards"><table><tbody><tr><th scope="row">1041</th><td data-label="Customer">Reem</td><td data-label="Branch">Airport</td><td data-label="Total">90 SAR</td></tr></tbody></table></div>

<script>
  const scroll = document.querySelector(".scroll"), head = scroll.querySelector("th"), total = scroll.querySelector("td:last-child");
  const at = el => Math.round(el.getBoundingClientRect().left - scroll.getBoundingClientRect().left);
  console.log("before: the order number is at", at(head), "| the total is seen:", at(total) + total.offsetWidth <= 260);
  scroll.scrollLeft = 1000;
  console.log("after:  the order number is at", at(head), "| the total is seen:", at(total) + total.offsetWidth <= 261);
  const cell = document.querySelector(".cards td:last-child");
  console.log("the card writes:", getComputedStyle(cell, "::before").content, "| in the HTML the cell has:", cell.textContent);
</script>`,
      B('صار الجدول بطاقات جميلة، ونسيت `data-label` على العمود الجديد «الخصم». البطاقة تعرض `90` ثم `10` بلا كلمة، والموظف حصّل الخصم.', 'The table became fine cards, and you forgot the `data-label` of the new column “discount”. The card shows `90` and then `10` without a word, and somebody at the counter took the discount as the price.'), { run: 'html' }),
    L(B('حاول أن تكسرها', 'Try to break it'),
      B('الصفحة عندك جميلة لأن بياناتك جميلة: اسم قصير، وثلاثة طلبات، وصورة حاضرة. البيانات الحقيقية ليست كذلك. قبل النشر ضع فيها أسوأ ما عندك:\n\n| جرّب | ما الذي ينكسر عادة؟ |\n|---|---|\n| اسم من 60 حرفاً بلا مسافة | يخرج من البطاقة |\n| **صفر** طلبات | فراغ أبيض، فيظن الناس أنها معطلة |\n| طلب واحد، ثم 500 | بطاقة عملاقة، ثم صفحة بلا نهاية |\n| `1,284,500.75` بدلاً من `90` | ينكسر الرقم أو يغطي جاره |\n| صورة لم تصل | بطاقة بلا ارتفاع، و`alt` يظهر مكانها |\n| العربية والإنجليزية | جهة ثابتة، وسطر أطول |\n| خط 200% | ارتفاع ثابت يقص الكلام |\n\n**الحالة الفارغة** تستحق جملة وفعلاً: «لا طلبات بعد اليوم. أول طلب يظهر هنا وحده.» لا جدولاً بعناوين فقط.\n\n**واكتب الفحص مرة.** هذه الدالة تعيد كل ما خرج من مكانه. شغّلها بعد كل تجربة:\n\n```js\nconst runsOut = place => [...place.querySelectorAll("*")]\n  .filter(el => el.getBoundingClientRect().right > place.getBoundingClientRect().right + 1);\n```\n\nوفي أسبوع لاحق تشغّلها الآلة على كل صفحة قبل كل نشر.',
        'Your page is beautiful because your data is beautiful: a short name, three orders, a picture that is there. Real data is not like that. Before you publish, put in the worst you have:\n\n| Try | What mostly breaks? |\n|---|---|\n| A name of 60 letters with no space | it runs out of the card |\n| **No** orders at all | a white space, and people think it does not work |\n| One order, and then 500 | a giant card, and then a page without an end |\n| `1,284,500.75` in place of `90` | the number breaks, or covers its neighbour |\n| A picture that did not come | a card without a height, and the `alt` in its place |\n| Arabic and English | a side that is fixed, a line that is longer |\n| Letters at 200% | a fixed height cuts the words |\n\n**The empty state** deserves a sentence and something to do: “No orders yet today. The first one will show here by itself.” Not a table with only its headings.\n\n**And write the check once.** This function gives back all that ran out of its place. Run it after each trial:\n\n```js\nconst runsOut = place => [...place.querySelectorAll("*")]\n  .filter(el => el.getBoundingClientRect().right > place.getBoundingClientRect().right + 1);\n```\n\nIn a later week a machine runs it on each page, each time before you publish.'),
      `<style>
  * { box-sizing: border-box; }
  .card { width: 160px; padding: 8px; border: 1px solid gray; display: flex; gap: 8px; }
  .name { flex: 1; }
  .price { flex: none; white-space: nowrap; }
  .card.fixed .name { min-width: 0; overflow-wrap: anywhere; }
</style>
<div class="card"><div class="name"></div><div class="price"></div></div>

<script>
  const card = document.querySelector(".card"), name = card.querySelector(".name"), price = card.querySelector(".price");
  const runsOut = place => [...place.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > place.getBoundingClientRect().right + 1);
  const trials = {
    "a normal day": ["House blend", "25"],
    "a long name": ["Yirgacheffe with flowers and lemon from a small farm", "30"],
    "no space in it": ["https://mokha.example/coffee/yirgacheffe", "30"],
    "a large number": ["House blend", "1,284,500.75 SAR"],
    "no name": ["", "25"],
  };
  for (const look of ["card", "card fixed"]) {
    card.className = look;
    console.log(look + ":");
    for (const [trial, [n, p]] of Object.entries(trials)) {
      name.textContent = n; price.textContent = p;
      console.log("  ", trial.padEnd(15), runsOut(card).map(el => el.className).join(", ") || "ok");
    }
  }
</script>`,
      B('الاختبار الذي لا يفكر فيه أحد: **أول يوم**. الموقع جديد ولا طلبات ولا عملاء ولا صور. كل شاشة فيه حالة فارغة، وهي أول ما يراه صاحب المتجر بعد أن دفع لك.', 'The trial that nobody thinks of is **the first day**. The site is new, with no orders, no customers and no pictures. Each of its screens is an empty state, and that is the first thing the owner sees after paying you.'), { run: 'html' }),
    L(B('الصفحة على الورق', 'The page on paper'),
      B('سامي يطبع طلبات اليوم كل صباح. خرجت ست ورقات: القائمة، وخلفية بنية أكلت الحبر، وطلب نصفه في ورقة ونصفه في أخرى. عشرة أسطر تصلح ذلك:\n\n```css\n@media print {\n  nav, form, button, .no-print { display: none; }\n  body { background: white; color: black; font-size: 11pt; }\n  tr, .card { break-inside: avoid; }\n  h2 { break-after: avoid; }\n  thead { display: table-header-group; }\n  .scroll { overflow: visible; }\n  main a[href^="http"]::after { content: " (" attr(href) ")"; }\n}\n@page { margin: 15mm; }\n```\n\n- **‏`break-inside: avoid`**: لا تقسم الصف بين ورقتين.\n- **‏`thead`** يتكرر في أعلى كل ورقة وحده، ما دام جدولاً حقيقياً.\n- **الصندوق الذي يتمرر** يُطبع منه ما كان ظاهراً فقط. افتحه.\n- **الرابط** لا يُضغط على الورق، فاكتب عنوانه.\n- **الخلفيات** لا يطبعها المتصفح غالباً. فلا تجعل اللون وحده يقول «متأخر».\n\n**وهو طريق إلى PDF:** من نافذة الطباعة يحفظ أي شخص ملفاً، والآلة تفعل ذلك أيضاً. فاتورة بـHTML وCSS تُطبع ولا تحتاج إلى برنامج آخر.\n\n**كيف ترى النتيجة بلا ورق؟** ‏Ctrl+P. أو في أدوات المتصفح: ‏`Rendering` ثم `Emulate CSS media type: print`.',
        'Sami prints the day\'s orders each morning. Six sheets came out: the menu, a brown background that ate the ink, and an order with one half on one sheet and the other half on the next. Ten lines repair it:\n\n```css\n@media print {\n  nav, form, button, .no-print { display: none; }\n  body { background: white; color: black; font-size: 11pt; }\n  tr, .card { break-inside: avoid; }\n  h2 { break-after: avoid; }\n  thead { display: table-header-group; }\n  .scroll { overflow: visible; }\n  main a[href^="http"]::after { content: " (" attr(href) ")"; }\n}\n@page { margin: 15mm; }\n```\n\n- **`break-inside: avoid`**: do not divide a row between two sheets.\n- **The `thead`** is repeated at the top of each sheet by itself, as long as it is a real table.\n- **A box that scrolls** is printed only as far as it was seen. Open it.\n- **A link** cannot be pressed on paper, so write its address.\n- **Backgrounds** are mostly not printed by the browser. So do not let a colour alone say “late”.\n\n**And it is a way to a PDF:** from the window of the printer anybody can save a file, and a machine can do it too. A bill in HTML and CSS can be printed, and needs no other program.\n\n**How do you see it without paper?** Ctrl+P. Or in the browser\'s tools: `Rendering`, and then `Emulate CSS media type: print`.'),
      `<style>
  nav { background: #f3e9dc; padding: 6px; }
  .late { background: #f6d5d0; }
  @media print {
    nav, button { display: none; }
    .late::after { content: " (LATE)"; }
    a[href^="http"]::after { content: " (" attr(href) ")"; }
  }
</style>
<nav>menu</nav>
<p class="late">Order 1041</p>
<p><a href="https://mokha.example/o/1041">Open the order</a></p>
<button>Print</button>

<script>
  const rule = [...document.styleSheets].flatMap(s => [...s.cssRules]).find(r => r.media);
  const see = () => [...document.querySelectorAll("nav, p, button")].filter(el => el.offsetHeight)
    .map(el => (el.textContent.trim() + [el, ...el.children].map(x => getComputedStyle(x, "::after").content).filter(c => c !== "none").join("")).replaceAll('"', "")).join(" | ");
  console.log("screen:", see());
  rule.media.mediaText = "all";             // let the rules for paper work here too
  console.log("paper: ", see());
  rule.media.mediaText = "print";
</script>`,
      B('طُبعت قائمة التوصيل، وعلى الشاشة كانت الطلبات المستعجلة باللون الأحمر. الطابعة بالأبيض والأسود وبلا خلفيات. كل الطلبات صارت متشابهة، والمستعجل خرج آخراً.', 'The list for the courier was printed, and on the screen the urgent orders were red. The printer is black and white and prints no backgrounds. All orders looked the same, and the urgent one went out last.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول غيّر الرسم ليكون `stock` تحت `orders` وبعرض العمودين.', 'In the first example change the drawing so that `stock` is below `orders` and as wide as both columns.', '`"menu orders orders" "menu stock stock"`.', '`"menu orders orders" "menu stock stock"`.'),
    P('في مثال القطعة غيّر عرض المكان الأول إلى 300. ثم إلى 299.', 'In the example of the part change the width of the first place to 300. Then to 299.', 'عند 300 يتجاوران، وعند 299 لا.', 'At 300 they stand next to each other, at 299 they do not.'),
    P('في مثال الجدول احذف `data-label="Total"` من البطاقة. ماذا يرى الموظف؟', 'In the example of the table take `data-label="Total"` out of the card. What does the staff see?', '‏`90 SAR` وحدها، بلا كلمة تشرحها.', '`90 SAR` alone, with no word about it.'),
    P('في مثال الكسر أضف تجربة: اسم بالعربية مع رقم، وسعر `0`.', 'In the example of breaking add a trial: a name in Arabic with a number, and the price `0`.', 'ابحث أولاً: هل الصفر يظهر أصلاً؟', 'First look: does the zero show at all?'),
    P('أصلح `card` في المثال نفسه للرقم الكبير. من يجب أن يعطي المكان؟', 'In the same example repair the `card` for the large number. Who has to give way?', 'السعر لا يُقطع، فاسمح للصف بالنزول: `flex-wrap: wrap`.', 'A price is not cut, so let the row go down: `flex-wrap: wrap`.'),
    P('اضغط Ctrl+P على صفحة المتجر. كم ورقة؟ وما الذي لا يلزم على الورق؟', 'Press Ctrl+P on the page of the shop. How many sheets? And what is not needed on paper?', 'القائمة والنموذج على الأقل.', 'At least the menu and the form.')
  ],
  drills: [
    G('css', B('البطاقة: الصورة 90 بجانب الكلام حين يكون **مكان البطاقة** 320 أو أكثر، وإلا فتحت بعضها. الصفحة نفسها فيها المكانان.', 'The card: the picture is 90 wide and next to the words when the **place of the card** is 320 or more, and else they stand below each other. Both places are on the same page.'),
      `* { box-sizing: border-box; }
.side { width: 180px; }
.main { width: 400px; }
.card { display: grid; gap: 8px; margin-bottom: 12px; background: #f3e9dc; }
.pic { height: 40px; background: #704214; }`,
      `const look = sel => { const p = box(need(sel + ' .pic')), t = box(need(sel + ' .text')); return [Math.round(p.width), t.top < p.bottom ? 'next to' : 'below'] }
expect(look('.side'), [180, 'below'], 'the card in the narrow place')
expect(look('.main'), [90, 'next to'], 'the card in the wide place')
need('.main').style.width = '319px'; await wait(60)
expect(look('.main'), [319, 'below'], 'the same card, when its place is 319')`,
      [B('‏`.place { container-type: inline-size; }`.', '`.place { container-type: inline-size; }`.'), B('‏`@container (width >= 320px) { .card { grid-template-columns: 90px minmax(0, 1fr); } }`.', '`@container (width >= 320px) { .card { grid-template-columns: 90px minmax(0, 1fr); } }`.')],
      `* { box-sizing: border-box; }
.side { width: 180px; }
.main { width: 400px; }
.place { container-type: inline-size; }
.card { display: grid; gap: 8px; margin-bottom: 12px; background: #f3e9dc; }
.pic { height: 40px; background: #704214; }

@container (width >= 320px) {
  .card { grid-template-columns: 90px minmax(0, 1fr); }
}`, { html: `<div class="side place"><div class="card"><div class="pic"></div><div class="text">Decaf</div></div></div>
<div class="main place"><div class="card"><div class="pic"></div><div class="text">Decaf</div></div></div>`, h: 190, w: 440 }),
    G('css', B('من `48rem` تصير الصفحة عمودين: الكلام يأخذ ضعف الصورة، والصورة في **البداية**. وعلى الهاتف الكلام أولاً، كما في الكود. لا تستخدم `order`.', 'From `48rem` the page has two columns: the words take twice as much as the picture, and the picture is at the **start**. On a phone the words come first, as in the code. Do not use `order`.'),
      `* { box-sizing: border-box; }
.hero { display: grid; gap: 12px; width: 612px; }
.hero > * { background: #f3e9dc; min-height: 40px; }`,
      `const media = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r.media).map(r => [r, r.media.mediaText])
const screen = w => { for (const [r, q] of media) { const [, n, unit] = q.match(/([\\d.]+)(px|r?em)/) ?? [0, 0, 'px'], px = unit === 'px' ? +n : n * 16, strict = /[<>]/.test(q) && !q.includes('='); r.media.mediaText = (/min-width|>/.test(q) ? (strict ? w > px : w >= px) : (strict ? w < px : w <= px)) ? 'all' : 'not all' } }
const at = () => { const w = box(need('.words')), p = box(need('.pic')); return { same: Math.abs(w.top - p.top) < 1, pic: Math.round(p.width), words: Math.round(w.width), first: w.top < p.top ? 'words' : p.left < w.left ? 'picture' : 'words' } }
assert(media.length, 'a condition is needed')
screen(400)
expect(at(), { same: false, pic: 612, words: 612, first: 'words' }, 'on a phone')
screen(768)
expect(at(), { same: true, pic: 200, words: 400, first: 'picture' }, 'at 48rem')
expect([css(need('.pic'), 'order'), css(need('.words'), 'order')], ['0', '0'], 'the order property')`,
      [B('سمِّ الجزأين بـ`grid-area`، وارسم صفاً واحداً في الشرط.', 'Name the two parts with `grid-area`, and draw one row in the condition.'), B('`grid-template: "pic words" / 1fr 2fr;`، وعلى الهاتف `"words" "pic"`.', '`grid-template: "pic words" / 1fr 2fr;`, and on a phone `"words" "pic"`.')],
      `* { box-sizing: border-box; }
.hero { display: grid; gap: 12px; width: 612px; grid-template-areas: "words" "pic"; }
.hero > * { background: #f3e9dc; min-height: 40px; }
.words { grid-area: words; }
.pic { grid-area: pic; }

@media (width >= 48rem) {
  .hero {
    grid-template-columns: 1fr 2fr;
    grid-template-areas: "pic words";
  }
}`, { html: `<section class="hero">
  <div class="words"><b>Fresh coffee</b></div>
  <div class="pic"></div>
</section>`, h: 150, w: 640 }),
    G('css', B('على شاشة أضيق من `40rem` يصير كل طلب بطاقة: تختفي العناوين، وكل خلية في سطر، وأمامها اسم عمودها من `data-label`، والقيمة في النهاية. وعلى الأوسع يبقى جدولاً.', 'On a screen narrower than `40rem` each order becomes a card: the headings go away, each cell has its own line, with the name of its column from `data-label` in front and the value at the end. On a wider one it stays a table.'),
      `* { box-sizing: border-box; }
table { width: 100%; border-collapse: collapse; }
td, th { padding: 4px 8px; text-align: start; }`,
      `const media = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r.media).map(r => [r, r.media.mediaText])
const screen = w => { for (const [r, q] of media) { const [, n, unit] = q.match(/([\\d.]+)(px|r?em)/) ?? [0, 0, 'px'], px = unit === 'px' ? +n : n * 16, strict = /[<>]/.test(q) && !q.includes('='); r.media.mediaText = (/min-width|>/.test(q) ? (strict ? w > px : w >= px) : (strict ? w < px : w <= px)) ? 'all' : 'not all' } }
const cells = () => $$('tbody td').slice(0, 3), rows = () => new Set(cells().map(c => Math.round(box(c).top))).size
assert(media.length, 'a condition is needed')
screen(1000)
expect([rows(), css(need('table'), 'display'), box(need('thead')).height > 0], [1, 'table', true], 'wide: one row, a real table, its headings')
screen(360)
expect(rows(), 3, 'narrow: lines for one order')
expect(box(need('thead')).height, 0, 'narrow: the height of the headings')
expect(cells().map(c => getComputedStyle(c, '::before').content.replaceAll('"', '')), ['Order', 'Customer', 'Total'], 'narrow: what stands in front of the cells')
const c = cells()[2], range = document.createRange(); range.selectNodeContents(c)
assert(box(c).right - range.getBoundingClientRect().right < 14, 'narrow: the value does not stand at the end of its line')`,
      [B('‏`table, tbody, tr { display: block; }` داخل الشرط، و`thead` تختفي.', '`table, tbody, tr { display: block; }` inside the condition, and the `thead` goes away.'), B('‏`td { display: flex; justify-content: space-between; }` و`td::before { content: attr(data-label); }`.', '`td { display: flex; justify-content: space-between; }` and `td::before { content: attr(data-label); }`.')],
      `* { box-sizing: border-box; }
table { width: 100%; border-collapse: collapse; }
td, th { padding: 4px 8px; text-align: start; }

@media (width < 40rem) {
  thead { display: none; }
  table, tbody, tr { display: block; }
  tr { margin-bottom: 12px; border: 1px solid gray; }
  td { display: flex; justify-content: space-between; }
  td::before { content: attr(data-label); font-weight: 700; }
}`, { html: `<table>
  <thead><tr><th>Order</th><th>Customer</th><th>Total</th></tr></thead>
  <tbody>
    <tr><td data-label="Order">1041</td><td data-label="Customer">Reem</td><td data-label="Total">90</td></tr>
    <tr><td data-label="Order">1042</td><td data-label="Customer">Fahad</td><td data-label="Total">25</td></tr>
  </tbody>
</table>`, h: 260, w: 360 }),
    G('css', B('على الورق: لا قائمة ولا زر، والصندوق الذي يتمرر يظهر كاملاً، والصف لا ينقسم بين ورقتين. وعلى الشاشة لا يتغير شيء.', 'On paper: no menu and no button, the box that scrolls shows whole, and a row is not divided between two sheets. On the screen nothing changes.'),
      `.scroll { height: 60px; overflow: auto; border: 1px solid gray; }`,
      `const media = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r.media && /print/.test(r.media.mediaText))
assert(media.length, 'there is no @media print')
const see = () => ({ menu: box(need('nav')).height > 0, button: box(need('button')).height > 0, whole: need('.scroll').scrollHeight <= need('.scroll').clientHeight + 1, row: css(need('tr'), 'break-inside') })
expect(see(), { menu: true, button: true, whole: false, row: 'auto' }, 'on the screen')
media.forEach(r => r.media.mediaText = 'all')
expect(see(), { menu: false, button: false, whole: true, row: 'avoid' }, 'on paper')`,
      [B('كل شيء داخل `@media print { … }`.', 'All of it goes into `@media print { … }`.'), B('للصندوق سطران: ‏`height: auto; overflow: visible;`.', 'The box needs two lines: `height: auto; overflow: visible;`.')],
      `.scroll { height: 60px; overflow: auto; border: 1px solid gray; }

@media print {
  nav, button { display: none; }
  .scroll { height: auto; overflow: visible; }
  tr { break-inside: avoid; }
}`, { html: `<nav>Prices, Order</nav>
<div class="scroll"><table><tbody><tr><td>1041</td></tr><tr><td>1042</td></tr><tr><td>1043</td></tr><tr><td>1044</td></tr></tbody></table></div>
<button>Print</button>`, h: 150 }),
    D(B('اكتب `culprits(boxes, edge)`. كل صندوق `{ name, right, parent }`، و`parent` اسم أبيه أو `null`. أعد أسماء ما تجاوز `edge` **وأبوه لم يتجاوزه**: هؤلاء هم السبب، والباقي يتبعهم.', 'Write `culprits(boxes, edge)`. Each box is `{ name, right, parent }`, with the name of its parent or `null`. Return the names of those that go beyond the `edge` **while their parent does not**: they are the cause, and the others only follow.'),
      `function culprits(boxes, edge) {
  return boxes.filter(b => b.right > edge).map(b => b.name);
}`,
      { test: `const page = [{ name: 'body', right: 360, parent: null }, { name: 'main', right: 360, parent: 'body' }, { name: 'table', right: 520, parent: 'main' }, { name: 'row', right: 520, parent: 'table' }, { name: 'cell', right: 520, parent: 'row' }, { name: 'logo', right: 380, parent: 'body' }]
expect(culprits(page, 360), ['table', 'logo'], 'a wide table and a logo')
expect(culprits(page, 600), [], 'a screen of 600')
expect(culprits([{ name: 'body', right: 400, parent: null }], 360), ['body'], 'the page itself')` },
      [B('اجمع أسماء كل من تجاوز في `Set` أولاً.', 'First put the names of all that went beyond into a `Set`.'), B('ثم أبقِ من ليس أبوه في المجموعة.', 'Then keep those whose parent is not in it.')],
      `function culprits(boxes, edge) {
  const out = boxes.filter(b => b.right > edge);
  const names = new Set(out.map(b => b.name));
  return out.filter(b => !names.has(b.parent)).map(b => b.name);
}`)
  ],
  code: [
    C(B('قطعة وجدول وورق', 'A part, a table and paper'), `/* a part that looks at its own place */
.place { container-type: inline-size; }
.card { display: grid; gap: 8px; }
@container (width >= 24rem) {
  .card { grid-template-columns: 120px minmax(0, 1fr); }
}

/* a wide table: it scrolls, and its first column stays */
.scroll { overflow-x: auto; }
.scroll th[scope="row"] { position: sticky; inset-inline-start: 0; background: var(--page); }
.amount, .date { white-space: nowrap; }

/* words that may be long */
.name { min-width: 0; overflow-wrap: anywhere; }

/* paper */
@media print {
  nav, form, button, .no-print { display: none; }
  body { background: white; color: black; }
  .scroll { overflow: visible; height: auto; }
  tr, .card { break-inside: avoid; }
}
@page { margin: 15mm; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('wireframe', 'رسم بالصناديق', 'a drawing of a page with boxes only', 'Draw the wireframe on paper first.'),
    W('component', 'قطعة تُستخدم في أماكن', 'a part of a page that works in many places', 'The card is a component.'),
    W('container', 'المكان الذي يُقاس', 'the parent that a part asks about its width', 'The container is only 200 wide.'),
    W('empty state', 'حالة بلا بيانات', 'what a screen shows when there is nothing yet', 'The empty state says what to do.'),
    W('stress test', 'تجربة بأسوأ البيانات', 'to try a page with the worst data you have', 'A long name is part of the stress test.'),
    W('print style', 'تنسيق الطباعة', 'the rules that work only on paper', 'The print style hides the menu.')
  ],
  read: [
    R('MDN: Container queries', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries', 'كل أنواع الأسئلة، ومعها وحدات تقيس من المكان.', 'All kinds of questions, and units that go by the place.'),
    R('MDN: Printing', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing', 'الطباعة من CSS، ومقاس الورقة، وتقسيم الصفحات.', 'Printing with CSS, the size of the sheet, and where pages break.')
  ],
  challenge: B('خذ فاتورة حقيقية عندك، وأعد رسمها بصناديق على ورقة. ثم اكتبها بـHTML وCSS، واحفظها ملف PDF من نافذة الطباعة. قارن: هل ينقسم صف بين ورقتين حين تضيف 40 سطراً؟',
        'Take a real bill, and draw it as boxes on paper. Then write it in HTML and CSS, and save it as a PDF from the window of the printer. Compare: is a row divided between two sheets when you add 40 lines?'),
  quiz: [
    T(B('اكتب السطر الذي تضعه على الأب حتى تعمل `@container (width >= 24rem)` في داخله.', 'Write the line that goes on the parent, so that `@container (width >= 24rem)` works inside it.'), ['container-type: inline-size', 'container-type: inline-size;', 'container-type:inline-size', 'container-type: size', 'container: inline-size'], B('الأب يعلن أنه مكان يُقاس، وبدونها لا أحد يجيب عن السؤال.', 'The parent says that it can be measured. Without it nobody answers the question.'), {}),
    T(B('أي خاصية تمنع انقسام صف الجدول بين ورقتين؟', 'Which property keeps a row of a table from being divided between two sheets?'), ['break-inside', 'break-inside: avoid', 'break-inside: avoid;'], B('قيمتها `avoid`: انقله كاملاً إلى الورقة التالية.', 'Its value is `avoid`: move it whole to the next sheet.'), {}),
    T(B('الخلية `<td data-label="Total">`. اكتب قيمة `content` التي تعرض كلمة Total أمامها.', 'The cell is `<td data-label="Total">`. Write the value of `content` that shows the word Total in front of it.'), ['attr(data-label)', 'attr(data-label);', 'content: attr(data-label)', 'content: attr(data-label);'], B('تقرأ الخاصية من العنصر نفسه، فقاعدة واحدة تكفي كل الأعمدة.', 'It reads the attribute of the element itself, so one rule is enough for all columns.'), {}),
    Q(B('بطاقة تُستخدم في الصفحة وفي عمود جانبي ضيق على الشاشة نفسها. ماذا تستخدم لشكليها؟', 'A card is used in the page and in a narrow side column, on the same screen. What do you use for its two shapes?'), [
      '`@container`',
      '`@media`',
      '`z-index`',
      '`@page`'
    ], B('الشاشة واحدة والمكانان مختلفان، فالسؤال عن المكان.', 'There is one screen and there are two places, so ask about the place.')),
    Q(B('من أين يأتي ترتيب الأجزاء في HTML؟', 'Where does the order of the parts in the HTML come from?'), [
      B('من الأهم إلى الأقل أهمية للزائر', 'from what matters most to the visitor'),
      B('من اليسار إلى اليمين في رسم الحاسوب', 'from left to right in the computer\'s drawing'),
      B('من الأكبر مساحة إلى الأصغر', 'from the largest box to the smallest'),
      B('أي ترتيب، فالشبكة تصلحه', 'any order, as the grid repairs it')
    ], B('هو ترتيب الهاتف، وترتيب Tab، وترتيب القراءة. والشبكة ترسم فوقه.', 'It is the order of the phone, of Tab and of reading. The grid draws on top of it.')),
    Q(B('متى يكون التمرير أفضل من البطاقات لجدول على هاتف؟', 'When is scrolling better than cards for a table on a phone?'), [
      B('حين تُقارن الأرقام بين الصفوف', 'when numbers are compared between rows'),
      B('حين يكون في الجدول عمودان فقط', 'when the table has only two columns'),
      B('حين تكون الصفحة بالعربية فقط', 'when the page is only in Arabic'),
      B('لا يكون أفضل أبداً', 'it is never the better one')
    ], B('البطاقة تفصل الأرقام عن بعضها، وتنزع عن الجدول معناه.', 'A card takes the numbers apart, and takes the meaning of the table away.')),
    Q(B('لوحة الطلبات فارغة صباح اليوم الأول. ماذا تعرض؟', 'The board of orders is empty on the first morning. What does it show?'), [
      B('جملة تقول إنها فارغة وما سيحدث', 'a line that says so, and what comes next'),
      B('عناوين الجدول وحدها بلا أي صفوف', 'only the headings of the table, with no rows'),
      B('طلبات تجريبية بأسماء غير حقيقية', 'made up orders with names that are not real'),
      B('رسالة خطأ باللون الأحمر', 'a red message of an error')
    ], B('الفراغ الصامت يشبه العطل. والبيانات المزيفة تُصدَّق.', 'Silence looks like a fault. And made up data is believed.')),
    Q(B('الطلبات المتأخرة صفوفها حمراء، ولا فرق بينها على الورق. لماذا؟', 'The rows of late orders are red, and on paper there is no difference. Why?'), [
      B('الخلفيات لا تُطبع غالباً', 'backgrounds are mostly not printed'),
      B('الجدول لا يُطبع إلا بالأسود', 'a table is only printed in black'),
      B('‏`@page` تحذف كل الألوان', '`@page` takes all colours away'),
      B('الورقة أصغر من الشاشة', 'the sheet is smaller than the screen')
    ], B('أضف كلمة «متأخر». تفيد الطابعة، ومن لا يميز الأحمر.', 'Add the word “late”. It helps the printer, and those who do not see red.')),
    O(B('رتّب الطريق من رسم هدى إلى صفحة منشورة:', 'Put the way from Huda\'s drawing to a page on the web in order.'), [
      B('قائمة بما في الصفحة، الأهم أولاً', 'a list of what is on the page, the main things first'),
      B('صناديق على ورقة للهاتف والحاسوب', 'boxes on paper for the phone and the computer'),
      B('‏HTML كامل بلا تنسيق', 'the whole HTML without a style'),
      B('شكل الهاتف ثم الشرط للأوسع', 'the look of the phone, and then the condition'),
      B('تجربة بأسوأ البيانات', 'a trial with the worst data')
    ], B('كل خطوة تكشف أخطاء إصلاحها أرخص من إصلاحها في الخطوة التي بعدها.', 'Each step shows mistakes that are cheaper than those of the next.'))
  ]
};
