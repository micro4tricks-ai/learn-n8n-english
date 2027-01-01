// JavaScript week 9, day 6 — review, the project (a page for the shop in HTML only, from a list of messages that correct one another, with a checker that the page loads), and the test of the week.
// The project was checked 2027-01-02 in Edge: the solution gets 25 of 25, a bare page gets 3, and each of 34 single mistakes put in on purpose gets less than 25.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع: صفحة المتجر', 'Review and project: the page of the shop'),
  goal: B('تكتب صفحة كاملة من رسائل متفرقة: رأس، وأقسام، وجدول أسعار، ونموذج طلب، وأسئلة. ويفحصها برنامج، ثم تفحصها أنت بلوحة المفاتيح.',
        'Write a whole page from scattered messages: a head, parts, a table of prices, a form to order, and questions. A program checks it, and then you check it with the keyboard.'),
  review: [
    B('كل صفحة تبدأ بـ`<!doctype html>`، ثم اللغة والاتجاه، والترميز، و`viewport`، و`title` خاص بها.', 'Each page begins with `<!doctype html>`, and then the language and the direction, the charset, the `viewport` and a `title` of its own.'),
    B('اختر العنصر بمعناه لا بشكله. و`div` حين لا توجد كلمة.', 'Choose an element by its meaning and not by its look. And a `div` when there is no word for it.'),
    B('كلام الرابط يُفهم وحده. تذهب: `<a href>`. تفعل: `<button>`.', 'The words of a link are understood alone. To go: `<a href>`. To do: `<button>`.'),
    B('لكل صورة `alt`، ولو كان فارغاً، ومقاسها الحقيقي. والجدول لبيانات، وله `caption` و`th`.', 'Each picture has an `alt`, even an empty one, and its real size. A table is for data, and has a `caption` and `th`.'),
    B('لكل حقل `label` و`name`. ومربع غير محدد لا يُرسل. والخادم يفحص مرة أخرى دائماً.', 'Each field has a `label` and a `name`. A box that is not ticked is not sent. And the server always checks again.'),
    B('جرّب باللوحة وبتكبير 200% قبل النشر. وصفحة واحدة لسؤال واحد.', 'Try the keyboard and 200% before you publish. And one page for one question.')
  ],
  project: B('**المشروع: صفحة المتجر.** صفحة واحدة كاملة لـMokha Coffee، بـHTML وحدها. ستبدو بسيطة جداً، وهذا مقصود: الأسبوع القادم تلبسها الشكل، وفي الأسبوع الثاني عشر يعمل النموذج. والصفحة الجيدة تُفهم وهي بلا شكل.\n\n**عندك في الأسفل:** `brief.txt` (رسائل هدى كما وصلت)، وصورتان، و`check.js` الذي يفحص الصفحة.\n\n**جهّز المجلد:**\n\n```text\nmokha/\n  index.html      <- you write this one\n  check.js\n  img/cup.svg\n  img/shop.svg\n```\n\nضع هذا السطر قبل `</body>` مباشرة، وافتح `index.html` بنقرتين:\n\n```html\n<script src="check.js"></script>\n```\n\nيظهر في آخر الصفحة عدد ما نجح من 25، ولكل ما فشل سببه. والفاحص يوقف إرسال النموذج أيضاً، ويعرض لك **ما كان سيُرسل**. حدّث الصفحة بعد كل تعديل.\n\n**ما يجب أن يكون في الصفحة:**\n\n1. رأس كامل، مع بطاقة المشاركة في واتساب.\n2. رابط تخطٍّ، ثم اسم المتجر وقائمة إلى أقسام الصفحة.\n3. الأسعار في جدول: ثلاثة أنواع، بربع كيلو وبكيلو.\n4. نموذج الطلب، وفيه **فقط** ما تحتاجه هدى. اجعل `action` هي `/orders`.\n5. ثلاثة أسئلة على الأقل تُفتح وتُغلق: التوصيل، والوقت، والإرجاع.\n6. الفروع وساعاتها مع صورة، وفي الذيل اتصال وبريد بضغطة واحدة.\n\n**انتبه للرسائل:** هدى صححت نفسها مرتين. وعمر يريد شيئاً؛ قرر أنت، واكتب السبب في سطر لهدى.\n\n**بأي لغة؟** كما تحب. بالعربية اكتب `lang="ar" dir="rtl"`، واترك أسماء الأنواع بالإنجليزية.\n\n**طريقة العمل:** اكتب أولاً جملة واحدة: ماذا يريد من يفتح هذه الصفحة؟ ثم العناوين وحدها. ثم املأ الأقسام من أعلى إلى أسفل، واحفظ في git بعد كل قسم.\n\nلا تنظر إلى الحل قبل 20 من 25. وحين تنتهي احذف سطر الفاحص: لا يُنشر.',
        '**The project: the page of the shop.** One whole page for Mokha Coffee, in HTML alone. It will look very plain, and that is meant: next week you give it its look, and in week 12 its form works. A good page is understood without any style.\n\n**You have, below:** `brief.txt` (Huda\'s messages as they came), two pictures, and `check.js`, which checks the page.\n\n**Make the folder:**\n\n```text\nmokha/\n  index.html      <- you write this one\n  check.js\n  img/cup.svg\n  img/shop.svg\n```\n\nPut this line just before `</body>`, and open `index.html` with a double click:\n\n```html\n<script src="check.js"></script>\n```\n\nAt the end of the page you see how many of the 25 passed, and the reason for each that failed. The checker also stops the form, and shows you **what would have been sent**. Load the page again after each change.\n\n**What the page has to have:**\n\n1. A complete head, with the card for WhatsApp.\n2. A skip link, and then the shop\'s name and a menu to the parts of the page.\n3. The prices in a table: three coffees, for a quarter of a kilo and for a kilo.\n4. The form to order, with **only** what Huda needs. Its `action` is `/orders`.\n5. Three questions at least that open and close: delivery, time, and giving back.\n6. The branches and their hours with a picture, and in the foot a call and a mail with one press.\n\n**Mind the messages:** Huda corrected herself twice. And Omar wants something; decide yourself, and write the reason to Huda in one line.\n\n**In which language?** As you like. In Arabic write `lang="ar" dir="rtl"`, and leave the names of the coffees in English.\n\n**How to work:** first write one sentence: what does somebody want who opens this page? Then only the headings. Then fill in the parts from top to bottom, and save to git after each part.\n\nDo not look at the solution before 20 of 25. And when you have finished take out the line of the checker: it is not published.'),
  data: `// ----- brief.txt -----
Messages from Huda, in the order in which they came

Mon 09:10  We need one page for the shop. People open it from a link in WhatsApp, on a phone.
Mon 09:12  They want to know: what do we have, what does it cost, and how do I order?
Mon 09:15  House blend: 250 g is 25, 1 kg is 92. Chocolate and nuts. Roasted on Sunday.
Mon 09:16  Yirgacheffe: 250 g is 30, 1 kg is 120. Flowers and lemon.
Mon 09:20  Decaf: 250 g is 28, 1 kg is 100.
Mon 09:31  All prices are in SAR, with VAT.
Mon 10:02  Delivery in Riyadh is 25. From 250 SAR on it is free.
Mon 10:05  The same day, if you order before 4.
Mon 10:40  Sorry, Yirgacheffe is 110 for the kilo, not 120!
Mon 11:15  You can give it back within 7 days, if the bag is closed.
Mon 11:20  We have three branches: Olaya, Malqa and Airport. Every day from 7 to 23.
Mon 12:00  Phone: 050 000 0000. From another country: +966 50 000 0000.
Mon 12:04  Mail: hello@mokha.example
Tue 08:30  In the order I need: the name, the phone, which coffee, how many bags (20 at most), and how it is ground.
Tue 08:31  Whole beans, filter or espresso. Most people take whole beans.
Tue 08:35  Omar asks for their date of birth too, for a present. What do you think?
Tue 09:02  Notes are good to have, but nobody has to write one.
Tue 09:40  Delivery is free from 200 on, I asked Sara.
Tue 10:00  The address will be https://mokha.example/ and the picture for WhatsApp is https://mokha.example/img/share.jpg

// ----- cup.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240">
  <rect width="480" height="240" fill="#f3e9dc"/>
  <path d="M150 80h150v60a60 60 0 0 1-60 60h-30a60 60 0 0 1-60-60z" fill="#704214"/>
  <path d="M300 95h20a28 28 0 0 1 0 56h-22" fill="none" stroke="#704214" stroke-width="12"/>
  <path d="M190 60q-12-14 0-28M225 60q-12-14 0-28M260 60q-12-14 0-28" fill="none" stroke="#a58a6f" stroke-width="6"/>
</svg>

// ----- shop.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240">
  <rect width="480" height="240" fill="#dfe8e3"/>
  <rect x="90" y="90" width="300" height="130" fill="#fff"/>
  <path d="M80 90h320l-24-44H104z" fill="#234f3b"/>
  <rect x="120" y="120" width="130" height="70" fill="#b9d3c6"/>
  <rect x="290" y="120" width="60" height="100" fill="#704214"/>
</svg>

// ----- check.js -----
// The checker of week 9. Put this line just before </body>, and take it out when you have finished:
//   <script src="check.js"></script>
// It also stops the order form, and shows what the form would send.
addEventListener("load", async () => {
  const $ = sel => document.querySelector(sel), $$ = sel => [...document.querySelectorAll(sel)];
  const words = el => (el ? el.textContent : "").replace(/\\s+/g, " ").trim();
  const meta = sel => $(sel)?.getAttribute("content")?.trim() ?? "";
  const body = words(document.body), fields = $$("form input:not([type=hidden]), form select, form textarea");
  const weak = ["here", "click here", "more", "read more", "link", "هنا", "اضغط هنا", "المزيد"];
  const results = [];
  // the real size of each picture (a lazy one may not have come yet, so a copy is fetched)
  const real = new Map(await Promise.all($$("img").map(img => new Promise(done => { const copy = new Image(); copy.onload = copy.onerror = () => done([img, { w: copy.naturalWidth, h: copy.naturalHeight }]); copy.src = img.src; }))));
  // a check gives "" when all is well, or the words that say what is wrong
  const check = (name, test) => { let why; try { why = test(); } catch (error) { why = error.message; } results.push({ name, why: why || "" }); };
  const first = pairs => (pairs.find(([wrong]) => wrong) ?? [])[1];
  const accepts = (field, value) => { const old = field.value; field.value = value; const ok = field.checkValidity(); field.value = old; return ok; };

  check("doctype, charset and viewport", () => first([
    [document.compatMode !== "CSS1Compat", "the first line has to be <!doctype html>"],
    [$("meta[charset]")?.getAttribute("charset").toLowerCase() !== "utf-8", "no meta charset utf-8"],
    [!meta("meta[name=viewport]").includes("width=device-width"), "no viewport: on a phone all is tiny"]]));
  check("the language of the page", () => { const { lang, dir } = document.documentElement; return first([
    [!lang, "html has no lang"],
    [lang.startsWith("ar") && dir !== "rtl", "Arabic needs dir=\\"rtl\\""]]); });
  check("title", () => first([
    [!/mokha|موكا/i.test(document.title), "the shop's name is not in it"],
    [document.title.length < 20 || document.title.length > 70, \`it has \${document.title.length} characters: 20 to 70 is good\`]]));
  check("description", () => { const n = meta("meta[name=description]").length; return n < 50 || n > 170 ? \`it has \${n} characters: 50 to 170 is good\` : ""; });
  check("the card for WhatsApp", () => first([
    [["title", "description", "image", "url"].some(n => !meta(\`meta[property="og:\${n}"]\`)), "one of og:title, og:description, og:image, og:url is missing"],
    [!meta('meta[property="og:image"]').startsWith("https://"), "og:image needs a full address"]]));
  check("one h1, and no level is jumped", () => { const levels = $$("h1,h2,h3,h4,h5,h6").map(h => +h.tagName[1]); return first([
    [$$("h1").length !== 1, \`there are \${$$("h1").length} h1\`],
    [levels.length < 4, "the page needs more headings: one for each part"],
    [levels.some((l, i) => i > 0 && l > levels[i - 1] + 1), "a heading jumps over a level"]]); });
  check("header, nav, main and footer", () => { const lost = ["header", "nav", "main", "footer"].filter(n => $$(n).length !== 1); return first([
    [lost.length, "exactly one of each, look at: " + lost.join(", ")],
    [$("main header, main footer"), "header and footer stand outside of main"]]); });
  check("a skip link comes first", () => { const a = $("a[href], button, input"); return a?.matches('a[href^="#"]') && document.getElementById(a.getAttribute("href").slice(1))?.matches("main") ? "" : "the first link has to go to the id of main"; });
  check("each link and button says where it goes", () => { const bad = $$("a[href], button").filter(el => { const n = el.getAttribute("aria-label") || words(el) || el.querySelector("img")?.alt; return !n || weak.includes(n.toLowerCase()); }); return bad.length ? "without good words: " + bad.map(b => b.outerHTML.slice(0, 50)).join(" ") : ""; });
  check("links inside the page arrive, ids are used once", () => { const ids = $$("[id]").map(e => e.id), twice = ids.filter((id, i) => ids.indexOf(id) !== i), lost = $$('a[href^="#"]').map(a => a.getAttribute("href").slice(1)).filter(id => !ids.includes(id)); return first([
    [twice.length, "used twice: " + twice.join(", ")], [lost.length, "goes nowhere: #" + lost.join(", #")], [$$('nav a[href^="#"]').length < 3, "the menu needs 3 links to parts of the page"]]); });
  check("pictures: words and size", () => { const imgs = $$("img"); return first([
    [imgs.length < 2, "use the two pictures"],
    [imgs.some(i => !i.hasAttribute("alt")), "a picture has no alt"],
    [imgs.some(i => /\\.(svg|jpg|png)$|^(picture|image|photo) of/i.test(i.alt)), "alt: no file name, and no: picture of"],
    [imgs.some(i => !real.get(i).w), "a picture does not load: look at its address"],
    [imgs.some(i => Math.abs(i.getAttribute("width") / i.getAttribute("height") - real.get(i).w / real.get(i).h) > 0.02), "width and height with the real shape of the picture"]]); });
  check("lazy: not the first, but the others", () => { const [top, ...rest] = $$("img"); return first([[!rest.length, "use the two pictures"], [top?.loading === "lazy", "the first picture must not wait"], [rest.some(i => i.loading !== "lazy"), "a picture lower in the page can wait"]]); });
  check("the table of prices can be heard", () => { const t = $("table"); return first([
    [!t, "there is no table"], [!words(t?.caption), "no caption"],
    [$$("thead th[scope=col]").length < 3, "the heads of the columns: th scope=\\"col\\" in a thead"],
    [$$("tbody th[scope=row]").length !== 3, "three rows, each with a th scope=\\"row\\""],
    [new Set([...t.rows].map(r => [...r.cells].reduce((n, c) => n + c.colSpan, 0))).size !== 1, "the rows are not of the same width"]]); });
  check("the prices are right", () => { const got = $$("tbody td").map(words).join(" "); return got === "25 92 30 110 28 100" ? "" : \`the cells say: \${got || "nothing"}. Numbers only, as in the last message of Huda\`; });
  check("delivery and giving back", () => first([[!/\\b200\\b/.test(body), "from which amount is delivery free?"], [/\\b(250|120)\\s*(SAR|ريال)/i.test(body), "an old number of Huda is still in the page"], [!/\\b7\\b/.test(body), "how many days to give it back?"]]));
  check("three questions that open", () => { const d = $$("details"); return first([[d.length < 3, \`there are \${d.length} details\`], [d.some(x => !words(x.querySelector("summary"))), "one has no summary"]]); });
  check("call and write with one press", () => first([[!$('a[href="tel:+966500000000"]'), "no link to tel:+966500000000"], [!$('a[href="mailto:hello@mokha.example"]'), "no link to the mail"]]));
  check("the form is sent by post", () => first([[$$("form").length !== 1, "one form"], [$("form")?.method !== "post", "a phone number must not be in the address"], [!$("form")?.getAttribute("action"), "no action: use /orders"]]));
  check("each field has a label and a name", () => { const bad = fields.filter(f => !f.labels.length || !words(f.labels[0]) || !f.name); return first([[fields.length < 5, "the form is not complete"], [bad.length, "look at: " + bad.map(f => f.name || f.id || f.type).join(", ")]]); });
  check("the name and the phone", () => { const n = $("form [autocomplete=name]"), p = $("form input[type=tel]"); return first([
    [!n || !n.required, "the name: required, with autocomplete=\\"name\\""], [!p || !p.required || p.autocomplete !== "tel", "the phone: type tel, required, with autocomplete=\\"tel\\""],
    [accepts(p, "12345") || !accepts(p, "0512345678"), "the phone takes 05 and eight digits, and nothing else"],
    [!document.getElementById(p.getAttribute("aria-describedby")), "help below the phone, tied with aria-describedby"]]); });
  check("the bags", () => { const b = $("form input[type=number]"); return first([[!b || !b.required, "a number that is required"], [["0", "21", ""].some(v => accepts(b, v)) || !["1", "20"].every(v => accepts(b, v)), "1 to 20"]]); });
  check("one question: how is it ground?", () => { const r = $$("fieldset input[type=radio]"); return first([[r.length !== 3, "three radio fields in a fieldset"], [new Set(r.map(x => x.name)).size !== 1 || !r[0].name, "they share one name"], [new Set(r.map(x => x.value)).size !== 3, "each has its own value"], [!words($("fieldset legend")), "the question goes into a legend"], [r.filter(x => x.checked).length !== 1, "one is chosen from the start"]]); });
  check("only what is needed", () => { const free = fields.filter(f => !f.required && !["radio", "checkbox"].includes(f.type)); return first([
    [$("form input[type=date]") || /birth|ميلاد/i.test(body), "the date of birth: what would you do with it today?"],
    [!$("form textarea") || $("form textarea").required, "notes are good to have, and not a must"],
    [free.some(f => !/optional|اختياري/i.test(words(f.labels[0])) && f.tagName !== "SELECT"), "say which field is optional"]]); });
  check("the button says what happens", () => { const b = $$("form button"); return first([[b.length !== 1, "one button in the form"], [/^(send|submit|ok|إرسال|موافق)$/i.test(words(b[0])), "“Send” is not enough: what will happen?"]]); });
  check("only HTML, and the keyboard reaches all", () => first([[$("style, [style], link[rel=stylesheet], font, center"), "no CSS this week"], [$("div[onclick], span[onclick], [role=button], a:not([href])"), "what is pressed is a button or a link with an href"], [$$("[tabindex]").some(e => e.tabIndex > 0), "a tabindex above zero"]]));

  const good = results.filter(r => !r.why).length;
  const panel = document.createElement("section"); panel.id = "check-panel"; panel.dir = "ltr"; panel.lang = "en";
  const title = document.createElement("h2"), list = document.createElement("ol"), sent = document.createElement("pre");
  title.textContent = \`Checker: \${good} of \${results.length}\`;
  for (const r of results) { const li = document.createElement("li"); li.textContent = r.why ? \`✗ \${r.name}: \${r.why}\` : \`✓ \${r.name}\`; list.append(li); }
  sent.textContent = "Press the button of the form to see what it would send.";
  panel.append(title, list, sent); document.body.append(document.createElement("hr"), panel);
  document.addEventListener("submit", event => { event.preventDefault(); sent.textContent = "The form would send:\\n" + [...new FormData(event.target)].map(([n, v]) => \`  \${n} = \${v}\`).join("\\n"); sent.scrollIntoView(); });
  console.log(title.textContent); results.filter(r => r.why).forEach(r => console.log(\`✗ \${r.name}: \${r.why}\`));
});`,
  doneIf: [
    B('الفاحص يقول 25 من 25.', 'The checker says 25 of 25.'),
    B('تضغط زر الطلب فترى ستة أسماء مع قيمها، منها `grind`، ولا تاريخ ميلاد.', 'You press the order button and see six names with their values, `grind` among them, and no date of birth.'),
    B('تملأ النموذج وترسله بلوحة المفاتيح وحدها، وترى دائماً أين أنت.', 'You fill in and send the form with the keyboard alone, and always see where you are.'),
    B('شخص لا يعرف المتجر يقرأ العناوين وحدها، ويقول لك ماذا يبيع وأين يطلب.', 'Somebody who does not know the shop reads only the headings, and tells you what it sells and where to order.'),
    B('كتبت لهدى سطراً: أي رقمين أخذت من رسائلها، ولماذا لا تسأل عن الميلاد.', 'You wrote a line to Huda: which two numbers you took from her messages, and why you do not ask for the birthday.'),
    B('حذفت سطر `check.js`، وحفظت العمل في git.', 'You took out the line of `check.js`, and saved the work in git.')
  ],
  solution: B('**الرقمان:** كيلو Yirgacheffe بـ110 لا 120، والتوصيل مجاني من 200 لا من 250. في الرسائل، آخر كلام هو الصحيح، والتصحيح يأتي بعد سطور كثيرة. اقرأ كل شيء قبل أن تكتب أي شيء.\n\n**تاريخ الميلاد:** لا. لا أحد سيفعل به شيئاً اليوم، وكل حقل زائد يخسر طلبات، وبيانات الناس مسؤولية. جملة لهدى: «إذا أردنا هدايا فلنسأل بعد الطلب الثالث، وباختيار العميل».\n\n**لماذا `select` للنوع و`radio` للطحن؟** كلاهما يصلح هنا. الأنواع ستزيد مع الوقت، والطحن ثلاثة خيارات تُرى معاً، وأولها هو ما يأخذه أكثر الناس.\n\n**العدد يبدأ من 1:** أكثر الناس يطلبون كيساً، فأنت وفّرت عليهم خطوة.\n\n**النموذج `post`:** فيه جوال واسم، ولا يجوز أن يظهرا في العنوان. ولا يوجد خادم بعد، لذلك يوقفه الفاحص. الخادم في الأسبوع الثامن عشر.\n\n**`caption` تحمل الوحدة:** «بالريال، مع الضريبة» مرة واحدة، فتبقى الخلايا أرقاماً.\n\n**وما لا يراه الفاحص:** هل الكلام واضح؟ وهل الـ`alt` صادق؟ وهل الأسئلة هي ما يسأله الناس فعلاً؟ هذا عملك أنت.',
        '**The two numbers:** a kilo of Yirgacheffe is 110 and not 120, and delivery is free from 200 and not from 250. In messages the last word counts, and the correction comes many lines later. Read everything before you write anything.\n\n**The date of birth:** no. Nobody will do anything with it today, each extra field loses orders, and people\'s data is a duty. A line to Huda: “If we want to give presents, let us ask after the third order, and let the customer choose”.\n\n**Why a `select` for the coffee and `radio` for how it is ground?** Both would do here. The coffees will become more with time, and the three ways to grind are seen together, with the first being what most people take.\n\n**The number begins at 1:** most people order one bag, and you saved them a step.\n\n**The form uses `post`:** there are a phone and a name in it, and they must not show in the address. There is no server yet, so the checker stops it. The server comes in week 18.\n\n**The `caption` carries the unit:** “in SAR, with VAT” is said once, and the cells stay numbers.\n\n**And what the checker does not see:** are the words clear? Is the `alt` true? Are the questions those that people really ask? That is your work.'),
  solutionCode: `// ----- index.html -----
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fresh coffee in Riyadh: prices and orders – Mokha Coffee</title>
  <meta name="description" content="House blend, Yirgacheffe and decaf, roasted in Riyadh. See the prices, order before 4 and get it the same day.">
  <meta property="og:title" content="Mokha Coffee: fresh coffee, the same day">
  <meta property="og:description" content="Three coffees from 25 SAR. Delivery in Riyadh is free from 200 SAR on.">
  <meta property="og:image" content="https://mokha.example/img/share.jpg">
  <meta property="og:url" content="https://mokha.example/">
</head>
<body>
<a href="#main">Skip to the content</a>

<header>
  <p><strong>Mokha Coffee</strong></p>
  <nav aria-label="Main">
    <ul>
      <li><a href="#prices">Coffee and prices</a></li>
      <li><a href="#order">Order</a></li>
      <li><a href="#questions">Questions</a></li>
      <li><a href="#branches">Our branches</a></li>
    </ul>
  </nav>
</header>

<main id="main">
  <h1>Fresh coffee, at your door the same day</h1>
  <p>Order before 4 in the afternoon, and it comes today. Anywhere in Riyadh.</p>
  <p><img src="img/cup.svg" alt="A full cup of coffee with steam above it" width="480" height="240"></p>

  <section id="prices">
    <h2>Coffee and prices</h2>
    <table>
      <caption>Prices in SAR, with VAT</caption>
      <thead>
        <tr><th scope="col">Coffee</th><th scope="col">250 g</th><th scope="col">1 kg</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">House blend</th><td>25</td><td>92</td></tr>
        <tr><th scope="row">Yirgacheffe</th><td>30</td><td>110</td></tr>
        <tr><th scope="row">Decaf</th><td>28</td><td>100</td></tr>
      </tbody>
    </table>
    <dl>
      <dt>House blend</dt><dd>Chocolate and nuts. Roasted on Sunday.</dd>
      <dt>Yirgacheffe</dt><dd>Flowers and lemon.</dd>
    </dl>
  </section>

  <section id="order">
    <h2>Order</h2>
    <form action="/orders" method="post">
      <p><label for="name">Name</label><br>
        <input id="name" name="name" autocomplete="name" required></p>
      <p><label for="phone">Phone</label><br>
        <input id="phone" name="phone" type="tel" autocomplete="tel" required
               pattern="05[0-9]{8}" title="10 digits, and it begins with 05" aria-describedby="phone-help"><br>
        <small id="phone-help">The courier calls this number. 10 digits.</small></p>
      <p><label for="coffee">Coffee</label><br>
        <select id="coffee" name="coffee" required>
          <option value="house-blend">House blend</option>
          <option value="yirgacheffe">Yirgacheffe</option>
          <option value="decaf">Decaf</option>
        </select></p>
      <p><label for="bags">Bags of 250 g</label><br>
        <input id="bags" name="bags" type="number" min="1" max="20" value="1" required></p>
      <fieldset>
        <legend>How is it ground?</legend>
        <label><input type="radio" name="grind" value="whole" checked> Whole beans</label>
        <label><input type="radio" name="grind" value="filter"> For a filter</label>
        <label><input type="radio" name="grind" value="espresso"> For an espresso</label>
      </fieldset>
      <p><label for="notes">Notes (optional)</label><br>
        <textarea id="notes" name="notes" rows="3" maxlength="300"></textarea></p>
      <button>Place the order</button>
    </form>
  </section>

  <section id="questions">
    <h2>Questions</h2>
    <details><summary>What does delivery cost?</summary>
      <p>25 SAR in Riyadh, and nothing from 200 SAR on.</p></details>
    <details><summary>When does it come?</summary>
      <p>The same day, if you order before 4. If not, the next day.</p></details>
    <details><summary>Can I give it back?</summary>
      <p>Yes, within 7 days, if the bag is closed.</p></details>
  </section>

  <section id="branches">
    <h2>Our branches</h2>
    <figure>
      <img src="img/shop.svg" alt="A small shop with a green roof and a wooden door" width="480" height="240" loading="lazy">
      <figcaption>Olaya, Malqa and Airport. Every day from 7 to 23.</figcaption>
    </figure>
  </section>
</main>

<footer>
  <p><a href="tel:+966500000000">Call us: 050 000 0000</a> | <a href="mailto:hello@mokha.example">hello@mokha.example</a></p>
  <p><small>Mokha Coffee, Riyadh</small></p>
</footer>
</body>
</html>`,
  pitfalls: [
    B('الصورة لا تظهر: افتح المجلد وانظر أين هي. ‏`img/cup.svg` تعني مجلداً اسمه `img` **بجانب** الصفحة. و`/img/cup.svg` لا تعمل حين تفتح الصفحة بنقرتين.', 'A picture does not show: open the folder and see where it is. `img/cup.svg` means a folder called `img` **next to** the page. And `/img/cup.svg` does not work when you open the page with a double click.'),
    B('الفاحص لا يظهر: السطر ليس قبل `</body>`، أو الملف حُفظ باسم `check.js.txt`. أظهر امتدادات الملفات في ويندوز.', 'The checker does not show: its line is not before `</body>`, or the file was saved as `check.js.txt`. Let Windows show the ends of file names.'),
    B('كل ما بعد مكان ما صار رابطاً أو عريضاً: وسم لم يُغلق. ابحث من أول سطر ظهر فيه ذلك.', 'Everything after some place has become a link or bold: a tag was not closed. Look from the first line where it shows.'),
    B('الحقل يقبل أي رقم جوال: النمط بالحرف `pattern="05[0-9]{8}"`. قوس ناقص يجعل المتصفح يتجاهله بلا كلمة، إلا في الكونسول.', 'The field takes any phone: the pattern is exactly `pattern="05[0-9]{8}"`. With a bracket missing the browser passes over it without a word, except in the console.')
  ],
  test: [
    T(B('ما أول سطر في كل صفحة HTML؟', 'What is the first line of each HTML page?'), ['<!doctype html>'], B('بدونه يعود المتصفح إلى قواعد قديمة في رسم الصفحة.', 'Without it the browser goes back to old rules for drawing the page.'), {}),
    T(B('صفحة عربية: اكتب الخاصية وقيمتها التي تجعل اتجاه الصفحة من اليمين.', 'A page in Arabic: write the attribute, with its value, that makes the page run from the right.'), ['dir="rtl"', 'dir=\'rtl\'', 'dir=rtl'], B('تُكتب على العنصر `<html>` إلى جانب `lang="ar"`.', 'It goes on the `<html>` with `lang="ar"`.'), {}),
    T(B('الصفحة `https://mokha.example/shop/coffee.html` فيها صورة عنوانها `img/cup.jpg`. اكتب العنوان الكامل للصورة.', 'The page `https://mokha.example/shop/coffee.html` has a picture with the address `img/cup.jpg`. Write the full address of the picture.'), ['https://mokha.example/shop/img/cup.jpg'], B('العنوان النسبي يبدأ من مجلد الصفحة، وهو هنا `shop`.', 'A relative address begins in the folder of the page, and that is `shop`.'), {}),
    T(B('والصفحة نفسها، وعنوان الصورة `/img/cup.jpg`. ما العنوان الكامل؟', 'The same page, and the address of the picture is `/img/cup.jpg`. What is the full address?'), ['https://mokha.example/img/cup.jpg'], B('الشرطة في أول العنوان تعني أصل الموقع، أينما كانت الصفحة.', 'A slash at the start means the root of the site, wherever the page is.'), {}),
    T(B('أي عنصر يكتب اسم الجدول؟', 'Which element writes the name of a table?'), ['caption', '<caption>'], B('أول شيء داخل `<table>`، ويُقرأ قبل الدخول إلى الخلايا.', 'It is the first thing inside the `<table>`, and is read before one enters the cells.'), {}),
    T(B('صف فيه خلية بـ`colspan="2"` ثم ثلاث خلايا عادية. كم عموداً يغطي الصف؟', 'A row has one cell with `colspan="2"` and then three plain cells. How many columns does the row cover?'), ['5', 'five'], B('اثنان للأولى وثلاثة لما بعدها. ويجب أن تصل بقية الصفوف إلى الرقم نفسه.', 'Two for the first and three for the rest. And the other rows have to come to the same number.'), {}),
    T(B('مربع `<input type="checkbox" name="gift">` غير محدد. كم مرة يظهر `gift` فيما يُرسل؟ اكتب رقماً.', 'The box `<input type="checkbox" name="gift">` is not ticked. How often does `gift` stand in what is sent? Write a number.'), ['0', 'zero'], B('غير المحدد لا يُرسل أصلاً. الغياب هو الجواب «لا».', 'A box that is not ticked is not sent at all. Its absence is the answer “no”.'), {}),
    T(B('أي نوع `input` يقبل اختياراً واحداً من عدة خيارات لها الاسم نفسه؟', 'Which `input` type takes one choice out of several with the same name?'), ['radio'], B('والاسم المشترك هو ما يجعلها مجموعة واحدة.', 'And the name that they share is what makes them one group.'), {}),
    T(B('حقل بريد كُتب فيه `reem`. ما اسم المشكلة في `validity`؟', 'A mail field has `reem` in it. What is the name of the problem in its `validity`?'), ['typeMismatch'], B('الحقل ليس فارغاً، لكن ما فيه لا يشبه نوعه: عنوان بريد.', 'It is not empty, but it does not look like its type: a mail address.'), {}),
    T(B('أي خاصية تعطي اسماً يُسمع لزر فيه رمز فقط؟', 'Which attribute gives a name that is heard to a button with only a sign in it?'), ['aria-label'], B('تقول ما يفعله الزر: `Close`، لا شكل الرمز.', 'It says what the button does: `Close`, and not what the sign looks like.'), {}),
    T(B('أي قيمة لـ`tabindex` تجعل العنصر يقبل التركيز من رابط، ولا يقف عنده Tab؟', 'Which value of `tabindex` lets an element take the focus from a link, while Tab does not stop at it?'), ['-1'], B('مناسبة لعنصر `<main>` الذي يذهب إليه رابط التخطي.', 'It is right for the `<main>`, where the skip link goes.'), {}),
    Q(B('ماذا يفعل سطر `viewport`؟', 'What does the `viewport` line do?'), [
      B('يعرض الصفحة بعرض الهاتف الحقيقي', 'shows the page at the phone\'s real width'),
      B('يمنع الزائر من تكبير الصفحة', 'stops all visitors from making the page larger'),
      B('يحمّل الصور الصغيرة على الهاتف', 'fetches small pictures on a phone'),
      B('يخفي القائمة على الشاشات الصغيرة', 'hides the menu on small screens')
    ], B('بدونه يرسم الهاتف صفحة حاسوب ثم يصغّرها، فلا يُقرأ شيء.', 'Without it a phone draws a computer\'s page and then shrinks it, and nothing can be read.')),
    Q(B('في الصفحة ثلاثة عناصر `<h1>`. ما الإصلاح؟', 'A page has three `<h1>`. What is the repair?'), [
      B('واحد للموضوع، والباقي `<h2>`', 'one for the subject, the others `<h2>`'),
      B('تحويلها كلها إلى `<strong>` كبيرة', 'turn all of them into a large `<strong>`'),
      B('ترقيمها 1 و2 و3 في الكلام', 'number them 1, 2 and 3 in the words'),
      B('لا شيء، فالأكثر أفضل للبحث', 'nothing, more is better for the search')
    ], B('العنوان الأول موضوع الصفحة، وما تحته أقسامها.', 'The first heading is what the page is about, and those below it are its parts.')),
    Q(B('اختار زميلك `<h4>` لأن حجمه مناسب. ماذا تقول؟', 'A colleague chose an `<h4>` because its size was right. What do you say?'), [
      B('المستوى للمعنى، والحجم من CSS', 'the level is for meaning, size is CSS'),
      B('صحيح، ما دام الشكل جميلاً', 'right, as long as it looks good'),
      B('الأفضل `<h5>` على الهاتف', 'an `<h5>` is the better one for a phone'),
      B('نستخدم `<b>` لكل العناوين', 'we use a `<b>` for all headings')
    ], B('من يتنقل بين العناوين يظن أن جزءاً ناقص.', 'Whoever moves from heading to heading thinks that a part is missing.')),
    Q(B('أي عنصر لتعليق زائر على منتج؟', 'Which element is for a visitor\'s comment on a product?'), [
      '`<article>`',
      '`<aside>`',
      '`<header>`',
      '`<nav>`'
    ], B('يُفهم وحده: له كاتب وكلام وتاريخ، ولو نُقل إلى مكان آخر.', 'It is understood alone: it has a writer, words and a date, even if it is moved elsewhere.')),
    Q(B('‏`<section>` أم `<div>`؟ متى تختار `<section>`؟', 'A `<section>` or a `<div>`? When do you choose the `<section>`?'), [
      B('حين يكون للقسم عنوان', 'when the part has a heading'),
      B('حين أحتاج إلى لون خلفية', 'when I need a background colour'),
      B('حين يكون الكلام طويلاً', 'when the words are long'),
      B('دائماً، فهو الأحدث', 'always, as it is the newer one')
    ], B('القسم فصل له اسم. وللتنسيق وحده يكفي `div`.', 'A section is a chapter with a name. For the style alone a `div` is enough.')),
    Q(B('مواصفات منتج: الوزن 3 كيلو، واللون أسود. ما الأنسب؟', 'The facts of a product: weight 3 kg, colour black. What fits best?'), [
      '`<dl>`',
      '`<ol>`',
      '`<nav>`',
      '`<select>`'
    ], B('أسماء ومعها قيمها، زوجاً بعد زوج: هذا ما صُنعت له.', 'Names with their values: that is what it was made for.')),
    Q(B('أين توضع قائمة فرعية؟', 'Where does an inner list go?'), [
      B('داخل `<li>` الذي تخصه', 'inside the `<li>` it belongs to'),
      B('بين `<li>` والذي بعده', 'between one `<li>` and the next'),
      B('بعد `</ul>` مباشرة', 'right after the `</ul>`'),
      B('داخل `<p>` في القائمة', 'inside a `<p>` in the list')
    ], B('فيعرف من يسمع الصفحة أنها تتبع ذلك العنصر وحده.', 'So that whoever listens knows that it belongs to that point.')),
    Q(B('رابط يفتح لساناً جديداً. ما المطلوب معه؟', 'A link opens a new tab. What does it need?'), [
      B('أن يقول الكلام ذلك', 'its words have to say so'),
      B('أن يكون بلون مختلف', 'it has to have another colour'),
      B('أن يكون في الذيل', 'it has to stand in the foot'),
      B('أن يبدأ بـ`/`', 'it has to begin with a `/`')
    ], B('الزائر يستغرب حين لا يعمل زر الرجوع ولا يعرف السبب.', 'A visitor is puzzled when the back button does not work, and does not know why.')),
    Q(B('الموقع يعمل على ويندوز، وعلى الخادم `Cup.JPG` مكسورة، والصفحة تكتب `cup.jpg`. لماذا؟', 'A site works on Windows, and on the server `Cup.JPG` is broken, while the page says `cup.jpg`. Why?'), [
      B('الخادم يفرّق بين الحروف الكبيرة والصغيرة', 'the server tells capitals from small letters'),
      B('الخادم لا يقبل امتداد `.JPG` مع الصور الملونة', 'the server takes no `.JPG` with colours'),
      B('الصورة تحتاج إلى وقت حتى تُنشر', 'the picture needs time to be published'),
      B('المتصفح حفظ الصورة القديمة عنده', 'the browser still has the old picture in its store')
    ], B('على ويندوز هما ملف واحد، وعلى أكثر الخوادم اسمان مختلفان.', 'On Windows they are one file, and on most servers two different names.')),
    Q(B('صورة فيها كلمة واحدة: اسم المتجر، داخل رابط إلى الصفحة الرئيسية. أي `alt`؟', 'A picture shows one thing, the shop\'s name, inside a link to the first page. Which `alt`?'), [
      B('‏`Mokha Coffee, home`', '`Mokha Coffee, home`'),
      B('‏`logo-v2.svg`', '`logo-v2.svg`'),
      B('‏`image of a brown logo`', '`image of a brown logo`'),
      B('فارغ `""`', 'empty `""`')
    ], B('هو كل كلام الرابط: يقول أين أنت وإلى أين يذهب. والفارغ يترك رابطاً بلا اسم.', 'It is all the words that the link has: who you are and where it goes. An empty one leaves a link without a name.')),
    Q(B('صورة داخل فقرة تشرح كل ما فيها. أي `alt` أفضل؟', 'A picture stands in a paragraph that already explains all that is in it. Which `alt` is best?'), [
      B('فارغ، حتى لا يتكرر الكلام', 'empty, so that nothing is said twice'),
      B('نسخة كاملة من كلام الفقرة', 'a full copy of the words of the paragraph'),
      B('لا أكتب `alt` أصلاً', 'no `alt` is written at all'),
      B('كلمة `picture` وحدها', 'the word `picture` alone')
    ], B('من يسمع سمع الشرح للتو. والفارغ غير الغائب.', 'Whoever listens has just heard it. And empty is not the same as missing.')),
    Q(B('الصفحة تقفز حين تصل الصور. ما الحل؟', 'The page jumps when the pictures come. What helps?'), [
      B('`width` و`height` على كل صورة', '`width` and `height` on each picture'),
      B('`loading="lazy"` على كل الصور', '`loading="lazy"` on all pictures'),
      B('تحويل كل الصور إلى PNG', 'turning all pictures into PNG'),
      B('وضع كل الصور في جدول', 'putting all pictures into a table')
    ], B('يعرف المتصفح شكلها فيحجز مكانها قبل وصولها.', 'The browser knows their shape and keeps the place before they come.')),
    Q(B('شعار يظهر صغيراً في الرأس وكبيراً في الطباعة. أي نوع ملف؟', 'A logo shows small at the top and large in print. Which kind of file?'), [
      'SVG',
      'JPEG',
      'PNG',
      'MP4'
    ], B('هو رسم محسوب وليس نقطاً، فيبقى واضحاً بأي حجم.', 'It is a drawing and not dots, so it stays sharp at any size.')),
    Q(B('لماذا نكتب `scope="row"` على أول خلية في الصف؟', 'Why do we write `scope="row"` on the first cell of a row?'), [
      B('ليُقرأ اسم الصف مع كل قيمة', 'so the row\'s name is read with each value'),
      B('ليصير الخط عريضاً في المتصفح', 'so the letters are bold in the browser'),
      B('ليمتد الصف على كامل العرض', 'so the row takes the whole width'),
      B('لتُرتّب الصفوف بالحروف', 'so the rows are sorted by letter')
    ], B('فلا يسمع أحد «110» وحدها، بل «Yirgacheffe، السعر، 110».', 'Nobody hears “110” alone, but “Yirgacheffe, price, 110”.')),
    Q(B('صف أول خليته نزلت من فوق بـ`rowspan`. ماذا تكتب فيه؟', 'The first cell of a row came down from above with a `rowspan`. What do you write in that row?'), [
      B('الخلايا الباقية فقط', 'only the other cells'),
      B('خلية فارغة ثم الباقي', 'an empty cell and then the rest'),
      B('الاسم نفسه مرة أخرى', 'the same name once more'),
      B('`<td>` مخفية في أوله', 'a hidden `<td>` at its start')
    ], B('مكانها محجوز، وأي خلية زائدة تدفع القيم إلى الخارج.', 'Its place is taken, and any cell more pushes the values out.')),
    Q(B('فيديو في أعلى الصفحة يبدأ وحده بصوت. ماذا يحدث غالباً؟', 'A video at the top of a page starts by itself with sound. What mostly happens?'), [
      B('يمنعه المتصفح، أو يغلق الناس الصفحة', 'the browser stops it, or people leave'),
      B('يزيد الوقت الذي يبقى فيه الناس في الصفحة', 'people stay longer and read all of the page'),
      B('يظهر الموقع أعلى في البحث', 'the site comes higher in the search'),
      B('يعمل على الحاسوب وحده دائماً', 'it always plays, on computers alone')
    ], B('اترك التشغيل للزائر، وأعطه الأزرار بخاصية `controls`.', 'Leave it to the visitor to play it, and give them `controls`.')),
    Q(B('ما الخطر في نسخ `<script>` من موقع لا تعرفه؟', 'What is the danger of copying a `<script>` from a site you do not know?'), [
      B('يعمل في صفحتك ويرى ما فيها', 'it runs in your page and sees all of it'),
      B('يجعل الصفحة غير صالحة للطباعة', 'the page can no longer be printed by anybody'),
      B('يحذف سطر `doctype` من الصفحة', 'it removes the `doctype` of the page'),
      B('يعمل على الهاتف فقط', 'it only runs on phones')
    ], B('بما في ذلك ما يكتبه الناس في نموذجك. أما الإطار فمحبوس في مكانه.', 'And that includes what people write in your form. A frame is shut in its own place.')),
    Q(B('لماذا نربط `label` بالحقل؟', 'Why do we tie a `label` to its field?'), [
      B('الضغط على الكلام يفتح الحقل، ويُقرأ اسمه', 'pressing it opens the field, and it is read'),
      B('ليُرسل كلام الـ`label` مع القيمة', 'so that its words are sent with the value'),
      B('ليمنع المتصفح من أن يكمل الحقل من ذاكرته', 'so that the browser does not fill it in'),
      B('ليصير الحقل مطلوباً', 'so that the field is required')
    ], B('والمساحة الأكبر للضغط تفيد الجميع على الهاتف.', 'And a larger place to press helps everybody on a phone.')),
    Q(B('رقم هوية أو رقم جوال: لماذا ليس `type="number"`؟', 'An identity number or a phone: why not `type="number"`?'), [
      B('هو رمز لا كمية، وقد يبدأ بصفر', 'it is a code, and may begin with a zero'),
      B('`number` لا يقبل أكثر من خمسة أرقام', '`number` takes no more than five digits'),
      B('`number` لا يعمل مع `required`', '`number` does not work with `required`'),
      B('`number` لا يُرسل بـ`post`', '`number` is not sent with `post`')
    ], B('السؤال «كم؟» للأعداد. وما لا يُجمع ولا يُضرب فهو نص.', 'The question “how much?” is for numbers. What is never added or multiplied is text.')),
    Q(B('حقل اختياري فيه `pattern`، وتركه الزائر فارغاً. ماذا يحدث؟', 'A field that is not required has a `pattern`, and the visitor left it empty. What happens?'), [
      B('يُقبل، فالفحص لما كُتب فقط', 'it passes, only what is written is checked'),
      B('يُرفض، لأن الفارغ لا يطابق الشكل', 'it fails, as nothing does not fit the form'),
      B('يُملأ بأول قيمة تطابق الشكل', 'it is filled with the first value that fits'),
      B('يُحذف الحقل من الصفحة', 'the field is removed from the page')
    ], B('وإن كان لازماً فأضف `required` إلى جانب النمط.', 'If it is needed, add `required` next to the pattern.')),
    Q(B('صفحة بحث عن المنتجات. أي طريقة إرسال، ولماذا؟', 'A page searches the products. Which method, and why?'), [
      B('‏`get`، فيُحفظ الرابط ويُشارك', '`get`, so the link can be saved and sent'),
      B('‏`post`، فالبحث سري دائماً', '`post`, as what people look for is always secret'),
      B('‏`post`، لأنها أسرع', '`post`, because it is faster'),
      B('‏`get`، لأنها تخفي الكلمات', '`get`, because it hides the words')
    ], B('تسأل ولا تغيّر شيئاً، والكلمات في العنوان: `?q=grinder`.', 'You ask and change nothing, and the words are in the address: `?q=grinder`.')),
    Q(B('نموذج فيه `<input type="hidden" name="price" value="92">`. ما المشكلة؟', 'A form has `<input type="hidden" name="price" value="92">`. What is the problem?'), [
      B('يستطيع الزائر تغيير السعر قبل الإرسال', 'a visitor can change the price and send it'),
      B('لا يُرسل الحقل المخفي مع النموذج', 'a hidden field is not sent with the form'),
      B('يظهر الرقم للزائر بجانب الزر', 'the number shows next to the button'),
      B('يحتاج الحقل المخفي إلى `label`', 'a hidden field needs a `label`')
    ], B('مخفي عن العين لا عن الأدوات. السعر يُقرأ على الخادم من رمز المنتج.', 'It is hidden from the eye, and not from the tools. The server reads the price from the product\'s code.')),
    Q(B('بجانب `Notes` كلمة `(optional)`. لماذا هذا أفضل من نجمة حمراء على الباقي؟', '`Notes` has the word `(optional)`. Why is that better than a red star on the others?'), [
      B('كلام يفهمه الجميع، لا لون ورمز', 'words that all understand, no sign or colour'),
      B('النجمة ممنوعة في HTML الحديثة', 'the star is no longer allowed in the HTML of today'),
      B('النجمة تُرسل مع القيمة إلى الخادم', 'the star is sent with the value'),
      B('الكلمة تجعل الحقل أسرع', 'the word makes the field faster')
    ], B('من لا يميز الأحمر، ومن يسمع، لا يستفيد من لون.', 'A colour does not help those who do not see red, and those who listen.')),
    Q(B('‏`<div role="button">`. ما الذي ينقصه؟', 'A `<div role="button">`. What does it lack?'), [
      B('‏Tab وEnter والمسافة', 'Tab, Enter and the space bar'),
      B('لا شيء، فهو مثل `<button>`', 'nothing, it is like a `<button>`'),
      B('الاسم الذي يُقرأ فقط', 'only the name that is read'),
      B('اللون الرمادي للزر', 'the grey colour of a button')
    ], B('الخاصية `role` تقول ما هو العنصر، ولا تعطيه سلوكاً.', 'A `role` says what it is, and gives it no behaviour.')),
    Q(B('صاحب الموقع يريد كل المعلومات في صفحة واحدة: الأسعار، والوظائف، وتاريخ القهوة. ماذا تقترح؟', 'The owner wants it all on one page: prices, jobs, and the history of coffee. What do you suggest?'), [
      B('صفحة لكل سؤال، وروابط بينها', 'a page for each question, with links'),
      B('صفحة واحدة مع كلمات بحث كثيرة', 'one page with many words for the search'),
      B('صفحة واحدة، والباقي مخفي فيها', 'one page, with the rest hidden in it'),
      B('صورة واحدة فيها كل الكلام', 'one picture with all of the words')
    ], B('من يبحث عن وظيفة غير من يريد سعراً، ولكل منهما عنوان ووصف.', 'Who looks for a job is not who wants a price, and each gets a title and a description.')),
    Q(B('صفحة «شكراً لطلبك» تظهر في Google. أي سطر يمنع ذلك؟', 'The page “thank you for your order” shows in Google. Which line stops that?'), [
      '`<meta name="robots" content="noindex">`',
      '`<meta name="keywords" content="">`',
      '`<link rel="canonical" href="/">`',
      '`<meta name="viewport" content="none">`'
    ], B('يطلب من محركات البحث ألا تعرضها. وهو طلب، لا قفل.', 'It asks search engines not to show the page. It is a request, and no lock.')),
    Q(B('أنهيت الصفحة والفاحص يقول 25 من 25. ماذا يبقى؟', 'The page is done and the checker says 25 of 25. What is left?'), [
      B('أن يجرّبها إنسان: هل الكلام واضح؟', 'a person tries it: are the words clear?'),
      B('لا شيء، فالفاحص يرى كل شيء', 'nothing, the checker sees everything there is'),
      B('أن أضيف خصائص ARIA لكل عنصر', 'I add ARIA attributes to every element'),
      B('أن أنشر `check.js` مع الصفحة للزوار', 'I publish `check.js` with the page for visitors')
    ], B('البرنامج يعرف أن `alt` موجود، ولا يعرف أنه صادق ومفيد.', 'A program knows that there is an `alt`, and not that it is true and helpful.')),
    O(B('رتّب ما يكون في `<body>` من أول الكود:', 'Put what is in the `<body>` in order, from the start of the code.'), [
      B('رابط التخطي', 'the skip link'),
      B('اسم الموقع والقائمة', 'the site\'s name and the menu'),
      B('‏`<h1>` الصفحة', 'the page\'s `<h1>`'),
      B('الأقسام بعناوين `<h2>`', 'the parts with an `<h2>` each'),
      B('الذيل', 'the foot')
    ], B('ترتيب الكود هو ترتيب القراءة وترتيب Tab.', 'The order of the code is the order of reading, and of Tab.')),
    O(B('صورة لا تظهر بعد النشر. رتّب البحث عن السبب:', 'A picture does not show after you published. Put the search for the reason in order.'), [
      B('أفتح عنوان الصورة وحده في المتصفح', 'I open the picture\'s own address in the browser'),
      B('أقارن العنوان الكامل بمكان الملف', 'I compare the full address with the file\'s place'),
      B('أقارن الحروف الكبيرة والصغيرة', 'I compare capitals and small letters'),
      B('أصلح العنوان وأنشر وأفتح من جديد', 'I repair it, publish, and open it again')
    ], B('السؤال للمتصفح أولاً: أين تبحث بالضبط؟ ثم تقارن، ولا تخمّن.', 'First ask the browser: where exactly do you look? Then you compare, and do not guess.'))
  ]
};
