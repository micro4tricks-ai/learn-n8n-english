// JavaScript week 22, day 5 — Apps Script as a program that others depend on: a core that runs on your computer, clasp and the two copies, knowing that it failed (and that it was silent), functions for cells, and where Apps Script ends.
// Checked against the Apps Script documentation on 2027-01-02 (clasp, deployments, logging, custom functions). clasp itself was not run: it needs a Google account.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كود يعتمد عليه غيرك', 'Code that others depend on'),
  goal: B('تفصل قلباً يُختبر على جهازك، وتنقل الملفات بـ clasp بلا أن تمحو عمل أحد، وتعرف بالعطل في يومه وبالصمت أيضاً، وتعطي الخلايا دالة صحيحة، وتعرف متى تترك الجدول.',
        'You take out a core that is tested on your computer, move the files with clasp without wiping out the work of others, learn of a failure on the same day and of silence too, give cells a right function, and know when to leave the sheet.'),
  learn: [
    L(B('قلب بلا Google', 'A core without Google'),
      B('كودك الآن مئتا سطر، وكل دالة فيها تقرأ من الجدول وتحسب وتكتب. لتجرّب الحساب وحده يجب أن تفتح جدولاً وتملأه. فلا يجرّبه أحد.\n\nافصلها كما فصلت كل شيء في هذه الرحلة:\n\n- **القلب** (`core.gs`): يأخذ قيماً ويعيد قيماً. لا كلمة `App` فيه. كل القرارات هنا.\n- **القشرة** (`shell.gs`): تقرأ من Google، وتنادي القلب، وتكتب. لا قرار فيها.\n\nسؤال واحد يكشف المكان: **هل أستطيع أن أختبره بلا جدول؟**\n\n**ولا يوجد `export`.** كل ملفات المشروع في مكان واحد مشترك. فكيف يقرأ الاختبار على جهازك ملف `.gs`؟ شغّله في غرفة، ثم خذ منها الدالة. ‏`google.run({ "core.gs": … }, "totals_", rows)` تفعل ذلك، أو `node:vm` في سطرين.\n\n**ثلاثة أخطاء يصنعها المكان المشترك:**\n\n1. **اسمان متشابهان.** دالتان باسم `format_` في ملفين: لا خطأ، والأخيرة تفوز. وملف جديد قد يكسر ملفاً قديماً لم يلمسه أحد.\n2. **ترتيب الملفات.** ‏`const VAT = rates_().vat` في أعلى ملف يأتي قبل الملف الذي فيه `rates_`… اجعل أعلى الملف للثوابت البسيطة، والباقي داخل دوال.\n3. **عمل في أعلى الملف.** سطر يقرأ الجدول خارج أي دالة يعمل **في كل تشغيل**: مع كل `onEdit`، وكل خلية.\n\nوالاختبار في الأسفل يفحص الثلاثة في ثانية.',
        'Your code has two hundred lines by now, and each function in it reads from the sheet, calculates and writes. To try the calculation alone you have to open a sheet and fill it. So nobody tries it.\n\nTake it apart, as you have done with everything on this journey:\n\n- **The core** (`core.gs`): takes values and returns values. There is no word with `App` in it. All decisions are in here.\n- **The shell** (`shell.gs`): reads from Google, calls the core, and writes. There is no decision in it.\n\nOne question shows you where something belongs: **can I test it without a sheet?**\n\n**And there is no `export`.** All files of the project share one place. So how does a test on your computer read a `.gs` file? Run it in a room, and then take the function out. `google.run({ "core.gs": … }, "totals_", rows)` does that, or `node:vm` in two lines.\n\n**Here are three mistakes that come from the shared place:**\n\n1. **Two equal names.** Two functions called `format_` in two files: no error, and the last one wins. A new file may break an old one that nobody touched.\n2. **The order of the files.** A `const VAT = rates_().vat` at the top of a file that comes before the one with `rates_`… Keep the top of a file for simple constants, and all else inside functions.\n3. **Work at the top of a file.** A line outside of any function that reads the sheet runs **in every run**: with each `onEdit`, and each cell.\n\nThe check below looks for all three in a second.'),
      `import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { makeGoogle } from "./google.mjs";

const files = Object.fromEntries(["core.gs", "shell.gs"].map(name => [name, readFileSync(name, "utf8")]));

// 1. the core, without a sheet
const core = rows => JSON.parse(JSON.stringify(makeGoogle().run({ "core.gs": files["core.gs"] }, "totals_", rows)));      // a list from another room is not “deepEqual” to ours, so copy it
assert.deepEqual(core([]), []);
assert.deepEqual(core([{ branch: "Olaya", total: 0.1 }, { branch: "Olaya", total: 0.2 }, { branch: "Malqa", total: 9, state: "cancelled" }]), [{ branch: "Olaya", total: 0.3 }]);
// 2. the shell, once, in the small Google
const google = makeGoogle({ sheets: { Orders: [["order", "branch", "total", "state"], ["MK-1", "Olaya", 50, ""], ["MK-2", "Malqa", 92, ""]], Totals: [["old"], ["old"], ["old"], ["old"]] } });
google.run(files, "writeTotals");
assert.deepEqual(google.grid("Totals"), [["branch", "total"], ["Malqa", 92], ["Olaya", 50]]);
console.log("core and shell: fine");

// 3. what the shared place can break
function checkFiles(files) {
  const problems = [], seen = new Map();
  for (const [file, text] of Object.entries(files)) {
    for (const [, name] of text.matchAll(/^(?:async )?(?:function|const|let|class) (\\w+)/gm)) { if (seen.has(name)) problems.push(\`\${name} is in \${seen.get(name)} and in \${file}\`); seen.set(name, file); }
    const top = text.split("\\n").filter(line => /^\\S/.test(line) && !/^(\\/\\/|\\/\\*|function|\\})/.test(line));
    for (const line of top) if (/\\b\\w+App\\.|Service\\./.test(line.replace(/=>.*$/, ""))) problems.push(\`\${file} talks to Google outside of a function: \${line.slice(0, 50)}\`);
  }
  return problems;
}
console.log(checkFiles(files));
console.log(checkFiles({ ...files, "new.gs": 'const book = SpreadsheetApp.getActive();\\nconst open_ = () => SpreadsheetApp.getActive();\\nfunction totals_(rows) { return rows.length; }' }));`,
      B('أضاف سامي ملفاً فيه دالة `format_`. وفي المساء خرجت كل الأسعار في الرسائل تواريخ.', 'Sami added a file with a function `format_`. In the evening all prices in the mails came out as dates.'), { node: 1, files: { 'core.gs': '// core.gs: no Google in here. It takes values and returns values\nfunction totals_(rows) {\n  const byBranch = {};\n  for (const { branch, total, state } of rows) {\n    if (state === "cancelled") continue;\n    byBranch[branch] = (byBranch[branch] || 0) + Math.round(total * 100);\n  }\n  return Object.entries(byBranch).map(([branch, halalas]) => ({ branch, total: halalas / 100 })).sort((a, b) => b.total - a.total || a.branch.localeCompare(b.branch));\n}', 'shell.gs': '// shell.gs: only Google in here. Nothing to work out, and so nothing much to test\nfunction writeTotals() {\n  const book = SpreadsheetApp.getActive(), [, ...rows] = book.getSheetByName("Orders").getDataRange().getValues();\n  const totals = totals_(rows.map(([order, branch, total, state]) => ({ order, branch, total, state })));\n  const sheet = book.getSheetByName("Totals");\n  sheet.clearContents();\n  sheet.getRange(1, 1, totals.length + 1, 2).setValues([["branch", "total"], ...totals.map(one => [one.branch, one.total])]);\n}' } }),
    L(B('الملفات على جهازك: clasp', 'The files on your computer: clasp'),
      B('المحرّر في المتصفح جيد لعشرين سطراً. بعدها تريد Git، واختبارات، ومحررك. ‏`clasp` أداة من Google تنقل الملفات بين الاثنين:\n\n```text\nnpm install -g @google/clasp\nclasp login                       # opens the browser, once\nclasp clone <script id>           # the files come to this folder\nclasp push                        # your files go to Google, and replace what is there\nclasp pull                        # the other way round\n```\n\nورقم المشروع في Project Settings. ويجب أن تسمح لـ Apps Script API أولاً، في إعدادات حسابك هناك.\n\n**مكانان للكود، وواحد منهما يُمحى.** ‏`push` يضع ملفاتك مكان ما هناك، **كلها**، ولا يدمج. أصلح سامي سطراً في المتصفح ظهراً، ودفعتَ أنت مساءً؟ ضاع إصلاحه. وهي المشكلة نفسها التي رأيتها مع n8n في الأسبوع الماضي.\n\nفاتفقوا: **المصدر هو Git**، والمتصفح للقراءة وللحالات الطارئة. وقبل كل `push`:\n\n```text\ngit status          # everything of mine is committed\nclasp pull          # bring what is there\ngit diff            # is there something that is not mine?\n```\n\nإن ظهر فرق فهو إصلاح أحدهم. احفظه في Git أولاً.\n\n**ملفان، واحد منهما سر:**\n\n- ‏`.clasp.json`: رقم المشروع.\n- ‏`~/.clasprc.json`: **مفتاح دخول إلى حسابك**. لا يدخل Git، ولا يُرسل لأحد. وثائق Google تقول: عامله كسر.\n\n**ونسختان للعمل:** جدول للتجربة وجدول حقيقي، ولكل منهما مشروع ورقم. والفرق بينهما **في Properties فقط**: العناوين و`MAIL_TO`. والكود نفسه حرفاً بحرف.\n\n**والعودة إلى الأمس:** ‏`clasp version "VAT fixed"` تصنع نسخة ثابتة لها رقم. والنشر يشير إلى رقم: غيّر الرقم فتعود في دقيقة.',
        'The editor in the browser is good for twenty lines. After that you want Git, tests, and your own editor. `clasp` is a tool by Google that moves the files between the two:\n\n```text\nnpm install -g @google/clasp\nclasp login                       # opens the browser, once\nclasp clone <script id>           # the files come to this folder\nclasp push                        # your files go to Google, and replace what is there\nclasp pull                        # the other way round\n```\n\nThe id of the project is in its Project Settings. And first you have to allow the Apps Script API, in the settings of your account there.\n\n**There are two places for the code, and one of them gets wiped out.** `push` puts your files in place of what is there, **all of them**, and does not merge. Sami fixed a line in the browser at noon, and you pushed in the evening? The fix is gone. It is the same trouble that you saw with n8n last week.\n\nSo agree on this: **Git is the source**, and the browser is for reading and for emergencies. And before each `push`:\n\n```text\ngit status          # everything of mine is committed\nclasp pull          # bring what is there\ngit diff            # is there something that is not mine?\n```\n\nIf there is a difference, it is somebody\'s fix. Keep it in Git first.\n\n**There are two files, and one of them is a secret:**\n\n- `.clasp.json`: the id of the project.\n- `~/.clasprc.json`: **a key to your account**. It does not go into Git, and is not sent to anybody. The documentation of Google says to treat it as a secret.\n\n**And two copies for work:** a sheet for trying and a real sheet, each with its own project and id. The difference between them is **in the properties only**: the addresses, and `MAIL_TO`. The code is the same, letter by letter.\n\n**And back to yesterday:** `clasp version "VAT fixed"` makes a fixed version with a number. A deployment points to a number: change the number, and you are back in a minute.'),
      `// what has to be decided before a push. mine: my files. there: what clasp pull would bring. base: what both had after the last push
function beforePush({ mine, there, base }) {
  const say = [];
  for (const name of new Set([...Object.keys(mine), ...Object.keys(there), ...Object.keys(base)])) {
    const [a, b, c] = [mine[name], there[name], base[name]];
    if (b === c || a === b) continue;                                       // nobody changed it there, or both did the same
    say.push(\`\${name}: \${c === undefined ? "somebody made it there" : b === undefined ? "somebody deleted it there" : a === c ? "changed there, and not by you" : "changed on BOTH sides"}\`);
  }
  return say;
}
const base = { "core.gs": "VAT = 0.15", "mail.gs": "to = huda", "old.gs": "x" };
const show = (title, { mine = base, there = base }) => console.log(title.padEnd(22), beforePush({ mine, there, base }).join(" | ") || "push is safe");

show("only I changed:", { mine: { ...base, "core.gs": "VAT = 0.15; round()" } });
show("Sami fixed at noon:", { mine: { ...base, "core.gs": "VAT = 0.15; round()" }, there: { ...base, "mail.gs": "to = omar" } });
show("both, the same file:", { mine: { ...base, "core.gs": "mine" }, there: { ...base, "core.gs": "theirs" } });
show("both, the same fix:", { mine: { ...base, "core.gs": "same" }, there: { ...base, "core.gs": "same" } });
show("a file that is new:", { there: { ...base, "quick.gs": "fix()" } });

// what may not get into Git
const IGNORE = [".clasprc.json", ".clasp.json", "node_modules/"];
const inGit = ["core.gs", "appsscript.json", ".clasprc.json"];
console.log("must not be in Git:", inGit.filter(name => IGNORE.includes(name)).join(", "));`,
      B('وضعوا `.clasprc.json` في مستودع عام «ليعمل البناء». وفيه مفتاح الحساب الذي عليه كل جداول الشركة.', 'They put `.clasprc.json` into a public repository “so that the build works”. In it was the key to the account with all sheets of the company.'), { node: 1 }),
    L(B('متى تعرف أنه توقف؟', 'When do you find out that it stopped?'),
      B('موعد الصباح فشل يوم الأحد. Google أرسل ملخصاً إلى حساب المتجر، ولا أحد يقرأ بريده. وعرفت هدى يوم الخميس.\n\n**غلاف واحد حول كل دالة يشغّلها موعد:**\n\n```js\nfunction morning() { job_("morning", () => { … }); }\n```\n\nوالغلاف يفعل ثلاثة أشياء:\n\n1. **سطر في ورقة `Log`**: متى، وأي عمل، وكم ثانية، وكم صفاً، أو الخطأ.\n2. **عند الفشل: رسالة إلى من يستطيع أن يفعل شيئاً.** مرة في اليوم لكل عمل، لا كل خمس دقائق. مئتا رسالة متشابهة تُحذف معاً، ومعها المهمة.\n3. **يرمي الخطأ من جديد**، ليبقى أحمر في صفحة Executions.\n\n**وما في السجل؟** الأرقام والمعرّفات. لا هواتف ولا عناوين ولا أسرار: يقرؤه كل من يفتح الجدول. واحذف القديم: أبقِ آخر 500 سطر.\n\n**والأصعب: الصمت.** حُذف الموعد، أو أُغلق الحساب. لا خطأ، لأنه **لا شيء يعمل**. فلا يستطيع الكود أن يخبرك. يجب أن يلاحظ **شيء آخر**:\n\n- آخر نجاح لكل عمل في خلية، وبجانبها صيغة: إن مر يومان، صارت حمراء. يراها من يفتح الجدول.\n- وأفضل: n8n يسأل كل صباح «متى آخر نجاح؟» ويشتكي. ذلك نظام آخر، فلا يموت الاثنان معاً.\n\n**وصفحة Executions** في المحرّر فيها كل تشغيل بوقته ونتيجته وما طبعته `console`. انظر إليها أولاً عند كل شكوى: هل عمل أصلاً؟ لكنها لا تبقى طويلاً، فالورقة هي ذاكرتك.',
        'The morning trigger failed on Sunday. Google sent a summary to the account of the shop, and nobody reads that mailbox. Huda found out on Thursday.\n\n**One wrapper around each function that a trigger runs:**\n\n```js\nfunction morning() { job_("morning", () => { … }); }\n```\n\nAnd the wrapper does three things:\n\n1. **A line in a sheet `Log`**: when, which job, how many seconds, how many rows, or the error.\n2. **After a failure: a mail to somebody who can do something.** Once a day for each job, and not every five minutes. Two hundred equal mails are deleted together, and the important one with them.\n3. **It throws the error again**, so that it stays red on the page Executions.\n\n**And what is in the log?** Numbers and ids. No phones, no addresses and no secrets: everybody who opens the sheet reads it. And drop the old lines: keep the last 500.\n\n**And the hardest of all is silence.** The trigger was deleted, or the account closed. There is no error, for **nothing runs**. So the code cannot tell you. **Something else** has to notice:\n\n- The last success of each job is in a cell, with a formula next to it: after two days it turns red. Whoever opens the sheet sees it.\n- Better: n8n asks each morning “when was the last success?”, and complains. That is another system, so the two do not die together.\n\n**And the page Executions** in the editor has each run with its time, its result, and what `console` printed. Look there first with each complaint: did it run at all? But it does not stay for long, so the sheet is your memory.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
function job_(name, work) {
  const start = Date.now(), log = SpreadsheetApp.getActive().getSheetByName("Log"), store = PropertiesService.getScriptProperties();
  const line = (result, text) => { log.appendRow([new Date(start), name, Math.round((Date.now() - start) / 1000), result, text]); if (log.getLastRow() > 501) log.deleteRow(2); };
  try {
    const result = work();
    line("ok", String(result ?? ""));
    store.setProperty("ok:" + name, String(Date.now()));
    return result;
  } catch (error) {
    line("FAILED", error.message);
    const today = Utilities.formatDate(new Date(), "Asia/Riyadh", "yyyy-MM-dd");
    if (store.getProperty("told:" + name) !== today) {
      store.setProperty("told:" + name, today);
      MailApp.sendEmail("huda@mokha.test", "“" + name + "” did not work", error.message + "\\\\n\\\\nLook at the sheet Log. This is the only mail about it today.");
    }
    throw error;
  }
}
function collect() { job_("collect", () => { const response = UrlFetchApp.fetch("https://swift.test/states"); return JSON.parse(response.getContentText()).length + " parcels"; }); }
function setUp() { ScriptApp.newTrigger("collect").timeBased().everyHours(1).create(); }
function silent(hours) {                                                         // n8n asks this through doGet
  const at = Number(PropertiesService.getScriptProperties().getProperty("ok:collect") ?? 0);
  return Date.now() - at > hours * 3600000 ? "collect has been silent for " + Math.floor((Date.now() - at) / 3600000) + " hours" : "fine";
}\`;
let down = false;
const google = makeGoogle({ now: new Date("2027-01-03T05:30:00+03:00"), sheets: { Log: [["at", "job", "seconds", "result", "text"]] }, answer: () => (down ? { status: 503, body: "busy" } : { body: [1, 2, 3] }) });
const HOUR = 3_600_000;
google.run(code, "setUp");
google.pass(code, 3 * HOUR); down = true; const red = google.pass(code, 30 * HOUR);
console.log("failures:", red.length, "| mails:", google.mails.length, "|", google.mails[0].subject);
console.log("asked:", google.run(code, "silent", 24));
down = false; google.pass(code, 2 * HOUR);
console.log("asked:", google.run(code, "silent", 24));
google.triggers.length = 0;                                                      // the account was closed
console.log("failures in two days:", google.pass(code, 48 * HOUR).length, "| asked:", google.run(code, "silent", 24));
console.log(google.grid("Log").slice(1, 5).map(row => row.slice(1).join(" ").slice(0, 60)).join("\\n"));`,
      B('أمسكوا كل خطأ بـ`catch` فارغة «ليبقى نظيفاً». فبقي نظيفاً ستة أسابيع، ولم يصل طلب واحد.', 'They caught each error with an empty `catch` “to keep it clean”. It stayed clean for six weeks, and not one order got through.'), { node: 1 }),
    L(B('دالة لخلية', 'A function for a cell'),
      B('هدى تكتب في الخلايا، لا في القوائم. تستطيع أن تعطيها دالة مثل `SUM`، من صنعك:\n\n```js\n/**\n * The price with VAT.\n * @param {number} price A price, or a range of prices.\n * @return {number} The price with 15% on top.\n * @customfunction\n */\nfunction WITHVAT(price) { … }\n```\n\nفتكتب في الخلية `=WITHVAT(C2)`. والتعليق فوقها يظهر لها وهي تكتب.\n\n**لكن الخلية غرفة ضيقة:**\n\n- **خلية واحدة تعطي قيمة، ومدى يعطي شبكة.** ‏`=WITHVAT(C2:C500)` تصل `[[92], [110], …]`. اقبل الاثنين.\n- **تعيد قيمة فقط.** لا تكتب في خلية أخرى، ولا ترسل. وإن أعادت شبكة انسكبت تحتها، إن كان المكان فارغاً.\n- **30 ثانية**، ولا إذن.\n- **لا تُحسب من جديد إلا إن تغيّر ما أعطيتها.** دالة تقرأ ورقة `Prices` من داخلها لا تعلم أن السعر تغيّر، فتبقى على القديم. أعطها الأسعار **معاملاً**: ‏`=COST(A2, Prices!A:B)`.\n- ولا تقبل `NOW()` ولا `RAND()`.\n\n**500 خلية هي 500 تشغيل.** كل خلية تفتح غرفة جديدة. أما `=WITHVAT(C2:C500)` في خلية واحدة فتشغيل واحد. اقبل المدى دائماً.\n\n**والفارغ:** المدى أطول من البيانات. الخلية الفارغة `""`، فأعد `""`، لا صفراً. وإلا امتلأ العمود أصفاراً.\n\n**والخطأ:** ‏`throw new Error("…")` تظهر `#ERROR!` في الخلية، ونصها عند الوقوف عليها. وهذا أفضل من رقم خاطئ.\n\n**وقبل كل ذلك:** هل تكفي صيغة عادية؟ وللمكرر منها **named function** من Google Sheets: بلا كود، وأسرع، وبلا حصة. الكود لما لا تستطيعه الصيغ.',
        'Huda writes into cells, and not into menus. You can offer a function such as `SUM`, made by you:\n\n```js\n/**\n * The price with VAT.\n * @param {number} price A price, or a range of prices.\n * @return {number} The price with 15% on top.\n * @customfunction\n */\nfunction WITHVAT(price) { … }\n```\n\nThen the cell gets `=WITHVAT(C2)`. And the comment above the function is shown while typing.\n\n**But a cell is a narrow room:**\n\n- **One cell gives a value, and a range gives a grid.** With `=WITHVAT(C2:C500)` you get `[[92], [110], …]`. Take both.\n- **It only returns a value.** It does not write into another cell, and does not send. If it returns a grid, that flows into the cells below, as long as they are empty.\n- **30 seconds**, and no permission.\n- **It is calculated again only if what you gave it has changed.** A function that reads the sheet `Prices` on its own does not know that a price has changed, and stays with the old one. Give it the prices **as an argument**: `=COST(A2, Prices!A:B)`.\n- And it takes neither `NOW()` nor `RAND()`.\n\n**500 cells are 500 runs.** Each cell opens a new room. But `=WITHVAT(C2:C500)` in one cell is one run. Always take a range too.\n\n**And empty ones:** a range is longer than the data. An empty cell is `""`, so return `""`, and not a zero. Otherwise the column fills up with zeros.\n\n**And errors:** a `throw new Error("…")` shows `#ERROR!` in the cell, with its text when you point at it. That is better than a wrong number.\n\n**And before all that:** is a normal formula enough? For one that you repeat there is the **named function** of Google Sheets: no code, faster, and no share of the day. Code is for what formulas cannot do.'),
      `// each cell, or each cell of a range: the same small function
function eachCell(value, work) {
  return Array.isArray(value) ? value.map(row => row.map(cell => eachCell(cell, work))) : value === "" ? "" : work(value);
}
function WITHVAT(price) {
  return eachCell(price, one => {
    if (typeof one !== "number") throw new Error(\`“\${one}” is not a number\`);
    return Math.round(one * 115) / 100;
  });
}
// the prices come in as an argument, so a new price is noticed
function COST(name, pieces, prices) {
  const row = prices.find(([other]) => other === name);
  if (!row) throw new Error(\`no price for “\${name}”\`);
  return Math.round(row[1] * pieces * 100) / 100;
}
console.log("=WITHVAT(C2)     ", WITHVAT(92));
console.log("=WITHVAT(C2:C5)  ", JSON.stringify(WITHVAT([[92], [110], [""], [0]])));
console.log("=COST(A2,B2,…)   ", COST("Decaf", 3, [["House blend", 25], ["Decaf", 28], ["", ""]]));
for (const work of [() => WITHVAT("92 SAR"), () => COST("Mocha", 1, [["Decaf", 28]])]) try { work(); } catch (error) { console.log("#ERROR!          ", error.message); }

// how Sheets remembers: the same arguments, the same answer, without asking again
let PRICE = 28, runs = 0;
const inside = name => { runs += 1; return PRICE; };                 // reads the price on its own
const memory = new Map(), cell = (name, work) => { if (!memory.has(name)) memory.set(name, work(name)); return memory.get(name); };
const before = cell("Decaf", inside);
PRICE = 31;
console.log("the price is now", PRICE, "and the cell still shows", cell("Decaf", inside), \`(\${runs} run)\`);`,
      B('دالة تسأل موقعاً عن السعر، في 800 خلية. فتح أحدهم الجدول، فصارت 800 سؤال معاً، ونصف الخلايا `#ERROR!`.', 'A function asked a website for a price, in 800 cells. Somebody opened the sheet, there were 800 questions at once, and half of the cells said `#ERROR!`.'), { run: 'js' }),
    L(B('أين ينتهي Apps Script؟', 'Where does Apps Script end?'),
      B('عندك الآن ثلاثة أماكن للكود: Apps Script، وn8n، وخادم Node. السؤال ليس أيها أفضل، بل: **أين الناس، وأين البيانات، وما الذي يحدث إن توقف؟**\n\n| الحال | الأنسب |\n|---|---|\n| زر أو قائمة أو دالة **داخل الجدول** | Apps Script |\n| خمس خدمات تتكلم، وGoogle واحدة منها | n8n |\n| عمل يأخذ ساعة، أو يأتي كل ثانية | Node أو n8n، لا Apps Script |\n| ملفات Google فقط، ولا أحد يدير خادماً | Apps Script |\n| يكتب فيه عشرون إنساناً معاً | قاعدة بيانات (الأسبوع 33) |\n| أموال، ولا يجوز أن يضيع صف | قاعدة بيانات |\n\n**والأفضل كثيراً هو الاثنان:** ‏Apps Script **رقيق** للناس (قائمة، وفحص، وإرسال)، وn8n لكل ما وراءه. هذا مشروع الغد.\n\n**وعلامات أن الجدول كبر على مكانه:**\n\n- موعد واحد يصل إلى خمس دقائق.\n- كلمة «لا تلمس هذا العمود» في ثلاثة أماكن.\n- شخصان سألا هذا الشهر: من غيّر هذا الرقم؟\n- عشرات آلاف الصفوف، وكل شيء يقرؤها كلها.\n\n**والتسليم.** الكود في جدول يختفي وراء قائمة: لا يعرف أحد أنه موجود. فاصنع ورقة اسمها `About`، وفيها:\n\n1. ماذا يعمل وحده، ومتى، وباسم أي حساب.\n2. أين الكود (رابط Git)، وأي Properties يحتاج (الأسماء، لا القيم).\n3. ماذا تفعل هدى إن توقف: ثلاث خطوات تستطيعها بلا مبرمج.\n4. كيف نوقفه كله: صفحة Triggers، واحذف.\n5. من يسأل.\n\nثم جرّبها: أعطِ الورقة لمن لم ير المشروع، واطلب أن يوقف موعد الصباح. إن سألك سؤالاً، فجوابه ينقص الورقة.',
        'By now you have three places for code: Apps Script, n8n, and a Node server. The question is not which one is best, but: **where are the people, where is the data, and what happens if it stops?**\n\n| The case | What fits |\n|---|---|\n| a button, a menu or a function **inside the sheet** | Apps Script |\n| five services talk, and Google is one of them | n8n |\n| work that takes an hour, or comes each second | Node or n8n, and not Apps Script |\n| only files at Google, and nobody runs a server | Apps Script |\n| twenty people write into it at once | a database (week 33) |\n| money, and no row may get lost | a database |\n\n**And very often the best is both:** a **thin** Apps Script for the people (a menu, a check, sending), and n8n for all that comes after. That is the project of tomorrow.\n\n**And these are signs that a sheet has outgrown its place:**\n\n- One trigger gets to five minutes.\n- The words “do not touch this column” in three places.\n- Two people asked this month: who changed this number?\n- Tens of thousands of rows, and everything reads all of them.\n\n**And handing it over.** Code in a sheet hides behind a menu: nobody knows that it is there. So make a sheet with the name `About`, and in it:\n\n1. What runs by itself, when, and as which account.\n2. Where the code is (a link to Git), and which properties it needs (the names, and not the values).\n3. What Huda does if it stops: three steps that work without a programmer.\n4. How to stop all of it: the page Triggers, and delete.\n5. Whom to ask.\n\nThen try it: give the sheet to somebody who has not seen the project, and ask them to stop the morning trigger. If they ask you a question, its answer is missing in the sheet.'),
      `// does this plan fit into Apps Script? The limits are from the documentation (January 2027), for a normal and a work account
const LIMITS = { normal: { mails: 100, fetches: 20_000, minutes: 90 }, work: { mails: 1_500, fetches: 100_000, minutes: 360 } };

function fits({ runsADay, secondsEach, fetchesEach = 0, mailsEach = 0, rows = 0, writers = 1 }, account) {
  const limit = LIMITS[account], used = { mails: runsADay * mailsEach, fetches: runsADay * fetchesEach, minutes: runsADay * secondsEach / 60 }, say = [];
  if (secondsEach > 300) say.push(\`one run takes \${secondsEach / 60} minutes, and the limit is 6: split it, or move it\`);
  for (const [name, n] of Object.entries(used)) if (n > limit[name]) say.push(\`\${Math.round(n)} \${name} a day, and \${limit[name]} are allowed\`);
  if (rows > 50_000) say.push(\`\${rows} rows, and each run reads them all: time for a database\`);
  if (writers > 10) say.push(\`\${writers} people write at once: time for a database\`);
  return say.length ? say : ["it fits"];
}
const plans = {
  "a morning report": { runsADay: 1, secondsEach: 20, mailsEach: 3 },
  "ask Swift every five minutes": { runsADay: 288, secondsEach: 25, fetchesEach: 30 },
  "ask Swift every half hour": { runsADay: 48, secondsEach: 25, fetchesEach: 30 },
  "a mail to each customer": { runsADay: 1, secondsEach: 420, mailsEach: 800 },
};
for (const [name, plan] of Object.entries(plans)) console.log(\`\${name}\\n   normal: \${fits(plan, "normal").join("; ")}\\n   work:   \${fits(plan, "work").join("; ")}\`);`,
      B('عمل الجدول سنتين، ونسي الجميع من كتبه. ثم توقف في يوم رواتب، ولم يعرف أحد أن فيه كوداً أصلاً.', 'The sheet worked for two years, and all forgot who wrote it. Then it stopped on a pay day, and nobody even knew that there was code in it.'), { run: 'js' })
  ],
  practice: [
    P('خذ كود اليوم الثالث، وانقل كل ما لا يحتاج Google إلى `core.gs`.', 'Take the code of day three, and move all that does not need Google into `core.gs`.', 'كم سطراً بقي في القشرة؟ وهل فيها `if` واحدة؟', 'How many lines are left in the shell? And is there a single `if` in it?'),
    P('ضع دالتين بالاسم نفسه في ملفين، وشغّل المشروع في المحرّر.', 'Put two functions with the same name into two files, and run the project in the editor.', 'هل اشتكى؟ أيهما عمل؟', 'Did it complain? Which one ran?'),
    P('شغّل مثال السجل، واجعل الخدمة تتعطل ثلاثة أيام.', 'Run the example with the log, and let the service be down for three days.', 'كم رسالة وصلت هدى؟ وكم سطراً في `Log`؟', 'How many mails did Huda get? And how many lines are in `Log`?'),
    P('اكتب `=WITHVAT(C2)` في مئة خلية، ثم `=WITHVAT(C2:C101)` في خلية واحدة.', 'Write `=WITHVAT(C2)` into a hundred cells, and then `=WITHVAT(C2:C101)` into one.', 'انظر إلى الخلايا وهي تتحمل: أيهما أسرع؟', 'Watch the cells while they load: which one is faster?'),
    P('اكتب خلية فيها صيغة تصير حمراء إن مر يومان على آخر نجاح.', 'Write a cell with a formula that turns red if the last success was more than two days ago.', 'ممن تأتي الملاحظة هنا: من الكود، أم من الجدول؟', 'Who notices it here: the code, or the sheet?'),
    P('اكتب ورقة `About` لجدول عندك، وأعطها لزميل.', 'Write a sheet `About` for a sheet of yours, and give it to a colleague.', 'ما أول سؤال سُئلته؟', 'What was the first question that you were asked?')
  ],
  drills: [
    D(B('اكتب `lookInside(files)`: ‏`files` من الاسم إلى النص. أعد قائمة مشكلات مرتبة بترتيب الظهور: `"twice: name"` لكل اسم مصرَّح به في بداية سطر (`function`، `const`، `let`، `class`) أكثر من مرة في كل الملفات (مرة لكل اسم)، و`"top: file"` لملف فيه سطر يبدأ بلا مسافة، وليس تعليقاً ولا `function`، وفيه `App.` ولا سهم `=>` قبلها (مرة لكل ملف).', 'Write `lookInside(files)`: `files` goes from a name to a text. Return a list of problems in the order in which they show up: `"twice: name"` for each name that is declared at the beginning of a line (`function`, `const`, `let`, `class`) more than once in all files (once for each name), and `"top: file"` for a file with a line that begins without a space, is neither a comment nor a `function`, and has `App.` in it without an arrow `=>` in front (once for each file).'),
      `function lookInside(files) {
  const names = Object.values(files).join("\\n").match(/function \\w+/g);
  return names.filter((name, i) => names.indexOf(name) !== i).map(name => "twice: " + name);
}`,
      { test: `expect(lookInside({ "a.gs": "function one() {\\n  function in_() {}\\n}", "b.gs": "const two = 1;\\nfunction in_() {}" }), [], "a function inside another is its own"); expect(lookInside({ "a.gs": "function f_() {}", "b.gs": "const f_ = 1;", "c.gs": "function f_() {}\\nfunction g() {}" }), ["twice: f_"], "three times is one problem");
expect(lookInside({ "a.gs": "const book = SpreadsheetApp.getActive();\\nlet x = MailApp.y();" }), ["top: a.gs"], "work at the top"); expect(lookInside({ "a.gs": "const book = () => SpreadsheetApp.getActive();\\n// DriveApp.x\\nfunction a() { return DriveApp.y; }\\n  MailApp.z();" }), [], "an arrow, a comment, a function, and a line inside");
expect(lookInside({ "b.gs": "class A {}\\nclass A {}\\nconst s = GmailApp.search;", "a.gs": "let A;" }), ["twice: A", "top: b.gs"], "the order, and twice in one file"); expect(lookInside({}), [], "no files");` },
      [B('الأسماء: ‏`text.matchAll(/^(?:function|const|let|class) (\\w+)/gm)`. عدّها في `Map`.', 'The names: `text.matchAll(/^(?:function|const|let|class) (\\w+)/gm)`. Count them in a `Map`.'), B('مرّ على السطور بالترتيب، وأضف المشكلة حين يصير العدد 2 تماماً. واحفظ الملفات التي أُبلغ عنها في `Set`.', 'Go over the lines in order, and add the problem when the count becomes exactly 2. Keep the files that were reported in a `Set`.')],
      `function lookInside(files) {
  const problems = [], times = new Map(), told = new Set();
  for (const [file, text] of Object.entries(files)) {
    for (const line of text.split("\\n")) {
      const name = /^(?:function|const|let|class) (\\w+)/.exec(line)?.[1];
      if (name) {
        times.set(name, (times.get(name) ?? 0) + 1);
        if (times.get(name) === 2) problems.push(\`twice: \${name}\`);
      }
      const atTop = /^[^\\s/]/.test(line) && !line.startsWith("function"), at = line.search(/App\\./);
      if (atTop && at !== -1 && !line.slice(0, at).includes("=>") && !told.has(file)) { told.add(file); problems.push(\`top: \${file}\`); }
    }
  }
  return problems;
}`),
    D(B('اكتب `beforePush(mine, there, base)`: كل منها من اسم الملف إلى نصه. أعد `{ lost, clash }`: ‏`lost` ملفات تغيّرت هناك (أو صُنعت أو حُذفت) ولم تغيّرها أنت، و`clash` ملفات تغيّرت في الجهتين **بشكل مختلف**. بترتيب الأبجدية.', 'Write `beforePush(mine, there, base)`: each goes from the name of a file to its text. Return `{ lost, clash }`: `lost` are files that were changed there (or made, or deleted) and not by you, and `clash` are files that were changed on both sides **in different ways**. In the order of the alphabet.'),
      `function beforePush(mine, there, base) {
  const changed = Object.keys(there).filter(name => there[name] !== mine[name]);
  return { lost: changed, clash: [] };
}`,
      { test: `const base = { a: "1", b: "1", c: "1" };
expect(beforePush({ ...base, a: "2" }, base, base), { lost: [], clash: [] }, "only mine changed"); expect(beforePush(base, { ...base, b: "2" }, base), { lost: ["b"], clash: [] }, "changed there"); expect(beforePush({ ...base, a: "2", b: "x" }, { ...base, a: "3", b: "x" }, base), { lost: [], clash: ["a"] }, "both, and both the same");
expect(beforePush(base, { ...base, z: "9", d: "9" }, base), { lost: ["d", "z"], clash: [] }, "made there"); const { a, ...without } = base; expect(beforePush(base, without, base), { lost: ["a"], clash: [] }, "deleted there"); expect(beforePush({ ...base, a: "2" }, without, base), { lost: [], clash: ["a"] }, "deleted there, and changed by me"); expect(beforePush(without, { ...base, a: "2" }, base), { lost: [], clash: ["a"] }, "deleted by me, and changed there"); expect(beforePush(without, without, base), { lost: [], clash: [] }, "deleted on both sides"); expect(beforePush({ ...base, n: "" }, base, base), { lost: [], clash: [] }, "a new empty file of mine");` },
      [B('مجموعة كل الأسماء من الثلاثة، مرتبة.', 'The set of all names from the three, sorted.'), B('‏`there === base` أو `there === mine`: لا شيء. وإلا: ‏`mine === base` هي `lost`، وغيرها `clash`.', '`there === base` or `there === mine`: nothing. Otherwise `mine === base` is `lost`, and all else is a `clash`.')],
      `function beforePush(mine, there, base) {
  const lost = [], clash = [];
  for (const name of [...new Set([mine, there, base].flatMap(Object.keys))].sort()) {
    if (there[name] === base[name] || there[name] === mine[name]) continue;
    (mine[name] === base[name] ? lost : clash).push(name);
  }
  return { lost, clash };
}`),
    D(B('اكتب `makeJob({ log, get, set, tell, now, day })`: أعد `job(name, work)`. نجاح: ‏`log(name, "ok", result)`، و`set("ok:" + name, String(now()))`، وأعد النتيجة. فشل: ‏`log(name, "failed", message)`، و`tell(name, message)` مرة واحدة لكل `day()`، ثم ارمِ الخطأ نفسه. وإن فشلت `tell` نفسها فالخطأ الأصلي هو الذي يُرمى، ونحاول الإخبار في المرة التالية.', 'Write `makeJob({ log, get, set, tell, now, day })`: return `job(name, work)`. A success: `log(name, "ok", result)`, `set("ok:" + name, String(now()))`, and return the result. A failure: `log(name, "failed", message)`, `tell(name, message)` once for each `day()`, and then throw the same error. If `tell` itself fails, the first error is the one that is thrown, and we try to tell again the next time.'),
      `const makeJob = ({ log, get, set, tell, now, day }) => (name, work) => {
  try {
    const result = work();
    log(name, "ok", result);
    return result;
  } catch (error) {
    log(name, "failed", error.message);
    tell(name, error.message);
  }
};`,
      { test: `function room({ tellFails = false } = {}) { const store = new Map(), lines = [], told = []; const state = { day: "mon", tellFails }; const job = makeJob({ log: (...all) => { lines.push(all.join(" ")); }, get: key => store.get(key) ?? null, set: (key, value) => { store.set(key, value); }, tell: (...all) => { if (state.tellFails) throw new Error("no mails left"); told.push(all.join(": ")); }, now: () => 77, day: () => state.day }); return { store, lines, told, state, run: (name, work) => { try { return job(name, work); } catch (error) { return error; } } }; }
const bad = () => { throw new Error("503"); };
{ const { run, store, lines } = room(); expect(run("a", () => 5), 5, "the result"); expect([store.get("ok:a"), lines], ["77", ["a ok 5"]], "the last success, as a text"); }
{ const { run, lines, told, state } = room(), first = new Error("first"); expect(run("a", () => { throw first; }) === first, true, "the same error is thrown"); run("a", bad); run("b", bad); expect([lines.length, told], [3, ["a: first", "b: 503"]], "one message a day for each job"); state.day = "tue"; run("a", bad); expect(told.length, 3, "the next day"); }
{ const { run, told, state } = room({ tellFails: true }); expect(run("a", bad).message, "503", "the first error, and not that of tell"); state.tellFails = false; run("a", bad); expect(told, ["a: 503"], "it is told the next time"); }` },
      [B('‏`if (get("told:" + name) !== day()) { tell(…); set("told:" + name, day()); }`: الحفظ **بعد** الإخبار.', '`if (get("told:" + name) !== day()) { tell(…); set("told:" + name, day()); }`: keep it **after** telling.'), B('حول الإخبار `try` صغيرة وحدها، ثم `throw error` في الآخر.', 'Around the telling there is a small `try` of its own, and then `throw error` at the end.')],
      `const makeJob = ({ log, get, set, tell, now, day }) => (name, work) => {
  try {
    const result = work();
    log(name, "ok", result);
    set(\`ok:\${name}\`, String(now()));
    return result;
  } catch (error) {
    log(name, "failed", error.message);
    try { if (get(\`told:\${name}\`) !== day()) { tell(name, error.message); set(\`told:\${name}\`, day()); } } catch { /* it is in the log, and we try again with the next failure */ }
    throw error;
  }
};`),
    D(B('اكتب `DISCOUNT(total, steps)` لخلية: ‏`total` عدد أو مدى (شبكة)، و`steps` مدى فيه `[من, نسبة]` بأي ترتيب، ومعه صفوف فارغة. أعد المبلغ بعد خصم أعلى درجة وصل إليها، مقرباً إلى هللتين. الفارغ يبقى `""`. ونص يرمي خطأ فيه النص.', 'Write `DISCOUNT(total, steps)` for a cell: `total` is a number or a range (a grid), and `steps` is a range with `[from, rate]` in any order, with empty rows in it. Return the amount after the discount of the highest step that it reached, rounded to two digits. An empty one stays `""`. A text throws an error that has the text in it.'),
      `function DISCOUNT(total, steps) {
  const step = steps.find(([from]) => total >= from);
  return Math.round(total * (1 - step[1]) * 100) / 100;
}`,
      { test: `const steps = [[500, 0.1], [100, 0.05], ["", ""], [1000, 0.15], ["", ""]];
expect([0, 99.99, 100, 499, 500, 1000, 5000].map(n => DISCOUNT(n, steps)), [0, 99.99, 95, 474.05, 450, 850, 4250], "one cell, each step"); expect(DISCOUNT([[100], [""], [50]], steps), [[95], [""], [50]], "a range"); expect(DISCOUNT([[100, 500]], steps), [[95, 450]], "a row"); expect(DISCOUNT("", steps), "", "an empty cell"); expect(DISCOUNT(33.33, [[0, 0.1]]), 30, "rounded: 29.997"); expect(DISCOUNT(50, [["", ""]]), 50, "no steps at all");
for (const value of ["92 SAR", [[10], ["two"]]]) { let message = "no error"; try { DISCOUNT(value, steps); } catch (error) { message = error.message; } assert(message.includes(typeof value === "string" ? value : "two"), \`the message was “\${message}”\`); } const given = [[500, 0.1], [100, 0.05]]; DISCOUNT(500, given); expect(given, [[500, 0.1], [100, 0.05]], "the range stays as it is");` },
      [B('إن كان `Array.isArray(total)` فنادِ الدالة نفسها لكل خلية.', 'If `Array.isArray(total)`, call the function itself for each cell.'), B('الدرجات: أبقِ ما أولها عدد ووصل إليه المبلغ، ثم خذ الأكبر. لا شيء؟ الخصم صفر.', 'The steps: keep those whose first value is a number that the amount reached, and take the largest. None? The discount is zero.')],
      `function DISCOUNT(total, steps) {
  if (Array.isArray(total)) return total.map(row => row.map(cell => DISCOUNT(cell, steps)));
  if (total === "") return "";
  if (typeof total !== "number") throw new Error(\`“\${total}” is not a number\`);
  const [, rate] = steps.filter(([from]) => typeof from === "number" && total >= from).reduce((best, step) => (step[0] >= best[0] ? step : best), [-Infinity, 0]);
  return Math.round(total * (1 - rate) * 100) / 100;
}`),
    D(B('اكتب `quiet(jobs, now)`: ‏`jobs` قائمة `{ name, every, last }`: كل كم ساعة يعمل، و`last` وقت آخر نجاح بالملي ثانية أو `null`. العمل صامت إن مر أكثر من **ضعف** ما بين تشغيلين وساعة. أعد قائمة `"name: N h"` (ساعات كاملة) أو `"name: never"`، والأطول صمتاً أولاً، و`never` قبل الجميع.', 'Write `quiet(jobs, now)`: `jobs` is a list of `{ name, every, last }`: every how many hours it runs, and `last` is the time of the last success in milliseconds, or `null`. A job is silent if more than **twice** the time between two runs plus one hour has gone by. Return a list of `"name: N h"` (whole hours) or `"name: never"`, the longest silence first, and `never` before all others.'),
      `function quiet(jobs, now) {
  return jobs.filter(({ every, last }) => now - last > every).map(({ name, last }) => \`\${name}: \${(now - last) / 3600000} h\`);
}`,
      { test: `const H = 3_600_000, now = 1000 * H, job = (name, every, hoursAgo) => ({ name, every, last: hoursAgo === null ? null : now - hoursAgo * H });
expect(quiet([job("a", 24, 48), job("b", 24, 49), job("c", 24, 49.5)], now), ["c: 49 h"], "twice 24 and one hour is still fine"); expect(quiet([job("a", 1, 5.9), job("b", 24, 100), job("c", 24, null), job("d", 0.5, 1)], now), ["c: never", "b: 100 h", "a: 5 h"], "the longest first");
expect(quiet([], now), [], "no jobs"); expect(quiet([job("a", 1, null), job("b", 1, null)], now), ["a: never", "b: never"], "two that never ran keep their order"); const given = [job("a", 1, 5), job("b", 1, 9)]; quiet(given, now); expect(given[0].name, "a", "the given list stays as it is");` },
      [B('الحد بالملي ثانية: ‏`(2 * every + 1) * 3_600_000`. والسؤال `>` لا `>=`.', 'The limit in milliseconds: `(2 * every + 1) * 3_600_000`. The question is `>`, and not `>=`.'), B('اجعل `never` صمتاً من `Infinity`، لكن انتبه: ‏`Infinity - Infinity` هي `NaN` في الترتيب.', 'Make `never` a silence of `Infinity`, but take care: `Infinity - Infinity` is `NaN` when you sort.')],
      `function quiet(jobs, now) {
  const HOUR = 3_600_000;
  return jobs.map(({ name, every, last }) => ({ name, every, silence: last === null ? Number.MAX_VALUE : now - last }))
    .filter(({ every, silence }) => silence > (2 * every + 1) * HOUR)
    .sort((a, b) => b.silence - a.silence)
    .map(({ name, silence }) => (silence === Number.MAX_VALUE ? \`\${name}: never\` : \`\${name}: \${Math.floor(silence / HOUR)} h\`));
}`)
  ],
  code: [
    C(B('job.gs: غلاف لكل ما يعمل وحده', 'job.gs: a wrapper for all that runs by itself'), `// job.gs. A sheet “Log” with the columns: at, job, seconds, result, text. Use it like this: function morning() { job_("morning", () => { … return "42 orders"; }); }

const KEEP = 500;                                             // lines in the log

function job_(name, work) {
  const start = Date.now(), store = PropertiesService.getScriptProperties();
  try {
    const result = work();
    log_(start, name, "ok", result);
    store.setProperty(\`ok:\${name}\`, String(Date.now()));
    return result;
  } catch (error) {
    console.error(error.stack || error.message);
    try {
      log_(start, name, "FAILED", error.message);             // ids and numbers only: everybody who opens the sheet reads this
      const today = Utilities.formatDate(new Date(), "Asia/Riyadh", "yyyy-MM-dd");
      if (store.getProperty(\`told:\${name}\`) !== today) {
        MailApp.sendEmail(store.getProperty("TELL"), \`“\${name}” did not work\`, \`\${error.message}\\n\\nSee the sheet “Log”. This is the only mail about it today.\`);
        store.setProperty(\`told:\${name}\`, today);
      }
    } catch (second) { console.error(second.message); }
    throw error;                                              // it stays red on the page Executions
  }
}
function log_(start, name, result, text) {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Log");
  sheet.appendRow([new Date(start), name, Math.round((Date.now() - start) / 1000), result, String(text ?? "").slice(0, 300)]);
  if (sheet.getLastRow() > KEEP + 1) sheet.deleteRow(2);
}
// another system asks this each morning: if our triggers are gone, nothing in here can tell you
function doGet() {
  const all = PropertiesService.getScriptProperties().getProperties();
  const last = Object.fromEntries(Object.entries(all).filter(([key]) => key.startsWith("ok:")).map(([key, at]) => [key.slice(3), new Date(Number(at)).toISOString()]));
  return ContentService.createTextOutput(JSON.stringify(last)).setMimeType(ContentService.MimeType.JSON);
}`, { show: 1, lang: 'js' }),
    C(B('ورقة About التي ترافق الجدول', 'The sheet About that goes with it'), `| About this sheet | |
|---|---|
| What it does by itself | 07–08 each day: the report. Every 10 minutes: sends new orders to n8n |
| As whom | shop@mokha.test (not the account of a person) |
| Where the code is | Extensions > Apps Script. The source is in Git: <address> |
| Properties it needs | N8N_URL, N8N_SECRET, SHEET_SECRET, TELL (MAIL_TO only while trying) |
| Columns you may move | all. Columns you may not rename: order, state, sent |

If the morning report did not come:
1. Look at the sheet “Log”. Is there a line from today?
2. A line with FAILED: read its text. “503” means that the other service is down: wait for the next hour.
3. No line at all: sign in as the shop account, and click Mokha > Set up.

To stop all of it: sign in as the shop account, Extensions > Apps Script > Triggers, and delete each line.
Questions: Omar.`, { show: 1, lang: 'text' })
  ],
  words: [
    W('thin shell', 'طبقة رقيقة تقرأ وتكتب، ولا تقرر', 'a thin layer that reads and writes, and decides nothing', 'The thin shell calls the core.'),
    W('clasp push', 'يضع ملفاتك مكان ما عند Google', 'puts your files in place of those at Google', 'Look at the difference before a clasp push.'),
    W('custom function', 'دالة تكتبها أنت وتُستعمل في خلية', 'a function that you write, for use in a cell', 'WITHVAT is a custom function.'),
    W('named function', 'صيغة لها اسم في Sheets، بلا كود', 'a formula with a name in Sheets, without code', 'A named function is faster than code.'),
    W('silent failure', 'توقف لا يشتكي منه شيء', 'something stopped, and nothing complains', 'A deleted trigger is a silent failure.'),
    W('immutable version', 'نسخة من الكود لا تتغير بعد صنعها', 'a version of the code that does not change after it was made', 'The deployment points to an immutable version.')
  ],
  read: [
    R('Apps Script: clasp', 'https://developers.google.com/apps-script/guides/clasp', 'اقرأ قسم الأسرار: ملف الدخول مفتاح حسابك.', 'Read the part about secrets: the sign-in file is a key to your account.'),
    R('Apps Script: custom functions', 'https://developers.google.com/apps-script/guides/sheets/functions', 'انظر إلى قسم التحسين: مدى واحد بدل ألف خلية.', 'Look at the part about speed: one range instead of a thousand cells.')
  ],
  challenge: B('خذ جدولاً فيه كود (لك، أو من أيام هذا الأسبوع)، واجعله شيئاً يُسلَّم. خمس خطوات: افصل القلب واكتب له عشرة اختبارات تعمل على جهازك. وضع الغلاف حول كل ما يشغّله موعد. واجعل نظاماً آخر يلاحظ الصمت: workflow في n8n، أو صيغة في خلية. واكتب ورقة `About`. ثم جرّب الأعطال الخمسة: خدمة متعطلة، وعمود غُيّر اسمه، وسر محذوف، وموعد محذوف، ورصيد رسائل انتهى. لكل عطل اكتب: من لاحظ، وبعد كم، وهل كانت الرسالة كافية ليعرف ماذا يفعل؟',
        'Take a sheet with code (yours, or from the days of this week), and make it something that can be handed over. Five steps: take out the core, and write ten tests for it that run on your computer. Put the wrapper around everything that a trigger runs. Let another system notice the silence: a workflow in n8n, or a formula in a cell. Write the sheet `About`. And then try the five failures: a service that is down, a column with a new name, a secret that was deleted, a trigger that was deleted, and no mails left for today. For each of them write down: who noticed, after how long, and was the message enough to know what to do?'),
  quiz: [
    T(B('ملفان فيهما دالة بالاسم نفسه. ماذا يُطبع؟\n\n```js\nfunction show(x) { return "price " + x; }\nfunction show(x) { return "day " + x; }\nconsole.log(show(5));\n```', 'Two files have a function with the same name. What is printed?\n\n```js\nfunction show(x) { return "price " + x; }\nfunction show(x) { return "day " + x; }\nconsole.log(show(5));\n```'), ['day 5'], B('لا خطأ، والأخيرة تفوز. في مكان مشترك، الاسم للمشروع كله.', 'No error, and the last one wins. In a shared place, a name belongs to the whole project.'), {}),
    T(B('مدى من خليتين في دالة لخلية واحدة. ماذا يُطبع؟\n\n```js\nconst withVat = price => Math.round(price * 115) / 100;\nconsole.log(withVat([[92], [110]]));\n```', 'A range of two cells in a function made for one. What is printed?\n\n```js\nconst withVat = price => Math.round(price * 115) / 100;\nconsole.log(withVat([[92], [110]]));\n```'), ['NaN'], B('المدى شبكة، وضرب الشبكة ليس عدداً. اقبل الاثنين، وامشِ على الخلايا.', 'A range is a grid, and a grid times a number is no number. Take both, and go over the cells.'), {}),
    T(B('الخلية الفارغة في دالة للخلايا. ماذا يُطبع؟\n\n```js\nconst withVat = price => Math.round(price * 115) / 100;\nconsole.log(withVat(""));\n```', 'An empty cell in a function for cells. What is printed?\n\n```js\nconst withVat = price => Math.round(price * 115) / 100;\nconsole.log(withVat(""));\n```'), ['0'], B('صار الفارغ صفراً، فيمتلئ العمود أصفاراً. أعد `""` لما هو `""`.', 'An empty one became a zero, so the column fills up with zeros. Return `""` for a `""`.'), {}),
    Q(B('أصلح سامي سطراً في المتصفح، ثم شغّلت `clasp push`. ماذا حدث لإصلاحه؟', 'Sami fixed a line in the browser, and then you ran `clasp push`. What happened to the fix?'), [
      B('ضاع مع ما كان هناك', 'it is gone, with all that was there'),
      B('دُمج مع تعديلاتك', 'it was merged with your changes'),
      B('بقي، ورُفض الدفع', 'it stayed, and the push was refused'),
      B('صار في فرع آخر', 'it went into another branch')
    ], B('‏`push` لا يدمج. اسحب أولاً، وانظر إلى الفرق في Git.', '`push` does not merge. Pull first, and look at the difference in Git.')),
    Q(B('ماذا في `~/.clasprc.json`؟', 'What is in `~/.clasprc.json`?'), [
      B('مفتاح دخول إلى حسابك', 'a key to your account'),
      B('أسماء ملفات المشروع', 'the names of the project files'),
      B('رقم المشروع فقط', 'only the id of the project'),
      B('إعدادات المحرّر', 'settings of the editor')
    ], B('لا يدخل Git ولا يُرسل. ومن أخذه فتح مشاريعك.', 'It goes neither into Git nor to anybody. Whoever has it can open your projects.')),
    Q(B('حُذف موعد الصباح. من يستطيع أن يلاحظ؟', 'The morning trigger was deleted. Who is able to notice?'), [
      B('نظام آخر يسأل عن آخر نجاح', 'another system that asks for the last success'),
      B('الغلاف `job_` حول الدالة', 'the wrapper `job_` around the function'),
      B('الملخص الذي يرسله Google', 'the summary that Google sends'),
      B('سطر `FAILED` في ورقة `Log`', 'a line with `FAILED` in the sheet `Log`')
    ], B('لا شيء يعمل، فلا شيء يفشل. الصمت يلاحظه من هو خارج المكان.', 'Nothing runs, so nothing fails. Silence is noticed by somebody outside.')),
    Q(B('‏`=COST(A2)` تقرأ ورقة الأسعار من داخلها. تغيّر سعر. ماذا تعرض الخلية؟', '`=COST(A2)` reads the sheet of prices on its own. A price changed. What does the cell show?'), [
      B('السعر القديم', 'the old price'),
      B('السعر الجديد فوراً', 'the new price at once'),
      B('‏`#ERROR!`', '`#ERROR!`'),
      B('خلية فارغة', 'an empty cell')
    ], B('تُحسب من جديد حين يتغير ما أعطيتها. أعطها مدى الأسعار معاملاً.', 'It is calculated again when its arguments change. Give it the range of prices as an argument.')),
    Q(B('عمل يسأل خمس خدمات ويأخذ نصف ساعة. أين مكانه؟', 'A job asks five services and takes half an hour. Where does it belong?'), [
      B('في n8n أو Node', 'in n8n or Node'),
      B('في Apps Script مع قفل', 'in Apps Script with a lock'),
      B('في دالة لخلية', 'in a function for a cell'),
      B('في `onEdit`', 'in `onEdit`')
    ], B('الحد ست دقائق للتشغيل. والجدول يبقى للناس: قائمة وفحص ونتيجة.', 'The limit is six minutes for each run. The sheet stays for people: a menu, a check and a result.')),
    O(B('رتّب ما تفعله قبل أن ترفع تعديلك إلى Google.', 'Put in order what you do before your change goes up to Google.'), [
      B('الاختبارات على جهازك', 'the tests on your computer'),
      B('حفظ عملك في Git', 'commit your work to Git'),
      B('‏`clasp pull`', '`clasp pull`'),
      B('‏`git diff`: هل من تعديل غريب؟', '`git diff`: is there a change of somebody else?'),
      B('‏`clasp push`', '`clasp push`'),
      B('نسخة ثابتة جديدة', 'a new fixed version')
    ], B('احفظ قبل السحب، وإلا اختلط عملك بعمل غيرك.', 'Commit before you pull, or your work gets mixed up with that of others.'))
  ]
};
