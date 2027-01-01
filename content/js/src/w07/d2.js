// JavaScript week 7, day 2 — reduce: a value that travels through the list, where it begins, a record that grows, when a loop is clearer, and the spread that makes a reduce slow.
// Checked 2027-01-02 on Node 24 and in Edge. The times were measured on one computer, and only their relation is used.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من قائمة إلى جواب واحد', 'From a list to one answer'),
  goal: B('تجمع وتعد وتجد الأكبر بـ`reduce`، وتختار البداية الصحيحة، وتبني سجلاً من قائمة بمرور واحد، وتعرف متى تكون الحلقة أوضح، وأين تختبئ حلقة بطيئة.',
        'Add, count and find the largest with `reduce`, choose the right start, build a record from a list in one go, and know when a loop is clearer, and where a slow loop hides.'),
  learn: [
    L(B('قائمة تدخل وقيمة واحدة تخرج', 'A list goes in, and one value comes out'),
      B('‏`filter` تعطي قائمة، و`map` تعطي قائمة. لكن هدى سألت: كم المجموع؟ رقم واحد.\n\nكتبته من قبل بحلقة: اسم يبدأ بصفر، ثم كل طلب يضيف إليه. ‏`reduce` هي هذه الحلقة بالضبط:\n\n```js\nconst total = orders.reduce((sum, order) => sum + order.total, 0);\n```\n\nفيها قطعتان:\n\n- **‏`0`** في الآخر: القيمة التي نبدأ بها.\n- **الدالة**: يصلها ما جمعناه حتى الآن، والعنصر الحالي. وما تعيده يصير «ما جمعناه» في الخطوة التالية.\n\nتخيّل دلواً يمر على صف من الناس. كل واحد يأخذ الدلو، ويضع فيه ما عنده، ويعطيه لمن بعده. ما يخرج من آخر الصف هو الجواب.\n\nتتبّعها على ورقة بثلاثة طلبات: 185 و92 و240.\n\n| الخطوة | `sum` | `order.total` | ما يخرج |\n|---|---|---|---|\n| 1 | 0 | 185 | 185 |\n| 2 | 185 | 92 | 277 |\n| 3 | 277 | 240 | 517 |\n\nإذا فهمت هذا الجدول فهمت `reduce`، ولا يوجد فيها أكثر من ذلك.',
        '`filter` gives a list, and `map` gives a list. But Huda asked: what is the total? That is one number.\n\nYou have written it before with a loop: a name that begins at zero, and each order adds to it. `reduce` is exactly this loop:\n\n```js\nconst total = orders.reduce((sum, order) => sum + order.total, 0);\n```\n\nIt has two parts:\n\n- **The `0`** at the end: the value with which we begin.\n- **The function**: it gets what we have so far, and the element of now. What it gives back becomes “what we have so far” in the next step.\n\nThink of a bucket that goes along a row of people. Each one takes the bucket, puts in what they have, and hands it to the next. What comes out at the end of the row is the answer.\n\nFollow it on paper with three orders: 185, 92 and 240.\n\n| The step | `sum` | `order.total` | What comes out |\n|---|---|---|---|\n| 1 | 0 | 185 | 185 |\n| 2 | 185 | 92 | 277 |\n| 3 | 277 | 240 | 517 |\n\nWhen you understand this table you understand `reduce`, and there is nothing more in it.'),
      `const orders = [
  { id: 7, total: 185 },
  { id: 8, total: 92 },
  { id: 9, total: 240 },
];

const total = orders.reduce((sum, order) => sum + order.total, 0);
console.log("total:", total);

orders.reduce((sum, order, i) => {
  console.log(\`step \${i + 1}: \${sum} + \${order.total} = \${sum + order.total}\`);
  return sum + order.total;
}, 0);

const broken = orders.reduce((sum, order) => { sum + order.total; }, 0);
console.log("without a return:", broken);

let sum = 0;
for (const order of orders) sum += order.total;
console.log("the loop:", sum);`,
      B('دالة بقوسين بلا `return` تعيد `undefined`، فيصير الدلو `undefined` في الخطوة الثانية. النتيجة `undefined` أو `NaN` في التقرير. في `reduce` كل طريق داخل الدالة يجب أن يعيد الدلو، حتى حين لا تضيف شيئاً.', 'A function with braces and no `return` gives back `undefined`, so in the second step the bucket is `undefined`. The report shows `undefined` or `NaN`. In a `reduce` each way through the function has to give back the bucket, even when it adds nothing.'), { run: 'js' }),
    L(B('البداية تقرر كل شيء', 'The start decides everything'),
      B('القيمة الأخيرة تبدو صغيرة، وتُنسى. وإذا نُسيت أخذت `reduce` **أول عنصر** بداية، وبدأت من الثاني.\n\nمع قائمة أرقام يعمل ذلك: `[5, 3].reduce((a, b) => a + b)` هي 8. لكن:\n\n- مع سجلات، أول عنصر **سجل**، فتجمع سجلاً ورقماً: `"[object Object]92"`.\n- مع قائمة فارغة لا يوجد أول: `TypeError: Reduce of empty array with no initial value`. ويوم الجمعة بلا طلبات يأتي كل أسبوع!\n\n**القاعدة: اكتب البداية دائماً.** واختر لها جواب القائمة الفارغة:\n\n| تريد | تبدأ من |\n|---|---|\n| مجموعاً | `0` |\n| ضرباً | `1` |\n| نصاً | `""` |\n| الأكبر | `null`، وتسأل عنه |\n| سجلاً | `{}` |\n\nالأكبر يحتاج إلى انتباه. من بدأ من `0` يخطئ إذا كانت كل الأرقام سالبة، كأيام الخسارة. ومن بدأ من `null` يستطيع أن يقول «لا يوجد».\n\n``(best, o) => best === null || o.total > best.total ? o : best``\n\nوعند التساوي؟ ‏`>` تبقي الأول، و`>=` تأخذ الأخير. قرار، فاسأل عنه.',
        'The last value looks small, and is forgotten. When it is, `reduce` takes **the first element** as the start, and begins with the second.\n\nWith a list of numbers that works: `[5, 3].reduce((a, b) => a + b)` is 8. But:\n\n- With records the first element is **a record**, so you add a record and a number: `"[object Object]92"`.\n- In an empty list there is no first one: `TypeError: Reduce of empty array with no initial value`. And a day without orders does come!\n\n**The rule: always write the start.** And choose for it the answer for an empty list:\n\n| You want | You begin with |\n|---|---|\n| a sum | `0` |\n| a product | `1` |\n| a text | `""` |\n| the largest | `null`, and you ask about it |\n| a record | `{}` |\n\nThe largest needs care. Whoever begins with `0` is wrong when all the numbers are below zero, as on days of loss. Whoever begins with `null` can say “there is none”.\n\n``(best, o) => best === null || o.total > best.total ? o : best``\n\nAnd for equal ones? `>` keeps the first, and `>=` takes the last. That is a decision, so ask about it.'),
      `const orders = [{ id: 7, total: 185 }, { id: 8, total: 92 }];
console.log("no start:", orders.reduce((sum, o) => sum + o.total));
console.log("with 0:  ", orders.reduce((sum, o) => sum + o.total, 0));

const friday = [];
console.log("an empty day:", friday.reduce((sum, o) => sum + o.total, 0));

const largest = list => list.reduce((best, o) => best === null || o.total > best.total ? o : best, null);
console.log(largest(orders), largest(friday));

const profit = [-120, -40, -300];
console.log("best day, from 0:", profit.reduce((best, n) => n > best ? n : best, 0));
console.log("best day, from null:", profit.reduce((best, n) => best === null || n > best ? n : best, null));

friday.reduce((sum, o) => sum + o.total);`,
      B('تقرير بلا بداية يعمل أسابيع، ثم يتوقف في أول يوم بلا طلبات، وفي الليل، ولا أحد عنده. جرّب كل `reduce` على `[]` قبل أن تنتقل.', 'A report without a start works for weeks, and then stops on the first day without orders, at night, with nobody there. Try each `reduce` on `[]` before you go on.'), { run: 'js', err: 1 }),
    L(B('الدلو سجل', 'The bucket is a record'),
      B('الدلو لا يجب أن يكون رقماً. سؤال هدى التالي: كم طلباً لكل مدينة؟ الجواب سجل: المفتاح مدينة والقيمة عدد.\n\n```js\nconst count = orders.reduce((byCity, order) => {\n  byCity[order.city] = (byCity[order.city] ?? 0) + 1;\n  return byCity;\n}, {});\n```\n\nالسطر الأوسط تعرفه من الأسبوع الثالث: إن لم توجد المدينة فابدأ من صفر. والسطر الذي بعده هو الذي يُنسى: **أعد الدلو.**\n\nلاحظ أننا نغيّر `byCity` في مكانه. ألم نقل: لا تلمس ما أُعير لك؟ هذا السجل ليس معاراً! ولد هنا، في `{}`، ولا يراه أحد قبل أن ينتهي. تغيير ما صنعته بنفسك آمن.\n\nوقد يكون في الدلو أكثر من جواب: العدد والمجموع والأكبر معاً، بمرور واحد.\n\n```js\n{ count: 0, sum: 0, largest: null }\n```\n\nمن هذا الدلو تخرج أربعة أرقام في التقرير، ومنها المتوسط: المجموع على العدد، بعد أن تسأل هل العدد صفر.',
        'The bucket does not have to be a number. Huda\'s next question: how many orders has each city? The answer is a record, in which the key is a city and the value a number.\n\n```js\nconst count = orders.reduce((byCity, order) => {\n  byCity[order.city] = (byCity[order.city] ?? 0) + 1;\n  return byCity;\n}, {});\n```\n\nYou know the middle line from week 3: when the city is not there, begin with zero. And the line after it is the one that gets forgotten: **give back the bucket.**\n\nNotice that we change `byCity` in its place. Did we not say “do not touch what was lent to you”? This record was not lent! It was born here, in the `{}`, and nobody sees it before the end. It is safe to change what you made yourself.\n\nThere can be more than one answer in the bucket: the number, the sum and the largest together, going over the list once.\n\n```js\n{ count: 0, sum: 0, largest: null }\n```\n\nFour numbers of the report come out of this bucket. One of them is the average: the sum divided by the count, after you ask whether the count is zero.'),
      `const orders = [
  { id: 7, city: "RYD", total: 185 },
  { id: 8, city: "JED", total: 92 },
  { id: 9, city: "RYD", total: 240 },
  { id: 10, city: "DMM", total: 310 },
];
const count = orders.reduce((byCity, order) => {
  byCity[order.city] = (byCity[order.city] ?? 0) + 1;
  return byCity;
}, {});
console.log(count);

const day = orders.reduce((d, o) => {
  d.count += 1;
  d.sum += o.total;
  if (d.largest === null || o.total > d.largest.total) d.largest = o;
  return d;
}, { count: 0, sum: 0, largest: null });
console.log(day.count, day.sum, "largest #" + day.largest.id, "average", day.count === 0 ? "-" : day.sum / day.count);

const start = { count: 0 };
const add = list => list.reduce((d, o) => { d.count += 1; return d; }, start);
console.log(add(orders).count, add(orders).count);`,
      B('آخر سطرين: البداية كُتبت **خارج** الدالة، فتقاسمها النداءان وصار الثاني 8. اكتب `{}` أو `{ count: 0 }` داخل `reduce` نفسها، فيولد دلو جديد في كل مرة.', 'The last two lines: the start was written **outside** the function, so both calls share it, and the second gives 8. Write the `{}` or `{ count: 0 }` in the `reduce` itself, so that a new bucket is born each time.'), { run: 'js' }),
    L(B('متى لا تستعملها؟', 'When do you not use it?'),
      B('بـ`reduce` تستطيع أن تكتب `filter` و`map` و`find`، وكل شيء. وهذا فخها: كل شيء يمكن، وليس كل شيء يُقرأ.\n\nانظر إلى سؤال واحد بثلاثة أشكال: مجموع الطلبات المدفوعة في الرياض.\n\n1. ‏`reduce` واحدة، وفيها شرط داخل سهم، وفي الآخر `: sum`.\n2. ‏`filter` ثم `reduce` قصيرة للجمع.\n3. حلقة من أربعة أسطر.\n\nالثاني يُقرأ كجملة. والثالث يفهمه من تعلّم البرمجة قبل أسبوعين. والأول يحتاج إلى قلم.\n\n**قاعدة عملية:**\n\n- مجموع أو أكبر أو عدد: `reduce`، في سطر. وضعها في دالة لها اسم: `sumOf(list, o => o.total)`، فلا يراها أحد مرة أخرى.\n- أكثر من ثلاثة أسطر داخلها: اكتب حلقة `for…of`. لا أحد يخجل من حلقة.\n- تريد التوقف في الوسط: حلقة، أو `find`. ‏`reduce` تمر على الجميع دائماً.\n\nمن يقرأ كودك لا يعطيك نقاطاً على الذكاء. يريد أن يجد الخطأ في الثالثة صباحاً.',
        'With `reduce` you can write `filter`, `map`, `find`, and everything else. That is its trap: everything is possible, and not everything can be read.\n\nLook at one question in three forms: the sum of the paid orders in Riyadh.\n\n1. One `reduce`, with a condition inside an arrow, and `: sum` at its end.\n2. A `filter`, and then a short `reduce` that adds.\n3. A loop of four lines.\n\nThe second reads like a sentence. The third is understood by somebody who began to learn two weeks ago. The first needs a pencil.\n\n**A rule for work:**\n\n- A sum, a largest or a count: `reduce`, in one line. And put it into a function with a name, `sumOf(list, o => o.total)`, so that nobody has to see it again.\n- More than three lines in it: write a `for…of` loop. Nobody is ashamed of a loop.\n- You want to stop in the middle: a loop, or `find`. `reduce` always goes over everybody.\n\nWhoever reads your code gives you no points for being clever. They want to find the mistake at three in the morning.'),
      `const orders = [
  { city: "RYD", total: 185, paid: true },
  { city: "JED", total: 92, paid: true },
  { city: "RYD", total: 240, paid: false },
  { city: "RYD", total: 60, paid: true },
];

const a = orders.reduce((s, o) => o.city === "RYD" && o.paid ? s + o.total : s, 0);

const sumOf = (list, amountOf) => list.reduce((sum, item) => sum + amountOf(item), 0);
const b = sumOf(orders.filter(o => o.city === "RYD" && o.paid), o => o.total);

let c = 0;
for (const o of orders) {
  if (o.city === "RYD" && o.paid) c += o.total;
}
console.log(a, b, c);

const prices = [4.35, 1.1, 2.2];
console.log(sumOf(prices, p => p), "|", sumOf(prices, p => Math.round(p * 100)) / 100);`,
      B('‏`4.35 + 1.1 + 2.2` لا تعطي 7.65 تماماً. ثلاثة أسعار فقط! والجمع الطويل يجمع الأخطاء الصغيرة أيضاً. اجمع بالهللات واقسم مرة واحدة في الآخر، مهما كان شكل الجمع.', '`4.35 + 1.1 + 2.2` does not give exactly 7.65, and that is only three prices! A long sum collects the small errors too. Add in halalas and divide once at the end, in whatever form you add.'), { run: 'js' }),
    L(B('الحلقة المخفية', 'The hidden loop'),
      B('ستجد هذا الشكل في كثير من الشروح، ويبدو أنيقاً:\n\n```js\nlist.reduce((all, o) => ({ ...all, [o.id]: o.total }), {})\n```\n\nيعمل. جرّبه المبرمج على عشرين طلباً. ثم جاء ملف السنة، فوقف التقرير دقائق.\n\nما السبب؟ النقاط الثلاث **تنسخ كل ما في السجل**. في الخطوة 1000 تنسخ 999 خانة لتضيف واحدة. في الخطوة 4000 تنسخ 3999. هي حلقة داخل حلقة، لكنك لا ترى الثانية!\n\nقسناه على جهازنا، بعدد الطلبات:\n\n| الطلبات | مع `...all` | مع `all[o.id] = …` |\n|---|---|---|\n| 1,000 | 126 جزءاً من ألف من الثانية | أقل من 1 |\n| 2,000 | 931 | أقل من 1 |\n| 4,000 | 3,259 | أقل من 1 |\n\nضاعفنا الطلبات، فزاد الوقت ثلاثة إلى سبعة أضعاف. والطريقة الثانية لا تكاد تشعر.\n\nأرقامك ستختلف، أما العلاقة فلا. **والدرس أوسع من `reduce`:** في كل حلقة اسأل: هل في الداخل شيء يمر على القائمة كلها؟ ‏`...`، و`find`، و`includes`، و`indexOf`، و`filter`. كل منها حلقة مخفية.',
        'You will find this form in many tutorials, and it looks elegant:\n\n```js\nlist.reduce((all, o) => ({ ...all, [o.id]: o.total }), {})\n```\n\nIt works. The programmer tried it on twenty orders. Then came the file of the year, and the report stood still for minutes.\n\nWhat is the reason? The three dots **copy all that is in the record**. In step 1,000 they copy 999 fields to add one. In step 4,000 they copy 3,999. It is a loop in a loop, only that you do not see the second one!\n\nWe measured it on our computer, by the number of orders:\n\n| Orders | with `...all` | with `all[o.id] = …` |\n|---|---|---|\n| 1,000 | 126 milliseconds | less than 1 |\n| 2,000 | 931 | less than 1 |\n| 4,000 | 3,259 | less than 1 |\n\nWe doubled the orders, and the time grew three to seven times. The second way hardly feels it.\n\nYour numbers will be different, and the relation will not. **And the lesson is wider than `reduce`:** in each loop ask whether something inside goes over the whole list. `...`, `find`, `includes`, `indexOf`, `filter`: each of them is a hidden loop.'),
      `const make = n => Array.from({ length: n }, (_, i) => ({ id: "C" + i, total: i % 300 }));
const time = work => {
  const from = performance.now();
  work();
  return performance.now() - from;
};
const withSpread = list => list.reduce((all, o) => ({ ...all, [o.id]: o.total }), {});
const inPlace = list => list.reduce((all, o) => { all[o.id] = o.total; return all; }, {});

const small = make(500), large = make(1500);
console.log("the same answer:", Object.keys(withSpread(small)).length === Object.keys(inPlace(small)).length);

const slow = time(() => withSpread(large));
const fast = time(() => inPlace(large));
console.log("in place is faster:", fast < slow);
console.log("more than 20 times:", slow > fast * 20);`,
      B('«يعمل عندي» قيلت عن عشرين سطراً. جرّب برنامجك مرة بعشرة أضعاف أكبر ملف تتوقعه. إذا زاد الوقت عشرة أضعاف فأنت بخير، وإذا زاد مئة فابحث عن الحلقة المخفية.', '“It works for me” was said about twenty lines. Once, try your program with ten times the largest file that you expect. If the time grows ten times you are fine, and if it grows a hundred times, look for the hidden loop.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف طلباً رابعاً بمبلغ 60، واكتب على ورقة ما ستطبعه الخطوات قبل التشغيل.', 'In the first example add a fourth order of 60, and write on paper what the steps will print before you run it.', '‏`step 4: 517 + 60 = 577`', '`step 4: 517 + 60 = 577`'),
    P('في المثال الثاني غيّر `>` إلى `>=`، وأضف طلباً ثانياً بمبلغ 185. من يخرج؟', 'In the second example change `>` to `>=`, and add a second order of 185. Which one comes out?', 'الأخير بدل الأول.', 'The last one, in place of the first.'),
    P('في المثال الثالث اجعل السجل مجموع كل مدينة بدل عددها.', 'In the third example turn the record into the sum of each city, in place of the count.', '‏`+ order.total` بدل `+ 1`، فتصير الرياض 425.', '`+ order.total` in place of `+ 1`, and Riyadh becomes 425.'),
    P('في المثال الثالث انقل `{ count: 0 }` إلى داخل `reduce`.', 'In the third example move the `{ count: 0 }` into the `reduce`.', 'يطبع السطر الأخير `4 4`.', 'The last line prints `4 4`.'),
    P('في المثال الرابع استعمل `sumOf` لتجد عدد طلبات الرياض بلا `length`.', 'In the fourth example use `sumOf` to find how many orders Riyadh has, without `length`.', '‏`sumOf(orders, o => o.city === "RYD" ? 1 : 0)` تعطي 3.', '`sumOf(orders, o => o.city === "RYD" ? 1 : 0)` gives 3.'),
    P('في المثال الخامس اطبع `slow` و`fast`، ثم غيّر 1500 إلى 3000.', 'In the fifth example print `slow` and `fast`, and then change 1500 to 3000.', '‏`slow` تزيد عدة أضعاف، و`fast` تبقى أقل من بضعة أجزاء من الألف.', '`slow` grows several times, and `fast` stays below a few milliseconds.')
  ],
  drills: [
    D(B('اكتب `totalBags(orders)`: مجموع `bags`، وصفر لقائمة فارغة.', 'Write `totalBags(orders)`: the sum of `bags`, and zero for an empty list.'),
      `function totalBags(orders) {
  return orders.reduce((sum, o) => sum + o.bags);
}`,
      { test: `expect(totalBags([{ bags: 2 }, { bags: 1 }, { bags: 4 }]), 7, 'three orders')
expect(totalBags([]), 0, 'an empty list')` },
      [B('من أين تبدأ؟', 'With what does it begin?'), B('أضف `, 0` قبل القوس الأخير.', 'Add `, 0` before the last bracket.')],
      `function totalBags(orders) {
  return orders.reduce((sum, o) => sum + o.bags, 0);
}`),
    D(B('أصلح `cheapest(items)`: الأرخص سعراً، و`null` لقائمة فارغة.', 'Repair `cheapest(items)`: the one with the lowest price, and `null` for an empty list.'),
      `function cheapest(items) {
  return items.reduce((best, item) => item.price < best.price ? item : best, { price: 0 });
}`,
      { test: `expect(cheapest([{ n: 'a', price: 9 }, { n: 'b', price: 4 }]), { n: 'b', price: 4 }, 'two items')
expect(cheapest([]), null, 'no items')` },
      [B('لا شيء أرخص من صفر، فلا يفوز أحد.', 'Nothing is cheaper than zero, so nobody wins.'), B('ابدأ من `null` واسأل `best === null ||`.', 'Begin with `null`, and ask `best === null ||`.')],
      `function cheapest(items) {
  return items.reduce((best, item) => best === null || item.price < best.price ? item : best, null);
}`),
    D(B('اكتب `salesByCity(orders)`: سجل فيه مجموع `total` لكل مدينة.', 'Write `salesByCity(orders)`: a record with the sum of `total` for each city.'),
      `function salesByCity(orders) {
  return orders.reduce((all, o) => {
    all[o.city] += o.total;
  }, {});
}`,
      { test: `expect(salesByCity([{ city: 'RYD', total: 5 }, { city: 'JED', total: 2 }, { city: 'RYD', total: 1 }]), { RYD: 6, JED: 2 }, 'two cities')
expect(salesByCity([]), {}, 'no orders')` },
      [B('ينقص شيئان: البداية من صفر لمدينة جديدة، وإعادة الدلو.', 'Two things are missing: a start at zero for a new city, and giving back the bucket.'), B('‏`all[o.city] = (all[o.city] ?? 0) + o.total; return all;`', '`all[o.city] = (all[o.city] ?? 0) + o.total; return all;`')],
      `function salesByCity(orders) {
  return orders.reduce((all, o) => {
    all[o.city] = (all[o.city] ?? 0) + o.total;
    return all;
  }, {});
}`),
    D(B('اكتب `average(numbers)`: المتوسط، و`null` لقائمة فارغة.', 'Write `average(numbers)`: the average, and `null` for an empty list.'),
      `function average(numbers) {
  return numbers.reduce((a, b) => (a + b) / 2, 0);
}`,
      { test: `expect(average([2, 4, 9]), 5, '2, 4, 9')
expect(average([10]), 10, 'one number')
expect(average([]), null, 'no numbers')` },
      [B('القسمة مرة واحدة في الآخر، لا في كل خطوة.', 'Divide once at the end, and not in each step.'), B('اجمع أولاً، ثم اقسم على `numbers.length`.', 'Add first, and then divide by `numbers.length`.')],
      `function average(numbers) {
  if (numbers.length === 0) return null;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}`),
    D(B('هذه الدالة صحيحة لكنها بطيئة. اجعل 20,000 سعر تنتهي في لحظة.', 'This function is right, but slow. Make 20,000 prices end in a moment.'),
      `function priceById(items) {
  return items.reduce((all, item) => ({ ...all, [item.id]: item.price }), {});
}`,
      { test: `expect(priceById([{ id: 'HB', price: 92 }, { id: 'YG', price: 110 }]), { HB: 92, YG: 110 }, 'two items')
const many = Array.from({ length: 20000 }, (_, i) => ({ id: 'P' + i, price: i }))
expect(Object.keys(priceById(many)).length, 20000, 'twenty thousand')` },
      [B('النقاط الثلاث تنسخ كل شيء في كل خطوة.', 'The three dots copy everything in each step.'), B('ضع الخانة في السجل نفسه: `all[item.id] = item.price; return all;`', 'Put the field into the same record: `all[item.id] = item.price; return all;`')],
      `function priceById(items) {
  return items.reduce((all, item) => {
    all[item.id] = item.price;
    return all;
  }, {});
}`)
  ],
  code: [
    C(B('خمس دوال صغيرة تخفي `reduce`', 'Five small functions that hide the `reduce`'), `// sums.mjs    small functions with names: copy them into your own file, and nobody sees a reduce again
export const sumOf = (list, amountOf) => list.reduce((sum, item) => sum + amountOf(item), 0);
export const maxBy = (list, valueOf) => list.reduce((best, item) => best === null || valueOf(item) > valueOf(best) ? item : best, null);
export const minBy = (list, valueOf) => maxBy(list, item => -valueOf(item));
export const averageOf = (list, amountOf) => list.length === 0 ? null : sumOf(list, amountOf) / list.length;
export const countBy = (list, keyOf) => list.reduce((all, item) => {
  const key = keyOf(item);
  all[key] = (all[key] ?? 0) + 1;
  return all;
}, {});

const orders = [
  { id: 7, city: "RYD", halalas: 18500 },
  { id: 8, city: "JED", halalas: 9250 },
  { id: 9, city: "RYD", halalas: 24000 },
];
for (const list of [orders, []]) {
  console.log(sumOf(list, o => o.halalas) / 100, maxBy(list, o => o.halalas)?.id, minBy(list, o => o.halalas)?.id, averageOf(list, o => o.halalas), countBy(list, o => o.city));
}`, { node: 1 })
  ],
  words: [
    W('reduce', 'حوّل قائمة إلى قيمة واحدة', 'to turn a list into one value', 'Reduce the orders to their sum.'),
    W('initial value', 'القيمة التي يبدأ بها الحساب', 'the value with which a sum begins', 'Always write the initial value.'),
    W('aggregate', 'جمع أشياء كثيرة في رقم أو سجل واحد', 'to bring many things into one number or record', 'Aggregate the sales by city.'),
    W('bucket', 'وعاء تُجمع فيه الأشياء', 'a container in which things are collected', 'Each step gives back the bucket.'),
    W('hidden', 'موجود ولا يُرى', 'there, but not seen', 'The three dots are a hidden loop.'),
    W('measure', 'قاس', 'to find out how much, with a number', 'Measure it before you make it faster.')
  ],
  read: [
    R('MDN: Array.prototype.reduce()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce', 'ومنها قسم «متى لا تستعملها». اقرأه بعد درس اليوم.', 'It has a section on when not to use it. Read that after the lesson of today.'),
    R('javascript.info: Array methods', 'https://javascript.info/array-methods', 'ابحث فيها عن `reduce`، ففيها جدول الخطوات نفسه.', 'Look for `reduce` on it, it has the same table of steps.')
  ],
  challenge: B('خذ فاتورة مشتريات حقيقية، واكتبها قائمة سجلات: الاسم والعدد والسعر والنوع. احسب بـ`reduce`: المجموع، وأغلى سطر، والمجموع لكل نوع. هل يساوي مجموع الأنواع المجموع الكلي؟ وهل يساوي المكتوب على الورقة؟',
        'Take a real receipt, and write it as a list of records: the name, how many, the price and the kind. With `reduce` work out the total, the line that cost most, and the sum for each kind. Do the kinds together give the total? And is it the total on the paper?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [2, 3, 4];\nconsole.log(a.reduce((x, n) => x * n, 1), a.reduce((x, n) => x * n, 0));\n```', 'What does this code print?\n\n```js\nconst a = [2, 3, 4];\nconsole.log(a.reduce((x, n) => x * n, 1), a.reduce((x, n) => x * n, 0));\n```'), ['24 0'], B('الضرب يبدأ من 1، ومن بدأ من صفر بقي صفراً.', 'A product begins with 1. Whoever begins with zero stays at zero.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = ["a", "b", "c"];\nconsole.log(a.reduce((t, x) => x + t, ""));\n```', 'What does this code print?\n\n```js\nconst a = ["a", "b", "c"];\nconsole.log(a.reduce((t, x) => x + t, ""));\n```'), ['cba'], B('كل حرف يوضع **قبل** ما جُمع، فينقلب الترتيب.', 'Each letter is put **before** what is there, so the order is turned round.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst r = ["x", "y", "x"].reduce((all, k) => {\n  all[k] = (all[k] ?? 0) + 1;\n  return all;\n}, {});\nconsole.log(r.x, r.y, r.z);\n```', 'What does this code print?\n\n```js\nconst r = ["x", "y", "x"].reduce((all, k) => {\n  all[k] = (all[k] ?? 0) + 1;\n  return all;\n}, {});\nconsole.log(r.x, r.y, r.z);\n```'), ['2 1 undefined'], B('عدّ كل حرف، و`z` لم يأتِ قط فلا خانة له.', 'It counted each letter, and `z` never came, so it has no field.'), {}),
    Q(B('ما الذي يصير «ما جمعناه حتى الآن» في الخطوة التالية؟', 'What becomes “what we have so far” in the next step?'), [
      B('ما تعيده الدالة', 'what the function gives back'),
      B('العنصر الحالي', 'the element of now'),
      B('القيمة الأولى دائماً', 'the first value, each time'),
      B('القائمة كلها', 'the whole list')
    ], B('لهذا يضيع كل شيء إذا نسيت `return` في طريق واحد.', 'That is why all is lost when one way through it has no `return`.')),
    Q(B('تقرير يتوقف بـ`Reduce of empty array with no initial value`. ماذا حدث؟', 'A report stops with `Reduce of empty array with no initial value`. What happened?'), [
      B('يوم بلا طلبات، و`reduce` بلا بداية', 'a day without orders, and a `reduce` without a start'),
      B('طلب بلا مبلغ في وسط القائمة', 'an order without an amount in the middle of the list'),
      B('الدالة نسيت أن تعيد الدلو', 'the function forgot to give back the bucket'),
      B('القائمة أطول مما تحتمله الذاكرة', 'the list is longer than the memory can hold')
    ], B('بلا بداية تأخذ أول عنصر، ولا يوجد أول هنا.', 'Without a start it takes the first element, and here there is none.')),
    Q(B('أفضل يوم من أيام كلها خسارة خرج 0. ما السبب؟', 'The best of several days, all of them with a loss, came out as 0. Why?'), [
      B('البحث بدأ من 0', 'the search began with 0'),
      B('الأرقام السالبة لا تُقارن', 'numbers below zero can not be compared'),
      B('‏`>` بدل `>=`', 'a `>` in place of a `>=`'),
      B('القائمة فارغة', 'the list is empty')
    ], B('الصفر أكبر من كل خسارة، فلم يفز أي يوم حقيقي.', 'Zero is larger than any loss, so no real day won.')),
    Q(B('‏`reduce` فيها ثمانية أسطر وثلاثة شروط. ما الأفضل؟', 'A `reduce` has eight lines and three conditions. What is better?'), [
      B('حلقة `for…of` بأسماء واضحة', 'a `for…of` loop with clear names'),
      B('سهم أقصر في سطر واحد', 'a shorter arrow, in one line'),
      B('‏`reduce` داخل `reduce`', 'a `reduce` inside a `reduce`'),
      B('تعليق طويل فوقها', 'a long comment above it')
    ], B('الحلقة يقرؤها الجميع، وتستطيع أن توقفها.', 'Everybody can read a loop, and you can stop one.')),
    Q(B('لماذا `({ ...all, [k]: v })` بطيئة داخل `reduce`؟', 'Why is `({ ...all, [k]: v })` slow in a `reduce`?'), [
      B('تنسخ كل الخانات في كل خطوة', 'it copies all the fields in each step'),
      B('الأسهم أبطأ من `function`', 'arrows are slower than a `function`'),
      B('المفتاح بين `[ ]` يُحسب', 'the key in `[ ]` has to be worked out'),
      B('السجل لا يقبل مفاتيح كثيرة', 'a record does not take many keys')
    ], B('حلقة داخل حلقة: ضعف الطلبات أربعة أضعاف العمل تقريباً.', 'It is a loop in a loop: twice the orders is about four times the work.')),
    O(B('تتبّع `[5, 2].reduce((s, n) => s + n, 10)`. رتّب:', 'Follow `[5, 2].reduce((s, n) => s + n, 10)`. Put it in order.'), [
      B('الدلو 10', 'the bucket is 10'),
      B('تصل 5 ويخرج 15', '5 arrives, and 15 comes out'),
      B('تصل 2 ويخرج 17', '2 arrives, and 17 comes out'),
      B('تنتهي القائمة والجواب 17', 'the list ends, and the answer is 17')
    ], B('البداية أولاً، ثم كل عنصر يستلم ما خرج قبله.', 'The start comes first, and then each element gets what came out before it.'))
  ]
};
