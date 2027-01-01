// JavaScript week 3, day 2 — one value and many cases: switch and the missing break, a table in place of a chain, the value that nobody listed, and when each of the three fits.
// Checked 2027-01-01 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قيمة واحدة وحالات كثيرة', 'One value, many cases'),
  goal: B('تختار بين `if` و`switch` والجدول، وتكتشف `break` المنسية قبل أن يراها عميل، وتقرر ماذا يحدث لقيمة لم يتوقعها أحد.',
        'Choose between `if`, `switch` and a table, find a forgotten `break` before a customer does, and decide what happens to a value that nobody expected.'),
  learn: [
    L(B('قيمة واحدة وحالات كثيرة: `switch`', 'One value, many cases: `switch`'),
      B('حالة الطلب كلمة واحدة: `new` أو `paid` أو `sent` أو `cancelled`. ولكل كلمة رسالة. يمكنك أن تكتب أربع مرات `else if (status === ...)`. والاسم نفسه يتكرر في كل سطر.\n\n`switch` تسأل مرة واحدة، ثم تقفز إلى الحالة التي تساوي القيمة:\n\n- `switch (status) {` القيمة التي تسأل عنها.\n- `case "paid":` إذا كانت تساوي هذا. والمقارنة بـ`===`، فالنوع مهم.\n- الأسطر التي تُنفَّذ.\n- `break;` اخرج من `switch`.\n- `default:` لكل ما لم يُذكر، كـ`else` الأخيرة.\n\n**متى لا تصلح؟** حين يكون السؤال «أكبر من» أو يجمع شيئين. الخصم من 200 ومن 500 ليس حالات، بل حدود. هناك `if`.',
        'The status of an order is one word: `new`, `paid`, `sent` or `cancelled`. Each word has its message. You can write `else if (status === ...)` four times, with the same name again in each line.\n\n`switch` asks once, and then jumps to the case that is equal to the value:\n\n- `switch (status) {` is the value that you ask about.\n- `case "paid":` when it is equal to this. It compares with `===`, so the type matters.\n- The lines to run.\n- `break;` leaves the `switch`.\n- `default:` is for all that was not named, like the last `else`.\n\n**When does it not fit?** When the question is “more than”, or puts two things together. A discount from 200 and from 500 has no cases, it has limits. There you use `if`.'),
      `const status = "sent";
switch (status) {
  case "new":
    console.log("We have your order.");
    break;
  case "paid":
    console.log("Paid. We are packing it.");
    break;
  case "sent":
    console.log("It is on its way.");
    break;
  default:
    console.log("Unknown status:", status);
}`,
      B('‏`case` تقارن بالنوع أيضاً. قيمة من خانة هي `"2"`، و`case 2:` لا تساويها، فتذهب إلى `default`. حوّل قبل `switch`.', '`case` compares the type as well. A value from a box is `"2"`, and `case 2:` is not equal to it, so it goes to `default`. Convert before the `switch`.'), { run: 'js' }),
    L(B('‏`break` المنسية', 'The forgotten `break`'),
      B('ماذا لو نسيت `break`؟ لا يتوقف الحاسوب عند `case` التالية، ولا يسأل عنها. **يستمر في النزول** وينفّذ أسطرها أيضاً، حتى يجد `break` أو القوس الأخير.\n\nفي المثال طلب مدفوع، ونسي الكاتب `break` بعد `paid`. فأخذ العميل رسالتين، والثانية عن إعادة المال لا تخصه! ولا رسالة خطأ، لأن هذا مسموح في اللغة.\n\nولماذا هو مسموح؟ لأنه مفيد في حالة واحدة: كلمات كثيرة لها الجواب نفسه. تكتب `case` تحت `case` بلا أسطر بينهما:\n\n- `case "Fri":`\n- `case "Sat":` ثم السطر المشترك و`break`.\n\nقاعدة: إما `case` فارغة تماماً، وإما `case` آخرها `break`. لا شيء بينهما.',
        'What when you forget the `break`? The computer does not stop at the next `case`, and it does not ask about it. It **goes on falling** and runs those lines too, until it finds a `break` or the last brace.\n\nIn the example an order is paid, and the writer forgot the `break` after `paid`. So the customer got two messages, and the one about the refund was not meant for this order! There is no error, as the language allows it.\n\nAnd why does it allow it? Because it is useful in one situation: many words with the same answer. You write one `case` under another with no lines in between:\n\n- `case "Fri":`\n- `case "Sat":` and then the shared line and the `break`.\n\nA rule: a `case` is either quite empty, or it ends with a `break`. There is nothing in between.'),
      `const status = "paid";
switch (status) {
  case "paid":
    console.log("Paid. We are packing it.");   // no break here
  case "cancelled":
    console.log("Your refund is on its way.");
    break;
}

const day = "Sat";
switch (day) {
  case "Fri":
  case "Sat":
    console.log("Weekend: open from 14:00");
    break;
  default:
    console.log("Open from 8:00");
}`,
      B('هذا الخطأ لا يظهر إلا في الحالة التي نسيت فيها `break`. فإذا جرّبت حالة واحدة فقط فلن تراه. جرّب **كل** `case` مرة.', 'This mistake only shows in the case where the `break` is missing. When you try one case only, you will not see it. Try **each** `case` once.'), { run: 'js' }),
    L(B('جدول بدل السلسلة', 'A table in place of a chain'),
      B('رسوم التوصيل لسبع مدن. بـ`switch` هي 21 سطراً، وكل مدينة جديدة ثلاثة أسطر أخرى. لكن لا يوجد قرار هنا! هي **قائمة**: مدينة ومقابلها رقم. فاكتبها كقائمة:\n\n`const fees = { RYD: 25, JED: 30, DMM: 30 };`\n\nبين `{ }` أزواج: **مفتاح** ثم `:` ثم قيمة، وبين الأزواج فواصل. هذا كائن، وقد رأيت مثله في `order.paid`. في الأسبوع 5 تتعمق فيه. اليوم تحتاج إلى شيء واحد: كيف تقرأ منه.\n\n- `fees.RYD` إذا كنت تعرف المفتاح وأنت تكتب.\n- `fees[city]` إذا كان المفتاح **في اسم**. القوسان يعنيان: اقرأ ما في `city`، وابحث عنه.\n\nماذا كسبت؟ البيانات في مكان، والعمل في مكان. تضيف هدى مدينة بسطر واحد، ولا تلمس الكود. ومن يقرأ الجدول يفهمه ولو لم يكن مبرمجاً.',
        'The delivery fee for seven cities. With `switch` it is 21 lines, and each new city is three more. But there is no decision here! It is **a list**: a city, and its number. So write it as a list:\n\n`const fees = { RYD: 25, JED: 30, DMM: 30 };`\n\nBetween the `{ }` there are pairs: **a key**, then `:`, then a value, with commas between the pairs. This is an object, and you saw one in `order.paid`. In week 5 you go deeper. Today you need one thing: how to read from it.\n\n- `fees.RYD` when you know the key while you write.\n- `fees[city]` when the key is **in a name**. The brackets mean: read what is in `city`, and look for it.\n\nWhat did you gain? The data is in one place, and the work in another. Huda adds a city with one line, and does not touch the code. And whoever reads the table understands it, even without being a programmer.'),
      `const fees = { RYD: 25, JED: 30, DMM: 30, AHB: 45 };
const city = "JED";
console.log(fees.RYD);
console.log(fees[city]);
console.log(fees.city);        // looks for a key that is called city

const messages = {
  new: "We have your order.",
  paid: "Paid. We are packing it.",
  sent: "It is on its way.",
};
console.log(messages["sent"]);`,
      B('‏`fees.city` لا تعني «المدينة التي في `city`». تعني مفتاحاً اسمه `city`، وهو غير موجود، فتأخذ `undefined` بلا رسالة. اسم متغير؟ قوسان.', '`fees.city` does not mean “the city that is in `city`”. It means a key with the name `city`, and there is none, so you get `undefined` and no message. A name that varies? Brackets.'), { run: 'js' }),
    L(B('ما لم يذكره أحد', 'What nobody listed'),
      B('كتب عميل `TIF`، وهي ليست في الجدول. `fees["TIF"]` تعطي `undefined`، و`185 + undefined` تعطي `NaN`. فوصلت للعميل رسالة: `To pay: NaN SAR`.\n\nكل جدول وكل `switch` يحتاج إلى جواب عن سؤال واحد: **ماذا عن قيمة لا نعرفها؟** وعندك ثلاثة أجوبة، والاختيار قرار عمل:\n\n| الجواب | الكود | متى |\n|---|---|---|\n| قيمة عامة | `fees[city] ?? 40` | حين توجد رسوم «لباقي المدن» فعلاً |\n| ارفض | `if (fee === undefined) …` | حين يكون التخمين خسارة |\n| سجّل واكمل | `default:` ورسالة | حين لا يضر |\n\nالأخطر هو الرابع الذي لا يختاره أحد: أن **تنسى**. فيمر الخطأ إلى آخر البرنامج ويظهر بعيداً عن مكانه.\n\nولا تكتب `||` هنا: في الجدول مدينة رسومها 0، و`0 || 40` تعطي 40.',
        'A customer wrote `TIF`, and it is not in the table. `fees["TIF"]` gives `undefined`, and `185 + undefined` gives `NaN`. So the customer received this message: `To pay: NaN SAR`.\n\nEach table and each `switch` needs an answer to one question: **what about a value that we do not know?** You have three answers, and choosing is a decision about the business:\n\n| The answer | The code | When |\n|---|---|---|\n| A general value | `fees[city] ?? 40` | when there really is a fee for “all other cities” |\n| Refuse | `if (fee === undefined) …` | when guessing costs money |\n| Note it, and go on | `default:` and a message | when it does no harm |\n\nThe most dangerous is the fourth, which nobody chooses: to **forget**. Then the mistake passes to the end of the program, and shows far away from its place.\n\nAnd do not write `||` here: one city in the table has a fee of 0, and `0 || 40` gives 40.'),
      `const fees = { RYD: 0, JED: 30 };
console.log(185 + fees["TIF"]);          // nobody thought of it
console.log(fees["TIF"] ?? 40);          // a general fee
console.log(fees["RYD"] ?? 40, fees["RYD"] || 40);

const city = "tif ";
const fee = fees[city.trim().toUpperCase()];
if (fee === undefined) {
  console.log(\`We do not deliver to "\${city}" yet.\`);
} else {
  console.log("Fee:", fee);
}`,
      B('المفتاح يُقارن حرفاً بحرف: `jed` و`JED ` ليسا `JED`. نظّف المفتاح قبل أن تبحث، وإلا رفضت مدينة توصل إليها كل يوم.', 'A key is compared letter by letter: `jed` and `JED ` are not `JED`. Clean the key before you look, or you will refuse a city to which you deliver each day.'), { run: 'js' }),
    L(B('أيها تختار؟', 'Which one do you choose?'),
      B('عندك الآن أربع أدوات للقرار. اسأل نفسك من الأعلى:\n\n1. **قيمتان فقط، والناتج قيمة؟** `? :` في سطر واحد.\n2. **كل قيمة يقابلها قيمة؟** جدول. رسوم، ورسائل، وأسعار، وأسماء الأيام.\n3. **كل قيمة يقابلها عمل مختلف؟** `switch`. حالة ترسل رسالة، وأخرى تعيد المال.\n4. **حدود، أو أكثر من سؤال؟** `if` و`else if`.\n\nويمكن أن تجتمع: `if` ترفض ما لا يصلح، ثم جدول يعطي الرسوم، ثم `? :` للجمع والمفرد. المثال يفعل ذلك.\n\n**وإشارة تنبهك:** إذا كتبت `else if (x === ...)` للمرة الثالثة بالشكل نفسه، فعندك جدول يختبئ في الكود.',
        'You have four tools for a decision now. Ask yourself from the top:\n\n1. **Only two values, and the result is a value?** `? :` in one line.\n2. **Each value has another value next to it?** A table. Fees, messages, prices, the names of days.\n3. **Each value needs other work?** `switch`. One case sends a message, and another gives money back.\n4. **Limits, or more than one question?** `if` and `else if`.\n\nThey can also work together: an `if` refuses what is not usable, then a table gives the fee, and then `? :` chooses between one and many. The example does this.\n\n**And a sign to look for:** when you write `else if (x === ...)` for the third time in the same form, a table is hiding in your code.'),
      `const fees = { RYD: 25, JED: 30, DMM: 30 };
const city = "DMM";
const bags = 1;
const total = 92;

const cityFee = fees[city];                         // a table: a value for a value
if (cityFee === undefined) {                        // a question, and a refusal
  console.log("No delivery to", city);
} else {
  const fee = total >= 200 ? 0 : cityFee;           // two values
  const unit = bags === 1 ? "bag" : "bags";
  console.log(\`\${bags} \${unit} to \${city}: \${total + fee} SAR\`);
}`,
      B('لا تضع القواعد في الجدول قسراً. جدول فيه `"200-499": 10` يحتاج إلى كود يفهم النص `200-499`. الحدود مكانها `if`.', 'Do not push rules into a table. A table with `"200-499": 10` needs code that understands the text `200-499`. Limits belong in an `if`.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول جرّب `new` و`paid` و`Sent` بحرف كبير.', 'In the first example try `new`, `paid`, and `Sent` with a capital.', '‏`Sent` تذهب إلى `default`: `Unknown status: Sent`.', '`Sent` goes to `default`: `Unknown status: Sent`.'),
    P('في المثال الثاني أضف `break` المنسية، ثم جرّب `day` بـ`Fri` و`Sun`.', 'In the second example put in the missing `break`, and then try `day` with `Fri` and `Sun`.', 'رسالة واحدة للمدفوع، و`Weekend` للجمعة، و`Open from 8:00` للأحد.', 'One message for the paid order, `Weekend` for Friday, and `Open from 8:00` for Sunday.'),
    P('أضف مدينتك إلى الجدول برسومها، واقرأها بـ`fees[city]`.', 'Add your city to the table with its fee, and read it with `fees[city]`.', 'سطر واحد تغيّر، ولم تلمس أي شيء آخر.', 'One line changed, and you did not touch anything else.'),
    P('في المثال الرابع غيّر `tif ` إلى ` jed`.', 'In the fourth example change `tif ` to ` jed`.', '‏`Fee: 30`، لأن المفتاح نُظّف قبل البحث.', '`Fee: 30`, as the key was cleaned before the search.'),
    P('في المثال الأخير جرّب `total` بـ250، ثم `city` بـ`TIF`.', 'In the last example try `total` with 250, and then `city` with `TIF`.', '‏`250 SAR` بلا رسوم، ثم `No delivery to TIF`.', '`250 SAR` with no fee, and then `No delivery to TIF`.'),
    P('خذ سلسلة `else if` من كود كتبته هذا الأسبوع، واسأل: أجدول هي أم حدود؟', 'Take a chain of `else if` from code that you wrote this week, and ask: is it a table, or limits?', 'إذا كان في كل سطر `===` ومقابله قيمة، فهي جدول.', 'When each line has a `===` and a value next to it, it is a table.')
  ],
  drills: [
    D(B('طلب `paid` يأخذ الرسالة الخطأ. أصلح `switch` بكلمة واحدة.', 'A `paid` order gets the wrong message. Repair the `switch` with one word.'),
      `const status = 'paid';
let message = '';
switch (status) {
  case 'paid':
    message = 'packing';
  case 'cancelled':
    message = 'refund';
    break;
  default:
    message = 'unknown';
}`,
      { test: `expect(message, 'packing', 'message for paid')` },
      [B('الحاسوب لا يتوقف عند `case` التالية.', 'The computer does not stop at the next `case`.'), B('‏`break;` بعد سطر `packing`.', '`break;` after the line with `packing`.')],
      `const status = 'paid';
let message = '';
switch (status) {
  case 'paid':
    message = 'packing';
    break;
  case 'cancelled':
    message = 'refund';
    break;
  default:
    message = 'unknown';
}`),
    D(B('ضع في `hours` القيمة `closed` ليوم `Fri`، و`14-23` ليومي `Thu` و`Sat`، و`8-23` لغيرها. استعمل `switch`.', 'Put into `hours` the value `closed` for `Fri`, `14-23` for `Thu` and `Sat`, and `8-23` for the others. Use `switch`.'),
      `const day = 'Thu';
let hours;
switch (day) {
  case 'Fri':
    hours = 'closed';
    break;
}`,
      { test: `expect(hours, '14-23', 'hours on Thu')` },
      [B('‏`case \'Thu\':` وتحتها `case \'Sat\':` بلا أسطر بينهما.', '`case \'Thu\':`, and under it `case \'Sat\':`, with no lines in between.'), B('وللباقي `default:`.', 'And for the others `default:`.')],
      `const day = 'Thu';
let hours;
switch (day) {
  case 'Fri':
    hours = 'closed';
    break;
  case 'Thu':
  case 'Sat':
    hours = '14-23';
    break;
  default:
    hours = '8-23';
}`),
    D(B('‏`fee` تخرج `undefined` مع أن `JED` في الجدول. أصلح السطر الأخير.', '`fee` comes out as `undefined`, although `JED` is in the table. Repair the last line.'),
      `const fees = { RYD: 25, JED: 30 };
const city = 'JED';
const fee = fees.city;`,
      { test: `expect(fee, 30, 'fee for JED')` },
      [B('النقطة تبحث عن مفتاح اسمه `city`.', 'The dot looks for a key with the name `city`.'), B('‏`fees[city]`', '`fees[city]`')],
      `const fees = { RYD: 25, JED: 30 };
const city = 'JED';
const fee = fees[city];`),
    D(B('الرياض رسومها صفر، وباقي المدن التي ليست في الجدول 40. اجعل `a` و`b` صحيحين.', 'The fee for Riyadh is zero, and a city that is not in the table is 40. Make both `a` and `b` right.'),
      `const fees = { RYD: 0, JED: 30 };
const a = fees['RYD'] || 40;
const b = fees['TIF'];`,
      { test: `expect(a, 0, 'fee for RYD')
expect(b, 40, 'fee for TIF')` },
      [B('‏`||` ترى الصفر «لا شيء».', '`||` sees a zero as “nothing”.'), B('‏`?? 40` في السطرين.', '`?? 40` in both lines.')],
      `const fees = { RYD: 0, JED: 30 };
const a = fees['RYD'] ?? 40;
const b = fees['TIF'] ?? 40;`),
    D(B('حوّل السلسلة إلى جدول اسمه `prices`، واقرأ منه `price`. للمنتج المجهول القيمة `null`.', 'Turn the chain into a table with the name `prices`, and read `price` from it. An unknown product gives `null`.'),
      `const product = 'mug';
let price = null;
if (product === 'house') {
  price = 92;
} else if (product === 'mug') {
  price = 45;
} else if (product === 'filter') {
  price = 18;
}`,
      { test: `expect(typeof prices, 'object', 'prices')
expect(prices.filter, 18, 'prices.filter')
expect(price, 45, 'price of mug')` },
      [B('‏`const prices = { house: 92, mug: 45, filter: 18 };`', '`const prices = { house: 92, mug: 45, filter: 18 };`'), B('‏`const price = prices[product] ?? null;`', '`const price = prices[product] ?? null;`')],
      `const product = 'mug';
const prices = { house: 92, mug: 45, filter: 18 };
const price = prices[product] ?? null;`)
  ],
  code: [
    C(B('جدول في الأعلى، وعمل في الأسفل', 'The table at the top, the work below'), `// fee.mjs    node fee.mjs jed 185
// the data: Huda may change these lines
const fees = { RYD: 25, JED: 30, DMM: 30, AHB: 45 };
const FREE_FROM = 200;

// the work: no need to touch it for a new city
const city = (process.argv[2] ?? "").trim().toUpperCase();
const total = Number(process.argv[3]);
const cityFee = fees[city];

if (cityFee === undefined) {
  console.error(\`"\${city}" is not in the table. Known:\`, Object.keys(fees).join(", "));
  process.exit(1);
}
if (!(total > 0)) {
  console.error("The total is a number above zero, such as 185.");
  process.exit(1);
}
const fee = total >= FREE_FROM ? 0 : cityFee;
console.log(\`\${city}: \${fee === 0 ? "free delivery" : \`delivery \${fee} SAR\`}, to pay \${total + fee} SAR\`);`, { node: 1, args: ['jed', '185'] })
  ],
  words: [
    W('case', 'حالة واحدة من حالات `switch`', 'one of the possibilities in a `switch`', 'Each case ends with a `break`.'),
    W('fall-through', 'النزول إلى الحالة التالية لأن `break` ناقصة', 'going on into the next case, because a `break` is missing', 'The second message was a fall-through.'),
    W('default', 'ما يُستعمل حين لا يطابق شيء آخر', 'what is used when nothing else fits', 'The default fee is 40.'),
    W('lookup table', 'قائمة مفاتيح ومقابل كل منها قيمة، تقرأ منها بدل أن تسأل', 'a list of keys with a value for each, from which you read and do not ask', 'The fees are in a lookup table.'),
    W('key', 'الاسم الذي تبحث به في الجدول', 'the name with which you look in a table', '`JED` is a key, and 30 is its value.'),
    W('fallback', 'القيمة البديلة حين لا توجد القيمة', 'the value that is taken when the real one is not there', '`?? 40` is the fallback.')
  ],
  read: [
    R('MDN: switch', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch', 'الصفحة الرسمية، وفيها فقرة كاملة عن `break` المنسية.', 'The official page, with a whole section on the forgotten `break`.'),
    R('javascript.info: The "switch" statement', 'https://javascript.info/switch', 'شرح قصير، وفيه مثال على أن النوع مهم.', 'A short explanation, with an example that the type matters.')
  ],
  challenge: B('اكتب جدولاً لأصناف متجرك: رمز قصير ومقابله السعر. ثم برنامجاً يأخذ الرمز والعدد من سطر الأوامر ويطبع المجموع. نظّف الرمز، وارفض المجهول برسالة تعرض كل الرموز المعروفة. ثم اطلب من شخص لا يبرمج أن يضيف صنفاً إلى الجدول، ولا تشرح له شيئاً. إذا نجح فالجدول في مكانه الصحيح.',
        'Write a table for the products of your shop: a short code, and its price. Then write a program that takes the code and the number from the command line and prints the sum. Clean the code, and refuse an unknown one with a message that shows all the codes that are known. Then ask somebody who does not program to add a product to the table, and explain nothing. If it works, the table is in the right place.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nswitch ("b") {\n  case "a": n += 1;\n  case "b": n += 10;\n  case "c": n += 100;\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nswitch ("b") {\n  case "a": n += 1;\n  case "b": n += 10;\n  case "c": n += 100;\n}\nconsole.log(n);\n```'), ['110'], B('قفز إلى `b`، وبلا `break` نزل إلى `c` أيضاً: 10 و100.', 'It jumped to `b`, and with no `break` it fell into `c` too: 10 and 100.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst size = "2";\nswitch (size) {\n  case 2:\n    console.log("two");\n    break;\n  default:\n    console.log("other");\n}\n```', 'What does this code print?\n\n```js\nconst size = "2";\nswitch (size) {\n  case 2:\n    console.log("two");\n    break;\n  default:\n    console.log("other");\n}\n```'), ['other'], B('المقارنة بـ`===`، والنص `"2"` ليس الرقم 2.', 'It compares with `===`, and the text `"2"` is not the number 2.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst fees = { RYD: 25, JED: 30 };\nconst city = "JED";\nconsole.log(fees[city]);\n```', 'What does this code print?\n\n```js\nconst fees = { RYD: 25, JED: 30 };\nconst city = "JED";\nconsole.log(fees[city]);\n```'), ['30'], B('القوسان يقرآن ما في `city` ثم يبحثان عنه في الجدول.', 'The brackets read what is in `city`, and then look for it in the table.'), {}),
    Q(B('‏`fees.city` أعطت `undefined`، و`city` فيها `JED`، و`JED` في الجدول. لماذا؟', '`fees.city` gives `undefined`. `city` holds `JED`, and `JED` is in the table. Why?'), [
      B('النقطة تبحث عن مفتاح اسمه `city`', 'the dot looks for a key named `city`'),
      B('الجدول لا يُقرأ قبل الأسبوع الخامس', 'the table is not ready to be read yet'),
      B('المفاتيح يجب أن تكون بحروف صغيرة', 'keys have to be written in small letters'),
      B('‏`city` ثابت بـ`const` فلا يُقرأ منه', '`city` is a `const`, so it can not be used')
    ], B('المفتاح الذي في اسم يُكتب بين قوسين: `fees[city]`.', 'A key that is kept in a name goes in brackets: `fees[city]`.')),
    Q(B('أين تصلح `switch` أكثر؟', 'Where does `switch` fit best?'), [
      B('أربع حالات للطلب ولكل منها عمل مختلف', 'four states of an order, each with other work'),
      B('خصم 10% من 200 و15% من 500', 'a discount of 10% from 200 and 15% from 500'),
      B('رسوم التوصيل لأربعين مدينة', 'the delivery fee for forty cities'),
      B('كلمة `bag` أو `bags` بعد العدد', 'the word `bag` or `bags` after a number')
    ], B('الحدود لـ`if`، والقيمة مقابل قيمة للجدول، والاثنتان فقط لـ`? :`.', 'Limits are for `if`, a value for a value is a table, and just two of them are for `? :`.')),
    Q(B('وصل للعميل `To pay: NaN SAR`. ما أقرب سبب؟', 'A customer received `To pay: NaN SAR`. What is the most likely reason?'), [
      B('مدينة ليست في جدول الرسوم', 'a city that is not in the table of fees'),
      B('رسوم مدينته صفر في الجدول', 'the fee of that city is zero in the table'),
      B('مجموع الطلب أكبر من 500', 'the total of the order is more than 500'),
      B('‏`break` ناقصة بعد حالة الدفع', 'a `break` is missing after the payment')
    ], B('رقم زائد `undefined` هو `NaN`. اسأل عن `undefined` قبل أن تجمع.', 'A number plus `undefined` is `NaN`. Ask for `undefined` before you add.')),
    Q(B('في الجدول مدينة رسومها 0. كيف تعطي 40 للمدن المجهولة فقط؟', 'One city in the table has a fee of 0. How do you give 40 to unknown cities only?'), [
      '`fees[city] ?? 40`',
      '`fees[city] || 40`',
      '`fees[city] && 40`',
      '`fees[city] + 40`'
    ], B('‏`??` تعمل مع `undefined` و`null` فقط، فيبقى الصفر صفراً.', '`??` only acts on `undefined` and `null`, so a zero remains a zero.')),
    Q(B('كتبت `else if (code === ...)` للمرة السادسة، وفي كل سطر سعر. ماذا تفعل؟', 'You write `else if (code === ...)` for the sixth time, with a price in each. What do you do?'), [
      B('أنقلها إلى جدول وأقرأ منه', 'move them into a table, and read from it'),
      B('أكتب السابعة وأضع تعليقاً', 'write the seventh, and add a comment'),
      B('أحوّلها إلى ست `if` منفصلة', 'turn them into six separate `if`'),
      B('أجمعها في شرط واحد بـ`||`', 'join them into one question with `||`')
    ], B('لا يوجد قرار هنا، بل قائمة. وفي الجدول كل صنف سطر.', 'There is no decision here, it is a list. In a table each product is one line.')),
    O(B('جدول رسوم في برنامج. رتّب الخطوات:', 'A table of fees in a program. Put the steps in order.'), [
      B('اقرأ المدينة التي كتبها العميل', 'read the city that the customer typed'),
      B('احذف المسافات وكبّر الحروف', 'take off the spaces and make it capitals'),
      B('ابحث عنها في الجدول', 'look for it in the table'),
      B('ارفض إذا كانت `undefined`', 'refuse when it is `undefined`'),
      B('اجمع الرسوم على الطلب', 'add the fee to the order')
    ], B('التنظيف قبل البحث في الجدول، والسؤال عن الناقص قبل الجمع.', 'Clean the key before you look, and ask for what is missing before you add.'))
  ]
};
