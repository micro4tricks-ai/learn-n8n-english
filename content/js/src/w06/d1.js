// JavaScript week 6, day 1 — the function: a name for work, what goes in and what comes out, return and not print, leave early, and one job for each.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الدالة: اسم لعمل', 'The function: a name for work'),
  goal: B('تضع عملاً تحت اسم وتناديه من أي مكان، وتعيد الجواب بدل أن تطبعه، وتخرج مبكراً من الحالات الخاصة، وتقسم البرنامج إلى قصة وتفاصيل.',
        'Put work under a name and call it from any place, give the answer back in place of printing it, leave early for the special cases, and divide a program into a story and its details.'),
  learn: [
    L(B('اسم لعمل يتكرر', 'A name for work that repeats'),
      B('في مشروع الأسبوع الثالث حسبت رسوم التوصيل في الطرفية، ثم كتبت الحساب نفسه في الصفحة. وهدى غيّرت الرسوم... في مكان واحد.\n\n**الدالة** تضع العمل تحت اسم، فتكتبه مرة وتطلبه كلما احتجت إليه:\n\n```js\nfunction addTax(amount) {\n  return amount * 1.15;\n}\n```\n\n- `function` ثم **الاسم** الذي تختاره.\n- بين `( )` **ما يدخل**: `amount` اسم للقيمة التي ستأتي. لا قيمة له الآن.\n- بين `{ }` العمل.\n- `return` **ما يخرج**.\n\nوكتابتها لا تعمل شيئاً! هي وصفة في كتاب. العمل يحدث حين **تناديها** بالقوسين: `addTax(100)`. عندها تصير `amount` هي 100، ويصير مكان النداء كله 115.\n\nوأنت تنادي دوال منذ اليوم الأول: `Math.round(92.5)` و`name.trim()`. الفرق أنك اليوم تكتبها.\n\n**اختر اسماً يبدأ بفعل:** `addTax` و`cleanPhone` و`findOrder`. من يقرأ السطر يفهمه بلا أن يفتح الوصفة.',
        'In the project of week 3 you worked out the delivery fee in the terminal, and then you wrote the same sum again in the page. And Huda changed the fees… in one place.\n\n**A function** puts work under a name, so you write it once and ask for it whenever you need it:\n\n```js\nfunction addTax(amount) {\n  return amount * 1.15;\n}\n```\n\n- `function`, and then **the name** that you choose.\n- In the `( )` is **what goes in**: `amount` is a name for the value that will come. It has no value now.\n- In the `{ }` is the work.\n- `return` is **what comes out**.\n\nTo write it does nothing! It is a recipe in a book. The work happens when you **call** it with brackets: `addTax(100)`. Then `amount` is 100, and the whole place of the call becomes 115.\n\nYou have called functions since day 1: `Math.round(92.5)`, `name.trim()`. The difference is that today you write them.\n\n**Choose a name that begins with a verb:** `addTax`, `cleanPhone`, `findOrder`. Whoever reads the line understands it without opening the recipe.'),
      `function addTax(amount) {
  return Math.round(amount * 1.15 * 100) / 100;
}

console.log(addTax(100));
console.log(addTax(92) + addTax(110));

const prices = [92, 110, 55.5];
for (const price of prices) {
  console.log(price, "->", addTax(price));
}
console.log(addTax);`,
      B('‏`addTax` بلا قوسين هي الوصفة نفسها لا الطبق. ‏`const t = addTax;` لا تحسب شيئاً، و`"Total: " + addTax` تكتب كود الدالة في فاتورة العميل.', '`addTax` without brackets is the recipe, and not the dish. `const t = addTax;` works nothing out, and `"Total: " + addTax` writes the code of the function into the invoice of a customer.'), { run: 'js' }),
    L(B('تعيد، لا تطبع', 'Give it back, do not print it'),
      B('هاتان تبدوان متشابهتين، وهما مختلفتان كلياً:\n\n```js\nfunction showFee(city) { console.log(fees[city]); }\nfunction getFee(city)  { return fees[city]; }\n```\n\nالأولى تكتب على الشاشة وتنتهي. لا أحد يستطيع أن **يستعمل** ما كتبته. جرّب `showFee("RYD") + 100`: يظهر 25 على الشاشة، والناتج `NaN`.\n\nلأن كل دالة بلا `return` تعيد `undefined`. و`undefined + 100` هي `NaN`.\n\n**القاعدة:** الدالة تحسب وتعيد. والطباعة في مكان واحد، في آخر البرنامج. فتعمل الدالة نفسها في الطرفية وفي الصفحة وفي ملف Excel، لأنها لا تعرف أين سيذهب الجواب.\n\nهذا بالضبط ما كان ينقص مشروع الأسبوع الثالث.\n\nو`return` **تنهي الدالة فوراً**. السطر بعدها لا يعمل أبداً. كثير ممن يضيفون سطراً للتجربة يضعونه بعد `return` ثم يتساءلون أين اختفى.',
        'These two look alike, and they are completely different:\n\n```js\nfunction showFee(city) { console.log(fees[city]); }\nfunction getFee(city)  { return fees[city]; }\n```\n\nThe first writes on the screen and ends. Nobody can **use** what it wrote. Try `showFee("RYD") + 100`: 25 shows on the screen, and the result is `NaN`.\n\nThis is because each function without a `return` gives back `undefined`. And `undefined + 100` is `NaN`.\n\n**The rule:** a function works something out and gives it back. Printing is in one place, at the end of the program. So the same function works in the terminal, in the page and in an Excel file, as it does not know where the answer will go.\n\nIt is exactly what the project of week 3 lacked.\n\nAnd `return` **ends the function at once**. The line after it never runs. Many who add a line to try something put it after the `return`, and then wonder where it went.'),
      `const fees = { RYD: 25, JED: 30 };

function showFee(city) {
  console.log("on the screen:", fees[city]);
}
function getFee(city) {
  return fees[city];
  console.log("this line never runs");
}

const a = showFee("RYD");
const b = getFee("RYD");
console.log(a, b);
console.log(a + 100, b + 100);
console.log(\`Reem pays \${getFee("JED") + 185} SAR\`);`,
      B('‏`return` وحدها في سطر والقيمة في السطر التالي تعيد `undefined`! اللغة تضع فاصلة منقوطة بعد `return`. ابدأ القيمة في السطر نفسه، ولو كان قوساً يفتح: `return {`.', 'A `return` alone in its line, with the value in the next one, gives back `undefined`! The language puts a semicolon after the `return`. Begin the value in the same line, even if it is only an opening brace: `return {`.'), { run: 'js' }),
    L(B('اخرج مبكراً', 'Leave early'),
      B('رسوم التوصيل: استلام من الفرع بلا رسوم. طلب فوق 200 ريال بلا رسوم. مدينة غير معروفة لا نوصل إليها. والباقي من الجدول.\n\nفي الأسبوع الثالث تعلمت الشرط الحارس مع `continue`. في الدالة الحارس هو `return`: ينتهي الأمر هنا، بالجواب.\n\n```js\nfunction getFee(city, total) {\n  if (city === "pickup") return 0;\n  if (fees[city] === undefined) return null;\n  if (total >= 200) return 0;\n  return fees[city];\n}\n```\n\nاقرأها من الأعلى كأنها تعليمات لموظف جديد. لا `else` ولا أقواس داخل أقواس. وفي آخر سطر كل الاستثناءات انتهت.\n\n**وترتيب الأسطر قرار.** هل طلب بـ300 ريال إلى مدينة لا نوصل إليها مجاني، أم مستحيل؟ بدّل السطرين الثاني والثالث وسيتغير الجواب.\n\n**ولماذا `null` لا صفر؟** الصفر يعني «التوصيل مجاني»، و`null` تعني «لا توصيل». لو أعدت صفراً لوعدت العميل بما لا تستطيع.',
        'The delivery fee: no fee when the order is picked up. None for an order from 200 SAR. To an unknown city we do not deliver. And the rest is from the table.\n\nIn week 3 you learned the guard with `continue`. In a function the guard is `return`: it ends here, with the answer.\n\n```js\nfunction getFee(city, total) {\n  if (city === "pickup") return 0;\n  if (fees[city] === undefined) return null;\n  if (total >= 200) return 0;\n  return fees[city];\n}\n```\n\nRead it from the top as instructions for a new member of staff. There is no `else`, and there are no braces in braces. At the last line all the exceptions are behind you.\n\n**And the order of the lines is a decision.** Is an order of 300 SAR to a city where we do not deliver free of charge, or impossible? Swap the second and the third line, and the answer changes.\n\n**Why `null`, and not zero?** Zero means “delivery is free”, and `null` means “no delivery”. With a zero you would promise the customer what you can not do.'),
      `const fees = { RYD: 25, JED: 30, AHB: 45 };

function getFee(city, total) {
  if (city === "pickup") return 0;
  if (fees[city] === undefined) return null;
  if (total >= 200) return 0;
  return fees[city];
}

console.log(getFee("RYD", 92));
console.log(getFee("RYD", 300));
console.log(getFee("pickup", 92));
console.log(getFee("PAR", 300));

const fee = getFee("PAR", 300);
console.log(fee === null ? "We do not deliver there." : \`Fee: \${fee}\`);`,
      B('‏`getFee(city, total) || "no delivery"` تقول للعميل صاحب التوصيل المجاني إننا لا نوصل إليه، لأن الصفر «لا». اسأل عن `null` بالاسم، كما في السطر الأخير.', '`getFee(city, total) || "no delivery"` tells the customer with free delivery that we do not deliver, as zero is a no. Ask for `null` by name, as in the last line.'), { run: 'js' }),
    L(B('مكان القيمة هو معناها', 'The place of a value is its meaning'),
      B('`getFee("RYD", 300)`: الأولى تذهب إلى `city` والثانية إلى `total`. بالمكان وحده. الدالة لا تعرف أسماء ما أرسلت.\n\nفإذا كتبت `getFee(300, "RYD")` لا خطأ: تبحث في الجدول عن مدينة اسمها 300 ولا تجدها، فتعيد `null`. جواب هادئ وخاطئ.\n\n- **أقل مما يلزم:** الناقص `undefined`. ‏`getFee("RYD")`: هل `undefined >= 200`؟ لا. فتعيد 25 وكأن كل شيء سليم.\n- **أكثر مما يلزم:** الزائد يُهمل بصمت.\n\nلغات أخرى ترفض النداء. هذه لا. لذلك:\n\n1. حتى ثلاث قيم. بعدها يبدأ الناس بالخلط. غداً ترى البديل: سجل واحد بأسماء.\n2. لا تضع قيمتين من النوع نفسه متجاورتين إن استطعت: `move(10, 20)`. أيهما العرض؟\n3. اكتب فوق الدالة سطراً يقول ما يدخل وما يخرج.\n\nVS Code تقرأ هذا السطر وتعرضه وأنت تكتب النداء. الشكل: `/** … */` فوق الدالة، و`@param` لكل قيمة.',
        '`getFee("RYD", 300)`: the first goes to `city` and the second to `total`. Only by their place. The function does not know the names of what you sent.\n\nSo when you write `getFee(300, "RYD")` there is no error: it looks for a city with the name 300 in the table, finds none, and gives back `null`. An answer that is calm and wrong.\n\n- **Fewer than needed:** what is missing is `undefined`. For `getFee("RYD")`, is `undefined >= 200`? No. So it gives back 25, as if all were well.\n- **More than needed:** what is too much is ignored in silence.\n\nOther languages refuse the call. This one does not. So:\n\n1. Up to three values. After that people begin to mix them up. Tomorrow you see another way: one record with names.\n2. Do not put two values of one kind next to each other, if you can: `move(10, 20)`. Which one is the width?\n3. Write a line above the function that says what goes in and what comes out.\n\nVS Code reads this line and shows it while you write the call. The form: `/** … */` above the function, and a `@param` for each value.'),
      `const fees = { RYD: 25, JED: 30 };

/**
 * The delivery fee in SAR, or null when there is no delivery.
 * @param {string} city   a code such as "RYD"
 * @param {number} total  the order in SAR
 */
function getFee(city, total) {
  if (fees[city] === undefined) return null;
  return total >= 200 ? 0 : fees[city];
}

console.log("right:  ", getFee("RYD", 300));
console.log("swapped:", getFee(300, "RYD"));
console.log("missing:", getFee("RYD"));
console.log("extra:  ", getFee("RYD", 300, "gift", true));
console.log(getFee.length, "values are expected");`,
      B('في السطر الثالث طلب بـ500 ريال نسي أحدهم أن يرسل مبلغه، فدفع العميل رسوماً لا تلزمه. لا رسالة، ولا توقف. ما لا يصل إلى الدالة لا تشتكي منه.', 'In the third line somebody forgot to send the amount of an order of 500 SAR, and the customer paid a fee that was not due. No message, and no stop. A function does not complain about what it did not get.'), { run: 'js' }),
    L(B('عمل واحد لكل دالة', 'One job for each function'),
      B('هذه دالة حقيقية من أول سنة لكل مبرمج: `processOrder`. تقرأ السطر، وتنظف الجوال، وتحسب الضريبة، وتطبع. سبعون سطراً.\n\nكيف تعرف أنها كبيرة؟ **قل ما تفعله في جملة.** إذا احتجت إلى «و» فهي أكثر من دالة.\n\nفقسّمها:\n\n- `readLine(line)` من نص إلى سجل.\n- `priceOf(order)` من سجل إلى مبلغ.\n- `toRow(order, price)` إلى سطر للطباعة.\n\nوالبرنامج الآن ثلاثة أسطر تُقرأ كالقصة. وكل واحدة تجرّبها وحدها: هل الضريبة صحيحة؟ لا تحتاج إلى ملف ولا إلى جوال.\n\n**والدوال تنادي دوالاً.** `priceOf` تنادي `addTax`. حين تنتهي الداخلية يعود العمل إلى السطر الذي ناداها. إذا وقع خطأ ترى السلسلة كلها في الرسالة: من نادى من. اقرأها من الأعلى.\n\n**ومكان الكتابة؟** الدالة المكتوبة بكلمة `function` تعمل ولو ناديتها قبل سطرها. لذلك يضع كثيرون القصة في أول الملف والتفاصيل تحتها.\n\nولا تبالغ: دالة من سطر واحد تُنادى مرة واحدة، واسمها أطول من عملها، لا تساعد أحداً.',
        'This is a real function from the first year of each programmer: `processOrder`. It reads the line, cleans the phone, works out the tax, and prints. Seventy lines.\n\nHow do you know that it is too large? **Say what it does in one sentence.** If you need an “and”, it is more than one function.\n\nSo take it apart:\n\n- `readLine(line)`, from a text to a record.\n- `priceOf(order)`, from a record to an amount.\n- `toRow(order, price)`, to a line that can be printed.\n\nNow the program is three lines that read like a story. And you can try each of them alone: is the tax right? For that you need no file and no phone.\n\n**And functions call functions.** `priceOf` calls `addTax`. When the inner one ends, the work goes back to the line that called it. When there is an error, you see the whole chain in the message: who called whom. Read it from the top.\n\n**And where do you write them?** A function with the word `function` works even when you call it above its line. So many people put the story at the top of the file, and the details below.\n\nDo not overdo it: a function of one line that is called once, with a name that is longer than its work, helps nobody.'),
      `const lines = ["Reem | 2 | 92.50", "Fahad | 1 | 110"];
for (const line of lines) {
  const order = readLine(line);
  console.log(toRow(order, priceOf(order)));
}

function readLine(line) {
  const [name, bags, price] = line.split("|");
  return { name: name.trim(), bags: Number(bags), price: Number(price) };
}
function priceOf(order) {
  return addTax(order.bags * order.price);
}
function addTax(amount) {
  return Math.round(amount * 1.15 * 100) / 100;
}
function toRow(order, price) {
  return order.name.padEnd(8) + price.toFixed(2).padStart(9);
}`,
      B('النسخ واللصق يبدو أسرع من دالة. ثم يُصلح أحدهم نسخة وينسى الثانية، فتعطي الصفحة رقماً والطرفية رقماً آخر. في المرة **الثانية** التي تكتب فيها السطر نفسه، اجعله دالة.', 'Copy and paste looks faster than a function. Then somebody repairs one copy and forgets the other, and the page gives one number and the terminal another. The **second** time that you write the same lines, make them a function.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اجعل النسبة 0.05 في مكان واحد. كم سطراً تغيّر؟', 'In the first example make the rate 0.05, in one place. How many lines did you change?', 'سطر واحد، وتغيّرت خمسة نواتج.', 'One line, and five results changed.'),
    P('في المثال الثاني انقل السطر الذي لا يعمل إلى ما قبل `return`.', 'In the second example move the line that never runs to before the `return`.', 'ظهر مرتين: مرة لكل نداء لـ`getFee`.', 'It shows twice: once for each call of `getFee`.'),
    P('في المثال الثالث بدّل السطرين الثاني والثالث في الدالة.', 'In the third example swap the second and the third line of the function.', '‏`PAR` مع 300 صارت 0: وعدنا بتوصيل لا نقدر عليه.', '`PAR` with 300 is now 0: we promised a delivery that we can not do.'),
    P('في المثال الرابع اكتب النداء في VS Code وتوقف بعد القوس.', 'In the fourth example write the call in VS Code, and stop after the bracket.', 'يظهر شرحك واسم القيمة التي دورها الآن.', 'Your text shows, with the name of the value that is next.'),
    P('في المثال الخامس أضف دالة `isLarge(price)` تعيد نعم أو لا للمبلغ من 200.', 'In the fifth example add a function `isLarge(price)` that gives a yes or a no for an amount from 200.', '‏`return price >= 200;` بلا `if`. الشرط نفسه هو الجواب.', '`return price >= 200;`, with no `if`. The condition is the answer.'),
    P('في المثال الخامس اكتب `amout` بدل `amount` داخل `addTax`، واقرأ الرسالة في الطرفية.', 'In the fifth example write `amout` in place of `amount` inside `addTax`, and read the message in the terminal.', 'ترى السلسلة: `addTax` ثم `priceOf` ثم سطر البرنامج.', 'You see the chain: `addTax`, then `priceOf`, and then the line of the program.')
  ],
  drills: [
    D(B('اكتب `double(n)` تعيد ضعف الرقم.', 'Write `double(n)`, which gives back twice the number.'),
      `function double(n) {
  console.log(n * 2);
}`,
      { test: `expect(double(4), 8, 'double(4)')
expect(double(double(5)), 20, 'double(double(5))')` },
      [B('الطباعة ليست جواباً.', 'Printing is no answer.'), B('‏`return n * 2;`', '`return n * 2;`')],
      `function double(n) {
  return n * 2;
}`),
    D(B('اكتب `getFee(city, total)`: للمدينة المجهولة `null`، ومن 200 فأكثر 0، وإلا فمن الجدول.', 'Write `getFee(city, total)`: `null` for an unknown city, 0 from 200, and if not, from the table.'),
      `const fees = { RYD: 25, JED: 30 };
function getFee(city, total) {
  return fees[city];
}`,
      { test: `expect(getFee('RYD', 92), 25, "getFee('RYD', 92)")
expect(getFee('JED', 200), 0, "getFee('JED', 200)")
expect(getFee('PAR', 500), null, "getFee('PAR', 500)")` },
      [B('المدينة المجهولة أولاً.', 'The unknown city comes first.'), B('سطران من `if (…) return …;` قبل السطر الأخير.', 'Two lines of `if (…) return …;` before the last line.')],
      `const fees = { RYD: 25, JED: 30 };
function getFee(city, total) {
  if (fees[city] === undefined) return null;
  if (total >= 200) return 0;
  return fees[city];
}`),
    D(B('هذه الدالة تعيد `undefined`. أصلحها دون أن تغيّر الحساب.', 'This function gives back `undefined`. Repair it, and do not change the sum.'),
      `function total(price, bags) {
  return
    price * bags;
}`,
      { test: `expect(total(92, 2), 184, 'total(92, 2)')` },
      [B('ماذا يحدث بعد `return` وحدها في سطر؟', 'What happens after a `return` that is alone in its line?'), B('ارفع القيمة إلى السطر نفسه.', 'Move the value up into the same line.')],
      `function total(price, bags) {
  return price * bags;
}`),
    D(B('اكتب `isWeekend(day)`: صحيحة لـ`Fri` و`Sat` فقط.', 'Write `isWeekend(day)`: true only for `Fri` and `Sat`.'),
      `function isWeekend(day) {
  if (day === 'Fri' || 'Sat') return true;
  return false;
}`,
      { test: `expect(isWeekend('Sat'), true, "isWeekend('Sat')")
expect(isWeekend('Sun'), false, "isWeekend('Sun')")
expect(isWeekend('Fri'), true, "isWeekend('Fri')")` },
      [B('‏`\'Sat\'` وحدها «نعم» دائماً.', '`\'Sat\'` by itself is always a yes.'), B('‏`return day === \'Fri\' || day === \'Sat\';`', '`return day === \'Fri\' || day === \'Sat\';`')],
      `function isWeekend(day) {
  return day === 'Fri' || day === 'Sat';
}`),
    D(B('اكتب `cleanName(text)` تحذف المسافات وتكبّر أول حرف وتصغّر الباقي، واستعملها في `greet(text)` لتعيد `Hello Reem`.', 'Write `cleanName(text)`, which removes the spaces around it, makes the first letter a capital and the rest small, and use it in `greet(text)` to give back `Hello Reem`.'),
      `function greet(text) {
  return 'Hello ' + text;
}`,
      { test: `expect(cleanName('  rEEM '), 'Reem', 'cleanName')
expect(greet(' reem'), 'Hello Reem', 'greet')` },
      [B('‏`text.trim()` أولاً في اسم جديد.', 'First `text.trim()`, into a new name.'), B('‏`clean[0].toUpperCase() + clean.slice(1).toLowerCase()`', '`clean[0].toUpperCase() + clean.slice(1).toLowerCase()`')],
      `function cleanName(text) {
  const clean = text.trim();
  return clean[0].toUpperCase() + clean.slice(1).toLowerCase();
}
function greet(text) {
  return 'Hello ' + cleanName(text);
}`)
  ],
  code: [
    C(B('برنامج يُقرأ كالقصة', 'A program that reads like a story'), `// labels.mjs    node labels.mjs
const orders = [
  { id: 7, name: " reem ", phone: "050 123-4567", city: "RYD", bags: 2 },
  { id: 8, name: "FAHAD", phone: "12", city: "JED", bags: 1 },
];

// the story
for (const order of orders) {
  const phone = cleanPhone(order.phone);
  console.log(phone === null ? \`Order \${order.id}: call and ask for the phone\` : toLabel(order, phone));
}

// the details
function cleanPhone(text) {
  const digits = text.replace(/[^0-9]/g, "");
  return digits.length === 10 && digits.startsWith("05") ? digits : null;
}
function cleanName(text) {
  const clean = text.trim();
  return clean === "" ? "" : clean[0].toUpperCase() + clean.slice(1).toLowerCase();
}
function toLabel(order, phone) {
  const unit = order.bags === 1 ? "bag" : "bags";
  return \`#\${order.id}  \${cleanName(order.name)}  \${phone}  \${order.city}  \${order.bags} \${unit}\`;
}`, { node: 1 })
  ],
  words: [
    W('function', 'عمل له اسم، تكتبه مرة وتطلبه متى شئت', 'work with a name, written once and asked for at any time', 'The function `addTax` has one line.'),
    W('call', 'طلب من الدالة أن تعمل الآن', 'to ask a function to do its work now', 'Call it with brackets: `addTax(100)`.'),
    W('parameter', 'اسم داخل الدالة لقيمة ستصل', 'a name inside a function for a value that will come', '`amount` is the only parameter.'),
    W('return value', 'ما يخرج من الدالة', 'what comes out of a function', 'The return value is a number.'),
    W('definition', 'كتابة الدالة نفسها، لا نداؤها', 'the writing of the function, and not a call', 'The definition is at the end of the file.'),
    W('responsibility', 'العمل الذي تُسأل عنه الدالة', 'the job that a function has to do', 'Each function has one responsibility.')
  ],
  read: [
    R('javascript.info: Functions', 'https://javascript.info/function-basics', 'الأساس مع تمارين، وفصل عن الأسماء الجيدة.', 'The basics with tasks, and a part about good names.'),
    R('MDN: Functions', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions', 'مرجع تعود إليه طوال هذا الأسبوع.', 'A reference to come back to all this week.')
  ],
  challenge: B('افتح حل مشروع الأسبوع الثالث أو الرابع. اختر ثلاث كتل من خمسة أسطر على الأقل، واكتب لكل واحدة اسماً يبدأ بفعل، وما يدخل إليها وما يخرج منها، على ورقة، بلا كود. أي كتلة احتجت فيها إلى كلمة «و»؟ تلك تحتاج إلى قسمة.',
        'Open your solution of the project of week 3 or 4. Choose three blocks of at least five lines, and write for each, on paper and without code, a name that begins with a verb, what goes in, and what comes out. For which of them did you need the word “and”? That one has to be taken apart.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(n) {\n  n * 2;\n}\nconsole.log(f(5));\n```', 'What does this code print?\n\n```js\nfunction f(n) {\n  n * 2;\n}\nconsole.log(f(5));\n```'), ['undefined'], B('الحساب حدث ولم يخرج. بلا `return` تعيد الدالة `undefined`.', 'The sum was done, and did not come out. Without a `return` a function gives back `undefined`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(n) {\n  if (n > 10) return "big";\n  return "small";\n}\nconsole.log(f(10), f(f(20)));\n```', 'What does this code print?\n\n```js\nfunction f(n) {\n  if (n > 10) return "big";\n  return "small";\n}\nconsole.log(f(10), f(f(20)));\n```'), ['small small'], B('عشرة ليست فوق العشرة. والنص `big` مقارنته برقم «لا» دائماً.', 'Ten is not above ten. And the text `big` compared with a number is always a no.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction sub(a, b) {\n  return a - b;\n}\nconsole.log(sub(3, 10), sub(3));\n```', 'What does this code print?\n\n```js\nfunction sub(a, b) {\n  return a - b;\n}\nconsole.log(sub(3, 10), sub(3));\n```'), ['-7 NaN'], B('بالمكان: 3 ناقص 10. وفي الثانية `b` ناقصة فهي `undefined`.', 'It goes by place: 3 minus 10. In the second `b` is missing, so it is `undefined`.'), {}),
    Q(B('لماذا الأفضل أن تعيد الدالة الرسوم بدل أن تطبعها؟', 'Why is it better that a function gives back the fee, and does not print it?'), [
      B('ليستعملها أي مكان', 'any place can use it'),
      B('لأن الطباعة بطيئة', 'printing is slow'),
      B('لأن الطباعة تحذف القيمة', 'printing removes the value'),
      B('لتعمل بلا قوسين', 'it works without brackets')
    ], B('الطرفية والصفحة والملف كلها تأخذ الجواب وتعرضه بطريقتها.', 'The terminal, the page and a file can all take the answer, and show it in their own way.')),
    Q(B('‏`getFee` تعيد `null` للمدينة المجهولة، لا صفراً. لماذا؟', '`getFee` gives back `null` for an unknown city, and not zero. Why?'), [
      B('الصفر يعني توصيلاً مجانياً', 'zero means free delivery'),
      B('الصفر ليس رقماً', 'zero is no number'),
      B('‏`null` أسرع في الحساب', 'sums are faster with `null`'),
      B('‏`return` لا تقبل الصفر', '`return` does not accept a zero')
    ], B('لكل معنى قيمة خاصة به، فلا يُقرأ «لا نوصل» على أنه مجاني.', 'Each meaning has a value of its own, so “no delivery” is not read as free of charge.')),
    Q(B('كتبت `"Total: " + getTotal` فظهر كود في الفاتورة. ما الناقص؟', 'You wrote `"Total: " + getTotal`, and code showed up in the invoice. What is missing?'), [
      B('القوسان بعد الاسم', 'the brackets after the name'),
      B('علامتا التنصيص', 'the quotes around the name'),
      B('كلمة `function` قبله', 'the word `function` before it'),
      B('كلمة `return` قبله', 'the word `return` before it')
    ], B('بلا قوسين هي الدالة نفسها. والقوسان يطلبان منها أن تعمل.', 'Without brackets it is the function itself. The brackets ask it to do its work.')),
    Q(B('‏`getFee(300, "RYD")` مقلوبة. ماذا يحدث؟', '`getFee(300, "RYD")` is the wrong way round. What happens?'), [
      B('جواب خاطئ بلا رسالة', 'a wrong answer, with no message'),
      B('خطأ يقول إن المكان خطأ', 'an error that names the place'),
      B('اللغة تبدّلهما وحدها', 'the language swaps them'),
      B('الدالة لا تبدأ أصلاً', 'the function does not begin')
    ], B('القيم تُوزع بالمكان، والدالة لا تعرف ما قصدته.', 'Values are given out by their place, and the function does not know what you meant.')),
    Q(B('كيف تعرف أن الدالة تعمل أكثر من عمل؟', 'How do you know that a function has more than one job?'), [
      B('تحتاج إلى «و» لتصفها', 'you need an “and” to describe it'),
      B('فيها أكثر من `return`', 'it has more than one `return`'),
      B('تأخذ قيمتين', 'it takes two values'),
      B('تنادي دالة أخرى', 'it calls another function')
    ], B('جملة واحدة لعمل واحد. «تقرأ وتحسب وتطبع» ثلاث دوال.', 'One sentence for one job. “Reads and adds and prints” is three functions.')),
    O(B('الخطوات حين تنادي `priceOf(order)` وهي تنادي `addTax`. رتّب:', 'What happens when you call `priceOf(order)`, and it calls `addTax`. Put it in order.'), [
      B('يدخل السجل إلى `priceOf`', 'the record goes into `priceOf`'),
      B('تحسب الأكياس في السعر', 'it multiplies the bags by the price'),
      B('تنادي `addTax` بالناتج', 'it calls `addTax` with the result'),
      B('تعيد `addTax` المبلغ مع الضريبة', '`addTax` gives back the amount with the tax'),
      B('تعيد `priceOf` المبلغ لمن ناداها', '`priceOf` gives the amount to whoever called it')
    ], B('الداخلية تنتهي أولاً، ثم يعود العمل إلى من ناداها.', 'The inner one ends first, and then the work goes back to the one that called it.'))
  ]
};
