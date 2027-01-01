// JavaScript week 3, day 4 — repeating until something happens: while, break and continue, a loop that never ends and how to get out of it, and a limit for tries.
// Checked 2027-01-01 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حتى يحدث شيء', 'Until something happens'),
  goal: B('تكرر ما دام السبب قائماً، وتخرج من حلقة بلا نهاية وتجد سببها، وتترك السطر الخاطئ دون أن يضيع، وتحاول مرة أخرى بحد.',
        'Repeat as long as there is a reason, get out of an endless loop and find its cause, leave out a bad line without losing it, and try again with a limit.'),
  learn: [
    L(B('ما دام: `while`', 'As long as: `while`'),
      B('«كل يوم نبيع 7 أكياس. عندنا 40. كم يوماً تكفي؟» لا توجد قائمة هنا، ولا تعرف عدد الدورات. هو ما تسأل عنه!\n\n`while (left >= 7) { ... }` تعني: **ما دام** الجواب نعم، أعد.\n\n1. اسأل.\n2. إذا كان نعم فنفّذ الكتلة، وارجع إلى السؤال.\n3. إذا كان لا فأكمل بعد `}`.\n\nقد لا تدور مرة واحدة: إذا كان الجواب لا من البداية.\n\n**والشرط الذي لا يُنسى:** داخل الكتلة شيء **يغيّر الجواب**. هنا `left -= 7`. بدونه يبقى الجواب نعم إلى الأبد.\n\nمتى تختارها؟ `for…of` حين عندك قائمة، و`for` حين تعرف العدد، و`while` حين تعرف **متى تتوقف** ولا تعرف كم مرة.',
        '“Each day we sell 7 bags. We have 40. For how many days is that enough?” There is no list here, and you do not know the number of rounds. It is what you are asking!\n\n`while (left >= 7) { ... }` means: **as long as** the answer is yes, do it again.\n\n1. Ask.\n2. When it is yes, run the block and go back to the question.\n3. When it is no, go on after the `}`.\n\nIt may not run even once, when the answer is no from the start.\n\n**And the condition that must not be forgotten:** inside the block something **changes the answer**. Here it is `left -= 7`. Without it the answer remains yes for ever.\n\nWhen do you choose it? `for…of` when you have a list, `for` when you know the number, and `while` when you know **when to stop** and not how many times.'),
      `let left = 40;
let days = 0;
while (left >= 7) {
  left -= 7;
  days += 1;
}
console.log(\`\${days} full days, then \${left} bags are left.\`);

let savings = 1000;
let months = 0;
while (savings < 5000) {
  savings += 750;
  months += 1;
}
console.log(\`The grinder after \${months} months, with \${savings} SAR.\`);`,
      B('‏`while (left > 0)` في المثال الأول تعطي 6 أيام و`left` سالبة: ‎-2. اليوم السادس وعدت فيه بأكياس لا تملكها. اختر السؤال بالحالة الأخيرة لا بالأولى.', 'With `while (left > 0)` the first example gives 6 days, and `left` is -2. On the sixth day you promised bags that you do not have. Choose the question by the last round, and not by the first.'), { run: 'js' }),
    L(B('حلقة بلا نهاية', 'A loop without an end'),
      B('ستكتبها يوماً، وهذا مؤكد. الصفحة تتجمد، أو الطرفية لا ترد، والمروحة تعلو. لا يوجد خطأ، لأن الحاسوب يفعل ما طلبته.\n\nثلاثة أسباب تغطي أكثرها:\n\n1. **لا شيء يتغير.** نسيت `left -= 7`.\n2. **يتغير في الاتجاه الخطأ.** `i--` في حلقة تنتظر أن يكبر `i`.\n3. **يقفز فوق النهاية.** `while (n !== 10)` والخطوة 3: ‏1 ثم 4 ثم 7 ثم 10 تنجح، لكن من 0 تمر على 9 ثم 12، ولا تقف. اكتب `<` بدل `!==`.\n\n**كيف تخرج؟**\n\n- في الطرفية: `Ctrl+C`.\n- في تدريبات هذه الصفحة: تُوقف الحلقة وحدها بعد ثوانٍ، وتقول لك.\n- في صفحة ويب: أغلق التبويب.\n\n**وكيف تجد السبب؟** ضع في أول الحلقة `console.log(left)` ثم شغّل واخرج. إذا تكرر الرقم نفسه فالسبب الأول. وإذا ابتعد فالثاني أو الثالث.\n\nالمثال يحمي نفسه بعدّاد: إذا وصل إلى 1000 خرج.',
        'One day you will write one, and that is certain. The page freezes, or the terminal does not answer, and the fan gets loud. There is no error, as the computer does what you asked for.\n\nThree reasons cover most of them:\n\n1. **Nothing changes.** You forgot `left -= 7`.\n2. **It changes in the wrong direction.** `i--` in a loop that waits for `i` to grow.\n3. **It jumps over the end.** `while (n !== 10)` with a step of 3: from 1 it goes 4, 7, 10 and works, but from 0 it passes 9 and then 12, and does not stop. Write `<`, and not `!==`.\n\n**How do you get out?**\n\n- In the terminal: `Ctrl+C`.\n- In the drills on this page: the loop is stopped by itself after some seconds, and you are told.\n- On a web page: close the tab.\n\n**And how do you find the reason?** Put `console.log(left)` at the front of the loop, run it and leave. When the same number repeats it is the first reason. When it moves away it is the second or the third.\n\nThe example protects itself with a counter: at 1000 it leaves.'),
      `let n = 0;
let rounds = 0;
while (n !== 10) {            // 0, 3, 6, 9, 12 ... never exactly 10
  n += 3;
  rounds += 1;
  if (rounds === 1000) {
    console.log("Stopped by the guard. n is", n);
    break;
  }
}

n = 0;
while (n < 10) {
  n += 3;
}
console.log("With < it ends at", n);`,
      B('الكسور تقفز فوق النهاية أيضاً: جمع 0.1 عشر مرات لا يعطي 1 تماماً، فـ`while (x !== 1)` لا تقف. لذلك نعدّ بالأرقام الصحيحة.', 'Fractions jump over the end too: adding 0.1 ten times does not give exactly 1, so `while (x !== 1)` does not stop. This is why we count in whole numbers.'), { run: 'js' }),
    L(B('اخرج الآن: `break`', 'Leave now: `break`'),
      B('تبحث في 300 طلب عن أول طلب فيه مشكلة. وجدته في المكان الرابع. لماذا تكمل الباقي؟\n\n`break;` داخل الحلقة: اخرج منها **الآن**، وأكمل بعد `}`. الدورات الباقية لا تحدث.\n\nالشكل المعتاد للبحث:\n\n1. قبل الحلقة: `let found = null;` أي «لم أجد شيئاً بعد».\n2. في الداخل: إذا وجدته فاحفظه، ثم `break`.\n3. بعدها: اسأل `if (found === null)`، لأنك قد لا تجد!\n\nالخطوة الثالثة هي التي تُنسى. والبرنامج يعمل أشهراً حتى يأتي يوم لا يوجد فيه ما تبحث عنه.\n\n**وبلا `break` ماذا يحدث؟** تأخذ **آخر** واحد لا أول واحد، لأن كل دورة تكتب فوق سابقتها. الناتج خاطئ، لا بطيء فقط.\n\nوفي `switch` داخل حلقة انتبه: `break` هناك تخرج من `switch` وحدها.',
        'In 300 orders you look for the first one with a problem. You found it in the fourth place. Why go through the rest?\n\n`break;` inside a loop: leave it **now**, and go on after the `}`. The rounds that are left do not happen.\n\nThe usual form of a search:\n\n1. Before the loop: `let found = null;`, which says “I have found nothing yet”.\n2. Inside: when you find it, keep it, and then `break`.\n3. After it: ask `if (found === null)`, because you may not find it!\n\nThe third step is the one that gets forgotten. And the program works for months, until the day on which there is nothing to find.\n\n**And what happens without the `break`?** You take **the last** one, and not the first, as each round writes over the one before. The result is wrong, and not only slow.\n\nTake care with a `switch` inside a loop: a `break` there only leaves the `switch`.'),
      `const totals = [185, 92, -40, 310, -5];
let firstBad = null;
let looked = 0;
for (const total of totals) {
  looked += 1;
  if (total <= 0) {
    firstBad = total;
    break;
  }
}
console.log(firstBad === null ? "All fine." : \`Look at \${firstBad}.\`);
console.log(\`Looked at \${looked} of \${totals.length}.\`);`,
      B('لا تبدأ `found` بصفر ولا بنص فارغ: قد يكون الصفر هو ما وجدته. `null` تعني «لا شيء» ولا تشبه أي جواب حقيقي.', 'Do not begin `found` with a zero or an empty text: a zero may be what you found. `null` means “nothing”, and does not look like any real answer.'), { run: 'js' }),
    L(B('اترك هذا وخذ التالي: `continue`', 'Leave this one and take the next: `continue`'),
      B('في ملف الطلبات أسطر فارغة، وأسطر تعليق تبدأ بـ`#`، وأسطر خاطئة. تريد أن تتركها وتكمل.\n\n`continue;` تعني: انتهيت من **هذه الدورة**، اذهب إلى التالية. الحلقة لا تتوقف.\n\nهذه هي «ارفض أولاً» من اليوم الأول، داخل حلقة:\n\n- سطر فارغ؟ `continue`.\n- تعليق؟ `continue`.\n- ليس رقماً؟ اكتب رسالة، ثم `continue`.\n- من وصل إلى هنا فهو سليم. اعمل.\n\nوالعمل في الآخر بلا كتل حوله.\n\n**الفرق في كلمة:** `break` تترك الحلقة، و`continue` تترك الدورة.\n\n**وفخ مع `while`:** إذا كان سطر الخطوة في **آخر** الكتلة، فإن `continue` تقفز فوقه. لا شيء يتغير، فتدور بلا نهاية. في `for` و`for…of` لا يحدث هذا، لأن الخطوة ليست داخل الكتلة.\n\nولا تترك شيئاً بصمت. عُدّ المتروك، واذكره في آخر التقرير: `skipped: 2`.',
        'In the file with the orders there are empty lines, lines with a remark that begin with `#`, and lines with mistakes. You want to leave them and go on.\n\n`continue;` means: I am done with **this round**, go to the next. The loop does not stop.\n\nThis is “refuse first” from day 1, inside a loop:\n\n- An empty line? `continue`.\n- A remark? `continue`.\n- Not a number? Write a message, and then `continue`.\n- Whoever gets here is fine. Do the work.\n\nAnd the work is at the end, with no blocks around it.\n\n**The difference in a word:** `break` leaves the loop, and `continue` leaves the round.\n\n**And a trap with `while`:** when the line with the step is at **the end** of the block, `continue` jumps over it. Nothing changes, so it runs without an end. With `for` and `for…of` this does not happen, as the step is not inside the block.\n\nAnd do not leave anything in silence. Count what you left out, and name it at the end of the report: `skipped: 2`.'),
      `const text = \`185
# returned, do not count
240

two hundred
92\`;
let sum = 0;
let skipped = 0;
for (const line of text.split("\\n")) {
  const clean = line.trim();
  if (clean === "" || clean.startsWith("#")) continue;
  const amount = Number(clean);
  if (!(amount > 0)) {
    console.log(\`Not a number: "\${clean}"\`);
    skipped += 1;
    continue;
  }
  sum += amount;
}
console.log("Sum:", sum, "- skipped:", skipped);`,
      B('‏`if` بلا أقواس `{ }` مسموحة في سطر واحد مثل `if (...) continue;`. ولا تكتبها على سطرين: إذا أضفت سطراً ثالثاً لاحقاً فلن يتبع الشرط.', 'An `if` with no `{ }` is allowed on one line, as in `if (...) continue;`. Do not write it over two lines: a third line that you add later will not belong to the condition.'), { run: 'js' }),
    L(B('حاول مرة أخرى، لكن بحد', 'Try again, but with a limit'),
      B('ترسل الطلب إلى شركة التوصيل، والخادم مشغول. تحاول مرة أخرى. وكم مرة؟ إذا كان الجواب «حتى ينجح» فعندك حلقة بلا نهاية تنتظر يوم يتعطل الخادم.\n\nكل محاولة متكررة تحتاج إلى **حد**، وإلى **انتظار يكبر**: ثانية ثم اثنتان ثم أربع. بهذا لا تزيد على الخادم وهو متعب.\n\nللحلقة سببان للتوقف، فاكتب الاثنين في السؤال:\n\n`while (!sent && tries < 4)`\n\nثم بعدها **اسأل لماذا خرجت**. نجحت أم انتهت المحاولات؟ هذا أهم سطر، وهو الذي يُنسى: يظن البرنامج أن الطلب أُرسل، ولم يُرسل.\n\nالمثال يقلّد الخادم بقائمة أجوبة، ويكتب مدة الانتظار ولا ينتظر فعلاً. الانتظار الحقيقي في الأسبوع 13.\n\nوتوجد `do { ... } while (...)`: تنفّذ أولاً ثم تسأل، فتدور مرة على الأقل. ستراها في كود غيرك، ونادراً ما تحتاج إليها.',
        'You send the order to the courier, and the server is busy. You try again. And how many times? When the answer is “until it works”, you have a loop without an end that waits for the day when the server breaks.\n\nEach thing that you try again needs **a limit**, and **a wait that grows**: one second, then two, then four. In this way you do not press a server that is tired.\n\nThe loop has two reasons to stop, so write both into the question:\n\n`while (!sent && tries < 4)`\n\nAnd after it, **ask why you left**. Did it work, or are the tries used up? This is the most important line, and the one that gets forgotten: the program thinks that the order was sent, and it was not.\n\nThe example plays the server with a list of answers, and writes down the time to wait without waiting. Real waiting comes in week 13.\n\nThere is also `do { ... } while (...)`: it runs first and then asks, so it runs at least once. You will see it in the code of others, and you will seldom need it.'),
      `const answers = ["busy", "busy", "ok", "ok"];      // what the server would say
const LIMIT = 4;
let sent = false;
let tries = 0;
let wait = 1;
while (!sent && tries < LIMIT) {
  const answer = answers[tries];
  tries += 1;
  if (answer === "ok") {
    sent = true;
  } else {
    console.log(\`Try \${tries}: \${answer}. Wait \${wait} s.\`);
    wait *= 2;
  }
}
console.log(sent ? \`Sent at try \${tries}.\` : \`Not sent after \${tries} tries: call the courier.\`);`,
      B('المحاولة مرة أخرى آمنة للقراءة فقط. أما الدفع والطلب فقد ينجحان ولا يصلك الجواب، فتدفع مرتين. في الأسبوع 14 تعرف كيف تمنع ذلك.', 'Trying again is safe when you only read. A payment or an order can work without its answer reaching you, and then you pay twice. In week 14 you learn how to prevent it.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اجعل البيع 9 في اليوم، في مكانين.', 'In the first example sell 9 a day, in both places.', '‏`4 full days, then 4 bags are left.`', '`4 full days, then 4 bags are left.`'),
    P('نسيان أحد المكانين في السؤال السابق خطأ سهل. أنشئ `const perDay = 9;` واستعمله.', 'Forgetting one of the two places is easy. Make `const perDay = 9;` and use it.', 'الناتج نفسه، والرقم في مكان واحد.', 'The same result, and the number is in one place.'),
    P('في مثال الحلقة بلا نهاية ابدأ `n` من 1 بدل 0 في المرة الأولى.', 'In the example of the endless loop begin `n` at 1, and not 0, the first time.', 'لا تظهر رسالة الحارس: 1 ثم 4 ثم 7 ثم 10. الخطأ يختبئ.', 'The message of the guard does not show: 1, 4, 7, 10. The mistake is hiding.'),
    P('في مثال البحث احذف `break` وشغّل.', 'In the example of the search remove the `break` and run it.', '‏`Look at -5.`: الأخير لا الأول. و`Looked at 5 of 5.`', '`Look at -5.`, the last and not the first. And `Looked at 5 of 5.`'),
    P('في مثال `continue` أضف سطر `-15` وسطراً فيه مسافات فقط.', 'In the example of `continue` add a line with `-15`, and a line with spaces only.', '‏`Not a number: "-15"` و`skipped: 2`. وسطر المسافات تُرك بلا رسالة.', '`Not a number: "-15"` and `skipped: 2`. The line with spaces is left with no message.'),
    P('في المثال الأخير اجعل الأجوبة كلها `busy`.', 'In the last example make all the answers `busy`.', 'أربع محاولات، والانتظار 1 و2 و4 و8، ثم `Not sent after 4 tries: call the courier.`', 'Four tries, with waits of 1, 2, 4 and 8, and then `Not sent after 4 tries: call the courier.`')
  ],
  drills: [
    D(B('عندك 50 كيساً وتبيع 8 كل يوم. ضع عدد الأيام الكاملة في `days` والباقي في `left`.', 'You have 50 bags, and sell 8 each day. Put the number of full days into `days`, and what remains into `left`.'),
      `let left = 50;
let days = 0;
while (left > 0) {
  left -= 8;
  days += 1;
}`,
      { test: `expect(days, 6, 'days')
expect(left, 2, 'left')` },
      [B('السؤال الآن يسمح بيوم لا تكفيه الأكياس.', 'The question now allows a day for which there are not enough bags.'), B('‏`while (left >= 8)`', '`while (left >= 8)`')],
      `let left = 50;
let days = 0;
while (left >= 8) {
  left -= 8;
  days += 1;
}`),
    D(B('هذه الحلقة لا تنتهي. أصلحها لتكون `n` في النهاية 12.', 'This loop has no end. Repair it, so that `n` is 12 at the end.'),
      `let n = 0;
while (n !== 10) {
  n += 4;
}`,
      { test: `expect(n, 12, 'n')` },
      [B('‏0 ثم 4 ثم 8 ثم 12. هل تمر على 10؟', '0, 4, 8, 12. Does it pass 10?'), B('‏`while (n < 10)`', '`while (n < 10)`')],
      `let n = 0;
while (n < 10) {
  n += 4;
}`),
    D(B('ضع في `first` أول طلب فوق 200، لا آخر واحد.', 'Put the first order above 200 into `first`, and not the last one.'),
      `const totals = [92, 240, 50, 310];
let first = null;
for (const total of totals) {
  if (total > 200) {
    first = total;
  }
}`,
      { test: `expect(first, 240, 'first above 200')` },
      [B('بعد أن تجده لا تكمل.', 'When you have found it, do not go on.'), B('‏`break;` بعد سطر `first = total;`.', '`break;` after the line `first = total;`.')],
      `const totals = [92, 240, 50, 310];
let first = null;
for (const total of totals) {
  if (total > 200) {
    first = total;
    break;
  }
}`),
    D(B('اجمع المبالغ في `sum`، واترك الأسطر الفارغة والتي تبدأ بـ`#`. استعمل `continue`.', 'Add the amounts up in `sum`, and leave out empty lines and those that begin with `#`. Use `continue`.'),
      `const lines = ['185', '', '# old', '240'];
let sum = 0;
for (const line of lines) {
  sum += Number(line);
}`,
      { test: `expect(sum, 425, 'sum')` },
      [B('السؤال في أول الحلقة.', 'The question is at the front of the loop.'), B('‏`if (line === \'\' || line.startsWith(\'#\')) continue;`', '`if (line === \'\' || line.startsWith(\'#\')) continue;`')],
      `const lines = ['185', '', '# old', '240'];
let sum = 0;
for (const line of lines) {
  if (line === '' || line.startsWith('#')) continue;
  sum += Number(line);
}`),
    D(B('اجعل الحلقة تتوقف بعد 3 محاولات حتى لو لم تنجح أي واحدة.', 'Make the loop stop after 3 tries, even when none of them works.'),
      `const answers = ['busy', 'busy', 'busy', 'busy', 'ok'];
let sent = false;
let tries = 0;
while (!sent) {
  sent = answers[tries] === 'ok';
  tries += 1;
}`,
      { test: `expect(tries, 3, 'tries')
expect(sent, false, 'sent')` },
      [B('سببان للتوقف في سؤال واحد.', 'Two reasons to stop, in one question.'), B('‏`while (!sent && tries < 3)`', '`while (!sent && tries < 3)`')],
      `const answers = ['busy', 'busy', 'busy', 'busy', 'ok'];
let sent = false;
let tries = 0;
while (!sent && tries < 3) {
  sent = answers[tries] === 'ok';
  tries += 1;
}`)
  ],
  code: [
    C(B('أيام حتى ينفد المخزون', 'Days until the stock runs out'), `// stock-days.mjs    node stock-days.mjs 40 7 3     bags, sold per day, days until new ones arrive
const start = Number(process.argv[2]);
const perDay = Number(process.argv[3]);
const delivery = Number(process.argv[4]);

if (!(start >= 0 && perDay > 0 && delivery >= 0)) {
  console.error("Three numbers: the bags, how many you sell a day (above 0), the days of the delivery.");
  process.exit(1);
}

let left = start;
let day = 0;
let ordered = false;
while (left >= perDay) {
  day += 1;
  left -= perDay;
  let note = "";
  if (!ordered && left < perDay * (delivery + 1)) {     // tomorrow it would be too late
    note = "  <- order today";
    ordered = true;
  }
  console.log(\`Day \${String(day).padStart(2)}: \${String(left).padStart(4)} left\${note}\`);
}
console.log(\`Day \${day + 1} can not be served in full.\`);`, { node: 1, args: ['40', '7', '3'] })
  ],
  words: [
    W('while', 'ما دام الجواب نعم أعد', 'as long as the answer is yes, do it again', '`while` is for when you know where to stop.'),
    W('infinite loop', 'حلقة لا تتوقف', 'a loop that never stops', '`Ctrl+C` ends an infinite loop.'),
    W('break', 'اخرج من الحلقة الآن', 'leave the loop now', 'A `break` ends the search at the first match.'),
    W('continue', 'اترك هذه الدورة وخذ التالية', 'leave this round and take the next', '`continue` skips the empty lines.'),
    W('retry', 'محاولة جديدة بعد فشل', 'another try after one that failed', 'The third retry worked.'),
    W('attempt', 'محاولة واحدة لفعل شيء', 'one try at doing something', 'It was sent at the third attempt.')
  ],
  read: [
    R('MDN: while', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while', 'الصفحة الرسمية، قصيرة وفيها مثال.', 'The official page, short and with an example.'),
    R('MDN: Loops and iteration', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration', 'دليل الحلقات كلها، ومنها `do…while` والخروج من حلقتين معاً.', 'The guide to all the loops, with `do…while` and leaving two loops at once.')
  ],
  challenge: B('اختر هدفاً تدخر له، واكتب حلقة تقول بعد كم شهراً تصل. ثم اجعلها أصدق: كل ثالث شهر لا تدخر شيئاً (استعمل `continue`)، وفي الشهر السادس يأتيك مبلغ إضافي. وضع حداً: إذا مرت 120 شهراً فاخرج وقل إن الخطة لا تكفي. ثم جرّب ادخاراً بصفر، وتأكد أنها تتوقف.',
        'Choose something that you save for, and write a loop that says after how many months you get there. Then make it more honest: each third month you save nothing (use `continue`), and in month six some extra money comes in. Add a limit: after 120 months leave, and say that the plan is not enough. Then try it with savings of zero, and make sure that it stops.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 20;\nlet rounds = 0;\nwhile (n >= 6) {\n  n -= 6;\n  rounds += 1;\n}\nconsole.log(rounds, n);\n```', 'What does this code print?\n\n```js\nlet n = 20;\nlet rounds = 0;\nwhile (n >= 6) {\n  n -= 6;\n  rounds += 1;\n}\nconsole.log(rounds, n);\n```'), ['3 2'], B('‏20 ثم 14 ثم 8 ثم 2. الاثنان لا تمر من السؤال.', '20, 14, 8, 2. Two does not pass the question.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet out = "";\nfor (const ch of "abcd") {\n  if (ch === "b") continue;\n  if (ch === "d") break;\n  out += ch;\n}\nconsole.log(out);\n```', 'What does this code print?\n\n```js\nlet out = "";\nfor (const ch of "abcd") {\n  if (ch === "b") continue;\n  if (ch === "d") break;\n  out += ch;\n}\nconsole.log(out);\n```'), ['ac'], B('‏`b` تُركت وحدها، وعند `d` انتهت الحلقة قبل أن تُضاف.', '`b` alone was left out, and at `d` the loop ended before adding it.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nwhile (n < 10) {\n  n += 4;\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nwhile (n < 10) {\n  n += 4;\n}\nconsole.log(n);\n```'), ['12'], B('‏8 أقل من 10 فتدور مرة أخرى، وتخرج وهي 12.', '8 is below 10, so there is one more round, and it leaves with 12.'), {}),
    Q(B('الطرفية لا ترد بعد تشغيل برنامجك، والمروحة عالية. ما أول ما تفعله؟', 'After you started your program the terminal does not answer, and the fan is loud. What do you do first?'), [
      B('‏`Ctrl+C` ثم أنظر ما الذي لا يتغير', '`Ctrl+C`, and look for what does not change'),
      B('أنتظر عشر دقائق لأنه يحسب رقماً كبيراً', 'wait ten minutes, as it works on a big number'),
      B('أعيد تشغيل الحاسوب ثم أشغله من جديد', 'restart the computer, and run it once more'),
      B('أحذف الملف وأكتبه من البداية', 'delete the file, and write it from the start')
    ], B('هذه علامة حلقة بلا نهاية. اخرج، ثم ابحث عن السطر الذي يغيّر جواب السؤال.', 'This is the sign of an endless loop. Leave, and then look for the line that changes the answer.')),
    Q(B('بحثت عن أول طلب ناقص ونسيت `break`. ماذا تأخذ؟', 'You look for the first incomplete order, and forgot the `break`. What do you get?'), [
      B('آخر طلب ناقص', 'the last incomplete order'),
      B('أول طلب ناقص', 'the first incomplete order'),
      B('كل الطلبات الناقصة', 'all the incomplete orders'),
      B('حلقة بلا نهاية', 'a loop without an end')
    ], B('كل دورة تكتب فوق التي قبلها، فيبقى الأخير.', 'Each round writes over the one before, so the last one stays.')),
    Q(B('‏`while (!sent && tries < 4)` انتهت. ما أول سطر بعدها؟', '`while (!sent && tries < 4)` is over. What is the first line after it?'), [
      B('أسأل هل `sent` صحيحة أم انتهت المحاولات', 'ask whether `sent` is true, or the tries are used up'),
      B('أطبع للعميل أن الطلب أُرسل إلى الشركة بنجاح', 'tell the customer that the order was sent to them'),
      B('أعيد `tries` إلى الصفر وأبدأ الحلقة من جديد', 'set `tries` back to zero, and start the loop again'),
      B('أزيد الحد إلى أربعين محاولة بدل أربع', 'raise the limit to forty tries, and not only four')
    ], B('للحلقة بابان للخروج، وأحدهما فشل. من لا يسأل يظن أنه نجح.', 'The loop has two ways out, and one of them is a failure. Whoever does not ask thinks it worked.')),
    Q(B('لماذا يكبر الانتظار بين المحاولات؟', 'Why does the wait between tries grow?'), [
      B('لئلا تضغط على خادم متعب', 'to give a tired server some air'),
      B('لأن جافاسكريبت تبطئ مع الوقت', 'since JavaScript slows down with time'),
      B('لتكون الحلقة أقصر في الكود', 'to keep the code of the loop short'),
      B('لأن الانتظار الثابت ممنوع', 'since a fixed wait is not allowed')
    ], B('ألف برنامج يعيد المحاولة كل ثانية يبقي الخادم واقعاً.', 'A thousand programs that try again each second keep the server down.')),
    Q(B('في `while` كتبت `continue` قبل سطر `i += 1`. ماذا يحدث؟', 'In a `while` you wrote a `continue` above the line `i += 1`. What happens?'), [
      B('قد تدور على الرقم نفسه بلا نهاية', 'it may go round on the same number for ever'),
      B('تزيد `i` مرتين في الدورة التالية', '`i` grows twice in the round that follows'),
      B('تخرج من الحلقة وتكمل بعد القوس', 'it leaves the loop and goes on after it'),
      B('لا شيء، الترتيب لا يهم في `while`', 'nothing, the order does not matter here')
    ], B('‏`continue` تقفز إلى السؤال فوق سطر الخطوة. ضع الخطوة قبلها.', '`continue` jumps to the question, over the line with the step. Put the step above it.')),
    O(B('البحث عن أول مشكلة. رتّب:', 'A search for the first problem. Put it in order.'), [
      B('ابدأ بـ`found = null`', 'begin with `found = null`'),
      B('انظر إلى الطلب التالي', 'look at the next order'),
      B('احفظه إذا كان فيه مشكلة', 'keep it when it has a problem'),
      B('اخرج بـ`break`', 'leave with `break`'),
      B('اسأل هل بقيت `null`', 'ask whether it is still `null`')
    ], B('السؤال الأخير للأيام التي لا توجد فيها مشكلة.', 'The last question is for the days when there is no problem.'))
  ]
};
