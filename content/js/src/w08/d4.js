// JavaScript week 8, day 4 — stopping a program and looking inside: breakpoints, stepping, the call stack and the scope, breakpoints with a condition, pausing on errors, and the same tools for Node and VS Code.
// Checked 2027-01-02: the session in the terminal was recorded with `node inspect` on Node 24; --inspect-brk, --inspect-wait and --watch are in `node --help`.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المنقّح: انظر من الداخل', 'The debugger: look from inside'),
  goal: B('توقف البرنامج عند السطر الذي تريد، وتمشي فيه خطوة خطوة، وتعرف من نادى الدالة وبماذا، وتقف عند الطلب المقصود وحده، في المتصفح وفي Node وفي VS Code.',
        'Stop a program at the line you want, walk through it step by step, know who called a function and with what, and stop only at the order that matters, in the browser, in Node and in VS Code.'),
  learn: [
    L(B('أوقف الزمن وانظر', 'Stop the time and look'),
      B('مع `console.log` تختار أنت **قبل** التشغيل ما تريد أن تراه. نسيت متغيراً؟ عدّل وشغّل من جديد.\n\nالمنقّح (debugger) يعكس الأمر: **يتوقف البرنامج عند سطر، وكل شيء حوله مفتوح أمامك.** كل متغير، في هذه اللحظة بالذات. ثم تقول له «أكمل».\n\nالمكان الذي يتوقف عنده اسمه نقطة توقف (breakpoint). تضعها بإحدى طريقتين:\n\n- **بالفأرة:** افتح أدوات المتصفح بـ F12، ثم لسان **Sources**، ثم ملفك، واضغط رقم السطر.\n- **في الكود:** اكتب `debugger;` في سطر. إذا كانت الأدوات مفتوحة توقف عنده. وإذا كانت مغلقة مرّ كأنه غير موجود.\n\nجرّب الآن: المثال تحت هذا الدرس فيه `debugger;`. شغّله مرة والأدوات مغلقة. ثم اضغط F12 وشغّله مرة أخرى.\n\nالقصة: البن العادي خصمه صفر، ومن يأخذ ثلاثة أكياس فأكثر له 10٪ **على ذلك السطر وحده**. الطلب الثالث كيس واحد بـ110، فلماذا خرج 99؟\n\nقف عند `debugger;` واقرأ `percent` في كل مرة: 0، ثم 10، ثم… ما زالت 10. رأيت السبب بعينك: المتغير خارج الحلقة، ولم يُرجعه أحد إلى الصفر.',
        'With `console.log` you choose **before** the run what you want to see. Did you forget a variable? Change the code and run again.\n\nA debugger turns this around: **the program stops at a line, and all that is around it lies open in front of you.** Every variable, at this very moment. And then you tell it to go on.\n\nThe place where it stops is called a breakpoint. There are two ways to set one:\n\n- **With the mouse:** open the browser\'s tools with F12, then the **Sources** tab, then your file, and click the number of the line.\n- **In the code:** write `debugger;` on a line. When the tools are open, it stops there. When they are closed, it goes past as if nothing was there.\n\nTry it now: the example under this lesson has a `debugger;`. Run it once with the tools closed. Then press F12 and run it again.\n\nThe story: there is no discount on a normal line, and a line with three bags or more gets 10% **on that line alone**. The third line is one bag for 110, so why did 99 come out?\n\nStop at the `debugger;` and read `percent` each time: 0, then 10, and then… still 10. You saw the reason with your own eyes: the variable is outside the loop, and nobody put it back to zero.'),
      `function priceOf(item, percent) {
  const full = item.bags * item.price;
  return full - full * percent / 100;
}
function pricesOf(list) {
  const prices = [];
  let percent = 0;
  for (const item of list) {
    if (item.bags >= 3) percent = 10;
    debugger;
    prices.push(priceOf(item, percent));
  }
  return prices;
}
const cart = [{ bags: 1, price: 92 }, { bags: 3, price: 92 }, { bags: 1, price: 110 }];
console.log("got:   ", pricesOf(cart));
console.log("wanted:", [92, 248.4, 110]);`,
      B('البرنامج المتوقف **لا يفعل شيئاً**: الصفحة جامدة، والأزرار لا تستجيب. إذا «تعطلت» صفحتك والأدوات مفتوحة، فابحث أولاً عن توقف نسيته، واضغط F8. واحذف `debugger;` قبل أن تسلّم الكود.', 'A program that is stopped **does nothing**: the page is frozen, and no button answers. When your page “hangs” and the tools are open, look first for a stop that you forgot, and press F8. And remove each `debugger;` before you hand the code over.'), { run: 'js' }),
    L(B('امشِ سطراً سطراً', 'Walk line by line'),
      B('توقف البرنامج. الآن أربعة أزرار تكفيك، وهي نفسها في Chrome وEdge وVS Code:\n\n| المفتاح في المتصفح | في VS Code | ماذا يفعل |\n|---|---|---|\n| F8 | F5 | **أكمل** حتى نقطة التوقف التالية |\n| F10 | F10 | السطر التالي، **وفوق** أي دالة فيه (step over) |\n| F11 | F11 | **ادخل** إلى الدالة التي في السطر (step into) |\n| Shift+F11 | Shift+F11 | **اخرج** من هذه الدالة إلى من ناداها (step out) |\n\nمتى تستخدم أيها؟\n\n- تثق بالدالة؟ **فوقها.** لا تدخل إلى `Math.round`.\n- تشك فيها؟ **ادخل.**\n- دخلت ووجدتها سليمة؟ **اخرج.**\n- الخطأ بعيد؟ ضع نقطة قربه، و**أكمل** إليها. المشي من أول البرنامج سطراً سطراً يضيّع نصف ساعة.\n\nالسطر الملوّن **لم يعمل بعد**. هذا يخدع كل مبتدئ: تقف عند `const full = …` وترى `full` بلا قيمة. اضغط F10 مرة، ثم انظر.\n\nتحت هذا الدرس جلسة حقيقية مع المثال السابق، في الطرفية بدل المتصفح. الأوامر أسماء بدل المفاتيح (`cont` و`next` و`step` و`out`)، والفكرة واحدة. اقرأها سطراً سطراً.',
        'The program is stopped. Now four keys are enough for you, and they are nearly the same in Chrome, Edge and VS Code:\n\n| Key in the browser | In VS Code | What it does |\n|---|---|---|\n| F8 | F5 | **go on** to the next breakpoint |\n| F10 | F10 | the next line, and **over** any function in it (step over) |\n| F11 | F11 | **into** the function on this line (step into) |\n| Shift+F11 | Shift+F11 | **out** of this function, to the one who called it (step out) |\n\nWhen do you use which?\n\n- You trust the function? Go **over** it. Do not walk into `Math.round`.\n- You doubt it? Go **into** it.\n- You are in it, and it is fine? Go **out**.\n- The mistake is far away? Put a breakpoint near it, and **go on** to there. Walking from the start of the program line by line costs half an hour.\n\nThe coloured line **has not run yet**. This fools every beginner: you stop at `const full = …` and see that `full` has no value. Press F10 once, and then look.\n\nUnder this lesson is a real session with the example from before, in a terminal and not in a browser. The commands are names and not keys (`cont`, `next`, `step`, `out`), and the idea is the same. Read it line by line.'),
      `$ node inspect prices.mjs
debug> cont
break in prices.mjs:10
  8   for (const item of list) {
  9     if (item.bags >= 3) percent = 10;
>10     debugger;
 11     prices.push(priceOf(item, percent));
 12   }
debug> exec [item.bags, percent]
[ 1, 0 ]
debug> cont
debug> exec [item.bags, percent]
[ 3, 10 ]
debug> cont
debug> exec [item.bags, percent]
[ 1, 10 ]                       <- one bag, and still 10 percent!
debug> next
>11     prices.push(priceOf(item, percent));
debug> step
> 2   const full = item.bags * item.price;
debug> next
> 3   return full - full * percent / 100;
debug> exec full
110
debug> out
>11     prices.push(priceOf(item, percent));`,
      B('في المتصفح تدخل F11 أحياناً إلى ملف ليس لك: مكتبة من آلاف الأسطر. اضغط Shift+F11 لتخرج. وفي قائمة الزر الأيمن على ذلك الملف أمر يجعل الأدوات تتجاهله دائماً.', 'In a browser F11 sometimes takes you into a file that is not yours: a library with thousands of lines. Press Shift+F11 to leave. And with a right click on that file you find an entry that tells the tools to ignore it from now on.'), { show: 1, lang: 'text' }),
    L(B('من ناداني، وبماذا؟', 'Who called me, and with what?'),
      B('وقفت داخل دالة، والقيمة التي وصلتك فاسدة أصلاً. الدالة بريئة. **من أرسلها؟**\n\nفي لوحة الأدوات ثلاثة أقسام تجيب:\n\n- **Call Stack** (مكدس النداءات): من نادى من، والأحدث فوق. هو نفسه أثر الخطأ الذي قرأته في اليوم الأول، لكنه حيّ: اضغط أي سطر فيه، فترى متغيرات **تلك** الدالة كما هي الآن.\n- **Scope** (النطاق): كل ما تراه هذه الدالة. `Local` ما في داخلها، و`Closure` ما أخذته من الدالة التي حولها، و`Global` ما هو للجميع.\n- **Watch** (المراقبة): تعبيرات تكتبها أنت، مثل `item.bags * item.price` أو `typeof fee`، وتُحسب من جديد عند كل خطوة.\n\nوالأجمل: **الـConsole تعمل في مكان التوقف**. اكتب فيها `typeof order.fee` أو `list.length`، فتجيبك من داخل الدالة. جرّب فيها الإصلاح قبل أن تكتبه في الملف.\n\nالطريقة إذاً: قف حيث ظهر الفساد، واصعد في المكدس درجة درجة. في كل درجة اسأل: هل القيمة سليمة هنا؟ أول درجة سليمة، فالخطأ بينها وبين التي تحتها.\n\nفي المثال ثلاث درجات. الفساد يظهر في `money`، والسبب ليس فيها.',
        'You are stopped in a function, and the value that came to you is already bad. The function is innocent. **Who sent it?**\n\nThree parts of the tools answer:\n\n- **Call Stack:** who called whom, and the newest is on top. It is the stack trace that you read on the first day, but alive: click any line of it, and you see the variables of **that** function as they are now.\n- **Scope:** all that this function can see. `Local` is what is inside it, `Closure` is what it took from the function around it, and `Global` is what belongs to everybody.\n- **Watch:** expressions that you write yourself, like `item.bags * item.price` or `typeof fee`, and they are worked out again at each step.\n\nAnd the best of it: **the Console works at the place where you stopped.** Type `typeof order.fee` or `list.length`, and it answers from inside the function. Try the repair there before you write it into the file.\n\nSo this is the way: stop where the damage shows, and climb the stack one step at a time. At each step ask: is the value good here? At the first step where it is good, the mistake lies between it and the one below.\n\nThere are three steps in the example. The damage shows in `money`, and the reason is not there.'),
      `const fees = { RYD: 25, JED: 35 };

function money(amount) {
  if (Number.isNaN(amount)) debugger;
  return amount.toFixed(2) + " SAR";
}
function lineFor(order) {
  const fee = fees[order.city];
  const total = order.goods + fee;
  return \`\${order.id}: \${money(total)}\`;
}
function report(orders) {
  return orders.map(order => lineFor(order));
}
for (const line of report([
  { id: 7, city: "RYD", goods: 184 },
  { id: 8, city: "jed", goods: 110 },
])) console.log(line);

// stopped in money:    amount is NaN                      bad already
// one step up, lineFor: total NaN, goods 110, fee undefined   <- here it starts
// one step up, report:  orders are fine
console.log('typed in the Console: order.city ->', "jed", "| fees ->", Object.keys(fees));`,
      B('عند الصعود في المكدس لا يرجع البرنامج إلى الوراء. أنت تنظر فقط. ما عمل فقد عمل: إذا أُرسلت الرسالة قبل التوقف، فقد أُرسلت.', 'Climbing the stack does not take the program back in time. You only look. What ran has run: if the message was sent before the stop, it was sent.'), { run: 'js' }),
    L(B('قف فقط حين يلزم', 'Stop only when it matters'),
      B('الخطأ في الطلب 342، والحلقة تمر على 500. لن تضغط F8 ثلاثمئة مرة.\n\n**نقطة بشرط.** اضغط بالزر الأيمن على رقم السطر، واختر **Add conditional breakpoint**، واكتب سؤالاً: `order.id === 342`. يتوقف حين يكون الجواب نعم فقط. وفي الكود: `if (order.id === 342) debugger;`\n\n**نقطة تطبع ولا تقف.** من القائمة نفسها **Add logpoint**. تكتب `order.id, total` فيطبعهما كل مرة، كأنك كتبت `console.log`، لكن الملف لم يتغير. فلا شيء تنساه فيه.\n\n**قف عند الخطأ نفسه.** في قسم Breakpoints مربعان:\n\n- **Pause on uncaught exceptions:** يقف لحظة الخطأ الذي لم يمسكه أحد، وكل المتغيرات ما زالت حية. أحسن بكثير من قراءة الأثر بعد الموت.\n- **Pause on caught exceptions:** يقف حتى عند الخطأ الذي **أمسكه** `catch`. وهذا كنز حين يبتلع أحدهم الأخطاء.\n\nفي المثال برنامج يقول «498 طلباً» ولا يشكو. أين الاثنان؟ هناك `catch` فارغ. مع المربع الثاني تقف عند أول ابتلاع، وترى الطلب والخطأ. والسطر المكتوب في آخر المثال يفعل الشيء نفسه بالطباعة.',
        'The mistake is in order 342, and the loop goes over 500. You will not press F8 three hundred times.\n\n**A breakpoint with a condition.** Right-click the number of the line, choose **Add conditional breakpoint**, and write a question: `order.id === 342`. It stops only when the answer is yes. In the code it is `if (order.id === 342) debugger;`\n\n**A point that prints and does not stop.** In the same menu there is **Add logpoint**. Write `order.id, total`, and it prints both each time, as if you had written a `console.log`. But the file did not change, so there is nothing in it to forget.\n\n**Stop at the error itself.** In the part named Breakpoints there are two boxes:\n\n- **Pause on uncaught exceptions:** it stops at the moment of an error that nobody catches, while all the variables are still alive. That is far better than to read the trace after the death.\n- **Pause on caught exceptions:** it stops even at an error that a `catch` **did catch**. This is a treasure when somebody swallows the errors.\n\nIn the example a program says “498 orders” and does not complain. Where are the two? There is an empty `catch`. With the second box you stop at the first one that is swallowed, and see the order and the error. The lines at the end of the example do the same by printing.'),
      `const orders = Array.from({ length: 500 }, (_, i) => ({ id: i + 1, customer: { name: "Reem" } }));
orders[341].customer = null;
delete orders[77].customer;

const readAll = (list, onError = () => {}) => {
  const names = [];
  for (const order of list) {
    try {
      names.push(order.customer.name);
    } catch (error) {
      onError(order, error);
    }
  }
  return names;
};
console.log(readAll(orders).length, "orders. No complaint at all.");

readAll(orders, (order, error) => console.log("swallowed:", order.id, "|", error.message));`,
      B('الشرط كود حقيقي ويعمل. إذا كتبت `order.id = 342` بعلامة واحدة، فأنت **غيّرت** الطلب، وكل طلب. وهذا خطأ جديد صنعه المنقّح، ولا أثر له في الملف.', 'The condition is real code, and it runs. If you write `order.id = 342` with a single sign, you **changed** the order, and every one of them. That is a new mistake, made by the debugger, and there is no trace of it in the file.'), { run: 'js' }),
    L(B('برامج Node وVS Code', 'Programs in Node and VS Code'),
      B('برنامج يعمل في الطرفية له المنقّح نفسه. اختر أسهل الأبواب:\n\n**1. من VS Code، وهو الأسهل.** افتح قائمة السهم بجانب زر الطرفية الجديدة، واختر **JavaScript Debug Terminal**. كل `node …` تكتبه فيها يقف عند نقاطك. والنقطة تضعها بضغطة يسار رقم السطر، أو بـ F9.\n\n**2. من المتصفح.** شغّل `node --inspect-brk report.mjs`. يتوقف عند أول سطر وينتظر. ثم افتح `chrome://inspect` في Chrome أو `edge://inspect` في Edge، واضغط inspect.\n\n| الخيار | ماذا يفعل |\n|---|---|\n| `--inspect` | يفتح باب المنقّح ويكمل العمل |\n| `--inspect-wait` | ينتظر حتى تتصل، ثم يعمل |\n| `--inspect-brk` | ينتظر، ثم يقف عند أول سطر |\n\nبرنامج قصير ينتهي قبل أن تفتح المتصفح، فاستخدم معه `--inspect-brk`.\n\n**3. من الطرفية وحدها:** `node inspect report.mjs`. رأيته في الدرس الثاني، وينفع على خادم بلا شاشة.\n\n**وشيء آخر يوفّر وقتك كل يوم:** `node --watch report.mjs`. يعيد التشغيل كلما حفظت الملف. ضع الطرفية بجانب المحرر، واحفظ، وانظر.\n\nوماذا عن الأداتين، الطباعة والمنقّح؟ كلتاهما. الطباعة حين تريد أن ترى **كل المرات** معاً، والمنقّح حين تريد أن ترى **كل شيء** في مرة واحدة.',
        'A program that runs in a terminal has the same debugger. Choose the easiest door:\n\n**1. From VS Code, and it is the easiest.** Open the list at the arrow next to the button for a new terminal, and choose **JavaScript Debug Terminal**. Each `node …` that you type there stops at your breakpoints. You set one with a click to the left of the line\'s number, or with F9.\n\n**2. From the browser.** Run `node --inspect-brk report.mjs`. It stops at the first line and waits. Then open `chrome://inspect` in Chrome or `edge://inspect` in Edge, and press inspect.\n\n| Option | What it does |\n|---|---|\n| `--inspect` | opens the door for a debugger, and goes on working |\n| `--inspect-wait` | waits until you connect, and then runs |\n| `--inspect-brk` | waits, and then stops at the first line |\n\nA short program is over before you have opened the browser, so use `--inspect-brk` with it.\n\n**3. From the terminal alone:** `node inspect report.mjs`. You saw it in the second lesson, and it helps on a server that has no screen.\n\n**And one more thing that saves you time every day:** `node --watch report.mjs`. It runs again each time you save the file. Put the terminal next to the editor, save, and look.\n\nSo which of the two, printing or the debugger? Both. Print when you want to see **all the times** together, and use the debugger when you want to see **everything** at one time.'),
      `import { readFileSync } from "node:fs";

const [, , name = "orders.txt"] = process.argv;
const lines = readFileSync(name, "utf8").trim().split("\\n");
let bags = 0;
for (const line of lines) {
  const [id, text] = line.split(",");
  bags += Number(text);
  if (Number.isNaN(bags)) {
    console.log(\`order \${id}: \${JSON.stringify(text)} is no number. A debugger line here would stop now.\`);
    break;
  }
}
console.log("bags:", bags);`,
      B('باب المنقّح يسمح لمن يصل إليه أن يشغّل أي كود على جهازك. يُفتح على جهازك فقط (`127.0.0.1`)، فاتركه هكذا. لا تكتب `--inspect=0.0.0.0` أبداً، ولا تترك `--inspect` في برنامج يعمل على خادم.', 'The debugger\'s door lets anyone who reaches it run any code on your computer. It opens for your own computer only (`127.0.0.1`), so leave it that way. Never write `--inspect=0.0.0.0`, and do not leave `--inspect` in a program that runs on a server.'), { node: 1, args: ['orders.txt'], files: { 'orders.txt': '7,2\n8,1\n9,two\n10,3\n' } })
  ],
  practice: [
    P('افتح F12 وشغّل المثال الأول. اقرأ `percent` في كل توقف، واضغط F8 بينها.', 'Open F12 and run the first example. Read `percent` at each stop, and press F8 in between.', 'ثلاثة توقفات: 0 ثم 10 ثم 10.', 'Three stops: 0, then 10, then 10.'),
    P('أصلح المثال الأول بنقل سطر واحد. أين تضع `let percent = 0`؟', 'Repair the first example by moving one line. Where do you put `let percent = 0`?', 'داخل الحلقة. والناتج يساوي المطلوب.', 'Inside the loop. And what you get is what is wanted.'),
    P('في التوقف الثاني من المثال الأول اضغط F11 حتى تدخل `priceOf`، ثم اقرأ `full` قبل سطرها وبعده.', 'At the second stop of the first example press F11 until you are in `priceOf`, and read `full` before its line and after it.', 'قبله: بلا قيمة. بعده: 276.', 'Before: no value. After: 276.'),
    P('في المثال الثالث قف داخل `money`، واضغط `lineFor` في Call Stack، واقرأ `fee`.', 'In the third example stop inside `money`, click `lineFor` in the Call Stack, and read `fee`.', '‏`undefined`، لأن المدينة `jed` بحروف صغيرة.', '`undefined`, because the city is `jed` in small letters.'),
    P('شغّل المثال الرابع مع تفعيل Pause on caught exceptions. عند أي طلب يقف أولاً؟', 'Run the fourth example with Pause on caught exceptions on. At which order does it stop first?', 'الطلب 78، ثم 342. أوقف المربع بعد ذلك.', 'Order 78, and then 342. Turn the box off afterwards.'),
    P('احفظ برنامجاً صغيراً على جهازك، وشغّله بـ `node --watch`، ثم غيّر فيه سطراً واحفظ.', 'Save a small program on your computer, run it with `node --watch`, and then change a line in it and save.', 'يعمل وحده مرة أخرى. للإيقاف Ctrl+C.', 'It runs again by itself. Ctrl+C stops it.')
  ],
  drills: [
    D(B('مجموع الرصيد خاطئ من الفرع الثاني. قف داخل الحلقة وراقب `sum`، ثم أصلح: مجموع كل فرع وحده.', 'The sums are wrong from the second branch on. Stop inside the loop and watch `sum`, then repair it: the sum of each branch alone.'),
      `function sums(branches) {
  const out = {};
  let sum = 0;
  for (const [name, days] of Object.entries(branches)) {
    for (const day of days) sum += day;
    out[name] = sum;
  }
  return out;
}`,
      { test: `expect(sums({ Olaya: [1, 2], Malqa: [10] }), { Olaya: 3, Malqa: 10 }, 'two branches')
expect(sums({ Olaya: [], Airport: [5, 5], Malqa: [1] }), { Olaya: 0, Airport: 10, Malqa: 1 }, 'one is empty')` },
      [B('ما قيمة `sum` عند بداية الفرع الثاني؟', 'What is `sum` when the second branch begins?'), B('انقل `let sum = 0` إلى داخل الحلقة الأولى.', 'Move `let sum = 0` into the first loop.')],
      `function sums(branches) {
  const out = {};
  for (const [name, days] of Object.entries(branches)) {
    let sum = 0;
    for (const day of days) sum += day;
    out[name] = sum;
  }
  return out;
}`),
    D(B('الدالة تفقد آخر يوم دائماً. راقب `i` في آخر دورة، وأصلح: متوسط كل الأيام، و0 لقائمة فارغة.', 'The function always loses the last day. Watch `i` in the last round, and repair it: the average of all the days, and 0 for an empty list.'),
      `function average(days) {
  let sum = 0;
  for (let i = 0; i < days.length - 1; i++) {
    sum += days[i];
  }
  return sum / days.length;
}`,
      { test: `expect(average([10, 20, 30]), 20, 'three days')
expect(average([8]), 8, 'one day')
expect(average([]), 0, 'no days')` },
      [B('عند أي `i` تقف الحلقة؟ وما آخر مكان في القائمة؟', 'At which `i` does the loop end? And what is the last place of the list?'), B('‏`i < days.length`، وقبل القسمة اسأل عن الطول صفر.', '`i < days.length`, and before you divide ask about the length zero.')],
      `function average(days) {
  if (days.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < days.length; i++) {
    sum += days[i];
  }
  return sum / days.length;
}`),
    D(B('الفساد يظهر في `label`، والسبب أعلى منها. أصلح **دالة واحدة** حتى يُعرف الفرع مهما كانت حروفه.', 'The damage shows in `label`, and the reason is higher up. Repair **one function**, so that a branch is known whatever its letters look like.'),
      `const names = { olaya: 'Olaya', malqa: 'Malqa' };
function find(code) {
  return names[code];
}
function label(code, total) {
  return find(code).toUpperCase() + ': ' + total;
}`,
      { test: `expect(label('olaya', 5), 'OLAYA: 5', 'small letters')
expect(label('Malqa', 7), 'MALQA: 7', 'a capital letter')
expect(label(' OLAYA ', 1), 'OLAYA: 1', 'spaces around it')
expect(find('Malqa'), 'Malqa', 'find itself is repaired')` },
      [B('اصعد درجة: ماذا أعادت `find`؟', 'Climb one step: what did `find` give back?'), B('نظّف `code` قبل البحث: `trim` ثم `toLowerCase`.', 'Clean `code` before the look-up: `trim`, and then `toLowerCase`.')],
      `const names = { olaya: 'Olaya', malqa: 'Malqa' };
function find(code) {
  return names[code.trim().toLowerCase()];
}
function label(code, total) {
  return find(code).toUpperCase() + ': ' + total;
}`),
    M(B('شغّل `report.mjs` بحيث ينتظر المنقّح ويقف عند أول سطر.', 'Run `report.mjs` so that it waits for a debugger and stops at the first line.'), ['node --inspect-brk report.mjs', 'node --inspect-brk=9229 report.mjs', 'node --inspect-brk ./report.mjs'],
      [B('الخيار يبدأ بـ `--inspect`.', 'The option begins with `--inspect`.'), B('‏`brk` اختصار break، ويأتي قبل اسم الملف.', '`brk` is short for break, and it stands before the file\'s name.')], `Debugger listening on ws://127.0.0.1:9229/220b6b18-666e-4aae-8b48-49b139eaf5f7
For help, see: https://nodejs.org/learn/getting-started/debugging`),
    M(B('شغّل `report.mjs` بحيث يعمل من جديد كلما حفظت الملف.', 'Run `report.mjs` so that it runs again each time you save the file.'), ['node --watch report.mjs', 'node --watch ./report.mjs'],
      [B('الكلمة تعني «راقب».', 'The word means to keep looking at something.'), B('الخيار قبل اسم الملف.', 'The option stands before the file\'s name.')], `Completed running 'report.mjs'. Waiting for file changes before restarting...`)
  ],
  code: [
    C(B('بطاقة المفاتيح: ضعها بجانب الشاشة', 'A card of the keys: put it next to your screen'), `                        Chrome / Edge     VS Code
open the tools          F12               the bug icon at the side
breakpoint              click the number  F9, or click left of the number
go on                   F8                F5
over this line          F10               F10
into the function       F11               F11
out of the function     Shift+F11         Shift+F11
with a condition        right click       right click
print, do not stop      right click: logpoint (both)

in the code:            debugger;
                        if (order.id === 342) debugger;
in the terminal:        node --watch report.mjs
                        node --inspect-brk report.mjs
                        node inspect report.mjs     (cont, next, step, out, exec x, .exit)

BEFORE YOU SAVE:        search for  debugger  and  // DEBUG`, { show: 1, lang: 'text' })
  ],
  words: [
    W('breakpoint', 'نقطة توقف', 'a place where the program stops so that you can look', 'Set a breakpoint inside the loop.'),
    W('pause', 'أوقف مؤقتاً', 'to stop for a time', 'Pause on caught exceptions.'),
    W('resume', 'أكمل بعد توقف', 'to go on after a stop', 'Press F8 to resume.'),
    W('step over', 'نفّذ السطر دون دخول دوالّه', 'to run a line without going into its functions', 'Step over the functions that you trust.'),
    W('inspect', 'فحص من الداخل', 'to look at something closely', 'Inspect the value at each stop.'),
    W('watch', 'راقب', 'to keep looking at something', 'Watch the sum while you step.')
  ],
  read: [
    R('Chrome DevTools: debug JavaScript', 'https://developer.chrome.com/docs/devtools/javascript', 'درس رسمي بالصور على صفحة صغيرة فيها خطأ. طبّقه مرة كاملة.', 'An official lesson with pictures, on a small page that has a mistake. Do it once from start to end.'),
    R('javascript.info: Debugging in the browser', 'https://javascript.info/debugging-chrome', 'الأزرار كلها والمكدس والنطاق، بصور واضحة.', 'All the buttons, the stack and the scope, with clear pictures.')
  ],
  challenge: B('خذ مشروع الأسبوع السابع (تقرير الشهر)، وضع فيه خطأ واحداً بيدك: غيّر `+=` إلى `=`. اعثر عليه بالمنقّح **دون أي** `console.log`: نقطة بشرط، وخطوات، ومراقبة. ثم اعثر عليه مرة أخرى بالطباعة وحدها. أيهما كان أسرع هنا، ولماذا؟',
        'Take the project of week 7 (the month\'s report) and put one mistake into it with your own hands: change a `+=` to `=`. Find it with the debugger and **without any** `console.log`: a breakpoint with a condition, steps, and a watch. Then find it again by printing alone. Which one was faster here, and why?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet percent = 0;\nconst seen = [];\nfor (const bags of [1, 3, 1]) {\n  if (bags >= 3) percent = 10;\n  seen.push(percent);\n}\nconsole.log(seen.join(" "));\n```', 'What does this code print?\n\n```js\nlet percent = 0;\nconst seen = [];\nfor (const bags of [1, 3, 1]) {\n  if (bags >= 3) percent = 10;\n  seen.push(percent);\n}\nconsole.log(seen.join(" "));\n```'), ['0 10 10'], B('لا أحد يعيد `percent` إلى الصفر، فيبقى الخصم لمن بعده.', 'Nobody puts `percent` back to zero, so the next one keeps the discount.'), {}),
    T(B('أي كلمة تكتبها في سطر ليتوقف البرنامج عنده إذا كانت الأدوات مفتوحة؟', 'Which word do you write on a line, so that the program stops there when the tools are open?'), ['debugger', 'debugger;'], B('وإذا كانت الأدوات مغلقة مرّ عليها كأنها غير موجودة.', 'And with the tools closed it goes past, as if nothing was there.'), {}),
    T(B('أي مفتاح في المتصفح يكمل حتى نقطة التوقف التالية؟', 'Which key in the browser goes on to the next breakpoint?'), ['F8', 'f8'], B('‏F8 تكمل، وF10 فوق السطر، وF11 إلى داخل الدالة.', 'F8 goes on, F10 goes over the line, and F11 goes into the function.'), {}),
    Q(B('السطر الملوّن `const full = bags * price;` و`full` بلا قيمة. لماذا؟', 'The coloured line is `const full = bags * price;`, and `full` has no value. Why?'), [
      B('السطر لم يعمل بعد', 'the line has not run yet'),
      B('‏`bags` ليست رقماً', '`bags` is not a number'),
      B('المنقّح لا يرى `const`', 'the debugger can not see a `const`'),
      B('الدالة أعادت قبل الحساب', 'the function returned before it')
    ], B('يقف **قبل** السطر. اضغط F10 مرة واحدة وانظر من جديد.', 'It stops **before** the line. Press F10 once and look again.')),
    Q(B('في السطر `Math.round(total)` وأنت تثق بها. ما الأنسب؟', 'The line has `Math.round(total)`, and you trust it. What fits best?'), [
      B('فوقها: F10', 'over it: F10'),
      B('إلى داخلها: F11', 'into it: F11'),
      B('إلى خارجها: Shift+F11', 'out of it: Shift+F11'),
      B('إعادة تحميل الصفحة', 'load the page again')
    ], B('تنفّذ السطر كله وتقف عند التالي، دون دخول ما لا تشك فيه.', 'It runs the whole line and stops at the next one, and does not go into what you do not doubt.')),
    Q(B('وقفت في `money` و`amount` هي `NaN` منذ وصلت. إلى أين تنظر؟', 'You are stopped in `money`, and `amount` is `NaN` from the moment it came. Where do you look?'), [
      B('إلى الدالة التي نادتها', 'at the function that called it'),
      B('إلى السطر التالي في `money`', 'at the next line in `money`'),
      B('إلى قسم Global في النطاق', 'at the Global part of the scope'),
      B('إلى آخر سطر في الملف', 'at the last line of the file')
    ], B('القيمة وصلت فاسدة، فاصعد درجة في Call Stack واسأل من أين جاءت.', 'The value was bad when it came, so climb one step in the Call Stack and ask where it is from.')),
    Q(B('الحلقة تمر على 500 طلب، وتشك في الطلب 342 وحده. ماذا تضع؟', 'The loop goes over 500 orders, and you doubt only order 342. What do you set?'), [
      B('نقطة بشرط `order.id === 342`', 'a breakpoint with `order.id === 342`'),
      B('نقطة عادية، وF8 حتى يأتي', 'a plain breakpoint, and F8 until it comes'),
      B('نقطة بشرط `order.id = 342`', 'a breakpoint with `order.id = 342`'),
      B('نقطة على السطر الأول من الملف', 'a breakpoint on the file\'s first line')
    ], B('علامة واحدة `=` في الشرط تغيّر كل الطلبات بدل أن تسأل عنها.', 'A single `=` in the condition changes every order, and does not ask about it.')),
    Q(B('البرنامج يعدّ 498 من 500 بلا أي شكوى، وفي الكود `catch` كثيرة. ما أسرع طريق؟', 'The program counts 498 of 500 without a complaint, and the code has many a `catch`. What is the fastest way?'), [
      B('Pause on caught exceptions', 'Pause on caught exceptions'),
      B('Pause on uncaught exceptions', 'Pause on uncaught exceptions'),
      B('F10 من أول البرنامج', 'F10 from the start of the program'),
      B('حذف كل `catch` في المشروع', 'remove every `catch` of the project')
    ], B('الخطأ وقع وأُمسك وابتُلع. هذا المربع يقف في لحظته.', 'The error happened, was caught, and was swallowed. This box stops at that moment.')),
    O(B('الفساد ظهر في آخر التقرير. رتّب البحث بالمنقّح:', 'The damage shows at the end of the report. Put the search with the debugger in order.'), [
      B('ضع نقطة توقف حيث ظهر', 'set a breakpoint where it shows'),
      B('شغّل حتى يتوقف', 'run until it stops'),
      B('اقرأ القيم حوله', 'read the values around it'),
      B('اصعد في المكدس حتى قيمة سليمة', 'climb the stack up to a good value'),
      B('أصلح وأزل نقاط التوقف', 'repair, and take the breakpoints away')
    ], B('من العرض إلى السبب، لا من أول سطر في البرنامج.', 'You go from the symptom to the reason, and not from the first line of the program.'))
  ]
};
