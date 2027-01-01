// JavaScript week 5, day 2 — records inside records: read a deep value without a crash, know where the path broke, change a deep value in a copy, make a flat row for a table, and go over a list that is in a record that is in a list.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('سجل داخل سجل', 'A record in a record'),
  goal: B('تقرأ قيمة عميقة بلا توقف مفاجئ، وتعرف أين انقطع الطريق، وتغيّر في نسخة دون أن تفقد شيئاً، وتصنع من البيانات العميقة جدولاً.',
        'Read a deep value without a sudden stop, know where the path broke, change a copy without losing anything, and make a table from deep data.'),
  learn: [
    L(B('صندوق داخل صندوق', 'A box in a box'),
      B('هذا طلب كما يصل من متجر على الإنترنت:\n\n- `order.customer` سجل فيه اسم وعنوان.\n- `order.customer.address` سجل داخله.\n- `order.items` قائمة، وكل عنصر فيها سجل.\n\nتقرأ من الخارج إلى الداخل، نقطة بعد نقطة. اقرأ المسار بصوت عالٍ: الطلب، ثم عميله، ثم عنوانه، ثم مدينته.\n\nوالقائمة في الطريق تحتاج إلى مكان: `order.items[0].name`. لا توجد `order.items.name`! القائمة ليس لها اسم صنف، عناصرها لها. هذا أكثر خطأ يقع فيه من يقرأ رد خدمة أول مرة.\n\n**كيف تعرف الشكل؟** اطبع طبقة واحدة في كل مرة: `Object.keys(order)`، ثم `Object.keys(order.customer)`. طبع السجل كله من مئتي سطر يضيّعك.\n\nو`console.log` في Node تختصر الطبقات العميقة إلى `[Object]`. ليست قيمة ضائعة، بل طبع مختصر. لتراها كلها: `console.dir(order, { depth: null })`.',
        'This is an order as it comes from a shop on the internet:\n\n- `order.customer` is a record with a name and an address.\n- `order.customer.address` is a record inside it.\n- `order.items` is a list, and each element in it is a record.\n\nYou read from the outside to the inside, dot after dot. Read the path aloud: the order, then its customer, then the address, then the city.\n\nAnd a list on the way needs a place: `order.items[0].name`. There is no `order.items.name`! The list has no name of an item, its elements have one. It is the most common mistake of those who read the answer of a service for the first time.\n\n**How do you learn the shape?** Print one layer at a time: `Object.keys(order)`, and then `Object.keys(order.customer)`. A print of the whole record, two hundred lines long, only gets you lost.\n\nIn Node `console.log` shortens the deep layers to `[Object]`. No value is lost, it is only a short print. To see it all: `console.dir(order, { depth: null })`.'),
      `const order = {
  id: 7,
  customer: { name: "Reem", address: { city: "RYD", street: "Olaya" } },
  items: [
    { name: "House blend", bags: 2, price: 92 },
    { name: "Yirgacheffe", bags: 1, price: 110 },
  ],
};
console.log(Object.keys(order));
console.log(order.customer.address.city);
console.log(order.items[0].name, "|", order.items.name);
console.log(order.items.at(-1).price, order.items.length);`,
      B('الرد من خدمة يكون أحياناً `{ data: [ … ] }` لا القائمة نفسها. فـ`reply.length` تعطي `undefined`، والحلقة تقول `is not iterable`. اطبع المفاتيح أولاً، تجد `data` في ثانية.', 'The answer of a service is often `{ data: [ … ] }`, and not the list itself. Then `reply.length` is `undefined`, and the loop says `is not iterable`. Print the keys first, and you see `data` in a second.'), { run: 'js' }),
    L(B('الطريق قد ينقطع: `?.`', 'The path may break: `?.`'),
      B('طلب استلام من الفرع: لا عنوان فيه. `order.customer.address.city` توقف البرنامج:\n\n`TypeError: Cannot read properties of undefined (reading \'city\')`\n\nاقرأ الرسالة جيداً. لا تقول إن `city` ناقصة. تقول: **ما قبلها** هو `undefined`. الناقص هو `address`.\n\nالعلامة `?.` تسأل قبل الخطوة: هل يوجد شيء هنا؟ إن لم يوجد توقفت بهدوء وأعطت `undefined`:\n\n- `order.customer.address?.city` للخانة.\n- `order.items?.[0]` للقائمة. النقطة تبقى قبل القوس.\n- `order.customer.address?.city ?? "pickup"` ومعها بديل.\n\n**ضعها في المكان الذي قد ينقص حقاً، لا في كل مكان.** الطلب له عميل دائماً. فإذا كتبت `order?.customer?.address?.city` وجاء طلب بلا عميل، وهذا خطأ كبير، مر بصمت وكُتب «استلام من الفرع». العلامة تقول للقارئ: «هذا قد ينقص، وهو عادي». لا تقلها عما ليس عادياً.',
        'An order that is picked up at the branch has no address. `order.customer.address.city` stops the program:\n\n`TypeError: Cannot read properties of undefined (reading \'city\')`\n\nRead the message well. It does not say that `city` is missing. It says: **what comes before it** is `undefined`. What is missing is `address`.\n\nThe mark `?.` asks before the step: is there something here? If not, it stops quietly and gives `undefined`:\n\n- `order.customer.address?.city` for a field.\n- `order.items?.[0]` for a list. The dot stays before the bracket.\n- `order.customer.address?.city ?? "pickup"`, with another value.\n\n**Put it where something may really be missing, and not all over.** An order always has a customer. If you write `order?.customer?.address?.city`, and an order comes without a customer, which is a serious mistake, it passes in silence and is written down as “pickup”. The mark says to the reader: “this may be missing, and that is normal”. Do not say so of what is not normal.'),
      `const orders = [
  { id: 1, customer: { name: "Reem", address: { city: "RYD" } } },
  { id: 2, customer: { name: "Fahad" } },
  { id: 3, customer: { name: "Maha", address: null } },
];
for (const order of orders) {
  console.log(order.id, order.customer.address?.city ?? "pickup");
}
const empty = { id: 4, customer: { name: "Omar" } };
console.log(empty.items?.[0]?.name ?? "no items");
console.log(empty.customer.address.city);`,
      B('‏`order.total?.toFixed(2) ?? 0` في فاتورة: المبلغ الناقص صار صفراً، والفاتورة خرجت. ما يجب أن يوجد لا يُقرأ بـ`?.`، بل يُفحص ويوقف العمل.', '`order.total?.toFixed(2) ?? 0` in an invoice: the missing amount became a zero, and the invoice went out. What has to be there is not read with `?.`, it is checked, and it stops the work.'), { run: 'js', err: 1 }),
    L(B('غيّر في العمق، في نسخة', 'Change something deep, in a copy'),
      B('في الأسبوع الماضي رأيت أن `{ ...order }` تنسخ طبقة واحدة. فما الطريقة الصحيحة لتغيير المدينة في نسخة؟\n\n**انسخ كل طبقة في الطريق إلى ما تغيّره:**\n\n```js\nconst moved = {\n  ...order,\n  customer: {\n    ...order.customer,\n    address: { ...order.customer.address, city: "JED" },\n  },\n};\n```\n\nاقرأها من الخارج: طلب كالأول، لكن عميله عميل كالأول، لكن عنوانه عنوان كالأول، لكن مدينته جدة.\n\nوالطبقات التي لم تلمسها، مثل `items`، تبقى مشتركة. وهذا توفير لا خطأ، ما دمت لا تغيّر فيها.\n\n**الطريق الأقصر:** `structuredClone` ثم تغيير مباشر في النسخة. أوضح حين تكون الطبقات كثيرة، وأبطأ حين تكون السجلات ألوفاً.\n\nأيهما؟ طبقتان: `...`. أكثر: `structuredClone`. والكتابة بـ`...` ستراها كل يوم في React في الأسبوع 32، فتعلّم أن تقرأها من الآن.',
        'Last week you saw that `{ ...order }` copies one layer. So what is the right way to change the city in a copy?\n\n**Copy each layer on the way to what you change:**\n\n```js\nconst moved = {\n  ...order,\n  customer: {\n    ...order.customer,\n    address: { ...order.customer.address, city: "JED" },\n  },\n};\n```\n\nRead it from the outside: an order like the first, but its customer is a customer like the first, but the address is an address like the first, but its city is Jeddah.\n\nThe layers that you did not touch, such as `items`, stay shared. This saves work and is no mistake, as long as you change nothing in them.\n\n**The shorter way:** `structuredClone`, and then change the copy directly. It is clearer when there are many layers, and slower when there are thousands of records.\n\nWhich one? For two layers: `...`. For more: `structuredClone`. The form with `...` you will see daily in React in week 32, so learn to read it now.'),
      `const order = {
  id: 7,
  customer: { name: "Reem", address: { city: "RYD", street: "Olaya" } },
  items: [{ name: "House blend", bags: 2 }],
};
const moved = {
  ...order,
  customer: { ...order.customer, address: { ...order.customer.address, city: "JED" } },
};
console.log(moved.customer.address, moved.customer.name);
console.log("The original:", order.customer.address.city);
console.log("Shared items:", moved.items === order.items);

const wrong = { ...order, customer: { address: { city: "JED" } } };
console.log(wrong.customer.name);`,
      B('نسيان `...order.customer` لا يعطي خطأ: الاسم والجوال يختفيان من النسخة، وتكتشف ذلك في ملصق شحن بلا اسم. بعد كل تغيير عميق اطبع السجل واقرأ **ما لم تغيّره**.', 'To forget `...order.customer` gives no error: the name and the phone are gone from the copy, and you find out from a shipping label without a name. After each deep change, print the record and read **what you did not change**.'), { run: 'js' }),
    L(B('من العمق إلى صف في جدول', 'From the deep to a row in a table'),
      B('هدى تريد الطلبات في Excel. وExcel صفوف وأعمدة، لا صناديق داخل صناديق. فتصنع من كل طلب سجلاً **مسطحاً**: كل خانة فيه قيمة واحدة.\n\nتكتب الأعمدة بيدك، عموداً في كل سطر:\n\n```js\nconst row = {\n  id: order.id,\n  name: order.customer.name,\n  city: order.customer.address?.city ?? "",\n};\n```\n\nهذا السجل الصغير هو المكان الوحيد الذي يعرف شكل الطلب العميق. وما بعده يعمل مع أعمدة بسيطة. إذا غيّر المتجر شكله، غيّرت هنا فقط.\n\n**وماذا عن الأصناف؟** طلب فيه ثلاثة أصناف: صف واحد أم ثلاثة؟ كلاهما صحيح، لسؤالين مختلفين:\n\n- **صف لكل طلب:** «كم طلباً من جدة؟» وفيه مجموع الأصناف.\n- **صف لكل صنف:** «كم كيساً من هذا البن؟» ورقم الطلب يتكرر.\n\nقرر قبل أن تكتب. والخلط بينهما هو مصدر الأرقام المضاعفة: رسوم التوصيل في ثلاثة صفوف للطلب نفسه تُجمع ثلاث مرات.',
        'Huda wants the orders in Excel. And Excel is rows and columns, not boxes in boxes. So from each order you make **a flat** record: each field in it has one value.\n\nYou write the columns by hand, one in each line:\n\n```js\nconst row = {\n  id: order.id,\n  name: order.customer.name,\n  city: order.customer.address?.city ?? "",\n};\n```\n\nThis small record is the only place that knows the deep shape of an order. All that comes after works with simple columns. When the shop changes its shape, you change it only here.\n\n**And the items?** An order has three of them: one row, or three? Both are right, for two different questions:\n\n- **A row for each order:** “how many orders from Jeddah?” It holds the sum of the items.\n- **A row for each item:** “how many bags of this coffee?” And the number of the order repeats.\n\nDecide before you write. Mixing the two is where doubled numbers come from: a delivery fee in three rows of one order is added three times.'),
      `const orders = [
  { id: 1, fee: 25, customer: { name: "Reem", address: { city: "RYD" } },
    items: [{ name: "House blend", bags: 2 }, { name: "Gift box", bags: 1 }, { name: "Cups", bags: 4 }] },
  { id: 2, fee: 30, customer: { name: "Fahad" }, items: [{ name: "House blend", bags: 1 }] },
];
const perItem = [];
for (const order of orders) {
  for (const item of order.items) {
    perItem.push({
      id: order.id,
      city: order.customer.address?.city ?? "",
      item: item.name,
      bags: item.bags,
      fee: order.fee,
    });
  }
}
console.table(perItem);

let fees = 0;
for (const row of perItem) fees += row.fee;
console.log("Fees from the rows:", fees, "| the truth:", orders[0].fee + orders[1].fee);`,
      B('الخانة التي فيها قائمة تُكتب في CSV هكذا: `[object Object]`. إذا رأيت هذه الكلمة في ملف أو رسالة عميل، فأنت وضعت صندوقاً في مكان قيمة.', 'A field with a list in it is written into a CSV as `[object Object]`. When you see these words in a file, or in a message to a customer, you put a box where a value belongs.'), { run: 'js' }),
    L(B('كائن بمفاتيح أم قائمة؟', 'A record with keys, or a list?'),
      B('المنتجات عندك: كيف تحفظها؟\n\n**قائمة:** `[{ sku: "HB", price: 92 }, { sku: "YG", price: 110 }]`\n**بمفاتيح:** `{ HB: { price: 92 }, YG: { price: 110 } }`\n\n- تصل إلى منتج بعينه كثيراً، كسعر الصنف عند الكاشير؟ **بالمفاتيح**: `products[sku]` بلا بحث.\n- تعرضها بترتيب، أو ترتبها، أو يتكرر المعرف؟ **قائمة**.\n\nوكثيراً ما تحتاج إلى الاثنين: البيانات تصل قائمة، فتبني منها **فهرساً** مرة واحدة قبل الحلقة، كفهرس آخر الكتاب:\n\n`for (const p of list) bySku[p.sku] = p;`\n\nهو السجل نفسه باسم ثانٍ، لا نسخة منه. ثم كل بحث خطوة واحدة.\n\n**ولماذا لا أبحث بـ`find` كل مرة؟** لعشرة منتجات لا فرق. ولألفي طلب وألفي منتج: `find` داخل الحلقة قد تعمل مليوني مقارنة، والفهرس ألفي خطوة للبناء وألفين للقراءة. تقيس ذلك بنفسك في الأسبوع 7.\n\nوإذا تكرر المفتاح؟ الأخير يكتب فوق الأول بصمت. افحص قبل الكتابة إن كان ذلك خطأً عندك.',
        'Your products: how do you keep them?\n\n**As a list:** `[{ sku: "HB", price: 92 }, { sku: "YG", price: 110 }]`\n**By key:** `{ HB: { price: 92 }, YG: { price: 110 } }`\n\n- You often go to one certain product, such as its price at the till? **By key**: `products[sku]`, with no search.\n- You show them in an order, sort them, or an id may repeat? **A list**.\n\nOften you need both: the data comes as a list, and you build **an index** of it once, before the loop, like the index at the end of a book:\n\n`for (const p of list) bySku[p.sku] = p;`\n\nIt is the same record under a second name, and no copy. From then on each search is one step.\n\n**Why not search with `find` each time?** For ten products there is no difference. For two thousand orders and two thousand products, a `find` in the loop can make two million comparisons, and the index two thousand steps to build and two thousand to read. You will measure it yourself in week 7.\n\nAnd when a key repeats? The last one is written over the first, in silence. Check before you write, if that is a mistake in your case.'),
      `const list = [
  { sku: "HB", name: "House blend", price: 92 },
  { sku: "YG", name: "Yirgacheffe", price: 110 },
  { sku: "HB", name: "House blend 250g", price: 28 },
];
const bySku = {};
for (const product of list) {
  if (Object.hasOwn(bySku, product.sku)) {
    console.log(\`Twice: \${product.sku} (\${bySku[product.sku].name} / \${product.name})\`);
    continue;
  }
  bySku[product.sku] = product;
}
for (const sku of ["YG", "HB", "XX"]) {
  console.log(sku, bySku[sku]?.price ?? "not in the list");
}`,
      B('مفاتيح من أرقام تغيّر الترتيب: `{ 20: …, 3: … }` تمر عليها الحلقة 3 ثم 20 مهما كان ترتيب كتابتك. إذا كان الترتيب مهماً فالقائمة هي المكان الصحيح.', 'Keys that are whole numbers change the order: over `{ 20: …, 3: … }` a loop goes 3 and then 20, in whatever order you wrote them. When the order matters, a list is the right place.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اطبع شارع العميل، ثم عدد أكياس الصنف الثاني.', 'In the first example print the street of the customer, and then the bags of the second item.', '‏`Olaya` ثم `1`: `order.items[1].bags`.', '`Olaya`, and then `1`: `order.items[1].bags`.'),
    P('في المثال الثاني اقرأ الخطأ الأخير: أي خانة هي الناقصة حقاً؟', 'In the second example read the last error: which field is really missing?', '‏`address`. الرسالة تسمّي ما كنت تقرؤه منها: `city`.', '`address`. The message names what you were reading from it: `city`.'),
    P('في المثال الثالث غيّر الشارع أيضاً في النسخة.', 'In the third example change the street in the copy too.', 'خانة أخرى بجانب `city`، والأصل لم يتغير.', 'One more field next to `city`, and the original is as it was.'),
    P('في المثال الثالث أصلح `wrong` ليبقى الاسم.', 'In the third example repair `wrong`, so that the name stays.', 'أضف `...order.customer,` قبل `address`.', 'Add `...order.customer,` before `address`.'),
    P('في المثال الرابع ابنِ `perOrder`: صف لكل طلب، وفيه مجموع الأكياس.', 'In the fourth example build `perOrder`: a row for each order, with the sum of its bags.', 'صفّان، و7 أكياس في الأول. والرسوم الآن تُجمع صحيحة.', 'Two rows, with 7 bags in the first. And now the fees add up right.'),
    P('في المثال الخامس احذف `continue` واقرأ سعر `HB`.', 'In the fifth example remove the `continue`, and read the price of `HB`.', '28 بدل 92: الأخير كتب فوق الأول.', '28 in place of 92: the last one was written over the first.')
  ],
  drills: [
    D(B('ضع في `first` اسم أول صنف في الطلب.', 'Put the name of the first item of the order into `first`.'),
      `const order = { id: 7, items: [{ name: 'House' }, { name: 'Cups' }] };
const first = order.items.name;`,
      { test: `expect(first, 'House', 'first')` },
      [B('القائمة ليس لها `name`، عناصرها لها.', 'The list has no `name`, its elements have one.'), B('‏`order.items[0].name`', '`order.items[0].name`')],
      `const order = { id: 7, items: [{ name: 'House' }, { name: 'Cups' }] };
const first = order.items[0].name;`),
    D(B('اطبع مدينة كل طلب، و`pickup` لمن لا عنوان له.', 'Print the city of each order, and `pickup` for those with no address.'),
      `const orders = [{ c: { address: { city: 'RYD' } } }, { c: {} }, { c: { address: null } }];
for (const o of orders) console.log(o.c.address.city);`,
      { out: `RYD
pickup
pickup` },
      [B('‏`?.` بعد ما قد ينقص.', '`?.` after the part that may be missing.'), B('‏`o.c.address?.city ?? \'pickup\'`', '`o.c.address?.city ?? \'pickup\'`')],
      `const orders = [{ c: { address: { city: 'RYD' } } }, { c: {} }, { c: { address: null } }];
for (const o of orders) console.log(o.c.address?.city ?? 'pickup');`),
    D(B('اصنع `moved`: الطلب نفسه ومدينته `JED`. لا يتغير الأصل، ولا يضيع الاسم.', 'Make `moved`: the same order with the city `JED`. The original does not change, and the name is not lost.'),
      `const order = { id: 7, customer: { name: 'Reem', city: 'RYD' } };
const moved = { ...order };
moved.customer.city = 'JED';`,
      { test: `expect(moved.customer.city, 'JED', 'moved city')
expect(moved.customer.name, 'Reem', 'moved name')
expect(order.customer.city, 'RYD', 'the original')` },
      [B('‏`...` نسخت الطبقة الأولى فقط.', 'The `...` only copied the first layer.'), B('‏`customer: { ...order.customer, city: \'JED\' }`', '`customer: { ...order.customer, city: \'JED\' }`')],
      `const order = { id: 7, customer: { name: 'Reem', city: 'RYD' } };
const moved = { ...order, customer: { ...order.customer, city: 'JED' } };`),
    D(B('ابنِ `rows`: صف مسطح لكل صنف، فيه `id` و`item` و`bags`.', 'Build `rows`: a flat row for each item, with `id`, `item` and `bags`.'),
      `const orders = [{ id: 1, items: [{ name: 'A', bags: 2 }, { name: 'B', bags: 1 }] }, { id: 2, items: [{ name: 'A', bags: 5 }] }];
const rows = [];`,
      { test: `expect(rows.length, 3, 'number of rows')
expect(rows[1].id + rows[1].item + rows[1].bags, '1B1', 'the second row')
expect(rows[2].bags, 5, 'bags in the third row')` },
      [B('حلقة على الطلبات، وداخلها حلقة على `order.items`.', 'A loop over the orders, and in it a loop over `order.items`.'), B('‏`rows.push({ id: order.id, item: item.name, bags: item.bags });`', '`rows.push({ id: order.id, item: item.name, bags: item.bags });`')],
      `const orders = [{ id: 1, items: [{ name: 'A', bags: 2 }, { name: 'B', bags: 1 }] }, { id: 2, items: [{ name: 'A', bags: 5 }] }];
const rows = [];
for (const order of orders) {
  for (const item of order.items) {
    rows.push({ id: order.id, item: item.name, bags: item.bags });
  }
}`),
    D(B('ابنِ الفهرس `byId` من القائمة، ثم ضع في `name` اسم صاحب الرقم 9، أو `none` إن لم يوجد.', 'Build the index `byId` from the list, and put into `name` the name for number 9, or `none` when there is no such one.'),
      `const list = [{ id: 7, name: 'Reem' }, { id: 8, name: 'Fahad' }];
const byId = {};

const name = byId[9].name;`,
      { test: `expect(byId[8].name, 'Fahad', 'byId[8].name')
expect(name, 'none', 'name')` },
      [B('حلقة تكتب `byId[c.id] = c;`', 'A loop that writes `byId[c.id] = c;`'), B('‏`byId[9]?.name ?? \'none\'`', '`byId[9]?.name ?? \'none\'`')],
      `const list = [{ id: 7, name: 'Reem' }, { id: 8, name: 'Fahad' }];
const byId = {};
for (const c of list) byId[c.id] = c;
const name = byId[9]?.name ?? 'none';`)
  ],
  code: [
    C(B('أين انقطع الطريق؟', 'Where did the path break?'), `// path.mjs    node path.mjs customer.address.city
const order = { id: 7, customer: { name: "Reem", adress: { city: "RYD" } }, items: [{ name: "House" }] };
const path = process.argv[2] ?? "customer.address.city";

let here = order;
const walked = ["order"];
for (const step of path.split(".")) {
  if (here === null || typeof here !== "object" || !Object.hasOwn(here, step)) {
    console.log(\`Stopped after \${walked.join(".")}: there is no "\${step}".\`);
    const keys = here !== null && typeof here === "object" ? Object.keys(here).join(", ") : "nothing, it is a value";
    console.log(\`There is: \${keys}\`);
    process.exit(1);
  }
  here = here[step];
  walked.push(step);
}
console.log(walked.join("."), "=", here);`, { node: 1, err: 1 })
  ],
  words: [
    W('nested', 'داخل شيء آخر من نوعه', 'placed inside another one of its kind', 'The address is nested in the customer.'),
    W('path', 'الخطوات من الخارج إلى القيمة', 'the steps from the outside to a value', 'The path is `customer.address.city`.'),
    W('optional', 'قد يوجد وقد لا يوجد، وكلاهما عادي', 'may be there or not, and both are normal', 'The address is optional, so it is read with `?.`.'),
    W('flatten', 'أزال الطبقات الداخلية', 'to take the inner layers away', 'Flatten the orders for Excel.'),
    W('lookup', 'الوصول إلى شيء بمفتاحه', 'getting a thing by its key', 'A lookup by id is one step.'),
    W('shape', 'أي خانات في البيانات وأين مكانها', 'which fields the data has, and where', 'Print the keys to learn the shape.')
  ],
  read: [
    R('MDN: Optional chaining', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining', 'متى تتوقف `?.`، ومتى لا تحميك.', 'When `?.` stops, and when it does not protect you.'),
    R('javascript.info: Object references and copying', 'https://javascript.info/object-copy', 'الطبقات والنسخ، مع تمارين.', 'Layers and copies, with tasks.')
  ],
  challenge: B('خذ فاتورة أو طلباً من متجر تشتري منه، واكتبه سجلاً فيه طبقتان على الأقل وقائمة أصناف. ثم اصنع منه صفوفاً مسطحة مرتين: صف للطلب، وصف لكل صنف. اكتب سؤالاً واحداً يجيبه كل جدول ولا يجيبه الآخر بسهولة.',
        'Take an invoice or an order from a shop where you buy, and write it as a record with at least two layers and a list of items. Then make flat rows from it in two ways: a row for the order, and a row for each item. Write one question for each table that the other can not answer easily.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { a: { b: [10, 20] } };\nconsole.log(o.a.b[1], o.a.c?.d, o.a.b.length);\n```', 'What does this code print?\n\n```js\nconst o = { a: { b: [10, 20] } };\nconsole.log(o.a.b[1], o.a.c?.d, o.a.b.length);\n```'), ['20 undefined 2'], B('‏`c` غير موجودة، فتوقفت `?.` وأعطت `undefined`.', 'There is no `c`, so `?.` stopped there and gave `undefined`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { u: { name: "Reem", city: "RYD" } };\nconst p = { ...o, u: { city: "JED" } };\nconsole.log(p.u.name ?? "lost", o.u.city);\n```', 'What does this code print?\n\n```js\nconst o = { u: { name: "Reem", city: "RYD" } };\nconst p = { ...o, u: { city: "JED" } };\nconsole.log(p.u.name ?? "lost", o.u.city);\n```'), ['lost RYD'], B('السجل الداخلي كُتب من جديد بلا `...o.u`، فضاع الاسم.', 'The inner record was written anew without `...o.u`, so the name is lost.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst by = {};\nfor (const p of [{ k: "A", n: 1 }, { k: "B", n: 2 }, { k: "A", n: 3 }]) by[p.k] = p;\nconsole.log(by.A.n, Object.keys(by).length);\n```', 'What does this code print?\n\n```js\nconst by = {};\nfor (const p of [{ k: "A", n: 1 }, { k: "B", n: 2 }, { k: "A", n: 3 }]) by[p.k] = p;\nconsole.log(by.A.n, Object.keys(by).length);\n```'), ['3 2'], B('المفتاح تكرر، فالأخير كتب فوق الأول، وبقي مفتاحان.', 'The key came twice, so the last was written over the first, and two keys are left.'), {}),
    Q(B('الرسالة `Cannot read properties of undefined (reading \'city\')`. ما الناقص في `order.address.city`؟', 'The message is `Cannot read properties of undefined (reading \'city\')`. What is missing in `order.address.city`?'), [
      '`address`',
      '`city`',
      '`order`',
      B('القيمة في `city`', 'the value in `city`')
    ], B('قرأ `city` من `undefined`، أي إن ما قبلها هو الذي لم يوجد.', 'It was reading `city` from `undefined`, so what comes before it was not there.')),
    Q(B('أين لا تضع `?.`؟', 'Where do you not put `?.`?'), [
      B('قبل مبلغ فاتورة يجب أن يوجد', 'on the amount that an invoice must have'),
      B('قبل عنوان طلب يُستلم من الفرع', 'on the address of an order that is picked up'),
      B('قبل ملاحظة قد لا يكتبها أحد', 'on a note that people may leave out'),
      B('قبل اسم شركة لعميل فرد', 'on the company of a private customer')
    ], B('ما لا يجوز أن ينقص يُفحص ويوقف العمل. `?.` تخفي نقصه.', 'What may never be missing is checked, and stops the work. A `?.` hides that it is missing.')),
    Q(B('رسوم التوصيل في التقرير ثلاثة أضعاف الحقيقة. أول ما تفحصه؟', 'The delivery fees in the report are three times the truth. What do you check first?'), [
      B('هل الصف لصنف أم لطلب', 'whether a row is an item or an order'),
      B('هل الرسوم نص أم رقم', 'whether the fee is text or a number'),
      B('هل الترتيب بالرسوم', 'whether it is sorted by the fee'),
      B('هل المدن مكتوبة صحيحة', 'whether the cities are spelled right')
    ], B('في صفوف الأصناف تتكرر رسوم الطلب مع كل صنف، فتُجمع مرات.', 'In rows of items the fee of an order repeats with each item, so it is added many times.')),
    Q(B('رأيت `[object Object]` في رسالة وصلت إلى عميل. ما الذي حدث؟', 'You see `[object Object]` in a message that a customer got. What happened?'), [
      B('وُضع سجل في مكان نص', 'a record was put where a text belongs'),
      B('الخانة كانت فارغة', 'the field of the record was empty'),
      B('الخط لا يعرف العربية', 'the font has no Arabic letters'),
      B('الرسالة أطول من اللازم', 'the message was too long')
    ], B('السجل إذا دخل في نص صار هذه الكلمة. اختر خانة منه.', 'A record that is put into a text becomes these words. Choose a field of it.')),
    Q(B('تقرأ سعر صنف بمعرفه آلاف المرات. كيف تحفظ المنتجات؟', 'You read the price of a product by its id thousands of times. How do you keep the products?'), [
      B('سجلاً مفاتيحه المعرفات', 'a record with the ids as keys'),
      B('قائمة مرتبة بالسعر', 'a list that is sorted by price'),
      B('قائمة تبحث فيها كل مرة', 'a list that you search each time'),
      B('نصاً تفصل فيه الفواصل', 'a text with commas in it')
    ], B('الوصول بالمفتاح خطوة واحدة، والبحث في قائمة يمر على عناصرها.', 'With a key it is one step, and a search in a list goes over its elements.')),
    O(B('خدمة جديدة ترد بسجل كبير لا تعرفه. رتّب:', 'A new service answers with a large record that you do not know. Put it in order.'), [
      B('اطبع مفاتيح الطبقة الأولى', 'print the keys of the first layer'),
      B('ادخل إلى الخانة التي تهمك', 'go into the field that matters to you'),
      B('اطبع أول عنصر في قائمتها', 'print the first element of its list'),
      B('اكتب صفاً مسطحاً بما تحتاج إليه', 'write a flat row with what you need'),
      B('جرّبه على كل السجلات', 'try it on all the records')
    ], B('تعرف الشكل أولاً، ثم تجرب عنصراً واحداً، ثم الجميع.', 'First the shape, then one element, and then all of them.'))
  ]
};
