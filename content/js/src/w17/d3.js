// JavaScript week 17, day 3 — a program that runs with nobody there: what is missing when a scheduler starts it, the task scheduler of Windows, cron, a lock file for two copies at once, and the evening that was missed.
// Checked 2027-01-02 in Node 24 on Windows 11. The defaults of the task scheduler were read on that computer with New-ScheduledTaskSettingsSet; no task was registered for this page. The surroundings of cron were looked at in Alpine Linux. Five programs that looked first and then wrote a lock: two got in, in one of three trials; with "wx" it was one each time.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يعمل ولا أحد أمامه', 'It runs with nobody there'),
  goal: B('تضع برنامجك على جدول في Windows أو Linux، فيعمل في ظروف الليل، ولا تعمل منه نسختان معاً، ويعوّض المساء الذي فات.',
        'You put your program on a schedule on Windows or Linux, so that it works in the conditions of the night, never runs twice at once, and makes up for the evening that was missed.'),
  learn: [
    L(B('عمل بيدك، ولا يعمل وحده', 'It works by hand, and not by itself'),
      B('النسخة من مشروع الشهر الماضي تعمل كلما شغّلتها. وضعتها في جدول المساء، وفي الصباح: لا شيء. ولا رسالة أيضاً.\n\nمن يشغّل برنامجك ليلاً ليس أنت. **وكل ما كان حولك ليس حوله:**\n\n| ما عندك | ما عنده | العلاج |\n| --- | --- | --- |\n| مجلد المشروع | مجلد آخر: ‏`system32` أو البيت | ‏`import.meta.dirname` |\n| ‏`node` في `PATH` | ‏`PATH` قصير | المسار الكامل للبرنامج |\n| متغيرات نافذتك | لا شيء منها | ‏`--env-file` بمسار كامل |\n| شاشة | لا شاشة | كل الكلام إلى ملف |\n| أنت، لتجيب | لا أحد | لا سؤال. و`--yes` لما يحتاج موافقة |\n| قرص الشبكة `Z:` | قد لا يوجد | المسار الكامل ‏`\\\\server\\share` |\n\n**جرّب هذه الظروف الآن، في النهار:** شغّله من مجلد آخر، ببيئة فارغة، وبلا شاشة. المثال يفعل ذلك. ما ينجح هناك ينجح في الليل غالباً.\n\n**ثلاث وصايا لبرنامج يعمل وحده:**\n\n1. **تشغيله مرتين لا يضر.** سيحدث ذلك: تجربة بيدك، ثم الموعد.\n2. **فاته موعد؟** يكمل من دفتره، لا من «أمس».\n3. **ينتهي دائماً.** مهلة لكل سؤال، وسطر في آخره: تم أو لم يتم.',
        'The copy from last month\'s project works whenever you start it. You put it on the schedule for the evening, and in the morning there is nothing. And no message either.\n\nThe one who starts your program at night is not you. **And all that was around you is not around it:**\n\n| What you have | What it has | The cure |\n| --- | --- | --- |\n| the folder of the project | another folder: `system32`, or the home folder | `import.meta.dirname` |\n| `node` in the `PATH` | a short `PATH` | the full path of the program |\n| the variables of your window | none of them | `--env-file` with a full path |\n| a screen | no screen | all talk goes into a file |\n| you, to answer | nobody | no questions, and a `--yes` for what needs consent |\n| the network disk `Z:` | it may not be there | the full path `\\\\server\\share` |\n\n**Try these conditions now, by day:** start it from another folder, with empty surroundings, and without a screen. The example does that. What works there will mostly work at night.\n\n**Three rules for a program that works alone:**\n\n1. **To run it twice does no harm.** It will happen: a trial by hand, and then the schedule.\n2. **Did it miss its time?** It goes on from its notebook, and not from “yesterday”.\n3. **It always ends.** There is a limit of time for each question, and a last line: done, or not done.'),
      `import { spawn } from "node:child_process";
import { once } from "node:events";
import { tmpdir } from "node:os";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";

const folder = await mkdtemp(join(tmpdir(), "mokha-"));
await writeFile(join(folder, "settings.json"), '{"shop":"Mokha Coffee"}');
await writeFile(join(folder, "job.mjs"), \`
  import { readFile } from "node:fs/promises";
  const open = async path => JSON.parse(await readFile(path, "utf8")).shop;
  console.log("from where I stand :", await open("settings.json").catch(error => error.code));
  console.log("next to the program:", await open(import.meta.dirname + "/settings.json"));
  console.log("PATH:", process.env.PATH ? "is here" : "is empty", "| SMS_TOKEN:", process.env.SMS_TOKEN ?? "is not here");
  console.log("a screen:", process.stdout.isTTY ?? false);\`);

// empty surroundings. Windows puts a few names back by itself, such as PATH; Linux does not
const night = spawn(process.execPath, [join(folder, "job.mjs")], { cwd: tmpdir(), env: {}, stdio: ["ignore", "pipe", "inherit"] });
for await (const part of night.stdout) process.stdout.write(part);
await rm(folder, { recursive: true, force: true });`,
      B('جرّبته من نافذتك عشر مرات ونجح. لم تجرّب النافذة التي سيعمل منها.', 'You tried it ten times from your own window and it worked. You did not try the window that it will run from.'), { node: 1 }),
    L(B('جدول Windows', 'The schedule of Windows'),
      B('في Windows اسمه **Task Scheduler**، وله نافذة. ومن PowerShell يصير الجدول نصاً تحفظه مع مشروعك:\n\n```powershell\n$do     = New-ScheduledTaskAction -Execute "C:\\Program Files\\nodejs\\node.exe" `\n            -Argument "--env-file=.env evening.mjs" -WorkingDirectory "C:\\mokha\\copy"\n$when   = New-ScheduledTaskTrigger -Daily -At 19:00\n$how    = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries `\n            -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 1)\nRegister-ScheduledTask -TaskName "Mokha evening copy" -Action $do -Trigger $when -Settings $how\n```\n\n**لماذا كل هذه الخيارات؟** لأن المعتاد ليس ما تظنه. نظرنا في القيم على جهاز عادي:\n\n| الإعداد | المعتاد | المعنى |\n| --- | --- | --- |\n| على البطارية | **لا يبدأ، ويتوقف إن فُصل الشاحن** | حاسوب محمول مغلق الشاحن: لا نسخ |\n| فات الموعد | **لا يعوّضه** | الجهاز كان مطفأ الساعة 19:00: لا نسخ اليوم |\n| أطول مدة | 72 ساعة | برنامج معلّق يبقى ثلاثة أيام |\n| نسخة ثانية | تُتجاهل | جيد، لكن لا يمنعك أنت من تشغيله بيدك |\n| من يعمل باسمه | أنت، وأنت داخل | خرجت من حسابك: لا يعمل |\n\nوبلا `-WorkingDirectory` يقف البرنامج في `system32`.\n\n**ثم ثلاثة أوامر:**\n\n```powershell\nStart-ScheduledTask   -TaskName "Mokha evening copy"      # now, and not at 19:00\nGet-ScheduledTaskInfo -TaskName "Mokha evening copy"      # LastRunTime, LastTaskResult, NextRunTime\nUnregister-ScheduledTask -TaskName "Mokha evening copy"\n```\n\n‏`LastTaskResult` هو **رقم خروج برنامجك**. لهذا تعبنا فيه الأسبوع الماضي.',
        'On Windows it is called **Task Scheduler**, and it has a window. From PowerShell the schedule becomes a text that you keep with your project:\n\n```powershell\n$do     = New-ScheduledTaskAction -Execute "C:\\Program Files\\nodejs\\node.exe" `\n            -Argument "--env-file=.env evening.mjs" -WorkingDirectory "C:\\mokha\\copy"\n$when   = New-ScheduledTaskTrigger -Daily -At 19:00\n$how    = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries `\n            -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 1)\nRegister-ScheduledTask -TaskName "Mokha evening copy" -Action $do -Trigger $when -Settings $how\n```\n\n**Why all these options?** Because the usual is not what you think. We looked at the values on an ordinary computer:\n\n| The setting | The usual | What it means |\n| --- | --- | --- |\n| on battery | **does not start, and stops if you unplug it** | a laptop without its charger: no copy |\n| the time was missed | **is not made up for** | the computer was off at 19:00: no copy today |\n| the longest run | 72 hours | a program that hangs stays for three days |\n| a second copy | is ignored | good, but it does not stop you from starting one by hand |\n| in whose name | yours, while you are signed in | you signed out: it does not run |\n\nAnd without a `-WorkingDirectory` the program stands in `system32`.\n\n**And then three commands:**\n\n```powershell\nStart-ScheduledTask   -TaskName "Mokha evening copy"      # now, and not at 19:00\nGet-ScheduledTaskInfo -TaskName "Mokha evening copy"      # LastRunTime, LastTaskResult, NextRunTime\nUnregister-ScheduledTask -TaskName "Mokha evening copy"\n```\n\n`LastTaskResult` is **the exit code of your program**. That is why we took such care of it last week.'),
      `// what LastTaskResult and NextRunTime tell you, in one sentence for people
function judge({ lastRun, lastResult, nextRun }, now) {
  const hours = (now - lastRun) / 3_600_000;
  if (lastRun === null) return "it has never run";
  if (lastResult !== 0) return \`it ran and failed with \${lastResult}: read its log\`;
  if (hours > 26) return \`the last good run was \${Math.round(hours)} hours ago: was the computer off, or on battery?\`;
  if (nextRun === null) return "it is fine, but there is no next time: the task is switched off";
  return "all is well";
}
const at = text => new Date(text), now = at("2027-01-03T08:00:00+03:00"), next = at("2027-01-03T19:00:00+03:00");
console.log(judge({ lastRun: at("2027-01-02T19:00:00+03:00"), lastResult: 0, nextRun: next }, now));
console.log(judge({ lastRun: at("2027-01-02T19:00:00+03:00"), lastResult: 1, nextRun: next }, now));
console.log(judge({ lastRun: at("2026-12-30T19:00:00+03:00"), lastResult: 0, nextRun: next }, now));
console.log(judge({ lastRun: null, lastResult: 0, nextRun: next }, now));`,
      B('النسخ على حاسوب هدى المحمول عمل شهراً، ثم صار الشاحن في الغرفة الأخرى. لا خطأ ولا رسالة: المهمة لم تبدأ أصلاً.', 'The copy on Huda\'s laptop worked for a month, and then the charger was in the other room. There was no error and no message: the task did not even begin.'), { node: 1 }),
    L(B('‏cron في Linux', 'Cron on Linux'),
      B('على الخادم اسمه **cron**. سطر واحد لكل عمل، تفتحه بـ`crontab -e`:\n\n```text\n# minute hour day month weekday   command\n  0      19   *   *     *         /usr/bin/node --env-file=/srv/mokha/.env /srv/mokha/evening.mjs >> /srv/mokha/cron.log 2>&1\n```\n\n| السطر | متى؟ |\n| --- | --- |\n| `0 19 * * *` | كل يوم الساعة 19:00 |\n| `*/15 * * * *` | كل ربع ساعة |\n| `30 8 * * 0-4` | الأحد إلى الخميس، 8:30 |\n| `0 6 1 * *` | أول كل شهر، 6:00 |\n\nالأحد 0، والسبت 6.\n\n**خمسة أفخاخ:**\n\n- **الساعة ساعة الخادم.** وهي غالباً UTC: ‏`0 19` تعمل عندك في العاشرة مساءً. اكتب `date` على الخادم أولاً.\n- **‏`* 19 * * *`** لا تعني «الساعة 19»، بل **ستين مرة**، كل دقيقة بين 19:00 و19:59.\n- **‏`PATH` قصير.** اكتب المسار كاملاً. يعطيك إياه `which node`.\n- **بلا `>> … 2>&1`** يضيع كل كلام البرنامج. ‏`2>&1` تعني: و`stderr` إلى المكان نفسه.\n- **‏cron لا يعوّض موعداً فات،** ولا يمنع نسختين معاً. إن أخذ العمل عشرين دقيقة وموعده كل ربع ساعة، عملت اثنتان. الدرس القادم لهذا.\n\n**وكل شيء في الدقيقة صفر؟** كل الناس تكتب `0 0 * * *`. فالخدمات مزدحمة عند منتصف الليل تماماً. اختر دقيقة غريبة: ‏`17 2 * * *`.',
        'On a server it is called **cron**. There is one line for each job, and you open them with `crontab -e`:\n\n```text\n# minute hour day month weekday   command\n  0      19   *   *     *         /usr/bin/node --env-file=/srv/mokha/.env /srv/mokha/evening.mjs >> /srv/mokha/cron.log 2>&1\n```\n\n| The line | When? |\n| --- | --- |\n| `0 19 * * *` | each day at 19:00 |\n| `*/15 * * * *` | each quarter of an hour |\n| `30 8 * * 0-4` | Sunday to Thursday, 8:30 |\n| `0 6 1 * *` | the first of each month, 6:00 |\n\nSunday is 0, and Saturday is 6.\n\n**Five traps:**\n\n- **The clock is the clock of the server.** And that is mostly UTC: `0 19` runs at ten in the evening in Riyadh. Type `date` on the server first.\n- **`* 19 * * *`** does not mean “at 19:00”. It means **sixty times**, each minute from 19:00 to 19:59.\n- **The `PATH` is short.** Write the full path. `which node` gives it to you.\n- **Without the `>> … 2>&1`** all talk of the program is lost. `2>&1` means: and `stderr` goes to the same place.\n- **Cron does not make up for a time that was missed,** and does not prevent two copies at once. If the job takes twenty minutes and is due each quarter of an hour, two of them run. The next lesson is about that.\n\n**And everything at minute zero?** Everybody writes `0 0 * * *`. So services are crowded exactly at midnight. Choose an odd minute: `17 2 * * *`.'),
      `// when does a line of cron run? Ask a small program, and not your memory
const fits = (field, value) => field.split(",").some(part => {
  const [range, step = "1"] = part.split("/");
  const [from, to = from] = range === "*" ? ["0", "59"] : range.split("-");
  return value >= Number(from) && value <= Number(to) && (value - Number(from)) % Number(step) === 0;
});
function times(line, days) {
  const [minute, hour, , , weekday] = line.split(" "), found = [];
  for (const [day, name] of days) for (let m = 0; m < 1440; m += 1) {
    if (fits(minute, m % 60) && fits(hour, Math.floor(m / 60)) && fits(weekday, day)) found.push(\`\${name} \${String(Math.floor(m / 60)).padStart(2, "0")}:\${String(m % 60).padStart(2, "0")}\`);
  }
  return found;
}
const week = [[4, "Thu"], [5, "Fri"], [0, "Sun"]];
for (const line of ["0 19 * * *", "* 19 * * *", "30 8 * * 0-4", "*/15 9-10 * * 5"]) {
  const list = times(line, week);
  console.log(line.padEnd(17), \`\${list.length} times:\`, list.slice(0, 4).join(", "), list.length > 4 ? "…" : "");
}`,
      B('كتبت `* 7 * * *` لرسالة الصباح. وصلت إلى كل عميل ستون رسالة بين السابعة والثامنة.', 'You wrote `* 7 * * *` for the message of the morning. Each customer got sixty messages between seven and eight.'), { node: 1 }),
    L(B('نسختان معاً: ملف القفل', 'Two copies at once: the lock file'),
      B('النسخ بطيء اليوم، وما زال يعمل حين جاء الموعد التالي. أو شغّلته بيدك في الوقت نفسه. الآن يقرأ اثنان الدفتر نفسه، ويكتبان فوق بعضهما.\n\n**الحل ملف له معنى: «أنا أعمل».** والفكرة الأولى تبدو صحيحة:\n\n```js\nif (existsSync("run.lock")) stop();\nawait writeFile("run.lock", …);              // and between the two lines?\n```\n\nشغّلنا خمس نسخ في اللحظة نفسها، ثلاث مرات. في واحدة منها **دخل اثنان**: نظر كلاهما قبل أن يكتب الآخر. السؤال والكتابة يجب أن يكونا عملاً واحداً:\n\n```js\nconst file = await open("run.lock", "wx");   // make it, and fail if it is there\n```\n\n‏`x` تعني: إن كان موجوداً فارمِ `EEXIST`. والنظام يعطي الملف لواحد فقط. في المرات الثلاث دخل واحد.\n\n**ومن يحذف القفل؟** أنت في `finally`. **لكن الكهرباء لا تعرف `finally`.** يبقى القفل، وكل ليلة بعدها يقول البرنامج «نسخة أخرى تعمل» وينصرف. شهر كامل بلا عمل.\n\nفاكتب في القفل من أنت: رقم العملية (`process.pid`) والوقت. وقبل أن تنصرف اسأل: هل صاحبه حيّ؟\n\n```js\nprocess.kill(pid, 0);        // sends nothing. It throws ESRCH if there is no such process\n```\n\nالإشارة `0` سؤال فقط، رغم اسم الدالة. وجرّبناها في Windows أيضاً.\n\n| القفل | ماذا تفعل؟ |\n| --- | --- |\n| غير موجود | اعمل |\n| صاحبه غير حيّ | خذه واعمل |\n| صاحبه حيّ | انصرف بهدوء، برقم 0 |\n| صاحبه حيّ منذ ست ساعات | انصرف برقم 1، لينظر إنسان |\n\n**حدوده:** جهاز واحد فقط. برنامج على جهازين يحتاج إلى قفل في قاعدة بيانات (الأسبوع 33).',
        'The copy is slow today, and still runs when its next time comes. Or you started it by hand at that moment. Now two of them read the same notebook, and write over each other.\n\n**The cure is a file that means “I am working”.** And the first idea looks right:\n\n```js\nif (existsSync("run.lock")) stop();\nawait writeFile("run.lock", …);              // and between the two lines?\n```\n\nWe started five copies at the same moment, three times. In one of the three **two got in**: both had looked before the other one wrote. The question and the writing have to be one action:\n\n```js\nconst file = await open("run.lock", "wx");   // make it, and fail if it is there\n```\n\nThe `x` means: if it is there, throw an `EEXIST`. And the system gives the file to one only. In all three trials one got in.\n\n**And who deletes the lock?** You do, in the `finally`. **But a power cut knows no `finally`.** The lock stays, and each night after that the program says “another copy is running” and leaves. A whole month without any work.\n\nSo write into the lock who you are: the number of the process (`process.pid`) and the time. And before you leave, ask: is its owner alive?\n\n```js\nprocess.kill(pid, 0);        // sends nothing. It throws ESRCH if there is no such process\n```\n\nThe signal `0` is only a question, in spite of the name of the function. We tried it on Windows too.\n\n| The lock | What do you do? |\n| --- | --- |\n| is not there | work |\n| its owner is not alive | take it, and work |\n| its owner is alive | leave quietly, with a 0 |\n| its owner has been alive for six hours | leave with a 1, so that a person looks |\n\n**Its limits:** one computer only. A program on two computers needs a lock in a database (week 33).'),
      `import { open, readFile, rm, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { once } from "node:events";

const alive = pid => { try { process.kill(pid, 0); return true; } catch (error) { return error.code === "EPERM"; } };      // EPERM: it is there, and belongs to somebody else

async function take(path) {
  try { const file = await open(path, "wx"); await file.writeFile(JSON.stringify({ pid: process.pid, at: Date.now() })); await file.close(); return "I have it"; }
  catch (error) { if (error.code !== "EEXIST") throw error; }
  const { pid } = JSON.parse(await readFile(path, "utf8"));
  if (alive(pid)) return "another copy is working, I leave";
  await rm(path, { force: true });
  return \`the owner is gone. \${await take(path)}\`;
}
console.log("1:", await take("run.lock"));
console.log("2:", await take("run.lock"));
await rm("run.lock");

const other = spawn(process.execPath, ["-e", ""]);                       // a program that ends at once, as after a power cut
await once(other, "close");
await writeFile("run.lock", JSON.stringify({ pid: other.pid, at: 0 }));
console.log("3:", await take("run.lock"));`,
      B('حذفت القفل في أول البرنامج «لأن قفلاً قديماً بقي أمس». الآن لا يمنع القفل أحداً.', 'You deleted the lock at the top of the program, “as an old one was left yesterday”. Now the lock stops nobody.'), { node: 1 }),
    L(B('المساء الذي فات', 'The evening that was missed'),
      B('الجهاز كان مطفأً يوم الخميس والجمعة. ويوم السبت يعمل البرنامج. ماذا يرسل؟\n\n**برنامج يسأل عن «أمس»** يرسل تقرير الجمعة. والخميس لا يعرف عنه أحد أبداً.\n\n**برنامج يسأل دفتره** يقول: آخر يوم أرسلته الأربعاء. فيرسل الخميس والجمعة. الدفتر يجعل الموعد غير مهم.\n\n```js\nconst days = missing(state.lastDay, today);          // every day after the last one that was done\nfor (const day of days) { await sendReport(day); await save({ lastDay: day }); }\n```\n\nيُحفظ بعد كل يوم، فإن توقف في الوسط أكمل. **وضع حداً:** غاب شهرين؟ لا ترسل ستين رسالة في دقيقة. اسأل إنساناً.\n\n**وما هو «اليوم»؟** سؤال فيه خطأ مشهور:\n\n```js\nnew Date().toISOString().slice(0, 10)\n```\n\nهذا يوم **لندن**، لا يومك. جرّبنا الساعة 1:30 صباح 2 يناير في الرياض: أعطت `2027-01-01`. كل ما يعمل بين منتصف الليل والثالثة يكتب تاريخ أمس. قل المنطقة:\n\n```js\nnew Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" })      // 2027-01-02\n```\n\n‏`sv-SE` (السويد) لأن تاريخها يُكتب سنة-شهر-يوم.\n\n**ومنطقة فيها توقيت صيفي** لها ليلة فيها الساعة 2:30 غير موجودة، وليلة هي فيها مرتان. السعودية ليس فيها ذلك، وخادمك قد يكون في بلد فيه. اختر ساعة بعيدة عن 1 إلى 3، أو اترك الخادم على UTC واحسب.',
        'The computer was off on Thursday and Friday. On Saturday the program runs. What does it send?\n\n**A program that asks for “yesterday”** sends the report of Friday. And nobody will ever know of Thursday.\n\n**A program that asks its notebook** says: the last day that I sent was Wednesday. So it sends Thursday and Friday. The notebook makes the time of day unimportant.\n\n```js\nconst days = missing(state.lastDay, today);          // every day after the last one that was done\nfor (const day of days) { await sendReport(day); await save({ lastDay: day }); }\n```\n\nIt saves after each day, so if it stops in the middle it goes on from there. **And set a limit:** was it away for two months? Do not send sixty messages in a minute. Ask a person.\n\n**And what is “today”?** There is a well-known mistake in that question:\n\n```js\nnew Date().toISOString().slice(0, 10)\n```\n\nThis is the day **in London**, and not yours. We tried it for 1:30 in the morning of 2 January in Riyadh: it gave `2027-01-01`. All that runs between midnight and three writes the date of yesterday. Say which zone:\n\n```js\nnew Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" })      // 2027-01-02\n```\n\nIt is `sv-SE` (Sweden) because they write a date as year-month-day.\n\n**And a zone with summer time** has one night in which 2:30 does not exist, and one in which it comes twice. Saudi Arabia has no such thing, but your server may stand in a country that does. Choose an hour far from 1 to 3, or leave the server on UTC and do the sum.'),
      `const DAY = 24 * 60 * 60 * 1000;
const dayIn = (zone, moment) => moment.toLocaleDateString("sv-SE", { timeZone: zone });

function missing(last, today, most = 7) {
  const days = [];
  for (let time = Date.parse(last) + DAY; time < Date.parse(today); time += DAY) days.push(new Date(time).toISOString().slice(0, 10));
  if (days.length > most) throw new Error(\`\${days.length} days are missing since \${last}: a person should decide\`);
  return days;
}
const night = new Date("2027-01-02T01:30:00+03:00");
console.log("toISOString  :", night.toISOString().slice(0, 10));
console.log("Asia/Riyadh  :", dayIn("Asia/Riyadh", night));
console.log("after two days off:", missing("2026-12-30", "2027-01-02"));
console.log("run again today   :", missing("2027-01-01", "2027-01-02"));
try { missing("2026-10-30", "2027-01-02"); } catch (error) { console.log(error.message); }`,
      B('النسخة التي عملت الساعة 00:10 سُمّيت باسم أمس، فكتبت فوق نسخة أمس. كل ليلة.', 'The copy that ran at 00:10 was named after yesterday, and wrote over the copy of yesterday. Each night.'), { node: 1 })
  ],
  practice: [
    P('شغّل مشروع الشهر الماضي من مجلد آخر، ببيئة فارغة وبلا شاشة، بالطريقة التي في المثال الأول.', 'Run last month\'s project from another folder, with empty surroundings and no screen, in the way of the first example.', 'يجد مجلده، ويقول ما ينقصه بوضوح إن نقص شيء.', 'It finds its folder, and says clearly what is missing if something is.'),
    P('افتح Task Scheduler في جهازك (أو `crontab -l`) واقرأ مهمة موجودة، بلا أن تغيّرها: متى تعمل؟ وماذا كانت نتيجتها؟', 'Open the Task Scheduler of your computer (or `crontab -l`) and read a task that is there, without changing it: when does it run, and what was its result?', '‏`Last Run Result` صفر في المهام السليمة: ‏`(0x0)`.', 'The `Last Run Result` is a zero, `(0x0)`, for tasks that are well.'),
    P('اكتب أوامر PowerShell لنسخة المساء عندك في ملف `schedule.ps1`، واشرح كل خيار في تعليق.', 'Write the PowerShell commands for your evening copy into a file `schedule.ps1`, and explain each option in a comment.', 'تجد فيه البطارية، والموعد الفائت، وأطول مدة، ومجلد العمل.', 'It has the battery, the missed time, the longest run, and the working folder.'),
    P('اكتب بأسطر cron: كل يوم 2:17، وكل عشر دقائق بين 9 و17، وكل سبت 10:00. افحصها ببرنامج المثال.', 'Write the lines of cron for: each day at 2:17, every ten minutes from 9 to 17, and each Saturday at 10:00. Check them with the program of the example.', 'عدد المرات في اليوم: 1، و54، و1 يوم السبت فقط.', 'The number of times in a day: 1, 54, and 1 on Saturday only.'),
    P('أضف ملف القفل إلى النسخة، وشغّلها في نافذتين معاً.', 'Add a lock file to the copy, and run it in two windows at once.', 'الثانية تقول سطراً وتنتهي بصفر. والأولى تكمل.', 'The second says one line and ends with a zero. And the first goes on.'),
    P('اقتل النسخة في الوسط، وانظر إلى ملف القفل، ثم شغّلها من جديد.', 'Kill the copy in the middle, look at the lock file, and run it again.', 'القفل بقي، والبرنامج عرف أن صاحبه غير حيّ وأخذه.', 'The lock is still there, and the program knew that its owner was gone and took it.')
  ],
  drills: [
    D(B('اكتب `fits(line, now)`: هل يعمل سطر cron الآن؟ ‏`line` مثل `30 8 * * 0-4`، و`now` كائن `{ minute, hour, day, month, weekday }`. الحقول الخمسة يجب أن توافق كلها. كل حقل: ‏`*`، أو رقم، أو قائمة `1,15`، أو مدى `0-4`، أو خطوة `*/15`.', 'Write `fits(line, now)`: does a line of cron run now? The `line` is like `30 8 * * 0-4`, and `now` is an object `{ minute, hour, day, month, weekday }`. All five fields have to fit. A field is `*`, a number, a list `1,15`, a range `0-4`, or a step `*/15`.'),
      `function fits(line, now) {
  const fields = line.split(" "), values = [now.minute, now.hour, now.day, now.month, now.weekday];
  return fields.every((field, i) => field === "*" || Number(field) === values[i]);
}`,
      { test: `const at = (hour, minute, more) => ({ minute, hour, day: 2, month: 1, weekday: 6, ...more });
expect([fits("0 19 * * *", at(19, 0)), fits("0 19 * * *", at(19, 1)), fits("* 19 * * *", at(19, 59))], [true, false, true], "numbers and stars");
expect([0, 15, 20, 45].map(minute => fits("*/15 * * * *", at(3, minute))), [true, true, false, true], "a step");
expect([0, 4, 5].map(weekday => fits("30 8 * * 0-4", at(8, 30, { weekday }))), [true, true, false], "a range");
expect([1, 15, 16].map(day => fits("0 6 1,15 * *", at(6, 0, { day }))), [true, true, false], "a list");
expect(fits("0 6 1 2 *", at(6, 0, { day: 1 })), false, "another month");` },
      [B('دالة لحقل واحد: ‏`field.split(",").some(part => …)`.', 'A function for one field: `field.split(",").some(part => …)`.'), B('‏`*/15` توافق حين `value % 15 === 0`.', '`*/15` fits when `value % 15 === 0`.'), B('المدى: ‏`const [from, to] = part.split("-").map(Number)`.', 'A range: `const [from, to] = part.split("-").map(Number)`.')],
      `function fits(line, now) {
  const one = (part, value) => {
    if (part === "*") return true;
    if (part.startsWith("*/")) return value % Number(part.slice(2)) === 0;
    const [from, to = from] = part.split("-").map(Number);
    return value >= from && value <= to;
  };
  const values = [now.minute, now.hour, now.day, now.month, now.weekday];
  return line.split(" ").every((field, i) => field.split(",").some(part => one(part, values[i])));
}`),
    D(B('اكتب `lockState(lock, isAlive, now)`: ‏`lock` هي `null` أو `{ pid, at }`، و`isAlive(pid)` تجيب. أعد `"go"` إن لم يوجد قفل أو كان صاحبه غير حيّ، و`"busy"` إن كان حياً، و`"look"` إن كان حياً منذ أكثر من ست ساعات. قفل تالف (بلا `pid` رقمي) ليس له صاحب: ‏`"go"`. ولا تسأل `isAlive` إلا عن رقم.', 'Write `lockState(lock, isAlive, now)`: `lock` is `null` or `{ pid, at }`, and `isAlive(pid)` answers. Return `"go"` if there is no lock or its owner is not alive, `"busy"` if it is alive, and `"look"` if it has been alive for more than six hours. A broken lock (with no number as its `pid`) has no owner: `"go"`. Ask `isAlive` only about a number.'),
      `function lockState(lock, isAlive, now) {
  if (!lock) return "go";
  return now - lock.at > 6 * 60 * 60 * 1000 ? "go" : "busy";
}`,
      { test: `const HOUR = 3600000, asked = [], isAlive = pid => { asked.push(pid); return pid === 7; };
expect(lockState(null, isAlive, 0), "go", "no lock");
expect([lockState({ pid: 7, at: 0 }, isAlive, HOUR), lockState({ pid: 8, at: 0 }, isAlive, HOUR)], ["busy", "go"], "alive, and gone");
expect([lockState({ pid: 7, at: 0 }, isAlive, 6 * HOUR), lockState({ pid: 7, at: 0 }, isAlive, 7 * HOUR)], ["busy", "look"], "alive for long");
asked.length = 0;
expect([lockState({}, isAlive, 0), lockState({ pid: "7" }, isAlive, 0), asked], ["go", "go", []], "a broken lock");` },
      [B('‏`Number.isInteger(lock?.pid)` سؤال واحد عن القفل الغائب والتالف.', '`Number.isInteger(lock?.pid)` is one question for a lock that is missing or broken.'), B('عمر القفل وحده لا يكفي: عمل طويل سليم ليس ميتاً.', 'The age of the lock alone is not enough: a long and healthy job is not dead.')],
      `function lockState(lock, isAlive, now) {
  if (!Number.isInteger(lock?.pid) || !isAlive(lock.pid)) return "go";
  return now - lock.at > 6 * 60 * 60 * 1000 ? "look" : "busy";
}`),
    D(B('اكتب `missing(last, today, most)`: كل الأيام بعد `last` وقبل `today`، مثل `2027-01-02`، من الأقدم. ‏`last` هي `null` في أول مرة: أعد أمس فقط. وإن زاد العدد على `most` فارمِ خطأ فيه العدد. والتواريخ تعبر نهاية الشهر والسنة.', 'Write `missing(last, today, most)`: all days after `last` and before `today`, such as `2027-01-02`, the oldest first. The first time `last` is `null`: return only yesterday. If there are more than `most`, throw an error with the number. The dates cross the end of a month and of a year.'),
      `function missing(last, today, most) {
  const [year, month, day] = today.split("-").map(Number);
  return [\`\${year}-\${month}-\${day - 1}\`];
}`,
      { test: `expect(missing("2026-12-29", "2027-01-02", 7), ["2026-12-30", "2026-12-31", "2027-01-01"], "over the end of the year");
expect(missing("2027-01-01", "2027-01-02", 7), [], "nothing is missing");
expect(missing(null, "2027-03-01", 7), ["2027-02-28"], "the first time");
const why = (...args) => { try { missing(...args); return "no error"; } catch (error) { return error.message; } };
assert(why("2026-12-01", "2027-01-02", 7).includes("31"), "too many: the error names 31");
expect(missing("2026-12-25", "2027-01-02", 7).length, 7, "seven are allowed");
expect(missing("2027-01-05", "2027-01-02", 7), [], "a last day in the future");` },
      [B('‏`Date.parse("2027-01-02")` رقم، واليوم `86_400_000`.', '`Date.parse("2027-01-02")` is a number, and a day is `86_400_000`.'), B('‏`last === null` تساوي: ابدأ من أمس.', '`last === null` means: begin with yesterday.'), B('‏`new Date(time).toISOString().slice(0, 10)` صحيحة هنا، فالوقت بُني من UTC.', '`new Date(time).toISOString().slice(0, 10)` is right here, as the time was made from UTC.')],
      `function missing(last, today, most) {
  const DAY = 86_400_000, end = Date.parse(today), days = [];
  for (let time = last === null ? end - DAY : Date.parse(last) + DAY; time < end; time += DAY) {
    days.push(new Date(time).toISOString().slice(0, 10));
  }
  if (days.length > most) throw new Error(\`\${days.length} days are missing\`);
  return days;
}`),
    D(B('اكتب `untilNext(now, time, offset)`: كم ميلي ثانية بقي حتى الموعد التالي؟ ‏`now` بالميلي ثانية (UTC)، و`time` مثل `"19:00"` بتوقيت المكان، و`offset` فرق المكان عن UTC بالدقائق (الرياض 180). إن كان الموعد الآن تماماً فالجواب يوم كامل.', 'Write `untilNext(now, time, offset)`: how many milliseconds are left until the next time? `now` is in milliseconds (UTC), `time` is like `"19:00"` on the clock of the place, and `offset` is its distance from UTC in minutes (Riyadh is 180). If it is exactly that time now, the answer is a whole day.'),
      `function untilNext(now, time, offset) {
  const [hour, minute] = time.split(":").map(Number);
  const today = new Date(now);
  return today.setUTCHours(hour, minute, 0, 0) - now;
}`,
      { test: `const at = text => Date.parse(text), HOUR = 3600000;
expect(untilNext(at("2027-01-02T15:00:00Z"), "19:00", 180), HOUR, "18:00 in Riyadh: one hour");
expect(untilNext(at("2027-01-02T16:30:00Z"), "19:00", 180), 23.5 * HOUR, "it is over for today");
expect(untilNext(at("2027-01-02T16:00:00Z"), "19:00", 180), 24 * HOUR, "exactly now");
expect(untilNext(at("2027-01-01T22:00:00Z"), "01:30", 180), HOUR / 2, "after midnight there, before midnight here");
expect(untilNext(at("2027-01-02T12:00:00Z"), "06:00", -300), 23 * HOUR, "west of London");` },
      [B('انقل الساعة إلى وقت المكان: ‏`now + offset * 60_000`. ثم خذ الباقي من اليوم: ‏`% DAY`.', 'Shift the clock to the time of the place: `now + offset * 60_000`. Then take what is over of the day: `% DAY`.'), B('‏`(target - current + DAY) % DAY`، والصفر يصير يوماً.', '`(target - current + DAY) % DAY`, and a zero becomes a day.')],
      `function untilNext(now, time, offset) {
  const DAY = 86_400_000, MINUTE = 60_000;
  const [hour, minute] = time.split(":").map(Number);
  const current = (now + offset * MINUTE) % DAY, target = (hour * 60 + minute) * MINUTE;
  return (target - current + DAY) % DAY || DAY;
}`),
    D(B('اكتب `once(jobs, day, done, work)`: ‏`jobs` أسماء أعمال، و`done` قائمة نصوص مثل `"report 2027-01-02"` لما تم. نفّذ `await work(job, day)` لكل عمل **لم يتم في هذا اليوم**، وأضفه إلى `done` بعد نجاحه. إن فشل عمل فأكمل الباقي. أعد أسماء ما فشل.', 'Write `once(jobs, day, done, work)`: `jobs` are names, and `done` is a list of texts such as `"report 2027-01-02"` for what was done. Do `await work(job, day)` for each job that **was not done on this day**, and add it to `done` after it worked. If one fails, go on with the rest. Return the names of those that failed.'),
      `async function once(jobs, day, done, work) {
  for (const job of jobs) {
    done.push(\`\${job} \${day}\`);
    await work(job, day);
  }
  return [];
}`,
      { test: `const ran = [], done = ["copy 2027-01-02", "report 2027-01-01"];
let broken = true;
const work = async (job, day) => { await null; ran.push(\`\${job} \${day}\`); if (job === "report" && broken) throw new Error("no printer"); };
expect(await once(["copy", "report", "mail"], "2027-01-02", done, work), ["report"], "what failed");
expect(ran, ["report 2027-01-02", "mail 2027-01-02"], "the copy was done already");
expect(done, ["copy 2027-01-02", "report 2027-01-01", "mail 2027-01-02"], "a failed job is not done");
broken = false; ran.length = 0;
expect([await once(["copy", "report", "mail"], "2027-01-02", done, work), ran], [[], ["report 2027-01-02"]], "the second run does what is left");` },
      [B('‏`continue` إن كان `done.includes(key)`.', '`continue` if `done.includes(key)`.'), B('‏`done.push(key)` بعد `await work`، داخل `try`.', '`done.push(key)` comes after the `await work`, inside the `try`.')],
      `async function once(jobs, day, done, work) {
  const failed = [];
  for (const job of jobs) {
    const key = \`\${job} \${day}\`;
    if (done.includes(key)) continue;
    try { await work(job, day); done.push(key); }
    catch { failed.push(job); }
  }
  return failed;
}`)
  ],
  code: [
    C(B('‏lock.mjs: نسخة واحدة في كل وقت', 'lock.mjs: one copy at a time'), `// lock.mjs      put the work of your program into \`alone\`, and a second copy leaves by itself
import { mkdir, open, readFile, rm } from "node:fs/promises";
import { dirname } from "node:path";

const alive = pid => {
  try { process.kill(pid, 0); return true; }                          // only a question: nothing is sent
  catch (error) { return error.code === "EPERM"; }                    // it is there, and belongs to somebody else
};

async function take(path) {
  const file = await open(path, "wx");                                // make it, or fail: one action, so only one gets in
  await file.writeFile(JSON.stringify({ pid: process.pid, at: new Date().toISOString() }));
  await file.close();
}

export async function alone(path, work, { hours = 6, say = console.error } = {}) {
  await mkdir(dirname(path), { recursive: true });
  try { await take(path); }
  catch (error) {
    if (error.code !== "EEXIST") throw error;
    let owner = {};
    try { owner = JSON.parse(await readFile(path, "utf8")); } catch { /* broken, or just gone */ }
    if (Number.isInteger(owner.pid) && alive(owner.pid)) {
      const late = Date.now() - Date.parse(owner.at) > hours * 3_600_000;
      say(\`another copy (\${owner.pid}) has been working since \${owner.at}\${late ? ": please look at it" : ""}\`);
      process.exitCode = late ? 1 : 0;
      return;
    }
    say("the last copy ended without cleaning up, I take over");
    await rm(path, { force: true });
    await take(path);                                                  // if somebody was faster, this throws, and that is right
  }
  try { return await work(); }
  finally { await rm(path, { force: true }); }
}

// await alone(join(import.meta.dirname, "data", "run.lock"), async () => { … });`, { node: 1 })
  ],
  words: [
    W('schedule', 'مواعيد يعمل فيها برنامج وحده', 'the times at which a program runs by itself', 'The copy is on the schedule for 19:00.'),
    W('cron', 'جدول المواعيد في Linux', 'the scheduler of Linux', 'Cron starts it each morning.'),
    W('unattended', 'يعمل ولا إنسان أمامه', 'running with no person in front of it', 'An unattended job never asks a question.'),
    W('stale lock', 'قفل بقي بعد أن انتهى صاحبه', 'a lock that stayed after its owner ended', 'After the power cut there was a stale lock.'),
    W('process ID', 'رقم يعطيه النظام لكل برنامج يعمل', 'the number that the system gives to each running program', 'The lock holds the process ID.'),
    W('missed run', 'موعد مر والجهاز مطفأ', 'a time that passed while the computer was off', 'The notebook makes up for a missed run.')
  ],
  read: [
    R('PowerShell: New-ScheduledTaskSettingsSet', 'https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/new-scheduledtasksettingsset', 'اقرأ وصف الخيارات الأربعة المذكورة في الدرس.', 'Read what it says of the four options in the lesson.'),
    R('crontab.guru', 'https://crontab.guru/', 'اكتب سطر cron، واقرأ معناه بالكلام.', 'Type a line of cron, and read what it means in words.')
  ],
  challenge: B('اجعل مشروع الشهر الماضي يعمل وحده فعلاً أسبوعاً كاملاً على جهازك: قفل، ودفتر، و`schedule.ps1` أو سطر cron. في اليوم الثالث أطفئ الجهاز وقت الموعد. وفي الخامس شغّله بيدك قبل الموعد بدقيقة. وفي السابع اقتله في الوسط. ثم أجب من السجل وحده: ماذا حدث في كل يوم؟ وهل النسخة كاملة؟',
        'Let last month\'s project really run by itself for a whole week on your computer: a lock, a notebook, and a `schedule.ps1` or a line of cron. On the third day switch the computer off at that time. On the fifth start it by hand a minute before. On the seventh kill it in the middle. Then answer from the log alone: what happened on each day, and is the copy whole?'),
  quiz: [
    T(B('كم مرة في اليوم يعمل السطر `* 7 * * *`؟', 'How many times a day does the line `* 7 * * *` run?'), ['60'], B('النجمة في خانة الدقيقة تعني كل دقيقة من الساعة السابعة.', 'A star in the place of the minute means each minute of the seventh hour.'), {}),
    T(B('الخادم على UTC، وتريد العمل الساعة 19:00 في الرياض. اكتب أول حقلين في cron.', 'The server is on UTC, and you want the job at 19:00 in Riyadh. Type the first two fields of the cron line.'), ['0 16'], B('الرياض قبل UTC بثلاث ساعات، فالساعة هناك 16:00.', 'Riyadh is three hours ahead of UTC, so it is 16:00 there.'), {}),
    T(B('‏`open("run.lock", "____")`: أكمل ما يجعلها تفشل إن كان الملف موجوداً.', '`open("run.lock", "____")`: complete what makes it fail if the file is there.'), ['wx', 'wx+', 'ax'], B('السؤال والصنع عمل واحد، فلا يدخل اثنان معاً.', 'The question and the making are one action, so two cannot get in together.'), {}),
    Q(B('برنامج يعمل بيدك، ولا يعمل من الجدول. ماذا تفحص أولاً؟', 'A program works by hand, and not from the schedule. What do you check first?'), [
      B('المجلد والمسارات والبيئة', 'the folder, the paths, the variables'),
      B('نسخة نظام التشغيل', 'the version of the system'),
      B('سرعة القرص في الليل', 'the speed of the disk at night'),
      B('حجم ملف البرنامج', 'the size of the program file')
    ], B('الكود نفسه. الذي تغيّر هو ما حوله: أين يقف، وما يرثه.', 'The code is the same. What changed is around it: where it stands, and what it inherits.')),
    Q(B('ما المعتاد في Windows لمهمة والحاسوب على البطارية؟', 'What is the usual on Windows for a task while the laptop is on battery?'), [
      B('لا تبدأ', 'it does not start'),
      B('تبدأ كالعادة', 'it starts as always'),
      B('تبدأ وتعمل أبطأ', 'it starts and runs slower'),
      B('تسأل المستخدم', 'it asks the user')
    ], B('وتتوقف أيضاً إن فُصل الشاحن وهي تعمل. غيّر ذلك بخيارين.', 'And it stops if the charger is pulled while it runs. Two options change that.')),
    Q(B('نسختان تنظران بـ`existsSync` ثم تكتبان القفل. ما الخطر؟', 'Two copies look with `existsSync` and then write the lock. What is the danger?'), [
      B('تنظران معاً قبل أن تكتب إحداهما', 'both look before one of them writes'),
      B('‏`existsSync` لا ترى ملفات القفل', '`existsSync` does not see lock files'),
      B('القفل يُحذف بعد دقيقة', 'the lock is deleted after a minute'),
      B('الثانية تحذف برنامج الأولى', 'the second deletes the program of the first')
    ], B('رأينا ذلك في مرة من ثلاث. ‏`wx` تجعل الاثنين عملاً واحداً.', 'We saw it in one of three trials. A `wx` makes the two into one action.')),
    Q(B('بقي القفل بعد انقطاع الكهرباء. كيف تعرف أنه قديم؟', 'The lock stayed after a power cut. How do you know that it is an old one?'), [
      B('صاحبه المكتوب فيه غير حيّ', 'the owner named in it is not alive'),
      B('حجمه صفر بايت دائماً', 'its size is always zero bytes'),
      B('عمره أكثر من دقيقة', 'it is more than a minute old'),
      B('النظام يحذفه عند البدء', 'the system deletes it at the start')
    ], B('‏`process.kill(pid, 0)` تسأل فقط. والعمر وحده يظلم عملاً طويلاً سليماً.', '`process.kill(pid, 0)` only asks. And the age alone is unfair to a long and healthy job.')),
    Q(B('الجهاز كان مطفأً يومين. أي برنامج لا يضيع عليه شيء؟', 'The computer was off for two days. Which program loses nothing?'), [
      B('الذي يسأل دفتره عن آخر يوم تم', 'the one that asks its notebook for the last day done'),
      B('الذي يعمل كل يوم على «أمس»', 'the one that works on “yesterday” each day'),
      B('الذي يعمل كل ساعة على «اليوم»', 'the one that works on “today” each hour'),
      B('الذي يعمل مرتين في الليل', 'the one that runs twice a night')
    ], B('الدفتر يجعل الموعد غير مهم: كل ما لم يتم يأتي دوره.', 'With a notebook the time does not matter: whatever was not done gets its turn.')),
    O(B('رتّب عمل برنامج يعمل وحده.', 'Put in order the work of a program that runs alone.'), [
      B('يأخذ القفل', 'takes the lock'),
      B('يقرأ الدفتر: ماذا بقي؟', 'reads the notebook: what is left?'),
      B('يعمل يوماً ويحفظ', 'does one day, and saves'),
      B('يكتب سطر النهاية', 'writes the last line'),
      B('يترك القفل وينتهي برقم', 'gives back the lock, and ends with a code')
    ], B('القفل قبل القراءة، وإلا قرأ اثنان الدفتر نفسه.', 'The lock comes before the reading, or two would read the same notebook.'))
  ]
};
