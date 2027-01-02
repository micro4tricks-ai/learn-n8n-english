// JavaScript week 11, day 2 — the grid: columns and what an fr is, cards that choose their own number of columns, things that take more than one cell, a page drawn with names, lining up across cards, and when to take which.
// Checked 2027-01-02 in Edge; the widths, the numbers of columns and the places are measured on the page.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الشبكة: أعمدة ترسمها أنت', 'The grid: columns that you draw'),
  goal: B('ترسم صفوفاً وأعمدة تستوي معاً، وبطاقات تختار عددها بحسب المكان بسطر واحد، وصفحة كاملة بالأسماء تُقرأ كالرسم، وتعرف متى تكون الشبكة أفضل من فلِكس.',
        'You draw rows and columns that line up, cards that choose their number by the room with one line, and a whole page with names that reads like a drawing. And you know when the grid is better than flexbox.'),
  learn: [
    L(B('أعمدة وصفوف معاً', 'Columns and rows together'),
      B('فلِكس صف. فإذا نزلت البطاقات إلى سطر ثانٍ لم تستوِ أعمدته مع الأول. **الشبكة** (grid) ترسم الأعمدة أولاً، ثم يدخل الأبناء في الخانات واحداً بعد واحد:\n\n```css\n.page { display: grid; grid-template-columns: 200px 1fr 1fr; gap: 16px; }\n```\n\nثلاثة أعمدة: الأول 200، وما بقي نصفان. الابن الرابع ينزل إلى صف جديد وحده.\n\n**‏`1fr` حصة مما بقي** بعد الأعمدة الثابتة و**بعد المسافات**. وهنا فضله على النسبة المئوية:\n\n| | في أب عرضه 400 ومسافة 20 |\n|---|---|\n| `1fr 1fr` | ‏190 و190: المجموع 400 |\n| `50% 50%` | ‏200 و200 و20: المجموع **420**، فتخرج |\n\n**ما تكتبه أمام كل عمود:**\n\n| | |\n|---|---|\n| `200px` | ثابت |\n| `1fr` | حصة |\n| `auto` | على قدر أعرض كلام فيه |\n| `minmax(150px, 1fr)` | لا أقل من 150، ويكبر |\n| `repeat(4, 1fr)` | أربعة متشابهة |\n\n**وفخ فلِكس نفسه هنا:** العمود `1fr` لا يصغر عن أطول كلمة فيه. جدول واسع أو كود يدفع الصفحة كلها. والعلاج: ‏`minmax(0, 1fr)`.',
        'Flexbox is a row. When cards go down to a second line, its columns do not stand below the first ones. **The grid** draws the columns first, and then the children go into the cells, one after the other:\n\n```css\n.page { display: grid; grid-template-columns: 200px 1fr 1fr; gap: 16px; }\n```\n\nThree columns: the first is 200, and what is left is halved. The fourth child goes down to a new row by itself.\n\n**`1fr` is a share of what is left** after the fixed columns and **after the gaps**. That is where it is better than a percentage:\n\n| | In a parent of 400, with a gap of 20 |\n|---|---|\n| `1fr 1fr` | 190 and 190: together 400 |\n| `50% 50%` | 200 and 200 and 20: together **420**, so it runs out |\n\n**What you write for a column:**\n\n| | |\n|---|---|\n| `200px` | fixed |\n| `1fr` | a share |\n| `auto` | as wide as the widest words in it |\n| `minmax(150px, 1fr)` | no less than 150, and it grows |\n| `repeat(4, 1fr)` | four of the same |\n\n**And the trap of flexbox is here too:** a column of `1fr` does not get smaller than the longest word in it. A wide table or some code pushes the whole page. The cure: `minmax(0, 1fr)`.'),
      `<style>
  * { box-sizing: border-box; }
  .row { display: grid; gap: 20px; width: 400px; margin-bottom: 8px; }
  .row div { background: #f3e9dc; }
  .fr { grid-template-columns: 1fr 1fr; }
  .percent { grid-template-columns: 50% 50%; }
  .long { grid-template-columns: 1fr 1fr; }
  .cured { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  pre { margin: 0; overflow: auto; }
</style>
<div class="row fr"><div>a</div><div>b</div></div>
<div class="row percent"><div>a</div><div>b</div></div>
<div class="row long"><div>a</div><div><pre>node report.mjs --from 2027-01-01 --to 2027-01-31 --branch olaya</pre></div></div>
<div class="row cured"><div>a</div><div><pre>node report.mjs --from 2027-01-01 --to 2027-01-31 --branch olaya</pre></div></div>

<script>
  for (const row of document.querySelectorAll(".row")) {
    const home = row.getBoundingClientRect(), last = row.lastElementChild.getBoundingClientRect();
    const out = Math.round(last.right - home.right);
    console.log(row.className.padEnd(11), out > 0 ? "runs out of its parent" : "stays in its parent", row.matches(".percent") ? \`by \${out}\` : "");
  }
</script>`,
      B('وضعت `overflow: auto` على الكود ولم يظهر شريط التمرير، بل اتسعت الصفحة. الكود لم يجد سبباً ليتمرر: أبوه يكبر معه. العطل في العمود لا في الكود.', 'You put `overflow: auto` on the code, and no scroll bar came; the page got wider. The code had no reason to scroll, as its parent grows with it. The trouble is in the column, and not in the code.'), { run: 'html' }),
    L(B('بطاقات تختار عدد أعمدتها', 'Cards that choose their number of columns'),
      B('سطر واحد يعمل على الهاتف والحاسوب، بلا أي شرط:\n\n```css\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));\n  gap: 16px;\n}\n```\n\nاقرأه من الداخل:\n\n1. ‏`minmax(200px, 1fr)`: العمود 200 على الأقل، ويكبر.\n2. ‏`repeat(auto-fit, …)`: ضع منه **ما يتسع له المكان**.\n3. ‏`min(200px, 100%)`: إن كان الأب أضيق من 200 فخذ عرضه، ولا تخرج منه.\n\n**كم عموداً؟** احسبها: ‏(العرض + المسافة) ÷ (الأقل + المسافة)، بلا كسر. في 700: ‏716 ÷ 216 = 3.3، أي ثلاثة.\n\n**وماذا لو كان عندك بطاقتان والمكان لخمس؟**\n\n| | |\n|---|---|\n| `auto-fit` | الأعمدة الفارغة تُطوى، فتكبر البطاقتان لتملآ العرض |\n| `auto-fill` | الأعمدة الفارغة تبقى، فتظل كل بطاقة بحجمها |\n\nلصفحة منتجات فيها بحث اختر `auto-fill`: لا تنتفخ البطاقة حين تبقى نتيجة واحدة.\n\n**أم فلِكس مع `wrap`؟** هناك يتمدد السطر الأخير. وهنا يبقى كل شيء على الأعمدة نفسها.',
        'One line that works on a phone and on a computer, without any condition:\n\n```css\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));\n  gap: 16px;\n}\n```\n\nRead it from the inside:\n\n1. `minmax(200px, 1fr)`: a column is 200 at least, and it grows.\n2. `repeat(auto-fit, …)`: put in **as many as there is room for**.\n3. `min(200px, 100%)`: if the parent is narrower than 200, take its width and do not run out.\n\n**How many columns?** Work it out: (the width + the gap) ÷ (the least + the gap), without the rest. At 700 that is 716 ÷ 216 = 3.3, so three.\n\n**And if you have two cards and room for five?**\n\n| | |\n|---|---|\n| `auto-fit` | the empty columns fold up, and the two cards grow to fill the width |\n| `auto-fill` | the empty columns stay, and each card keeps its size |\n\nFor a page of products with a search take `auto-fill`: a card does not swell when only one result is left.\n\n**Or flexbox with `wrap`?** There the last line stretches. Here everything stays on the same columns.'),
      `<style>
  * { box-sizing: border-box; }
  .cards { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); }
  .fill { grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr)); }
  .cards div { background: #f3e9dc; padding: 8px; }
</style>
<div class="cards"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>
<br>
<div class="cards fill" id="two"><div>1</div><div>2</div></div>

<script>
  const list = document.querySelector(".cards"), two = document.querySelector("#two");
  const columns = () => getComputedStyle(list).gridTemplateColumns.split(" ").length;
  for (const width of [1100, 700, 420, 160]) { list.style.width = width + "px"; console.log(String(width).padStart(4), "wide, columns:", columns(), "| a card is", list.firstElementChild.offsetWidth); }
  list.style.width = two.style.width = "1100px";
  console.log("two cards, auto-fill:", two.firstElementChild.offsetWidth);
  two.classList.remove("fill");
  console.log("two cards, auto-fit: ", two.firstElementChild.offsetWidth);
  list.style.width = two.style.width = "100%";
</script>`,
      B('أكثر الناس يكتبون `minmax(300px, 1fr)` بلا `min()`. تعمل على كل شاشة جرّبوها، ثم يفتحها أحدهم بعرض 320 فتتحرك الصفحة إلى الجانب. الحشوة أخذت 32، ولم يبقَ 300.', 'Most people write `minmax(300px, 1fr)` without the `min()`. It works on each screen they tried, and then somebody opens it at 320, and the page moves sideways. The padding took 32, and there are no 300 left.'), { run: 'html' }),
    L(B('واحد يأخذ أكثر من خانة', 'One that takes more than one cell'),
      B('بطاقة العرض الأسبوعي بعرض عمودين:\n\n```css\n.offer { grid-column: span 2; }\n```\n\n**‏`span` تقول كم**، والمتصفح يختار المكان. وإن أردت مكاناً بعينه فعُدّ **الخطوط** لا الأعمدة. ثلاثة أعمدة بينها وحولها أربعة خطوط:\n\n```text\n1     2     3     4      from the start\n|  a  |  b  |  c  |\n-4    -3    -2    -1     from the end\n```\n\n| تكتب | يأخذ |\n|---|---|\n| `grid-column: 2 / 4` | من الخط 2 إلى الخط 4: الثاني والثالث |\n| `grid-column: 1 / -1` | **الصف كله**، مهما كان عدد الأعمدة |\n| `grid-row: span 2` | صفين |\n\n‏`1 / -1` هي الأكثر استخداماً: عنوان أو شريط فوق البطاقات.\n\n**الصفوف التي لم تكتبها.** رسمت الأعمدة فقط، والمتصفح يضيف صفوفاً كلما احتاج، بارتفاع أطول ما فيها. ولتكون أقلها 120:\n\n```css\ngrid-auto-rows: minmax(120px, auto);\n```\n\nلا تكتب `120px` وحدها: ينفد المكان حين يطول الكلام.\n\n**وتبقى خانة فارغة أحياناً:** بطاقة بعمودين لم تجد مكاناً في آخر الصف فنزلت. ‏`grid-auto-flow: dense` تملأ الفراغ ببطاقة تالية. لكن الترتيب على الشاشة يخالف الترتيب في الكود، فاتركها لصور لا يهم ترتيبها.',
        'The card of the week\'s offer is two columns wide:\n\n```css\n.offer { grid-column: span 2; }\n```\n\n**`span` says how many**, and the browser chooses the place. If you want one place, count the **lines** and not the columns. Three columns have four lines, between them and around them:\n\n```text\n1     2     3     4      from the start\n|  a  |  b  |  c  |\n-4    -3    -2    -1     from the end\n```\n\n| You write | It takes |\n|---|---|\n| `grid-column: 2 / 4` | from line 2 to line 4: the second and the third |\n| `grid-column: 1 / -1` | **the whole row**, however many columns there are |\n| `grid-row: span 2` | two rows |\n\n`1 / -1` is used the most: a heading or a strip above the cards.\n\n**The rows that you did not write.** You drew only the columns, and the browser adds rows as it needs them, each as high as the tallest in it. To have 120 at least:\n\n```css\ngrid-auto-rows: minmax(120px, auto);\n```\n\nDo not write `120px` alone: there is no room when the words get longer.\n\n**And sometimes a cell stays empty:** a card of two columns found no room at the end of a row, and went down. `grid-auto-flow: dense` fills the hole with a later card. But then the order on the screen is not the order of the code, so keep it for pictures whose order does not matter.'),
      `<style>
  * { box-sizing: border-box; }
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px; }
  .board div { background: #f3e9dc; padding: 6px; }
  .all { grid-column: 1 / -1; }
  .offer { grid-column: span 2; }
</style>
<div class="board"><div class="all">title</div><div>A</div><div>B</div><div class="offer">offer</div><div>C</div></div>

<script>
  const board = document.querySelector(".board");
  function show(label) {
    const home = board.getBoundingClientRect(), rows = [];
    for (const el of board.children) {
      const b = el.getBoundingClientRect(), row = Math.round((b.top - home.top) / (b.height + 10)) + 1;
      (rows[row] ??= []).push([b.left, \`\${el.textContent} (\${b.width})\`]);
    }
    console.log(label);
    rows.forEach((list, row) => console.log("  row", row, list.sort((x, y) => x[0] - y[0]).map(x => x[1]).join("  ")));
  }
  show("as it is:");
  board.style.gridAutoFlow = "dense";
  show("dense:");
</script>`,
      B('في الصف الثاني خانة فارغة بعد B، لأن العرض يحتاج إلى اثنتين. ومع `dense` قفزت C إليها، فصارت على الشاشة **قبل** العرض وفي الكود بعده. من يمر بـTab سيرى التركيز يعود إلى الخلف.', 'In the second row a cell is empty after B, as the offer needs two. With `dense` C jumped into it, and is now **before** the offer on the screen and after it in the code. Whoever goes by Tab sees the focus move backwards.'), { run: 'html' }),
    L(B('ارسم الصفحة بالأسماء', 'Draw the page with names'),
      B('للصفحة الكاملة طريقة تُقرأ بالعين. سمِّ كل جزء، ثم ارسم:\n\n```css\n.page {\n  display: grid;\n  grid-template-columns: 200px minmax(0, 1fr);\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    "top  top"\n    "menu main"\n    "foot foot";\n  min-height: 100dvh;\n}\n.page > header { grid-area: top; }\n.page > nav    { grid-area: menu; }\n.page > main   { grid-area: main; }\n.page > footer { grid-area: foot; }\n```\n\n- كل سطر بين علامتي تنصيص **صف**، وكل كلمة **خانة**.\n- الاسم المكرر يمتد. ويجب أن يكون **مستطيلاً**: لا حرف L.\n- النقطة `.` خانة فارغة.\n\n**خطأ واحد يُلغي الرسم كله.** صف فيه كلمة ناقصة، أو جزء ليس مستطيلاً: يتجاوز المتصفح السطر بلا كلمة، وتتكدس الأجزاء.\n\n**وعلى الهاتف ترسم رسماً آخر**، ولا تلمس الأجزاء:\n\n```css\n@media (max-width: 40rem) {\n  .page {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: auto;\n    grid-template-areas: "top" "main" "menu" "foot";\n  }\n}\n```\n\nالشرط `@media` موضوع بعد غد. والآن انظر إلى الفكرة فقط: الأجزاء ثابتة والرسم يتغير.',
        'For a whole page there is a way that you read with your eyes. Give each part a name, and then draw:\n\n```css\n.page {\n  display: grid;\n  grid-template-columns: 200px minmax(0, 1fr);\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    "top  top"\n    "menu main"\n    "foot foot";\n  min-height: 100dvh;\n}\n.page > header { grid-area: top; }\n.page > nav    { grid-area: menu; }\n.page > main   { grid-area: main; }\n.page > footer { grid-area: foot; }\n```\n\n- Each line in quotes is a **row**, and each word is a **cell**.\n- A name that is repeated stretches. It has to be a **rectangle**: no letter L.\n- A dot `.` is an empty cell.\n\n**One mistake cancels the whole drawing.** A row with a word missing, or a part that is no rectangle: the browser passes over the line without a word, and the parts pile up.\n\n**And for a phone you draw another picture**, and do not touch the parts:\n\n```css\n@media (max-width: 40rem) {\n  .page {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: auto;\n    grid-template-areas: "top" "main" "menu" "foot";\n  }\n}\n```\n\nThe condition `@media` comes the day after tomorrow. For now look only at the idea: the parts stay, and the drawing changes.'),
      `<style>
  * { box-sizing: border-box; }
  .page { display: grid; gap: 8px; width: 360px; grid-template-columns: 90px 1fr;
    grid-template-areas: "top top" "menu main" "foot foot"; }
  .page > * { background: #f3e9dc; padding: 6px; }
  .page > header { grid-area: top; } .page > nav { grid-area: menu; }
  .page > main { grid-area: main; } .page > footer { grid-area: foot; }
</style>
<div class="page"><header>top</header><nav>menu</nav><main>main</main><footer>foot</footer></div>

<script>
  const page = document.querySelector(".page");
  const widths = () => [...page.children].map(el => \`\${el.textContent} \${el.offsetWidth}\`).join(", ");
  console.log("drawn:       ", widths());
  page.style.gridTemplateAreas = '"top top" "main main" "menu foot"';
  console.log("another one: ", widths());
  page.style.gridTemplateAreas = "";
  page.style.gridTemplateAreas = '"top top" "menu main" "foot"';
  console.log("a word short:", page.style.gridTemplateAreas || "(the browser did not take it)");
</script>`,
      B('الجزء الذي نسيت أن تعطيه `grid-area` لا يختفي. يدخل أول خانة فارغة، أو يضيف صفاً في الأسفل. فإذا وجدت قائمة في مكان غريب فابحث عن الاسم الناقص.', 'A part that you forgot to give a `grid-area` does not go away. It goes into the first empty cell, or adds a row at the bottom. When you find a menu in a strange place, look for the missing name.'), { run: 'html' }),
    L(B('محاذاة، وشبكة داخل شبكة، ومن أختار؟', 'Lining up, a grid in a grid, and which to take?'),
      B('**داخل الخانة:** الأبناء يملؤونها. وللتوسيط سطر واحد هو أقصر طريقة في CSS كلها:\n\n```css\n.middle { display: grid; place-items: center; min-height: 60vh; }\n```\n\n**بين البطاقات.** لكل بطاقة عنوان ووصف وسعر. عنوان من سطرين في إحداها، فينزل وصفها وحده ولا تستوي الصفوف. ‏`subgrid` تجعل البطاقة تستخدم **صفوف أبيها**:\n\n```css\n.cards { display: grid; grid-template-columns: repeat(3, 1fr); }\n.card {\n  grid-row: span 3;\n  display: grid;\n  grid-template-rows: subgrid;\n}\n```\n\nصار أول صف بارتفاع أطول عنوان في **كل** البطاقات. تعمل في كل المتصفحات الكبيرة منذ خريف 2023.\n\n**فلِكس أم شبكة؟** اسأل: من يقرر المكان؟\n\n| | فلِكس | شبكة |\n|---|---|---|\n| من يقرر؟ | الكلام والأبناء | الأعمدة التي رسمتها |\n| الاتجاه | صف **أو** عمود | صفوف **و**أعمدة |\n| لـ | قائمة، أزرار، صورة وبجانبها كلام | صفحة، بطاقات، نموذج |\n\nوهما يعملان معاً: الصفحة شبكة، والبطاقات شبكة، وداخل كل بطاقة صف فلِكس. واختيار «الأقل صواباً» ليس خطأ. إن وجدت نفسك تكتب عروضاً بالنسبة داخل فلِكس لتستوي الأعمدة، فانتقل إلى الشبكة.\n\n**وليست الشبكة جدولاً.** أسعار لها عناوين أعمدة تبقى `<table>`: القارئ يحتاج إلى معناها.',
        '**Inside a cell:** the children fill it. And for the middle there is one line, the shortest way in all of CSS:\n\n```css\n.middle { display: grid; place-items: center; min-height: 60vh; }\n```\n\n**Across the cards.** Each card has a title, some words and a price. In one of them the title takes two lines, so only its words go down, and the rows do not line up. `subgrid` lets a card use **the rows of its parent**:\n\n```css\n.cards { display: grid; grid-template-columns: repeat(3, 1fr); }\n.card {\n  grid-row: span 3;\n  display: grid;\n  grid-template-rows: subgrid;\n}\n```\n\nNow the first row is as high as the tallest title of **all** cards. It works in all large browsers since autumn 2023.\n\n**Flexbox or grid?** Ask: who decides on the place?\n\n| | Flexbox | Grid |\n|---|---|---|\n| Who decides? | the words and the children | the columns that you drew |\n| The direction | a row **or** a column | rows **and** columns |\n| For | a menu, buttons, a picture with words | a page, cards, a form |\n\nAnd they work together: the page is a grid, the cards are a grid, and in each card there is a flex row. Taking “the less right one” is no mistake. If you find yourself writing percentages in flexbox so that columns line up, move to the grid.\n\n**And a grid is no table.** Prices with headings above them stay a `<table>`: a reader needs its meaning.'),
      `<style>
  * { box-sizing: border-box; }
  .cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 12px; width: 300px; }
  .card { background: #f3e9dc; padding: 8px; }
  h3, p { margin: 0 0 8px; font-size: 16px; }
  .lined .card { grid-row: span 2; display: grid; grid-template-rows: subgrid; }
</style>
<div class="cards"><div class="card"><h3>Decaf</h3><p>28 SAR</p></div><div class="card"><h3>Yirgacheffe from a small farm</h3><p>30 SAR</p></div></div>
<br>
<div class="cards lined"><div class="card"><h3>Decaf</h3><p>28 SAR</p></div><div class="card"><h3>Yirgacheffe from a small farm</h3><p>30 SAR</p></div></div>

<script>
  for (const list of document.querySelectorAll(".cards")) {
    const [a, b] = [...list.querySelectorAll("p")].map(p => Math.round(p.getBoundingClientRect().top));
    console.log(list.className.padEnd(12), a === b ? "the prices stand on one line" : "the prices do not line up");
  }
</script>`,
      B('نسيت `grid-row: span 2` فصار كل ما في البطاقة فوق بعضه. ‏`subgrid` تستعير الصفوف التي **تأخذها** البطاقة، وهي أخذت صفاً واحداً. عُدّ الأجزاء، واكتب العدد.', 'You forgot the `grid-row: span 2`, and all that is in the card stands on top of each other. `subgrid` borrows the rows that the card **takes**, and it took one. Count the parts, and write their number.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول غيّر `.percent` إلى `calc(50% - 10px)` مرتين. هل يبقى داخل أبيه؟', 'In the first example change `.percent` to `calc(50% - 10px)` twice. Does it stay in its parent?', 'نعم، لكنك ستعيد الحساب كلما تغيّرت المسافة.', 'Yes, but you work it out again each time that the gap changes.'),
    P('في مثال البطاقات غيّر 200 إلى 160. كم عموداً عند 700؟ احسب أولاً.', 'In the example of the cards change 200 to 160. How many columns are there at 700? Work it out first.', '‏716 ÷ 176 = 4.07، أي أربعة.', '716 ÷ 176 = 4.07, so four.'),
    P('في مثال الخانات اجعل `.offer` تأخذ `grid-row: span 2` أيضاً. أين ذهبت C؟', 'In the example of the cells let `.offer` take `grid-row: span 2` too. Where did C go?', 'إلى العمود الثالث بجانبها.', 'Into the third column, next to it.'),
    P('في مثال الأسماء ارسم صفحة فيها `menu` على اليمين، و`foot` تحت `main` وحده.', 'In the example of the names draw a page with `menu` on the right, and `foot` below `main` only.', '`"top top" "main menu" "foot menu"`، والعمودان `1fr 90px`.', '`"top top" "main menu" "foot menu"`, with the columns `1fr 90px`.'),
    P('في المثال الأخير غيّر `span 2` إلى `span 1`. ماذا ترى؟', 'In the last example change the `span 2` to `span 1`. What do you see?', 'السعر فوق العنوان: صف واحد لجزأين.', 'The price stands on the title: one row for two parts.'),
    P('في `Elements` اضغط شارة `grid` بجانب أي شبكة. من لسان `Layout` أظهر أرقام الخطوط.', 'In `Elements` press the badge `grid` next to any grid. In the tab `Layout` let it show the numbers of the lines.', 'ترى 1 و2 و3 من البداية، و-1 من النهاية.', 'You see 1, 2, 3 from the start and -1 from the end.')
  ],
  drills: [
    G('css', B('عمود أول عرضه 120، وثانٍ يأخذ ضعف الثالث مما بقي. المسافة 20.', 'The first column is 120 wide, and the second takes twice as much of the rest as the third. The gap is 20.'),
      `* { box-sizing: border-box; }
.page { width: 500px; }
.page div { background: #f3e9dc; }`,
      `const w = $$('.page div').map(d => Math.round(box(d).width)), tops = new Set($$('.page div').map(d => box(d).top))
expect(w, [120, 227, 113], 'the three widths')
expect(tops.size, 1, 'the number of rows')
assert(!css(need('.page'), 'display').includes('flex'), 'do it with a grid')`,
      [B('‏`2fr` ضعف `1fr`.', '`2fr` is twice `1fr`.'), B('‏`grid-template-columns: 120px 2fr 1fr; gap: 20px;`.', '`grid-template-columns: 120px 2fr 1fr; gap: 20px;`.')],
      `* { box-sizing: border-box; }
.page {
  display: grid;
  grid-template-columns: 120px 2fr 1fr;
  gap: 20px;
  width: 500px;
}
.page div { background: #f3e9dc; }`, { html: `<div class="page"><div>menu</div><div>orders</div><div>notes</div></div>`, h: 90, w: 520 }),
    G('css', B('بطاقات تختار عدد أعمدتها: 160 على الأقل، والمسافة 12. ولا تخرج من أب عرضه 130. وبطاقة واحدة وحدها **لا تنتفخ** لتملأ الصف.', 'Cards that choose their number of columns: 160 at least, a gap of 12. They do not run out of a parent of 130. And one card alone does **not** swell to fill the row.'),
      `* { box-sizing: border-box; }
.card { background: #f3e9dc; padding: 8px; }`,
      `const list = need('.cards'), cards = $$('.card')
const first = w => { list.style.width = w + 'px'; const t = cards.filter(c => c.isConnected).map(c => Math.round(box(c).top)); return t.filter(x => x === t[0]).length }
expect([600, 400, 200].map(first), [3, 2, 1], 'cards in the first row at 600, 400 and 200')
first(130)
assert(box(cards[0]).width <= 130.5, 'at 130 a card is wider than its parent')
cards.slice(1).forEach(c => c.remove())
first(600)
near(box(cards[0]).width, 192, 'one card alone at 600', 1)`,
      [B('التي تبقي الأعمدة الفارغة هي `auto-fill`.', 'The one that keeps the empty columns is `auto-fill`.'), B('‏`repeat(auto-fill, minmax(min(160px, 100%), 1fr))`.', '`repeat(auto-fill, minmax(min(160px, 100%), 1fr))`.')],
      `* { box-sizing: border-box; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr));
  gap: 12px;
}
.card { background: #f3e9dc; padding: 8px; }`, { html: `<div class="cards"><div class="card">1</div><div class="card">2</div><div class="card">3</div><div class="card">4</div></div>`, h: 160, w: 620 }),
    G('css', B('اكتب `grid-template-areas` والأعمدة: الرأس بعرض الصفحة، والقائمة 100 بارتفاع الصفين الباقيين، والذيل تحت المحتوى وحده. المسافة 8.', 'Write the `grid-template-areas` and the columns: the top is as wide as the page, the menu is 100 wide and as high as the two other rows, and the foot is below the main part only. The gap is 8.'),
      `* { box-sizing: border-box; }
.page { display: grid; width: 400px; gap: 8px; }
.page > * { background: #f3e9dc; padding: 8px; }
header { grid-area: top; }
nav { grid-area: menu; }
main { grid-area: main; }
footer { grid-area: foot; }`,
      `const [t, n, m, f] = ['header', 'nav', 'main', 'footer'].map(s => box(need(s)))
expect([t, n, m, f].map(b => Math.round(b.width)), [400, 100, 292, 292], 'the widths of top, menu, main and foot')
near(n.top, m.top, 'the menu begins with the main part', 1)
near(n.bottom, f.bottom, 'the menu ends with the foot', 1)
assert(f.top > m.bottom, 'the foot is not below the main part')
assert(t.bottom < n.top, 'the top is not above the others')`,
      [B('ثلاثة صفوف وعمودان، واسم `menu` في صفين.', 'Three rows and two columns, with the name `menu` in two rows.'), B('`"top top" "menu main" "menu foot"`.', '`"top top" "menu main" "menu foot"`.')],
      `* { box-sizing: border-box; }
.page {
  display: grid;
  width: 400px;
  gap: 8px;
  grid-template-columns: 100px 1fr;
  grid-template-areas:
    "top  top"
    "menu main"
    "menu foot";
}
.page > * { background: #f3e9dc; padding: 8px; }
header { grid-area: top; }
nav { grid-area: menu; }
main { grid-area: main; }
footer { grid-area: foot; }`, { html: `<div class="page"><header>Mokha</header><nav>Menu</nav><main>Orders<br>of today</main><footer>Help</footer></div>`, h: 190, w: 420 }),
    G('css', B('نموذج بعمودين متساويين، المسافة 16. حقل العنوان وزر الإرسال يأخذان الصف كله، **مهما صار عدد الأعمدة**.', 'A form with two equal columns and a gap of 16. The field of the address and the button take the whole row, **however many columns there will be**.'),
      `* { box-sizing: border-box; }
form { width: 400px; }
input { width: 100%; }`,
      `const f = need('form'), w = sel => Math.round(box(need(sel)).width)
expect([w('.name'), w('.phone'), w('.address'), w('button')], [192, 192, 400, 400], 'the widths')
near(box(need('.name')).top, box(need('.phone')).top, 'name and phone in one row', 1)
f.style.gridTemplateColumns = 'repeat(4, 1fr)'
expect([w('.address'), w('button')], [400, 400], 'the widths when there are four columns')`,
      [B('من أول خط إلى آخر خط.', 'From the first line to the last.'), B('‏`grid-column: 1 / -1`.', '`grid-column: 1 / -1`.')],
      `* { box-sizing: border-box; }
form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 400px;
}
.address, button { grid-column: 1 / -1; }
input { width: 100%; }`, { html: `<form>
  <label class="name">Name <input></label>
  <label class="phone">Phone <input></label>
  <label class="address">Address <input></label>
  <button>Send</button>
</form>`, h: 220, w: 420 }),
    D(B('اكتب `columns(room, least, gap)`: كم عموداً تضع `repeat(auto-fill, minmax(min(least, 100%), 1fr))`، وكم عرض الواحد. لا أقل من عمود واحد. أعد `{ count, width }`.', 'Write `columns(room, least, gap)`: how many columns `repeat(auto-fill, minmax(min(least, 100%), 1fr))` puts in, and how wide each is. There is never less than one. Return `{ count, width }`.'),
      `function columns(room, least, gap) {
  return { count: 1, width: room };
}`,
      { test: `expect(columns(700, 200, 16), { count: 3, width: (700 - 32) / 3 }, '700 wide')
expect(columns(416, 200, 16), { count: 2, width: 200 }, 'it fits exactly')
expect(columns(415, 200, 16), { count: 1, width: 415 }, 'one pixel short')
expect(columns(130, 200, 16), { count: 1, width: 130 }, 'narrower than one card')` },
      [B('المسافات أقل من الأعمدة بواحدة، فأضف مسافة إلى العرض قبل القسمة.', 'There is one gap less than there are columns, so add a gap to the room before you divide.'), B('‏`Math.max(1, Math.floor((room + gap) / (least + gap)))`.', '`Math.max(1, Math.floor((room + gap) / (least + gap)))`.')],
      `function columns(room, least, gap) {
  const count = Math.max(1, Math.floor((room + gap) / (least + gap)));
  return { count, width: (room - gap * (count - 1)) / count };
}`)
  ],
  code: [
    C(B('ثلاث شبكات لأكثر الصفحات', 'Three grids for most pages'), `/* 1. cards that choose their number of columns */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr));
  gap: 16px;
}
.cards > .all { grid-column: 1 / -1; }          /* one that takes the whole row */

/* 2. a page drawn with names */
.page {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);   /* minmax(0, ...) lets wide things scroll */
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "top  top"
    "menu main"
    "foot foot";
  min-height: 100dvh;
}
.page > header { grid-area: top; }
.page > nav    { grid-area: menu; }
.page > main   { grid-area: main; }
.page > footer { grid-area: foot; }

/* 3. the middle of a place */
.middle { display: grid; place-items: center; min-height: 60vh; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('grid', 'شبكة', 'rows and columns that you draw first', 'The products stand in a grid.'),
    W('track', 'صف أو عمود في الشبكة', 'one row or one column of a grid', 'The first track is 200 pixels.'),
    W('fr unit', 'حصة مما بقي', 'a share of the space that is left', 'Two columns of one fr are equal.'),
    W('auto-fit', 'ما يتسع له المكان', 'as many columns as there is room for', 'With auto-fit the cards fill the row.'),
    W('grid area', 'جزء له اسم في الشبكة', 'a part of the grid with a name', 'The menu has its own grid area.'),
    W('span', 'يمتد على', 'to take more than one cell', 'The offer spans two columns.')
  ],
  read: [
    R('MDN: Grids', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids', 'من أول شبكة إلى الرسم بالأسماء، مع محرر.', 'From a first grid to drawing with names, with an editor.'),
    R('web.dev: Grid', 'https://web.dev/learn/css/grid', 'درس كامل فيه صور للخطوط والخانات.', 'A whole lesson with pictures of the lines and the cells.')
  ],
  challenge: B('خذ صفحة أولى لجريدة، وارسمها شبكة على ورق مربعات: كم عموداً؟ ومن يأخذ عمودين أو صفين؟ ثم اكتبها بـ`grid-template-areas`، وجرّب أن تنقل الخبر الأول من جهة إلى أخرى بتغيير الرسم وحده.',
        'Take the front page of a newspaper, and draw it as a grid on squared paper: how many columns? What takes two columns or two rows? Then write it with `grid-template-areas`, and try to move the first story to the other side by changing only the drawing.'),
  quiz: [
    T(B('شبكة عرضها 620 وفيها `repeat(3, 1fr)` و`gap: 10px`. كم عرض العمود؟', 'A grid is 620 wide, with `repeat(3, 1fr)` and `gap: 10px`. How wide is a column?'), ['200', '200px'], B('‏(620 − 20) ÷ 3. المسافات تُطرح أولاً ثم تُقسم الحصص.', '(620 − 20) ÷ 3. The gaps are taken off first, and then the shares are made.'), {}),
    T(B('اكتب قيمة `grid-column` التي تأخذ الصف كله مهما كان عدد الأعمدة.', 'Write the value of `grid-column` that takes the whole row, however many columns there are.'), ['1 / -1', '1/-1', '1 / -1;'], B('من أول خط إلى آخر خط. و‏`-1` هو الأخير دائماً.', 'From the first line to the last one, and `-1` is always the last.'), {}),
    T(B('الأعمدة `repeat(auto-fill, minmax(150px, 1fr))` والمسافة 10، والعرض 500. كم عموداً؟', 'The columns are `repeat(auto-fill, minmax(150px, 1fr))`, the gap is 10 and the width 500. How many columns are there?'), ['3', 'three'], B('‏(500 + 10) ÷ (150 + 10) = 3.2، فيتسع المكان لثلاثة.', '(500 + 10) ÷ (150 + 10) = 3.2, so there is room for three.'), {}),
    Q(B('لماذا تخرج `50% 50%` مع `gap: 20px` من أبيها، ولا تخرج `1fr 1fr`؟', 'Why does `50% 50%` with a `gap: 20px` run out of its parent, and `1fr 1fr` does not?'), [
      B('‏`fr` تقسم ما بقي بعد المسافة', '`fr` shares what the gap leaves'),
      B('النسبة المئوية لا تعمل في الشبكة', 'percentages do not work in a grid'),
      B('‏`fr` تحذف المسافة إذا ضاق المكان', '`fr` removes the gap when there is no room'),
      B('‏`1fr` أصغر من نصف الأب دائماً', '`1fr` is always below half of it')
    ], B('والنسبة من عرض الأب كله، ثم تُضاف المسافة فوقها.', 'A percentage is of the whole parent, and the gap comes on top of it.')),
    Q(B('في صفحة البحث بقيت نتيجة واحدة، فصارت البطاقة بعرض الشاشة. ما التعديل؟', 'On the search page one result is left, and its card is as wide as the screen. What do you change?'), [
      B('‏`auto-fill` بدلاً من `auto-fit`', '`auto-fill` in place of `auto-fit`'),
      B('‏`1fr` بدلاً من `minmax()`', '`1fr` in place of the `minmax()`'),
      B('‏`gap: 0` حين تكون النتيجة واحدة', '`gap: 0` when there is one result'),
      B('‏`span 1` على كل بطاقة في الصفحة', '`span 1` on each card of the page')
    ], B('تبقى الأعمدة الفارغة في مكانها، فتظل البطاقة بحجمها.', 'The empty columns stay in their place, and the card keeps its size.')),
    Q(B('كتبت `grid-template-areas` وتكدست كل الأجزاء. ما أول سبب تبحث عنه؟', 'You wrote `grid-template-areas`, and all parts are piled up. Which reason do you look for first?'), [
      B('صف فيه عدد كلمات مختلف', 'a row with another number of words'),
      B('أسماء الأجزاء بالإنجليزية لا بالعربية', 'names that are in English and not in Arabic'),
      B('غياب `gap` بين الصفوف', 'that no `gap` is written'),
      B('عرض الصفحة أقل من 1000', 'a page that is below 1000 wide')
    ], B('الرسم كله قيمة واحدة. خطأ في صف يلغيه، بلا رسالة.', 'The whole drawing is one value. A mistake in one row cancels it, with no message.')),
    Q(B('قائمة في رأس الصفحة: خمسة روابط بأطوال مختلفة في صف. ماذا تستخدم؟', 'A menu at the top of a page: five links of different lengths in a row. What do you use?'), [
      B('فلِكس، فالكلام يقرر العرض', 'flexbox, the words decide the width'),
      B('شبكة بخمسة أعمدة `1fr`', 'a grid with five columns of `1fr`'),
      B('جدول بصف واحد وخمس خلايا', 'a table with one row and five cells'),
      B('‏`grid-template-areas` بخمسة أسماء', '`grid-template-areas` with five names')
    ], B('لا أعمدة هنا تستوي مع شيء تحتها. صف واحد يكفيه فلِكس.', 'No column here lines up with anything below. Flexbox is enough for one row.')),
    Q(B('كود طويل داخل عمود `1fr` يوسّع الصفحة كلها. ما العلاج؟', 'Long code in a column of `1fr` makes the whole page wider. What is the cure?'), [
      '`minmax(0, 1fr)`',
      '`repeat(1, 1fr)`',
      '`grid-row: span 2`',
      '`place-items: center`'
    ], B('‏`1fr` وحدها لا تصغر عن أطول كلمة فيها. وصفر يسمح لها.', 'A plain `1fr` does not get smaller than its longest word. The zero lets it.')),
    O(B('رتّب قراءة المتصفح لعرض الأعمدة `100px 1fr 2fr` مع مسافة:', 'Put in order how a browser works out the columns `100px 1fr 2fr` with a gap.'), [
      B('يأخذ عرض الأب كله', 'it takes the whole width of the parent'),
      B('يطرح المسافات بين الأعمدة', 'it takes off the gaps between the columns'),
      B('يطرح العمود الثابت', 'it takes off the fixed column'),
      B('يقسم الباقي على ثلاث حصص', 'it divides the rest into three shares')
    ], B('الثابت والمسافات أولاً، و`fr` لا ترى إلا الباقي.', 'First the gaps and what is fixed, and an `fr` sees only the rest.'))
  ]
};
