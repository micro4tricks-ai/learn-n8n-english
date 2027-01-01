// JavaScript week 4, day 5 — numbers that tell the truth: the mean and the middle one, the same order twice, a list for each city, a table of text whose headings name the fields, and shares that should add up to 100.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أرقام تقول الحقيقة', 'Numbers that tell the truth'),
  goal: B('تصف قائمة أرقام بصدق، وتكتشف الطلب المكرر، وتجمع السجلات حسب المدينة، وتقرأ جدولاً بعناوينه، وتكتب نسبة لا تخدع.',
        'Describe a list of numbers honestly, find an order that came twice, group records by city, read a table by its headings, and write a share that does not fool anybody.'),
  learn: [
    L(B('المتوسط والذي في الوسط', 'The mean, and the one in the middle'),
      B('«متوسط الطلب عندنا 330 ريالاً!» قالها سامي. ونظرت هدى إلى الطلبات: 60 و80 و90 و100 و1320. أربعة من خمسة أقل من 110. الرقم صحيح، والصورة كاذبة.\n\n**المتوسط** يوزع كل المال بالتساوي، فطلب شركة واحدة يرفعه للجميع.\n\n**الوسيط** هو الذي يقف **في الوسط** بعد الترتيب: 90. نصف الطلبات أقل منه ونصفها أكثر. وطلب الشركة لا يحركه، ولو كان مليوناً.\n\nكيف تحسبه:\n\n1. رتّب نسخة **كأرقام**.\n2. العدد فردي؟ المكان `Math.floor(length / 2)`.\n3. العدد زوجي؟ اثنان في الوسط، فخذ متوسطهما.\n\n**أيهما تقول؟** للمال الكلي وللخطة: المتوسط، لأن المتوسط في العدد هو المجموع. ولتصف «الطلب المعتاد»: الوسيط. وإذا ابتعدا كثيراً فهذا خبر في ذاته: عندك قلة كبيرة جداً. اذكر الاثنين، واذكر العدد: متوسط من 5 طلبات ليس كمتوسط من 500.',
        '“Our average order is 330 riyals!” said Sami. And Huda looked at the orders: 60, 80, 90, 100 and 1320. Four of the five are below 110. The number is right, and the picture is false.\n\n**The mean** hands all the money out in equal parts, so one order of a company lifts it for all.\n\n**The median** is the one that stands **in the middle** after sorting: 90. Half of the orders are below it, and half above. The order of the company does not move it, even if it were a million.\n\nHow you work it out:\n\n1. Sort a copy **as numbers**.\n2. Is the count odd? It is at the place `Math.floor(length / 2)`.\n3. Is the count even? Two are in the middle, so take their mean.\n\n**Which do you say?** For all the money and for a plan: the mean, as the mean times the count is the sum. To describe “a usual order”: the median. When they are far apart, this is news in itself: you have a few that are very large. Say both, and say the count: a mean of 5 orders is not like a mean of 500.'),
      `const totals = [90, 1320, 60, 100, 80];
let sum = 0;
for (const t of totals) {
  sum += t;
}
const sorted = totals.toSorted((a, b) => a - b);
const middle = Math.floor(sorted.length / 2);
const median = sorted.length % 2 === 1
  ? sorted[middle]
  : (sorted[middle - 1] + sorted[middle]) / 2;

console.log(sorted);
console.log("mean", sum / totals.length, "- median", median, "- orders", totals.length);`,
      B('الوسيط على قائمة **غير مرتبة** يعطي رقماً معقولاً بالصدفة: هنا `totals[2]` هي 60. ومع `sort()` بلا دالة يأتي 1320 بين 100 و60. رتّب، وكأرقام.', 'The median of a list that is **not sorted** gives a number that looks fine, by chance: here `totals[2]` is 60. And with a `sort()` without a function, 1320 stands between 100 and 60. Sort, and as numbers.'), { run: 'js' }),
    L(B('الطلب نفسه مرتين', 'The same order twice'),
      B('ضغط العميل الزر مرتين، أو أرسل سامي الملف يومين متتاليين. المبيعات تضاعفت على الورق.\n\nللقيم البسيطة توجد **`Set`**: مجموعة لا تقبل المكرر.\n\n- `new Set(phones).size` كم رقماً **مختلفاً**.\n- `[...new Set(cities)]` قائمة بلا تكرار، بالترتيب الذي ظهرت به.\n- `seen.has(id)` هل رأيته؟ و`seen.add(id)` تذكّره.\n\nوللسجلات: `new Set(orders)` لا تفعل شيئاً، لأن كل سجل عنوان مختلف. اختر **ما الذي يجعلهما الطلب نفسه**، وتذكّره وأنت تمر. رقم الطلب هو الأفضل.\n\nولا يوجد رقم؟ اسم ومدينة ومبلغ معاً؟ احذر: قد تشتري ريم الشيء نفسه مرتين في يوم واحد، وهذا طلبان حقيقيان! لا تحذف بصمت. عُدّها واعرضها، ودع إنساناً يقرر.\n\nونظّف قبل أن تسأل: `"050 123"` و`"050123"` رقمان مختلفان عند `Set`.',
        'The customer pressed the button twice, or Sami sent the file on two days in a row. On paper the sales have doubled.\n\nFor simple values there is a **`Set`**: a group that does not take the same thing twice.\n\n- `new Set(phones).size` is how many **different** numbers there are.\n- `[...new Set(cities)]` is a list with no repeats, in the order in which they showed up.\n- `seen.has(id)`: have I seen it? And `seen.add(id)`: remember it.\n\nFor records `new Set(orders)` does nothing, as each record is a different address. Choose **what makes two of them the same order**, and remember it as you go. The number of the order is best.\n\nThere is no number? The name, the city and the amount together? Take care: Reem may buy the same thing twice in a day, and those are two real orders! Do not remove in silence. Count them and show them, and let a person decide.\n\nAnd clean before you ask: `"050 123"` and `"050123"` are two different numbers for a `Set`.'),
      `const cities = ["RYD", "JED", "RYD", "DMM", "JED"];
console.log([...new Set(cities)], new Set(cities).size);

const orders = [
  { id: 101, name: "Reem", total: 185 },
  { id: 102, name: "Fahad", total: 310 },
  { id: 101, name: "Reem", total: 185 },
];
const seen = new Set();
const unique = [];
const repeated = [];
for (const order of orders) {
  if (seen.has(order.id)) {
    repeated.push(order.id);
  } else {
    seen.add(order.id);
    unique.push(order);
  }
}
console.log(unique.length, "orders, repeated:", repeated);
console.log(new Set(orders).size);`,
      B('مكرران بالرقم نفسه والمبلغ **مختلف** ليسا تكراراً، بل تعديلاً: الأول القديم والثاني الصحيح. من يبقي الأول دائماً يحفظ السعر الخاطئ. قارن قبل أن تترك.', 'Two with the same number and a **different** amount are not a repeat, but a change: the first is the old one and the second is right. Whoever always keeps the first keeps the wrong price. Compare before you leave one out.'), { run: 'js' }),
    L(B('قائمة لكل مدينة', 'A list for each city'),
      B('في الأسبوع الثالث عددت الطلبات لكل مدينة في جدول: المفتاح مدينة، والقيمة رقم. الآن تريد **الطلبات نفسها** لكل مدينة، لتحسب وسيطها أو تطبعها. فالقيمة تصير قائمة:\n\n`{ RYD: [سجل, سجل], JED: [سجل] }`\n\nوفي كل دورة سؤال واحد: هل للمدينة قائمة؟\n\n1. `groups[city] ??= [];` إذا لم توجد فابدأ بقائمة فارغة.\n2. `groups[city].push(order);` أضف.\n\n`??=` هي `??` التي تعرفها، وتكتب الناتج في مكانه: «إذا كان ناقصاً فضع هذا». وتعمل مع العد أيضاً: `counts[city] ??= 0; counts[city] += 1;`.\n\nبلا السطر الأول: `undefined.push` خطأ يوقف البرنامج. وهذا أفضل من `NaN` الأسبوع الماضي، لأنه يصرخ.\n\nثم تمر على المجموعات: `for (const [city, list] of Object.entries(groups))`. تعطيك `Object.entries` أزواجاً، والتوزيع من أول أمس يسمّيهما.\n\nمن حلقة واحدة إلى كل أسئلة المدن: العدد `list.length`، والمجموع، والأكبر، والوسيط.',
        'In week 3 you counted the orders of each city in a table: the key is a city, and the value a number. Now you want **the orders themselves** of each city, to work out a median or to print them. So the value becomes a list:\n\n`{ RYD: [record, record], JED: [record] }`\n\nIn each round there is one question: does the city have a list?\n\n1. `groups[city] ??= [];` when there is none, begin with an empty list.\n2. `groups[city].push(order);` adds to it.\n\n`??=` is the `??` that you know, and it writes the result in its place: “when it is missing, put this in”. It works for counting too: `counts[city] ??= 0; counts[city] += 1;`.\n\nWithout the first line `undefined.push` is an error that stops the program. That is better than the `NaN` of last week, as it is loud.\n\nThen you go over the groups: `for (const [city, list] of Object.entries(groups))`. `Object.entries` gives you pairs, and you hand them out to two names, as on day 3.\n\nFrom one loop you get to all the questions about cities: the count `list.length`, the sum, the largest and the median.'),
      `const orders = [
  { name: "Reem", city: "RYD", total: 185 },
  { name: "Fahad", city: "JED", total: 310 },
  { name: "Maha", city: "RYD", total: 92 },
];
const groups = {};
for (const order of orders) {
  groups[order.city] ??= [];
  groups[order.city].push(order);
}
for (const [city, list] of Object.entries(groups)) {
  let sum = 0;
  const names = [];
  for (const order of list) {
    sum += order.total;
    names.push(order.name);
  }
  const word = list.length === 1 ? "order" : "orders";
  console.log(\`\${city}: \${list.length} \${word}, \${sum} SAR, \${names.join(" and ")}\`);
}`,
      B('مفاتيح تشبه الأرقام تقفز إلى الأول مرتبة: `{ b: 1, 10: 1, 2: 1 }` تُقرأ 2 ثم 10 ثم b. لا تعتمد على ترتيب المفاتيح في تقرير. رتّب قائمة.', 'Keys that look like numbers jump to the front, sorted: `{ b: 1, 10: 1, 2: 1 }` is read as 2, then 10, then b. Do not rely on the order of keys in a report. Sort a list.'), { run: 'js' }),
    L(B('رؤوس الأعمدة تسمّي الخانات', 'The headings name the fields'),
      B('صدّرت هدى جدولاً من Excel بصيغة CSV: سطر لكل صف، وفاصلة بين الأعمدة، والسطر الأول عناوين. قبل يومين وزّعت بالمكان، وعرفت الخطر: عمود جديد في الأول يفسد كل شيء.\n\nالحل: **اقرأ العناوين**، واجعلها أسماء الخانات.\n\n1. `const [head, ...rows] = text.trim().split("\\n");`\n2. `const fields = head.split(",");`\n3. لكل صف سجل فارغ `{}`، ولكل عمود: `record[fields[i]] = parts[i];`\n\nفصار `record.total` صحيحاً أينما كان العمود. وعمود زائد لا يضر.\n\n**وإذا غيّر أحدهم العنوان؟** `Total` بدل `total`. فكل الخانات `undefined`، والمجموع `NaN`. اسأل مرة واحدة قبل الحلقة: هل كل عنوان أحتاج إليه موجود؟ وإذا نقص فقل أي واحد، وتوقف.\n\nونظّف العناوين: `trim` و`toLowerCase`. ملفات Excel تبدأ أحياناً بعلامة مخفية `\\uFEFF`، فيصير أول عنوان غير ما تراه. وهنا يحذفها `trim`.\n\nكل القيم نصوص. حوّل الأرقام عند إنشاء السجل.\n\nوالفاصلة داخل القيمة، `"Riyadh, Olaya"`، تكسر `split`. قراءة CSV كاملة في الأسبوع 19.',
        'Huda exported a table from Excel as CSV: one line for each row, a comma between the columns, and headings in the first line. Two days ago you handed parts out by place, and you know the danger: a new column at the front spoils everything.\n\nThe answer: **read the headings**, and let them name the fields.\n\n1. `const [head, ...rows] = text.trim().split("\\n");`\n2. `const fields = head.split(",");`\n3. For each row an empty record `{}`, and for each column: `record[fields[i]] = parts[i];`\n\nNow `record.total` is right, wherever the column is. And one column too many does no harm.\n\n**And when somebody changes a heading?** `Total` in place of `total`. Then each field is `undefined`, and the sum is `NaN`. Ask once, before the loop: is each heading there that I need? When one is missing, say which, and stop.\n\nClean the headings: `trim` and `toLowerCase`. Files from Excel at times begin with a hidden mark, `\\uFEFF`, so the first heading is not what you see. Here `trim` takes it off.\n\nAll the values are text. Turn the numbers into numbers when you make the record.\n\nA comma inside a value, as in `"Riyadh, Olaya"`, breaks `split`. Reading all of CSV comes in week 19.'),
      `const text = "\\uFEFFId,City, Total\\n101,RYD,185\\n102,JED,310\\n";
const [head, ...rows] = text.trim().split("\\n");
const fields = [];
for (const name of head.split(",")) {
  fields.push(name.trim().toLowerCase());
}
console.log(fields);

for (const need of ["city", "total"]) {
  if (!fields.includes(need)) {
    console.log(\`The column "\${need}" is missing.\`);
  }
}

const orders = [];
for (const row of rows) {
  const parts = row.split(",");
  const record = {};
  for (let i = 0; i < fields.length; i++) {
    record[fields[i]] = parts[i]?.trim() ?? "";
  }
  record.total = Number(record.total);
  orders.push(record);
}
console.log(orders);`,
      B('صف ناقص فيه عمود واحد أقل لا يعطي خطأ: القيم تنزاح يساراً، والمبلغ يصير مدينة. قارن `parts.length` مع `fields.length` في كل صف.', 'A row with one column too few gives no error: the values move to the left, and the amount becomes a city. Compare `parts.length` with `fields.length` for each row.'), { run: 'js' }),
    L(B('النسبة: من ماذا؟', 'A share: of what?'),
      B('«الرياض 46%». من عدد الطلبات، أم من المبلغ؟ رقمان مختلفان، وكلاهما صحيح. اكتب دائماً من ماذا: `46% of sales`.\n\nالحساب: `part / whole * 100`. والكل هو المجموع **بعد** الحلقة. من يقسم داخل الحلقة يقسم على مجموع لم يكتمل.\n\n**وأكثر المشاكل من ثلاثة أشياء:**\n\n- **الكل صفر:** يوم بلا مبيعات يعطي `NaN%`. اسأل أولاً.\n- **التقريب:** ثلاثة أثلاث: 33 و33 و33. المجموع 99! لا تخبئ الواحد الناقص في آخر سطر. اعرض خانة عشرية، أو اكتب «قد لا يكون المجموع 100 بسبب التقريب».\n- **التغيّر:** `(now - before) / before * 100`. من 200 إلى 300 زيادة 50%. ومن 300 إلى 200 نقص 33%، لا 50! لأن «من ماذا» تغيّرت. ومن صفر لا توجد نسبة: قل «جديد».\n\nونسبة من عدد صغير تخدع: «100% من طلبات تبوك تأخرت»، وهو طلب واحد. اكتب العدد بجانبها دائماً.',
        '“Riyadh has 46%.” Of the number of orders, or of the money? These are two different numbers, and both are right. Always write of what: `46% of sales`.\n\nThe calculation: `part / whole * 100`. The whole is the sum **after** the loop. Whoever divides inside the loop divides by a sum that is not complete.\n\n**Most of the trouble comes from three things:**\n\n- **The whole is zero:** a day with no sales gives `NaN%`. Ask first.\n- **Rounding:** three thirds are 33, 33 and 33. Together 99! Do not hide the missing one in the last line. Show one more digit, or write “may not add up to 100 because of rounding”.\n- **A change:** `(now - before) / before * 100`. From 200 to 300 is 50% more. From 300 to 200 is 33% less, and not 50! Because “of what” is different. And from zero there is no percentage: say “new”.\n\nA share of a small number fools people: “100% of the orders to Tabuk were late”, and it was one order. Always write the count next to it.'),
      `const sales = { RYD: 3200, JED: 2400, DMM: 1400 };
let all = 0;
for (const amount of Object.values(sales)) {
  all += amount;
}
let shown = 0;
for (const [city, amount] of Object.entries(sales)) {
  const share = all === 0 ? 0 : Math.round(amount / all * 100);
  shown += share;
  console.log(\`\${city}: \${share}% of sales\`);
}
console.log("together", shown);

const before = 300;
const now = 200;
console.log(before === 0 ? "new" : \`\${((now - before) / before * 100).toFixed(1)}%\`);
console.log(Math.round(100 / 3) * 3);`,
      B('متوسط النسب ليس نسبة الكل! فرع نجح في 1 من 1 (100%)، وفرع في 50 من 100 (50%). المتوسط 75%، والحقيقة 51 من 101. اجمع الأعداد ثم اقسم.', 'The mean of shares is not the share of all! One branch was on time in 1 of 1 (100%), and another in 50 of 100 (50%). The mean is 75%, and the truth is 51 of 101. Add the counts, and then divide.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف طلباً سادساً بـ120.', 'In the first example add a sixth order of 120.', 'الوسيط 95: متوسط 90 و100.', 'The median is 95: the mean of 90 and 100.'),
    P('في المثال الأول اجعل 1320 مليوناً.', 'In the first example make the 1320 a million.', 'المتوسط يقفز، والوسيط يبقى 90.', 'The mean jumps, and the median stays 90.'),
    P('في المثال الثاني اجعل مبلغ الطلب الثالث 190، واطبع المكرر الذي اختلف مبلغه.', 'In the second example make the amount of the third order 190, and print a repeat whose amount is different.', 'جد الأول بـ`unique.find(o => o.id === order.id)` وقارن `total`.', 'Find the first with `unique.find(o => o.id === order.id)`, and compare the `total`.'),
    P('في المثال الثالث اطبع لكل مدينة أكبر طلب فيها.', 'In the third example print the largest order of each city.', '‏`RYD: Reem` و`JED: Fahad`.', '`RYD: Reem` and `JED: Fahad`.'),
    P('في المثال الرابع غيّر `City` إلى `Town`.', 'In the fourth example change `City` to `Town`.', '‏`The column "city" is missing.`', '`The column "city" is missing.`'),
    P('في المثال الأخير أضف مدينة بمبلغ 20، واقرأ النسب.', 'In the last example add a city with 20, and read the shares.', '‏`0% of sales` لمدينة باعت فعلاً. اكتب `<1%` بدلاً منها.', '`0% of sales` for a city that did sell something. Write `<1%` in its place.')
  ],
  drills: [
    D(B('ضع الوسيط في `median`.', 'Put the median into `median`.'),
      `const totals = [300, 9, 45, 1000, 20];
const sorted = totals.toSorted();
const median = sorted[2];`,
      { test: `expect(median, 45, 'median')` },
      [B('بلا دالة يُرتب كنص. اطبع `sorted` وانظر.', 'With no function it is sorted as text. Print `sorted`, and look.'), B('‏`toSorted((a, b) => a - b)`', '`toSorted((a, b) => a - b)`')],
      `const totals = [300, 9, 45, 1000, 20];
const sorted = totals.toSorted((a, b) => a - b);
const median = sorted[2];`),
    D(B('كم عميلاً مختلفاً؟ ضع العدد في `customers`.', 'How many different customers are there? Put the number into `customers`.'),
      `const phones = ['0501', '0552', '0501', '0501', '0533'];
const customers = phones.length;`,
      { test: `expect(customers, 3, 'customers')` },
      [B('‏`Set` لا تقبل المكرر.', 'A `Set` does not take the same twice.'), B('‏`new Set(phones).size`', '`new Set(phones).size`')],
      `const phones = ['0501', '0552', '0501', '0501', '0533'];
const customers = new Set(phones).size;`),
    D(B('اجمع الأسماء في `groups`: قائمة لكل مدينة.', 'Put the names into `groups`: a list for each city.'),
      `const people = [['Reem', 'RYD'], ['Fahad', 'JED'], ['Maha', 'RYD']];
const groups = {};
for (const [name, city] of people) {
  groups[city].push(name);
}`,
      { test: `expect(groups.RYD.join(), 'Reem,Maha', 'RYD')
expect(groups.JED.join(), 'Fahad', 'JED')` },
      [B('في أول مرة لا توجد قائمة بعد.', 'The first time there is no list yet.'), B('‏`groups[city] ??= [];` قبل `push`.', '`groups[city] ??= [];` before the `push`.')],
      `const people = [['Reem', 'RYD'], ['Fahad', 'JED'], ['Maha', 'RYD']];
const groups = {};
for (const [name, city] of people) {
  groups[city] ??= [];
  groups[city].push(name);
}`),
    D(B('اصنع `record` من العناوين والقيم: خانة لكل عنوان. و`total` رقم.', 'Make `record` from the headings and the values: a field for each heading. `total` has to be a number.'),
      `const fields = ['city', 'total', 'name'];
const parts = ['RYD', '185', 'Reem'];
const record = {};`,
      { test: `expect(record.name, 'Reem', 'name')
expect(record.total, 185, 'total')` },
      [B('‏`for (let i = 0; i < fields.length; i++)`', '`for (let i = 0; i < fields.length; i++)`'), B('‏`record[fields[i]] = parts[i];` ثم حوّل `total`.', '`record[fields[i]] = parts[i];`, and then convert `total`.')],
      `const fields = ['city', 'total', 'name'];
const parts = ['RYD', '185', 'Reem'];
const record = {};
for (let i = 0; i < fields.length; i++) {
  record[fields[i]] = parts[i];
}
record.total = Number(record.total);`),
    D(B('ضع في `change` نسبة التغيّر من `before` إلى `now`، مقربة إلى رقم صحيح.', 'Put the change from `before` to `now` into `change`, in percent, rounded to a whole number.'),
      `const before = 400;
const now = 300;
const change = Math.round((before - now) / now * 100);`,
      { test: `expect(change, -25, 'change')` },
      [B('النقص سالب، والقسمة على ما بدأت به.', 'Less is below zero, and you divide by what you began with.'), B('‏`(now - before) / before * 100`', '`(now - before) / before * 100`')],
      `const before = 400;
const now = 300;
const change = Math.round((now - before) / before * 100);`)
  ],
  code: [
    C(B('وصف قائمة أرقام بصدق', 'Describing a list of numbers honestly'), `// describe.mjs    node describe.mjs 60 80 90 100 1320
const numbers = [];
for (const text of process.argv.slice(2)) {
  const n = Number(text);
  if (text.trim() === "" || Number.isNaN(n)) {
    console.error(\`Left out: "\${text}"\`);
  } else {
    numbers.push(n);
  }
}
if (numbers.length === 0) {
  console.error("Give me some numbers, such as: node describe.mjs 60 80 90");
  process.exit(1);
}

const sorted = numbers.toSorted((a, b) => a - b);
let sum = 0;
for (const n of sorted) sum += n;
const mean = sum / sorted.length;
const middle = Math.floor(sorted.length / 2);
const median = sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;

console.log(\`count   \${sorted.length}\`);
console.log(\`from    \${sorted[0]} to \${sorted.at(-1)}\`);
console.log(\`mean    \${mean.toFixed(2)}\`);
console.log(\`median  \${median}\`);
if (mean > median * 1.5) {
  console.log("A few large values pull the mean up: say the median too.");
}`, { node: 1, args: ['60', '80', '90', '100', '1320'] })
  ],
  words: [
    W('mean', 'المجموع على العدد', 'the sum divided by the count', 'The mean of the five orders is 330.'),
    W('median', 'الذي في الوسط بعد الترتيب', 'the one in the middle after sorting', 'The median order is 90.'),
    W('outlier', 'قيمة بعيدة جداً عن الباقي', 'a value that is very far from the others', 'The order of 1320 is an outlier.'),
    W('duplicate', 'الشيء نفسه مرة أخرى', 'the same thing once more', 'Order 101 is a duplicate.'),
    W('group by', 'جمع السجلات حسب خانة', 'to put records together by a field', 'Group the orders by city.'),
    W('percentage change', 'كم زاد أو نقص من كل مئة', 'how much more or less, out of each hundred', 'The percentage change is -25%.')
  ],
  read: [
    R('MDN: Set', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set', 'المجموعة التي لا تقبل المكرر، بأوامرها.', 'The group that takes nothing twice, with its commands.'),
    R('MDN: Object.entries()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries', 'المرور على جدول بالمفتاح والقيمة معاً.', 'Going over a table with the key and the value together.')
  ],
  challenge: B('جد في الأخبار أو في تقرير عملك جملة فيها متوسط أو نسبة. اكتب الأسئلة التي لا تجيب عنها: من ماذا؟ من كم واحداً؟ وهل الوسيط قريب من المتوسط؟ ثم أعد كتابة الجملة صادقة. وإذا كانت الأرقام عندك فاحسبها ببرنامج اليوم، وقارن الجملتين.',
        'Find a sentence with an average or a percentage in the news, or in a report at work. Write down the questions that it does not answer: of what? Of how many? And is the median near the mean? Then write the sentence again so that it is honest. When you have the numbers, work them out with the program of today, and compare the two sentences.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [7, 1, 4].toSorted((x, y) => x - y);\nconsole.log(a[Math.floor(a.length / 2)]);\n```', 'What does this code print?\n\n```js\nconst a = [7, 1, 4].toSorted((x, y) => x - y);\nconsole.log(a[Math.floor(a.length / 2)]);\n```'), ['4'], B('بعد الترتيب 1 و4 و7، والمكان الأوسط رقمه 1.', 'Sorted they are 1, 4 and 7, and the middle place has the number 1.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(new Set(["a", "b", "a", "A"]).size);\n```', 'What does this code print?\n\n```js\nconsole.log(new Set(["a", "b", "a", "A"]).size);\n```'), ['3'], B('‏`a` و`b` و`A`. الحرف الكبير قيمة أخرى، فنظّف قبلها.', '`a`, `b` and `A`. A capital is another value, so clean first.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst g = {};\nfor (const w of ["to", "be", "or", "not"]) {\n  g[w.length] ??= [];\n  g[w.length].push(w);\n}\nconsole.log(g[2].length, g[3][0]);\n```', 'What does this code print?\n\n```js\nconst g = {};\nfor (const w of ["to", "be", "or", "not"]) {\n  g[w.length] ??= [];\n  g[w.length].push(w);\n}\nconsole.log(g[2].length, g[3][0]);\n```'), ['3 not'], B('المجموعات حسب الطول: ثلاث كلمات من حرفين، وواحدة من ثلاثة.', 'The groups go by length: three words of two letters, and one of three.'), {}),
    Q(B('الطلبات: 50، 60، 70، 2000. أي رقم يصف الطلب المعتاد؟', 'The orders: 50, 60, 70, 2000. Which number describes a usual order?'), [
      B('الوسيط: 65', 'the median: 65'),
      B('المتوسط: 545', 'the mean: 545'),
      B('الأكبر: 2000', 'the largest: 2000'),
      B('المجموع: 2180', 'the sum: 2180')
    ], B('طلب واحد كبير يرفع المتوسط فوق كل الطلبات الأخرى.', 'One large order lifts the mean above all of the other orders.')),
    Q(B('‏`new Set(orders).size` تعطي العدد كله، وفي القائمة طلب مكرر. لماذا؟', '`new Set(orders).size` gives the full count, and one order is there twice. Why?'), [
      B('كل سجل عنوان مختلف، ولو تشابها', 'each record is its own address, even if alike'),
      B('‏`Set` تعمل مع النصوص القصيرة فقط', 'a `Set` only works with texts that are short'),
      B('يجب أن تُرتب القائمة قبل ذلك', 'the list has to be put in order before it'),
      B('المكرر يُحذف بعد نهاية البرنامج', 'the repeat is removed at the end of the run')
    ], B('تذكّر رقم الطلب `id` في `Set`، لا السجل نفسه.', 'Remember the `id` of the order in the `Set`, and not the record itself.')),
    Q(B('غيّر أحدهم عنوان العمود من `total` إلى `amount`. ماذا يفعل البرنامج الجيد؟', 'Somebody changed the heading `total` to `amount`. What does a good program do?'), [
      B('يقول أي عمود ناقص ويتوقف', 'says which column is missing, and stops'),
      B('يأخذ العمود الثالث لأنه كان المبلغ', 'takes column three, where it used to be'),
      B('يكتب `NaN` في التقرير ويكمل', 'writes `NaN` into the report and goes on'),
      B('يضع صفراً مكان كل مبلغ ناقص', 'puts a zero for each missing amount')
    ], B('سؤال واحد قبل الحلقة يوفر تقريراً كله خاطئ.', 'One question before the loop saves a report in which all is wrong.')),
    Q(B('المبيعات من 500 إلى 400. ما التغيّر؟', 'Sales went from 500 to 400. What is the change?'), [
      '-20%',
      '-25%',
      '-100%',
      '+20%'
    ], B('ناقص 100 من 500. القسمة على ما بدأت به، لا على ما وصلت إليه.', 'Less 100, out of 500. Divide by what you began with, and not by where you arrived.')),
    Q(B('فرع: 9 من 10 في الموعد. وآخر: 10 من 90. ما نسبة الفرعين معاً؟', 'One branch: 9 of 10 on time. Another: 10 of 90. What is the share for both together?'), [
      '19%',
      '50.5%',
      '90%',
      '11%'
    ], B('اجمع الأعداد: 19 من 100. ومتوسط النسبتين يعطي 50.5%، وهو خطأ.', 'Add the counts: 19 of 100. The mean of the two shares gives 50.5%, which is wrong.')),
    O(B('من نص CSV إلى مجموع لكل مدينة. رتّب:', 'From a CSV text to a sum for each city. Put it in order.'), [
      B('افصل سطر العناوين عن الصفوف', 'part the headings from the rows'),
      B('تأكد أن العناوين المطلوبة موجودة', 'make sure that the headings you need are there'),
      B('اصنع سجلاً من كل صف', 'make a record of each row'),
      B('اترك المكرر وعُدّه', 'leave out the repeats, and count them'),
      B('اجمع السجلات حسب المدينة', 'group the records by city'),
      B('احسب مجموع كل مجموعة', 'work out the sum of each group')
    ], B('كل خطوة تعطي الخطوة التالية شيئاً أنظف. هذا مشروع الغد.', 'Each step gives the next one something cleaner. This is the project of tomorrow.'))
  ]
};
