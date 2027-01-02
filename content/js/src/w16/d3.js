// JavaScript week 16, day 3 — a program that people and other programs can talk to: options with parseArgs, the two outputs, reading what is sent in, asking a person, and the number at the end.
// Checked 2027-01-02 in Node 24 on Windows 11. A question with no one to answer it ended the program with exit code 13 that day.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج يُكلَّم ويُسمع', 'A program you can talk to'),
  goal: B('تصنع أداة لها خيارات واضحة، تعطي نتيجتها لإنسان أو لبرنامج آخر، وتسأل قبل ما لا يعود، وتقول في آخرها هل نجحت.',
        'You make a tool with clear options that gives its result to a person or to another program, asks before what cannot be undone, and says at the end whether it worked.'),
  learn: [
    L(B('الأمر له خيارات، والخطأ فيها يُقال', 'A command has options, and a mistake in them is told'),
      B('كتبت من قبل `process.argv[2]`. هذا يكفي لقيمة واحدة. ثم تحتاج إلى شهر، وإلى ملف، وإلى «جرّب ولا ترسل»، وتنسى أيها الثاني وأيها الثالث. الأداة `parseArgs` موجودة في Node:\n\n```js\nimport { parseArgs } from "node:util";\n\nconst { values, positionals } = parseArgs({\n  allowPositionals: true,\n  options: {\n    month:     { type: "string", short: "m", default: "2026-12" },\n    "dry-run": { type: "boolean", default: false },\n    help:      { type: "boolean", short: "h" }\n  }\n});\n```\n\n```bash\nnode report.mjs orders.csv --month 2027-01 --dry-run\nnode report.mjs orders.csv -m 2027-01\nnode report.mjs orders.csv --month=2027-01\n```\n\n‏`values` فيها الخيارات بأسمائها، و`positionals` ما جاء بلا اسم، وهو هنا `orders.csv`. **والترتيب لا يهم.**\n\n**وأفضل ما فيها أنها ترفض ما لا تعرفه:**\n\n```text\n--mnoth 2027-01        Unknown option \'--mnoth\'\n--month                Option \'-m, --month <value>\' argument missing\n--dry-run=yes          Option \'--dry-run\' does not take an argument\n```\n\nكان البرنامج القديم يتجاهل `--dry-rum` بصمت، **فيرسل حقاً.** خيار مكتوب خطأ يجب أن يوقف البرنامج دائماً.\n\n**وهي لا تفحص المعنى.** ‏`--month banana` تمر. كل قيمة نص، فحوّلها وافحصها أنت، كما فعلت بالإعدادات في الأسبوع 15.\n\n**خيار أم إعداد؟** ما يتغير في كل تشغيل خيار: الشهر، والتجربة. وما يتغير من جهاز إلى جهاز إعداد في `.env`. **والمفتاح السري ليس خياراً أبداً:** الأوامر تُحفظ في تاريخ النافذة، ويراها غيرك في قائمة البرامج.',
        'You wrote `process.argv[2]` before. That is enough for one value. Then you need a month, and a file, and “try it and send nothing”, and you forget which is second and which is third. The tool `parseArgs` is in Node:\n\n```js\nimport { parseArgs } from "node:util";\n\nconst { values, positionals } = parseArgs({\n  allowPositionals: true,\n  options: {\n    month:     { type: "string", short: "m", default: "2026-12" },\n    "dry-run": { type: "boolean", default: false },\n    help:      { type: "boolean", short: "h" }\n  }\n});\n```\n\n```bash\nnode report.mjs orders.csv --month 2027-01 --dry-run\nnode report.mjs orders.csv -m 2027-01\nnode report.mjs orders.csv --month=2027-01\n```\n\n`values` has the options by their names, and `positionals` what came without a name, here `orders.csv`. **And the order does not matter.**\n\n**And the best of it is that it refuses what it does not know:**\n\n```text\n--mnoth 2027-01        Unknown option \'--mnoth\'\n--month                Option \'-m, --month <value>\' argument missing\n--dry-run=yes          Option \'--dry-run\' does not take an argument\n```\n\nThe old program left out a `--dry-rum` in silence, **and sent for real.** An option with a typing mistake must always stop the program.\n\n**And it does not check the meaning.** `--month banana` gets through. Each value is a text, so turn it and check it yourself, as you did with the settings in week 15.\n\n**An option, or a setting?** What changes with each run is an option: the month, the trial. What changes from computer to computer is a setting in `.env`. **And a secret key is never an option:** commands are kept in the history of the window, and others can see them in the list of programs.'),
      `import { parseArgs } from "node:util";

const options = {
  month: { type: "string", short: "m", default: "2026-12" },
  "dry-run": { type: "boolean", default: false }
};

function read(args) {
  const { values, positionals } = parseArgs({ args, options, allowPositionals: true });
  const [year, month] = values.month.split("-").map(Number);
  if (!(values.month.length === 7 && year > 2000 && month >= 1 && month <= 12)) throw new Error(\`--month must look like 2027-01, and not \${values.month}\`);
  return { files: positionals, month: values.month, dryRun: values["dry-run"] };
}

for (const line of ["orders.csv --month 2027-01 --dry-run", "-m 2027-01 a.csv b.csv", "orders.csv", "orders.csv --dry-rum", "orders.csv --month", "--month 2027-13"]) {
  try { console.log(line, "->", JSON.stringify(read(line.split(" ")))); }
  catch (error) { console.log(line, "-> STOP:", error.message); }
}`,
      B('كتبت `if (process.argv.includes("--dry-run"))`. ثم كتب عمر `--dryrun`، بلا شرطة في الوسط. أُرسلت 300 رسالة في «تجربة».', 'You wrote `if (process.argv.includes("--dry-run"))`. Then Omar typed `--dryrun`, without the middle hyphen. 300 messages were sent in a “trial”.'), { node: 1 }),
    L(B('فمان: واحد للنتيجة وواحد للكلام', 'Two mouths: one for the result, and one for talk'),
      B('للبرنامج مخرجان، وعلى الشاشة يبدوان واحداً:\n\n| المخرج | كيف تكتب فيه | ماذا يُكتب فيه |\n| --- | --- | --- |\n| `stdout` | `console.log` | **النتيجة**، وهي فقط |\n| `stderr` | `console.error` | كل كلام آخر: «أقرأ الملف…»، والتحذير، والخطأ |\n\nالفرق يظهر حين يأخذ أحد النتيجة. العلامة `>` تحفظ `stdout` في ملف، والعلامة `|` تعطيه لبرنامج آخر:\n\n```bash\nnode report.mjs --json > report.json\nnode report.mjs --json | node send.mjs\n```\n\nإن كتبت «أقرأ الملف…» بـ`console.log` صار أول سطر في `report.json`، **ولم يعد JSON.** وبـ`console.error` يراه الإنسان على الشاشة، والملف نظيف.\n\n**وشكلان للنتيجة:** للناس جدول مرتب، وللبرامج `--json`. لا تجعل برنامجاً آخر يقرأ جدولك: يوم تضيف عموداً ينكسر.\n\n**وهل أمامي إنسان؟** ‏`process.stdout.isTTY` صحيحة إن كان المخرج شاشة. في غير ذلك هي `undefined`. استعملها لما هو للعين فقط: الألوان، وشريط التقدم. وإلا امتلأ ملف السجل برموز غريبة.\n\n```js\nconst progress = text => { if (process.stderr.isTTY) process.stderr.write(`\\r${text}`); };\n```\n\n‏`\\r` تعود إلى أول السطر، فيُكتب الرقم فوق الذي قبله. و`write` لا تضيف سطراً جديداً.',
        'A program has two outputs, and on the screen they look like one:\n\n| The output | How you write to it | What goes into it |\n| --- | --- | --- |\n| `stdout` | `console.log` | **the result**, and only that |\n| `stderr` | `console.error` | all other talk: “reading the file…”, a warning, an error |\n\nThe difference shows when somebody takes the result. The sign `>` keeps `stdout` in a file, and the sign `|` gives it to another program:\n\n```bash\nnode report.mjs --json > report.json\nnode report.mjs --json | node send.mjs\n```\n\nIf you wrote “reading the file…” with `console.log`, it is the first line of `report.json`, **and that is no JSON any more.** With `console.error` a person sees it on the screen, and the file is clean.\n\n**And there are two shapes of a result:** a tidy table for people, and `--json` for programs. Do not let another program read your table: on the day you add a column, it breaks.\n\n**And is there a person in front of me?** `process.stdout.isTTY` is true if the output is a screen. Otherwise it is `undefined`. Use it for what is only for the eye: colours, and a progress line. Otherwise the log file fills up with strange signs.\n\n```js\nconst progress = text => { if (process.stderr.isTTY) process.stderr.write(`\\r${text}`); };\n```\n\n`\\r` goes back to the start of the line, so the number is written over the one before. And `write` adds no new line.'),
      `import { spawnSync } from "node:child_process";

// the same small program twice: once it talks into the result, and once it does not
const program = say => \`
  \${say}("reading orders.csv ...");
  console.log(JSON.stringify({ paid: 8, sum: 1264 }));
\`;

for (const say of ["console.log", "console.error"]) {
  const { stdout, stderr } = spawnSync(process.execPath, ["-e", program(say)], { encoding: "utf8" });      // we are the one who takes the result
  let result;
  try { result = \`\${JSON.parse(stdout).sum} SAR\`; } catch (error) { result = error.message; }
  console.log(\`\${say}\\n   stdout: \${JSON.stringify(stdout)}\\n   stderr: \${JSON.stringify(stderr)}\\n   the next program gets: \${result}\`);
}`,
      B('أضفت `console.log("here")` لتبحث عن خطأ، ونسيته. في الليل قرأ البرنامج التالي `here` مكان JSON، وتوقف كل شيء بعده.', 'You added a `console.log("here")` to look for a fault, and forgot it. At night the next program read `here` in place of JSON, and all that came after it stopped.'), { node: 1 }),
    L(B('اقرأ ما يُصبّ فيك', 'Read what is poured in'),
      B('كما يعطي `|` نتيجتك لغيرك، يعطيك نتيجة غيرك. تصل من مدخل ثالث اسمه `stdin`:\n\n```bash\nnode export.mjs | node report.mjs\n```\n\n```js\nimport { createInterface } from "node:readline";\n\nfor await (const line of createInterface({ input: process.stdin })) {\n  total += Number(line.split(",")[4]);\n}\n```\n\nالحلقة `for await` من الأسبوع 13: كل دورة تنتظر السطر التالي. والأسطر تأتيك نظيفة، بلا `\\n` وبلا `\\r`.\n\n**لا تقرأ `stdin` قطعة قطعة بيدك.** الشبكة والقرص يقطعان حيث يريدان: قد تصلك `1001,Re` ثم `em,2\\n`. لهذا `createInterface` تجمع حتى نهاية السطر.\n\n**عادة جيدة: ملف أو `-`.** اسم الملف في الأمر، والشرطة وحدها تعني «من `stdin`»:\n\n```js\nimport { createReadStream } from "node:fs";\n\nconst input = name === "-" ? process.stdin : createReadStream(name);\n```\n\n**وفخ يبدو كأنه عطل:** كتبت `node report.mjs` بلا شيء يُصبّ فيه. البرنامج ينتظر كلامك من لوحة المفاتيح، والشاشة صامتة. اسأل أولاً:\n\n```js\nif (name === undefined && process.stdin.isTTY) {\n  console.error("Which file? For example: node report.mjs orders.csv");\n  process.exit(2);\n}\n```\n\n(لإنهاء الإدخال بيدك: ‏`Ctrl+Z` ثم Enter في Windows، و`Ctrl+D` في غيره.)',
        'As `|` gives your result to others, it gives you the result of others. It comes in through a third door, called `stdin`:\n\n```bash\nnode export.mjs | node report.mjs\n```\n\n```js\nimport { createInterface } from "node:readline";\n\nfor await (const line of createInterface({ input: process.stdin })) {\n  total += Number(line.split(",")[4]);\n}\n```\n\nThe loop `for await` is from week 13: each round waits for the next line. And the lines come clean, without a `\\n` or a `\\r`.\n\n**Do not read `stdin` piece by piece yourself.** The network and the disk cut where they like: you may get `1001,Re` and then `em,2\\n`. That is why `createInterface` collects until the end of the line.\n\n**A good habit: a file, or a `-`.** The name of the file is in the command, and a hyphen alone means “from `stdin`”:\n\n```js\nimport { createReadStream } from "node:fs";\n\nconst input = name === "-" ? process.stdin : createReadStream(name);\n```\n\n**And a trap that looks like a fault:** you typed `node report.mjs`, with nothing poured in. The program waits for you to type, and the screen is silent. Ask first:\n\n```js\nif (name === undefined && process.stdin.isTTY) {\n  console.error("Which file? For example: node report.mjs orders.csv");\n  process.exit(2);\n}\n```\n\n(To end the input by hand: `Ctrl+Z` and then Enter on Windows, and `Ctrl+D` elsewhere.)'),
      `import { createInterface } from "node:readline";

// the example is given the lines of a CSV file on stdin
let count = 0, sum = 0, first = true;
for await (const line of createInterface({ input: process.stdin })) {
  if (first) { first = false; continue; }                    // the headings
  if (line === "") continue;
  const [id, name, bags, price] = line.split(",");
  count += 1;
  sum += Number(bags) * Number(price);
}
console.log(\`\${count} orders, \${sum.toFixed(2)} SAR\`);
console.log("was there a person at the keyboard?", Boolean(process.stdin.isTTY));`,
      B('‏`process.stdin.on("data", piece => JSON.parse(piece))`. يعمل مع ملف صغير دائماً، ويفشل مع الكبير أحياناً: القطعة الأولى نصف JSON.', '`process.stdin.on("data", piece => JSON.parse(piece))`. It always works with a small file, and sometimes fails with a large one: the first piece is half a JSON.'), { node: 1, stdin: 'id,name,bags,price\r\n1001,Reem,2,92\r\n1002,Abu Ali,1,110\r\n\r\n1003,Maha,3,100' }),
    L(B('اسأل قبل ما لا يعود', 'Ask before what cannot be undone'),
      B('برنامج سيحذف ثلاثين ملفاً، أو يرسل ثلاثمئة رسالة. سؤال واحد قبل ذلك يستحق:\n\n```js\nimport { createInterface } from "node:readline/promises";\n\nasync function confirm(question) {\n  const lines = createInterface({ input: process.stdin, output: process.stderr });\n  const answer = await lines.question(`${question} (yes/no) `);\n  lines.close();\n  return answer.trim().toLowerCase() === "yes";\n}\n\nif (!await confirm("Delete 30 files from in/done?")) { console.error("Nothing was deleted."); process.exit(0); }\n```\n\n**أربع قواعد للسؤال:**\n\n- **اذكر الرقم والمكان.** «هل أنت متأكد؟» لا يقرؤه أحد. و«أحذف 30 ملفاً من in/done؟» يوقف من ظن أنها ثلاثة.\n- **الجواب الافتراضي لا.** من يضغط Enter دون أن يقرأ لم يوافق.\n- **السؤال في `stderr`،** فلا يدخل في النتيجة.\n- **أغلق بـ`close()`،** وإلا بقي البرنامج ينتظر ولم ينته.\n\n**وفي الليل لا يوجد من يجيب.** جرّبنا: البرنامج يسأل، ولا أحد عند `stdin`، فانتهى في الحال **برقم 13** ورسالة غريبة عن `top-level await`. لذلك:\n\n```js\nasync function mayI(question, yes) {\n  if (yes) return true;                                  // the option --yes: decided beforehand\n  if (!process.stdin.isTTY) throw new Error("There is nobody to ask. Use --yes if you are sure.");\n  return confirm(question);\n}\n```\n\n**وأفضل من السؤال: `--dry-run`.** يعمل كل شيء إلا الفعل نفسه، ويكتب ما كان سيفعله. سؤال نعم ولا يقول كم. والتجربة تريك أيها.',
        'A program is about to delete thirty files, or to send three hundred messages. One question before that is worth it:\n\n```js\nimport { createInterface } from "node:readline/promises";\n\nasync function confirm(question) {\n  const lines = createInterface({ input: process.stdin, output: process.stderr });\n  const answer = await lines.question(`${question} (yes/no) `);\n  lines.close();\n  return answer.trim().toLowerCase() === "yes";\n}\n\nif (!await confirm("Delete 30 files from in/done?")) { console.error("Nothing was deleted."); process.exit(0); }\n```\n\n**Four rules for a question:**\n\n- **Name the number and the place.** Nobody reads “Are you sure?”. And “Delete 30 files from in/done?” stops the one who thought there were three.\n- **The answer is no unless they say yes.** Who presses Enter without reading has not agreed.\n- **The question goes to `stderr`,** so it does not get into the result.\n- **Close it with `close()`.** Otherwise the program waits on and never ends.\n\n**And at night there is nobody to answer.** We tried it: the program asked, there was nobody at `stdin`, and it ended at once **with the number 13** and a strange message about `top-level await`. So:\n\n```js\nasync function mayI(question, yes) {\n  if (yes) return true;                                  // the option --yes: decided beforehand\n  if (!process.stdin.isTTY) throw new Error("There is nobody to ask. Use --yes if you are sure.");\n  return confirm(question);\n}\n```\n\n**And better than a question is `--dry-run`.** It does everything but the deed itself, and writes what it would have done. A question with yes and no says how many. A trial shows you which.'),
      `import { createInterface } from "node:readline/promises";

async function confirm(question) {
  const lines = createInterface({ input: process.stdin, output: process.stderr });
  const answer = await lines.question(\`\${question} (yes/no) \`);
  lines.close();
  return answer.trim().toLowerCase() === "yes";
}

const files = ["day-1.csv", "day-2.csv", "day-3.csv"];
const dryRun = process.argv.includes("--dry-run");

for (const name of files) if (dryRun) console.log("would delete", name);
if (!dryRun) console.log(await confirm(\`Delete \${files.length} files from in/done?\`) ? "deleted" : "nothing was deleted");`,
      B('كتبت `if (answer !== "no") deleteAll();`. ضغط سامي Enter ليرى ماذا سيحدث. وحدث.', 'You wrote `if (answer !== "no") deleteAll();`. Sami pressed Enter to see what would happen. And it happened.'), { node: 1, stdin: 'yes\n' }),
    L(B('الرقم الأخير، والجملة الأخيرة', 'The last number, and the last sentence'),
      B('في الأسبوع الثامن قلت للجهاز إنك فشلت، برقم الخروج. الآن لهذا الرقم قراء كثيرون: المجدول، و`npm`، و`&&` في الأمر:\n\n```bash\nnode fetch.mjs && node report.mjs && node send.mjs\n```\n\n‏`&&` لا تكمل إلا بعد صفر. فلو انتهى `fetch.mjs` بصفر بعد أن فشل أُرسل تقرير بأرقام أمس.\n\n**ثلاثة أرقام تكفي أغلب البرامج:**\n\n| الرقم | المعنى | متى |\n| --- | --- | --- |\n| `0` | تم | كل ما طُلب حدث، **أو لم يكن هناك ما يُفعل** |\n| `1` | لم يتم | خطأ في العمل، أو فشل بعضه |\n| `2` | الأمر نفسه خاطئ | خيار غير معروف، أو ملف لم يُذكر |\n\n**وكيف تنتهي:**\n\n```js\nprocess.exitCode = 1;       // the program ends by itself when all work is done, with this number\nprocess.exit(1);            // it ends NOW: what is still being written may be lost\n```\n\nالأولى هي العادة. والثانية حين لا يوجد ما يُنتظر، مثل خيار خاطئ في أول سطر. وفي الوثائق تحذير صريح: الكتابة في أنبوب قد لا تكون قد انتهت عند `exit()`.\n\n**والجملة الأخيرة أهم سطر في البرنامج كله.** من يفتح السجل بعد شهر يقرؤها وحدها:\n\n```text\ndone                                                       (done what?)\n296 sent, 3 refused, 1 waiting: 300 orders, 41 s           (this one tells it all)\n```\n\n**الأرقام تجمع إلى ما بدأت به.** إن لم تجمع فأنت تعرف الآن، وليس حين يشتكي عميل.',
        'In week eight you told the computer that you failed, with the exit code. Now this number has many readers: the scheduler, `npm`, and the `&&` in a command:\n\n```bash\nnode fetch.mjs && node report.mjs && node send.mjs\n```\n\n`&&` goes on only after a zero. If `fetch.mjs` ends with a zero after it failed, a report is sent with the numbers of yesterday.\n\n**Three numbers are enough for most programs:**\n\n| The number | What it means | When |\n| --- | --- | --- |\n| `0` | done | all that was asked happened, **or there was nothing to do** |\n| `1` | not done | an error in the work, or a part of it failed |\n| `2` | the command itself is wrong | an unknown option, or no file was named |\n\n**And how you end:**\n\n```js\nprocess.exitCode = 1;       // the program ends by itself when all work is done, with this number\nprocess.exit(1);            // it ends NOW: what is still being written may be lost\n```\n\nThe first is the habit. The second is for when there is nothing to wait for, such as a wrong option in the first line. The documentation warns plainly: writing into a pipe may not be finished at an `exit()`.\n\n**And the last sentence is the most important line of the whole program.** Whoever opens the log a month later reads only that:\n\n```text\ndone                                                       (done what?)\n296 sent, 3 refused, 1 waiting: 300 orders, 41 s           (this one tells it all)\n```\n\n**The numbers add up to what you began with.** If they do not, you know it now, and not when a customer complains.'),
      `// the end of a program that sends: one line for people, one number for the computer
function finish(results, seconds) {
  const counts = { sent: 0, refused: 0, waiting: 0 };
  for (const { state } of results) counts[state] += 1;
  const line = \`\${Object.entries(counts).map(([name, n]) => \`\${n} \${name}\`).join(", ")}: \${results.length} orders, \${seconds} s\`;
  return { line, code: counts.refused + counts.waiting > 0 ? 1 : 0 };
}

const many = (state, n) => Array.from({ length: n }, () => ({ state }));
console.log(finish([...many("sent", 296), ...many("refused", 3), ...many("waiting", 1)], 41));
console.log(finish(many("sent", 12), 2));
console.log(finish([], 0));                          // nothing to do today: that is no failure`,
      B('أمسك `catch` الخطأ وطبعه، وانتهى البرنامج بصفر. قال المجدول «نجح» تسعة أيام، ولم يُحفظ شيء.', 'The `catch` took the error and printed it, and the program ended with a zero. For nine days the scheduler said “success”, and nothing was saved.'), { run: 'js' })
  ],
  practice: [
    P('أضف `parseArgs` إلى برنامج قديم عندك، مع `--month` و`--help`.', 'Add `parseArgs` to an old program of yours, with `--month` and `--help`.', 'جرّب `--mnoth`. يجب أن يتوقف ويقول اسم الخيار.', 'Try `--mnoth`. It has to stop and name the option.'),
    P('شغّل برنامجاً مع `> out.txt`، واطبع فيه سطراً بـ`console.log` وسطراً بـ`console.error`.', 'Run a program with `> out.txt`, and print one line with `console.log` and one with `console.error`.', 'سطر في الملف، وسطر على الشاشة.', 'One line is in the file, and one on the screen.'),
    P('شغّل مثال الدرس الثالث عندك هكذا: ‏`Get-Content orders.csv | node sum.mjs`، أو `cat orders.csv | node sum.mjs`.', 'Run the example of lesson three at your place: `Get-Content orders.csv | node sum.mjs`, or `cat orders.csv | node sum.mjs`.', 'المجموع نفسه. ثم شغّله بلا أنبوب، وأنهه بـ`Ctrl+C`.', 'The same sum. Then run it without a pipe, and end it with `Ctrl+C`.'),
    P('شغّل مثال السؤال، واضغط Enter بلا كتابة. ثم شغّله مع `--dry-run`.', 'Run the example with the question, and press Enter without typing. Then run it with `--dry-run`.', '‏`nothing was deleted`، ثم الأسماء الثلاثة بلا سؤال.', '`nothing was deleted`, and then the three names without a question.'),
    P('بعد أي برنامج اطبع رقم الخروج: ‏`$LASTEXITCODE` في PowerShell، و`echo $?` في غيرها.', 'After any program, print the exit code: `$LASTEXITCODE` in PowerShell, and `echo $?` elsewhere.', 'صفر بعد نجاح. جرّب ملفاً غير موجود: هل الرقم غير صفر؟', 'A zero after a success. Try a file that is not there: is the number something else?'),
    P('اقرأ آخر سطر يكتبه كل برنامج من برامجك، كأنك تراه بعد شهر.', 'Read the last line that each of your programs writes, as if you saw it a month later.', 'هل تعرف كم، وماذا، وهل نجح؟ إن لم تعرف فأعد كتابته.', 'Do you know how many, what, and whether it worked? If not, write it again.')
  ],
  drills: [
    D(B('اكتب `readArgs(args, spec)` صغيرة. ‏`spec` مثل `{ month: "text", "dry-run": "flag" }`. أعد `{ values, files }`. الخيار من نوع `text` يأخذ الكلمة التالية، و`flag` تصير `true`. ارمِ `unknown option --x` لخيار ليس في `spec`، و`--month needs a value` إن لم تأت بعده قيمة أو جاء خيار آخر.', 'Write a small `readArgs(args, spec)`. `spec` is like `{ month: "text", "dry-run": "flag" }`. Return `{ values, files }`. An option of the kind `text` takes the next word, and a `flag` becomes `true`. Throw `unknown option --x` for one that is not in `spec`, and `--month needs a value` if no value follows, or another option does.'),
      `function readArgs(args, spec) {
  const values = {}, files = [];

  return { values, files };
}`,
      { test: `const spec = { month: "text", "dry-run": "flag" };
expect(readArgs(["a.csv", "--month", "2027-01", "--dry-run", "b.csv"], spec), { values: { month: "2027-01", "dry-run": true }, files: ["a.csv", "b.csv"] }, "all together");
expect(readArgs([], spec), { values: {}, files: [] }, "nothing");
const why = args => { try { readArgs(args, spec); return "no error"; } catch (error) { return error.message; } };
expect(why(["--dry-rum"]), "unknown option --dry-rum", "a typing mistake");
expect([why(["--month"]), why(["--month", "--dry-run"])], ["--month needs a value", "--month needs a value"], "no value");
expect(why(["--toString"]), "unknown option --toString", "a word that every object knows");` },
      [B('‏`for (let i = 0; i < args.length; i += 1)`: تحتاج إلى أن تقفز كلمة.', '`for (let i = 0; i < args.length; i += 1)`: you need to jump over a word.'), B('اسم بلا `--` هو ملف: `args[i].startsWith("--")`.', 'A name without `--` is a file: `args[i].startsWith("--")`.'), B('‏`Object.hasOwn(spec, name)` لا تنخدع بـ`toString`.', '`Object.hasOwn(spec, name)` is not fooled by `toString`.')],
      `function readArgs(args, spec) {
  const values = {}, files = [];
  for (let i = 0; i < args.length; i += 1) {
    if (!args[i].startsWith("--")) { files.push(args[i]); continue; }
    const name = args[i].slice(2);
    if (!Object.hasOwn(spec, name)) throw new Error(\`unknown option --\${name}\`);
    if (spec[name] === "flag") { values[name] = true; continue; }
    const value = args[i + 1];
    if (value === undefined || value.startsWith("--")) throw new Error(\`--\${name} needs a value\`);
    values[name] = value;
    i += 1;
  }
  return { values, files };
}`),
    D(B('اكتب `helpText(name, options)`: السطر الأول `Usage: node report.mjs [options]`، ثم سطر لكل خيار: مسافتان، ثم `--month`، ثم الشرح. والشروح كلها تبدأ من العمود نفسه، بعد أطول خيار بمسافتين.', 'Write `helpText(name, options)`: the first line is `Usage: node report.mjs [options]`, and then a line for each option: two spaces, then `--month`, then what it is. All explanations begin in the same column, two spaces after the longest option.'),
      `function helpText(name, options) {
  return \`Usage: node \${name} [options]\`;
}`,
      { test: `expect(helpText("report.mjs", { month: "such as 2027-01", "dry-run": "send nothing", help: "this text" }),
  "Usage: node report.mjs [options]\\n  --month    such as 2027-01\\n  --dry-run  send nothing\\n  --help     this text", "three options");
expect(helpText("a.mjs", { x: "one" }), "Usage: node a.mjs [options]\\n  --x  one", "one option");` },
      [B('‏`Math.max(...Object.keys(options).map(key => key.length))`.', '`Math.max(...Object.keys(options).map(key => key.length))`.'), B('‏`key.padEnd(width)` تكمل بمسافات.', '`key.padEnd(width)` fills up with spaces.')],
      `function helpText(name, options) {
  const width = Math.max(...Object.keys(options).map(key => key.length));
  const lines = Object.entries(options).map(([key, what]) => \`  --\${key.padEnd(width)}  \${what}\`);
  return [\`Usage: node \${name} [options]\`, ...lines].join("\\n");
}`),
    D(B('القطع تصل مقطوعة في أي مكان. اكتب `lineReader()`: تعيد `{ push, end }`. ‏`push(piece)` تعيد قائمة الأسطر التي اكتملت، بلا `\\n` ولا `\\r`. و`end()` تعيد ما بقي كقائمة، أو قائمة فارغة إن لم يبق شيء.', 'The pieces come cut at any place. Write `lineReader()`: it returns `{ push, end }`. `push(piece)` returns a list of the lines that are complete now, without `\\n` or `\\r`. And `end()` returns what is left as a list, or an empty list if nothing is.'),
      `function lineReader() {
  return {
    push: piece => piece.split("\\n"),
    end: () => []
  };
}`,
      { test: `const r = lineReader();
expect([r.push("1001,Re"), r.push("em\\n1002,"), r.push("Maha\\r\\n\\r\\n1003"), r.end()], [[], ["1001,Reem"], ["1002,Maha", ""], ["1003"]], "cut in the middle of a name");
const s = lineReader();
expect([s.push("a\\r"), s.push("\\nb\\n"), s.end()], [[], ["a", "b"], []], "cut between \\\\r and \\\\n");
expect(lineReader().end(), [], "nothing at all");` },
      [B('احتفظ بما لم يكتمل: `let rest = "";`.', 'Keep what is not complete: `let rest = "";`.'), B('‏`const parts = (rest + piece).split("\\\\n"); rest = parts.pop();`.', '`const parts = (rest + piece).split("\\\\n"); rest = parts.pop();`.'), B('احذف `\\\\r` من آخر السطر المكتمل فقط.', 'Take a `\\\\r` off the end of complete lines only.')],
      `function lineReader() {
  let rest = "";
  const clean = line => line.endsWith("\\r") ? line.slice(0, -1) : line;
  return {
    push(piece) {
      const parts = (rest + piece).split("\\n");
      rest = parts.pop();
      return parts.map(clean);
    },
    end() {
      const last = rest;
      rest = "";
      return last === "" ? [] : [clean(last)];
    }
  };
}`),
    D(B('اكتب `mayI(question, { yes, person, ask })`. إن كانت `yes` صحيحة فأعد `true` بلا سؤال. وإن لم يوجد إنسان (`person` خاطئة) فارمِ `nobody to ask: use --yes`. وإلا فاسأل بـ`await ask(question + " (yes/no) ")`، والموافقة كلمة `yes` وحدها، بأي حجم للحروف وبمسافات حولها.', 'Write `mayI(question, { yes, person, ask })`. If `yes` is true, return `true` without a question. If there is nobody (`person` is false), throw `nobody to ask: use --yes`. Otherwise ask with `await ask(question + " (yes/no) ")`, and only the word `yes` agrees, in capitals or not, and with spaces around it.'),
      `async function mayI(question, { yes, person, ask }) {
  return await ask(question) !== "no";
}`,
      { test: `const asked = [], ask = answer => async text => { asked.push(text); return answer; };
const answers = []; for (const a of ["yes", " YES ", "", "y", "no", "yes please"]) answers.push(await mayI("Delete 3 files?", { yes: false, person: true, ask: ask(a) }));
expect(answers, [true, true, false, false, false, false], "six answers");
expect(asked[0], "Delete 3 files? (yes/no) ", "the question");
asked.length = 0;
expect([await mayI("x", { yes: true, person: false, ask: ask("no") }), asked.length], [true, 0], "with --yes");
let message = ""; try { await mayI("x", { yes: false, person: false, ask: ask("yes") }); } catch (error) { message = error.message; }
expect([message, asked.length], ["nobody to ask: use --yes", 0], "at night");` },
      [B('ثلاثة أسطر، بالترتيب: `yes`، ثم `person`، ثم السؤال.', 'Three lines, in this order: `yes`, then `person`, then the question.'), B('‏`(await ask(…)).trim().toLowerCase() === "yes"`.', '`(await ask(…)).trim().toLowerCase() === "yes"`.')],
      `async function mayI(question, { yes, person, ask }) {
  if (yes) return true;
  if (!person) throw new Error("nobody to ask: use --yes");
  return (await ask(\`\${question} (yes/no) \`)).trim().toLowerCase() === "yes";
}`),
    D(B('اكتب `finish(total, counts)`: تعيد `{ line, code }`. ‏`counts` مثل `{ sent: 8, failed: 1, skipped: 0 }`. السطر: `8 sent, 1 failed: 9 orders`، بلا ما عدده صفر. والرقم 1 إن كان `failed` أكبر من صفر. وإن لم تجمع الأعداد إلى `total` فأضف في الآخر `, 2 LOST` والرقم 1. وإن كان `total` صفراً: ‏`nothing to do` و0.', 'Write `finish(total, counts)`: it returns `{ line, code }`. `counts` is like `{ sent: 8, failed: 1, skipped: 0 }`. The line is `8 sent, 1 failed: 9 orders`, without those that are zero. The code is 1 if `failed` is more than zero. If the numbers do not add up to `total`, put `, 2 LOST` at the end, and the code is 1. If `total` is zero: `nothing to do` and 0.'),
      `function finish(total, counts) {
  return { line: "done", code: 0 };
}`,
      { test: `expect(finish(9, { sent: 8, failed: 1, skipped: 0 }), { line: "8 sent, 1 failed: 9 orders", code: 1 }, "one failed");
expect(finish(5, { sent: 3, failed: 0, skipped: 2 }), { line: "3 sent, 2 skipped: 5 orders", code: 0 }, "all is well");
expect(finish(10, { sent: 8, failed: 0, skipped: 0 }), { line: "8 sent: 10 orders, 2 LOST", code: 1 }, "two are missing");
expect(finish(0, { sent: 0, failed: 0, skipped: 0 }), { line: "nothing to do", code: 0 }, "an empty day");` },
      [B('‏`Object.entries(counts).filter(([, n]) => n > 0)`.', '`Object.entries(counts).filter(([, n]) => n > 0)`.'), B('‏`const lost = total - sum;` حيث `sum` مجموع القيم.', '`const lost = total - sum;`, where `sum` is the sum of the values.')],
      `function finish(total, counts) {
  if (total === 0) return { line: "nothing to do", code: 0 };
  const lost = total - Object.values(counts).reduce((sum, n) => sum + n, 0);
  const parts = Object.entries(counts).filter(([, n]) => n > 0).map(([name, n]) => \`\${n} \${name}\`);
  return { line: \`\${parts.join(", ")}: \${total} orders\${lost ? \`, \${lost} LOST\` : ""}\`, code: counts.failed > 0 || lost !== 0 ? 1 : 0 };
}`)
  ],
  code: [
    C(B('هيكل أداة تُشغّل من سطر الأوامر', 'The frame of a command-line tool'), `// tool.mjs      copy this file when you begin a new tool, and fill in work()
import { parseArgs } from "node:util";

const HELP = \`Usage: node tool.mjs <file> [options]
  -m, --month    the month, such as 2027-01
      --dry-run  show what would happen, and do nothing
      --json     the result for another program
  -h, --help     this text\`;

const say = text => console.error(text);                       // talk; the result alone goes to console.log
const wrong = text => Object.assign(new Error(text), { usage: true });      // the command is wrong, and not the work

function readCommand() {
  let parsed;
  try {
    parsed = parseArgs({ allowPositionals: true, options: {
      month: { type: "string", short: "m" }, "dry-run": { type: "boolean", default: false },
      json: { type: "boolean", default: false }, help: { type: "boolean", short: "h", default: false }
    } });
  } catch (error) { throw wrong(error.message); }
  const { values, positionals } = parsed;
  if (!values.help && positionals.length !== 1) throw wrong("name one file");
  return { ...values, file: positionals[0] };
}

async function work({ file, month, "dry-run": dryRun }) {
  say(\`reading \${file} ...\`);
  return { file, month: month ?? "all", dryRun, paid: 8 };      // your work goes here
}

try {
  const command = readCommand();
  if (command.help) console.log(HELP);
  else {
    const result = await work(command);
    console.log(command.json ? JSON.stringify(result) : \`\${result.paid} paid orders in \${result.file} (\${result.month})\`);
  }
} catch (error) {
  say(error.usage ? \`\${error.message}\\n\\n\${HELP}\` : error.message);
  process.exitCode = error.usage ? 2 : 1;
}`, { node: 1, args: ['orders.csv', '-m', '2027-01'] })
  ],
  words: [
    W('stdout', 'المخرج الذي فيه النتيجة وحدها', 'the output with the result alone', 'Only the JSON goes to stdout.'),
    W('stderr', 'المخرج الذي فيه الكلام والأخطاء', 'the output for talk and errors', 'The progress goes to stderr.'),
    W('stdin', 'المدخل الذي يُصبّ فيه ما يأتي من برنامج آخر', 'the input into which another program pours its result', 'The report reads the orders from stdin.'),
    W('pipe', '‏`|`: نتيجة برنامج تدخل في الذي بعده', '`|`: the result of one program goes into the next', 'Send it through a pipe to the next program.'),
    W('positional', 'كلمة في الأمر بلا اسم، مثل اسم الملف', 'a word in a command without a name, such as the file', 'The file is a positional, and the month is an option.'),
    W('prompt', 'سطر يسأل الإنسان وينتظر جوابه', 'a line that asks a person and waits for the answer', 'The prompt says how many files it deletes.')
  ],
  read: [
    R('Node.js: util.parseArgs', 'https://nodejs.org/api/util.html#utilparseargsconfig', 'كل الأنواع والخيارات، ومعها أمثلة.', 'All kinds and options, with examples.'),
    R('Command Line Interface Guidelines', 'https://clig.dev/', 'دليل طويل وجميل عن شكل الأداة الجيدة. اقرأ `The Basics` و`Output`.', 'A long and good guide on the shape of a good tool. Read `The Basics` and `Output`.')
  ],
  challenge: B('حوّل تقرير الأسبوع 15 إلى أداة كاملة: ‏`--month` و`--top` و`--json` و`--help`، وملف أو `-`. ثم اكتب أداة ثانية صغيرة `top.mjs` تقرأ JSON من `stdin` وتطبع اسم أفضل عميل فقط. شغّلهما معاً بـ`|`. ثم أضف رسالة تقدم إلى الأولى، وتأكد أن الثانية لا تشعر بها.',
        'Make the report of week 15 into a full tool: `--month`, `--top`, `--json` and `--help`, and a file or a `-`. Then write a second small tool `top.mjs` that reads JSON from `stdin` and prints only the name of the best customer. Run them together with a `|`. Then add a progress message to the first, and make sure that the second does not notice.'),
  quiz: [
    T(B('أي دالة تكتب في `stderr`؟ أكمل: `console.____`', 'Which function writes to `stderr`? Complete: `console.____`'), ['error', 'warn', 'console.error', 'console.warn'], B('فيبقى `stdout` للنتيجة وحدها، ويستطيع برنامج آخر أن يقرأها.', 'So `stdout` is left for the result alone, and another program can read it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst parts = ("1001,Re" + "em\\n1002,Ma").split("\\n");\nconst rest = parts.pop();\nconsole.log(parts.length, rest);\n```', 'What is printed?\n\n```js\nconst parts = ("1001,Re" + "em\\n1002,Ma").split("\\n");\nconst rest = parts.pop();\nconsole.log(parts.length, rest);\n```'), ['1 1002,Ma'], B('سطر واحد اكتمل، والباقي ينتظر القطعة التالية.', 'One line is complete, and the rest waits for the next piece.'), {}),
    T(B('بأي رقم ينتهي برنامج لم يجد اليوم ما يفعله، ولم يفشل فيه شيء؟', 'With which number does a program end that found nothing to do today, and in which nothing failed?'), ['0', 'zero'], B('يوم بلا طلبات ليس فشلاً. ولو انتهى بواحد لأرسل المجدول تنبيهاً كل جمعة.', 'A day without orders is no failure. With a 1 the scheduler would send a warning each Friday.'), {}),
    Q(B('كتب عمر `--dryrun` مكان `--dry-run`. ما أفضل ما يفعله البرنامج؟', 'Omar typed `--dryrun` in place of `--dry-run`. What is the best thing for the program to do?'), [
      B('يتوقف ويذكر الخيار', 'stop, and name the option'),
      B('يكمل ويتجاهله', 'go on, and leave it out'),
      B('يكمل ويكتب تحذيراً', 'go on, and write a warning'),
      B('يخمّن ما يقصده عمر', 'guess what Omar means')
    ], B('التحذير يُقرأ بعد أن تُرسل الرسائل. ‏`parseArgs` تتوقف وحدها.', 'A warning is read after the messages were sent. `parseArgs` stops by itself.')),
    Q(B('‏`node report.mjs --json > r.json`، والملف ليس JSON سليماً. ما الأقرب؟', '`node report.mjs --json > r.json`, and the file is not sound JSON. What is most likely?'), [
      B('رسالة كُتبت بـ`console.log`', 'a message was written with `console.log`'),
      B('العلامة `>` تغيّر الحروف', 'the sign `>` changes the letters'),
      B('الاسم يجب أن يكون `.txt`', 'the name has to end with `.txt`'),
      B('‏`JSON.stringify` نسيت قوساً', '`JSON.stringify` forgot a bracket')
    ], B('كل ما في `stdout` يدخل الملف، ومنه «أقرأ الملف…».', 'All that goes to `stdout` gets into the file, and so does “reading the file…”.')),
    Q(B('أين مكان المفتاح السري؟', 'Where does a secret key belong?'), [
      B('في إعداد من البيئة', 'in a setting of the environment'),
      B('في خيار اسمه `--token`', 'in an option called `--token`'),
      B('أول كلمة بعد اسم الملف', 'in the first word after the file'),
      B('في جواب سؤال كل ليلة', 'in the answer to a question each night')
    ], B('الأوامر تُحفظ في تاريخ النافذة، وتظهر في قائمة البرامج.', 'Commands are kept in the history of the window, and show in the list of programs.')),
    Q(B('شغّلت البرنامج بلا ملف، والشاشة صامتة ولا ينتهي. ماذا يفعل؟', 'You started the program without a file. The screen is silent, and it does not end. What is it doing?'), [
      B('ينتظر كلاماً من `stdin`', 'it waits for something on `stdin`'),
      B('يبحث في كل الملفات', 'it looks through all the files'),
      B('دخل في حلقة بلا نهاية', 'it is in a loop without an end'),
      B('يثبّت حزمة تنقصه', 'it installs a missing package')
    ], B('اسأل أولاً: هل `process.stdin.isTTY` صحيحة؟ ثم اكتب كيف يُستعمل.', 'Ask first whether `process.stdin.isTTY` is true, and then write how the tool is used.')),
    Q(B('برنامج يسأل «نعم أم لا؟»، والمجدول سيشغّله في الليل. ماذا تضيف؟', 'A program asks “yes or no?”, and the scheduler is going to run it at night. What do you add?'), [
      B('خيار `--yes`، وخطأ بدونه', 'an option `--yes`, and an error without it'),
      B('انتظاراً أطول حتى يأتي أحد', 'a longer wait, until somebody comes'),
      B('جواباً افتراضياً هو «نعم»', 'a default answer, which is yes'),
      B('صوتاً عند ظهور السؤال', 'a sound when the question comes')
    ], B('القرار يُتخذ قبل الليل، وبكلمة صريحة في الأمر نفسه.', 'The decision is made before the night, and with a clear word in the command itself.')),
    O(B('رتّب عمل أداة جيدة.', 'Put in order what a good tool does.'), [
      B('تقرأ الخيارات وتفحصها', 'it reads the options and checks them'),
      B('تقرأ المدخل', 'it reads the input'),
      B('تسأل قبل ما لا يعود', 'it asks before what cannot be undone'),
      B('تعمل', 'it does the work'),
      B('تكتب النتيجة والرقم الأخير', 'it writes the result and the last number')
    ], B('خيار خاطئ يوقفها قبل أن تقرأ شيئاً. والسؤال يأتي حين تعرف العدد.', 'A wrong option stops it before it reads anything. And the question comes when it knows the number.'))
  ]
};
