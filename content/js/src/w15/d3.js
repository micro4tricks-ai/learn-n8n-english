// JavaScript week 15, day 3 — versions: the three numbers and what they promise, ranges, the lockfile and npm ci, reading a change of the lockfile, and updating with a method.
// Checked 2027-01-02 in Node 24 with npm 11 against registry.mjs (day 2) in its two states; the ranges were compared with the semver library that npm itself uses.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نسخة اليوم ونسخة العام القادم', 'The version of today, and that of next year'),
  goal: B('تقرأ رقم النسخة وتعرف كم تقلق، وتضمن أن زميلك وخادمك يشغّلان ما جرّبته أنت، وتحدّث خطوة بعد خطوة وتستطيع أن تعود.',
        'You read a version number and know how much to worry, make sure that your colleague and your server run what you tried, and update step by step with a way back.'),
  learn: [
    L(B('ثلاثة أرقام ووعد', 'Three numbers and a promise'),
      B('نسخة الحزمة ثلاثة أرقام، ولكل منها معنى متفق عليه اسمه **semver**:\n\n```text\n   2   .   4   .   1\n major   minor   patch\n```\n\n| تغيّر | يقول لك | هل تقلق؟ |\n| --- | --- | --- |\n| **الثالث** ‏`1.1.0` ← `1.1.1` | أُصلح عيب، ولا شيء جديد | خذها |\n| **الثاني** ‏`1.1.1` ← `1.2.0` | جاء شيء جديد، والقديم كما هو | خذها، واقرأ ما الجديد |\n| **الأول** ‏`1.2.0` ← `2.0.0` | **انكسر شيء مما كان** | اقرأ أولاً، ثم جرّب |\n\n**انظر إلى حزمة التدريب:** في `1.1.0` ظهرت دالة `format` وفيها عيب: تكتب `105.8 SAR` برقم واحد بعد الفاصلة. و`1.1.1` أصلحتها. وفي `2.0.0` صارت `format(n, { currency })` تحتاج إلى مُدخل ثانٍ، فكل من يكتب `format(5)` ينكسر برنامجه.\n\n**هذا وعد إنسان، وليس قانوناً.** صاحب الحزمة يظن أنه أصلح عيباً، وبرنامجك كان يعتمد على ذلك العيب. لذلك الأرقام تقول لك كم تقلق، والفحص يقول لك الحقيقة.\n\n**وما قبل الواحد مختلف:** ‏`0.4.0` تعني «ما زلنا نجرّب». هناك قد ينكسر شيء مع الرقم الثاني أيضاً، من `0.3` إلى `0.4`.\n\n**والمقارنة ليست مقارنة نصوص.** ‏`1.10.0` أحدث من `1.9.0`، لكن `"1.10.0" > "1.9.0"` تعطي `false`. كل جزء رقم وحده.',
        'The version of a package is three numbers, and each has a meaning that people agreed on, called **semver**:\n\n```text\n   2   .   4   .   1\n major   minor   patch\n```\n\n| What changed | What it tells you | Worry? |\n| --- | --- | --- |\n| **the third** `1.1.0` → `1.1.1` | a fault was repaired, and nothing is new | take it |\n| **the second** `1.1.1` → `1.2.0` | something new came, and the old is as it was | take it, and read what is new |\n| **the first** `1.2.0` → `2.0.0` | **something that worked is broken** | read first, and then try |\n\n**Look at the practice package:** in `1.1.0` a function `format` came, with a fault: it writes `105.8 SAR`, with one digit after the point. And `1.1.1` repaired it. In `2.0.0` it became `format(n, { currency })` and needs a second input, so all who write `format(5)` have a broken program.\n\n**This is a promise of a person, and no law.** The author thinks that a fault was repaired, and your program relied on that fault. So the numbers tell you how much to worry, and a check tells you the truth.\n\n**And below one it is different:** `0.4.0` means “we are still trying things”. There something may break with the second number too, from `0.3` to `0.4`.\n\n**And you do not compare them as texts.** `1.10.0` is newer than `1.9.0`, but `"1.10.0" > "1.9.0"` gives `false`. Each part is a number of its own.'),
      `const versions = ["1.10.0", "1.2.0", "2.0.0", "1.9.0", "1.1.1"];

console.log("as texts  :", [...versions].sort().join("  "));

const compare = (a, b) => {
  const left = a.split(".").map(Number), right = b.split(".").map(Number);
  return left[0] - right[0] || left[1] - right[1] || left[2] - right[2];
};
console.log("as numbers:", [...versions].sort(compare).join("  "));

const kind = (from, to) => {
  const a = from.split("."), b = to.split(".");
  return a[0] !== b[0] ? "major: read the notes first" : a[1] !== b[1] ? "minor: something new" : "patch: a repair";
};
for (const [from, to] of [["1.1.0", "1.1.1"], ["1.1.1", "1.2.0"], ["1.2.0", "2.0.0"]]) console.log(from, "->", to, kind(from, to));`,
      B('رتّبت النسخ كنصوص لتعرض «الأحدث»، فبقيت الصفحة على `1.9.0` ستة أشهر و`1.10.0` موجودة.', 'You sorted versions as texts to show “the newest”, and the page stayed at `1.9.0` for six months while `1.10.0` was there.'), { run: 'js' }),
    L(B('‏^ تعني: أو أحدث', '^ means: or newer'),
      B('انظر إلى السطر الذي كتبه npm: ‏`"mokha-money": "^1.1.1"`. العلامة `^` تجعله **مدى** وليس نسخة:\n\n| تكتب | يقبل | لا يقبل |\n| --- | --- | --- |\n| `^1.1.1` | ‏`1.1.1` و`1.1.9` و`1.9.0` | `1.1.0`، `2.0.0` |\n| `~1.1.1` | ‏`1.1.1` و`1.1.9` | `1.2.0` |\n| `1.1.1` | هذه وحدها | كل ما غيرها |\n| `^0.3.1` | ‏`0.3.1` و`0.3.9` | `0.4.0` |\n| `>=1.2 <3` | من `1.2.0` إلى ما قبل `3.0.0` | `3.0.0` |\n\n`^` تقول: «أقبل الإصلاح والجديد، وليس ما يكسر». وهذا هو المعتاد.\n\n**والآن انتقل إلى المستقبل.** أوقف المتجر، وشغّله كأن أسابيع مرت:\n\n```bash\nnode registry.mjs 2\n```\n\nظهرت `1.2.0` و`2.0.0`. اصنع مجلداً جديداً فيه `package.json` نفسه و`.npmrc` **وبلا ملف القفل**، ونفّذ `npm install` ثم `npm ls --all`:\n\n```text\n`-- mokha-money@1.2.0\n  `-- mokha-round@1.0.1\n```\n\n**الملف نفسه، والكود نفسه، ونسخة أخرى.** عمر ثبّت المشروع بعدك بشهر، فعنده برنامج لم تجرّبه أنت قط. وحتى `mokha-round`، التي لم تذكرها أنت، تغيّرت.\n\nهذا ليس عيباً في `^`. العلامة تقول ما **تقبله**. ومن يقول ما **عندك الآن** ملف آخر، وهو الدرس التالي.\n\n**وهل أكتب النسخ بلا `^` إذن؟** لا يكفي: ‏`mokha-round` يختارها صاحب `mokha-money` وليس أنت، وعنده `^` أيضاً.',
        'Look at the line that npm wrote: `"mokha-money": "^1.1.1"`. The sign `^` makes it a **range**, and not a version:\n\n| You write | It takes | It does not take |\n| --- | --- | --- |\n| `^1.1.1` | `1.1.1`, `1.1.9`, `1.9.0` | `1.1.0`, `2.0.0` |\n| `~1.1.1` | `1.1.1`, `1.1.9` | `1.2.0` |\n| `1.1.1` | this one alone | all others |\n| `^0.3.1` | `0.3.1`, `0.3.9` | `0.4.0` |\n| `>=1.2 <3` | from `1.2.0` to just before `3.0.0` | `3.0.0` |\n\n`^` says: “I take repairs and new things, and nothing that breaks.” That is the usual one.\n\n**And now go into the future.** Stop the store, and start it as if some weeks had gone by:\n\n```bash\nnode registry.mjs 2\n```\n\nNow there are `1.2.0` and `2.0.0`. Make a new folder with the same `package.json` and the `.npmrc`, **and without the lockfile**. Run `npm install` and then `npm ls --all`:\n\n```text\n`-- mokha-money@1.2.0\n  `-- mokha-round@1.0.1\n```\n\n**The same file, the same code, and another version.** Omar installed the project a month after you, and has a program that you have never tried. Even `mokha-round`, which you never mentioned, has changed.\n\nThat is no fault of `^`. The sign says what you **accept**. Another file says what you **have now**, and that is the next lesson.\n\n**So do I write versions without the `^`?** It is not enough: `mokha-round` is chosen by the author of `mokha-money` and not by you, and there is a `^` there too.'),
      `const numbers = version => version.split(".").map(Number);

function satisfies(version, range) {
  const sign = "^~".includes(range[0]) ? range[0] : "", [major, minor, patch] = numbers(sign ? range.slice(1) : range);
  const [a, b, c] = numbers(version);
  if (sign === "") return a === major && b === minor && c === patch;
  if (sign === "~" || major === 0) return a === major && b === minor && c >= patch;
  return a === major && (b > minor || (b === minor && c >= patch));
}

const store = ["1.0.0", "1.1.0", "1.1.1", "1.2.0", "2.0.0"];
for (const range of ["^1.1.1", "~1.1.1", "1.1.1"]) {
  console.log(range.padEnd(7), "takes", store.filter(version => satisfies(version, range)).join(", "));
}`,
      B('كتبت `"*"` أو `"latest"` «لتبقى حديثاً». بعد سنة يثبّت زميل المشروع، فتأتي نسخة كسرت ثلاثة أشياء، ولا أحد يعرف ما الذي كان يعمل.', 'You wrote `"*"` or `"latest"` “to stay up to date”. A year later a colleague installs the project, a version comes that broke three things, and nobody knows which one used to work.'), { run: 'js' }),
    L(B('ملف القفل: ما عندك بالضبط', 'The lockfile: exactly what you have'),
      B('‏`package-lock.json` كتبه npm في أول تثبيت. فيه لكل حزمة، **ومنها ما لم تطلبه،** ثلاثة أسطر مهمة:\n\n```json\n"node_modules/mokha-round": {\n  "version": "1.0.0",\n  "resolved": "http://localhost:4873/mokha-round/-/mokha-round-1.0.0.tgz",\n  "integrity": "sha512-96h6j1VrSkb6mO8K9rWz…"\n}\n```\n\n- **`version`**: هذه بالضبط، بلا `^`.\n- **`resolved`**: من أين جاءت.\n- **`integrity`**: بصمة محسوبة من الملف. لو تغيّر فيه حرف واحد في المتجر لرفضه npm.\n\n**احفظه في git دائماً.** من معه الملفان يبني المجلد نفسه، ولو بعد سنة.\n\n**وللتثبيت أمران:**\n\n| | `npm install` | `npm ci` |\n| --- | --- | --- |\n| يقرأ | الملفين، ويصلح ما اختلف | ملف القفل وحده |\n| يغيّر ملف القفل | نعم، إن احتاج | **أبداً** |\n| إن اختلف الملفان | يوفّق بينهما بصمت | يتوقف بخطأ |\n| `node_modules` | يكمل الناقص | يحذفه ويبنيه من جديد |\n| متى | تضيف حزمة أو تحدّثها | كل ما عدا ذلك: زميل جديد، خادم، فحص آلي |\n\n`ci` اختصار «التثبيت النظيف». استعملها حين تريد **ما جُرّب بالضبط**.\n\n**ورأيت الفرق بعينك:** المتجر فيه `1.2.0` الآن. وفي مشروعك القديم، ومعه ملف القفل، احذف `node_modules` ونفّذ `npm ci`، ثم `npm ls`: ما زالت `1.1.1`.\n\n**وإن قال لك `npm ci` إن الملفين غير متفقين؟** غيّر أحد `package.json` بيده ولم ينفّذ `npm install`. نفّذها أنت، وانظر ماذا تغيّر، واحفظ الملفين معاً.',
        'npm wrote `package-lock.json` at the first install. For each package, **and for those that you did not ask for,** it has three lines that matter:\n\n```json\n"node_modules/mokha-round": {\n  "version": "1.0.0",\n  "resolved": "http://localhost:4873/mokha-round/-/mokha-round-1.0.0.tgz",\n  "integrity": "sha512-96h6j1VrSkb6mO8K9rWz…"\n}\n```\n\n- **`version`**: exactly this one, without a `^`.\n- **`resolved`**: where it came from.\n- **`integrity`**: a fingerprint worked out from the file. If one letter of it changed in the store, npm would refuse it.\n\n**Always save it in git.** Whoever has the two files builds the same folder, even a year later.\n\n**And there are two commands to install:**\n\n| | `npm install` | `npm ci` |\n| --- | --- | --- |\n| reads | both files, and repairs what differs | the lockfile alone |\n| changes the lockfile | yes, if it has to | **never** |\n| if the two files differ | makes them agree, in silence | stops with an error |\n| `node_modules` | adds what is missing | deletes it and builds it again |\n| when | you add a package or update one | everything else: a new colleague, a server, an automatic check |\n\n`ci` is short for a “clean install”. Use it when you want **exactly what was tried**.\n\n**And see the difference with your own eyes:** the store has `1.2.0` now. In your old project, which has its lockfile, delete `node_modules`, run `npm ci` and then `npm ls`: it is still `1.1.1`.\n\n**And if `npm ci` says that the two files do not agree?** Somebody changed `package.json` by hand and did not run `npm install`. Run it yourself, look at what changed, and save both files together.'),
      `npm ci
#   added 2 packages, and audited 3 packages in 1s
npm ls --all
#   \`-- mokha-money@1.1.1            <- the store has 1.2.0 and 2.0.0 by now
#     \`-- mokha-round@1.0.0

# somebody wrote another range into package.json by hand:
npm ci
#   npm error code EUSAGE
#   npm error \`npm ci\` can only install packages when your package.json and package-lock.json … are in sync.
#   npm error Invalid: lock file's mokha-money@2.0.0 does not satisfy mokha-money@1.2.0`,
      B('ظهر خطأ غريب، فحذفت `package-lock.json` و`node_modules` معاً «لنبدأ من جديد». اختفى الخطأ، وتغيّرت ثمانون حزمة في اللحظة نفسها، وبعد يومين ظهر خطأ أغرب. احذف المجلد، واترك الملف.', 'A strange error came up, and you deleted `package-lock.json` and `node_modules` together “to start afresh”. The error was gone, eighty packages changed at the same moment, and two days later there was a stranger one. Delete the folder, and leave the file.'), { show: 1, lang: 'bash' }),
    L(B('اقرأ تغيّر القفل', 'Read a change of the lockfile'),
      B('طلب دمج من سامي: «تحديث بسيط». تغيّر سطر واحد في `package.json`، **و640 سطراً في ملف القفل.** الجميع يمر عليها ويضغط «موافق». وهذا هو المكان الذي يمر منه كل شيء.\n\nلا تقرأ الأسطر. **اسأل أربعة أسئلة:**\n\n| السؤال | متى تقف |\n| --- | --- |\n| **ماذا أُضيف؟** | ثبّتنا واحدة، وظهرت ثلاثون لا نعرفها |\n| **ماذا تغيّر رقمه الأول؟** | كسر محتمل، ولو في حزمة لم نذكرها |\n| **من أين جاءت؟** ‏`resolved` | عنوان غير متجرك المعتاد |\n| **هل تغيّرت بصمة والنسخة نفسها؟** | **لا يجب أن يحدث أبداً.** النسخة المنشورة لا تتغير |\n\nالأخير أخطرها: الملف الذي فُحص أمس ليس الملف الذي سيُثبّت اليوم.\n\n**برنامج صغير يجيب عن الأربعة في ثانية،** وهو المثال في هذا الدرس. وللعين وحدها يكفي أن ترى الأسماء والأرقام:\n\n```bash\ngit diff package-lock.json | grep \'"version"\'\n```\n\n(في PowerShell: ‏`git diff package-lock.json | Select-String \'"version"\'`)\n\n**وإن تصادم ملف القفل في git؟** غيّرته أنت، وغيّره سامي. لا تصلحه بيدك، فلا أحد يكتب بصمات بيده:\n\n1. أصلح التصادم في `package.json` وحده، فهو قصير.\n2. خذ نسخة `main` من ملف القفل كما هي.\n3. نفّذ `npm install`، فيضيف npm ما ينقص.',
        'A pull request from Sami says “a small update”. One line changed in `package.json`, **and 640 lines in the lockfile.** Everybody scrolls past them and presses “approve”. And this is the place where anything gets through.\n\nDo not read the lines. **Ask four questions:**\n\n| The question | When to stop |\n| --- | --- |\n| **What was added?** | we installed one, and thirty showed up that we do not know |\n| **Whose first number changed?** | something may break, even in a package that we never mentioned |\n| **Where did they come from?** `resolved` | an address that is not your usual store |\n| **Did a fingerprint change while the version is the same?** | **this must never happen.** A published version does not change |\n\nThe last is the most dangerous: the file that was looked at yesterday is not the file that will be installed today.\n\n**A small program answers all four in a second,** and it is the example of this lesson. For the eye alone it is enough to see the names and the numbers:\n\n```bash\ngit diff package-lock.json | grep \'"version"\'\n```\n\n(In PowerShell: `git diff package-lock.json | Select-String \'"version"\'`)\n\n**And if the lockfile has a conflict in git?** You changed it, and Sami did too. Do not repair it by hand, as nobody writes fingerprints by hand:\n\n1. Solve the conflict in `package.json` alone, which is short.\n2. Take the lockfile of `main` as it is.\n3. Run `npm install`, and npm adds what is missing.'),
      `// two lockfiles, before and after (only the lines that matter)
const store = "https://registry.npmjs.org/";
const before = {
  "node_modules/money": { version: "1.1.1", resolved: store + "money-1.1.1.tgz", integrity: "sha512-AAA" },
  "node_modules/round": { version: "1.0.0", resolved: store + "round-1.0.0.tgz", integrity: "sha512-BBB" }
};
const after = {
  "node_modules/money": { version: "2.0.0", resolved: store + "money-2.0.0.tgz", integrity: "sha512-CCC" },
  "node_modules/round": { version: "1.0.0", resolved: store + "round-1.0.0.tgz", integrity: "sha512-XXX" },
  "node_modules/tiny": { version: "0.0.1", resolved: "https://files.example/tiny.tgz", integrity: "sha512-DDD" }
};

for (const [path, now] of Object.entries(after)) {
  const name = path.replace("node_modules/", ""), old = before[path];
  if (!old) console.log(\`NEW      \${name} \${now.version}\`);
  else if (old.version !== now.version) console.log(\`CHANGED  \${name} \${old.version} -> \${now.version}\${old.version.split(".")[0] !== now.version.split(".")[0] ? "   (major!)" : ""}\`);
  else if (old.integrity !== now.integrity) console.log(\`STOP     \${name} \${now.version}: another file with the same version\`);
  if (!now.resolved.startsWith(store)) console.log(\`STOP     \${name} comes from \${new URL(now.resolved).host}\`);
}`,
      B('وافقت على «تحديث بسيط» دون أن تنظر. كانت فيه حزمة جديدة من عنوان غريب، ودخلت إلى جهاز كل من في الفريق مع أول `npm ci`.', 'You approved “a small update” without looking. In it was a new package from a strange address, and it got into the computer of everybody in the team with the next `npm ci`.'), { run: 'js' }),
    L(B('حدّث بطريقة، لا بالحظ', 'Update with a method, and not by luck'),
      B('طرفان كلاهما مؤلم: لا تحدّث سنتين ثم تحدّث ستين حزمة في يوم واحد. أو تحدّث كل شيء كل صباح. **الوسط: مرة في الشهر، شيئاً بعد شيء، والفحص بينها.**\n\nابدأ بالسؤال:\n\n```bash\nnpm outdated\n```\n\n```text\nPackage      Current  Wanted  Latest\nmokha-money    1.1.1   1.2.0   2.0.0\n```\n\n| العمود | معناه |\n| --- | --- |\n| Current | ما عندك الآن |\n| Wanted | أحدث ما يقبله المدى `^1.1.1` |\n| Latest | أحدث ما في المتجر |\n\n**ثم بهذا الترتيب:**\n\n1. **`npm update`** يأخذ كل ما في عمود Wanted. شغّل فحصك. احفظ في git.\n2. **كل رقم أول وحده:** ‏`npm install mokha-money@2`. اقرأ قبله ما كتبه صاحب الحزمة: `CHANGELOG` أو صفحة Releases. شغّل فحصك. احفظ.\n3. **فشل شيء؟** ‏`git restore package.json package-lock.json` ثم `npm ci`، وأنت حيث كنت. لهذا نحفظ بعد كل خطوة.\n\n**ومشروع بلا فحص لا يستطيع أن يحدّث.** يستطيع أن يأمل فقط. عشرة أسطر في `check.js` تشغّل أهم دوالك تكفي للبداية.\n\n**لا تأخذ نسخة عمرها ساعة.** النسخ الخبيثة تُكتشف غالباً خلال أيام. سطر في `.npmrc` يقول: لا تعطني إلا ما مضى عليه أسبوع.\n\n```text\nmin-release-age=7\n```\n\n**وإصلاح عاجل لثغرة؟** هذا لا ينتظر آخر الشهر. الدرس الرابع غداً.',
        'Both ends hurt: you update nothing for two years, and then sixty packages in one day. Or you update everything each morning. **The middle: once a month, one thing after another, with a check between them.**\n\nBegin with the question:\n\n```bash\nnpm outdated\n```\n\n```text\nPackage      Current  Wanted  Latest\nmokha-money    1.1.1   1.2.0   2.0.0\n```\n\n| The column | What it means |\n| --- | --- |\n| Current | what you have now |\n| Wanted | the newest that the range `^1.1.1` takes |\n| Latest | the newest in the store |\n\n**And then, in this order:**\n\n1. **`npm update`** takes everything in the column Wanted. Run your check. Save in git.\n2. **Each first number alone:** `npm install mokha-money@2`. Before that, read what the author wrote: the `CHANGELOG`, or the page Releases. Run your check. Save.\n3. **Something failed?** `git restore package.json package-lock.json` and then `npm ci`, and you are where you were. That is why we save after each step.\n\n**And a project without a check cannot update.** It can only hope. Ten lines in a `check.js` that run your most important functions are enough to begin.\n\n**Do not take a version that is an hour old.** Bad versions are mostly found within days. A line in `.npmrc` says: give me only what is a week old or more.\n\n```text\nmin-release-age=7\n```\n\n**And an urgent repair of a hole?** That does not wait for the end of the month. It is lesson four of tomorrow.'),
      `npm outdated
#   Package      Current  Wanted  Latest  Location                  Depended by
#   mokha-money    1.1.1   1.2.0   2.0.0  node_modules/mokha-money  prices

npm update && node check.js && git commit -am "Update mokha-money to 1.2.0"
#   changed 2 packages, and audited 3 packages in 1s

npm install mokha-money@2 && node check.js
#   TypeError: Cannot destructure property 'currency' of 'undefined' as it is undefined.

git restore package.json package-lock.json && npm ci
#   back at 1.2.0, and nobody noticed`,
      B('حدّثت كل شيء معاً يوم الخميس، وفشل شيء. أي الستين هو السبب؟ عدت خطوة إلى الوراء، فعادت الستون كلها. واحدة بعد واحدة، مع حفظ بينها.', 'You updated everything at once on a Thursday, and something failed. Which of the sixty is it? You went back one step, and all sixty went back. One after another, and save between them.'), { show: 1, lang: 'bash' })
  ],
  practice: [
    P('في مشروعك من أمس افتح `package-lock.json`، وابحث عن `mokha-round`.', 'In your project from yesterday open `package-lock.json` and look for `mokha-round`.', 'نسخة دقيقة وعنوان وبصمة، لحزمة لم تكتب اسمها في أي مكان.', 'An exact version, an address and a fingerprint, for a package whose name you never wrote.'),
    P('أوقف المتجر وشغّله: ‏`node registry.mjs 2`. ثم في مشروعك: `npm outdated`.', 'Stop the store and start it with `node registry.mjs 2`. Then run `npm outdated` in your project.', 'السطر نفسه الذي في الدرس: `1.1.1  1.2.0  2.0.0`.', 'The same line as in the lesson: `1.1.1  1.2.0  2.0.0`.'),
    P('انسخ `package.json` و`.npmrc` وحدهما إلى مجلد جديد، ونفّذ `npm install` ثم `npm ls --all`. افعل الشيء نفسه مع ملف القفل و`npm ci`.', 'Copy only `package.json` and `.npmrc` to a new folder, run `npm install` and then `npm ls --all`. Do the same with the lockfile and `npm ci`.', 'مجلدان من المشروع نفسه بنسختين مختلفتين. هذا هو «يعمل عندي».', 'Two folders of the same project with two different versions. That is “it works for me”.'),
    P('غيّر حرفاً واحداً في `integrity` داخل ملف القفل، ونفّذ `npm ci --fetch-retries=0`. ثم أعده: `git restore package-lock.json`.', 'Change one letter of an `integrity` in the lockfile and run `npm ci --fetch-retries=0`. Then bring it back: `git restore package-lock.json`.', '‏`EINTEGRITY`: الملف الذي وصل ليس الذي توقعناه. هكذا يُكتشف ملف بُدّل. (بدون الخيار يعيد npm المحاولة دقائق قبل أن يقولها.)', '`EINTEGRITY`: the file that came is not the one we expected. That is how a file that was swapped gets found. (Without the option npm tries again for minutes before it says so.)'),
    P('اكتب `check.js` من خمسة أسطر يتأكد أن `format(withVat(92))` تعطي `105.80 SAR` ويخرج بالرمز 1 إن اختلفت. ثم جرّب `mokha-money@2`.', 'Write a `check.js` of five lines which makes sure that `format(withVat(92))` gives `105.80 SAR`, and ends with the code 1 if not. Then try `mokha-money@2`.', 'يفشل الفحص في ثانية، ولم يصل الخطأ إلى هدى. ارجع بـ`git restore` ثم `npm ci`.', 'The check fails in a second, and the fault did not get to Huda. Go back with `git restore` and then `npm ci`.'),
    P('افتح صفحة Releases لأي حزمة معروفة على GitHub، وابحث عن آخر نسخة رقمها الأول جديد.', 'Open the page Releases of any well-known package on GitHub, and look for the last version with a new first number.', 'عنوان مثل `Breaking changes`. اقرأ أول ثلاثة أسطر: هل تمس شيئاً تستعمله؟', 'A heading such as `Breaking changes`. Read its first three lines: do they touch something that you use?')
  ],
  drills: [
    D(B('اكتب `compare(a, b)`: رقم سالب إن كانت النسخة `a` أقدم، وموجب إن كانت أحدث، وصفر إن تساوتا. وتصلح لـ`sort`.', 'Write `compare(a, b)`: a negative number if the version `a` is older, a positive one if it is newer, and zero if they are the same. It can be used with `sort`.'),
      `function compare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}`,
      { test: `expect(Math.sign(compare("1.9.0", "1.10.0")), -1, "1.9.0 is older than 1.10.0");
expect(Math.sign(compare("2.0.0", "1.99.99")), 1, "2.0.0 is newer than 1.99.99");
expect(compare("1.2.3", "1.2.3"), 0, "the same");
expect(["1.10.0", "1.2.0", "0.9.12", "1.2.10", "1.2.9"].sort(compare), ["0.9.12", "1.2.0", "1.2.9", "1.2.10", "1.10.0"], "sorted");` },
      [B('‏`a.split(".").map(Number)` تعطي ثلاثة أرقام.', '`a.split(".").map(Number)` gives three numbers.'), B('اطرح الأول من الأول. وإن كان الناتج صفراً فالثاني، ثم الثالث: `x || y || z`.', 'Take the first from the first. If that is zero, go on with the second and then the third: `x || y || z`.')],
      `function compare(a, b) {
  const left = a.split(".").map(Number), right = b.split(".").map(Number);
  return left[0] - right[0] || left[1] - right[1] || left[2] - right[2];
}`),
    D(B('اكتب `satisfies(version, range)` للأشكال الثلاثة: ‏`^1.2.3` و`~1.2.3` و`1.2.3`. وتذكّر أن `^0.3.1` لا تقبل `0.4.0`. (لن تأتي `^0.0.x`.)', 'Write `satisfies(version, range)` for three shapes: `^1.2.3`, `~1.2.3` and `1.2.3`. Remember that `^0.3.1` does not take `0.4.0`. (There will be no `^0.0.x`.)'),
      `function satisfies(version, range) {
  const [a, b, c] = version.split(".").map(Number);

}`,
      { test: `const takes = (range, ...versions) => versions.map(version => satisfies(version, range));
expect(takes("^1.2.3", "1.2.3", "1.2.2", "1.2.10", "1.3.0", "2.2.3", "0.9.9"), [true, false, true, true, false, false], "^1.2.3 with 1.2.3, 1.2.2, 1.2.10, 1.3.0, 2.2.3, 0.9.9");
expect(takes("~1.2.3", "1.2.3", "1.2.9", "1.2.2", "1.3.0", "2.2.3"), [true, true, false, false, false], "~1.2.3 with 1.2.3, 1.2.9, 1.2.2, 1.3.0, 2.2.3");
expect(takes("1.2.3", "1.2.3", "1.2.4"), [true, false], "1.2.3 with 1.2.3, 1.2.4");
expect(takes("^0.3.1", "0.3.1", "0.3.9", "0.3.0", "0.4.0", "1.3.1"), [true, true, false, false, false], "^0.3.1 with 0.3.1, 0.3.9, 0.3.0, 0.4.0, 1.3.1");` },
      [B('الرقم الأول يجب أن يتساوى في الأشكال الثلاثة. اكتب هذا أولاً.', 'The first number has to be the same in all three shapes. Write that first.'), B('مع `~`، ومع `^0.`: الثاني يتساوى أيضاً، والثالث ليس أقل.', 'With `~`, and with `^0.`: the second is the same too, and the third is not smaller.'), B('مع `^`: إما الثاني أكبر، أو الثاني نفسه والثالث ليس أقل.', 'With `^`: the second is larger, or the second is the same and the third is not smaller.')],
      `function satisfies(version, range) {
  const [a, b, c] = version.split(".").map(Number);
  const sign = range[0] === "^" || range[0] === "~" ? range[0] : "";
  const [major, minor, patch] = range.slice(sign.length).split(".").map(Number);
  if (a !== major) return false;
  if (sign === "") return b === minor && c === patch;
  if (sign === "~" || major === 0) return b === minor && c >= patch;
  return b > minor || (b === minor && c >= patch);
}`),
    D(B('اكتب `outdated(current, range, store)`: تعيد `{ wanted, latest }`. ‏`wanted` أحدث نسخة في `store` يقبلها المدى، و`latest` أحدثها كلها. لديك `compare` و`satisfies` (للعلامة `^` فقط). وإن لم يقبل المدى شيئاً فـ`wanted` هي `current`.', 'Write `outdated(current, range, store)`: it returns `{ wanted, latest }`. `wanted` is the newest version in `store` that the range takes, and `latest` the newest of all. You have `compare` and `satisfies` (only for the sign `^`). If the range takes none, `wanted` is `current`.'),
      `const numbers = version => version.split(".").map(Number);
const compare = (a, b) => { const x = numbers(a), y = numbers(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
const satisfies = (version, range) => numbers(version)[0] === numbers(range.slice(1))[0] && compare(version, range.slice(1)) >= 0;

function outdated(current, range, store) {

}`,
      { test: `const store = ["1.10.0", "1.1.1", "2.0.0", "1.9.3", "1.0.0"];
expect(outdated("1.1.1", "^1.1.1", store), { wanted: "1.10.0", latest: "2.0.0" }, "1.1.1 with ^1.1.1");
expect(outdated("2.0.0", "^2.0.0", store), { wanted: "2.0.0", latest: "2.0.0" }, "up to date");
expect(outdated("3.0.0", "^3.0.0", store), { wanted: "3.0.0", latest: "2.0.0" }, "the store took 3.0.0 back");
expect(store[0], "1.10.0", "the list that came in must stay as it was: the first entry");` },
      [B('‏`store.toSorted(compare)` تعطي قائمة جديدة من الأقدم إلى الأحدث.', '`store.toSorted(compare)` gives a new list from the oldest to the newest.'), B('‏`at(-1)` هي الأحدث. و`filter` قبلها تعطي `wanted`.', '`at(-1)` is the newest. And a `filter` before it gives `wanted`.'), B('‏`?? current` لقائمة فارغة.', '`?? current` is for an empty list.')],
      `const numbers = version => version.split(".").map(Number);
const compare = (a, b) => { const x = numbers(a), y = numbers(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
const satisfies = (version, range) => numbers(version)[0] === numbers(range.slice(1))[0] && compare(version, range.slice(1)) >= 0;

function outdated(current, range, store) {
  const sorted = store.toSorted(compare);
  return { wanted: sorted.filter(version => satisfies(version, range)).at(-1) ?? current, latest: sorted.at(-1) };
}`),
    D(B('اكتب `lockDiff(before, after)`: كلاهما مثل `{ "node_modules/money": { version } }`. أعد `{ added, removed, changed }`، وكل منها قائمة بالترتيب الأبجدي: `"tiny 0.0.1"` و`"old 1.0.0"` و`"money 1.1.1 -> 2.0.0"`. والمفتاح `""` هو مشروعك نفسه، فاتركه.', 'Write `lockDiff(before, after)`: both look like `{ "node_modules/money": { version } }`. Return `{ added, removed, changed }`, each a list in alphabetical order: `"tiny 0.0.1"`, `"old 1.0.0"` and `"money 1.1.1 -> 2.0.0"`. The key `""` is your own project, so leave it out.'),
      `function lockDiff(before, after) {

}`,
      { test: `const before = { "": { version: "1.0.0" }, "node_modules/money": { version: "1.1.1" }, "node_modules/old": { version: "1.0.0" }, "node_modules/round": { version: "1.0.0" } };
const after = { "": { version: "1.0.1" }, "node_modules/tiny": { version: "0.0.1" }, "node_modules/money": { version: "2.0.0" }, "node_modules/round": { version: "1.0.0" }, "node_modules/apple": { version: "3.1.0" } };
expect(lockDiff(before, after), { added: ["apple 3.1.0", "tiny 0.0.1"], removed: ["old 1.0.0"], changed: ["money 1.1.1 -> 2.0.0"] }, "a small update");
expect(lockDiff(before, before), { added: [], removed: [], changed: [] }, "nothing changed");` },
      [B('دالة صغيرة تحذف أول الاسم: `path.replace("node_modules/", "")`.', 'A small function takes the beginning off: `path.replace("node_modules/", "")`.'), B('‏`added`: مفاتيح `after` التي ليست في `before`. و`removed` بالعكس.', '`added`: the keys of `after` that are not in `before`. And `removed` is the other way round.'), B('‏`changed`: المفاتيح في الاثنين، والنسخة مختلفة. احذف `""` بـ`filter(Boolean)`.', '`changed`: the keys in both, with a different version. Take `""` out with `filter(Boolean)`.')],
      `function lockDiff(before, after) {
  const name = path => path.replace("node_modules/", ""), paths = list => Object.keys(list).filter(Boolean).sort();
  return {
    added: paths(after).filter(path => !before[path]).map(path => \`\${name(path)} \${after[path].version}\`),
    removed: paths(before).filter(path => !after[path]).map(path => \`\${name(path)} \${before[path].version}\`),
    changed: paths(after).filter(path => before[path] && before[path].version !== after[path].version)
      .map(path => \`\${name(path)} \${before[path].version} -> \${after[path].version}\`)
  };
}`),
    D(B('اكتب `inSync(pkg, lock)`: هل يقبل `npm ci` هذين الملفين؟ نعم إن كانت لكل حزمة في `dependencies` و`devDependencies` نسخة في `lock.packages["node_modules/<name>"]` يقبلها المدى. لديك `satisfies`. أعد قائمة بالأسماء المخالفة، فارغة إن كان كل شيء سليماً.', 'Write `inSync(pkg, lock)`: would `npm ci` take these two files? It would if each package in `dependencies` and `devDependencies` has a version in `lock.packages["node_modules/<name>"]` that its range takes. You have `satisfies`. Return a list of the names that break this, and an empty one if all is well.'),
      `const numbers = version => version.split(".").map(Number);
const satisfies = (version, range) => {
  const exact = range[0] !== "^", [a, b, c] = numbers(version), [x, y, z] = numbers(exact ? range : range.slice(1));
  return exact ? version === range : a === x && (b > y || (b === y && c >= z));
};

function inSync(pkg, lock) {

}`,
      { test: `const lock = { packages: { "": {}, "node_modules/money": { version: "1.2.0" }, "node_modules/check": { version: "1.0.0" } } };
expect(inSync({ dependencies: { money: "^1.1.1" }, devDependencies: { check: "^1.0.0" } }, lock), [], "all is well");
expect(inSync({ dependencies: { money: "^2.0.0" }, devDependencies: { check: "1.0.0" } }, lock), ["money"], "another range was written by hand");
expect(inSync({ dependencies: { money: "^1.1.1", tea: "^1.0.0" }, devDependencies: { check: "^1.5.0" } }, lock), ["tea", "check"], "one is missing in the lockfile, and one is too old");
expect(inSync({}, lock), [], "a project without packages");` },
      [B('اجمع القائمتين: `{ ...pkg.dependencies, ...pkg.devDependencies }`، ثم `Object.entries`.', 'Put the two lists together: `{ ...pkg.dependencies, ...pkg.devDependencies }`, and then `Object.entries`.'), B('قد لا توجد الحزمة في القفل، فاكتب `?.version`، وافحصها قبل `satisfies`.', 'The package may not be in the lockfile, so write `?.version`, and look at it before `satisfies`.')],
      `const numbers = version => version.split(".").map(Number);
const satisfies = (version, range) => {
  const exact = range[0] !== "^", [a, b, c] = numbers(version), [x, y, z] = numbers(exact ? range : range.slice(1));
  return exact ? version === range : a === x && (b > y || (b === y && c >= z));
};

function inSync(pkg, lock) {
  return Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })
    .filter(([name, range]) => {
      const version = lock.packages[\`node_modules/\${name}\`]?.version;
      return !version || !satisfies(version, range);
    })
    .map(([name]) => name);
}`)
  ],
  code: [
    C(B('‏lockdiff.mjs: ماذا تغيّر في ملف القفل؟', 'lockdiff.mjs: what changed in the lockfile?'), `// node lockdiff.mjs            compares package-lock.json with the one that was saved last in git
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const saved = JSON.parse(execFileSync("git", ["show", "HEAD:./package-lock.json"], { encoding: "utf8", maxBuffer: 1e9 })).packages;
const now = JSON.parse(await readFile("package-lock.json", "utf8")).packages;
const STORE = "https://registry.npmjs.org/";       // for the practice store: http://localhost:4873/
const name = path => path.replace("node_modules/", "");
let stop = 0;

for (const [path, entry] of Object.entries(now)) {
  if (path === "" || entry.link) continue;
  const old = saved[path];
  if (!old) console.log(\`NEW      \${name(path)} \${entry.version}\${entry.hasInstallScript ? "   runs a script when it is installed" : ""}\`);
  else if (old.version !== entry.version) console.log(\`CHANGED  \${name(path)} \${old.version} -> \${entry.version}\${old.version.split(".")[0] !== entry.version.split(".")[0] ? "   (major)" : ""}\`);
  else if (old.integrity !== entry.integrity) { stop += 1; console.log(\`STOP     \${name(path)} \${entry.version}: another file with the same version\`); }
  if (entry.resolved && !entry.resolved.startsWith(STORE)) { stop += 1; console.log(\`STOP     \${name(path)} comes from \${entry.resolved}\`); }
}
for (const path of Object.keys(saved)) if (!now[path]) console.log(\`GONE     \${name(path)} \${saved[path].version}\`);
process.exitCode = stop ? 1 : 0;`, { show: 1 })
  ],
  words: [
    W('semver', 'معنى متفق عليه للأرقام الثلاثة في النسخة', 'a shared meaning for the three numbers of a version', 'By semver, a new first number may break things.'),
    W('release notes', 'ما كتبه صاحب الحزمة عن النسخة الجديدة', 'what the author wrote about a new version', 'Read the release notes before version two.'),
    W('range', 'كل النسخ التي تقبلها', 'all the versions that you accept', 'The range takes any version below two.'),
    W('lockfile', 'القائمة الدقيقة لما ثُبّت', 'the exact list of what was installed', 'Save the lockfile in git.'),
    W('integrity', 'بصمة تثبت أن الملف لم يتغير', 'a fingerprint that proves that a file did not change', 'The integrity does not match, so npm stops.'),
    W('outdated', 'يوجد أحدث منه في المتجر', 'there is a newer one in the store', 'Three packages are outdated.')
  ],
  read: [
    R('npm Docs: About semantic versioning', 'https://docs.npmjs.com/about-semantic-versioning/', 'صفحة واحدة عن الأرقام الثلاثة والمدى.', 'One page about the three numbers and the ranges.'),
    R('npm Docs: npm ci', 'https://docs.npmjs.com/cli/v12/commands/npm-ci/', 'اقرأ أول قائمة فيها: الفروق عن `npm install`.', 'Read its first list: how it differs from `npm install`.')
  ],
  challenge: B('أضف `lockdiff.mjs` من أسفل الصفحة إلى مشروعك كأمر اسمه `npm run lockdiff`، وغيّر فيه عنوان المتجر إلى متجر التدريب. ثم نفّذ التحديث الكامل كما في الدرس الخامس: ‏`npm outdated`، ثم `npm update`، ثم `npm run lockdiff`، ثم الفحص، ثم الحفظ. واكتب في رسالة الحفظ ما تغيّر ولماذا.',
        'Add `lockdiff.mjs` from the bottom of the page to your project as a command `npm run lockdiff`, and change the address of the store in it to that of the practice store. Then do the whole update as in lesson five: `npm outdated`, then `npm update`, then `npm run lockdiff`, then the check, then the save. And write into the message of the save what changed and why.'),
  quiz: [
    T(B('من `1.4.2` إلى أي نسخة ننتقل إن أُصلح عيب واحد ولم يُضف شيء؟', 'Which version comes after `1.4.2` if one fault was repaired and nothing was added?'), ['1.4.3'], B('الثالث للإصلاح. ولو أُضيفت دالة لصارت `1.5.0`.', 'The third is for repairs. With a new function it would be `1.5.0`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst list = ["1.10.0", "1.9.0", "1.2.0"];\nconsole.log(list.sort().at(-1));\n```', 'What is printed?\n\n```js\nconst list = ["1.10.0", "1.9.0", "1.2.0"];\nconsole.log(list.sort().at(-1));\n```'), ['1.9.0'], B('‏`sort` تقارن نصوصاً، و`9` بعد `1`. الأحدث في الحقيقة `1.10.0`.', '`sort` compares texts, and a `9` comes after a `1`. The newest is really `1.10.0`.'), {}),
    T(B('أي أمر يثبّت ما في ملف القفل بالضبط ولا يغيّره أبداً؟', 'Which command installs exactly what is in the lockfile and never changes it?'), ['npm ci'], B('استعمله على الخادم، ومع كل مشروع تفتحه أول مرة.', 'Use it on a server, and with each project that you open for the first time.'), {}),
    Q(B('‏`"money": "^2.3.0"`. أي نسخة لا تُقبل؟', '`"money": "^2.3.0"`. Which version is not taken?'), [
      '`3.0.0`',
      '`2.3.1`',
      '`2.9.0`',
      '`2.3.0`'
    ], B('‏`^` لا تسمح بتغيّر الرقم الأول، فهو الذي يكسر.', '`^` does not let the first number change, as that is the one that breaks things.')),
    Q(B('ثبّت عمر مشروعك اليوم وعنده نسخ غير نسخك. ما السبب الأقرب؟', 'Omar installed your project today and has other versions than you. What is the most likely reason?'), [
      B('ملف القفل ليس في git', 'the lockfile is not in git'),
      B('نسخة Windows عنده أقدم', 'Omar has an older Windows'),
      B('حُذفت نسخك من المتجر', 'your versions left the store'),
      B('نسي أن يعيد تشغيل الجهاز', 'the computer was not restarted')
    ], B('بلا ملف القفل يأخذ npm أحدث ما يقبله المدى في ذلك اليوم.', 'Without the lockfile, npm takes the newest that the range allows on that day.')),
    Q(B('في تغيّر القفل: حزمة بالنسخة نفسها، وبصمتها مختلفة. ماذا تفعل؟', 'In a change of the lockfile a package has the same version and another fingerprint. What do you do?'), [
      B('أتوقف وأسأل، ولا أثبّت', 'stop and ask, and do not install'),
      B('أوافق، فالنسخة لم تتغير', 'approve, as the version is the same'),
      B('أنسخ البصمة القديمة مكانها', 'copy the old fingerprint over it'),
      B('أحذف ملف القفل وأعيد التثبيت', 'delete the lockfile and install again')
    ], B('النسخة المنشورة لا تتغير أبداً. فهذا ملف آخر بالاسم نفسه.', 'A published version never changes. So this is another file under the same name.')),
    Q(B('ظهر خطأ غريب بعد تثبيت. ما الذي تحذفه بأمان؟', 'A strange error came up after an install. What can you safely delete?'), [
      '`node_modules`',
      '`package-lock.json`',
      '`package.json`',
      '`.npmrc`'
    ], B('يعيده `npm ci` كما كان. وحذف القفل يغيّر كل النسخ معاً.', '`npm ci` builds it again as it was. And without the lockfile, all versions change at once.')),
    Q(B('لماذا ننتظر أسبوعاً قبل أخذ نسخة جديدة؟', 'Why do we wait for a week before we take a new version?'), [
      B('أغلب النسخ الخبيثة تُكتشف خلال أيام', 'most bad versions are found within days'),
      B('المتجر يحتاج إلى أسبوع لينسخها', 'the store needs a week to copy it'),
      B('‏semver تمنع التثبيت قبل ذلك', 'semver forbids it before that'),
      B('تصير أصغر حجماً بعد أسبوع', 'it gets smaller after a week')
    ], B('غيرك يكتشفها قبلك. والإصلاح العاجل لثغرة استثناء تقرره أنت.', 'Others find it before you do. An urgent repair of a hole is an exception, and you decide it.')),
    O(B('رتّب تحديث حزمة من `1.2.0` إلى `2.0.0`.', 'Put in order the update of a package from `1.2.0` to `2.0.0`.'), [
      B('تقرأ ما الذي انكسر', 'read what was broken'),
      B('تثبّت `@2` وحدها', 'install `@2`, and nothing else'),
      B('تصلح الأسطر التي تغيّرت', 'repair the lines that are different now'),
      B('تشغّل الفحص', 'run the check'),
      B('تحفظ الملفات كلها معاً', 'save all the files together')
    ], B('حزمة واحدة في كل مرة، فإن فشل الفحص عرفت السبب.', 'One package at a time, so if the check fails, you know why.'))
  ]
};
