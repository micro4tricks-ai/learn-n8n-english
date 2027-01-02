// JavaScript week 19, day 3 — files that do not fit: a letter cut in two, a function that gives one row after another, a chain of steps, what you keep, and how far you got.
// Measured 2027-01-02 in Node 24 on Windows 11 (6 cores, 16 GB, a fast disk) with a CSV of 103 MB and two million rows. Another computer gives other numbers; the order of them stays.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ملفات لا تدخل في الذاكرة', 'Files that do not fit into memory'),
  goal: B('تقرأ ملف CSV من أي حجم بذاكرة ثابتة: قطع ومولّدات وسلسلة، وتعرف ما تحتفظ به، وتكمل من حيث توقف العمل.',
        'You read a CSV of any size with a memory that stays the same: chunks, generators and a chain. You know what to keep, and you go on where the work stopped.'),
  learn: [
    L(B('حرف مقطوع من وسطه', 'A letter cut in two'),
      B('في الأسبوع 16 قرأت ملفاً ضخماً سطراً سطراً بـ`readline`. يعمل مع سجل أو قائمة. **ومع CSV يكسر صفين كل حين:** سطر جديد داخل اقتباس عنده نهاية سطر.\n\nفنعود خطوة. القرص لا يعطي أسطراً، بل **قطعاً** من 64 كيلوبايت. يقطع حيث وصل: في وسط صف، أو وسط اسم، بل **في وسط حرف**. فالحرف العربي بايتان في UTF-8:\n\n```text\n... 31 2c d8 b1 d9 | 8a d9 85 0a ...\n                   ^ the chunk ends here\n```\n\nمن يحوّل كل قطعة وحدها يجد نصف حرف في آخرها، ونصفه في أول التالية: `��`. لا خطأ، واسم واحد من كل بضعة آلاف فيه علامة غريبة.\n\n**الحل أن يتذكر المحوّل:** ‏`TextDecoder` واحد للملف كله، ومع كل قطعة `{ stream: true }`: «ستأتي بقية». يحتفظ بالنصف إلى القطعة التالية. ونداء أخير بلا شيء يقول «انتهى».\n\n**وهذا درس اليوم كله:** أي شيء يعمل على قطع يحتاج إلى **حال يبقى بين القطع**. نصف حرف، أو نصف حقل، أو «نحن داخل اقتباس».\n\nملاحظة: ‏`createReadStream(path, "utf8")` يفعل هذا عنك. لكنه لا يشكو من بايتات خاطئة، و`TextDecoder` مع `fatal` يشكو.',
        'In week 16 you read a huge file line by line with `readline`. That works for a log or a list. **And with CSV it breaks a row now and then:** a line break inside quotes is for it the end of a line.\n\nSo we go one step back. The disk gives no lines but **chunks** of 64 kilobytes. It cuts wherever it got to: in the middle of a row, in the middle of a name, and even **in the middle of a letter**. For an Arabic letter takes two bytes in UTF-8:\n\n```text\n... 31 2c d8 b1 d9 | 8a d9 85 0a ...\n                   ^ the chunk ends here\n```\n\nWhoever converts each chunk by itself finds half a letter at its end, and the other half at the start of the next: `��`. There is no error, and one name in some thousands has a strange mark in it.\n\n**The way out is a converter that remembers:** one `TextDecoder` for the whole file, and with each chunk a `{ stream: true }`: “there is more to come”. It keeps the half until the next chunk. And a last call with nothing says “that was all”.\n\n**And this is the lesson of the whole day:** whatever works on chunks needs a **state that lives on between them**. Half a letter, half a field, or “we are inside quotes”.\n\nA note: `createReadStream(path, "utf8")` does this for you. But it does not complain about wrong bytes, and a `TextDecoder` with `fatal` does.'),
      `const bytes = new TextEncoder().encode("1,\\u0631\\u064a\\u0645\\n2,Maha\\n");           // three Arabic letters, two bytes each
const cut = size => Array.from({ length: Math.ceil(bytes.length / size) }, (_, i) => bytes.slice(i * size, (i + 1) * size));
const lost = text => [...text].filter(c => c === "\\uFFFD").length;

for (const size of [4, 5, 7]) {
  const careless = cut(size).map(chunk => new TextDecoder().decode(chunk)).join("");           // a new one each time: it forgets
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const careful = cut(size).map(chunk => decoder.decode(chunk, { stream: true })).join("") + decoder.decode();
  console.log(\`chunks of \${size}: careless lost \${lost(careless)}, careful lost \${lost(careful)}, letters \${careful.length}\`);
}
const half = new TextDecoder("utf-8", { fatal: true });
half.decode(bytes.slice(0, 3), { stream: true });                                  // the file was cut off in the middle of a letter
try { half.decode(); } catch (error) { console.log("at the end:", error.name); }`,
      B('جُرّب البرنامج على ملف صغير، فجاء في قطعة واحدة وعمل. على الملف الحقيقي انكسر اسم من كل ثلاثة آلاف، وعاد طرد إلى المخزن.', 'The program was tried on a small file, which came as one chunk, and it worked. On the real one a name in three thousand was broken, and a parcel came back to the store.'), { run: 'js' }),
    L(B('دالة تعطي واحداً بعد واحد', 'A function that gives one after another'),
      B('دالة عادية تعيد كل شيء مرة واحدة: قائمة من مليوني صف. نريد دالة تعطي **صفاً**، وتنتظر حتى يُطلب التالي. اسمها **مولّد** (generator)، وعلامتها نجمة:\n\n```js\nfunction* threeCups() {\n  yield "first";          // gives it, and stops here\n  yield "second";         // goes on from here when the next is asked for\n  yield "third";\n}\nfor (const cup of threeCups()) console.log(cup);\n```\n\n‏`yield` تعطي قيمة و**توقف الدالة في مكانها**، ومتغيراتها محفوظة. و`for…of` تطلب التالي. إن خرجت الحلقة بـ`break` لم يعمل الباقي أبداً.\n\n**ومع شيء يأتي ببطء:** ‏`async function*`، وتقرؤها بـ`for await`. وداخلها تقرأ غيرها. و`yield*` تعطي كل ما في مولّد آخر.\n\nفقارئ الملفات الضخمة هو قارئ اليوم الأول نفسه، مع تغييرين: يأكل قطعاً لا نصاً كاملاً، و`yield row` مكان `rows.push(row)`.\n\n**وفرق صغير له ثمن.** في اليوم الأول نظرنا إلى الحرف التالي: هل بعد `"` علامة أخرى؟ الآن قد يكون الحرف التالي **في القطعة التالية**. فنتذكر: «رأيت علامة، ولا أعرف معناها بعد».\n\nوقطعنا ملف التجربة إلى قطع من حرف واحد. إن عمل كذلك، عمل مع أي قطع.',
        'A usual function gives everything back at once: a list of two million rows. We want one that gives **a row**, and waits until somebody asks for the next. It is called a **generator**, and its sign is a star:\n\n```js\nfunction* threeCups() {\n  yield "first";          // gives it, and stops here\n  yield "second";         // goes on from here when the next is asked for\n  yield "third";\n}\nfor (const cup of threeCups()) console.log(cup);\n```\n\nA `yield` gives a value and **stops the function where it is**, with its variables kept. And the `for…of` asks for the next. If the loop leaves with a `break`, the rest is never done.\n\n**And for something that comes slowly:** `async function*`, and you read it with `for await`. Inside it you can read another one. And `yield*` gives all that is in another generator.\n\nSo the reader for huge files is the reader of day one, with two changes: it eats chunks and not a whole text, and there is a `yield row` in the place of `rows.push(row)`.\n\n**And there is a small difference that costs something.** On day one we looked at the next letter: does another mark follow the `"`? Now the next letter may be **in the next chunk**. So we remember: “I saw a mark, and do not know yet what it means”.\n\nAnd we cut the file for the trial into chunks of one letter. If it works that way, it works with any chunks.'),
      `async function* rowsOf(chunks, separator = ",") {
  let row = [], field = "", quoted = false, mark = false;        // mark: a " inside quotes, and we do not know yet what it means
  for await (const text of chunks) {
    for (const c of text) {
      if (mark) {
        mark = false;
        if (c === '"') { field += '"'; continue; }             // "" was one quotation mark
        quoted = false;                                          // it was the end of the quotes, and c is still to be read
      }
      if (quoted) { if (c === '"') mark = true; else field += c; }
      else if (c === '"' && field === "") quoted = true;
      else if (c === separator) { row.push(field); field = ""; }
      else if (c === "\\n") { row.push(field); yield row; row = []; field = ""; }
      else if (c !== "\\r") field += c;
    }
  }
  if (quoted && !mark) throw new Error("the file ends inside quotes: it was cut off");
  if (field !== "" || row.length > 0) { row.push(field); yield row; }
}
async function main() {
  const text = 'id,note\\r\\n1,"said ""soon"", and\\nleft"\\r\\n2,""\\r\\n3,end', cut = size => Array.from({ length: Math.ceil(text.length / size) }, (_, i) => text.slice(i * size, (i + 1) * size));
  for (const size of [1, 7, 1000]) {
    const rows = [];
    for await (const row of rowsOf(cut(size))) rows.push(row);
    console.log(\`chunks of \${size}:\`, JSON.stringify(rows));
  }
  let chunks = 0;
  const counted = function* () { for (const one of cut(10)) { chunks += 1; yield one; } };
  for await (const row of rowsOf(counted())) { console.log("the first row:", row); break; }
  console.log("chunks that were read for it:", chunks, "of", cut(10).length);
}
main();`,
      B('نسي أحدهم أن العلامتين `""` قد تنقسمان بين قطعتين. ملف واحد من أربعين فشل، ونجح حين أُعيد بعد إضافة سطر في أوله.', 'Somebody forgot that the two marks `""` may end up in two chunks. One file in forty failed, and worked when it was sent again with one more line at its start.'), { run: 'js' }),
    L(B('سلسلة، وفي آخرها من يبطئ', 'A chain, and the slow one at its end'),
      B('قراءة، ثم صفوف، ثم تنظيف، ثم كتابة. كل خطوة مولّد يأكل ما قبله. و`pipeline` من الأسبوع 16 تقبل المولّدات بين طرفيها:\n\n```js\nawait pipeline(createReadStream("sales.csv"), rowsOf, clean, toLines, createWriteStream("clean.csv.part"));\n```\n\nلا تكتب حلقة. ولا تمر في الذاكرة إلا بضعة صفوف. **وإن فشلت أي خطوة** أغلقت كل الملفات ورمت الخطأ.\n\n**قسناها** على ملف من 103 ميغابايت فيه مليونا صف:\n\n| الطريقة | الذاكرة | الوقت |\n|---|---|---|\n| ‏`readFile`، ثم كل الصفوف في قائمة | 1,079 م.ب | 9 ث |\n| ‏`readline` مع `split` | 90 م.ب | 7 ث، **والمجموع `NaN`** |\n| القراءة صفاً صفاً، وجمع كل فرع | 93 م.ب | 10 ث |\n| السلسلة كلها، مع ملف جديد | 125 م.ب | 10 ث |\n\n**ليست أسرع، بل أصغر.** والثاني أسرعها، وهو خطأ: في الملف ألفا اسم فيها فاصلة، وسطر واحد منها يكفي ليفسد المجموع. والأول يعمل اليوم، ويموت حين يصير الملف عشرة أضعافه.\n\n**ومن يضبط السرعة؟** القرص يقرأ أسرع مما تكتب الشبكة. من يكتب `out.write(line)` في حلقة ولا ينتظر يجمع كل ما لم يُكتب بعد **في الذاكرة**. ‏`write` تعيد `false`: «امتلأت، انتظر». و`pipeline` تسمعها وتوقف القراءة. يسمى هذا **الضغط الخلفي**، وهو أهم سبب لاستعمالها.',
        'Reading, then rows, then cleaning, then writing. Each step is a generator that eats the one before it. And the `pipeline` of week 16 takes generators between its two ends:\n\n```js\nawait pipeline(createReadStream("sales.csv"), rowsOf, clean, toLines, createWriteStream("clean.csv.part"));\n```\n\nYou write no loop. Only a few rows are in the memory at any time. **And if any step fails,** it closes all files and throws the error.\n\n**We measured it** on a file of 103 megabytes with two million rows:\n\n| The way | Memory | Time |\n|---|---|---|\n| a `readFile`, and then all rows in a list | 1,079 MB | 9 s |\n| `readline` with a `split` | 90 MB | 7 s, **and the sum is `NaN`** |\n| reading row by row, with a sum for each branch | 93 MB | 10 s |\n| the whole chain, with a new file | 125 MB | 10 s |\n\n**It is not faster, but smaller.** And the second is the fastest, and wrong: two thousand names in the file have a comma in them, and a single one of those lines is enough to spoil the sum. And the first works today, and dies when the file is ten times as long.\n\n**And who sets the speed?** The disk reads faster than a network writes. Whoever writes `out.write(line)` in a loop and does not wait, collects all that is not written yet **in the memory**. The `write` returns `false`: “I am full, wait”. A `pipeline` hears that, and stops the reading. This is called **backpressure**, and it is the best reason to use one.'),
      `import { createReadStream, createWriteStream } from "node:fs";
import { readFile, rename, writeFile } from "node:fs/promises";
import { Writable } from "node:stream";
import { pipeline } from "node:stream/promises";

await writeFile("sales.csv", "id,branch,bags\\n" + Array.from({ length: 20_000 }, (_, i) => \`\${i + 1},\${["Olaya", "Malqa", "Airport"][i % 3]},\${i % 7}\\n\`).join(""));

async function* linesOf(chunks) {                                          // the small one: a file without quotes
  let rest = "";
  for await (const chunk of chunks) { const lines = (rest + chunk).split("\\n"); rest = lines.pop(); yield* lines; }
  if (rest) yield rest;
}
async function* onlyMalqa(lines) {
  let first = true;
  for await (const line of lines) { if (first || line.split(",")[1] === "Malqa") yield \`\${line}\\r\\n\`; first = false; }
}
await pipeline(createReadStream("sales.csv", "utf8"), linesOf, onlyMalqa, createWriteStream("malqa.csv.part"));
await rename("malqa.csv.part", "malqa.csv");                              // whole, or not there at all
console.log((await readFile("malqa.csv", "utf8")).split("\\r\\n").length - 2, "rows of Malqa");

const slow = () => { let most = 0; const out = new Writable({ write(chunk, encoding, done) { most = Math.max(most, out.writableLength); setTimeout(done, 5); } }); return { out, most: () => most }; };
const pieces = function* () { for (let i = 0; i < 100; i += 1) yield "x".repeat(10_000); };           // a million letters in all

const patient = slow(), careless = slow();
await pipeline(pieces, patient.out);
for (const piece of pieces()) careless.out.write(piece);                    // it returns false from the second on, and nobody looks
await new Promise(ready => careless.out.end(ready));
console.log(\`waiting in the memory at most: \${patient.most()} bytes with pipeline, and \${careless.most()} without\`);`,
      B('كتب البرنامج إلى خدمة بعيدة بلا انتظار. عمل على جهازه شهراً. في الخادم، بذاكرة أصغر، مات كل ليلة عند الصف نفسه تقريباً.', 'The program wrote to a distant service without waiting. On the computer of its author it worked for a month. On the server, with less memory, it died each night at nearly the same row.'), { node: 1 }),
    L(B('ما الذي تحتفظ به؟', 'What do you keep?'),
      B('تقرأ صفاً صفاً، ثم تكتب `all.push(row)` في آخر الحلقة. وعدنا إلى البداية. فالسؤال الحقيقي: **ما الذي يجب أن يبقى بعد أن يمر الصف؟**\n\n| تريد | تحتفظ بـ | مليونا صف |\n|---|---|---|\n| مجموعاً، أو عدداً، أو أكبر قيمة | رقم | لا شيء |\n| مجموع كل فرع | ‏`Map`: سطر لكل فرع | لا شيء |\n| أكبر عشرة | قائمة من عشرة | لا شيء |\n| هل تكرر رقم الطلب؟ | ‏`Set` بكل الأرقام | قسناها: 263 م.ب بدل 93 |\n| ترتيب الملف كله | كل شيء | ليس هكذا |\n\n**الأول إلى الثالث حجمها لا يتبع طول الملف.** والرابع ينمو معه: مقبول لمليونين، لا لمئتي مليون.\n\n**والأخير، الترتيب؟** اسأل أولاً: هل تحتاج إليه؟ أكثر من يريد «مرتباً» يريد أكبر عشرة. وإن احتجت حقاً فهذا عمل قاعدة بيانات، وتأتي في الأسبوع 33.\n\n**وملفان معاً؟** المبيعات ضخمة، والأصناف 40 سطراً. اقرأ **الصغير كله** في `Map`، ثم مرّر الكبير صفاً صفاً، وخذ لكل صف سعره. لا تفعل العكس.\n\n**والمتوسط؟** لا تحتفظ بالقيم: احتفظ بالمجموع والعدد، واقسم في الآخر. ولا تحسب **متوسط المتوسطات:** فرع باع كيسين وفرع باع ألفين لا يزنان الشيء نفسه.',
        'You read row by row, and then write `all.push(row)` at the end of the loop. And we are back where we began. So the real question is: **what has to stay when the row has passed?**\n\n| You want | You keep | Two million rows |\n|---|---|---|\n| a sum, a count, or the largest value | a number | nothing |\n| the sum of each branch | a `Map`: one line for each branch | nothing |\n| the largest ten | a list of ten | nothing |\n| did an order number come twice? | a `Set` with all numbers | we measured it: 263 MB and not 93 |\n| the whole file in order | everything | not this way |\n\n**The size of the first three does not follow the length of the file.** The fourth grows with it: fine for two million, and not for two hundred million.\n\n**And the last one, sorting?** Ask first: do you need it? Most who want it “sorted” want the largest ten. And if you really do, it is work for a database, and that comes in week 33.\n\n**And two files together?** The sales are huge, and the items are 40 lines. Read **the small one as a whole** into a `Map`, and then let the large one pass row by row, and get the price for each row. Do not do it the other way round.\n\n**And the average?** Do not keep the values: keep the sum and the count, and divide at the end. And do not work out **the average of averages:** a branch that sold two bags and one that sold two thousand do not weigh the same.'),
      `const prices = new Map([["House blend", 9200], ["Decaf", 10000], ["Gift box", 15000]]);      // the small file, as a whole
const sales = function* () {                                                               // the large one, one at a time
  for (let i = 0; i < 200_000; i += 1) yield { id: i === 150_000 ? 7 : i + 1, branch: i % 1000 === 0 ? "Airport" : "Olaya", item: ["House blend", "Decaf", "Gift box"][i % 3], bags: i % 1000 === 0 ? 40 : 1 + i % 3 };
};
const byBranch = new Map(), largest = [], seen = new Set();
let twice = 0;
for (const { id, branch, item, bags } of sales()) {
  const total = prices.get(item) * bags, one = byBranch.get(branch) ?? { count: 0, sum: 0 };
  byBranch.set(branch, { count: one.count + 1, sum: one.sum + total });
  if (largest.length < 3 || total > largest.at(-1).total) { largest.push({ id, total }); largest.sort((a, b) => b.total - a.total); largest.length = Math.min(largest.length, 3); }
  if (seen.has(id)) twice += 1; else seen.add(id);
}
const averages = [...byBranch].map(([branch, { count, sum }]) => [branch, sum / count / 100]);
const all = [...byBranch.values()].reduce((a, b) => ({ count: a.count + b.count, sum: a.sum + b.sum }));
console.log(Object.fromEntries(averages.map(([branch, value]) => [branch, value.toFixed(2)])));
console.log("the average of all sales:", (all.sum / all.count / 100).toFixed(2), "| the average of the averages:", (averages.reduce((sum, [, value]) => sum + value, 0) / averages.length).toFixed(2));
console.log("largest:", largest, "| twice:", twice);
console.log("kept:", byBranch.size, "branches,", largest.length, "sales and", seen.size, "numbers");`,
      B('أُخذ متوسط متوسطات الفروع، فبدا أن الزبون يدفع ضعف ما يدفع. رُفع الحد الأدنى للتوصيل المجاني، وقلّت الطلبات.', 'The average of the branch averages was taken, and it looked as if a customer paid twice as much as in truth. The limit for free delivery went up, and the orders went down.'), { run: 'js' }),
    L(B('أين وصلت؟', 'How far did you get?'),
      B('عمل من ثانيتين يفشل فتعيده. عمل من ساعتين يفشل بعد ساعة وخمسين دقيقة، فماذا تفعل؟\n\n**1. أظهر التقدم.** حجم الملف معروف، والقطع تُعد: 41%. اكتبه إلى `stderr`، مرة كل ثانيتين لا كل صف. الطباعة أبطأ من القراءة.\n\n**2. أرسل مجموعات، لا واحداً واحداً.** مليون صف إلى خدمة، صفاً في كل طلب، بعُشر ثانية: **أكثر من يوم.** مئة في كل طلب: ربع ساعة ونحوها. ودالة صغيرة تجمع: `inGroups(rows, 100)`. **والمجموعة الأخيرة أقصر، ويُنسى إرسالها.**\n\n**3. اكتب إلى أين وصلت**، بعد كل مجموعة نجحت: `{"done": 41200}`. وعند البدء من جديد تخطَّ هذا العدد.\n\n**وماذا لو توقف بين الإرسال والكتابة؟** أُرسلت المجموعة، ولم يُكتب أنها أُرسلت، فتُرسل مرتين. لا مهرب من هذا: إما مرتين وإما ولا مرة. فاختر **مرتين**، واجعل الطرف الآخر يعرف الرقم: مفتاح لكل مجموعة، كما في الأسبوع الماضي.\n\n**4. وافحص أنه الملف نفسه.** من يكمل عند الصف 41,200 في ملف تغيّر منذ الأمس، يتخطى صفوفاً لم تُرسل. احفظ بجانب العدد حجم الملف ووقت تغييره. اختلفا؟ ابدأ من الأول، أو اسأل.\n\n**5. والمرفوض يُكتب وقت رفضه** في ملفه، لا في قائمة تضيع مع التوقف.',
        'Work of two seconds fails, and you do it again. Work of two hours fails after an hour and fifty minutes: and now?\n\n**1. Show how far you are.** The size of the file is known, and the chunks can be counted: 41%. Write it to `stderr`, once in two seconds and not for each row. Printing is slower than reading.\n\n**2. Send groups, and not one by one.** A million rows to a service, one row in each request, at a tenth of a second: **more than a day.** With a hundred in each it is a quarter of an hour or so. And a small function collects them: `inGroups(rows, 100)`. **The last group is shorter, and people forget to send it.**\n\n**3. Write down how far you got,** after each group that went well: `{"done": 41200}`. And when you start again, skip that many.\n\n**And what if it stops between the sending and the writing?** The group was sent, and it was not noted down, so it is sent twice. There is no way around this: it is either twice or not at all. So choose **twice**, and let the other side know the number: a key for each group, as last week.\n\n**4. And check that it is the same file.** Whoever goes on at row 41,200 in a file that has changed since yesterday, skips rows that were never sent. Keep the size and the time of the last change next to the number. Are they different? Begin at the start, or ask.\n\n**5. And what is rejected is written down when it happens,** into its own file, and not into a list that is lost when the program stops.'),
      `async function* inGroups(rows, size) {
  let group = [];
  for await (const row of rows) { group.push(row); if (group.length === size) { yield group; group = []; } }
  if (group.length > 0) yield group;                                    // the last one is shorter
}
const service = { groups: new Map(), calls: 0, async take(key, rows) { this.calls += 1; if (!this.groups.has(key)) this.groups.set(key, rows); } };      // it knows the key

async function sendAll(file, notes, failAt = Infinity) {
  const same = notes.size === file.rows.length && notes.changed === file.changed, skip = same ? notes.done : 0;
  let n = 0;
  async function* rest() { for (const row of file.rows) { n += 1; if (n > skip) yield row; } }
  let done = skip;
  for await (const group of inGroups(rest(), 100)) {
    await service.take(\`sales-\${done + 1}\`, group);
    if (service.calls === failAt) throw new Error(\`the power went off after \${service.calls} calls\`);       // sent, and not noted down
    done += group.length;
    Object.assign(notes, { size: file.rows.length, changed: file.changed, done });
  }
  return \`skipped \${skip}, sent \${done - skip}\`;
}
async function main() {
  const file = { rows: Array.from({ length: 1030 }, (_, i) => i + 1), changed: "2027-01-02T06:00" }, notes = {};
  try { await sendAll(file, notes, 5); } catch (error) { console.log(error.message, "| notes say", notes.done); }
  console.log(await sendAll(file, notes), "| calls:", service.calls);
  const all = [...service.groups.values()].flat();
  console.log("rows at the service:", all.length, "| different ones:", new Set(all).size, "| the last group has", [...service.groups.values()].at(-1).length);
  console.log("another file:", await sendAll({ ...file, changed: "2027-01-03T06:00" }, { ...notes }));
}
main();`,
      B('نُسيت المجموعة الأخيرة. كل ليلة بقي بين صف و99 صفاً لم تصل، ولم يعرف أحد، لأن العدد كان «قريباً من الصحيح».', 'The last group was forgotten. Each night between one and 99 rows did not arrive, and nobody knew, for the number was “nearly right”.'), { run: 'js' })
  ],
  practice: [
    P('اصنع ملف CSV من مليون صف بحلقة و`createWriteStream`، وانتظر `drain` حين تعيد `write` القيمة `false`.', 'Make a CSV with a million rows with a loop and `createWriteStream`, and wait for `drain` when `write` returns `false`.', '‏`await once(out, "drain")` من `node:events`. احذفها وراقب الذاكرة في مدير المهام.', 'An `await once(out, "drain")` from `node:events`. Take it out, and watch the memory in the task manager.'),
    P('اقرأ الملف نفسه بالطريقتين: `readFile` ثم صفاً صفاً، واطبع `process.resourceUsage().maxRSS`.', 'Read the same file in both ways: with `readFile`, and row by row, and print `process.resourceUsage().maxRSS`.', 'الرقم بالكيلوبايت. وشغّل كل طريقة في برنامج وحدها، وإلا قست الاثنتين معاً.', 'The number is in kilobytes. Run each way as a program of its own, or you measure both together.'),
    P('أعطِ قارئ الدرس الثاني قطعاً بطول عشوائي مئة مرة، وقارن الناتج في كل مرة.', 'Give the reader of lesson two chunks of random lengths a hundred times, and compare the result each time.', 'هذا أرخص اختبار لأي كود يعمل على قطع. خطأ الحدود يظهر في ثانية.', 'This is the cheapest test for any code that works on chunks. A mistake at the edges shows up within a second.'),
    P('أضف `throw` في وسط سلسلة `pipeline`، وانظر أي ملفات بقيت.', 'Put a `throw` into the middle of a `pipeline`, and look which files are left.', 'بقي `.part` وحده، والملف القديم سليم. ولهذا لا نكتب إلى الاسم الأخير مباشرة.', 'Only the `.part` is left, and the old file is sound. That is why we do not write to the final name at once.'),
    P('احسب: عندك 300 ألف صف، والخدمة تقبل 60 طلباً في الدقيقة. كم تحتاج بصف واحد في الطلب؟ وبمئتين؟', 'Work it out: you have 300 thousand rows, and the service takes 60 requests a minute. How long is it with one row each? And with two hundred?', 'نحو ثلاثة أيام ونصف، ثم 25 دقيقة. اسأل دائماً إن كانت الخدمة تقبل مجموعات.', 'About three and a half days, and then 25 minutes. Always ask whether the service takes groups.'),
    P('في المثال الخامس اجعل الملاحظة تُكتب قبل الإرسال لا بعده، وأوقفه في المكان نفسه.', 'In the fifth example write the note before the sending and not after it, and stop it at the same place.', 'الآن تضيع مجموعة كاملة بلا كلمة. مرتين أفضل من ولا مرة.', 'Now a whole group is lost without a word. Twice is better than not at all.')
  ],
  drills: [
    D(B('اكتب `decodeAll(chunks)`: ‏`chunks` قائمة `Uint8Array` من ملف UTF-8، وقد يُقطع حرف بين قطعتين. أعد النص كاملاً بلا BOM. وبايتات ليست UTF-8، أو نصف حرف في آخر الملف، ترمي خطأ.', 'Write `decodeAll(chunks)`: `chunks` is a list of `Uint8Array` from a UTF-8 file, and a letter may be cut between two of them. Return the whole text, without a BOM. Bytes that are no UTF-8, or half a letter at the end of the file, throw an error.'),
      `function decodeAll(chunks) {
  return chunks.map(chunk => new TextDecoder().decode(chunk)).join("");
}`,
      { test: `const bytes = text => new TextEncoder().encode(text), cut = (all, size) => Array.from({ length: Math.ceil(all.length / size) }, (_, i) => all.slice(i * size, (i + 1) * size));
const text = "1,\\u0631\\u064a\\u0645,\\u2615,\\u{1F600}\\n";
for (const size of [1, 2, 3, 5, 100]) expect(decodeAll(cut(bytes(text), size)), text, \`chunks of \${size}\`);
expect(decodeAll(cut(bytes("\\uFEFFid"), 1)), "id", "a BOM in three chunks"); expect(decodeAll([]), "", "nothing");
for (const [what, chunks] of [["half a letter at the end", [bytes("a\\u0631").slice(0, 2)]], ["bytes that are no UTF-8", [new Uint8Array([0x31, 0xd1]), new Uint8Array([0xed, 0xe3])]]]) { let said = "no error"; try { said = \`no error: \${decodeAll(chunks)}\`; } catch { said = "refused"; } expect(said, "refused", what); }` },
      [B('محوّل واحد قبل الحلقة، لا واحد لكل قطعة.', 'One decoder before the loop, and not one for each chunk.'), B('‏`decoder.decode(chunk, { stream: true })` لكل قطعة، ثم `decoder.decode()` في الآخر.', 'A `decoder.decode(chunk, { stream: true })` for each chunk, and then a `decoder.decode()` at the end.')],
      `function decodeAll(chunks) {
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  for (const chunk of chunks) text += decoder.decode(chunk, { stream: true });
  return text + decoder.decode();
}`),
    D(B('اكتب المولّد `rowsOf(chunks, separator)`: قطع نصية، ويعطي صفاً بعد صف. الاقتباس، و`""`، وسطر جديد داخله، و`\\r\\n`، كلها قد تنقسم بين قطعتين. وصف أخير بلا سطر جديد يُعطى. وملف ينتهي داخل اقتباس يرمي خطأ.', 'Write the generator `rowsOf(chunks, separator)`: it takes chunks of text, and gives one row after another. Quotes, a `""`, a line break inside them, and a `\\r\\n` may all be cut between two chunks. A last row without a line break is given too. And a file that ends inside quotes throws an error.'),
      `async function* rowsOf(chunks, separator = ",") {
  for await (const chunk of chunks) {
    for (const line of chunk.split("\\n")) yield line.split(separator);
  }
}`,
      { test: `const cut = (text, size) => Array.from({ length: Math.ceil(text.length / size) }, (_, i) => text.slice(i * size, (i + 1) * size));
const read = async (text, size, separator) => { const rows = []; for await (const row of rowsOf(cut(text, size), separator)) rows.push(row); return rows; };
for (const size of [1, 2, 3, 1000]) expect(await read('id,note\\r\\n1,"a ""b"", c\\nd"\\r\\n2,""\\r\\n,\\r\\n3,end', size), [["id", "note"], ["1", 'a "b", c\\nd'], ["2", ""], ["", ""], ["3", "end"]], \`chunks of \${size}\`);
expect(await read('a;"b;c"\\n', 2, ";"), [["a", "b;c"]], "another separator"); expect(await read("", 5), [], "an empty file"); expect(await read('a,"b"', 1), [["a", "b"]], "the last mark closes the file");
let asked = 0; const counted = function* () { for (const one of ["a,b\\n", "c,d\\n", "e,f\\n"]) { asked += 1; yield one; } }; for await (const row of rowsOf(counted())) break;
expect(asked, 1, "chunks that are read for the first row"); let said = "no error"; try { await read('1,"cut o', 3); } catch { said = "refused"; } expect(said, "refused", "a file that ends inside quotes");` },
      [B('أربعة متغيرات قبل الحلقة: `row` و`field` و`quoted` و`mark`. الأخير: رأيت `"` داخل اقتباس، ولا أعرف معناها بعد.', 'Four variables before the loop: `row`, `field`, `quoted` and `mark`. The last one: I saw a `"` inside quotes, and do not know yet what it means.'), B('في أول كل حرف: إن كانت `mark`، فأطفئها. إن كان الحرف `"` فأضفه وتابع، وإلا فقد انتهى الاقتباس.', 'At the start of each letter: if `mark` is set, turn it off. If the letter is a `"`, add it and go on, and if not, the quotes have ended.')],
      `async function* rowsOf(chunks, separator = ",") {
  let row = [], field = "", quoted = false, mark = false;
  for await (const chunk of chunks) {
    for (const c of chunk) {
      if (mark) {
        mark = false;
        if (c === '"') { field += '"'; continue; }
        quoted = false;
      }
      if (quoted) { if (c === '"') mark = true; else field += c; }
      else if (c === '"' && field === "") quoted = true;
      else if (c === separator) { row.push(field); field = ""; }
      else if (c === "\\n") { row.push(field); yield row; row = []; field = ""; }
      else if (c !== "\\r") field += c;
    }
  }
  if (quoted && !mark) throw new Error("the file ends inside quotes");
  if (field !== "" || row.length > 0) { row.push(field); yield row; }
}`),
    D(B('اكتب المولّد `inGroups(rows, size)`: يعطي قوائم من `size` صفوف، والأخيرة قد تكون أقصر. لا قائمة فارغة. ولا يطلب صفاً أكثر مما يحتاج قبل أن يعطي المجموعة.', 'Write the generator `inGroups(rows, size)`: it gives lists of `size` rows, and the last may be shorter. Never an empty list. And it asks for no more rows than it needs before it gives a group.'),
      `async function* inGroups(rows, size) {
  const all = [];
  for await (const row of rows) all.push(row);
  yield all;
}`,
      { test: `const count = function* (to, log = []) { for (let i = 1; i <= to; i += 1) { log.push(i); yield i; } }, read = async (to, size) => { const groups = []; for await (const group of inGroups(count(to), size)) groups.push(group); return groups; };
expect(await read(7, 3), [[1, 2, 3], [4, 5, 6], [7]], "seven in threes"); expect(await read(6, 3), [[1, 2, 3], [4, 5, 6]], "six in threes: no empty one at the end"); expect(await read(0, 3), [], "nothing"); expect(await read(2, 1), [[1], [2]], "one by one");
const log = []; for await (const group of inGroups(count(100, log), 4)) break; expect(log.length, 4, "rows that were asked for before the first group");
const kept = []; for await (const group of inGroups(count(4), 2)) kept.push(group); expect(kept, [[1, 2], [3, 4]], "a group that was given does not change later");` },
      [B('قائمة `group` تُملأ، وحين يصل طولها إلى `size` تُعطى وتبدأ قائمة **جديدة**.', 'A list `group` is filled, and when its length gets to `size` it is given, and a **new** list begins.'), B('بعد الحلقة: إن بقي شيء فأعطه.', 'After the loop: if something is left, give it.')],
      `async function* inGroups(rows, size) {
  let group = [];
  for await (const row of rows) {
    group.push(row);
    if (group.length === size) { yield group; group = []; }
  }
  if (group.length > 0) yield group;
}`),
    D(B('اكتب `summarize(sales, prices, top)`: ‏`sales` تُقرأ مرة واحدة بـ`for await`: ‏`{ id, branch, item, bags }`. و`prices` كائن بالهللات. أعد `{ branches, largest, unknown }`: لكل فرع `{ count, sum, average }` والمتوسط رقم صحيح مقرّب، و`largest` أرقام أكبر `top` مبيعات (الأكبر أولاً، وعند التساوي الأسبق)، و`unknown` عدد صفوف صنفها غير معروف (ولا تدخل في شيء).', 'Write `summarize(sales, prices, top)`: `sales` is read once with `for await`: `{ id, branch, item, bags }`. And `prices` is an object, in halalas. Return `{ branches, largest, unknown }`: for each branch a `{ count, sum, average }` with the average as a rounded whole number, `largest` with the ids of the `top` largest sales (the largest first, and of two equal ones the earlier), and `unknown` with how many rows had an item that we do not know (they count nowhere else).'),
      `async function summarize(sales, prices, top) {
  const all = [];
  for await (const sale of sales) all.push({ ...sale, total: prices[sale.item] * sale.bags });
  return { branches: {}, largest: all.map(one => one.id), unknown: 0 };
}`,
      { test: `const P = { decaf: 10000, mug: 4500, bean: 1 }, rows = [[1, "Olaya", "decaf", 1], [2, "Olaya", "mug", 3], [3, "Malqa", "tea", 9], [4, "Malqa", "decaf", 1], [5, "Olaya", "bean", 2], [6, "Malqa", "toString", 1]].map(([id, branch, item, bags]) => ({ id, branch, item, bags }));
const once = async function* () { for (const row of rows) { await null; yield row; } };
expect(await summarize(once(), P, 2), { branches: { Olaya: { count: 3, sum: 23502, average: 7834 }, Malqa: { count: 1, sum: 10000, average: 10000 } }, largest: [2, 1], unknown: 2 }, "the numbers");
expect((await summarize(once(), P, 10)).largest, [2, 1, 4, 5], "fewer than ten"); expect(await summarize([], P, 3), { branches: {}, largest: [], unknown: 0 }, "no sales");
const many = function* () { for (let i = 0; i < 300000; i += 1) yield { id: i, branch: "Olaya", item: "bean", bags: 1 + i % 1000 }; }, real = Array.prototype.push; let longest = 0; Array.prototype.push = function (...all) { const n = real.apply(this, all); if (n > longest) longest = n; return n; };
let result; try { result = await summarize(many(), P, 3); } finally { Array.prototype.push = real; }
expect(result.largest, [999, 1999, 2999], "the three largest of 300,000"); assert(longest < 100, \`a list grew to \${longest}: keep only what you need\`);` },
      [B('‏`Map` للفروع، وقائمة قصيرة للأكبر: أضف، ورتّب، واقطع ما زاد عن `top`.', 'A `Map` for the branches, and a short list for the largest: add, sort, and cut what is beyond `top`.'), B('‏`Object.hasOwn(prices, item)` تمنع `toString`. و`sort` تحفظ ترتيب المتساويين.', 'An `Object.hasOwn(prices, item)` keeps `toString` out. And `sort` keeps the order of equal ones.')],
      `async function summarize(sales, prices, top) {
  const branches = new Map();
  let largest = [], unknown = 0;
  for await (const { id, branch, item, bags } of sales) {
    if (!Object.hasOwn(prices, item)) { unknown += 1; continue; }
    const total = prices[item] * bags, one = branches.get(branch) ?? { count: 0, sum: 0 };
    branches.set(branch, { count: one.count + 1, sum: one.sum + total });
    if (largest.length < top || total > largest.at(-1).total) largest = [...largest, { id, total }].sort((a, b) => b.total - a.total).slice(0, top);
  }
  return {
    branches: Object.fromEntries([...branches].map(([name, { count, sum }]) => [name, { count, sum, average: Math.round(sum / count) }])),
    largest: largest.map(one => one.id), unknown
  };
}`),
    D(B('اكتب `copyAll(rows, write)`: ‏`write(row)` تعيد `true`، أو وعداً: «امتلأت، انتظر حتى يتحقق». لا تستدعها وهي ممتلئة. وإن رمت `write` أو رُفض الوعد فلا تطلب صفاً آخر، ودع المولّد `rows` يغلق ما فتحه، وارمِ الخطأ. أعد عدد الصفوف.', 'Write `copyAll(rows, write)`: `write(row)` returns `true`, or a promise: “I am full, wait until it is fulfilled”. Do not call it while it is full. And if `write` throws or its promise is rejected, ask for no more rows, let the generator `rows` close what it has opened, and throw the error. Return the number of rows.'),
      `async function copyAll(rows, write) {
  const all = [];
  for await (const row of rows) all.push(write(row));
  await Promise.all(all);
  return all.length;
}`,
      { test: `const pause = globalThis.setTimeout.bind(globalThis), wait = ms => new Promise(ready => pause(ready, ms)); let given = 0, closed = 0; const source = async function* (to) { try { for (let i = 1; i <= to; i += 1) { given = i; yield i; } } finally { closed += 1; } };
const got = []; let full = false, early = 0; const slow = row => { if (full) early += 1; got.push(row); if (row % 3) return true; full = true; return wait(5).then(() => { full = false; }); };
expect(await copyAll(source(10), slow), 10, "the number of rows"); expect(got, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "what was written"); expect(early, 0, "writes while it was full"); expect(closed, 1, "the source was closed");
for (const [what, bad] of [["write throws", row => { if (row === 4) throw new Error("disk full"); return true; }], ["the promise is rejected", row => row === 4 ? wait(5).then(() => { throw new Error("disk full"); }) : true]]) { closed = 0; let said = "no error"; try { await copyAll(source(100), bad); } catch (error) { said = error.message; } expect([said, given, closed], ["disk full", 4, 1], what); }` },
      [B('حلقة `for await`، و`await` داخلها أمام `write(row)`. ‏`await true` لا تضر.', 'A `for await` loop, with an `await` in front of `write(row)` in it. An `await true` does no harm.'), B('الحلقة نفسها تغلق المولّد حين تخرج منها بخطأ: لهذا لا نقرؤه بيدنا.', 'The loop itself closes the generator when an error leaves it: that is why we do not read it by hand.')],
      `async function copyAll(rows, write) {
  let count = 0;
  for await (const row of rows) {
    await write(row);
    count += 1;
  }
  return count;
}`)
  ],
  code: [
    C(B('‏big.mjs: ملف من أي حجم، بذاكرة ثابتة', 'big.mjs: a file of any size, with a memory that stays the same'), `// big.mjs      node big.mjs sales.csv clean.csv      (without names it makes a small trial file)
import { createReadStream, createWriteStream } from "node:fs";
import { rename, stat, writeFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";

export async function* rowsOf(chunks, separator = ",") {                 // bytes in, rows out. It remembers what a chunk cut in two
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let row = [], field = "", quoted = false, mark = false;
  function* walk(text) {
    for (let i = 0; i < text.length; i += 1) {                           // letter by letter, as on day one
      const c = text[i];
      if (mark) { mark = false; if (c === '"') { field += '"'; continue; } quoted = false; }
      if (quoted) { if (c === '"') mark = true; else field += c; }
      else if (c === '"' && field === "") quoted = true;
      else if (c === separator) { row.push(field); field = ""; }
      else if (c === "\\n") { row.push(field); yield row; row = []; field = ""; }
      else if (c !== "\\r") field += c;
    }
  }
  for await (const chunk of chunks) yield* walk(decoder.decode(chunk, { stream: true }));
  yield* walk(decoder.decode());
  if (quoted && !mark) throw new Error("the file ends inside quotes: it was cut off");
  if (field !== "" || row.length > 0) { row.push(field); yield row; }
}
export const progress = (total, every = 2000) => async function* (chunks) {      // goes between the file and rowsOf
  let done = 0, last = Date.now();
  for await (const chunk of chunks) {
    done += chunk.length;
    if (Date.now() - last > every) { last = Date.now(); console.error(\`\${Math.floor(done / total * 100)}%\`); }
    yield chunk;
  }
};
export const toLines = separator => async function* (rows) {
  const field = text => [separator, '"', "\\n", "\\r"].some(c => text.includes(c)) ? \`"\${text.replaceAll('"', '""')}"\` : text;
  for await (const row of rows) yield \`\${row.map(value => field(String(value))).join(separator)}\\r\\n\`;
};
// change is an async generator: rows in, rows out. This is the only part that knows what your file is about
export async function convert(from, to, change, { separator = "," } = {}) {
  const { size } = await stat(from);
  await pipeline(createReadStream(from), progress(size), chunks => rowsOf(chunks, separator), change, toLines(separator), createWriteStream(\`\${to}.part\`));
  await rename(\`\${to}.part\`, to);                                        // the old result stays until the new one is whole
}

if (import.meta.main) {
  const [from = "trial.csv", to = "clean.csv"] = process.argv.slice(2), count = { in: 0, out: 0, bags: 0 };
  if (!process.argv[2]) await writeFile(from, "id,name,bags\\n" + Array.from({ length: 50_000 }, (_, i) => \`\${i + 1},"Maha, ""\${i}""",\${i % 4}\\n\`).join(""));
  await convert(from, to, async function* (rows) {
    for await (const row of rows) {
      if (count.in === 0) { count.in += 1; yield row; continue; }        // the header
      count.in += 1;
      if (row[2] === "0") continue;                                      // nothing was sold
      count.out += 1; count.bags += Number(row[2]);
      yield row;
    }
  });
  console.log(count);                                                    // the memory: process.resourceUsage().maxRSS, in kilobytes
}`, { node: 1 })
  ],
  words: [
    W('chunk', 'قطعة من ملف، كما أعطاها القرص أو الشبكة', 'a piece of a file, as the disk or the network gave it', 'A letter may be cut between two chunks.'),
    W('generator', 'دالة تعطي قيمة بعد قيمة، وتنتظر بينها', 'a function that gives one value after another, and waits in between', 'The generator gives one row at a time.'),
    W('yield', 'أعطِ هذه القيمة وقف هنا', 'give this value, and stop here', 'Write yield row, and not rows.push.'),
    W('backpressure', 'الطرف البطيء يوقف السريع', 'the slow side stops the fast one', 'Backpressure keeps the memory small.'),
    W('in a group', 'عدة صفوف في إرسال واحد', 'several rows in one sending', 'We send them in a group of a hundred.'),
    W('checkpoint', 'ملاحظة: إلى هنا وصلنا', 'a note of how far we got', 'Start again from the last checkpoint.')
  ],
  read: [
    R('Node.js: Backpressuring in Streams', 'https://nodejs.org/en/learn/modules/backpressuring-in-streams', 'اقرأ أول قسمين. الباقي لمن يكتب stream بنفسه.', 'Read the first two parts. The rest is for those who write a stream themselves.'),
    R('MDN: async function*', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function*', 'المثال الأول يكفي. غيّر فيه سطراً وتوقع الناتج.', 'The first example is enough. Change a line of it, and say what comes out.')
  ],
  challenge: B('اصنع ملفاً من خمسة ملايين صف (250 ميغابايت ونحوها)، ولخّصه لكل فرع ولكل شهر، وشرطك: الذاكرة تحت 150 ميغابايت. ثم اقتل البرنامج في المنتصف، وأعد تشغيله، واجعله يكمل ويصل إلى **الأرقام نفسها بالضبط**. الصعب ليس القراءة، بل ماذا تكتب في الملاحظة كي تكفي.',
        'Make a file of five million rows (some 250 megabytes), and sum it up for each branch and each month, with one condition: less than 150 megabytes of memory. Then kill the program in the middle, start it again, and let it go on and arrive at **exactly the same numbers**. The hard part is not the reading, but what you write into the note so that it is enough.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nfunction* cups() { yield 1; yield 2; yield 3; }\nlet sum = 0;\nfor (const cup of cups()) { if (cup === 3) break; sum += cup; }\nconsole.log(sum);\n```', 'What is printed?\n\n```js\nfunction* cups() { yield 1; yield 2; yield 3; }\nlet sum = 0;\nfor (const cup of cups()) { if (cup === 3) break; sum += cup; }\nconsole.log(sum);\n```'), ['3'], B('واحد واثنان، ثم خرجنا قبل أن يُجمع الثالث.', 'One and two, and then we left before the third was added.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nfunction* g() { yield "a"; yield* ["b", "c"]; }\nconsole.log([...g()].length);\n```', 'What is printed?\n\n```js\nfunction* g() { yield "a"; yield* ["b", "c"]; }\nconsole.log([...g()].length);\n```'), ['3'], B('‏`yield*` تعطي كل ما في القائمة، واحداً بعد واحد.', 'A `yield*` gives all that is in the list, one after another.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst a = { count: 1, sum: 100 }, b = { count: 3, sum: 60 };\nconsole.log((a.sum + b.sum) / (a.count + b.count));\n```', 'What is printed?\n\n```js\nconst a = { count: 1, sum: 100 }, b = { count: 3, sum: 60 };\nconsole.log((a.sum + b.sum) / (a.count + b.count));\n```'), ['40'], B('متوسط المتوسطين كان سيعطي 60. المجموع على العدد هو الصحيح.', 'The average of the two averages would give 60. The sum over the count is right.'), {}),
    Q(B('‏`readline` مع ملف CSV: متى تخطئ؟', '`readline` with a CSV: when does it go wrong?'), [
      B('حين يكون سطر جديد داخل اقتباس', 'when there is a line break inside quotes'),
      B('حين يكون الملف أكبر من الذاكرة', 'when the file is larger than the memory'),
      B('حين تكون الأسماء بالعربية', 'when the names are in Arabic'),
      B('حين ينتهي السطر بـ`\\r\\n`', 'when a line ends with `\\r\\n`')
    ], B('عندها كل سطر جديد نهاية، فيصير الصف الواحد صفين ناقصين.', 'For it each line break is an end, so one row becomes two that are not whole.')),
    Q(B('لماذا `{ stream: true }` مع `TextDecoder`؟', 'Why `{ stream: true }` with a `TextDecoder`?'), [
      B('كي يحتفظ بنصف الحرف للقطعة التالية', 'so that it keeps half a letter for the next chunk'),
      B('كي يعمل أسرع مع الملفات الصغيرة جداً', 'so that it works faster with very small files'),
      B('كي يقبل بايتات ليست من UTF-8', 'so that it takes bytes that are no UTF-8'),
      B('كي يعطي النتيجة في وعد', 'so that it gives the result in a promise')
    ], B('القطع لا تعرف الحروف. والنداء الأخير بلا الخيار يقول: انتهى.', 'The chunks know nothing of letters. And the last call, without the option, says: that was all.')),
    Q(B('‏`out.write(line)` أعادت `false`. ماذا يعني؟', '`out.write(line)` returned `false`. What does it mean?'), [
      B('أُخذ السطر، وانتظر قبل التالي', 'the line was taken, and wait before the next'),
      B('ضاع السطر، فاكتبه مرة أخرى', 'the line was lost, so write it again'),
      B('القرص ممتلئ، وأوقف البرنامج', 'the disk is full, so stop the program'),
      B('السطر فيه خطأ، فتخطّه', 'the line has a fault, so skip it')
    ], B('من يعيد كتابته يكرره، ومن يتجاهلها يملأ الذاكرة.', 'Whoever writes it again has it twice, and whoever ignores it fills the memory.')),
    Q(B('أي سؤال يحتاج إلى ذاكرة تنمو مع الملف؟', 'Which question needs a memory that grows with the file?'), [
      B('هل تكرر رقم طلب؟', 'did an order number come twice?'),
      B('ما مجموع كل فرع؟', 'what is the sum of each branch?'),
      B('ما أكبر عشرة مبيعات؟', 'what are the ten largest sales?'),
      B('ما متوسط البيع؟', 'what is the average sale?')
    ], B('يجب أن نتذكر كل رقم رأيناه. والثلاثة الأخرى تحتفظ بالقليل.', 'We have to remember each number that we saw. The other three keep only a little.')),
    Q(B('متى نكتب «وصلنا إلى الصف 41,200»؟', 'When do we write down “we got to row 41,200”?'), [
      B('بعد أن تنجح المجموعة', 'after the group went well'),
      B('قبل أن نرسل المجموعة', 'before we send the group'),
      B('في آخر العمل كله مرة واحدة', 'once, at the end of all the work'),
      B('مع كل صف، قبل قراءته', 'with each row, before it is read')
    ], B('قد تُرسل مجموعة مرتين، والمفتاح يعالج ذلك. والعكس يضيّعها.', 'A group may be sent twice, and the key takes care of that. The other order loses it.')),
    O(B('رتّب طريق الملف الضخم من القرص إلى القرص.', 'Put the way of a huge file in order, from disk to disk.'), [
      B('قطعة بايتات من القرص', 'a chunk of bytes from the disk'),
      B('تحويلها إلى حروف', 'turn them into letters'),
      B('صفوف من الحروف', 'rows from the letters'),
      B('تنظيف كل صف', 'clean each row'),
      B('كتابة في ملف `.part`', 'write into a `.part` file'),
      B('تغيير الاسم', 'change the name')
    ], B('لا يظهر الاسم الأخير إلا على ملف كامل سليم من أوله إلى آخره.', 'Only a whole file ever gets the final name.'))
  ]
};
