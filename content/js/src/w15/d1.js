// JavaScript week 15, day 1 — one program in many files: export and import, names, a module runs once, work on import and circles, and what belongs in which file.
// Checked 2027-01-02 in Node 24. The error messages in the table were copied from real runs.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ملفات كثيرة، وبرنامج واحد', 'Many files, and one program'),
  goal: B('تقسّم برنامجاً كبيراً إلى ملفات صغيرة لكل منها موضوع، وتعرف ما يحدث لحظة الاستيراد، وتضع الحساب في مكان ولمس العالم في مكان.',
        'You split a large program into small files with a subject each, know what happens at the moment of an import, and keep the calculation in one place and the world outside in another.'),
  learn: [
    L(B('ملفات كثيرة، وبرنامج واحد', 'Many files, and one program'),
      B('برنامج نور بدأ بأربعين سطراً، وصار تسعمئة. الضريبة محسوبة في ستة أماكن، وفي واحد منها 14% من زمن قديم. **المشكلة ليست الطول. المشكلة أن الشيء نفسه مكتوب في أماكن كثيرة، ولا أحد يعرف أين.**\n\nالحل: لكل موضوع ملف، والملف يسمى **وحدة** (module). والوحدة بيت له باب:\n\n```js\n// money.mjs\nconst VAT = 0.15;                                  // stays inside\nconst round = n => Math.round(n * 100) / 100;      // stays inside\nexport const withVat = price => round(price * (1 + VAT));\nexport const format = n => `${n.toFixed(2)} SAR`;\n```\n\n```js\n// main.mjs\nimport { withVat, format } from "./money.mjs";\nconsole.log(format(withVat(92)));\n```\n\n- **ما كُتب قبله `export` يخرج من الباب.** والباقي لا يراه أحد، فتستطيع أن تغيّره متى شئت.\n- **كل ملف يقول ما يحتاج إليه** في أوله. لا توجد أسماء تأتي من الهواء.\n- **الاسم `VAT` في ملف آخر شيء آخر.** لا يتصادمان.\n\n**والعنوان له ثلاثة أشكال:**\n\n| ما تكتبه | من أين يأتي |\n| --- | --- |\n| `"./money.mjs"` أو `"../lib/money.mjs"` | ملف عندك. النقطة والامتداد **مطلوبان** |\n| `"node:fs/promises"` | مع Node نفسه |\n| `"mokha-money"` | حزمة من `node_modules` (غداً) |\n\n**فائدة تظهر بعد شهر:** تغيّرت الضريبة؟ تفتح ملفاً واحداً. وتريد أن تعرف من يستعمل `withVat`؟ تبحث عن سطور `import`.',
        'Noor\'s program began with forty lines, and now it has nine hundred. The tax is worked out in six places, and one of them still has an old 14%. **The length is not the problem. The problem is that one thing is written in many places, and nobody knows where.**\n\nThe way out: a file for each subject, and such a file is called a **module**. A module is a house with a door:\n\n```js\n// money.mjs\nconst VAT = 0.15;                                  // stays inside\nconst round = n => Math.round(n * 100) / 100;      // stays inside\nexport const withVat = price => round(price * (1 + VAT));\nexport const format = n => `${n.toFixed(2)} SAR`;\n```\n\n```js\n// main.mjs\nimport { withVat, format } from "./money.mjs";\nconsole.log(format(withVat(92)));\n```\n\n- **What has `export` before it goes out of the door.** Nobody sees the rest, so you can change it whenever you like.\n- **Each file says what it needs** at its top. No name comes out of thin air.\n- **The name `VAT` in another file is another thing.** The two do not collide.\n\n**And the address has three shapes:**\n\n| What you write | Where it comes from |\n| --- | --- |\n| `"./money.mjs"` or `"../lib/money.mjs"` | a file of yours. The dot and the ending are **needed** |\n| `"node:fs/promises"` | comes with Node itself |\n| `"mokha-money"` | a package in `node_modules` (tomorrow) |\n\n**The use of it shows after a month:** the tax changed? You open one file. You want to know who uses `withVat`? You search for the `import` lines.'),
      `// main.mjs      (money.mjs is the file in the lesson above)
import { withVat, format } from "./money.mjs";

const prices = [25, 30, 92];
for (const price of prices) console.log(format(price), "->", format(withVat(price)));

console.log(typeof VAT, typeof round);      // undefined undefined: they did not come out`,
      B('حذفت `export` من دالة «لأن لا أحد يستعملها»، وكان ملف آخر يستوردها. الخطأ يظهر عند البدء وليس في منتصف العمل، وهذا جيد: شغّل البرنامج مرة بعد كل نقل.', 'You took `export` away from a function “as nobody uses it”, and another file imported it. The error comes at the start and not in the middle of the work, which is good: run the program once after each move.'), { node: 1, files: { 'money.mjs': 'const VAT = 0.15;\nconst round = n => Math.round(n * 100) / 100;\nexport const withVat = price => round(price * (1 + VAT));\nexport const format = n => `${n.toFixed(2)} SAR`;\n' } }),
    L(B('الأسماء على الباب', 'The names on the door'),
      B('بعض الملفات تُخرج أسماء، وبعضها يُخرج شيئاً **بلا اسم** اسمه `default`:\n\n```js\nexport const withVat = price => price * 1.15;      // a name\nexport default function report() { … }             // the one thing of this file\n```\n\n```js\nimport report, { withVat } from "./report.mjs";    // without braces: the default\nimport { withVat as addVat } from "./money.mjs";   // another name, here only\nimport * as money from "./money.mjs";              // everything, as money.withVat\n```\n\n**أيهما أختار؟ الأسماء.** مع `default` يسمّي كل ملف الشيء كما يشاء: `report` هنا و`makeReport` هناك و`r` في ثالث، فلا ينفع البحث. ومع الاسم يخبرك Node في الحال إن أخطأت في حرف. تحتاج إلى `default` حين تطلبه أداة، مثل بعض ملفات الإعدادات.\n\n**خمس رسائل ستراها، وكل منها واضحة بعد أن تقرأها مرة:**\n\n| الرسالة | ما حدث |\n| --- | --- |\n| `Cannot find module \'…\\\\money\'` | نسيت `.mjs` |\n| `Cannot find package \'money.mjs\'` | نسيت `./` فبحث عن حزمة |\n| `does not provide an export named \'WithVat\'` | حرف مختلف، أو نسيت `export` |\n| `does not provide an export named \'default\'` | كتبت الاسم بلا أقواس `{ }` |\n| `require is not defined in ES module scope` | سطر من كود قديم (غداً) |\n\n**والنسخة التي تصلك للقراءة.** ‏`import { n }` ثم `n = 5` خطأ: لا يغيّر قيمة الوحدة إلا الوحدة. إن أردت ذلك فلتُخرج دالة تغيّرها.\n\n**ملف باب واحد؟** ترى أحياناً `index.mjs` لا يفعل إلا أن يعيد إخراج ما في الملفات الأخرى: `export { withVat } from "./money.mjs"`. مفيد لحزمة يستعملها غيرك. وداخل مشروعك خطوة زائدة بينك وبين الملف.',
        'Some files send out names, and some send out a thing **without a name**, called `default`:\n\n```js\nexport const withVat = price => price * 1.15;      // a name\nexport default function report() { … }             // the one thing of this file\n```\n\n```js\nimport report, { withVat } from "./report.mjs";    // without braces: the default\nimport { withVat as addVat } from "./money.mjs";   // another name, here only\nimport * as money from "./money.mjs";              // everything, as money.withVat\n```\n\n**Which do I choose? Names.** With `default` each file calls the thing what it likes: `report` here, `makeReport` there and `r` in a third, and searching is of no use. With a name, Node tells you at once if a letter is wrong. You need `default` when a tool asks for it, as with some settings files.\n\n**Five messages that you will see, and each is clear once you have read it:**\n\n| The message | What happened |\n| --- | --- |\n| `Cannot find module \'…\\\\money\'` | the `.mjs` is missing |\n| `Cannot find package \'money.mjs\'` | the `./` is missing, so it looked for a package |\n| `does not provide an export named \'WithVat\'` | another letter, or `export` was forgotten |\n| `does not provide an export named \'default\'` | you wrote the name without the braces `{ }` |\n| `require is not defined in ES module scope` | a line from old code (tomorrow) |\n\n**And what you get is for reading.** `import { n }` and then `n = 5` is an error: only the module changes its own value. If you want that, let it send out a function that does it.\n\n**One door for all?** Now and then you see an `index.mjs` that only sends out again what is in the other files: `export { withVat } from "./money.mjs"`. That is useful for a package that others use. Inside your own project it is one more step between you and the file.'),
      `// shop.mjs is:   export const name = "Mokha";   export let visits = 0;
//                export const visit = () => { visits += 1; };   export default "the shop itself";
import it, { name as shopName, visit } from "./shop.mjs";
import * as shop from "./shop.mjs";

visit(); visit();
console.log(it, "|", shopName, "|", shop.visits, "|", Object.keys(shop).join(", "));

try { shop.visits = 100; }
catch (error) { console.log(error.name); }          // only shop.mjs may change it

await import("./shop").catch(error => console.log(error.message.split("'")[0], error.code));
await import("shop.mjs").catch(error => console.log(error.message.split("'")[0], error.code));`,
      B('كتبت `import money from "./money.mjs"` والملف فيه أسماء فقط. الرسالة تتكلم عن `default`، وأنت لم تكتب هذه الكلمة أبداً. الأقواس `{ }` هي ما ينقص.', 'You wrote `import money from "./money.mjs"`, and the file has only names. The message speaks of `default`, a word that you never wrote. What is missing are the braces `{ }`.'), { node: 1, files: { 'shop.mjs': 'export const name = "Mokha"; export let visits = 0; export const visit = () => { visits += 1; }; export default "the shop itself";' } }),
    L(B('الوحدة تعمل مرة واحدة', 'A module runs once'),
      B('عشرة ملفات تستورد `store.mjs`. كم مرة يُقرأ؟ **مرة واحدة.** أول من يطلبه يشغّله، والتسعة الباقون يأخذون الشيء نفسه.\n\n```js\n// store.mjs\nconsole.log("store.mjs runs");            // you see this once\nconst orders = new Map();\nexport const add = order => orders.set(order.id, order);\nexport const count = () => orders.size;\n```\n\n**هذا مفيد:** اتصال واحد بقاعدة البيانات، وقائمة أسعار واحدة، وإعدادات تُقرأ مرة. لا تحتاج إلى حيلة لتضمن أنه واحد.\n\n**وله ثمن.** كل من يستورد الملف يشترك في `orders`، ولو لم يقصد:\n\n- فحص يضيف طلبين، والفحص الذي بعده يجد طلبين لم يضعهما أحد. إن شغّلته وحده نجح، وإن شغّلته مع غيره فشل.\n- برنامج يخدم عميلين معاً، فيرى أحدهما سلة الآخر. **هذه ليست مسألة ترتيب. هذه بيانات عميل أمام عميل آخر.**\n\n**العلاج: أخرِج دالة تصنع، بدل الشيء المصنوع.**\n\n```js\nexport function createStore() {\n  const orders = new Map();                // a new one for each call\n  return { add: order => orders.set(order.id, order), count: () => orders.size };\n}\n```\n\nومن يحتاج إلى واحد للبرنامج كله يصنعه في `main.mjs`، ويعطيه لمن يريده.\n\n| في أعلى الوحدة | جيد؟ |\n| --- | --- |\n| ثوابت: أسعار، أسماء، خرائط لا تتغير | نعم |\n| دوال | نعم |\n| شيء يتغير: سلة، عدّاد، آخر عميل | لا. ضعه داخل دالة تصنعه |',
        'Ten files import `store.mjs`. How often is it run? **Once.** The first that asks for it runs it, and the other nine get the same thing.\n\n```js\n// store.mjs\nconsole.log("store.mjs runs");            // you see this once\nconst orders = new Map();\nexport const add = order => orders.set(order.id, order);\nexport const count = () => orders.size;\n```\n\n**That is useful:** one line to the database, one price list, and settings that are read once. You need no trick to make sure that there is only one.\n\n**And it has a price.** Everybody who imports the file shares `orders`, meant or not:\n\n- A test adds two orders, and the next test finds two orders that nobody put there. Alone it works, and together with others it fails.\n- A program serves two customers at once, and one of them sees the cart of the other. **That is no question of tidiness. That is the data of a customer in front of another.**\n\n**The cure: send out a function that makes the thing, and not the thing itself.**\n\n```js\nexport function createStore() {\n  const orders = new Map();                // a new one for each call\n  return { add: order => orders.set(order.id, order), count: () => orders.size };\n}\n```\n\nAnd who needs one for the whole program makes it in `main.mjs`, and hands it to those who want it.\n\n| At the top of a module | Good? |\n| --- | --- |\n| things that stay: prices, names, maps that never change | yes |\n| functions | yes |\n| something that changes: a cart, a counter, the last customer | no. Put it inside a function that makes it |'),
      `// cart.mjs is the trap:   const items = [];   export const add = x => items.push(x);   export const list = () => items;
// carts.mjs is the cure:  export function createCart() { const items = []; return { add: x => items.push(x), list: () => items }; }
import * as first from "./cart.mjs";
import * as second from "./cart.mjs";           // looks like another cart
import { createCart } from "./carts.mjs";

first.add("Reem: 2 x Decaf");
console.log("the cart of Fahad:", second.list());

const reem = createCart(), fahad = createCart();
reem.add("2 x Decaf");
console.log("the cart of Fahad:", fahad.list());`,
      B('الموقع عمل أسبوعاً مع عميل واحد في كل مرة. في يوم العرض رأى فهد طلبات ريم وعنوان منزلها. السلة كانت في أعلى الوحدة.', 'The site worked for a week, with one customer at a time. On the day of the sale Fahad saw the orders of Reem, and her home address. The cart was at the top of a module.'), { node: 1, files: { 'cart.mjs': 'const items = []; export const add = x => items.push(x); export const list = () => items;', 'carts.mjs': 'export function createCart() { const items = []; return { add: x => items.push(x), list: () => items }; }' } }),
    L(B('استيراد يعمل شيئاً، ودائرة بلا بداية', 'An import that does things, and a circle with no start'),
      B('**كل سطر في أعلى الوحدة يعمل لحظة الاستيراد.** كتب سامي في `report.mjs` دالة مفيدة، وفي آخر الملف سطراً يرسل التقرير. استورد عمر الدالة ليجربها، **فأُرسل التقرير إلى هدى عند منتصف الليل.**\n\nالقاعدة: **الاستيراد لا يفعل شيئاً يُرى.** لا كتابة ملف، ولا سؤال شبكة، ولا طباعة، ولا مؤقت. ما يعمل يوضع في ملف واحد اسمه `main.mjs`، ولا يستورده أحد.\n\n**وكل الـ`import` تعمل قبل سطرك الأول،** أينما كتبتها. لذلك تُكتب في الأعلى، فالكود يقول الحقيقة عن ترتيبه.\n\n**والدائرة:** ‏`orders.mjs` يستورد من `customers.mjs`، و`customers.mjs` يستورد من `orders.mjs`. من يبدأ؟ أحدهما سيقرأ اسماً لم يُصنع بعد:\n\n```text\nReferenceError: Cannot access \'orders\' before initialization\n```\n\nوأسوأ منها دائرة **لا تشتكي اليوم**: إن استُعمل الاسم داخل دالة تُنادى لاحقاً عملت. ثم يضيف أحد سطراً في الأعلى، فتنكسر في ملف لم يلمسه.\n\n**كيف تفك الدائرة؟**\n\n1. ما يحتاجه الاثنان ينتقل إلى ملف ثالث يستوردانه.\n2. أو يأخذ أحدهما ما يحتاجه كمُدخل: `customerTotal(customer, orders)`.\n\n**وإن احتجت إلى وحدة أحياناً فقط** فهناك `import()` مع قوسين. تعيد وعداً، وتُحمّل حين تصل إليها:\n\n```js\nif (format === "excel") {\n  const { toExcel } = await import("./excel.mjs");     // only now, and only if needed\n}\n```',
        '**Each line at the top of a module runs at the moment of the import.** Sami wrote a useful function in `report.mjs`, and as the last line of the file one that sends the report. Omar imported the function to try it, **and the report went to Huda at midnight.**\n\nThe rule: **an import does nothing that can be seen.** It writes no file, asks no network, prints nothing and starts no timer. What does the work goes into one file called `main.mjs`, and nobody imports that.\n\n**And all `import` lines run before your first line,** wherever you write them. So they go to the top, and the code tells the truth about its order.\n\n**And the circle:** `orders.mjs` imports from `customers.mjs`, and `customers.mjs` imports from `orders.mjs`. Who begins? One of them will read a name that is not made yet:\n\n```text\nReferenceError: Cannot access \'orders\' before initialization\n```\n\nWorse is a circle that **does not complain today**: if the name is used inside a function that is called later, it works. Then somebody adds a line at the top, and it breaks in a file that nobody touched.\n\n**How do you open the circle?**\n\n1. What both need moves to a third file, and both import that.\n2. Or one of them gets what it needs as an input: `customerTotal(customer, orders)`.\n\n**And if you need a module only sometimes,** there is `import()` with brackets. It returns a promise, and loads when you get there:\n\n```js\nif (format === "excel") {\n  const { toExcel } = await import("./excel.mjs");     // only now, and only if needed\n}\n```'),
      `console.log("3. the first line of main.mjs");
import { b } from "./b.mjs";                       // written second, and it ran before line one
console.log("4. b is", b);

const wanted = ["csv", "json"];
for (const kind of wanted) {
  const { write } = await import(\`./\${kind}.mjs\`); // loads at this moment
  console.log(write([{ id: 7, total: 92 }]));
}

await import("./circle-a.mjs").catch(error => console.log(\`\${error.name}: \${error.message}\`));`,
      B('الفاحص يستورد ملفك ليجرب دالة واحدة، فيبدأ برنامجك كله، ويمسح مجلد النتائج. الملف الذي فيه دوال يستوردها غيرك لا يعمل وحده.', 'A checker imports your file to try one function, and your whole program starts and clears the folder of results. A file with functions that others import does no work by itself.'), { node: 1, files: { 'b.mjs': 'console.log("1. b.mjs starts"); export const b = 2; console.log("2. b.mjs ends");', 'csv.mjs': 'console.log("(csv.mjs loads)"); export const write = rows => Object.keys(rows[0]).join(",") + " / " + rows.map(r => Object.values(r).join(",")).join(" / ");', 'json.mjs': 'console.log("(json.mjs loads)"); export const write = rows => JSON.stringify(rows);', 'circle-a.mjs': 'import { b } from "./circle-b.mjs"; export const orders = [b];', 'circle-b.mjs': 'import { orders } from "./circle-a.mjs"; export const b = orders.length;' } }),
    L(B('ماذا أضع في أي ملف؟', 'What goes into which file?'),
      B('التقسيم السهل: `functions.mjs` و`utils.mjs` و`helpers.mjs`. وبعد شهر لا يعرف أحد أين الضريبة. **الاسم الجيد يقول الموضوع:** `money`، `orders`، `report`.\n\n**والتقسيم الذي يغيّر حياتك: القلب والأطراف.**\n\n| القلب | الأطراف |\n| --- | --- |\n| يحسب ويقرر | تلمس العالم: ملف، شبكة، ساعة، شاشة |\n| المُدخل نفسه يعطي الناتج نفسه دائماً | النتيجة تتغير كل مرة |\n| يُفحص في لحظة، بلا ملفات وبلا إنترنت | يُفحص ببطء، فاجعلها رقيقة |\n| `makeReport(orders, today)` | `readFile`، `fetch`، `new Date()`، `process.env` |\n\n`main.mjs` يقرأ من الأطراف، ويعطي القلب، ويكتب ما عاد منه:\n\n```text\nmain.mjs  ──▶  orders.mjs   (text -> orders)\n          ──▶  report.mjs   (orders -> text)   ──▶  money.mjs\n```\n\n**السهام في اتجاه واحد.** ‏`money.mjs` لا يعرف أن هناك تقريراً، فتستعمله غداً في الفاتورة. وإن رسمت سهماً يعود إلى الخلف فقد وجدت الدائرة قبل أن تجدك.\n\n**علامة سريعة:** افتح ملف القلب وابحث عن `process.` و`node:` و`new Date()` و`fetch`. إن وجدت شيئاً منها فاجعله مُدخلاً.\n\n**ومتى لا تقسّم؟**\n\n- برنامج من ستين سطراً تقرؤه مرة واحدة: ملف واحد أفضل.\n- ملف لكل دالة: تقفز بين عشرين ملفاً لتفهم سطراً.\n- شيئان يتغيران معاً دائماً: مكانهما معاً.\n\nاسأل: **إن تغيّر شيء واحد في العمل، فكم ملفاً أفتح؟** الجواب الجيد واحد.',
        'The easy way to split: `functions.mjs`, `utils.mjs`, `helpers.mjs`. After a month nobody knows where the tax is. **A good name says the subject:** `money`, `orders`, `report`.\n\n**And the split that changes your life: the core and the edges.**\n\n| The core | The edges |\n| --- | --- |\n| works things out and decides | touch the world: a file, the network, the clock, the screen |\n| the same input always gives the same result | the result is different each time |\n| checked in a moment, without files or internet | slow to check, so keep them thin |\n| `makeReport(orders, today)` | `readFile`, `fetch`, `new Date()`, `process.env` |\n\n`main.mjs` reads from the edges, gives it to the core, and writes what comes back:\n\n```text\nmain.mjs  ──▶  orders.mjs   (text -> orders)\n          ──▶  report.mjs   (orders -> text)   ──▶  money.mjs\n```\n\n**The arrows go one way.** `money.mjs` does not know that there is a report, so tomorrow you use it for the invoice. And if you have to draw an arrow that goes back, you found the circle before it found you.\n\n**A quick sign:** open a file of the core and search for `process.`, `node:`, `new Date()` and `fetch`. If you find one, make it an input.\n\n**And when do you not split?**\n\n- A program of sixty lines that you read in one go: one file is better.\n- A file for each function: you jump between twenty files to understand one line.\n- Two things that always change together: they belong together.\n\nAsk: **if one thing in the business changes, how many files do I open?** A good answer is one.'),
      `// before: nobody can check this on another day
const greetingNow = () => new Date().getHours() < 12 ? "Good morning" : "Good evening";

// after: the clock is an input, and the whole day is checked in a moment
const greeting = hour => hour < 12 ? "Good morning" : "Good evening";
console.log([0, 11, 12, 23].map(h => \`\${h}: \${greeting(h)}\`).join(" | "));

// the core of a report: orders and a day go in, a text comes out
const makeReport = (orders, day) => {
  const mine = orders.filter(o => o.day === day);
  return \`\${day}: \${mine.length} orders, \${mine.reduce((sum, o) => sum + o.total, 0)} SAR\`;
};
const orders = [{ day: "2027-01-02", total: 92 }, { day: "2027-01-02", total: 30 }, { day: "2027-01-01", total: 420 }];
console.log(makeReport(orders, "2027-01-02"));
console.log(makeReport(orders, "2028-02-29"));     // 2028-02-29: 0 orders, 0 SAR`,
      B('تقرير «اليوم» جيد كل يوم، إلا ليلة رأس السنة. لا أحد يستطيع أن يعيد الخطأ، لأن `new Date()` في وسط الحساب. لو كان اليوم مُدخلاً لأعدته في ثانية.', 'The report of “today” is fine each day, but not on the last night of the year. Nobody can make the fault come back, as there is a `new Date()` in the middle of the calculation. With the day as an input it takes a second.'), { run: 'js' })
  ],
  practice: [
    P('اصنع مجلد `week15`، وفيه `money.mjs` و`main.mjs` من الدرس الأول، وشغّل `node main.mjs`.', 'Make a folder `week15` with `money.mjs` and `main.mjs` from the first lesson, and run `node main.mjs`.', '‏`105.80 SAR`. ولا تحتاج إلى أي إعداد: الامتداد `.mjs` يقول لـNode إن في الملف `import`.', '`105.80 SAR`. It needs no setting: the ending `.mjs` tells Node that the file uses `import`.'),
    P('احذف `.mjs` من سطر `import`، وشغّل. ثم أعدها واحذف `./`.', 'Take `.mjs` out of the `import` line and run it. Then put it back and take out the `./`.', '‏`Cannot find module` ثم `Cannot find package`. الكلمة الثانية هي التي تقول لك أين بحث.', '`Cannot find module`, and then `Cannot find package`. That last word tells you where it looked.'),
    P('أضف في `money.mjs` السطر `console.log("money is here")`، واستورد الملف من ملفين يستوردهما `main.mjs`.', 'Add `console.log("money is here")` to `money.mjs`, and import it from two files that `main.mjs` imports.', 'يظهر السطر مرة واحدة، وقبل أول سطر في `main.mjs`. احذفه بعد ذلك.', 'The line shows once, and before the first line of `main.mjs`. Take it out afterwards.'),
    P('في VS Code اضغط على `withVat` في `main.mjs` ومعها Ctrl. ثم ضع المؤشر عليها واضغط Shift+F12.', 'In VS Code hold Ctrl and click on `withVat` in `main.mjs`. Then put the cursor on it and press Shift+F12.', 'الأولى تأخذك إلى مكان الدالة، والثانية تعرض كل من يستعملها. هكذا تقرأ مشروعاً لا تعرفه.', 'The first takes you to the function, and the second shows all who use it. That is how you read a project that you do not know.'),
    P('في VS Code غيّر اسم `withVat` بزر F2 من داخل `money.mjs`.', 'In VS Code change the name of `withVat` with F2, from inside `money.mjs`.', 'تغيّر في كل الملفات معاً. جرّب بعدها `git diff` لترى ما لمسه.', 'It changed in all files at once. Try `git diff` afterwards to see what it touched.'),
    P('افتح أطول برنامج كتبته في الشهر الثالث، واكتب على ورقة أسماء ثلاثة ملفات تقسّمه إليها، وارسم السهام بينها.', 'Open the longest program that you wrote in month three. Write down the names of three files that you would split it into, and draw the arrows between them.', 'إن كان هناك سهم يعود إلى الخلف فانقل شيئاً. والورقة أرخص مكان لهذا الخطأ.', 'If an arrow goes back, move something. And paper is the cheapest place for this mistake.')
  ],
  drills: [
    D(B('هذه السلة مشتركة بين كل العملاء. اجعلها `createCart()`: تعيد سلة جديدة في كل نداء، وفيها `add(name, bags)` و`total()` (مجموع الأكياس) و`names()` (نسخة من الأسماء).', 'This cart is shared by all customers. Make it `createCart()`: it returns a new cart at each call, with `add(name, bags)`, `total()` (the sum of the bags) and `names()` (a copy of the names).'),
      `const items = [];
function createCart() {
  return {
    add: (name, bags) => { items.push({ name, bags }); },
    total: () => items.reduce((sum, item) => sum + item.bags, 0),
    names: () => items.map(item => item.name)
  };
}`,
      { test: `const reem = createCart(), fahad = createCart();
reem.add("Decaf", 2); reem.add("House blend", 1);
expect(fahad.total(), 0, "the cart of Fahad, before Fahad took anything");
fahad.add("Brava", 1);
expect([reem.total(), fahad.total()], [3, 1], "the two totals");
expect([reem.names(), fahad.names()], [["Decaf", "House blend"], ["Brava"]], "the names");
reem.names().push("Gift box");
expect(reem.names().length, 2, "after somebody changed the list that they got");
expect(createCart().names(), [], "a new cart");` },
      [B('سطر واحد في المكان الخطأ. أين تعيش `items` الآن؟', 'One line is in the wrong place. Where does `items` live now?'), B('انقلها إلى داخل `createCart`، قبل `return`.', 'Move it into `createCart`, before the `return`.')],
      `function createCart() {
  const items = [];
  return {
    add: (name, bags) => { items.push({ name, bags }); },
    total: () => items.reduce((sum, item) => sum + item.bags, 0),
    names: () => items.map(item => item.name)
  };
}`),
    D(B('هذه الدالة تقرأ الساعة بنفسها، فلا يمكن فحصها. اجعل الوقت مُدخلاً: `isOpen(now)` مع كائن `Date`. المحل مفتوح من 8 إلى ما قبل 23، والجمعة من 14.', 'This function looks at the clock by itself, so nobody can check it. Make the time an input: `isOpen(now)` with a `Date` object. The shop is open from 8 until just before 23, and on Friday from 14.'),
      `function isOpen() {
  const now = new Date();
  const from = now.getDay() === 5 ? 14 : 8;
  return now.getHours() >= from && now.getHours() < 23;
}`,
      { test: `const at = (day, hour, minute = 0) => isOpen(new Date(2027, 0, day, hour, minute));
expect([at(2, 7, 59), at(2, 8), at(2, 22, 59), at(2, 23)], [false, true, true, false], "Saturday at 7:59, 8:00, 22:59 and 23:00");
expect([at(1, 8), at(1, 13, 59), at(1, 14)], [false, false, true], "Friday at 8:00, 13:59 and 14:00");` },
      [B('اسم المُدخل هو اسم المتغير نفسه.', 'The input has the same name as the variable.'), B('ضع `now` بين القوسين، واحذف السطر الذي يصنعه.', 'Put `now` between the brackets, and take out the line that makes it.')],
      `function isOpen(now) {
  const from = now.getDay() === 5 ? 14 : 8;
  return now.getHours() >= from && now.getHours() < 23;
}`),
    D(B('اكتب `runOrder(imports, start)`: بأي ترتيب تعمل الملفات؟ ‏`imports` يقول ماذا يستورد كل ملف، بالترتيب. الملف يعمل بعد كل ما يستورده، ومرة واحدة. لا دوائر هنا.', 'Write `runOrder(imports, start)`: in which order do the files run? `imports` says what each file imports, in order. A file runs after all that it imports, and only once. There are no circles here.'),
      `function runOrder(imports, start) {
  const order = [];

  return order;
}`,
      { test: `expect(runOrder({ main: [] }, "main"), ["main"], "one file");
expect(runOrder({ main: ["money"], money: [] }, "main"), ["money", "main"], "main imports money");
const shop = { main: ["orders", "report"], orders: ["money"], report: ["money", "dates"], money: [], dates: [], old: ["money"] };
expect(runOrder(shop, "main"), ["money", "orders", "dates", "report", "main"], "the shop: money is needed twice, and old by nobody");
expect(runOrder(shop, "report"), ["money", "dates", "report"], "starting at report");` },
      [B('دالة في الداخل تزور ملفاً: تزور أولاً كل ما يستورده، ثم تضيفه إلى `order`.', 'A function inside visits a file: first it visits all that the file imports, and then it adds the file to `order`.'), B('إن كان الملف في `order` من قبل فارجع في الحال.', 'If the file is in `order` already, return at once.')],
      `function runOrder(imports, start) {
  const order = [];
  const visit = file => {
    if (order.includes(file)) return;
    for (const needed of imports[file]) visit(needed);
    order.push(file);
  };
  visit(start);
  return order;
}`),
    D(B('اكتب `findCircle(imports)`: تعيد أول دائرة تجدها كقائمة، مثل `["orders", "customers", "orders"]`، أو `null`. ابدأ بالملفات حسب ترتيبها في الكائن.', 'Write `findCircle(imports)`: it returns the first circle that it finds as a list, such as `["orders", "customers", "orders"]`, or `null`. Begin with the files in their order in the object.'),
      `function findCircle(imports) {
  const visit = (file, path) => {
    // path: how we got here

    return null;
  };

  return null;
}`,
      { test: `expect(findCircle({ main: ["money"], money: [] }), null, "no circle");
expect(findCircle({ main: ["a", "b"], a: ["c"], b: ["c"], c: [] }), null, "two ways to the same file are no circle");
expect(findCircle({ orders: ["customers"], customers: ["orders"] }), ["orders", "customers", "orders"], "two files");
expect(findCircle({ main: ["a"], a: ["b"], b: ["c"], c: ["a"] }), ["a", "b", "c", "a"], "without main, which is not in the circle");
expect(findCircle({ one: [], self: ["self"] }), ["self", "self"], "a file that imports itself");` },
      [B('إن كان الملف في الطريق الذي جئنا منه فقد عدنا إليه: هذه هي الدائرة.', 'If the file is on the path that we came by, we are back at it: that is the circle.'), B('الدائرة تبدأ من أول ظهور له: `[...path.slice(path.indexOf(file)), file]`.', 'The circle begins where it was first seen: `[...path.slice(path.indexOf(file)), file]`.'), B('زُر كل ما يستورده مع `[...path, file]`، وأعد أول نتيجة ليست `null`.', 'Visit all that it imports with `[...path, file]`, and return the first result that is not `null`.')],
      `function findCircle(imports) {
  const visit = (file, path) => {
    if (path.includes(file)) return [...path.slice(path.indexOf(file)), file];
    for (const needed of imports[file]) {
      const circle = visit(needed, [...path, file]);
      if (circle) return circle;
    }
    return null;
  };
  for (const file of Object.keys(imports)) {
    const circle = visit(file, []);
    if (circle) return circle;
  }
  return null;
}`),
    D(B('اكتب `wrongArrows(imports, layers)`: ‏`layers` طبقات من الأعلى إلى الأسفل، والملف يستورد من طبقة **تحته** فقط. أعد قائمة مثل `"money -> report"` لكل سهم مخالف، بالترتيب.', 'Write `wrongArrows(imports, layers)`: `layers` are layers from top to bottom, and a file imports only from a layer **below** its own. Return a list such as `"money -> report"` with each arrow that breaks this, in order.'),
      `function wrongArrows(imports, layers) {

}`,
      { test: `const layers = [["main"], ["orders", "report"], ["money", "dates"]];
expect(wrongArrows({ main: ["orders", "report"], orders: [], report: ["money"], money: [], dates: [] }, layers), [], "all is well");
expect(wrongArrows({ main: ["money"], orders: ["report"], report: [], money: ["report"], dates: ["main", "money"] }, layers), ["orders -> report", "money -> report", "dates -> main", "dates -> money"], "the same layer, upwards, and far upwards");` },
      [B('دالة صغيرة تجد رقم الطبقة: `layers.findIndex(layer => layer.includes(file))`.', 'A small function finds the number of the layer: `layers.findIndex(layer => layer.includes(file))`.'), B('السهم مخالف إن كان رقم الهدف أصغر من رقم المصدر أو يساويه.', 'An arrow is wrong if the number of its target is smaller than that of its source, or the same.')],
      `function wrongArrows(imports, layers) {
  const level = file => layers.findIndex(layer => layer.includes(file));
  return Object.entries(imports).flatMap(([file, list]) =>
    list.filter(needed => level(needed) <= level(file)).map(needed => \`\${file} -> \${needed}\`));
}`)
  ],
  code: [
    C(B('برنامج من أربعة ملفات: القلب والأطراف', 'A program of four files: the core and the edges'), `// ----- money.mjs -----     the core: knows nothing of orders
const round = n => Math.round(n * 100) / 100;
export const withVat = price => round(price * 1.15);
export const format = n => \`\${n.toFixed(2)} SAR\`;

// ----- orders.mjs -----    the core: text goes in, orders come out
export const readOrders = text => text.trim().split("\\n").slice(1).map(line => {
  const [id, name, total] = line.split(",");
  return { id: Number(id), name, total: Number(total) };
});

// ----- report.mjs -----    the core: orders go in, text comes out
import { withVat, format } from "./money.mjs";
export const makeReport = orders => orders.map(o => \`\${o.id}  \${o.name}  \${format(withVat(o.total))}\`).join("\\n");

// ----- main.mjs -----      the edge: the only file that touches the world. Nobody imports it.
import { readFile } from "node:fs/promises";
import { readOrders } from "./orders.mjs";
import { makeReport } from "./report.mjs";

const file = new URL("./orders.csv", import.meta.url);      // next to this file, wherever you run it from
console.log(makeReport(readOrders(await readFile(file, "utf8"))));`, { show: 1 })
  ],
  words: [
    W('module', 'ملف له باب: يُخرج ما يريد ويخفي الباقي', 'a file with a door: it sends out what it wants and hides the rest', 'The tax lives in one module.'),
    W('named export', 'شيء يخرج من الوحدة باسمه', 'a thing that leaves the module under its name', 'Use a named export, so that people can search for it.'),
    W('default export', 'الشيء الوحيد الذي يخرج بلا اسم', 'the one thing that leaves without a name', 'The settings file has a default export.'),
    W('core', 'الجزء الذي يحسب ولا يلمس العالم', 'the part that works things out and touches nothing outside', 'Keep the clock out of the core.'),
    W('entry point', 'الملف الذي تشغّله، ولا يستورده أحد', 'the file that you run, and that nobody imports', 'The entry point is main.mjs.'),
    W('cycle', 'ملفان يحتاج كل منهما إلى الآخر', 'two files that need each other', 'There is a cycle between orders and customers.')
  ],
  read: [
    R('MDN: JavaScript modules', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules', 'الدليل الكامل. اقرأ منه الآن حتى `Renaming imports and exports`، وارجع للباقي في اليوم الخامس.', 'The full guide. For now read up to `Renaming imports and exports`, and come back for the rest on day five.'),
    R('Node.js: ECMAScript modules', 'https://nodejs.org/api/esm.html', 'ما يفعله Node بالضبط. مفيد فيه قسم `import.meta`: مكان الملف نفسه.', 'What Node does exactly. The part about `import.meta` is useful: where the file itself is.')
  ],
  challenge: B('خذ مشروع الشهر الثاني (أو أي برنامج لك فوق مئة سطر)، وقسّمه إلى `main.mjs` وملفين أو ثلاثة للقلب، دون أن يتغير حرف واحد فيما يطبعه. احفظ الناتج القديم في ملف قبل أن تبدأ: `node old.mjs > before.txt`، ثم قارن. وفي القلب لا يوجد `process.` ولا `node:` ولا `new Date()`.',
        'Take the project of month two (or any program of yours with over a hundred lines) and split it into `main.mjs` and two or three files for the core, without changing a letter of what it prints. Keep the old output in a file before you begin: `node old.mjs > before.txt`, and then compare. And in the core there is no `process.`, no `node:` and no `new Date()`.'),
  quiz: [
    T(B('أكمل الكلمة التي تجعل الدالة تخرج من الملف: `____ const withVat = price => price * 1.15;`', 'Complete the word that lets the function out of the file: `____ const withVat = price => price * 1.15;`'), ['export'], B('بدونها تبقى للملف وحده، ولا يستطيع أحد أن يعتمد عليها.', 'Without it the function belongs to the file alone, and nobody can rely on it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst createCounter = () => {\n  let n = 0;\n  return () => { n += 1; return n; };\n};\nconst a = createCounter(), b = createCounter();\na(); a();\nconsole.log(b());\n```', 'What is printed?\n\n```js\nconst createCounter = () => {\n  let n = 0;\n  return () => { n += 1; return n; };\n};\nconst a = createCounter(), b = createCounter();\na(); a();\nconsole.log(b());\n```'), ['1'], B('كل نداء يصنع `n` جديدة، فعدّاد `a` لا يلمس عدّاد `b`.', 'Each call makes a new `n`, so the counter `a` does not touch the counter `b`.'), {}),
    T(B('خمسة ملفات تستورد `prices.mjs`. كم مرة تعمل سطوره؟', 'Five files import `prices.mjs`. How many times do its lines run?'), ['1', 'once', 'one'], B('الأول يشغّله، والبقية تأخذ ما صنعه. لذلك ما في أعلاه مشترك بين الجميع.', 'The first runs it, and the others take what it made. So what is at its top is shared by all.'), {}),
    Q(B('الرسالة: `Cannot find package \'money.mjs\'`. ما الذي نسيته؟', 'The message is `Cannot find package \'money.mjs\'`. What did you forget?'), [
      B('‏`./` قبل اسم الملف', 'the `./` before the file name'),
      B('‏`.mjs` في آخر الاسم', 'the `.mjs` at the end of the name'),
      B('‏`export` داخل الملف', 'the `export` inside the file'),
      B('الأقواس حول الاسم', 'the braces around the name')
    ], B('بلا نقطة يظن Node أنك تريد حزمة من `node_modules`.', 'Without the dot, Node thinks that you want a package from `node_modules`.')),
    Q(B('لماذا نفضّل الأسماء على `export default`؟', 'Why do we choose names over `export default`?'), [
      B('الاسم واحد في كل الملفات، فنجده', 'the name is the same in all files, so we find it'),
      B('‏`default` أبطأ حين يبدأ البرنامج', '`default` is slower when the program starts'),
      B('‏`default` لا تقبل الدوال أبداً', '`default` does not take functions at all'),
      B('الأسماء تعمل بلا سطر `import`', 'names work without an `import` line')
    ], B('وخطأ في حرف من الاسم يظهر في الحال، ومع `default` لا أحد يلاحظ.', 'And a wrong letter in a name shows at once, while nobody notices it with `default`.')),
    Q(B('استورد عمر دالة من `report.mjs`، فأُرسل بريد. أين العيب؟', 'Omar imported a function from `report.mjs`, and a mail was sent. Where is the fault?'), [
      B('سطر الإرسال في أعلى الوحدة', 'the line that sends is at the top of the module'),
      B('الدالة تحتاج إلى `await` عند استيرادها', 'the function needs an `await` when it is imported'),
      B('‏`import` تنادي كل الدوال مرة لتفحصها', '`import` calls each function once to check it'),
      B('الملف لا يحمل `export default` في آخره', 'the file has no `export default` at its end')
    ], B('ما ليس داخل دالة يعمل عند الاستيراد. والعمل مكانه `main.mjs`.', 'What is not inside a function runs at the import. And the work belongs in `main.mjs`.')),
    Q(B('‏`orders.mjs` و`customers.mjs` يستورد كل منهما الآخر، ولا يظهر خطأ اليوم. ما أفضل ما تفعله؟', '`orders.mjs` and `customers.mjs` import each other, and there is no error today. What is best?'), [
      B('أنقل المشترك إلى ملف ثالث', 'move what they share to a third file'),
      B('أتركها، فهي تعمل', 'leave it, as it works'),
      B('أضعهما في مجلدين', 'put them into two folders'),
      B('أكتب الاستيراد في آخر الملف', 'write the import at the end of the file')
    ], B('الدائرة الصامتة تنكسر حين يضيف أحدهم سطراً في الأعلى، وفي ملف لم يلمسه.', 'A silent circle breaks when somebody adds a line at the top, and in a file that they did not touch.')),
    Q(B('أي ملف يصعب فحصه أكثر؟', 'Which file is hardest to check?'), [
      B('الذي يقرأ الساعة وسط الحساب', 'the one that reads the clock in the middle of a calculation'),
      B('الذي يأخذ قائمة ويعيد مجموعاً', 'the one that takes a list and returns a sum'),
      B('الذي فيه عشرون ثابتاً ولا دالة', 'the one with twenty fixed values and no function'),
      B('الذي يحوّل نصاً طويلاً إلى طلبات', 'the one that turns a long text into orders')
    ], B('لا تستطيع أن تعيد يوماً مضى. اجعل الوقت مُدخلاً وتنتهي المشكلة.', 'You cannot bring a past day back. Make the time an input, and the problem is gone.')),
    O(B('‏`main` يستورد `report`، و`report` يستورد `money`. رتّب ما يحدث عند `node main.mjs`.', '`main` imports `report`, and `report` imports `money`. Put in order what happens with `node main.mjs`.'), [
      B('يقرأ Node سطور `import` في الملفات الثلاثة', 'Node reads the `import` lines of the three files'),
      B('يعمل `money.mjs`', '`money.mjs` runs'),
      B('يعمل `report.mjs`', '`report.mjs` runs'),
      B('يعمل أول سطر في `main.mjs`', 'the first line of `main.mjs` runs')
    ], B('من لا يحتاج إلى أحد يبدأ، و`main` آخرهم.', 'The one that needs nobody begins, and `main` is last.'))
  ]
};
