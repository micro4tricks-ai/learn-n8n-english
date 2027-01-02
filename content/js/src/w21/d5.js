// JavaScript week 21, day 5 — when something fails: one row and not the night, a service that says no, a file with its traps, the time and the limits of a node, and when a Code node is the wrong answer.
// Measured 2027-01-02 in n8n 2.42.5: the three values of onError, httpRequest with 404, 429 and a timeout, 20 calls of 200 ms (4.3 s one by one, 0.9 s five at a time, 0.3 s all at once), “Retry On Fail” (it repeats the whole node: A B C A B C), and files.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حين يفشل شيء', 'When something fails'),
  goal: B('تُخرج الصف السيئ وحده وتكمل الليلة، وتسأل خدمة وتعيد السؤال بعقل، وتقرأ ملفاً وتكتبه، وتعرف أين ذهب الوقت، ومتى تكون العقدة الجاهزة أفضل من كودك.',
        'You take out just the bad row and the night goes on, ask a service and repeat the question sensibly, read and write a file, know where the time went, and when a ready node is better than your code.'),
  learn: [
    L(B('صف واحد يفشل، والليلة تكمل', 'One row fails, and the night goes on'),
      B('ثلاثمئة طلب، وواحد سعره «مجاناً». رمت العقدة خطأ، فتوقف كل شيء، ولم يصل تقرير. هل كان يجب أن يُحرم 299 طلباً من أجل واحد؟\n\nفي إعدادات كل عقدة خيار اسمه **On Error**، وله ثلاث قيم:\n\n| القيمة | ما يحدث للصف السيئ |\n|---|---|\n| Stop Workflow | يتوقف كل شيء. هذا هو الافتراضي |\n| Continue (using error output) | يخرج من **مخرج ثانٍ**، ببياناته ومعها `error` |\n| Continue | يبقى **بين الصفوف الجيدة**، وليس فيه إلا `{ error }` |\n\n**الثانية هي التي تريدها غالباً.** صل المخرج الثاني بعقدة تكتب الصفوف المرفوضة في جدول، أو ترسلها إلى من يصلحها. والثالثة خطرة: سجل بلا سعر ولا رقم يكمل طريقه، والعقدة التالية تجمعه.\n\n**والوضع مهم:**\n\n- **Each Item**: الصف الذي رمى وحده يذهب إلى مخرج الأخطاء.\n- **All Items**: العقدة كلها استدعاء واحد. رمت؟ يخرج `error` **واحد بلا أي بيانات**، وتضيع الـ299 معه.\n\nففي وضع All Items التقط بنفسك: لكل صف `try`، وخانة `problem` تقول ما به. ثم عقدة **If** تفصلها. الكود في المثال.\n\n**ومتى تتوقف فعلاً؟** صف من ثلاثمئة: أكمل. مئتان من ثلاثمئة: الملف كله خطأ، أو غيّر أحدهم اسم عمود. ضع حداً، وارمِ فوقه. «أكملنا وكل الصفوف مرفوضة» ليست نجاحاً.',
        'Three hundred orders, and one of them has the price “free”. The node threw an error, so everything stopped, and no report came. Was it right to lose 299 orders because of one?\n\nEach node has an option in its settings called **On Error**, with three values:\n\n| The value | What happens to the bad row |\n|---|---|\n| Stop Workflow | everything stops. This is what you get if you choose nothing |\n| Continue (using error output) | it leaves by **a second output**, with its data and an `error` |\n| Continue | it stays **among the good rows**, with nothing in it but `{ error }` |\n\n**The second is mostly the one you want.** Connect the second output to a node that writes the rejected rows into a table, or sends them to whoever repairs them. And the third is dangerous: a record with no price and no number goes on its way, and the next node adds it up.\n\n**And the mode matters:**\n\n- **Each Item**: only the row that threw goes to the error output.\n- **All Items**: the whole node is one call. It threw? Then **one** `error` comes out **without any data**, and the 299 are lost with it.\n\nSo in the mode All Items, catch it yourself: a `try` for each row, and a field `problem` that says what is wrong. Then an **If** node takes them apart. The code is in the example.\n\n**And when should it really stop?** One row of three hundred: go on. Two hundred of three hundred: the whole file is wrong, or somebody changed the name of a column. Set a limit, and throw above it. “We went on, and every row was rejected” is not a success.'),
      `import { runNode } from "./room.mjs";

const items = [["MK-1", "25"], ["MK-2", "free"], ["MK-3", "30"]].map(([order, price]) => ({ json: { order, price } }));
const each = \`
const price = Number($json.price);
if (!Number.isFinite(price)) throw new Error("price is “" + $json.price + "”");
return { json: { ...$json, price } };
\`;
const all = \`
const LIMIT = 0.5;                                     // more bad rows than this? Then it is not the rows
const result = $input.all().map(item => {
  const price = Number(item.json.price);
  return Number.isFinite(price) ? { ...item, json: { ...item.json, price } } : { ...item, json: { ...item.json, problem: "price is “" + item.json.price + "”" } };
});
const bad = result.filter(item => item.json.problem).length;
if (bad > result.length * LIMIT) throw new Error(bad + " of " + result.length + " rows are bad. The first: " + result.find(item => item.json.problem).json.problem);
return result;
\`;
const show = list => list.map(item => JSON.stringify(item.json)).join(" ") || "-";
for (const onError of ["stopWorkflow", "continueErrorOutput", "continueRegularOutput"]) {
  try { const { items: good, errors } = await runNode({ code: each, mode: "runOnceForEachItem", onError, items }); console.log(\`\${onError}\\n  goes on: \${show(good)}\\n  errors:  \${show(errors)}\`); }
  catch (error) { console.log(\`\${onError}\\n  everything stops: \${error.message}\`); }
}
console.log(\`All Items, with a problem field\\n  goes on: \${show((await runNode({ code: all, items })).items)}\`);
try { await runNode({ code: all, items: items.map(item => ({ json: { ...item.json, price: "x" } })) }); } catch (error) { console.log("  all are bad:", error.message); }`,
      B('اختاروا Continue كي «لا يتوقف». سجلات `{ error }` دخلت في المتوسط كأصفار، ونزل متوسط الفاتورة إلى النصف.', 'They chose Continue, so that it “never stops”. The records with only an `error` went into the average as zeros, and the average invoice fell by half.'), { node: 1 }),
    L(B('خدمة تقول لا', 'A service that says no'),
      B('تحتاج العقدة إلى سؤال خدمة. **أولاً: هل تحتاج إلى كود لهذا؟** عقدة **HTTP Request** تفعل ذلك، وفيها ما لا يملكه الكود: **الأسرار في Credentials**، لا في نص يُصدّر ويذهب إلى Git. اجعلها خيارك الأول.\n\nومن الكود، حين تعتمد كل خطوة على جواب التي قبلها:\n\n```js\nconst answer = await this.helpers.httpRequest({\n  method: "POST", url: "https://…", qs: { page: 2 }, body: { order }, timeout: 10_000,\n});\n```\n\nالجواب هو **البيانات** مباشرة، لا صندوق كما في `fetch`. وهذا ما قسناه:\n\n| ما حدث | ما تراه في `catch` |\n|---|---|\n| ‏404 أو 500 | `error.status` هو الرقم. **يرمي**، بخلاف `fetch` |\n| لا جواب في المهلة | `error.code` هو `ECONNABORTED` |\n| لا أحد هناك | `error.code` هو `ECONNREFUSED` |\n\nوجسم جواب الخطأ وترويساته **ليست** في الخطأ. إن أردت `retry-after` فاطلب الصندوق كاملاً:\n\n```js\n{ …, returnFullResponse: true, ignoreHttpStatusErrors: true }    // { statusCode, headers, body }\n```\n\n**والآن تعيد المحاولة كما في الأسبوع 14:** ‏429 و503 ومن لم يجب، بعد انتظار. لا 400 ولا 404. وبعدد محدود.\n\n**وخيار Retry On Fail في الإعدادات؟** سهل، وفيه فخ: **يعيد العقدة كلها**. عقدة ترسل A ثم B ثم C، وفشلت C. الخادم استقبل: ‏`A B C A B C`. فمن أجل سؤال هو جيد. ومن أجل إرسال: أعد في الكود الطلب الذي فشل وحده، أو أرسل مفتاحاً (درس الأمس).',
        'The node has to ask a service. **First: do you need code for that?** The **HTTP Request** node does it, and it has something that code has not: **the secrets are in Credentials**, and not in a text that gets exported and goes into Git. Make it your first choice.\n\nAnd from code, when each step depends on the answer before it:\n\n```js\nconst answer = await this.helpers.httpRequest({\n  method: "POST", url: "https://…", qs: { page: 2 }, body: { order }, timeout: 10_000,\n});\n```\n\nThe answer is **the data** itself, and not a box as it is with `fetch`. This is what we measured:\n\n| What happened | What you see in the `catch` |\n|---|---|\n| a 404 or a 500 | `error.status` is the number. It **throws**, unlike `fetch` |\n| no answer within the time | `error.code` is `ECONNABORTED` |\n| nobody is there | `error.code` is `ECONNREFUSED` |\n\nThe body of a bad answer and its headers are **not** in the error. If you want the `retry-after`, ask for the whole box:\n\n```js\n{ …, returnFullResponse: true, ignoreHttpStatusErrors: true }    // { statusCode, headers, body }\n```\n\n**And now you try again as in week 14:** a 429, a 503 and no answer, after a pause. Not a 400 and not a 404. And only so many times.\n\n**And the option Retry On Fail in the settings?** It is easy, and it has a trap: **it repeats the whole node**. A node sends A, then B, then C, and C failed. The server received: `A B C A B C`. For a question it is fine. For sending things: in your code, repeat only the request that failed, or send a key along (the lesson of yesterday).'),
      `import { runNode } from "./room.mjs";

const code = \`
const TRIES = 3, AGAIN = [429, 502, 503, 504];
const wait = ms => new Promise(done => setTimeout(done, ms));
const ask = async options => {
  for (let n = 1; ; n += 1) {
    const { statusCode, headers, body } = await this.helpers.httpRequest({ timeout: 10_000, ...options, returnFullResponse: true, ignoreHttpStatusErrors: true });
    if (statusCode < 400) return body;
    if (n === TRIES || !AGAIN.includes(statusCode)) throw new Error(options.url + " answered " + statusCode + " after " + n + (n === 1 ? " try" : " tries"));
    await wait(Number(headers["retry-after"] ?? n) * 1000 / 50);              // 50 times faster, for this example
  }
};
const result = [];
for (const item of $input.all()) {
  try { result.push({ ...item, json: { ...item.json, ...await ask({ url: "https://courier.test/track", qs: { order: item.json.order } }) } }); }
  catch (error) { result.push({ ...item, json: { ...item.json, problem: error.message } }); }
}
return result;
\`;
// a courier of our own: the written answers for each order, one after another
const plans = { "MK-1": [200], "MK-2": [429, 503, 200], "MK-3": [404], "MK-4": [503, 503, 503, 200] }, asked = [];
const helpers = { httpRequest: async ({ qs: { order } }) => {
  asked.push(order);
  const statusCode = plans[order].shift();
  return { statusCode, headers: statusCode === 429 ? { "retry-after": "2" } : {}, body: statusCode === 200 ? { state: "on its way" } : { error: "no" } };
} };
const { items } = await runNode({ code, helpers, items: Object.keys(plans).map(order => ({ json: { order } })) });
for (const item of items) console.log(JSON.stringify(item.json));
console.log("asked:", asked.join(" "));`,
      B('مفتاح الخدمة كان داخل الكود. صدّر أحدهم الـworkflow، وأرسله إلى زميل في مجموعة ليسأل سؤالاً.', 'The key of the service was inside the code. Somebody exported the workflow and sent it to a group, to ask a question about it.'), { node: 1 }),
    L(B('ملف يمر من هنا', 'A file passes through here'),
      B('رسالة فيها مرفق، أو جدول يجب أن يخرج. الملف في n8n لا يكون في `json`، بل بجانبه:\n\n```js\n{ json: { from: "Olaya" }, binary: { data: { fileName: "daily.csv", mimeType: "text/csv", … } } }\n```\n\nوما في `binary.data` **وصف للملف، وليس الملف**. في نسختنا كان فيه `data: "filesystem-v2"`. كود قديم في الإنترنت يقرأه بـ`Buffer.from(item.binary.data.data, "base64")`: خرجت لنا منه رموز لا معنى لها، وبلا خطأ. الطريق الصحيح:\n\n```js\nconst bytes = await this.helpers.getBinaryDataBuffer(0, "data");          // item number, name of the file\nconst text = bytes.toString("utf8").replace(/^\\uFEFF/, "");               // without the mark of Excel\n```\n\n**ولكتابة ملف:**\n\n```js\nconst data = await this.helpers.prepareBinaryData(Buffer.from("\\uFEFF" + csv), "report.csv", "text/csv");\nreturn [{ json: { rows: 12 }, binary: { data } }];\n```\n\n**أربعة أفخاخ:**\n\n1. **`{ json: … }` وحدها تُسقط الملف.** اكتب `{ ...item, json: … }` (اليوم الأول).\n2. **علامة Excel في أول الملف** (`\\uFEFF`) تصير جزءاً من اسم العمود الأول. احذفها حين تقرأ، وضعها حين تكتب، وإلا ظهرت العربية رموزاً في Excel.\n3. **الفاصلة ليست `,` دائماً.** في بلاد كثيرة يكتب Excel `;`. والمحلل الذي كتبته في الأسبوع 19 يعرف ذلك.\n4. **خانة تبدأ بـ`=`** صيغة ينفذها Excel. احمِها، كما في الأسبوع 19.\n\n**ومتى لا تكتب هذا؟** عقدة **Extract from File** تقرأ CSV وXLSX، وعقدة **Convert to File** تكتبهما. استعمل الكود حين يكون الملف غريباً: ثلاثة أسطر عنوان، أو مجموع في الأسفل.',
        'A message with an attachment, or a table that has to go out. In n8n a file is not in the `json`, but next to it:\n\n```js\n{ json: { from: "Olaya" }, binary: { data: { fileName: "daily.csv", mimeType: "text/csv", … } } }\n```\n\nAnd what is in `binary.data` is **a description of the file, and not the file**. In ours it had `data: "filesystem-v2"`. Old code on the internet reads it with `Buffer.from(item.binary.data.data, "base64")`: that gave us signs without any sense, and no error. The right way is:\n\n```js\nconst bytes = await this.helpers.getBinaryDataBuffer(0, "data");          // item number, name of the file\nconst text = bytes.toString("utf8").replace(/^\\uFEFF/, "");               // without the mark of Excel\n```\n\n**And to write a file:**\n\n```js\nconst data = await this.helpers.prepareBinaryData(Buffer.from("\\uFEFF" + csv), "report.csv", "text/csv");\nreturn [{ json: { rows: 12 }, binary: { data } }];\n```\n\n**Four traps:**\n\n1. **A plain `{ json: … }` drops the file.** Write `{ ...item, json: … }` (day one).\n2. **The mark of Excel at the beginning** (`\\uFEFF`) becomes a part of the name of the first column. Remove it when you read, and put it there when you write, or Excel shows Arabic text as strange signs.\n3. **What stands between two cells is not always a `,`.** In many countries Excel writes a `;`. The parser that you wrote in week 19 knows that.\n4. **A cell that begins with a `=`** is a formula, and Excel runs it. Protect it, as in week 19.\n\n**And when do you not write this?** The node **Extract from File** reads CSV and XLSX, and the node **Convert to File** writes them. Use code when the file is a strange one: three lines of title, or a sum at the bottom.'),
      `import { runNode } from "./room.mjs";

const read = \`
const text = (await this.helpers.getBinaryDataBuffer(0, "data")).toString("utf8").replace(/^\\\\uFEFF/, "");
const lines = text.split(/\\\\r?\\\\n/).filter(line => line.trim() !== "");
const start = lines.findIndex(line => line.startsWith("order;"));          // three lines of title come first
if (start === -1) throw new Error("there is no line that begins with “order;” in " + $input.first().binary.data.fileName);
const names = lines[start].split(";");
return lines.slice(start + 1).filter(line => !line.startsWith("Total;")).map(line => ({ json: Object.fromEntries(line.split(";").map((cell, i) => [names[i], cell])), pairedItem: 0 }));
\`;
const write = \`
const cell = value => { const text = String(value), safe = /^[=+@\\\\t\\\\r-]/.test(text) ? "'" + text : text; return /[",\\\\r\\\\n]/.test(safe) ? '"' + safe.replaceAll('"', '""') + '"' : safe; };
const rows = $input.all().map(item => item.json), names = Object.keys(rows[0]);
const csv = [names, ...rows.map(row => names.map(name => row[name]))].map(line => line.map(cell).join(",")).join("\\\\r\\\\n");
return [{ json: { rows: rows.length }, binary: { data: await this.helpers.prepareBinaryData(Buffer.from("\\\\uFEFF" + csv), "report.csv", "text/csv") } }];
\`;
const file = "\\uFEFFMokha Coffee\\r\\nOlaya\\r\\n\\r\\norder;name;total\\r\\nMK-1;Reem;25\\r\\nMK-2;=1+1;30\\r\\nTotal;;55\\r\\n";
const mail = [{ json: { from: "Olaya" }, binary: { data: { data: Buffer.from(file).toString("base64"), fileName: "daily.csv", mimeType: "text/csv" } } }];

const rows = await runNode({ code: read, items: mail });
console.log(rows.items.map(item => JSON.stringify(item.json)).join("\\n"));
const report = await runNode({ code: write, items: rows.items });
const { fileName, data } = report.items[0].binary.data;
console.log(\`\${fileName}: \${JSON.stringify(Buffer.from(data, "base64").toString("utf8"))}\`);`,
      B('العمود الأول كان اسمه `order`، و`row.order` كانت `undefined`. ساعتان حتى رأى أحدهم الحرف الذي لا يُرى.', 'The first column was called `order`, and `row.order` was `undefined`. It took two hours until somebody saw the letter that you cannot see.'), { node: 1 }),
    L(B('بطيء، ثم متوقف', 'Slow, and then stopped'),
      B('العقدة عملت في الاختبار على عشرين طلباً. وفي الليل جاء ستة آلاف: ‏`Task execution timed out after 300 seconds`. الحد الافتراضي خمس دقائق للعقدة. وحين تتجاوزه **يتوقف الـworkflow كله، ولو اخترت Continue**.\n\n**أين ذهب الوقت؟** هناك سببان فقط غالباً.\n\n**1. الانتظار.** سألنا خدمة تحتاج إلى 200 ملي ثانية، عشرين مرة:\n\n| الطريقة | الوقت | معاً على الخادم |\n|---|---|---|\n| واحداً بعد آخر | 4.3 ث | 1 |\n| خمسة في كل مرة | 0.9 ث | 5 |\n| ‏`Promise.all` على الكل | 0.3 ث | **20** |\n\nووضع **Each Item ينتظر كل صف قبل أن يبدأ التالي**، فهو مثل السطر الأول. والثالث سريع حتى يأتي ستة آلاف سؤال في لحظة واحدة، فيغلق الخادم بابه. الوسط هو `pool` من الأسبوع 13.\n\n**2. قائمة داخل قائمة.** ‏`orders.map(order => prices.find(…))`: ستة آلاف طلب في أربعة آلاف سعر قد تصل إلى 24 مليون مقارنة. ابنِ `Map` مرة واحدة (اليوم الثالث).\n\n**وإن كان العمل كبيراً حقاً؟** لا ترفع الحد أولاً. قسّم: عقدة **Loop Over Items** تعطي 200 صف في كل مرة. فإن فشلت دفعة فالتي قبلها تمت.\n\n**والانتظار الطويل ليس عمل الكود.** ‏`setTimeout` لعشر دقائق تحجز مكاناً في الذاكرة طوال الوقت، وتضيع إن أُعيد التشغيل. عقدة **Wait** تحفظ الـworkflow، وتعود إليه في وقته.',
        'In the test the node worked on twenty orders. At night six thousand came: `Task execution timed out after 300 seconds`. Five minutes is the limit for a node, if you set nothing else. And when you go over it, **the whole workflow stops, even if you chose Continue**.\n\n**Where did the time go?** Mostly there are just two reasons.\n\n**1. Waiting.** We asked a service that needs 200 milliseconds, twenty times:\n\n| The way | The time | At once on the server |\n|---|---|---|\n| one after another | 4.3 s | 1 |\n| five at a time | 0.9 s | 5 |\n| a `Promise.all` over all | 0.3 s | **20** |\n\nAnd the mode **Each Item waits for each row before it begins the next**, so it is like the first line. The third is fast, until six thousand questions arrive in one moment and the server shuts its door. The middle way is the `pool` of week 13.\n\n**2. A list inside a list.** `orders.map(order => prices.find(…))`: six thousand orders in four thousand prices make up to 24 million comparisons. Build a `Map` once (day three).\n\n**And if the work really is large?** Do not raise the limit first. Divide it: the node **Loop Over Items** gives 200 rows each time. If one batch fails, those before it are done.\n\n**And a long wait is not a job for code.** A `setTimeout` of ten minutes keeps a place in the memory all that time, and is lost if the machine starts again. The **Wait** node puts the workflow away, and comes back to it when it is time.'),
      `const wait = ms => new Promise(done => setTimeout(done, ms));
let now = 0, most = 0, comparisons = 0;
async function service(i) { now += 1; most = Math.max(most, now); await wait(20); now -= 1; return i; }

async function pool(list, size, work) {
  const results = []; let next = 0;
  async function worker() { while (next < list.length) { const i = next; next += 1; results[i] = await work(list[i]); } }
  await Promise.all(Array.from({ length: Math.min(size, list.length) }, worker));
  return results;
}
const list = Array.from({ length: 20 }, (_, i) => i);
const ways = {
  "one after another": async () => { const all = []; for (const one of list) all.push(await service(one)); return all; },
  "five at a time": () => pool(list, 5, service),
  "all at once": () => Promise.all(list.map(service)),
};
async function main() {
  for (const [name, way] of Object.entries(ways)) {
    most = 0;
    const start = Date.now(), result = await way();
    console.log(name.padEnd(18), \`about \${Math.round((Date.now() - start) / 20)} × 20 ms\`.padEnd(20), "at once:", most, " order kept:", result.every((one, i) => one === i));
  }
  const prices = Array.from({ length: 4000 }, (_, i) => ({ sku: \`S\${i}\`, price: i })), orders = Array.from({ length: 6000 }, (_, i) => \`S\${(i * 7) % 4000}\`);
  const slow = orders.map(sku => prices.find(one => { comparisons += 1; return one.sku === sku; }).price);
  const bySku = new Map(prices.map(one => [one.sku, one.price])), fast = orders.map(sku => bySku.get(sku));
  console.log("find:", comparisons.toLocaleString("en"), "comparisons | Map:", orders.length.toLocaleString("en"), "look-ups | same result:", slow.every((one, i) => one === fast[i]));
}
main();`,
      B('رفعوا الحد إلى ساعة بدل أن يقسّموا العمل. في الدقيقة 58 انقطع الاتصال، فبدأت الساعة من أولها.', 'They raised the limit to one hour in place of dividing the work. In minute 58 the connection broke, and the hour began again from its first minute.'), { run: 'js' }),
    L(B('متى لا تكتب كوداً؟', 'When do you not write code?'),
      B('أنت تعرف JavaScript الآن، فيبدو كل شيء عقدة Code. لكن من يفتح هذا الـworkflow بعد سنة؟ قد تكون هدى، وهي لا تقرأ الكود. العقدة الجاهزة تقول ما تفعله **باسمها**.\n\n| تريد | عقدة جاهزة |\n|---|---|\n| إبقاء بعض الصفوف | Filter |\n| تغيير اسم خانة أو إضافتها | Edit Fields |\n| ترتيب، أو أول عشرة | Sort، ‏Limit |\n| مجموع لكل فرع | Summarize |\n| قائمة إلى صفوف، والعكس | Split Out، ‏Aggregate |\n| حذف المكرر، ولو من ليلة سابقة | Remove Duplicates |\n| وصل قائمتين بمفتاح | Merge |\n| سؤال خدمة | HTTP Request |\n\n**واكتب كوداً حين:**\n\n- تحتاج إلى **خمس عقد جاهزة متتالية** لتقول ما يقوله عشرة أسطر.\n- القاعدة **من عملك**، ويجب أن تُختبر: حساب عمولة، أو قراءة رسالة.\n- العمل على **كل القائمة معاً**: مقارنة كل صف بالذي قبله.\n\n**وبين الاثنين:** سطر في خانة عقدة جاهزة (expression). ‏`{{ $json.price * 1.15 }}` لا يستحق عقدة Code.\n\n**وإن كبر الكود؟** صفحتان في عقدة واحدة، ومكتبة تحتاج إليها، واختبارات كثيرة: هذه ليست عقدة. هذا برنامج. ضعه في خادم صغير (الأسبوع 18)، واسأله بـHTTP Request. ويبقى الـworkflow خريطة يقرؤها أي أحد.\n\n**سؤال أخير قبل كل عقدة Code:** لو تعطلت الليلة وأنت نائم، هل يعرف غيرك من أين يبدأ؟ اسم العقدة جملة («أبقِ طلبات أمس»)، لا `Code3`. وأول أسطرها يقول ما يدخل وما يخرج.',
        'You know JavaScript now, so everything looks like a Code node. But who will open this workflow in a year? Perhaps it is Huda, who does not read code. A ready node says what it does **by its name**.\n\n| You want | The ready node |\n|---|---|\n| to keep some of the rows | Filter |\n| to rename a field, or add one | Edit Fields |\n| to sort, or to take the first ten | Sort, Limit |\n| a sum for each branch | Summarize |\n| a list into rows, and back | Split Out, Aggregate |\n| to drop what comes twice, even from an earlier night | Remove Duplicates |\n| to join two lists by a key | Merge |\n| to ask a service | HTTP Request |\n\n**And write code when:**\n\n- you would need **five ready nodes in a row** to say what ten lines say.\n- the rule is **one of your own business**, and has to be tested: a commission, or the reading of a message.\n- the work is on **the whole list at once**: to compare each row with the one before it.\n\n**And between the two:** one line in a field of a ready node (an expression). `{{ $json.price * 1.15 }}` is not worth a Code node.\n\n**And if the code grows?** Two pages in one node, a library that you need, and many tests: that is not a node any more. It is a program. Put it into a small server (week 18), and ask it with an HTTP Request. Then the workflow is still a map that anybody can read.\n\n**One last question before each Code node:** if it breaks tonight while you are asleep, will somebody else know where to begin? The name of the node is a sentence (“Keep the orders of yesterday”), and not `Code3`. And its first lines say what goes in and what comes out.'),
      `// a look at a workflow: which Code nodes would you not understand at night?
const workflow = { nodes: [
  { name: "Every night", type: "scheduleTrigger" },
  { name: "Code", type: "code", jsCode: "return $input.all().filter(item => item.json.total > 100);" },
  { name: "Code3", type: "code", jsCode: "return $input.all().map(i => { const x = i.json; x.p = x.p * 1.15; return i; });" },
  { name: "Work out the commission of each seller", type: "code", jsCode: "// In: orders { seller, total }. Out: one record for each seller { seller, commission }\\nconst RATES = [[10000, 0.05], [0, 0.03]];\\nconst bySeller = Map.groupBy($input.all(), item => item.json.seller);\\nreturn [...bySeller].map(([seller, list]) => work(seller, list));" },
  { name: "Ask the courier", type: "code", jsCode: "// In: orders. Out: orders with state\\nconst key = 'sk_example_1234567890abcdef';\\nreturn this.helpers.httpRequest({ url, headers: { key } });" },
] };
const SIMPLE = [[/^return \\$input\\.all\\(\\)\\.filter\\([^{}]*\\);$/, "a Filter node says the same"], [/^return \\$input\\.all\\(\\)\\.toSorted\\([^{}]*\\);$/, "a Sort node says the same"]];

function look({ name, jsCode }) {
  const notes = [];
  if (/^Code\\d*$/.test(name)) notes.push("the name says nothing");
  if (!/^\\/\\/ In: .+Out: .+/.test(jsCode) && jsCode.length > 80) notes.push("the first line does not say what goes in and comes out");
  for (const [form, note] of SIMPLE) if (form.test(jsCode)) notes.push(note);
  if (/["'](?:sk|key|token)_\\w{12,}["']/.test(jsCode)) notes.push("A SECRET IS IN THE CODE. Put it into Credentials, and change it");
  return notes;
}
for (const node of workflow.nodes.filter(one => one.type === "code")) console.log(\`\${node.name}\\n  \${look(node).join("\\n  ") || "✓"}\`);`,
      B('واحد وثلاثون عقدة اسمها `Code` إلى `Code31`. ترك كاتبها العمل، فكان أسرع أن يبدؤوا من الصفر.', 'There were thirty-one nodes, from `Code` to `Code31`. The person who wrote them left, and it was faster to begin again from nothing.'), { run: 'js' })
  ],
  practice: [
    P('أعطِ عقدة Code ثلاثة صفوف، أحدها يرمي. جرّب قيم On Error الثلاث، في الوضعين.', 'Give a Code node three rows, one of which throws. Try all three values of On Error, in both modes.', 'في أي حالة ترى بيانات الصف السيئ؟ وفي أيها تضيع الجيدة معه؟', 'In which case do you see the data of the bad row? And in which do the good ones get lost with it?'),
    P('شغّل Retry On Fail على عقدة تطلب `https://httpbin.org/status/503`، وانظر كم أخذت.', 'Turn on Retry On Fail for a node that asks for `https://httpbin.org/status/503`, and look how long it took.', 'كم محاولة؟ وهل تريد هذا لعقدة ترسل رسائل؟', 'How many tries were there? And do you want that for a node that sends messages?'),
    P('اصنع ملفاً بـ`prepareBinaryData` فيه كلمة عربية، مرة مع `\\uFEFF` ومرة بدونها، وافتح الاثنين في Excel.', 'Make a file with `prepareBinaryData` that has an Arabic word in it, once with the `\\uFEFF` and once without, and open both in Excel.', 'أيهما يُقرأ؟', 'Which one can be read?'),
    P('اكتب في عقدة حلقة لا تنتهي، وفي إعداداتها Continue. ثم شغّلها (ستنتظر خمس دقائق).', 'Write an endless loop in a node that has Continue in its settings. Then run it (it will take five minutes).', 'هل أكمل الـworkflow؟ ماذا تقول الرسالة؟', 'Did the workflow go on? What does the message say?'),
    P('افتح أقدم workflow عندك، واكتب بجانب كل عقدة Code اسم العقدة الجاهزة التي تفعل ذلك، إن وُجدت.', 'Open the oldest workflow that you have, and next to each Code node write the ready node that does the same, if there is one.', 'كم عقدة Code تبقى؟', 'How many Code nodes are left?'),
    P('أعطِ workflow لك لشخص لا يبرمج، واطلب أن يقول لك ماذا يفعل.', 'Give a workflow of yours to somebody who does not program, and ask what it does.', 'أين توقف عن الفهم؟ غيّر اسم تلك العقدة.', 'Where did they stop understanding it? Change the name of that node.')
  ],
  drills: [
    D(B('اكتب `split(rows, check, limit = 0.5)`: ‏`check(row)` ترمي إن كان الصف سيئاً، أو تعيد الصف الجديد. أعد `{ good, bad }`، وكل سيئ هو الصف الأصلي ومعه `problem`. إن زاد نصيب السيئة على `limit` فارمِ خطأ فيه العددان والمشكلة الأولى.', 'Write `split(rows, check, limit = 0.5)`: `check(row)` throws if a row is bad, or returns the new row. Return `{ good, bad }`, and each bad one is the original row with a `problem`. If the share of bad ones is above `limit`, throw an error with both numbers and the first problem in it.'),
      `function split(rows, check, limit = 0.5) {
  const good = [], bad = [];
  for (const row of rows) { try { good.push(check(row)); } catch { bad.push(row); } }
  return { good, bad };
}`,
      { test: `const check = row => { if (!(row.n > 0)) throw new Error(\`n is \${row.n}\`); return { ...row, double: row.n * 2 }; };
expect(split([{ n: 1 }, { n: 0 }, { n: 3 }], check), { good: [{ n: 1, double: 2 }, { n: 3, double: 6 }], bad: [{ n: 0, problem: "n is 0" }] }, "one is bad");
expect(split([{ n: 1 }, { n: 0 }], check).bad.length, 1, "just half is still allowed"); expect(split([], check), { good: [], bad: [] }, "no rows at all");
let message = "no error"; try { split([{ n: 5 }, { n: -7 }, { n: -8 }], check); } catch (error) { message = error.message; }
assert(message.includes("2") && message.includes("3") && message.includes("n is -7"), \`the message was “\${message}”\`);
expect(split([{ n: -1 }], check, 1).bad, [{ n: -1, problem: "n is -1" }], "a limit of 1 lets everything through");` },
      [B('خذ الرسالة: ‏`catch (error) { bad.push({ ...row, problem: error.message }); }`.', 'Take the message: `catch (error) { bad.push({ ...row, problem: error.message }); }`.'), B('بعد الحلقة: ‏`if (bad.length > rows.length * limit) throw …`. ومع قائمة فارغة لا يتحقق.', 'After the loop: `if (bad.length > rows.length * limit) throw …`. With an empty list it is never true.')],
      `function split(rows, check, limit = 0.5) {
  const good = [], bad = [];
  for (const row of rows) { try { good.push(check(row)); } catch (error) { bad.push({ ...row, problem: error.message }); } }
  if (bad.length > rows.length * limit) throw new Error(\`\${bad.length} of \${rows.length} rows are bad. The first: \${bad[0].problem}\`);
  return { good, bad };
}`),
    D(B('اكتب `sendAll(items, send, tries)`: أرسل كل واحد بالترتيب بـ`await send(item)`. إن رمى خطأً له `again: true` فأعد **هذا وحده** حتى `tries` محاولات. وإلا فانتقل إلى التالي. أعد `{ sent, failed }`، وفي `failed` سجلات `{ item, tries, problem }`.', 'Write `sendAll(items, send, tries)`: send each of them in turn with `await send(item)`. If it throws an error that has `again: true`, repeat **only this one**, up to `tries` attempts. If not, go on with the next. Return `{ sent, failed }`, with records `{ item, tries, problem }` in `failed`.'),
      `async function sendAll(items, send, tries) {
  for (let n = 1; n <= tries; n += 1) {
    try { for (const item of items) await send(item); return { sent: items, failed: [] }; } catch { /* again, from the beginning */ }
  }
  return { sent: [], failed: items };
}`,
      { test: `const log = [], plans = { A: [], B: ["again", "again"], C: ["never"], D: ["again", "again", "again"], E: [] };
const send = async item => { log.push(item); const next = plans[item].shift(); if (next) throw Object.assign(new Error(\`\${item} said no\`), next === "again" && { again: true }); };
const result = await sendAll(["A", "B", "C", "D", "E"], send, 3);
expect(log.join(""), "ABBBCDDDE", "what the service received"); expect(result.sent, ["A", "B", "E"], "sent");
expect(result.failed, [{ item: "C", tries: 1, problem: "C said no" }, { item: "D", tries: 3, problem: "D said no" }], "failed");
expect(await sendAll([], send, 3), { sent: [], failed: [] }, "nothing to send");` },
      [B('حلقتان: الخارجية للعناصر، والداخلية للمحاولات: ‏`for (let n = 1; ; n += 1)`.', 'Two loops: the outer one for the items, the inner one for the attempts: `for (let n = 1; ; n += 1)`.'), B('في `catch`: إن كان `!error.again || n === tries` فسجّل الفشل واخرج بـ`break`.', 'In the `catch`: if `!error.again || n === tries`, note the failure and `break`.')],
      `async function sendAll(items, send, tries) {
  const sent = [], failed = [];
  for (const item of items) {
    for (let n = 1; ; n += 1) {
      try { await send(item); sent.push(item); break; }
      catch (error) { if (!error.again || n === tries) { failed.push({ item, tries: n, problem: error.message }); break; } }
    }
  }
  return { sent, failed };
}`),
    D(B('ملف من فرع: قد يبدأ بـ`\\uFEFF`، وفيه أسطر عنوان، ثم سطر الأسماء الذي **أول خانة فيه** `order`، وفاصلته `;` أو `,`. بعد الصفوف سطر يبدأ بـ`Total`. لا علامات اقتباس. اكتب `readBranch(text)` تعيد سجلات، وترمي خطأ إن لم تجد سطر الأسماء.', 'A file from a branch: it may begin with a `\\uFEFF`, it has lines of title, and then the line of names, whose **first cell** is `order`, with a `;` or a `,` between the cells. After the rows comes a line that begins with `Total`. There are no quotation marks. Write `readBranch(text)`, which returns records, and throws an error if it finds no line of names.'),
      `function readBranch(text) {
  const [head, ...lines] = text.trim().split("\\n");
  const names = head.split(",");
  return lines.map(line => Object.fromEntries(line.split(",").map((cell, i) => [names[i], cell])));
}`,
      { test: `expect(readBranch("\\uFEFFMokha\\r\\nOlaya, Riyadh\\r\\n\\r\\norder;name;total\\r\\nMK-1;Reem, A.;25\\r\\nMK-2;Fahad;30,5\\r\\nTotal;;55,5\\r\\n"), [{ order: "MK-1", name: "Reem, A.", total: "25" }, { order: "MK-2", name: "Fahad", total: "30,5" }], "with ; and a title");
expect(readBranch("\\uFEFForder,total\\nMK-3,12\\n"), [{ order: "MK-3", total: "12" }], "the names come first, right after the mark"); expect(readBranch("order,total\\nTotal,0"), [], "no rows");
expect(readBranch("All orders of today\\norder,total\\nMK-4,1\\nTotally new,2"), [{ order: "MK-4", total: "1" }, { order: "Totally new", total: "2" }], "a name that only begins like Total");
let message = "no error"; try { readBranch("number;total\\nMK-1;25"); } catch (error) { message = error.message; } assert(message.includes("order"), \`no line of names: “\${message}”\`);` },
      [B('ابحث عن السطر: ‏`lines.findIndex(line => /^order[;,]/.test(line))`.', 'Look for the line: `lines.findIndex(line => /^order[;,]/.test(line))`.'), B('الفاصلة هي الحرف الذي بعد `order`: ‏`lines[start][5]`. وقطّع الأسطر بـ`/\\r?\\n/`.', 'The sign between cells is the letter after `order`: `lines[start][5]`. And cut the lines with `/\\r?\\n/`.')],
      `function readBranch(text) {
  const lines = text.replace(/^\\uFEFF/, "").split(/\\r?\\n/).filter(line => line.trim() !== "");
  const start = lines.findIndex(line => /^order[;,]/.test(line));
  if (start === -1) throw new Error("there is no line that begins with “order”");
  const sign = lines[start][5], names = lines[start].split(sign);
  return lines.slice(start + 1).map(line => line.split(sign)).filter(cells => cells[0] !== "Total").map(cells => Object.fromEntries(names.map((name, i) => [name, cells[i]])));
}`),
    D(B('اكتب `inBatches(items, size, work, until)`: أعطِ `work` دفعات من `size` عناصر بالترتيب (`await`)، واجمع ما تعيده في قائمة واحدة. قبل **كل** دفعة اسأل `until()`: إن أعادت `false` فقد انتهى الوقت، فتوقف. أعد `{ results, rest }`، و`rest` ما لم يبدأ.', 'Write `inBatches(items, size, work, until)`: give `work` batches of `size` items in turn (`await`), and put what it returns into one list. Before **each** batch ask `until()`: if it returns `false`, the time is over, so stop. Return `{ results, rest }`, and `rest` is what was not begun.'),
      `async function inBatches(items, size, work, until) {
  const results = await Promise.all(items.map(item => work([item])));
  return { results, rest: [] };
}`,
      { test: `const seen = []; const work = async batch => { seen.push(batch.join("")); return batch.map(one => one.toUpperCase()); };
expect(await inBatches([..."abcde"], 2, work, () => true), { results: [..."ABCDE"], rest: [] }, "all of them"); expect(seen, ["ab", "cd", "e"], "the batches, and the last is shorter");
let left = 2; seen.length = 0; expect(await inBatches([..."abcdefg"], 3, work, () => left-- > 0), { results: [..."ABCDEF"], rest: ["g"] }, "time for two batches"); expect(seen.length, 2, "and no third one");
expect(await inBatches([..."ab"], 5, work, () => false), { results: [], rest: [..."ab"] }, "no time at all"); expect(await inBatches([], 5, work, () => true), { results: [], rest: [] }, "no items");
let running = 0, most = 0; await inBatches([1, 2, 3, 4], 1, async batch => { running += 1; most = Math.max(most, running); await new Promise(done => setTimeout(done, 5)); running -= 1; return batch; }, () => true); expect(most, 1, "one batch at a time");` },
      [B('‏`for (let i = 0; i < items.length; i += size)`، والدفعة هي `items.slice(i, i + size)`.', '`for (let i = 0; i < items.length; i += size)`, and the batch is `items.slice(i, i + size)`.'), B('إن قالت `until()` لا: ‏`return { results, rest: items.slice(i) }`.', 'If `until()` says no: `return { results, rest: items.slice(i) }`.')],
      `async function inBatches(items, size, work, until) {
  const results = [];
  for (let i = 0; i < items.length; i += size) {
    if (!until()) return { results, rest: items.slice(i) };
    results.push(...await work(items.slice(i, i + size)));
  }
  return { results, rest: [] };
}`),
    D(B('اكتب `review(workflow)`: لكل عقدة Code (‏`type` هو `n8n-nodes-base.code`) في `workflow.nodes` أعد `{ name, notes }`، بهذه الملاحظات وبهذا الترتيب: ‏`name` إن كان اسمها `Code` أو `Code` ورقماً، و`secret` إن كان في `parameters.jsCode` نص بين علامتي اقتباس يبدأ بـ`sk_` أو `token_` وبعده 12 حرفاً أو رقماً على الأقل، و`order` إن كانت On Error هي `continueRegularOutput`. اترك التي بلا ملاحظات.', 'Write `review(workflow)`: for each Code node (its `type` is `n8n-nodes-base.code`) in `workflow.nodes` return `{ name, notes }`, with these notes in this order: `name` if it is called `Code`, or `Code` and a number, `secret` if the `parameters.jsCode` has a quoted text that begins with `sk_` or `token_` and has at least 12 letters or digits after it, and `order` if On Error is `continueRegularOutput`. Leave out those without notes.'),
      `function review(workflow) {
  return workflow.nodes.map(node => ({ name: node.name, notes: node.name.startsWith("Code") ? ["name"] : [] }));
}`,
      { test: `const node = (name, jsCode, more) => ({ name, type: "n8n-nodes-base.code", parameters: { jsCode }, ...more });
expect(review({ nodes: [{ name: "Code", type: "n8n-nodes-base.set", parameters: {} }, node("Code", "return []"), node("Code12", "return []"), node("Code of the branch", "return []")] }), [{ name: "Code", notes: ["name"] }, { name: "Code12", notes: ["name"] }], "names");
expect(review({ nodes: [node("Ask", "const k = 'sk_abcdefghijkl';"), node("Send", 'x("token_1234567890AB")'), node("Fine", "const sk_abcdefghijklmnop = 1;"), node("Short", "'sk_abc'")] }), [{ name: "Ask", notes: ["secret"] }, { name: "Send", notes: ["secret"] }], "secrets");
expect(review({ nodes: [node("Code2", "\`sk_abcdefghijkl\`", { onError: "continueRegularOutput" }), node("Good", "", { onError: "continueErrorOutput" })] }), [{ name: "Code2", notes: ["name", "secret", "order"] }], "all three, in this order");
expect(review({ nodes: [] }), [], "no nodes");` },
      [B('الاسم: ‏`/^Code\\d*$/`. والسر: ‏`` /["\'`](?:sk|token)_[A-Za-z0-9]{12,}/ ``.', 'The name: `/^Code\\d*$/`. The secret: `` /["\'`](?:sk|token)_[A-Za-z0-9]{12,}/ ``.'), B('ابنِ قائمة من أزواج `[شرط, اسم]`، ثم `filter` و`map`.', 'Build a list of pairs `[condition, name]`, and then `filter` and `map`.')],
      `function review(workflow) {
  return workflow.nodes.filter(node => node.type === "n8n-nodes-base.code").map(node => {
    const notes = [
      [/^Code\\d*$/.test(node.name), "name"],
      [/["'\`](?:sk|token)_[A-Za-z0-9]{12,}/.test(node.parameters.jsCode), "secret"],
      [node.onError === "continueRegularOutput", "order"],
    ].filter(([yes]) => yes).map(([, note]) => note);
    return { name: node.name, notes };
  }).filter(one => one.notes.length > 0);
}`)
  ],
  code: [
    C(B('عقدة تسأل خدمة عن كل صف، خمسة في كل مرة', 'A node that asks a service about each row, five at a time'), `// Code node “Ask the courier where each order is”, mode: Run Once for All Items
// In:  orders { order }
// Out: the same orders with { state }, or with { problem } if there was no answer. An If node after it takes them apart
// The service needs a key? Then use an HTTP Request node with Credentials, and not this one

const URL_OF_COURIER = "https://courier.example/track", AT_ONCE = 5, TRIES = 3, LIMIT = 0.5;
const AGAIN = [429, 502, 503, 504], wait = ms => new Promise(done => setTimeout(done, ms));

const ask = async order => {
  for (let n = 1; ; n += 1) {
    let status, pause = n;
    try {
      const { statusCode, headers, body } = await this.helpers.httpRequest({ url: URL_OF_COURIER, qs: { order }, timeout: 10_000, returnFullResponse: true, ignoreHttpStatusErrors: true });
      if (statusCode < 400) return body;
      status = statusCode; pause = Number(headers["retry-after"]) || n;
    } catch (error) { status = error.code ?? error.message; }                      // no answer at all
    if (n === TRIES || (typeof status === "number" && !AGAIN.includes(status))) throw new Error(\`the courier: \${status}, after \${n} tries\`);
    await wait(Math.min(pause, 30) * 1000);
  }
};

const items = $input.all(), result = [];
let next = 0;
const worker = async () => {
  while (next < items.length) {
    const i = next++, item = items[i];
    try { const { state } = await ask(item.json.order); result[i] = { ...item, json: { ...item.json, state } }; }
    catch (error) { result[i] = { ...item, json: { ...item.json, problem: error.message } }; }
  }
};
await Promise.all(Array.from({ length: Math.min(AT_ONCE, items.length) }, worker));

const bad = result.filter(item => item.json.problem);
if (bad.length > result.length * LIMIT) throw new Error(\`\${bad.length} of \${result.length} have no answer. The first: \${bad[0].json.problem}\`);
return result;`, { show: 1, lang: 'js' })
  ],
  words: [
    W('error output', 'مخرج ثانٍ تخرج منه الصفوف التي فشلت', 'a second output for the rows that failed', 'Connect the error output to a table of rejected rows.'),
    W('partial failure', 'بعض الصفوف فشل، والباقي نجح', 'some rows failed, and the others did not', 'A partial failure should not stop the night.'),
    W('attachment', 'ملف مرفق برسالة', 'a file that comes with a message', 'The branch sends its orders as an attachment.'),
    W('batch size', 'عدد الصفوف في كل دفعة', 'the number of rows in each batch', 'A batch size of 200 is enough here.'),
    W('built-in node', 'عقدة جاهزة تقول باسمها ما تفعله', 'a ready node whose name says what it does', 'A built-in node is easier to read than code.'),
    W('take over', 'أن يكمل شخص آخر ما بدأته أنت', 'to go on with work that somebody else began', 'With good names, anybody can take over the workflow.')
  ],
  read: [
    R('n8n: error handling', 'https://docs.n8n.io/flow-logic/error-handling/', 'اقرأ عن Error Trigger: ‏workflow آخر يعمل حين يفشل هذا.', 'Read about the Error Trigger: another workflow that runs when this one fails.'),
    R('n8n: Loop Over Items', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/', 'اقرأ متى تحتاج إليها، ومتى لا: أكثر العقد تمر على كل الصفوف وحدها.', 'Read when you need it and when you do not: most nodes go over all the rows by themselves.')
  ],
  challenge: B('خذ الكود الكامل أعلاه، وجرّبه في غرفتك **قبل** أن تضعه في n8n. اكتب `helpers.httpRequest` لا تسأل أحداً: لكل طلب قائمة أجوبة، فيها 200 و404 و429 مع `retry-after`، وخطأ `ECONNREFUSED`، وجواب يتأخر. ثم افحص خمسة أشياء بأمثلة: الصفوف تعود بالترتيب نفسه، ولا يوجد أكثر من خمسة أسئلة معاً (عدّها)، و404 تُسأل مرة واحدة فقط، والصف الذي بلا جواب يحمل رقم طلبه، وحين تفشل كل الصفوف ترمي العقدة. بعدها انسخ الكود إلى n8n، واسأل خدمة حقيقية. هل وجدت شيئاً لم تقله الغرفة؟',
        'Take the full code above, and try it in your room **before** you put it into n8n. Write an `helpers.httpRequest` that asks nobody: for each order it has a list of answers, with a 200, a 404, a 429 with a `retry-after`, an error `ECONNREFUSED`, and an answer that comes late. Then check five things with examples: the rows come back in the same order, there are never more than five questions at once (count them), a 404 is asked only once, a row without an answer still has its order number, and when all rows fail the node throws. After that, copy the code into n8n, and ask a real service. Did you find something that the room did not tell you?'),
  quiz: [
    Q(B('عقدة All Items، وOn Error هو error output. رمى الصف السابع من مئة. ما الذي يخرج؟', 'A node in All Items, with an error output. Row seven of a hundred threw. What comes out?'), [
      B('‏`error` واحد، بلا أي صف من المئة', 'one `error`, and none of the hundred rows'),
      B('‏99 صفاً من الأول، وواحد من الثاني', '99 rows from the first output, and one from the second'),
      B('الصفوف الستة التي سبقته فقط', 'only the six rows before it'),
      B('المئة كلها، وفي السابع `error`', 'all hundred, with an `error` in row seven')
    ], B('العقدة كلها استدعاء واحد. التقط في الداخل، صفاً صفاً.', 'The whole node is a single call. Catch it inside, row by row.')),
    Q(B('ما الخطر في قيمة Continue البسيطة؟', 'What is the danger of the plain Continue?'), [
      B('سجل `{ error }` يكمل بين الصفوف الجيدة', 'a record `{ error }` goes on among the good rows'),
      B('الـworkflow يتوقف عند أول خطأ', 'the workflow stops at the first mistake'),
      B('الصف السيئ يُعاد إلى أن ينجح', 'the bad row is repeated until it works'),
      B('الصفوف الجيدة تخرج من المخرج الثاني', 'the good rows leave by the second output')
    ], B('والعقدة التالية تحسبه كصف عادي. استعمل المخرج الثاني.', 'The next node counts it as a normal row. Use the second output.')),
    Q(B('عقدة ترسل A ثم B ثم C، وفشلت C مرة. ‏Retry On Fail مفعّل. ماذا استقبل الخادم؟', 'A node sends A, B and C, and C failed once. Retry On Fail is on. What did the server receive?'), [
      '`A B C A B C`',
      '`A B C C`',
      '`A B C`',
      '`A A B B C C`'
    ], B('الخيار يعيد العقدة كلها، فيصل A وB مرتين. أعد الطلب الواحد في الكود.', 'The option repeats the whole node, so A and B arrive twice. Repeat the one request in your code.')),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "\\uFEFForder;total";\nconst [first] = text.split(";");\nconsole.log(first === "order", first.length);\n```', 'What is printed?\n\n```js\nconst text = "\\uFEFForder;total";\nconst [first] = text.split(";");\nconsole.log(first === "order", first.length);\n```'), ['false 6'], B('العلامة التي لا تُرى صارت جزءاً من الاسم. احذفها قبل التقطيع.', 'The mark that you cannot see became a part of the name. Remove it before you cut.'), {}),
    T(B('كل سؤال يأخذ 200 ملي ثانية، وعندك 20 سؤالاً، خمسة في كل مرة. ماذا يُطبع؟\n\n```js\nconst questions = 20, atOnce = 5, ms = 200;\nconsole.log(Math.ceil(questions / atOnce) * ms);\n```', 'Each question takes 200 milliseconds, and there are 20 of them, five at a time. What is printed?\n\n```js\nconst questions = 20, atOnce = 5, ms = 200;\nconsole.log(Math.ceil(questions / atOnce) * ms);\n```'), ['800'], B('أربع مجموعات، كل واحدة 200. وقسنا 870 في n8n الحقيقي.', 'Four groups of 200 each. In the real n8n we measured 870.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst rows = [{ total: 40 }, { error: "price is “free”" }, { total: 60 }];\nconst sum = rows.reduce((all, row) => all + (row.total ?? 0), 0);\nconsole.log(sum / rows.length);\n```', 'What is printed?\n\n```js\nconst rows = [{ total: 40 }, { error: "price is “free”" }, { total: 60 }];\nconst sum = rows.reduce((all, row) => all + (row.total ?? 0), 0);\nconsole.log(sum / rows.length);\n```'), ['33.333333333333336'], B('سجل الخطأ حُسب صفاً، فنزل المتوسط من 50. افصل الأخطاء قبل الحساب.', 'The record of the error was counted as a row, so the average fell from 50. Take the errors out before you calculate.'), {}),
    Q(B('أين تضع مفتاح الخدمة؟', 'Where do you put the key of a service?'), [
      B('في Credentials، مع عقدة HTTP Request', 'in Credentials, with an HTTP Request node'),
      B('في أول سطر من الكود، باسم واضح', 'in the first line of the code, with a clear name'),
      B('في ذاكرة الـworkflow الثابتة', 'in the static data of the workflow'),
      B('في صف يأتي من العقدة السابقة', 'in a row from the node before')
    ], B('الكود والذاكرة والصفوف كلها تظهر في التصدير أو في سجل التشغيل.', 'The code, the memory and the rows all show up in an export or in the log of a run.')),
    Q(B('تريد إبقاء الطلبات التي فوق 100 فقط. ما الأفضل؟', 'You want to keep only the orders above 100. What is best?'), [
      B('عقدة Filter جاهزة', 'a ready Filter node'),
      B('عقدة Code فيها `filter`', 'a Code node with a `filter`'),
      B('خادم صغير تسأله بـHTTP', 'a small server that you ask over HTTP'),
      B('عقدة Code في وضع Each Item', 'a Code node in the mode Each Item')
    ], B('يفهمها من لا يبرمج، ويستطيع أن يغيّر الرقم بدونك.', 'Somebody who does not program can read it, and can change the number without you.')),
    O(B('رتّب ما تفعله عقدة تسأل خدمة عن صف.', 'Put in order what a node does when it asks a service about a row.'), [
      B('السؤال بمهلة', 'ask, with a time limit'),
      B('قراءة رقم الجواب', 'read the number of the answer'),
      B('هل ينفع أن أعيد؟', 'is it any use to try again?'),
      B('الانتظار كما طلب الخادم', 'wait as the server asked'),
      B('المحاولة مرة أخرى', 'try one more time'),
      B('كتابة `problem` في الصف', 'write a `problem` into the row')
    ], B('الانتظار قبل الإعادة، والحد لعدد المحاولات، ثم صف يقول ما به.', 'Wait before you repeat, keep to a number of attempts, and then the row says what is wrong.'))
  ]
};
