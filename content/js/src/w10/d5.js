// JavaScript week 10, day 5 — letters: families and what stands in when one is missing, a font file of your own, a scale of sizes, lines that are easy to read, Arabic, and Arabic with English and numbers in one line.
// Checked 2027-01-02 in Edge; the widths and the order of the mixed lines are measured on the page.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كلام مريح للعين، بلغتين', 'Words that rest the eye, in two languages'),
  goal: B('تختار خطاً وبديله، وتبني سلّم أحجام، وتكتب سطوراً تُقرأ بسهولة، وتكتب العربية والإنجليزية والأرقام في سطر واحد بلا انقلاب.',
        'Choose a font and what stands in for it, build a scale of sizes, write lines that are easy to read, and put Arabic, English and numbers into one line without anything turning around.'),
  learn: [
    L(B('قائمة خطوط، لا خط واحد', 'A list of fonts, and not one font'),
      B('```css\nbody { font-family: "Segoe UI", Tahoma, sans-serif; }\n```\n\nتقترح قائمة، ويأخذ المتصفح **أول خط موجود عند الزائر**. والأخير عائلة عامة، موجودة دائماً:\n\n| العائلة | الشكل |\n|---|---|\n| `sans-serif` | بلا زوائد. للشاشات |\n| `serif` | بزوائد، كالكتب |\n| `monospace` | كل حرف بالعرض نفسه: كود وأرقام |\n| `system-ui` | خط الجهاز نفسه |\n\n**وليس الاختيار للصفحة كلها، بل لكل حرف.** إذا لم يكن في الخط الأول حروف عربية، أخذ الإنجليزية منه والعربية من الخط التالي. لهذا ترى صفحات كلامها العربي بخط لا يشبه عنوانها.\n\n**خط الجهاز أفضل بداية.** جاهز بلا تحميل، ومألوف، وفيه العربية:\n\n```css\nfont-family: system-ui, "Segoe UI", Tahoma, sans-serif;\n```\n\n- اسم فيه مسافة يُكتب بين علامتي تنصيص.\n- لا تكتب خطاً على جهازك ولا تسأل: هل هو عند غيري؟ خط اشتراه المصمم ليس عند الزوار.\n\n**كم خطاً في الصفحة؟** واحد يكفي، واثنان أقصى شيء. الفرق يصنعه **الحجم والوزن**.',
        '```css\nbody { font-family: "Segoe UI", Tahoma, sans-serif; }\n```\n\nYou offer a list, and the browser takes **the first font that the visitor has**. The last one is a general family, and it is always there:\n\n| The family | Its look |\n|---|---|\n| `sans-serif` | plain ends. For screens |\n| `serif` | with small feet, as in books |\n| `monospace` | each letter equally wide: code and numbers |\n| `system-ui` | the font of the machine itself |\n\n**And it is not chosen for the whole page, but for each letter.** When the first font has no Arabic letters, the English comes from it and the Arabic from the next one. That is why you see pages whose Arabic words do not look like their headings.\n\n**The font of the machine is the best start.** It is there without loading, people know it, and it has Arabic:\n\n```css\nfont-family: system-ui, "Segoe UI", Tahoma, sans-serif;\n```\n\n- A name with a space in it stands in quotes.\n- Do not write a font that you have without asking: do others have it? A font that the designer bought is not on the visitors\' machines.\n\n**How many fonts in a page?** One is enough, and two are the most. The difference is made by **size and weight**.'),
      `<style>
  p { font-size: 20px; margin: 4px 0; }
  .a { font-family: sans-serif; }
  .b { font-family: serif; }
  .c { font-family: monospace; }
  .d { font-family: "A Font Nobody Has", monospace; }
  .e { font-family: "A Font Nobody Has"; }
</style>
<p><span class="a">Mokha 1110 iiii</span></p>
<p><span class="b">Mokha 1110 iiii</span></p>
<p><span class="c">Mokha 1110 iiii</span></p>
<p><span class="d">Mokha 1110 iiii</span></p>
<p><span class="e">Mokha 1110 iiii</span></p>

<script>
  const width = name => Math.round(document.querySelector("." + name).getBoundingClientRect().width);
  for (const name of ["a", "b", "c", "d", "e"]) console.log(name, getComputedStyle(document.querySelector("." + name)).fontFamily.padEnd(34), "width", width(name));
  console.log("d looks like c:", width("d") === width("c"));
  console.log("e looks like b:", width("e") === width("b"), "<- nothing was offered, so the browser chose");
</script>`,
      B('السطر الأخير بلا عائلة عامة في آخره. المتصفح اختار خطه هو، فصار الموقع الحديث كأنه كتاب قديم. انظر إلى آخر كلمة في كل `font-family`.', 'The last line has no general family at its end. The browser took its own font, and the modern site looks like an old book. Look at the last word of each `font-family`.'), { run: 'html' }),
    L(B('خط من ملف عندك', 'A font from a file of your own'),
      B('تريد خطاً ليس على أجهزة الناس؟ ضع ملفه في موقعك:\n\n```css\n@font-face {\n  font-family: "Shop";\n  src: url("fonts/shop.woff2") format("woff2");\n  font-weight: 400 700;\n  font-display: swap;\n}\nh1 { font-family: "Shop", system-ui, sans-serif; }\n```\n\n- **‏`font-family`** هنا اسم **تخترعه أنت**.\n- **WOFF2** هو النوع الوحيد الذي تحتاجه اليوم.\n- **‏`font-weight: 400 700`** لخط متغير: ملف واحد فيه كل الأوزان بينهما.\n- **‏`font-display: swap`**: أظهر الكلام بخط الجهاز حتى يصل الملف. بدونها قد يبقى **الكلام مخفياً** لثوانٍ.\n\n**والثمن؟** الملف العربي أكبر من الإنجليزي، لأن حروفه وأشكالها أكثر. وكل وزن في ملف وحده ثمن آخر. اسأل: هل يستحق العنوان كل هذا الانتظار؟\n\n**خطوط Google؟** رابط واحد وتعمل. لكنك ترسل عنوان كل زائر إلى طرف آخر. أكثر خطوطها مسموح بتحميلها ووضعها في موقعك: أسرع، ولا أحد غيرك يعرف زوارك.\n\n**والحق في الخط.** الخطوط أعمال لها أصحاب. اقرأ الرخصة قبل أن ترفع الملف: «مجاني للاستخدام الشخصي» لا تعني متجراً. وابحث عن رخصة OFL: تسمح بالموقع والتجارة.',
        'You want a font that is not on people\'s machines? Put its file into your site:\n\n```css\n@font-face {\n  font-family: "Shop";\n  src: url("fonts/shop.woff2") format("woff2");\n  font-weight: 400 700;\n  font-display: swap;\n}\nh1 { font-family: "Shop", system-ui, sans-serif; }\n```\n\n- **`font-family`** is here a name that **you make up**.\n- **WOFF2** is the only kind you need today.\n- **`font-weight: 400 700`** is for a variable font: one file has all the weights between them.\n- **`font-display: swap`**: show the words in the machine\'s font until the file comes. Without it **the words may stay hidden** for some seconds.\n\n**And the price?** A file with Arabic is larger than one with English, as it has more letters and more shapes for them. Each weight in its own file costs again. Ask: is the heading worth the wait?\n\n**Google\'s fonts?** One link, and they work. But you send the address of every visitor to somebody else. Most of its fonts may be loaded down and put into your own site: that is faster, and nobody but you knows your visitors.\n\n**And the right to a font.** Fonts are works that have owners. Read the licence before you put the file up: “free for personal use” does not mean a shop. And look for the OFL licence: it allows sites and trade.'),
      `<style>
  @font-face { font-family: "Shop"; src: url("no-such-font.woff2") format("woff2"); font-display: swap; }
  .title { font-family: "Shop", monospace; font-size: 26px; }
  .plain { font-family: monospace; font-size: 26px; }
</style>
<p class="title"><span>Mokha Coffee</span></p>
<p class="plain"><span>Mokha Coffee</span></p>

<script>
  const width = sel => Math.round(document.querySelector(sel + " span").getBoundingClientRect().width);
  console.log("title:", width(".title"), "| plain:", width(".plain"));
  document.fonts.load('26px "Shop"').then(
    () => console.log("the file came"),
    () => { const [face] = document.fonts; console.log("the file did not come, and its state is:", face.status); console.log("the words are still there:", width(".title") > 0); }
  );
</script>`,
      B('الملف لم يصل والكلام ظاهر بخط آخر، ولا أحد لاحظ. جميل للزائر، وخطر عليك: قد تعمل شهراً وأنت تظن أن الخط يظهر للناس. افتح `Network`، واختر `Font`، وانظر.', 'The file did not come, and the words show in another font, and nobody noticed. That is good for the visitor and a danger for you: for a month you may think that people see the font. Open `Network`, choose `Font`, and look.'), { run: 'html' }),
    L(B('أحجام على سلّم، وأوزان', 'Sizes on a scale, and weights'),
      B('مثل المسافات، لا تخترع حجماً كل مرة. اختر أساساً ونسبة، واضرب:\n\n| | النسبة 1.25 | لماذا؟ |\n|---|---|---|\n| صغير | 0.8rem | ملاحظة |\n| **الأساس** | **1rem** | الكلام |\n| | 1.25rem | `h3`، ومقدمة |\n| | 1.563rem | `h2` |\n| | 1.953rem | |\n| كبير | 2.441rem | `h1` |\n\nخمسة أحجام تكفي صفحة كاملة. حجمان متقاربان، مثل 17 و18، يبدوان خطأ لا اختياراً. إذا كان هناك فرق فليكن **واضحاً**.\n\n**الأساس 16 بكسل على الأقل.** ولا تكتب `html { font-size: 62.5% }` ولا `px` على `html`: تلغي اختيار من كبّر الخط في متصفحه.\n\n**حجم يتغير مع الشاشة** بسطر واحد:\n\n```css\nh1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem); }\n```\n\n«أقل شيء، والمطلوب، وأكثر شيء». تفاصيله الأسبوع القادم.\n\n**الوزن** رقم من 100 إلى 900. العادي 400، والعريض 700. وإن لم يكن الوزن في الخط أخذ المتصفح أقرب وزن، أو رسم عريضاً مزيفاً. والعريض لكلمة في السطر، لا لفقرة: حين يكون كل شيء مهماً لا شيء مهم.\n\n**الأرقام في جدول:** ‏`font-variant-numeric: tabular-nums` تجعل الأرقام بالعرض نفسه، فتقف الخانات تحت بعضها.',
        'As with spaces, do not invent a size each time. Choose a base and a step, and multiply:\n\n| | The step 1.25 | For what? |\n|---|---|---|\n| Small | 0.8rem | a note |\n| **The base** | **1rem** | the words |\n| | 1.25rem | an `h3`, a first paragraph |\n| | 1.563rem | an `h2` |\n| | 1.953rem | |\n| Large | 2.441rem | the `h1` |\n\nFive sizes are enough for a whole page. Two that are near, like 17 and 18, look like a mistake and not like a choice. If there is a difference, let it be **clear**.\n\n**The base is 16 pixels at least.** And write no `html { font-size: 62.5% }` and no `px` on the `html`: it takes away the choice of those who made the letters of their browser larger.\n\n**A size that changes with the screen**, in one line:\n\n```css\nh1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem); }\n```\n\n“The least, what I want, the most”. More about it next week.\n\n**The weight** is a number from 100 to 900. Normal is 400, and bold is 700. If the font does not have that weight, the browser takes the nearest, or draws a false bold. And bold is for a word in a line, not for a paragraph: when everything is important, nothing is.\n\n**Numbers in a table:** `font-variant-numeric: tabular-nums` makes all digits equally wide, so the places stand below each other.'),
      `<style>
  body { font-family: "Segoe UI", system-ui, sans-serif; }
  td { font-size: 22px; text-align: right; padding: 0 12px; }
  .same { font-variant-numeric: tabular-nums; }
  .free { font-variant-numeric: proportional-nums; }
</style>
<div id="scale"></div>
<table>
  <tr><td><span class="free">1,111</span></td><td><span class="same">1,111</span></td></tr>
  <tr><td><span class="free">8,808</span></td><td><span class="same">8,808</span></td></tr>
</table>

<script>
  const step = 1.25, scale = document.getElementById("scale");
  for (const [n, name] of [[-1, "a note"], [0, "the words"], [1, "h3"], [2, "h2"], [4, "h1"]]) {
    const size = (step ** n).toFixed(3).replace(/\\.?0+$/, "") + "rem";
    const line = document.createElement("div");
    line.style.fontSize = size;
    line.textContent = name;
    scale.append(line);
    console.log(name.padEnd(10), size.padEnd(9), getComputedStyle(line).fontSize);
  }
  for (const kind of ["free", "same"]) {
    const [a, b] = [...document.querySelectorAll("." + kind)].map(el => el.getBoundingClientRect().width.toFixed(1));
    console.log(kind, "->", a, b, a === b ? "the places stand in line" : "they do not");
  }
</script>`,
      B('من يضبط خط متصفحه على 20 يجد موقعك بـ16، لأنك كتبت `html { font-size: 16px }`. سطر واحد «للتأكد» ألغى إعداداً يحتاجه. احذفه: 16 هي القيمة الافتراضية أصلاً.', 'Somebody set the letters of their browser to 20, and finds your site at 16, because you wrote `html { font-size: 16px }`. One line “to be sure” took away a setting that they need. Remove it: 16 is what you get anyway.'), { run: 'html' }),
    L(B('سطور مريحة للعين', 'Lines that rest the eye'),
      B('**طول السطر.** على شاشة عريضة يصير السطر من 180 حرفاً، فتضيع العين حين ترجع إلى أول التالي. المريح من 45 إلى 75 حرفاً:\n\n```css\np { max-width: 65ch; }\n```\n\n**ارتفاع السطر** (`line-height`). الكلام 1.5 إلى 1.7، والعنوان الكبير 1.1 إلى 1.3. والعربية تحتاج إلى أكثر من الإنجليزية: نقط تحت الحروف، وحركات فوقها.\n\nاكتبه **بلا وحدة**: ‏`line-height: 1.6`. مع الوحدة (`1.6em`) يُحسب مرة عند الأب، ويرث العنوان الكبير ارتفاع الكلام الصغير، فتقع سطوره بعضها فوق بعض.\n\n**المحاذاة.** أول السطر: `text-align: start`. الوسط لسطر أو سطرين فقط. و`justify` تترك فراغات كالأنهار بين الكلمات.\n\n**تفاصيل تنهي العمل:**\n\n| المشكلة | السطر |\n|---|---|\n| كلمة وحيدة في آخر سطر العنوان | `text-wrap: balance` |\n| رابط طويل يخرج من البطاقة | `overflow-wrap: anywhere` |\n| اسم طويل يجب أن يبقى سطراً | الثلاثة معاً، أسفله |\n\n```css\n.one-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n```\n\nيظهر `…` في آخره. وما قُطع **لا يُقرأ**، فلا تقطع سعراً ولا تحذيراً.',
        '**The length of a line.** On a wide screen a line gets 180 letters, and the eye is lost when it goes back to the start of the next. From 45 to 75 is good:\n\n```css\np { max-width: 65ch; }\n```\n\n**The height of a line** (`line-height`). For words 1.5 to 1.7, and for a large heading 1.1 to 1.3. Arabic needs more than English: it has dots below its letters, and signs above them.\n\nWrite it **without a unit**: `line-height: 1.6`. With a unit (`1.6em`) it is worked out once, at the parent, and a large heading inherits the height of the small words, so that its lines fall onto each other.\n\n**Where it is lined up.** At the start of the line: `text-align: start`. The middle is for one or two lines only. And `justify` leaves holes like rivers between the words.\n\n**Details that finish the work:**\n\n| The trouble | The line |\n|---|---|\n| One lonely word in the last line of a heading | `text-wrap: balance` |\n| A long link runs out of the card | `overflow-wrap: anywhere` |\n| A long name must stay on one line | all three together, below |\n\n```css\n.one-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n```\n\nA `…` shows at its end. And what was cut **cannot be read**, so never cut a price or a warning.'),
      `<style>
  .unit   { font-size: 16px; line-height: 1.5em; width: 260px; }
  .number { font-size: 16px; line-height: 1.5;   width: 260px; }
  h2 { font-size: 36px; margin: 0 0 12px; background: #f3e9dc; }
  .card { width: 180px; border: 1px solid gray; margin-bottom: 8px; }
  .wrap { overflow-wrap: anywhere; }
  .cut { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
<div class="unit"><h2>Roasted on Sunday</h2></div>
<div class="number"><h2>Roasted on Sunday</h2></div>
<div class="card">https://mokha.example/coffee/yirgacheffe-250g</div>
<div class="card wrap">https://mokha.example/coffee/yirgacheffe-250g</div>
<div class="card cut">Gift box with two cups, 150 SAR</div>

<script>
  for (const box of document.querySelectorAll(".unit h2, .number h2"))
    console.log(box.parentElement.className.padEnd(6), "letters 36, a line is", getComputedStyle(box).lineHeight, "high");
  for (const card of document.querySelectorAll(".card"))
    console.log(card.className.padEnd(9), "room", card.clientWidth, "| words need", card.scrollWidth, card.scrollWidth > card.clientWidth ? (card.matches(".cut") ? "-> cut: nobody sees the price" : "-> they run out") : "-> ok");
</script>`,
      B('البطاقة الأخيرة تبدو مرتبة، لكن `150 SAR` ليست فيها. لم يشتكِ أحد؛ اختفى السعر فقط. اختبر كل بطاقة بأطول اسم عندك، لا بأقصره.', 'The last card looks tidy, but `150 SAR` is not in it. Nobody complained; only the price is gone. Try each card with the longest name you have, and not with the shortest.'), { run: 'html' }),
    L(B('عربي وإنجليزي وأرقام في سطر واحد', 'Arabic, English and numbers in one line'),
      B('اكتب `dir="rtl"` على الصفحة، فيعرف المتصفح أن السطر يبدأ من اليمين. ثم يرتب كل جزء باتجاهه: العربي من اليمين، والإنجليزي والأرقام من اليسار. وينجح غالباً.\n\n**ويخطئ عند العلامات** على حدود اللغتين: قوس، أو نقطة، أو `+`. العلامة بلا لغة، فتتبع جيرانها.\n\n| ما كتبته في صفحة عربية | ما يظهر |\n|---|---|\n| رقم `+966 50…` | قد تظهر `+` في الجهة الأخرى |\n| اسم إنجليزي ثم `!` | تنتقل `!` إلى أول الاسم |\n| اسم كتبه زائر | قد يقلب ترتيب ما بعده |\n\n**الحل: اعزل ما لغته مختلفة.**\n\n- ‏`<bdi>` حول اسم **لا تعرف لغته**: اسم زائر، أو منتج.\n- ‏`<span dir="ltr">` حول ما تعرف أنه من اليسار: هاتف، وكود، ورابط.\n- ‏`dir="auto"` على حقل: يأخذ اتجاهه من أول حرف يكتبه الزائر.\n\n**وقواعد للعربية:**\n\n- **لا `letter-spacing` أبداً.** تفصل الحروف المتصلة: «م و ك ا».\n- **لا مائل (`italic`).** ليس من الخط العربي، والمتصفح يميله بالقوة. استخدم الوزن أو اللون.\n- **‏`text-transform: uppercase`** لا تفعل شيئاً للعربية، فلا تعتمد عليها في التصميم.\n- زد حجم الخط العربي قليلاً، فحروفه تبدو أصغر بالرقم نفسه.\n\nولذلك قواعد لكل لغة: ‏`:lang(ar) { line-height: 1.8; }`.',
        'Write `dir="rtl"` on the page, and the browser knows that a line begins at the right. Then it puts each part in its own direction: Arabic from the right, English and numbers from the left. Mostly that works.\n\n**It fails at the signs** on the border of two languages: a bracket, a full stop, a `+`. A sign has no language, so it follows its neighbours.\n\n| What you wrote in an Arabic page | What shows |\n|---|---|\n| The number `+966 50…` | the `+` may show on the other side |\n| An English name and then `!` | the `!` goes to the start of the name |\n| A name that a visitor wrote | it may turn what comes after it |\n\n**The answer: keep apart what is in another language.**\n\n- `<bdi>` around a name whose language you **do not know**: a visitor\'s name, a product.\n- `<span dir="ltr">` around what you know runs from the left: a phone, code, a link.\n- `dir="auto"` on a field: it takes its direction from the first letter that the visitor writes.\n\n**And rules for Arabic:**\n\n- **Never a `letter-spacing`.** It pulls joined letters apart.\n- **No `italic`.** It does not belong to Arabic writing, and the browser bends the letters by force. Use the weight or a colour.\n- **`text-transform: uppercase`** does nothing to Arabic, so do not build your design on it.\n- Make Arabic letters a little larger, as they look smaller with the same number.\n\nSo there are rules for each language: `:lang(ar) { line-height: 1.8; }`.'),
      `<div dir="rtl" lang="ar" style="font-size: 20px">
  <p id="bad">الجوال: <span>+966 50 000 0000</span></p>
  <p id="good">الجوال: <span dir="ltr">+966 50 000 0000</span></p>
  <p id="bad2">العميل Reem! طلب 3 أكياس</p>
  <p id="good2">العميل <bdi>Reem!</bdi> طلب 3 أكياس</p>
  <p>موكا <span style="letter-spacing: 4px">موكا</span></p>
</div>

<script>
  function place(id, sign, letters) {
    const walk = document.createTreeWalker(document.getElementById(id), NodeFilter.SHOW_TEXT);
    const at = {};
    while (walk.nextNode()) for (const part of [sign, letters]) {
      const i = walk.currentNode.data.indexOf(part);
      if (i < 0) continue;
      const range = document.createRange();
      range.setStart(walk.currentNode, i); range.setEnd(walk.currentNode, i + part.length);
      at[part] = range.getBoundingClientRect().left;
    }
    console.log(id.padEnd(6), sign, at[sign] < at[letters] ? "stands left of" : "stands right of", letters);
  }
  place("bad", "+", "966");
  place("good", "+", "966");
  place("bad2", "!", "Reem");
  place("good2", "!", "Reem");
</script>`,
      B('رقم هاتف مقلوب يُنسخ ويُتصل به، ومبلغ سالب تظهر إشارته في الجهة الأخرى فيُقرأ موجباً. كل رقم وكود وبريد داخل كلام عربي: اعزله.', 'A phone that is turned around is copied and called, and an amount below zero shows its sign on the other side and is read as if it were above. Each number, code and mail inside Arabic words: keep it apart.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول أضف `sans-serif` إلى `.e`. أي سطر يشبه الآن؟', 'In the first example add `sans-serif` to `.e`. Which line does it look like now?', 'يساوي عرض `a`.', 'It is as wide as `a`.'),
    P('في مثال الملف احذف `monospace` من `.title`. ماذا يرى الزائر؟', 'In the example of the file remove `monospace` from `.title`. What does a visitor see?', 'خط المتصفح الافتراضي، والعرضان مختلفان.', 'The browser\'s own font, and the two widths differ.'),
    P('في مثال السلّم غيّر `step` إلى 1.5. هل يصلح هذا لهاتف؟', 'In the example of the scale change `step` to 1.5. Is it good for a phone?', '‏`h1` صار 81 بكسل: أكبر من اللازم. النسب الهادئة للشاشات الصغيرة.', 'The `h1` is 81 pixels: too large. Calm steps are for small screens.'),
    P('في مثال السطور أصلح البطاقة الأخيرة ليظهر السعر دائماً.', 'In the example of the lines repair the last card so that the price always shows.', 'ضع السعر في عنصر وحده، أو اترك الاسم ينزل إلى سطر ثانٍ.', 'Put the price into an element of its own, or let the name go onto a second line.'),
    P('في المثال الأخير أضف سطراً فيه `-50 SAR` داخل كلام عربي، مع عزل وبلا عزل.', 'In the last example add a line with `-50 SAR` inside Arabic words, kept apart and not.', 'بلا عزل قد تنتقل الإشارة إلى الجهة الأخرى.', 'When it is not kept apart, the sign may go to the other side.'),
    P('اختر فقرة في أي موقع، وعُدّ حروف سطر واحد. ثم غيّر `max-width` من `Styles`.', 'Choose a paragraph on any site, and count the letters of one line. Then change its `max-width` in `Styles`.', 'قارن بنفسك: أيهما قرأته أسرع؟', 'Compare for yourself: which did you read faster?')
  ],
  drills: [
    G('css', B('الكود يجب أن يظهر بحروف متساوية العرض. الخط الأول `"Cascadia Code"`، وإن لم يوجد فالعائلة العامة المناسبة. وباقي الصفحة `system-ui` ثم `sans-serif`.', 'Code has to show in letters that are equally wide. The first font is `"Cascadia Code"`, and if it is missing the right general family. The rest of the page is `system-ui` and then `sans-serif`.'),
      `code {
  font-family: "Cascadia Code";
}`,
      `const list = el => css(el, 'font-family').split(',').map(f => f.trim().replace(/["']/g, ''))
expect(list(need('code')), ['Cascadia Code', 'monospace'], 'the fonts of code')
expect(list(document.body), ['system-ui', 'sans-serif'], 'the fonts of the page')
expect(list(need('p')), ['system-ui', 'sans-serif'], 'the paragraph takes them from the page')`,
      [B('العائلة العامة بلا علامتي تنصيص، وفي آخر القائمة.', 'A general family has no quotes, and comes last in the list.'), B('‏`font-family: "Cascadia Code", monospace;`.', '`font-family: "Cascadia Code", monospace;`.')],
      `body {
  font-family: system-ui, sans-serif;
}
code {
  font-family: "Cascadia Code", monospace;
}`, { html: `<p>Run this line:</p>
<code>node stock.mjs</code>`, h: 110 }),
    G('css', B('اجعل الفقرة مريحة: السطر لا يزيد على 60 حرفاً (`ch`)، وارتفاعه 1.6 **بحيث يرث العنوان النسبة لا الرقم**. اكتب الارتفاع على `article`.', 'Make the words easy to read: a line has no more than 60 letters (`ch`), and its height is 1.6 **in such a way that the heading inherits the step and not the number**. Write the height on the `article`.'),
      `article {
  line-height: 1.6em;
}
h2 {
  font-size: 32px;
  margin: 0;
}`,
      `const a = need('article'), p = need('p'), h = need('h2')
near(parseFloat(css(p, 'line-height')), 25.6, 'a line of the paragraph is', 0.2)
near(parseFloat(css(h, 'line-height')), 51.2, 'a line of the heading is', 0.2)
const probe = document.createElement('div'); probe.style.width = '60ch'; p.after(probe)
near(box(p).width, box(probe).width, 'the width of the paragraph (60ch is)', 1)`,
      [B('ارتفاع السطر رقم بلا وحدة.', 'The height of a line is a number without a unit.'), B('‏`p { max-width: 60ch; }`.', '`p { max-width: 60ch; }`.')],
      `article {
  line-height: 1.6;
}
h2 {
  font-size: 32px;
  margin: 0;
}
p {
  max-width: 60ch;
}`, { html: `<article>
  <h2>Our coffee</h2>
  <p>We roast on Sunday, early in the morning, and we send it out on the same day, so that it is at your door while it is still fresh and the whole street knows about it.</p>
</article>`, h: 200, w: 800 }),
    G('css', B('الاسم الطويل يبقى سطراً واحداً، ويُقطع بـ`…`. والسعر تحته يظهر كاملاً دائماً.', 'A long name stays on one line, and is cut with a `…`. The price below it always shows in full.'),
      `.card {
  width: 180px;
  border: 1px solid gray;
}`,
      `const n = need('.name'), p = need('.price')
assert(box(n).height < 30, 'the name takes more than one line')
assert(box(n).width <= 181, 'the name is wider than the card')
assert(n.scrollWidth > n.clientWidth, 'the name is not cut')
expect(css(n, 'text-overflow'), 'ellipsis', 'the sign at the end')
expect(css(n, 'overflow-x'), 'hidden', 'what runs out of the name')
assert(css(p, 'white-space') === 'normal' || p.scrollWidth <= p.clientWidth, 'the price is cut too')
assert(css(p, 'text-overflow') !== 'ellipsis', 'the price must not be cut')`,
      [B('ثلاثة أسطر على `.name`: لا تنزل، واخفِ الزائد، وضع العلامة.', 'Three lines on `.name`: do not break, hide what is too much, put the sign.'), B('‏`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.', '`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.')],
      `.card {
  width: 180px;
  border: 1px solid gray;
}
.name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`, { html: `<div class="card">
  <div class="name">Gift box with two cups and a spoon</div>
  <div class="price">150 SAR</div>
</div>`, h: 110 }),
    G('html', B('في هذه الصفحة العربية: اعزل رقم الهاتف من اليسار إلى اليمين، واعزل اسم العميل الذي لا تعرف لغته بالعنصر المناسب، واجعل الحقل يأخذ اتجاهه مما يُكتب فيه.', 'In this Arabic page: keep the phone number apart, from left to right; keep the customer\'s name, whose language you do not know, apart with the right element; and let the field take its direction from what is written in it.'),
      `<p>الجوال: +966 50 000 0000</p>
<p>العميل: Reem!</p>
<input name="note" value="Ring the bell">`,
      `const holder = part => $$('p *').find(el => text(el).replace(/\\s/g, '') === part.replace(/\\s/g, ''))
const phone = holder('+966 50 000 0000')
assert(phone, 'put only the number into an element of its own')
expect(css(phone, 'direction'), 'ltr', 'the direction of the number')
const name = holder('Reem!')
assert(name && name.matches('bdi, bdi *, [dir="auto"]'), 'the name needs a bdi around it')
expect(need('input').getAttribute('dir'), 'auto', 'the dir of the field')
expect(css(need('input'), 'direction'), 'ltr', 'the field with English words in it')`,
      [B('‏`<span dir="ltr">` للرقم، و`<bdi>` للاسم.', 'A `<span dir="ltr">` for the number, and a `<bdi>` for the name.'), B('‏`dir="auto"` على الحقل.', '`dir="auto"` on the field.')],
      `<p>الجوال: <span dir="ltr">+966 50 000 0000</span></p>
<p>العميل: <bdi>Reem!</bdi></p>
<input name="note" value="Ring the bell" dir="auto">`, { h: 150, dir: 'rtl' }),
    D(B('اكتب `typeScale(base, step, count)`: قائمة بأحجام بالـ`rem`، تبدأ بـ`base` ويُضرب كل حجم في `step`. كل رقم بثلاث خانات عشرية على الأكثر.', 'Write `typeScale(base, step, count)`: a list of sizes in `rem` that begins with `base`, and each is multiplied by `step`. Each number has three decimals at most.'),
      `function typeScale(base, step, count) {
  return [base + 'rem'];
}`,
      { test: `expect(typeScale(1, 1.25, 5), ['1rem', '1.25rem', '1.563rem', '1.953rem', '2.441rem'], 'the step 1.25')
expect(typeScale(1, 1.5, 3), ['1rem', '1.5rem', '2.25rem'], 'the step 1.5')
expect(typeScale(0.8, 1.2, 1), ['0.8rem'], 'only one')` },
      [B('الحجم رقم n هو `base * step ** n`.', 'The size number n is `base * step ** n`.'), B('‏`Number(x.toFixed(3))` تحذف الأصفار الزائدة.', '`Number(x.toFixed(3))` takes away the zeros at the end.')],
      `function typeScale(base, step, count) {
  return Array.from({ length: count }, (_, n) => Number((base * step ** n).toFixed(3)) + 'rem');
}`)
  ],
  code: [
    C(B('كلام مقروء بلغتين', 'Words that are read in two languages'), `body {
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  line-height: 1.6;                       /* no unit: each element takes its own */
}
:lang(ar) { line-height: 1.8; }

h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem); line-height: 1.2; text-wrap: balance; }
h2 { font-size: 1.563rem; line-height: 1.3; }
h3 { font-size: 1.25rem; }
small { font-size: 0.8rem; }

p, li { max-width: 65ch; overflow-wrap: anywhere; }
td.number { font-variant-numeric: tabular-nums; text-align: right; }
code, .phone { direction: ltr; unicode-bidi: isolate; }

.one-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('font family', 'عائلة الخط', 'the fonts that you offer, in order', 'The font family ends with sans-serif.'),
    W('fallback font', 'خط بديل', 'the font that is used when the first is missing', 'The fallback font has Arabic letters.'),
    W('line height', 'ارتفاع السطر', 'how far the lines stand from each other', 'Arabic needs a larger line height.'),
    W('web font', 'خط يُحمّل من موقع', 'a font that comes with the page', 'The web font came after two seconds.'),
    W('ellipsis', 'علامة القطع …', 'three dots for words that were cut', 'The ellipsis hides the price.'),
    W('bidirectional text', 'نص باتجاهين', 'text with two directions in one line', 'Test bidirectional text with a phone number.')
  ],
  read: [
    R('MDN: Fundamental text styling', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Fundamentals', 'الخط والحجم والوزن والمسافات، مع محرر تجرّب فيه.', 'Font, size, weight and spaces, with an editor to try them.'),
    R('W3C: Inline markup and bidirectional text', 'https://www.w3.org/International/articles/inline-bidi-markup/', 'لماذا تنقلب العلامات، وكيف تُعزل، بأمثلة عربية.', 'Why signs turn around, and how to keep them apart, with Arabic examples.')
  ],
  challenge: B('اكتب فاتورة صغيرة بالعربية فيها: اسم عميل بالإنجليزية، ورقم هاتف دولي، ومبلغ سالب، ونسبة مئوية، ورابط طويل. ثم اعرضها لشخص واسأله أن يقرأ كل رقم بصوت عالٍ.',
        'Write a small bill in Arabic with: a customer\'s name in English, a phone with the country\'s code, an amount below zero, a percentage and a long link. Then show it to somebody, and ask them to read each number aloud.'),
  quiz: [
    T(B('أي عائلة عامة تضعها في آخر القائمة للكود، لتتساوى الحروف في العرض؟', 'Which general family comes last in the list for code, so that all letters are equally wide?'), ['monospace'], B('كل حرف بعرض واحد، فتقف الأعمدة تحت بعضها.', 'Each letter has one width, so the columns stand below each other.'), {}),
    T(B('حجم الكلام 20 بكسل، و`line-height: 1.5`. كم بكسلاً ارتفاع السطر؟', 'The letters are 20 pixels, with `line-height: 1.5`. How many pixels high is a line?'), ['30', '30px'], B('الرقم بلا وحدة يُضرب في حجم العنصر نفسه.', 'A number without a unit is multiplied by the size of the element itself.'), {}),
    T(B('اكتب اسم العنصر الذي تضعه حول اسم زائر لا تعرف لغته.', 'Write the name of the element that goes around a visitor\'s name when you do not know its language.'), ['bdi', '<bdi>'], B('يعزل الاسم وحده، فلا يقلب ترتيب ما حوله في السطر.', 'It keeps the name apart, so that it does not turn what is around it.'), {}),
    Q(B('الخط الأول في القائمة ليس فيه حروف عربية، وفي الفقرة كلام باللغتين. ماذا يحدث؟', 'The first font of the list has no Arabic letters, and a paragraph has both languages. What happens?'), [
      B('الإنجليزية من الأول، والعربية من التالي', 'English from the first, Arabic from the next'),
      B('الفقرة كلها تأخذ الخط الثاني لتتشابه', 'the whole paragraph takes the second of them'),
      B('تظهر العربية مربعات فارغة دائماً', 'the Arabic always shows as empty boxes'),
      B('يتجاهل المتصفح القائمة كلها', 'the browser passes over the list')
    ], B('الاختيار لكل حرف وحده، فاختر خطين يتشابهان.', 'The choice is made for each letter, so choose two that look alike.')),
    Q(B('ماذا تفعل `font-display: swap`؟', 'What does `font-display: swap` do?'), [
      B('تظهر الكلام بخط آخر حتى يصل الملف', 'shows the words in another font until the file comes'),
      B('تبدّل الخط كل مرة تُفتح فيها الصفحة', 'changes the font each time that the page is opened'),
      B('تحمّل الخط من أقرب خادم للزائر', 'fetches the font from the server that is nearest'),
      B('تخفي الكلام حتى يصل الملف', 'hides all of the words until the whole file has come')
    ], B('فيقرأ الزائر الكلام فوراً، ثم يتغير شكله بعد قليل.', 'So the visitor reads at once, and the look changes later.')),
    Q(B('كتب زميلك `html { font-size: 16px; }`. ما الضرر؟', 'A colleague wrote `html { font-size: 16px; }`. What is the harm?'), [
      B('يلغي حجم الخط الذي اختاره الزائر', 'it takes away the size the visitor chose'),
      B('يجعل الصفحة أبطأ في الظهور', 'it makes the page slower to show'),
      B('يمنع استخدام `rem` في الملف', 'it stops the unit `rem` from working in the file'),
      B('لا ضرر، فهي القيمة الافتراضية', 'none, as that is the size you get anyway')
    ], B('من ضبط متصفحه على 20 يعود إلى 16، وكل `rem` معه.', 'Whoever set the browser to 20 is back at 16, and each `rem` with them.')),
    Q(B('أي سطر لا تكتبه لعنوان عربي؟', 'Which line do you not write for an Arabic heading?'), [
      '`letter-spacing: 4px`',
      '`font-weight: 700`',
      '`line-height: 1.4`',
      '`font-family: system-ui`'
    ], B('الحروف العربية متصلة، والمسافة بينها تقطع الكلمة.', 'Arabic letters are joined, and the space pulls them apart.')),
    Q(B('بطاقة تقطع كل سطر طويل بـ`…`. أين يكون هذا خطأ؟', 'A card cuts each long line with a `…`. Where is that wrong?'), [
      B('على السعر والتحذير', 'on a price and a warning'),
      B('على اسم المنتج الطويل', 'on the long name of a product'),
      B('على عنوان المقال', 'on the title of an article'),
      B('على اسم الملف', 'on the name of a file')
    ], B('ما قُطع لا يُقرأ، وقد يكون أهم ما في السطر.', 'What was cut cannot be read, and it may be what matters most.')),
    O(B('أضفت ملف خط ولا يظهر. رتّب الفحص:', 'You added a font file, and it does not show. Put the checks in order.'), [
      B('هل وصل الملف؟ `Network` ثم `Font`', 'did the file come? `Network`, and then `Font`'),
      B('هل الاسم في `@font-face` هو نفسه في القاعدة؟', 'is the name in `@font-face` the same as in the rule?'),
      B('هل غلبت قاعدة أخرى `font-family`؟', 'did another rule win the `font-family`?'),
      B('هل في الخط حروف هذه اللغة؟', 'does the font have letters for this language?')
    ], B('الملف أولاً، ثم الاسم، ثم التتالي، ثم الحروف نفسها.', 'The file first, and then the name, the cascade, and the letters themselves.'))
  ]
};
