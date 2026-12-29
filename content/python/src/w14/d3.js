// Python week 14, day 3 — CSS: rules and selectors, which rule wins, the box model, units, colours and variables. Also the selectors that week 16 uses to read pages.
// Checked 2026-12-29: the CSS parses with no errors (css-tree), every selector drill was run on its page, the computed sizes and colours were read from Chromium.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const SHOP = `<main>
  <h1 id="title">Office Supplies</h1>
  <ul class="products">
    <li class="product"><a href="/p/1">Backpack</a> <span class="price">130.00</span></li>
    <li class="product sale"><a href="/p/2">Notebook</a> <span class="old">15.00</span> <span class="price">12.50</span></li>
    <li class="product out" data-stock="0"><a href="/p/3">Pen</a> <span class="price">9.00</span></li>
  </ul>
  <p>See <a href="https://example.com/terms.pdf">the terms</a> or <a href="/contact">contact us</a>.</p>
</main>`;
const REPORT = `<table id="cities">
  <thead><tr><th>City</th><th>Orders</th><th>Revenue</th></tr></thead>
  <tbody>
    <tr><td>Riyadh</td><td>42</td><td class="num">12850</td></tr>
    <tr class="low"><td>Jeddah</td><td>25</td><td class="num">7730</td></tr>
    <tr class="low"><td>Abha</td><td>18</td><td class="num">4010</td></tr>
  </tbody>
</table>
<form><input name="q" type="search"><input name="email" type="email" required><input name="note" type="text"></form>`;
module.exports = {
  title: B('تنسيق CSS: الاختيار والصندوق', 'CSS: selectors and the box'),
  goal: B('تختار العناصر التي تريدها بدقة، وتعرف لماذا لم يعمل تنسيقك، وتتحكم في الحجم والفراغ والألوان من مكان واحد.',
    'Pick exactly the elements that you want, know why a style of yours did not work, and control sizes, space and colours from one place.'),
  learn: [
    L(B('القاعدة والمحدد', 'The rule and the selector'),
      B('قاعدة CSS: **محدد** يختار العناصر، ثم خصائص وقيمها:\n\n```\n.price { color: green; font-weight: bold; }\n```\n\n| المحدد | يختار |\n|---|---|\n| `p` | كل وسم `p` |\n| `.price` | كل عنصر له `class="price"` |\n| `#total` | العنصر الذي له `id="total"` |\n| `.card p` | كل `p` داخل `.card`، ولو كان بعيداً |\n| `.card > p` | `p` الذي أبوه المباشر `.card` |\n| `.product.sale` | ما له الاسمان معاً |\n| `h1, h2` | هذا وذاك |\n| `[type="email"]` | بالخاصية وقيمتها |\n| `a[href$=".pdf"]` | رابط ينتهي بـ `.pdf` |\n| `tr:nth-child(even)` | الصفوف الزوجية |\n| `li:first-child` | الأول بين إخوته |\n| `.product:not(.out)` | منتج ليس نافداً |\n| `a:hover` | الرابط والمؤشر فوقه |\n\nالعنصر قد يحمل أكثر من `class`، بينها مسافة: `class="product sale"`. أما `id` فلعنصر واحد في الصفحة.\n\n**أين يوضع CSS؟** في ملف `style.css` تربطه بـ `<link rel="stylesheet" href="style.css">`، وهو الأفضل لأكثر من صفحة. أو في `<style>` داخل `<head>`، وهو الأنسب لتقرير من ملف واحد. أو في `style="..."` على العنصر، وهذا للبريد فقط.',
        'A CSS rule is a **selector** that picks elements, and then properties with their values:\n\n```\n.price { color: green; font-weight: bold; }\n```\n\n| the selector | picks |\n|---|---|\n| `p` | every `p` tag |\n| `.price` | every element with `class="price"` |\n| `#total` | the element with `id="total"` |\n| `.card p` | every `p` inside a `.card`, however deep |\n| `.card > p` | a `p` whose direct parent is a `.card` |\n| `.product.sale` | what has both names |\n| `h1, h2` | the one and the other |\n| `[type="email"]` | by an attribute and its value |\n| `a[href$=".pdf"]` | a link that ends in `.pdf` |\n| `tr:nth-child(even)` | the even rows |\n| `li:first-child` | the first among its siblings |\n| `.product:not(.out)` | a product that is not out of stock |\n| `a:hover` | a link with the mouse over it |\n\nAn element may carry more than one `class`, with a space between them: `class="product sale"`. An `id` is for one element in the page.\n\n**Where does CSS go?** In a file `style.css` that you tie with `<link rel="stylesheet" href="style.css">`, best for more than one page. Or in a `<style>` inside the `<head>`, which suits a report in one file. Or in `style="..."` on the element, and that is for email only.'),
      `<style>
  body { font-family: system-ui, sans-serif; color: #26302b; }
  .product { padding: 6px 0; }
  .product:not(.out) .price { color: #2f6f4e; font-weight: bold; }
  .product.sale .old { text-decoration: line-through; color: #777; }
  .product.out { opacity: 0.6; }
  a[href$=".pdf"]::after { content: " (PDF)"; font-size: 0.8em; }
  a:hover { background: #fff3c4; }
</style>
<ul>
  <li class="product"><a href="#p1">Backpack</a> <span class="price">130.00</span></li>
  <li class="product sale"><a href="#p2">Notebook</a> <span class="old">15.00</span> <span class="price">12.50</span></li>
  <li class="product out"><a href="#p3">Pen</a> <span class="price">9.00</span></li>
</ul>
<p><a href="terms.pdf">The terms</a></p>`,
      B('المسافة تغير المعنى: `.product.sale` عنصر له الاسمان، و`.product .sale` عنصر `.sale` داخل `.product`.', 'A space changes the meaning: `.product.sale` is one element with both names, and `.product .sale` is a `.sale` inside a `.product`.'),
      { run: 'html' }),
    L(B('أي قاعدة تفوز؟', 'Which rule wins?'),
      B('عندما تصيب قاعدتان العنصر نفسه والخاصية نفسها:\n\n1. **الأقوى تفوز.** القوة ثلاثة أعداد: عدد `id`، ثم عدد `class` والخصائص و`:hover` وأمثالها، ثم عدد الوسوم. تُقارن من اليسار: `#total` هي (1,0,0)، و`.card .price` هي (0,2,0)، و`table td` هي (0,0,2).\n2. **إذا تساوتا، فالمكتوبة أخيراً.**\n3. `style="..."` على العنصر يفوز على القواعد كلها، و`!important` يفوز عليه. ولا تستعمله إلا لتغلب كوداً لا تملكه.\n\nوبعض الخصائص **تورث** من الأب: اللون والخط وحجمه. أما الحدود والفراغ والخلفية فلا. والموروث أضعف من أي قاعدة تصيب العنصر نفسه، ولو كانت بوسم.\n\n**تنسيقك لا يعمل؟** F12، ثم اختر العنصر، ثم Styles: ترى كل القواعد التي أصابته، والخاسرة مشطوبة. وإذا لم تظهر قاعدتك أبداً فالمحدد خاطئ، لا القوة.',
        'When two rules reach the same element and the same property:\n\n1. **The stronger one wins.** Strength is three numbers: how many `id`s, then how many classes, attributes, `:hover` and the like, then how many tags. They are compared from the left: `#total` is (1,0,0), `.card .price` is (0,2,0), and `table td` is (0,0,2).\n2. **If they are equal, the one written last.**\n3. A `style="..."` on the element wins over all rules, and `!important` wins over that. Use it only to beat code that is not yours.\n\nSome properties are **inherited** from the parent: colour, font and font size. Borders, space and background are not. What is inherited is weaker than any rule that reaches the element itself, even one by tag.\n\n**Your style does not work?** F12, pick the element, then Styles: you see all the rules that reached it, with the losers struck through. If your rule does not show at all, the selector is wrong, not the strength.'),
      `<style>
  div { color: gray; }
  p { color: steelblue; }
  .note { color: darkgreen; }
  #first { color: purple; }
  p { color: crimson; }
</style>
<div>
  The rule for div: gray. A paragraph with no rule of its own would inherit it.
  <p>Two rules with the same strength: the last one wins, crimson.</p>
  <p class="note">A class beats a tag, even one written later: dark green.</p>
  <p class="note" id="first">An id beats a class: purple.</p>
  <p class="note" id="second" style="color: black">A style on the element beats them all: black.</p>
</div>`,
      B('أن تكتب `!important` كلما لم يعمل شيء. بعد شهر يصير كل شيء مهماً، ولا يعمل شيء. اعرف القوة، واستعمل `class` واحداً لكل قاعدة.', 'Writing `!important` whenever something does not work. After a month everything is important and nothing works. Know the strength, and use one `class` for each rule.'),
      { run: 'html' }),
    L(B('الصندوق', 'The box'),
      B('كل عنصر صندوق من أربع طبقات، من الداخل إلى الخارج:\n\n1. المحتوى.\n2. `padding`: فراغ داخل الحد، ويأخذ لون الخلفية.\n3. `border`: الحد.\n4. `margin`: فراغ خارج الحد، بينه وبين جيرانه.\n\n`padding: 8px 16px` تعني 8 فوق وتحت، و16 على الجانبين. وأربع قيم تدور مع الساعة من الأعلى: أعلى، يمين، أسفل، يسار.\n\n**`width` تحسب المحتوى وحده.** فصندوق `width: 200px` مع `padding: 20px` و`border: 5px` عرضه الحقيقي 250. ولذلك يبدأ كل ملف CSS بهذا السطر، فيصير العرض شاملاً:\n\n```\n*, *::before, *::after { box-sizing: border-box; }\n```\n\n**الهوامش العمودية تندمج:** فقرتان لكل واحدة `margin: 20px`، والفراغ بينهما 20، لا 40.\n\nو`block` مثل `div` و`p` يأخذ العرض كله، ويبدأ سطراً. و`inline` مثل `span` و`a` يجري مع الكلام، ولا يقبل `width`. و`inline-block` يجري مع الكلام ويقبل العرض.',
        'Each element is a box of four layers, from the inside out:\n\n1. The content.\n2. `padding`: space inside the border, which takes the colour of the background.\n3. `border`: the line around it.\n4. `margin`: space outside the border, between it and its neighbours.\n\n`padding: 8px 16px` means 8 above and below, and 16 on the sides. Four values go with the clock from the top: top, right, bottom, left.\n\n**`width` counts only the content.** So a box of `width: 200px` with `padding: 20px` and `border: 5px` is really 250 wide. This is why each CSS file starts with this line, which makes the width include them all:\n\n```\n*, *::before, *::after { box-sizing: border-box; }\n```\n\n**Vertical margins join:** two paragraphs with `margin: 20px` each have 20 between them, not 40.\n\nA `block`, such as `div` and `p`, takes the whole width and starts a line. An `inline`, such as `span` and `a`, flows with the text and takes no `width`. An `inline-block` flows with the text and takes a width.'),
      `<style>
  .box { width: 200px; padding: 20px; border: 5px solid #3f8f63; background: #eef5f0; margin-bottom: 12px; }
  .all-in { box-sizing: border-box; }
  .tag { display: inline-block; padding: 2px 10px; border-radius: 999px; background: #26302b; color: #fff; }
</style>
<div class="box" id="a">width: 200px</div>
<div class="box all-in" id="b">the same with border-box</div>
<p>Status: <span class="tag">paid</span></p>
<p id="out"></p>
<script>
  const real = id => Math.round(document.getElementById(id).getBoundingClientRect().width);
  document.getElementById("out").textContent = "really " + real("a") + " and " + real("b") + " pixels wide";
</script>`,
      B('`width: 100%` مع `padding` ودون `border-box`: الصندوق أعرض من الشاشة، فيظهر شريط تمرير أفقي على الهاتف.', '`width: 100%` with `padding` and no `border-box`: the box is wider than the screen, and a phone shows a sideways scroll bar.'),
      { run: 'html' }),
    L(B('الوحدات والخط والألوان', 'Units, type and colours'),
      B('**الوحدات:**\n\n- `px`: للحدود والأشياء الصغيرة الثابتة.\n- `rem`: مضاعف حجم خط الصفحة، وهو 16 في الأصل. `1.5rem` = 24. استعمله للخط والفراغ، فيكبر كل شيء عندما يكبّر الزائر خطه.\n- `%`: من العنصر الأب. و`vw` و`vh`: جزء من مئة من عرض الشاشة وارتفاعها.\n- `ch`: عرض الصفر. `max-width: 65ch` سطر مريح للقراءة.\n\n**الخط:** `font-family: system-ui, sans-serif` خط الجهاز نفسه، سريع ويدعم العربية. و`line-height: 1.6` للعربية أريح من الأصل. و`font-variant-numeric: tabular-nums` تجعل الأرقام بعرض واحد فتصطف في الأعمدة.\n\n**الألوان:** `#26302b` أو `rgb(38 48 43)`. والتباين بين النص وخلفيته يجب ألا يقل عن 4.5 إلى 1. هذا رقم من معيار WCAG، ويعرضه F12 بجانب اللون.\n\n**المتغيرات:** تكتب ألوانك مرة واحدة في `:root`، وتستعملها بـ `var(--brand)`. تغير هوية التقرير من سطر واحد.',
        '**Units:**\n\n- `px`: for borders and small fixed things.\n- `rem`: a multiple of the font size of the page, which is 16 to begin with. `1.5rem` = 24. Use it for type and space, and everything grows when a visitor makes their font bigger.\n- `%`: of the parent. `vw` and `vh`: one hundredth of the width and of the height of the screen.\n- `ch`: the width of a zero. `max-width: 65ch` is a line that is comfortable to read.\n\n**Type:** `font-family: system-ui, sans-serif` is the font of the device itself, quick and with Arabic. A `line-height: 1.6` is easier on Arabic than the default. `font-variant-numeric: tabular-nums` gives digits one width, so they line up in columns.\n\n**Colours:** `#26302b` or `rgb(38 48 43)`. The contrast between text and its background should not be under 4.5 to 1. That number is from the WCAG standard, and F12 shows it next to the colour.\n\n**Variables:** you write your colours once in `:root` and use them with `var(--brand)`. You change the look of a report from one line.'),
      `<style>
  :root { --brand: #2f6f4e; --ink: #26302b; --soft: #eef5f0; --gap: 1rem; }
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; line-height: 1.6; color: var(--ink); margin: var(--gap); }
  .card { max-width: 20rem; padding: var(--gap); background: var(--soft); border-inline-start: 4px solid var(--brand); }
  .card h2 { margin: 0; font-size: 1rem; }
  .card .value { margin: 0; font-size: 2rem; font-weight: 700; color: var(--brand); font-variant-numeric: tabular-nums; }
  .muted { margin: 0; font-size: 0.875rem; color: #5b6660; }
</style>
<div class="card">
  <h2>Revenue</h2>
  <p class="value">24,591.00</p>
  <p class="muted">SAR, September</p>
</div>`,
      B('رمادي فاتح على أبيض لأنه «أنيق». مديرك يقرأ التقرير في الشمس على هاتفه. افحص التباين.', 'Pale grey on white because it is “elegant”. Your manager reads the report in the sun on a phone. Check the contrast.'),
      { run: 'html' }),
    L(B('جدول يُقرأ', 'A table that reads well'),
      B('جدول الأمس بخطوطه القديمة متعب. ثماني خصائص تكفي ليصير تقريراً:\n\n- `border-collapse: collapse` تدمج حدود الخلايا المتجاورة.\n- خط رفيع تحت كل صف يكفي، لا شبكة كاملة.\n- الأرقام على يمين الخلية (`text-align: right`) مع `tabular-nums`، فتصطف الآحاد تحت الآحاد وتقارنها العين. والنصوص في البداية.\n- لون خفيف للصفوف الزوجية بـ `:nth-child(even)`، أو عند مرور المؤشر.\n- `position: sticky; top: 0` لصف العناوين، فيبقى ظاهراً في الجداول الطويلة.\n- وللجدول العريض على الهاتف: ضعه في `<div class="scroll">` له `overflow-x: auto`، فيتحرك هو وحده، لا الصفحة.\n\nولا تجعل اللون وحده يحمل المعنى: «متأخر» بالأحمر لا يراها من لا يميز الألوان. اكتب الكلمة أيضاً.',
        'Yesterday’s table with its old lines is tiring. Eight properties are enough to make it a report:\n\n- `border-collapse: collapse` joins the borders of neighbouring cells.\n- A thin line under each row is enough, not a full grid.\n- Numbers on the right of the cell (`text-align: right`) with `tabular-nums`, so units stand under units and the eye compares them. Text at the start.\n- A light colour for the even rows with `:nth-child(even)`, or when the mouse passes.\n- `position: sticky; top: 0` for the row of headings, so that it stays in sight in long tables.\n- And for a wide table on a phone: put it in a `<div class="scroll">` with `overflow-x: auto`, so that it alone moves, not the page.\n\nDo not let colour alone carry the meaning: a red “late” is not seen by those who do not tell colours apart. Write the word too.'),
      `<style>
  body { font-family: system-ui, sans-serif; color: #26302b; margin: 1rem; }
  .scroll { overflow-x: auto; }
  table { border-collapse: collapse; width: 100%; }
  caption { text-align: start; font-weight: 700; padding-block: 0.5rem; }
  th, td { padding: 0.5rem 0.75rem; text-align: start; border-bottom: 1px solid #d5ddd8; }
  thead th { background: #26302b; color: #fff; position: sticky; top: 0; }
  tbody tr:nth-child(even) { background: #f4f7f5; }
  .num { text-align: right; font-variant-numeric: tabular-nums; }
  .late { color: #a3341f; font-weight: 600; }
  tfoot th, tfoot td { border-top: 2px solid #26302b; border-bottom: 0; font-weight: 700; }
</style>
<div class="scroll">
<table>
  <caption>Open invoices</caption>
  <thead><tr><th>Customer</th><th>Status</th><th class="num">Amount (SAR)</th></tr></thead>
  <tbody>
    <tr><td>Sara Ahmed</td><td>paid</td><td class="num">1,200.00</td></tr>
    <tr><td>Omar Adel</td><td class="late">late, 12 days</td><td class="num">450.50</td></tr>
    <tr><td>Mona Khalid</td><td>due 5 October</td><td class="num">3,100.00</td></tr>
  </tbody>
  <tfoot><tr><th>Total</th><td></td><td class="num">4,750.50</td></tr></tfoot>
</table>
</div>`,
      B('أرقام في وسط الخلية. `450.50` فوق `3,100.00` تبدو أكبر منها. ضعها على اليمين بعدد خانات واحد.', 'Numbers in the middle of the cell. `450.50` over `3,100.00` looks bigger than it. Put them on the right, with the same number of decimals.'),
      { run: 'html' })
  ],
  practice: [
    P('أنشئ `style.css` بجانب صفحة اليوم الأول، واربطه بـ `<link>`، وغيّر لون العناوين وخط الصفحة.', 'Make a `style.css` next to the page of day 1, tie it with a `<link>`, and change the colour of the headings and the font of the page.',
      'تتغير الصفحة عند التحديث. إذا لم تتغير، فانظر في F12 ثم Network: هل الملف 404؟', 'The page changes when you reload. If it does not, look in F12, Network: is the file a 404?'),
    P('افتح أي موقع تعرفه، واضغط F12، واختر عنصراً، وعطّل خصائصه واحدة واحدة من Styles.', 'Open any site you know, press F12, pick an element, and switch off its properties one by one in Styles.',
      'ترى أثر كل خاصية فوراً. والتغيير عندك وحدك، ويذهب مع التحديث.', 'You see the effect of each at once. The change is on your side only, and goes with a reload.'),
    P('في F12 ثم Console اكتب `document.querySelectorAll("a").length` على صفحة، ثم جرب محدداً آخر.', 'In F12, Console, write `document.querySelectorAll("a").length` on a page, and then try another selector.',
      'عدد العناصر التي يختارها المحدد. وهكذا تجرب محددات الأسبوع 16 قبل أن تكتب سطر بايثون.', 'The number of elements that the selector picks. This is how you try the selectors of week 16 before writing a line of Python.'),
    P('في مثال الصندوق، غيّر `padding` إلى 40، وتوقع العرضين قبل أن تنظر.', 'In the example of the box, change the `padding` to 40, and guess both widths before you look.',
      'الأول 290، والثاني 200.', 'The first is 290, the second 200.', 'really 290 and 200 pixels wide'),
    P('نسّق جدول الأمس بقواعد الدرس الخامس، وافتحه بعرض الهاتف من F12 (أيقونة الجهاز).', 'Style yesterday’s table with the rules of lesson 5, and open it at the width of a phone from F12 (the device icon).',
      'الجدول يتحرك داخل صندوقه، والصفحة لا تتحرك إلى الجانب.', 'The table moves inside its box, and the page does not move sideways.'),
    P('اختر لونين لتقريرك، وافحص تباينهما من نافذة اللون في F12.', 'Choose two colours for your report, and check their contrast in the colour window of F12.',
      'رقم التباين 4.5 أو أكثر، ومعه علامة صح.', 'A contrast ratio of 4.5 or more, with a tick.')
  ],
  drills: [
    { kind: 'css', html: SHOP, attr: 'href',
      task: B('اكتب محدداً يختار روابط المنتجات الثلاثة، ولا يختار الرابطين في الفقرة.', 'Write a selector that picks the links of the three products, and not the two links in the paragraph.'),
      starter: 'a', solution: '.product a',
      hints: [B('`a` وحدها تختار الخمسة.', '`a` alone picks all five.'), B('الرابط داخل عنصر له `class="product"`.', 'The link is inside an element with `class="product"`.')] },
    { kind: 'css', html: SHOP,
      task: B('اكتب محدداً يختار السعر الحالي للمنتجات المتوفرة فقط: لا السعر القديم، ولا سعر المنتج النافد (`out`).', 'Write a selector that picks the current price of the products in stock only: not the old price, and not the price of the product that is out of stock (`out`).'),
      starter: '.price', solution: '.product:not(.out) .price',
      hints: [B('`:not(...)` تلتصق بالمحدد دون مسافة.', '`:not(...)` sticks to the selector with no space.'), B('`.product:not(.out)` ثم مسافة ثم `.price`.', '`.product:not(.out)`, then a space, then `.price`.')] },
    { kind: 'css', html: SHOP, attr: 'href',
      task: B('اكتب محدداً يختار الروابط التي تنتهي بـ `.pdf`، في أي مكان من الصفحة.', 'Write a selector that picks the links that end in `.pdf`, anywhere in the page.'),
      starter: 'p a', solution: 'a[href$=".pdf"]',
      hints: [B('الأقواس المربعة تختار بالخاصية: `a[href]`.', 'Square brackets select by attribute: `a[href]`.'), B('`$=` تعني «ينتهي بـ»، و`^=` «يبدأ بـ».', '`$=` means “ends with”, and `^=` “starts with”.')] },
    { kind: 'css', html: REPORT,
      task: B('اكتب محدداً يختار اسم المدينة (الخلية الأولى) في الصفوف التي لها `class="low"` فقط.', 'Write a selector that picks the name of the city (the first cell) in the rows with `class="low"` only.'),
      starter: '#cities td', solution: 'tr.low td:first-child',
      hints: [B('`tr.low td` تختار الخلايا الست.', '`tr.low td` picks all six cells.'), B('`:first-child` الأول بين إخوته.', '`:first-child` is the first among its siblings.')] },
    D(B('اكتب `strength(selector)`: تعيد قوة محدد بسيط ثلاثة أعداد `(id، class، وسوم)`. الخاصية `[...]` وما يبدأ بنقطتين واحدة مثل `:hover` يُحسبان مع `class`. لا يوجد `:not` ولا `*` ولا `::` في الاختبار.', 'Write `strength(selector)`: it returns the strength of a simple selector as three numbers `(ids, classes, tags)`. An attribute `[...]`, and what starts with one colon such as `:hover`, count with the classes. There is no `:not`, `*` or `::` in the test.'),
      'def strength(selector):\n    return (0, 0, 1)\n',
      { test: 'for s, want in [("p", (0, 0, 1)), (".price", (0, 1, 0)), ("#total", (1, 0, 0)), ("table td", (0, 0, 2)), (".card .price", (0, 2, 0)), (".product.sale > a:hover", (0, 3, 1)), (\'#nav a[href$=".pdf"]\', (1, 1, 1)), ("tr:nth-child(even) td.num", (0, 2, 2)), ("h1", (0, 0, 1))]:\n    got = strength(s)\n    assert got == want, f"{s}: got {got}, not {want}"\nassert strength(".note") > strength("div p") and strength("#a") > strength(".b .c .d")' },
      [B('احذف `[...]` و`(...)` أولاً بـ `re.sub`، وعدّ الأقواس المربعة.', 'First remove the `[...]` and `(...)` with `re.sub`, and count the square brackets.'), B('الوسم اسم في أول النص أو بعد مسافة أو `>`: `(?:^|[ >+~])([a-z][a-z0-9]*)`.', 'A tag is a name at the start, or after a space or a `>`: `(?:^|[ >+~])([a-z][a-z0-9]*)`.')],
      'import re\n\ndef strength(selector):\n    attributes = len(re.findall(r"\\[", selector))\n    plain = re.sub(r"\\[[^\\]]*\\]|\\([^)]*\\)", "", selector)\n    ids = len(re.findall(r"#[\\w-]+", plain))\n    classes = len(re.findall(r"[.:][\\w-]+", plain)) + attributes\n    tags = len(re.findall(r"(?:^|[ >+~])[a-z][a-z0-9]*", plain))\n    return (ids, classes, tags)\n')
  ],
  code: [
    C(B('بداية جاهزة لأي `style.css`', 'A ready start for any `style.css`'), `/* 1. sizes that include padding and border */
*, *::before, *::after { box-sizing: border-box; }

/* 2. the look of the report, in one place */
:root {
  --brand: #2f6f4e;
  --ink: #26302b;
  --muted: #5b6660;
  --line: #d5ddd8;
  --soft: #f4f7f5;
}

/* 3. the page */
body {
  margin: 0 auto;
  padding: 1rem;
  max-width: 70rem;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  color: var(--ink);
  background: #fff;
}
h1, h2, h3 { line-height: 1.25; }
a { color: var(--brand); }
img { max-width: 100%; height: auto; }

/* 4. tables */
table { border-collapse: collapse; width: 100%; }
th, td { padding: 0.5rem 0.75rem; text-align: start; border-bottom: 1px solid var(--line); }
.num { text-align: right; font-variant-numeric: tabular-nums; }

/* 5. who uses the keyboard sees where they are */
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }`, { lang: 'css' }),
    C(B('هل يُقرأ النص؟ حساب التباين بين لونين', 'Can the text be read? The contrast between two colours'), `def luminance(colour):
    """How light a colour is, from 0 to 1, by the formula of WCAG."""
    parts = [int(colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in parts]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(one, two):
    light, dark = sorted((luminance(one), luminance(two)), reverse=True)
    return (light + 0.05) / (dark + 0.05)


for text, back in [("#26302b", "#ffffff"), ("#5b6660", "#ffffff"), ("#999999", "#ffffff"), ("#ffffff", "#2f6f4e")]:
    ratio = contrast(text, back)
    print(f"{text} on {back}  {ratio:5.2f}  {'good' if ratio >= 4.5 else 'too weak for normal text'}")`)
  ],
  words: [
    W('CSS', 'لغة تصف شكل الصفحة: الألوان والأحجام والترتيب', 'the language that describes how a page looks: colours, sizes, layout', '.price { color: green; }'),
    W('selector', 'الجزء الذي يحدد العناصر التي تصيبها القاعدة', 'the part that says which elements a rule reaches', '.product a is a selector.'),
    W('specificity', 'قوة المحدد عند تعارض قاعدتين', 'the strength of a selector when two rules disagree', 'An id has a higher specificity than a class.'),
    W('inherit', 'يأخذ قيمة من الأب', 'to take a value from the parent', 'The paragraph inherits its colour from the body.'),
    W('rem', 'وحدة تساوي حجم خط الصفحة', 'a unit equal to the font size of the page', 'font-size: 1.5rem;'),
    W('margin', 'الفراغ خارج الحد، بين العنصر وجيرانه', 'the space outside the border, between an element and its neighbours', 'The two margins joined into one.'),
    W('contrast', 'الفرق بين لون النص ولون خلفيته', 'the difference between the colour of a text and of its background', 'Grey on white has too little contrast.')
  ],
  read: [
    R('MDN: CSS selectors', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors', 'كل أنواع المحددات في صفحة واحدة، ارجع إليها في الأسبوع 16.', 'All kinds of selectors in one page; come back to it in week 16.'),
    R('MDN: The box model', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model', 'الطبقات الأربع بأمثلة تغيرها أمامك.', 'The four layers, with examples that you change in front of you.')
  ],
  challenge: B('خذ أي تقرير Excel من شهرك الثالث، واصنع له صفحة واحدة: عنوان، وبطاقات أرقام، وجدول، بألوان من `:root` فقط. ثم اصنع منها نسخة بهوية أخرى دون أن تغير غير أسطر `:root`. واحسب تباين كل لونين استعملتهما بدالة `contrast`.',
    'Take any Excel report of your third month and make one page for it: a title, number cards and a table, with colours from `:root` only. Then make a copy with another look, changing nothing but the lines of `:root`. Work out the contrast of each pair of colours you used with the function `contrast`.'),
  quiz: [
    Q(B('أي محدد يختار العنصر `<li class="product sale">` وحده، لا `<li class="product">`؟', 'Which selector picks the element `<li class="product sale">` and not `<li class="product">`?'), ['.product.sale', '.product .sale', '.product', '#sale'], B('الاسمان ملتصقان يعنيان عنصراً واحداً. والمسافة تعني «داخله».', 'The two names stuck together mean one element. A space means “inside it”.')),
    Q(B('`.note { color: green }` مكتوبة أولاً، ثم `p { color: red }`. ما لون `<p class="note">`؟', '`.note { color: green }` is written first, and then `p { color: red }`. What colour is `<p class="note">`?'), [B('أخضر', 'Green'), B('أحمر', 'Red'), B('أسود', 'Black'), B('خليط بينهما', 'A mix of both')], B('`class` أقوى من الوسم، والترتيب لا يهم إلا عند التساوي.', 'A class is stronger than a tag, and the order matters only when they are equal.')),
    Q(B('صندوق له `width: 300px` و`padding: 10px` و`border: 2px` دون `border-box`. كم عرضه الحقيقي؟', 'A box has `width: 300px`, `padding: 10px` and `border: 2px`, without `border-box`. How wide is it really?'), ['324', '300', '312', '310'], B('300 + 10×2 + 2×2 = 324. ومع `border-box` يبقى 300.', '300 + 10×2 + 2×2 = 324. With `border-box` it stays 300.'), 'print(300 + 10 * 2 + 2 * 2)'),
    Q(B('قاعدتك لا تظهر أبداً في Styles للعنصر. ما السبب الأرجح؟', 'Your rule does not show at all in Styles for the element. What is the likely reason?'), [B('المحدد لا يصيب العنصر', 'The selector misses the element'), B('قاعدة أخرى أقوى منها', 'Another rule is stronger'), B('اللون غير مدعوم على شاشتك', 'Your screen lacks the colour'), B('تحتاج إلى `!important`', 'It needs an `!important`')], B('القاعدة الخاسرة تظهر مشطوبة. أما الغائبة فلم تصب العنصر، أو لم يُحمّل ملفها.', 'A rule that loses shows struck through. One that is absent did not reach the element, or its file did not load.')),
    Q(B('أي وحدة لحجم الخط تحترم تكبير الزائر للخط في إعدادات متصفحه؟', 'Which unit for the font size respects a visitor who made the font bigger in the browser settings?'), ['rem', 'px', 'vh', 'cm'], B('`rem` مضاعف خط الصفحة. و`px` ثابتة مهما كان اختيار الزائر.', '`rem` is a multiple of the font of the page. `px` is fixed whatever the visitor chose.')),
    Q(B('أين تضع الأرقام في عمود المبالغ؟', 'Where do you put the numbers in a column of amounts?'), [B('على يمين الخلية', 'On the right of the cell'), B('في وسط الخلية', 'In the middle of it'), B('على يسار الخلية', 'On the left of it'), B('حيث يتسع المكان', 'Wherever there is room')], B('فتصطف الآحاد تحت الآحاد، ويظهر الأكبر من طوله. ومعها `tabular-nums`.', 'So units stand under units, and the bigger number shows by its length. With `tabular-nums`.')),
    T(B('اكتب محدداً يختار كل `<p>` أبوه المباشر له `class="card"`.', 'Write a selector that picks each `<p>` whose direct parent has `class="card"`.'), ['.card > p', '.card>p'], B('`>` تعني الابن المباشر. والمسافة وحدها تشمل الأبعد أيضاً.', '`>` means the direct child. A space alone takes in the deeper ones too.')),
    T(B('كم بكسلاً تساوي `1.5rem` إذا لم يغير أحد خط الصفحة؟', 'How many pixels is `1.5rem` if nobody changed the font of the page?'), ['24', '24px'], B('خط الصفحة في الأصل 16 بكسلاً، و16 × 1.5 = 24.', 'The font of the page is 16 pixels to begin with, and 16 × 1.5 = 24.'), null, 'print(int(16 * 1.5))'),
    O(B('رتّب طبقات الصندوق من الداخل إلى الخارج.', 'Put the layers of the box in order, from the inside out.'), [B('المحتوى', 'content'), 'padding', 'border', 'margin'], B('الخلفية تغطي حتى الحد، و`margin` شفاف دائماً.', 'The background reaches the border, and the `margin` is always transparent.'))
  ]
};
