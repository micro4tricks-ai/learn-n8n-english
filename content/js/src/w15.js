// JavaScript week 15 — modules, npm and tooling.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const J = { run: 'js' };
const S = { lang: 'js' };
const T = { lang: 'text' };
const N = files => (files ? { node: 1, files } : { node: 1 });
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => Array.isArray(x) ? B(x[0], x[1]) : x), a, why });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('الوحدات وnpm والأدوات', 'Modules, npm and tooling'),
  goal: B('تقسّم الكود إلى ملفات بـ import/export، وتستخدم npm استخداماً صحيحاً (الإصدارات، الـ lockfile، الـ scripts)، وتدير الإعدادات والأسرار بـ .env، وتعرف الأدوات الحديثة (Vite وأدوات Node المدمجة)، وتختار المكتبات بأمان.',
          'Split code into files with import/export, use npm properly (versions, the lockfile, scripts), manage settings and secrets with .env, know the modern tools (Vite and Node’s built-in tools), and choose packages safely.'),
  days: [
    { title: B('الوحدات: import وexport', 'Modules: import and export'),
      goal: B('تقسّم برنامجك إلى ملفات صغيرة واضحة.', 'Split your program into small, clear files.'),
      learn: [
        L(B('named وdefault', 'Named and default'),
          B('كل ملف **es module** له **module scope** خاص به: ما بداخله لا يظهر خارجه إلا إذا صدّرته بـ `export`. **named export** (`export function total`) تستورده بالاسم نفسه بين `{}`، و**default export** (`export default`) واحد فقط في الملف وتسمّيه كما تشاء. هذا المثال يعمل فعلاً بـ 3 ملفات:', 'Each **es module** file has its own **module scope**: nothing inside is visible outside unless you `export` it. A **named export** (`export function total`) is imported by the same name inside `{}`, and a **default export** (`export default`) is one per file and you name it as you like. This example really runs with 3 files:'),
          'import formatEGP, { total, VAT } from "./money.mjs";\nimport * as orders from "./orders.mjs";\n\nconst list = orders.sample();\nconsole.log("VAT rate", VAT);\nconsole.log("total", formatEGP(total(list)));\nconsole.log("with VAT", formatEGP(total(list) * (1 + VAT)));', N({
            'money.mjs': 'export const VAT = 0.14;\nexport function total(items) { return items.reduce((s, i) => s + i.price * i.qty, 0); }\nexport default function formatEGP(n) { return n.toFixed(2) + " EGP"; }\n',
            'orders.mjs': 'export function sample() { return [{ name: "Notebook", price: 45, qty: 2 }, { name: "Pen", price: 12.5, qty: 4 }]; }\n'
          })),
        L(B('ESM وCommonJS', 'ESM and CommonJS'),
          B('في Node نظامان: **commonjs** القديم (`require` و`module.exports`) و ESM الحديث (`import`/`export`). يعدّ Node الملف ESM إذا كان امتداده `.mjs` أو كان في الـ package.json ‏`"type": "module"`. للمشاريع الجديدة: ESM. وستقابل CommonJS في الكود القديم وفي Code node في n8n (`require` لمكتبات مسموحة).', 'Node has two systems: the old **commonjs** (`require` and `module.exports`) and modern ESM (`import`/`export`). Node treats a file as ESM if it ends in `.mjs` or package.json has `"type": "module"`. For new projects: ESM. You will meet CommonJS in old code and in the n8n Code node (`require` for allowed libraries).'),
          '// CommonJS (old style, .cjs or no "type": "module")\nconst { readFile } = require("node:fs/promises");\nmodule.exports = { total };\n\n// ES modules (new style, .mjs or "type": "module")\nimport { readFile } from "node:fs/promises";\nexport { total };', T),
        L(B('import ديناميكي', 'Dynamic import'),
          B('`import("./file.mjs")` يعيد Promise بالموديول — أي تحمّل الكود **وقت الحاجة**: مكتبة ثقيلة للـ PDF فقط حين يضغط المستخدم «تصدير»، أو plugin حسب الإعدادات. هذا هو **dynamic import**، وهو يقلل وقت فتح الصفحة.', '`import("./file.mjs")` returns a promise of the module — so you load code **when needed**: a heavy PDF library only when the user clicks «export», or a plugin chosen by settings. That is a **dynamic import**, and it cuts page start-up time.'),
          'const format = process.argv[2] ?? "csv";\nconst exporter = await import(`./exporters/${format}.mjs`);   // loaded only now\nconsole.log(exporter.run([{ id: 1, total: 90 }, { id: 2, total: 45.5 }]));', Object.assign(N({
            'exporters/csv.mjs': 'export const run = rows => ["id,total", ...rows.map(r => `${r.id},${r.total}`)].join("\\n");\n',
            'exporters/json.mjs': 'export const run = rows => JSON.stringify(rows);\n'
          }), { args: ['json'] }))
      ],
      practice: [
        B('قسّم مشروع الشهر الثالث إلى 3 موديولات.', 'Split the month 3 project into 3 modules.'),
        B('شغّل مثال dynamic import بـ csv وjson.', 'Run the dynamic import example with csv and json.'),
        B('حوّل ملف CommonJS قديماً إلى ESM.', 'Convert an old CommonJS file to ESM.'),
        B('جرّب استيراد اسم غير مصدَّر وانظر الخطأ.', 'Try importing a name that is not exported and read the error.')
      ],
      words: [
        W('es module', 'ملف JS بـ import/export', 'a JS file using import/export', 'Every file is an ES module.'),
        W('module scope', 'نطاق خاص بكل ملف', 'the private scope of each file', 'Variables stay in module scope.'),
        W('named export', 'تصدير باسم محدد', 'an export with a fixed name', 'Import the named export in braces.'),
        W('default export', 'التصدير الأساسي للملف', 'the main export of a file', 'A file has at most one default export.'),
        W('commonjs', 'نظام الموديولات القديم في Node', 'Node’s old module system', 'CommonJS uses require.'),
        W('dynamic import', 'تحميل موديول وقت التشغيل', 'loading a module at run time', 'Use a dynamic import for the PDF library.')
      ],
      read: [{ t: 'MDN: JavaScript modules', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules', what: B('اقرأ Exporting وImporting وDynamic module loading.', 'Read Exporting, Importing and Dynamic module loading.') }, { lib: 'javascript.info: Promises, async/await', what: B('اقرأ فصل Modules في الجزء الأول من الموقع.', 'Read the Modules chapter in part one of the site.') }],
      challenge: B('أنشئ مشروع Node صغيراً بـ 4 موديولات (data، money، report، main) و export/import واضح، و exporter يُحمَّل ديناميكياً حسب argument.', 'Build a small Node project with 4 modules (data, money, report, main) with clear export/import, and an exporter loaded dynamically from an argument.'),
      quiz: [
        Q(B('عدد الـ default export في الملف:', 'Default exports per file:'), [['واحد على الأكثر', 'at most one'], ['أي عدد', 'any number'], ['يجب وجود اثنين', 'exactly two']], 0, B('والـ named بلا حدود.', 'Named ones are unlimited.')),
        Q(B('Node يعتبر .js ملف ESM لو:', 'Node treats .js as ESM when:'), ['"type": "module"', '"main": "index.js"', B('دائماً', 'always')], 0, B('في package.json.', 'In package.json.')),
        Q(B('import("./x.mjs") بيرجّع:', 'import("./x.mjs") returns:'), ['Promise', 'string', 'undefined'], 0, B('ديناميكي.', 'Dynamic.'))
      ] },

    { title: B('npm وpackage.json', 'npm and package.json'),
      goal: B('تضيف مكتبات وتتحكم في إصداراتها.', 'Add packages and control their versions.'),
      learn: [
        L(B('package.json', 'package.json'),
          B('`npm init -y` ينشئ **package.json**: اسم المشروع، والـ scripts، والمكتبات. **dependency** = تحتاجها وقت التشغيل (`npm i luxon`)، و**devdependency** = للتطوير فقط (`npm i -D vitest`). تُنزَّل المكتبات في **node_modules** — الذي **لا يوضع في Git** أبداً.', '`npm init -y` creates **package.json**: the project name, scripts and packages. A **dependency** is needed at run time (`npm i luxon`), a **devdependency** only for development (`npm i -D vitest`). Packages land in **node_modules** — which **never goes into Git**.'),
          '{\n  "name": "orders-bot",\n  "type": "module",\n  "scripts": {\n    "start": "node src/main.mjs",\n    "dev": "node --watch src/main.mjs",\n    "test": "node --test"\n  },\n  "dependencies": { "luxon": "^3.5.0" },\n  "devDependencies": { "vitest": "^3.2.0" }\n}', T),
        L(B('semver: ^ و~', 'semver: ^ and ~'),
          B('**semver** = MAJOR.MINOR.PATCH: الـ PATCH إصلاحات، والـ MINOR مميزات جديدة متوافقة، والـ MAJOR يمكن أن يكسر كودك. **caret range** `^3.5.0` = أي 3.x.x ≥ 3.5.0؛ **tilde range** `~3.5.0` = 3.5.x فقط. هذا الكود يحسب بنفسه:', '**semver** = MAJOR.MINOR.PATCH: PATCH is fixes, MINOR adds compatible features, and MAJOR may break your code. A **caret range** `^3.5.0` = any 3.x.x ≥ 3.5.0; a **tilde range** `~3.5.0` = only 3.5.x. This code works it out itself:'),
          'const parse = v => v.split(".").map(Number);\nconst gte = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];\nfunction satisfies(version, range) {\n  const v = parse(version), base = parse(range.slice(1));\n  if (gte(v, base) < 0) return false;\n  if (range[0] === "^") return v[0] === base[0];\n  if (range[0] === "~") return v[0] === base[0] && v[1] === base[1];\n  return gte(v, base) === 0;\n}\nfor (const v of ["3.5.0", "3.5.9", "3.9.1", "4.0.0", "3.4.9"])\n  console.log(v.padEnd(6), "^3.5.0:", satisfies(v, "^3.5.0"), " ~3.5.0:", satisfies(v, "~3.5.0"));', N()),
        L(B('الـ lockfile وnpm ci', 'The lockfile and npm ci'),
          B('`^3.5.0` يمكن أن يحضر 3.5.0 اليوم و3.9.1 غداً. **package-lock.json** يسجّل الإصدار **بالضبط** لكل مكتبة (وكل مكتباتها: **transitive dependency**). احفظه في Git، وعلى الخادم وفي CI استخدم **npm ci**: يثبّت ما في الـ lockfile بالضبط ويفشل إذا لم يتطابق مع package.json.', '`^3.5.0` may install 3.5.0 today and 3.9.1 tomorrow. **package-lock.json** records the **exact** version of every package (and all of theirs: each **transitive dependency**). Commit it, and on servers and in CI use **npm ci**: it installs exactly what the lockfile says and fails if it does not match package.json.'),
          'npm i luxon            # add a dependency (updates package.json + package-lock.json)\nnpm i -D vitest        # add a dev dependency\nnpm ci                 # clean, exact install from the lockfile (CI, servers)\nnpm outdated           # what has newer versions\nnpm update             # update within the allowed ranges\nnpm ls luxon           # who depends on what', T)
      ],
      practice: [
        B('أنشئ مشروعاً جديداً بـ npm init -y وأضف "type": "module".', 'Create a project with npm init -y and add "type": "module".'),
        B('ثبّت luxon واستخدمه لتنسيق تاريخ.', 'Install luxon and use it to format a date.'),
        B('شغّل مثال semver وضيف حالة ~.', 'Run the semver example and add a ~ case.'),
        B('احذف node_modules وثبّت بـ npm ci.', 'Delete node_modules and reinstall with npm ci.')
      ],
      words: [
        W('npm', 'مدير حزم Node', 'Node’s package manager', 'Install it with npm.'),
        W('dependency', 'مكتبة يحتاجها البرنامج', 'a package the program needs', 'luxon is a dependency.'),
        W('devdependency', 'مكتبة للتطوير فقط', 'a package needed only for development', 'vitest is a devDependency.'),
        W('node_modules', 'مجلد المكتبات المثبتة', 'the folder of installed packages', 'Never commit node_modules.'),
        W('semver', 'نظام أرقام الإصدارات', 'the version numbering scheme', 'A semver major bump may break you.'),
        W('caret range', 'نطاق ^ يسمح بالـ minor والـ patch', 'a ^ range allowing minor and patch updates', 'A caret range accepts 3.9.0.'),
        W('tilde range', 'نطاق ~ يسمح بالـ patch فقط', 'a ~ range allowing patch updates only', 'Use a tilde range for risky packages.'),
        W('package-lock.json', 'ملف يثبّت الإصدارات بالضبط', 'a file pinning exact versions', 'Commit package-lock.json.'),
        W('transitive dependency', 'مكتبة تأتي مع مكتبة أخرى', 'a package pulled in by another package', 'The bug was in a transitive dependency.'),
        W('npm ci', 'تثبيت مطابق للـ lockfile', 'an install matching the lockfile exactly', 'CI runs npm ci.')
      ],
      read: [{ lib: 'npm Docs', what: B('اقرأ About semantic versioning وpackage-lock.json.', 'Read About semantic versioning and package-lock.json.') }, { t: 'npm semver calculator', url: 'https://semver.npmjs.com/', what: B('جرّب نطاقات على مكتبة حقيقية.', 'Try ranges on a real package.') }],
      challenge: B('أنشئ مشروعاً بـ luxon و dependency آخر، وارفعه على GitHub دون node_modules (بـ .gitignore)، واستنسخه في مجلد آخر وشغّله بـ npm ci.', 'Make a project with luxon and one more dependency, push it to GitHub without node_modules (via .gitignore), clone it into another folder and run it with npm ci.'),
      quiz: [
        Q(B('^3.5.0 يقبل 4.0.0؟', 'Does ^3.5.0 accept 4.0.0?'), [['لا', 'no'], ['نعم', 'yes'], ['أحيانًا', 'sometimes']], 0, B('نفس الـ major.', 'Same major.')),
        Q(B('مكان node_modules:', 'Where node_modules goes:'), [['.gitignore', '.gitignore'], ['Git', 'Git'], ['README', 'README']], 0, B('يُنشأ من الـ lockfile.', 'Rebuilt from the lockfile.')),
        Q(B('على الخادم:', 'On the server:'), ['npm ci', 'npm update', 'npm i latest'], 0, B('مطابق.', 'Exact.'))
      ] },

    { title: B('الـ scripts والإعدادات وملف .env', 'Scripts, settings and .env'),
      goal: B('تشغّل مشروعك بأوامر ثابتة وتفصل الإعدادات عن الكود.', 'Run your project with fixed commands and keep settings out of the code.'),
      learn: [
        L(B('npm scripts وnpx', 'npm scripts and npx'),
          B('**npm script** في package.json = أمر له اسم: `npm start`، `npm run dev`، `npm test`. كل الفريق (و CI) يشغّل بالطريقة نفسها. و**npx** يشغّل أداة دون أن تثبتها عالمياً (`npx prettier --check .`)، ويستخدم النسخة المحلية إذا كانت موجودة.', 'An **npm script** in package.json = a named command: `npm start`, `npm run dev`, `npm test`. The whole team (and CI) runs things the same way. **npx** runs a tool without a global install (`npx prettier --check .`), using the local copy if there is one.'),
          'npm start                 # → node src/main.mjs\nnpm run dev               # → node --watch src/main.mjs (restarts on save)\nnpm test                  # → node --test\nnpm run report -- --month 2026-09   # pass arguments after --\nnpx prettier --check .    # a tool without a global install', T),
        L(B('متغيرات البيئة وملف .env', 'Environment variables and .env'),
          B('الإعدادات التي تتغير بين جهازك والخادم (روابط، توكنات) مكانها **environment variable** لا الكود. على جهازك تضعها في **.env file** (في .gitignore!)، و Node 24 يقرؤه وحده بـ `process.loadEnvFile()` أو `node --env-file=.env`. وفي الريبو ضع `.env.example` دون قيم حقيقية.', 'Settings that differ between your machine and the server (URLs, tokens) belong in an **environment variable**, not the code. On your machine you put them in a **.env file** (in .gitignore!), and Node 24 reads it itself with `process.loadEnvFile()` or `node --env-file=.env`. In the repo keep a `.env.example` with no real values.'),
          'process.loadEnvFile(".env");                 // Node 21.7+; no package needed\nconst config = {\n  shop: process.env.SHOP_NAME ?? "My shop",\n  webhook: required("N8N_WEBHOOK_URL"),\n  limit: Number(process.env.PAGE_LIMIT ?? 50),\n};\nfunction required(name) {\n  const v = process.env[name];\n  if (!v) throw new Error(`Missing ${name} in the environment`);\n  return v;\n}\nconsole.log(config.shop, "·", new URL(config.webhook).host, "· limit", config.limit);\nconsole.log("token present:", Boolean(process.env.CRM_TOKEN), "(never print the token itself)");', N({ '.env': 'SHOP_NAME=Demo Shop\nN8N_WEBHOOK_URL=https://n8n.example.com/webhook/orders\nCRM_TOKEN=demo-value-not-a-real-token\n' })),
        L(B('إعدادات بتفشل بدري', 'Settings that fail early'),
          B('اقرأ كل الإعدادات **مرة واحدة عند بدء التشغيل** في موديول `config.mjs`، وتحقق منها، وأغلق البرنامج برسالة واضحة إذا كان شيء ناقصاً. هذا أفضل بكثير من أن يقع بعد ساعة في منتصف العمل. ويستورد باقي الكود `config` بدلاً من أن يقرأ `process.env` في كل مكان.', 'Read every setting **once at start-up** in a `config.mjs` module, check them, and stop with a clear message if something is missing. Far better than crashing an hour later mid-job. The rest of the code imports `config` instead of reading `process.env` everywhere.'),
          'import { config } from "./config.mjs";\nconsole.log("starting with", config.mode);', Object.assign(N({ 'config.mjs': 'const missing = ["N8N_WEBHOOK_URL", "CRM_TOKEN"].filter(k => !process.env[k]);\nif (missing.length) {\n  console.error("Missing settings: " + missing.join(", ") + " — copy .env.example to .env");\n  process.exit(1);\n}\nexport const config = { mode: process.env.NODE_ENV ?? "development" };\n' }), { err: 1 }))
      ],
      practice: [
        B('أضف scripts لـ start و dev و test لمشروعك.', 'Add start, dev and test scripts to your project.'),
        B('أنشئ .env و.env.example وضع .env في .gitignore.', 'Create .env and .env.example and put .env in .gitignore.'),
        B('أنشئ config.mjs يفشل برسالة واضحة.', 'Write a config.mjs that fails with a clear message.'),
        B('شغّل أداة بـ npx دون تثبيت.', 'Run a tool with npx without installing it.')
      ],
      words: [
        W('npm script', 'أمر باسم في package.json', 'a named command in package.json', 'Run the npm script with npm run dev.'),
        W('npx', 'تشغيل أداة npm دون تثبيت عام', 'running an npm tool without a global install', 'npx eslint checks the code.'),
        W('environment variable', 'إعداد يأتي من البيئة لا من الكود', 'a setting coming from the environment, not the code', 'Read the token from an environment variable.'),
        W('.env file', 'ملف متغيرات البيئة المحلي', 'the local file of environment variables', 'Keep the .env file out of Git.'),
        W('loadenvfile', 'دالة Node لقراءة ملف .env', 'Node’s function for reading a .env file', 'process.loadEnvFile() needs no package.'),
        W('watch mode', 'إعادة التشغيل تلقائياً عند الحفظ', 'restarting automatically on save', 'node --watch is watch mode.')
      ],
      read: [{ t: 'Node.js: process.loadEnvFile()', url: 'https://nodejs.org/api/process.html#processloadenvfilepath', what: B('اقرأ الوصف.', 'Read the description.') }, { lib: 'npm Docs', what: B('اقرأ scripts.', 'Read scripts.') }],
      challenge: B('حوّل سكربت أتمتة قديماً: كل الروابط والتوكنات إلى .env، و config.mjs يتحقق، و .env.example، و scripts لـ start و dev — وتأكد من عدم وجود أي سر في Git.', 'Convert an old automation script: every URL and token into .env, a validating config.mjs, a .env.example, and start and dev scripts — and make sure no secret is in Git.'),
      quiz: [
        Q(B('توكن الـ CRM مكانه:', 'The CRM token belongs in:'), ['.env', B('الكود', 'the code'), 'README'], 0, B('وليس في Git.', 'And not in Git.')),
        Q(B('.env.example فيه:', '.env.example contains:'), [['أسماء دون قيم حقيقية', 'names without real values'], ['التوكنات الحقيقية', 'the real tokens'], ['الكود', 'the code']], 0, B('للتوثيق.', 'Documentation.')),
        Q(B('سكربت يقع بعد ساعة بسبب إعداد ناقص:', 'A script crashing after an hour on a missing setting:'), [['تحقق عند بدء التشغيل', 'check at start-up'], ['عادي', 'is fine'], ['زد المهلة', 'raise the timeout']], 0, B('fail early.', 'Fail early.'))
      ] },

    { title: B('أدوات الواجهة: Vite والموديولات في المتصفح', 'Front-end tools: Vite and browser modules'),
      goal: B('تعرف متى تحتاج bundler وكيف تعمل من دونه.', 'Know when you need a bundler and how to work without one.'),
      learn: [
        L(B('موديولات في المتصفح', 'Modules in the browser'),
          B('`<script type="module" src="app.js">` = **module script**: يستطيع أن ينفّذ import لملفات أخرى، ويتأجل حتى تكتمل الصفحة، ويعمل في strict mode. ومع **import map** تستطيع تسمية المكتبات (`import { DateTime } from "luxon"`) وتوجيهها إلى رابط CDN — دون أي أدوات.', '`<script type="module" src="app.js">` = a **module script**: it can import other files, is deferred until the page loads, and runs in strict mode. With an **import map** you can name packages (`import { DateTime } from "luxon"`) and point them to a CDN URL — with no tools at all.'),
          '<script type="importmap">\n{ "imports": { "luxon": "https://cdn.jsdelivr.net/npm/luxon@3/+esm" } }\n</script>\n<script type="module">\n  import { DateTime } from "luxon";\n  document.body.textContent = DateTime.now().setLocale("ar-EG").toFormat("cccc d LLLL");\n</script>', { run: 'html' }),
        L(B('Vite', 'Vite'),
          B('للمشاريع الأكبر: **vite** يمنحك **dev server** يحدّث الصفحة فوراً عند الحفظ (**hot reload**)، و`npm run build` ينفّذ **build step**: يجمّع الملفات (**bundler**)، ويزيل الكود غير المستخدم (**tree shaking**)، ويصغّر (**minify**)، ويُخرج **source map** حتى تظهر الأخطاء في كودك الأصلي.', 'For bigger projects: **vite** gives you a **dev server** that updates the page instantly on save (**hot reload**), and `npm run build` performs a **build step**: it combines files (a **bundler**), removes unused code (**tree shaking**), shrinks it (**minify**), and emits a **source map** so errors point at your original code.'),
          'npm create vite@latest orders-ui -- --template vanilla\ncd orders-ui && npm i\nnpm run dev       # http://localhost:5173 with hot reload\nnpm run build     # → dist/ (bundled, tree-shaken, minified, with source maps)\nnpm run preview   # serve dist/ locally before deploying', T),
        L(B('هل تحتاج إلى أدوات أم لا؟', 'Do you need tools or not?'),
          B('صفحة أداة صغيرة أو landing page: HTML و module scripts تكفي (مثل هذا الموقع نفسه!). تحتاج إلى Vite حين: تكون لديك ملفات كثيرة ومكتبات npm كثيرة، أو TypeScript أو React، أو تحتاج أصغر حجم ممكن. القاعدة: ابدأ بسيطاً وأضف الأداة حين يظهر الألم.', 'A small tool page or a landing page: HTML and module scripts are enough (like this very site!). You need Vite when: many files and many npm packages, TypeScript or React, or the smallest possible size. The rule: start simple and add the tool when the pain appears.'),
          'tiny tool / landing page   → plain HTML + <script type="module">\nmany modules + npm packages → Vite (vanilla)\nTypeScript / React          → Vite with the matching template\nNode scripts                → no bundler: node runs ESM directly', T)
      ],
      practice: [
        B('أنشئ صفحة بـ import map و luxon من CDN.', 'Build a page with an import map and luxon from a CDN.'),
        B('أنشئ مشروع Vite vanilla وشغّل dev و build.', 'Create a vanilla Vite project and run dev and build.'),
        B('افتح dist وانظر حجم الملفات قبل وبعد.', 'Open dist and compare file sizes before and after.'),
        B('أحدث خطأً وانظر أين يوصلك الـ source map.', 'Cause an error and see where the source map takes you.')
      ],
      words: [
        W('module script', 'سكربت بـ type="module"', 'a script with type="module"', 'A module script is deferred.'),
        W('import map', 'خريطة أسماء مكتبات لروابط', 'a map from package names to URLs', 'The import map points luxon to a CDN.'),
        W('vite', 'أداة تطوير وبناء للواجهات', 'a dev and build tool for front-ends', 'Vite starts in under a second.'),
        W('dev server', 'سيرفر محلي للتطوير', 'a local server for development', 'The dev server reloads on save.'),
        W('hot reload', 'تحديث الصفحة فوراً عند الحفظ', 'updating the page instantly on save', 'Hot reload keeps the form state.'),
        W('build step', 'تجهيز الكود للنشر', 'preparing code for deployment', 'The build step outputs dist/.'),
        W('bundler', 'أداة تجمع الملفات في ملفات قليلة', 'a tool combining files into a few', 'The bundler resolves every import.'),
        W('tree shaking', 'إزالة الكود غير المستخدم', 'removing unused code', 'Tree shaking dropped 40 KB.'),
        W('minify', 'تصغير الكود بإزالة المسافات والأسماء الطويلة', 'shrinking code by removing spaces and long names', 'Minify the bundle for production.'),
        W('source map', 'ملف يربط الكود المصغّر بالأصلي', 'a file linking minified code to the original', 'The source map shows the real line.')
      ],
      read: [{ t: 'Vite: Getting Started', url: 'https://vite.dev/guide/', what: B('اقرأ Scaffolding Your First Vite Project.', 'Read Scaffolding Your First Vite Project.') }, { t: 'MDN: <script type="importmap">', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap', what: B('اقرأ الأمثلة.', 'Read the examples.') }],
      challenge: B('أنشئ الأداة الصغيرة نفسها (عدّاد طلبات يقرأ من API) مرتين: مرة بـ HTML و module scripts فقط، ومرة بـ Vite — وقارن الحجم وسهولة التطوير واكتب رأيك.', 'Build the same small tool (an order counter fetching from an API) twice: once with plain HTML and module scripts, once with Vite — compare size and ease of development and write your verdict.'),
      quiz: [
        Q(B('type="module" يجعل السكربت:', 'type="module" makes a script:'), [['يستطيع أن ينفّذ import ومؤجَّل', 'able to import, and deferred'], ['أبطأ', 'slower'], ['قديم', 'legacy']], 0, B('و strict أيضاً.', 'Strict too.')),
        Q(B('tree shaking:', 'Tree shaking:'), [['يزيل الكود غير المستخدم', 'removes unused code'], ['يزرع شجراً', 'plants trees'], ['يعيد الترتيب', 'reorders code']], 0, B('حجم أقل.', 'Smaller size.')),
        Q(B('صفحة أداة صغيرة:', 'A tiny tool page:'), [['HTML و modules تكفي', 'HTML and modules are enough'], ['يجب React', 'needs React'], ['يجب Vite', 'needs Vite']], 0, B('ابدأ بسيطاً.', 'Start simple.'))
      ] },

    { title: B('اختيار المكتبات بأمان', 'Choosing packages safely'),
      goal: B('تقلل المكتبات وتختار الآمن منها وتراقب الثغرات.', 'Use fewer packages, pick safe ones and watch for vulnerabilities.'),
      learn: [
        L(B('المدمج أولاً', 'Built-ins first'),
          B('كل مكتبة = كود غريب يعمل بصلاحياتك. في Node الحديث أشياء كثيرة كانت تحتاج إلى مكتبات: fetch، `crypto.randomUUID`، `structuredClone`، `util.parseArgs`، `node:test`، `fs.glob`، `.env`. اسأل أولاً: هل يوجد **built-in module** ينفّذها؟', 'Every package = foreign code running with your permissions. Modern Node has many things that used to need packages: fetch, `crypto.randomUUID`, `structuredClone`, `util.parseArgs`, `node:test`, `fs.glob`, `.env`. Ask first: is there a **built-in module** for it?'),
          'import { randomUUID, createHash } from "node:crypto";\nimport { parseArgs, styleText } from "node:util";\n\nconst { values } = parseArgs({ args: ["--month", "2026-09", "--dry"], options: { month: { type: "string" }, dry: { type: "boolean" } } });\nconst order = { id: randomUUID(), month: values.month, items: [{ sku: "A1", qty: 2 }] };\nconst copy = structuredClone(order);\ncopy.items[0].qty = 99;\nconsole.log(values, order.items[0].qty, copy.items[0].qty);\nconsole.log("sha256:", createHash("sha256").update(JSON.stringify(order.items)).digest("hex").slice(0, 16));\nconsole.log(styleText("green", "no packages were installed for this"));', N()),
        L(B('سلسلة التوريد', 'The supply chain'),
          B('هجمات **supply chain**: يسيطر أحدهم على مكتبة شائعة أو ينشر مكتبة باسم يشبه اسمها (`expresss`) ويضع فيها كوداً يسرق التوكنات. احمِ نفسك: اكتب الاسم بالضبط، وافحص قبل أن تضيف، وثبّت بالـ **lockfile**، وشغّل **npm audit** بانتظام، وفكّر في `npm ci --ignore-scripts` في CI.', '**supply chain** attacks: someone takes over a popular package or publishes one with a look-alike name (`expresss`) containing code that steals tokens. Protect yourself: type the name exactly, check before adding, pin with the **lockfile**, run **npm audit** regularly, and consider `npm ci --ignore-scripts` in CI.'),
          'npm audit                  # known vulnerabilities in your dependency tree\nnpm audit fix              # apply compatible fixes\nnpm view express versions --json | tail -3   # what exists\nnpm view left-pad deprecated                 # is it deprecated?\nnpm ls --all | wc -l       # how big is the tree really?', T),
        L(B('تقييم مكتبة', 'Evaluating a package'),
          B('قبل `npm i`: متى صدر آخر إصدار؟ هل تجري صيانتها؟ كم **dependency** تحتها؟ هل يسمح الـ **license** (MIT، Apache)؟ هل هي **deprecated**؟ هل الوثائق جيدة؟ ما حجمها؟ مكتبة صغيرة تنفّذ شيئاً تستطيع كتابته في 10 سطور — اكتبه أنت.', 'Before `npm i`: when was the last release? Is it maintained? How many dependencies does it pull in? Does the **license** allow it (MIT, Apache)? Is it **deprecated**? Are the docs good? How big is it? A tiny package doing something you could write in 10 lines — write it yourself.'),
          '✓ last publish < 1 year · active issues answered\n✓ few dependencies · small install size\n✓ license MIT / Apache-2.0 / BSD\n✓ typed (TypeScript types) · good docs · many dependents\n✗ deprecated · 1 maintainer gone for years · name one letter off a famous package', T)
      ],
      practice: [
        B('شغّل مثال المدمجات وأضف fs.glob.', 'Run the built-ins example and add fs.glob.'),
        B('شغّل npm audit على مشروع لديك.', 'Run npm audit on one of your projects.'),
        B('قيّم مكتبتين بالقائمة واكتب قرارك.', 'Evaluate two packages with the checklist and write your decision.'),
        B('أزل مكتبة واحدة تستطيع استبدالها بمدمج.', 'Remove one package you can replace with a built-in.')
      ],
      words: [
        W('built-in module', 'موديول يأتي مع Node', 'a module that ships with Node', 'node:crypto is a built-in module.'),
        W('supply chain', 'كل الكود الخارجي الذي تعتمد عليه', 'all the outside code you depend on', 'Lockfiles protect the supply chain.'),
        W('lockfile', 'ملف تثبيت الإصدارات', 'the file that pins versions', 'Commit the lockfile.'),
        W('npm audit', 'فحص الثغرات المعروفة في المكتبات', 'checking packages for known vulnerabilities', 'npm audit found 2 high issues.'),
        W('license', 'رخصة استخدام الكود', 'the terms for using the code', 'Check the license before adding.'),
        W('deprecated', 'متوقف وغير موصى به', 'retired and no longer recommended', 'That package is deprecated.'),
        W('registry', 'المخزن الذي ينزّل منه npm', 'the store npm downloads from', 'The npm registry hosts the package.')
      ],
      read: [{ lib: 'npm audit', what: B('اقرأ الوصف والأمثلة.', 'Read the description and examples.') }, { t: 'OWASP: NPM Security Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html', what: B('اقرأ أول 6 نقاط.', 'Read the first 6 points.') }],
      challenge: B('أنشئ «تقرير صحة» لمشروع Node لديك: عدد المكتبات المباشرة وغير المباشرة، ونتيجة npm audit، والمكتبات القديمة (npm outdated)، ومكتبة أو اثنتين يمكن حذفهما لصالح المدمج — ونفّذ الإزالة.', 'Write a «health report» for one of your Node projects: direct and indirect package counts, npm audit results, outdated packages (npm outdated), and one or two packages that could go in favour of built-ins — then remove them.'),
      quiz: [
        Q(B('UUID في Node:', 'A UUID in Node:'), ['crypto.randomUUID()', B('يجب مكتبة uuid', 'the uuid package is required'), 'Math.random()'], 0, B('مدمج.', 'Built in.')),
        Q(B('expresss بـ 3 s:', 'expresss with 3 s:'), [['اسم مشبوه', 'a suspicious look-alike'], ['نسخة أحدث', 'a newer version'], ['عادي', 'normal']], 0, B('typosquatting.', 'Typosquatting.')),
        Q(B('npm audit يكشف:', 'npm audit finds:'), [['ثغرات معروفة', 'known vulnerabilities'], ['أخطاء كودك', 'bugs in your code'], ['البطء', 'slowness']], 0, B('في المكتبات.', 'In packages.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('مشروع Node منظم وجاهز للفريق.', 'A tidy Node project ready for a team.'),
      review: [
        B('ESM: named و default و import ديناميكي، و CommonJS في الكود القديم.', 'ESM: named, default and dynamic imports, and CommonJS in old code.'),
        B('package.json والـ dependencies والـ semver والـ lockfile وnpm ci.', 'package.json, dependencies, semver, the lockfile and npm ci.'),
        B('npm scripts و npx و .env و config يفشل مبكراً.', 'npm scripts, npx, .env and a config that fails early.'),
        B('module scripts و import maps، و Vite حين تحتاج إليه.', 'Module scripts and import maps, and Vite when you need it.'),
        B('المدمج أولاً، وأمان سلسلة التوريد، وتقييم المكتبات.', 'Built-ins first, supply-chain safety and evaluating packages.')
      ],
      project: B('ابنِ قالب «مشروع أتمتة Node» تستخدمه في كل ما يأتي: `"type": "module"`، ومجلد src بموديولات (config، api-client من أسبوع 14، jobs، main)، و .env و.env.example، و scripts لـ start و dev و test، و .gitignore، و README يشرح التشغيل في 3 أوامر، ومكتبة خارجية واحدة على الأكثر — وارفعه على GitHub كـ template repository.', 'Build a «Node automation project» template for everything ahead: `"type": "module"`, a src folder with modules (config, the api-client from week 14, jobs, main), .env and .env.example, start, dev and test scripts, a .gitignore, a README explaining how to run it in 3 commands, and at most one outside package — and push it to GitHub as a template repository.'),
      test: [
        Q(B('import formatEGP from "./money.mjs" يستورد:', 'import formatEGP from "./money.mjs" imports:'), ['the default export', 'a named export', 'everything'], 0, B('اسمه من عندك.', 'You choose its name.')),
        Q(B('import * as orders:', 'import * as orders:'), [['كل الـ exports في كائن', 'every export in one object'], ['الـ default فقط', 'only the default'], ['خطأ', 'an error']], 0, B('namespace.', 'A namespace.')),
        Q(B('require موجود في:', 'require belongs to:'), ['CommonJS', 'ESM', 'CSS'], 0, B('القديم.', 'The old system.')),
        Q(B('vitest نوعها:', 'vitest is a:'), ['devDependency', 'dependency', 'built-in'], 0, B('للتطوير.', 'For development.')),
        Q(B('~3.5.0 يقبل 3.6.0؟', 'Does ~3.5.0 accept 3.6.0?'), [['لا', 'no'], ['نعم', 'yes'], ['أحيانًا', 'sometimes']], 0, B('الـ patch فقط.', 'Patch only.')),
        Q(B('package-lock.json:', 'package-lock.json:'), [['يُحفظ في Git', 'is committed'], ['يُمسح', 'is deleted'], ['سري', 'is secret']], 0, B('الإصدارات نفسها للجميع.', 'Same versions for all.')),
        Q(B('.env:', '.env:'), [['في .gitignore', 'in .gitignore'], ['في Git', 'in Git'], ['في الصفحة', 'in the page']], 0, B('أسرار.', 'Secrets.')),
        Q(B('قراءة .env دون مكتبة:', 'Reading .env without a package:'), ['process.loadEnvFile()', 'require("env")', 'fs.env()'], 0, B('Node 21.7+.', 'Node 21.7+.')),
        Q(B('import map ينفّذ:', 'An import map:'), [['يربط اسم مكتبة برابط', 'maps a package name to a URL'], ['يضغط الصور', 'compresses images'], ['يرسم خريطة', 'draws a map']], 0, B('دون أدوات.', 'No tools needed.')),
        Q(B('source map يفيد في:', 'A source map helps with:'), [['الأخطاء بأرقام سطور حقيقية', 'errors with real line numbers'], ['السرعة', 'speed'], ['الـ SEO', 'SEO']], 0, B('debugging.', 'Debugging.')),
        Q(B('مكتبة تنفّذ 5 سطور:', 'A package doing 5 lines of work:'), [['اكتبها أنت', 'write it yourself'], ['ثبّتها', 'install it'], ['ثبّت اثنتين', 'install two']], 0, B('أقل مخاطر.', 'Less risk.')),
        Q(B('npm ci --ignore-scripts:', 'npm ci --ignore-scripts:'), [['يمنع سكربتات التثبيت', 'blocks install scripts'], ['يمسح الكود', 'deletes code'], ['أبطأ', 'is slower']], 0, B('أمان.', 'Safety.'))
      ] }
  ]
};
