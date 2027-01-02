// JavaScript week 11, day 1 — flexbox: children in a row, the two axes, who grows and who shrinks, when there is no room, and the shapes that come back in every page.
// Checked 2027-01-02 in Edge; all widths and places are measured on the page.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('فلِكس: صف يرتّب نفسه', 'Flexbox: a row that arranges itself'),
  goal: B('تضع عناصر في صف أو عمود، وتعرف بالحساب من يكبر ومن يصغر، وتبني الأشكال التي تعود في كل صفحة: رأس، وبطاقة، وذيل، وتصمد أمام أطول اسم في المتجر.',
        'You put things in a row or a column, know by counting who grows and who shrinks, and build the shapes that come back in every page: a top, a card, a foot, that stand up to the longest name in the shop.'),
  learn: [
    L(B('أبناء في صف واحد', 'Children in one row'),
      B('الأسبوع الماضي وضعت القائمة في سطر بـ`inline-block`. تعمل، لكنها كلام مصفوف: المسافة في الكود تصير فراغاً على الشاشة، ولا يتساوى الارتفاع.\n\n**فلِكس** (flexbox) للتخطيط نفسه. سطر على **الأب**، فيصطف الأبناء:\n\n```css\n.menu { display: flex; gap: 16px; }\n```\n\nما الذي تغيّر؟\n\n| قبل | بعد |\n|---|---|\n| كل `<div>` في سطر وحده | الأبناء في صف |\n| ارتفاع كل واحد على قدر كلامه | **كلهم بارتفاع الأطول** |\n| الهوامش يقع بعضها في بعض | لا تقع أبداً |\n| المسافة هامش على كل ابن | ‏`gap` على الأب، **بين** الأبناء فقط |\n\n**الأب يرتّب أبناءه المباشرين وحدهم.** الأحفاد لا يتأثرون. إن أردت ترتيبهم فاجعل أباهم هم `flex` أيضاً، وهذا شائع.\n\n**‏`gap` أفضل من الهامش:** لا مسافة زائدة بعد الأخير، ولا `:last-child` لإزالتها.',
        'Last week you put the menu on one line with `inline-block`. It works, but it is words in a line: a space in the code becomes a space on the screen, and the heights are not equal.\n\n**Flexbox** is made for the layout itself. One line on the **parent**, and the children stand in a row:\n\n```css\n.menu { display: flex; gap: 16px; }\n```\n\nWhat has changed?\n\n| Before | After |\n|---|---|\n| Each `<div>` has its own line | The children are in a row |\n| Each is as high as its words | **All are as high as the tallest** |\n| Margins fall into each other | They never do |\n| The space is a margin on each child | `gap` on the parent, only **between** the children |\n\n**A parent arranges only its own children.** Those further in do not change. If you want them in order, make their parent `flex` too, and that is common.\n\n**`gap` is better than a margin:** there is no extra space after the last one, and no `:last-child` to take it away.'),
      `<style>
  * { box-sizing: border-box; }
  .old span { display: inline-block; padding: 8px; background: #f3e9dc; }
  .new { display: flex; gap: 12px; width: 320px; }
  .new div { padding: 8px; background: #f3e9dc; }
</style>
<div class="old"><span>Olaya</span> <span>Malqa</span> <span>Airport</span></div>
<br>
<div class="new"><div>Olaya</div><div>Malqa<br>opens at 7</div><div>Airport</div></div>

<script>
  const boxes = sel => [...document.querySelectorAll(sel)].map(el => el.getBoundingClientRect());
  const gaps = list => list.slice(1).map((b, i) => Math.round(b.left - list[i].right));
  console.log("inline-block, space between:", gaps(boxes(".old span")).join(", "), "<- nobody wrote that");
  console.log("flex, space between:", gaps(boxes(".new div")).join(", "));
  console.log("flex, heights equal:", new Set(boxes(".new div").map(b => b.height)).size === 1);
</script>`,
      B('‏`display: flex` على الابن بدلاً من الأب لا يعطي خطأ، ولا يغيّر شيئاً تراه. إن لم يصطفّ الأبناء فاسأل أولاً: هل كتبتها على **أبيهم المباشر**؟', 'A `display: flex` on the child and not on the parent gives no error, and changes nothing that you see. If the children do not stand in a row, ask first: did I write it on their **own parent**?'), { run: 'html' }),
    L(B('محوران: اسأل «في أي اتجاه؟»', 'Two axes: ask “in which direction?”'),
      B('كل أب `flex` له محوران:\n\n- **المحور الرئيسي:** اتجاه الصف نفسه. تتحكم فيه `justify-content`.\n- **المحور المتقاطع:** عمودي عليه. تتحكم فيه `align-items`.\n\n```css\n.bar {\n  display: flex;\n  justify-content: space-between;  /* along the row */\n  align-items: center;             /* across it */\n}\n```\n\n| `justify-content` | أين يذهب الفراغ؟ |\n|---|---|\n| `start` | كله في الآخر (هذا الأصل) |\n| `center` | نصفه قبلهم ونصفه بعدهم |\n| `end` | كله في الأول |\n| `space-between` | بينهم فقط |\n\n| `align-items` | |\n|---|---|\n| `stretch` | كلهم بارتفاع الأطول (هذا الأصل) |\n| `center` | في الوسط |\n| `start` و`end` | في الأعلى، وفي الأسفل |\n| `baseline` | تستوي **كلماتهم** على سطر واحد، ولو اختلف الحجم |\n\n**‏`flex-direction: column` تقلب المحورين.** صار الرئيسي من أعلى إلى أسفل، فتتحكم `justify-content` في الارتفاع. من هنا تأتي أكثر الحيرة.\n\n**والعربية؟** البداية هي بداية السطر. فمع `dir="rtl"` يبدأ الصف من اليمين وحده.\n\n**كلمات المصمم.** في برامج التصميم اسمها `Auto layout`، وهي الأفكار نفسها:\n\n| في التصميم | في CSS |\n|---|---|\n| Direction | `flex-direction` |\n| Spacing between items | `gap` |\n| Padding | `padding` |\n| Hug contents | `flex: none` |\n| Fill container | `flex: 1` |',
        'Each `flex` parent has two axes:\n\n- **The main axis:** the direction of the row itself. `justify-content` works along it.\n- **The cross axis:** straight across it. That is the work of `align-items`.\n\n```css\n.bar {\n  display: flex;\n  justify-content: space-between;  /* along the row */\n  align-items: center;             /* across it */\n}\n```\n\n| `justify-content` | Where does the free space go? |\n|---|---|\n| `start` | all of it at the end (this is the default) |\n| `center` | half before them, half after them |\n| `end` | all of it at the start |\n| `space-between` | only between them |\n\n| `align-items` | |\n|---|---|\n| `stretch` | all as high as the tallest (the default) |\n| `center` | in the middle |\n| `start`, `end` | at the top, at the bottom |\n| `baseline` | their **words** stand on one line, even if the sizes differ |\n\n**`flex-direction: column` turns the axes.** The main one now goes from top to bottom, so `justify-content` works on the height. Most confusion comes from here.\n\n**And Arabic?** The start is the start of the line. With `dir="rtl"` a row begins at the right by itself.\n\n**The designer\'s words.** In design programs it is called `Auto layout`, and the ideas are the same:\n\n| In the design | In CSS |\n|---|---|\n| Direction | `flex-direction` |\n| Spacing between items | `gap` |\n| Padding | `padding` |\n| Hug contents | `flex: none` |\n| Fill container | `flex: 1` |'),
      `<style>
  .bar { display: flex; width: 300px; height: 80px; background: #f3e9dc; margin-bottom: 8px; }
  .bar b { width: 40px; height: 20px; background: #704214; }
  .one { justify-content: space-between; align-items: center; }
  .two { flex-direction: column; justify-content: end; }
  .three { justify-content: start; align-items: end; }
</style>
<div class="bar one"><b></b><b></b></div>
<div class="bar two"><b></b><b></b></div>
<div class="bar three" dir="rtl"><b></b><b></b></div>

<script>
  for (const bar of document.querySelectorAll(".bar")) {
    const home = bar.getBoundingClientRect();
    const places = [...bar.children].map(b => { const r = b.getBoundingClientRect(); return \`(\${r.left - home.left}, \${r.top - home.top})\`; });
    console.log(bar.className.padEnd(9), "left and top of each:", places.join(" "));
  }
</script>`,
      B('كتبت `align-items: center` لتضع شيئاً في وسط الشاشة، فبقي في الأعلى. الأب ارتفاعه على قدر ابنه، فلا فراغ يُقسم. التوسيط يحتاج إلى **مكان**: أعطِ الأب `min-height`.', 'You wrote `align-items: center` to put something in the middle of the screen, and it stayed at the top. The parent is as high as its child, so there is no space to share. Putting in the middle needs **room**: give the parent a `min-height`.'), { run: 'html' }),
    L(B('من يكبر ومن يصغر؟', 'Who grows, and who shrinks?'),
      B('ثلاثة أرقام على **الابن**:\n\n| الخاصية | السؤال | الأصل |\n|---|---|---|\n| `flex-basis` | من أي عرض يبدأ؟ | `auto`: عرضه أو عرض كلامه |\n| `flex-grow` | كم حصته من الفراغ **الباقي**؟ | 0: لا يكبر |\n| `flex-shrink` | هل يصغر إن ضاق المكان؟ | 1: نعم |\n\nوتكتبها معاً. ثلاث صيغ تكفي أكثر العمل:\n\n| تكتب | تعني | مثال |\n|---|---|---|\n| `flex: 1` | ابدأ من صفر، وخذ حصة | أعمدة متساوية، حقل بحث |\n| `flex: none` | لا تكبر ولا تصغر | أيقونة، زر |\n| `flex: 1 1 200px` | ابدأ من 200، ثم اكبر أو اصغر | بطاقات |\n\n**احسبها مرة بيدك.** الأب 400، والمسافة 20، وثلاثة أبناء يبدؤون من 100، 100، 100، وحصصهم 0 و1 و3:\n\n```text\nfree space   400 - 2 x 20 - 300 = 60\nshares       0 + 1 + 3 = 4      -> one share is 15\nwidths       100,  100 + 15,  100 + 45\n```\n\nالحصص تقسم **الباقي** لا العرض كله. ومع `flex: 1` تكون البداية صفراً، فيصير الكل «باقياً» وتتساوى الأعمدة.',
        'Three numbers on the **child**:\n\n| The property | Its question | The default |\n|---|---|---|\n| `flex-basis` | From which width does it start? | `auto`: its width, or that of its words |\n| `flex-grow` | What is its share of the space that is **left**? | 0: it does not grow |\n| `flex-shrink` | Does it get smaller when there is no room? | 1: yes |\n\nAnd you write them together. Three forms are enough for most work:\n\n| You write | It means | For example |\n|---|---|---|\n| `flex: 1` | start from zero, and take a share | equal columns, a search field |\n| `flex: none` | do not grow and do not shrink | an icon, a button |\n| `flex: 1 1 200px` | start from 200, then grow or shrink | cards |\n\n**Work it out once by hand.** The parent has 400, the gap is 20, and three children start from 100, 100, 100 with the shares 0, 1 and 3:\n\n```text\nfree space   400 - 2 x 20 - 300 = 60\nshares       0 + 1 + 3 = 4      -> one share is 15\nwidths       100,  100 + 15,  100 + 45\n```\n\nThe shares divide what is **left**, and not the whole width. With `flex: 1` the start is zero, so everything is “left”, and the columns are equal.'),
      `<style>
  * { box-sizing: border-box; }
  .row { display: flex; gap: 20px; width: 400px; margin-bottom: 8px; }
  .row div { background: #f3e9dc; overflow: hidden; white-space: nowrap; }
  .sum div { flex: 0 1 100px; }
  .sum .b { flex-grow: 1; }
  .sum .c { flex-grow: 3; }
  .equal div { flex: 1; }
  .auto div { flex: 1 1 auto; }
</style>
<div class="row sum"><div>a</div><div class="b">b</div><div class="c">c</div></div>
<div class="row equal"><div>Olaya</div><div>Airport, gate 4</div></div>
<div class="row auto"><div>Olaya</div><div>Airport, gate 4</div></div>

<script>
  const widths = sel => [...document.querySelectorAll(sel + " div")].map(el => Math.round(el.getBoundingClientRect().width));
  console.log("shares 0, 1, 3:", widths(".sum").join(", "));
  console.log("flex: 1       :", widths(".equal").join(", "));
  const [x, y] = widths(".auto");
  console.log("flex: 1 1 auto: together", x + y, "| equal?", x === y, "| the one with more words is wider?", y > x);
</script>`,
      B('أردت عمودين متساويين وكتبت `flex: 1 1 auto`، فصار صاحب الكلام الأطول أعرض. الفرق كله في البداية: `auto` تبدأ من الكلام، و`1` وحدها تبدأ من الصفر.', 'You wanted two equal columns and wrote `flex: 1 1 auto`, and the one with more words got wider. All the difference is in the start: `auto` starts from the words, and a plain `1` from zero.'), { run: 'html' }),
    L(B('حين يضيق المكان', 'When there is no room'),
      B('عندك أربع بطاقات، والهاتف ضيق. الأصل أن تصغر كلها وتبقى في **صف واحد**، حتى يخرج الكلام. لك حلان:\n\n**انزل إلى سطر جديد:**\n\n```css\n.cards { display: flex; flex-wrap: wrap; gap: 16px; }\n.cards > * { flex: 1 1 200px; }\n```\n\n«كل بطاقة تبدأ من 200. إن لم يتسع المكان فانزلي». وما في السطر الأخير يكبر ليملأه، فقد تجد بطاقة واحدة بعرض الصفحة. إن أزعجك ذلك فالحل في الشبكة، غداً.\n\n**أو اقطع الكلام الطويل.** وهنا أشهر عطل في فلِكس:\n\n```css\n.name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n```\n\nهذه تعمل. لكن ضع `<span class="name">` داخل `<div>` آخر، فيخرج الكلام من البطاقة ولا يُقطع!\n\n**السبب:** الابن في فلِكس **لا يصغر عن أطول كلمة في داخله**: ‏`min-width: auto`. والسطر الذي لا ينكسر كلمة واحدة طويلة. فقل له: مسموح:\n\n```css\n.middle { flex: 1; min-width: 0; }\n```\n\nاحفظ هذا السطر. جدول، أو كود، أو رابط طويل يوسّع الصفحة كلها؟ غالباً ابن `flex` بلا `min-width: 0`.\n\n**وما يجب ألا يصغر أبداً** (صورة، أيقونة، سعر): ‏`flex: none`.',
        'You have four cards, and a phone is narrow. By default they all get smaller and stay in **one row**, until the words run out. You have two answers:\n\n**Go on to a new line:**\n\n```css\n.cards { display: flex; flex-wrap: wrap; gap: 16px; }\n.cards > * { flex: 1 1 200px; }\n```\n\n“Each card starts from 200. If there is no room, go down.” Those in the last line grow to fill it, so you may find one card as wide as the page. If that troubles you, the answer is the grid, tomorrow.\n\n**Or cut the long words.** And here is the best known trouble of flexbox:\n\n```css\n.name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n```\n\nThis works. But put that `<span class="name">` into another `<div>`, and the words run out of the card and are not cut!\n\n**The reason:** a flex child **does not get smaller than the longest word in it**: `min-width: auto`. And a line that does not break is one long word. So tell it that it may:\n\n```css\n.middle { flex: 1; min-width: 0; }\n```\n\nKeep this line in mind. A table, some code or a long link makes the whole page wider? Mostly it is a `flex` child without `min-width: 0`.\n\n**And what must never get smaller** (a picture, an icon, a price): `flex: none`.'),
      `<style>
  * { box-sizing: border-box; }
  .card { display: flex; gap: 8px; width: 240px; padding: 8px; border: 1px solid gray; margin-bottom: 8px; }
  .middle { flex: 1; }
  .name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .pic { width: 40px; height: 40px; background: #704214; }
  .fixed .middle { min-width: 0; }
  .fixed .pic { flex: none; }
</style>
<div class="card"><div class="pic"></div><div class="middle"><div class="name">Gift box with two cups and a spoon</div></div><b>150</b></div>
<div class="card fixed"><div class="pic"></div><div class="middle"><div class="name">Gift box with two cups and a spoon</div></div><b>150</b></div>

<script>
  for (const card of document.querySelectorAll(".card")) {
    const edge = card.getBoundingClientRect().right, price = card.querySelector("b").getBoundingClientRect();
    console.log(card.className.padEnd(10), "| picture", card.querySelector(".pic").getBoundingClientRect().width, "wide",
      "| the price is", price.right <= edge ? "inside the card" : "OUTSIDE the card");
  }
</script>`,
      B('المصمم أرسل بطاقة فيها `Gift box`. والمتجر أضاف اسماً من ستين حرفاً، فاختفى السعر والزر خارج الشاشة. جرّب كل صف بأطول اسم عندك قبل أن تنشر.', 'The designer sent a card with `Gift box`. Then the shop added a name of sixty letters, and the price and the button went off the screen. Try each row with the longest name you have before you publish.'), { run: 'html' }),
    L(B('أشكال تعود في كل صفحة', 'Shapes that come back in every page'),
      B('**1. شعار في جهة، وقائمة في الأخرى:**\n\n```css\n.top { display: flex; align-items: center; gap: 16px; }\n.top nav { margin-inline-start: auto; }\n```\n\nالهامش `auto` في فلِكس **يأكل كل الفراغ**. يدفع ما بعده إلى النهاية، ولو كانوا خمسة.\n\n**2. بطاقات أزرارها على خط واحد**، مهما اختلف طول الكلام:\n\n```css\n.card { display: flex; flex-direction: column; }\n.card button { margin-top: auto; }\n```\n\n**3. في الوسط تماماً:**\n\n```css\n.empty { display: flex; justify-content: center; align-items: center; min-height: 60vh; }\n```\n\n**4. ذيل في أسفل الشاشة ولو كانت الصفحة قصيرة:**\n\n```css\nbody { display: flex; flex-direction: column; min-height: 100dvh; margin: 0; }\nmain { flex: 1; }\n```\n\n‏`100dvh` هو ارتفاع الشاشة كما هي الآن. على الهاتف يتغير حين يظهر شريط العنوان أو يختفي، و`100vh` لا تتبعه.\n\n**5. صورة وكلام بجانبها:** الصورة `flex: none`، والكلام `flex: 1; min-width: 0`.\n\n**احذر `order` و`row-reverse`.** تغيّران ما **يُرى** لا ما **يُقرأ**. من يستخدم Tab أو قارئ الشاشة يمر بترتيب الكود، فيقفز أمامه التركيز يميناً ويساراً. إن كان الترتيب خطأ فأصلحه في HTML.\n\n**ومتى لا تستخدم فلِكس؟** حين تريد صفوفاً **وأعمدة** تستوي معاً. هذه الشبكة. وحين يكون الأبناء فقرات عادية: الصفحة ترتبها وحدها.',
        '**1. The name on one side, the menu on the other:**\n\n```css\n.top { display: flex; align-items: center; gap: 16px; }\n.top nav { margin-inline-start: auto; }\n```\n\nIn flexbox an `auto` margin **eats all the free space**. It pushes what comes after it to the end, even if there are five of them.\n\n**2. Cards with their buttons on one line**, however long the words are:\n\n```css\n.card { display: flex; flex-direction: column; }\n.card button { margin-top: auto; }\n```\n\n**3. Right in the middle:**\n\n```css\n.empty { display: flex; justify-content: center; align-items: center; min-height: 60vh; }\n```\n\n**4. A foot at the bottom of the screen, even on a short page:**\n\n```css\nbody { display: flex; flex-direction: column; min-height: 100dvh; margin: 0; }\nmain { flex: 1; }\n```\n\n`100dvh` is the height of the screen as it is now. On a phone it changes when the address bar shows or goes away, and `100vh` does not follow.\n\n**5. A picture with words next to it:** the picture is `flex: none`, and the words are `flex: 1; min-width: 0`.\n\n**Take care with `order` and `row-reverse`.** They change what is **seen**, not what is **read**. Whoever uses Tab or a screen reader goes by the order of the code, and the focus jumps left and right. If the order is wrong, repair it in the HTML.\n\n**And when not to use flexbox?** When you want rows **and** columns that line up together. That is the grid. And when the children are plain paragraphs: the page puts them in order by itself.'),
      `<style>
  * { box-sizing: border-box; }
  .top { display: flex; align-items: center; gap: 16px; width: 420px; background: #f3e9dc; padding: 8px; }
  .top nav { display: flex; gap: 12px; margin-inline-start: auto; }
  .cards { display: flex; gap: 12px; width: 420px; margin-top: 12px; }
  .card { flex: 1; display: flex; flex-direction: column; border: 1px solid gray; padding: 8px; }
  .card p { margin: 0 0 8px; }
  .card button { margin-top: auto; }
</style>
<header class="top"><b>Mokha</b><nav><a href="#a">Prices</a><a href="#b">Order</a></nav></header>
<div class="cards">
  <div class="card"><p>Decaf.</p><button>Add</button></div>
  <div class="card"><p>Yirgacheffe, with flowers and lemon, roasted on Sunday.</p><button>Add</button></div>
</div>

<script>
  const r = sel => document.querySelector(sel).getBoundingClientRect();
  console.log("from the menu to the edge:", r(".top").right - r(".top nav").right);
  const tops = [...document.querySelectorAll(".card button")].map(b => Math.round(b.getBoundingClientRect().top));
  console.log("buttons on one line:", tops[0] === tops[1]);
</script>`,
      B('نقل زميلك زر «إلغاء» قبل «حذف» بـ`order`. العين ترى «إلغاء» أولاً، ولوحة المفاتيح تقف على «حذف» أولاً. من ضغط Enter حذف الطلب.', 'A colleague moved the button “Cancel” in front of “Delete” with `order`. The eye sees “Cancel” first, and the keyboard stops at “Delete” first. Whoever pressed Enter deleted the order.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول احذف المسافات بين عناصر `span` في الكود. ماذا يحدث؟', 'In the first example take out the spaces between the `span` elements in the code. What happens?', 'تلتصق: كان الفراغ من الكود.', 'They touch: the space came from the code.'),
    P('في مثال المحورين أضف `flex-direction: column` إلى `.one`. أين ذهب المربعان؟', 'In the example of the two axes add `flex-direction: column` to `.one`. Where did the two go?', 'واحد في أعلى الوسط وواحد في أسفله.', 'One at the top in the middle, and one at the bottom.'),
    P('في مثال الحصص غيّر حصة `.c` من 3 إلى 1. احسب قبل أن تشغّل.', 'In the example of the shares change the share of `.c` from 3 to 1. Work it out before you run it.', '‏100، و130، و130.', '100, 130 and 130.'),
    P('في مثال البطاقة غيّر `width` إلى `160px`. أي البطاقتين ما زالت صحيحة؟', 'In the example of the card change the `width` to `160px`. Which card is still right?', 'الثانية: يُقطع الاسم أكثر، ويبقى السعر في مكانه.', 'The second: more of the name is cut, and the price stays.'),
    P('في المثال الأخير احذف `margin-top: auto`. ثم اكتب بدلاً منها `flex: 1` على `p`.', 'In the last example take out `margin-top: auto`. Then write `flex: 1` on the `p` instead.', 'تعود الأزرار إلى خط واحد: الكلام أخذ الفراغ.', 'The buttons are on one line again: the words took the free space.'),
    P('افتح أي موقع، واختر رأس الصفحة في `Elements`. ابحث عن شارة `flex` واضغطها.', 'Open any site, and choose the top of the page in `Elements`. Find the badge `flex` and press it.', 'يرسم المتصفح حدود الأبناء والمسافة بينهم.', 'The browser draws the edges of the children and the gap between them.')
  ],
  drills: [
    G('css', B('ضع القائمة في صف واحد بلا نقاط، وبين كل رابطين 24 بكسلاً. لا مسافة قبل الأول ولا بعد الأخير.', 'Put the menu in one row without dots, with 24 pixels between two links. No space before the first or after the last.'),
      `ul {
  background: #f3e9dc;
}`,
      `const ul = need('ul'), li = $$('li').map(box)
assert(li.every(b => near1(b.top, li[0].top)), 'the points are not in one row')
function near1(a, b) { return Math.abs(a - b) < 1 }
expect([Math.round(li[1].left - li[0].right), Math.round(li[2].left - li[1].right)], [24, 24], 'the space between them')
expect(Math.round(li[0].left - box(ul).left), 0, 'the space before the first')
expect(css(ul, 'list-style-type'), 'none', 'the dots')
assert($$('li').every(x => css(x, 'margin-right') === '0px' && css(x, 'margin-left') === '0px'), 'use a gap on the parent, and no margins')`,
      [B('المسافة على الأب: `gap`.', 'The space is on the parent: `gap`.'), B('للقائمة حشوة من المتصفح في بدايتها. اجعلها صفراً.', 'The browser gives a list some padding at its start. Make it zero.')],
      `ul {
  display: flex;
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
  background: #f3e9dc;
}`, { html: `<ul>
  <li><a href="#p">Prices</a></li>
  <li><a href="#o">Order</a></li>
  <li><a href="#b">Branches</a></li>
</ul>`, h: 90, w: 420 }),
    G('css', B('رأس الصفحة: الاسم في البداية، والقائمة والزر معاً في النهاية، وكلهم في وسط الارتفاع.', 'The top of a page: the name at the start, the menu and the button together at the end, all in the middle of the height.'),
      `* { box-sizing: border-box; }
.top {
  height: 72px;
  padding: 0 16px;
  background: #f3e9dc;
}`,
      `const t = box(need('.top')), name = box(need('.name')), nav = box(need('nav')), b = box(need('button'))
const mid = r => r.top + r.height / 2
near(name.left - t.left, 16, 'the name from the start', 1)
near(t.right - b.right, 16, 'the button from the end', 1)
near(b.left - nav.right, 16, 'the space between the menu and the button', 1)
for (const [n, r] of [['name', name], ['menu', nav], ['button', b]]) near(mid(r), mid(t), 'the middle of the ' + n, 1.5)`,
      [B('‏`display: flex; align-items: center; gap: 16px;` على الأب.', '`display: flex; align-items: center; gap: 16px;` on the parent.'), B('هامش واحد `auto` قبل القائمة يدفعها مع ما بعدها.', 'One `auto` margin before the menu pushes it, with what comes after it.')],
      `* { box-sizing: border-box; }
.top {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 72px;
  padding: 0 16px;
  background: #f3e9dc;
}
.top nav {
  margin-inline-start: auto;
}`, { html: `<header class="top">
  <b class="name">Mokha Coffee</b>
  <nav><a href="#p">Prices</a></nav>
  <button>Order</button>
</header>`, h: 110, w: 480 }),
    G('css', B('بطاقة طلب: الصورة 48 لا تصغر أبداً، والسعر كامل، والاسم الطويل يُقطع بـ`…` ويأخذ ما بقي.', 'A card of an order: the picture is 48 and never gets smaller, the price is whole, and the long name is cut with a `…` and takes what is left.'),
      `* { box-sizing: border-box; }
.card { display: flex; gap: 12px; align-items: center; width: 260px; padding: 12px; border: 1px solid gray; }
.pic { width: 48px; height: 48px; background: #704214; }
.name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,
      `const c = box(need('.card')), pic = box(need('.pic')), price = box(need('.price')), name = need('.name')
near(pic.width, 48, 'the width of the picture', 0.6)
assert(price.right <= c.right - 12, 'the price runs out of the card')
assert(name.scrollWidth > name.clientWidth, 'the name is not cut')
near(c.right - price.right, 13, 'the price from the edge', 1)
need('.name').textContent = 'Decaf'
near(c.right - box(need('.price')).right, 13, 'with a short name, the price from the edge', 1)`,
      [B('‏`.pic` و`.price` لا تكبران ولا تصغران: `flex: none`.', '`.pic` and `.price` do not grow or shrink: `flex: none`.'), B('‏`.info` هو الابن: `flex: 1; min-width: 0`.', 'The child is `.info`: `flex: 1; min-width: 0`.')],
      `* { box-sizing: border-box; }
.card { display: flex; gap: 12px; align-items: center; width: 260px; padding: 12px; border: 1px solid gray; }
.pic { flex: none; width: 48px; height: 48px; background: #704214; }
.info { flex: 1; min-width: 0; }
.price { flex: none; }
.name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`, { html: `<div class="card">
  <div class="pic"></div>
  <div class="info"><div class="name">Gift box with two cups and a wooden spoon</div><small>1 piece</small></div>
  <b class="price">150 SAR</b>
</div>`, h: 120, w: 320 }),
    G('css', B('بطاقات تبدأ من 180 بكسلاً، وتكبر لتملأ السطر، وتنزل حين لا يتسع المكان. المسافة 16. والأزرار في كل سطر على خط واحد.', 'Cards that start from 180 pixels, grow to fill the line, and go down when there is no room. The gap is 16. And the buttons of each line stand on one line.'),
      `* { box-sizing: border-box; }
.card { padding: 12px; border: 1px solid gray; }
.card p { margin: 0 0 8px; }`,
      `const list = need('.cards'), cards = $$('.card'), rows = () => new Set(cards.map(c => Math.round(box(c).top))).size
list.style.width = '620px'
expect(rows(), 1, 'lines at a width of 620')
expect(cards.map(c => Math.round(box(c).width)), [196, 196, 196], 'the widths at 620')
expect(new Set($$('.card button').map(b => Math.round(box(b).top))).size, 1, 'how many heights the buttons stand at')
list.style.width = '400px'
expect(rows(), 2, 'lines at a width of 400')
expect(Math.round(box(cards[0]).width), 192, 'the first card at 400')
list.style.width = '300px'
expect(rows(), 3, 'lines at a width of 300')`,
      [B('‏`flex-wrap: wrap` على الأب، و`flex: 1 1 180px` على البطاقة.', '`flex-wrap: wrap` on the parent, and `flex: 1 1 180px` on the card.'), B('البطاقة نفسها `flex` بعمود، والزر `margin-top: auto`.', 'The card itself is `flex` with a column, and the button has `margin-top: auto`.')],
      `* { box-sizing: border-box; }
.cards { display: flex; flex-wrap: wrap; gap: 16px; }
.card { flex: 1 1 180px; display: flex; flex-direction: column; padding: 12px; border: 1px solid gray; }
.card p { margin: 0 0 8px; }
.card button { margin-top: auto; }`, { html: `<div class="cards">
  <div class="card"><p>Decaf.</p><button>Add</button></div>
  <div class="card"><p>Yirgacheffe, with flowers and lemon, roasted each Sunday morning.</p><button>Add</button></div>
  <div class="card"><p>House blend, chocolate and nuts.</p><button>Add</button></div>
</div>`, h: 260, w: 640 }),
    D(B('اكتب `share(room, gap, items)` التي تحسب عرض كل ابن حين يزيد المكان. كل عنصر `{ basis, grow }`. الفراغ الباقي يُقسم على مجموع `grow`. وإن كان المجموع صفراً تبقى العروض كما هي.', 'Write `share(room, gap, items)`, which works out the width of each child when there is room left. Each item is `{ basis, grow }`. What is left is divided by the sum of `grow`. If the sum is zero, the widths stay as they are.'),
      `function share(room, gap, items) {
  return items.map(item => item.basis);
}`,
      { test: `expect(share(400, 20, [{ basis: 100, grow: 0 }, { basis: 100, grow: 1 }, { basis: 100, grow: 3 }]), [100, 115, 145], 'the example of the lesson')
expect(share(420, 20, [{ basis: 0, grow: 1 }, { basis: 0, grow: 1 }]), [200, 200], 'two columns with flex: 1')
expect(share(500, 10, [{ basis: 50, grow: 0 }, { basis: 60, grow: 0 }]), [50, 60], 'nobody grows')
expect(share(300, 0, [{ basis: 40, grow: 2 }]), [300], 'only one child')` },
      [B('المسافات بين الأبناء فقط: عددها أقل من عدد الأبناء بواحد.', 'Gaps stand only between the children: one less than there are children.'), B('‏`basis + left * grow / sum`.', '`basis + left * grow / sum`.')],
      `function share(room, gap, items) {
  const sum = items.reduce((n, item) => n + item.grow, 0);
  const used = items.reduce((n, item) => n + item.basis, 0) + gap * (items.length - 1);
  const left = room - used;
  return items.map(item => sum ? item.basis + left * item.grow / sum : item.basis);
}`)
  ],
  code: [
    C(B('أشكال فلِكس التي تعود', 'The flex shapes that come back'), `/* name at the start, the rest at the end */
.top { display: flex; align-items: center; gap: 16px; }
.top > nav { margin-inline-start: auto; }

/* picture, words, price */
.item { display: flex; align-items: center; gap: 12px; }
.item > .pic, .item > .price { flex: none; }
.item > .info { flex: 1; min-width: 0; }      /* min-width: 0 lets long words be cut */

/* cards that go down when there is no room */
.cards { display: flex; flex-wrap: wrap; gap: 16px; }
.cards > * { flex: 1 1 200px; display: flex; flex-direction: column; }
.cards button { margin-top: auto; }           /* all buttons on one line */

/* a foot at the bottom of the screen */
body { display: flex; flex-direction: column; min-height: 100dvh; margin: 0; }
main { flex: 1; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('flexbox', 'تخطيط الصف المرن', 'a way to put children in a row or a column', 'The menu uses flexbox.'),
    W('main axis', 'المحور الرئيسي', 'the direction in which the children follow each other', 'In a column the main axis goes down.'),
    W('cross axis', 'المحور المتقاطع', 'the direction across the row', 'Center them on the cross axis.'),
    W('gap', 'المسافة بين العناصر', 'the space between children, and not around them', 'Set a gap of 16 pixels.'),
    W('wrap', 'ينزل إلى سطر جديد', 'to go on to the next line when there is no room', 'The cards wrap on a phone.'),
    W('shrink', 'يصغر', 'to become smaller', 'The icon must not shrink.')
  ],
  read: [
    R('MDN: Flexbox', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox', 'الشرح الكامل مع محرر، وفيه كل القيم.', 'The whole explanation with an editor, and all the values.'),
    R('web.dev: Flexbox', 'https://web.dev/learn/css/flexbox', 'درس قصير فيه صور للمحورين وأسئلة في آخره.', 'A short lesson with pictures of the axes, and questions at its end.')
  ],
  challenge: B('اختر شاشة من تطبيق تستخدمه كل يوم. ارسم على ورقة كل صف وكل عمود فيها، واكتب بجانب كل واحد: من يكبر؟ ومن لا يصغر أبداً؟ ثم ابنِ صفاً واحداً منها، وجرّبه باسم من أربعين حرفاً.',
        'Choose a screen of an app that you use each day. Draw each row and each column of it on paper, and write next to each: who grows? Who never gets smaller? Then build one of its rows, and try it with a name of forty letters.'),
  quiz: [
    T(B('الأب `flex` عرضه 500، وله `gap: 20px`، وثلاثة أبناء على كل منهم `flex: 1`. كم عرض الواحد؟ اكتب الرقم مقرّباً إلى أقرب عدد صحيح.', 'A `flex` parent is 500 wide with `gap: 20px`, and has three children with `flex: 1`. How wide is each? Write it to the nearest whole number.'), ['153', '153px'], B('‏(500 − 40) ÷ 3. مسافتان فقط بين ثلاثة أبناء.', '(500 − 40) ÷ 3. There are only two gaps between three children.'), {}),
    T(B('مع `flex-direction: column`، أي خاصية على الأب توسّط الأبناء **أفقياً**؟', 'With `flex-direction: column`, which property of the parent puts the children in the middle **from left to right**?'), ['align-items', 'align-items: center', 'align-items: center;'], B('صار المحور الرئيسي عمودياً، فالأفقي هو المتقاطع.', 'The main axis now goes down, so from left to right is the cross one.'), {}),
    T(B('أي قيمة قصيرة لـ`flex` تمنع الأيقونة من أن تكبر أو تصغر؟', 'Which short value of `flex` keeps an icon from growing and from shrinking?'), ['none', 'flex: none', 'flex: none;'], B('هي اختصار `0 0 auto`: يبقى العنصر بعرضه كما هو.', 'It is `0 0 auto`: the element keeps its own width.'), {}),
    Q(B('كتبت `display: flex` على `<section>`، ففي داخله `<ul>` فيها خمسة عناصر ما زالت تحت بعضها. لماذا؟', 'You wrote `display: flex` on a `<section>`. In it is a `<ul>` with five points, and they still stand below each other. Why?'), [
      B('الأب يرتّب أبناءه المباشرين فقط', 'a parent arranges only its own children'),
      B('القوائم لا تقبل فلِكس بأي شكل', 'lists do not take flexbox in any form'),
      B('ينقص `flex: 1` على كل عنصر', 'each point still needs a `flex: 1`'),
      B('الصفحة تحتاج إلى عرض أكبر', 'the page has to be wider')
    ], B('ابنه هو `<ul>` وحدها. اكتب `display: flex` عليها هي.', 'Its only child is the `<ul>`. Write the `display: flex` on that one.')),
    Q(B('لماذا `gap` أفضل من `margin-right` على كل ابن؟', 'Why is a `gap` better than a `margin-right` on each child?'), [
      B('لا فراغ بعد الأخير، وتعمل بالاتجاهين', 'no space after the last, and in both directions'),
      B('لأنها أسرع في الرسم على الهواتف القديمة', 'because it is drawn faster on old phones'),
      B('لأنها تقبل قيماً أكبر من الهامش', 'because it takes larger values than a margin'),
      B('لأن الهوامش لا تعمل في فلِكس', 'because margins do not work in flexbox')
    ], B('الهامش يترك فراغاً بعد آخر عنصر، وجهته لا تدور مع العربية.', 'A margin leaves space after the last one, and its side does not turn with Arabic.')),
    Q(B('اسم طويل داخل ابن عليه `flex: 1` يدفع السعر خارج البطاقة، مع أن للاسم `overflow: hidden`. ما السطر الناقص؟', 'A long name inside a child with `flex: 1` pushes the price out of the card, though the name has `overflow: hidden`. Which line is missing?'), [
      B('‏`min-width: 0` على الابن', '`min-width: 0` on the child'),
      B('‏`width: 100%` على الاسم', '`width: 100%` on the name'),
      B('‏`flex-wrap: wrap` على البطاقة', '`flex-wrap: wrap` on the card'),
      B('‏`z-index: 1` على السعر', '`z-index: 1` on the price')
    ], B('الابن لا يصغر عن أطول كلمة فيه حتى تسمح له.', 'A child does not get smaller than its longest word until you let it.')),
    Q(B('تريد عمودين متساويين مهما كان كلامهما. ماذا تكتب على كل منهما؟', 'You want two equal columns, whatever words are in them. What do you write on each?'), [
      '`flex: 1`',
      '`flex: 1 1 auto`',
      '`flex: none`',
      '`flex-shrink: 1`'
    ], B('تبدأ من صفر ثم تقسم كل العرض. و`auto` تبدأ من طول الكلام.', 'It starts from zero and shares the whole width. And `auto` starts from the length of the words.')),
    Q(B('زميلك رتّب الأزرار بـ`order`، فصار الشكل صحيحاً. ما المشكلة؟', 'A colleague put the buttons in order with `order`, and now it looks right. What is the problem?'), [
      B('‏Tab والقارئ يتبعان ترتيب الكود', 'Tab and the reader follow the code'),
      B('‏`order` لا تعمل مع أكثر من عنصرين', '`order` does not work with more than two'),
      B('الأزرار تفقد لونها عند المرور عليها', 'the buttons lose their colour under the mouse'),
      B('الصفحة تصير أبطأ في الهاتف', 'the page is slower on a phone')
    ], B('ما يُرى غير ما يُقرأ، فيقفز التركيز. أصلح الترتيب في HTML.', 'What is seen is not what is read, and the focus jumps. Repair the order in the HTML.')),
    O(B('أبناء لا يصطفون كما تريد. رتّب الفحص:', 'The children do not stand as you want. Put the checks in order.'), [
      B('هل `display: flex` على أبيهم المباشر؟', 'is the `display: flex` on their own parent?'),
      B('في أي اتجاه المحور الرئيسي؟', 'in which direction does the main axis go?'),
      B('هل بقي فراغ يُقسم أصلاً؟', 'is there any space left to share?'),
      B('من يكبر ومن يصغر من الأبناء؟', 'which of the children grow or shrink?')
    ], B('الأب أولاً، ثم الاتجاه، ثم المكان، ثم الأبناء.', 'The parent first, and then the direction, the room, and the children.'))
  ]
};
