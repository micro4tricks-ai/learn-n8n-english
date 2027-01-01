// JavaScript week 8, day 1 — reading an error: its four parts, the kinds and what each of them says, the path of calls, the mistakes that give no error at all, and a report that another person or an assistant can use.
// Checked 2027-01-02 on Node 24 and in Edge; every message was printed by Node 24.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الخطأ يقول لك أين', 'The error tells you where'),
  goal: B('تقرأ رسالة الخطأ وتخرج منها بالمكان والنوع والسبب والطريق، وتعرف الأخطاء التي لا تقول شيئاً، وتكتب بلاغاً يستطيع أي شخص أو مساعد أن يعمل به.',
        'Read an error and get from it the place, the kind, the reason and the path, know the mistakes that say nothing, and write a report with which any person or assistant can work.'),
  learn: [
    L(B('الرسالة صديق', 'The message is a friend'),
      B('تكتب، وتشغّل، فيظهر سطر أحمر بالإنجليزية. أكثر المبتدئين يغلقون العين، ويغيّرون شيئاً، ويجرّبون.\n\nالمحترف يفعل شيئاً واحداً مختلفاً: **يقرأ**. في الرسالة أربعة أجوبة جاهزة:\n\n```text\nfile:///C:/shop/bill.mjs:2\nfunction total(order) { return order.items.map(price); }\n                                           ^\n\nTypeError: Cannot read properties of undefined (reading \'map\')\n    at total (file:///C:/shop/bill.mjs:2:44)\n    at file:///C:/shop/bill.mjs:4:43\n```\n\n1. **أين:** الملف `bill.mjs`، السطر 2، والحرف 44.\n2. **أي نوع:** `TypeError`.\n3. **ماذا:** لا أستطيع أن أقرأ `map` من `undefined`.\n4. **من أين جئنا:** السطر 4 نادى `total`.\n\nترجمها إلى جملتك: «ما **قبل** النقطة في `.map` غير موجود». قبل النقطة `order.items`. إذن هناك طلب بلا `items`. لم تلمس الكود بعد، وتعرف الآن ما تبحث عنه.\n\n**قاعدة:** الاسم في الرسالة بعد `reading` ليس المشكلة. المشكلة ما قبله.\n\nواقرأ **أول** خطأ. إذا ظهرت عشرة فغالباً الأول ولد التسعة.',
        'You write, you run, and a red line in English shows. Most beginners close their eyes, change something, and try again.\n\nA professional does one thing differently: they **read**. There are four answers in the message:\n\n```text\nfile:///C:/shop/bill.mjs:2\nfunction total(order) { return order.items.map(price); }\n                                           ^\n\nTypeError: Cannot read properties of undefined (reading \'map\')\n    at total (file:///C:/shop/bill.mjs:2:44)\n    at file:///C:/shop/bill.mjs:4:43\n```\n\n1. **Where:** the file `bill.mjs`, line 2, letter 44.\n2. **Which kind:** a `TypeError`.\n3. **What:** I can not read `map` from `undefined`.\n4. **How we got here:** line 4 called `total`.\n\nPut it into your own sentence: “what is **before** the dot of `.map` is not there”. Before the dot is `order.items`. So there is an order without `items`. You have not touched the code yet, and you know what to look for.\n\n**A rule:** the name after `reading` is not the problem. The problem is what comes before it.\n\nAnd read the **first** error. When there are ten, mostly the first one gave birth to the other nine.'),
      `const price = item => item.price * item.bags;
const total = order => order.items.map(price).reduce((a, b) => a + b, 0);

const orders = [
  { id: 7, items: [{ price: 92, bags: 2 }] },
  { id: 8 },
];
for (const order of orders) {
  console.log("#" + order.id, total(order));
}
console.log("this line never runs");`,
      B('السطر في الرسالة هو المكان الذي **وقع** فيه البرنامج، لا الذي أخطأ. الخطأ هنا في البيانات: الطلب 8. من يضيف `?.` في السطر 2 يسكت الرسالة، ويبقى طلب بلا أصناف في المتجر.', 'The line in the message is where the program **fell**, and not where the mistake was made. Here the mistake is in the data: order 8. Whoever adds a `?.` in line 2 silences the message, and an order without items stays in the shop.'), { run: 'js', err: 1 }),
    L(B('أربعة أنواع، وأربع بدايات', 'Four kinds, and four places to begin'),
      B('الكلمة الأولى تختصر نصف البحث:\n\n| النوع | يعني | ابدأ من |\n|---|---|---|\n| `SyntaxError` | اللغة لم تفهم الكتابة | القوس أو الفاصلة **قبل** المكان المذكور |\n| `ReferenceError` | اسم لا أعرفه | حرف مكتوب خطأ، أو اسم في مكان آخر |\n| `TypeError` | الشيء ليس من النوع الذي ظننت | اطبع القيمة التي قبل النقطة |\n| `RangeError` | رقم خارج الحدود | الرقم، أو دالة تنادي نفسها بلا نهاية |\n\n‏`SyntaxError` مختلفة: **لا يعمل أي سطر** من الملف، ولا حتى الأول. اللغة تقرأ الملف كله قبل أن تبدأ. والبقية تقع في أثناء العمل، فما قبلها عمل وطبع.\n\nوأشهر الرسائل وترجمتها:\n\n- ‏`x is not a function`: وضعت قوسين بعد شيء ليس دالة. غالباً اسم مكتوب خطأ، مثل `.lenght()`.\n- ‏`x is not defined`: لا يوجد هذا الاسم هنا.\n- ‏`Cannot access \'x\' before initialization`: استعملته فوق سطر `const`.\n- ‏`Assignment to constant variable`: غيّرت `const`.\n- ‏`x is not iterable`: أعطيت `for…of` أو النقاط الثلاث شيئاً ليس قائمة.\n- ‏`Maximum call stack size exceeded`: دالة تنادي نفسها ولا تتوقف.',
        'The first word saves half the search:\n\n| The kind | It means | Begin with |\n|---|---|---|\n| `SyntaxError` | the language did not understand the writing | the bracket or comma **before** the place it names |\n| `ReferenceError` | a name that I do not know | a letter that is wrong, or a name from some other place |\n| `TypeError` | the thing is not of the kind you thought | print the value before the dot |\n| `RangeError` | a number outside its limits | the number, or a function that calls itself without end |\n\nA `SyntaxError` is different: **not a single line** of the file runs, and not even the first. The language reads the whole file before it begins. The others happen while it runs, so what is above them has worked and printed.\n\nThe best known messages, and what they say:\n\n- `x is not a function`: you put brackets after something that is not a function. Mostly it is a name with a mistake, like `.lenght()`.\n- `x is not defined`: there is no such name here.\n- `Cannot access \'x\' before initialization`: you used it above the line of its `const`.\n- `Assignment to constant variable`: you changed a `const`.\n- `x is not iterable`: you gave a `for…of` or the three dots something that is not a list.\n- `Maximum call stack size exceeded`: a function calls itself, and does not stop.'),
      `const tries = {
  "a wrong letter in a name": () => totl + 1,
  "a name above its const": () => { const sum = rate * 2; const rate = 15; return sum; },
  "brackets after a text": () => "House blend".length(),
  "a field of nothing": () => ({}).customer.name,
  "a const that changes": () => { const fee = 25; fee = 30; },
  "a record in for...of": () => { for (const x of { a: 1 }) console.log(x); },
  "minus one times": () => "-".repeat(-1),
  "a function without an end": () => { const again = () => again() + 1; return again(); },
};
for (const [what, run] of Object.entries(tries)) {
  try {
    run();
  } catch (error) {
    console.log(\`\${what}\\n   \${error.name}: \${error.message}\`);
  }
}`,
      B('‏`Unexpected end of input` تعني قوساً مفتوحاً لم يُغلق، والسطر المذكور هو **آخر سطر** في الملف. لا تبحث هناك. ابحث عن آخر مكان غيّرته، أو دع VS Code يرتّب المسافات: أول سطر يبدو مكانه غريباً بعده القوس الناقص.', '`Unexpected end of input` means a bracket that was opened and not closed, and the line it names is **the last line** of the file. Do not look there. Look at the last place that you changed, or let VS Code put the spaces in order: the bracket is missing just before the first line that looks out of place.'), { run: 'js' }),
    L(B('طريق النداءات', 'The path of calls'),
      B('الأسطر التي تبدأ بـ`at` هي الطريق الذي وصلنا به. اسمها **stack trace**، واقرأها هكذا:\n\n- **الأعلى** آخر ما حدث: هنا وقع.\n- **ما تحته** من ناداه، ثم من نادى من ناداه.\n\n```text\nTypeError: Cannot read properties of undefined (reading \'toFixed\')\n    at money (shop.mjs:1:30)\n    at line (shop.mjs:2:48)\n    at Array.map (<anonymous>)\n    at printBill (shop.mjs:3:38)\n```\n\n‏`money` دالة من سطر واحد، وتعمل منذ شهر. فهل الخطأ فيها؟ لا. وصلتها `undefined`. من أرسلها؟ **انزل سطراً:** ‏`line`. ومن أين جاءت بها؟\n\nهذه هي الحركة كلها: من الأعلى إلى الأسفل، وعند كل سطر سؤال واحد: «هل القيمة كانت سليمة هنا؟». أول مكان كانت فيه سليمة ثم فسدت بعده هو مكان الخطأ.\n\n**ما الذي تتجاوزه؟** أسطراً ليست ملفاتك: `node:internal`، و`<anonymous>`، و`node_modules`. كود غيرك جرّبه ملايين. ابدأ من أول سطر فيه اسم ملفك.\n\n**ولماذا أعطينا الدوال أسماء؟** لهذا. ‏`at priceOf` تقول لك شيئاً، و`at <anonymous>` لا تقول.',
        'The lines that begin with `at` are the path by which we got here. Its name is a **stack trace**, and you read it so:\n\n- **The top** is the last thing that happened: it fell here.\n- **Below it** is who called that, and then who called the caller.\n\n```text\nTypeError: Cannot read properties of undefined (reading \'toFixed\')\n    at money (shop.mjs:1:30)\n    at line (shop.mjs:2:48)\n    at Array.map (<anonymous>)\n    at printBill (shop.mjs:3:38)\n```\n\n`money` is a function of one line that has worked for a month. Is the mistake in it? No. An `undefined` came to it. Who sent that? **Go down a line:** `line`. And where did it get it from?\n\nThat is the whole movement: from the top down, and at each line one question: “was the value good here?”. The mistake is right after the last place where it was good.\n\n**What do you pass over?** Lines that are not in your files: `node:internal`, `<anonymous>`, `node_modules`. Millions have tried that code. Begin with the first line that has the name of your file.\n\n**And why did we give functions names?** For this. `at priceOf` tells you something, and `at <anonymous>` does not.'),
      `const money = amount => amount.toFixed(2);
const line = item => item.name.padEnd(12) + money(item.price);
const printBill = order => order.items.map(line).join("\\n");

const order = {
  id: 7,
  items: [{ name: "House blend", price: 92 }, { name: "Gift box", prise: 150 }],
};
try {
  console.log(printBill(order));
} catch (error) {
  const path = error.stack.split("\\n").filter(l => l.includes("main.mjs")).map(l => l.trim().split(" ")[1]);
  console.log(error.message);
  console.log(path.slice(0, 3));
}
console.log(order.items.filter(item => item.price === undefined));`,
      B('تُصلح `money` لتعيد `0.00` عند `undefined`، فيختفي الخطأ، وتصل علبة الهدايا إلى العميل مجاناً. الإصلاح في المكان الذي وقع فيه البرنامج يحوّل خطأ أحمر إلى خسارة صامتة. أصلح من أين جاءت القيمة: `prise`.', 'You repair `money` so that it gives `0.00` for an `undefined`. The error is gone, and the gift box goes to the customer for free. A repair at the place where the program fell turns a red error into a silent loss. Repair where the value came from: `prise`.'), { node: 1 }),
    L(B('الأخطاء التي لا تقول شيئاً', 'The mistakes that say nothing'),
      B('الخطأ الأحمر كريم: يوقفك ويقول أين. الأسوأ برنامج يعمل **ويكذب**.\n\nتعرف أكثرهم من الأسابيع الماضية. هذه قائمتهم في مكان واحد:\n\n| ما تراه | السبب غالباً |\n|---|---|\n| `NaN` | حساب مع نص أو `undefined` |\n| `undefined` في جملة | خانة مكتوبة خطأ، أو `return` ناقصة |\n| `"9225"` بدل 117 | جمع نص مع رقم |\n| الفرع كله دائماً صحيح | `=` مكان `===`، أو دالة بلا قوسين |\n| قائمة انقلب ترتيبها | `sort` على قائمة يستعملها غيرك |\n| أقل من المتوقع بواحد | `<` مكان `<=`، أو العكس |\n| لا شيء على الإطلاق | الدالة لم تُنادَ |\n\nولا يوجد سطر ولا رسالة. فمن يكتشفها؟ **رقم تعرفه قبل التشغيل.** احسب حالة واحدة بيدك، وقارن. مجموع السطور بمجموع القائمة. وعدد ما دخل بعدد ما خرج.\n\nوالأفضل أن تحوّل الصمت إلى ضجيج. سطر واحد عند باب الدالة يقول: «هذا ليس رقماً، ولن أكمل». تعلمت `throw` في الأسبوع السادس، وهذا مكانها.',
        'A red error is generous: it stops you, and says where. Worse is a program that works **and lies**.\n\nYou know most of these from the past weeks. Here they are in one place:\n\n| What you see | The likely reason |\n|---|---|\n| `NaN` | a sum with a text or an `undefined` |\n| `undefined` in a sentence | a field with a wrong letter, or a missing `return` |\n| `"9225"` in place of 117 | a text and a number put together |\n| a condition that is always true | a `=` in place of a `===`, or a function without brackets |\n| a list that turned round | a `sort` on a list that others use |\n| one less than expected | a `<` in place of a `<=`, or the other way round |\n| nothing at all | the function was not called |\n\nThere is no line, and no message. So who finds them? **A number that you know before you run it.** Work out one case by hand, and compare. The sum of the lines with the sum of the list. How many went in with how many came out.\n\nBetter still, turn the silence into noise. One line at the door of a function says: “this is not a number, and I will not go on”. You learned `throw` in week 6, and this is its place.'),
      `const order = { bags: "2", price: 92, fee: "25" };

const quiet = o => o.bags * o.price + o.fee;
console.log("quiet:", quiet(order), "| by hand it is", 2 * 92 + 25);

const loud = o => {
  for (const field of ["bags", "price", "fee"]) {
    if (typeof o[field] !== "number") throw new TypeError(\`\${field} has to be a number, and it is \${JSON.stringify(o[field])}\`);
  }
  return o.bags * o.price + o.fee;
};
console.log("with numbers:", loud({ bags: 2, price: 92, fee: 25 }));
console.log(loud(order));`,
      B('‏`quiet` أعطت `18425`، وهو رقم معقول الشكل في تقرير كبير. لا أحد يراه. برنامج يتوقف يُصلح في ساعة، وبرنامج يكذب يُكتشف عند المحاسب بعد شهرين.', '`quiet` gave `18425`, which looks like a reasonable number in a long report. Nobody sees it. A program that stops is repaired in an hour, and a program that lies is found by the accountant two months later.'), { run: 'js', err: 1 }),
    L(B('بلاغ يستطيع غيرك أن يعمل به', 'A report that others can work with'),
      B('«الموقع لا يعمل». هذه رسالة حقيقية، ولا يستطيع أحد أن يفعل بها شيئاً.\n\nالبلاغ الجيد خمسة أجزاء:\n\n1. **ماذا فعلت**، خطوة خطوة، حتى يكررها غيرك.\n2. **ماذا انتظرت.**\n3. **ماذا حدث** فعلاً، بالرقم.\n4. **الرسالة كاملة**، منسوخة نصاً. لا صورة، ولا «خطأ في map».\n5. **المكان:** الملف، والنسخة، وهل يحدث دائماً؟\n\n```text\nSteps:    1. open the cart  2. add 2 x House blend  3. choose Jeddah\nExpected: 214.00 (184 + 30)\nGot:      18430\nError:    none, only the wrong number\nWhere:    cart.mjs of 2 January, Node 24. Each time, and only for Jeddah.\n```\n\nمن يقرأ هذا يعرف الجواب تقريباً: نص أُضيف إلى رقم، في رسوم جدة.\n\n**ولمساعد الذكاء الاصطناعي؟** البلاغ نفسه بالضبط. ‏«أصلح الكود» تجعله يخمّن، ويغيّر ما لا يلزم. والأجزاء الخمسة مع الملف تجعله يجد. واطلب منه السبب قبل الإصلاح. ثم كرّر الخطوات بنفسك، فأنت من سيقول إنها صارت 214.\n\nولا ترسل مع البلاغ كلمات سر، ولا أسماء عملاء وجوالاتهم. استعمل بيانات مخترعة تكرر المشكلة نفسها.\n\n**وفائدة أخيرة:** نصف الأخطاء تجدها وأنت تكتب البلاغ، قبل أن ترسله.',
        '“The site does not work.” This is a real message, and nobody can do anything with it.\n\nA good report has five parts:\n\n1. **What you did**, step by step, so that others can repeat it.\n2. **What you expected.**\n3. **What happened** in fact, with the number.\n4. **The whole message**, copied as text. No picture, and no “an error in map”.\n5. **Where:** the file, the version, and does it happen each time?\n\n```text\nSteps:    1. open the cart  2. add 2 x House blend  3. choose Jeddah\nExpected: 214.00 (184 + 30)\nGot:      18430\nError:    none, only the wrong number\nWhere:    cart.mjs of 2 January, Node 24. Each time, and only for Jeddah.\n```\n\nWhoever reads this nearly knows the answer: a text was added to a number, in the fee of Jeddah.\n\n**And for an AI assistant?** Exactly the same report. “Repair the code” makes it guess, and change what does not need it. The five parts together with the file make it find. Ask it for the reason before the repair. And then repeat the steps yourself, as you are the one who will say that it is 214 now.\n\nDo not send passwords with a report, or names and phones of customers. Use invented data that gives the same problem.\n\n**One last use:** half of all mistakes you find while you write the report, before you send it.'),
      `const fees = { RYD: 25, JED: "30" };
const toPay = (bags, city) => bags * 92 + fees[city];

const report = ({ steps, expected, got, error = "none", where }) => [
  "Steps:    " + steps.map((s, i) => \`\${i + 1}. \${s}\`).join("  "),
  "Expected: " + expected,
  "Got:      " + JSON.stringify(got),
  "Error:    " + error,
  "Where:    " + where,
].join("\\n");

const cases = Object.keys(fees).map(city => \`\${city} \${JSON.stringify(toPay(2, city))}\`);
console.log(report({
  steps: ["toPay(2, \\"JED\\")"],
  expected: 2 * 92 + 30,
  got: toPay(2, "JED"),
  where: "each time. All the cities: " + cases.join(", "),
}));`,
      B('«جرّبته مع الرياض وهو سليم» أهم سطر في البلاغ كله. ما يعمل يساوي ما لا يعمل: الفرق بينهما هو مكان الخطأ. اكتب دائماً حالة واحدة سليمة بجانب الحالة المكسورة.', '“I tried it with Riyadh, and that is fine” is the most important line of the whole report. What works is worth as much as what does not: the mistake is in the difference between them. Always write one good case next to the broken one.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف `items: []` إلى الطلب 8. ماذا يطبع السطران الأخيران؟', 'In the first example give order 8 an `items: []`. What do the last two lines print?', '‏`#8 0` ثم `this line never runs`.', '`#8 0`, and then `this line never runs`.'),
    P('في المثال الثاني قل بصوت عالٍ ترجمة كل رسالة قبل أن تنظر إلى الجدول.', 'In the second example say aloud what each message means before you look at the table.', 'ثماني رسائل، ونوعان منها `RangeError`.', 'There are eight messages, and two of them are a `RangeError`.'),
    P('في المثال الثالث أصلح الكلمة الخاطئة في البيانات وشغّله.', 'In the third example repair the wrong word in the data, and run it.', '‏`price: 150`، فيُطبع سطران وقائمة فارغة.', '`price: 150`, and it prints two lines and an empty list.'),
    P('في المثال الرابع احذف الفحص من `loud`. ماذا تكسب وماذا تخسر؟', 'In the fourth example take the check out of `loud`. What do you gain, and what do you lose?', 'يختفي الأحمر ويعود `18425`. لم تكسب شيئاً.', 'The red is gone, and `18425` is back. You gained nothing.'),
    P('في المثال الخامس أضف مدينة `AHB: 45`. هل تساعد قارئ البلاغ؟', 'In the fifth example add a city `AHB: 45`. Does it help the reader of the report?', 'نعم: مدينتان رقم وواحدة نص بين علامتين.', 'Yes: two cities are a number, and one is a text in quotes.'),
    P('احفظ في ملف `errors.txt` أول خطأ حقيقي يقع معك اليوم: الرسالة، والسبب، والإصلاح.', 'Keep in a file `errors.txt` the first real error that you meet today: the message, the reason and the repair.', 'بعد شهر تصير مرجعك الأول، لأن الأخطاء تتكرر.', 'In a month it is the first place where you look, because mistakes come back.')
  ],
  drills: [
    D(B('الدالة تقف عند سطر بلا سعر. اجعلها ترمي `Error` رسالتها `no price: Gift box` باسم الصنف.', 'The function stops at a line without a price. Make it throw an `Error` with the message `no price: Gift box`, with the name of the item.'),
      `function line(item) {
  return item.name + ' ' + item.price.toFixed(2);
}`,
      { test: `expect(line({ name: 'Cups', price: 35 }), 'Cups 35.00', 'with a price')
expect(line({ name: 'Free cup', price: 0 }), 'Free cup 0.00', 'the price is zero')
let message = 'no error'
try { line({ name: 'Gift box' }) } catch (e) { message = e.message }
expect(message, 'no price: Gift box', 'without a price')` },
      [B('اسأل عن `undefined` قبل أن تستعمله.', 'Ask about `undefined` before you use it.'), B('‏`if (item.price === undefined) throw new Error(`no price: ${item.name}`);`', '`if (item.price === undefined) throw new Error(`no price: ${item.name}`);`')],
      `function line(item) {
  if (item.price === undefined) throw new Error(\`no price: \${item.name}\`);
  return item.name + ' ' + item.price.toFixed(2);
}`),
    D(B('في هذا الكود ثلاثة أخطاء تعطي رسائل. شغّل، واقرأ، وأصلح، وأعد.', 'There are three mistakes with messages in this code. Run, read, repair, and again.'),
      `const prices = [92, 110];
const sum = 0;
for (const price of prices) sum += price;
const text = sum.toFixd(2);
console.log(txt);`,
      { test: `expect(text, '202.00', 'the text')` },
      [B('الأول عن `const`، والثاني عن اسم دالة، والثالث عن اسم.', 'The first is about a `const`, the second about the name of a function, the third about a name.'), B('‏`let sum`، و`toFixed`، و`text`.', '`let sum`, `toFixed` and `text`.')],
      `const prices = [92, 110];
let sum = 0;
for (const price of prices) sum += price;
const text = sum.toFixed(2);
console.log(text);`),
    D(B('لا رسالة هنا، والجواب خاطئ: `"18425"`. اجعله 209 حتى لو جاءت الأرقام نصوصاً.', 'There is no message here, and the answer is wrong: `"18425"`. Make it 209, also when the numbers come as texts.'),
      `function toPay(order) {
  return order.bags * order.price + order.fee;
}`,
      { test: `expect(toPay({ bags: '2', price: '92', fee: '25' }), 209, 'three texts')
expect(toPay({ bags: 2, price: 92, fee: 0 }), 184, 'numbers')` },
      [B('الضرب يحوّل النص، والجمع يلصقه.', 'Multiplying changes a text into a number, and adding glues it on.'), B('‏`+ Number(order.fee)`', '`+ Number(order.fee)`')],
      `function toPay(order) {
  return Number(order.bags) * Number(order.price) + Number(order.fee);
}`),
    D(B('اكتب `firstOwnLine(stack, file)`: أول سطر في الطريق فيه اسم الملف، بلا مسافات حوله، أو `null`.', 'Write `firstOwnLine(stack, file)`: the first line of the path that has the name of the file, with no spaces around it, or `null`.'),
      `function firstOwnLine(stack, file) {
  return stack.split('\\n')[0];
}`,
      { test: `const stack = 'TypeError: x\\n    at Array.map (<anonymous>)\\n    at total (bill.mjs:2:44)\\n    at bill.mjs:4:43'
expect(firstOwnLine(stack, 'bill.mjs'), 'at total (bill.mjs:2:44)', 'the first own line')
expect(firstOwnLine(stack, 'other.mjs'), null, 'no own line')` },
      [B('‏`find` على السطور، ثم `?.trim()`.', 'A `find` over the lines, and then `?.trim()`.'), B('‏`stack.split(\'\\n\').find(l => l.includes(file))?.trim() ?? null`', '`stack.split(\'\\n\').find(l => l.includes(file))?.trim() ?? null`')],
      `function firstOwnLine(stack, file) {
  return stack.split('\\n').find(l => l.includes(file))?.trim() ?? null;
}`),
    D(B('اكتب `kindOf(work)`: تشغّل الدالة، وتعيد اسم نوع الخطأ، أو `"ok"` إذا لم يقع.', 'Write `kindOf(work)`: it runs the function and gives back the name of the kind of error, or `"ok"` when there is none.'),
      `function kindOf(work) {
  work();
  return 'ok';
}`,
      { test: `expect(kindOf(() => 1), 'ok', 'no error')
expect(kindOf(() => null.x), 'TypeError', 'a field of null')
expect(kindOf(() => nobody), 'ReferenceError', 'an unknown name')
expect(kindOf(() => '-'.repeat(-1)), 'RangeError', 'minus one')` },
      [B('ضع النداء داخل `try`.', 'Put the call into a `try`.'), B('‏`catch (error) { return error.name; }`', '`catch (error) { return error.name; }`')],
      `function kindOf(work) {
  try {
    work();
    return 'ok';
  } catch (error) {
    return error.name;
  }
}`)
  ],
  code: [
    C(B('قالب بلاغ جاهز للنسخ', 'A report form that is ready to copy'), `Title:    one line: what is wrong, and where
Steps:    1. ...
          2. ...
Expected: ...            (a number or a sentence, and how you know it)
Got:      ...            (copied, and not from memory)
Error:    ...            (the whole text, with the lines that begin with "at")
Works:    ...            (the nearest case that is fine)
Where:    file, version or date, Node or browser with its version
How often: each time / sometimes / once
Tried:    ...            (what you changed, and what happened)

Before you send it: no passwords, no keys, no names or phones of customers.`, { show: 1, lang: 'text' })
  ],
  words: [
    W('bug', 'خطأ في برنامج', 'a mistake in a program', 'We found the bug in the fee of Jeddah.'),
    W('stack trace', 'طريق النداءات إلى الخطأ', 'the path of calls that led to an error', 'Read the stack trace from the top.'),
    W('symptom', 'ما تراه من المشكلة', 'what you see of a problem', 'The wrong sum is only the symptom.'),
    W('expected', 'ما انتظرته', 'what you thought would happen', 'Expected 214, got 18430.'),
    W('actual', 'ما حدث فعلاً', 'what really happened', 'The actual result is a text.'),
    W('report', 'بلاغ مكتوب', 'a written account of what happened', 'A good report has the steps in it.')
  ],
  read: [
    R('MDN: JavaScript error reference', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors', 'صفحة لكل رسالة: لماذا تظهر، ومثال مكسور ومثال سليم.', 'A page for each message: why it shows, with a broken example and a good one.'),
    R('MDN: What went wrong?', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong', 'تمرين كامل: لعبة صغيرة مكسورة تصلحها خطوة خطوة.', 'A complete exercise: a small broken game that you repair step by step.')
  ],
  challenge: B('خذ برنامجاً يعمل من الأسابيع الماضية، واكسره عمداً خمس مرات: احذف قوساً، وغيّر حرفاً في اسم، واحذف خانة من سجل، وضع نصاً مكان رقم، وانسَ `return`. اكتب لكل مرة: أي رسالة ظهرت؟ وهل قالت الحقيقة؟ وأيها لم يقل شيئاً؟',
        'Take a program from the past weeks that works, and break it five times on purpose: remove a bracket, change a letter in a name, take a field out of a record, put a text in place of a number, and forget a `return`. Write each time which message showed, and whether it told the truth. Which of them said nothing?'),
  quiz: [
    T(B('`TypeError: Cannot read properties of undefined (reading \'city\')`. السطر هو `order.customer.city`. ما الذي هو `undefined`؟ اكتبه.', '`TypeError: Cannot read properties of undefined (reading \'city\')`. The line is `order.customer.city`. What is `undefined`? Write it.'), ['order.customer', '`order.customer`', 'customer'], B('ما قبل النقطة الأخيرة. ولو كان `order` لقالت `reading \'customer\'`.', 'What is before the last dot. If it were `order`, it would say `reading \'customer\'`.'), {}),
    T(B('استعملت `total` فوق السطر `const total = 5`. ما نوع الخطأ؟ اكتب الكلمة.', 'You used `total` above the line `const total = 5`. Which kind of error is it? Write the word.'), ['ReferenceError', 'referenceerror', 'Reference Error'], B('‏`Cannot access \'total\' before initialization`: الاسم موجود، ولم يحن وقته.', '`Cannot access \'total\' before initialization`: the name is there, and it is too early for it.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst seen = [];\ntry {\n  const a = "5";\n  seen.push(a + 1);\n  a.push(2);\n  seen.push("end");\n} catch (e) {\n  seen.push(e.name);\n}\nconsole.log(seen.join(" "));\n```', 'What does this code print?\n\n```js\nconst seen = [];\ntry {\n  const a = "5";\n  seen.push(a + 1);\n  a.push(2);\n  seen.push("end");\n} catch (e) {\n  seen.push(e.name);\n}\nconsole.log(seen.join(" "));\n```'), ['51 TypeError'], B('الجمع لصق النصين بلا خطأ، ثم وقفت `push` لأن النص ليس قائمة.', 'Adding glued the texts with no error, and then `push` stopped, as a text is no list.'), {}),
    Q(B('ملف فيه `SyntaxError` في السطر 40. ماذا طُبع من السطور التي قبله؟', 'A file has a `SyntaxError` in line 40. What was printed by the lines above it?'), [
      B('لا شيء', 'nothing'),
      B('كل ما قبل السطر 40', 'all of it, up to line 40'),
      B('السطر الأول فقط', 'only the first line'),
      B('ما قبله بلا ألوان', 'all of it, without colours')
    ], B('اللغة تقرأ الملف كله أولاً. إذا لم تفهمه لا تبدأ.', 'The language reads the whole file first. When it does not understand it, it does not begin.')),
    Q(B('أعلى سطر في الطريق داخل `node:internal`. من أين تبدأ؟', 'The top line of the path is in `node:internal`. Where do you begin?'), [
      B('أول سطر فيه ملفك', 'the first line with your own file'),
      B('السطر الأعلى نفسه', 'that line at the very top, itself'),
      B('آخر سطر في القائمة', 'the last line of the list'),
      B('إعادة تثبيت Node', 'installing Node again')
    ], B('كود Node جرّبه الملايين. الأقرب أنك أعطيته شيئاً غريباً.', 'Millions have tried the code of Node. It is more likely that you gave it something strange.')),
    Q(B('أضفت `?.` فاختفى الخطأ وصار في التقرير `undefined`. ماذا فعلت؟', 'You added a `?.`, the error is gone, and the report has an `undefined`. What did you do?'), [
      B('أسكتّ الرسالة وبقي السبب', 'silenced the message, and the reason is still there'),
      B('أصلحت السبب وبقي شكل العرض', 'repaired the reason, and only the look is left'),
      B('غيّرت نوع الخطأ إلى نوع أخف', 'changed it into an error of a lighter kind'),
      B('جعلت البرنامج أسرع في الحالات العادية', 'made the program faster for the normal cases')
    ], B('السؤال هو لماذا القيمة غير موجودة، لا كيف تمر فوقها.', 'The question is why the value is not there, and not how to step over it.')),
    Q(B('أي بلاغ يستطيع غيرك أن يعمل به؟', 'With which report can somebody else work?'), [
      B('«كيسان إلى جدة: 18430 بدل 214»', '“2 bags to Jeddah: 18430, not 214”'),
      B('«السلة لا تعمل من أمس»', '“the cart does not work since yesterday”'),
      B('«يوجد خطأ في الحساب أحياناً»', '“the sum is wrong now and then”'),
      B('«أصلحوا رسوم التوصيل بسرعة»', '“repair the delivery fees quickly”')
    ], B('فيه خطوات ورقم خرج ورقم منتظر، فيستطيع أن يكرره.', 'It has the steps, the number that came and the one expected, so it can be repeated.')),
    Q(B('لماذا تكتب في البلاغ حالة سليمة أيضاً؟', 'Why do you put a case that works into the report too?'), [
      B('الخطأ في الفرق بين الحالتين', 'the mistake is in what differs'),
      B('حتى يبدو البلاغ أطول', 'so that the report looks longer'),
      B('لأن البرنامج يحتاج إليها', 'because the program needs it'),
      B('لتثبت أنك جرّبت كثيراً', 'to show that you have tried a lot')
    ], B('الرياض سليمة وجدة مكسورة: فانظر إلى ما يختلف بينهما.', 'Riyadh is fine and Jeddah is broken, so look at what is different between them.')),
    O(B('ظهر خطأ أحمر. رتّب ما تفعله:', 'A red error shows. Put in order what you do.'), [
      B('اقرأ النوع والرسالة كاملة', 'read the kind and the whole message'),
      B('اذهب إلى أول سطر من ملفك', 'go to the first line of your own file'),
      B('اطبع القيمة التي قبل النقطة', 'print the value before the dot'),
      B('اتبعها إلى حيث فسدت', 'follow it to where it went bad'),
      B('أصلح هناك وشغّل من جديد', 'repair it there, and run again')
    ], B('القراءة قبل الطباعة، والطباعة قبل التغيير.', 'Reading comes before printing, and printing before changing.'))
  ]
};
