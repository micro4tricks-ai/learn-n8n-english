// JavaScript week 16, day 1 — files that do not get lost: reading and writing with fs/promises, what the error codes say, encodings (BOM, windows-1256), saving safely with a second file and a rename, and a state file with a queue.
// Checked 2027-01-02 in Node 24 on Windows 11. Measured that day: a program stopped while it saved over a file left it with 0 bytes, and with the second file the old one was whole; ten changes at once to one number left 1 and not 10.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ملف لا يضيع منك', 'A file that you do not lose'),
  goal: B('تقرأ ملفاً جاء من أي مكان، وتفهم ما تقوله أخطاء الملفات، وتحفظ دون أن تخاطر بالقديم، ويتذكر برنامجك ما فعله أمس.',
        'You read a file that came from anywhere, understand what file errors say, save without putting the old one at risk, and your program remembers what it did yesterday.'),
  learn: [
    L(B('اقرأ، واكتب، واعرف ماذا محوت', 'Read, write, and know what you wiped out'),
      B('استعملت `readFile` من قبل في مشاريعك. هذا الأسبوع للملفات نفسها: أين هي، ومن يلمسها معك، وماذا يبقى منها إن انقطعت الكهرباء.\n\n```js\nimport { readFile, writeFile, appendFile } from "node:fs/promises";\n\nconst text = await readFile("orders.csv", "utf8");\nawait writeFile("report.txt", "7 orders\\n");\nawait appendFile("log.txt", "09:00 started\\n");\n```\n\n**كل دالة تنتظر** (الأسبوع 13)، فلا تنسَ `await`. وهذه هي العائلة:\n\n| الدالة | ماذا تفعل | انتبه |\n| --- | --- | --- |\n| `readFile(name, "utf8")` | الملف كله نصاً | بلا `"utf8"` تصلك **بايتات** وليس نصاً |\n| `writeFile(name, text)` | تكتب الملف | **تمحو ما كان فيه، ولا تسأل** |\n| `appendFile(name, text)` | تضيف في الآخر | لا تضيف سطراً جديداً وحدها |\n| `mkdir(name, { recursive: true })` | تصنع مجلداً وكل ما فوقه | لا تشتكي إن كان موجوداً |\n| `copyFile(a, b)` | نسخة | تكتب فوق `b` |\n| `rename(a, b)` | اسم جديد، أو نقل | تكتب فوق `b` |\n| `rm(name)` | حذف | **لا سلة محذوفات** |\n\n**ثلاث من هذه السبع تمحو ملفاً موجوداً بلا كلمة.** إن كان المحو خطأً في حالتك فقل ذلك:\n\n```js\nawait writeFile("report.txt", text, { flag: "wx" });      // only if there is no such file yet\n```\n\nفإن كان الملف موجوداً جاءك خطأ `EEXIST`، وبقي الملف كما هو.\n\n**وما هي البايتات؟** الملف على القرص أرقام. كلمة «قهوة» أربعة أحرف، وثمانية بايتات. ‏`"utf8"` تقول كيف تصير الأرقام حروفاً.',
        'You have used `readFile` in your projects before. This week is about the files themselves: where they are, who else touches them, and what is left of them if the power goes.\n\n```js\nimport { readFile, writeFile, appendFile } from "node:fs/promises";\n\nconst text = await readFile("orders.csv", "utf8");\nawait writeFile("report.txt", "7 orders\\n");\nawait appendFile("log.txt", "09:00 started\\n");\n```\n\n**Each of these functions has to be waited for** (week 13), so do not forget the `await`. And this is the family:\n\n| The function | What it does | Be careful |\n| --- | --- | --- |\n| `readFile(name, "utf8")` | the whole file as a text | without `"utf8"` you get **bytes** and not a text |\n| `writeFile(name, text)` | writes the file | **it wipes out what was there, and does not ask** |\n| `appendFile(name, text)` | adds at the end | it does not begin a new line by itself |\n| `mkdir(name, { recursive: true })` | makes a folder and all above it | it does not complain if it is there |\n| `copyFile(a, b)` | a copy | it writes over `b` |\n| `rename(a, b)` | a new name, or a move | it writes over `b` |\n| `rm(name)` | deletes | **there is no recycle bin** |\n\n**Three of these seven wipe out a file that is there, without a word.** If that would be a mistake in your case, say so:\n\n```js\nawait writeFile("report.txt", text, { flag: "wx" });      // only if there is no such file yet\n```\n\nIf the file is there, you get the error `EEXIST`, and the file stays as it was.\n\n**And what are bytes?** A file on a disk is numbers. The word `قهوة` has four letters and eight bytes. `"utf8"` says how the numbers become letters.'),
      `import { readFile, writeFile, appendFile } from "node:fs/promises";

await writeFile("report.txt", "7 orders\\n");
await appendFile("report.txt", "644.00 SAR\\n");
console.log(await readFile("report.txt", "utf8"));

const bytes = await readFile("report.txt");                 // I forgot "utf8"
console.log(bytes, bytes.length);

await writeFile("report.txt", "8 orders\\n");                 // the 644 SAR are gone now
console.log(JSON.stringify(await readFile("report.txt", "utf8")));

try { await writeFile("report.txt", "9 orders\\n", { flag: "wx" }); }
catch (error) { console.log(error.code, "and the file is as it was"); }`,
      B('‏`copyFile("backup.json", "orders.json")` بدل العكس. النسخة القديمة كتبت فوق طلبات اليوم، بلا سؤال ولا خطأ.', '`copyFile("backup.json", "orders.json")` in place of the other way round. The old copy was written over the orders of today, with no question and no error.'), { node: 1 }),
    L(B('غير موجود، أو ممنوع، أو مشغول', 'Not there, not allowed, or busy'),
      B('كل خطأ من الملفات معه كلمة قصيرة في `error.code`. الرسالة للناس، **والكلمة لبرنامجك.**\n\n| `error.code` | ما حدث | ما تفعله عادة |\n| --- | --- | --- |\n| `ENOENT` | لا يوجد ملف بهذا الاسم، **أو لا يوجد المجلد** | تبدأ من الصفر، أو تقول أين بحثت |\n| `EEXIST` | موجود من قبل | تختار اسماً آخر، أو تتوقف |\n| `EISDIR` | هذا مجلد وليس ملفاً | صحّح المسار |\n| `EPERM` أو `EACCES` | ممنوع، أو الملف مفتوح في برنامج آخر | تقول للناس: أغلق Excel |\n| `EBUSY` | مشغول الآن | تنتظر قليلاً وتعيد |\n| `ENOSPC` | القرص ممتلئ | تتوقف، وتقول ذلك |\n\n**لا تسأل أولاً: «هل الملف موجود؟»** بين سؤالك وقراءتك قد يحذفه برنامج آخر. اقرأ مباشرة، وتعامل مع الجواب:\n\n```js\nasync function readState(name) {\n  try { return JSON.parse(await readFile(name, "utf8")); }\n  catch (error) {\n    if (error.code === "ENOENT") return { lastOrder: 0 };     // the first run: this is fine\n    throw error;                                              // anything else is not fine\n  }\n}\n```\n\n**السطر الأخير هو الدرس كله.** كتب سامي `catch { return { lastOrder: 0 }; }`. يوماً كان الملف مفتوحاً في برنامج آخر، فجاء `EPERM`، فظن البرنامج أنها أول مرة، **وأرسل رسالة إلى كل عميل منذ البداية.** ملف غائب ليس كملف لا أستطيع قراءته.',
        'Each error about files carries a short word in `error.code`. The message is for people, **and the word is for your program.**\n\n| `error.code` | What happened | What you mostly do |\n| --- | --- | --- |\n| `ENOENT` | there is no file of this name, **or the folder is not there** | begin from zero, or say where you looked |\n| `EEXIST` | it is there already | take another name, or stop |\n| `EISDIR` | this is a folder and not a file | correct the path |\n| `EPERM` or `EACCES` | not allowed, or the file is open in another program | tell people: close Excel |\n| `EBUSY` | busy at the moment | wait a little, and try again |\n| `ENOSPC` | the disk is full | stop, and say so |\n\n**Do not ask first: “is the file there?”** Between your question and your reading, another program may delete it. Read at once, and deal with the answer:\n\n```js\nasync function readState(name) {\n  try { return JSON.parse(await readFile(name, "utf8")); }\n  catch (error) {\n    if (error.code === "ENOENT") return { lastOrder: 0 };     // the first run: this is fine\n    throw error;                                              // anything else is not fine\n  }\n}\n```\n\n**The last line is the whole lesson.** Sami wrote `catch { return { lastOrder: 0 }; }`. One day the file was open in another program, an `EPERM` came, the program took it for the first run, **and sent a message to every customer since the beginning.** A file that is not there is not the same as a file that I cannot read.'),
      `import { readFile, writeFile, mkdir } from "node:fs/promises";

await mkdir("box", { recursive: true });
await writeFile("broken.json", '{ "lastOrder": 10');

async function readState(name) {
  try { return JSON.parse(await readFile(name, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return { lastOrder: 0 };
    throw new Error(\`I cannot read \${name}\`, { cause: error });
  }
}

console.log(await readState("first-run.json"));
for (const name of ["box", "broken.json"]) {
  try { console.log(await readState(name)); }
  catch (error) { console.log(error.message, "|", error.cause.code ?? error.cause.name); }
}`,
      B('‏`ENOENT` عند **الكتابة**؟ الملف لا يجب أن يكون موجوداً، لكن مجلده يجب. ‏`mkdir` مع `recursive` قبلها.', '`ENOENT` while you **write**? The file need not be there, but its folder must be. Use `mkdir` with `recursive` before it.'), { node: 1 }),
    L(B('حروف غريبة وحرف لا يُرى', 'Strange letters, and one that you cannot see'),
      B('ملفات كثيرة تأتي من Excel ومن برامج قديمة. ثلاث حالات ستقابلها كلها:\n\n**1. حرف لا يُرى في أول الملف.** يكتبه Excel حين تحفظ «CSV UTF-8»، واسمه **BOM**:\n\n```text\nJSON.parse      Unexpected token \'\', "{"a":1}" is not valid JSON\nfirst column    row.id is undefined, and the name is really "\\uFEFFid"\n```\n\nالملف يبدو سليماً في كل محرر. والعلاج سطر واحد، تكتبه دائماً مع ملف جاء من الناس:\n\n```js\nconst clean = text.replace("\\uFEFF", "");       // the first one only; trim() takes it off too\n```\n\n**2. عربي من برنامج قديم.** ‏`قهوة` بترميز `windows-1256` أربعة بايتات، وحين تقرؤها UTF-8 تصير `����`. **هذه العلامة تعني أن الحرف ضاع.** ولو حفظت الملف الآن ضاع إلى الأبد. اقرأ البايتات، ثم فكّها بالترميز الصحيح:\n\n```js\nconst text = new TextDecoder("windows-1256").decode(await readFile("old.csv"));\n```\n\n**3. كيف أعرف؟** اطلب من UTF-8 أن يكون صارماً، فيرمي خطأ بدل أن يكتب `�`:\n\n```js\nconst decode = bytes => {\n  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }\n  catch { return new TextDecoder("windows-1256").decode(bytes); }\n};\n```\n\nو`TextDecoder` يحذف الـBOM وحده. هذا أفضل ما تقرأ به ملفاً لا تعرف من كتبه. لكنه تخمين: انظر دائماً إلى أول سطرين بعينك.\n\n**ونهاية السطر:** ‏Windows يكتب `\\r\\n`. قسّم بـ`"\\n"` ثم `trim` لكل سطر، وإلا كان آخر حقل `"paid\\r"`، وهو لا يساوي `"paid"`.',
        'Many files come from Excel and from old programs. You will meet all three of these cases:\n\n**1. A letter at the start of the file that you cannot see.** Excel writes it when you save as “CSV UTF-8”, and it is called a **BOM**:\n\n```text\nJSON.parse      Unexpected token \'\', "{"a":1}" is not valid JSON\nfirst column    row.id is undefined, and the name is really "\\uFEFFid"\n```\n\nThe file looks sound in each editor. The cure is one line, which you always write for a file that came from people:\n\n```js\nconst clean = text.replace("\\uFEFF", "");       // the first one only; trim() takes it off too\n```\n\n**2. Arabic from an old program.** In the encoding `windows-1256` the word `قهوة` has four bytes, and read as UTF-8 it becomes `����`. **This sign means that a letter was lost.** If you save the file now, it is lost for ever. Read the bytes, and then decode them in the right way:\n\n```js\nconst text = new TextDecoder("windows-1256").decode(await readFile("old.csv"));\n```\n\n**3. How do I know?** Ask UTF-8 to be strict, and it throws an error in place of writing a `�`:\n\n```js\nconst decode = bytes => {\n  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }\n  catch { return new TextDecoder("windows-1256").decode(bytes); }\n};\n```\n\nAnd `TextDecoder` takes off the BOM by itself. This is the best way to read a file when you do not know who wrote it. But it is a guess: always look at the first two lines yourself.\n\n**And the end of a line:** Windows writes `\\r\\n`. Cut at `"\\n"` and then `trim` each line. Otherwise the last field is `"paid\\r"`, which is not equal to `"paid"`.'),
      `import { readFile, writeFile } from "node:fs/promises";

await writeFile("excel.csv", "\\uFEFFid,status\\r\\n1001,paid\\r\\n");                  // as Excel writes it
await writeFile("old.csv", Buffer.from([0xde, 0xe5, 0xe6, 0xc9]));                  // one word, windows-1256

const text = await readFile("excel.csv", "utf8");
console.log(JSON.stringify(text.split(",")[0]), text.split("\\n")[1].split(",")[1] === "paid");

const decode = bytes => {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
  catch { return new TextDecoder("windows-1256").decode(bytes); }
};
const rows = decode(await readFile("excel.csv")).split("\\n").map(line => line.trim()).filter(Boolean).map(line => line.split(","));
console.log(rows, rows[1][1] === "paid");
console.log(await readFile("old.csv", "utf8"), "or", decode(await readFile("old.csv")));`,
      B('فتحت الملف، ورأيت `����` في الأسماء، ثم حفظته لتصلح شيئاً آخر. الأسماء القديمة لم تعد في أي مكان.', 'You opened a file, saw `����` in the names, and saved it to correct something else. The old names are nowhere any more.'), { node: 1 }),
    L(B('احفظ دون أن تخاطر بالقديم', 'Save without putting the old one at risk'),
      B('‏`writeFile` تعمل خطوتين: **تفرغ الملف، ثم تملؤه.** وبينهما لحظة لا يوجد فيها لا القديم ولا الجديد.\n\nجرّبنا ذلك: برنامج يحفظ ملفاً كبيراً فوق آخر، وأوقفناه في هذه اللحظة:\n\n| كيف حفظنا | ما بقي في `orders.json` |\n| --- | --- |\n| `writeFile` فوق الملف | **صفر بايت.** ‏`Unexpected end of JSON input` |\n| ملف ثانٍ، ثم `rename` | الملف القديم كاملاً |\n\n**الطريقة الآمنة** (atomic write، كتابة إما كلها أو لا شيء):\n\n```js\nasync function save(name, text) {\n  const draft = `${name}.tmp`;\n  await writeFile(draft, text);          // the long part happens here, next to the real one\n  await rename(draft, name);             // and this is one step: the old one, or the new one\n}\n```\n\n‏`rename` لا تنسخ شيئاً. تغيّر اسماً في دليل القرص، فلا يوجد «نصف تغيير».\n\n**وثلاث تفاصيل:**\n\n- **في المجلد نفسه.** ‏`rename` بين قرصين لا تعمل (`EXDEV`). لا تضع المسودة في المجلد المؤقت للجهاز.\n- **إن فشلت الكتابة** فاحذف المسودة، واترك الخطأ يكمل طريقه.\n- **في Windows** قد تفشل `rename` بـ`EPERM` إن كان أحد فتح الملف. القديم سليم، والمسودة فيها الجديد. أعد بعد لحظة.\n\nمتى تحتاج إليها؟ لكل ملف **لا تستطيع أن تصنعه من جديد**: الحالة، والطلبات، والإعدادات. أما تقرير تصنعه بأمر واحد فـ`writeFile` تكفيه.',
        '`writeFile` takes two steps: **it empties the file, and then it fills it.** Between them there is a moment with neither the old one nor the new one.\n\nWe tried it: a program saves a large file over another, and we stopped it at that moment:\n\n| How we saved | What was left in `orders.json` |\n| --- | --- |\n| `writeFile` over the file | **zero bytes.** `Unexpected end of JSON input` |\n| a second file, and then `rename` | the old file, whole |\n\n**The safe way** (an atomic write: all of it, or nothing):\n\n```js\nasync function save(name, text) {\n  const draft = `${name}.tmp`;\n  await writeFile(draft, text);          // the long part happens here, next to the real one\n  await rename(draft, name);             // and this is one step: the old one, or the new one\n}\n```\n\n`rename` copies nothing. It changes a name in the index of the disk, so there is no “half a change”.\n\n**And three details:**\n\n- **In the same folder.** A `rename` from one disk to another does not work (`EXDEV`). Do not put the draft into the temp folder of the computer.\n- **If the writing fails,** delete the draft, and let the error go on its way.\n- **On Windows** a `rename` can fail with `EPERM` if somebody has the file open. The old one is sound, and the draft has the new one. Try again after a moment.\n\nWhen do you need it? For each file that you **cannot make again**: the state, the orders, the settings. For a report that one command makes, `writeFile` is enough.'),
      `import { readFile, writeFile, rename, rm, readdir } from "node:fs/promises";

async function save(name, text) {
  const draft = \`\${name}.tmp\`;
  try {
    await writeFile(draft, text);
    await rename(draft, name);
  } catch (error) {
    await rm(draft, { force: true });                     // force: no complaint if it is not there
    throw error;
  }
}

await writeFile("orders.json", '[{"id":1001}]');
await save("orders.json", '[{"id":1001},{"id":1002}]');
console.log(await readFile("orders.json", "utf8"));

try { await save("orders.json", { a: "mistake" }); }       // an object is not a text: the writing fails
catch (error) { console.log(error.code); }
console.log(await readFile("orders.json", "utf8"), (await readdir(".")).filter(name => name.endsWith(".tmp")));`,
      B('حفظت بـ`writeFile`، وانقطعت الكهرباء. في الصباح ملف الطلبات موجود، وتاريخه اليوم، وحجمه صفر.', 'You saved with `writeFile`, and the power went. In the morning the file with the orders is there, with the date of today and a size of zero.'), { node: 1 }),
    L(B('دفتر صغير بين تشغيل وتشغيل', 'A small notebook from one run to the next'),
      B('البرنامج ينسى كل شيء حين ينتهي. فإن كان يعمل كل ليلة احتاج إلى دفتر: **ما آخر طلب عالجته؟** ملف `state.json` فيه سطران يكفي.\n\n**وفيه فخ لا تراه حتى يكبر العمل.** لتزيد رقماً في ملف تقرأ، ثم تغيّر، ثم تكتب. نفّذنا ذلك عشر مرات معاً بـ`Promise.all`:\n\n```text\nten times: read, add 1, write      ->  the file says 1, and not 10\n```\n\nالعشرة قرؤوا `0`، والعشرة كتبوا `1`. هذه «آخر علبة بيعت مرتين» من الأسبوع 13، وهذه المرة في ملف. **وقد يحدث ما هو أسوأ:** واحد يقرأ في اللحظة التي أفرغ فيها آخر الملف، فيجده فارغاً. رأينا ذلك ونحن نكتب هذا الدرس.\n\n**الحل: طابور.** لا يبدأ تغيير قبل أن ينتهي الذي قبله:\n\n```js\nfunction createStore(read, write) {\n  let last = Promise.resolve();\n  return change => {\n    const mine = last.then(async () => {\n      const next = change(await read());\n      await write(next);\n      return next;\n    });\n    last = mine.catch(() => {});       // one that fails does not stop the line behind it\n    return mine;\n  };\n}\n```\n\n**ومتى تكتب في الدفتر؟** بعد كل طلب، وليس في آخر الليل. فإن توقف البرنامج عند الطلب الأربعين بدأ الغد من الحادي والأربعين.\n\n**وأيهما أولاً: العمل أم الدفتر؟** إن كتبت قبل الإرسال ثم توقفت فلن تُرسل الرسالة أبداً. وإن كتبت بعده فقد تُرسل مرتين. **اكتب بعده، واجعل التكرار بلا ضرر بمفتاح** (الأسبوع 14).\n\n**وهذا الطابور داخل برنامج واحد.** نسختان من البرنامج تعملان معاً لا ترى إحداهما طابور الأخرى. ملف القفل لذلك في الأسبوع القادم. ومع مستخدمين كثيرين تحتاج إلى قاعدة بيانات، وليس إلى ملف (الأسبوع 33).',
        'A program forgets everything when it ends. If it runs each night, it needs a notebook: **which order did I do last?** A file `state.json` with two lines is enough.\n\n**And there is a trap in it that you do not see until there is more to do.** To add one to a number in a file you read, change, and write. We did that ten times at once with `Promise.all`:\n\n```text\nten times: read, add 1, write      ->  the file says 1, and not 10\n```\n\nAll ten read a `0`, and all ten wrote a `1`. This is “the last box was sold twice” of week 13, and this time it is in a file. **And it can be worse:** one reads at the moment when another has emptied the file, and finds nothing in it. We saw that while we wrote this lesson.\n\n**The cure is a line.** No change begins before the one in front of it has ended:\n\n```js\nfunction createStore(read, write) {\n  let last = Promise.resolve();\n  return change => {\n    const mine = last.then(async () => {\n      const next = change(await read());\n      await write(next);\n      return next;\n    });\n    last = mine.catch(() => {});       // one that fails does not stop the line behind it\n    return mine;\n  };\n}\n```\n\n**And when do you write in the notebook?** After each order, and not at the end of the night. If the program stops at order forty, tomorrow begins at forty-one.\n\n**And which comes first: the work, or the notebook?** If you write before you send, and then stop, the message is never sent. If you write after it, it may be sent twice. **Write after it, and make a second sending harmless with a key** (week 14).\n\n**And this line is inside one program.** Two copies of the program that run at once do not see each other\'s line. A lock file is for that, next week. And with many users you need a database, and not a file (week 33).'),
      `import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

const read = async () => JSON.parse(await readFile("state.json", "utf8")), write = state => writeFile("state.json", JSON.stringify(state));
const addOne = state => ({ ...state, sent: state.sent + 1 });

await write({ sent: 0 });
await Promise.all(Array.from({ length: 10 }, async () => {
  const old = await read();
  await wait(50);                                       // the work in between
  await write(addOne(old));
}));
console.log("all at once  :", await read());

function createStore(read, write) {
  let last = Promise.resolve();
  return change => {
    const mine = last.then(async () => { const next = change(await read()); await write(next); return next; });
    last = mine.catch(() => {});
    return mine;
  };
}

await write({ sent: 0 });
const update = createStore(read, write);
await Promise.all(Array.from({ length: 10 }, () => update(addOne)));
console.log("one by one   :", await read());`,
      B('كتبت الدفتر مرة واحدة في آخر البرنامج. توقف في الطلب 900 من ألف، وفي الليلة التالية أُرسلت التسعمئة من جديد.', 'You wrote the notebook once, at the end of the program. It stopped at order 900 of a thousand, and the next night the nine hundred were sent again.'), { node: 1 })
  ],
  practice: [
    P('اصنع مجلد `week16`، واكتب فيه برنامجاً يكتب `a.txt` ثم يقرؤه بلا `"utf8"`.', 'Make a folder `week16`, and in it a program that writes `a.txt` and then reads it without `"utf8"`.', '‏`<Buffer …>` وأرقام. أضف `"utf8"` فيعود النص.', '`<Buffer …>` and numbers. Add `"utf8"`, and the text is back.'),
    P('اكتب إلى `reports/january.txt` والمجلد غير موجود. اقرأ الخطأ، ثم أضف `mkdir`.', 'Write to `reports/january.txt` while the folder is not there. Read the error, and then add the `mkdir`.', '‏`ENOENT` أولاً، مع أنك تكتب ولا تقرأ. ثم يعمل.', 'First an `ENOENT`, although you write and do not read. Then it works.'),
    P('في Excel احفظ جدولاً صغيراً بنوع «CSV UTF-8»، واطبع أول عشرة أحرف منه بـ`JSON.stringify`.', 'In Excel, save a small table as “CSV UTF-8”, and print its first ten letters with `JSON.stringify`.', 'في أوله حرف قبل اسم العمود الأول. جرّب `charCodeAt(0)`: ‏65279.', 'There is a letter before the name of the first column. Try `charCodeAt(0)`: 65279.'),
    P('افتح ملف CSV في Excel، واتركه مفتوحاً، واكتب فوقه من برنامجك.', 'Open a CSV file in Excel, leave it open, and write over it from your program.', 'في Windows غالباً `EBUSY` أو `EPERM`. اجعل رسالتك تقول: أغلق الملف في Excel.', 'On Windows mostly an `EBUSY` or an `EPERM`. Let your message say: close the file in Excel.'),
    P('شغّل مثال الطابور، ثم غيّر العشرة إلى مئة.', 'Run the example with the line, and then make the ten a hundred.', 'الأول يكتب رقماً صغيراً وقد يختلف كل مرة، والثاني مئة دائماً.', 'The first writes a small number, which may differ each time, and the second is always a hundred.'),
    P('ابحث في برامجك القديمة عن `writeFile`، واسأل عند كل واحدة: لو توقفت هنا، هل أستطيع أن أصنع الملف من جديد؟', 'Look for `writeFile` in your old programs, and ask at each one: if it stops here, can I make this file again?', 'الذي جوابه «لا» يحتاج إلى `save` من الدرس الرابع.', 'Where the answer is no, you need the `save` of lesson four.')
  ],
  drills: [
    D(B('اكتب `linesOf(text)`: أسطر ملف جاء من أي مكان. احذف الحرف الخفي في أوله إن وُجد، والمسافات و`\\r` من طرفي كل سطر، والأسطر الفارغة.', 'Write `linesOf(text)`: the lines of a file that came from anywhere. Take off the hidden letter at its start if there is one, the spaces and `\\r` at both ends of each line, and the empty lines.'),
      `function linesOf(text) {
  return text.split("\\n");
}`,
      { test: `expect(linesOf("\\uFEFFid,status\\r\\n1001,paid\\r\\n"), ["id,status", "1001,paid"], "from Excel on Windows");
expect(linesOf("a\\n\\n  \\n b \\n"), ["a", "b"], "empty lines and spaces");
expect(linesOf("\\uFEFFid")[0].length, 2, "the length of the first word");
expect(linesOf(""), [], "an empty file");` },
      [B('‏`"\\uFEFF"` هو الحرف الخفي. ‏`replace` تحذف أول واحد.', '`"\\uFEFF"` is the hidden letter. `replace` takes off the first one.'), B('‏`trim` لكل سطر، ثم `filter` لما ليس فارغاً.', '`trim` each line, and then a `filter` for those that are not empty.')],
      `function linesOf(text) {
  return text.replace("\\uFEFF", "").split("\\n").map(line => line.trim()).filter(line => line !== "");
}`),
    D(B('اكتب `loadState(read, empty)`. ‏`read()` تعيد وعداً بنص JSON. إن لم يوجد الملف (`ENOENT`) فأعد `empty`. وإن كان النص تالفاً فارمِ `the state file is broken`. وأي خطأ آخر يمر كما هو.', 'Write `loadState(read, empty)`. `read()` returns a promise of a JSON text. If there is no file (`ENOENT`), return `empty`. If the text is broken, throw `the state file is broken`. Any other error goes on as it is.'),
      `async function loadState(read, empty) {
  try { return JSON.parse(await read()); }
  catch { return empty; }
}`,
      { test: `const fail = code => async () => { throw Object.assign(new Error(code), { code }); };
const why = async promise => { try { return await promise; } catch (error) { return error.message; } };
expect(await loadState(async () => '{"last":7}', { last: 0 }), { last: 7 }, "a good file");
expect(await loadState(fail("ENOENT"), { last: 0 }), { last: 0 }, "the first run");
expect(await why(loadState(fail("EPERM"), { last: 0 })), "EPERM", "a file that is open in another program");
expect(await why(loadState(async () => '{"last":', { last: 0 })), "the state file is broken", "half a file");
expect(await why(loadState(async () => "", { last: 0 })), "the state file is broken", "a file of zero bytes");` },
      [B('اجعلهما اثنين: `try` للقراءة، و`try` أخرى لـ`JSON.parse`.', 'Make two of them: a `try` for the reading, and another for `JSON.parse`.'), B('‏`if (error.code === "ENOENT") return empty; throw error;`.', '`if (error.code === "ENOENT") return empty; throw error;`.')],
      `async function loadState(read, empty) {
  let text;
  try { text = await read(); }
  catch (error) {
    if (error.code === "ENOENT") return empty;
    throw error;
  }
  try { return JSON.parse(text); }
  catch (error) { throw new Error("the state file is broken", { cause: error }); }
}`),
    D(B('اكتب `save(fs, name, text)` بالطريقة الآمنة. ‏`fs` فيها `writeFile` و`rename` و`rm`. المسودة اسمها `name + ".tmp"`. إن فشلت أي خطوة فاحذف المسودة بـ`{ force: true }`، وارمِ الخطأ نفسه.', 'Write `save(fs, name, text)` in the safe way. `fs` has `writeFile`, `rename` and `rm`. The draft is called `name + ".tmp"`. If a step fails, delete the draft with `{ force: true }` and throw the same error.'),
      `async function save(fs, name, text) {
  await fs.writeFile(name, text);
}`,
      { test: `function disk(broken) {
  const files = { "a.json": "old" }, log = [];
  const step = (word, action) => async (...args) => { await null; log.push([word, args[0], typeof args[1] === "string" && word === "rename" ? args[1] : ""].filter(Boolean).join(" ")); if (word === broken) throw new Error(\`\${word} failed\`); action(...args); };
  return { files, log, writeFile: step("write", (n, t) => { files[n] = t; }), rename: step("rename", (a, b) => { if (!(a in files)) throw new Error("no such file"); files[b] = files[a]; delete files[a]; }), rm: step("rm", (n, o) => { if (!(n in files) && !o?.force) throw new Error("rm: no such file"); delete files[n]; }) };
}
const good = disk(); await save(good, "a.json", "new");
expect([good.files, good.log], [{ "a.json": "new" }, ["write a.json.tmp", "rename a.json.tmp a.json"]], "all goes well");
for (const broken of ["write", "rename"]) {
  const d = disk(broken); let message = "no error"; try { await save(d, "a.json", "new"); } catch (error) { message = error.message; }
  expect([message, d.files], [\`\${broken} failed\`, { "a.json": "old" }], \`\${broken} fails\`);
}` },
      [B('‏`const draft = `${name}.tmp`;` ثم اكتب فيها، ثم `fs.rename(draft, name)`.', '`const draft = `${name}.tmp`;`, write into it, and then `fs.rename(draft, name)`.'), B('الاثنتان داخل `try`. وفي `catch`: ‏`await fs.rm(draft, { force: true }); throw error;`.', 'Both are inside a `try`. In the `catch`: `await fs.rm(draft, { force: true }); throw error;`.')],
      `async function save(fs, name, text) {
  const draft = \`\${name}.tmp\`;
  try {
    await fs.writeFile(draft, text);
    await fs.rename(draft, name);
  } catch (error) {
    await fs.rm(draft, { force: true });
    throw error;
  }
}`),
    D(B('اكتب `createStore(read, write)`: تعيد دالة `update(change)` تقرأ، وتغيّر، وتكتب، وتعيد القيمة الجديدة. التغييرات تنتظر بعضها. والتغيير الذي يفشل يرمي خطأه لصاحبه وحده، ولا يوقف ما بعده.', 'Write `createStore(read, write)`: it returns a function `update(change)` that reads, changes, writes, and returns the new value. The changes wait for each other. One that fails throws its error to its own caller only, and does not stop those behind it.'),
      `function createStore(read, write) {
  return async change => {
    const next = change(await read());
    await write(next);
    return next;
  };
}`,
      { test: `let file = 0; const pause = () => new Promise(ready => setTimeout(ready, 2));
const update = createStore(async () => { const now = file; await pause(); return now; }, async next => { await pause(); file = next; });
expect(await Promise.all([1, 2, 3, 4].map(n => update(old => old + n))), [1, 3, 6, 10], "four at once: what each got back");
expect(file, 10, "what is in the file");
const results = await Promise.allSettled([update(n => n + 1), update(() => { throw new Error("bad change"); }), update(n => n + 1)]);
expect([results.map(r => r.value ?? r.reason.message), file], [[11, "bad change", 12], 12], "the middle one fails");` },
      [B('احتفظ بآخر وعد: `let last = Promise.resolve();`.', 'Keep the last promise: `let last = Promise.resolve();`.'), B('‏`const mine = last.then(async () => { … });` ثم `last = mine.catch(() => {});` وأعد `mine`.', '`const mine = last.then(async () => { … });`, then `last = mine.catch(() => {});`, and return `mine`.')],
      `function createStore(read, write) {
  let last = Promise.resolve();
  return change => {
    const mine = last.then(async () => {
      const next = change(await read());
      await write(next);
      return next;
    });
    last = mine.catch(() => {});
    return mine;
  };
}`),
    D(B('اكتب `tell(error, name)`: جملة يفهمها الناس. ‏`ENOENT`: ‏`I cannot find orders.csv`. ‏`EPERM` و`EACCES` و`EBUSY`: ‏`orders.csv is open in another program: close it and try again`. ‏`ENOSPC`: ‏`The disk is full`. وغيرها: ‏`orders.csv: ` ثم رسالة الخطأ.', 'Write `tell(error, name)`: a sentence for people. `ENOENT`: `I cannot find orders.csv`. `EPERM`, `EACCES` and `EBUSY`: `orders.csv is open in another program: close it and try again`. `ENOSPC`: `The disk is full`. Any other: `orders.csv: ` and then the message of the error.'),
      `function tell(error, name) {
  return error.message;
}`,
      { test: `const e = (code, message = "") => Object.assign(new Error(message), { code });
expect(tell(e("ENOENT"), "orders.csv"), "I cannot find orders.csv", "ENOENT");
expect(["EPERM", "EACCES", "EBUSY"].map(code => tell(e(code), "a.csv")), Array(3).fill("a.csv is open in another program: close it and try again"), "the three busy ones");
expect(tell(e("ENOSPC"), "a.csv"), "The disk is full", "ENOSPC");
expect(tell(e("EISDIR", "this is a folder"), "a.csv"), "a.csv: this is a folder", "another code");
expect(tell(new Error("oops"), "a.csv"), "a.csv: oops", "no code at all");` },
      [B('كائن من الكلمة إلى الجملة أقصر من سلسلة `if`.', 'An object from the word to the sentence is shorter than a chain of `if`.'), B('في الآخر: `sentences[error.code] ?? `${name}: ${error.message}``.', 'At the end: `sentences[error.code] ?? `${name}: ${error.message}``.')],
      `function tell(error, name) {
  const busy = \`\${name} is open in another program: close it and try again\`;
  const sentences = { ENOENT: \`I cannot find \${name}\`, EPERM: busy, EACCES: busy, EBUSY: busy, ENOSPC: "The disk is full" };
  return sentences[error.code] ?? \`\${name}: \${error.message}\`;
}`)
  ],
  code: [
    C(B('‏store.mjs: قراءة بأمان، وحفظ بأمان، وتغيير بالدور', 'store.mjs: read safely, save safely, and change in turn'), `// store.mjs      a JSON file as a small notebook
import { readFile, writeFile, rename, rm, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

export async function readText(name) {                                // a file from people: any encoding, with or without a BOM
  const bytes = await readFile(name);
  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
  catch { return new TextDecoder("windows-1256").decode(bytes); }
}

export async function save(name, text) {                              // the old one or the new one, and never a half
  const draft = \`\${name}.tmp\`;
  await mkdir(dirname(name), { recursive: true });
  try { await writeFile(draft, text); await rename(draft, name); }
  catch (error) { await rm(draft, { force: true }); throw error; }
}

export function createStore(name, empty) {
  let last = Promise.resolve();
  const read = async () => {
    let text;
    try { text = await readFile(name, "utf8"); }
    catch (error) { if (error.code === "ENOENT") return empty; throw error; }
    try { return JSON.parse(text); } catch (error) { throw new Error(\`\${name} is broken\`, { cause: error }); }
  };
  const update = change => {
    const mine = last.then(async () => { const next = change(await read()); await save(name, JSON.stringify(next, null, 2)); return next; });
    last = mine.catch(() => {});
    return mine;
  };
  return { read, update };
}

// const state = createStore("data/state.json", { lastOrder: 0 });
// await state.update(old => ({ ...old, lastOrder: 1016 }));`, { node: 1 })
  ],
  words: [
    W('encoding', 'القاعدة التي تحوّل البايتات إلى حروف', 'the rule that turns bytes into letters', 'The encoding of this old file is windows-1256.'),
    W('byte', 'رقم واحد من 0 إلى 255 في ملف', 'one number from 0 to 255 in a file', 'This word has four letters and eight bytes.'),
    W('byte order mark', 'حرف لا يُرى في أول بعض الملفات', 'a letter that you cannot see at the start of some files', 'Excel puts a byte order mark (BOM) at the start.'),
    W('atomic write', 'حفظ يكتمل كله أو لا يحدث منه شيء', 'a saving that is done as a whole or not at all', 'With an atomic write the old file stays whole.'),
    W('state file', 'دفتر صغير يتذكر به البرنامج ما فعله', 'a small notebook in which a program remembers what it did', 'The state file says that order 1016 was the last.'),
    W('lost update', 'تغيير ضاع لأن اثنين كتبا معاً', 'a change that got lost because two wrote at once', 'The line prevents a lost update.')
  ],
  read: [
    R('Node.js: File system', 'https://nodejs.org/api/fs.html', 'طويلة جداً. ابحث فيها عن الدالة التي تحتاج إليها في قسم `Promises API`.', 'Very long. Look up the function that you need in the part `Promises API`.'),
    R('MDN: TextDecoder', 'https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder', 'تحويل البايتات إلى نص، والخيار `fatal`.', 'Turning bytes into a text, and the option `fatal`.')
  ],
  challenge: B('اكتب برنامجاً يعدّ كم مرة شُغّل، وآخر وقت، في `state.json`، باستعمال `store.mjs`. ثم حاول أن تفسده: احذف الملف، واجعله فارغاً، واكتب فيه نصف JSON، وشغّل البرنامج مرتين في نافذتين معاً. اكتب ماذا حدث في كل حالة، وأي واحدة لا يحميك منها الطابور.',
        'Write a program that counts how often it was run, and when last, in `state.json`, using `store.mjs`. Then try to break it: delete the file, make it empty, write half a JSON into it, and run the program twice at once in two windows. Write down what happened in each case, and from which one the line does not protect you.'),
  quiz: [
    T(B('أي كلمة في `error.code` تعني أن الملف غير موجود؟', 'Which word in `error.code` means that the file is not there?'), ['ENOENT'], B('وتأتي أيضاً عند الكتابة إن كان المجلد نفسه غير موجود.', 'It also comes when you write, if the folder itself is not there.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "\\uFEFFid";\nconsole.log(text.length, text.trim().length);\n```', 'What is printed?\n\n```js\nconst text = "\\uFEFFid";\nconsole.log(text.length, text.trim().length);\n```'), ['3 2'], B('الحرف الخفي يُحسب في الطول، و`trim` تحذفه.', 'The hidden letter counts in the length, and `trim` takes it off.'), {}),
    T(B('عشرة تغييرات معاً، كل منها يقرأ `0` من الملف ثم يكتب ما قرأه زائد واحد. ما في الملف في الآخر؟', 'Ten changes at once each read a `0` from the file and then write that plus one. What is in the file at the end?'), ['1'], B('كلهم قرؤوا قبل أن يكتب أحد. الطابور يجعلها عشرة.', 'All of them read before anyone wrote. A line makes it ten.'), {}),
    Q(B('كتبت `writeFile("log.txt", line)` في كل دورة، وفي الملف سطر واحد. لماذا؟', 'You wrote `writeFile("log.txt", line)` in each round, and the file has one line. Why?'), [
      B('كل كتابة تمحو ما قبلها', 'each writing wipes out the one before'),
      B('نسيت `\\n` في آخر السطر', 'the `\\n` at the end of the line is missing'),
      B('الملف لم يُغلق بين الدورات', 'the file was not closed between the rounds'),
      B('‏`line` لم تتغير في الحلقة', '`line` did not change in the loop')
    ], B('استعمل `appendFile` لتضيف في الآخر وتُبقي ما قبله.', 'Use `appendFile` to add at the end of the file.')),
    Q(B('لماذا نقرأ مباشرة ولا نسأل أولاً هل الملف موجود؟', 'Why do we read at once, and not ask first whether the file is there?'), [
      B('قد يتغير الجواب قبل القراءة', 'the answer may change before we read'),
      B('السؤال لا يعمل في Windows', 'asking does not work on Windows'),
      B('القراءة تصنع الملف إن غاب', 'reading makes the file if it is missing'),
      B('السؤال يحتاج إلى حزمة من npm', 'asking needs a package from npm')
    ], B('وعليك أن تتعامل مع الخطأ عند القراءة في كل حال، فالسؤال عمل زائد.', 'You have to deal with the error of the reading in any case, so the question is work for nothing.')),
    Q(B('ظهرت `����` مكان اسم عربي. ماذا تفعل أولاً؟', 'In place of an Arabic name you see `����`. What do you do first?'), [
      B('لا أحفظ، وأقرؤه بترميز آخر', 'do not save, and read it in another encoding'),
      B('أحفظه بنوع UTF-8 ثم أفتحه', 'save it as UTF-8 and then open it'),
      B('أستبدل العلامة بحرف الواو', 'replace the sign with a letter'),
      B('أطلب من العميل اسمه بالإنجليزية', 'ask the customer for an English name')
    ], B('البايتات ما زالت سليمة في الملف. الحفظ الآن يكتب العلامة مكانها.', 'The bytes in the file are still sound. Saving now writes the sign in their place.')),
    Q(B('لماذا المسودة في المجلد نفسه وليس في المجلد المؤقت للجهاز؟', 'Why is the draft in the same folder, and not in the temp folder of the computer?'), [
      B('‏`rename` لا تعمل بين قرصين', '`rename` does not work between two disks'),
      B('المجلد المؤقت يُحذف كل ساعة', 'the temp folder is emptied each hour'),
      B('المجلد المؤقت لا يقبل JSON', 'the temp folder does not take JSON'),
      B('حتى يراها زملاؤك في git', 'so that colleagues see it in git')
    ], B('الخطأ اسمه `EXDEV`. وداخل القرص الواحد تغيّر اسماً فقط، في خطوة واحدة.', 'The error is called `EXDEV`. Within one disk it only changes a name, in a single step.')),
    Q(B('برنامج يرسل رسالة لكل طلب، ويكتب رقمه في الدفتر. ما الترتيب الأسلم؟', 'A program sends a message for each order, and writes its number in the notebook. Which order is safest?'), [
      B('يرسل بمفتاح، ثم يكتب', 'send with a key, and then write'),
      B('يكتب الرقم أولاً، ثم يرسل', 'write the number first, and then send'),
      B('يرسل الكل، ثم يكتب مرة', 'send them all, and then write once'),
      B('لا يكتب، فالترتيب واضح', 'write nothing, as the order is clear')
    ], B('إن توقف بينهما تكرر الإرسال، والمفتاح يجعله بلا ضرر. والعكس يُضيع رسالة.', 'If it stops in between, the sending is repeated, and the key makes that harmless. The other way round, a message gets lost.')),
    O(B('رتّب الحفظ الآمن.', 'Put a safe saving in order.'), [
      B('تجهّز النص الجديد كاملاً', 'get the whole new text ready'),
      B('تكتبه في `orders.json.tmp`', 'write it into `orders.json.tmp`'),
      B('تغيّر اسمه إلى `orders.json`', 'rename that to `orders.json`'),
      B('تقول إن الحفظ تم', 'say that it was saved')
    ], B('في كل لحظة يوجد ملف كامل: القديم أو الجديد.', 'At each moment there is a whole file: the old one or the new one.'))
  ]
};
