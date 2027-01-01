// JavaScript week 6, day 4 — a function is a value: in a name, in a list and in a record, the short form with an arrow, lending a function to another one, lending it without calling it, and a list of rules that is data.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الدالة قيمة تُعار', 'A function can be lent'),
  goal: B('تفهم كل سطر فيه `=>`، وتكتب دوالاً تأخذ دوالاً، وتعطي الزر والمؤقت العمل دون أن تناديه، وتجعل القواعد بيانات يقرؤها غيرك.',
        'Understand each line with a `=>`, write functions that take functions, give a button or a timer its work without calling it, and turn rules into data that others can read.'),
  learn: [
    L(B('الدالة قيمة كغيرها', 'A function is a value like any other'),
      B('رقم تضعه في اسم، وفي قائمة، وفي سجل. والدالة كذلك!\n\n```js\nconst greet = function (name) { return "Hello " + name; };\n```\n\nهذه دالة بلا اسم وُضعت في `greet`. والنداء كما هو: `greet("Reem")`.\n\nفماذا لو كانت في سجل؟\n\n```js\nconst discounts = {\n  none: function (sum) { return 0; },\n  staff: function (sum) { return sum * 0.3; },\n};\ndiscounts[kind](sum)\n```\n\nجدول الرسوم كان فيه أرقام، وهذا جدول فيه **أعمال**. المفتاح يختار الدالة، والقوسان يشغّلانها. نوع خصم جديد سطر جديد، ولا `if` في مكان آخر.\n\nوعندما تكون الدالة خانة في سجل نسمّيها «طريقة»: `name.trim()` و`list.push()`. كنت تناديها منذ اليوم الأول.\n\n**فرق صغير مهم:** الدالة التي في `const` لا تعمل قبل سطرها، كأي `const`. أما `function greet() {}` فتعمل ولو ناديتها من فوق.',
        'You put a number into a name, into a list, into a record. And a function too!\n\n```js\nconst greet = function (name) { return "Hello " + name; };\n```\n\nThis is a function without a name that was put into `greet`. The call is as before: `greet("Reem")`.\n\nAnd what if it is in a record?\n\n```js\nconst discounts = {\n  none: function (sum) { return 0; },\n  staff: function (sum) { return sum * 0.3; },\n};\ndiscounts[kind](sum)\n```\n\nThe table of fees held numbers, and this is a table that holds **work**. The key chooses the function, and the brackets run it. A new kind of discount is a new line, with no `if` in any other place.\n\nWhen a function is a field of a record we call it “a method”: `name.trim()`, `list.push()`. You have called them since day 1.\n\n**A small difference that matters:** a function in a `const` does not work above its line, like any `const`. But `function greet() {}` works even when you call it from above.'),
      `const discounts = {
  none: function (sum) { return 0; },
  staff: function (sum) { return sum * 0.3; },
  bulk: function (sum) { return sum >= 500 ? sum * 0.15 : 0; },
};
for (const kind of ["staff", "bulk", "friend"]) {
  const work = discounts[kind] ?? discounts.none;
  console.log(kind.padEnd(7), work(600), typeof work);
}

const steps = [Math.round, Math.sqrt, String];
let value = 15.7;
for (const step of steps) {
  value = step(value);
  console.log(step.name, "->", value, typeof value);
}`,
      B('‏`discounts[kind](sum)` مع نوع غير موجود: `discounts[kind] is not a function`. والمفتاح يأتي من ملف كتبه إنسان. اسأل بـ`??` أو `Object.hasOwn` قبل القوسين.', '`discounts[kind](sum)` with a kind that is not there: `discounts[kind] is not a function`. And the key comes from a file that a person wrote. Ask with `??` or `Object.hasOwn` before the brackets.'), { run: 'js' }),
    L(B('السهم: الشكل القصير', 'The arrow: the short form'),
      B('الآن تفهم السطر الذي نسخته في الأسبوع الرابع: `(a, b) => a - b`. هو هذه الدالة:\n\n```js\nfunction (a, b) { return a - b; }\n```\n\nاحذف `function`، وضع `=>` قبل العمل، وإذا كان العمل **قيمة واحدة** فاحذف القوسين و`return`:\n\n| المدخل | الشكل |\n|---|---|\n| اثنان | `(a, b) => a - b` |\n| واحد | `n => n * 2` |\n| لا شيء | `() => Date.now()` |\n| عدة أسطر | `n => { const x = n * 2; return x + 1; }` |\n\n**انتبه للسطر الأخير:** مع القوسين تعود الحاجة إلى `return`. وهذا أكثر خطأ فيها: `n => { n * 2 }` تعيد `undefined`.\n\n**وإذا أردت أن تعيد سجلاً؟** القوس `{` يبدو بداية عمل! ضع السجل بين `( )`: `n => ({ id: n })`.\n\n**متى أيّهما؟** للأعمال الصغيرة التي تُعار: السهم. وللدوال الكبيرة ذات الاسم: `function`، لأنها تظهر في رسالة الخطأ، وتُقرأ من بعيد.',
        'Now you understand the line that you copied in week 4: `(a, b) => a - b`. It is this function:\n\n```js\nfunction (a, b) { return a - b; }\n```\n\nTake away the word `function`, put `=>` before the work, and when the work is **one value** take away the braces and the `return` too:\n\n| What goes in | The form |\n|---|---|\n| two | `(a, b) => a - b` |\n| one | `n => n * 2` |\n| nothing | `() => Date.now()` |\n| several lines | `n => { const x = n * 2; return x + 1; }` |\n\n**Look at the last line:** with the braces the `return` is needed again. It is the most common mistake here: `n => { n * 2 }` gives back `undefined`.\n\n**And when you want to give back a record?** The `{` looks like the beginning of the work! Put the record into `( )`: `n => ({ id: n })`.\n\n**When do you use which?** For small work that is lent: the arrow. For large functions with a name: `function`, as it shows in the message of an error, and can be seen from far.'),
      `const double = n => n * 2;
const broken = n => { n * 2 };
const now = () => "called with nothing";
const toCard = (name, city = "RYD") => ({ name, city });
const wrongCard = name => { name: name };

console.log(double(4), broken(4), now());
console.log(toCard("Reem"), wrongCard("Reem"));

const orders = [{ id: 7, total: 185 }, { id: 8, total: 92 }];
const byTotal = (a, b) => a.total - b.total;
console.log(orders.toSorted(byTotal)[0].id, orders.find(order => order.id === 7).total);`,
      B('‏`name => { name: name }` لا تعطي خطأ! اللغة تقرؤها عملاً فيه عنوان سطر، فتعيد `undefined`. تبحث ساعة عن سجل كتبته بيدك ولم يولد.', '`name => { name: name }` gives no error! The language reads it as work with a label in it, and gives back `undefined`. You search for an hour for a record that you wrote by hand, and that was never born.'), { run: 'js' }),
    L(B('أعِر دالة لدالة', 'Lend a function to a function'),
      B('‏`find` تعرف كيف تمر على قائمة. ولا تعرف ماذا تريد **أنت**. فتعيرها سؤالاً: `order => order.id === 7`. هي تسأله عن كل عنصر، وتتوقف عند أول «نعم».\n\nاكتب واحدة مثلها بنفسك، فيذهب السحر:\n\n```js\nfunction keep(list, test) {\n  const kept = [];\n  for (const item of list) {\n    if (test(item)) kept.push(item);\n  }\n  return kept;\n}\n```\n\n‏`test` اسم كأي اسم، لكن القيمة التي تصل إليه دالة، فنضع بعده قوسين.\n\nوالآن دالة واحدة لأسئلة لا تنتهي: الطلبات الكبيرة، وطلبات جدة، وغير المدفوعة. المرور مكتوب مرة، والسؤال يأتي من الخارج.\n\nالدالة المُعارة اسمها **callback**: «ناديني حين تحتاج». ستراها في كل مكان: في الترتيب، وعند ضغط زر، وعند وصول رد.\n\nوغداً بعد غد، في الأسبوع السابع، تجد أن اللغة عندها `keep` جاهزة واسمها `filter`. لكنك تعرف الآن ما في داخلها.',
        '`find` knows how to go over a list. It does not know what **you** want. So you lend it a question: `order => order.id === 7`. It asks it about each element, and stops at the first yes.\n\nWrite one like it yourself, and the magic is gone:\n\n```js\nfunction keep(list, test) {\n  const kept = [];\n  for (const item of list) {\n    if (test(item)) kept.push(item);\n  }\n  return kept;\n}\n```\n\n`test` is a name like any other, but the value that arrives in it is a function, so we put brackets after it.\n\nNow there is one function for questions without end: large orders, orders from Jeddah, those that are not paid. Going over the list is written once, and the question comes from outside.\n\nA function that is lent is called **a callback**: “call me when you need me”. You will see it all over: in sorting, when a button is pressed, when an answer arrives.\n\nSoon, in week 7, you find out that the language has a `keep` that is ready, by the name of `filter`. But now you know what is inside it.'),
      `function keep(list, test) {
  const kept = [];
  for (const item of list) {
    if (test(item)) kept.push(item);
  }
  return kept;
}
function sumOf(list, amountOf) {
  let sum = 0;
  for (const item of list) sum += amountOf(item);
  return sum;
}
const orders = [
  { id: 7, city: "RYD", bags: 2, price: 92, paid: true },
  { id: 8, city: "JED", bags: 1, price: 110, paid: false },
  { id: 9, city: "RYD", bags: 5, price: 92, paid: false },
];
const isOpen = order => !order.paid;
console.log(keep(orders, isOpen).length, "are not paid");
console.log(keep(orders, o => o.city === "RYD" && o.bags > 2)[0].id);
console.log(sumOf(orders, o => o.bags), sumOf(orders, o => o.bags * o.price));
console.log(sumOf(keep(orders, isOpen), o => o.bags * o.price), "SAR to come");`,
      B('خطأ داخل الدالة المُعارة يظهر في رسالة تبدأ بسطر من `keep` أو `sort`، لا من كودك. انظر إلى السطر الأول في السلسلة الذي فيه اسم ملفك.', 'An error in the function that you lent shows in a message that seems to come from `keep` or `sort`, and not from your code. In the chain look for the first line with the name of your file.'), { run: 'js' }),
    L(B('أعِرها، لا تنادها', 'Lend it, do not call it'),
      B('زر الحفظ. كتبتها هكذا، فحُفظ الطلب عند **فتح** الصفحة، والزر لا يعمل شيئاً:\n\n`button.addEventListener("click", save());`\n\nالقوسان نداء. نُفّذت `save` الآن، وما وصل إلى الزر هو **جوابها**: `undefined`.\n\nالصحيح: `button.addEventListener("click", save);` تعطيه الدالة، وهو يناديها عند الضغط.\n\n**وإذا احتاجت إلى قيمة؟** `save(order)` نداء أيضاً. غلّفها بسهم:\n\n`button.addEventListener("click", () => save(order));`\n\nالسهم دالة جديدة لا تعمل الآن. وحين تُنادى تنادي `save` بالقيمة.\n\n**ومن يناديها يقرر ماذا يرسل.** الزر يرسل الحدث، و`find` ترسل العنصر ثم مكانه. فإذا أعرت دالة تقبل قيمة ثانية اختيارية وصلها شيء لم تتوقعه! ترى ذلك في المثال مع `addTax(amount, rate = 15)`. إذا لم تكن متأكداً فغلّف بسهم: ‏`price => addTax(price)`.\n\nوالمؤقت `setTimeout(work, 1000)` يتبع القاعدة نفسها: الدالة، ثم بعد كم جزءاً من الألف من الثانية يناديها.',
        'A button to save. You wrote it like this, and the order was saved when the page **opened**, and the button does nothing:\n\n`button.addEventListener("click", save());`\n\nThe brackets are a call. `save` ran now, and what got to the button is **its answer**: `undefined`.\n\nThe right way: `button.addEventListener("click", save);`. You give it the function, and it calls it when the button is pressed.\n\n**And when it needs a value?** `save(order)` is a call too. Wrap it in an arrow:\n\n`button.addEventListener("click", () => save(order));`\n\nThe arrow is a new function that does not run now. When it is called, it calls `save` with the value.\n\n**And whoever calls it decides what to send.** A button sends the event, and `find` sends the element and then its place. So when you lend a function that takes a second, optional value, it gets something that you did not expect! You see it in the example with `addTax(amount, rate = 15)`. When you are not sure, wrap it in an arrow: `price => addTax(price)`.\n\nThe timer `setTimeout(work, 1000)` follows the same rule: the function, and then after how many thousandths of a second it is called.'),
      `function each(list, work) {
  const out = [];
  for (const [i, item] of list.entries()) out.push(work(item, i));
  return out;
}
const addTax = (amount, rate = 15) => Math.round(amount * (100 + rate)) / 100;

console.log(each([100, 100, 100], addTax));
console.log(each([100, 100, 100], price => addTax(price)));

const said = [];
const say = word => said.push(word);
const later = [say("now"), () => say("when called")];
console.log(said.join(" | "), typeof later[0], typeof later[1]);
later[1]();
console.log(said.join(" | "));

setTimeout(() => console.log("half a second later"), 500);
console.log("this line does not wait");`,
      B('‏`setTimeout(sendAll(), 60000)` أرسلت الرسائل كلها **الآن** لا بعد دقيقة، ثم لم يحدث شيء بعد دقيقة. لا خطأ ولا تحذير في الصفحة. ابحث عن `()` داخل كل نداء تُعير فيه.', '`setTimeout(sendAll(), 60000)` sent all the messages **now** and not in a minute, and after a minute nothing happened. In a page there is no error and no warning. Look for a `()` inside each call in which you lend something.'), { run: 'js' }),
    L(B('قواعد في قائمة', 'Rules in a list'),
      B('فحص الطلب في الأسبوع الثالث كان سلسلة `else if`. كل قاعدة جديدة سطران في وسط الكود. وهدى تريد قائمة القواعد مكتوبة، فلا تجدها إلا عندك.\n\nالقاعدة شيئان: **سؤال** و**رسالة**. والسؤال دالة، فيدخل في البيانات:\n\n```js\nconst rules = [\n  ["the name is missing", o => o.name.trim() !== ""],\n  ["the bags have to be 1 to 50", o => o.bags >= 1 && o.bags <= 50],\n];\n```\n\nثم حلقة واحدة تسأل الجميع، وتجمع رسائل ما فشل. هي الحلقة نفسها لثلاث قواعد أو لثلاثين.\n\nما الذي كسبته؟\n\n- القواعد تُقرأ وحدها كقائمة، ويراجعها من لا يبرمج.\n- تجمع كل المشاكل لا أولها، بلا جهد.\n- المتجر والكاشير لكل منهما قائمة، والحلقة واحدة.\n- قاعدة للتجربة أسبوعاً تُضاف وتُحذف بسطر.\n\nولا تجعل كل شيء جدولاً. قاعدتان لا تتغيران `if` تكفيهما. الجدول يربح حين **يزيد** العدد، أو حين يقرؤه غيرك.',
        'In week 3 the check of an order was a chain of `else if`. Each new rule was two lines in the middle of the code. And Huda wants to see the list of rules in writing, and finds it only in your head.\n\nA rule is two things: **a question** and **a message**. And a question is a function, so it can be data:\n\n```js\nconst rules = [\n  ["the name is missing", o => o.name.trim() !== ""],\n  ["the bags have to be 1 to 50", o => o.bags >= 1 && o.bags <= 50],\n];\n```\n\nThen one loop asks them all, and collects the messages of those that failed. It is the same loop for three rules or for thirty.\n\nWhat did you gain?\n\n- The rules can be read by themselves as a list, and somebody who does not write code can check them.\n- You collect all the problems and not the first, at no cost.\n- The shop and the till each have a list, and there is one loop.\n- A rule that you try for a week comes and goes with one line.\n\nDo not turn everything into a table. For two rules that do not change an `if` is enough. The table wins when **there are more and more**, or when others read it.'),
      `const fees = { RYD: 25, JED: 30 };
const shopRules = [
  ["the name is missing", o => o.name.trim() !== ""],
  ["the bags have to be a whole number from 1 to 50", o => Number.isInteger(o.bags) && o.bags >= 1 && o.bags <= 50],
  ["we do not deliver to this city", o => Object.hasOwn(fees, o.city)],
];
const tillRules = [shopRules[1]];

function problemsOf(order, rules) {
  const problems = [];
  for (const [message, isGood] of rules) {
    if (!isGood(order)) problems.push(message);
  }
  return problems;
}
const orders = [
  { name: "Reem", bags: 2, city: "RYD" },
  { name: " ", bags: 2.5, city: "PAR" },
];
for (const order of orders) console.log(problemsOf(order, shopRules));
console.log(problemsOf(orders[1], tillRules));`,
      B('قاعدة كتبتها `o => { o.bags > 0 }` تعيد `undefined`، أي «لا» لكل طلب. فتُرفض كل الطلبات، والقاعدة تبدو صحيحة للعين. جرّب كل قاعدة بطلب **سليم** أولاً.', 'A rule that you wrote as `o => { o.bags > 0 }` gives back `undefined`, which is a no for each order. So all orders are refused, and the rule looks right to the eye. Try each rule with a **good** order first.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف خصم `friend` بنسبة 5٪.', 'In the first example add a discount `friend` of 5%.', 'سطر واحد في السجل، و30 بدل 0.', 'One line in the record, and 30 in place of 0.'),
    P('في المثال الثاني أصلح `broken` و`wrongCard`، كل واحدة بأصغر تغيير.', 'In the second example repair `broken` and `wrongCard`, each with the smallest change.', 'احذف القوسين من الأولى، وضع `( )` حول سجل الثانية.', 'Remove the braces of the first, and put `( )` around the record of the second.'),
    P('في المثال الثالث اكتب `keep` لطلبات جدة غير المدفوعة.', 'In the third example use `keep` for orders from Jeddah that are not paid.', 'سؤال واحد بـ`&&`، أو `keep` داخل `keep`.', 'One question with `&&`, or a `keep` in a `keep`.'),
    P('في المثال الرابع اقرأ أول سطر: من أين جاءت 100 و101 و102؟', 'In the fourth example read the first line: where do 100, 101 and 102 come from?', 'مكان العنصر دخل في `rate`: صفر ثم واحد ثم اثنان بالمئة.', 'The place of the element went into `rate`: zero, one and two percent.'),
    P('في المثال الرابع غيّر `500` إلى `0`. هل سبق السطر الأخير؟', 'In the fourth example change `500` to `0`. Does it come before the last line?', 'لا. المؤقت ينتظر حتى ينتهي ما يعمل الآن. السبب في الأسبوع 13.', 'No. A timer waits until what runs now has ended. The reason is in week 13.'),
    P('في المثال الخامس أضف قاعدة: اسم المدينة ثلاثة أحرف كبيرة.', 'In the fifth example add a rule: the city is three capital letters.', '‏`o => o.city.length === 3 && o.city === o.city.toUpperCase()`', '`o => o.city.length === 3 && o.city === o.city.toUpperCase()`')
  ],
  drills: [
    D(B('أصلح الدالتين: الأولى تعيد الضعف، والثانية سجلاً فيه `id`.', 'Repair both functions: the first gives back twice the number, and the second a record with an `id`.'),
      `const double = n => { n * 2 };
const toRecord = n => { id: n };`,
      { test: `expect(double(4), 8, 'double(4)')
expect(toRecord(7)?.id, 7, 'toRecord(7).id')` },
      [B('مع القوسين تحتاج إلى `return`.', 'With the braces a `return` is needed.'), B('‏`n => n * 2` و`n => ({ id: n })`', '`n => n * 2` and `n => ({ id: n })`')],
      `const double = n => n * 2;
const toRecord = n => ({ id: n });`),
    D(B('اكتب `count(list, test)` تعد العناصر التي يجيب عنها السؤال بنعم.', 'Write `count(list, test)`, which counts the elements for which the question says yes.'),
      `function count(list, test) {
  let n = 0;
  for (const item of list) {
    if (test) n += 1;
  }
  return n;
}`,
      { test: `expect(count([1, 5, 9], n => n > 4), 2, 'above 4')
expect(count(['a', 'bb'], t => t.length === 1), 1, 'length 1')
expect(count([], n => true), 0, 'empty list')` },
      [B('‏`test` وحدها دالة، والدالة «نعم» دائماً.', '`test` by itself is a function, and a function is always a yes.'), B('نادِها: `test(item)`.', 'Call it: `test(item)`.')],
      `function count(list, test) {
  let n = 0;
  for (const item of list) {
    if (test(item)) n += 1;
  }
  return n;
}`),
    D(B('‏`run` تنادي العمل لاحقاً. أعرها `save` مع الطلب 7، بلا أن تُنفّذ الآن.', '`run` calls the work later. Lend it `save` with the order 7, so that it does not run now.'),
      `const saved = [];
const save = id => saved.push(id);
const jobs = [];
const run = work => jobs.push(work);

run(save(7));`,
      { test: `expect(saved.length, 0, 'saved before the jobs run')
for (const job of jobs) job();
expect(saved.join(), '7', 'saved after the jobs ran')` },
      [B('القوسان بعد `save` نداء الآن.', 'The brackets after `save` are a call now.'), B('‏`run(() => save(7));`', '`run(() => save(7));`')],
      `const saved = [];
const save = id => saved.push(id);
const jobs = [];
const run = work => jobs.push(work);

run(() => save(7));`),
    D(B('اختر العملية من السجل بالمفتاح، وأعد `null` لمفتاح غير موجود.', 'Choose the work from the record by its key, and give back `null` for a key that is not there.'),
      `const ops = { add: (a, b) => a + b, sub: (a, b) => a - b };
function calc(op, a, b) {
  if (op === 'add') return a + b;
}`,
      { test: `expect(calc('add', 2, 3), 5, 'add')
expect(calc('sub', 2, 3), -1, 'sub')
expect(calc('pow', 2, 3), null, 'pow')` },
      [B('‏`ops[op]` هي الدالة، أو `undefined`.', '`ops[op]` is the function, or `undefined`.'), B('‏`if (ops[op] === undefined) return null;` ثم `return ops[op](a, b);`', '`if (ops[op] === undefined) return null;`, and then `return ops[op](a, b);`')],
      `const ops = { add: (a, b) => a + b, sub: (a, b) => a - b };
function calc(op, a, b) {
  if (ops[op] === undefined) return null;
  return ops[op](a, b);
}`),
    D(B('اكتب `firstProblem(order, rules)`: رسالة أول قاعدة تفشل، أو نص فارغ.', 'Write `firstProblem(order, rules)`: the message of the first rule that fails, or an empty text.'),
      `const rules = [['name', o => o.name !== ''], ['bags', o => o.bags > 0]];
function firstProblem(order, rules) {
  
}`,
      { test: `expect(firstProblem({ name: 'R', bags: 0 }, rules), 'bags', 'bags 0')
expect(firstProblem({ name: '', bags: 0 }, rules), 'name', 'both are bad')
expect(firstProblem({ name: 'R', bags: 1 }, rules), '', 'a good order')` },
      [B('حلقة تفكّ كل قاعدة إلى رسالة وسؤال.', 'A loop that takes each rule apart into a message and a question.'), B('‏`if (!isGood(order)) return message;` وبعد الحلقة `return \'\';`', '`if (!isGood(order)) return message;`, and after the loop `return \'\';`')],
      `const rules = [['name', o => o.name !== ''], ['bags', o => o.bags > 0]];
function firstProblem(order, rules) {
  for (const [message, isGood] of rules) {
    if (!isGood(order)) return message;
  }
  return '';
}`)
  ],
  code: [
    C(B('أوامر الطرفية من سجل دوال', 'Commands for the terminal, from a record of functions'), `// shop.mjs    node shop.mjs list | node shop.mjs city RYD | node shop.mjs help
const orders = [
  { id: 7, name: "Reem", city: "RYD", total: 185 },
  { id: 8, name: "Fahad", city: "JED", total: 92 },
  { id: 9, name: "Maha", city: "RYD", total: 240 },
];
const show = list => {
  for (const o of list) console.log(\`#\${o.id}  \${o.name.padEnd(6)} \${o.city} \${String(o.total).padStart(5)}\`);
  console.log(\`\${list.length} order(s)\`);
};
const pick = (list, test) => {
  const found = [];
  for (const item of list) if (test(item)) found.push(item);
  return found;
};
const commands = {
  list: ["all the orders", () => show(orders)],
  city: ["the orders of a city: city RYD", code => show(pick(orders, o => o.city === code?.toUpperCase()))],
  top: ["the largest orders: top 2", (n = 1) => show(orders.toSorted((a, b) => b.total - a.total).slice(0, Number(n)))],
  help: ["this list", () => {
    for (const [name, [text]] of Object.entries(commands)) console.log(\`\${name.padEnd(6)} \${text}\`);
  }],
};

const [name = "help", ...rest] = process.argv.slice(2);
if (!Object.hasOwn(commands, name)) {
  console.error(\`There is no command "\${name}". Try: \${Object.keys(commands).join(", ")}\`);
  process.exit(1);
}
const [, work] = commands[name];
work(...rest);`, { node: 1, args: ["city", "ryd"] })
  ],
  words: [
    W('callback', 'دالة تعيرها ليناديها غيرك', 'a function that you lend, for others to call', 'The callback gets each order.'),
    W('arrow function', 'الشكل القصير للدالة بـ`=>`', 'the short form of a function, with `=>`', 'An arrow function with braces needs a return.'),
    W('method', 'دالة هي خانة في سجل', 'a function that is a field of a record', '`trim` is a method of each text.'),
    W('anonymous', 'بلا اسم', 'without a name', 'An anonymous function is fine for one line.'),
    W('lend', 'أعطى شيئاً ليستعمله غيره', 'to give something for others to use', 'Lend the function, and do not call it.'),
    W('rule', 'ما يجب أن يتحقق', 'what has to be true', 'Each rule has a message.')
  ],
  read: [
    R('javascript.info: Arrow functions', 'https://javascript.info/arrow-functions-basics', 'الأشكال كلها في صفحة قصيرة.', 'All the forms, on a short page.'),
    R('MDN: Arrow function expressions', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions', 'ومنها فروقها عن `function`. أهمها كلمة `this`، ولا تحتاج إليها الآن.', 'With the differences from `function`. The main one is the word `this`, and you do not need it now.')
  ],
  challenge: B('اكتب خمس قواعد لشيء تقرره كل أسبوع: هل أشتري هذا؟ هل أقبل هذا الموعد؟ كل قاعدة رسالة وسؤال جوابه نعم أو لا، ومدخله سجل. شغّل القواعد على ثلاث حالات حقيقية مرت بك. هل اتفقت القائمة مع ما قررته؟',
        'Write five rules for something that you decide each week: shall I buy this? Shall I accept this appointment? Each rule is a message and a question with a yes or a no, and its input is a record. Run the rules on three real cases of yours. Did the list agree with what you decided?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst f = n => { n + 1 };\nconst g = n => n + 1;\nconsole.log(f(1), g(1));\n```', 'What does this code print?\n\n```js\nconst f = n => { n + 1 };\nconst g = n => n + 1;\nconsole.log(f(1), g(1));\n```'), ['undefined 2'], B('مع القوسين لا يخرج من السهم شيء بلا `return`.', 'With the braces nothing comes out without a `return`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst twice = (work, x) => work(work(x));\nconsole.log(twice(n => n * 3, 2));\n```', 'What does this code print?\n\n```js\nconst twice = (work, x) => work(work(x));\nconsole.log(twice(n => n * 3, 2));\n```'), ['18'], B('الدالة المُعارة نوديت مرتين: 2 ثم 6 ثم 18.', 'The function that was lent is called twice: 2, then 6, then 18.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst log = [];\nconst add = x => log.push(x);\nconst a = () => add("a");\nadd("b");\na();\nconsole.log(log.join(""));\n```', 'What does this code print?\n\n```js\nconst log = [];\nconst add = x => log.push(x);\nconst a = () => add("a");\nadd("b");\na();\nconsole.log(log.join(""));\n```'), ['ba'], B('السهم في `a` لم يعمل حتى نودي، فسبقه `b`.', 'The arrow in `a` did not run until it was called, so `b` came first.'), {}),
    Q(B('الزر يحفظ عند فتح الصفحة، ولا يفعل شيئاً عند الضغط. ما الإصلاح؟', 'The button saves when the page opens, and does nothing when it is pressed. What is the repair?'), [
      B('حذف القوسين بعد `save`', 'remove the brackets after `save`'),
      B('نقل السطر إلى آخر الملف', 'move the line to the end of the file'),
      B('كتابة `return` قبل `save`', 'write `return` before `save`'),
      B('انتظار ثانية قبل السطر', 'wait for a second before the line')
    ], B('القوسان ينادونها الآن، والزر يحتاج إلى الدالة نفسها.', 'The brackets call it now, and the button needs the function itself.')),
    Q(B('كيف تعيد سجلاً من سهم قصير؟', 'How do you give back a record from a short arrow?'), [
      '`n => ({ id: n })`',
      '`n => { id: n }`',
      '`n => [id: n]`',
      '`n => return { id: n }`'
    ], B('القوسان `( )` يقولان إن `{` بداية سجل لا بداية عمل.', 'The `( )` say that the `{` begins a record, and not the work.')),
    Q(B('‏`discounts[kind](sum)`: ما الذي يفعله كل قوسين؟', '`discounts[kind](sum)`: what does each pair of brackets do?'), [
      B('الأول يختار والثاني ينادي', 'the first chooses, the second calls'),
      B('الأول ينادي والثاني يختار', 'the first calls, the second chooses'),
      B('كلاهما ينادي الدالة', 'both of them call the function'),
      B('كلاهما يختار من السجل', 'both of them choose from the record')
    ], B('المفتاح يصل إلى الدالة، ثم تعمل بالقيمة.', 'The key gets to the function, and then it works with the value.')),
    Q(B('أعرت `addTax(amount, rate = 15)` مباشرة فخرجت نسب غريبة: 0 و1 و2. لماذا؟', 'You lent `addTax(amount, rate = 15)` directly, and got strange rates: 0, 1, 2. Why?'), [
      B('وصلها مكان العنصر ثانياً', 'it also got the place of the element'),
      B('البديل لا يعمل في السهم', 'defaults do not work in an arrow'),
      B('الأسعار كانت نصوصاً', 'the prices were texts'),
      B('القائمة كانت مرتبة', 'the list was sorted')
    ], B('من ينادي يقرر ماذا يرسل. غلّفها: `p => addTax(p)`.', 'The one who calls decides what to send. Wrap it: `p => addTax(p)`.')),
    Q(B('متى تكون قائمة القواعد أفضل من سلسلة `if`؟', 'When is a list of rules better than a chain of `if`?'), [
      B('حين تزيد ويقرؤها غيرك', 'when they grow, and others read them'),
      B('حين تكون قاعدة واحدة', 'when there is only one rule'),
      B('حين لا توجد رسائل', 'when there are no messages'),
      B('حين تكون البيانات نصوصاً', 'when the data is text')
    ], B('الحلقة ثابتة والقواعد بيانات، فالزيادة سطر يقرؤه الجميع.', 'The loop stays and the rules are data, so one more is a line that all can read.')),
    O(B('ماذا يحدث في `keep(orders, isOpen)`؟ رتّب:', 'What happens in `keep(orders, isOpen)`? Put it in order.'), [
      B('تصل القائمة والدالة المُعارة', 'the list and the lent function arrive'),
      B('تبدأ الحلقة بأول طلب', 'the loop begins with the first order'),
      B('تُنادى `isOpen` بالطلب', '`isOpen` is called with the order'),
      B('يُحفظ الطلب إذا قالت نعم', 'the order is kept if it says yes'),
      B('تخرج القائمة الجديدة في النهاية', 'the new list comes out at the end')
    ], B('المرور من `keep`، والقرار من الدالة التي أعرتها.', 'Going over the list is the work of `keep`, and the decision that of the function you lent.'))
  ]
};
