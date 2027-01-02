// JavaScript week 24, day 2 — from a page to a row: is it the page you asked for, bytes and letters, cheerio, JSON-LD before the design, and what the page does not have.
// Measured 2027-01-02 in Node 24 with cheerio 1.1.0 against guide.mjs. The newest cheerio is 1.2.0; what is used here is the same in its documentation.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من صفحة إلى صف', 'From a page to a row'),
  goal: B('تتأكد أن ما وصل هو ما طلبته، وتحوّل البايتات إلى حروف صحيحة ولو كانت الصفحة قديمة، وتبحث في HTML بـcheerio، وتأخذ البيانات قبل الرسم، وتعرف متى لا تكون المعلومة في الصفحة أصلاً.',
        'You make sure that what arrived is what you asked for, turn bytes into the right letters even for an old page, search HTML with cheerio, take the data before the drawing, and know when the information is not in the page at all.'),
  learn: [
    L(B('هل هذا ما طلبته؟', 'Is this what you asked for?'),
      B('طلبت صفحة بن، وجاء جواب. قبل أن تبحث فيه عن سعر، اسأل خمسة أسئلة:\n\n1. **الرقم:** ‏`response.ok`؟\n2. **العنوان الأخير:** ‏`response.url`. إعادة توجيه قد تأخذك من `/beans/haraz` إلى الصفحة الجديدة، أو إلى صفحة دخول في موقع آخر.\n3. **النوع:** ‏`content-type`. رابط في القائمة قد يكون PDF. أربعون ميغابايت من PDF داخل `text()` لا تعطيك شيئاً.\n4. **الحجم:** ضع حداً. صفحة أسعار ليست مئة ميغابايت.\n5. **هل هي الصفحة حقاً؟** موقعنا يجيب عن بن غير موجود بـ200 و«Nothing here». هذا اسمه **soft 404**. فابحث عن شيء لا يوجد إلا في صفحة بن.\n\n**والأمر نفسه مع JSON.** الفشل يأتي كثيراً صفحة HTML أو سطراً من نص: «Slow down, please.». ‏`await response.json()` ترمي عندها `Unexpected token \'S\'`، ولا تعرف ماذا كان. فاقرأ النص أولاً، واسأل عن النوع، وضع أول النص في الخطأ:\n\n```js\nconst text = await response.text();\ntry { return JSON.parse(text); }\ncatch { throw new Error(`${response.status}, and no JSON: ${text.slice(0, 60)}`); }\n```\n\nالفرق يظهر في السابعة صباحاً: «Unexpected token» أو «429: Slow down, please.».',
        'You asked for the page of a coffee, and an answer came. Before you search it for a price, ask five questions:\n\n1. **The number:** `response.ok`?\n2. **The last address:** `response.url`. A redirect may take you from `/beans/haraz` to the new page, or to a sign-in page on another website.\n3. **The type:** `content-type`. A link in the list may be a PDF. Forty megabytes of PDF inside `text()` give you nothing.\n4. **The size:** set a limit. A page with prices is not a hundred megabytes.\n5. **Is it really the page?** Our website answers for a coffee that is not there with a 200 and “Nothing here”. That is called a **soft 404**. So look for something that only the page of a coffee has.\n\n**And it is the same with JSON.** A failure often arrives as an HTML page or a line of text: “Slow down, please.”. Then `await response.json()` throws `Unexpected token \'S\'`, and you do not know what it was. So read the text first, and put the beginning of it into the error:\n\n```js\nconst text = await response.text();\ntry { return JSON.parse(text); }\ncatch { throw new Error(`${response.status}, and no JSON: ${text.slice(0, 60)}`); }\n```\n\nYou see the difference at seven in the morning: “Unexpected token”, or “429: Slow down, please.”.'),
      `import { startGuide } from "./guide.mjs";

const MAX = 2_000_000;
async function getPage(url, { has }) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) }), type = response.headers.get("content-type") ?? "no type";
  const stop = async why => { await response.body?.cancel(); throw new Error(\`\${new URL(url).pathname}: \${why}\`); };
  if (!response.ok) return stop("status " + response.status);
  if (new URL(response.url).host !== new URL(url).host) return stop("it sent us to " + response.url);
  if (!type.startsWith("text/html")) return stop("not a page, but " + type);
  if (Number(response.headers.get("content-length") ?? 0) > MAX) return stop("too large");
  const html = await response.text();
  if (!has.test(html)) throw new Error(\`\${new URL(url).pathname}: a 200, but not the page of a coffee: \${html.match(/<h1>(.*?)<\\/h1>/)?.[1]}\`);
  return { url: response.url, html };
}
async function getJson(url) {
  const response = await fetch(url), text = await response.text();
  try { return JSON.parse(text); } catch { throw new Error(\`\${response.status}, and no JSON: \${text.slice(0, 60)}\`); }
}

const guide = await startGuide();
for (const path of ["/beans/haraz", "/price-list.pdf", "/beans/old-crop", "/beanz"]) {
  console.log(await getPage(guide.url + path, { has: /class="facts"|<dl>/ }).then(page => \`\${path} -> \${new URL(page.url).pathname}, \${page.html.length > 1000 ? "fine" : "short"}\`, error => error.message));
}
guide.set.pace = 60_000;                                   // from now on we are too fast for them
await getJson(guide.url + "/feed.json").catch(error => console.log("with getJson:       ", error.message));
await fetch(guide.url + "/feed.json").then(response => response.json()).catch(error => console.log("with response.json():", error.message.slice(0, 20)));
await guide.close();`,
      B('الموقع حذف نوعاً من البن، وأجاب بـ200. بقي السعر القديم في تقريرك سنة، لأن «الصفحة ما زالت تعمل».', 'The website took down a coffee, and answered with a 200. The old price stayed in your report for a year, for “the page still works”.'), { node: 1 }),
    L(B('بايتات، ثم حروف', 'Bytes, and then letters'),
      B('صفحة عربية قديمة، والنتيجة: `�� �����`. لم تتلف الصفحة. قرأتها بالجدول الخطأ.\n\nما يأتي من الشبكة **بايتات**. و**charset** هو الجدول الذي يحوّلها إلى حروف. ‏UTF-8 اليوم في كل مكان تقريباً. لكن مواقع عربية قديمة، وملفات من برامج محاسبة، ما زالت بـ`windows-1256`.\n\n**و`response.text()` تقرأ UTF-8 دائماً،** مهما قال الموقع. والحرف الذي لا تفهمه تضع مكانه `�`، بلا خطأ. وهذا لا رجعة فيه: الأصل ضاع.\n\n**أين يقول الموقع جدوله؟** بهذا الترتيب:\n\n1. في الـheader: ‏`content-type: text/html; charset=windows-1256`.\n2. في أول الصفحة: ‏`<meta charset="windows-1256">`، خلال أول 1024 بايت.\n3. لم يقل؟ جرّب UTF-8 بصرامة: ‏`fatal: true` ترمي خطأ بدل `�`.\n\n**والأداة عندك:** ‏`new TextDecoder("windows-1256").decode(bytes)`. وتقبل `iso-8859-6` وغيرها. واسم لا تعرفه يرمي `RangeError`.\n\n**و`cheerio.loadBuffer(buffer)`** تفعل الخطوة الثانية وحدها. لكنها لا ترى الـheader.\n\n**والعلامة في بياناتك:** ابحث عن `�` في كل صف قبل أن تحفظه. وجدتها؟ فالصف كله مشكوك فيه.',
        'An old Arabic page, and what you get is `�� �����`. The page is not broken. You read it with the wrong table.\n\nWhat comes from the network is **bytes**. The **charset** is the table that turns them into letters. Today that is UTF-8 almost everywhere. But old Arabic websites, and files from bookkeeping programs, still come in `windows-1256`.\n\n**And `response.text()` always reads UTF-8,** whatever the website says. For a letter that it does not understand it puts a `�`, without an error. And there is no way back: the original is lost.\n\n**Where does a website name its table?** In this order:\n\n1. In the header: `content-type: text/html; charset=windows-1256`.\n2. At the top of the page: `<meta charset="windows-1256">`, in the first 1024 bytes.\n3. It does not say? Try UTF-8 strictly: `fatal: true` throws an error in place of a `�`.\n\n**And you have the tool:** `new TextDecoder("windows-1256").decode(bytes)`. It takes `iso-8859-6` and others too. A name that it does not know throws a `RangeError`.\n\n**And `cheerio.loadBuffer(buffer)`** does the second step by itself. But it does not see the header.\n\n**And the sign in your data:** search each row for a `�` before you keep it. You found one? Then doubt the whole row.'),
      `import { startGuide } from "./guide.mjs";

function toText(bytes, contentType = "") {
  const top = Buffer.from(bytes.slice(0, 1024)).toString("latin1");                         // only to look for a name
  const name = contentType.match(/charset=["']?([\\w-]+)/i)?.[1] ?? top.match(/<meta[^>]+charset=["']?([\\w-]+)/i)?.[1];
  if (name) return { name, text: new TextDecoder(name).decode(bytes) };
  return { name: "utf-8, nobody said so", text: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
}
const guide = await startGuide(), heading = html => html.match(/<h1>(.*?)<\\/h1>/)[1];

const easy = await fetch(guide.url + "/ar/yemen");
console.log("text():   ", heading(await easy.text()));

const careful = await fetch(guide.url + "/ar/yemen"), bytes = await careful.arrayBuffer();
const { name, text } = toText(bytes, careful.headers.get("content-type"));
console.log("toText(): ", heading(text), \`(\${name})\`);

const export1256 = Uint8Array.of(0xC8, 0xE4);              // two letters out of an old program, and no name anywhere
try { toText(export1256); } catch (error) { console.log("no name:  ", error.name, "- better than a wrong letter"); }
console.log("we know it:", toText(export1256, "text/csv; charset=windows-1256").text);
await guide.close();`,
      B('‏400 اسم زبون من ملف قديم صارت `����`، وحُفظت فوق الأصل. لم يبق شيء يُصلح.', '400 names of customers from an old file became `����`, and were saved over the original. There was nothing left to repair.'), { node: 1 }),
    L(B('‏cheerio: ابحث في الصفحة كما في المتصفح', 'cheerio: search a page as in the browser'),
      B('في الأسبوع 20 تعلمت الأنماط، وفي الأسبوع 12 `querySelector`. لقراءة HTML استعمل الثاني. النمط لا يعرف أين ينتهي العنصر، ولا أن `&amp;` هي `&`. و**cheerio** تفهم الصفحة كما يفهمها المتصفح، بلا متصفح:\n\n```bash\nnpm install cheerio\n```\n\n```js\nimport * as cheerio from "cheerio";\nconst $ = cheerio.load(html);\n```\n\n‏`$` هنا دالة: تعطيها محدد CSS، فتعيد **مجموعة** عناصر.\n\n| تكتب | تأخذ |\n|---|---|\n| ‏`$("h1").text()` | النص، و`&amp;` صارت `&` |\n| ‏`$("a").attr("href")` | خاصية **أول** عنصر فقط |\n| ‏`$(".list a").map((i, el) => $(el).attr("href")).get()` | قائمة عادية |\n| ‏`$("article").find("th").next().text()` | الجار التالي |\n| ‏`$("h1").length` | كم وجدت |\n\n**أربعة أفخاخ:**\n\n- **المجموعة الفارغة لا ترمي خطأ.** ‏`$(".prise").text()` تعطي `""`. فاسأل عن `length` قبل النص.\n- **`text()` على مجموعة تلصق الكل:** ‏`AB` لا `["A", "B"]`.\n- **بلا `.get()`** عندك مجموعة cheerio، لا قائمة.\n- **أول سعر في الصفحة ليس سعرها.** في الأسفل «You may also like … 12.00 SAR». فادخل `article` أولاً، ثم ابحث داخلها.\n\nوالمسافة بين `250` و`g` ليست مسافة عادية (`&nbsp;`). ‏`replace(/\\s+/g, " ").trim()` تصلحها.',
        'In week 20 you learned patterns, and in week 12 `querySelector`. For reading HTML, take the second. A pattern does not know where an element ends, and not that `&amp;` is an `&`. **cheerio** understands a page the way a browser does, without a browser:\n\n```bash\nnpm install cheerio\n```\n\n```js\nimport * as cheerio from "cheerio";\nconst $ = cheerio.load(html);\n```\n\nHere `$` is a function: you give it a CSS selector, and it returns a **set** of elements.\n\n| You write | You get |\n|---|---|\n| `$("h1").text()` | the text, with `&amp;` turned into `&` |\n| `$("a").attr("href")` | the attribute of the **first** element only |\n| `$(".list a").map((i, el) => $(el).attr("href")).get()` | an ordinary list |\n| `$("article").find("th").next().text()` | the neighbour that comes next |\n| `$("h1").length` | how many it found |\n\n**Four traps:**\n\n- **An empty set throws no error.** `$(".prise").text()` gives `""`. So ask for the `length` before the text.\n- **`text()` of a set glues all of it:** `AB`, and not `["A", "B"]`.\n- **Without `.get()`** you have a set of cheerio, and no list.\n- **The first price on a page is not its price.** Further down it says “You may also like … 12.00 SAR”. So go into the `article` first, and then search inside it.\n\nAnd the space between `250` and `g` is no ordinary one (`&nbsp;`). `replace(/\\s+/g, " ").trim()` repairs that.'),
      `import * as cheerio from "cheerio";
import { startGuide } from "./guide.mjs";

const guide = await startGuide(), open = async path => cheerio.load(await (await fetch(guide.url + path)).text());
const clean = text => text.replace(/\\s+/g, " ").trim();

const list = await open("/c/yemen");
const beans = list(".list li").map((i, li) => {
  const link = list(li).find("a").first();
  return { name: link.text(), url: new URL(link.attr("href"), guide.url).pathname };
}).get();
console.log(beans.length, "beans, the first:", beans[0]);

const $ = await open("/beans/haraz-ismaili"), article = $("article.bean");
if (article.length !== 1) throw new Error(\`\${article.length} articles on the page\`);
const facts = Object.fromEntries(article.find("th").map((i, th) => [[clean($(th).text()), clean($(th).next("td").text())]]).get());
console.log({ name: $("h1").text(), price: clean(article.find(".price").text()), ...facts });

console.log("a wrong name:", JSON.stringify($(".prise").text()), $(".prise").length);
console.log("all glued:   ", clean(article.find("td").text()));
await guide.close();
// 5 beans, the first: { name: 'Haraz & Ismaili', url: '/beans/haraz-ismaili' }
// {
//   name: 'Haraz & Ismaili',
//   price: '155.00 SAR',
//   Roaster: 'Sarawat',
//   Weight: '250 g',
//   Stock: 'In stock'
// }
// a wrong name: "" 0
// all glued:    Sarawat250 gIn stock`,
      B('كتبت `$(".price").text()` ولم تسأل كم وجدت. غيّروا الاسم إلى `.cost`، فصارت كل الأسعار نصاً فارغاً، و`Number("")` هي 0.', 'You wrote `$(".price").text()` and did not ask how many it found. They changed the name to `.cost`, all prices became an empty text, and `Number("")` is 0.'), { show: 1, lang: 'js' }),
    L(B('البيانات أولاً، ثم الرسم', 'The data first, and then the drawing'),
      B('في الصفحة نفسها سعران: واحد مرسوم للناس، وواحد في JSON-LD للبرامج. ابدأ بالثاني، واستعمل الأول حين يغيب.\n\n**وهو يأتي بأشكال.** المعيار مرن، والناس يكتبونه بطرق مختلفة:\n\n- عنصر واحد، أو **قائمة**، أو كل شيء داخل `@graph`.\n- ‏`offers` واحد، أو قائمة عروض، أو `AggregateOffer` فيه `lowPrice`.\n- ‏`price` نص `"155.00"` أو رقم `155`.\n- وأكثر من `<script>` في الصفحة: مسار التنقل، والشركة، والمنتج. خذ الذي نوعه `Product`.\n- ونص تالف أحياناً: فاصلة زائدة كتبها أحدهم بيده. واحد تالف لا يجوز أن يوقف الباقي.\n\n**ثم قارن.** السعران مختلفان؟ أحدهما منسي. المتجر غيّر الصفحة ولم يغيّر البيانات، أو العكس. لا تختر وحدك: اكتب الاثنين، وعلامة «انظر».\n\n**وللحقول التي ليست فيه** (الوزن مثلاً) اقرأ الصفحة. واقرأها **بالاسم** لا بالمكان: «القيمة التي بجانب Weight». هكذا عاش كودنا بعد التصميم الجديد، وفيه صار الجدول `<dl>`.\n\n**وما لا تجده يكون `null`،** لا `0` ولا `""`. ‏`null` تعني «لا أعرف»، والصفر سعر.',
        'There are two prices on the same page: one drawn for people, and one in the JSON-LD for programs. Begin with the second, and use the first when it is missing.\n\n**And it comes in several forms.** The standard is flexible, and people write it in different ways:\n\n- One item, or a **list**, or everything inside an `@graph`.\n- One `offers`, a list of offers, or an `AggregateOffer` with a `lowPrice`.\n- A `price` that is the text `"155.00"`, or the number `155`.\n- And several `<script>` on a page: the way to this page, the company, the product. Take the one with the type `Product`.\n- And at times a broken text: a comma too many that somebody typed by hand. One broken text must not stop the others.\n\n**Then compare.** The two prices differ? One of them was forgotten. The shop changed the page and not the data, or the other way round. Do not choose by yourself: write down both, with a mark “look”.\n\n**And for the fields that are not in it** (the weight, for one) read the page. And read it **by name**, and not by place: “the value next to Weight”. That is how our code lived through the new design, where the table became a `<dl>`.\n\n**And what you do not find is a `null`,** and neither a `0` nor a `""`. A `null` means “I do not know”, and zero is a price.'),
      `import * as cheerio from "cheerio";
import { startGuide } from "./guide.mjs";

const clean = text => text.replace(/\\s+/g, " ").trim(), listOf = value => value == null ? [] : Array.isArray(value) ? value : [value];

function fromData($) {
  for (const script of $('script[type="application/ld+json"]').get()) {
    let data; try { data = JSON.parse($(script).html()); } catch { continue; }                // one broken text does not stop the others
    const product = listOf(data).flatMap(one => one["@graph"] ?? one).find(one => listOf(one["@type"]).includes("Product"));
    if (!product) continue;
    const offer = listOf(product.offers)[0], price = offer?.price ?? offer?.lowPrice;
    return { id: product.sku ?? null, name: product.name, price: price == null ? null : Number(price), stock: offer ? offer.availability?.endsWith("InStock") ?? null : null };
  }
  return null;
}
function fromPage($) {
  const article = $("main article").first(), name = clean($("h1").first().text());
  const beside = wanted => clean(article.find("th, dt").filter((i, el) => clean($(el).text()) === wanted).first().next().text()) || null;
  const shown = article.clone(); shown.find("del, table, dl").remove();                       // without the old price, and without the table
  return { name, shown: clean(shown.text()), weight: beside("Weight"), stock: beside("Stock") };
}
const guide = await startGuide();
for (const settings of [{ look: 1 }, { look: 2 }, { data: false }]) {
  Object.assign(guide.set, settings);
  const $ = cheerio.load(await (await fetch(guide.url + "/beans/guji-natural")).text());
  console.log(settings, "\\n  data:", fromData($), "\\n  page:", fromPage($));
}
await guide.close();
// { look: 1 } 
//   data: { id: 'QG-103', name: 'Guji Natural', price: 79, stock: true } 
//   page: {
//   name: 'Guji Natural',
//   shown: '79.00 SAR',
//   weight: '250 g',
//   stock: 'In stock'
// }
// { look: 2 } 
//   data: { id: 'QG-103', name: 'Guji Natural', price: 79, stock: true } 
//   page: {
//   name: 'Guji Natural',
//   shown: '79.00 SAR',
//   weight: '250 g',
//   stock: 'In stock'
// }
// { data: false } 
//   data: null 
//   page: {
//   name: 'Guji Natural',
//   shown: '79.00 SAR',
//   weight: '250 g',
//   stock: 'In stock'
// }`,
      B('أخذت أول رقم في `.price`: كان 96، وهو السعر المشطوب. قال التقرير إن المتجر غالٍ، وكان عنده تخفيض.', 'You took the first number in `.price`: it was 96, the price that was crossed out. The report said that the shop was too expensive, and it had a discount.'), { show: 1, lang: 'js' }),
    L(B('ما ليس في الصفحة', 'What the page does not have'),
      B('تفتح `/live` في المتصفح: «Haraz lot 7: 410 SAR». وcheerio تقول: لا شيء. والاثنان صادقان.\n\nالمتصفح يأخذ HTML، ثم **يشغّل** جافاسكريبت، وهي تطلب البيانات وترسمها. و`fetch` يأخذ HTML فقط. وcheerio لا تشغّل شيئاً، لا كوداً ولا CSS.\n\n**كيف تعرف في نصف دقيقة؟** افتح «عرض مصدر الصفحة» (`Ctrl+U`) وابحث عن الرقم. موجود؟ يكفيك `fetch`. غير موجود؟ جاء لاحقاً. ولا تعتمد على نافذة Elements: هي تعرض الصفحة **بعد** الرسم.\n\n**وعلامات الصفحة الفارغة في الكود:** ‏`<div id="app"></div>`، أو `<noscript>`، أو صفحة كبيرة ونصها الظاهر سطر واحد.\n\n**ثم اختر بالترتيب:**\n\n1. **‏JSON داخل الصفحة.** كثير من المواقع تضع البيانات كلها في `<script>` لترسم منها. ابحث في المصدر عن اسم المنتج.\n2. **العنوان الذي تطلبه الصفحة.** ‏DevTools، ثم Network، ثم Fetch/XHR. هنا `/api/live.json`. وافحص شكله، فلا وعد معه.\n3. **‏Playwright.** متصفح حقيقي، أبطأ عشرات المرات وأثقل على الطرفين. آخر حل، ولصفحات قليلة.\n\n**والقاعدة:** لا تكتب `null` أو «لا مزاد اليوم» لأن cheerio لم تجد شيئاً. «لم أجد» غير «لا يوجد».',
        'You open `/live` in the browser: “Haraz lot 7: 410 SAR”. And cheerio says: nothing. And both tell the truth.\n\nThe browser takes the HTML and then **runs** the JavaScript, which asks for the data and draws it. `fetch` takes only the HTML. And cheerio runs nothing, neither code nor CSS.\n\n**How do you find out in half a minute?** Open “View page source” (`Ctrl+U`) and search for the number. It is there? Then `fetch` is enough. It is not? Then it came later. And do not rely on the Elements window: that shows the page **after** the drawing.\n\n**And these are signs of an empty page in code:** a `<div id="app"></div>`, a `<noscript>`, or a large page with one line of text to see.\n\n**Then choose, in this order:**\n\n1. **JSON inside the page.** Many websites put all of the data into a `<script>`, to draw from it. Search the source for the name of the product.\n2. **The address that the page asks.** DevTools, then Network, then Fetch/XHR. Here it is `/api/live.json`. And check its form, for it comes without a promise.\n3. **Playwright.** A real browser, many times slower, and heavier for both sides. It is the last way, and for few pages.\n\n**And the rule:** do not write `null` or “no auction today” because cheerio found nothing. “I did not find it” is not “it is not there”.'),
      `import * as cheerio from "cheerio";
import { startGuide } from "./guide.mjs";

function look(html) {
  const $ = cheerio.load(html), main = $("main").clone();
  main.find("script, style, noscript").remove();
  const text = main.text().replace(/\\s+/g, " ").trim();
  const empty = main.find("div").filter((i, el) => $(el).attr("id") && !$(el).text().trim() && !$(el).children().length);
  return { text: text.length, drawnLater: empty.length > 0 && $("script:not([type])").length > 0, asks: [...html.matchAll(/fetch\\("([^"]+)"/g)].map(match => match[1]) };
}
const guide = await startGuide(), get = async path => (await fetch(guide.url + path)).text();
for (const path of ["/beans/yafa", "/live"]) console.log(path, look(await get(path)));

const [address] = look(await get("/live")).asks, lots = JSON.parse(await get(address));
if (!Array.isArray(lots) || !lots.every(lot => typeof lot.name === "string" && typeof lot.bid === "number")) throw new Error("the auction has another form now");
console.log(lots.map(lot => \`\${lot.name}: \${lot.bid}\`).join(", "));
await guide.close();
// /beans/yafa { text: 150, drawnLater: false, asks: [] }
// /live { text: 15, drawnLater: true, asks: [ '/api/live.json' ] }
// Haraz lot 7: 410, Gesha lot 2: 655`,
      B('كتب البرنامج «لا مزاد اليوم» ثلاثة أشهر. المزاد كان كل يوم، والصفحة ترسمه بعد نصف ثانية من وصولها.', 'For three months the program wrote “no auction today”. There was one every day, and the page drew it half a second after it arrived.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('شغّل المثال الأول، ثم غيّر `has` إلى `/<h1>/`.', 'Run the first example, and then change `has` to `/<h1>/`.', 'أي صفحة صارت «fine» وهي ليست صفحة بن؟', 'Which page is “fine” now, and is no page of a coffee?'),
    P('افتح `/ar/yemen` في المتصفح، ثم اطلبها بـ`curl` في الطرفية.', 'Open `/ar/yemen` in the browser, and then ask for it with `curl` in the terminal.', 'لماذا عرف المتصفح الحروف، ولم تعرفها الطرفية؟', 'Why did the browser know the letters, and the terminal did not?'),
    P('اكتب محدداً واحداً يجد الأسعار القديمة المشطوبة فقط.', 'Write one selector that finds only the old prices that are crossed out.', 'كم نوعاً من السبعة عشر عليه تخفيض؟', 'How many of the seventeen have a discount?'),
    P('في `fromPage` احذف السطر الذي يزيل `del`.', 'In `fromPage` remove the part that takes out the `del`.', 'ماذا صار `shown`؟ وأي سعر يأخذه من يقرأ أول رقم؟', 'What is `shown` now? And which price does somebody take who reads the first number?'),
    P('افتح مصدر صفحة منتج في متجر تعرفه (`Ctrl+U`)، وابحث عن السعر.', 'Open the source of a product page in a shop that you know (`Ctrl+U`), and search for the price.', 'كم مرة ظهر؟ وفي أي منها كان رقماً بلا عملة؟', 'How many times is it there? And where was it a number without a currency?'),
    P('شغّل `guide.mjs` بـ`look: 2`، وابحث عن السعر بـ`.price`.', 'Run `guide.mjs` with `look: 2`, and search for the price with `.price`.', 'هل رأيت خطأ، أم نصاً فارغاً؟ وأين تضع الفحص؟', 'Did you see an error, or an empty text? And where do you put the check?')
  ],
  drills: [
    D(B('اكتب `charsetOf(contentType, top)`: اسم الجدول بحروف صغيرة. أولاً من `contentType` (مثل `text/html; charset="Windows-1256"`)، ثم من أول الصفحة `top`: ‏`<meta charset=…>` أو `<meta http-equiv=… content="…; charset=…">`. لا شيء؟ ‏`"utf-8"`. واسم لا يعرفه `TextDecoder`؟ ‏`"utf-8"` أيضاً. و`contentType` قد تكون `null`.', 'Write `charsetOf(contentType, top)`: the name of the table in small letters. First from `contentType` (such as `text/html; charset="Windows-1256"`), and then from the top of the page `top`: `<meta charset=…>` or `<meta http-equiv=… content="…; charset=…">`. Nothing? `"utf-8"`. A name that `TextDecoder` does not know? Also `"utf-8"`. And `contentType` may be `null`.'),
      `function charsetOf(contentType, top) {
  return contentType.split("charset=")[1];
}`,
      { test: `expect(charsetOf('text/html; charset="Windows-1256"', '<meta charset="utf-8">'), "windows-1256", "the header comes first");
expect(charsetOf("text/html", '<html><head><META charset=windows-1256>'), "windows-1256");
expect(charsetOf(null, '<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-6">'), "iso-8859-6", "the old form");
expect(charsetOf("text/html;charset=utf8", ""), "utf8");
expect(charsetOf("text/html; charset=arabic-please", '<p>charset=windows-1256</p>'), "utf-8", "a name that nobody knows");
expect(charsetOf("text/html", "<p>write charset=windows-1256 into the meta</p>"), "utf-8", "a text is no meta tag");` },
      [B('نمط واحد للاثنين: ‏`/charset=["\']?([\\w-]+)/i`. وللصفحة ضع `<meta[^>]*` قبله.', 'One pattern for both: `/charset=["\']?([\\w-]+)/i`. For the page, put `<meta[^>]*` in front.'), B('‏`new TextDecoder(name)` داخل `try` تقول هل الاسم معروف.', '`new TextDecoder(name)` inside a `try` says whether the name is known.')],
      `function charsetOf(contentType, top) {
  const name = (contentType ?? "").match(/charset=["']?([\\w-]+)/i)?.[1] ?? top.match(/<meta[^>]*charset=["']?([\\w-]+)/i)?.[1] ?? "utf-8";
  try {
    new TextDecoder(name);
    return name.toLowerCase();
  } catch {
    return "utf-8";
  }
}`),
    D(B('اكتب `readJson(response)`: تعيد البيانات، أو ترمي خطأ يقول ما حدث. رقم غير 2xx: ‏`429: Slow down, please.` (الرقم، ثم أول 40 حرفاً من النص). و200 وليس JSON: ‏`no JSON: <!doctype html>…` (أول 40 حرفاً). ونص فارغ: ‏`no JSON: (empty)`. الأسطر والمسافات الكثيرة في النص تصير مسافة واحدة.', 'Write `readJson(response)`: it returns the data, or throws an error that says what happened. A number that is no 2xx: `429: Slow down, please.` (the number, and then the first 40 letters of the text). A 200 that is not JSON: `no JSON: <!doctype html>…` (the first 40 letters). An empty text: `no JSON: (empty)`. New lines and many spaces in the text become one space.'),
      `async function readJson(response) {
  if (!response.ok) throw new Error(response.status);
  return response.json();
}`,
      { test: `const said = async (...all) => { try { return await readJson(new Response(...all)); } catch (error) { return error.message; } };
expect(await said('{"items":[1]}', { headers: { "content-type": "text/plain" } }), { items: [1] }, "the form counts, and not the name");
expect(await said("Slow down,\\n   please.", { status: 429 }), "429: Slow down, please.");
expect(await said("<!doctype html>\\n<html><body><h1>Sign in</h1></body></html>"), "no JSON: <!doctype html> <html><body><h1>Sign in<");
expect(await said(""), "no JSON: (empty)");
expect(await said("", { status: 502 }), "502: (empty)");
expect(await said('{"error":"busy"}', { status: 503 }), '503: {"error":"busy"}', "JSON, but a failure");
expect(await said("null"), null, "null is JSON too");` },
      [B('اقرأ النص مرة واحدة في أول الدالة: الجسم لا يُقرأ مرتين.', 'Read the text once at the start of the function: a body cannot be read twice.'), B('‏`const short = text.replace(/\\s+/g, " ").trim().slice(0, 40) || "(empty)"`.', '`const short = text.replace(/\\s+/g, " ").trim().slice(0, 40) || "(empty)"`.')],
      `async function readJson(response) {
  const text = await response.text();
  const short = text.replace(/\\s+/g, " ").trim().slice(0, 40) || "(empty)";
  if (!response.ok) throw new Error(\`\${response.status}: \${short}\`);
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(\`no JSON: \${short}\`);
  }
}`),
    D(B('نصوص JSON-LD من صفحة واحدة في قائمة. اكتب `product(texts)`: أعد `{ name, price, currency }` لأول `Product`، أو `null`. قد يكون النص تالفاً فاتركه، أو قائمة، أو `@graph`. و`@type` قد تكون قائمة. و`offers` واحد أو قائمة (خذ الأرخص)، أو فيه `lowPrice`. السعر رقم، أو `null` إن غاب أو لم يكن رقماً.', 'The JSON-LD texts of one page are in a list. Write `product(texts)`: return `{ name, price, currency }` for the first `Product`, or `null`. A text may be broken, so skip it; it may be a list, or an `@graph`. An `@type` may be a list. The `offers` is one or a list (take the cheapest), or has a `lowPrice`. The price is a number, or `null` if it is missing or is no number.'),
      `function product(texts) {
  const data = JSON.parse(texts[0]);
  return { name: data.name, price: Number(data.offers.price), currency: data.offers.priceCurrency };
}`,
      { test: `const ld = (...all) => all.map(one => typeof one === "string" ? one : JSON.stringify(one));
const offer = (price, more = {}) => ({ "@type": "Offer", price, priceCurrency: "SAR", ...more });
expect(product(ld({ "@type": "Product", name: "Yafa", offers: offer("139.00") })), { name: "Yafa", price: 139, currency: "SAR" });
expect(product(ld("{ broken, }", { "@type": "BreadcrumbList" }, [{ "@type": "Organization", name: "Q" }, { "@type": ["Product", "Thing"], name: "Limu", offers: [offer(62), offer(59)] }])), { name: "Limu", price: 59, currency: "SAR" }, "a broken text, a list, two types, two offers");
expect(product(ld({ "@graph": [{ "@type": "WebPage" }, { "@type": "Product", name: "Gesha", offers: { "@type": "AggregateOffer", lowPrice: "1140.00", priceCurrency: "SAR" } }] })), { name: "Gesha", price: 1140, currency: "SAR" }, "a graph");
expect(product(ld({ "@type": "Product", name: "Hufash" })), { name: "Hufash", price: null, currency: null }, "no offer is no zero");
expect(product(ld({ "@type": "Product", name: "X", offers: offer("call us") })).price, null);
expect([product([]), product(ld({ "@type": "WebPage" }))], [null, null]);` },
      [B('أداة صغيرة تحل النصف: ‏`const listOf = value => value == null ? [] : Array.isArray(value) ? value : [value]`.', 'One small tool is half of it: `const listOf = value => value == null ? [] : Array.isArray(value) ? value : [value]`.'), B('‏`flatMap` مرتين: من النصوص إلى العناصر، ومن كل عنصر إلى `one["@graph"] ?? one`. وللأرخص: رشّح الأرقام ثم رتّب.', '`flatMap` twice: from the texts to the items, and from each item to `one["@graph"] ?? one`. For the cheapest: filter the numbers, and then sort.')],
      `function product(texts) {
  const listOf = value => value == null ? [] : Array.isArray(value) ? value : [value];
  const parse = text => { try { return listOf(JSON.parse(text)); } catch { return []; } };
  const found = texts.flatMap(parse).flatMap(one => one["@graph"] ?? one).find(one => listOf(one["@type"]).includes("Product"));
  if (!found) return null;
  const best = listOf(found.offers)
    .map(offer => ({ price: parseFloat(offer.price ?? offer.lowPrice), currency: offer.priceCurrency ?? null }))
    .filter(offer => Number.isFinite(offer.price))
    .sort((a, b) => a.price - b.price)[0];
  return { name: found.name, price: best?.price ?? null, currency: best?.currency ?? null };
}`),
    G('js', B('المحددات هنا هي نفسها في cheerio. اكتب `beans()`: من القائمة `.list` فقط، وبلا الإعلان (`.ad`)، أعد `{ name, path, price }`. الاسم نص الرابط بلا ما في `<i>`، وبمسافات مرتبة. والمسار بلا ما بعد `?`. والسعر رقم **بعد** التخفيض، أو `null` إن لم يُكتب.', 'The selectors here are the same as in cheerio. Write `beans()`: only from the list `.list`, and without the advertising (`.ad`), return `{ name, path, price }`. The name is the text of the link without what is in the `<i>`, and with tidy spaces. The path is without what follows the `?`. The price is the number **after** the discount, or `null` if none is written.'),
      `function beans() {
  return [...document.querySelectorAll("li")].map(li => ({
    name: li.querySelector("a").textContent,
    path: li.querySelector("a").getAttribute("href"),
    price: parseFloat(li.querySelector(".price").textContent),
  }));
}`,
      `const before = document.querySelector('main').innerHTML;
expect(beans(), [{ name: 'Haraz & Ismaili', path: '/beans/haraz-ismaili', price: 155 }, { name: 'Yafa', path: '/beans/yafa', price: 139 }, { name: 'Hufash', path: '/beans/hufash', price: null }]);
assert(document.querySelector('main').innerHTML === before, 'the page itself has to stay as it was');`,
      [B('‏`.list li:not(.ad)` تختار ثلاثة صفوف.', '`.list li:not(.ad)` chooses three rows.'), B('انسخ العنصر بـ`cloneNode(true)`، واحذف من النسخة `del, i`، ثم خذ النص. والسعر الغائب: ‏`li.querySelector(".price")` تعيد `null`.', 'Copy the element with `cloneNode(true)`, remove `del, i` from the copy, and then take the text. For a missing price, `li.querySelector(".price")` returns `null`.')],
      `function beans() {
  const textOf = element => {
    const copy = element.cloneNode(true);
    copy.querySelectorAll("del, i").forEach(part => part.remove());
    return copy.textContent.replace(/\\s+/g, " ").trim();
  };
  return [...document.querySelectorAll(".list li:not(.ad)")].map(li => {
    const link = li.querySelector("a"), price = li.querySelector(".price");
    return { name: textOf(link), path: link.getAttribute("href").split("?")[0], price: price ? parseFloat(textOf(price)) : null };
  });
}`, { html: `<main>
<ul class="list">
<li><a href="/beans/haraz-ismaili?utm_source=list">Haraz &amp; Ismaili</a> <b class="price"><del>170.00</del> 155.00 SAR</b></li>
<li><a href="/beans/yafa">Yafa&nbsp; <i>new</i></a> <b class="price">139.00 SAR</b></li>
<li class="ad"><a href="https://partner.test/">A better grinder</a> <b class="price">420.00 SAR</b></li>
<li><a href="/beans/hufash">Hufash</a></li>
</ul>
<p>You may also like <a href="/beans/limu">Limu</a> <b class="price">59.00 SAR</b></p>
</main>`, h: 190 }),
    M(B('أنت في مجلد مشروع فيه `package.json`. اكتب الأمر الذي يضيف cheerio إليه.', 'You are in the folder of a project with a `package.json`. Write the command that adds cheerio to it.'), ['npm install cheerio', 'npm i cheerio', 'npm add cheerio', 'npm install cheerio --save'],
      [B('الأمر نفسه لأي حزمة.', 'It is the same command for every package.'), B('‏`npm install` ثم الاسم.', '`npm install`, and then the name.')])
  ],
  code: [
    C(B('‏`page.mjs`: طلب صفحة بكل الأسئلة، وبالحروف الصحيحة، وجاهزة لـcheerio', '`page.mjs`: ask for a page with all the questions and the right letters, ready for cheerio'), `import * as cheerio from "cheerio";

const AGENT = "MokhaPrices/1.0 (+https://mokha.test/bot)", MAX = 2_000_000;

export async function getPage(url, { has, timeout = 15_000 } = {}) {
  const fail = (why, more = {}) => Object.assign(new Error(\`\${url}: \${why}\`), more);
  const response = await fetch(url, { headers: { "user-agent": AGENT, accept: "text/html" }, signal: AbortSignal.timeout(timeout) });
  const type = response.headers.get("content-type") ?? "";
  if (!response.ok || !/^(text\\/html|application\\/xhtml\\+xml)/.test(type)) {
    await response.body?.cancel();
    throw fail(response.ok ? \`no page, but \${type || "something without a type"}\` : \`status \${response.status}\`, { status: response.status });
  }
  if (new URL(response.url).host !== new URL(url).host) throw fail(\`it sent us to \${response.url}\`);

  const parts = []; let size = 0;
  for await (const part of response.body) {
    if ((size += part.length) > MAX) throw fail("too large");
    parts.push(part);
  }
  const bytes = Buffer.concat(parts), named = type.match(/charset=["']?([\\w-]+)/i)?.[1];
  const $ = named ? cheerio.load(new TextDecoder(named).decode(bytes)) : cheerio.loadBuffer(bytes);
  if (has && !$(has).length) throw fail(\`a 200, but without "\${has}": \${$("h1").first().text().trim() || $("title").text().trim()}\`);
  return { $, url: response.url };
}
// const { $ } = await getPage("http://127.0.0.1:4800/beans/yafa", { has: "main article" });`, { show: 1, lang: 'js' })
  ],
  words: [
    W('cheerio', 'مكتبة تبحث في HTML بمحددات CSS، بلا متصفح', 'a library that searches HTML with CSS selectors, without a browser', 'cheerio found five links in the list.'),
    W('charset', 'الجدول الذي يحوّل البايتات إلى حروف', 'the table that turns bytes into letters', 'The charset of the old page is windows-1256.'),
    W('mojibake', 'حروف غريبة تظهر حين تُقرأ البايتات بالجدول الخطأ', 'strange letters that appear when bytes are read with the wrong table', 'The report was full of mojibake, so we looked at the charset.'),
    W('soft 404', 'صفحة «غير موجود» رقمها 200', 'a page that says “not found” with the number 200', 'The old coffee is a soft 404 now.'),
    W('loadBuffer', 'تعطي cheerio بايتات، فتجد الجدول في أول الصفحة', 'gives cheerio bytes, and it finds the table at the top of the page', 'With loadBuffer the Arabic heading was right.'),
    W('view source', 'الصفحة كما وصلت، قبل أن يعمل فيها كود', 'the page as it arrived, before any code ran in it', 'The price is not in view source, so it came later.')
  ],
  read: [
    R('Cheerio: Loading documents', 'https://cheerio.js.org/docs/basics/loading/', 'انظر إلى الجدول الأول: متى `load` ومتى `loadBuffer`', 'Look at the first table: when `load`, and when `loadBuffer`'),
    R('MDN: TextDecoder', 'https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder', 'انظر إلى الخيار `fatal`', 'Look at the option `fatal`')
  ],
  challenge: B('اكتب `read.mjs` لموقع الأسبوع: تأخذ عنوان صفحة بن وتعيد `{ id, name, roaster, weight, price, stock, shown, source, at }`. البيانات من JSON-LD أولاً، والباقي من الصفحة بالاسم. جرّبه على الأنواع السبعة عشر بأربع طرق: ‏`look: 1` و`2`، و`data: true` و`false`. يجب أن تكون النتائج الأربع متساوية، ما عدا `id` حين تغيب البيانات. و`Hufash` بلا سعر: ‏`null`.',
        'Write `read.mjs` for the website of the week: it takes the address of the page of a coffee and returns `{ id, name, roaster, weight, price, stock, shown, source, at }`. The data comes from the JSON-LD first, and the rest from the page by name. Try it on all seventeen in four ways: `look: 1` and `2`, and `data: true` and `false`. The four results have to be the same, apart from the `id` when the data is missing. And `Hufash` has no price: `null`.'),
  quiz: [
    Q(B('طلبت JSON، فجاء الخطأ `Unexpected token \'<\'`. ما الذي وصل غالباً؟', 'You asked for JSON, and got the error `Unexpected token \'<\'`. What has most likely arrived?'), [
      B('صفحة HTML', 'an HTML page'),
      B('قائمة فارغة', 'an empty list'),
      B('ملف مضغوط', 'a compressed file'),
      B('رقم بلا علامات', 'a number without quotes')
    ], B('الصفحات تبدأ بـ`<`. فاقرأ النص أولاً، وضع أوله في الخطأ لتعرف أي صفحة.', 'Pages begin with a `<`. So read the text first, and put its beginning into the error, to know which page it was.')),
    Q(B('صفحة بن حُذف من الموقع تجيب بـ200 و«Nothing here». كيف تعرف؟', 'The page of a coffee that was taken down answers with a 200 and “Nothing here”. How do you notice?'), [
      B('أبحث عن شيء لا يوجد إلا في صفحة بن', 'I look for something that only the page of a coffee has'),
      B('أنظر إلى `response.ok` مرة ثانية', 'I look at `response.ok` a second time'),
      B('أقارن `response.url` بالعنوان الذي طلبته أنا', 'I compare `response.url` with the address that I asked for'),
      B('أنتظر حتى يعيد الموقع 404 في يوم آخر', 'I wait until the website answers with a 404 on some day')
    ], B('الرقم والعنوان سليمان. ومحتوى الصفحة وحده يقول إنها ليست هي.', 'The number and the address are fine. Only the content says that this is not the page.')),
    Q(B('الموقع قال `charset=windows-1256`، وأنت كتبت `await response.text()`. ماذا تأخذ؟', 'The website said `charset=windows-1256`, and you wrote `await response.text()`. What do you get?'), [
      B('علامات `�` مكان العربية', 'a `�` in place of the Arabic'),
      B('النص الصحيح، فهي تقرأ الـheader', 'the right text, for it reads the header'),
      B('خطأ `RangeError` واضحاً', 'a clear `RangeError`'),
      B('نصاً فارغاً بلا خطأ', 'an empty text, without an error')
    ], B('‏`text()` تقرأ UTF-8 دائماً. خذ `arrayBuffer()` وحوّلها بـ`TextDecoder`.', '`text()` always reads UTF-8. Take the `arrayBuffer()`, and turn it with a `TextDecoder`.')),
    Q(B('‏`$(".price").text()` أعادت `""`. ما الذي تفعله أولاً؟', '`$(".price").text()` returned `""`. What do you do first?'), [
      B('أسأل كم عنصراً وجدت', 'I ask how many it found'),
      B('أحوّلها إلى 0', 'I turn it into a 0'),
      B('أضيف مهلة قبلها', 'I put a wait in front of it'),
      B('أستعمل `.html()` بدلها', 'I use `.html()` in its place')
    ], B('صفر عناصر تعني أن الصفحة تغيّرت. وعنصر فارغ يعني شيئاً آخر.', 'No elements means that the page has changed. An empty element means something else.')),
    Q(B('السعر في الصفحة 79، وفي JSON-LD ‏96. ماذا يفعل البرنامج؟', 'The price on the page is 79, and in the JSON-LD it is 96. What does the program do?'), [
      B('يكتب الاثنين، ويطلب نظر إنسان', 'it writes down both, and asks a person to look'),
      B('يأخذ الأقل دائماً، فهو الأفضل لنا', 'it always takes the lower one, as that is better for us'),
      B('يأخذ JSON-LD دائماً، فهو للبرامج', 'it always takes the JSON-LD, which is for programs'),
      B('يحسب المتوسط بينهما ويكمل', 'it takes the middle between the two, and goes on')
    ], B('أحدهما منسي، ولا يعرف الكود أيهما. والاختيار الصامت يخفي خطأ حقيقياً.', 'One of them was forgotten, and code does not know which. A quiet choice hides a real mistake.')),
    Q(B('الرقم يظهر في المتصفح، ولا يوجد في «عرض المصدر». من أين جاء؟', 'The number shows in the browser, and is not in “View page source”. Where did it come from?'), [
      B('طلبته جافاسكريبت بعد وصول الصفحة', 'JavaScript asked for it after the page arrived'),
      B('هو في ملف CSS منفصل عن الصفحة', 'it is in a CSS file apart from the page'),
      B('أخفاه الموقع عن البرامج كلها', 'the website hides it from all programs'),
      B('حفظه المتصفح من زيارة سابقة', 'the browser kept it from an earlier visit')
    ], B('ابحث في Network عن العنوان الذي طلبته الصفحة، وافحص شكل جوابه.', 'Look in Network for the address that the page asked, and check the form of its answer.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst text = "250\\u00a0g";\nconsole.log(text === "250 g", text.replace(/\\s+/g, " ") === "250 g");\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst text = "250\\u00a0g";\nconsole.log(text === "250 g", text.replace(/\\s+/g, " ") === "250 g");\n\n```'), ['false true'], B('المسافة في الصفحة `&nbsp;`، وهي حرف آخر. و`\\s` تعرف الاثنين.', 'The space on the page is an `&nbsp;`, which is another character. And `\\s` knows both.'), {}),
    T(B('في cheerio كتبت `$("a").map((i, el) => $(el).attr("href"))`. اكتب الفعل الذي يجعل النتيجة قائمة عادية.', 'In cheerio you wrote `$("a").map((i, el) => $(el).attr("href"))`. Write the call that turns the result into an ordinary list.'), ['.get()', 'get()', 'get', '.toArray()', 'toArray()', 'toArray'], B('بلا هذا عندك مجموعة cheerio، وليس لها `filter` و`includes` كما تعرفهما.', 'Without it you have a set of cheerio, whose `filter` and `includes` are not the ones that you know.'), {}),
    O(B('رتّب ما تفعله بجواب وصل، قبل أن تأخذ منه السعر.', 'Put in order what you do with an answer, before you take the price out of it.'), [
      B('الرقم والنوع والعنوان الأخير', 'the number, the type and the last address'),
      B('البايتات بحد للحجم', 'the bytes, with a limit for the size'),
      B('الحروف بالجدول الصحيح', 'the letters, with the right table'),
      B('تحميلها في cheerio', 'load them into cheerio'),
      B('هل هي صفحة بن؟', 'is it the page of a coffee?')
    ], B('كل خطوة تعتمد على ما قبلها. والأرخص أولاً: الـheaders قبل الجسم.', 'Each step relies on the one before. And the cheapest comes first: the headers before the body.'))
  ]
};
