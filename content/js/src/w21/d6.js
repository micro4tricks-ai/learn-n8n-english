// JavaScript week 21, day 6 — review, the project (a night report: a workflow that is built from files, and remembers what it counted) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 and in Node 26 in a Linux container: the solution gets 25 of 25, a folder with only the given files gets 0, and each of 92 single mistakes put in on purpose gets less than 25. In n8n 2.42.5 the built workflow gave the same records as the room, in two runs.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع: تقرير الليل', 'Review, and a project: the night report'),
  goal: B('تبني workflow كاملاً من ملفات: يفحص طلبات الفروع، ويضيف السعر، ويحسب كل طلب مرة واحدة، ويصل تقريره كل ليلة، حتى حين ينقطع شيء في المنتصف.',
        'You build a whole workflow from files: it checks the orders of the branches, adds the price, counts each order once, and its report arrives every night, even when something breaks off halfway.'),
  review: [
    B('العقدة تأخذ items وتعيد items: ‏`{ json: {…} }`. وضع All Items للقوائم، وEach Item لعمل صغير مستقل، وهو أبطأ كثيراً.', 'A node takes items and gives items back: `{ json: {…} }`. All Items is for lists, and Each Item for small work on its own, and it is much slower.'),
    B('الأصل ملفات في Git، والـworkflow يُبنى منها. وتجرّب كل عقدة في غرفة على جهازك قبل أن تراها n8n.', 'The original is a set of files in Git, and the workflow is built from them. You try each node in a room on your computer before n8n sees it.'),
    B('حين يتغير عدد الصفوف أو ترتيبها، قل بنفسك من أين جاء كل صف: ‏`pairedItem`. وصل البيانات بمفتاح، لا بالمكان.', 'When the number of rows or their order changes, say yourself where each row came from: `pairedItem`. And join data by a key, and not by the place.'),
    B('اليوم له منطقة، والفترة تبدأ داخلة وتنتهي غير داخلة. ومرّر «الآن» من أعلى الكود كي تجرّب أي ليلة.', 'A day has a zone, and a period has its beginning in it and its end not. Pass “now” in from the top, so that you can try any night.'),
    B('الذاكرة بين ليلتين صغيرة، وبلا قفل، ولا تُحفظ في التشغيل اليدوي. وعلامة «تم» تُكتب بعد العمل، لا قبله.', 'The memory between two nights is small, has no lock, and is not stored in a run by hand. And the mark “done” is written after the work, and not before it.'),
    B('صف واحد يفشل وحده ويقول لماذا. وحين يفشل أكثرها توقف. والعقدة الجاهزة أفضل من كود يقول الشيء نفسه.', 'One row fails alone, and says why. When most of them fail, stop. And a ready node is better than code that says the same.')
  ],
  project: B('**مشروع الأسبوع: تقرير الليل.** كل فرع يكتب طلباته في جدول واحد، وفي الجدول دائماً آخر أسبوعين. وفي الواحدة ليلاً تريد هدى ثلاثة أسطر: كم طلباً في كل فرع أمس، وبكم، وما الذي لم يُفهم. اليوم يفعل ذلك workflow فيه أربع عقد اسمها `Code`، وكل أسبوع يُحسب طلب مرتين أو يضيع.\n\nستبنيه من ملفات، وتجرّب ليالي كثيرة في ثانية واحدة على جهازك، ثم تستورده إلى n8n.\n\n```text\nnight/\n  room.mjs                 from day 2\n  build.mjs                from day 2\n  workflow.template.json   given: nine nodes, and how they are connected\n  check.mjs                given: the checker\n  code/sample-prices.js    given: a price list, so that it runs in n8n at once\n  code/sample-orders.js    given: five orders\n  code/check.js            <- yours, and the four below it\n  code/price.js\n  code/fresh.js\n  code/report.js\n  code/remember.js\n  lib/                     <- yours: functions that two nodes need\n  workflow.json            built. Nobody writes in it\n```\n\n**الطريق:** ‏`Price list` ثم `Orders of the last two weeks` ثم عقدك الأربع، ثم `Send the report` (فارغة الآن)، ثم عقدتك الأخيرة.\n\n| الملف | العقدة | ما يخرج منها |\n| --- | --- | --- |\n| `check.js` | Check each order | الصف نظيفاً، أو كما كان ومعه `problem` |\n| `price.js` | Add the price | ومعه `total` و`vat` بالريال |\n| `fresh.js` | Keep only the new ones | ما يخص هذه الليلة، ومعه `late` |\n| `report.js` | Report for each branch | سجل لكل فرع |\n| `remember.js` | Remember what was counted | سجل واحد، والذاكرة |\n\n**يدخل** من الجدول `{ order, branch, sku, pieces, created }`، وكلها نصوص كتبها الناس. ومن قائمة الأسعار `{ sku, price }`، والسعر للقطعة وفيه الضريبة.\n\n**يخرج** من التقرير لكل فرع:\n\n```json\n{ "day": "2027-01-05", "branch": "Olaya", "orders": 2, "late": 0, "pieces": 12, "total": 95, "vat": 12.39, "problems": [] }\n```\n\n**قواعد الفحص:**\n\n1. **نظّف ثم افحص:** المسافات حول النص لا تهم، ولا الحروف الصغيرة. ‏`" mk-1001 "` هو `MK-1001`.\n2. **الصحيح:** ‏`order` هو `MK-` وأربعة أرقام. و`branch` واحد من `Olaya` و`Malqa` و`Airport`. و`sku` ليس فارغاً. و`pieces` عدد صحيح من 1 إلى 50. و`created` وقت ISO حقيقي مع منطقته، وليس في المستقبل.\n3. **الصف السيئ لا يسقط.** يكمل طريقه ومعه `problem`، فيه رقم سطره في الجدول (أول صف هو السطر 2)، ورقم الطلب كما كُتب، و**كل** ما فيه من أخطاء مع القيم.\n4. **الرقم نفسه مرتين في الجدول:** الصف الصحيح الأول يُحسب، والثاني `problem`.\n5. **أكثر من نصف الصفوف سيئة:** العقدة ترمي خطأ فيه العددان (`2 of 3`) والمشكلة الأولى. والنصف تماماً يمر.\n\n**قواعد المال:**\n\n6. **احسب بالهللة.** ‏`total` هو السعر × القطع، و`vat` هي الضريبة التي **داخله** (‏15/115)، مقربة لكل صف. وفي التقرير تُجمع المقرّبة.\n7. **لا سعر له؟** ‏`problem` في فرعه، فيه رقم الطلب والـ`sku`. ليس صفراً.\n8. **خطأ في قائمة الأسعار** (سعر ليس عدداً، أو صنف مرتين) يوقف الليلة، والرسالة تسمي الصنف.\n\n**قواعد الليل:**\n\n9. **أمس في الرياض:** من منتصف الليل (داخل) إلى منتصف الليل (خارج). و`day` في التقرير هو أمس. وطلب اليوم ينتظر الغد.\n10. **كل طلب يُحسب في ليلة واحدة فقط**، ولو شغّلت الـworkflow مرتين، أو غاب الصف من الجدول ليلة وعاد.\n11. **المتأخر لا يضيع:** طلب أقدم من أمس ولم يُحسب يدخل الليلة، و`late` هي `true`. حتى 30 يوماً إلى الوراء.\n12. **أول ليلة** بلا ذاكرة: تحسب أمس فقط، وتتذكر الأقدم دون أن تحسبه.\n13. **الصف السيئ يعود كل ليلة** حتى يُصلح. فإذا أُصلح يُحسب. وهذا يشمل ما لا سعر له.\n14. **فشل الإرسال؟** الطلبات نفسها تأتي في الليلة القادمة. فمن يكتب في الذاكرة، وأين مكانه؟\n15. **مرّ منتصف الليل والتقرير يُرسل؟** لا شيء يضيع.\n16. **الذاكرة** في `$getWorkflowStaticData("global")`، قوائم ونصوص فقط، ولا تحفظ ما مر عليه أكثر من 30 يوماً.\n\n**قواعد التقرير:**\n\n17. **الفروع الثلاثة دائماً، بهذا الترتيب**، ولو بأصفار. وصف لا نعرف فرعه يأتي في سجل رابع، فرعه `?`، ولا يظهر إلا حينها.\n18. **ليلة بلا جديد لها تقرير أيضاً.** تذكّر: عقدة تعيد `[]` تُسكت كل ما بعدها.\n19. **كل سطر يعرف صفوفه:** ‏`pairedItem` في كل عقدة يتغير فيها العدد.\n\n**طريقة العمل:**\n\n1. اكتب `check.js` وحدها، واكتب أربعة ملفات فارغة فيها `return $input.all();`. ثم `node build.mjs`.\n2. ‏`node check.mjs`، واقرأ أول علامة ✗. ابنِ بعد كل تغيير: الفحص يبدأ بالسؤال «هل الملف مبني؟».\n3. ثم السعر، ثم التقرير، ثم الليالي. واترك الذاكرة للآخر.\n4. في n8n: استورد `workflow.json`، وشغّله بيدك. هل الأرقام هي أرقام الغرفة؟\n5. شغّله مرة ثانية بيدك. لماذا حُسبت الطلبات من جديد؟ (الدرس الثالث في اليوم الرابع.)\n\n**وفي النهاية** ضع مكان العقدتين `sample-…` عقدتين تقرآن جدولك، ومكان `Send the report` عقدة ترسل. ولا يتغير في كودك شيء.',
        '**The project of the week: the night report.** Each branch writes its orders into one sheet, and the sheet always holds the last two weeks. At one at night Huda wants three lines: how many orders each branch had yesterday, for how much, and what nobody understood. Today a workflow does that, with four nodes called `Code`, and each week an order is counted twice or gets lost.\n\nYou will build it from files, try many nights in one second on your computer, and then import it into n8n.\n\n```text\nnight/\n  room.mjs                 from day 2\n  build.mjs                from day 2\n  workflow.template.json   given: nine nodes, and how they are connected\n  check.mjs                given: the checker\n  code/sample-prices.js    given: a price list, so that it runs in n8n at once\n  code/sample-orders.js    given: five orders\n  code/check.js            <- yours, and the four below it\n  code/price.js\n  code/fresh.js\n  code/report.js\n  code/remember.js\n  lib/                     <- yours: functions that two nodes need\n  workflow.json            built. Nobody writes in it\n```\n\n**The way through it:** `Price list`, then `Orders of the last two weeks`, then four nodes of yours, then `Send the report` (empty for now), and then your last node.\n\n| The file | The node | What comes out of it |\n| --- | --- | --- |\n| `check.js` | Check each order | the row, cleaned, or as it was with a `problem` |\n| `price.js` | Add the price | with a `total` and a `vat` in SAR |\n| `fresh.js` | Keep only the new ones | what belongs to this night, with `late` |\n| `report.js` | Report for each branch | one record for each branch |\n| `remember.js` | Remember what was counted | one record, and the memory |\n\n**In** from the sheet comes `{ order, branch, sku, pieces, created }`, all of them texts that people wrote. And from the price list `{ sku, price }`, where the price is for one piece, with the VAT in it.\n\n**Out** of the report comes, for each branch:\n\n```json\n{ "day": "2027-01-05", "branch": "Olaya", "orders": 2, "late": 0, "pieces": 12, "total": 95, "vat": 12.39, "problems": [] }\n```\n\n**The rules of checking:**\n\n1. **Clean first, then check:** spaces around a text do not matter, and small letters do not either. `" mk-1001 "` is `MK-1001`.\n2. **What is right:** `order` is `MK-` and four digits. `branch` is one of `Olaya`, `Malqa` and `Airport`. `sku` is not empty. `pieces` is a whole number from 1 to 50. `created` is a real ISO time with its zone, and not in the future.\n3. **A bad row does not fall out.** It goes on with a `problem` that has the number of its line in the sheet (the first row is line 2), the order number as it was written, and **all** that is wrong with it, with the values.\n4. **The same number twice in the sheet:** the first good row counts, and the second is a `problem`.\n5. **More than half of the rows are bad:** the node throws an error with both numbers (`2 of 3`) and the first problem. Exactly half is still fine.\n\n**The rules of money:**\n\n6. **Calculate in halalas.** `total` is the price × the pieces, and `vat` is the VAT **inside** it (15/115), rounded for each row. The report adds up the rounded ones.\n7. **There is no price for it?** That is a `problem` of its branch, with the order number and the `sku` in it. It is not a zero.\n8. **A mistake in the price list** (a price that is no number, or an item that is there twice) stops the night, and the message names the item.\n\n**The rules of the night:**\n\n9. **Yesterday in Riyadh:** from midnight (which is in it) to midnight (which is not). The `day` of the report is yesterday. An order of today waits for tomorrow.\n10. **Each order counts in one night only**, even if you run the workflow twice, or the row is gone from the sheet for a night and comes back.\n11. **What comes late is not lost:** an order that is older than yesterday and was not counted comes in tonight, and `late` is `true`. That goes back up to 30 days.\n12. **The first night** has no memory: it counts only yesterday, and remembers the older ones without counting them.\n13. **A bad row comes back each night** until somebody repairs it. Then it counts. That is also true for one without a price.\n14. **The report could not be sent?** The same orders come again in the next night. So who writes into the memory, and where does it stand?\n15. **Midnight passes while the report is being sent?** Nothing gets lost.\n16. **The memory** is in `$getWorkflowStaticData("global")`, with lists and texts only, and it does not keep what is older than 30 days.\n\n**The rules of the report:**\n\n17. **All three branches, always, in this order**, even with zeros. A row whose branch we do not know comes in a fourth record with the branch `?`, which shows up only then.\n18. **A night without anything new has a report too.** Remember: a node that returns `[]` silences all that comes after it.\n19. **Each line knows its rows:** a `pairedItem` in each node that changes the number of them.\n\n**How to work:**\n\n1. Write only `check.js`, and four files that say `return $input.all();`. Then `node build.mjs`.\n2. `node check.mjs`, and read the first ✗. Build after each change: the checker begins with the question “is the file built?”.\n3. Then the price, then the report, and then the nights. Leave the memory for the end.\n4. In n8n: import `workflow.json`, and run it by hand. Are the numbers those of the room?\n5. Run it by hand a second time. Why were the orders counted again? (That is lesson three of day four.)\n\n**And at the end**, put two nodes that read your own sheet in the place of the two `sample-…` nodes, and a node that sends in the place of `Send the report`. Nothing in your code changes.'),
  data: `// ----- workflow.template.json (given) -----
{
  "id": "mokhaNightReport", "name": "Night report", "active": false,
  "settings": { "executionOrder": "v1", "timezone": "Asia/Riyadh" },
  "nodes": [
    {"id": "night-1", "name": "Every night", "type": "n8n-nodes-base.scheduleTrigger", "typeVersion": 1.2, "position": [0,0], "parameters": {"rule": {"interval": [{"field": "days", "triggerAtHour": 1}]}}},
    {"id": "night-2", "name": "Price list", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [220,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/sample-prices.js"}},
    {"id": "night-3", "name": "Orders of the last two weeks", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [440,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/sample-orders.js"}},
    {"id": "night-4", "name": "Check each order", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [660,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/check.js"}},
    {"id": "night-5", "name": "Add the price", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [880,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/price.js"}},
    {"id": "night-6", "name": "Keep only the new ones", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [1100,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/fresh.js"}},
    {"id": "night-7", "name": "Report for each branch", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [1320,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/report.js"}},
    {"id": "night-8", "name": "Send the report", "type": "n8n-nodes-base.noOp", "typeVersion": 1, "position": [1540,0], "parameters": {}},
    {"id": "night-9", "name": "Remember what was counted", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [1760,0], "parameters": {"mode": "runOnceForAllItems", "jsCode": "@file code/remember.js"}}
  ],
  "connections": {
    "Every night": {"main": [[{"node": "Price list", "type": "main", "index": 0}]]},
    "Price list": {"main": [[{"node": "Orders of the last two weeks", "type": "main", "index": 0}]]},
    "Orders of the last two weeks": {"main": [[{"node": "Check each order", "type": "main", "index": 0}]]},
    "Check each order": {"main": [[{"node": "Add the price", "type": "main", "index": 0}]]},
    "Add the price": {"main": [[{"node": "Keep only the new ones", "type": "main", "index": 0}]]},
    "Keep only the new ones": {"main": [[{"node": "Report for each branch", "type": "main", "index": 0}]]},
    "Report for each branch": {"main": [[{"node": "Send the report", "type": "main", "index": 0}]]},
    "Send the report": {"main": [[{"node": "Remember what was counted", "type": "main", "index": 0}]]}
  }
}

// ----- code/sample-prices.js (given) -----
// Price list, a sample. Later: a node that reads your own sheet
return [["HOUSE-250", "25"], ["YIRG-250", "30"], ["DECAF-250", "28"], ["DRIP-1", "4.50"], ["FILTER-100", "12.50"]].map(([sku, price]) => ({ json: { sku, price } }));

// ----- code/sample-orders.js (given) -----
// Orders of the last two weeks, a sample that moves along with the day. Later: a node that reads your own sheet
const HOUR = 3_600_000, DAY = 24 * HOUR;
const midnight = Math.floor(($now.toMillis() + 3 * HOUR) / DAY) * DAY - 3 * HOUR;          // the beginning of this day in Riyadh
const at = (daysAgo, hour) => new Date(midnight - daysAgo * DAY + hour * HOUR).toISOString();
return [
  ["MK-1041", "Olaya", "HOUSE-250", "2", at(1, 9)],
  ["mk-1042 ", "olaya", "drip-1", "10", at(1, 10)],
  ["MK-1043", "Malqa", "YIRG-250", "3 bags", at(1, 12)],
  ["MK-1044", "Airport", "LATTE-1", "1", at(1, 21)],
  ["MK-1020", "Airport", "DECAF-250", "4", at(4, 17)],
].map(([order, branch, sku, pieces, created]) => ({ json: { order, branch, sku, pieces, created } }));

// ----- check.mjs (given) -----
// node check.mjs: twenty-five checks of workflow.json. Each one plays one night or more in room.mjs, with orders and prices of its own. Nothing is sent, and n8n is not needed
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { runWorkflow } from "./room.mjs";

const DAY = 86_400_000, BRANCHES = ["Olaya", "Malqa", "Airport"], SHEET = "Orders of the last two weeks";
const load = () => JSON.parse(readFileSync("workflow.json", "utf8"));
const at = text => new Date(\`\${text}+03:00\`), utc = text => at(text).toISOString();       // a time on a clock in Riyadh
const PRICES = [["CUP", "4.35"], ["BEAN", "92"], ["BOX", "0.10"], [" jar ", "12.5"]].map(([sku, price]) => ({ sku, price }));
const NIGHT = at("2027-03-10T01:30:00");                                                  // in UTC it is still the 9th
const row = (order, more) => ({ order: \`MK-\${order}\`, branch: "Olaya", sku: "BEAN", pieces: "1", created: utc("2027-03-09T12:00:00"), ...more });

// one night: what the three branches are told. "sent" counts how often the report went out
async function night(rows, { now = NIGHT, memory = {}, prices = PRICES, send = "return $input.all();" } = {}) {
  const workflow = load(), node = workflow.nodes.find(one => one.name === "Send the report"), clock = new Date(now);
  Object.assign(node, { type: "n8n-nodes-base.code", parameters: { mode: "runOnceForAllItems", jsCode: send } });
  const past = await runWorkflow(workflow, { memory, now: clock, helpers: { move: time => clock.setTime(time) }, pinned: { "Price list": prices, [SHEET]: rows } });
  const items = past["Report for each branch"]?.items;
  if (!items) throw new Error("“Report for each branch” did not run");
  const report = items.map(item => item.json);
  return { items, report, past, memory, orders: report.reduce((sum, one) => sum + one.orders, 0), late: report.reduce((sum, one) => sum + one.late, 0), of: branch => report.find(one => one.branch === branch) ?? {}, problems: report.flatMap(one => one.problems) };
}
const fails = async work => { try { await work(); return null; } catch (error) { return error.message; } };
const same = (got, want, what) => (isDeepStrictEqual(got, want) ? "" : \`\${what} should be \${JSON.stringify(want)}, and is \${JSON.stringify(got)}\`);
const has = (text, part, what) => (String(text).includes(part) ? "" : \`\${what} should name “\${part}”: \${JSON.stringify(text)}\`);
const all = (...notes) => notes.flat().filter(Boolean)[0] ?? "";

const results = [];
async function check(title, test) {
  let why;
  try { why = await test(); } catch (error) { why = error.message; }
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("workflow.json is built from the files, and is up to date", () => {
  for (const file of ["build.mjs", "workflow.template.json", "workflow.json"]) if (!existsSync(file)) return \`there is no \${file}\`;
  const { status, stderr } = spawnSync(process.execPath, ["build.mjs", "--check"], { encoding: "utf8" });
  const nodes = load().nodes.filter(one => one.type === "n8n-nodes-base.code");
  return status !== 0 ? stderr.trim().split("\\n")[0] : all(nodes.map(one => (one.parameters.jsCode.startsWith("@file") ? \`\${one.name} has no code\` : "")));
});
await check("a good order: branch, pieces, total and VAT", async () => {
  const { report } = await night([row(1001, { pieces: "3" })]);
  return same(report[0], { day: "2027-03-09", branch: "Olaya", orders: 1, late: 0, pieces: 3, total: 276, vat: 36, problems: [] }, "the record of Olaya");
});
await check("all three branches, always, in the same order", async () => {
  const { report } = await night([row(1001, { branch: "Airport" })]);
  return all(same(report.map(one => one.branch), BRANCHES, "the list of branches"), same(report[1], { day: "2027-03-09", branch: "Malqa", orders: 0, late: 0, pieces: 0, total: 0, vat: 0, problems: [] }, "a branch without orders"));
});
await check("spaces and small letters do no harm, and pieces may be a number", async () => {
  const { of, problems } = await night([row(1001, { order: " mk-1001 ", branch: "MALQA ", sku: " bean", pieces: 2 }), row(1002, { branch: "malqa", sku: "Jar", pieces: " 2 " })]);
  return all(same(problems, [], "the problems"), same(of("Malqa").orders, 2, "the orders of Malqa"), same(of("Malqa").total, 209, "the total of Malqa"));
});
await check("money is exact to the halala", async () => {
  const { of, past } = await night([row(1001, { sku: "BOX" }), row(1002, { sku: "BOX", pieces: "2" }), row(1003, { sku: "CUP" }), row(1004, { branch: "Malqa", sku: "CUP", pieces: "3" })]);
  return all(same(of("Olaya").total, 4.65, "0.10 + 0.20 + 4.35"), same([of("Malqa").total, of("Malqa").vat], [13.05, 1.7], "3 × 4.35: total and VAT"), same(past["Add the price"].items.map(item => item.json.vat), [0.01, 0.03, 0.57, 1.7], "the VAT of each row after “Add the price”"));
});
await check("VAT is rounded for each order, and then added up", async () => same((await night([1001, 1002, 1003, 1004].map(order => row(order, { sku: "BOX", pieces: "1" })))).of("Olaya").vat, 0.04, "four orders of 0.10 with 0.01 of VAT each"));
await check("a bad row is named with all that is wrong in it", async () => {
  const { of, orders } = await night([row(1001), row(1002), { order: "MK-77", branch: "malqa", sku: " ", pieces: "many", created: "yesterday" }]);
  const [problem] = of("Malqa").problems ?? [];
  return all(same(orders, 2, "the good orders"), ...["row 4", "MK-77", "sku", "“many”", "“yesterday”"].map(part => has(problem, part, "the problem in Malqa")));
});
await check("an order number is MK- and four digits", async () => {
  for (const order of ["MK-77", "1002", "MK-10022", "MK 1002", "XMK-1002", ""]) { const { orders, problems } = await night([row(1001), row(1002, { order })]); if (orders !== 1 || problems.length !== 1) return \`“\${order}” was counted\`; }
  return "";
});
await check("pieces: a whole number from 1 to 50", async () => {
  for (const pieces of ["0", "51", "2.5", "-3", "1e1", "0x10", "3 bags", "", null, "\\u0663"]) { const { orders, problems } = await night([row(1001), row(1002, { pieces })]); if (orders !== 1 || problems.length !== 1) return \`\${JSON.stringify(pieces)} was counted\`; }
  return same((await night([row(1001, { pieces: "50" }), row(1002, { pieces: "1" })])).orders, 2, "50 pieces and 1 piece: the orders");
});
await check("created: a real time with its zone, and not in the future", async () => {
  for (const created of ["2027-03-09T12:00:00", "2027-03-09", "2027-02-30T12:00:00Z", "09/03/2027 12:00", "1773133200000", utc("2027-03-10T01:30:01")]) { const { orders, problems } = await night([row(1001), row(1002, { created })]); if (orders !== 1 || problems.length !== 1) return \`“\${created}” is not a problem\`; }
  return same((await night([row(1001, { created: "2027-03-09T12:00:00+03:00" }), row(1002, { created: "2027-03-09T12:00Z" })])).orders, 2, "two good ways to write a time: the orders");
});
await check("the same number twice in the sheet: the first good one counts", async () => {
  const twice = await night([row(1001), row(1001, { pieces: "5", branch: "Malqa" })]), bad = await night([row(1001, { pieces: "x" }), row(1001, { pieces: "5" })]);
  return all(same(twice.of("Olaya").total, 92, "the total of Olaya"), same(twice.of("Malqa").orders, 0, "the orders of Malqa"), has(twice.of("Malqa").problems[0], "MK-1001", "the problem"), same(bad.of("Olaya").total, 460, "a bad row and then a good one: the total"));
});
await check("a branch that we do not know is told at the end, as “?”", async () => {
  const { report, of } = await night([row(1001), row(1002, { branch: "Jeddah" })]);
  return all(same(report.map(one => one.branch), [...BRANCHES, "?"], "the list of branches"), has(of("?").problems?.[0], "Jeddah", "the problem"), same(of("?").orders, 0, "its orders"));
});
await check("no price for it: a problem of its branch, and not a zero", async () => {
  const { of } = await night([row(1001, { branch: "Airport" }), row(1002, { branch: "Airport", sku: "TEAPOT" }), row(1003)]);
  return all(same([of("Airport").orders, of("Airport").total], [1, 92], "orders and total of Airport"), has(of("Airport").problems[0], "MK-1002", "the problem"), has(of("Airport").problems[0], "TEAPOT", "the problem"));
});
await check("more than half of the rows are bad: everything stops, and says why", async () => {
  const bad = order => row(order, { branch: undefined }), message = await fails(() => night([row(1001), bad(1002), bad(1003)]));
  return message === null ? "it went on" : all(has(message, "2 of 3", "the message"), has(message, "MK-1002", "the message"), same((await night([row(1001), bad(1002)])).orders, 1, "just half are bad: the orders"));
});
await check("a price list with a mistake stops the night, and the item is named", async () => {
  for (const [prices, name] of [[[...PRICES, { sku: "LID", price: "free" }], "LID"], [[...PRICES, { sku: "lid", price: "" }], "LID"], [[...PRICES, { sku: "cup", price: "5" }], "CUP"]]) { const message = await fails(() => night([row(1001)], { prices })); if (!message?.includes(name)) return \`the message should name \${name}: \${message ?? "nobody said anything"}\`; }
  return "";
});
await check("yesterday begins and ends at midnight in Riyadh", async () => {
  const rows = [row(1001, { created: utc("2027-03-09T00:00:00") }), row(1002, { created: utc("2027-03-09T23:59:59.999") }), row(1003, { created: utc("2027-03-10T00:00:00") }), row(1004, { created: utc("2027-03-08T23:59:59.999") })];
  const { orders, report, memory } = await night(rows), next = await night(rows, { memory, now: +NIGHT + DAY });
  return all(same(report[0].day, "2027-03-09", "the day of the report"), same(orders, 2, "the orders of the 9th"), same([next.orders, next.late], [1, 0], "the next night: orders and late"));
});
await check("an order is counted in one night only", async () => {
  const memory = {}, rows = [row(1001), row(1002)], first = await night(rows, { memory }), again = await night(rows, { memory }), next = await night([row(1002)], { memory, now: +NIGHT + DAY }), back = await night(rows, { memory, now: +NIGHT + 2 * DAY });
  return all(same([first.orders, again.orders, next.orders], [2, 0, 0], "the same rows, run twice in a night and once in the next: the orders"), same(back.orders, 0, "a row was gone from the sheet for one night, and came back: the orders"));
});
await check("an order that came late into the sheet is not lost", async () => {
  const memory = {}; await night([row(1001)], { memory });
  const { orders, late, of } = await night([row(1001), row(1002, { branch: "Malqa" }), row(1003, { created: utc("2027-03-10T09:00:00") })], { memory, now: +NIGHT + DAY });
  const old = await night([row(1004, { created: utc("2027-02-12T12:00:00") })], { memory, now: +NIGHT + DAY });
  return all(same([orders, late], [2, 1], "orders and late"), same(of("Malqa").late, 1, "the late ones of Malqa"), same([old.orders, old.late], [1, 1], "one that is 27 days late: orders and late"));
});
await check("the first night takes only yesterday, and learns the rest", async () => {
  const memory = {}, rows = [row(1001), row(1002, { created: utc("2027-03-05T12:00:00") })], first = await night(rows, { memory }), next = await night(rows, { memory, now: +NIGHT + DAY });
  return same([first.orders, next.orders], [1, 0], "the orders of the first night and of the second");
});
await check("a bad row comes back each night, and counts once it is repaired", async () => {
  const memory = {}, bad = row(1002, { pieces: "x" }), noPrice = row(1003, { sku: "NEW" }); await night([row(1001), row(1004), bad, noPrice], { memory });
  const second = await night([row(1001), row(1004), bad, noPrice], { memory, now: +NIGHT + DAY }), third = await night([row(1001), row(1002), noPrice], { memory, now: +NIGHT + 2 * DAY, prices: [...PRICES, { sku: "NEW", price: "10" }] });
  return all(same([second.orders, second.problems.length], [0, 2], "the second night: orders and problems"), same([third.orders, third.late, third.problems.length], [2, 2, 0], "both are repaired: orders, late and problems"));
});
await check("the report did not go out: tomorrow the orders are still there", async () => {
  const memory = {}; await night([row(1009, { created: utc("2027-03-08T12:00:00") })], { memory, now: +NIGHT - DAY }); const message = await fails(() => night([row(1001)], { memory, send: "throw new Error('no internet');" }));
  return message === null ? "the night did not fail" : same((await night([row(1001)], { memory, now: +NIGHT + DAY })).orders, 1, "the orders of the next night");
});
await check("midnight passes while the report is being sent", async () => {
  const memory = {}, rows = [row(1001, { created: utc("2027-03-08T12:00:00") }), row(1002, { created: utc("2027-03-09T12:00:00") })];
  await night(rows, { memory, now: at("2027-03-09T23:59:50"), send: \`helpers.move(\${+at("2027-03-10T00:00:10")}); return $input.all();\` });
  return same((await night(rows, { memory })).orders, 1, "the order of the 9th, one night later: the orders");
});
await check("the memory stays small, and forgets nothing that could come back", async () => {
  const memory = {}, old = row(1001, { created: utc("2027-02-12T12:00:00") }), older = row(1002, { created: utc("2027-02-07T12:00:00") }); await night([old], { memory, now: at("2027-02-13T01:30:00") });
  const before = JSON.stringify(memory.global).includes("MK-1001"), now = await night([old, older], { memory }), next = await night([old, older], { memory, now: +NIGHT + DAY }), later = await night([row(1005)], { memory, now: +NIGHT + 20 * DAY });
  return all(before ? "" : "MK-1001 is not in the memory after its night", same([now.orders, next.orders], [0, 0], "one was counted 25 days ago, and one is older than 30 days: the orders of two nights"), JSON.stringify(later.memory.global).includes("MK-1001") ? "MK-1001 is still in the memory after 45 days" : "");
});
await check("a night without anything new still has a report", async () => {
  const memory = {}, rows = [row(1001)]; await night(rows, { memory }); const size = JSON.stringify(memory.global).length, { report, past } = await night(rows, { memory, now: +NIGHT + DAY });
  return all(same(report.map(one => [one.day, one.branch, one.orders, one.problems.length]), BRANCHES.map(one => ["2027-03-10", one, 0, 0]), "day, branch, orders and problems"), past["Send the report"] ? "" : "it was not sent", same(JSON.stringify(memory.global).length, size, "the size of the memory"));
});
await check("each line of the report knows its rows", async () => {
  const { items, past } = await night([row(1000, { created: utc("2027-03-10T00:20:00") }), row(1001), row(1002, { branch: "Malqa" }), row(1003, { created: utc("2027-03-10T00:30:00") }), row(1004, { pieces: "x" })]);
  const back = (item, name) => [item?.pairedItem ?? []].flat().map(link => past[name].items[link.item ?? link]);
  const numbers = items.map(item => back(item, "Keep only the new ones").flatMap(one => back(one, "Add the price")).map(one => one?.json.order));
  return same(numbers, [["MK-1001", "MK-1004"], ["MK-1002"], []], "the rows behind Olaya, Malqa and Airport");
});

console.log(\`\\n\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `25 of 25`.', '`node check.mjs` says `25 of 25`.'),
    B('لا دالة منسوخة في عقدتين: المشترك كله في `lib/`.', 'No function stands in two nodes: all that is shared is in `lib/`.'),
    B('أول أسطر كل عقدة تقول ما يدخل وما يخرج، ومن يقرأ الذاكرة ومن يكتب فيها.', 'The first lines of each node say what goes in and what comes out, and who reads the memory and who writes into it.'),
    B('استوردت الـworkflow إلى n8n، وشغّلته، وأعطى أرقام الغرفة نفسها.', 'You imported the workflow into n8n and ran it, and it gave the same numbers as the room.'),
    B('غيّرت قاعدة واحدة، مثل 50 قطعة إلى 60، في ملف واحد، وبنيت، ورأيت في Git ما تغيّر.', 'You changed one rule, such as 50 pieces to 60, in one file, built it, and saw in Git what changed.'),
    B('كسرت `Send the report` بيدك في الغرفة، وعرفت مسبقاً ما سيقوله تقرير الليلة القادمة.', 'You broke `Send the report` by hand in the room, and knew before it ran what the report of the next night would say.'),
    B('تستطيع أن تقول لهدى، بلا كود، متى يُحسب طلب كُتب متأخراً ثلاثة أيام.', 'You can tell Huda, without any code, when an order counts that was written down three days late.')
  ],
  solution: B('خمس عقد قصيرة وملفان مشتركان: `money.js` يعرف الهللة، و`days.js` يعرف الرياض. ولا عقدة تعرف ما في الأخرى، إلا بالاسم.\n\n**ستة قرارات تستحق النظر:**\n\n1. **`problem` خانة، وليست مخرجاً ثانياً.** المخرج الثاني يفصل الصفوف، لكنه يجعل التقرير من طريقين، وحين تفشل كل الصفوف لا يعمل الطريق الأول أبداً: ليلة صامتة. أما هنا فطريق واحد يصل دائماً إلى النهاية.\n2. **القراءة في عقدة، والكتابة في أخرى.** ‏`fresh.js` تقرأ الذاكرة فقط. و`remember.js` تكتب فيها، ومكانها **بعد** الإرسال. فإن انقطع شيء قبلها، بقيت الذاكرة كما كانت.\n3. **السعر قبل الذاكرة.** لو سألنا «هل هو جديد؟» أولاً وكتبنا الجواب، لصار طلب بلا سعر «معروفاً»، ولم يُحسب أبداً حين يُضاف سعره غداً.\n4. **‏`remember.js` تأخذ كل صف صحيح، لا الجديد فقط.** هكذا تتعلم أول ليلة الطلبات القديمة التي لم تحسبها.\n5. **واليوم تأخذه من التقرير، لا من الساعة.** بدأ العمل في 23:59:50 وانتهى بعد منتصف الليل؟ ساعة العقدة الأخيرة تقول يوماً آخر، فتضع علامة على طلبات لم يرها أحد.\n6. **`{ nothing: true }`.** سجل واحد فارغ يكفي كي يصل التقرير بأصفاره. ومن لا يصله تقرير يعرف أن شيئاً تعطل، لا أن الليلة كانت هادئة.\n\n**وما لا يفعله:** إن كان الجدول نفسه فارغاً فلا يعمل شيء بعده: شغّل خيار Always Output Data في عقدة القراءة، وسترى أن `check.js` ترمي. وإن أُرسل التقرير ثم انقطع كل شيء قبل الذاكرة، وصل مرتين: اخترنا هذا الخطأ لأنه أهون. وتشغيلان في اللحظة نفسها يقرآن الذاكرة نفسها. ولا يعرف طلباً غيّر الفرع سعره أو عدده بعد أن حُسب.',
        'Five short nodes and two shared files: `money.js` knows halalas, and `days.js` knows Riyadh. No node knows what is inside another one, apart from its name.\n\n**Six decisions are worth a look:**\n\n1. **`problem` is a field, and not a second output.** A second output takes the rows apart, but then the report comes from two ways, and when all rows fail the first way never runs: a silent night. Here there is one way, and it always gets to the end.\n2. **One node reads, and another writes.** `fresh.js` only reads the memory. `remember.js` writes into it, and it stands **after** the sending. If anything breaks off before it, the memory stays as it was.\n3. **The price comes before the memory.** If we asked “is it new?” first and wrote the answer down, an order without a price would be “known”, and would never count when its price is added tomorrow.\n4. **`remember.js` takes every good row, and not only the new ones.** That is how the first night learns the old orders that it did not count.\n5. **And it takes the day from the report, and not from the clock.** The work began at 23:59:50 and ended after midnight? Then the clock of the last node says another day, and it would mark orders that nobody has seen.\n6. **`{ nothing: true }`.** One empty record is enough for the report to arrive with its zeros. And whoever gets no report knows that something broke, and not that it was a quiet night.\n\n**And what it does not do:** if the sheet itself is empty, nothing runs after it: turn on the option Always Output Data in the node that reads, and you will see `check.js` throw. If the report was sent and everything broke off before the memory, it comes twice: we chose this mistake because it is the smaller one. Two runs at the same moment read the same memory. And it does not notice when a branch changes the pieces of an order that was counted already.'),
  solutionCode: `// ----- lib/money.js -----
// money: in halalas inside, in SAR outside. The prices have the VAT of 15% in them
function halalas(text) {
  if (!/^\\d+(\\.\\d{1,2})?$/.test(String(text).trim())) throw new Error(\`“\${text}” is not a price\`);
  return Math.round(Number(text) * 100);
}
function vatIn(amount) {
  return Math.round(amount * 15 / 115);
}

// ----- lib/days.js -----
// days: the clock in Riyadh never changes, and is always three hours ahead of UTC
function dayOf(time) {
  return new Date(time + 3 * 3_600_000).toISOString().slice(0, 10);
}
function startOf(day) {
  return Date.parse(\`\${day}T00:00:00+03:00\`);
}
function timeOf(text) {                                                  // a time with its zone, or NaN
  const [, day] = text.match(/^(\\d{4}-\\d\\d-\\d\\d)T\\d\\d:\\d\\d(?::\\d\\d(?:\\.\\d+)?)?(?:Z|[+-]\\d\\d:\\d\\d)$/) ?? [];
  const midnight = new Date(\`\${day}T00:00:00Z\`);
  const isReal = !Number.isNaN(midnight.getTime()) && midnight.toISOString().startsWith(day);
  return isReal ? Date.parse(text) : NaN;
}

// ----- code/check.js -----
// Check each order, mode: Run Once for All Items
// In:  the rows of the sheet { order, branch, sku, pieces, created }
// Out: the same rows, cleaned. A bad row stays as it was, and gets a problem. Its branch is "?" if we do not know it
// @use days

const BRANCHES = ["Olaya", "Malqa", "Airport"], MOST = 50, LIMIT = 0.5;
const now = $now.toMillis(), numbers = new Set();

const rows = $input.all().map((item, i) => {
  const text = name => String(item.json[name] ?? "").trim();
  const order = text("order").toUpperCase(), sku = text("sku").toUpperCase(), created = timeOf(text("created"));
  const branch = BRANCHES.find(one => one.toLowerCase() === text("branch").toLowerCase());
  const pieces = /^\\d+$/.test(text("pieces")) ? Number(text("pieces")) : 0;

  const faults = [];
  if (!/^MK-\\d{4}$/.test(order)) faults.push(\`order is “\${text("order")}”\`);
  else if (numbers.has(order)) faults.push("this order is in the sheet twice");
  if (!branch) faults.push(\`branch is “\${text("branch")}”\`);
  if (!sku) faults.push("sku is empty");
  if (pieces < 1 || pieces > MOST) faults.push(\`pieces is “\${text("pieces")}”, and not 1 to \${MOST}\`);
  if (Number.isNaN(created)) faults.push(\`created is “\${text("created")}”, and not a time with its zone\`);
  else if (created > now) faults.push(\`created is “\${text("created")}”, and that is still to come\`);

  if (faults.length > 0) return { ...item, json: { ...item.json, branch: branch ?? "?", problem: \`row \${i + 2} (\${text("order") || "no number"}): \${faults.join("; ")}\` } };
  numbers.add(order);
  return { ...item, json: { ...item.json, order, branch, sku, pieces, created: new Date(created).toISOString() } };
});

const bad = rows.filter(item => item.json.problem);                      // one bad row is a mistake. Most of them bad? Then the sheet has changed
if (bad.length > rows.length * LIMIT) throw new Error(\`\${bad.length} of \${rows.length} rows are bad. The first: \${bad[0].json.problem}\`);
return rows;

// ----- code/price.js -----
// Add the price, mode: Run Once for All Items
// In:  checked rows. And from “Price list”: { sku, price }, the price of one piece in SAR
// Out: the same rows with total and vat in SAR. Without a price: a problem
// @use money

const prices = new Map();
for (const { json: { sku, price } } of $("Price list").all()) {
  const key = String(sku).trim().toUpperCase();
  if (prices.has(key)) throw new Error(\`Price list: \${key} is there twice\`);
  try { prices.set(key, halalas(price)); } catch (error) { throw new Error(\`Price list, \${key}: \${error.message}\`); }
}

return $input.all().map(item => {
  const { order, sku, pieces, problem } = item.json;
  if (problem) return item;
  if (!prices.has(sku)) return { ...item, json: { ...item.json, problem: \`\${order}: there is no price for “\${sku}”\` } };
  const total = prices.get(sku) * pieces;
  return { ...item, json: { ...item.json, total: total / 100, vat: vatIn(total) / 100 } };
});

// ----- code/fresh.js -----
// Keep only the new ones, mode: Run Once for All Items
// In:     rows with a total, or with a problem
// Out:    what belongs in the report of this night, with late: true if it is older than yesterday. Nothing at all? One row { nothing: true }, so that the night goes on
// Memory: counted, a list of [order, created]. This node only reads it. “Remember what was counted” writes it, after the report has gone out
// @use days

const DAY = 86_400_000, DAYS_KEPT = 30;
const today = startOf(dayOf($now.toMillis())), yesterday = today - DAY, oldest = today - DAYS_KEPT * DAY;
const { counted } = $getWorkflowStaticData("global");
const before = new Map(counted), from = counted ? oldest : yesterday;    // the first night has no memory: it takes only yesterday

const rows = $input.all().filter(({ json }) => {
  if (json.problem) return true;                                         // it comes back each night, until somebody repairs it
  const created = Date.parse(json.created);
  return created >= from && created < today && !before.has(json.order);
}).map(item => (item.json.problem ? item : { ...item, json: { ...item.json, late: Date.parse(item.json.created) < yesterday } }));

return rows.length > 0 ? rows : [{ json: { nothing: true } }];

// ----- code/report.js -----
// Report for each branch, mode: Run Once for All Items
// In:  the rows of this night
// Out: one record for each branch { day, branch, orders, late, pieces, total, vat, problems }, also for a branch without orders. "?" only if it has problems
// @use days

const BRANCHES = ["Olaya", "Malqa", "Airport"];
const day = dayOf($now.toMillis() - 86_400_000);
const rows = $input.all().map((item, i) => ({ ...item.json, i })).filter(row => !row.nothing);

const report = [...BRANCHES, "?"].map(branch => {
  const own = rows.filter(row => row.branch === branch), good = own.filter(row => !row.problem);
  const sum = field => good.reduce((all, row) => all + Math.round(row[field] * 100), 0) / 100;
  return {
    json: { day, branch, orders: good.length, late: good.filter(row => row.late).length, pieces: sum("pieces"), total: sum("total"), vat: sum("vat"), problems: own.filter(row => row.problem).map(row => row.problem) },
    pairedItem: own.map(row => ({ item: row.i })),
  };
}).filter(({ json }) => json.branch !== "?" || json.problems.length > 0);

const told = report.reduce((all, { json }) => all + json.orders + json.problems.length, 0);
if (told !== rows.length) throw new Error(\`\${rows.length} rows came in, and the report tells of \${told}\`);
return report;

// ----- code/remember.js -----
// Remember what was counted, mode: Run Once for All Items. It stands after the report was sent: if that fails, the same orders come again tomorrow
// In:     anything. The rows come from “Add the price”, and the day from “Report for each branch”
// Out:    one record { remembered }
// Memory: counted, a list of [order, created], for 30 days
// @use days

const DAY = 86_400_000, DAYS_KEPT = 30;
const today = startOf($("Report for each branch").first().json.day) + DAY;   // the day of the report, and not of the clock: midnight may have passed
const memory = $getWorkflowStaticData("global"), counted = new Map(memory.counted);

for (const { json } of $("Add the price").all()) if (!json.problem && Date.parse(json.created) < today) counted.set(json.order, json.created);
memory.counted = [...counted].filter(([, created]) => Date.parse(created) >= today - DAYS_KEPT * DAY);

return [{ json: { remembered: memory.counted.length } }];`,
  pitfalls: [
    B('تكتب في الذاكرة في العقدة التي تفحصها. فشل الإرسال بعدها، وصارت طلبات الليلة «قديمة» إلى الأبد.', 'Writing into the memory in the node that checks it. The sending after it failed, and the orders of that night were “old” for ever.'),
    B('تصلح الكود داخل n8n بسرعة في الليل. وفي الصباح يبني أحدهم من الملفات، فيعود الخطأ.', 'Repairing the code quickly inside n8n at night. In the morning somebody builds from the files, and the mistake is back.'),
    B('تبني ولا تعيد البناء: الفحص يقرأ `workflow.json`، وأنت تنظر إلى `code/check.js`.', 'Changing a file without building again: the checker reads `workflow.json`, while you look at `code/check.js`.'),
    B('تسقط الصف السيئ بـ`filter`. العدد أقل بواحد، ولا أحد يسأل عنه حتى يتصل الزبون.', 'Dropping a bad row with a `filter`. The number is one too small, and nobody asks until the customer calls.'),
    B('تجمع أرقاماً مثل 0.1 و0.2، فيظهر في التقرير `4.6499999999999995`. اجمع هللات.', 'Adding numbers such as 0.1 and 0.2, so that the report says `4.6499999999999995`. Add up halalas.'),
    B('تجرّب الذاكرة من المحرر وتقول إنها لا تعمل. التشغيل اليدوي لا يحفظها. جرّب في الغرفة، أو فعّل الجدول.', 'Trying the memory in the editor and saying that it does not work. A run by hand does not store it. Try it in the room, or turn the schedule on.')
  ],
  test: [
    Q(B('ما الذي يجب أن تعيده عقدة Code في وضع All Items؟', 'What must a Code node return in the mode All Items?'), [
      B('قائمة سجلات، كل منها `{ json: {…} }`', 'a list of records, each a `{ json: {…} }`'),
      B('نص JSON من `JSON.stringify`', 'a JSON text from `JSON.stringify`'),
      B('القائمة الأولى من `$input.first()`', 'the first list from `$input.first()`'),
      B('لا شيء: يكفي أن تغيّر `$input`، فيأخذه n8n كما هو', 'nothing: n8n takes `$input` as it was changed')
    ], B('هذا شكل الـitems في كل n8n، ومعه `binary` و`pairedItem` إن وُجدا.', 'This is the form of items all over n8n, with a `binary` and a `pairedItem` if there are any.')),
    Q(B('في وضع Each Item نسيت `return` لصف واحد. ماذا يحدث؟', 'In the mode Each Item you forgot the `return` for one row. What happens?'), [
      B('يختفي الصف بلا أي رسالة', 'the row is gone, without any message'),
      B('يتوقف الـworkflow بخطأ واضح', 'the workflow stops with a clear error'),
      B('يخرج الصف كما دخل', 'the row goes out as it came in'),
      B('يخرج سجل فارغ مكانه', 'an empty record goes out in its place')
    ], B('وهذا أخطر من خطأ: العدد أقل ولا أحد يعرف. عُدّ ما دخل وما خرج.', 'That is worse than an error: there are fewer, and nobody knows. Count what came in and what went out.')),
    Q(B('عشرون ألف صف، وعمل صغير على كل منها. أي وضع؟', 'Twenty thousand rows, and a small piece of work on each. Which mode?'), [
      B('‏All Items، وهو أسرع بكثير', 'All Items, which is far faster'),
      B('Each Item، لأن كل صف وحده', 'Each Item, for each row is on its own'),
      B('لا فرق بينهما في السرعة', 'there is no difference in speed'),
      B('Each Item، ومعه `await` في أوله', 'Each Item, with an `await` at the top')
    ], B('قسنا على عشرين ألف صف: 0.7 ثانية مقابل 16.6 ثانية.', 'With twenty thousand rows we measured 0.7 seconds against 16.6 seconds.')),
    Q(B('أي من هذه موجود في عقدة Code؟', 'Which of these is there in a Code node?'), [
      '`DateTime`',
      '`fetch`',
      '`process.env`',
      '`structuredClone`'
    ], B('الغرفة فيها Luxon جاهزة، وليس فيها أكثر ما في Node والمتصفح.', 'The room has Luxon ready, and it has not most of what Node and the browser have.')),
    Q(B('كتبت `items.map(async item => …)` ثم `return` مباشرة. ماذا يخرج؟', 'You wrote `items.map(async item => …)` and returned it at once. What comes out?'), [
      B('سجلات فارغة: لم ينتظر أحد', 'empty records: nobody waited'),
      B('النتائج كلها بالترتيب الصحيح', 'all results, in the right order'),
      B('خطأ: لا يجوز `async` داخل `map`', 'an error: `async` is not allowed inside a `map`'),
      B('النتيجة الأولى وحدها', 'only the first result')
    ], B('الوعد يسافر كنص JSON فيصير `{}`. اكتب `await Promise.all(…)`.', 'A promise travels as JSON text and becomes `{}`. Write `await Promise.all(…)`.')),
    T(B('هذا ما يحدث بين عقدتين. ماذا يُطبع؟\n\n```js\nconst travel = value => JSON.parse(JSON.stringify(value));\nconsole.log(JSON.stringify(travel({ a: NaN, b: undefined, c: new Map([[1, 2]]) })));\n```', 'This is what happens between two nodes. What is printed?\n\n```js\nconst travel = value => JSON.parse(JSON.stringify(value));\nconsole.log(JSON.stringify(travel({ a: NaN, b: undefined, c: new Map([[1, 2]]) })));\n```'), ['{"a":null,"c":{}}'], B('‏`NaN` صارت `null`، و`undefined` اختفت، والـ`Map` فرغت.', 'The `NaN` became `null`, the `undefined` is gone, and the `Map` is empty.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst row = {}, list = [];\nfor (const n of [1, 2, 3]) { row.n = n; list.push({ json: row }); }\nconsole.log(list.map(item => item.json.n).join(" "));\n```', 'What is printed?\n\n```js\nconst row = {}, list = [];\nfor (const n of [1, 2, 3]) { row.n = n; list.push({ json: row }); }\nconsole.log(list.map(item => item.json.n).join(" "));\n```'), ['3 3 3'], B('سجل واحد دُفع ثلاث مرات. اصنع سجلاً جديداً داخل الحلقة.', 'One record was pushed three times. Make a new record inside the loop.'), {}),
    Q(B('أي رسالة خطأ تنفع من يستيقظ في الليل؟', 'Which error message helps somebody who is woken up at night?'), [
      '`row 4 (MK-1044): price is “4,50”`',
      '`Cannot read properties of undefined`',
      B('‏`حدث خطأ، حاول مرة أخرى`', '`Something went wrong, try again`'),
      '`Error 500 in node Code3 [line 4]`'
    ], B('تقول أين، وأي طلب، وبأي قيمة. فيبدأ الإصلاح لا البحث.', 'It says where, which order and with which value. So the repair begins, and not a search.')),
    Q(B('عقدة ترجع `{ json: { ...item.json, total } }`. ماذا ضاع؟', 'A node returns `{ json: { ...item.json, total } }`. What got lost?'), [
      B('الملف المرفق في `binary`', 'the attached file in `binary`'),
      B('كل الخانات القديمة في `json`', 'all old fields in the `json`'),
      B('ترتيب الصفوف', 'the order of the rows'),
      B('لا شيء مهم', 'nothing of importance')
    ], B('اكتب `{ ...item, json: {…} }` فيبقى كل ما كان بجانب `json`.', 'Write `{ ...item, json: {…} }`, and all that stood next to the `json` stays.')),
    Q(B('لماذا نضع كود العقد في ملفات؟', 'Why do we put the code of the nodes into files?'), [
      B('لنجرّبه ونرى ما تغيّر فيه', 'to test it, and to see what changed'),
      B('n8n يشغّل الملفات أسرع من العقد', 'n8n runs files faster than nodes'),
      B('عقدة Code لا تقبل أكثر من مئة سطر', 'a Code node takes no more than a hundred lines'),
      B('الملفات لا تحتاج إلى `return`', 'files do not need a `return`')
    ], B('في العقدة هو نص واحد طويل داخل JSON، لا يُبحث فيه ولا يُختبر.', 'In the node it is one long text inside a JSON, which you can neither search nor test.')),
    Q(B('ماذا لا تستطيع غرفة `room.mjs` أن تخبرك به؟', 'What can the room in `room.mjs` not tell you?'), [
      B('هل غيّرت الخدمة الحقيقية جوابها', 'whether the real service changed its answer'),
      B('هل تعيد العقدة شكلاً خاطئاً', 'whether the node returns a wrong form'),
      B('في أي سطر رمت العقدة خطأ', 'in which line the node threw an error'),
      B('هل يضيع صف بلا خبر في وضع Each Item', 'whether a row gets lost without a word in Each Item')
    ], B('الأجوبة فيها كتبتها أنت. لذلك جرّب مرة في n8n قبل النشر.', 'You wrote the answers in it yourself. So try it once in n8n before it goes live.')),
    Q(B('عدّل سامي عقدة داخل n8n، ثم بنيت أنت من الملفات واستوردت. ماذا بقي؟', 'Sami changed a node inside n8n, and then you built from the files and imported. What is left?'), [
      B('كودك، وتعديل سامي ضاع', 'your code, and the change that Sami made is lost'),
      B('تعديل سامي، وكودك ضاع', 'the change that Sami made, and your code is lost'),
      B('الاثنان، فـn8n يدمجهما', 'both, for n8n puts them together'),
      B('لا شيء: n8n يرفض الاستيراد', 'nothing: n8n refuses the import')
    ], B('الاستيراد يبدّل الـworkflow كله. صدّر وقارن قبل أن تستورد.', 'An import replaces the whole workflow. Export and compare before you import.')),
    Q(B('بعد استيراد workflow يحمل الرقم نفسه، ما الذي تفعله؟', 'You imported a workflow with the same id. What do you have to do after that?'), [
      B('أفعّله من جديد', 'turn it on again'),
      B('أمسح ذاكرته، فقد تضاعفت', 'clear its memory, for it is there twice'),
      B('أحذف النسخة القديمة بيدي', 'delete the old copy by hand'),
      B('أعيد كتابة أسرار Credentials', 'write the secrets in Credentials again')
    ], B('الاستيراد يوقفه: رأينا الرسالة Deactivating workflow. من ينسى هذا ليس عنده تقرير الليلة.', 'The import turns it off: we saw the message Deactivating workflow. Whoever forgets this has no report tonight.')),
    Q(B('ما الذي لا يجوز أن يكتبه برنامج البناء في `workflow.json`؟', 'What must the build program not write into `workflow.json`?'), [
      B('وقت البناء', 'the time of the build'),
      B('كود العقد من `code/`', 'the code of the nodes from `code/`'),
      B('أسماء العقد من القالب', 'the names of the nodes from the template'),
      B('الدوال من `lib/`', 'the functions from `lib/`')
    ], B('البناء من الملفات نفسها يجب أن يعطي الملف نفسه، وإلا ظهر تغيير كل مرة.', 'A build from the same files has to give the same file, or there is a change every time.')),
    Q(B('عقدة رتّبت مئة صف وأعادت سجلات جديدة بلا `pairedItem`. ماذا يفعل n8n؟', 'A node sorted a hundred rows and returned new records without a `pairedItem`. What does n8n do?'), [
      B('يربطها بالمكان، بصمت', 'it links them by place, silently'),
      B('يرمي خطأ عند أول صف', 'it throws an error at the first row'),
      B('يبحث عن الصف بالقيم نفسها', 'it looks for the row with the same values'),
      B('يربطها كلها بالصف الأول', 'it links all of them to the first row')
    ], B('العدد نفسه يكفي ليخمّن. بعد الترتيب اكتب `pairedItem`، أو أعد الـitem نفسه.', 'The same number is enough for a guess. After sorting, write a `pairedItem`, or return the item itself.')),
    Q(B('في وضع All Items كتبت `$(\'Orders\').item`. ماذا تأخذ؟', 'In the mode All Items you wrote `$(\'Orders\').item`. What do you get?'), [
      B('الصف الأول دائماً', 'always the first row'),
      B('الصف الموافق لكل صف', 'the row that belongs to each row'),
      B('قائمة كل الصفوف', 'a list of all rows'),
      B('آخر صف عملت عليه العقدة', 'the last row that the node worked on')
    ], B('لا يوجد «صف حالي» هنا. استعمل `itemMatching(i)`، أو مفتاحاً.', 'There is no “row of now” here. Use `itemMatching(i)`, or a key.')),
    Q(B('طلب فيه ثلاثة أصناف، وتريد صفاً لكل صنف. ما `pairedItem` لكل واحد؟', 'An order has three items, and you want a row for each. What is the `pairedItem` of each?'), [
      B('رقم الطلب الذي جاء منه', 'the number of its order row'),
      B('رقمه هو في القائمة الجديدة', 'its own number in the new list'),
      B('قائمة بأرقام الصفوف الثلاثة', 'a list with the numbers of all three'),
      B('لا يُكتب، فـn8n يعرف', 'none, for n8n knows it')
    ], B('الثلاثة تعود إلى الصف نفسه، فتكتب الرقم نفسه ثلاث مرات.', 'All three go back to the same row, so you write the same number three times.')),
    T(B('ماذا يُطبع؟\n\n```js\nconst orders = [{ id: 1, items: ["a", "b"] }, { id: 2, items: [] }, { id: 3, items: ["c"] }];\nconst rows = orders.flatMap((order, i) => order.items.map(sku => ({ json: { sku }, pairedItem: i })));\nconsole.log(rows.map(row => row.pairedItem).join(" "));\n```', 'What is printed?\n\n```js\nconst orders = [{ id: 1, items: ["a", "b"] }, { id: 2, items: [] }, { id: 3, items: ["c"] }];\nconst rows = orders.flatMap((order, i) => order.items.map(sku => ({ json: { sku }, pairedItem: i })));\nconsole.log(rows.map(row => row.pairedItem).join(" "));\n```'), ['0 0 2'], B('كل صف يعرف طلبه. والطلب الثاني بلا أصناف فلم يترك صفاً.', 'Each row knows its order. The second order has no items, so it left no row.'), {}),
    Q(B('صفان من الأسعار لهما `sku` نفسه وسعران مختلفان. بنيت منهما `Map`. ماذا يبقى؟', 'Two rows of the prices have the same `sku` and different prices. You built a `Map` from them. What is left?'), [
      B('الثاني، بلا أي خبر', 'the second one, without a word'),
      B('الأول، والثاني يُرفض', 'the first, and the second is refused'),
      B('الاثنان في قائمة', 'both of them, in a list'),
      B('خطأ بأن المفتاح مكرر', 'an error that the key is there twice')
    ], B('لهذا افحص بـ`has` قبل `set`، وارمِ خطأ فيه اسم الصنف.', 'So check with `has` before you `set`, and throw an error that names the item.')),
    T(B('ماذا يُطبع؟\n\n```js\nconst before = new Map([["A", 1], ["B", 2], ["C", 3]]), now = new Map([["A", 1], ["B", 5], ["D", 4]]);\nconst gone = [...before.keys()].filter(key => !now.has(key)), changed = [...now].filter(([key, n]) => before.has(key) && before.get(key) !== n).map(([key]) => key);\nconsole.log(gone.join(), changed.join());\n```', 'What is printed?\n\n```js\nconst before = new Map([["A", 1], ["B", 2], ["C", 3]]), now = new Map([["A", 1], ["B", 5], ["D", 4]]);\nconst gone = [...before.keys()].filter(key => !now.has(key)), changed = [...now].filter(([key, n]) => before.has(key) && before.get(key) !== n).map(([key]) => key);\nconsole.log(gone.join(), changed.join());\n```'), ['C B'], B('‏C اختفت، وB تغيّرت. والجديدة D ليست في أي منهما.', 'C is gone, and B changed. The new one, D, is in neither of them.'), {}),
    Q(B('الساعة 01:30 في الرياض. ماذا يعطي `new Date().toISOString().slice(0, 10)`؟', 'It is 01:30 in Riyadh. What does `new Date().toISOString().slice(0, 10)` give?'), [
      B('تاريخ أمس', 'the date of yesterday'),
      B('تاريخ اليوم', 'the date of today'),
      B('تاريخ الغد', 'the date of tomorrow'),
      B('حسب إعداد n8n', 'it depends on a setting of n8n')
    ], B('تجيب بتوقيت UTC، والساعة هناك 22:30 من اليوم السابق.', 'It answers in UTC, and there it is 22:30 of the day before.')),
    T(B('ماذا يُطبع؟\n\n```js\nconst from = Date.parse("2027-01-05T00:00:00+03:00"), to = from + 86400000;\nconst times = ["2027-01-04T21:00:00Z", "2027-01-05T20:59:59.999Z", "2027-01-05T21:00:00Z"];\nconsole.log(times.filter(one => Date.parse(one) >= from && Date.parse(one) < to).length);\n```', 'What is printed?\n\n```js\nconst from = Date.parse("2027-01-05T00:00:00+03:00"), to = from + 86400000;\nconst times = ["2027-01-04T21:00:00Z", "2027-01-05T20:59:59.999Z", "2027-01-05T21:00:00Z"];\nconsole.log(times.filter(one => Date.parse(one) >= from && Date.parse(one) < to).length);\n```'), ['2'], B('الأول هو بداية اليوم تماماً، والثالث بداية اليوم التالي.', 'The first is exactly the beginning of the day, and the third is the beginning of the next.'), {}),
    Q(B('خادم n8n جديد تديره بنفسك، ولم تضبط المنطقة. ما هي؟', 'You run a new n8n yourself, and did not set a time zone. Which one is it?'), [
      'America/New_York',
      'Asia/Riyadh',
      'UTC',
      B('منطقة المتصفح الذي تفتحه به', 'the zone of the browser that you use')
    ], B('اضبط `GENERIC_TIMEZONE` أو منطقة الـworkflow قبل أول جدول.', 'Set `GENERIC_TIMEZONE`, or the zone of the workflow, before the first schedule.')),
    Q(B('ماذا يفعل `DateTime.fromISO(\'2027-02-30\')`؟', 'What does `DateTime.fromISO(\'2027-02-30\')` do?'), [
      B('يعطي تاريخاً غير صالح', 'it gives a date that is not valid'),
      B('يرمي خطأ فيه اسم الخانة', 'it throws an error that names the field'),
      B('يعطي الثاني من مارس', 'it gives the 2nd of March'),
      B('يعطي آخر يوم في فبراير', 'it gives the last day of February')
    ], B('ولا يرمي خطأ. اسأل `isValid`، وإلا وصل إلى الناتج `null`.', 'And it throws no error. Ask for `isValid`, or a `null` gets into the result.')),
    Q(B('متى تُحفظ الذاكرة `$getWorkflowStaticData`؟', 'When is the memory `$getWorkflowStaticData` stored?'), [
      B('في التشغيل الحقيقي فقط', 'in real runs only'),
      B('في كل تشغيل بلا استثناء', 'in every run, without exception'),
      B('حين تنجح كل العقد فقط', 'only when all nodes succeed'),
      B('حين تكتب `memory.save()`', 'when you write `memory.save()`')
    ], B('أما من المحرر فلا. ورأينا أنها تُحفظ حتى إن فشلت عقدة بعدها.', 'From the editor it is not. And we saw that it is stored even if a later node fails.')),
    Q(B('فشلت العقدة التي ترسل، والعلامة كُتبت قبلها. ما النتيجة؟', 'The node that sends failed, and the mark was written before it. What is the result?'), [
      B('لن تصل الرسائل أبداً', 'the messages never arrive'),
      B('تصل الرسائل مرتين', 'the messages arrive twice'),
      B('تعود الذاكرة كما كانت', 'the memory goes back to what it was'),
      B('يعيد n8n إرسالها وحده', 'n8n sends them again by itself')
    ], B('الليلة القادمة تراها «معروفة». اكتب العلامة بعد العمل.', 'The next night they are “known”. Write the mark after the work.')),
    Q(B('تشغيلان للـworkflow نفسه بدآ معاً، وكلاهما يقرأ الذاكرة. ماذا تتوقع؟', 'Two runs of one workflow began together, and both read the memory. What do you expect?'), [
      B('قد يُعمل الشيء نفسه مرتين', 'the same thing may be done twice'),
      B('الثاني ينتظر حتى ينتهي الأول', 'the second waits until the first is done'),
      B('‏n8n يدمج الذاكرتين', 'n8n puts the two memories together'),
      B('الثاني يرمي خطأ', 'the second throws an error')
    ], B('ليست قفلاً. اجعل الفترة أطول من أطول تشغيل، أو استعمل قاعدة بيانات.', 'It is no lock. Make the pause longer than the longest run, or use a database.')),
    Q(B('أول تشغيل لعقدة «أرسل إلى كل زبون جديد». ما الذي يجب أن يحدث؟', 'The first run of a node “write to each new customer”. What should happen?'), [
      B('يتذكرهم ولا يرسل شيئاً', 'it remembers them, and sends nothing'),
      B('يرسل إلى كل الموجودين', 'it writes to all who are there'),
      B('يرمي خطأ لأن الذاكرة فارغة', 'it throws an error because the memory is empty'),
      B('يرسل إلى آخر زبون فقط', 'it writes only to the last customer')
    ], B('مع ذاكرة فارغة يبدو كل زبون قديم جديداً، فتصل رسالة إلى الجميع.', 'With an empty memory every old customer looks new, and all of them get a message.')),
    Q(B('``$jmespath(data, "orders[?total > `100`].id")`` ماذا تعطي؟', 'What does ``$jmespath(data, "orders[?total > `100`].id")`` give?'), [
      B('أرقام ما فوق 100', 'the ids of those above 100'),
      B('عدد الطلبات التي فوق 100', 'how many of the orders are above 100'),
      B('أول طلب فوق 100', 'the first order above 100'),
      B('الطلبات كلها بلا الأرقام', 'all orders, without their ids')
    ], B('ما بين القوسين شرط، و`.id` تأخذ خانة من كل ما بقي.', 'What is in the brackets is a condition, and `.id` takes one field from all that is left.')),
    Q(B('وضع Each Item مع error output. الصف الثالث رمى. ماذا في المخرج الثاني؟', 'The mode Each Item with an error output. Row three threw. What is in the second output?'), [
      B('الصف الثالث ومعه `error`', 'row three, with an `error`'),
      B('نص الخطأ وحده', 'only the text of the error'),
      B('الصفوف من الثالث إلى الأخير', 'the rows from the third to the last'),
      B('كل الصفوف، والثالث فيه `error`', 'all rows, with an `error` in the third')
    ], B('وبياناته كلها معه، فتستطيع أن تعرضه على من يصلحه.', 'All its data is there too, so you can show it to whoever repairs it.')),
    Q(B('‏`this.helpers.httpRequest` والخادم أجاب 404. ماذا يحدث؟', 'You call `this.helpers.httpRequest`, and the server answered 404. What happens?'), [
      B('يرمي خطأ، و`error.status` هي 404', 'it throws, and `error.status` is 404'),
      B('يعيد جواباً، و`ok` هي `false`', 'it returns an answer whose `ok` is `false`'),
      B('يعيد `null`', 'it returns `null`'),
      B('يعيد المحاولة ثلاث مرات', 'it tries three more times')
    ], B('هذا عكس `fetch`. ومع `ignoreHttpStatusErrors` لا يرمي.', 'That is unlike `fetch`. With `ignoreHttpStatusErrors` it does not throw.')),
    Q(B('أي جواب يستحق أن تعيد السؤال بعد قليل؟', 'After which answer is it worth asking again a little later?'), [
      '503',
      '400',
      '401',
      '404'
    ], B('الخادم مشغول الآن. والبقية لن يغيّرها الانتظار.', 'The server is busy right now. Waiting changes nothing about the others.')),
    Q(B('كيف تقرأ محتوى ملف وصل إلى عقدة Code؟', 'How do you read what is in a file that came to a Code node?'), [
      '`await this.helpers.getBinaryDataBuffer(0, "data")`',
      '`Buffer.from(item.binary.data.data, "base64")`',
      '`require("fs").readFileSync(item.binary.data.fileName)`',
      '`JSON.parse(item.binary.data)`'
    ], B('ما في `binary` وصف للملف. والطريق القديم أعطانا رموزاً بلا معنى.', 'What is in `binary` describes the file. The old way gave us signs without any sense.')),
    Q(B('ملف CSV للبشر، فيه أسماء عربية. ماذا تضع في أوله؟', 'A CSV for people has Arabic names in it. What do you put at its beginning?'), [
      '`\\uFEFF`',
      '`\\u200F`',
      B('سطراً فارغاً', 'an empty line'),
      '`charset=utf-8`'
    ], B('بها يعرف Excel أن الملف UTF-8. واحذفها حين تقرأ.', 'It tells Excel that the file is UTF-8. And remove it when you read.')),
    Q(B('تجاوزت العقدة 300 ثانية، وOn Error هو Continue. ماذا يحدث؟', 'A node took more than 300 seconds, and On Error is Continue. What happens?'), [
      B('يتوقف الـworkflow كله', 'the whole workflow stops'),
      B('يكمل بالصفوف التي انتهت', 'it goes on with the rows that are done'),
      B('يكمل بسجل `{ error }`', 'it goes on with a record `{ error }`'),
      B('تبدأ العقدة من جديد', 'the node begins again')
    ], B('الخيار لأخطاء الكود، لا لنفاد الوقت. قسّم العمل.', 'The option is for mistakes in the code, and not for running out of time. Divide the work.')),
    T(B('سبعة صفوف، وثلاثة في كل مرة. ماذا يُطبع؟\n\n```js\nconst list = [1, 2, 3, 4, 5, 6, 7], size = 3, batches = [];\nfor (let i = 0; i < list.length; i += size) batches.push(list.slice(i, i + size));\nconsole.log(batches.map(batch => batch.length).join(" "));\n```', 'Seven rows, three at a time. What is printed?\n\n```js\nconst list = [1, 2, 3, 4, 5, 6, 7], size = 3, batches = [];\nfor (let i = 0; i < list.length; i += size) batches.push(list.slice(i, i + size));\nconsole.log(batches.map(batch => batch.length).join(" "));\n```'), ['3 3 1'], B('الدفعة الأخيرة تأخذ ما بقي فقط، وهو هنا صف واحد.', 'The last batch takes only what is left, and here that is a single row.'), {}),
    Q(B('تسأل خدمة عن 500 صف. ما الطريقة المعقولة؟', 'You ask a service about 500 rows. Which way is sensible?'), [
      B('خمسة أسئلة معاً في كل لحظة', 'five questions at any one moment'),
      B('‏`Promise.all` على الـ500 كلها', 'a `Promise.all` over all 500'),
      B('وضع Each Item، واحداً بعد آخر', 'the mode Each Item, one after another'),
      B('سؤال واحد كل دقيقة بـ`setTimeout`', 'one question a minute with a `setTimeout`')
    ], B('أسرع كثيراً من واحد بعد آخر، ولا يُغرق الخادم بالأسئلة.', 'It is faster than one after another, and does not bring the server down.')),
    Q(B('أي عمل يستحق عقدة Code فعلاً؟', 'Which work is really worth a Code node?'), [
      B('عمولة بقواعد خاصة بالشركة', 'a commission with your own rules'),
      B('إبقاء الصفوف التي فوق 100', 'to keep the rows above 100'),
      B('تغيير اسم خانة واحدة', 'to rename a single field'),
      B('ترتيب الصفوف بالتاريخ', 'to sort the rows by their date')
    ], B('قاعدة خاصة يجب أن تُختبر. والبقية لها عقد جاهزة.', 'A rule of your own has to be tested. For the others there are ready nodes.')),
    Q(B('ما أفضل اسم لعقدة؟', 'What is the best name for a node?'), [
      '`Keep the orders of yesterday`',
      '`Code3`',
      '`Filter and other things (new)`',
      '`New node, the final version`'
    ], B('يقول ما تفعله العقدة، حتى لمن لا يفتحها ولا يقرأ الكود.', 'It says what the node does, even to somebody who does not open it.')),
    Q(B('في المشروع: لماذا يأتي السعر قبل سؤال الذاكرة؟', 'In the project: why does the price come before the question to the memory?'), [
      B('كي لا يضيع طلب بلا سعر', 'so that no order without a price is lost'),
      B('لأن قائمة الأسعار تصل أولاً', 'because the price list is what arrives first'),
      B('لأن الذاكرة تحفظ الأسعار', 'because the memory stores the prices'),
      B('كي تعمل العقدة أسرع', 'so that the node runs faster')
    ], B('يُضاف سعره غداً، فيجب أن يبقى جديداً حتى ذلك الحين.', 'Its price is added tomorrow, and until then it has to stay new.')),
    Q(B('في المشروع: لم يأت جديد الليلة، فأعادت العقدة `[]`. ماذا رأت هدى؟', 'In the project: nothing new came tonight, so the node returned `[]`. What did Huda see?'), [
      B('لا شيء على الإطلاق', 'nothing at all'),
      B('تقريراً فيه ثلاثة أصفار', 'a report with three zeros'),
      B('رسالة خطأ من n8n', 'an error message from n8n'),
      B('تقرير الليلة الماضية', 'the report of last night')
    ], B('العقد التالية لم تعمل، والصمت يشبه العطل. أعد سجلاً واحداً يقول «لا شيء».', 'The nodes after it did not run, and silence looks like a breakdown. Return one record that says “nothing”.')),
    T(B('الضريبة داخل السعر. ماذا يُطبع؟\n\n```js\nconst vatIn = halalas => Math.round(halalas * 15 / 115);\nconsole.log(vatIn(9200) / 100);\n```', 'The VAT is inside the price. What is printed?\n\n```js\nconst vatIn = halalas => Math.round(halalas * 15 / 115);\nconsole.log(vatIn(9200) / 100);\n```'), ['12'], B('‏92 فيها 80 وضريبتها 12. و92 × 0.15 تعطي 13.80، وهي خطأ.', 'In 92 there are 80 and a VAT of 12. And 92 × 0.15 gives 13.80, which is wrong.'), {}),
    O(B('رتّب طريق تغيير في كود عقدة.', 'Put in order the way of a change in the code of a node.'), [
      B('تعديل الملف في `code/`', 'change the file in `code/`'),
      B('تجربته في الغرفة', 'try it in the room'),
      B('بناء `workflow.json`', 'build `workflow.json`'),
      B('التزام في Git', 'commit it in Git'),
      B('استيراده إلى n8n', 'import it into n8n'),
      B('تفعيله من جديد', 'turn it on again')
    ], B('ما في n8n نسخة. والأصل لا يتغير إلا في مكان واحد.', 'What is in n8n is a copy. The original changes in one place only.')),
    O(B('رتّب عقد تقرير الليل.', 'Put the nodes of the night report in order.'), [
      B('فحص الصفوف', 'check the rows'),
      B('إضافة السعر', 'add the price'),
      B('إبقاء الجديد', 'keep what is new'),
      B('سجل لكل فرع', 'a record for each branch'),
      B('إرسال التقرير', 'send the report'),
      B('كتابة ما حُسب في الذاكرة', 'write into the memory what was counted')
    ], B('الذاكرة في الآخر: إن فشل الإرسال فكل شيء يعود غداً.', 'The memory comes last: if the sending fails, everything comes back tomorrow.'))
  ]
};
