// JavaScript week 5, day 1 — the record from the inside: a field that is missing or empty, names that are made while the program runs, taking fields out by name, removing one without touching the original, and a table of fields to rename.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('السجل من الداخل', 'The record from the inside'),
  goal: B('تفرق بين الناقص والفارغ، وتأخذ من السجل ما تحتاج إليه بسطر واحد، وترسل إلى الخارج ما سمحت به فقط، وتترجم أسماء الخانات بين نظامين.',
        'Tell missing from empty, take what you need from a record in one line, send outside only what you allowed, and translate the names of fields between two systems.'),
  learn: [
    L(B('ناقص، أم فارغ، أم لا؟', 'Missing, empty, or no?'),
      B('ثلاثة عملاء، وخانة الجوال في كل واحد:\n\n- `{ name: "Reem" }` لا توجد خانة. لم نسأل بعد.\n- `{ name: "Fahad", phone: null }` سألنا، وليس عنده.\n- `{ name: "Maha", phone: "" }` ترك الخانة فارغة في الموقع.\n\nو`if (customer.phone)` تقول «لا» للثلاثة. للإرسال هذا يكفي. أما إذا كنت تريد أن تعرف **بمن تتصل لتسأل**، فالأول وحده.\n\nالأسئلة الدقيقة:\n\n- `"phone" in customer` هل الخانة موجودة، مهما كان فيها؟\n- `Object.hasOwn(customer, "phone")` السؤال نفسه، ولا يخدعه ما يرثه السجل.\n- `customer.phone === undefined` ناقصة، أو قيمتها `undefined`.\n- `customer.phone ?? "unknown"` بديل للناقص و`null`، لا للنص الفارغ.\n\nوما معنى «يرثه»؟ كل سجل يأتي ومعه أدوات جاهزة مثل `toString`. فـ`"toString" in {}` نعم! إذا كانت المفاتيح كلمات يكتبها الناس فاستعمل `hasOwn`.',
        'Three customers, and the field for the phone in each:\n\n- `{ name: "Reem" }` has no such field. We have not asked yet.\n- `{ name: "Fahad", phone: null }`: we asked, and there is none.\n- `{ name: "Maha", phone: "" }`: the box was left empty on the site.\n\nAnd `if (customer.phone)` says no to all three. For sending a message that is enough. But when you want to know **whom to call and ask**, it is only the first.\n\nThe exact questions:\n\n- `"phone" in customer`: is the field there, whatever it holds?\n- `Object.hasOwn(customer, "phone")`: the same question, and it is not fooled by what a record inherits.\n- `customer.phone === undefined`: missing, or its value is `undefined`.\n- `customer.phone ?? "unknown"`: another value for what is missing and for `null`, but not for an empty text.\n\nWhat does “inherits” mean? Each record comes with tools that are ready, such as `toString`. So `"toString" in {}` says yes! When the keys are words that people type, use `hasOwn`.'),
      `const customers = [
  { name: "Reem" },
  { name: "Fahad", phone: null },
  { name: "Maha", phone: "" },
  { name: "Noor", phone: "0501234567" },
];
for (const c of customers) {
  console.log(c.name.padEnd(6), Object.hasOwn(c, "phone"), c.phone ?? "ask", Boolean(c.phone));
}

const counts = {};
console.log("toString" in counts, Object.hasOwn(counts, "toString"));
console.log(counts["constructor"] ?? 0);`,
      B('عدّاد كلمات بـ`counts[word] ?? 0`، وفي النص كلمة `constructor`: يجد أداة موروثة بدل الصفر، فيصير العدد نصاً طويلاً غريباً. للكلمات الحرة استعمل `Map`، وهي في الأسبوع 7.', 'A counter of words with `counts[word] ?? 0` meets the word `constructor` in a text: it finds an inherited tool in place of the zero, and the count becomes a long, strange text. For free words use a `Map`, which comes in week 7.'), { run: 'js' }),
    L(B('أسماء تُصنع أثناء العمل', 'Names that are made while it runs'),
      B('كتبت `record[fields[i]] = parts[i]` في مشروع الشهر. القوسان المربعان يقولان: اسم الخانة **في هذا الاسم**. ويمكنك أن تضعهما داخل السجل مباشرة وأنت تكتبه:\n\n`const row = { id: 7, [field]: value };`\n\nإذا كانت `field` هي `"total"` صار السجل `{ id: 7, total: ... }`.\n\n**والاختصار الذي ستراه في كل مكان:** إذا كان اسم الخانة هو اسم المتغير نفسه، فاكتبه مرة:\n\n`{ name, city, total }` بدل `{ name: name, city: city, total: total }`.\n\nوهذا هو السبب في أن `console.log({ total, fee })` تطبع القيم بأسمائها. استعملتها منذ الأسبوع الثالث!\n\n**والمفتاح نص دائماً.** `{ 7: "a" }` و`{ "7": "a" }` سجل واحد. والمفتاح الذي فيه مسافة أو شرطة يُكتب بين علامتين ويُقرأ بالقوسين: `row["unit price"]`. رؤوس أعمدة Excel كثيراً ما تكون هكذا.',
        'In the project of the month you wrote `record[fields[i]] = parts[i]`. The square brackets say: the name of the field is **in this name**. You can put them right into the record while you write it:\n\n`const row = { id: 7, [field]: value };`\n\nWhen `field` is `"total"`, the record is `{ id: 7, total: ... }`.\n\n**And the short form that you will see all over:** when the name of the field is the name of the variable, write it once:\n\n`{ name, city, total }` in place of `{ name: name, city: city, total: total }`.\n\nThis is why `console.log({ total, fee })` prints the values with their names. You have been using it since week 3!\n\n**And a key is always text.** `{ 7: "a" }` and `{ "7": "a" }` are one record. A key with a space or a dash is written in quotes, and read with brackets: `row["unit price"]`. The headings in Excel are often like this.'),
      `const field = "total";
const value = 185;
console.log({ id: 7, [field]: value });

const name = "Reem";
const city = "RYD";
const order = { name, city, paid: true };
console.log(order);

const row = { "unit price": 92, 7: "seven" };
console.log(row["unit price"], row[7], row["7"]);
console.log(Object.keys(row));`,
      B('‏`row.unit price` خطأ `SyntaxError`، و`row.unit-price` أسوأ: تعني `row.unit` ناقص `price`، فتأخذ `ReferenceError` أو `NaN` بلا أن تفهم لماذا.', '`row.unit price` is a `SyntaxError`, and `row.unit-price` is worse: it means `row.unit` minus `price`, so you get a `ReferenceError` or a `NaN`, and do not see why.'), { run: 'js' }),
    L(B('خذ الخانات بأسمائها', 'Take the fields out by name'),
      B('في الأسبوع الماضي وزّعت القائمة بالمكان. والسجل يوزّع **بالاسم**، فلا يهم الترتيب:\n\n`const { name, total } = order;`\n\nالقوسان `{ }` على يسار `=`. وتأخذ ما تحتاج إليه فقط.\n\n- قيمة بديلة للناقص: `const { city = "RYD" } = order;`\n- اسم آخر: `const { total: amount } = order;` اقرأها: خذ `total` وسمّها `amount`. النقطتان هنا ليست كتابة قيمة!\n- الباقي: `const { phone, ...rest } = customer;` في `rest` كل الخانات إلا الجوال.\n\nوفي الحلقة: `for (const { name, total } of orders)`. جرّب أن تقرأ حلقة طويلة بعدها: لا `order.` في كل سطر.\n\n**متى تنفع؟** حين تستعمل الخانة أكثر من مرة. لمرة واحدة `order.name` أوضح، لأن القارئ يرى من أين جاءت.\n\nوالبديل مثل `??`؟ ليس تماماً: يعمل مع `undefined` فقط. و`null` تمر كما هي.',
        'Last week you handed a list out by place. A record is handed out **by name**, so the order does not matter:\n\n`const { name, total } = order;`\n\nThe braces `{ }` are to the left of the `=`. And you only take what you need.\n\n- A value for when it is missing: `const { city = "RYD" } = order;`\n- Another name: `const { total: amount } = order;`. Read it as: take `total`, and call it `amount`. The colon here does not write a value!\n- The rest: `const { phone, ...rest } = customer;`. In `rest` are all the fields except the phone.\n\nIn a loop: `for (const { name, total } of orders)`. Read a long loop after that: there is no `order.` on each line.\n\n**When is it useful?** When you use the field more than once. For one time `order.name` is clearer, as the reader sees where it comes from.\n\nAnd is the other value like `??`? Not quite: it only acts on `undefined`. A `null` passes as it is.'),
      `const order = { id: 7, name: "Reem", total: 185, phone: "0501234567", note: null };
const { name, total: amount, city = "RYD", note = "none" } = order;
console.log(name, amount, city, note);

const { phone, ...safe } = order;
console.log(safe);

const orders = [{ name: "Maha", total: 92 }, { name: "Omar", total: 240 }];
for (const { name, total } of orders) {
  console.log(\`\${name}: \${total}\`);
}`,
      B('اسم خانة خاطئ يعطي `undefined` بلا رسالة: `const { totel } = order`. والخطأ الآن في مكان، وأثره في مكان بعيد. انسخ الأسماء ولا تكتبها من الذاكرة.', 'A wrong field name gives `undefined` with no message: `const { totel } = order`. Now the mistake is in one place, and what it does shows far away. Copy the names, and do not write them from memory.'), { run: 'js' }),
    L(B('احذف خانة دون أن تلمس الأصل', 'Take a field away, and leave the original alone'),
      B('ترسل الطلب إلى شركة التوصيل. هي لا تحتاج إلى سعر الشراء ولا إلى ملاحظة هدى «يتأخر في الدفع»! تريد سجلاً بلا هاتين الخانتين.\n\n`delete order.note` تحذف الخانة من **الأصل**. اختفت من برنامجك كله، ومن كل اسم آخر للسجل نفسه.\n\nطريقتان لا تلمسان الأصل:\n\n1. **اترك**: `const { cost, note, ...clean } = order;` كل شيء إلا هاتين.\n2. **اختر**: `const toCourier = { id: order.id, city: order.city };` هاتان فقط.\n\nأيهما تختار؟ عند الإرسال **إلى الخارج**: اختر. بعد شهر يضيف أحدهم خانة `nationalId` إلى الطلب. الطريقة الأولى ترسلها وحدها، والثانية لا. قائمة المسموح تحميك من المستقبل، وقائمة الممنوع لا تعرفه.\n\nهذا ما فعلته بأرقام الجوال في الأسبوع الثالث: أبقِ ما تعرفه، ولا تحذف ما تتذكره.',
        'You send an order to the courier. They need neither the price at which you bought, nor the note of Huda that says “pays late”! You want a record without these two fields.\n\n`delete order.note` takes the field out of **the original**. It is gone in your whole program, and for each other name of the same record.\n\nThere are two ways that do not touch the original:\n\n1. **Leave out**: `const { cost, note, ...clean } = order;` is all but these two.\n2. **Choose**: `const toCourier = { id: order.id, city: order.city };` is only these two.\n\nWhich do you take? When something goes **outside**: choose. In a month somebody adds a field `nationalId` to the order. The first way sends it by itself, and the second does not. A list of what is allowed protects you from the future, and a list of what is forbidden does not know it.\n\nIt is what you did with phone numbers in week 3: keep what you know, and do not remove what you remember.'),
      `const order = { id: 7, name: "Reem", city: "RYD", cost: 120, note: "pays late" };

const { cost, note, ...clean } = order;
const toCourier = { id: order.id, name: order.name, city: order.city };
console.log(clean);
console.log(toCourier);

order.nationalId = "(secret)";           // somebody adds a field later
const { cost: c, note: n, ...again } = order;
console.log(Object.keys(again).join(), "|", Object.keys(toCourier).join());

delete order.note;
console.log("note" in order);`,
      B('‏`order.note = undefined` لا تحذف الخانة. تبقى في `Object.keys`، وتظهر عموداً فارغاً في الجدول. ومعنى «ناقص» ومعنى «موجود وقيمته undefined» يختلفان في العد.', '`order.note = undefined` does not remove the field. It stays in `Object.keys`, and shows as an empty column in a table. “Missing” and “there with the value undefined” are not the same when you count.'), { run: 'js' }),
    L(B('جدول يغيّر الأسماء', 'A table that renames'),
      B('متجرك يقول `name` و`phone`. وشركة التوصيل تريد `receiver` و`mobile`. وغداً شركة أخرى تريد `to` و`tel`. لا تكتب كوداً لكل شركة. اكتب **جدولاً**:\n\n`const swift = { receiver: "name", mobile: "phone", town: "city" };`\n\nاسمهم، ومقابله اسمنا. ثم حلقة واحدة للجميع:\n\n`for (const [theirs, ours] of Object.entries(swift)) out[theirs] = order[ours];`\n\nهو جدول الرسوم من الأسبوع الثالث، لكن قيمه أسماء خانات. شركة جديدة سطر جديد في البيانات، ولا كود جديد.\n\n**وماذا لو كانت خانتنا ناقصة؟** يُرسل `undefined`، وترفض الشركة الطلب برسالة غامضة بعد ساعة. اجمع الناقص في الحلقة نفسها وقله قبل الإرسال.\n\nوالطريق المعاكس مهم: يأتيك منهم `status_code` وتريده `status`. الجدول نفسه، وتقلب طرفيه.',
        'Your shop says `name` and `phone`. The courier wants `receiver` and `mobile`. And tomorrow another one wants `to` and `tel`. Do not write code for each of them. Write **a table**:\n\n`const swift = { receiver: "name", mobile: "phone", town: "city" };`\n\nTheir name, and next to it ours. Then one loop for all:\n\n`for (const [theirs, ours] of Object.entries(swift)) out[theirs] = order[ours];`\n\nIt is the table of fees from week 3, only that its values are names of fields. A new courier is a new line of data, and no new code.\n\n**And when our field is missing?** Then `undefined` is sent, and an hour later the courier refuses the order with a message that is not clear. Collect what is missing in the same loop, and say it before you send.\n\nThe other direction matters too: they send you a `status_code`, and you want it as `status`. It is the same table, with its two sides turned round.'),
      `const couriers = {
  swift: { receiver: "name", mobile: "phone", town: "city" },
  camel: { to: "name", tel: "phone", ref: "id" },
};
const order = { id: 7, name: "Reem", phone: "0501234567" };

for (const [courier, names] of Object.entries(couriers)) {
  const out = {};
  const missing = [];
  for (const [theirs, ours] of Object.entries(names)) {
    if (order[ours] === undefined) missing.push(ours);
    out[theirs] = order[ours];
  }
  console.log(courier, missing.length === 0 ? out : \`can not be sent, missing: \${missing.join(", ")}\`);
}`,
      B('جدول الأسماء لا يغيّر القيم. الشركة تريد الجوال بـ`966` وأنت تحفظه بـ`05`؟ تغيير الاسم لا يكفي، وكثيراً ما يُنسى ذلك لأن الخانة «موجودة».', 'A table of names does not change the values. They want the phone with `966`, and you keep it with `05`? A new name is not enough, and this is often forgotten, because the field “is there”.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف عميلاً خانته `phone: undefined`. ماذا تقول `hasOwn`؟', 'In the first example add a customer with the field `phone: undefined`. What does `hasOwn` say?', '‏`true`: الخانة موجودة، وقيمتها لا شيء.', '`true`: the field is there, and its value is nothing.'),
    P('في المثال الثاني غيّر `field` إلى `"price"`.', 'In the second example change `field` to `"price"`.', '‏`{ id: 7, price: 185 }`. الكود لم يتغير.', '`{ id: 7, price: 185 }`. The code did not change.'),
    P('في المثال الثالث خذ `id` باسم `number`.', 'In the third example take the `id` under the name `number`.', '‏`const { id: number } = order;`', '`const { id: number } = order;`'),
    P('في المثال الثالث اقرأ لماذا خرجت `note` بـ`null` لا بـ`none`.', 'In the third example read why `note` came out as `null`, and not as `none`.', 'البديل يعمل مع `undefined` فقط. للاثنين: `order.note ?? "none"`.', 'The other value only acts on `undefined`. For both there is `order.note ?? "none"`.'),
    P('في المثال الرابع ارسم على ورقة ما يصل إلى الشركة بكل طريقة بعد إضافة `nationalId`.', 'In the fourth example write on paper what reaches the courier in each of the two ways, after `nationalId` was added.', 'الأولى ترسل الرقم السري، والثانية لا تعرفه.', 'The first sends the secret number, and the second does not know it.'),
    P('في المثال الأخير أضف `city: "RYD"` إلى الطلب، ثم شركة ثالثة من عندك.', 'In the last example add `city: "RYD"` to the order, and then a third courier of your own.', 'الثلاث تُرسل، وكل واحدة بأسمائها.', 'All three can be sent, each with its own names.')
  ],
  drills: [
    D(B('ضع في `toAsk` أسماء من لا توجد عندهم خانة `phone` أصلاً.', 'Put into `toAsk` the names of those who have no field `phone` at all.'),
      `const list = [{ name: 'Reem' }, { name: 'Fahad', phone: null }, { name: 'Maha', phone: '' }];
const toAsk = [];
for (const c of list) {
  if (!c.phone) toAsk.push(c.name);
}`,
      { test: `expect(toAsk.join(), 'Reem', 'toAsk')` },
      [B('‏`null` والفارغ سُئل عنهما من قبل.', 'For `null` and the empty text somebody has asked already.'), B('‏`!Object.hasOwn(c, \'phone\')`', '`!Object.hasOwn(c, \'phone\')`')],
      `const list = [{ name: 'Reem' }, { name: 'Fahad', phone: null }, { name: 'Maha', phone: '' }];
const toAsk = [];
for (const c of list) {
  if (!Object.hasOwn(c, 'phone')) toAsk.push(c.name);
}`),
    D(B('اصنع `row` فيه خانة واحدة: اسمها ما في `field`، وقيمتها `value`.', 'Make `row` with one field: its name is what is in `field`, and its value is `value`.'),
      `const field = 'total';
const value = 185;
const row = { field: value };`,
      { test: `expect(row.total, 185, 'row.total')
expect(Object.keys(row).length, 1, 'number of fields')` },
      [B('الآن اسم الخانة هو الكلمة `field` نفسها.', 'Now the name of the field is the word `field` itself.'), B('‏`{ [field]: value }`', '`{ [field]: value }`')],
      `const field = 'total';
const value = 185;
const row = { [field]: value };`),
    D(B('في سطر واحد خذ `name`، و`total` باسم `amount`، و`city` ببديل `RYD`.', 'In one line take `name`, `total` under the name `amount`, and `city` with `RYD` for when it is missing.'),
      `const order = { name: 'Reem', total: 185 };`,
      { test: `expect(name, 'Reem', 'name')
expect(amount, 185, 'amount')
expect(city, 'RYD', 'city')` },
      [B('‏`{ name, total: amount, … }` على اليسار.', '`{ name, total: amount, … }` on the left.'), B('والبديل بـ`=`: `city = \'RYD\'`.', 'And the other value with `=`: `city = \'RYD\'`.')],
      `const order = { name: 'Reem', total: 185 };
const { name, total: amount, city = 'RYD' } = order;`),
    D(B('اصنع `clean`: كل خانات الطلب إلا `cost`. الأصل يبقى كما هو.', 'Make `clean`: all the fields of the order except `cost`. The original stays as it is.'),
      `const order = { id: 7, name: 'Reem', cost: 120 };
const clean = order;
delete clean.cost;`,
      { test: `expect('cost' in clean, false, 'cost in clean')
expect(order.cost, 120, 'order.cost')
expect(clean.name, 'Reem', 'clean.name')` },
      [B('اسمان لسجل واحد مرة أخرى.', 'Two names for one record, again.'), B('‏`const { cost, ...clean } = order;`', '`const { cost, ...clean } = order;`')],
      `const order = { id: 7, name: 'Reem', cost: 120 };
const { cost, ...clean } = order;`),
    D(B('غيّر الأسماء حسب الجدول `names`، وضع الناتج في `out`.', 'Change the names as the table `names` says, and put the result into `out`.'),
      `const order = { name: 'Reem', city: 'RYD' };
const names = { receiver: 'name', town: 'city' };
const out = {};`,
      { test: `expect(out.receiver, 'Reem', 'receiver')
expect(out.town, 'RYD', 'town')` },
      [B('‏`for (const [theirs, ours] of Object.entries(names))`', '`for (const [theirs, ours] of Object.entries(names))`'), B('‏`out[theirs] = order[ours];`', '`out[theirs] = order[ours];`')],
      `const order = { name: 'Reem', city: 'RYD' };
const names = { receiver: 'name', town: 'city' };
const out = {};
for (const [theirs, ours] of Object.entries(names)) {
  out[theirs] = order[ours];
}`)
  ],
  code: [
    C(B('ما الذي ينقص كل عميل؟', 'What is missing for each customer?'), `// missing.mjs    node missing.mjs
const needed = ["name", "phone", "city"];
const customers = [
  { id: 1, name: "Reem", phone: "0501234567", city: "RYD" },
  { id: 2, name: "Fahad", phone: "" },
  { id: 3, phone: "0559876543", city: null },
];

const holes = {};
for (const customer of customers) {
  const missing = [];
  for (const field of needed) {
    const value = customer[field] ?? "";
    if (String(value).trim() === "") {
      missing.push(field);
      holes[field] = (holes[field] ?? 0) + 1;
    }
  }
  if (missing.length > 0) {
    console.log(\`Customer \${customer.id}: \${missing.join(", ")}\`);
  }
}
console.log("Together:", holes);`, { node: 1 })
  ],
  words: [
    W('property', 'خانة في السجل: اسم وقيمة', 'a field of a record: a name and a value', 'The property `phone` is missing.'),
    W('computed key', 'اسم خانة يؤخذ من متغير', 'a field name that is taken from a variable', '`[field]: value` uses a computed key.'),
    W('shorthand', 'كتابة أقصر للمعنى نفسه', 'a shorter way to write the same', '`{ name, city }` is shorthand.'),
    W('strip', 'نزع شيئاً قبل الإرسال', 'to take something off before you pass it on', 'Strip the cost before you send the order.'),
    W('allow list', 'قائمة ما يُسمح به فقط', 'a list of the only things that are allowed', 'An allow list protects you from new fields.'),
    W('mapping', 'جدول يربط أسماء بأسماء', 'a table that ties names to other names', 'Each courier has its own mapping.')
  ],
  read: [
    R('MDN: Destructuring', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring', 'كل الأشكال، ومنها الأسماء الجديدة والبدائل.', 'All the forms, with new names and other values.'),
    R('MDN: Object.hasOwn()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn', 'السؤال الآمن عن وجود خانة.', 'The safe way to ask whether a field is there.')
  ],
  challenge: B('افتح نموذجاً تملؤه في عملك أو في موقع حكومي، واكتب خاناته كسجل. ثم اكتب جدول أسماء يحوّله إلى أسماء نموذج آخر يطلب المعلومات نفسها. أي الخانات لا مقابل لها؟ وأيها موجودة في الاثنين لكن بشكل آخر، مثل التاريخ أو الاسم الكامل؟ هذه هي المشاكل الحقيقية حين تربط نظامين.',
        'Take a form that you fill in at work or on an official site, and write its fields as a record. Then write a table of names that turns it into the names of another form that asks for the same things. Which fields have nothing on the other side? And which are on both sides, but in another form, such as a date or a full name? These are the real troubles when you connect two systems.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst key = "city";\nconst o = { [key]: "RYD", key: "x" };\nconsole.log(o.city, o.key);\n```', 'What does this code print?\n\n```js\nconst key = "city";\nconst o = { [key]: "RYD", key: "x" };\nconsole.log(o.city, o.key);\n```'), ['RYD x'], B('بالقوسين يؤخذ ما في `key`، وبلا قوسين الكلمة نفسها.', 'With the brackets it takes what is in `key`, and without them the word itself.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst { a, ...rest } = { a: 1, b: 2, c: 3 };\nconsole.log(Object.keys(rest).join());\n```', 'What does this code print?\n\n```js\nconst { a, ...rest } = { a: 1, b: 2, c: 3 };\nconsole.log(Object.keys(rest).join());\n```'), ['b,c'], B('‏`rest` فيها كل خانة لم تأخذها باسمها: `b` و`c`.', '`rest` has each field that you did not take by its name: `b` and `c`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst { x = 5, y = 5 } = { x: null };\nconsole.log(x, y);\n```', 'What does this code print?\n\n```js\nconst { x = 5, y = 5 } = { x: null };\nconsole.log(x, y);\n```'), ['null 5'], B('القيمة البديلة للناقص فقط، و`null` تمر كما هي.', 'The other value is only for what is missing, and `null` passes as it is.'), {}),
    Q(B('أي سؤال يفرق بين «لم نسأل» و«سألنا وليس عنده»؟', 'Which question tells “we did not ask” from “we asked, and there is none”?'), [
      '`Object.hasOwn(c, "phone")`',
      '`c.phone ? true : false`',
      '`c.phone === ""`',
      '`c.phone ?? "none"`'
    ], B('الناقص لا خانة له، و`null` خانة موجودة فيها «لا شيء».', 'What is missing has no field, and `null` is a field that is there and holds “nothing”.')),
    Q(B('ترسل الطلب إلى شركة خارجية. أي طريقة أأمن بعد سنة؟', 'You send the order to a company outside. Which way is safer a year from now?'), [
      B('أختار الخانات المسموحة بأسمائها', 'choose the allowed fields by name'),
      B('أحذف الخانات السرية بـ`delete`', 'remove the secret ones with `delete`'),
      B('أترك السرية بـ`...rest`', 'leave the secret ones out with `...rest`'),
      B('أرسل السجل كله وأنبّه الشركة', 'send all of it, and warn them')
    ], B('الخانة التي يضيفها أحد غداً لا تخرج إلا إذا سمحت بها.', 'A field that somebody adds tomorrow does not go out, unless you allowed it.')),
    Q(B('‏`const { total: amount } = order;` ما الذي صار عندك؟', '`const { total: amount } = order;`. What do you have now?'), [
      B('اسم `amount` فيه قيمة `total`', 'a name `amount` with the value of `total`'),
      B('اسم `total` فيه قيمة `amount`', 'a name `total` with the value of `amount`'),
      B('خانة جديدة `amount` في الطلب', 'a new field `amount` in the order'),
      B('الاسمان معاً بالقيمة نفسها', 'both of the names, with one value')
    ], B('اقرأها: خذ `total` وسمّها `amount`. والاسم `total` غير معرّف.', 'Read it as: take `total`, and call it `amount`. There is no name `total`.')),
    Q(B('‏`delete copy.cost` حذفت الخانة من `order` أيضاً. لماذا؟', '`delete copy.cost` took the field out of `order` too. Why?'), [
      B('‏`copy` اسم ثانٍ للسجل نفسه', '`copy` is a second name for it'),
      B('‏`delete` تعمل على كل السجلات', '`delete` acts on all the records'),
      B('‏`cost` خانة مشتركة في المتجر', '`cost` is shared by the whole shop'),
      B('الحذف ينتظر حتى آخر الملف', 'removing waits for the end of the file')
    ], B('‏`=` نسخت العنوان. اصنع سجلاً جديداً بـ`{ ...order }` أو بالترك.', 'The `=` copied the address. Make a new record with `{ ...order }`, or by leaving it out.')),
    Q(B('عندك خمس شركات توصيل، لكل منها أسماء خانات. ما الذي تكتبه للسادسة؟', 'You have five couriers, each with its own field names. What do you write for the sixth?'), [
      B('سطراً في جدول الأسماء', 'one line in the table of names'),
      B('حلقة جديدة خاصة بها', 'a new loop, only for it'),
      B('‏`else if` بعد الخامسة', 'an `else if` after the fifth'),
      B('نسخة كاملة من البرنامج', 'a full copy of the program')
    ], B('الفرق بينها بيانات لا عمل، فمكانه الجدول.', 'The difference between them is data and not work, so it belongs in the table.')),
    O(B('إرسال طلب إلى شركة بأسمائها. رتّب:', 'Sending an order to a courier with its names. Put it in order.'), [
      B('اقرأ جدول أسماء الشركة', 'read the table of names of the courier'),
      B('خذ قيمة كل خانة من الطلب', 'take the value of each field from the order'),
      B('اجمع أسماء الناقص', 'collect the names of what is missing'),
      B('توقف وأخبر إذا نقص شيء', 'stop and say so, when something is missing'),
      B('أرسل السجل الجديد', 'send the new record')
    ], B('الناقص يُكتشف عندك، لا عند الشركة بعد ساعة.', 'What is missing is found at your desk, and not at the courier an hour later.'))
  ]
};
