// JavaScript week 1, day 2 — variables: const and let, names that can be read, changing a value, a line that runs once, and why old code has var.
// Checked 2027-01-01: the examples and their errors ran in the page's own frame and in Node 24.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('القيمة لها اسم', 'A value has a name'),
  goal: B('تحفظ القيم في متغيرات بأسماء تُقرأ، وتختار بين `const` و`let` بسبب، وتعرف لماذا يبقى المجموع قديماً حين تتغير الأرقام.',
        'Keep values in variables with names that can be read, choose between `const` and `let` for a reason, and know why a total stays old when the numbers change.'),
  learn: [
    L(B('المتغير: اسم لقيمة', 'A variable: a name for a value'),
      B('كتبنا أمس السعر 20 في أربعة أماكن. غداً يصير 22، فتبحث عن كل 20 وتغيّره، وتنسى واحداً.\n\nالحل: اكتب القيمة **مرة واحدة**، وأعطها اسماً:\n\n`const price = 20;`\n\nيُقرأ السطر هكذا: أنشئ الاسم `price`، وضع فيه القيمة 20. وعلامة `=` هنا **أمر بالحفظ**، لا «يساوي» كما في الرياضيات.\n\nبعدها تكتب الاسم حيث تحتاج إلى القيمة. والاسم **بلا علامتي تنصيص**: مع العلامتين يصير نصاً عادياً.\n\n| تكتب | يُطبع |\n|---|---|\n| `console.log(price)` | `20` |\n| `console.log("price")` | `price` |',
        'Yesterday we wrote the price 20 in four places. Tomorrow it is 22, so you look for each 20 and change it, and you forget one.\n\nThe answer: write the value **once**, and give it a name:\n\n`const price = 20;`\n\nThe line reads like this: make the name `price`, and put the value 20 in it. The `=` sign here is **an order to store**, and not “equals” as in mathematics.\n\nAfter that you write the name wherever you need the value. The name has **no quotes**: with quotes it becomes plain text.\n\n| You write | It prints |\n|---|---|\n| `console.log(price)` | `20` |\n| `console.log("price")` | `price` |'),
      `const price = 20;
const cups = 3;
console.log("One latte:", price);
console.log("Three:", price * cups);
console.log("With VAT:", price * cups * 1.15);`,
      B('الاسم يُنشأ قبل أن يُستعمل. لو نقلت السطر الأول إلى الأسفل لظهر `ReferenceError: Cannot access \'price\' before initialization`.', 'A name is made before it is used. If you move the first line to the bottom, you get `ReferenceError: Cannot access \'price\' before initialization`.'), { run: 'js' }),
    L(B('‏`const` أولاً، و`let` حين تتغير القيمة', '`const` first, and `let` when the value changes'),
      B('هناك كلمتان لإنشاء متغير:\n\n- ‏`const`: الاسم يبقى على قيمته. من يحاول تغييرها يأخذ خطأ.\n- ‏`let`: القيمة تتغير لاحقاً.\n\nمتى تتغير؟ حين تعدّ، أو تجمع شيئاً بعد شيء، أو يتبدل الحال من «مفتوح» إلى «مغلق».\n\n**القاعدة:** اكتب `const` دائماً. فإذا احتجت فعلاً إلى التغيير فبدّلها بـ`let`.\n\nولماذا لا نكتب `let` في كل مكان ونرتاح؟ لأن `const` **وعد للقارئ**: «لا تبحث، هذه القيمة لن تتغير تحت». في ملف من مئتي سطر يوفّر هذا الوعد دقائق كل مرة.\n\nلتغيير قيمة `let` تكتب الاسم وحده، **بلا** `let` مرة ثانية. والمثال فيه خطأ مقصود في آخر سطر.',
        'There are two words for making a variable:\n\n- `const`: the name keeps its value. Whoever tries to change it gets an error.\n- `let`: the value changes later.\n\nWhen does it change? When you count, when you add one thing after the other, or when something goes from “open” to “closed”.\n\n**The rule:** always write `const`. If you really need to change it, turn it into `let`.\n\nAnd why not write `let` everywhere and have no worries? Because `const` is **a promise to the reader**: “do not search, this value does not change further down”. In a file of two hundred lines this promise saves minutes each time.\n\nTo change the value of a `let` you write the name alone, **without** `let` a second time. The example has a mistake on purpose in its last line.'),
      `const vat = 0.15;
let inQueue = 2;
inQueue = inQueue + 1;      // one more customer came in
inQueue += 4;               // the short way to write the same
console.log("In the queue:", inQueue);
vat = 0.05;`,
      B('الرسالة `Assignment to constant variable.` لا تعني دائماً أن تبدّل `const` بـ`let`. اسأل أولاً: هل يجب أن تتغير هذه القيمة؟ هنا الجواب لا، والسطر الأخير هو الخطأ.', 'The message `Assignment to constant variable.` does not always mean that you turn `const` into `let`. First ask: should this value change? Here the answer is no, and the last line is the mistake.'), { run: 'js', err: 1 }),
    L(B('أسماء تُقرأ', 'Names that can be read'),
      B('قواعد اللغة، ومن يخالفها يأخذ خطأ:\n\n- حروف وأرقام و`_` و`$` فقط. **لا مسافة، ولا شرطة `-`**.\n- لا يبدأ الاسم برقم.\n- ليس كلمة محجوزة للغة، مثل `const` و`if` و`class`.\n- الحرف الكبير غير الصغير: `Price` و`price` اسمان.\n\nوعرف المبرمجين في جافاسكريبت اسمه **camelCase**: الكلمة الأولى بحرف صغير، وكل كلمة بعدها تبدأ بحرف كبير. `pricePerKilo` و`customerName`.\n\nوما بعد القواعد هو الأهم: **اسم يقول ما في داخله**.\n\n| اسم | المشكلة | أفضل منه |\n|---|---|---|\n| `x` | لا يقول شيئاً | `cups` |\n| `data` | كل شيء بيانات | `todayOrders` |\n| `price2` | ما الفرق عن `price`؟ | `oldPrice` |\n| `time` | ثوانٍ أم دقائق؟ | `waitMinutes` |\n\nالوحدة في الاسم تمنع أخطاء حقيقية: `grams` و`kilos` لا يختلطان.',
        'The rules of the language, and whoever breaks them gets an error:\n\n- Only letters, digits, `_` and `$`. **No space and no dash `-`**.\n- A name does not begin with a digit.\n- It is not a word that the language keeps for itself, such as `const`, `if` or `class`.\n- A capital is not a small letter: `Price` and `price` are two names.\n\nThe habit of programmers in JavaScript is called **camelCase**: the first word begins with a small letter, and each word after it with a capital. `pricePerKilo` and `customerName`.\n\nWhat comes after the rules matters most: **a name that says what is inside**.\n\n| Name | The problem | Better |\n|---|---|---|\n| `x` | says nothing | `cups` |\n| `data` | everything is data | `todayOrders` |\n| `price2` | how is it different from `price`? | `oldPrice` |\n| `time` | seconds or minutes? | `waitMinutes` |\n\nThe unit in the name prevents real mistakes: `grams` and `kilos` do not get mixed up.'),
      `const pricePerKilo = 92;
const grams = 250;
const kilos = grams / 1000;
const bagPrice = pricePerKilo * kilos;
console.log("Bag of", grams, "g:", bagPrice, "SAR");`,
      B('خطأ كتابة صغير في الاسم لا يُصلَح وحده: إذا أنشأت `custmerName` ثم كتبت `customerName` ظهر `is not defined`. دع المحرر يكمل لك الاسم، ولا تكتبه كل مرة بيدك.', 'A small typing mistake in a name does not repair itself: if you made `custmerName` and then write `customerName`, you get `is not defined`. Let the editor complete the name for you, and do not type it out each time.'), { run: 'js' }),
    L(B('السطر يعمل مرة واحدة، لا كمعادلة Excel', 'A line runs once, and not like a formula in Excel'),
      B('في Excel، إذا كان في الخلية `=A1*2` ثم غيّرت `A1`، تغيّرت الخلية وحدها.\n\n**في جافاسكريبت لا يحدث هذا.** السطر `const total = cups * price` يُحسب في لحظته، ويحفظ **الناتج** لا المعادلة. إذا تغيّر `cups` بعد ذلك بقي `total` كما هو.\n\nخذها خطوة خطوة في المثال:\n\n| بعد السطر | `cups` | `total` |\n|---|---|---|\n| 1 | 2 | — |\n| 2 | 2 | 40 |\n| 3 | 5 | **40** |\n\nماذا تفعل؟ **تحسب مرة أخرى** بعد كل تغيير، كما في السطر الخامس. وفي الأسبوع 6 تضع الحساب في دالة وتستدعيها متى شئت.\n\nهذا الجدول أداة حقيقية: إذا كانت النتيجة غريبة فخذ ورقة، واكتب قيمة كل متغير بعد كل سطر.',
        'In Excel, when a cell holds `=A1*2` and you change `A1`, the cell changes by itself.\n\n**This does not happen in JavaScript.** The line `const total = cups * price` is worked out at that moment, and it stores **the result**, not the formula. If `cups` changes afterwards, `total` stays as it was.\n\nTake the example step by step:\n\n| After line | `cups` | `total` |\n|---|---|---|\n| 1 | 2 | — |\n| 2 | 2 | 40 |\n| 3 | 5 | **40** |\n\nWhat do you do? You **work it out again** after each change, as in line five. In week 6 you put the calculation into a function and call it whenever you like.\n\nThis table is a real tool: when a result looks strange take a sheet of paper, and write down the value of each variable after each line.'),
      `let cups = 2;
let total = cups * 20;
cups = 5;
console.log("Total is still", total);
total = cups * 20;
console.log("Worked out again:", total);`,
      B('هذا الخطأ لا يعطي رسالة. البرنامج يعمل، والفاتورة ناقصة. لذلك احسب المجموع في آخر البرنامج، بعد أن تنتهي كل التغييرات.', 'This mistake gives no message. The program works, and the bill is too low. So work out the total at the end of the program, after all the changes are done.'), { run: 'js' }),
    L(B('‏`var` في الكود القديم، ونطاق القوسين', '`var` in old code, and the reach of the braces'),
      B('ستجد في كود قديم، وفي إجابات كثيرة على الإنترنت، كلمة ثالثة: `var`. كانت الوحيدة حتى سنة 2015. **افهمها، ولا تكتبها.** لماذا؟\n\n**1. تسمح بالاسم نفسه مرتين.** في ملف طويل يكتب زميلك `var total` من جديد، فيضيع `total` الأول بصمت. و`let` و`const` ترفضان ذلك فوراً.\n\n**2. تخرج من القوسين.** ما يُنشأ بـ`let` أو `const` بين `{` و`}` **يعيش بينهما فقط**. هذا المكان اسمه النطاق (scope). وما يُنشأ بـ`var` يخرج ويختلط بما في الخارج.\n\nفي المثال قوسان وحدهما، بلا شرط ولا حلقة، لنرى الفرق: `gift` بقي في الداخل، و`code` خرج.\n\nإذا طلبت كوداً من نموذج ذكاء اصطناعي ووجدت فيه `var`، فهو غالباً تعلّمه من صفحة قديمة. بدّلها بـ`const`، فإن اشتكى فبـ`let`.',
        'In old code, and in many answers on the internet, you find a third word: `var`. It was the only one until 2015. **Understand it, and do not write it.** Why?\n\n**1. It allows the same name twice.** In a long file somebody else writes `var total` again, and the first `total` is lost in silence. `let` and `const` refuse this at once.\n\n**2. It gets out of the braces.** What you make with `let` or `const` between `{` and `}` **lives only between them**. This place is called the scope. What you make with `var` gets out, and mixes with what is outside.\n\nThe example has braces alone, with no condition and no loop, to show the difference: `gift` stays inside, and `code` gets out.\n\nWhen you ask an AI model for code and find `var` in it, it most likely learned this from an old page. Turn it into `const`, and if that complains, into `let`.'),
      `{
  const gift = "mug";
  var code = "EID27";
  console.log("inside:", gift, code);
}
console.log("outside:", code);
console.log("outside:", gift);`,
      B('الخطأ في السطر الأخير مفيد: `gift` خاص بما بين القوسين، ولا يستطيع أحد أن يفسده من الخارج. الخطأ الذي يظهر فوراً أرخص من الذي يظهر عند العميل.', 'The error in the last line is useful: `gift` belongs between the braces, and nobody can spoil it from outside. An error that shows at once is cheaper than one that shows at the customer\'s.'), { run: 'js', err: 1 })
  ],
  practice: [
    P('في المثال الأول غيّر السعر إلى 22 في مكان واحد وشغّل.', 'In the first example change the price to 22 in one place, and run it.', 'تتغير الأسطر الثلاثة كلها: `22`، و`66`، و`75.9` تقريباً.', 'All three lines change: `22`, `66`, and about `75.9`.'),
    P('في المثال نفسه ضع `price` بين علامتي تنصيص في أول `console.log` وشغّل.', 'In the same example put `price` in quotes in the first `console.log`, and run it.', 'يظهر `One latte: price`. صار الاسم كلمة عادية.', 'It shows `One latte: price`. The name has become a plain word.'),
    P('في مثال الطابور احذف السطر الأخير، ثم أضف سطراً يُخرج عميلين بـ`-=`.', 'In the example with the queue delete the last line, and then add a line that takes two customers out with `-=`.', '`In the queue: 7` ثم `5` إذا طبعت مرة ثانية.', '`In the queue: 7`, and then `5` if you print again.'),
    P('انقل سطر `const price = 20;` إلى آخر المثال الأول وشغّل، واقرأ الرسالة.', 'Move the line `const price = 20;` to the end of the first example, run it, and read the message.', '`Cannot access \'price\' before initialization`. قارنها بـ`is not defined`: هنا الاسم موجود، لكن بعد فوات الأوان.', '`Cannot access \'price\' before initialization`. Compare it with `is not defined`: here the name exists, but too late.'),
    P('خذ ورقة وارسم جدول القيم لمثال Excel سطراً سطراً، قبل أن تشغّله.', 'Take a sheet of paper and draw the table of values for the Excel example, line by line, before you run it.', 'جدولك يطابق ما يُطبع: `40` ثم `100`.', 'Your table matches what is printed: `40`, and then `100`.'),
    P('في المثال الأخير بدّل `var` بـ`const` وشغّل.', 'In the last example turn `var` into `const`, and run it.', 'الآن يتوقف عند أول سطر في الخارج: `code is not defined`.', 'Now it stops at the first line outside: `code is not defined`.')
  ],
  drills: [
    D(B('أنشئ ثلاثة متغيرات لا تتغير: `product` وفيه النص `Yirgacheffe`، و`pricePerKilo` وفيه `110`، و`total` وفيه سعر 3 كيلو محسوباً من `pricePerKilo`.', 'Make three variables that do not change: `product` with the text `Yirgacheffe`, `pricePerKilo` with `110`, and `total` with the price of 3 kilos, worked out from `pricePerKilo`.'),
      `// three lines with const`,
      { test: `expect(product, 'Yirgacheffe', 'product')
expect(pricePerKilo, 110, 'pricePerKilo')
expect(total, 330, 'total')` },
      [B('النص بين علامتي تنصيص، والرقم بلا علامات.', 'The text in quotes, and the number without.'), B('السطر الثالث: `const total = pricePerKilo * 3;`', 'The third line: `const total = pricePerKilo * 3;`')],
      `const product = 'Yirgacheffe';
const pricePerKilo = 110;
const total = pricePerKilo * 3;`),
    D(B('يتوقف هذا الكود بخطأ. غيّر **كلمة واحدة** ليعمل.', 'This code stops with an error. Change **one word** to make it work.'),
      `const shop = "Mokha";
const sold = 10;
sold = sold + 5;
console.log(shop, sold);`,
      { out: `Mokha 15` },
      [B('أي المتغيرين تتغير قيمته؟', 'Which of the two variables changes?'), B('‏`sold` يحتاج إلى `let`، أما `shop` فيبقى `const`.', '`sold` needs `let`, and `shop` stays `const`.')],
      `const shop = "Mokha";
let sold = 10;
sold = sold + 5;
console.log(shop, sold);`),
    D(B('المجموع قديم: أُضيف كوب بعد أن حُسب. أصلح الكود ليطبع `To pay: 60`، بلا أن تكتب 60 بيدك.', 'The total is old: a cup was added after it was worked out. Repair the code so that it prints `To pay: 60`, without typing 60 yourself.'),
      `let cups = 2;
let toPay = cups * 20;
cups += 1;
console.log("To pay:", toPay);`,
      { out: `To pay: 60` },
      [B('السطر يُحسب مرة واحدة، في لحظته.', 'A line is worked out once, at its moment.'), B('انقل سطر `toPay` تحت `cups += 1;`.', 'Move the line with `toPay` below `cups += 1;`.')],
      `let cups = 2;
cups += 1;
let toPay = cups * 20;
console.log("To pay:", toPay);`),
    D(B('الأسماء الثلاثة مرفوضة في اللغة. أصلحها بأسلوب camelCase ليطبع الكود `Reem 3 12`.', 'The language refuses all three names. Repair them in camelCase, so that the code prints `Reem 3 12`.'),
      `const customer name = "Reem";
const 1stOrder = 3;
const last-order = 12;
console.log(customer name, 1stOrder, last-order);`,
      { out: `Reem 3 12` },
      [B('مسافة، ورقم في البداية، وشرطة.', 'A space, a digit at the beginning, and a dash.'), B('مثلاً: `customerName` و`firstOrder` و`lastOrder`.', 'For example: `customerName`, `firstOrder` and `lastOrder`.')],
      `const customerName = "Reem";
const firstOrder = 3;
const lastOrder = 12;
console.log(customerName, firstOrder, lastOrder);`),
    D(B('بدّل بين الرفين: ما في `shelfA` يصير في `shelfB`، والعكس. لا تكتب أسماء الأصناف مرة أخرى؛ استعمل متغيراً ثالثاً.', 'Swap the two shelves: what is in `shelfA` goes to `shelfB`, and the other way round. Do not write the names of the items again; use a third variable.'),
      `let shelfA = "filters";
let shelfB = "mugs";
shelfA = shelfB;
shelfB = shelfA;`,
      { test: `expect(shelfA, 'mugs', 'shelfA')
expect(shelfB, 'filters', 'shelfB')` },
      [B('بعد السطر الثالث ضاعت `filters`. أين تحفظها قبل أن تضيع؟', 'After the third line `filters` is lost. Where do you keep it before that?'), B('ابدأ بـ`const hold = shelfA;` ثم `shelfA = shelfB;` ثم `shelfB = hold;`', 'Begin with `const hold = shelfA;`, then `shelfA = shelfB;`, and then `shelfB = hold;`')],
      `let shelfA = "filters";
let shelfB = "mugs";
const hold = shelfA;
shelfA = shelfB;
shelfB = hold;`)
  ],
  code: [
    C(B('كل ما يتغير في الأعلى: قالب لأي حساب', 'All that changes is at the top: a template for any calculation'), `// ---- change only these lines ----
const product = "House blend";
const pricePerKilo = 92;
const grams = 500;
const VAT = 0.15;            // Saudi Arabia, since July 2020
// ---- the calculation ----
const beforeVat = pricePerKilo * grams / 1000;
const vatAmount = beforeVat * VAT;
console.log(product, grams, "g");
console.log("Before VAT:", beforeVat);
console.log("VAT:", vatAmount);      // a long tail of digits is normal: day 5 cuts it
console.log("To pay:", beforeVat + vatAmount);`, { run: 'js' })
  ],
  words: [
    W('variable', 'اسم تحفظ فيه قيمة وتستعملها لاحقاً', 'a name that holds a value, so that you can use it later', 'Put the price into a variable and use it in three places.'),
    W('assign', 'يضع قيمة في متغير بعلامة `=`', 'to put a value into a variable with `=`', 'Assign the new price before you calculate the total.'),
    W('constant', 'متغير لا تتغير قيمته، يُنشأ بـ`const`', 'a variable that keeps its value, made with `const`', 'The VAT rate is a constant in this file.'),
    W('camelCase', 'أسلوب كتابة الأسماء: `pricePerKilo`', 'a way of writing names: `pricePerKilo`', 'JavaScript programmers write variable names in camelCase.'),
    W('reserved word', 'كلمة تحجزها اللغة لنفسها، فلا تصلح اسماً', 'a word that the language keeps for itself, so it can not be a name', '`class` is a reserved word; call it `courseClass`.'),
    W('reassign', 'يضع قيمة جديدة في متغير موجود', 'to put a new value into a variable that already exists', 'You can reassign a `let`, but not a `const`.')
  ],
  read: [
    R('MDN: Storing the information you need — Variables', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables', 'درس رسمي هادئ عن المتغيرات، فيه تمارين صغيرة.', 'A calm official lesson on variables, with small exercises.'),
    R('javascript.info: Variables', 'https://javascript.info/variables', 'الشرح نفسه بأسلوب آخر، مع صور وأسئلة في آخر الصفحة.', 'The same subject in another style, with pictures, and questions at the end of the page.')
  ],
  challenge: B('اكتب برنامجاً يحسب تكلفة كوب القهوة في بيتك: سعر الكيلو، وعدد الغرامات في الكوب، وسعر الحليب في الكوب. كل رقم في متغير له وحدة في اسمه، مثل `gramsPerCup`. ثم احسب كم يكلّف شهر من كوبين في اليوم. بعدها غيّر سعر الكيلو في سطر واحد، وتأكد أن كل الأرقام تغيّرت. إن احتجت إلى التغيير في مكانين فعندك قيمة مكتوبة مرتين: أعطها اسماً.',
        'Write a program that works out what a cup of coffee costs at your home: the price of a kilo, the grams in a cup, and the price of the milk in a cup. Each number goes into a variable with a unit in its name, such as `gramsPerCup`. Then work out what a month of two cups a day costs. After that change the price of the kilo in one line, and check that all the numbers changed. If you had to change two places, a value is written twice: give it a name.'),
  quiz: [
    Q(B('تنشئ متغيراً ولا تعرف بعد هل ستتغير قيمته. بماذا تبدأ؟', 'You make a variable, and do not know yet whether its value will change. What do you begin with?'), [
      B('‏`const`، وتبدّلها حين تحتاج', '`const`, and you change it when you need to'),
      B('‏`let`، لأنها تصلح في كل حال', '`let`, as it works in every case there is'),
      B('‏`var`، لأنها الأقدم والأضمن', '`var`, as it is the oldest and the safest'),
      B('الاسم وحده، بلا أي كلمة قبله', 'the name alone, with no word in front of it')
    ], B('‏`const` وعد للقارئ. وإن احتجت إلى التغيير ذكّرك الخطأ في الحال.', '`const` is a promise to the reader. And if you do need to change it, the error reminds you at once.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet a = 5;\nlet b = a;\na = 9;\nconsole.log(b);\n```', 'What does this code print?\n\n```js\nlet a = 5;\nlet b = a;\na = 9;\nconsole.log(b);\n```'), ['5'], B('‏`b` أخذ القيمة 5 في لحظتها. لا يتبع `a` بعد ذلك.', '`b` took the value 5 at that moment. It does not follow `a` afterwards.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 10;\nn += 5;\nn -= 3;\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 10;\nn += 5;\nn -= 3;\nconsole.log(n);\n```'), ['12'], B('‏`n += 5` تعني `n = n + 5`، فتصير 15، ثم تنقص 3.', '`n += 5` means `n = n + 5`, so it is 15, and then it loses 3.'), {}),
    Q(B('أي اسم تقبله اللغة ويتبع عرف جافاسكريبت؟', 'Which name does the language accept, in the style of JavaScript?'), [
      '`orderTotal`',
      '`order-total`',
      '`2ndOrder`',
      '`order total`'
    ], B('الشرطة تُقرأ طرحاً، والاسم لا يبدأ برقم، والمسافة تقطعه اسمين.', 'The dash is read as a minus, a name does not begin with a digit, and the space cuts it into two.')),
    Q(B('الرسالة: `TypeError: Assignment to constant variable.` ماذا تسأل نفسك أولاً؟', 'The message is `TypeError: Assignment to constant variable.` What do you ask yourself first?'), [
      B('هل يجب أن تتغير هذه القيمة؟', 'should this value change at all?'),
      B('هل نسيت فاصلة في السطر؟', 'did I forget a semicolon in the line?'),
      B('هل المتصفح عندي قديم؟', 'is my browser too old for this?'),
      B('هل الاسم طويل أكثر من اللازم؟', 'is the name longer than it may be?')
    ], B('إن كان الجواب نعم فبدّل `const` بـ`let`. وإن كان لا فالسطر الذي يغيّرها هو الخطأ.', 'If yes, turn `const` into `let`. If no, the line that changes it is the mistake.')),
    Q(B('في الكود `const wait = 30;`. ما أفضل اسم بدل `wait`؟', 'The code has `const wait = 30;`. What is the best name in place of `wait`?'), [
      '`waitMinutes`',
      '`waitNumber30`',
      '`theWaitValue`',
      '`w`'
    ], B('السؤال الذي يبقى هو: 30 ماذا؟ الوحدة في الاسم تجيب، وتمنع خلط الثواني بالدقائق.', 'The question that stays is: 30 of what? The unit in the name answers it, and keeps seconds and minutes apart.')),
    T(B('ما الكلمة التي تكتبها لإنشاء متغير ستتغير قيمته؟', 'Which word do you write to make a variable whose value will change?'), ['let'], B('‏`let` للعدّادات والمجاميع وما يتبدل حاله. ولا تكتبها مرة ثانية حين تغيّر القيمة.', '`let` is for counters, sums, and what changes its state. Do not write it again when you change the value.'), {}),
    Q(B('في Excel تتغير الخلية وحدها حين يتغير ما تعتمد عليه. وماذا عن `const total = cups * price`؟', 'In Excel a cell changes by itself when something it rests on changes. What about `const total = cups * price`?'), [
      B('يُحسب مرة واحدة، ويبقى ناتجه', 'it is worked out once, and the result stays'),
      B('يتغير مع `cups` دائماً، مثل Excel', 'it always changes with `cups`, as in Excel'),
      B('يتغير مع `price` وحده دون `cups`', 'it changes with `price`, and not with `cups`'),
      B('يُحسب حين تطبعه أول مرة فقط', 'it is worked out when you first print it')
    ], B('يُحفظ الناتج لا المعادلة. احسب من جديد بعد آخر تغيير.', 'The result is stored, and not the formula. Work it out again after the last change.')),
    O(B('رتّب الأسطر ليطبع البرنامج `Total: 80`:', 'Put the lines in order so that the program prints `Total: 80`.'), [
      B('`const price = 20;`', '`const price = 20;`'),
      B('`let cups = 1;`', '`let cups = 1;`'),
      B('`cups = cups + 3;`', '`cups = cups + 3;`'),
      B('`const total = price * cups;`', '`const total = price * cups;`'),
      B('`console.log("Total:", total);`', '`console.log("Total:", total);`')
    ], B('السعر قبل استعماله، والمجموع بعد آخر تغيير، والطباعة في النهاية.', 'The price before it is used, the total after the last change, and printing at the end.'))
  ]
};
