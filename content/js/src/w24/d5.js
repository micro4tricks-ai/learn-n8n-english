// JavaScript week 24, day 5 — data that you can trust: from a text to a number with its currency, a contract for each row, an alarm for the whole page, saved pages as tests, a history that only grows, and when two items are the same one.
// Measured 2027-01-02 in Node 24 against guide.mjs. The examples read with small patterns, so that they run without packages.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بيانات تثق بها', 'Data that you can trust'),
  goal: B('تحوّل أي كتابة للسعر إلى رقم وعملة أو إلى «لا أعرف»، وتفحص كل صف بعقد، وتكشف الليلة المكسورة قبل حفظها، وتختبر قارئك على صفحات محفوظة، وتحفظ تاريخاً للأسعار لا يُمحى.',
        'You turn any way to write a price into a number with a currency, or into “I do not know”, check each row against a contract, find a broken night before it is saved, test your reader on saved pages, and keep a history of prices that is never wiped.'),
  learn: [
    L(B('من نص إلى رقم', 'From a text to a number'),
      B('أربع صفحات في موقع واحد، وأربع كتابات للسعر:\n\n```text\n68.00 SAR\nSAR 64.50          (with a space that does not break)\n٢٤٠٫٠٠ ر.س\n1,140.00 SAR\n```\n\n‏`Number(...)` تعطي `NaN` للأربع. و`parseFloat("1,140.00")` تعطي **1**. وهذه أخطر: رقم يبدو سليماً.\n\n**فاكتب دالة واحدة للسعر، وفيها كل ما رأيت:**\n\n1. **المسافات:** ‏`\\s` تشمل المسافة التي لا تنكسر.\n2. **الأرقام:** عربية `٠-٩`، وفارسية `۰-۹`.\n3. **الفواصل:** ‏`٫` عشرية و`٬` للآلاف. و`1.140,00` في بلاد أوروبية هي `1,140.00` عندنا.\n4. **العملة:** ‏`SAR`، و`SR`، و`ر.س`، و`﷼`، ورمز الريال الجديد (`\\u20C1`). **ولا تفترضها.** سعر بلا عملة ليس سعراً.\n5. **أكثر من رقم؟** «من 12 إلى 68». أعد `null`. لا تختر.\n\n**و`1.140` وحدها؟** ألف ومئة وأربعون، أم واحد وعشر؟ لا أحد يعرف من النص. ثلاث خانات بعد علامة واحدة نقرؤها آلافاً هنا، والعقد في الدرس القادم يمسك الخطأ.\n\n**ثم قارن الشيء بالشيء نفسه.** ‏240 لكيلو، و68 لربع كيلو. الأرخص هو الأول: 240 للكيلو مقابل 272. احسب **سعر الكيلو** لكل صف.',
        'Four pages of one website, and four ways to write the price:\n\n```text\n68.00 SAR\nSAR 64.50          (with a space that does not break)\n240.00 SAR         (in Arabic digits, with the Arabic name of the riyal)\n1,140.00 SAR\n```\n\n`Number(...)` gives a `NaN` for all four. And `parseFloat("1,140.00")` gives **1**. That is more dangerous: a number that looks fine.\n\n**So write one function for the price, with all that you have seen in it:**\n\n1. **The spaces:** `\\s` includes the space that does not break.\n2. **The digits:** Arabic ones `٠-٩`, and Persian ones `۰-۹`.\n3. **The marks:** `٫` is for decimals, and `٬` for thousands. And `1.140,00` in parts of Europe is our `1,140.00`.\n4. **The currency:** `SAR`, `SR`, `ر.س`, `﷼`, and the new sign for the riyal (`\\u20C1`). **And do not assume it.** A price without a currency is no price.\n5. **More than one number?** “From 12 to 68”. Return a `null`. Do not choose.\n\n**And a lonely `1.140`?** Is it one thousand one hundred and forty, or a little more than one? Nobody can tell from the text. Here we read three digits after a single mark as thousands, and the contract in the next lesson catches the mistake.\n\n**And then compare like with like.** 240 for a kilo, and 68 for a quarter of a kilo. The first one is cheaper: 240 a kilo against 272. Work out **the price for a kilo** in each row.'),
      `const CURRENCIES = [["SAR", /SAR|\\bSR\\b|ر\\.?\\s?س|﷼|\\u20C1/i], ["AED", /AED|د\\.?\\s?إ/i], ["USD", /USD|\\$/i], ["EUR", /EUR|€/i]];
function money(text) {
  const plain = text.replace(/[٠-٩۰-۹]/g, digit => digit.charCodeAt(0) % 16).replaceAll("٫", ".").replaceAll("٬", ",").replace(/\\s+/g, " ");
  const currencies = CURRENCIES.filter(([, sign]) => sign.test(plain)), numbers = plain.match(/\\d[\\d.,]*\\d|\\d/g) ?? [];
  if (currencies.length !== 1 || numbers.length !== 1) return null;               // none, or more than one: we do not choose
  const [number] = numbers, last = Math.max(number.lastIndexOf("."), number.lastIndexOf(",")), after = number.length - last - 1;
  const both = number.includes(".") && number.includes(",");
  const decimal = last > 0 && (both || after !== 3);
  const amount = decimal ? Number(number.slice(0, last).replace(/[.,]/g, "") + "." + number.slice(last + 1)) : Number(number.replace(/[.,]/g, ""));
  return { amount, currency: currencies[0][0] };
}
const grams = text => { const [, n, unit] = text.match(/([\\d.]+)\\s*(kg|g)\\b/i) ?? []; return unit ? n * (unit.toLowerCase() === "kg" ? 1000 : 1) : null; };

for (const text of ["68.00 SAR", "SAR\\u00a064.50", "٢٤٠٫٠٠ ر.س", "1,140.00 SAR", "1.140,00 €", "Call for the price", "68.00", "from 12 to 68 SAR"]) {
  console.log(text.padEnd(20), JSON.stringify(money(text)), "  parseFloat:", parseFloat(text));
}
for (const [price, weight] of [["68.00 SAR", "250\\u00a0g"], ["٢٤٠٫٠٠ ر.س", "1\\u00a0kg"]]) console.log(money(price).amount, "for", grams(weight), "g is", (money(price).amount / grams(weight)) * 1000, "a kilo");`,
      B('‏`parseFloat` قرأت `1,140.00` على أنها 1. وجد التقرير أرخص بن في المملكة، وأرسلت هدى طلباً.', '`parseFloat` read `1,140.00` as 1. The report had found the cheapest coffee in the country, and Huda sent an order.'), { run: 'js' }),
    L(B('عقد لكل صف', 'A contract for each row'),
      B('قارئك سليم اليوم. وغداً يضيف أحدهم شارة «خصم» فيقرأ `15` بدل `155`. لا خطأ، ولا توقف. رقم خطأ في جدول صحيح.\n\n**data contract** قائمة بما **يجب** أن يكون صحيحاً في كل صف. تُفحص قبل الحفظ:\n\n- **موجود:** ‏`id` و`name` و`source`.\n- **نوعه:** السعر رقم أو `null`. ليس نصاً، ولا `NaN`.\n- **معقول:** سعر الكيلو بين 40 و6,000. والوزن من القائمة المعروفة.\n- **قريب من أمس:** تغيّر أكثر من 40٪ في ليلة؟ قد يكون صحيحاً، لكنه يحتاج عيناً.\n\n**وما يفشل لا يُرمى ولا يُصلح.** يذهب إلى ملف **الحجر** (quarantine) ومعه السبب، والقيمة كما جاءت، ونسخة الصفحة. والباقي يكمل: 16 صفاً سليماً لا تنتظر واحداً.\n\n**ولماذا لا نصلحه؟** «إن كان أقل من 20 فاضربه في 10». بعد شهر يصير عندك سعر اخترعته أنت.\n\n**والفحص أسباب، لا `true` أو `false`.** «rejected» لا تفيد أحداً في السابعة صباحاً. ‏`price for a kilo is 12, and we expect 40 to 6000` تفيد.\n\n**والحدود من بياناتك:** خذ أصغر سعر وأكبر سعر عرفته، ووسّعهما. والأسبوع القادم تكتب هذا العقد بأداة واحدة، فتعطيك الفحص والأنواع معاً.',
        'Your reader is right today. Tomorrow somebody adds a badge “discount”, and it reads `15` in place of `155`. No error, and it does not stop. A wrong number in a good table.\n\nA **data contract** is a list of what **must** be true in each row. It is checked before you save:\n\n- **It is there:** the `id`, the `name`, the `source`.\n- **Its type:** the price is a number or a `null`. Not a text, and not a `NaN`.\n- **It is likely:** the price for a kilo is between 40 and 6,000. And the weight is one that we know.\n- **It is near to yesterday:** it changed by more than 40% in one night? That may be right, but it needs an eye.\n\n**And what fails is neither thrown away nor repaired.** It goes into a file for **quarantine**, with the reason, the value as it came, and a copy of the page. And the others go on: 16 good rows do not wait for one.\n\n**And why do we not repair it?** “If it is below 20, multiply it by 10.” A month later you have a price that you invented.\n\n**And a check gives reasons, and not `true` or `false`.** “rejected” helps nobody at seven in the morning. `price for a kilo is 12, and we expect 40 to 6000` does.\n\n**And the limits come from your data:** take the lowest and the highest price that you have known, and make it wider. Next week you write this contract with one tool, which gives you the check and the types together.'),
      `const LIMITS = { perKilo: [40, 6000], change: 0.4, grams: [250, 500, 1000] };
function problems(row, before) {
  const list = [], say = (bad, text) => { if (bad) list.push(text); };
  for (const field of ["id", "name", "source"]) say(typeof row[field] !== "string" || !row[field].trim(), \`\${field} is missing\`);
  say(!LIMITS.grams.includes(row.grams), \`a weight of \${row.grams} g is new to us\`);
  if (row.price === null) return list;                                            // "we do not know" is allowed
  if (!Number.isFinite(row.price)) return [...list, \`price is \${JSON.stringify(row.price)}, and no number\`];
  const kilo = (row.price / row.grams) * 1000, [low, high] = LIMITS.perKilo;
  say(kilo < low || kilo > high, \`price for a kilo is \${Math.round(kilo)}, and we expect \${low} to \${high}\`);
  const change = before?.price ? row.price / before.price - 1 : 0;
  say(Math.abs(change) > LIMITS.change, \`price went from \${before?.price} to \${row.price} in one night (\${Math.round(change * 100)}%)\`);
  return list;
}
const row = (name, price, more) => ({ id: "QG-" + name.slice(0, 2).toUpperCase(), name, price, grams: 250, source: "https://qahwa.test/beans/" + name.toLowerCase(), ...more });
const yesterday = new Map([row("Haraz", 155), row("Yafa", 139), row("Sidamo", 64.5)].map(one => [one.id, one]));
const tonight = [row("Haraz", 15), row("Yafa", 129), row("Sidamo", 2.5), row("Hufash", null), row("Limu", "59.00"), row("", 71), row("Guji", 79, { grams: 7 })];

const good = [], quarantine = [];
for (const one of tonight) { const why = problems(one, yesterday.get(one.id)); if (why.length) quarantine.push({ ...one, why }); else good.push(one); }
console.log("saved:", good.map(one => \`\${one.name} \${one.price}\`));
for (const { name, why } of quarantine) console.log("look at", JSON.stringify(name), "-", why.join("; "));`,
      B('كان الفحص يرمي خطأ عند أول صف سيئ. فضاعت ليلة كاملة بسبب بن واحد نسي أحدهم اسمه.', 'The check threw an error at the first bad row. So a whole night was lost, for one coffee whose name somebody had forgotten.'), { run: 'js' }),
    L(B('إنذار للصفحة كلها', 'An alarm for the whole page'),
      B('غيّر الموقع تصميمه. ‏`.price` لم تعد موجودة، فصار السعر `null` في 17 صفاً. والعقد يقول: ‏`null` مسموح. فمرّت كلها!\n\nكل صف وحده سليم. **والليلة كلها مكسورة.** هذا يُرى من الأعلى فقط، بالمقارنة مع أمس:\n\n| ماذا تقيس | إنذار حين | ماذا حدث غالباً |\n|---|---|---|\n| عدد الصفوف | نقص أكثر من الخُمس | صفحة «التالي» انكسرت |\n| حصة `null` في كل حقل | زادت عشر نقاط | المحدد لم يعد يجد شيئاً |\n| القيمة الواحدة المتكررة | في أكثر من نصف الصفوف | تقرأ رقماً من الترويسة |\n| حصة ما تغيّر | أكثر من النصف | عملة أو ضريبة أو قارئ جديد |\n\n**والإنذار يوقف الحفظ.** بيانات أمس بتاريخ أمس أفضل من ليلة فارغة فوقها. واكتب في التقرير: «أسعار 3 يناير، لأن ليلة 4 لم تنجح».\n\n**وعلامة مبكرة:** اكتب من أين جاءت كل قيمة: ‏`from: "data"` أو `from: "page"`. حين تختفي JSON-LD يعمل الاحتياطي، فلا ينكسر شيء. لكن العدد ينتقل من 17 إلى 0، وأنت تعرف قبل أن ينكسر الاحتياطي أيضاً.\n\n**والأرقام تضبطها أنت.** إنذار كل أسبوع بلا سبب يعلّم الناس ألا يقرؤوه.',
        'The website changed its design. There is no `.price` any more, so the price became a `null` in 17 rows. And the contract says: a `null` is allowed. So all of them went through!\n\nEach row by itself is fine. **The whole night is broken.** One can see that only from above, compared with yesterday:\n\n| What you measure | Alarm when | What has probably happened |\n|---|---|---|\n| the number of rows | down by more than a fifth | the “Next” page broke |\n| the share of `null` in each field | up by ten points | the selector finds nothing any more |\n| one value again and again | in more than half of the rows | you read a number out of the header |\n| the share that changed | more than half | a currency, a tax, or a new reader |\n\n**And an alarm stops the saving.** The data of yesterday with the date of yesterday are better than an empty night on top of them. And write into the report: “Prices of 3 January, because the night of the 4th did not succeed.”\n\n**And an early sign:** write down where each value came from: `from: "data"` or `from: "page"`. When the JSON-LD goes, the second way takes over, and nothing breaks. But the number goes from 17 to 0, and you know before the second way breaks too.\n\n**And you set the numbers.** An alarm each week without a reason teaches people not to read it.'),
      `import { startGuide } from "./guide.mjs";

const share = (rows, test) => (rows.length ? rows.filter(test).length / rows.length : 0), percent = part => Math.round(part * 100) + "%";
function alarms(rows, before, fields = ["name", "price", "stock"]) {
  const list = [], old = new Map(before.map(row => [row.id, row]));
  if (rows.length < before.length * 0.8) list.push(\`only \${rows.length} rows, and \${before.length} last time\`);
  for (const field of fields) {
    const now = share(rows, row => row[field] == null), then = share(before, row => row[field] == null);
    if (now > then + 0.1) list.push(\`\${field}: \${percent(now)} are empty, and \${percent(then)} last time\`);
  }
  const prices = rows.map(row => row.price).filter(price => price != null), most = Math.max(0, ...Object.values(Object.groupBy(prices, price => price)).map(all => all.length));
  if (prices.length > 4 && most > prices.length / 2) list.push(\`the same price in \${most} of \${prices.length} rows\`);
  const moved = share(rows.filter(row => old.has(row.id)), row => row.price !== old.get(row.id).price);
  if (moved > 0.5) list.push(\`\${percent(moved)} of the prices changed in one night\`);
  return list;
}
// a reader that looks for the class, as many do
const read = (html, id) => ({ id, name: html.match(/<h1>(.*?)<\\/h1>/)?.[1] ?? null, price: html.match(/class="price">(.*?)<\\/p>/)?.[1].match(/.*[\\d٠-٩].*/)?.[0] ?? null, stock: html.match(/In stock|Sold out/)?.[0] ?? null });
const guide = await startGuide({ data: false });
const night = async (list = guide.list) => Promise.all(list.map(async bean => read(await (await fetch(\`\${guide.url}/beans/\${bean.slug}\`)).text(), bean.id)));

const monday = await night();
console.log("a quiet night:  ", alarms(await night(), monday));
console.log("page 2 is lost: ", alarms(await night(guide.list.slice(0, 5)), monday));
guide.set.look = 2;
console.log("a new design:   ", alarms(await night(), monday));
console.log("the cup, 12.00: ", alarms(monday.map(row => ({ ...row, price: "12.00 SAR" })), monday));
await guide.close();`,
      B('التصميم الجديد نزل الخميس. كل الأسعار صارت فارغة، والبرنامج حفظها فوق الجيدة. اكتشفته سارة يوم الأحد في اجتماع.', 'The new design came on a Thursday. All prices became empty, and the program saved them over the good ones. Sara found out on Sunday, in a meeting.'), { node: 1 }),
    L(B('صفحات محفوظة بدل الموقع', 'Saved pages in place of the website'),
      B('تريد أن تصلح القارئ للتصميم الجديد. كيف تعرف أنك لم تكسر القديم؟ بعض الصفحات ما زالت به. والبن بلا سعر؟ والبن المشطوب سعره؟\n\nاحفظ صفحة واحدة من **كل نوع**، ومعها الجواب الصحيح الذي كتبته أنت بعينك. هذه **fixture**:\n\n```text\nfixtures/\n  guji.html        guji.json        an old price, crossed out\n  guji-new.html    guji-new.json    the new design\n  hufash.html      hufash.json      "Call for the price"\n  old-crop.html    old-crop.json    a 200 for a page that is gone\n```\n\nثم برنامج صغير يقرأ كل `html` بقارئك، ويقارن بـ`json`. ربع ثانية، بلا شبكة، وبلا إزعاج أحد.\n\n**وكلما أخطأ القارئ في الليل:** خذ الصفحة من الحجر، وضعها هنا مع الجواب الصحيح، **ثم** أصلح. فلا يعود الخطأ نفسه مرتين.\n\n**وانتبه:**\n\n- **الجواب من عينك، لا من القارئ.** إن شغّلت القارئ وحفظت ما أخرجه، فأنت تختبر أنه لم يتغير، لا أنه صحيح.\n- **احذف أسماء الناس** من الصفحة قبل حفظها: قسم التعليقات كله.\n- **وهي لا تقول إن الموقع ما زال كذلك.** هذا عمل الإنذار. الصفحات المحفوظة تقول إن **قارئك** سليم. تحتاج الاثنين.\n\nفي الأسبوع 27 أداة اختبار كاملة. والفكرة هي هذه.',
        'You want to repair the reader for the new design. How do you know that you did not break the old one? Some pages still have it. And the coffee without a price? And the one whose price is crossed out?\n\nKeep one page of **each kind**, and with it the right answer, which you wrote with your own eyes. That is a **fixture**:\n\n```text\nfixtures/\n  guji.html        guji.json        an old price, crossed out\n  guji-new.html    guji-new.json    the new design\n  hufash.html      hufash.json      "Call for the price"\n  old-crop.html    old-crop.json    a 200 for a page that is gone\n```\n\nThen a small program reads each `html` with your reader, and compares with the `json`. A quarter of a second, without a network, and without being a burden on anybody.\n\n**And whenever the reader was wrong at night:** take the page out of the quarantine, put it here with the right answer, and **then** repair. So the same mistake does not come back.\n\n**And take care:**\n\n- **The answer comes from your eyes, and not from the reader.** If you run the reader and keep what it gave you, you test that it has not changed, and not that it is right.\n- **Remove the names of people** from the page before you keep it: the whole part with the reviews.\n- **And it does not say that the website is still like that.** That is the work of the alarm. Saved pages say that **your reader** is right. You need both.\n\nIn week 27 there is a whole tool for tests. The idea is this one.'),
      `import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { startGuide } from "./guide.mjs";

// once: one page of each kind, without the reviews, and the answer that we read with our own eyes
const guide = await startGuide(); await mkdir("fixtures", { recursive: true });
async function keep(name, path, answer) {
  const html = await (await fetch(guide.url + path)).text();
  await writeFile(\`fixtures/\${name}.html\`, html.replace(/<section id="reviews">.*?<\\/section>/s, ""));
  await writeFile(\`fixtures/\${name}.json\`, JSON.stringify(answer));
}
await keep("khawlani", "/beans/khawlani", { name: "Khawlani", price: 210 });
await keep("guji", "/beans/guji-natural", { name: "Guji Natural", price: 79 });
await keep("hufash", "/beans/hufash", { name: "Hufash", price: null });
await keep("old-crop", "/beans/old-crop", null);
guide.set.look = 2; await keep("guji-new", "/beans/guji-natural", { name: "Guji Natural", price: 79 });
await guide.close();                                             // from here on there is no website

async function test(title, read) {
  let good = 0; const files = (await readdir("fixtures")).filter(name => name.endsWith(".html"));
  for (const file of files) {
    const want = JSON.parse(await readFile(\`fixtures/\${file.replace(".html", ".json")}\`, "utf8")), got = read(await readFile(\`fixtures/\${file}\`, "utf8"));
    if (isDeepStrictEqual(got, want)) good++; else console.log(\`  ✗ \${file}: \${JSON.stringify(got)}, and it should be \${JSON.stringify(want)}\`);
  }
  console.log(\`\${title}: \${good} of \${files.length}\`);
}
const nameOf = html => html.match(/<h1>(.*?)<\\/h1>/)[1];
await test("first reader ", html => ({ name: nameOf(html), price: Number(html.match(/class="price">.*?([\\d.]+)/)?.[1] ?? NaN) || null }));
await test("second reader", html => {
  const data = html.match(/<script type="application\\/ld\\+json">(.*?)<\\/script>/s)?.[1];
  return data ? { name: nameOf(html), price: Number(JSON.parse(data).offers?.price ?? NaN) || null } : null;
});
await rm("fixtures", { recursive: true });`,
      B('أصلحت القارئ للتصميم الجديد، وانكسر للقديم. نصف الموقع كان ما زال به، ولم يلاحظ أحد أن الصفوف نقصت إلى النصف.', 'You repaired the reader for the new design, and it broke for the old one. Half of the website still had it, and nobody noticed that only half of the rows came.'), { node: 1 }),
    L(B('تاريخ يكبر، ولا يُمحى', 'A history that grows, and is never wiped'),
      B('سألت هدى: «متى بدأ سعر يافا ينزل؟». عندك جدول فيه سعر اليوم فقط. كل ليلة تكتب فوق الأمس.\n\nاكتب سطراً بدل ذلك. ملف **JSONL**: كل سطر كائن JSON كامل، والجديد يضاف في الآخر:\n\n```text\n{"id":"QG-112","at":"2027-01-02","price":139,"source":"https://…/beans/yafa"}\n{"id":"QG-112","at":"2027-01-04","price":129,"source":"https://…/beans/yafa"}\n```\n\n- **المعرّف من الموقع** (`sku`) لا الاسم. ‏`Yafa` تصير غداً `Yafa, new crop`.\n- **سطر عند التغيير فقط.** والمعنى: هذا السعر صحيح من هذا اليوم حتى السطر التالي.\n- **لا تعدّل سطراً قديماً.** أخطأت؟ سطر جديد يصحح.\n- **‏`null` ليس سعراً.** ليلة فاشلة لا تكتب شيئاً. وإلا قال التقرير: «نزل إلى لا شيء ثم صعد».\n- **انقطعت الكهرباء أثناء الكتابة؟** السطر الأخير مكسور، والباقي سليم. تجاوزه وقل ذلك. وفي ملف JSON واحد كنت ستخسر كل شيء.\n\n**وهل هما الشيء نفسه؟** ‏`Haraz & Ismaili, 250 g` في موقع، و`Yemen Haraz Ismaili 250g` في آخر. اجعل للاسمين شكلاً واحداً (match key) مع الوزن. تطابقا؟ جيد. لم يتطابقا؟ **إنسان يقرر مرة**، وتحفظ قراره في جدول. لا تدع برنامجاً يخمّن من تشابه الأسماء: ‏`Guji Natural` و`Guji Washed` متشابهان جداً، وهما نوعان مختلفان.',
        'Huda asked: “When did the price of Yafa begin to fall?” You have a table with the price of today only. Each night you write over yesterday.\n\nWrite a line in place of that. A **JSONL** file: each line is a whole JSON object, and the new one goes to the end:\n\n```text\n{"id":"QG-112","at":"2027-01-02","price":139,"source":"https://…/beans/yafa"}\n{"id":"QG-112","at":"2027-01-04","price":129,"source":"https://…/beans/yafa"}\n```\n\n- **The id of the website** (`sku`), and not the name. `Yafa` is called `Yafa, new crop` tomorrow.\n- **A line only when it changes.** It means: this price is right from this day until the next line.\n- **Do not change an old line.** You made a mistake? A new line corrects it.\n- **A `null` is no price.** A night that failed writes nothing. Otherwise the report says: “it fell to nothing, and rose again”.\n- **The power went off while it was writing?** The last line is broken, and the others are fine. Step over it, and say so. In one single JSON file you would have lost everything.\n\n**And are the two the same thing?** `Haraz & Ismaili, 250 g` on one website, and `Yemen Haraz Ismaili 250g` on another. Bring the two names into one form (a match key), together with the weight. They are equal? Good. They are not? **A person decides once**, and you keep that decision in a table. Do not let a program guess from names that look alike: `Guji Natural` and `Guji Washed` look very much alike, and are two different coffees.'),
      `import { appendFile, readFile, rm } from "node:fs/promises";

const FILE = "history.jsonl";
async function history() {
  const text = await readFile(FILE, "utf8").catch(() => ""), lines = []; let broken = 0;
  for (const line of text.split("\\n")) if (line) try { lines.push(JSON.parse(line)); } catch { broken++; }
  return { lines, broken, whole: text === "" || text.endsWith("\\n") };
}
async function record(rows, at) {
  const { lines, whole } = await history(), last = new Map(lines.map(line => [line.id, line.price]));    // later lines win
  const news = rows.filter(row => row.price !== null && row.price !== last.get(row.id));
  if (news.length) await appendFile(FILE, (whole ? "" : "\\n") + news.map(({ id, price }) => JSON.stringify({ id, at, price }) + "\\n").join(""));
  return news.length;
}
const on = (lines, id, day) => lines.filter(line => line.id === id && line.at <= day).at(-1)?.price ?? null;

const night = (at, yafa, haraz) => record([{ id: "yafa", price: yafa }, { id: "haraz", price: haraz }], at).then(count => console.log(at, count, "new lines"));
await night("2027-01-01", 139, 155);
await night("2027-01-02", 139, 155);
await night("2027-01-03", null, null);                          // the website was down
await night("2027-01-04", 129, 155);
await appendFile(FILE, '{"id":"haraz","at":"2027-0');           // and the power went off
await night("2027-01-06", 129, 149);

const { lines, broken } = await history();
console.log(lines.length, "lines,", broken, "broken");
for (const day of ["2026-12-31", "2027-01-03", "2027-01-05", "2027-01-06"]) console.log(day, "yafa", on(lines, "yafa", day), "haraz", on(lines, "haraz", day));
await rm(FILE);`,
      B('برنامج طابق الأسماء المتشابهة وحده. قارن `Guji Natural` بـ`Guji Washed` ثلاثة أشهر، وقالت هدى للمورّد إنه غالٍ. ولم يكن.', 'A program matched names that look alike by itself. For three months it compared `Guji Natural` with `Guji Washed`, and Huda told the supplier that they were too expensive. They were not.'), { node: 1 })
  ],
  practice: [
    P('أضف إلى المثال الأول سعراً من إيصال عندك، كما كُتب.', 'Add to the first example a price from a receipt that you have, just as it is written.', 'هل قرأته الدالة صحيحاً؟ وإن لم تقرأه، فهل قالت `null`؟', 'Did the function read it well? And if not, did it say `null`?'),
    P('اكتب على ورقة عقداً لجدول تعمل عليه كل يوم.', 'Write on paper a contract for a table that you work on each day.', 'ما أصغر قيمة وأكبر قيمة معقولة؟ ومن أين عرفت؟', 'What are the lowest and the highest likely values? And how do you know?'),
    P('في المثال الثاني اجعل الحد 40 يساوي 10.', 'In the second example make the limit of 40 a 10.', 'أي صف خطأ مرّ الآن؟ وهل أمسكه فحص آخر؟', 'Which wrong row went through now? And did another check catch it?'),
    P('في مثال الإنذار غيّر `look` إلى 2 و`data` إلى `true`، واقرأ السعر من JSON-LD.', 'In the example with the alarm set `look` to 2 and `data` to `true`, and read the price from the JSON-LD.', 'هل سكت الإنذار؟ ولماذا؟', 'Is the alarm silent now? And why?'),
    P('أضف `gesha-village` إلى الصفحات المحفوظة، واكتب جوابها بيدك.', 'Add `gesha-village` to the saved pages, and write its answer by hand.', 'أي القارئين أخطأ في 1,140؟', 'Which of the two readers was wrong about the 1,140?'),
    P('افتح `history.jsonl` في محرر بعد حذف السطر الأخير من المثال.', 'Open `history.jsonl` in an editor, after you removed the last line of the example.', 'كيف يبدو السطر المكسور؟ وكيف عرف `record` أن يبدأ سطراً جديداً؟', 'What does the broken line look like? And how did `record` know that it had to begin a new one?')
  ],
  drills: [
    D(B('اكتب `money(text)`: ‏`{ amount, currency }` أو `null`. العملات: ‏`SAR` (وتُكتب أيضاً `SR` و`ر.س` و`﷼`)، و`AED` (أو `د.إ`)، و`USD` (أو `$`). عملة واحدة ورقم واحد بالضبط، وإلا `null`. الأرقام العربية والفارسية مثل `0-9`، و`٫` عشرية، و`٬` آلاف. إن وُجدت `.` و`,` معاً فالأخيرة عشرية. وعلامة واحدة بعدها ثلاث خانات بالضبط: آلاف، وإلا عشرية.', 'Write `money(text)`: `{ amount, currency }`, or a `null`. The currencies: `SAR` (also written `SR`, `ر.س` and `﷼`), `AED` (or `د.إ`) and `USD` (or `$`). Exactly one currency and exactly one number, or else a `null`. Arabic and Persian digits are like `0-9`, `٫` is for decimals, and `٬` for thousands. If there are both a `.` and a `,`, the last one is for decimals. A single mark with exactly three digits after it: thousands, and otherwise decimals.'),
      `function money(text) {
  const amount = parseFloat(text.replace("SAR", ""));
  return { amount, currency: "SAR" };
}`,
      { test: `const sar = amount => ({ amount, currency: "SAR" });
expect(["68.00 SAR", "SAR\\u00a064.50", "٢٤٠٫٠٠ ر.س", "۱۵۵ ﷼", "1,140.00 SAR", "SR 1.140,50", "59 sar"].map(money), [68, 64.5, 240, 155, 1140, 1140.5, 59].map(sar));
expect([money("$12.5"), money("AED 1,250"), money("٨٥ د.إ")], [{ amount: 12.5, currency: "USD" }, { amount: 1250, currency: "AED" }, { amount: 85, currency: "AED" }]);
expect(money("١٬١٤٠٫٥٠ ر.س"), sar(1140.5), "both Arabic marks");
expect(money("1,234,567 SAR"), sar(1234567), "the same mark twice");
expect(["Call for the price", "68.00", "SAR", "12 to 68 SAR", "68 SAR ($18)", ""].map(money), [null, null, null, null, null, null], "we do not choose");
expect(money("Price: 79.00 SAR."), sar(79), "a full stop at the end of a sentence");` },
      [B('حوّل الأرقام أولاً. الأرقام العربية والفارسية: ‏`digit.charCodeAt(0) % 16` تعطي القيمة.', 'Turn the digits first. For Arabic and Persian ones, `digit.charCodeAt(0) % 16` gives the value.'), B('الرقم يبدأ وينتهي بخانة: ‏`/\\d[\\d.,]*\\d|\\d/g`. والعلامة نفسها مرتين لا تكون عشرية.', 'A number begins and ends with a digit: `/\\d[\\d.,]*\\d|\\d/g`. And the same mark twice cannot be for decimals.')],
      `function money(text) {
  const SIGNS = [["SAR", /SAR|\\bSR\\b|ر\\.?\\s?س|﷼/i], ["AED", /AED|د\\.?\\s?إ/i], ["USD", /USD|\\$/i]];
  const plain = text.replace(/[٠-٩۰-۹]/g, digit => digit.charCodeAt(0) % 16).replaceAll("٫", ".").replaceAll("٬", ",");
  const found = SIGNS.filter(([, sign]) => sign.test(plain)), numbers = plain.match(/\\d[\\d.,]*\\d|\\d/g) ?? [];
  if (found.length !== 1 || numbers.length !== 1) return null;
  const parts = numbers[0].split(/[.,]/), marks = numbers[0].match(/[.,]/g) ?? [], last = parts.at(-1);
  const both = new Set(marks).size === 2, decimal = both || (marks.length === 1 && last.length !== 3);
  const amount = decimal ? Number(parts.slice(0, -1).join("") + "." + last) : Number(parts.join(""));
  return { amount, currency: found[0][0] };
}`),
    D(B('اكتب `sort(rows, before)`. لكل صف `{ id, name, price, grams }` أسباب رفضه: ‏`"no id"` و`"no name"` (غائب أو فارغ أو مسافات)، و`"price is no number"` (ليس رقماً منتهياً ولا `null`)، و`"kilo"` (سعر الكيلو خارج 40 إلى 6000)، و`"jump"` (تغيّر أكثر من 40٪ عن `before[id].price` إن وُجد). و`null` سعر مقبول. ومعرّف تكرر: ‏`"id twice"` للثاني وما بعده. أعد `{ good, bad }`، و`bad` هو الصف نفسه ومعه `why` بالترتيب المذكور.', 'Write `sort(rows, before)`. For each row `{ id, name, price, grams }` there may be reasons against it: `"no id"` and `"no name"` (missing, empty or spaces), `"price is no number"` (neither a finite number nor a `null`), `"kilo"` (the price for a kilo is outside 40 to 6000), and `"jump"` (more than 40% away from `before[id].price`, if there is one). A `null` is an allowed price. An id that came before: `"id twice"` for the second one and those after it. Return `{ good, bad }`, where a `bad` one is the row itself with a `why` in the order given here.'),
      `function sort(rows, before) {
  return { good: rows.filter(row => row.id && row.price > 0), bad: rows.filter(row => !row.price).map(row => ({ ...row, why: ["bad"] })) };
}`,
      { test: `const row = (id, price, more) => ({ id, name: "Coffee " + id, price, grams: 250, ...more }), why = (rows, before = {}) => sort(rows, before).bad.map(one => one.why);
const fine = [row("a", 68), row("b", null), row("c", 1500), row("d", 10)];
expect(sort(fine, {}), { good: fine, bad: [] }, "the edges are allowed");
expect(why([row("a", 9.5), row("b", 1501), row("c", 0)]), [["kilo"], ["kilo"], ["kilo"]]);
expect(why([row("a", "68"), row("b", NaN), row("c", undefined)]), [["price is no number"], ["price is no number"], ["price is no number"]]);
expect(why([row(" ", 68, { name: "" }), row(undefined, 68)]), [["no id", "no name"], ["no id"]], "two without an id are not the same one");
const before = { a: { price: 100 }, b: { price: null } };
expect(why([row("a", 140), row("b", 900)], before), [], "exactly 40%, and nothing to compare with");
expect([why([row("a", 141)], before), why([row("a", 59)], before), why([row("a", 5)], before)], [[["jump"]], [["jump"]], [["kilo", "jump"]]]);
const twice = sort([row("a", 68), row("a", 70), row("a", 71)], {});
expect([twice.good.length, twice.bad.map(one => one.why)], [1, [["id twice"], ["id twice"]]]);
expect(twice.bad[0].price, 70, "the row itself is kept");` },
      [B('مصفوفة أسباب لكل صف، وتضيف إليها. و`Set` للمعرّفات التي مرّت.', 'A list of reasons for each row, to which you add. And a `Set` for the ids that came by.'), B('احسب `kilo` و`jump` فقط إن كان السعر رقماً. و`before[id]?.price` قد تكون `null`.', 'Work out `kilo` and `jump` only if the price is a number. And `before[id]?.price` may be a `null`.')],
      `function sort(rows, before) {
  const good = [], bad = [], seen = new Set();
  for (const row of rows) {
    const { id, name, price, grams } = row, why = [], empty = value => typeof value !== "string" || !value.trim();
    if (empty(id)) why.push("no id");
    if (empty(name)) why.push("no name");
    if (price !== null && !Number.isFinite(price)) why.push("price is no number");
    else if (price !== null) {
      const kilo = (price / grams) * 1000, old = before[id]?.price;
      if (kilo < 40 || kilo > 6000) why.push("kilo");
      if (old && Math.abs(price - old) > old * 0.4) why.push("jump");
    }
    if (!empty(id) && seen.has(id)) why.push("id twice");
    seen.add(id);
    if (why.length) bad.push({ ...row, why });
    else good.push(row);
  }
  return { good, bad };
}`),
    D(B('اكتب `alarms(rows, before, fields)`: قائمة نصوص، بهذا الترتيب. ‏`"rows: 5 of 17"` إن كان العدد أقل من 80٪ من السابق. ثم لكل حقل في `fields`: ‏`"price: empty 6% -> 100%"` إن زادت حصة `null` أو `undefined` أكثر من عشر نقاط (النسب مقرّبة بـ`Math.round` في النص فقط). ثم لكل حقل: ‏`"price: 15 times 12"` إن تكررت قيمة واحدة غير فارغة في أكثر من نصف `rows`، **ولم تكن كذلك في `before`**. و`before` فارغة: لا إنذار، إلا إن كانت `rows` فارغة أيضاً: ‏`"rows: 0 of 0"`.', 'Write `alarms(rows, before, fields)`: a list of texts, in this order. `"rows: 5 of 17"` if there are fewer than 80% of those before. Then for each field in `fields`: `"price: empty 6% -> 100%"` if the share of `null` or `undefined` rose by more than ten points (the shares are rounded with `Math.round` only in the text). Then for each field: `"price: 15 times 12"` if one value that is not empty is in more than half of the `rows`, **and it was not like that in `before`**. If `before` is empty there is no alarm, unless `rows` is empty too: `"rows: 0 of 0"`.'),
      `function alarms(rows, before, fields) {
  const list = [];
  if (rows.length < before.length) list.push(\`rows: \${rows.length} of \${before.length}\`);
  for (const field of fields) if (rows.every(row => row[field] === null)) list.push(field + ": empty");
  return list;
}`,
      { test: `const make = (count, price, more = {}) => Array.from({ length: count }, (_, i) => ({ id: i, price: price(i), currency: "SAR", ...more })), F = ["price", "currency"];
const before = make(17, i => (i === 3 ? null : 60 + i));
expect(alarms(before, before, F), [], "one currency everywhere is as it was");
expect(alarms(before.slice(0, 5), before, F), ["rows: 5 of 17", "price: empty 6% -> 20%"]);
expect(alarms(before.slice(0, 14), before, F), [], "14 of 17 is enough");
expect(alarms(before.slice(4, 17), before, F), ["rows: 13 of 17"]);
expect(alarms(make(17, () => null), before, F), ["price: empty 6% -> 100%"]);
expect(alarms(make(17, i => (i < 15 ? 12 : 60 + i)), before, F), ["price: 15 times 12"]);
expect(alarms(make(20, i => (i < 2 ? undefined : i)), make(20, i => i), F), [], "exactly ten points");
expect(alarms(make(20, i => (i < 3 ? undefined : i)), make(20, i => i), F), ["price: empty 0% -> 15%"]);
expect(alarms(make(16, i => (i < 8 ? 12 : 60 + i)), before, F), [], "exactly half");
expect([alarms([], [], F), alarms(make(3, () => 5), [], F), alarms([], before, F)[0]], [["rows: 0 of 0"], [], "rows: 0 of 17"]);` },
      [B('‏دالة لحصة الفارغ، ودالة لأكثر قيمة تكراراً، وتستعمل كل واحدة مرتين: للّيلة ولما قبلها.', 'One function for the share that is empty, and one for the most frequent value, and use each of them twice: for tonight, and for before.'), B('قارن العدد لا الكسر: ‏`empty * 10 - …` أو اطرح هامشاً صغيراً `1e-9`، فـ`0.1` ليست دقيقة.', 'Take care with fractions: leave a tiny margin of `1e-9`, for `0.1` is not exact.')],
      `function alarms(rows, before, fields) {
  if (!rows.length && !before.length) return ["rows: 0 of 0"];
  if (!before.length) return [];
  const list = [], percent = part => Math.round(part * 100) + "%";
  const empty = (all, field) => (all.length ? all.filter(row => row[field] == null).length / all.length : 0);
  const most = (all, field) => {
    const counts = new Map();
    for (const row of all) if (row[field] != null) counts.set(row[field], (counts.get(row[field]) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1])[0] ?? [null, 0];
  };
  if (rows.length < before.length * 0.8) list.push(\`rows: \${rows.length} of \${before.length}\`);
  for (const field of fields) {
    const now = empty(rows, field), then = empty(before, field);
    if (now - then > 0.1 + 1e-9) list.push(\`\${field}: empty \${percent(then)} -> \${percent(now)}\`);
  }
  for (const field of fields) {
    const [value, count] = most(rows, field);
    if (count > rows.length / 2 && most(before, field)[1] <= before.length / 2) list.push(\`\${field}: \${count} times \${value}\`);
  }
  return list;
}`),
    D(B('اكتب `story(text, id)`: ‏`text` ملف JSONL فيه `{ id, at, price }` لأصناف كثيرة، والأيام مرتبة، وقد يكون فيه سطر مكسور أو فارغ. أعد `{ now, since, lowest, moves }` للصنف: آخر سعر، واليوم الذي **بدأ** فيه هذا السعر، وأقل سعر عُرف، وكم مرة تغيّر. سطر يكرر السعر نفسه ليس تغيّراً، ولا يغيّر `since`. وسطر سعره `null` يُترك. ولا سطر للصنف: `null`.', 'Write `story(text, id)`: the `text` is a JSONL file with `{ id, at, price }` for many items, the days are in order, and a line may be broken or empty. Return `{ now, since, lowest, moves }` for the item: the last price, the day on which that price **began**, the lowest price that was ever known, and how many times it changed. A line that repeats the same price is no change, and does not move `since`. A line with a `null` price is left out. No line for the item: a `null`.'),
      `function story(text, id) {
  const lines = text.split("\\n").map(line => JSON.parse(line)).filter(line => line.id === id);
  const last = lines.at(-1);
  return { now: last.price, since: last.at, lowest: last.price, moves: lines.length };
}`,
      { test: `const line = (id, day, price) => JSON.stringify({ id, at: "2027-01-" + day, price });
const text = [line("yafa", "01", 139), line("haraz", "01", 155), line("yafa", "02", 139), "", line("yafa", "04", 129), line("yafa", "05", null), '{"id":"yafa","at":"2027-0', line("yafa", "06", 135), line("yafa", "07", 135), ""].join("\\n");
expect(story(text, "yafa"), { now: 135, since: "2027-01-06", lowest: 129, moves: 2 });
expect(story(text, "haraz"), { now: 155, since: "2027-01-01", lowest: 155, moves: 0 });
expect([story(text, "sidamo"), story("", "yafa"), story(line("yafa", "01", null), "yafa")], [null, null, null], "nothing known");
expect(story([line("a", "01", 10), line("a", "02", null), line("a", "03", 10)].join("\\n"), "a"), { now: 10, since: "2027-01-01", lowest: 10, moves: 0 }, "a failed night is no change");
expect(story([line("a", "01", 10), line("a", "02", 12), line("a", "03", 10)].join("\\r\\n"), "a"), { now: 10, since: "2027-01-03", lowest: 10, moves: 2 }, "back to the old price");` },
      [B('اجعل القائمة أولاً نظيفة: سطور سليمة، ولهذا الصنف، وسعرها ليس `null`.', 'Make the list clean first: whole lines, for this item, and with a price that is not `null`.'), B('ثم احذف ما يكرر السابق: ‏`filter((one, i, all) => i === 0 || one.price !== all[i - 1].price)`. والباقي كله تغيّرات.', 'Then remove what repeats the one before: `filter((one, i, all) => i === 0 || one.price !== all[i - 1].price)`. And what is left are all of the changes.')],
      `function story(text, id) {
  const read = line => { try { return JSON.parse(line); } catch { return null; } };
  const steps = text.split("\\n").map(read)
    .filter(line => line?.id === id && line.price !== null)
    .filter((one, i, all) => i === 0 || one.price !== all[i - 1].price);
  if (!steps.length) return null;
  const { price, at } = steps.at(-1);
  return { now: price, since: at, lowest: Math.min(...steps.map(one => one.price)), moves: steps.length - 1 };
}`),
    D(B('اكتب `pair(ours, theirs, decided)`. كل صنف `{ id, name, weight }`. المفتاح: كلمات الاسم بحروف صغيرة، بلا نبرات (`é` مثل `e`) ولا علامات، وبلا الكلمات `coffee beans bean the and yemen ethiopia`، ومرتبة، ثم الوزن بالغرام (`1 kg` مثل `1000g`). أعد `{ pairs, ask }`: ‏`pairs` قائمة `[ourId, theirId]`، و`ask` معرّفات أصنافنا بلا مقابل. قرار الإنسان `decided[ourId]` يفوز دائماً: معرّف عندهم، أو `null` بمعنى «لا يبيعونه» (فلا يظهر في أي قائمة). وصنفان عندهم بالمفتاح نفسه: لا تختر، بل `ask`.', 'Write `pair(ours, theirs, decided)`. Each item is `{ id, name, weight }`. The key: the words of the name in small letters, without accents (`é` is like `e`) and without signs, without the words `coffee beans bean the and yemen ethiopia`, and sorted, and then the weight in grams (`1 kg` is like `1000g`). Return `{ pairs, ask }`: `pairs` is a list of `[ourId, theirId]`, and `ask` has the ids of our items without a match. The decision of a person `decided[ourId]` always wins: an id of theirs, or a `null`, which means “they do not sell it” (and it is in neither list). Two of theirs with the same key: do not choose, but `ask`.'),
      `function pair(ours, theirs, decided) {
  const pairs = ours.map(one => [one.id, theirs.find(other => other.name.startsWith(one.name.slice(0, 4)))?.id]);
  return { pairs, ask: [] };
}`,
      { test: `const item = (id, name, weight = "250 g") => ({ id, name, weight });
const theirs = [item("t1", "Yemen Haraz & Ismaili Coffee", "250g"), item("t2", "Natural Guji", "0.25 kg"), item("t3", "Guji Washed"), item("t4", "Génesis", "1000 g"), item("t5", "Limu"), item("t6", "The Limu Beans"), item("t7", "House No. 1")];
expect(pair([item("m1", "Ismaili, Haraz"), item("m2", "Guji Natural"), item("m3", "GENESIS", "1 kg")], theirs, {}), { pairs: [["m1", "t1"], ["m2", "t2"], ["m3", "t4"]], ask: [] });
expect(pair([item("m2", "Guji Natural", "500 g"), item("m4", "Guji")], theirs, {}), { pairs: [], ask: ["m2", "m4"] }, "another weight, and a shorter name");
expect(pair([item("m5", "Limu")], theirs, {}), { pairs: [], ask: ["m5"] }, "two of theirs");
expect(pair([item("m5", "Limu"), item("m6", "House blend"), item("m7", "Decaf"), item("m2", "Guji Natural")], theirs, { m5: "t6", m6: "t7", m7: null, m2: "t3" }), { pairs: [["m5", "t6"], ["m6", "t7"], ["m2", "t3"]], ask: [] }, "a person decided");
expect(pair([item("m8", "House No. 2")], theirs, {}).ask, ["m8"], "a number is a part of the name");` },
      [B('النبرات: ‏`name.normalize("NFD").replace(/\\p{M}/gu, "")`. والكلمات: ‏`match(/[\\p{L}\\p{N}]+/gu)`.', 'For the accents: `name.normalize("NFD").replace(/\\p{M}/gu, "")`. And for the words: `match(/[\\p{L}\\p{N}]+/gu)`.'), B('‏`Object.hasOwn(decided, id)` تفرّق بين `null` وبين «لم يقرر أحد».', '`Object.hasOwn(decided, id)` tells a `null` from “nobody has decided”.')],
      `function pair(ours, theirs, decided) {
  const SMALL = new Set("coffee beans bean the and yemen ethiopia".split(" "));
  const key = ({ name, weight }) => {
    const plain = name.normalize("NFD").replace(/\\p{M}/gu, "").toLowerCase();
    const words = (plain.match(/[\\p{L}\\p{N}]+/gu) ?? []).filter(word => !SMALL.has(word)).sort();
    const [, size, unit] = weight.toLowerCase().match(/([\\d.]+)\\s*(kg|g)/) ?? [];
    return \`\${words.join(" ")}|\${Math.round(size * (unit === "kg" ? 1000 : 1))}\`;
  };
  const shelf = Map.groupBy(theirs, key), pairs = [], ask = [];
  for (const one of ours) {
    if (Object.hasOwn(decided, one.id)) {
      if (decided[one.id] !== null) pairs.push([one.id, decided[one.id]]);
      continue;
    }
    const found = shelf.get(key(one)) ?? [];
    if (found.length === 1) pairs.push([one.id, found[0].id]);
    else ask.push(one.id);
  }
  return { pairs, ask };
}`)
  ],
  code: [
    C(B('‏`kilo.mjs`: كل أنواع الدليل بسعر الكيلو، من الصفحة إلى جدول مرتب', '`kilo.mjs`: all coffees of the guide with the price for a kilo, from the page to a sorted table'), `import { startGuide } from "./guide.mjs";

const clean = text => text.replace(/<[^>]*>/g, " ").replaceAll("&nbsp;", " ").replaceAll("&amp;", "&").replace(/\\s+/g, " ").trim();
function price(text) {                                              // "68.00 SAR", "SAR 64.50", "٢٤٠٫٠٠ ر.س" → a number; all else → null
  const plain = text.replace(/[٠-٩]/g, digit => digit.charCodeAt(0) % 16).replaceAll("٫", ".");
  const numbers = plain.match(/\\d[\\d,]*(\\.\\d+)?/g) ?? [];
  return /SAR|ر\\.س/.test(plain) && numbers.length === 1 ? Number(numbers[0].replaceAll(",", "")) : null;
}
function read(html, source) {
  const fact = name => clean(html.match(new RegExp(\`<t[hd]>\${name}</t[hd]><t[hd]>(.*?)</t[hd]>|<dt>\${name}</dt><dd>(.*?)</dd>\`))?.slice(1).find(Boolean) ?? "");
  const shown = html.match(/<article.*?>(.*?)<(?:table|dl)/s)?.[1].replace(/<del>.*?<\\/del>/g, "") ?? "", [, size, unit] = fact("Weight").match(/([\\d.]+) (kg|g)/) ?? [];
  return { name: clean(html.match(/<h1>(.*?)<\\/h1>/)[1]), roaster: fact("Roaster"), price: price(clean(shown)), grams: unit === "kg" ? size * 1000 : Number(size), stock: fact("Stock") === "In stock", source };
}
const guide = await startGuide({ look: 2 }), rows = [];              // the new design: no classes, and <dl> in place of a table
for (const { slug } of guide.list) { const url = \`\${guide.url}/beans/\${slug}\`; rows.push(read(await (await fetch(url)).text(), url)); }
await guide.close();

const table = rows.map(row => ({ ...row, kilo: row.price === null ? null : Math.round((row.price / row.grams) * 100000) / 100 }));
for (const { name, grams, price: one, kilo, stock } of table.toSorted((a, b) => (a.kilo ?? Infinity) - (b.kilo ?? Infinity))) console.log(\`\${name.padEnd(16)} \${String(grams).padStart(5)} g \${String(one ?? "?").padStart(6)}  →  \${String(kilo ?? "?").padStart(6)} a kilo\${stock ? "" : "   (sold out)"}\`);`, { node: 1 })
  ],
  words: [
    W('currency', 'عملة السعر: ريال أو درهم أو دولار', 'the money that a price is in: riyal, dirham or dollar', 'A price without a currency is not a price.'),
    W('unit price', 'السعر لكمية ثابتة، مثل الكيلو', 'the price for a fixed amount, such as a kilo', 'Compare the unit price, and not the price of the bag.'),
    W('data contract', 'ما يجب أن يكون صحيحاً في كل صف قبل قبوله', 'what must be true in each row before it is accepted', 'The data contract says that the price is a number or null.'),
    W('quarantine', 'مكان الصفوف المشكوك فيها حتى ينظر إنسان', 'the place for doubtful rows until a person has looked', 'Two rows are in quarantine, with the reason.'),
    W('threshold', 'الحد الذي ينطلق الإنذار بعده', 'the limit after which an alarm goes off', 'The threshold is ten points more empty prices than yesterday.'),
    W('JSONL', 'ملف كل سطر فيه كائن JSON كامل', 'a file in which each line is a whole JSON object', 'A JSONL file survives a broken last line.')
  ],
  read: [
    R('JSON Lines', 'https://jsonlines.org/', 'صفحة واحدة: ثلاثة شروط للملف', 'One page: three rules for the file'),
    R('MDN: Map.groupBy()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy', 'ومتى تختارها بدل `Object.groupBy`', 'And when you choose it over `Object.groupBy`')
  ],
  challenge: B('ابن «ليلة كاملة» على موقع التدريب: ‏17 صفحة بضيف الأمس، ثم `read` بـcheerio، ثم `sort`، ثم `alarms`، ثم `history.jsonl`. شغّلها خمس ليال بتاريخ مختلف: ليلة عادية، وليلة تغيّر فيها سعران، وليلة `look = 2`، وليلة `data = false`، وليلة صار فيها سعر Haraz ‏15. في أي ليلة يجب ألا يُكتب شيء؟ وفي أي ليلة صف واحد في الحجر؟ اكتب توقعك قبل التشغيل.',
        'Build a “whole night” on the practice website: 17 pages with the guest of yesterday, then `read` with cheerio, then `sort`, then `alarms`, then `history.jsonl`. Run it for five nights with different dates: a normal night, a night with two new prices, a night with `look = 2`, a night with `data = false`, and a night in which Haraz costs 15. On which night should nothing be written? And on which one is a single row in quarantine? Write down what you expect before you run it.'),
  quiz: [
    Q(B('ماذا تعطي `parseFloat("1,140.00 SAR")`؟', 'What does `parseFloat("1,140.00 SAR")` give?'), [
      '`1`',
      '`1140`',
      '`NaN`',
      '`1.14`'
    ], B('تتوقف عند أول حرف لا تفهمه، وهو الفاصلة. رقم خطأ بلا أي خطأ.', 'It stops at the first sign that it does not understand, which is the comma. A wrong number, without any error.')),
    Q(B('صف واحد من 17 سعره `"abc"`. ماذا يفعل برنامج الليل؟', 'One row out of 17 has the price `"abc"`. What does the program of the night do?'), [
      B('يضعه في الحجر ويحفظ الباقي', 'it puts it in quarantine, and saves the others'),
      B('يتوقف ولا يحفظ أي صف', 'it stops, and saves no row at all'),
      B('يكتب 0 مكان السعر الغريب', 'it writes a 0 in place of the strange price'),
      B('يحذف الصف بلا ذكر له', 'it removes the row without a word')
    ], B('الباقي سليم فلا يُعاقب. والصف السيئ يبقى مع سببه، فيراه إنسان.', 'The others are fine, and are not punished. The bad row stays, with its reason, so that a person sees it.')),
    Q(B('كل صف مرّ من العقد، والأسعار كلها `null`. من يكشف ذلك؟', 'Each row passed the contract, and all prices are `null`. What finds that?'), [
      B('مقارنة الليلة كلها بأمس', 'comparing the whole night with yesterday'),
      B('عقد أطول لكل صف وحده', 'a longer contract for each single row'),
      B('الصفحات المحفوظة للاختبار', 'the pages that are saved for tests'),
      B('إعادة الزيارة مرة ثانية', 'going through the website once more')
    ], B('كل صف وحده مسموح. والحصة لا تُرى إلا من الأعلى.', 'Each row by itself is allowed. A share can only be seen from above.')),
    Q(B('من يكتب الجواب الصحيح بجانب الصفحة المحفوظة؟', 'Who writes the right answer next to a saved page?'), [
      B('إنسان نظر إلى الصفحة', 'a person who looked at the page'),
      B('القارئ نفسه أول مرة', 'the reader itself, the first time'),
      B('الموقع مع كل صفحة', 'the website, with each page'),
      B('برنامج الليل كل يوم', 'the program of the night, each day')
    ], B('لو كتبه القارئ لنجح دائماً، حتى وهو مخطئ من أول يوم.', 'If the reader wrote it, it would always pass, even if it was wrong from the first day.')),
    Q(B('الموقع لم يجب الليلة. ماذا تكتب في `history.jsonl`؟', 'The website did not answer tonight. What do you write into `history.jsonl`?'), [
      B('لا شيء، والخبر في التقرير', 'nothing, and the news goes into the report'),
      B('سطراً سعره `null` لكل صنف', 'a line with the price `null` for each item'),
      B('سعر أمس بتاريخ اليوم', 'the price of yesterday with the date of today'),
      B('سطراً سعره 0 لكل صنف', 'a line with the price 0 for each item')
    ], B('«لا أعرف» ليست سعراً. وسعر أمس بتاريخ اليوم ادعاء بأنك رأيته.', '“I do not know” is no price. And the price of yesterday with the date of today claims that you have seen it.')),
    Q(B('‏`Guji Natural` عندنا، و`Guji Washed` عندهم. ماذا يفعل البرنامج؟', 'We have `Guji Natural`, and they have `Guji Washed`. What does the program do?'), [
      B('يسأل إنساناً مرة ويحفظ القرار', 'it asks a person once, and keeps the decision'),
      B('يقارنهما لأن الاسمين متقاربان', 'it compares them, for the names are close'),
      B('يقارن أول كلمة من الاسم فقط', 'it compares only the first word of the name'),
      B('يختار الأرخص من الاثنين دائماً', 'it always takes the cheaper of the two')
    ], B('أربعة حروف من الاسم تشابهت، وطريقة المعالجة مختلفة، والسعر كذلك.', 'A part of the name is the same, but the way it was made is different, and so is the price.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst bags = [["A", 68, 250], ["B", 240, 1000], ["C", 125, 500]];\nconst kilo = bags.map(([name, price, grams]) => [name, price / grams * 1000]);\nkilo.sort((a, b) => a[1] - b[1]);\nconsole.log(kilo[0].join(" "));\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst bags = [["A", 68, 250], ["B", 240, 1000], ["C", 125, 500]];\nconst kilo = bags.map(([name, price, grams]) => [name, price / grams * 1000]);\nkilo.sort((a, b) => a[1] - b[1]);\nconsole.log(kilo[0].join(" "));\n\n```'), ['B 240'], B('‏A بـ272 للكيلو، وC بـ250، وB بـ240. الكيس الأغلى هو الأرخص.', 'A is 272 a kilo, C is 250, and B is 240. The most expensive bag is the cheapest coffee.'), {}),
    T(B('اكتب اسم نوع الملف الذي كل سطر فيه كائن JSON كامل.', 'Write the name of the kind of file in which each line is a whole JSON object.'), ['JSONL', 'jsonl', '.jsonl', 'JSON Lines', 'NDJSON', 'ndjson'], B('تضيف في الآخر بلا قراءة الملف كله، وسطر مكسور لا يفسد غيره.', 'You add at the end without reading the whole file, and one broken line does not spoil the others.'), {}),
    O(B('رتّب طريق القيمة من الصفحة إلى التاريخ.', 'Put the way of a value from the page to the history in order.'), [
      B('اقرأ النص من الصفحة', 'read the text from the page'),
      B('حوّله إلى رقم وعملة', 'turn it into a number and a currency'),
      B('افحص الصف بالعقد', 'check the row against the contract'),
      B('قارن الليلة كلها بأمس', 'compare the whole night with yesterday'),
      B('أضف السطور الجديدة', 'add the new lines')
    ], B('الإنذار قبل الكتابة، فالتاريخ لا يُعدّل بعد أن يُكتب.', 'The alarm comes before the writing, for a history is not changed once it is written.'))
  ]
};
