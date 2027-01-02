// JavaScript week 17, day 5 — an inbox that empties itself: a file that is still being written, watching and looking, the same file twice, what fails and how often, and a loop that lives for months.
// Checked 2027-01-02 in Node 24 on Windows 11: fs.watch gave two events for one writeFile and four for a safe save; a file of 10,000 bytes was seen with 2,000 and then 4,000; setInterval each 50 ms with a job of 130 ms had three jobs running at once.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صندوق وارد يفرغ نفسه', 'An inbox that empties itself'),
  goal: B('يأخذ برنامجك الملفات حين تكتمل، مرة واحدة لكل ملف، ويبعد ما يفشل مع سببه، ويعيش شهوراً بلا أن يتعطل.',
        'Your program takes files when they are complete, each of them once, puts aside what fails with its reason, and lives for months without getting stuck.'),
  learn: [
    L(B('هل اكتمل الملف؟', 'Is the file complete?'),
      B('الفروع تضع ملفات المبيعات في مجلد `in`، وبرنامجك يأخذها. يبدو سهلاً، حتى يأتي ملف كبير من شبكة بطيئة:\n\n```text\n16:00:01   olaya.csv   2,000 bytes\n16:00:02   olaya.csv   4,000 bytes      <- your program reads here\n16:00:05   olaya.csv  10,000 bytes      <- and this was the whole file\n```\n\nقرأت أربعين بالمئة من مبيعات اليوم، بلا أي خطأ. النظام لا يقول «هذا الملف لم يكتمل».\n\n**ثلاث طرق، من الأفضل إلى الممكن:**\n\n1. **من يكتب يقول.** يكتب `olaya.csv.part`، ثم يغيّر الاسم في الآخر. وأنت تتجاهل `.part`. هذا هو الحفظ الآمن من الأسبوع الماضي، ومكانه عند من يرسل. اطلبه إن استطعت.\n2. **علامة في الملف:** سطر أخير مثل `END,214`، أو عدد الأسطر في أوله. تفحصه قبل أن تقبل.\n3. **انتظر حتى يهدأ.** انظر إلى الحجم ووقت التعديل، وانتظر، وانظر مرة ثانية. لم يتغيّر شيء؟ غالباً اكتمل.\n\n```js\nconst quiet = (before, after) => before.size === after.size && before.mtimeMs === after.mtimeMs && after.size > 0;\n```\n\n**الثالثة تخمين.** شبكة وقفت دقيقة تعطي ملفاً هادئاً وناقصاً. اجعل الانتظار أطول مما يلزم: دقيقة لا تضر أحداً. **وافحص المحتوى أيضاً:** آخر سطر فيه كل أعمدته؟\n\n**وملف حجمه صفر** ليس فارغاً بالضرورة. قد يكون في أول لحظة من كتابته.',
        'The branches put their sales files into a folder `in`, and your program takes them. It looks easy, until a large file comes over a slow network:\n\n```text\n16:00:01   olaya.csv   2,000 bytes\n16:00:02   olaya.csv   4,000 bytes      <- your program reads here\n16:00:05   olaya.csv  10,000 bytes      <- and this was the whole file\n```\n\nYou read forty per cent of the sales of the day, without any error. The system does not say “this file is not complete”.\n\n**There are three ways, from the best to the possible:**\n\n1. **The one who writes says so.** They write `olaya.csv.part`, and change the name at the end. And you ignore `.part`. This is the safe saving of last week, and its place is with the sender. Ask for it if you can.\n2. **A mark in the file:** a last line such as `END,214`, or the number of lines at the top. You check it before you accept.\n3. **Wait until it is quiet.** Look at the size and the time of the change, wait, and look a second time. Nothing has changed? Then it is most likely complete.\n\n```js\nconst quiet = (before, after) => before.size === after.size && before.mtimeMs === after.mtimeMs && after.size > 0;\n```\n\n**The third is a guess.** A network that stood still for a minute gives a file that is quiet and not whole. Make the wait longer than needed: a minute hurts nobody. **And check the content too:** does the last line have all its columns?\n\n**And a file of size zero** is not always empty. It may be in the first moment of its writing.'),
      `import { appendFile, stat } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

async function slowBranch(name) {                                        // as over a slow network
  for (let part = 0; part < 6; part += 1) { await appendFile(name, \`\${1001 + part},Reem,2,92\\n\`.repeat(50)); await wait(60); }
}
async function untilQuiet(name, { every = 150, most = 20 } = {}) {
  let before = await stat(name);
  for (let look = 1; look <= most; look += 1) {
    await wait(every);
    const after = await stat(name);
    if (after.size > 0 && after.size === before.size && after.mtimeMs === before.mtimeMs) return { size: after.size, looks: look };
    before = after;
  }
  throw new Error(\`\${name} never gets quiet\`);
}
const writing = slowBranch("olaya.csv");
await wait(90);
const early = (await stat("olaya.csv")).size;
const { size } = await untilQuiet("olaya.csv");
await writing;
console.log("read too early, we get less than the whole:", early < size);
console.log("after it was quiet, we get all of it:", size === (await stat("olaya.csv")).size);`,
      B('أخذ البرنامج الملف وهو يُكتب، ونقله إلى `done`. وفي المساء كانت مبيعات العليا أقل بستين بالمئة، ولا أحد يعرف لماذا.', 'The program took the file while it was being written and moved it to `done`. In the evening the sales of Olaya were sixty per cent lower, and nobody knew why.'), { node: 1 }),
    L(B('أن تراقب، أو أن تنظر كل دقيقة', 'To watch, or to look each minute'),
      B('‏`fs.watch` تخبرك في اللحظة نفسها أن شيئاً حدث في المجلد. جرّبناها على Windows:\n\n| ما فعلناه | الأحداث التي وصلت |\n| --- | --- |\n| ‏`writeFile` لملف جديد | ‏`rename one.csv` ثم `change one.csv` |\n| تغيير محتواه | ‏`change` مرتين |\n| تغيير اسمه | ‏`rename` بالاسم القديم، ثم بالجديد |\n| حفظ آمن (`.tmp` ثم اسم) | أربعة أحداث |\n\n**فماذا يعني حدث؟** ليس «ملف جديد». ولا يقول هل اكتمل. وكتابة واحدة تعطي حدثين. وعلى Linux تأتي الأحداث بشكل آخر، وعلى مجلد شبكة قد لا يأتي شيء أبداً.\n\n**القاعدة: الحدث يقول «اذهب وانظر»، ولا يقول ماذا ستجد.**\n\n```js\nwatch("in", () => { look = true; });           // only a bell\n```\n\nثم دالة واحدة `workThrough()` تقرأ المجلد كله وتعمل على ما تجده. هي نفسها تعمل عند البدء، وكل دقيقة، وعند كل جرس. فإن ضاع حدث لم يضع ملف.\n\n**وهل تحتاج إلى الجرس أصلاً؟**\n\n- **انظر كل دقيقة** من برنامج مجدول: أبسط، ويعمل على كل قرص، ولا يبقى برنامج مفتوحاً. ملف ينتظر دقيقة لا يضايق أحداً.\n- **راقب** حين ينتظر إنسان: يضع صورة، ويريد أن يراها الآن.\n\nابدأ بالأولى دائماً.',
        '`fs.watch` tells you at once that something happened in the folder. We tried it on Windows:\n\n| What we did | The events that came |\n| --- | --- |\n| a `writeFile` of a new file | `rename one.csv` and then `change one.csv` |\n| a change of its content | `change`, twice |\n| a change of its name | `rename` with the old name, and then with the new one |\n| a safe save (`.tmp` and then the name) | four events |\n\n**So what does an event mean?** Not “a new file”. It does not say whether the file is complete. And one writing gives two events. On Linux they come in another form, and for a network folder perhaps none ever comes.\n\n**The rule: an event says “go and look”, and not what you will find.**\n\n```js\nwatch("in", () => { look = true; });           // only a bell\n```\n\nAnd then one function, `workThrough()`, reads the whole folder and works on what it finds. The same function runs at the start, each minute, and at each bell. So if an event is lost, no file is.\n\n**And do you need the bell at all?**\n\n- **Look each minute** from a program on a schedule: it is simpler, works on every disk, and no program stays open. A file that waits for a minute bothers nobody.\n- **Watch** when a person is waiting: they put a picture there, and want to see it now.\n\nAlways begin with the first.'),
      `import { watch } from "node:fs";
import { mkdir, readdir, rename, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

await mkdir("in", { recursive: true });
await mkdir("done", { recursive: true });
await writeFile("in/before.csv", "it was here before we began");

let events = 0, rounds = 0, bell = true;                                  // true: look once at the start
const handled = [], watcher = watch("in", () => { events += 1; bell = true; });

async function workThrough() {
  rounds += 1;
  for (const name of (await readdir("in")).filter(name => name.endsWith(".csv"))) {
    await rename(\`in/\${name}\`, \`done/\${name}\`);
    handled.push(name);
  }
}
async function live(until) {
  while (Date.now() < until) {
    if (bell) { bell = false; await workThrough(); }
    await wait(20);
  }
}
const life = live(Date.now() + 500);
await wait(100);
for (const n of [1, 2, 3]) { await writeFile(\`in/day \${n}.csv\`, "1"); await wait(60); }
await life;
watcher.close();
console.log("each file was handled once:", handled);
console.log("more events than files:", events > 3, "| and the number of rounds does not matter:", rounds > 1);`,
      B('عملت على الملف داخل الحدث نفسه. كتابة واحدة، وحدثان: دخلت مبيعات اليوم مرتين.', 'You worked on the file inside the event itself. One writing and two events: the sales of the day went in twice.'), { node: 1 }),
    L(B('الملف نفسه مرة ثانية', 'The same file a second time'),
      B('أرسل الفرع ملف الأحد. ثم لم يتأكد، فأرسله من جديد باسم `olaya (2).csv`. الاسم جديد، والمبيعات نفسها. **الاسم لا يقول ما في الملف.**\n\nما يقوله هو **البصمة**: رقم طويل يُحسب من كل حرف فيه. المحتوى نفسه يعطي البصمة نفسها دائماً، وحرف واحد مختلف يعطي بصمة أخرى تماماً.\n\n```js\nimport { createHash } from "node:crypto";\n\nconst print = createHash("sha256").update(await readFile(path)).digest("hex");\n// 2e68a7bba11b…    64 letters\n```\n\nولملف كبير: ‏`for await (const part of createReadStream(path)) hash.update(part);`.\n\n**فيصير السؤال:** هل في الدفتر هذه البصمة؟ نعم: انقله إلى `duplicates`، واكتب سطراً. لا: اعمل، ثم أضفها إلى الدفتر.\n\n**وثلاث حالات تبدو متشابهة، وليست كذلك:**\n\n| الحالة | المعنى | ماذا تفعل؟ |\n| --- | --- | --- |\n| البصمة نفسها، بأي اسم | أُرسل مرتين | اتركه |\n| الاسم نفسه، وبصمة أخرى | **تصحيح**، أو خطأ | إنسان يقرر |\n| بصمة أخرى لأن برنامجاً أعاد حفظه | المبيعات نفسها، وBOM جديد | البصمة لا تكشفه |\n\n**للثالثة تحتاج إلى مفتاح من المعنى:** الفرع واليوم. ‏`olaya 2027-01-02` دخل من قبل؟ قف واسأل. البصمة للملف، والمفتاح للعمل.\n\nورأيت هذه الفكرة في الأسبوع 14 باسم آخر: ‏`idempotency-key`.',
        'The branch sent the file of Sunday. Then they were not sure, and sent it again as `olaya (2).csv`. The name is new, and the sales are the same. **The name does not say what is in the file.**\n\nWhat says it is the **fingerprint**: a long number worked out from every letter in it. The same content always gives the same fingerprint, and one different letter gives quite another one.\n\n```js\nimport { createHash } from "node:crypto";\n\nconst print = createHash("sha256").update(await readFile(path)).digest("hex");\n// 2e68a7bba11b…    64 letters\n```\n\nAnd for a large file: `for await (const part of createReadStream(path)) hash.update(part);`.\n\n**So the question is:** is this fingerprint in the notebook? Yes: move the file to `duplicates`, and write a line. No: do the work, and then add it to the notebook.\n\n**And three cases look alike, and are not:**\n\n| The case | What it means | What do you do? |\n| --- | --- | --- |\n| the same fingerprint, under any name | it was sent twice | leave it |\n| the same name, and another fingerprint | **a correction**, or a mistake | a person decides |\n| another fingerprint because a program saved it again | the same sales, and a new BOM | the fingerprint does not see it |\n\n**For the third you need a key with a meaning:** the branch and the day. Did `olaya 2027-01-02` go in before? Stop and ask. The fingerprint is for the file, and the key is for the work.\n\nYou saw this idea in week 14 under another name: the `idempotency-key`.'),
      `import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const printOf = async path => createHash("sha256").update(await readFile(path)).digest("hex");

const files = {
  "olaya.csv": "branch,day,sum\\nolaya,2027-01-02,1840\\n",
  "olaya (2).csv": "branch,day,sum\\nolaya,2027-01-02,1840\\n",
  "olaya corrected.csv": "branch,day,sum\\nolaya,2027-01-02,1480\\n",
  "malqa.csv": "branch,day,sum\\nmalqa,2027-01-02,960\\n"
};
const prints = new Map(), keys = new Map();
for (const [name, text] of Object.entries(files)) {
  await writeFile(name, text);
  const print = await printOf(name), [branch, day] = text.split("\\n")[1].split(","), key = \`\${branch} \${day}\`;
  let what = "new: into the books";
  if (prints.has(print)) what = \`the same file as \${prints.get(print)}: leave it\`;
  else if (keys.has(key)) what = \`another file for \${key} is in the books (\${keys.get(key)}): a person decides\`;
  else keys.set(key, name);
  if (!prints.has(print)) prints.set(print, name);
  console.log(\`\${name.padEnd(20)} \${print.slice(0, 8)}  \${what}\`);
}`,
      B('كتبت «إن كان الاسم في الدفتر فتجاهله». وأرسل الفرع ملف اليوم التالي بالاسم نفسه: ‏`sales.csv`. تجاهله البرنامج شهراً.', 'You wrote “if the name is in the notebook, skip it”. And the branch sent the file of the next day under the same name, `sales.csv`. The program skipped it for a month.'), { node: 1 }),
    L(B('ما يفشل لا يُعاد إلى الأبد', 'What fails is not repeated for ever'),
      B('ملف واحد تالف في أول المجلد. البرنامج يقرؤه، فيرمي خطأ، ويتوقف. بعد دقيقة يبدأ من جديد، ويقرؤه أولاً، ويتوقف. **ملف واحد أوقف كل الفروع.**\n\n**ثلاث قواعد:**\n\n1. **كل ملف في `try` وحده.** فشل ملف لا يمنع التالي.\n2. **فرّق بين فشل مؤقت وفشل دائم.** الشبكة مقطوعة، والملف مفتوح في Excel (`EBUSY`): اتركه مكانه، وعد إليه. ينقصه عمود: لن يصلحه الانتظار.\n3. **وللمؤقت عدد.** بعد خمس محاولات يصير دائماً.\n\nوالدائم يخرج من الطريق إلى مجلد `failed`، **ومعه السبب في ملف بجانبه:**\n\n```text\nfailed/\n  malqa.csv\n  malqa.csv.why.txt       line 14: "two" is not a number. Repair it and put it back into `in`\n```\n\nمن يفتح المجلد يعرف ما يفعل بلا أن يسألك. ويعيده إلى `in` بعد أن يصلحه، فيعمل كأنه جديد.\n\n**وعُدّ ما في `failed`.** مجلد يكبر ولا ينظر إليه أحد هو سلة مهملات لها اسم جميل. ضع عدده في سطر النهاية، ونبّه حين يزيد (أمس).\n\n**وكل شيء أو لا شيء للملف الواحد.** ملف فيه 200 سطر، والسطر 150 خاطئ: إن أدخلت 149 ثم نقلته إلى `failed`، فسيدخل الـ149 مرتين حين يعود. افحص الملف كله أولاً، ثم أدخله.',
        'One broken file is the first in the folder. The program reads it, throws an error, and stops. A minute later it begins again, reads that file first, and stops. **One file has stopped all the branches.**\n\n**Three rules:**\n\n1. **Each file has a `try` of its own.** If one fails, the next still goes.\n2. **Tell a failure for the moment from one for good.** The network is down, or the file is open in Excel (`EBUSY`): leave it where it is and come back. A column is missing: waiting will not mend that.\n3. **And what is for the moment has a count.** After five tries it is for good.\n\nAnd what has failed for good goes out of the way, into a folder `failed`, **with the reason in a file next to it:**\n\n```text\nfailed/\n  malqa.csv\n  malqa.csv.why.txt       line 14: "two" is not a number. Repair it and put it back into `in`\n```\n\nWhoever opens the folder knows what to do without asking you. They put it back into `in` when it is mended, and it goes its way like a new one.\n\n**And count what is in `failed`.** A folder that grows while nobody looks is a waste bin with a nice name. Put its number into the last line, and ring the bell when it grows (yesterday).\n\n**And for one file it is all or nothing.** A file has 200 lines, and line 150 is wrong: if you put in 149 and then move it to `failed`, those 149 go in twice when it comes back. Check the whole file first, and then put it in.'),
      `const MOMENT = new Set(["EBUSY", "EPERM", "ECONNRESET", "ETIMEDOUT"]);
const box = { in: ["broken.csv", "open in excel.csv", "malqa.csv", "olaya.csv"], done: [], failed: {} };
const tries = new Map();

async function workOn(name) {                                             // a stand-in for your real work
  if (name === "broken.csv") throw new Error('line 14: "two" is not a number');
  if (name === "open in excel.csv" && round < 3) throw Object.assign(new Error("the file is open somewhere"), { code: "EBUSY" });
}
async function workThrough() {
  for (const name of [...box.in]) {
    try { await workOn(name); box.done.push(name); }
    catch (error) {
      const count = (tries.get(name) ?? 0) + 1;
      tries.set(name, count);
      if (MOMENT.has(error.code) && count < 5) continue;                  // it stays in the box
      box.failed[name] = \`\${error.message}. Repair it and put it back into in\`;
    }
    box.in = box.in.filter(other => other !== name);
    tries.delete(name);
  }
}
let round;
for (round = 1; round <= 3; round += 1) {
  await workThrough();
  console.log(\`round \${round}: waiting \${box.in.length}, done \${box.done.length}, failed \${Object.keys(box.failed).length}\`);
}
console.log(box.failed);`,
      B('نقلت كل فشل إلى `failed`. في ليلة انقطعت فيها الشبكة عشر دقائق وجدت هناك 300 ملف سليم.', 'You moved each failure to `failed`. After a night in which the network was down for ten minutes, 300 sound files lay there.'), { node: 1 }),
    L(B('حلقة تعيش شهوراً', 'A loop that lives for months'),
      B('برنامج يبقى مفتوحاً وينظر كل دقيقة. وأول ما يخطر لك `setInterval`. جرّبناها: كل 50 ميلي ثانية، والعمل يأخذ 130. النتيجة: **ثلاثة أعمال معاً.** لا تنتظر أن ينتهي السابق.\n\nالحلقة الصحيحة تنتظر **بعد** العمل:\n\n```js\nimport { setTimeout as wait } from "node:timers/promises";\n\nwhile (!stopping.aborted) {\n  try { await workThrough(); failures = 0; }\n  catch (error) { failures += 1; log.error("round.failed", { error, failures }); }\n  await wait(pause(failures), undefined, { signal: stopping }).catch(() => {});\n}\n```\n\nأربعة أشياء في هذه الأسطر:\n\n- **جولة واحدة في كل وقت،** مهما طالت.\n- **‏`try` داخل الحلقة.** جولة فشلت، والحلقة تعيش.\n- **الانتظار يطول مع الفشل:** دقيقة، ثم دقيقتان، ثم أربع، حتى ساعة. خدمة واقعة لا تحتاج إلى سؤال كل ثانية.\n- **‏`stopping` تقطع الانتظار،** من الأسبوع الماضي.\n\n**وبرنامج يعيش شهوراً له أمراض لا تظهر في دقيقة:**\n\n- ‏`Map` تكبر ولا يُحذف منها. ألف اسم في اليوم هي ثلاثون ألفاً في الشهر.\n- إعداد قُرئ عند البدء، وتغيّر بعد ذلك.\n- تاريخ «اليوم» حُسب مرة واحدة في أعلى الملف. غداً يبقى «أمس».\n\n**ولهذا فالأبسط غالباً أن لا يعيش:** جدول يشغّله كل دقيقة، فيعمل وينتهي. كل مرة بداية نظيفة. اختر الحلقة حين تكون الدقيقة طويلة، أو يكون البدء بطيئاً.',
        'A program stays open and looks each minute. And the first thing that comes to mind is `setInterval`. We tried it: each 50 milliseconds, with a job that takes 130. The result: **three jobs at once.** It does not wait for the last one to end.\n\nThe right loop waits **after** the work:\n\n```js\nimport { setTimeout as wait } from "node:timers/promises";\n\nwhile (!stopping.aborted) {\n  try { await workThrough(); failures = 0; }\n  catch (error) { failures += 1; log.error("round.failed", { error, failures }); }\n  await wait(pause(failures), undefined, { signal: stopping }).catch(() => {});\n}\n```\n\nThere are four things in these lines:\n\n- **One round at a time,** however long it takes.\n- **The `try` is inside the loop.** A round failed, and the loop lives.\n- **The wait grows with the failures:** one minute, two, four, up to an hour. A service that is down needs no question each second.\n- **`stopping` cuts the wait,** as last week.\n\n**And a program that lives for months has illnesses that do not show in a minute:**\n\n- a `Map` that grows, and nothing is ever deleted from it. A thousand names a day are thirty thousand in a month.\n- a setting that was read at the start, and changed after that.\n- the date of “today”, worked out once at the top of the file. Tomorrow it will still be yesterday.\n\n**That is why it is often simplest if it does not live:** a schedule starts it each minute, it works, and it ends. Each time is a clean beginning. Choose the loop when a minute is too long, or when starting is slow.'),
      `import { setTimeout as wait } from "node:timers/promises";

let now = 0, most = 0;
const job = async () => { now += 1; most = Math.max(most, now); await wait(130); now -= 1; };
const timer = setInterval(job, 50);
await wait(500);
clearInterval(timer);
await wait(200);
console.log("setInterval, jobs at once:", most > 1 ? "more than one" : "one");

most = 0;
for (let round = 0; round < 3; round += 1) { await job(); await wait(50); }
console.log("the loop, jobs at once   :", most);

const pause = failures => Math.min(60 * 2 ** failures, 3600);              // in seconds
console.log("the wait grows           :", [0, 1, 2, 3, 6, 20].map(pause).join(", "), "seconds");`,
      B('‏`const today = new Date()` في أول سطر من خدمة. كتبت كل مبيعات فبراير باسم آخر يوم من يناير.', '`const today = new Date()` on the first line of a service. It wrote all sales of February under the last day of January.'), { node: 1 })
  ],
  practice: [
    P('اكتب برنامجاً يضيف إلى ملف سطراً كل ثانية، وآخر ينتظر حتى يهدأ الملف.', 'Write a program that adds a line to a file each second, and another that waits until the file is quiet.', 'الثاني لا يعود قبل أن تغلق الأول.', 'The second does not return before you close the first.'),
    P('راقب مجلداً بـ`fs.watch`، واحفظ فيه ملفاً من محررك ومن Excel، واطبع كل حدث.', 'Watch a folder with `fs.watch`, save a file into it from your editor and from Excel, and print each event.', 'لا يعطي برنامجان الأحداث نفسها لحفظ واحد.', 'No two programs give the same events for one save.'),
    P('احسب بصمة ملف، وغيّر فيه حرفاً واحداً، واحسبها ثانية.', 'Work out the fingerprint of a file, change one letter in it, and work it out again.', 'لا شيء مشترك بين الاثنتين. وأعد الحرف: تعود الأولى.', 'The two have nothing in common. And put the letter back: the first one returns.'),
    P('جد كل الملفات المكررة في مجلد الصور عندك. لا تحذف شيئاً: اطبع مجموعات.', 'Find all files that are there twice in your folder of pictures. Delete nothing: print the groups.', 'اجمع أولاً بالحجم، واحسب البصمة لمن تساوى حجمهم فقط. أسرع كثيراً.', 'First group them by size, and work out fingerprints only for those of one size. It is much faster.'),
    P('ضع ملفاً تالفاً في أول مجلد الوارد، وخمسة سليمة بعده.', 'Put a broken file first into the inbox, and five sound ones after it.', 'الخمسة في `done`، والتالف في `failed` وبجانبه السبب.', 'The five are in `done`, and the broken one is in `failed` with its reason next to it.'),
    P('شغّل حلقتك ساعة كاملة، واطبع `process.memoryUsage().heapUsed` في كل جولة.', 'Run your loop for a whole hour, and print `process.memoryUsage().heapUsed` in each round.', 'يصعد وينزل. إن صعد فقط فعندك شيء يُجمع ولا يُترك.', 'It goes up and down. If it only goes up, something is gathered and never let go.')
  ],
  drills: [
    D(B('اكتب `ready(before, after)`: نظرتان إلى المجلد، كل منهما كائن من الاسم إلى `{ size, time }`. أعد أسماء الملفات الجاهزة مرتبة: موجودة في النظرتين، ولم يتغيّر حجمها ولا وقتها، وحجمها ليس صفراً. وتجاهل ما ينتهي بـ`.tmp` أو `.part`.', 'Write `ready(before, after)`: two looks at the folder, each an object from the name to `{ size, time }`. Return the names of the files that are ready, sorted: they are in both looks, neither their size nor their time changed, and their size is not zero. Ignore what ends in `.tmp` or `.part`.'),
      `function ready(before, after) {
  return Object.keys(after).filter(name => after[name].size > 0);
}`,
      { test: `const f = (size, time) => ({ size, time });
expect(ready({ "b.csv": f(9, 1), "a.csv": f(5, 1) }, { "b.csv": f(9, 1), "a.csv": f(5, 1) }), ["a.csv", "b.csv"], "two quiet ones");
expect(ready({ "a.csv": f(5, 1), "b.csv": f(5, 1) }, { "a.csv": f(8, 2), "b.csv": f(5, 2), "c.csv": f(5, 2) }), [], "it grows, it was written again, it is new");
expect(ready({ "a.csv": f(0, 1), "b.csv.part": f(5, 1), "c.tmp": f(5, 1) }, { "a.csv": f(0, 1), "b.csv.part": f(5, 1), "c.tmp": f(5, 1) }), [], "empty, and not ready by name");
expect(ready({ "a.csv": f(5, 1) }, {}), [], "it is gone");` },
      [B('امشِ على `after`، واسأل `before[name]` بـ`?.`.', 'Go through `after`, and ask `before[name]` with a `?.`.'), B('‏`[".tmp", ".part"].some(end => name.endsWith(end))`.', '`[".tmp", ".part"].some(end => name.endsWith(end))`.')],
      `function ready(before, after) {
  return Object.keys(after)
    .filter(name => ![".tmp", ".part"].some(end => name.endsWith(end)))
    .filter(name => after[name].size > 0 && before[name]?.size === after[name].size && before[name]?.time === after[name].time)
    .toSorted();
}`),
    D(B('اكتب `sortOut(files, books)`: ‏`files` قائمة `{ name, print, key }`، و`books` فيها `prints` و`keys` (كلاهما `Set`) لما دخل من قبل. أعد `{ take, twice, ask }`: ثلاث قوائم أسماء. بصمة معروفة: ‏`twice`. مفتاح معروف وبصمة جديدة: ‏`ask`. والباقي `take`. الملفات في القائمة نفسها تُقارن ببعضها أيضاً. لا تغيّر `books`.', 'Write `sortOut(files, books)`: `files` is a list of `{ name, print, key }`, and `books` has `prints` and `keys` (each a `Set`) of what went in before. Return `{ take, twice, ask }`: three lists of names. A known fingerprint: `twice`. A known key with a new fingerprint: `ask`. And the rest is `take`. The files of the list are compared with each other too. Do not change `books`.'),
      `function sortOut(files, books) {
  const take = files.filter(file => !books.prints.has(file.print)).map(file => file.name);
  return { take, twice: [], ask: [] };
}`,
      { test: `const books = { prints: new Set(["p1"]), keys: new Set(["olaya 01"]) };
const f = (name, print, key) => ({ name, print, key });
expect(sortOut([f("a", "p1", "olaya 01"), f("b", "p2", "olaya 01"), f("c", "p3", "malqa 01")], books), { take: ["c"], twice: ["a"], ask: ["b"] }, "against the books");
expect(sortOut([f("a", "p7", "malqa 02"), f("a (2)", "p7", "malqa 02"), f("a new", "p8", "malqa 02")], books), { take: ["a"], twice: ["a (2)"], ask: ["a new"] }, "against each other");
expect([books.prints.size, books.keys.size], [1, 1], "the books are as they were");
expect(sortOut([f("x", "p9", "olaya 01"), f("x again", "p9", "olaya 01")], books), { take: [], twice: ["x again"], ask: ["x"] }, "one question is enough");` },
      [B('ابدأ بنسختين: ‏`new Set(books.prints)`.', 'Begin with two copies: `new Set(books.prints)`.'), B('أضف البصمة في كل حالة، والمفتاح عند `take` فقط.', 'Add the fingerprint in each case, and the key only with `take`.')],
      `function sortOut(files, books) {
  const prints = new Set(books.prints), keys = new Set(books.keys);
  const result = { take: [], twice: [], ask: [] };
  for (const { name, print, key } of files) {
    if (prints.has(print)) { result.twice.push(name); continue; }
    prints.add(print);
    if (keys.has(key)) { result.ask.push(name); continue; }
    keys.add(key);
    result.take.push(name);
  }
  return result;
}`),
    D(B('اكتب `verdict(error, tries)`: ماذا نفعل بملف فشل؟ ‏`tries` عدد المحاولات مع هذه. الرموز `EBUSY` و`EPERM` و`ETIMEDOUT` و`ECONNRESET` مؤقتة: ‏`"wait"` حتى المحاولة الرابعة، ومن الخامسة `"failed"`. والرمز `ENOENT` يعني أن أحدهم أخذ الملف: ‏`"gone"`. و`ENOSPC` (القرص ممتلئ) تصيب كل الملفات: ‏`"stop"`. وكل شيء آخر `"failed"`. والرمز قد يكون في `error.cause`.', 'Write `verdict(error, tries)`: what do we do with a file that failed? `tries` counts the tries with this one. The codes `EBUSY`, `EPERM`, `ETIMEDOUT` and `ECONNRESET` are for the moment: `"wait"` up to the fourth try, and from the fifth `"failed"`. The code `ENOENT` means that somebody took the file: `"gone"`. `ENOSPC` (the disk is full) hits all files: `"stop"`. Everything else is `"failed"`. The code may be in `error.cause`.'),
      `function verdict(error, tries) {
  return error.code ? "wait" : "failed";
}`,
      { test: `const e = (code, more) => Object.assign(new Error("x", more), code && { code });
expect([verdict(e("EBUSY"), 1), verdict(e("EBUSY"), 4), verdict(e("EBUSY"), 5)], ["wait", "wait", "failed"], "for the moment, and then for good");
expect([verdict(e("ENOENT"), 1), verdict(e("ENOSPC"), 1)], ["gone", "stop"], "gone, and a full disk");
expect([verdict(e(), 1), verdict(e("ERR_X"), 1)], ["failed", "failed"], "for good");
expect([verdict(new Error("fetch failed", { cause: e("ECONNRESET") }), 2), verdict(new Error("x", { cause: e("ENOSPC") }), 9)], ["wait", "stop"], "the code is in the cause");` },
      [B('‏`const code = error.code ?? error.cause?.code;`', '`const code = error.code ?? error.cause?.code;`'), B('مجموعة للرموز المؤقتة، ثم سطر لكل جواب.', 'A `Set` for the codes of the moment, and then a line for each answer.')],
      `function verdict(error, tries) {
  const code = error.code ?? error.cause?.code;
  if (code === "ENOSPC") return "stop";
  if (code === "ENOENT") return "gone";
  const moment = ["EBUSY", "EPERM", "ETIMEDOUT", "ECONNRESET"].includes(code);
  return moment && tries < 5 ? "wait" : "failed";
}`),
    D(B('اكتب `live(work, wait, stopped)`: ما دامت `stopped()` غير صحيحة: ‏`await work()`، ثم `await wait(seconds)`. بعد جولة سليمة `seconds` هي 60. وبعد كل فشل متتالٍ تتضاعف: 120، 240، … حتى 3600. وجولة سليمة تعيدها إلى 60. فشل جولة لا يوقف الحلقة. وإن صار التوقف صحيحاً أثناء العمل فلا تنتظر. أعد عدد الجولات.', 'Write `live(work, wait, stopped)`: as long as `stopped()` is not true: `await work()`, and then `await wait(seconds)`. After a good round `seconds` is 60. After each failure in a row it doubles: 120, 240, … up to 3600. A good round brings it back to 60. A round that fails does not stop the loop. If it has to stop during the work, do not wait. Return the number of rounds.'),
      `async function live(work, wait, stopped) {
  while (!stopped()) {
    await work();
    await wait(60);
  }
}`,
      { test: `const waits = [], wait = async seconds => { waits.push(seconds); await null; };
let round = 0;
const work = bad => async () => { round += 1; await null; if (bad(round)) throw new Error("down"); };
expect([await live(work(() => false), wait, () => round >= 3), waits], [3, [60, 60]], "three good rounds");
round = 0; waits.length = 0;
expect([await live(work(n => n === 2 || n === 3), wait, () => round >= 5), waits], [5, [60, 120, 240, 60]], "two failures in the middle");
round = 0; waits.length = 0;
await live(work(() => true), wait, () => round >= 9);
expect(waits, [120, 240, 480, 960, 1920, 3600, 3600, 3600], "it never waits for more than an hour");
expect(await live(work(() => false), wait, () => true), 0, "stopped before it began");` },
      [B('‏`Math.min(60 * 2 ** failures, 3600)`.', '`Math.min(60 * 2 ** failures, 3600)`.'), B('‏`if (stopped()) break;` بين العمل والانتظار.', '`if (stopped()) break;` between the work and the wait.')],
      `async function live(work, wait, stopped) {
  let rounds = 0, failures = 0;
  while (!stopped()) {
    rounds += 1;
    try { await work(); failures = 0; } catch { failures += 1; }
    if (stopped()) break;
    await wait(Math.min(60 * 2 ** failures, 3600));
  }
  return rounds;
}`),
    D(B('اكتب `readSales(text)`: كل شيء أو لا شيء. السطر الأول `branch,day,item,sum`، ثم أسطر، ثم سطر أخير `END,عدد`. أعد `{ key, sum }`: ‏`key` مثل `olaya 2027-01-02`، و`sum` مجموع العمود. وارمِ خطأ إن: نقص سطر `END` (`not complete`)، أو اختلف العدد (`not complete`)، أو كان `sum` ليس رقماً (`line 3`)، أو كان فيه فرعان أو يومان (`line 4`).', 'Write `readSales(text)`: all or nothing. The first line is `branch,day,item,sum`, then come lines, and then a last line `END,count`. Return `{ key, sum }`: the `key` is like `olaya 2027-01-02`, and `sum` the sum of the column. Throw an error if: the line `END` is missing (`not complete`), the count is another (`not complete`), a `sum` is no number (`line 3`), or there are two branches or two days in it (`line 4`).'),
      `function readSales(text) {
  const rows = text.trim().split("\\n").slice(1).map(line => line.split(","));
  return { key: \`\${rows[0][0]} \${rows[0][1]}\`, sum: rows.reduce((all, row) => all + Number(row[3] ?? 0), 0) };
}`,
      { test: `const head = "branch,day,item,sum", file = (...lines) => [head, ...lines].join("\\r\\n") + "\\r\\n";
const A = "olaya,2027-01-02,Decaf,100", B = "olaya,2027-01-02,House blend,92.5";
const why = text => { try { return readSales(text); } catch (error) { return error.message; } };
expect(why(file(A, B, "END,2")), { key: "olaya 2027-01-02", sum: 192.5 }, "a good file");
expect([why(file(A, B)), why(file(A, "END,2")), why("")], Array(3).fill("not complete"), "a file that is not whole");
assert(String(why(file(A, "olaya,2027-01-02,Decaf,two", "END,2"))).includes("line 3"), "a sum that is no number: line 3");
assert(String(why(file(A, "olaya,2027-01-02,Decaf,", "END,2"))).includes("line 3"), "a sum that is missing: line 3");
assert(String(why(file(A, B, "malqa,2027-01-02,Decaf,5", "END,3"))).includes("line 4"), "another branch: line 4");
assert(String(why(file(A, "olaya,2027-01-03,Decaf,5", "END,2"))).includes("line 3"), "another day: line 3");` },
      [B('قطّع ونظّف الأسطر، ثم انظر إلى آخر سطر قبل أي شيء.', 'Cut and trim the lines, and look at the last one before anything else.'), B('رقم السطر = مكانه في القائمة + 2، بعد أن حذفت العناوين.', 'The number of a line is its place in the list + 2, once the headings are gone.'), B('‏`Number("")` صفر، فاسأل عن النص الفارغ أيضاً.', '`Number("")` is zero, so ask for an empty text too.')],
      `function readSales(text) {
  const lines = text.split("\\n").map(line => line.trim()).filter(Boolean);
  const [mark, count] = (lines.at(-1) ?? "").split(","), rows = lines.slice(1, -1).map(line => line.split(","));
  if (mark !== "END" || Number(count) !== rows.length || rows.length === 0) throw new Error("not complete");
  const key = \`\${rows[0][0]} \${rows[0][1]}\`;
  let sum = 0;
  rows.forEach(([branch, day, , value], i) => {
    if (!value || Number.isNaN(Number(value))) throw new Error(\`line \${i + 2}: "\${value ?? ""}" is not a number\`);
    if (\`\${branch} \${day}\` !== key) throw new Error(\`line \${i + 2}: this is not \${key}\`);
    sum += Number(value);
  });
  return { key, sum };
}`)
  ],
  code: [
    C(B('‏inbox.mjs: صندوق وارد يفرغ نفسه', 'inbox.mjs: an inbox that empties itself'), `// inbox.mjs      one round through the folder \`in\`. A schedule or a loop calls it again and again
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rename, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as wait } from "node:timers/promises";

const MOMENT = new Set(["EBUSY", "EPERM", "ECONNRESET", "ETIMEDOUT"]);

async function look(folder) {                                           // name -> size and time of the change
  const seen = new Map();
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (!entry.isFile() || entry.name.endsWith(".tmp") || entry.name.endsWith(".part") || entry.name.startsWith("~$")) continue;
    const { size, mtimeMs } = await stat(join(folder, entry.name));
    seen.set(entry.name, \`\${size} \${mtimeMs}\`);
  }
  return seen;
}

export async function oneRound(root, work, { books, quiet = 2000, say = console.error }) {
  const at = (...parts) => join(root, ...parts), count = { done: 0, twice: 0, failed: 0, waiting: 0 };
  for (const box of ["in", "done", "twice", "failed"]) await mkdir(at(box), { recursive: true });
  const before = await look(at("in"));
  await wait(quiet);
  const after = await look(at("in"));

  for (const [name, state] of [...after].sort()) {
    if (before.get(name) !== state || state.startsWith("0 ")) { count.waiting += 1; continue; }       // still being written
    let box = "done";
    try {
      const bytes = await readFile(at("in", name)), print = createHash("sha256").update(bytes).digest("hex");
      if (books.has(print)) box = "twice";
      else { await work(bytes, name); books.add(print); }                // \`books\`: save it in your notebook
    } catch (error) {
      if (MOMENT.has(error.code ?? error.cause?.code)) { count.waiting += 1; say(\`\${name}: \${error.message}, later\`); continue; }
      box = "failed";
      await writeFile(at("failed", \`\${name}.why.txt\`), \`\${error.message}\\nRepair the file and put it back into the folder in.\\n\`);
      say(\`\${name}: \${error.message}\`);
    }
    await rename(at("in", name), at(box, box === "failed" ? name : \`\${Date.now()} \${name}\`));
    count[box] += 1;
  }
  return count;
}`, { node: 1 })
  ],
  words: [
    W('inbox', 'مجلد توضع فيه ملفات تنتظر دورها', 'a folder for files that wait for their turn', 'The inbox is empty each evening.'),
    W('watcher', 'يخبرك حين يتغيّر شيء في مجلد', 'what tells you that something in a folder has changed', 'The watcher rings, and we look.'),
    W('fingerprint', 'رقم طويل يُحسب من محتوى ملف كله', 'a long number worked out from the whole content of a file', 'Both files have the same fingerprint.'),
    W('hash', 'الحساب الذي يعطي البصمة', 'the calculation that gives a fingerprint', 'We use the hash SHA-256.'),
    W('settle', 'أن يهدأ الشيء ولا يتغيّر بعد ذلك', 'to become quiet and change no more', 'We wait until the file settles.'),
    W('round', 'مرور واحد على كل ما في المجلد', 'one pass through all that is in the folder', 'Each round ends with one line in the log.')
  ],
  read: [
    R('Node.js: fs.watch, caveats', 'https://nodejs.org/api/fs.html#caveats', 'ما لا تعدك به على كل نظام.', 'What it does not promise on each system.'),
    R('Node.js: createHash', 'https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options', 'اقرأ المثال الذي يقرأ الملف قطعة قطعة.', 'Read the example that takes the file piece by piece.')
  ],
  challenge: B('شغّل صندوق وارد ليوم كامل، واطلب من صديق أن يكسره. يضع ملفات كبيرة ببطء، وملفاً مفتوحاً في Excel، والملف نفسه بثلاثة أسماء، وملفاً صفر بايت، وصورة باسم `.csv`، ومجلداً اسمه `new.csv`، واسماً من مئتي حرف. في المساء: كل ملف في مكان واحد من الأربعة، ومجموع الأعداد يساوي ما وضعه. اكتب ما فاجأك.',
        'Run an inbox for a whole day, and ask a friend to break it. They put in large files slowly, a file that is open in Excel, the same file under three names, a file of zero bytes, a picture called `.csv`, a folder called `new.csv`, and a name of two hundred letters. In the evening each file is in one of the four places, and the counts add up to what was put in. Write down what surprised you.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst books = new Set();\nconst files = [["a.csv", "p1"], ["a (2).csv", "p1"], ["b.csv", "p2"]];\nconst fresh = files.filter(([, print]) => !books.has(print) && books.add(print));\nconsole.log(fresh.length);\n```', 'What is printed?\n\n```js\nconst books = new Set();\nconst files = [["a.csv", "p1"], ["a (2).csv", "p1"], ["b.csv", "p2"]];\nconst fresh = files.filter(([, print]) => !books.has(print) && books.add(print));\nconsole.log(fresh.length);\n```'), ['2'], B('الثاني له بصمة الأول نفسها، مهما اختلف الاسم.', 'The second has the same fingerprint as the first, however the name differs.'), {}),
    T(B('عدد مرات الفشل المتتالية ثلاث. كم ثانية ننتظر؟\n\n```js\nconst pause = failures => Math.min(60 * 2 ** failures, 3600);\nconsole.log(pause(3));\n```', 'There were three failures in a row. How many seconds do we wait?\n\n```js\nconst pause = failures => Math.min(60 * 2 ** failures, 3600);\nconsole.log(pause(3));\n```'), ['480'], B('الانتظار يتضاعف: 60 ثم 120 ثم 240 ثم 480، ولا يزيد على ساعة.', 'The wait doubles: 60, 120, 240, and then 480. And it never goes over an hour.'), {}),
    T(B('أكمل: ‏`createHash("____")` لبصمة من 64 حرفاً، كما في الدرس.', 'Complete: `createHash("____")` for a fingerprint of 64 letters, as in the lesson.'), ['sha256', 'SHA256', 'sha-256'], B('الرقم في الاسم هو عدد البتات: 256 بتاً تُكتب في 64 حرفاً.', 'The number in the name counts bits: 256 of them are written as 64 letters.'), {}),
    Q(B('وصل حدث من `fs.watch`. ماذا تعرف يقيناً؟', 'An event comes from `fs.watch`. What do you know for sure?'), [
      B('أن عليّ أن أنظر في المجلد', 'that I should look into the folder'),
      B('أن ملفاً جديداً اكتمل', 'that a new file is complete'),
      B('أن ملفاً واحداً تغيّر مرة', 'that one file has changed once'),
      B('أن أحدهم حذف شيئاً', 'that somebody deleted something')
    ], B('كتابة واحدة أعطت حدثين، والحدث لا يقول هل انتهت.', 'One writing gave two events, and an event does not say whether it has ended.')),
    Q(B('الاسم نفسه `sales.csv`، والبصمة مختلفة. ما الاحتمال؟', 'The name `sales.csv` is the same, and the fingerprint is another. What may it be?'), [
      B('يوم جديد، أو تصحيح', 'a new day, or a correction'),
      B('الملف نفسه أُرسل مرتين', 'the same file, sent twice'),
      B('الملف تالف بالتأكيد', 'the file is surely broken'),
      B('البصمة أخطأت هذه المرة', 'the fingerprint was wrong this time')
    ], B('انظر إلى المفتاح: الفرع واليوم. هو الذي يفرق بين الاثنين.', 'Look at the key, the branch and the day. That tells the two apart.')),
    Q(B('الملف مفتوح في Excel فجاء `EBUSY`. أين يذهب؟', 'The file is open in Excel, and you get an `EBUSY`. Where does it go?'), [
      B('يبقى مكانه للجولة التالية', 'it stays there for the next round'),
      B('إلى `failed` ومعه السبب', 'to `failed`, with the reason'),
      B('إلى `done` كي لا يعطلنا', 'to `done`, so that it is out of the way'),
      B('نحذفه ونطلبه من جديد', 'we delete it and ask for it again')
    ], B('فشل مؤقت. وبعد خمس مرات يصير دائماً وينظر إليه إنسان.', 'It is a failure for the moment. After five times it is for good, and a person looks.')),
    Q(B('لماذا ليس `setInterval` لعمل قد يطول؟', 'Why no `setInterval` for work that may take long?'), [
      B('لا ينتظر نهاية السابق', 'it does not wait for the last one'),
      B('يتوقف وحده بعد ساعة', 'it stops by itself after an hour'),
      B('لا يقبل دالة `async`', 'it takes no `async` function'),
      B('أبطأ من `setTimeout`', 'it is slower than `setTimeout`')
    ], B('رأينا ثلاثة أعمال معاً. الحلقة تنتظر بعد العمل، فلا يلتقي اثنان.', 'We saw three jobs at once. A loop waits after the work, so two never meet.')),
    Q(B('السطر 150 من ملف فيه خطأ. ماذا عن الـ149 قبله؟', 'Line 150 of a file is wrong. What about the 149 before it?'), [
      B('لا تدخل، نفحص الكل أولاً', 'they stay out, we check all of it first'),
      B('تدخل، والباقي غداً', 'they go in, and the rest tomorrow'),
      B('تدخل، ونحذفها إن عاد', 'they go in, and we delete them if it comes back'),
      B('تُكتب في ملف ثالث', 'they are written into a third file')
    ], B('الملف سيعود بعد إصلاحه، وستدخل الأسطر الأولى مرتين.', 'The file comes back when it is mended, and the first lines would go in twice.')),
    O(B('رتّب رحلة ملف سليم.', 'Put in order the journey of a sound file.'), [
      B('يصل إلى `in`', 'it arrives in `in`'),
      B('ننتظر حتى يهدأ', 'we wait until it is quiet'),
      B('نسأل: هل بصمته في الدفتر؟', 'we ask: is its fingerprint in the notebook?'),
      B('نفحصه كله ثم نُدخله', 'we check all of it, and put it in'),
      B('نكتب البصمة وننقله إلى `done`', 'we write down the fingerprint, and move it to `done`')
    ], B('إن انقطعت الكهرباء قبل الأخيرة عاد الملف، والمفتاح يكشفه.', 'If the power goes before the last step, the file comes again, and its key gives it away.'))
  ]
};
