// JavaScript week 6, day 2 — what goes in and comes out: defaults, one record with names in place of five values, any number of values, several answers at once, refusing bad input with throw, and never touching what was lent to you.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما يدخل وما يخرج', 'What goes in, and what comes out'),
  goal: B('تكتب دالة يسهل نداؤها ويصعب الخطأ فيها: بديل لما لم يُرسل، وسجل بأسماء بدل صف من القيم، وجواب واضح حين لا تستطيع، ولا تفسد ما أخذته.',
        'Write a function that is easy to call and hard to call wrongly: defaults for what was not sent, a record with names in place of a row of values, a clear answer when it can not, and no damage to what it took.'),
  learn: [
    L(B('قيمة إن لم ترسل شيئاً', 'A value for when you send nothing'),
      B('تسعون من كل مئة نداء تريد الضريبة 15. فلماذا تكتبها كل مرة؟\n\n`function addTax(amount, rate = 15) { … }`\n\n‏`addTax(100)` تستعمل 15. و`addTax(100, 5)` تستعمل 5.\n\n**متى تعمل القيمة البديلة؟** إذا كانت الناقصة `undefined` فقط. `addTax(100, null)` ترسل `null`، وهي قيمة، فتُحسب صفراً! والضريبة اختفت. يحدث هذا حين تأتي النسبة من ملف JSON فيه `null`.\n\nوالبديل يمكن أن يكون حساباً: `function label(name, short = name.slice(0, 3))`. يُحسب عند كل نداء، ويرى ما قبله.\n\n**وأين تضعها؟** في آخر القائمة. لو كانت الأولى لاحتجت إلى كتابة `undefined` لتتجاوزها.\n\nولا تخفِ قراراً مهماً في بديل. `sendAll(orders, really = true)`: من ينادي بلا القيمة الثانية يرسل رسائل إلى ألف عميل. اجعل الآمن هو البديل: `really = false`.',
        'Ninety of a hundred calls want a tax of 15. So why write it each time?\n\n`function addTax(amount, rate = 15) { … }`\n\n`addTax(100)` uses 15, and `addTax(100, 5)` uses 5.\n\n**When is the default used?** Only when what is missing is `undefined`. `addTax(100, null)` sends `null`, which is a value, and it counts as zero! The tax is gone. It happens when the rate comes from a JSON file with a `null` in it.\n\nA default can also be worked out: `function label(name, short = name.slice(0, 3))`. This is done at each call, and it sees what comes before it.\n\n**And where do you put it?** At the end of the list. If it were first, you would have to write `undefined` to get past it.\n\nAnd do not hide an important decision in a default. With `sendAll(orders, really = true)`, whoever calls it without the second value sends messages to a thousand customers. Make the safe one the default: `really = false`.'),
      `function addTax(amount, rate = 15) {
  return Math.round(amount * (100 + rate)) / 100;
}
console.log(addTax(100), addTax(100, 5), addTax(100, 0));
console.log(addTax(100, undefined), addTax(100, null));

function label(name, short = name.slice(0, 3).toUpperCase()) {
  return \`\${short}: \${name}\`;
}
console.log(label("Riyadh"), "|", label("Riyadh", "RYD"));

function send(names, really = false) {
  return really ? \`sent to \${names.length}\` : \`would be sent to \${names.length}\`;
}
console.log(send(["Reem", "Fahad"]));
console.log(send(["Reem", "Fahad"], true));`,
      B('قبل هذه الكتابة كان الناس يكتبون `rate = rate || 15`. ستراها في كود قديم. وفيها فخ: من أرسل صفراً، أي «بلا ضريبة»، يأخذ 15.', 'Before this way of writing people wrote `rate = rate || 15`. You will see it in older code. There is a trap in it: whoever sends a zero, which means “no tax”, gets 15.'), { run: 'js' }),
    L(B('سجل واحد بدل خمس قيم', 'One record in place of five values'),
      B('اقرأ هذا النداء: `createOrder("Reem", 2, true, false, null, 10)`. ما `true`؟ ما `10`؟ من كتبه نسي بعد أسبوع.\n\nأرسل سجلاً بأسماء، وفكّه في مكان الاستقبال:\n\n```js\nfunction createOrder({ name, bags = 1, gift = false, discount = 0 }) { … }\n\ncreateOrder({ name: "Reem", bags: 2, discount: 10 });\n```\n\nهو التفكيك من الأسبوع الماضي، لكن داخل القوسين. والآن:\n\n- الترتيب لا يهم.\n- ما لا تريده لا تكتبه.\n- النداء يشرح نفسه.\n- خيار جديد بعد شهر لا يكسر أي نداء قديم.\n\n**وإذا كانت كل الخانات اختيارية؟** نداء بلا أي شيء `report()` يتوقف: لا يمكن تفكيك `undefined`. أضف سجلاً فارغاً بديلاً: `function report({ rows = 10 } = {})`.\n\n**القاعدة العملية:** ما لا تعمل الدالة بدونه يدخل بالمكان، والخيارات في سجل أخير: `getFee(city, { total, express = false })`. هكذا أغلب أدوات اللغة: `toLocaleString("en-SA", { style: "currency" })`.',
        'Read this call: `createOrder("Reem", 2, true, false, null, 10)`. What is the `true`? What is the `10`? Whoever wrote it forgot after a week.\n\nSend a record with names, and take it apart where it arrives:\n\n```js\nfunction createOrder({ name, bags = 1, gift = false, discount = 0 }) { … }\n\ncreateOrder({ name: "Reem", bags: 2, discount: 10 });\n```\n\nIt is the taking apart of last week, only that it is inside the brackets. And now:\n\n- The order does not matter.\n- What you do not want, you do not write.\n- The call explains itself.\n- A new option in a month breaks none of the old calls.\n\n**And when all the fields are optional?** A call with nothing, `report()`, stops: `undefined` can not be taken apart. Add an empty record as the default: `function report({ rows = 10 } = {})`.\n\n**The rule in practice:** what the function can not work without goes in by place, and the options in a record at the end: `getFee(city, { total, express = false })`. Most tools of the language are like this: `toLocaleString("en-SA", { style: "currency" })`.'),
      `function createOrder({ name, bags = 1, gift = false, discount = 0 }) {
  const sum = bags * 92 * (1 - discount / 100);
  return { name, bags, sum, note: gift ? "with a card" : "" };
}
console.log(createOrder({ name: "Reem", discount: 10, bags: 2 }));
console.log(createOrder({ name: "Fahad", gift: true }));
console.log(createOrder({ name: "Maha", discont: 50 }).sum);

function report({ rows = 10, currency = "SAR" } = {}) {
  return \`\${rows} rows in \${currency}\`;
}
console.log(report());
console.log(report({ rows: 3 }));`,
      B('السطر الثالث فيه `discont` بخطأ إملائي، فحُسب السعر كاملاً على مها بلا أي رسالة. في الدوال المهمة افحص الأسماء المجهولة، كما فعلت مع الإعدادات في الأسبوع الماضي.', 'In the third line `discont` has a spelling mistake, so Maha paid the full price, and there was no message. In functions that matter check for unknown names, as you did with the settings last week.'), { run: 'js' }),
    L(B('أي عدد من القيم', 'Any number of values'),
      B('`Math.max(3, 9, 4)` تأخذ ثلاثاً، أو ثلاثمئة. كيف تكتب دالة مثلها؟\n\n`function sum(...numbers)`\n\nالنقاط الثلاث هنا **تجمع** كل ما وصل في قائمة حقيقية اسمها `numbers`. ثم حلقة عادية.\n\nوقد رأيت النقاط الثلاث تفعل العكس: `Math.max(...prices)` **تفرد** القائمة. كيف تفرق؟ في **تعريف** الدالة تجمع، وفي **النداء** تفرد.\n\nويمكن أن يسبقها شيء ثابت: `function log(level, ...parts)`. وهي دائماً الأخيرة.\n\n**متى تستعملها؟** حين تكتب القيم بيدك في النداء: `sum(25, 185, 12)`. أما إذا كانت عندك قائمة جاهزة فخذ القائمة كما هي: `function sumOf(list)`. فرد قائمة من نصف مليون عنصر في نداء يوقف البرنامج: لكل نداء حد لما يحمله.\n\nولا شيء وصل؟ القائمة فارغة، والمجموع 0. جيد. أما `Math.max()` بلا شيء فهي `-Infinity`. فكّر دائماً: ماذا تعيد دالتي لو لم يصلها شيء؟',
        '`Math.max(3, 9, 4)` takes three, or three hundred. How do you write a function like it?\n\n`function sum(...numbers)`\n\nThe three dots here **collect** all that came into a real list with the name `numbers`. Then comes an ordinary loop.\n\nYou have seen the three dots do the opposite: `Math.max(...prices)` **spreads** a list. How do you tell them apart? In **the definition** of a function they collect, and in **a call** they spread.\n\nSomething fixed can come before them: `function log(level, ...parts)`. And they are always last.\n\n**When do you use it?** When you write the values by hand in the call: `sum(25, 185, 12)`. But when you have a list that is ready, take the list as it is: `function sumOf(list)`. Spreading a list of half a million elements into a call stops the program: each call has a limit to what it can carry.\n\nAnd when nothing came? The list is empty, and the sum is 0. Good. But `Math.max()` with nothing is `-Infinity`. Always think: what does my function give back when it gets nothing?'),
      `function sum(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
console.log(sum(25, 185, 12), sum(), sum(...[1, 2, 3]));

function log(level, ...parts) {
  return \`[\${level}] \${parts.join(" ")} (\${parts.length})\`;
}
console.log(log("info", "order", 7, "saved"));
console.log(Math.max(), Math.max(...[]));

const many = Array(500_000).fill(1);
try {
  console.log(sum(...many));
} catch (error) {
  console.log(error.message);
}`,
      B('‏`Math.max(...prices)` تعمل سنة مع مئة سعر، ثم تأتي قائمة المورد الكبير فيتوقف البرنامج برسالة عن `call stack` لا تذكر الأسعار أبداً. للقوائم التي قد تكبر اكتب حلقة.', '`Math.max(...prices)` works for a year with a hundred prices. Then the list of a large supplier comes, and the program stops with a message about a `call stack` that never mentions prices. For lists that may grow write a loop.'), { run: 'js' }),
    L(B('أكثر من جواب، وجواب واحد للفشل', 'More than one answer, and one for a failure'),
      B('`return` تخرج قيمة واحدة. فإذا كان عندك ثلاث فضعها في سجل، وفكّها عند الاستقبال:\n\n`const { net, tax, gross } = priceOf(items);`\n\nالأسماء تحميك: من يأخذ `gross` لا يخلطها بـ`net`.\n\n**وماذا تعيد إذا فشلت؟** ثلاثة أشكال، ولكل واحد مكانه:\n\n1. **`null`**: الجواب «لا يوجد»، وهو عادي. `findOrder(99)`.\n2. **سجل فيه السبب**: `{ ok: false, problem: "the phone is too short" }`. للبيانات التي يكتبها الناس، لأنك ستعرض السبب.\n3. **`throw`**: النداء نفسه خطأ من المبرمج. `throw new Error("rate has to be a number")` توقف كل شيء حتى يمسكها أحد بـ`try`.\n\nاختر واحداً لكل دالة والتزم به. دالة تعيد رقماً أحياناً و`"error"` أحياناً و`false` أحياناً تجعل كل من يناديها يكتب ثلاثة شروط، وينسى واحداً.\n\n**وإذا لم تستطع أن تكتب السبب في جملة** فأنت لا تعرف بعد ما الذي ترفضه.',
        'A `return` gives out one value. So when you have three, put them into a record, and take it apart where it arrives:\n\n`const { net, tax, gross } = priceOf(items);`\n\nThe names protect you: whoever takes `gross` does not mix it up with `net`.\n\n**And what do you give back when it fails?** There are three forms, and each has its place:\n\n1. **`null`**: the answer is “there is none”, and that is normal. `findOrder(99)`.\n2. **A record with the reason**: `{ ok: false, problem: "the phone is too short" }`. For data that people type, as you will show them the reason.\n3. **`throw`**: the call itself is a mistake of the programmer. `throw new Error("rate has to be a number")` stops everything, until somebody catches it with a `try`.\n\nChoose one for each function, and stay with it. A function that sometimes gives a number, sometimes `"error"` and sometimes `false` makes all its callers write three conditions, and forget one.\n\n**And when you can not write the reason in one sentence,** you do not know yet what it is that you refuse.'),
      `function priceOf(items, rate = 15) {
  if (typeof rate !== "number" || rate < 0) throw new Error(\`rate has to be a number from 0, and it is \${JSON.stringify(rate)}\`);
  let net = 0;
  for (const { bags, halalas } of items) net += bags * halalas;
  const tax = Math.round(net * rate / 100);
  return { net, tax, gross: net + tax };
}
const { net, gross } = priceOf([{ bags: 2, halalas: 9200 }]);
console.log(net / 100, gross / 100);

function readPhone(text) {
  const digits = text.replace(/[^0-9]/g, "");
  if (!digits.startsWith("05")) return { ok: false, problem: "it has to begin with 05" };
  if (digits.length !== 10) return { ok: false, problem: \`it needs 10 digits, and has \${digits.length}\` };
  return { ok: true, phone: digits };
}
for (const typed of ["050 123-4567", "05012", "+1 555"]) {
  const result = readPhone(typed);
  console.log(result.ok ? result.phone : \`"\${typed}": \${result.problem}\`);
}
try {
  priceOf([], "15");
} catch (error) {
  console.log(error.message);
}`,
      B('‏`throw` لرقم جوال كتبه عميل خطأً يوقف الموقع من أجل إصبع زلّت. ما يخطئ فيه الناس كل يوم ليس استثناءً، بل جواب عادي له سبب.', 'A `throw` for a phone that a customer mistyped stops the site because of one slip of a finger. What people get wrong each day is no exception. It is a normal answer, with a reason.'), { run: 'js' }),
    L(B('لا تلمس ما أُعير لك', 'Do not touch what was lent to you'),
      B('`cheapest(orders)` تعيد أرخص طلب. كتبها سامي هكذا: رتّب القائمة بـ`sort` وخذ الأول. الجواب صحيح. لكن تقرير هدى بعدها خرج بترتيب آخر!\n\nما ترسله إلى الدالة من سجلات وقوائم **ليس نسخة**. هو الشيء نفسه باسم ثانٍ، كما عرفت في الأسبوع الرابع. فما تغيّره الدالة فيه يتغير عند من ناداها.\n\n**القاعدة:** الدالة التي تجيب عن سؤال لا تغيّر ما أخذته. فلا `sort` ولا `push` ولا `order.x =` على القيم الداخلة. استعمل `toSorted` و`[...list]` و`{ ...order, x }`.\n\nوالأرقام والنصوص لا خوف عليها: `amount = amount + 1` داخل الدالة لا تصل إلى الخارج.\n\n**وإذا كان عملها هو التغيير؟** مقبول، بشرط أن يقوله الاسم: `addItem(cart, item)`. وهي لا تعيد شيئاً، فلا يظن أحد أنها تعطي نسخة.\n\nكيف تختبر نفسك؟ `structuredClone` قبل النداء، ثم قارن بعده. وهناك حارس: `Object.freeze(order)` تمنع التغيير في الطبقة الأولى. في ملف `.mjs` تعطي محاولة التغيير خطأً، وفي صفحة قديمة الشكل تُهمل بصمت.',
        '`cheapest(orders)` gives back the cheapest order. Sami wrote it like this: sort the list with `sort`, and take the first. The answer is right. But the report of Huda after it came out in another order!\n\nThe records and lists that you send to a function are **no copies**. They are the same thing under a second name, as you know from week 4. So what the function changes in them is changed for whoever called it.\n\n**The rule:** a function that answers a question does not change what it took. So there is no `sort`, no `push` and no `order.x =` on what came in. Use `toSorted`, `[...list]` and `{ ...order, x }`.\n\nFor numbers and texts there is nothing to fear: `amount = amount + 1` in the function does not reach the outside.\n\n**And when its job is to change?** That is fine, as long as the name says so: `addItem(cart, item)`. And it gives nothing back, so nobody thinks that it makes a copy.\n\nHow do you test yourself? With `structuredClone` before the call, and a comparison after it. There is also a guard: `Object.freeze(order)` forbids changes in the first layer. In a `.mjs` file an attempt gives an error, and in a page of the old form it is ignored in silence.'),
      `const orders = [{ id: 1, total: 185 }, { id: 2, total: 92 }, { id: 3, total: 240 }];

function cheapestBad(list) {
  return list.sort((a, b) => a.total - b.total)[0];
}
function cheapest(list) {
  return list.toSorted((a, b) => a.total - b.total)[0];
}
function ids(list) {
  let text = "";
  for (const { id } of list) text += id;
  return text;
}
console.log(cheapest(orders).id, "then the list is", ids(orders));
console.log(cheapestBad(orders).id, "then the list is", ids(orders));

const order = Object.freeze({ id: 7, total: 185 });
const cheaper = { ...order, total: 166.5 };
console.log(order.total, cheaper.total);
try {
  order.total = 0;
} catch (error) {
  console.log(error.message);
}`,
      B('هذا الخطأ لا يظهر في الدالة التي فيه، بل في تقرير بعيد. ومن يبحث يقرأ كود التقرير ساعة وهو سليم. لذلك يستحق القاعدة.', 'This mistake does not show in the function that has it, but in a report far away. Whoever searches reads the code of the report for an hour, and it is correct. This is why it deserves a rule.'), { node: 1 })
  ],
  practice: [
    P('في المثال الأول نادِ `label("Jeddah", undefined)` ثم `label("Jeddah", "")`.', 'In the first example call `label("Jeddah", undefined)`, and then `label("Jeddah", "")`.', '‏`JED` ثم لا شيء قبل النقطتين. النص الفارغ قيمة.', '`JED`, and then nothing before the colon. An empty text is a value.'),
    P('في المثال الثاني احذف `= {}` من `report` ونادِ `report()`.', 'In the second example remove the `= {}` from `report`, and call `report()`.', 'خطأ: لا يمكن تفكيك `undefined`.', 'An error: `undefined` can not be taken apart.'),
    P('في المثال الثالث اكتب `average(...numbers)` تعيد `null` لنداء فارغ.', 'In the third example write `average(...numbers)`, which gives back `null` for an empty call.', 'لولا السؤال لكانت `NaN`: صفر على صفر.', 'Without that question it would be `NaN`: zero by zero.'),
    P('في المثال الرابع أضف إلى `readPhone` سبباً للنص الفارغ.', 'In the fourth example add a reason for an empty text to `readPhone`.', 'يجب أن يأتي أولاً، وإلا قلت «يبدأ بـ05» لمن لم يكتب شيئاً.', 'It has to come first, or you say “begin with 05” to somebody who typed nothing.'),
    P('في المثال الخامس اطبع `orders` قبل النداءين وبعدهما.', 'In the fifth example print `orders` before and after the two calls.', 'بعد الثانية فقط تغيّر الترتيب.', 'Only after the second one the order is another.'),
    P('خذ دالة من مشروعك الماضي واسأل: ماذا تعيد لقائمة فارغة؟', 'Take a function from your last project and ask: what does it give back for an empty list?', 'اكتب الجواب في سطر فوقها، ثم جرّبه.', 'Write the answer in a line above it, and then try it.')
  ],
  drills: [
    D(B('اجعل النسبة 15 إذا لم تُرسل، مع بقاء الصفر صفراً.', 'Make the rate 15 when it is not sent, while a zero stays a zero.'),
      `function tax(amount, rate) {
  rate = rate || 15;
  return amount * rate / 100;
}`,
      { test: `expect(tax(200), 30, 'tax(200)')
expect(tax(200, 0), 0, 'tax(200, 0)')
expect(tax(200, 5), 10, 'tax(200, 5)')` },
      [B('‏`||` ترى الصفر «لا».', 'For `||` a zero is a no.'), B('‏`function tax(amount, rate = 15)`', '`function tax(amount, rate = 15)`')],
      `function tax(amount, rate = 15) {
  return amount * rate / 100;
}`),
    D(B('حوّل الدالة لتأخذ سجلاً: `name` مطلوب، و`bags` 1، و`price` 92. الناتج نص مثل `Reem: 184`.', 'Change the function to take a record: `name` is needed, `bags` is 1 and `price` 92 by default. The result is a text such as `Reem: 184`.'),
      `function line(name, bags, price) {
  return \`\${name}: \${bags * price}\`;
}`,
      { test: `expect(line({ name: 'Reem', bags: 2 }), 'Reem: 184', 'Reem')
expect(line({ price: 110, name: 'Fahad' }), 'Fahad: 110', 'Fahad')` },
      [B('القوسان `{ }` داخل `( )`.', 'The braces `{ }` go inside the `( )`.'), B('‏`function line({ name, bags = 1, price = 92 })`', '`function line({ name, bags = 1, price = 92 })`')],
      `function line({ name, bags = 1, price = 92 }) {
  return \`\${name}: \${bags * price}\`;
}`),
    D(B('اكتب `largest(...numbers)` تعيد الأكبر، و`null` إن لم يصل شيء. بلا `Math.max`.', 'Write `largest(...numbers)`, which gives back the largest, and `null` when nothing came. Without `Math.max`.'),
      `function largest(...numbers) {
  let best = 0;
  for (const n of numbers) if (n > best) best = n;
  return best;
}`,
      { test: `expect(largest(3, 9, 4), 9, 'largest(3, 9, 4)')
expect(largest(-5, -2), -2, 'largest(-5, -2)')
expect(largest(), null, 'largest()')` },
      [B('الصفر ليس بداية صحيحة للأرقام السالبة.', 'Zero is no good start for negative numbers.'), B('ابدأ بـ`null`، والشرط `best === null || n > best`.', 'Begin with `null`, and the condition `best === null || n > best`.')],
      `function largest(...numbers) {
  let best = null;
  for (const n of numbers) if (best === null || n > best) best = n;
  return best;
}`),
    D(B('اكتب `split(total, people)` تعيد `{ each, left }`: كم يدفع كل شخص بالهللات، وكم هللة تبقى.', 'Write `split(total, people)`, which gives back `{ each, left }`: what each person pays in halalas, and how many halalas are left over.'),
      `function split(total, people) {
  return Math.floor(total / people), total % people;
}`,
      { test: `expect(split(10000, 3).each, 3333, 'each')
expect(split(10000, 3).left, 1, 'left')` },
      [B('الفاصلة لا تعيد قيمتين. السجل يعيدهما.', 'A comma does not give back two values. A record does.'), B('‏`return { each: …, left: … };` في سطر واحد.', '`return { each: …, left: … };` in one line.')],
      `function split(total, people) {
  return { each: Math.floor(total / people), left: total % people };
}`),
    D(B('الدالة تعيد الجواب الصحيح وتفسد القائمة. أصلحها.', 'The function gives the right answer, and spoils the list. Repair it.'),
      `function last(list) {
  return list.pop();
}`,
      { test: `const list = [1, 2, 3];
expect(last(list), 3, 'last(list)')
expect(list.length, 3, 'length of the list after the call')` },
      [B('‏`pop` تحذف من قائمة غيرك.', '`pop` removes from a list that is not yours.'), B('‏`list.at(-1)` تقرأ فقط.', '`list.at(-1)` only reads.')],
      `function last(list) {
  return list.at(-1);
}`)
  ],
  code: [
    C(B('دالة بخيارات: جدول نصي لأي سجلات', 'A function with options: a text table for any records'), `// table.mjs    node table.mjs
/**
 * A text table from a list of records. The list is not changed.
 * @param {object[]} rows
 * @param {{ columns?: string[], right?: string[], gap?: number }} options
 */
function toTable(rows, { columns = Object.keys(rows[0] ?? {}), right = [], gap = 2 } = {}) {
  if (rows.length === 0) return "(nothing)";
  const widths = {};
  for (const column of columns) {
    widths[column] = column.length;
    for (const row of rows) widths[column] = Math.max(widths[column], String(row[column] ?? "").length);
  }
  const lines = [];
  const head = {};
  for (const column of columns) head[column] = column;
  for (const row of [head, ...rows]) {
    const cells = [];
    for (const column of columns) {
      const text = String(row[column] ?? "");
      cells.push(right.includes(column) ? text.padStart(widths[column]) : text.padEnd(widths[column]));
    }
    lines.push(cells.join(" ".repeat(gap)).trimEnd());
  }
  return lines.join("\\n");
}

const orders = [{ id: 7, name: "Reem", total: 185 }, { id: 12, name: "Fahad", total: 92.5, note: "gift" }];
console.log(toTable(orders, { right: ["id", "total"] }));
console.log();
console.log(toTable(orders, { columns: ["name", "note"], gap: 4 }));
console.log(toTable([]));`, { node: 1 })
  ],
  words: [
    W('supply', 'أعطى الدالة ما تحتاج إليه', 'to give a function what it needs', 'Supply the name, and leave the rest out.'),
    W('options object', 'سجل فيه الخيارات بأسمائها', 'a record that holds the options by name', 'Pass the discount in the options object.'),
    W('rest parameter', 'اسم يجمع كل القيم الباقية في قائمة', 'a name that collects all the other values in a list', '`...numbers` is a rest parameter.'),
    W('exception', 'خطأ يوقف العمل حتى يمسكه أحد', 'an error that stops the work until it is caught', 'A mistyped phone is no exception.'),
    W('mutate', 'غيّر الشيء نفسه لا نسخة منه', 'to change the thing itself, and not a copy', 'A question should never mutate the list.'),
    W('caller', 'الكود الذي نادى الدالة', 'the code that called the function', 'The caller decides what to print.')
  ],
  read: [
    R('MDN: Default parameters', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters', 'متى يعمل البديل، ومتى لا.', 'When a default is used, and when not.'),
    R('javascript.info: Rest parameters and spread', 'https://javascript.info/rest-parameters-spread', 'الجمع والفرد جنباً إلى جنب.', 'Collecting and spreading, side by side.')
  ],
  challenge: B('فكّر في طلب تطلبه من الناس كل أسبوع، كقهوة أو تنظيف أو توصيلة. اكتبه نداء دالة بسجل: ما الذي لا بد منه؟ وما الذي له بديل تعرفه أنت ولا يعرفه غيرك؟ وماذا تعيد الدالة إذا لم يكن الطلب ممكناً؟',
        'Think of something that you ask people for each week, such as a coffee, some cleaning or a ride. Write it as a call of a function with a record. What is always needed? What has a default that you know and others do not? And what does the function give back when it can not be done?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(a, b = 10) {\n  return a + b;\n}\nconsole.log(f(1), f(1, 0), f(1, null));\n```', 'What does this code print?\n\n```js\nfunction f(a, b = 10) {\n  return a + b;\n}\nconsole.log(f(1), f(1, 0), f(1, null));\n```'), ['11 1 1'], B('الصفر و`null` قيمتان أُرسلتا، فلم يعمل البديل إلا في الأول.', 'Zero and `null` are values that were sent, so the default only acted in the first.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(first, ...others) {\n  return others.length;\n}\nconsole.log(f(1, 2, 3), f(1), f(...[5, 6]));\n```', 'What does this code print?\n\n```js\nfunction f(first, ...others) {\n  return others.length;\n}\nconsole.log(f(1, 2, 3), f(1), f(...[5, 6]));\n```'), ['2 0 1'], B('الأولى تذهب إلى `first`، والباقي يُجمع في القائمة.', 'The first goes to `first`, and the rest are collected in the list.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction add(list, x) {\n  list.push(x);\n  x = 0;\n}\nconst a = [1];\nlet n = 2;\nadd(a, n);\nconsole.log(a.join("-"), n);\n```', 'What does this code print?\n\n```js\nfunction add(list, x) {\n  list.push(x);\n  x = 0;\n}\nconst a = [1];\nlet n = 2;\nadd(a, n);\nconsole.log(a.join("-"), n);\n```'), ['1-2 2'], B('القائمة تغيّرت لأنها نفسها، والرقم في الخارج لم يتأثر.', 'The list changed, as it is the same one, and the number outside was not touched.'), {}),
    Q(B('أي نداء يفهمه من يقرؤه بعد سنة؟', 'Which call is understood by somebody who reads it in a year?'), [
      '`book({ seats: 2, window: true })`',
      '`book(2, true, false, null)`',
      '`book("2", "true", "false")`',
      '`book([2, true, false])`'
    ], B('الأسماء مكتوبة في النداء، فلا يحتاج أحد إلى فتح الدالة.', 'The names stand in the call, so nobody has to open the function.')),
    Q(B('‏`function report({ rows = 10 } = {})`. لماذا `= {}`؟', '`function report({ rows = 10 } = {})`. What is the `= {}` for?'), [
      B('ليعمل النداء `report()`', 'so that `report()` works'),
      B('لتصير `rows` سجلاً', 'so that `rows` is a record'),
      B('ليُمنع أي خيار آخر', 'to forbid any other option'),
      B('لتعيد الدالة سجلاً', 'so that it gives back a record')
    ], B('بلا أي شيء يصل `undefined`، وهي لا تُفكّ. السجل الفارغ يُفكّ.', 'With nothing sent it gets `undefined`, which can not be taken apart. An empty record can.')),
    Q(B('عميل كتب جواله ناقصاً. ماذا تعيد الدالة التي تفحصه؟', 'A customer typed a phone that is too short. What does the function that checks it give back?'), [
      B('سجلاً فيه السبب', 'a record with the reason'),
      B('خطأ بـ`throw`', 'an error, with `throw`'),
      B('النص كما كتبه', 'the text as it was typed'),
      B('الرقم صفر', 'the number zero')
    ], B('خطأ عادي يتكرر كل يوم، وستعرض سببه للعميل.', 'It is a normal mistake of each day, and you will show the reason to the customer.')),
    Q(B('بعد نداء `cheapest(orders)` تغيّر ترتيب الطلبات في الصفحة. أين الخطأ غالباً؟', 'After the call `cheapest(orders)` the orders on the page are in another order. Where is the mistake most likely?'), [
      B('في `sort` داخلها', 'a `sort` in the function'),
      B('في كود الصفحة نفسها', 'in the code of the page'),
      B('في أرقام الطلبات', 'in the numbers of the orders'),
      B('في `return` الناقصة', 'in a `return` that is missing')
    ], B('‏`sort` ترتب القائمة التي أُعيرت لها نفسها. استعمل `toSorted`.', '`sort` puts the very list that it was lent in order. Use `toSorted`.')),
    Q(B('أي بديل هو الآمن لدالة ترسل رسائل؟', 'Which default is the safe one for a function that sends messages?'), [
      '`really = false`',
      '`really = true`',
      '`really = 1`',
      '`really = "yes"`'
    ], B('من نسي القيمة لا يرسل شيئاً. والإرسال يحتاج إلى قول صريح.', 'Whoever forgets the value sends nothing. Sending needs to be said openly.')),
    O(B('كتابة دالة جديدة. رتّب:', 'Writing a new function. Put it in order.'), [
      B('قل ما تفعله في جملة', 'say what it does in one sentence'),
      B('اكتب ما يدخل وما يخرج', 'write what goes in and what comes out'),
      B('قرر ماذا تعيد إذا لم تستطع', 'decide what it gives back when it can not'),
      B('اكتب العمل داخلها', 'write the work inside it'),
      B('نادها بقيم عادية وغريبة', 'call it with normal and with strange values')
    ], B('القرارات الثلاثة تسبق الكود، والتجربة تأتي بعده.', 'The decisions come before the code, and trying it after.'))
  ]
};
