// JavaScript week 3, day 3 — doing it again: for…of, a sum and a counter that live outside, the counting for, the mistake of one, and building a text letter by letter.
// Checked 2027-01-01 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('افعل ذلك لكل طلب', 'Do it for each order'),
  goal: B('تكتب العمل مرة ويتكرر لكل عنصر، وتجمع وتعد وترشّح بالحلقة نفسها، وتعرف كيف تكتشف الدورة الناقصة.',
        'Write the work once and let it repeat for each item, add, count and filter with the same kind of loop, and know how to find a missing round.'),
  learn: [
    L(B('افعل هذا لكل واحد: `for…of`', 'Do this for each one: `for…of`'),
      B('عند هدى سبعة طلبات اليوم، وتريد سطراً لكل واحد. في الأسبوع الأول كنت ستكتب سبعة أسطر. وغداً الطلبات تسعة.\n\n**الحلقة** تكتب العمل مرة، والحاسوب يعيده لكل عنصر:\n\n`for (const total of totals) { ... }`\n\nتُقرأ: «لكل `total` من `totals`، افعل ما بين القوسين». في كل مرة يأخذ `total` العنصر التالي. وحين تنتهي القائمة يكمل البرنامج بعد `}`.\n\nالقائمة هنا قيم بين `[ ]` وبينها فواصل، واسمها **مصفوفة**. الأسبوع القادم كله لها. اليوم تكفيك هذه الكتابة.\n\nوالاسمان من اختيارك، وهناك عادة تريح القارئ: الجمع للقائمة والمفرد للواحد. `for (const order of orders)` جملة إنجليزية.\n\nولاحظ `const`: في كل دورة يولد اسم جديد، فلا يتغير القديم.',
        'Huda has seven orders today, and wants a line for each. In week 1 you would have written seven lines. And tomorrow there are nine orders.\n\n**A loop** writes the work once, and the computer repeats it for each item:\n\n`for (const total of totals) { ... }`\n\nIt reads: “for each `total` of `totals`, do what is between the braces”. Each time `total` takes the next item. When the list is over, the program goes on after the `}`.\n\nThe list here is values between `[ ]` with commas in between, and it is called **an array**. All of next week belongs to it. For today this way of writing is enough.\n\nYou choose both names, and there is a habit that helps the reader: the plural for the list, and the singular for the one. `for (const order of orders)` is an English sentence.\n\nAnd look at the `const`: each round a new name is born, so the old one does not change.'),
      `const totals = [185, 240, 92];
for (const total of totals) {
  const fee = total >= 200 ? 0 : 25;
  console.log(\`\${total} + \${fee} = \${total + fee}\`);
}
console.log("All done.");

for (const letter of "JED") {
  console.log(letter);
}`,
      B('‏`for…in` ليست `for…of`! مع قائمة تعطيك **الأماكن** كنصوص: `"0"` و`"1"`. فتجمع `"0" + 25` وتأخذ `025`. للقائمة والنص: `of` دائماً.', '`for…in` is not `for…of`! With a list it gives you **the places**, as text: `"0"` and `"1"`. Then you add `"0" + 25` and get `025`. For a list and for a text: always `of`.'), { run: 'js' }),
    L(B('المجموع يعيش خارج الحلقة', 'The total lives outside the loop'),
      B('كم باعت هدى اليوم؟ هذا أكثر ما ستكتبه في حياتك كلها، وشكله واحد دائماً:\n\n1. **قبل** الحلقة: اسم بـ`let` يبدأ من القيمة الفارغة. للمجموع `0`، وللنص `""`.\n2. **داخلها**: أضف إليه. `sum += total;` اختصار لـ`sum = sum + total;`.\n3. **بعدها**: استعمله.\n\nوالعدّاد هو الشكل نفسه، وتضيف 1: `count += 1;`. ومع `if` في داخل الحلقة تعد بعضها فقط: كم طلباً فوق 200؟\n\n**الفخ:** ضع سطر `let sum = 0;` داخل الحلقة. في كل دورة يولد مجموع جديد بصفر، فلا يبقى شيء. وخارج الحلقة لا وجود له أصلاً: `ReferenceError`. هذا هو النطاق من اليوم الأول.\n\nو**المتوسط**: المجموع على العدد. فإذا كانت القائمة فارغة فهي `0 / 0`، أي `NaN`. اسأل عن العدد قبل القسمة.',
        'How much did Huda sell today? This is what you will write most often in all your life with code, and its form is always the same:\n\n1. **Before** the loop: a name with `let` that begins at the empty value. For a sum it is `0`, and for a text it is `""`.\n2. **Inside**: add to it. `sum += total;` is short for `sum = sum + total;`.\n3. **After it**: use it.\n\nA counter has the same form, and you add 1: `count += 1;`. With an `if` inside the loop you count only some of them: how many orders are above 200?\n\n**The trap:** put the line `let sum = 0;` inside the loop. Each round a new sum is born at zero, so nothing stays. And outside the loop it does not exist at all: `ReferenceError`. This is the scope of day 1.\n\nAnd **the average** is the sum divided by the count. With an empty list it is `0 / 0`, which is `NaN`. Ask about the count before you divide.'),
      `const totals = [185, 240, 92, 310];
let sum = 0;
let large = 0;
for (const total of totals) {
  sum += total;
  if (total >= 200) {
    large += 1;
  }
}
console.log("Sum:", sum);
console.log("From 200 up:", large);
console.log("Average:", totals.length > 0 ? sum / totals.length : "no orders");`,
      B('القيم من ملف أو خانة نصوص، فـ`sum += "185"` تلصق: `0185240`. المجموع الذي يبدأ بصفر وطوله غريب سببه هذا. حوّل بـ`Number` داخل الحلقة.', 'Values from a file or a box are text, so `sum += "185"` joins: `0185240`. A sum that begins with a zero and is strangely long comes from this. Convert with `Number` inside the loop.'), { run: 'js' }),
    L(B('حين تحتاج إلى رقم الدورة: `for`', 'When you need the number of the round: `for`'),
      B('أحياناً لا توجد قائمة: «اطبع عشرة ملصقات مرقمة». أو توجد وتحتاج إلى المكان: «1. ريم، 2. فهد». هنا الشكل الأقدم، وفيه ثلاثة أجزاء بين `;`:\n\n`for (let i = 1; i <= 3; i++) { ... }`\n\n1. `let i = 1` **البداية**، مرة واحدة.\n2. `i <= 3` **السؤال**، قبل كل دورة. إذا كان الجواب لا فقد انتهت.\n3. `i++` **الخطوة**، بعد كل دورة. ومعناها زد واحداً.\n\nهنا `let` لا `const`، لأن `i` يتغير. والاسم `i` عادة قديمة من `index`.\n\nوالخطوة ليست واحداً دائماً: `i += 5` لكل خمسة، و`i--` للنزول.\n\n**أيهما تختار؟** `for…of` ما دمت لا تحتاج إلى الرقم. فيها لا توجد بداية ولا نهاية لتخطئ فيهما.',
        'Sometimes there is no list: “print ten labels with numbers”. Or there is one and you need the place: “1. Reem, 2. Fahad”. This is the job of the older form, with three parts between `;`:\n\n`for (let i = 1; i <= 3; i++) { ... }`\n\n1. `let i = 1` is **the start**, once.\n2. `i <= 3` is **the question**, before each round. When the answer is no, it is over.\n3. `i++` is **the step**, after each round. It means: add one.\n\nHere it is `let`, and not `const`, as `i` changes. The name `i` is an old habit, from `index`.\n\nThe step is not always one: `i += 5` is for every fifth, and `i--` goes down.\n\n**Which do you choose?** `for…of`, as long as you do not need the number. It has no start and no end that you could get wrong.'),
      `for (let i = 1; i <= 3; i++) {
  console.log(\`Label \${i} of 3\`);
}

const names = ["Reem", "Fahad", "Maha"];
for (let i = 0; i < names.length; i++) {
  console.log(\`\${i + 1}. \${names[i]}\`);
}

let line = "";
for (let min = 15; min > 0; min -= 5) {
  line += \`\${min} \`;
}
console.log(line + "ready");`,
      B('‏`for (...);` بفاصلة منقوطة بعد القوس: الحلقة تدور على **لا شيء**، ثم تُنفَّذ الكتلة مرة واحدة. ومعها `ReferenceError` لأن `i` انتهى.', '`for (...);` with a semicolon after the bracket: the loop runs over **nothing**, and then the block runs once. You see a `ReferenceError`, as `i` is over.'), { run: 'js' }),
    L(B('خطأ الواحد', 'The mistake of one'),
      B('أشهر خطأ في الحلقات: دورة ناقصة أو دورة زائدة. سببه أن الأماكن تبدأ من 0 والناس تعد من 1.\n\nقائمة من ثلاثة: أماكنها 0 و1 و2، و`length` فيها 3.\n\n| ما كتبت | الأماكن | النتيجة |\n|---|---|---|\n| `i = 0; i < 3` | 0 1 2 | صحيح |\n| `i = 0; i <= 3` | 0 1 2 **3** | الأخير `undefined` |\n| `i = 1; i < 3` | 1 2 | **الأول ضاع** |\n| `i = 1; i <= 3` | 1 2 3 | صحيح للعد، لا للأماكن |\n\nالثالث هو الأخطر. لا يظهر خطأ ولا `undefined`، وأول طلب في كل يوم لا يُحسب.\n\n**زوجان تحفظهما:** للأماكن `i = 0` مع `i < length`. وللعد أمام الناس `i = 1` مع `i <= n`. لا تخلط بينهما.\n\n**وكيف تتأكد؟** جرّب بقائمة من واحد، وبقائمة فارغة، واطبع أول دورة وآخرها. ثلاث تجارب تكشف كل هذه الأخطاء.',
        'The most famous mistake in loops: one round too few, or one too many. It comes from places that begin at 0, and people who count from 1.\n\nA list of three has the places 0, 1 and 2, and its `length` is 3.\n\n| What you wrote | The places | The result |\n|---|---|---|\n| `i = 0; i < 3` | 0 1 2 | right |\n| `i = 0; i <= 3` | 0 1 2 **3** | the last is `undefined` |\n| `i = 1; i < 3` | 1 2 | **the first is lost** |\n| `i = 1; i <= 3` | 1 2 3 | right for counting, not for places |\n\nThe third is the most dangerous. There is no error and no `undefined`, and each day the first order is not counted.\n\n**Two pairs to remember:** for places `i = 0` goes with `i < length`. For counting in front of people `i = 1` goes with `i <= n`. Do not mix them.\n\n**And how do you make sure?** Try a list with one item, and an empty list, and print the first and the last round. Three tries find all of these mistakes.'),
      `const totals = [500, 20, 30];
let sum = 0;
for (let i = 1; i < totals.length; i++) {     // begins at 1: the first is lost
  sum += totals[i];
}
console.log("Wrong:", sum);

sum = 0;
for (let i = 0; i <= totals.length; i++) {    // one round too many
  sum += totals[i];
}
console.log("Wrong:", sum);

sum = 0;
for (const total of totals) {
  sum += total;
}
console.log("Right:", sum);`,
      B('دورة زائدة في مجموع تعطي `NaN` فتراها. والدورة الناقصة تعطي رقماً معقولاً: 50 بدل 550. الرقم المعقول الخاطئ أخطر من `NaN`.', 'One round too many in a sum gives `NaN`, and you see it. A missing round gives a number that looks fine: 50, and not 550. A wrong number that looks fine is worse than a `NaN`.'), { run: 'js' }),
    L(B('ابنِ نصاً حرفاً حرفاً', 'Build a text letter by letter'),
      B('في الأسبوع الثاني حذفنا من رقم الجوال المسافة والشرطة والقوسين والزائد، ولكل واحدة سطر. ثم جاء عميل وكتب نقطة: `050.123.4567`.\n\nاقلب السؤال: لا تسأل «ما الذي أحذفه؟» بل **«ما الذي أبقيه؟»**. الأرقام العشرة فقط. قائمة ما تبقيه قصيرة ومعروفة، وما يكتبه الناس لا نهاية له.\n\n1. ابدأ بنص فارغ: `let digits = "";`\n2. مرّ على كل حرف بـ`for…of`.\n3. هل هو في `"0123456789"`؟ أضفه.\n\nهذا الشكل اسمه **مرشّح**: حلقة، وسؤال، وما يمر يُضاف. ستراه في كل لغة.\n\nولماذا لا نسأل `Number(ch) >= 0`؟ لأن `Number(" ")` صفر! فتمر المسافة. رأيت هذا الفخ في الأسبوع الأول.\n\nوبالشكل نفسه يمكنك أن **تعد**: كم حرفاً كبيراً، أو كم فاصلة في السطر.',
        'In week 2 we took the space, the dash, both brackets and the plus out of a phone number, with a line for each. Then came a customer who typed a dot: `050.123.4567`.\n\nTurn the question round. Do not ask “what do I take out?”, but **“what do I keep?”**. Only the ten digits. The list of what you keep is short and known, and there is no end to what people type.\n\n1. Begin with an empty text: `let digits = "";`\n2. Go over each letter with `for…of`.\n3. Is it in `"0123456789"`? Add it.\n\nThis form is called **a filter**: a loop, a question, and what passes is added. You will meet it in every language.\n\nWhy do we not ask `Number(ch) >= 0`? Because `Number(" ")` is zero! So the space would pass. You saw this trap in week 1.\n\nWith the same form you can also **count**: how many capitals, or how many commas are in the line.'),
      `const typed = "+966 (50) 123.45-67";
let digits = "";
let dropped = 0;
for (const ch of typed) {
  if ("0123456789".includes(ch)) {
    digits += ch;
  } else {
    dropped += 1;
  }
}
console.log(digits);
console.log("dropped:", dropped);
console.log(Number(" ") >= 0);`,
      B('المرشّح يبقي الأرقام ولا يتأكد منها. `call me at 5` يصير `5`، وهو ليس جوالاً. بعد التنظيف يأتي السؤال عن الطول والبداية.', 'A filter keeps the digits, and does not check them. `call me at 5` becomes `5`, and that is not a phone number. After cleaning comes the question about the length and the start.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف طلباً رابعاً إلى القائمة.', 'In the first example add a fourth order to the list.', 'سطر رابع في الناتج، ولم تغيّر شيئاً في الحلقة.', 'A fourth line in the result, and you changed nothing in the loop.'),
    P('في المثال الأول بدّل أول `of` بـ`in` وشغّل، ثم أعدها.', 'In the first example replace the first `of` with `in` and run it, and then put it back.', '‏`0 + 25 = 025` وما يشبهها: أماكن، وهي نصوص.', '`0 + 25 = 025` and more like it: these are places, and they are text.'),
    P('في المثال الثاني انقل `let sum = 0;` إلى داخل الحلقة، واقرأ الخطأ.', 'In the second example move `let sum = 0;` into the loop, and read the error.', '‏`ReferenceError: sum is not defined` عند سطر الطباعة.', '`ReferenceError: sum is not defined`, at the line that prints.'),
    P('في المثال الثاني اجعل القائمة فارغة: `[]`.', 'In the second example make the list empty: `[]`.', '‏`Sum: 0` و`Average: no orders`، لا `NaN`.', '`Sum: 0` and `Average: no orders`, and not `NaN`.'),
    P('في المثال الثالث اطبع الملصقات من 5 إلى 1.', 'In the third example print the labels from 5 down to 1.', '‏`for (let i = 5; i >= 1; i--)`، وخمسة أسطر.', '`for (let i = 5; i >= 1; i--)`, and five lines.'),
    P('في المثال الأخير أبقِ الحروف بدل الأرقام: غيّر النص الذي تسأل فيه.', 'In the last example keep letters, and not digits: change the text in which you look.', 'مع `"abcdefghijklmnopqrstuvwxyz"` و`ch.toLowerCase()` يبقى ما هو حرف فقط.', 'With `"abcdefghijklmnopqrstuvwxyz"` and `ch.toLowerCase()` only the letters remain.')
  ],
  drills: [
    D(B('احسب في `bags` مجموع الأكياس في القائمة.', 'Put the sum of the bags in the list into `bags`.'),
      `const list = [2, 1, 4, 3];
let bags = 0;`,
      { test: `expect(bags, 10, 'bags')` },
      [B('‏`for (const n of list) { … }`', '`for (const n of list) { … }`'), B('في الداخل: `bags += n;`', 'Inside: `bags += n;`')],
      `const list = [2, 1, 4, 3];
let bags = 0;
for (const n of list) {
  bags += n;
}`),
    D(B('كم طلباً من الرياض؟ ضع العدد في `riyadh`.', 'How many orders are from Riyadh? Put the number into `riyadh`.'),
      `const cities = ['RYD', 'JED', 'RYD', 'DMM', 'RYD'];
let riyadh = 0;
for (const city of cities) {
  riyadh += 1;
}`,
      { test: `expect(riyadh, 3, 'orders from RYD')` },
      [B('الحلقة تعد الكل الآن. ضع سؤالاً داخلها.', 'Now the loop counts all of them. Put a question inside.'), B('‏`if (city === \'RYD\') { riyadh += 1; }`', '`if (city === \'RYD\') { riyadh += 1; }`')],
      `const cities = ['RYD', 'JED', 'RYD', 'DMM', 'RYD'];
let riyadh = 0;
for (const city of cities) {
  if (city === 'RYD') {
    riyadh += 1;
  }
}`),
    D(B('المجموع يجب أن يكون 550، لكن أول طلب يضيع. أصلحه.', 'The sum should be 550, and the first order is lost. Repair it.'),
      `const totals = [500, 20, 30];
let sum = 0;
for (let i = 1; i < totals.length; i++) {
  sum += totals[i];
}`,
      { test: `expect(sum, 550, 'sum')` },
      [B('أول مكان في القائمة رقمه 0.', 'The first place in the list has the number 0.'), B('أو استعمل `for…of` واترك الأرقام.', 'Or use `for…of`, and leave the numbers.')],
      `const totals = [500, 20, 30];
let sum = 0;
for (let i = 0; i < totals.length; i++) {
  sum += totals[i];
}`),
    D(B('اطبع القائمة مرقمة كما يعدّ الناس:\n\n`1. Reem`\n`2. Fahad`', 'Print the list with numbers, as people count:\n\n`1. Reem`\n`2. Fahad`'),
      `const names = ['Reem', 'Fahad'];
for (let i = 0; i < names.length; i++) {
  console.log(\`\${i}. \${names[i]}\`);
}`,
      { out: `1. Reem
2. Fahad` },
      [B('المكان يبقى `i`. الذي يتغير هو ما يُطبع.', 'The place remains `i`. What changes is the number that is printed.'), B('‏`${i + 1}`', '`${i + 1}`')],
      `const names = ['Reem', 'Fahad'];
for (let i = 0; i < names.length; i++) {
  console.log(\`\${i + 1}. \${names[i]}\`);
}`),
    D(B('أبقِ الأرقام فقط من `typed` في `digits`.', 'Keep only the digits of `typed` in `digits`.'),
      `const typed = '050.123-45 67';
let digits = '';`,
      { test: `expect(digits, '0501234567', 'digits')` },
      [B('حلقة على حروف النص، وسؤال في داخلها.', 'A loop over the letters of the text, with a question inside.'), B('‏`if (\'0123456789\'.includes(ch)) { digits += ch; }`', '`if (\'0123456789\'.includes(ch)) { digits += ch; }`')],
      `const typed = '050.123-45 67';
let digits = '';
for (const ch of typed) {
  if ('0123456789'.includes(ch)) {
    digits += ch;
  }
}`)
  ],
  code: [
    C(B('مجموع، وعدد، ومتوسط', 'A sum, a count and an average'), `// day-sum.mjs    node day-sum.mjs 185 240 92 310     as many totals as you like
const typed = process.argv.slice(2);
let halalas = 0;
let count = 0;

for (const text of typed) {
  const amount = Math.round(Number(text) * 100);
  if (amount > 0) {
    halalas += amount;
    count += 1;
  } else {
    console.error(\`Not counted: "\${text}"\`);
  }
}

console.log(\`\${count} \${count === 1 ? "order" : "orders"}\`);
console.log(\`Sum:     \${(halalas / 100).toFixed(2)} SAR\`);
if (count > 0) {
  console.log(\`Average: \${(halalas / count / 100).toFixed(2)} SAR\`);
}`, { node: 1, args: ['185', '240', '92', '310'] })
  ],
  words: [
    W('loop', 'كود يعيد نفسه', 'code that repeats itself', 'The loop runs once for each order.'),
    W('iteration', 'دورة واحدة من الحلقة', 'one round of a loop', 'In the first iteration `total` is 185.'),
    W('increment', 'زيادة رقم بواحد أو بخطوة ثابتة', 'to add one, or a fixed step, to a number', '`i++` increments `i` after each round.'),
    W('accumulator', 'اسم خارج الحلقة يجمع فيه كل دورة', 'a name outside the loop to which each round adds', '`sum` is the accumulator.'),
    W('counter', 'اسم يزيد واحداً كلما حدث شيء', 'a name that grows by one each time something happens', 'The counter starts at zero.'),
    W('off-by-one', 'خطأ بدورة زائدة أو ناقصة', 'a mistake of one round too many or too few', '`i <= length` is an off-by-one error.')
  ],
  read: [
    R('MDN: for...of', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of', 'الصفحة الرسمية، وفيها الفرق بينها وبين `for…in`.', 'The official page, with the difference from `for…in`.'),
    R('javascript.info: Loops: while and for', 'https://javascript.info/while-for', 'الحلقات كلها في صفحة واحدة، وفي آخرها تمارين.', 'All the loops on one page, with exercises at the end.')
  ],
  challenge: B('خذ كشف حسابك أو فواتير أسبوع، واكتب المبالغ في قائمة. اطبع المجموع، والعدد، والمتوسط، وكم مبلغاً فوق مئة. ثم احسب المجموع بيدك أو بآلة حاسبة. إذا اختلفا فلا تبحث في الكود أولاً: اطبع كل مبلغ داخل الحلقة وقارن القائمتين.',
        'Take your bank statement, or the bills of a week, and write the amounts in a list. Print the sum, the count, the average, and how many are above a hundred. Then work out the sum by hand or with a calculator. When they differ, do not search the code first: print each amount inside the loop, and compare the two lists.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nfor (const x of [3, 4, 5]) {\n  n += x;\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nfor (const x of [3, 4, 5]) {\n  n += x;\n}\nconsole.log(n);\n```'), ['12'], B('‏0 ثم 3 ثم 7 ثم 12. الاسم خارج الحلقة يحتفظ بالمجموع.', '0, then 3, 7 and 12. The name outside the loop keeps the sum.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet rounds = 0;\nfor (let i = 0; i < 5; i++) {\n  rounds += 1;\n}\nconsole.log(rounds);\n```', 'What does this code print?\n\n```js\nlet rounds = 0;\nfor (let i = 0; i < 5; i++) {\n  rounds += 1;\n}\nconsole.log(rounds);\n```'), ['5'], B('من 0 إلى 4، وهي خمس دورات. الخمسة نفسها لا تمر من السؤال.', 'From 0 to 4, which are five rounds. Five itself does not pass the question.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet out = "";\nfor (const ch of "a-b-c") {\n  if (ch !== "-") {\n    out += ch;\n  }\n}\nconsole.log(out);\n```', 'What does this code print?\n\n```js\nlet out = "";\nfor (const ch of "a-b-c") {\n  if (ch !== "-") {\n    out += ch;\n  }\n}\nconsole.log(out);\n```'), ['abc'], B('هذا مرشّح: كل حرف ليس شرطة يُضاف إلى النص الجديد.', 'A filter: each letter that is not a dash is added to the text.'), {}),
    Q(B('أين تضع `let sum = 0;`؟', 'Where do you put `let sum = 0;`?'), [
      B('قبل الحلقة بسطر', 'before the loop'),
      B('أول سطر داخل الحلقة', 'on its first line'),
      B('بعد قوس الحلقة الأخير', 'after its last brace'),
      B('في أول دورة فقط بـ`if`', 'in an `if` for round one')
    ], B('في الداخل يعود إلى الصفر كل دورة، وبعد القوس لا وجود له.', 'Inside it goes back to zero each round, and after the brace it does not exist.')),
    Q(B('المجموع خرج `0185240`. ما السبب؟', 'The sum came out as `0185240`. What is the reason?'), [
      B('القيم نصوص، فالتصقت ولم تُجمع', 'the values are text, so they were joined'),
      B('الحلقة بدأت من 1 فضاع أول مبلغ', 'the loop began at 1 and lost the first'),
      B('‏`sum` بدأ بنص فارغ بدل الصفر', '`sum` began as an empty text, not zero'),
      B('الحلقة دارت مرة زائدة عن القائمة', 'the loop ran one round too many')
    ], B('‏`0 + "185"` تعطي النص `0185`. حوّل كل قيمة بـ`Number` أولاً.', '`0 + "185"` gives the text `0185`. Convert each value with `Number` first.')),
    Q(B('في قائمة من 10، كتبت `i = 1; i < list.length`. ما الذي يحدث؟', 'For a list of 10 you wrote `i = 1; i < list.length`. What happens?'), [
      B('الأول لا يُحسب، ولا تظهر رسالة', 'the first is not counted, with no message'),
      B('آخر دورة تعطي `undefined` في القائمة', 'the last round gives an `undefined` item'),
      B('الحلقة لا تتوقف حتى تغلق البرنامج', 'the loop does not stop until you close it'),
      B('يتوقف البرنامج بخطأ في أول دورة', 'the program stops in the first round')
    ], B('تدور على الأماكن 1 إلى 9. الرقم الناتج معقول، ولهذا لا ينتبه أحد.', 'It goes over the places 1 to 9. The result looks fine, and so nobody notices.')),
    Q(B('لماذا نكتب للجوال «أبقِ الأرقام» ولا نكتب «احذف الشرطة والمسافة»؟', 'For a phone number, why do we write “keep the digits” and not “remove the dash and the space”?'), [
      B('ما يكتبه الناس لا يمكن حصره', 'nobody can list all that people type'),
      B('الحذف أبطأ من الإبقاء بكثير', 'removing is far slower than keeping'),
      B('‏`replaceAll` لا تعمل مع الشرطة', '`replaceAll` does not work on a dash'),
      B('الإبقاء يتأكد من طول الرقم', 'keeping checks the length as well')
    ], B('الأرقام عشرة وتعرفها. وغداً يكتب أحدهم نقطة أو شرطة مائلة.', 'There are ten digits, and you know them. Tomorrow somebody types a dot or a slash.')),
    Q(B('متى تختار `for` ذات الأجزاء الثلاثة بدل `for…of`؟', 'When do you choose the `for` with three parts, and not `for…of`?'), [
      B('حين أحتاج إلى رقم الدورة', 'when I need the number of the round'),
      B('حين تكون القائمة أطول من مئة', 'when the list is longer than a hundred'),
      B('حين تكون القيم نصوصاً لا أرقاماً', 'when the values are text, not numbers'),
      B('حين يوجد `if` داخل الحلقة', 'when there is an `if` inside the loop')
    ], B('غير ذلك فـ`for…of` أبسط، وليس فيها بداية ولا نهاية تخطئ فيهما.', 'Otherwise `for…of` is simpler, and has no start and no end to get wrong.')),
    O(B('متوسط الطلبات. رتّب الخطوات:', 'The average of the orders. Put the steps in order.'), [
      B('ابدأ المجموع بصفر', 'begin the sum at zero'),
      B('مرّ على كل طلب', 'go over each order'),
      B('أضف الطلب إلى المجموع', 'add the order to the sum'),
      B('تأكد أن العدد ليس صفراً', 'make sure that the count is not zero'),
      B('اقسم المجموع على العدد', 'divide the sum by the count')
    ], B('القسمة آخر شيء، ومرة واحدة، وبعد السؤال عن القائمة الفارغة.', 'Dividing comes last and only once, after the question about the empty list.'))
  ]
};
