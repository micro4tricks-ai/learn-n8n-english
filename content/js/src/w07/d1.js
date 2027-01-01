// JavaScript week 7, day 1 — filter and map: keep what you want and make each one into something else, the questions find, some and every, what the function is given, and joining two steps.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أبقِ، ثم حوّل', 'Keep, and then change'),
  goal: B('تكتب `filter` و`map` مكان الحلقات التي تجمع قائمة، وتختار بين `find` و`some` و`every` من سؤالك، وتصل الخطوات في سلسلة تُقرأ.',
        'Write `filter` and `map` in place of loops that collect a list, choose between `find`, `some` and `every` by your question, and join the steps into a chain that can be read.'),
  learn: [
    L(B('‏`filter`: أبقِ ما أريد', '`filter`: keep what I want'),
      B('في الأسبوع الماضي كتبت `keep(list, test)` بيدك: حلقة، وسؤال، وقائمة جديدة. اللغة عندها هذه الدالة جاهزة داخل كل قائمة:\n\n```js\nconst big = orders.filter(order => order.total >= 200);\n```\n\nاقرأها بصوت عالٍ: «من الطلبات أبقِ كل طلب مجموعه 200 أو أكثر».\n\nثلاث حقائق:\n\n- تخرج **قائمة جديدة**، والأصل كما هو.\n- تخرج قائمة **دائماً**. إذا لم ينجح أحد خرجت `[]`، لا `null`.\n- العناصر نفسها لم تُنسخ. الطلب في القائمة الجديدة هو الطلب القديم، باسمين. هذا درس الأسبوع الرابع.\n\n**والحذف أيضاً `filter`:** لا تفكر في ما تحذف، بل في ما يبقى. «احذف الطلب 8» تصير «أبقِ كل طلب رقمه ليس 8»: `orders.filter(o => o.id !== 8)`.\n\nوالسؤال قد يكون جاهزاً: `filter(Boolean)` تبقي كل ما هو «نعم»، وترمي الفارغ و`null` و`0`.',
        'Last week you wrote `keep(list, test)` by hand: a loop, a question and a new list. The language has this function ready, in every list:\n\n```js\nconst big = orders.filter(order => order.total >= 200);\n```\n\nRead it aloud: “from the orders, keep each order with a total of 200 or more”.\n\nThree facts:\n\n- A **new list** comes out, and the original stays as it was.\n- It is **always** a list. When nobody passes you get `[]`, and not `null`.\n- The elements themselves were not copied. An order in the new list is the old order, with two names. That was the lesson of week 4.\n\n**Removing is a `filter` too:** do not think of what you remove, but of what stays. “Remove order 8” becomes “keep each order whose number is not 8”: `orders.filter(o => o.id !== 8)`.\n\nAnd the question may be ready as well: `filter(Boolean)` keeps all that is a yes, and throws out the empty, `null` and `0`.'),
      `const orders = [
  { id: 7, name: "Reem", city: "RYD", total: 185 },
  { id: 8, name: "Fahad", city: "JED", total: 92 },
  { id: 9, name: "Maha", city: "RYD", total: 240 },
];

const riyadh = orders.filter(order => order.city === "RYD");
console.log(riyadh.length, orders.length);

const without8 = orders.filter(order => order.id !== 8);
console.log(without8.map(order => order.id));

const abha = orders.filter(order => order.city === "AHB");
console.log(abha, abha.length === 0 ? "none" : "some", abha ? "a list is a yes" : "");

riyadh[0].total = 0;
console.log("the original too:", orders[0].total);

console.log(["Reem", "", null, "Maha"].filter(Boolean), [3, 0, 5].filter(Boolean));`,
      B('‏`if (orders.filter(…))` صحيح دائماً، لأن القائمة الفارغة «نعم». اسأل `length > 0`. و`filter(Boolean)` على أكياس اليوم ترمي الصفر، والصفر رقم حقيقي، فيخرج متوسط أعلى من الحقيقة.', '`if (orders.filter(…))` is always true, as an empty list is a yes. Ask for `length > 0`. And `filter(Boolean)` on the bags of a day throws out the zero. A zero is a real number, so the average comes out higher than the truth.'), { run: 'js' }),
    L(B('‏`map`: اجعل كل واحد شيئاً آخر', '`map`: make each one into something else'),
      B('‏`filter` تقرر من يبقى. و`map` لا تحذف أحداً: **تدخل عشرة وتخرج عشرة**، لكن كل واحد صار شيئاً آخر.\n\n```js\nconst names = orders.map(order => order.name);\n```\n\nما تعيده دالتك هو ما يدخل القائمة الجديدة، في المكان نفسه.\n\n| تريد | الدالة |\n|---|---|\n| خانة واحدة | `o => o.name` |\n| سطراً للعرض | ``o => `#${o.id} ${o.name}` `` |\n| سجلاً فيه زيادة | `o => ({ ...o, tax: o.total * 0.15 })` |\n| أرقاماً من نصوص | `Number` |\n\nالثالثة أهمها: نسخة بالنقاط الثلاث، ثم الخانة الجديدة. الأصل لا يتغير، فتستطيع أن تقارن القديم بالجديد.\n\n**متى تبقى الحلقة؟** حين لا تريد قائمة، بل **فعلاً**: طباعة، أو إرسالاً، أو حفظاً. إذا كتبت `map` ولم تستعمل ما يخرج منها، فأنت تريد `for…of`. وهناك `forEach` التي تفعل ذلك، ولا تعيد شيئاً، ولا تستطيع أن توقفها بـ`break`. لهذا نفضّل الحلقة.',
        '`filter` decides who stays. `map` removes nobody: **ten go in and ten come out**, but each has become something else.\n\n```js\nconst names = orders.map(order => order.name);\n```\n\nWhat your function gives back is what goes into the new list, in the same place.\n\n| You want | The function |\n|---|---|\n| one field | `o => o.name` |\n| a line to show | ``o => `#${o.id} ${o.name}` `` |\n| a record with something more | `o => ({ ...o, tax: o.total * 0.15 })` |\n| numbers from texts | `Number` |\n\nThe third matters most: a copy with the three dots, and then the new field. The original does not change, so you can compare the old with the new.\n\n**When does the loop stay?** When you do not want a list but **an action**: printing, sending, saving. If you write a `map` and do not use what comes out of it, you want a `for…of`. There is also `forEach`, which does that, gives nothing back, and can not be stopped with `break`. That is why we prefer the loop.'),
      `const orders = [
  { id: 7, name: "Reem", total: 200 },
  { id: 8, name: "Fahad", total: 92 },
];

console.log(orders.map(order => order.name));
console.log(orders.map(order => \`#\${order.id} \${order.name.padEnd(6)} \${order.total.toFixed(2)}\`).join("\\n"));

const withTax = orders.map(order => ({ ...order, tax: order.total * 15 / 100 }));
console.log(withTax[0]);
console.log("the original:", orders[0]);

console.log("92.5,110,x".split(",").map(Number));

const nothing = orders.map(order => { order.total * 2 });
console.log(nothing);
console.log(orders.forEach(order => order.name));`,
      B('‏`map(order => { order.tax = 30; return order; })` تبدو نسخة، وهي تكتب في الطلبات الأصلية! القائمة جديدة والسجلات قديمة. استعمل `({ ...order, tax: 30 })`.', '`map(order => { order.tax = 30; return order; })` looks like a copy, and writes into the original orders! The list is new, and the records are old. Use `({ ...order, tax: 30 })`.'), { run: 'js' }),
    L(B('أسئلة جوابها واحد: `find` و`some` و`every`', 'Questions with one answer: `find`, `some`, `every`'),
      B('أحياناً لا تريد قائمة. تريد جواباً واحداً.\n\n| السؤال | الدالة | ما يخرج |\n|---|---|---|\n| أين الطلب 8؟ | `find` | العنصر، أو `undefined` |\n| في أي مكان؟ | `findIndex` | رقم، أو `-1` |\n| هل يوجد طلب غير مدفوع؟ | `some` | نعم أو لا |\n| هل كلها مدفوعة؟ | `every` | نعم أو لا |\n\nكلها تتوقف عندما تعرف الجواب. في قائمة فيها 20,000 طلب وجواب عند الثالث، تسأل ثلاث مرات فقط.\n\n‏`orders.filter(o => o.id === 8)[0]` تعطي جواب `find` نفسه، لكنها تسأل الجميع، ولا تقول ما تريد. اختر الدالة التي **اسمها سؤالك**.\n\n**والقائمة الفارغة؟** هنا مفاجأة منطقية:\n\n- ‏`[].some(…)` لا. لا يوجد أحد، فلا يوجد من ينجح.\n- ‏`[].every(…)` **نعم!** لا يوجد أحد يخالف.\n\nفإذا كتبت «إن كانت كل الأصناف جاهزة فأرسل الطلب»، فإن طلباً بلا أصناف يُرسل فارغاً. السؤال الكامل: `items.length > 0 && items.every(…)`.',
        'Sometimes you do not want a list. You want one answer.\n\n| The question | The function | What comes out |\n|---|---|---|\n| Where is order 8? | `find` | the element, or `undefined` |\n| In which place? | `findIndex` | a number, or `-1` |\n| Is there an order that is not paid? | `some` | yes or no |\n| Are all of them paid? | `every` | yes or no |\n\nAll of them stop when they know the answer. In a list of 20,000 orders where the answer is the third, they ask only three times.\n\n`orders.filter(o => o.id === 8)[0]` gives the same answer as `find`, but it asks everybody, and it does not say what you want. Choose the function **whose name is your question**.\n\n**And an empty list?** Here is a surprise that is logical:\n\n- `[].some(…)` is no. There is nobody, so nobody passes.\n- `[].every(…)` is **yes!** There is nobody who breaks the rule.\n\nSo when you write “if all the items are ready, send the order”, an order without items is sent empty. The complete question is `items.length > 0 && items.every(…)`.'),
      `const items = [
  { sku: "HB", ready: true },
  { sku: "YG", ready: false },
  { sku: "GIFT", ready: true },
];
let asked = 0;
const isReady = item => { asked += 1; return item.ready; };

console.log(items.find(item => item.sku === "YG"), items.find(item => item.sku === "XX"));
console.log(items.findIndex(item => item.sku === "YG"), items.findIndex(item => item.sku === "XX"));
console.log(items.some(isReady), "asked", asked);
asked = 0;
console.log(items.every(isReady), "asked", asked);

const canSend = order => order.items.every(isReady);
const canSendSafely = order => order.items.length > 0 && order.items.every(isReady);
const empty = { id: 9, items: [] };
console.log("an empty order:", canSend(empty), canSendSafely(empty));
console.log([].some(() => true), [].every(() => false));`,
      B('‏`find` قد لا تجد. `orders.find(…).total` تعمل شهراً، ثم يُحذف طلب فيتوقف البرنامج: `Cannot read properties of undefined`. اسأل أولاً، أو استعمل `?.` مع جواب واضح لمن لم يوجد.', '`find` may not find. `orders.find(…).total` works for a month, then an order is deleted and the program stops: `Cannot read properties of undefined`. Ask first, or use `?.` with a clear answer for the one that is not there.'), { run: 'js' }),
    L(B('ما الذي يصل إلى دالتك؟', 'What does your function get?'),
      B('كل هذه الدوال ترسل إلى دالتك ثلاثة أشياء، لا واحداً: **العنصر، ومكانه، والقائمة كلها.** وأنت تأخذ ما تحتاج.\n\nالمكان مفيد: لترقيم السطور، ولمقارنة العنصر بالذي قبله.\n\n```js\ndays.map((day, i) => i === 0 ? null : day.sales - days[i - 1].sales)\n```\n\nولهذا أيضاً خطأ مشهور. جرّب: `["10", "10", "10"].map(parseInt)`. تنتظر ثلاث عشرات، ويخرج `10, NaN, 2`!\n\nالسبب: `parseInt(text, base)` تأخذ مدخلاً ثانياً، هو أساس العد. و`map` أرسلت إليها المكان: صفر، ثم واحد، ثم اثنان. و`"10"` بالأساس اثنين هي 2.\n\n**القاعدة:** أعِر الدالة باسمها إذا كانت تأخذ مدخلاً واحداً، مثل `Number` و`String`. وإلا فغلّفها: `text => parseInt(text, 10)`.\n\n**والتكرار؟** ‏`names.filter((name, i) => names.indexOf(name) === i)` تبقي أول ظهور لكل اسم. اقرأها على مهل: «أبقِ الاسم إذا كان أول مكان له هو هذا المكان». تعمل، وهي بطيئة في القوائم الكبيرة. بعد غد تتعلم الأداة الصحيحة.',
        'All these functions send three things to yours, and not one: **the element, its place, and the whole list.** You take what you need.\n\nThe place is useful: for numbering lines, and for comparing an element with the one before it.\n\n```js\ndays.map((day, i) => i === 0 ? null : day.sales - days[i - 1].sales)\n```\n\nIt is also the cause of a famous mistake. Try `["10", "10", "10"].map(parseInt)`. You wait for three tens, and out comes `10, NaN, 2`!\n\nThe reason: `parseInt(text, base)` takes a second input, the base in which it counts. And `map` sent it the place: zero, then one, then two. And `"10"` in base two is 2.\n\n**The rule:** lend a function by its name when it takes only one input, like `Number` and `String`. If not, wrap it: `text => parseInt(text, 10)`.\n\n**And repeated ones?** `names.filter((name, i) => names.indexOf(name) === i)` keeps the first time of each name. Read it slowly: “keep the name if its first place is this place”. It works, and it is slow for large lists. The day after tomorrow you learn the right tool.'),
      `const days = [
  { day: "Sat", sales: 980 },
  { day: "Sun", sales: 760 },
  { day: "Mon", sales: 910 },
];
const lines = days.map((d, i) => {
  const change = i === 0 ? "" : d.sales - days[i - 1].sales;
  return \`\${i + 1}. \${d.day} \${d.sales} \${change > 0 ? "+" : ""}\${change}\`;
});
console.log(lines.join("\\n"));

console.log(["10", "10", "10"].map(parseInt));
console.log(["10", "10", "10"].map(Number));
console.log(["10", "10", "10"].map(text => parseInt(text, 10)));

const names = ["Reem", "Maha", "Reem", "Omar", "Maha"];
console.log(names.filter((name, i) => names.indexOf(name) === i));`,
      B('في أول يوم لا يوجد يوم قبله، و`days[-1]` هي `undefined`. بلا سؤال عن `i === 0` تقف: `Cannot read properties of undefined (reading \'sales\')`. الأول والأخير حالتان تُجرَّبان دائماً.', 'The first day has no day before it, and `days[-1]` is `undefined`. Without the question about `i === 0` it stops: `Cannot read properties of undefined (reading \'sales\')`. The first and the last are two cases to try each time.'), { run: 'js' }),
    L(B('خطوة بعد خطوة', 'One step after another'),
      B('ما يخرج من `filter` قائمة، وللقائمة `map`. فصلهما بنقطة:\n\n```js\nconst labels = orders\n  .filter(order => order.paid)\n  .map(order => `${order.name}: ${order.total}`);\n```\n\nاقرأ من فوق إلى تحت: من الطلبات، المدفوعة، اسم كل واحد ومبلغه. كل سطر خطوة، وكل خطوة قائمة جديدة.\n\n**الترتيب مهم:**\n\n- **صفِّ أولاً ثم حوّل.** إذا حوّلت الطلبات إلى أسماء، فلن تجد `paid` لتسأل عنها.\n- والتصفية أولاً توفّر العمل: لماذا تحضّر سطراً لطلب سترميه؟\n\nقارنها بالحلقة: اسم قائمة فارغة، وحلقة، وشرط، و`push`. السلسلة تقول **ماذا** تريد، والحلقة تقول **كيف**.\n\n**كيف تقرأ سلسلة كتبها غيرك ولا تفهمها؟** اقطعها. ضع خطوتها الأولى في `const` واطبعها، ثم الثانية. غالباً تجد الخطأ في الخطوة التي ظننتها واضحة.\n\nولا تجعلها ذكية. سلسلة من سبع خطوات لا يفهمها أحد، وأنت منهم بعد شهر. اكسرها إلى أسماء: `const paid = …` ثم `const labels = …`.',
        'What comes out of `filter` is a list, and a list has a `map`. Join them with a dot:\n\n```js\nconst labels = orders\n  .filter(order => order.paid)\n  .map(order => `${order.name}: ${order.total}`);\n```\n\nRead it from top to bottom: from the orders, the paid ones, the name and amount of each. Each line is a step, and each step is a new list.\n\n**The order matters:**\n\n- **Filter first, and then map.** When you have made the orders into names, there is no `paid` left to ask about.\n- And filtering first saves work: why prepare a line for an order that you will throw away?\n\nCompare it with the loop: a name for an empty list, a loop, a condition and a `push`. The chain says **what** you want, and the loop says **how**.\n\n**How do you read a chain by somebody else that you do not understand?** Cut it. Put its first step into a `const` and print it, then the second one. Most of the time the mistake is in the step that you thought was clear.\n\nAnd do not make it clever. Nobody understands a chain of seven steps, and in a month that includes you. Break it into names: `const paid = …`, and then `const labels = …`.'),
      `const orders = [
  { id: 7, name: " reem ", total: 185, paid: true },
  { id: 8, name: "Fahad", total: 92, paid: false },
  { id: 9, name: "maha", total: 240, paid: true },
];
const tidy = name => {
  const t = name.trim();
  return t.slice(0, 1).toUpperCase() + t.slice(1).toLowerCase();
};

const labels = orders
  .filter(order => order.paid)
  .map(order => ({ ...order, name: tidy(order.name) }))
  .toSorted((a, b) => b.total - a.total)
  .map(order => \`\${order.name}: \${order.total}\`);
console.log(labels);

console.log(orders.map(order => order.name).filter(name => name.paid));

const paid = orders.filter(order => order.paid);
console.log("step 1:", paid.length, "| step 2:", paid.map(order => tidy(order.name)));`,
      B('السطر الذي يسأل عن `name.paid` لا يعطي خطأ: النص ليس فيه `paid`، فالجواب `undefined`، أي «لا» للجميع. يخرج تقرير فارغ، وتظن هدى أنه لم يدفع أحد. قائمة فارغة لم تتوقعها: افحص الخطوة التي قبلها.', 'The line that asks for `name.paid` gives no error: a text has no `paid`, so the answer is `undefined`, a no for everybody. An empty report comes out, and Huda thinks that nobody paid. When a list is empty and you did not expect it, look at the step before.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أبقِ طلبات الرياض التي مجموعها فوق 200.', 'In the first example keep the orders of Riyadh above 200.', 'سؤال واحد بـ`&&`، ويبقى طلب Maha.', 'One question with `&&`, and the order of Maha stays.'),
    P('في المثال الثاني اجعل `withTax` فيها أيضاً `toPay`.', 'In the second example give `withTax` a `toPay` too.', '‏`toPay: order.total * 115 / 100`، أو دالة بقوسين و`return` إذا أردت استعمال `tax`.', '`toPay: order.total * 115 / 100`, or a function with braces and a `return` if you want to use `tax`.'),
    P('في المثال الثالث غيّر `every` إلى `some` في السطر الذي يعد. كم مرة سُئل؟', 'In the third example change `every` to `some` in the line that counts. How many times does it ask?', 'مرة واحدة: أول صنف جاهز، فالجواب معروف.', 'Once: the first item is ready, so the answer is known.'),
    P('في المثال الرابع احذف الشرط `i === 0` واقرأ الخطأ.', 'In the fourth example take away the condition `i === 0`, and read the error.', '`Cannot read properties of undefined (reading \'sales\')`', '`Cannot read properties of undefined (reading \'sales\')`'),
    P('في المثال الخامس انقل `map` الأخيرة إلى أول السلسلة. ماذا يحدث؟', 'In the fifth example move the last `map` to the start of the chain. What happens?', 'قائمة فارغة. صارت العناصر نصوصاً ولا `paid` فيها.', 'An empty list. The elements are texts now, and have no `paid`.'),
    P('افتح برنامجاً كتبته في الأسبوع الثالث أو الرابع، وابحث عن حلقة فيها `push`. اكتبها بـ`filter` أو `map`.', 'Open a program that you wrote in week 3 or 4, and look for a loop with a `push`. Write it with `filter` or `map`.', 'إذا كان فيها شرط ثم `push` للعنصر نفسه: `filter`. وإذا كان `push` لشيء جديد: `map`.', 'If it has a condition and a `push` of the same element: `filter`. If it is a `push` of something new: `map`.')
  ],
  drills: [
    D(B('اكتب `unpaidNames(orders)`: أسماء من لم يدفعوا، بسلسلة من خطوتين.', 'Write `unpaidNames(orders)`: the names of those who did not pay, as a chain of two steps.'),
      `function unpaidNames(orders) {
  return orders.map(o => o.name);
}`,
      { test: `const list = [{ name: 'Reem', paid: true }, { name: 'Omar', paid: false }, { name: 'Maha', paid: false }]
expect(unpaidNames(list), ['Omar', 'Maha'], 'two did not pay')
expect(unpaidNames([]), [], 'no orders')` },
      [B('التصفية قبل التحويل.', 'Filter before you map.'), B('‏`orders.filter(o => !o.paid).map(o => o.name)`', '`orders.filter(o => !o.paid).map(o => o.name)`')],
      `function unpaidNames(orders) {
  return orders.filter(o => !o.paid).map(o => o.name);
}`),
    D(B('اكتب `removeItem(cart, sku)`: سلة جديدة بلا هذا الصنف، والأصل لا يتغير.', 'Write `removeItem(cart, sku)`: a new cart without this item, and the original does not change.'),
      `function removeItem(cart, sku) {
  const i = cart.findIndex(item => item.sku === sku);
  cart.splice(i, 1);
  return cart;
}`,
      { test: `const cart = [{ sku: 'HB' }, { sku: 'YG' }]
expect(removeItem(cart, 'HB'), [{ sku: 'YG' }], 'without HB')
expect(cart.length, 2, 'the original')
expect(removeItem(cart, 'XX').length, 2, 'an item that is not there')` },
      [B('فكّر في ما يبقى.', 'Think of what stays.'), B('‏`cart.filter(item => item.sku !== sku)`', '`cart.filter(item => item.sku !== sku)`')],
      `function removeItem(cart, sku) {
  return cart.filter(item => item.sku !== sku);
}`),
    D(B('اكتب `withDiscount(items, percent)`: كل صنف نسخة فيها `price` بعد الخصم. لا تلمس الأصل.', 'Write `withDiscount(items, percent)`: each item as a copy with its `price` after the discount. Do not touch the original.'),
      `function withDiscount(items, percent) {
  return items.map(item => {
    item.price = item.price * (100 - percent) / 100;
    return item;
  });
}`,
      { test: `const items = [{ sku: 'HB', price: 100 }, { sku: 'YG', price: 50 }]
expect(withDiscount(items, 10), [{ sku: 'HB', price: 90 }, { sku: 'YG', price: 45 }], 'ten percent')
expect(items[0].price, 100, 'the original price')` },
      [B('القائمة جديدة، لكن السجل هو القديم.', 'The list is new, but the record is the old one.'), B('‏`({ ...item, price: … })`', '`({ ...item, price: … })`')],
      `function withDiscount(items, percent) {
  return items.map(item => ({ ...item, price: item.price * (100 - percent) / 100 }));
}`),
    D(B('اكتب `canSend(order)`: نعم إذا كان فيه أصناف وكلها جاهزة `ready`.', 'Write `canSend(order)`: yes when it has items and all of them are `ready`.'),
      `function canSend(order) {
  return order.items.every(item => item.ready);
}`,
      { test: `expect(canSend({ items: [{ ready: true }, { ready: true }] }), true, 'all ready')
expect(canSend({ items: [{ ready: true }, { ready: false }] }), false, 'one is not ready')
expect(canSend({ items: [] }), false, 'no items')` },
      [B('ما جواب `every` لقائمة فارغة؟', 'What does `every` say for an empty list?'), B('أضف `order.items.length > 0 &&`.', 'Add `order.items.length > 0 &&`.')],
      `function canSend(order) {
  return order.items.length > 0 && order.items.every(item => item.ready);
}`),
    D(B('اكتب `changes(numbers)`: الفرق بين كل رقم والذي قبله. ثلاثة أرقام تعطي فرقين.', 'Write `changes(numbers)`: the difference between each number and the one before it. Three numbers give two differences.'),
      `function changes(numbers) {
  return numbers.map((n, i) => n - numbers[i - 1]);
}`,
      { test: `expect(changes([980, 760, 910]), [-220, 150], 'three days')
expect(changes([5]), [], 'one day')
expect(changes([]), [], 'no days')` },
      [B('الأول لا يوجد قبله شيء. ابدأ من الثاني.', 'There is nothing before the first. Begin with the second.'), B('‏`numbers.slice(1).map((n, i) => n - numbers[i])`', '`numbers.slice(1).map((n, i) => n - numbers[i])`')],
      `function changes(numbers) {
  return numbers.slice(1).map((n, i) => n - numbers[i]);
}`)
  ],
  code: [
    C(B('تقرير صغير بسلسلة واحدة لكل سؤال', 'A small report, with one chain for each question'), `// today.mjs    node today.mjs            three questions, three chains
const orders = [
  { id: 7, name: "Reem", city: "RYD", total: 185, paid: true },
  { id: 8, name: "Fahad", city: "JED", total: 92, paid: false },
  { id: 9, name: "Maha", city: "RYD", total: 240, paid: true },
  { id: 10, name: "Abu Ali", city: "DMM", total: 310, paid: false },
];
const line = o => \`  #\${String(o.id).padEnd(3)} \${o.name.padEnd(8)} \${o.city} \${o.total.toFixed(2).padStart(8)}\`;
const show = (title, list) => {
  console.log(\`\${title}: \${list.length}\`);
  for (const text of list.map(line)) console.log(text);
};

show("Not paid yet", orders.filter(o => !o.paid));
show("The two largest", orders.toSorted((a, b) => b.total - a.total).slice(0, 2));
show("Abha", orders.filter(o => o.city === "AHB"));

console.log(orders.some(o => o.total > 300) ? "Call Huda: there is an order above 300" : "No large order");
console.log(orders.length > 0 && orders.every(o => o.paid) ? "All paid" : "Some are not paid");`, { node: 1 })
  ],
  words: [
    W('filter', 'أبقى ما يجتاز سؤالاً', 'to keep what passes a question', 'Filter the orders by city.'),
    W('map', 'حوّل كل عنصر إلى شيء آخر', 'to make each element into something else', 'Map each order to its name.'),
    W('predicate', 'دالة جوابها نعم أو لا', 'a function that answers yes or no', '`filter` takes a predicate.'),
    W('transform', 'غيّر شكل الشيء', 'to change the form of something', 'We transform each line into a record.'),
    W('every', 'كل واحد بلا استثناء', 'each one, with no exception', 'Is every item ready?'),
    W('chain', 'خطوات متصلة بنقاط', 'steps that are joined by dots', 'This chain has three steps.')
  ],
  read: [
    R('javascript.info: Array methods', 'https://javascript.info/array-methods', 'كل دوال القوائم في صفحة، وفي آخرها تمارين جيدة.', 'All the methods of lists on a page, with good tasks at its end.'),
    R('MDN: Array.prototype.filter()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter', 'المرجع، ومعه ما يصل إلى دالتك بالترتيب.', 'The reference, with what your function gets, and in which order.')
  ],
  challenge: B('اكتب عشرة أشياء في بيتك أو مكتبك سجلات: الاسم، والمكان، وهل تستعمله، وسنة الشراء. ثم أجب بسلسلة واحدة لكل سؤال: ما الذي لا أستعمله؟ ما أسماء ما في الغرفة؟ هل كل شيء اشتُري بعد 2020؟ ما أقدم ثلاثة؟',
        'Write ten things in your home or office as records: the name, the place, whether you use it, and the year you bought it. Then answer with one chain for each question: what do I not use? What are the names of the things in this room? Was everything bought after 2020? What are the three oldest?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [1, 2, 3, 4];\nconsole.log(a.filter(n => n % 2 === 0).map(n => n * 10).join());\n```', 'What does this code print?\n\n```js\nconst a = [1, 2, 3, 4];\nconsole.log(a.filter(n => n % 2 === 0).map(n => n * 10).join());\n```'), ['20,40'], B('بقي 2 و4 من القائمة، ثم ضُرب كل واحد منهما في عشرة.', '2 and 4 stayed, and then each was multiplied by ten.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [5, 6];\nconst b = a.map(n => { n + 1 });\nconsole.log(b.length, b[0]);\n```', 'What does this code print?\n\n```js\nconst a = [5, 6];\nconst b = a.map(n => { n + 1 });\nconsole.log(b.length, b[0]);\n```'), ['2 undefined'], B('خرج عنصران، لكن الدالة بقوسين بلا `return`.', 'Two elements came out, but the function has braces and no `return`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst none = [];\nconsole.log(none.every(x => x > 5), none.some(x => x > 5));\n```', 'What does this code print?\n\n```js\nconst none = [];\nconsole.log(none.every(x => x > 5), none.some(x => x > 5));\n```'), ['true false'], B('القائمة فارغة: لا أحد فيها يخالف، ولا أحد ينجح أيضاً.', 'Nobody breaks the rule, and nobody passes it either.'), {}),
    Q(B('دخلت `map` قائمة فيها 12 طلباً. كم عنصراً يخرج؟', 'A list of 12 orders went into `map`. How many elements come out?'), [
      B('12 دائماً', '12, always'),
      B('12 أو أقل', '12 or fewer'),
      B('واحد', 'one'),
      B('عدد ما ليس `undefined`', 'as many as are not `undefined`')
    ], B('‏`map` تحوّل ولا تحذف، حتى لو أعادت دالتك `undefined`.', '`map` changes and never removes, even when your function gives back `undefined`.')),
    Q(B('‏`if (orders.filter(o => !o.paid))` تدخل حتى لو دفع الجميع. ما السؤال الصحيح؟', '`if (orders.filter(o => !o.paid))` is entered even when all have paid. What is the right question?'), [
      '`orders.some(o => !o.paid)`',
      '`orders.every(o => !o.paid)`',
      '`orders.find(o => o.paid)`',
      '`orders.map(o => !o.paid)`'
    ], B('القائمة الفارغة «نعم». و`some` تعطي نعم أو لا حقيقية.', 'An empty list is a yes. And `some` gives a real yes or no.')),
    Q(B('‏`prices.map(parseInt)` أعطت `NaN` لسعر صحيح. ما السبب؟', '`prices.map(parseInt)` gave `NaN` for a good price. Why?'), [
      B('وصلها المكان أساساً للعد', 'it got the place as its base'),
      B('السعر فيه مسافة', 'there is a space in the price'),
      B('‏`map` لا تقبل دالة جاهزة', '`map` takes no ready function'),
      B('الأسعار ليست مرتبة', 'the prices are not in order')
    ], B('‏`map` ترسل العنصر والمكان، و`parseInt` تستعمل الاثنين.', '`map` sends the element and its place, and `parseInt` uses both.')),
    Q(B('تريد أن ترسل رسالة لكل عميل، ولا تحتاج إلى قائمة بعدها. ماذا تكتب؟', 'You want to send a message to each customer, and need no list after it. What do you write?'), [
      '`for…of`',
      '`map`',
      '`filter`',
      '`every`'
    ], B('‏`map` لبناء قائمة. والفعل وحده مكانه الحلقة، وتستطيع إيقافها.', '`map` is for making a list. An action alone belongs in a loop, and you can stop that.')),
    Q(B('‏`orders.map(o => { o.paid = true; return o; })`. ماذا حدث للطلبات الأصلية؟', '`orders.map(o => { o.paid = true; return o; })`. What happened to the original orders?'), [
      B('صارت كلها مدفوعة', 'all of them became paid'),
      B('بقيت كما هي', 'they stayed as they were'),
      B('حُذفت من القائمة', 'they left the list'),
      B('تكررت مرتين', 'each is there twice')
    ], B('القائمة جديدة، والسجلات هي نفسها. انسخ بـ`{ ...o, paid: true }`.', 'The list is new, and the records are the same ones. Copy with `{ ...o, paid: true }`.')),
    O(B('تقرأ سلسلة طويلة خرجت منها قائمة فارغة. رتّب البحث:', 'A long chain gave an empty list. Put the search in order.'), [
      B('اطبع القائمة الأولى وعدد عناصرها', 'print the first list, and how many are in it'),
      B('ضع الخطوة الأولى في اسم', 'put the first step into a name'),
      B('اطبع ما خرج منها', 'print what came out of it'),
      B('افعل ذلك بالتالية حتى يصير العدد صفراً', 'do so with the next ones, until there are none'),
      B('اقرأ سؤال تلك الخطوة وشكل ما دخلها', 'read the question of that step, and the form of what went in')
    ], B('الخطوة التي أفرغت القائمة هي مكان الخطأ، أو التي قبلها.', 'The mistake is in the step that emptied the list, or in the one before it.'))
  ]
};
