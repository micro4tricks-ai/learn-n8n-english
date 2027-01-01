// JavaScript week 10, day 3 — every element is a box: padding, border and margin, border-box, margins that fall into each other, block and inline, units, a scale of spaces, and sides that turn with the direction.
// Checked 2027-01-02 in Edge: every number in the lessons is measured on the page by the example.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كل شيء صندوق', 'Everything is a box'),
  goal: B('تحسب مكان أي عنصر على الشاشة قبل أن تراه، وتعرف من أين جاءت كل مسافة، وتكتب ملفاً واحداً للعربية والإنجليزية.',
        'Work out the place of any element before you see it, know where each space comes from, and write one file for Arabic and English.'),
  learn: [
    L(B('كل شيء صندوق', 'Everything is a box'),
      B('ضع هذا السطر في أي صفحة، وسترى ما يراه المتصفح:\n\n```css\n* { outline: 1px solid red; }\n```\n\nكل عنصر صندوق من أربع طبقات، من الداخل إلى الخارج:\n\n| الطبقة | ما هي؟ |\n|---|---|\n| المحتوى | الكلام أو الصورة |\n| `padding` | مسافة **داخل** الصندوق. لها لون خلفيته، وتُضغط معه |\n| `border` | الإطار |\n| `margin` | مسافة **خارج** الصندوق، شفافة، تبعد الجيران |\n\n**`padding` أم `margin`؟** اسأل: لو لوّنت خلفية الصندوق، هل أريد اللون في هذه المسافة؟ نعم: `padding`. لا: `margin`.\n\n**وكيف تكتبها؟**\n\n| ما كتبته | المعنى |\n|---|---|\n| `padding: 8px` | الجهات الأربع |\n| `padding: 8px 16px` | فوق وتحت 8، والجانبان 16 |\n| `padding: 1px 2px 3px 4px` | فوق، يمين، تحت، يسار: مع عقارب الساعة |\n| `margin: 0 auto` | في الوسط، إن كان للصندوق عرض |\n\nوفي F12، اسم العنصر في `Elements` يلوّن الطبقات فوق الصفحة، وفي `Computed` رسم الصندوق بأرقامه. انظر إليه قبل أن تغيّر رقماً.',
        'Put this line into any page, and you see what the browser sees:\n\n```css\n* { outline: 1px solid red; }\n```\n\nEach element is a box with four layers, from the inside to the outside:\n\n| The layer | What is it? |\n|---|---|\n| The content | the words or the picture |\n| `padding` | space **inside** the box. It has the colour of the background, and it is pressed with it |\n| `border` | the line around |\n| `margin` | space **outside** the box, clear, that keeps neighbours away |\n\n**`padding` or `margin`?** Ask: if I gave the box a background, would I want the colour in this space? Yes: `padding`. No: `margin`.\n\n**And how do you write it?**\n\n| What you wrote | What it means |\n|---|---|\n| `padding: 8px` | all four sides |\n| `padding: 8px 16px` | 8 above and below, 16 at the sides |\n| `padding: 1px 2px 3px 4px` | top, right, bottom, left: like the hands of a clock |\n| `margin: 0 auto` | in the middle, if the box has a width |\n\nIn F12 the name of an element in `Elements` paints its layers over the page, and `Computed` has a drawing of the box with its numbers. Look at it before you change a number.'),
      `<style>
  .card { width: 200px; padding: 16px; border: 4px solid #704214; margin: 24px; background: #f3e9dc; }
</style>
<div class="card">House blend</div>
<div class="card">Yirgacheffe</div>

<script>
  const card = document.querySelector(".card"), s = getComputedStyle(card);
  const px = name => parseFloat(s[name]);
  console.log("you wrote width:", s.width);
  console.log("it takes on the screen:", card.getBoundingClientRect().width);
  console.log("=", px("width"), "+ 2 x", px("paddingLeft"), "+ 2 x", px("borderLeftWidth"));
  const [a, b] = [...document.querySelectorAll(".card")].map(c => c.getBoundingClientRect());
  console.log("between the two cards:", b.top - a.bottom, "and not", 24 + 24);
</script>`,
      B('شيئان غريبان هنا: كتبت 200 فصار 240، وبين البطاقتين 24 لا 48. ليسا خطأ. كلاهما قاعدة، والدرسان القادمان عنهما.', 'Two strange things here: you wrote 200 and it is 240, and between the cards there is 24 and not 48. Neither is a fault. Both are rules, and the next two lessons are about them.'), { run: 'html' }),
    L(B('العرض الذي تقصده', 'The width that you mean'),
      B('كتبت `width: 200px` فأخذ الصندوق 240. لأن `width` تعني عرض **المحتوى** وحده، والحشوة والإطار يُضافان.\n\nهكذا كانت القاعدة منذ البداية، ولا أحد يفكر بهذه الطريقة. والحل سطر واحد تجده في أول كل مشروع:\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\n```\n\nالآن `width` هي العرض **كله**: المحتوى والحشوة والإطار. والهامش (`margin`) يبقى خارجه.\n\n| | `content-box` (الافتراضي) | `border-box` |\n|---|---|---|\n| `width: 200px` | محتوى 200، والصندوق 240 | الصندوق 200، والمحتوى 160 |\n| `width: 100%` مع حشوة | **يخرج من الصفحة** | يملأ مكانه تماماً |\n\nالسطر الأخير هو سبب أشهر مشكلة على الهاتف: شريط تمرير إلى الجانب، وصفحة تتحرك تحت الإصبع.\n\n**وكلمة عن الارتفاع:** لا تكتب `height` لصندوق فيه كلام. الكلام يطول، أو يكبّره الزائر، فيخرج من الصندوق ويقع على ما تحته. اتركه يكبر وحده، أو اكتب `min-height`: «هذا على الأقل».\n\n**و`max-width` صديقتك:** ‏`max-width: 600px` تعني «لا أعرض من 600»، وعلى الهاتف يصغر وحده.',
        'You wrote `width: 200px` and the box took 240. That is because `width` means the width of the **content** alone, and padding and border are added.\n\nIt was like this from the beginning, and nobody thinks that way. One line puts it right, and you find it at the start of every project:\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\n```\n\nNow `width` is the **whole** width: content, padding and border. The margin stays outside.\n\n| | `content-box` (if you write nothing) | `border-box` |\n|---|---|---|\n| `width: 200px` | content 200, the box 240 | the box 200, content 160 |\n| `width: 100%` with padding | **goes out of the page** | fills its place exactly |\n\nThe last line is the reason for the best known trouble on phones: a bar to scroll sideways, and a page that moves under the finger.\n\n**A word about the height:** write no `height` for a box with words in it. The words get longer, or the visitor makes them larger, and they run out of the box onto what is below. Let it grow by itself, or write a `min-height`: “this much at least”.\n\n**And `max-width` is your friend:** `max-width: 600px` means “no wider than 600”, and on a phone it gets smaller by itself.'),
      `<style>
  .page { width: 300px; background: #eee; }
  input { width: 100%; padding: 10px; border: 2px solid gray; margin: 0 0 8px; display: block; }
  .old input { box-sizing: content-box; }
  .new input { box-sizing: border-box; }
  .note { height: 40px; width: 140px; background: gold; }
</style>
<div class="page old"><input value="Out of the page"></div>
<div class="page new"><input value="Just right"></div>
<div class="note">Free delivery in Riyadh when your order is 200 SAR or more.</div>
<p>I am below the note.</p>

<script>
  for (const page of document.querySelectorAll(".page")) {
    const inside = page.querySelector("input").getBoundingClientRect().width;
    console.log(page.className.padEnd(9), "page 300, field", inside, inside > 300 ? "<- " + (inside - 300) + " too much" : "");
  }
  const note = document.querySelector(".note");
  console.log("the note is", note.clientHeight, "high, and its words need", note.scrollHeight);
</script>`,
      B('صندوق `.note` ارتفاعه 40 وكلامه يحتاج إلى أكثر، فالكلام يقع فوق الفقرة التي تحته. كتبه أحد بالإنجليزية فاتسع، ثم تُرجم فطال. بدّل `height` إلى `min-height`.', 'The box `.note` is 40 high and its words need more, so they fall on the paragraph below. Somebody wrote it in one language and it fitted, and then it was translated and got longer. Change `height` to `min-height`.'), { run: 'html' }),
    L(B('هوامش يقع بعضها في بعض', 'Margins that fall into each other'),
      B('فقرة هامشها السفلي 24، والتي تحتها هامشها العلوي 24. كم بينهما؟ **24**، لا 48.\n\nالهوامش **العمودية** بين الكتل لا تُجمع: يُؤخذ **الأكبر**. السبب جيد: كل فقرة تقول «أريد مسافة 24 حولي»، ومسافة واحدة ترضي الاثنتين.\n\n| الأول | الثاني | بينهما |\n|---|---|---|\n| 24 | 24 | 24 |\n| 32 | 16 | 32 |\n| 0 | 16 | 16 |\n\n**ويفاجئك أكثر بين الأب وابنه.** ضع `margin-top: 40px` على أول عنوان داخل بطاقة: تنزل **البطاقة كلها** ولا ينزل العنوان داخلها. لا شيء بين حافة الأب وهامش الابن، فيخرج الهامش.\n\n**ما الذي يوقفه؟**\n\n- أي `padding` أو `border` على الأب.\n- أب من نوع `flex` أو `grid` (الأسبوع القادم): هناك لا تقع الهوامش أبداً.\n- ‏`display: flow-root` على الأب: «أنت صندوق مستقل».\n\n**والعادة التي تريحك: اتجاه واحد.** أعطِ المسافة من الأعلى فقط، بين الإخوة:\n\n```css\n.stack > * { margin: 0; }\n.stack > * + * { margin-top: 16px; }\n```\n\n‏`* + *` معناها «كل عنصر قبله أخ». فالأول بلا هامش، والبقية بينها 16 دائماً. لا مسافة زائدة في الأول ولا في الآخر.',
        'A paragraph has a margin of 24 below, and the next one has a margin of 24 above. How much is between them? **24**, and not 48.\n\nMargins **above and below** blocks are not added: the **larger** one is taken. There is a good reason: each paragraph says “I want 24 around me”, and one space makes both happy.\n\n| The first | The second | Between them |\n|---|---|---|\n| 24 | 24 | 24 |\n| 32 | 16 | 32 |\n| 0 | 16 | 16 |\n\n**It surprises you more between a parent and its child.** Put `margin-top: 40px` on the first heading in a card: **the whole card** moves down, and the heading does not move down in it. Nothing stands between the parent\'s edge and the child\'s margin, so the margin goes out.\n\n**What stops it?**\n\n- Any `padding` or `border` on the parent.\n- A parent with `flex` or `grid` (next week): there margins never fall into each other.\n- `display: flow-root` on the parent: “you are a box of your own”.\n\n**And the habit that gives you rest: one direction.** Give the space only from above, and between brothers:\n\n```css\n.stack > * { margin: 0; }\n.stack > * + * { margin-top: 16px; }\n```\n\n`* + *` means “each element with a brother before it”. So the first has no margin, and between the others there are always 16. Nothing extra at the start, and nothing at the end.'),
      `<style>
  body { margin: 0; }
  p { margin: 24px 0; }
  .big { margin-bottom: 32px; }
  .card { background: #f3e9dc; }
  .card h2 { margin: 40px 0 0; }
  .own { display: flow-root; }
</style>
<p class="big">One</p>
<p>Two</p>
<p>Three</p>
<div class="card"><h2>In a plain card</h2></div>
<div class="card own"><h2>In a box of its own</h2></div>

<script>
  const box = el => el.getBoundingClientRect();
  const [one, two, three] = document.querySelectorAll("p");
  console.log("one to two:", box(two).top - box(one).bottom);
  console.log("two to three:", box(three).top - box(two).bottom);
  for (const card of document.querySelectorAll(".card")) {
    const before = card.previousElementSibling;
    console.log(card.textContent.padEnd(20), "above the card:", box(card).top - box(before).bottom, "| inside it:", box(card.firstChild).top - box(card).top);
  }
</script>`,
      B('في البطاقة الأولى الأربعون **خارجها**، وفي الثانية في داخلها. حين ترى مسافة بيضاء فوق بطاقة ولا تجد من كتبها، انظر إلى هامش أول ابن فيها.', 'With the first card the forty are **outside** it, and with the second inside. When you see a white space above a card and cannot find who wrote it, look at the margin of its first child.'), { run: 'html' }),
    L(B('كتلة أم داخل السطر؟', 'A block, or inside the line?'),
      B('‏`display` تقول كيف يجلس الصندوق بين غيره:\n\n| القيمة | كيف يجلس؟ | `width` و`height`؟ | أمثلة |\n|---|---|---|---|\n| `block` | سطر وحده، يملأ العرض | نعم | `p` و`div` و`h1` |\n| `inline` | داخل السطر، مع الكلام | **لا أثر لهما** | `a` و`span` و`strong` |\n| `inline-block` | داخل السطر، وهو صندوق كامل | نعم | `button` |\n| `none` | غير موجود، ولا مكان له | | |\n| `flex` و`grid` | كتلة ترتب أبناءها | نعم | الأسبوع القادم |\n\n**أشهر «لا يعمل» في CSS كلها:** رابط تريده زراً، فتعطيه حشوة وارتفاعاً. الحشوة تظهر وتقع فوق السطر الذي فوقه، والارتفاع يُتجاهل. السبب أنه `inline`. والحل `display: inline-block`.\n\n**كيف تخفي شيئاً؟** ثلاث طرق، ولكل منها معنى:\n\n| | المكان | يُقرأ؟ | يُضغط؟ |\n|---|---|---|---|\n| `display: none` | يذهب | لا | لا |\n| `visibility: hidden` | يبقى فارغاً | لا | لا |\n| `opacity: 0` | يبقى | **نعم** | **نعم** |\n\nالثالثة خطيرة: زر لا يُرى، ويقف عنده Tab، ويُضغط بالخطأ.',
        '`display` says how the box sits among the others:\n\n| The value | How does it sit? | `width` and `height`? | For example |\n|---|---|---|---|\n| `block` | on a line of its own, and fills the width | yes | `p`, `div`, `h1` |\n| `inline` | inside the line, with the words | **they do nothing** | `a`, `span`, `strong` |\n| `inline-block` | inside the line, but a full box | yes | `button` |\n| `none` | not there, and takes no place | | |\n| `flex` and `grid` | a block that puts its children in order | yes | next week |\n\n**The best known “it does not work” in all of CSS:** you want a link to look like a button, and give it padding and a height. The padding shows and falls onto the line above, and the height is ignored. The reason is that it is `inline`. The answer is `display: inline-block`.\n\n**How do you hide something?** There are three ways, each with its own meaning:\n\n| | Its place | Is it read? | Can it be pressed? |\n|---|---|---|---|\n| `display: none` | goes | no | no |\n| `visibility: hidden` | stays, empty | no | no |\n| `opacity: 0` | stays | **yes** | **yes** |\n\nThe third one is dangerous: a button that is not seen, where Tab stops, and that is pressed by mistake.'),
      `<style>
  .a, .b { background: #704214; color: white; padding: 12px 20px; height: 60px; }
  .b { display: inline-block; }
  .gone { display: none; }
  .ghost { visibility: hidden; }
</style>
<p>The line above the first link.</p>
<p><a class="a" href="#x">I am inline</a></p>
<p>The line above the second link.</p>
<p><a class="b" href="#x">I am inline-block</a></p>
<p>1 <b class="gone">gone</b> 2 <b class="ghost">ghost</b> 3</p>

<script>
  for (const sel of [".a", ".b"]) {
    const link = document.querySelector(sel), box = link.getBoundingClientRect(), line = link.parentElement.getBoundingClientRect();
    console.log(sel, getComputedStyle(link).display.padEnd(13), "height:", Math.round(box.height), "| it sticks out above its paragraph by", Math.round(line.top - box.top));
  }
  console.log("gone takes", document.querySelector(".gone").getBoundingClientRect().width, "| ghost takes", document.querySelector(".ghost").getBoundingClientRect().width > 0 ? "its place" : "nothing");
</script>`,
      B('الرابط الأول ارتفاعه ليس 60 الذي كتبته، وخلفيته تقع على السطر الذي فوقه. والثاني يحجز مكانه. الفرق كلمة واحدة، وتبحث عنها ساعة إن لم تعرفها.', 'The first link is not 60 high, as you wrote, and its background falls on the line above. The second one keeps its own place. The difference is one word, and you look for it for an hour if you do not know it.'), { run: 'html' }),
    L(B('وحدات، وسلّم للمسافات، وجهات تدور', 'Units, a scale of spaces, and sides that turn'),
      B('| الوحدة | نسبة إلى ماذا؟ | متى؟ |\n|---|---|---|\n| `px` | ثابتة | إطار 1px، وظل |\n| `rem` | حجم خط الصفحة (16 عادة) | **الكلام والمسافات** |\n| `em` | حجم خط العنصر نفسه | حشوة زر تكبر مع كلامه |\n| `%` | الأب | عرض |\n| `ch` | عرض الرقم `0` | طول السطر: `max-width: 65ch` |\n| `vw` و`dvh` | الشاشة | أقسام بعرض الشاشة أو طولها |\n\n**لماذا `rem`؟** من نظره ضعيف يكبّر خط المتصفح من الإعدادات إلى 20. كل ما كتبته بـ`rem` يكبر معه. وما كتبته بـ`px` يبقى صغيراً.\n\n**سلّم المسافات.** لا تخترع رقماً كل مرة: 13 هنا و17 هناك. اختر سلّماً قصيراً، ولا تخرج عنه:\n\n```text\n4   8   12   16   24   32   48   64\n```\n\nوالقاعدة: المسافة **بين الأشياء التي تنتمي معاً** أصغر من المسافة **حول المجموعة**. العنوان أقرب إلى كلامه منه إلى ما فوقه. هذا وحده يجعل الصفحة تبدو مرتبة.\n\n**وجهات تدور مع اللغة.** ‏`margin-left` يسار دائماً، فيفسد حين تصير الصفحة عربية. واكتب بدلاً منها:\n\n| بدل | اكتب |\n|---|---|\n| `margin-left` | `margin-inline-start` |\n| `padding-right` | `padding-inline-end` |\n| `border-left` | `border-inline-start` |\n| `text-align: left` | `text-align: start` |\n| `margin: 0 auto` | `margin-inline: auto` |\n\n‏`start` هي أول السطر: يسار في الإنجليزية، ويمين في العربية. ملف واحد للغتين.',
        '| The unit | Compared with what? | When? |\n|---|---|---|\n| `px` | fixed | a border of 1px, a shadow |\n| `rem` | the letters of the page (mostly 16) | **words and spaces** |\n| `em` | the letters of the element itself | the padding of a button that grows with its words |\n| `%` | the parent | a width |\n| `ch` | the width of a `0` | the length of a line: `max-width: 65ch` |\n| `vw` and `dvh` | the screen | parts as wide or as high as the screen |\n\n**Why `rem`?** Somebody with weak sight sets the letters of the browser to 20. All that you wrote in `rem` grows with them. What you wrote in `px` stays small.\n\n**A scale of spaces.** Do not invent a number each time, 13 here and 17 there. Choose a short scale, and stay on it:\n\n```text\n4   8   12   16   24   32   48   64\n```\n\nAnd the rule: the space **between things that belong together** is smaller than the space **around the group**. A heading is nearer to its own words than to what is above it. This alone makes a page look in order.\n\n**And sides that turn with the language.** `margin-left` is always the left, and is wrong when the page is in Arabic. Write these instead:\n\n| In place of | Write |\n|---|---|\n| `margin-left` | `margin-inline-start` |\n| `padding-right` | `padding-inline-end` |\n| `border-left` | `border-inline-start` |\n| `text-align: left` | `text-align: start` |\n| `margin: 0 auto` | `margin-inline: auto` |\n\n`start` is the beginning of the line: the left in English, and the right in Arabic. One file for both languages.'),
      `<style>
  .note { width: 260px; padding: 8px 12px; margin-bottom: 8px; background: #f3e9dc; }
  .fixed { border-left: 6px solid #704214; }
  .turns { border-inline-start: 6px solid #704214; }
  .rem { font-size: 1.25rem; padding: 0.5rem; }
  .px  { font-size: 20px; padding: 8px; }
</style>
<div class="note fixed">border-left</div>
<div class="note fixed" dir="rtl">border-left, from the right</div>
<div class="note turns">border-inline-start</div>
<div class="note turns" dir="rtl">border-inline-start, from the right</div>
<p class="rem">1.25rem</p>
<p class="px">20px</p>

<script>
  for (const note of document.querySelectorAll(".note")) {
    const s = getComputedStyle(note);
    console.log(note.className.slice(5), note.dir || "ltr", "-> the line is on the", parseInt(s.borderLeftWidth) ? "left" : "right");
  }
  const size = sel => getComputedStyle(document.querySelector(sel)).fontSize;
  console.log("letters of 16:", size(".rem"), size(".px"));
  document.documentElement.style.fontSize = "20px";
  console.log("letters of 20:", size(".rem"), size(".px"));
</script>`,
      B('في صفحة عربية بقي خط `border-left` في **آخر** السطر، بعيداً عن الكلام. موقع كامل بـ`left` و`right` يحتاج إلى ملف ثانٍ للعربية، وكل إصلاح يُكتب مرتين.', 'In a page from the right the line of `border-left` stayed at the **end** of the line, away from the words. A whole site with `left` and `right` needs a second file for Arabic, and each repair is written twice.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول غيّر `padding` إلى 32. ما العرض على الشاشة؟ احسب أولاً.', 'In the first example change the `padding` to 32. How wide is it on the screen? Count first.', '‏200 + 64 + 8 = 272.', '200 + 64 + 8 = 272.'),
    P('في المثال الثاني اكتب `min-height` بدل `height` للملاحظة.', 'In the second example write `min-height` in place of `height` for the note.', 'الرقمان متساويان، والفقرة نزلت تحتها.', 'The two numbers are the same, and the paragraph moved below it.'),
    P('في مثال الهوامش أضف `border-top: 1px solid` إلى `.card`.', 'In the example of the margins add `border-top: 1px solid` to `.card`.', 'الأربعون صارت داخل البطاقتين.', 'The forty are now inside both cards.'),
    P('في مثال `display` أضف `opacity: 0` للرابط الثاني، واضغط مكانه.', 'In the example of `display` give the second link `opacity: 0`, and press where it was.', 'العنوان تغير إلى `#x`: ضغطت ما لا تراه.', 'You went to `#x`: you pressed what you do not see.'),
    P('في المثال الأخير أضف `text-align: left` إلى `.turns`. ثم بدّلها إلى `start`.', 'In the last example add `text-align: left` to `.turns`. Then change it to `start`.', 'مع `left` ينفصل الكلام العربي عن خطه.', 'With `left`, the words from the right stand away from their line.'),
    P('الصق `* { outline: 1px solid red; }` في `Styles` على صفحتك من الأسبوع الماضي.', 'Paste `* { outline: 1px solid red; }` into `Styles` on your page of last week.', 'ترى الهوامش الافتراضية: `h1` و`p` و`ul` لها مسافات لم تكتبها.', 'You see the margins that come by themselves: `h1`, `p` and `ul` have spaces that you did not write.')
  ],
  drills: [
    G('css', B('البطاقة يجب أن تأخذ على الشاشة 240 بكسل **بالضبط**، مع حشوة 20 وإطار 2، ومهما تغيرت الحشوة بعد ذلك.', 'The card has to take **exactly** 240 pixels on the screen, with a padding of 20 and a border of 2, whatever the padding is later.'),
      `.card {
  width: 240px;
  padding: 20px;
  border: 2px solid brown;
}`,
      `const c = need('.card')
expect(css(c, 'padding-left'), '20px', 'the padding')
expect(css(c, 'border-left-width'), '2px', 'the border')
near(box(c).width, 240, 'the width on the screen')
c.style.padding = '40px'
near(box(c).width, 240, 'the width with a padding of 40')`,
      [B('لا تحسب الرقم بيدك: غيّر طريقة القياس.', 'Do not work out the number by hand: change the way of measuring.'), B('‏`box-sizing: border-box;`.', '`box-sizing: border-box;`.')],
      `.card {
  box-sizing: border-box;
  width: 240px;
  padding: 20px;
  border: 2px solid brown;
}`, { html: `<div class="card">House blend</div>`, h: 120 }),
    G('css', B('بين كل عنصر والذي بعده في `.stack` مسافة 16 بكسل، ولا مسافة فوق الأول ولا تحت الأخير.', 'Between each element of `.stack` and the next there are 16 pixels, with nothing above the first and nothing below the last.'),
      `.stack {
  background: #f3e9dc;
}`,
      `const s = box(need('.stack')), k = $$('.stack > *').map(box)
near(k[0].top - s.top, 0, 'above the first')
for (let i = 1; i < k.length; i++) near(k[i].top - k[i - 1].bottom, 16, \`between \${i} and \${i + 1}\`)
near(s.bottom - k[k.length - 1].bottom, 0, 'below the last')
expect(css(need('.stack > *'), 'margin-top'), '0px', 'the margin of the first')`,
      [B('أولاً احذف الهوامش الافتراضية من كل الأبناء.', 'First take away the margins that the children have by themselves.'), B('‏`.stack > * + * { margin-top: 16px; }`.', '`.stack > * + * { margin-top: 16px; }`.')],
      `.stack {
  background: #f3e9dc;
}
.stack > * {
  margin: 0;
}
.stack > * + * {
  margin-top: 16px;
}`, { html: `<div class="stack">
  <h3>House blend</h3>
  <p>Chocolate and nuts.</p>
  <p>92 SAR</p>
</div>`, h: 170 }),
    G('css', B('الرابط يجب أن يكون صندوقاً كاملاً: ارتفاعه 48 بكسل على الأقل، وحشوته الجانبية 20، ولا يخرج من فقرته.', 'The link has to be a full box: at least 48 pixels high, with a padding of 20 at the sides, and not sticking out of its paragraph.'),
      `.button {
  background: brown;
  color: white;
  min-height: 48px;
  padding: 12px 20px;
}`,
      `const a = need('.button'), b = box(a), p = box(a.parentElement)
assert(b.height >= 47.5, 'it is only ' + Math.round(b.height) + ' high')
expect([css(a, 'padding-left'), css(a, 'padding-right')], ['20px', '20px'], 'the padding at the sides')
assert(b.top >= p.top - 0.5 && b.bottom <= p.bottom + 0.5, 'it sticks out of its paragraph')
assert(b.width < p.width * 0.8, 'it fills the whole line: it should be only as wide as its words')`,
      [B('ما نوع `display` للرابط؟', 'What is the `display` of a link?'), B('‏`display: inline-block;`.', '`display: inline-block;`.')],
      `.button {
  display: inline-block;
  background: brown;
  color: white;
  min-height: 48px;
  padding: 12px 20px;
}`, { html: `<p>See our coffee, and choose.</p>
<p><a class="button" href="#order">Order now</a></p>`, h: 170 }),
    G('css', B('بدّل الجهات الثابتة بجهات تدور: في العربية يكون الخط والمسافة على اليمين، والكلام يبدأ من اليمين. وفي الإنجليزية على اليسار.', 'Change the fixed sides into sides that turn: in Arabic the line and the space are on the right and the words begin there, and in English on the left.'),
      `.note {
  border-left: 4px solid brown;
  padding-left: 16px;
  text-align: left;
}`,
      `const [en, ar] = $$('.note'), side = el => ['left', 'right'].map(s => [parseInt(css(el, \`border-\${s}-width\`)), parseInt(css(el, \`padding-\${s}\`))])
expect(side(en), [[4, 16], [0, 0]], 'English: left and right (border, padding)')
expect(side(ar), [[0, 0], [4, 16]], 'Arabic: left and right (border, padding)')
const x = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect() }
near(x(en).left - box(en).left, 20, 'English words begin after the line', 3)
near(box(ar).right - x(ar).right, 20, 'Arabic words begin after the line', 3)`,
      [B('‏`border-inline-start` و`padding-inline-start`.', '`border-inline-start` and `padding-inline-start`.'), B('‏`text-align: start`.', '`text-align: start`.')],
      `.note {
  border-inline-start: 4px solid brown;
  padding-inline-start: 16px;
  text-align: start;
}`, { html: `<p class="note">Roasted on Sunday</p>
<p class="note" dir="rtl" lang="ar">محمص يوم الأحد</p>`, h: 130 }),
    D(B('اكتب `gap(a, b)`: المسافة بين كتلتين، الأولى هامشها السفلي `a` والثانية هامشها العلوي `b`. واكتب `outer(width, padding, border, sizing)`: عرض الصندوق على الشاشة في `"content-box"` و`"border-box"`.', 'Write `gap(a, b)`: the space between two blocks, the first with the lower margin `a` and the second with the upper margin `b`. And write `outer(width, padding, border, sizing)`: the width on the screen for `"content-box"` and `"border-box"`.'),
      `function gap(a, b) {
  return a + b;
}
function outer(width, padding, border, sizing) {
  return width;
}`,
      { test: `expect([gap(24, 24), gap(32, 16), gap(0, 16)], [24, 32, 16], 'margins fall into each other')
expect(outer(200, 16, 4, 'content-box'), 240, 'content-box')
expect(outer(200, 16, 4, 'border-box'), 200, 'border-box')
expect(outer(20, 16, 4, 'border-box'), 40, 'border-box: never smaller than padding and border')` },
      [B('الأكبر من الاثنين، لا المجموع.', 'The larger of the two, and not the sum.'), B('في `border-box` لا يصغر الصندوق عن الحشوتين والإطارين.', 'With `border-box` the box never gets smaller than its two paddings and two borders.')],
      `function gap(a, b) {
  return Math.max(a, b);
}
function outer(width, padding, border, sizing) {
  const around = 2 * padding + 2 * border;
  return sizing === 'border-box' ? Math.max(width, around) : width + around;
}`)
  ],
  code: [
    C(B('أساس المسافات والصناديق', 'A base for spaces and boxes'), `*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; }
img, video { max-width: 100%; height: auto; }

/* spaces from one direction, and only between brothers */
.stack > * { margin-block: 0; }
.stack > * + * { margin-block-start: 1rem; }

/* a page that is never too wide, with room at the sides of a phone */
.page { max-width: 65rem; margin-inline: auto; padding-inline: 1rem; }

/* a link that looks like a button, and is a full box */
.button { display: inline-block; padding: 0.75rem 1.25rem; }

/* sides that turn with the language */
.note { border-inline-start: 4px solid #704214; padding-inline-start: 1rem; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('box model', 'نموذج الصندوق', 'content, padding, border and margin of an element', 'The box model explains the extra 40 pixels.'),
    W('margin', 'الهامش: مسافة خارج الصندوق', 'the space outside the border', 'The margin keeps the cards apart.'),
    W('border-box', 'العرض مع الحشوة والإطار', 'a width that includes padding and border', 'With border-box the field fits.'),
    W('rem', 'وحدة من حجم خط الصفحة', 'a unit: the size of the page\'s letters', 'Write spaces in rem.'),
    W('spacing scale', 'سلّم المسافات', 'a short list of allowed spaces', 'Our spacing scale has eight steps.'),
    W('logical property', 'خاصية تدور مع الاتجاه', 'a side named by the direction of the text', 'A logical property works in both languages.')
  ],
  read: [
    R('MDN: The box model', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model', 'الصندوق بطبقاته، مع أمثلة تغيّرها.', 'The box and its layers, with examples to change.'),
    R('MDN: Sizing items', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Sizing', 'العرض والارتفاع والحد الأعلى والأدنى.', 'Width, height, and the most and the least.')
  ],
  challenge: B('قس بطاقة في موقع تحبه من `Computed`: الحشوة، والهامش، والإطار. هل أرقامها على سلّم؟ ثم اكتب بطاقة مثلها من الصفر، وقارن الرسمين.',
        'Measure a card on a site that you like, in `Computed`: padding, margin, border. Are its numbers on a scale? Then write one like it from nothing, and compare the two drawings.'),
  quiz: [
    T(B('كم بكسلاً يأخذ الصندوق عرضاً على الشاشة؟\n\n```css\n.card { width: 300px; padding: 10px; border: 5px solid; }\n```', 'How many pixels wide is the box on the screen?\n\n```css\n.card { width: 300px; padding: 10px; border: 5px solid; }\n```'), ['330', '330px'], B('‏300 للمحتوى، و20 للحشوتين، و10 للإطارين. لا توجد `border-box`.', '300 for the content, 20 for the two paddings, 10 for the two borders. There is no `border-box`.'), {}),
    T(B('فقرة هامشها السفلي 30، والتي بعدها هامشها العلوي 20. كم بينهما؟', 'A paragraph has a lower margin of 30, and the next an upper margin of 20. How much is between them?'), ['30', '30px'], B('الهوامش العمودية يقع بعضها في بعض، فيُؤخذ الأكبر.', 'Margins above and below fall into each other, and the larger one is taken.'), {}),
    T(B('خط الصفحة 16. كم بكسلاً `1.5rem`؟', 'The letters of the page are 16. How many pixels is `1.5rem`?'), ['24', '24px'], B('‏16 × 1.5. ولو كبّر الزائر خط المتصفح لكبرت معه.', '16 × 1.5. And if the visitor makes the letters of the browser larger, it grows with them.'), {}),
    Q(B('تريد مسافة بين كلام الزر وحافته. ماذا تستخدم؟', 'You want space between the words of a button and its edge. What do you use?'), [
      '`padding`',
      '`margin`',
      '`border`',
      '`line-height`'
    ], B('المسافة داخل الصندوق، ولها لون خلفيته، وتُضغط معه.', 'The space is inside the box, has its background, and is pressed with it.')),
    Q(B('‏`height: 40px` على رابط لا تفعل شيئاً. لماذا؟', 'A `height: 40px` on a link does nothing. Why?'), [
      B('الرابط `inline`', 'a link is `inline`'),
      B('الرقم صغير جداً', 'the number is too small'),
      B('الروابط بلا صندوق', 'links have no box'),
      B('تحتاج إلى `rem`', 'it needs a `rem`')
    ], B('ما كان داخل السطر لا يأخذ عرضاً ولا ارتفاعاً. ‏`inline-block` تحلها.', 'What sits inside a line takes no width and no height. `inline-block` settles it.')),
    Q(B('صفحة الهاتف تتحرك إلى الجانب. الحقل عرضه 100% وله حشوة. ما الحل؟', 'On a phone the page moves sideways. A field has a width of 100% and padding. What is the repair?'), [
      '`box-sizing: border-box`',
      '`overflow: hidden`',
      '`width: 90%`',
      '`max-width: 100vw !important`'
    ], B('فتصير الحشوة داخل المئة. والحلول الأخرى تخفي المشكلة أو تخمّن.', 'Then the padding is inside the hundred. The others hide the trouble, or guess.')),
    Q(B('كتبت `height: 60px` لصندوق فيه كلام، ثم تُرجم الكلام فطال. ماذا يحدث؟', 'You wrote `height: 60px` for a box with words, and then they were translated and got longer. What happens?'), [
      B('يخرج الكلام ويقع على ما تحته', 'the words run out onto what is below'),
      B('يكبر الصندوق وحده ليتسع للكلام', 'the box grows by itself with the words'),
      B('يصغر الخط حتى يتسع له', 'the letters get smaller until they fit'),
      B('يظهر شريط تمرير دائماً', 'a bar to scroll always shows')
    ], B('اكتب `min-height`: هذا على الأقل، ويكبر إن احتاج.', 'Write `min-height`: this much at least, and more if it is needed.')),
    Q(B('الملف نفسه لصفحة عربية وصفحة إنجليزية. كيف تكتب المسافة قبل الأيقونة؟', 'One file serves an Arabic and an English page. How do you write the space before the icon?'), [
      '`margin-inline-start: 8px`',
      '`margin-left: 8px`',
      '`margin-right: 8px`',
      '`margin: 0 8px 0 0 !important`'
    ], B('أول السطر يمين في العربية ويسار في الإنجليزية، والمتصفح يعرف.', 'The start of the line is the right in Arabic and the left in English, and the browser knows.')),
    O(B('رتّب طبقات الصندوق من الداخل إلى الخارج:', 'Put the layers of the box in order, from the inside out.'), [
      B('المحتوى', 'the content'),
      '`padding`',
      '`border`',
      '`margin`'
    ], B('الثلاث الأولى لها مكان على الشاشة ولون، والأخيرة شفافة دائماً.', 'The first three have a place and a colour, and the last one is always clear.'))
  ]
};
