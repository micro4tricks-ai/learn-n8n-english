// JavaScript week 19, day 5 — PDF: a page is a drawing. Making an invoice from HTML, getting lines back out of letters, Arabic in a PDF, and how far to trust what came out.
// Checked 2027-01-02: an invoice with 60 lines in Arabic and English was printed by Edge, by playwright 1.64.0 and by Gotenberg 8, and read with pdfjs-dist 5.4.296 (the newest was 6.5.438). The oddities in lesson four were all seen that day.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('PDF: رسم، لا بيانات', 'PDF: a drawing, and not data'),
  goal: B('تصنع فاتورة PDF من صفحة ويب، وتستخرج السطور والأعمدة من ملف غيرك بالعربية والإنجليزية، وتعرف متى لا تثق بما قرأت.',
        'You make an invoice as a PDF from a web page, get lines and columns out of the file of somebody else in Arabic and English, and know when not to trust what you read.'),
  learn: [
    L(B('الصفحة رسم', 'A page is a drawing'),
      B('افتح فاتورة PDF، وظلّل الجدول، والصقه في محرر نصوص. لماذا يتبعثر؟ لأنه **لا جدول هناك.** ملف PDF قائمة أوامر رسم:\n\n```text\nput "92.00" at x=85 y=669, with this font\nput "2"     at x=237 y=669\ndraw a line from here to there\n```\n\nلا صف، ولا عمود، ولا فقرة، وأحياناً لا كلمة. عينك هي التي ترى الجدول.\n\n**فاختر الملف بحسب من يأخذه:**\n\n| إلى | الشكل |\n|---|---|\n| إنسان سيقرأ أو يطبع أو يوقّع | PDF |\n| إنسان سيغيّر الأرقام | Excel |\n| برنامج | CSV أو JSON |\n\n**وإن طُلب منك أن تقرأ PDF،** فاسأل أولاً: من أين جاء؟ خلفه غالباً نظام يستطيع أن يرسل CSV. رسالة واحدة توفر أسبوعاً. وإن كان الجواب لا، فهذا اليوم لك.\n\n**قراءة الـPDF تخمين مدروس.** تأخذ قطعاً، لكل منها مكان، وتعيد بناء السطور: ما كان على ارتفاع واحد فهو سطر. وانتبه: ‏`y` **تكبر إلى أعلى**، عكس صفحة الويب.',
        'Open an invoice as a PDF, mark the table, and paste it into a text editor. Why does it fall to pieces? Because **there is no table.** A PDF is a list of orders to draw:\n\n```text\nput "92.00" at x=85 y=669, with this font\nput "2"     at x=237 y=669\ndraw a line from here to there\n```\n\nThere is no row, no column, no paragraph, and sometimes not even a word. It is your eye that sees a table.\n\n**So choose the file by who gets it:**\n\n| To | The form |\n|---|---|\n| a person who reads, prints or signs | PDF |\n| a person who will change the numbers | Excel |\n| a program | CSV or JSON |\n\n**And if somebody asks you to read a PDF,** first ask: where does it come from? Behind it there is mostly a system that can send a CSV. One message saves a week. And if the answer is no, this day is for you.\n\n**Reading a PDF is educated guessing.** You take pieces, each with a place, and build the lines again: what stands at one height is a line. And take care: the `y` **grows upwards**, the other way round than on a web page.'),
      `// what a reader gives for two lines of an invoice: pieces in the order in which they were drawn
const items = [
  { text: "Total", x: 300, y: 624.2, width: 30 }, { text: "House blend", x: 40, y: 669, width: 66 }, { text: "184.00", x: 400, y: 624, width: 38 },
  { text: "92.00", x: 400, y: 669.3, width: 32 }, { text: "2", x: 310, y: 668.8, width: 6 }, { text: "item", x: 40, y: 693, width: 22 }, { text: "bags", x: 310, y: 693, width: 24 }, { text: "price", x: 400, y: 693, width: 28 },
];
console.log("as they come:", items.map(one => one.text).join(" "));

function toLines(items, tolerance = 3) {
  const lines = [];
  for (const one of items.toSorted((a, b) => b.y - a.y)) {               // from the top: the largest y first
    const line = lines.at(-1);
    if (line && Math.abs(line.y - one.y) <= tolerance) line.items.push(one);
    else lines.push({ y: one.y, items: [one] });
  }
  return lines.map(line => line.items.toSorted((a, b) => a.x - b.x));
}
for (const line of toLines(items)) console.log(line.map(one => one.text).join(" | "));
console.log("with a tolerance of 0:", toLines(items, 0).length, "lines instead of", toLines(items).length);`,
      B('كُتب قارئ لفواتير مورّد بأسبوع عمل. ثم سُئل المورّد، فقال: «عندنا زر تصدير إلى Excel، لم يسألنا أحد».', 'A reader for the invoices of a supplier took a week to write. Then somebody asked the supplier, who said: “We have a button for Excel. Nobody ever asked.”'), { run: 'js' }),
    L(B('فاتورة من صفحة ويب', 'An invoice from a web page'),
      B('أنت تعرف HTML وCSS. **والمتصفح أفضل صانع PDF لديك:** يصل الحروف العربية، ويقسم الصفحات، ويرسم الجداول. المكتبات التي تضع نصاً عند نقطة تترك كل هذا لك.\n\n**أربعة أسطر CSS للورق:**\n\n```css\n@page { size: A4; margin: 18mm 15mm; }\nthead { display: table-header-group; }      /* the header again on each page */\ntr    { break-inside: avoid; }              /* no row is cut in two */\n@media print { nav, button { display: none; } }\n```\n\nجربنا ستين سطراً: ثلاث صفحات، والعناوين في كل منها.\n\n**وثلاث طرق للطباعة:**\n\n| الطريقة | متى |\n|---|---|\n| زر فيه `print()` | الشخص أمام الشاشة، ويحفظها بنفسه. بلا خادم |\n| ‏`page.pdf()` من `playwright` | برنامجك يصنعها، والمتصفح على الجهاز |\n| خدمة مثل Gotenberg | الخادم لا متصفح فيه: ترسل الـHTML وتستلم PDF |\n\nقسناها: الأولى بعد فتح المتصفح أقل من نصف ثانية. وفتح المتصفح نفسه ثانية أو أكثر: افتحه **مرة واحدة** لمئة فاتورة.\n\n**وما في الفاتورة جاء من الناس.** اسم فيه `<` يكسرها، واسم فيه `<img src=…>` يجعل **خادمك** يطلب عنواناً اختاره غريب. استبدل `&` و`<` و`>` و`"` في كل قيمة. والأرقام والتواريخ داخل `<bdi>`، كي لا تنقلب وسط العربية.',
        'You know HTML and CSS. **And a browser is the best maker of PDFs that you have:** it joins Arabic letters, breaks pages and draws tables. Libraries that put a text at a point leave all of that to you.\n\n**Four lines of CSS for paper:**\n\n```css\n@page { size: A4; margin: 18mm 15mm; }\nthead { display: table-header-group; }      /* the header again on each page */\ntr    { break-inside: avoid; }              /* no row is cut in two */\n@media print { nav, button { display: none; } }\n```\n\nWe tried sixty lines: three pages, with the header on each.\n\n**And there are three ways to print:**\n\n| The way | When |\n|---|---|\n| a button with `print()` | the person sits at the screen, and saves it. No server |\n| `page.pdf()` of `playwright` | your program makes it, and there is a browser on the computer |\n| a service such as Gotenberg | the server has no browser: you send the HTML, and get a PDF |\n\nWe measured it: once the browser was open, the first one took less than half a second. To open the browser takes a second or more: so open it **once** for a hundred invoices.\n\n**And what is in an invoice came from people.** A name with a `<` breaks it, and a name with an `<img src=…>` makes **your server** ask for an address that a stranger chose. Replace `&`, `<`, `>` and `"` in each value. And put numbers and dates into a `<bdi>`, so that they do not turn around in the middle of an Arabic line.'),
      `const safe = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const money = halalas => \`<bdi>\${(halalas / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })}</bdi>\`;

function invoice({ id, day, name, items }) {
  const net = items.reduce((sum, one) => sum + one.bags * one.price, 0), vat = Math.round(net * 15 / 100);
  return \`<!doctype html><html lang="en"><meta charset="utf-8"><title>Invoice \${safe(id)}</title>
<style>@page { size: A4; margin: 18mm 15mm } thead { display: table-header-group } tr { break-inside: avoid }</style>
<h1>Invoice \${safe(id)}</h1><p>\${safe(name)}, <bdi>\${safe(day)}</bdi></p>
<table><thead><tr><th>Item<th>Bags<th>Sum</thead><tbody>
\${items.map(one => \`<tr><td>\${safe(one.item)}<td>\${one.bags}<td>\${money(one.bags * one.price)}\`).join("\\n")}
</tbody></table><p>Net \${money(net)}, VAT 15% \${money(vat)}, total \${money(net + vat)}</p></html>\`;
}
const html = invoice({ id: 1001, day: "2027-01-02", name: 'Reem <img src="http://strange.example/x">', items: [{ item: "House blend", bags: 20, price: 9200 }, { item: "Cups & lids", bags: 1, price: 450 }] });
console.log(html.split("\\n").slice(2).join("\\n"));`,
      B('رسم أحدهم الفاتورة بمكتبة تضع النص عند نقطة. خرجت الحروف العربية منفصلة ومعكوسة، ورآها العميل أولاً.', 'Somebody drew the invoice with a library that puts a text at a point. The Arabic letters came out separate and backwards, and the customer was the first to see it.'), { run: 'js' }),
    L(B('من حروف إلى سطور', 'From letters to lines'),
      B('المكتبة `pdfjs-dist` هي قارئ متصفح Firefox نفسه. ‏`getTextContent()` تعطي قطعاً، ولكل قطعة نصها ومكانها وعرضها. الكود في المثال، وناتجه من فاتورة حقيقية صنعناها.\n\n**ثلاث خطوات:**\n\n1. **سطر** = قطع متقاربة في `y`. اسمح بفرق 3 نقاط.\n2. **ترتيب** داخل السطر بحسب `x`.\n3. **المسافات بالقياس.** قطعتان بينهما أقل من نقطة ونصف: كلمة واحدة. أكثر قليلاً: مسافة. فجوة واسعة: **عمود جديد**.\n\nالأعداد 1.5 و8 ليست قانوناً. جاءت من هذا الملف وهذا الخط. اطبع الفجوات لملفك، واختر.\n\n**والعمود بمكانه، لا بترتيبه.** سطر المجموع فيه قطعتان، وسطر الصنف أربع. القطعة الثانية في الأول ليست «الكمية». فخذ `x` من سطر العناوين، وأعطِ كل قطعة أقرب عنوان إليها:\n\n```text\ntitle     bags at 237      price at 85\npiece     92.00 at 89      ->  price\n```\n\n**وجدول يمتد صفحات:** العناوين تتكرر في كل صفحة، وسطر رقم الصفحة `3 / 16` يبدو كبيانات. احذف الاثنين قبل الجمع.',
        'The library `pdfjs-dist` is the very reader of the browser Firefox. Its `getTextContent()` gives pieces, each with its text, its place and its width. The code is in the example, and its output is from a real invoice that we made.\n\n**There are three steps:**\n\n1. **A line** is pieces that are close in `y`. Allow a difference of 3 points.\n2. **The order** within the line goes by `x`.\n3. **Spaces are measured.** Two pieces with less than one and a half points between them are one word. A little more is a space. And a wide gap is **a new column**.\n\nThe numbers 1.5 and 8 are no law. They come from this file and this font. Print the gaps of your file, and choose.\n\n**And a column goes by its place, and not by its number.** The line with the total has two pieces, and the line of an item has four. The second piece of the first is not “the quantity”. So take the `x` of each title, and give each piece to the title that is nearest:\n\n```text\ntitle     bags at 237      price at 85\npiece     92.00 at 89      ->  price\n```\n\n**And a table that goes over several pages:** the header comes again on each page, and a line with the page number, `3 / 16`, looks like data. Take both away before you add up.'),
      `import { readFile } from "node:fs/promises";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";            // npm install pdfjs-dist      (legacy is the build for Node)

const pdf = await getDocument({ data: new Uint8Array(await readFile("invoice.pdf")), verbosity: 0 }).promise;
const page = await pdf.getPage(1), { items } = await page.getTextContent();

const pieces = items.filter(one => one.str.trim() !== "").map(one => ({ text: one.str, x: one.transform[4], y: one.transform[5], width: one.width, rtl: one.dir === "rtl" }));
const lines = [];
for (const one of pieces.toSorted((a, b) => b.y - a.y)) {
  const line = lines.at(-1);
  if (line && Math.abs(line.y - one.y) <= 3) line.items.push(one); else lines.push({ y: one.y, items: [one] });
}
function join(items) {
  const rtl = items.some(one => one.rtl), sorted = items.toSorted((a, b) => rtl ? b.x - a.x : a.x - b.x);      // an Arabic line begins on the right
  return sorted.reduce((text, one, i) => {
    if (i === 0) return one.text;
    const before = sorted[i - 1], gap = rtl ? before.x - (one.x + one.width) : one.x - (before.x + before.width);
    return text + (gap > 8 ? " | " : gap > 1.5 ? " " : "") + one.text;
  }, "").normalize("NFKC");                                             // see the next lesson
}
console.log(pdf.numPages, "pages,", pieces.length, "pieces on the first,", lines.length, "lines");
for (const { items } of lines.slice(0, 5)) console.log(join(items));
// 3 pages, 228 pieces on the first, 29 lines
// and then the title, the customer, and the table in Arabic: each of its lines came out as three columns`,
      B('أُخذ «الجزء الثالث» من كل سطر. في فاتورة واحدة كان اسم الصنف كلمتين في قطعتين، فصار السعر هو الكمية.', 'The “third piece” of each line was taken. In one invoice the name of the item came as two pieces, and so the price became the quantity.'), { show: 1, lang: 'js' }),
    L(B('العربية، وما يضيع', 'Arabic, and what gets lost'),
      B('الكلمة «فاتورة» كما خرجت من PDF صنعه متصفح:\n\n```text\npiece   x     text   code\n1       472   ﻗ      FED7        <- this is the next word already\n2       513   ﻮ      FEEE\n3       536   ﻓ      FED3        <- the first letter of the line comes last\n```\n\n**مشكلتان:** الحروف تأتي **من اليسار** كما رُسمت. وكل حرف **برمز شكله**: «فـ» في أول الكلمة رمز غير «ف». تراها صحيحة، و`includes("فاتورة")` تقول لا.\n\n**حلّان:** رتّب السطر العربي من اليمين (`x` تنازلياً)، ثم `normalize("NFKC")` تعيد كل شكل إلى حرفه. **‏NFKC، لا NFKD:** الثانية تقسم «أ» إلى ألف وهمزة.\n\n**وبعدها ما لا يصلحه شيء عام.** كل هذا رأيناه في يوم واحد:\n\n| ما كُتب | ما قُرئ | السبب |\n|---|---|---|\n| `1,840.00` | `1,840.001,840.00` | خط عريض يُرسم مرتين |\n| `SPACED` | `S P A C E D` | حروف متباعدة |\n| قهوة | ق**ھ**وة | هاء برمز آخر (06BE)، مع خط Tahoma وحده |\n| «موكا» | »موكا« | الأقواس معكوسة |\n| صفحة ممسوحة ضوئياً | لا شيء، صفر قطع | صورة |\n\n**لا خطأ في أي منها.** لهذا **القاعدة الأولى:** خذ صفحة تعرف ما فيها، اكتبها بيدك، وقارن حرفاً بحرف **قبل** أن تقرأ ألف صفحة. ولكل مورّد صفحة: خط آخر، أخطاء أخرى.\n\n**وصفر قطع** ليس «فاتورة فارغة»: قل «هذه صورة»، وأرسلها إلى قراءة ضوئية أو إلى إنسان.',
        'The Arabic word for “invoice” as it came out of a PDF that a browser made:\n\n```text\npiece   x     code\n1       472   FED7        <- this is the next word already\n2       513   FEEE\n3       536   FED3        <- the first letter of the line comes last\n```\n\n**Two problems:** the letters come **from the left,** as they were drawn. And each letter comes **with the code of its shape**: at the start of a word it is another code than alone. It looks right, and an `includes` with the word says no.\n\n**Two cures:** sort an Arabic line from the right (by `x`, downwards), and then `normalize("NFKC")` turns each shape back into its letter. **NFKC, and not NFKD:** the second one splits a letter with a hamza into two.\n\n**And after that there are things that nothing general repairs.** We saw all of these in one day:\n\n| What was written | What was read | Why |\n|---|---|---|\n| `1,840.00` | `1,840.001,840.00` | bold that is drawn twice |\n| `SPACED` | `S P A C E D` | letters with space between |\n| the letter heh, 0647 | another heh, 06BE | only with the font Tahoma |\n| quotation marks « » | » « | they are turned around |\n| a scanned page | nothing, zero pieces | it is a picture |\n\n**None of them gave an error.** That is why **the first rule** is: take a page that you know, type it by hand, and compare letter by letter **before** you read a thousand pages. And one page for each supplier: another font, other mistakes.\n\n**And zero pieces** is no “empty invoice”: say “this is a picture”, and send it to a reader of pictures, or to a person.'),
      `const shapes = ["\\uFED3", "\\uFE8E", "\\uFE97", "\\uFEEE", "\\u0631", "\\u0629"];            // six letters, as they are drawn in a word
const word = "\\u0641\\u0627\\u062A\\u0648\\u0631\\u0629";                                  // the same word, typed: fa, alif, ta, waw, ra, ta
const drawn = shapes.toReversed().map((text, i) => ({ text, x: 400 + i * 11 }));          // from the left: the last letter first

const naive = drawn.map(one => one.text).join(""), turned = drawn.toSorted((a, b) => b.x - a.x).map(one => one.text).join("");
console.log("as it comes:", naive === word, "| sorted from the right:", turned === word, "| and NFKC:", turned.normalize("NFKC") === word);
const hamza = "\\u0623";
console.log("a letter with a hamza: NFKC gives", hamza.normalize("NFKC").length, "letter, and NFKD gives", hamza.normalize("NFKD").length);

const pieces = [{ text: "Total", x: 6, y: 771, width: 30 }, { text: "1,840.00", x: 40, y: 771, width: 60 }, { text: "1,840.00", x: 40.3, y: 771, width: 60 }, { text: "1,840.00", x: 40, y: 700, width: 60 }];
const once = pieces.filter((one, i) => !pieces.slice(0, i).some(other => other.text === one.text && Math.abs(other.x - one.x) < 1 && Math.abs(other.y - one.y) < 1));
console.log("drawn twice:", pieces.length, "->", once.length, "pieces. The one on another line stays");

function compare(known, read) {                                          // the known page: the first place where they differ
  const at = [...known].findIndex((c, i) => c !== [...read][i]);
  return at < 0 && known.length === read.length ? "the same" : \`different at \${at}: \${[known, read].map(text => ([...text][at] ?? "").codePointAt(0)?.toString(16).padStart(4, "0")).join(" and ")}\`;
}
console.log("the known page:", compare("\\u0642\\u0647\\u0648\\u0629", "\\u0642\\u06BE\\u0648\\u0629"), "|", compare("92.00", "92.00"));`,
      B('بحث عن كلمة «قهوة» في 900 فاتورة، ووجدها في 310. الباقي من مورّد يستعمل خطاً آخر، والهاء فيه ليست هي الهاء.', 'Somebody looked for the Arabic word for coffee in 900 invoices and found it in 310. The others came from a supplier with another font, where one letter was not that letter.'), { run: 'js' }),
    L(B('هل تثق بما قرأت؟', 'Do you trust what you read?'),
      B('رقم من PDF يبدو مثل رقم من قاعدة بيانات، وليس مثله. فاجعل الفاتورة **تفحص نفسها**:\n\n```text\neach line:    bags x price = sum\nall lines:    their sums   = net\nnet x 15%                  = VAT\nnet + VAT                  = total\n```\n\nأربع معادلات مكتوبة في كل فاتورة. رقم واحد قُرئ خطأ يكسر واحدة منها على الأقل. **إن صحّت كلها** فاقبلها وحدك. وإن لم تصح فلا تصلحها: أرسلها إلى إنسان **مع الصورة بجانب ما قرأته**.\n\n**وابحث بالاسم، لا بالمكان:** «القيمة على سطر فيه Total»، لا «السطر الرابع عشر». وإن وجدت سطرين، فاثنان، لا الأول: ‏`Total` و`Total due` ليسا شيئاً واحداً.\n\n**وفرق هللة؟** من يقرّب كل سطر ومن يقرّب المجموع يختلفان بهللة. اسمح بهللة لكل سطر، لا بريال.\n\n**وثلاثة حدود:**\n\n1. **رقم الحساب البنكي لا يُؤخذ من PDF أبداً.** فاتورة مزورة برقم حساب آخر حيلة قديمة وناجحة. قارنه بما هو مسجل، وإن اختلف فاتصل برقم تعرفه.\n2. **لا ترفع ملفات الناس إلى مواقع التحويل المجانية.** فيها أسماء ومبالغ. اليوم تفعل كل شيء على جهازك.\n3. **PDF رسمي مطلوب؟** الفاتورة الإلكترونية في السعودية لها شكل وختم محددان. صفحتك الجميلة ليست بديلاً عن النظام.',
        'A number from a PDF looks like a number from a database, and is not like one. So let the invoice **check itself**:\n\n```text\neach line:    bags x price = sum\nall lines:    their sums   = net\nnet x 15%                  = VAT\nnet + VAT                  = total\n```\n\nThese four sums are on every invoice. One number that was read wrongly breaks at least one of them. **If all of them are right,** accept it without a person. And if not, do not repair it: send it to a person, **with the picture next to what you read**.\n\n**And look by the name, and not by the place:** “the value on the line with Total”, and not “line fourteen”. And if you find two such lines, there are two, and not the first: `Total` and `Total due` are not one thing.\n\n**And a difference of one halala?** Those who round each line and those who round the sum differ by one. Allow one halala for each line, and not a riyal.\n\n**And there are three limits:**\n\n1. **Never take a bank account from a PDF.** A faked invoice with another account is an old trick that works. Compare it with what you have on file, and if it differs, call a number that you know.\n2. **Do not upload the files of people to free converter sites.** They have names and amounts in them. Today you do everything on your own computer.\n3. **Is an official PDF needed?** An electronic invoice in Saudi Arabia has a set form and a seal. Your pretty page does not take the place of that system.'),
      `const halalas = text => { const clean = text.replaceAll(",", ""); const n = Math.round(Number(clean) * 100); if (clean === "" || Number.isNaN(n)) throw new Error(\`"\${text}" is no amount\`); return n; };

function readInvoice(lines) {                                            // lines: lists of texts, one for each column
  const problems = [], items = [];
  const value = label => {
    const found = lines.filter(line => line[0] === label);
    if (found.length !== 1) { problems.push(\`\${found.length} lines with "\${label}"\`); return NaN; }
    return halalas(found[0].at(-1));
  };
  for (const line of lines.filter(line => line.length === 4 && line[0] !== "item")) {
    const [item, bags, price, sum] = [line[0], Number(line[1]), halalas(line[2]), halalas(line[3])];
    if (bags * price !== sum) problems.push(\`\${item}: \${bags} x \${price / 100} is not \${sum / 100}\`);
    items.push({ item, bags, price, sum });
  }
  const net = value("Net"), vat = value("VAT"), total = value("Total"), added = items.reduce((all, one) => all + one.sum, 0);
  if (added !== net) problems.push(\`the lines give \${added / 100}, and Net says \${net / 100}\`);
  if (Math.abs(net * 15 / 100 - vat) > items.length) problems.push(\`15% of \${net / 100} is not \${vat / 100}\`);      // a halala for each line
  if (net + vat !== total) problems.push(\`Net and VAT give \${(net + vat) / 100}, and Total says \${total / 100}\`);
  return { items: items.length, total: total / 100, problems, verdict: problems.length === 0 ? "accept" : "a person has to look" };
}
const good = [["item", "bags", "price", "sum"], ["House blend", "20", "92.00", "1,840.00"], ["Decaf", "1", "100.00", "100.00"], ["Net", "1,940.00"], ["VAT", "291.00"], ["Total", "2,231.00"]];
console.log(readInvoice(good));
console.log(readInvoice(good.with(1, ["House blend", "20", "92.00", "1,340.00"])).problems);
console.log(readInvoice([...good, ["Total", "2,000.00"]]).problems);`,
      B('وصلت فاتورة بشعار المورّد نفسه، ورقم حساب جديد. قرأها البرنامج، ودُفعت في خمس ثوان. المورّد لم يرسلها.', 'An invoice came with the logo of the supplier, and a new bank account. The program read it, and it was paid within five seconds. The supplier had not sent it.'), { run: 'js' })
  ],
  practice: [
    P('ظلّل جدولاً في أي PDF عندك، والصقه في محرر نصوص.', 'Mark a table in any PDF of yours, and paste it into a text editor.', 'عُد الأعمدة التي بقيت. هذا ما سيراه برنامجك، لا ما تراه أنت.', 'Count the columns that are left. That is what your program will see, and not what you see.'),
    P('خذ صفحة من مشروع سابق، وأضف أسطر CSS الأربعة، واطبعها من المتصفح إلى PDF.', 'Take a page of an earlier project, add the four lines of CSS, and print it from the browser into a PDF.', 'انظر إلى أول الصفحة الثانية. هل العناوين هناك؟ وهل اختفت الأزرار؟', 'Look at the top of the second page. Is the header there? And are the buttons gone?'),
    P('شغّل القالب على جهازك: يصنع الفاتورة، ثم يقرؤها من جديد.', 'Run the template on your computer: it makes the invoice, and then reads it again.', 'غيّر الخط إلى Tahoma وشغّل المقارنة. هل تغيّر حرف؟', 'Change the font to Tahoma and run the comparison. Did a letter change?'),
    P('ضع `text-shadow: .4px 0 0 #000` على المجموع، واقرأ الفاتورة.', 'Put a `text-shadow: .4px 0 0 #000` on the total, and read the invoice.', 'جاء الرقم مرتين. هكذا تصنع بعض البرامج خطها العريض.', 'The number came twice. That is how some programs make their bold letters.'),
    P('صوّر فاتورة ورقية بهاتفك، واحفظها PDF، واقرأها بالقالب.', 'Take a photo of a paper invoice with your phone, save it as a PDF, and read it with the template.', 'صفر قطع. ماذا يقول برنامجك للمستخدم الآن؟ اكتب الجملة.', 'Zero pieces. What does your program say to the user now? Write that sentence.'),
    P('اكتب قائمة: كل PDF يصل إلى عملك كل شهر، ومن أي نظام يخرج.', 'Write a list: each PDF that reaches your work in a month, and the system it comes from.', 'اسأل عن اثنين منها: هل يمكن أن يصل CSV؟ ابدأ بالأسهل.', 'Ask about two of them: could a CSV come as well? Begin with the easier one.')
  ],
  drills: [
    D(B('اكتب `invoiceRows(items)`: يعيد صفوف HTML، لكل صنف `<tr><td>name</td><td>bags</td><td><bdi>sum</bdi></td></tr>`، بلا أي شيء بينها، ثم صف أخير `<tr><th colspan="2">Total</th><td><bdi>total</bdi></td></tr>`. المبالغ داخلة بالهللات، وتُكتب مثل `1,840.00`. وكل نص آمن: `&` و`<` و`>` و`"`.', 'Write `invoiceRows(items)`: it returns rows of HTML, for each item `<tr><td>name</td><td>bags</td><td><bdi>sum</bdi></td></tr>` with nothing between them, and then a last row `<tr><th colspan="2">Total</th><td><bdi>total</bdi></td></tr>`. The amounts come in halalas, and are written like `1,840.00`. And each text is made safe: `&`, `<`, `>` and `"`.'),
      `function invoiceRows(items) {
  return items.map(one => \`<tr><td>\${one.name}</td><td>\${one.bags}</td><td><bdi>\${one.bags * one.price / 100}</bdi></td></tr>\`).join("\\n");
}`,
      { test: `expect(invoiceRows([{ name: "House blend", bags: 20, price: 9200 }, { name: "Drip bag", bags: 1, price: 450 }]), '<tr><td>House blend</td><td>20</td><td><bdi>1,840.00</bdi></td></tr><tr><td>Drip bag</td><td>1</td><td><bdi>4.50</bdi></td></tr><tr><th colspan="2">Total</th><td><bdi>1,844.50</bdi></td></tr>', "two items");
expect(invoiceRows([{ name: '<b>"A & B"</b>', bags: 1, price: 5 }]), '<tr><td>&lt;b&gt;&quot;A &amp; B&quot;&lt;/b&gt;</td><td>1</td><td><bdi>0.05</bdi></td></tr><tr><th colspan="2">Total</th><td><bdi>0.05</bdi></td></tr>', "a name that is no HTML");
expect(invoiceRows([]), '<tr><th colspan="2">Total</th><td><bdi>0.00</bdi></td></tr>', "no items"); expect(invoiceRows([{ name: "Grinder", bags: 3000, price: 42000 }]).includes("<bdi>1,260,000.00</bdi>"), true, "more than a million");` },
      [B('دالتان صغيرتان أولاً: `safe(text)`، و`money(halalas)`.', 'Two small functions first: `safe(text)` and `money(halalas)`.'), B('‏`(halalas / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })`.', 'A `(halalas / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })`.')],
      `function invoiceRows(items) {
  const safe = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const money = halalas => \`<bdi>\${(halalas / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })}</bdi>\`;
  const total = items.reduce((sum, one) => sum + one.bags * one.price, 0);
  const rows = items.map(one => \`<tr><td>\${safe(one.name)}</td><td>\${one.bags}</td><td>\${money(one.bags * one.price)}</td></tr>\`);
  return \`\${rows.join("")}<tr><th colspan="2">Total</th><td>\${money(total)}</td></tr>\`;
}`),
    D(B('اكتب `toLines(items)`: قطع `{ text, x, y, width }` بأي ترتيب. السطر قطع تبعد `y` لها عن أول قطعة في السطر 3 أو أقل، والأعلى (أكبر `y`) أولاً. داخل السطر من اليسار. بين قطعتين: فجوة أكثر من 8 عمود جديد، وأكثر من 1.5 مسافة، وإلا بلا شيء. أعد لكل سطر قائمة أعمدته.', 'Write `toLines(items)`: pieces `{ text, x, y, width }` in any order. A line is pieces whose `y` is at most 3 away from the first piece of the line, and the highest (the largest `y`) comes first. Within a line we go from the left. Between two pieces a gap of more than 8 is a new column, of more than 1.5 a space, and else nothing. Return a list of columns for each line.'),
      `function toLines(items) {
  const lines = {};
  for (const one of items) (lines[one.y] ??= []).push(one.text);
  return Object.values(lines);
}`,
      { test: `const p = (text, x, y, width) => ({ text, x, y, width });
expect(toLines([p("92.00", 200, 669.4, 30), p("House", 40, 669, 30), p("blend", 73, 668.5, 28), p("item", 40, 693, 20), p("price", 200, 693, 25)]), [["item", "price"], ["House blend", "92.00"]], "two lines, and a space that is measured");
expect(toLines([p("nd", 60, 10, 12), p("bl", 40, 10, 10), p("e", 50.5, 10, 8)]), [["blend"]], "pieces of one word"); expect(toLines([p("a", 0, 10, 5), p("b", 13, 10, 5), p("c", 26.1, 10, 5)]), [["a b", "c"]], "a gap of 8 is a space, and of more a column");
expect(toLines([p("x", 0, 100, 5), p("y", 50, 97, 5), p("z", 100, 94, 5)]), [["x", "y"], ["z"]], "3 is still the same line, counted from its first piece"); const given = Object.freeze([p("b", 20, 1, 1), p("a", 0, 9, 1)]); expect(toLines(given), [["a"], ["b"]], "the list that was given is not changed"); expect(toLines([]), [], "an empty page");` },
      [B('‏`toSorted` بـ`y` تنازلياً، ثم لكل قطعة: هل هي قريبة من آخر سطر؟', 'A `toSorted` by `y`, downwards, and then for each piece: is it close to the last line?'), B('الفجوة: `one.x - (before.x + before.width)`.', 'The gap: `one.x - (before.x + before.width)`.')],
      `function toLines(items) {
  const lines = [];
  for (const one of items.toSorted((a, b) => b.y - a.y)) {
    const line = lines.at(-1);
    if (line && line.y - one.y <= 3) line.items.push(one);
    else lines.push({ y: one.y, items: [one] });
  }
  return lines.map(({ items }) => {
    const columns = [];
    let end;
    for (const one of items.toSorted((a, b) => a.x - b.x)) {
      const gap = end === undefined ? Infinity : one.x - end;
      if (gap > 8) columns.push(one.text);
      else columns[columns.length - 1] += (gap > 1.5 ? " " : "") + one.text;
      end = one.x + one.width;
    }
    return columns;
  });
}`),
    D(B('اكتب `readLine(items)` لسطر واحد من PDF: احذف القطعة المرسومة مرتين (النص نفسه، وفرق `x` أقل من 1). إن كانت أي قطعة `rtl: true` فالسطر من اليمين (أكبر `x` أولاً)، وإلا من اليسار. ضع مسافة حيث الفجوة أكثر من 1.5. ثم أعد كل شكل إلى حرفه بـNFKC، والهاء `\\u06BE` إلى `\\u0647`.', 'Write `readLine(items)` for one line of a PDF: take away a piece that was drawn twice (the same text, and less than 1 apart in `x`). If any piece has `rtl: true`, the line goes from the right (the largest `x` first), and else from the left. Put a space where the gap is more than 1.5. Then turn each shape back into its letter with NFKC, and the heh `\\u06BE` into `\\u0647`.'),
      `function readLine(items) {
  return items.map(one => one.text).join("");
}`,
      { test: `const word = [["\\uFED7", 548], ["\\uFBAB", 540], ["\\uFEEE", 533], ["\\u0629", 526]].map(([text, x]) => ({ text, x, width: 7, rtl: true }));
expect(readLine(word.toReversed()), "\\u0642\\u0647\\u0648\\u0629", "one word, drawn from the left");
expect(readLine([{ text: "2027-01-02", x: 400, width: 60, rtl: false }, ...word]), "\\u0642\\u0647\\u0648\\u0629 2027-01-02", "a date after it: it stands on the left, and is not turned around");
expect(readLine([{ text: "1,840.00", x: 40.4, width: 50, rtl: false }, { text: "Total", x: 6, width: 30, rtl: false }, { text: "1,840.00", x: 40, width: 50, rtl: false }]), "Total 1,840.00", "drawn twice"); expect(readLine([{ text: "5", x: 10, width: 5, rtl: false }, { text: "5", x: 15.5, width: 5, rtl: false }]), "55", "and two that are really two");
expect(readLine([{ text: "\\uFB01", x: 5, width: 5, rtl: false }, { text: "of", x: 0, width: 5, rtl: false }]), "offi", "a Latin shape of two letters"); expect(readLine([]), "", "nothing");` },
      [B('أولاً `filter` للمكرر: هل سبقته قطعة بالنص نفسه وقريبة منه؟', 'First a `filter` for the doubles: was there a piece before it with the same text, and close to it?'), B('الفجوة في سطر من اليمين: `before.x - (one.x + one.width)`.', 'The gap in a line from the right: `before.x - (one.x + one.width)`.')],
      `function readLine(items) {
  const once = items.filter((one, i) => !items.slice(0, i).some(other => other.text === one.text && Math.abs(other.x - one.x) < 1));
  const rtl = once.some(one => one.rtl), sorted = once.toSorted((a, b) => rtl ? b.x - a.x : a.x - b.x);
  const text = sorted.map((one, i) => {
    if (i === 0) return one.text;
    const before = sorted[i - 1], gap = rtl ? before.x - (one.x + one.width) : one.x - (before.x + before.width);
    return (gap > 1.5 ? " " : "") + one.text;
  }).join("");
  return text.normalize("NFKC").replaceAll("\\u06BE", "\\u0647");
}`),
    D(B('اكتب `toRecords(lines, names)`: ‏`lines` أسطر من `{ text, x }`، وأول سطر فيه كل `names` هو العناوين. كل قطعة بعده تذهب إلى العنوان **الأقرب** في `x`. أسطر العناوين المتكررة تُحذف، وكل سطر لا قيمة فيه لأول اسم يُحذف. العمود الغائب نص فارغ. قطعتان في عمود واحد تُجمعان بمسافة. بلا عناوين ارمِ خطأ.', 'Write `toRecords(lines, names)`: `lines` are lists of `{ text, x }`, and the first line with all `names` in it is the header. Each piece after it goes to the title that is **nearest** in `x`. Repeated headers are taken out, and so is each line without a value for the first name. A column that is missing is an empty text. Two pieces in one column are joined with a space. Without a header throw an error.'),
      `function toRecords(lines, names) {
  return lines.slice(1).map(line => Object.fromEntries(names.map((name, i) => [name, line[i].text])));
}`,
      { test: `const p = (text, x) => ({ text, x }), head = [p("item", 400), p("bags", 237), p("sum", 85)], names = ["item", "bags", "sum"];
expect(toRecords([[p("Invoice 1001", 300)], head, [p("Decaf", 410), p("2", 240), p("200.00", 89)], [p("Mug", 412), p("45.00", 92)], head, [p("3 / 16", 250)], [p("House", 420), p("blend", 390), p("1", 238), p("92.00", 88)], [p("145.00", 90)]], names), [{ item: "Decaf", bags: "2", sum: "200.00" }, { item: "Mug", bags: "", sum: "45.00" }, { item: "House blend", bags: "1", sum: "92.00" }], "three items, and nothing else");
expect(toRecords([[p("sum", 10), p("item", 200), p("colour", 300), p("bags", 100)], [p("x", 190), p("red", 290), p("7", 104), p("1", 0)]], names), [{ item: "x", bags: "7", sum: "1" }], "a column that we do not want does not get into a neighbour");
let said = "no error"; try { toRecords([[p("item", 1), p("bags", 2)]], names); } catch { said = "refused"; } expect(said, "refused", "no header"); expect(toRecords([head], names), [], "only a header");` },
      [B('‏`isHead = line => names.every(name => line.some(one => one.text === name))`.', 'An `isHead = line => names.every(name => line.some(one => one.text === name))`.'), B('الأقرب بين **كل** عناوين السطر، ومنها ما لا تريده. ثم خذ ما تريد.', 'The nearest among **all** titles of the header, and also those that you do not want. Then take what you want.')],
      `function toRecords(lines, names) {
  const isHead = line => names.every(name => line.some(one => one.text === name));
  const start = lines.findIndex(isHead);
  if (start < 0) throw new Error(\`no line has all of: \${names.join(", ")}\`);
  const titles = lines[start], records = [];
  for (const line of lines.slice(start + 1)) {
    if (isHead(line)) continue;
    const record = Object.fromEntries(names.map(name => [name, ""]));
    for (const { text, x } of line) {
      const nearest = titles.reduce((best, one) => Math.abs(one.x - x) < Math.abs(best.x - x) ? one : best).text;
      if (names.includes(nearest)) record[nearest] = record[nearest] ? \`\${record[nearest]} \${text}\` : text;
    }
    if (record[names[0]] !== "") records.push(record);
  }
  return records;
}`),
    D(B('اكتب `checkInvoice({ items, net, vat, total })`: المبالغ بالهللات، و`items` من `{ item, bags, price, sum }`. أعد قائمة المشكلات **كلها**، بهذا الترتيب: ‏`"line 2"` لكل سطر لا يساوي حاصله (من 1)، ثم `"net"`، ثم `"vat"` إن بعُد عن 15% أكثر من هللة لكل سطر، ثم `"total"`. ورقم غير صحيح (`NaN`، أو فيه كسر، أو غائب) مشكلة في مكانه. وبلا أسطر: `["no lines"]`.', 'Write `checkInvoice({ items, net, vat, total })`: amounts are in halalas, and `items` has `{ item, bags, price, sum }`. Return the list of **all** problems, in this order: `"line 2"` for each line that does not multiply out (counted from 1), then `"net"`, then `"vat"` if it is more than one halala for each line away from 15%, and then `"total"`. A number that is not whole (`NaN`, with a fraction, or missing) is a problem at its place. And without lines: `["no lines"]`.'),
      `function checkInvoice({ items, net, vat, total }) {
  return net + vat === total ? [] : ["total"];
}`,
      { test: `const line = (bags, price, sum = bags * price) => ({ item: "x", bags, price, sum }), good = { items: [line(20, 9200), line(1, 10000)], net: 194000, vat: 29100, total: 223100 };
expect(checkInvoice(good), [], "a good one"); expect(checkInvoice({ ...good, items: [line(20, 9200), line(1, 10000, 10001)] }), ["line 2", "net"], "a line that does not multiply out");
expect(checkInvoice({ ...good, net: 134000 }), ["net", "vat", "total"], "an 8 that was read as a 3"); expect([checkInvoice({ ...good, vat: 29102, total: 223102 }), checkInvoice({ ...good, vat: 29103, total: 223103 })], [[], ["vat"]], "two lines: two halalas are fine, and three are not");
expect(checkInvoice({ ...good, vat: NaN }), ["vat", "total"], "a number that could not be read"); expect(checkInvoice({ ...good, total: undefined }), ["total"], "no total"); expect(checkInvoice({ items: [line(1.5, 100, 150)], net: 150, vat: 23, total: 173 }), ["line 1"], "one and a half bags"); expect(checkInvoice({ items: [], net: 0, vat: 0, total: 0 }), ["no lines"], "no lines at all");` },
      [B('المقارنة مع `NaN` تعطي `false` دائماً: اسأل «هل هو صحيح؟» لا «هل هو خطأ؟».', 'A comparison with `NaN` is always `false`: ask “is it right?”, and not “is it wrong?”.'), B('‏`if (!(Math.abs(net * 15 / 100 - vat) <= items.length)) problems.push("vat")`.', 'An `if (!(Math.abs(net * 15 / 100 - vat) <= items.length)) problems.push("vat")`.')],
      `function checkInvoice({ items, net, vat, total }) {
  if (items.length === 0) return ["no lines"];
  const problems = [], whole = (...numbers) => numbers.every(Number.isInteger);
  items.forEach(({ bags, price, sum }, i) => { if (!(whole(bags, price, sum) && bags * price === sum)) problems.push(\`line \${i + 1}\`); });
  const added = items.reduce((all, one) => all + one.sum, 0);
  if (!(whole(net) && added === net)) problems.push("net");
  if (!(whole(vat) && Math.abs(net * 15 / 100 - vat) <= items.length)) problems.push("vat");
  if (!(whole(total) && net + vat === total)) problems.push("total");
  return problems;
}`)
  ],
  code: [
    C(B('‏pdf.mjs: اصنع الفاتورة، ثم اقرأها وقارن', 'pdf.mjs: make the invoice, then read it and compare'), `// pdf.mjs      npm install playwright pdfjs-dist      Both work on your own computer: no page is uploaded anywhere
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const safe = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const money = halalas => (halalas / 100).toLocaleString("en-US", { minimumFractionDigits: 2 });

export const invoice = ({ id, day, name, items }) => \`<!doctype html><html lang="en"><meta charset="utf-8"><title>Invoice \${safe(id)}</title>
<style>
  @page { size: A4; margin: 18mm 15mm; } body { font: 14px "Segoe UI", "Noto Sans Arabic", sans-serif; } h1 { color: #704214; }
  table { width: 100%; border-collapse: collapse; } td, th { border-bottom: 1px solid #ccc; padding: 6px; text-align: start; }
  thead { display: table-header-group; } tr { break-inside: avoid; }
</style>
<h1>Invoice \${safe(id)}</h1><p>\${safe(name)}, <bdi>\${safe(day)}</bdi></p>
<table><thead><tr><th>item<th>bags<th>sum</thead><tbody>\${items.map(one => \`<tr><td>\${safe(one.item)}<td>\${one.bags}<td>\${money(one.bags * one.price)}\`).join("")}</tbody></table>
<p>Total <bdi>\${money(items.reduce((sum, one) => sum + one.bags * one.price, 0))}</bdi></p></html>\`;

export async function printAll(jobs) {                                   // [{ html, path }]: one browser for all of them
  const browser = await chromium.launch({ channel: "msedge" });          // the Edge that is on Windows already. On a server: npx playwright install chromium
  try {
    const context = await browser.newContext({ javaScriptEnabled: false, offline: true }), page = await context.newPage();      // an invoice needs no script and no network
    for (const { html, path } of jobs) { await page.setContent(html); await writeFile(path, await page.pdf({ preferCSSPageSize: true, printBackground: true })); }
  } finally { await browser.close(); }
}
export async function readLines(path) {                                  // one list for each page. An empty one: there is only a picture on it
  const pdf = await getDocument({ data: new Uint8Array(await readFile(path)), verbosity: 0 }).promise, pages = [];
  for (let n = 1; n <= pdf.numPages; n += 1) {
    const { items } = await (await pdf.getPage(n)).getTextContent(), lines = [];
    const pieces = items.filter(one => one.str.trim() !== "").map(one => ({ text: one.str, x: one.transform[4], y: one.transform[5], width: one.width, rtl: one.dir === "rtl" }));
    const once = pieces.filter((one, i) => !pieces.slice(Math.max(0, i - 50), i).some(other => other.text === one.text && Math.abs(other.x - one.x) < 1 && Math.abs(other.y - one.y) < 1));      // bold that was drawn twice
    for (const one of once.toSorted((a, b) => b.y - a.y)) { const line = lines.at(-1); if (line && line.y - one.y <= 3) line.items.push(one); else lines.push({ y: one.y, items: [one] }); }
    pages.push(lines.map(({ items }) => {
      const rtl = items.some(one => one.rtl), sorted = items.toSorted((a, b) => rtl ? b.x - a.x : a.x - b.x);
      return sorted.map((one, i) => { if (i === 0) return one.text; const before = sorted[i - 1], gap = rtl ? before.x - one.x - one.width : one.x - before.x - before.width; return (gap > 8 ? " | " : gap > 1.5 ? " " : "") + one.text; }).join("").normalize("NFKC");
    }));
  }
  return pages;
}

if (import.meta.main) {                                                  // make one whose text we know, and read it back
  const order = { id: 1001, day: "2027-01-02", name: "Reem & Co <office>", items: [{ item: "House blend", bags: 20, price: 9200 }, { item: "\\u0642\\u0647\\u0648\\u0629", bags: 1, price: 10000 }] };
  await printAll([{ html: invoice(order), path: "invoice-1001.pdf" }]);
  const [lines] = await readLines("invoice-1001.pdf");
  const known = ["Invoice 1001", "Reem & Co <office>, 2027-01-02", "item | bags | sum", "House blend | 20 | 1,840.00", "Total 1,940.00"];
  for (const line of known) console.log(lines.includes(line) ? "ok     " : "MISSING", line);
  console.log(lines);                                                    // look at the line in Arabic: it was read from the right, so its columns come the other way round. Take columns by their place
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('text layer', 'الحروف خلف صورة الصفحة، إن وُجدت', 'the letters behind the picture of a page, if there are any', 'A scanned page has no text layer.'),
    W('presentation form', 'رمز لشكل الحرف، لا للحرف نفسه', 'a code for the shape of a letter, and not for the letter', 'The PDF gave presentation forms, so the search failed.'),
    W('OCR', 'قراءة الحروف من صورة', 'reading letters from a picture', 'Send the scanned pages to OCR.'),
    W('tolerance', 'الفرق الذي نسمح به', 'the difference that we allow', 'A tolerance of three points keeps the line together.'),
    W('page break', 'المكان الذي تبدأ فيه صفحة جديدة', 'the place where a new page begins', 'Keep the row away from the page break.'),
    W('headless browser', 'متصفح يعمل بلا نافذة', 'a browser that runs without a window', 'A headless browser prints the invoices.')
  ],
  read: [
    R('MDN: @page', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page', 'انسخ مثالاً واحداً إلى صفحتك واطبعها.', 'Copy one example into a page of yours, and print it.'),
    R('Playwright: page.pdf', 'https://playwright.dev/docs/api/class-page#page-pdf', 'اقرأ الخيارات: أيها يضع رقم الصفحة في الأسفل؟', 'Read the options: which one puts the page number at the bottom?')
  ],
  challenge: B('اصنع عشرين فاتورة بأرقام عشوائية، ببرنامج يعرف الأرقام الصحيحة. ثم اقرأها ببرنامج آخر لا يعرفها، وقارن. عشرون من عشرين؟ الآن خرّب: خط آخر، وعنوان أطول، وفاتورة من 70 سطراً، واسم بالعربية والإنجليزية معاً، وعمود زيادة. **القياس ليس كم قرأت، بل كم أخطأت ولم تقل.**',
        'Make twenty invoices with random numbers, with a program that knows the right ones. Then read them with another program that does not, and compare. Twenty of twenty? Now make it hard: another font, a longer title, an invoice with 70 lines, a name in Arabic and English together, and one column more. **What you measure is not how many you read, but how many were wrong without a word.**'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst items = [{ t: "a", y: 100 }, { t: "b", y: 700 }, { t: "c", y: 400 }];\nconsole.log(items.toSorted((p, q) => q.y - p.y)[0].t);\n```', 'What is printed?\n\n```js\nconst items = [{ t: "a", y: 100 }, { t: "b", y: 700 }, { t: "c", y: 400 }];\nconsole.log(items.toSorted((p, q) => q.y - p.y)[0].t);\n```'), ['b'], B('‏`y` تكبر إلى أعلى، فالأكبر في أول الصفحة.', 'The `y` grows upwards, so the largest is at the top of the page.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst ligature = "\\uFB01";\nconsole.log(ligature.length, ligature.normalize("NFKC").length);\n```', 'What is printed?\n\n```js\nconst ligature = "\\uFB01";\nconsole.log(ligature.length, ligature.normalize("NFKC").length);\n```'), ['1 2'], B('رمز واحد لشكل `fi`، وبعد التحويل حرفان يجدهما البحث.', 'One code for the shape of `fi`, and then two letters that a search can find.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst before = { x: 40, width: 30 }, one = { x: 73, width: 28 };\nconst gap = one.x - (before.x + before.width);\nconsole.log(gap > 8 ? "column" : gap > 1.5 ? "space" : "word");\n```', 'What is printed?\n\n```js\nconst before = { x: 40, width: 30 }, one = { x: 73, width: 28 };\nconst gap = one.x - (before.x + before.width);\nconsole.log(gap > 8 ? "column" : gap > 1.5 ? "space" : "word");\n```'), ['space'], B('الفجوة ثلاث نقاط فقط: كلمتان في عمود واحد.', 'The gap is 3 points: two words in one column.'), {}),
    Q(B('لماذا يتبعثر الجدول حين تنسخه من PDF؟', 'Why does a table fall to pieces when you copy it from a PDF?'), [
      B('ليس في الملف جدول، بل قطع نص في أماكن', 'the file has no table, but pieces of text at places'),
      B('لأن النسخ لا يعمل مع أكثر من عمودين', 'because copying does not work with more than two columns'),
      B('لأن الملف محمي بكلمة سر', 'because the file is protected with a password'),
      B('لأن الخط غير موجود على جهازك', 'because the font is not on your computer')
    ], B('الأعمدة والصفوف تراها عينك، ولا يعرفها الملف.', 'Your eye sees the columns and rows, and the file knows nothing of them.')),
    Q(B('صفحة أعطت صفر قطع. ما أول تفسير؟', 'A page gave zero pieces. What is the first explanation?'), [
      B('هي صورة ممسوحة ضوئياً', 'it is a scanned picture'),
      B('الفاتورة فارغة فعلاً', 'the invoice really is empty'),
      B('المكتبة لا تعرف العربية', 'the library knows no Arabic'),
      B('الملف أكبر من الذاكرة', 'the file is larger than the memory')
    ], B('لا حروف فيها لتُقرأ. أرسلها إلى OCR أو إلى إنسان، وقل ذلك.', 'There are no letters in it to read. Send it to OCR or to a person, and say so.')),
    Q(B('البحث عن «فاتورة» يفشل، والكلمة ظاهرة في الناتج. ما الذي نسيته؟', 'A search for an Arabic word fails, though you see it in the output. What did you forget?'), [
      B('‏`normalize("NFKC")`', 'a `normalize("NFKC")`'),
      B('‏`toLowerCase()`', 'a `toLowerCase()`'),
      B('‏`trim()`', 'a `trim()`'),
      B('‏`encodeURI()`', 'an `encodeURI()`')
    ], B('الملف يعطي رموز أشكال الحروف، وهي تبدو مثلها وليست هي.', 'The file gives codes for the shapes of letters. They look the same, and are not.')),
    Q(B('بأي طريقة تصنع فاتورة عربية من Node؟', 'How do you make an invoice in Arabic from Node?'), [
      B('‏HTML يطبعه متصفح بلا نافذة', 'HTML that a browser without a window prints'),
      B('وضع كل حرف عند نقطة بالحساب', 'put each letter at a point that you work out'),
      B('ملف نصي يُغيّر اسمه إلى `.pdf`', 'a text file with its name changed to `.pdf`'),
      B('صورة للشاشة داخل ملف Excel', 'a picture of the screen inside an Excel file')
    ], B('المتصفح يصل الحروف ويقسم الصفحات، وأنت تعرف HTML.', 'The browser joins the letters and breaks the pages, and you know HTML.')),
    Q(B('فاتورة صحّت كل مجاميعها، وفيها رقم حساب جديد. ماذا تفعل؟', 'All sums of an invoice are right, and it has a new bank account. What do you do?'), [
      B('تتصل بالمورّد على رقم تعرفه', 'call the supplier on a number that you know'),
      B('تدفع، فالمجاميع صحيحة', 'pay, for the sums are right'),
      B('تتصل بالرقم المكتوب في الفاتورة', 'call the number that is on the invoice'),
      B('تحدّث الحساب في النظام أولاً', 'first update the account in the system')
    ], B('المزوّر يحسب المجاميع صحيحة أيضاً، ويكتب رقمه هو.', 'A swindler gets the sums right too, and writes their own number on it.')),
    O(B('رتّب قراءة فاتورة PDF.', 'Put in order how to read an invoice from a PDF.'), [
      B('قطع النص وأماكنها', 'the pieces of text and their places'),
      B('حذف ما رُسم مرتين', 'take away what was drawn twice'),
      B('جمعها في سطور بحسب `y`', 'gather them into lines by `y`'),
      B('إعطاء كل قطعة عمودها بحسب `x`', 'give each piece its column by `x`'),
      B('فحص المجاميع', 'check the sums'),
      B('قبول، أو إنسان ينظر', 'accept it, or a person looks')
    ], B('الفحص آخراً، لكنه أهم خطوة: هو من يقول لك إن غيره أخطأ.', 'The check comes last, and is the most important step: it tells you that another one went wrong.'))
  ]
};
