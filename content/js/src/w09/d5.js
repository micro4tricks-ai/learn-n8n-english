// JavaScript week 9, day 5 — a page for everyone and for the search: four checks without a tool, the keyboard and the focus, ARIA with care, one page for one question (title, h1, description), and the card that shows when a link is shared.
// Checked 2027-01-02 in Edge. Nothing here promises a place in the search results: nobody can.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صفحة للجميع، ويجدها الناس', 'A page for everyone, that people can find'),
  goal: B('تفحص صفحتك في خمس دقائق بلا أداة، وتجعلها تعمل بلوحة المفاتيح وقارئ الشاشة، وتستخدم ARIA حين تلزم فقط، وتكتب لكل صفحة سؤالاً واحداً وعنواناً وبطاقة مشاركة.',
        'Check your page in five minutes without a tool, make it work with a keyboard and a screen reader, use ARIA only where it is needed, and give each page one question, a title and a card to share.'),
  learn: [
    L(B('أربعة فحوص بلا أي أداة', 'Four checks without any tool'),
      B('موقع جميل، وعميل لا يستطيع الشراء منه: يده مكسورة فلا يستخدم الفأرة. أو نظره ضعيف فيكبّر الصفحة. أو لا يرى، فيسمعها. أو هو أنت، والشمس على شاشة هاتفك.\n\n**إمكانية الوصول** (accessibility، وتُكتب a11y) معناها أن يستخدم الصفحة **كل** هؤلاء. وكثير من الجهات الحكومية والشركات الكبيرة تشترطها.\n\nافتح أي صفحة وجرّب، في خمس دقائق:\n\n| الفحص | كيف؟ | تنجح إذا |\n|---|---|---|\n| لوحة المفاتيح | ابعد الفأرة. Tab، وShift+Tab، وEnter | وصلت إلى كل شيء، ورأيت **أين أنت** |\n| التكبير | Ctrl و`+` حتى 200% | لم يختفِ كلام، ولم تحتج إلى التمرير يميناً ويساراً |\n| بلا صور | أفسد عنوان صورة من `Inspect` | فهمت ما كان فيها |\n| العناوين وحدها | اقرأ `h1` ثم كل `h2` | فهمت الصفحة منها |\n\n**والخبر الجيد:** ما كتبته في الأيام الأربعة هو أكثر العمل. ‏`<button>` و`<label>` و`<nav>` و`alt` والعناوين المرتبة، كلها تعمل مع قارئ الشاشة بلا سطر زائد. المشكلات تأتي غالباً حين يستبدلها أحد بـ`<div>`.\n\nوتستطيع أن تسمع صفحتك الآن: في ويندوز اضغط Ctrl وWin وEnter، فيعمل Narrator. والمفاتيح نفسها توقفه.',
        'A beautiful site, and a customer who cannot buy from it: with a broken hand they do not use a mouse. Or their sight is weak, and they make the page large. Or they do not see, and listen to it. Or it is you, with the sun on your phone.\n\n**Accessibility** (also written a11y) means that **all** of them can use the page. Many public offices and large companies ask for it.\n\nOpen any page and try, in five minutes:\n\n| The check | How? | It passes if |\n|---|---|---|\n| The keyboard | put the mouse away. Tab, Shift+Tab, Enter | you reached everything, and saw **where you are** |\n| Making it large | Ctrl and `+` up to 200% | no words were lost, and you did not scroll to the sides |\n| No pictures | spoil the address of a picture with `Inspect` | you understood what was in it |\n| Only the headings | read the `h1` and then each `h2` | you understood the page from them |\n\n**The good news:** what you wrote in the last four days is most of the work. `<button>`, `<label>`, `<nav>`, `alt` and headings in order all work with a screen reader without one line more. Problems mostly come when somebody puts a `<div>` in their place.\n\nAnd you can listen to your page now: on Windows press Ctrl, Win and Enter, and Narrator starts. The same keys stop it.'),
      `<h1>Mokha Coffee</h1>
<h4>Our coffee</h4>
<p><img src="cup.jpg"> 92 SAR</p>
<div class="button">Order now</div>
<p><input name="phone" placeholder="Phone"></p>
<p><a href="menu.html"></a></p>

<script>
  const found = [];
  const levels = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map(h => Number(h.tagName[1]));
  levels.forEach((level, i) => { if (i > 0 && level > levels[i - 1] + 1) found.push(\`a heading jumps from h\${levels[i - 1]} to h\${level}\`); });
  for (const img of document.querySelectorAll("img:not([alt])")) found.push("a picture without alt: " + img.getAttribute("src"));
  for (const field of document.querySelectorAll("input, select, textarea")) if (!field.labels.length) found.push("a field without a label: " + field.name);
  for (const a of document.querySelectorAll("a")) if (!a.textContent.trim()) found.push("an empty link: " + a.getAttribute("href"));
  found.forEach(problem => console.log("-", problem));
  console.log(found.length, "problems found by the program");
</script>`,
      B('البرنامج وجد أربعاً وفاتته واحدة: ‏`div` اسمه `button` لا يصل إليه Tab ولا يعمل بـEnter. الأدوات تجد جزءاً من المشكلات فقط. «صفر أخطاء» ليست معناها أن الصفحة صالحة: جرّب بيدك.', 'The program found four and missed one: a `div` called `button`, which Tab does not reach and Enter does not work. Tools find only a part of the problems. “No errors” does not mean that the page is good: try it by hand.'), { run: 'html' }),
    L(B('لوحة المفاتيح، وأين أنت الآن', 'The keyboard, and where you are now'),
      B('**التركيز** (focus) هو العنصر الذي يستقبل لوحة المفاتيح الآن. Tab ينقله إلى التالي.\n\n**ما الذي يقف عنده Tab؟** الروابط التي لها `href`، والأزرار، والحقول. لا الفقرات ولا الصور ولا `<div>`.\n\n**وبأي ترتيب؟** بترتيب **الكود**. فإذا كان الكود مرتباً كما يُقرأ، فالترتيب صحيح بلا عمل منك.\n\nوهناك خاصية تتدخل:\n\n| القيمة | المعنى | متى؟ |\n|---|---|---|\n| `tabindex="0"` | أدخله في الترتيب | نادراً: أداة كتبتها بنفسك |\n| `tabindex="-1"` | لا يصل إليه Tab، ويصل إليه الكود أو الرابط | هدف رابط التخطي |\n| `tabindex="5"` | قبل الجميع | **أبداً**. يفسد ترتيب الصفحة كلها |\n\n**الإطار حول العنصر** هو علامة «أنت هنا». كثيرون يحذفونه بـ`outline: none` لأنه «قبيح». هذا مثل إخفاء مؤشر الفأرة. غيّر شكله إن شئت، ولا تحذفه.\n\n**رابط التخطي** من اليوم الثاني، كاملاً: مخفي فوق الشاشة، ويظهر حين يقف عنده التركيز. في المثال اضغط داخل المعاينة ثم Tab لتراه. وسطور `<style>` فيه من الأسبوع القادم، انسخها كما هي.',
        '**The focus** is the element that gets the keyboard now. Tab moves it to the next one.\n\n**Where does Tab stop?** At links that have an `href`, at buttons and at fields. Not at paragraphs, pictures or a `<div>`.\n\n**In which order?** In the order of the **code**. When the code stands in the order in which it is read, this is right without any work of yours.\n\nOne attribute changes it:\n\n| The value | What it means | When? |\n|---|---|---|\n| `tabindex="0"` | put it into the order | rarely: a tool that you wrote yourself |\n| `tabindex="-1"` | Tab does not reach it, but code or a link does | the target of the skip link |\n| `tabindex="5"` | before everybody else | **never**. It spoils the order of the whole page |\n\n**The line around the element** is the sign “you are here”. Many remove it with `outline: none`, as it is “ugly”. That is like hiding the mouse pointer. Change how it looks if you like, and do not remove it.\n\n**The skip link** of day 2, complete: it is hidden above the screen, and shows when it gets the focus. In the example click into the preview and then press Tab to see it. The lines in `<style>` are from next week, so copy them as they are.'),
      `<style>
  .skip { position: absolute; top: -60px; background: #fff; padding: 8px; }
  .skip:focus { top: 8px; }
</style>
<a class="skip" href="#main">Skip to the content</a>
<nav><a href="coffee.html">Coffee</a> <a href="gifts.html">Gifts</a> <a>Soon: courses</a></nav>
<main id="main" tabindex="-1">
  <h1>Order</h1>
  <button tabindex="3">Pay</button>
  <label>Bags <input name="bags"></label>
  <div onclick="alert('sent')">Send</div>
</main>

<script>
  const all = [...document.querySelectorAll("a, button, input, div[onclick], main")];
  const canReach = el => el.tabIndex >= 0 && !(el.tagName === "A" && !el.hasAttribute("href"));
  const reached = all.filter(canReach);
  const first = reached.filter(el => el.tabIndex > 0), rest = reached.filter(el => el.tabIndex === 0);
  [...first, ...rest].forEach((el, i) => console.log("Tab", i + 1, "->", el.textContent.trim() || el.name));
  console.log("never reached:", all.filter(el => !canReach(el) && el.tagName !== "MAIN").map(el => el.textContent.trim()));
</script>`,
      B('زر الدفع جاء **أول شيء**، قبل رابط التخطي وقبل أن يكتب العميل العدد، بسبب رقم واحد. ومن يستخدم اللوحة لا يستطيع ضغط `Send` أبداً، لأنه `div`. أما `Soon: courses` فبلا `href`، فلا يقف عنده Tab، وهذا صحيح هنا.', 'The button to pay comes **first of all**, before the skip link and before the customer wrote how many, because of one number. And whoever uses the keyboard can never press `Send`, as it is a `div`. `Soon: courses` has no `href`, so Tab does not stop there, and here that is right.'), { run: 'html' }),
    L(B('ARIA: قليل منها، وبحذر', 'ARIA: a little, and with care'),
      B('‏ARIA خصائص تضيف معنى لما لا يكفيه HTML. وقاعدتها الأولى، من كتّابها أنفسهم: **إذا كان في HTML عنصر يفعل هذا فاستخدمه، ولا تستخدم ARIA.**\n\n‏`<div role="button">` **يقول** إنه زر، ولا **يصير** زراً: لا Tab، ولا Enter، ولا المسافة. أما `<button>` فكل هذا فيه.\n\n**المفيد منها لك الآن:**\n\n| الخاصية | متى؟ |\n|---|---|\n| `aria-label="Close"` | زر فيه رمز فقط، مثل ✕ |\n| `aria-hidden="true"` | رمز للزينة بجانب كلام، فلا يُقرأ |\n| `aria-describedby="id"` | شرح أو خطأ يخص حقلاً |\n| `aria-current="page"` | رابط الصفحة التي أنت فيها، في القائمة |\n| `aria-label` على `<nav>` | حين يكون في الصفحة أكثر من قائمة |\n\n**من أين يأتي اسم الزر؟** من `aria-label` إن وُجد، وإلا من الكلام داخله، ومنه `alt` الصورة. وزر فيه صورة بلا `alt` لا اسم له: يقول القارئ «زر» ويسكت.\n\n**وثلاثة أخطاء شائعة:**\n\n1. ‏`aria-label` تقول غير ما هو مكتوب. الزر عليه `Buy` والاسم `Submit form`: من يتحكم بصوته يقول «اضغط Buy» فلا يحدث شيء.\n2. ‏`aria-hidden="true"` على شيء يصل إليه Tab: يقف التركيز على لا شيء.\n3. ‏`aria-label` على `<div>` أو `<p>` بلا دور: أكثر القارئات تتجاهلها.',
        'ARIA is a set of attributes that add a meaning where HTML is not enough. Its first rule, from those who wrote it: **if HTML has an element that does this, use it, and do not use ARIA.**\n\nA `<div role="button">` **says** that it is a button, and does not **become** one: no Tab, no Enter, no space bar. A `<button>` has all of that.\n\n**What is useful to you now:**\n\n| The attribute | When? |\n|---|---|\n| `aria-label="Close"` | a button with only a sign in it, like ✕ |\n| `aria-hidden="true"` | a sign for decoration next to words, so that it is not read |\n| `aria-describedby="id"` | help or an error that belongs to a field |\n| `aria-current="page"` | in a menu, the link of the page that you are on |\n| `aria-label` on a `<nav>` | when the page has more than one menu |\n\n**Where does the name of a button come from?** From `aria-label` if there is one, and if not from the words inside it, and the `alt` of a picture is one of them. A button with a picture that has no `alt` has no name: the reader says “button” and is silent.\n\n**And three common mistakes:**\n\n1. The `aria-label` says something else than what is written. The button shows `Buy` and its name is `Submit form`: whoever works by voice says “click Buy”, and nothing happens.\n2. `aria-hidden="true"` on something that Tab reaches: the focus stands on nothing.\n3. An `aria-label` on a `<div>` or a `<p>` without a role: most readers pass over it.'),
      `<nav aria-label="Main"><a href="index.html" aria-current="page">Home</a> <a href="coffee.html">Coffee</a></nav>
<p><button aria-label="Close">✕</button>
<button>✕</button>
<button><span aria-hidden="true">🛒</span> Basket</button>
<button><img src="heart.svg"></button>
<button aria-label="Submit form">Buy</button></p>

<script>
  function nameOf(el) {
    if (el.getAttribute("aria-label")) return el.getAttribute("aria-label");
    const copy = el.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach(x => x.remove());
    const pictures = [...copy.querySelectorAll("img")].map(i => i.alt).join(" ");
    return (copy.textContent + " " + pictures).trim();
  }
  for (const b of document.querySelectorAll("button")) {
    const seen = b.textContent.trim(), name = nameOf(b);
    const words = /[a-z]/i.test(seen);
    console.log("seen:", (seen || "(picture)").padEnd(10), "heard:", (name || "NOTHING").padEnd(12), words && !name.includes(seen.replace("🛒", "").trim()) ? "<- not the same" : "");
  }
</script>`,
      B('الزر الثاني له «اسم» هو الرمز ✕ نفسه، ويُقرأ بطرق غريبة: «علامة ضرب»، أو لا شيء. الرموز ليست أسماء. اكتب `aria-label` بما **يفعله** الزر.', 'The second button has a “name”: the sign ✕ itself, and it is read in strange ways, as “multiplication”, or not at all. Signs are no names. Write an `aria-label` with what the button **does**.'), { run: 'html' }),
    L(B('صفحة واحدة لسؤال واحد', 'One page for one question'),
      B('**SEO** معناه أن يجد الناس صفحتك في البحث. وكثير مما يُباع باسمه وهم. والأساس الذي بيدك بسيط:\n\n**ابدأ من السؤال.** من يكتب «مطحنة قهوة للمنزل» يريد أن يقارن ويختار. ومن يكتب «سعر Brava» يريد رقماً. هذان سؤالان، فهما **صفحتان**. وصفحة تجيب عن كل شيء لا تجيب عن شيء جيداً.\n\nاكتب السؤال في جملة قبل أن تكتب الصفحة: «يريد الزائر أن …». ثم:\n\n| المكان | ماذا تكتب؟ |\n|---|---|\n| `<title>` | جواب السؤال في سطر، والمهم أولاً: `Brava coffee grinder: price and sizes – Mokha Coffee` |\n| `<h1>` | الموضوع نفسه بكلام الناس، مرة واحدة |\n| `<meta name="description">` | جملتان تقنعان بالضغط. لا ترفع الترتيب، وقد يعرض البحث غيرها |\n| `<h2>` | الأسئلة التالية: الأحجام، والتوصيل، والضمان |\n| العنوان | قصير ومفهوم: `/coffee/brava-grinder` |\n| الروابط | من صفحاتك الأخرى إليها، بكلام يصفها |\n\n**كل صفحة لها `<title>` وحدها.** عشرون صفحة اسمها `Home` لا يعرف أحد أيها يفتح، لا في البحث ولا في ألسنة المتصفح.\n\n**وما لا يفيد:** ‏`<meta name="keywords">` (يتجاهلها Google)، وتكرار الكلمة عشرين مرة، وكلام مخفي بلون الخلفية (هذا غش، وقد يحذف صفحتك من النتائج).\n\nولا أحد يضمن لك المركز الأول، مهما دفعت.',
        '**SEO** means that people find your page in a search. Much of what is sold under that name is a dream. The ground that you can lay is simple:\n\n**Begin with the question.** Whoever writes “coffee grinder for home” wants to compare and choose. Whoever writes “Brava price” wants a number. These are two questions, so they are **two pages**. A page that answers everything answers nothing well.\n\nWrite the question in one sentence before you write the page: “the visitor wants to …”. And then:\n\n| The place | What do you write? |\n|---|---|\n| `<title>` | the answer in one line, with what matters first: `Brava coffee grinder: price and sizes – Mokha Coffee` |\n| `<h1>` | the same subject in people\'s words, once |\n| `<meta name="description">` | two sentences that make people press. It does not lift your place, and the search may show other words |\n| `<h2>` | the next questions: sizes, delivery, guarantee |\n| The address | short and understood: `/coffee/brava-grinder` |\n| The links | from your other pages to this one, in words that say what it is |\n\n**Each page has its own `<title>`.** With twenty pages called `Home` nobody knows which to open, not in the search and not in the tabs of the browser.\n\n**And what does not help:** `<meta name="keywords">` (Google ignores it), the same word twenty times, and hidden words in the colour of the background (that is cheating, and it can take your page out of the results).\n\nAnd nobody can promise you the first place, whatever you pay.'),
      `const pages = [
  { path: "/", title: "Home", h1: ["Welcome"], wants: "find out what this shop is" },
  { path: "/coffee/brava-grinder", title: "Brava coffee grinder: price and sizes – Mokha Coffee", h1: ["Brava coffee grinder"], wants: "know the price of one grinder" },
  { path: "/p?id=7", title: "Home", h1: [], wants: "" },
  { path: "/grinders", title: "Grinders", h1: ["Grinders", "Offers"], wants: "compare grinders and buy beans and book a course" }
];

const used = {};
for (const page of pages) used[page.title] = (used[page.title] ?? 0) + 1;

for (const page of pages) {
  const notes = [];
  if (used[page.title] > 1) notes.push(\`the title "\${page.title}" is used \${used[page.title]} times\`);
  if (page.h1.length !== 1) notes.push(\`\${page.h1.length} h1\`);
  if (!page.wants) notes.push("nobody wrote what the visitor wants");
  if (page.wants.split(" and ").length > 2) notes.push("several questions in one page");
  if (page.path.includes("?")) notes.push("the address says nothing");
  console.log(page.path.padEnd(23), notes.length ? notes.join("; ") : "ok");
}`,
      B('تغيير عنوان صفحة ناجحة «لتحسينها»، أو تغيير رابطها، بلا تحويل من القديم. كل الروابط التي وضعها الناس تصير مكسورة، وتضيع سنوات. غيّر الكلام متى شئت، ولا تغيّر **الرابط** بلا تحويل.', 'Changing the address of a page that does well, to “improve” it, without sending the old address to the new one. All the links that people made are broken, and years are lost. Change the words when you like, and never the **address** without a redirect.'), { run: 'js' }),
    L(B('بطاقة الرابط حين يُشارك', 'The card when a link is shared'),
      B('ترسل رابط الصفحة في واتساب، فتظهر صورة وعنوان وجملة. أو يظهر الرابط عارياً. الفرق أربعة أسطر في `<head>`، اسمها **Open Graph**:\n\n```html\n<meta property="og:title" content="House blend, roasted on Sunday">\n<meta property="og:description" content="250 g or 1 kg, delivered the same day in Riyadh.">\n<meta property="og:image" content="https://mokha.example/img/share-house-blend.jpg">\n<meta property="og:url" content="https://mokha.example/coffee/house-blend">\n```\n\nانتبه: هنا الخاصية `property` لا `name`.\n\n- **الصورة بعنوان كامل** يبدأ بـ`https://`. العنوان النسبي لا يعمل: من يقرؤه برنامج في موقع آخر.\n- **عرضها** نحو 1200×630، والكلام فيها قليل وكبير: تظهر صغيرة على الهاتف.\n- **التطبيقات تحفظ البطاقة.** غيّرت الصورة وما زالت القديمة تظهر؟ أعطها اسماً جديداً.\n- **لا تحتاج JavaScript**، ولا تستطيع أن تضيفها به: أكثر هذه البرامج تقرأ HTML كما وصل، ولا تشغّل الكود.\n\n**وأسطر أخرى تفيد في `<head>`:**\n\n| السطر | الفائدة |\n|---|---|\n| `<link rel="icon" href="/icon.svg">` | الأيقونة في اللسان |\n| `<link rel="canonical" href="https://…">` | هذا هو العنوان الأصلي، إن فُتحت الصفحة بأكثر من رابط |\n| `<meta name="robots" content="noindex">` | لا تضع هذه الصفحة في البحث. مناسب لصفحة «شكراً» |\n\nو`noindex` **ليست قفلاً**. الصفحة ما زالت مفتوحة لمن يعرف رابطها.',
        'You send the link of a page in WhatsApp, and a picture, a title and a sentence show. Or the link shows bare. The difference is four lines in the `<head>`, called **Open Graph**:\n\n```html\n<meta property="og:title" content="House blend, roasted on Sunday">\n<meta property="og:description" content="250 g or 1 kg, delivered the same day in Riyadh.">\n<meta property="og:image" content="https://mokha.example/img/share-house-blend.jpg">\n<meta property="og:url" content="https://mokha.example/coffee/house-blend">\n```\n\nTake care: here the attribute is `property`, and not `name`.\n\n- **The picture has a full address** that begins with `https://`. A relative one does not work: a program on another site reads it.\n- **Its size** is about 1200×630, with few and large words: on a phone it shows small.\n- **The apps keep the card.** You changed the picture and still see the old one? Give it a new name.\n- **It needs no JavaScript**, and you cannot add it that way: most of these programs read the HTML as it arrives, and do not run the code.\n\n**And other lines that help in the `<head>`:**\n\n| The line | What it does |\n|---|---|\n| `<link rel="icon" href="/icon.svg">` | the icon in the tab |\n| `<link rel="canonical" href="https://…">` | this is the real address, if the page opens with more than one |\n| `<meta name="robots" content="noindex">` | do not put this page into the search. Right for a “thank you” page |\n\nAnd `noindex` **is no lock**. The page is still open to anybody who knows its address.'),
      `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>House blend: price and taste – Mokha Coffee</title>
  <meta name="description" content="Our daily coffee, roasted on Sunday. 250 g or 1 kg, delivered the same day in Riyadh.">
  <meta property="og:title" content="House blend, roasted on Sunday">
  <meta property="og:image" content="img/share.jpg">
  <meta name="og:description" content="250 g or 1 kg, the same day in Riyadh.">
</head>
<body>
  <h1>House blend</h1>
  <script>
    const og = name => document.querySelector(\`meta[property="og:\${name}"]\`)?.content;
    for (const name of ["title", "description", "image", "url"]) {
      const value = og(name);
      let note = value ? "ok" : "missing";
      if (name === "image" && value && !value.startsWith("https://")) note = "needs a full address";
      console.log(("og:" + name).padEnd(15), note.padEnd(21), value ?? "");
    }
  </script>
</body>
</html>`,
      B('‏`og:description` مكتوبة في الصفحة، والفحص يقول `missing`: كُتبت بـ`name` بدل `property`. بعض التطبيقات يسامح وبعضها لا. جرّب الرابط في التطبيق الذي يستخدمه عملاؤك، لا في واحد فقط.', '`og:description` is written in the page, and the check says `missing`: it was written with `name` and not with `property`. Some apps forgive that and some do not. Try the link in the app that your customers use, and not in one alone.'), { run: 'html' })
  ],
  practice: [
    P('أصلح المشكلات الأربع في المثال الأول، ثم الخامسة التي لم يجدها البرنامج.', 'Repair the four problems of the first example, and then the fifth that the program did not find.', '‏`0 problems found`، و`Order now` صار `<button>`.', '`0 problems found`, and `Order now` is a `<button>`.'),
    P('في مثال التركيز احذف `tabindex="3"`، واجعل `Send` زراً. اقرأ الترتيب الجديد.', 'In the example of the focus remove `tabindex="3"`, and make `Send` a button. Read the new order.', 'رابط التخطي أولاً، و`Send` في الآخر.', 'The skip link is first, and `Send` is last.'),
    P('في مثال ARIA أصلح الأزرار التي لا اسم لها، أو اسمها غير ما يظهر.', 'In the example of ARIA repair the buttons that have no name, or another name than what shows.', 'لا `NOTHING` ولا `not the same`، ولكل رمز كلمة.', 'No `NOTHING`, no `not the same`, and a word for each sign.'),
    P('في مثال SEO أعطِ كل صفحة ما ينقصها. والصفحة الأخيرة: اجعلها ثلاث صفحات.', 'In the example of SEO give each page what it lacks. And the last page: make it three.', 'ستة أسطر `ok`، وكل صفحة لسؤال واحد.', 'Six `ok` lines, and each page for one question.'),
    P('في المثال الأخير أصلح البطاقة حتى تصير الأسطر الأربعة `ok`.', 'In the last example repair the card until the four lines are `ok`.', 'غيّر `name` إلى `property`، واكتب الصورة بعنوان كامل، وأضف `og:url`.', 'Change `name` to `property`, write the picture with a full address, and add `og:url`.'),
    P('شغّل Narrator (‏Ctrl وWin وEnter) على صفحة منتج في متجر تعرفه، وأغلق عينيك. هل تستطيع شراء شيء؟', 'Start Narrator (Ctrl, Win and Enter) on a product\'s page in a shop you know, and close your eyes. Could you buy something?', 'لاحظ كم مرة سمعت «زر» أو «رابط» بلا اسم.', 'Notice how often you heard “button” or “link” without a name.')
  ],
  drills: [
    G('html', B('أعطِ كل زر اسماً يُسمع: الأول رمز `✕` يغلق، واسمه `Close`. والثاني رمز وكلمة: اجعل الرمز لا يُقرأ. ولا تغيّر ما يظهر.', 'Give each button a name that is heard: the first is the sign `✕`, which closes, and its name is `Close`. The second has a sign and a word: let the sign not be read. Do not change what shows.'),
      `<button>✕</button>
<button><span>★</span> Save</button>`,
      `const b = $$('button')
expect(b.length, 2, 'buttons')
expect(b.map(text), ['✕', '★ Save'], 'what shows')
expect(b[0].getAttribute('aria-label'), 'Close', 'the name of the first')
expect(need('button span').getAttribute('aria-hidden'), 'true', 'the star is not read')
assert(!b[1].hasAttribute('aria-label') || b[1].getAttribute('aria-label') === 'Save', 'the second already has a name: the word in it')`,
      [B('‏`aria-label` على الزر الأول.', 'An `aria-label` on the first button.'), B('‏`aria-hidden="true"` على `span` الرمز فقط، لا على الزر.', '`aria-hidden="true"` only on the `span` of the sign, and not on the button.')],
      `<button aria-label="Close">✕</button>
<button><span aria-hidden="true">★</span> Save</button>`, { h: 110 }),
    G('html', B('أصلح الصفحة لمن يستخدم لوحة المفاتيح: ‏`Order now` يصير زراً حقيقياً، و`Menu` رابطاً إلى `menu.html`، ولا رقم `tabindex` أكبر من صفر.', 'Repair the page for those who use the keyboard: `Order now` becomes a real button, `Menu` a link to `menu.html`, and no `tabindex` is above zero.'),
      `<div class="button">Order now</div>
<span class="link">Menu</span>
<label>Bags <input name="bags" tabindex="5"></label>`,
      `const b = $$('button').find(x => text(x) === 'Order now')
assert(b, 'there is no button with the words Order now')
assert(b.tabIndex === 0 && !b.disabled, 'Tab does not reach the button')
const a = $$('a[href]').find(x => text(x) === 'Menu')
assert(a, 'there is no link with the word Menu')
expect(a.getAttribute('href'), 'menu.html', 'the address of the link')
expect($$('[tabindex]').filter(x => x.tabIndex > 0).length, 0, 'elements with a tabindex above zero')
assert($('[name="bags"]'), 'the field bags is gone')`,
      [B('‏`<button>` و`<a href>` يصل إليهما Tab بلا أي خاصية.', 'Tab reaches a `<button>` and an `<a href>` without any attribute.'), B('احذف `tabindex="5"` من الحقل، ولا تضع مكانها شيئاً.', 'Remove `tabindex="5"` from the field, and put nothing in its place.')],
      `<button>Order now</button>
<a href="menu.html">Menu</a>
<label>Bags <input name="bags"></label>`, { h: 130 }),
    G('html', B('أضف رابط تخطٍّ `Skip to the content` أول شيء في الصفحة، يذهب إلى `main`. وقل في القائمة إن `Coffee` هي الصفحة الحالية.', 'Add a skip link `Skip to the content` as the first thing of the page, that goes to the `main`. And say in the menu that `Coffee` is the page you are on.'),
      `<nav>
  <a href="index.html">Home</a>
  <a href="coffee.html">Coffee</a>
</nav>
<main>
  <h1>Our coffee</h1>
</main>`,
      `const links = $$('a[href]')
expect(text(links[0]), 'Skip to the content', 'the first link of the page')
const goal = document.getElementById((links[0].getAttribute('href') || '').slice(1))
assert(goal && goal.tagName === 'MAIN', 'the skip link has to go to the id of main')
expect($$('[aria-current="page"]').map(text), ['Coffee'], 'the page you are on')`,
      [B('أعطِ `main` ‏`id`، واكتبه بعد `#` في الرابط.', 'Give `main` an `id`, and write it after the `#` in the link.'), B('‏`aria-current="page"` على رابط `Coffee` وحده.', '`aria-current="page"` on the link `Coffee` alone.')],
      `<a href="#main">Skip to the content</a>
<nav>
  <a href="index.html">Home</a>
  <a href="coffee.html" aria-current="page">Coffee</a>
</nav>
<main id="main">
  <h1>Our coffee</h1>
</main>`, { h: 170 }),
    G('html', B('صفحة عن مطحنة Brava. أكمل الرأس: ‏`title` فيه `Brava` واسم المتجر `Mokha Coffee`، ووصف من 50 حرفاً على الأقل فيه `Brava`، و`og:title`، و`og:image` بعنوان كامل. واجعل في الصفحة `h1` واحداً.', 'A page about the Brava grinder. Complete the head: a `title` with `Brava` and the shop\'s name `Mokha Coffee`, a description of 50 characters at least with `Brava` in it, an `og:title`, and an `og:image` with a full address. And let the page have one `h1`.'),
      `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Home</title>
</head>
<body>
  <h1>Mokha Coffee</h1>
  <h1>Brava grinder</h1>
  <p>420 SAR, with a guarantee of two years.</p>
</body>
</html>`,
      `assert(/Brava/.test(document.title) && /Mokha Coffee/.test(document.title), 'the title needs Brava and Mokha Coffee')
assert(document.title.indexOf('Brava') < document.title.indexOf('Mokha Coffee'), 'the title: what matters first, and then the shop')
const d = need('meta[name="description"]').content
assert(d.length >= 50 && /Brava/.test(d), 'the description: 50 characters at least, with Brava')
assert(need('meta[property="og:title"]').content.trim(), 'og:title is empty')
assert(need('meta[property="og:image"]').content.startsWith('https://'), 'og:image needs a full address')
expect($$('h1').length, 1, 'h1 in the page')
assert(/Brava/.test(text('h1')), 'the h1 says what this page is about')`,
      [B('‏`<meta name="description" content="…">` و`<meta property="og:title" content="…">`.', '`<meta name="description" content="…">` and `<meta property="og:title" content="…">`.'), B('اسم المتجر يصير `<p>` في الأعلى، و`h1` للمطحنة.', 'The shop\'s name becomes a `<p>` at the top, and the `h1` is for the grinder.')],
      `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Brava coffee grinder: price and guarantee – Mokha Coffee</title>
  <meta name="description" content="The Brava grinder for the home: 420 SAR, two years of guarantee, delivered in Riyadh.">
  <meta property="og:title" content="Brava grinder, 420 SAR">
  <meta property="og:image" content="https://mokha.example/img/brava-share.jpg">
</head>
<body>
  <p>Mokha Coffee</p>
  <h1>Brava grinder</h1>
  <p>420 SAR, with a guarantee of two years.</p>
</body>
</html>`, { h: 170 }),
    D(B('اكتب `sameTitles(pages)`: من قائمة `{ path, title }` أعد كائناً فيه كل عنوان تكرر، ومعه قائمة صفحاته. قارن بلا اعتبار لحجم الحروف والمسافات حولها، واجعل المفتاح بحروف صغيرة.', 'Write `sameTitles(pages)`: from a list of `{ path, title }` give an object with each title that repeats and the list of its pages. Compare without regard to capitals and the spaces around, and write the key in small letters.'),
      `function sameTitles(pages) {
  const byTitle = {};
  for (const p of pages) byTitle[p.title] = p.path;
  return byTitle;
}`,
      { test: `expect(sameTitles([{ path: '/', title: 'Home' }, { path: '/a', title: 'Prices' }, { path: '/b', title: ' home ' }]), { home: ['/', '/b'] }, 'one title twice')
expect(sameTitles([{ path: '/', title: 'Home' }]), {}, 'nothing repeats')` },
      [B('اجمع أولاً كل الصفحات تحت عنوانها في قوائم.', 'First collect all pages below their title, in lists.'), B('ثم أبقِ ما طول قائمته أكبر من 1: ‏`Object.entries` و`filter` و`Object.fromEntries`.', 'Then keep those whose list is longer than 1: `Object.entries`, `filter`, `Object.fromEntries`.')],
      `function sameTitles(pages) {
  const byTitle = {};
  for (const p of pages) {
    const key = p.title.trim().toLowerCase();
    (byTitle[key] ??= []).push(p.path);
  }
  return Object.fromEntries(Object.entries(byTitle).filter(([, paths]) => paths.length > 1));
}`)
  ],
  code: [
    C(B('رأس كامل لصفحة منتج', 'A complete head for a product\'s page'), `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>House blend: price and taste – Mokha Coffee</title>
  <meta name="description" content="Two sentences that answer the question and make people press.">
  <link rel="canonical" href="https://mokha.example/coffee/house-blend">
  <link rel="icon" href="/icon.svg">

  <meta property="og:title" content="House blend, roasted on Sunday">
  <meta property="og:description" content="250 g or 1 kg, the same day in Riyadh.">
  <meta property="og:image" content="https://mokha.example/img/share-house-blend.jpg">
  <meta property="og:url" content="https://mokha.example/coffee/house-blend">
</head>`, { show: 1, lang: 'html' })
  ],
  words: [
    W('accessibility', 'إمكانية الوصول للجميع', 'that everybody can use a page, also without eyes or a mouse', 'Accessibility is checked before we publish.'),
    W('screen reader', 'قارئ الشاشة', 'a program that reads a page aloud', 'The screen reader says the alt text.'),
    W('focus', 'التركيز: العنصر الذي يستقبل اللوحة', 'the element that gets the keyboard now', 'Press Tab to move the focus.'),
    W('ARIA', 'خصائص معنى تكمل HTML', 'attributes that add a meaning where HTML has none', 'No ARIA is better than wrong ARIA.'),
    W('SEO', 'أن يجدك الناس في البحث', 'work that helps people find a page in a search', 'Good SEO begins with one clear question.'),
    W('Open Graph', 'بيانات بطاقة المشاركة', 'lines in the head that make the card of a shared link', 'The Open Graph picture was the old one.')
  ],
  read: [
    R('web.dev: Learn Accessibility', 'https://web.dev/learn/accessibility', 'دورة مرتبة، وفي آخر كل فصل أسئلة.', 'A course in order, with questions at the end of each part.'),
    R('Google: SEO starter guide', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', 'ما تقوله Google نفسها، ومنه قائمة بما لا يفيد.', 'What Google itself says, with a list of what does not help.')
  ],
  challenge: B('اختر صفحة أحببتها، واعمل عليها الفحوص الأربعة من الدرس الأول. اكتب تقريراً من خمسة أسطر لصاحبها: ما وجدته، ومن يتأذى منه، وكيف يُصلح بسطر HTML.',
        'Choose a page that you like, and do the four checks of the first lesson on it. Write a report of five lines to its owner: what you found, who is hurt by it, and how one line of HTML repairs it.'),
  quiz: [
    T(B('أي خاصية، مع قيمتها، تقول لقارئ الشاشة «أنت في هذه الصفحة» على رابط في القائمة؟', 'Which attribute, with its value, tells a screen reader “you are on this page” on a link in the menu?'), ['aria-current="page"', 'aria-current=\'page\'', 'aria-current=page'], B('تُوضع على رابط واحد في القائمة: رابط الصفحة المفتوحة.', 'It goes on one link of the menu: that of the page which is open.'), {}),
    T(B('هذه أربعة عناصر: رابط له `href`، و`div`، وزر، وحقل نص. عند كم منها يقف Tab؟', 'Here are four elements: a link with an `href`, a `div`, a button and a text field. At how many of them does Tab stop?'), ['3', 'three'], B('كلها ما عدا `div`. ولهذا يجب أن يكون ما يُضغط زراً أو رابطاً.', 'At all of them but the `div`. That is why what is pressed has to be a button or a link.'), {}),
    T(B('اكتب اسم الخاصية في سطر Open Graph: `<meta ____="og:title" content="…">`', 'Write the name of the attribute in an Open Graph line: `<meta ____="og:title" content="…">`'), ['property'], B('الوصف العادي يستخدم `name`، وهذه تستخدم `property`.', 'The usual description has a `name`, and these have a `property`.'), {}),
    Q(B('زر فيه رمز سلة فقط. ما الأفضل؟', 'A button has only the sign of a basket in it. What is best?'), [
      B('‏`<button aria-label="Basket">`', '`<button aria-label="Basket">`'),
      B('‏`<div role="button" title="Basket">`', '`<div role="button" title="Basket">`'),
      B('‏`<button aria-hidden="true">`', '`<button aria-hidden="true">`'),
      B('‏`<button tabindex="1">`', '`<button tabindex="1">`')
    ], B('زر حقيقي وله اسم يُسمع. والثاني يقول إنه زر ولا يعمل باللوحة.', 'It is a real button with a name that is heard. The second says it is a button, and does not work with the keyboard.')),
    Q(B('المصمم يريد حذف الإطار حول الأزرار عند Tab. ماذا تقول؟', 'The designer wants to remove the line around buttons when you press Tab. What do you say?'), [
      B('نغيّر شكله ولا نحذفه', 'we change its look and keep it'),
      B('نحذفه، فلا أحد يستخدم Tab', 'we remove it, nobody uses Tab'),
      B('نحذفه ونضيف `tabindex="1"`', 'we remove it and add `tabindex="1"`'),
      B('نتركه على الهاتف فقط', 'we keep it only on phones')
    ], B('هو علامة «أنت هنا». من دونه يضغط الناس Enter وهم لا يعرفون على ماذا.', 'It is the sign “you are here”. Without it people press Enter and do not know on what.')),
    Q(B('أداة الفحص تقول: «صفر أخطاء». ماذا تعرف الآن؟', 'The checking tool says: “no errors”. What do you know now?'), [
      B('أن ما تستطيع فحصه سليم', 'what it is able to check is fine'),
      B('أن الصفحة صالحة للجميع', 'the page is good for everybody'),
      B('أن الصفحة ستظهر أولاً في البحث', 'the page will be first in the search'),
      B('أن النصوص البديلة مفيدة', 'the alt texts are helpful')
    ], B('تعرف الأداة أن `alt` موجود، ولا تعرف هل يصف الصورة. جرّب بيدك.', 'The tool knows that there is an `alt`, and not whether it describes the picture. Try by hand.')),
    Q(B('أي `<title>` أفضل لصفحة مطحنة Brava؟', 'Which `<title>` is best for the page of the Brava grinder?'), [
      B('‏`Brava grinder: price and sizes – Mokha`', '`Brava grinder: price and sizes – Mokha`'),
      B('‏`Mokha Coffee – Home – Products – Page 7`', '`Mokha Coffee – Home – Products – Page 7`'),
      B('‏`grinder, coffee grinder, best grinder, buy`', '`grinder, coffee grinder, best grinder, buy`'),
      B('‏`Welcome to the official site of our shop`', '`Welcome to the official site of our shop`')
    ], B('يبدأ بما يبحث عنه الناس، ويقول ماذا سيجدون، ثم اسم المتجر.', 'It begins with what people look for, says what they will find, and then names the shop.')),
    Q(B('صورة المشاركة لا تظهر في واتساب: ‏`og:image` قيمتها `img/share.jpg`. ما السبب؟', 'The picture of the card does not show in WhatsApp: `og:image` is `img/share.jpg`. Why?'), [
      B('تحتاج إلى عنوان كامل بـ`https://`', 'it needs a full address with `https://`'),
      B('الصورة يجب أن تكون بصيغة PNG دائماً', 'the picture must always be a PNG'),
      B('يجب أن تُضاف بـJavaScript', 'it has to be added with JavaScript'),
      B('تحتاج إلى `alt` في `<head>`', 'it needs an `alt` in the `<head>`')
    ], B('يقرؤها برنامج في موقع آخر، ولا يعرف من أين يبدأ العنوان النسبي.', 'A program on another site reads it, and does not know where a relative address begins.')),
    O(B('تكتب صفحة جديدة لمنتج. رتّب العمل:', 'You write a new page for a product. Put the work in order.'), [
      B('أكتب ما يريده الزائر في جملة', 'I write what the visitor wants in one sentence'),
      B('أكتب `h1` وعناوين `h2` التي تجيب عنه', 'I write the `h1` and the `h2` headings that answer it'),
      B('أكتب الكلام والصور مع `alt`', 'I write the words and the pictures with their `alt`'),
      B('أكتب `title` والوصف وبطاقة المشاركة', 'I write the `title`, the description and the card'),
      B('أجرّب باللوحة وبالتكبير، ثم أنشر', 'I try the keyboard and 200%, and then publish')
    ], B('السؤال أولاً، لأن كل ما بعده يجيب عنه. والتجربة قبل النشر لا بعده.', 'The question comes first, as all the rest answers it. And you try before you publish, and not after.'))
  ]
};
