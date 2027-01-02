// JavaScript week 10, day 1 — what a CSS rule is and how a browser passes over a wrong line without a word, where to write it, choosing elements by kind, class and id, by their place, and by their state.
// Checked 2027-01-02 in Edge: each example prints what the browser really worked out.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قاعدة، وعلى من تقع', 'A rule, and whom it is for'),
  goal: B('تكتب قاعدة CSS وتعرف ماذا يضيع حين تخطئ فيها، وتضعها في ملف، وتختار العناصر بنوعها وصنفها ومكانها وحالتها.',
        'Write a CSS rule and know what is lost when it is wrong, keep it in a file, and choose elements by their kind, their class, their place and their state.'),
  learn: [
    L(B('قاعدة، وما يحدث حين تخطئ فيها', 'A rule, and what happens when it is wrong'),
      B('صفحتك من الأسبوع الماضي صحيحة، وشكلها من سنة 1995. ‏**CSS** تقول كيف تبدو، ولا تغيّر ما هي.\n\n```css\nh1 {\n  color: #704214;\n  font-size: 32px;\n}\n```\n\n- **‏`h1`** المحدِّد (selector): على مَن؟\n- **‏`color: #704214;`** تصريح (declaration): **خاصية**، ثم نقطتان، ثم **قيمة**، ثم فاصلة منقوطة.\n- والقوسان حول كل التصريحات.\n\n**وحين تخطئ؟** في JavaScript يقف البرنامج ويصرخ. هنا **لا أحد يقول شيئاً**. المتصفح يتجاوز ما لا يفهمه ويكمل:\n\n| ما كتبته | ماذا يضيع؟ |\n|---|---|\n| ‏`colour: red;` | هذا السطر وحده |\n| ‏`font-size: 20;` بلا وحدة | هذا السطر وحده |\n| نسيت `;` | **السطر والذي بعده** |\n| نسيت `}` | القاعدة التالية تدخل في هذه |\n\nولهذا سبب جيد: خاصية جديدة في صفحة قديمة لا تكسرها في متصفح قديم. والثمن أنك أنت من يبحث.\n\n**أين تبحث؟** F12، ثم `Elements`، ثم `Styles`. السطر المرفوض مشطوب وبجانبه مثلث أصفر. اجعل هذه عادتك الأولى، لا الأخيرة.',
        'Your page of last week is right, and it looks like 1995. **CSS** says how it looks, and does not change what it is.\n\n```css\nh1 {\n  color: #704214;\n  font-size: 32px;\n}\n```\n\n- **`h1`** is the selector: on whom?\n- **`color: #704214;`** is a declaration: a **property**, a colon, a **value** and a semicolon.\n- And the braces go around all declarations.\n\n**And when it is wrong?** In JavaScript the program stops and shouts. Here **nobody says anything**. The browser passes over what it does not understand, and goes on:\n\n| What you wrote | What is lost? |\n|---|---|\n| `colour: red;` | only this line |\n| `font-size: 20;` with no unit | only this line |\n| you forgot a `;` | **this line and the next** |\n| you forgot a `}` | the next rule goes inside this one |\n\nThere is a good reason: something new in a page does not break it in an old browser. The price is that the one who looks for the mistake is you.\n\n**Where do you look?** F12, then `Elements`, then `Styles`. A line that was refused is crossed out, with a yellow triangle next to it. Make this your first habit, and not your last.'),
      `<style>
  #a { color: green; font-size: 20px; font-weight: bold; }
  #b { colour: green; font-size: 20px; font-weight: bold; }
  #c { color: green; font-size: 20; font-weight: bold; }
  #d { color: green font-size: 20px; font-weight: bold; }
</style>
<p id="a">All three are right</p>
<p id="b">The name is wrong</p>
<p id="c">The unit is missing</p>
<p id="d">A semicolon is missing</p>

<script>
  for (const p of document.querySelectorAll("p")) {
    const now = getComputedStyle(p);
    console.log(p.id, p.textContent.padEnd(24), "|", now.color.padEnd(14), "|", now.fontSize, "|", now.fontWeight);
  }
</script>`,
      B('في السطر الأخير ضاع **اللون والحجم** معاً، بسبب حرف واحد نُسي في آخر `green`. لذلك حين لا يعمل سطر، انظر إلى السطر الذي **قبله** أيضاً.', 'In the last one **the colour and the size** were both lost, because of one sign missing after `green`. So when a line does not work, look at the line **before** it too.'), { run: 'html' }),
    L(B('أين تُكتب؟', 'Where do you write it?'),
      B('| المكان | كيف؟ | متى؟ |\n|---|---|---|\n| ملف وحده | `<link rel="stylesheet" href="style.css">` في `<head>` | **دائماً تقريباً** |\n| داخل الصفحة | `<style>` في `<head>` | صفحة واحدة صغيرة، أو تجربة |\n| على العنصر | `<p style="color: red">` | قيمة يحسبها JavaScript |\n\n**لماذا الملف؟**\n\n- تغيّر لون المتجر في مكان واحد، فتتغير خمسون صفحة.\n- يحمّله المتصفح مرة، ثم يستخدمه من ذاكرته في كل صفحة.\n- يبقى HTML للمعنى، فيسهل قراءته.\n\n**ولماذا ليس على العنصر؟** تكتب الشيء نفسه مئة مرة، ولا تستطيع الملفات أن تغلبه بسهولة (غداً ترى لماذا)، ولا يعرف حالات مثل «حين تمر الفأرة».\n\n**مشكلتان تقابلهما في أول ربع ساعة:**\n\n1. **الملف لا يعمل أصلاً.** افتح `Network` في F12 وحدّث الصفحة. هل `style.css` باللون الأحمر؟ العنوان خطأ. القواعد نفسها من الأسبوع الماضي: المجلد، والحروف الصغيرة.\n2. **غيّرت الملف ولم يتغير شيء.** المتصفح يستخدم نسخة من ذاكرته. حدّث بـCtrl+F5.\n\nولكي تعرف أيهما عندك، ضع سطراً لا يمكن أن يفوتك: `body { background: gold; }`. إذا لم تصفرّ الصفحة، فالمشكلة في الملف لا في القاعدة.',
        '| The place | How? | When? |\n|---|---|---|\n| A file of its own | `<link rel="stylesheet" href="style.css">` in the `<head>` | **nearly always** |\n| In the page | a `<style>` in the `<head>` | one small page, or a trial |\n| On the element | `<p style="color: red">` | a value that JavaScript works out |\n\n**Why a file?**\n\n- You change the shop\'s colour in one place, and fifty pages change.\n- The browser fetches it once, and then uses it from its store on each page.\n- The HTML stays for the meaning, and is easy to read.\n\n**And why not on the element?** You write the same a hundred times, files cannot easily win over it (tomorrow you see why), and it knows no states, like “when the mouse is over it”.\n\n**Two problems that you meet in the first quarter of an hour:**\n\n1. **The file does nothing at all.** Open `Network` in F12 and load the page again. Is `style.css` red? Its address is wrong. The rules are those of last week: the folder, and small letters.\n2. **You changed the file and nothing changed.** The browser uses a copy from its store. Load with Ctrl+F5.\n\nTo know which of the two you have, write a line that you cannot miss: `body { background: gold; }`. When the page does not turn yellow, the problem is the file and not the rule.'),
      `<style>
  p { color: rgb(112, 66, 20); }
</style>
<p>From the style element</p>
<p>From the style element too</p>
<p style="color: rgb(200, 0, 0)">From the element itself</p>

<script>
  const sheet = document.styleSheets[0];
  console.log("rules in the sheet:", sheet.cssRules.length, "->", sheet.cssRules[0].cssText);
  for (const p of document.querySelectorAll("p")) console.log(getComputedStyle(p).color, "|", p.textContent);

  sheet.cssRules[0].style.color = "rgb(0, 90, 60)";
  console.log("one rule changed:");
  for (const p of document.querySelectorAll("p")) console.log(getComputedStyle(p).color, "|", p.textContent);
</script>`,
      B('الفقرة الثالثة لم تتبع التغيير. بعد سنة يطلب صاحب المتجر لوناً جديداً، فتغيّر الملف، ويبقى اللون القديم في عشرين مكاناً لا يعرفها أحد.', 'The third paragraph did not follow the change. After a year the owner wants a new colour; you change the file, and the old colour stays in twenty places that nobody knows of.'), { run: 'html' }),
    L(B('بالنوع، وبالصنف، وبالاسم الوحيد', 'By kind, by class, by the one name'),
      B('| المحدِّد | يختار |\n|---|---|\n| `p` | كل عنصر من هذا النوع |\n| `.card` | كل ما عليه `class="card"` |\n| `#order` | العنصر الوحيد الذي له `id="order"` |\n| `*` | كل شيء |\n\n**الأكثر استخداماً هو الصنف (class).** تضعه على ما تشاء، ولأي عدد من العناصر، وتستطيع أن تضع أكثر من واحد:\n\n```html\n<article class="card card-new">\n```\n\nهذا العنصر له صنفان، بينهما مسافة: `card` و`card-new`.\n\n**والـ`id`؟** اتركه لروابط الصفحة وللـ`label`. قوته في CSS أكبر من اللازم، وستتعب حين تريد تغيير شيء بعده.\n\n**سمِّ الصنف بما هو، لا بشكله:**\n\n| ضعيف | جيد | لماذا؟ |\n|---|---|---|\n| `.red` | `.error` | غداً يصير برتقالياً، والاسم يكذب |\n| `.big-text` | `.price` | تعرف ما هو من الاسم |\n| `.box2` | `.card` | الأرقام لا تقول شيئاً |\n| `.left` | `.sidebar` | في العربية هو على اليمين |\n\nحروف صغيرة وشرطات، ولا يبدأ الاسم برقم. والحروف الكبيرة مهمة: `.Card` غير `.card`.',
        '| The selector | It chooses |\n|---|---|\n| `p` | each element of this kind |\n| `.card` | everything with `class="card"` |\n| `#order` | the one element with `id="order"` |\n| `*` | everything |\n\n**The one used most is the class.** You put it on what you like, on any number of elements, and you can put on more than one:\n\n```html\n<article class="card card-new">\n```\n\nThis element has two classes, with a space between them: `card` and `card-new`.\n\n**And the `id`?** Leave it to the links of the page and to the `label`. In CSS it is stronger than it should be, and you get tired when you want to change something after it.\n\n**Name a class by what it is, and not by its look:**\n\n| Weak | Good | Why? |\n|---|---|---|\n| `.red` | `.error` | tomorrow it is orange, and the name lies |\n| `.big-text` | `.price` | the name says what it is |\n| `.box2` | `.card` | numbers say nothing |\n| `.left` | `.sidebar` | in Arabic it is on the right |\n\nSmall letters and dashes, and no digit at the start. And capitals matter: `.Card` is not `.card`.'),
      `<style>
  p { color: gray; }
  .price { font-weight: bold; }
  .sold-out { text-decoration: line-through; }
  #best { background: gold; }
</style>
<p class="price">House blend, 92</p>
<p class="price sold-out">Yirgacheffe, 110</p>
<p class="Price">Decaf, 100</p>
<p id="best" class="price">Gift box, 150</p>

<script>
  for (const selector of ["p", ".price", ".sold-out", ".price.sold-out", "#best", ".Price"]) {
    const found = [...document.querySelectorAll(selector)].map(el => el.textContent.split(",")[0]);
    console.log(selector.padEnd(17), found.length, found);
  }
</script>`,
      B('‏`.price.sold-out` بلا مسافة: عنصر عليه الصنفان **معاً**. و`.price .sold-out` بمسافة: عنصر **داخل** آخر. مسافة واحدة، ومعنى مختلف تماماً، ولا رسالة خطأ.', '`.price.sold-out` without a space: one element with **both** classes. `.price .sold-out` with a space: an element **inside** another. One space, quite another meaning, and no error.'), { run: 'html' }),
    L(B('بالمكان وبالخاصية', 'By the place and by an attribute'),
      B('بدل أن تضع صنفاً على كل شيء، قل أين هو:\n\n| المحدِّد | يختار |\n|---|---|\n| `nav a` | كل رابط **في داخل** `nav`، بأي عمق |\n| `ul > li` | كل `li` هو **ابن مباشر** لـ`ul` |\n| `h2 + p` | الفقرة التي تأتي **مباشرة** بعد `h2` |\n| `h1, h2, h3` | الثلاثة معاً: الفاصلة تعني «و أيضاً» |\n| `input[type="tel"]` | ما له هذه الخاصية بهذه القيمة |\n| `a[href^="https"]` | ما تبدأ قيمته بهذا |\n| `a:not(.button)` | الروابط، إلا ما عليه الصنف |\n\n**اقرأه من اليمين إلى اليسار:** ‏`main section a` معناها «كل `a`، داخل `section`، داخل `main`». العنصر **الأخير** هو الذي يتلوّن، لا الأول.\n\n**ولا تطل السلسلة.** ‏`body main section ul li a` تعمل اليوم، وتنكسر حين ينقل أحد القائمة إلى مكان آخر. كلمتان تكفيان غالباً. وإذا احتجت إلى ثلاث، فصنف واحد أوضح.\n\n**والفاصلة فخ:** ‏`.card h2, h3` لا تعني «`h2` و`h3` داخل البطاقة». تعني «`h2` داخل البطاقة، **وكل** `h3` في الصفحة». اكتبها كاملة: `.card h2, .card h3`.',
        'In place of a class on everything, say where it is:\n\n| The selector | It chooses |\n|---|---|\n| `nav a` | each link **inside** a `nav`, however deep |\n| `ul > li` | each `li` that is a **direct child** of a `ul` |\n| `h2 + p` | the paragraph that comes **right after** an `h2` |\n| `h1, h2, h3` | all three: the comma means “and also” |\n| `input[type="tel"]` | what has this attribute with this value |\n| `a[href^="https"]` | what has a value that begins like this |\n| `a:not(.button)` | links, except those with the class |\n\n**Read it from the end to the start:** `main section a` means “each `a`, inside a `section`, inside a `main`”. It is the **last** element that gets the colour, and not the first.\n\n**And do not make the chain long.** `body main section ul li a` works today, and breaks when somebody moves the list. Two words are mostly enough. When you need three, one class is clearer.\n\n**The comma is a trap:** `.card h2, h3` does not mean “`h2` and `h3` in the card”. It means “`h2` in the card, and **every** `h3` of the page”. Write it in full: `.card h2, .card h3`.'),
      `<nav><ul><li><a href="#a">Coffee</a></li></ul></nav>
<main>
  <h2>Our coffee</h2>
  <p>Roasted on Sunday.</p>
  <p>Ask for a taste.</p>
  <div class="card"><h3>House blend</h3><a class="button" href="#o">Order</a></div>
  <h3>Questions</h3>
  <ul><li>Price<ul><li>for a kilo</li></ul></li></ul>
  <a href="https://example.com">Map</a>
</main>

<script>
  const show = selector => console.log(selector.padEnd(20), [...document.querySelectorAll(selector)].map(el => el.textContent.slice(0, 18)));
  show("nav a");
  show("main a:not(.button)");
  show("h2 + p");
  show("main > ul > li");
  show("main li");
  show(".card h2, h3");
  show(".card h2, .card h3");
  show('a[href^="https"]');
</script>`,
      B('‏`.card h2, h3` أصابت عنوان `Questions` وهو خارج البطاقة. هذا الخطأ لا يُرى في صفحتك، بل في صفحة أخرى بعد شهر تستخدم الملف نفسه.', '`.card h2, h3` also caught the heading `Questions`, which is outside the card. You do not see this mistake in your page, but in another one a month later that uses the same file.'), { run: 'html' }),
    L(B('بالحالة وبالترتيب', 'By the state and by the order'),
      B('بعد نقطتين تأتي **حالة** أو **ترتيب**. لا صنف في HTML ولا سطر JavaScript:\n\n| المحدِّد | متى؟ |\n|---|---|\n| `a:hover` | الفأرة فوقه |\n| `a:focus-visible` | وصل إليه التركيز بلوحة المفاتيح |\n| `button:active` | وهو مضغوط |\n| `input:checked` | محدد |\n| `input:disabled` | معطل |\n| `input:user-invalid` | قيمة خطأ، **بعد** أن كتب الزائر شيئاً وخرج |\n| `li:first-child` و`:last-child` | الأول والأخير بين إخوته |\n| `tr:nth-child(even)` | الصفوف الزوجية: جدول مخطط |\n| `label:has(:checked)` | العنصر الذي **في داخله** شيء محدد |\n\n**التركيز قبل الفأرة.** كل شيء تكتب له `:hover` اكتب له `:focus-visible`:\n\n```css\n.button:hover,\n.button:focus-visible { background: #53300f; }\n```\n\nوعلى الهاتف لا توجد فأرة. فلا تخفِ وراء `:hover` شيئاً يحتاجه الناس.\n\n**‏`:invalid` أم `:user-invalid`؟** الأولى تلوّن النموذج بالأحمر **وهو فارغ**، قبل أن يكتب الزائر حرفاً. كأنك تلومه عند الباب. الثانية تنتظر.',
        'After a colon comes a **state** or an **order**. No class in the HTML, and no line of JavaScript:\n\n| The selector | When? |\n|---|---|\n| `a:hover` | the mouse is over it |\n| `a:focus-visible` | the focus came to it with the keyboard |\n| `button:active` | while it is pressed |\n| `input:checked` | it is ticked |\n| `input:disabled` | it is off |\n| `input:user-invalid` | a wrong value, **after** the visitor wrote something and left |\n| `li:first-child` and `:last-child` | the first and the last among its brothers |\n| `tr:nth-child(even)` | the even rows: a table with stripes |\n| `label:has(:checked)` | the element that **has in it** something ticked |\n\n**The focus before the mouse.** For everything with a `:hover` write a `:focus-visible` too:\n\n```css\n.button:hover,\n.button:focus-visible { background: #53300f; }\n```\n\nAnd on a phone there is no mouse. So do not hide behind `:hover` what people need.\n\n**`:invalid` or `:user-invalid`?** The first one paints the form red **while it is empty**, before the visitor wrote a letter. It is like blaming them at the door. The second one waits.'),
      `<style>
  table { border-collapse: collapse; }
  td { padding: 6px 16px; }
  tr:nth-child(even) { background: #f3e9dc; }
  td:last-child { font-weight: bold; }
  label { display: inline-block; padding: 8px 12px; border: 1px solid gray; }
  label:has(:checked) { background: #704214; color: white; }
  input:invalid { outline: 2px solid red; }
</style>
<table>
  <tr><td>House blend</td><td>92</td></tr>
  <tr><td>Yirgacheffe</td><td>110</td></tr>
  <tr><td>Decaf</td><td>100</td></tr>
  <tr><td>Gift box</td><td>150</td></tr>
</table>
<p><label><input type="radio" name="g" checked> Whole</label>
<label><input type="radio" name="g"> Fine</label></p>
<p><input required placeholder="Red before you write"></p>

<script>
  const back = el => getComputedStyle(el).backgroundColor;
  document.querySelectorAll("tr").forEach((tr, i) => console.log("row", i + 1, back(tr)));
  const labels = document.querySelectorAll("label");
  console.log("whole:", back(labels[0]), "| fine:", back(labels[1]));
  labels[1].querySelector("input").checked = true;
  console.log("whole:", back(labels[0]), "| fine:", back(labels[1]));
</script>`,
      B('‏`nth-child` يعدّ **كل** الإخوة لا نوعك فقط. إذا كان في الأعلى `<h2>` ثم فقرات، فـ`p:nth-child(1)` لا تختار شيئاً: الأول هو `h2`. استخدم `p:nth-of-type(1)`.', '`nth-child` counts **all** the brothers, and not only your kind. With an `<h2>` and then paragraphs, `p:nth-child(1)` chooses nothing: the first is the `h2`. Use `p:nth-of-type(1)`.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول أصلح الأسطر الثلاثة حتى تتساوى الأربعة.', 'In the first example repair the three lines until all four are the same.', 'أربعة أسطر متطابقة بعد الاسم.', 'Four lines that are the same after the name.'),
    P('في المثال الثاني احذف `style` من الفقرة الثالثة، وأعطها صنفاً `error` وقاعدة له.', 'In the second example take the `style` off the third paragraph, and give it a class `error` with a rule.', 'يبقى لونها أحمر، وعدد القواعد صار 2.', 'It stays red, and there are now 2 rules.'),
    P('في مثال الأصناف اكتب قاعدة لـ`.Price` تجعل الكلام مائلاً: `font-style: italic`.', 'In the example of the classes write a rule for `.Price` with slanted letters: `font-style: italic`.', 'يتغير Decaf وحده. ثم أصلح الحرف الكبير في HTML.', 'Only Decaf changes. Then repair the capital in the HTML.'),
    P('في المثال الرابع اكتب محدِّداً يختار `for a kilo` وحده.', 'In the fourth example write a selector that chooses only `for a kilo`.', '‏`li li` أو `li > ul > li`.', '`li li`, or `li > ul > li`.'),
    P('في الأخير غيّر `:invalid` إلى `:user-invalid`. ثم اكتب حرفاً واحذفه، واخرج من الحقل.', 'In the last one change `:invalid` to `:user-invalid`. Then write a letter, delete it, and leave the field.', 'لا أحمر في البداية، ويظهر بعد الخروج.', 'No red at first, and it shows after you leave.'),
    P('افتح موقعاً تحبه، وF12، و`Styles`. غيّر لون زر بيدك.', 'Open a site that you like, F12, `Styles`. Change the colour of a button by hand.', 'يتغير عندك وحدك، ويعود بعد التحديث. هكذا تجرّب قبل أن تكتب.', 'It changes only for you, and comes back when you load again. That is how you try before you write.')
  ],
  drills: [
    G('css', B('في هذا الملف ثلاثة أخطاء، ولا يعمل منه شيء تقريباً. أصلحها: الكلام أخضر `green`، وحجمه 20 بكسل، وعريض `bold`.', 'There are three mistakes in this file, and nearly nothing of it works. Repair them: the words are `green`, 20 pixels large, and `bold`.'),
      `.note {
  colour: green;
  font-size: 20
  font-weight: bold;
}`,
      `const p = need('.note')
expect(css(p, 'color'), 'rgb(0, 128, 0)', 'the colour')
expect(css(p, 'font-size'), '20px', 'the size')
assert(Number(css(p, 'font-weight')) >= 700, 'the letters are not bold')`,
      [B('اسم الخاصية بالإنجليزية الأمريكية: `color`.', 'The name of the property is in American English: `color`.'), B('الحجم يحتاج إلى وحدة **وإلى** فاصلة منقوطة.', 'The size needs a unit **and** a semicolon.')],
      `.note {
  color: green;
  font-size: 20px;
  font-weight: bold;
}`, { html: `<p class="note">Open today</p>
<p>Every day from 7</p>`, h: 130 }),
    G('css', B('السعر داخل البطاقة وحده يصير عريضاً وبنياً `#704214`. وسعر التوصيل تحتها لا يتغير.', 'Only the price inside the card becomes bold and brown, `#704214`. The delivery below it does not change.'),
      `.price {
}`,
      `const inside = need('.card .price'), outside = $$('.price').find(p => !p.closest('.card'))
expect(css(inside, 'color'), 'rgb(112, 66, 20)', 'the colour in the card')
assert(Number(css(inside, 'font-weight')) >= 700, 'the price in the card is not bold')
assert(css(outside, 'color') !== 'rgb(112, 66, 20)', 'the delivery has changed too')
expect(css(outside, 'font-weight'), '400', 'the delivery stays as it was')`,
      [B('محدِّد من كلمتين بينهما مسافة.', 'A selector of two words with a space between them.'), B('‏`.card .price { … }`.', '`.card .price { … }`.')],
      `.card .price {
  color: #704214;
  font-weight: bold;
}`, { html: `<article class="card">
  <h3>House blend</h3>
  <p class="price">92</p>
</article>
<p class="price">Delivery: 25</p>
<h3>Questions</h3>`, h: 210 }),
    G('css', B('لوّن العناوين `h2` و`h3` **داخل البطاقة فقط** بالأخضر `green`. العنوان `Questions` خارجها لا يتغير.', 'Paint the headings `h2` and `h3` `green`, **only inside the card**. The heading `Questions` outside does not change.'),
      `.card h2, h3 {
  color: green;
}`,
      `expect($$('.card h2, .card h3').map(h => css(h, 'color')), ['rgb(0, 128, 0)', 'rgb(0, 128, 0)'], 'the two in the card')
assert(css($$('h3').find(h => text(h) === 'Questions'), 'color') !== 'rgb(0, 128, 0)', 'Questions is green too')`,
      [B('الفاصلة تبدأ محدِّداً جديداً من الصفر.', 'A comma begins a new selector from nothing.'), B('كرر `.card` بعد الفاصلة.', 'Repeat `.card` after the comma.')],
      `.card h2, .card h3 {
  color: green;
}`, { html: `<article class="card">
  <h2>Coffee</h2>
  <h3>House blend</h3>
</article>
<h3>Questions</h3>`, h: 210 }),
    G('css', B('جدول مخطط: الصفوف الزوجية في `tbody` خلفيتها `#f3e9dc`، والخلية الأخيرة في كل صف من `tbody` عريضة. والرأس لا يتغير.', 'A table with stripes: the even rows of the `tbody` get the background `#f3e9dc`, and the last cell of each row of the `tbody` is bold. The head does not change.'),
      `tr {
  background: #f3e9dc;
}`,
      `const rows = $$('tbody tr')
expect(rows.map(r => css(r, 'background-color') === 'rgb(243, 233, 220)'), [false, true, false, true], 'the rows of the tbody with the colour')
assert(css(need('thead tr'), 'background-color') !== 'rgb(243, 233, 220)', 'the head has the colour too')
expect(rows.map(r => [...r.cells].map(c => Number(css(c, 'font-weight')) >= 700)), [[false, true], [false, true], [false, true], [false, true]], 'bold cells')`,
      [B('‏`tbody tr:nth-child(even)`.', '`tbody tr:nth-child(even)`.'), B('‏`tbody td:last-child`.', '`tbody td:last-child`.')],
      `tbody tr:nth-child(even) {
  background: #f3e9dc;
}
tbody td:last-child {
  font-weight: bold;
}`, { html: `<table>
  <thead><tr><td>Coffee</td><td>SAR</td></tr></thead>
  <tbody>
    <tr><td>House blend</td><td>92</td></tr>
    <tr><td>Yirgacheffe</td><td>110</td></tr>
    <tr><td>Decaf</td><td>100</td></tr>
    <tr><td>Gift box</td><td>150</td></tr>
  </tbody>
</table>`, h: 200 }),
    G('css', B('الخيار المحدد يظهر: الـ`label` الذي في داخله زر محدد تصير خلفيته `#704214` وكلامه أبيض `white`. ولا تغيّر HTML.', 'Let the choice show: the `label` with a chosen button in it gets the background `#704214` and `white` words. Do not change the HTML.'),
      `label {
  padding: 8px 12px;
  border: 1px solid gray;
}`,
      `const [a, b] = $$('label'), on = l => css(l, 'background-color') === 'rgb(112, 66, 20)' && css(l, 'color') === 'rgb(255, 255, 255)'
expect([on(a), on(b)], [true, false], 'at the start: Whole is chosen')
click(b.querySelector('input'))
expect([on(a), on(b)], [false, true], 'after a press on Fine')`,
      [B('‏`:has()` تختار العنصر بما في داخله.', '`:has()` chooses an element by what is inside it.'), B('‏`label:has(:checked) { … }`.', '`label:has(:checked) { … }`.')],
      `label {
  padding: 8px 12px;
  border: 1px solid gray;
}
label:has(:checked) {
  background: #704214;
  color: white;
}`, { html: `<label><input type="radio" name="g" checked> Whole</label>
<label><input type="radio" name="g"> Fine</label>`, h: 90 })
  ],
  code: [
    C(B('بداية ملف style.css', 'The start of a style.css'), `/* index.html, in the head:  <link rel="stylesheet" href="style.css"> */

/* kinds: how the plain elements look everywhere */
body { color: #2b2118; background: #fffdf9; }
h1, h2, h3 { color: #704214; }
a { color: #234f3b; }

/* classes: the parts of this site */
.card { border: 1px solid #d9c9b6; }
.price { font-weight: bold; }
.price.sold-out { text-decoration: line-through; }

/* states: the keyboard gets what the mouse gets */
.button:hover,
.button:focus-visible { background: #53300f; }
input:user-invalid { border-color: #b3261e; }

/* order */
tbody tr:nth-child(even) { background: #f3e9dc; }`, { show: 1, lang: 'css' })
  ],
  words: [
    W('CSS', 'لغة شكل الصفحة', 'the language that says how a page looks', 'The CSS is in a file of its own.'),
    W('selector', 'محدِّد: على من تقع القاعدة', 'the part of a rule that says which elements it is for', 'The selector was too long and broke.'),
    W('declaration', 'تصريح: خاصية وقيمتها', 'one property with its value', 'One declaration has no semicolon.'),
    W('stylesheet', 'ملف الأنماط', 'a file with CSS rules', 'All pages share one stylesheet.'),
    W('descendant', 'عنصر في داخل آخر، بأي عمق', 'an element anywhere inside another', 'A space chooses a descendant.'),
    W('pseudo-class', 'حالة أو ترتيب بعد نقطتين', 'a state or an order, written after a colon', 'The pseudo-class hover does nothing on a phone.')
  ],
  read: [
    R('MDN: CSS styling basics', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics', 'بداية CSS بالترتيب، مع تدريبات بعد كل درس.', 'The start of CSS in order, with tasks after each lesson.'),
    R('MDN: CSS selectors', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors', 'مرجع كل المحدِّدات. ارجع إليه ولا تحفظه.', 'All the selectors. Come back to it, and do not learn it by heart.')
  ],
  challenge: B('خذ صفحة الأسبوع الماضي، وأضف `style.css` فيه عشر قواعد فقط، **بلا أي صنف جديد في HTML**: بالنوع، وبالمكان، وبالحالة. كم استطعت أن تغيّر؟',
        'Take the page of last week and add a `style.css` with only ten rules, and **no new class in the HTML**: by kind, by place and by state. How much could you change?'),
  quiz: [
    T(B('اكتب محدِّداً يختار كل ما عليه `class="price"`.', 'Write a selector for everything with `class="price"`.'), ['.price'], B('النقطة للصنف، و`#` للـ`id`، وبلا علامة للنوع.', 'A dot is for a class, a `#` for an `id`, and no sign for a kind.'), {}),
    T(B('كم عنصراً يختار `ul > li` هنا؟\n\n```html\n<ul>\n  <li>Coffee</li>\n  <li>Gifts\n    <ol><li>Box</li></ol>\n  </li>\n</ul>\n```', 'How many elements does `ul > li` choose here?\n\n```html\n<ul>\n  <li>Coffee</li>\n  <li>Gifts\n    <ol><li>Box</li></ol>\n  </li>\n</ul>\n```'), ['2', 'two'], B('‏`Box` ابن لـ`ol`، فلا يدخل. ولو كتبت `ul li` لصارت ثلاثة.', '`Box` is a child of the `ol`, so it is not among them. With `ul li` there would be three.'), {}),
    T(B('اكتب الحالة (مع النقطتين) التي تعمل حين يصل التركيز إلى الرابط بلوحة المفاتيح.', 'Write the state (with its colon) that works when the focus comes to a link with the keyboard.'), [':focus-visible'], B('تظهر لمن يستخدم اللوحة، فاكتبها مع كل `:hover`.', 'It shows for those who use the keyboard, so write it with each `:hover`.'), {}),
    Q(B('كتبت `colour: red;` ولم يتغير شيء. ماذا يفعل المتصفح بهذا السطر؟', 'You wrote `colour: red;` and nothing changed. What does the browser do with that line?'), [
      B('يتجاوزه بلا كلمة ويكمل', 'passes over it and goes on'),
      B('يوقف الملف كله عنده', 'stops the whole file there'),
      B('يكتب خطأ في الصفحة', 'writes an error on the page'),
      B('يصححه إلى أقرب خاصية', 'turns it into the nearest property')
    ], B('ولهذا تفتح `Styles` في F12: السطر المرفوض مشطوب هناك.', 'That is why you open `Styles` in F12: the refused line is crossed out there.')),
    Q(B('نسيت `;` في آخر سطر من ثلاثة أسطر في الوسط. ماذا يضيع؟', 'You forgot the `;` of a line in the middle of a rule. What is lost?'), [
      B('ذلك السطر والذي بعده', 'that line and the next one'),
      B('ذلك السطر وحده فقط', 'only that line and no other'),
      B('القاعدة كلها من أولها', 'the whole rule from its start'),
      B('لا شيء، فهي غير لازمة', 'nothing, it is not needed')
    ], B('يقرؤهما المتصفح سطراً واحداً لا معنى له. وهي غير لازمة في السطر الأخير فقط.', 'The browser reads the two as one line without a meaning. It is only not needed on the last line.')),
    Q(B('أي اسم أفضل لصنف رسالة الخطأ؟', 'Which is the best name for the class of an error message?'), [
      '`.error`',
      '`.red-text`',
      '`.Box_2`',
      '`.p-right`'
    ], B('يقول ما هو. واللون والمكان قد يتغيران ويبقى الاسم صادقاً.', 'It says what it is. Colour and place may change, and the name stays true.')),
    Q(B('ما الفرق بين `.card.new` و`.card .new`؟', 'What is the difference between `.card.new` and `.card .new`?'), [
      B('الأول عنصر واحد بصنفين، والثاني عنصر داخل آخر', 'the first is one element with both, the second is one inside another'),
      B('لا فرق، فالمسافات لا تهم في CSS أبداً مهما كان مكانها', 'there is none, as spaces never matter in CSS, wherever they are written'),
      B('الأول يختار البطاقات كلها، والثاني يختار الجديدة منها فقط لا غير', 'the first chooses all of the cards, and the second only those which are new'),
      B('الثاني خطأ، فيتجاوزه المتصفح', 'the second is wrong, and is passed over')
    ], B('المسافة معناها «في داخله». وهي من أكثر أسباب «لماذا لا يعمل؟».', 'A space means “inside it”. It is one of the most common reasons for “why does it not work?”.')),
    Q(B('لون المتجر مكتوب بـ`style="…"` على أربعين عنصراً. ما المشكلة؟', 'The shop\'s colour is written with `style="…"` on forty elements. What is the problem?'), [
      B('تغييره يحتاج إلى أربعين تعديلاً', 'a change of it takes forty edits'),
      B('لا يعمل إلا في الصفحة الأولى', 'it only works on the first page'),
      B('يمنع الصفحة من الظهور', 'it keeps the page from showing'),
      B('لا يظهر على الهاتف', 'it does not show on a phone')
    ], B('في الملف سطر واحد. وما على العنصر يغلب الملف، فيبقى قديماً.', 'In the file it is one line. And what is on the element wins over the file, so it stays old.')),
    O(B('غيّرت `style.css` ولا شيء تغير. رتّب الفحص من الأسهل:', 'You changed `style.css` and nothing happened. Put the checks in order, the easiest first.'), [
      B('أحدّث الصفحة بـCtrl+F5', 'I load the page with Ctrl+F5'),
      B('أرى هل وصل الملف في `Network`', 'I see in `Network` if the file came'),
      B('أرى هل السطر مشطوب في `Styles`', 'I see in `Styles` if the line is crossed out'),
      B('أقارن المحدِّد بما في HTML', 'I compare the selector with the HTML')
    ], B('أولاً هل الملف الجديد عندي، ثم هل فُهم السطر، ثم هل يصيب العنصر.', 'First: do I have the new file? Then: was the line understood? And then: does it reach the element?'))
  ]
};
