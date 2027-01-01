// JavaScript week 3, day 5 — loops that answer questions: the largest and who it is, a loop inside a loop and what it costs, counting by name, following a loop with a pencil, and a table of cases that checks the code.
// Checked 2027-01-01 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حلقات تجيب عن أسئلة', 'Loops that answer questions'),
  goal: B('تجد الأكبر وصاحبه، وتعد كل نوع وحده، وتتبع حلقة خاطئة بقلم حتى ترى أين أخطأت، وتكتب جدولاً يختبر قواعدك كلها بضغطة واحدة.',
        'Find the largest and whose it is, count each kind by itself, follow a wrong loop with a pencil until you see where it went wrong, and write a table that tests all your rules at one press.'),
  learn: [
    L(B('من الأكبر؟', 'Which is the largest?'),
      B('تسأل هدى كل مساء: «ما أكبر طلب اليوم، ولمن؟»\n\nالشكل: احفظ **الأفضل حتى الآن**، وقارن به كل عنصر. إذا كان الجديد أكبر فخذ مكانه.\n\nوالسؤال الصعب: من أين تبدأ؟\n\n- **من صفر؟** تعمل مع المبيعات. ومع درجات حرارة تحت الصفر، أو أرباح كلها خسارة، تقول إن الأكبر 0، وهو ليس في القائمة!\n- **من أول عنصر؟** صحيح دائماً، إلا إذا كانت القائمة فارغة.\n- **من `null`؟** معناها «لا أحد بعد»، وتنفع مع الفارغة أيضاً: `if (best === null || total > best)`.\n\nوإذا أردت الاسم مع الرقم فاحفظ **الاثنين معاً** في الكتلة نفسها. من ينسى أحدهما يقول لهدى إن أكبر طلب لنور، وهو لسارة.\n\n**والمتساويان؟** مع `>` يبقى الأول، ومع `>=` يأخذه الأخير. اختر وأنت تعرف. هذا قرار حين تعطي جائزة!\n\nولأكبر رقم وحده يوجد جاهز: `Math.max(185, 240, 92)`. لا يقول لك لمن.',
        'Each evening Huda asks: “What was the largest order today, and whose was it?”\n\nThe form: keep **the best so far**, and compare each item with it. When the new one is larger, it takes the place.\n\nAnd the hard question: where do you begin?\n\n- **At zero?** It works for sales. With temperatures below zero, or a profit that is a loss each day, it says that the largest is 0, which is not in the list!\n- **At the first item?** Always right, except when the list is empty.\n- **At `null`?** It says “nobody yet”, and is good for an empty list too: `if (best === null || total > best)`.\n\nWhen you want the name with the number, keep **both together** in the same block. Whoever forgets one of them tells Huda that the largest order is from Noor, and it is from Sara.\n\n**And two that are equal?** With `>` the first one stays, and with `>=` the last one takes it. Choose, and know what you chose. When there is a prize, this is a decision!\n\nFor the largest number alone there is something ready: `Math.max(185, 240, 92)`. It does not tell you whose it is.'),
      `const names = ["Reem", "Fahad", "Maha", "Noor"];
const totals = [185, 310, 92, 310];
let best = null;
let bestName = "";
for (let i = 0; i < totals.length; i++) {
  if (best === null || totals[i] > best) {
    best = totals[i];
    bestName = names[i];
  }
}
console.log(best === null ? "No orders today." : \`\${bestName}: \${best} SAR\`);

let warmest = 0;
for (const t of [-7, -3, -12]) {
  if (t > warmest) warmest = t;
}
console.log("Warmest:", warmest, "- but no day was 0");`,
      B('قائمتان متوازيتان، أسماء ومبالغ، خطر: احذف اسماً من الأولى فيصير كل مبلغ لشخص آخر. في الأسبوع القادم يصير كل طلب شيئاً واحداً فيه اسمه ومبلغه.', 'Two lists side by side, names and amounts, are a danger: take one name out of the first, and each amount belongs to somebody else. Next week each order becomes one thing, with its name and its amount.'), { run: 'js' }),
    L(B('حلقة داخل حلقة', 'A loop inside a loop'),
      B('ثلاثة فروع، ولكل فرع مبيعات أربعة أيام. الحلقة الخارجية تمر على الفروع، والداخلية على أيام **هذا الفرع**.\n\nالداخلية تدور **كاملة** في كل دورة من الخارجية، كعقرب الدقائق مع عقرب الساعات. ثلاثة في أربعة: اثنتا عشرة دورة.\n\n**أين تضع المجموع؟** هنا يظهر فهمك للنطاق:\n\n- مجموع كل فرع: يبدأ من صفر **داخل الخارجية وقبل الداخلية**.\n- مجموع الكل: يبدأ **قبل الاثنتين**.\n\nانقل الأول سطراً إلى أعلى، فيأخذ الفرع الثاني مبيعات الأول أيضاً.\n\nو`break` في الداخلية تخرج منها وحدها. الخارجية تكمل.\n\n**والثمن:** الدورات تُضرب. مقارنة 300 طلب بـ300 هي 90 ألف دورة، وتمر في لحظة. و30 ألفاً بـ30 ألفاً هي 900 مليون، وتنتظر ثواني طويلة. في الأسبوع 7 تتعلم كيف يحل جدول محل الحلقة الداخلية.',
        'There are three branches, each with the sales of four days. The outer loop goes over the branches, and the inner one over the days **of this branch**.\n\nThe inner loop runs **in full** in each round of the outer one, like the minute hand with the hour hand. Three times four: twelve rounds.\n\n**Where do you put the sum?** Here your understanding of scope shows:\n\n- The sum of each branch begins at zero **inside the outer loop and before the inner one**.\n- The sum of all begins **before both**.\n\nMove the first one a line up, and the second branch gets the sales of the first as well.\n\nA `break` in the inner loop only leaves that one. The outer one goes on.\n\n**And the price:** the rounds are multiplied. Comparing 300 orders with 300 makes 90 thousand rounds, which pass in a moment. 30 thousand with 30 thousand makes 900 million, and you wait for long seconds. In week 7 you learn how a table takes the place of the inner loop.'),
      `const branches = ["Olaya", "Malqa", "Airport"];
const sales = [
  [900, 1100, 700, 1300],
  [400, 380, 500, 620],
  [1500, 1450, 1600, 1550],
];
let all = 0;
let rounds = 0;
for (let b = 0; b < branches.length; b++) {
  let sum = 0;
  for (const day of sales[b]) {
    sum += day;
    rounds += 1;
  }
  all += sum;
  console.log(branches[b].padEnd(10) + String(sum).padStart(6));
}
console.log("All".padEnd(10) + String(all).padStart(6), \`in \${rounds} rounds\`);`,
      B('استعمال `i` في الحلقتين مسموح لأن لكل كتلة نطاقها، وهو يربك من يقرأ. سمّ كل واحد باسم ما يعدّه: `b` للفرع، أو أفضل: `branch`.', 'You may use `i` in both loops, as each block has its own scope, and it confuses the reader. Name each after what it counts: `b` for the branch, or better: `branch`.'), { run: 'js' }),
    L(B('عُدّ حسب الاسم', 'Count by name'),
      B('«كم طلباً من كل مدينة؟» لا تعرف المدن مسبقاً. قد تظهر غداً مدينة جديدة. فلا تكتب عدّاداً لكل واحدة.\n\nابدأ بجدول **فارغ**: `const counts = {};` ثم املأه وأنت تمر. الكتابة في الجدول كالقراءة منه، وعلى يسار `=`:\n\n`counts[city] = (counts[city] ?? 0) + 1;`\n\nاقرأ السطر من اليمين: كم كان لهذه المدينة؟ إذا لم تظهر بعد فصفر. زد واحداً. وضع الناتج مكانه.\n\nبلا `?? 0` تحصل في أول مرة على `undefined + 1`، أي `NaN`. ويبقى `NaN` مهما أضفت.\n\n**وكيف تمر على جدول؟** `Object.keys(counts)` تعطيك قائمة المفاتيح، وتمر عليها بـ`for…of`.\n\nوبدل 1 ضع المبلغ، فتأخذ **مبيعات** كل مدينة. الشكل نفسه، وهو نصف كل التقارير في العالم.\n\nولاحظ: `counts` ثابت بـ`const` ومع ذلك تغيّر ما فيه. الثابت هو الاسم، لا ما في داخل الجدول. الأسبوع القادم يشرح هذا.',
        '“How many orders came from each city?” You do not know the cities before. A new one may show up tomorrow. So do not write one counter for each.\n\nBegin with an **empty** table: `const counts = {};`, and fill it as you go. Writing into a table looks like reading from it, and stands to the left of the `=`:\n\n`counts[city] = (counts[city] ?? 0) + 1;`\n\nRead the line from the right: how many did this city have? Zero, if it has not been seen yet. Add one. And put the result in its place.\n\nWithout the `?? 0` the first time gives `undefined + 1`, which is `NaN`. And it stays `NaN`, whatever you add.\n\n**And how do you go over a table?** `Object.keys(counts)` gives you the list of its keys, and you go over them with `for…of`.\n\nPut the amount in place of the 1, and you get **the sales** of each city. It is the same form, and it is half of all the reports in the world.\n\nAnd look: `counts` is a `const`, and still you change what is in it. What is fixed is the name, and not what is inside the table. Next week explains this.'),
      `const cities = ["RYD", "JED", "RYD", "DMM", "RYD", "JED"];
const totals = [185, 240, 92, 310, 60, 100];
const counts = {};
const sales = {};
for (let i = 0; i < cities.length; i++) {
  const city = cities[i];
  counts[city] = (counts[city] ?? 0) + 1;
  sales[city] = (sales[city] ?? 0) + totals[i];
}
console.log(counts);
for (const city of Object.keys(sales)) {
  const word = counts[city] === 1 ? "order" : "orders";
  console.log(\`\${city}: \${counts[city]} \${word}, \${sales[city]} SAR\`);
}`,
      B('‏`JED` و`jed` و`JED ` ثلاث مدن في هذا الجدول، ولكل واحدة عدد صغير. نظّف المفتاح قبل أن تعدّ، وإلا فالمجموع صحيح والتوزيع كله خطأ.', '`JED`, `jed` and `JED ` are three cities in this table, each with a small count. Clean the key before you count, or the sum is right and the way it is split is all wrong.'), { run: 'js' }),
    L(B('اتبعها بقلم', 'Follow it with a pencil'),
      B('الحلقة تعطي رقماً خاطئاً، ولا رسالة. لا تغيّر شيئاً بعد! من يجرّب `<=` ثم `<` ثم `i = 1` حتى «تضبط» لا يعرف لماذا ضبطت، وغداً تنكسر.\n\nارسم جدولاً على ورقة: عمود لكل اسم، وسطر لكل دورة.\n\n| `i` | `totals[i]` | `sum` بعدها |\n|---|---|---|\n| 0 | 185 | 185 |\n| 1 | 240 | 425 |\n| 2 | 92 | 517 |\n\nامشِ كما يمشي الحاسوب، سطراً سطراً، واكتب ما يحدث **فعلاً** لا ما أردته. ثلاث دورات تكفي، مع أول واحدة وآخرها.\n\nثم اجعل الحاسوب يرسم الجدول نفسه: سطر `console.log` في آخر الكتلة فيه كل الأسماء بين `{ }`، فتظهر القيم بأسمائها. وقارنه بورقتك. أول سطر يختلفان فيه هو مكان الخطأ.\n\nفي المثال يجب أن يكون مجموع الطلبات **المدفوعة** 277. اقرأ الناتج وابحث عن أول سطر غريب قبل أن تقرأ الفخ.',
        'The loop gives a wrong number, and no message. Do not change anything yet! Whoever tries `<=`, then `<`, then `i = 1` until it “fits” does not know why it fits, and tomorrow it breaks.\n\nDraw a table on paper: a column for each name, and a row for each round.\n\n| `i` | `totals[i]` | `sum` after it |\n|---|---|---|\n| 0 | 185 | 185 |\n| 1 | 240 | 425 |\n| 2 | 92 | 517 |\n\nWalk as the computer does, line by line, and write what **does** happen, and not what you wanted. Three rounds are enough, with the first and the last among them.\n\nThen let the computer draw the same table: a `console.log` at the end of the block, with all the names between `{ }`, so the values show with their names. Compare it with your paper. The first row where they differ is the place of the mistake.\n\nIn the example the sum of the **paid** orders should be 277. Read the output, and look for the first strange row before you read the trap.'),
      `const totals = [185, 240, 92];
const paid = ["yes", "no", "yes"];
let sum = 0;
for (let i = 0; i < totals.length; i++) {
  if (paid[i]) {
    sum += totals[i];
  }
  console.log({ i, total: totals[i], paid: paid[i], sum });
}
console.log("Paid:", sum, "- should be 277");`,
      B('السطر الثاني: `paid` هي `no` والمجموع كبر. النص `"no"` ليس فارغاً، فهو «نعم» عند `if`! السؤال الصحيح: `paid[i] === "yes"`.', 'The second row: `paid` is `no`, and the sum grew. The text `"no"` is not empty, so for `if` it counts as yes! The right question is `paid[i] === "yes"`.'), { run: 'js' }),
    L(B('الجدول الذي يختبر الكود', 'The table that tests the code'),
      B('في اليوم الأول رسمت جدول حالات للرسوم. جرّبته بيدك صفاً صفاً. وكلما غيّرت القاعدة عدت وجرّبت خمس مرات، أو لم تجرّب!\n\nالآن عندك حلقة. اكتب الجدول **في الكود**: كل صف قائمة صغيرة، وآخر قيمة فيه هي الجواب المنتظر:\n\n`[200, true, false, 40]` أي: مجموع 200، ومدينة بعيدة، وليس مميزاً، والرسوم 40.\n\nوالحلقة تأخذ كل صف، وتحسب، وتقارن، ولا تتكلم إلا إذا اختلفا. ثم تقول كم صفاً صحّ.\n\nهذا ما فعلته ملفات `check.mjs` في الأسبوعين الماضيين، وما يفعله كل فريق يكتب برامج. اسمه **اختبار**.\n\n**ثلاثة صفوف لا تنساها:** الحد تماماً (200)، وواحد قبله (199)، واجتماع قاعدتين (بعيدة ومميز).\n\nوجرّب أن **تكسر** الكود عمداً: بدّل `>=` بـ`>`. هل صرخ الجدول؟ اختبار لم تره يفشل مرة لا تعرف هل يعمل.',
        'On day 1 you drew a table of cases for the fee. You tried it by hand, row by row. And each time the rule changed you tried five times again, or you did not try!\n\nNow you have a loop. Write the table **in the code**: each row is a small list, and its last value is the answer that you expect:\n\n`[200, true, false, 40]` says: a total of 200, a far city, no VIP, and a fee of 40.\n\nThe loop takes each row, works it out, compares, and only speaks when the two differ. Then it says how many rows are right.\n\nThis is what the `check.mjs` files did in the last two weeks, and what every team does that writes programs. It is called **a test**.\n\n**Three rows not to forget:** exactly the limit (200), one before it (199), and two rules together (far and VIP).\n\nAnd **break** the code on purpose: replace `>=` with `>`. Did the table complain? When you have never seen a test fail, you do not know whether it works.'),
      `const rows = [            // total, far, vip, the fee that we expect
  [199, false, false, 25],
  [200, false, false, 0],
  [199, true, false, 40],
  [200, true, false, 40],
  [50, true, true, 0],
];
let right = 0;
for (const row of rows) {
  const total = row[0];
  const isFar = row[1];
  const isVip = row[2];
  let fee = 25;
  if (isVip) {
    fee = 0;
  } else if (total >= 200) {      // asked too early
    fee = 0;
  } else if (isFar) {
    fee = 40;
  }
  if (fee === row[3]) {
    right += 1;
  } else {
    console.log("Wrong:", { total, isFar, isVip, fee, expected: row[3] });
  }
}
console.log(\`\${right} of \${rows.length} right\`);`,
      B('لا تملأ عمود الجواب بنسخ ما يطبعه الكود! عندها يوافق الاختبار على الخطأ إلى الأبد. الجواب يأتي من هدى، أو من ورقة وقلم.', 'Do not fill the column with the answers by copying what the code prints! Then the test agrees with the mistake for ever. The answer comes from Huda, or from paper and a pencil.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول بدّل `>` بـ`>=`.', 'In the first example replace `>` with `>=`.', '‏`Noor: 310 SAR` بدل `Fahad`. الرقم نفسه، والفائز غيره.', '`Noor: 310 SAR`, and not `Fahad`. The number is the same, and the winner is another.'),
    P('في المثال نفسه أصلح `warmest` لتقول ‎-3.', 'In the same example repair `warmest`, so that it says -3.', 'ابدأ بـ`null` واسأل `warmest === null || t > warmest`.', 'Begin with `null`, and ask `warmest === null || t > warmest`.'),
    P('في مثال الفروع انقل `let sum = 0;` فوق الحلقة الخارجية.', 'In the example of the branches move `let sum = 0;` above the outer loop.', '‏`Olaya 4000` ثم `Malqa 5900` ثم `Airport 12000`: كل فرع أخذ ما قبله.', '`Olaya 4000`, `Malqa 5900`, `Airport 12000`: each branch took what came before it.'),
    P('في مثال العد احذف `?? 0` من السطر الأول.', 'In the example of the counting remove `?? 0` from the first line.', '‏`{ RYD: NaN, JED: NaN, DMM: NaN }`', '`{ RYD: NaN, JED: NaN, DMM: NaN }`'),
    P('في مثال القلم أصلح السؤال، واقرأ الأسطر الثلاثة.', 'In the example with the pencil repair the question, and read the three rows.', '‏`sum` في السطر الثاني يبقى 185، والأخير `Paid: 277`.', 'In the second row `sum` stays 185, and the last line says `Paid: 277`.'),
    P('في المثال الأخير أصلح ترتيب السؤالين حتى ترى `5 of 5 right`. ثم أضف صفاً سادساً: مميز بمجموع 300 في مدينة قريبة.', 'In the last example put the two questions in the right order, until you see `5 of 5 right`. Then add a sixth row: a VIP with a total of 300 in a near city.', '‏`6 of 6 right`، والصف الجديد `[300, false, true, 0]`.', '`6 of 6 right`, and the new row is `[300, false, true, 0]`.')
  ],
  drills: [
    D(B('ضع في `min` أصغر سعر في القائمة.', 'Put the lowest price in the list into `min`.'),
      `const prices = [92, 45, 110, 60];
let min = 0;
for (const price of prices) {
  if (price < min) {
    min = price;
  }
}`,
      { test: `expect(min, 45, 'lowest price')` },
      [B('لا يوجد سعر أصغر من صفر، فلا يتغير شيء.', 'No price is below zero, so nothing changes.'), B('ابدأ بـ`null`، واسأل `min === null || price < min`.', 'Begin with `null`, and ask `min === null || price < min`.')],
      `const prices = [92, 45, 110, 60];
let min = null;
for (const price of prices) {
  if (min === null || price < min) {
    min = price;
  }
}`),
    D(B('عُدّ كم مرة ظهر كل منتج، في الجدول `counts`.', 'Count how often each product shows up, in the table `counts`.'),
      `const sold = ['house', 'mug', 'house', 'house'];
const counts = {};
for (const item of sold) {
  counts[item] = counts[item] + 1;
}`,
      { test: `expect(counts.house, 3, 'house')
expect(counts.mug, 1, 'mug')` },
      [B('في أول مرة القيمة `undefined`.', 'The first time the value is `undefined`.'), B('‏`(counts[item] ?? 0) + 1`', '`(counts[item] ?? 0) + 1`')],
      `const sold = ['house', 'mug', 'house', 'house'];
const counts = {};
for (const item of sold) {
  counts[item] = (counts[item] ?? 0) + 1;
}`),
    D(B('ضع في `sums` مجموع كل فرع: المتوقع `10` ثم `5`. الآن الثاني يأخذ الأول معه.', 'Put the sum of each branch into the text `sums`: it should be `10 5 `. Now the second takes the first with it.'),
      `const sales = [[4, 6], [2, 3]];
let sums = '';
let sum = 0;
for (const branch of sales) {
  for (const day of branch) {
    sum += day;
  }
  sums += sum + ' ';
}`,
      { test: `expect(sums.trim(), '10 5', 'sums')` },
      [B('متى يعود `sum` إلى الصفر؟', 'When does `sum` go back to zero?'), B('انقل `let sum = 0;` إلى أول سطر في الحلقة الخارجية.', 'Move `let sum = 0;` to the first line of the outer loop.')],
      `const sales = [[4, 6], [2, 3]];
let sums = '';
for (const branch of sales) {
  let sum = 0;
  for (const day of branch) {
    sum += day;
  }
  sums += sum + ' ';
}`),
    D(B('مجموع المدفوع يجب أن يكون 277. اتبع الحلقة بقلم ثم أصلحها.', 'The sum of what is paid should be 277. Follow the loop with a pencil, and then repair it.'),
      `const totals = [185, 240, 92];
const paid = ['yes', 'no', 'yes'];
let sum = 0;
for (let i = 0; i < totals.length; i++) {
  if (paid[i]) {
    sum += totals[i];
  }
}`,
      { test: `expect(sum, 277, 'paid')` },
      [B('هل النص `no` فارغ؟', 'Is the text `no` empty?'), B('‏`if (paid[i] === \'yes\')`', '`if (paid[i] === \'yes\')`')],
      `const totals = [185, 240, 92];
const paid = ['yes', 'no', 'yes'];
let sum = 0;
for (let i = 0; i < totals.length; i++) {
  if (paid[i] === 'yes') {
    sum += totals[i];
  }
}`),
    D(B('اطلب من الجدول أن يعد: ضع في `right` كم صفاً يوافق القاعدة «خصم 10 من 200». في كل صف: المجموع ثم الخصم المنتظر.', 'Let the table count: put into `right` how many rows agree with the rule “10 percent from 200”. Each row has the total and then the discount that is expected.'),
      `const rows = [[199, 0], [200, 10], [500, 15]];
let right = 0;
for (const row of rows) {
  const percent = row[0] > 200 ? 10 : 0;
  if (percent === row[1]) right += 1;
}`,
      { test: `expect(right, 2, 'rows that agree')` },
      [B('الصف الثالث لا يوافق، وهذا مقصود: القاعدة ناقصة. لكن الثاني يجب أن يوافق.', 'The third row does not agree, and that is intended: the rule is not complete. But the second should.'), B('الحد نفسه يدخل: `>=`.', 'The limit itself is included: `>=`.')],
      `const rows = [[199, 0], [200, 10], [500, 15]];
let right = 0;
for (const row of rows) {
  const percent = row[0] >= 200 ? 10 : 0;
  if (percent === row[1]) right += 1;
}`)
  ],
  code: [
    C(B('الأكثر مبيعاً من كلمات', 'The best seller, from words'), `// best.mjs    node best.mjs house mug house "filter " House
const counts = {};
for (const typed of process.argv.slice(2)) {
  const item = typed.trim().toLowerCase();
  if (item === "") continue;
  counts[item] = (counts[item] ?? 0) + 1;
}

let best = null;
for (const item of Object.keys(counts)) {
  console.log(item.padEnd(10), "#".repeat(counts[item]), counts[item]);
  if (best === null || counts[item] > counts[best]) {
    best = item;
  }
}
console.log(best === null ? "Nothing was sold." : \`Best seller: \${best}\`);`, { node: 1, args: ['house', 'mug', 'house', 'filter ', 'House'] })
  ],
  words: [
    W('maximum', 'أكبر قيمة في مجموعة', 'the largest value in a group', 'The maximum is 310.'),
    W('nested loop', 'حلقة داخل حلقة', 'a loop inside another loop', 'A nested loop multiplies the rounds.'),
    W('tally', 'عدّ كل نوع وحده', 'a count kept for each kind', 'The tally says: RYD 3, JED 2.'),
    W('trace table', 'جدول فيه قيمة كل اسم بعد كل دورة', 'a table with the value of each name after each round', 'The trace table shows where the sum went wrong.'),
    W('test case', 'مدخل ومعه الجواب المنتظر', 'an input together with the answer that you expect', '`[200, 0]` is a test case.'),
    W('edge case', 'حالة على الحد أو نادرة', 'a case at the limit, or a rare one', 'The empty list is an edge case.')
  ],
  read: [
    R('MDN: Object.keys()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys', 'كيف تأخذ مفاتيح جدول كقائمة.', 'How you take the keys of a table as a list.'),
    R('javascript.info: Objects', 'https://javascript.info/object', 'مقدمة للأسبوع 5: القراءة والكتابة بالقوسين المربعين.', 'An introduction to week 5: reading and writing with square brackets.')
  ],
  challenge: B('اكتب لاختبار كود من هذا الأسبوع جدولاً من ثمانية صفوف على الأقل، واطلب من شخص آخر أن يكتب الأجوبة المنتظرة من القاعدة المكتوبة، لا من الكود. شغّل الجدول. كل صف يختلف فيه الكود عن ذلك الشخص هو إما خطأ في الكود، وإما جملة غامضة في القاعدة. اكتب أيهما كان.',
        'For some code from this week write a table with at least eight rows, and ask somebody else to fill in the answers that they expect, from the written rule and not from the code. Run the table. Each row where the code and that person differ is either a mistake in the code, or a sentence in the rule that is not clear. Write down which of the two it was.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nfor (const a of [1, 2, 3]) {\n  for (const b of [1, 2]) {\n    n += 1;\n  }\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nfor (const a of [1, 2, 3]) {\n  for (const b of [1, 2]) {\n    n += 1;\n  }\n}\nconsole.log(n);\n```'), ['6'], B('الحلقة الداخلية دورتان، وتحدث كاملة ثلاث مرات.', 'The inner loop has two rounds, and runs in full three times.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst counts = {};\nfor (const x of ["a", "b", "a"]) {\n  counts[x] = (counts[x] ?? 0) + 1;\n}\nconsole.log(counts.a);\n```', 'What does this code print?\n\n```js\nconst counts = {};\nfor (const x of ["a", "b", "a"]) {\n  counts[x] = (counts[x] ?? 0) + 1;\n}\nconsole.log(counts.a);\n```'), ['2'], B('ظهرت `a` مرتين في القائمة: من صفر إلى 1 ثم إلى 2.', '`a` shows up twice: from zero to 1, and then to 2.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet best = 0;\nfor (const x of [-5, -2, -9]) {\n  if (x > best) best = x;\n}\nconsole.log(best);\n```', 'What does this code print?\n\n```js\nlet best = 0;\nfor (const x of [-5, -2, -9]) {\n  if (x > best) best = x;\n}\nconsole.log(best);\n```'), ['0'], B('لا رقم أكبر من الصفر الذي بدأت به. ابدأ بـ`null`.', 'No number is larger than the zero at which it began. Begin with `null`.'), {}),
    Q(B('تريد مجموع كل فرع وحده. أين `let sum = 0;`؟', 'You want a separate sum for each branch. Where does `let sum = 0;` go?'), [
      B('داخل الخارجية وقبل الداخلية', 'inside the outer loop, before the inner'),
      B('قبل الحلقتين معاً في أعلى الملف', 'before both of the loops, at the top'),
      B('في أول سطر من الحلقة الداخلية', 'on the first line of the inner loop'),
      B('بعد انتهاء الحلقتين وقبل الطباعة', 'after both loops, before the printing')
    ], B('يعود إلى الصفر مع كل فرع جديد، ولا يعود مع كل يوم.', 'It goes back to zero with each new branch, and not with each day.')),
    Q(B('الحلقة تعطي رقماً خاطئاً بلا رسالة. ما أول خطوة؟', 'A loop gives a wrong number, and no message. What is the first step?'), [
      B('أتبع ثلاث دورات بقلم وأقارن', 'follow three rounds on paper, and compare'),
      B('أبدّل `<` بـ`<=` وأشغّل مرة أخرى', 'replace `<` with `<=`, and run it again'),
      B('أكتب الحلقة من جديد بـ`while`', 'write the loop again, with a `while`'),
      B('أضيف الفرق إلى المجموع في الآخر', 'add the difference to the sum at the end')
    ], B('أول سطر يختلف فيه الورق عن الناتج هو مكان الخطأ. التجريب العشوائي يخفيه.', 'The first row where the paper and the output differ is the place of the mistake. Trying at random hides it.')),
    Q(B('‏`counts` فيها `RYD: 3` و`ryd: 1` و`RYD : 1`. ما الذي نُسي؟', '`counts` holds `RYD: 3`, `ryd: 1` and `RYD : 1`. What was forgotten?'), [
      B('تنظيف المفتاح قبل العد', 'cleaning the key before the count'),
      B('البداية من صفر بـ`?? 0`', 'beginning at zero with `?? 0`'),
      B('‏`break` بعد كل مدينة', 'a `break` after each city'),
      B('ترتيب المدن قبل الحلقة', 'sorting the cities before the loop')
    ], B('الجدول يقارن حرفاً بحرف. `trim` و`toUpperCase` قبل أن تعد.', 'The table compares letter by letter. Use `trim` and `toUpperCase` before you count.')),
    Q(B('من أين يأتي الجواب المنتظر في جدول الاختبار؟', 'Where does the expected answer in a test table come from?'), [
      B('من القاعدة، بيدي أو من هدى', 'from the rule, by hand or from Huda'),
      B('من ناتج الكود بعد أن يعمل', 'from the output, once the code runs'),
      B('من أقرب رقم يجعله ينجح', 'from the nearest number that passes'),
      B('من برنامج آخر كتبته أمس', 'from another program of yesterday')
    ], B('إذا نسخته من الكود فأنت تختبر أن الكود يساوي نفسه.', 'When you copy it from the code, you test that the code is equal to itself.')),
    Q(B('القاعدة: التوصيل مجاني من 200. أي ثلاثة صفوف تكشف أكثر الأخطاء؟', 'The rule: delivery is free from 200. Which three rows find the most mistakes?'), [
      '199, 200, 201',
      '100, 150, 180',
      '300, 400, 500',
      '1, 50, 1000'
    ], B('الأخطاء تسكن عند الحد: `>` بدل `>=`، أو رقم مختلف بواحد.', 'Mistakes live at the limit: `>` in place of `>=`, or a number that is off by one.')),
    O(B('تقرير: مبيعات كل مدينة. رتّب:', 'A report: the sales of each city. Put it in order.'), [
      B('ابدأ بجدول فارغ', 'begin with an empty table'),
      B('خذ الطلب التالي ونظّف مدينته', 'take the next order and clean its city'),
      B('أضف مبلغه إلى مدينته', 'add its amount to its city'),
      B('مرّ على مفاتيح الجدول', 'go over the keys of the table'),
      B('اطبع سطراً لكل مدينة', 'print a line for each city')
    ], B('حلقة تملأ الجدول، ثم حلقة أخرى تطبعه. لا تطبع داخل الأولى.', 'One loop fills the table, and then another prints it. Do not print inside the first.'))
  ]
};
