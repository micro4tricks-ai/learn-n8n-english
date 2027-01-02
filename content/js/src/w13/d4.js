// JavaScript week 13, day 4 — many things together: all, allSettled, race and any, a limit of a few at a time, and turns for what must not happen twice at once.
// Checked 2027-01-02 in Node 24 and Edge. The times in lesson 4 were measured with the code of that lesson.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أعمال كثيرة معاً', 'Many things together'),
  goal: B('تختار بين `all` و`allSettled` و`any` و`race` بسؤال واحد، وتشغّل أربعين عملاً بأربعة في اللحظة، وتكتب تقريراً لا يخفي ما فشل، وتمنع بيع آخر علبة مرتين.',
        'You choose between `all`, `allSettled`, `any` and `race` with one question, run forty jobs with four at a moment, write a report that hides no failure, and keep the last box from being sold twice.'),
  learn: [
    L(B('كلها، أو لا شيء', 'All of them, or nothing'),
      B('صفحة المنتج تحتاج إلى السعر **و**المخزون **و**الصور. إن غاب واحد فلا معنى للصفحة. هذه `Promise.all`:\n\n```js\nconst [price, stock, photos] = await Promise.all([\n  getPrice(id),\n  getStock(id),\n  getPhotos(id)\n]);\n```\n\n- تأخذ مصفوفة وعود، وتعيد وعداً واحداً بمصفوفة الأجوبة.\n- **الأجوبة بترتيب ما أعطيت**، لا بترتيب الوصول. الأول أول، ولو وصل آخراً.\n- المصفوفة الفارغة تعطي `[]` فوراً. لا حاجة إلى شرط.\n\n**وإن فشل واحد؟** يفشل الكل **في اللحظة نفسها**، بذلك الخطأ. لا تنتظر البقية.\n\nوهنا ما يفاجئ الناس: **البقية لا تتوقف**. هي تعمل، وأجوبتها تُرمى. إن كان أحدها «أرسل رسالة» فالرسالة ستصل، وأنت تقول للعميل: فشل كل شيء.\n\nلذلك:\n\n| | `Promise.all`؟ |\n|---|---|\n| قراءة أشياء تحتاج إليها كلها | نعم |\n| إرسال أربعين رسالة | لا. ضاعت النتيجة عند أول فشل |\n| خطوات يُلغى بعضها إن فشل غيرها | لا. هي لا تُلغي شيئاً |\n\n**وتريد أسماء بدل الأماكن؟** مع ستة أشياء تصير المصفوفة لغزاً. دالة صغيرة:\n\n```js\nasync function allOf(object) {\n  const values = await Promise.all(Object.values(object));\n  return Object.fromEntries(Object.keys(object).map((key, i) => [key, values[i]]));\n}\nconst { price, stock } = await allOf({ price: getPrice(id), stock: getStock(id) });\n```',
        'The page of a product needs the price **and** the stock **and** the pictures. If one is missing, the page makes no sense. That is `Promise.all`:\n\n```js\nconst [price, stock, photos] = await Promise.all([\n  getPrice(id),\n  getStock(id),\n  getPhotos(id)\n]);\n```\n\n- It takes an array of promises, and returns one promise of an array of answers.\n- **The answers are in the order that you gave**, and not in the order of arrival. The first is first, even if it came last.\n- An empty array gives `[]` at once. You need no condition for it.\n\n**And if one fails?** All of it fails **at that same moment**, with that error. It does not wait for the rest.\n\nAnd here is what surprises people: **the rest does not stop**. It goes on, and its answers are thrown away. If one of them was “send a message”, the message will arrive, and you tell the customer that everything failed.\n\nSo:\n\n| | `Promise.all`? |\n|---|---|\n| reading things that you need all of | yes |\n| sending forty messages | no. The result is lost at the first failure |\n| steps that have to be undone if another fails | no. It undoes nothing |\n\n**And do you want names in place of positions?** With six things the array becomes a riddle. A small function:\n\n```js\nasync function allOf(object) {\n  const values = await Promise.all(Object.values(object));\n  return Object.fromEntries(Object.keys(object).map((key, i) => [key, values[i]]));\n}\nconst { price, stock } = await allOf({ price: getPrice(id), stock: getStock(id) });\n```'),
      `const job = (name, ms, fails) => new Promise((ok, no) => setTimeout(() => {
  console.log("   finished:", name);
  fails ? no(new Error(\`\${name} is down\`)) : ok(name.toUpperCase());
}, ms));

(async () => {
  console.log(await Promise.all([job("slow", 20), job("quick", 5), "not a promise, and fine"]));

  try { await Promise.all([job("stock", 5, true), job("message to Reem", 15)]); }
  catch (error) { console.log("failed at once:", error.message); }
  // and now look: the message still goes out
})();`,
      B('حُذف ملف، وفشل رفع آخر، فقال البرنامج «لم يحدث شيء». ‏`Promise.all` ليست «كلها أو لا شيء» في العالم، بل في الجواب فقط.', 'One file was deleted, the upload of another failed, and the program said “nothing happened”. `Promise.all` is “all or nothing” only in its answer, and not in the world.'), { run: 'js' }),
    L(B('كل واحد ونتيجته', 'Each one with its result'),
      B('أربعون عميلاً، ورسالة لكل منهم. فشلت ثلاث. تريد أن تعرف **من**، لا أن يسقط كل شيء.\n\n```js\nconst results = await Promise.allSettled(customers.map(send));\n```\n\n‏`allSettled` تنتظر **الجميع**، ولا تفشل أبداً. ولكل واحد كائن، بالترتيب نفسه:\n\n```js\n{ status: "fulfilled", value: … }\n{ status: "rejected",  reason: Error }\n```\n\nومنها التقرير:\n\n```js\nconst failed = results.flatMap((result, i) =>\n  result.status === "rejected" ? [`${customers[i].name}: ${result.reason.message}`] : []);\n\nconsole.log(`${results.length - failed.length} of ${results.length} sent`);\n```\n\n**وفيها فخ: هي لا تشتكي.** فشل الأربعون كلهم، والبرنامج أكمل وقال «انتهى». من اختار `allSettled` فقد وعد أن ينظر إلى النتائج. لا تكتب سطرها دون السطر الذي يعد ما فشل.\n\n**ومتى أي واحدة؟** اسأل: **هل ينفعني بعض الأجوبة؟**\n\n- لوحة فيها ستة أرقام، وواحد لم يصل: اعرض الخمسة، واكتب «غير متاح» مكان السادس. ‏`allSettled`.\n- فاتورة ينقصها السعر: لا تنفع. ‏`all`.\n\n**وبديل أوضح أحياناً:** اجعل كل وعد يلتقط خطأه بنفسه، ثم `all`:\n\n```js\nconst [orders, weather] = await Promise.all([\n  getOrders(),                              // must be there\n  getWeather().catch(() => null)            // nice to have\n]);\n```\n\nتقرأ فيها بلا تفكير: هذا ضروري، وهذا زيادة.',
        'Forty customers, and a message for each. Three of them failed. You want to know **who**, and not have everything fall down.\n\n```js\nconst results = await Promise.allSettled(customers.map(send));\n```\n\n`allSettled` waits for **everybody**, and never fails. There is an object for each, in the same order:\n\n```js\n{ status: "fulfilled", value: … }\n{ status: "rejected",  reason: Error }\n```\n\nAnd the report comes from it:\n\n```js\nconst failed = results.flatMap((result, i) =>\n  result.status === "rejected" ? [`${customers[i].name}: ${result.reason.message}`] : []);\n\nconsole.log(`${results.length - failed.length} of ${results.length} sent`);\n```\n\n**And it has a trap: it does not complain.** All forty failed, and the program went on and said “done”. Those who choose `allSettled` have promised to look at the results. Do not write its line without the line that counts what failed.\n\n**And when do you take which?** Ask: **are some of the answers of use to me?**\n\n- A board of six numbers, and one did not come: show the five, and write “not available” in place of the sixth. `allSettled`.\n- An invoice without its price: of no use. `all`.\n\n**And something that is clearer now and then:** let each promise catch its own error, and then `all`:\n\n```js\nconst [orders, weather] = await Promise.all([\n  getOrders(),                              // must be there\n  getWeather().catch(() => null)            // nice to have\n]);\n```\n\nYou read it without thinking: this is needed, and that is an extra.'),
      `const customers = [{ name: "Reem", phone: "0501234567" }, { name: "Fahad", phone: "" }, { name: "Maha", phone: "0559876543" }];
const send = async customer => {
  await new Promise(ready => setTimeout(ready, 5));
  if (!customer.phone) throw new Error("no phone");
  return \`sent to \${customer.phone}\`;
};

(async () => {
  const results = await Promise.allSettled(customers.map(send));
  console.log(results[0], "\\n" + results[1].status, "→", results[1].reason.message);

  const failed = customers.filter((customer, i) => results[i].status === "rejected");
  console.log(\`\${results.length - failed.length} of \${results.length} sent. Call: \${failed.map(c => c.name).join(", ")}\`);
})();`,
      B('كتبت `results.map(r => r.value)` ونسيت الحالة: من فشل صار `undefined` في القائمة، والخطأ نفسه لم يقرأه أحد.', 'You wrote `results.map(r => r.value)` and forgot the status: those that failed became `undefined` in the list, and nobody ever read the error.'), { run: 'js' }),
    L(B('أول من يصل', 'The first to arrive'),
      B('| | تنتهي حين | وتفشل حين |\n|---|---|---|\n| `Promise.race` | يستقر **أول** واحد، نجح أو فشل | كان الأول فاشلاً |\n| `Promise.any` | **ينجح** أول واحد | فشلوا **كلهم** |\n\n**‏`any` لمصادر متساوية.** ثلاثة خوادم عندها سعر الصرف نفسه. خذ أول جواب سليم، ولا يهم أن أحدها معطل:\n\n```js\nconst rate = await Promise.any([fromBank(), fromMirror(), fromBackup()]);\n```\n\nإن فشلوا كلهم جاء خطأ واحد اسمه `AggregateError`، وفي `error.errors` أخطاؤهم جميعاً.\n\n**و`race` للمهلة.** لها استعمال مشهور واحد: سباق بين العمل والمنبه:\n\n```js\nconst late = ms => new Promise((_, reject) => setTimeout(() => reject(new Error("too slow")), ms));\nconst orders = await Promise.race([getOrders(), late(5000)]);\n```\n\nغداً نكتبها كاملة، ففي هذين السطرين عيبان.\n\n**الخاسر لا يتوقف.** كما في `all`: من لم يفز يكمل عمله ويُرمى جوابه. ثلاثة أسئلة خرجت، وستدفع ثمن ثلاثة. لا تستعمل `any` مع شيء **يكتب** أو يكلّف: ثلاث شركات شحن «ونأخذ الأسرع» تعني ثلاث بوالص.\n\n**والمصفوفة الفارغة مختلفة هنا:** ‏`race([])` تبقى معلّقة إلى الأبد، و`any([])` تفشل فوراً. فاسأل أولاً إن كانت القائمة تأتي من بيانات.\n\n**ولا تحفظ الأربع.** جملة لكل واحدة: أحتاج إلى الكل (`all`)، أريد تقريراً عن الكل (`allSettled`)، يكفيني واحد سليم (`any`)، يهمني الأول أياً كان (`race`).',
        '| | It ends when | And it fails when |\n|---|---|---|\n| `Promise.race` | the **first** one settles, with success or not | that first one failed |\n| `Promise.any` | the first one **succeeds** | **all** of them failed |\n\n**`any` is for sources that are equal.** Three servers have the same exchange rate. Take the first good answer, and never mind that one of them is down:\n\n```js\nconst rate = await Promise.any([fromBank(), fromMirror(), fromBackup()]);\n```\n\nIf they all fail, one error comes that is called `AggregateError`, with all their errors in `error.errors`.\n\n**And `race` is for a time limit.** It has one well known use: a race between the work and the alarm:\n\n```js\nconst late = ms => new Promise((_, reject) => setTimeout(() => reject(new Error("too slow")), ms));\nconst orders = await Promise.race([getOrders(), late(5000)]);\n```\n\nWe write it in full tomorrow, as these two lines have two faults.\n\n**The loser does not stop.** It is as with `all`: those that did not win go on, and their answer is thrown away. Three questions went out, and you pay for three. Do not use `any` with something that **writes** or costs: three couriers, “and we take the fastest”, mean three parcels to pay.\n\n**And an empty array is different here:** `race([])` stays pending forever, and `any([])` fails at once. So ask first, if the list comes from data.\n\n**And do not learn all four by heart.** One sentence for each: I need them all (`all`), I want a report on all (`allSettled`), one good one is enough (`any`), and the first matters, whatever it is (`race`).'),
      `const source = (name, ms, works) => new Promise((ok, no) =>
  setTimeout(() => works ? ok(\`3.75 from the \${name}\`) : no(new Error(\`\${name} is down\`)), ms));
const three = () => [source("bank", 5, false), source("mirror", 12, true), source("backup", 20, true)];

(async () => {
  console.log("any: ", await Promise.any(three()));
  console.log("race:", await Promise.race(three()).catch(error => \`failed, \${error.message}\`));

  const error = await Promise.any([source("bank", 5, false), source("mirror", 8, false)]).catch(e => e);
  console.log(error.name + ":", error.errors.map(e => e.message).join(", "));
})();`,
      B('استعملت `race` وأنت تقصد `any`: أسرع خادم هو المعطل، فهو يجيب «لا» فوراً. فشل السؤال كله، وخادمان سليمان كانا في الطريق.', 'You used `race` and meant `any`: the fastest server is the broken one, as it says “no” at once. The whole question failed, while two good servers were on their way.'), { run: 'js' }),
    L(B('أربعة في كل مرة', 'Four at a time'),
      B('أربعون طلباً تحتاج إلى بوليصة شحن. واحداً بعد آخر بطيء. وكلها معاً؟ ‏`Promise.all(orders.map(makeLabel))` تفتح أربعين اتصالاً في لحظة، والشركة ترد: «طلبات كثيرة جداً»، أو تحظرك.\n\nتحتاج إلى **حد**: أربعة يعملون، وحين ينتهي أحدهم يأخذ التالي. فكّر في أربعة عمال أمام كومة واحدة:\n\n```js\nasync function pool(items, limit, work) {\n  const results = [];\n  let next = 0;\n  async function worker() {\n    while (next < items.length) {\n      const i = next++;                       // take one; nobody can take the same\n      results[i] = await work(items[i], i);\n    }\n  }\n  await Promise.all(Array.from({ length: limit }, worker));\n  return results;\n}\n\nconst labels = await pool(orders, 4, makeLabel);\n```\n\n**لماذا لا يأخذ عاملان الطلب نفسه؟** لأن `next++` سطر بلا `await`. لا أحد يقاطع دالة بين سطرين. هذه هي الفائدة التي ذكرناها في اليوم الأول.\n\n**وطريقة أسهل تراها كثيراً: دفعات.** أربعة بـ`Promise.all`، ثم الأربعة التالية. تعمل، لكن كل دفعة تنتظر أبطأ واحد فيها:\n\n```text\nbatches:  ████▒▒▒▒ ████████ ██▒▒▒▒▒▒     ▒ = waiting for the slowest\npool:     ████████ ████ ██████ ██\n```\n\nقست اثني عشر عملاً بأزمنة بين 20 و100، بحد 4: الدفعات نحو 300، والعمال نحو 230.\n\n**وكم الحد؟** اقرأ وثائق الخدمة. وإن لم تقل شيئاً فابدأ بـ3 إلى 5. والأسرع ليس أكثر: خادم صغير مع عشرين سؤالاً أبطأ منه مع خمسة.\n\n**والحد عددان مختلفان:** «أربعة في اللحظة» شيء، و«ستون في الدقيقة» شيء آخر. الثاني يحتاج إلى انتظار بين الطلبات، ونراه مع الواجهات الأسبوع القادم.\n\n**والأخطاء؟** هنا عامل يفشل يُسقط `Promise.all`، **والثلاثة الباقون يكملون**. فاجعل `work` تلتقط خطأها وتعيد نتيجة: `{ id, error }`.',
        'Forty orders need a label from the courier. One after the other is slow. And all together? `Promise.all(orders.map(makeLabel))` opens forty connections in one moment, and the company answers “too many requests”, or blocks you.\n\nYou need a **limit**: four are working, and when one of them is done, it takes the next. Think of four people at one pile:\n\n```js\nasync function pool(items, limit, work) {\n  const results = [];\n  let next = 0;\n  async function worker() {\n    while (next < items.length) {\n      const i = next++;                       // take one; nobody can take the same\n      results[i] = await work(items[i], i);\n    }\n  }\n  await Promise.all(Array.from({ length: limit }, worker));\n  return results;\n}\n\nconst labels = await pool(orders, 4, makeLabel);\n```\n\n**Why do two workers never take the same order?** Because `next++` is a line without an `await`. Nobody interrupts a function between two lines. This is the use of what we said on the first day.\n\n**And there is an easier way that you see often: batches.** Four with a `Promise.all`, and then the next four. It works, but each batch waits for its slowest one:\n\n```text\nbatches:  ████▒▒▒▒ ████████ ██▒▒▒▒▒▒     ▒ = waiting for the slowest\npool:     ████████ ████ ██████ ██\n```\n\nI measured twelve jobs of 20 to 100, with a limit of 4: the batches took about 300, and the pool about 230.\n\n**And how large is the limit?** Read the documents of the service. If they say nothing, start with 3 to 5. And more is not faster: a small server is slower with twenty questions than with five.\n\n**And there are two different limits:** “four at a moment” is one thing, and “sixty in a minute” another. The second needs a wait between the requests, and we see it with the APIs next week.\n\n**And errors?** Here a worker that fails brings the `Promise.all` down, **and the three others go on**. So let `work` catch its own error and return a result: `{ id, error }`.'),
      `async function pool(items, limit, work) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) { const i = next++; results[i] = await work(items[i], i); }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

let open = 0, most = 0;
async function makeLabel(id) {
  open += 1; most = Math.max(most, open);
  await new Promise(ready => setTimeout(ready, 3 + id % 4));
  open -= 1;
  return \`L-\${id}\`;
}

(async () => {
  const ids = Array.from({ length: 10 }, (_, i) => 1041 + i);
  const labels = await pool(ids, 4, makeLabel);
  console.log(labels.length, "labels, the first", labels[0], "and the last", labels.at(-1));
  console.log("most at the same time:", most);
})();`,
      B('كتبت `pool(orders.map(makeLabel), 4, …)`: ‏`map` بدأت الأربعين كلها قبل أن يبدأ الحد. أعطِ الحد **البيانات والدالة**، لا وعوداً بدأت.', 'You wrote `pool(orders.map(makeLabel), 4, …)`: the `map` started all forty before the limit began. Give it **the data and the function**, and not promises that have started.'), { run: 'js' }),
    L(B('آخر علبة بيعت مرتين', 'The last box was sold twice'),
      B('بقيت علبة هدايا واحدة. ريم وفهد ضغطا في الثانية نفسها:\n\n```js\nasync function sell(product) {\n  const left = await stock.get(product);      // both read: 1\n  if (left < 1) return "sold out";\n  await stock.set(product, left - 1);          // both write: 0\n  return "sold";                                // both are told: sold\n}\n```\n\nكل سطر صحيح. والخطأ **بين** السطرين: كل `await` باب يدخل منه غيرك. ما قرأته قبلها ربما لم يعد صحيحاً بعدها. هذا النوع من الأخطاء (race condition) لا يظهر وأنت تجرّب وحدك، ويظهر يوم التخفيضات.\n\n**العلاج حسب المكان:**\n\n**1. الأفضل: خطوة واحدة عند من يملك البيانات.** قاعدة البيانات تعرف أن تقول «أنقص واحداً، إن كان الباقي واحداً على الأقل» في أمر واحد لا يتسلل أحد داخله. نكتبه في أسبوع قواعد البيانات.\n\n**2. في برنامجك وحده: دور.** كل بيع ينتظر الذي قبله:\n\n```js\nlet last = Promise.resolve();\nfunction inTurn(work) {\n  const mine = last.then(work);\n  last = mine.catch(() => {});       // one failure does not close the line\n  return mine;\n}\nconst answer = await inTurn(() => sell("gift"));\n```\n\n‏`last` هي آخر الطابور. كل عمل يُربط بها ثم يصير هو الأخير.\n\n**3. في الصفحة:** عطّل الزر. صنعت هذا الأسبوع الماضي: ‏`if (state === "sending") return` تعمل لأنها والسطر الذي بعدها بلا `await` بينهما.\n\n**قاعدة للقراءة:** كلما رأيت «اقرأ، ثم قرر، ثم اكتب» وفي الوسط `await`، اسأل: ماذا لو حدث هذا مرتين معاً؟\n\n**والدور في برنامجك لا يكفي** إن كان للمتجر خادمان، أو إن كان n8n يكتب في الجدول نفسه. كل واحد له طابوره. عندها لا بد من الأول.',
        'One gift box is left. Reem and Fahad pressed in the same second:\n\n```js\nasync function sell(product) {\n  const left = await stock.get(product);      // both read: 1\n  if (left < 1) return "sold out";\n  await stock.set(product, left - 1);          // both write: 0\n  return "sold";                                // both are told: sold\n}\n```\n\nEach line is right. The mistake is **between** the lines: each `await` is a door through which others come in. What you read before it may no longer be true after it. This kind of mistake, a race condition, does not show while you try things alone. It shows on the day of the sale.\n\n**The cure depends on the place:**\n\n**1. The best: one step, done by the owner of the data.** A database can say “take one away, if at least one is left” in a single command that nobody gets into. We write it in the week of databases.\n\n**2. In your own program alone: turns.** Each sale waits for the one before:\n\n```js\nlet last = Promise.resolve();\nfunction inTurn(work) {\n  const mine = last.then(work);\n  last = mine.catch(() => {});       // one failure does not close the line\n  return mine;\n}\nconst answer = await inTurn(() => sell("gift"));\n```\n\n`last` is the end of the line. Each job is joined to it, and then becomes the last one itself.\n\n**3. In the page:** disable the button. You made this last week: `if (state === "sending") return` works, because there is no `await` between it and the line after it.\n\n**A rule for reading code:** each time you see “read, then decide, then write” with an `await` in the middle, ask: what if this happens twice at once?\n\n**And turns in your program are not enough** if the shop has two servers, or if n8n writes to the same table. Each has a line of its own. Then you need the first cure.'),
      `const wait = ms => new Promise(ready => setTimeout(ready, ms));
let boxes = 1;
const stock = { get: async () => { await wait(3); return boxes; }, set: async n => { await wait(3); boxes = n; } };

async function sell(name) {
  const left = await stock.get();
  if (left < 1) return \`\${name}: sold out\`;
  await stock.set(left - 1);
  return \`\${name}: sold\`;
}

let last = Promise.resolve();
const inTurn = work => { const mine = last.then(work); last = mine.catch(() => {}); return mine; };

(async () => {
  console.log("together:", await Promise.all([sell("Reem"), sell("Fahad")]));
  boxes = 1;
  console.log("in turn: ", await Promise.all([inTurn(() => sell("Reem")), inTurn(() => sell("Fahad"))]));
})();`,
      B('جرّبت مئة مرة وحدك ولم يظهر شيء، فقلت إنه يعمل. جرّب **اثنين معاً**: `Promise.all([sell(), sell()])` سطر واحد يكشف هذا النوع كله.', 'You tried it alone a hundred times, nothing showed, and you said that it works. Try **two at once**: `Promise.all([sell(), sell()])` is one line that finds this whole kind.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اجعل `quick` تفشل. هل طُبع `finished: slow` مع ذلك؟', 'In the first example let `quick` fail. Was `finished: slow` printed all the same?', 'نعم. ‏`all` انتهت عند 5، والباقي أكمل عمله.', 'Yes. `all` was over at 5, and the rest finished its work.'),
    P('في مثال الرسائل أعطِ فهداً رقماً، وشغّل. ثم احذف الأرقام الثلاثة. هل قال البرنامج إن شيئاً لم يُرسل؟', 'In the example of the messages give Fahad a phone, and run it. Then take all three phones away. Did the program say that nothing was sent?', 'نعم، لأن السطر الأخير يعد ما فشل: `0 of 3 sent`.', 'Yes, because the last line counts what failed: `0 of 3 sent`.'),
    P('في المثال الثالث اجعل البنك يعمل. هل تغيّر `any`، وهل تغيّر `race`؟', 'In the third example let the bank work. Does `any` change, and does `race`?', 'كلاهما يعطي البنك: هو الأول، وهو سليم.', 'Both give the bank: it is the first, and it is good.'),
    P('في مثال الحد غيّر 4 إلى 1 ثم إلى 20. ماذا يقول آخر سطر في كل مرة؟', 'In the example of the limit change the 4 to 1, and then to 20. What does the last line say each time?', '‏1 ثم 10: لا يعمل أكثر من عدد الطلبات.', '1, and then 10: there are never more than there are orders.'),
    P('في المثال الأخير أضف بائعاً ثالثاً للطريقتين، واجعل العلب 2. من لم يأخذ؟', 'In the last example add a third customer to both ways, and start with 2 boxes. Who got none?', 'معاً: أخذ الثلاثة! وبالدور: الثالث `sold out`.', 'Together: all three got one! In turn: the third is `sold out`.'),
    P('ابحث في كود لك (أو في Code node عندك) عن `Promise.all`. هل ما بداخلها قراءة أم كتابة؟ وماذا لو فشلت الثانية؟', 'Look in your own code (or in a Code node of yours) for a `Promise.all`. Does it read or write? And what if the second one fails?', 'إن كانت كتابة فأنت تحتاج إلى `allSettled` وعدّ ما فشل.', 'If it writes, you need `allSettled` and a count of what failed.')
  ],
  drills: [
    D(B('اكتب `allOf(object)`: كل قيمة في الكائن وعد. تعيد كائناً بالمفاتيح نفسها وأجوبتها، وتفشل إن فشل واحد.', 'Write `allOf(object)`: each value of the object is a promise. It returns an object with the same keys and their answers, and fails if one fails.'),
      `async function allOf(object) {
  const values = await Promise.all(object);
  return values;
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const after = async (ms, v) => { await pause(ms); return v }
expect(await allOf({ price: after(12, 25), stock: after(3, 4), name: 'House' }), { price: 25, stock: 4, name: 'House' }, 'three values')
expect(await allOf({}), {}, 'an empty object')
let message = 'no error'
await allOf({ price: after(3, 25), stock: Promise.reject(new Error('stock is down')) }).catch(e => { message = e.message })
expect(message, 'stock is down', 'one fails')` },
      [B('‏`Promise.all` تأخذ مصفوفة: `Object.values(object)`.', '`Promise.all` takes an array: `Object.values(object)`.'), B('‏`Object.fromEntries(Object.keys(object).map((key, i) => [key, values[i]]))`.', '`Object.fromEntries(Object.keys(object).map((key, i) => [key, values[i]]))`.')],
      `async function allOf(object) {
  const values = await Promise.all(Object.values(object));
  return Object.fromEntries(Object.keys(object).map((key, i) => [key, values[i]]));
}`),
    D(B('اكتب `board(parts)`: لكل اسم دالة تعيد وعداً. شغّلها كلها معاً، وأعد كائناً فيه جواب كل اسم، أو النص `"not available"` لما فشل. والدالة التي ترمي خطأ **فوراً** (قبل أن تعيد وعداً) تُعامل مثلها.', 'Write `board(parts)`: for each name there is a function that returns a promise. Run them all together, and return an object with the answer of each name, or the text `"not available"` for what failed. A function that throws **at once**, before it returns a promise, is treated the same.'),
      `async function board(parts) {
  const names = Object.keys(parts);
  const results = await Promise.all(names.map(name => parts[name]()));
  return Object.fromEntries(names.map((name, i) => [name, results[i]]));
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
let open = 0, most = 0
const ok = v => async () => { open += 1; most = Math.max(most, open); await pause(6); open -= 1; return v }
const bad = async () => { await pause(3); throw new Error('down') }
expect(await board({ orders: ok(12), late: ok(0) }), { orders: 12, late: 0 }, 'two good ones')
expect(most, 2, 'open at the same time')
expect(await board({ orders: ok(12), stock: bad, late: ok(0) }), { orders: 12, stock: 'not available', late: 0 }, 'one of them fails')
expect(await board({ orders: ok(12), old: () => { throw new TypeError('x') } }), { orders: 12, old: 'not available' }, 'one throws at once')` },
      [B('‏`allSettled`، ثم `status` لكل نتيجة.', '`allSettled`, and then the `status` of each result.'), B('‏`async name => parts[name]()` تحوّل الخطأ الفوري إلى وعد فاشل.', '`async name => parts[name]()` turns an error at once into a promise that failed.')],
      `async function board(parts) {
  const names = Object.keys(parts);
  const results = await Promise.allSettled(names.map(async name => parts[name]()));
  return Object.fromEntries(names.map((name, i) =>
    [name, results[i].status === "fulfilled" ? results[i].value : "not available"]));
}`),
    D(B('اكتب `pool(items, limit, work)`: لا يعمل أكثر من `limit` في اللحظة، ولا يبقى مكان فارغ وهناك عمل. تعيد لكل عنصر `{ value }` أو `{ error }` (نص الخطأ)، بترتيب `items`. وفشل واحد لا يوقف شيئاً.', 'Write `pool(items, limit, work)`: never more than `limit` at a moment, and no place stays empty while there is work. For each item it returns `{ value }` or `{ error }` (the message), in the order of `items`. One failure stops nothing.'),
      `async function pool(items, limit, work) {
  const results = [];
  for (let i = 0; i < items.length; i += limit) {
    const part = items.slice(i, i + limit);
    results.push(...await Promise.all(part.map(work)));
  }
  return results;
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
let open = 0, most = 0, log = [], free; const gate = new Promise(ok => { free = ok })
const work = async x => { open += 1; most = Math.max(most, open); await (x.ms === 'slow' ? Promise.race([gate, pause(400)]) : pause(x.ms)); open -= 1; log.push(x.n); if (x.n === 4) free(); if (x.bad) throw new Error('no ' + x.n); return x.n * 10 }
const list = [{ n: 1, ms: 'slow' }, { n: 2, ms: 5 }, { n: 3, ms: 5 }, { n: 4, ms: 5 }]
expect(await pool(list, 2, work), [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 40 }], 'four items')
expect(most, 2, 'most at a moment')
expect(log.at(-1), 1, 'who ends last: the slow one, as the second place goes on without it')
expect(await pool([{ n: 1, ms: 2 }, { n: 2, ms: 2, bad: true }, { n: 3, ms: 2 }], 2, work), [{ value: 10 }, { error: 'no 2' }, { value: 30 }], 'one fails')
expect(await pool([], 3, work), [], 'nothing to do')` },
      [B('عمال يأخذون من `next++`، كل منهم `while (next < items.length)`.', 'Workers that take from `next++`, each with a `while (next < items.length)`.'), B('‏`try` داخل الحلقة: ‏`results[i] = { value: await work(items[i]) }`.', 'A `try` inside the loop: `results[i] = { value: await work(items[i]) }`.')],
      `async function pool(items, limit, work) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      try { results[i] = { value: await work(items[i]) }; }
      catch (error) { results[i] = { error: error.message }; }
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}`),
    D(B('اكتب `turns()`: تعيد دالة `inTurn(work)` تشغّل الأعمال **واحداً بعد آخر** بترتيب النداء، وتعيد لكل نداء جواب عمله أو خطأه. عمل فاشل لا يوقف ما بعده.', 'Write `turns()`: it returns a function `inTurn(work)` that runs the jobs **one after the other**, in the order of the calls, and gives each call the answer or the error of its own job. A job that fails does not stop the ones after it.'),
      `function turns() {
  let last = Promise.resolve();
  return work => {
    last = last.then(work);
    return last;
  };
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
let box = 1
const sell = async name => { const left = box; await pause(3); if (left < 1) return name + ': sold out'; box = left - 1; return name + ': sold' }
const a = turns()
expect(await Promise.all([a(() => sell('Reem')), a(() => sell('Fahad'))]), ['Reem: sold', 'Fahad: sold out'], 'two at once, one box')
const b = turns(), log = []
const job = (n, ms, bad) => async () => { await pause(ms); log.push(n); if (bad) throw new Error('bad ' + n); return n }
const r = await Promise.allSettled([b(job(1, 9)), b(job(2, 1, true)), b(job(3, 1))])
expect(r.map(x => x.value ?? x.reason.message), [1, 'bad 2', 3], 'the second fails')
expect(log, [1, 2, 3], 'the order of work')
const c = turns(), t = []; c(async () => { await pause(20); t.push('slow') }); turns()(async () => t.push('other line')); await pause(5)
expect(t, ['other line'], 'two lines do not wait for each other')` },
      [B('ما تعيده لصاحبه غير ما يبقى آخر الطابور.', 'What you return to the caller is not what stays as the end of the line.'), B('‏`const mine = last.then(work); last = mine.catch(() => {});`.', '`const mine = last.then(work); last = mine.catch(() => {});`.')],
      `function turns() {
  let last = Promise.resolve();
  return work => {
    const mine = last.then(work);
    last = mine.catch(() => {});
    return mine;
  };
}`),
    D(B('اكتب `firstGood(sources)`: دوال تعيد وعوداً، **بترتيب التفضيل**. جرّب الأول، وإن فشل فالثاني، وهكذا، فلا يُسأل أحد بلا حاجة. وإن فشلوا كلهم أو كانت فارغة: خطأ رسالته `all failed: ` ثم رسائلهم بينها `, `.', 'Write `firstGood(sources)`: functions that return promises, **in the order of preference**. Try the first, and if it fails the second, and so on, so that nobody is asked without need. If all fail, or there are none, throw an error with the message `all failed: ` and then their messages with `, ` between them.'),
      `async function firstGood(sources) {
  return Promise.any(sources.map(source => source()));
}`,
      { test: `const pause = ms => new Promise(ok => setTimeout(ok, ms));
const asked = []
const src = (name, ms, v) => async () => { asked.push(name); await pause(ms); if (v === undefined) throw new Error(name + ' is down'); return v }
expect(await firstGood([src('bank', 8, 3.75), src('mirror', 1, 3.74)]), 3.75, 'the first is good, and slower')
expect(asked, ['bank'], 'who was asked')
asked.length = 0
expect(await firstGood([src('bank', 1), src('mirror', 1, 0), src('backup', 1, 3)]), 0, 'the first is down, the second says 0')
expect(asked, ['bank', 'mirror'], 'who was asked')
let m = ''; await firstGood([src('bank', 1), src('mirror', 1)]).catch(e => { m = e.message }); expect(m, 'all failed: bank is down, mirror is down', 'both are down')` },
      [B('‏`Promise.any` تسأل الجميع معاً. هنا حلقة `for…of`.', '`Promise.any` asks all of them together. Here you need a `for…of`.'), B('داخلها `return await source()` في `try`، واجمع الرسائل في `catch`.', 'In it a `return await source()` in a `try`, and collect the messages in the `catch`.')],
      `async function firstGood(sources) {
  const messages = [];
  for (const source of sources) {
    try { return await source(); }
    catch (error) { messages.push(error.message); }
  }
  throw new Error(\`all failed: \${messages.join(", ")}\`);
}`)
  ],
  code: [
    C(B('حد وتقرير: لكل عمل كثير', 'A limit and a report: for all work in numbers'), `// never more than \`limit\` at a moment; one result for each item, in order; nothing is hidden
export async function pool(items, limit, work) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;                                   // no await in this line: nobody takes the same one
      try { results[i] = { item: items[i], value: await work(items[i], i) }; }
      catch (error) { results[i] = { item: items[i], error }; }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

// const results = await pool(orders, 4, makeLabel);
// const failed = results.filter(r => r.error);
// console.log(\`\${results.length - failed.length} of \${results.length} done\`);
// if (failed.length) process.exitCode = 1;                // so that somebody hears of it`, { show: 1, lang: 'js' })
  ],
  words: [
    W('parallel', 'معاً في الوقت نفسه', 'at the same time as others', 'The three reads run in parallel.'),
    W('concurrency', 'كم عملاً مفتوحاً في اللحظة', 'how many jobs are open at the same moment', 'Keep the concurrency at four.'),
    W('pool', 'عدد ثابت من العمال لكومة واحدة', 'a fixed number of workers that share one pile of jobs', 'A pool of four workers made the labels.'),
    W('race condition', 'خطأ سببه وصول اثنين معاً', 'a mistake that depends on who comes first', 'Two sales at once caused a race condition.'),
    W('in turn', 'كل واحد في دوره', 'one after the other, each waiting for the one before', 'The sales are done in turn.'),
    W('settled', 'وصل جوابه، نجح أو فشل', 'no longer pending: fulfilled or rejected', 'Wait until all promises have settled.')
  ],
  read: [
    R('MDN: Promise concurrency', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#promise_concurrency', 'الأربع في صفحة واحدة: متى تنجح كل منها ومتى تفشل.', 'The four on one page: when each succeeds, and when it fails.'),
    R('MDN: Promise.allSettled', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled', 'شكل النتيجة بالضبط، مع مثال قصير.', 'The exact shape of the result, with a short example.')
  ],
  challenge: B('اجعل اللوحة من الأسبوع الماضي تجمع أرقامها الأربعة من أربع دوال غير متزامنة بأزمنة مختلفة، وكل رقم يظهر **حين يصل**، لا حين تصل كلها. واجعل واحدة تفشل: تظهر `—` مكانها وحدها. أي من الأربع استعملت؟ وهل تحتاج إلى أي منها أصلاً؟',
        'Let last week\'s board get its four numbers from four asynchronous functions that take different times, and let each number show **when it arrives**, and not when all have arrived. Let one fail: only its place shows a `—`. Which of the four did you use? And do you need any of them at all?'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst after = (ms, v) => new Promise(ok => setTimeout(() => ok(v), ms));\nPromise.all([after(9, "a"), after(1, "b")]).then(v => console.log(v.join("")));\n```', 'What is printed?\n\n```js\nconst after = (ms, v) => new Promise(ok => setTimeout(() => ok(v), ms));\nPromise.all([after(9, "a"), after(1, "b")]).then(v => console.log(v.join("")));\n```'), ['ab'], B('الأجوبة بترتيب ما أعطيت، لا بترتيب وصولها.', 'The answers are in the order that you gave, and not that of arrival.'), {}),
    T(B('أي دالة من `Promise` تنتظر الجميع ولا تفشل أبداً؟ أكمل: `Promise.____`', 'Which function of `Promise` waits for everybody and never fails? Complete: `Promise.____`'), ['allSettled', 'allSettled()', 'Promise.allSettled'], B('وتعطي لكل واحد `status`، فانظر إليها وعُدّ ما فشل.', 'It gives each one a `status`. Look at it, and count what failed.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst good = new Promise(ok => setTimeout(() => ok("good"), 9));\nconst bad = Promise.reject(new Error("bad"));\nPromise.any([bad, good]).then(v => console.log(v));\n```', 'What is printed?\n\n```js\nconst good = new Promise(ok => setTimeout(() => ok("good"), 9));\nconst bad = Promise.reject(new Error("bad"));\nPromise.any([bad, good]).then(v => console.log(v));\n```'), ['good'], B('‏`any` تتخطى الفاشلين، وتأخذ أول جواب سليم يصل.', '`any` passes over those that failed, and takes the first good answer.'), {}),
    Q(B('في `Promise.all` فشل الثاني من ثلاثة. ماذا عن الثالث الذي لم ينتهِ؟', 'In a `Promise.all` the second of three failed. What about the third, which is not done?'), [
      B('يكمل، ويُرمى جوابه', 'it goes on, and its answer is dropped'),
      B('يتوقف في تلك اللحظة', 'it stops at that moment'),
      B('يُعاد من البداية', 'it starts again'),
      B('تنتظره `all` ثم تفشل', '`all` waits for it, and then fails')
    ], B('لا أحد يوقف وعداً بدأ. للإيقاف أداة أخرى نراها غداً.', 'Nobody stops a promise that has begun. There is another tool for that tomorrow.')),
    Q(B('لوحة فيها ستة أرقام من ست خدمات، وإحداها معطلة أحياناً. ما الأنسب؟', 'A board shows six numbers from six services, and one of them is down now and then. What fits best?'), [
      '`Promise.allSettled`',
      '`Promise.all`',
      B('‏`Promise.race` مع مؤقت', '`Promise.race` with a timer'),
      '`Promise.any`'
    ], B('خمسة أرقام تنفع، فاعرضها واكتب «غير متاح» للسادس.', 'Five numbers are of use. Show them, and say “not available” for the sixth.')),
    Q(B('ثلاث شركات شحن، وتريد الأسرع جواباً. لماذا `Promise.any([book(a), book(b), book(c)])` خطأ؟', 'There are three couriers, and you want the one that answers fastest. Why is `Promise.any([book(a), book(b), book(c)])` wrong?'), [
      B('تُحجز ثلاث شحنات', 'three parcels are booked'),
      B('‏`any` تأخذ وعدين فقط', '`any` takes only two promises'),
      B('تفوز الأغلى دائماً', 'the dearest always wins'),
      B('تفشل إن فشلت واحدة', 'it fails if one of them fails')
    ], B('النداءات الثلاثة بدأت، والخاسران يكملان عملهما.', 'All three calls have begun, and the two losers finish their work.')),
    Q(B('لماذا `pool(ids.map(makeLabel), 4, …)` لا تحد من شيء؟', 'Why does `pool(ids.map(makeLabel), 4, …)` limit nothing?'), [
      B('‏`map` بدأت الأعمال كلها', 'the `map` has started all the jobs'),
      B('الحد الأقصى يجب أن يكون 1', 'the limit has to be 1'),
      B('‏`pool` تعمل مع الأرقام فقط', 'a `pool` works only with numbers'),
      B('‏`map` تعكس الترتيب', 'the `map` turns the order around')
    ], B('أعطها البيانات والدالة، لتنادي هي حين يفرغ مكان.', 'Give it the data and the function, so that it calls when a place is free.')),
    Q(B('‏`const left = await get(); if (left > 0) await set(left - 1);` ما الخطر؟', '`const left = await get(); if (left > 0) await set(left - 1);` What is the danger?'), [
      B('نداءان معاً يقرآن الرقم نفسه', 'two calls at once read the same number'),
      B('‏`await` لا تعمل بعد `if`', 'an `await` does not work after an `if`'),
      B('الرقم يصير نصاً', 'the number becomes a text'),
      B('تصير `left` أقل من الصفر دائماً', '`left` always ends below zero')
    ], B('بين القراءة والكتابة باب. اجعلهما خطوة واحدة أو بالدور.', 'There is a door between reading and writing. Make them one step, or use turns.')),
    O(B('حد من اثنين، وثلاثة أعمال: `A` طويل، و`B` و`C` قصيران. رتّب ما يحدث.', 'The limit is two, and there are three jobs: `A` is long, `B` and `C` are short. Put in order what happens.'), [
      B('يبدأ `A`', '`A` begins'),
      B('يبدأ `B`', '`B` begins'),
      B('ينتهي `B`', '`B` ends'),
      B('يبدأ `C`', '`C` begins'),
      B('ينتهي `C`', '`C` ends'),
      B('ينتهي `A`', '`A` ends')
    ], B('المكان الذي فرغ يُملأ فوراً، ولا ينتظر العمل الطويل.', 'A free place is filled at once, and does not wait for the long job.'))
  ]
};
