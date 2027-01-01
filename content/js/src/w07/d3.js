// JavaScript week 7, day 3 — Map and Set: the search that hides in a loop, a Map built once and asked many times, how a Map differs from a record, a Set for what is unique and for comparing two lists, and when each is the right one.
// Checked 2027-01-02 on Node 24 and in Edge. The times were measured on one computer, and only their relation is used.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('دفتر يُفتح على الاسم', 'A book that opens at the name'),
  goal: B('تستبدل البحث داخل الحلقة بـ`Map` تُبنى مرة واحدة، وتعرف متى يكفي سجل، وتحذف المكرر بـ`Set`، وتقارن قائمتين: من ذهب ومن جاء.',
        'Replace a search inside a loop with a `Map` that is built once, know when a record is enough, remove what is repeated with a `Set`, and compare two lists: who left, and who came.'),
  learn: [
    L(B('دفتر الهاتف أفضل من السؤال', 'A phone book is better than asking around'),
      B('الطلب فيه `customer: "C42"`، والاسم والجوال في قائمة أخرى. تحتاج إليهما معاً، لكل طلب.\n\nالطريقة التي تعرفها: `customers.find(c => c.id === order.customer)` داخل الحلقة. هي كمن يسأل الناس في الشارع واحداً واحداً: «هل أنت C42؟». ثم يعيد ذلك من أول الشارع لكل طلب!\n\nهذه الحلقة المخفية التي رأيتها أمس. 10,000 طلب و10,000 عميل تعني نحو 50 مليون سؤال.\n\n**البديل دفتر:** رتّبهم مرة واحدة، ثم افتح على الاسم مباشرة.\n\n```js\nconst byId = new Map(customers.map(c => [c.id, c]));\nbyId.get("C42")\n```\n\n‏`Map` دفتر من أزواج: مفتاح وقيمة. ‏`customers.map(…)` تصنع قائمة أزواج، و`new Map` تصنع منها الدفتر.\n\nقسناه على جهازنا:\n\n| الطلبات والعملاء | `find` في الحلقة | `Map` |\n|---|---|---|\n| 1,000 | 8 أجزاء من ألف من الثانية | أقل من 1 |\n| 10,000 | 428 | 4 |\n| 30,000 | 4,153 | 20 |\n\nلا تحفظ الأرقام، فهي لجهاز واحد. انظر إلى الشكل: الأول ينفجر، والثاني يمشي.\n\n**متى تبقى `find`؟** حين تسأل مرة واحدة. بناء دفتر لسؤال واحد عمل زائد.',
        'An order has `customer: "C42"`, and the name and phone are in another list. You need both together, for each order.\n\nThe way that you know: `customers.find(c => c.id === order.customer)` inside the loop. It is like asking the people in a street one by one: “are you C42?”. And then doing so again, from the start of the street, for each order!\n\nThis is the hidden loop that you saw yesterday. 10,000 orders and 10,000 customers mean about 50 million questions.\n\n**What to do instead: a book.** Put them in once, and then open it directly at the name.\n\n```js\nconst byId = new Map(customers.map(c => [c.id, c]));\nbyId.get("C42")\n```\n\nA `Map` is a book of pairs: a key and a value. `customers.map(…)` makes a list of pairs, and `new Map` makes the book out of it.\n\nWe measured it on our computer:\n\n| Orders and customers | `find` in the loop | `Map` |\n|---|---|---|\n| 1,000 | 8 milliseconds | less than 1 |\n| 10,000 | 428 | 4 |\n| 30,000 | 4,153 | 20 |\n\nDo not learn the numbers, they are from one computer. Look at the form: the first explodes, and the second walks.\n\n**When does `find` stay?** When you ask once. A book for one question is too much work.'),
      `const customers = [
  { id: "C1", name: "Reem", phone: "0501234567" },
  { id: "C2", name: "Fahad", phone: "0559876543" },
];
const orders = [
  { id: 7, customer: "C2", total: 185 },
  { id: 8, customer: "C1", total: 92 },
  { id: 9, customer: "C9", total: 240 },
];
console.log(customers.map(c => [c.id, c.name]));

const byId = new Map(customers.map(c => [c.id, c]));
for (const order of orders) {
  const who = byId.get(order.customer);
  console.log(\`#\${order.id} \${(who?.name ?? "unknown customer").padEnd(17)} \${order.total}\`);
}

const n = 3000;
const many = Array.from({ length: n }, (_, i) => ({ id: "C" + i }));
let asked = 0;
for (let i = 0; i < n; i++) many.find(c => { asked += 1; return c.id === "C" + i; });
console.log("questions with find:", asked, "| with a Map:", n);`,
      B('إذا تكرر المفتاح في القائمة فإن `new Map` تحتفظ **بالأخير** وتسكت. عميلان برقم `C1` يصيران واحداً. قارن: `byId.size === customers.length`. إذا لم يتساويا فعندك مفتاح مكرر، واعرفه قبل التقرير.', 'When a key is in the list twice, `new Map` keeps **the last one** and says nothing. Two customers with the number `C1` become one. Compare: `byId.size === customers.length`. If they are not equal you have a repeated key, and you want to know that before the report.'), { run: 'js' }),
    L(B('أبواب `Map`', 'The doors of a `Map`'),
      B('| تريد | تكتب |\n|---|---|\n| أن تضع | `stock.set("HB", 12)` |\n| أن تقرأ | `stock.get("HB")`، أو `undefined` |\n| أن تسأل | `stock.has("HB")` |\n| أن تحذف | `stock.delete("HB")` |\n| أن تعد | `stock.size`، بلا قوسين |\n| أن تمر | `for (const [sku, bags] of stock)` |\n\nوالعدّ الذي كتبته أمس بسجل:\n\n```js\ncount.set(city, (count.get(city) ?? 0) + 1);\n```\n\nالمرور عليه بترتيب الإضافة. وليس له `filter` ولا `map`، فافرده أولاً: `[...stock]` قائمة أزواج. و`[...stock.keys()]` المفاتيح، و`[...stock.values()]` القيم.\n\n```js\n[...stock].filter(([sku, bags]) => bags < 5)\n```\n\nالقوسان المربعان داخل السهم يفكّان الزوج إلى اسمين. تعرفهما من الأسبوع الخامس.\n\n**خطأ يقع فيه الجميع مرة:** ‏`stock["HB"] = 12`. لا خطأ يظهر! لكنك كتبت خانة على ظهر الدفتر، لا في صفحاته. ‏`stock.get("HB")` لا تجدها، و`size` صفر.',
        '| You want to | You write |\n|---|---|\n| put in | `stock.set("HB", 12)` |\n| read | `stock.get("HB")`, or `undefined` |\n| ask | `stock.has("HB")` |\n| remove | `stock.delete("HB")` |\n| count | `stock.size`, with no brackets |\n| go over it | `for (const [sku, bags] of stock)` |\n\nAnd the counting that you wrote yesterday with a record:\n\n```js\ncount.set(city, (count.get(city) ?? 0) + 1);\n```\n\nYou go over it in the order in which things were put in. It has no `filter` and no `map`, so spread it first: `[...stock]` is a list of pairs. `[...stock.keys()]` are the keys, and `[...stock.values()]` the values.\n\n```js\n[...stock].filter(([sku, bags]) => bags < 5)\n```\n\nThe square brackets in the arrow take the pair apart into two names. You know them from week 5.\n\n**A mistake that everybody makes once:** `stock["HB"] = 12`. No error shows! But you wrote a field on the back of the book, and not on its pages. `stock.get("HB")` does not find it, and `size` is zero.'),
      `const stock = new Map([["HB", 12], ["YG", 3]]);
stock.set("GIFT", 0);
stock.set("HB", stock.get("HB") - 2);
console.log(stock.size, stock.get("HB"), stock.has("GIFT"), stock.get("XX"));
console.log(stock.get("GIFT") ? "there" : "looks missing", "|", stock.has("GIFT") ? "there, with 0" : "missing");

for (const [sku, bags] of stock) console.log(sku.padEnd(5), bags);

const low = [...stock].filter(([, bags]) => bags < 5).map(([sku]) => sku);
console.log("order more:", low);

const count = new Map();
for (const city of ["RYD", "JED", "RYD"]) count.set(city, (count.get(city) ?? 0) + 1);
console.log(count, [...count.values()]);

const wrong = new Map();
wrong["HB"] = 12;
console.log(wrong.size, wrong.get("HB"));`,
      B('‏`if (stock.get(sku))` تعامل الصنف الذي كميته **صفر** كأنه غير موجود، فتقول الصفحة «لا نعرف هذا الصنف» بدل «نفد». لسؤال الوجود استعمل `has`.', '`if (stock.get(sku))` treats an item with **zero** bags as one that is not there, so the page says “we do not know this item” in place of “sold out”. To ask whether it is there, use `has`.'), { run: 'js' }),
    L(B('‏`Map` أم سجل؟', 'A `Map` or a record?'),
      B('السجل أيضاً مفتاح وقيمة. فلماذا اثنان؟\n\n| | سجل `{ }` | `Map` |\n|---|---|---|\n| المفاتيح | نصوص فقط | أي شيء، والرقم يبقى رقماً |\n| الترتيب | الأرقام أولاً، ثم الإضافة | الإضافة دائماً |\n| العدد | `Object.keys(x).length` | `x.size` |\n| أسماء موجودة من قبل | `toString`، `constructor` | لا شيء |\n| إلى JSON | مباشرة | يحتاج إلى سطر |\n\n**قاعدة تكفي:**\n\n- **سجل** حين تعرف أسماء الخانات وأنت تكتب: `order.name`، `order.total`.\n- ‏**`Map`** حين تأتي المفاتيح من البيانات: أرقام عملاء، ومدن، وأصناف.\n\n**احذر من النوع:** في `Map` المفتاح `1` والمفتاح `"1"` صفحتان مختلفتان. تقرأ الطلبات من ملف CSV فيأتي الرقم نصاً، والعملاء من JSON فيأتي رقماً. كل `get` تعيد `undefined`، وكل العملاء «غير معروفين»! وحّد النوع في المكانين: `String(c.id)`.\n\n**وإلى JSON:** ‏`JSON.stringify(stock)` تعطي `{}`، فيضيع كل شيء بلا خطأ. حوّله أولاً: `Object.fromEntries(stock)` ليصير سجلاً، أو `[...stock]` إذا كانت مفاتيحه أرقاماً.',
        'A record is a key and a value too. So why are there two?\n\n| | A record `{ }` | A `Map` |\n|---|---|---|\n| The keys | only texts | anything, and a number stays a number |\n| The order | numbers first, then as added | always as added |\n| How many | `Object.keys(x).length` | `x.size` |\n| Names that are there already | `toString`, `constructor` | none |\n| To JSON | directly | needs a line |\n\n**One rule is enough:**\n\n- **A record** when you know the names of the fields while you write: `order.name`, `order.total`.\n- **A `Map`** when the keys come from the data: numbers of customers, cities, items.\n\n**Take care with the kind:** in a `Map` the key `1` and the key `"1"` are two different pages. You read the orders from a CSV file, where the number is a text, and the customers from JSON, where it is a number. Each `get` gives `undefined`, and all the customers are “unknown”! Make them the same kind in both places: `String(c.id)`.\n\n**And to JSON:** `JSON.stringify(stock)` gives `{}`, so everything is lost, with no error. Change it first: `Object.fromEntries(stock)` makes it a record, or `[...stock]` if its keys are numbers.'),
      `const asRecord = {};
const asMap = new Map();
for (const year of ["first", 2027, 2025]) {
  asRecord[year] = true;
  asMap.set(year, true);
}
console.log(Object.keys(asRecord), [...asMap.keys()]);

const words = {};
console.log("constructor" in words, new Map().has("constructor"));

const customers = new Map([[1, "Reem"], [2, "Fahad"]]);
const fromCsv = "7,1,185".split(",");
console.log(customers.get(fromCsv[1]), customers.get(Number(fromCsv[1])));

const stock = new Map([["HB", 12], ["YG", 3]]);
console.log(JSON.stringify(stock));
console.log(JSON.stringify(Object.fromEntries(stock)));
const back = new Map(Object.entries(JSON.parse('{"HB":12,"YG":3}')));
console.log(back.get("YG"));`,
      B('‏`JSON.stringify` لـ`Map` هي `{}`، ولـ`Set` أيضاً. تحفظ الملف، وترى `{}`، وقد تكتشف ذلك بعد أسبوع. درس «يعود كما ذهب» من الأسبوع الخامس هنا بالضبط: احفظ، واقرأ، وقارن.', '`JSON.stringify` of a `Map` is `{}`, and of a `Set` too. You save the file, and a week later you find `{}` in it. The lesson “it comes back as it went” from week 5 is for exactly this: save, read, compare.'), { run: 'js' }),
    L(B('‏`Set`: كل شيء مرة واحدة', '`Set`: each thing only once'),
      B('‏`Set` كيس لا يقبل الشيء مرتين. تضع فيه «الرياض» عشر مرات، وفيه رياض واحدة.\n\n```js\nconst cities = [...new Set(orders.map(o => o.city))];\n```\n\nهذا السطر ستكتبه كل أسبوع: من الطلبات خذ المدن، احذف المكرر، وأعدها قائمة.\n\nأبوابه: `add` و`has` و`delete` و`size`.\n\nوفائدته الثانية السؤال السريع. ‏`list.includes(x)` تمر على القائمة، و`set.has(x)` تفتح الصفحة مباشرة. فإذا سألت داخل حلقة فاصنع `Set` قبلها.\n\n**ما معنى «الشيء نفسه»؟**\n\n- النصوص حرفاً بحرف: `"Reem"` و`"reem "` اثنان. نظّف قبل أن تضع.\n- السجلات بالمكان: `{ id: 1 }` و`{ id: 1 }` **اثنان**، لأنهما سجلان. كما في `===`.\n\nفلحذف الطلبات المكررة تحتاج إلى مفتاح. والحيلة من درس اليوم الأول: `Map` تحتفظ بقيمة واحدة لكل مفتاح:\n\n```js\n[...new Map(orders.map(o => [o.id, o])).values()]\n```\n\nيبقى **الأخير** لكل رقم، وهو ما تريده غالباً: آخر تعديل.',
        'A `Set` is a bag that does not take a thing twice. You put “Riyadh” into it ten times, and there is one Riyadh in it.\n\n```js\nconst cities = [...new Set(orders.map(o => o.city))];\n```\n\nYou will write this line each week: from the orders take the cities, remove what is repeated, and make it a list again.\n\nIts doors: `add`, `has`, `delete` and `size`.\n\nIts second use is the fast question. `list.includes(x)` goes over the list, and `set.has(x)` opens the page directly. So when you ask inside a loop, make a `Set` before it.\n\n**What does “the same thing” mean?**\n\n- Texts letter by letter: `"Reem"` and `"reem "` are two. Clean them before you put them in.\n- Records by their place: `{ id: 1 }` and `{ id: 1 }` are **two**, because they are two records. As with `===`.\n\nSo to remove repeated orders you need a key. The trick comes from the first lesson of today: a `Map` keeps one value for each key:\n\n```js\n[...new Map(orders.map(o => [o.id, o])).values()]\n```\n\nFor each number **the last one** stays, and most of the time that is what you want: the latest change.'),
      `const orders = [
  { id: 7, city: "RYD", total: 185 },
  { id: 8, city: "JED", total: 92 },
  { id: 9, city: "RYD", total: 240 },
  { id: 7, city: "RYD", total: 200 },
];
const cities = [...new Set(orders.map(o => o.city))];
console.log(cities, cities.length);

console.log(new Set(["Reem", "reem ", "REEM"]).size);
console.log(new Set(["Reem", "reem ", "REEM"].map(n => n.trim().toLowerCase())).size);
console.log(new Set([{ id: 1 }, { id: 1 }]).size);

const latest = [...new Map(orders.map(o => [o.id, o])).values()];
console.log(latest.map(o => \`#\${o.id} \${o.total}\`));

const seen = new Set();
const repeated = orders.filter(o => {
  if (seen.has(o.id)) return true;
  seen.add(o.id);
  return false;
});
console.log("came twice:", repeated.map(o => o.id));`,
      B('حذف المكرر بـ`Set` يخفي المشكلة أيضاً. طلب وصل مرتين قد يعني أن العميل دفع مرتين! اعرف كم حذفت: `orders.length - latest.length`، واكتبه في التقرير.', 'Removing what is repeated with a `Set` hides the problem too. An order that came twice may mean that a customer paid twice! Know how many you removed: `orders.length - latest.length`, and write it in the report.'), { run: 'js' }),
    L(B('قارن قائمتين', 'Compare two lists'),
      B('سؤالان يأتيان كل شهر: من اشترى في الشهر الماضي ولم يشترِ هذا الشهر؟ وما الأصناف التي في المتجر وليست في المخزن؟\n\nكلها أسئلة عن مجموعتين. و`Set` تجيب عنها بأسمائها:\n\n| السؤال | تكتب |\n|---|---|\n| في الأولى وليس في الثانية | `a.difference(b)` |\n| في الاثنتين | `a.intersection(b)` |\n| في أي منهما، بلا تكرار | `a.union(b)` |\n| هل كل الأولى في الثانية؟ | `a.isSubsetOf(b)` |\n\nكل واحدة تعطي `Set` جديدة، إلا الأخيرة فتعطي نعم أو لا.\n\nهذه الدوال جديدة: وصلت إلى كل المتصفحات الكبيرة في 2024، وإلى Node 22. إذا رأيت `difference is not a function` فالبرنامج الذي يشغّل كودك قديم. والشكل القديم يعمل في كل مكان، واقرأه حتى تعرفه حين تراه:\n\n```js\nlast.filter(name => !now.has(name))\n```\n\n**الاتجاه مهم:** ‏`last.difference(now)` من ذهبوا، و`now.difference(last)` الجدد. اعكسهما فترسل هدى «اشتقنا إليك» لمن وصل أمس.',
        'Two questions come each month: who bought last month and not this month? And which items are in the shop, but not in the store room?\n\nAll of these are questions about two groups. A `Set` answers them by their names:\n\n| The question | You write |\n|---|---|\n| in the first and not in the second | `a.difference(b)` |\n| in both | `a.intersection(b)` |\n| in either, with nothing repeated | `a.union(b)` |\n| is all of the first in the second? | `a.isSubsetOf(b)` |\n\nEach of them gives a new `Set`, but for the last, which gives a yes or a no.\n\nThese functions are new: they came to all the large browsers in 2024, and to Node 22. When you see `difference is not a function`, the program that runs your code is old. The old form works everywhere, so read it, and you will know it when you see it:\n\n```js\nlast.filter(name => !now.has(name))\n```\n\n**The direction matters:** `last.difference(now)` are those who left, and `now.difference(last)` the new ones. Turn them round, and Huda sends “we miss you” to those who came yesterday.'),
      `const last = new Set(["Reem", "Fahad", "Maha", "Abu Ali"]);
const now = new Set(["Reem", "Maha", "Noor"]);

console.log("gone:", [...last.difference(now)]);
console.log("new: ", [...now.difference(last)]);
console.log("stayed:", [...last.intersection(now)]);
console.log("all:", last.union(now).size, "=", last.size, "+", now.size, "-", last.intersection(now).size);

const needed = new Set(["name", "city", "phone"]);
const order = { name: "Reem", city: "RYD", note: "" };
const fields = new Set(Object.keys(order));
console.log(needed.isSubsetOf(fields), "missing:", [...needed.difference(fields)]);

const lastList = ["Reem", "Fahad", "Maha", "Abu Ali"];
console.log("the old form:", lastList.filter(name => !now.has(name)));`,
      B('الأسماء ليست مفاتيح جيدة. «Reem» الشهر الماضي و«Reem S.» هذا الشهر يُحسبان اثنين: واحداً ذهب، وواحداً جاء. قارن بما لا يتغير: رقم العميل، أو الجوال بعد تنظيفه.', 'Names are no good keys. “Reem” last month and “Reem S.” this month count as one who left and one who is new. Compare by what does not change: the number of the customer, or the phone after cleaning it.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف عميلاً ثانياً بالرقم `C1` واسم Maha. أي الاسمين يخرج؟', 'In the first example add a second customer with the number `C1` and the name Maha. Which name comes out?', '‏`Maha`، الأخير. و`byId.size` تبقى 2 مع ثلاثة عملاء.', '`Maha`, the last one. And `byId.size` stays 2, with three customers.'),
    P('في المثال الأول غيّر 3000 إلى 6000 واقرأ عدد الأسئلة.', 'In the first example change 3000 to 6000, and read the number of questions.', 'من 4,501,500 إلى 18,003,000: أربعة أضعاف.', 'From 4,501,500 to 18,003,000: four times as many.'),
    P('في المثال الثاني اطبع الأصناف مرتبة من الأقل كمية.', 'In the second example print the items in order, with the fewest bags first.', '‏`[...stock].toSorted((a, b) => a[1] - b[1])`', '`[...stock].toSorted((a, b) => a[1] - b[1])`'),
    P('في المثال الثالث احفظ `customers` إلى JSON ثم اقرأه. هل بقي المفتاح رقماً؟', 'In the third example save `customers` to JSON and read it back. Is the key still a number?', 'بـ`[...customers]` نعم. وبـ`Object.fromEntries` يصير نصاً.', 'With `[...customers]` yes. With `Object.fromEntries` it becomes a text.'),
    P('في المثال الرابع أضف `seen.size` في آخر سطر. ماذا يساوي؟', 'In the fourth example add `seen.size` to the last line. What is it?', '3: عدد الأرقام المختلفة.', '3: how many different numbers there are.'),
    P('في المثال الخامس أضف `phone` إلى `order` واقرأ السطر من جديد.', 'In the fifth example add a `phone` to `order`, and read the line again.', '`true missing: []`', '`true missing: []`')
  ],
  drills: [
    D(B('اكتب `indexBy(list, key)`: ‏`Map` من قيمة هذه الخانة إلى السجل.', 'Write `indexBy(list, key)`: a `Map` from the value of this field to the record.'),
      `function indexBy(list, key) {
  const index = new Map();
  for (const item of list) index[item[key]] = item;
  return index;
}`,
      { test: `const m = indexBy([{ id: 7, n: 'a' }, { id: 8, n: 'b' }], 'id')
expect(m.size, 2, 'size')
expect(m.get(8), { id: 8, n: 'b' }, 'get(8)')
expect(indexBy([], 'id').size, 0, 'an empty list')` },
      [B('كُتبت الخانات على ظهر الدفتر.', 'The fields were written on the back of the book.'), B('‏`index.set(item[key], item)`', '`index.set(item[key], item)`')],
      `function indexBy(list, key) {
  return new Map(list.map(item => [item[key], item]));
}`),
    D(B('أضف اسم العميل إلى كل طلب: `withNames(orders, customers)`. يجب أن تكون سريعة مع 20,000.', 'Add the name of the customer to each order: `withNames(orders, customers)`. It has to be fast with 20,000.'),
      `function withNames(orders, customers) {
  return orders.map(o => ({ ...o, name: customers.find(c => c.id === o.customer)?.name ?? null }));
}`,
      { test: `expect(withNames([{ id: 7, customer: 'C2' }, { id: 8, customer: 'C9' }], [{ id: 'C1', name: 'Reem' }, { id: 'C2', name: 'Fahad' }]), [{ id: 7, customer: 'C2', name: 'Fahad' }, { id: 8, customer: 'C9', name: null }], 'two orders')
let reads = 0
const cs = Array.from({ length: 20000 }, (_, i) => ({ get id() { reads += 1; return 'C' + i }, name: 'N' + i }))
const os = Array.from({ length: 200 }, (_, i) => ({ id: i, customer: 'C' + (19999 - i) }))
expect(withNames(os, cs)[0].name, 'N19999', 'the last customer')
assert(reads < 100000, 'the list of customers was read ' + reads + ' times: build the Map once')` },
      [B('ابنِ الدفتر مرة واحدة، قبل `orders.map`.', 'Build the book once, before `orders.map`.'), B('‏`const byId = new Map(customers.map(c => [c.id, c]));` ثم `byId.get(o.customer)`', '`const byId = new Map(customers.map(c => [c.id, c]));`, and then `byId.get(o.customer)`')],
      `function withNames(orders, customers) {
  const byId = new Map(customers.map(c => [c.id, c]));
  return orders.map(o => ({ ...o, name: byId.get(o.customer)?.name ?? null }));
}`),
    D(B('اكتب `uniqueCities(orders)`: المدن بلا تكرار، بعد حذف المسافات وتكبير الحروف، مرتبة.', 'Write `uniqueCities(orders)`: the cities with nothing repeated, after taking away spaces and making the letters large, in order.'),
      `function uniqueCities(orders) {
  return [...new Set(orders.map(o => o.city))];
}`,
      { test: `expect(uniqueCities([{ city: 'ryd ' }, { city: 'JED' }, { city: 'RYD' }]), ['JED', 'RYD'], 'two cities')
expect(uniqueCities([]), [], 'no orders')` },
      [B('نظّف قبل أن تضع في الكيس.', 'Clean before you put it into the bag.'), B('‏`o.city.trim().toUpperCase()` في `map`، و`.toSorted()` في الآخر.', '`o.city.trim().toUpperCase()` in the `map`, and `.toSorted()` at the end.')],
      `function uniqueCities(orders) {
  return [...new Set(orders.map(o => o.city.trim().toUpperCase()))].toSorted();
}`),
    D(B('اكتب `gone(last, now)`: قائمتان من أرقام العملاء، ويخرج من كانوا ولم يعودوا.', 'Write `gone(last, now)`: two lists with numbers of customers. Out come those who were there, and did not come back.'),
      `function gone(last, now) {
  return now.filter(id => !last.includes(id));
}`,
      { test: `expect(gone(['C1', 'C2', 'C3'], ['C2', 'C4']), ['C1', 'C3'], 'two left')
expect(gone(['C1'], ['C1']), [], 'nobody left')
expect(gone([], ['C1']), [], 'nobody was there')` },
      [B('الاتجاه معكوس.', 'The direction is turned round.'), B('‏`[...new Set(last).difference(new Set(now))]`، أو `last.filter` مع `has`.', '`[...new Set(last).difference(new Set(now))]`, or `last.filter` with `has`.')],
      `function gone(last, now) {
  return [...new Set(last).difference(new Set(now))];
}`),
    D(B('اكتب `firstRepeated(list)`: أول قيمة ظهرت للمرة الثانية، أو `null`.', 'Write `firstRepeated(list)`: the first value that came for the second time, or `null`.'),
      `function firstRepeated(list) {
  const seen = new Set();
  
}`,
      { test: `expect(firstRepeated([7, 8, 9, 8, 7]), 8, '8 comes back first')
expect(firstRepeated([1, 2]), null, 'nothing repeated')
expect(firstRepeated([0, 0]), 0, 'zero twice')` },
      [B('في الحلقة: اسأل أولاً، ثم أضف.', 'In the loop: ask first, and then add.'), B('‏`if (seen.has(x)) return x; seen.add(x);`', '`if (seen.has(x)) return x; seen.add(x);`')],
      `function firstRepeated(list) {
  const seen = new Set();
  for (const x of list) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return null;
}`)
  ],
  code: [
    C(B('قارن شهرين، بأرقام العملاء', 'Compare two months, by the numbers of the customers'), `// months.mjs    node months.mjs    who left, who is new, and who stayed
const customers = new Map([["C1", "Reem"], ["C2", "Fahad"], ["C3", "Maha"], ["C4", "Abu Ali"], ["C5", "Noor"]]);
const orders = [
  { customer: "C1", month: "2026-12" }, { customer: "C2", month: "2026-12" }, { customer: "C4", month: "2026-12" },
  { customer: "C1", month: "2026-12" }, { customer: "C1", month: "2027-01" }, { customer: "C5", month: "2027-01" },
  { customer: "C9", month: "2027-01" },
];
const buyers = month => new Set(orders.filter(o => o.month === month).map(o => o.customer));
const names = ids => [...ids].map(id => customers.get(id) ?? \`\${id} (not in the list)\`).join(", ") || "nobody";

const before = buyers("2026-12"), after = buyers("2027-01");
console.log("Left:   ", names(before.difference(after)));
console.log("New:    ", names(after.difference(before)));
console.log("Stayed: ", names(before.intersection(after)));
console.log("Never bought:", names(new Set(customers.keys()).difference(before.union(after))));
console.log(\`\${Math.round(before.intersection(after).size / before.size * 100)}% of those of 2026-12 came back\`);`, { node: 1 })
  ],
  words: [
    W('set', 'مجموعة لا يتكرر فيها شيء', 'a group in which nothing is repeated', 'Put the cities into a set.'),
    W('unique', 'لا مثيل له في القائمة', 'the only one of its kind in the list', 'Each order has a unique number.'),
    W('pair', 'شيئان معاً', 'two things that go together', 'A Map is a list of pairs.'),
    W('union', 'كل ما في المجموعتين', 'all that is in both groups together', 'The union has five customers.'),
    W('intersection', 'ما هو في المجموعتين معاً', 'what is in both groups at once', 'The intersection is those who stayed.'),
    W('difference', 'ما في الأولى وليس في الثانية', 'what is in the first and not in the second', 'The difference is those who left.')
  ],
  read: [
    R('javascript.info: Map and Set', 'https://javascript.info/map-set', 'كل الأبواب، ومعها تمارين قصيرة.', 'All the doors, with short tasks.'),
    R('MDN: Set', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set', 'ومنها رسوم `union` و`difference` والبقية.', 'With pictures of `union`, `difference` and the others.')
  ],
  challenge: B('اكتب قائمتين حقيقيتين: ما اشتريته من البقالة هذا الأسبوع، وما اشتريته في الأسبوع الذي قبله. ما الذي في الاثنتين؟ ما الذي تركته؟ ما الجديد؟ هل وقعت في فخ الأسماء: «لبن» و«لبن كامل»؟ اكتب كيف حللته.',
        'Write two real lists: what you bought at the grocery this week, and the week before. What is in both? What did you leave out? What is new? Did you fall into the trap of names, “milk” and “full milk”? Write how you solved it.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst m = new Map([["a", 1], ["b", 2], ["a", 3]]);\nconsole.log(m.size, m.get("a"));\n```', 'What does this code print?\n\n```js\nconst m = new Map([["a", 1], ["b", 2], ["a", 3]]);\nconsole.log(m.size, m.get("a"));\n```'), ['2 3'], B('المفتاح المكرر يكتب فوق الأول، فيبقى مفتاحان.', 'A repeated key writes over the first, so two keys are left.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst m = new Map([[1, "x"]]);\nconsole.log(m.get("1"), m.has(1));\n```', 'What does this code print?\n\n```js\nconst m = new Map([[1, "x"]]);\nconsole.log(m.get("1"), m.has(1));\n```'), ['undefined true'], B('الرقم 1 والنص "1" مفتاحان مختلفان في `Map`.', 'The number 1 and the text "1" are two different keys in a `Map`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst s = new Set([3, 1, 3, 2, 1]);\ns.add(2);\nconsole.log(s.size, [...s].join(""));\n```', 'What does this code print?\n\n```js\nconst s = new Set([3, 1, 3, 2, 1]);\ns.add(2);\nconsole.log(s.size, [...s].join(""));\n```'), ['3 312'], B('يبقى أول ظهور لكل رقم، وبالترتيب الذي أُضيف به.', 'The first time of each number stays, in the order of adding.'), {}),
    Q(B('‏`find` داخل حلقة على 10,000 طلب و10,000 عميل. ما أول ما تفعله؟', 'A `find` in a loop over 10,000 orders and 10,000 customers. What do you do first?'), [
      B('تبني `Map` قبل الحلقة', 'build a `Map` before the loop'),
      B('تبني `Map` داخل الحلقة', 'build a `Map` inside the loop'),
      B('تستبدل `find` بـ`filter`', 'put a `filter` in place of the `find`'),
      B('ترتّب العملاء بالاسم', 'sort the customers by name')
    ], B('تُبنى مرة واحدة. وبناؤها في الداخل يعيد المشكلة نفسها.', 'It is built once. Building it inside brings back the same problem.')),
    Q(B('الكمية صفر، و`if (stock.get(sku))` قالت «غير موجود». ما السؤال الصحيح؟', 'There are zero bags, and `if (stock.get(sku))` said “not there”. What is the right question?'), [
      '`stock.has(sku)`',
      '`stock[sku] >= 0`',
      '`stock.size > 0`',
      '`stock.get(sku) > 0`'
    ], B('الصفر «لا» في الشرط، و`has` تسأل عن المفتاح لا عن القيمة.', 'Zero is a no in a condition, and `has` asks about the key, not the value.')),
    Q(B('حفظت `Map` بـ`JSON.stringify` فوجدت `{}` في الملف. ما الإصلاح؟', 'You saved a `Map` with `JSON.stringify`, and found `{}` in the file. What is the repair?'), [
      B('‏`Object.fromEntries` قبل الحفظ', '`Object.fromEntries` before you save'),
      B('مسافات أكثر في `stringify`', 'more spaces in the `stringify`'),
      B('كلمة `await` قبل السطر', 'the word `await` before the line'),
      B('حذف المفاتيح المكررة', 'removing repeated keys')
    ], B('‏JSON لا تعرف `Map`. حوّلها إلى سجل أو إلى قائمة أزواج.', 'JSON does not know a `Map`. Change it into a record, or into a list of pairs.')),
    Q(B('‏`new Set(orders)` لم تحذف طلباً وصل مرتين بالرقم نفسه. لماذا؟', '`new Set(orders)` did not remove an order that came twice with the same number. Why?'), [
      B('هما سجلان مختلفان', 'they are two different records'),
      B('‏`Set` للأرقام فقط', 'a `Set` is only for numbers'),
      B('يجب ترتيبها أولاً', 'they have to be sorted first'),
      B('‏`Set` لا تقبل أكثر من مفتاح', 'a `Set` takes only one key')
    ], B('السجلات تُقارن بالمكان. استعمل `Map` بمفتاح هو رقم الطلب.', 'Records are compared by their place. Use a `Map`, with the number of the order as the key.')),
    Q(B('‏`now.difference(last)` ماذا تعطي؟', 'What does `now.difference(last)` give?'), [
      B('الجدد هذا الشهر', 'those who are new this month'),
      B('من ذهبوا بعد الشهر الماضي', 'those who left after last month'),
      B('من اشتروا في الشهرين', 'those who bought in both months'),
      B('الفرق بين العددين', 'how much the numbers differ')
    ], B('ما في الأولى وليس في الثانية، فالاتجاه يغيّر الجواب.', 'What is in the first and not in the second, so the direction changes the answer.')),
    O(B('تضيف أسماء العملاء إلى الطلبات. رتّب:', 'You add the names of customers to orders. Put it in order.'), [
      B('وحّد نوع الرقم في القائمتين', 'make the numbers the same kind in both lists'),
      B('ابنِ `Map` من العملاء', 'build a `Map` of the customers'),
      B('قارن `size` بطول القائمة', 'compare its `size` with the length of the list'),
      B('مر على الطلبات و`get` لكل واحد', 'go over the orders, with a `get` for each'),
      B('اكتب جواباً واضحاً لمن لم يوجد', 'write a clear answer for those not found')
    ], B('الفحص قبل البحث: مفتاح مكرر أو نوع آخر يفسد كل ما بعده.', 'Check before you search: a repeated key or another kind spoils all that comes after.'))
  ]
};
