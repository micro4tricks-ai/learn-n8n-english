// JavaScript week 4, day 1 — a list with an order: making an array and reading from it, changing an item, one record for each order, going over the records, and when a list and when named fields.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قائمة لها ترتيب', 'A list with an order'),
  goal: B('تضع أشياء كثيرة في اسم واحد، وتصل إلى أي واحد منها، وتكتب كل طلب سجلاً واحداً فلا يفترق الاسم عن مبلغه.',
        'Put many things under one name, reach any of them, and write each order as one record, so that a name and its amount are never parted.'),
  learn: [
    L(B('قائمة لها ترتيب', 'A list with an order'),
      B('استعملت القوائم في الأسبوع الماضي لتمر عليها. الآن تعرفها من الداخل.\n\n**المصفوفة** قيم بين `[ ]` وبينها فواصل. كل قيمة اسمها **عنصر**، ولكل عنصر مكان يبدأ من 0، كحروف النص تماماً:\n\n- `queue[0]` الأول، و`queue[1]` الثاني.\n- `queue.length` كم عنصراً.\n- `queue.at(-1)` الأخير، مهما كان الطول.\n- `queue[10]` مكان غير موجود: `undefined` بلا خطأ.\n\nوالأخير بالطريقة القديمة `queue[queue.length - 1]`. ستراها كثيراً في كود غيرك. ومن يكتب `queue[queue.length]` يأخذ `undefined` دائماً، لأن الطول أكبر من آخر مكان بواحد.\n\nالعناصر قد تكون أي نوع، وقد تختلط. ولا تخلطها: قائمة أسماء، أو قائمة أرقام. من يمر عليها يريد أن يعرف ماذا سيجد.',
        'Last week you used lists to go over them. Now you get to know them from the inside.\n\n**An array** is values between `[ ]`, with commas in between. Each value is called **an element**, and each element has a place that begins at 0, just like the letters of a text:\n\n- `queue[0]` is the first, `queue[1]` the second.\n- `queue.length` is how many elements there are.\n- `queue.at(-1)` is the last, whatever the length.\n- `queue[10]` is a place that does not exist: `undefined`, and no error.\n\nThe old way to the last one is `queue[queue.length - 1]`. You will see it often in the code of others. And whoever writes `queue[queue.length]` always gets `undefined`, as the length is one more than the last place.\n\nElements can be of any type, and even mixed. Do not mix them: a list of names, or a list of numbers. Whoever goes over it wants to know what will be there.'),
      `const queue = ["Reem", "Fahad", "Maha"];
console.log(queue);
console.log(queue[0], queue.length);
console.log(queue.at(-1));
console.log(queue[queue.length]);

const empty = [];
console.log(empty.length, empty[0]);
if (empty.length === 0) {
  console.log("Nobody is waiting.");
}`,
      B('‏`if (empty)` جوابها **نعم** مع القائمة الفارغة! القائمة شيء موجود، ولو لم يكن فيها أحد. اسأل دائماً `list.length === 0`.', '`if (empty)` says **yes** for an empty list! The list is a thing that exists, even with nobody in it. Always ask `list.length === 0`.'), { run: 'js' }),
    L(B('غيّر ما فيها', 'Change what is in it'),
      B('النص ثابت: `name[0] = "S"` لا تفعل شيئاً. أما المصفوفة فتتغير في مكانها:\n\n`prices[1] = 48;` ضع 48 في المكان الثاني.\n\nوتعمل مع `const` أيضاً! رأيت هذا في الجدول الأسبوع الماضي، وهذا شرحه: `const` تقول إن **الاسم** لا ينتقل إلى قائمة أخرى. ولا تقول شيئاً عمّا في القائمة. كعنوان بيت ثابت، والأثاث يتغير.\n\n- `prices[1] = 48` مسموح.\n- `prices = [1, 2]` ممنوع: `TypeError`.\n\nلذلك تبقى القوائم `const` دائماً تقريباً.\n\n**والفخ في المكان البعيد:** قائمة فيها 3، وكتبت `prices[6] = 10`. لا خطأ! الطول صار 7، وبينهما **فراغات**. ومجموعها `NaN`. لتضيف في الآخر توجد `push`، وهي موضوع الغد.',
        'A text is fixed: `name[0] = "S"` does nothing. An array changes in its place:\n\n`prices[1] = 48;` puts 48 into the second place.\n\nIt works with `const` as well! You saw this with the table last week, and here is the explanation: `const` says that **the name** does not move to another list. It says nothing about what is in the list. It is like a house whose address is fixed, while the furniture changes.\n\n- `prices[1] = 48` is allowed.\n- `prices = [1, 2]` is not: `TypeError`.\n\nSo lists are nearly always a `const`.\n\n**And the trap with a far place:** the list has 3, and you wrote `prices[6] = 10`. There is no error! The length is now 7, with **holes** in between. And the sum is `NaN`. To add at the end there is `push`, which is for tomorrow.'),
      `const prices = [92, 45, 18];
prices[1] = 48;
console.log(prices);

prices[6] = 10;
console.log(prices, prices.length);
let sum = 0;
for (const price of prices) {
  sum += price;
}
console.log(sum);`,
      B('الطول يُكتب أيضاً: `prices.length = 2` تقص القائمة وتمحو الباقي بلا رجعة! من أراد أن يسأل وكتب `=` بدل `===` فقد بياناته.', 'The length can be written too: `prices.length = 2` cuts the list, and the rest is gone for good! Whoever wanted to ask, and wrote `=` in place of `===`, has lost data.'), { run: 'js' }),
    L(B('سجل واحد لكل طلب', 'One record for each order'),
      B('في الأسبوع الماضي كانت الأسماء في قائمة، والمبالغ في أخرى، والمدن في ثالثة. رُتّبت الأسماء، فصار مبلغ فهد لريم.\n\nالحل: لا تفرّق ما هو شيء واحد. الطلب **سجل** فيه اسمه ومدينته ومبلغه معاً، بين `{ }`:\n\n`{ name: "Reem", city: "RYD", total: 185 }`\n\nوالقائمة قائمة **سجلات**. وهذا شكل كل بيانات العالم تقريباً: صفوف Excel، وجواب المواقع، وجداول قواعد البيانات. الصف سجل، والعمود اسم داخله.\n\nتقرأ خطوة خطوة، من اليسار:\n\n- `orders[0]` السجل الأول كله.\n- `orders[0].name` اسمه.\n- `orders.at(-1).total` مبلغ الأخير.\n\nوتغيّر بالطريقة نفسها: `orders[0].total = 210;`. وتضيف خانة جديدة بالكتابة فيها: `orders[0].paid = true;`.\n\nوإذا لم يوجد السجل: `orders[9].name` خطأ يوقف البرنامج، لأنك تطلب اسماً من `undefined`. وتعرف `?.` من الأسبوع الثاني.',
        'Last week the names were in one list, the amounts in another and the cities in a third. Then the names were sorted, and the amount of Fahad went to Reem.\n\nThe answer: do not split what is one thing. An order is **a record** that holds its name, its city and its amount together, between `{ }`:\n\n`{ name: "Reem", city: "RYD", total: 185 }`\n\nAnd the list is a list of **records**. Nearly all the data in the world has this form: the rows of Excel, the answers of web sites, the tables of databases. A row is a record, and a column is a name inside it.\n\nYou read step by step, from the left:\n\n- `orders[0]` is the whole first record.\n- `orders[0].name` is its name.\n- `orders.at(-1).total` is the amount of the last one.\n\nYou change it in the same way: `orders[0].total = 210;`. And you add a new field by writing into it: `orders[0].paid = true;`.\n\nWhen the record is not there, `orders[9].name` is an error that stops the program, as you ask `undefined` for a name. You know `?.` from week 2.'),
      `const orders = [
  { name: "Reem", city: "RYD", total: 185 },
  { name: "Fahad", city: "JED", total: 310 },
  { name: "Maha", city: "RYD", total: 92 },
];
console.log(orders[1]);
console.log(orders[1].name, orders.at(-1).total);

orders[0].total = 210;
orders[0].paid = true;
console.log(orders[0]);
console.log(orders[9]?.name ?? "no such order");`,
      B('خطأ كتابة في اسم الخانة لا يعطي رسالة: `orders[0].totl` هي `undefined`. والكتابة أسوأ: `orders[0].totl = 210` تصنع خانة جديدة، والقديمة بقيت 185.', 'A typing mistake in the name of a field gives no message: `orders[0].totl` is `undefined`. Writing is worse: `orders[0].totl = 210` makes a new field, and the old one is still 185.'), { run: 'js' }),
    L(B('مرّ على السجلات', 'Go over the records'),
      B('الحلقة نفسها، ومعك في كل دورة سجل كامل:\n\n`for (const order of orders) { ... }` ثم `order.name` و`order.total`.\n\nقارنها بحلقة الأسبوع الماضي: لا `i`، ولا ثلاث قوائم، ولا خطأ الواحد.\n\nوكل ما تعلمته يعمل كما هو: المجموع، والعدّاد، والأكبر. والأكبر صار أجمل: احفظ **السجل كله** لا الرقم، فيأتي الاسم والمدينة معه.\n\n**ولترى البيانات:** `console.table(orders)` ترسم جدولاً. ومع قائمة أسماء تختار الأعمدة: `console.table(orders, ["name", "total"])`. هذا أسرع من قراءة عشرين سجلاً، وفيه ترى العمود الفارغ فوراً.\n\nالأرقام في أول عمود هي الأماكن. فإذا رأيت شيئاً غريباً في الصف 3 فهو `orders[3]`.',
        'It is the same loop, and in each round you hold a whole record:\n\n`for (const order of orders) { ... }`, and then `order.name` and `order.total`.\n\nCompare it with the loop of last week: no `i`, no three lists, and no mistake of one.\n\nAll that you learned works as it is: the sum, the counter and the largest. And the largest got nicer: keep **the whole record** and not the number, and its name and city come along.\n\n**To see the data:** `console.table(orders)` draws a table. With a list of names you choose the columns: `console.table(orders, ["name", "total"])`. It is faster than reading twenty records, and you see an empty column at once.\n\nThe numbers in the first column are the places. When you see something strange in row 3, it is `orders[3]`.'),
      `const orders = [
  { name: "Reem", city: "RYD", total: 185 },
  { name: "Fahad", city: "JED", total: 310 },
  { name: "Maha", city: "RYD", total: 92 },
];
let sum = 0;
let best = null;
for (const order of orders) {
  sum += order.total;
  if (best === null || order.total > best.total) {
    best = order;
  }
}
console.log(\`Sum \${sum}. Largest: \${best.name} in \${best.city}, \${best.total}.\`);
console.table(orders, ["name", "total"]);`,
      B('‏`console.table` للعين فقط. لا تبنِ عليها تقريراً يقرؤه العميل: شكلها يختلف من برنامج إلى آخر، والعربية تكسر أعمدتها.', '`console.table` is only for your eye. Do not build a report for a customer on it: it looks different in each program, and Arabic text breaks its columns.'), { run: 'js' }),
    L(B('قائمة أم خانات بأسماء؟', 'A list, or fields with names?'),
      B('عندك شكلان الآن. أيهما لأي شيء؟\n\n| السؤال | `[ ]` قائمة | `{ }` سجل |\n|---|---|---|\n| كم واحداً؟ | لا تعرف مسبقاً | معروف وأنت تكتب |\n| ما نوعها؟ | كلها من نوع واحد | كل خانة معنى مختلف |\n| كيف تصل؟ | بالمكان | بالاسم |\n| الترتيب؟ | مهم | لا يهم |\n\nأسماء الطابور قائمة. وطلب واحد سجل. وطلبات اليوم قائمة سجلات. وسجل فيه قائمة ممكن أيضاً: طلب فيه `items: ["House", "Mug"]`، وتقرأ `order.items[0]`.\n\n`["Reem", "RYD", 185]` تعمل، لكن من يقرأ `row[2]` بعد شهر لا يعرف ما هو. أعطه اسماً.\n\n**ولا تقارن قائمتين بـ`===`!** `[1, 2] === [1, 2]` جوابها لا. هي تسأل «هل هما القائمة **نفسها**؟» لا «هل فيهما الشيء نفسه؟». بعد غد تفهم السبب. واليوم: قارن الطول ثم العناصر بحلقة، أو حوّلهما إلى نص بـ`join`.\n\nولتسأل هل القيمة قائمة: `Array.isArray(x)`. أما `typeof []` فتقول `object`.',
        'You have two forms now. Which is for what?\n\n| The question | `[ ]` a list | `{ }` a record |\n|---|---|---|\n| How many? | you do not know before | known while you write |\n| Of what kind? | all of one kind | each field means something else |\n| How do you get there? | by its place | by its name |\n| The order? | matters | does not matter |\n\nThe names in a queue are a list. One order is a record. The orders of a day are a list of records. A record can also hold a list: an order with `items: ["House", "Mug"]`, and you read `order.items[0]`.\n\n`["Reem", "RYD", 185]` works, but whoever reads `row[2]` in a month does not know what it is. Give it a name.\n\n**And do not compare two lists with `===`!** `[1, 2] === [1, 2]` says no. It asks “are they **the same** list?”, and not “do they hold the same?”. The day after tomorrow you understand why. For today: compare the length and then the elements in a loop, or turn both into text with `join`.\n\nTo ask whether a value is a list: `Array.isArray(x)`. For `typeof []` the answer is `object`.'),
      `const order = { name: "Reem", items: ["House blend", "Mug"], total: 137 };
console.log(order.items[0], "and", order.items.length - 1, "more");

console.log([1, 2] === [1, 2]);
console.log([1, 2].join() === [1, 2].join());

console.log(Array.isArray(order.items), Array.isArray(order));
console.log(typeof order.items, typeof order);`,
      B('المقارنة بـ`join` تخدعك إذا كان في العناصر فاصلة أو اختلط النوع: `[1]` و`["1"]` يعطيان النص نفسه. للعرض والتجربة تكفي، لا للمال.', 'Comparing with `join` fools you when the elements have a comma, or the types are mixed: `[1]` and `["1"]` give the same text. It is enough for a quick try, and not for money.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف اسماً رابعاً، ولا تغيّر سطراً آخر.', 'In the first example add a fourth name, and change no other line.', '‏`at(-1)` تعطي الجديد، والطول 4.', '`at(-1)` gives the new one, and the length is 4.'),
    P('في المثال الثاني اكتب بعد سطر السعر `prices = [1];` واقرأ الخطأ، ثم احذفه.', 'In the second example write `prices = [1];` after the line with the price, read the error, and take it out again.', '‏`TypeError: Assignment to constant variable.`', '`TypeError: Assignment to constant variable.`'),
    P('في المثال الثالث اطبع مدينة مها بطريقتين.', 'In the third example print the city of Maha in two ways.', '‏`orders[2].city` و`orders.at(-1).city`، والناتج `RYD`.', '`orders[2].city` and `orders.at(-1).city`, which both give `RYD`.'),
    P('في المثال الثالث اكتب `orders[9].name` بلا علامة الاستفهام.', 'In the third example write `orders[9].name`, without the question mark.', '‏`TypeError: Cannot read properties of undefined (reading \'name\')`', '`TypeError: Cannot read properties of undefined (reading \'name\')`'),
    P('في المثال الرابع اطبع الجدول بلا القائمة الثانية.', 'In the fourth example print the table without the second list.', 'كل الأعمدة: `name` و`city` و`total`.', 'All the columns: `name`, `city` and `total`.'),
    P('اكتب ثلاثة أشياء من بيتك كقائمة سجلات: الاسم والغرفة والثمن. ثم اطبع مجموع أثمانها.', 'Write three things from your home as a list of records: the name, the room and the price. Then print the sum of the prices.', 'قائمة واحدة، وحلقة واحدة، ولا رقم مكان في الكود.', 'One list, one loop, and no number of a place in the code.')
  ],
  drills: [
    D(B('ضع في `last` آخر اسم في القائمة، مهما كان طولها.', 'Put the last name of the list into `last`, whatever its length.'),
      `const queue = ['Reem', 'Fahad', 'Maha', 'Noor'];
const last = queue[queue.length];`,
      { test: `expect(last, 'Noor', 'last')` },
      [B('الطول أكبر من آخر مكان بواحد.', 'The length is one more than the last place.'), B('‏`queue.at(-1)`', '`queue.at(-1)`')],
      `const queue = ['Reem', 'Fahad', 'Maha', 'Noor'];
const last = queue.at(-1);`),
    D(B('القائمة فارغة، ويجب أن تكون `message` هي `empty`. أصلح السؤال.', 'The list is empty, and `message` should be `empty`. Repair the question.'),
      `const orders = [];
let message = 'some';
if (!orders) {
  message = 'empty';
}`,
      { test: `expect(message, 'empty', 'message')` },
      [B('القائمة الفارغة موجودة، فهي «نعم».', 'An empty list exists, so it counts as yes.'), B('‏`orders.length === 0`', '`orders.length === 0`')],
      `const orders = [];
let message = 'some';
if (orders.length === 0) {
  message = 'empty';
}`),
    D(B('غيّر مبلغ فهد إلى 300، ثم ضع في `sum` مجموع الطلبين.', 'Change the amount of Fahad to 300, and then put the sum of the two orders into `sum`.'),
      `const orders = [{ name: 'Reem', total: 185 }, { name: 'Fahad', total: 310 }];
let sum = 0;
for (const order of orders) {
  sum += order.total;
}`,
      { test: `expect(orders[1].total, 300, 'total of Fahad')
expect(sum, 485, 'sum')` },
      [B('فهد في المكان 1.', 'Fahad is at place 1.'), B('‏`orders[1].total = 300;` قبل الحلقة.', '`orders[1].total = 300;` before the loop.')],
      `const orders = [{ name: 'Reem', total: 185 }, { name: 'Fahad', total: 310 }];
orders[1].total = 300;
let sum = 0;
for (const order of orders) {
  sum += order.total;
}`),
    D(B('اجمع القائمتين في قائمة سجلات اسمها `orders`، في كل سجل `name` و`total`. اكتبها بيدك.', 'Turn the two lists into one list of records named `orders`, each with `name` and `total`. Write it by hand.'),
      `const names = ['Reem', 'Maha'];
const totals = [185, 92];`,
      { test: `expect(orders.length, 2, 'number of orders')
expect(orders[1].name, 'Maha', 'second name')
expect(orders[1].total, 92, 'second total')` },
      [B('كل سجل بين `{ }`، والقائمة بين `[ ]`.', 'Each record is between `{ }`, and the list between `[ ]`.'), B('‏`{ name: names[0], total: totals[0] }`', '`{ name: names[0], total: totals[0] }`')],
      `const names = ['Reem', 'Maha'];
const totals = [185, 92];
const orders = [
  { name: names[0], total: totals[0] },
  { name: names[1], total: totals[1] },
];`),
    D(B('ضع في `cheapest` **السجل** صاحب أقل سعر.', 'Put **the record** with the lowest price into `cheapest`.'),
      `const items = [{ name: 'House', price: 92 }, { name: 'Filter', price: 18 }, { name: 'Mug', price: 45 }];
let cheapest = null;
for (const item of items) {
  cheapest = item;
}`,
      { test: `expect(cheapest.name, 'Filter', 'name of the cheapest')` },
      [B('قارن السعر، واحفظ السجل.', 'Compare the price, and keep the record.'), B('‏`if (cheapest === null || item.price < cheapest.price)`', '`if (cheapest === null || item.price < cheapest.price)`')],
      `const items = [{ name: 'House', price: 92 }, { name: 'Filter', price: 18 }, { name: 'Mug', price: 45 }];
let cheapest = null;
for (const item of items) {
  if (cheapest === null || item.price < cheapest.price) {
    cheapest = item;
  }
}`)
  ],
  code: [
    C(B('مخزون اليوم: ما الذي يحتاج إلى طلب؟', 'The stock of today: what has to be ordered?'), `// stock.mjs    node stock.mjs
const stock = [
  { item: "House blend", left: 12, min: 20, price: 60 },
  { item: "Yirgacheffe", left: 30, min: 10, price: 75 },
  { item: "Paper filter", left: 4, min: 25, price: 9 },
];

let cost = 0;
let missing = 0;
for (const row of stock) {
  if (row.left >= row.min) continue;
  const need = row.min - row.left;
  missing += 1;
  cost += need * row.price;
  console.log(\`\${row.item.padEnd(14)} order \${String(need).padStart(3)}\`);
}
console.log(missing === 0 ? "Nothing to order." : \`\${missing} of \${stock.length} items, about \${cost} SAR\`);`, { node: 1 })
  ],
  words: [
    W('array', 'قائمة قيم مرتبة بين قوسين مربعين', 'a list of values with an order, in square brackets', '`[185, 240]` is an array of two numbers.'),
    W('element', 'قيمة واحدة في القائمة', 'one value in a list', 'The first element has the place 0.'),
    W('record', 'ما نعرفه عن شيء واحد، في خانات بأسماء', 'what we know about one thing, in fields with names', 'Each order is one record.'),
    W('field', 'خانة واحدة في السجل', 'one named part of a record', '`city` is a field of the order.'),
    W('row', 'سطر في جدول، أي سجل', 'a line in a table, which is a record', 'The table has three rows.'),
    W('column', 'الخانة نفسها في كل الأسطر', 'the same field in all the rows', 'The column `total` is empty.')
  ],
  read: [
    R('MDN: Array', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', 'الصفحة الرسمية. طويلة: اقرأ أولها حتى مثال الوصول إلى العناصر.', 'The official page. It is long: read the front, up to the example on reaching the elements.'),
    R('javascript.info: Arrays', 'https://javascript.info/array', 'شرح من البداية مع تمارين. اترك قسم الأداء الآن.', 'An explanation from the start, with exercises. Leave the part on performance for now.')
  ],
  challenge: B('افتح جدول Excel تستعمله فعلاً، وخذ أول خمسة صفوف منه. اكتبها كقائمة سجلات، واسم كل خانة هو رأس العمود بالإنجليزية. ثم اطبعها بـ`console.table`، واحسب مجموع عمود واحد. هل وجدت خلية فارغة؟ قرر: هل تكتبها `null` أم `""` أم `0`؟ الثلاثة ليست واحداً.',
        'Open an Excel table that you really use, and take its first five rows. Write them as a list of records, where the name of each field is the head of the column. Then print them with `console.table`, and work out the sum of one column. Did you find an empty cell? Decide whether to write it as `null`, as `""` or as `0`. The three are not the same.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [10, 20, 30];\nconsole.log(a[1] + a.length);\n```', 'What does this code print?\n\n```js\nconst a = [10, 20, 30];\nconsole.log(a[1] + a.length);\n```'), ['23'], B('المكان 1 فيه 20، والطول 3، ومجموعهما 23.', 'Place 1 holds 20, and the length is 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [5, 6];\na[0] = 9;\nconsole.log(a.join("-"));\n```', 'What does this code print?\n\n```js\nconst a = [5, 6];\na[0] = 9;\nconsole.log(a.join("-"));\n```'), ['9-6'], B('القائمة تتغير في مكانها، حتى مع `const`.', 'A list changes in its place, even with `const`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst orders = [{ n: "A", t: 5 }, { n: "B", t: 8 }];\nconsole.log(orders[1].t);\n```', 'What does this code print?\n\n```js\nconst orders = [{ n: "A", t: 5 }, { n: "B", t: 8 }];\nconsole.log(orders[1].t);\n```'), ['8'], B('السجل الثاني مكانه 1، ومنه تقرأ الخانة `t`.', 'The second record has the place 1, and from it comes the field `t`.'), {}),
    Q(B('‏`if (orders)` نُفّذت والقائمة فارغة. لماذا؟', '`if (orders)` ran, and the list is empty. Why?'), [
      B('القائمة الفارغة شيء موجود، فهي «نعم»', 'an empty list is a thing, and counts as yes'),
      B('الطول صفر، والصفر «نعم» عند `if`', 'its length is zero, and zero counts as yes'),
      B('‏`const` تجعل كل قيمة «نعم»', 'with a `const` each value counts as yes'),
      B('في القائمة عنصر مخفي فارغ', 'the list has a hidden, empty element')
    ], B('اسأل عن عدد العناصر: `orders.length === 0`.', 'Ask about the number of elements: `orders.length === 0`.')),
    Q(B('‏`orders[0].totl = 210` ولم يتغير المبلغ. ما الذي حدث؟', '`orders[0].totl = 210`, and the amount did not change. What happened?'), [
      B('صنعت خانة جديدة بالاسم الخاطئ', 'it made a new field with the wrong name'),
      B('‏`const` منعت تغيير ما في السجل', 'the `const` did not let the record change'),
      B('السجلات لا تتغير بعد كتابتها', 'a record is fixed once it is written'),
      B('التغيير يظهر بعد نهاية الحلقة', 'the change shows after the loop is over')
    ], B('الكتابة في خانة غير موجودة تصنعها، بلا أي رسالة.', 'Writing into a field that does not exist makes it, with no message.')),
    Q(B('لماذا سجل لكل طلب أفضل من ثلاث قوائم متوازية؟', 'Why is a record for each order better than three lists side by side?'), [
      B('ترتيب واحدة منها لا يخلط الباقي', 'sorting one of them can not mix up the rest'),
      B('السجلات أصغر في الذاكرة دائماً', 'records always take less of the memory'),
      B('القوائم لا تقبل النصوص والأرقام', 'lists do not take both text and numbers'),
      B('الحلقة لا تعمل إلا مع السجلات', 'a loop only works on a list of records')
    ], B('الاسم والمبلغ شيء واحد، فلا يمكن أن يفترقا.', 'The name and the amount are one thing, so they can not be parted.')),
    Q(B('‏`[1, 2] === [1, 2]` جوابها `false`. عمّ تسأل `===` هنا؟', '`[1, 2] === [1, 2]` is `false`. What does `===` ask here?'), [
      B('هل هما القائمة نفسها؟', 'are they the very same list?'),
      B('هل فيهما الأرقام نفسها؟', 'do they hold the same numbers?'),
      B('هل لهما الطول نفسه؟', 'do they have the same length?'),
      B('هل هما من النوع نفسه؟', 'are they of the same type?')
    ], B('كتبت قائمتين، فهما اثنتان ولو تشابهتا. قارن العناصر بنفسك.', 'You wrote two lists, so they are two, however alike. Compare the elements yourself.')),
    Q(B('ما الأنسب لعميل واحد: اسمه وجواله ومدينته؟', 'What fits one customer best, with a name, a phone and a city?'), [
      B('سجل بثلاث خانات', 'a record with three fields'),
      B('قائمة من ثلاثة نصوص', 'a list of three texts'),
      B('ثلاث قوائم منفصلة', 'three separate lists'),
      B('نص واحد بينه فواصل', 'one text with commas')
    ], B('لكل خانة معنى مختلف، والوصول إليها بالاسم لا بالمكان.', 'Each field means something else, and you reach it by its name and not by its place.')),
    O(B('مجموع طلبات الرياض من قائمة سجلات. رتّب:', 'The sum of the orders from Riyadh, from a list of records. Put it in order.'), [
      B('اكتب `let sum = 0;`', 'write `let sum = 0;`'),
      B('خذ السجل التالي من القائمة', 'take the next record of the list'),
      B('اتركه إذا كانت مدينته غير الرياض', 'leave it when its city is not Riyadh'),
      B('أضف خانة المبلغ إلى المجموع', 'add the field with the amount to the sum'),
      B('اطبع المجموع بعد الحلقة', 'print the sum after the loop')
    ], B('الشكل نفسه من الأسبوع الثالث، والجديد هو `order.city`.', 'It is the same form as in week 3, and what is new is `order.city`.'))
  ]
};
