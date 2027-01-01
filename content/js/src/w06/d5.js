// JavaScript week 6, day 5 — what a function can see and what it remembers: scope and shadowing, functions that make functions, private state behind a few doors, once and memory for answers, and the old loop that remembered the wrong number.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما تراه الدالة وما تتذكره', 'What a function sees and remembers'),
  goal: B('تعرف من أين يأتي كل اسم، وتصنع دوالاً مجهزة بقيمها، وتحمي بياناتك خلف أبواب قليلة تفحص، وتفهم لماذا تفتح كل الأزرار العميل الأخير.',
        'Know where each name comes from, make functions that carry their own values, protect your data behind a few doors that check, and understand why all the buttons open the last customer.'),
  learn: [
    L(B('الداخل يرى الخارج', 'The inside sees the outside'),
      B('بيت فيه غرف. من في الغرفة يرى ما في الصالة، ومن في الصالة لا يرى ما في الغرفة.\n\n- اسم تكتبه داخل `{ }` يعيش فيها فقط. رأيت ذلك مع الحلقة في الأسبوع الثالث.\n- الدالة ترى أسماءها، ثم أسماء ما حولها، ثم ما حوله، حتى أعلى الملف.\n- تبحث من الداخل إلى الخارج، وتأخذ **أول** ما تجده.\n\n**التغطية:** اسم داخلي مثل اسم خارجي يغطيه. `const total = 0` داخل الدالة لا يغيّر `total` في الخارج. هذا مفيد: لا تخف من الأسماء القصيرة داخل دالة صغيرة. ومؤذٍ حين تقصد الخارجي وتكتب `let` بالخطأ.\n\n**وأين تقف الرؤية؟** على **مكان كتابة** الدالة لا مكان ندائها. دالة كُتبت في أعلى الملف لا ترى أسماء من ناداها، مهما كان داخلاً. اقرأ المثال: `show` لا تعرف `city` الداخلية.\n\n**نصيحة لا تندم عليها:** كل اسم في أضيق مكان يكفيه. اسم في أعلى الملف يقرؤه ويغيّره ألف سطر.',
        'Think of a house with rooms. Who is in a room can see what is in the hall, and who is in the hall can not see what is in the room.\n\n- A name that you write inside `{ }` only lives there. You saw it with the loop in week 3.\n- A function sees its own names, then those around it, then those around that, up to the top of the file.\n- It searches from the inside to the outside, and takes **the first** that it finds.\n\n**Shadowing:** an inner name that is the same as an outer one covers it. A `const total = 0` in a function does not change the `total` outside. This is useful: do not fear short names in a small function. And it hurts when you mean the outer one, and write a `let` by mistake.\n\n**What decides what it sees?** **The place where the function is written**, and not where it is called. A function at the top of the file does not see the names of whoever called it, however deep that was. Read the example: `show` does not know the inner `city`.\n\n**Advice that you will not regret:** put each name in the narrowest place that is enough. A name at the top of the file can be read and changed by a thousand lines.'),
      `const city = "RYD";
let total = 100;

function show() {
  return city;
}
function visit() {
  const city = "JED";
  return [city, show()].join(" / ");
}
function wrongAdd(n) {
  let total = 0;
  total += n;
}
function rightAdd(n) {
  total += n;
}
console.log(visit());
wrongAdd(50);
console.log(total);
rightAdd(50);
console.log(total);

if (total > 0) {
  const inside = "only here";
  console.log(inside);
}
console.log(typeof inside);`,
      B('‏`total = 0` بلا `let` ولا `const` داخل صفحة قديمة تنشئ اسماً عاماً يراه الكل، بلا خطأ. في ملفات `.mjs` وفي الوحدات تحصل على `ReferenceError`، وهو أرحم.', '`total = 0` without `let` or `const`, in a page of the old form, creates a name that all can see, and there is no error. In `.mjs` files and in modules you get a `ReferenceError`, which is kinder.'), { run: 'js' }),
    L(B('دالة تصنع دوالاً', 'A function that makes functions'),
      B('ثلاث نسب ضريبة في ثلاثة أماكن. تكتب النسبة في كل نداء، وتخطئ في واحد. أحسن: اصنع دالة لكل نسبة.\n\n```js\nfunction makeTax(rate) {\n  return amount => Math.round(amount * (100 + rate)) / 100;\n}\nconst addVat = makeTax(15);\nconst addReduced = makeTax(5);\n```\n\n‏`makeTax(15)` انتهت. كل أسمائها يجب أن تختفي. لكن السهم الذي خرج منها ما زال **يستعمل** `rate`. فتبقى `rate` حية معه.\n\nهذا اسمه **closure**: دالة ومعها الأسماء التي رأتها حين وُلدت. تخيّلها موظفاً غادر المكتب ومعه حقيبة فيها ورقة النسبة.\n\nوكل نداء لـ`makeTax` حقيبة جديدة. ‏15 في الأولى و5 في الثانية، ولا تختلطان.\n\nليست حيلة نادرة. كل callback كتبته أمس كان يفعلها: `o => o.city === code` تتذكر `code` من الدالة التي كتبتها فيها.',
        'Three rates of tax in three places. You write the rate in each call, and get it wrong in one of them. It is better to make a function for each rate.\n\n```js\nfunction makeTax(rate) {\n  return amount => Math.round(amount * (100 + rate)) / 100;\n}\nconst addVat = makeTax(15);\nconst addReduced = makeTax(5);\n```\n\n`makeTax(15)` has ended. All its names should be gone. But the arrow that came out of it still **uses** `rate`. So `rate` stays alive with it.\n\nThis is called **a closure**: a function, together with the names that it saw when it was born. Think of an employee who left the office with a bag, and in the bag is the sheet with the rate.\n\nEach call of `makeTax` is a new bag. There is 15 in the first and 5 in the second, and they do not mix.\n\nIt is no rare trick. Each callback that you wrote yesterday did it: `o => o.city === code` remembers the `code` of the function in which you wrote it.'),
      `function makeTax(rate) {
  return amount => Math.round(amount * (100 + rate)) / 100;
}
const addVat = makeTax(15);
const addReduced = makeTax(5);
console.log(addVat(100), addReduced(100), makeTax(0)(100));

function inCity(code) {
  return order => order.city === code;
}
const orders = [{ id: 7, city: "RYD" }, { id: 8, city: "JED" }];
console.log(orders.find(inCity("JED")).id, orders.find(inCity("RYD")).id);

let greeting = "Hello";
const greet = name => \`\${greeting} \${name}\`;
greeting = "Welcome";
console.log(greet("Reem"));`,
      B('الحقيبة فيها **الاسم** لا نسخة من قيمته. انظر إلى السطر الأخير: تغيّرت `greeting` بعد ولادة الدالة، فتغيّر الجواب. ما يدخل من بين القوسين، مثل `rate`، لا يغيّره أحد من الخارج.', 'In the bag is **the name**, and no copy of its value. Look at the last line: `greeting` changed after the function was born, and so the answer changed. What comes in through the brackets, like `rate`, nobody can change from outside.'), { run: 'js' }),
    L(B('حالة خاصة خلف أبواب قليلة', 'Private state behind a few doors'),
      B('سلة الشراء قائمة في أعلى الملف. أي سطر يستطيع `cart.push`، أو `cart.length = 0`، أو `cart[0].bags = -5`. ثم المجموع سالب، ولا أحد يعرف من فعلها.\n\nاجعل القائمة **داخل** دالة، وأخرج منها سجلاً فيه أبواب فقط:\n\n```js\nfunction createCart() {\n  const items = [];\n  return {\n    add(name, bags, halalas) { … },\n    total() { … },\n  };\n}\n```\n\n‏`items` لا تظهر في الخارج بأي اسم. `cart.items` هي `undefined`. الطريق الوحيد هو `add`، و`add` تفحص. فلا يوجد مكان ثانٍ يمكن أن يضع فيه أحد رقماً سالباً.\n\nهذا ما يجعل الكود الكبير محتملاً: إذا كان المجموع خاطئاً فالخطأ داخل عشرين سطراً، لا في المشروع كله.\n\n**احذر الباب الذي يعطي المفتاح:** لو أعاد `list()` القائمة نفسها، لعاد الجميع إلى `push`. أعد نسخة.\n\nوكلما قلّت الأبواب سهل التغيير. غداً تبدّل القائمة بشيء أسرع، ولا يشعر أحد في الخارج.',
        'The cart is a list at the top of the file. Any line can do `cart.push`, or `cart.length = 0`, or `cart[0].bags = -5`. Then the sum is negative, and nobody knows who did it.\n\nPut the list **inside** a function, and let out a record that has only doors:\n\n```js\nfunction createCart() {\n  const items = [];\n  return {\n    add(name, bags, halalas) { … },\n    total() { … },\n  };\n}\n```\n\nOutside, `items` does not show under any name. `cart.items` is `undefined`. The only way is `add`, and `add` checks. So there is no second place where somebody could put in a negative number.\n\nIt is what makes large code bearable: when the sum is wrong, the mistake is in twenty lines, and not in the whole project.\n\n**Beware of the door that hands out the key:** if `list()` gave back the list itself, everybody would be back at `push`. Give a copy.\n\nAnd the fewer the doors, the easier it is to change. Tomorrow you replace the list by something faster, and nobody outside notices.'),
      `function createCart() {
  const items = [];
  return {
    add(name, bags, halalas) {
      if (!Number.isInteger(bags) || bags < 1) throw new Error(\`bags has to be a whole number from 1, and it is \${bags}\`);
      items.push({ name, bags, halalas });
    },
    total() {
      let sum = 0;
      for (const { bags, halalas } of items) sum += bags * halalas;
      return sum;
    },
    list() {
      return structuredClone(items);
    },
  };
}
const cart = createCart();
cart.add("House blend", 2, 9200);
console.log(cart.total() / 100, cart.items);

cart.list().push({ name: "a trick", bags: -5, halalas: 9200 });
console.log(cart.total() / 100, cart.list().length);
try {
  cart.add("House blend", -5, 9200);
} catch (error) {
  console.log(error.message);
}
console.log(createCart().total(), Object.keys(cart).join(", "));`,
      B('‏«خاص» هنا تنظيم لا أمان. من يفتح أدوات المتصفح يقرأ كودك كله ويغيّره في جهازه. السعر الحقيقي يُحسب في الخادم دائماً.', '“Private” here is order, and not security. Whoever opens the tools of the browser can read all of your code, and change it on their own computer. The real price is always worked out on the server.'), { run: 'js' }),
    L(B('مرة واحدة، وجواب محفوظ', 'Once only, and an answer that is kept'),
      B('ضغطتان على «ادفع» بسرعة. لا تريد إلا الأولى:\n\n```js\nfunction once(work) {\n  let done = false;\n  let result;\n  return (...values) => {\n    if (!done) {\n      done = true;\n      result = work(...values);\n    }\n    return result;\n  };\n}\n```\n\nتأخذ دالة، وتعيد دالة مثلها **تتذكر** أنها عملت. ولم نغيّر `pay` نفسها. هذا هو التغليف: تضيف سلوكاً حول دالة لا تملكها.\n\nوالأخت الثانية تتذكر **الأجوبة**. حساب بطيء يُطلب مرات بالقيمة نفسها؟ احفظ الجواب عند أول مرة:\n\n- المفتاح: القيمة التي دخلت. والمخزن: `Map`، وهي سجل مفاتيحه أي شيء. تفصيلها الأسبوع القادم.\n- هل الجواب موجود؟ أعده. وإلا فاحسب واحفظ وأعد.\n\nاسمها `memoize`، ولها شرطان: أن تكون الدالة **نقية**، وإلا حفظت جواباً قديماً، كسعر تغيّر. وأن يتكرر السؤال حقاً. المخزن يكبر ولا يفرغ وحده.',
        'Two quick presses on “Pay”. You only want the first:\n\n```js\nfunction once(work) {\n  let done = false;\n  let result;\n  return (...values) => {\n    if (!done) {\n      done = true;\n      result = work(...values);\n    }\n    return result;\n  };\n}\n```\n\nIt takes a function, and gives back one like it that **remembers** that it has worked. And we did not change `pay` itself. This is wrapping: you add something around a function that need not be yours.\n\nIts sister remembers **the answers**. A slow sum is asked for many times with one value? Keep the answer of the first time:\n\n- The key is the value that went in. The store is a `Map`, which is a record whose keys can be anything. The details are next week.\n- Is the answer there? Give it back. If not, work it out, keep it, and give it back.\n\nIt is called `memoize`, and has two conditions. The function has to be **pure**, or you keep an old answer, such as a price that has changed. And the question really has to come again. The store grows, and never empties itself.'),
      `function once(work) {
  let done = false;
  let result;
  return (...values) => {
    if (!done) {
      done = true;
      result = work(...values);
    }
    return result;
  };
}
function memoize(work) {
  const known = new Map();
  return value => {
    if (!known.has(value)) known.set(value, work(value));
    return known.get(value);
  };
}
let payments = 0;
const pay = once(amount => {
  payments += 1;
  return \`paid \${amount}\`;
});
console.log(pay(185), "|", pay(185), "|", payments, "payment");

let worked = 0;
const slow = n => {
  worked += 1;
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
};
const fast = memoize(slow);
console.log(fast(1000), fast(1000), fast(2000), fast(1000), "| worked", worked, "times");`,
      B('‏`once` تحمي من ضغطتين في صفحة مفتوحة. ولا تحمي من شخص حدّث الصفحة وضغط مرة أخرى: الحقيبة ضاعت مع الصفحة. الحماية الحقيقية من الدفع مرتين في الخادم، في الأسبوع 14.', '`once` protects against two presses in an open page. It does not protect against somebody who loads the page again and presses once more: the bag went with the page. Real protection against paying twice is on the server, in week 14.'), { run: 'js' }),
    L(B('الحلقة التي تذكرت الرقم الخاطئ', 'The loop that remembered the wrong number'),
      B('سؤال مقابلات شهير، وستراه في كود قديم حقيقي:\n\n```js\nfor (var i = 1; i <= 3; i++) {\n  jobs.push(() => i);\n}\n```\n\nثلاث دوال. نادِها بعد الحلقة: 4، 4، 4! لماذا؟\n\n‏`var` الطريقة القديمة لعمل اسم. لا تعرف `{ }`، فـ`i` **واحدة** للحلقة كلها. ثلاث حقائب، وفي كل منها إشارة إلى الاسم نفسه. وحين ناديتها كانت الحلقة قد انتهت و`i` صارت 4.\n\n‏`let` تصنع `i` **جديدة في كل دورة**. فكل حقيبة لها رقمها: 1، 2، 3.\n\nالحل في كلمة، وأنت تستعملها منذ اليوم الأول. لكن افهم السبب، لأن المشكلة نفسها تعود بشكل آخر: اسم **خارج** الحلقة يتغير، ودوال كثيرة تنظر إليه.\n\n**القاعدة:** الدالة التي ستعمل لاحقاً ترى القيمة **وقت ندائها**. إذا أردت القيمة **الآن** فضعها في `const` داخل الدورة.\n\nولا تكتب `var` أبداً. وإذا وجدتها في كود قديم فغيّرها إلى `let` واحدة واحدة، مع جدول الاختبار.',
        'It is a famous question in job interviews, and you will see it in real, old code:\n\n```js\nfor (var i = 1; i <= 3; i++) {\n  jobs.push(() => i);\n}\n```\n\nThree functions. Call them after the loop: 4, 4, 4! Why?\n\n`var` is the old way to make a name. It does not know `{ }`, so there is **one** `i` for the whole loop. Three bags, and in each of them a pointer to the same name. When you called them, the loop had ended, and `i` was 4.\n\n`let` makes a **new `i` in each round**. So each bag has its own number: 1, 2, 3.\n\nThe repair is one word, and you have used it since day 1. But understand the reason, as the same trouble comes back in another form: a name **outside** the loop that changes, and many functions that look at it.\n\n**The rule:** a function that will run later sees the value **at the time of its call**. When you want the value of **now**, put it into a `const` inside the round.\n\nAnd never write `var`. When you find it in old code, change it to `let` one by one, with your table of tests.'),
      `const old = [];
for (var i = 1; i <= 3; i++) old.push(() => i);
console.log(old[0](), old[1](), old[2]());

const good = [];
for (let n = 1; n <= 3; n++) good.push(() => n);
console.log(good[0](), good[1](), good[2]());

const jobs = [];
let current = "";
for (const name of ["Reem", "Fahad"]) {
  current = name;
  const mine = name;
  jobs.push(() => \`current: \${current}, mine: \${mine}\`);
}
for (const job of jobs) console.log(job());`,
      B('قائمة عملاء فيها زر لكل عميل، وكل الأزرار تفتح العميل **الأخير**: هذا هو الفخ نفسه بالضبط. ابحث عن اسم كُتب خارج الحلقة ويُستعمل داخل الدالة التي أعطيتها للزر.', 'A list of customers with a button for each, and all the buttons open **the last** customer: it is exactly this trap. Look for a name that is made outside the loop, and used inside the function that you gave to the button.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول احذف سطر `const city = "JED";` من `visit`.', 'In the first example remove the line `const city = "JED";` from `visit`.', '‏`RYD / RYD`: بحثت في الخارج فوجدتها.', '`RYD / RYD`: it searched outside, and found it there.'),
    P('في المثال الثاني اكتب `makeDiscount(percent)` تعيد دالة تخصم.', 'In the second example write `makeDiscount(percent)`, which gives back a function that takes a discount off.', '‏`makeDiscount(10)(200)` تعطي 180.', '`makeDiscount(10)(200)` gives 180.'),
    P('في المثال الثالث أضف الباب `remove(name)`.', 'In the third example add the door `remove(name)`.', '‏`findIndex` ثم `splice`، وكلاهما داخل السلة.', '`findIndex` and then `splice`, both of them inside the cart.'),
    P('في المثال الثالث غيّر `list` لتعيد `items` نفسها، وانظر إلى المجموع.', 'In the third example change `list` to give back `items` itself, and look at the sum.', 'صار سالباً. الباب أعطى المفتاح.', 'It is negative. The door handed out the key.'),
    P('في المثال الرابع نادِ `fast("1000")`. هل أُعيد الجواب المحفوظ؟', 'In the fourth example call `fast("1000")`. Did it give back the answer that was kept?', 'لا. ‏`Map` تفرق بين النص والرقم، بخلاف السجل.', 'No. A `Map` tells a text from a number, unlike a record.'),
    P('في المثال الخامس غيّر `var` إلى `let`.', 'In the fifth example change the `var` to `let`.', '‏`1 2 3`. كلمة واحدة.', '`1 2 3`. One word.')
  ],
  drills: [
    D(B('الدالة لا تغيّر `count` في الخارج. أصلحها.', 'The function does not change the `count` outside. Repair it.'),
      `let count = 0;
function hit() {
  let count = 0;
  count += 1;
}
hit();
hit();`,
      { test: `expect(count, 2, 'count')` },
      [B('الاسم الداخلي يغطي الخارجي.', 'The inner name covers the outer one.'), B('احذف السطر الذي فيه `let` من الداخل.', 'Remove the line with the `let` from the inside.')],
      `let count = 0;
function hit() {
  count += 1;
}
hit();
hit();`),
    D(B('اكتب `makeCounter(start)` تعيد دالة تعطي الرقم التالي في كل نداء، ولكل عداد رقمه.', 'Write `makeCounter(start)`, which gives back a function with the next number at each call. Each counter has its own.'),
      `let n = 0;
function makeCounter(start) {
  n = start;
  return () => n++;
}`,
      { test: `const a = makeCounter(1);
const b = makeCounter(100);
expect(a(), 1, 'a, first')
expect(a(), 2, 'a, second')
expect(b(), 100, 'b, first')
expect(a(), 3, 'a, third')` },
      [B('‏`n` واحدة في الخارج يتقاسمها الجميع.', 'There is one `n` outside, and all share it.'), B('ضع `let n = start;` داخل `makeCounter`.', 'Put `let n = start;` inside `makeCounter`.')],
      `function makeCounter(start) {
  let n = start;
  return () => n++;
}`),
    D(B('اكتب `createSafe()` فيها بابان: `put(amount)` يقبل الموجب فقط، و`total()`.', 'Write `createSafe()` with two doors: `put(amount)`, which only takes what is above zero, and `total()`.'),
      `function createSafe() {
  return {
    sum: 0,
    put(amount) { },
    total() { return 0; },
  };
}`,
      { test: `const s = createSafe();
s.put(50);
s.put(-20);
s.put(25);
expect(s.total(), 75, 's.total()')
expect(s.sum, undefined, 's.sum')` },
      [B('المجموع في `let sum = 0;` قبل `return`.', 'The sum goes into a `let sum = 0;` before the `return`.'), B('‏`put(amount) { if (amount > 0) sum += amount; }`', '`put(amount) { if (amount > 0) sum += amount; }`')],
      `function createSafe() {
  let sum = 0;
  return {
    put(amount) { if (amount > 0) sum += amount; },
    total() { return sum; },
  };
}`),
    D(B('اكتب `once(work)`: تعمل مرة واحدة، وتعيد الجواب الأول دائماً.', 'Write `once(work)`: it works one time, and always gives back the first answer.'),
      `function once(work) {
  return () => work();
}`,
      { test: `let n = 0;
const f = once(() => { n += 1; return 'answer ' + n; });
expect(f(), 'answer 1', 'first call')
expect(f(), 'answer 1', 'second call')
expect(n, 1, 'times it worked')` },
      [B('اسمان قبل `return`: هل عملت، وما الجواب.', 'Two names before the `return`: whether it has worked, and the answer.'), B('‏`if (!done) { done = true; result = work(); } return result;`', '`if (!done) { done = true; result = work(); } return result;`')],
      `function once(work) {
  let done = false;
  let result;
  return () => {
    if (!done) {
      done = true;
      result = work();
    }
    return result;
  };
}`),
    D(B('كل الأزرار تفتح العميل الأخير. أصلحها: كل دالة تعيد اسم صاحبها.', 'All the buttons open the last customer. Repair it: each function gives back the name of its own customer.'),
      `const names = ['Reem', 'Fahad', 'Maha'];
const buttons = [];
let name;
for (let i = 0; i < names.length; i++) {
  name = names[i];
  buttons.push(() => name);
}`,
      { test: `expect(buttons[0](), 'Reem', 'button 0')
expect(buttons[1](), 'Fahad', 'button 1')
expect(buttons[2](), 'Maha', 'button 2')` },
      [B('‏`name` واحدة خارج الحلقة.', 'There is one `name`, outside the loop.'), B('‏`const name = names[i];` داخل الدورة.', '`const name = names[i];` inside the round.')],
      `const names = ['Reem', 'Fahad', 'Maha'];
const buttons = [];
for (let i = 0; i < names.length; i++) {
  const name = names[i];
  buttons.push(() => name);
}`)
  ],
  code: [
    C(B('مخزون لا يصير سالباً', 'A stock that never goes below zero'), `// stock.mjs    node stock.mjs
function createStock(start = {}) {
  const amounts = { ...start };                 // nobody outside can reach this
  const history = [];

  function change(sku, by, why) {
    const next = (amounts[sku] ?? 0) + by;
    if (next < 0) return { ok: false, problem: \`only \${amounts[sku] ?? 0} of \${sku} left\` };
    amounts[sku] = next;
    history.push({ sku, by, why });
    return { ok: true, left: next };
  }
  return {
    receive: (sku, bags) => change(sku, bags, "received"),
    sell: (sku, bags) => change(sku, -bags, "sold"),
    left: sku => amounts[sku] ?? 0,
    lastChanges: (n = 3) => structuredClone(history.slice(-n)),
  };
}

const stock = createStock({ HB: 10 });
console.log(stock.sell("HB", 4));
console.log(stock.sell("HB", 7));
console.log(stock.receive("YG", 5));
console.log(stock.left("HB"), stock.left("YG"), stock.left("XX"));
console.log(stock.lastChanges());
console.log(stock.amounts, stock.change);`, { node: 1 })
  ],
  words: [
    W('closure', 'دالة ومعها الأسماء التي رأتها حين وُلدت', 'a function together with the names it saw when it was born', 'The closure remembers the rate.'),
    W('shadowing', 'اسم داخلي يغطي اسماً خارجياً مثله', 'an inner name that covers an outer one', 'Shadowing hides the total outside.'),
    W('private', 'لا يصل إليه من في الخارج', 'what nobody outside can reach', 'The list of items is private.'),
    W('factory', 'دالة تصنع دوالاً أو سجلات', 'a function that makes functions or records', '`createCart` is a factory.'),
    W('memoize', 'حفظ الأجوبة حتى لا تُحسب مرتين', 'to keep answers, so they are not worked out twice', 'Memoize only pure functions.'),
    W('expose', 'جعل شيئاً يُرى من الخارج', 'to let something be seen from outside', 'Expose as few functions as you can.')
  ],
  read: [
    R('javascript.info: Variable scope, closure', 'https://javascript.info/closure', 'بالرسوم، وفيها تمارين مشهورة.', 'With drawings, and some famous tasks.'),
    R('MDN: Closures', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures', 'ومنها الفخ في الحلقة، والحالة الخاصة.', 'With the trap in the loop, and private state.')
  ],
  challenge: B('فكّر في شيء حقيقي له أبواب قليلة: آلة الصرّاف، أو مكتبة، أو خزنة. اكتب الأبواب أسماء دوال، وما يدخل وما يخرج من كل باب، وما الذي **لا** يستطيع أحد الوصول إليه. ثم اكتبه `create…` بباب يرفض طلباً واحداً على الأقل ويقول السبب.',
        'Think of something real that has only a few doors: a cash machine, a library, a safe. Write the doors as names of functions, what goes in and out of each, and what **nobody** can reach. Then write it as a `create…` with a door that refuses at least one request, and gives the reason.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet x = 1;\nfunction f() {\n  let x = 2;\n  return x;\n}\nconsole.log(f(), x);\n```', 'What does this code print?\n\n```js\nlet x = 1;\nfunction f() {\n  let x = 2;\n  return x;\n}\nconsole.log(f(), x);\n```'), ['2 1'], B('الاسم الداخلي غطى الخارجي، ولم يغيّر قيمته.', 'The inner name covered the outer one, and did not change it.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst make = n => () => n++;\nconst a = make(5);\nconst b = make(5);\na();\na();\nconsole.log(a(), b());\n```', 'What does this code print?\n\n```js\nconst make = n => () => n++;\nconst a = make(5);\nconst b = make(5);\na();\na();\nconsole.log(a(), b());\n```'), ['7 5'], B('لكل واحدة حقيبتها: الأولى نوديت ثلاث مرات، والثانية مرة.', 'Each has its own bag: the first was called three times, the second once.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst fs = [];\nfor (var i = 0; i < 2; i++) fs.push(() => i);\nconsole.log(fs[0](), fs[1]());\n```', 'What does this code print?\n\n```js\nconst fs = [];\nfor (var i = 0; i < 2; i++) fs.push(() => i);\nconsole.log(fs[0](), fs[1]());\n```'), ['2 2'], B('‏`var` واحدة للحلقة كلها، وصارت 2 عند نهايتها.', 'There is one `var` for the whole loop, and at its end it was 2.'), {}),
    Q(B('‏`show()` كُتبت في أعلى الملف، ونوديت من داخل دالة فيها `city`. أي `city` ترى؟', '`show()` is written at the top of the file, and called from a function that has a `city`. Which `city` does it see?'), [
      B('التي في أعلى الملف', 'the one at the top of the file'),
      B('التي في الدالة المنادية', 'the one of the function that called it'),
      B('الأحدث قيمة منهما', 'the one that got its value last'),
      B('لا ترى أي واحدة', 'it sees neither of them')
    ], B('الرؤية تتبع مكان الكتابة، لا مكان النداء.', 'What it sees follows the place where it is written, and not the call.')),
    Q(B('‏`cart.items` أعطت `undefined` والمجموع صحيح. ما السبب؟', '`cart.items` gave `undefined`, and the sum is right. Why?'), [
      B('القائمة محفوظة في الداخل', 'the list is kept inside'),
      B('القائمة فارغة الآن', 'the list is empty now'),
      B('السلة لم تُنشأ بعد', 'the cart was not made yet'),
      B('الاسم مكتوب خطأ', 'the name is spelled wrong')
    ], B('السجل الذي خرج فيه أبواب فقط. والقائمة تراها الأبواب وحدها.', 'The record that came out only has doors. The list is seen by the doors alone.')),
    Q(B('أي دالة لا يجوز أن تُحفظ أجوبتها بـ`memoize`؟', 'Which function must not have its answers kept with `memoize`?'), [
      B('سعر الصرف الآن', 'the exchange rate now'),
      B('مربع رقم', 'the square of a number'),
      B('طول نص', 'the length of a text'),
      B('الضريبة على مبلغ ونسبة', 'the tax on an amount at a rate')
    ], B('جوابها يتغير مع الوقت، فيبقى القديم محفوظاً.', 'Its answer changes with time, and the old one would stay.')),
    Q(B('‏`list()` تعيد نسخة من الأصناف لا القائمة نفسها. لماذا؟', '`list()` gives back a copy of the items, and not the list itself. Why?'), [
      B('حتى لا يغيّرها من في الخارج', 'so that nobody outside changes it'),
      B('لأن النسخة أسرع في القراءة', 'because a copy is faster to read'),
      B('لأن `return` تنسخ دائماً', 'because `return` always copies'),
      B('حتى تكون مرتبة بالاسم', 'so that it is sorted by name')
    ], B('القائمة نفسها مفتاح: من يأخذها يضيف ويحذف بلا فحص.', 'The list itself is a key: whoever has it can add and remove with no check.')),
    Q(B('‏`once(pay)` في الصفحة. متى يستطيع العميل أن يدفع مرتين مع ذلك؟', 'There is a `once(pay)` in the page. When can a customer still pay twice?'), [
      B('إذا فتح الصفحة من جديد', 'when the page is loaded again'),
      B('إذا ضغط مرتين بسرعة', 'with two quick presses'),
      B('إذا ضغط ببطء', 'with a slow second press'),
      B('إذا كان المبلغ كبيراً', 'when the amount is large')
    ], B('ما تتذكره الدالة يضيع مع الصفحة. الحماية الحقيقية في الخادم.', 'What the function remembers goes with the page. Real protection is on the server.')),
    O(B('ما الذي يحدث في `const addVat = makeTax(15); addVat(100)`؟ رتّب:', 'What happens in `const addVat = makeTax(15); addVat(100)`? Put it in order.'), [
      B('تبدأ `makeTax` و`rate` هي 15', '`makeTax` begins with 15 as `rate`'),
      B('يولد السهم ويرى `rate`', 'the arrow is born, and sees `rate`'),
      B('تنتهي `makeTax` ويخرج السهم', '`makeTax` ends, and the arrow comes out'),
      B('يُنادى السهم بـ100', 'the arrow is called with 100'),
      B('يقرأ `rate` من حقيبته ويحسب', 'it reads `rate` from its bag, and works it out')
    ], B('انتهت الدالة الأولى، وبقي ما يحتاج إليه السهم.', 'The first function has ended, and what the arrow needs is still there.'))
  ]
};
