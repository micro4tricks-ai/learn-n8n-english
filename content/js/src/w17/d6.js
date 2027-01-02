// JavaScript week 17, day 6 — review, the project (a folder in which the files of the branches find their places by themselves) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11: the solution gets 24 of 24, a folder with only the given files gets 0, and each of 83 single mistakes put in on purpose gets less than 24.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع: مجلد يرتب نفسه', 'Review, and the project: a folder that tidies itself'),
  goal: B('تجمع الأسبوع كله في أداة واحدة: تقرأ الملفات وتضعها في مكانها، ويمكن التراجع عنها، وتعمل في الليل، وتخبرك حين تسكت.',
        'You bring the whole week together in one tool: it reads files and puts them in their place, it can be taken back, it works at night, and it tells you when it has gone silent.'),
  review: [
    B('لكل عمل أمر فرعي باسم واضح. والإعداد يأتي من أول مكان يذكره: الخيار، ثم متغير البيئة، ثم الملف، ثم القيمة المعتادة.', 'Each job has a subcommand with a clear name. And a setting comes from the first place that has it: the option, the environment variable, the file, and then the usual value.'),
    B('الخطة قائمة بيانات: تُحسب كلها، وتُفحص كلها، وتُعرض، ثم تُنفذ. ولا سطر يكتب على القرص قبل ذلك.', 'A plan is a list of data: all of it is worked out, checked and shown, and then carried out. No line writes to the disk before that.'),
    B('كل خطوة تُكتب في الدفتر قبل أن تحدث، فيوجد طريق للعودة حتى بعد انقطاع في الوسط.', 'Each step is written into the journal before it happens, so there is a way back even after a stop in the middle.'),
    B('في الليل لا يوجد من يجيب: أعطه مسارات كاملة، وقفلاً، وموعداً أخيراً، ورقم خروج صادقاً.', 'At night there is nobody to answer: give it full paths, a lock, a deadline and an honest exit code.'),
    B('السجل يجيب: متى، وماذا، وعلى أي شيء، وكيف انتهى. بلا أسرار. والصمت إنذار أيضاً.', 'A log answers when, what, on which thing, and how it ended. Without secrets. And silence is an alarm too.'),
    B('الملف يُؤخذ حين يكتمل، مرة واحدة بحسب محتواه، وما يفشل يُعزل ومعه سببه ولا يوقف غيره.', 'A file is taken when it is complete, once by its content, and what fails is put aside with its reason and stops no other.')
  ],
  project: B('**مشروع الأسبوع: مجلد يرتب نفسه.** ثلاثة فروع ترسل مبيعات كل يوم في ملف. والأسماء كما يشاء من أرسلها: ‏`sales (1).csv` و`airport final NEW.csv`. يجلس عمر كل صباح، ويفتح كل ملف ليعرف أين يضعه. المطلوب أداة تقرأ **ما في الملف**، لا اسمه، وتضعه في مكانه. ومن يخطئ يستطيع أن يتراجع.\n\n```text\ntidy/\n  sample.mjs      given: puts the files of an ordinary evening into data/in\n  check.mjs       given: the checker\n  tidy.mjs        <- yours. Split it into files as you like\n```\n\n**ملف المبيعات** هو الذي قرأته في تدريب الأمس، وسطره الأخير يقول كم سطراً فيه:\n\n```text\nbranch,day,item,sum\nolaya,2027-01-02,House blend,1840.00\nolaya,2027-01-02,Decaf,320.50\nEND,2\n```\n\n**مجلد البيانات بعد العمل:**\n\n```text\ndata/\n  in/                            the branches put their files here\n  archive/olaya/2027-01-02.csv   a sound file: one for each branch and day\n  duplicates/                    what was sent twice\n  failed/airport.csv             what a person has to look at\n  failed/airport.csv.why.txt     and why\n  logs/2027-01-02.jsonl          one line for each run\n```\n\nولك أن تضيف ملفات لنفسك، كالدفتر والقفل.\n\n**الأوامر:**\n\n| الأمر | العمل | على `stdout` |\n| --- | --- | --- |\n| `plan` | يقول ماذا سيحدث، ولا يغيّر شيئاً | سطر لكل ملف، ثم `would archive: 3, duplicates: 1, failed: 3, waiting: 1` |\n| `run` | ينفذ | ‏`archived: 3, duplicates: 1, failed: 3, waiting: 1` |\n| `undo` | يعيد ما نقلته آخر مرة نُقل فيها شيء | ‏`put back: 7` |\n| `status` | الحال الآن | ‏`in: 1, failed: 3, last run: 2027-01-02T20:00:01.118Z` |\n\n**الخيارات:** ‏`--data <folder>`، ثم متغير `TIDY_DATA`، ثم المجلد `data` بجانب البرنامج. و`--settle <seconds>` (المعتاد 60). و`-h, --help`.\n\n**القواعد:**\n\n1. **أرقام الخروج:** ‏0 تم، و1 شيء يحتاج إلى إنسان (ملف ذهب إلى `failed`، أو مجلد غير موجود)، و2 أمر خاطئ. ولا مكدس أخطاء أبداً.\n2. **لا يُحسب** إلا ما ينتهي بـ`.csv` (بأي حالة أحرف) وهو ملف، ولا يبدأ بـ`~$`. والباقي لا يُلمس.\n3. **ملف تغيّر قبل أقل من `--settle` ثانية** ينتظر: ‏`waiting`.\n4. **ملف سليم** من فرع معروف (`olaya` و`malqa` و`airport`)، بيوم حقيقي، إلى `archive/<branch>/<day>.csv`، كما هو حرفاً بحرف. وBOM في أوله مقبول.\n5. **في المكان ملف:** المحتوى نفسه؟ إلى `duplicates`. محتوى آخر؟ إلى `failed`، فقد يكون تصحيحاً. ومن وصل أولاً (وقت التعديل، ثم الاسم) يُعمل عليه أولاً.\n6. **كل شيء أو لا شيء:** ملف ناقص، أو فيه سطر خاطئ، يذهب كله إلى `failed`. والسبب يذكر رقم السطر، مثل `line 3`.\n7. **لا يُكتب فوق شيء أبداً.** اسم مأخوذ في `failed` أو `duplicates` يصير `bad (2).csv` ثم `bad (3).csv`.\n8. **ملف واحد لا يوقف الباقي**، حتى لو كان مكانه مشغولاً بمجلد.\n9. **‏`undo`** يعيد كل ملف باسمه القديم، ويحذف ملفات السبب. ومن جديد: يعيد المرة التي قبلها. وإن وجد في `in` ملفاً جديداً بالاسم نفسه لا يلمسه: يقول ذلك، ويعيد الباقي، وينتهي بـ1.\n10. **قُتل في الوسط؟** ‏`run` التالي يكمل، و`undo` مرتين يعيد كل شيء.\n11. **نسختان معاً:** تعمل واحدة. والأخرى تقول ذلك على `stderr` وتنتهي بـ0.\n12. **كل `run` سطر في السجل:** ‏`time` و`level` (`error` إن فشل ملف، وإلا `info`) و`event` وقيمته `run`، ثم `archived` و`duplicates` و`failed` و`waiting`. واسم الملف يوم الرياض.\n13. **‏`status` جرس:** ينتهي بـ1 إن لم يعمل البرنامج قط (`last run: never`)، أو منذ أكثر من 26 ساعة.\n\n**طريقة العمل:**\n\n1. ‏`node sample.mjs`، ثم اكتب `plan` وحده. هو نصف المشروع، ولا يؤذي أحداً.\n2. ثم `run` بأبسط نقل. ثم القواعد 7 و8.\n3. ثم الدفتر و`undo`. ثم القفل، والسجل، و`status`.\n4. بعد كل خطوة: ‏`node check.mjs`، واقرأ أول علامة ✗.\n\n**في الآخر** اجعله يعمل وحده كما في اليوم الثالث. ثم أوقفه يومين، وانظر هل عرفت.',
        '**The project of the week: a folder that tidies itself.** Three branches send the sales of each day in a file. And the names are whatever the sender likes: `sales (1).csv`, `airport final NEW.csv`. Each morning Omar sits down and opens every file to see where it belongs. What we need is a tool that reads **what is in the file**, and not its name, and puts it in its place. And whoever makes a mistake can go back.\n\n```text\ntidy/\n  sample.mjs      given: puts the files of an ordinary evening into data/in\n  check.mjs       given: the checker\n  tidy.mjs        <- yours. Split it into files as you like\n```\n\n**A file of sales** is the one that you read in the drill of yesterday, and its last line says how many lines it has:\n\n```text\nbranch,day,item,sum\nolaya,2027-01-02,House blend,1840.00\nolaya,2027-01-02,Decaf,320.50\nEND,2\n```\n\n**The data folder after the work:**\n\n```text\ndata/\n  in/                            the branches put their files here\n  archive/olaya/2027-01-02.csv   a sound file: one for each branch and day\n  duplicates/                    what was sent twice\n  failed/airport.csv             what a person has to look at\n  failed/airport.csv.why.txt     and why\n  logs/2027-01-02.jsonl          one line for each run\n```\n\nYou may add files for yourself, such as the journal and the lock.\n\n**The commands:**\n\n| The command | What it does | On `stdout` |\n| --- | --- | --- |\n| `plan` | says what would happen, and changes nothing | a line for each file, and then `would archive: 3, duplicates: 1, failed: 3, waiting: 1` |\n| `run` | does it | `archived: 3, duplicates: 1, failed: 3, waiting: 1` |\n| `undo` | takes back the last run that moved something | `put back: 7` |\n| `status` | how things are now | `in: 1, failed: 3, last run: 2027-01-02T20:00:01.118Z` |\n\n**The options:** `--data <folder>`, then the variable `TIDY_DATA`, then the folder `data` next to the program. And `--settle <seconds>` (usually 60). And `-h, --help`.\n\n**The rules:**\n\n1. **The exit codes:** 0 all is done, 1 something needs a person (a file went to `failed`, or the folder is not there), and 2 the command is wrong. There is never a stack.\n2. **What counts** is only what ends in `.csv` (in capital letters too), is a file, and does not begin with `~$`. The rest is not touched.\n3. **A file that changed less than `--settle` seconds ago** waits: `waiting`.\n4. **A sound file** of a branch that you know (`olaya`, `malqa` and `airport`), with a real day, goes to `archive/<branch>/<day>.csv`, just as it is, letter for letter. A BOM at its start is fine.\n5. **There is a file in that place:** is its content the same? To `duplicates`. Another content? To `failed`, for it may be a correction. And whoever came first (by the time of the change, and then by name) is handled first.\n6. **All or nothing:** a file that is not whole, or has one wrong line, goes to `failed` as a whole. The reason gives the number of the line, as in `line 3`.\n7. **Nothing is ever written over.** A name that is taken in `failed` or `duplicates` becomes `bad (2).csv`, and then `bad (3).csv`.\n8. **One file does not stop the others,** even if a folder stands in its place.\n9. **`undo`** puts each file back under its old name, and deletes the files with the reasons. Once more: it takes back the run before. If it finds a new file of the same name in `in`, it does not touch it: it says so, puts back the rest, and ends with 1.\n10. **Killed in the middle?** The next `run` finishes, and two times `undo` brings everything back.\n11. **Two at once:** one of them works. The other says so on `stderr`, and ends with 0.\n12. **Each `run` is a line in the log:** `time`, `level` (`error` if a file failed, and `info` otherwise), `event` which is `run`, and then `archived`, `duplicates`, `failed` and `waiting`. The name of the file is the day in Riyadh.\n13. **`status` is a bell:** it ends with 1 if the program has never run (`last run: never`), or not for more than 26 hours.\n\n**How to work:**\n\n1. `node sample.mjs`, and then write `plan` alone. It is half of the project, and hurts nobody.\n2. Then `run`, with the simplest way to move. Then the rules 7 and 8.\n3. Then the journal and `undo`. Then the lock, the log and `status`.\n4. After each step: `node check.mjs`, and read the first ✗.\n\n**At the end** let it work by itself, as on day three. Then switch it off for two days, and see whether you notice.'),
  data: `// ----- sample.mjs (given) -----
// node sample.mjs [folder]: puts the files of an ordinary evening into <folder>/in. Without a folder it is \`data\` next to this file.
// Run it as often as you like: it writes its own files again, and touches nothing else.
import { mkdir, utimes, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const data = process.argv[2] ? resolve(process.argv[2]) : join(import.meta.dirname, "data");
const sales = (branch, day, ...rows) => ["branch,day,item,sum", ...rows.map(([item, sum]) => \`\${branch},\${day},\${item},\${sum}\`), \`END,\${rows.length}\`, ""].join("\\r\\n");

const olaya = sales("olaya", "2027-01-02", ["House blend", "1840.00"], ["Decaf", "320.50"]);
const files = {                                                                                      // in the order in which they came
  "sales.csv": olaya,
  "sales (1).csv": olaya,                                                                            // sent twice
  "مبيعات الملقا.csv": sales("malqa", "2027-01-02", ["House blend", "960.00"], ["Gift box", "300.00"]),
  "airport final NEW.csv": sales("airport", "2027-01-01", ["Yirgacheffe", "2210.00"]),
  "olaya corrected.csv": sales("olaya", "2027-01-02", ["House blend", "1480.00"], ["Decaf", "320.50"]),      // the same day, and other numbers
  "malqa friday.csv": sales("malqa", "2027-01-01", ["House blend", "two"]),                              // a mistake in line 2
  "airport.csv": sales("airport", "2027-01-02", ["Decaf", "150.00"], ["Gift box", "450.00"]).split("END")[0],  // half a file
  "notes.txt": "Omar: the printer needs paper\\n"                                                             // not yours
};
await mkdir(join(data, "in"), { recursive: true });
let start = Date.now() - 3_600_000;                                                                          // as if the first came an hour ago, and then one each minute
for (const [name, text] of Object.entries(files)) {
  const path = join(data, "in", name), time = new Date(start += 60_000);
  await writeFile(path, text);
  await utimes(path, time, time);
}
await writeFile(join(data, "in", "olaya sunday.csv"), sales("olaya", "2027-01-03", ["Decaf", "99.50"]));     // it has just come
console.log(\`\${Object.keys(files).length + 1} files are in \${join(data, "in")}\`);

// ----- check.mjs (given) -----
// node check.mjs: twenty-four checks of tidy.mjs. It works with a copy of your program and with folders of its own in the
// temp folder: your \`data\` is not touched. It takes less than a minute.
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";

const wait = ms => new Promise(ready => setTimeout(ready, ms));
const root = mkdtempSync(join(tmpdir(), "mokha check ")), tool = join(root, "tool");
cpSync(import.meta.dirname, tool, { recursive: true, filter: path => !["data", "node_modules", ".git"].includes(basename(path)) });
const hourAgo = new Date(Math.floor(Date.now() / 1000) * 1000 - 3_600_000);
let boxes = 0;

// --- files of the branches
const sales = (branch, day, ...sums) => ["branch,day,item,sum", ...sums.map(sum => \`\${branch},\${day},Decaf,\${sum}\`), \`END,\${sums.length}\`, ""].join("\\r\\n");
const OLAYA = sales("olaya", "2027-01-02", "1840.00", "320.5"), MALQA = sales("malqa", "2027-01-02", "960"), FIXED = sales("olaya", "2027-01-02", "1480.00", "320.5");
const put = (path, text, age) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); const time = age === undefined ? hourAgo : new Date(Date.now() - age * 1000); utimesSync(path, time, time); };
function newBox(files, more = {}) {
  const box = join(root, \`box \${boxes += 1}\`, "data");
  mkdirSync(join(box, "in"), { recursive: true });
  for (const [name, text] of Object.entries(files)) put(join(box, "in", name), text);
  for (const [name, text] of Object.entries(more)) put(join(box, name), text);
  return box;
}
function run(args, { env = {}, cwd = root, limit = 30_000, onStart = () => {} } = {}) {
  return new Promise(ready => {
    const child = spawn(process.execPath, [join(tool, "tidy.mjs"), ...args], { cwd, env: { ...process.env, TIDY_DATA: "", ...env }, stdio: ["ignore", "pipe", "pipe"] });
    let out = "", err = "", late = false;
    child.stdout.setEncoding("utf8").on("data", text => { out += text; });
    child.stderr.setEncoding("utf8").on("data", text => { err += text; });
    const timer = setTimeout(() => { late = true; child.kill("SIGKILL"); }, limit);
    child.on("close", code => { clearTimeout(timer); ready({ code: late ? "nothing: it did not end" : code, out: out.replaceAll("\\r", "").trimEnd(), err: err.replaceAll("\\r", "").trimEnd() }); });
    onStart(child);
  });
}
const tidy = (box, command, ...more) => run([command, "--data", box, ...more]);

// --- look at a folder
const show = value => JSON.stringify(value) ?? "nothing";
const same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want).slice(0, 170)} and found \${show(got).slice(0, 170)}\`;
const all = (...tests) => tests.find(Boolean) || "";
function tree(box, ...parts) {                                       // path -> content, of everything in it
  const files = {};
  if (!existsSync(box)) return files;
  for (const entry of readdirSync(box, { recursive: true, withFileTypes: true })) if (entry.isFile()) files[join(entry.parentPath, entry.name).slice(box.length + 1).replaceAll("\\\\", "/")] = readFileSync(join(entry.parentPath, entry.name), "utf8");
  return Object.fromEntries(Object.entries(files).filter(([name]) => parts.length === 0 || parts.some(part => name.startsWith(\`\${part}/\`))).sort(([a], [b]) => a < b ? -1 : 1));
}
const placed = (box, want) => { const got = tree(box, "in", "archive", "duplicates", "failed"); for (const name of Object.keys(got)) if (name.endsWith(".why.txt")) delete got[name]; const sorted = Object.fromEntries(Object.entries(want).sort(([a], [b]) => a < b ? -1 : 1)); return all(same(Object.keys(got), Object.keys(sorted), "the files"), Object.keys(sorted).some(name => got[name] !== sorted[name]) && \`the content of \${Object.keys(sorted).find(name => got[name] !== sorted[name])} is not what came in\`); };
const ended = (done, code) => done.code === code ? "" : \`the exit code is \${done.code}, and not \${code}\${done.err ? \`: \${done.err.split("\\n").find(line => line.includes("Error")) ?? done.err.split("\\n")[0]}\` : ""}\`;
const noStack = done => done.err.includes("\\n    at ") && "there is a stack: catch the error, and print its message";
const line = (a, d, f, w, first = "archived") => \`\${first}: \${a}, duplicates: \${d}, failed: \${f}, waiting: \${w}\`;
const logs = box => Object.entries(tree(box, "logs")).flatMap(([, text]) => text.trim().split("\\n").map(one => JSON.parse(one)));

const results = [];
async function check(title, test) {
  let why;
  try { why = await test(); } catch (error) { why = error.message.split("\\n")[0]; }
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("--help explains itself on stdout, and ends with 0", async () => { const done = await run(["--help"]), miss = ["plan", "run", "undo", "status", "--data", "--settle", "TIDY_DATA"].filter(word => !done.out.includes(word)); return all(ended(done, 0), miss.length && \`I miss \${miss.join(", ")}\`, same(done.err, "", "stderr")); });
await check("a wrong command: the exit code 2, a word on stderr, and nothing moves", async () => { const box = newBox({ "a.csv": OLAYA }), before = tree(box); for (const args of [[], ["rum"], ["toString"], ["run", "fast"], ["run", "--force"], ["run", "--settle", "soon"], ["run", "--settle=-5"], ["run", "--settle", ""]]) { const done = await run([...args, "--data", box]), why = all(ended(done, 2), same(done.out, "", "stdout"), !done.err && "stderr is empty", args[0] === "rum" && !done.err.includes("run") && "stderr does not say which commands there are", noStack(done), same(tree(box), before, "the folder")); if (why) return \`\${show(args.join(" "))}: \${why}\`; } });

const day = { "sales.csv": OLAYA, "sales copy.csv": OLAYA, "مبيعات الملقا.csv": MALQA, "broken.csv": sales("airport", "2027-01-02", "50", "two", "70") };
const DAY_AFTER = { "archive/olaya/2027-01-02.csv": OLAYA, "archive/malqa/2027-01-02.csv": MALQA, "duplicates/sales.csv": OLAYA, "failed/broken.csv": day["broken.csv"] };
await check("plan names each file and its place, and ends with the sum", async () => { const done = await tidy(newBox(day), "plan"), lines = done.out.split("\\n"), of = name => lines.find(one => one.startsWith(\`\${name} \`)) ?? ""; return all(ended(done, 0), same(lines.at(-1), line(2, 1, 1, 0, "would archive"), "the last line"), same(lines.length, 5, "lines"), !of("مبيعات الملقا.csv").includes("archive/malqa/2027-01-02.csv") && "it does not say where the file of Malqa goes", !of("sales.csv").includes("duplicates") && "sales.csv comes after sales copy.csv, and is a duplicate", !of("broken.csv").includes("3") && "it does not say which line of broken.csv is wrong"); });
await check("plan changes nothing: no file, and no folder", async () => { const box = newBox(day), before = show(tree(box)), done = await tidy(box, "plan"); return all(ended(done, 0), same(readdirSync(box), ["in"], "what is in the folder"), show(tree(box)) !== before && "a file is not what it was"); });
const first = newBox(day);
await check("run puts each file where its content says", async () => { const done = await tidy(first, "run"); return all(same(done.out, line(2, 1, 1, 0), "stdout"), ended(done, 1), noStack(done), placed(first, DAY_AFTER)); });
await check("what failed has its reason next to it, with the number of the line", async () => { const why = tree(first)["failed/broken.csv.why.txt"]; return all(!why && "there is no failed/broken.csv.why.txt", !why?.includes("line 3") && \`I expected line 3: \${show(why)}\`); });
await check("a second run finds nothing to do, and ends with 0", async () => { const done = await tidy(first, "run"); return all(ended(done, 0), same(done.out, line(0, 0, 0, 0), "stdout"), placed(first, DAY_AFTER), same(logs(first).length, 2, "lines in the log after two runs")); });
await check("the same file a day later is a duplicate, and a correction never goes over the old one", async () => { const box = newBox({ "again.csv": OLAYA, "corrected.csv": FIXED }, { "archive/olaya/2027-01-02.csv": OLAYA }), done = await tidy(box, "run"); return all(ended(done, 1), same(done.out, line(0, 1, 1, 0), "stdout"), placed(box, { "archive/olaya/2027-01-02.csv": OLAYA, "duplicates/again.csv": OLAYA, "failed/corrected.csv": FIXED }), !(tree(box)["failed/corrected.csv.why.txt"] ?? "").includes("olaya") && "the reason does not say which branch and day"); });
await check("two files for one day in one evening: the older one goes in, the other waits for a person", async () => { const box = newBox({ "z.csv": OLAYA }); put(join(box, "in", "a.csv"), FIXED, 1800); const done = await tidy(box, "run"); return all(ended(done, 1), placed(box, { "archive/olaya/2027-01-02.csv": OLAYA, "failed/a.csv": FIXED })); });
await check("a file that is not whole, or not clean, goes to failed", async () => { const bad = { "no end.csv": OLAYA.split("END")[0], "short.csv": OLAYA.replace("END,2", "END,3"), "empty.csv": "", "no rows.csv": sales("olaya", "2027-01-02"), "two days.csv": sales("airport", "2027-01-02", "5").replace("END,1", "airport,2027-01-03,Decaf,5\\r\\nEND,2"), "sum at the end.csv": sales("airport", "2027-01-07", "5").replace("END", "SUM"), "no sum.csv": sales("malqa", "2027-01-05", ""), "sum.csv": sales("malqa", "2027-01-06", "1e999") }, box = newBox({ ...bad, "good.csv": MALQA }), done = await tidy(box, "run"); return all(ended(done, 1), same(done.out, line(1, 0, 8, 0), "stdout"), placed(box, { ...Object.fromEntries(Object.entries(bad).map(([name, text]) => [\`failed/\${name}\`, text])), "archive/malqa/2027-01-02.csv": MALQA })); });
await check("a strange branch or day becomes no folder and no file name", async () => { for (const [branch, name] of [["../../evil", "2027-01-02"], ["riyadh", "2027-01-02"], ["olaya", "../../evil"], ["olaya", "2027-02-30"], ["olaya", "2027-1-2"], ["constructor", "2027-01-02"]]) { const text = sales(branch, name, "5"), box = newBox({ "x.csv": text }), done = await tidy(box, "run"), why = all(ended(done, 1), noStack(done), placed(box, { "failed/x.csv": text }), same(readdirSync(dirname(box)), ["data"], "what is next to the folder")); if (why) return \`\${show(\`\${branch},\${name}\`)}: \${why}\`; } });
await check("a file from Excel, with a BOM, is read as any other, and is kept as it is", async () => { const text = \`\\uFEFF\${MALQA}\`, box = newBox({ "excel.CSV": text }), done = await tidy(box, "run"); return all(ended(done, 0), placed(box, { "archive/malqa/2027-01-02.csv": text })); });
await check("what is not a file of sales is left alone, and is not counted", async () => { const others = { "notes.txt": "x", "olaya.csv.part": "branch", "~$olaya.csv": "x" }, box = newBox({ ...others, "a.csv": OLAYA }); mkdirSync(join(box, "in", "new.csv")); const done = await tidy(box, "run"); return all(ended(done, 0), same(done.out, line(1, 0, 0, 0), "stdout"), placed(box, { "in/notes.txt": "x", "in/olaya.csv.part": "branch", "in/~$olaya.csv": "x", "archive/olaya/2027-01-02.csv": OLAYA }), !existsSync(join(box, "in", "new.csv")) && "the folder new.csv was moved"); });
await check("a file that has just changed waits: 60 seconds, or what --settle says", async () => { const box = newBox({ "old.csv": MALQA }); put(join(box, "in", "fresh.csv"), OLAYA.slice(0, 40), 20); const one = await tidy(box, "run"); let why = all(ended(one, 0), same(one.out, line(1, 0, 0, 1), "stdout"), placed(box, { "archive/malqa/2027-01-02.csv": MALQA, "in/fresh.csv": OLAYA.slice(0, 40) })); if (why) return why; put(join(box, "in", "fresh.csv"), OLAYA, 20); const two = await tidy(box, "run", "--settle", "10"); return all(ended(two, 0) && \`with --settle 10: \${ended(two, 0)}\`, same(two.out, line(1, 0, 0, 0), "stdout with --settle 10")); });
await check("a name that is taken in failed or duplicates is not written over", async () => { const bad = "nothing", box = newBox({ "bad.csv": bad, "a.csv": OLAYA }, { "archive/olaya/2027-01-02.csv": OLAYA, "duplicates/a.csv": "first", "duplicates/a (2).csv": "second", "failed/bad.csv": "older" }), done = await tidy(box, "run"); return all(ended(done, 1), placed(box, { "archive/olaya/2027-01-02.csv": OLAYA, "duplicates/a.csv": "first", "duplicates/a (2).csv": "second", "duplicates/a (3).csv": OLAYA, "failed/bad.csv": "older", "failed/bad (2).csv": bad })); });
await check("one file that cannot be handled does not stop the others", async () => { for (const [what, block] of [["a folder has the name of the file", box => mkdirSync(join(box, "archive", "olaya", "2027-01-02.csv"), { recursive: true })], ["a file has the name of the folder", box => put(join(box, "archive", "olaya"), "x")]]) { const box = newBox({ "a.csv": OLAYA, "b.csv": MALQA }); block(box); const done = await tidy(box, "run"), files = tree(box), why = all(noStack(done), files["archive/malqa/2027-01-02.csv"] !== MALQA && "the file of Malqa did not get to its place", !(files["in/a.csv"] === OLAYA || files["failed/a.csv"] === OLAYA) && "a.csv is not in \`in\`, and not in failed", !done.err.includes("a.csv") && "stderr does not name a.csv"); if (why) return \`\${what}: \${why}\`; } });
await check("where the data is: --data, then TIDY_DATA, then next to the program", async () => { const a = newBox({ "a.csv": OLAYA }), b = newBox({ "a.csv": OLAYA }), c = join(tool, "data"); put(join(c, "in", "a.csv"), OLAYA); const moved = box => existsSync(join(box, "archive")); await run(["run", "--data", a], { env: { TIDY_DATA: b } }); if (!moved(a) || moved(b)) return "--data should win over TIDY_DATA"; await run(["run"], { env: { TIDY_DATA: b } }); if (!moved(b) || moved(c)) return "TIDY_DATA was not used"; await run(["run"], { cwd: tmpdir() }); return !moved(c) && "without both it should be \`data\` next to tidy.mjs, wherever you stand"; });
await check("a folder that is not there is an error, and nothing is made", async () => { const box = join(root, "tpyo"); for (const command of ["plan", "run", "undo", "status"]) { const done = await tidy(box, command), why = all(ended(done, 1), !done.err.includes("tpyo") && "stderr does not name the folder", noStack(done), existsSync(box) && "it made the folder"); if (why) return \`\${command}: \${why}\`; } });
await check("undo puts each file back under its old name, and takes the reasons away", async () => { const box = newBox(day), before = tree(box, "in"); await tidy(box, "run"); const done = await tidy(box, "undo"); return all(ended(done, 0), same(done.out, "put back: 4", "stdout"), same(tree(box, "in", "archive", "duplicates", "failed"), before, "the folder")); });
await check("undo does not write over a new file: it says so, puts back the rest, and ends with 1", async () => { const last = sales("airport", "2027-01-02", "5"), box = newBox({ "a.csv": OLAYA, "b.csv": MALQA, "c.csv": last }); await tidy(box, "run"); put(join(box, "in", "b.csv"), "new"); const done = await tidy(box, "undo"); return all(ended(done, 1), same(done.out, "put back: 2", "stdout"), !done.err.includes("b.csv") && "stderr does not name b.csv", placed(box, { "in/a.csv": OLAYA, "in/b.csv": "new", "in/c.csv": last, "archive/malqa/2027-01-02.csv": MALQA })); });
await check("undo goes back run by run, and does not stop at a run that moved nothing", async () => { const box = newBox({ "a.csv": OLAYA }); await tidy(box, "run"); put(join(box, "in", "b.csv"), MALQA); await tidy(box, "run"); await tidy(box, "run"); const outs = []; for (let n = 0; n < 3; n += 1) { const done = await tidy(box, "undo"); outs.push(done.out); if (n === 0) { const why = placed(box, { "in/b.csv": MALQA, "archive/olaya/2027-01-02.csv": OLAYA }); if (why) return \`after the first undo: \${why}\`; } if (done.code !== 0) return ended(done, 0); } return all(same(outs, ["put back: 1", "put back: 1", "put back: 0"], "three times undo"), placed(box, { "in/a.csv": OLAYA, "in/b.csv": MALQA })); });

const many = Object.fromEntries(Array.from({ length: 420 }, (_, i) => { const branch = ["olaya", "malqa", "airport"][i % 3], date = new Date(Date.UTC(2026, 0, 1 + Math.floor(i / 3))).toISOString().slice(0, 10); return [\`f\${i}.csv\`, [sales(branch, date, String(i)), \`archive/\${branch}/\${date}.csv\`]]; }));
const manyIn = Object.fromEntries(Object.entries(many).map(([name, [text]]) => [name, text])), manyOut = Object.fromEntries(Object.values(many).map(([text, to]) => [to, text]));
await check("killed in the middle: the next run finishes, and two times undo brings all of it back", async () => { const box = newBox(manyIn), count = () => existsSync(join(box, "archive")) ? readdirSync(join(box, "archive"), { recursive: true }).filter(name => name.endsWith(".csv")).length : 0; const cut = await run(["run", "--data", box], { onStart: async child => { while (child.exitCode === null && count() < 25) await wait(2); child.kill("SIGKILL"); } }); const kept = count(); if (kept === 420 || cut.code === 0) return "I came too late to kill it: try again"; const done = await tidy(box, "run"), why = all(ended(done, 0), same(done.out.startsWith("archived: "), true, "stdout begins with archived"), placed(box, manyOut)); if (why) return \`after the second run: \${why}\`; for (let n = 0; n < 2; n += 1) { const back = await tidy(box, "undo"); if (back.code !== 0) return \`undo: \${ended(back, 0)}\`; } return all(placed(box, Object.fromEntries(Object.entries(manyIn).map(([name, text]) => [\`in/\${name}\`, text])))); });
await check("two at once: one works, and the other says so and leaves with 0", async () => { const box = newBox(manyIn), pair = await Promise.all([tidy(box, "run"), tidy(box, "run")]), outs = pair.map(done => done.out).sort(); return all(same(pair.map(done => done.code), [0, 0], "the exit codes"), same(outs, ["", line(420, 0, 0, 0)], "what both said on stdout"), pair.some(done => !done.out && !done.err) && "the one that left said nothing", placed(box, manyOut)); });
await check("each run is a line of JSON in logs, and status sounds the alarm when it is silent", async () => { const box = newBox(day), none = await tidy(box, "status"); let why = all(ended(none, 1) && \`status before the first run: \${ended(none, 1)}\`, same(none.out, "in: 4, failed: 0, last run: never", "status")); if (why) return why; await tidy(box, "run"); const list = logs(box), today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" }); why = all(same(Object.keys(tree(box, "logs")), [\`logs/\${today}.jsonl\`], "the log files"), same(list.map(({ level, event, archived, duplicates, failed, waiting }) => ({ level, event, archived, duplicates, failed, waiting })), [{ level: "error", event: "run", archived: 2, duplicates: 1, failed: 1, waiting: 0 }], "the log"), !(Math.abs(Date.now() - Date.parse(list[0]?.time)) < 60_000) && "\`time\` is not now"); if (why) return why; const good = await tidy(box, "status"); why = all(ended(good, 0), same(good.out, \`in: 0, failed: 1, last run: \${list[0].time}\`, "status")); if (why) return why; const old = new Date(Date.now() - 27 * 3_600_000).toISOString(); rmSync(join(box, "logs"), { recursive: true }); put(join(box, "logs", \`\${old.slice(0, 10)}.jsonl\`), \`\${JSON.stringify({ time: new Date(Date.parse(old) - 60_000).toISOString(), level: "info", event: "run" })}\\n\${JSON.stringify({ time: old, level: "info", event: "run" })}\\n{"time":"20\`); const late = await tidy(box, "status"); return all(ended(late, 1) && \`27 hours after the last run: \${ended(late, 1)}\`, !late.out.endsWith(old) && \`half a line at the end of a log should not hide the line before it: \${show(late.out)}\`, !late.err && "stderr is empty"); });

rmSync(root, { recursive: true, force: true, maxRetries: 5 });
const right = results.filter(Boolean).length;
console.log(\`\\n\${right} of \${results.length}\${right === results.length ? ": the folder takes care of itself now" : ""}\`);
process.exitCode = right === results.length ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`، مرتين متتاليتين.', '`node check.mjs` says `24 of 24`, two times in a row.'),
    B('قرأت خطة `plan` على ملفات `sample.mjs`، وعرفت سبب كل سطر فيها.', 'You read what `plan` says about the files of `sample.mjs`, and you know the reason for each line.'),
    B('شغّلت `run` ثم `undo`، وعاد المجلد كما كان تماماً.', 'You did a `run` and then an `undo`, and the folder is exactly as it was.'),
    B('فتحت ملفاً في `failed`، وأصلحته من السبب المكتوب وحده، وأعدته إلى `in`، فدخل.', 'You opened a file in `failed`, repaired it from the written reason alone, put it back into `in`, and it went in.'),
    B('يعمل وحده كل مساء، و`status` ينبهك حين لا يعمل.', 'It works by itself each evening, and `status` tells you when it does not.'),
    B('جعلت زميلاً يستعمله من `--help` وحده، بلا كلمة منك.', 'You had a colleague use it from `--help` alone, without a word from you.')
  ],
  solution: B('الحل خمسة ملفات، ولكل ملف سؤال واحد:\n\n- **‏`plan.mjs`: ماذا يجب أن يحدث؟** يقرأ ويقرر، وليس فيه سطر واحد يكتب. لذلك يستعمله `plan` و`run` معاً، فلا تقول الخطة شيئاً ويحدث غيره.\n- **‏`act.mjs`:** الملف الوحيد الذي ينقل. يكتب الخطوة في الدفتر، ثم ينقل.\n- **‏`lock.mjs` و`log.mjs`:** من اليومين الثالث والرابع، مختصرين.\n- **‏`tidy.mjs`:** يقرأ الأمر، ويطبع، ويقرر رقم الخروج.\n\n**ثلاثة قرارات تستحق النظر:**\n\n1. **الأرشيف هو الدفتر.** لا توجد قائمة بصمات: الفرع واليوم يعطيان المكان، وفي المكان ملف أو لا. فلا شيء ينفصل عن الحقيقة إن حذف أحدهم ملفاً بيده.\n2. **الخطة تتذكر ما ستملؤه هي** (`taken`). ملفان ليوم واحد في مساء واحد: الثاني لا يرى الأول على القرص بعد، فيراه في الخطة.\n3. **المسارات في الدفتر تبدأ من مجلد البيانات.** انقل المجلد إلى قرص آخر، ويبقى `undo` يعمل.\n\n**وما لا يفعله:** من يضع الملف في `in` في اللحظة بين الخطة والنقل بالاسم نفسه قد يُنقل ملفه الجديد بقرار الملف القديم. الانتظار 60 ثانية يجعل هذا بعيداً، ولا يجعله مستحيلاً.',
        'The solution is five files, and each has one question:\n\n- **`plan.mjs`: what should happen?** It reads and decides, and has not one line that writes. That is why both `plan` and `run` use it, so the plan never says one thing while another happens.\n- **`act.mjs`:** the only file that moves something. It writes the step into the journal, and then moves.\n- **`lock.mjs` and `log.mjs`:** from days three and four, made shorter.\n- **`tidy.mjs`:** reads the command, prints, and decides on the exit code.\n\n**Three decisions are worth a look:**\n\n1. **The archive is the notebook.** There is no list of fingerprints: the branch and the day give the place, and in that place there is a file or there is none. So nothing drifts away from the truth when somebody deletes a file by hand.\n2. **The plan remembers what it is going to fill itself** (`taken`). With two files for one day in one evening, the second does not see the first on the disk yet, and so sees it in the plan.\n3. **The paths in the journal begin at the data folder.** Move that folder to another disk, and `undo` still works.\n\n**And what it does not do:** if somebody puts a file of the same name into `in` in the moment between the plan and the move, the new file may be moved by the decision for the old one. The wait of 60 seconds makes that unlikely, and not impossible.'),
  solutionCode: `// ----- tidy.mjs -----
// tidy.mjs: the files of the branches find their places. node tidy.mjs --help
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { applyPlan, undoLast } from "./act.mjs";
import { alone } from "./lock.mjs";
import { lastRun, writeLog } from "./log.mjs";
import { makePlan } from "./plan.mjs";

const HELP = \`node tidy.mjs <command> [options]

  plan      say what would happen to each file, and change nothing
  run       do it
  undo      take back the last run that moved something
  status    how many files wait, how many failed, and when it ran last

  --data <folder>      where in, archive, duplicates and failed are.
                       Without it: TIDY_DATA, and then the folder data next to this program
  --settle <seconds>   leave a file alone that changed less than so long ago (60)
  -h, --help           this text\`;

const say = text => console.error(text);
const wrong = message => Object.assign(new Error(\`\${message}\\nTry: node tidy.mjs --help\`), { usage: true });
const sentence = (count, first) => \`\${first}: \${count.archive}, duplicates: \${count.duplicates}, failed: \${count.failed}, waiting: \${count.waiting}\`;
const countOf = steps => { const count = { archive: 0, duplicates: 0, failed: 0, waiting: 0 }; for (const step of steps) count[step.box] += 1; return count; };

const commands = {
  async plan(data, settle) {
    const steps = await makePlan(data, settle);
    for (const { name, box, to, why } of steps) console.log(\`\${name} -> \${box === "archive" ? to : why ? \`\${box}: \${why}\` : box}\`);
    console.log(sentence(countOf(steps), "would archive"));
  },
  run: (data, settle) => alone(join(data, "tidy.lock"), async () => {
    const steps = await applyPlan(data, await makePlan(data, settle), say), count = countOf(steps);
    for (const { name, box, why } of steps) if (box === "failed") say(\`\${name}: \${why}\`);
    await writeLog(join(data, "logs"), { level: count.failed > 0 ? "error" : "info", event: "run", archived: count.archive, duplicates: count.duplicates, failed: count.failed, waiting: count.waiting });
    console.log(sentence(count, "archived"));
    if (count.failed > 0) process.exitCode = 1;
  }, say),
  undo: data => alone(join(data, "tidy.lock"), async () => {
    const { back, blocked } = await undoLast(data, say);
    console.log(\`put back: \${back}\`);
    if (blocked > 0) process.exitCode = 1;
  }, say),
  async status(data, settle) {
    const { readdir } = await import("node:fs/promises");
    const many = async box => existsSync(join(data, box)) ? (await readdir(join(data, box))).filter(name => name.toLowerCase().endsWith(".csv")).length : 0;
    const time = await lastRun(join(data, "logs"));
    console.log(\`in: \${await many("in")}, failed: \${await many("failed")}, last run: \${time ?? "never"}\`);
    if (time && Date.now() - Date.parse(time) < 26 * 3_600_000) return;
    say(time ? "it did not run in the last 26 hours" : "it has never run");
    process.exitCode = 1;
  }
};

try {
  let parsed;
  try { parsed = parseArgs({ allowPositionals: true, options: { data: { type: "string" }, settle: { type: "string", default: "60" }, help: { type: "boolean", short: "h" } } }); }
  catch (error) { throw wrong(error.message); }
  const { values, positionals: [name, ...more] } = parsed, settle = Number(values.settle);
  if (values.help) console.log(HELP);
  else {
    if (!name) throw wrong("Which command?");
    if (!Object.hasOwn(commands, name)) throw wrong(\`There is no command \${name}. There are: \${Object.keys(commands).join(", ")}\`);
    if (more.length > 0) throw wrong(\`I do not understand \${more.join(" ")}\`);
    if (values.settle.trim() === "" || !Number.isFinite(settle) || settle < 0) throw wrong(\`--settle needs a number of seconds, and not \${values.settle}\`);
    if (values.data === "") throw wrong("--data needs a folder");
    const data = resolve(values.data ?? (process.env.TIDY_DATA || join(import.meta.dirname, "data")));
    if (!existsSync(join(data, "in"))) throw new Error(\`there is no folder \${join(data, "in")}. Is --data right?\`);
    await commands[name](data, settle);
  }
} catch (error) {
  say(error.message);
  process.exitCode = error.usage ? 2 : 1;
}

// ----- plan.mjs -----
// plan.mjs: reads, compares and decides. Nothing in this file writes
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";

const BRANCHES = ["olaya", "malqa", "airport"];
const LATER = new Set(["EBUSY", "EPERM", "EACCES"]);                 // somebody has it open

const printOf = bytes => createHash("sha256").update(bytes).digest("hex");
const isDay = text => { const time = Date.parse(text); return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === text; };

export function keyOf(text) {                                        // all or nothing: the branch and the day of a sound file
  const lines = text.replace("\\uFEFF", "").split("\\n").map(line => line.trim()).filter(Boolean);
  const [mark, count] = (lines.at(-1) ?? "").split(","), rows = lines.slice(1, -1).map(line => line.split(","));
  if (mark !== "END" || Number(count) !== rows.length || rows.length === 0) throw new Error("the file is not complete");
  const [branch, day] = rows[0];
  rows.forEach((row, i) => {
    const fault = !BRANCHES.includes(row[0]) ? \`I do not know the branch \${JSON.stringify(row[0])}\`
      : !isDay(row[1]) ? \`\${JSON.stringify(row[1])} is not a day\`
      : row[0] !== branch || row[1] !== day ? \`this is not \${branch} \${day}\`
      : !row[3] || !Number.isFinite(Number(row[3])) ? \`\${JSON.stringify(row[3] ?? "")} is not a number\` : "";
    if (fault) throw new Error(\`line \${i + 2}: \${fault}\`);
  });
  return { branch, day };
}

export async function makePlan(data, settle) {
  const taken = new Map(), steps = [];                               // taken: the places that this plan fills -> fingerprint
  const free = (box, name) => {                                      // a.csv, a (2).csv, a (3).csv …
    const { name: stem, ext } = parse(name);
    for (let n = 1; ; n += 1) {
      const to = \`\${box}/\${n === 1 ? name : \`\${stem} (\${n})\${ext}\`}\`;
      if (!taken.has(to.toLowerCase()) && !existsSync(join(data, to))) { taken.set(to.toLowerCase(), ""); return to; }
    }
  };
  const entries = (await readdir(join(data, "in"), { withFileTypes: true })).filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith(".csv") && !entry.name.startsWith("~$"));
  const files = [];
  for (const { name } of entries) {
    try { files.push({ name, time: (await stat(join(data, "in", name))).mtimeMs }); }
    catch (error) { if (error.code !== "ENOENT") throw error; }      // somebody took it away
  }
  for (const { name, time } of files.sort((a, b) => a.time - b.time || (a.name < b.name ? -1 : 1))) {      // who came first
    const path = join(data, "in", name);
    if (settle > 0 && Date.now() - time < settle * 1000) { steps.push({ name, box: "waiting" }); continue; }
    try {
      const bytes = await readFile(path), print = printOf(bytes), { branch, day } = keyOf(bytes.toString("utf8"));
      const to = \`archive/\${branch}/\${day}.csv\`;
      const there = taken.get(to) ?? (existsSync(join(data, to)) ? printOf(await readFile(join(data, to))) : undefined);
      if (there === print) steps.push({ name, box: "duplicates", to: free("duplicates", name) });
      else if (there) throw new Error(\`there is another file for \${branch} \${day} in the archive already. Which one is right?\`);
      else { taken.set(to, print); steps.push({ name, box: "archive", to }); }
    } catch (error) {
      if (error.code === "ENOENT") continue;
      if (LATER.has(error.code)) steps.push({ name, box: "waiting", why: error.message });
      else steps.push({ name, box: "failed", to: free("failed", name), why: error.message });
    }
  }
  return steps;
}

// ----- act.mjs -----
// act.mjs: the only file that moves something. Every step is written down before it is done
import { existsSync } from "node:fs";
import { appendFile, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const journalOf = data => join(data, "tidy.journal");

async function move(from, to) {                                      // both are inside one folder, so on one disk
  await mkdir(dirname(to), { recursive: true });
  await rename(from, to);
}

export async function applyPlan(data, steps, say) {
  const run = \`\${Date.now()}-\${process.pid}\`, done = [];
  for (const step of steps) {
    if (step.box === "waiting") { done.push(step); continue; }
    try {
      await appendFile(journalOf(data), \`\\n\${JSON.stringify({ run, from: \`in/\${step.name}\`, to: step.to })}\`);      // names from \`data\` on: the folder itself may move one day
      if (step.why) {
        await mkdir(join(data, "failed"), { recursive: true });
        await writeFile(join(data, \`\${step.to}.why.txt\`), \`\${step.why}\\nRepair the file and put it back into the folder in.\\n\`);
      }
      await move(join(data, "in", step.name), join(data, step.to));
      done.push(step);
    } catch (error) {                                                // one file, and not the whole evening
      say(\`\${step.name} stays in the folder in: \${error.message}\`);
      done.push({ ...step, box: "waiting" });
    }
  }
  return done;
}

async function readJournal(data) {
  let text;
  try { text = await readFile(journalOf(data), "utf8"); } catch (error) { if (error.code === "ENOENT") return []; throw error; }
  return text.split("\\n").filter(Boolean).flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });       // half a line: the power went while it was written
}

export async function undoLast(data, say) {
  const lines = await readJournal(data), undone = new Set(lines.filter(line => line.undone).map(line => line.undone));
  const run = lines.findLast(line => line.from && !undone.has(line.run))?.run;
  let back = 0, blocked = 0;
  if (!run) { say("there is nothing to take back"); return { back, blocked }; }
  for (const { from, to } of lines.filter(line => line.run === run).reverse()) {
    const old = existsSync(join(data, from)), moved = existsSync(join(data, to));
    if (!moved) { if (!old) say(\`\${to} is gone: somebody took it away\`); continue; }
    if (old) { say(\`\${to} stays: there is a new \${from}\`); blocked += 1; continue; }
    await move(join(data, to), join(data, from));
    await rm(join(data, \`\${to}.why.txt\`), { force: true });
    back += 1;
  }
  if (blocked === 0) await appendFile(journalOf(data), \`\\n\${JSON.stringify({ undone: run })}\`);
  return { back, blocked };
}

// ----- lock.mjs -----
// lock.mjs: one copy at a time (day 3)
import { open, readFile, rm } from "node:fs/promises";

const alive = pid => { try { process.kill(pid, 0); return true; } catch (error) { return error.code === "EPERM"; } };
async function take(path) {
  const file = await open(path, "wx");
  await file.writeFile(JSON.stringify({ pid: process.pid, at: new Date().toISOString() }));
  await file.close();
}

export async function alone(path, work, say) {
  try { await take(path); }
  catch (error) {
    if (error.code !== "EEXIST") throw error;
    let owner = {};
    for (let look = 0; look < 5 && !owner.pid; look += 1) {          // it may be empty for a moment: made, and not yet written
      if (look > 0) await new Promise(ready => setTimeout(ready, 40));
      try { owner = JSON.parse(await readFile(path, "utf8")); } catch { /* look again */ }
    }
    if (Number.isInteger(owner.pid) && alive(owner.pid)) { say(\`another copy (\${owner.pid}) has been working since \${owner.at}\`); return; }
    say("the last copy ended without cleaning up, I take over");
    await rm(path, { force: true });
    await take(path);
  }
  try { await work(); }
  finally { await rm(path, { force: true }); }
}

// ----- log.mjs -----
// log.mjs: a line for each run, a file for each day in Riyadh (day 4)
import { appendFile, mkdir, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

export async function writeLog(folder, entry) {
  const now = new Date(), day = now.toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" });
  await mkdir(folder, { recursive: true });
  await appendFile(join(folder, \`\${day}.jsonl\`), \`\${JSON.stringify({ time: now.toISOString(), ...entry })}\\n\`);
}

export async function lastRun(folder) {
  let names = [];
  try { names = (await readdir(folder)).filter(name => name.endsWith(".jsonl")).sort().reverse(); } catch (error) { if (error.code !== "ENOENT") throw error; }
  for (const name of names) {
    for (const line of (await readFile(join(folder, name), "utf8")).split("\\n").reverse()) {
      try { const entry = JSON.parse(line); if (entry.event === "run") return entry.time; } catch { /* half a line */ }
    }
  }
}`,
  pitfalls: [
    B('ترتيب الملفات بالاسم: ‏`olaya corrected.csv` يسبق `sales.csv`، فيدخل التصحيح ويُرفض الأصل. رتّب بوقت الوصول.', 'Files in the order of their names: `olaya corrected.csv` comes before `sales.csv`, so the correction goes in and the original is refused. Sort them by when they came.'),
    B('كتابة الخطوة في الدفتر بعد النقل. إن قُتل البرنامج بينهما فلن يعرف `undo` بآخر ملف.', 'Writing the step into the journal after the move. If the program is killed between the two, `undo` does not know about the last file.'),
    B('‏`undo` ينظر إلى آخر تشغيل فقط، وآخر تشغيل لم ينقل شيئاً. ابحث عن آخر مرة نُقل فيها ملف.', '`undo` looks only at the last run, and the last run moved nothing. Look for the last one that moved a file.'),
    B('الثقة بـ`Date.parse`: تقبل `2027-02-30` في بعض الأشكال، وأشياء أغرب. حوّل، ثم حوّل عكسياً، وقارن.', 'Trusting `Date.parse`: it takes some forms of `2027-02-30`, and stranger things. Turn it into a number and back, and compare.'),
    B('اسم الفرع من الملف يصير اسم مجلد. قائمة بالفروع المعروفة، وليس فحصاً لما هو ممنوع.', 'The branch in the file becomes the name of a folder. Use a list of the branches that you know, and not a check for what is forbidden.'),
    B('مجلد بيانات غير موجود فتصنعه وتقول `archived: 0`. الخطأ في كتابة المسار يبدو يوماً هادئاً.', 'A data folder that is not there, and you make it and say `archived: 0`. A slip in the path then looks like a quiet day.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconst files = [["b.csv", 20], ["a.csv", 30], ["c.csv", 10]];\nfiles.sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));\nconsole.log(files[0][0]);\n```', 'What is printed?\n\n```js\nconst files = [["b.csv", 20], ["a.csv", 30], ["c.csv", 10]];\nfiles.sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));\nconsole.log(files[0][0]);\n```'), ['c.csv'], B('الوقت أولاً، والاسم يفصل بين متساويين فقط.', 'The time comes first, and the name only settles a draw.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst option = undefined, env = "", usual = "data";\nconsole.log(option ?? (env || usual));\n```', 'What is printed?\n\n```js\nconst option = undefined, env = "", usual = "data";\nconsole.log(option ?? (env || usual));\n```'), ['data'], B('المتغير موجود وفارغ، فنتخطاه بـ`||`. ‏`??` وحدها كانت ستأخذ الفراغ.', 'The variable is there and empty, so the `||` skips it. A `??` alone would have taken the empty text.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst day = "2027-02-30";\nconst time = Date.parse("2027-02-28") + 2 * 86_400_000;\nconsole.log(new Date(time).toISOString().slice(0, 10) === day);\n```', 'What is printed?\n\n```js\nconst day = "2027-02-30";\nconst time = Date.parse("2027-02-28") + 2 * 86_400_000;\nconsole.log(new Date(time).toISOString().slice(0, 10) === day);\n```'), ['false'], B('يومان بعد 28 فبراير هما 2 مارس. ولا يوجد تاريخ يعود إلى 30 فبراير.', 'Two days after 28 February it is 2 March. No date ever comes back as 30 February.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst seen = new Set(["bad.csv", "bad (2).csv"]);\nlet n = 1;\nwhile (seen.has(n === 1 ? "bad.csv" : `bad (${n}).csv`)) n += 1;\nconsole.log(n);\n```', 'What is printed?\n\n```js\nconst seen = new Set(["bad.csv", "bad (2).csv"]);\nlet n = 1;\nwhile (seen.has(n === 1 ? "bad.csv" : `bad (${n}).csv`)) n += 1;\nconsole.log(n);\n```'), ['3'], B('نجرّب الأسماء بالترتيب حتى نجد واحداً ليس لأحد.', 'We try the names one after another until one belongs to nobody.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst steps = ["a", "b", "c"];\nconst back = steps.toReversed();\nconsole.log(back[0] + steps[0]);\n```', 'What is printed?\n\n```js\nconst steps = ["a", "b", "c"];\nconst back = steps.toReversed();\nconsole.log(back[0] + steps[0]);\n```'), ['ca'], B('‏`toReversed` تعطي قائمة جديدة، والأولى تبقى بترتيبها.', '`toReversed` gives a new list, and the first one keeps its order.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = \'{"event":"run"}\\n{"event":"ru\';\nlet good = 0;\nfor (const line of text.split("\\n")) { try { JSON.parse(line); good += 1; } catch {} }\nconsole.log(good);\n```', 'What is printed?\n\n```js\nconst text = \'{"event":"run"}\\n{"event":"ru\';\nlet good = 0;\nfor (const line of text.split("\\n")) { try { JSON.parse(line); good += 1; } catch {} }\nconsole.log(good);\n```'), ['1'], B('السطر الثاني انقطع أثناء كتابته. نتخطاه، ولا نخسر ما قبله.', 'The second line was cut off while it was written. We skip it, and do not lose the one before.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst pause = failures => Math.min(2 ** failures, 30);\nconsole.log([0, 3, 9].map(pause).join(" "));\n```', 'What is printed?\n\n```js\nconst pause = failures => Math.min(2 ** failures, 30);\nconsole.log([0, 3, 9].map(pause).join(" "));\n```'), ['1 8 30'], B('الانتظار يتضاعف مع كل فشل، ثم يقف عند حده.', 'The wait doubles with each failure, and then stops at its limit.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst last = Date.parse("2027-01-01T20:00:00Z");\nconst now = Date.parse("2027-01-02T23:00:00Z");\nconsole.log((now - last) / 3_600_000 > 26 ? "ring" : "quiet");\n```', 'What is printed?\n\n```js\nconst last = Date.parse("2027-01-01T20:00:00Z");\nconst now = Date.parse("2027-01-02T23:00:00Z");\nconsole.log((now - last) / 3_600_000 > 26 ? "ring" : "quiet");\n```'), ['ring'], B('مضت 27 ساعة، والعمل يومي. الصمت هو الخبر.', '27 hours have passed, and the work is a daily one. The silence is the news.'), {}),
    T(B('أي رمز خطأ يأتي حين تنقل ملفاً بـ`rename` إلى قرص آخر؟', 'Which error code comes when you `rename` a file to another disk?'), ['EXDEV'], B('حينها: انسخ، وقارن الحجم، ثم احذف الأصل في الآخر.', 'Then you copy it, compare the sizes, and delete the original last of all.'), {}),
    T(B('أكمل: ‏`open(path, "____")` تصنع ملف القفل، وتفشل إن كان موجوداً.', 'Complete: `open(path, "____")` makes the lock file, and fails if it is there.'), ['wx'], B('السؤال والصنع عمل واحد لا ينقسم، فلا يدخل اثنان معاً.', 'The question and the making are one action, so two never get in together.'), {}),
    T(B('أي رمز خطأ يعطيه القفل حين يسبقك أحد إليه؟', 'Which error code does the lock give when somebody was there before you?'), ['EEXIST'], B('وأي رمز غيره مشكلة حقيقية، فارمه كما هو ولا تخفه.', 'Any other code is a real problem, so throw it as it is.'), {}),
    T(B('كم مرة في اليوم يعمل سطر cron هذا: ‏`0 * * * *`؟', 'How many times a day does this cron line run: `0 * * * *`?'), ['24'], B('الدقيقة صفر من كل ساعة. والنجوم تعني: كل قيمة.', 'At minute zero of every hour. And a star means: each value.'), {}),
    T(B('أي رقم خروج نعطيه لأمر لم نفهمه، كما اتفقنا؟', 'Which exit code do we give for a command that we did not understand, as we agreed?'), ['2'], B('والرقم 1 لعمل فهمناه وفشل. الإعادة قد تنفع هنا ولا تنفع هناك.', 'And 1 is for work that we understood and that failed. Trying again may help there, and not here.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst now = new Date("2027-01-02T22:30:00Z");\nconsole.log(now.toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" }));\n```', 'What is printed?\n\n```js\nconst now = new Date("2027-01-02T22:30:00Z");\nconsole.log(now.toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" }));\n```'), ['2027-01-03'], B('الرياض قبل UTC بثلاث ساعات، فقد بدأ فيها اليوم التالي.', 'Riyadh is three hours ahead of UTC, so the next day has begun there.'), {}),
    T(B('أي تشغيل يعيده `undo` الآن؟\n\n```js\nconst lines = [{ run: 1 }, { run: 2 }, { undone: 2 }];\nconst undone = new Set(lines.map(line => line.undone));\nconsole.log(lines.findLast(line => line.run && !undone.has(line.run)).run);\n```', 'Which run does `undo` take back now?\n\n```js\nconst lines = [{ run: 1 }, { run: 2 }, { undone: 2 }];\nconst undone = new Set(lines.map(line => line.undone));\nconsole.log(lines.findLast(line => line.run && !undone.has(line.run)).run);\n```'), ['1'], B('الثاني عاد من قبل، وسطره في الدفتر يقول ذلك.', 'The second was taken back before, and its line in the journal says so.'), {}),
    T(B('أكمل: ‏`createHash("sha256").update(bytes).digest("____")` لبصمة بأرقام وأحرف من a إلى f.', 'Complete: `createHash("sha256").update(bytes).digest("____")` for a fingerprint in digits and the letters a to f.'), ['hex'], B('هذه كتابة الأعداد بالأساس 16، وكل بايت فيها حرفان.', 'This is how numbers are written in base 16, with two letters for each byte.'), {}),
    Q(B('أداتك لها `plan` و`run` و`undo`. أين تكتب ما يخص كل أمر؟', 'Your tool has `plan`, `run` and `undo`. Where do you write what belongs to each?'), [
      B('كائن: الاسم، ودالته', 'an object: the name and its function'),
      B('ملف منفصل لكل أمر يُشغّل وحده', 'a file for each command, started by itself'),
      B('سلسلة `if` في أعلى الملف', 'a chain of `if` at the top of the file'),
      B('متغيرات بيئة بأسماء الأوامر', 'environment variables named after the commands')
    ], B('فيُطبع منه سطر المساعدة أيضاً، وتُسأل مرة واحدة: هل يوجد أمر بهذا الاسم؟', 'The line of help is printed from it too, and you ask once whether there is a command of that name.')),
    Q(B('لماذا `Object.hasOwn(commands, name)` وليس `commands[name]`؟', 'Why `Object.hasOwn(commands, name)`, and not `commands[name]`?'), [
      B('كي لا يُقبل `toString` أمراً', 'so that `toString` is no command'),
      B('لأنها أسرع مع أوامر كثيرة', 'because it is faster with many commands'),
      B('كي تُقبل الأحرف الكبيرة أيضاً', 'so that capital letters are taken too'),
      B('لأن `commands[name]` ترمي خطأ', 'because `commands[name]` throws an error')
    ], B('كل كائن يرث أسماء لم تكتبها. ونحن نسأل عن أوامرنا فقط.', 'Each object inherits names that you did not write. We ask only for our own commands.')),
    Q(B('شخص كتب `--setle 10`. ما أفضل جواب؟', 'Somebody typed `--setle 10`. What is the best answer?'), [
      B('رقم الخروج 2، والاسم الصحيح', 'the exit code 2, and the right name'),
      B('نعمل بالقيمة المعتادة 60', 'we work with the usual value of 60'),
      B('نعمل بـ10، فالقصد واضح', 'we work with 10, for the wish is clear'),
      B('نطبع كل المكدس كي يرى', 'we print the whole stack, so that they see')
    ], B('أداة تتجاهل خياراً تعمل شيئاً لم يُطلب منها، بلا أن يعرف أحد.', 'A tool that ignores an option does what nobody asked for, and nobody knows.')),
    Q(B('أين تحفظ أداة مثبتة على مستوى الجهاز إعداد كل مستخدم؟', 'Where does a tool that is installed for the whole computer keep the setting of each user?'), [
      B('في مجلد ذلك المستخدم', 'in the home folder of that user'),
      B('بجانب ملفات الأداة نفسها', 'next to the files of the tool itself'),
      B('في المجلد الذي يقف فيه', 'in the folder in which they stand'),
      B('في مجلد مؤقت على الجهاز', 'in a temp folder on the computer')
    ], B('ملفات الأداة تُستبدل مع كل تحديث، ومكان الوقوف يتغيّر كل ساعة.', 'The files of the tool are replaced with each update, and where one stands changes every hour.')),
    Q(B('لماذا تستعمل `plan` و`run` الدالة نفسها؟', 'Why do `plan` and `run` use the same function?'), [
      B('كي يحدث ما قالته الخطة', 'so that what the plan said is what happens'),
      B('كي يعمل `run` أسرع', 'so that `run` is faster'),
      B('لأن Node تمنع دالتين متشابهتين', 'because Node forbids two functions that are alike'),
      B('كي لا نحتاج إلى دفتر', 'so that we need no journal')
    ], B('طريقان منفصلان يفترقان مع أول تعديل، وتصير الخطة كلاماً.', 'Two separate ways part with the first change, and then the plan is only talk.')),
    Q(B('في الخطة سطران إلى `archive/olaya/2027-01-02.csv`. متى يُكشف هذا؟', 'The plan has two lines that lead to `archive/olaya/2027-01-02.csv`. When does that come out?'), [
      B('قبل أن يتحرك أي ملف', 'before any file moves'),
      B('حين يرمي `rename` خطأ', 'when `rename` throws an error'),
      B('في `undo`، عند العودة', 'in `undo`, on the way back'),
      B('في السجل، صباح الغد', 'in the log, tomorrow morning')
    ], B('‏`rename` تكتب فوق الملف الموجود بلا أي خطأ. فافحص الخطة كلها أولاً.', '`rename` writes over a file that is there without any error. So check the whole plan first.')),
    Q(B('لماذا نعود من آخر خطوة إلى أولها؟', 'Why do we go back from the last step to the first?'), [
      B('قد تعتمد خطوة على التي قبلها', 'a step may depend on the one before it'),
      B('آخر خطوة أسرع في القراءة', 'the last step is faster to read'),
      B('الدفتر يُكتب من الأسفل', 'the journal is written from the bottom'),
      B('كي يبقى وقت التعديل كما هو', 'so that the time of the change stays')
    ], B('إن انتقل `b` إلى مكان تركه `a`، فلا بد أن يخرج منه أولاً.', 'If `b` went to a place that `a` had left, it has to get out of there first.')),
    Q(B('يحذف سطر الأرشيف ما مضى عليه 90 يوماً. ما أهم شرط؟', 'A line of the archive deletes what is older than 90 days. What matters most?'), [
      B('أن يحذف ما تعرف اسمه وشكله فقط', 'that it deletes only names of a form that you know'),
      B('أن يعمل في الليل لا في النهار', 'that it works at night and not by day'),
      B('أن يحذف الأكبر قبل الأصغر', 'that it deletes the largest before the smallest'),
      B('أن يكتب كل اسم بأحرف كبيرة', 'that it writes each name in capital letters')
    ], B('رأينا ملف عقد حُذف لأن قراءة التاريخ كانت متساهلة. ما لا تعرفه اتركه.', 'We saw a contract deleted because the reading of dates was too kind. Leave what you do not know.')),
    Q(B('يعمل البرنامج بيدك، ولا يعمل من جدول المهام. أين تنظر أولاً؟', 'The program works by hand, and not from the task scheduler. Where do you look first?'), [
      B('مجلد العمل والمسارات', 'at the working folder and the paths'),
      B('إصدار نظام التشغيل', 'at the version of the system'),
      B('سرعة المعالج في الليل', 'at the speed of the processor at night'),
      B('حجم ملف البرنامج', 'at the size of the program file')
    ], B('المهمة تبدأ في مجلد آخر، وبلا ما أضافه طرفك إلى `PATH`.', 'A task begins in another folder, and without what your terminal added to `PATH`.')),
    Q(B('قُطعت الكهرباء وبقي ملف القفل. ماذا يفعل التشغيل التالي؟', 'The power went, and the lock file is still there. What does the next run do?'), [
      B('يسأل: هل صاحب الرقم حي؟', 'it asks whether the owner of the number is alive'),
      B('يحذف القفل دائماً ويبدأ', 'it always deletes the lock, and begins'),
      B('يتوقف حتى يحذفه إنسان', 'it stops until a person deletes it'),
      B('ينتظر ساعة ثم يحاول', 'it waits for an hour, and tries again')
    ], B('حذف دائم يجعل القفل بلا معنى، وانتظار إنسان يوقف العمل ليالي.', 'To delete it always makes the lock worth nothing, and to wait for a person stops the work for nights.')),
    Q(B('كان الحاسوب مطفأ ساعة الموعد. كيف لا يضيع المساء؟', 'The computer was off at the hour. How is that evening not lost?'), [
      B('البرنامج يكمل من آخر ما تم', 'it goes on from what was done last'),
      B('نضع موعدين في الساعة نفسها', 'we set two times within the same hour'),
      B('نكتب الموعد بتوقيت UTC', 'we write the time in UTC'),
      B('نزيد أطول مدة للعمل', 'we allow the work more time')
    ], B('من يسأل «ما الذي لم يُعمل بعد؟» لا يهمه كم مساءً فات.', 'Whoever asks “what is not done yet?” does not care how many evenings were missed.')),
    Q(B('لماذا ينتهي التشغيل الثاني بـ0 حين يجد القفل؟', 'Why does the second run end with 0 when it finds the lock?'), [
      B('لم يفشل شيء: غيره يعمل الآن', 'nothing failed: another one is at work'),
      B('لأن 1 محجوز لـ`Ctrl+C`', 'because 1 is kept for `Ctrl+C`'),
      B('كي يحذف الجدول المهمة', 'so that the scheduler deletes the task'),
      B('لأن القفل يمحو رقم الخروج', 'because the lock wipes out the exit code')
    ], B('رقم آخر يرسل إنذاراً كاذباً كل مرة يطول فيها العمل. ويقول السبب على `stderr`.', 'Another number sends a false alarm each time the work takes long. And it says why on `stderr`.')),
    Q(B('أي سطر يفيدك أكثر في الصباح؟', 'Which line helps you most in the morning?'), [
      B('`failed name=malqa.csv line=14`', '`failed name=malqa.csv line=14`'),
      B('`something went wrong, sorry!!`', '`something went wrong, sorry!!`'),
      B('`start ok ok ok ok end ok ok`', '`start ok ok ok ok end ok ok`'),
      B('`ERROR ERROR ERROR at 03:00`', '`ERROR ERROR ERROR at 03:00`')
    ], B('على أي شيء، وأين. الباقي يقول إن شيئاً حدث فقط.', 'It says on which thing, and where. The others only say that something happened.')),
    Q(B('لماذا يحمل كل سطر رقم التشغيل؟', 'Why does each line carry the ID of its run?'), [
      B('لنفصل سطور تشغيلين متداخلين', 'to tell apart the mixed lines of two runs'),
      B('لنعرف كم سطراً في الملف', 'to know how many lines the file has'),
      B('ليصير الملف أصغر بعد الضغط', 'to make the file smaller when it is packed'),
      B('لأن JSON تطلب رقماً أولاً', 'because JSON wants a number first')
    ], B('بحث واحد عن الرقم يعطي قصة مرة واحدة من أولها إلى آخرها.', 'One search for the ID gives the story of one run from beginning to end.')),
    Q(B('الأداة ترسل رسالة كل مساء: «تم بنجاح». ما عيبها؟', 'The tool sends a message each evening: “all went well”. What is wrong with that?'), [
      B('لا يلاحظ أحد يوماً لا تأتي فيه', 'nobody notices the day on which it does not come'),
      B('تمنع وصول الرسائل المهمة', 'it keeps important messages from arriving'),
      B('تجعل السجل أكبر مما يجب', 'it makes the log larger than it should be'),
      B('تحتاج إلى قفل خاص بها', 'it needs a lock of its own')
    ], B('الأفضل أن ينبهك برنامج آخر حين يطول الصمت، وأن تسكت هي.', 'It is better if another program tells you when the silence gets long, and this one is quiet.')),
    Q(B('كتبت الطلب كله في السجل للبحث عن خطأ. ما الخطر؟', 'You wrote the whole request into the log to look for a fault. What is the danger?'), [
      B('فيه مفتاح أو هاتف عميل', 'it has a key or a customer\'s phone in it'),
      B('يصير الطلب نفسه أبطأ', 'the request itself gets slower'),
      B('تضيع الأحرف العربية منه', 'the Arabic letters in it get lost'),
      B('يُرسل الطلب مرة ثانية', 'the request is sent a second time')
    ], B('السجل يُنسخ ويُرسل لمن يساعد. اكتب رقم الطلب وما يلزم فقط.', 'A log is copied, and sent to whoever helps. Write the number of the order and only what is needed.')),
    Q(B('أفضل طريقة لتعرف أن ملفاً اكتمل؟', 'What is the best way to know that a file is complete?'), [
      B('أن يقول ذلك من كتبه', 'the one who wrote it says so'),
      B('أن يكون أكبر من صفر', 'it is larger than zero'),
      B('أن يصل حدث `change`', 'a `change` event comes'),
      B('أن تُفتح قراءته بلا خطأ', 'it can be opened without an error')
    ], B('باسم يتغيّر في الآخر، أو بسطر أخير مثل `END,2`. والهدوء تخمين.', 'With a name that changes at the end, or a last line such as `END,2`. That it is quiet is a guess.')),
    Q(B('ملفان، وبصمتهما واحدة. ماذا تعرف؟', 'Two files have one fingerprint. What do you know?'), [
      B('محتواهما واحد', 'their content is the same'),
      B('اسماهما متشابهان', 'their names are alike'),
      B('أُرسلا في يوم واحد', 'they were sent on one day'),
      B('حجمهما فقط واحد', 'only their size is the same')
    ], B('البصمة تُحسب من كل حرف، ولا تعرف الاسم ولا الوقت.', 'The fingerprint is worked out from every letter, and knows neither name nor time.')),
    Q(B('ملف واحد تالف في أول المجلد، ولم يدخل أي فرع منذ يومين. لماذا؟', 'One broken file is the first in the folder, and no branch has come in for two days. Why?'), [
      B('خطؤه يوقف الحلقة كلها', 'its error stops the whole loop'),
      B('حجمه ملأ القرص كله', 'its size filled the whole disk'),
      B('بصمته تساوي كل الملفات', 'its fingerprint is that of all files'),
      B('القفل يخص هذا الملف', 'the lock belongs to this file')
    ], B('‏`try` لكل ملف وحده، والتالف يخرج إلى `failed` ومعه السبب.', 'Give each file a `try` of its own, and the broken one goes out to `failed` with its reason.')),
    Q(B('في خدمة تعمل شهوراً، أين تحسب تاريخ اليوم؟', 'In a service that runs for months, where do you work out the date of today?'), [
      B('داخل كل جولة', 'inside each round'),
      B('في أول سطر من الملف', 'on the first line of the file'),
      B('في ملف الإعدادات', 'in the settings file'),
      B('مرة واحدة عند التثبيت', 'once, when it is installed')
    ], B('ما حُسب عند البدء يبقى كما هو، واليوم يتغيّر في منتصف الليل.', 'What was worked out at the start stays as it is, and the day changes at midnight.')),
    Q(B('في المشروع: لماذا `taken` داخل الخطة؟', 'In the project: why is there a `taken` inside the plan?'), [
      B('ملفان من المساء نفسه لمكان واحد', 'two files of one evening may want one place'),
      B('لنعرف كم ملفاً في الأرشيف', 'to know how many files the archive has'),
      B('كي تُقرأ الملفات مرة واحدة', 'so that the files are read only once'),
      B('لأن القفل يحتاج إلى قائمة', 'because the lock needs a list')
    ], B('الأول لم ينتقل بعد، فلا يراه الثاني على القرص. الخطة وحدها تعرف.', 'The first has not moved yet, so the second does not see it on the disk. Only the plan knows.')),
    Q(B('كتبت `--data D:\\salse` بدل `sales`. ما السلوك السليم؟', 'You typed `--data D:\\salse` and not `sales`. What is the right behaviour?'), [
      B('خطأ فيه المسار، ورقم 1', 'an error with the path in it, and a 1'),
      B('يصنع المجلد ويقول `archived: 0`', 'it makes the folder and says `archived: 0`'),
      B('يعمل على المجلد المعتاد', 'it works on the usual folder'),
      B('يبحث عن اسم قريب ويعمل به', 'it looks for a name close to it, and uses it')
    ], B('‏`archived: 0` تبدو يوماً هادئاً، وتبقى كذلك أسابيع.', '`archived: 0` looks like a quiet day, and keeps looking like one for weeks.')),
    Q(B('لماذا تبدأ المسارات في الدفتر من مجلد البيانات، وليس من `C:\\\\`؟', 'Why do the paths in the journal begin at the data folder, and not at `C:\\\\`?'), [
      B('كي يعمل `undo` بعد نقل المجلد', 'so that `undo` works after the folder moved'),
      B('لأن `rename` تمنع المسار الكامل', 'because `rename` forbids a full path'),
      B('كي يكون ملف الدفتر أصغر', 'so that the journal file is smaller'),
      B('لأن JSON لا تقبل `C:`', 'because JSON does not take a `C:`')
    ], B('يُجمع المسار الكامل لحظة العمل، من المكان الذي فيه المجلد اليوم.', 'The full path is put together at the moment of the work, from where the folder is today.')),
    O(B('رتّب ما يفعله `run` في المشروع.', 'Put in order what `run` does in the project.'), [
      B('يأخذ القفل', 'it takes the lock'),
      B('يحسب الخطة كلها', 'it works out the whole plan'),
      B('يكتب الخطوة في الدفتر', 'it writes the step into the journal'),
      B('ينقل الملف', 'it moves the file'),
      B('يكتب سطر السجل', 'it writes the line in the log'),
      B('يترك القفل', 'it lets go of the lock')
    ], B('القفل قبل الخطة: خطة حُسبت والآخر يعمل صارت قديمة.', 'The lock comes before the plan: a plan made while another one works is already old.'))
  ]
};
