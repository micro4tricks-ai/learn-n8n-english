// JavaScript week 13, day 5 — when it takes too long: a time limit, really stopping the work, the old answer that comes last, trying again with sense, and remembering a promise (and forgetting a failed one).
// Checked 2027-01-02 in Node 24 and Edge.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حين يطول الانتظار', 'When it takes too long'),
  goal: B('تضع مهلة لكل انتظار، وتوقف عملاً بدأ، وتمنع جواباً قديماً من الكتابة فوق الجديد، وتعيد المحاولة بعقل وبلا تكرار، وتحفظ جواباً يشترك فيه الجميع دون أن تحفظ الفشل.',
        'You give each wait a limit, stop work that has begun, keep an old answer from writing over a new one, try again with sense and without doing things twice, and keep one answer for everybody without keeping a failure.'),
  learn: [
    L(B('مهلة لكل انتظار', 'A limit for each wait'),
      B('شركة الشحن لا تجيب. لا خطأ، ولا رد. برنامجك واقف عند `await` منذ ساعة، والصفحة تقول «جارٍ التحميل…». **الوعد الذي لا يستقر أبداً لا يلتقطه `try`.**\n\nلذلك لكل انتظار من خارج برنامجك مهلة. كتبنا أمس سطرين فيهما عيبان، وهذه النسخة السليمة:\n\n```js\nasync function within(ms, promise) {\n  let timer;\n  const late = new Promise((_, reject) => {\n    timer = setTimeout(() => reject(new Error(`no answer in ${ms} ms`)), ms);\n  });\n  try { return await Promise.race([promise, late]); }\n  finally { clearTimeout(timer); }\n}\n\nconst label = await within(5000, makeLabel(order));\n```\n\n- **العيب الأول: المنبه بقي.** وصل الجواب بعد ثانية، والمؤقت ما زال حياً أربع ثوانٍ، وبرنامج Node لا ينتهي قبله. لذلك `clearTimeout` في `finally`.\n- **العيب الثاني: رسالة بلا معنى.** «too slow» لا تقول كم ولا ماذا. اكتب الرقم.\n\n**كم تكون المهلة؟** انظر إلى الأزمنة الحقيقية، وخذ ما يزيد كثيراً على البطيء منها. والمهلة القصيرة خطأ أيضاً: تقتل أجوبة كانت ستصل.\n\n| | مهلة معقولة للبداية |\n|---|---|\n| شيء ينظر إليه الزائر | 5 – 10 ثوانٍ |\n| برنامج ليلي | 30 ثانية للطلب |\n| نموذج ذكاء يكتب نصاً طويلاً | دقيقة أو أكثر |\n\n**وما الذي لا تفعله المهلة؟** لا توقف العمل. قلت «لن أنتظر»، والشركة قد تكمل وتصنع البوليصة. **انتهاء المهلة يعني «لا أعرف»، لا «فشل».** احفظ هذه الجملة، فالدرس الرابع مبني عليها.',
        'The courier does not answer. There is no error, and no reply. Your program has been standing at an `await` for an hour, and the page says “Loading…”. **A promise that never settles is caught by no `try`.**\n\nSo each wait for something outside your program has a limit. Yesterday we wrote two lines with two faults. This is the sound version:\n\n```js\nasync function within(ms, promise) {\n  let timer;\n  const late = new Promise((_, reject) => {\n    timer = setTimeout(() => reject(new Error(`no answer in ${ms} ms`)), ms);\n  });\n  try { return await Promise.race([promise, late]); }\n  finally { clearTimeout(timer); }\n}\n\nconst label = await within(5000, makeLabel(order));\n```\n\n- **The first fault: the alarm stayed.** The answer came after one second, the timer lived for four more, and a Node program does not end before it. So there is a `clearTimeout` in the `finally`.\n- **The second fault: a message that says nothing.** “too slow” does not tell how long or what. Write the number.\n\n**How long is the limit?** Look at the real times, and take well above the slow ones. A limit that is too short is a mistake as well: it kills answers that were on their way.\n\n| | A fair limit to begin with |\n|---|---|\n| something that a visitor looks at | 5 – 10 seconds |\n| a program at night | 30 seconds for a request |\n| a language model that writes a long text | a minute, or more |\n\n**And what does the limit not do?** It does not stop the work. You said “I will not wait”, and the company may go on and make the label. **When the time is up it means “I do not know”, and not “it failed”.** Keep this sentence: lesson four is built on it.'),
      `async function within(ms, promise) {
  let timer;
  const late = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(\`no answer in \${ms} ms\`)), ms); });
  try { return await Promise.race([promise, late]); }
  finally { clearTimeout(timer); }
}
const courier = (name, ms) => new Promise(ready => setTimeout(() => {
  console.log(\`   (\${name} has made the label)\`);
  ready(\`label from \${name}\`);
}, ms));

(async () => {
  console.log(await within(40, courier("Swift", 5)));
  try { await within(20, courier("Camel", 45)); }
  catch (error) { console.log("Camel:", error.message); }
  // look at the last line: Camel made it all the same
})();`,
      B('مهلة واحدة حول أربعين طلباً: واحد بطيء يُسقط تسعة وثلاثين سليماً. المهلة حول **كل طلب**، ومعها مهلة أكبر للعمل كله إن احتجت.', 'One limit around forty requests: a slow one brings down thirty-nine good ones. The limit goes around **each request**, with a larger one around the whole job if you need it.'), { run: 'js' }),
    L(B('توقف فعلاً', 'Really stop'),
      B('غيّر الزائر رأيه، أو أغلق النافذة، أو انتهت المهلة. والعمل ما زال يجري. للإيقاف أداة واحدة في اللغة كلها: جهاز تحكم ومعه إشارة.\n\n```js\nconst control = new AbortController();\n\nloadReport({ signal: control.signal });     // give the signal to the work\ncancel.onclick = () => control.abort();      // and keep the button\n```\n\n‏`signal` لا توقف شيئاً بنفسها. هي **لمبة** يراها من أخذها، وعليه أن يتصرف. ‏`fetch` تفهمها، وقراءة الملفات في Node، و`addEventListener`. وكودك أنت؟ تكتبه بسطر بين الخطوات:\n\n```js\nasync function makeAll(orders, signal) {\n  for (const order of orders) {\n    signal?.throwIfAborted();                // stop here, between two orders\n    await makeLabel(order);\n  }\n}\n```\n\nقف **بين** الطلبات لا في وسط واحد، وإلا بقي نصف عمل.\n\n**والإيقاف ليس عطلاً.** يأتي كخطأ اسمه `AbortError`، ولا يستحق رسالة حمراء:\n\n```js\ncatch (error) {\n  if (error.name === "AbortError") return;     // we wanted this\n  show("The report did not load");\n}\n```\n\n**وهديتان جاهزتان:**\n\n```js\nAbortSignal.timeout(5000)                       // a signal that fires by itself\nAbortSignal.any([control.signal, AbortSignal.timeout(5000)])   // whichever comes first\n```\n\nخطأ المهلة منها اسمه `TimeoutError`، فتفرق بين «ضغط الزائر إلغاء» و«لم يرد أحد».\n\n**واستعمال لا يتوقعه أحد: حذف المستمعين دفعة واحدة.** أعطِ الإشارة نفسها لخمسة مستمعين `{ signal }`، وحين تغلق النافذة سطر واحد: `control.abort()`.\n\nالجهاز لمرة واحدة. بعد `abort` اصنع جديداً.',
        'The visitor changed their mind, or closed the window, or the time is up. And the work is still running. For stopping there is one tool in the whole language: a control, and a signal that belongs to it.\n\n```js\nconst control = new AbortController();\n\nloadReport({ signal: control.signal });     // give the signal to the work\ncancel.onclick = () => control.abort();      // and keep the button\n```\n\nThe `signal` stops nothing by itself. It is a **lamp** that is seen by those who took it, and they have to act. `fetch` understands it, and reading files in Node, and `addEventListener`. And your own code? You write one line between the steps:\n\n```js\nasync function makeAll(orders, signal) {\n  for (const order of orders) {\n    signal?.throwIfAborted();                // stop here, between two orders\n    await makeLabel(order);\n  }\n}\n```\n\nStop **between** the orders and not in the middle of one, or half a job is left.\n\n**And stopping is no failure.** It comes as an error called `AbortError`, and it is not worth a red message:\n\n```js\ncatch (error) {\n  if (error.name === "AbortError") return;     // we wanted this\n  show("The report did not load");\n}\n```\n\n**And two presents that are ready:**\n\n```js\nAbortSignal.timeout(5000)                       // a signal that fires by itself\nAbortSignal.any([control.signal, AbortSignal.timeout(5000)])   // whichever comes first\n```\n\nThe error of this limit is called `TimeoutError`, so you can tell “the visitor pressed cancel” from “nobody answered”.\n\n**And a use that nobody expects: to remove listeners all at once.** Give the same signal to five listeners, with `{ signal }`, and when the window closes one line is enough: `control.abort()`.\n\nA control works once. After an `abort`, make a new one.'),
      `const wait = ms => new Promise(ready => setTimeout(ready, ms));
async function makeAll(ids, signal) {
  for (const id of ids) {
    signal?.throwIfAborted();
    await wait(8);
    console.log("   label", id);
  }
  return "all done";
}

(async () => {
  const control = new AbortController();
  setTimeout(() => control.abort(), 20);          // somebody presses “cancel”
  try { console.log(await makeAll([1041, 1042, 1043, 1044, 1045], control.signal)); }
  catch (error) { console.log(error.name === "AbortError" ? "stopped, as you wished" : \`failed: \${error.message}\`); }

  console.log(await makeAll([1046]));             // without a signal it works as before
})();`,
      B('أعطيت الإشارة لأول سؤال ونسيت الثاني: «إلغاء» تُخفي النافذة، والبرنامج يكمل في الخلف ويكتب. مرر `signal` إلى كل دالة ينتظرها العمل.', 'You gave the signal to the first question and forgot the second: “cancel” hides the window, and the program goes on behind it and writes. Hand the `signal` to each function that the work waits for.'), { run: 'js' }),
    L(B('الجواب القديم وصل أخيراً', 'The old answer came last'),
      B('كتب سامي في البحث `ye` ثم أكملها `yemen`. خرج سؤالان. الأول يبحث في أشياء كثيرة، فهو أبطأ:\n\n```text\nask "ye"     ─────────────────────► 400 ms   draws the list for "ye"\nask "yemen"       ─────► 90 ms                draws the list for "yemen"\n```\n\nفي الخانة `yemen`، وعلى الشاشة نتائج `ye`. **آخر من وصل كتب فوق الأحدث.** لا خطأ في الكونسول، والعيب يظهر ويختفي مع سرعة الشبكة.\n\nالانتظار حتى تتوقف الكتابة (من الأسبوع الماضي) يقلل هذا ولا يمنعه. يمنعه أحد سطرين:\n\n**1. رقم لكل سؤال.** ارسم فقط إن كنت ما زلت الأخير:\n\n```js\nlet latest = 0;\nasync function search(word) {\n  const mine = ++latest;\n  const found = await ask(word);\n  if (mine !== latest) return;          // somebody asked after me\n  draw(found);\n}\n```\n\n**2. أوقف القديم.** أفضل إن كان السؤال يكلف:\n\n```js\nlet control;\nasync function search(word) {\n  control?.abort();\n  control = new AbortController();\n  draw(await ask(word, control.signal));\n}\n```\n\nوالثاني يحتاج إلى `catch` تتجاهل `AbortError`.\n\n**القاعدة أكبر من البحث.** بعد كل `await` تغيّر العالم: انتقل الزائر إلى طلب آخر، أو أُغلقت النافذة، أو حُذف الصف. قبل أن تكتب على الشاشة اسأل: **هل ما زال هذا الجواب مطلوباً؟**\n\n```js\nconst details = await getOrder(id);\nif (openOrder !== id) return;           // another order is open now\n```\n\nوللسبب نفسه خذ ما تحتاج إليه من الصفحة **قبل** `await`، لا بعدها. بعد حدث الضغط مثلاً تصير `event.currentTarget` هي `null`.',
        'Sami typed `ye` into the search, and then finished it: `yemen`. Two questions went out. The first looks through many more things, so it is slower:\n\n```text\nask "ye"     ─────────────────────► 400 ms   draws the list for "ye"\nask "yemen"       ─────► 90 ms                draws the list for "yemen"\n```\n\nThe field says `yemen`, and the screen shows the results of `ye`. **The last to arrive wrote over the newest.** There is no error in the console, and the fault comes and goes with the speed of the network.\n\nWaiting until the typing stops (last week) makes this rarer and does not prevent it. One of these two does:\n\n**1. A number for each question.** Draw only if you are still the last one:\n\n```js\nlet latest = 0;\nasync function search(word) {\n  const mine = ++latest;\n  const found = await ask(word);\n  if (mine !== latest) return;          // somebody asked after me\n  draw(found);\n}\n```\n\n**2. Stop the old one.** It is better when a question costs something:\n\n```js\nlet control;\nasync function search(word) {\n  control?.abort();\n  control = new AbortController();\n  draw(await ask(word, control.signal));\n}\n```\n\nAnd the second needs a `catch` that ignores an `AbortError`.\n\n**The rule is larger than a search.** After each `await` the world has changed: the visitor went to another order, the window was closed, or the row was removed. Before you write to the screen, ask: **is this answer still wanted?**\n\n```js\nconst details = await getOrder(id);\nif (openOrder !== id) return;           // another order is open now\n```\n\nAnd for the same reason take what you need from the page **before** the `await`, and not after it. After the event of a press, for example, `event.currentTarget` has become `null`.'),
      `const ask = (word, ms) => new Promise(ready => setTimeout(() => ready(\`results for “\${word}”\`), ms));
let screen = "";

async function careless(word, ms) { screen = await ask(word, ms); }

let latest = 0;
async function careful(word, ms) {
  const mine = ++latest;
  const found = await ask(word, ms);
  if (mine !== latest) return;
  screen = found;
}

(async () => {
  await Promise.all([careless("ye", 30), careless("yemen", 5)]);
  console.log("careless:", screen);
  await Promise.all([careful("ye", 30), careful("yemen", 5)]);
  console.log("careful: ", screen);
})();`,
      B('لا تراه أبداً على جهازك، فالشبكة عندك سريعة ومتساوية. جرّب البحث بجواب أول بطيء عمداً: سطر واحد فيه `await wait(word.length < 3 ? 2000 : 50)`.', 'You never see it on your own computer, where the network is fast and even. Try the search with a first answer that is slow on purpose, with one line: `await wait(word.length < 3 ? 2000 : 50)`.'), { run: 'js' }),
    L(B('مرة أخرى، بعقل', 'Once more, with sense'),
      B('كثير من الأعطال يزول وحده: خادم يُعاد تشغيله، شبكة تقطعت ثانية. المحاولة الثانية تنجح. لكن `while (true)` تحوّل خادماً متعباً إلى خادم ميت.\n\n**السؤال الأول: هل تفيد الإعادة؟**\n\n| ما حدث | أعد؟ |\n|---|---|\n| لا رد، «مشغول»، «طلبات كثيرة» | نعم، بعد انتظار |\n| «العنوان ناقص»، «لا يوجد منتج كهذا» | لا. الجواب نفسه في كل مرة |\n| «كلمة المرور خطأ» | لا، وقد يُقفل الحساب |\n| خطأ في كودك (`TypeError`) | لا. أصلحه |\n\n**السؤال الثاني: هل الإعادة آمنة؟** قراءة؟ أعدها كما تشاء. كتابة؟ تذكّر: انتهاء المهلة يعني «لا أعرف». ربما صُنعت البوليصة. لا تُعِد كتابة إلا ومعها **المفتاح نفسه**، كما فعلت في صفحة الطلب.\n\n**السؤال الثالث: كم تنتظر؟** كل مرة ضعف التي قبلها، فيجد الخادم وقتاً ليقوم. وأضف قليلاً من العشوائية: ألف جهاز فشلت في اللحظة نفسها، ولو انتظر كل منها ثانيتين بالضبط لعادت **كلها معاً**.\n\n```js\nasync function retry(work, { tries = 4, first = 500 } = {}) {\n  for (let n = 1; ; n += 1) {\n    try { return await work(n); }\n    catch (error) {\n      if (n === tries || !error.temporary) throw error;\n      const ms = first * 2 ** (n - 1);                    // 500, 1000, 2000\n      await wait(ms / 2 + Math.random() * ms / 2);         // between the half and the whole\n    }\n  }\n}\n\nconst label = await retry(() => within(5000, makeLabel(order, key)));\n```\n\nانظر إلى ترتيب السطر الأخير: **المهلة داخل كل محاولة**، والإعادة حولها. والمفتاح صُنع قبلهما.\n\n**وله نهاية.** أربع محاولات ثم خطأ حقيقي يراه إنسان. و`temporary` هنا اسم اخترناه نحن. من يعرف الخدمة يقرر أي أخطائها مؤقت. مع الواجهات نقرؤه من رقم الرد، الأسبوع القادم.',
        'Many failures go away by themselves: a server that is starting again, a network that was gone for a second. The second try works. But a `while (true)` turns a tired server into a dead one.\n\n**The first question: does trying again help?**\n\n| What happened | Again? |\n|---|---|\n| no answer, “busy”, “too many requests” | yes, after a wait |\n| “the address is not complete”, “no such product” | no. It is the same answer each time |\n| “wrong password” | no, and the account may get locked |\n| a mistake in your code (`TypeError`) | no. Repair it |\n\n**The second question: is it safe?** Reading? As often as you like. Writing? Remember that “the time is up” means “I do not know”. Perhaps the label was made. Never repeat a write without **the same key**, as you did in the order page.\n\n**The third question: how long do you wait?** Each time twice as long as before, so that the server has time to get up. And add a little chance: a thousand devices failed at the same moment, and if each waited exactly two seconds, they would come back **all together**.\n\n```js\nasync function retry(work, { tries = 4, first = 500 } = {}) {\n  for (let n = 1; ; n += 1) {\n    try { return await work(n); }\n    catch (error) {\n      if (n === tries || !error.temporary) throw error;\n      const ms = first * 2 ** (n - 1);                    // 500, 1000, 2000\n      await wait(ms / 2 + Math.random() * ms / 2);         // between the half and the whole\n    }\n  }\n}\n\nconst label = await retry(() => within(5000, makeLabel(order, key)));\n```\n\nLook at the order in the last line: **the time limit is inside each try**, and the repeating is around it. And the key was made before both.\n\n**And it has an end.** Four tries, and then a real error that a person sees. `temporary` is a name that we chose ourselves here. Those who know the service decide which of its errors pass. With APIs we read it from the number of the reply, next week.'),
      `const wait = ms => new Promise(ready => setTimeout(ready, ms));
async function retry(work, { tries = 4, first = 4 } = {}) {
  for (let n = 1; ; n += 1) {
    try { return await work(n); }
    catch (error) {
      console.log(\`   try \${n}: \${error.message}\`);
      if (n === tries || !error.temporary) throw error;
      const ms = first * 2 ** (n - 1);
      await wait(ms / 2 + Math.random() * ms / 2);
    }
  }
}
const fail = (text, temporary) => { throw Object.assign(new Error(text), { temporary }); };

(async () => {
  console.log(await retry(async n => n < 3 ? fail("busy", true) : "label L-1042"));
  await retry(async () => fail("the address is not complete", false)).catch(() => console.log("given up at once: a person has to look"));
  await retry(async () => fail("busy", true)).catch(() => console.log("given up after four tries"));
})();`,
      B('إعادة داخل إعادة: دالتك تعيد 4 مرات، والمكتبة تحتها 4، وn8n فوقها 3. فشل واحد صار 48 طلباً. اجعلها في طبقة واحدة، وأطفئ الباقي.', 'A retry inside a retry: your function tries 4 times, the library below it 4, and n8n above it 3. One failure became 48 requests. Keep it in one layer, and switch the others off.'), { run: 'js' }),
    L(B('تذكّر الوعد نفسه', 'Remember the promise itself'),
      B('ست بطاقات في اللوحة، وكلها تحتاج إلى سعر الصرف. ست مرات السؤال نفسه. تحفظ الجواب:\n\n```js\nlet rate;\nasync function getRate() {\n  if (rate === undefined) rate = await askBank();\n  return rate;\n}\n```\n\nوما زالت ستة أسئلة! البطاقات الست نادتها **قبل أن يصل أول جواب**، فوجدت كلها `undefined`. الباب نفسه من درس أمس.\n\nالعلاج أجمل ما في الوعود: **احفظ الوعد، لا الجواب.** هو موجود من أول لحظة:\n\n```js\nlet rate;\nfunction getRate() {\n  rate ??= askBank();          // no await: the first call starts it, the others share it\n  return rate;\n}\n```\n\nالبنك سُئل مرة، والستة ينتظرون الرقم نفسه.\n\n**وفيه فخ كبير.** فشل البنك مرة، فصار المحفوظ وعداً **فاشلاً**. كل من يسأل بعدها يأخذ الفشل نفسه، حتى لو عاد البنك بعد ثانية. فانسَ الفاشل:\n\n```js\nfunction getRate() {\n  rate ??= askBank().catch(error => { rate = undefined; throw error; });\n  return rate;\n}\n```\n\nمن كان ينتظر يأخذ الخطأ، ومن يأتي بعده يسأل من جديد.\n\n**والنسيان بالوقت.** سعر الصرف من الصباح لا ينفع في المساء. احفظ معه متى، ولكل مفتاح سطر:\n\n```js\nconst kept = new Map();\nfunction remember(key, ms, get) {\n  const old = kept.get(key);\n  if (old && Date.now() - old.at < ms) return old.promise;\n  const promise = get();\n  kept.set(key, { promise, at: Date.now() });\n  promise.catch(() => { if (kept.get(key)?.promise === promise) kept.delete(key); });\n  return promise;\n}\n```\n\nلماذا الشرط قبل `delete`؟ ربما وضع أحد وعداً أحدث مكانه في الأثناء. لا تحذف ما ليس لك.\n\n**ولا تتذكر** ما يختلف من شخص لآخر بلا أن تضع الشخص في المفتاح، ولا رصيد المخزون لحظة البيع.',
        'There are six cards on the board, and all need the exchange rate. That is the same question six times. So you keep the answer:\n\n```js\nlet rate;\nasync function getRate() {\n  if (rate === undefined) rate = await askBank();\n  return rate;\n}\n```\n\nAnd there are still six questions! The six cards called it **before the first answer came**, and all found `undefined`. It is the same door as in yesterday\'s lesson.\n\nThe cure is the nicest thing about promises: **keep the promise, and not the answer.** It is there from the first moment:\n\n```js\nlet rate;\nfunction getRate() {\n  rate ??= askBank();          // no await: the first call starts it, the others share it\n  return rate;\n}\n```\n\nThe bank was asked once, and all six wait for the same number.\n\n**And it has a large trap.** The bank failed once, and now what you keep is a promise that **failed**. All who ask after that get the same failure, even if the bank is back a second later. So forget one that failed:\n\n```js\nfunction getRate() {\n  rate ??= askBank().catch(error => { rate = undefined; throw error; });\n  return rate;\n}\n```\n\nThose who were waiting get the error, and those who come later ask again.\n\n**And forgetting by the clock.** The rate of this morning is of no use in the evening. Keep the time with it, and a line for each key:\n\n```js\nconst kept = new Map();\nfunction remember(key, ms, get) {\n  const old = kept.get(key);\n  if (old && Date.now() - old.at < ms) return old.promise;\n  const promise = get();\n  kept.set(key, { promise, at: Date.now() });\n  promise.catch(() => { if (kept.get(key)?.promise === promise) kept.delete(key); });\n  return promise;\n}\n```\n\nWhy the condition before the `delete`? Somebody may have put a newer promise in its place meanwhile. Do not delete what is not yours.\n\n**And do not remember** what differs from one person to another without the person in the key, nor the stock at the moment of a sale.'),
      `let asked = 0, down = false;
const askBank = async () => {
  asked += 1;
  await new Promise(ready => setTimeout(ready, 5));
  if (down) throw new Error("the bank is down");
  return 3.75;
};

let rate;
const getRate = () => rate ??= askBank().catch(error => { rate = undefined; throw error; });

(async () => {
  down = true;
  const first = await Promise.allSettled([getRate(), getRate(), getRate()]);
  console.log("bank down:", first.map(r => r.status), "questions:", asked);

  down = false;
  console.log("a second later:", await Promise.all([getRate(), getRate(), getRate()]), "questions:", asked);
})();`,
      B('حفظت «طلبات العميل» بمفتاح `"orders"`، فرأى فهد طلبات ريم. كل ما يغيّر الجواب يدخل في المفتاح: `orders:7`.', 'You kept “the customer\'s orders” with the key `"orders"`, and Fahad saw Reem\'s. All that changes the answer belongs in the key: `orders:7`.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول احذف سطر `finally` واكتب الملف في Node بمهلة 5000 بدل 40. كم بقي البرنامج مفتوحاً بعد آخر سطر؟', 'In the first example take the line `finally` away and run it as a file in Node, with a limit of 5000 in place of the 40. How long does the program stay open after the last line?', 'خمس ثوانٍ تقريباً: المنبه حي. ومع `finally` ينتهي فوراً.', 'About five seconds: the alarm is alive. With the `finally` it ends at once.'),
    P('في مثال الإيقاف غيّر 20 إلى 100. ثم إلى 0. كم بوليصة خرجت في كل مرة؟', 'In the example of stopping change the 20 to 100, and then to 0. How many labels came out each time?', '‏5 مع 100. ومع 0 واحدة: بدأت قبل الضغط، فاكتملت.', '5 with 100. And with 0 just one: it began before the press, so it was finished.'),
    P('في مثال البحث اجعل `ye` أسرع من `yemen`. هل بقي فرق بين النسختين؟', 'In the example of the search let `ye` be faster than `yemen`. Is there still a difference between the two?', 'لا. لهذا يختفي العيب حين تكون الشبكة متساوية.', 'No. This is why the fault hides when the network is even.'),
    P('في مثال الإعادة اطبع `ms` قبل الانتظار، وشغّل ثلاث مرات. ما الثابت وما المتغير؟', 'In the example of trying again print `ms` before the wait, and run it three times. What stays the same, and what changes?', '‏4 ثم 8 ثم 16 ثابتة، والانتظار الفعلي يختلف بينها وبين نصفها.', '4, 8 and 16 stay. The real wait differs, between the half and the whole.'),
    P('في المثال الأخير احذف `rate = undefined;`. ماذا حدث في السطر الثاني والبنك يعمل؟', 'In the last example take `rate = undefined;` away. What happened in the second line, with the bank working?', 'خطأ «the bank is down» مرة أخرى: الفشل محفوظ إلى الأبد.', 'The error “the bank is down” again: the failure is kept forever.'),
    P('افتح عقدة HTTP Request في n8n وابحث عن: `Timeout` في Options، و`Retry On Fail` في Settings. ما القيم عندك؟', 'Open an HTTP Request node in n8n and look for `Timeout` in its Options and `Retry On Fail` in its Settings. What are the values there?', '‏`Timeout` تضيفه بنفسك، والإعادة مطفأة حتى تشغّلها وتختار العدد والانتظار.', 'You add `Timeout` yourself. Trying again is off until you switch it on, and choose how often and how long to wait.')
  ],
  drills: [
    D(B('اكتب `within(ms, promise, what)`: تعيد جواب الوعد، أو تفشل بعد `ms` برسالة `what: no answer in 20 ms` (بالرقم الذي أُعطي). وخطأ الوعد نفسه يمر كما هو. والمنبه يُطفأ في كل الحالات.', 'Write `within(ms, promise, what)`: it returns the answer of the promise, or fails after `ms` with the message `what: no answer in 20 ms` (with the number it was given). An error of the promise itself goes through as it is. And the alarm is switched off in all cases.'),
      `function within(ms, promise, what) {
  const late = new Promise((_, reject) => setTimeout(() => reject(new Error("too slow")), ms));
  return Promise.race([promise, late]);
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const alarms = new Set(), set = setTimeout, clear = clearTimeout
setTimeout = (f, ms, ...a) => { const t = set(() => { alarms.delete(t); f(...a) }, ms); alarms.add(t); return t }
clearTimeout = t => { alarms.delete(t); clear(t) }
const how = p => p.then(v => v, e => e.message)
let r1, r2, r3, left
try {
  r1 = await how(within(3000, Promise.resolve('L-1'), 'Swift'))
  r2 = await how(within(3000, Promise.reject(new Error('no address')), 'Swift'))
  left = alarms.size
  r3 = await how(within(20, new Promise(() => {}), 'Camel'))
} finally { for (const t of alarms) clear(t); setTimeout = set; clearTimeout = clear }
expect(r1, 'L-1', 'an answer in time')
expect(r2, 'no address', 'an error in time')
expect(left, 0, 'alarms that are still set')
expect(r3, 'Camel: no answer in 20 ms', 'no answer')` },
      [B('احفظ رقم المؤقت في `let timer` خارج الوعد.', 'Keep the number of the timer in a `let timer` outside the promise.'), B('‏`try { return await Promise.race(…) } finally { clearTimeout(timer) }` في دالة `async`.', '`try { return await Promise.race(…) } finally { clearTimeout(timer) }` in an `async` function.')],
      `async function within(ms, promise, what) {
  let timer;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(\`\${what}: no answer in \${ms} ms\`)), ms);
  });
  try { return await Promise.race([promise, late]); }
  finally { clearTimeout(timer); }
}`),
    D(B('اكتب `latestOnly(ask, draw)`: تعيد دالة `search(word)` تسأل `ask(word)` وترسم جوابها بـ`draw` **فقط إن لم يأتِ سؤال أحدث**. وخطأ سؤال قديم لا يهم أحداً، فلا يخرج. أما خطأ الأحدث فيخرج.', 'Write `latestOnly(ask, draw)`: it returns a function `search(word)` that asks `ask(word)` and draws the answer with `draw` **only if no newer question came**. An error of an old question is of no interest, and does not get out. But an error of the newest one does.'),
      `function latestOnly(ask, draw) {
  return async word => {
    draw(await ask(word));
  };
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const times = { ye: 25, yemen: 4, bad: 20, house: 3 }
const ask = async w => { await pause(times[w]); if (w === 'bad') throw new Error('down'); return w.toUpperCase() }
const drawn = [], search = latestOnly(ask, x => drawn.push(x))
await Promise.all([search('ye'), search('yemen')]); expect(drawn, ['YEMEN'], 'ye, then yemen')
await search('house'); expect(drawn, ['YEMEN', 'HOUSE'], 'and then house')
const r = await Promise.allSettled([search('bad'), search('house')]); expect([r.map(x => x.status), drawn.length], [['fulfilled', 'fulfilled'], 3], 'an old question that fails')
expect((await Promise.allSettled([search('bad')]))[0].reason?.message, 'down', 'the newest one fails')
const b = []; const other = latestOnly(ask, x => b.push(x)); await Promise.all([other('yemen'), search('house')]); expect(b, ['YEMEN'], 'two search fields do not know each other')` },
      [B('‏`let latest = 0` داخل `latestOnly`، و`const mine = ++latest` في كل نداء.', 'A `let latest = 0` inside `latestOnly`, and a `const mine = ++latest` at each call.'), B('في `catch`: إن كان `mine !== latest` فاخرج، وإلا `throw error`.', 'In the `catch`: if `mine !== latest`, return. Else `throw error`.')],
      `function latestOnly(ask, draw) {
  let latest = 0;
  return async word => {
    const mine = ++latest;
    let found;
    try { found = await ask(word); }
    catch (error) {
      if (mine !== latest) return;
      throw error;
    }
    if (mine === latest) draw(found);
  };
}`),
    D(B('اكتب `retry(work, tries, wait)`: تنادي `work(n)` حيث `n` رقم المحاولة. تعيد عند خطأ فيه `temporary: true` فقط، وبين المحاولات `await wait(ms)` بالأزمنة 100 ثم 200 ثم 400. وبعد `tries` محاولات يخرج آخر خطأ.', 'Write `retry(work, tries, wait)`: it calls `work(n)`, where `n` is the number of the try. It tries again only after an error with `temporary: true`, with an `await wait(ms)` of 100, then 200, then 400 between the tries. After `tries` tries the last error gets out.'),
      `async function retry(work, tries, wait) {
  for (let n = 0; n < tries; n += 1) {
    try { return work(n); }
    catch { await wait(100); }
  }
}`,
      { test: `const run = async (answers, tries) => { const waits = [], seen = []; const r = await retry(async n => { seen.push(n); const a = answers[n - 1] ?? answers.at(-1); if (a instanceof Error) throw a; return a }, tries, async ms => { waits.push(ms) }).then(v => v, e => 'error: ' + e?.message); return [r, seen, waits] }
const busy = Object.assign(new Error('busy'), { temporary: true }), bad = new Error('no address')
expect(await run(['L-1'], 4), ['L-1', [1], []], 'good at once: answer, tries, waits')
expect(await run([busy, busy, 'L-1'], 4), ['L-1', [1, 2, 3], [100, 200]], 'busy twice')
expect(await run([busy], 4), ['error: busy', [1, 2, 3, 4], [100, 200, 400]], 'always busy')
expect(await run([busy, bad, 'L-1'], 4), ['error: no address', [1, 2], [100]], 'busy, and then a bad address')` },
      [B('‏`return await work(n)`: بدون `await` لا تلتقط `try` شيئاً.', '`return await work(n)`: without the `await` the `try` catches nothing.'), B('ابدأ `n` من 1، و`if (n === tries || !error.temporary) throw error;`.', 'Start `n` at 1, and `if (n === tries || !error.temporary) throw error;`.')],
      `async function retry(work, tries, wait) {
  for (let n = 1; ; n += 1) {
    try { return await work(n); }
    catch (error) {
      if (n === tries || !error.temporary) throw error;
      await wait(100 * 2 ** (n - 1));
    }
  }
}`),
    D(B('اكتب `remember(get)`: تعيد دالة `(key)` تنادي `get(key)` مرة واحدة لكل مفتاح، ولو جاء النداءات معاً. والفشل لا يُحفظ: من يسأل بعده يسأل من جديد.', 'Write `remember(get)`: it returns a function `(key)` that calls `get(key)` once for each key, even when the calls come together. A failure is not kept: those who ask after it ask again.'),
      `function remember(get) {
  const kept = new Map();
  return async key => {
    if (!kept.has(key)) kept.set(key, await get(key));
    return kept.get(key);
  };
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
let asked = [], down = false
const get = async key => { asked.push(key); await pause(4); if (down) throw new Error('down'); return key + '!' }
const price = remember(get)
expect(await Promise.all([price('house'), price('house'), price('decaf')]), ['house!', 'house!', 'decaf!'], 'three calls at once')
expect(asked, ['house', 'decaf'], 'questions')
await price('house'); expect(asked.length, 2, 'questions after one more call')
down = true; asked = []
expect((await Promise.allSettled([price('gift'), price('gift')])).map(r => r.status), ['rejected', 'rejected'], 'the server is down')
expect(asked, ['gift'], 'questions while it is down')
down = false; expect(await price('gift'), 'gift!', 'the server is back')` },
      [B('ضع في `Map` الوعد نفسه، بلا `await`.', 'Put the promise itself into the `Map`, without an `await`.'), B('عند الفشل: `kept.delete(key)`، ثم ارمِ الخطأ من جديد.', 'On failure: `kept.delete(key)`, and then throw the error again.')],
      `function remember(get) {
  const kept = new Map();
  return key => {
    if (!kept.has(key)) {
      kept.set(key, get(key).catch(error => {
        kept.delete(key);
        throw error;
      }));
    }
    return kept.get(key);
  };
}`),
    D(B('اكتب `makeAll(ids, make, signal)`: تصنع البوالص واحدة بعد أخرى، وتعيد `{ made, stopped }`. إن أُوقفت الإشارة فلا تبدأ التالية، وتعيد ما صُنع مع `stopped: true`. وأي خطأ آخر من `make` يخرج. والإشارة قد لا تُعطى.', 'Write `makeAll(ids, make, signal)`: it makes the labels one after the other, and returns `{ made, stopped }`. When the signal is aborted, it does not begin the next one, and returns what was made with `stopped: true`. Any other error of `make` gets out. And the signal may not be given at all.'),
      `async function makeAll(ids, make, signal) {
  const made = await Promise.all(ids.map(make));
  return { made, stopped: signal.aborted };
}`,
      { test: `const make = async id => { if (id === 9) throw new Error('no address'); began.push(id); await new Promise(r => setTimeout(r, 2)); if (id === stopAt) s.stop(); return 'L-' + id }
const control = () => { const listeners = []; const signal = { aborted: false, reason: undefined, addEventListener: (n, f) => listeners.push(f), removeEventListener() {}, throwIfAborted() { if (signal.aborted) throw signal.reason } }; return { signal, stop() { signal.aborted = true; signal.reason = Object.assign(new Error('stopped'), { name: 'AbortError' }); listeners.forEach(f => f()) } } }
let began = [], stopAt = 2, s = control()
expect(await makeAll([1, 2, 3, 4], make, s.signal), { made: ['L-1', 'L-2'], stopped: true }, 'stopped while 2 is made')
expect(began, [1, 2], 'labels that were begun')
stopAt = 0; expect(await makeAll([1, 2], make), { made: ['L-1', 'L-2'], stopped: false }, 'without a signal')
s = control(); s.stop(); began = []; expect([await makeAll([1], make, s.signal), began], [{ made: [], stopped: true }, []], 'stopped before the start')
let m = 'no error'; await makeAll([1, 9], make, control().signal).catch(e => { m = e.message }); expect(m, 'no address', 'another error')` },
      [B('‏`for…of`، وفي أوله `if (signal?.aborted) return { made, stopped: true };`.', 'A `for…of`, and at its start `if (signal?.aborted) return { made, stopped: true };`.'), B('لا تحتاج إلى `try`: لا ترمِ شيئاً، فقط أعد ما لديك.', 'You need no `try`: throw nothing, just return what you have.')],
      `async function makeAll(ids, make, signal) {
  const made = [];
  for (const id of ids) {
    if (signal?.aborted) return { made, stopped: true };
    made.push(await make(id));
  }
  return { made, stopped: false };
}`)
  ],
  code: [
    C(B('حقيبة الانتظار: أربع دوال لكل مشروع', 'The waiting kit: four functions for each project'), `// wait.mjs — small, without a library, and tried
export const wait = (ms, signal) => new Promise((resolve, reject) => {
  signal?.throwIfAborted();
  const stop = () => { clearTimeout(timer); reject(signal.reason); };
  const timer = setTimeout(() => { signal?.removeEventListener("abort", stop); resolve(); }, ms);
  signal?.addEventListener("abort", stop, { once: true });
});

export async function within(ms, promise, what = "the other side") {
  let timer;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error(\`\${what}: no answer in \${ms} ms\`), { temporary: true })), ms);
  });
  try { return await Promise.race([promise, late]); }
  finally { clearTimeout(timer); }
}

export async function retry(work, { tries = 4, first = 500, signal } = {}) {
  for (let n = 1; ; n += 1) {
    try { return await work(n); }
    catch (error) {
      if (n === tries || !error.temporary) throw error;
      const ms = first * 2 ** (n - 1);
      await wait(ms / 2 + Math.random() * ms / 2, signal);
    }
  }
}
// a write is repeated only with the same key:
// const key = \`label-\${order.id}\`;
// await retry(() => within(5000, courier.makeLabel(order, key), courier.name));`, { show: 1, lang: 'js' })
  ],
  words: [
    W('timeout', 'مهلة: أقصى مدة للانتظار', 'the longest time that you are willing to wait', 'Set a timeout of five seconds.'),
    W('abort', 'إيقاف عمل بدأ', 'to stop something that has begun', 'Abort the old search.'),
    W('give up', 'تتوقف عن المحاولة', 'to stop trying', 'Give up after four tries.'),
    W('stale', 'قديم لم يعد صحيحاً', 'old, and no longer right', 'A stale answer was drawn last.'),
    W('backoff', 'انتظار يطول مع كل محاولة', 'a wait that gets longer after each failure', 'Retry with backoff: 1, 2, 4 seconds.'),
    W('jitter', 'عشوائية صغيرة في الانتظار', 'a little chance added to a wait, so that not all come at once', 'Jitter keeps the devices apart.')
  ],
  read: [
    R('MDN: AbortController', 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController', 'المثال الأول: زر يوقف تحميل فيديو. اقرأه بعد الدرس الثاني.', 'The first example is a button that stops the loading of a video. Read it after lesson two.'),
    R('AWS: Exponential backoff and jitter', 'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/', 'لماذا العشوائية، برسوم من تجارب. اقرأ الرسوم والخلاصة فقط.', 'Why chance helps, with drawings from trials. Read only the drawings and the end.')
  ],
  challenge: B('أعطِ صفحة الطلب من الأسبوع الماضي مهلة: إن لم يصل رد في ثماني ثوانٍ فالرسالة «لا نعرف إن كان طلبك وصل»، لا «فشل». وزر «حاول مرة أخرى» يرسل بالمفتاح نفسه. ثم اسأل شخصاً: ماذا تفهم من الرسالتين؟ وأيهما يجعلك تتصل بالمتجر؟',
        'Give last week\'s order page a time limit: if there is no answer in eight seconds, the message is “we do not know whether your order arrived”, and not “failed”. And the button “Try again” sends it with the same key. Then ask somebody: what do you understand from the two messages? And which one makes you phone the shop?'),
  quiz: [
    T(B('أي خطأ (`error.name`) يأتي حين يوقف أحد العمل بـ`control.abort()`؟', 'Which error (`error.name`) comes when somebody stops the work with `control.abort()`?'), ['AbortError'], B('وهو ما أردناه، فلا نعرض له رسالة حمراء على الشاشة.', 'It is what we wanted, so it gets no red message.'), {}),
    T(B('الانتظار يتضاعف: 500 ثم 1000. كم يكون قبل المحاولة الرابعة؟', 'The wait doubles each time: 500, and then 1000. How long is it before the fourth try?'), ['2000', '2000 ms'], B('ثلاثة انتظارات بين أربع محاولات: 500 و1000 و2000.', 'There are three waits between four tries: 500, 1000 and 2000.'), {}),
    T(B('كم مرة سُئل البنك؟\n\n```js\nlet asked = 0, rate;\nconst ask = async () => { asked += 1; return 3.75; };\nconst getRate = () => rate ??= ask();\nPromise.all([getRate(), getRate(), getRate()]).then(() => console.log(asked));\n```', 'How often was the bank asked?\n\n```js\nlet asked = 0, rate;\nconst ask = async () => { asked += 1; return 3.75; };\nconst getRate = () => rate ??= ask();\nPromise.all([getRate(), getRate(), getRate()]).then(() => console.log(asked));\n```'), ['1', 'once'], B('حُفظ الوعد نفسه من أول نداء، فاشترك فيه الثلاثة.', 'The promise itself was kept at the first call, and all three share it.'), {}),
    Q(B('انتهت مهلة صنع بوليصة. ماذا تعرف الآن؟', 'The time for making a label is up. What do you know now?'), [
      B('لا أعرف هل صُنعت', 'I do not know if it was made'),
      B('لم تُصنع البوليصة', 'the label was never made'),
      B('صُنعت مرتين', 'it was made twice'),
      B('الشركة أغلقت', 'the company is closed')
    ], B('توقفت عن الانتظار، ولم يتوقف العمل. أعد بالمفتاح نفسه.', 'You stopped waiting, and the work did not stop. Try again with the same key.')),
    Q(B('في الخانة `yemen` وعلى الشاشة نتائج `ye`. ما السبب الأقرب؟', 'The field says `yemen`, and the screen shows the results of `ye`. What is the most likely reason?'), [
      B('الجواب الأقدم وصل متأخراً', 'the older answer came late'),
      B('الخادم أخطأ في البحث', 'the server searched wrongly'),
      B('الخانة لم تُقرأ', 'the field was not read'),
      B('المتصفح حفظ الصفحة', 'the browser kept the page')
    ], B('كل سؤال رسم حين وصل. ارسم جواب آخر سؤال وحده.', 'Each question drew when it came. Draw only the answer of the last one.')),
    Q(B('أي من هذه تعيد محاولته تلقائياً؟', 'Which of these do you try again automatically?'), [
      B('الخادم مشغول الآن', 'the server is busy now'),
      B('العنوان ينقصه الحي', 'the address has no district'),
      B('كلمة المرور خاطئة', 'the password is wrong'),
      B('‏`x is not a function`', '`x is not a function`')
    ], B('هو وحده قد يتغير جوابه بعد ثانيتين دون أن يصلح أحد شيئاً.', 'It alone may have another answer in two seconds, without anybody repairing anything.')),
    Q(B('لماذا نضيف عشوائية إلى مدة الانتظار؟', 'Why do we add a little chance to the wait?'), [
      B('كي لا تعود الأجهزة كلها معاً', 'so the devices do not all come back together'),
      B('كي لا يعرف الخادم من نحن', 'so the server does not know who we are'),
      B('كي تكون المحاولة أسرع دائماً', 'so that the next try is always faster'),
      B('لأن المؤقتات غير دقيقة أصلاً', 'because timers are not exact anyway')
    ], B('فشلت معاً، فلو انتظرت المدة نفسها لسقط الخادم مرة أخرى.', 'They failed together. With the same wait they would bring the server down again.')),
    Q(B('حفظت وعد سعر الصرف، وفشل مرة في الصباح. ماذا يحدث بقية اليوم إن لم تنتبه؟', 'You keep the promise of the exchange rate, and it failed once in the morning. What happens for the rest of the day if you are not careful?'), [
      B('يفشل كل من يسأل', 'all who ask get the failure'),
      B('يُسأل البنك كل مرة', 'the bank is asked each time'),
      B('يعود السعر القديم', 'the old rate comes back'),
      B('يُعاد السؤال وحده', 'it is asked again by itself')
    ], B('الوعد الفاشل يحتفظ بفشله. احذفه حين يفشل.', 'A promise that failed keeps its failure. Delete it when it fails.')),
    O(B('رتّب بناء نداء يُعتمد عليه من الخارج إلى الداخل: ماذا يُصنع أو يُنادى أولاً؟', 'Put in order how a call that you can rely on is made: what comes first?'), [
      B('يُصنع المفتاح', 'the key is made'),
      B('تبدأ محاولة', 'a try begins'),
      B('تبدأ مهلة هذه المحاولة', 'the time limit of this try begins'),
      B('تنتهي المهلة بلا رد', 'the time is up, without an answer'),
      B('انتظار يطول كل مرة', 'a wait, longer each time'),
      B('محاولة بالمفتاح نفسه', 'a try with the same key')
    ], B('المفتاح خارج الإعادة، والمهلة داخل كل محاولة وحدها.', 'The key is outside of the repeating, and the limit inside each try.'))
  ]
};
