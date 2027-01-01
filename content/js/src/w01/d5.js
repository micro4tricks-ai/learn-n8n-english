// JavaScript week 1, day 5 — input, work, output: text with values inside, two decimals for money, values from the command line, a page with boxes and a button, and a refusal that says why.
// Checked 2027-01-01: the scripts ran here on Node 24 with the arguments shown, and the page ran in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من الناس إلى النتيجة', 'From people to a result'),
  goal: B('تكتب برنامجاً كاملاً: يأخذ أرقاماً من الطرفية أو من صفحة، ويرفض ما لا يصلح، ويحسب، ويعرض المال بمنزلتين.',
        'Write a complete program: it takes numbers from the terminal or from a page, refuses what is not usable, calculates, and shows money with two decimals.'),
  learn: [
    L(B('مدخل، ثم عمل، ثم مخرج', 'Input, then work, then output'),
      B('كل برنامج ستكتبه، من حاسبة صغيرة إلى نظام شركة، له ثلاثة أجزاء:\n\n1. **المدخل**: ما يصل من إنسان أو ملف أو خدمة.\n2. **العمل**: الحساب والقرار.\n3. **المخرج**: ما يُعرض أو يُحفظ أو يُرسل.\n\nاكتبها **منفصلة**، وبهذا الترتيب. من يخلطها يطبع في وسط الحساب، ويحسب داخل سطر الطباعة، ثم لا يعرف أين الخطأ.\n\nوللفصل فائدة ثانية ستراها في آخر هذا اليوم: تأخذ **العمل كما هو** من برنامج الطرفية، وتضعه في صفحة فيها خانات وزر. تغيّر المدخل والمخرج فقط.\n\nابدأ دائماً بالمخرج في ذهنك: «ماذا تريد هدى أن تقرأ؟». تريد: `250 g at 92 SAR a kilo: 23.00 SAR`. من هذا السطر تعرف ما تحتاج إليه: غرامات، وسعر كيلو.',
        'Each program that you will write, from a small calculator to the system of a company, has three parts:\n\n1. **Input**: what arrives from a person, a file or a service.\n2. **Work**: the calculation and the decision.\n3. **Output**: what is shown, saved or sent.\n\nWrite them **apart**, and in this order. Whoever mixes them prints in the middle of a calculation, calculates inside a line that prints, and then can not find the mistake.\n\nKeeping them apart has a second use that you will see at the end of this day: you take **the work as it is** from the program in the terminal, and put it into a page with boxes and a button. Only the input and the output change.\n\nIn your head always begin with the output: “what does Huda want to read?” She wants: `250 g at 92 SAR a kilo: 23.00 SAR`. That line tells you what you need: grams, and the price of a kilo.'),
      `// input
const pricePerKilo = 92;
const grams = 250;
// work
const price = pricePerKilo * grams / 1000;
// output
console.log(grams, "g at", pricePerKilo, "SAR a kilo:", price, "SAR");`,
      B('لا تكتب الحساب نفسه مرتين، مرة للطباعة ومرة للحفظ. احسب مرة، وأعط الناتج اسماً، ثم استعمله حيث شئت.', 'Do not write the same calculation twice, once to print and once to save. Work it out once, give the result a name, and use it wherever you like.'), { run: 'js' }),
    L(B('نص في داخله قيم', 'Text with values inside'),
      B('الفاصلة في `console.log` تضع مسافة دائماً، والجمع بـ`+` يملأ السطر بعلامات التنصيص. هناك طريقة أوضح، اسمها **template literal**:\n\n- ابدأ النص وانتهِ بالعلامة المائلة، لا بعلامة التنصيص. تجدها غالباً تحت مفتاح `Esc`.\n- ضع كل قيمة بين `${` و`}`.\n\nقارن السطرين في المثال: الناتج واحد، والثاني يُقرأ كجملة.\n\nما بين القوسين **كود**: يمكن أن يكون اسماً، أو حساباً مثل `${cups * 20}`.\n\nوفيها ميزة أخرى: النص يمكن أن يمتد على **عدة أسطر** كما هو. هذا مفيد لرسالة إلى عميل.\n\nمتى تستعمل أي علامة؟\n\n| تكتب | متى |\n|---|---|\n| `"..."` أو `\'...\'` | نص ثابت بلا قيم |\n| العلامة المائلة | نص فيه قيمة أو أكثر من سطر |',
        'A comma in `console.log` always puts a space, and joining with `+` fills the line with quotes. There is a clearer way, called a **template literal**:\n\n- Begin and end the text with a backtick, and not with a quote. The key is mostly below `Esc`.\n- Put each value between `${` and `}`.\n\nCompare the two lines in the example: the result is the same, and the second can be read like a sentence.\n\nWhat is between the braces is **code**: it can be a name, or a calculation such as `${cups * 20}`.\n\nIt can do one more thing: the text can go over **several lines**, just as it is. This is useful for a message to a customer.\n\nWhich sign do you use, and when?\n\n| You write | When |\n|---|---|\n| `"..."` or `\'...\'` | fixed text with no values |\n| a backtick | text with a value, or with more than one line |'),
      `const name = "Reem";
const cups = 3;
console.log("Hello " + name + ", your " + cups + " cups: " + cups * 20 + " SAR.");
console.log(\`Hello \${name}, your \${cups} cups: \${cups * 20} SAR.\`);
console.log(\`Dear \${name},
your order is ready.
Mokha Coffee\`);`,
      B('رأيت على الشاشة `Hello ${name}` بحروفها؟ كتبت النص بعلامة تنصيص عادية. القيم تدخل فقط مع العلامة المائلة.', 'You see `Hello ${name}` on the screen, letter by letter? The text was written with a plain quote. Values only go in with the backtick.'), { run: 'js' }),
    L(B('منزلتان للمال: `toFixed`', 'Two decimals for money: `toFixed`'),
      B('اطبع `46 * 0.15` فتظهر `6.8999999999999995`. لا أحد يضع هذا في فاتورة.\n\nليس خطأ في جافاسكريبت وحدها. الحاسوب يحفظ الكسور بالنظام الثنائي، و0.15 فيه بلا نهاية، كما أن الثلث في أرقامنا `0.3333…` بلا نهاية. التفاصيل في الأسبوع 2.\n\nللعرض تكتب: `amount.toFixed(2)`، فتحصل على منزلتين دائماً: `6.90` و`23.00`.\n\n**وانتبه إلى أمرين:**\n\n1. ‏`toFixed` تعطي **نصاً**. لو جمعت اثنين منها لصقتهما: `"6.90" + "23.00"` هي `"6.9023.00"`.\n2. لذلك قرّب **في السطر الأخير**، عند العرض. الحسابات كلها قبله بأرقام.\n\nوللأرقام الكبيرة فواصل تسهّل القراءة:\n\n`(12500).toLocaleString("en-US")` تعطي `12,500`. وهي نص أيضاً.',
        'Print `46 * 0.15` and you get `6.8999999999999995`. Nobody puts this on a bill.\n\nIt is not a mistake of JavaScript alone. A computer keeps fractions in the binary system, and there 0.15 has no end, just as a third in our own digits, `0.3333…`, has no end. The details are in week 2.\n\nTo show it you write `amount.toFixed(2)`, and always get two decimals: `6.90` and `23.00`.\n\n**Take care with two things:**\n\n1. `toFixed` gives **text**. Add two of them and they are joined: `"6.90" + "23.00"` is `"6.9023.00"`.\n2. So round **in the last line**, when you show it. All the calculations before that are with numbers.\n\nLarge numbers are easier to read with commas:\n\n`(12500).toLocaleString("en-US")` gives `12,500`. That is text, too.'),
      `const price = 46;
const vat = price * 0.15;
console.log(vat);
console.log(vat.toFixed(2));
console.log("Wrong:", price.toFixed(2) + vat.toFixed(2));
console.log("Right:", (price + vat).toFixed(2));
console.log((12500).toLocaleString("en-US"));`,
      B('مجموع المبالغ المعروضة قد يختلف عن المجموع المعروض بهللة واحدة، لأن كل سطر قُرّب وحده. قرّر مع المحاسب أيهما الصحيح، واكتب القاعدة. الأسبوع 2 يعلّمك حساب المال بالهللات.', 'The sum of the amounts that you show can differ by one halala from the sum that you show, because each line was rounded by itself. Decide with the accountant which is right, and write the rule down. Week 2 teaches you to calculate money in halalas.'), { run: 'js' }),
    L(B('قيم من سطر الأوامر: `process.argv`', 'Values from the command line: `process.argv`'),
      B('برنامجنا يحسب كيساً واحداً بسعر مكتوب في داخله. لحساب كيس آخر تفتح الملف وتغيّره. نريد أن نكتب:\n\n`node bag.mjs 92 250`\n\nكل ما تكتبه بعد الأمر يجده برنامجك في `process.argv`، وهي **قائمة** أماكنها مرقّمة من صفر:\n\n| المكان | ما فيه |\n|---|---|\n| `process.argv[0]` | مسار برنامج Node |\n| `process.argv[1]` | مسار ملفك |\n| `process.argv[2]` | أول ما كتبته: `"92"` |\n| `process.argv[3]` | الثاني: `"250"` |\n\nفقيمك تبدأ من **2**. وهي نصوص دائماً، فحوّلها بـ`Number` في السطر نفسه.\n\nوإذا كان في القيمة مسافة فضعها بين علامتي تنصيص: `node hello.mjs "Abu Ali"`.\n\nلا شيء في الأمر؟ عندها `process.argv[2]` هي `undefined`، و`Number(undefined)` هي `NaN`، فيُطبع `NaN SAR`. الدرس الأخير يعالج ذلك.',
        'Our program works out one bag, with a price written inside it. For another bag you open the file and change it. We want to type:\n\n`node bag.mjs 92 250`\n\nAll that you type after the command is found by your program in `process.argv`, **a list** with places numbered from zero:\n\n| The place | What is in it |\n|---|---|\n| `process.argv[0]` | the path of the program Node |\n| `process.argv[1]` | the path of your file |\n| `process.argv[2]` | the first thing that you typed: `"92"` |\n| `process.argv[3]` | the second: `"250"` |\n\nSo your values begin at **2**. They are always text, so convert them with `Number` in the same line.\n\nWhen a value has a space in it, put it in quotes: `node hello.mjs "Abu Ali"`.\n\nNothing in the command? Then `process.argv[2]` is `undefined`, `Number(undefined)` is `NaN`, and `NaN SAR` is printed. The last lesson deals with that.'),
      `// bag.mjs    run it with:  node bag.mjs 92 250
const pricePerKilo = Number(process.argv[2]);
const grams = Number(process.argv[3]);
const price = pricePerKilo * grams / 1000;
console.log(\`\${grams} g at \${pricePerKilo} SAR a kilo: \${price.toFixed(2)} SAR\`);`,
      B('لا تضع كلمة مرور في سطر الأوامر. الطرفية تحفظ كل ما كتبته، والسهم إلى أعلى يعيده لمن يجلس بعدك.', 'Do not put a password on the command line. The terminal keeps all that you typed, and the up arrow brings it back for whoever sits there after you.'), { node: 1, args: ['92', '250'] }),
    L(B('العمل نفسه في صفحة، مع رفض يقول لماذا', 'The same work in a page, and a refusal that says why'),
      B('سارة لا تفتح طرفية. تريد خانتين وزراً. السطر الذي يحسب **لم يتغير**؛ تغيّر ما قبلها وما بعدها:\n\n- **المدخل:** `document.querySelector("#kilo").value`. ما في الخانة، وهو **نص دائماً**.\n- **متى؟** حين يُضغط الزر: `addEventListener("click", ...)`. ما بين القوسين يُنفَّذ عند كل ضغطة.\n- **المخرج:** `.textContent = ...`.\n\nوالآن اترك خانة فارغة واضغط. يظهر `0.00 SAR`! صدّقت الصفحة خانة فارغة. واكتب `92 SAR` في الأولى: `NaN SAR`.\n\nالمدخل يأتي من إنسان، والإنسان يخطئ. فاسأل **قبل العمل**:\n\n`if (!(pricePerKilo > 0)) { ... }`\n\nعلامة `!` تعني «ليس». فالسطر يقرأ: إذا لم يكن السعر أكبر من صفر. وهذا السؤال الواحد يمسك الصفر والسالب و`NaN` معاً، لأن `NaN > 0` جوابها `false`.\n\nوقل للناس **ماذا يفعلون**، لا «خطأ». في قالب اليوم تجد الصيغة الكاملة، و`if` لها الأسبوع 3.',
        'Sara does not open a terminal. She wants two boxes and a button. The line that calculates **has not changed**; what comes before and after it has:\n\n- **Input:** `document.querySelector("#kilo").value`. It is what is in the box, and **always text**.\n- **When?** When the button is pressed: `addEventListener("click", ...)`. What is inside runs at each press.\n- **Output:** `.textContent = ...`.\n\nNow leave a box empty and press. It shows `0.00 SAR`! The page believed an empty box. And type `92 SAR` into the first one: `NaN SAR`.\n\nInput comes from a person, and people make mistakes. So ask **before the work**:\n\n`if (!(pricePerKilo > 0)) { ... }`\n\nThe `!` means “not”. So the line reads: if the price is not greater than zero. This one question catches zero, a negative number and `NaN` together, because `NaN > 0` is `false`.\n\nAnd tell people **what to do**, and not “error”. The template of today has the complete form, and week 3 is about `if`.'),
      `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<label>Price of a kilo <input id="kilo" value="92"></label><br>
<label>Grams <input id="grams" value="250"></label><br>
<button id="go">Calculate</button>
<p id="out"></p>
<script>
  document.querySelector("#go").addEventListener("click", () => {
    const pricePerKilo = Number(document.querySelector("#kilo").value);
    const grams = Number(document.querySelector("#grams").value);
    const price = pricePerKilo * grams / 1000;
    document.querySelector("#out").textContent = \`\${price.toFixed(2)} SAR\`;
  });
</script>`,
      B('لا تكتب `if (pricePerKilo < 0)` وتظن أنك انتهيت: `NaN < 0` جوابها `false` أيضاً، فيمرّ الخطأ. اسأل عمّا **تريده**، ثم اعكسه بـ`!`.', 'Do not write `if (pricePerKilo < 0)` and think that you are done: `NaN < 0` is `false`, too, so the mistake gets through. Ask for what you **want**, and turn it round with `!`.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول غيّر الغرامات إلى 1000 والسعر إلى 110 وشغّل.', 'In the first example change the grams to 1000 and the price to 110, and run it.', '`1000 g at 110 SAR a kilo: 110 SAR`.', '`1000 g at 110 SAR a kilo: 110 SAR`.'),
    P('أعد كتابة سطر الطباعة في المثال الأول بالعلامة المائلة و`${...}`.', 'Write the line that prints in the first example again, with backticks and `${...}`.', 'الناتج نفسه حرفاً حرفاً: `250 g at 92 SAR a kilo: 23 SAR`.', 'The same result, letter by letter: `250 g at 92 SAR a kilo: 23 SAR`.'),
    P('في الـ Console اكتب `0.1 + 0.2` ثم `(0.1 + 0.2).toFixed(2)`.', 'In the Console type `0.1 + 0.2`, and then `(0.1 + 0.2).toFixed(2)`.', '`0.30000000000000004` ثم `\'0.30\'`. انظر إلى العلامتين: الثاني نص.', '`0.30000000000000004`, and then `\'0.30\'`. Look at the quotes: the second is text.'),
    P('احفظ `bag.mjs` وشغّله بثلاث طرق: `node bag.mjs 92 250`، ثم `node bag.mjs 110 500`، ثم بلا أرقام.', 'Save `bag.mjs` and run it in three ways: `node bag.mjs 92 250`, then `node bag.mjs 110 500`, and then without numbers.', '`23.00 SAR`، ثم `55.00 SAR`، ثم `NaN g at NaN SAR a kilo: NaN SAR`.', '`23.00 SAR`, then `55.00 SAR`, and then `NaN g at NaN SAR a kilo: NaN SAR`.'),
    P('شغّل مثال الصفحة، واكتب أرقاماً من عندك، ثم اترك خانة فارغة، ثم اكتب فيها كلمة.', 'Run the example with the page and type numbers of your own, then leave a box empty, and then type a word into it.', 'نتيجة صحيحة، ثم `0.00 SAR`، ثم `NaN SAR`. الاثنتان الأخيرتان هما ما يجب أن يُرفض.', 'A right result, then `0.00 SAR`, and then `NaN SAR`. The last two are what must be refused.'),
    P('شغّل قالب اليوم `bag-safe.mjs` بأربع محاولات سيئة: بلا أرقام، وصفر، وسالب، وكلمة.', 'Run the template of today, `bag-safe.mjs`, with four bad tries: no numbers, zero, a negative number, and a word.', 'الرسالة نفسها أربع مرات، وفيها مثال صحيح يستطيع الإنسان أن ينسخه.', 'The same message four times, with a right example in it that a person can copy.')
  ],
  drills: [
    D(B('بالعلامة المائلة و`${...}` اطبع بالضبط: `Order 207: 4 bags for Fahad`. خذ القيم الثلاث من المتغيرات.', 'With backticks and `${...}` print exactly: `Order 207: 4 bags for Fahad`. Take all three values from the variables.'),
      `const id = 207;
const bags = 4;
const customer = "Fahad";
console.log("Order \${id}: \${bags} bags for \${customer}");`,
      { out: `Order 207: 4 bags for Fahad` },
      [B('الأسطر صحيحة إلا علامة واحدة في البداية وأخرى في النهاية.', 'All is right except for one sign at the beginning and one at the end.'), B('بدّل `"` بالعلامة المائلة التي تحت `Esc`.', 'Change `"` to the backtick below `Esc`.')],
      `const id = 207;
const bags = 4;
const customer = "Fahad";
console.log(\`Order \${id}: \${bags} bags for \${customer}\`);`),
    D(B('الفاتورة تلصق بدل أن تجمع. أصلحها لتطبع `To pay: 52.90`.', 'The bill joins in place of adding. Repair it so that it prints `To pay: 52.90`.'),
      `const price = 46;
const vat = (price * 0.15).toFixed(2);
const toPay = price + vat;
console.log(\`To pay: \${toPay}\`);`,
      { out: `To pay: 52.90` },
      [B('ما نوع `vat` بعد `toFixed`؟', 'What is the type of `vat` after `toFixed`?'), B('احذف `toFixed` من السطر الثاني، واكتبها في سطر الطباعة.', 'Take `toFixed` out of the second line, and write it in the line that prints.')],
      `const price = 46;
const vat = price * 0.15;
const toPay = price + vat;
console.log(\`To pay: \${toPay.toFixed(2)}\`);`),
    D(B('كُتب الأمر `node pay.mjs 12 35.5`. القائمة `argv` مثل `process.argv`. أنشئ `hours` و`rate` رقمين من مكانيهما، و`pay` حاصل ضربهما.', 'The command was `node pay.mjs 12 35.5`. The list `argv` is like `process.argv`. Make `hours` and `rate`, two numbers from their places, and `pay`, their product.'),
      `const argv = ['node', 'pay.mjs', '12', '35.5'];
const hours = argv[1];
const rate = argv[2];
const pay = hours * rate;`,
      { test: `expect(hours, 12, 'hours')
expect(rate, 35.5, 'rate')
expect(pay, 426, 'pay')` },
      [B('العد من صفر، وأول مكانين ليسا لك.', 'Counting begins at zero, and the first two places are not yours.'), B('‏`Number(argv[2])` و`Number(argv[3])`.', '`Number(argv[2])` and `Number(argv[3])`.')],
      `const argv = ['node', 'pay.mjs', '12', '35.5'];
const hours = Number(argv[2]);
const rate = Number(argv[3]);
const pay = hours * rate;`),
    D(B('أنشئ `ok` لكل قيمة في `grams`: تكون `true` فقط إذا كان الرقم أكبر من صفر. جرّبها أيضاً مع صفر و`NaN` في ذهنك.', 'Make `ok` for the value in `grams`: it is `true` only when the number is greater than zero. In your head try it with zero and `NaN`, too.'),
      `const typed = '-250';
const grams = Number(typed);
const ok = grams !== 0;`,
      { test: `expect(ok, false, 'ok for -250')
assert(typeof ok === 'boolean', 'ok should be true or false')` },
      [B('المقارنة نفسها تعطي `true` أو `false`.', 'A comparison gives `true` or `false` by itself.'), B('‏`const ok = grams > 0;`', '`const ok = grams > 0;`')],
      `const typed = '-250';
const grams = Number(typed);
const ok = grams > 0;`),
    D(B('رتّب البرنامج: مدخل، ثم عمل، ثم مخرج، ليطبع `3 cups: 69.00 SAR`. الحساب: الأكواب في السعر، ومعها 15%.', 'Put the program in order, input, work and output, so that it prints `3 cups: 69.00 SAR`. The work: cups times price, with 15% on top.'),
      `console.log(\`\${cups} cups: \${total.toFixed(2)} SAR\`);
const total = cups * price * 1.15;
const cups = 3;
const price = 20;`,
      { out: `3 cups: 69.00 SAR` },
      [B('لا يُستعمل اسم قبل أن يُنشأ.', 'A name is not used before it is made.'), B('الأكواب والسعر، ثم المجموع، ثم الطباعة.', 'Cups and price, then the total, and then printing.')],
      `const cups = 3;
const price = 20;
const total = cups * price * 1.15;
console.log(\`\${cups} cups: \${total.toFixed(2)} SAR\`);`)
  ],
  code: [
    C(B('‏`bag-safe.mjs`: برنامج يرفض المدخل السيئ ويقول لماذا', '`bag-safe.mjs`: a program that refuses bad input and says why'), `// bag-safe.mjs    run it with:  node bag-safe.mjs 92 250
// input
const pricePerKilo = Number(process.argv[2]);
const grams = Number(process.argv[3]);
// is it usable?  This one question also catches zero, negative numbers and NaN.
if (!(pricePerKilo > 0 && grams > 0)) {
  console.error("Give two numbers greater than zero: the price of a kilo, and the grams.");
  console.error("For example:  node bag-safe.mjs 92 250");
  process.exit(1);            // stop here, and tell whoever ran it that it failed
}
// work
const price = pricePerKilo * grams / 1000;
// output
console.log(\`\${grams} g at \${pricePerKilo} SAR a kilo: \${price.toFixed(2)} SAR\`);`, { node: 1, args: ['92', '250'] })
  ],
  words: [
    W('input', 'ما يصل إلى البرنامج من إنسان أو ملف أو خدمة', 'what reaches the program from a person, a file or a service', 'Check the input before you calculate.'),
    W('output', 'ما يعرضه البرنامج أو يحفظه أو يرسله', 'what the program shows, saves or sends', 'The output is one line with the price.'),
    W('template literal', 'نص بين علامتين مائلتين تدخل فيه القيم بـ`${...}`', 'text in backticks that takes values with `${...}`', 'Use a template literal for the message to the customer.'),
    W('command line', 'السطر الذي تكتب فيه الأمر وقيمه في الطرفية', 'the line in the terminal where you type a command and its values', 'Give the price on the command line.'),
    W('toFixed', 'يكتب الرقم بعدد ثابت من المنازل، والناتج نص', 'writes a number with a fixed number of decimals; the result is text', 'Write `price.toFixed(2)` in the last line.'),
    W('argument', 'قيمة تعطيها لأمر أو لدالة', 'a value that you give to a command or a function', 'The first argument is the price of a kilo.')
  ],
  read: [
    R('MDN: Template literals', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals', 'المرجع الرسمي للنص الذي في داخله قيم. الفقرات الأولى تكفي اليوم.', 'The official reference on text with values inside. The first paragraphs are enough for today.'),
    R('Node.js: process.argv', 'https://nodejs.org/api/process.html#processargv', 'ما في القائمة بالضبط، مع مثال رسمي قصير.', 'What exactly is in the list, with a short official example.')
  ],
  challenge: B('اكتب `split.mjs`: يقسم فاتورة على عدد من الأصدقاء. الأمر: `node split.mjs 187.5 4`، والناتج: `Each pays 46.88 SAR`. ثم اضرب 46.88 في 4 بيدك: كم هللة زادت؟ اطبع سطراً ثانياً يقول كم يزيد المجموع أو ينقص عن الفاتورة. بعدها ارفض الصفر والكلمات برسالة فيها مثال صحيح، وجرّب 10 على 3.',
        'Write `split.mjs`: it splits a bill between friends. The command is `node split.mjs 187.5 4`, and the output is `Each pays 46.88 SAR`. Then multiply 46.88 by 4 by hand: how many halalas too many? Print a second line that says by how much the sum is above or below the bill. After that refuse zero and words with a message that has a right example in it, and try 10 between 3.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst n = 4;\nconsole.log(`${n} bags, ${n * 2} kilos`);\n```', 'What does this code print?\n\n```js\nconst n = 4;\nconsole.log(`${n} bags, ${n * 2} kilos`);\n```'), ['4 bags, 8 kilos'], B('ما بين `${` و`}` كود: اسم أو حساب. والباقي نص كما هو.', 'What is between `${` and `}` is code: a name or a calculation. The rest is text, as it is.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst price = 7.5;\nconsole.log(price.toFixed(2));\n```', 'What does this code print?\n\n```js\nconst price = 7.5;\nconsole.log(price.toFixed(2));\n```'), ['7.50'], B('منزلتان دائماً، حتى لو كانت الثانية صفراً. هكذا يُكتب المال.', 'Always two decimals, even when the second is a zero. This is how money is written.'), {}),
    Q(B('على الشاشة: `Hello ${name}` بحروفها. ما السبب؟', 'The screen shows `Hello ${name}`, letter by letter. Why?'), [
      B('النص بعلامة تنصيص عادية، لا مائلة', 'the text has plain quotes, and no backticks'),
      B('المتغير `name` لم يُنشأ قبل هذا السطر', 'the variable `name` was not made before this line'),
      B('الاسم فيه حروف عربية لا تُطبع هنا', 'the name has letters that can not be printed here'),
      B('نسيت كتابة `+` بين النص والمتغير', 'you forgot the `+` between text and variable')
    ], B('لو كان الاسم غير موجود لظهر خطأ. القيم تدخل النص مع العلامة المائلة وحدها.', 'If the name did not exist you would get an error. Values only go into text in backticks.')),
    Q(B('كُتب الأمر `node bag.mjs 92 250`. أين تجد `250`؟', 'The command was `node bag.mjs 92 250`. Where do you find `250`?'), [
      '`process.argv[3]`',
      '`process.argv[1]`',
      '`process.argv[2]`',
      '`process.argv[4]`'
    ], B('‏0 لـNode و1 لملفك، فقيمك تبدأ من 2. والثانية في 3.', '0 is Node and 1 is your file, so your values begin at 2. The second one is at 3.')),
    Q(B('‏`price.toFixed(2) + vat.toFixed(2)` تعطي `46.006.90`. ما الإصلاح؟', '`price.toFixed(2) + vat.toFixed(2)` gives `46.006.90`. What is the repair?'), [
      B('اجمع الرقمين أولاً، ثم قرّب', 'add the two numbers first, and then round'),
      B('استعمل `toFixed(0)` بدل 2', 'use `toFixed(0)` in the place of 2'),
      B('ضع مسافة بينهما في الطباعة', 'put a space between them when you print'),
      B('بدّل علامة `+` بالفاصلة بينهما', 'put a comma in the place of the `+`')
    ], B('‏`toFixed` تعطي نصاً، و`+` تلصق النصوص. التقريب آخر خطوة قبل العرض.', '`toFixed` gives text, and `+` joins texts. Rounding is the last step before showing.')),
    Q(B('أي شرط يرفض الصفر والسالب و`NaN` معاً؟', 'Which condition refuses zero, negative numbers and `NaN` together?'), [
      '`!(grams > 0)`',
      '`grams < 0`',
      '`grams === NaN`',
      '`grams <= 0`'
    ], B('كل مقارنة مع `NaN` جوابها `false`. فاسأل عمّا تريده، ثم اعكسه.', 'Each comparison with `NaN` is `false`. So ask for what you want, and turn it round.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = "5";\nconst b = "2";\nconsole.log(Number(a) + Number(b));\n```', 'What does this code print?\n\n```js\nconst a = "5";\nconst b = "2";\nconsole.log(Number(a) + Number(b));\n```'), ['7'], B('ما يأتي من خانة أو من سطر الأوامر نص، فحوّله عند الباب. بلا التحويل يظهر `52`.', 'What comes from a box or the command line is text, so convert it at the door. Without that you get `52`.'), {}),
    Q(B('نقلت الحاسبة من الطرفية إلى صفحة. ماذا بقي كما هو؟', 'You moved the calculator from the terminal to a page. What stayed the same?'), [
      B('سطر الحساب', 'the line that calculates'),
      B('طريقة أخذ القيم', 'the way it takes the values'),
      B('مكان ظهور الناتج', 'the place where the result shows'),
      B('كل الملف بلا تغيير', 'the whole file, with no change')
    ], B('لهذا نفصل المدخل عن العمل عن المخرج: العمل يعيش في أي مكان.', 'This is why input, work and output are kept apart: the work can live anywhere.')),
    O(B('رتّب أجزاء برنامج يقبل أرقاماً من الناس:', 'Put the parts of a program that takes numbers from people in order.'), [
      B('خذ القيم وحوّلها إلى أرقام', 'take the values and turn them into numbers'),
      B('ارفض ما لا يصلح، وقل لماذا', 'refuse what is not usable, and say why'),
      B('احسب بالأرقام كاملة', 'calculate with the full numbers'),
      B('قرّب إلى منزلتين واعرض', 'round to two decimals and show it')
    ], B('الرفض قبل الحساب، والتقريب بعده. من يعكسهما يعرض `NaN` أو يخسر هللات.', 'Refusing comes before the calculation, and rounding after it. Whoever turns this round shows `NaN`, or loses halalas.'))
  ]
};
