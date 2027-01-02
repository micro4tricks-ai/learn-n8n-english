// JavaScript week 9, day 2 — the parts of a page by their meaning, lists, links that say where they go, and addresses: relative, from the root, inside the page, mail and telephone.
// Checked 2027-01-02 in Edge; the addresses are worked out by the browser itself (the `href` property and `new URL`).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أقسام لها معنى، وقوائم وروابط', 'Parts with a meaning, lists and links'),
  goal: B('تقسم الصفحة بعناصر تقول ما هي، وتختار القائمة الصحيحة، وتكتب روابط تُفهم وحدها، وتعرف لماذا تنكسر العناوين بعد النشر.',
        'Divide a page with elements that say what they are, choose the right list, write links that are understood alone, and know why addresses break after you publish.'),
  learn: [
    L(B('صناديق لها أسماء', 'Boxes that have names'),
      B('افتح صفحة أي متجر. في الأعلى شعار وقائمة، وفي الوسط الكلام، وفي الأسفل الحقوق. عينك تعرف الأقسام من مكانها. والبرنامج لا يرى مكاناً، بل أسماء:\n\n| العنصر | ما فيه |\n|---|---|\n| `<header>` | رأس الصفحة: الشعار والاسم |\n| `<nav>` | الروابط الرئيسية للتنقل |\n| `<main>` | موضوع هذه الصفحة وحدها. **مرة واحدة** |\n| `<section>` | قسم له عنوان |\n| `<article>` | شيء يُفهم وحده لو نُقل: منتج، ومقال، وتعليق |\n| `<aside>` | شيء جانبي: «قد يعجبك أيضاً» |\n| `<footer>` | الذيل: الحقوق والتواصل |\n\nكان الناس يكتبون `<div>` لكل شيء. و`<div>` صندوق **بلا معنى**: يعمل، لكنه لا يقول شيئاً لأحد.\n\n**ماذا تكسب من الأسماء؟**\n\n- من يسمع الصفحة يضغط زراً واحداً ليقفز إلى `<main>`، بدل أن يسمع القائمة في كل صفحة.\n- من يقرأ كودك، وأنت بعد شهر، يجد المكان بسرعة.\n- محرك البحث يعرف أين الموضوع وأين القائمة المكررة.\n\n**ومتى `<div>` و`<span>`؟** حين لا يوجد معنى، وتريد فقط أن تجمع عناصر لأجل التنسيق. ‏`<div>` كتلة، و`<span>` كلمة داخل السطر.\n\nسؤال يفيد في كل مرة: لو سألني أحد «ما هذا الصندوق؟»، هل عندي كلمة؟ إذا كانت الكلمة في الجدول فاستخدمها.',
        'Open the page of any shop. At the top are a logo and a menu, in the middle the words, and at the bottom the rights. Your eyes know the parts by their place. A program sees no place, but names:\n\n| The element | What is in it |\n|---|---|\n| `<header>` | the head of the page: the logo and the name |\n| `<nav>` | the main links to move around |\n| `<main>` | what this page alone is about. **Only once** |\n| `<section>` | a part that has a heading |\n| `<article>` | a thing that is understood alone, if you moved it: a product, a post, a comment |\n| `<aside>` | a thing at the side: “you may also like” |\n| `<footer>` | the foot: rights and contact |\n\nPeople used to write a `<div>` for everything. And a `<div>` is a box **without a meaning**: it works, but it says nothing to anybody.\n\n**What do you gain from names?**\n\n- Whoever listens to the page presses one key to jump to the `<main>`, and does not hear the menu on each page.\n- Whoever reads your code, and that is you in a month, finds the place fast.\n- A search engine knows where the subject is, and where the menu that repeats.\n\n**And when a `<div>` or a `<span>`?** When there is no meaning, and you only want to put elements together for the style. A `<div>` is a block, and a `<span>` is a word inside a line.\n\nOne question helps each time: if somebody asks me “what is this box?”, do I have a word? If the word is in the table, use it.'),
      `<header>
  <strong>Mokha Coffee</strong>
  <nav aria-label="Main">
    <a href="#coffee">Coffee</a> <a href="#visit">Visit us</a>
  </nav>
</header>
<main>
  <h1>Coffee roasted on Sunday</h1>
  <section id="coffee">
    <h2>Our coffee</h2>
    <article><h3>House blend</h3><p>92 SAR</p></article>
    <article><h3>Yirgacheffe</h3><p>110 SAR</p></article>
  </section>
  <section id="visit"><h2>Visit us</h2><p>Olaya, from 7 in the morning.</p></section>
</main>
<footer><small>Mokha Coffee, Riyadh</small></footer>

<script>
  for (const el of document.querySelectorAll("header, nav, main, section, article, footer"))
    console.log(el.tagName.toLowerCase().padEnd(8), el.textContent.replace(/\\s+/g, " ").trim().slice(0, 42));
</script>`,
      B('‏`<section>` ليست `<div>` باسم أجمل. إذا لم تجد لها عنواناً فهي غالباً `<div>`. وصفحة فيها عشرون `<section>` بلا عناوين لا تفيد أحداً، مثل كتاب فصوله بلا أسماء.', 'A `<section>` is no `<div>` with a nicer name. When you find no heading for it, it is mostly a `<div>`. And a page with twenty `<section>` and no headings helps nobody, like a book with chapters that have no names.'), { run: 'html' }),
    L(B('ثلاثة أنواع من القوائم', 'Three kinds of lists'),
      B('| القائمة | السؤال | مثال |\n|---|---|---|\n| `<ul>` | هل الترتيب لا يهم؟ | الأصناف، والمميزات، والروابط |\n| `<ol>` | هل الترتيب جزء من المعنى؟ | خطوات التحضير، والأكثر مبيعاً |\n| `<dl>` | اسم ومعه قيمته؟ | مواصفات، وأسئلة وأجوبة |\n\nفي الأوليين كل عنصر `<li>`. وفي الثالثة أزواج: ‏`<dt>` للاسم، و`<dd>` للقيمة.\n\n**الأرقام والنقط لا تكتبها أنت.** المتصفح يضعها. تحذف خطوة من الوسط، فيعيد العد وحده.\n\nوفي `<ol>` خصائص تفيد: `start="4"` لتكمل العد بعد فقرة، و`reversed` للعد نزولاً.\n\n**قائمة داخل قائمة:** الداخلية توضع **داخل `<li>`**، لا بين اثنين منها.\n\n```html\n<ul>\n  <li>Coffee\n    <ul><li>House blend</li><li>Yirgacheffe</li></ul>\n  </li>\n  <li>Gifts</li>\n</ul>\n```\n\n**والقائمة الرئيسية للموقع؟** روابط مجموعة، ترتيبها لا يغير معناها: `<nav>` وفيها `<ul>`. وقارئ الشاشة يقول: «قائمة من خمسة عناصر»، فيعرف من يسمع كم بقي.',
        '| The list | The question | For example |\n|---|---|---|\n| `<ul>` | does the order not matter? | products, advantages, links |\n| `<ol>` | is the order a part of the meaning? | the steps of making coffee, the most sold |\n| `<dl>` | a name with its value? | facts about a product, questions and answers |\n\nIn the first two each element is an `<li>`. The third has pairs: a `<dt>` for the name, and a `<dd>` for the value.\n\n**You do not write the numbers and the dots.** The browser puts them in. Take away a step from the middle, and it counts again by itself.\n\nAn `<ol>` has attributes that help: `start="4"` to go on counting after a paragraph, and `reversed` to count downwards.\n\n**A list in a list:** the inner one goes **inside an `<li>`**, and not between two of them.\n\n```html\n<ul>\n  <li>Coffee\n    <ul><li>House blend</li><li>Yirgacheffe</li></ul>\n  </li>\n  <li>Gifts</li>\n</ul>\n```\n\n**And the main menu of a site?** It is a group of links whose order does not change their meaning: a `<nav>` with a `<ul>` in it. A screen reader says “a list of five”, and whoever listens knows how many are left.'),
      `<h2>How to order</h2>
<ol>
  <li>Choose your coffee.</li>
  <li>Choose how it is ground.</li>
</ol>
<p>Then we call you, and after that:</p>
<ol start="3">
  <li>You pay.</li>
  <li>The courier comes.</li>
</ol>

<h2>Yirgacheffe</h2>
<dl>
  <dt>From</dt><dd>Ethiopia</dd>
  <dt>Taste</dt><dd>Flowers, lemon</dd>
  <dt>Price</dt><dd>110 SAR for a kilo</dd>
</dl>

<script>
  const names = [...document.querySelectorAll("dt")].map(dt => dt.textContent);
  const facts = Object.fromEntries(names.map((name, i) => [name, document.querySelectorAll("dd")[i].textContent]));
  console.log(facts);
</script>`,
      B('كتابة `1.` و`2.` بيدك داخل فقرات. تحذف الخطوة 2 فتصير 1 ثم 3. وعلى الهاتف ينكسر السطر الطويل تحت الرقم، لا تحت الكلام. وكل هذا مجاني مع `<ol>`.', 'You write `1.` and `2.` by hand in paragraphs. Remove step 2, and it reads 1 and then 3. And on a phone a long line breaks below the number, and not below the words. With an `<ol>` all of this is free.'), { run: 'html' }),
    L(B('رابط يقول إلى أين', 'A link that says where it goes'),
      B('```html\n<a href="menu.html">The full menu</a>\n```\n\nالرابط هو ما جعل الويب ويباً. وأهم ما فيه ليس العنوان، بل **الكلام الذي تضغطه**.\n\nمن يسمع الصفحة يطلب أحياناً قائمة الروابط وحدها. فماذا يسمع؟ «اضغط هنا. اضغط هنا. المزيد. المزيد. هنا». اكتب ما يفهمه من يقرأ الرابط **وحده**:\n\n| ضعيف | جيد |\n|---|---|\n| للقائمة `اضغط هنا` | `قائمة البن والأسعار` |\n| `المزيد` | `المزيد عن Yirgacheffe` |\n| `https://mokha.example/p?id=7` | `كتيّب التحضير (PDF، ‏2 ميغابايت)` |\n\nوإذا كان الرابط ملفاً كبيراً فقل نوعه وحجمه.\n\n**روابط ليست صفحات:**\n\n- ‏`href="mailto:hello@mokha.example"` يفتح برنامج البريد.\n- ‏`href="tel:+966500000000"` يتصل من الهاتف. اكتب الرقم بالمفتاح الدولي وبلا مسافات، والكلام الظاهر كما تحب.\n- ‏`href="#visit"` ينزل إلى العنصر الذي `id` له `visit` في الصفحة نفسها.\n\n**لسان جديد؟** ‏`target="_blank"`. استخدمها قليلاً: الزائر يعرف كيف يفتح لساناً إن أراد، وزر الرجوع لا يعمل في الجديد. وإن استخدمتها فقل ذلك في الكلام: «(يفتح في لسان جديد)».\n\n**رابط أم زر؟** إذا **ذهبت** إلى مكان فهو `<a>`. وإذا **فعلت** شيئاً هنا، كالإضافة إلى السلة، فهو `<button>`. هذا الفرق يُسأل عنه في كل مقابلة عمل.',
        '```html\n<a href="menu.html">The full menu</a>\n```\n\nThe link is what made the web a web. And the most important thing in it is not the address, but **the words that you press**.\n\nWhoever listens to a page sometimes asks for the list of its links alone. And what do they hear? “Click here. Click here. More. More. Here.” Write what is understood by someone who reads the link **alone**:\n\n| Weak | Good |\n|---|---|\n| for the menu `click here` | `Coffee menu and prices` |\n| `more` | `More about Yirgacheffe` |\n| `https://mokha.example/p?id=7` | `How to make it (PDF, 2 MB)` |\n\nAnd when the link is a large file, say its kind and its size.\n\n**Links that are not pages:**\n\n- `href="mailto:hello@mokha.example"` opens the mail program.\n- `href="tel:+966500000000"` makes a call from a phone. Write the number with the country\'s code and without spaces, and the words that show as you like.\n- `href="#visit"` goes down to the element that has the `id` `visit` in the same page.\n\n**A new tab?** `target="_blank"`. Use it rarely: a visitor knows how to open a tab, and the back button does not work in the new one. And when you use it, say so in the words: “(opens in a new tab)”.\n\n**A link or a button?** When you **go** somewhere, it is an `<a>`. When you **do** something here, like putting it into the basket, it is a `<button>`. This difference is asked about in many a job interview.'),
      `<p><a href="https://example.com/">Our story</a></p>
<p>For the menu, <a href="menu.html">click here</a>.</p>
<p><a href="menu.html">Coffee menu and prices</a></p>
<p><a href="tel:+966500000000">Call us: 050 000 0000</a> or <a href="mailto:hello@mokha.example">write to us</a></p>
<p><a href="brew.pdf">here</a> | <a href="#visit">Where to find us</a></p>
<h2 id="visit">Olaya, Riyadh</h2>

<script>
  const weak = ["click here", "here", "more", "read more", "link"];
  for (const a of document.querySelectorAll("a")) {
    const words = a.textContent.trim();
    console.log(weak.includes(words.toLowerCase()) ? "WEAK" : "ok  ", words.padEnd(24), a.getAttribute("href"));
  }
</script>`,
      B('‏`<a>` بلا `href` وعليها كود يفتح نافذة: لا يصل إليها من يتنقل بلوحة المفاتيح، ولا تُفتح في لسان جديد. ما يفعل شيئاً هو `<button>`، ويعمل معه Enter والمسافة بلا أي كود منك.', 'An `<a>` without an `href`, and code on it that opens a window: nobody who moves with the keyboard can reach it, and it does not open in a new tab. What does something is a `<button>`, and Enter and the space bar work with it without any code of yours.'), { run: 'html' }),
    L(B('العنوان: من أين تبدأ؟', 'The address: where do you start from?'),
      B('الموقع يعمل على جهازك، والصور مكسورة على الخادم. السبب في تسع مرات من عشر: العنوان.\n\nأنت الآن في الصفحة `https://mokha.example/shop/coffee.html`:\n\n| ما كتبته | كيف يُقرأ | إلى أين |\n|---|---|---|\n| `gifts.html` | بجانبي، في المجلد نفسه | `/shop/gifts.html` |\n| `img/cup.jpg` | ادخل مجلد `img` الذي بجانبي | `/shop/img/cup.jpg` |\n| `../index.html` | اصعد مجلداً | `/index.html` |\n| `/index.html` | من **أصل** الموقع | `/index.html` |\n| `https://…` | عنوان كامل | كما هو |\n| `#top` | في هذه الصفحة | الصفحة نفسها |\n\n**النسبي** (relative) يبدأ من مكان الصفحة. و**المطلق** (absolute) كامل بنفسه.\n\n**ثلاثة أسباب للصورة المكسورة:**\n\n1. ‏**`C:\\Users\\…\\cup.jpg`**: عنوان على جهازك أنت. لا أحد غيرك يملكه.\n2. **الحروف:** ‏`Cup.JPG` و`cup.jpg` ملف واحد على ويندوز، وملفان على أكثر الخوادم. اجعل كل الأسماء بحروف صغيرة.\n3. **الشرطة في أول العنوان:** ‏`/img/cup.jpg` تبدأ من أصل الموقع. فإذا كان موقعك في مجلد، مثل `username.github.io/shop/`، بحثت في المكان الخاطئ.\n\nوللتأكد لا تخمّن: اسأل المتصفح. الخاصية `a.href` في JavaScript تعطي العنوان **بعد** الحساب.',
        'The site works on your computer, and the pictures are broken on the server. Nine times out of ten the reason is the address.\n\nYou are now on the page `https://mokha.example/shop/coffee.html`:\n\n| What you wrote | How it is read | Where it goes |\n|---|---|---|\n| `gifts.html` | next to me, in the same folder | `/shop/gifts.html` |\n| `img/cup.jpg` | into the folder `img` next to me | `/shop/img/cup.jpg` |\n| `../index.html` | one folder up | `/index.html` |\n| `/index.html` | from the **root** of the site | `/index.html` |\n| `https://…` | a full address | as it is |\n| `#top` | in this page | the same page |\n\nA **relative** address begins at the place of the page. An **absolute** one is complete by itself.\n\n**Three reasons for a broken picture:**\n\n1. **`C:\\Users\\…\\cup.jpg`**: an address on your own computer. Nobody else has it.\n2. **The letters:** `Cup.JPG` and `cup.jpg` are one file on Windows, and two on most servers. Write all names in small letters.\n3. **The slash at the start:** `/img/cup.jpg` begins at the root of the site. When your site is in a folder, like `username.github.io/shop/`, it looks in the wrong place.\n\nTo be sure, do not guess: ask the browser. In JavaScript the property `a.href` gives the address **after** it was worked out.'),
      `const page = "https://mokha.example/shop/coffee.html";
const written = ["gifts.html", "img/cup.jpg", "../index.html", "/index.html", "./gifts.html", "#top", "https://example.com/a", "//cdn.example/x.js"];
for (const address of written) {
  console.log(address.padEnd(22), "->", new URL(address, page).href);
}

console.log("\\nThe same page on GitHub Pages, in a folder:");
const pages = "https://sami.github.io/shop/index.html";
console.log("/img/cup.jpg ->", new URL("/img/cup.jpg", pages).href, " <- there is no such picture");
console.log("img/cup.jpg  ->", new URL("img/cup.jpg", pages).href);`,
      B('المسافة في اسم الملف: `house blend.jpg` تعمل عندك، ثم يرسلها أحد في رسالة فينقطع الرابط عند المسافة. سمِّ الملفات `house-blend.jpg`: حروف إنجليزية صغيرة، وأرقام، وشرطة.', 'A space in the name of a file: `house blend.jpg` works for you, and then somebody sends it in a message and the link is cut at the space. Name files like `house-blend.jpg`: small English letters, numbers and a dash.'), { run: 'js' }),
    L(B('روابط داخل الصفحة الطويلة', 'Links inside a long page'),
      B('صفحة طويلة بلا فهرس مثل كتاب بلا أرقام. والحل في HTML وحدها:\n\n1. ضع `id` على العنصر الذي تريد الوصول إليه: `<h2 id="delivery">`.\n2. اكتب رابطاً إليه: `<a href="#delivery">`.\n\nويعمل من صفحة أخرى أيضاً: `faq.html#delivery`. يفتحها وينزل إلى المكان. ترسله إلى عميل يسأل، فيقرأ الجواب نفسه لا الصفحة كلها.\n\n**قواعد الاسم:** حروف إنجليزية صغيرة وشرطات، بلا مسافات، و**لمرة واحدة** في الصفحة. ولا تغيّره بعد أن يُنشر: هناك من حفظ الرابط.\n\n**رابط التخطي (skip link).** أول رابط في الصفحة: «تخطَّ إلى المحتوى»، يذهب إلى `<main id="main">`. من يستخدم لوحة المفاتيح يضغطه مرة بدل أن يمر على القائمة كلها في كل صفحة. تخفيه CSS حتى يصل إليه المؤشر. سترى ذلك في اليوم الخامس.\n\n**و`<details>`:** سؤال يُفتح ويُغلق، بلا سطر JavaScript واحد. مناسب للأسئلة الشائعة. وما في داخله يجده البحث في الصفحة بـ Ctrl+F في متصفحات Chrome وEdge حتى وهو مغلق.',
        'A long page without contents is like a book without page numbers. HTML alone has the answer:\n\n1. Put an `id` on the element that you want to reach: `<h2 id="delivery">`.\n2. Write a link to it: `<a href="#delivery">`.\n\nIt works from another page too: `faq.html#delivery`. It opens that page and goes down to the place. Send it to a customer who asks, and they read the answer itself and not the whole page.\n\n**The rules of the name:** small English letters and dashes, no spaces, and **only once** in the page. And do not change it after it was published: somebody has saved the link.\n\n**The skip link.** The first link of a page: “skip to the content”, and it goes to `<main id="main">`. Whoever uses a keyboard presses it once, and does not go through the whole menu on each page. CSS hides it until the focus gets there. You see that on day 5.\n\n**And `<details>`:** a question that opens and closes, without one line of JavaScript. It is right for questions that many people ask. What is inside it is found by a search in the page with Ctrl+F, in Chrome and Edge, even while it is closed.'),
      `<nav aria-label="On this page">
  <ul>
    <li><a href="#delivery">Delivery</a></li>
    <li><a href="#return">Returns</a></li>
    <li><a href="#payment">Payment</a></li>
  </ul>
</nav>
<h2 id="delivery">Delivery</h2>
<details><summary>How long does it take?</summary><p>The same day inside Riyadh.</p></details>
<details open><summary>What does it cost?</summary><p>25 SAR, and nothing from 200 SAR on.</p></details>
<h2 id="returns">Returns</h2>
<p>Within 7 days, if the bag is closed.</p>

<script>
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const target = document.getElementById(a.getAttribute("href").slice(1));
    console.log(a.textContent.padEnd(9), target ? "goes to: " + target.textContent : "GOES NOWHERE");
  }
</script>`,
      B('رابطان هنا لا يذهبان إلى أي مكان: ‏`#return` والاسم `returns`، و`#payment` ولا قسم له. لا رسالة خطأ، فقط ضغطة بلا أثر. السطور الثلاثة في السكربت تفحص أي صفحة: انسخها إلى الكونسول.', 'Two links go nowhere here: `#return` while the name is `returns`, and `#payment` which has no part. There is no error, only a press without effect. The three lines of the script check any page: copy them into the console.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول أضف `<aside>` فيه «You may also like». أين تضعه؟', 'In the first example add an `<aside>` with “You may also like”. Where do you put it?', 'داخل `main` إن كان عن موضوع الصفحة، أو بعده إن كان عن الموقع.', 'Inside `main` if it is about the page\'s subject, or after it if it is about the site.'),
    P('في مثال القوائم احذف الخطوة الأولى. ماذا حدث للأرقام؟ وماذا عن القائمة الثانية؟', 'In the example of the lists remove the first step. What happened to the numbers? And to the second list?', 'الأولى أعادت العد. والثانية ما زالت تبدأ من 3، لأنك كتبت `start`.', 'The first counted again. The second still begins at 3, as you wrote `start`.'),
    P('في مثال الروابط أصلح كل سطر `WEAK` بتغيير الكلام فقط.', 'In the example of the links repair each `WEAK` line by changing only the words.', 'سبعة أسطر `ok`، ولا سطر `WEAK`.', 'Seven `ok` lines, and no `WEAK`.'),
    P('في مثال العناوين غيّر `page` إلى عنوان صفحة في مجلد أعمق، وتوقّع قبل التشغيل.', 'In the example of the addresses change `page` to one in a deeper folder, and guess before you run.', 'النسبية تتغير كلها، والتي تبدأ بـ`/` لا تتغير.', 'All the relative ones change, and those that begin with a `/` do not.'),
    P('في المثال الأخير أصلح الرابطين المكسورين: واحد بتغيير الرابط، وواحد بإضافة قسم.', 'In the last example repair the two broken links: one by changing the link, one by adding a part.', 'ثلاثة أسطر `goes to`.', 'Three `goes to` lines.'),
    P('افتح موقعاً حكومياً، واضغط Tab مرة واحدة. هل ظهر رابط تخطٍّ؟', 'Open a government\'s site, and press Tab once. Did a skip link show?', 'في كثير منها يظهر «تخطَّ إلى المحتوى» في الأعلى.', 'In many of them “skip to the content” shows at the top.')
  ],
  drills: [
    G('html', B('استبدل كل `div` بالعنصر الذي له معنى: رأس، وتنقل، والمحتوى الرئيسي، وذيل. لا تغيّر الكلام.', 'Replace each `div` by the element that has a meaning: the head, the navigation, the main content and the foot. Do not change the words.'),
      `<div>
  <strong>Mokha Coffee</strong>
  <div><a href="#menu">Menu</a></div>
</div>
<div>
  <h1>Fresh coffee</h1>
</div>
<div>Riyadh</div>`,
      `expect($$('div').length, 0, 'div elements left')
expect(text('header > strong'), 'Mokha Coffee', 'in the header')
expect(text('header > nav a'), 'Menu', 'the nav in the header')
expect(text('main > h1'), 'Fresh coffee', 'in main')
expect(text('body > footer'), 'Riyadh', 'the footer')`,
      [B('الأول `header`، وفي داخله `nav`.', 'The first is a `header`, and inside it is a `nav`.'), B('الثاني `main`، والأخير `footer`. غيّر وسم الإغلاق أيضاً.', 'The second is `main`, and the last a `footer`. Change the closing tags too.')],
      `<header>
  <strong>Mokha Coffee</strong>
  <nav><a href="#menu">Menu</a></nav>
</header>
<main>
  <h1>Fresh coffee</h1>
</main>
<footer>Riyadh</footer>`, { h: 170 }),
    G('html', B('حوّل الخطوات إلى قائمة مرقمة من ثلاثة عناصر، بلا أرقام مكتوبة بيدك، وتحت `Choose your coffee` قائمة داخلية: House blend وYirgacheffe.', 'Turn the steps into a numbered list of three, with no numbers written by hand, and below `Choose your coffee` an inner list: House blend and Yirgacheffe.'),
      `<p>1. Choose your coffee</p>
<p>2. Pay</p>
<p>3. Wait for the courier</p>`,
      `expect($$('body > ol > li').length, 3, 'li in the ol')
assert(!/\\d/.test($$('p, li').map(text).join(' ')), 'there are still numbers written by hand')
expect($$('body > ol > li:first-child > ul > li').map(text), ['House blend', 'Yirgacheffe'], 'the inner list')
expect($$('body > ol > li').slice(1).map(text), ['Pay', 'Wait for the courier'], 'the other steps')`,
      [B('‏`<ol>` وفيها ثلاثة `<li>`.', 'An `<ol>` with three `<li>` in it.'), B('القائمة الداخلية `<ul>` تأتي قبل `</li>` الأولى، لا بعدها.', 'The inner `<ul>` comes before the first `</li>`, and not after it.')],
      `<ol>
  <li>Choose your coffee
    <ul>
      <li>House blend</li>
      <li>Yirgacheffe</li>
    </ul>
  </li>
  <li>Pay</li>
  <li>Wait for the courier</li>
</ol>`, { h: 200 }),
    G('html', B('اكتب ثلاثة روابط: اتصال بالرقم `+966500000000`، وبريد إلى `hello@mokha.example`، ونزول إلى القسم `visit` الموجود.', 'Write three links: a call to `+966500000000`, a mail to `hello@mokha.example`, and one down to the part `visit` that is there.'),
      `<p>Call us</p>
<p>Write to us</p>
<p>Where to find us</p>
<h2 id="visit">Olaya</h2>`,
      `const go = words => { const a = $$('a').find(x => text(x) === words); assert(a, 'there is no link with the words: ' + words); return a.getAttribute('href') }
expect(go('Call us'), 'tel:+966500000000', 'the call')
expect(go('Write to us'), 'mailto:hello@mokha.example', 'the mail')
expect(go('Where to find us'), '#visit', 'inside the page')
assert(document.getElementById('visit'), 'the part visit is gone')`,
      [B('‏`tel:` و`mailto:` بلا مسافة بعد النقطتين.', '`tel:` and `mailto:`, with no space after the colon.'), B('والثالث علامة `#` ثم الاسم في `id`.', 'And the third is a `#` and the name in the `id`.')],
      `<p><a href="tel:+966500000000">Call us</a></p>
<p><a href="mailto:hello@mokha.example">Write to us</a></p>
<p><a href="#visit">Where to find us</a></p>
<h2 id="visit">Olaya</h2>`, { h: 190 }),
    D(B('اكتب `weakLinks(links)`: من قائمة `{ text, href }` أعد كلام الروابط الضعيفة: `here` و`click here` و`more`، مهما كانت الحروف والمسافات حولها.', 'Write `weakLinks(links)`: from a list of `{ text, href }` give the words of the weak links: `here`, `click here` and `more`, whatever their letters and the spaces around them.'),
      `function weakLinks(links) {
  return links.filter(l => l.text === 'here').map(l => l.text);
}`,
      { test: `expect(weakLinks([{ text: 'Menu and prices', href: 'm' }, { text: 'here', href: 'a' }, { text: ' Click Here ', href: 'b' }, { text: 'More', href: 'c' }]), ['here', ' Click Here ', 'More'], 'three of four')
expect(weakLinks([{ text: 'More about us', href: 'x' }]), [], 'it says more, and goes on')
expect(weakLinks([]), [], 'no links')` },
      [B('نظّف الكلام قبل المقارنة: `trim` و`toLowerCase`.', 'Clean the words before you compare: `trim` and `toLowerCase`.'), B('قائمة بالكلمات الضعيفة و`includes`.', 'A list of the weak words, and `includes`.')],
      `function weakLinks(links) {
  const weak = ['here', 'click here', 'more'];
  return links.filter(l => weak.includes(l.text.trim().toLowerCase())).map(l => l.text);
}`),
    G('html', B('المواصفات في فقرات. اجعلها قائمة أسماء وقيم (`dl`) بالترتيب نفسه، بلا النقطتين.', 'The facts are in paragraphs. Make them a list of names and values (`dl`) in the same order, without the colons.'),
      `<h2>Brava grinder</h2>
<p>Weight: 3 kg</p>
<p>Colour: black</p>
<p>Price: 420 SAR</p>`,
      `expect($$('dl > dt').map(text), ['Weight', 'Colour', 'Price'], 'the names (dt)')
expect($$('dl > dd').map(text), ['3 kg', 'black', '420 SAR'], 'the values (dd)')
expect($$('dl').length, 1, 'dl elements')`,
      [B('‏`<dl>` واحدة، وفيها أزواج.', 'One `<dl>`, with pairs in it.'), B('‏`<dt>Weight</dt><dd>3 kg</dd>` ثم الزوج التالي.', '`<dt>Weight</dt><dd>3 kg</dd>`, and then the next pair.')],
      `<h2>Brava grinder</h2>
<dl>
  <dt>Weight</dt><dd>3 kg</dd>
  <dt>Colour</dt><dd>black</dd>
  <dt>Price</dt><dd>420 SAR</dd>
</dl>`, { h: 210 })
  ],
  code: [
    C(B('هيكل الجسم لموقع صغير', 'The body of a small site'), `<a href="#main">Skip to the content</a>

<header>
  <a href="index.html">Mokha Coffee</a>
  <nav aria-label="Main">
    <ul>
      <li><a href="coffee.html">Coffee and prices</a></li>
      <li><a href="visit.html">Where to find us</a></li>
    </ul>
  </nav>
</header>

<main id="main">
  <h1>What this page is about</h1>
  <section>
    <h2>A part of it</h2>
    <p>Words.</p>
  </section>
</main>

<footer>
  <p><a href="tel:+966500000000">Call us</a> | <a href="mailto:hello@mokha.example">Write to us</a></p>
  <small>Mokha Coffee, Riyadh</small>
</footer>`, { run: 'html' })
  ],
  words: [
    W('semantic', 'يحمل معنى', 'with a meaning, and not only a look', 'A nav is semantic, and a div is not.'),
    W('footer', 'ذيل الصفحة', 'the part at the bottom of a page', 'The phone number is in the footer.'),
    W('anchor', 'مكان يصل إليه رابط', 'the place that a link goes to, and the name of the a element', 'Each question has its own anchor.'),
    W('relative path', 'عنوان نسبي', 'an address that begins at the place of the page', 'A relative path works in any folder.'),
    W('absolute URL', 'عنوان كامل', 'an address that is complete by itself', 'An absolute URL begins with https.'),
    W('sidebar', 'شريط جانبي', 'a part at the side of the page', 'The other products are in the sidebar.')
  ],
  read: [
    R('MDN: Structuring documents', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents', 'كيف تُقسم صفحة حقيقية إلى أجزائها، خطوة خطوة.', 'How a real page is divided into its parts, step by step.'),
    R('MDN: Creating links', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links', 'الروابط والعناوين النسبية، مع مجلد تتدرب عليه.', 'Links and relative addresses, with a folder to practise on.')
  ],
  challenge: B('ابنِ موقعاً من ثلاث صفحات في مجلد: `index.html`، و`coffee/house-blend.html`، و`visit.html`. كل صفحة فيها القائمة نفسها، وكل الروابط نسبية. ثم انقل المجلد كله إلى مكان آخر على جهازك. هل بقيت كل الروابط تعمل؟',
        'Build a site of three pages in a folder: `index.html`, `coffee/house-blend.html` and `visit.html`. Each page has the same menu, and all links are relative. Then move the whole folder to another place on your computer. Do all the links still work?'),
  quiz: [
    T(B('أنت في `https://mokha.example/shop/coffee.html`، والرابط `../visit.html`. إلى أي عنوان كامل يذهب؟', 'You are on `https://mokha.example/shop/coffee.html`, and the link is `../visit.html`. To which full address does it go?'), ['https://mokha.example/visit.html'], B('النقطتان تصعدان مجلداً واحداً: من `shop` إلى أصل الموقع.', 'The two dots go one folder up: from `shop` to the root of the site.'), {}),
    T(B('أي عنصر يحيط بموضوع الصفحة وحده، ويأتي مرة واحدة؟ اكتب اسمه.', 'Which element is around what this page alone is about, and comes only once? Write its name.'), ['main', '<main>'], B('القائمة والذيل يتكرران في كل صفحة، فيبقيان خارجه.', 'The menu and the foot repeat on each page, so they stay outside of it.'), {}),
    T(B('اكتب قيمة `href` لرابط ينزل إلى العنصر `<h2 id="prices">` في الصفحة نفسها.', 'Write the value of an `href` that goes down to the element `<h2 id="prices">` in the same page.'), ['#prices'], B('العلامة `#` تعني «في هذه الصفحة»، ثم الاسم كما هو في `id`.', 'The `#` means “in this page”, and then comes the name as it is in the `id`.'), {}),
    Q(B('بطاقة منتج يمكن نقلها إلى صفحة أخرى وتُفهم وحدها. أي عنصر؟', 'A product card could be moved to another page and be understood alone. Which element?'), [
      '`<article>`',
      '`<aside>`',
      '`<div>`',
      '`<nav>`'
    ], B('‏`article` لما يكتمل معناه وحده: منتج، ومقال، وتعليق.', 'An `article` is for what is complete by itself: a product, a post, a comment.')),
    Q(B('خطوات تحضير القهوة بالترتيب. أي قائمة؟', 'The steps of making coffee, in order. Which list?'), [
      '`<ol>`',
      '`<ul>`',
      '`<dl>`',
      '`<nav>`'
    ], B('لو بدّلت خطوتين فسدت القهوة، فالترتيب جزء من المعنى.', 'If you swap two steps the coffee is spoiled, so the order is a part of the meaning.')),
    Q(B('أي كلام أفضل لرابط ملف الأسعار؟', 'Which words are best for the link to the file of prices?'), [
      B('قائمة الأسعار (PDF)', 'Price list (PDF)'),
      B('للأسعار اضغط هنا الآن', 'Click here for prices'),
      B('التحميل من هذا الرابط', 'Download at this link'),
      B('‏`/files/p-2027-v3.pdf`', '`/files/p-2027-v3.pdf`')
    ], B('يُفهم وحده في قائمة الروابط، ويقول ما الذي سيُفتح.', 'It is understood alone in a list of links, and says what will open.')),
    Q(B('«أضف إلى السلة» تبقى في الصفحة نفسها. ما العنصر الصحيح؟', '“Add to the basket” stays on the same page. What is the right element?'), [
      '`<button>`',
      '`<a href="#">`',
      '`<div>`',
      '`<a>`'
    ], B('يفعل شيئاً ولا يذهب إلى مكان، ويعمل باللوحة بلا كود.', 'It does something and goes nowhere, and it works with the keyboard without any code.')),
    Q(B('الصورة `/img/cup.jpg` تعمل على جهازك، ومكسورة على `sami.github.io/shop/`. لماذا؟', 'The picture `/img/cup.jpg` works on your computer, and is broken on `sami.github.io/shop/`. Why?'), [
      B('الشرطة تبدأ من أصل الموقع', 'the slash starts at the site\'s root'),
      B('الخادم لا يقبل ملفات JPG', 'the server takes no JPG files'),
      B('اسم المجلد يجب أن يكون كبيراً', 'the folder needs capital letters'),
      B('الصورة تحتاج إلى `https` قبلها', 'the picture needs an `https` first')
    ], B('تبحث في `sami.github.io/img/` لا في `shop/img/`. احذف الشرطة.', 'It looks in `sami.github.io/img/`, and not in `shop/img/`. Remove the slash.')),
    O(B('رتّب أجزاء الصفحة من أعلى إلى أسفل:', 'Put the parts of a page in order, from top to bottom.'), [
      B('رابط التخطي', 'the skip link'),
      B('‏`<header>` وفيه `<nav>`', 'the `<header>` with the `<nav>`'),
      B('‏`<main>` وفيه `<h1>`', 'the `<main>` with the `<h1>`'),
      B('‏`<footer>`', 'the `<footer>`')
    ], B('رابط التخطي أولاً، وإلا فمن يحتاجه يكون قد مر على القائمة.', 'The skip link is first, or those who need it have already gone through the menu.'))
  ]
};
