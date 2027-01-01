// JavaScript week 3, day 1 — the program decides: if, else if and else, the order of the questions, refusing first, names that live only inside the braces, and a table of cases before the code.
// Checked 2027-01-01 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('البرنامج يقرر', 'The program decides'),
  goal: B('تكتب قاعدة عمل فيها عدة حالات، وترتب أسئلتها فلا يأخذ عميل كبير خصماً صغيراً، وترفض الناقص برسالة واضحة قبل أن تبدأ العمل.',
        'Write a rule with several cases, put its questions in an order that does not give a large customer a small discount, and refuse what is incomplete with a clear message before the work begins.'),
  learn: [
    L(B('افعل هذا فقط إذا…: `if`', 'Do this only if …: `if`'),
      B('حتى الآن كل سطر كتبته نُفّذ. والآن سطر يُنفَّذ **أحياناً**: «إذا بقي أقل من 5 أكياس فنبّه هدى».\n\nالشكل:\n\n1. الكلمة `if`.\n2. **السؤال** بين قوسين `( )`. هو من أسئلة الأسبوع 2، وجوابه `true` أو `false`.\n3. ما تفعله إذا كان الجواب نعم، بين `{` و`}`. هذا اسمه **كتلة**.\n\nإذا كان الجواب لا فالحاسوب يقفز فوق الكتلة كلها، ويكمل بعد `}`.\n\nالمسافتان في أول كل سطر داخل الكتلة ليستا للحاسوب. هما لعينك: ترى ما يتبع الشرط وما لا يتبعه. ومحرر VS Code يضعهما إذا ضغطت `Shift+Alt+F`.\n\nويمكن أن يكون السؤال اسماً: `if (isLow)`. تُقرأ كجملة، وهذا ما تكسبه من تسمية الأسئلة.',
        'Until now each line that you wrote was run. Now there is a line that is run **sometimes**: “if fewer than 5 bags are left, warn Huda”.\n\nThe form:\n\n1. The word `if`.\n2. **The question**, in brackets `( )`. It is one of the questions of week 2, and its answer is `true` or `false`.\n3. What to do when the answer is yes, between `{` and `}`. This is called **a block**.\n\nWhen the answer is no, the computer jumps over the whole block, and goes on after the `}`.\n\nThe two spaces at the front of each line in the block are not for the computer. They are for your eye: you see what belongs to the condition and what does not. The editor VS Code puts them in when you press `Shift+Alt+F`.\n\nThe question can also be a name: `if (isLow)`. It reads like a sentence, and this is what you gain from giving names to questions.'),
      `const bags = 3;
const isLow = bags < 5;
if (isLow) {
  console.log("Warning: only", bags, "bags left.");
  console.log("Order more today.");
}
console.log("The shop is open.");
if (bags === 0) {
  console.log("This line does not run.");
}`,
      B('‏`if (bags = 0)` بعلامة واحدة **تضع** صفراً في `bags` بدل أن تسأل! ومع `const` تنجو، لأنها توقف البرنامج بخطأ. سبب آخر لتكتب `const` دائماً.', '`if (bags = 0)`, with one sign, **puts** a zero into `bags` and does not ask! With `const` you are saved, as it stops the program with an error. That is one more reason to write `const`.'), { run: 'js' }),
    L(B('وإلا: `else` و`else if`', 'Otherwise: `else` and `else if`'),
      B('طريقان، وواحد منهما يُنفَّذ **دائماً**: `if (...) { ... } else { ... }`.\n\nوأكثر من طريقين: تضع بينهما `else if` كما تشاء. الحاسوب ينزل من الأعلى، ويسأل سؤالاً بعد سؤال، وعند **أول** نعم ينفّذ كتلتها ويترك الباقي كله.\n\nفالترتيب جزء من الكود. خصم هدى:\n\n- 500 فأكثر: 15%\n- 200 فأكثر: 10%\n- غير ذلك: لا خصم\n\nلو سألت عن 200 أولاً، فطلب بـ600 جوابه نعم هناك، ويأخذ 10%، ولا أحد يصل إلى سؤال الـ500. لا خطأ يظهر. العميل الكبير وحده يلاحظ.\n\nقاعدة: ابدأ **بالأضيق**. وعند الأرقام: من الأكبر إلى الأصغر مع `>=`.\n\nوانظر إلى السؤال الثاني في المثال: لا نكتب `total >= 200 && total < 500`. من وصل إلى هنا فقد قال «لا» للـ500.',
        'Two ways, and one of them is **always** run: `if (...) { ... } else { ... }`.\n\nFor more than two ways you put as many `else if` in between as you like. The computer goes down from the top, asks one question after another, and at the **first** yes it runs that block and leaves all the rest.\n\nSo the order is a part of the code. The discount of Huda:\n\n- 500 or more: 15%\n- 200 or more: 10%\n- otherwise: no discount\n\nIf you ask about 200 first, an order of 600 gets a yes there and takes 10%, and nobody reaches the question about 500. No error shows. Only the large customer notices.\n\nA rule: begin with **the narrowest**. With numbers: from the largest to the smallest, with `>=`.\n\nAnd look at the second question in the example: we do not write `total >= 200 && total < 500`. Whoever gets there has already said no to 500.'),
      `const total = 600;
let percent;
if (total >= 500) {
  percent = 15;
} else if (total >= 200) {
  percent = 10;
} else {
  percent = 0;
}
console.log(\`Discount: \${percent}%\`);

// the same questions in the wrong order
if (total >= 200) {
  console.log("Wrong: 10%");
} else if (total >= 500) {
  console.log("Wrong: nobody gets here");
}`,
      B('ثلاث `if` منفصلة ليست `else if`. كل واحدة تُسأل وحدها، فطلب بـ600 يأخذ 15% ثم تكتب فوقها الثانية 10%. استعمل `else` حين يُسمح بجواب واحد فقط.', 'Three separate `if` are not the same as `else if`. Each is asked by itself, so an order of 600 gets 15%, and then the second writes 10% over it. Use `else` when only one answer is allowed.'), { run: 'js' }),
    L(B('ارفض أولاً', 'Refuse first'),
      B('كود كتبه مبتدئ لطلب توصيل: إذا كان مدفوعاً، وفي داخلها إذا كان العنوان موجوداً، وفي داخلها إذا كان المنتج متوفراً… أربع كتل بعضها داخل بعض. والعمل الحقيقي في العمق، وكل `else` بعيدة عن سؤالها.\n\nاقلبها: **اسأل عمّا يمنع، واخرج.** بعد كل رفض تعرف أن تلك المشكلة انتهت، فلا تفكر فيها مرة أخرى. والعمل الحقيقي في آخر الملف، بلا كتل حوله.\n\nفي الطرفية تخرج بـ`process.exit(1)`، وفي الصفحة بـ`return`، كما فعلت في الأسبوعين الماضيين. وهنا نستعمل `else if` لأن المثال بلا خروج: كل مانع في سطر، والعمل في `else` الأخيرة.\n\nوفائدة ثانية: رسالة لكل مانع. «الطلب مرفوض» لا تساعد أحداً. «العنوان ناقص» يحلّها عمر في دقيقة.\n\nبأي ترتيب؟ الأرخص أولاً، وما تحتاج إليه الأسئلة بعده. لا تسأل عن طول العنوان قبل أن تعرف أنه موجود.',
        'A beginner wrote code for a delivery: if it is paid, and inside that if there is an address, and inside that if the product is in stock … four blocks, one inside another. The real work is deep down, and each `else` is far from its question.\n\nTurn it round: **ask for what stands in the way, and leave.** After each refusal you know that this trouble is over, and do not think about it again. And the real work is at the end of the file, with no blocks around it.\n\nIn the terminal you leave with `process.exit(1)`, and in a page with `return`, as you did in the last two weeks. Here we use `else if`, as the example does not leave: each obstacle has one line, and the work is in the last `else`.\n\nThere is a second use: a message for each obstacle. “The order is refused” helps nobody. “The address is missing” is something that Omar settles in a minute.\n\nIn which order? The cheapest first, and what the later questions need. Do not ask for the length of an address before you know that there is one.'),
      `const order = { paid: true, address: "", bags: 3 };
const stock = 10;
if (!order.paid) {
  console.log("Stop: not paid yet.");
} else if (!order.address) {
  console.log("Stop: the address is missing.");
} else if (order.bags > stock) {
  console.log(\`Stop: only \${stock} bags in stock.\`);
} else {
  console.log("Send it with the driver.");
}`,
      B('الرفض بصمت أسوأ من الخطأ. `if (!order.address) return;` بلا رسالة تعني طلباً لا يصل ولا يعرف أحد لماذا. كل خروج يقول شيئاً.', 'Refusing in silence is worse than an error. `if (!order.address) return;` with no message means an order that never arrives, and nobody knows why. Each way out says something.'), { run: 'js' }),
    L(B('اسم يعيش داخل القوسين فقط', 'A name that only lives inside the braces'),
      B('ما تنشئه بـ`const` أو `let` داخل `{ }` لا وجود له خارجها. عند `}` يُمسح. جرّب: أنشئ `message` داخل `if` ثم اطبعه بعدها: `ReferenceError`.\n\nاسم هذا **النطاق**: المكان الذي يُعرف فيه الاسم. والداخل يرى الخارج، والخارج لا يرى الداخل.\n\nلماذا هذا جيد؟ في ملف من مئة سطر تستعمل `sum` في ثلاث كتل، ولا تفسد واحدة الأخرى.\n\nوماذا تفعل حين تحتاج إلى القيمة بعد الكتلة؟ أنشئ الاسم **قبلها** بـ`let` بلا قيمة، وضع القيمة في داخلها. كما فعلنا بـ`percent` في الدرس الثاني.\n\nوإذا كان الاختيار بين قيمتين فقط فعندك `? :`، ومعها يبقى `const`: `const fee = total >= 200 ? 0 : 25;`.\n\n**والفخ:** كتبت `let percent = 10;` داخل الكتلة، بكلمة `let`. صنعت **اسماً ثانياً** يعيش في الداخل ويموت هناك. والذي في الخارج لم يتغير، ولا رسالة.',
        'What you make with `const` or `let` inside `{ }` does not exist outside. At the `}` it is wiped. Try it: make `message` inside an `if`, and print it afterwards: `ReferenceError`.\n\nThis is called **the scope**: the place where a name is known. The inside sees the outside, and the outside does not see the inside.\n\nWhy is this good? In a file of a hundred lines you use `sum` in three blocks, and none of them spoils another.\n\nAnd what do you do when you need the value after the block? Make the name **before** it, with `let` and no value, and put the value in while you are inside. This is what we did with `percent` in the second lesson.\n\nWhen you only choose between two values there is `? :`, and with it you keep `const`: `const fee = total >= 200 ? 0 : 25;`.\n\n**And the trap:** you wrote `let percent = 10;` inside the block, with the word `let`. You made **a second name** that lives inside and dies there. The one outside did not change, and there is no message.'),
      `let percent = 0;
const total = 300;
if (total >= 200) {
  let percent = 10;            // a second name: the word let is the mistake
  console.log("inside:", percent);
}
console.log("outside:", percent);

if (total >= 200) {
  percent = 10;                // the same name as outside
}
console.log("after the repair:", percent);`,
      B('القيمة لا تتغير بعد `if` مع أنك متأكد أن الكتلة نُفّذت؟ ابحث عن `let` أو `const` في داخلها. هذا أول ما تنظر إليه.', 'The value has not changed after an `if`, although you are sure that the block ran? Look for a `let` or a `const` inside it. That is the first thing to look at.'), { run: 'js' }),
    L(B('الجدول قبل الكود', 'The table before the code'),
      B('قالت هدى: «التوصيل مجاني من 200، والمدن البعيدة بـ40، والقريبة بـ25، والمميزون مجاناً». أربع جمل، وكل واحد يفهمها بشكل. المميز في مدينة بعيدة؟ والطلب بـ200 في مدينة بعيدة؟\n\nقبل أول سطر ارسم جدولاً، واسأل هدى عن كل صف:\n\n| المجموع | بعيدة؟ | مميز؟ | الرسوم |\n|---|---|---|---|\n| 199 | لا | لا | 25 |\n| 200 | لا | لا | 0 |\n| 199 | نعم | لا | 40 |\n| 200 | نعم | لا | **40** |\n| 50 | نعم | نعم | 0 |\n\nالصف الرابع هو الذي لم تقله. قالت الآن: البعيدة بـ40 دائماً، إلا للمميزين.\n\nمن الجدول يخرج الترتيب: المميز أولاً، ثم البعيدة، ثم الـ200، ثم الباقي.\n\nوالجدول يبقى بعد الكود: هو **اختبارك**. في اليوم الخامس تجعل الحاسوب يمرّ على صفوفه وحده.',
        'Huda said: “delivery is free from 200, far cities are 40, near ones 25, and VIPs are free”. Four sentences, and each person understands them in another way. A VIP in a far city? And an order of 200 in a far city?\n\nBefore the first line draw a table, and ask Huda about each row:\n\n| The total | Far? | VIP? | The fee |\n|---|---|---|---|\n| 199 | no | no | 25 |\n| 200 | no | no | 0 |\n| 199 | yes | no | 40 |\n| 200 | yes | no | **40** |\n| 50 | yes | yes | 0 |\n\nThe fourth row is the one that nobody had said. Now Huda did: far cities are always 40, except for VIPs.\n\nThe order comes out of the table: VIP first, then far, then the 200, and then the rest.\n\nAnd the table stays after the code: it is **your test**. On day 5 you let the computer go through its rows by itself.'),
      `const total = 200;
const isFar = true;
const isVip = false;
let fee;
if (isVip) {
  fee = 0;
} else if (isFar) {
  fee = 40;
} else if (total >= 200) {
  fee = 0;
} else {
  fee = 25;
}
console.log({ total, isFar, isVip, fee });`,
      B('ثلاثة أسئلة بنعم أو لا تعني ثماني حالات، لا أربعاً. لا تحتاج إلى كل الصفوف، لكن تحتاج إلى أن تعرف أيها تركت ولماذا.', 'Three questions with a yes or a no mean eight cases, and not four. You do not need all the rows, but you need to know which ones you left out, and why.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول جرّب `bags` بـ5 ثم 4 ثم 0.', 'In the first example try `bags` with 5, then 4, and then 0.', 'مع 5: سطر واحد. مع 4: ثلاثة. مع 0: أربعة، ومنها `This line does not run.`', 'With 5: one line. With 4: three. With 0: four, and `This line does not run.` is one of them.'),
    P('في مثال الخصم جرّب 499 و500 و199 و200.', 'In the example on discounts try 499, 500, 199 and 200.', '‏10% ثم 15% ثم 0% ثم 10%. الحدود هي ما تختبره.', '10%, 15%, 0% and 10%. The limits are what you test.'),
    P('في مثال التوصيل اكتب عنواناً، ثم اجعل الأكياس 20، ثم `paid: false`.', 'In the example on the delivery write an address, then make the bags 20, and then `paid: false`.', '`Send it` ثم `only 10 bags` ثم `not paid yet`. رسالة واحدة كل مرة، لأول مانع.', '`Send it`, then `only 10 bags`, and then `not paid yet`. One message each time, for the first obstacle.'),
    P('اطبع بعد `if` اسماً أنشأته داخلها، واقرأ الرسالة.', 'After an `if` print a name that you made inside it, and read the message.', '`ReferenceError: ... is not defined`، مع أن الكتلة نُفّذت.', '`ReferenceError: ... is not defined`, although the block was run.'),
    P('مرّر صفوف الجدول الخمسة على مثال الرسوم واحداً واحداً.', 'Put the five rows of the table through the example on fees, one by one.', '‏25 ثم 0 ثم 40 ثم 40 ثم 0، كما في الجدول.', '25, 0, 40, 40 and 0, as in the table.'),
    P('في المثال نفسه ضع سؤال الـ200 قبل سؤال البعيدة، وأعد الصفوف.', 'In the same example put the question about 200 before the one about far cities, and try the rows again.', 'صف واحد يتغير: الرابع يصير 0. جدول بلا هذا الصف كان سيقول إن كل شيء صحيح.', 'One row changes: the fourth becomes 0. A table without this row would say that all is right.')
  ],
  drills: [
    D(B('ضع في `size` كلمة `small` إذا كان `grams` أقل من 250، و`medium` إذا كان أقل من 1000، و`large` لغير ذلك.', 'Put into `size` the word `small` when `grams` is below 250, `medium` when it is below 1000, and `large` otherwise.'),
      `const grams = 250;
let size;
if (grams < 1000) {
  size = 'small';
}`,
      { test: `expect(size, 'medium', 'size for 250')` },
      [B('من الأصغر إلى الأكبر مع `<`: اسأل عن 250 أولاً.', 'With `<` go from the smallest up: ask about 250 first.'), B('‏`if (grams < 250) … else if (grams < 1000) … else …`', '`if (grams < 250) … else if (grams < 1000) … else …`')],
      `const grams = 250;
let size;
if (grams < 250) {
  size = 'small';
} else if (grams < 1000) {
  size = 'medium';
} else {
  size = 'large';
}`),
    D(B('طلب بـ600 يجب أن يأخذ 15، لكنه يأخذ 10. أصلح الترتيب.', 'An order of 600 should get 15, and it gets 10. Repair the order of the questions.'),
      `const total = 600;
let percent = 0;
if (total >= 200) {
  percent = 10;
} else if (total >= 500) {
  percent = 15;
}`,
      { test: `expect(percent, 15, 'percent for 600')` },
      [B('أول «نعم» يربح، والباقي لا يُسأل.', 'The first yes wins, and the rest is not asked.'), B('ضع سؤال 500 في الأعلى.', 'Put the question about 500 at the top.')],
      `const total = 600;
let percent = 0;
if (total >= 500) {
  percent = 15;
} else if (total >= 200) {
  percent = 10;
}`),
    D(B('بعد الكتلة يجب أن تكون `fee` صفراً، لكنها تبقى 25. احذف كلمة واحدة.', 'After the block `fee` should be zero, but it stays 25. Remove one word.'),
      `let fee = 25;
const isVip = true;
if (isVip) {
  let fee = 0;
}`,
      { test: `expect(fee, 0, 'fee')` },
      [B('كم اسماً هنا؟ اثنان متشابهان.', 'How many names are here? Two that look the same.'), B('بلا `let` في الداخل يتغير الاسم الذي في الخارج.', 'Without `let` on the inside, the name outside changes.')],
      `let fee = 25;
const isVip = true;
if (isVip) {
  fee = 0;
}`),
    D(B('ضع في `message` أول مانع: `not paid`، ثم `no address`، ثم `out of stock`. وإذا لم يوجد مانع فـ`ready`.', 'Put into `message` the first obstacle: `not paid`, then `no address`, then `out of stock`. With no obstacle it is `ready`.'),
      `const order = { paid: true, address: 'King Road 7', bags: 4 };
const stock = 3;
let message = 'ready';
if (!order.paid) {
  message = 'not paid';
}`,
      { test: `expect(message, 'out of stock', 'message')` },
      [B('أكمل السلسلة بـ`else if`، سطر لكل مانع.', 'Go on with the chain of `else if`, one for each obstacle.'), B('الأخير: `order.bags > stock`.', 'The last one: `order.bags > stock`.')],
      `const order = { paid: true, address: 'King Road 7', bags: 4 };
const stock = 3;
let message = 'ready';
if (!order.paid) {
  message = 'not paid';
} else if (!order.address) {
  message = 'no address';
} else if (order.bags > stock) {
  message = 'out of stock';
}`),
    D(B('ساعات العمل من 8 إلى ما قبل 23، والجمعة من 14. ضع في `isOpen` الجواب لـ`hour` و`day`.', 'The shop is open from 8 until before 23, and on Friday from 14. Put the answer for `hour` and `day` into `isOpen`.'),
      `const day = 'Fri';
const hour = 10;
const isOpen = hour >= 8 && hour < 23;`,
      { test: `expect(isOpen, false, 'isOpen on Friday at 10')` },
      [B('ما الذي يتغير يوم الجمعة؟ ساعة البداية فقط.', 'What is different on Friday? Only the hour of opening.'), B('‏`const from = day === \'Fri\' ? 14 : 8;`', '`const from = day === \'Fri\' ? 14 : 8;`')],
      `const day = 'Fri';
const hour = 10;
const from = day === 'Fri' ? 14 : 8;
const isOpen = hour >= from && hour < 23;`)
  ],
  code: [
    C(B('ارفض أولاً، ثم اعمل', 'Refuse first, and then work'), `// send.mjs    node send.mjs 185 RYD yes
const total = Number(process.argv[2]);
const city = process.argv[3];
const paid = process.argv[4] === "yes";

if (!(total > 0)) {
  console.error("The total is a number above zero.");
  process.exit(1);
}
if (!city) {
  console.error("The city is missing, such as RYD.");
  process.exit(1);
}
if (!paid) {
  console.error("Not paid yet: write yes at the end when it is.");
  process.exit(1);
}
// from here on all three are known to be right
let fee = 25;
if (city !== "RYD") {
  fee = 40;
} else if (total >= 200) {
  fee = 0;
}
console.log(\`Send to \${city}. Delivery: \${fee} SAR. Together: \${total + fee} SAR.\`);`, { node: 1, args: ['185', 'RYD', 'yes'] })
  ],
  words: [
    W('condition', 'السؤال الذي يقرر هل تُنفَّذ الكتلة', 'the question that decides whether a block is run', 'The condition is in brackets after `if`.'),
    W('block', 'أسطر بين `{` و`}` تُعامل كشيء واحد', 'lines between `{` and `}` that are treated as one thing', 'Both lines are in the same block.'),
    W('branch', 'طريق من طرق البرنامج عند قرار', 'one of the ways that a program can go at a decision', 'The last branch is the `else`.'),
    W('guard clause', 'سؤال في الأول يرفض ويخرج', 'a question at the front that refuses and leaves', 'Three guard clauses come before the work.'),
    W('scope', 'المكان الذي يُعرف فيه الاسم', 'the place where a name is known', '`message` is out of scope after the block.'),
    W('indentation', 'المسافات في أول السطر التي تبيّن ما يتبع ماذا', 'the spaces at the front of a line that show what belongs to what', 'Good indentation shows where the block ends.')
  ],
  read: [
    R('MDN: if...else', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else', 'الصفحة الرسمية، وفيها فقرة عن الخطأ `if (x = y)`.', 'The official page, with a paragraph on the mistake `if (x = y)`.'),
    R('javascript.info: Conditional branching', 'https://javascript.info/ifelse', 'شرح أطول مع خمسة تمارين قصيرة وحلولها.', 'A longer explanation, with short exercises and their solutions.')
  ],
  challenge: B('اكتب قواعد الإرجاع في متجرك: البن المفتوح لا يُرجع، والمغلق خلال 14 يوماً، والمطحنة خلال 30 يوماً ومعها الفاتورة، وبطاقة الهدية لا تُرجع. ابدأ بجدول من عشرة صفوف على الأقل. ستجد صفين لم تقل القواعد فيهما شيئاً: اكتب السؤال الذي ستسأله لصاحب المتجر. ثم اكتب الكود ومرّر الجدول كله.',
        'Write the rules for returns in your shop: coffee that was opened is not taken back, closed coffee is within 14 days, a grinder within 30 days and with the bill, and a gift card never. Begin with a table of at least ten rows. You will find two rows on which the rules say nothing: write down the question that you will ask the owner. Then write the code, and put the whole table through it.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst n = 7;\nif (n > 5) {\n  console.log("big");\n} else if (n > 3) {\n  console.log("middle");\n}\n```', 'What does this code print?\n\n```js\nconst n = 7;\nif (n > 5) {\n  console.log("big");\n} else if (n > 3) {\n  console.log("middle");\n}\n```'), ['big'], B('أول «نعم» تُنفَّذ كتلتها، والسؤال الثاني لا يُسأل.', 'The block of the first yes is run, and the second question is not asked.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet fee = 25;\nif (true) {\n  let fee = 0;\n}\nconsole.log(fee);\n```', 'What does this code print?\n\n```js\nlet fee = 25;\nif (true) {\n  let fee = 0;\n}\nconsole.log(fee);\n```'), ['25'], B('‏`let` في الداخل صنعت اسماً ثانياً، ومات عند القوس.', 'The `let` inside made a second name, which died at the brace.'), {}),
    T(B('ما اسم الخطأ الذي يوقف هذا الكود؟\n\n```js\nif (5 > 3) {\n  const note = "yes";\n}\nconsole.log(note);\n```', 'What is the name of the error that stops this code?\n\n```js\nif (5 > 3) {\n  const note = "yes";\n}\nconsole.log(note);\n```'), ['ReferenceError'], B('‏`note` يعيش داخل الكتلة. أنشئه قبلها بـ`let`.', '`note` lives inside the block. Make it before that, with `let`.'), {}),
    Q(B('خصم 15% من 500، و10% من 200. بأي سؤال تبدأ؟', 'The discount is 15% from 500, and 10% from 200. With which question do you begin?'), [
      '`total >= 500`',
      '`total >= 200`',
      '`total > 0`',
      '`total < 200`'
    ], B('الأضيق أولاً. لو بدأت بـ200 لأخذ الجميع 10%.', 'The narrowest comes first. If you begin with 200, everybody gets 10%.')),
    Q(B('ماذا يعني «ارفض أولاً»؟', 'What does “refuse first” mean?'), [
      B('اسأل عن الموانع في الأعلى واخرج عند كل واحد', 'ask for the obstacles at the top, and leave at each'),
      B('ضع العمل في أول الملف والأسئلة في آخره', 'put the work at the front, and the questions last'),
      B('ارفض كل طلب لا يأتي من عميل مميز', 'refuse each order that is not from a VIP'),
      B('اكتب سؤالاً واحداً طويلاً يجمع كل الموانع', 'write one long question with all the obstacles in it')
    ], B('بعد كل رفض تنتهي مشكلة، والعمل في الآخر بلا كتل متداخلة.', 'After each refusal one trouble is over, and the work at the end has no nested blocks.')),
    Q(B('‏`if (stock = 0)` مع `let stock = 5`. ماذا يحدث؟', '`if (stock = 0)`, with `let stock = 5`. What happens?'), [
      B('يصير المخزون صفراً ولا تُنفَّذ الكتلة', 'the stock becomes zero, and the block is not run'),
      B('يسأل هل المخزون صفر، والجواب لا', 'it asks whether the stock is zero, and it is not'),
      B('يتوقف البرنامج بخطأ قبل أن يبدأ', 'the program stops with an error before it begins'),
      B('تُنفَّذ الكتلة ويبقى المخزون خمسة', 'the block is run, and the stock remains five')
    ], B('علامة واحدة تضع. ثم يُسأل عن القيمة الموضوعة، والصفر «لا».', 'One sign puts a value. Then the value that was put is asked about, and zero counts as “no”.')),
    Q(B('رسالة «الطلب مرفوض» لكل الموانع. ما المشكلة؟', 'All the obstacles give the same message, “order refused”. What is the trouble?'), [
      B('لا أحد يعرف ماذا يصلح', 'nobody knows what to repair'),
      B('الرسالة أقصر من اللازم للطرفية', 'it is too short for a terminal'),
      B('الكود يعمل أبطأ مع رسالة واحدة', 'the code is slower with one message'),
      B('المتصفح يمنع تكرار الرسائل', 'a browser does not allow it twice')
    ], B('رسالة لكل مانع تحوّل مكالمة من عشر دقائق إلى إصلاح في دقيقة.', 'One message for each obstacle turns a call of ten minutes into a repair of one.')),
    Q(B('في القاعدة ثلاثة أسئلة بنعم أو لا. كم حالة ممكنة؟', 'A rule has three questions with a yes or a no. How many cases are possible?'), [
      '8',
      '3',
      '6',
      '9'
    ], B('‏2 × 2 × 2. اكتبها في جدول، واسأل عن الصفوف التي لم يذكرها أحد.', '2 × 2 × 2. Write them in a table, and ask about the rows that nobody mentioned.')),
    O(B('قاعدة جديدة من هدى. رتّب عملك:', 'Huda gives you a new rule. Put your work in order.'), [
      B('ارسم جدول الحالات', 'draw the table of cases'),
      B('اسأل عن الصفوف الغامضة', 'ask about the rows that are not clear'),
      B('اكتب الأسئلة من الأضيق', 'write the questions, the narrowest first'),
      B('مرّر الجدول على الكود', 'put the table through the code')
    ], B('الجدول قبل الكود يكشف ما لم يُقل، وبعده يصير اختباراً.', 'Before the code the table shows what was not said, and after it the table is a test.'))
  ]
};
