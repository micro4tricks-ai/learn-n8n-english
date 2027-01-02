// JavaScript week 21, day 3 — which row does this one come from: the thread between items, the silent guess of n8n, one to many and back, joining by a key, and comparing two lists.
// The rules of the guess were measured 2027-01-02 in n8n 2.42.5, and then read in its source (assignPairedItems). room.mjs follows them, and was compared with n8n on the same workflows.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الخيط بين الصفوف', 'The thread between the rows'),
  goal: B('تعرف من أين جاء كل صف، وتمنع n8n من التخمين الخاطئ، وتفكك وتجمّع بلا أن يضيع شيء، وتربط قائمتين بالمفتاح، وتقول بالضبط ما الذي تغيّر بين ليلتين.',
        'You know where each row came from, keep n8n from guessing wrong, take rows apart and put them together without losing any, tie two lists by a key, and say exactly what changed between two nights.'),
  learn: [
    L(B('من أي صف جاء هذا؟', 'Which row does this one come from?'),
      B('الـworkflow: ‏`Get orders` ثم `Ask the courier` ثم `Write the message`. العقدة الأولى تعرف الاسم والهاتف. والثانية سألت شركة التوصيل، فأجابت بـ`{ status: "on the way" }` **وحدها**. وفي الثالثة تحتاج إلى الاسم. أين ذهب؟\n\nلم يذهب. كل عقدة عملت تحتفظ بما أخرجته، وتستطيع أن تسأل أي واحدة قبلك باسمها:\n\n| تكتب | تأخذ |\n|---|---|\n| `$(\'Get orders\').all()` | كل صفوفها |\n| `$(\'Get orders\').first()` | الأول |\n| `$(\'Get orders\').item` | **الصف الذي جاء منه صفي هذا** |\n| `$(\'Get orders\').itemMatching(i)` | الصف الذي جاء منه الصف رقم `i` |\n\n**كيف يعرف؟** كل item يحمل خيطاً صغيراً بجانب `json`:\n\n```js\n{ json: { status: "on the way" }, pairedItem: { item: 2 } }\n```\n\nمعناه: جئت من الصف 2 في العقدة التي قبلي. وn8n يتبع الخيط عقدة بعد عقدة حتى يصل إلى الاسم الذي طلبته. ينقطع في عقدة واحدة، فلا يصل.\n\n**متى `.item`؟** في وضع Each Item فقط. في All Items هي **دائماً للصف الأول**، بلا خطأ: جرّبنا ثلاثة طلبات، فحملت الثلاثة اسم الزبون الأول. استعمل هناك `itemMatching(i)`، أو الأفضل: المفتاح (الدرس الرابع).\n\n**وأسهل من الخيط كله:** لا ترمِ ما ستحتاجه. ‏`{ json: { ...item.json, status } }` تحمل الاسم معها إلى الآخر.',
        'The workflow is `Get orders`, then `Ask the courier`, then `Write the message`. The first node knows the name and the phone. The second asked the courier, and the answer was `{ status: "on the way" }` **and nothing else**. In the third you need the name. Where did it go?\n\nIt went nowhere. Each node that ran keeps what it gave, and you can ask any node before you by its name:\n\n| You write | You get |\n|---|---|\n| `$(\'Get orders\').all()` | all its rows |\n| `$(\'Get orders\').first()` | the first one |\n| `$(\'Get orders\').item` | **the row that this row of mine came from** |\n| `$(\'Get orders\').itemMatching(i)` | the row that row number `i` came from |\n\n**How does it know?** Each item carries a small thread next to its `json`:\n\n```js\n{ json: { status: "on the way" }, pairedItem: { item: 2 } }\n```\n\nIt means: I came from row 2 of the node before me. And n8n follows the thread from node to node, until it gets to the name that you asked for. If it is cut in one node, it does not get there.\n\n**When do you use `.item`?** Only in the mode Each Item. In All Items it is **always the one of the first row**, without an error: we tried it with three orders, and all three had the name of the first customer. Use `itemMatching(i)` there, or better: the key (lesson four).\n\n**And easier than the whole thread:** do not throw away what you will need. `{ json: { ...item.json, status } }` takes the name along to the end.'),
      `import { runWorkflow } from "./room.mjs";

const chain = (...nodes) => ({                                           // a workflow with one Code node after another
  nodes: nodes.map(([name, jsCode, each]) => ({ name, type: "n8n-nodes-base.code", parameters: { jsCode, mode: each ? "runOnceForEachItem" : "runOnceForAllItems" } })),
  connections: Object.fromEntries(nodes.slice(1).map(([name], i) => [nodes[i][0], { main: [[{ node: name }]] }])),
});

const ORDERS = \`return [{ json: { order: "MK-1042", name: "Reem" } }, { json: { order: "MK-1043", name: "Fahad" } }, { json: { order: "MK-1044", name: "Maha" } }];\`;
const COURIER = \`return { json: { status: "stop " + ($itemIndex + 1) } };\`;        // the answer has no name in it

const each = \`return { json: { text: $('Get orders').item.json.name + ": " + $json.status } };\`;
const all = \`return $input.all().map(item => ({ json: { text: $('Get orders').item.json.name + ": " + item.json.status } }));\`;
const matching = \`return $input.all().map((item, i) => ({ json: { text: $('Get orders').itemMatching(i).json.name + ": " + item.json.status } }));\`;

for (const [title, body, perItem] of [["Each Item, .item", each, true], ["All Items, .item", all, false], ["All Items, itemMatching", matching, false]]) {
  const result = await runWorkflow(chain(["Get orders", ORDERS], ["Ask the courier", COURIER, true], ["Write the message", body, perItem]));
  console.log(title.padEnd(25), result["Write the message"].items.map(item => item.json.text).join(", "));
}`,
      B('استعملوا `.item` في وضع All Items. وصلت إلى ثلاثين زبوناً رسالة تبدأ: أهلاً ريم.', 'They used `.item` in the mode All Items. Thirty customers got a message that began with: Hello Reem.'), { node: 1 }),
    L(B('n8n يخمّن، ولا يقول', 'n8n makes a guess, and does not say so'),
      B('كتبت `return rows.map(row => ({ json: row }))` ولم تكتب `pairedItem`. فمن وضع الخيط؟ **n8n خمّنه.** وهذه قواعده كما قسناها:\n\n| دخل | خرج | التخمين |\n|---|---|---|\n| 1 | أي عدد | كلها من الصف 0 |\n| 5 | 5 | **بالمكان**: الأول من الأول، والثاني من الثاني |\n| 5 | 1 | من الصف 0 |\n| 5 | 3 | لا تخمين. عند السؤال: ‏`Paired item data … is unavailable` |\n\nالسطر الأخير هو **الجيد**: خطأ أحمر واضح. الخطر في الثاني والثالث.\n\n**رتّبت القائمة؟** دخل خمسة وخرج خمسة، فيربط n8n الأول بالأول. لكن الأول الآن هو صاحب أكبر مبلغ! فيخرج اسم زبون مع طلب غيره، **والعقدة خضراء**.\n\n**والعلاج:**\n\n1. **أعد الـitems التي أخذتها** حين لا تحتاج إلى سجل جديد. ‏`$input.all().filter(…)` و`.toSorted(…)` تحملان الخيط الصحيح.\n2. في سجل جديد اكتبه بيدك، **قبل** الترتيب والحذف:\n\n```js\n$input.all()\n  .map((item, i) => ({ json: { ...item.json, total }, pairedItem: { item: i } }))\n  .toSorted((a, b) => b.json.total - a.json.total)\n```\n\n‏`{ ...item, json: {…} }` تفعل الشيء نفسه، لأن `item` يحمل خيطه.\n\n**فالعادة:** كلما كتبت `json:` في عقدة ترتّب أو تحذف، اسأل: أين `pairedItem`؟',
        'You wrote `return rows.map(row => ({ json: row }))`, and no `pairedItem`. So who put the thread there? **n8n guessed it.** These are its rules, as we measured them:\n\n| In | Out | The guess |\n|---|---|---|\n| 1 | any number | all of them from row 0 |\n| 5 | 5 | **by place**: the first from the first, the second from the second |\n| 5 | 1 | from row 0 |\n| 5 | 3 | no guess. When you ask: `Paired item data … is unavailable` |\n\nThe last line is **the good one**: a clear error in red. The danger is in the second and the third.\n\n**Did you sort the list?** Five came in and five went out, so n8n ties the first to the first. But the first one is now the order with the largest amount! So the name of one customer goes out with the order of another, **and the node is green**.\n\n**And the remedy:**\n\n1. **Return the items that you took**, if you do not need a new record. `$input.all().filter(…)` and `.toSorted(…)` carry the right thread.\n2. With a new record, write it yourself, **before** you sort and filter:\n\n```js\n$input.all()\n  .map((item, i) => ({ json: { ...item.json, total }, pairedItem: { item: i } }))\n  .toSorted((a, b) => b.json.total - a.json.total)\n```\n\n`{ ...item, json: {…} }` does the same, since an `item` carries its thread.\n\n**So the habit is:** each time you write `json:` in a node that sorts or filters, ask: where is the `pairedItem`?'),
      `import { runWorkflow } from "./room.mjs";

const chain = (...nodes) => ({                                           // a workflow with one Code node after another
  nodes: nodes.map(([name, jsCode, each]) => ({ name, type: "n8n-nodes-base.code", parameters: { jsCode, mode: each ? "runOnceForEachItem" : "runOnceForAllItems" } })),
  connections: Object.fromEntries(nodes.slice(1).map(([name], i) => [nodes[i][0], { main: [[{ node: name }]] }])),
});

const ORDERS = \`return [["Reem", 92], ["Fahad", 420], ["Maha", 30]].map(([name, total]) => ({ json: { name, total } }));\`;
const SAME = \`return { json: { ...$json } };\`;
const WHO = \`return { json: { now: $json.name, askedFor: $('Get orders').item.json.name } };\`;

const bodies = {
  "new records, sorted": "return $input.all().map(item => ({ json: { ...item.json } })).toSorted((a, b) => b.json.total - a.json.total);",
  "the thread by hand": "return $input.all().map((item, i) => ({ json: { ...item.json }, pairedItem: { item: i } })).toSorted((a, b) => b.json.total - a.json.total);",
  "the same items, sorted": "return $input.all().toSorted((a, b) => b.json.total - a.json.total);",
  "new records, filtered": "return $input.all().map(item => ({ json: { ...item.json } })).filter(item => item.json.total > 50);",
};
for (const [title, body] of Object.entries(bodies)) {
  const workflow = chain(["Get orders", ORDERS], ["Check", SAME, true], ["Sort", body], ["Message", WHO, true]);
  const answer = await runWorkflow(workflow).then(result => result.Message.items.map(({ json }) => \`\${json.now}\${json.now === json.askedFor ? "" : \` ← \${json.askedFor}!\`}\`).join(", "), error => error.message.slice(0, 74) + "…");
  console.log(title.padEnd(23), answer);
}`,
      B('رُتّبت الطلبات من الأكبر، ثم أُخذ الهاتف بـ`.item`. وصل رابط دفع بأربعة آلاف ريال إلى من طلب كوباً.', 'The orders were sorted with the largest first, and then the phone was taken with `.item`. A link to pay four thousand riyals reached somebody who had ordered a mug.'), { node: 1 }),
    L(B('واحد إلى كثير، وكثير إلى واحد', 'One to many, and many to one'),
      B('طلب فيه ثلاثة أصناف، والمخزن يريد صفاً لكل صنف. **تفكيك:**\n\n```js\nreturn $input.all().flatMap((item, i) =>\n  item.json.lines.map(line => ({ json: { order: item.json.order, ...line }, pairedItem: { item: i } })));\n```\n\nالأصناف الثلاثة تحمل الخيط نفسه، إلى طلبها. وهذا صحيح: لكل صنف طلب واحد.\n\nثم التقرير يريد العكس: صف لكل فرع فيه المجموع. **تجميع.** الصف الواحد جاء من كثير، فالخيط **قائمة**:\n\n```js\npairedItem: [{ item: 0 }, { item: 3 }, { item: 4 }]\n```\n\n**وماذا يعطي `.item` بعد التجميع؟** لا جواب واحد عنده. فيقول: ‏`Multiple matches`. وإن نسيت القائمة في صف واحد يجمع الكل، خمّن n8n الصف 0، وأعطاك اسماً واحداً من عشرين.\n\n**فماذا تفعل بعد التجميع؟** لا تسأل إلى الوراء. **ضع ما ستحتاجه داخل `json` وأنت تجمع**: الأسماء، وأرقام الطلبات، والعدد.\n\n**وفي التجميع ثلاثة أسئلة قبل الكود:**\n\n1. ما المفتاح؟ ‏`branch`. وهل يُكتب دائماً بشكل واحد؟ ‏`Olaya` و`olaya ` فرعان للبرنامج.\n2. ماذا عن صف بلا مفتاح؟ اجعل له مجموعة ظاهرة، لا تُسقطه.\n3. هل مجموع الناتج يساوي مجموع الداخل؟ افحصه في الكود نفسه. سطر واحد يكشف كل صف ضاع.',
        'An order has three items in it, and the store room wants one row for each. **Taking apart:**\n\n```js\nreturn $input.all().flatMap((item, i) =>\n  item.json.lines.map(line => ({ json: { order: item.json.order, ...line }, pairedItem: { item: i } })));\n```\n\nThe three rows carry the same thread, to their order. And that is right: each of them belongs to one order.\n\nThen the report wants the opposite: one row for each branch, with its total. **Putting together.** One row came from many, so the thread is **a list**:\n\n```js\npairedItem: [{ item: 0 }, { item: 3 }, { item: 4 }]\n```\n\n**And what does `.item` give after that?** It has no single answer. So it says: `Multiple matches`. And if you forget the list with one row that adds up everything, n8n guesses row 0, and gives you one name out of twenty.\n\n**So what do you do after putting together?** Do not ask backwards. **Put what you will need into the `json` while you do it**: the names, the order numbers, how many there were.\n\n**And three questions come before the code:**\n\n1. What is the key? It is `branch`. And is it always written in the same way? `Olaya` and `olaya ` are two branches to a program.\n2. What about a row without a key? Give it a group that everybody can see, and do not drop it.\n3. Is the sum of what goes out the same as the sum of what came in? Check that in the code itself. One line finds each row that got lost.'),
      `const orders = [
  { order: "MK-1042", branch: "Olaya", lines: [{ item: "Decaf", pieces: 2, price: 28 }, { item: "Mug", pieces: 1, price: 45 }] },
  { order: "MK-1043", branch: "olaya ", lines: [{ item: "Mug", pieces: 2, price: 45 }] },
  { order: "MK-1044", branch: "Malqa", lines: [{ item: "Decaf", pieces: 1, price: 28 }] },
  { order: "MK-1045", lines: [{ item: "Gift box", pieces: 1, price: 150 }] },
].map(json => ({ json }));
const sumOf = (list, pick) => list.reduce((sum, one) => sum + pick(one), 0);

// one to many: a row for each line of an order
const lines = orders.flatMap(({ json }, i) => json.lines.map(line => ({ json: { order: json.order, branch: json.branch, ...line, sum: line.pieces * line.price }, pairedItem: { item: i } })));
console.log(lines.length, "lines, from the orders", lines.map(line => line.pairedItem.item).join(" "));

// many to one: a row for each branch
const keyOf = branch => (branch ?? "").trim().toLowerCase() || "(no branch)";
const groups = Map.groupBy(lines.map((line, i) => ({ ...line.json, i })), line => keyOf(line.branch));
const report = [...groups].map(([branch, rows]) => ({
  json: { branch, sum: sumOf(rows, row => row.sum), orders: [...new Set(rows.map(row => row.order))] },
  pairedItem: rows.map(row => ({ item: row.i })),
}));
for (const row of report) console.log(JSON.stringify(row));

const before = sumOf(lines, line => line.json.sum), after = sumOf(report, row => row.json.sum);
if (before !== after) throw new Error(\`\${before} came in, and \${after} goes out\`);
console.log("the sums agree:", before, after);`,
      B('صفوف بلا فرع حُذفت بـ`filter(row => row.branch)`. كان التقرير أقل من البنك بمئة وخمسين كل يوم، ولم يُعرف السبب إلا بعد شهر.', 'Rows without a branch were dropped with `filter(row => row.branch)`. The report was 150 short of the bank each day, and it took a month to find out why.'), { run: 'js' }),
    L(B('بالمفتاح، لا بالمكان', 'By the key, and not by the place'),
      B('عندك طلبات، وعندك قائمة أسعار من عقدة أخرى. تريد السعر بجانب كل طلب. الكود السريع:\n\n```js\nreturn orders.map((order, i) => ({ json: { ...order.json, price: prices[i].json.price } }));\n```\n\nيعمل اليوم، لأن القائمتين بالترتيب نفسه. وغداً يُحذف صنف، فينزلق كل ما بعده: **كل الأسعار خاطئة، وكلها تبدو معقولة.**\n\n**اربط بشيء له معنى: المفتاح.** رمز الصنف موجود في الطلب وفي القائمة. فابنِ جدولاً مرة، ثم اسأله لكل صف:\n\n```js\nconst bySku = new Map(products.map(one => [keyOf(one.json.sku), one.json]));\nconst product = bySku.get(keyOf(order.json.sku));\n```\n\n**أربعة أشياء تفسد المفتاح:**\n\n| الحالة | العلاج |\n|---|---|\n| `7` عدد هنا و`"7"` نص هناك | ‏`String(x)` للطرفين |\n| ‏`" dec-250"` و`"DEC-250"` | ‏`trim()` و`toUpperCase()` للطرفين |\n| ‏`"007"` صارت `7` في Excel | لا علاج في الكود. أصلحها عند المصدر |\n| المفتاح مرتين في القائمة | خطأ واضح. الـ`Map` تبقي الأخير بصمت |\n\n**ومن لا سعر له؟** لا تكتب صفراً، ولا تُسقط الصف. ثلاث نتائج: وُجد، ولم يوجد، ومكرر. والثانية تخرج في قائمة يراها إنسان.\n\n**ولماذا جدول، لا `find`؟** ‏`find` داخل `map` تقرأ القائمة كلها لكل صف: عشرة آلاف في عشرة آلاف. والـ`Map` تقرأها مرة.',
        'You have orders, and you have a price list from another node. You want the price next to each order. The quick code:\n\n```js\nreturn orders.map((order, i) => ({ json: { ...order.json, price: prices[i].json.price } }));\n```\n\nIt works today, since both lists are in the same order. Tomorrow an item is taken out, and all that comes after it slides: **every price is wrong, and every price looks fine.**\n\n**Tie them with something that has a meaning: the key.** The code of the item is in the order and in the list. So build a table once, and then ask it for each row:\n\n```js\nconst bySku = new Map(products.map(one => [keyOf(one.json.sku), one.json]));\nconst product = bySku.get(keyOf(order.json.sku));\n```\n\n**Four things spoil a key:**\n\n| The case | The remedy |\n|---|---|\n| `7` is a number here, and `"7"` a text there | `String(x)` on both sides |\n| `" dec-250"` and `"DEC-250"` | `trim()` and `toUpperCase()` on both sides |\n| `"007"` became `7` in Excel | there is none in the code. Repair it at the source |\n| the key is in the list twice | a clear error. A `Map` keeps the last one in silence |\n\n**And who has no price?** Do not write a zero, and do not drop the row. There are three results: found, not found, and there twice. The second goes out in a list that a person sees.\n\n**And why a table, and not `find`?** A `find` inside a `map` reads the whole list for each row: ten thousand times ten thousand. A `Map` reads it once.'),
      `const orders = [{ order: "MK-1042", sku: "dec-250" }, { order: "MK-1043", sku: "MUG" }, { order: "MK-1044", sku: 7 }, { order: "MK-1045", sku: "TEA" }].map(json => ({ json }));
const products = [{ sku: "HOUSE-250", price: 25 }, { sku: "DEC-250 ", price: 28 }, { sku: "MUG", price: 45 }, { sku: "7", price: 12.5 }].map(json => ({ json }));

console.log("by place:", orders.map(({ json }, i) => \`\${json.sku} \${products[i].json.price}\`).join(", "));

const keyOf = sku => String(sku ?? "").trim().toUpperCase();
function tableOf(items, field) {
  const table = new Map();
  for (const { json } of items) {
    const key = keyOf(json[field]);
    if (table.has(key)) throw new Error(\`“\${key}” is in the list twice: \${table.get(key).price} and \${json.price}\`);
    table.set(key, json);
  }
  return table;
}
const bySku = tableOf(products, "sku");
const joined = orders.map(({ json }, i) => ({ json: { ...json, price: bySku.get(keyOf(json.sku))?.price ?? null }, pairedItem: { item: i } }));
console.log("by key:  ", joined.map(({ json }) => \`\${json.sku} \${json.price}\`).join(", "));
console.log("ask a person about:", joined.filter(({ json }) => json.price === null).map(({ json }) => \`\${json.order} (\${json.sku})\`).join(", "));

try { tableOf([...products, { json: { sku: "mug", price: 54 } }], "sku"); } catch (error) { console.log("✗", error.message); }

const many = Array.from({ length: 5000 }, (_, n) => ({ json: { sku: \`S\${n}\`, price: n } })), time = work => { const start = performance.now(); work(); return performance.now() - start; };
const slow = time(() => many.map(one => many.find(other => other.json.sku === one.json.sku))), fast = time(() => { const table = tableOf(many, "sku"); many.map(one => table.get(one.json.sku)); });
console.log(\`5,000 by 5,000: the table is \${slow / fast > 3 ? "many times faster" : "not much faster"}\`);`,
      B('حذفت هدى صنفاً من أول القائمة. فبيع الطاحون بسعر الكوب ساعتين، لأن الأسعار رُبطت بالمكان.', 'Huda took one item out at the top of the list. So for two hours the grinder was sold at the price of the mug, for the prices were tied by place.'), { run: 'js' }),
    L(B('ما الذي تغيّر منذ الأمس؟', 'What changed since yesterday?'),
      B('المورّد يرسل قائمة الأسعار كاملة كل ليلة: 400 صنف. تغيّر منها ثلاثة. إن كتبت الأربعمئة في متجرك كل ليلة، فالعمل طويل، ولا أحد يعرف ماذا تغيّر.\n\n**قارن قائمتين بالمفتاح، وأخرج أربع مجموعات:**\n\n| هناك | عندي | المجموعة |\n|---|---|---|\n| نعم | لا | جديد: أضفه |\n| نعم | نعم، بقيم أخرى | تغيّر: حدّثه، واذكر القديم |\n| نعم | نعم، بالقيم نفسها | كما هو: لا تفعل شيئاً |\n| لا | نعم | **اختفى: اسأل** |\n\n**قارن الخانات التي تهمك فقط**: السعر والاسم. فخانة مثل `updatedAt` تتغيّر كل ليلة، فيصير كل شيء «متغيّراً».\n\n**ولماذا «اسأل» ولا «احذف»؟** القائمة قد تصل **ناقصة**: انقطع التحميل، أو غيّر المورّد صفحة واحدة. عندها «اختفى» مئتا صنف. فضع حداً قبل كل فعل لا رجعة فيه:\n\n```js\nif (gone.length > mine.length * 0.1) throw new Error(`${gone.length} of ${mine.length} are gone: is the list complete?`);\n```\n\n**وللـworkflow فائدة أخرى:** إن كانت المجموعات الثلاث فارغة، أعد `[]`. فلا تعمل العقد التي بعدها، ولا تصل إلى أحد رسالة «لا جديد» كل ليلة. ولا تنس درس أول أمس: اجعل أحداً يعرف أن العقدة عملت.',
        'Each night the supplier sends the full price list: 400 items. Three of them changed. If you write all four hundred into your shop every night, the work is long, and nobody knows what changed.\n\n**Compare the two lists by the key, and give out four groups:**\n\n| There | Here | The group |\n|---|---|---|\n| yes | no | new: add it |\n| yes | yes, with other values | changed: update it, and name the old one |\n| yes | yes, with the same values | as it was: do nothing |\n| no | yes | **gone: ask** |\n\n**Compare only the fields that matter to you**: the price and the name. A field such as `updatedAt` changes every night, and then everything has “changed”.\n\n**And why “ask”, and not “delete”?** The list may arrive **with a part missing**: the download broke off, or the supplier changed one page. Then two hundred items are “gone”. So put a limit before each step that cannot be taken back:\n\n```js\nif (gone.length > mine.length * 0.1) throw new Error(`${gone.length} of ${mine.length} are gone: is the list complete?`);\n```\n\n**And there is one more use in a workflow:** if the three groups are empty, return `[]`. Then the nodes after it do not run, and nobody gets a message “nothing new” every night. And do not forget the lesson of the day before yesterday: make sure that somebody knows that the node did run.'),
      `const mine = [["HOUSE", "House blend", 25], ["YIRGA", "Yirgacheffe", 30], ["DECAF", "Decaf", 28], ["MUG", "Mug", 45]].map(([sku, name, price]) => ({ sku, name, price }));
const theirs = [["MUG", "Mug", 45], ["house", "House blend", 27], ["YIRGA", "Yirgacheffe", 30], ["BOX", "Gift box", 150]].map(([sku, name, price]) => ({ sku, name, price, updatedAt: "2027-01-05" }));

function compare(mine, theirs, { fields, mostGone = 0.1 }) {
  const keyOf = row => String(row.sku).trim().toUpperCase(), table = rows => new Map(rows.map(row => [keyOf(row), row]));
  const old = table(mine), now = table(theirs);
  const added = [...now].filter(([key]) => !old.has(key)).map(([, row]) => row);
  const gone = [...old].filter(([key]) => !now.has(key)).map(([, row]) => row);
  const changed = [...now].filter(([key]) => old.has(key)).flatMap(([key, row]) => {
    const what = fields.filter(field => row[field] !== old.get(key)[field]);
    return what.length === 0 ? [] : [{ sku: key, what: Object.fromEntries(what.map(field => [field, [old.get(key)[field], row[field]]])) }];
  });
  if (gone.length > mine.length * mostGone) throw new Error(\`\${gone.length} of \${mine.length} are gone (\${gone.map(keyOf).slice(0, 5).join(", ")}): is the list complete?\`);
  return { added, changed, gone };
}
const { added, changed, gone } = compare(mine, theirs, { fields: ["name", "price"], mostGone: 0.3 });
console.log("new:    ", added.map(row => row.sku));
console.log("changed:", JSON.stringify(changed));
console.log("gone:   ", gone.map(row => row.sku));

try { compare(mine, theirs.slice(0, 1), { fields: ["price"] }); } catch (error) { console.log("✗", error.message); }
console.log("the same list:", compare(mine, mine, { fields: ["name", "price"] }));`,
      B('وصلت من المورّد صفحة خطأ بدل القائمة، فقرأها البرنامج قائمة فارغة. وحُذفت كل منتجات المتجر ليلة الجمعة.', 'The supplier sent an error page in place of the list, and the program read it as an empty list. On a Friday night all products of the shop were deleted.'), { run: 'js' })
  ],
  practice: [
    P('في n8n: عقدة تعطي ثلاثة أسماء، ثم عقدة ترتّبها في سجلات جديدة، ثم عقدة Each Item فيها `$(\'…\').item`.', 'In n8n: a node that gives three names, then one that sorts them into new records, then one with Each Item and a `$(\'…\').item`.', 'انظر إلى الأسماء. العقد كلها خضراء، أليس كذلك؟', 'Look at the names. All the nodes are green, are they not?'),
    P('في عقدة Code أعد لكل صف `{ json: { thread: item.pairedItem } }`.', 'In a Code node, return `{ json: { thread: item.pairedItem } }` for each row.', 'كل صف يقول رقمه: 0 ثم 1 ثم 2. هذا مكانه في ما دخل إلى عقدتك.', 'Each row tells its number: 0, then 1, then 2. That is its place in what came into your node.'),
    P('خذ تقريراً عندك فيه مجموع، واكتب بجانبه عدد الصفوف التي دخلت.', 'Take a report of yours with a total in it, and write next to it how many rows went in.', 'هل كنت تعرف العدد قبل أن تراه؟ هل هو كما ظننت؟', 'Did you know the number before you saw it? Is it what you thought?'),
    P('ابحث في كل عقد Code عندك عن `[i]` بعد اسم قائمة أخرى.', 'In all your Code nodes, look for an `[i]` after the name of another list.', 'كل واحدة منها ربط بالمكان. ماذا يحدث إن نقص صف؟', 'Each of them ties by place. What happens if a row is missing?'),
    P('قارن تصديرين لقائمة منتجات بينهما أسبوع، بالدالة `compare`.', 'Compare two exports of a list of products, one week apart, with the function `compare`.', 'كم تغيّر فعلاً؟ وهل اختفى شيء لم يخبرك به أحد؟', 'How many really changed? And is anything gone that nobody told you about?'),
    P('غيّر `mostGone` إلى 0، ثم إلى 1، وجرّب القائمة الناقصة.', 'Change `mostGone` to 0 and then to 1, and try the list with a part missing.', 'أي رقم يناسب متجراً يتغيّر فيه صنفان كل أسبوع؟', 'Which number suits a shop where two items change each week?')
  ],
  drills: [
    D(B('اكتب `guess(came, went)`: دخل `came` صف وخرج `went` بلا خيوط. أعد تخمين n8n: قائمة فيها لكل صف خارج رقم الصف الذي يُربط به، أو `null` إن لم يخمّن. (القواعد في جدول الدرس الثاني، بالترتيب.)', 'Write `guess(came, went)`: `came` rows came in, and `went` rows went out without threads. Return the guess of n8n: a list with the row number that each of them is tied to, or `null` if it makes no guess. (The rules are in the table of lesson two, in order.)'),
      `function guess(came, went) {
  return Array.from({ length: went }, (_, i) => i);
}`,
      { test: `expect(guess(1, 3), [0, 0, 0], "one in"); expect(guess(5, 5), [0, 1, 2, 3, 4], "the same number");
expect(guess(5, 1), [0], "one out"); expect(guess(5, 3), null, "fewer"); expect(guess(2, 6), null, "more"); expect(guess(1, 1), [0], "one and one"); expect(guess(1, 0), [], "nothing goes out");` },
      [B('اسأل أولاً: هل دخل واحد؟', 'First ask: was there one that came in?'), B('ثم: العدد نفسه؟ ثم: خرج واحد؟ وإلا `null`.', 'Then: the same number? Then: one that went out? If not, `null`.')],
      `function guess(came, went) {
  const list = pick => Array.from({ length: went }, (_, i) => pick(i));
  if (came === 1) return list(() => 0);
  if (came === went) return list(i => i);
  return went === 1 ? [0] : null;
}`),
    D(B('اكتب جسم العقدة `largest($input, count)`: أكبر `count` طلبات حسب `total`، الأكبر أولاً، وفي كل سجل خانة جديدة `place` من 1. والخيط `pairedItem: { item }` يشير إلى مكان الطلب **في الداخل**. المتساويان يبقيان بترتيبهما، والداخل لا يتغيّر.', 'Write the body of a node, `largest($input, count)`: the `count` largest orders by `total`, the largest first, each with a new field `place` that begins at 1. The thread `pairedItem: { item }` points to the place of the order **in the input**. Two that are equal keep their order, and the input does not change.'),
      `function largest($input, count) {
  return $input.all().sort((a, b) => b.json.total - a.json.total).slice(0, count).map((item, i) => ({ json: { ...item.json, place: i + 1 } }));
}`,
      { test: `const items = [["A", 30], ["B", 420], ["C", 92], ["D", 92]].map(([order, total]) => ({ json: { order, total } })), before = JSON.stringify(items), given = { all: () => items };
expect(largest(given, 3), [{ json: { order: "B", total: 420, place: 1 }, pairedItem: { item: 1 } }, { json: { order: "C", total: 92, place: 2 }, pairedItem: { item: 2 } }, { json: { order: "D", total: 92, place: 3 }, pairedItem: { item: 3 } }], "the three largest");
expect(JSON.stringify(items), before, "the input stays as it was");
expect(largest(given, 10).map(item => item.pairedItem.item), [1, 2, 3, 0], "more than there are"); expect(largest({ all: () => [] }, 3), [], "no orders");` },
      [B('ضع الخيط قبل الترتيب: ‏`.map((item, i) => ({ json: item.json, pairedItem: { item: i } }))`.', 'Put the thread there before you sort: `.map((item, i) => ({ json: item.json, pairedItem: { item: i } }))`.'), B('‏`toSorted` لا تغيّر القائمة الأصلية، و`sort` تغيّرها.', '`toSorted` does not change the original list, and `sort` does.')],
      `function largest($input, count) {
  return $input.all()
    .map((item, i) => ({ json: item.json, pairedItem: { item: i } }))
    .toSorted((a, b) => b.json.total - a.json.total)
    .slice(0, count)
    .map((item, i) => ({ ...item, json: { ...item.json, place: i + 1 } }));
}`),
    D(B('اكتب `perBranch(items)`: صف لكل فرع: `{ json: { branch, orders, sum }, pairedItem: [{ item }, …] }`. اسم الفرع بلا مسافات في طرفيه، والكبير والصغير سواء، ويظهر كما كُتب **أول مرة**. وبلا فرع: `(none)`. الترتيب حسب أول ظهور.', 'Write `perBranch(items)`: one row for each branch: `{ json: { branch, orders, sum }, pairedItem: [{ item }, …] }`. The name has no spaces at its ends, large and small letters are the same, and it shows up as it was written **the first time**. Without a branch: `(none)`. The order is that of the first appearance.'),
      `function perBranch(items) {
  const groups = Object.groupBy(items, item => item.json.branch);
  return Object.entries(groups).map(([branch, list]) => ({ json: { branch, orders: list.length, sum: list.reduce((sum, one) => sum + one.json.total, 0) } }));
}`,
      { test: `const items = [{ branch: "Olaya", total: 92 }, { total: 150 }, { branch: " olaya", total: 30 }, { branch: "Malqa", total: 45 }, { branch: "  ", total: 5 }].map(json => ({ json }));
expect(perBranch(items), [
  { json: { branch: "Olaya", orders: 2, sum: 122 }, pairedItem: [{ item: 0 }, { item: 2 }] },
  { json: { branch: "(none)", orders: 2, sum: 155 }, pairedItem: [{ item: 1 }, { item: 4 }] },
  { json: { branch: "Malqa", orders: 1, sum: 45 }, pairedItem: [{ item: 3 }] },
], "three groups");
expect(perBranch([]), [], "no orders");` },
      [B('مفتاح المجموعة غير الاسم المعروض: ‏`name.toLowerCase()` مفتاح، وأول اسم هو المعروض.', 'The key of a group is not the name that is shown: `name.toLowerCase()` is the key, and the first name is the one to show.'), B('‏`Map` تحفظ ترتيب الدخول.', 'A `Map` keeps the order in which things came in.')],
      `function perBranch(items) {
  const groups = new Map();
  for (const [i, { json }] of items.entries()) {
    const branch = (json.branch ?? "").trim() || "(none)", key = branch.toLowerCase();
    if (!groups.has(key)) groups.set(key, { json: { branch, orders: 0, sum: 0 }, pairedItem: [] });
    const group = groups.get(key);
    group.json.orders += 1; group.json.sum += json.total; group.pairedItem.push({ item: i });
  }
  return [...groups.values()];
}`),
    D(B('اكتب `withPrices(orders, products)`: القائمتان items. المفتاح `sku`: نص أو عدد، والمسافات والأحرف الكبيرة لا تهم. أعد `{ found, unknown }`: ‏`found` طلبات مع `price`، و`unknown` طلبات لا منتج لها، كما جاءت. وإن كان المفتاح في المنتجات مرتين فارمِ خطأ فيه المفتاح.', 'Write `withPrices(orders, products)`: both are lists of items. The key is `sku`: a text or a number, and spaces and capital letters do not matter. Return `{ found, unknown }`: `found` are orders with a `price`, and `unknown` are orders without a product, as they came. If a key is in the products twice, throw an error with the key in it.'),
      `function withPrices(orders, products) {
  const found = orders.map(order => ({ json: { ...order.json, price: products.find(one => one.json.sku === order.json.sku)?.json.price ?? 0 } }));
  return { found, unknown: [] };
}`,
      { test: `const items = rows => rows.map(json => ({ json }));
const products = items([{ sku: "MUG ", price: 45 }, { sku: 7, price: 12.5 }, { sku: "FREE", price: 0 }]);
expect(withPrices(items([{ o: 1, sku: "mug" }, { o: 2, sku: "7" }, { o: 3, sku: "TEA" }, { o: 4, sku: "free" }, { o: 5 }]), products), { found: items([{ o: 1, sku: "mug", price: 45 }, { o: 2, sku: "7", price: 12.5 }, { o: 4, sku: "free", price: 0 }]), unknown: items([{ o: 3, sku: "TEA" }, { o: 5 }]) }, "three are found, and a price of zero is a price");
let message = "no error"; try { withPrices([], items([{ sku: "mug", price: 1 }, { sku: "MUG", price: 2 }])); } catch (error) { message = error.message; } assert(/mug/i.test(message), \`twice in the list: the message was “\${message}”\`);
const many = items(Array.from({ length: 20_000 }, (_, n) => ({ sku: \`S\${n}\`, price: n }))), start = Date.now(); expect(withPrices(many.map(({ json }) => ({ json: { sku: json.sku } })), many).found.length, 20_000, "a large list"); assert(Date.now() - start < 1500, "use a table, and not find");` },
      [B('دالة واحدة `keyOf` للطرفين: ‏`String(sku ?? "").trim().toUpperCase()`.', 'One function `keyOf` for both sides: `String(sku ?? "").trim().toUpperCase()`.'), B('‏`table.has(key)` تفرّق بين «لا يوجد» و«سعره صفر».', '`table.has(key)` tells “not there” from “the price is zero”.')],
      `function withPrices(orders, products) {
  const keyOf = sku => String(sku ?? "").trim().toUpperCase(), table = new Map();
  for (const { json } of products) {
    const key = keyOf(json.sku);
    if (table.has(key)) throw new Error(\`“\${key}” is in the products twice\`);
    table.set(key, json.price);
  }
  const known = order => table.has(keyOf(order.json.sku));
  return {
    found: orders.filter(known).map(order => ({ ...order, json: { ...order.json, price: table.get(keyOf(order.json.sku)) } })),
    unknown: orders.filter(order => !known(order)),
  };
}`),
    D(B('اكتب `changes(before, now, fields)`: قائمتا سجلات، والمفتاح `id`. أعد `{ added, changed, gone }` بأرقام `id` فقط، بترتيب القائمتين. المتغيّر من اختلفت فيه خانة من `fields`. وإن اختفى **أكثر من نصف** `before` فارمِ خطأ.', 'Write `changes(before, now, fields)`: two lists of records, with the key `id`. Return `{ added, changed, gone }` with the `id`s only, in the order of the lists. Changed means that one of the `fields` is not the same. If **more than half** of `before` is gone, throw an error.'),
      `function changes(before, now, fields) {
  const added = now.slice(before.length).map(row => row.id);
  return { added, changed: now.filter((row, i) => JSON.stringify(row) !== JSON.stringify(before[i])).map(row => row.id), gone: [] };
}`,
      { test: `const before = [{ id: 1, p: 25 }, { id: 2, p: 30 }, { id: 3, p: 28 }, { id: 4, p: 45 }];
expect(changes(before, [{ id: 4, p: 45, at: "x" }, { id: 2, p: 31 }, { id: 9, p: 1 }, { id: 1, p: 25 }], ["p"]), { added: [9], changed: [2], gone: [3] }, "one of each, and another order");
expect(changes(before, before, ["p"]), { added: [], changed: [], gone: [] }, "nothing changed");
expect(changes(before, before.slice(0, 2), ["p"]).gone, [3, 4], "just half of them");
expect(changes([], [{ id: 1, p: 1 }], ["p"]), { added: [1], changed: [], gone: [] }, "the first time");
let message = "no error"; try { changes(before, [{ id: 1, p: 25 }], ["p"]); } catch (error) { message = error.message; } assert(message.includes("3"), \`three of four are gone: the message was “\${message}”\`);` },
      [B('جدول لكل قائمة: ‏`new Map(rows.map(row => [row.id, row]))`.', 'A table for each list: `new Map(rows.map(row => [row.id, row]))`.'), B('‏`fields.some(field => row[field] !== old.get(row.id)[field])`.', '`fields.some(field => row[field] !== old.get(row.id)[field])`.')],
      `function changes(before, now, fields) {
  const table = rows => new Map(rows.map(row => [row.id, row])), old = table(before), next = table(now);
  const gone = before.filter(row => !next.has(row.id)).map(row => row.id);
  if (gone.length > before.length / 2) throw new Error(\`\${gone.length} of \${before.length} are gone: is the list complete?\`);
  return {
    added: now.filter(row => !old.has(row.id)).map(row => row.id),
    changed: now.filter(row => old.has(row.id) && fields.some(field => row[field] !== old.get(row.id)[field])).map(row => row.id),
    gone,
  };
}`)
  ],
  code: [
    C(B('عقدة تضع السعر بجانب كل طلب، بالمفتاح', 'A node that puts the price next to each order, by the key'), `// Code node “Add prices”, mode: Run Once for All Items
// In:    orders { order, sku, pieces }. It also reads the node “Get products”: { sku, price }
// Out:   the same orders with price and sum. Each keeps its thread, so $('…').item still works after it
// Error: a key that is in the products twice. Orders without a product go out with price: null, for an IF node to part them

const PRODUCTS = "Get products";
const keyOf = sku => String(sku ?? "").trim().toUpperCase();

const bySku = new Map();
for (const { json } of $(PRODUCTS).all()) {
  const key = keyOf(json.sku);
  if (bySku.has(key)) throw new Error(\`“\${key}” is twice in “\${PRODUCTS}”: \${bySku.get(key).price} and \${json.price}\`);
  bySku.set(key, json);
}
if (bySku.size === 0) throw new Error(\`“\${PRODUCTS}” is empty: I will not write orders without prices\`);

return $input.all().map((item, i) => {
  const price = bySku.get(keyOf(item.json.sku))?.price ?? null;
  const sum = price === null ? null : Math.round(price * 100) * item.json.pieces / 100;
  return { ...item, json: { ...item.json, price, sum }, pairedItem: { item: i } };
});`, { show: 1, lang: 'js' })
  ],
  words: [
    W('item linking', 'ربط كل صف بالصف الذي جاء منه', 'tying each row to the row that it came from', 'Item linking breaks when I return new records in another order.'),
    W('key function', 'دالة تجعل المفتاح بشكل واحد في القائمتين', 'a function that gives a key the same form in both lists', 'Use the same key function on both sides.'),
    W('join key', 'الخانة المشتركة التي تربط قائمتين', 'the field in both lists that ties them together', 'The join key is the code of the item.'),
    W('unmatched', 'صف لم يجد ما يقابله', 'a row that found nothing to go with it', 'Two unmatched orders need a look.'),
    W('off by one', 'انزلاق بمكان واحد', 'moved along by one place', 'All prices were off by one.'),
    W('sanity limit', 'حد يوقف العمل حين تبدو النتيجة غير معقولة', 'a limit that stops the work when a result looks wrong', 'A sanity limit kept us from deleting the shop.')
  ],
  read: [
    R('n8n: Item linking', 'https://docs.n8n.io/data/data-mapping/data-item-linking/', 'اقرأ قسم عقدة Code، وقارنه بجدول التخمين.', 'Read the part on the Code node, and compare it with the table of guesses.'),
    R('MDN: Map.groupBy()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy', 'لماذا `Map` هنا لا `Object`؟ فكر في مفتاح هو عدد.', 'Why a `Map` here, and not an `Object`? Think of a key that is a number.')
  ],
  challenge: B('ابنِ في n8n الليلة الحقيقية للمورّد: عقدة فيها قائمتك، وعقدة فيها قائمته (اكتبهما في عقدتي Code، 12 صنفاً، بينها ثلاثة تغيّرت واثنان جديدان وواحد اختفى)، ثم عقدة المقارنة تعطي **صفاً لكل تغيير**: ‏`{ kind, sku, before, now }`. بعدها عقدة تكتب رسالة واحدة لهدى. ثم أفسد كل شيء واحداً بعد آخر، وانظر ماذا تقول العقدة: قائمة فارغة، ومفتاح مكرر، و`price` نص، وصنف بلا `sku`. في كل مرة اسأل: هل تعرف هدى ما حدث من الرسالة وحدها، بلا أن تفتح n8n؟',
        'Build the real night of the supplier in n8n: a node with your list, and a node with theirs (write both in Code nodes, 12 items, three of them changed, two new and one gone). Then a node that compares gives **one row for each change**: `{ kind, sku, before, now }`. After it, a node writes one message to Huda. Then break things, one after another, and see what the node says: an empty list, a key that is there twice, a `price` that is a text, an item without a `sku`. Each time ask: does Huda know from the message alone what happened, without opening n8n?'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst items = [30, 420, 92].map(total => ({ json: { total } }));\nconst out = items.map((item, i) => ({ ...item, pairedItem: { item: i } })).toSorted((a, b) => b.json.total - a.json.total);\nconsole.log(out.map(one => one.pairedItem.item).join(" "));\n```', 'What is printed?\n\n```js\nconst items = [30, 420, 92].map(total => ({ json: { total } }));\nconst out = items.map((item, i) => ({ ...item, pairedItem: { item: i } })).toSorted((a, b) => b.json.total - a.json.total);\nconsole.log(out.map(one => one.pairedItem.item).join(" "));\n```'), ['1 2 0'], B('الخيط وُضع قبل الترتيب، فسافر كل رقم مع صفه.', 'The thread was put there before the sorting, so each number travelled with its row.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst table = new Map([["7", 12.5], ["MUG", 45]]);\nconsole.log(table.get(7) ?? "not found");\n```', 'What is printed?\n\n```js\nconst table = new Map([["7", 12.5], ["MUG", 45]]);\nconsole.log(table.get(7) ?? "not found");\n```'), ['not found'], B('العدد `7` والنص `"7"` مفتاحان مختلفان. وحّد النوع في الطرفين.', 'The number `7` and the text `"7"` are two keys. Make both sides the same kind.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst table = new Map([["MUG", 45], ["BOX", 150], ["MUG", 54]]);\nconsole.log(table.size, table.get("MUG"));\n```', 'What is printed?\n\n```js\nconst table = new Map([["MUG", 45], ["BOX", 150], ["MUG", 54]]);\nconsole.log(table.size, table.get("MUG"));\n```'), ['2 54'], B('المفتاح المكرر يكتب فوق الأول بصمت. لهذا نفحص بـ`has` قبل `set`.', 'A key that comes twice writes over the first in silence. That is why we check with `has` before the `set`.'), {}),
    Q(B('دخل 8 صفوف، ورتّبتها في سجلات جديدة بلا `pairedItem`. ماذا يعطي `.item` بعدها؟', '8 rows came in, and you sorted them into new records without a `pairedItem`. What does `.item` give after that?'), [
      B('صفوفاً خاطئة بلا أي خطأ', 'wrong rows, and no error at all'),
      B('الصفوف الصحيحة دائماً', 'always the right rows'),
      B('رسالة أن الربط غير موجود', 'a message that there is no link'),
      B('الصف الأول للجميع', 'the first row for all of them')
    ], B('العدد نفسه، فيربط n8n بالمكان. والمكان لم يعد يعني شيئاً.', 'The number is the same, so n8n ties by place. And the place no longer means anything.')),
    Q(B('في وضع All Items، ماذا يعطي `$(\'Get orders\').item`؟', 'In the mode All Items, what does `$(\'Get orders\').item` give?'), [
      B('ما جاء منه الصف الأول فقط', 'only what the first row came from'),
      B('صفاً مختلفاً في كل دورة من `map`', 'another row in each round of a `map`'),
      B('كل الصفوف في قائمة', 'all rows in a list'),
      B('آخر صف خرج من تلك العقدة', 'the last row that left that node')
    ], B('الكود يعمل مرة واحدة، فليس عند n8n «صف حالي» غير الأول. استعمل `itemMatching(i)` أو المفتاح.', 'The code runs once, so for n8n there is no “row of now” except the first. Use `itemMatching(i)` or the key.')),
    Q(B('بعد التجميع ظهر الخطأ `Multiple matches`. ما الحل الصحيح؟', 'After putting rows together you see the error `Multiple matches`. What is the right answer?'), [
      B('أن يحمل الصف المجمّع ما تحتاجه', 'let the new row carry what you need'),
      B('أن تكتب `pairedItem: 0` في كل صف', 'write `pairedItem: 0` in each row'),
      B('أن تضع العقدة في وضع Each Item', 'put the node into the mode Each Item'),
      B('أن تكرر التجميع في العقدة التالية', 'do it again in the next node')
    ], B('الصف جاء من كثير، فالسؤال «من أين؟» ليس له جواب واحد.', 'The row came from many, so the question “from where?” does not have one answer.')),
    Q(B('قائمة المورّد فيها 12 صنفاً بدل 400. ماذا يفعل البرنامج؟', 'The list of the supplier has 12 items, and not 400. What does the program do?'), [
      B('يتوقف ويسأل إنساناً', 'it stops, and asks a person'),
      B('يحذف 388 صنفاً من المتجر', 'it deletes 388 items from the shop'),
      B('يحدّث الاثني عشر ويصمت', 'it updates the twelve, and is silent'),
      B('يعيد المحاولة حتى تكتمل', 'it tries again until the list is full')
    ], B('الأغلب أن القائمة ناقصة، لا أن المورّد أغلق. والحذف لا يرجع.', 'Most likely a part of the list is missing, and the supplier did not close down. And what is deleted does not come back.')),
    Q(B('لماذا نقارن `name` و`price` فقط، ولا نقارن السجل كله؟', 'Why do we compare only `name` and `price`, and not the whole record?'), [
      B('خانة وقت تجعل كل صف متغيّراً', 'a field with a time makes each row look changed'),
      B('السجل الكامل لا يُقارن في جافاسكريبت', 'a whole record cannot be compared in JavaScript'),
      B('المقارنة الكاملة تحذف الخانات الأخرى', 'comparing all of it deletes the other fields'),
      B('لأن الأسماء لا تتكرر في القائمة', 'because no name is in the list twice')
    ], B('المهم تغيّر يستدعي عملاً. وقت التحديث يتغيّر كل ليلة ولا يعني شيئاً.', 'What matters is a change that asks for work. The time of an update changes every night, and means nothing.')),
    O(B('رتّب خطوات الربط بالمفتاح.', 'Put the steps of tying by a key in order.'), [
      B('كتابة دالة واحدة للمفتاح', 'write one function for the key'),
      B('بناء الجدول من القائمة الثانية', 'build the table from the second list'),
      B('رفض المفتاح المكرر', 'refuse a key that is there twice'),
      B('سؤال الجدول لكل صف', 'ask the table for each row'),
      B('إخراج من لم يوجد إلى إنسان', 'give those that were not found to a person')
    ], B('الدالة واحدة للطرفين، وإلا فلن يلتقي المفتاحان أبداً.', 'It is one function for both sides. If not, they will not meet.'))
  ]
};
