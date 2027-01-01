// JavaScript week 6, day 3 — functions that can be trusted: the same answer for the same input, the clock and the file kept outside, a table of tests in twenty lines, tests at the edges, and a change that does not break what worked.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('دوال تثق بها', 'Functions that you can trust'),
  goal: B('تفصل الحساب عن الأثر، وتختبر الدالة في جدول يعيده الحاسوب كل مرة، وتبحث عن الأخطاء حيث تسكن، وترتّب كوداً يعمل دون أن تكسره.',
        'Keep the sums apart from the effects, test a function with a table that the computer repeats, look for mistakes where they live, and tidy up code that works without breaking it.'),
  learn: [
    L(B('الجواب نفسه للسؤال نفسه', 'The same answer to the same question'),
      B('`addTax(100)` تعيد 115 اليوم وغداً وعلى جهاز سامي. لا تسأل أحداً، ولا تغيّر شيئاً. هذه دالة **نقية**:\n\n1. جوابها يعتمد على ما دخل **فقط**.\n2. لا أثر لها سوى الجواب: لا طباعة، ولا كتابة ملف، ولا تغيير قائمة.\n\nوالآن هذه:\n\n```js\nlet rate = 15;\nfunction addTax(amount) { return amount * (100 + rate) / 100; }\n```\n\nمن أين جاءت `rate`؟ من خارجها. إذا غيّرها سطر بعيد تغيّرت كل الفواتير، والنداء لم يتغير فيه حرف.\n\n**ما فائدة النقاء؟** أن تثق. تقرأ النداء وتعرف الجواب. تجرّبها بسطر. تناديها مئة مرة بلا خوف.\n\nوهل كل الدوال نقية؟ لا! برنامج لا يطبع ولا يحفظ لا فائدة منه. الهدف أن يكون **الحساب** نقياً، والأثر في مكان صغير معروف.\n\nوالثوابت خارجها لا بأس بها: `const fees` التي لا تتغير هي جزء من الوصفة.',
        '`addTax(100)` gives back 115 today, tomorrow, and on the computer of Sami. It asks nobody, and changes nothing. This is a **pure** function:\n\n1. Its answer depends **only** on what went in.\n2. It does nothing else but answer: no printing, no writing of files, no change to a list.\n\nAnd now this one:\n\n```js\nlet rate = 15;\nfunction addTax(amount) { return amount * (100 + rate) / 100; }\n```\n\nWhere does `rate` come from? From outside. When a line far away changes it, all the invoices change, and not one letter of the call did.\n\n**What is the use of being pure?** That you can trust it. You read the call and know the answer. You try it with one line. You call it a hundred times without fear.\n\nAre all functions pure? No! A program that neither prints nor saves is of no use. The aim is that **the sums** are pure, and that the effects are in one small, known place.\n\nConstants outside are no problem: a `const fees` that does not change is part of the recipe.'),
      `let rate = 15;
function addTaxLoose(amount) {
  return Math.round(amount * (100 + rate)) / 100;
}
function addTax(amount, rate = 15) {
  return Math.round(amount * (100 + rate)) / 100;
}
console.log(addTaxLoose(100), addTax(100));
rate = 5;                                       // a line far away
console.log(addTaxLoose(100), addTax(100));

let calls = 0;
function nextId() {
  calls += 1;
  return calls;
}
console.log(nextId(), nextId(), nextId());
console.log([1, 2, 3].includes(2), Math.random() === Math.random());`,
      B('‏`nextId` ليست نقية، وهذا عملها. المشكلة حين تختبئ داخل دالة حساب: `priceOf(order)` تزيد عداداً في الداخل، فمن ناداها مرتين للعرض فقط حرق رقم فاتورة.', '`nextId` is not pure, and that is its job. The trouble begins when it hides in a function for sums: `priceOf(order)` raises a counter inside, and whoever calls it twice, only to show the price, has burned the number of an invoice.'), { run: 'js' }),
    L(B('الساعة تدخل من الباب', 'The clock comes in by the door'),
      B('`isLate(order)` تقول هل تأخر الطلب. في داخلها `new Date()`. كيف تجرّبها؟ اليوم تقول «لا»، وبعد أسبوع تقول «نعم» للطلب نفسه. واختبار الأمس الناجح يفشل اليوم وحده!\n\nالساعة **شيء يدخل**. فأدخلها من الباب:\n\n`function isLate(order, now = new Date())`\n\nمن يستعملها في العمل لا يكتب شيئاً. ومن يجرّبها يرسل الوقت الذي يريد: آخر ثانية في اليوم، أو 29 فبراير.\n\nوالحيلة نفسها لكل ما لا تملكه:\n\n- رقم عشوائي: أدخل الدالة التي تصنعه. ترى ذلك غداً.\n- محتوى ملف: اقرأ الملف في الخارج، وأدخل **النص**.\n- إعدادات: أدخلها سجلاً.\n\nوالنتيجة شكل للبرنامج: في الخارج قشرة رقيقة تقرأ وتطبع، وفي الداخل دوال نقية لا تعرف شيئاً عن العالم. القشرة تجرّبها بعينك مرة، والداخل يجرّبه الحاسوب كل يوم.',
        '`isLate(order)` says whether an order is late. Inside it there is a `new Date()`. How do you try it? Today it says no, and in a week it says yes for the same order. And a test that passed yesterday fails today all by itself!\n\nThe clock is **something that goes in**. So let it in by the door:\n\n`function isLate(order, now = new Date())`\n\nWhoever uses it at work writes nothing. Whoever tries it sends the time that is wanted: the last second of a day, or the 29th of February.\n\nThe same trick goes for all that you do not control:\n\n- A random number: let in the function that makes it. You see this tomorrow.\n- The text of a file: read the file outside, and let in **the text**.\n- Settings: let them in as a record.\n\nThe result is a shape for the program: outside a thin shell that reads and prints, and inside pure functions that know nothing of the world. The shell you try once by eye, and the inside is tried by the computer each day.'),
      `const DAY = 24 * 60 * 60 * 1000;

function daysOpen(order, now = new Date()) {
  return Math.floor((now - new Date(order.createdAt)) / DAY);
}
function status(order, now = new Date()) {
  const days = daysOpen(order, now);
  if (days < 0) return "from the future?";
  if (days > 3) return \`late (\${days} days)\`;
  return "in time";
}
const order = { id: 7, createdAt: "2027-01-02T09:00:00Z" };
console.log(status(order, new Date("2027-01-03T09:00:00Z")));
console.log(status(order, new Date("2027-01-06T08:59:59Z")));
console.log(status(order, new Date("2027-01-06T09:00:00Z")));
console.log(status(order, new Date("2027-01-01T09:00:00Z")));
console.log(typeof status(order));`,
      B('‏`const now = new Date();` في أول الملف ليست حلاً: برنامج يعمل أسبوعاً بلا توقف يبقى «اليوم» عنده يوم التشغيل. البديل في الدالة يُحسب عند كل نداء.', 'A `const now = new Date();` at the top of the file is no repair: for a program that runs for a week without a stop, “today” stays the day when it began. A default in the function is worked out at each call.'), { run: 'js' }),
    L(B('جدول اختبارات في عشرين سطراً', 'A table of tests in twenty lines'),
      B('كيف عرفت أن `cleanPhone` صحيحة؟ ناديتها مرتين ونظرت. وبعد شهر غيّرت فيها سطراً، فهل ناديتها بالقيم نفسها؟ لا أحد يفعل.\n\nاكتب ما جرّبته **في جدول**، ودع الحاسوب يعيده كل مرة:\n\n```js\nconst cases = [\n  ["050 123-4567", "0501234567"],\n  ["+966501234567", "0501234567"],\n  ["12345", null],\n];\n```\n\nما يدخل، وما يجب أن يخرج. ثم حلقة تنادي وتقارن، وتطبع **الفرق فقط**. نجاح صامت، وفشل يقول ثلاثة أشياء: بماذا ناديت، وماذا أردت، وماذا جاء.\n\nهذا ما يفعله الفاحص في كل مشروع من مشاريعك، وما تفعله الصفحة مع كل تدريب.\n\nوالمقارنة بـ`===` لا تصلح للسجلات. استعمل `isDeepStrictEqual` من الأسبوع الماضي، أو انسخ الطريقة التي في Node: `assert.deepEqual`.\n\n**متى تكتب الجدول؟** الأحسن قبل الدالة. يجبرك أن تقرر ماذا تريد، والكود لم يبدأ بعد. وفي الأسبوع 27 تأخذ أداة كاملة لهذا.',
        'How did you know that `cleanPhone` is right? You called it twice and looked. A month later you changed a line in it. Did you call it with the same values again? Nobody does.\n\nWrite what you tried **in a table**, and let the computer repeat it each time:\n\n```js\nconst cases = [\n  ["050 123-4567", "0501234567"],\n  ["+966501234567", "0501234567"],\n  ["12345", null],\n];\n```\n\nWhat goes in, and what has to come out. Then a loop calls and compares, and prints **only the differences**. A success is silent, and a failure says three things: what you called it with, what you wanted, and what came.\n\nIt is what the checker does in each of your projects, and what this page does with each drill.\n\nTo compare with `===` does not work for records. Use `isDeepStrictEqual` from last week, or the way that Node has for it: `assert.deepEqual`.\n\n**When do you write the table?** Best of all before the function. It makes you decide what you want while there is no code yet. In week 27 you get a whole tool for this.'),
      `function cleanPhone(text) {
  let digits = text.replace(/[^0-9]/g, "");
  if (digits.startsWith("966")) digits = "0" + digits.slice(3);
  return digits.length === 10 && digits.startsWith("05") ? digits : null;
}

const cases = [
  ["0501234567", "0501234567"],
  ["050 123-4567", "0501234567"],
  ["+966 50 123 4567", "0501234567"],
  ["00966501234567", "0501234567"],
  ["12345", null],
  ["", null],
];
let wrong = 0;
for (const [input, want] of cases) {
  const got = cleanPhone(input);
  if (got === want) continue;
  wrong += 1;
  console.log(\`cleanPhone(\${JSON.stringify(input)}) should be \${want}, and it is \${got}\`);
}
console.log(\`\${cases.length - wrong} of \${cases.length}\`);`,
      B('جدول كتبته **بعد** أن نسخت ما خرج من الدالة يثبت أنها تفعل ما تفعله، لا أنها صحيحة. ما يجب أن يخرج تكتبه من رأسك أو من ورقة هدى، لا من الشاشة.', 'A table that you filled by copying what the function gave proves that it does what it does, and not that it is right. What has to come out you write from your head, or from the paper of Huda, and never from the screen.'), { run: 'js' }),
    L(B('جرّب عند الحافة', 'Try it at the edge'),
      B('خصم 10٪ من 200 ريال. أين تخطئ الدالة؟ ليس عند 350. عند 200 نفسها، وعند 199.99.\n\nالأخطاء تسكن **الحواف**. ولكل نوع حوافه، فاحفظ القائمة:\n\n- **رقم له حد:** تحت الحد بقليل، والحد نفسه، وفوقه بقليل.\n- **رقم:** صفر، وسالب، وكسر، و`NaN`.\n- **نص:** فارغ، ومسافات فقط، وطويل جداً، وعربي.\n- **قائمة:** فارغة، وعنصر واحد، وعنصران متساويان.\n- **سجل:** خانة ناقصة، وخانة `null`.\n- **تاريخ:** آخر الشهر، ومنتصف الليل، ويوم 29 فبراير.\n\nستة أسطر من هذه تمسك أكثر مما تمسكه خمسون قيمة عادية.\n\n**وماذا يجب أن يحدث عند الحافة؟** هذا ليس سؤالاً للكود. «هل 200 بالضبط لها خصم؟» اسأل هدى. ولأنك سألت **قبل** أن يسأل عميل غاضب، فأنت الآن تقوم بعمل المبرمج الحقيقي.',
        'A discount of 10% from 200 SAR. Where does the function go wrong? Not at 350. At 200 itself, and at 199.99.\n\nMistakes live at **the edges**. Each kind has its own, so keep this list:\n\n- **A number with a limit:** just under it, the limit itself, and just over it.\n- **A number:** zero, negative, a fraction, `NaN`.\n- **A text:** empty, only spaces, very long, Arabic.\n- **A list:** empty, one element, two that are equal.\n- **A record:** a field that is missing, and one that is `null`.\n- **A date:** the end of a month, midnight, the 29th of February.\n\nSix lines of these catch more than fifty ordinary values.\n\n**And what should happen at the edge?** That is no question for the code. “Is there a discount at exactly 200?” Ask Huda. And as you asked **before** an angry customer did, you are now doing the real work of a programmer.'),
      `function discountA(total) {
  return total > 200 ? 10 : 0;
}
function discountB(total) {
  if (!(total >= 0)) return null;
  return total >= 200 ? 10 : 0;
}
const cases = [[350, 10], [199.99, 0], [200, 10], [0, 0], [-5, null], [NaN, null]];
for (const discount of [discountA, discountB]) {
  const wrong = [];
  for (const [total, want] of cases) {
    const got = discount(total);
    if (got !== want) wrong.push(\`\${total}: \${got}, not \${want}\`);
  }
  console.log(discount.name, wrong.length === 0 ? "all right" : wrong.join(" | "));
}

function average(list) {
  let sum = 0;
  for (const n of list) sum += n;
  return list.length === 0 ? null : sum / list.length;
}
console.log(average([4]), average([]), average([2, 2]));`,
      B('‏`got !== want` مع `NaN` تقول «مختلف» دائماً، لأن `NaN === NaN` «لا». إذا كان `NaN` هو الجواب الصحيح عندك فقارن بـ`Object.is(got, want)`.', '`got !== want` with a `NaN` always says “different”, as `NaN === NaN` is a no. When `NaN` is the right answer for you, compare with `Object.is(got, want)`.'), { run: 'js' }),
    L(B('غيّر بلا خوف', 'Change it without fear'),
      B('عندك دالة من أربعين سطراً تعمل. وتريد ترتيبها. الخوف الطبيعي: «إن لمستها انكسرت».\n\n**إعادة الترتيب** تغيير شكل الكود بلا تغيير ما يفعله. والطريقة آمنة إذا التزمت بها:\n\n1. **اجمع ما تفعله الآن.** جدول من عشر حالات، وفيها الحواف.\n2. **شغّله.** كله صحيح؟ عندك الآن شبكة أمان.\n3. **غيّر شيئاً واحداً صغيراً.** استخرج دالة، أو أعد تسمية.\n4. **شغّله.** صحيح؟ احفظ بـgit. خطأ؟ ارجع. الخطأ في آخر ثلاثة أسطر.\n5. كرر.\n\nولا تخلط عملين: لا تصلح خطأً وأنت ترتّب. إذا وجدت خطأً فاكتبه في ورقة، وأكمل الترتيب، ثم أصلحه وحده. وإلا لم تعرف أيهما كسر الجدول.\n\n**وجدت خطأ جديداً من عميل؟** قبل أن تصلحه أضف حالته إلى الجدول، وشاهدها تفشل. ثم أصلح وشاهدها تنجح. الآن لن يعود أبداً بلا أن تعرف.',
        'You have a function of forty lines that works. And you want to tidy it up. The natural fear is: “if I touch it, it breaks”.\n\n**Refactoring** is changing the shape of code, and not what it does. The way is safe, if you keep to it:\n\n1. **Collect what it does now.** A table of ten cases, with the edges in it.\n2. **Run it.** All right? Now you have a safety net.\n3. **Change one small thing.** Take out a function, or give something a new name.\n4. **Run it.** All right? Save with git. Not right? Go back. The mistake is in the last three lines.\n5. Repeat.\n\nAnd do not mix two jobs: do not repair a mistake while you tidy up. When you find one, write it on paper, finish the tidying, and then repair it on its own. Otherwise you do not know which of them broke the table.\n\n**A new mistake, reported by a customer?** Before you repair it, add its case to the table, and watch it fail. Then repair it, and watch it pass. Now it never comes back without you knowing.'),
      `function oldPrice(b, p, c) {
  let t = b * p;
  if (t >= 200) { t = t - t * 0.1; }
  if (c === "RYD") { if (t < 200) { t = t + 25; } } else { if (t < 200) { t = t + 30; } }
  return Math.round(t * 100) / 100;
}

const fees = { RYD: 25 };
function newPrice(bags, price, city) {
  const sum = bags * price;
  const goods = sum >= 200 ? sum * 0.9 : sum;
  const fee = goods >= 200 ? 0 : fees[city] ?? 30;
  return Math.round((goods + fee) * 100) / 100;
}

let tried = 0;
let different = 0;
for (const city of ["RYD", "JED", ""]) {
  for (let bags = 0; bags <= 6; bags++) {
    for (const price of [0, 33.33, 92, 100, 200, 222.22]) {
      tried += 1;
      if (oldPrice(bags, price, city) !== newPrice(bags, price, city)) different += 1;
    }
  }
}
console.log(\`\${tried} tried, \${different} different\`);`,
      B('القديمة والجديدة معاً في ملف واحد ساعة واحدة، وحلقة تقارنهما: أقوى اختبار وأرخصه. لكن احذف القديمة بعدها. دالتان لعمل واحد هما الفخ الذي بدأنا منه.', 'The old and the new one in a file together for an hour, with a loop that compares them, is the strongest test and the cheapest. But remove the old one after that. Two functions for one job is the trap that we began with.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول نادِ `addTaxLoose` قبل السطر البعيد وبعده مرة أخرى. ما الذي تغيّر في النداء؟', 'In the first example call `addTaxLoose` before and after the far line once more. What changed in the call?', 'لا شيء. الجواب تغيّر والسؤال نفسه.', 'Nothing. The answer changed, and the question is the same.'),
    P('في المثال الثاني جرّب طلباً من 28 فبراير، واليوم 4 مارس 2027، ثم 2028.', 'In the second example try an order of 28 February, on 4 March 2027, and then in 2028.', 'أربعة أيام ثم خمسة: سنة 2028 كبيسة.', 'Four days and then five: 2028 is a leap year.'),
    P('في المثال الثالث أصلح الدالة حتى ينجح الرقم الذي يبدأ بـ`00966`.', 'In the third example repair the function, so that the number that begins with `00966` passes.', '‏`6 of 6`، والخمسة القديمة ما زالت صحيحة.', '`6 of 6`, and the five old ones are still right.'),
    P('في المثال الثالث أضف حالة من عندك تتوقع أن تفشل.', 'In the third example add a case of your own that you expect to fail.', 'إذا فشلت فقد وجدت خطأً. وإذا نجحت فقد زادت ثقتك.', 'If it fails you found a mistake, and if it passes you trust it more.'),
    P('في المثال الرابع غيّر `>=` إلى `>` في `discountB`.', 'In the fourth example change the `>=` of `discountB` to `>`.', 'حالة واحدة تفشل: 200. بدونها ما كنت لتعرف.', 'One case fails: 200. Without it you would not know.'),
    P('في المثال الخامس غيّر `?? 30` إلى `?? 35`.', 'In the fifth example change the `?? 30` to `?? 35`.', 'عشرات الفروق، وكلها لمدينة غير الرياض.', 'Dozens of differences, all of them for a city other than Riyadh.')
  ],
  drills: [
    D(B('اجعل الدالة نقية: النسبة تدخل إليها، وبديلها 15.', 'Make the function pure: the rate goes into it, with a default of 15.'),
      `let rate = 15;
function tax(amount) {
  return amount * rate / 100;
}
rate = 0;`,
      { test: `expect(tax(200), 30, 'tax(200)')
expect(tax(200, 5), 10, 'tax(200, 5)')` },
      [B('الاسم الداخلي يغطي الخارجي.', 'The name inside covers the one outside.'), B('‏`function tax(amount, rate = 15)`', '`function tax(amount, rate = 15)`')],
      `let rate = 15;
function tax(amount, rate = 15) {
  return amount * rate / 100;
}
rate = 0;`),
    D(B('أدخل الوقت من الباب، ليُجرَّب السؤال بأي ساعة. المتجر مفتوح من 8 إلى ما قبل 22.', 'Let the time in by the door, so that the question can be tried at any hour. The shop is open from 8 until before 22.'),
      `function isOpen() {
  const hour = new Date().getHours();
  return hour >= 8 && hour <= 22;
}`,
      { test: `const at = h => new Date(2027, 0, 2, h, 30);
expect(isOpen(at(7)), false, '7:30')
expect(isOpen(at(8)), true, '8:30')
expect(isOpen(at(21)), true, '21:30')
expect(isOpen(at(22)), false, '22:30')` },
      [B('‏`function isOpen(now = new Date())`', '`function isOpen(now = new Date())`'), B('والحافة: 22:30 مغلق، فالشرط `< 22`.', 'And the edge: at 22:30 it is closed, so the condition is `< 22`.')],
      `function isOpen(now = new Date()) {
  const hour = now.getHours();
  return hour >= 8 && hour < 22;
}`),
    D(B('اطبع سطراً لكل حالة خاطئة فقط، بالشكل `3: 9, not 6`.', 'Print one line only for each case that is wrong, in the form `3: 9, not 6`.'),
      `const square = n => n * n;
const cases = [[2, 4], [3, 6], [0, 0], [4, 8]];
for (const [input, want] of cases) {
  console.log(input, square(input) === want);
}`,
      { out: `3: 9, not 6
4: 16, not 8` },
      [B('احسب `got` أولاً، ثم `if (got !== want)`.', 'First work out `got`, and then `if (got !== want)`.'), B('‏`` console.log(`${input}: ${got}, not ${want}`); ``', '`` console.log(`${input}: ${got}, not ${want}`); ``')],
      `const square = n => n * n;
const cases = [[2, 4], [3, 6], [0, 0], [4, 8]];
for (const [input, want] of cases) {
  const got = square(input);
  if (got !== want) console.log(\`\${input}: \${got}, not \${want}\`);
}`),
    D(B('أصلح الدالة للحواف: قائمة فارغة تعيد `null`، والأسعار السالبة ممكنة.', 'Repair the function for the edges: an empty list gives `null`, and negative prices are possible.'),
      `function highest(list) {
  let best = 0;
  for (const n of list) if (n > best) best = n;
  return best;
}`,
      { test: `expect(highest([3, 8, 5]), 8, 'highest([3, 8, 5])')
expect(highest([-4, -9]), -4, 'highest([-4, -9])')
expect(highest([]), null, 'highest([])')` },
      [B('ابدأ من أول عنصر لا من صفر.', 'Begin with the first element, and not with zero.'), B('‏`let best = list[0] ?? null;`', '`let best = list[0] ?? null;`')],
      `function highest(list) {
  let best = list[0] ?? null;
  for (const n of list) if (n > best) best = n;
  return best;
}`),
    D(B('رتّب أحدهم هذه الدالة فكسر جواباً واحداً. أعد الجواب الصحيح، واكتبها بشرط واحد بدل أربعة.', 'Somebody tidied up this function, and broke one answer. Bring the right answer back, and write it with one condition in place of four.'),
      `function unit(n) {
  if (n === 1) { return 'bag'; }
  else if (n === 0) { return 'bags'; }
  else if (n > 1) { return 'bag'; }
  else { return 'bags'; }
}`,
      { test: `expect(unit(1), 'bag', 'unit(1)')
expect(unit(0), 'bags', 'unit(0)')
expect(unit(5), 'bags', 'unit(5)')` },
      [B('جرّب 0 و1 و2 و5. أيها خاطئ؟', 'Try 0, 1, 2 and 5. Which one is wrong?'), B('‏`return n === 1 ? \'bag\' : \'bags\';`', '`return n === 1 ? \'bag\' : \'bags\';`')],
      `function unit(n) {
  return n === 1 ? 'bag' : 'bags';
}`)
  ],
  code: [
    C(B('فاحص صغير لدوالك', 'A small checker for your functions'), `// try.mjs    node try.mjs
import { isDeepStrictEqual } from "node:util";

/** Calls fn with each input, and prints only what is wrong. */
function tryAll(fn, cases) {
  let right = 0;
  for (const { input, want } of cases) {
    const before = structuredClone(input);
    let got;
    try {
      got = fn(...input);
    } catch (error) {
      got = \`an error: \${error.message}\`;
    }
    const call = \`\${fn.name}(\${JSON.stringify(before).slice(1, -1)})\`;
    if (!isDeepStrictEqual(got, want)) console.log(\`\${call}\\n   should be \${JSON.stringify(want)}\\n   and it is \${JSON.stringify(got)}\`);
    else if (!isDeepStrictEqual(input, before)) console.log(\`\${call}\\n   is right, but it changed what it was lent\`);
    else right += 1;
  }
  console.log(\`\${fn.name}: \${right} of \${cases.length}\`);
}

// your functions
function total(items) {
  let sum = 0;
  for (const { bags, price } of items) sum += bags * price;
  return sum;
}
function top2(list) {
  return list.sort((a, b) => b - a).slice(0, 2);
}

tryAll(total, [
  { input: [[{ bags: 2, price: 92 }]], want: 184 },
  { input: [[]], want: 0 },
]);
tryAll(top2, [
  { input: [[1, 3, 2]], want: [3, 2] },
  { input: [[5]], want: [5] },
]);`, { node: 1 })
  ],
  words: [
    W('pure function', 'جوابها من مدخلها فقط، ولا أثر لها', 'a function that depends only on its input, and has no other effect', '`addTax` is a pure function.'),
    W('side effect', 'أي شيء تفعله الدالة غير الجواب', 'anything that a function does besides answering', 'Printing is a side effect.'),
    W('predictable', 'تعرف جوابه قبل أن يعمل', 'with a result that you know in advance', 'Pure code is predictable.'),
    W('refactor', 'رتّب الكود بلا تغيير ما يفعله', 'to tidy up code without changing what it does', 'Refactor in small steps.'),
    W('edge', 'الحد الذي تكثر عنده الأخطاء', 'the limit, where most mistakes are', 'Test the edge: 199.99 and 200.'),
    W('repeatable', 'يعطي النتيجة نفسها في كل مرة', 'with the same result each time', 'A test has to be repeatable.')
  ],
  read: [
    R('Node: assert', 'https://nodejs.org/api/assert.html', 'أدوات المقارنة الجاهزة للاختبارات.', 'The tools for comparing that are ready for tests.'),
    R('web.dev: Testing basics', 'https://web.dev/learn/testing', 'لماذا نختبر، وما الذي يستحق.', 'Why we test, and what is worth it.')
  ],
  challenge: B('اختر دالة واحدة من هذا الأسبوع، واكتب لها ست حواف من القائمة في الدرس الرابع، وبجانب كل واحدة ما **يجب** أن يخرج، قبل أن تناديها. ثم نادها. كم مرة اختلف ما توقعته؟ ومن كان المخطئ: أنت أم الدالة؟',
        'Choose one function of this week, and write six edges for it from the list in lesson four, with what **should** come out next to each, before you call it. Then call it. How often was it different from what you expected? And who was wrong: you, or the function?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet rate = 10;\nfunction f(n) {\n  return n * rate;\n}\nconst a = f(2);\nrate = 3;\nconsole.log(a, f(2));\n```', 'What does this code print?\n\n```js\nlet rate = 10;\nfunction f(n) {\n  return n * rate;\n}\nconst a = f(2);\nrate = 3;\nconsole.log(a, f(2));\n```'), ['20 6'], B('النداء نفسه بجوابين، لأن `rate` تأتي من الخارج.', 'The same call has two answers, as `rate` comes from outside.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nfunction next(step = 1) {\n  n += step;\n  return n;\n}\nnext();\nnext(5);\nconsole.log(next(), n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nfunction next(step = 1) {\n  n += step;\n  return n;\n}\nnext();\nnext(5);\nconsole.log(next(), n);\n```'), ['7 7'], B('كل نداء غيّر `n`: واحد، ثم ستة، ثم سبعة.', 'Each call changed `n`: one, then six, then seven.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst f = total => total > 200 ? 10 : 0;\nconsole.log(f(199), f(200), f(201));\n```', 'What does this code print?\n\n```js\nconst f = total => total > 200 ? 10 : 0;\nconsole.log(f(199), f(200), f(201));\n```'), ['0 0 10'], B('الحد نفسه ليس أكبر من نفسه، فلا خصم عند 200.', 'The limit is not greater than itself, so there is no discount at 200.'), {}),
    Q(B('أي دالة نقية؟', 'Which function is pure?'), [
      '`n => n * 2`',
      '`n => console.log(n)`',
      '`n => list.push(n)`',
      '`() => Date.now()`'
    ], B('الأولى جوابها من مدخلها فقط. والبقية تطبع أو تغيّر أو تسأل الساعة.', 'The first only depends on its input. The others print, change something or ask the clock.')),
    Q(B('اختبار نجح أمس وفشل اليوم، ولم يتغير الكود. أين تنظر أولاً؟', 'A test passed yesterday and fails today, and the code did not change. Where do you look first?'), [
      B('هل في الدالة ساعة؟', 'is there a clock in the function?'),
      B('هل الملف كبير؟', 'is the file too large?'),
      B('هل الأسماء طويلة؟', 'are the names too long?'),
      B('هل الذاكرة ممتلئة؟', 'is the memory full?')
    ], B('الوقت مدخل مخفي يتغير وحده. أدخله من الباب.', 'The time is a hidden input that changes by itself. Let it in by the door.')),
    Q(B('من أين تأتي بالجواب المطلوب في جدول الاختبار؟', 'Where do you get the wanted answer in a table of tests from?'), [
      B('من القاعدة المتفق عليها', 'from the rule that was agreed on'),
      B('مما تطبعه الدالة الآن', 'from what the function prints now'),
      B('من متوسط الأجوبة', 'from the mean of the answers'),
      B('من أول نداء ناجح', 'from the first call that works')
    ], B('ما تنسخه من الدالة يثبت أنها تفعل ما تفعله فقط.', 'What you copy from the function only proves that it does what it does.')),
    Q(B('الخصم من 200 فأكثر. أي ثلاث قيم تكشف أكثر؟', 'The discount begins at 200. Which three values show the most?'), [
      '199.99, 200, 200.01',
      '100, 300, 500',
      '1, 2, 3',
      '350, 351, 352'
    ], B('الخطأ بين `>` و`>=` لا يظهر إلا عند الحد نفسه.', 'A mistake between `>` and `>=` only shows at the limit itself.')),
    Q(B('وأنت ترتّب دالة وجدت فيها خطأً قديماً. ماذا تفعل؟', 'While you refactor a function you find an old mistake in it. What do you do?'), [
      B('تكتبه وتصلحه وحده بعدها', 'note it, and repair it after, by itself'),
      B('تصلحه مع الترتيب', 'repair it along with the tidying'),
      B('تحذف حالته من الجدول', 'remove its case from the table'),
      B('تبدأ الدالة من جديد', 'write the function anew')
    ], B('تغييران في وقت واحد يخفيان عنك أيهما كسر الجدول.', 'With two changes at once you do not know which of them broke the table.')),
    O(B('عميل بلّغ عن خطأ في الحساب. رتّب:', 'A customer reports a mistake in a sum. Put it in order.'), [
      B('أضف حالته إلى الجدول', 'add the case to the table'),
      B('شاهدها تفشل', 'watch it fail'),
      B('غيّر الدالة', 'change the function'),
      B('شاهد الجدول كله ينجح', 'watch the whole table pass'),
      B('احفظ الاثنين معاً بـgit', 'save both of them together with git')
    ], B('الفشل أولاً يثبت أن الحالة تختبر الخطأ حقاً.', 'To see it fail first proves that the case really tests the mistake.'))
  ]
};
