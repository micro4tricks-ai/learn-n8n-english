// Python week 14, day 4 — layout: flexbox, grid, pages that fit any width, Arabic (rtl, logical properties, numbers inside Arabic text), and what breaks on a phone.
// Checked 2026-12-29 in Chromium: the number of grid columns at several widths, the shares of flex, the overflow cases and the rtl examples were measured; the CSS parses (css-tree).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ترتيب الصفحة: الهاتف والعربية', 'Layout: phones and Arabic'),
  goal: B('ترتب أجزاء الصفحة بـ flexbox و grid، فتظهر سليمة على كل شاشة، وتنقلب إلى العربية بكلمة واحدة دون أن تنكسر.',
    'Arrange the parts of a page with flexbox and grid so that it looks right on every screen, and turns to Arabic with one word without breaking.'),
  learn: [
    L(B('صف واحد: flexbox', 'One line: flexbox'),
      B('`display: flex` على **الأب** تضع أبناءه بجانب بعضهم. وكل ما يأتي بعدها عن توزيع المكان:\n\n| على الأب | يفعل |\n|---|---|\n| `gap: 1rem` | فراغ بين الأبناء، لا حولهم |\n| `justify-content: space-between` | يوزعهم على طول الصف |\n| `align-items: center` | يصفهم في الاتجاه الآخر |\n| `flex-wrap: wrap` | ما لا يتسع ينزل إلى سطر جديد |\n| `flex-direction: column` | عمود بدل صف |\n\nوعلى **الابن**:\n\n- `flex: 1` يأخذ ما بقي من المكان. وإذا أخذها ثلاثة تساووا.\n- `flex: 1 1 12rem` يبدأ من 12rem، ويكبر، ويصغر. ومع `wrap` ينزل السطر عندما لا يجد 12rem.\n- `margin-inline-start: auto` يدفع هذا الابن وحده إلى آخر الصف.\n\nاستعمله لشيء في اتجاه واحد: شريط تنقل، أو صف أزرار، أو أيقونة ونص.',
        '`display: flex` on the **parent** puts its children side by side. All that follows is about sharing out the room:\n\n| on the parent | does |\n|---|---|\n| `gap: 1rem` | space between the children, not around them |\n| `justify-content: space-between` | spreads them along the line |\n| `align-items: center` | lines them up the other way |\n| `flex-wrap: wrap` | what does not fit goes to a new line |\n| `flex-direction: column` | a column in place of a line |\n\nAnd on the **child**:\n\n- `flex: 1` takes the room that is left. If three have it, they are equal.\n- `flex: 1 1 12rem` starts from 12rem, grows and shrinks. With `wrap`, it goes to a new line when it cannot get its 12rem.\n- `margin-inline-start: auto` pushes this one child to the end of the line.\n\nUse it for something that runs one way: a navigation bar, a row of buttons, an icon with its text.'),
      `<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 1rem; color: #26302b; }
  .bar { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; align-items: center; padding: 0.75rem 1rem; background: #26302b; color: #fff; }
  .bar a { color: #cfe6d8; }
  .bar .user { margin-inline-start: auto; }
  .cards { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1rem; }
  .card { flex: 1 1 9rem; padding: 1rem; background: #eef5f0; }
  .card b { display: block; font-size: 1.5rem; }
</style>
<nav class="bar"><strong>Reports</strong> <a href="#s">Sales</a> <a href="#k">Stock</a> <span class="user">Sara</span></nav>
<div class="cards">
  <div class="card">Revenue <b>24,591</b></div>
  <div class="card">Orders <b>85</b></div>
  <div class="card">Average <b>289.31</b></div>
</div>`,
      B('وضع `display: flex` على العناصر نفسها بدل أبيها. لا يحدث شيء، لأنها ترتب أبناء العنصر، لا العنصر.', 'Putting `display: flex` on the items and not on their parent. Nothing happens, as it arranges the children of an element, not the element.'),
      { run: 'html' }),
    L(B('صفوف وأعمدة: grid', 'Rows and columns: grid'),
      B('`display: grid` للترتيب في اتجاهين. تصف الأعمدة مرة، ويملؤها الأبناء بالترتيب:\n\n- `grid-template-columns: 200px 1fr` عمود ثابت، وآخر يأخذ الباقي. و`fr` جزء من المكان الباقي.\n- `repeat(3, 1fr)` ثلاثة أعمدة متساوية.\n- `grid-column: span 2` ابن يأخذ عمودين.\n\n**سطر واحد يستحق الحفظ:**\n\n```\ngrid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));\n```\n\nمعناه: أكبر عدد من الأعمدة يتسع، بشرط ألا يقل العمود عن 12rem، والزيادة توزع بينها. أربعة أعمدة على الحاسوب، وواحد على الهاتف، دون أي شرط.\n\nوإذا سميت المناطق صار الكود رسمة للصفحة: `grid-template-areas`، وتراها في القالب آخر اليوم.\n\n**flex أم grid؟** إذا كان المحتوى يقرر عرضه فـ flex. وإذا كنت أنت تريد أعمدة تصطف تحت بعضها فـ grid.',
        '`display: grid` arranges in two directions. You describe the columns once, and the children fill them in order:\n\n- `grid-template-columns: 200px 1fr` is a fixed column, and one that takes the rest. An `fr` is a share of the room left.\n- `repeat(3, 1fr)` is three equal columns.\n- `grid-column: span 2` is a child that takes two columns.\n\n**One line that is worth knowing by heart:**\n\n```\ngrid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));\n```\n\nIt means: as many columns as fit, none under 12rem, with what is left shared among them. Four columns on a computer and one on a phone, with no condition at all.\n\nIf you name the areas, the code becomes a drawing of the page: `grid-template-areas`, which you see in the template at the end of the day.\n\n**flex or grid?** If the content decides its width, flex. If you want columns that stand under one another, grid.'),
      `<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 1rem; color: #26302b; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr)); gap: 0.75rem; }
  .grid article { padding: 0.75rem; border: 1px solid #d5ddd8; }
  .grid .wide { grid-column: 1 / -1; background: #eef5f0; }
  h2, p { margin: 0; } h2 { font-size: 1rem; }
</style>
<div class="grid">
  <article class="wide"><h2>All branches</h2><p>24,591.00 SAR</p></article>
  <article><h2>Riyadh</h2><p>12,850.50</p></article>
  <article><h2>Jeddah</h2><p>7,730.00</p></article>
  <article><h2>Abha</h2><p>4,010.50</p></article>
  <article><h2>Hail</h2><p>0.00</p></article>
</div>
<p id="n"></p>
<script>
  const count = () => {
    const columns = getComputedStyle(document.querySelector(".grid")).gridTemplateColumns.split(" ").length;
    document.getElementById("n").textContent = columns + " column(s) at a width of " + innerWidth;
  };
  count(); addEventListener("resize", count);
</script>`,
      B('`span 2` على شاشة فيها عمود واحد: grid يصنع عموداً ثانياً ضيقاً من عنده، فتتزاحم البطاقات. استعمل `1 / -1`، أي من أول الأعمدة إلى آخرها مهما كان عددها.', '`span 2` on a screen that has one column: grid makes a narrow second one of its own, and the cards are squeezed. Use `1 / -1`, from the first column to the last, however many there are.'),
      { run: 'html' }),
    L(B('كل الشاشات', 'All screens'),
      B('**ابدأ بالهاتف.** اكتب التنسيق لعمود واحد، ثم أضف للشاشة الأوسع:\n\n```\n.page { display: grid; gap: 1rem; }\n@media (min-width: 48rem) {\n  .page { grid-template-columns: 14rem 1fr; }\n}\n```\n\nوشروط أخرى مفيدة: `print` للطباعة (غداً)، و`(prefers-color-scheme: dark)` لمن اختار الوضع الداكن.\n\n**أربعة أشياء تكسر الهاتف:**\n\n1. عرض ثابت: `width: 900px`. اكتب `max-width: 900px`.\n2. صورة أعرض من الشاشة: `img { max-width: 100%; height: auto; }`.\n3. جدول عريض: صندوق حوله له `overflow-x: auto`.\n4. كلمة طويلة بلا مسافات، كرابط أو بريد: `overflow-wrap: anywhere`.\n\nوإذا بقي تمرير أفقي داخل grid أو flex فالسبب غالباً أن الابن يرفض أن يصغر عن محتواه. ضع عليه `min-width: 0`.\n\nوالزر على الهاتف يُضغط بالإصبع: ارتفاعه 44 بكسلاً تقريباً يريح الجميع.',
        '**Start with the phone.** Write the styles for one column, and then add for the wider screen:\n\n```\n.page { display: grid; gap: 1rem; }\n@media (min-width: 48rem) {\n  .page { grid-template-columns: 14rem 1fr; }\n}\n```\n\nOther useful conditions: `print` for printing (tomorrow), and `(prefers-color-scheme: dark)` for those who chose the dark mode.\n\n**Four things break a phone:**\n\n1. A fixed width: `width: 900px`. Write `max-width: 900px`.\n2. An image wider than the screen: `img { max-width: 100%; height: auto; }`.\n3. A wide table: a box around it with `overflow-x: auto`.\n4. A long word with no spaces, such as a URL or an email: `overflow-wrap: anywhere`.\n\nIf there is still a sideways scroll inside a grid or a flex, it is mostly a child that refuses to be narrower than its content. Give it `min-width: 0`.\n\nA button on a phone is pressed with a finger: a height of about 44 pixels is comfortable for all.'),
      `<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 1rem; color: #26302b; }
  .page { display: grid; gap: 1rem; }
  .page > * { min-width: 0; }
  aside { background: #eef5f0; padding: 1rem; }
  .scroll { overflow-x: auto; }
  td, th { padding: 0.4rem 0.8rem; white-space: nowrap; border-bottom: 1px solid #d5ddd8; text-align: start; }
  .url { overflow-wrap: anywhere; }
  .screen::after { content: "narrow screen: one column"; }
  @media (min-width: 30rem) {
    .page { grid-template-columns: 9rem 1fr; }
    .screen::after { content: "wide screen: two columns"; }
  }
</style>
<p class="screen"></p>
<div class="page">
  <aside>Filters</aside>
  <main>
    <div class="scroll"><table>
      <tr><th>Order</th><th>Customer</th><th>City</th><th>Product</th><th>Quantity</th><th>Status</th></tr>
      <tr><td>1001</td><td>Sara Ahmed</td><td>Riyadh</td><td>Backpack, grey</td><td>2</td><td>delivered</td></tr>
    </table></div>
    <p class="url">https://example.com/reports/2026/september/branches/riyadh/details?view=full</p>
  </main>
</div>`,
      B('تجربة الهاتف بتصغير نافذة الحاسوب فقط. افتح التقرير على هاتف حقيقي قبل أن ترسله، فاللمس والخط يختلفان.', 'Trying the phone only by making the window of the computer smaller. Open the report on a real phone before you send it; touch and type are not the same there.'),
      { run: 'html' }),
    L(B('الصفحة العربية', 'The Arabic page'),
      B('`<html lang="ar" dir="rtl">` تقلب كل شيء: بداية السطر، والجداول، وflex، وgrid. ولا تحتاج إلى أي `float` أو ملف آخر، **بشرط ألا تكتب left و right:**\n\n| بدل | اكتب |\n|---|---|\n| `margin-left` | `margin-inline-start` |\n| `padding-right` | `padding-inline-end` |\n| `border-left` | `border-inline-start` |\n| `text-align: left` | `text-align: start` |\n| `left: 0` | `inset-inline-start: 0` |\n\nهذه الخصائص المنطقية تتبع اتجاه اللغة، فتعمل الصفحة نفسها بالعربية والإنجليزية.\n\n**واستثناء واحد: عمود الأرقام.** العدد يُكتب من اليسار في اللغتين، فلا تصطف خاناته إلا على اليمين: `.num { direction: ltr; text-align: right; }`. ومع `end` تصير في العربية على اليسار، وتقع آحاد `95.00` تحت عشرات `285.00`.\n\n**الأرقام والإنجليزية داخل العربية:** المتصفح يرتبها وحده غالباً، ويخطئ في حالات تعرفها بالتجربة:\n\n- رقم هاتف بين أجزائه مسافات: تنقلب الأجزاء، فيظهر `0000 000 50 966+`. ضعه في `<bdi dir="ltr">`.\n- عدد سالب أو نسبة: `-12.5%` تظهر والعلامة على اليمين. والعلاج نفسه.\n- اسم لا تعرف لغته من بياناتك: ضعه في `<bdi>`، فلا يعبث بترتيب ما حوله.\n- كود أو مسار ملف: `dir="ltr"` على عنصره.\n\n**ولا تضع `letter-spacing` على العربية:** الحروف متصلة، فتتباعد حروف ولا تتباعد أخرى في الكلمة نفسها.',
        '`<html lang="ar" dir="rtl">` turns everything around: the start of a line, tables, flex and grid. You need no `float` and no other file, **as long as you do not write left and right:**\n\n| in place of | write |\n|---|---|\n| `margin-left` | `margin-inline-start` |\n| `padding-right` | `padding-inline-end` |\n| `border-left` | `border-inline-start` |\n| `text-align: left` | `text-align: start` |\n| `left: 0` | `inset-inline-start: 0` |\n\nThese logical properties follow the direction of the language, so one page works in Arabic and in English.\n\n**With one exception: a column of numbers.** A number is written from the left in both languages, so its digits line up only on the right: `.num { direction: ltr; text-align: right; }`. With `end` they go to the left in Arabic, and the units of `95.00` fall under the tens of `285.00`.\n\n**Numbers and English inside Arabic:** the browser puts them in order by itself most of the time, and goes wrong in cases that you learn to know:\n\n- A phone number with spaces between its parts: the parts turn around, and it shows as `0000 000 50 966+`. Put it in a `<bdi dir="ltr">`.\n- A negative number or a percentage: `-12.5%` shows with its sign on the right. The cure is the same.\n- A name from your data whose language you do not know: put it in a `<bdi>`, and it does not upset the order of what is around it.\n- Code or the path of a file: `dir="ltr"` on its element.\n\n**And no `letter-spacing` on Arabic:** its letters are joined, so some letters of a word move apart and others do not.'),
      `<style>
  body { font-family: system-ui, sans-serif; margin: 1rem; line-height: 1.8; color: #26302b; }
  section { border-inline-start: 4px solid #3f8f63; padding-inline-start: 1rem; margin-block: 1rem; }
  .row { display: flex; gap: 1rem; } .row b { margin-inline-start: auto; }
</style>
<section lang="en" dir="ltr">
  <div class="row"><span>Riyadh branch</span><b>12,850.50</b></div>
  <div>Phone: +966 50 000 0000</div>
</section>
<section lang="ar" dir="rtl">
  <div class="row"><span>فرع الرياض</span><b>12,850.50</b></div>
  <div>الهاتف: +966 50 000 0000</div>
  <div>الهاتف: <bdi dir="ltr">+966 50 000 0000</bdi></div>
</section>`,
      B('`text-align: right` لتجعل الصفحة «عربية». النقاط تبقى يساراً، والجدول يبدأ من اليسار، وعلامات الترقيم في غير مكانها. الاتجاه `dir="rtl"` وليس المحاذاة.', '`text-align: right` to make the page “Arabic”. The bullets stay on the left, the table starts from the left, and punctuation is out of place. It is the direction, `dir="rtl"`, and not the alignment.'),
      { run: 'html' }),
    L(B('رسم بياني من CSS وحده', 'A chart made of CSS alone'),
      B('لا تحتاج إلى مكتبة رسم من أجل أعمدة بسيطة. الشريط `<div>` عرضه نسبة من الأكبر:\n\n1. الأب grid بثلاثة أعمدة: الاسم، والشريط، والقيمة.\n2. بايثون تحسب النسبة وتضعها في متغير على العنصر: `style="--v: 62.5%"`.\n3. CSS تقرؤها: `inline-size: var(--v)`.\n\nهكذا يبقى الشكل كله في CSS، ولا يخرج من بايثون إلا الرقم. و`inline-size` هي `width` بالطريقة المنطقية، فتبدأ الأشرطة من اليمين في الصفحة العربية وحدها.\n\n**النسبة من الأكبر، لا من المجموع،** ليأخذ الأول الطول كله. واكتب القيمة نصاً بجانب الشريط: من لا يرى الشريط يقرأ الرقم.\n\nهذا النوع يظهر في البريد والطباعة، ودون JavaScript. والرسوم التفاعلية في الأسبوع القادم.',
        'You need no chart library for simple bars. A bar is a `<div>` whose width is a share of the biggest:\n\n1. The parent is a grid of three columns: the name, the bar and the value.\n2. Python works out the share and puts it in a variable on the element: `style="--v: 62.5%"`.\n3. CSS reads it: `inline-size: var(--v)`.\n\nThis way the whole look stays in CSS, and nothing but the number comes from Python. `inline-size` is `width` in the logical way, so in an Arabic page the bars start from the right by themselves.\n\n**The share is of the biggest, not of the total,** so that the first one has the full length. And write the value as text next to the bar: those who do not see the bar read the number.\n\nThis kind shows in print, and with no JavaScript. Interactive charts come next week.'),
      `import html

sales = {"Riyadh": 12850.5, "Jeddah": 7730.0, "Abha & Khamis": 4010.5, "Hail": 0.0}

CSS = """
.bars { display: grid; grid-template-columns: max-content 1fr max-content; gap: 0.4rem 0.8rem; align-items: center; }
.bar { block-size: 1.1rem; inline-size: var(--v); min-inline-size: 2px; background: #2f6f4e; border-radius: 3px; }
.num { direction: ltr; text-align: right; font-variant-numeric: tabular-nums; }
"""


def bars(data):
    top = max(data.values(), default=0) or 1            # all zeros: no division by zero
    lines = []
    for name, value in sorted(data.items(), key=lambda pair: -pair[1]):
        lines.append(f'  <span>{html.escape(name)}</span>'
                     f'<div class="bar" style="--v: {value / top:.1%}"></div>'
                     f'<span class="num">{value:,.2f}</span>')
    return '<div class="bars">\\n' + "\\n".join(lines) + "\\n</div>"


print(bars(sales))
page = f"<!doctype html><html lang='en'><meta charset='utf-8'><title>Sales</title><style>{CSS}</style>{bars(sales)}</html>"
print(len(page), "characters: save them as bars.html and open it")`,
      B('القسمة على الأكبر عندما تكون كل القيم أصفاراً. التقرير يعمل كل يوم، ويقع في أول يوم بلا مبيعات.', 'Dividing by the biggest when all the values are zero. The report works every day, and fails on the first day with no sales.'),
      { run: 1 })
  ],
  practice: [
    P('في مثال flex، احذف `flex-wrap` من `.cards`، وصغّر النافذة.', 'In the flex example, delete the `flex-wrap` of `.cards`, and make the window narrower.',
      'البطاقات تضيق حتى تتزاحم بدل أن تنزل إلى سطر جديد.', 'The cards get narrow and crowded, and do not go to a new line.'),
    P('غيّر `margin-inline-start: auto` من `.user` إلى رابط Stock.', 'Move the `margin-inline-start: auto` from `.user` to the link Stock.',
      'الرابط وما بعده يذهبان إلى آخر الشريط.', 'The link and what follows it go to the end of the bar.'),
    P('افتح مثال grid بعرض 320 ثم 600 ثم 1200 من F12.', 'Open the grid example at a width of 320, then 600, then 1200 from F12.',
      'عمود واحد عند 320، ثم 3، ثم 7. والبطاقة العريضة تأخذ كل الأعمدة دائماً.', 'One column at 320, then 3, then 7. The wide card always takes all the columns.'),
    P('افتح أي صفحة صنعتها هذا الأسبوع بعرض 360، وابحث عن تمرير أفقي.', 'Open any page you made this week at a width of 360, and look for a sideways scroll.',
      'لا تمرير. وإن وُجد، فاكتب في Console: `[...document.querySelectorAll("*")].filter(e => e.getBoundingClientRect().right > innerWidth)`، وترى العنصر الذي يخرج.', 'No scroll. If there is one, write in the Console: `[...document.querySelectorAll("*")].filter(e => e.getBoundingClientRect().right > innerWidth)`, and you see the element that runs out.'),
    P('أضف `dir="rtl"` إلى `<html>` في تقرير أمس دون أي تغيير آخر.', 'Add `dir="rtl"` to the `<html>` of yesterday’s report, with no other change.',
      'الجدول يبدأ من اليمين، والأرقام ما زالت على يمين خلاياها فتصطف خاناتها. وما بقي في مكانه من غير الأرقام فيه `left` أو `right`: غيّره.', 'The table starts from the right, with the numbers still on the right of their cells, so their digits line up. What else stayed in place has a `left` or a `right`: change it.'),
    P('احفظ صفحة الأشرطة `bars.html` وافتحها، ثم اجعل كل القيم أصفاراً.', 'Save the page of bars as `bars.html` and open it, then make all the values zero.',
      'أربعة أشرطة بعرض بكسلين، دون `ZeroDivisionError`.', 'Four bars two pixels wide, with no `ZeroDivisionError`.')
  ],
  drills: [
    D(B('اكتب `columns(width, minimum, gap)`: كم عموداً يصنع `repeat(auto-fill, minmax(minimum, 1fr))` في مساحة عرضها `width`؟ الأعمدة `n` تحتاج إلى `n × minimum` وبينها `n − 1` من `gap`. والأقل عمود واحد دائماً. أعد `(العدد، عرض العمود)` بخانة عشرية واحدة.', 'Write `columns(width, minimum, gap)`: how many columns does `repeat(auto-fill, minmax(minimum, 1fr))` make in a room of `width`? `n` columns need `n × minimum` with `n − 1` gaps between them. There is always at least one. Return `(how many, the width of a column)` with one decimal.'),
      'def columns(width, minimum, gap):\n    return width // minimum, minimum\n',
      { test: 'for a, want in [((1200, 200, 20), (5, 224.0)), ((1200, 192, 16), (5, 227.2)), ((360, 192, 16), (1, 360.0)), ((400, 192, 16), (2, 192.0)), ((100, 192, 16), (1, 192.0)), ((619, 200, 10), (2, 304.5)), ((620, 200, 0), (3, 206.7))]:\n    got = columns(*a)\n    assert got == want, f"{a}: got {got}, not {want}"' },
      [B('`n·m + (n−1)·g ≤ w` تصير `n ≤ (w + g) / (m + g)`.', '`n·m + (n−1)·g ≤ w` becomes `n ≤ (w + g) / (m + g)`.'), B('العمود الواحد لا يصغر عن `minimum`: `max(minimum, ...)`.', 'A single column does not go under `minimum`: `max(minimum, ...)`.')],
      'def columns(width, minimum, gap):\n    n = max(1, int((width + gap) // (minimum + gap)))\n    return n, round(max(minimum, (width - (n - 1) * gap) / n), 1)\n'),
    D(B('اكتب `logical(css)`: تستبدل في نص CSS الخصائص `margin-left` و`margin-right` و`padding-left` و`padding-right` و`border-left` و`border-right` بالمنطقية (`-inline-start` لليسار و`-inline-end` لليمين)، و`text-align: left` و`right` بـ `start` و`end`. ولا تلمس غيرها، مثل `border-left-color`.', 'Write `logical(css)`: in a CSS text it replaces the properties `margin-left`, `margin-right`, `padding-left`, `padding-right`, `border-left` and `border-right` with the logical ones (`-inline-start` for left, `-inline-end` for right), and `text-align: left` and `right` with `start` and `end`. It touches nothing else, such as `border-left-color`.'),
      'def logical(css):\n    return css.replace("left", "start")\n',
      { test: 'assert logical("a { margin-left: 4px; padding-right: 2px }") == "a { margin-inline-start: 4px; padding-inline-end: 2px }"\nassert logical("h2 { text-align: right; border-left: 1px solid }") == "h2 { text-align: end; border-inline-start: 1px solid }"\nassert logical("p { text-align:left }") == "p { text-align:start }", logical("p { text-align:left }")\nsame = ".left { border-left-color: red; left: 0; float: left }"\nassert logical(same) == same, logical(same)\nassert logical("i{margin-right:0;margin-top:1px}") == "i{margin-inline-end:0;margin-top:1px}"' },
      [B('`re.sub` مع دالة تعيد النص الجديد.', '`re.sub` with a function that returns the new text.'), B('`(margin|padding|border)-(left|right)(?=\\s*:)` لا تصيب `border-left-color`.', '`(margin|padding|border)-(left|right)(?=\\s*:)` does not match `border-left-color`.')],
      'import re\n\nSIDE = {"left": "start", "right": "end"}\n\ndef logical(css):\n    css = re.sub(r"\\b(margin|padding|border)-(left|right)(?=\\s*:)", lambda m: f"{m[1]}-inline-{SIDE[m[2]]}", css)\n    return re.sub(r"(text-align\\s*:\\s*)(left|right)\\b", lambda m: m[1] + SIDE[m[2]], css)\n'),
    D(B('اكتب `share(width, gap, items)`: أبناء flex في صف واحد. كل عنصر `(basis, grow)`: عرضه الأول، ونصيبه من الزيادة. أعد عرض كل واحد بخانة عشرية بعد توزيع المكان الباقي بحسب `grow`. وإذا كان مجموع `grow` صفراً، أو لا يوجد باق، فالعرض هو `basis`.', 'Write `share(width, gap, items)`: the children of a flex on one line. Each item is `(basis, grow)`: its first width, and its part of what is left. Return the width of each with one decimal, after sharing out the room that is left by `grow`. If the `grow` values add up to zero, or no room is left, the width is the `basis`.'),
      'def share(width, gap, items):\n    return [basis for basis, grow in items]\n',
      { test: 'assert share(1000, 20, [(100, 1), (100, 1), (100, 1)]) == [320.0, 320.0, 320.0], str(share(1000, 20, [(100, 1), (100, 1), (100, 1)]))\nassert share(600, 0, [(0, 1), (0, 2)]) == [200.0, 400.0]\nassert share(600, 10, [(200, 0), (100, 1)]) == [200.0, 390.0]\nassert share(600, 10, [(100, 0), (100, 0)]) == [100, 100]\nassert share(200, 10, [(150, 1), (150, 1)]) == [150, 150]\nassert share(500, 10, []) == []' },
      [B('الباقي = العرض − مجموع `basis` − الفراغات بينها.', 'What is left = the width − the sum of the `basis` − the gaps between.'), B('نصيب العنصر = الباقي × `grow` ÷ مجموع `grow`.', 'The part of an item = what is left × `grow` ÷ the sum of the `grow`s.')],
      'def share(width, gap, items):\n    left = width - sum(b for b, g in items) - gap * max(0, len(items) - 1)\n    grow = sum(g for b, g in items)\n    if left <= 0 or not grow:\n        return [b for b, g in items]\n    return [round(b + left * g / grow, 1) for b, g in items]\n'),
    D(B('اكتب `bar_rows(data)`: `data` قاموس اسم وقيمة. أعد قائمة `(الاسم، النسبة، القيمة)` من الأكبر إلى الأصغر، والنسبة نص مثل `"62.5%"` من أكبر قيمة، والقيمة نص مثل `"1,250.00"`. والسالب نسبته `"0.0%"`. ومع قيم كلها أصفار فكل النسب `"0.0%"`.', 'Write `bar_rows(data)`: `data` is a dictionary of names and values. Return a list of `(name, share, value)` from the biggest to the smallest; the share is a text such as `"62.5%"` of the biggest value, and the value a text such as `"1,250.00"`. A negative one has the share `"0.0%"`. If all the values are zero, all the shares are `"0.0%"`.'),
      'def bar_rows(data):\n    top = max(data.values())\n    return [(name, value / top, value) for name, value in data.items()]\n',
      { test: 'assert bar_rows({"a": 1250, "b": 2000, "c": -5}) == [("b", "100.0%", "2,000.00"), ("a", "62.5%", "1,250.00"), ("c", "0.0%", "-5.00")], str(bar_rows({"a": 1250, "b": 2000, "c": -5}))\nassert bar_rows({"a": 0, "b": 0}) == [("a", "0.0%", "0.00"), ("b", "0.0%", "0.00")]\nassert bar_rows({}) == []' },
      [B('`max(data.values(), default=0) or 1`', '`max(data.values(), default=0) or 1`'), B('`f"{max(value, 0) / top:.1%}"`', '`f"{max(value, 0) / top:.1%}"`')],
      'def bar_rows(data):\n    top = max(data.values(), default=0)\n    top = top if top > 0 else 1\n    ordered = sorted(data.items(), key=lambda pair: -pair[1])\n    return [(name, f"{max(value, 0) / top:.1%}", f"{value:,.2f}") for name, value in ordered]\n'),
    D(B('اكتب `phone_problems(css)`: تبحث في نص CSS وتعيد قائمة مرتبة أبجدياً دون تكرار، مما يلي: `"fixed width"` إذا وجدت `width` أو `min-width` بقيمة 400px أو أكثر (وليس `max-width`، ولا داخل شرط `@media`)، و`"no border-box"` إذا لم يوجد `box-sizing: border-box`، و`"left or right"` إذا وجدت خاصية تنتهي بـ `-left` أو `-right`.', 'Write `phone_problems(css)`: it looks in a CSS text and returns a sorted list, with no repeats, of: `"fixed width"` if there is a `width` or `min-width` of 400px or more (not a `max-width`, and not inside the condition of an `@media`); `"no border-box"` if there is no `box-sizing: border-box`; and `"left or right"` if a property ends in `-left` or `-right`.'),
      'def phone_problems(css):\n    return []\n',
      { test: 'ok = "* { box-sizing: border-box } .a { max-width: 900px; width: 100%; margin-inline-start: 1rem }"\nassert phone_problems(ok) == [], str(phone_problems(ok))\nassert phone_problems(".a{width:900px;margin-left:2px}") == ["fixed width", "left or right", "no border-box"]\nassert phone_problems("*{box-sizing:border-box} .a{min-width: 640px}") == ["fixed width"]\nassert phone_problems("*{box-sizing:border-box} @media (min-width: 800px) { .a { width: 50% } }") == []\nassert phone_problems("*{box-sizing:border-box} .a{width: 390px}") == []' },
      [B('احذف شروط `@media` أولاً: `re.sub(r"@media[^{]*", "", css)`.', 'First remove the conditions of `@media`: `re.sub(r"@media[^{]*", "", css)`.'), B('`(?<![\\w-])(?:min-)?width\\s*:\\s*(\\d+)px` لا تصيب `max-width`.', '`(?<![\\w-])(?:min-)?width\\s*:\\s*(\\d+)px` does not match `max-width`.')],
      'import re\n\ndef phone_problems(css):\n    css = re.sub(r"@media[^{]*", "", css)\n    problems = []\n    if any(int(n) >= 400 for n in re.findall(r"(?<![\\w-])(?:min-)?width\\s*:\\s*(\\d+)px", css)):\n        problems.append("fixed width")\n    if re.search(r"-(left|right)\\s*:", css):\n        problems.append("left or right")\n    if not re.search(r"box-sizing\\s*:\\s*border-box", css):\n        problems.append("no border-box")\n    return problems\n')
  ],
  code: [
    C(B('هيكل صفحة كاملة بمناطق مسماة: الهاتف ثم الحاسوب', 'The layout of a whole page with named areas: phone first, then computer'), `.page {
  display: grid;
  gap: 1rem;
  min-height: 100vh;
  grid-template-rows: auto auto 1fr auto;
  grid-template-areas:
    "head"
    "side"
    "main"
    "foot";
}
.page > * { min-width: 0; }
.page > header { grid-area: head; }
.page > aside  { grid-area: side; }
.page > main   { grid-area: main; }
.page > footer { grid-area: foot; }

@media (min-width: 48rem) {
  .page {
    grid-template-columns: 15rem 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "head head"
      "side main"
      "foot foot";
  }
}`, { lang: 'css' }),
    C(B('بطاقات أرقام من قاموس', 'Number cards from a dictionary'), `import html

CARDS_CSS = """
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr)); gap: 1rem; }
.card { padding: 1rem; background: #eef5f0; border-inline-start: 4px solid #2f6f4e; }
.card dt { font-size: 0.9rem; color: #5b6660; }
.card dd { margin: 0; font-size: 1.75rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.card small { display: block; font-size: 0.8rem; font-weight: 400; color: #5b6660; }
"""


def cards(items):
    """items: (title, value, note). A <dl> says that these are names with their values."""
    out = ['<dl class="cards">']
    for title, value, note in items:
        shown = f"{value:,.2f}" if isinstance(value, float) else f"{value:,}" if isinstance(value, int) else str(value)
        small = f"<small>{html.escape(note)}</small>" if note else ""
        out.append(f'  <div class="card"><dt>{html.escape(title)}</dt><dd>{html.escape(shown)}{small}</dd></div>')
    return "\\n".join(out + ["</dl>"])


print(cards([("Revenue", 24591.0, "SAR, September"), ("Orders", 1085, ""), ("Best city", "Riyadh", "52% of all")]))`)
  ],
  words: [
    W('layout', 'ترتيب أجزاء الصفحة في المكان', 'how the parts of a page are arranged in the space', 'The layout has two columns.'),
    W('flexbox', 'طريقة في CSS لترتيب العناصر في اتجاه واحد', 'a way in CSS to arrange items in one direction', 'The bar is a flexbox.'),
    W('grid', 'ترتيب في صفوف وأعمدة', 'an arrangement in rows and columns', 'display: grid;'),
    W('responsive', 'يناسب كل أحجام الشاشات', 'fitting every size of screen', 'The report is responsive.'),
    W('media query', 'شرط في CSS عن الشاشة أو الطباعة', 'a condition in CSS about the screen or about printing', '@media (min-width: 48rem)'),
    W('overflow', 'خروج المحتوى عن صندوقه', 'content that runs out of its box', 'The table overflows on a phone.'),
    W('right-to-left', 'من اليمين إلى اليسار، كالعربية', 'written from the right, like Arabic', '<html lang="ar" dir="rtl">')
  ],
  read: [
    R('MDN: Flexbox', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox', 'كل خاصية بمثال تغيره.', 'Each property with an example that you change.'),
    R('MDN: CSS grid layout', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids', 'حتى قسم المناطق المسماة.', 'Up to the part on named areas.')
  ],
  challenge: B('اصنع لوحة فروع من صفحة واحدة: شريط علوي، وقائمة جانبية تصير سطراً على الهاتف، وبطاقات، وأشرطة، وجدول عريض. جربها بعرض 320 و768 و1440، وبالعربية والإنجليزية، ولا يظهر تمرير أفقي في أي حالة من الست.',
    'Make a dashboard of branches in one page: a top bar, a side list that becomes a line on a phone, cards, bars and a wide table. Try it at widths of 320, 768 and 1440, in Arabic and in English, with no sideways scroll in any of the six cases.'),
  quiz: [
    Q(B('أين تكتب `display: flex` لتضع ثلاث بطاقات بجانب بعضها؟', 'Where do you write `display: flex` to put three cards side by side?'), [B('على العنصر الذي يحويها', 'On the element that holds them'), B('على كل بطاقة من الثلاث', 'On each of the three cards'), B('على البطاقة الأولى فقط', 'On the first card only'), B('على `<html>` لكل الصفحة', 'On `<html>` for the whole page')], B('flex ترتب أبناء العنصر. وعلى البطاقة ترتب ما داخل البطاقة.', 'flex arranges the children of an element. On a card it arranges what is inside the card.')),
    Q(B('بطاقات متساوية تصطف في أعمدة، وعددها يتغير مع الشاشة دون شروط. ماذا تكتب؟', 'Equal cards that line up in columns, with a number that follows the screen and no conditions. What do you write?'), ['repeat(auto-fill, minmax(12rem, 1fr))', 'repeat(auto-fill, minmax(100%, 12rem))', 'repeat(12rem, auto-fill 1fr)', 'repeat(minmax(12rem, 1fr), auto-fill)'], B('أكبر عدد يتسع، ولا يقل العمود عن 12rem، والباقي يوزع.', 'As many as fit, none under 12rem, with what is left shared out.')),
    Q(B('تقريرك يخرج عن شاشة الهاتف. ما أول ما تبحث عنه؟', 'Your report runs off the screen of a phone. What do you look for first?'), [B('عرض ثابت أو جدول عريض', 'A fixed width or a wide table'), B('لون خلفية غير مدعوم هناك', 'An unsupported background colour'), B('خط لم يُحمّل على الهاتف', 'A font that did not load'), B('عدد كبير من الـ class', 'Too many class names')], B('`width: 900px` أو جدول أو صورة أو رابط طويل. وكل واحد منها له علاج من سطر.', '`width: 900px`, a table, an image or a long URL. Each has a cure of one line.')),
    Q(B('أي سطر يبقى سليماً عندما تتحول الصفحة إلى العربية؟', 'Which line stays right when the page turns to Arabic?'), ['margin-inline-start: 1rem', 'margin-left: 1rem', 'padding: 0 0 0 1.5rem', 'text-align: left'], B('الخاصية المنطقية تتبع الاتجاه. والباقي يبقى يساراً مهما كانت اللغة.', 'A logical property follows the direction. The others stay on the left in any language.')),
    Q(B('رقم `+966 50 000 0000` يظهر في الصفحة العربية مقلوب الأجزاء. في أي عنصر تضعه؟', 'The number `+966 50 000 0000` shows in the Arabic page with its parts turned around. In which element do you put it?'), ['<bdi dir="ltr">', '<div align="left">', '<span lang="en">', '<p align="end">'], B('العنصر يعزل الرقم، ويرتبه من اليسار، ولا يغير ما حوله.', 'The element sets the number apart and orders it from the left, and does not change what is around it.')),
    Q(B('شريط في رسم الأعمدة: من أي رقم تحسب نسبته؟', 'A bar in the chart: of what number is its share worked out?'), [B('من أكبر قيمة', 'Of the biggest value'), B('من مجموع القيم كلها', 'Of the total of all'), B('من متوسط القيم', 'Of the average'), B('من عدد الأشرطة', 'Of the number of bars')], B('فيأخذ الأكبر الطول كله، ويظهر الفرق بوضوح. ومن المجموع تصير كلها قصيرة.', 'The biggest gets the full length and the difference is clear. Of the total they would all be short.')),
    T(B('أي خاصية على الأب تصنع فراغاً بين الأبناء، في flex وفي grid؟', 'Which property of the parent makes space between the children, in flex and in grid?'), ['gap'], B('بينهم فقط، لا قبل الأول ولا بعد الأخير، فلا تحتاج إلى حيل الهوامش.', 'Only between them, not before the first or after the last, so no tricks with margins.')),
    T(B('عرض المكان 1000، والأعمدة `200px 1fr 1fr` دون فراغ. كم عرض العمود الأخير؟', 'The room is 1000 wide, with the columns `200px 1fr 1fr` and no gap. How wide is the last column?'), ['400', '400px'], B('الباقي بعد العمود الثابت 800، يقسم على نصيبين متساويين.', 'What is left is 800, divided into two equal shares.'), null, 'print((1000 - 200) // 2)'),
    O(B('رتّب عملك على صفحة تناسب كل الشاشات.', 'Put in order your work on a page for all screens.'), [B('المحتوى بوسوم سليمة', 'The content with sound tags'), B('تنسيق عمود واحد للهاتف', 'Styles of one column for the phone'), B('`@media` للشاشة الأوسع', '`@media` for the wider screen'), B('تجربة `dir="rtl"`', 'Trying `dir="rtl"`'), B('تجربة على هاتف حقيقي', 'Trying on a real phone')], B('من الأبسط إلى الأوسع، والهاتف الحقيقي آخر فحص قبل الإرسال.', 'From the simple to the wide, with a real phone as the last check before you send it.'))
  ]
};
