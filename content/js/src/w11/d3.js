// JavaScript week 11, day 3 — out of the line: a corner mark with relative and absolute, sticky and fixed, which one is on top, what runs out of a box, pictures that fill a shape.
// Checked 2027-01-02 in Edge; the places are measured on the page, and what is on top with document.elementFromPoint.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('فوق الصفحة: لاصق وطبقات وصور', 'On top of the page: what sticks, layers, and pictures'),
  goal: B('تضع شيئاً على زاوية شيء، وتجعل الرأس وعناوين الجدول تلتصق، وتفهم لماذا لا ينفع رقم أكبر، وتجد ما يوسّع الصفحة، وتضع صوراً بكل شكل في بطاقات متساوية.',
        'You put one thing on the corner of another, let a page\'s top and a table\'s headings stick, understand why a larger number does not help, find what makes a page too wide, and put pictures of every shape into equal cards.'),
  learn: [
    L(B('شيء فوق زاوية شيء', 'One thing on the corner of another'),
      B('كل عنصر له مكان في الصف. أحياناً تريد شيئاً **فوق** غيره: كلمة «جديد» على زاوية الصورة، وعدد على أيقونة السلة.\n\n```css\n.card { position: relative; }\n.new  { position: absolute; inset-block-start: 8px; inset-inline-end: 8px; }\n```\n\nسطران يعملان معاً دائماً:\n\n- **‏`absolute` على الصغير:** يخرج من الصف، ولا يحجز مكاناً. ما بعده يصعد كأنه غير موجود.\n- **‏`relative` على الكبير:** «قِس المسافة من حوافي أنا».\n\nوأين يقيس إن نسيت `relative`؟ يصعد من أب إلى أب حتى يجد واحداً له `position`، فإن لم يجد قاس **من الصفحة كلها**. هكذا تطير كلمة «جديد» إلى أعلى الشاشة.\n\n**الجهات:** ‏`top` و`bottom` و`left` و`right`. وللصفحتين العربية والإنجليزية: `inset-block-start` (الأعلى) و`inset-inline-end` (آخر السطر). ولتغطية الأب كله:\n\n```css\n.cover { position: absolute; inset: 0; }\n```\n\n| القيمة | هل يبقى مكانه في الصف؟ | يقيس من |\n|---|---|---|\n| `static` (الأصل) | نعم | لا يتحرك |\n| `relative` | **نعم** | مكانه هو |\n| `absolute` | لا | أقرب أب له `position` |\n\n**ولا تبنِ صفحة بـ`absolute`.** كل رقم فيها صحيح لطول كلام واحد. للصفحة فلِكس وشبكة، و`absolute` لما يجلس **على** شيء.',
        'Each element has its place in the line. Sometimes you want one thing **on** another: the word “new” on the corner of a picture, a number on the icon of the basket.\n\n```css\n.card { position: relative; }\n.new  { position: absolute; inset-block-start: 8px; inset-inline-end: 8px; }\n```\n\nTwo lines that always work together:\n\n- **`absolute` on the small one:** it leaves the line, and keeps no place. What follows moves up as if it were not there.\n- **`relative` on the large one:** “measure from my edges”.\n\nAnd where does it measure from if you forget the `relative`? It goes up from parent to parent until it finds one with a `position`, and if there is none, it measures **from the whole page**. That is how the word “new” flies to the top of the screen.\n\n**The sides:** `top`, `bottom`, `left`, `right`. And for a page in Arabic and in English: `inset-block-start` (the top) and `inset-inline-end` (the end of the line). To cover the whole parent:\n\n```css\n.cover { position: absolute; inset: 0; }\n```\n\n| The value | Does it keep its place in the line? | It measures from |\n|---|---|---|\n| `static` (the default) | yes | it does not move |\n| `relative` | **yes** | its own place |\n| `absolute` | no | the nearest parent with a `position` |\n\n**And do not build a page with `absolute`.** Each of its numbers is right for one length of words. A page is made with flexbox and grid, and `absolute` is for what sits **on** something.'),
      `<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 40px 0 0 40px; }
  .card { width: 160px; height: 70px; background: #f3e9dc; margin-bottom: 12px; padding: 8px; }
  .good { position: relative; }
  .new { position: absolute; top: 6px; right: 6px; background: #704214; color: white; padding: 0 6px; }
</style>
<div class="card good"><b>Decaf</b><span class="new">new</span></div>
<div class="card bad"><b>House</b><span class="new">lost</span></div>

<script>
  const r = el => el.getBoundingClientRect();
  for (const card of document.querySelectorAll(".card")) {
    const mark = card.querySelector(".new"), c = r(card), m = r(mark);
    const inside = m.left >= c.left && m.right <= c.right && m.top >= c.top && m.bottom <= c.bottom;
    console.log(mark.textContent.padEnd(4), inside ? "sits on its card" : "left its card", "| measured from:", mark.offsetParent.className || mark.offsetParent.tagName);
  }
</script>`,
      B('بنيت نافذة بأرقام `top: 340px`، وكانت مضبوطة. ثم تُرجمت الصفحة فصار العنوان سطرين، وغطى الزر آخر حقل. لا يراه إلا من جرّب اللغة الثانية.', 'You built a window with numbers like `top: 340px`, and it was exact. Then the page was translated, the title took two lines, and the button covered the last field. Only those who try the second language see it.'), { run: 'html' }),
    L(B('يلتصق، أو يثبت على الشاشة', 'It sticks, or it is fixed to the screen'),
      B('**‏`sticky`: يمشي مع الصفحة، ثم يقف.**\n\n```css\n.top { position: sticky; top: 0; background: white; }\n```\n\nيبقى في مكانه ويحجزه، فإذا وصل إلى أعلى الشاشة التصق. مناسب لرأس الصفحة، ولعناوين جدول طويل:\n\n```css\nthead th { position: sticky; top: 0; background: var(--panel); }\n```\n\n**لا يلتصق؟** ثلاثة أسباب، بهذا الترتيب:\n\n1. نسيت `top`. بدونها لا يعرف أين يقف.\n2. **أحد آبائه له `overflow`** غير `visible`، فيلتصق داخل ذلك الأب لا بالشاشة.\n3. أبوه المباشر قصير. اللاصق **لا يخرج من أبيه**؛ ينتهي معه.\n\nولا تنسَ الخلفية: بدونها يمر الكلام من تحته وتقرأ الاثنين معاً.\n\n**‏`fixed`: على الشاشة دائماً، خارج الصف:**\n\n```css\n.bar { position: fixed; inset: auto 0 0 0; }\n```\n\nشريط في أسفل الهاتف فيه «اطلب الآن». وهو **يغطي** ما تحته، فأضف حشوة في آخر الصفحة بارتفاعه. وعلى هواتف لها حافة مستديرة أضف `padding-bottom: env(safe-area-inset-bottom)`.\n\n**والشريطان معاً؟** رأس وذيل ملتصقان على هاتف مقلوب يتركان سطرين للقراءة. اختر واحداً.\n\n**والرابط إلى قسم:** ‏`#order` يضع العنوان في أعلى الشاشة **تحت** الرأس اللاصق، فلا يُرى. سطر واحد:\n\n```css\n:target, [id] { scroll-margin-top: 80px; }\n```',
        '**`sticky`: it goes with the page, and then it stops.**\n\n```css\n.top { position: sticky; top: 0; background: white; }\n```\n\nIt keeps its place in the line, and when it comes to the top of the screen it stays there. Good for the top of a page, and for the headings of a long table:\n\n```css\nthead th { position: sticky; top: 0; background: var(--panel); }\n```\n\n**It does not stick?** Three reasons, in this order:\n\n1. You forgot the `top`. Without it, it does not know where to stop.\n2. **One of its parents has an `overflow`** that is not `visible`, so it sticks in that parent and not to the screen.\n3. Its own parent is short. A sticky element **does not leave its parent**; it ends with it.\n\nAnd do not forget the background: without it the words go by below, and you read both at once.\n\n**`fixed`: always on the screen, out of the line:**\n\n```css\n.bar { position: fixed; inset: auto 0 0 0; }\n```\n\nA strip at the bottom of a phone with “Order now”. It **covers** what is below it, so add padding at the end of the page, as high as the strip. And for phones with round corners add `padding-bottom: env(safe-area-inset-bottom)`.\n\n**And both together?** A top and a foot that stick leave two lines to read on a phone that lies on its side. Choose one.\n\n**And a link to a part:** `#order` puts the heading at the top of the screen **behind** the sticky top, where nobody sees it. One line:\n\n```css\n:target, [id] { scroll-margin-top: 80px; }\n```'),
      `<style>
  .view { height: 120px; width: 260px; overflow: auto; border: 1px solid gray; }
  .head { position: sticky; top: 0; background: #f3e9dc; height: 24px; }
  .short { background: #eee; }
  p { margin: 0; height: 200px; }
</style>
<div class="view" id="a"><div class="head">I stick</div><p>orders</p><p>orders</p></div>
<br>
<div class="view" id="b"><div class="short"><div class="head">I stick, but my parent ends</div></div><p>orders</p><p>orders</p></div>
<br>
<div class="view" id="c"><div class="head" style="top: auto">no top</div><p>orders</p><p>orders</p></div>

<script>
  for (const view of document.querySelectorAll(".view")) {
    view.scrollTop = 150;
    const gap = view.querySelector(".head").getBoundingClientRect().top - view.getBoundingClientRect().top - view.clientTop;
    console.log(view.id, "after scrolling 150:", gap === 0 ? "still at the top" : "gone with the page");
  }
</script>`,
      B('وضع أحدهم `overflow-x: hidden` على `main` ليخفي شيئاً خارجاً من الصفحة، فتوقف الرأس اللاصق في كل الموقع. لا أحد ربط بين الأمرين. إن أردت القص بلا هذا الأثر فاكتب `overflow-x: clip`.', 'Somebody put an `overflow-x: hidden` on `main` to hide something that ran out of the page, and the sticky top of the whole site stopped sticking. Nobody connected the two. To cut without this effect, write `overflow-x: clip`.'), { run: 'html' }),
    L(B('من فوق من؟', 'Who is on top of whom?'),
      B('شيئان في المكان نفسه. من يُرى؟ الأصل بسيط: **ما يأتي بعده في الكود فوق ما قبله**، وما له `position` فوق ما ليس له.\n\nولتغيير ذلك `z-index`، رقم أكبر يعني أقرب إلى العين:\n\n```css\n.menu { position: absolute; z-index: 10; }\n```\n\nلا يعمل إلا على ما له `position`، أو على ابن فلِكس أو شبكة.\n\n**ثم يأتي اليوم الذي تكتب فيه `z-index: 99999` ولا ينفع.** السبب: **المجموعات** (stacking contexts). بعض العناصر تصير مجموعة مغلقة، وأرقام ما في داخلها تُقارن **داخلها فقط**:\n\n```text\npage\n├─ header   z 1      a group of its own\n│   └─ menu z 99999  only inside the header\n└─ card     z 2      on top of the whole header, and of its menu\n```\n\nمثل المدن: الشقة 99 في مبنى من طابق واحد لا ترى ما فوق المبنى المجاور.\n\n**ما الذي يصنع مجموعة؟**\n\n- ‏`position` مع `z-index` فيه رقم، و`fixed` و`sticky` دائماً.\n- ‏`opacity` أقل من 1، و`transform`، و`filter`.\n- ‏`isolation: isolate`: مجموعة عن قصد.\n\n**فابحث عن الأب** لا عن رقم أكبر. ثم اتفق على سلّم قصير في المتغيرات:\n\n```css\n:root { --z-sticky: 10; --z-menu: 20; --z-message: 30; }\n```\n\n**وللنوافذ والقوائم** عنصران جاهزان في HTML: ‏`<dialog>` وخاصية `popover`. يضعهما المتصفح فوق كل شيء بلا أي `z-index`. الأسبوع القادم.',
        'Two things are in the same place. Which one is seen? The start is simple: **what comes later in the code is on top of what comes before**, and what has a `position` is on top of what has none.\n\nTo change that there is `z-index`, where a larger number is nearer to the eye:\n\n```css\n.menu { position: absolute; z-index: 10; }\n```\n\nIt works only on what has a `position`, or on a child of a flex or a grid.\n\n**And then comes the day when you write `z-index: 99999` and it does not help.** The reason is **groups** (stacking contexts). Some elements become a closed group, and the numbers in them are compared **only inside**:\n\n```text\npage\n├─ header   z 1      a group of its own\n│   └─ menu z 99999  only inside the header\n└─ card     z 2      on top of the whole header, and of its menu\n```\n\nIt is like houses: flat 99 in a house with one floor does not look over the house next to it.\n\n**What makes a group?**\n\n- A `position` with a number as its `z-index`, and `fixed` and `sticky` always.\n- An `opacity` below 1, a `transform`, a `filter`.\n- `isolation: isolate`: a group made on purpose.\n\n**So look for the parent**, and not for a larger number. Then agree on a short scale in variables:\n\n```css\n:root { --z-sticky: 10; --z-menu: 20; --z-message: 30; }\n```\n\n**And for windows and menus** HTML has two things ready: `<dialog>` and the attribute `popover`. The browser puts them on top of everything, with no `z-index` at all. That is next week.'),
      `<style>
  .stage { position: relative; height: 90px; width: 240px; }
  .head { position: absolute; inset: 0 0 auto 0; height: 30px; background: #f3e9dc; z-index: 1; }
  .menu { position: absolute; top: 20px; left: 10px; width: 120px; height: 50px; background: #704214; color: white; z-index: 99999; }
  .card { position: absolute; top: 34px; left: 40px; width: 180px; height: 50px; background: #cfe3d8; z-index: 2; }
</style>
<div class="stage"><div class="head">top<div class="menu">menu</div></div><div class="card">card</div></div>

<script>
  const head = document.querySelector(".head"), menu = document.querySelector(".menu"), b = menu.getBoundingClientRect();
  const seen = () => document.elementFromPoint(b.left + 60, b.top + 30).className;
  console.log("menu 99999, card 2  ->", seen(), "is on top");
  head.style.zIndex = "auto";
  console.log("the top is no group ->", seen(), "is on top");
  head.style.opacity = "0.99";
  console.log("opacity 0.99        ->", seen(), "is on top");
</script>`,
      B('أضاف زميلك ظهوراً هادئاً بـ`opacity` لرأس الصفحة، فاختفت القائمة المنسدلة خلف الصورة. لم يلمس القائمة، ولا أي `z-index`. ‏`opacity: 0.99` صنعت مجموعة.', 'A colleague let the top of the page come in softly with `opacity`, and the menu that drops down went behind the picture. The menu was not touched, and no `z-index` either. An `opacity: 0.99` made a group.'), { run: 'html' }),
    L(B('ما زاد عن الصندوق', 'What is too much for the box'),
      B('الكلام أكبر من صندوقه. ماذا يحدث؟ خاصية `overflow`:\n\n| القيمة | |\n|---|---|\n| `visible` (الأصل) | يخرج ويقع على غيره |\n| `hidden` | يُقص. ولا يصل إليه أحد |\n| `auto` | شريط تمرير **عند الحاجة** |\n| `scroll` | شريط دائماً |\n| `clip` | يُقص، ولا يصير الصندوق قابلاً للتمرير |\n\n**أكثر ما تحتاجه: جدول واسع على هاتف.** لا تصغّر الخط. ضع الجدول في صندوق يتمرر وحده:\n\n```html\n<div class="scroll" tabindex="0" role="region" aria-labelledby="t1">\n  <table>…</table>\n</div>\n```\n\n```css\n.scroll { overflow-x: auto; }\n```\n\n‏`tabindex="0"` ليصل إليه من يستخدم لوحة المفاتيح ويحركه بالأسهم، والاسم ليعرف القارئ أين هو.\n\n**كيف تجد ما يوسّع صفحتك؟** الصفحة تتحرك إلى الجانب ولا تعرف من السبب. الصق هذا في الكونسول:\n\n```js\n[...document.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > innerWidth + 1)\n```\n\nثم اصعد إلى أول واحد ليس أبوه في القائمة.\n\n**ولا تعالجها بـ`overflow-x: hidden` على `body`.** تخفي العرَض: الزر الخارج ما زال خارجاً، والآن لا يصل إليه أحد.\n\n**وصندوق داخله صندوق يتمرر:** نافذة مفتوحة، يصل التمرير فيها إلى آخره فتبدأ الصفحة خلفها بالحركة. ‏`overscroll-behavior: contain` توقف ذلك.',
        'The words are larger than their box. What happens? The property `overflow`:\n\n| The value | |\n|---|---|\n| `visible` (the default) | it runs out, onto others |\n| `hidden` | it is cut off. And nobody can get to it |\n| `auto` | a scroll bar **when it is needed** |\n| `scroll` | always a bar |\n| `clip` | it is cut off, and the box does not become one that scrolls |\n\n**What you need most: a wide table on a phone.** Do not make the letters smaller. Put the table into a box that scrolls by itself:\n\n```html\n<div class="scroll" tabindex="0" role="region" aria-labelledby="t1">\n  <table>…</table>\n</div>\n```\n\n```css\n.scroll { overflow-x: auto; }\n```\n\nThe `tabindex="0"` lets those with a keyboard get to it and move it with the arrows, and the name tells a reader where they are.\n\n**How do you find what makes your page wider?** The page moves sideways, and you do not know why. Paste this into the console:\n\n```js\n[...document.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > innerWidth + 1)\n```\n\nThen go up to the first one whose parent is not in the list.\n\n**And do not cure it with `overflow-x: hidden` on the `body`.** That hides the sign: the button that ran out is still out, and now nobody can get to it.\n\n**A box that scrolls in a page that scrolls:** in an open window you come to the end, and the page behind it begins to move. `overscroll-behavior: contain` stops that.'),
      `<style>
  * { box-sizing: border-box; }
  .phone { width: 240px; border: 1px solid gray; margin-bottom: 10px; }
  table { border-collapse: collapse; white-space: nowrap; }
  td { padding: 4px 12px; border-bottom: 1px solid gray; }
  .scroll { overflow-x: auto; }
</style>
<div class="phone" id="a"><table><tr><td>1041</td><td>Yirgacheffe, 3 bags</td><td>Airport</td><td>90 SAR</td></tr></table></div>
<div class="phone" id="b"><div class="scroll" tabindex="0"><table><tr><td>1041</td><td>Yirgacheffe, 3 bags</td><td>Airport</td><td>90 SAR</td></tr></table></div></div>

<script>
  for (const phone of document.querySelectorAll(".phone")) {
    const edge = phone.getBoundingClientRect().right;
    const wide = [...phone.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > edge + 1);
    const first = wide.find(el => !wide.includes(el.parentElement));
    const inBox = first.closest(".scroll");
    console.log(phone.id, "| first one that is too wide:", first.tagName.toLowerCase(), "|", inBox ? "it scrolls in its own box" : "it makes the page wider");
  }
</script>`,
      B('كتبت `height: 300px; overflow: hidden` على وصف المنتج ليبدو مرتباً، وفي آخره «يحتوي على مكسرات». لم يقرأها أحد. ما قُص لا يُعرف أنه موجود: استخدم `auto`، أو زر «المزيد».', 'You wrote `height: 300px; overflow: hidden` on the words of a product to look tidy, and the last line said “contains nuts”. Nobody read it. Nobody knows that something was cut: use `auto`, or a button “more”.'), { run: 'html' }),
    L(B('صور مختلفة في بطاقات متساوية', 'Different pictures in equal cards'),
      B('صور المنتجات تأتيك بكل شكل: طويلة وعريضة ومربعة. تريدها في البطاقات **بشكل واحد**، بلا مط:\n\n```css\n.card img {\n  display: block;\n  width: 100%;\n  height: auto;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}\n```\n\n- **‏`aspect-ratio: 4 / 3`**: الارتفاع يتبع العرض بهذه النسبة. والمكان محجوز قبل وصول الصورة، فلا تقفز الصفحة.\n- **‏`height: auto`**: كتبت في HTML ‏`width` و`height` لكل صورة. بدون هذا السطر يبقى ذلك الارتفاع، و**لا تعمل النسبة**.\n- **‏`object-fit`**: كيف تدخل الصورة في مكان ليس على شكلها؟\n\n| القيمة | |\n|---|---|\n| `fill` (الأصل) | **تُمط**. الوجوه تعرض وتقصر |\n| `cover` | تملأ المكان، ويُقص ما زاد |\n| `contain` | تظهر كاملة، ويبقى فراغ |\n\n‏`cover` للصور. و`contain` للشعارات، ولكل ما يضره القص: صورة فيها مقاس أو سعر.\n\n**وما الذي يُقص؟** الأطراف بالتساوي. فإن كان الفنجان في أعلى الصورة:\n\n```css\nobject-position: 50% 20%;\n```\n\n**‏`aspect-ratio` لغير الصور أيضاً:** فيديو (`16 / 9`)، ومربع لخريطة، وبطاقة قبل أن يأتي محتواها.\n\n**وهذا لا يصغّر الملف.** صورة 4000 بكسل تظهر في بطاقة 300 يُنزلها الزائر كاملة. الصور المناسبة لكل شاشة غداً.',
        'Pictures of products come in every shape: tall, wide, square. You want them in the cards **in one shape**, without stretching:\n\n```css\n.card img {\n  display: block;\n  width: 100%;\n  height: auto;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}\n```\n\n- **`aspect-ratio: 4 / 3`**: the height follows the width in this way. And the place is kept before the picture comes, so the page does not jump.\n- **`height: auto`**: in the HTML you wrote a `width` and a `height` for each picture. Without this line that height stays, and **the ratio does not work**.\n- **`object-fit`**: how does a picture go into a place that does not have its shape?\n\n| The value | |\n|---|---|\n| `fill` (the default) | it is **stretched**. Faces get wide and short |\n| `cover` | it fills the place, and what is too much is cut off |\n| `contain` | all of it shows, and some space stays empty |\n\n`cover` is for photos. And `contain` is for logos, and for all that is harmed by cutting: a picture with a size or a price in it.\n\n**And what is cut off?** The edges, equally. If the cup is near the top of the picture:\n\n```css\nobject-position: 50% 20%;\n```\n\n**`aspect-ratio` is not only for pictures:** a video (`16 / 9`), a square for a map, a card before its words come.\n\n**And it does not make the file smaller.** A picture of 4000 pixels that shows in a card of 300 comes down whole. The right picture for each screen is for tomorrow.'),
      `<style>
  img { display: block; width: 150px; aspect-ratio: 3 / 2; margin-bottom: 8px; background: #eee; }
  .cover { object-fit: cover; }
  .contain { object-fit: contain; }
</style>
<img class="fill" alt="a circle, stretched" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='200' preserveAspectRatio='none' viewBox='0 0 100 200'%3E%3Crect width='100' height='200' fill='%23f3e9dc'/%3E%3Ccircle cx='50' cy='100' r='45' fill='%23704214'/%3E%3C/svg%3E">
<img class="cover" alt="a circle, filling its place" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='200' preserveAspectRatio='none' viewBox='0 0 100 200'%3E%3Crect width='100' height='200' fill='%23f3e9dc'/%3E%3Ccircle cx='50' cy='100' r='45' fill='%23704214'/%3E%3C/svg%3E">
<img class="contain" alt="a circle, whole" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='200' preserveAspectRatio='none' viewBox='0 0 100 200'%3E%3Crect width='100' height='200' fill='%23f3e9dc'/%3E%3Ccircle cx='50' cy='100' r='45' fill='%23704214'/%3E%3C/svg%3E">

<script>
  // how much of a picture of 100 x 200 is seen in a place of 150 x 100?
  const place = { w: 150, h: 100 }, picture = { w: 100, h: 200 };
  const cover = Math.max(place.w / picture.w, place.h / picture.h), contain = Math.min(place.w / picture.w, place.h / picture.h);
  console.log("every place is", [...document.images].map(i => \`\${i.offsetWidth} x \${i.offsetHeight}\`).join(", "));
  console.log("cover:   the picture is", picture.w * cover, "x", picture.h * cover, "| cut off:", Math.round((1 - place.h / (picture.h * cover)) * 100) + "%");
  console.log("contain: the picture is", picture.w * contain, "x", picture.h * contain, "| empty:", Math.round((1 - picture.w * contain / place.w) * 100) + "%");
</script>`,
      B('‏`cover` في بطاقة قصّت ثلثي صورة طويلة، وفيها علبتان. ظهرت واحدة، فطلب الناس واحدة بسعر اثنتين. اطلب الصور بشكل البطاقة، أو انظر إلى كل صورة بعد القص.', '`cover` cut two thirds off a tall picture with two boxes in it. One was seen, and people thought they paid for one the price of two. Ask for pictures in the shape of the card, or look at each of them after the cut.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول أضف `position: relative` إلى `.bad`. أين صارت كلمة `lost`؟', 'In the first example add `position: relative` to `.bad`. Where is the word `lost` now?', 'على زاوية بطاقتها.', 'On the corner of its own card.'),
    P('في مثال `sticky` أعطِ `.short` ارتفاع `170px`. ماذا يتغير؟', 'In the example of `sticky` give `.short` a height of `170px`. What changes?', 'يبقى في الأعلى: أبوه لم ينتهِ بعد.', 'It stays at the top: its parent has not ended yet.'),
    P('في مثال الطبقات أعد `opacity` إلى 1، ثم اكتب `transform: translateX(0)`. من فوق؟', 'In the example of the layers set the `opacity` back to 1, and then write `transform: translateX(0)`. Who is on top?', 'البطاقة: `transform` تصنع مجموعة ولو لم تحرك شيئاً.', 'The card: a `transform` makes a group even if it moves nothing.'),
    P('في مثال الجدول اضغط داخل الصندوق الثاني، ثم استخدم السهم الأيمن.', 'In the example of the table press inside the second box, and then use the right arrow.', 'يتحرك الجدول وحده، والصفحة ثابتة.', 'The table moves by itself, and the page stands still.'),
    P('في مثال الصور غيّر النسبة إلى `1 / 2`. كم يُقص من الصورة؟', 'In the example of the pictures change the ratio to `1 / 2`. How much is cut off?', 'لا شيء: المكان على شكل الصورة، والثلاث متشابهة.', 'Nothing: the place has the shape of the picture, and all three look the same.'),
    P('افتح موقعاً على الهاتف وعُدّ السطور المقروءة بين الأشياء الملتصقة.', 'Open a site on a phone, and count the lines that can be read between the things that stick.', 'إن كانت أقل من نصف الشاشة فهذا كثير.', 'If it is less than half of the screen, that is too much.')
  ],
  drills: [
    G('css', B('ضع العدد على زاوية السلة: 6 بكسل من الأعلى، و6 من **آخر السطر**، في الاتجاهين. ولا يتحرك كلام السلة.', 'Put the number on the corner of the basket: 6 pixels from the top, and 6 from the **end of the line**, in both directions. The word of the basket does not move.'),
      `* { box-sizing: border-box; }
.basket { width: 120px; height: 60px; margin: 20px; padding: 20px; background: #f3e9dc; }
.count { background: #704214; color: white; padding: 0 6px; }`,
      `const b = need('.basket'), c = need('.count')
const at = () => { const o = box(b), i = box(c); return { top: i.top - o.top, left: i.left - o.left, right: o.right - i.right } }
let p = at()
near(p.top, 6, 'from the top', 1); near(p.right, 6, 'from the right edge in English', 1)
b.dir = 'rtl'; p = at()
near(p.left, 6, 'from the left edge in Arabic', 1)
expect(css(c, 'position'), 'absolute', 'the position of the number')`,
      [B('الكبير `relative`، والصغير `absolute`.', 'The large one is `relative`, the small one `absolute`.'), B('‏`inset-inline-end: 6px` تدور مع الاتجاه.', '`inset-inline-end: 6px` turns with the direction.')],
      `* { box-sizing: border-box; }
.basket { position: relative; width: 120px; height: 60px; margin: 20px; padding: 20px; background: #f3e9dc; }
.count { position: absolute; top: 6px; inset-inline-end: 6px; background: #704214; color: white; padding: 0 6px; }`, { html: `<div class="basket">Basket<span class="count">3</span></div>`, h: 120 }),
    G('css', B('صندوق الطلبات ارتفاعه 140 ويتمرر وحده. عناوين الجدول تلتصق بأعلاه، ولا يُرى الكلام من خلالها.', 'The box with the orders is 140 high and scrolls by itself. The headings of the table stick to its top, and no words are seen through them.'),
      `table { border-collapse: collapse; width: 100%; }
td, th { height: 30px; padding: 0 8px; text-align: start; }
.orders { border: 1px solid gray; }`,
      `const o = need('.orders'), th = need('th')
near(o.offsetHeight, 140, 'the height of the box', 2.5)
assert(['auto', 'scroll'].includes(css(o, 'overflow-y')), 'the box does not scroll')
o.scrollTop = 100; await wait(50)
expect(o.scrollTop > 50, true, 'the box can be scrolled')
near(box(th).top - box(o).top, 1, 'the headings from the top of the box after scrolling', 1.5)
assert(!['rgba(0, 0, 0, 0)', 'transparent'].includes(css(th, 'background-color')), 'the headings have no background')`,
      [B('على الصندوق: ارتفاع و`overflow: auto`.', 'On the box: a height and `overflow: auto`.'), B('على `th`: ‏`position: sticky; top: 0;` وخلفية.', 'On the `th`: `position: sticky; top: 0;` and a background.')],
      `table { border-collapse: collapse; width: 100%; }
td, th { height: 30px; padding: 0 8px; text-align: start; }
.orders { height: 140px; overflow: auto; border: 1px solid gray; }
th { position: sticky; top: 0; background: #f3e9dc; }`, { html: `<div class="orders" tabindex="0">
  <table>
    <thead><tr><th>Order</th><th>SAR</th></tr></thead>
    <tbody><tr><td>1041</td><td>90</td></tr><tr><td>1042</td><td>25</td></tr><tr><td>1043</td><td>150</td></tr><tr><td>1044</td><td>60</td></tr><tr><td>1045</td><td>92</td></tr><tr><td>1046</td><td>30</td></tr><tr><td>1047</td><td>28</td></tr></tbody>
  </table>
</div>`, h: 180, w: 320 }),
    G('css', B('القائمة تختفي خلف البطاقة مع أن رقمها 999. أصلحها **دون** أن تلمس قاعدة `.menu` ولا `.card`.', 'The menu goes behind the card, though its number is 999. Repair it **without** touching the rules of `.menu` or `.card`.'),
      `.stage { position: relative; height: 110px; }
.head { position: absolute; inset: 0 0 auto 0; height: 32px; background: #f3e9dc; z-index: 1; }
.menu { position: absolute; top: 24px; left: 8px; width: 130px; height: 60px; background: #704214; color: white; z-index: 999; }
.card { position: absolute; top: 40px; left: 60px; width: 200px; height: 60px; background: #cfe3d8; z-index: 2; }`,
      `const m = box(need('.menu'))
expect(document.elementFromPoint(m.left + 100, m.top + 40)?.className, 'menu', 'what is seen where the two meet')
expect([css(need('.menu'), 'z-index'), css(need('.card'), 'z-index')], ['999', '2'], 'the numbers of menu and card')
expect(css(need('.card'), 'position'), 'absolute', 'the card')`,
      [B('القائمة محبوسة في مجموعة أبيها، ورقم أبيها 1.', 'The menu is shut in the group of its parent, and its parent has the number 1.'), B('ارفع `.head` فوق 2، أو احذف رقمه.', 'Put `.head` above 2, or take its number away.')],
      `.stage { position: relative; height: 110px; }
.head { position: absolute; inset: 0 0 auto 0; height: 32px; background: #f3e9dc; z-index: 10; }
.menu { position: absolute; top: 24px; left: 8px; width: 130px; height: 60px; background: #704214; color: white; z-index: 999; }
.card { position: absolute; top: 40px; left: 60px; width: 200px; height: 60px; background: #cfe3d8; z-index: 2; }`, { html: `<div class="stage">
  <div class="head">Mokha<div class="menu">Prices<br>Order</div></div>
  <div class="card">Decaf</div>
</div>`, h: 140 }),
    G('css', B('كل الصور بعرض بطاقتها وبنسبة 4 إلى 3، بلا مط ولا فراغ. والشعار وحده يظهر **كاملاً**.', 'All pictures are as wide as their card, 4 to 3, not stretched and with no empty space. Only the logo shows **whole**.'),
      `* { box-sizing: border-box; }
.cards { display: grid; grid-template-columns: repeat(3, 120px); gap: 12px; }
img { background: #eee; }`,
      `for (const i of $$('img')) { near(box(i).width, 120, i.className + ' is wide', 1); near(box(i).height, 90, i.className + ' is high', 1) }
expect($$('img').map(i => css(i, 'object-fit')), ['cover', 'cover', 'contain'], 'how the three fill their place')`,
      [B('على `img`: ‏`width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover;`.', 'On the `img`: `width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover;`.'), B('للشعار قاعدة بعدها: ‏`object-fit: contain`.', 'For the logo a rule after it: `object-fit: contain`.')],
      `* { box-sizing: border-box; }
.cards { display: grid; grid-template-columns: repeat(3, 120px); gap: 12px; }
img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; background: #eee; }
.logo { object-fit: contain; }`, { html: `<div class="cards">
  <div><img class="tall" alt="a tall photo" width="60" height="160" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='160'%3E%3Ccircle cx='30' cy='80' r='25' fill='%23704214'/%3E%3C/svg%3E"></div>
  <div><img class="wide" alt="a wide photo" width="200" height="60" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60'%3E%3Ccircle cx='100' cy='30' r='25' fill='%23704214'/%3E%3C/svg%3E"></div>
  <div><img class="logo" alt="Mokha" width="160" height="160" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Ccircle cx='80' cy='80' r='75' fill='%23704214'/%3E%3C/svg%3E"></div>
</div>`, h: 150, w: 420 }),
    D(B('اكتب `fit(place, picture, how)` التي تحسب مقاس الصورة داخل مكانها. `how` إما `\'cover\'` أو `\'contain\'`. أعد `{ w, h }`.', 'Write `fit(place, picture, how)`, which works out the size of a picture in its place. `how` is `\'cover\'` or `\'contain\'`. Return `{ w, h }`.'),
      `function fit(place, picture, how) {
  return { w: place.w, h: place.h };
}`,
      { test: `expect(fit({ w: 150, h: 100 }, { w: 100, h: 200 }, 'cover'), { w: 150, h: 300 }, 'cover, a tall picture')
expect(fit({ w: 150, h: 100 }, { w: 100, h: 200 }, 'contain'), { w: 50, h: 100 }, 'contain, a tall picture')
expect(fit({ w: 200, h: 200 }, { w: 400, h: 100 }, 'cover'), { w: 800, h: 200 }, 'cover, a wide picture')
expect(fit({ w: 200, h: 200 }, { w: 400, h: 100 }, 'contain'), { w: 200, h: 50 }, 'contain, a wide picture')` },
      [B('احسب نسبتين: العرض على العرض، والارتفاع على الارتفاع.', 'Work out two scales: width by width, and height by height.'), B('‏`cover` تأخذ الأكبر، و`contain` الأصغر.', '`cover` takes the larger, and `contain` the smaller.')],
      `function fit(place, picture, how) {
  const scales = [place.w / picture.w, place.h / picture.h];
  const scale = how === 'cover' ? Math.max(...scales) : Math.min(...scales);
  return { w: picture.w * scale, h: picture.h * scale };
}`)
  ],
  code: [
    C(B('طبقات وتمرير وصور', 'Layers, scrolling and pictures'), `:root { --z-sticky: 10; --z-menu: 20; --z-message: 30; }   /* one short scale */

.top { position: sticky; top: 0; z-index: var(--z-sticky); background: var(--page); }
[id] { scroll-margin-top: 80px; }                  /* links to a part stop below the top */

.card { position: relative; }
.card .new { position: absolute; inset-block-start: 8px; inset-inline-end: 8px; }

.scroll { overflow-x: auto; overscroll-behavior: contain; }   /* around a wide table */
.scroll thead th { background: var(--panel); }

.card img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;          /* contain for logos */
}`, { show: 1, lang: 'css' })
  ],
  words: [
    W('position', 'طريقة وضع العنصر', 'how an element is placed: in the line or out of it', 'Its position is absolute.'),
    W('sticky', 'يلتصق عند التمرير', 'it stops at the edge when you scroll', 'The table has a sticky heading.'),
    W('fixed', 'ثابت على الشاشة', 'it stays on the screen all the time', 'The order bar is fixed at the bottom.'),
    W('z-index', 'رقم الطبقة', 'a number that says what is on top', 'A larger z-index did not help.'),
    W('stacking context', 'مجموعة طبقات مغلقة', 'a group whose numbers count only inside it', 'The header makes a stacking context.'),
    W('overflow', 'ما زاد عن الصندوق', 'what does not fit into its box', 'The overflow of the table scrolls.')
  ],
  read: [
    R('MDN: Positioning', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Positioning', 'كل القيم على صفحة واحدة تتغير أمامك خطوة بعد خطوة.', 'All values on one page that changes before you, step by step.'),
    R('MDN: Stacking context', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context', 'القائمة الكاملة لما يصنع مجموعة، مع شجرة مرقّمة.', 'The whole list of what makes a group, with a tree that has numbers.')
  ],
  challenge: B('افتح موقعاً فيه قائمة تنسدل فوق الصفحة. من `Elements` ابحث عن رقم `z-index` لها ولآبائها، وارسم الشجرة كما في الدرس. ثم أجب: لو زاد رقم القائمة عشرة أضعاف، هل سيتغير شيء؟',
        'Open a site with a menu that drops down over the page. In `Elements` find its `z-index` and those of its parents, and draw the tree as in the lesson. Then answer: if the number of the menu were ten times larger, would anything change?'),
  quiz: [
    T(B('عنصر عليه `position: absolute`، وليس لأي من آبائه `position`. من أين تُقاس مسافته: اكتب كلمة `page` أو `parent`.', 'An element has `position: absolute`, and none of its parents has a `position`. From where is it measured: write `page` or `parent`.'), ['page', 'the page'], B('يصعد من أب إلى أب فلا يجد من يقيس منه، فيقيس من الصفحة.', 'It goes up from parent to parent, finds nobody to measure from, and takes the page.'), {}),
    T(B('اكتب السطر القصير الذي يجعل عنصراً `absolute` يغطي أباه كله من الجهات الأربع.', 'Write the short line that lets an `absolute` element cover its whole parent on all four sides.'), ['inset: 0', 'inset: 0;', 'inset:0', 'inset:0;'], B('هي `top` و`right` و`bottom` و`left` معاً، كلها صفر.', 'It is `top`, `right`, `bottom` and `left` in one, all zero.'), {}),
    T(B('صورة في مكان عرضه 320، وعليها `aspect-ratio: 16 / 9`. كم ارتفاعها؟', 'A picture is in a place that is 320 wide, with `aspect-ratio: 16 / 9`. How high is it?'), ['180', '180px'], B('‏320 ÷ 16 × 9. والمكان محجوز قبل أن تصل الصورة.', '320 ÷ 16 × 9. And the place is kept before the picture comes.'), {}),
    Q(B('كتبت `position: sticky` على الرأس، وما زال يختفي مع التمرير. ما أول شيء تفحصه؟', 'You wrote `position: sticky` on the top of the page, and it still goes away when you scroll. What do you check first?'), [
      B('هل كتبت `top: 0`؟', 'is there a `top: 0`?'),
      B('هل له `z-index` كبير؟', 'is there a large `z-index`?'),
      B('هل الصفحة بالعربية؟', 'is the page in Arabic?'),
      B('هل هو داخل `<header>`؟', 'is it in a `<header>`?')
    ], B('بلا جهة لا يعرف أين يقف. ثم ابحث عن أب له `overflow`.', 'Without a side it does not know where to stop. Then look for a parent with an `overflow`.')),
    Q(B('قائمة رقمها 9999 تظهر خلف بطاقة رقمها 2. ما السبب الأغلب؟', 'A menu with the number 9999 shows behind a card with the number 2. What is the most likely reason?'), [
      B('أبوها مجموعة رقمها أقل من 2', 'its parent is a group below 2'),
      B('الرقم أكبر من الحد الذي يقبله المتصفح', 'the number is above what a browser takes'),
      B('البطاقة جاءت بعدها في الكود', 'the card comes later in the code'),
      B('القائمة ليس لها لون خلفية', 'the menu has no background colour')
    ], B('الأرقام تُقارن داخل المجموعة الواحدة فقط. فاصعد إلى الأب.', 'Numbers are compared only inside one group. So go up to the parent.')),
    Q(B('الصفحة تتحرك إلى الجانب على الهاتف، فاقترح أحدهم `overflow-x: hidden` على `body`. لماذا ترفض؟', 'On a phone the page moves sideways, and somebody suggests `overflow-x: hidden` on the `body`. Why do you say no?'), [
      B('ما خرج يبقى خارجاً ولا يُوصل إليه', 'what ran out stays out, and is lost'),
      B('لأن `body` لا تقبل هذه الخاصية أبداً', 'because the `body` never takes that property'),
      B('لأن الصفحة لن تتحرك إلى الأسفل أيضاً', 'because the page will not move down either'),
      B('لأنها تعمل على الهاتف فقط', 'because it only works on phones')
    ], B('ابحث عن العنصر العريض وأصلحه هو. وقد يكون الخارج زراً مهماً.', 'Find the wide element and repair that one. What ran out may be an important button.')),
    Q(B('صور موظفين بمقاسات مختلفة في مربعات متساوية. أي سطر لا يشوه الوجوه ولا يترك فراغاً؟', 'Photos of the staff come in different sizes, for equal squares. Which line bends no face and leaves no space?'), [
      '`object-fit: cover`',
      '`object-fit: fill`',
      '`object-fit: contain`',
      '`height: 100%`'
    ], B('تملأ المربع وتقص الأطراف. واضبط `object-position` إن قُص الرأس.', 'It fills the square and cuts the edges. Set the `object-position` if a head is cut off.')),
    Q(B('جدول من ثمانية أعمدة على هاتف. ما أفضل بداية؟', 'A table with eight columns on a phone. What is the best start?'), [
      B('صندوق يتمرر حوله', 'a box around it that scrolls'),
      B('خط بحجم 9 بكسل', 'letters of 9 pixels'),
      B('‏`overflow: hidden` عليه', 'an `overflow: hidden` on it'),
      B('صورة للجدول', 'a picture of the table')
    ], B('تبقى الأرقام مقروءة، والصفحة ثابتة، والجدول وحده يتحرك.', 'The numbers can be read, the page stands still, and only the table moves.')),
    O(B('عنصر لا يظهر فوق غيره كما تريد. رتّب البحث:', 'An element does not show on top as you want. Put the search in order.'), [
      B('هل له `position` أصلاً؟', 'does it have a `position` at all?'),
      B('ما رقمه ورقم منافسه؟', 'what are its number and the other one\'s?'),
      B('أي أب له صنع مجموعة؟', 'which parent of it makes a group?'),
      B('أغيّر رقم ذلك الأب', 'I change the number of that parent')
    ], B('الرقم لا يعمل بلا `position`، ولا يخرج من مجموعته.', 'A number does not work without a `position`, and does not leave its group.'))
  ]
};
