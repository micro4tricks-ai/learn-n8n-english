// JavaScript week 9, day 3 — pictures (words instead of the picture, size, weight, kinds), figure, tables that a person can hear, joined cells, and video, sound and a page inside a page.
// Checked 2027-01-02 in Edge. The pictures of the examples are small drawings written inside the page, so nothing is fetched from another site.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صور وجداول ووسائط', 'Pictures, tables and media'),
  goal: B('تضع صورة يفهمها من لا يراها ولا تجعل الصفحة تقفز، وتكتب جدولاً يُسمع كما يُرى، وتدمج خلاياه بحساب، وتضيف فيديو وإطاراً بلا إزعاج.',
        'Put in a picture that is understood by those who do not see it and that does not make the page jump, write a table that can be heard as well as seen, join its cells with a count, and add a video and a frame that bother nobody.'),
  learn: [
    L(B('صورة، وكلام يحل محلها', 'A picture, and words that take its place'),
      B('```html\n<img src="img/house-blend.jpg" alt="A bag of House blend next to a full cup" width="600" height="400">\n```\n\n‏`src` مكان الصورة. و`alt` **الكلام الذي يحل محلها** حين لا تظهر:\n\n- لمن لا يرى: قارئ الشاشة يقول الـ`alt`.\n- لمن انقطع اتصاله، أو انكسر عنوان الصورة.\n- لمحرك البحث: يقرؤه ليفهم الصورة.\n\n**كيف تكتبه؟** تخيل أنك تقرأ الصفحة لصديق على الهاتف. ماذا تقول حين تصل إلى الصورة؟\n\n| الصورة | `alt` |\n|---|---|\n| منتج | ما يراه المشتري: `كيس بن بني مع نافذة شفافة` |\n| داخل رابط أو زر | **إلى أين** يذهب: `سلة المشتريات` |\n| رسم بياني | الخلاصة: `المبيعات زادت من 40 إلى 65 طلباً` |\n| زينة فقط | فارغ: `alt=""` |\n\n**الفارغ غير الغائب.** ‏`alt=""` تقول: «هذه زينة، تجاوزها». وإذا لم تكتب `alt` أصلاً، فبعض قارئات الشاشة تقرأ اسم الملف: «آي إم جي أربعة خمسة ثلاثة واحد دوت جي بي جي».\n\nولا تبدأ بـ«صورة لـ…»: القارئ يقول إنها صورة قبل أن يقرأ كلامك.',
        '```html\n<img src="img/house-blend.jpg" alt="A bag of House blend next to a full cup" width="600" height="400">\n```\n\n`src` is the place of the picture. And `alt` is **the words that take its place** when it does not show:\n\n- For those who do not see: a screen reader says the `alt`.\n- For those who lost the connection, or when the address of the picture is broken.\n- For a search engine: it reads it to understand the picture.\n\n**How do you write it?** Imagine that you read the page to a friend on the phone. What do you say when you come to the picture?\n\n| The picture | `alt` |\n|---|---|\n| A product | what a buyer sees: `a brown bag of coffee with a clear window` |\n| In a link or a button | **where** it goes: `the basket` |\n| A chart | what it comes to: `orders went up from 40 to 65` |\n| Only decoration | empty: `alt=""` |\n\n**Empty is not the same as missing.** `alt=""` says: “this is decoration, pass over it”. When you write no `alt` at all, some screen readers read the name of the file: “I M G four five three one dot J P G”.\n\nAnd do not begin with “a picture of…”: the reader says that it is a picture before it reads your words.'),
      `<p><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120'%3E%3Crect width='100%25' height='100%25' fill='%23704214'/%3E%3Ctext x='12' y='30' fill='white'%3EHouse blend%3C/text%3E%3C/svg%3E" alt="A brown bag of House blend" width="240" height="120"></p>
<p><img src="img/no-such-file.jpg" alt="Sami pours coffee from high up" width="240" height="60"></p>
<p><img src="img/no-such-file-2.jpg" width="240" height="60"></p>
<p><a href="basket.html"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40'%3E%3Crect width='100%25' height='100%25' fill='%23234f3b'/%3E%3Ctext x='12' y='30' fill='white'%3Eicon%3C/text%3E%3C/svg%3E" alt="The basket"></a></p>
<p><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='6'%3E%3Crect width='100%25' height='100%25' fill='%23999999'/%3E%3Ctext x='12' y='30' fill='white'%3E%3C/text%3E%3C/svg%3E" alt=""></p>

<script>
  for (const img of document.querySelectorAll("img")) {
    const alt = img.getAttribute("alt");
    console.log(alt === null ? "MISSING   " : alt === "" ? "decoration" : "ok        ", alt ?? img.getAttribute("src"));
  }
</script>`,
      B('حشو كلمات البحث في `alt`: `بن قهوة أفضل بن الرياض عرض بن رخيص`. من يسمعها يسمع هذا كله عند كل صورة. ومحركات البحث تعدّه غشاً. اكتب جملة يقولها إنسان.', 'Filling `alt` with words for the search: `coffee best coffee Riyadh offer cheap coffee`. Whoever listens hears all of that at each picture. And search engines take it as cheating. Write what a person would say.'), { run: 'html' }),
    L(B('صفحة لا تقفز ولا تبطئ', 'A page that does not jump and is not slow'),
      B('تقرأ خبراً على الهاتف، وتهم أن تضغط رابطاً. فجأة تنزل الصفحة، فتضغط إعلاناً. السبب: صورة وصلت متأخرة، ولم يكن لها مكان محجوز.\n\n**الحل سطر واحد:** اكتب `width` و`height` بالأرقام الحقيقية للصورة. يعرف المتصفح النسبة **قبل** أن تصل، ويحجز المكان. (وفي CSS، الأسبوع القادم، تجعلها تصغر على الهاتف مع بقاء النسبة.)\n\n**والوزن؟** صورة من كاميرا الهاتف: 4000 نقطة عرضاً، وعدة ميغابايت. والمكان في الصفحة 600. الزائر يدفع ثمن كل هذا من باقته. اجعل الصورة ضعف عرضها في الصفحة على الأكثر، ثم اضغطها.\n\n| النوع | متى؟ |\n|---|---|\n| SVG | شعار وأيقونات: رسم لا نقط، فلا يفسد بالتكبير |\n| JPEG | صورة من كاميرا، ويفتحها كل شيء |\n| WebP و AVIF | للصور نفسها، وأخف في أكثر الحالات |\n| PNG | لقطة شاشة، أو خلفية شفافة |\n\n**‏`loading="lazy"`:** لا تُحمّل الصورة حتى يقترب منها الزائر. ضعها على ما هو **أسفل** الصفحة. ولا تضعها على الصورة الكبيرة في الأعلى: تؤخر أول ما يراه الناس.',
        'You read the news on a phone and are about to press a link. Suddenly the page moves down, and you press an advertisement. The reason: a picture came late, and no place was kept for it.\n\n**The answer is one line:** write `width` and `height` with the real numbers of the picture. The browser knows its shape **before** it comes, and keeps the place. (With CSS, next week, you let it get smaller on a phone while the shape stays.)\n\n**And the weight?** A picture from a phone\'s camera is 4000 points wide, and several megabytes. Its place in the page is 600. The visitor pays for all of that. Make the picture twice its width in the page at most, and then compress it.\n\n| Kind | When? |\n|---|---|\n| SVG | a logo and icons: a drawing and not dots, so it stays sharp at any size |\n| JPEG | a picture from a camera, and everything opens it |\n| WebP and AVIF | for the same pictures, and lighter in most cases |\n| PNG | a picture of a screen, or a clear background |\n\n**`loading="lazy"`:** the picture is not fetched until the visitor comes near it. Put it on what is **lower** in the page. Do not put it on the large picture at the top: it delays the first thing that people see.'),
      `<p>Before it comes, with a size:</p>
<img id="a" src="late.jpg" alt="House blend" width="300" height="100">
<p>Before it comes, without one:</p>
<img id="b" src="late-too.jpg" alt="House blend">
<p>This line is pushed down when the picture comes.</p>

<script>
  for (const id of ["a", "b"]) {
    const img = document.getElementById(id);
    console.log(id, "keeps a height of", Math.round(img.getBoundingClientRect().height));
  }
  const camera = { w: 4000, h: 3000 }, place = 600;
  const dots = camera.w * camera.h, needed = (place * 2) * (place * 2 * camera.h / camera.w);
  console.log("dots in the picture:", dots.toLocaleString("en"));
  console.log("dots that are enough:", needed.toLocaleString("en"), "=", Math.round(needed / dots * 100) + "%");
</script>`,
      B('تصغير الصورة بـ`width="200"` لا يصغّر **الملف**. الهاتف يحمّل الميغابايتات كلها ثم يعرضها صغيرة. صغّر الملف نفسه قبل رفعه.', 'Making a picture small with `width="200"` does not make the **file** small. The phone fetches all the megabytes and then shows them small. Make the file itself smaller before you upload it.'), { run: 'html' }),
    L(B('صورة لها تعليق، وجدول يُسمع', 'A picture with a caption, and a table you can hear'),
      B('**‏`<figure>`** تجمع شيئاً مع تعليقه:\n\n```html\n<figure>\n  <img src="olaya.jpg" alt="Six tables and a long wooden bar" width="600" height="400">\n  <figcaption>Our first branch, Olaya</figcaption>\n</figure>\n```\n\nالتعليق يقرؤه الجميع ويضيف معلومة. والـ`alt` يصف ما في الصورة لمن لا يراها. فلا تكرر الكلام نفسه.\n\n**الجدول** لبيانات لها صفوف وأعمدة. وأجزاؤه:\n\n| العنصر | ما هو |\n|---|---|\n| `<caption>` | اسم الجدول |\n| `<thead>` و`<tbody>` و`<tfoot>` | الرأس، والجسم، والمجموع |\n| `<tr>` | صف |\n| `<th scope="col">` | رأس **عمود** |\n| `<th scope="row">` | رأس **صف** |\n| `<td>` | خلية فيها قيمة |\n\n**ولماذا `th` و`scope`؟** من يسمع جدولاً يقف على خلية فيها `110`. ماذا تعني؟ مع `th` يقول القارئ: «‏Yirgacheffe، السعر، 110». وبدونها يقول: «110».\n\n**والجدول ليس لترتيب الصفحة.** كانوا قديماً يضعون القائمة في خلية والكلام في خلية. اليوم هذا عمل CSS. والسؤال الفاصل: هل لكل عمود اسم؟ إذا لا، فليس جدولاً.',
        '**`<figure>`** puts a thing together with its caption:\n\n```html\n<figure>\n  <img src="olaya.jpg" alt="Six tables and a long wooden bar" width="600" height="400">\n  <figcaption>Our first branch, Olaya</figcaption>\n</figure>\n```\n\nEverybody reads the caption, and it adds a fact. The `alt` describes what is in the picture, for those who do not see it. So do not say the same twice.\n\n**A table** is for data that has rows and columns. Its parts:\n\n| The element | What it is |\n|---|---|\n| `<caption>` | the name of the table |\n| `<thead>`, `<tbody>`, `<tfoot>` | the head, the body, the total |\n| `<tr>` | a row |\n| `<th scope="col">` | the head of a **column** |\n| `<th scope="row">` | the head of a **row** |\n| `<td>` | a cell with a value |\n\n**And why `th` and `scope`?** Whoever listens to a table stops at a cell with `110` in it. What does it mean? With a `th` the reader says: “Yirgacheffe, price, 110”. Without it, it says: “110”.\n\n**A table is not for the layout of a page.** Long ago people put the menu in one cell and the words in another. Today that is the work of CSS. The question that decides: does each column have a name? If not, it is no table.'),
      `<table border="1">
  <caption>Prices, January</caption>
  <thead>
    <tr><th scope="col">Coffee</th><th scope="col">250 g</th><th scope="col">1 kg</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">House blend</th><td>25</td><td>92</td></tr>
    <tr><th scope="row">Yirgacheffe</th><td>30</td><td>110</td></tr>
  </tbody>
</table>

<script>
  const table = document.querySelector("table");
  const columns = [...table.querySelectorAll("thead th")].map(th => th.textContent);
  for (const cell of table.querySelectorAll("tbody td")) {
    const row = cell.parentElement.querySelector("th").textContent;
    console.log(\`\${row}, \${columns[cell.cellIndex]}, \${cell.textContent}\`);
  }
</script>`,
      B('الأرقام والوحدة في الخلية نفسها: `92 SAR` في كل صف. ضع الوحدة في رأس العمود، واترك في الخلية رقماً وحده. يُقرأ أسرع، ويُنسخ إلى Excel أرقاماً لا كلاماً.', 'The number and its unit in the same cell: `92 SAR` in each row. Put the unit in the head of the column, and leave only the number in the cell. It reads faster, and it is copied to Excel as numbers and not as text.'), { run: 'html' }),
    L(B('خلايا مدمجة، بحساب', 'Joined cells, and the count'),
      B('- ‏`colspan="2"`: الخلية تأخذ **عمودين**.\n- ‏`rowspan="2"`: الخلية تأخذ **صفين**. والصف التالي يكتب خلية أقل، لأن مكانها محجوز من فوق.\n\n**القاعدة الوحيدة:** كل صف يجب أن يصل إلى **العدد نفسه** من الأعمدة، بعد حساب المدمج وما نزل من فوق.\n\n```html\n<tr><th rowspan="2">Olaya</th><td>Morning</td><td>40</td></tr>\n<tr>                          <td>Evening</td><td>65</td></tr>\n```\n\nالصف الثاني كتب خليتين، والثالثة نزلت من فوقه: ثلاثة.\n\nوإذا أخطأت؟ المتصفح لا يشتكي. يرسم جدولاً فيه فراغ أو عمود زائد، وعليك أن تراه بعينك. والسكربت في المثال يحسبه عنك.\n\n**متى لا تدمج؟** كلما كثر الدمج صعب السماع، وصعب الفرز والنسخ. إذا كان الجدول سيذهب إلى Excel أو إلى برنامج، فاكتب `Olaya` في الصفين. التكرار هنا أوضح من الأناقة.',
        '- `colspan="2"`: the cell takes **two columns**.\n- `rowspan="2"`: the cell takes **two rows**. The next row writes one cell less, as its place was taken from above.\n\n**The only rule:** each row must come to **the same number** of columns, after you count what is joined and what came down from above.\n\n```html\n<tr><th rowspan="2">Olaya</th><td>Morning</td><td>40</td></tr>\n<tr>                          <td>Evening</td><td>65</td></tr>\n```\n\nThe second row wrote two cells, and the third came down from above it: three.\n\nAnd when you get it wrong? The browser does not complain. It draws a table with a hole or with one column too many, and you have to see it with your eyes. The script of the example counts it for you.\n\n**When do you not join?** The more is joined, the harder it is to hear, to sort and to copy. When the table goes to Excel or to a program, write `Olaya` in both rows. To repeat is clearer here than to be elegant.'),
      `<table border="1" id="good">
  <tr><th>Branch</th><th>Time</th><th>Orders</th></tr>
  <tr><th rowspan="2">Olaya</th><td>Morning</td><td>40</td></tr>
  <tr><td>Evening</td><td>65</td></tr>
  <tr><th colspan="2">Total</th><td>105</td></tr>
</table>
<br>
<table border="1" id="bad">
  <tr><th>Branch</th><th>Time</th><th>Orders</th></tr>
  <tr><th rowspan="2">Olaya</th><td>Morning</td><td>40</td></tr>
  <tr><td>Olaya</td><td>Evening</td><td>65</td></tr>
  <tr><th>Total</th><td>105</td></tr>
</table>

<script>
  for (const table of document.querySelectorAll("table")) {
    const fromAbove = [];
    const widths = [...table.rows].map((row, r) => {
      let width = fromAbove[r] ?? 0;
      for (const cell of row.cells) {
        width += cell.colSpan;
        for (let down = 1; down < cell.rowSpan; down++) fromAbove[r + down] = (fromAbove[r + down] ?? 0) + cell.colSpan;
      }
      return width;
    });
    console.log(table.id, widths, new Set(widths).size === 1 ? "every row is the same" : "ROWS DO NOT MATCH");
  }
</script>`,
      B('في الجدول الثاني كُتب `Olaya` مرة أخرى رغم `rowspan`، فصار الصف أربعة وخرج الرقم خارج الجدول. وفي الأخير نُسي `colspan` فجاء `105` تحت «الوقت». من يقرأ بسرعة يأخذ رقماً خطأ.', 'In the second table `Olaya` was written again in spite of the `rowspan`, so that row has four and the number falls outside. And in the last row the `colspan` was forgotten, so `105` is below “Time”. Whoever reads fast takes a wrong number.'), { run: 'html' }),
    L(B('فيديو وصوت وصفحة داخل صفحة', 'Video, sound, and a page inside a page'),
      B('```html\n<video controls width="640" height="360" poster="pour.jpg" preload="metadata">\n  <source src="pour.mp4" type="video/mp4">\n  <track kind="captions" src="pour.ar.vtt" srclang="ar" label="Arabic" default>\n  <a href="pour.mp4">Download the video (MP4, 8 MB)</a>\n</video>\n```\n\n- **‏`controls`**: أزرار التشغيل. بدونها لا يستطيع الزائر أن يوقفه.\n- **‏`poster`**: الصورة قبل التشغيل.\n- **‏`<track>`**: الكلام مكتوباً، لمن لا يسمع، ولمن هو في مكان هادئ بلا سماعة.\n- **الرابط في الداخل**: لمن لا يعرف متصفحه الفيديو.\n\n**ولا تشغّله وحده.** صوت مفاجئ في مكتب يجعل الناس يغلقون الصفحة. والمتصفحات تمنعه غالباً إن كان بصوت.\n\n**‏`<audio controls src="…">`** مثله بلا صورة.\n\n**‏`<iframe>`** صفحة أخرى داخل صفحتك: خريطة، أو فيديو من موقع.\n\n```html\n<iframe src="https://…" title="Map: our branch in Olaya" width="600" height="400" loading="lazy"></iframe>\n```\n\n- **‏`title` لازم**: قارئ الشاشة يقول «إطار»، ثم ماذا؟\n- **ما في داخله ليس لك**: يأتي من موقع آخر، وقد يتتبع زوارك، وقد يتغير غداً. ضع ما تثق به فقط.\n- **‏`sandbox`** تسحب منه الصلاحيات. التدريبات في هذا الموقع تعمل بها: كودك في إطار لا يصل إلى بقية الصفحة.\n\nوإذا كانت الخريطة لعنوان واحد، فرابط إليها أخف بكثير من إطار.',
        '```html\n<video controls width="640" height="360" poster="pour.jpg" preload="metadata">\n  <source src="pour.mp4" type="video/mp4">\n  <track kind="captions" src="pour.ar.vtt" srclang="ar" label="Arabic" default>\n  <a href="pour.mp4">Download the video (MP4, 8 MB)</a>\n</video>\n```\n\n- **`controls`**: the buttons to play. Without them a visitor cannot stop it.\n- **`poster`**: the picture before it plays.\n- **`<track>`**: what is said, in writing, for those who do not hear, and for those in a quiet place without earphones.\n- **The link inside**: for a browser that does not know video.\n\n**And do not start it by itself.** A sudden sound in an office makes people close the page. And browsers mostly stop it when it has sound.\n\n**`<audio controls src="…">`** is the same without a picture.\n\n**An `<iframe>`** is another page inside your page: a map, or a video from a site.\n\n```html\n<iframe src="https://…" title="Map: our branch in Olaya" width="600" height="400" loading="lazy"></iframe>\n```\n\n- **The `title` is a must**: a screen reader says “frame”, and then what?\n- **What is inside is not yours**: it comes from another site, it may follow your visitors, and it may change tomorrow. Put in only what you trust.\n- **`sandbox`** takes its rights away. The drills of this site work with it: your code is in a frame that cannot reach the rest of the page.\n\nAnd when the map is for one address, a link to it is much lighter than a frame.'),
      `<video controls width="320" height="120" poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='120'%3E%3Crect width='100%25' height='100%25' fill='%23704214'/%3E%3Ctext x='12' y='30' fill='white'%3EHow we pour%3C/text%3E%3C/svg%3E"></video>
<p>A page inside this page:</p>
<iframe title="Opening hours" width="320" height="70" srcdoc="&lt;p&gt;Every day, 7 to 23&lt;/p&gt;"></iframe>
<iframe width="320" height="70" sandbox srcdoc="&lt;p&gt;Who am I?&lt;/p&gt;"></iframe>

<script>
  for (const el of document.querySelectorAll("video, iframe")) {
    const problems = [];
    if (el.tagName === "VIDEO" && !el.controls) problems.push("no controls");
    if (el.tagName === "VIDEO" && !el.querySelector("track")) problems.push("no captions");
    if (el.tagName === "IFRAME" && !el.title) problems.push("no title");
    console.log(el.tagName.toLowerCase().padEnd(7), problems.length ? problems.join(", ") : "ok");
  }
</script>`,
      B('نسخ كود `<iframe>` من أي موقع كما هو، مع `<script>` بجانبه. الإطار محبوس في مكانه، أما السكربت فيعمل **في صفحتك** ويرى كل ما فيها. اسأل: من كتبه، وهل أحتاجه؟', 'Copying the code of an `<iframe>` from any site as it is, with a `<script>` next to it. The frame is shut in its place, but the script runs **in your page** and sees everything in it. Ask: who wrote it, and do I need it?'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول اكتب `alt` للصورة الثالثة. ما الذي تغيّر على الشاشة؟', 'In the first example write an `alt` for the third picture. What changed on the screen?', 'يظهر كلامك مكان الصورة المكسورة، والسطر `MISSING` صار `ok`.', 'Your words show in place of the broken picture, and the `MISSING` line is now `ok`.'),
    P('في مثال المقاس ضع `width` و`height` للصورة الثانية، واقرأ الارتفاع المحجوز.', 'In the example of the size give the second picture a `width` and a `height`, and read the height that is kept.', 'الرقم الذي كتبته أنت.', 'The number that you wrote.'),
    P('في جدول الأسعار أضف صفاً لـ`Filter` بسعرين، وعموداً للنصف كيلو. كم مكاناً غيّرت؟', 'In the table of prices add a row for `Filter` with two prices, and a column for half a kilo. In how many places did you change it?', 'الصف في مكان واحد، والعمود في كل صف. وهذا سبب أن الجداول يكتبها برنامج غالباً.', 'The row in one place, and the column in each row. That is why tables are mostly written by a program.'),
    P('أصلح الجدول `bad` حتى يقول السكربت إن كل الصفوف متساوية.', 'Repair the table `bad` until the script says that all rows are the same.', 'احذف `Olaya` المكررة، وأضف `colspan="2"` في صف المجموع.', 'Remove the second `Olaya`, and add `colspan="2"` in the row of the total.'),
    P('في المثال الأخير أصلح ما يشتكي منه السكربت في الإطار الثاني.', 'In the last example repair what the script says about the second frame.', '‏`title` يصف ما في داخله.', 'A `title` that says what is in it.'),
    P('افتح صفحة منتج في متجر، وانقر بالزر الأيمن على صورته ثم `Inspect`. هل لها `alt`؟ وهل يفيد؟', 'Open a product\'s page in a shop, right-click its picture and choose `Inspect`. Does it have an `alt`? Does it help?', 'كثيراً ما يكون فارغاً، أو اسم الملف، أو اسم المنتج وحده.', 'Often it is empty, or the name of the file, or only the product\'s name.')
  ],
  drills: [
    G('html', B('ثلاث صور. الأولى كيس البن: صفها بكلمتين على الأقل وفيها `coffee`. والثانية داخل رابط إلى السلة: قل إلى أين تذهب بكلمة `basket`. والثالثة زينة. ولا تحذف `src`.', 'Three pictures. The first is a bag of coffee: describe it in two words at least, with `coffee` among them. The second is inside a link to the basket: say where it goes, with the word `basket`. The third is decoration. Do not remove a `src`.'),
      `<p><img class="bag" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt="IMG_4531.jpg"></p>
<p><a href="basket.html"><img class="go" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E"></a></p>
<p><img class="line" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt="brown line picture"></p>`,
      `const alt = sel => need(sel).getAttribute('alt')
assert($$('img').length === 3 && $$('img').every(i => i.getAttribute('src')), 'keep the three pictures with their src')
assert(/coffee/i.test(alt('.bag') || '') && alt('.bag').trim().split(/\\s+/).length >= 2, 'the bag: two words at least, with coffee')
assert(!/\\.jpg|picture of|image of/i.test(alt('.bag')), 'the bag: no file name, and no: picture of')
assert(/basket/i.test(alt('.go') || ''), 'the link: say where it goes, with the word basket')
expect(alt('.line'), '', 'the decoration has an empty alt')`,
      [B('الأولى مثلاً: `A brown bag of coffee`.', 'The first could be: `A brown bag of coffee`.'), B('الزينة: `alt=""`، موجودة وفارغة.', 'Decoration: `alt=""`, there and empty.')],
      `<p><img class="bag" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt="A brown bag of coffee"></p>
<p><a href="basket.html"><img class="go" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt="The basket"></a></p>
<p><img class="line" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt=""></p>`, { h: 190 }),
    G('html', B('اجعل هذا جدولاً يُفهم حين يُسمع: اسم `Prices`، ورأس في `thead` بعمودين `Coffee` و`SAR`، وصفان في `tbody` أول خلية في كل منهما رأس صف.', 'Make this a table that is understood when it is heard: the name `Prices`, a head in a `thead` with the columns `Coffee` and `SAR`, and two rows in a `tbody` whose first cell is the head of the row.'),
      `<table>
  <tr><td>House blend</td><td>92</td></tr>
  <tr><td>Yirgacheffe</td><td>110</td></tr>
</table>`,
      `expect(text('table > caption'), 'Prices', 'the caption')
expect($$('thead th[scope="col"]').map(text), ['Coffee', 'SAR'], 'the heads of the columns, with scope="col"')
expect($$('tbody th[scope="row"]').map(text), ['House blend', 'Yirgacheffe'], 'the heads of the rows, with scope="row"')
expect($$('tbody td').map(text), ['92', '110'], 'the values')`,
      [B('‏`<caption>` أول شيء داخل `<table>`.', 'A `<caption>` is the first thing inside the `<table>`.'), B('في الصف: `<th scope="row">House blend</th><td>92</td>`.', 'In a row: `<th scope="row">House blend</th><td>92</td>`.')],
      `<table>
  <caption>Prices</caption>
  <thead>
    <tr><th scope="col">Coffee</th><th scope="col">SAR</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">House blend</th><td>92</td></tr>
    <tr><th scope="row">Yirgacheffe</th><td>110</td></tr>
  </tbody>
</table>`, { h: 190 }),
    G('html', B('ادمج: `Malqa` خلية واحدة على صفين، و`Total` على عمودين. ولا تترك خلية فارغة ولا مكررة.', 'Join them: `Malqa` is one cell over two rows, and `Total` goes over two columns. Leave no cell empty or repeated.'),
      `<table border="1">
  <tr><th>Malqa</th><td>Morning</td><td>30</td></tr>
  <tr><th>Malqa</th><td>Evening</td><td>45</td></tr>
  <tr><th>Total</th><td></td><td>75</td></tr>
</table>`,
      `const rows = $$('tr'), cell = (r, c) => { assert(rows[r] && rows[r].cells[c], \`row \${r + 1} has no cell \${c + 1}\`); return rows[r].cells[c] }
expect(rows.length, 3, 'rows')
expect(cell(0, 0).rowSpan, 2, 'Malqa: rows')
expect([...rows[1].cells].map(text), ['Evening', '45'], 'the second row')
expect(cell(2, 0).colSpan, 2, 'Total: columns')
expect([...rows[2].cells].map(text), ['Total', '75'], 'the last row')`,
      [B('‏`rowspan="2"` في الأولى، واحذف `Malqa` من الصف الثاني.', '`rowspan="2"` in the first, and remove `Malqa` from the second row.'), B('‏`colspan="2"` في `Total`، واحذف الخلية الفارغة.', '`colspan="2"` in `Total`, and remove the empty cell.')],
      `<table border="1">
  <tr><th rowspan="2">Malqa</th><td>Morning</td><td>30</td></tr>
  <tr><td>Evening</td><td>45</td></tr>
  <tr><th colspan="2">Total</th><td>75</td></tr>
</table>`, { h: 180 }),
    G('html', B('اجعل الصورة وتعليقها وحدة واحدة بعنصر `figure`، واحجز مكان الصورة: عرض 90 وارتفاع 40، واجعلها لا تُحمّل حتى يقترب الزائر.', 'Make the picture and its caption one thing with a `figure`, keep the place of the picture: 90 wide and 40 high, and let it be fetched only when the visitor comes near.'),
      `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt="Six tables and a wooden bar">
<p>Our first branch, Olaya</p>`,
      `const img = need('figure > img')
expect(text('figure > figcaption'), 'Our first branch, Olaya', 'the caption')
expect([img.getAttribute('width'), img.getAttribute('height')], ['90', '40'], 'width and height')
expect(img.getAttribute('loading'), 'lazy', 'loading')
expect(img.alt, 'Six tables and a wooden bar', 'the alt stays')
expect($$('p').length, 0, 'p elements left')`,
      [B('التعليق يصير `<figcaption>` بدل `<p>`.', 'The caption becomes a `<figcaption>` in place of the `<p>`.'), B('ثلاث خصائص في `img`: ‏`width` و`height` و`loading`.', 'Three attributes in the `img`: `width`, `height` and `loading`.')],
      `<figure>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Crect width='90' height='40' fill='%23704214'/%3E%3C/svg%3E" alt="Six tables and a wooden bar" width="90" height="40" loading="lazy">
  <figcaption>Our first branch, Olaya</figcaption>
</figure>`, { h: 170 }),
    D(B('اكتب `altReport(images)`: من قائمة `{ src, alt }` أعد `{ missing, weak }`: أسماء الملفات التي لا `alt` لها أصلاً (`undefined`)، والتي كلامها ينتهي باسم ملف مثل `.jpg` أو `.png`. والفارغ `\'\'` سليم.', 'Write `altReport(images)`: from a list of `{ src, alt }` give `{ missing, weak }`: the files that have no `alt` at all (`undefined`), and those whose words end like a file\'s name, in `.jpg` or `.png`. An empty `\'\'` is fine.'),
      `function altReport(images) {
  const missing = images.filter(i => !i.alt).map(i => i.src);
  return { missing, weak: [] };
}`,
      { test: `expect(altReport([{ src: 'a.jpg', alt: 'A full cup' }, { src: 'b.jpg' }, { src: 'c.svg', alt: '' }, { src: 'd.png', alt: 'IMG_1.PNG' }, { src: 'e.jpg', alt: 'e.jpg' }]), { missing: ['b.jpg'], weak: ['d.png', 'e.jpg'] }, 'five pictures')
expect(altReport([]), { missing: [], weak: [] }, 'no pictures')
expect(altReport([{ src: 'x.png', alt: '' }]).missing, [], 'decoration is not missing')` },
      [B('‏`!i.alt` تعدّ الفارغ غائباً. قارن بـ`undefined`.', '`!i.alt` takes an empty one as missing. Compare with `undefined`.'), B('‏`endsWith` بعد `toLowerCase`، ومع `?.` لأن `alt` قد يغيب.', '`endsWith` after `toLowerCase`, and with `?.` as an `alt` may be missing.')],
      `function altReport(images) {
  const missing = images.filter(i => i.alt === undefined).map(i => i.src);
  const isFile = alt => ['.jpg', '.png'].some(end => alt?.toLowerCase().endsWith(end));
  const weak = images.filter(i => isFile(i.alt)).map(i => i.src);
  return { missing, weak };
}`)
  ],
  code: [
    C(B('صورة وجدول وإطار، كاملة', 'A picture, a table and a frame, complete'), `<figure>
  <img src="img/olaya.jpg" alt="What is in the picture, for those who do not see it"
       width="1200" height="800" loading="lazy">
  <figcaption>A fact that the picture does not tell</figcaption>
</figure>

<table>
  <caption>Prices in SAR, with VAT</caption>
  <thead>
    <tr><th scope="col">Coffee</th><th scope="col">250 g</th><th scope="col">1 kg</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">House blend</th><td>25</td><td>92</td></tr>
  </tbody>
</table>

<iframe src="https://example.com/map" title="Map: our branch in Olaya"
        width="600" height="400" loading="lazy"></iframe>`, { show: 1, lang: 'html' })
  ],
  words: [
    W('alt text', 'النص البديل', 'the words that take the place of a picture', 'The alt text says what a buyer would see.'),
    W('caption', 'تعليق، أو اسم الجدول', 'the words below a picture or above a table', 'The caption says when it was taken.'),
    W('figure', 'شكل مع تعليقه', 'a picture or a table that stands with its caption', 'Each figure has a number in the report.'),
    W('colspan', 'عدد الأعمدة التي تأخذها الخلية', 'how many columns a cell takes', 'The total has a colspan of two.'),
    W('lazy loading', 'تحميل عند الاقتراب', 'fetching a picture only when it is near', 'Lazy loading saves data on a phone.'),
    W('iframe', 'صفحة داخل صفحة', 'an element that shows another page in yours', 'The map is in an iframe.')
  ],
  read: [
    R('MDN: HTML images', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images', 'الصور والنص البديل، مع تمارين.', 'Pictures and the alternative text, with tasks.'),
    R('MDN: HTML table basics', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics', 'الجداول من أول خلية إلى الدمج.', 'Tables, from the first cell to joined ones.')
  ],
  challenge: B('اكتب جدول مواعيد الأسبوع لمقهى فيه ثلاثة فروع: صف لكل فرع، وعمود لأيام الأسبوع، وعمود للجمعة. ثم أغلق عينيك، واطلب من أحد أن يقرأ لك خلية واحدة مع رأسيها. هل فهمتها؟',
        'Write a table of the week\'s opening hours for a café with three branches: a row for each branch, a column for the working days, and a column for Friday. Then close your eyes, and ask somebody to read you one cell with its two heads. Did you understand it?'),
  quiz: [
    T(B('صورة للزينة فقط، لا معنى لها. اكتب الخاصية كاملة التي تجعل قارئ الشاشة يتجاوزها.', 'A picture is only decoration and has no meaning. Write the whole attribute that makes a screen reader pass over it.'), ['alt=""', 'alt=\'\''], B('موجودة وفارغة. ولو حذفتها فقد يقرأ اسم الملف.', 'It is there and empty. If you leave it out, the name of the file may be read.'), {}),
    T(B('جدول من أربعة أعمدة. في آخر صف خلية `Total` ثم خلية واحدة للرقم في آخر عمود. كم قيمة `colspan` في `Total`؟', 'A table has four columns. Its last row has a cell `Total` and then one cell for the number, in the last column. What is the `colspan` of `Total`?'), ['3'], B('ثلاثة للاسم وواحد للرقم: أربعة، كبقية الصفوف.', 'Three for the name and one for the number: four, as in the other rows.'), {}),
    T(B('أي خاصية يجب أن تكون في كل `<iframe>` ليعرف من يسمع ما في داخله؟', 'Which attribute must each `<iframe>` have, so that whoever listens knows what is in it?'), ['title'], B('بدونها يقول القارئ «إطار» فقط، ولا يعرف أحد هل يدخله.', 'Without it the reader says only “frame”, and nobody knows if it is worth going in.'), {}),
    Q(B('رسم بياني يبيّن أن طلبات المساء ضعف طلبات الصباح. أي `alt` أفضل؟', 'A chart shows that the orders of the evening are double those of the morning. Which `alt` is best?'), [
      B('طلبات المساء ضعف الصباح: 80 مقابل 40', 'evening orders are double: 80 and 40'),
      B('صورة لرسم بياني فيه عمودان ملونان', 'a picture of a chart with two coloured bars'),
      B('‏`chart-final-2.png`', '`chart-final-2.png`'),
      B('رسم بياني مهم عن طلبات المقهى', 'an important chart about the café\'s orders')
    ], B('يعطي من لا يرى ما أخذه من يرى: الخلاصة، لا شكل الأعمدة.', 'It gives those who do not see what the others got: the meaning, and not the shape of the bars.')),
    Q(B('ما فائدة `width` و`height` على الصورة؟', 'What are `width` and `height` on a picture good for?'), [
      B('يُحجز مكانها قبل أن تصل', 'its place is kept before it comes'),
      B('يصغر حجم الملف الذي يُحمّل', 'the file that is fetched gets smaller'),
      B('تظهر الصورة أوضح على الشاشات', 'the picture is sharper on screens'),
      B('تُقرأ الصورة في محركات البحث', 'search engines can read the picture')
    ], B('فلا تقفز الصفحة تحت إصبع الزائر. أما الملف فوزنه كما هو.', 'So the page does not jump below the visitor\'s finger. The file weighs the same as before.')),
    Q(B('أين لا تضع `loading="lazy"`؟', 'Where do you not put `loading="lazy"`?'), [
      B('على الصورة الكبيرة في أعلى الصفحة', 'on the large picture at the top'),
      B('على صور المنتجات في أسفل القائمة', 'on the products low in the list'),
      B('على الإطار الذي فيه خريطة', 'on the frame with the map'),
      B('على صور المقالات القديمة في الذيل', 'on pictures of old posts in the foot')
    ], B('هي أول ما يراه الزائر، والتأجيل يؤخر ظهورها.', 'It is the first thing that a visitor sees, and to put it off makes it late.')),
    Q(B('متى يكون `<table>` هو الصحيح؟', 'When is a `<table>` the right thing?'), [
      B('حين يكون لكل عمود اسم', 'when each column has a name'),
      B('لوضع القائمة بجانب الكلام', 'to put the menu next to the words'),
      B('لجعل الصور في صف واحد', 'to have the pictures in one row'),
      B('حين تريد خطوطاً حول الكلام', 'when you want lines around words')
    ], B('الجدول لبيانات لها صفوف وأعمدة، والترتيب على الشاشة عمل CSS.', 'A table is for data with rows and columns, and where things stand on the screen is the work of CSS.')),
    Q(B('صورة منتج من كاميرا الهاتف، 5 ميغابايت، ومكانها 600 نقطة. ما أول ما تفعله؟', 'A product\'s picture from a phone\'s camera is 5 MB, and its place is 600 points. What do you do first?'), [
      B('أصغّر الملف نفسه قبل رفعه', 'make the file itself smaller'),
      B('أكتب `width="600"` وأرفعها كما هي', 'write `width="600"` and upload it'),
      B('أحوّلها إلى PNG لتصير أخف', 'turn it into a PNG to be lighter'),
      B('أضعها في `<iframe>` وحدها', 'put it alone in an `<iframe>`')
    ], B('الخاصية تغيّر العرض على الشاشة لا الوزن، وPNG لصورة كاميرا أثقل غالباً.', 'The attribute changes what is seen, and not the weight. And a PNG of a camera\'s picture is mostly heavier.')),
    O(B('رتّب أجزاء جدول كامل من الأعلى:', 'Put the parts of a full table in order, from the top:'), [
      '`<table>`',
      '`<caption>`',
      '`<thead>`',
      '`<tbody>`',
      '`<tfoot>`'
    ], B('الاسم أول شيء داخل الجدول، ثم الرأس، ثم البيانات، ثم المجموع.', 'The name is the first thing in the table, and then the head, the data and the total.'))
  ]
};
