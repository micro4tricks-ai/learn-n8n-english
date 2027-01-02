// JavaScript week 15, day 5 — settings outside the code (checked at the start), the rules of .env, modules in a page and import maps, what a bundler does, and Vite.
// Checked 2027-01-02 in Node 24 and Edge. The times (1.2 s and 0.3 s) were measured that day with nine small files in a chain and a server that takes 100 ms for each answer; the build was made with Vite 8.3.4.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الإعدادات، والصفحة، والمجمّع', 'The settings, the page, and the bundler'),
  goal: B('تُخرج ما يختلف من الكود وتفحصه في أول ثانية، وتستعمل الوحدات في صفحة بلا أدوات، وتعرف ماذا يفعل مجمّع ومتى تحتاج إليه.',
        'You take what differs out of the code and check it in the first second, use modules in a page without tools, and know what a bundler does and when you need one.'),
  learn: [
    L(B('الإعدادات خارج الكود، وتُفحص عند الباب', 'Settings live outside the code, and are checked at the door'),
      B('يعمل البرنامج نفسه عندك وعند هدى وعلى الخادم. الكود واحد، **والذي يختلف:** رقم المدير، والمفتاح، وعنوان المتجر. ما يختلف يأتي من الخارج، من **متغيرات البيئة** (`process.env`).\n\nوالمشكلة في هذا السطر المنتشر في كل مكان:\n\n```js\nconst top = process.env.TOP;         // in the middle of file number nine\n```\n\nنسي أحد أن يكتب `TOP`. البرنامج بدأ، وقرأ الملفات، وسأل الشبكة، وبعد دقيقتين كتب تقريراً فيه `undefined`. **والإعداد الناقص يجب أن يوقف البرنامج في أول ثانية، وباسمه.**\n\n**ملف واحد يقرأ البيئة، والبقية تأخذ منه:**\n\n```js\n// src/config.js\nexport function readConfig(env) {\n  const problems = [];\n  const text = name => env[name]?.trim() || (problems.push(`${name} is missing`), "");\n  const whole = (name, from, to) => {\n    const n = Number(text(name));\n    if (!problems.at(-1)?.startsWith(name) && !(Number.isInteger(n) && n >= from && n <= to)) problems.push(`${name} must be a whole number from ${from} to ${to}`);\n    return n;\n  };\n  const config = { shop: text("SHOP_NAME"), token: text("SMS_TOKEN"), top: whole("TOP", 1, 10) };\n  if (problems.length) throw new Error(`Please correct .env:\\n  ${problems.join("\\n  ")}`);\n  return Object.freeze(config);\n}\n```\n\n- **كل النواقص مرة واحدة.** لا تجعل الناس يصلحون واحداً، فيشغّلون، فيجدون الثاني.\n- **يحوّل الأنواع هنا.** ما في البيئة نص دائماً: `"3"`. ومن هنا يخرج الرقم `3`.\n- **`env` مُدخل** وليس `process.env` في الداخل، فتفحصه بكائن عادي.\n- **لا تكتب قيمة المفتاح في رسالة الخطأ،** بل اسمه فقط.\n\n**والقيمة الافتراضية؟** جيدة لما لا يضر: عدد الأسطر، والمنفذ. وخطيرة لما يضر: عنوان المتجر الحقيقي كقيمة افتراضية يعني أن تجربة على جهازك ترسل رسائل إلى العملاء.',
        'The same program runs at your place, at Huda\'s and on the server. The code is one, **and what differs is** the number of the manager, the key, the address of the shop. What differs comes from outside, from the **environment variables** (`process.env`).\n\nAnd the trouble is this line, which you find everywhere:\n\n```js\nconst top = process.env.TOP;         // in the middle of file number nine\n```\n\nSomebody forgot to write `TOP`. The program started, read the files, asked the network, and two minutes later it wrote a report with `undefined` in it. **But a missing setting has to stop the program in the first second, and by its name.**\n\n**One file reads the environment, and the others take it from there:**\n\n```js\n// src/config.js\nexport function readConfig(env) {\n  const problems = [];\n  const text = name => env[name]?.trim() || (problems.push(`${name} is missing`), "");\n  const whole = (name, from, to) => {\n    const n = Number(text(name));\n    if (!problems.at(-1)?.startsWith(name) && !(Number.isInteger(n) && n >= from && n <= to)) problems.push(`${name} must be a whole number from ${from} to ${to}`);\n    return n;\n  };\n  const config = { shop: text("SHOP_NAME"), token: text("SMS_TOKEN"), top: whole("TOP", 1, 10) };\n  if (problems.length) throw new Error(`Please correct .env:\\n  ${problems.join("\\n  ")}`);\n  return Object.freeze(config);\n}\n```\n\n- **All that is missing, at once.** Do not let people repair one thing, start again, and find the second.\n- **The kinds are changed here.** What is in the environment is always text: `"3"`. From here on it is the number `3`.\n- **`env` is an input,** and not `process.env` inside, so you check it with a plain object.\n- **Never write the value of a key into the message,** only its name.\n\n**And a default?** It is good where it does no harm: the number of lines, the port. It is dangerous where it does: with the address of the real shop as a default, a try on your computer sends messages to customers.'),
      `// config.js is the file in the lesson above
import { readConfig } from "./config.js";

const good = { SHOP_NAME: "Mokha Coffee", SMS_TOKEN: "practice", TOP: "3" };
console.log(readConfig(good));

for (const env of [{}, { ...good, TOP: "three" }, { ...good, SMS_TOKEN: "  " }]) {
  try { readConfig(env); }
  catch (error) { console.log(error.message); }
}`,
      B('كتبت `process.env.TOP || 5` في ثلاثة ملفات، وفي أحدها `|| 10`. التقرير على الشاشة خمسة أسطر، وفي البريد عشرة، وكلاهما «صحيح».', 'You wrote `process.env.TOP || 5` in three files, and in one of them `|| 10`. The report on the screen has five lines and the one in the mail has ten, and both are “right”.'), { node: 1, files: { 'package.json': '{ "type": "module" }', 'config.js': 'export function readConfig(env) {\n  const problems = [];\n  const text = name => env[name]?.trim() || (problems.push(`${name} is missing`), "");\n  const whole = (name, from, to) => {\n    const n = Number(text(name));\n    if (!problems.at(-1)?.startsWith(name) && !(Number.isInteger(n) && n >= from && n <= to)) problems.push(`${name} must be a whole number from ${from} to ${to}`);\n    return n;\n  };\n  const config = { shop: text("SHOP_NAME"), token: text("SMS_TOKEN"), top: whole("TOP", 1, 10) };\n  if (problems.length) throw new Error(`Please correct .env:\\n  ${problems.join("\\n  ")}`);\n  return Object.freeze(config);\n}\n' } }),
    L(B('‏.env: خمس قواعد وثلاثة فخاخ', '.env: five rules and three traps'),
      B('‏`.env` ملف نص صغير على جهازك، فيه سطر لكل إعداد:\n\n```text\n# who gets the report\nSHOP_NAME=Mokha Coffee\nTOP=3\nSMS_TOKEN="a#b"\n```\n\n```bash\nnode --env-file=.env src/main.js\nnode --env-file-if-exists=.env src/main.js\n```\n\n**القواعد:**\n\n1. **في `.gitignore` قبل أن تكتب فيه حرفاً.**\n2. **وبجواره `.env.example` في git:** الأسماء كلها، وبلا قيم حقيقية. هكذا يعرف زميلك ما ينقصه. أضفت إعداداً؟ أضفه في الاثنين.\n3. **البيئة الحقيقية أقوى.** إن كان `TOP` معروفاً للجهاز من قبل فلن يغيّره الملف. لذلك تستطيع أن تجرّب مرة بقيمة أخرى دون أن تلمس الملف.\n4. **على الخادم لا يوجد `.env` غالباً.** القيم تُكتب في لوحة الخدمة. لذلك `-if-exists`: يبدأ البرنامج في الحالين، و`readConfig` هي التي تشتكي.\n5. **لكل مكان مفتاحه.** مفتاح التجربة على جهازك، والحقيقي على الخادم وحده.\n\n**والفخاخ:**\n\n| كتبت | وصل | لماذا |\n| --- | --- | --- |\n| `SMS_TOKEN=a#b` | `"a"` | ما بعد `#` تعليق. ضع القيمة بين علامتي تنصيص |\n| `TOP=` | `""` | فارغ، وليس غائباً. فـ`??` لا تنقذك |\n| `DRY_RUN=false` | `"false"` | نص غير فارغ، فهو **صحيح** في `if` |\n\nالثالث أخطرها: كتب سامي `if (process.env.DRY_RUN)` ليجرّب دون إرسال، ثم وضع `false` ليرسل حقاً، فلم يُرسل شيء أسبوعاً. قارن بالكلمة: `=== "true"`.',
        '`.env` is a small text file on your computer, with a line for each setting:\n\n```text\n# who gets the report\nSHOP_NAME=Mokha Coffee\nTOP=3\nSMS_TOKEN="a#b"\n```\n\n```bash\nnode --env-file=.env src/main.js\nnode --env-file-if-exists=.env src/main.js\n```\n\n**The rules:**\n\n1. **It is in `.gitignore` before you write a letter into it.**\n2. **And next to it `.env.example` is in git:** all the names, and no real values. That is how a colleague learns what is missing. You added a setting? Add it to both.\n3. **The real environment is stronger.** If the computer knows a `TOP` already, the file does not change it. So you can try another value once, without touching the file.\n4. **On a server there is mostly no `.env`.** The values are typed into the panel of the service. Hence `-if-exists`: the program starts in both places, and `readConfig` is the one that complains.\n5. **Each place has its own key.** The one for practice is on your computer, and the real one on the server alone.\n\n**And the traps:**\n\n| You wrote | What arrived | Why |\n| --- | --- | --- |\n| `SMS_TOKEN=a#b` | `"a"` | what comes after `#` is a comment. Put the value into quotes |\n| `TOP=` | `""` | empty, and not missing. So `??` does not save you |\n| `DRY_RUN=false` | `"false"` | a text that is not empty, so it is **true** in an `if` |\n\nThe third is the worst: Sami wrote `if (process.env.DRY_RUN)` to try without sending, and then set it to `false` to send for real, and nothing was sent for a week. Compare with the word: `=== "true"`.'),
      `import { parseEnv } from "node:util";           // reads a text by the same rules as --env-file

const env = parseEnv(\`
# a comment
SHOP_NAME=Mokha Coffee
SMS_TOKEN=a#b
SAFE_TOKEN="a#b"
TOP=
DRY_RUN=false
\`);
console.log(env.SHOP_NAME, "|", env.SMS_TOKEN, "|", env.SAFE_TOKEN);
console.log("TOP with ??:", JSON.stringify(env.TOP ?? "5"), " with ||:", JSON.stringify(env.TOP || "5"));
console.log("the trap  :", env.DRY_RUN ? "a dry run, nothing is sent" : "sending");
console.log("the right :", env.DRY_RUN === "true" ? "a dry run, nothing is sent" : "sending");`,
      B('كلمة السر في `.env` فيها `#`، فوصل نصفها. الخدمة تقول `401`، وأنت متأكد أنك نسختها صحيحة. اطبع **طولها** وليس قيمتها.', 'The password in `.env` has a `#` in it, so half of it arrived. The service says `401`, and you are sure that you copied it right. Print its **length**, and not its value.'), { node: 1 }),
    L(B('الوحدات في صفحة', 'Modules in a page'),
      B('نفس `import` ونفس الملفات، لكن من يبحث عنها هو المتصفح. الباب كلمة واحدة:\n\n```html\n<script type="module" src="./src/main.js"></script>\n```\n\n**وهذه الكلمة تغيّر خمسة أشياء:**\n\n- **يعمل بعد أن تُقرأ الصفحة كلها.** ضعه في `<head>`، و`querySelector` تجد ما تريد.\n- **أسماؤه له وحده.** لا تصطدم بأسماء سكربت آخر، **ولا تراها من `onclick="save()"`** في HTML. استعمل `addEventListener`.\n- **يعمل مرة واحدة** ولو كتبت السطر مرتين.\n- **‏`await` مسموحة في أعلاه،** كما في ملفات Node.\n- **يحتاج إلى خادم.** افتح الملف بنقرتين، فيقول الكونسول: `blocked by CORS policy… origin \'null\'`. شغّل `serve.mjs` من الأسبوع الماضي.\n\n**والعناوين عناوين ويب:** ‏`"./money.js"` بالامتداد، وكل ملف سؤال على الشبكة. **ولا يوجد `node_modules` هنا.** ‏`import "mokha-money"` في صفحة:\n\n```text\nFailed to resolve module specifier "mokha-money".\nRelative references must start with either "/", "./", or "../".\n```\n\n**والعلاج بلا أدوات: خريطة الأسماء** (import map):\n\n```html\n<script type="importmap">\n  { "imports": { "mokha-money": "./lib/mokha-money-1.2.0.js" } }\n</script>\n```\n\nتُكتب **قبل** أول وحدة. الآن يعرف المتصفح أين الاسم، وتبديل النسخة يغيّر سطراً واحداً.\n\nضع الملف عندك في `lib/` ما استطعت. عنوان على موقع آخر يعني أن صفحتك تتوقف حين يتوقف، **وأن صاحبه يستطيع أن يغيّر الكود الذي يعمل عند عملائك.**',
        'It is the same `import` and the same files, but the one who looks for them is the browser. The door is one word:\n\n```html\n<script type="module" src="./src/main.js"></script>\n```\n\n**And this word changes five things:**\n\n- **It runs after the whole page was read.** Put it into the `<head>`, and `querySelector` finds what you want.\n- **Its names are its own.** They do not collide with those of another script, **and `onclick="save()"` in the HTML does not see them.** Use `addEventListener`.\n- **It runs once,** even if you write the line twice.\n- **`await` is allowed at its top,** as in the files of Node.\n- **It needs a server.** Open the file with a double click, and the console says `blocked by CORS policy… origin \'null\'`. Start the `serve.mjs` of last week.\n\n**And the addresses are web addresses:** `"./money.js"` with its ending, and each file is a question on the network. **And there is no `node_modules` here.** An `import "mokha-money"` in a page gives:\n\n```text\nFailed to resolve module specifier "mokha-money".\nRelative references must start with either "/", "./", or "../".\n```\n\n**The cure without tools is a map of names,** the import map:\n\n```html\n<script type="importmap">\n  { "imports": { "mokha-money": "./lib/mokha-money-1.2.0.js" } }\n</script>\n```\n\nIt stands **before** the first module. Now the browser knows where the name is, and another version is a change of one line.\n\nKeep the file at your own place in `lib/` if you can. An address on another site means that your page stops when that one stops, **and that its owner can change the code that runs at your customers.**'),
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Prices</title>
  <script type="importmap">
    { "imports": { "mokha-money": "./lib/mokha-money-1.2.0.js" } }
  </script>
  <script type="module" src="./src/main.js"></script>
</head>
<body>
  <h1>Prices</h1>
  <ul id="list"></ul>
</body>
</html>

<!-- src/main.js
import { withVat, format } from "mokha-money";          // found through the map
import { products } from "./products.js";               // a file of yours, with its ending

const list = document.querySelector("#list");           // it is there: modules run after the page was read
for (const p of products) {
  const item = document.createElement("li");
  item.textContent = \`\${p.name}: \${format(withVat(p.price))}\`;
  list.append(item);
}
-->`,
      B('نقلت السكربت إلى وحدة، فتوقف زر `onclick="save()"`: ‏`save is not defined`. الاسم صار للوحدة وحدها. اربط الزر من داخلها.', 'You made the script a module, and the button with `onclick="save()"` stopped: `save is not defined`. The name belongs to the module alone now. Connect the button from inside it.'), { show: 1, lang: 'html' }),
    L(B('لماذا تُجمع الملفات؟', 'Why put the files together?'),
      B('تسعة ملفات صغيرة، كل منها يستورد الذي بعده. والمتصفح لا يعرف بالثاني إلا بعد أن يصل الأول ويقرؤه. قسناها مع خادم يحتاج إلى عُشر ثانية لكل جواب:\n\n| | الأسئلة | الوقت |\n| --- | --- | --- |\n| تسعة ملفات كما هي | تسعة، **واحداً بعد واحد** | نحو 1.2 ثانية |\n| الملفات نفسها مجموعة | واحد | نحو 0.3 ثانية |\n\n**المجمّع** (bundler) برنامج يعمل على جهازك قبل النشر. تعطيه ملف البداية، فيتبع كل `import`، ويكتب لك مجلداً جاهزاً:\n\n- **يجمع** الملفات في عدد قليل.\n- **يترك ما لا يستعمله أحد.** دالة أخرجتها ولم يستوردها ملف لا تصل إلى الزائر.\n- **يصغّر:** يحذف المسافات، ويجعل الأسماء حرفاً واحداً.\n- **يفهم الأسماء:** ‏`import "mokha-money"` يجدها في `node_modules`.\n- **يكتب بصمة في اسم الملف:** ‏`index-C_HdeZsH.js`. تغيّر الكود؟ تغيّر الاسم، فلا يرى أحد نسخة قديمة محفوظة عنده.\n\n**والمجمّع الذي ستراه أكثر اسمه Vite:**\n\n```bash\nnpm create vite@latest shop -- --template vanilla\ncd shop\nnpm install\nnpm run dev\nnpm run build\n```\n\n| الأمر | ماذا تحصل عليه |\n| --- | --- |\n| `npm run dev` | خادم على جهازك. تحفظ الملف، فتتغير الصفحة في الحال |\n| `npm run build` | مجلد `dist`: هذا ما تنشره، **وليس** `src` |\n| `npm run preview` | تجرّب `dist` قبل أن تنشره |\n\n(هذا الأمر يحتاج إلى المتجر الحقيقي، فاكتبه في مجلد ليس فيه `.npmrc` التدريب.)\n\n**والخطأ في كود مصغّر؟** ‏`index-C_HdeZsH.js:1:5823` لا يفيد أحداً. **خريطة المصدر** (source map) ملف بجواره يقول إن هذا المكان هو السطر 12 في `cart.js`. المتصفح يقرؤها وحده حين تفتح أدوات المطور.',
        'There are nine small files, and each imports the next. The browser learns of the second only when the first is there and was read. We measured it, with a server that needs a tenth of a second for each answer:\n\n| | Questions | Time |\n| --- | --- | --- |\n| nine files as they are | nine, **one after another** | about 1.2 seconds |\n| the same files put together | one | about 0.3 seconds |\n\nA **bundler** is a program that runs on your computer before you publish. You give it the first file, it follows each `import`, and writes a folder that is ready:\n\n- **It puts** the files together into a few.\n- **It leaves out what nobody uses.** A function that you export and no file imports does not get to the visitor.\n- **It makes them small:** no spaces, and names of one letter.\n- **It knows the names:** it finds `import "mokha-money"` in `node_modules`.\n- **It writes a fingerprint into the file name:** `index-C_HdeZsH.js`. The code changed? The name did too, and nobody sees an old copy that their browser kept.\n\n**And the bundler that you will meet most is called Vite:**\n\n```bash\nnpm create vite@latest shop -- --template vanilla\ncd shop\nnpm install\nnpm run dev\nnpm run build\n```\n\n| The command | What you get |\n| --- | --- |\n| `npm run dev` | a server on your computer. You save a file, and the page changes at once |\n| `npm run build` | a folder `dist`: that is what you publish, and **not** `src` |\n| `npm run preview` | you try `dist` before you publish it |\n\n(The first command needs the real store, so type it in a folder without the `.npmrc` for practice.)\n\n**And an error in code that was made small?** `index-C_HdeZsH.js:1:5823` helps nobody. A **source map** is a file next to it which says that this place is line 12 of `cart.js`. The browser reads it by itself when you open the developer tools.'),
      `// how long until the last file is there? Each file is known only when the one that imports it has arrived
const loadTime = (imports, file, answer) =>
  answer + Math.max(0, ...imports[file].map(next => loadTime(imports, next, answer)));

const chain = { main: ["a"], a: ["b"], b: ["c"], c: ["d"], d: [] };
const flat = { main: ["a", "b", "c", "d"], a: [], b: [], c: [], d: [] };
const together = { bundle: [] };

console.log("a chain of five   :", loadTime(chain, "main", 100), "ms");
console.log("main knows them all:", loadTime(flat, "main", 100), "ms");
console.log("one bundle         :", loadTime(together, "bundle", 100), "ms");

// what a bundler leaves out: exported, and imported by nobody
const exported = ["withVat", "format", "oldFormat", "share"], used = ["withVat", "format"];
console.log("left out:", exported.filter(name => !used.includes(name)).join(", "));`,
      B('نشرت `src` بدل `dist`. عندك تعمل الصفحة مع `npm run dev`، وعلى الموقع شاشة بيضاء: المتصفح لا يعرف `import "mokha-money"`.', 'You published `src` in place of `dist`. At your place the page works with `npm run dev`, and on the site the screen is white: the browser does not know `import "mokha-money"`.'), { run: 'js' }),
    L(B('كل ما في الصفحة معلن، وهل تحتاج إلى أدوات؟', 'All that is in a page is public, and do you need tools?'),
      B('‏`.env` مخفي، والمجمّع يقرؤه، فهل المفتاح آمن في الصفحة؟ **لا. ما يدخل `dist` يقرؤه كل زائر.** لذلك لا يُدخل Vite إلا ما بدأ اسمه بـ`VITE_`:\n\n```text\nVITE_SHOP=Mokha                 -> written into the file, as text\nSMS_TOKEN=secret-1              -> stays outside, and the page gets undefined\n```\n\nفالبادئة `VITE_` تعني: **«أنا أعلن هذا للعالم»**. اسم المتجر، نعم. ومفتاح الرسائل، لا أبداً، ولو ظهر `undefined` وأزعجك. مكانه خادم (الأسبوع الماضي، اليوم الرابع).\n\n**وموقع داخل مجلد:** الصفحة بعد `build` تطلب `/assets/index-….js`، من أول الموقع. وعلى GitHub Pages موقعك في `/shop/`، فلا يُعثر على شيء. سطر واحد في `vite.config.js`:\n\n```js\nexport default { base: "./" };\n```\n\n**وهل تحتاج إلى كل هذا؟**\n\n| الحالة | ما يكفي |\n| --- | --- |\n| صفحة واحدة وثلاثة ملفات | `<script type="module">` وحده |\n| حزمة أو اثنتان، ملف واحد لكل منهما | خريطة أسماء |\n| عشرات الملفات، أو حزم كثيرة | Vite |\n| React أو TypeScript | Vite، فالمتصفح لا يفهم ما تكتبه |\n| برنامج Node | لا شيء. المجمّع للمتصفح |\n\nكل أداة بين كودك والزائر شيء آخر يُحدَّث ويُفهم وينكسر. **أضفها حين تؤلمك المشكلة التي تحلها، وليس قبل ذلك.** الموقع الذي تقرأ فيه الآن يعمل بلا أي مجمّع.',
        '`.env` is hidden, and the bundler reads it. So is a key safe in the page? **No. What goes into `dist` can be read by every visitor.** That is why Vite takes in only what has a name that begins with `VITE_`:\n\n```text\nVITE_SHOP=Mokha                 -> written into the file, as text\nSMS_TOKEN=secret-1              -> stays outside, and the page gets undefined\n```\n\nSo the beginning `VITE_` means: **“I tell this to the world.”** The name of the shop, yes. The key of the message service, never, even if the `undefined` annoys you. Its place is a server (last week, day four).\n\n**And a site inside a folder:** after a `build` the page asks for `/assets/index-….js`, from the top of the site. On GitHub Pages your site is in `/shop/`, and nothing is found. One line in `vite.config.js`:\n\n```js\nexport default { base: "./" };\n```\n\n**And do you need all this?**\n\n| The case | What is enough |\n| --- | --- |\n| one page and three files | `<script type="module">` alone |\n| one or two packages, of one file each | an import map |\n| dozens of files, or many packages | Vite |\n| React or TypeScript | Vite, as the browser does not understand what you write |\n| a Node program | nothing. A bundler is for the browser |\n\nEach tool between your code and the visitor is one more thing to update, to understand, and to break. **Add it when the problem that it solves hurts, and not before.** The site that you are reading now works without any bundler.'),
      `// before you publish: is there a secret in the files for the page?
const dist = {
  "index.html": '<script type="module" src="./assets/index-C_HdeZsH.js"></script>',
  "assets/index-C_HdeZsH.js": 'var e="Mokha",t="sk-practice-7f3a";fetch("/send",{headers:{authorization:"Bearer "+t}})'
};
const env = { VITE_SHOP: "Mokha", SMS_TOKEN: "sk-practice-7f3a", DB_PASSWORD: "practice-password" };

for (const [name, value] of Object.entries(env)) {
  if (name.startsWith("VITE_")) continue;                       // meant for everybody
  const where = Object.keys(dist).filter(file => dist[file].includes(value));
  console.log(name, where.length ? \`IS PUBLIC, in \${where.join(", ")}\` : "is not in the page");
}`,
      B('ظهر المفتاح `undefined` في الصفحة، فغيّرت اسمه إلى `VITE_SMS_TOKEN` فعمل. في ذلك اليوم صار المفتاح لكل من يضغط F12.', 'The key was `undefined` in the page, so you changed its name to `VITE_SMS_TOKEN`, and it worked. On that day the key belonged to everybody who presses F12.'), { run: 'js' })
  ],
  practice: [
    P('في مشروعك اكتب `src/config.js` من الدرس الأول، واحذف سطرين من `.env`، وشغّل البرنامج.', 'In your project write the `src/config.js` of lesson one, take two lines out of `.env`, and run the program.', 'الاسمان معاً في رسالة واحدة، وفي أول ثانية.', 'Both names in one message, and in the first second.'),
    P('اكتب `TOP=3` في `.env`، ثم شغّل مرة واحدة بقيمة أخرى: في PowerShell ‏`$env:TOP="9"; npm start`، وفي غيرها `TOP=9 npm start`.', 'Write `TOP=3` into `.env`, and then run once with another value: in PowerShell `$env:TOP="9"; npm start`, and elsewhere `TOP=9 npm start`.', 'تسعة أسطر: البيئة الحقيقية تغلب الملف. في PowerShell تبقى القيمة حتى تغلق النافذة.', 'Nine lines: the real environment wins over the file. In PowerShell the value stays until you close the window.'),
    P('اكتب `.env.example` لمشروعك، ثم نفّذ `git status`.', 'Write a `.env.example` for your project, and then run `git status`.', '‏`.env.example` في القائمة، و`.env` ليس فيها. إن ظهر `.env` فأضفه إلى `.gitignore` الآن.', '`.env.example` is on the list, and `.env` is not. If you see `.env`, add it to `.gitignore` now.'),
    P('اصنع صفحة فيها `<script type="module" src="./main.js"></script>` وافتحها بنقرتين. ثم افتحها من `serve.mjs`.', 'Make a page with `<script type="module" src="./main.js"></script>` and open it with a double click. Then open it through `serve.mjs`.', 'الأولى: رسالة CORS حمراء ولا شيء يعمل. والثانية تعمل. العنوان يبدأ بـ`file:` في الأولى.', 'The first: a red CORS message, and nothing works. The second works. The address of the first begins with `file:`.'),
    P('في أي موقع افتح أدوات المطور، ثم `Network`، ثم `JS`، وأعد التحميل. انظر إلى أسماء الملفات.', 'On any site open the developer tools, then `Network`, then `JS`, and load the page again. Look at the file names.', 'بصمة في الاسم، وسطر واحد طويل في الداخل: خرج من مجمّع.', 'A fingerprint in the name, and one long line inside: it came out of a bundler.'),
    P('حين يكون لديك إنترنت نفّذ الأوامر الخمسة في درس Vite في مجلد جديد، ثم افتح `dist/assets`.', 'When you have internet, run the five commands of the lesson about Vite in a new folder, and then open `dist/assets`.', 'ملف JavaScript واحد وملف CSS واحد. وقبل ذلك قال npm كم حزمة أضاف: هذا ثمن الأداة.', 'One JavaScript file and one CSS file. And before that npm said how many packages it added: that is the price of the tool.')
  ],
  drills: [
    D(B('اكتب `readConfig(env)`: تعيد `{ shop, port, dryRun }`. ‏`SHOP_NAME` مطلوب. و`PORT` رقم صحيح من 1 إلى 65535، وإن غاب أو كان فارغاً فهو 3000. و`DRY_RUN` صحيحة فقط مع `"true"`. وإن وُجدت عيوب فارمِ خطأ واحداً، فيه كل عيب في سطر: `SHOP_NAME is missing` و`PORT must be from 1 to 65535`.', 'Write `readConfig(env)`: it returns `{ shop, port, dryRun }`. `SHOP_NAME` is needed. `PORT` is a whole number from 1 to 65535, and if it is missing or empty it is 3000. `DRY_RUN` is true only with `"true"`. If anything is wrong, throw one error with a line for each: `SHOP_NAME is missing` and `PORT must be from 1 to 65535`.'),
      `function readConfig(env) {
  const problems = [];

  return { shop: env.SHOP_NAME, port: env.PORT, dryRun: env.DRY_RUN };
}`,
      { test: `expect(readConfig({ SHOP_NAME: " Mokha ", PORT: "8080", DRY_RUN: "true" }), { shop: "Mokha", port: 8080, dryRun: true }, "all three");
expect(readConfig({ SHOP_NAME: "Mokha", DRY_RUN: "false" }), { shop: "Mokha", port: 3000, dryRun: false }, "no PORT, and DRY_RUN=false");
expect(readConfig({ SHOP_NAME: "Mokha", PORT: "" }), { shop: "Mokha", port: 3000, dryRun: false }, "an empty PORT");
const message = env => { try { readConfig(env); return "no error"; } catch (error) { return error.message; } };
expect(message({}), "SHOP_NAME is missing", "an empty environment");
expect(message({ SHOP_NAME: "  ", PORT: "80.5" }), "SHOP_NAME is missing\\nPORT must be from 1 to 65535", "two faults at once");
expect([message({ SHOP_NAME: "a", PORT: "0" }), message({ SHOP_NAME: "a", PORT: "70000" }), message({ SHOP_NAME: "a", PORT: "web" })], Array(3).fill("PORT must be from 1 to 65535"), "PORT 0, 70000 and web");` },
      [B('‏`const shop = env.SHOP_NAME?.trim();` ثم `if (!shop) problems.push(…)`.', '`const shop = env.SHOP_NAME?.trim();` and then `if (!shop) problems.push(…)`.'), B('‏`Number(env.PORT || 3000)`: مع `||` يأخذ الفارغ القيمة الافتراضية أيضاً.', '`Number(env.PORT || 3000)`: with `||` an empty one gets the default too.'), B('في الآخر: `if (problems.length) throw new Error(problems.join("\\\\n"))`.', 'At the end: `if (problems.length) throw new Error(problems.join("\\\\n"))`.')],
      `function readConfig(env) {
  const problems = [];
  const shop = env.SHOP_NAME?.trim(), port = Number(env.PORT || 3000);
  if (!shop) problems.push("SHOP_NAME is missing");
  if (!Number.isInteger(port) || port < 1 || port > 65535) problems.push("PORT must be from 1 to 65535");
  if (problems.length) throw new Error(problems.join("\\n"));
  return { shop, port, dryRun: env.DRY_RUN === "true" };
}`),
    D(B('اكتب `readEnv(text)`: تقرأ نص `.env` إلى كائن. تجاهل الأسطر الفارغة والتي تبدأ بـ`#`. القيمة بعد **أول** `=`. إن كانت بين علامتي `"` فخذ ما بينهما كما هو، وإلا فاقطع من `#` واحذف المسافات من الطرفين.', 'Write `readEnv(text)`: it reads the text of a `.env` into an object. Leave out empty lines and those that begin with `#`. The value comes after the **first** `=`. If it is between two `"`, take what is between them as it is. Otherwise cut it off at a `#` and take the spaces off both ends.'),
      `function readEnv(text) {
  const env = {};
  for (const line of text.split("\\n")) {

  }
  return env;
}`,
      { test: `expect(readEnv("SHOP=Mokha Coffee\\nTOP=3"), { SHOP: "Mokha Coffee", TOP: "3" }, "two plain lines");
expect(readEnv("# who\\n\\n  A = x  \\n   # more\\nB=1"), { A: "x", B: "1" }, "comments, empty lines and spaces");
expect(readEnv('URL=https://x.example/?a=1&b=2'), { URL: "https://x.example/?a=1&b=2" }, "a value with = in it");
expect(readEnv('T=a#b\\nQ="a#b"\\nS="  two  "'), { T: "a", Q: "a#b", S: "  two  " }, "with # and with quotes");
expect(readEnv("EMPTY=\\r\\nLAST=x\\r\\n"), { EMPTY: "", LAST: "x" }, "a file from Windows, with \\\\r at the ends");` },
      [B('‏`const clean = line.trim();` تحذف المسافات و`\\\\r` معاً.', '`const clean = line.trim();` takes off the spaces and the `\\\\r` too.'), B('‏`const at = clean.indexOf("=");` ثم `slice(0, at)` و`slice(at + 1)`.', '`const at = clean.indexOf("=");` and then `slice(0, at)` and `slice(at + 1)`.'), B('بين علامتين؟ ‏`value.startsWith(\'"\') && value.endsWith(\'"\')` ثم `value.slice(1, -1)`. وإلا `value.split("#")[0].trim()`.', 'In quotes? `value.startsWith(\'"\') && value.endsWith(\'"\')` and then `value.slice(1, -1)`. Otherwise `value.split("#")[0].trim()`.')],
      `function readEnv(text) {
  const env = {};
  for (const line of text.split("\\n")) {
    const clean = line.trim(), at = clean.indexOf("=");
    if (clean.startsWith("#") || at < 1) continue;
    const value = clean.slice(at + 1).trim();
    env[clean.slice(0, at).trim()] = value.length > 1 && value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value.split("#")[0].trim();
  }
  return env;
}`),
    D(B('كن المتصفح: اكتب `find(name, map, page)` التي تعيد العنوان الكامل لاستيراد. اسم يبدأ بـ`./` أو `../` أو `/` يُحسب من `page`. وغيره يُبحث عنه في `map`: إما الاسم كاملاً، أو مفتاح ينتهي بـ`/` هو بداية الاسم. وإن لم يوجد فخطأ: `cannot find "tea"`.', 'Be the browser: write `find(name, map, page)`, which returns the full address of an import. A name that begins with `./`, `../` or `/` is worked out from `page`. Any other is looked for in `map`: the whole name, or a key that ends with `/` and is the beginning of the name. If it is not there, throw an error: `cannot find "tea"`.'),
      `function find(name, map, page) {

}`,
      { test: `const page = "https://shop.example/app/index.html", map = { money: "./lib/money-1.2.0.js", "dates/": "/vendor/dates/", "far": "https://cdn.example/far.js" };
expect(find("./src/main.js", map, page), "https://shop.example/app/src/main.js", "a file next to the page");
expect([find("../x.js", map, page), find("/y.js", map, page)], ["https://shop.example/x.js", "https://shop.example/y.js"], "one folder up, and from the top of the site");
expect([find("money", map, page), find("far", map, page)], ["https://shop.example/app/lib/money-1.2.0.js", "https://cdn.example/far.js"], "names from the map");
expect(find("dates/add.js", map, page), "https://shop.example/vendor/dates/add.js", "a part of a package");
let message = ""; try { find("tea", map, page); } catch (error) { message = error.message; }
expect(message, 'cannot find "tea"', "a name that is not in the map");` },
      [B('‏`new URL(address, page).href` تحسب العنوان الكامل في كل الحالات.', '`new URL(address, page).href` works out the full address in all cases.'), B('‏`if (map[name]) …` للاسم الكامل.', '`if (map[name]) …` is for the whole name.'), B('للبداية: `Object.keys(map).find(key => key.endsWith("/") && name.startsWith(key))`، ثم أضف بقية الاسم.', 'For the beginning: `Object.keys(map).find(key => key.endsWith("/") && name.startsWith(key))`, and then add the rest of the name.')],
      `function find(name, map, page) {
  const full = address => new URL(address, page).href;
  if (name.startsWith("./") || name.startsWith("../") || name.startsWith("/")) return full(name);
  if (map[name]) return full(map[name]);
  const start = Object.keys(map).find(key => key.endsWith("/") && name.startsWith(key));
  if (start) return full(map[start] + name.slice(start.length));
  throw new Error(\`cannot find "\${name}"\`);
}`),
    D(B('اكتب `bundle(files, start)`: كن مجمّعاً صغيراً. ‏`files` مثل `{ main: { needs: ["money"], code: "…" } }`. أعد `{ code, left }`: ‏`code` كود كل ملف يُحتاج إليه، سطراً لكل ملف، وكل ملف بعد ما يحتاج إليه ومرة واحدة. و`left` أسماء الملفات التي لم يصل إليها أحد، بالترتيب الأبجدي.', 'Write `bundle(files, start)`: be a small bundler. `files` look like `{ main: { needs: ["money"], code: "…" } }`. Return `{ code, left }`: `code` is the code of each file that is needed, one line for each file, each after those that it needs, and once. And `left` are the names of the files that nobody gets to, in alphabetical order.'),
      `function bundle(files, start) {
  const done = [];

}`,
      { test: `const files = {
  main: { needs: ["cart", "money"], code: "show(total());" }, cart: { needs: ["money"], code: "const total = () => withVat(92);" },
  money: { needs: [], code: "const withVat = n => n * 1.15;" }, old: { needs: ["money"], code: "const old = 1;" }, draft: { needs: [], code: "const draft = 1;" }
};
expect(bundle(files, "main"), { code: "const withVat = n => n * 1.15;\\nconst total = () => withVat(92);\\nshow(total());", left: ["draft", "old"] }, "the shop");
expect(bundle(files, "money"), { code: "const withVat = n => n * 1.15;", left: ["cart", "draft", "main", "old"] }, "starting at money");` },
      [B('الزيارة هي نفسها في `runOrder` من اليوم الأول: أولاً ما يحتاج إليه، ثم هو.', 'The visit is the same as in `runOrder` of day one: first what the file needs, and then the file.'), B('‏`done.map(name => files[name].code).join("\\\\n")`.', '`done.map(name => files[name].code).join("\\\\n")`.'), B('‏`left`: أسماء `files` التي ليست في `done`.', '`left`: the names of `files` that are not in `done`.')],
      `function bundle(files, start) {
  const done = [];
  const visit = name => {
    if (done.includes(name)) return;
    for (const needed of files[name].needs) visit(needed);
    done.push(name);
  };
  visit(start);
  return { code: done.map(name => files[name].code).join("\\n"), left: Object.keys(files).filter(name => !done.includes(name)).sort() };
}`),
    D(B('قبل النشر: اكتب `leaks(dist, env)`. ‏`dist` أسماء ملفات ونصوصها، و`env` الإعدادات. أعد قائمة مثل `"SMS_TOKEN in assets/index.js"` لكل قيمة موجودة في ملف. اترك ما يبدأ بـ`VITE_`، والقيم الأقصر من 6 أحرف، **ولا تكتب القيمة نفسها**.', 'Before you publish: write `leaks(dist, env)`. `dist` has the names of files and their texts, and `env` the settings. Return a list such as `"SMS_TOKEN in assets/index.js"` for each value that is in a file. Leave out what begins with `VITE_` and values shorter than 6 letters, **and never write the value itself**.'),
      `function leaks(dist, env) {

}`,
      { test: `const dist = { "index.html": "<p>Mokha, since 2019</p>", "assets/index.js": 'var t="practice-7f3a",n=3;', "assets/index.js.map": '{"sourcesContent":["const t = \\'practice-7f3a\\'"]}' };
expect(leaks(dist, { VITE_SHOP: "Mokha, since 2019", TOP: "3", SMS_TOKEN: "practice-7f3a", DB_PASSWORD: "practice-password" }), ["SMS_TOKEN in assets/index.js", "SMS_TOKEN in assets/index.js.map"], "the source map has it too");
expect(leaks(dist, { SMS_TOKEN: "practice-0000", EMPTY: "" }), [], "nothing is public");` },
      [B('ابدأ بالإعدادات: `filter` تترك ما لا يهم.', 'Begin with the settings: a `filter` leaves out what does not matter.'), B('ثم لكل إعداد كل الملفات التي فيها قيمته: `flatMap` مع `Object.keys(dist).filter(…)`.', 'Then, for each setting, all files that have its value: a `flatMap` with `Object.keys(dist).filter(…)`.')],
      `function leaks(dist, env) {
  return Object.entries(env)
    .filter(([name, value]) => !name.startsWith("VITE_") && value.length >= 6)
    .flatMap(([name, value]) => Object.keys(dist).filter(file => dist[file].includes(value)).map(file => \`\${name} in \${file}\`));
}`)
  ],
  code: [
    C(B('‏config.js: الإعدادات تُقرأ وتُفحص في مكان واحد', 'config.js: the settings are read and checked in one place'), `// src/config.js      the only file that knows the names in .env
export function readConfig(env) {
  const problems = [];
  const need = name => {
    const value = env[name]?.trim() ?? "";
    if (!value) problems.push(\`\${name} is missing\`);
    return value;
  };
  const whole = (name, from, to, otherwise) => {
    const value = env[name]?.trim() || otherwise;
    if (value === undefined) { problems.push(\`\${name} is missing\`); return NaN; }
    const n = Number(value);
    if (!Number.isInteger(n) || n < from || n > to) problems.push(\`\${name} must be a whole number from \${from} to \${to}\`);
    return n;
  };
  const yes = name => env[name]?.trim() === "true";

  const config = {
    shop: need("SHOP_NAME"),
    token: need("SMS_TOKEN"),
    top: whole("TOP", 1, 10, "5"),
    dryRun: yes("DRY_RUN")
  };
  if (problems.length) throw new Error(\`Please correct the settings:\\n  \${problems.join("\\n  ")}\`);
  return Object.freeze(config);
}

// src/main.js
//   let config;
//   try { config = readConfig(process.env); }
//   catch (error) { console.error(error.message); process.exit(1); }`, { node: 1 })
  ],
  words: [
    W('config', 'ما يختلف بين مكان وآخر، خارج الكود', 'what differs from place to place, outside the code', 'The config is read once at the start.'),
    W('environment variable', 'قيمة لها اسم يعطيها الجهاز للبرنامج', 'a value with a name that the computer gives to a program', 'The token is an environment variable.'),
    W('import map', 'قائمة تقول للمتصفح أين كل اسم', 'a list that tells the browser where each name is', 'The import map points to version 1.2.0.'),
    W('bundler', 'برنامج يجمع ملفاتك قبل النشر', 'a program that puts your files together before you publish', 'The bundler left out two functions.'),
    W('build', 'صنع الملفات التي تُنشر', 'making the files that get published', 'Run the build and publish the folder dist.'),
    W('source map', 'ملف يربط الكود المصغّر بكودك', 'a file that links the small code to your own', 'With the source map I see the real line.')
  ],
  read: [
    R('Vite: Getting Started', 'https://vite.dev/guide/', 'الصفحة الأولى: كيف تبدأ، وماذا في المجلد. يكفيك نصفها الأول.', 'The first page: how to begin, and what is in the folder. Its first half is enough for you.'),
    R('Node.js: Environment variables', 'https://nodejs.org/api/environment_variables.html', 'قواعد ملف `.env` كما يقرؤها Node: علامات التنصيص والتعليقات.', 'The rules of a `.env` file as Node reads it: quotes and comments.')
  ],
  challenge: B('خذ صفحة الشهر الثالث (المتجر)، واجعل سكربتها ثلاث وحدات: البيانات، والحساب، والعرض. شغّلها بـ`serve.mjs` بلا أي أداة. ثم قِس في `Network` مع السرعة `Slow 4G`: كم سؤالاً، ومتى ظهرت القائمة؟ ثم أضف في `<head>` سطر `<link rel="modulepreload" href="./…">` لكل ملف، وقِس مرة أخرى. اكتب الرقمين، وقرّر: هل تحتاج إلى Vite؟',
        'Take the page of month three (the shop) and make its script three modules: the data, the calculation and the display. Run it with `serve.mjs`, without any tool. Then measure in `Network` at the speed `Slow 4G`: how many questions, and when did the list show? Then add a line `<link rel="modulepreload" href="./…">` to the `<head>` for each file, and measure again. Write down both numbers and decide: do you need Vite?'),
  quiz: [
    T(B('في `.env` السطر `DRY_RUN=false`. ماذا تطبع `Boolean(process.env.DRY_RUN)`؟', '`.env` has the line `DRY_RUN=false`. What does `Boolean(process.env.DRY_RUN)` give?'), ['true'], B('ما في البيئة نص دائماً، والنص غير الفارغ صحيح. قارن بـ`=== "true"`.', 'What is in the environment is always text, and a text that is not empty is true. Compare with `=== "true"`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst env = { TOP: "" };\nconst a = env.TOP ?? "5", b = env.TOP || "5";\nconsole.log(a.length + b.length);\n```', 'What is printed?\n\n```js\nconst env = { TOP: "" };\nconst a = env.TOP ?? "5", b = env.TOP || "5";\nconsole.log(a.length + b.length);\n```'), ['1'], B('مع `??` بقي النص الفارغ، ومع `||` أخذنا `"5"`.', 'With `??` the empty text stayed, and with `||` we got the `"5"`.'), {}),
    T(B('أكمل ليصير السكربت وحدة: `<script type="____" src="./main.js"></script>`', 'Complete it so that the script is a module: `<script type="____" src="./main.js"></script>`'), ['module'], B('بدونها تظهر الرسالة `Cannot use import statement outside a module`.', 'Without it the message is `Cannot use import statement outside a module`.'), {}),
    Q(B('متى يجب أن يتوقف برنامج ينقصه إعداد؟', 'When should a program stop if a setting is missing?'), [
      B('في أوله، ويذكر كل النواقص', 'at its start, and it names all that are missing'),
      B('حين يحتاج إليه أول مرة، فقد لا يُحتاج', 'when it is needed for the first time, as it may never be'),
      B('لا يتوقف، ويستعمل `undefined`', 'never, and it goes on with `undefined`'),
      B('في آخره، بعد أن يحفظ النتيجة', 'at its end, after the result was saved')
    ], B('خطأ في أول ثانية يُصلح في دقيقة. وخطأ بعد ساعة يترك نصف عمل.', 'An error in the first second is repaired in a minute. One after an hour leaves half of the work done.')),
    Q(B('صفحة فيها وحدات تعمل من `serve.mjs`، ولا تعمل بنقرتين على الملف. لماذا؟', 'A page with modules works through `serve.mjs`, and not when you double-click the file. Why?'), [
      B('الوحدات تحتاج إلى خادم، وليس `file:`', 'modules need a server, and not `file:`'),
      B('الملف يحتاج إلى الاسم `index.html`', 'the file has to be called `index.html`'),
      B('النقرتان تفتحان نسخة قديمة منه', 'a double click opens an old copy of it'),
      B('‏`serve.mjs` يصلح أخطاء الكود', '`serve.mjs` repairs faults in the code')
    ], B('أصل الصفحة عندها `null`، فيمنع المتصفح قراءة الملفات الأخرى.', 'The origin of the page is then `null`, and the browser does not let it read other files.')),
    Q(B('بعد تحويل السكربت إلى وحدة ظهر `save is not defined` عند ضغط الزر. ما الحل؟', 'After the script became a module, a press on the button says `save is not defined`. What is the cure?'), [
      B('أربط الزر بـ`addEventListener`', 'connect the button with `addEventListener`'),
      B('أكتب `export` قبل `save`', 'write `export` before `save`'),
      B('أنقل السكربت إلى آخر الصفحة', 'move the script to the end of the page'),
      B('أكتب اسم الدالة بحرف كبير', 'write the function name with a capital letter')
    ], B('أسماء الوحدة لا تراها الصفحة، و`onclick` في HTML تبحث في الصفحة.', 'The page does not see the names of a module, and an `onclick` in the HTML looks in the page.')),
    Q(B('ماذا تعني البادئة `VITE_` في اسم الإعداد؟', 'What does the beginning `VITE_` in the name of a setting mean?'), [
      B('قيمته ستُكتب في الصفحة للجميع', 'its value will be written into the page for all'),
      B('قيمته مشفّرة ولا يراها أحد', 'its value is encrypted, and nobody sees it'),
      B('يعمل مع `npm run dev` وحده', 'it works only with `npm run dev`'),
      B('يأتي من خادم Vite كل مرة', 'it comes from the server of Vite each time')
    ], B('لذلك لا يحمل مفتاح سري هذه البادئة أبداً.', 'That is why a secret key never gets this beginning.')),
    Q(B('نُشر الموقع في `/shop/` على GitHub Pages، والشاشة بيضاء، والملفات `404`. ما الأقرب؟', 'The site is in `/shop/` on GitHub Pages, the screen is white, and the files give a `404`. What is the most likely reason?'), [
      B('الصفحة تطلبها من أول الموقع', 'the page asks for them from the top of the site'),
      B('‏GitHub لا يقبل ملفات JavaScript', 'GitHub does not take JavaScript files'),
      B('المجلد `dist` كبير على الخدمة', 'the folder `dist` is too large for the service'),
      B('تنقص خريطة المصدر بجوار الملف', 'the source map next to the file is missing')
    ], B('‏`/assets/…` تعني جذر الموقع. السطر `base: "./"` يصلحها.', '`/assets/…` means the root of the site. The line `base: "./"` repairs it.')),
    O(B('رتّب ما يفعله مجمّع مثل Vite عند `build`.', 'Put in order what a bundler such as Vite does at a `build`.'), [
      B('يقرأ ملف البداية', 'it reads the first file'),
      B('يتبع كل `import`', 'it follows each `import`'),
      B('يترك ما لا يستعمله أحد', 'it leaves out what nobody uses'),
      B('يصغّر ما بقي', 'it makes the rest small'),
      B('يكتب `dist` وبصمة في كل اسم', 'it writes `dist`, with a fingerprint in each name')
    ], B('يجب أن يعرف كل شيء قبل أن يعرف ما الذي يُترك.', 'It has to know everything before it knows what can be left out.'))
  ]
};
