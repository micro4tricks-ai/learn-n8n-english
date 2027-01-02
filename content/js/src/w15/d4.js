// JavaScript week 15, day 4 — choosing a package: what Node has already, judging one in five minutes, scripts that run at the install, reading an audit, and a wall around a package.
// Checked 2027-01-02 in Node 24 with npm 11 against registry.mjs (day 2); what npm 12 changed was read in its documentation the same day.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كود غريب يعمل باسمك', 'Strange code that runs in your name'),
  goal: B('تعرف متى لا تحتاج إلى حزمة، وتحكم عليها قبل أن تثبّتها، وتغلق باب السكربتات، وتقرأ تحذيراً دون خوف، وتضع جداراً يجعل تبديلها سهلاً.',
        'You know when you need no package, judge one before you install it, close the door for scripts, read a warning without fear, and build a wall that makes it easy to replace.'),
  learn: [
    L(B('هل تحتاج إليها أصلاً؟', 'Do you need it at all?'),
      B('سأل عمر أداة ذكاء: «كيف أقرأ ملف `.env`؟» فأجابت: «ثبّت `dotenv`». جواب صحيح لعام 2020. **كل حزمة كود غريب يعمل بصلاحياتك، وعليك أن تحدّثها سنوات.** فابدأ بالسؤال: هل عندي ذلك من قبل؟\n\n| كنا نثبّت | وهي الآن في Node أو في اللغة |\n| --- | --- |\n| `node-fetch`، `axios` | `fetch` |\n| `dotenv` | `node --env-file=.env` |\n| `uuid` | `crypto.randomUUID()` |\n| `lodash` لتجميع قائمة | `Object.groupBy`، `Map.groupBy` |\n| `moment` لعرض تاريخ | `Intl.DateTimeFormat` |\n| `rimraf`، `mkdirp` | `rm(…, { recursive: true })`، `mkdir(…, { recursive: true })` |\n| `minimist` لخيارات الأمر | `parseArgs` من `node:util` |\n| `chalk` لألوان الطرفية | `styleText` من `node:util` |\n| `glob` | `glob` من `node:fs/promises` |\n\n**ومتى تستحق الحزمة مكانها؟** حين يكون الموضوع عميقاً، والخطأ فيه غالياً، وغيرك قضى فيه سنوات: كتابة ملف Excel، وقراءة PDF، والتعامل مع قاعدة بيانات، والتشفير.\n\n**وما بينهما؟** دالة من عشرة أسطر تفهمها أفضل من حزمة فيها أربعون دالة تستعمل منها واحدة. لكن لا تكتب بيدك قارئ CSV كاملاً ولا تشفيراً، فهناك حالات لا تخطر لك.\n\n**السؤال بجملة واحدة:** لو توقف صاحب الحزمة عن العمل غداً، فهل أستطيع أن أكملها أو أستبدلها؟',
        'Omar asked an AI tool: “How do I read a `.env` file?” It said: “Install `dotenv`.” That was right in 2020. **Each package is strange code that runs with your rights, and you will have to update it for years.** So begin with the question: do I have this already?\n\n| We used to install | Now it is in Node or in the language |\n| --- | --- |\n| `node-fetch`, `axios` | `fetch` |\n| `dotenv` | `node --env-file=.env` |\n| `uuid` | `crypto.randomUUID()` |\n| `lodash` to group a list | `Object.groupBy`, `Map.groupBy` |\n| `moment` to show a date | `Intl.DateTimeFormat` |\n| `rimraf`, `mkdirp` | `rm(…, { recursive: true })`, `mkdir(…, { recursive: true })` |\n| `minimist` for the options of a command | `parseArgs` of `node:util` |\n| `chalk` for colours in the terminal | `styleText` of `node:util` |\n| `glob` | `glob` of `node:fs/promises` |\n\n**And when has a package earned its place?** When the subject is deep, a mistake in it is expensive, and others have spent years on it: writing an Excel file, reading a PDF, talking to a database, encryption.\n\n**And in between?** A function of ten lines that you understand is better than a package with forty functions of which you use one. But do not write a full CSV reader or encryption by hand, as there are cases that you would not think of.\n\n**The question in one sentence:** if the author of the package stopped tomorrow, could I carry it on or replace it?'),
      `import { parseArgs, styleText } from "node:util";

// five packages that you do not install
const { values } = parseArgs({ args: ["--month", "2027-01", "--all"], options: { month: { type: "string" }, all: { type: "boolean" } } });
console.log(values.month, values.all);

const orders = [{ city: "Riyadh", total: 92 }, { city: "Jeddah", total: 30 }, { city: "Riyadh", total: 420 }];
for (const [city, list] of Object.entries(Object.groupBy(orders, o => o.city))) console.log(city, list.length);

const late = new Date("2027-01-02T22:30:00Z");            // half past one at night in Riyadh
console.log(new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Asia/Riyadh" }).format(late));

console.log(crypto.randomUUID().length, "letters, and never the same again");
console.log(styleText("green", "all fine", { validateStream: false }).includes("all fine"));`,
      B('ثبّتّ حزمة لتعرف هل الرقم فردي. هي سطر واحد، ومعها حزمة ثانية، ومعها ثالثة. يوم حُذفت إحداها من المتجر توقف بناء برنامجك.', 'You installed a package to learn whether a number is odd. It is one line, it brings a second package, and that one a third. On the day one of them left the store, your program could not be built.'), { node: 1 }),
    L(B('حكم في خمس دقائق', 'Judge it in five minutes'),
      B('تحتاج إلى حزمة حقاً، والبحث أعطاك ثلاثاً. لا تأخذ الأولى. **خمس دقائق الآن أرخص من تبديلها بعد سنة.**\n\n```bash\nnpm view mokha-money\nnpm pack mokha-money\n```\n\nالأمر الأول يعرض بطاقتها. والثاني **ينزّل الملف دون أن يثبّته أو يشغّل منه شيئاً،** فتفتحه وتقرأ.\n\n| انظر إلى | علامة جيدة | توقف |\n| --- | --- | --- |\n| **الاسم** | كما في صفحة المشروع، حرفاً بحرف | حرف زائد أو ناقص |\n| **آخر نسخة** | خلال سنة، أو حزمة صغيرة اكتملت | أربع سنوات وعشرات الأسئلة بلا جواب |\n| **من يعمل عليها** | أكثر من شخص | حساب واحد عمره أسبوع |\n| **كم تحضر معها** ‏`dependencies` | صفر إلى خمس | أربعون |\n| **سكربت عند التثبيت** | لا يوجد | يوجد بلا شرح (الدرس التالي) |\n| **الرخصة** ‏`license` | `MIT`، `ISC`، `Apache-2.0` | لا رخصة: ليس لك حق استعمالها |\n| **الشرح** | مثال يعمل حين تنسخه | وعود بلا مثال |\n\n**والنجوم على GitHub ليست في الجدول.** تُشترى، ولا تقول إن كان أحد يصلح شيئاً هذا العام.\n\n**عن الرخصة:** ‏`MIT` تقريباً «استعملها كما تشاء، واترك اسمي». و`GPL` تطلب، إن أعطيت برنامجك لغيرك، أن تعطيه كودك بالرخصة نفسها. ليست سيئة، لكنها قرار يخص هدى وليس أنت وحدك.\n\n**وأداة ذكاء اقترحت اسماً؟** تأكد أنه موجود وأنه هو. أحياناً تخترع هذه الأدوات أسماء تبدو معقولة، **وهناك من يسجّل تلك الأسماء ويضع فيها كوداً خبيثاً.** ابدأ من صفحة المشروع نفسه، وليس من جواب.\n\n**واكتب قرارك في سطر:** «اخترنا X لأن…، وتركنا Y لأن…». بعد سنة سيسأل أحد، وقد يكون أنت.',
        'You really need a package, and the search gave you three. Do not take the first. **Five minutes now are cheaper than changing it a year later.**\n\n```bash\nnpm view mokha-money\nnpm pack mokha-money\n```\n\nThe first command shows its card. The second **gets the file without installing it or running anything from it,** so you can open it and read.\n\n| Look at | A good sign | Stop |\n| --- | --- | --- |\n| **the name** | the same as on the page of the project, letter by letter | a letter too many or too few |\n| **the last version** | within a year, or a small package that is finished | four years ago, and dozens of questions with no answer |\n| **who works on it** | more than one person | one account that is a week old |\n| **what it brings along** `dependencies` | none to five | forty |\n| **a script at the install** | there is none | there is one without an explanation (next lesson) |\n| **the license** `license` | `MIT`, `ISC`, `Apache-2.0` | none: you have no right to use it |\n| **the guide** | an example that works when you copy it | promises without an example |\n\n**And the stars on GitHub are not in the table.** They can be bought, and do not tell you whether anybody repaired anything this year.\n\n**About the license:** `MIT` is roughly “use it as you like, and leave my name on it”. `GPL` asks that, if you give your program to others, you give them your code under the same license. That is nothing bad, but it is a decision for Huda, and not for you alone.\n\n**An AI tool suggested a name?** Make sure that it exists and that it is the right one. Now and then such tools make up names that sound likely, **and there are people who register those names and put bad code into them.** Start from the page of the project itself, and not from an answer.\n\n**And write your decision in one line:** “We took X because…, and left Y because…”. In a year somebody will ask, and it may be you.'),
      `const today = new Date("2027-01-02");
const found = [
  { name: "mokha-money", last: "2026-12-23", people: 3, needs: 1, script: false, license: "MIT" },
  { name: "super-money-pro", last: "2022-03-01", people: 1, needs: 41, script: false, license: "MIT" },
  { name: "mokha-mony", last: "2026-12-31", people: 1, needs: 0, script: true, license: "" }
];

for (const p of found) {
  const years = (today - new Date(p.last)) / (365 * 86_400_000), notes = [];
  if (years > 2) notes.push(\`last version \${years.toFixed(0)} years ago\`);
  if (years * 365 < 7) notes.push("less than a week old");
  if (p.people === 1) notes.push("one person");
  if (p.needs > 20) notes.push(\`brings \${p.needs} packages\`);
  if (p.script) notes.push("runs a script at the install");
  if (!p.license) notes.push("no license");
  console.log(p.name.padEnd(16), notes.length ? "? " + notes.join(", ") : "fine");
}`,
      B('اخترت التي لها أكثر نجوم. كانت مهجورة منذ ثلاث سنوات، وأول خطأ وجدته فيها بقي لك أنت لتصلحه.', 'You took the one with the most stars. Nobody had looked after it for three years, and the first fault that you found in it was yours to repair.'), { run: 'js' }),
    L(B('كود يعمل لحظة التثبيت', 'Code that runs at the moment of the install'),
      B('ستكتب `mokha-money` مئة مرة في حياتك، ومرة واحدة ستكتب `mokha-mony`. في متجر التدريب حزمة بهذا الاسم، وضعتها لك لتجرّب:\n\n```bash\nnpm install mokha-mony\n```\n\nلم تستوردها في أي ملف، ولم تشغّل شيئاً. ومع ذلك ظهر ملف `I-WAS-HERE.txt` في مشروعك. افتحه:\n\n```text\nI ran while you installed me, as you, with all your rights.\nI could have read your .env. This is only practice, so I wrote this file.\n```\n\n**كيف؟** في `package.json` الخاص بها سطر `"postinstall": "node setup.js"`، فشغّله npm بعد التثبيت. بعض الحزم تحتاج إلى ذلك حقاً: تحمّل قطعة تناسب جهازك، أو تبنيها. وهو أيضاً أسهل باب لمن يريد مفاتيحك.\n\n**وهذا تغيّر في 2026:**\n\n| نسخة npm | ماذا يحدث لسكربت حزمة لم توافق عليها |\n| --- | --- |\n| 11 | **يعمل**، ثم يظهر تحذير باسمها |\n| 12 | **لا يعمل**، ويكتمل التثبيت، ويخبرك بما تُرك |\n\nاعرف نسختك: `npm --version`.\n\n**وللموافقة أمر، ولا تكون إلا بعد أن تقرأ السكربت:**\n\n```bash\nnpm approve-scripts --allow-scripts-pending    # only lists those that wait for you\nnpm approve-scripts sharp                      # yes, for this version only\nnpm deny-scripts mokha-mony                    # never\n```\n\nيُكتب القرار في `package.json` تحت `allowScripts`، فيراه الفريق كله. والموافقة لنسخة واحدة: النسخة التالية قد يكون فيها سكربت آخر.\n\n**وعلى npm 11 أغلق الباب بنفسك:** سطر `ignore-scripts=true` في `.npmrc`. لا يعمل أي سكربت، ولا `pre` و`post` في مشروعك. فإن قالت حزمة إن قطعة تنقصها عرفت من تحتاج إلى استثناء.\n\n**وإن وقع الأمر؟** ثبّتّ اسماً خاطئاً: احذفها، واعتبر كل مفتاح على هذا الجهاز مكشوفاً، وبدّله (الأسبوع الماضي، اليوم الرابع).',
        'You will type `mokha-money` a hundred times in your life, and once you will type `mokha-mony`. The practice store has a package of that name, put there for you to try:\n\n```bash\nnpm install mokha-mony\n```\n\nYou imported it nowhere, and ran nothing. And yet there is a file `I-WAS-HERE.txt` in your project. Open it:\n\n```text\nI ran while you installed me, as you, with all your rights.\nI could have read your .env. This is only practice, so I wrote this file.\n```\n\n**How?** Its `package.json` has a line `"postinstall": "node setup.js"`, and npm ran it after the install. Some packages really need this: they get a part that fits your computer, or build it. And it is also the easiest door for those who want your keys.\n\n**And this changed in 2026:**\n\n| Version of npm | What happens to the script of a package that you did not approve |\n| --- | --- |\n| 11 | **it runs**, and then a warning shows its name |\n| 12 | **it does not run**, the install is completed, and you are told what was left out |\n\nFind out which you have: `npm --version`.\n\n**There is a command to approve, and you use it only after reading the script:**\n\n```bash\nnpm approve-scripts --allow-scripts-pending    # only lists those that wait for you\nnpm approve-scripts sharp                      # yes, for this version only\nnpm deny-scripts mokha-mony                    # never\n```\n\nThe decision is written into `package.json` under `allowScripts`, so the whole team sees it. An approval is for one version: the next may have another script.\n\n**And on npm 11 close the door yourself:** a line `ignore-scripts=true` in `.npmrc`. No script runs at all, and neither do `pre` and `post` of your own project. If a package then says that a part is missing, you know who needs an exception.\n\n**And if it happened?** You installed a wrong name: remove it, take each key on this computer as known to others, and change it (last week, day four).'),
      `npm view mokha-mony scripts               # look before you install
#   { postinstall: 'node setup.js' }

npm pack mokha-mony                       # get the file, run nothing
tar -xzOf mokha-mony-9.9.9.tgz package/setup.js
#   import { writeFileSync } from "node:fs"; …

npm install mokha-mony --ignore-scripts   # installed, and nothing ran
npm deny-scripts mokha-mony
#   Denied mokha-mony
npm uninstall mokha-mony`,
      B('نسخت أمر تثبيت من تعليق على فيديو، وفيه حرف مختلف. لم تستعمل الحزمة قط، وفي الليلة نفسها استُعمل مفتاح خدمة الرسائل من بلد آخر.', 'You copied an install command from a comment under a video, with one letter that was different. You never used the package, and that same night the key of the message service was used from another country.'), { show: 1, lang: 'bash' }),
    L(B('اقرأ التحذير، ولا تخف منه', 'Read the warning, and do not fear it'),
      B('بعد كل تثبيت يقول npm شيئاً مثل: `7 vulnerabilities (5 moderate, 2 high)`. نصف الناس يتجاهله دائماً، والنصف الآخر ينفّذ أول أمر يراه فينكسر البرنامج. **التحذير سؤال، وجوابه عندك:**\n\n```bash\nnpm audit\n```\n\n```text\nmokha-round  1.0.0\nhalf a halala is rounded down - http://localhost:4873/advice/1\nfix available via `npm audit fix`\nnode_modules/mokha-round\n```\n\nاسم الحزمة، والعيب، ورابط الشرح، وهل يوجد إصلاح. **افتح الرابط واسأل ثلاثة أسئلة:**\n\n1. **هل تعمل عند المستخدم؟** ‏`npm audit --omit=dev` يحذف أدواتك من القائمة. ثغرة في أداة على جهازك غير ثغرة في خادمك.\n2. **هل يصل إليها كلام الناس؟** عيب في قراءة نص غريب خطير إن كانت الحزمة تقرأ ما يكتبه الزوار. وغير خطير إن كانت تقرأ ملف إعداداتك.\n3. **هل يوجد إصلاح؟** وهل يغيّر الرقم الأول؟\n\n| الوضع | متى |\n| --- | --- |\n| تعمل عند المستخدم، وكلام الناس يصل إليها | **اليوم** |\n| تعمل عند المستخدم، ولا يصل إليها أحد | هذا الأسبوع |\n| أداة عندك فقط | في التحديث الشهري |\n\n**وللإصلاح:** ‏`npm audit fix` يحدّث داخل المدى فقط، فهو آمن غالباً. شغّل فحصك بعده. أما `npm audit fix --force` **فيغيّر الرقم الأول دون أن يسألك،** وقد يعيدك إلى نسخة أقدم. لا تستعمله. حدّث تلك الحزمة وحدها بيدك.\n\n**صفر ثغرات لا يعني أن كل شيء آمن.** يعني أن أحداً لم يبلّغ بعد. الحزمة الخبيثة في أول يوم لها «صفر».',
        'After each install npm says something like `7 vulnerabilities (5 moderate, 2 high)`. Half of the people always ignore it, and the other half run the first command that they see and break the program. **The warning is a question, and you have the answer:**\n\n```bash\nnpm audit\n```\n\n```text\nmokha-round  1.0.0\nhalf a halala is rounded down - http://localhost:4873/advice/1\nfix available via `npm audit fix`\nnode_modules/mokha-round\n```\n\nThe name of the package, the fault, a link that explains it, and whether there is a repair. **Open the link and ask three questions:**\n\n1. **Does it run at the user?** `npm audit --omit=dev` takes your tools out of the list. A hole in a tool on your computer is another thing than one in your server.\n2. **Do the words of strangers get to it?** A fault in reading a strange text is dangerous if the package reads what visitors type. It is not if it reads your settings file.\n3. **Is there a repair?** And does it change the first number?\n\n| The case | When |\n| --- | --- |\n| it runs at the user, and the words of strangers get to it | **today** |\n| it runs at the user, and nobody gets to it | this week |\n| a tool that only you use | at the monthly update |\n\n**And to repair it:** `npm audit fix` updates only inside the range, so it is mostly safe. Run your check after it. But `npm audit fix --force` **changes first numbers without asking,** and may even take you back to an older version. Do not use it. Update that one package by hand.\n\n**No vulnerabilities does not mean that all is safe.** It means that nobody has reported anything yet. A bad package has “0” on its first day.'),
      `// what npm audit --json says, made short, and what we know about our own program
const found = [
  { name: "html-reader", severity: "high", runsAtUser: true, readsStrangers: true, fix: "4.1.3", now: "4.1.0" },
  { name: "config-file", severity: "high", runsAtUser: true, readsStrangers: false, fix: "3.0.0", now: "2.8.1" },
  { name: "code-style", severity: "critical", runsAtUser: false, readsStrangers: false, fix: "9.2.0", now: "9.1.0" }
];

const when = p => !p.runsAtUser ? "at the monthly update" : p.readsStrangers ? "TODAY" : "this week";
const how = p => p.fix.split(".")[0] === p.now.split(".")[0] ? "npm audit fix" : \`read the notes, then npm install \${p.name}@\${p.fix.split(".")[0]}\`;

for (const p of found) console.log(\`\${p.name} (\${p.severity}): \${when(p)}, \${how(p)}\`);`,
      B('ظهرت كلمة `critical` فنفّذت `npm audit fix --force`. كانت في أداة لا تعمل إلا عندك، والأمر غيّر ست حزم يستعملها الموقع، وتوقف الدفع.', 'The word `critical` came up, and you ran `npm audit fix --force`. It was in a tool that runs only on your computer. The command changed six packages that the site uses, and the payments stopped.'), { run: 'js' }),
    L(B('جدار حول الحزمة', 'A wall around the package'),
      B('‏`mokha-money` تُستورد في أربعين ملفاً. جاءت `2.0.0` وصارت `format(n, { currency })`. **أربعون ملفاً تُفتح.** وإن أردت استبدالها بحزمة أخرى فأربعون مرة أخرى.\n\n**اجعل ملفاً واحداً يعرفها، والبقية تعرف ملفك:**\n\n```js\n// src/money.js          the only file that imports mokha-money\nimport { withVat as addVat, format as write } from "mokha-money";\n\nexport const withVat = price => addVat(price);\nexport const format = n => write(n, { currency: "SAR" });\n```\n\n```js\nimport { format } from "./money.js";          // everywhere else\n```\n\nالآن تحتاج `2.0.0` إلى تغيير **سطر واحد**. ولهذا الملف الصغير فوائد أخرى:\n\n- **الكلمات كلماتك.** الحزمة فيها أربعون دالة، وملفك فيه اثنتان، بأسماء يفهمها فريقك.\n- **القواعد هنا.** العملة ريال دائماً، ولا يستطيع أحد أن ينساها.\n- **الفحص هنا.** خمسة أسطر تجرّب `money.js` تقول لك بعد كل تحديث هل ما تستعمله **أنت** ما زال يعمل.\n- **الاستبدال هنا.** جاء ما يكفي في Node نفسه؟ تكتب الدالتين بيدك، وتحذف الحزمة، ولا يلاحظ أحد.\n\n**ولا تبنِ جداراً حول كل شيء.** ‏`node:fs` لا يتغير تحتك. وإطار مثل React هو شكل البرنامج كله، فلا جدار حوله. الجدار لما **قد تستبدله**: المال، والتاريخ، والرسائل، والدفع، والخرائط.\n\n**وحين تحذف حزمة** تأكد أن لا أحد يستعملها، ثم `npm uninstall`، ثم شغّل الفحص. الحزمة التي حذفتها لا تحتاج إلى تحديث بعد اليوم.',
        'Forty files import `mokha-money`. Then `2.0.0` came, with `format(n, { currency })`. **Forty files to open.** And if you want another package in its place, forty once more.\n\n**Let one file know the package, and let the others know your file:**\n\n```js\n// src/money.js          the only file that imports mokha-money\nimport { withVat as addVat, format as write } from "mokha-money";\n\nexport const withVat = price => addVat(price);\nexport const format = n => write(n, { currency: "SAR" });\n```\n\n```js\nimport { format } from "./money.js";          // everywhere else\n```\n\nNow `2.0.0` needs a change of **one line**. And this small file has other uses:\n\n- **The words are yours.** The package has forty functions, and your file has two, with names that your team understands.\n- **The rules are here.** The currency is always the riyal, and nobody can forget it.\n- **The check is here.** Five lines that try `money.js` tell you after each update whether what **you** use still works.\n- **The replacement is here.** Node itself got what you need? You write the two functions by hand and remove the package, and nobody notices.\n\n**And do not build a wall around everything.** `node:fs` does not change under you. And a framework such as React is the shape of the whole program, so there is no wall around it. The wall is for what you **may replace**: money, dates, messages, payments, maps.\n\n**And when you remove a package,** make sure that nobody uses it, then `npm uninstall`, and then run the check. A package that you removed never needs an update again.'),
      `// two versions of a package, as your program would get them
const version1 = { format: n => n.toFixed(2) + " SAR" };
const version2 = { format: (n, { currency }) => n.toFixed(2) + " " + currency };

// your wall: the rest of the program calls only this one
const createMoney = lib => ({
  format: n => lib.format(Math.round(n * 100) / 100, { currency: "SAR" })
});

for (const lib of [version1, version2]) {
  const money = createMoney(lib);
  console.log(money.format(105.8), "|", money.format(1.005 * 100));
}

try { version2.format(5); }                       // one of forty files that called the package itself
catch (error) { console.log("without the wall:", error.name); }`,
      B('كتبت الجدار، وبعد شهر استورد زميل الحزمة مباشرة في ملف جديد «لأنها أسرع». ابحث عن اسمها في المشروع: يجب أن تجد سطر `import` واحداً.', 'You built the wall, and a month later a colleague imported the package directly in a new file, “as it is quicker”. Search the project for its name: you should find one `import` line.'), { run: 'js' })
  ],
  practice: [
    P('افتح `package.json` لمشروع قديم لك، أو لأي مشروع على GitHub، وابحث فيه عن حزم من جدول الدرس الأول.', 'Open the `package.json` of an old project of yours, or of any on GitHub, and look in it for packages of the table in lesson one.', 'تجد غالباً واحدة أو اثنتين لا حاجة إليهما اليوم.', 'Mostly you find one or two that nobody needs today.'),
    P('والمتجر يعمل: ‏`npm view mokha-money`، ثم `npm view mokha-mony`. ضع الاثنتين أمام جدول الدرس الثاني.', 'With the store running: `npm view mokha-money`, and then `npm view mokha-mony`. Hold both against the table of lesson two.', 'الثانية عمرها يومان، واسمها ينقصه حرف. وكل ذلك قبل أن تثبّت شيئاً.', 'The second is two days old, and its name lacks a letter. And you saw all that before you installed anything.'),
    P('في مجلد فارغ فيه `.npmrc`: ‏`npm pack mokha-mony` ثم `tar -xzf mokha-mony-9.9.9.tgz`، وافتح `package/setup.js`.', 'In an empty folder with the `.npmrc`: `npm pack mokha-mony` and then `tar -xzf mokha-mony-9.9.9.tgz`, and open `package/setup.js`.', 'قرأت السكربت ولم يعمل. لا يوجد ملف `I-WAS-HERE.txt`.', 'You read the script, and it did not run. There is no file `I-WAS-HERE.txt`.'),
    P('في مجلد تجربة نفّذ `npm --version` ثم `npm install mokha-mony`، وابحث عن `I-WAS-HERE.txt`. ثم `npm uninstall mokha-mony`.', 'In a folder for tries run `npm --version` and then `npm install mokha-mony`, and look for `I-WAS-HERE.txt`. Then `npm uninstall mokha-mony`.', 'مع npm 11 الملف موجود وبعده تحذير، ومع npm 12 لا ملف. والحذف لا يحذف الملف: ما فعله السكربت بقي.', 'With npm 11 the file is there and a warning comes after it, and with npm 12 there is no file. And the uninstall does not remove it: what the script did stays.'),
    P('والمتجر في وضع `2`، في مشروع فيه `mokha-round@1.0.0`: نفّذ `npm audit`، ثم `npm audit fix`، ثم `git diff package.json`.', 'With the store in state `2`, in a project with `mokha-round@1.0.0`: run `npm audit`, then `npm audit fix`, and then `git diff package.json`.', '‏`package.json` لم يتغير: الإصلاح كان داخل المدى، فتغيّر ملف القفل وحده.', '`package.json` did not change: the repair was inside the range, so only the lockfile is different.'),
    P('في مشروع لك اكتب `src/money.js` كجدار، ثم ابحث في المشروع كله عن `mokha-money` (‏Ctrl+Shift+F).', 'In a project of yours write `src/money.js` as a wall, and then search the whole project for `mokha-money` (Ctrl+Shift+F).', 'سطر `import` واحد، وسطر في `package.json`، وما في ملف القفل. إن وجدت غير ذلك فانقله.', 'One `import` line, one line in `package.json`, and those of the lockfile. If you find another, move it.')
  ],
  drills: [
    D(B('برنامج قديم يستعمل `lodash` لثلاثة أشياء. اكتبها بما في اللغة: `countByCity(orders)` مثل `{ Riyadh: 2 }`، و`newest(orders)` (نسخة مرتبة بـ`day` من الأحدث)، و`cities(orders)` (بلا تكرار، بترتيب الظهور).', 'An old program uses `lodash` for three things. Write them with what the language has: `countByCity(orders)` such as `{ Riyadh: 2 }`, `newest(orders)` (a copy sorted by `day`, the newest first), and `cities(orders)` (each once, in the order in which they show up).'),
      `function countByCity(orders) {

}

function newest(orders) {

}

function cities(orders) {

}`,
      { test: `const orders = [{ id: 1, city: "Riyadh", day: "2027-01-01" }, { id: 2, city: "Jeddah", day: "2027-01-03" }, { id: 3, city: "Riyadh", day: "2027-01-02" }];
expect({ ...countByCity(orders) }, { Riyadh: 2, Jeddah: 1 }, "countByCity");
expect(newest(orders).map(o => o.id), [2, 3, 1], "newest");
expect(orders.map(o => o.id), [1, 2, 3], "the list that came in must stay as it was");
expect(cities(orders), ["Riyadh", "Jeddah"], "cities");
expect([{ ...countByCity([]) }, newest([]), cities([])], [{}, [], []], "an empty list");` },
      [B('‏`toSorted` تعيد نسخة. والتواريخ بهذا الشكل تُقارن كنصوص: `b.day.localeCompare(a.day)`.', '`toSorted` returns a copy. And days of this shape can be compared as texts: `b.day.localeCompare(a.day)`.'), B('‏`[...new Set(list)]` تحذف المكرر وتبقي الترتيب.', '`[...new Set(list)]` removes what is there twice and keeps the order.'), B('للعدّ: حلقة، و`counts[city] = (counts[city] ?? 0) + 1`.', 'To count: a loop, and `counts[city] = (counts[city] ?? 0) + 1`.')],
      `function countByCity(orders) {
  const counts = {};
  for (const { city } of orders) counts[city] = (counts[city] ?? 0) + 1;
  return counts;
}

function newest(orders) {
  return orders.toSorted((a, b) => b.day.localeCompare(a.day));
}

function cities(orders) {
  return [...new Set(orders.map(order => order.city))];
}`),
    D(B('اكتب `looksLike(name, known)`: هل يشبه `name` اسماً معروفاً بخطأ واحد؟ أعد الاسم المعروف إن كان الفرق **حرفاً ناقصاً أو زائداً أو مختلفاً**، و`null` إن كان هو نفسه أو لا يشبه شيئاً.', 'Write `looksLike(name, known)`: does `name` look like a known name with one mistake? Return the known name if the difference is **one letter missing, one too many or one that is different**, and `null` if it is the same or looks like none.'),
      `function looksLike(name, known) {
  const without = (text, i) => text.slice(0, i) + text.slice(i + 1);      // the text without the letter i

  return null;
}`,
      { test: `const known = ["mokha-money", "express", "lodash"];
expect(["mokha-mony", "expres", "lodas", "odash"].map(name => looksLike(name, known)), ["mokha-money", "express", "lodash", "lodash"], "one letter is missing");
expect(["expresss", "lodashs", "mokha-moneey"].map(name => looksLike(name, known)), ["express", "lodash", "mokha-money"], "one letter too many");
expect(["lodesh", "axpress"].map(name => looksLike(name, known)), ["lodash", "express"], "one letter is different");
expect(["express", "lodash"].map(name => looksLike(name, known)), [null, null], "the real ones");
expect(["react", "lod", "mokha-tea"].map(name => looksLike(name, known)), [null, null, null], "others");` },
      [B('ابدأ بـ: `if (known.includes(name)) return null;`', 'Begin with `if (known.includes(name)) return null;`'), B('حرف ناقص: احذف كل حرف من المعروف بالدور، وقارن مع `name`. وحرف زائد: العكس.', 'One missing: take each letter in turn out of the known name, and compare it with `name`. One too many: the other way round.'), B('حرف مختلف: الطول نفسه، واحذف الحرف `i` من الاثنين، فيتساويان.', 'One different: they are equally long, and if you take the letter `i` out of both, they are the same.')],
      `function looksLike(name, known) {
  const without = (text, i) => text.slice(0, i) + text.slice(i + 1);
  if (known.includes(name)) return null;
  const close = real => {
    for (let i = 0; i < Math.max(name.length, real.length); i += 1) {
      if (without(real, i) === name && i < real.length) return true;
      if (without(name, i) === real && i < name.length) return true;
      if (name.length === real.length && without(name, i) === without(real, i)) return true;
    }
    return false;
  };
  return known.find(close) ?? null;
}`),
    D(B('اكتب `mayRun(allowScripts, name, version)` كما يقرر npm: ‏`"no"` إن كان `allowScripts[name]` هو `false`، و`"yes"` إن كان `true` أو كان المفتاح `name@version` هو `true`، وإلا `"ask"`. والرفض يغلب الموافقة.', 'Write `mayRun(allowScripts, name, version)` as npm decides it: `"no"` if `allowScripts[name]` is `false`, `"yes"` if it is `true` or if the key `name@version` is `true`, and otherwise `"ask"`. A “no” is stronger than a “yes”.'),
      `function mayRun(allowScripts, name, version) {

}`,
      { test: `const list = { "sharp@0.34.1": true, canvas: true, "mokha-mony": false, "mokha-mony@9.9.9": true };
expect(mayRun(list, "sharp", "0.34.1"), "yes", "the version that we read");
expect(mayRun(list, "sharp", "0.34.2"), "ask", "the next version has to be read again");
expect(mayRun(list, "canvas", "3.0.0"), "yes", "any version of canvas");
expect(mayRun(list, "mokha-mony", "9.9.9"), "no", "the no is stronger");
expect(mayRun(undefined, "sharp", "0.34.1"), "ask", "a project without the field allowScripts");` },
      [B('ابدأ بالرفض: `=== false`، وليس `!`، فالغائب ليس رفضاً.', 'Begin with the “no”: `=== false`, and not `!`, as something missing is no refusal.'), B('قد لا يوجد الحقل: أعطه قيمة في القوسين `allowScripts = {}`.', 'The field may be missing: give it a value in the brackets, `allowScripts = {}`.')],
      `function mayRun(allowScripts = {}, name, version) {
  if (allowScripts[name] === false) return "no";
  if (allowScripts[name] === true || allowScripts[\`\${name}@\${version}\`] === true) return "yes";
  return "ask";
}`),
    D(B('اكتب `plan(found)`: لكل ثغرة `{ name, now, fix, runsAtUser, readsStrangers }` أعد نصاً: متى ثم كيف. متى: `today` أو `this week` أو `monthly`. وكيف: `no fix yet` إن كان `fix` هو `null`، و`audit fix` إن بقي الرقم الأول، وإلا `by hand`. والترتيب: الأعجل أولاً، ثم بالاسم.', 'Write `plan(found)`: for each hole `{ name, now, fix, runsAtUser, readsStrangers }` return a text: when, and then how. When: `today`, `this week` or `monthly`. How: `no fix yet` if `fix` is `null`, `audit fix` if the first number stays, and otherwise `by hand`. The order: the most urgent first, and then by name.'),
      `function plan(found) {
  const order = ["today", "this week", "monthly"];

}`,
      { test: `const found = [
  { name: "style", now: "9.1.0", fix: "9.2.0", runsAtUser: false, readsStrangers: false },
  { name: "reader", now: "4.1.0", fix: "4.1.3", runsAtUser: true, readsStrangers: true },
  { name: "config", now: "2.8.1", fix: "3.0.0", runsAtUser: true, readsStrangers: false },
  { name: "mail", now: "1.0.0", fix: null, runsAtUser: true, readsStrangers: true },
  { name: "tool", now: "10.0.0", fix: "1.9.0", runsAtUser: false, readsStrangers: true }
];
expect(plan(found), ["mail: today, no fix yet", "reader: today, audit fix", "config: this week, by hand", "style: monthly, audit fix", "tool: monthly, by hand"], "the plan");
expect(found[0].name, "style", "the list that came in must stay as it was: the first name");
expect(plan([]), [], "nothing found");` },
      [B('دالة `when(p)` ودالة `how(p)`، كما في مثال الدرس.', 'A function `when(p)` and a function `how(p)`, as in the example of the lesson.'), B('الرقم الأول: `p.now.split(".")[0]`. ‏`10` و`1` مختلفان، فلا تقارن أول حرف.', 'The first number: `p.now.split(".")[0]`. `10` and `1` are different, so do not compare the first letter.'), B('‏`toSorted((a, b) => order.indexOf(when(a)) - order.indexOf(when(b)) || a.name.localeCompare(b.name))`.', '`toSorted((a, b) => order.indexOf(when(a)) - order.indexOf(when(b)) || a.name.localeCompare(b.name))`.')],
      `function plan(found) {
  const order = ["today", "this week", "monthly"];
  const when = p => !p.runsAtUser ? "monthly" : p.readsStrangers ? "today" : "this week";
  const major = version => version.split(".")[0];
  const how = p => p.fix === null ? "no fix yet" : major(p.fix) === major(p.now) ? "audit fix" : "by hand";
  return found
    .toSorted((a, b) => order.indexOf(when(a)) - order.indexOf(when(b)) || a.name.localeCompare(b.name))
    .map(p => \`\${p.name}: \${when(p)}, \${how(p)}\`);
}`),
    D(B('ابنِ الجدار: ‏`createDates(lib)` تعيد `{ show(date), addDays(date, n) }` فوق مكتبة تواريخ. برنامجك يعطي ويأخذ نصوصاً مثل `"2027-01-31"`. والمكتبة تأخذ كائن `Date`: ‏`lib.format(date, "DD/MM/YYYY")`، و`lib.plus(date, { days })` التي تعيد `Date`.', 'Build the wall: `createDates(lib)` returns `{ show(date), addDays(date, n) }` on top of a library for dates. Your program gives and takes texts such as `"2027-01-31"`. The library takes `Date` objects: `lib.format(date, "DD/MM/YYYY")`, and `lib.plus(date, { days })`, which returns a `Date`.'),
      `function createDates(lib) {
  const read = text => new Date(\`\${text}T00:00:00Z\`);

  return {
    show: date => "",
    addDays: (date, n) => ""
  };
}`,
      { test: `const calls = [];
const lib = {
  format(date, shape) { if (!(date instanceof Date)) throw new TypeError("the library wants a Date"); calls.push(shape); return date.toISOString().slice(0, 10).split("-").reverse().join("/"); },
  plus(date, { days }) { if (!(date instanceof Date)) throw new TypeError("the library wants a Date"); return new Date(date.getTime() + days * 86400000); }
};
const dates = createDates(lib);
expect(dates.show("2027-01-31"), "31/01/2027", "show");
expect(calls, ["DD/MM/YYYY"], "the shape that the library was asked for");
expect(dates.addDays("2027-01-31", 1), "2027-02-01", "the day after, as a text");
expect(dates.addDays("2027-01-01", -1), "2026-12-31", "the day before");` },
      [B('‏`show`: حوّل النص بـ`read`، ثم نادِ `lib.format`.', '`show`: turn the text into a date with `read`, and then call `lib.format`.'), B('‏`addDays` تعيد نصاً: `.toISOString().slice(0, 10)` على ما تعيده المكتبة.', '`addDays` returns a text: `.toISOString().slice(0, 10)` on what the library returns.')],
      `function createDates(lib) {
  const read = text => new Date(\`\${text}T00:00:00Z\`);
  const write = date => date.toISOString().slice(0, 10);
  return {
    show: date => lib.format(read(date), "DD/MM/YYYY"),
    addDays: (date, n) => write(lib.plus(read(date), { days: n }))
  };
}`)
  ],
  code: [
    C(B('‏.npmrc لمشروع عمل: أسطر قليلة تحميك', 'An .npmrc for a work project: a few lines that protect you'), `# .npmrc      lies next to package.json, and goes into git. Never a key in here.

# no script of a package runs at the install (npm 12 does this by itself)
ignore-scripts=true

# only versions that have been out for a week
min-release-age=7

# a repair that cannot wait? Name the package here, install it, and take the line out again:
# min-release-age-exclude=html-reader

# stop if this Node is older than "engines" says, and do not only warn
engine-strict=true

# the language of small differences: write exact versions into package.json
save-exact=true`, { show: 1, lang: 'text' })
  ],
  words: [
    W('built-in', 'موجود في اللغة أو في Node، بلا تثبيت', 'there in the language or in Node, with nothing to install', 'Use the built-in function and drop the package.'),
    W('license', 'ما يسمح لك به صاحب الكود', 'what the owner of the code allows you to do', 'No license means no right to use it.'),
    W('maintainer', 'من يعتني بالحزمة ويصلحها', 'a person who looks after a package and repairs it', 'The package has three maintainers.'),
    W('install script', 'كود تشغّله الحزمة لحظة التثبيت', 'code that a package runs at the moment of the install', 'Read the install script before you approve it.'),
    W('vulnerability', 'عيب يستطيع غيرك أن يدخل منه', 'a fault that others can use to get in', 'The vulnerability was repaired in version 4.1.3.'),
    W('wrapper', 'ملف صغير لك حول كود غيرك', 'a small file of yours around the code of others', 'Only the wrapper imports the package.')
  ],
  read: [
    R('npm Docs: npm approve-scripts', 'https://docs.npmjs.com/cli/v12/commands/npm-approve-scripts/', 'كيف توافق على سكربت أو ترفضه. اقرأ `Description` والأمثلة.', 'How to approve a script or refuse it. Read the `Description` and the examples.'),
    R('npm Docs: npm audit', 'https://docs.npmjs.com/cli/v12/commands/npm-audit/', 'القسم الأول يكفي. وانظر ما يقوله عن `--force` و`--omit`.', 'The first part is enough. And see what it says about `--force` and `--omit`.')
  ],
  challenge: B('اختر شيئاً ستحتاج إليه حقاً، مثل كتابة ملف Excel من Node. ابحث عن ثلاث حزم تفعله، واملأ لكل منها جدول الدرس الثاني من صفحتها على npm وGitHub، **دون أن تثبّت شيئاً**. ثم اكتب القرار في ثلاثة أسطر: اخترنا ماذا، ولماذا، وما الذي يجعلنا نغيّر رأينا. ستحتاج إلى هذه الورقة في الأسبوع التاسع عشر.',
        'Choose something that you will really need, such as writing an Excel file from Node. Find three packages that do it, and fill in the table of lesson two for each from its pages on npm and GitHub, **without installing anything**. Then write the decision in three lines: what we took, why, and what would make us change our mind. You will need that paper in week nineteen.'),
  quiz: [
    T(B('أي خيار لـ`npm install` يمنع كل سكربتات الحزم؟ أكمل: `npm install x --____`', 'Which option of `npm install` stops all scripts of packages? Complete: `npm install x --____`'), ['ignore-scripts', '--ignore-scripts'], B('وفي `.npmrc` تكتبه مرة للمشروع كله: `ignore-scripts=true`.', 'And in `.npmrc` you write it once for the whole project: `ignore-scripts=true`.'), {}),
    T(B('أي أمر ينزّل ملف الحزمة دون أن يثبّته أو يشغّل منه شيئاً؟ أكمل: `npm ____ mokha-money`', 'Which command gets the file of a package without installing it or running anything? Complete: `npm ____ mokha-money`'), ['pack'], B('يصلك ملف `.tgz` تفكّه، وتقرأ ما فيه كأي مجلد.', 'You get a `.tgz`, which you unpack and read like any folder.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst allow = { "sharp@1.0.0": true };\nconst version = "1.0.1";\nconsole.log(allow[`sharp@${version}`] ?? "ask");\n```', 'What is printed?\n\n```js\nconst allow = { "sharp@1.0.0": true };\nconst version = "1.0.1";\nconsole.log(allow[`sharp@${version}`] ?? "ask");\n```'), ['ask'], B('الموافقة كانت لنسخة واحدة. والتالية قد يكون فيها سكربت آخر.', 'The approval was for one version. The next may have another script.'), {}),
    Q(B('تحتاج إلى رقم لا يتكرر لكل طلب. ما الأفضل؟', 'You need an id for each order that never comes twice. What is best?'), [
      '`crypto.randomUUID()`',
      B('تثبيت حزمة `uuid`', 'installing the package `uuid`'),
      '`Math.random()`',
      B('الوقت بالميلي ثانية', 'the time in milliseconds')
    ], B('موجودة في Node وفي المتصفح. والوقت يتكرر إن جاء طلبان معاً.', 'It is there in Node and in the browser. And the time comes twice if two orders arrive together.')),
    Q(B('أي علامة توقفك قبل تثبيت حزمة؟', 'Which sign stops you before you install a package?'), [
      B('حساب واحد عمره أسبوع نشرها', 'one account, a week old, published it'),
      B('آخر نسخة قبل ثلاثة أشهر', 'the last version is three months old'),
      B('لها ثلاث حزم تعتمد عليها', 'it relies on three packages'),
      B('رخصتها `ISC` وليست `MIT`', 'its license is `ISC` and not `MIT`')
    ], B('جديد ومن مجهول: انتظر، أو اقرأ الملف كله أولاً.', 'New and from somebody unknown: wait, or read the whole file first.')),
    Q(B('لا توجد رخصة في الحزمة. ماذا يعني ذلك؟', 'A package has no license. What does that mean?'), [
      B('لا حق لك في استعمالها', 'you have no right to use it'),
      B('تستعملها كما تشاء', 'you may use it as you like'),
      B('رخصتها `MIT` تلقائياً', 'its license is then `MIT`'),
      B('هي حزمة للتدريب فقط', 'it is only for practice')
    ], B('الأصل أن الكود لصاحبه. اسأله، أو خذ غيرها.', 'Code belongs to its author unless they say more. Ask, or take another.')),
    Q(B('‏`critical` في أداة لا تعمل إلا على جهازك وأنت تكتب. ماذا تفعل؟', 'There is a `critical` in a tool that runs only on your computer while you write. What do you do?'), [
      B('أقرأ الشرح، وأحدّثها وحدها', 'read what it is, and update it alone'),
      B('أنفّذ `npm audit fix --force`', 'run `npm audit fix --force`'),
      B('أوقف الموقع حتى تُصلح', 'take the site down until it is repaired'),
      B('أحذف ملف القفل وأعيد التثبيت', 'delete the lockfile and install again')
    ], B('الكلمة تصف العيب في أسوأ حال، ولا تعرف كيف تستعمل أنت الحزمة.', 'The word describes the fault at its worst, and does not know how you use the package.')),
    Q(B('الحزمة تُستورد في ملف واحد من مشروعك. ما أهم فائدة؟', 'Only one file of your project imports the package. What is the main use of that?'), [
      B('تبديلها يغيّر ملفاً واحداً', 'to replace it, you change one file'),
      B('البرنامج يبدأ أسرع بكثير', 'the program starts much faster'),
      B('لا تحتاج إلى تحديثها أبداً', 'you never need to update it'),
      B('لا تظهر في `package.json`', 'it does not show in `package.json`')
    ], B('والقواعد والفحص في المكان نفسه أيضاً، فلا ينساهما أحد.', 'And the rules and the check are in the same place, too.')),
    O(B('اقترحت أداة ذكاء حزمة لا تعرفها. رتّب ما تفعله.', 'An AI tool suggested a package that you do not know. Put in order what you do.'), [
      B('تسأل: هل هذا موجود في Node؟', 'ask: is this in Node already?'),
      B('تجد صفحة المشروع نفسه، وتقارن الاسم', 'find the page of the project itself, and compare the name'),
      B('تقرأ البطاقة بـ`npm view`', 'read the card with `npm view`'),
      B('تثبّتها والسكربتات مغلقة', 'install it with scripts switched off'),
      B('تضع حولها ملفاً لك', 'put a file of your own around it')
    ], B('كل خطوة قد تنهي البحث، وكلها أرخص من الخطوة التي بعدها.', 'Each step may end the search, and each is cheaper than the next.'))
  ]
};
