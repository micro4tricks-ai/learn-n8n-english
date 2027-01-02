// JavaScript week 21, day 2 — the code of a node lives in a file: a room on your own computer, examples that check it, a small builder, and two copies of one workflow.
// Measured 2027-01-02 in n8n 2.42.5: an import replaces the workflow with the same id, turns it off and keeps its static data; an export is a list with one workflow in it.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الكود في ملف، والتجربة على جهازك', 'The code in a file, and the trial on your computer'),
  goal: B('تكتب كود العقدة في ملف، وتجرّبه بلا n8n في غرفة تشبه غرفته، وتفحصه بأمثلة، وتبني منه الـworkflow، وتعرف قبل الاستيراد هل غيّر أحد شيئاً هناك.',
        'You write the code of a node in a file, try it without n8n in a room that is like its own, check it with examples, build the workflow from it, and know before you import whether somebody changed something there.'),
  learn: [
    L(B('كود بلا بيت', 'Code without a home'),
      B('سأل المحاسب: لماذا الضريبة في التقرير غير الضريبة في الفاتورة؟ فتحت هدى الـworkflow، فوجدت دالة الضريبة **منسوخة في ثلاث عقد**. اثنتان صُححتا في الشهر الماضي. والثالثة نُسيت.\n\nالكود في عقدة Code ليس ملفاً. هو **نص داخل JSON** كبير:\n\n```json\n{ "name": "Totals", "parameters": { "jsCode": "const VAT = 0.15;\\nreturn $input.all()…" } }\n```\n\nولهذا يفقد كل ما تعودت عليه:\n\n| تحتاج إلى | في العقدة |\n|---|---|\n| البحث في كل الكود | عقدة بعد عقدة |\n| رؤية ما تغيّر | سطر JSON واحد طويل تغيّر |\n| اختبار قبل النشر | تشغيل الـworkflow كله |\n| استعمال الدالة مرتين | نسخ ولصق |\n\n**الحل أن نعكس الاتجاه.** الأصل ملفات على جهازك، في Git، والـworkflow **يُبنى** منها:\n\n```text\ncode/totals.js      the code of one node\nlib/money.js        functions that several nodes need\nworkflow.template.json   nodes and connections, without code\nworkflow.json       built: nobody writes in it\n```\n\n**ومتى لا يستحق؟** عقدة فيها خمسة أسطر لا تُستعمل إلا مرة. اتركها مكانها. القاعدة: حين تنسخ دالة للمرة الثانية، أو حين تخاف من تغيير عقدة، فقد حان الوقت.',
        'The accountant asked: why is the VAT in the report not the same as on the invoice? Huda opened the workflow, and found the function for the VAT **copied into three nodes**. Two of them were put right last month. The third was forgotten.\n\nThe code in a Code node is not a file. It is **a text inside a large JSON**:\n\n```json\n{ "name": "Totals", "parameters": { "jsCode": "const VAT = 0.15;\\nreturn $input.all()…" } }\n```\n\nSo it loses all that you are used to:\n\n| What you need | In the node |\n|---|---|\n| to search all your code | node by node |\n| to see what changed | one long line of JSON changed |\n| to test before it goes live | run the whole workflow |\n| to use a function twice | copy and paste |\n\n**The answer is to turn it around.** The original is a set of files on your computer, in Git, and the workflow is **built** from them:\n\n```text\ncode/totals.js      the code of one node\nlib/money.js        functions that several nodes need\nworkflow.template.json   nodes and connections, without code\nworkflow.json       built: nobody writes in it\n```\n\n**And when is it not worth it?** With a node of five lines that is used in one place. Leave it where it is. The rule: when you copy a function for the second time, or when you are afraid to change a node, it is time.'),
      `const workflow = { name: "Night report", nodes: [
  { name: "Every night", type: "n8n-nodes-base.scheduleTrigger", parameters: {} },
  { name: "Totals", type: "n8n-nodes-base.code", parameters: { jsCode: "const VAT = 0.15;\\nconst vatIn = total => Math.round(total * VAT / (1 + VAT));\\nreturn $input.all();" } },
  { name: "Invoice", type: "n8n-nodes-base.code", parameters: { jsCode: "const VAT = 0.15;\\nconst vatIn = total => Math.round(total * VAT / (1 + VAT));\\nreturn $input.all();" } },
  { name: "Report", type: "n8n-nodes-base.code", parameters: { jsCode: "const VAT = 0.15;\\nconst vatIn = total => Math.round(total * VAT);\\nreturn $input.all();" } },
] };
const codes = workflow.nodes.filter(node => node.type === "n8n-nodes-base.code");

// one name, three homes: are they the same?
const byText = Map.groupBy(codes, node => node.parameters.jsCode.match(/^const vatIn = .*$/m)[0]);
for (const [text, nodes] of byText) console.log(nodes.map(node => node.name).join(" and ").padEnd(20), text);

const inside = total => Math.round(total * 0.15 / 1.15), wrong = total => Math.round(total * 0.15);
console.log(\`on 92.00 SAR: \${inside(9200) / 100} and \${wrong(9200) / 100}\`);`,
      B('قال: سأصلح العقد الثلاث بيدي، ثلاث دقائق فقط. وكانت أربعاً.', 'Somebody said: I will repair the three nodes by hand, it takes three minutes. There were four.'), { run: 'js' }),
    L(B('غرفة على جهازك', 'A room on your computer'),
      B('كود العقدة يتكلم عن أشياء ليست في Node: ‏`$input` و`$json`، و`return` في أوله بلا دالة. فلا تستطيع أن تشغّله بـ`node code/totals.js`.\n\nنبني له **غرفة**: مكان فيه ما في غرفة n8n، وليس فيه ما ليس فيها. أداتها `node:vm`، وهي نفسها ما يستعمله n8n. اسم ملفها `room.mjs`، وهي كاملة في آخر هذا اليوم:\n\n```js\nconst { items, errors } = await runNode({ code, items: [{ json: {…} }] });\n```\n\n**ماذا تقلّد؟** ما قسناه أمس: الوضعان، والأشكال المقبولة ورسائلها، ورقم السطر في الخطأ، والصف الذي يختفي بلا صوت، والسفر كنص JSON، والأسماء الغائبة.\n\n**وكيف عرفنا أنها صادقة؟** كتبنا نحو ثمانين عقدة Code صغيرة، وشغّلناها في n8n 2.42.5 وفي الغرفة، وقارنّا. هذا شرط كل **بديل**: أن يُقارن بالأصل، وأن يُكتب ما لا يقلّده:\n\n- لا خدمات حقيقية: تعطيه أنت جواباً مكتوباً في `helpers`.\n- لا `DateTime` ولا `$jmespath` ولا Merge.\n- لا سرعة ولا ذاكرة.\n\nفالغرفة تجيب عن سؤال واحد: **هل منطقي صحيح؟** ويبقى أن تشغّل الـworkflow مرة في n8n قبل النشر.',
        'The code of a node speaks of things that are not in Node: `$input` and `$json`, and a `return` without a function around it. So you cannot run it with `node code/totals.js`.\n\nWe make **a room** for it: a place with what is in the room of n8n, and without what is not. Its tool is `node:vm`, the same one that n8n uses. The file is called `room.mjs`, and you find all of it at the end of this day:\n\n```js\nconst { items, errors } = await runNode({ code, items: [{ json: {…} }] });\n```\n\n**What does it copy?** What we measured yesterday: the two modes, the forms that are taken and the messages for the others, the number of the line in an error, the row that vanishes without a sound, the travel as JSON text, and the names that are missing.\n\n**And how do we know that it tells the truth?** We wrote some eighty small Code nodes, ran them in n8n 2.42.5 and in the room, and compared. Every **stand-in** needs that: to be compared with the real thing, and a note of what it does not copy:\n\n- No real services: you give it a written answer in `helpers`.\n- No `DateTime`, no `$jmespath` and no Merge.\n- No speed and no memory.\n\nSo the room answers one question: **is my thinking right?** You still run the workflow once in n8n before it goes live.'),
      `import { runNode } from "./room.mjs";

const code = \`
const VAT = 0.15;
return $input.all().map(item => {
  const total = Number(item.json.price) * item.json.pieces;
  return { json: { ...item.json, total, vat: Math.round(total * VAT / (1 + VAT) * 100) / 100 } };
});\`;
const order = (price, pieces) => ({ json: { price, pieces } });

const { items } = await runNode({ code, items: [order("45", 2), order("12.50", 1)] });
console.log(items.map(item => item.json));
console.log("who came from whom:", items.map(item => item.pairedItem.item));

const attempts = {
  "a row without a price": { code: "return $input.all().map(item => ({ json: { text: item.json.price.trim() } }));", items: [order("45", 1), { json: { pieces: 1 } }] },
  "a name that is missing": { code: "\\n\\nreturn [{ json: { url: new URL('https://a.example').host } }];", items: [order("45", 1)] },
  "a forgotten return": { code: "({ json: $json });", mode: "runOnceForEachItem", items: [order("45", 1), order("30", 1)] },
};
for (const [name, attempt] of Object.entries(attempts)) {
  const answer = await runNode(attempt).then(result => \`\${result.items.length} items\`, error => \`✗ \${error.message}\`);
  console.log(name.padEnd(23), answer);
}`,
      B('جرّب الكود بـ`const $input = …` في Node مباشرة. نجح، لأن Node فيها `fetch`. وفي الليل فشل في n8n.', 'Somebody tried the code with a `const $input = …` in Node itself. It worked, since there is a `fetch` in Node. And at night it failed in n8n.'), { node: 1 }),
    L(B('أمثلة تفحص نفسها', 'Examples that check themselves'),
      B('الآن لكل عقدة ملف ثانٍ: **الأمثلة**. كل مثال ثلاثة أشياء: اسم، وما يدخل، وما يجب أن يخرج. والبرنامج يقارن.\n\n```js\n{ name: "two mugs", in: [{ price: "45", pieces: 2 }], out: [{ total: 90, vat: 11.74 }] }\n```\n\n**اكتب `out` بيدك أو بالآلة الحاسبة.** إن نسخته مما أعطاه الكود، فأنت تفحص أن الكود يساوي نفسه.\n\n**أي أمثلة؟** ستة تكشف أغلب الأخطاء:\n\n1. الحالة العادية: صفان أو ثلاثة.\n2. **لا شيء:** قائمة فارغة.\n3. صف واحد.\n4. **صفان متساويان**، أو رقم طلب مكرر.\n5. الحد نفسه: 200 حين تكون القاعدة «من 200».\n6. **بيانات سيئة**، ومعها الرسالة المنتظرة: ‏`throws: "not an amount"`.\n\n**وكل خطأ حقيقي يصير مثالاً.** شكا زبون؟ خذ صفه، وغيّر اسمه وهاتفه، وضعه في القائمة قبل أن تصلح الكود. يجب أن يفشل المثال أولاً. ثم تصلح، فينجح. ولن يعود هذا الخطأ أبداً بلا أن يُرى.\n\n**والمقارنة؟** ‏`JSON.stringify` للطرفين تكفي هنا، فكل ما يخرج من عقدة يسافر كـJSON. انتبه: ترتيب الخانات يُحسب. في الأسبوع 27 نستعمل أداة اختبار كاملة.',
        'Now each node has a second file: **the examples**. An example is three things: a name, what goes in, and what has to come out. And the program compares.\n\n```js\n{ name: "two mugs", in: [{ price: "45", pieces: 2 }], out: [{ total: 90, vat: 11.74 }] }\n```\n\n**Write the `out` by hand, or with a calculator.** If you copy it from what the code gave, you check that the code is equal to itself.\n\n**Which examples?** Six find most mistakes:\n\n1. The usual case: two or three rows.\n2. **Nothing:** an empty list.\n3. One row.\n4. **Two rows that are the same**, or an order number that comes twice.\n5. The limit itself: 200, when the rule says “from 200”.\n6. **Bad data**, with the message that you wait for: `throws: "not an amount"`.\n\n**And every real mistake becomes an example.** Did a customer complain? Take their row, change the name and the phone, and put it into the list before you repair the code. The example has to fail first. Then you repair, and it works. And this mistake will never come back without being seen.\n\n**And how do we compare?** `JSON.stringify` on both sides is enough here, since all that leaves a node travels as JSON. Mind that the order of the fields counts. In week 27 we use a complete tool for tests.'),
      `import { runNode } from "./room.mjs";

const code = \`
const FREE_FROM = 200;
const seen = new Set();
const rows = $input.all().map(item => item.json).filter(row => !seen.has(row.order) && seen.add(row.order));
return rows.map(row => {
  const total = Number(row.total);
  if (Number.isNaN(total)) throw new Error(row.order + ": " + row.total + " is not an amount");
  return { json: { order: row.order, delivery: total > FREE_FROM ? 0 : 20 } };
});\`;
const examples = [
  { name: "the usual case", in: [{ order: "A", total: "92" }, { order: "B", total: "250" }], out: [{ order: "A", delivery: 20 }, { order: "B", delivery: 0 }] },
  { name: "nothing", in: [], out: [] },
  { name: "the same order twice", in: [{ order: "A", total: "92" }, { order: "A", total: "92" }], out: [{ order: "A", delivery: 20 }] },
  { name: "the limit: free from 200", in: [{ order: "A", total: "200" }], out: [{ order: "A", delivery: 0 }] },
  { name: "a comma in the amount", in: [{ order: "A", total: "4,50" }], throws: "is not an amount" },
  { name: "no amount at all", in: [{ order: "A", total: "" }], throws: "is not an amount" },
];
let wrong = 0;
for (const example of examples) {
  const got = await runNode({ code, items: example.in.map(json => ({ json })) }).then(result => JSON.stringify(result.items.map(item => item.json)), error => error.message);
  const good = example.throws ? got.includes(example.throws) : got === JSON.stringify(example.out);
  if (!good) wrong += 1;
  console.log(good ? "✓" : "✗", example.name, good ? "" : \`\\n    wanted \${example.throws ?? JSON.stringify(example.out)}\\n    got    \${got}\`);
}
console.log(\`\${examples.length - wrong} of \${examples.length}. The code has \${wrong} faults that the usual case does not show.\`);`,
      B('كل الأمثلة كانت خضراء، لأن الجواب المطلوب نُسخ من الكود نفسه. والضريبة كانت خاطئة فيهما معاً.', 'All examples were green, since the answer that they wanted was copied from the code itself. And the VAT was wrong in both.'), { node: 1 }),
    L(B('برنامج يبني الـworkflow', 'A program that builds the workflow'),
      B('عندنا ملفات، وn8n يريد JSON. فنكتب برنامجاً صغيراً يضع كل ملف في مكانه. في القالب نكتب عنواناً بدل الكود:\n\n```json\n{ "name": "Totals", "parameters": { "jsCode": "@file code/totals.js" } }\n```\n\nوالبرنامج يقرأ القالب، ويستبدل كل `@file` بالنص. ‏`JSON.stringify` تهتم بالأسطر والعلامات.\n\n**والدوال المشتركة؟** لا `import` في العقدة. فنكتب في الكود سطراً هو **طلب**:\n\n```js\n// @use money\n```\n\nوالبرنامج يلصق نص `lib/money.js`. **أين؟ في الآخر، بعد `return`.** يبدو هذا غريباً، وله سبب: الدالة المكتوبة بكلمة `function` تُعرف قبل أن يبدأ الكود، أينما كُتبت. ولو لصقناها في الأول لتحركت كل الأسطر، فيقول n8n ‏`[line 41]` والسطر في ملفك 12. والثمن: ملفات `lib` فيها **`function` فقط**، بلا `const` خارجها. والبرنامج يرفض غير ذلك.\n\n**ثلاث قواعد للناتج:**\n\n1. **لا يُكتب فيه باليد.** من يريد تغييراً يغيّر الملف ويبني.\n2. **البناء مرتين يعطي الملف نفسه** حرفاً بحرف. لا وقت ولا أرقام عشوائية داخله. فلا يظهر في Git إلا ما غيّرته.\n3. **`id` ثابت** للـworkflow، فيحل الجديد مكان القديم عند الاستيراد.\n\nثم: ‏`n8n import:workflow --input=workflow.json`.',
        'We have files, and n8n wants JSON. So we write a small program that puts each file in its place. In the template there is an address in place of the code:\n\n```json\n{ "name": "Totals", "parameters": { "jsCode": "@file code/totals.js" } }\n```\n\nThe program reads the template, and replaces each `@file` with the text. `JSON.stringify` takes care of the lines and the quotes.\n\n**And the functions that are shared?** There is no `import` in the node. So we write a line in the code that is **a request**:\n\n```js\n// @use money\n```\n\nAnd the program pastes the text of `lib/money.js`. **Where? At the end, after the `return`.** That looks odd, and it has a reason: a function that is written with the word `function` is known before the code begins, wherever it stands. If we pasted it at the top, all lines would move, and n8n would say `[line 41]` for what is line 12 in your file. The price: in the files of `lib` there are **only `function`s**, and no `const` outside of them. The program refuses anything else.\n\n**Three rules for what is built:**\n\n1. **Nobody writes in it by hand.** Whoever wants a change changes the file, and builds.\n2. **Building twice gives the same file,** letter for letter. There is no time and no random number in it. So Git shows only what you changed.\n3. **A fixed `id`** for the workflow, so that the new one takes the place of the old one when you import it.\n\nAnd then: `n8n import:workflow --input=workflow.json`.'),
      `import { readFileSync } from "node:fs";
import { runWorkflow } from "./room.mjs";

function withLibs(code) {
  const wanted = [...new Set([...code.matchAll(/^\\/\\/ @use (\\S+)$/gm)].map(one => one[1]))];
  return [code.trimEnd(), ...wanted.map(lib => readFileSync(\`lib/\${lib}.js\`, "utf8").trim())].join("\\n\\n");
}
function build(template) {
  const workflow = structuredClone(template);
  for (const node of workflow.nodes) {
    const file = node.parameters?.jsCode?.match(/^@file (\\S+)$/)?.[1];
    if (file) node.parameters.jsCode = withLibs(readFileSync(file, "utf8"));
  }
  return workflow;
}
const template = {
  id: "nightreport", name: "Night report", settings: { executionOrder: "v1" },
  nodes: [{ id: "1", name: "Get orders", type: "n8n-nodes-base.httpRequest", typeVersion: 4.2, position: [0, 0], parameters: {} },
          { id: "2", name: "Totals", type: "n8n-nodes-base.code", typeVersion: 2, position: [220, 0], parameters: { mode: "runOnceForAllItems", jsCode: "@file code/totals.js" } }],
  connections: { "Get orders": { main: [[{ node: "Totals", type: "main", index: 0 }]] } },
};
const workflow = build(template);
console.log(workflow.nodes[1].parameters.jsCode);
console.log("\\nthe same twice:", JSON.stringify(build(template)) === JSON.stringify(workflow));

const run = async orders => (await runWorkflow(workflow, { pinned: { "Get orders": orders } })).Totals.items.map(item => item.json);
console.log(await run([{ price: "45", pieces: 2 }]));
console.log(await run([{ price: "4,50", pieces: 1 }]).catch(error => error.message));`,
      B('كتب البناء وقته في أول الملف. فصار كل التزام في Git يغيّر الملف، ولم يعد أحد ينظر إليه.', 'The build wrote its time at the top of the file. So each commit in Git changed the file, and nobody looked at it any more.'), { node: 1, files: { 'code/totals.js': '// Totals, mode: Run Once for All Items\n// @use money\nreturn $input.all().map(item => {\n  const total = halalas(item.json.price) * item.json.pieces;\n  return { ...item, json: { ...item.json, total: total / 100, vat: vatIn(total) / 100 } };\n});', 'lib/money.js': '// money: in halalas inside, in SAR outside\nfunction halalas(text) {\n  const n = Math.round(Number(text) * 100);\n  if (text === "" || !Number.isFinite(n)) throw new Error(`"${text}" is not an amount`);\n  return n;\n}\nfunction vatIn(amount) {\n  return Math.round(amount * 15 / 115);\n}' } }),
    L(B('نسختان من workflow واحد', 'Two copies of one workflow'),
      B('الآن هناك نسختان: ملفاتك، وما في n8n. في الساعة العاشرة ليلاً أصلح سامي عقدة **في المحرر**، لأن التقرير متوقف. وفي الصباح بنيت أنت واستوردت. فضاع الإصلاح.\n\n**القاعدة: قبل أن تستورد، انظر ما هناك.**\n\n```text\nn8n export:workflow --id=nightreport --output=live.json --pretty\nnode compare.mjs\nn8n import:workflow --input=workflow.json\n```\n\n**ما الذي تعرفه عن الأمرين؟** جرّبناهما:\n\n- التصدير يعطي **قائمة** فيها workflow واحد، لا الـworkflow نفسه.\n- وفيه خانات تتغيّر وحدها: ‏`updatedAt` و`versionId` و`versionCounter`. لا تقارنها.\n- الاستيراد بـ`id` موجود **يستبدله** بلا سؤال.\n- **والاستيراد يوقف الـworkflow** (`Deactivating workflow`). بعده افتح n8n، وانظر، ثم فعّله بيدك.\n- ذاكرته بين التشغيلات (درس بعد غد) تبقى.\n\n**وما الذي يُقارن؟** العقد بأسمائها: ‏`parameters`، والوصلات. ومكان العقدة على الشاشة ليس مهماً.\n\n**وإن وُجد فرق؟** لا تستورد. خذ الإصلاح إلى الملف، وأضف له مثالاً، وابنِ، ثم قارن من جديد.\n\n**وأين الأسرار؟** ليست في الملف: فيه اسم الـcredential ورقمها فقط. لكن مفتاحاً كُتب في الكود نفسه يخرج معه، ويذهب إلى Git. فلا تكتبه هناك أبداً.',
        'Now there are two copies: your files, and what is in n8n. At ten at night Sami repaired a node **in the editor**, for the report had stopped. And in the morning you built and imported. So the repair was gone.\n\n**The rule: before you import, look at what is there.**\n\n```text\nn8n export:workflow --id=nightreport --output=live.json --pretty\nnode compare.mjs\nn8n import:workflow --input=workflow.json\n```\n\n**What should you know about the two commands?** We tried them:\n\n- The export gives **a list** with one workflow in it, and not the workflow itself.\n- Some of its fields change by themselves: `updatedAt`, `versionId` and `versionCounter`. Do not compare them.\n- An import with an `id` that is there already **replaces** it without asking.\n- **And the import turns the workflow off** (`Deactivating workflow`). Afterwards open n8n, have a look, and then turn it on by hand.\n- What it remembers between runs (the lesson of the day after tomorrow) stays.\n\n**And what do we compare?** The nodes, by their names: the `parameters`, and the connections. The place of a node on the screen does not matter.\n\n**And if there is a difference?** Do not import. Take the repair into the file, add an example for it, build, and compare once more.\n\n**And where are the secrets?** They are not in the file: it has only the name and the number of the credential. But a key that was written into the code itself goes out with it, and into Git. So never write one there.'),
      `const mine = { id: "nightreport", name: "Night report", nodes: [
  { name: "Get orders", position: [0, 0], parameters: { url: "https://shop.example/orders" } },
  { name: "Totals", position: [220, 0], parameters: { jsCode: "const DAYS = 1;\\nreturn $input.all();" } },
  { name: "Report", position: [440, 0], parameters: { jsCode: "return [];" } },
], connections: { "Get orders": { main: [[{ node: "Totals", type: "main", index: 0 }]] } } };

const live = [{ ...structuredClone(mine), updatedAt: "2027-01-04T19:02:11.000Z", versionId: "8b11d462", active: true }];      // as the export gives it
live[0].nodes[0].position = [-80, 40];
live[0].nodes[1].parameters.jsCode = "const DAYS = 2;\\nreturn $input.all();";                                                  // Sami, at ten at night
live[0].nodes.push({ name: "Tell Omar", position: [440, 200], parameters: { text: "no orders today" } });

function differences(mine, exported) {
  const theirs = Array.isArray(exported) ? exported[0] : exported, names = one => one.nodes.map(node => node.name);
  const text = (workflow, name) => JSON.stringify(workflow.nodes.find(node => node.name === name).parameters);
  return [
    ...names(theirs).filter(name => !names(mine).includes(name)).map(name => \`“\${name}” is only in n8n\`),
    ...names(mine).filter(name => !names(theirs).includes(name)).map(name => \`“\${name}” is only in my files\`),
    ...names(mine).filter(name => names(theirs).includes(name) && text(mine, name) !== text(theirs, name)).map(name => \`“\${name}” is not the same\`),
    ...(JSON.stringify(mine.connections) === JSON.stringify(theirs.connections) ? [] : ["the connections are not the same"]),
  ];
}
const found = differences(mine, live);
console.log(found.join("\\n"));
console.log(found.length === 0 ? "Import it." : "Stop: somebody worked in n8n. Take that into the files first.");
console.log("with itself:", differences(mine, [structuredClone(mine)]));`,
      B('استورد نسخته ليلة الخميس، ولم يعرف أن الاستيراد أوقف الـworkflow. يوم الأحد سألت هدى: أين تقارير العطلة؟', 'Somebody imported their copy on Thursday night, and did not know that the import had turned the workflow off. On Sunday Huda asked: where are the reports of the weekend?'), { run: 'js' })
  ],
  practice: [
    P('انسخ `room.mjs` إلى مجلد جديد، وشغّل فيه عقدة كتبتها أمس.', 'Copy `room.mjs` into a new folder, and run a node in it that you wrote yesterday.', 'هل أعطت ما أعطاه n8n؟ إن اختلفا فاكتب ما الفرق.', 'Did it give the same as n8n? If not, write down the difference.'),
    P('اكتب الأمثلة الستة لعقدة تعرفها، و`out` على ورقة قبل التشغيل.', 'Write the six examples for a node that you know, with the `out` on paper before you run it.', 'أي مثال فشل؟ هل الخطأ في الكود، أم على الورقة؟', 'Which example failed? Is the mistake in the code, or on the paper?'),
    P('ضع `throw new Error("here")` في السطر الثالث من `code/totals.js`، وابنِ، واستورد، وشغّل.', 'Put a `throw new Error("here")` into the third line of `code/totals.js`, build, import and run it.', 'هل قال n8n ‏`[line 3]`؟ انقل `lib` إلى الأول وجرّب مرة أخرى.', 'Did n8n say `[line 3]`? Move the `lib` to the top, and try once more.'),
    P('صدّر workflow عندك مرتين متتاليتين، وقارن الملفين.', 'Export a workflow of yours twice in a row, and compare the two files.', 'هل هما متساويان؟ افتحه في المحرر واحفظه، ثم صدّر مرة ثالثة.', 'Are they the same? Open it in the editor and save it, and then export a third time.'),
    P('ابحث في الملف المصدَّر عن `credentials`.', 'Look for `credentials` in the exported file.', 'ترى اسماً ورقماً، لا المفتاح. والآن ابحث عن `Bearer` في الكود.', 'You see a name and a number, and not the key. Now look for `Bearer` in the code.'),
    P('ضع المجلد في Git، وغيّر سطراً واحداً في `code/`، وابنِ، وانظر إلى `git diff`.', 'Put the folder into Git, change one line in `code/`, build, and look at `git diff`.', 'في ملف الكود سطر واضح. وفي `workflow.json` سطر طويل. أيهما تقرأ؟', 'There is one clear line in the file of the code, and one long line in `workflow.json`. Which of them do you read?')
  ],
  drills: [
    D(B('اكتب `withLibs(code, libs)`: لكل سطر `// @use name` ألصق نص `libs[name]` **في الآخر**، وبين كل جزأين سطر فارغ. المكتبة المطلوبة مرتين تُلصق مرة. والاسم غير الموجود خطأ فيه الاسم. والأسطر الأولى لا تتحرك.', 'Write `withLibs(code, libs)`: for each line `// @use name`, paste the text `libs[name]` **at the end**, with an empty line between two parts. A library that is asked for twice is pasted once. A name that is not there is an error with the name in it. The first lines do not move.'),
      `function withLibs(code, libs) {
  return code.replace(/\\/\\/ @use (\\w+)/g, (all, name) => libs[name]);
}`,
      { test: `const libs = { money: "function halalas(x) { return x * 100; }", text: "function clean(x) { return x.trim(); }" };
expect(withLibs("// @use money\\nreturn halalas(2);", libs), "// @use money\\nreturn halalas(2);\\n\\nfunction halalas(x) { return x * 100; }", "one library");
expect(withLibs("// @use text\\n// @use money\\n// @use text\\nreturn 1;", libs).split("\\n\\n"), ["// @use text\\n// @use money\\n// @use text\\nreturn 1;", libs.text, libs.money], "two, and one of them asked for twice");
expect(withLibs("return 1;", libs), "return 1;", "no library");
expect(withLibs("return '// @use money';", libs), "return '// @use money';", "a text in the code is no request");
expect(new Function(withLibs("// @use money\\nreturn halalas(2);", libs))(), 200, "and it runs");
let message = "no error"; try { withLibs("// @use moeny\\nreturn 1;", libs); } catch (error) { message = error.message; } assert(message.includes("moeny"), \`a wrong name: the message was “\${message}”\`);` },
      [B('السطر كله: ‏`/^\\/\\/ @use (\\S+)$/gm` مع `matchAll`.', 'The whole line: `/^\\/\\/ @use (\\S+)$/gm` with `matchAll`.'), B('‏`new Set` تزيل المكرر، ثم `[code, ...texts].join("\\n\\n")`.', 'A `new Set` takes the doubles away, and then `[code, ...texts].join("\\n\\n")`.')],
      `function withLibs(code, libs) {
  const wanted = new Set([...code.matchAll(/^\\/\\/ @use (\\S+)$/gm)].map(one => one[1]));
  const texts = [...wanted].map(name => {
    if (!Object.hasOwn(libs, name)) throw new Error(\`there is no library “\${name}”\`);
    return libs[name];
  });
  return [code, ...texts].join("\\n\\n");
}`),
    D(B('اكتب `build(template, read)`: نسخة من الـworkflow فيها نص الملف مكان كل `jsCode` شكله `@file path`. ‏`read(path)` تعيد النص أو ترمي خطأ. عندها ارمِ خطأ فيه **اسم العقدة** والمسار. والقالب لا يتغيّر.', 'Write `build(template, read)`: a copy of the workflow with the text of the file in place of each `jsCode` of the form `@file path`. `read(path)` gives the text, or throws. Then throw an error with **the name of the node** and the path in it. The template does not change.'),
      `function build(template, read) {
  for (const node of template.nodes) node.parameters.jsCode = read(node.parameters.jsCode.slice(6));
  return template;
}`,
      { test: `const files = { "code/a.js": "return [];\\n", "code/b.js": "return $input.all();\\n" }, read = path => { if (!(path in files)) throw new Error("ENOENT"); return files[path]; };
const template = { id: "x", nodes: [{ name: "Start", parameters: {} }, { name: "A", parameters: { mode: "runOnceForAllItems", jsCode: "@file code/a.js" } }, { name: "Small", parameters: { jsCode: "return [{ json: {} }];" } }, { name: "Note" }] };
const before = JSON.stringify(template), got = build(template, read);
expect(got.nodes.map(node => node.parameters?.jsCode ?? null), [null, "return [];\\n", "return [{ json: {} }];", null], "only the address is replaced");
expect(got.nodes[1].parameters.mode, "runOnceForAllItems", "the rest of the node stays"); expect(got.id, "x", "the id stays");
expect(JSON.stringify(template), before, "the template does not change");
let message = "no error"; try { build({ nodes: [{ name: "Report", parameters: { jsCode: "@file code/none.js" } }] }, read); } catch (error) { message = error.message; } assert(message.includes("Report") && message.includes("code/none.js"), \`a missing file: the message was “\${message}”\`);` },
      [B('‏`structuredClone(template)` أولاً، ثم غيّر النسخة.', 'First `structuredClone(template)`, and then change the copy.'), B('‏`node.parameters?.jsCode?.match(/^@file (\\S+)$/)?.[1]`.', '`node.parameters?.jsCode?.match(/^@file (\\S+)$/)?.[1]`.')],
      `function build(template, read) {
  const workflow = structuredClone(template);
  for (const node of workflow.nodes) {
    const path = node.parameters?.jsCode?.match(/^@file (\\S+)$/)?.[1];
    if (!path) continue;
    try { node.parameters.jsCode = read(path); }
    catch (error) { throw new Error(\`\${node.name}: I cannot read \${path} (\${error.message})\`, { cause: error }); }
  }
  return workflow;
}`),
    D(B('اكتب `await check(examples, run)`: ‏`run(input)` تعيد وعداً. المثال ينجح إن ساوى الجواب `out` كنص JSON، أو إن كان فيه `throws` ورمت `run` خطأ رسالته تحتويها. أعد أسماء الأمثلة التي **فشلت**، بالترتيب.', 'Write `await check(examples, run)`: `run(input)` returns a promise. An example is good if the answer is equal to `out` as JSON text, or if it has a `throws` and `run` throws an error whose message contains it. Return the names of the examples that **failed**, in order.'),
      `async function check(examples, run) {
  const failed = [];
  for (const example of examples) {
    const got = await run(example.in);
    if (got !== example.out) failed.push(example.name);
  }
  return failed;
}`,
      { test: `const run = async list => { if (list.includes(0)) throw new Error("a zero in the list"); return list.map(n => n * 2); };
expect(await check([{ name: "two", in: [1, 2], out: [2, 4] }, { name: "none", in: [], out: [] }, { name: "zero", in: [0], throws: "a zero" }], run), [], "all of them are good");
expect(await check([{ name: "a", in: [1], out: [3] }, { name: "b", in: [1], out: [2] }, { name: "c", in: [0], out: [0] }], run), ["a", "c"], "a wrong answer, and an error that nobody waited for");
expect(await check([{ name: "d", in: [1], throws: "a zero" }, { name: "e", in: [0], throws: "a comma" }], run), ["d", "e"], "no error where there should be one, and another error");` },
      [B('ضع `await run(…)` في `try`، واحفظ الجواب أو الرسالة.', 'Put the `await run(…)` into a `try`, and keep the answer or the message.'), B('مثال فيه `throws` ولم يرمِ شيئاً: فاشل.', 'An example with a `throws` that threw nothing has failed.')],
      `async function check(examples, run) {
  const failed = [];
  for (const { name, in: input, out, throws } of examples) {
    let good;
    try { const got = await run(input); good = throws === undefined && JSON.stringify(got) === JSON.stringify(out); }
    catch (error) { good = throws !== undefined && error.message.includes(throws); }
    if (!good) failed.push(name);
  }
  return failed;
}`),
    D(B('اكتب `compare(mine, exported)`: ‏`exported` قائمة فيها workflow واحد، أو الـworkflow نفسه. أعد `{ changed, onlyMine, onlyLive }`: أسماء العقد، مرتبة أبجدياً. المهم `parameters` فقط، **بلا اعتبار لترتيب الخانات** داخلها. والمكان لا يهم.', 'Write `compare(mine, exported)`: `exported` is a list with one workflow in it, or the workflow itself. Return `{ changed, onlyMine, onlyLive }`: names of nodes, in the order of the alphabet. Only the `parameters` matter, and **the order of the fields** in them **does not**. The position does not matter.'),
      `function compare(mine, exported) {
  const live = exported[0];
  return { changed: mine.nodes.filter((node, i) => JSON.stringify(node) !== JSON.stringify(live.nodes[i])).map(node => node.name), onlyMine: [], onlyLive: [] };
}`,
      { test: `const node = (name, parameters, x = 0) => ({ name, parameters, position: [x, 0] });
const mine = { nodes: [node("Totals", { mode: "all", jsCode: "a" }), node("Get", { url: "u", options: { timeout: 5, retry: true } }), node("Old", {})] };
const live = { nodes: [node("Get", { options: { retry: true, timeout: 5 }, url: "u" }, 90), node("Totals", { mode: "all", jsCode: "b" }), node("Tell", {}), node("Alarm", {})] };
expect(compare(mine, [live]), { changed: ["Totals"], onlyMine: ["Old"], onlyLive: ["Alarm", "Tell"] }, "a list from the export");
expect(compare(mine, live), { changed: ["Totals"], onlyMine: ["Old"], onlyLive: ["Alarm", "Tell"] }, "the workflow itself");
expect(compare(mine, mine), { changed: [], onlyMine: [], onlyLive: [] }, "with itself");
expect(compare({ nodes: [node("A", { list: [1, 2] })] }, { nodes: [node("A", { list: [2, 1] })] }).changed, ["A"], "the order in a list does matter");` },
      [B('رتّب الخانات قبل النص: دالة تنادي نفسها، وتستعمل `Object.keys(x).sort()`.', 'Sort the fields before you make the text: a function that calls itself, with `Object.keys(x).sort()`.'), B('‏`[exported].flat()[0]` تعمل مع القائمة ومع غيرها.', '`[exported].flat()[0]` works with a list and without one.')],
      `function compare(mine, exported) {
  const sorted = x => Array.isArray(x) ? x.map(sorted) : typeof x === "object" && x !== null ? Object.fromEntries(Object.keys(x).sort().map(key => [key, sorted(x[key])])) : x;
  const table = workflow => new Map(workflow.nodes.map(node => [node.name, JSON.stringify(sorted(node.parameters ?? {}))]));
  const a = table(mine), b = table([exported].flat()[0]);
  return {
    changed: [...a.keys()].filter(name => b.has(name) && a.get(name) !== b.get(name)).sort(),
    onlyMine: [...a.keys()].filter(name => !b.has(name)).sort(),
    onlyLive: [...b.keys()].filter(name => !a.has(name)).sort(),
  };
}`),
    M(B('اكتب الأمر الذي يصدّر الـworkflow الذي رقمه `nightreport` إلى الملف `live.json`.', 'Write the command that exports the workflow with the id `nightreport` to the file `live.json`.'), ['n8n export:workflow --id=nightreport --output=live.json', 'n8n export:workflow --id=nightreport --output=live.json --pretty', 'n8n export:workflow --pretty --id=nightreport --output=live.json', 'n8n export:workflow --output=live.json --id=nightreport', 'n8n export:workflow --id nightreport --output live.json', 'n8n export:workflow --id=nightreport -o live.json', 'n8n export:workflow --id=nightreport -o=live.json'],
      [B('الأمر `export:workflow`، ومعه `--id=`.', 'The command is `export:workflow`, with an `--id=`.'), B('والملف بعد `--output=`.', 'The file comes after `--output=`.')], `Successfully exported 1 workflow.`)
  ],
  code: [
    C(B('الغرفة كاملة: احفظها باسم `room.mjs`', 'The whole room: save it as `room.mjs`'), `// room.mjs: a closed room like the one of the Code node, to try your code without n8n.
// It knows Code nodes with one input. For every other node you pin the items that it would give. What it cannot show: real services, real files, and the speed.
import vm from "node:vm";

const SECONDS = 5;                                                       // n8n waits 300 seconds
const travel = value => JSON.parse(JSON.stringify(value));              // between two nodes everything travels as JSON
const isRecord = one => typeof one === "object" && one !== null && !Array.isArray(one);

function checked(result) {                                               // the look that n8n takes at what you return
  const list = result === null ? [] : Array.isArray(result) ? result : [result];
  if (!list.every(isRecord)) throw new Error("Code doesn't return items properly");
  if (!list.some(one => "json" in one)) return list.map(json => ({ json }));
  list.forEach((one, i) => {
    if (!isRecord(one.json)) throw new Error(\`A 'json' property isn't an object [item \${i}]\`);
    if (Object.keys(one).some(key => !["json", "binary", "pairedItem", "error"].includes(key))) throw new Error(\`Invalid output format [item \${i}]\`);
  });
  return list;
}
function link(items, input) {                                            // no pairedItem? n8n guesses, and so do we
  const guess = input.length === 1 ? () => 0 : items.length === input.length ? i => i : items.length === 1 ? () => 0 : null;
  if (guess) items.forEach((item, i) => { item.pairedItem ??= { item: guess(i) }; });
  return items;
}
const plain = text => Object.assign(new Error(text), { plain: true });    // a message of the room itself: no line number
const placeOf = link => (typeof link === "number" ? link : link?.item);

// runNode: one Code node. past: what other nodes gave, { name: { items, from } }. before: the name of the node in front of it
export async function runNode({ code, mode = "runOnceForAllItems", onError = "stopWorkflow", items, past = {}, before, memory = { global: {}, node: {} }, now = new Date(), zone = "Asia/Riyadh", helpers = {}, say = () => {} }) {
  const input = travel(items).map((item, i) => ({ ...item, pairedItem: { item: i } })), each = mode === "runOnceForEachItem";
  const files = { prepareBinaryData: async (bytes, fileName, mimeType) => ({ data: bytes.toString("base64"), fileName, mimeType }), getBinaryDataBuffer: async (i, name) => Buffer.from(input[i].binary[name].data, "base64") };
  const moment = { toMillis: () => now.getTime(), toISODate: () => new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(now), toString: () => now.toISOString() };
  const notHere = name => () => { throw new Error(\`Can't use .\${name}() here\`); };

  function trace(name, i) {                                              // which item of that node did item i come from?
    let at = before, place = i;
    while (at !== name) {
      const item = past[at]?.items[place], from = past[at]?.from;
      if (item?.pairedItem === undefined || from === undefined) throw plain(\`Paired item data for item from node '\${at}' is unavailable. Ensure '\${at}' is providing the required output.\`);
      const places = new Set([item.pairedItem].flat().map(placeOf));
      if (places.size > 1) throw plain("Multiple matches");
      [place] = places; at = from;
    }
    return past[name].items[place];
  }
  const nodeCalled = i => name => {
    if (!past[name]) throw plain(\`Referenced node "\${name}" doesn't exist, or has not run yet\`);
    const list = travel(past[name].items);
    return { all: () => list, first: () => list[0], last: () => list.at(-1), isExecuted: true, get item() { return trace(name, i); } };
  };
  const room = vm.createContext({
    Buffer, setTimeout, clearTimeout, setInterval, clearInterval, TextEncoder, TextDecoder, atob, btoa, helpers: { ...files, ...helpers }, $now: moment, $prevNode: { name: before }, $execution: { id: "1", mode: "test" },
    console: { log: (...words) => say(words.map(word => (typeof word === "string" ? word : JSON.stringify(word))).join(" ")), error() {}, warn() {}, info() {} },
    require: name => { throw new Error(\`Module '\${name}' is disallowed\`); }, $getWorkflowStaticData: kind => memory[kind],
  });
  async function call(i) {
    Object.assign(room, { $json: input[i]?.json, $itemIndex: i, $: nodeCalled(i), $input: { all: each ? notHere("all") : () => input, first: each ? notHere("first") : () => input[0], last: each ? notHere("last") : () => input.at(-1), item: input[i] }, ...(each ? { item: input[i] } : { items: input }) });
    let clock;
    const late = new Promise((_, no) => { clock = setTimeout(() => no(new Error(\`Task execution timed out after \${SECONDS} seconds\`)), SECONDS * 1000); });
    try { return await Promise.race([vm.runInContext(\`(async function () {\${code}\\n})()\`, room, { filename: "code", timeout: SECONDS * 1000 }), late]); }
    catch (error) { const line = String(error.stack).match(/\\bcode:(\\d+)/)?.[1]; throw new Error(\`\${error.message ?? JSON.stringify(error)}\${line && !error.plain && error.name !== "SyntaxError" ? \` [line \${line}]\` : ""}\`); }
    finally { clearTimeout(clock); }
  }
  const good = [], bad = [];
  const fail = (error, item) => {
    if (onError === "stopWorkflow") throw error;
    if (onError === "continueErrorOutput") bad.push({ json: { ...item?.json, error: error.message }, ...(item && { pairedItem: item.pairedItem }) });
    else good.push({ json: { error: error.message }, ...(item && { pairedItem: item.pairedItem }) });
  };
  for (const [i, item] of each ? input.entries() : [[0, undefined]]) {
    let result;
    try { result = await call(i); } catch (error) { fail(error, item); continue; }
    if (!each) good.push(...travel(checked(result)));                    // a wrong form stops the workflow, whatever onError says
    else if (!result) continue;                                          // nothing came back: the row is gone, without a word
    else if (!isRecord(result)) throw new Error(\`A 'json' property isn't an object [item \${i}]\`);
    else good.push({ ...travel(checked(result)[0]), pairedItem: { item: i } });
  }
  for (const kind of ["global", "node"]) memory[kind] = travel(memory[kind]);
  return { items: link(good, input), errors: bad };
}

// runWorkflow: all nodes from the trigger on. pinned: { "name of a node": [records] } for each node that is no Code node
export async function runWorkflow(workflow, { pinned = {}, memory = {}, ...more } = {}) {
  const past = {}, byName = new Map(workflow.nodes.map(node => [node.name, node])), goal = new Set(Object.values(workflow.connections).flatMap(one => one.main.flat()).map(one => one.node));
  memory.global ??= {}; memory.nodes ??= {};
  async function visit(name, items, before) {
    const node = byName.get(name);
    let result;
    if (pinned[name]) result = { items: link(pinned[name].map(json => ({ json: travel(json) })), items), errors: [] };
    else if (node.type === "n8n-nodes-base.code") {
      const own = { global: memory.global, node: memory.nodes[name] ?? {} };
      try { result = await runNode({ code: node.parameters.jsCode, mode: node.parameters.mode, onError: node.onError, items, past, before, memory: own, ...more }); }
      catch (error) { throw new Error(\`\${name}: \${error.message}\`, { cause: error }); }
      memory.global = own.global; memory.nodes[name] = own.node;
    } else if (before === undefined) result = { items: [{ json: {} }], errors: [] };
    else throw new Error(\`\${name}: this is a \${node.type}. Pin the items that it gives\`);
    past[name] = { items: result.items, from: before, errors: result.errors };
    for (const [output, list] of [result.items, result.errors].entries()) for (const next of workflow.connections[name]?.main[output] ?? []) {
      if (list.length > 0) await visit(next.node, list, name);           // no items: what comes after does not run
    }
  }
  for (const node of workflow.nodes) if (!goal.has(node.name)) await visit(node.name, []);
  return Object.fromEntries(Object.entries(past).map(([name, one]) => [name, { items: one.items, errors: one.errors }]));
}`, { show: 1, lang: 'js' }),
    C(B('البنّاء: احفظه باسم `build.mjs`', 'The builder: save it as `build.mjs`'), `// build.mjs: node build.mjs          makes workflow.json out of workflow.template.json, code/ and lib/
//            node build.mjs --check   writes nothing, and ends with 1 if workflow.json is not up to date
import { readFileSync, writeFileSync } from "node:fs";

function withLibs(code, name) {                                          // the shared functions go to the end, after the return: so line 12 here is line 12 in n8n
  const wanted = [...new Set([...code.matchAll(/^\\/\\/ @use (\\S+)$/gm)].map(one => one[1]))];
  const texts = wanted.map(lib => {
    const text = readFileSync(\`lib/\${lib}.js\`, "utf8").trim();
    const other = text.match(/^(?!function |async function |\\/\\/|[\\s}]).+/m);
    if (other) throw new Error(\`lib/\${lib}.js: only functions may stand there, and not “\${other[0].slice(0, 40)}” (\${name})\`);
    return text;
  });
  return [code.trimEnd(), ...texts].join("\\n\\n") + "\\n";
}
export function build() {
  const workflow = JSON.parse(readFileSync("workflow.template.json", "utf8"));
  for (const node of workflow.nodes) {
    const file = node.parameters?.jsCode?.match(/^@file (\\S+)$/)?.[1];
    if (file) node.parameters.jsCode = withLibs(readFileSync(file, "utf8").replaceAll("\\r\\n", "\\n"), node.name);
  }
  return \`\${JSON.stringify(workflow, null, 2)}\\n\`;
}
if (import.meta.main) {
  const text = build();
  if (process.argv[2] === "--check") {
    let old = ""; try { old = readFileSync("workflow.json", "utf8"); } catch { /* not built yet */ }
    if (old !== text) { console.error("workflow.json is not up to date: run node build.mjs"); process.exitCode = 1; }
  } else { writeFileSync("workflow.json", text); console.log(\`workflow.json: \${JSON.parse(text).nodes.length} nodes\`); }
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('source of truth', 'النسخة التي نصدقها حين تختلف النسخ', 'the copy that we believe when two copies differ', 'The files are the source of truth, and not the editor.'),
    W('build step', 'برنامج يصنع الناتج من الأصل', 'a program that makes the result out of the original', 'The build step puts the code into the workflow.'),
    W('generated file', 'ملف كتبه برنامج، ولا يُعدّل باليد', 'a file that a program wrote, and that nobody changes by hand', 'Do not edit a generated file.'),
    W('template', 'قالب فيه أماكن تُملأ لاحقاً', 'a form with places that are filled in later', 'The template has the nodes, but no code.'),
    W('hotfix', 'إصلاح سريع يُكتب في النسخة التي تعمل مباشرة', 'a quick repair that is made right in the live copy', 'Sami made a hotfix at ten at night.'),
    W('drift', 'ابتعاد نسختين عن بعضهما مع الوقت', 'two copies that move apart with time', 'The compare script finds any drift.')
  ],
  read: [
    R('n8n: CLI commands', 'https://docs.n8n.io/hosting/cli-commands/', 'اقرأ قسمي التصدير والاستيراد، وما يُقال هناك عن التفعيل.', 'Read the parts on export and import, and what they say about turning a workflow on.'),
    R('Node.js: node:vm', 'https://nodejs.org/api/vm.html', 'اقرأ الفقرة الأولى جيداً: هذه الغرفة ليست جداراً يحمي من كود غريب.', 'Read the first paragraph with care: this room is no wall that protects you from the code of a stranger.')
  ],
  challenge: B('خذ workflow حقيقياً عندك فيه عقدتان Code على الأقل. صدّره، وأخرج منه الكود **ببرنامج** لا باليد: ‏`extract.mjs` يقرأ الملف المصدَّر، ويكتب كل `jsCode` في `code/<name>.js`، ويترك في القالب `@file`. ثم ابنِ بـ`build.mjs`. الدليل على أنك لم تفقد شيئاً: ‏`compare` بين ما بنيته وما صدّرته لا يجد فرقاً واحداً. بعد ذلك فقط ابحث عن دالة مكررة، وانقلها إلى `lib/`، واكتب لها ثلاثة أمثلة. وفكر: ماذا يفعل `extract.mjs` مع عقدتين اسماهما `Code` و`code`؟ على Windows هذا ملف واحد.',
        'Take a real workflow of yours with at least two Code nodes. Export it, and take the code out of it **with a program**, and not by hand: `extract.mjs` reads the exported file, writes each `jsCode` to `code/<name>.js`, and leaves an `@file` in the template. Then build with `build.mjs`. The proof that you lost nothing: `compare` finds not one difference between what you built and what you exported. Only after that look for a function that is there twice, move it to `lib/`, and write three examples for it. And think: what does `extract.mjs` do with two nodes that are called `Code` and `code`? On Windows that is one file.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst body = "return double(21);\\n\\nfunction double(n) { return n * 2; }";\nconsole.log(new Function(body)());\n```', 'What is printed?\n\n```js\nconst body = "return double(21);\\n\\nfunction double(n) { return n * 2; }";\nconsole.log(new Function(body)());\n```'), ['42'], B('الدالة المكتوبة بـ`function` تُعرف قبل أن يبدأ الكود، ولو كُتبت بعد `return`.', 'A function that is written with `function` is known before the code begins, even if it stands after the `return`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst code = "// @use money\\n// @use text\\n// @use money";\nconst names = new Set([...code.matchAll(/@use (\\w+)/g)].map(one => one[1]));\nconsole.log([...names].join(","));\n```', 'What is printed?\n\n```js\nconst code = "// @use money\\n// @use text\\n// @use money";\nconst names = new Set([...code.matchAll(/@use (\\w+)/g)].map(one => one[1]));\nconsole.log([...names].join(","));\n```'), ['money,text'], B('الـ`Set` تحفظ كل اسم مرة واحدة، وبترتيب ظهوره الأول.', 'A `Set` keeps each name once, in the order in which it came first.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst a = { order: "A", total: 5 }, b = { total: 5, order: "A" };\nconsole.log(JSON.stringify(a) === JSON.stringify(b));\n```', 'What is printed?\n\n```js\nconst a = { order: "A", total: 5 }, b = { total: 5, order: "A" };\nconsole.log(JSON.stringify(a) === JSON.stringify(b));\n```'), ['false'], B('القيم نفسها، لكن ترتيب الخانات في النص مختلف.', 'The values are the same, but the order of the fields in the text is not.'), {}),
    Q(B('لماذا نلصق الدوال المشتركة في **آخر** الكود؟', 'Why do we paste the shared functions at the **end** of the code?'), [
      B('كي يبقى رقم السطر في الخطأ صحيحاً', 'so that the line number in an error stays right'),
      B('لأن n8n يقرأ الكود من آخره إلى أوله', 'because n8n reads the code from its end to its start'),
      B('كي يعمل الكود أسرع', 'so that the code runs faster'),
      B('لأن `return` تحمل الدوال معها إلى العقدة التالية', 'because the `return` takes the functions along to the next node')
    ], B('السطر 12 في ملفك يبقى السطر 12 في العقدة.', 'Line 12 in your file is still line 12 in the node.')),
    Q(B('استوردت workflow بـ`id` موجود في n8n. ماذا يحدث؟', 'You import a workflow with an `id` that is in n8n already. What happens?'), [
      B('يحل مكان القديم ويتوقف', 'it replaces the old one, and is off'),
      B('يُضاف بجانبه باسم جديد', 'it is added next to it with a new name'),
      B('يسألك أيهما تريد', 'it asks you which one you want'),
      B('يرفض، فالرقم مستعمل', 'it refuses, for the id is in use')
    ], B('بلا سؤال، وبلا تفعيل. فانظر قبله، وفعّل بعده.', 'It does not ask, and it does not turn it on. So look before it, and turn it on after it.')),
    Q(B('من أين تأتي القيمة `out` في المثال؟', 'Where does the value `out` of an example come from?'), [
      B('من حسابك أنت، قبل التشغيل', 'from your own sums, before you run it'),
      B('من أول تشغيل ناجح للكود', 'from the first good run of the code'),
      B('من العقدة التالية في الـworkflow', 'from the next node of the workflow'),
      B('من النسخة المنشورة في n8n', 'from the copy that is live in n8n')
    ], B('وإلا فأنت تسأل الكود عن نفسه، ويجيبك أنه بخير.', 'If not, you ask the code about itself, and it tells you that it is fine.')),
    Q(B('نجح كل شيء في الغرفة. ما الذي **لم** تعرفه بعد؟', 'Everything went well in the room. What do you **not** know yet?'), [
      B('هل تجيب الخدمة الحقيقية بالشكل نفسه', 'whether the real service answers in the same form'),
      B('هل الأسعار مضروبة في العدد الصحيح', 'whether the prices are multiplied by the right number'),
      B('هل تُقبل قائمة فارغة', 'whether an empty list is taken'),
      B('هل يعود الصف المكرر مرة واحدة', 'whether a row that is there twice comes back once')
    ], B('الغرفة تفحص منطقك. والعالم الخارجي فيها جواب كتبته أنت.', 'The room checks your thinking. The world outside is an answer that you wrote yourself.')),
    Q(B('وجدت المقارنة أن عقدة في n8n تختلف عن ملفك. ما الخطوة التالية؟', 'The comparison says that a node in n8n differs from your file. What is the next step?'), [
      B('تنقل التعديل إلى ملفك أولاً', 'take that change into your file first'),
      B('تستورد، فملفك هو الأصل', 'import, for your file is the original'),
      B('تحذف الملف وتعمل في المحرر', 'delete the file, and work in the editor'),
      B('تغيّر `id` وتستورد نسخة ثانية', 'change the `id`, and import a second copy')
    ], B('شخص ما أصلح شيئاً لسبب. افهم السبب، ثم احفظه في الأصل.', 'Somebody repaired something for a reason. Understand the reason, and then keep it in the original.')),
    O(B('رتّب طريق تعديل صغير إلى n8n.', 'Put in order the way of a small change into n8n.'), [
      B('مثال جديد يفشل', 'a new example that fails'),
      B('تعديل الملف حتى ينجح', 'change the file until it works'),
      B('بناء `workflow.json`', 'build `workflow.json`'),
      B('مقارنة مع ما في n8n', 'compare with what is in n8n'),
      B('الاستيراد', 'import'),
      B('تشغيل واحد بيدك', 'one run by hand'),
      B('التفعيل', 'turn it on')
    ], B('كل خطوة أرخص من التي بعدها، وتمنع خطأ من الوصول إليها.', 'Each step costs less than the one after it, and keeps a mistake from getting there.'))
  ]
};
