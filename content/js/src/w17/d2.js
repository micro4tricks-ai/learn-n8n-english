// JavaScript week 17, day 2 — first a plan, and then the work: find many files, show what would happen, look for clashes before the first change, move between disks, and take it back.
// Checked 2027-01-02 in Node 24 on Windows 11: rename writes over an existing file without a word, a rename from C: to E: ends with EXDEV, and on Windows glob("**/*.csv") also finds c.CSV.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('خطة، ثم عمل، ثم طريق للعودة', 'A plan, the work, and a way back'),
  goal: B('تغيّر مئات الملفات بلا خوف: تجدها، وتعرض ما سيحدث، وتكشف التصادم قبل أول تغيير، وتستطيع أن تعيد كل شيء.',
        'You change hundreds of files without fear: you find them, show what will happen, discover clashes before the first change, and can put everything back.'),
  learn: [
    L(B('خطة، ثم عمل', 'A plan, and then the work'),
      B('طلبت هدى أن تُعاد تسمية 1,400 صورة فاتورة: ‏`IMG_2211.jpg` تصير `2027-01-olaya-001.jpg`. كتبت حلقة تحسب الاسم وتغيّره في السطر نفسه. وعند الصورة 600 ظهر خطأ في الحساب. **600 اسم قديم ضاعت.**\n\nافصل بين اثنين: **من يقرر، ومن ينفّذ.**\n\n```js\nconst plan = names.map(name => ({ from: name, to: newName(name) }));       // decides; touches nothing\nfor (const { from, to } of plan) await rename(from, to);                   // does; decides nothing\n```\n\n**الخطة بيانات عادية**، فتستطيع أن:\n\n- تعرضها قبل أن تعمل. وهذا هو `--dry-run` كله، بلا كود آخر.\n- تفحصها كاملة: هل يطلب اثنان الاسم نفسه؟\n- تحفظها، فترجع منها.\n- تختبر الحساب بلا ملف واحد.\n\n**واجعل العرض هو المعتاد، والتنفيذ بكلمة:** ‏`node names.mjs` يعرض، و`node names.mjs --apply` ينفّذ. من نسي الخيار رأى قائمة، ولم يخسر شيئاً.\n\n**اعرض ما يكفي للحكم:** العدد، وأول خمسة، **وما هو غريب** كله: ما لن يتغيّر، وما لم نفهمه. لا أحد يقرأ 1,400 سطر.\n\n**والخطأ الشائع:** ‏`--dry-run` فيه حساب، والتنفيذ فيه حساب آخر يشبهه. بعد شهر يعرض الأول شيئاً، ويفعل الثاني غيره.',
        'Huda asked for 1,400 pictures of invoices to be renamed: `IMG_2211.jpg` becomes `2027-01-olaya-001.jpg`. You wrote a loop that works out a name and changes it on the same line. At picture 600 a mistake showed up. **600 old names were gone.**\n\nKeep two apart: **the one who decides, and the one who does.**\n\n```js\nconst plan = names.map(name => ({ from: name, to: newName(name) }));       // decides; touches nothing\nfor (const { from, to } of plan) await rename(from, to);                   // does; decides nothing\n```\n\n**The plan is ordinary data,** so you can:\n\n- show it before the work. That is all of `--dry-run`, without any other code.\n- check it as a whole: do two of them want the same name?\n- save it, and go back by it.\n- test the thinking without a single file.\n\n**And let showing be the usual, and doing need a word:** `node names.mjs` shows, and `node names.mjs --apply` does. Those who forget the option see a list, and lose nothing.\n\n**Show enough to judge by:** the count, the first five, and **all that is strange**: what will not change, and what we did not understand. Nobody reads 1,400 lines.\n\n**And the common mistake:** the `--dry-run` has one way of thinking, and the real run has another that looks like it. After a month the first shows one thing, and the second does something else.'),
      `const names = ["IMG_2211.jpg", "IMG_2212.jpg", "notes.txt", "IMG_2213.JPG", "2027-01-olaya-009.jpg"];

function makePlan(names, { month, branch }) {
  const plan = [], left = [];
  for (const name of names) {
    const [stem, ending] = [name.slice(0, name.lastIndexOf(".")), name.slice(name.lastIndexOf(".")).toLowerCase()];
    if (ending !== ".jpg") left.push(\`\${name}: not a picture\`);
    else if (!stem.startsWith("IMG_")) left.push(\`\${name}: it has a name already\`);
    else plan.push({ from: name, to: \`\${month}-\${branch}-\${String(plan.length + 1).padStart(3, "0")}\${ending}\` });
  }
  return { plan, left };
}

const { plan, left } = makePlan(names, { month: "2027-01", branch: "olaya" });
console.log(\`\${plan.length} of \${names.length} would change\`);
for (const { from, to } of plan.slice(0, 5)) console.log(\`  \${from} -> \${to}\`);
console.log(\`left alone:\\n  \${left.join("\\n  ")}\`);`,
      B('شغّلت الأداة «فقط لأرى كيف تعمل». كان المعتاد فيها أن تنفّذ.', 'You ran the tool “just to see how it works”. Its usual way was to do the work.'), { node: 1 }),
    L(B('جد الملفات كلها', 'Find all the files'),
      B('‏`readdir` تعطي مجلداً واحداً. ومع مجلدات داخل مجلدات تكتب **نمطاً**:\n\n```js\nimport { glob } from "node:fs/promises";\n\nfor await (const path of glob("**/*.csv", { cwd: "in", exclude: ["done/**"] })) console.log(path);\n```\n\n| النمط | يجد |\n| --- | --- |\n| `*.csv` | في هذا المجلد وحده |\n| `**/*.csv` | هنا وفي كل مجلد تحته |\n| `olaya-*.csv` | ما يبدأ بـ`olaya-` |\n| `*.{csv,txt}` | نوعين |\n\n**أربعة أشياء رأيناها حين جرّبنا:**\n\n- المسارات تعود نسبية إلى `cwd`. اجمعها معه بـ`join` قبل أن تقرأ.\n- في Windows تعود بـ`\\`، وفي Linux بـ`/`. فلا تقارن نصوص المسارات، ولا تقطعها عند `/`.\n- في Windows وجد `*.csv` ملفاً اسمه `c.CSV`. **وفي Linux لا يجده.** الأداة التي عملت على جهازك تترك ملفات على الخادم.\n- الترتيب غير مضمون. رتّب القائمة قبل أن ترقّمها، وإلا تغيّرت الأرقام بين مرتين.\n\n**واجمع القائمة كلها أولاً، ثم غيّر.** إن غيّرت الأسماء وأنت تمشي في المجلد، فقد تقابل الملف نفسه مرة ثانية باسمه الجديد.\n\n**ومن يكتب النمط؟** ‏`node tool.mjs *.csv` في Linux: نافذة الأوامر تفك النمط، فيصلك كل اسم وحده. وفي Windows يصلك النص `*.csv` كما هو. لذلك اطلب النمط بين علامتي تنصيص، وفكّه أنت: ‏`node tool.mjs "*.csv"`.',
        '`readdir` gives one folder. For folders inside folders you write a **pattern**:\n\n```js\nimport { glob } from "node:fs/promises";\n\nfor await (const path of glob("**/*.csv", { cwd: "in", exclude: ["done/**"] })) console.log(path);\n```\n\n| The pattern | What it finds |\n| --- | --- |\n| `*.csv` | in this folder alone |\n| `**/*.csv` | here, and in each folder below |\n| `olaya-*.csv` | what begins with `olaya-` |\n| `*.{csv,txt}` | two kinds |\n\n**Four things that we saw when we tried:**\n\n- The paths come back relative to `cwd`. Put them together with it by `join` before you read.\n- On Windows they come with a `\\`, and on Linux with a `/`. So do not compare the texts of paths, and do not cut them at a `/`.\n- On Windows `*.csv` found a file called `c.CSV`. **On Linux it does not.** A tool that worked on your computer leaves files behind on the server.\n- The order is not promised. Sort the list before you number it, or the numbers change from one run to the next.\n\n**And gather the whole list first, and then change.** If you rename while you walk through the folder, you may meet the same file again under its new name.\n\n**And who reads the pattern?** With `node tool.mjs *.csv` on Linux the command window opens the pattern, and you get each name by itself. On Windows you get the text `*.csv` as it is. So ask for the pattern in quotes, and open it yourself: `node tool.mjs "*.csv"`.'),
      `import { glob, mkdir, writeFile } from "node:fs/promises";
import { join, sep } from "node:path";

for (const path of ["in/olaya/jan 10.csv", "in/olaya/jan 9.csv", "in/malqa/jan.csv", "in/malqa/notes.txt", "in/done/old.csv"]) {
  const parts = path.split("/");
  await mkdir(join(...parts.slice(0, -1)), { recursive: true });
  await writeFile(join(...parts), "id\\n1\\n");
}

async function find(pattern, folder, exclude = []) {
  const paths = [];
  for await (const path of glob(pattern, { cwd: folder, exclude })) paths.push(path.split(sep).join("/"));      // one look on all systems
  return paths.sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}
console.log(await find("**/*.csv", "in", ["done/**"]));
console.log(await find("*/*.{csv,txt}", "in"));
console.log(await find("*.csv", "in"));`,
      B('كتبت `*.csv` بدلاً من `**/*.csv`. قالت الأداة «0 ملفات، تم» كل ليلة، وانتهت بصفر. ملف واحد على الأقل يجب أن يكون شرطاً.', 'You wrote `*.csv` and not `**/*.csv`. Each night the tool said “0 files, done” and ended with a zero. At least one file should have been a condition.'), { node: 1 }),
    L(B('التصادم: انظر قبل أول تغيير', 'Clashes: look before the first change'),
      B('جرّبنا: ملف `o1` فيه «1»، وملف `o2` فيه «2». ثم `rename("o1", "o2")`. **لا خطأ، ولا سؤال. وضاعت «2».**\n\nلذلك افحص الخطة كلها قبل أن تلمس أول ملف:\n\n| التصادم | المثال |\n| --- | --- |\n| اثنان يطلبان الاسم نفسه | `a 1.csv` و`a-1.csv`، وكلاهما يصير `a-1.csv` |\n| الاسم موجود ولن يتحرك | `report.csv` هناك منذ سنة |\n| الفرق في حجم الحرف فقط | `Olaya.csv` و`olaya.csv` ملف واحد في Windows |\n| تبديل: ‏`a` إلى `b`، و`b` إلى `a` | كل اسم موجود، وكلاهما سيتحرك |\n\n**قارن بالأحرف الصغيرة دائماً.** أداة نجحت على Linux بملفين اسمهما `Olaya` و`olaya` تفقد أحدهما حين تُنسخ إلى Windows.\n\n**والتبديل له حل معروف:** غيّر الجميع إلى أسماء مؤقتة لا يملكها أحد، ثم إلى الأسماء الأخيرة.\n\n**وماذا تفعل عند التصادم؟ قرار واحد، مكتوب في الأداة:**\n\n- **توقّف كلها** ولا تغيّر شيئاً. هذا هو المعتاد الصحيح لإعادة التسمية.\n- **أضف رقماً**: ‏`report (2).csv`. مناسب لصندوق وارد.\n- **اكتب فوقه.** فقط حين يقول الإنسان ذلك بخيار واضح.\n\n**وبين الفحص والعمل لحظة** قد يصنع فيها برنامج آخر الاسم. لمن يهمه ذلك: ‏`copyFile(a, b, constants.COPYFILE_EXCL)` ترمي `EEXIST`، ثم تحذف الأصل.',
        'We tried it: a file `o1` with “1”, and a file `o2` with “2”. Then `rename("o1", "o2")`. **No error, and no question. And the “2” was gone.**\n\nSo check the whole plan before you touch the first file:\n\n| The clash | For example |\n| --- | --- |\n| two want the same name | `a 1.csv` and `a-1.csv`, and both become `a-1.csv` |\n| the name is there, and will not move | `report.csv` has been there for a year |\n| the case of a letter is the only difference | `Olaya.csv` and `olaya.csv` are one file on Windows |\n| a swap: `a` to `b`, and `b` to `a` | each name is there, and both will move |\n\n**Always compare in small letters.** A tool that worked on Linux with two files `Olaya` and `olaya` loses one of them when they are copied to Windows.\n\n**And a swap has a known cure:** rename all of them to names for the moment that nobody has, and then to the last names.\n\n**And what do you do at a clash? One decision, written into the tool:**\n\n- **Stop it all** and change nothing. That is the right usual way for renaming.\n- **Add a number**: `report (2).csv`. It suits an inbox.\n- **Write over it.** Only when a person says so with a clear option.\n\n**And between the check and the work there is a moment** in which another program may make that name. For those who care: `copyFile(a, b, constants.COPYFILE_EXCL)` throws an `EEXIST`, and then you delete the original.'),
      `import { rename, writeFile, readFile } from "node:fs/promises";

await writeFile("o1", "the new one");
await writeFile("o2", "the only copy of March");
await rename("o1", "o2");
console.log("no error, and o2 is now:", await readFile("o2", "utf8"));

function clashes(plan, there) {
  const key = name => name.toLowerCase(), moving = new Set(plan.map(step => key(step.from))), wanted = new Map(), found = [];
  const fixed = new Set(there.map(key).filter(name => !moving.has(name)));
  for (const { from, to } of plan) {
    if (fixed.has(key(to))) found.push(\`\${from} -> \${to}: this name is taken\`);
    else if (wanted.has(key(to))) found.push(\`\${from} -> \${to}: \${wanted.get(key(to))} wants it too\`);
    else wanted.set(key(to), from);
  }
  return found;
}
const there = ["a 1.csv", "a-1.txt", "b.csv", "Report.csv", "x", "y"];
console.log(clashes([{ from: "a 1.csv", to: "a-1.csv" }, { from: "a-1.txt", to: "A-1.csv" }, { from: "b.csv", to: "report.csv" }], there));
console.log("a swap is no clash:", clashes([{ from: "x", to: "y" }, { from: "y", to: "x" }], there));`,
      B('الفحص كان داخل الحلقة: ينظر قبل كل تغيير. فتوقفت الأداة عند الملف 900، ونصف المجلد بأسماء جديدة.', 'The check was inside the loop: it looked before each change. So the tool stopped at file 900, and half of the folder had new names.'), { node: 1 }),
    L(B('النقل، ولو بين قرصين', 'Moving, even between two disks'),
      B('‏`rename` تنقل أيضاً، وهي فورية مهما كبر الملف: تغيّر العنوان ولا تنسخ شيئاً. **لكن داخل القرص نفسه فقط.** جرّبناها من `C:` إلى `E:`:\n\n```text\nEXDEV: cross-device link not permitted\n```\n\nوهذا ما تقابله مع قرص خارجي، ومجلد شبكة، وداخل Docker. فالنقل هناك ثلاث خطوات:\n\n```js\nawait copyFile(from, draft);                       // 1. copy, under a name for the moment\nif ((await stat(draft)).size !== (await stat(from)).size) throw new Error("the copy is not whole");   // 2. look\nawait rename(draft, to);                           //    and now it has its name\nawait rm(from);                                    // 3. and only then delete\n```\n\n**لماذا الاسم المؤقت؟** النسخ يأخذ وقتاً. من يراقب المجلد الآخر يجد ملفاً ناقصاً بالاسم الصحيح. ومع `rename` في الآخر يظهر كاملاً.\n\n**ولماذا لا نحذف قبل أن ننظر؟** القرص امتلأ، أو الشبكة انقطعت. الخطوة التي لا رجعة فيها تأتي في الآخر دائماً.\n\n**واجعلها دالة واحدة** تجرّب `rename` أولاً، وتنسخ فقط حين يقول الخطأ `EXDEV`. وكل رمز آخر يبقى خطأ.\n\n**والحجم فحص سريع، وليس دليلاً كاملاً.** لملفات لا تعوّض قارن البصمة (اليوم الخامس).\n\n**وتذكّر:** النسخة الجديدة تاريخها اليوم. إن كان التاريخ مهماً فأعده بـ`utimes`.',
        '`rename` moves too, and it is instant however large the file is: it changes the address, and copies nothing. **But only inside the same disk.** We tried it from `C:` to `E:`:\n\n```text\nEXDEV: cross-device link not permitted\n```\n\nThis is what you meet with an outside disk, a network folder, and inside Docker. There a move has three steps:\n\n```js\nawait copyFile(from, draft);                       // 1. copy, under a name for the moment\nif ((await stat(draft)).size !== (await stat(from)).size) throw new Error("the copy is not whole");   // 2. look\nawait rename(draft, to);                           //    and now it has its name\nawait rm(from);                                    // 3. and only then delete\n```\n\n**Why the name for the moment?** Copying takes time. Those who watch the other folder would find half a file under the right name. With a `rename` at the end it appears whole.\n\n**And why not delete before we look?** The disk was full, or the network broke. The step that cannot be undone always comes last.\n\n**And make it one function** that tries a `rename` first, and copies only when the error says `EXDEV`. Every other code stays an error.\n\n**The size is a quick check, and no full proof.** For files that cannot be replaced, compare the fingerprint (day five).\n\n**And remember:** the new copy has the date of today. If the date matters, put it back with `utimes`.'),
      `import { copyFile, mkdir, readFile, rename, rm, stat, utimes, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

async function move(from, to, { renameFile = rename } = {}) {
  await mkdir(dirname(to), { recursive: true });
  try { await renameFile(from, to); return "renamed"; }
  catch (error) { if (error.code !== "EXDEV") throw error; }
  const draft = \`\${to}.tmp\`, before = await stat(from);
  try {
    await copyFile(from, draft);
    if ((await stat(draft)).size !== before.size) throw new Error(\`\${from}: the copy is not whole\`);
    await utimes(draft, before.atime, before.mtime);                       // the old date
    await rename(draft, to);
  } catch (error) { await rm(draft, { force: true }); throw error; }
  await rm(from);
  return "copied, checked and deleted";
}

await writeFile("a.csv", "one"); await writeFile("b.csv", "two");
console.log(await move("a.csv", "archive/2027/a.csv"));
const otherDisk = async () => { throw Object.assign(new Error("cross-device link not permitted"), { code: "EXDEV" }); };      // as from C: to E:
console.log(await move("b.csv", "archive/2027/b.csv", { renameFile: otherDisk }), "|", await readFile("archive/2027/b.csv", "utf8"));
console.log(await move("gone.csv", "x/gone.csv").catch(error => error.code));`,
      B('نسخت ثم حذفت في سطرين، بلا فحص بينهما. كان القرص الخارجي ممتلئاً، ونسخته صفر بايت.', 'You copied and deleted on two lines with no check between them. The outside disk was full, and its copy had zero bytes.'), { node: 1 }),
    L(B('التراجع: دفتر لما فعلته', 'Undo: a notebook of what you did'),
      B('بعد ساعة قالت هدى: «الفرع كان الملقا، وليس العليا». هل تستطيع أن تعيدها؟ نعم، إن كتبت ما فعلت:\n\n```js\nfor (const step of plan) {\n  await appendFile(journal, `${JSON.stringify(step)}\\n`);      // 1. write what you are going to do\n  await move(step.from, step.to);                               // 2. and do it\n}\n```\n\n**لماذا الكتابة قبل العمل؟** إن توقف البرنامج بين السطرين، ففي الدفتر خطوة ربما لم تحدث. وهذا يُكشف: ننظر أين الملف. والعكس، خطوة حدثت ولم تُكتب، لا يعرف بها أحد.\n\n**والتراجع من الآخر إلى الأول.** ‏`a` صار `b`، ثم `b` صار `c`. إن بدأت من الأول تبحث عن `b`، ولا وجود له.\n\n```js\nfor (const { from, to } of steps.toReversed()) await move(to, from);\n```\n\n**والتراجع نفسه خطة:** اعرضها أولاً، وافحص تصادمها.\n\n**والحذف لا تراجع عنه.** فلا تحذف:\n\n1. انقل إلى `archive/2027-01-02/`.\n2. وبعد ثلاثين يوماً احذف من الأرشيف ما هو أقدم.\n3. **واترك دائماً أحدث ثلاثة، مهما كان عمرها.** إن توقف برنامج النسخ شهرين، فقاعدة «احذف الأقدم من ثلاثين يوماً» وحدها تحذف كل نسخة عندك.\n\n**اسأل نفسك قبل كل أداة تغيّر أشياء: إن كنت مخطئاً، فكيف أعود؟** إن لم يكن عندك جواب، فلا تشغّلها بعد.',
        'An hour later Huda said: “That was the Malqa branch, and not Olaya.” Can you put it back? Yes, if you wrote down what you did:\n\n```js\nfor (const step of plan) {\n  await appendFile(journal, `${JSON.stringify(step)}\\n`);      // 1. write what you are going to do\n  await move(step.from, step.to);                               // 2. and do it\n}\n```\n\n**Why write before the work?** If the program stops between the two lines, the notebook has a step that perhaps did not happen. That can be found out: we look where the file is. The other way round, a step that happened and was not written, nobody will ever know of.\n\n**And an undo goes from the last to the first.** `a` became `b`, and then `b` became `c`. If you begin with the first, you look for a `b` that is not there.\n\n```js\nfor (const { from, to } of steps.toReversed()) await move(to, from);\n```\n\n**And the undo is itself a plan:** show it first, and look for its clashes.\n\n**And there is no undo for deleting.** So do not delete:\n\n1. Move to `archive/2027-01-02/`.\n2. After thirty days delete from the archive what is older.\n3. **And always keep the newest three, whatever their age.** If the backup program stands still for two months, the rule “delete what is older than thirty days” alone deletes every copy you have.\n\n**Before each tool that changes things, ask yourself: if I am wrong, how do I get back?** If you have no answer, do not run it yet.'),
      `import { appendFile, readFile, readdir, rename, writeFile } from "node:fs/promises";

for (const name of ["IMG_1.jpg", "IMG_2.jpg", "IMG_3.jpg"]) await writeFile(name, name);
const plan = [1, 2, 3].map(n => ({ from: \`IMG_\${n}.jpg\`, to: \`olaya-00\${n}.jpg\` }));
const pictures = async () => (await readdir(".")).filter(name => name.endsWith(".jpg")).join(", ");

for (const step of plan) {
  await appendFile("journal.jsonl", \`\${JSON.stringify(step)}\\n\`);
  await rename(step.from, step.to);
}
console.log("after :", await pictures());

const there = new Set(await readdir("."));
const steps = (await readFile("journal.jsonl", "utf8")).trim().split("\\n").map(line => JSON.parse(line));
for (const { from, to } of steps.toReversed()) {
  if (!there.has(to)) { console.log(\`\${to} is not there, so this step did not happen\`); continue; }
  await rename(to, from);
}
console.log("undone:", await pictures());`,
      B('«احذف النسخ الأقدم من ثلاثين يوماً» عملت كل ليلة بنجاح. والنسخ نفسه كان متوقفاً منذ شهر، ولم يبق شيء.', '“Delete the copies older than thirty days” worked well each night. The copying itself had stopped a month ago, and nothing was left.'), { node: 1 })
  ],
  practice: [
    P('اكتب أداة تعيد تسمية صور مجلد (انسخ المجلد أولاً!) بتاريخ كل ملف من `stat`. المعتاد أن تعرض فقط.', 'Write a tool that renames the pictures of a folder (copy the folder first!) by the date of each file from `stat`. Its usual way is only to show.', 'بلا `--apply` لا يتغيّر تاريخ تعديل المجلد ولا اسم فيه.', 'Without an `--apply` neither the date of the folder changes, nor a name in it.'),
    P('ضع في المجلد صورتين لهما التاريخ نفسه.', 'Put two pictures with the same date into the folder.', 'الأداة ترفض الخطة كلها وتسمي الاثنتين، أو تضيف رقماً. ولا تفقد واحدة.', 'The tool refuses the whole plan and names the two, or it adds a number. It does not lose one.'),
    P('أضف أمر `undo`، وتراجع، ثم قارن المجلد بالنسخة التي صنعتها أولاً.', 'Add a command `undo`, go back, and compare the folder with the copy that you made first.', 'الأسماء نفسها والعدد نفسه.', 'The same names, and the same number of them.'),
    P('جد بـ`glob` كل ملف `.mjs` في مشاريعك، بلا `node_modules`.', 'Find each `.mjs` file of your projects with `glob`, without `node_modules`.', '‏`exclude: ["**/node_modules/**"]`. جرّب بدونها، وانظر إلى الزمن.', '`exclude: ["**/node_modules/**"]`. Try it without, and look at the time.'),
    P('إن كان عندك قرص خارجي فانقل إليه ملفاً بـ`rename`، ثم بدالة `move` من الدرس.', 'If you have an outside disk, move a file to it with `rename`, and then with the function `move` of the lesson.', 'الأولى `EXDEV`، والثانية تنجح وتبقي تاريخ الملف.', 'The first gives an `EXDEV`, and the second works and keeps the date of the file.'),
    P('اكتب قاعدة لحذف النسخ القديمة عندك، وجرّبها على قائمة تواريخ قبل أي ملف.', 'Write a rule for deleting your old copies, and try it on a list of dates before any file.', 'قائمة كلها قديمة: يبقى منها ثلاثة.', 'A list in which all are old: three of them stay.')
  ],
  drills: [
    D(B('اكتب `planNames(names)`: تنظّف أسماء ملفات. كل مجموعة مسافات تصير `-`، والأحرف صغيرة. أعد خطوة `{ from, to }` لكل اسم **يتغيّر فقط**، مرتبة بالاسم القديم. ولا تغيّر القائمة التي أُعطيت.', 'Write `planNames(names)`: it tidies file names. Each run of spaces becomes a `-`, and the letters become small. Return a step `{ from, to }` only for each name **that changes**, sorted by the old name. Do not change the list that you are given.'),
      `function planNames(names) {
  return names.sort().map(name => ({ from: name, to: name.toLowerCase().replace(" ", "-") }));
}`,
      { test: `const names = ["Olaya  Jan 5.CSV", "done.csv", "Abu Ali.csv"], before = [...names];
expect(planNames(names), [{ from: "Abu Ali.csv", to: "abu-ali.csv" }, { from: "Olaya  Jan 5.CSV", to: "olaya-jan-5.csv" }], "two change");
expect(names, before, "the list that was given");
expect(planNames(["a.csv"]), [], "nothing to do");
expect(planNames([" a b .csv"]), [{ from: " a b .csv", to: "a-b-.csv" }], "no hyphen at the front");` },
      [B('‏`name.split(" ").filter(Boolean).join("-")` تجمع المسافات المتتالية.', '`name.split(" ").filter(Boolean).join("-")` takes runs of spaces together.'), B('‏`toSorted()` تعطي قائمة جديدة.', '`toSorted()` gives a new list.')],
      `function planNames(names) {
  return names.toSorted()
    .map(from => ({ from, to: from.split(" ").filter(Boolean).join("-").toLowerCase() }))
    .filter(({ from, to }) => from !== to);
}`),
    D(B('اكتب `clash(plan, there)`: أعد أول مشكلة أو `null`. ‏`there` أسماء الملفات الموجودة. ‏`{ to, why: "taken" }` إن كان الاسم موجوداً ولا ينتقل. ‏`{ to, why: "twice" }` إن طلبه اثنان. المقارنة لا تهتم بحجم الحرف. والتبديل بين اسمين ليس مشكلة.', 'Write `clash(plan, there)`: return the first problem, or `null`. `there` are the names of the files that exist. `{ to, why: "taken" }` if the name is there and does not move away. `{ to, why: "twice" }` if two want it. Large and small letters do not matter. A swap of two names is no problem.'),
      `function clash(plan, there) {
  for (const { to } of plan) if (there.includes(to)) return { to, why: "taken" };
  return null;
}`,
      { test: `const s = (...pairs) => pairs.map(([from, to]) => ({ from, to }));
expect(clash(s(["a", "x"], ["b", "y"]), ["a", "b", "c"]), null, "all is well");
expect(clash(s(["a", "x"], ["b", "C"]), ["a", "b", "c"]), { to: "C", why: "taken" }, "the name is there, in another case");
expect(clash(s(["a", "x"], ["b", "X"]), ["a", "b"]), { to: "X", why: "twice" }, "two want it");
expect(clash(s(["a", "b"], ["b", "a"]), ["a", "b"]), null, "a swap");
expect(clash(s(["a", "A"]), ["a"]), null, "only the case changes");` },
      [B('مجموعتان: ما سيتحرك (`from`)، وما طُلب حتى الآن.', 'Two sets: what will move (the `from`), and what was asked for so far.'), B('الاسم مأخوذ إن كان في `there`، وليس في ما سيتحرك.', 'A name is taken if it is in `there`, and not among those that move.')],
      `function clash(plan, there) {
  const low = text => text.toLowerCase();
  const moving = new Set(plan.map(step => low(step.from))), wanted = new Set();
  const fixed = new Set(there.map(low).filter(name => !moving.has(name)));
  for (const { to } of plan) {
    if (fixed.has(low(to))) return { to, why: "taken" };
    if (wanted.has(low(to))) return { to, why: "twice" };
    wanted.add(low(to));
  }
  return null;
}`),
    D(B('اكتب `apply(plan, write, move)`. لكل خطوة: ‏`await write(step)` في الدفتر، ثم `await move(step.from, step.to)`. عند أول فشل توقف. أعد `{ done, failed }`: عدد ما تم، و`failed` هي `null` أو `{ from, why }`.', 'Write `apply(plan, write, move)`. For each step: `await write(step)` into the notebook, and then `await move(step.from, step.to)`. Stop at the first failure. Return `{ done, failed }`: how many were done, and `failed` is `null` or `{ from, why }`.'),
      `async function apply(plan, write, move) {
  for (const step of plan) {
    await move(step.from, step.to);
    await write(step);
  }
  return { done: plan.length, failed: null };
}`,
      { test: `const log = [], write = async step => { await null; log.push(\`write \${step.from}\`); };
const move = bad => async (from, to) => { await null; if (from === bad) throw new Error("busy"); log.push(\`move \${from} \${to}\`); };
const plan = [["a", "1"], ["b", "2"], ["c", "3"]].map(([from, to]) => ({ from, to }));
expect(await apply(plan.slice(0, 2), write, move()), { done: 2, failed: null }, "all done");
expect(log, ["write a", "move a 1", "write b", "move b 2"], "the order");
log.length = 0;
expect([await apply(plan, write, move("b")), log.at(-1)], [{ done: 1, failed: { from: "b", why: "busy" } }, "write b"], "it stops at b");
log.length = 0;
expect([await apply(plan, async () => { throw new Error("disk full"); }, move()), log], [{ done: 0, failed: { from: "a", why: "disk full" } }, []], "no notebook, no move");` },
      [B('عدّاد `done` يزيد بعد `move`.', 'A counter `done` goes up after the `move`.'), B('‏`try` حول الخطوة كلها: إن فشل الدفتر فلا نقل.', 'The `try` is around the whole step: if the notebook fails, nothing moves.')],
      `async function apply(plan, write, move) {
  let done = 0;
  for (const step of plan) {
    try {
      await write(step);
      await move(step.from, step.to);
    } catch (error) { return { done, failed: { from: step.from, why: error.message } }; }
    done += 1;
  }
  return { done, failed: null };
}`),
    D(B('اكتب `undoPlan(journal, there)`: ‏`journal` خطوات تمت بالترتيب، و`there` الأسماء الموجودة الآن. أعد خطوات التراجع من الآخر إلى الأول. واترك خطوة لم تحدث (اسمها الجديد غير موجود). وتذكّر أن كل تراجع يغيّر ما هو موجود: ‏`a→b` ثم `b→c`.', 'Write `undoPlan(journal, there)`: `journal` are the steps in the order in which they were written, and `there` the names that exist now. Return the steps back, from the last to the first. Leave out a step that did not happen (its new name is not there). And remember that each step back changes what is there: `a→b` and then `b→c`.'),
      `function undoPlan(journal, there) {
  return journal.filter(step => there.includes(step.to)).map(({ from, to }) => ({ from: to, to: from }));
}`,
      { test: `const s = (...pairs) => pairs.map(([from, to]) => ({ from, to }));
expect(undoPlan(s(["a", "1"], ["b", "2"]), ["1", "2"]), s(["2", "b"], ["1", "a"]), "two steps");
expect(undoPlan(s(["a", "b"], ["b", "c"]), ["c"]), s(["c", "b"], ["b", "a"]), "the same file twice");
expect(undoPlan(s(["a", "1"], ["b", "2"]), ["1", "b"]), s(["1", "a"]), "the last step did not happen");
expect(undoPlan([], ["x"]), [], "an empty notebook");` },
      [B('‏`Set` لما هو موجود الآن. مع كل تراجع احذف اسماً وأضف اسماً.', 'A `Set` of what is there now. With each step back, take one name out and put one in.'), B('‏`journal.toReversed()`.', '`journal.toReversed()`.')],
      `function undoPlan(journal, there) {
  const now = new Set(there), back = [];
  for (const { from, to } of journal.toReversed()) {
    if (!now.has(to)) continue;
    now.delete(to);
    now.add(from);
    back.push({ from: to, to: from });
  }
  return back;
}`),
    D(B('اكتب `toDelete(copies, { days, keep, today })`: ‏`copies` قائمة `{ name, date }` بتواريخ مثل `2027-01-02`. أعد أسماء ما عمره أكثر من `days` يوماً، الأقدم أولاً. **لكن أحدث `keep` نسخ لا تُحذف أبداً.** ونسخة بتاريخ لا يُفهم لا تُحذف.', 'Write `toDelete(copies, { days, keep, today })`: `copies` is a list of `{ name, date }` with dates such as `2027-01-02`. Return the names of those that are more than `days` days old, the oldest first. **But the newest `keep` copies are never deleted.** And a copy with a date that cannot be understood is not deleted.'),
      `function toDelete(copies, { days, keep, today }) {
  return copies.filter(copy => new Date(today) - new Date(copy.date) > days * 1000).map(copy => copy.name);
}`,
      { test: `const c = (...dates) => dates.map(date => ({ name: \`copy \${date}\`, date }));
const rule = { days: 30, keep: 2, today: "2027-03-01" };
expect(toDelete(c("2027-02-27", "2026-12-01", "2027-02-28", "2026-11-01"), rule), ["copy 2026-11-01", "copy 2026-12-01"], "two old ones");
expect(toDelete(c("2026-10-01", "2026-10-02", "2026-10-03"), rule), ["copy 2026-10-01"], "all are old: two stay");
expect(toDelete(c("2027-01-30", "2027-01-29", "2027-02-10", "2027-02-11"), rule), ["copy 2027-01-29"], "thirty days exactly is not more than thirty");
expect(toDelete(c("soon", "2026-01-01", "2026-01-02", "2026-01-03"), rule), ["copy 2026-01-01"], "a strange date");` },
      [B('أبعد التواريخ الغريبة أولاً، ثم رتّب من الأحدث، ثم `slice(keep)`.', 'First put aside the strange dates, then sort with the newest first, and then `slice(keep)`.'), B('يوم واحد = `24 * 60 * 60 * 1000`.', 'One day is `24 * 60 * 60 * 1000`.'), B('‏`toReversed()` في الآخر: الأقدم أولاً.', '`toReversed()` at the end: the oldest first.')],
      `function toDelete(copies, { days, keep, today }) {
  const DAY = 24 * 60 * 60 * 1000, age = copy => (new Date(today) - new Date(copy.date)) / DAY;
  return copies
    .filter(copy => !Number.isNaN(age(copy)))
    .toSorted((a, b) => age(a) - age(b))
    .slice(keep)
    .filter(copy => age(copy) > days)
    .toReversed()
    .map(copy => copy.name);
}`)
  ],
  code: [
    C(B('‏bulk.mjs: غيّر ملفات كثيرة، وتراجع إن أخطأت', 'bulk.mjs: change many files, and go back if you were wrong'), `// bulk.mjs      plan -> check -> show -> apply -> undo. Every tool that renames or moves can use it
import { appendFile, copyFile, mkdir, readFile, rename, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname } from "node:path";

const low = path => path.toLowerCase();

export function problems(plan) {                                       // look at the whole plan first
  const moving = new Set(plan.map(step => low(step.from))), wanted = new Set(), found = [];
  for (const { from, to } of plan) {
    if (wanted.has(low(to))) found.push(\`\${to}: two files want this name\`);
    if (existsSync(to) && !moving.has(low(to))) found.push(\`\${to}: this name is taken\`);
    if (!existsSync(from)) found.push(\`\${from}: is not there\`);
    wanted.add(low(to));
  }
  return found;
}

export async function move(from, to) {
  await mkdir(dirname(to), { recursive: true });
  try { return await rename(from, to); } catch (error) { if (error.code !== "EXDEV") throw error; }
  const draft = \`\${to}.tmp\`;                                            // another disk: copy, look, rename, delete
  try {
    await copyFile(from, draft);
    if ((await stat(draft)).size !== (await stat(from)).size) throw new Error(\`\${from}: the copy is not whole\`);
    await rename(draft, to);
  } catch (error) { await rm(draft, { force: true }); throw error; }
  await rm(from);
}

export async function apply(plan, journal) {
  const found = problems(plan);
  if (found.length > 0) throw new Error(\`nothing was changed:\\n  \${found.join("\\n  ")}\`);
  for (const step of plan) {
    await appendFile(journal, \`\${JSON.stringify(step)}\\n\`);             // first write it down
    await move(step.from, step.to);
  }
}

export async function undo(journal) {
  const steps = (await readFile(journal, "utf8")).split("\\n").filter(Boolean).map(line => JSON.parse(line));
  let back = 0;
  for (const { from, to } of steps.toReversed()) {
    if (!existsSync(to) || existsSync(from)) continue;                  // it did not happen, or the old name is used again
    await move(to, from);
    back += 1;
  }
  await rename(journal, \`\${journal}.\${Date.now()}.undone\`);
  return \`\${back} of \${steps.length} put back\`;
}`, { node: 1 })
  ],
  words: [
    W('plan', 'قائمة بما سيحدث، قبل أن يحدث', 'a list of what will happen, before it does', 'Show me the plan first.'),
    W('apply', 'ينفّذ خطة وافقت عليها', 'to carry out a plan that you agreed to', 'Nothing changes until you apply it.'),
    W('undo', 'يعيد كل شيء كما كان', 'to put things back as they were', 'I can undo the last run.'),
    W('journal', 'دفتر تُكتب فيه كل خطوة قبل تنفيذها', 'a notebook with each step, written before it is done', 'The journal says what to put back.'),
    W('archive', 'مكان لما انتهى عمله ولم يُحذف', 'a place for what is done with but not deleted', 'Move old files to the archive.'),
    W('retention', 'كم نحتفظ بالشيء قبل حذفه', 'how long a thing is kept before it is deleted', 'Our retention is thirty days, and three copies at least.')
  ],
  read: [
    R('Node.js: fsPromises.glob', 'https://nodejs.org/api/fs.html#fspromisesglobpattern-options', 'الخيارات الثلاثة: ‏`cwd` و`exclude` و`withFileTypes`.', 'The three options: `cwd`, `exclude` and `withFileTypes`.'),
    R('Node.js: fsPromises.copyFile', 'https://nodejs.org/api/fs.html#fspromisescopyfilesrc-dest-mode', 'كيف تمنع الكتابة فوق ملف موجود.', 'How to stop it from writing over a file that is there.')
  ],
  challenge: B('خذ مجلد التنزيلات عندك (نسخة منه!)، واكتب `sort-downloads.mjs`: يضع كل ملف في مجلد بنوعه وشهره، مثل `pdf/2027-01/`. ثلاثة أوامر: ‏`plan` و`apply` و`undo`. شرط النجاح: ‏`apply` ثم `undo` يعيدان المجلد كما كان تماماً. أثبت ذلك ببرنامج صغير يكتب كل مسار وحجمه في ملف قبل وبعد، ثم قارن الملفين.',
        'Take your downloads folder (a copy of it!) and write a `sort-downloads.mjs`: it puts each file into a folder by its kind and month, such as `pdf/2027-01/`. There are three commands: `plan`, `apply` and `undo`. It has succeeded if an `apply` and then an `undo` bring the folder back exactly. Prove that with a small program that writes each path and size into a file, before and after, and compare the two files.'),
  quiz: [
    T(B('أكمل: خيار يجعل `copyFile` ترفض الكتابة فوق ملف موجود: `constants.____`', 'Complete: an option that makes `copyFile` refuse to write over a file that is there: `constants.____`'), ['COPYFILE_EXCL', 'constants.COPYFILE_EXCL'], B('ترمي `EEXIST`. أما `rename` فتكتب فوق القديم بصمت، بلا أي خيار.', 'It throws an `EEXIST`. But `rename` writes over the old one in silence, and has no option.'), {}),
    T(B('نقلت ملفاً بـ`rename` إلى قرص آخر. ما رمز الخطأ؟', 'You moved a file to another disk with `rename`. Which error code do you get?'), ['EXDEV'], B('النقل بين قرصين: انسخ، ثم افحص النسخة، ثم احذف الأصل.', 'Copy, then check, and then delete the original. That is a move between disks.'), {}),
    T(B('اكتب النمط الذي يجد كل ملف `.csv` في هذا المجلد وفي كل مجلد تحته.', 'Type the pattern that finds each `.csv` file in this folder and in every folder below it.'), ['**/*.csv'], B('‏`*` لا تدخل المجلدات، و`**` تدخل كل شيء.', 'A `*` does not go into folders, and a `**` goes into all of them.'), {}),
    Q(B('لماذا نفصل الخطة عن التنفيذ؟', 'Why do we keep the plan apart from the doing?'), [
      B('لنراها ونفحصها كلها أولاً', 'to see and check all of it first'),
      B('ليعمل التنفيذ أسرع', 'so that the doing is faster'),
      B('لأن `rename` تحتاج إلى كائن', 'because `rename` needs an object'),
      B('لنكتب الكود مرتين', 'so that we write the code twice')
    ], B('والخطة نفسها هي العرض، وهي ما نتراجع منه.', 'The same plan is what we show, and what we go back by.')),
    Q(B('ماذا تفعل أداة تسمية حين تُشغّل بلا أي خيار؟', 'What does a renaming tool do when it is run without any option?'), [
      B('تعرض ما ستفعله فقط', 'it only shows what it would do'),
      B('تنفّذ، ثم تعرض ما فعلت', 'it does it, and then shows what it did'),
      B('تنفّذ على أول ملف فقط', 'it does the first file only'),
      B('تسأل عن كل ملف وحده', 'it asks about each file by itself')
    ], B('من نسي الخيار لا يخسر شيئاً. والتنفيذ يحتاج إلى `--apply`.', 'Those who forget the option lose nothing. The doing needs an `--apply`.')),
    Q(B('أين مكان فحص التصادم؟', 'Where does the check for clashes belong?'), [
      B('قبل أول تغيير، للخطة كلها', 'before the first change, for the whole plan'),
      B('قبل كل تغيير، داخل الحلقة', 'before each change, inside the loop'),
      B('بعد الانتهاء، لنرى ما ضاع', 'after the end, to see what was lost'),
      B('لا مكان له، فالنظام يمنعه', 'nowhere, as the system prevents it')
    ], B('داخل الحلقة تتوقف في الوسط، ويبقى المجلد بنصفين.', 'Inside the loop you stop in the middle, and the folder is left in two halves.')),
    Q(B('لماذا نكتب الخطوة في الدفتر قبل أن ننفّذها؟', 'Why do we write a step into the notebook before we do it?'), [
      B('فلا تحدث خطوة بلا أثر', 'so that no step happens without a trace'),
      B('لأن الكتابة أبطأ من النقل', 'because writing is slower than moving'),
      B('ليقرأها النظام وينفّذها', 'so that the system reads and does it'),
      B('لنعرف كم بقي من الوقت', 'so that we know how much time is left')
    ], B('خطوة مكتوبة ولم تحدث تُكشف بالنظر. والعكس لا يُكشف.', 'A step that was written and did not happen can be seen. The other way round it cannot.')),
    Q(B('القاعدة: «احذف النسخ الأقدم من 30 يوماً». ماذا ينقصها؟', 'The rule is “delete copies older than 30 days”. What does it lack?'), [
      B('أن يبقى عدد منها دائماً', 'that some of them always stay'),
      B('أن تكون 60 يوماً', 'that it should be 60 days'),
      B('أن تعمل في النهار', 'that it should run by day'),
      B('أن تحذف الأحدث أولاً', 'that the newest goes first')
    ], B('إن توقف النسخ شهراً حذفت القاعدة آخر ما عندك.', 'If the copying stood still for a month, the rule deletes the last that you have.')),
    O(B('رتّب عمل أداة تعيد تسمية ملفات كثيرة.', 'Put in order the work of a tool that renames many files.'), [
      B('تجمع الأسماء وترتّبها', 'gathers the names and sorts them'),
      B('تصنع الخطة', 'makes the plan'),
      B('تبحث عن التصادم', 'looks for clashes'),
      B('تعرضها وتنتظر `--apply`', 'shows it, and waits for an `--apply`'),
      B('تكتب كل خطوة ثم تنفّذها', 'writes down each step and then does it')
    ], B('كل ما قبل الخطوة الأخيرة قراءة وحساب، ولا يتغيّر فيه ملف.', 'Not one file changes before the last step.'))
  ]
};
