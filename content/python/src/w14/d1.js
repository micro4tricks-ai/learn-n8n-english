// Python week 14, day 1 — the structure of a page: skeleton, text and lists, links and images, tags with meaning, and how a browser forgives mistakes.
// Checked 2026-12-29: the examples have no parse errors (parse5), the previews were seen in Chromium, the Python examples ran on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بناء صفحة HTML', 'How an HTML page is built'),
  goal: B('تكتب صفحة كاملة بعناوين وقوائم وروابط وصور، وتختار لكل جزء الوسم الذي يصف معناه، وتجد الأخطاء التي يخفيها المتصفح عنك.',
    'Write a complete page with headings, lists, links and images, choose for each part the tag that says what it means, and find the mistakes that a browser hides from you.'),
  learn: [
    L(B('هيكل الصفحة', 'The skeleton of a page'),
      B('ملف HTML نص عادي امتداده `.html`. تكتبه في محرر الكود، وتفتحه في المتصفح بنقرتين.\n\nيتكون من **وسوم** (tags): وسم يفتح `<p>` ووسم يغلق `</p>`، وبينهما المحتوى. والوسم قد يحمل **خصائص** (attributes) داخل وسم الفتح، مثل `lang="en"`.\n\n- `<!doctype html>` أول سطر دائماً. دونه يعرض المتصفح الصفحة بقواعد قديمة.\n- `<html lang="en">` يحوي كل شيء. و`lang` لغة الصفحة، يستعملها قارئ الشاشة والمترجم.\n- `<head>` معلومات عن الصفحة، ولا تظهر فيها: الترميز والعنوان والتنسيق.\n- `<body>` ما يراه الزائر.\n\nوفي `<head>` ثلاثة أسطر لا تستغني عنها:\n\n1. `charset="utf-8"`، ودونه قد تظهر العربية رموزاً غريبة.\n2. `viewport`، ودونه يعرض الهاتف الصفحة مصغرة كأنها شاشة حاسوب.\n3. `<title>`، وهو اسم التبويب، واسم الصفحة في نتائج البحث.\n\nاضغط زر العرض لترى الصفحة تحت الكود.',
        'An HTML file is plain text whose name ends in `.html`. You write it in your code editor, and open it in the browser with a double click.\n\nIt is made of **tags**: one that opens, `<p>`, and one that closes, `</p>`, with the content in between. A tag may carry **attributes** inside its opening part, such as `lang="en"`.\n\n- `<!doctype html>` is always the first line. Without it the browser shows the page by very old rules.\n- `<html lang="en">` holds everything. `lang` is the language of the page, which screen readers and translators use.\n- `<head>` is information about the page and is not shown in it: encoding, title, styles.\n- `<body>` is what the visitor sees.\n\nThree lines in the `<head>` that you should never leave out:\n\n1. `charset="utf-8"`: without it Arabic may show as strange symbols.\n2. `viewport`: without it a phone shows the page shrunk, as if on a computer screen.\n3. `<title>`: the name of the tab, and of the page in search results.\n\nPress the preview button to see the page under the code.'),
      `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sales report</title>
</head>
<body>
  <h1>Sales report, September</h1>
  <p>The total is <strong>24,591 SAR</strong>, 12% more than in August.</p>
  <p>Prepared by the reports program at 08:00.</p>
</body>
</html>`,
      B('حفظ الملف باسم `report.html.txt`، لأن Windows يخفي الامتداد. إذا فتح المتصفح الكود بدل الصفحة، فهذا هو السبب غالباً.', 'Saving the file as `report.html.txt`, as Windows hides the ending. If the browser shows the code and not the page, this is mostly why.'),
      { run: 'html' }),
    L(B('النص والقوائم', 'Text and lists'),
      B('- `<h1>` إلى `<h6>` عناوين. واحد `<h1>` في الصفحة، ثم `<h2>` للأقسام، ثم `<h3>` داخلها. لا تقفز درجة لأن شكلها أعجبك: الحجم عمل CSS.\n- `<p>` فقرة.\n- `<strong>` كلام مهم، و`<em>` تأكيد.\n- `<ul>` قائمة نقاط، و`<ol>` قائمة مرقمة، وكل عنصر فيهما `<li>`.\n- `<br>` سطر جديد داخل الفقرة نفسها، كعنوان بريدي. وليس له وسم إغلاق.\n\n**المتصفح لا يهتم بالمسافات والأسطر.** عشر مسافات تظهر مسافة واحدة، والسطر الجديد في الكود يظهر مسافة.\n\n**ثلاثة رموز لها معنى في HTML**، فلا تكتبها في النص كما هي:\n\n| تريد | تكتب |\n|---|---|\n| `<` | `&lt;` |\n| `>` | `&gt;` |\n| `&` | `&amp;` |\n\nبايثون تفعل ذلك عنك بـ `html.escape`، وهي قلب اليوم الخامس.',
        '- `<h1>` to `<h6>` are headings. One `<h1>` for the page, then `<h2>` for the sections, then `<h3>` inside them. Do not jump a level because you like its look: size is the work of CSS.\n- `<p>` is a paragraph.\n- `<strong>` is for what matters, and `<em>` for stress.\n- `<ul>` is a list with bullets and `<ol>` a numbered one; each item in them is a `<li>`.\n- `<br>` is a new line inside the same paragraph, as in a postal address. It has no closing tag.\n\n**The browser does not care about spaces and lines.** Ten spaces show as one, and a new line in the code shows as a space.\n\n**Three signs have a meaning in HTML**, so you do not write them in text as they are:\n\n| you want | you write |\n|---|---|\n| `<` | `&lt;` |\n| `>` | `&gt;` |\n| `&` | `&amp;` |\n\nPython does it for you with `html.escape`, the heart of day 5.'),
      `<h1>Daily report</h1>

<h2>Top products</h2>
<ol>
  <li>Backpack, 650.00 SAR</li>
  <li>Notebook, 445.00 SAR</li>
  <li>Pen, 130.00 SAR</li>
</ol>

<h2>To do</h2>
<ul>
  <li>Order more pens: stock &lt; 10</li>
  <li>Call <strong>Hassan &amp; Sons</strong> about the late delivery</li>
</ul>

<p>These      spaces
and this new line
show as one space each.</p>

<p>Precise Office Supplies<br>King Fahd Road<br>Riyadh</p>`,
      B('`<br><br><br>` لصنع فراغ بين الفقرات. الفراغ عمل `margin` في CSS، وستتعلمه في اليوم الثالث.', 'Writing `<br><br><br>` to make space between paragraphs. Space is the work of `margin` in CSS, which comes on day 3.'),
      { run: 'html' }),
    L(B('الروابط والصور والمسارات', 'Links, images and paths'),
      B('`<a href="...">النص</a>` رابط. وما يوضع في `href`:\n\n| القيمة | تأخذك إلى |\n|---|---|\n| `https://example.com/a` | موقع آخر |\n| `details.html` | ملف في المجلد نفسه |\n| `img/logo.png` | مجلد داخل مجلد الصفحة |\n| `../index.html` | المجلد الأعلى |\n| `/about` | من جذر الموقع |\n| `#cities` | العنصر الذي له `id="cities"` في الصفحة نفسها |\n| `mailto:...` و`tel:+966...` | البريد والهاتف |\n\n`<img src="..." alt="...">` صورة، وليس لها وسم إغلاق:\n\n- `alt` وصف قصير يُقرأ لمن لا يرى الصورة، ويظهر إذا لم تُحمّل. والصورة التي هي زينة فقط لها `alt=""` فارغ، لا `alt` محذوف.\n- `width` و`height` يحجزان مكان الصورة، فلا يقفز النص عندما تصل.\n\n**نص الرابط يصف ما وراءه:** «تقرير سبتمبر» لا «اضغط هنا»، لأن قارئ الشاشة يسرد الروابط وحدها.',
        '`<a href="...">text</a>` is a link. What goes in `href`:\n\n| the value | takes you to |\n|---|---|\n| `https://example.com/a` | another site |\n| `details.html` | a file in the same folder |\n| `img/logo.png` | a folder inside the folder of the page |\n| `../index.html` | the folder above |\n| `/about` | from the root of the site |\n| `#cities` | the element with `id="cities"` in the same page |\n| `mailto:...` and `tel:+966...` | mail and phone |\n\n`<img src="..." alt="...">` is an image, with no closing tag:\n\n- `alt` is a short description: it is read out to those who cannot see the image, and shows if the image does not load. An image that is only decoration has an empty `alt=""`, not a missing one.\n- `width` and `height` keep the place of the image, so the text does not jump when it arrives.\n\n**The text of a link says what is behind it:** “the September report” and not “click here”, as a screen reader lists the links on their own.'),
      `<p>Jump to <a href="#cities">the cities</a>, or read
<a href="https://example.com/report">the full report</a>.</p>

<p><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 6'%3E%3Crect width='3' height='6' x='1' fill='%233f8f63'/%3E%3Crect width='3' height='3' x='5' y='3' fill='%23c98b2b'/%3E%3C/svg%3E"
  alt="Bar chart: Riyadh sells twice as much as Jeddah" width="240" height="120"></p>

<p><img src="img/missing.png" alt="This text shows when the image cannot be loaded" width="240" height="40"></p>

<h2 id="cities">Cities</h2>
<p>Riyadh, Jeddah, Abha.</p>
<p>Questions: <a href="tel:+966500000000">050 000 0000</a></p>`,
      B('مسار من جهازك مثل `C:\\Users\\Sara\\logo.png` في `src`. يعمل عندك وحدك، ويختفي عند كل من ترسل إليه الصفحة. ضع الصورة بجانب الصفحة واكتب مساراً نسبياً.', 'A path of your own computer such as `C:\\Users\\Sara\\logo.png` in `src`. It works for you alone, and is missing for everybody you send the page to. Put the image next to the page and write a relative path.'),
      { run: 'html' }),
    L(B('وسوم لها معنى', 'Tags with a meaning'),
      B('`<div>` صندوق بلا معنى، و`<span>` مثله داخل السطر. تستعملهما للتنسيق فقط، عندما لا يوجد وسم يصف المحتوى:\n\n| الوسم | ما فيه |\n|---|---|\n| `<header>` | رأس الصفحة أو القسم |\n| `<nav>` | روابط التنقل |\n| `<main>` | المحتوى الأساسي، واحد في الصفحة |\n| `<section>` | قسم له عنوان |\n| `<article>` | قطعة تُفهم وحدها: منتج أو خبر |\n| `<aside>` | كلام جانبي |\n| `<footer>` | الذيل |\n| `<button>` | شيء يُضغط ليفعل، لا لينقل إلى صفحة |\n| `<time datetime="2026-09-30">` | تاريخ يفهمه البرنامج |\n\nشكل الصفحة لا يتغير بها، فلماذا تهتم؟\n\n- قارئ الشاشة يقفز بها إلى المحتوى مباشرة.\n- برنامجك في الأسبوع 16 يجد المحتوى بها بسهولة.\n- وأنت تقرأ الكود بعد شهر فتفهمه.\n\nالزر `<div>` لا يعمل بلوحة المفاتيح. والزر `<button>` يعمل بها دون أي جهد.',
        'A `<div>` is a box with no meaning, and a `<span>` the same inside a line. You use them for styling only, when no tag says what the content is:\n\n| the tag | what it holds |\n|---|---|\n| `<header>` | the top of a page or section |\n| `<nav>` | the links to move around |\n| `<main>` | the main content, one for the page |\n| `<section>` | a part that has a heading |\n| `<article>` | a piece that stands alone: a product, a news item |\n| `<aside>` | something said on the side |\n| `<footer>` | the bottom |\n| `<button>` | something you press to act, not to go to a page |\n| `<time datetime="2026-09-30">` | a date that a program understands |\n\nThey do not change the look of the page, so why care?\n\n- A screen reader jumps with them straight to the content.\n- Your program of week 16 finds the content with them easily.\n- And you understand the code when you read it a month later.\n\nA button made of a `<div>` does not work with the keyboard. A `<button>` does, with no effort.'),
      `<header>
  <h1>Office Supplies</h1>
  <nav><a href="#products">Products</a> <a href="#contact">Contact</a></nav>
</header>

<main>
  <section id="products">
    <h2>Products</h2>
    <article>
      <h3>Backpack</h3>
      <p>Grey, 20 litres. <strong>130.00 SAR</strong></p>
    </article>
    <article>
      <h3>Notebook</h3>
      <p>200 pages. <strong>12.50 SAR</strong></p>
    </article>
  </section>
  <aside>Free delivery in Riyadh above 300 SAR.</aside>
</main>

<footer id="contact">
  Last change: <time datetime="2026-09-30">30 September 2026</time>
</footer>`,
      B('`<section>` لكل صندوق بدل `<div>`. القسم له عنوان؛ وإذا لم تجد له عنواناً فهو `<div>`.', 'A `<section>` for each box in place of a `<div>`. A section has a heading; if you find none for it, it is a `<div>`.'),
      { run: 'html' }),
    L(B('المتصفح لا يشتكي', 'The browser does not complain'),
      B('نسيت `</p>`؟ وضعت `<li>` خارج القائمة؟ كررت `id`؟ المتصفح يعرض شيئاً دائماً، ويصلح ما يستطيع بطريقته. فقد تراها سليمة، ثم تنكسر عندما تضيف التنسيق.\n\nثلاث طرق لتعرف:\n\n1. **أدوات المطور** (F12)، تبويب Elements: يعرض الصفحة كما فهمها المتصفح، لا كما كتبتها.\n2. **فاحص W3C** في `validator.w3.org`: تلصق فيه الكود فيخبرك برقم السطر. لا تلصق فيه بيانات عملاء.\n3. **برنامجك:** `html.parser` في بايثون يمر على الوسوم واحداً واحداً، ويكفي لفحص صفحاتك أنت.\n\nالمثال يكتب صنفاً من `HTMLParser`: تنادي المكتبة `handle_starttag` مع كل وسم يفتح، ومعه خصائصه أزواجاً. (الأصناف درس الأسبوع 17، ويكفي الآن أن تغير ما داخل الدالة.)',
        'You forgot a `</p>`? You put a `<li>` outside its list? You used an `id` twice? The browser always shows something, and repairs what it can in its own way. So it may look right, and then break when you add styles.\n\nThree ways to know:\n\n1. **The developer tools** (F12), Elements tab: they show the page as the browser understood it, not as you wrote it.\n2. **The W3C checker** at `validator.w3.org`: you paste your code and it tells you the line. Do not paste customer data in it.\n3. **Your own program:** `html.parser` of Python goes over the tags one by one, and is enough to check pages of your own.\n\nThe example writes a class based on `HTMLParser`: the library calls `handle_starttag` for each tag that opens, with its attributes as pairs. (Classes are the lesson of week 17; for now it is enough to change what is inside the method.)'),
      `from html.parser import HTMLParser

PAGE = """<html><body>
<h1>Report</h1>
<h3>Cities</h3>
<img src="a.png">
<img src="line.png" alt="">
<p id="total">10</p><p id="total">20</p>
</body></html>"""


class Checker(HTMLParser):
    def __init__(self):
        super().__init__()
        self.problems, self.ids, self.level = [], set(), 0

    def handle_starttag(self, tag, attrs):
        line, a = self.getpos()[0], dict(attrs)
        if tag == "html" and "lang" not in a:
            self.problems.append(f"line {line}: <html> has no lang")
        if tag == "img" and "alt" not in a:
            self.problems.append(f"line {line}: image {a.get('src')} has no alt")
        if "id" in a:
            if a["id"] in self.ids:
                self.problems.append(f"line {line}: the id {a['id']} is used twice")
            self.ids.add(a["id"])
        if tag in ("h1", "h2", "h3", "h4"):
            if int(tag[1]) > self.level + 1:
                self.problems.append(f"line {line}: h{self.level} is followed by {tag}")
            self.level = int(tag[1])


checker = Checker()
checker.feed(PAGE)
print("\\n".join(checker.problems) or "no problems")`,
      B('أن تصدق عينك وحدها. الصفحة التي تعمل في متصفحك وفيها وسم غير مغلق قد تظهر بشكل آخر عندما يتغير ما بعده.', 'Trusting your eye alone. A page that works in your browser with an unclosed tag may show in another way when what follows it changes.'),
      { run: 1 })
  ],
  practice: [
    P('أنشئ مجلداً `site`، وفيه `index.html` بالهيكل الكامل وعنوان وفقرتين. افتحه في المتصفح بنقرتين.', 'Make a folder `site` with an `index.html` that has the full skeleton, a heading and two paragraphs. Open it in the browser with a double click.',
      'الصفحة، والعنوان من `<title>` على التبويب.', 'The page, with the title from `<title>` on the tab.'),
    P('احذف سطر `charset`، واكتب كلمة عربية في الصفحة، واحفظ وحدّث.', 'Delete the `charset` line, write a word in Arabic in the page, save and reload.',
      'قد تظهر الكلمة رموزاً غريبة، وقد يخمن المتصفح الترميز فتظهر سليمة. وهذا سبب أن تكتبه: لا تترك الأمر للتخمين.', 'The word may show as strange symbols, or the browser may guess the encoding and show it right. This is why you write it: do not leave it to a guess.'),
    P('أضف صفحة `products.html` في مجلد `shop` داخل `site`، ورابطاً من كل صفحة إلى الأخرى.', 'Add a page `products.html` in a folder `shop` inside `site`, with a link from each page to the other.',
      'الأول `shop/products.html`، والثاني `../index.html`. ويعملان في الاتجاهين.', 'The first is `shop/products.html`, the second `../index.html`. They work both ways.'),
    P('أضف صورة من جهازك بجانب الصفحة، ثم غيّر اسم ملفها وحدّث.', 'Add an image of yours next to the page, then change the name of its file and reload.',
      'نص `alt` مكان الصورة. إذا لم يصف الصورة فاكتبه من جديد.', 'The `alt` text in place of the image. If it does not describe the image, write it again.'),
    P('اكتب `<ul><li>Pens<li>Paper</ul>` دون إغلاق `<li>`، وافتح F12 ثم Elements.', 'Write `<ul><li>Pens<li>Paper</ul>` without closing the `<li>`, and open F12, then Elements.',
      'المتصفح أغلقهما بنفسه: `<li>Pens</li><li>Paper</li>`.', 'The browser closed them itself: `<li>Pens</li><li>Paper</li>`.'),
    P('مرّر صفحتك على الصنف `Checker` من الدرس الخامس، ثم على `validator.w3.org`، وأصلح ما يظهر.', 'Pass your page through the class `Checker` of lesson 5, then through `validator.w3.org`, and fix what shows up.',
      '`no problems` من برنامجك، و`Document checking completed. No errors or warnings to show.` من الفاحص.', '`no problems` from your program, and `Document checking completed. No errors or warnings to show.` from the checker.')
  ],
  drills: [
    D(B('اكتب في المتغير `card` كود HTML لمنتج واحد: `<article>` فيه عنوان `<h3>` نصه `Backpack`، وصورة `src="bag.png"` لها وصف `alt` غير فارغ، وفقرة فيها السعر داخل `<strong>` هكذا: `130.00 SAR`.', 'Write in the variable `card` the HTML of one product: an `<article>` with a heading `<h3>` whose text is `Backpack`, an image with `src="bag.png"` and an `alt` that is not empty, and a paragraph with the price inside a `<strong>`, like this: `130.00 SAR`.'),
      'card = """\n<div>Backpack</div>\n"""\n',
      { test: 'from html.parser import HTMLParser as _H\nclass _P(_H):\n    def __init__(s): super().__init__(); s.stack, s.seen, s.text, s.bad = [], {}, {}, []\n    def handle_starttag(s, t, a):\n        s.seen.setdefault(t, []).append((list(s.stack), dict(a)))\n        if t not in ("img", "br"): s.stack.append(t)\n    def handle_endtag(s, t):\n        if s.stack and s.stack[-1] == t: s.stack.pop()\n        else: s.bad.append(t)\n    def handle_data(s, d):\n        if d.strip() and s.stack: s.text.setdefault(s.stack[-1], []).append(d.strip())\np = _P(); p.feed(card)\nassert not p.bad and not p.stack, f"a tag is not closed in the right order: {p.bad or p.stack}"\nfor t in ("article", "h3", "img", "p", "strong"):\n    assert len(p.seen.get(t, [])) == 1, f"one <{t}> is needed"\n    assert t == "article" or p.seen[t][0][0][0] == "article", f"<{t}> goes inside the article"\nassert p.text.get("h3") == ["Backpack"], "the text of the h3"\nassert p.seen["img"][0][1].get("src") == "bag.png" and (p.seen["img"][0][1].get("alt") or "").strip(), "src and alt of the image"\nassert "p" in p.seen["strong"][0][0] and p.text.get("strong") == ["130.00 SAR"], "the price is in a strong inside the paragraph"' },
      [B('كل وسم يُفتح يُغلق داخل ما فتحه، إلا `<img>`.', 'Each tag that opens closes inside the one that holds it, except `<img>`.'), B('`<p><strong>130.00 SAR</strong></p>`', '`<p><strong>130.00 SAR</strong></p>`')],
      'card = """\n<article>\n  <h3>Backpack</h3>\n  <img src="bag.png" alt="Grey backpack with two pockets">\n  <p><strong>130.00 SAR</strong></p>\n</article>\n"""\n'),
    D(B('اكتب `page(title, body, lang="en")`: تعيد صفحة كاملة تبدأ بـ `<!doctype html>`، وفيها `lang` و`charset` و`viewport` و`<title>`، و`body` كما هو داخل `<body>`. وإذا كانت اللغة `"ar"` فأضف `dir="rtl"` إلى `<html>`.', 'Write `page(title, body, lang="en")`: it returns a complete page that starts with `<!doctype html>` and has the `lang`, `charset`, `viewport` and `<title>`, with `body` as it is inside the `<body>`. If the language is `"ar"`, add `dir="rtl"` to the `<html>`.'),
      'def page(title, body, lang="en"):\n    return f"<h1>{title}</h1>{body}"\n',
      { test: 'from html.parser import HTMLParser as _H\nclass _P(_H):\n    def __init__(s): super().__init__(); s.t = {}; s.metas = []; s.stack = []; s.title = ""\n    def handle_starttag(s, t, a):\n        s.t[t] = dict(a)\n        if t == "meta": s.metas.append(dict(a))\n        else: s.stack.append(t)\n    def handle_endtag(s, t): assert s.stack.pop() == t, f"</{t}> closes the wrong tag"\n    def handle_data(s, d):\n        if s.stack and s.stack[-1] == "title": s.title += d\nfor lang in ("en", "ar"):\n    out = page("Report", "<p>Hi</p>", lang)\n    assert out.startswith("<!doctype html>"), "the first line"\n    p = _P(); p.feed(out)\n    assert not p.stack, f"not closed: {p.stack}"\n    assert p.t["html"].get("lang") == lang, "lang"\n    assert p.t["html"].get("dir") == ("rtl" if lang == "ar" else None), "dir"\n    assert any((m.get("charset") or "").lower() == "utf-8" for m in p.metas), "charset"\n    assert any(m.get("name") == "viewport" and "width=device-width" in m.get("content", "") for m in p.metas), "viewport"\n    assert p.title == "Report" and "<body>" in out and "<p>Hi</p>" in out.split("<body>")[1], "title and body"' },
      [B('ابدأ من هيكل الدرس الأول، واجعله نصاً `f"""..."""`.', 'Start from the skeleton of lesson 1, and make it an `f"""..."""` text.'), B('`direction = \' dir="rtl"\' if lang == "ar" else ""`', '`direction = \' dir="rtl"\' if lang == "ar" else ""`')],
      'def page(title, body, lang="en"):\n    direction = \' dir="rtl"\' if lang == "ar" else ""\n    return f"""<!doctype html>\n<html lang="{lang}"{direction}>\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>{title}</title>\n</head>\n<body>\n{body}\n</body>\n</html>"""\n'),
    D(B('اكتب `check_headings(levels)`: تأخذ درجات العناوين بترتيبها مثل `[1, 2, 3, 2]`، وتعيد قائمة رسائل: `"no h1"` إذا لم يوجد، و`"2 h1"` إذا زاد على واحد (بعدده)، و`"h1 then h3"` لكل قفزة إلى أسفل بأكثر من درجة. والرجوع إلى أعلى مسموح دائماً.', 'Write `check_headings(levels)`: it takes the levels of the headings in order, such as `[1, 2, 3, 2]`, and returns a list of messages: `"no h1"` if there is none, `"2 h1"` if there is more than one (with their number), and `"h1 then h3"` for each jump down by more than one level. Going back up is always allowed.'),
      'def check_headings(levels):\n    return []\n',
      { test: 'assert check_headings([1, 2, 3, 2, 3, 3, 2]) == []\nassert check_headings([1, 3, 2, 4]) == ["h1 then h3", "h2 then h4"], str(check_headings([1, 3, 2, 4]))\nassert check_headings([2, 3]) == ["no h1"] and check_headings([]) == ["no h1"]\nassert check_headings([1, 2, 1]) == ["2 h1"]\nassert check_headings([1, 2, 3, 4, 2]) == []' },
      [B('`levels.count(1)` للأول.', '`levels.count(1)` for the first part.'), B('`for a, b in zip(levels, levels[1:])`', '`for a, b in zip(levels, levels[1:])`')],
      'def check_headings(levels):\n    ones = levels.count(1)\n    problems = [] if ones == 1 else ["no h1" if ones == 0 else f"{ones} h1"]\n    return problems + [f"h{a} then h{b}" for a, b in zip(levels, levels[1:]) if b > a + 1]\n'),
    D(B('اكتب `target(page, href)`: مسار الصفحة من جذر الموقع مثل `"shop/products.html"`، وقيمة `href`. أعد الملف الذي يفتحه الرابط، مثل `"index.html"` لـ `../index.html`. الرابط الذي يبدأ بـ `/` من الجذر. والذي يبدأ بـ `#` يعيد الصفحة نفسها. وما فيه `://` أو يبدأ بـ `mailto:` أو `tel:` يعيد `None`.', 'Write `target(page, href)`: the path of the page from the root of the site, such as `"shop/products.html"`, and the value of an `href`. Return the file that the link opens, such as `"index.html"` for `../index.html`. A link that starts with `/` goes from the root. One that starts with `#` returns the page itself. What has a `://`, or starts with `mailto:` or `tel:`, returns `None`.'),
      'def target(page, href):\n    return href\n',
      { test: 'for page, href, want in [("shop/products.html", "../index.html", "index.html"), ("shop/products.html", "bag.html", "shop/bag.html"), ("index.html", "shop/bag.html", "shop/bag.html"), ("a/b/c.html", "../../x.html", "x.html"), ("a/b/c.html", "/x.html", "x.html"), ("a/b.html", "#top", "a/b.html"), ("a/b.html", "c.html#top", "a/c.html"), ("a/b.html", "https://example.com/", None), ("a/b.html", "mailto:a@b.co", None), ("a/b.html", "tel:+966500000000", None)]:\n    got = target(page, href)\n    assert got == want, f"{page} + {href}: got {got}, not {want}"' },
      [B('ما بعد `#` لا يغير الملف: `href.split("#")[0]`.', 'What follows the `#` does not change the file: `href.split("#")[0]`.'), B('`posixpath.normpath(posixpath.join(posixpath.dirname(page), path))` تحسب `..`، وتعمل بـ `/` على كل نظام.', '`posixpath.normpath(posixpath.join(posixpath.dirname(page), path))` works out the `..`, and uses `/` on every system.')],
      'import posixpath\n\ndef target(page, href):\n    if "://" in href or href.startswith(("mailto:", "tel:")):\n        return None\n    path = href.split("#")[0]\n    if not path:\n        return page\n    if path.startswith("/"):\n        return path.lstrip("/")\n    return posixpath.normpath(posixpath.join(posixpath.dirname(page), path))\n'),
    D(B('اكتب الصنف `Links(HTMLParser)`: بعد `feed` تكون `links` فيه قائمة أزواج `(href، النص)` لكل رابط، والنص بلا مسافات زائدة، ولو كان داخله وسم مثل `<b>`. والرابط الذي ليس له `href` لا يُحسب.', 'Write the class `Links(HTMLParser)`: after `feed`, its `links` is a list of pairs `(href, text)` for each link, with no extra spaces in the text, even if it has a tag such as `<b>` inside. A link with no `href` does not count.'),
      'from html.parser import HTMLParser\n\nclass Links(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.links = []\n\n    def handle_starttag(self, tag, attrs):\n        pass\n\n    def handle_data(self, data):\n        pass\n\n    def handle_endtag(self, tag):\n        pass\n',
      { test: 'x = Links()\nx.feed(\'<p>See <a href="a.html">the   <b>full</b>\\n report</a> or <a>nothing</a>, <a class="n" href="/b">B &amp; C</a></p>\')\nassert x.links == [("a.html", "the full report"), ("/b", "B & C")], str(x.links)\ny = Links(); y.feed("<p>no links</p>")\nassert y.links == []' },
      [B('احفظ `href` عند الفتح في `self.href`، واجمع النص، ثم أضف الزوج عند `</a>`.', 'Keep the `href` in `self.href` when the tag opens, gather the text, and add the pair at `</a>`.'), B('`" ".join(text.split())` تجمع كل المسافات والأسطر.', '`" ".join(text.split())` squeezes all the spaces and lines.')],
      'from html.parser import HTMLParser\n\nclass Links(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.links, self.href, self.text = [], None, ""\n\n    def handle_starttag(self, tag, attrs):\n        if tag == "a":\n            self.href, self.text = dict(attrs).get("href"), ""\n\n    def handle_data(self, data):\n        if self.href is not None:\n            self.text += data\n\n    def handle_endtag(self, tag):\n        if tag == "a" and self.href is not None:\n            self.links.append((self.href, " ".join(self.text.split())))\n            self.href = None\n')
  ],
  code: [
    C(B('قالب صفحة جاهز: انسخه أول كل صفحة', 'A ready page: copy it at the start of each one'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page title</title>
  <meta name="description" content="One sentence about the page, for search results">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Page title</h1>
    <nav aria-label="Main"><a href="index.html">Home</a> <a href="reports.html">Reports</a></nav>
  </header>
  <main>
    <section>
      <h2>Section</h2>
      <p>The content goes here.</p>
    </section>
  </main>
  <footer>Written by the reports program</footer>
</body>
</html>`, { lang: 'html' }),
    C(B('فهرس الصفحة: عناوينها بدرجاتها', 'The outline of a page: its headings with their levels'), `from html.parser import HTMLParser


class Outline(HTMLParser):
    """Gathers (level, text) of each heading; the text may have other tags inside."""
    def __init__(self):
        super().__init__()
        self.items, self.level = [], None

    def handle_starttag(self, tag, attrs):
        if len(tag) == 2 and tag[0] == "h" and tag[1] in "123456":
            self.level = int(tag[1])
            self.items.append([self.level, ""])

    def handle_data(self, data):
        if self.level:
            self.items[-1][1] += data

    def handle_endtag(self, tag):
        if self.level and tag == f"h{self.level}":
            self.level = None


page = """<h1>Office <em>Supplies</em></h1><p>Welcome</p>
<h2>Products</h2><h3>Pens &amp; ink</h3><h3>Paper</h3><h2>Contact</h2>"""

outline = Outline()
outline.feed(page)
for level, text in outline.items:
    print("  " * (level - 1) + text)`)
  ],
  words: [
    W('HTML', 'لغة تصف محتوى الصفحة وأجزاءها بوسوم', 'the language that describes the content of a page and its parts with tags', '<p>The total is 24,591 SAR.</p>'),
    W('tag', 'علامة بين قوسين تبدأ جزءاً من الصفحة أو تنهيه', 'a mark in angle brackets that starts or ends a part of a page', '<h1> opens, </h1> closes'),
    W('attribute', 'معلومة داخل وسم الفتح: اسم وقيمة', 'a piece of information inside an opening tag: a name and a value', 'alt="Bar chart" is an attribute of the image.'),
    W('semantic', 'يدل على معنى المحتوى، لا على شكله', 'saying what the content means, not how it looks', '<nav> is semantic, <div> is not.'),
    W('alt text', 'وصف مكتوب لصورة، لمن لا يراها', 'a written description of an image, for those who do not see it', 'The alt text says what the chart shows.'),
    W('doctype', 'السطر الأول الذي يطلب من المتصفح قواعد HTML الحديثة', 'the first line, which asks the browser for the modern rules of HTML', '<!doctype html>'),
    W('validator', 'أداة تفحص الكود بقواعد اللغة وتذكر الأخطاء', 'a tool that checks code by the rules of its language and lists the mistakes', 'The validator found an unclosed tag on line 12.')
  ],
  read: [
    R('MDN: Basic HTML syntax', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax', 'اقرأ قسم العنصر وأجزائه، وقسم الهيكل.', 'Read the part on an element and its pieces, and the part on the skeleton.'),
    R('Python: html.parser', 'https://docs.python.org/3/library/html.parser.html', 'الدوال التي تناديها المكتبة مع كل وسم ونص.', 'The methods that the library calls for each tag and text.')
  ],
  challenge: B('اكتب `site_check.py`: يأخذ مجلداً، ويمر على كل ملفات `.html` فيه، ويجد الروابط والصور النسبية التي تشير إلى ملفات غير موجودة، والصور دون `alt`، والصفحات دون `lang` أو `<title>`. الناتج سطر لكل مشكلة فيه الملف ورقم السطر، ورمز الخروج 1 إذا وجد شيئاً.',
    'Write `site_check.py`: it takes a folder, goes through all of its `.html` files, and finds relative links and images that point to missing files, images with no `alt`, and pages with no `lang` or `<title>`. The output is one line for each problem, with the file and the line number, and the exit code is 1 if it found anything.'),
  quiz: [
    Q(B('الصفحة تظهر صغيرة جداً على الهاتف، كأنها شاشة حاسوب مصغرة. ما الناقص؟', 'The page looks tiny on a phone, like a shrunken computer screen. What is missing?'), [B('سطر `viewport` في `<head>`', 'The `viewport` line in the `<head>`'), B('سطر `<!doctype html>` في الأول', 'The `<!doctype html>` line at the top'), B('خاصية `lang` في `<html>`', 'The `lang` attribute of the `<html>`'), B('وسم `<main>` حول المحتوى', 'A `<main>` around the content')], B('دون هذا السطر يفترض الهاتف أن الصفحة صُنعت لشاشة عريضة، فيصغرها.', 'Without that line the phone supposes that the page was made for a wide screen, and shrinks it.')),
    Q(B('أين يوضع ما يراه الزائر في الصفحة؟', 'Where does what the visitor sees go?'), ['<body>', '<head>', '<title>', '<meta>'], B('أما `<head>` فمعلومات عن الصفحة: الترميز والعنوان والتنسيق.', 'The `<head>` is information about the page: encoding, title and styles.')),
    Q(B('صورة خط رفيع للزينة فقط. ما الأصح؟', 'An image of a thin line, for decoration only. Which is right?'), ['alt=""', B('حذف `alt` من الصورة', 'Leaving `alt` out'), 'alt="image"', 'alt="line.png"'], B('الفارغ يقول لقارئ الشاشة: تجاوزها. أما المحذوف فقد يجعله يقرأ اسم الملف.', 'An empty one tells the screen reader to skip it. With a missing one it may read out the name of the file.')),
    Q(B('كتبت في الصفحة خمس مسافات بين كلمتين. ماذا يظهر؟', 'You wrote five spaces between two words in the page. What shows?'), [B('مسافة واحدة', 'One space'), B('خمس مسافات', 'Five spaces'), B('سطر جديد', 'A new line'), B('لا مسافة أبداً', 'No space at all')], B('المتصفح يجمع المسافات والأسطر في مسافة واحدة. والفراغ الأكبر عمل CSS.', 'The browser squeezes spaces and lines into one. More room is the work of CSS.')),
    Q(B('زر «احذف» في صفحتك. أي وسم؟', 'A “Delete” button in your page. Which tag?'), ['<button>', '<div>', '<a href="#">', '<span>'], B('يعمل بلوحة المفاتيح، ويعرفه قارئ الشاشة زراً. والرابط ينقل إلى مكان، ولا يفعل شيئاً.', 'It works with the keyboard, and a screen reader knows it as a button. A link takes you to a place, it does not act.')),
    Q(B('نسيت إغلاق وسم، والصفحة تبدو سليمة. لماذا تصلحه؟', 'You forgot to close a tag, and the page looks fine. Why fix it?'), [B('المتصفح خمّن، وقد يخمن غيره', 'The browser guessed, and may guess otherwise'), B('الصفحة لن تفتح في المرة القادمة', 'The page will not open the next time'), B('الوسم الناقص يبطئ الاتصال كثيراً', 'A missing tag slows the connection down'), B('المتصفح يحذف الملف الخاطئ', 'The browser deletes a wrong file')], B('الإصلاح التلقائي قد يضع ما بعده داخله، فينكسر الشكل عند أول تنسيق.', 'The automatic repair may put what follows inside it, and the look breaks with the first style.')),
    T(B('الصفحة `shop/products.html`، والملف `index.html` في الجذر. اكتب قيمة `href` النسبية.', 'The page is `shop/products.html`, and the file `index.html` is in the root. Write the relative value of `href`.'), ['../index.html'], B('`..` تعني المجلد الأعلى، وبعدها يأتي اسم الملف.', '`..` means the folder above, and then comes the name of the file.')),
    T(B('كيف تكتب العلامة `<` داخل نص الصفحة؟', 'How do you write the sign `<` inside the text of a page?'), ['&lt;', '&#60;'], B('من `less than`. ودونها يظن المتصفح أن وسماً بدأ.', 'From `less than`. Without it the browser thinks that a tag has begun.'), null, 'import html; print(html.escape("<"))'),
    O(B('رتّب أجزاء الصفحة من أول الملف.', 'Put the parts of a page in order from the top of the file.'), ['<!doctype html>', '<html lang="en">', '<head>', '<title>', '<body>', '<h1>'], B('المعلومات أولاً في `<head>`، ثم ما يظهر في `<body>`.', 'The information comes first in the `<head>`, and then what shows in the `<body>`.'))
  ]
};
