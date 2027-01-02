// JavaScript week 13, day 2 — promises: an object for an answer that has not come yet, chains, one catch for all steps, making a promise out of a callback or an event (once), and the faster queue.
// Checked 2027-01-02 in Node 24 and Edge.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الوعود: جواب في يدك', 'Promises: an answer in your hand'),
  goal: B('تعرف ما الوعد وحالاته الثلاث، وتبني سلسلة خطوات بخطأ واحد لها كلها، وتغلّف دالة قديمة أو حدثاً يحدث مرة، وتعرف لماذا تأتي الوعود قبل المؤقتات.',
        'You know what a promise is and its three states, build a chain of steps with one catch for them all, wrap an old function or an event that happens once, and know why promises come before timers.'),
  learn: [
    L(B('رقم في اليد بدل الوقوف', 'A number in your hand'),
      B('في المقهى لا تقف عند الآلة. تأخذ **رقماً** وتجلس. الرقم ليس قهوة، لكنه يعني: سيأتيك جواب واحد، إما كوبك وإما اعتذار. وإن ذهبت إلى المغسلة ونودي رقمك، فالكوب ينتظرك على الطاولة.\n\n**الوعد** (Promise) هو هذا الرقم: كائن يمثل جواباً لم يصل بعد.\n\n```js\nconst cup = brew("house");        // a promise, at once\ncup.then(coffee => drink(coffee));  // what to do when it is there\n```\n\nوله ثلاث حالات:\n\n```text\n              ┌──► fulfilled, with a value      "here is your cup"\npending ──────┤\n              └──► rejected, with an error      "the beans are finished"\n```\n\n- يبدأ معلّقاً (pending)، ثم يستقر **مرة واحدة**، ولا يتغير بعدها أبداً. لا توجد دالة تُنادى مرتين.\n- **يحتفظ بجوابه.** تكتب `then` بعد ساعة من وصوله، فتأخذه. وتكتبها ثلاث مرات، فتأخذه ثلاثاً.\n\nوهذا فرق كبير عن الحدث. ‏`addEventListener("load", …)` بعد أن حدث `load` لا تسمع شيئاً أبداً: **الحدث يفوت، والوعد يبقى**.\n\n**والعمل بدأ فعلاً.** الوعد ليس أمراً ينتظر `then`. حين أخذت الرقم بدأ التحضير، وسيكتمل حتى لو لم تسأل عنه.\n\nفي الأسبوع الماضي كتبت `sendOrder(order, done)`. بالوعود تصير `sendOrder(order).then(…)`، والجواب شيء في يدك تعطيه لغيرك.',
        'In a coffee shop you do not stand at the machine. You take a **number** and sit down. The number is no coffee, but it means: one answer will come to you, either your cup or an apology. And if you were washing your hands when your number was called, the cup is waiting on the table.\n\nA **promise** is this number: an object that stands for an answer that has not come yet.\n\n```js\nconst cup = brew("house");        // a promise, at once\ncup.then(coffee => drink(coffee));  // what to do when it is there\n```\n\nIt has three states:\n\n```text\n              ┌──► fulfilled, with a value      "here is your cup"\npending ──────┤\n              └──► rejected, with an error      "the beans are finished"\n```\n\n- It begins as pending, and then it settles **once**, and never changes again. There is no function that is called twice.\n- **It keeps its answer.** Write a `then` an hour after the answer came, and you get it. Write three of them, and you get it three times.\n\nThat is a large difference from an event. An `addEventListener("load", …)` after the `load` has happened never hears anything: **an event can be missed, and a promise stays**.\n\n**And the work has really begun.** A promise is no order that waits for a `then`. When you took the number, the making began, and it goes to its end even if you never ask.\n\nLast week you wrote `sendOrder(order, done)`. With promises it is `sendOrder(order).then(…)`, and the answer is something in your hand that you can give to others.'),
      `const brew = name => new Promise(ready => setTimeout(() => ready(\`a cup of \${name}\`), 20));   // lesson 4 explains this line

const cup = brew("House blend");
console.log("in my hand:", cup);

cup.then(coffee => console.log("first:", coffee));
setTimeout(() => cup.then(coffee => console.log("much later, and still there:", coffee)), 40);`,
      B('‏`if (isPaid(order))` و`isPaid` تعيد وعداً: الوعد كائن، والكائن دائماً صحيح. كل الطلبات تبدو مدفوعة. انتظر الجواب أولاً.', '`if (isPaid(order))`, where `isPaid` returns a promise: a promise is an object, and an object always counts as true. All orders look paid. Wait for the answer first.'), { run: 'js' }),
    L(B('سلسلة خطوات', 'A chain of steps'),
      B('هرم الأمس كان ثلاث خطوات داخل بعضها. انظر إليها الآن:\n\n```js\ngetCustomer(7)\n  .then(customer => getOrders(customer.id))\n  .then(orders => sendReport(orders))\n  .then(() => console.log("sent"));\n```\n\nتُقرأ من أعلى إلى أسفل. والسر في قاعدة واحدة: **`then` تعيد وعداً جديداً**، وجوابه ما تعيده دالتك.\n\n| دالتك تعيد | الخطوة التالية تأخذ |\n|---|---|\n| قيمة: `return 5` | ‏5 |\n| وعداً: `return getOrders(7)` | جواب ذلك الوعد، **بعد أن يصل** |\n| لا شيء | `undefined`، **فوراً** |\n| خطأ: `throw new Error()` | لا شيء. تُتخطى إلى `catch` |\n\n**السطر الثالث هو أكثر خطأ في هذا الباب:**\n\n```js\n.then(customer => { getOrders(customer.id); })       // curly braces, no return\n.then(orders => orders.length)                        // undefined: too early\n```\n\nالأقواس `{ }` تحتاج إلى `return`. بدونها لا تنتظر الخطوة التالية شيئاً. والأسوأ: إن فشلت `getOrders` فلا أحد يعرف، لأن وعدها ليس في السلسلة.\n\n**وتحتاج إلى قيمة من خطوتين سابقتين؟** اسم العميل وطلباته معاً:\n\n```js\ngetCustomer(7)\n  .then(customer => getOrders(customer.id).then(orders => ({ customer, orders })))\n  .then(({ customer, orders }) => `${customer.name}: ${orders.length}`);\n```\n\nيعمل، ولكنه بدأ يمشي إلى اليمين. غداً يختفي هذا بـ`await`.',
        'Yesterday\'s pyramid was three steps inside each other. Look at them now:\n\n```js\ngetCustomer(7)\n  .then(customer => getOrders(customer.id))\n  .then(orders => sendReport(orders))\n  .then(() => console.log("sent"));\n```\n\nIt reads from top to bottom. The secret is one rule: **`then` returns a new promise**, and its answer is what your function returns.\n\n| Your function returns | The next step gets |\n|---|---|\n| a value: `return 5` | 5 |\n| a promise: `return getOrders(7)` | the answer of that promise, **after it has come** |\n| nothing | `undefined`, **at once** |\n| an error: `throw new Error()` | nothing. It is skipped, on to the `catch` |\n\n**The third row is the most common mistake here:**\n\n```js\n.then(customer => { getOrders(customer.id); })       // curly braces, no return\n.then(orders => orders.length)                        // undefined: too early\n```\n\nThe braces `{ }` need a `return`. Without it the next step waits for nothing. And worse: if `getOrders` fails, nobody knows, because its promise is not in the chain.\n\n**Do you need a value from two earlier steps?** The name of the customer together with the orders:\n\n```js\ngetCustomer(7)\n  .then(customer => getOrders(customer.id).then(orders => ({ customer, orders })))\n  .then(({ customer, orders }) => `${customer.name}: ${orders.length}`);\n```\n\nIt works, but it has started to walk to the right. Tomorrow `await` makes that go away.'),
      `const later = value => new Promise(ready => setTimeout(() => ready(value), 5));
const getCustomer = id => later({ id, name: "Reem" });
const getOrders = id => later([{ id: 1042, total: 197 }, { id: 1057, total: 92 }]);

getCustomer(7)
  .then(customer => getOrders(customer.id))
  .then(orders => orders.reduce((sum, order) => sum + order.total, 0))
  .then(total => console.log("right:", total));

getCustomer(7)
  .then(customer => { getOrders(customer.id); })      // the return is missing
  .then(orders => console.log("wrong:", orders));`,
      B('الأقواس المعقوفة دخلت لأنك أضفت `console.log` إلى دالة من سطر واحد، فاختفت الإعادة التي كانت بلا كلمة. بعد كل تعديل كهذا ابحث عن `return`.', 'The braces came in because you added a `console.log` to a function of one line, and the return that needed no word was gone. After each such change look for the `return`.'), { run: 'js' }),
    L(B('خطأ واحد لكل الخطوات', 'One catch for all steps'),
      B('```js\ngetCustomer(7)\n  .then(customer => getOrders(customer.id))\n  .then(orders => sendReport(orders))\n  .catch(error => report(error))\n  .finally(() => { button.disabled = false; });\n```\n\nأي خطوة تفشل، أو ترمي خطأ، **تُتخطى كل `then` بعدها** حتى أول `catch`. سطر واحد مكان ثلاثة، ولا يُنسى منها شيء. وهي تشبه `try` و`catch` و`finally` التي تعرفها.\n\n**بعد `catch` تعود الحياة عادية.** ما تعيده `catch` يصير جواباً سليماً:\n\n```js\ngetPrice("house")\n  .catch(() => 25)                     // the last known price\n  .then(price => show(price));         // runs in both cases\n```\n\nهذا مفيد إن قصدته. وإن كتبت `catch` في الوسط لتطبع الخطأ فقط، أكملت السلسلة بـ`undefined`. إن لم تعرف ما البديل، فأعد رمي الخطأ: `throw error`.\n\n**و`finally` لا تأخذ شيئاً ولا تغيّر شيئاً.** هي للتنظيف: أعد الزر، أخفِ «جارٍ التحميل».\n\n**ووعد فشل بلا `catch`؟** في الصفحة سطر أحمر: `Uncaught (in promise)`. وفي Node **يتوقف البرنامج كله** برقم خروج 1. لذلك قاعدة بسيطة: كل سلسلة إما تعيدها لمن يهتم بها، وإما تنتهي بـ`catch`.\n\n**ما مكان `catch`؟** في المكان الذي **يعرف ماذا يفعل**. الدالة `getOrders` لا تعرف هل الصفحة تريد رسالة أم محاولة أخرى. دعها ترمي، وليقرر من ناداها.',
        '```js\ngetCustomer(7)\n  .then(customer => getOrders(customer.id))\n  .then(orders => sendReport(orders))\n  .catch(error => report(error))\n  .finally(() => { button.disabled = false; });\n```\n\nIf any step fails, or throws an error, **each `then` after it is skipped**, down to the first `catch`. One line in place of three, and none of them can be forgotten. It is like the `try`, `catch` and `finally` that you know.\n\n**After a `catch` life goes on as normal.** What the `catch` returns becomes a good answer:\n\n```js\ngetPrice("house")\n  .catch(() => 25)                     // the last known price\n  .then(price => show(price));         // runs in both cases\n```\n\nThat is useful if you meant it. If you put a `catch` in the middle only to print the error, the chain goes on with `undefined`. If you do not know what to use in its place, throw the error again: `throw error`.\n\n**And `finally` takes nothing and changes nothing.** It is for cleaning up: enable the button, hide “Loading”.\n\n**And a promise that failed without a `catch`?** In a page it is a red line: `Uncaught (in promise)`. In Node **the whole program stops**, with the exit code 1. So there is a simple rule: each chain is either returned to somebody who cares for it, or it ends with a `catch`.\n\n**Where does the `catch` go?** Where somebody **knows what to do**. The function `getOrders` does not know whether the page wants a message or another try. Let it throw, and those who called it decide.'),
      `const fail = text => new Promise((ready, no) => setTimeout(() => no(new Error(text)), 5));
const ok = value => new Promise(ready => setTimeout(() => ready(value), 5));

ok({ name: "Reem" })
  .then(() => fail("the server of orders is down"))
  .then(() => console.log("never: this step is skipped"))
  .catch(error => { console.log("caught once:", error.message); return []; })
  .then(orders => console.log("and on we go with", orders.length, "orders"))
  .finally(() => console.log("the button works again"));`,
      B('‏`.then(save).catch(() => {})` تُسكت الخطأ: الشاشة تقول «حُفظ»، ولم يُحفظ شيء. `catch` فارغة تعني أنك قررت ألا تعرف.', '`.then(save).catch(() => {})` makes the error silent: the screen says “saved”, and nothing was saved. An empty `catch` means that you decided not to know.'), { run: 'js' }),
    L(B('تصنع وعداً بنفسك', 'You make a promise yourself'),
      B('أغلب الوقت تأخذ وعوداً جاهزة: ‏`fetch` تعيد وعداً، وقراءة الملفات في Node، وكل مكتبة حديثة. تصنعه حين يكون عندك شيء **قديم**: مؤقت، أو دالة تُنادى، أو حدث.\n\n```js\nconst wait = ms => new Promise(resolve => setTimeout(resolve, ms));\n```\n\nتعطي `new Promise` دالة تعمل **فوراً**، ومعها مفتاحان: `resolve(value)` للنجاح، و`reject(error)` للفشل. من يُستعمل أولاً يفوز، وما بعده لا أثر له.\n\n**تغليف دالة قديمة:** سطران لا أكثر.\n\n```js\nconst send = order => new Promise((resolve, reject) => {\n  sendOrder(order, (error, answer) => error ? reject(error) : resolve(answer));\n});\n```\n\n**تغليف حدث يحدث مرة:** «أخبرني حين تجهز الصورة». وانتبه إلى ما قلناه: الحدث يفوت. فاسأل أولاً هل حدث قبل مجيئك:\n\n```js\nfunction loaded(img) {\n  if (img.complete) return Promise.resolve(img);          // it is here already\n  return new Promise((resolve, reject) => {\n    img.addEventListener("load", () => resolve(img), { once: true });\n    img.addEventListener("error", () => reject(new Error(`no picture: ${img.src}`)), { once: true });\n  });\n}\n```\n\nو`{ once: true }` تحذف المستمع بعد أول مرة.\n\n**وحدث يحدث كثيراً؟** الضغط، والكتابة؟ لا تغلّفه. الوعد يستقر مرة واحدة، فتضيع كل ضغطة بعد الأولى.\n\n**ولا تغلّف ما هو وعد أصلاً:**\n\n```js\nnew Promise(resolve => getOrders(7).then(resolve));     // an error gets lost here\ngetOrders(7);                                             // this was enough\n```\n\nارفض دائماً بـ`Error`، لا بنص: تحتاج إلى الرسالة وإلى مكان الخطأ.',
        'Most of the time you get promises that are ready: `fetch` returns one, reading files in Node does, and each modern library. You make one when you have something **old**: a timer, a function that is called, or an event.\n\n```js\nconst wait = ms => new Promise(resolve => setTimeout(resolve, ms));\n```\n\nYou give `new Promise` a function that runs **at once**, with two keys: `resolve(value)` for success and `reject(error)` for failure. The one that is used first wins, and what comes after has no effect.\n\n**To wrap an old function** takes two lines, and not more.\n\n```js\nconst send = order => new Promise((resolve, reject) => {\n  sendOrder(order, (error, answer) => error ? reject(error) : resolve(answer));\n});\n```\n\n**To wrap an event that happens once:** “tell me when the picture is ready”. And mind what we said: an event can be missed. So first ask whether it happened before you came:\n\n```js\nfunction loaded(img) {\n  if (img.complete) return Promise.resolve(img);          // it is here already\n  return new Promise((resolve, reject) => {\n    img.addEventListener("load", () => resolve(img), { once: true });\n    img.addEventListener("error", () => reject(new Error(`no picture: ${img.src}`)), { once: true });\n  });\n}\n```\n\nAnd `{ once: true }` takes the listener away after the first time.\n\n**And an event that happens often?** A press, or typing? Do not wrap it. A promise settles once, so each press after the first is lost.\n\n**And do not wrap what is a promise already:**\n\n```js\nnew Promise(resolve => getOrders(7).then(resolve));     // an error gets lost here\ngetOrders(7);                                             // this was enough\n```\n\nAlways reject with an `Error`, and not with a text: you need the message, and the place where it happened.'),
      `function sendOrder(order, done) {                       // the old one, with a function that is called
  setTimeout(() => order.bags > 0 ? done(null, { id: 1045 }) : done(new Error("no bags")), 5);
}
const send = order => new Promise((resolve, reject) => {
  sendOrder(order, (error, answer) => error ? reject(error) : resolve(answer));
});

send({ bags: 2 }).then(answer => console.log("order", answer.id));
send({ bags: 0 }).catch(error => console.log("refused:", error.message));

new Promise((resolve, reject) => { resolve("first"); reject(new Error("second")); resolve("third"); })
  .then(value => console.log("only one counts:", value));`,
      B('نسيت `reject` في التغليف: عند الخطأ يبقى الوعد معلّقاً إلى الأبد. لا خطأ ولا جواب، و«جارٍ الإرسال…» لا تنتهي. لكل طريق داخل التغليف نهاية.', 'You forgot the `reject` when you wrapped something: after an error the promise stays pending forever. No error and no answer, and “Sending…” never ends. Each way through the wrapper needs an end.'), { run: 'js' }),
    L(B('الطابور الأسرع', 'The faster queue'),
      B('قلنا أمس إن هناك طابوراً ثانياً. ردود الوعود (`then` و`catch` و`finally`) تقف فيه، واسمه microtask queue. والقاعدة:\n\n```text\n1. the code that runs now, to its end\n2. ALL of the promise queue, until it is empty\n3. one job from the timer queue, and then back to 2\n```\n\n```js\nsetTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("promise"));\nconsole.log("script");\n// script, promise, timer\n```\n\n**متى يهمك هذا؟** نادراً. يهمك حين تقرأ سجلاً وتتعجب من ترتيبه. وفي ثلاث حقائق تستعملها:\n\n1. **‏`then` لا تعمل فوراً أبداً**، ولو كان الوعد جاهزاً. السطر الذي بعدها يعمل أولاً. لا «مرة الآن ومرة لاحقاً» كما في الدوال القديمة.\n2. **دالة `new Promise` تعمل فوراً**، في مكانها، قبل السطر التالي.\n3. **سلسلة وعود بلا نهاية تجمّد الصفحة** مثل الحلقة، لأن الطابور 2 يجب أن يفرغ أولاً. تحتاج إلى استراحة حقيقية؟ ‏`setTimeout`.\n\n**ولا تبنِ على الترتيب الدقيق.** كودان مستقلان، ويهمك أن يعمل هذا قبل ذاك؟ اربطهما في سلسلة واحدة. القارئ بعدك لن يحسب الطوابير.\n\n**وللاختبار دالتان صغيرتان:** ‏`Promise.resolve(25)` وعد جاهز بالجواب، و`Promise.reject(new Error("down"))` وعد فاشل. بهما تجرّب كودك بلا شبكة.',
        'We said yesterday that there is a second queue. The answers of promises (`then`, `catch` and `finally`) stand in it, and it is called the microtask queue. The rule:\n\n```text\n1. the code that runs now, to its end\n2. ALL of the promise queue, until it is empty\n3. one job from the timer queue, and then back to 2\n```\n\n```js\nsetTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("promise"));\nconsole.log("script");\n// script, promise, timer\n```\n\n**When does it matter?** Rarely. It does when you read a log and wonder about its order. And in three facts that you use:\n\n1. **A `then` never runs at once**, not even when the promise is ready. The line after it runs first. There is no “now one time and later another”, as with the old functions.\n2. **The function of `new Promise` runs at once**, in its place, before the next line.\n3. **A chain of promises without an end freezes the page** like a loop, because queue 2 has to be empty first. Do you need a real break? `setTimeout`.\n\n**And do not build on the exact order.** Two parts of code stand alone, and one has to run before the other? Join them in one chain. Those who read it after you will not count the queues.\n\n**And two small functions for trying things out:** `Promise.resolve(25)` is a promise with its answer ready, and `Promise.reject(new Error("down"))` is one that has failed. With them you try your code without a network.'),
      `setTimeout(() => console.log("6. the timer, last"), 0);

const order = new Promise(resolve => {
  console.log("1. inside new Promise: at once");
  resolve("ready");
});
order.then(() => console.log("4. a then, though it was ready before"))
     .then(() => console.log("5. and its next step"));

console.log("2. the line after");
for (let i = 0; i < 1e6; i += 1) { /* busy */ }
console.log("3. the script ends");`,
      B('يكتب بعضهم `await null` أو `.then()` فارغة «ليُصلح الترتيب». يعمل اليوم، ويتعطل حين يضيف أحد خطوة إلى السلسلة الأخرى.', 'Some write an `await null` or an empty `.then()` to “repair the order”. It works today, and breaks when somebody adds a step to the other chain.'), { run: 'js' })
  ],
  practice: [
    P('اكتب في الكونسول `const p = new Promise(r => setTimeout(() => r("tea"), 4000)); p`. ثم اكتب `p` مرة أخرى بعد خمس ثوانٍ.', 'Write in the console `const p = new Promise(r => setTimeout(() => r("tea"), 4000)); p`. Then write `p` again after five seconds.', '‏`pending` ثم `fulfilled` ومعها `"tea"`.', 'First `pending`, and then `fulfilled` with `"tea"`.'),
    P('في المثال الأول اجعل الأخيرة تنتظر ثلاث ثوانٍ (3000). هل ضاع الكوب؟', 'In the first example let the last one wait three seconds (3000). Is the cup lost?', 'لا. الوعد يحتفظ بجوابه مهما تأخرت.', 'No. A promise keeps its answer, however late you come.'),
    P('في مثال السلسلة أصلح السطر الخاطئ بطريقتين: بـ`return`، ثم بحذف القوسين.', 'In the example of the chain repair the wrong line in two ways: with a `return`, and then by taking the braces away.', 'الطريقتان تعطيان المصفوفة مكان `undefined`.', 'Both give the array in place of `undefined`.'),
    P('في مثال `catch` احذف `return []`. ماذا يحدث في الخطوة التي بعدها؟', 'In the example of `catch` take the `return []` away. What happens in the step after it?', 'خطأ: لا يُقرأ `length` من `undefined`. و`finally` عملت مع ذلك.', 'An error: `length` of `undefined` cannot be read. And `finally` ran all the same.'),
    P('احفظ في `fail.js` سطراً واحداً: `Promise.reject(new Error("down")); setTimeout(() => console.log("still here?"), 100);`. شغّله بـNode.', 'Save one line in `fail.js`: `Promise.reject(new Error("down")); setTimeout(() => console.log("still here?"), 100);`. Run it with Node.', 'خطأ أحمر، ولا تظهر `still here?`: توقف البرنامج.', 'A red error, and no `still here?`: the program stopped.'),
    P('في المثال الأخير خمّن مكان سطر جديد: `Promise.resolve().then(() => console.log("?"))` في آخر السكربت. ثم شغّله.', 'In the last example guess the place of a new line: `Promise.resolve().then(() => console.log("?"))` at the end of the script. Then run it.', 'بين 4 و5: الردود تقف بترتيب استعدادها.', 'Between 4 and 5: the answers stand in the order in which they got ready.')
  ],
  drills: [
    D(B('عندك دالة قديمة `getPrice(id, done)`. اكتب `price(id)` تعيد **وعداً** بالسعر، أو يفشل بالخطأ نفسه.', 'You have an old function `getPrice(id, done)`. Write `price(id)`, which returns a **promise** of the price, or fails with the same error.'),
      `function getPrice(id, done) {
  const prices = { house: 25, decaf: 28 };
  setTimeout(() => id in prices ? done(null, prices[id]) : done(new Error(\`no product \${id}\`)), 5);
}

function price(id) {
  return new Promise(resolve => {
    getPrice(id, (error, value) => resolve(value));
  });
}`,
      { test: `const p = price('house')
assert(p instanceof Promise, 'price() has to return a promise')
expect(await p, 25, 'house')
let message = 'no error'
await price('gold').catch(e => { message = e instanceof Error ? e.message : 'not an Error' })
expect(message, 'no product gold', 'gold')` },
      [B('‏`new Promise((resolve, reject) => …)`: خذ المفتاحين.', '`new Promise((resolve, reject) => …)`: take both keys.'), B('‏`error ? reject(error) : resolve(value)`.', '`error ? reject(error) : resolve(value)`.')],
      `function getPrice(id, done) {
  const prices = { house: 25, decaf: 28 };
  setTimeout(() => id in prices ? done(null, prices[id]) : done(new Error(\`no product \${id}\`)), 5);
}

function price(id) {
  return new Promise((resolve, reject) => {
    getPrice(id, (error, value) => error ? reject(error) : resolve(value));
  });
}`),
    D(B('اكتب `summary(id)` بسلسلة واحدة: العميل، ثم طلباته، وتعيد وعداً بنص مثل `Reem: 2 orders`. وإن فشلت خطوة يصل الخطأ إلى من نادى.', 'Write `summary(id)` as one chain: the customer, and then the orders. It returns a promise of a text like `Reem: 2 orders`. If a step fails, the error gets to those who called.'),
      `const later = (value, error) => new Promise((ok, no) => setTimeout(() => error ? no(new Error(error)) : ok(value), 5));
const getCustomer = id => id === 7 ? later({ id, name: "Reem" }) : later(null, \`no customer \${id}\`);
const getOrders = id => later([{ id: 1042 }, { id: 1057 }]);

function summary(id) {
  return getCustomer(id)
    .then(customer => { getOrders(customer.id); })
    .then(orders => \`\${customer.name}: \${orders.length} orders\`);
}`,
      { test: `expect(await summary(7), 'Reem: 2 orders', 'customer 7')
let message = 'no error'
await summary(8).catch(e => { message = e.message })
expect(message, 'no customer 8', 'customer 8')` },
      [B('الأقواس `{ }` تحتاج إلى `return`.', 'The braces `{ }` need a `return`.'), B('‏`customer` لا تُرى في الخطوة التالية. اكتب الخطوة الثانية داخل الأولى: `getOrders(customer.id).then(…)`.', '`customer` is not seen in the next step. Write the second step inside the first: `getOrders(customer.id).then(…)`.')],
      `const later = (value, error) => new Promise((ok, no) => setTimeout(() => error ? no(new Error(error)) : ok(value), 5));
const getCustomer = id => id === 7 ? later({ id, name: "Reem" }) : later(null, \`no customer \${id}\`);
const getOrders = id => later([{ id: 1042 }, { id: 1057 }]);

function summary(id) {
  return getCustomer(id).then(customer =>
    getOrders(customer.id).then(orders => \`\${customer.name}: \${orders.length} orders\`));
}`),
    D(B('اكتب `priceOr(get, last)`: تنادي `get()` التي تعيد وعداً بالسعر. إن فشلت بخطأ فيه `offline: true` فالجواب `last`. وأي خطأ آخر يمر كما هو، فهو عيب في كودنا.', 'Write `priceOr(get, last)`: it calls `get()`, which returns a promise of a price. If that fails with an error that has `offline: true`, the answer is `last`. Any other error goes through as it is, as it is a mistake in our code.'),
      `function priceOr(get, last) {
  return get().catch(() => last);
}`,
      { test: `const off = Object.assign(new Error('no network'), { offline: true })
expect(await priceOr(() => Promise.resolve(25), 20), 25, 'an answer')
expect(await priceOr(() => Promise.resolve(0), 20), 0, 'an answer of 0')
expect(await priceOr(() => Promise.reject(off), 20), 20, 'no network')
let got = 'hidden'
await priceOr(() => Promise.reject(new TypeError('x is undefined')), 20).then(v => { got = v }, e => { got = e.name })
expect(got, 'TypeError', 'a mistake in our own code')` },
      [B('داخل `catch` شرط واحد: إن كان `error.offline` أعد `last`.', 'One condition inside the `catch`: if `error.offline`, return `last`.'), B('وإلا `throw error`.', 'Or else `throw error`.')],
      `function priceOr(get, last) {
  return get().catch(error => {
    if (error.offline) return last;
    throw error;
  });
}`),
    D(B('اكتب `firstEvent(target, name)`: تعيد وعداً بأول حدث اسمه `name` يأتي من `target`. وبعده لا يبقى أي مستمع، ولا يبقى مستمع إن جاء حدث `error` أولاً: عندها يفشل الوعد بـ`new Error("error before " + name)`.', 'Write `firstEvent(target, name)`: it returns a promise of the first event called `name` that comes from `target`. After that no listener is left. And if the event `error` comes first, the promise fails with `new Error("error before " + name)`, and no listener is left either.'),
      `function firstEvent(target, name) {
  return new Promise(resolve => target.addEventListener(name, resolve));
}`,
      { test: `const make = () => { const t = { on: [], addEventListener(n, f, o) { t.on.push({ n, f, once: o?.once }) }, removeEventListener(n, f) { t.on = t.on.filter(l => l.n !== n || l.f !== f) }, fire(n, e) { for (const l of t.on.filter(l => l.n === n)) { if (l.once) t.on = t.on.filter(x => x !== l); l.f(e) } } }; return t }
const a = make(), first = firstEvent(a, 'load')
a.fire('load', { n: 1 }); a.fire('load', { n: 2 })
expect((await first).n, 1, 'the first load')
expect(a.on.map(l => l.n), [], 'listeners left after load')
const b = make(), bad = firstEvent(b, 'load')
b.fire('error', {})
let message = 'no error'; await Promise.race([bad.catch(e => { message = e.message }), new Promise(r => setTimeout(r, 30))])
expect(message, 'error before load', 'after the event error')
expect(b.on.map(l => l.n), [], 'listeners left after error')` },
      [B('‏`{ once: true }` تحذف المستمع الذي عمل فقط، والآخر يبقى.', '`{ once: true }` takes away only the listener that ran, and the other one stays.'), B('اكتب دالتين لهما اسمان `good` و`bad`، ودالة `clean()` تحذفهما معاً، ونادها في كل منهما.', 'Write two functions with names, `good` and `bad`, and a `clean()` that removes both. Call it in each.')],
      `function firstEvent(target, name) {
  return new Promise((resolve, reject) => {
    const good = event => { clean(); resolve(event); };
    const bad = () => { clean(); reject(new Error("error before " + name)); };
    function clean() {
      target.removeEventListener(name, good);
      target.removeEventListener("error", bad);
    }
    target.addEventListener(name, good);
    target.addEventListener("error", bad);
  });
}`),
    D(B('رتّب الأسطر الأربعة ليُطبع `1 2 3 4`، كل رقم في سطر. **غيّر الأرقام داخل النصوص فقط**، لا الأسطر.', 'Make this print `1 2 3 4`, each number on a line. **Change only the numbers in the texts**, and not the lines.'),
      `setTimeout(() => console.log("1"), 0);
Promise.resolve().then(() => console.log("2"));
new Promise(resolve => { console.log("3"); resolve(); });
console.log("4");
await new Promise(done => setTimeout(done, 30));   // keeps the page waiting`,
      { out: `1
2
3
4` },
      [B('دالة `new Promise` تعمل في مكانها فوراً.', 'The function of `new Promise` runs in its place, at once.'), B('ثم آخر السكربت، ثم الوعود، ثم المؤقتات.', 'Then the end of the script, then the promises, then the timers.')],
      `setTimeout(() => console.log("4"), 0);
Promise.resolve().then(() => console.log("3"));
new Promise(resolve => { console.log("1"); resolve(); });
console.log("2");
await new Promise(done => setTimeout(done, 30));   // keeps the page waiting`)
  ],
  code: [
    C(B('تغليف ما هو قديم: ثلاث وصفات', 'Wrapping what is old: three recipes'), `// 1. a timer
export const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// 2. a function with (error, value), in Node: there is a tool for it
import { promisify } from "node:util";
import zlib from "node:zlib";
const gzip = promisify(zlib.gzip);                 // gzip(buffer).then(small => …)

// 3. an event that happens once: first ask whether it is over already
export const pageReady = () => document.readyState !== "loading"
  ? Promise.resolve()
  : new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, { once: true }));`, { show: 1, lang: 'js' })
  ],
  words: [
    W('promise', 'وعد: كائن لجواب لم يصل بعد', 'an object that stands for an answer that comes later', 'fetch returns a promise.'),
    W('pending', 'معلّق: لم يصل جوابه', 'with no answer yet', 'The promise is still pending.'),
    W('fulfilled', 'وصل جوابه بنجاح', 'settled with a value', 'It was fulfilled with a number.'),
    W('rejected', 'انتهى بخطأ', 'settled with an error', 'A rejected promise needs a catch.'),
    W('resolve', 'يعطي الوعد جوابه', 'to give a promise its answer', 'Call resolve when the picture is there.'),
    W('microtask', 'رد وعد ينتظر في الطابور الأسرع', 'a small job of a promise, run before the next timer', 'Microtasks run before timers.')
  ],
  read: [
    R('MDN: Using promises', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises', 'الدليل الكامل. ركّز على جزء الأخطاء الشائعة في آخره.', 'The full guide. Look above all at the part on common mistakes.'),
    R('MDN: Promise() constructor', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise', 'ماذا يحدث داخل `new Promise` بالضبط، وماذا لو رمت الدالة خطأ.', 'What exactly happens in `new Promise`, and what if the function throws.')
  ],
  challenge: B('خذ صفحة الطلب من الأسبوع الماضي، واجعل `sendOrder(order)` تعيد وعداً. في `submit` اكتب سلسلة واحدة: النجاح في `then`، والفشل في `catch`، وما يحدث في الحالتين في `finally`. شغّل الفاحص القديم: يحتاج إلى `done`، فغلّف دالته بدالتك. هل بقيت 20 من 20؟',
        'Take last week\'s order page and let `sendOrder(order)` return a promise. In `submit` write one chain: success in the `then`, failure in the `catch`, and what happens in both cases in the `finally`. Run the old checker: it needs a `done`, so wrap its function with yours. Is it still 20 of 20?'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nPromise.resolve(5)\n  .then(n => n * 2)\n  .then(n => { n + 1; })\n  .then(n => console.log(n));\n```', 'What is printed?\n\n```js\nPromise.resolve(5)\n  .then(n => n * 2)\n  .then(n => { n + 1; })\n  .then(n => console.log(n));\n```'), ['undefined'], B('الأقواس المعقوفة بلا `return`، فالخطوة التالية لا تأخذ شيئاً.', 'There are braces without a `return`, so the next step gets nothing.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nPromise.reject(new Error("down"))\n  .then(() => "fine")\n  .catch(() => "old price")\n  .then(text => console.log(text));\n```', 'What is printed?\n\n```js\nPromise.reject(new Error("down"))\n  .then(() => "fine")\n  .catch(() => "old price")\n  .then(text => console.log(text));\n```'), ['old price'], B('تُتخطى `then` الأولى، وما تعيده `catch` يكمل السلسلة.', 'The first `then` is skipped, and what the `catch` returns goes on down the chain.'), {}),
    T(B('وعد لم يصل جوابه بعد. ما اسم حالته بالإنجليزية؟', 'A promise has no answer yet. What is its state called?'), ['pending'], B('ومنها إلى `fulfilled` أو `rejected`، مرة واحدة فقط.', 'From there it goes to `fulfilled` or `rejected`, just once.'), {}),
    Q(B('كتبت `then` على وعد وصل جوابه قبل دقيقة. ماذا يحدث؟', 'You write a `then` on a promise whose answer came a minute ago. What happens?'), [
      B('تأخذ الجواب نفسه', 'you get that same answer'),
      B('لا شيء، فقد فات', 'nothing, you missed it'),
      B('يبدأ العمل من جديد', 'the work starts again'),
      B('خطأ، فالوعد مغلق', 'an error, as it is closed')
    ], B('الوعد يحتفظ بجوابه. أما الحدث فيفوت من يتأخر عنه.', 'A promise keeps its answer. An event is missed by those who come late.')),
    Q(B('‏`if (isPaid(order)) ship(order);` و`isPaid` تعيد وعداً. ماذا يحدث؟', '`if (isPaid(order)) ship(order);`, and `isPaid` returns a promise. What happens?'), [
      B('تُشحن كل الطلبات', 'all orders are shipped'),
      B('لا يُشحن أي طلب', 'no order is shipped'),
      B('ينتظر الشرط الجواب', 'the condition waits for the answer'),
      B('خطأ عند الشرط', 'an error at the condition')
    ], B('الوعد كائن، وكل كائن في الشرط صحيح، مهما كان جوابه.', 'A promise is an object, and each object counts as true, whatever its answer is.')),
    Q(B('أين تضع `catch` في سلسلة من أربع خطوات إن كان أي خطأ يعني الرسالة نفسها؟', 'A chain has four steps, and any error means the same message. Where do you put the `catch`?'), [
      B('مرة واحدة بعد الأخيرة', 'once, after the last one'),
      B('بعد كل خطوة', 'after each step'),
      B('قبل الخطوة الأولى', 'before the first step'),
      B('داخل `finally`', 'inside the `finally`')
    ], B('الخطأ يتخطى كل ما بعده حتى يجدها، من أي خطوة جاء.', 'An error skips all that follows until it finds it, from whichever step it came.')),
    Q(B('غلّفت دالة قديمة، وعند انقطاع الشبكة تبقى الصفحة على «جارٍ الإرسال…» إلى الأبد. ما السبب؟', 'You wrapped an old function, and when the network is down the page says “Sending…” forever. Why?'), [
      B('الخطأ لا يصل إلى `reject`', 'the error never gets to `reject`'),
      B('الوعد يستقر مرتين', 'the promise settles twice'),
      B('ينقص `{ once: true }`', 'a `{ once: true }` is missing'),
      B('الوعود لا تعمل بلا شبكة', 'promises need a network')
    ], B('طريق بلا نهاية داخل التغليف يعني وعداً معلّقاً دائماً.', 'A way without an end in the wrapper means a promise that stays pending.')),
    Q(B('أي هذه لا تغلّفه في وعد؟', 'Which of these do you not wrap in a promise?'), [
      B('ضغطات زر «أضف»', 'the presses of “add”'),
      B('انتظار ثانيتين', 'a wait of two seconds'),
      B('أول تحميل لصورة', 'a picture that loads'),
      B('دالة لها `(error, value)`', 'a function with `(error, value)`')
    ], B('الوعد يستقر مرة واحدة، فتضيع كل ضغطة بعد الأولى.', 'A promise settles once, so each press after the first is lost.')),
    O(B('رتّب ما يُطبع: مؤقت بصفر يطبع `timer`، ووعد جاهز يطبع `promise`، ودالة `new Promise` تطبع `inside`، وآخر سطر يطبع `end`.', 'Put in order what is printed: a timer of 0 prints `timer`, a ready promise prints `promise`, the function in `new Promise` prints `inside`, and the last line prints `end`.'), [
      'inside',
      'end',
      'promise',
      'timer'
    ], B('الكود الحالي كله، ثم كل ردود الوعود، ثم المؤقت.', 'All of the code that runs now, then all answers of promises, then the timer.'))
  ]
};
