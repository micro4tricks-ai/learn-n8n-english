// JavaScript week 10, day 4 — colours that can be changed with a number, one place for the colours of a site, backgrounds and pictures behind words, borders, corners and shadows, and contrast that is measured and not guessed; the dark look.
// Checked 2027-01-02 in Edge; the contrast is worked out with the formula of WCAG 2.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ألوان تُقرأ، في مكان واحد', 'Colours that can be read, in one place'),
  goal: B('تبني عائلة ألوان من لون واحد، وتجمعها في متغيرات، وتضع كلاماً مقروءاً فوق أي صورة، وتحسب التباين بدل أن تخمّنه، وتجهّز المظهر الداكن.',
        'Build a family of colours from one, keep them in variables, put words that can be read on any picture, work out the contrast in place of guessing, and get the dark look ready.'),
  learn: [
    L(B('لون تستطيع أن تغيّره برقم', 'A colour that you can change with a number'),
      B('ثلاث طرق تكتب بها اللون نفسه:\n\n| الكتابة | مثال | تفيد حين |\n|---|---|---|\n| hex | `#704214` | تنسخه من مصمم أو من شعار |\n| `rgb()` | `rgb(112 66 20)` | تحسبه في JavaScript |\n| `hsl()` | `hsl(30 70% 26%)` | **تغيّره بنفسك** |\n\n‏**hex** ثلاثة أزواج: أحمر، أخضر، أزرق، من `00` إلى `ff`. لا أحد يقرؤها بعينه.\n\n‏**`hsl`** يقولها كما تفكر:\n\n- **الصبغة** (hue): زاوية على دائرة. 0 أحمر، 120 أخضر، 240 أزرق.\n- **التشبع** (saturation): ‏0% رمادي، و100% صارخ.\n- **الإضاءة** (lightness): ‏0% أسود، و100% أبيض.\n\nتريد اللون نفسه أغمق للزر المضغوط؟ أنقص الرقم الأخير. وأفتح للخلفية؟ زده إلى 94%. عائلة كاملة من لون واحد.\n\n**والشفافية** بعد شرطة: `hsl(30 70% 26% / 50%)`. هي للون وحده. أما `opacity: 0.5` فتجعل **العنصر كله**، ومعه كلامه، نصف ظاهر.\n\nوهناك طريقة أحدث: ‏`oklch()`. الإضاءة فيها كما تراها العين: أصفر وأزرق بالرقم نفسه يبدوان بالإضاءة نفسها. ستراها في ملفات حديثة، والفكرة واحدة.',
        'Three ways to write the same colour:\n\n| How | For example | It helps when |\n|---|---|---|\n| hex | `#704214` | you copy it from a designer or a logo |\n| `rgb()` | `rgb(112 66 20)` | JavaScript works it out |\n| `hsl()` | `hsl(30 70% 26%)` | **you change it yourself** |\n\n**hex** is three pairs: red, green, blue, from `00` to `ff`. Nobody reads them by eye.\n\n**`hsl`** says it as you think:\n\n- **Hue**: an angle on a circle. 0 is red, 120 green, 240 blue.\n- **Saturation**: 0% is gray, 100% shouts.\n- **Lightness**: 0% is black, 100% is white.\n\nDo you want the same colour darker, for a button that is pressed? Make the last number smaller. And lighter, for a background? Raise it to 94%. A whole family from one colour.\n\n**How clear it is** comes after a slash: `hsl(30 70% 26% / 50%)`. That is for the colour alone. But `opacity: 0.5` makes **the whole element**, with its words, half clear.\n\nAnd there is a newer way: `oklch()`. Its lightness is as the eye sees it: a yellow and a blue with the same number look equally light. You will meet it in newer files, and the idea is the same.'),
      `<style>
  .box { display: inline-block; width: 88px; padding: 14px 6px; color: white; text-align: center; }
  .dark { color: black; }
</style>
<div id="row"></div>
<p style="background: #704214; color: white; padding: 10px; opacity: 0.5">opacity: the words fade too</p>
<p style="background: rgb(112 66 20 / 50%); color: black; padding: 10px">only the background is half clear</p>

<script>
  const row = document.getElementById("row");
  for (const light of [20, 26, 40, 60, 80, 94]) {
    const box = document.createElement("div");
    box.className = "box" + (light > 50 ? " dark" : "");
    box.style.background = \`hsl(30 70% \${light}%)\`;
    box.textContent = light + "%";
    row.append(box);
    console.log(\`hsl(30 70% \${light}%)\`.padEnd(17), "=", getComputedStyle(box).backgroundColor);
  }
  const hex = "#704214";
  console.log(hex, "=", [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(" "));
</script>`,
      B('‏`opacity` على البطاقة «لتبدو أخف»: يخفت كلامها أيضاً ويصعب قراءته. وكل ما في داخلها يرث الخفوت، ولا تستطيع أن تعيده. اجعل الشفافية في اللون.', '`opacity` on a card “to make it lighter”: its words fade too, and are hard to read. Everything inside fades with it, and you cannot bring it back. Put the clearness into the colour.'), { run: 'html' }),
    L(B('ألوان الموقع في مكان واحد', 'The colours of a site in one place'),
      B('اللون `#704214` مكتوب في أربعين مكاناً. تبحث وتستبدل، وفي السابع والثلاثين كُتب `#704215`. الحل **متغيرات**:\n\n```css\n:root {\n  --brand: hsl(30 70% 26%);\n  --brand-dark: hsl(30 70% 18%);\n  --surface: hsl(33 50% 97%);\n  --text: hsl(30 25% 13%);\n}\n.button { background: var(--brand); }\n```\n\n- الاسم يبدأ بشرطتين، ويُقرأ بـ`var(…)`.\n- ‏`:root` هو `<html>`. والقيمة **تُورَث**، فتصل إلى كل الصفحة.\n- ‏`var(--brand, brown)`: إن لم يوجد المتغير فخذ هذا.\n\n**سمِّه بعمله لا بلونه.** ‏`--brown` تكذب حين يصير أخضر. و`--brand` تبقى صادقة.\n\n**والقوة الحقيقية: تغيّرها في مكان واحد من الصفحة.** المتغير يتبع الوراثة، فإذا غيّرته على عنصر تغير كل ما في داخله:\n\n```css\n.sale { --brand: hsl(0 70% 40%); }\n```\n\nكل زر داخل `.sale` صار أحمر، ولم تكتب قاعدة واحدة للزر.\n\n**وهي ليست كمتغيرات JavaScript:** لا تُحسب مرة واحدة عند الكتابة، بل عند كل عنصر. ويستطيع JavaScript أن يغيرها: `el.style.setProperty("--brand", "green")`.',
        'The colour `#704214` is written in forty places. You search and replace, and the thirty-seventh says `#704215`. The answer is **variables**:\n\n```css\n:root {\n  --brand: hsl(30 70% 26%);\n  --brand-dark: hsl(30 70% 18%);\n  --surface: hsl(33 50% 97%);\n  --text: hsl(30 25% 13%);\n}\n.button { background: var(--brand); }\n```\n\n- The name begins with two dashes, and is read with `var(…)`.\n- `:root` is the `<html>`. The value is **inherited**, so it reaches the whole page.\n- `var(--brand, brown)`: when there is no such variable, take this.\n\n**Name it by its work, and not by its colour.** `--brown` lies when it becomes green. `--brand` stays true.\n\n**The real power: you change it in one part of the page.** A variable follows inheritance, so when you change it on an element, all that is inside changes:\n\n```css\n.sale { --brand: hsl(0 70% 40%); }\n```\n\nEach button inside `.sale` is now red, and you wrote no rule for the button.\n\n**They are not like the variables of JavaScript:** they are not worked out once where they are written, but at each element. And JavaScript can change them: `el.style.setProperty("--brand", "green")`.'),
      `<style>
  :root { --brand: #704214; --space: 12px; }
  .button { background: var(--brand); color: white; padding: var(--space); border: 0; }
  .price { color: var(--brand); font-weight: bold; }
  .sale { --brand: #b3261e; }
  .typo { background: var(--brnad); }
  .safe { background: var(--brnad, #234f3b); }
</style>
<p><button class="button">Order</button> <span class="price">92</span></p>
<p class="sale"><button class="button">Order</button> <span class="price">75</span></p>
<p><button class="button typo">A typo</button> <button class="button safe">With a fallback</button></p>

<script>
  const back = sel => getComputedStyle(document.querySelector(sel)).backgroundColor;
  console.log("plain:", back(".button"), "| sale:", back(".sale .button"));
  console.log("typo: ", back(".typo"), "| with a fallback:", back(".safe"));
  document.documentElement.style.setProperty("--brand", "#234f3b");
  console.log("after one change -> plain:", back(".button"), "| sale:", back(".sale .button"));
</script>`,
      B('زر الخطأ الإملائي **شفاف بكلام أبيض**: لا يُرى. والأسوأ أن السطر لا يعود إلى اللون الذي قبله. حين يختفي شيء فجأة، اقرأ اسم المتغير حرفاً حرفاً.', 'The button with the typo is **clear, with white words**: it cannot be seen. Worse, the line does not go back to the colour before it. When something suddenly disappears, read the name of the variable letter by letter.'), { run: 'html' }),
    L(B('خلفية، وكلام فوق صورة', 'A background, and words on a picture'),
      B('| الخاصية | العمل |\n|---|---|\n| `background-color` | لون |\n| `background-image` | صورة `url("…")` أو تدرّج |\n| `background-size: cover` | املأ المكان، ولو قُصّ جزء |\n| `background-size: contain` | أظهر الصورة كلها، ولو بقي فراغ |\n| `background-position: center` | أي جزء يبقى حين تُقص |\n| `background-repeat: no-repeat` | لا تكررها كالبلاط |\n\n**صورة خلفية أم `<img>`؟** إذا كانت **من المحتوى** (منتج، أو مكان) فهي `<img>` ولها `alt`. وإذا كانت **زينة** فخلفية. الخلفية لا يقرؤها أحد ولا يجدها البحث.\n\n**التدرّج** صورة يرسمها المتصفح، بلا ملف:\n\n```css\nbackground: linear-gradient(to bottom, #704214, #3a220a);\n```\n\n**كلام أبيض فوق صورة** يُقرأ على الجزء الغامق، ويضيع على السماء. لا تتحكم بالصورة التي سيضعها صاحب المتجر غداً. فضع بينهما طبقة غامقة نصف شفافة:\n\n```css\n.hero {\n  background: linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url("shop.jpg") center / cover;\n  color: white;\n}\n```\n\nالأولى في القائمة هي **الأعلى**. و`center / cover` مكان ثم مقاس.\n\nوضع لوناً غامقاً أيضاً: `background-color: #3a220a`. حتى تصل الصورة، أو إن لم تصل، لا يكون الكلام أبيض على أبيض.',
        '| The property | What it does |\n|---|---|\n| `background-color` | a colour |\n| `background-image` | a picture, `url("…")`, or a gradient |\n| `background-size: cover` | fill the place, even if a part is cut |\n| `background-size: contain` | show the whole picture, even if room is left |\n| `background-position: center` | which part stays when it is cut |\n| `background-repeat: no-repeat` | do not repeat it like tiles |\n\n**A background or an `<img>`?** When it is **a part of what you say** (a product, a place) it is an `<img>` with an `alt`. When it is **decoration** it is a background. Nobody reads a background aloud, and no search finds it.\n\n**A gradient** is a picture that the browser draws, without a file:\n\n```css\nbackground: linear-gradient(to bottom, #704214, #3a220a);\n```\n\n**White words on a picture** are read on its dark part, and are lost on the sky. You do not control which picture the owner puts in tomorrow. So put a dark layer, half clear, between them:\n\n```css\n.hero {\n  background: linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url("shop.jpg") center / cover;\n  color: white;\n}\n```\n\nThe first in the list is **on top**. And `center / cover` is a place and then a size.\n\nWrite a dark colour too: `background-color: #3a220a`. Until the picture comes, or if it never does, the words are not white on white.'),
      `<style>
  .hero { height: 110px; margin-bottom: 8px; padding: 12px; color: white; font-size: 22px; font-weight: bold; }
  .sky { background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='200'%3E%3Crect width='600' height='200' fill='%23dff1ff'/%3E%3Cpath d='M0 150 L200 60 L330 150 L450 90 L600 160 V200 H0z' fill='%23704214'/%3E%3C/svg%3E") center / cover; }
  .layer { background: linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='200'%3E%3Crect width='600' height='200' fill='%23dff1ff'/%3E%3Cpath d='M0 150 L200 60 L330 150 L450 90 L600 160 V200 H0z' fill='%23704214'/%3E%3C/svg%3E") center / cover #3a220a; }
  .lost { background-image: url("no-such-picture.jpg"); }
</style>
<div class="hero sky">Fresh from the mountain</div>
<div class="hero layer">Fresh from the mountain</div>
<div class="hero lost">Can you see me?</div>

<script>
  for (const el of document.querySelectorAll(".hero")) {
    const s = getComputedStyle(el), layers = s.backgroundImage.split(/,\\s*(?=url|linear)/).length;
    console.log(el.className.padEnd(11), "pictures:", layers, "| colour below:", s.backgroundColor === "rgba(0, 0, 0, 0)" ? "none" : s.backgroundColor);
  }
</script>`,
      B('الصندوق الثالث يبدو فارغاً، وفيه جملة بيضاء على صفحة بيضاء. على اتصال بطيء كل زائر يراه هكذا لثوانٍ. اللون تحت الصورة ليس زينة.', 'The third box looks empty, and there is a white sentence on a white page in it. On a slow connection every visitor sees that for some seconds. The colour below a picture is no decoration.'), { run: 'html' }),
    L(B('إطار وزوايا وظل', 'Borders, corners and shadows'),
      B('```css\n.card {\n  border: 1px solid hsl(30 30% 85%);\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgb(0 0 0 / 12%);\n}\n```\n\n- **‏`border`**: سماكة، ثم شكل، ثم لون. إن نسيت `solid` فلا إطار.\n- **‏`border-radius`**: استدارة الزوايا. ‏`50%` على مربع تعطي دائرة، و`999px` على زر تعطي شكل كبسولة.\n- **‏`box-shadow`**: إلى الجانب، إلى الأسفل، الضبابية، اللون.\n\n**الظل يقول الارتفاع.** شيء فوق شيء: قائمة مفتوحة، أو نافذة. فإذا كان لكل شيء ظل، لم يعد شيء مرتفعاً. اختر اثنين أو ثلاثة للموقع كله، واجعلها خفيفة: من 10% إلى 20%.\n\n**والزوايا عائلة أيضاً:** رقم للصغير (زر وحقل)، ورقم للكبير (بطاقة). وما في داخل صندوق مستدير زاويته **أصغر** من زاوية الصندوق.\n\n**‏`outline` ليس `border`:** لا يأخذ مكاناً، فلا يتحرك شيء حين يظهر. لهذا هو الأنسب للتركيز:\n\n```css\n:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }\n```\n\n**خدعة تمنع القفز:** إطار يظهر عند مرور الفأرة يزيد حجم الصندوق فيقفز ما حوله. ضع من البداية إطاراً `transparent` بالسماكة نفسها، وغيّر لونه فقط.',
        '```css\n.card {\n  border: 1px solid hsl(30 30% 85%);\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgb(0 0 0 / 12%);\n}\n```\n\n- **`border`**: how thick, which kind, which colour. If you forget `solid`, there is no border.\n- **`border-radius`**: how round the corners are. `50%` on a square makes a circle, and `999px` on a button makes a pill.\n- **`box-shadow`**: to the side, down, how soft, which colour.\n\n**A shadow says how high.** One thing is above another: an open menu, a window. When everything has a shadow, nothing is high any more. Choose two or three for the whole site, and keep them light: from 10% to 20%.\n\n**Corners are a family too:** one number for small things (a button, a field) and one for large (a card). What is inside a round box has a **smaller** corner than the box.\n\n**An `outline` is no `border`:** it takes no place, so nothing moves when it shows. That is why it is right for the focus:\n\n```css\n:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }\n```\n\n**A trick against the jump:** a border that shows when the mouse is over a box makes the box larger, and what is around it jumps. Give it a `transparent` border of the same thickness from the start, and change only the colour.'),
      `<style>
  .row > * { display: inline-block; width: 90px; height: 60px; margin: 6px; background: #f3e9dc; vertical-align: top; }
  .none { border: 3px #704214; }
  .solid { border: 3px solid #704214; }
  .round { border-radius: 12px; box-shadow: 0 2px 8px rgb(0 0 0 / 25%); }
  .circle { width: 60px !important; border-radius: 50%; }
  .jump.on { border: 4px solid #704214; }
  .calm { border: 4px solid transparent; }
  .calm.on { border-color: #704214; }
  .line.on { outline: 4px solid #704214; }
</style>
<div class="row"><b class="none"></b><b class="solid"></b><b class="round"></b><b class="circle"></b></div>
<div class="row"><b class="jump"></b><b class="calm"></b><b class="line"></b></div>

<script>
  console.log("border without solid:", getComputedStyle(document.querySelector(".none")).borderTopWidth);
  for (const name of ["jump", "calm", "line"]) {
    const el = document.querySelector("." + name), before = el.getBoundingClientRect().width;
    el.classList.add("on");
    const after = el.getBoundingClientRect().width;
    console.log(name.padEnd(5), before, "->", after, before === after ? "stays" : "JUMPS by " + (after - before));
  }
</script>`,
      B('‏`outline: none` على الحقول لأن إطارها الأزرق «لا يناسب ألواننا». الآن لا أحد يعرف أي حقل يكتب فيه. بدّل لونه بسطر، ولا تحذفه.', '`outline: none` on the fields, because their blue line “does not go with our colours”. Now nobody knows which field they are writing in. Change its colour with one line, and do not remove it.'), { run: 'html' }),
    L(B('هل يُقرأ؟ احسب ولا تخمّن', 'Can it be read? Count, and do not guess'),
      B('رمادي فاتح على أبيض يبدو أنيقاً على شاشة المصمم. وفي الشمس على هاتف قديم لا يُقرأ. **التباين** (contrast) رقم يُحسب من اللونين: من 1 (متطابقان) إلى 21 (أسود على أبيض).\n\n| لماذا؟ | على الأقل |\n|---|---|\n| كلام عادي | **4.5** |\n| كلام كبير: 24px، أو 18.7px عريض | 3 |\n| إطار حقل، وأيقونة لها معنى | 3 |\n\nهذا ما يطلبه معيار WCAG (المستوى AA)، وتطلبه منه جهات كثيرة.\n\n**وكيف تعرفه؟** في F12 اضغط المربع الملون بجانب `color`: يظهر الرقم. وفي المثال برنامج يحسبه.\n\n**ولا تعتمد على اللون وحده.** من لا يفرّق بين الأحمر والأخضر (وهم كثير: نحو واحد من كل اثني عشر رجلاً) يرى الاثنين بنياً. أضف كلمة، أو رمزاً، أو خطاً تحت الرابط.\n\n**المظهر الداكن.** كثيرون يضبطون أجهزتهم عليه. ومع المتغيرات، هو كتلة واحدة:\n\n```css\n:root { color-scheme: light dark; --text: #2b2118; --surface: #fffdf9; }\n\n@media (prefers-color-scheme: dark) {\n  :root { --text: #f0e6da; --surface: #1d1712; }\n}\n```\n\n‏`color-scheme` تخبر المتصفح أن يغيّر الحقول وشريط التمرير أيضاً. واحسب التباين **مرتين**: لون يُقرأ على الأبيض قد يضيع على الأسود.',
        'Light gray on white looks fine on the designer\'s screen. In the sun, on an old phone, it cannot be read. **Contrast** is a number worked out from two colours: from 1 (the same) to 21 (black on white).\n\n| For what? | At least |\n|---|---|\n| Plain words | **4.5** |\n| Large words: 24px, or 18.7px in bold | 3 |\n| The border of a field, an icon with a meaning | 3 |\n\nThis is what the standard WCAG asks for (at the level AA), and many offices ask for it.\n\n**How do you find it?** In F12 press the coloured square next to `color`: the number shows. And in the example a program works it out.\n\n**And do not trust colour alone.** Those who do not tell red from green (and they are many: about one man in twelve) see both as brown. Add a word, a sign, or a line below the link.\n\n**The dark look.** Many people set their machines to it. With variables it is one block:\n\n```css\n:root { color-scheme: light dark; --text: #2b2118; --surface: #fffdf9; }\n\n@media (prefers-color-scheme: dark) {\n  :root { --text: #f0e6da; --surface: #1d1712; }\n}\n```\n\n`color-scheme` tells the browser to change the fields and the scroll bar too. And work out the contrast **twice**: a colour that is read on white may be lost on black.'),
      `function light(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const pairs = [
  ["#000000", "#ffffff", "black on white"],
  ["#999999", "#ffffff", "the elegant gray"],
  ["#767676", "#ffffff", "the lightest gray that passes"],
  ["#704214", "#ffffff", "our brown on white"],
  ["#704214", "#1d1712", "our brown on the dark page"],
  ["#d9a066", "#1d1712", "a lighter brown on the dark page"],
  ["#ffffff", "#ffb300", "white on a yellow button"]
];
for (const [words, back, name] of pairs) {
  const c = contrast(words, back);
  console.log(name.padEnd(33), c.toFixed(1).padStart(5), c >= 4.5 ? "ok" : c >= 3 ? "only for large words" : "NO");
}`,
      B('لون العلامة يُقرأ جيداً على الأبيض، وعلى الصفحة الداكنة يكاد يختفي. المظهر الداكن ليس «اعكس الألوان»: لكل لون نسخة أفتح. جرّب الصفحة في المظهرين قبل النشر.', 'The brand\'s colour is read well on white, and nearly disappears on the dark page. A dark look is not “turn the colours around”: each colour needs a lighter copy. Try the page in both looks before you publish.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول غيّر 30 إلى 150 في السطر الذي يرسم الصناديق.', 'In the first example change the 30 to 150 in the line that paints the boxes.', 'العائلة نفسها بالأخضر، برقم واحد.', 'The same family in green, with one number.'),
    P('في مثال المتغيرات أصلح الخطأ الإملائي. ثم أضف `--brand` ثالثاً على فقرته وحدها.', 'In the example of the variables repair the typo. Then add a third `--brand` on its paragraph alone.', 'ثلاث فقرات بثلاثة ألوان، وقاعدة واحدة للزر.', 'Three paragraphs with three colours, and one rule for the button.'),
    P('في مثال الصورة غيّر 60% إلى 20%، ثم إلى 80%. أين يبدأ الكلام يُقرأ؟', 'In the example of the picture change 60% to 20%, and then to 80%. Where can the words be read?', 'مع 20% يضيع جزء منه على السماء.', 'With 20% a part of them is lost on the sky.'),
    P('في مثال الإطار أضف صندوقاً رابعاً يظهر حوله `box-shadow: 0 0 0 4px` بدل الإطار. هل يقفز؟', 'In the example of the borders add a fourth box that gets `box-shadow: 0 0 0 4px` in place of a border. Does it jump?', 'لا، الظل لا يأخذ مكاناً، مثل `outline`.', 'No, a shadow takes no place, like an `outline`.'),
    P('في المثال الأخير أضف ألوان موقع تحبه، واحسبها.', 'In the last example add the colours of a site that you like, and work them out.', 'ستجد واحداً على الأقل تحت 4.5، وغالباً رمادياً.', 'You will find one at least below 4.5, and mostly a gray.'),
    P('افتح صفحتك، وF12، ثم Ctrl+Shift+P واكتب `dark`، واختر `Emulate CSS prefers-color-scheme: dark`.', 'Open your page, F12, and then Ctrl+Shift+P, write `dark` and choose `Emulate CSS prefers-color-scheme: dark`.', 'ترى المظهر الداكن بلا تغيير إعداد الجهاز.', 'You see the dark look without changing your machine.')
  ],
  drills: [
    G('css', B('لون العلامة مكتوب ثلاث مرات. اجعله متغيراً `--brand` على `:root`، واستخدمه في الثلاثة. وسيغيّره الفاحص ليرى.', 'The colour of the brand is written three times. Make it a variable `--brand` on `:root`, and use it in all three. The checker will change it to see.'),
      `.title { color: #704214; }
.button { background: #704214; color: white; }
.card { border: 2px solid #704214; }`,
      `const now = () => [css(need('.title'), 'color'), css(need('.button'), 'background-color'), css(need('.card'), 'border-top-color')]
const brown = 'rgb(112, 66, 20)', green = 'rgb(0, 128, 0)'
expect(now(), [brown, brown, brown], 'the three colours at the start')
document.documentElement.style.setProperty('--brand', 'green')
expect(now(), [green, green, green], 'after --brand was changed to green')`,
      [B('‏`:root { --brand: #704214; }`.', '`:root { --brand: #704214; }`.'), B('ثم `var(--brand)` في الأماكن الثلاثة.', 'And then `var(--brand)` in the three places.')],
      `:root { --brand: #704214; }
.title { color: var(--brand); }
.button { background: var(--brand); color: white; }
.card { border: 2px solid var(--brand); }`, { html: `<div class="card">
  <h3 class="title">House blend</h3>
  <button class="button">Order</button>
</div>`, h: 150 }),
    G('css', B('في قسم العروض `.sale` يصير لون العلامة `#b3261e`، بقاعدة **واحدة** لا تذكر الزر ولا السعر.', 'In the part `.sale` the colour of the brand becomes `#b3261e`, with **one** rule that does not name the button or the price.'),
      `:root { --brand: #704214; }
.button { background: var(--brand); color: white; }
.price { color: var(--brand); }`,
      `const red = 'rgb(179, 38, 30)', brown = 'rgb(112, 66, 20)'
expect([css(need('.sale .button'), 'background-color'), css(need('.sale .price'), 'color')], [red, red], 'inside the sale')
expect([css(need('.plain .button'), 'background-color'), css(need('.plain .price'), 'color')], [brown, brown], 'outside the sale')
const rules = [...document.styleSheets].flatMap(s => [...s.cssRules]).map(r => r.selectorText || '')
assert(!rules.some(s => /\\.sale\\s+\\S/.test(s)), 'no rule for what is inside .sale: change the variable')`,
      [B('المتغير يُورَث، فغيّره على `.sale` نفسها.', 'A variable is inherited, so change it on `.sale` itself.'), B('‏`.sale { --brand: #b3261e; }`.', '`.sale { --brand: #b3261e; }`.')],
      `:root { --brand: #704214; }
.button { background: var(--brand); color: white; }
.price { color: var(--brand); }
.sale { --brand: #b3261e; }`, { html: `<p class="plain"><button class="button">Order</button> <b class="price">92</b></p>
<p class="sale"><button class="button">Order</button> <b class="price">75</b></p>`, h: 130 }),
    G('css', B('كلام أبيض فوق صورة فاتحة. ضع بينهما طبقة سوداء شفافيتها 60% على الأقل، ولوناً غامقاً تحت الصورة. ولا تغيّر لون الكلام ولا الصورة.', 'White words on a light picture. Put a black layer of at least 60% between them, and a dark colour below the picture. Change neither the words nor the picture.'),
      `.hero {
  color: white;
  padding: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='100'%3E%3Crect width='300' height='100' fill='%23dff1ff'/%3E%3C/svg%3E") center / cover;
}`,
      `const h = need('.hero'), img = css(h, 'background-image')
expect(css(h, 'color'), 'rgb(255, 255, 255)', 'the words')
const layer = img.indexOf('gradient('), picture = img.indexOf('url(')
assert(picture >= 0, 'the picture is gone')
assert(layer >= 0, 'there is no layer: use a linear-gradient')
assert(layer < picture, 'the layer is below the picture: the first in the list is on top')
const alphas = [...img.slice(0, picture).matchAll(/rgba\\(0, 0, 0, ([\\d.]+)\\)/g)].map(m => Number(m[1]))
assert(/rgb\\(0, 0, 0\\)/.test(img) || (alphas.length && Math.min(...alphas) >= 0.6), 'the layer has to be black, and at least 60%')
const c = css(h, 'background-color').match(/[\\d.]+/g).map(Number)
assert(!(c.length === 4 && c[3] === 0) && c[0] + c[1] + c[2] < 240, 'a dark colour below the picture')`,
      [B('تدرّج من اللون إلى نفسه يعطي طبقة واحدة اللون.', 'A gradient from a colour to itself gives a layer of one colour.'), B('‏`linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url(…) center / cover #3a220a`.', '`linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url(…) center / cover #3a220a`.')],
      `.hero {
  color: white;
  padding: 24px;
  background:
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='100'%3E%3Crect width='300' height='100' fill='%23dff1ff'/%3E%3C/svg%3E") center / cover #3a220a;
}`, { html: `<div class="hero">Fresh from the mountain</div>`, h: 110 }),
    G('css', B('حين يُضاف الصنف `on` يظهر إطار سماكته 3 بكسل بلون `#704214`، **ولا يتحرك شيء**: لا الصندوق ولا الكلام تحته.', 'When the class `on` is added a border of 3 pixels in `#704214` shows, and **nothing moves**: not the box, and not the words below it.'),
      `.choice {
  padding: 12px;
  background: #f3e9dc;
}
.choice.on {
  border: 3px solid #704214;
}`,
      `const c = need('.choice'), p = need('p'), at = () => [box(c).width, box(c).height, box(p).top].map(Math.round)
const before = at()
c.classList.add('on')
expect(at(), before, 'width and height of the box, and the place of the paragraph')
const b = [css(c, 'border-top-width'), css(c, 'border-top-style'), css(c, 'border-top-color')].join(' '), o = [css(c, 'outline-width'), css(c, 'outline-style'), css(c, 'outline-color')].join(' ')
assert([b, o].includes('3px solid rgb(112, 66, 20)'), 'no line of 3px in #704214 shows: border is ' + b)`,
      [B('إما أن يكون الإطار موجوداً من البداية ولا يُرى.', 'Either the border is there from the start and cannot be seen.'), B('‏`border: 3px solid transparent;` ثم `border-color`. أو `outline`.', '`border: 3px solid transparent;` and then `border-color`. Or an `outline`.')],
      `.choice {
  padding: 12px;
  background: #f3e9dc;
  border: 3px solid transparent;
}
.choice.on {
  border-color: #704214;
}`, { html: `<div class="choice">Whole beans</div>
<p>Next question</p>`, h: 130 }),
    D(B('اكتب `verdict(ratio, px, bold)`: ‏`"ok"` أو `"no"`. الكلام الكبير (24 بكسل فأكثر، أو 18.7 فأكثر وهو عريض) يكفيه 3، وغيره يحتاج إلى 4.5.', 'Write `verdict(ratio, px, bold)`: `"ok"` or `"no"`. Large words (24 pixels and more, or 18.7 and more in bold) need 3, and all others 4.5.'),
      `function verdict(ratio, px, bold) {
  return ratio > 4.5 ? 'ok' : 'no';
}`,
      { test: `expect(verdict(4.5, 16, false), 'ok', 'exactly 4.5')
expect(verdict(4.4, 16, true), 'no', 'small and bold')
expect(verdict(3.2, 24, false), 'ok', 'large')
expect(verdict(3.2, 19, true), 'ok', '19 and bold')
expect(verdict(3.2, 19, false), 'no', '19 and not bold')
expect(verdict(2.9, 40, true), 'no', 'large, and still too weak')` },
      [B('احسب أولاً: هل الكلام كبير؟ ثم الحد.', 'First find out: are the words large? And then the limit.'), B('‏`px >= 24 || (bold && px >= 18.7)`، والمقارنة `>=`.', '`px >= 24 || (bold && px >= 18.7)`, and compare with `>=`.')],
      `function verdict(ratio, px, bold) {
  const large = px >= 24 || (bold && px >= 18.7);
  return ratio >= (large ? 3 : 4.5) ? 'ok' : 'no';
}`)
  ],
  code: [
    C(B('ألوان موقع بمظهرين', 'The colours of a site with two looks'), `:root {
  color-scheme: light dark;
  --brand: hsl(30 70% 26%);      /* buttons, links, headings */
  --brand-dark: hsl(30 70% 18%); /* the same, when it is pressed */
  --on-brand: white;             /* words on the brand's colour */
  --text: hsl(30 25% 13%);
  --soft: hsl(30 12% 38%);       /* less important words: still 4.5 */
  --surface: hsl(33 50% 97%);
  --line: hsl(30 30% 82%);
  --radius: 8px;
  --shadow: 0 2px 8px rgb(0 0 0 / 12%);
}

@media (prefers-color-scheme: dark) {
  :root {
    --brand: hsl(30 60% 62%);
    --brand-dark: hsl(30 60% 72%);
    --on-brand: hsl(30 25% 10%);
    --text: hsl(33 40% 90%);
    --soft: hsl(33 15% 70%);
    --surface: hsl(28 23% 9%);
    --line: hsl(30 15% 28%);
  }
}

body { color: var(--text); background: var(--surface); }
.button { color: var(--on-brand); background: var(--brand); border-radius: var(--radius); }
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('hex color', 'لون مكتوب بست خانات', 'a colour written as # and six signs', 'Copy the hex color from the logo.'),
    W('custom property', 'متغير في CSS', 'a variable in CSS, with two dashes', 'The brand colour is a custom property.'),
    W('gradient', 'تدرّج لوني', 'one colour that turns into another', 'The gradient makes the words readable.'),
    W('border radius', 'استدارة الزوايا', 'how round the corners are', 'All cards have the same border radius.'),
    W('contrast ratio', 'نسبة التباين', 'a number for how well words stand out', 'The contrast ratio is below 4.5.'),
    W('color scheme', 'المظهر: فاتح أو داكن', 'the light or the dark look of a page', 'Test the form in both color schemes.')
  ],
  read: [
    R('MDN: Backgrounds and borders', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Backgrounds_and_borders', 'الخلفيات والإطارات والزوايا، مع أمثلة.', 'Backgrounds, borders and corners, with examples.'),
    R('WebAIM: Contrast checker', 'https://webaim.org/resources/contrastchecker/', 'ضع لونين واقرأ الرقم، بلا حساب.', 'Put in two colours and read the number, with no account.')
  ],
  challenge: B('خذ شعار متجر تعرفه، وابنِ منه ثمانية متغيرات: العلامة، والأغمق، والكلام، والخلفية، وما يقابلها في المظهر الداكن. كل زوج يُقرأ عليه كلام يجب أن يكون 4.5 أو أكثر. اكتب الأرقام بجانبها.',
        'Take the logo of a shop that you know, and make eight variables from it: the brand, a darker one, the words, the page, and the same for the dark look. Each pair with words on it has to be 4.5 or more. Write the numbers next to them.'),
  quiz: [
    T(B('اكتب كيف تقرأ المتغير `--brand` في قيمة خاصية.', 'Write how you read the variable `--brand` in the value of a property.'), ['var(--brand)', 'var(--brand);'], B('أما التعريف فيُكتب بلا `var`، هكذا: ‏`--brand: brown;`.', 'And it is set without the `var`: `--brand: brown;`.'), {}),
    T(B('كم أقل تباين مطلوب لكلام عادي حجمه 16 بكسل؟', 'What is the lowest contrast for plain words of 16 pixels?'), ['4.5', '4.5:1'], B('هذا حد المستوى AA في معيار WCAG. والكلام الكبير يكفيه 3.', 'That is the limit of WCAG AA. Large words need only 3.'), {}),
    T(B('في `hsl(30 70% 26%)`، أي رقم تزيد لتحصل على اللون نفسه أفتح؟ اكتب الرقم.', 'In `hsl(30 70% 26%)`, which number do you raise to get the same colour, but lighter? Write the number.'), ['26%', '26'], B('الأخير هو الإضاءة: من أسود 0% إلى أبيض 100%.', 'The last one is the lightness: from black at 0% to white at 100%.'), {}),
    Q(B('تريد خلفية نصف شفافة وكلاماً واضحاً فوقها. ماذا تكتب؟', 'You want a half clear background with clear words on it. What do you write?'), [
      '`background: rgb(0 0 0 / 50%)`',
      '`opacity: 0.5`',
      '`visibility: 50%`',
      '`color: rgb(255 255 255 / 50%)`'
    ], B('الشفافية في اللون وحده. و`opacity` تُبهت الكلام معها.', 'The clearness is in the colour alone. An `opacity` fades the words too.')),
    Q(B('في الملف `.button { background: blue; background: var(--brnad); }` والمتغير غير موجود. ما خلفية الزر؟', 'The file says `.button { background: blue; background: var(--brnad); }`, and there is no such variable. What is the background?'), [
      B('شفافة', 'clear'),
      B('زرقاء', 'blue'),
      B('سوداء', 'black'),
      B('بيضاء دائماً', 'always white')
    ], B('السطر صحيح شكلاً فيغلب الأزرق، ثم لا يجد قيمة. لذلك لا يعود إلى ما قبله.', 'The line is right in its form, so it wins over the blue, and then finds no value. So it does not go back to the one before.')),
    Q(B('صورة منتج في بطاقة. خلفية أم `<img>`؟', 'The picture of a product in a card. A background or an `<img>`?'), [
      B('‏`<img>` مع `alt`، فهي من المحتوى', 'an `<img>` with an `alt`, it says something'),
      B('خلفية، لأنها أسرع في التحميل دائماً', 'a background, as that always loads much faster'),
      B('خلفية، لأن `cover` تقصها', 'a background, as `cover` can cut it to fit'),
      B('لا فرق لمن يستخدم الموقع', 'no difference for those who use the site')
    ], B('الخلفية لا تُقرأ ولا يجدها البحث، وهي للزينة.', 'A background is not read and not found by a search. It is for decoration.')),
    Q(B('المصمم يعلّم الحقل الخطأ بإطار أحمر فقط. ما الناقص؟', 'The designer marks a wrong field only with a red border. What is missing?'), [
      B('كلام يقول ما الخطأ', 'words that say what is wrong'),
      B('أحمر أغمق من هذا', 'a darker red than this one'),
      B('ظل حول الحقل', 'a shadow around the field'),
      B('زوايا مستديرة', 'round corners')
    ], B('من لا يميز الأحمر لا يرى شيئاً، ومن يراه لا يعرف كيف يصلحه.', 'Those who do not see red notice nothing, and those who do not know how to repair it.')),
    Q(B('صندوق يقفز ما حوله حين تمر الفأرة فوقه ويظهر إطاره. ما الحل؟', 'What is around a box jumps when its border shows under the mouse. What is the repair?'), [
      B('إطار شفاف من البداية، ويتغير لونه', 'a clear border from the start, then a colour'),
      B('إطار أنحف بكثير حتى لا يُلاحظ القفز', 'a much thinner border, so that nobody notices it'),
      B('‏`margin` أكبر حول كل الصناديق', 'a larger `margin` around all of the boxes'),
      B('حذف الإطار من الموقع كله', 'no border on the whole site')
    ], B('المكان محجوز من قبل، فلا شيء يتحرك. و`outline` تصلح أيضاً.', 'The place was kept before, so nothing moves. An `outline` would do too.')),
    O(B('رتّب من الأعلى (الأقرب إلى العين) إلى الأسفل:', 'Put them in order from the top (nearest to the eye) to the bottom.'), [
      B('الكلام', 'the words'),
      B('أول صورة في `background`', 'the first picture in `background`'),
      B('ثاني صورة في `background`', 'the second picture in `background`'),
      '`background-color`'
    ], B('لهذا تُكتب الطبقة الغامقة قبل الصورة، واللون في الأخير.', 'That is why the dark layer is written before the picture, and the colour comes last.'))
  ]
};
