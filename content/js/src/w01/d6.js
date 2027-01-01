// JavaScript week 1, day 6 — review, project (a quote from the command line and in a page), test bank.
// Checked 2027-01-01: check.mjs gives 10 of 10 with the solution on Node 24, and the page ran in Edge.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المراجعة ومشروع عرض السعر واختبار الأسبوع', 'Review, the quote project and the weekly test'),
  goal: B('تكتب برنامجاً تستعمله سارة كل يوم: عرض سعر من خمس قيم، في الطرفية أولاً ثم في صفحة، ثم تختبر نفسك.',
        'Write a program that Sara uses every day: a quote from five values, first in the terminal and then in a page, and then test yourself.'),
  review: [
    B('لا يظهر شيء من ملف إلا بـ`console.log`. والنص بين علامتين، والحساب بلا علامات.', 'Nothing shows from a file without `console.log`. Text goes in quotes, and a calculation does not.'),
    B('‏`const` دائماً، و`let` حين تتغير القيمة. والسطر يُحسب مرة واحدة، فالمجموع بعد آخر تغيير.', 'Always `const`, and `let` when the value changes. A line is worked out once, so the total comes after the last change.'),
    B('كل ما يأتي من الناس نص: حوّله بـ`Number` عند الباب، واسأل عن الفراغ وعن `NaN`.', 'All that comes from people is text: convert it with `Number` at the door, and ask about empty and `NaN`.'),
    B('رسالة الخطأ: النوع، وما حدث، ورقم السطر. واسم ملفك هو الذي يهمك في رسالة Node الطويلة.', 'An error message: the kind, what happened, and the line. In Node\'s long message look for the name of your file.'),
    B('‏`document` للمتصفح، و`process` لـNode. اللغة واحدة.', '`document` is for the browser, and `process` is for Node. The language is the same.'),
    B('مدخل، ثم رفض السيئ، ثم عمل بالأرقام كاملة، ثم `toFixed(2)` في آخر سطر.', 'Input, refuse what is bad, work with the full numbers, and `toFixed(2)` in the last line.')
  ],
  project: B('**عرض السعر.** كل يوم يسأل عميل: «كم أربعة أكياس مع خصم عشرة بالمئة؟». تحسبها سارة بالآلة الحاسبة، ومرتين هذا الشهر حسبت الضريبة قبل الخصم. اكتب لها البرنامج.\n\n**الجزء الأول: `quote.mjs` في الطرفية.** يأخذ خمس قيم: اسم العميل، وسعر الكيلو، وغرامات الكيس، وعدد الأكياس، ونسبة الخصم.\n\n`node quote.mjs "Reem" 92 250 4 10`\n\nويطبع ستة أسطر، بهذا الشكل بالضبط:\n\n```\nQuote for Reem\n4 bags of 250 g at 92 SAR a kilo\nBefore discount: 92.00 SAR\nDiscount 10%: 9.20 SAR\nVAT 15%: 12.42 SAR\nTo pay: 95.22 SAR\n```\n\n**القواعد:**\n\n- الضريبة 15% على ما بقي **بعد** الخصم.\n- السعر والغرامات والأكياس أكبر من صفر، والخصم من 0 إلى 100.\n- المدخل السيئ: رسالة بـ`console.error` فيها `For example` ومثال صحيح، ثم `process.exit(1)`، **ولا سطر من العرض**.\n- اكتب `bags` دائماً، حتى مع كيس واحد. ستصلحها في الأسبوع 3.\n\n**كيف تعرف أنك أصبت؟** انسخ `check.mjs` من الأسفل وضعه بجانب ملفك، ثم اكتب `node check.mjs`. يشغّل برنامجك عشر مرات: أربعة طلبات سليمة وستة سيئة، ويريك أول اختلاف حرفاً حرفاً. ابدأ والنتيجة `0 of 10 cases`، واجعلها تكبر.\n\n**الجزء الثاني: `quote.html` لسارة.** خمس خانات وزر وسطر للنتيجة. انقل أسطر الحساب **كما هي**. جرّبها بأرقام ريم، ثم بخانة فارغة.\n\nابدأ من قالب اليوم الخامس. لا تنظر إلى الحل قبل أن تصل إلى 7 من 10 على الأقل.',
        '**The quote.** Every day a customer asks: “how much are four bags with ten percent off?” Sara works it out on a calculator, and twice this month the VAT was worked out before the discount. Write the program for her.\n\n**Part one: `quote.mjs` in the terminal.** It takes five values: the name of the customer, the price of a kilo, the grams in a bag, the number of bags, and the discount in percent.\n\n`node quote.mjs "Reem" 92 250 4 10`\n\nIt prints six lines, in exactly this form:\n\n```\nQuote for Reem\n4 bags of 250 g at 92 SAR a kilo\nBefore discount: 92.00 SAR\nDiscount 10%: 9.20 SAR\nVAT 15%: 12.42 SAR\nTo pay: 95.22 SAR\n```\n\n**The rules:**\n\n- VAT is 15% of what is left **after** the discount.\n- The price, the grams and the bags are greater than zero, and the discount is from 0 to 100.\n- Bad input: a message with `console.error` that has `For example` and a right example in it, then `process.exit(1)`, and **not one line of the quote**.\n- Always write `bags`, even with one bag. You will repair this in week 3.\n\n**How do you know that it is right?** Copy `check.mjs` from below, put it next to your file, and type `node check.mjs`. It runs your program ten times, with four good orders and six bad ones, and shows you each difference. Begin at `0 of 10 cases`, and make it grow.\n\n**Part two: `quote.html` for Sara.** Five boxes, a button and a line for the result. Move the lines that calculate **as they are**. Try it with the numbers of Reem, and then with an empty box.\n\nBegin with the template of day 5. Do not look at the solution before you get to at least 7 of 10.'),
  data: `// ----- check.mjs -----
// check.mjs    runs your quote.mjs ten times and compares.   node check.mjs
import { spawnSync } from "node:child_process";
const good = [
  ["Reem", 92, 250, 4, 10, ["Quote for Reem", "4 bags of 250 g at 92 SAR a kilo", "Before discount: 92.00 SAR", "Discount 10%: 9.20 SAR", "VAT 15%: 12.42 SAR", "To pay: 95.22 SAR"]],
  ["Abu Ali", 110, 500, 2, 0, ["Quote for Abu Ali", "2 bags of 500 g at 110 SAR a kilo", "Before discount: 110.00 SAR", "Discount 0%: 0.00 SAR", "VAT 15%: 16.50 SAR", "To pay: 126.50 SAR"]],
  ["Maha", 84.5, 1000, 1, 4, ["Quote for Maha", "1 bags of 1000 g at 84.5 SAR a kilo", "Before discount: 84.50 SAR", "Discount 4%: 3.38 SAR", "VAT 15%: 12.17 SAR", "To pay: 93.29 SAR"]],
  ["Fahad", 120, 250, 3, 100, ["Quote for Fahad", "3 bags of 250 g at 120 SAR a kilo", "Before discount: 90.00 SAR", "Discount 100%: 90.00 SAR", "VAT 15%: 0.00 SAR", "To pay: 0.00 SAR"]],
];
const bad = [
  ["the price is a word", ["Reem", "cheap", 250, 4, 10]],
  ["no bags", ["Reem", 92, 250, 0, 10]],
  ["grams below zero", ["Reem", 92, -250, 4, 10]],
  ["a discount of 120", ["Reem", 92, 250, 4, 120]],
  ["the discount is missing", ["Reem", 92, 250, 4]],
  ["nothing at all", []],
];
const run = args => spawnSync(process.execPath, ["quote.mjs", ...args.map(String)], { encoding: "utf8" });
let right = 0;
for (const [...args] of good) {
  const want = args.pop().join("\\n"), got = run(args), out = got.stdout.replaceAll("\\r", "").trimEnd();
  if (out === want) { right++; continue; }
  console.log(\`\\nnode quote.mjs \${args.map(a => String(a).includes(" ") ? \`"\${a}"\` : a).join(" ")}\\n--- should print\\n\${want}\\n--- printed\\n\${out || got.stderr.trim().split("\\n").slice(0, 5).join("\\n")}\`);
}
for (const [name, args] of bad) {
  const got = run(args);
  if (got.status === 1 && got.stdout.trim() === "" && got.stderr.includes("For example")) { right++; continue; }
  console.log(\`\\nshould be refused: \${name}   (node quote.mjs \${args.join(" ")})\\n--- needs: console.error with "For example", process.exit(1), and nothing else printed\`);
}
console.log(\`\\n\${right} of \${good.length + bad.length} cases\`);`,
  doneIf: [
    B('‏`node check.mjs` يقول `10 of 10 cases`.', '`node check.mjs` says `10 of 10 cases`.'),
    B('الرقم 0.15 مكتوب مرة واحدة في الملف، وله اسم.', 'The number 0.15 is written once in the file, and has a name.'),
    B('‏`toFixed` في أسطر الطباعة فقط، ولا واحدة في أسطر الحساب.', '`toFixed` is only in the lines that print, and not once in the lines that calculate.'),
    B('الصفحة تعطي لأرقام ريم `95.22` أيضاً.', 'With the numbers of Reem the page also gives `95.22`.'),
    B('خانة فارغة في الصفحة تعطي جملة تقول ماذا تفعل، لا `0.00` ولا `NaN`.', 'An empty box in the page gives a sentence that says what to do, and not `0.00` or `NaN`.'),
    B('شخص غيرك استعمل الصفحة بلا شرح منك، ورأيت أين توقف.', 'Somebody else has used the page without an explanation from you, and you saw where they stopped.')
  ],
  solution: B('**ابدأ من المخرج.** ستة أسطر، وفيها تسعة أرقام. أربعة منها مدخلات، والباقي يُحسب. هكذا عرفنا ما نحتاج إليه قبل أول سطر كود.\n\n**الأسماء هي الحل.** `beforeDiscount` ثم `discount` ثم `afterDiscount` ثم `vatAmount` ثم `toPay`. كل سطر يستعمل ما قبله، فيصعب أن تُحسب الضريبة في المكان الخطأ. خطأ سارة كان سيظهر كجملة غريبة: `beforeDiscount * VAT`.\n\n**الرفض بسؤال واحد.** نسأل عمّا نريده ثم نعكسه بـ`!`. والخصم له حدّان: `>= 0` لأن صفراً مقبول، و`<= 100` لأن 120% يعني أننا ندفع للعميل. والخصم الناقص يصير `NaN`، فيُرفض بالسؤال نفسه.\n\n**لماذا `console.error` لا `console.log`؟** قد يحفظ أحد المخرج في ملف أو يرسله. رسالة الخطأ تخرج من باب آخر، فلا تدخل في عرض السعر. و`process.exit(1)` تقول لمن شغّل البرنامج إنه فشل.\n\n**التقريب في آخر لحظة.** في طلب مها الضريبة 12.168 والمجموع 93.288. لو قرّبنا في الوسط لتغيّرت هللة في طلبات أخرى.\n\n**الصفحة:** أسطر الحساب نفسها. و`return` تنهي العمل عند المدخل السيئ، كما أنهاه `process.exit` في الطرفية.\n\n**ما بقي ناقصاً عن قصد:** `1 bags`، والخصم الفارغ في الصفحة يُحسب صفراً، وهذا هنا مقبول: خانة الخصم الفارغة تعني «لا خصم». هل توافق سارة؟ هذا سؤال لها، لا لك.',
        '**Begin with the output.** Six lines, with nine numbers in them. Four of these are input, and the rest are worked out. This told us what we need before the first line of code.\n\n**The names are the solution.** `beforeDiscount`, then `discount`, `afterDiscount`, `vatAmount` and `toPay`. Each line uses the one before it, so it is hard to work out the VAT in the wrong place. Sara\'s mistake would show as a strange sentence: `beforeDiscount * VAT`.\n\n**Refusing with one question.** We ask for what we want, and turn it round with `!`. The discount has two limits: `>= 0`, as zero is fine, and `<= 100`, as 120% means that we pay the customer. A missing discount becomes `NaN`, and the same question refuses it.\n\n**Why `console.error` and not `console.log`?** Somebody may save the output to a file, or send it. An error message leaves by another door, and so it does not get into the quote. And `process.exit(1)` tells whoever ran the program that it failed.\n\n**Rounding at the last moment.** In the order of Maha the VAT is 12.168 and the total 93.288. Rounding in the middle would change a halala in other orders.\n\n**The page:** the same lines that calculate. And `return` ends the work at bad input, as `process.exit` did in the terminal.\n\n**What is left out on purpose:** `1 bags`, and an empty discount in the page counts as zero. Here that is acceptable: an empty box for the discount means “no discount”. Does Sara agree? That is a question for Sara, and not for you.'),
  solutionCode: `// ----- quote.mjs -----
// quote.mjs    run it with:  node quote.mjs "Abu Ali" 92 250 4 10
const VAT = 0.15;                       // Saudi Arabia, since July 2020

// input: what was typed after the name of the file
const customer = process.argv[2];
const pricePerKilo = Number(process.argv[3]);
const grams = Number(process.argv[4]);
const bags = Number(process.argv[5]);
const discountPercent = Number(process.argv[6]);

// Each question asks for what we want, so that NaN is refused, too.
if (!(pricePerKilo > 0 && grams > 0 && bags > 0 && discountPercent >= 0 && discountPercent <= 100)) {
  console.error("Give: the name, the price of a kilo, grams in a bag, bags, and the discount from 0 to 100.");
  console.error('For example:  node quote.mjs "Abu Ali" 92 250 4 10');
  process.exit(1);
}

// work: full numbers all the way, no rounding here
const beforeDiscount = pricePerKilo * grams / 1000 * bags;
const discount = beforeDiscount * discountPercent / 100;
const afterDiscount = beforeDiscount - discount;
const vatAmount = afterDiscount * VAT;
const toPay = afterDiscount + vatAmount;

// output: toFixed only here
console.log(\`Quote for \${customer}\`);
console.log(\`\${bags} bags of \${grams} g at \${pricePerKilo} SAR a kilo\`);
console.log(\`Before discount: \${beforeDiscount.toFixed(2)} SAR\`);
console.log(\`Discount \${discountPercent}%: \${discount.toFixed(2)} SAR\`);
console.log(\`VAT 15%: \${vatAmount.toFixed(2)} SAR\`);
console.log(\`To pay: \${toPay.toFixed(2)} SAR\`);

// ----- quote.html -----
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Quote</title>
<h1>Quote</h1>
<p><label>Customer <input id="customer"></label></p>
<p><label>Price of a kilo <input id="kilo"></label></p>
<p><label>Grams in a bag <input id="grams" value="250"></label></p>
<p><label>Bags <input id="bags"></label></p>
<p><label>Discount % <input id="discount" value="0"></label></p>
<button id="go">Calculate</button>
<p id="out"></p>
<script>
  const VAT = 0.15;
  document.querySelector("#go").addEventListener("click", () => {
    const customer = document.querySelector("#customer").value;
    const pricePerKilo = Number(document.querySelector("#kilo").value);
    const grams = Number(document.querySelector("#grams").value);
    const bags = Number(document.querySelector("#bags").value);
    const discountPercent = Number(document.querySelector("#discount").value);
    const out = document.querySelector("#out");

    if (!(pricePerKilo > 0 && grams > 0 && bags > 0 && discountPercent >= 0 && discountPercent <= 100)) {
      out.textContent = "Fill in the price, the grams and the bags with numbers greater than zero, and a discount from 0 to 100.";
      return;                           // stop here: nothing to calculate
    }

    const beforeDiscount = pricePerKilo * grams / 1000 * bags;
    const discount = beforeDiscount * discountPercent / 100;
    const toPay = (beforeDiscount - discount) * (1 + VAT);
    out.textContent = \`\${customer}: \${toPay.toFixed(2)} SAR, and the discount is \${discount.toFixed(2)} SAR\`;
  });
</script>`,
  pitfalls: [
    B('**الضريبة على السعر قبل الخصم.** لريم تصير 13.80 بدل 12.42. الفرق صغير، وفي مئة عرض في الشهر يصير شكوى.', '**VAT on the price before the discount.** For Reem it becomes 13.80 in place of 12.42. The difference is small, and with a hundred quotes a month it becomes a complaint.'),
    B('**مسافة أو نقطتان ناقصتان.** الفحص يقارن حرفاً حرفاً، كما يقارن برنامج آخر يقرأ ناتجك. انظر إلى `--- printed` تحت `--- should print`.', '**A missing space or colon.** The check compares letter by letter, just as another program would that reads your output. Look at `--- printed` below `--- should print`.'),
    B('**الرفض بعد الطباعة.** إذا ظهر `Quote for Reem` ثم جاء الخطأ، فنصف العرض وصل. الفحص كله قبل أول `console.log`.', '**Refusing after printing.** If `Quote for Reem` shows and then the error comes, half of the quote got out. All the checking is before the first `console.log`.'),
    B('**القيم من المكان الخطأ.** الاسم في `process.argv[2]`، والخصم في `[6]`. إذا ظهر مسار طويل مكان الاسم فقد بدأت من 1.', '**Values from the wrong place.** The name is in `process.argv[2]`, and the discount in `[6]`. When a long path shows in the place of the name, you began at 1.')
  ],
  test: [
    Q(B('أي مكان من هذه يفهم جافاسكريبت مباشرة، بلا تثبيت أي شيء؟', 'Which of these understands JavaScript directly, without installing anything?'), [
      B('المتصفح', 'the browser'),
      B('برنامج Excel', 'Excel'),
      B('محرر الصور', 'an image editor'),
      B('قارئ ملفات PDF', 'a PDF reader')
    ], B('كل متصفح فيه محرّك جافاسكريبت. خارج المتصفح تثبّت Node.js.', 'Each browser has an engine for JavaScript. Outside the browser you install Node.js.')),
    Q(B('تبحث عن مشكلة في كودك. ماذا تكتب في محرك البحث؟', 'You search for a problem in your code. What do you type into the search engine?'), [
      '`JavaScript NaN after Number`',
      '`Java NaN after Number`',
      '`Node NaN broken help`',
      '`my code shows NaN why`'
    ], B('‏Java لغة أخرى تماماً. واسم اللغة مع الكلمة الدقيقة يوصلانك إلى الجواب.', 'Java is a completely different language. The name of the language with the exact word gets you to the answer.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("Open", 8, "to", 11);\n```', 'What does this code print?\n\n```js\nconsole.log("Open", 8, "to", 11);\n```'), ['Open 8 to 11'], B('كل فاصلة تصير مسافة، والأرقام تُطبع بلا علامات.', 'Each comma becomes a space, and numbers are printed without quotes.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("A" + "B", "C");\n```', 'What does this code print?\n\n```js\nconsole.log("A" + "B", "C");\n```'), ['AB C'], B('‏`+` تلصق بلا مسافة، والفاصلة تضع مسافة.', '`+` joins without a space, and the comma puts a space in.'), {}),
    Q(B('السطر `// console.log(total);` في وسط الملف. ماذا يفعل؟', 'The line `// console.log(total);` is in the middle of the file. What does it do?'), [
      B('لا شيء، فهو تعليق', 'nothing, as it is a comment'),
      B('يطبع `total` مرتين', 'it prints `total` two times'),
      B('يطبع الكلمة `total`', 'it prints the word `total`'),
      B('يوقف البرنامج بخطأ', 'it stops with an error')
    ], B('ما بعد `//` للناس. احذف العلامة ليعود السطر إلى العمل.', 'What comes after `//` is for people. Take the sign away, and the line works again.')),
    Q(B('الرسالة `SyntaxError` والملف فيه مئة سطر. كم سطراً عمل؟', 'The message is a `SyntaxError`, and the file has a hundred lines. How many of them ran?'), [
      B('صفر', 'zero'),
      B('مئة إلا واحداً', 'a hundred less one'),
      B('كل ما قبل الخطأ', 'all those before it'),
      B('النصف تقريباً', 'about half of them')
    ], B('الملف يُقرأ كاملاً قبل أن يبدأ، والقراءة نفسها فشلت.', 'The whole file is read before it begins, and it was the reading that failed.')),
    Q(B('ما الفرق بين `Price` و`price`؟', 'What is the difference between `Price` and `price`?'), [
      B('اسمان مختلفان', 'they are two names'),
      B('الأول للثوابت فقط', 'the first is only for constants'),
      B('لا فرق بينهما هنا', 'there is no difference here'),
      B('الأول أسرع قليلاً', 'the first is a little faster')
    ], B('الحرف الكبير غير الصغير. لهذا يعطي `Console.log` خطأ.', 'A capital is not a small letter. That is why `Console.log` gives an error.')),
    Q(B('تعليق فوق السطر يقول 5% والكود فيه 0.15. ماذا تصدّق؟', 'A comment above the line says 5%, and the code has 0.15. Which do you believe?'), [
      B('الكود، وتصلح التعليق', 'the code, and you repair the comment'),
      B('التعليق، وتصلح الكود فوراً', 'the comment, and you repair the code'),
      B('الاثنين، فهما يعملان معاً', 'both of them, as they work together'),
      B('لا أحد، وتحذف السطرين', 'neither, and you delete both lines')
    ], B('الحاسوب ينفّذ الكود وحده. لكن تأكد من النسبة الصحيحة قبل أن تمضي.', 'The computer only runs the code. But check which rate is right before you go on.')),
    Q(B('أي سطر ينشئ متغيراً لن تتغير قيمته؟', 'Which line makes a variable that will keep its value?'), [
      '`const rate = 0.15;`',
      '`let rate = 0.15;`',
      '`var rate = 0.15;`',
      '`rate = 0.15;`'
    ], B('‏`const` وحدها تمنع التغيير. والأخير بلا كلمة مرفوض في الملفات الحديثة.', 'Only `const` prevents a change. And the last, with no word at all, is refused in modern files.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet x = 3;\nx += 4;\nx *= 2;\nconsole.log(x);\n```', 'What does this code print?\n\n```js\nlet x = 3;\nx += 4;\nx *= 2;\nconsole.log(x);\n```'), ['14'], B('‏3 ثم 7 ثم 14. ‏`x *= 2` تعني `x = x * 2`.', '3, then 7, and then 14. `x *= 2` means `x = x * 2`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst price = 10;\nlet total = price * 2;\nconst cups = 5;\nconsole.log(total);\n```', 'What does this code print?\n\n```js\nconst price = 10;\nlet total = price * 2;\nconst cups = 5;\nconsole.log(total);\n```'), ['20'], B('‏`total` حُسب في السطر الثاني، ولا علاقة له بـ`cups` بعده.', '`total` was worked out in the second line, and has nothing to do with `cups` after it.'), {}),
    T(B('ما اسم الخطأ الذي يوقف هذا الكود؟ اكتب الكلمة التي تسبق النقطتين.\n\n```js\nconst open = 8;\nopen = 9;\n```', 'What is the name of the error that stops this code? Write the word before the colon.\n\n```js\nconst open = 8;\nopen = 9;\n```'), ['TypeError'], B('‏`TypeError: Assignment to constant variable.` القيمة في `const` لا تُبدَّل.', '`TypeError: Assignment to constant variable.` The value of a `const` is not replaced.'), {}),
    T(B('ما اسم الخطأ الذي يوقف هذا الكود؟\n\n```js\nconst total = 20;\nconsole.log(totel);\n```', 'What is the name of the error that stops this code?\n\n```js\nconst total = 20;\nconsole.log(totel);\n```'), ['ReferenceError'], B('الاسم `totel` لا وجود له. خطأ كتابة في حرف واحد.', 'The name `totel` does not exist. It is a typing mistake of one letter.'), {}),
    Q(B('أي اسم يقول ما في داخله؟', 'Which name says what is inside?'), [
      '`deliveryDays`',
      '`data2`',
      '`myValue`',
      '`theNumber`'
    ], B('تعرف منه ما الشيء وما وحدته. والباقي يحتاج إلى بحث في الملف.', 'It tells you what it is, and in which unit. The others need a search through the file.')),
    Q(B('أي اسم ترفضه اللغة؟', 'Which name does the language refuse?'), [
      '`3rdCup`',
      '`cup3`',
      '`thirdCup`',
      '`_cup`'
    ], B('الاسم لا يبدأ برقم. ويمكن أن يكون الرقم في الوسط أو في الآخر.', 'A name does not begin with a digit. A digit can be in the middle or at the end.')),
    Q(B('وجدت `var total` في كود من الإنترنت. ماذا تفعل؟', 'You find `var total` in code from the internet. What do you do?'), [
      B('تبدّلها بـ`const`، أو `let` إن تغيّرت', 'turn it into `const`, or `let` if it changes'),
      B('تتركها، فهي أسرع من `let` في كل متصفح', 'leave it, as it is faster than `let` everywhere'),
      B('تحذف السطر كله، فهو لم يعد يعمل', 'delete the whole line, as it no longer works'),
      B('تكتب `var` في كل ملفاتك ليتطابق الأسلوب', 'write `var` in all your files, to match the style')
    ], B('‏`var` ما زالت تعمل، لكنها تخرج من القوسين وتقبل الاسم مرتين بصمت.', '`var` still works, but it gets out of the braces, and accepts the same name twice in silence.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(typeof "15");\n```', 'What does this code print?\n\n```js\nconsole.log(typeof "15");\n```'), ['string'], B('العلامتان تجعلانه نصاً، مهما كان في داخله.', 'The quotes make it text, whatever is inside.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("2" + 2 * 3);\n```', 'What does this code print?\n\n```js\nconsole.log("2" + 2 * 3);\n```'), ['26'], B('الضرب أولاً فيعطي 6، ثم يُلصق بالنص `2`.', 'Multiplying comes first and gives 6, and then it is joined to the text `2`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(Number("12 kg"));\n```', 'What does this code print?\n\n```js\nconsole.log(Number("12 kg"));\n```'), ['NaN'], B('في النص حروف، فليس رقماً. و`parseFloat` كانت ستعطي 12.', 'There are letters in the text, so it is not a number. `parseFloat` would have given 12.'), {}),
    Q(B('‏`parseFloat("1,500")` تعطي `1`. لماذا؟', '`parseFloat("1,500")` gives `1`. Why?'), [
      B('تتوقف عند أول حرف غير رقمي', 'it stops at the first sign that is no digit'),
      B('تقرّب الرقم إلى أقرب ألف كامل', 'it rounds the number to a full thousand'),
      B('تقبل الأرقام الأصغر من مئة فقط', 'it only takes numbers below a hundred'),
      B('الفاصلة تعني القسمة في جافاسكريبت', 'the comma means division in JavaScript')
    ], B('لا تعرف فاصلة الآلاف. احذف الفواصل أولاً، وهذا في الأسبوع 2.', 'It does not know the comma of thousands. Take the commas out first, and that is in week 2.')),
    Q(B('العميل قال: ليس عندي بريد. ماذا تضع في `email`؟', 'The customer says: I have no email. What do you put into `email`?'), [
      '`null`',
      '`undefined`',
      '`"none"`',
      '`0`'
    ], B('‏`null` تعني: سألنا، وهو فارغ. والنص `none` سيُرسل إليه بريد يوماً ما!', '`null` means: we asked, and it is empty. And to the text `none` somebody will send an email one day!')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet city;\nconsole.log(city);\n```', 'What does this code print?\n\n```js\nlet city;\nconsole.log(city);\n```'), ['undefined'], B('لم توضع قيمة بعد، فاللغة تضع `undefined`.', 'No value was put in yet, so the language puts `undefined` there.'), {}),
    Q(B('المخزون صفر، والكود يسأل `if (stock)`. ماذا يحدث؟', 'The stock is zero, and the code asks `if (stock)`. What happens?'), [
      B('يُحسب «لا»، كأنه غير معروف', 'it counts as “no”, as if it were not known'),
      B('يُحسب «نعم»، لأن الرقم موجود', 'it counts as “yes”, as there is a number'),
      B('يتوقف البرنامج بخطأ في النوع', 'the program stops with an error'),
      B('يُسأل المستخدم عن المخزون', 'the user is asked about the stock')
    ], B('الصفر من القيم الست التي تُحسب «لا». اسأل: `stock !== undefined`.', 'Zero is one of the six values that count as “no”. Ask: `stock !== undefined`.')),
    Q(B('أي قيمة تُحسب «نعم» وهي تبدو «لا»؟', 'Which value counts as “yes”, although it looks like “no”?'), [
      '`"false"`',
      '`false`',
      '`0`',
      '`""`'
    ], B('نص من خمسة حروف. قارن: `answer === "true"`.', 'It is a text of five letters. Compare instead: `answer === "true"`.')),
    Q(B('‏`total === NaN` تعطي `false` دائماً. ما البديل؟', '`total === NaN` is always `false`. What do you write in its place?'), [
      '`Number.isNaN(total)`',
      '`total.equals(NaN)`',
      '`total === undefined`',
      '`Number(total) == NaN`'
    ], B('‏`NaN` لا تساوي شيئاً، ولا نفسها، فلها سؤال خاص بها.', '`NaN` equals nothing, and not even itself, so it has a question of its own.')),
    T(B('ما الأمر الذي يعرض نسخة Node المثبّتة؟', 'Which command shows the version of Node that is installed?'), ['node --version', 'node -v'], B('أول ما تكتبه على جهاز جديد. إذا ظهر رقم فكل شيء جاهز.', 'The first thing that you type on a new computer. When a number shows, all is ready.'), {}),
    Q(B('في صفحة `nodejs.org` زرّان: `LTS` و`Current`. أيهما للعمل؟', 'On `nodejs.org` there are two: `LTS` and `Current`. Which is for work?'), [
      B('‏`LTS`، فهي تُصلح سنوات', '`LTS`, as it is repaired for years'),
      B('‏`Current`، لأنها الأحدث دائماً', '`Current`, as it is always the newest'),
      B('الاثنتان معاً على الجهاز نفسه', 'both of them, on the same computer'),
      B('الأصغر حجماً عند التنزيل', 'whichever is smaller to download')
    ], B('الأحدث للتجربة. والعمل يحتاج إلى نسخة تصلها إصلاحات الأمان مدة طويلة.', 'The newest is for trying things out. Work needs a version that gets security repairs for a long time.')),
    Q(B('غيّرت الكود وشغّلت، والنتيجة قديمة. ما أول شيء تنظر إليه؟', 'You changed the code and ran it, and the result is the old one. What do you look at first?'), [
      B('هل حُفظ الملف؟', 'was the file saved?'),
      B('هل Node قديم؟', 'is Node too old?'),
      B('هل الكود طويل؟', 'is the code too long?'),
      B('هل الشاشة معطلة؟', 'is the screen broken?')
    ], B('النقطة بجانب اسم الملف في VS Code تعني أنه لم يُحفظ.', 'The dot next to the name of the file in VS Code means that it was not saved.')),
    Q(B('السطر `order.mjs:12` في رسالة الخطأ. ما معناه؟', 'An error message has `order.mjs:12` in it. What does it mean?'), [
      B('السطر 12 في ذلك الملف', 'line 12 in that file'),
      B('اثنا عشر خطأ في الملف', 'twelve errors in that file'),
      B('النسخة 12 من الملف', 'version 12 of that file'),
      B('الثانية 12 من التشغيل', 'second 12 of the run')
    ], B('اضغط `Ctrl` وانقر عليه في طرفية VS Code، فيفتح عند السطر.', 'Hold `Ctrl` and click on it in the terminal of VS Code, and it opens at the line.')),
    Q(B('أي كود من هذه يعمل في المتصفح وفي Node معاً؟', 'Which of these works in the browser and in Node, too?'), [
      '`console.log(7 * 6)`',
      '`document.title`',
      '`process.argv[2]`',
      '`document.body`'
    ], B('الحساب والطباعة في كل مكان. ‏`document` للصفحة، و`process` لـNode.', 'Calculating and printing work everywhere. `document` is for a page, and `process` for Node.')),
    Q(B('لماذا لا تضع مفتاح خدمة مدفوعة داخل `<script>`؟', 'Why do you not put the key of a paid service into a `<script>`?'), [
      B('كل زائر يستطيع أن يقرأه', 'each visitor can read it'),
      B('المفاتيح تبطئ تحميل الصفحة', 'keys make the page load slowly'),
      B('النص الطويل غير مسموح هناك', 'long text is not allowed there'),
      B('المفتاح يعمل مرة واحدة فقط', 'a key only works one single time')
    ], B('كود الصفحة يصل إلى جهاز الزائر كاملاً. المفاتيح تبقى على الخادم.', 'The code of a page goes to the visitor\'s computer in full. Keys stay on the server.')),
    Q(B('‏`<script src="app.js" defer>` في أعلى الصفحة. ماذا تفعل `defer`؟', '`<script src="app.js" defer>` is at the top of the page. What does `defer` do?'), [
      B('تنتظر حتى تُقرأ الصفحة كلها', 'it waits until the whole page is read'),
      B('تشغّل الكود مرتين للتأكد منه', 'it runs the code twice to be sure'),
      B('تخفي الكود عن زوار الصفحة', 'it hides the code from visitors'),
      B('تحمّل الملف عند أول ضغطة', 'it loads the file at the first click')
    ], B('فيجد الكود عناصر الصفحة حين يبدأ. وبلا `defer` ضع الوسم في آخر الصفحة.', 'So the code finds the elements when it begins. Without `defer`, put the tag at the end of the page.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst who = "Noor";\nconsole.log(`Hi ${who}!`);\n```', 'What does this code print?\n\n```js\nconst who = "Noor";\nconsole.log(`Hi ${who}!`);\n```'), ['Hi Noor!'], B('العلامة المائلة تسمح بدخول القيمة في مكانها.', 'The backtick lets the value go in at its place.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log((4).toFixed(2) + (1).toFixed(2));\n```', 'What does this code print?\n\n```js\nconsole.log((4).toFixed(2) + (1).toFixed(2));\n```'), ['4.001.00'], B('‏`toFixed` تعطي نصاً، فتلصق `+` النصين. اجمع أولاً ثم قرّب.', '`toFixed` gives text, so `+` joins the two. Add first, and then round.'), { sp: 0 }),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst argv = ["node", "a.mjs", "5", "8"];\nconsole.log(Number(argv[2]) + Number(argv[3]));\n```', 'What does this code print?\n\n```js\nconst argv = ["node", "a.mjs", "5", "8"];\nconsole.log(Number(argv[2]) + Number(argv[3]));\n```'), ['13'], B('القيم تبدأ من المكان 2، وهي نصوص حتى تحوّلها.', 'The values begin at place 2, and they are text until you convert them.'), {}),
    Q(B('شغّلت `node bag.mjs` بلا أرقام، وظهر `NaN SAR`. من أين جاءت `NaN`؟', 'You ran `node bag.mjs` without numbers and got `NaN SAR`. Where did the `NaN` come from?'), [
      '`Number(undefined)`',
      '`Number("0.00")`',
      '`Number(null)`',
      '`Number(false)`'
    ], B('المكان 2 في القائمة فارغ، فقيمته `undefined`. والثلاثة الأخرى تعطي صفراً.', 'Place 2 of the list is empty, so its value is `undefined`. The other three give zero.')),
    Q(B('رسالة للمستخدم عند مدخل سيئ. أيها أفضل؟', 'A message to the user at bad input. Which is best?'), [
      B('اكتب الغرامات رقماً، مثل 250', 'Type the grams as a number, such as 250'),
      B('حدث خطأ غير متوقع في البرنامج', 'An unexpected error happened in the program'),
      B('القيمة NaN غير مقبولة في الحقل 3', 'The value NaN is not accepted in field 3'),
      B('مدخل غير صحيح، حاول مرة أخرى', 'The input is not valid, please try again')
    ], B('تقول ماذا يفعل، وتعطي مثالاً ينسخه. والباقي يقول إن شيئاً خطأ فقط.', 'It says what to do, and gives an example to copy. The others only say that something is wrong.')),
    Q(B('خصم 10% وضريبة 15% على مبلغ 200. كم يدفع العميل؟', 'A discount of 10% and VAT of 15% on an amount of 200. What does the customer pay?'), [
      '`207.00`',
      '`210.00`',
      '`205.00`',
      '`230.00`'
    ], B('‏200 ناقص 20 هو 180، و15% منها 27. الضريبة على ما بقي بعد الخصم.', '200 less 20 is 180, and 15% of that is 27. VAT is on what is left after the discount.'), `console.log(((200 - 20) * 1.15).toFixed(2));`),
    Q(B('أين تكتب `toFixed(2)` في البرنامج؟', 'Where in the program do you write `toFixed(2)`?'), [
      B('في سطر العرض، آخر شيء', 'in the line that shows it, last of all'),
      B('في أول سطر، عند قراءة السعر', 'in the first line, as you read the price'),
      B('بعد كل عملية ضرب أو جمع', 'after each time you multiply or add'),
      B('في تعليق في أعلى الملف', 'in a comment at the top of the file')
    ], B('الحساب بالأرقام كاملة. التقريب في الوسط يجمع هللات خاطئة، ويحوّلها نصاً.', 'Calculate with the full numbers. Rounding in the middle adds up wrong halalas, and turns them into text.')),
    Q(B('لماذا تخرج رسالة الخطأ بـ`console.error` لا `console.log`؟', 'Why does an error message leave by `console.error`, and not by `console.log`?'), [
      B('كي لا تختلط بالناتج الحقيقي', 'so that it does not mix with the real output'),
      B('كي يُصلح الخطأ وحده في المرة القادمة', 'so that the error repairs itself the next time'),
      B('لأن `console.log` لا تطبع نصاً طويلاً', 'because `console.log` can not print long text'),
      B('كي تظهر الرسالة بالعربية دائماً', 'so that the message is always in your language')
    ], B('لهما بابان. من يحفظ الناتج في ملف لا يجد رسالة الخطأ في داخله.', 'They have two doors. Whoever saves the output to a file does not find the error message in it.')),
    O(B('برنامج حاسبة من خمس خطوات. رتّبها:', 'A calculator in five steps. Put them in order.'), [
      B('اقرأ القيم', 'read the values'),
      B('حوّلها إلى أرقام', 'turn them into numbers'),
      B('ارفض ما لا يصلح', 'refuse what is not usable'),
      B('احسب', 'calculate'),
      B('قرّب واعرض', 'round and show')
    ], B('الترتيب نفسه في الطرفية وفي الصفحة، وفي كل برنامج بعدهما.', 'The order is the same in the terminal and in a page, and in each program after them.')),
    O(B('النتيجة غريبة ولا توجد رسالة خطأ. رتّب ما تفعله:', 'The result is strange, and there is no error message. Put what you do in order.'), [
      B('اكتب على ورقة ما تتوقعه', 'write on paper what you expect'),
      B('اطبع القيم الوسيطة و`typeof`', 'print the values on the way, with `typeof`'),
      B('جد أول سطر يختلف عن ورقتك', 'find the first line that differs from your paper'),
      B('أصلحه وحده وشغّل', 'repair only that one, and run it')
    ], B('أول سطر يختلف هو مكان الخطأ. ما بعده نتيجة له.', 'The first line that differs is where the mistake is. What comes after is only its result.'))
  ]
};
