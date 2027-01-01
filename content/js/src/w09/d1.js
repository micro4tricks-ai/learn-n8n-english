// JavaScript week 9, day 1 — HTML from zero: elements, tags and attributes, the skeleton that every page needs, headings as an outline, text and special signs, and how a browser repairs a wrong page without telling you.
// Checked 2027-01-02 in Edge: what the browser makes of each wrong page is printed by the examples themselves.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أول صفحة: عناصر وهيكل', 'The first page: elements and a skeleton'),
  goal: B('تكتب صفحة كاملة من الصفر، وتعرف لماذا كل سطر في هيكلها، وترتب عناوينها كفهرس، وتكتشف ما أصلحه المتصفح من أخطائك دون أن يخبرك.',
        'Write a whole page from zero, know why each line of its skeleton is there, arrange its headings as an outline, and find out which of your mistakes the browser repaired without telling you.'),
  learn: [
    L(B('نص عليه علامات', 'A text with marks on it'),
      B('كل صفحة رأيتها في حياتك ملف نصي. ليس فيه سحر: كلام، وحوله علامات تقول ما هو كل جزء. هذه هي **HTML**.\n\n```html\n<a href="menu.html">See the menu</a>\n```\n\n- `<a>` و`</a>` **وسمان** (tags): الأول يفتح، والثاني فيه شرطة ويغلق.\n- ما بينهما هو **المحتوى**: الكلام الذي يراه الزائر.\n- `href="menu.html"` **خاصية** (attribute): معلومة إضافية، لها اسم وقيمة بين علامتي تنصيص.\n- والكل معاً **عنصر** (element).\n\nبعض العناصر لا محتوى لها، فلا تُغلق: `<img>` صورة، و`<br>` سطر جديد، و`<input>` حقل.\n\n**والعناصر تدخل بعضها في بعض** كالصناديق. والقاعدة: ما فُتح أخيراً يُغلق أولاً.\n\n```html\n<p>Only <strong>12</strong> left</p>   <!-- right -->\n<p>Only <strong>12</p></strong>        <!-- wrong -->\n```\n\n**لماذا نبدأ بـHTML ونحن نتعلم JavaScript؟** لأن كودك كان يتكلم حتى الآن مع الطرفية فقط. من هذا الشهر سيتكلم مع صفحة يراها الناس. والصفحة هي هذه العناصر.\n\nسترى اليوم صفحات بلا ألوان ولا ترتيب. هذا طبيعي: ‏HTML تقول **ما هو** الشيء، وCSS في الأسبوع القادم تقول **كيف يبدو**.',
        'Every page that you ever saw is a text file. There is no magic in it: words, and marks around them that say what each part is. That is **HTML**.\n\n```html\n<a href="menu.html">See the menu</a>\n```\n\n- `<a>` and `</a>` are **tags**: the first opens, and the second has a slash and closes.\n- What is between them is the **content**: the words that a visitor sees.\n- `href="menu.html"` is an **attribute**: an extra fact, with a name, and a value in quotes.\n- And all of it together is an **element**.\n\nSome elements have no content, so they are not closed: `<img>` is a picture, `<br>` a new line, and `<input>` a field.\n\n**And elements go inside each other**, like boxes. The rule: what was opened last is closed first.\n\n```html\n<p>Only <strong>12</strong> left</p>   <!-- right -->\n<p>Only <strong>12</p></strong>        <!-- wrong -->\n```\n\n**Why do we begin with HTML when we learn JavaScript?** Because until now your code only talked to a terminal. From this month on it talks to a page that people see. And these elements are the page.\n\nThe pages that you see today have no colours and no layout. That is as it should be: HTML says **what** a thing is, and next week CSS says **how it looks**.'),
      `<h1>Mokha Coffee</h1>
<p>We roast <strong>every Sunday</strong> in Olaya.</p>
<p>Only <em>12</em> bags of Yirgacheffe are left.<br>The next roast is on Sunday.</p>
<p><a href="menu.html">See the menu</a></p>

<script>
  const link = document.querySelector("a");
  console.log("tag:      ", link.tagName);
  console.log("content:  ", link.textContent);
  console.log("attribute:", link.getAttribute("href"));
</script>`,
      B('نسيت علامة التنصيص الثانية: `<a href="menu.html>See the menu</a>`. لا رسالة خطأ. يقرأ المتصفح كل ما يأتي على أنه جزء من العنوان حتى يجد علامة تنصيص أخرى، فيختفي نصف الصفحة. إذا اختفى شيء، فابحث **قبله** عن علامة ناقصة.', 'You forgot the second quote: `<a href="menu.html>See the menu</a>`. There is no error. The browser takes all that follows as a part of the address until it finds another quote, and half of the page is gone. When something is missing, look **before** it for a sign that was left out.'), { run: 'html' }),
    L(B('الهيكل الذي تبدأ به كل صفحة', 'The skeleton that every page begins with'),
      B('هذه السطور في كل صفحة في الدنيا. لا تحفظها: انسخها، واعرف لماذا كل سطر.\n\n| السطر | بدونه |\n|---|---|\n| `<!doctype html>` | يعود المتصفح إلى طريقة قديمة في القياس، فتختلف الأحجام بلا سبب ظاهر |\n| `<html lang="ar" dir="rtl">` | قارئ الشاشة ينطق العربية بلسان إنجليزي، والصفحة تبدأ من اليسار |\n| `<meta charset="utf-8">` | قد تصير العربية رموزاً مثل `Ù…ÙˆÙƒØ§` |\n| `<meta name="viewport" …>` | يعرض الهاتف الصفحة كأنها على شاشة كبيرة، فتصير الحروف كالنمل |\n| `<title>` | يظهر اسم الملف في اللسان، وفي نتائج البحث |\n\nوفي الصفحة قسمان:\n\n- **`<head>`**: معلومات **عن** الصفحة. لا يظهر منها شيء في وسط الشاشة.\n- **`<body>`**: كل ما يراه الزائر.\n\nالاسم `index.html` له معنى خاص: هو الملف الذي يفتحه الخادم حين يكتب الزائر اسم المجلد وحده. لهذا أول صفحة في كل موقع اسمها هكذا.\n\n**جرّب على جهازك:** احفظ المثال في `index.html`، وافتحه بنقرتين. ثم غيّر كلمة، واحفظ، واضغط F5 في المتصفح. هذه دورة العمل في الأسابيع الأربعة القادمة.',
        'These lines are in every page in the world. Do not learn them by heart: copy them, and know why each line is there.\n\n| The line | Without it |\n|---|---|\n| `<!doctype html>` | the browser goes back to an old way of measuring, and sizes differ for no visible reason |\n| `<html lang="ar" dir="rtl">` | a screen reader speaks Arabic with an English tongue, and the page begins at the left |\n| `<meta charset="utf-8">` | letters that are not English may turn into signs like `â€™` |\n| `<meta name="viewport" …>` | a phone shows the page as if on a large screen, with letters like ants |\n| `<title>` | the name of the file shows in the tab, and in the results of a search |\n\nAnd a page has two parts:\n\n- **`<head>`**: facts **about** the page. None of it shows in the middle of the screen.\n- **`<body>`**: all that a visitor sees.\n\nThe name `index.html` has a special meaning: it is the file that a server opens when a visitor types only the name of the folder. That is why the first page of each site has this name.\n\n**Try it on your computer:** save the example as `index.html`, and open it with a double click. Then change a word, save, and press F5 in the browser. That is how you work in the next four weeks.'),
      `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>قهوة موكا: بن محمّص كل أحد</title>
</head>
<body>
  <h1>قهوة موكا</h1>
  <p>نحمّص البن كل يوم أحد في العليا.</p>

  <script>
    console.log("title:", document.title);
    console.log("language and direction:", document.documentElement.lang, document.documentElement.dir);
    console.log("letters:", document.characterSet);
    console.log("way of measuring:", document.compatMode === "CSS1Compat" ? "the standard one" : "the OLD one");
  </script>
</body>
</html>`,
      B('‏`<html lang="en">` منسوخة من مثال، والصفحة عربية. لا ترى فرقاً بعينك، لكن المتصفح يعرض «ترجمة هذه الصفحة؟»، وقارئ الشاشة ينطق كلاماً لا يُفهم. غيّر هذا السطر أولاً في كل صفحة تبدأها.', '`<html lang="en">` was copied from an example, and the page is in Arabic. Your eyes see no difference, but the browser offers to translate the page, and a screen reader speaks what nobody understands. Change this line first in every page that you start.'), { run: 'html' }),
    L(B('العناوين فهرس لا أحجام', 'Headings are an outline, not sizes'),
      B('ستة مستويات: من `<h1>` الأهم إلى `<h6>`. والمتصفح يرسم كل واحد أصغر من الذي قبله. ومن هنا يأتي الخطأ الشائع: «أريد كلاماً صغيراً، فلأستخدم `<h5>`».\n\n**العنوان يقول أين أنت في الصفحة، لا كم حجم الحرف.** تخيّل فهرس كتاب:\n\n```text\nh1  قهوة موكا\n  h2  البن\n    h3  House blend\n    h3  Yirgacheffe\n  h2  التوصيل\n```\n\nمن يقرأ هذا الفهرس؟ اثنان لا تراهما:\n\n- **من لا يرى الشاشة:** برنامج قراءة الشاشة يقفز من عنوان إلى عنوان، كما تقفز عينك أنت.\n- **محرك البحث:** يفهم منها موضوع الصفحة وأقسامها.\n\n**ثلاث قواعد تكفي:**\n\n1. ‏`<h1>` **واحد** في الصفحة: موضوعها.\n2. **لا تقفز نزولاً.** بعد `h2` يأتي `h3`، لا `h4`.\n3. العنوان **يصف ما تحته**. «أنواع البن» لا «مرحباً!».\n\nوالحجم؟ تغيّره CSS في سطر واحد، لأي مستوى.',
        'There are six levels: from `<h1>`, the most important, to `<h6>`. And a browser draws each one smaller than the one before. Here the common mistake is born: “I want small words, so I take an `<h5>`”.\n\n**A heading says where you are in the page, and not how large the letters are.** Think of the contents of a book:\n\n```text\nh1  Mokha Coffee\n  h2  The coffee\n    h3  House blend\n    h3  Yirgacheffe\n  h2  Delivery\n```\n\nWho reads this outline? Two that you do not see:\n\n- **People who do not see the screen:** the program that reads the screen to them jumps from heading to heading, as your eyes do.\n- **A search engine:** it learns from them what the page is about, and what its parts are.\n\n**Three rules are enough:**\n\n1. **One** `<h1>` in a page: what it is about.\n2. **Do not skip downwards.** After an `h2` comes an `h3`, and not an `h4`.\n3. A heading **describes what is below it**. “Kinds of coffee”, and not “Hello!”.\n\nAnd the size? CSS changes it in one line, for any level.'),
      `<h1>Mokha Coffee</h1>
<h2>The coffee</h2>
<h3>House blend</h3>
<p>Chocolate and nuts. 92 SAR for a kilo.</p>
<h3>Yirgacheffe</h3>
<p>Flowers and lemon. 110 SAR for a kilo.</p>
<h2>Delivery</h2>
<h5>Inside Riyadh</h5>
<p>The same day, for 25 SAR.</p>

<script>
  let before = 0;
  for (const h of document.querySelectorAll("h1, h2, h3, h4, h5, h6")) {
    const level = Number(h.tagName[1]);
    const jump = level > before + 1 ? "   <-- jumps from h" + before : "";
    console.log("  ".repeat(level - 1) + "h" + level + " " + h.textContent + jump);
    before = level;
  }
</script>`,
      B('‏«Inside Riyadh» كُتبت `h5` لأن شكلها الصغير أعجب أحداً. على الشاشة تبدو جيدة. وفي الفهرس صارت تحت مستويين غير موجودين، فيظن من يسمع الصفحة أنه فاته شيء.', '“Inside Riyadh” was written as an `h5`, because somebody liked the small letters. On the screen it looks fine. In the outline it is below two levels that are not there, and whoever listens to the page thinks that they missed something.'), { run: 'html' }),
    L(B('الكلام، والعلامات الخاصة', 'Text, and the special signs'),
      B('| العنصر | متى |\n|---|---|\n| `<p>` | فقرة |\n| `<strong>` | مهم: «الدفع **قبل** التوصيل» |\n| `<em>` | نبرة: «هذا البن *ليس* للإسبريسو» |\n| `<small>` | كلام جانبي: شروط، وحقوق |\n| `<time datetime="2027-01-03">` | تاريخ يقرؤه الناس كما كتبته، والبرامج كما هو في `datetime` |\n| `<blockquote>` | كلام نقلته عن أحد |\n| `<br>` | سطر جديد **داخل** الكلام نفسه: عنوان، أو بيت شعر |\n| `<hr>` | تغيّر الموضوع |\n\n**المسافات تُطوى.** مئة مسافة وعشرة أسطر في الملف تظهر مسافة واحدة. لهذا نرتب الملف بالأسطر والإزاحة كما نشاء، ولا يتغير شيء. ومن يريد مسافة أكبر بين فقرتين فلا يضع خمسة `<br>`، بل ينتظر CSS.\n\n**وعلامات لها معنى في HTML نفسها.** إذا أردت أن **تظهر** فاكتبها بأسمائها:\n\n| تريد | اكتب |\n|---|---|\n| `<` | `&lt;` |\n| `>` | `&gt;` |\n| `&` | `&amp;` |\n| `"` داخل خاصية | `&quot;` |\n| مسافة لا ينكسر السطر عندها | `&nbsp;` |\n\n‏`250&nbsp;g` تبقى في سطر واحد، فلا يقف الرقم وحده في آخر السطر.\n\nوهذا الجدول ليس للزينة: كلام يكتبه **عميل** وتضعه في الصفحة كما هو يستطيع أن يكون عنصراً، بل سكربتاً. نرجع إلى هذا في الأسبوع 12، وهو من أشهر الثغرات في المواقع.',
        '| The element | When |\n|---|---|\n| `<p>` | a paragraph |\n| `<strong>` | important: “pay **before** the delivery” |\n| `<em>` | the tone: “this coffee is *not* for espresso” |\n| `<small>` | words at the side: terms, and rights |\n| `<time datetime="2027-01-03">` | a date that people read as you wrote it, and programs as it is in `datetime` |\n| `<blockquote>` | words that you took from somebody |\n| `<br>` | a new line **inside** the same words: an address, or a poem |\n| `<hr>` | the subject changes |\n\n**Spaces are folded together.** A hundred spaces and ten lines in the file show as one space. So we arrange the file with lines and indents as we like, and nothing changes. And if you want more room between two paragraphs, do not put five `<br>`, but wait for CSS.\n\n**And some signs have a meaning in HTML itself.** If you want them to **show**, write them by their names:\n\n| You want | Write |\n|---|---|\n| `<` | `&lt;` |\n| `>` | `&gt;` |\n| `&` | `&amp;` |\n| `"` inside an attribute | `&quot;` |\n| a space where the line does not break | `&nbsp;` |\n\n`250&nbsp;g` stays on one line, so the number does not stand alone at the end of it.\n\nAnd this table is no decoration: words that a **customer** typed, put into the page as they are, can be an element, and even a script. We come back to this in week 12, as it is one of the best known holes in websites.'),
      `<p>Pay <strong>before</strong> the delivery. This coffee is <em>not</em> for espresso.</p>
<p>The next roast:     <time datetime="2027-01-03">Sunday, 3 January</time>,
   in


   Olaya.</p>
<blockquote>The best cup in Riyadh.</blockquote>
<p>Mokha Coffee<br>King Fahd Road<br>Riyadh</p>
<hr>
<p>Wrong: fresh if age <b and bags> 0</p>
<p>Right: fresh if age &lt; 14 and bags &gt; 0. Beans &amp; gifts, 250&nbsp;g.</p>

<script>
  const all = [...document.querySelectorAll("p")];
  console.log("folded:", JSON.stringify(all[1].innerText));
  console.log("for programs:", document.querySelector("time").dateTime);
  console.log("wrong line:", all[3].textContent);
  console.log("right line:", all[4].textContent);
</script>`,
      B('في السطر «Wrong» ضاع نصف الجملة: رأى المتصفح `<b and bags>` فظنها عنصراً اسمه `b`. ولا رسالة خطأ في أي مكان. كلما كتبت `<` ككلام، اكتبها `&lt;`.', 'In the line “Wrong” half of the sentence is lost: the browser saw `<b and bags>` and took it for an element with the name `b`. And there is no error anywhere. Each time you write a `<` as text, write `&lt;`.'), { run: 'html' }),
    L(B('المتصفح يسامح ولا يخبرك', 'A browser forgives, and does not tell you'),
      B('خطأ صغير في JavaScript يوقف البرنامج. وفي HTML؟ **لا شيء يتوقف أبداً.** المتصفح يخمّن ما قصدته، ويصلحه، ويعرضه. لطيف… حتى يخمّن خطأً.\n\nفي المثال ثلاثة أخطاء. انظر إلى ما كتبناه، وإلى ما **بناه** المتصفح منه:\n\n- **قائمة أو صندوق داخل `<p>`:** لا يُسمح بذلك، فيغلق المتصفح الفقرة قبله. فالفقرة التي ظننتها تحيط بكل شيء صارت فارغة.\n- **`<b>` لم تُغلق:** يستمر الخط العريض في كل ما بعدها.\n- **معرّف `id` مكرر:** كلاهما يبقى، والبحث بالاسم يجد الأول فقط. والثاني لا يستجيب لكودك، وتحتار ساعة.\n\n**كيف ترى ما بناه؟** اضغط F12، ثم لسان **Elements**. ما تراه هناك هو الصفحة الحقيقية بعد الإصلاح، لا ملفك. وللملف كما وصل: Ctrl+U.\n\n**وكيف تعرف أخطاءك؟** فاحص رسمي مجاني: validator.w3.org. الصق فيه الملف، فيقول لك السطر والخطأ. افعل ذلك قبل أن تسلّم أي صفحة.\n\nابدأ في الفاحص من **أول** خطأ وأصلحه، ثم افحص من جديد. علامة واحدة ناقصة في الأعلى تصنع عشرين رسالة تحتها.',
        'A small mistake in JavaScript stops the program. And in HTML? **Nothing ever stops.** The browser guesses what you meant, repairs it, and shows it. That is kind… until it guesses wrong.\n\nThere are three mistakes in the example. Look at what we wrote, and at what the browser **built** from it:\n\n- **A list or a box inside a `<p>`:** that is not allowed, so the browser closes the paragraph before it. The paragraph that you thought was around everything is now empty.\n- **A `<b>` that was not closed:** the bold letters go on in all that follows.\n- **The same `id` twice:** both stay, and a search by the name finds only the first. The second one does not answer to your code, and you wonder for an hour.\n\n**How do you see what it built?** Press F12, and then the **Elements** tab. What you see there is the real page, after the repair, and not your file. For the file as it came: Ctrl+U.\n\n**And how do you find your mistakes?** There is a free official checker: validator.w3.org. Paste the file, and it tells you the line and the mistake. Do that before you hand over any page.\n\nIn the checker begin with the **first** mistake, repair it, and check again. One sign that is missing at the top makes twenty messages below it.'),
      `<section id="a"><p class="box">Our coffee: <div>House blend</div> and more.</p></section>
<section id="b"><p>Only <b>12 left</p><p>The shop opens at 7.</p></section>
<section><p id="price">92</p><p id="price">110</p></section>

<script>
  const show = el => el.outerHTML.replace(/></g, ">  <");
  console.log("a was built as:", show(document.querySelector("#a")));
  console.log("b was built as:", show(document.querySelector("#b")));
  console.log("prices in the page:", document.querySelectorAll("[id=price]").length,
    "| found by its name:", document.getElementById("price").textContent);
</script>`,
      B('«الصفحة تظهر جيداً عندي» ليست دليلاً على أنها صحيحة. المتصفح أصلحها لك. وبرنامج البريد، وقارئ الشاشة، وكودك الذي يبحث عن عنصر داخل الفقرة، قد لا يصلحها بالطريقة نفسها.', '“The page looks fine here” is no proof that it is right. The browser repaired it for you. A mail program, a screen reader, or your code that looks for an element inside the paragraph may not get the same repair.'), { run: 'html' })
  ],
  practice: [
    P('احفظ مثال الدرس الثاني في `index.html` على جهازك وافتحه. غيّر `<title>` وأعد التحميل.', 'Save the example of lesson 2 as `index.html` on your computer and open it. Change the `<title>` and load it again.', 'يتغير الاسم في لسان المتصفح، لا في وسط الصفحة.', 'The name in the browser\'s tab changes, and not the middle of the page.'),
    P('في المثال نفسه احذف `dir="rtl"` وشغّل. ثم أعدها.', 'In the same example remove `dir="rtl"` and run it. Then put it back.', 'ينتقل العنوان والفقرة إلى اليسار.', 'The heading and the paragraph move to the left.'),
    P('في المثال الأول احذف علامة التنصيص الأخيرة في `href`. ماذا بقي من الصفحة؟', 'In the first example remove the last quote of the `href`. What is left of the page?', 'اختفى الرابط وما بعده، ولا يعمل السكربت.', 'The link is gone with all that follows, and the script does not run.'),
    P('في المثال الثالث أصلح `h5` إلى المستوى الصحيح.', 'In the third example change the `h5` to the right level.', '‏`h3`، وتختفي علامة القفز من الفهرس.', 'It is `h3`, and the mark of the jump is gone from the outline.'),
    P('افتح أي موقع تحبه، واضغط Ctrl+U. جد فيه `lang` و`<title>` و`<h1>`.', 'Open any site that you like, and press Ctrl+U. Find its `lang`, its `<title>` and its `<h1>`.', 'الثلاثة موجودة غالباً. وإن لم تجد `h1` فقد عرفت خطأ في موقع مشهور.', 'Mostly all three are there. And if there is no `h1`, you have found a mistake in a well-known site.'),
    P('الصق مثال الدرس الخامس في validator.w3.org (خيار Direct Input). كم خطأ يذكر؟', 'Paste the example of lesson 5 into validator.w3.org (Direct Input). How many errors does it name?', 'أكثر من ثلاثة، ومنها أن الهيكل كله ناقص. ابدأ من الأول.', 'More than three, and one of them is that the whole skeleton is missing. Begin with the first.')
  ],
  drills: [
    G('html', B('اكتب عنواناً رئيسياً `Mokha Coffee`، وبعده فقرة `We roast every Sunday.` وفيها كلمتا `every Sunday` مهمتان.', 'Write a main heading `Mokha Coffee`, and after it a paragraph `We roast every Sunday.` in which the words `every Sunday` are important.'),
      `Mokha Coffee
We roast every Sunday.`,
      `expect(text('h1'), 'Mokha Coffee', 'the h1')
expect(text('p'), 'We roast every Sunday.', 'the paragraph')
expect(text('p strong'), 'every Sunday', 'the important words')`,
      [B('ثلاثة عناصر: `h1` و`p` و`strong`.', 'There are three elements: `h1`, `p` and `strong`.'), B('‏`strong` داخل الفقرة، حول الكلمتين فقط.', 'The `strong` is inside the paragraph, around the two words only.')],
      `<h1>Mokha Coffee</h1>
<p>We roast <strong>every Sunday</strong>.</p>`, { h: 150 }),
    G('html', B('اختفى نصف الصفحة. أصلح العلامة الناقصة حتى يظهر الرابطان والسعر.', 'Half of the page is gone. Repair the missing sign, so that both links and the price show.'),
      `<p><a href="menu.html>The menu</a></p>
<p>House blend: 92 SAR</p>
<p><a href="order.html">Order now</a></p>`,
      `expect($$('a').map(a => a.getAttribute('href') + ' ' + text(a)), ['menu.html The menu', 'order.html Order now'], 'the two links')
expect($$('p').length, 3, 'the paragraphs')`,
      [B('ابحث قبل المكان الذي اختفى.', 'Look before the place where it is gone.'), B('قيمة `href` الأولى فُتحت بعلامة تنصيص ولم تُغلق.', 'The value of the first `href` was opened with a quote, and not closed.')],
      `<p><a href="menu.html">The menu</a></p>
<p>House blend: 92 SAR</p>
<p><a href="order.html">Order now</a></p>`, { h: 170 }),
    G('html', B('أكمل الهيكل لصفحة عربية: نوع المستند، واللغة والاتجاه، والحروف، وعرض الهاتف، وعنوان اللسان `قهوة موكا`.', 'Complete the skeleton for an Arabic page: the doctype, the language and direction, the letters, the width on phones, and the title `قهوة موكا`.'),
      `<html>
<head>

</head>
<body>
  <h1>قهوة موكا</h1>
</body>
</html>`,
      `expect(document.compatMode, 'CSS1Compat', 'the doctype (way of measuring)')
expect(document.documentElement.lang, 'ar', 'lang')
expect(document.documentElement.dir, 'rtl', 'dir')
assert($('meta[charset="utf-8" i]'), 'there is no meta charset="utf-8"')
assert(/width=device-width/.test(need('meta[name=viewport]').content), 'the viewport needs width=device-width')
expect(document.title, 'قهوة موكا', 'the title')`,
      [B('السطر الأول قبل `<html>`: ‏`<!doctype html>`.', 'The first line stands before `<html>`: `<!doctype html>`.'), B('داخل `<head>` ثلاثة أسطر: ‏`meta charset` و`meta name="viewport"` و`title`.', 'There are three lines in the `<head>`: `meta charset`, `meta name="viewport"` and `title`.')],
      `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>قهوة موكا</title>
</head>
<body>
  <h1>قهوة موكا</h1>
</body>
</html>`, { h: 130 }),
    G('html', B('أصلح المستويات دون تغيير الكلام: المتجر أولاً، وتحته Coffee وGifts، وتحت Coffee نوعان.', 'Repair the levels and leave the words: the shop is first, below it are Coffee and Gifts, and below Coffee are its two kinds.'),
      `<h1>Mokha Coffee</h1>
<h1>Coffee</h1>
<h4>House blend</h4>
<h4>Yirgacheffe</h4>
<h1>Gifts</h1>`,
      `expect($$('h1,h2,h3,h4,h5,h6').map(h => h.tagName + ' ' + text(h)), ['H1 Mokha Coffee', 'H2 Coffee', 'H3 House blend', 'H3 Yirgacheffe', 'H2 Gifts'], 'the outline')`,
      [B('‏`h1` واحد فقط في الصفحة.', 'There is only one `h1` in a page.'), B('القسم `h2`، وما داخله `h3`. غيّر وسم الفتح والإغلاق معاً.', 'A part is an `h2`, and what is inside it an `h3`. Change both the opening and the closing tag.')],
      `<h1>Mokha Coffee</h1>
<h2>Coffee</h2>
<h3>House blend</h3>
<h3>Yirgacheffe</h3>
<h2>Gifts</h2>`, { h: 240 }),
    G('html', B('يجب أن يرى الزائر هذه الجملة كما هي: `Use <b> if price < 100 & stock > 0`.', 'A visitor has to see this sentence exactly: `Use <b> if price < 100 & stock > 0`.'),
      `<p>Use <b> if price < 100 & stock > 0</p>`,
      `expect(text('p'), 'Use <b> if price < 100 & stock > 0', 'what the visitor reads')
expect($$('b').length, 0, 'b elements')
const raw = need('p').innerHTML
expect(raw, 'Use &lt;b&gt; if price &lt; 100 &amp; stock &gt; 0', 'the text inside')`,
      [B('‏`<` تُكتب `&lt;`، و`>` تُكتب `&gt;`.', 'A `<` is written `&lt;`, and a `>` is written `&gt;`.'), B('و`&` نفسها تُكتب `&amp;`.', 'And the `&` itself is written `&amp;`.')],
      `<p>Use &lt;b&gt; if price &lt; 100 &amp; stock &gt; 0</p>`, { h: 110 })
  ],
  code: [
    C(B('الهيكل الذي تبدأ به كل صفحة عربية', 'The skeleton for every page that you begin'), `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اسم الصفحة: اسم الموقع</title>
  <meta name="description" content="جملة واحدة تقول ماذا يجد الزائر هنا.">
</head>
<body>

  <h1>موضوع هذه الصفحة</h1>
  <p>أول فقرة.</p>

</body>
</html>`, { run: 'html' })
  ],
  words: [
    W('tag', 'وسم', 'the mark that opens or closes an element', 'The closing tag has a slash.'),
    W('attribute', 'خاصية', 'an extra fact inside the opening tag', 'The href attribute holds the address.'),
    W('nest', 'أدخل عنصراً في عنصر', 'to put one element inside another', 'Nest the strong inside the paragraph.'),
    W('doctype', 'نوع المستند', 'the first line, which says that this is modern HTML', 'Without a doctype the sizes differ.'),
    W('viewport', 'مساحة العرض', 'the part of the screen where the page shows', 'The viewport of a phone is narrow.'),
    W('heading', 'عنوان', 'the title of a part of the page', 'A page has one main heading.')
  ],
  read: [
    R('MDN: Basic HTML syntax', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax', 'العناصر والخصائص من جديد، مع تجارب صغيرة في الصفحة.', 'Elements and attributes once more, with small trials in the page.'),
    R('W3C: Markup Validation Service', 'https://validator.w3.org/', 'الفاحص الرسمي. ضعه في المفضلة، فستعود إليه كل أسبوع.', 'The official checker. Bookmark it, as you come back to it each week.')
  ],
  challenge: B('اكتب صفحة عن نفسك أو عن متجرك: الهيكل كاملاً، وعنوان رئيسي واحد، وثلاثة أقسام، وفقرة في كل منها، وعلامة خاصة واحدة على الأقل. ثم افحصها في validator.w3.org حتى تقول «No errors».',
        'Write a page about yourself or your shop: the whole skeleton, one main heading, three parts with a paragraph in each, and at least one special sign. Then check it at validator.w3.org until it says that there are no errors.'),
  quiz: [
    T(B('في `<a href="menu.html">The menu</a>`: ما اسم الخاصية؟', 'In `<a href="menu.html">The menu</a>`: what is the name of the attribute?'), ['href'], B('قيمتها `menu.html`، والعنصر اسمه `a`، والمحتوى هو الكلام.', 'Its value is `menu.html`, the element is an `a`, and the words are the content.'), {}),
    T(B('كيف تكتب العلامة `<` حتى يراها الزائر كما هي؟', 'How do you write the sign `<` so that a visitor sees it as it is?'), ['&lt;'], B('‏`lt` من less than. وبدونها يظن المتصفح أن عنصراً بدأ.', '`lt` is from “less than”. Without it the browser thinks that an element begins.'), {}),
    T(B('أي ملف يفتحه الخادم حين يكتب الزائر اسم المجلد وحده؟', 'Which file does a server open when a visitor types only the name of the folder?'), ['index.html'], B('لهذا تحمل أول صفحة في كل موقع هذا الاسم.', 'That is why the first page of each site has this name.'), {}),
    Q(B('الصفحة تظهر على الهاتف كأنها شاشة كبيرة، والحروف صغيرة جداً. ماذا ينقص؟', 'On a phone the page shows like a large screen, and the letters are tiny. What is missing?'), [
      '`<meta name="viewport" …>`',
      '`<meta charset="utf-8">`',
      '`<html lang="ar">`',
      '`<title>…</title>`'
    ], B('بدونه يتظاهر الهاتف بأنه شاشة عريضة ثم يصغّر كل شيء.', 'Without it the phone pretends to be a wide screen, and then makes everything small.')),
    Q(B('تريد كلاماً أصغر تحت العنوان، فكتب زميلك `<h6>`. ما الأفضل؟', 'You want smaller words under the heading, and a colleague wrote an `<h6>`. What is better?'), [
      B('فقرة، والحجم لـCSS', 'a paragraph, and CSS for the size'),
      B('‏`<h5>`، فهي أكبر قليلاً', 'an `<h5>`, as it is a little larger'),
      B('‏`<h1>` داخلها `<small>`', 'an `<h1>` with a `<small>` inside'),
      B('ثلاثة `<br>` قبل الكلام', 'three `<br>` before the words')
    ], B('العنوان مكان في الفهرس، وليس حجماً للحروف.', 'A heading is a place in the outline, and not a size of letters.')),
    Q(B('أي سطر متداخل بشكل صحيح؟', 'Which line is nested the right way?'), [
      '`<p>Only <b>12</b> left</p>`',
      '`<p>Only <b>12</p></b> left`',
      '`<b><p>Only 12</b> left</p>`',
      '`<p>Only <b>12<b> left</p>`'
    ], B('ما فُتح أخيراً يُغلق أولاً. وفي الأخير لم تُغلق `b` أبداً.', 'What was opened last is closed first. In the last one the `b` is never closed.')),
    Q(B('في ملفك عشر مسافات بين كلمتين. كم مسافة يرى الزائر؟', 'In your file there are ten spaces between two words. How many does a visitor see?'), [
      B('واحدة', 'one'),
      B('عشراً', 'ten'),
      B('لا شيء', 'none'),
      B('بحسب الشاشة', 'it depends on the screen')
    ], B('تُطوى المسافات والأسطر كلها في واحدة. الترتيب في الملف لك أنت.', 'Spaces and lines are folded into one. The layout of the file is for you.')),
    Q(B('عنصر في صفحتك لا يستجيب لكودك، وله `id` صحيح. في Elements ترى عنصرين بالاسم نفسه. ماذا يحدث؟', 'An element does not answer to your code, and its `id` is right. In Elements you see two with the same name. What happens?'), [
      B('البحث وجد الأول وحده', 'the search found only the first'),
      B('المتصفح حذف الثاني', 'the browser removed the second'),
      B('البحث وجد الاثنين معاً', 'the search found both of them'),
      B('الأحدث يغلب الأقدم', 'the newer one wins')
    ], B('الاسم في `id` لواحد فقط في الصفحة. للمجموعة استخدم `class`.', 'An `id` is a name for one element of the page. For a group use a `class`.')),
    O(B('رتّب هيكل الصفحة من أول الملف:', 'Put the skeleton of a page in order, from the top of the file.'), [
      '`<!doctype html>`',
      '`<html lang="ar" dir="rtl">`',
      '`<head>`',
      '`<title>`',
      '`<body>`'
    ], B('نوع المستند قبل كل شيء، والعنوان داخل الرأس، ثم ما يراه الزائر.', 'The doctype comes before everything, the title is in the head, and then comes what a visitor sees.'))
  ]
};
