// JavaScript week 11, day 4 — one page for each screen: flexible first, conditions with @media, sizes that flow with clamp, the right picture for each screen, and a page for a finger.
// Checked 2027-01-02 in Edge; the widths are measured on the page, and the numbers of clamp are worked out and compared.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صفحة واحدة لكل شاشة', 'One page for each screen'),
  goal: B('تبني صفحة تبدأ من الهاتف وتتسع، وتضع الشرط حيث يحتاجه الشكل، وتحسب مقاساً ينساب مع العرض، وتعطي كل شاشة صورة تناسبها، وتجعل كل زر بحجم الإصبع.',
        'You build a page that starts from the phone and grows, put a condition where the layout needs it, work out a size that flows with the width, give each screen a picture that suits it, and make each button fit a finger.'),
  learn: [
    L(B('ابدأ من الهاتف', 'Start from the phone'),
      B('لا تعرف كم عرض شاشة الزائر: 360، أو 820، أو 1920، أو نصف شاشة بجانب الواتساب. فلا تبنِ ثلاث صفحات، بل صفحة **تتكيف** (responsive).\n\n**أولاً: مرونة بلا شروط.** أكثر التكيف تعلمته بالفعل:\n\n| بدلاً من | اكتب |\n|---|---|\n| `width: 960px` | `max-width: 60rem` |\n| ثلاثة أعمدة ثابتة | `repeat(auto-fit, minmax(min(200px, 100%), 1fr))` |\n| صورة بعرض ثابت | `max-width: 100%; height: auto` |\n| صف يجب أن يتسع | `flex-wrap: wrap` |\n| `height: 300px` على كلام | `min-height`، أو لا شيء |\n\n**ثانياً: الهاتف هو الأصل** (mobile first). اكتب شكل الهاتف **بلا شرط**، ثم أضف للشاشة الأوسع:\n\n```css\n.page { display: grid; gap: 16px; }\n\n@media (width >= 48rem) {\n  .page { grid-template-columns: 200px minmax(0, 1fr); }\n}\n```\n\nلماذا ليس العكس؟\n\n- شكل الهاتف أبسط: عمود واحد. والإضافة إلى البسيط أسهل من فك المعقد.\n- ضيق المكان يجبرك على سؤال مفيد: **ما أهم شيء في هذه الصفحة؟**\n\n**وثالثاً: بلا هذا السطر لا يعمل شيء** على الهاتف. كتبته في الأسبوع التاسع:\n\n```html\n<meta name="viewport" content="width=device-width, initial-scale=1">\n```',
        'You do not know how wide the visitor\'s screen is: 360, 820, 1920, or half a screen next to WhatsApp. So do not build three pages, but one that **fits itself** (responsive).\n\n**First: flexible, without conditions.** Most of it you have learned already:\n\n| In place of | Write |\n|---|---|\n| `width: 960px` | `max-width: 60rem` |\n| three fixed columns | `repeat(auto-fit, minmax(min(200px, 100%), 1fr))` |\n| a picture with a fixed width | `max-width: 100%; height: auto` |\n| a row that has to fit | `flex-wrap: wrap` |\n| `height: 300px` on words | `min-height`, or nothing |\n\n**Second: the phone is the base** (mobile first). Write the look of the phone **without a condition**, and then add for the wider screen:\n\n```css\n.page { display: grid; gap: 16px; }\n\n@media (width >= 48rem) {\n  .page { grid-template-columns: 200px minmax(0, 1fr); }\n}\n```\n\nWhy not the other way round?\n\n- The look of a phone is simpler: one column. To add to what is simple is easier than to take apart what is not.\n- The lack of room makes you ask a good question: **what matters most on this page?**\n\n**And third: without this line nothing works** on a phone. You wrote it in week 9:\n\n```html\n<meta name="viewport" content="width=device-width, initial-scale=1">\n```'),
      `<style>
  * { box-sizing: border-box; }
  .box div { background: #f3e9dc; padding: 8px; }
  .stiff { display: flex; gap: 16px; } .stiff div { flex: none; width: 300px; }
  .soft { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); }
  .frame { overflow: hidden; }
</style>
<div class="frame"><div class="box stiff"><div>1</div><div>2</div><div>3</div></div></div>
<br>
<div class="frame"><div class="box soft"><div>1</div><div>2</div><div>3</div></div></div>

<script>
  for (const width of [1000, 700, 360]) {
    const out = [".stiff", ".soft"].map(sel => {
      const box = document.querySelector(sel);
      box.style.width = width + "px";
      const over = Math.round(Math.max(...[...box.children].map(c => c.getBoundingClientRect().right)) - box.getBoundingClientRect().right);
      box.style.width = "";
      return over > 0 ? over + " pixels are lost" : "fits";
    });
    console.log(String(width).padStart(4), "wide | fixed cards:", out[0].padEnd(20), "| flexible cards:", out[1]);
  }
</script>`,
      B('«الموقع يعمل على الهاتف» قالها من صغّر نافذة المتصفح على حاسوبه. ثم اشتكى الناس: الصفحة كلها صغيرة كأنها خريطة. سطر `viewport` كان ناقصاً، والحاسوب لا يحتاج إليه فلم يلاحظ.', '“The site works on a phone”, said somebody who had made the window on a computer narrow. Then people complained: the whole page is as small as a map. The `viewport` line was missing, and a computer does not need it, so nobody saw.'), { run: 'html' }),
    L(B('شرط: إذا كان المكان أوسع', 'A condition: if there is more room'),
      B('```css\n@media (width >= 48rem) { … }\n```\n\nما بين القوسين سؤال للمتصفح. جوابه نعم؟ تعمل القواعد التي في الداخل. وقد تجد الكتابة الأقدم، وهي صحيحة: `(min-width: 48rem)`.\n\n**أين أضع الشرط؟** ليس عند «عرض الآيفون». تتغير الهواتف كل سنة. وسّع النافذة ببطء حتى يصير الشكل **سيئاً**: سطر طويل جداً، أو فراغ كبير. هناك الشرط. واثنان يكفيان أكثر الصفحات.\n\n**اكتبه بـ`rem`** لا بـ`px`. من كبّر خط متصفحه يصل إلى شكل العمود الواحد أبكر، وهذا ما يحتاجه. والـ`rem` في الشرط هو خط المتصفح، لا ما كتبته على `html`.\n\n**والمتغيرات لا تعمل في الشرط:** ‏`@media (width >= var(--wide))` لا تعطي خطأ، ولا تعمل أبداً.\n\n**وليس العرض وحده سؤالاً:**\n\n| السؤال | متى؟ |\n|---|---|\n| `(prefers-color-scheme: dark)` | اختار الشكل الداكن |\n| `(prefers-reduced-motion: reduce)` | تزعجه الحركة |\n| `(hover: hover)` | عنده فأرة |\n| `(pointer: coarse)` | يضغط بإصبعه |\n| `print` | يطبع الصفحة |\n\n**والترتيب مهم.** الشرط لا يضيف **قوة**. إن جاءت قاعدة بالقوة نفسها بعده غلبته. فاكتب الأصل أولاً، ثم الأوسع، ثم الأوسع منه.\n\nومن JavaScript السؤال نفسه: ‏`matchMedia("(width >= 48rem)").matches`.',
        '```css\n@media (width >= 48rem) { … }\n```\n\nWhat stands in the brackets is a question to the browser. Is the answer yes? Then the rules inside work. You may find the older way to write it, and it is right too: `(min-width: 48rem)`.\n\n**Where do I put the condition?** Not at “the width of an iPhone”. Phones change each year. Make the window wider, slowly, until it looks **bad**: a line that is too long, a large empty place. There goes the condition. Two are enough for most pages.\n\n**Write it in `rem`**, not in `px`. Those who made the letters of their browser larger come to the one column sooner, and that is what they need. And the `rem` of a condition is the letters of the browser, not what you wrote on the `html`.\n\n**And variables do not work in a condition:** `@media (width >= var(--wide))` gives no error, and never works.\n\n**The width is not the only question:**\n\n| The question | When? |\n|---|---|\n| `(prefers-color-scheme: dark)` | they chose the dark look |\n| `(prefers-reduced-motion: reduce)` | movement troubles them |\n| `(hover: hover)` | they have a mouse |\n| `(pointer: coarse)` | they press with a finger |\n| `print` | they print the page |\n\n**And the order matters.** A condition adds no **strength**. If a rule with the same strength comes after it, that one wins. So write the base first, then the wider one, and then the widest.\n\nJavaScript can ask the same: `matchMedia("(width >= 48rem)").matches`.'),
      `<style>
  :root { --wide: 1px; }
  .a { color: gray; } .b { color: gray; } .c { color: gray; }
  @media (width >= 1px) { .a { color: green; } }
  @media (width >= var(--wide)) { .b { color: green; } }
  @media (width >= 1px) { .c { color: green; } }
  .c { color: gray; }
</style>
<p class="a">a: the condition comes after the base</p>
<p class="b">b: the condition has a variable in it</p>
<p class="c">c: the base comes after the condition</p>

<script>
  const isGreen = name => getComputedStyle(document.querySelector("." + name)).color === "rgb(0, 128, 0)";
  for (const name of ["a", "b", "c"]) console.log(name, isGreen(name) ? "the condition works" : "nothing happens");
  console.log("this preview is", innerWidth, "pixels wide:");
  for (const question of ["(width >= 48rem)", "(width >= 20rem)", "(hover: hover)", "(pointer: coarse)", "(prefers-color-scheme: dark)"])
    console.log("  " + question.padEnd(31), matchMedia(question).matches);
</script>`,
      B('أضفت الشرط وكل شيء فيه صحيح، ولا يعمل. بعده بمئة سطر قاعدة `.cards` أخرى كتبها أحد غيرك. افتح `Styles`: تجد قاعدتك مشطوبة، والتي غلبتها **بلا** شرط.', 'You added the condition and all in it is right, and it does not work. A hundred lines below is another rule for `.cards` by somebody else. Open `Styles`: your rule is crossed out, and the one that won has **no** condition.'), { run: 'html' }),
    L(B('مقاس ينساب مع الشاشة', 'A size that flows with the screen'),
      B('العنوان 28 على الهاتف و48 على الحاسوب. شرط واحد يجعله **يقفز** بينهما. و`clamp` تجعله ينساب:\n\n```css\nh1 { font-size: clamp(1.75rem, 1.125rem + 2.5vw, 3rem); }\n```\n\nثلاث قيم: **أقل شيء**، و**المطلوب**، و**أكثر شيء**. المطلوب يتغير مع الشاشة، والطرفان يمسكانه.\n\n**‏`vw`** جزء من مئة من عرض الشاشة: في 400 هي 4 بكسل. وأخواتها: ‏`vh` للارتفاع، و`dvh` للارتفاع كما هو الآن.\n\n**من أين جاء الرقم الأوسط؟** خط مستقيم بين نقطتين. 28 عند 400، و48 عند 1200:\n\n```text\nslope   (48 - 28) / (1200 - 400) = 0.025   -> 2.5vw\nstart   28 - 0.025 x 400         = 18      -> 18 / 16 = 1.125rem\n```\n\n**لا تكتب `vw` وحدها لحجم الكلام.** من يكبّر الصفحة إلى 200% لا يتغير عنده شيء: الشاشة هي الشاشة. وجود `rem` في الوسط يعيد له التكبير.\n\n**وللمسافات أيضاً:** ‏`padding: clamp(16px, 4vw, 48px)`.\n\n**وأختاها:**\n\n| | تعني | مثال |\n|---|---|---|\n| `min(a, b)` | الأصغر منهما | `width: min(100%, 60rem)`: سقف للعرض |\n| `max(a, b)` | الأكبر منهما | `padding: max(16px, env(safe-area-inset-left))` |\n\nالاسم يخدع: `min()` تضع **سقفاً**، و`max()` تضع **أرضية**.',
        'The heading is 28 on a phone and 48 on a computer. A condition makes it **jump** between the two. `clamp` lets it flow:\n\n```css\nh1 { font-size: clamp(1.75rem, 1.125rem + 2.5vw, 3rem); }\n```\n\nThree values: **the least**, **what I want**, and **the most**. The middle one changes with the screen, and the two ends hold it.\n\n**`vw`** is one hundredth of the screen\'s width: at 400 it is 4 pixels. Its sisters are `vh` for the height, and `dvh` for the height as it is now.\n\n**Where does the number in the middle come from?** It is a straight line between two points. 28 at 400, and 48 at 1200:\n\n```text\nslope   (48 - 28) / (1200 - 400) = 0.025   -> 2.5vw\nstart   28 - 0.025 x 400         = 18      -> 18 / 16 = 1.125rem\n```\n\n**Do not write `vw` alone for the size of words.** For those who zoom to 200% nothing changes: the screen is the screen. A `rem` in the middle gives them back their zoom.\n\n**It is good for spaces too:** `padding: clamp(16px, 4vw, 48px)`.\n\n**And its two sisters:**\n\n| | It means | For example |\n|---|---|---|\n| `min(a, b)` | the smaller of the two | `width: min(100%, 60rem)`: a ceiling for the width |\n| `max(a, b)` | the larger of the two | `padding: max(16px, env(safe-area-inset-left))` |\n\nThe names mislead: `min()` sets a **ceiling**, and `max()` sets a **floor**.'),
      `<h1 id="t">Fresh coffee</h1>

<script>
  const clamp = (least, want, most) => Math.max(least, Math.min(want, most));
  const size = screen => clamp(28, 18 + 0.025 * screen, 48);
  console.log("screen  letters");
  for (const screen of [320, 400, 800, 1200, 1920]) console.log(String(screen).padStart(6), " ", size(screen));

  const title = document.querySelector("#t");
  title.style.fontSize = "clamp(1.75rem, 1.125rem + 2.5vw, 3rem)";
  const real = parseFloat(getComputedStyle(title).fontSize);
  console.log("the browser agrees with the sum:", Math.abs(real - size(innerWidth)) < 0.5);
  title.style.fontSize = "min(40px, 24px)";
  console.log("min(40px, 24px) is", getComputedStyle(title).fontSize);
</script>`,
      B('كتبت `font-size: 5vw` للعنوان. جميل على حاسوبك، و16 بكسل على هاتف، و96 على شاشة الاجتماعات. ومن كبّر الصفحة ليقرأ لم يكبر عنده إلا ما حول العنوان.', 'You wrote `font-size: 5vw` for the heading. It is fine on your computer, 16 pixels on a phone, and 96 on the screen of the meeting room. And for those who zoomed in to read, all got larger but the heading.'), { run: 'html' }),
    L(B('صورة مناسبة لكل شاشة', 'The right picture for each screen'),
      B('صورة عرضها 2000 بكسل جميلة على حاسوب. على هاتف تظهر بعرض 360، والزائر حمّل **ثلاثين ضعف** ما يراه، من باقته.\n\n**اعرض على المتصفح أحجاماً، وهو يختار:**\n\n```html\n<img src="cup-800.jpg"\n     srcset="cup-400.jpg 400w, cup-800.jpg 800w, cup-1600.jpg 1600w"\n     sizes="(width >= 48rem) 300px, 100vw"\n     width="800" height="600" alt="A white cup on a wooden table">\n```\n\n- **‏`srcset`**: الملفات نفسها بأحجام. ‏`400w` تعني «عرض **هذا الملف** 400».\n- **‏`sizes`**: كم ستشغل الصورة من الشاشة. «على الشاشة الواسعة 300، وإلا فالعرض كله».\n- **‏`src`**: لمتصفح لا يفهم ما سبق.\n\n**لماذا أكتب `sizes` والتنسيق عندي في CSS؟** لأن المتصفح يختار الصورة **قبل** أن يصل ملف CSS. إن لم تكتبها افترض أنها بعرض الشاشة كلها.\n\n**وكيف يختار؟** يضرب في كثافة الشاشة. مكان 300 على هاتف كثافته 3 يحتاج إلى 900، فيأخذ 1600. أنت تعرض، وهو يقرر.\n\n**وصورة مختلفة، لا أصغر فقط:** على الحاسوب المحل كله، وعلى الهاتف الفنجان وحده:\n\n```html\n<picture>\n  <source media="(width >= 48rem)" srcset="shop-wide.jpg">\n  <img src="cup-close.jpg" width="600" height="600" alt="A cup at the counter of our shop">\n</picture>\n```\n\n‏`<picture>` غلاف فقط. الصورة الحقيقية هي `<img>`، وفيها `alt` والمقاس والتنسيق.\n\n**ومتى أتركه؟** أيقونة أو SVG: ملف واحد لكل الأحجام. وأول صورة في الصفحة: لا `loading="lazy"` عليها.',
        'A picture that is 2000 pixels wide is fine on a computer. On a phone it shows at 360, and the visitor loaded **thirty times** what is seen, and paid for it.\n\n**Offer sizes to the browser, and let it choose:**\n\n```html\n<img src="cup-800.jpg"\n     srcset="cup-400.jpg 400w, cup-800.jpg 800w, cup-1600.jpg 1600w"\n     sizes="(width >= 48rem) 300px, 100vw"\n     width="800" height="600" alt="A white cup on a wooden table">\n```\n\n- **`srcset`**: the same picture in several files. `400w` means “**this file** is 400 wide”.\n- **`sizes`**: how much of the screen the picture will take. “On a wide screen 300, and else the whole width”.\n- **`src`**: for a browser that does not know the others.\n\n**Why write `sizes`, when the look is in my CSS?** Because the browser chooses the picture **before** the CSS file comes. If you do not write it, it takes the picture to be as wide as the whole screen.\n\n**And how does it choose?** It multiplies by how dense the screen is. A place of 300 on a phone with a density of 3 needs 900, so it takes the 1600. You offer, and it decides.\n\n**And another picture, not only a smaller one:** the whole shop on a computer, and only the cup on a phone:\n\n```html\n<picture>\n  <source media="(width >= 48rem)" srcset="shop-wide.jpg">\n  <img src="cup-close.jpg" width="600" height="600" alt="A cup at the counter of our shop">\n</picture>\n```\n\n`<picture>` is only a wrapper. The real picture is the `<img>`, with the `alt`, the size and the style.\n\n**And when do I leave it out?** An icon or an SVG: one file is right for all sizes. And the first picture of the page gets no `loading="lazy"`.'),
      `<p>Three places, all 120 wide:</p>

<script>
  // the same drawing in three files: each one says its own width
  const file = (w, color) => URL.createObjectURL(new Blob(
    [\`<svg xmlns="http://www.w3.org/2000/svg" width="\${w}" height="\${w / 2}"><rect width="100%" height="100%" fill="\${color}"/></svg>\`], { type: "image/svg+xml" }));
  const files = { 200: file(200, "peru"), 400: file(400, "sienna"), 1200: file(1200, "maroon") };
  const srcset = Object.entries(files).map(([w, url]) => \`\${url} \${w}w\`).join(", ");

  async function choose(sizes) {
    const img = new Image();
    img.alt = ""; img.style = "display: block; width: 120px; height: 60px; margin-bottom: 6px";
    if (sizes) img.sizes = sizes;
    img.srcset = srcset;
    document.body.append(img);
    await img.decode();
    return Object.keys(files).find(w => files[w] === img.currentSrc);
  }

  (async () => {
    console.log("density of this screen:", devicePixelRatio, "| the page is", innerWidth, "wide");
    console.log("the place is 120 wide, and I say so:   the file of", await choose("120px"));
    console.log("I say 380:                             the file of", await choose("380px"));
    console.log("I say nothing (so: the whole screen):  the file of", await choose(""));
  })();
</script>`,
      B('كتبت `srcset` بثلاثة أحجام ونسيت `sizes`. لا خطأ، والصورة تظهر. لكن كل بطاقة عرضها 120 تحمّل ملف الشاشة كلها. المكان الوحيد الذي ترى فيه ذلك هو `Network`.', 'You wrote a `srcset` with three sizes and forgot `sizes`. There is no error, and the picture shows. But each card of 120 loads the file for the whole screen. The only place where you see that is `Network`.'), { run: 'html' }),
    L(B('إصبع، لا فأرة', 'A finger, and not a mouse'),
      B('الإصبع أعرض من السهم، ويغطي ما يضغط عليه. والهاتف في يد واحدة، والأخرى مشغولة.\n\n**المقاس.** ما يُضغط 44 بكسل على الأقل في الاتجاهين، وبين اثنين منه 8. لا يلزم أن **يبدو** كبيراً: أيقونة 20 بحشوة 12 تكفي.\n\n**الزر المهم حيث يصل الإبهام:** أسفل الشاشة أسهل من أعلاها. و«حذف» بعيد عن «حفظ».\n\n**لا شيء خلف المرور.** لا يوجد مرور على هاتف. وفي بعضها يلتصق لون `:hover` بعد الضغط. فاكتبه لمن عنده فأرة:\n\n```css\n@media (hover: hover) {\n  .card:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 15%); }\n}\n```\n\n**خط الحقول 16 بكسل أو أكثر.** أقل من ذلك يقرّب الآيفون الصفحة عند الضغط على الحقل، فيضيع الزائر. ومن الأسبوع التاسع: ‏`type="tel"` و`inputmode` يختاران لوحة المفاتيح المناسبة.\n\n**والحركة** لمن لا تزعجه:\n\n```css\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }\n}\n```\n\n**كيف تجرّب؟**\n\n1. في أدوات المتصفح: أيقونة الهاتف. جرّب 320 و360 و768 و1280.\n2. اسحب العرض **ببطء** من الأصغر إلى الأكبر. العيوب بين المقاسات، لا عندها.\n3. كبّر إلى 400% على حاسوبك. تصير الصفحة كأنها 320.\n4. **هاتف حقيقي**، في الشمس، بيد واحدة. المحاكي لا يعرف حجم إصبعك.',
        'A finger is wider than an arrow, and it covers what it presses. And the phone is in one hand, while the other is busy.\n\n**The size.** What is pressed is 44 pixels at least each way, with 8 between two of them. It does not have to **look** large: an icon of 20 with a padding of 12 is enough.\n\n**The main button goes where the thumb is:** the bottom of the screen is easier than the top. And “Delete” is far from “Save”.\n\n**Nothing hides behind a hover.** There is no hover on a phone. And on some the colour of `:hover` stays after the press. So write it for those with a mouse:\n\n```css\n@media (hover: hover) {\n  .card:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 15%); }\n}\n```\n\n**The letters of a field are 16 pixels or more.** Below that an iPhone zooms the page in when a field is pressed, and the visitor is lost. And from week 9: `type="tel"` and `inputmode` choose the right keyboard.\n\n**And movement** is for those it does not trouble:\n\n```css\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }\n}\n```\n\n**How do you try it?**\n\n1. In the tools of the browser: the icon of a phone. Try 320, 360, 768 and 1280.\n2. Pull the width **slowly** from the smallest to the largest. Faults are between the sizes, and not at them.\n3. Zoom in to 400% on your computer. The page is then as if it were 320.\n4. **A real phone**, in the sun, in one hand. No tool knows the size of your finger.'),
      `<style>
  .bar { display: flex; gap: 2px; margin-bottom: 12px; }
  .bar a { background: #f3e9dc; }
  .good { gap: 8px; }
  .good a { display: grid; place-items: center; min-width: 44px; min-height: 44px; }
</style>
<div class="bar"><a href="#1">1</a><a href="#2">2</a><a href="#3">3</a><a href="#4">Next</a></div>
<div class="bar good"><a href="#1">1</a><a href="#2">2</a><a href="#3">3</a><a href="#4">Next</a></div>

<script>
  for (const bar of document.querySelectorAll(".bar")) {
    const links = [...bar.children].map(a => a.getBoundingClientRect());
    const small = links.filter(r => r.width < 44 || r.height < 44).length;
    const near = Math.round(links[1].left - links[0].right);
    console.log(bar.className.padEnd(8), "| too small for a finger:", small, "of", links.length, "| space between two:", near);
  }
</script>`,
      B('الزر «×» لإغلاق الإعلان عرضه 16 بكسل في الزاوية. نصف الناس ضغطوا الإعلان بدلاً منه. في تقريرك «الإعلان ناجح»، وفي رأيهم «الموقع يخدعنا».', 'The “×” that closes the notice is 16 pixels, in the corner. Half of the people pressed the notice in its place. Your report says “the notice works well”, and they say “the site tricks us”.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول غيّر 300 في البطاقات الثابتة إلى 110. أي عرض ما زال يضيع منه شيء؟', 'In the first example change the 300 of the fixed cards to 110. At which width is something still lost?', 'عند 360: ‏‏3 × 110 + 32 = 362، فيضيع 2.', 'At 360: 3 × 110 + 32 = 362, so 2 are lost.'),
    P('في مثال الشرط انقل قاعدة `.c` الأخيرة إلى ما قبل الشرط. ماذا يتغير؟', 'In the example of the condition move the last rule of `.c` in front of the condition. What changes?', 'يعمل الشرط: جاء بعد الأصل.', 'The condition works: it comes after the base.'),
    P('احسب الرقم الأوسط لعنوان 24 عند 320 و40 عند 1120. ثم جرّبه في المثال.', 'Work out the middle number for a heading of 24 at 320 and 40 at 1120. Then try it in the example.', '‏`1.1rem + 2vw`: الميل 0.02، والبداية 17.6.', '`1.1rem + 2vw`: the slope is 0.02 and the start 17.6.'),
    P('افتح موقع أخبار، ثم `Network` ثم `Img`. اختر صورة وقارن عرض الملف بعرضها على الشاشة.', 'Open a news site, then `Network` and `Img`. Choose a picture and compare the width of the file with its width on the screen.', 'أكثر من ضعفين تقريباً يعني تحميلاً بلا فائدة.', 'More than about twice is loaded for nothing.'),
    P('افتح أدوات المتصفح على موقعك المفضل، واسحب العرض من 320 إلى 1400 ببطء.', 'Open the browser\'s tools on a site you like, and pull the width slowly from 320 to 1400.', 'اكتب أول عرض يبدو فيه شيء مكسوراً.', 'Write down the first width at which something looks broken.'),
    P('كبّر صفحة المتجر من الأسبوع الماضي إلى 400%. هل تحتاج إلى التمرير جانبياً؟', 'Zoom last week\'s page of the shop to 400%. Do you have to scroll sideways?', 'يجب ألا تحتاج، إلا داخل جدول أو خريطة.', 'You should not, except inside a table or a map.')
  ],
  drills: [
    G('css', B('بطاقات: عمود واحد على الهاتف، وعمودان من 600 بكسل، وثلاثة من 900. اكتب الهاتف **بلا شرط**.', 'Cards: one column on a phone, two from 600 pixels, and three from 900. Write the phone **without a condition**.'),
      `* { box-sizing: border-box; }
.cards { display: grid; gap: 12px; }
.card { background: #f3e9dc; padding: 8px; }`,
      `const media = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r.media).map(r => [r, r.media.mediaText])
const screen = w => { for (const [r, q] of media) { const [, n, unit] = q.match(/([\\d.]+)(px|r?em)/) ?? [0, 0, 'px'], px = unit === 'px' ? +n : n * 16; r.media.mediaText = (/min-width|>/.test(q) ? w >= px : w <= px) ? 'all' : 'not all' } }
const count = () => css(need('.cards'), 'grid-template-columns').split(' ').length
assert(media.length >= 2, 'two conditions are needed')
expect([320, 599, 600, 899, 900, 1400].map(w => { screen(w); return count() }), [1, 1, 2, 2, 3, 3], 'columns at 320, 599, 600, 899, 900 and 1400')
assert(media.every(([, q]) => /min-width|>/.test(q)), 'start from the phone: each condition says "from this width on"')`,
      [B('‏`@media (width >= 600px) { … }`، ثم 900 بعدها.', '`@media (width >= 600px) { … }`, and the 900 after it.'), B('في كل شرط سطر واحد: ‏`.cards { grid-template-columns: repeat(2, 1fr); }`.', 'There is one line in each: `.cards { grid-template-columns: repeat(2, 1fr); }`.')],
      `* { box-sizing: border-box; }
.cards { display: grid; gap: 12px; }
.card { background: #f3e9dc; padding: 8px; }

@media (width >= 600px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}
@media (width >= 900px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}`, { html: `<div class="cards"><div class="card">1</div><div class="card">2</div><div class="card">3</div></div>`, h: 150, w: 400 }),
    G('css', B('الظل عند المرور لمن عنده فأرة **فقط**. ومن طلب تقليل الحركة لا يرى انتقالاً (`transition`).', 'The shadow under the mouse is **only** for those who have one. And those who asked for less movement see no `transition`.'),
      `.card {
  width: 160px;
  padding: 16px;
  background: #f3e9dc;
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 4px 12px gray;
}`,
      `const all = [...document.styleSheets].flatMap(s => [...s.cssRules])
const plain = all.filter(r => r.selectorText), media = all.filter(r => r.media)
assert(!plain.some(r => r.selectorText.includes(':hover')), 'a :hover rule stands outside any condition')
const inside = word => media.filter(r => r.media.mediaText.replace(/\\s/g, '').includes(word)).flatMap(r => [...r.cssRules])
assert(inside('(hover:hover)').some(r => r.selectorText.includes(':hover') && r.style.boxShadow), 'the shadow is not inside (hover: hover)')
assert(inside('prefers-reduced-motion:reduce').some(r => r.style.transition.startsWith('none') || r.style.transitionProperty === 'none' || parseFloat(r.style.transitionDuration) === 0), 'there is no rule that stops the transition for reduced motion')
assert(css(need('.card'), 'transition-property') === 'box-shadow' || matchMedia('(prefers-reduced-motion: reduce)').matches, 'the others keep their transition')`,
      [B('ضع قاعدة `:hover` داخل `@media (hover: hover)`.', 'Put the `:hover` rule into `@media (hover: hover)`.'), B('‏`@media (prefers-reduced-motion: reduce) { .card { transition: none; } }`.', '`@media (prefers-reduced-motion: reduce) { .card { transition: none; } }`.')],
      `.card {
  width: 160px;
  padding: 16px;
  background: #f3e9dc;
  transition: box-shadow 0.2s;
}
@media (hover: hover) {
  .card:hover { box-shadow: 0 4px 12px gray; }
}
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}`, { html: `<div class="card">Decaf</div>`, h: 110 }),
    G('css', B('نموذج لإصبع: كل ما يُضغط ارتفاعه 44 على الأقل، وخط الحقل 16 على الأقل، وبين الزرين 8 على الأقل. والأيقونة `×` تبقى **صغيرة الشكل** (خطها 16) وكبيرة للإصبع في الاتجاهين.', 'A form for a finger: all that is pressed is 44 high at least, the letters of the field are 16 at least, and there are 8 at least between the two buttons. The icon `×` still **looks small** (its letters are 16), and is large for a finger both ways.'),
      `* { box-sizing: border-box; }
input, button { font-size: 13px; }`,
      `for (const el of $$('input, button')) assert(box(el).height >= 44, (text(el) || 'the field') + ' is ' + Math.round(box(el).height) + ' high: 44 at least')
assert(box(need('.close')).width >= 44, 'the × is ' + Math.round(box(need('.close')).width) + ' wide: 44 at least')
expect(css(need('.close'), 'font-size'), '16px', 'the letters of the ×')
assert(parseFloat(css(need('input'), 'font-size')) >= 16, 'the letters of the field are below 16')
const [a, b] = ['.save', '.back'].map(s => box(need(s)))
assert(b.left - a.right >= 8 || b.top - a.bottom >= 8, 'the two buttons are too near to each other')`,
      [B('‏`min-height: 44px` للكل، و`min-width: 44px` للأيقونة.', '`min-height: 44px` for all, and `min-width: 44px` for the icon.'), B('الأب `.actions` فلِكس مع `gap: 8px`.', 'The parent `.actions` is flex with a `gap: 8px`.')],
      `* { box-sizing: border-box; }
input, button { font-size: 16px; min-height: 44px; }
.close { min-width: 44px; }
.actions { display: flex; gap: 8px; margin-top: 12px; }`, { html: `<form>
  <label>Phone <input type="tel"></label>
  <button class="close" type="button" aria-label="Close">×</button>
  <div class="actions"><button class="save">Save</button><button class="back" type="button">Back</button></div>
</form>`, h: 170 }),
    G('html', B('أعطِ المتصفح ثلاثة ملفات: `cup-400.jpg` و`cup-800.jpg` و`cup-1600.jpg`. الصورة بعرض 300 بكسل حين تكون الشاشة `48rem` أو أوسع، وإلا فبعرض الشاشة كلها. والمتصفح القديم يأخذ 800.', 'Give the browser three files: `cup-400.jpg`, `cup-800.jpg` and `cup-1600.jpg`. The picture is 300 pixels wide when the screen is `48rem` or wider, and else as wide as the whole screen. An old browser takes the 800.'),
      `<img src="cup-1600.jpg" width="800" height="600" alt="A white cup">`,
      `const i = need('img'), at = n => i.getAttribute(n) ?? ''
expect(at('srcset').split(',').map(x => x.trim().split(/\\s+/).join(' ')).sort(), ['cup-1600.jpg 1600w', 'cup-400.jpg 400w', 'cup-800.jpg 800w'], 'the files in srcset')
const [first, last] = at('sizes').split(',').map(x => x.trim())
assert(/^\\((min-width:\\s*48rem|width\\s*>=\\s*48rem)\\)\\s*300px$/.test(first ?? ''), 'the first part of sizes: a condition, and then 300px')
expect(last, '100vw', 'the last part of sizes')
expect(at('src'), 'cup-800.jpg', 'the src')
expect([at('width'), at('height'), at('alt')], ['800', '600', 'A white cup'], 'the size and the alt stay')`,
      [B('بعد كل ملف عرضه مع الحرف `w`.', 'After each file comes its width with the letter `w`.'), B('‏`sizes="(width >= 48rem) 300px, 100vw"`.', '`sizes="(width >= 48rem) 300px, 100vw"`.')],
      `<img src="cup-800.jpg"
     srcset="cup-400.jpg 400w, cup-800.jpg 800w, cup-1600.jpg 1600w"
     sizes="(width >= 48rem) 300px, 100vw"
     width="800" height="600" alt="A white cup">`, { h: 110 }),
    D(B('اكتب `fluid(small, large, from, to)`: المقاس `small` عند شاشة عرضها `from`، و`large` عند `to`، كلها بالبكسل. أعد نص `clamp(…)` بالـ`rem`، وثلاث خانات عشرية على الأكثر.', 'Write `fluid(small, large, from, to)`: the size is `small` on a screen of `from`, and `large` at `to`, all in pixels. Return the text `clamp(…)` in `rem`, with three decimals at most.'),
      `function fluid(small, large, from, to) {
  return \`clamp(\${small}px, 5vw, \${large}px)\`;
}`,
      { test: `expect(fluid(28, 48, 400, 1200), 'clamp(1.75rem, 1.125rem + 2.5vw, 3rem)', 'the heading of the lesson')
expect(fluid(24, 40, 320, 1120), 'clamp(1.5rem, 1.1rem + 2vw, 2.5rem)', 'another heading')
expect(fluid(16, 18, 400, 1200), 'clamp(1rem, 0.938rem + 0.25vw, 1.125rem)', 'the words')` },
      [B('الميل: `(large - small) / (to - from)`، والبداية: `small - slope * from`.', 'The slope is `(large - small) / (to - from)`, and the start `small - slope * from`.'), B('‏`rem` تساوي 16، و`vw` هي الميل مضروباً في 100.', 'A `rem` is 16, and the `vw` is the slope times 100.')],
      `function fluid(small, large, from, to) {
  const round = n => Number(n.toFixed(3));
  const slope = (large - small) / (to - from);
  const start = small - slope * from;
  return \`clamp(\${round(small / 16)}rem, \${round(start / 16)}rem + \${round(slope * 100)}vw, \${round(large / 16)}rem)\`;
}`)
  ],
  code: [
    C(B('هيكل متكيف يبدأ من الهاتف', 'A frame that fits itself and starts from the phone'), `/* 1. the phone: no condition */
.wrap { width: min(100% - 2rem, 60rem); margin-inline: auto; }
h1 { font-size: clamp(1.75rem, 1.125rem + 2.5vw, 3rem); }
.page { display: grid; gap: 1rem; }
button, .tap { min-width: 44px; min-height: 44px; }
input, select, textarea { font-size: max(16px, 1rem); }

/* 2. more room */
@media (width >= 48rem) {
  .page { grid-template-columns: 12rem minmax(0, 1fr); }
}
@media (width >= 75rem) {
  .page { grid-template-columns: 12rem minmax(0, 1fr) 16rem; }
}

/* 3. other questions */
@media (hover: hover) { .card:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 15%); } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('responsive', 'يتكيف مع الشاشة', 'it fits itself to each screen', 'The page is responsive.'),
    W('mobile first', 'الهاتف أولاً', 'write the look of the phone first, and then add', 'We design mobile first.'),
    W('media query', 'شرط عن الشاشة', 'a question to the browser about the screen or the person', 'The media query starts at 48rem.'),
    W('fluid', 'ينساب مع العرض', 'it changes little by little with the width', 'The heading has a fluid size.'),
    W('tap target', 'مساحة الضغط بالإصبع', 'the area that you can press with a finger', 'The tap target is too small.'),
    W('viewport unit', 'وحدة من مقاس الشاشة', 'a unit that goes by the size of the screen, like vw', 'Do not use only a viewport unit for words.')
  ],
  read: [
    R('MDN: Responsive web design', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design', 'الفكرة كلها مع أمثلة تفتحها وتغيّر عرضها.', 'The whole idea, with examples that you open and make wider.'),
    R('MDN: Responsive images', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images', 'متى `srcset` ومتى `<picture>`، وكيف تتأكد من الملف الذي اختير.', 'When to use `srcset` and when `<picture>`, and how to see which file was chosen.')
  ],
  challenge: B('اطلب من شخصين أن يطلبا قهوة من صفحتك على هاتفيهما بيد واحدة، وأنت صامت تراقب. اكتب كل مرة ضغطا فيها الشيء الخطأ أو قرّبا الصفحة بأصبعين. هذه هي قائمة عملك.',
        'Ask two people to order coffee from your page on their own phones, with one hand, while you watch and say nothing. Write down each time that they press the wrong thing or zoom in with two fingers. That is your list of work.'),
  quiz: [
    T(B('شاشة عرضها 800. كم بكسلاً `2.5vw`؟', 'A screen is 800 wide. How many pixels is `2.5vw`?'), ['20', '20px'], B('‏`1vw` جزء من مئة: 8 بكسل، مضروباً في 2.5.', '`1vw` is one hundredth: 8 pixels, times 2.5.'), {}),
    T(B('‏`width: min(100%, 600px)` في أب عرضه 900. كم العرض؟', '`width: min(100%, 600px)` is in a parent that is 900 wide. How wide is it?'), ['600', '600px'], B('الأصغر من 900 و600. لهذا `min()` سقف لا أرضية.', 'The smaller of 900 and 600. That is why `min()` is a ceiling and not a floor.'), {}),
    T(B('‏`font-size: clamp(20px, 5vw, 40px)` على شاشة عرضها 300. كم بكسلاً؟', '`font-size: clamp(20px, 5vw, 40px)` on a screen of 300. How many pixels is it?'), ['20', '20px'], B('‏5vw هي 15 هنا، أقل من الحد الأدنى، فيُؤخذ 20.', '`5vw` is 15 here, below the least, so 20 is taken.'), {}),
    Q(B('ما معنى «الهاتف أولاً» في ملف CSS؟', 'What does “mobile first” mean in a CSS file?'), [
      B('شكل الهاتف بلا شرط، ثم نضيف للأوسع', 'the phone has no condition, wider ones add'),
      B('ملف للهاتف يُحمّل قبل ملف الحاسوب', 'a file for phones is loaded before the other'),
      B('شرط لكل نوع من الهواتف المشهورة', 'one condition for each well known phone'),
      B('نخفي عن الهاتف ما لا يتسع', 'what does not fit is hidden on a phone')
    ], B('البسيط هو الأصل، والمكان الزائد يضيف إليه ولا يفككه.', 'What is simple is the base, and more room adds to it.')),
    Q(B('كيف تختار العرض الذي تضع عنده الشرط؟', 'How do you choose the width for a condition?'), [
      B('حيث يبدأ الشكل يبدو سيئاً', 'where the page starts to look bad'),
      B('عند عرض أحدث هاتف في السوق', 'at the width of the newest phone'),
      B('عند 1000 دائماً، فهو رقم سهل', 'always at 1000, as that is easy'),
      B('عند كل 100 بكسل مرة', 'once for each 100 pixels')
    ], B('الكلام والتخطيط يقرران، لا أسماء الأجهزة.', 'The words and the layout decide, and not the names of devices.')),
    Q(B('‏`@media (width >= var(--wide))` لا تعمل. لماذا؟', '`@media (width >= var(--wide))` does not work. Why?'), [
      B('الشرط لا يقرأ متغيرات CSS', 'a condition reads no CSS variables'),
      B('المتغير يجب أن يكون بالبكسل', 'the variable has to be in pixels'),
      B('تنقصها كلمة `screen` قبلها', 'the word `screen` is missing'),
      B('علامة `>=` غير مسموحة', 'the sign `>=` is not allowed')
    ], B('المتغير يعيش على عنصر، والشرط يُسأل قبل أي عنصر.', 'A variable lives on an element, and a condition is asked before there is one.')),
    Q(B('عندك `srcset` بثلاثة أحجام، وكل بطاقة صغيرة تحمّل أكبر ملف. ما الناقص؟', 'You have a `srcset` with three sizes, and each small card loads the largest file. What is missing?'), [
      B('‏`sizes`: كم تشغل من الشاشة', '`sizes`: how much of the screen it takes'),
      B('‏`loading="lazy"` على كل صورة منها', '`loading="lazy"` on each of the pictures'),
      B('‏`<picture>` حول كل صورة', 'a `<picture>` around each of them'),
      B('‏`width: 100%` في ملف CSS', '`width: 100%` in the CSS file')
    ], B('بدونها يفترض المتصفح أن الصورة بعرض الشاشة كلها.', 'Without it the browser takes each picture to be as wide as the screen.')),
    Q(B('معلومة التوصيل تظهر فقط عند المرور على أيقونة. ما المشكلة على الهاتف؟', 'How delivery works shows only when the mouse is over an icon. What is the problem on a phone?'), [
      B('لا مرور هناك، فلا يراها أحد', 'there is no hover, so nobody sees it'),
      B('تظهر أسرع مما يُقرأ', 'it shows for too short a time'),
      B('الأيقونة تظهر بلا ألوان', 'the icon shows without colours'),
      B('تظهر بالإنجليزية فقط', 'it only shows in English')
    ], B('اكتبها ظاهرة، أو في `<details>` تُفتح بالضغط.', 'Write it where it is seen, or in a `<details>` that opens with a press.')),
    O(B('رتّب عمل صفحة متكيفة:', 'Put the work on a responsive page in order.'), [
      B('سطر `viewport` في الرأس', 'the `viewport` line in the head'),
      B('شكل الهاتف بعمود واحد، بلا شرط', 'the phone in one column, without a condition'),
      B('أوسّع النافذة حتى يسوء الشكل', 'I widen the window until it looks bad'),
      B('أضيف شرطاً عند ذلك العرض', 'I add a condition at that width'),
      B('أجرّب على هاتف حقيقي', 'I try it on a real phone')
    ], B('المرونة أولاً، والشرط حين يُحتاج إليه، والحكم للهاتف الحقيقي.', 'First it is flexible, a condition comes when it is needed, and the real phone decides.'))
  ]
};
