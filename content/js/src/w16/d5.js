// JavaScript week 16, day 5 — other programs and large files: execFile with a list, why a command is never glued together, reading how it ended, live output with spawn, a file line by line, and a work folder of your own.
// Checked 2027-01-02 in Node 24 on Windows 11. Measured that day with a CSV file of 224 MB and 4,000,000 lines: 819 MB of memory when read at once, and 88 MB line by line, in about the same time.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برامج أخرى، وملفات كبيرة', 'Other programs, and large files'),
  goal: B('تشغّل برنامجاً آخر بأمان وتفهم كيف انتهى، وتقرأ ملفاً أكبر من ذاكرتك، وتعمل في مجلد مؤقت لا يبقى منه شيء.',
        'You run another program safely and understand how it ended, read a file larger than your memory, and work in a temp folder that leaves nothing behind.'),
  learn: [
    L(B('شغّل برنامجاً آخر', 'Run another program'),
      B('ليس كل شيء في Node. الضغط، وتحويل صورة، ونسخة من قاعدة بيانات، و`git`: برامج موجودة على الجهاز، وتعمل منذ سنين. برنامجك يستطيع أن يشغّلها ويقرأ ما تقول:\n\n```js\nimport { execFile } from "node:child_process";\nimport { promisify } from "node:util";\nconst run = promisify(execFile);\n\nconst { stdout } = await run("git", ["status", "--short"]);\n```\n\n**جزآن منفصلان: اسم البرنامج، ثم قائمة كلماته.** كل عنصر في القائمة كلمة واحدة، ولو كان فيه مسافات.\n\n‏`promisify` تحوّل دالة قديمة، تأخذ دالة رد، إلى دالة تعيد وعداً.\n\n**وأربعة خيارات في الآخر:**\n\n```js\nawait run("git", ["log", "-5"], {\n  cwd: "E:/Projects/shop",       // the folder it stands in (day two)\n  timeout: 30_000,               // without this it may run for ever\n  maxBuffer: 20 * 1024 * 1024,   // the most that it may say: 1 MB if you do not set it\n  env: { ...process.env, LANG: "C" }\n});\n```\n\n**وأين مفاتيحك؟** البرنامج الآخر يرث كل متغيرات البيئة، ومنها `SMS_TOKEN`. إن لم تكن تثق به فأعطه `env` فيها ما يحتاجه فقط.\n\n**قبل أن تشغّل برنامجاً اسأل: هل في Node ما يكفي؟** نسخ ملف، وصنع مجلد، وسؤال على الشبكة: لا تشغّل `copy` ولا `curl` لأجلها. كل برنامج خارجي شيء قد لا يوجد على الجهاز التالي.',
        'Not everything is in Node. Packing, turning a picture into another kind, a copy of a database, and `git`: these programs are on the computer and have worked for years. Your program can run them and read what they say:\n\n```js\nimport { execFile } from "node:child_process";\nimport { promisify } from "node:util";\nconst run = promisify(execFile);\n\nconst { stdout } = await run("git", ["status", "--short"]);\n```\n\n**Two separate parts: the name of the program, and then the list of its words.** Each item of the list is one word, even if it has spaces in it.\n\n`promisify` turns an old function, one that takes a callback, into a function that returns a promise.\n\n**And four options at the end:**\n\n```js\nawait run("git", ["log", "-5"], {\n  cwd: "E:/Projects/shop",       // the folder it stands in (day two)\n  timeout: 30_000,               // without this it may run for ever\n  maxBuffer: 20 * 1024 * 1024,   // the most that it may say: 1 MB if you do not set it\n  env: { ...process.env, LANG: "C" }\n});\n```\n\n**And where are your keys?** The other program inherits all environment variables, and `SMS_TOKEN` is one of them. If you do not trust it, give it an `env` with only what it needs.\n\n**Before you run a program, ask: is what Node has enough?** To copy a file, make a folder, or ask something on the network, do not run `copy` or `curl`. Each outside program is one more thing that may not be on the next computer.'),
      `import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);

// the other program here is Node itself, as it is surely on your computer
const other = process.execPath;
const { stdout } = await run(other, ["-e", "console.log(process.argv.slice(1))", "Abu Ali", "2 bags", "50% off & more"]);
console.log("it got:", stdout.trim());

const { stdout: version } = await run(other, ["--version"]);
console.log("version 22 or newer:", Number(version.slice(1).split(".")[0]) >= 22);

const { stdout: seen } = await run(other, ["-p", "process.env.SMS_TOKEN ?? 'no token here'"], { env: { PATH: process.env.PATH } });
console.log(seen.trim());`,
      B('بلا `timeout` انتظر برنامج الليل أداة تحويل توقفت تسأل: «الملف موجود، أكتب فوقه؟ (y/n)». انتظر ثلاثة أيام.', 'Without a `timeout`, the program of the night waited for a converter that had stopped to ask: “The file is there, write over it? (y/n)”. It waited for three days.'), { node: 1 }),
    L(B('لا تلصق أمراً أبداً', 'Never glue a command together'),
      B('توجد دالة أخرى تبدو أسهل، لأنها تأخذ سطراً واحداً كما تكتبه في النافذة:\n\n```js\nexec(`convert ${name} small.png`);             // do not do this\n```\n\n‏`exec` تعطي السطر لنافذة الأوامر، والنافذة **تفهم العلامات**: ‏`&` و`|` و`;` و`>` و`$`. فإن جاء الاسم من عميل:\n\n```text\nname = "photo.png & del *.csv"\nconvert photo.png & del *.csv small.png        <- two commands now\n```\n\nجرّبنا سطراً بريئاً مثله، ونُفّذ الأمران. هذا اسمه **command injection**. ومعناه أن من يكتب اسم ملف في صفحتك يشغّل ما يشاء على جهازك.\n\n**و`execFile` لا تمر بالنافذة أصلاً.** ‏`&` داخل كلمة في القائمة حرف مثل غيره. لا تحتاج إلى علامات تنصيص، ولا إلى تنظيف:\n\n```js\nawait run("convert", [name, "small.png"]);\n```\n\n**ويبقى باب صغير:** كلمة تبدأ بشرطة. ملف اسمه `-rf` يقرؤه البرنامج الآخر خياراً. ضع أمامه `./`، أو ضع `--` قبل الأسماء إن كان البرنامج يفهمها: ‏`["add", "--", name]`.\n\n**وحالة تراها في Windows:** ‏`run("npm", ["--version"])` تعطي `ENOENT`، مع أن `npm` يعمل في النافذة! لأنه ليس برنامجاً بل ملف أوامر (`npm.cmd`). و`run("npm.cmd", …)` تعطي `EINVAL`، لأن Node يمنعها لسبب الأمان نفسه. فيبقى حلان:\n\n| الحالة | الحل |\n| --- | --- |\n| أداة مكتوبة بـJavaScript | شغّلها بـNode نفسه: ‏`run(process.execPath, ["tool.js", name])` |\n| أمر ثابت ليس فيه حرف من الخارج | ‏`exec("npm ci")`، وهذا فقط |',
        'There is another function that looks easier, as it takes one line, just as you type it in the window:\n\n```js\nexec(`convert ${name} small.png`);             // do not do this\n```\n\n`exec` gives the line to a command window, and the window **understands the signs**: `&`, `|`, `;`, `>` and `$`. So if the name comes from a customer:\n\n```text\nname = "photo.png & del *.csv"\nconvert photo.png & del *.csv small.png        <- two commands now\n```\n\nWe tried a harmless line of that kind, and both commands were run. This is called **command injection**. It means that whoever types a file name into your page runs what they like on your computer.\n\n**And `execFile` does not go through a window at all.** An `&` inside a word of the list is a letter like any other. You need no quotes, and no cleaning:\n\n```js\nawait run("convert", [name, "small.png"]);\n```\n\n**And one small door stays open:** a word that begins with a hyphen. The other program reads a file called `-rf` as an option. Put a `./` in front of it, or a `--` before the names if the program knows it: `["add", "--", name]`.\n\n**And a case that you meet on Windows:** `run("npm", ["--version"])` gives an `ENOENT`, although `npm` works in the window! It is not a program but a file of commands (`npm.cmd`). And `run("npm.cmd", …)` gives an `EINVAL`, as Node forbids it for the same reason of safety. So two cures are left:\n\n| The case | The cure |\n| --- | --- |\n| a tool written in JavaScript | run it with Node itself: `run(process.execPath, ["tool.js", name])` |\n| a fixed command, with no letter from outside | `exec("npm ci")`, and only that |'),
      `import { exec, execFile } from "node:child_process";
import { promisify } from "node:util";
const inWindow = promisify(exec), run = promisify(execFile);

const name = "photo.png & echo I RAN TOO";                         // what a customer typed as a file name

const glued = await inWindow(\`echo \${name}\`);
console.log("glued :", glued.stdout.trim().split("\\n").map(line => line.trim()));

const list = await run(process.execPath, ["-p", "process.argv[1]", name]);
console.log("a list:", list.stdout.trim().split("\\n"));`,
      B('وضعت الاسم بين علامتي تنصيص: ‏`exec(`convert "${name}"`)`. فكتب أحدهم اسماً فيه علامة تنصيص.', 'You put the name into quotes: `exec(`convert "${name}"`)`. Then somebody typed a name with a quote in it.'), { node: 1 }),
    L(B('كيف انتهى البرنامج الآخر؟', 'How did the other program end?'),
      B('‏`run` ترمي خطأ حين ينتهي البرنامج الآخر بغير صفر. والخطأ فيه كل ما تحتاج إليه:\n\n| في الخطأ | المعنى |\n| --- | --- |\n| `code` رقم، مثل `3` | عمل، ثم قال إنه فشل. السبب في `stderr` |\n| `code` هو `"ENOENT"` | البرنامج نفسه غير موجود، **أو المجلد في `cwd` غير موجود** |\n| `killed` صحيحة | انتهى الوقت، فأوقفناه نحن |\n| `"ERR_CHILD_PROCESS_STDIO_MAXBUFFER"` | قال أكثر مما سمحت به |\n\nو`error.stdout` و`error.stderr` فيهما ما كتبه قبل أن يفشل. **رسالة الخطأ الأصلية تقول `Command failed` وتذكر الأمر فقط.** السبب الحقيقي في `stderr`، فلا تترك الناس بدونه.\n\n**وثلاث مفاجآت:**\n\n- **كلام في `stderr` ليس فشلاً.** تعرف من أمس أن التقدم والتحذير يُكتبان هناك. ‏`git clone` الناجح يكتب كل كلامه فيه. **الحكم للرقم وحده.**\n- **صفر لا يكفي دائماً.** بعض الأدوات تقول صفراً وتصنع ملفاً فارغاً. افحص النتيجة نفسها: هل الملف موجود؟ وهل حجمه معقول؟\n- **وبعضها ينتهي قبل أن يعمل.** برنامج له نافذة يُشغَّل غالباً من «مُطلِق» صغير، يفتح النافذة ويعود بصفر في لحظة. البرنامج ما زال يعمل، وأنت تظن أنه انتهى. لهذه البرامج خيار مثل `--wait`.',
        '`run` throws an error when the other program ends with something other than a zero. And the error has all you need:\n\n| In the error | What it means |\n| --- | --- |\n| `code` is a number, such as `3` | it ran, and then said that it failed. The reason is in `stderr` |\n| `code` is `"ENOENT"` | the program itself is not there, **or the folder in `cwd` is not** |\n| `killed` is true | the time was up, and we stopped it |\n| `"ERR_CHILD_PROCESS_STDIO_MAXBUFFER"` | it said more than you allowed |\n\nAnd `error.stdout` and `error.stderr` have what it wrote before it failed. **The message of the error says `Command failed`, and names only the command.** The true reason is in `stderr`, so do not leave people without it.\n\n**And three surprises:**\n\n- **Talk on `stderr` is no failure.** You know from day three that progress and warnings go there. A `git clone` that works writes all its talk to it. **The number alone is the judge.**\n- **A zero is not always enough.** Some tools say zero and make an empty file. Look at the result itself: is the file there? Is its size believable?\n- **And some end before they work.** A program with a window is often started by a small launcher, which opens the window and comes back with a zero in a moment. The program is still working, and you think that it is done. Such programs have an option like `--wait`.'),
      `import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);

async function use(name, args, options = {}) {
  try { return (await run(name, args, { timeout: 30_000, ...options })).stdout.trim(); }
  catch (error) {
    if (error.code === "ENOENT") throw new Error(\`I cannot find the program \${name}\`);
    if (error.killed) throw new Error(\`\${name} did not end in time\`);
    throw new Error(\`the program ended with \${error.code}: \${error.stderr.trim() || "it gave no reason"}\`);
  }
}

const node = code => [process.execPath, ["-e", code]];
const tries = [
  node("console.error('warning: low paper'); console.log('printed')"),
  node("console.error('no paper'); process.exitCode = 3"),
  node("process.exitCode = 4"),
  ["no-such-printer", []],
  [...node("setInterval(() => {}, 1000)"), { timeout: 300 }]
];
for (const [name, args, options] of tries) {
  try { console.log("ok  :", await use(name, args, options)); }
  catch (error) { console.log("no  :", error.message.replace(process.execPath, "node")); }
}`,
      B('كتبت `if (stderr) throw new Error(stderr)`. الأداة تعمل منذ سنة، ثم أضافت نسخة جديدة سطر ترحيب في `stderr`، فتوقف كل شيء.', 'You wrote `if (stderr) throw new Error(stderr)`. The tool worked for a year. Then a new version added a line of greeting to `stderr`, and everything stopped.'), { node: 1 }),
    L(B('ملف أكبر من الذاكرة', 'A file larger than your memory'),
      B('ملف طلبات خمس سنين: 224 ميغابايت، وأربعة ملايين سطر. قرأناه بطريقتين، والمجموع نفسه:\n\n| الطريقة | الذاكرة | الوقت |\n| --- | --- | --- |\n| `readFile` ثم `split("\\n")` | **819 ميغابايت** | 2.3 ثانية |\n| سطر بعد سطر | **88 ميغابايت** | 2.4 ثانية |\n\nالثانية لا تكبر مع الملف. ملف عشرة أضعافه يحتاج إلى الذاكرة نفسها، والأولى تقع.\n\n```js\nimport { createReadStream } from "node:fs";\nimport { createInterface } from "node:readline";\n\nfor await (const line of createInterface({ input: createReadStream("orders.csv", "utf8") })) {\n  …                                     // one line at a time, and then it is forgotten\n}\n```\n\n**والسر في ما تحتفظ به.** إن وضعت كل سطر في قائمة عدت إلى 819. احتفظ بالمجموع، وبالعدد لكل عميل، وبأكبر عشرة: **أشياء لا تكبر مع الملف.**\n\n**وللكتابة:** افتح الملف مرة، واكتب سطراً سطراً. وأسهل طريقة أن تصل القراءة بالكتابة بـ`pipeline`:\n\n```js\nimport { pipeline } from "node:stream/promises";\nimport { createGzip } from "node:zlib";\n\nawait pipeline(createReadStream("orders.csv"), createGzip(), createWriteStream("orders.csv.gz"));\n```\n\n‏`pipeline` تنتظر البطيء، وتغلق الملفات، وترمي خطأ إن فشل أي جزء. هذا ضغط حقيقي بلا أي برنامج خارجي.\n\n**متى تهتم؟** ملف أقل من عشرات الميغابايت: ‏`readFile` أبسط، فاستعملها. وملف تعرف أنه يكبر كل يوم، مثل سجل: سطراً سطراً من اليوم الأول.',
        'A file with the orders of five years has 224 megabytes and four million lines. We read it in two ways, and the sum is the same:\n\n| The way | Memory | Time |\n| --- | --- | --- |\n| `readFile` and then `split("\\n")` | **819 megabytes** | 2.3 seconds |\n| line by line | **88 megabytes** | 2.4 seconds |\n\nThe second does not grow with the file. A file ten times as large needs the same memory, and the first way falls over.\n\n```js\nimport { createReadStream } from "node:fs";\nimport { createInterface } from "node:readline";\n\nfor await (const line of createInterface({ input: createReadStream("orders.csv", "utf8") })) {\n  …                                     // one line at a time, and then it is forgotten\n}\n```\n\n**And the secret is in what you keep.** If you put each line into a list, you are back at 819. Keep the sum, the count for each customer, the ten largest: **things that do not grow with the file.**\n\n**And for writing:** open the file once, and write line by line. The easiest way is to join the reading to the writing with a `pipeline`:\n\n```js\nimport { pipeline } from "node:stream/promises";\nimport { createGzip } from "node:zlib";\n\nawait pipeline(createReadStream("orders.csv"), createGzip(), createWriteStream("orders.csv.gz"));\n```\n\n`pipeline` waits for the slow one, closes the files, and throws an error if any part fails. This is real packing, without any outside program.\n\n**When does it matter?** For a file under some tens of megabytes `readFile` is simpler, so use it. For a file that you know will grow each day, such as a log, go line by line from the first day.'),
      `import { createReadStream, createWriteStream } from "node:fs";
import { writeFile, stat } from "node:fs/promises";
import { createInterface } from "node:readline";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const names = ["Reem", "Fahad", "Maha", "Abu Ali"];
await writeFile("orders.csv", Array.from({ length: 50_000 }, (_, i) => \`\${1000 + i},\${names[i % 4]},\${1 + i % 3},92\\n\`).join(""));

const people = new Map();                                              // four entries, however long the file is
let lines = 0;
for await (const line of createInterface({ input: createReadStream("orders.csv", "utf8") })) {
  const [, name, bags, price] = line.split(",");
  people.set(name, (people.get(name) ?? 0) + bags * price);
  lines += 1;
}
console.log(lines, "lines, and in memory:", people);

await pipeline(createReadStream("orders.csv"), createGzip(), createWriteStream("orders.csv.gz"));
const [before, after] = [(await stat("orders.csv")).size, (await stat("orders.csv.gz")).size];
console.log(\`packed: \${Math.round(before / 1024)} KB became \${after < before / 3 ? "less than a third" : "not much less"}\`);`,
      B('قرأت سطراً سطراً، ووضعت كل سطر في `rows`. الكود أطول، والذاكرة كما كانت.', 'You read line by line, and put each line into `rows`. The code is longer, and the memory is as it was.'), { node: 1 }),
    L(B('كلام حيّ، ومجلد عمل لك وحدك', 'Live talk, and a work folder of your own'),
      B('‏`execFile` تعطيك الكلام كله في الآخر. مع عمل من عشر دقائق تريد أن ترى. لذلك **`spawn`**: يبدأ البرنامج، ويعطيك كلامه وهو يخرج:\n\n```js\nimport { spawn } from "node:child_process";\nimport { once } from "node:events";\n\nconst copy = spawn("pg_dump", ["shop"], { stdio: ["ignore", "pipe", "inherit"] });\n```\n\n‏`stdio` ثلاثة أبواب بالترتيب: المدخل، والنتيجة، والكلام. ‏`"ignore"` مغلق، و`"pipe"` إليك أنت، و`"inherit"` إلى شاشتك مباشرة.\n\n| | متى |\n| --- | --- |\n| `execFile` | جواب قصير تحتاجه كله |\n| `spawn` مع `"inherit"` | تريد أن تراه فقط |\n| `spawn` مع `"pipe"` | كلام كثير، تقرؤه سطراً سطراً |\n\n**و`spawn` لا ترمي خطأ.** إن لم يوجد البرنامج جاء الحدث `error`، ورقم الخروج يأتي مع `close`. فاجمعهما في وعد واحد، كما في قالب هذا اليوم.\n\n**مجلد عمل لك وحدك.** تحتاج إلى مكان تضع فيه ملفات في الطريق. لا تكتب `temp.txt` في مجلد البرنامج: نسختان تعملان معاً تكتبان فوق بعضهما.\n\n```js\nimport { mkdtemp, rm } from "node:fs/promises";\nimport { tmpdir } from "node:os";\n\nconst box = await mkdtemp(join(tmpdir(), "mokha-"));          // a new folder each time: mokha-LPghwE\ntry { … }\nfinally { await rm(box, { recursive: true, force: true }); }\n```\n\n**انتبه من هذا السطر الأخير.** ‏`recursive` و`force` معاً يحذفان كل شيء بلا سؤال. استعملهما فقط مع مسار صنعته أنت في البرنامج نفسه، وليس مع مسار جاء من إعداد أو من أمر: إعداد فارغ يجعله المجلد الذي تقف فيه.\n\n**وما الجهاز الذي تحتك؟** الوحدة `node:os` تقول: ‏`availableParallelism()` كم عملاً معاً، و`freemem()` كم ذاكرة حرة، و`platform()` أي نظام.',
        '`execFile` gives you all the talk at the end. With a job of ten minutes you want to see it. For that there is **`spawn`**: it starts the program and gives you its talk as it comes:\n\n```js\nimport { spawn } from "node:child_process";\nimport { once } from "node:events";\n\nconst copy = spawn("pg_dump", ["shop"], { stdio: ["ignore", "pipe", "inherit"] });\n```\n\n`stdio` are three doors, in order: the input, the result, and the talk. `"ignore"` is closed, `"pipe"` comes to you, and `"inherit"` goes straight to your screen.\n\n| | When |\n| --- | --- |\n| `execFile` | a short answer that you need as a whole |\n| `spawn` with `"inherit"` | you only want to see it |\n| `spawn` with `"pipe"` | much talk, which you read line by line |\n\n**And `spawn` throws no error.** If the program is not there, the event `error` comes, and the exit code comes with `close`. So put both into one promise, as in the template of this day.\n\n**A work folder of your own.** You need a place for files on the way. Do not write a `temp.txt` into the folder of the program: two copies that run at once write over each other.\n\n```js\nimport { mkdtemp, rm } from "node:fs/promises";\nimport { tmpdir } from "node:os";\n\nconst box = await mkdtemp(join(tmpdir(), "mokha-"));          // a new folder each time: mokha-LPghwE\ntry { … }\nfinally { await rm(box, { recursive: true, force: true }); }\n```\n\n**Be careful with that last line.** `recursive` and `force` together delete everything without a question. Use them only with a path that you made in the same program, and never with one from a setting or a command: an empty setting makes it the folder you stand in.\n\n**And which computer is under you?** The module `node:os` tells: `availableParallelism()`, how many jobs at once, `freemem()`, how much memory is free, and `platform()`, which system.'),
      `import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { mkdtemp, writeFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const box = await mkdtemp(join(tmpdir(), "mokha-"));
try {
  await writeFile(join(box, "slow.mjs"), \`
    for (const part of ["customers", "orders", "stock"]) {
      await new Promise(ready => setTimeout(ready, 40));
      console.log("copied", part);
    }\`);

  const child = spawn(process.execPath, [join(box, "slow.mjs")], { stdio: ["ignore", "pipe", "inherit"] });
  const ended = new Promise((ready, fail) => { child.on("error", fail); child.on("close", ready); });      // before you read
  for await (const line of createInterface({ input: child.stdout })) console.log("live >", line);
  console.log("exit code", await ended, "| files in the box:", (await readdir(box)).length);
} finally {
  await rm(box, { recursive: true, force: true });
}
console.log("the box is gone");`,
      B('‏`rm(process.env.WORK_DIR ?? ".", { recursive: true, force: true })`. في اليوم الذي نسي فيه أحدهم الإعداد حُذف المشروع كله.', '`rm(process.env.WORK_DIR ?? ".", { recursive: true, force: true })`. On the day when somebody forgot the setting, the whole project was deleted.'), { node: 1 })
  ],
  practice: [
    P('في مجلد فيه git اكتب برنامجاً يطبع عدد الملفات التي تغيّرت، بـ`git status --short`.', 'In a folder with git, write a program that prints how many files have changed, with `git status --short`.', 'قارن العدد بما يقوله الأمر نفسه في النافذة.', 'Compare the number with what the command itself says in the window.'),
    P('شغّل مثال «لا تلصق»، ثم ضع في `name` علامات أخرى: ‏`|` و`>`.', 'Run the example “never glue”, and then put other signs into `name`: `|` and `>`.', 'مع القائمة يعود النص كما هو دائماً. ومع `>` قد تجد ملفاً جديداً في مجلدك.', 'With the list, the text always comes back as it is. And with a `>` you may find a new file in your folder.'),
    P('شغّل `git` مع `cwd` لمجلد غير موجود، واقرأ الخطأ.', 'Run `git` with a `cwd` of a folder that is not there, and read the error.', '‏`ENOENT`، ويذكر `git`، مع أن المشكلة في المجلد.', 'An `ENOENT` that names `git`, although the trouble is the folder.'),
    P('اصنع ملفاً فيه مليون سطر بـ`createWriteStream`، واجمع عموداً منه سطراً سطراً. اطبع `process.memoryUsage().rss`.', 'Make a file with a million lines with `createWriteStream`, and add up one of its columns line by line. Print `process.memoryUsage().rss`.', 'اضرب عدد الأسطر في عشرة: الذاكرة قريبة مما كانت.', 'Ten times as many lines: the memory is close to what it was.'),
    P('اضغط أكبر ملف نصي عندك بـ`pipeline` و`createGzip`، وقارن الحجمين.', 'Pack the largest text file that you have with `pipeline` and `createGzip`, and compare the sizes.', 'النص يصغر كثيراً. جرّب صورة: لا تكاد تتغير، فهي مضغوطة من قبل.', 'Text gets much smaller. Try a picture: it hardly changes, as it is packed already.'),
    P('اطبع كل ما تقوله `node:os` عن جهازك: النظام، والمعالجات، والذاكرة الكلية والحرة.', 'Print all that `node:os` says of your computer: the system, the processors, and the memory, all and free.', 'قارن الذاكرة بما يقوله مدير المهام. الأرقام بالبايتات.', 'Compare the memory with what the task manager says. The numbers are in bytes.')
  ],
  drills: [
    D(B('اكتب `tell(name, error)`: جملة من خطأ `execFile`. الترتيب مهم: ‏`code` هو `ENOENT`: ‏`I cannot find git`. ‏`killed` صحيحة: ‏`git did not end in time`. وإلا: ‏`git ended with 3: no paper`، من أول سطر في `stderr`. وإن كان `stderr` فارغاً: ‏`git ended with 3`.', 'Write `tell(name, error)`: a sentence from an error of `execFile`. The order matters: `code` is `ENOENT`: `I cannot find git`. `killed` is true: `git did not end in time`. Otherwise: `git ended with 3: no paper`, from the first line of `stderr`. And if `stderr` is empty: `git ended with 3`.'),
      `function tell(name, error) {
  return error.message;
}`,
      { test: `const e = more => Object.assign(new Error("Command failed"), { code: null, killed: false, stderr: "" }, more);
expect(tell("git", e({ code: "ENOENT" })), "I cannot find git", "no such program");
expect(tell("git", e({ killed: true, stderr: "half a line" })), "git did not end in time", "the time was up");
expect(tell("lpr", e({ code: 3, stderr: "no paper\\r\\nsee page 7\\n" })), "lpr ended with 3: no paper", "with a reason");
expect(tell("lpr", e({ code: 4, stderr: "  \\n" })), "lpr ended with 4", "without a reason");` },
      [B('‏`error.stderr.trim().split("\\\\n")[0].trim()` أول سطر نظيف.', '`error.stderr.trim().split("\\\\n")[0].trim()` is the first line, clean.'), B('ثلاثة `return`، والأخير يضيف السبب إن وُجد.', 'Three times a `return`, and the last adds the reason if there is one.')],
      `function tell(name, error) {
  if (error.code === "ENOENT") return \`I cannot find \${name}\`;
  if (error.killed) return \`\${name} did not end in time\`;
  const reason = error.stderr.trim().split("\\n")[0].trim();
  return \`\${name} ended with \${error.code}\${reason ? \`: \${reason}\` : ""}\`;
}`),
    D(B('كن `&&`: اكتب `chain(steps, run)`. كل خطوة `[name, args]`، و`await run(name, args)` تعيد رقم الخروج. نفّذها بالترتيب، وتوقف عند أول رقم غير صفر. أعد `{ code, done, failed }`: ‏`done` عدد ما نجح، و`failed` اسم التي فشلت أو `null`.', 'Be `&&`: write `chain(steps, run)`. Each step is `[name, args]`, and `await run(name, args)` returns the exit code. Do them in order, and stop at the first number that is not zero. Return `{ code, done, failed }`: `done` is how many worked, and `failed` the name of the one that failed, or `null`.'),
      `async function chain(steps, run) {
  const codes = await Promise.all(steps.map(([name, args]) => run(name, args)));
  return { code: Math.max(...codes), done: codes.length, failed: null };
}`,
      { test: `const log = [], run = codes => async (name, args) => { log.push([name, ...args].join(" ")); await null; return codes[name] ?? 0; };
const steps = [["fetch", ["--month", "2027-01"]], ["report", []], ["send", ["a b"]]];
expect(await chain(steps, run({})), { code: 0, done: 3, failed: null }, "all work");
expect(log, ["fetch --month 2027-01", "report", "send a b"], "what was run");
log.length = 0;
expect([await chain(steps, run({ report: 2 })), log.length], [{ code: 2, done: 1, failed: "report" }, 2], "the second fails");
expect(await chain([], run({})), { code: 0, done: 0, failed: null }, "no steps");` },
      [B('حلقة `for` مع `await`، وليس `Promise.all`: التالية لا تبدأ قبل أن تعرف الجواب.', 'A `for` loop with `await`, and not `Promise.all`: the next one does not begin before you know the answer.'), B('عند رقم غير صفر `return` في الحال.', 'At a number that is not zero, `return` at once.')],
      `async function chain(steps, run) {
  let done = 0;
  for (const [name, args] of steps) {
    const code = await run(name, args);
    if (code !== 0) return { code, done, failed: name };
    done += 1;
  }
  return { code: 0, done, failed: null };
}`),
    D(B('اكتب `safeArgs(options, names)`: قائمة كلمات لبرنامج آخر. أولاً الخيارات كما هي، ثم أسماء الملفات. الاسم الذي يبدأ بـ`-` يُكتب أمامه `./`. وارمِ خطأ `not a file name` لاسم فارغ أو ليس نصاً.', 'Write `safeArgs(options, names)`: a list of words for another program. First the options as they are, and then the file names. A name that begins with a `-` gets a `./` in front. Throw the error `not a file name` for a name that is empty or not a text.'),
      `function safeArgs(options, names) {
  return [...options, names.join(" ")];
}`,
      { test: `expect(safeArgs(["--quality", "80"], ["my photo.png", "b.png"]), ["--quality", "80", "my photo.png", "b.png"], "a space in a name");
expect(safeArgs([], ["-rf", "--help", "a-b.png"]), ["./-rf", "./--help", "a-b.png"], "names that look like options");
expect(safeArgs(["-v"], ["x & del y", '"q"']), ["-v", "x & del y", '"q"'], "signs stay as they are");
const why = names => { try { safeArgs([], names); return "no error"; } catch (error) { return error.message; } };
expect([why([""]), why([undefined]), why([["a", "b"]])], Array(3).fill("not a file name"), "no names");` },
      [B('كل اسم عنصر وحده: لا `join`، ولا علامات تنصيص.', 'Each name is an item of its own: no `join`, and no quotes.'), B('‏`name.startsWith("-") ? `./${name}` : name`.', '`name.startsWith("-") ? `./${name}` : name`.')],
      `function safeArgs(options, names) {
  return [...options, ...names.map(name => {
    if (typeof name !== "string" || name === "") throw new Error("not a file name");
    return name.startsWith("-") ? \`./\${name}\` : name;
  })];
}`),
    D(B('اكتب `countLines(lines)`: ‏`lines` تُقرأ بـ`for await`، وهي أطول من أن تُحفظ. كل سطر `id,name,bags,price`، والأول عناوين. أعد `{ rows, sum, best }`: ‏`best` اسم العميل الأعلى مجموعاً. السطر الذي ليس فيه رقمان صحيحان يُعدّ في `bad` ولا يوقف شيئاً.', 'Write `countLines(lines)`: `lines` are read with `for await`, and they are too many to keep. Each line is `id,name,bags,price`, and the first has the headings. Return `{ rows, sum, best, bad }`: `best` is the name of the customer with the largest sum. A line without two sound numbers is counted in `bad` and stops nothing.'),
      `async function countLines(lines) {
  const all = [];
  for await (const line of lines) all.push(line.split(","));
  return { rows: all.length, sum: 0, best: null, bad: 0 };
}`,
      { test: `let held = 0;
const source = list => ({ [Symbol.asyncIterator]() { let i = 0; return { next: async () => i < list.length ? { value: list[i++], done: false } : { value: undefined, done: true } }; } });
expect(await countLines(source(["id,name,bags,price", "1,Reem,2,92", "2,Maha,3,100", "3,Reem,2,92"])), { rows: 3, sum: 668, best: "Reem", bad: 0 }, "three orders");
expect(await countLines(source(["id,name,bags,price", "1,Reem,two,92", "2,Maha,1,110", "3,Omar", "4,Omar,,5"])), { rows: 1, sum: 110, best: "Maha", bad: 3 }, "three bad lines");
expect(await countLines(source(["id,name,bags,price"])), { rows: 0, sum: 0, best: null, bad: 0 }, "only the headings");` },
      [B('احتفظ بـ`Map` من الاسم إلى المجموع، وليس بالأسطر.', 'Keep a `Map` from the name to the sum, and not the lines.'), B('‏`Number("")` صفر! افحص النص الفارغ و`undefined` أيضاً.', '`Number("")` is zero! Check for an empty text and for `undefined` too.'), B('‏`best`: مرّ على الـ`Map` في الآخر، واحتفظ بالأكبر.', '`best`: go through the `Map` at the end, and keep the largest.')],
      `async function countLines(lines) {
  const people = new Map();
  let rows = 0, sum = 0, bad = 0, first = true;
  for await (const line of lines) {
    if (first) { first = false; continue; }
    const [, name, bags, price] = line.split(","), worth = Number(bags) * Number(price);
    if (!bags || !price || Number.isNaN(worth)) { bad += 1; continue; }
    rows += 1;
    sum += worth;
    people.set(name, (people.get(name) ?? 0) + worth);
  }
  let best = null;
  for (const [name, worth] of people) if (best === null || worth > people.get(best)) best = name;
  return { rows, sum, best, bad };
}`),
    D(B('اكتب `withBox(make, remove, work)`: ‏`await make()` تعيد مسار مجلد مؤقت، ثم `await work(path)`، وفي النهاية دائماً `await remove(path)`. أعد نتيجة `work`، أو ارمِ خطأها. وإن فشل الحذف بعد نجاح العمل فلا تضيّع النتيجة. وإن فشلت `make` فلا تحذف شيئاً.', 'Write `withBox(make, remove, work)`: `await make()` returns the path of a temp folder, then comes `await work(path)`, and at the end, always, `await remove(path)`. Return the result of `work`, or throw its error. If the removal fails after the work went well, do not lose the result. If `make` fails, remove nothing.'),
      `async function withBox(make, remove, work) {
  const path = await make();
  const result = await work(path);
  await remove(path);
  return result;
}`,
      { test: `const gone = [], make = async () => "box-1", remove = async path => { await null; gone.push(path); };
const why = async promise => { try { return await promise; } catch (error) { return error.message; } };
expect([await why(withBox(make, remove, async path => \`made in \${path}\`)), gone], ["made in box-1", ["box-1"]], "all goes well");
gone.length = 0;
expect([await why(withBox(make, remove, async () => { throw new Error("no disk"); })), gone], ["no disk", ["box-1"]], "the work fails");
expect(await why(withBox(make, async () => { throw new Error("busy"); }, async () => 7)), 7, "the removal fails");
expect(await why(withBox(make, async () => { throw new Error("busy"); }, async () => { throw new Error("no disk"); })), "no disk", "both fail: the first one counts");
gone.length = 0;
expect([await why(withBox(async () => { throw new Error("full"); }, remove, async () => 7)), gone], ["full", []], "there is no box at all");` },
      [B('‏`make` خارج `try`، والعمل داخلها، والحذف في `finally`.', '`make` is outside the `try`, the work is inside, and the removal is in the `finally`.'), B('‏`return await work(path)`: بلا `await` تعمل `finally` قبل أن ينتهي العمل.', '`return await work(path)`: without the `await`, the `finally` runs before the work is done.'), B('خطأ في `finally` يغلب ما قبله، فأمسكه هناك.', 'An error in a `finally` wins over what came before, so catch it there.')],
      `async function withBox(make, remove, work) {
  const path = await make();
  try { return await work(path); }
  finally {
    try { await remove(path); } catch { /* a temp folder that stays is no reason to lose the work */ }
  }
}`)
  ],
  code: [
    C(B('‏programs.mjs: ثلاث طرق آمنة لتشغيل برنامج آخر', 'programs.mjs: three safe ways to run another program'), `// programs.mjs      always a name and a list, and never one glued line
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { createInterface } from "node:readline";

const run = promisify(execFile);

export async function ask(name, args = [], options = {}) {                  // a short answer, as a text
  try { return (await run(name, args, { timeout: 60_000, ...options })).stdout.trim(); }
  catch (error) {
    if (error.code === "ENOENT") throw new Error(\`I cannot find \${name} (or the folder \${options.cwd ?? process.cwd()})\`, { cause: error });
    if (error.killed) throw new Error(\`\${name} did not end in time\`, { cause: error });
    throw new Error(\`\${name} ended with \${error.code}: \${error.stderr?.trim().split("\\n")[0] || "no reason given"}\`, { cause: error });
  }
}

const ending = (child, name) => new Promise((ready, fail) => {
  child.on("error", error => fail(new Error(\`I cannot start \${name}: \${error.code}\`, { cause: error })));
  child.on("close", (code, signal) => code === 0 ? ready() : fail(new Error(\`\${name} ended with \${code ?? signal}\`)));
});

export const show = (name, args = [], options = {}) =>                      // straight to the screen
  ending(spawn(name, args, { stdio: "inherit", ...options }), name);

export async function follow(name, args, onLine, options = {}) {            // line by line, while it runs
  const child = spawn(name, args, { stdio: ["ignore", "pipe", "inherit"], ...options }), end = ending(child, name);
  end.catch(() => {});                                                      // it is looked at below
  for await (const line of createInterface({ input: child.stdout })) onLine(line);
  await end;
}

// console.log(await ask("git", ["--version"]));
// await follow("git", ["log", "--oneline", "-20"], line => console.log("|", line));`, { node: 1 })
  ],
  words: [
    W('child process', 'برنامج آخر شغّله برنامجك', 'another program that yours has started', 'The child process ended with 3.'),
    W('command injection', 'نص من الخارج يصير أمراً على جهازك', 'a text from outside that becomes a command on your computer', 'A list of words prevents command injection.'),
    W('spawn', 'يشغّل برنامجاً ويقرأ كلامه وهو يعمل', 'to start a program and read its talk while it runs', 'Spawn the converter and show its lines.'),
    W('temporary folder', 'مجلد للعمل تصنعه ثم تحذفه', 'a folder for the work that you make and then delete', 'Each run has a temporary folder of its own.'),
    W('memory', 'مكان سريع يضع فيه البرنامج ما يعمل عليه الآن', 'the fast place where a program keeps what it works on now', 'Line by line, the memory does not grow.'),
    W('launcher', 'برنامج صغير يفتح البرنامج الحقيقي ثم ينتهي', 'a small program that opens the real one and then ends', 'The launcher ended, and the program still runs.')
  ],
  read: [
    R('Node.js: Child process', 'https://nodejs.org/api/child_process.html', 'اقرأ `execFile` و`spawn`، وفقرة ملفات `.bat` و`.cmd` في Windows.', 'Read `execFile` and `spawn`, and the part on `.bat` and `.cmd` files on Windows.'),
    R('OWASP: OS Command Injection', 'https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html', 'لماذا القائمة أسلم من السطر، بأمثلة من لغات كثيرة.', 'Why a list is safer than a line, with examples from many languages.')
  ],
  challenge: B('اكتب `backup.mjs`: يضغط كل ملفات `.csv` في مجلد إلى مجلد نسخ باسم اليوم، بـ`pipeline` وبلا أي برنامج خارجي. يكتب كل ملف باسم `.tmp` ثم يغيّر اسمه. ثم يفك ضغط كل نسخة في الذاكرة سطراً سطراً (`createGunzip`) ويقارن عدد الأسطر بالأصل. **نسخة لم تُفحص ليست نسخة.** واطبع في الآخر سطراً واحداً بالأرقام.',
        'Write a `backup.mjs`: it packs all `.csv` files of a folder into a backup folder with the name of the day, with `pipeline` and no outside program. It writes each file under a `.tmp` name and then renames it. Then it unpacks each copy line by line (`createGunzip`) and compares the number of lines with the original. **A copy that was not checked is no copy.** And at the end print one line with the numbers.'),
  quiz: [
    T(B('أي دالة تشغّل برنامجاً من اسم وقائمة، وتعطيك كل كلامه في الآخر؟', 'Which function runs a program from a name and a list, and gives you all its talk at the end?'), ['execFile'], B('وللكلام الطويل الذي تريد أن تراه وهو يخرج نستعمل `spawn`.', 'For long talk that you want to see as it comes out, we use `spawn`.'), {}),
    T(B('‏`run("git", ["status"], { cwd: "no-such-folder" })`. ما قيمة `error.code`؟', '`run("git", ["status"], { cwd: "no-such-folder" })`. What is `error.code`?'), ['ENOENT'], B('الرسالة تذكر `git`، والناقص هو المجلد. اذكر الاثنين في رسالتك.', 'The message names `git`, and what is missing is the folder. Name both in your message.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst name = "a b & c";\nconst words = ["--size", "80", name];\nconsole.log(words.length);\n```', 'What is printed?\n\n```js\nconst name = "a b & c";\nconst words = ["--size", "80", name];\nconsole.log(words.length);\n```'), ['3'], B('كل عنصر كلمة واحدة، مهما كان فيه. لا تقطعه مسافة ولا `&`.', 'Each item is one word, whatever is in it. Neither a space nor an `&` cuts it.'), {}),
    Q(B('لماذا `` exec(`convert ${name}`) `` خطر؟', 'Why is `` exec(`convert ${name}`) `` dangerous?'), [
      B('علامة في الاسم تبدأ أمراً ثانياً', 'a sign in the name begins a second command'),
      B('‏`exec` أبطأ كثيراً من غيرها', '`exec` is much slower than the others'),
      B('الأسماء العربية لا تعمل معها', 'Arabic names do not work with it'),
      B('‏`exec` تعمل في Linux فقط', '`exec` works only on Linux')
    ], B('السطر يمر بنافذة أوامر تفهم `&` و`|` و`;`.', 'The line goes through a command window, which understands `&`, `|` and `;`.')),
    Q(B('كتب البرنامج الآخر سطراً في `stderr`، ورقمه صفر. ماذا حدث؟', 'The other program wrote a line to `stderr`, and its number is zero. What happened?'), [
      B('نجح، وقال شيئاً', 'it worked, and said something'),
      B('فشل، والرقم خاطئ', 'it failed, and the number is wrong'),
      B('توقف في وسط العمل', 'it stopped in the middle'),
      B('لا يمكن أن نعرف', 'there is no way to know')
    ], B('التقدم والتحذير يُكتبان هناك. والحكم للرقم.', 'Progress and warnings are written there. And the number is the judge.')),
    Q(B('قرأت ملفاً كبيراً سطراً سطراً، والذاكرة ما زالت تمتلئ. لماذا؟', 'You read a large file line by line, and the memory still fills up. Why?'), [
      B('أضع كل سطر في قائمة', 'I put each line into a list'),
      B('الملف بترميز UTF-8', 'the file is in UTF-8'),
      B('‏`for await` تحفظ الأسطر', '`for await` keeps the lines'),
      B('الأسطر قصيرة جداً', 'the lines are very short')
    ], B('احتفظ بما لا يكبر مع الملف: مجموع، وعدد، وأكبر عشرة.', 'Keep what does not grow with the file: a sum, a count, the ten largest.')),
    Q(B('‏`run("npm", ["--version"])` تعطي `ENOENT` في Windows. لماذا؟', 'On Windows `run("npm", ["--version"])` gives an `ENOENT`. Why?'), [
      B('‏`npm` هناك ملف أوامر', '`npm` is a file of commands there'),
      B('‏`npm` لم يُثبّت مع Node', '`npm` was not installed with Node'),
      B('‏`--version` خيار غير صحيح', '`--version` is not a right option'),
      B('الاسم يجب أن يكون `NPM`', 'the name has to be `NPM`')
    ], B('اسمه `npm.cmd`. شغّل أدوات JavaScript بـ`process.execPath`.', 'It is called `npm.cmd`. Run tools written in JavaScript with `process.execPath`.')),
    Q(B('متى تستعمل `rm(path, { recursive: true, force: true })`؟', 'When do you use `rm(path, { recursive: true, force: true })`?'), [
      B('مع مجلد صنعه برنامجي الآن', 'with a folder my program just made'),
      B('مع مسار من ملف الإعدادات', 'with a path from the settings'),
      B('مع أي مجلد اسمه `temp`', 'with any folder called `temp`'),
      B('مع مسار كتبه المستخدم', 'with a path that the user typed')
    ], B('لا سؤال ولا سلة محذوفات. إعداد فارغ يحذف المجلد الذي تقف فيه.', 'There is no question and no recycle bin. An empty setting deletes the folder you stand in.')),
    O(B('رتّب العمل في مجلد مؤقت.', 'Put in order how to work in a temp folder.'), [
      B('تصنعه بـ`mkdtemp`', 'make it with `mkdtemp`'),
      B('تعمل فيه', 'work in it'),
      B('تنقل النتيجة إلى مكانها', 'move the result to its place'),
      B('تحذفه في `finally`', 'delete it in the `finally`')
    ], B('النتيجة تخرج قبل الحذف. والحذف يحدث ولو فشل العمل.', 'The result goes out before the removal. And the removal happens even if the work failed.'))
  ]
};
