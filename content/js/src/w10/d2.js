// JavaScript week 10, day 2 — when two rules want the same thing: how near, how strong, which came last; what passes from parent to child; !important and why it spreads; layers; and a fixed way to find out why a line does not work.
// Checked 2027-01-02 in Edge: the winner of each example is what the browser says.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من يفوز حين تتعارض القواعد؟', 'Who wins when rules disagree?'),
  goal: B('تعرف قبل أن تفتح الصفحة أي قاعدة ستفوز ولماذا، وما الذي ينتقل من الأب، وتُبقي ملفك بلا سباق، وتجد سبب «لا يعمل» بخمسة أسئلة.',
        'Know before you open the page which rule will win and why, and what passes on from the parent, keep your file without a race, and find the reason for “it does not work” with five questions.'),
  learn: [
    L(B('من يفوز حين تتعارض القواعد؟', 'Who wins when rules disagree?'),
      B('قاعدتان تريدان لون الزر نفسه. واحدة فقط تفوز، **وليس بالحظ**. يسأل المتصفح ثلاثة أسئلة، بالترتيب، ويقف عند أول جواب:\n\n1. **من أين جاءت؟** ما على العنصر (`style="…"`) يغلب ما في الملف. وما في ملفك يغلب شكل المتصفح الافتراضي.\n2. **أيهما أدق؟** ‏`#id` أقوى من `.class`، و`.class` أقوى من `p`.\n3. **أيهما آخر؟** إذا تساوتا في القوة، فالتي كُتبت **بعد** الأخرى.\n\nهذا هو **التتالي** (cascade)، وهو الحرف C في CSS.\n\n**وهو لكل خاصية وحدها**، لا للقاعدة كلها. القاعدة الخاسرة في اللون قد تفوز في الحجم، إذا لم ينافسها أحد عليه:\n\n```css\n.button { color: white; padding: 8px; }\n.danger { color: gold; }\n```\n\nزر عليه الصنفان: لونه ذهبي من الثانية، و**حشوته** من الأولى.\n\n**والترتيب في HTML لا يهم:** ‏`class="danger button"` مثل `class="button danger"` تماماً. المهم ترتيب القواعد في الملف.',
        'Two rules want the colour of the same button. Only one wins, and **not by luck**. The browser asks three questions, in this order, and stops at the first answer:\n\n1. **Where does it come from?** What is on the element (`style="…"`) wins over a file. And your file wins over the look that the browser gives by itself.\n2. **Which is more exact?** An `#id` is stronger than a `.class`, and a `.class` is stronger than a `p`.\n3. **Which came last?** When they are as strong as each other, the one that was written **after** the other.\n\nThis is the **cascade**, and it is the C in CSS.\n\n**It is asked for each property alone**, and not for the whole rule. A rule that loses the colour may win the size, if nobody else wants it:\n\n```css\n.button { color: white; padding: 8px; }\n.danger { color: gold; }\n```\n\nA button with both classes is gold from the second, and has its **padding** from the first.\n\n**And the order in the HTML does not matter:** `class="danger button"` is just like `class="button danger"`. What counts is the order of the rules in the file.'),
      `<style>
  .button { color: white; background: brown; padding: 8px; }
  button  { color: blue; font-size: 20px; }
  .danger { background: darkred; }
</style>
<button class="button">One</button>
<button class="danger button">Two</button>
<button class="button" style="background: green">Three</button>

<script>
  for (const b of document.querySelectorAll("button")) {
    const s = getComputedStyle(b);
    console.log(b.textContent.padEnd(6), "| color:", s.color, "| background:", s.backgroundColor.padEnd(18), "| size:", s.fontSize, "| padding:", s.padding);
  }
</script>`,
      B('‏`button { color: blue }` كُتبت **بعد** `.button`، وخسرت اللون مع ذلك: القوة تُسأل قبل الترتيب. ولم تخسر الحجم، إذ لم ينافسها أحد عليه.', '`button { color: blue }` was written **after** `.button`, and lost the colour all the same: strength is asked before order. It did not lose the size, as nobody else wanted it.'), { run: 'html' }),
    L(B('القوة بثلاثة أرقام', 'Strength in three numbers'),
      B('قوة المحدِّد (specificity) ثلاثة أرقام: **(كم `#`، كم `.`، كم نوعاً)**.\n\n| المحدِّد | القوة |\n|---|---|\n| `p` | 0,0,1 |\n| `.price` | 0,1,0 |\n| `.card .price` | 0,2,0 |\n| `article.card p` | 0,1,2 |\n| `a:hover` | 0,1,1 |\n| `input[type="tel"]` | 0,1,1 |\n| `#order .price` | 1,1,0 |\n\n**تُقارن من اليسار**، مثل ترتيب الكلمات في القاموس: الأول أولاً، وإن تساوى فالثاني. ولا يجتمع الصغير ليغلب الكبير: **مئة صنف لا تغلب `id` واحداً**.\n\n- الحالات والخصائص (`:hover` و`[type]`) مثل الصنف.\n- ‏`*` والمسافة و`>` لا تزيد شيئاً.\n- ‏`:not(…)` و`:has(…)` تأخذان قوة ما في داخلهما.\n- ‏`:where(…)` قوتها **صفر**، مهما كان في داخلها. مفيدة للقيم الافتراضية.\n\n**النصيحة التي توفر عليك سنوات:** اجعل القوة **متساوية ومنخفضة**. صنف واحد لكل شيء تقريباً. حينها يبقى سؤال واحد فقط: أيهما آخر؟ وهذا تراه بعينك في الملف.',
        'The strength of a selector (its specificity) is three numbers: **(how many `#`, how many `.`, how many kinds)**.\n\n| The selector | Strength |\n|---|---|\n| `p` | 0,0,1 |\n| `.price` | 0,1,0 |\n| `.card .price` | 0,2,0 |\n| `article.card p` | 0,1,2 |\n| `a:hover` | 0,1,1 |\n| `input[type="tel"]` | 0,1,1 |\n| `#order .price` | 1,1,0 |\n\n**They are compared from the left**, like words in a dictionary: the first one first, and if it is the same then the second. Small ones do not add up to win over a large one: **a hundred classes do not win over one `id`**.\n\n- States and attributes (`:hover` and `[type]`) count like a class.\n- `*`, the space and `>` add nothing.\n- `:not(…)` and `:has(…)` take the strength of what is in them.\n- `:where(…)` has the strength **zero**, whatever is in it. It is useful for what should be easy to change.\n\n**The advice that saves you years:** keep the strength **equal and low**. One class for nearly everything. Then only one question is left: which came last? And you see that in the file with your own eyes.'),
      `function strength(selector) {
  let ids = 0, classes = 0, kinds = 0;
  for (const part of selector.split(/[ >+~]+/)) {
    ids += part.split("#").length - 1;
    classes += part.split(".").length - 1 + (part.split("[").length - 1) + (part.split(":").length - 1);
    if (/^[a-z]/i.test(part)) kinds += 1;
  }
  return [ids, classes, kinds];
}
const stronger = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };

const rules = ["p", ".price", ".card .price", "article.card p", "#order .price", "a:hover", "main section article p"];
for (const r of [...rules].sort((a, b) => stronger(strength(b), strength(a)))) console.log(strength(r).join(","), r);

console.log("\\n.price against main section article p:", stronger(strength(".price"), strength("main section article p")) > 0 ? ".price wins" : "the long one wins");`,
      B('حين لا تعمل قاعدتك، يغريك أن تطيل المحدِّد حتى تفوز: `main #order div .price`. فازت اليوم، وغداً يحتاج زميلك إلى أطول منها. هكذا يصير الملف سباقاً. قصّر القاعدة **الأخرى** بدلاً من ذلك.', 'When your rule does not work, it is tempting to make the selector longer until it wins: `main #order div .price`. It wins today, and tomorrow your colleague needs a longer one. That is how a file becomes a race. Make the **other** rule shorter instead.'), { run: 'js' }),
    L(B('ما ينتقل من الأب إلى الأبناء', 'What passes from parent to child'),
      B('تكتب الخط على `body` مرة، فتأخذه الصفحة كلها. هذه **الوراثة** (inheritance). لكنها ليست لكل شيء:\n\n| تُورَث | لا تُورَث |\n|---|---|\n| `color` و`font-family` و`font-size` | `margin` و`padding` و`border` |\n| `line-height` و`text-align` | `background` |\n| `direction` و`list-style` | `width` و`height` و`display` |\n\nالمنطق: ما يخص **الكلام** يُورَث، وما يخص **الصندوق** لا. لو وُرث الإطار لصار حول كل كلمة إطار.\n\n**والموروث أضعف من أي قاعدة**، حتى من `*`. لذلك تكتب `color` على `nav`، وتبقى الروابط زرقاء: للمتصفح قاعدة خاصة بـ`a`، وهي تصيب الرابط نفسه.\n\n**أربع كلمات تصلح لأي خاصية:**\n\n| القيمة | المعنى |\n|---|---|\n| `inherit` | خذ ما عند أبيك |\n| `initial` | القيمة الأولى في المواصفات |\n| `unset` | كأن أحداً لم يكتب شيئاً |\n| `revert` | ارجع إلى شكل المتصفح |\n\nوأكثر ما تحتاجه سطران: الحقول والأزرار **لا** ترث الخط، لأن للمتصفح قاعدة لها. فاكتب دائماً:\n\n```css\nbutton, input, select, textarea { font: inherit; }\n```',
        'You write the font on the `body` once, and the whole page takes it. This is **inheritance**. But it is not for everything:\n\n| Passes on | Does not |\n|---|---|\n| `color`, `font-family`, `font-size` | `margin`, `padding`, `border` |\n| `line-height`, `text-align` | `background` |\n| `direction`, `list-style` | `width`, `height`, `display` |\n\nThe reason: what belongs to the **words** passes on, and what belongs to the **box** does not. If a border did, each word would have one.\n\n**What was inherited is weaker than any rule**, even than `*`. That is why you write a `color` on the `nav` and the links stay blue: the browser has a rule of its own for `a`, and it is for the link itself.\n\n**Four words that work for any property:**\n\n| The value | What it means |\n|---|---|\n| `inherit` | take what your parent has |\n| `initial` | the first value in the standard |\n| `unset` | as if nobody had written anything |\n| `revert` | go back to the look of the browser |\n\nWhat you need most is one line: fields and buttons do **not** take over the font, as the browser has a rule for them. So always write:\n\n```css\nbutton, input, select, textarea { font: inherit; }\n```'),
      `<style>
  nav { color: darkred; font-family: Georgia, serif; font-size: 20px; border: 2px solid gray; }
  .fixed a { color: inherit; }
  .fixed button { font: inherit; }
</style>
<nav>Menu: <a href="#x">Coffee</a> <em>new</em> <button>Order</button></nav>
<nav class="fixed">Menu: <a href="#x">Coffee</a> <em>new</em> <button>Order</button></nav>

<script>
  for (const nav of document.querySelectorAll("nav")) {
    console.log(nav.className || "plain");
    for (const el of nav.children) {
      const s = getComputedStyle(el);
      console.log("  ", el.tagName.toLowerCase().padEnd(7), s.color.padEnd(17), s.fontSize.padEnd(8), "border:", s.borderTopWidth);
    }
  }
</script>`,
      B('الزر بقي بخط صغير 13 بكسل تقريباً وسط كلام حجمه 20. وفي الحقول، iPhone يكبّر الصفحة كلها حين تضغط حقلاً حجم خطه أقل من 16 بكسل، ويظنها الناس عطلاً. سطر `font: inherit` يحل الاثنين.', 'The button kept its small letters of about 13 pixels in the middle of words of 20. And with fields, an iPhone makes the whole page large when you press a field with letters below 16 pixels, and people take it for a fault. The line `font: inherit` settles both.'), { run: 'html' }),
    L(B('‏`!important` والطبقات', '`!important`, and layers'),
      B('```css\n.price { color: gray !important; }\n```\n\nهذه الكلمة تقفز فوق كل الأسئلة: تغلب الملف، والـ`id`، وما على العنصر. ولا يغلبها إلا `!important` **أخرى** أقوى أو بعدها.\n\nولهذا تنتشر مثل الصدأ. تضع واحدة لتحل مشكلة، فيضع غيرك اثنتين ليغلبها، وبعد سنة لا أحد يعرف من أين يأتي لون.\n\n**متى تكون صحيحة؟** نادراً، وهذه هي:\n\n- لتغلب كوداً ليس لك: أداة دردشة تضع `style` على عناصرها.\n- لقاعدة معناها «مهما حدث»: ‏`[hidden] { display: none !important; }`.\n\n**والطريقة النظيفة: الطبقات.** تقول أنت ترتيب القوة، مرة واحدة في أول الملف:\n\n```css\n@layer base, parts, fixes;\n\n@layer base  { #order a { color: blue; } }\n@layer parts { .button { color: white; } }\n```\n\nالطبقة **المتأخرة** تغلب السابقة **مهما كانت القوة**: هنا `.button` تغلب محدِّداً فيه `#`. وما كُتب خارج كل الطبقات يغلبها جميعاً.\n\nففي مشروع كبير: أساس، ثم أجزاء، ثم استثناءات قليلة. ولا سباق.',
        '```css\n.price { color: gray !important; }\n```\n\nThis word jumps over all questions: it wins over the file, over an `id`, and over what is on the element. Only **another** `!important` that is stronger or comes later wins over it.\n\nAnd so it spreads like rust. You put in one to settle a problem, somebody else puts in two to win over it, and after a year nobody knows where a colour comes from.\n\n**When is it right?** Rarely, and here they are:\n\n- To win over code that is not yours: a chat tool that puts a `style` on its elements.\n- For a rule that means “whatever happens”: `[hidden] { display: none !important; }`.\n\n**The clean way: layers.** You say the order of strength yourself, once, at the start of the file:\n\n```css\n@layer base, parts, fixes;\n\n@layer base  { #order a { color: blue; } }\n@layer parts { .button { color: white; } }\n```\n\nA **later** layer wins over an earlier one, **whatever the strength**: here `.button` wins over a selector with a `#`. And what stands outside all layers wins over all of them.\n\nSo in a large project: a base, then the parts, and then a few exceptions. And no race.'),
      `<style>
  @layer base, parts;
  @layer parts { .button { color: white; background: brown; } }
  @layer base  { #order a { color: blue; background: none; } }

  .note { color: gray !important; }
  #order .note { color: green; }
</style>
<div id="order">
  <a class="button" href="#x">Order now</a>
  <p class="note" style="color: red">Free from 200 SAR</p>
  <p hidden style="display: block">I am hidden. Or am I?</p>
</div>

<script>
  const look = sel => getComputedStyle(document.querySelector(sel));
  console.log("button:", look(".button").color, look(".button").backgroundColor);
  console.log("note:  ", look(".note").color);
  console.log("hidden:", look("[hidden]").display);
</script>`,
      B('العنصر عليه `hidden`، ومع ذلك يظهر! ‏`hidden` مجرد قاعدة ضعيفة عند المتصفح: `display: none`. أي `display` تكتبها أنت تغلبها. لهذا يضع الناس سطر `[hidden]` في أول ملفاتهم.', 'The element has `hidden`, and shows all the same! `hidden` is only a weak rule of the browser: `display: none`. Any `display` that you write wins over it. That is why people put the `[hidden]` line at the start of their files.'), { run: 'html' }),
    L(B('«لا يعمل»: طريقة ثابتة', '“It does not work”: a fixed way'),
      B('في الأسبوع الثامن تعلمت صيد الأخطاء. وهنا الطريقة نفسها، في خمسة أسئلة. انقر العنصر بالزر الأيمن، ثم `Inspect`:\n\n| السؤال | أين تنظر؟ | إذا كان الجواب لا |\n|---|---|---|\n| 1. هل قاعدتي موجودة في `Styles` أصلاً؟ | القائمة على اليمين | المحدِّد لا يصيب العنصر، أو الملف لم يصل |\n| 2. هل السطر بلا مثلث أصفر؟ | بجانب السطر | اسم أو قيمة خطأ |\n| 3. هل السطر غير مشطوب؟ | السطر نفسه | قاعدة أخرى غلبته: هي **فوقه** في القائمة |\n| 4. هل القيمة النهائية كما أريد؟ | `Computed` | تعرف منها أي ملف وأي سطر فاز |\n| 5. هل للخاصية أثر **على هذا العنصر**؟ | علامة ⓘ باهتة | مثل `width` على `<span>` |\n\nالسؤال الخامس هو الذي يضيع الساعات: القاعدة سليمة وفائزة ولا تفعل شيئاً. غداً ترى أشهرها.\n\n**وجرّب في مكانها.** في `Styles` تستطيع أن تغيّر الرقم وترى النتيجة فوراً، وأن تطفئ سطراً بالمربع بجانبه. اطفئ الأسطر واحداً بعد الآخر: أيها يسبب المسافة الغريبة؟\n\nلكن لا شيء من هذا يُحفظ. انقل الحل إلى الملف **بنفسك**، ثم حدّث وتأكد.',
        'In week 8 you learned to hunt mistakes. Here is the same way, in five questions. Right-click the element, and choose `Inspect`:\n\n| The question | Where do you look? | If the answer is no |\n|---|---|---|\n| 1. Is my rule in `Styles` at all? | the list at the side | the selector does not reach the element, or the file did not come |\n| 2. Is the line without a yellow triangle? | next to the line | a wrong name or value |\n| 3. Is the line not crossed out? | the line itself | another rule won: it stands **above** it in the list |\n| 4. Is the value in the end what I want? | `Computed` | it tells you which file and which line won |\n| 5. Does the property do anything **to this element**? | a pale ⓘ sign | like a `width` on a `<span>` |\n\nThe fifth question is the one that eats hours: the rule is right, it won, and it does nothing. Tomorrow you see the best known of them.\n\n**And try it in place.** In `Styles` you can change a number and see the result at once, and turn a line off with the box next to it. Turn off one line after another: which of them makes the strange space?\n\nBut none of this is kept. Move the repair to the file **yourself**, and then load again and make sure.'),
      `<style>
  .card .price { color: green; }
  .price { color: darkred; }
  .prise { font-weight: bold; }
  .label { width: 200px; }
</style>
<div class="card"><span class="label">Price:</span> <b class="price">92</b></div>

<script>
  function why(el, property) {
    console.log(\`\${property} of .\${el.className} is \${getComputedStyle(el)[property]}\`);
    for (const rule of document.styleSheets[0].cssRules) {
      const hit = el.matches(rule.selectorText), has = rule.style[property];
      if (has) console.log("   ", rule.selectorText.padEnd(13), property + ": " + has, hit ? "<- reaches it" : "   does not reach it");
    }
  }
  why(document.querySelector(".price"), "color");
  why(document.querySelector(".price"), "fontWeight");
  why(document.querySelector(".label"), "width");
  console.log("the real width of .label:", Math.round(document.querySelector(".label").getBoundingClientRect().width));
</script>`,
      B('ثلاث مشكلات، ولكل واحدة سؤال: ‏`darkred` غُلبت (3)، و`.prise` لا تصيب أحداً (1)، و`width` وصلت وفازت ولا أثر لها على عنصر داخل السطر (5). لا تخمّن أيها عندك: انظر.', 'Three problems, and a question for each: `darkred` was beaten (3), `.prise` reaches nobody (1), and the `width` arrived and won and does nothing to an element inside a line (5). Do not guess which one you have: look.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول انقل قاعدة `.danger` إلى أول الملف. ماذا يحدث للزر الثاني؟', 'In the first example move the rule `.danger` to the start. What happens to the second button?', 'يصير بنياً: القوة متساوية، والأخيرة `.button`.', 'It turns brown: the strength is equal, and the last is `.button`.'),
    P('في مثال القوة أضف محدِّدين: `nav ul li a` و`.menu a`. أيهما يفوز؟ خمّن أولاً.', 'In the example of strength add two selectors: `nav ul li a` and `.menu a`. Which wins? Guess first.', '‏`.menu a`: ‏0,1,1 أمام 0,0,4.', '`.menu a`: 0,1,1 against 0,0,4.'),
    P('في مثال الوراثة اجعل `<em>` في القائمة الأولى يأخذ الإطار من أبيه.', 'In the example of inheritance let the `<em>` of the first menu take the border of its parent.', '‏`em { border: inherit; }`، فيصير الإطار 2px.', '`em { border: inherit; }`, and its border is 2px.'),
    P('في مثال الطبقات بدّل السطر الأول إلى `@layer parts, base;`.', 'In the example of the layers change the first line to `@layer parts, base;`.', 'الزر صار أزرق بلا خلفية، ولم تلمس أي قاعدة.', 'The button is blue without a background, and you touched no rule.'),
    P('في المثال الأخير أصلح الثلاثة: اللون، والاسم، والعرض بـ`display: inline-block`.', 'In the last example repair all three: the colour, the name, and the width with `display: inline-block`.', 'اللون `darkred`، و`.price` تصيب، والعرض 200.', 'The colour is `darkred`, `.price` reaches it, and the width is 200.'),
    P('افتح موقعاً كبيراً، وابحث في ملفاته عن `!important` من `Sources`. كم مرة؟', 'Open a large site, and look for `!important` in its files, in `Sources`. How often?', 'في مواقع كثيرة: مئات. وكل واحدة جاءت لتغلب أخرى.', 'On many sites: hundreds. And each came to win over another.')
  ],
  drills: [
    G('css', B('الزر يجب أن يكون أبيض `white`، لكن قاعدة قديمة تغلبه. اجعله يفوز **بلا `!important` وبلا `#` في قاعدتك**: خفّف القاعدة القديمة.', 'The button has to be `white`, but an old rule wins. Let yours win **without `!important` and without a `#` in the file**: make the old rule weaker.'),
      `#order a {
  color: blue;
}
.button {
  color: white;
  background: brown;
}`,
      `const b = need('.button'), a = need('a:not(.button)')
expect(css(b, 'color'), 'rgb(255, 255, 255)', 'the button')
expect(css(a, 'color'), 'rgb(0, 0, 255)', 'the other link stays blue')
const rules = [...document.styleSheets].flatMap(s => [...s.cssRules]).map(r => r.cssText).join(' ')
assert(!/!important/.test(rules), 'without !important')
assert(!/#[a-z]+[^{};]*\\{/i.test(rules), 'without a # in a selector')`,
      [B('‏`#order a` قوتها 1,0,1. ماذا لو اخترت القسم بصنفه؟', '`#order a` has the strength 1,0,1. What if you choose the links by their kind?'), B('‏`a { color: blue; }` قوتها 0,0,1، و`.button` تغلبها.', '`a { color: blue; }` has the strength 0,0,1, and `.button` wins.')],
      `a {
  color: blue;
}
.button {
  color: white;
  background: brown;
}`, { html: `<section id="order">
  <a class="button" href="#x">Order</a>
  <a href="#y">Questions</a>
</section>`, h: 100 }),
    G('css', B('الحقول والزر يجب أن تأخذ خط الصفحة وحجمها، 20 بكسل، بقاعدة واحدة.', 'The fields and the button have to take the font and the size of the page, 20 pixels, with one rule.'),
      `body {
  font-family: Georgia, serif;
  font-size: 20px;
}`,
      `for (const sel of ['input', 'select', 'button']) {
  const el = need(sel)
  expect(css(el, 'font-size'), '20px', 'the size of ' + sel)
  expect(css(el, 'font-family'), css(document.body, 'font-family'), 'the font of ' + sel)
}
document.body.style.fontSize = '24px'
expect(css(need('input'), 'font-size'), '24px', 'the field follows when the page changes')`,
      [B('لا تكتب 20 مرة أخرى: خذها من الأب.', 'Do not write 20 again: take it from the parent.'), B('‏`input, select, button { font: inherit; }`.', '`input, select, button { font: inherit; }`.')],
      `body {
  font-family: Georgia, serif;
  font-size: 20px;
}
input, select, button {
  font: inherit;
}`, { html: `<p>Your name</p>
<input value="Reem">
<select><option>Olaya</option></select>
<button>Order</button>`, h: 130 }),
    G('css', B('عنصر عليه `hidden` يظهر بسبب قاعدة `.notice`. اكتب القاعدة التي تجعل `hidden` تفوز دائماً، ولا تغيّر ما كُتب.', 'An element with `hidden` shows because of the rule `.notice`. Write the rule that lets `hidden` always win, and do not change what is there.'),
      `.notice {
  display: block;
  background: gold;
}`,
      `const [open, shut] = $$('.notice')
expect(css(shut, 'display'), 'none', 'the hidden notice')
expect(css(open, 'display'), 'block', 'the open notice')
shut.hidden = false
expect(css(shut, 'display'), 'block', 'it shows when hidden is taken away')`,
      [B('اختر بالخاصية: `[hidden]`.', 'Choose by the attribute: `[hidden]`.'), B('هذه واحدة من المرات النادرة لـ`!important`.', 'This is one of the rare times for `!important`.')],
      `.notice {
  display: block;
  background: gold;
}
[hidden] {
  display: none !important;
}`, { html: `<p class="notice">Free delivery from 200 SAR</p>
<p class="notice" hidden>We are closed today</p>`, h: 120 }),
    D(B('اكتب `winner(rules)`: كل قاعدة `{ strength: [a, b, c], value }` بترتيب الملف. أعد قيمة الفائزة: الأقوى، وإن تساوت فالأخيرة.', 'Write `winner(rules)`: each rule is `{ strength: [a, b, c], value }`, in the order of the file. Give the value of the winner: the strongest, and among equals the last.'),
      `function winner(rules) {
  return rules[rules.length - 1].value;
}`,
      { test: `expect(winner([{ strength: [0, 1, 0], value: 'white' }, { strength: [0, 0, 1], value: 'blue' }]), 'white', 'stronger, though earlier')
expect(winner([{ strength: [0, 1, 0], value: 'white' }, { strength: [0, 1, 0], value: 'gold' }]), 'gold', 'equal: the last')
expect(winner([{ strength: [1, 0, 0], value: 'id' }, { strength: [0, 12, 3], value: 'twelve classes' }]), 'id', 'many classes against one id')
expect(winner([{ strength: [0, 1, 2], value: 'x' }, { strength: [0, 1, 1], value: 'y' }, { strength: [0, 1, 2], value: 'z' }]), 'z', 'three rules')` },
      [B('مرّ على القواعد واحتفظ بالأفضل حتى الآن.', 'Go through the rules and keep the best so far.'), B('الجديدة تفوز إن كانت أقوى **أو مساوية**. قارن الأرقام من اليسار.', 'The new one wins if it is stronger **or equal**. Compare the numbers from the left.')],
      `function winner(rules) {
  const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  let best = rules[0];
  for (const rule of rules) if (compare(rule.strength, best.strength) >= 0) best = rule;
  return best.value;
}`),
    G('css', B('رتّب القوة بالطبقات: أعلن `base` ثم `parts`، وضع كل قاعدة في طبقتها، حتى يصير الزر `white`. ولا تغيّر المحدِّدات.', 'Set the order of strength with layers: name `base` and then `parts`, and put each rule into its layer, so that the button is `white`. Do not change the selectors.'),
      `main #menu a {
  color: blue;
}
.button {
  color: white;
  background: brown;
}`,
      `expect(css(need('.button'), 'color'), 'rgb(255, 255, 255)', 'the button')
expect(css(need('a:not(.button)'), 'color'), 'rgb(0, 0, 255)', 'the other link')
const all = [...document.styleSheets].flatMap(s => [...s.cssRules]).map(r => r.cssText).join(' ')
assert(/@layer/.test(all), 'use @layer')
assert(/main #menu a/.test(all) && !/!important/.test(all), 'keep the selector, and use no !important')`,
      [B('‏`@layer base, parts;` في أول الملف.', '`@layer base, parts;` at the start of the file.'), B('‏`@layer base { main #menu a { … } }`، والزر في `parts`.', '`@layer base { main #menu a { … } }`, and the button goes into `parts`.')],
      `@layer base, parts;

@layer base {
  main #menu a {
    color: blue;
  }
}
@layer parts {
  .button {
    color: white;
    background: brown;
  }
}`, { html: `<main><div id="menu">
  <a class="button" href="#x">Order</a>
  <a href="#y">Questions</a>
</div></main>`, h: 100 })
  ],
  code: [
    C(B('ملف مرتب من أوله', 'A file that is in order from its start'), `@layer base, parts, fixes;

@layer base {
  body { font-family: system-ui, sans-serif; color: #2b2118; }
  button, input, select, textarea { font: inherit; }   /* they do not take it by themselves */
  a { color: #234f3b; }
  [hidden] { display: none !important; }               /* the one that means: whatever happens */
}

@layer parts {
  .card   { border: 1px solid #d9c9b6; }
  .button { color: white; background: #704214; }
}

@layer fixes {
  /* few lines, each with the reason and the date */
}`, { show: 1, lang: 'css' })
  ],
  words: [
    W('cascade', 'التتالي: كيف يُختار الفائز', 'how the browser chooses between rules', 'The cascade asks for strength before order.'),
    W('specificity', 'قوة المحدِّد', 'how strong a selector is', 'An id has a higher specificity than a class.'),
    W('inheritance', 'انتقال القيمة من الأب', 'a child takes a value from its parent', 'Colour comes by inheritance, and a border does not.'),
    W('override', 'يغلب قيمة أخرى', 'to win over an earlier value', 'The second rule overrides the first.'),
    W('computed style', 'القيمة النهائية', 'the value that an element has in the end', 'The computed style says 16 pixels.'),
    W('layer order', 'ترتيب الطبقات', 'which layer wins over which', 'We wrote the layer order in the first line.')
  ],
  read: [
    R('MDN: Handling conflicts', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts', 'التتالي والقوة والوراثة، مع أمثلة تغيّرها.', 'Cascade, strength and inheritance, with examples to change.'),
    R('MDN: Debugging CSS', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Debugging_CSS', 'كيف تبحث بأدوات المطور عن سبب المشكلة.', 'How to look for the reason with the developer tools.')
  ],
  challenge: B('اكتب صفحة فيها خمس قواعد تتنافس على لون كلمة واحدة، كل منها بقوة مختلفة. خمّن الفائزة واكتبها على ورقة، ثم افتح الصفحة. ثم احذف الفائزة، وخمّن التالية، حتى لا يبقى شيء.',
        'Write a page with five rules that all want the colour of one word, each with another strength. Guess the winner and write it down, and then open the page. Then remove the winner and guess the next, until nothing is left.'),
  quiz: [
    T(B('ما لون الكلمة؟ اكتب اسمه بالإنجليزية.\n\n```html\n<style>\n  .price { color: green; }\n  p { color: red; }\n</style>\n<p class="price">92</p>\n```', 'What colour is the word? Write its name.\n\n```html\n<style>\n  .price { color: green; }\n  p { color: red; }\n</style>\n<p class="price">92</p>\n```'), ['green'], B('الصنف أقوى من النوع، والقوة تُسأل قبل الترتيب.', 'A class is stronger than a kind, and strength is asked before order.'), {}),
    T(B('والآن؟ اكتب اسم اللون.\n\n```html\n<style>\n  .new { color: blue; }\n  .price { color: green; }\n</style>\n<p class="price new">92</p>\n```', 'And now? Write the name of the colour.\n\n```html\n<style>\n  .new { color: blue; }\n  .price { color: green; }\n</style>\n<p class="price new">92</p>\n```'), ['green'], B('القوة متساوية، فيفوز ما كُتب آخراً في الملف. وترتيب الأسماء في `class` لا يهم.', 'The strength is equal, so the last in the file wins. The order of the names in `class` does not matter.'), {}),
    T(B('اكتب قوة المحدِّد `#menu li.active` بثلاثة أرقام بينها فاصلة.', 'Write the strength of the selector `#menu li.active` as three numbers with commas.'), ['1,1,1', '1, 1, 1'], B('فيه `#` واحد، وصنف واحد، ونوع واحد: لكل منها مكانه.', 'One `#`, one class and one kind: each counts in its own place.'), {}),
    Q(B('كتبت `border` على `section`. لماذا لا يظهر إطار حول كل فقرة في داخله؟', 'You wrote a `border` on a `section`. Why is there none around each paragraph in it?'), [
      B('الإطار لا يُورَث', 'a border is not inherited'),
      B('الفقرات أقوى منه', 'paragraphs are stronger'),
      B('يحتاج إلى `!important`', 'it needs an `!important`'),
      B('الفقرات كُتبت بعده', 'the paragraphs come later')
    ], B('ما يخص الكلام يُورَث: اللون والخط. وما يخص الصندوق لا.', 'What belongs to the words is inherited: colour and font. What belongs to the box is not.')),
    Q(B('‏`nav { color: white; }` والروابط في داخله ما زالت زرقاء. لماذا؟', '`nav { color: white; }`, and the links in it are still blue. Why?'), [
      B('للمتصفح قاعدة للرابط نفسه، والموروث أضعف', 'the browser has a rule for links, stronger than what is inherited'),
      B('اللون لا يُورَث أبداً من الأب إلى الأبناء، مهما كان نوعهم', 'colour never passes from a parent to its children, of whatever kind they are'),
      B('الروابط لا تقبل أي لون إلا بعد أن يضغطها الزائر مرة', 'a link takes no colour at all until the visitor has pressed it once'),
      B('‏`nav` لا يقبل `color`', 'a `nav` takes no `color`')
    ], B('اكتب `nav a { color: inherit; }` ليأخذ الرابط لون أبيه.', 'Write `nav a { color: inherit; }`, and the link takes the colour of its parent.')),
    Q(B('قاعدتك مشطوبة في `Styles`. ما معنى هذا؟', 'Your rule is crossed out in `Styles`. What does it mean?'), [
      B('قاعدة أخرى غلبتها', 'another rule won over it'),
      B('الملف لم يصل', 'the file did not come'),
      B('المحدِّد لا يصيب العنصر', 'the selector does not reach it'),
      B('المتصفح قديم جداً', 'the browser is too old')
    ], B('وصلت وأصابت، ثم خسرت. والفائزة فوقها في القائمة نفسها.', 'It came and reached the element, and then lost. The winner stands above it in the same list.')),
    Q(B('قاعدة قديمة `#order a` تغلب صنفك `.button`. ما أفضل حل؟', 'An old rule `#order a` wins over your class `.button`. What is the best repair?'), [
      B('أخفّف القديمة إلى صنف أو نوع', 'make the old one weaker: a class or a kind'),
      B('أضيف `!important` إلى `.button`', 'add an `!important` to `.button` and go on'),
      B('أكتب `#order #main .button` لتفوز', 'write `#order #main .button`, so that it wins'),
      B('أكتب `style` على كل زر', 'write a `style` on each button')
    ], B('الحلول الأخرى تفوز اليوم، وتجعل التغيير القادم أصعب.', 'The others win today, and make the next change harder.')),
    Q(B('في الملف `@layer base, parts;`. قاعدة في `base` فيها `#id`، وقاعدة في `parts` بصنف واحد. من تفوز؟', 'The file says `@layer base, parts;`. A rule in `base` has an `#id`, and one in `parts` has a class. Which wins?'), [
      B('التي في `parts`', 'the one in `parts`'),
      B('التي فيها `#id`', 'the one with the `#id`'),
      B('التي كُتبت آخراً', 'the one written last'),
      B('لا أحد منهما', 'neither of them')
    ], B('ترتيب الطبقات يُسأل قبل القوة. وهذه فائدتها كلها.', 'The order of the layers is asked before the strength. That is all they are good for.')),
    O(B('رتّب الأسئلة التي يسألها المتصفح ليختار بين قاعدتين:', 'Put the questions in order that a browser asks to choose between two rules.'), [
      B('هل فيها `!important`؟', 'does it have an `!important`?'),
      B('هل هي على العنصر نفسه؟', 'is it on the element itself?'),
      B('أي طبقة متأخرة؟', 'which layer is later?'),
      B('أي محدِّد أقوى؟', 'which selector is stronger?'),
      B('أيهما كُتبت آخراً؟', 'which was written last?')
    ], B('يقف عند أول سؤال له جواب. فاجعل الجواب دائماً في الأخير: أبسطها.', 'It stops at the first question that has an answer. So let it always be the last one: the simplest.'))
  ]
};
