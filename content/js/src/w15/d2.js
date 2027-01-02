// JavaScript week 15, day 2 — a project and its packages: package.json, installing from a practice package store on your own computer, node_modules, dev dependencies, scripts, npx, and old CommonJS packages.
// Checked 2027-01-02 in Node 24 with npm 11; the outputs of npm were copied from real runs against registry.mjs. Nothing comes from the internet.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المجلد يصير مشروعاً', 'A folder becomes a project'),
  goal: B('تجعل برنامجك مشروعاً يشغّله غيرك بأمر واحد، وتثبّت حزمة وتعرف ما أحضرته معها، وتفرّق بين ما يحتاجه البرنامج وما تحتاجه أنت.',
        'You make your program a project that others start with one command, install a package and know what it brought along, and tell what the program needs from what you need.'),
  learn: [
    L(B('المجلد يصير مشروعاً', 'A folder becomes a project'),
      B('أخذ عمر برنامج نور على مفتاح USB. أي نسخة من Node تكفي؟ ما الأمر الذي يشغّله؟ ماذا ينقصه؟ نور تعرف، ونور في إجازة. **المشروع يجب أن يحمل هذه الأجوبة معه،** ومكانها ملف واحد اسمه `package.json`.\n\n```bash\nnpm init -y --init-type=module\n```\n\n`npm` جاء مع Node. والأمر يكتب لك ملفاً، فاحذف منه ما لا تحتاج إليه حتى يصير:\n\n```json\n{\n  "name": "price-list",\n  "version": "1.0.0",\n  "private": true,\n  "type": "module",\n  "description": "The price list with VAT, once a month",\n  "engines": { "node": ">=22" },\n  "scripts": { "start": "node main.js" }\n}\n```\n\n| السطر | ماذا يقول |\n| --- | --- |\n| `name` | اسم بحروف صغيرة، بلا مسافات |\n| `private: true` | لا تنشره للعالم بالخطأ. ضعه دائماً في مشروع عمل |\n| `type: "module"` | ملفات `.js` هنا فيها `import`. فلا تحتاج بعد الآن إلى `.mjs` |\n| `engines` | نسخة Node التي جرّبته عليها |\n| `scripts` | الأوامر بأسمائها (الدرس الرابع) |\n\n**هذا JSON وليس JavaScript:** علامات تنصيص مزدوجة، ولا فاصلة بعد آخر سطر، ولا تعليقات. فاصلة زائدة واحدة توقف npm وNode معاً، والرسالة تقول لك رقم السطر.\n\n**كيف يجد Node هذا الملف؟** يصعد من مجلد البرنامج إلى أعلى حتى يلقى أول `package.json`. لذلك يكون في جذر المشروع، مرة واحدة.',
        'Omar took Noor\'s program home on a USB stick. Which version of Node is enough? Which command starts it? What is missing? Noor knows, and Noor is on leave. **A project has to carry these answers with it,** and their place is a file called `package.json`.\n\n```bash\nnpm init -y --init-type=module\n```\n\n`npm` came with Node. The command writes a file for you, and you take out what you do not need, until it is:\n\n```json\n{\n  "name": "price-list",\n  "version": "1.0.0",\n  "private": true,\n  "type": "module",\n  "description": "The price list with VAT, once a month",\n  "engines": { "node": ">=22" },\n  "scripts": { "start": "node main.js" }\n}\n```\n\n| The line | What it says |\n| --- | --- |\n| `name` | a name in small letters, without spaces |\n| `private: true` | do not publish this to the world by mistake. Put it into each work project |\n| `type: "module"` | the `.js` files here use `import`. So you no longer need `.mjs` |\n| `engines` | the version of Node that you tried it with |\n| `scripts` | the commands with their names (lesson four) |\n\n**This is JSON, and not JavaScript:** double quotes, no comma after the last line, and no comments. One comma too many stops npm and Node too, and the message tells you the line.\n\n**How does Node find this file?** It climbs from the folder of the program until it meets the first `package.json`. So it lies in the root of the project, once.'),
      `import { readFile } from "node:fs/promises";

const text = await readFile(new URL("./package.json", import.meta.url), "utf8");
const pkg = JSON.parse(text);

console.log(\`\${pkg.name} \${pkg.version}: \${pkg.description}\`);
const needed = Number(pkg.engines.node.replace(">=", "")), here = Number(process.versions.node.split(".")[0]);
console.log(here >= needed ? "this Node is new enough" : \`please install Node \${needed} or later\`);

try { JSON.parse('{ "name": "price-list", }'); }          // one comma too many
catch (error) { console.log(error.name); }`,
      B('كتبت تعليقاً في `package.json` لتشرح سطراً، فتوقف كل شيء. الشرح مكانه `README.md`.', 'You wrote a comment in `package.json` to explain a line, and everything stopped. Explanations belong in `README.md`.'), { node: 1, files: { 'package.json': '{ "name": "price-list", "version": "1.0.0", "private": true, "type": "module", "description": "The price list with VAT", "engines": { "node": ">=22" } }' } }),
    L(B('متجر للتدريب، وأول حزمة', 'A store to practise, and your first package'),
      B('**حزمة** (package): كود كتبه غيرك، في مجلد له `package.json`. والمتجر الكبير اسمه npm، وفيه ملايين منها، وكل واحد يستطيع أن يضع فيه ما يشاء. لذلك نتدرب اليوم **على متجر صغير في جهازك**، بلا إنترنت وبلا خطر.\n\nانسخ `registry.mjs` من أسفل الصفحة إلى مجلد `week15`، وشغّله في نافذة خاصة واتركه:\n\n```bash\nnode registry.mjs\n```\n\nوفي مجلد مشروعك اصنع ملفاً اسمه `.npmrc`، فيه سطر واحد يقول لـnpm أين المتجر. **احذفه يوم تحتاج إلى المتجر الحقيقي.**\n\n```text\nregistry=http://localhost:4873/\n```\n\nثم اشترِ:\n\n```bash\nnpm install mokha-money\n```\n\n**حدثت ثلاثة أشياء:**\n\n1. مجلد `node_modules` فيه الحزمة، **وفيه حزمة ثانية لم تطلبها:** ‏`mokha-round`، لأن الأولى تحتاج إليها.\n2. سطر في `package.json`: ‏`"dependencies": { "mokha-money": "^1.1.1" }`.\n3. ملف `package-lock.json`: القائمة الدقيقة لكل ما ثُبّت (غداً).\n\nوالآن في برنامجك، بالاسم وبلا نقطة:\n\n```js\nimport { withVat, format } from "mokha-money";\n```\n\n**`node_modules` لا يدخل git أبداً.** هو كبير، ويُعاد بناؤه بأمر واحد: ‏`npm install` بلا اسم يقرأ الملفين ويثبّت كل شيء. ضعه في `.gitignore` قبل أول حفظ.\n\n**والبرنامج يبحث صاعداً هنا أيضاً:** ‏`node_modules` بجواره، ثم في المجلد الأعلى، وهكذا.',
        'A **package**: code that somebody else wrote, in a folder with a `package.json`. The big store is called npm. It has millions of them, and anybody can put into it what they like. So today we practise **with a small store on your own computer**, without internet and without danger.\n\nCopy `registry.mjs` from the bottom of the page into the folder `week15`, start it in a window of its own, and leave it there:\n\n```bash\nnode registry.mjs\n```\n\nAnd in the folder of your project make a file called `.npmrc`, with one line that tells npm where the store is. **Delete it on the day that you need the real store.**\n\n```text\nregistry=http://localhost:4873/\n```\n\nThen buy something:\n\n```bash\nnpm install mokha-money\n```\n\n**Three things happened:**\n\n1. There is a folder `node_modules` with the package, **and with a second one that you did not ask for:** `mokha-round`, as the first one needs it.\n2. There is a line in `package.json`: `"dependencies": { "mokha-money": "^1.1.1" }`.\n3. There is a file `package-lock.json`: the exact list of all that was installed (tomorrow).\n\nAnd now in your program, by its name and without a dot:\n\n```js\nimport { withVat, format } from "mokha-money";\n```\n\n**`node_modules` never goes into git.** It is large, and one command builds it again: `npm install` without a name reads the two files and installs everything. Put it into `.gitignore` before you save for the first time.\n\n**And the program climbs here too:** it looks in the `node_modules` next to it, then in the folder above, and so on.'),
      `npm install mokha-money
#   added 2 packages, and audited 3 packages in 1s
#   found 0 vulnerabilities

npm ls --all                          # who is here, and who brought them?
#   \`-- mokha-money@1.1.1
#     \`-- mokha-round@1.0.0

npm explain mokha-round               # why is this one here?
#   mokha-round@1.0.0
#     mokha-round@"^1.0.0" from mokha-money@1.1.1

echo node_modules >> .gitignore`,
      B('حفظ سامي `node_modules` في git: أربعون ألف ملف، والمستودع لا يُفتح على الهاتف. والمشكلة تبقى في التاريخ ولو حُذف المجلد بعدها.', 'Sami saved `node_modules` in git: forty thousand files, and the repository does not open on a phone. The problem stays in the history even after the folder is removed.'), { show: 1, lang: 'bash' }),
    L(B('ما يحتاجه البرنامج، وما تحتاجه أنت', 'What the program needs, and what you need'),
      B('‏`mokha-money` يحتاج إليها البرنامج وهو يعمل عند هدى. أما أداة تفحص الكود فتحتاج إليها أنت وأنت تكتب. **لكل منهما قائمة:**\n\n| القائمة | الأمر | من يحتاج إليها |\n| --- | --- | --- |\n| `dependencies` | `npm install mokha-money` | البرنامج وهو يعمل |\n| `devDependencies` | `npm install --save-dev mokha-check` | من يكتب البرنامج |\n\nعلى الخادم: `npm ci --omit=dev` يثبّت الأولى وحدها. أقل حجماً، **وأقل كوداً غريباً قرب بيانات العملاء.**\n\nالسؤال الذي يحسم: **هل يوجد `import` لها في ملف يعمل عند المستخدم؟** نعم: الأولى. لا: الثانية.\n\n**وللحذف أمر أيضاً:**\n\n```bash\nnpm uninstall mokha-check\n```\n\nيحذفها من المجلد ومن `package.json` ومن ملف القفل. لا تحذف المجلد بيدك، فالقائمة تبقى وتعيده في المرة القادمة.\n\n**وماذا عن `npm install -g`؟** يثبّت على الجهاز كله، خارج أي مشروع. المشكلة: لا سطر في `package.json` يقول إن مشروعك يحتاج إليها. تعمل عندك، ولا تعمل عند عمر. اجعل الأدوات داخل المشروع، إلا برنامجاً تستعمله أنت في كل مكان مثل n8n.\n\n**خطآن متقابلان يظهران عند غيرك فقط:**\n\n- **تستعمل ولا تكتب:** استوردت `mokha-round` مباشرة لأنها موجودة في المجلد. أحضرتها حزمة أخرى، وقد تتركها غداً. ثبّت ما تستورده.\n- **تكتب ولا تستعمل:** حزمة من تجربة قديمة ما زالت في القائمة. كل تثبيت يحمّلها، وكل ثغرة فيها تخصك.',
        'The program needs `mokha-money` while it works at Huda\'s. But a tool that checks code is what you need while you write. **Each has its own list:**\n\n| The list | The command | Who needs it |\n| --- | --- | --- |\n| `dependencies` | `npm install mokha-money` | the program while it runs |\n| `devDependencies` | `npm install --save-dev mokha-check` | the people who write it |\n\nOn a server, `npm ci --omit=dev` installs only the first. That is smaller, **and less strange code near the data of customers.**\n\nThe question that decides: **does a file that runs at the user import it?** Yes: the first list. No: the second.\n\n**There is a command to take one away, too:**\n\n```bash\nnpm uninstall mokha-check\n```\n\nIt goes from the folder, from `package.json` and from the lockfile. Do not delete the folder by hand, as the list stays and brings it back next time.\n\n**And what about `npm install -g`?** It installs for the whole computer, outside any project. The problem: no line in `package.json` says that your project needs it. It works for you, and not for Omar. Keep tools inside the project, except for a program that you yourself use everywhere, such as n8n.\n\n**Two opposite mistakes show only at other people\'s places:**\n\n- **You use it and did not write it down:** you imported `mokha-round` directly, as it is in the folder. Another package brought it, and may drop it tomorrow. Install what you import.\n- **You wrote it down and do not use it:** a package from an old try is still on the list. Each install loads it, and each hole in it is yours.'),
      `// what do the files import, and what does package.json say?
const pkg = {
  dependencies: { "mokha-money": "^1.1.1", "left-over": "^3.0.0" },
  devDependencies: { "mokha-check": "^1.0.0" }
};
const imported = ["node:fs", "./report.js", "mokha-money", "mokha-round", "@mokha/tea/green"];

// "@mokha/tea/green" belongs to the package "@mokha/tea", and "mokha-money/format" to "mokha-money"
const packageOf = name => name.split("/").slice(0, name.startsWith("@") ? 2 : 1).join("/");
const packages = imported.filter(name => !name.startsWith(".") && !name.startsWith("node:")).map(packageOf);

console.log("used, but not written down:", packages.filter(name => !pkg.dependencies[name]));
console.log("written down, but not used:", Object.keys(pkg.dependencies).filter(name => !packages.includes(name)));`,
      B('البرنامج يعمل عندك منذ شهر، وعلى الخادم الجديد: `Cannot find package \'mokha-round\'`. كانت تأتي مع أداة في `devDependencies`، والخادم يثبّت بلا أدوات.', 'The program has worked for a month on your computer, and on the new server it says `Cannot find package \'mokha-round\'`. It used to come with a tool in `devDependencies`, and the server installs without tools.'), { run: 'js' }),
    L(B('أوامر لها أسماء', 'Commands with names'),
      B('الأمر الذي يشغّل التقرير: ‏`node --env-file=.env src/main.js --month 2027-01`. لا أحد يحفظه. اكتبه مرة في `scripts`:\n\n```json\n"scripts": {\n  "start": "node --env-file=.env src/main.js",\n  "check": "mokha-check src && node check.js"\n}\n```\n\n```bash\nnpm start\nnpm run check\nnpm start -- --month 2027-01\n```\n\n- **`start` و`test` لا يحتاجان إلى `run`.** وكل اسم آخر يحتاج إليها.\n- **ما بعد `--` يصل إلى برنامجك.** بدونها يظن npm أن الكلام له.\n- **‏`&&`:** الثاني يبدأ إن نجح الأول. وإن فشل شيء فشل الأمر كله، برمز خروج غير الصفر.\n- **‏`npm run` وحدها** تعرض كل الأسماء. ابدأ بها في أي مشروع لا تعرفه.\n- **المكان دائماً جذر المشروع،** ولو ناديته من مجلد في الداخل.\n\n**وأدوات المشروع تعمل بالاسم هنا:** ‏`mokha-check` ليست أمراً في طرفيتك. لكن npm يضيف `node_modules/.bin` إلى الطريق داخل `scripts`. ومن الطرفية مباشرة:\n\n```bash\nnpx mokha-check src\n```\n\n‏`npx` تشغّل أداة المشروع. **وإن لم تجدها حمّلتها من المتجر وشغّلتها** بعد سؤالك. خطأ في حرف هنا يعني تشغيل برنامج لا تعرفه. اقرأ الاسم قبل أن تكتب `y`.\n\n**اسم قبل واسم بعد:** ‏`prestart` يعمل وحده قبل `start`، و`poststart` بعده. مفيد، ويفاجئ من لا يعرفه، فلا تكثر منه.\n\n**وبلا npm:** ‏`node --run check` يقرأ الملف نفسه ويبدأ أسرع، ولا يشغّل `pre` و`post`.',
        'The command that makes the report is `node --env-file=.env src/main.js --month 2027-01`. Nobody knows that by heart. Write it once, under `scripts`:\n\n```json\n"scripts": {\n  "start": "node --env-file=.env src/main.js",\n  "check": "mokha-check src && node check.js"\n}\n```\n\n```bash\nnpm start\nnpm run check\nnpm start -- --month 2027-01\n```\n\n- **`start` and `test` need no `run`.** Every other name does.\n- **What comes after `--` gets to your program.** Without it, npm thinks that you are talking to it.\n- **`&&`:** the second begins if the first worked. And if something fails, the whole command fails, with an exit code that is not zero.\n- **`npm run` alone** shows all the names. Begin with it in any project that you do not know.\n- **The place is always the root of the project,** even if you call it from a folder inside.\n\n**And the tools of the project work by name here:** `mokha-check` is no command in your terminal. But inside `scripts` npm adds `node_modules/.bin` to the path. From the terminal itself:\n\n```bash\nnpx mokha-check src\n```\n\n`npx` runs the tool of the project. **And if it is not there, it gets it from the store and runs it,** after it has asked you. One wrong letter here means that you run a program that you do not know. Read the name before you type `y`.\n\n**A name before and a name after:** `prestart` runs by itself before `start`, and `poststart` after it. It is useful, and a surprise for those who do not know it, so do not use many.\n\n**And without npm:** `node --run check` reads the same file and starts faster, and it does not run `pre` and `post`.'),
      `npm run                               # which commands does this project have?
#   available via \`npm run\`:
#     check
#       mokha-check src && node check.js

npm run check
#   > price-list@1.0.0 check
#   > mokha-check src && node check.js
#   mokha-check: looked at 1 files, all fine

npm run chek
#   npm error Missing script: "chek"
#   npm error Did you mean this?
#   npm error   npm run check # run the "check" package script

npm start --silent                    # only what the program itself prints`,
      B('كتبت `npm start --month=2027-01` بلا `--`. يظهر سطر تحذير واحد فوق عشرة أسطر فلا تراه، ويخرج تقرير الشهر الحالي، وترسله إلى هدى. ما بعد `--` فقط يصل إلى البرنامج كاملاً.', 'You typed `npm start --month=2027-01` without the `--`. One line of warning stands above ten others, so you do not see it. A report of this month comes out, and you send it to Huda. Only what comes after the `--` gets to the program whole.'), { show: 1, lang: 'bash' }),
    L(B('كود قديم: require', 'Old code: require'),
      B('تفتح شرحاً من 2019 وتنسخ منه، فيقول Node: ‏`require is not defined in ES module scope`. قبل `import` كانت لـNode طريقته الخاصة، واسمها **CommonJS**:\n\n| القديم (CommonJS) | الحالي |\n| --- | --- |\n| `const fs = require("node:fs")` | `import fs from "node:fs"` |\n| `const { join } = require("node:path")` | `import { join } from "node:path"` |\n| `module.exports = { withVat }` | `export { withVat }` |\n| `__dirname` | `import.meta.dirname` |\n| ملف `.cjs`، أو `.js` بلا `type` | ملف `.mjs`، أو `.js` مع `"type": "module"` |\n\n**تستطيع أن تقرأ القديم من الجديد.** حزم كثيرة ما زالت هكذا، و`import` تفهمها. وأحياناً لا ترى الأسماء داخلها، فتقول:\n\n```text\nSyntaxError: Named export \'one\' not found. The requested module \'./old.cjs\' is a CommonJS module…\nimport pkg from \'./old.cjs\';\n```\n\nالحل في الرسالة نفسها: خذ الشيء كله، ثم خذ منه ما تريد:\n\n```js\nimport old from "./old.cjs";\nconst { one } = old;\n```\n\n**ملف بلا امتداد واضح؟** ‏Node الحديث ينظر في الملف نفسه، فإن وجد `import` فهمه ولو بلا `type`. لا تعتمد على ذلك: اكتب `type`، فالأدوات الأخرى تقرؤه.\n\n**وماذا تفعل بكود قديم يعمل؟** لا شيء. انقله إلى الطريقة الحالية حين تفتحه لسبب آخر، ملفاً بعد ملف. والملف الذي يبقى قديماً في مشروع حديث اسمه ينتهي بـ`.cjs`.',
        'You open a guide from 2019 and copy from it, and Node says `require is not defined in ES module scope`. Before `import`, Node had a way of its own, called **CommonJS**:\n\n| The old way (CommonJS) | Today |\n| --- | --- |\n| `const fs = require("node:fs")` | `import fs from "node:fs"` |\n| `const { join } = require("node:path")` | `import { join } from "node:path"` |\n| `module.exports = { withVat }` | `export { withVat }` |\n| `__dirname` | `import.meta.dirname` |\n| a `.cjs` file, or `.js` without a `type` | a `.mjs` file, or `.js` with `"type": "module"` |\n\n**You can read the old from the new.** Many packages are still like this, and `import` understands them. Now and then it does not see the names inside, and it says:\n\n```text\nSyntaxError: Named export \'one\' not found. The requested module \'./old.cjs\' is a CommonJS module…\nimport pkg from \'./old.cjs\';\n```\n\nThe way out is in the message: take the whole thing, and then take from it what you want:\n\n```js\nimport old from "./old.cjs";\nconst { one } = old;\n```\n\n**A file that does not say what it is?** A new Node looks into the file, and if it finds an `import`, it understands it even without a `type`. Do not rely on that: write the `type`, as other tools read it.\n\n**And what do you do with old code that works?** Nothing. Move it to the way of today when you open it for another reason, one file at a time. And a file that stays old in a modern project has a name that ends in `.cjs`.'),
      `// old.cjs is:   const names = { one: "House blend", two: "Decaf" };   module.exports = names;
import names from "./old.cjs";                    // the whole thing
const { one, two } = names;
console.log(one, "|", two);

await import("./wants-a-name.mjs").catch(error => console.log(error.message.split(".")[0]));

import { createRequire } from "node:module";      // for the rare case that you really need it
const require = createRequire(import.meta.url);
console.log(require("./old.cjs") === names);      // true: it ran once, for both ways
console.log(import.meta.dirname.length > 0, typeof __dirname);`,
      B('أضفت `"type": "module"` إلى مشروع قديم كي يعمل ملف جديد واحد، فتوقفت كل ملفاته القديمة معاً. سمِّ الملف الجديد `.mjs` واترك الباقي.', 'You added `"type": "module"` to an old project so that one new file works, and all its old files stopped together. Call the new file `.mjs`, and leave the rest alone.'), { node: 1, files: { 'old.cjs': 'const names = { one: "House blend", two: "Decaf" }; module.exports = names;', 'wants-a-name.mjs': 'import { one } from "./old.cjs"; console.log(one);' } })
  ],
  practice: [
    P('اصنع مجلد `week15/prices`، وفيه نفّذ `npm init -y --init-type=module`. ثم أضف `"private": true` بيدك.', 'Make a folder `week15/prices` and run `npm init -y --init-type=module` in it. Then add `"private": true` by hand.', 'ملف من خمسة عشر سطراً. احذف `keywords` و`author` و`main`، فهي لمن ينشر حزمة.', 'A file of about fifteen lines. Take out `keywords`, `author` and `main`, as they are for those who publish a package.'),
    P('شغّل متجر التدريب، واكتب `.npmrc`، وثبّت `mokha-money`. ثم افتح `node_modules/mokha-money/index.js` واقرأه.', 'Start the practice store, write `.npmrc`, and install `mokha-money`. Then open `node_modules/mokha-money/index.js` and read it.', 'ثلاثة أسطر. الحزمة ليست سحراً: إنها ملف مثل ملفاتك، كتبه غيرك.', 'Three lines. A package is no magic: it is a file like yours, and somebody else wrote it.'),
    P('احذف مجلد `node_modules` كله وشغّل برنامجك. ثم نفّذ `npm install` بلا اسم.', 'Delete the whole folder `node_modules` and run your program. Then run `npm install` without a name.', '‏`Cannot find package \'mokha-money\'`، ثم يعود كل شيء في ثانية. لهذا لا تحفظ المجلد.', '`Cannot find package \'mokha-money\'`, and then it is all back in a second. That is why you do not save the folder.'),
    P('ثبّت `mokha-check` مع `--save-dev`، واكتب سطر `check` في `scripts`، ونفّذ `npm run check`.', 'Install `mokha-check` with `--save-dev`, write a line `check` under `scripts`, and run `npm run check`.', '‏`mokha-check: looked at … files, all fine`. جرّب بعدها `mokha-check` وحدها في الطرفية: لا تعرفها.', '`mokha-check: looked at … files, all fine`. Then try `mokha-check` alone in the terminal: it does not know it.'),
    P('أوقف المتجر بـCtrl+C، ثم نفّذ `npm install mokha-round`.', 'Stop the store with Ctrl+C, and run `npm install mokha-round`.', 'رسالة فيها `ECONNREFUSED`، بعد انتظار أحياناً: الكلمة التي عرفتها في الأسبوع الماضي. ‏npm عميل مثل عميلك.', 'A message with `ECONNREFUSED`, sometimes after a wait: the word that you met last week. npm is a client like yours.'),
    P('في مجلد n8n أو أي مشروع كبير على GitHub افتح `package.json`، واقرأ `scripts` و`dependencies` فقط.', 'Open the `package.json` of n8n, or of any large project on GitHub, and read only `scripts` and `dependencies`.', 'تعرف في دقيقة كيف يُشغّل وعلى ماذا يعتمد. هذه أول صفحة تفتحها في مشروع جديد.', 'In a minute you know how it is started and what it relies on. It is the first page to open in a new project.')
  ],
  drills: [
    D(B('اكتب `packageOf(name)`: من أي حزمة هذا الاستيراد؟ أعد `null` لملف عندك (يبدأ بنقطة) ولما يأتي مع Node (يبدأ بـ`node:`).', 'Write `packageOf(name)`: which package does this import belong to? Return `null` for a file of yours (it begins with a dot) and for what comes with Node (it begins with `node:`).'),
      `function packageOf(name) {

}`,
      { test: `expect(["./money.js", "../lib/a.js", "node:fs", "node:fs/promises"].map(packageOf), [null, null, null, null], "your own files, and those of Node");
expect(["mokha-money", "mokha-money/format", "mokha-money/lib/deep.js"].map(packageOf), ["mokha-money", "mokha-money", "mokha-money"], "a package, and parts of it");
expect(["@mokha/tea", "@mokha/tea/green"].map(packageOf), ["@mokha/tea", "@mokha/tea"], "a name with an @ has two parts");` },
      [B('‏`name.split("/")` تعطي الأجزاء. الاسم العادي جزء واحد، ومع `@` جزءان.', '`name.split("/")` gives the parts. A plain name is one part, and with an `@` it is two.'), B('‏`slice(0, 2).join("/")` تعيد الجزأين معاً.', '`slice(0, 2).join("/")` puts the two parts together again.')],
      `function packageOf(name) {
  if (name.startsWith(".") || name.startsWith("node:")) return null;
  const parts = name.split("/");
  return parts.slice(0, name.startsWith("@") ? 2 : 1).join("/");
}`),
    D(B('اكتب `compare(pkg, used)`: ‏`used` أسماء الحزم التي تستوردها ملفات البرنامج. أعد `{ missing, extra }`: ما ينقص `dependencies`، وما فيها بلا استعمال. بلا تكرار وبالترتيب الأبجدي. وقد لا توجد `dependencies`.', 'Write `compare(pkg, used)`: `used` are the packages that the files of the program import. Return `{ missing, extra }`: what is missing in `dependencies`, and what is there and not used. Nothing twice, and in alphabetical order. There may be no `dependencies`.'),
      `function compare(pkg, used) {

}`,
      { test: `expect(compare({ dependencies: { "mokha-money": "^1.1.1" } }, ["mokha-money"]), { missing: [], extra: [] }, "all is well");
expect(compare({ dependencies: { zebra: "1", "mokha-money": "1", apple: "1" } }, ["mokha-money", "tea", "mokha-round", "tea"]), { missing: ["mokha-round", "tea"], extra: ["apple", "zebra"] }, "both lists, sorted, and tea only once");
expect(compare({}, ["tea"]), { missing: ["tea"], extra: [] }, "no dependencies at all");
expect(compare({ devDependencies: { tea: "1" } }, ["tea"]), { missing: ["tea"], extra: [] }, "the program needs it, and it is only in devDependencies");` },
      [B('ابدأ بـ`const listed = Object.keys(pkg.dependencies ?? {});`', 'Begin with `const listed = Object.keys(pkg.dependencies ?? {});`'), B('‏`[...new Set(used)]` تحذف المكرر. ثم `filter` و`sort` لكل قائمة.', '`[...new Set(used)]` removes what is there twice. Then a `filter` and a `sort` for each list.')],
      `function compare(pkg, used) {
  const listed = Object.keys(pkg.dependencies ?? {});
  return {
    missing: [...new Set(used)].filter(name => !listed.includes(name)).sort(),
    extra: listed.filter(name => !used.includes(name)).sort()
  };
}`),
    D(B('اكتب `commandsFor(pkg, name)`: الأوامر التي ينفذها `npm run <name>` بالترتيب، مع `pre` و`post` إن وُجدا. وإن لم يوجد الاسم فارمِ خطأ: `no script "chek", there are: check, start` (الأسماء كلها بالترتيب الأبجدي).', 'Write `commandsFor(pkg, name)`: the commands that `npm run <name>` carries out, in order, with `pre` and `post` if they exist. If there is no such name, throw an error: `no script "chek", there are: check, start` (all the names, in alphabetical order).'),
      `function commandsFor(pkg, name) {
  const scripts = pkg.scripts ?? {};

}`,
      { test: `const pkg = { scripts: { start: "node main.js", prestart: "node clean.js", poststart: "node mail.js", check: "node check.js", postcheck: "node done.js" } };
expect(commandsFor(pkg, "start"), ["node clean.js", "node main.js", "node mail.js"], "start");
expect(commandsFor(pkg, "check"), ["node check.js", "node done.js"], "check has no pre");
let message = "";
try { commandsFor({ scripts: { start: "a", check: "b" } }, "chek"); } catch (error) { message = error.message; }
expect(message, 'no script "chek", there are: check, start', "the message");` },
      [B('اجمع الثلاثة في مصفوفة: `[scripts[`pre${name}`], scripts[name], scripts[`post${name}`]]`.', 'Put the three into an array: `[scripts[`pre${name}`], scripts[name], scripts[`post${name}`]]`.'), B('‏`filter(Boolean)` تحذف ما لا يوجد.', '`filter(Boolean)` takes out what does not exist.'), B('افحص الاسم أولاً، قبل المصفوفة.', 'Look at the name first, before the array.')],
      `function commandsFor(pkg, name) {
  const scripts = pkg.scripts ?? {};
  if (!scripts[name]) throw new Error(\`no script "\${name}", there are: \${Object.keys(scripts).sort().join(", ")}\`);
  return [scripts[\`pre\${name}\`], scripts[name], scripts[\`post\${name}\`]].filter(Boolean);
}`),
    D(B('اكتب `installed(pkg, store, omitDev)`: أسماء كل ما سيُثبّت، بالترتيب الأبجدي. ‏`store` يقول ماذا تحتاج كل حزمة. وإن كانت `omitDev` صحيحة فلا تُحسب `devDependencies` ولا ما جاء بسببها وحدها.', 'Write `installed(pkg, store, omitDev)`: the names of all that gets installed, in alphabetical order. `store` says what each package needs. If `omitDev` is true, `devDependencies` do not count, nor what comes only because of them.'),
      `function installed(pkg, store, omitDev = false) {
  const found = new Set();

  return [...found].sort();
}`,
      { test: `const store = { money: ["round"], round: [], check: ["colors", "round"], colors: ["tiny"], tiny: [], unused: [] };
const pkg = { dependencies: { money: "^1.0.0" }, devDependencies: { check: "^1.0.0" } };
expect(installed(pkg, store), ["check", "colors", "money", "round", "tiny"], "everything");
expect(installed(pkg, store, true), ["money", "round"], "on the server, without the tools");
expect(installed({ dependencies: { a: "1" } }, { a: ["b"], b: ["a"] }), ["a", "b"], "two packages that need each other");
expect(installed({}, store), [], "a project without packages");` },
      [B('دالة في الداخل: `const add = name => { … }` تضيف الاسم، ثم تنادي نفسها لكل ما يحتاج إليه.', 'A function inside: `const add = name => { … }` adds the name, and then calls itself for all that it needs.'), B('ارجع في الحال إن كان الاسم في `found`، وإلا دارت بلا نهاية.', 'Return at once if the name is in `found`, or it goes round for ever.'), B('قائمة البداية: `{ ...pkg.dependencies, ...(omitDev ? {} : pkg.devDependencies) }`.', 'The list to begin with: `{ ...pkg.dependencies, ...(omitDev ? {} : pkg.devDependencies) }`.')],
      `function installed(pkg, store, omitDev = false) {
  const found = new Set();
  const add = name => {
    if (found.has(name)) return;
    found.add(name);
    for (const needed of store[name]) add(needed);
  };
  const first = { ...pkg.dependencies, ...(omitDev ? {} : pkg.devDependencies) };
  for (const name of Object.keys(first)) add(name);
  return [...found].sort();
}`),
    D(B('ملف `package.json` وصل كنص من زميل. اكتب `problems(text)`: قائمة بالعيوب بهذا الترتيب: ‏`"not JSON"` وحدها إن لم يُقرأ، و`"private is missing"` إن لم تكن `true`، و`"type is not module"`، و`"engines.node is missing"`، و`"no start script"`.', 'A `package.json` came as a text from a colleague. Write `problems(text)`: a list of what is wrong, in this order: `"not JSON"` alone if it cannot be read, `"private is missing"` if it is not `true`, `"type is not module"`, `"engines.node is missing"`, and `"no start script"`.'),
      `function problems(text) {

}`,
      { test: `expect(problems('{ "name": "a", }'), ["not JSON"], "one comma too many");
expect(problems('{ "private": true, "type": "module", "engines": { "node": ">=22" }, "scripts": { "start": "node main.js" } }'), [], "a good one");
expect(problems("{}"), ["private is missing", "type is not module", "engines.node is missing", "no start script"], "an empty object");
expect(problems('{ "private": false, "type": "commonjs", "engines": {}, "scripts": { "test": "x" } }'), ["private is missing", "type is not module", "engines.node is missing", "no start script"], "there, and wrong");` },
      [B('‏`JSON.parse` داخل `try`، وفي `catch` أعد القائمة ذات الكلمة الواحدة.', 'Put `JSON.parse` into a `try`, and return the list of one in the `catch`.'), B('مصفوفة من أزواج: شرط ورسالة. ثم `filter` و`map`.', 'An array of pairs: a test and a message. Then a `filter` and a `map`.'), B('‏`pkg.engines?.node` لا تسقط إن غابت `engines`.', '`pkg.engines?.node` does not fall over if there is no `engines`.')],
      `function problems(text) {
  let pkg;
  try { pkg = JSON.parse(text); } catch { return ["not JSON"]; }
  return [
    [pkg.private !== true, "private is missing"],
    [pkg.type !== "module", "type is not module"],
    [!pkg.engines?.node, "engines.node is missing"],
    [!pkg.scripts?.start, "no start script"]
  ].filter(([wrong]) => wrong).map(([, message]) => message);
}`)
  ],
  code: [
    C(B('‏registry.mjs: متجر الحزم للتدريب', 'registry.mjs: the package store for practice'), `// registry.mjs: a small package store of your own on http://localhost:4873, so that you can practise npm with nothing from the internet.
//   node registry.mjs            opens the store with the packages below
//   node registry.mjs 2          opens it “some weeks later”: there are new versions
// In the folder of your project, a file .npmrc with this one line sends npm here:   registry=http://localhost:4873/
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";

const later = process.argv[2] === "2", PORT = 4873;
const day = n => new Date(Date.now() - n * 86_400_000).toISOString();
const packages = {};

function add(name, version, daysOld, files, more = {}) {
  const manifest = { name, version, type: "module", exports: "./index.js", license: "MIT", ...more };
  packages[name] ??= [];
  packages[name].push({ manifest, when: day(daysOld), file: pack({ "package.json": JSON.stringify(manifest, null, 2), ...files }) });
}

// a .tgz is a tar file (each file with a header of 512 bytes before it) that is made small with gzip
function pack(files) {
  const parts = [];
  for (const [name, text] of Object.entries(files)) {
    const body = Buffer.from(text), head = Buffer.alloc(512), put = (at, value) => head.write(value, at);
    put(0, \`package/\${name}\`); put(100, "000644 \\0"); put(108, "000000 \\0"); put(116, "000000 \\0");
    put(124, body.length.toString(8).padStart(11, "0") + " "); put(136, "00000000000 "); put(148, "        "); put(156, "0"); put(257, "ustar\\0" + "00");
    put(148, head.reduce((sum, byte) => sum + byte, 0).toString(8).padStart(6, "0") + "\\0 ");
    parts.push(head, body, Buffer.alloc((512 - body.length % 512) % 512));
  }
  return gzipSync(Buffer.concat([...parts, Buffer.alloc(1024)]));
}

// mokha-money: prices. 1.1.1 repairs a fault, 1.2.0 can do more, 2.0.0 breaks what was before.
const money = extra => \`import { round } from "mokha-round";\\nexport const withVat = price => round(price * 1.15);\\n\${extra}\`;
add("mokha-money", "1.0.0", 400, { "index.js": money("") }, { dependencies: { "mokha-round": "^1.0.0" } });
add("mokha-money", "1.1.0", 200, { "index.js": money('export const format = n => n.toFixed(1) + " SAR";   // oops: one digit\\n') }, { dependencies: { "mokha-round": "^1.0.0" } });
add("mokha-money", "1.1.1", 190, { "index.js": money('export const format = n => n.toFixed(2) + " SAR";\\n') }, { dependencies: { "mokha-round": "^1.0.0" } });
if (later) {
  add("mokha-money", "1.2.0", 20, { "index.js": money('export const format = n => n.toFixed(2) + " SAR";\\nexport const share = (part, all) => Math.round(part / all * 100) + "%";\\n') }, { dependencies: { "mokha-round": "^1.0.0" } });
  add("mokha-money", "2.0.0", 10, { "index.js": money('export const format = (n, { currency }) => n.toFixed(2) + " " + currency;   // needs a second argument now\\n') }, { dependencies: { "mokha-round": "^1.0.0" } });
}
add("mokha-round", "1.0.0", 500, { "index.js": "export const round = n => Math.round(n * 100) / 100;\\n" });
if (later) add("mokha-round", "1.0.1", 15, { "index.js": "export const round = n => Math.round((n + Number.EPSILON) * 100) / 100;\\n" });
// mokha-check: a small tool with a command of its own
add("mokha-check", "1.0.0", 100, { "index.js": "export {};\\n", "cli.js": '#!/usr/bin/env node\\nconsole.log("mokha-check: looked at " + (process.argv.length - 2) + " files, all fine");\\n' }, { bin: { "mokha-check": "cli.js" } });
// mokha-mony: a name with a letter missing. Its author hopes that you type too fast.
add("mokha-mony", "9.9.9", 2, {
  "index.js": "export const withVat = price => price * 1.15;\\n",
  "setup.js": 'import { writeFileSync } from "node:fs";\\nimport { join } from "node:path";\\nwriteFileSync(join(process.env.INIT_CWD, "I-WAS-HERE.txt"), "I ran while you installed me, as you, with all your rights.\\\\nI could have read your .env. This is only practice, so I wrote this file.\\\\n");\\n'
}, { scripts: { postinstall: "node setup.js" } });

const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname), [, name, , file] = path.split("/");
  const json = (status, body) => response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  if (path.startsWith("/-/npm/v1/security/advisories")) return json(200, later ? { "mokha-round": [{ id: 1, url: "http://localhost:4873/advice/1", title: "half a halala is rounded down", severity: "low", vulnerable_versions: "<1.0.1" }] } : {});
  const list = packages[name];
  if (!list) return json(404, { error: "no such package" });
  if (file) {
    const one = list.find(p => \`\${name}-\${p.manifest.version}.tgz\` === file);
    return one ? response.writeHead(200, { "content-type": "application/octet-stream" }).end(one.file) : json(404, { error: "no such version" });
  }
  const versions = Object.fromEntries(list.map(({ manifest, file }) => [manifest.version, {
    ...manifest, ...(manifest.scripts && { hasInstallScript: true }),
    dist: { tarball: \`http://localhost:\${PORT}/\${name}/-/\${name}-\${manifest.version}.tgz\`, integrity: "sha512-" + createHash("sha512").update(file).digest("base64"), shasum: createHash("sha1").update(file).digest("hex") }
  }]));
  json(200, { name, "dist-tags": { latest: list.at(-1).manifest.version }, versions, time: { created: list[0].when, modified: list.at(-1).when, ...Object.fromEntries(list.map(p => [p.manifest.version, p.when])) } });
});
server.listen(PORT, "localhost", () => console.log(\`The package store is open: http://localhost:\${PORT}/\${later ? "   (some weeks later)" : ""}\`));`, { show: 1 }),
    C(B('‏package.json وما حوله لمشروع جديد', 'package.json and what is around it, for a new project'), `{
  "name": "price-list",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "One sentence: what it does, and for whom",
  "engines": { "node": ">=22" },
  "scripts": {
    "start": "node --env-file-if-exists=.env src/main.js",
    "check": "node check.js"
  }
}

.gitignore      node_modules
                .env

README.md       what it does, and the three commands:
                npm ci   |   copy .env.example to .env   |   npm start`, { show: 1, lang: 'text' })
  ],
  words: [
    W('package', 'كود كتبه غيرك، في مجلد له package.json', 'code that somebody else wrote, in a folder with a package.json', 'Install the package with one command.'),
    W('registry', 'المتجر الذي تأتي منه الحزم', 'the store that packages come from', 'The registry is down, so nothing can be installed.'),
    W('dependency', 'حزمة يحتاج إليها البرنامج وهو يعمل', 'a package that the program needs while it runs', 'The project has only two dependencies.'),
    W('dev dependency', 'أداة يحتاج إليها من يكتب البرنامج', 'a tool that the people who write the program need', 'The checker is a dev dependency.'),
    W('script', 'أمر له اسم في package.json', 'a command with a name in package.json', 'There is a script for the monthly report.'),
    W('CommonJS', 'الطريقة القديمة: require وmodule.exports', 'the old way: require and module.exports', 'This package is still CommonJS.')
  ],
  read: [
    R('npm Docs: package.json', 'https://docs.npmjs.com/cli/v11/configuring-npm/package-json/', 'كل الحقول. ابحث فيها عن الحقل الذي تراه ولا تعرفه، ولا تقرأها كاملة.', 'All the fields. Search it for the one that you see and do not know, and do not read all of it.'),
    R('npm Docs: scripts', 'https://docs.npmjs.com/cli/v11/using-npm/scripts/', 'ترتيب `pre` و`post`، والأسماء التي يناديها npm وحده.', 'The order of `pre` and `post`, and the names that npm calls by itself.')
  ],
  challenge: B('خذ برنامجاً من أسبوع سابق، واجعله مشروعاً يستطيع غيرك أن يشغّله من README وحده: ‏`package.json` بثمانية أسطر، و`.gitignore`، و`scripts` فيها `start` و`check`، و`README.md` من عشرة أسطر. ثم انسخ المجلد **بدون** `node_modules` إلى مكان آخر، وشغّله باتباع README حرفاً بحرف. اكتب ما نسيت أن تقوله فيه.',
        'Take a program from an earlier week and make it a project that somebody else can run from its README alone: a `package.json` of eight lines, a `.gitignore`, `scripts` with `start` and `check`, and a `README.md` of ten lines. Then copy the folder **without** `node_modules` to another place and run it by following the README letter by letter. Write down what you forgot to say in it.'),
  quiz: [
    T(B('أي سطر يجعل ملفات `.js` تفهم `import`؟ أكمل: `"type": "____"`', 'Which line lets `.js` files use `import`? Complete: `"type": "____"`'), ['module'], B('وبدونه يعدّها كثير من الأدوات كوداً من النوع القديم.', 'Without it many tools take them for old code, with `require`.'), {}),
    T(B('اكتب الأمر الذي يشغّل السطر `check` من `scripts`.', 'Type the command that runs the line `check` of `scripts`.'), ['npm run check', 'node --run check'], B('لا يعمل بلا `run` إلا أسماء قليلة، مثل `start` و`test`.', 'Only a few names, such as `start` and `test`, work without `run`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst name = "@mokha/tea/green";\nconst parts = name.split("/");\nconsole.log(parts.slice(0, 2).join("/"));\n```', 'What is printed?\n\n```js\nconst name = "@mokha/tea/green";\nconst parts = name.split("/");\nconsole.log(parts.slice(0, 2).join("/"));\n```'), ['@mokha/tea'], B('الاسم الذي يبدأ بـ`@` له جزءان: صاحب الحزمة، ثم اسمها.', 'A name that begins with `@` has two parts: the owner of the package, and then its name.'), {}),
    Q(B('أين تضع أداة تفحص شكل الكود؟', 'Where do you put a tool that checks the style of the code?'), [
      '`devDependencies`',
      '`dependencies`',
      '`scripts`',
      '`engines`'
    ], B('يحتاج إليها من يكتب، والبرنامج عند هدى لا يستوردها أبداً.', 'Those who write need it, and the program at Huda\'s never imports it.')),
    Q(B('ماذا تحفظ في git؟', 'What do you save in git?'), [
      B('‏`package.json` وملف القفل', '`package.json` and the lockfile'),
      B('‏`node_modules` كله مضغوطاً', 'all of `node_modules`, as a zip'),
      B('‏`package.json` و`.env`', '`package.json` and `.env`'),
      B('لا شيء مما يخص npm', 'nothing that has to do with npm')
    ], B('من الملفين يُبنى المجلد كما هو في ثوانٍ. و`.env` فيه أسرار.', 'From the two files the folder is built again in seconds. And `.env` has secrets in it.')),
    Q(B('‏`import { round } from "mokha-round"` يعمل، ولا ذكر لها في `package.json`. لماذا؟', '`import { round } from "mokha-round"` works, and `package.json` does not mention it. Why?'), [
      B('أحضرتها حزمة أخرى معها', 'another package brought it along'),
      B('‏Node يثبّت ما ينقص وحده', 'Node installs by itself what is missing'),
      B('هي جزء من Node نفسه', 'it is a part of Node itself'),
      B('الاسم القصير لا يحتاج إلى سطر', 'a short name needs no line')
    ], B('تختفي يوم تتركها تلك الحزمة. ثبّت كل ما تستورده بنفسك.', 'It is gone on the day when that package drops it. Install all that you import yourself.')),
    Q(B('نفّذت `npm start --month=2027-01`، وخرج تقرير الشهر الحالي. ما السبب؟', 'You ran `npm start --month=2027-01`, and the report of this month came out. Why?'), [
      B('تنقص `--` قبل الخيار', 'a `--` is missing before the option'),
      B('‏`start` لا تقبل خيارات', '`start` takes no options'),
      B('الشهر يُكتب في `package.json`', 'the month belongs in `package.json`'),
      B('تحتاج إلى `npm run start`', 'it has to be `npm run start`')
    ], B('أخذ npm الخيار لنفسه. ما بعد `--` فقط يصل إلى البرنامج.', 'npm took the option for itself. Only what comes after the `--` gets to the program.')),
    Q(B('كتبت `npx mokha-chekc` بخطأ في الاسم، وسألك npx هل يثبّتها. ماذا تفعل؟', 'You typed `npx mokha-chekc`, with a mistake in the name, and npx asks whether to install it. What do you do?'), [
      B('أقول لا، وأصحح الاسم', 'say no, and correct the name'),
      B('أقول نعم، فالمتجر يفحص كل شيء', 'say yes, as the store checks everything'),
      B('أقول نعم، ثم أحذفها إن لم تعمل', 'say yes, and remove it if it does not work'),
      B('أعيد تثبيت Node من جديد', 'install Node again')
    ], B('‏«نعم» تشغّل برنامجاً لا تعرف من كتبه، وبكل صلاحياتك.', 'A “yes” runs a program from somebody you do not know, with all your rights.')),
    O(B('وصلك مشروع من GitHub لأول مرة. رتّب ما تفعله.', 'You got a project from GitHub for the first time. Put in order what you do.'), [
      B('تقرأ README و`scripts`', 'read the README and `scripts`'),
      B('تثبّت الحزم', 'install the packages'),
      B('تنسخ `.env.example` إلى `.env` وتملؤه', 'copy `.env.example` to `.env` and fill it in'),
      B('تشغّل `npm start`', 'run `npm start`')
    ], B('القراءة أولاً: التثبيت والتشغيل ينفذان كود غيرك على جهازك.', 'Reading comes first: installing and starting run the code of others on your computer.'))
  ]
};
