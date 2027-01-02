// JavaScript week 13, day 1 — one thing at a time: why waiting is not working, the queue and “after 0”, why try does not catch what happens later, the answer that comes to a function, and repeating without piling up.
// Checked 2027-01-02 in Node 24 and Edge.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الانتظار ليس عملاً', 'Waiting is not working'),
  goal: B('تفهم كيف تنتظر JavaScript عشرة أشياء ويدها فارغة، ولماذا لا يعني «بعد صفر» الآن، ولماذا لا تلتقط `try` خطأً يأتي لاحقاً، وكيف تكرر سؤالاً كل دقيقة دون أن يتراكم.',
        'You understand how JavaScript waits for ten things with an empty hand, why “after 0” is not now, why a `try` does not catch an error that comes later, and how to repeat a question every minute without it piling up.'),
  learn: [
    L(B('شيء واحد في كل لحظة', 'One thing at a time'),
      B('في المقهى باريستا واحد. طلبت ريم قهوة مقطرة، وهي تحتاج إلى أربع دقائق. لو وقف ينظر إلى القمع أربع دقائق لوقف معه الطابور كله. لكنه يصب الماء، **ويضبط منبهاً**، ويأخذ طلب فهد. حين يرن المنبه يعود إلى قهوة ريم.\n\nهكذا تعمل JavaScript. عندها يد واحدة، تسمى **الخيط** (thread)، تنفّذ سطراً بعد سطر. والانتظار ليس عملاً، فلا تفعله هي: تسلّمه للمتصفح أو لـNode، وتكمل.\n\n```js\nsetTimeout(() => console.log("the cup is ready"), 240000);   // set the alarm\nconsole.log("next, please");                                  // and go on, at once\n```\n\n| | من يفعله؟ | هل يقف الباقي؟ |\n|---|---|---|\n| حساب، حلقة، رسم قائمة | الخيط نفسه | **نعم**، حتى ينتهي |\n| مؤقت، رد من الشبكة، قراءة ملف كبير | المتصفح أو Node | لا |\n\n**وماذا يعني هذا في صفحة؟** الخيط نفسه يشغّل كودك، ويرسم الشاشة، ويسمع الضغط. حلقة تحسب ثلاث ثوانٍ تجمّد كل شيء: لا زر يعمل، ولا كلمة تُحدَّد. والزائر يظن أن الصفحة ماتت.\n\n**وفي خادم أسوأ:** التجمد يصيب **كل** العملاء في اللحظة نفسها، لا من طلب الحساب وحده.\n\nالكود الذي ينتظر مكانه يسمى متزامناً (synchronous)، والذي يضبط المنبه ويكمل يسمى غير متزامن (asynchronous).',
        'There is one barista in the coffee shop. Reem ordered a filter coffee, and that takes four minutes. Somebody who stood there and looked at the filter for four minutes would stop the whole line. So the barista pours the water, **sets an alarm**, and takes Fahad\'s order. When the alarm rings, it is time for Reem\'s coffee again.\n\nThis is how JavaScript works. It has one hand, called the **thread**, which does one line after the other. And waiting is no work, so it does not do that itself: it gives it to the browser or to Node, and goes on.\n\n```js\nsetTimeout(() => console.log("the cup is ready"), 240000);   // set the alarm\nconsole.log("next, please");                                  // and go on, at once\n```\n\n| | Who does it? | Does the rest stop? |\n|---|---|---|\n| a calculation, a loop, drawing a list | the thread itself | **yes**, until it is done |\n| a timer, an answer from the network, reading a large file | the browser or Node | no |\n\n**And what does that mean in a page?** The same thread runs your code, draws the screen and hears the presses. A loop that counts for three seconds freezes everything: no button works, and no word can be selected. The visitor thinks that the page is dead.\n\n**And in a server it is worse:** the freeze hits **all** the customers at that moment, and not only the one who asked for the calculation.\n\nCode that waits where it is is called synchronous. Code that sets the alarm and goes on is called asynchronous.'),
      `console.log("1. Reem orders a filter coffee");
setTimeout(() => console.log("4. Reem's cup is ready"), 40);
console.log("2. Fahad orders an espresso");
setTimeout(() => console.log("3. Fahad's cup is ready"), 15);
console.log("   (both are waiting, and the barista is free)");`,
      B('مئة ألف صف تُرتَّب عند كل حرف يُكتب: المتصفح سريع، لكن الحروف تظهر متأخرة. العمل الثقيل يُقسم أو يُنقل إلى الخادم. ولا ينقذك `setTimeout`: هو يؤخر العمل ولا يخففه.', 'A hundred thousand rows are sorted at each letter: the browser is fast, and still the letters show late. Heavy work is cut into parts or moved to the server. And `setTimeout` does not save you: it makes the work later, and not lighter.'), { run: 'js' }),
    L(B('«بعد صفر» ليس الآن', '“After 0” is not now'),
      B('```js\nsetTimeout(() => console.log("B"), 0);\nconsole.log("A");\n```\n\nيطبع `A` ثم `B`. طلبت صفراً، فلماذا انتظر؟\n\nلأن الدوال التي حان وقتها **تقف في طابور**. والخيط لا ينظر إلى الطابور إلا حين تفرغ يده: حين ينتهي الكود الذي يعمل الآن **كله**، حتى آخر سطر. ثم يأخذ التالي وينهيه كله، ثم التالي. هذه الدورة اسمها event loop.\n\n```text\nrunning now:   [ your whole script ........ ]\nthe queue:                                    [ press ] [ timer B ] [ answer ]\n                                              ▲ one after the other, each to its end\n```\n\nمن هذا تخرج ثلاث نتائج:\n\n1. **الرقم هو أقل مدة، لا موعد مضبوط.** طلبت 10 والخيط مشغول 50؟ تأتي بعد 50.\n2. **لا أحد يقاطعك.** بين سطرين من دالتك لا يتسلل شيء. ما دمت في الدالة فلن تتغير السلة تحت يدك.\n3. **الشاشة تُرسم بين مهمة وأخرى.** إن كتبت «يُحسب…» ثم بدأت حساباً طويلاً في الدالة نفسها، فلن يرى أحد هذه الكلمة أبداً.\n\nولعلاج الثالثة أعطِ الشاشة فرصة:\n\n```js\nstatus.textContent = "Working…";\nsetTimeout(longWork, 50);        // the screen is drawn first, and then the work\n```\n\nستسمع عن طابور ثانٍ أسرع، للوعود. نراه غداً.',
        '```js\nsetTimeout(() => console.log("B"), 0);\nconsole.log("A");\n```\n\nIt prints `A` and then `B`. You asked for zero, so why did it wait?\n\nBecause functions whose time has come **stand in a queue**. And the thread looks at the queue only when its hand is free: when the code that runs now has ended, **all of it**, to the last line. Then it takes the next one and finishes it, and then the next. This circle is called the event loop.\n\n```text\nrunning now:   [ your whole script ........ ]\nthe queue:                                    [ press ] [ timer B ] [ answer ]\n                                              ▲ one after the other, each to its end\n```\n\nThree things follow from that:\n\n1. **The number is the least time, and no exact appointment.** You asked for 10 and the thread is busy for 50? It comes after 50.\n2. **Nobody interrupts you.** Nothing gets in between two lines of your function. As long as you are in it, the basket does not change under your hand.\n3. **The screen is drawn between one job and the next.** If you write “Working…” and then start a long calculation in the same function, nobody ever sees that word.\n\nTo cure the third, give the screen a chance:\n\n```js\nstatus.textContent = "Working…";\nsetTimeout(longWork, 50);        // the screen is drawn first, and then the work\n```\n\nYou will hear of a second queue that is faster, for promises. We see it tomorrow.'),
      `const start = Date.now(), since = () => Date.now() - start;
setTimeout(() => console.log("asked for 10, and waited for the busy hand:", since() >= 50), 10);
setTimeout(() => console.log("asked for 0, and still not first"), 0);

while (since() < 50) { /* busy: nothing else can run */ }
console.log("the script is done, and only now the queue begins");`,
      B('‏`setTimeout(save, 0)` «لإصلاح» شيء يعمل أحياناً: أنت تراهن على ترتيب لا تفهمه. ابحث عما ينتظره `save` فعلاً، وشغّله بعده.', 'A `setTimeout(save, 0)` to “repair” something that works now and then: you bet on an order that you do not understand. Find out what `save` really waits for, and run it after that.'), { run: 'js' }),
    L(B('‏`try` لا يلتقط ما يحدث لاحقاً', '`try` does not catch what happens later'),
      B('وعدتك في الأسبوع الثامن بهذا. انظر:\n\n```js\ntry {\n  setTimeout(() => JSON.parse("{oops"), 100);\n  console.log("all is well");\n} catch (error) {\n  console.log("caught");           // never\n}\n```\n\nيطبع `all is well`، وبعد عُشر ثانية يأتي خطأ أحمر لم يلتقطه أحد. وفي Node **يتوقف البرنامج كله**.\n\nالسبب واضح الآن. ‏`try` تحرس ما يعمل بين قوسيها **وقت مروره**. ضبطتَ المنبه، وخرجت من `try`، وانتهت الحراسة. بعد مئة جزء يشغّل الطابور دالتك، ولا أحد حولها.\n\n**ضع الحراسة حيث يقع الخطأ:** في الداخل.\n\n```js\nsetTimeout(() => {\n  try { use(JSON.parse(text)); }\n  catch (error) { report(error); }\n}, 100);\n```\n\n**وللسبب نفسه لا تفيد `return`:**\n\n```js\nfunction price(id) {\n  setTimeout(() => { return 25; }, 100);      // to whom?\n}\nconsole.log(price("house"));                   // undefined\n```\n\nمن نادى `price` رحل منذ مئة جزء. والـ25 تعود إلى المؤقت، فيرميها.\n\nإذن كيف يصل الجواب، وكيف يصل الخطأ؟ هذا سؤال الأسبوع كله. وله ثلاثة أجوبة بترتيب عمرها: دالة تُنادى (الدرس التالي)، ووعد (غداً)، و`await` (بعد غد).',
        'I promised you this in week eight. Look:\n\n```js\ntry {\n  setTimeout(() => JSON.parse("{oops"), 100);\n  console.log("all is well");\n} catch (error) {\n  console.log("caught");           // never\n}\n```\n\nIt prints `all is well`, and a tenth of a second later there is a red error that nobody caught. And in Node **the whole program stops**.\n\nThe reason is clear now. A `try` guards what runs between its braces **while it passes through**. You set the alarm, you left the `try`, and the guard went home. A hundred milliseconds later the queue runs your function, and nobody is around it.\n\n**Put the guard where the error happens:** inside.\n\n```js\nsetTimeout(() => {\n  try { use(JSON.parse(text)); }\n  catch (error) { report(error); }\n}, 100);\n```\n\n**And for the same reason a `return` does not help:**\n\n```js\nfunction price(id) {\n  setTimeout(() => { return 25; }, 100);      // to whom?\n}\nconsole.log(price("house"));                   // undefined\n```\n\nThose who called `price` left a hundred milliseconds ago. The 25 goes back to the timer, and the timer throws it away.\n\nSo how does the answer arrive, and how does the error? That is the question of this whole week. It has three answers, from the oldest to the newest: a function that is called (the next lesson), a promise (tomorrow), and `await` (the day after).'),
      `function readLater(text, done) {
  setTimeout(() => {
    try { done(null, JSON.parse(text)); }       // the guard is inside
    catch (error) { done(error); }
  }, 10);
}

try {
  readLater('{"bags": 2}', (error, order) => console.log(error ? "bad text" : \`\${order.bags} bags\`));
  readLater("{oops", (error, order) => console.log(error ? \`bad text: \${error.name}\` : \`\${order.bags} bags\`));
  console.log("the outer try is over already");
} catch { console.log("never printed"); }`,
      B('‏`try` كبيرة حول البرنامج كله تعطيك شعوراً بالأمان، ولا تلتقط أي مؤقت ولا أي ضغطة. كل دالة تُنادى لاحقاً تحتاج إلى حراستها.', 'One large `try` around the whole program feels safe, and catches no timer and no press. Each function that is called later needs its own guard.'), { run: 'js' }),
    L(B('الجواب يأتي إلى دالة', 'The answer comes to a function'),
      B('أقدم طريقة، وما زالت في كل مكان: أعطِ العملية دالة، وهي تناديها حين تعرف. استعملتها في الأسبوع الماضي مع `sendOrder(order, done)`.\n\nوالاتفاق القديم في Node أن **الخطأ أولاً**:\n\n```js\ngetPrice("house", (error, price) => {\n  if (error) return report(error);\n  show(price);\n});\n```\n\n`error` إما `null` أو خطأ. افحصها في أول سطر، دائماً.\n\n**ولخطوة واحدة هذا جيد. فكيف لثلاث؟** العميل، ثم طلباته، ثم إرسال التقرير:\n\n```js\ngetCustomer(7, (error, customer) => {\n  if (error) return report(error);\n  getOrders(customer.id, (error, orders) => {\n    if (error) return report(error);\n    sendReport(orders, error => {\n      if (error) return report(error);\n      console.log("sent");\n    });\n  });\n});\n```\n\nالكود يمشي إلى اليمين، ومعالجة الخطأ مكررة ثلاث مرات. سموه «هرم الهلاك». انسَ سطراً واحداً من الثلاثة، ويختفي الخطأ بلا كلمة.\n\n**وفيه سؤالان بلا جواب:**\n\n- هل تُنادى الدالة **مرة واحدة**؟ مكتبة فيها خطأ تناديها مرتين، فيُرسل تقريران.\n- كيف أطلب خمسة أشياء معاً، وأعرف متى وصلت **كلها**؟ ستعدّها بيدك.\n\nالوعود صُنعت لهذه الثلاثة: التداخل، والخطأ المنسي، والعدّ. لكن ستقابل الدوال المناداة دائماً: كل `addEventListener` واحدة منها، وهناك هي الأنسب، فالضغطة تحدث مرات كثيرة.',
        'The oldest way, and it is still everywhere: give the operation a function, and it calls that when it knows. You used it last week, with `sendOrder(order, done)`.\n\nAnd the old agreement in Node is that **the error comes first**:\n\n```js\ngetPrice("house", (error, price) => {\n  if (error) return report(error);\n  show(price);\n});\n```\n\n`error` is either `null` or an error. Look at it in the first line, always.\n\n**For one step this is fine. And for three?** The customer, then the orders, then the sending of a report:\n\n```js\ngetCustomer(7, (error, customer) => {\n  if (error) return report(error);\n  getOrders(customer.id, (error, orders) => {\n    if (error) return report(error);\n    sendReport(orders, error => {\n      if (error) return report(error);\n      console.log("sent");\n    });\n  });\n});\n```\n\nThe code walks to the right, and the care for errors is there three times. People call it the “pyramid of doom”. Forget one of those three lines, and an error is gone without a word.\n\n**And two questions stay open:**\n\n- Is the function called **just once**? A library with a mistake calls it twice, and two reports are sent.\n- How do I ask for five things together, and know when they have **all** arrived? You will have to count them by hand.\n\nPromises were made for these three: the nesting, the forgotten error, and the counting. But you will always meet functions that are called: each `addEventListener` is one, and there they fit best, as a press happens many times.'),
      `const wait = (ms, fn) => setTimeout(fn, ms);
const getCustomer = (id, done) => wait(5, () => id === 7 ? done(null, { id, name: "Reem" }) : done(new Error(\`no customer \${id}\`)));
const getOrders = (id, done) => wait(5, () => done(null, [{ id: 1042, total: 197 }, { id: 1057, total: 92 }]));

function report(id, done) {
  getCustomer(id, (error, customer) => {
    if (error) return done(error);
    getOrders(customer.id, (error, orders) => {
      if (error) return done(error);
      done(null, \`\${customer.name}: \${orders.length} orders, \${orders.reduce((s, o) => s + o.total, 0)} SAR\`);
    });
  });
}
report(7, (error, text) => console.log(error?.message ?? text));
report(8, (error, text) => console.log(error?.message ?? text));`,
      B('دالة تجيب **فوراً** حيناً (من الذاكرة) **ولاحقاً** حيناً (من الشبكة) تصنع أخطاء لا تتكرر: الأسطر التي بعد النداء تعمل قبل الجواب أو بعده. اختر واحدة، وهي «لاحقاً دائماً».', 'A function that sometimes answers **at once** (from memory) and sometimes **later** (from the network) makes mistakes that cannot be repeated: the lines after the call run before the answer, or after it. Choose one of them: always later.'), { run: 'js' }),
    L(B('التكرار كل دقيقة', 'Again, every minute'),
      B('اللوحة تسأل عن طلبات جديدة كل خمس ثوانٍ. هناك أداة جاهزة:\n\n```js\nconst timer = setInterval(check, 5000);\nclearInterval(timer);                     // stop\n```\n\nوفيها مشكلة لا تظهر على جهازك. السؤال يحتاج إلى عُشر ثانية عندك. وفي يوم بطيء يحتاج إلى ثماني ثوانٍ. ‏`setInterval` لا تنتظر: ترسل الثاني قبل أن يعود الأول، ثم الثالث… والخادم البطيء يزداد بطئاً.\n\n**الأسلم أن تحجز الموعد التالي بعد أن ينتهي هذا:**\n\n```js\nfunction loop() {\n  check(error => {\n    if (error) console.warn(error.message);     // one bad answer does not stop the loop\n    timer = setTimeout(loop, 5000);              // five seconds after the END\n  });\n}\nloop();\n```\n\nلا يوجد سؤالان معاً أبداً. والسطر الذي يحجز الموعد يعمل مع الخطأ أيضاً، وإلا توقفت اللوحة عند أول عطل بلا كلمة.\n\n**ثلاثة أشياء تعرفها عن المؤقتات:**\n\n- **النافذة المخفية تُبطأ.** المتصفح لا يشغّل مؤقتاتها أكثر من مرة في الثانية، وChrome قد ينزل إلى مرة في الدقيقة بعد حين. لا تَعُدّ الوقت بعدد المرات: `seconds += 1` تتأخر. احسبه من الساعة: `Date.now() - start`.\n- **أوقف ما بدأته.** مؤقت لشاشة أُغلقت يعمل إلى الأبد.\n- **في Node المؤقت يُبقي البرنامج حياً.** برنامج لا ينتهي فيه غالباً `setInterval` لم يوقفها أحد.\n\n**ومهمة كل صباح الثامنة؟** لا تكتبها بمؤقت. جهاز يُعاد تشغيله ينساها. لهذا وُجد Schedule Trigger في n8n.',
        'The board asks for new orders every five seconds. There is a tool for that:\n\n```js\nconst timer = setInterval(check, 5000);\nclearInterval(timer);                     // stop\n```\n\nAnd it has a problem that you do not see on your own computer. There the question takes a tenth of a second. On a slow day it takes eight seconds. `setInterval` does not wait: it sends the second before the first has come back, and then the third… And the slow server gets slower still.\n\n**It is safer to make the next appointment when this one has ended:**\n\n```js\nfunction loop() {\n  check(error => {\n    if (error) console.warn(error.message);     // one bad answer does not stop the loop\n    timer = setTimeout(loop, 5000);              // five seconds after the END\n  });\n}\nloop();\n```\n\nThere are never two questions at once. And the line that makes the appointment runs after an error too, or the board would stop at the first failure without a word.\n\n**Three things to know about timers:**\n\n- **A hidden tab is slowed down.** The browser runs its timers no more than once in a second, and Chrome may go down to once in a minute after a while. Do not count time by the number of calls: `seconds += 1` runs late. Work it out from the clock: `Date.now() - start`.\n- **Stop what you started.** A timer for a screen that was closed runs forever.\n- **In Node a timer keeps the program alive.** A program that does not end mostly has a `setInterval` that nobody stopped.\n\n**And a job for eight o\'clock each morning?** Do not write it with a timer. A computer that starts again forgets it. The Schedule Trigger of n8n is there for that.'),
      `let asked = 0;
function check(done) {                        // stands in for a server; the second answer fails
  asked += 1;
  const n = asked;
  setTimeout(() => done(n === 2 ? new Error("no answer") : null, n), 8);
}

function loop() {
  check((error, n) => {
    console.log(error ? \`question \${asked}: \${error.message}, going on\` : \`question \${n}: fine\`);
    if (asked < 4) setTimeout(loop, 5);       // after the end, and after an error too
    else console.log("stopped");
  });
}
loop();`,
      B('‏`setInterval` داخل `render()`: كل رسمة تبدأ مؤقتاً جديداً، وبعد ساعة تسأل الصفحة الخادم مئات المرات في الثانية. ابدأه مرة واحدة، واحفظ رقمه لتوقفه.', 'A `setInterval` in `render()`: each drawing starts one more timer, and after an hour the page asks the server hundreds of times in a second. Start it once, and keep its number so that you can stop it.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اجعل مدة ريم 10 ومدة فهد 30. ما الذي تغيّر، وما الذي بقي أولاً؟', 'In the first example make it 10 for Reem and 30 for Fahad. What changed, and what stayed first?', 'كوب ريم جاء قبل كوب فهد، والأسطر الثلاثة المباشرة بقيت قبلهما.', 'Reem\'s cup came before Fahad\'s, and the three direct lines stayed before both.'),
    P('افتح كونسول أي صفحة واكتب `const s = Date.now(); while (Date.now() - s < 5000) {}`. جرّب فوراً أن تحدد كلمة أو تضغط رابطاً.', 'Open the console of any page and write `const s = Date.now(); while (Date.now() - s < 5000) {}`. At once try to select a word or press a link.', 'لا شيء يستجيب خمس ثوانٍ، ثم تحدث كل الضغطات معاً.', 'Nothing answers for five seconds, and then all your presses happen together.'),
    P('في المثال الثاني أضف في أول السكربت مؤقتاً بـ5 يطبع `five`. خمّن مكانه قبل أن تشغّل.', 'In the second example add a timer of 5 at the start of the script that prints `five`. Guess its place before you run it.', 'بين الصفر والعشرة. كل المواعيد فاتت، ويُبدأ بأقدمها.', 'Between the 0 and the 10. All the times have passed, and the oldest goes first.'),
    P('احفظ في `later.js` سطر `setTimeout(() => JSON.parse("{oops"), 100)` داخل `try` وشغّله بـNode. ثم اكتب `echo $?` (أو `$LASTEXITCODE` في PowerShell).', 'Save in `later.js` the line `setTimeout(() => JSON.parse("{oops"), 100)` inside a `try`, and run it with Node. Then write `echo $?` (or `$LASTEXITCODE` in PowerShell).', 'خطأ أحمر، والرقم 1: توقف البرنامج مع وجود `catch`.', 'A red error, and the number 1: the program stopped in spite of the `catch`.'),
    P('في مثال التقرير احذف أول `if (error) return done(error);`، وشغّله. ماذا حدث للعميل 8؟', 'In the example of the report take the first `if (error) return done(error);` away and run it. What happened to customer 8?', 'خطأ عن قراءة `id` من `undefined`، بعيد عن السبب الحقيقي.', 'An error about reading `id` of `undefined`, far from the real reason.'),
    P('في المثال الأخير انقل سطر `setTimeout(loop, 5)` إلى داخل شرط «لا خطأ». كم سؤالاً أُرسل؟', 'In the last example move the line `setTimeout(loop, 5)` into a condition of “no error”. How many questions were sent?', 'اثنان فقط: توقفت الدورة عند أول خطأ بلا كلمة.', 'Only two: the loop stopped at the first error, without a word.')
  ],
  drills: [
    D(B('رتّب الطباعة **دون أن تنقل أي سطر**: غيّر الأرقام الثلاثة فقط ليظهر `grind` ثم `pour` ثم `serve`، وكلها بعد `start`.', 'Put the printing in order **without moving any line**: change only the three numbers, so that `grind` comes first, then `pour`, then `serve`, and all after `start`.'),
      `setTimeout(() => console.log("serve"), 10);
setTimeout(() => console.log("grind"), 20);
setTimeout(() => console.log("pour"), 30);
console.log("start");
await new Promise(done => setTimeout(done, 100));   // keeps the page waiting for the three`,
      { out: `start
grind
pour
serve` },
      [B('الأصغر يأتي أولاً. و`start` لا تحتاج إلى شيء.', 'The smallest comes first. And `start` needs nothing.'), B('اترك بين الأرقام مسافة 10 على الأقل.', 'Leave at least 10 between the numbers.')],
      `setTimeout(() => console.log("serve"), 50);
setTimeout(() => console.log("grind"), 10);
setTimeout(() => console.log("pour"), 30);
console.log("start");
await new Promise(done => setTimeout(done, 100));   // keeps the page waiting for the three`),
    D(B('اكتب `readLater(text, done)`: تقرأ النص كـJSON **بعد قليل** (`setTimeout` بصفر)، ثم تنادي `done(null, value)` أو `done(error)`. ولا يخرج منها أي خطأ.', 'Write `readLater(text, done)`: it reads the text as JSON **a little later** (a `setTimeout` of 0), and then calls `done(null, value)` or `done(error)`. No error gets out of it.'),
      `function readLater(text, done) {
  try {
    done(null, JSON.parse(text));
  } catch (error) {
    done(error);
  }
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const got = []
readLater('{"bags": 2}', (e, v) => got.push(['good', e, v]))
readLater('{oops', (e, v) => got.push(['bad', e instanceof SyntaxError, v]))
expect(got.length, 0, 'answers before the script has ended')
await pause(20)
expect(got, [['good', null, { bags: 2 }], ['bad', true, undefined]], 'answers')` },
      [B('‏`setTimeout` حول الكل، و`try` **داخلها**.', 'The `setTimeout` goes around it all, and the `try` **inside**.'), B('القراءة وحدها داخل `try`. وإلا فخطأ في `done` نفسها ينادي `done` مرة ثانية.', 'Only the reading goes into the `try`. Or an error in `done` itself calls `done` a second time.')],
      `function readLater(text, done) {
  setTimeout(() => {
    let value;
    try { value = JSON.parse(text); }
    catch (error) { return done(error); }
    done(null, value);
  }, 0);
}`),
    D(B('اكتب `once(fn)`: تعيد دالة تنادي `fn` في المرة الأولى فقط بما أُعطيت، وبعدها لا تفعل شيئاً.', 'Write `once(fn)`: it returns a function that calls `fn` only the first time, with what it was given, and does nothing after that.'),
      `function once(fn) {
  return fn;
}`,
      { test: `const got = []
const a = once((e, v) => got.push([e, v])), b = once(x => got.push(x))
a(null, 1); a(null, 2); a(new Error('late')); b('other')
expect(got, [[null, 1], 'other'], 'what arrived')
let n = 0; const c = once(() => { n += 1; c() }); c()
expect(n, 1, 'a function that calls itself again')` },
      [B('متغير `called` في الخارج، كما في `debounce`.', 'A variable `called` outside, as in `debounce`.'), B('اكتب `called = true` **قبل** أن تنادي `fn`.', 'Write `called = true` **before** you call `fn`.')],
      `function once(fn) {
  let called = false;
  return (...args) => {
    if (called) return;
    called = true;
    fn(...args);
  };
}`),
    D(B('اكتب `all(jobs, done)`: كل مهمة دالة تأخذ `(error, value)`. ابدأها كلها معاً، ونادِ `done(null, values)` مرة واحدة حين تصل كلها، **بترتيب `jobs`** لا بترتيب الوصول. وأول خطأ ينادي `done(error)` مرة واحدة. والمصفوفة الفارغة تعطي `[]`.', 'Write `all(jobs, done)`: each job is a function that takes `(error, value)`. Start them all together, and call `done(null, values)` once when all have arrived, **in the order of `jobs`** and not of arrival. The first error calls `done(error)`, once. And an empty array gives `[]`.'),
      `function all(jobs, done) {
  const values = [];
  for (const job of jobs) {
    job((error, value) => {
      if (error) return done(error);
      values.push(value);
      if (values.length === jobs.length) done(null, values);
    });
  }
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const after = (ms, e, v) => done => setTimeout(() => done(e, v), ms)
let got = []
const keep = (e, v) => got.push(e ? e.message : v)
all([after(20, null, 'House'), after(5, null, 'Decaf'), after(10, null, undefined)], keep)
await pause(40)
expect(got, [['House', 'Decaf', undefined]], 'three jobs')
got = []; all([after(5, new Error('first')), after(10, new Error('second')), after(15, null, 1)], keep)
await pause(40)
expect(got, ['first'], 'two errors')
got = []; all([], keep); await pause(5)
expect(got, [[]], 'no jobs')` },
      [B('خذ الرقم: `jobs.forEach((job, i) => …)` ثم `values[i] = value`.', 'Take the number: `jobs.forEach((job, i) => …)` and then `values[i] = value`.'), B('‏`values.length` لا تصلح للعدّ الآن. استعمل `left` ينزل من `jobs.length`.', '`values.length` is no good for counting now. Use a `left` that goes down from `jobs.length`.')],
      `function all(jobs, done) {
  const values = [];
  let left = jobs.length, over = false;
  if (left === 0) return done(null, values);
  jobs.forEach((job, i) => job((error, value) => {
    if (over) return;
    if (error) { over = true; return done(error); }
    values[i] = value;
    left -= 1;
    if (left === 0) { over = true; done(null, values); }
  }));
}`),
    D(B('اكتب `poll(check, ms, done)`: تنادي `check(answer)` حيث `answer(error, ready)`. إن كان `ready` صحيحاً فنادِ `done(null, tries)` بعدد المحاولات. وإلا، أو مع خطأ، حاول مرة أخرى بعد `ms` من **انتهاء** السؤال. وبعد 5 محاولات `done(new Error("gave up"))`.', 'Write `poll(check, ms, done)`: it calls `check(answer)`, where `answer` takes `(error, ready)`. If `ready` is true, call `done(null, tries)` with the number of tries. If not, or after an error, try again `ms` after the question has **ended**. And after 5 tries `done(new Error("gave up"))`.'),
      `function poll(check, ms, done) {
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    check((error, ready) => {
      if (ready) { clearInterval(timer); done(null, tries); }
    });
  }, ms);
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const slow = results => { const s = { open: 0, most: 0, n: 0, check(answer) { s.open += 1; s.most = Math.max(s.most, s.open); const r = results[s.n] ?? false; s.n += 1; setTimeout(() => { s.open -= 1; r instanceof Error ? answer(r) : answer(null, r) }, 12) } }; return s }
let got = []
const keep = (e, v) => got.push(e ? e.message : v)
const a = slow([false, new Error('no answer'), true])
poll(a.check, 3, keep); await pause(300)
expect([got, a.n, a.most], [[3], 3, 1], 'not yet, an error, ready: answer, questions, most at once')
got = []; const b = slow([])
poll(b.check, 1, keep); await pause(400)
expect([got, b.n], [['gave up'], 5], 'never ready: answer, questions')` },
      [B('دالة `ask()` تنادي نفسها بـ`setTimeout(ask, ms)` من داخل الجواب.', 'A function `ask()` that calls itself with a `setTimeout(ask, ms)` from inside the answer.'), B('الترتيب في الجواب: جاهز؟ ثم هل بلغنا 5؟ ثم الموعد التالي.', 'The order in the answer: ready? Then: have we reached 5? Then the next appointment.')],
      `function poll(check, ms, done) {
  let tries = 0;
  function ask() {
    tries += 1;
    check((error, ready) => {
      if (!error && ready) return done(null, tries);
      if (tries === 5) return done(new Error("gave up"));
      setTimeout(ask, ms);
    });
  }
  ask();
}`)
  ],
  code: [
    C(B('عمل طويل لا يجمّد الصفحة: على دفعات', 'Long work that does not freeze the page: in parts'), `// 50,000 rows: 500 at a time, and between two parts the screen is drawn and presses are heard
function inParts(rows, work, size, progress, done) {
  let at = 0;
  function part() {
    const end = Math.min(at + size, rows.length);
    while (at < end) { work(rows[at], at); at += 1; }
    progress(at, rows.length);
    if (at < rows.length) setTimeout(part, 0);      // back into the queue, behind the presses
    else done();
  }
  part();
}

// inParts(rows, checkRow, 500, (n, all) => { bar.value = n / all; }, () => { status.textContent = "Done"; });`, { show: 1, lang: 'js' })
  ],
  words: [
    W('thread', 'خيط: اليد التي تنفّذ الكود', 'the one hand that runs the code, line by line', 'JavaScript runs on one thread.'),
    W('asynchronous', 'غير متزامن: يبدأ ولا يقف', 'started now, finished later, while the rest goes on', 'Reading from a server is asynchronous.'),
    W('synchronous', 'متزامن: لا يكمل حتى ينتهي', 'each line waits for the one before it', 'A loop is synchronous.'),
    W('event loop', 'الدورة التي تأخذ التالي من الطابور', 'the circle that takes the next job from the queue', 'A long loop blocks the event loop.'),
    W('freeze', 'يتجمد: لا يستجيب', 'to stop answering presses and keys', 'The page froze for three seconds.'),
    W('interval', 'المدة بين مرة وأخرى', 'the time between two repeats', 'The interval is five seconds.')
  ],
  read: [
    R('MDN: JavaScript execution model', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model', 'النموذج نفسه بكلمات رسمية: المهام، والطابور، و«كل مهمة حتى نهايتها».', 'The same model in official words: jobs, the queue, and “run to completion”.'),
    R('MDN: setTimeout', 'https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout', 'اقرأ الجزء عن أسباب تأخر المؤقت، وفيه النوافذ المخفية.', 'Read the part on why a timer comes later than you asked, with the hidden tabs.')
  ],
  challenge: B('ساعة توقيت للتحضير: تبدأ وتقف وتعود إلى الصفر، وتعرض الثواني بخانة عشرية. احسب الوقت من `Date.now()` لا من عدد المرات. ثم اذهب إلى نافذة أخرى دقيقة كاملة وعُد: هل الرقم صحيح؟ وجرّب النسخة الخاطئة بجانبها `seconds += 0.1` وقارن.',
        'A stopwatch for making coffee: it starts, stops and goes back to zero, and shows the seconds with one decimal. Work out the time from `Date.now()`, and not from the number of calls. Then go to another tab for a full minute and come back: is the number right? Put the wrong version next to it, with `seconds += 0.1`, and compare.'),
  quiz: [
    T(B('ما آخر شيء في السطر المطبوع؟ اكتب السطر كاملاً.\n\n```js\nconst seen = [];\nsetTimeout(() => console.log(seen.join("")), 0);\nseen.push("A");\nseen.push("B");\n```', 'Write the whole line that is printed.\n\n```js\nconst seen = [];\nsetTimeout(() => console.log(seen.join("")), 0);\nseen.push("A");\nseen.push("B");\n```'), ['AB'], B('المؤقت ينتظر نهاية السكربت، فيجد الحرفين معاً.', 'The timer waits for the end of the script, and finds both letters.'), {}),
    T(B('أي دالة توقف ما بدأته `setInterval`؟', 'Which function stops what `setInterval` began?'), ['clearInterval', 'clearInterval()', 'clearInterval(timer)'], B('وتحتاج إلى الرقم الذي أعادته، فاحفظه في متغير.', 'It needs the number that was returned, so keep that in a variable.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nfunction price() {\n  setTimeout(() => { return 25; }, 10);\n}\nconsole.log(price());\n```', 'What is printed?\n\n```js\nfunction price() {\n  setTimeout(() => { return 25; }, 10);\n}\nconsole.log(price());\n```'), ['undefined'], B('دالة `price` نفسها بلا `return`. والـ25 عادت إلى المؤقت.', '`price` itself has no `return`. The 25 went back to the timer.'), {}),
    Q(B('طلبت `setTimeout(f, 10)` وبعده حلقة تعمل 80 جزءاً من الألف. متى تعمل `f`؟', 'You asked for `setTimeout(f, 10)`, and then a loop runs for 80 milliseconds. When does `f` run?'), [
      B('بعد 80 تقريباً', 'after about 80'),
      B('بعد 10 بالضبط', 'after exactly 10'),
      B('بعد 90 بالضبط', 'after exactly 90'),
      B('لا تعمل أبداً', 'it never runs')
    ], B('موعدها حان عند 10، لكن اليد لم تفرغ إلا عند 80.', 'Its time came at 10, but the hand was not free before 80.')),
    Q(B('كتبت «يُحسب…» في الصفحة ثم بدأت حساباً من ثلاث ثوانٍ في الدالة نفسها. ماذا يرى الزائر؟', 'You write “Working…” into the page and then start three seconds of calculation in the same function. What does the visitor see?'), [
      B('الصفحة القديمة، ثم النتيجة', 'the old page, and then the result'),
      B('الكلمة ثلاث ثوانٍ ثم النتيجة', 'the word for three seconds, and then the result'),
      B('الكلمة وشريطاً يتحرك', 'the word, and a bar that moves'),
      B('رسالة خطأ من المتصفح فوراً', 'an error message at once')
    ], B('الشاشة تُرسم بين مهمتين، والدالة كلها مهمة واحدة.', 'The screen is drawn between two jobs, and a function is one job.')),
    Q(B('لماذا لم تلتقط `try` الخطأ الذي داخل `setTimeout`؟', 'Why did the `try` not catch the error inside the `setTimeout`?'), [
      B('انتهت `try` قبل أن تعمل الدالة', 'the `try` was over before the function ran'),
      B('‏`try` لا تلتقط أخطاء JSON', 'a `try` catches no errors of JSON'),
      B('المؤقتات لا ترمي أخطاء', 'timers throw no errors'),
      B('ينقصها `finally`', 'it has no `finally`')
    ], B('الحراسة تعمل وقت المرور فقط. ضعها داخل الدالة.', 'The guard only works while you pass through. Put it inside the function.')),
    Q(B('لوحة تسأل الخادم بـ`setInterval` كل 5 ثوانٍ، والرد صار يحتاج إلى 12 ثانية. ما الذي يحدث؟', 'A board asks the server every 5 seconds with `setInterval`, and now an answer takes 12 seconds. What happens?'), [
      B('تتراكم الأسئلة على خادم بطيء', 'questions pile up on a slow server'),
      B('ينتظر كل سؤال نهاية الذي قبله', 'each question waits for the one before'),
      B('يتوقف المؤقت من نفسه', 'the timer stops by itself'),
      B('تصير المدة 12 ثانية', 'the interval becomes 12 seconds')
    ], B('هي لا تعرف متى ينتهي العمل. احجز الموعد بعد الجواب.', 'It does not know when the work ends. Make the appointment after the answer.')),
    Q(B('ما الأنسب لمهمة تعمل كل يوم الثامنة صباحاً؟', 'What fits best for a job that runs every day at eight in the morning?'), [
      'Schedule Trigger',
      '`setInterval`',
      '`setTimeout`',
      '`while (true)`'
    ], B('المؤقت يموت مع إغلاق الصفحة أو إعادة تشغيل الجهاز.', 'A timer dies when the page is closed or the computer starts again.')),
    O(B('رتّب ما يحدث هنا: `setTimeout(f, 0); g();` في سكربت قصير.', 'Put in order what happens here: `setTimeout(f, 0); g();` in a short script.'), [
      B('يُسلَّم `f` إلى المتصفح', '`f` is given to the browser'),
      B('تعمل `g` حتى نهايتها', '`g` runs to its end'),
      B('ينتهي السكربت', 'the script ends'),
      B('يؤخذ `f` من الطابور', '`f` is taken from the queue')
    ], B('لا يُنظر إلى الطابور إلا حين ينتهي كل ما يعمل الآن.', 'Nobody looks at the queue before all that runs now has ended.'))
  ]
};
