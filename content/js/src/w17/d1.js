// JavaScript week 17, day 1 — a tool with a name and commands: one tool with several commands, where a setting comes from, output for the eye and for a file, a name of its own with npm, and errors that help.
// Checked 2027-01-02 in Node 24 and npm 11 on Windows 11. styleText gives plain text when the output is not a screen, and npm install -g of your own folder takes nothing from the internet.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أداة لها اسم وأوامر', 'A tool with a name and commands'),
  goal: B('تجمع برامجك الصغيرة في أداة واحدة لها أوامر ومساعدة، تعرف من أين جاء كل إعداد، وتعمل باسمها من أي مجلد.',
        'You gather your small programs into one tool with commands and help, which knows where each setting came from, and works by its name from any folder.'),
  learn: [
    L(B('أداة واحدة، وأوامر كثيرة', 'One tool, several commands'),
      B('عندك خمسة ملفات: ‏`add-order.mjs` و`list-orders.mjs` و`month-report.mjs`، وكل منها يقرأ الإعدادات بطريقته. بعد شهر لا يذكر أحد أيها لأي شيء.\n\nالأدوات الكبيرة اسم واحد بعده **أمر فرعي** (subcommand): ‏`git status`، و`npm install`. واصنع أنت مثلها:\n\n```text\nmokha add --name Reem --bags 2\nmokha list --month 2027-01\nmokha help add\n```\n\n**الأوامر كائن، وكل أمر يقول كل شيء عن نفسه:**\n\n```js\nconst commands = {\n  add:  { about: "add an order",       options: { name: { type: "string" }, bags: { type: "string" } }, run: addOrder },\n  list: { about: "the orders of a month", options: { month: { type: "string", short: "m" } },           run: listOrders }\n};\n```\n\nوالكود الذي يختار لا يتغيّر حين تضيف أمراً:\n\n```js\nconst [name, ...rest] = process.argv.slice(2);\nconst command = commands[name];\nconst { values, positionals } = parseArgs({ args: rest, options: command.options, allowPositionals: true });\nawait command.run(values, positionals);\n```\n\n‏`args: rest` مهمة: بدونها تقرأ `parseArgs` الأمر كله، ومنه الكلمة `add`.\n\n**والمساعدة تُبنى من الكائن نفسه.** نص مساعدة مكتوب بيدك يشيخ: تضيف خياراً ولا تضيفه هناك. أما `about` فأمامك حين تكتب الأمر.\n\n**وانتبه:** ‏`commands["constructor"]` ليست `undefined`! كل كائن له أسماء ورثها. اسأل بـ`Object.hasOwn(commands, name)`.',
        'You have five files, `add-order.mjs`, `list-orders.mjs`, `month-report.mjs` and so on, and each reads its settings in its own way. After a month nobody remembers which one is for what.\n\nLarge tools have one name, and a **subcommand** after it: `git status`, `npm install`. Make yours like that:\n\n```text\nmokha add --name Reem --bags 2\nmokha list --month 2027-01\nmokha help add\n```\n\n**The commands are an object, and each command says all about itself:**\n\n```js\nconst commands = {\n  add:  { about: "add an order",       options: { name: { type: "string" }, bags: { type: "string" } }, run: addOrder },\n  list: { about: "the orders of a month", options: { month: { type: "string", short: "m" } },           run: listOrders }\n};\n```\n\nAnd the code that chooses does not change when you add one:\n\n```js\nconst [name, ...rest] = process.argv.slice(2);\nconst command = commands[name];\nconst { values, positionals } = parseArgs({ args: rest, options: command.options, allowPositionals: true });\nawait command.run(values, positionals);\n```\n\nThe `args: rest` matters: without it `parseArgs` reads the whole command, with the word `add` in it.\n\n**And the help is built from the same object.** A help text that you type by hand grows old: you add an option, and forget it there. But `about` is in front of you when you write the command.\n\n**And mind this:** `commands["constructor"]` is not `undefined`! Each object has names that it inherited. Ask with `Object.hasOwn(commands, name)`.'),
      `import { parseArgs } from "node:util";

const orders = [{ name: "Reem", bags: 2, month: "2027-01" }, { name: "Fahad", bags: 1, month: "2026-12" }];
const commands = {
  add: { about: "add an order", options: { name: { type: "string" }, bags: { type: "string", default: "1" } },
    run: ({ name, bags }) => { orders.push({ name, bags: Number(bags), month: "2027-01" }); return \`added \${bags} for \${name}\`; } },
  list: { about: "the orders of a month", options: { month: { type: "string", short: "m" } },
    run: ({ month }) => orders.filter(order => !month || order.month === month).map(order => \`\${order.name} \${order.bags}\`).join(", ") }
};
const help = () => Object.entries(commands).map(([name, { about, options }]) =>
  \`  \${name.padEnd(6)}\${about.padEnd(24)}\${Object.keys(options).map(option => \`--\${option}\`).join(" ")}\`).join("\\n");

function tool(argv) {
  const [name = "help", ...rest] = argv;
  if (name === "help") return help();
  if (!Object.hasOwn(commands, name)) return \`there is no command \${name}\`;
  const { values } = parseArgs({ args: rest, options: commands[name].options });
  return commands[name].run(values);
}
for (const line of ["", "add --name Maha --bags 3", "list -m 2027-01", "constructor"]) console.log(\`> mokha \${line}\\n\${tool(line.split(" ").filter(Boolean))}\`);`,
      B('كتبت `switch` فيها اثنا عشر أمراً، ونص المساعدة في ملف آخر. بعد سنة كانت فيه ثلاثة أوامر لا وجود لها.', 'You wrote a `switch` with twelve commands, and the help in another file. After a year it named three commands that no longer existed.'), { node: 1 }),
    L(B('من أين جاءت هذه القيمة؟', 'Where did this value come from?'),
      B('المجلد الذي تعمل عليه الأداة يمكن أن يُكتب في أربعة أماكن. **فمن يغلب؟** في كل الأدوات تقريباً الترتيب نفسه، من الأقرب إلى يدك إلى الأبعد:\n\n| | المكان | لمن؟ |\n| --- | --- | --- |\n| 1 | خيار في الأمر: ‏`--to backup` | هذه المرة فقط |\n| 2 | متغير بيئة: ‏`MOKHA_TO` | هذه النافذة، أو هذا الخادم |\n| 3 | ملف إعدادات | هذا المشروع أو هذا الشخص |\n| 4 | القيمة المعتادة في الكود | لمن لم يقل شيئاً |\n\n```js\nconst to = values.to ?? process.env.MOKHA_TO ?? file.to ?? "orders";\n```\n\n**‏`??` وليست `||`.** خيار قيمته `false` أو `0` قيمة قالها أحدهم. و`||` تتجاوزها وكأنه لم يقل شيئاً.\n\n**ولا تضع `default` داخل `parseArgs` لخيار له مكان آخر.** معها لا تعرف هل كتبه أحد، فلا يصل الدور أبداً إلى الملف.\n\n**ثلاث عادات:**\n\n- كل ما يأتي من البيئة نص. ‏`MOKHA_DRY=false` نص غير فارغ، فهو صحيح في `if`.\n- **المفاتيح السرية لا تكون خياراً.** ما يُكتب في الأمر يبقى في تاريخ النافذة، ويراه كل من يعرض برامج الجهاز. ضعها في البيئة أو في `.env`.\n- أمر `mokha config` يطبع كل إعداد **ومن أين جاء**. يوفر ساعة من «لكني غيّرته!».',
        'The folder that the tool works on can be written in four places. **So who wins?** In nearly all tools the order is the same, from the one nearest to your hand to the farthest:\n\n| | The place | For whom? |\n| --- | --- | --- |\n| 1 | an option in the command: `--to backup` | this time only |\n| 2 | an environment variable: `MOKHA_TO` | this window, or this server |\n| 3 | a settings file | this project, or this person |\n| 4 | the usual value in the code | for those who said nothing |\n\n```js\nconst to = values.to ?? process.env.MOKHA_TO ?? file.to ?? "orders";\n```\n\n**It is `??`, and not `||`.** An option with the value `false` or `0` is something that a person said. And `||` passes over it as if nothing was said.\n\n**And put no `default` into `parseArgs` for an option that has another place.** With it you cannot tell whether anybody typed it, so the file never gets its turn.\n\n**Three habits:**\n\n- All that comes from the environment is text. `MOKHA_DRY=false` is a text that is not empty, so it is true in an `if`.\n- **A secret key is never an option.** What is typed in a command stays in the history of the window, and everyone who lists the programs of the computer can see it. Put it into the environment or a `.env`.\n- A command `mokha config` prints each setting **and where it came from**. It saves an hour of “but I changed it!”.'),
      `const usual = { to: "orders", top: 5, dry: false };
const asBool = text => text === undefined ? undefined : text === "true" || text === "1";

function settle(values, env, file) {
  const places = [
    ["the command", values],
    ["the environment", { to: env.MOKHA_TO, top: env.MOKHA_TOP && Number(env.MOKHA_TOP), dry: asBool(env.MOKHA_DRY) }],
    ["mokha.json", file],
    ["the usual", usual]
  ];
  return Object.keys(usual).map(name => {
    const [from, box] = places.find(([, box]) => box[name] !== undefined);
    return { name, value: box[name], from };
  });
}
for (const { name, value, from } of settle({ top: 0 }, { MOKHA_TO: "D:/copy", MOKHA_DRY: "false" }, { to: "backup", dry: true })) {
  console.log(\`\${name.padEnd(4)}= \${String(value).padEnd(8)} from \${from}\`);
}
console.log("with || the 0 is lost:", 0 || 5, "| with ?? it stays:", 0 ?? 5);`,
      B('الخيار `--limit 0` معناه «لا ترسل شيئاً». كتبت `values.limit || 100`، فأرسلت الأداة مئة رسالة.', 'The option `--limit 0` means “send nothing”. You wrote `values.limit || 100`, and the tool sent a hundred messages.'), { node: 1 }),
    L(B('مخرج للعين، ومخرج للملف', 'Output for the eye, and for a file'),
      B('الأداة نفسها يقرؤها إنسان على شاشة، ويقرؤها غداً ملف أو برنامج. والشاشة تحب الألوان، والملف تفسده: اللون حروف خفية مثل `\\u001b[32m`.\n\n**Node تعرف الفرق عنك:**\n\n```js\nimport { styleText } from "node:util";\nconsole.log(styleText("green", "ok"));\n```\n\nعلى الشاشة أخضر. ومع `> out.txt` نص عادي بلا أي حرف خفي (جرّبناها). وتحترم أيضاً `NO_COLOR`، وهو متغير يضعه من لا يريد الألوان. **ولما تكتبه على `stderr`** قل ذلك: ‏`styleText("red", "no", { stream: process.stderr })`.\n\n**ولا تجعل اللون وحده يقول المعنى.** من لا يميز الأحمر من الأخضر، ومن يقرأ الملف، يحتاج إلى كلمة: ‏`ok` و`FAILED`.\n\n**والجدول:** اعرف أطول قيمة في كل عمود، ثم `padEnd` للنص و`padStart` للأرقام. ومسافتان بين الأعمدة. و`padEnd` تعدّ الحروف لا العرض، فكلمة فيها تشكيل أو رمز تعبيري تزيح سطرها قليلاً.\n\n**وسطر التقدم** يكتب فوق نفسه بـ`\\r`. هذا للشاشة فقط، فاسأل أولاً:\n\n```js\nconst show = process.stderr.isTTY\n  ? text => process.stderr.write(`\\r${text.padEnd(60)}`)      // on a screen: one line that changes\n  : () => {};                                                     // in a log: nothing, or one line in each hundred\n```\n\n‏`isTTY` صحيحة على شاشة، و`undefined` في ملف أو أنبوب أو في برنامج مجدول.\n\n**وفي القناة الأولى `--json`** لمن يريد البيانات. الجدول يتغيّر شكله مع ذوقك، والبرامج التي تقرؤه تنكسر.',
        'The same tool is read by a person on a screen, and tomorrow by a file or a program. A screen likes colours, and a file is spoiled by them: a colour is made of hidden letters, such as `\\u001b[32m`.\n\n**Node knows the difference for you:**\n\n```js\nimport { styleText } from "node:util";\nconsole.log(styleText("green", "ok"));\n```\n\nOn the screen it is green. With a `> out.txt` it is plain text without one hidden letter (we tried it). It also respects `NO_COLOR`, a variable set by those who want no colours. **And for what you write to `stderr`,** say so: `styleText("red", "no", { stream: process.stderr })`.\n\n**And do not let the colour alone carry the meaning.** Those who cannot tell red from green, and those who read the file, need a word: `ok` and `FAILED`.\n\n**And a table:** find the longest value of each column, and then use `padEnd` for text and `padStart` for numbers, with two spaces between the columns. `padEnd` counts letters and not width, so a word with vowel marks or an emoji moves its line a little.\n\n**And a line of progress** writes over itself with a `\\r`. That is for a screen only, so ask first:\n\n```js\nconst show = process.stderr.isTTY\n  ? text => process.stderr.write(`\\r${text.padEnd(60)}`)      // on a screen: one line that changes\n  : () => {};                                                     // in a log: nothing, or one line in each hundred\n```\n\n`isTTY` is true on a screen, and `undefined` in a file, in a pipe, or in a program that a scheduler started.\n\n**And for those who want the data there is `--json`.** The look of a table changes with your taste, and programs that read it break.'),
      `import { styleText } from "node:util";

const orders = [{ name: "Reem", product: "House blend", sum: 184 }, { name: "Abu Ali", product: "Brava grinder", sum: 1260 }, { name: "Maha", product: "Decaf", sum: 99.5 }];

function table(rows) {
  const names = Object.keys(rows[0]), isNumber = name => typeof rows[0][name] === "number";
  const text = (row, name) => isNumber(name) ? row[name].toFixed(2) : row[name];
  const width = name => Math.max(name.length, ...rows.map(row => text(row, name).length));
  const line = get => names.map(name => isNumber(name) ? get(name).padStart(width(name)) : get(name).padEnd(width(name))).join("  ").trimEnd();
  return [line(name => name), ...rows.map(row => line(name => text(row, name)))].join("\\n");
}
console.log(table(orders));

const forced = styleText("green", "ok", { validateStream: false });            // as on a screen
console.log("a colour is hidden letters:", JSON.stringify(forced), "length", forced.length);
console.log("here the output is no screen:", JSON.stringify(styleText("green", "ok")), "| isTTY:", process.stdout.isTTY);`,
      B('السجل فيه عشرة آلاف سطر `\\r 37%`. الأداة عملت ليلاً، ولم تسأل هل أمامها شاشة.', 'The log has ten thousand lines of `\\r 37%`. The tool ran at night, and did not ask whether there was a screen.'), { node: 1 }),
    L(B('اسم يعمل من أي مكان', 'A name that works anywhere'),
      B('‏`node E:/tools/mokha/mokha.mjs list` طويل. اجعله `mokha list`. ثلاث خطوات:\n\n**1. السطر الأول من الملف:**\n\n```js\n#!/usr/bin/env node\n```\n\nيقول لـLinux وmacOS أي برنامج يقرأ الملف. وWindows يتركه، وNode تتجاهله.\n\n**2. في `package.json`:**\n\n```json\n{ "name": "mokha-tools", "version": "1.0.0", "type": "module", "bin": { "mokha": "mokha.mjs" } }\n```\n\n**3. في مجلد المشروع:**\n\n```text\nnpm install -g .\n```\n\nلا ينزّل شيئاً: يضع باباً باسم `mokha` يشير إلى مجلدك. جرّبناه بلا إنترنت. وأي تغيير في الملف يعمل في الحال، فالباب يشير ولا ينسخ. ولإزالته: ‏`npm uninstall -g mokha-tools`.\n\n**وهذا يغيّر سؤال «أين؟».** الأداة الآن تُكتب من أي مجلد. فأين تضع ما تحتفظ به؟\n\n| الشيء | المكان |\n| --- | --- |\n| ملف يذكره المستخدم | من حيث يقف |\n| قالب يأتي مع الأداة | ‏`import.meta.dirname` |\n| دفترها وإعدادات صاحبها | مجلد في بيته: ‏`join(homedir(), ".mokha")` |\n\n**لا تكتب في مجلد الأداة:** تحديثها قد يمسحه، وعلى خادم قد لا يُسمح لك بالكتابة فيه.\n\n**و`--version`** تقرأ من `package.json`، ولا تُكتب مرتين:\n\n```js\nconst { version } = JSON.parse(await readFile(join(import.meta.dirname, "package.json"), "utf8"));\n```',
        '`node E:/tools/mokha/mokha.mjs list` is long. Make it `mokha list`. There are three steps:\n\n**1. The first line of the file:**\n\n```js\n#!/usr/bin/env node\n```\n\nIt tells Linux and macOS which program reads the file. Windows leaves it alone, and Node skips it.\n\n**2. In `package.json`:**\n\n```json\n{ "name": "mokha-tools", "version": "1.0.0", "type": "module", "bin": { "mokha": "mokha.mjs" } }\n```\n\n**3. In the folder of the project:**\n\n```text\nnpm install -g .\n```\n\nIt downloads nothing: it puts up a door called `mokha` that points to your folder. We tried it without the internet. And each change in the file works at once, as the door points and does not copy. To take it away: `npm uninstall -g mokha-tools`.\n\n**And this changes the question “where?”.** The tool is now called from any folder. So where does it keep its things?\n\n| The thing | The place |\n| --- | --- |\n| a file that the user names | from where they stand |\n| a template that comes with the tool | `import.meta.dirname` |\n| its notebook, and the settings of its owner | a folder in their home: `join(homedir(), ".mokha")` |\n\n**Do not write into the folder of the tool:** an update may wipe it, and on a server you may not be allowed to write there.\n\n**And `--version`** is read from `package.json`, and not typed twice:\n\n```js\nconst { version } = JSON.parse(await readFile(join(import.meta.dirname, "package.json"), "utf8"));\n```'),
      `import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const home = await mkdtemp(join(tmpdir(), "home-"));                       // in your tool: homedir()
const folder = join(home, ".mokha"), path = join(folder, "settings.json");

async function readSettings() {
  try { return JSON.parse(await readFile(path, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return {}; throw error; }       // the first time there is nothing
}
async function set(name, value) {
  const next = { ...await readSettings(), [name]: value };
  await mkdir(folder, { recursive: true });
  await writeFile(path, JSON.stringify(next, null, 2));
}
console.log("the first day:", await readSettings());
await set("branch", "Olaya");
await set("top", 3);
console.log("after two commands:", await readSettings());
await rm(home, { recursive: true, force: true });`,
      B('وضعت الأداة دفترها بجانب الكود. وفي أول تحديث بدأ العدّ من الصفر، وأُرسلت فواتير سنة كاملة من جديد.', 'The tool kept its notebook next to the code. With the first update the count began at zero, and the invoices of a whole year were sent again.'), { node: 1 }),
    L(B('خطأ يقول ماذا تفعل الآن', 'An error that says what to do now'),
      B('قارن بين اثنين:\n\n```text\nError: ENOENT: no such file or directory, open \'C:\\mokha\\olaya.csv\'\n    at async open (node:internal/fs/promises:639:25)\n\nI cannot find olaya.csv in C:\\mokha.\nIs it in another folder? Name it like this: mokha import D:/files/olaya.csv\n```\n\nالأولى لك أنت وأنت تبرمج. والثانية لمن يستعمل الأداة. **رسالة جيدة فيها ثلاثة أشياء: ماذا حدث، وأين، وماذا تفعل الآن.**\n\n**وفرّق بين نوعين:**\n\n- **خطأ متوقع:** ملف غير موجود، أو رقم خاطئ، أو شبكة مقطوعة. سطر واضح، ورقم خروج، بلا مكدس.\n- **خطأ في كودك أنت:** ‏`TypeError: x is not a function`. هنا المكدس هو الفائدة كلها. **لا تخفه.**\n\nميّزهما بعلامة تضعها أنت على الأخطاء المتوقعة:\n\n```js\nconst problem = (text, next) => Object.assign(new Error(text), { expected: true, next });\n\ncatch (error) {\n  if (error.expected) console.error(`${error.message}\\n${error.next ?? ""}`);\n  else console.error(error);                       // ours to repair: show everything\n  process.exitCode = 1;\n}\n```\n\n**ومن أخطأ حرفاً واحداً** تكفيه كلمة: ‏`there is no command lsit. Did you mean list?`. لا تنفّذ ما ظننته! اقترح، ودعه يكتب.\n\n**واقرأ رسائلك مرة في الشهر كأنك لم تكتب الأداة.** شغّل كل أمر خطأً عن عمد: بلا ملف، وبرقم سالب، وبلا شبكة. دقائق قليلة، وهي ما يتذكره الناس من أداتك.',
        'Compare these two:\n\n```text\nError: ENOENT: no such file or directory, open \'C:\\mokha\\olaya.csv\'\n    at async open (node:internal/fs/promises:639:25)\n\nI cannot find olaya.csv in C:\\mokha.\nIs it in another folder? Name it like this: mokha import D:/files/olaya.csv\n```\n\nThe first is for you while you program. The second is for those who use the tool. **A good message has three things: what happened, where, and what to do now.**\n\n**And keep two kinds apart:**\n\n- **An error that you expect:** a file that is not there, a wrong number, a network that is down. One clear line and an exit code, without a stack.\n- **A mistake in your own code:** `TypeError: x is not a function`. Here the stack is all the use there is. **Do not hide it.**\n\nTell them apart by a mark that you put on those you expect:\n\n```js\nconst problem = (text, next) => Object.assign(new Error(text), { expected: true, next });\n\ncatch (error) {\n  if (error.expected) console.error(`${error.message}\\n${error.next ?? ""}`);\n  else console.error(error);                       // ours to repair: show everything\n  process.exitCode = 1;\n}\n```\n\n**And for one letter that was mistyped** a word is enough: `there is no command lsit. Did you mean list?`. Do not run what you guessed! Propose it, and let them type.\n\n**And read your messages once a month as if you had not written the tool.** Run each command wrongly on purpose: without a file, with a negative number, without a network. It takes a few minutes, and it is what people remember of your tool.'),
      `import { readFile } from "node:fs/promises";
import { resolve, dirname, basename } from "node:path";

const problem = (text, next) => Object.assign(new Error(text), { expected: true, next });

async function importFile(name) {
  if (!name) throw problem("Which file?", "Name it: mokha import olaya.csv");
  let text;
  try { text = await readFile(name, "utf8"); }
  catch (error) {
    if (error.code === "ENOENT") throw problem(\`I cannot find \${basename(name)}\`, "Is it in another folder? Name the whole path: mokha import D:/files/olaya.csv");
    throw error;
  }
  return text.spilt("\\n").length;                          // a mistake of ours
}
for (const name of [undefined, "olaya.csv", "here.csv"]) {
  try { console.log(await importFile(name)); }
  catch (error) {
    if (error.expected) console.log(\`- \${error.message}\\n  \${error.next}\`);
    else console.log(\`- OUR MISTAKE: \${error.message}, and the stack has \${error.stack.split("\\n").length > 1 ? "the line" : "nothing"}\`);
  }
}`,
      B('أمسكت كل خطأ وكتبت «حدث خطأ، حاول لاحقاً». حاول الناس لاحقاً ثلاثة أسابيع، وكان في الكود حرف ناقص.', 'You caught each error and wrote “something went wrong, try later”. People tried later for three weeks, and a letter was missing in the code.'), { node: 1, files: { 'here.csv': 'id\n1\n' } })
  ],
  practice: [
    P('حوّل ثلاثة ملفات كتبتها في الأسابيع الماضية إلى أداة واحدة لها ثلاثة أوامر.', 'Turn three files of yours from the past weeks into one tool with three commands.', '‏`node mokha.mjs` وحدها تعرض الأوامر الثلاثة وما يفعله كل منها.', '`node mokha.mjs` alone shows the three commands and what each of them does.'),
    P('أضف أمراً رابعاً. كم مكاناً غيّرت في الملف؟', 'Add a fourth command. How many places in the file did you change?', 'مكان واحد: سطر في `commands`. إن كانت أكثر فالمساعدة أو الاختيار مكتوب بيدك.', 'One place: a line in `commands`. If there were more, the help or the choice is typed by hand.'),
    P('ضع قيمة `to` في الأماكن الأربعة، وامحها واحداً بعد واحد من الأعلى.', 'Put a value for `to` into all four places, and take them away one by one from the top.', '‏`mokha config` يقول في كل مرة مكاناً مختلفاً.', '`mokha config` names a different place each time.'),
    P('اطبع جدولك على الشاشة، ثم إلى ملف بـ`>`، وافتح الملف في محررك.', 'Print your table on the screen, then into a file with a `>`, and open the file in your editor.', 'ألوان على الشاشة، ولا حرف غريب في الملف.', 'There are colours on the screen, and no strange letter in the file.'),
    P('أعط أداتك اسماً بـ`bin`، وثبّتها من مجلدها، ثم شغّلها من مجلد آخر.', 'Give your tool a name with `bin`, install it from its folder, and then run it from another folder.', 'تجد دفترها، ولا تصنع ملفات في المجلد الذي وقفت فيه.', 'It finds its notebook, and makes no files in the folder where you stand.'),
    P('شغّل كل أمر بخطأ متعمد، واقرأ الرسالة لمن لا يبرمج.', 'Run each command with a mistake on purpose, and read the message to somebody who does not program.', 'يعرف ماذا يكتب بعدها. إن سألك فالرسالة ناقصة.', 'They know what to type next. If they ask you, the message lacks something.')
  ],
  drills: [
    D(B('اكتب `choose(commands, argv)`. بلا كلمات، أو مع `help`: ‏`{ help: true }`. أمر موجود: ‏`{ name, rest }`. وأمر غير موجود: ‏`{ error: "there is no command x" }`. والأسماء الموروثة مثل `constructor` غير موجودة.', 'Write `choose(commands, argv)`. With no words, or with `help`: `{ help: true }`. A command that is there: `{ name, rest }`. One that is not: `{ error: "there is no command x" }`. Inherited names, such as `constructor`, are not there.'),
      `function choose(commands, argv) {
  const name = argv[0];
  if (commands[name]) return { name, rest: argv };
  return { help: true };
}`,
      { test: `const commands = { add: {}, list: {} };
expect(choose(commands, ["add", "--name", "Reem", "x"]), { name: "add", rest: ["--name", "Reem", "x"] }, "a command");
expect(choose(commands, ["list"]), { name: "list", rest: [] }, "nothing after it");
expect([choose(commands, []), choose(commands, ["help"])], [{ help: true }, { help: true }], "help");
expect([choose(commands, ["lsit"]), choose(commands, ["constructor"])], [{ error: "there is no command lsit" }, { error: "there is no command constructor" }], "no such command");` },
      [B('‏`const [name, ...rest] = argv;`', '`const [name, ...rest] = argv;`'), B('‏`Object.hasOwn(commands, name)` لا ترى الأسماء الموروثة.', '`Object.hasOwn(commands, name)` does not see inherited names.')],
      `function choose(commands, argv) {
  const [name, ...rest] = argv;
  if (name === undefined || name === "help") return { help: true };
  if (!Object.hasOwn(commands, name)) return { error: \`there is no command \${name}\` };
  return { name, rest };
}`),
    D(B('اكتب `find(name, places)`: ‏`places` قائمة أزواج `[from, values]` بترتيب القوة. أعد `{ value, from }` من أول مكان فيه الاسم، ولو كانت القيمة `0` أو `false` أو نصاً فارغاً. و`undefined` تعني: لم يقل شيئاً. وإن لم يوجد فارمِ `missing setting: name`.', 'Write `find(name, places)`: `places` is a list of pairs `[from, values]`, the strongest first. Return `{ value, from }` from the first place that has the name, even if the value is `0`, `false` or an empty text. `undefined` means: nothing was said. If there is none, throw `missing setting: name`.'),
      `function find(name, places) {
  for (const [from, values] of places) if (values[name]) return { value: values[name], from };
  return { value: undefined, from: null };
}`,
      { test: `const places = [["command", { limit: 0, to: undefined }], ["env", { to: "", dry: false }], ["file", { limit: 9, to: "x", dry: true, top: 3 }]];
expect(find("limit", places), { value: 0, from: "command" }, "a zero was said");
expect([find("to", places), find("dry", places)], [{ value: "", from: "env" }, { value: false, from: "env" }], "empty and false");
expect(find("top", places), { value: 3, from: "file" }, "only in the file");
let why = ""; try { find("key", places); } catch (error) { why = error.message; }
expect(why, "missing setting: key", "nowhere");` },
      [B('قارن بـ`!== undefined`.', 'Compare with `!== undefined`.'), B('‏`throw` بعد الحلقة: لم نجد في أي مكان.', 'The `throw` comes after the loop: it was in no place.')],
      `function find(name, places) {
  for (const [from, values] of places) if (values[name] !== undefined) return { value: values[name], from };
  throw new Error(\`missing setting: \${name}\`);
}`),
    D(B('اكتب `columns(rows)`: قائمة صفوف، وكل صف قائمة قيم. أعد نصاً: كل عمود بعرض أطول قيمة فيه، والأرقام إلى اليمين والنصوص إلى اليسار، ومسافتان بين الأعمدة، وبلا مسافات في آخر السطر.', 'Write `columns(rows)`: a list of rows, and each row is a list of values. Return a text: each column is as wide as its longest value, numbers stand on the right and texts on the left, there are two spaces between the columns, and none at the end of a line.'),
      `function columns(rows) {
  return rows.map(row => row.join("  ")).join("\\n");
}`,
      { test: `expect(columns([["Reem", 184], ["Abu Ali", 9]]), "Reem     184\\nAbu Ali    9", "a name and a number");
expect(columns([[1, "House blend", 2], [20, "Decaf", 13]]), " 1  House blend   2\\n20  Decaf        13", "three columns");
expect(columns([["a", "long text"], ["bbb", "x"]]), "a    long text\\nbbb  x", "no spaces at the end");
expect(columns([]), "", "no rows");` },
      [B('‏`rows[0].map((_, i) => Math.max(...rows.map(row => String(row[i]).length)))` عرض كل عمود.', '`rows[0].map((_, i) => Math.max(...rows.map(row => String(row[i]).length)))` gives the width of each column.'), B('القائمة الفارغة ليس فيها `rows[0]`. ابدأ بها.', 'An empty list has no `rows[0]`. Begin with that.')],
      `function columns(rows) {
  if (rows.length === 0) return "";
  const widths = rows[0].map((_, i) => Math.max(...rows.map(row => String(row[i]).length)));
  return rows.map(row => row.map((value, i) =>
    typeof value === "number" ? String(value).padStart(widths[i]) : String(value).padEnd(widths[i])
  ).join("  ").trimEnd()).join("\\n");
}`),
    D(B('اكتب `suggest(word, names)`: أعد الاسم الأقرب، أو `null`. المسافة بين كلمتين: عدد الحروف التي لا تجد مثلها في الأخرى، من الجهتين. اقبل مسافة 2 على الأكثر، وعند التساوي خذ الأول. ‏`lsit` و`list` مسافتهما 0.', 'Write `suggest(word, names)`: return the nearest name, or `null`. The distance between two words is the number of letters that find no partner in the other one, counted on both sides. Accept a distance of 2 at the most, and with two equal ones take the first. `lsit` and `list` have a distance of 0.'),
      `function suggest(word, names) {
  return names.find(name => name[0] === word[0]) ?? null;
}`,
      { test: `const names = ["add", "list", "report", "config"];
expect([suggest("lsit", names), suggest("reprot", names), suggest("ad", names), suggest("listt", names)], ["list", "report", "add", "list"], "small slips");
expect(suggest("delete", names), null, "nothing is near");
expect(suggest("lost", ["last", "list", "lost-and-found"]), "last", "two are equally near: the first");
expect(suggest("configs", ["copy", "config"]), "config", "not by the first letter alone");` },
      [B('حوّل الاسم إلى قائمة حروف، واحذف منها كل حرف تجده في الكلمة. عدّ ما لم تجد وما بقي.', 'Turn the name into a list of letters, and take out each letter that you find in the word. Count those not found, and those left.'), B('‏`indexOf` ثم `splice(i, 1)` تحذف حرفاً واحداً فقط.', '`indexOf` and then `splice(i, 1)` take out one letter only.')],
      `function suggest(word, names) {
  let best = null, least = 3;
  for (const name of names) {
    const left = [...name];
    let missing = 0;
    for (const letter of word) {
      const i = left.indexOf(letter);
      if (i < 0) missing += 1; else left.splice(i, 1);
    }
    if (missing + left.length < least) { least = missing + left.length; best = name; }
  }
  return best;
}`),
    D(B('اكتب `bar(done, total, width)`: شريط مثل `[####------] 40%`. عدد الخانات `width`، والمملوءة بالتقريب إلى الأسفل، والنسبة أيضاً. فلا يقول 100% قبل أن ينتهي فعلاً. و`total` صفر: ‏`[##########] 100%`. ولا يتجاوز 100%.', 'Write `bar(done, total, width)`: a bar such as `[####------] 40%`. It has `width` places, and the filled ones are rounded down, and so is the percentage, so that it does not say 100% before it is done. A `total` of zero is `[##########] 100%`. It never goes over 100%.'),
      `function bar(done, total, width) {
  const part = done / total;
  return \`[\${"#".repeat(Math.round(part * width)).padEnd(width, "-")}] \${Math.round(part * 100)}%\`;
}`,
      { test: `expect(bar(4, 10, 10), "[####------] 40%", "four of ten");
expect(bar(999, 1000, 10), "[#########-] 99%", "nearly done is not done");
expect([bar(0, 7, 4), bar(7, 7, 4)], ["[----] 0%", "[####] 100%"], "the two ends");
expect([bar(0, 0, 10), bar(12, 10, 5)], ["[##########] 100%", "[#####] 100%"], "nothing to do, and more than planned");` },
      [B('‏`0 / 0` هي `NaN`. اسأل عن `total === 0` أولاً.', '`0 / 0` is `NaN`. Ask for `total === 0` first.'), B('‏`Math.min(1, done / total)`، ثم `Math.floor` في المكانين.', '`Math.min(1, done / total)`, and then `Math.floor` in both places.')],
      `function bar(done, total, width) {
  const part = total === 0 ? 1 : Math.min(1, done / total);
  return \`[\${"#".repeat(Math.floor(part * width)).padEnd(width, "-")}] \${Math.floor(part * 100)}%\`;
}`)
  ],
  code: [
    C(B('‏mokha.mjs: هيكل أداة لها أوامر', 'mokha.mjs: the frame of a tool with commands'), `#!/usr/bin/env node
// mokha.mjs      add a command by adding one entry to \`commands\`, and nothing else
import { parseArgs } from "node:util";

const problem = (text, next = "", code = 1) => Object.assign(new Error(text), { expected: true, next, code });

const commands = {
  hello: {
    use: "hello [name]", about: "greet somebody, as a trial",
    options: { loud: { type: "boolean", short: "l" } },
    run: async ({ loud }, [name = "you"]) => loud ? \`HELLO \${name.toUpperCase()}!\` : \`Hello \${name}\`
  }
};

const list = () => \`Usage: mokha <command> [options]\\n\\n\${Object.values(commands).map(({ use, about }) => \`  \${use.padEnd(20)}\${about}\`).join("\\n")}\\n\\nmokha help <command> shows its options\`;
const details = ({ use, about, options }) => [\`Usage: mokha \${use}\`, about, "", ...Object.entries(options).map(([name, { short, type }]) => \`  \${short ? \`-\${short}, \` : "    "}--\${name}\${type === "string" ? " <value>" : ""}\`)].join("\\n");

async function main([name = "help", ...rest]) {
  if (["help", "--help", "-h"].includes(name)) return Object.hasOwn(commands, rest[0] ?? "") ? details(commands[rest[0]]) : list();
  if (!Object.hasOwn(commands, name)) throw problem(\`there is no command \${name}\`, "See them all with: mokha help", 2);
  const command = commands[name];
  let parsed;
  try { parsed = parseArgs({ args: rest, options: { ...command.options, help: { type: "boolean", short: "h" } }, allowPositionals: true }); }
  catch (error) { throw problem(error.message, details(command), 2); }
  return parsed.values.help ? details(command) : command.run(parsed.values, parsed.positionals);
}

try {
  const result = await main(process.argv.slice(2));
  if (result !== undefined) console.log(result);
} catch (error) {
  if (error.expected) console.error([error.message, error.next].filter(Boolean).join("\\n"));
  else console.error(error);                                    // a mistake of ours: show everything
  process.exitCode = error.code > 0 ? error.code : 1;
}`, { node: 1, args: ['hello', 'Reem', '--loud'] })
  ],
  words: [
    W('subcommand', 'كلمة بعد اسم الأداة تختار ما تفعله', 'the word after the name of a tool that chooses what it does', 'In git status, status is the subcommand.'),
    W('fallback value', 'قيمة نأخذها حين لم يقل أحد شيئاً', 'the value that we take when nobody said anything', 'The fallback value of --to is orders.'),
    W('home folder', 'مجلد المستخدم، وفيه إعداداته', 'the folder of a user, with their settings', 'The tool keeps its notebook in the home folder.'),
    W('global install', 'تثبيت أداة تعمل من كل مجلد', 'an install that makes a tool work from every folder', 'After a global install, type mokha anywhere.'),
    W('suggestion', 'اقتراح لمن أخطأ في كتابة كلمة', 'what you propose when somebody mistyped a word', 'The suggestion was right, and I typed list.'),
    W('progress bar', 'شريط يمتلئ ليقول كم بقي', 'a bar that fills up to say how much is left', 'Show a progress bar only on a screen.')
  ],
  read: [
    R('Node.js: util.styleText', 'https://nodejs.org/api/util.html#utilstyletextformat-text-options', 'أسماء الألوان، ومتى تعيد نصاً عادياً.', 'The names of the colours, and when it returns plain text.'),
    R('npm: bin', 'https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#bin', 'كيف يصير ملف في مشروعك أمراً له اسم.', 'How a file of your project becomes a command with a name.')
  ],
  challenge: B('اصنع أداة `mokha` لها خمسة أوامر على ملف طلبات واحد في مجلد البيت: ‏`add` و`list` و`pay` و`report` و`config`. لكل أمر مساعدته، و`list` تعرف `--json`. ثم أعطها لشخص لم يرها، وقل له جملة واحدة: «أضف طلباً لريم، ثم أخبرني كم دفع الناس هذا الشهر». لا تساعده. اكتب كل مرة توقف فيها: هذه قائمة عمل الأسبوع القادم.',
        'Make a tool `mokha` with five commands on one file of orders in the home folder: `add`, `list`, `pay`, `report` and `config`. Each has its own help, and `list` knows `--json`. Then give it to somebody who has not seen it, and say one sentence: “Add an order for Reem, and then tell me how much was paid this month.” Do not help. Write down each time they stop: that is the list of work for next week.'),
  quiz: [
    T(B('في الأمر `--limit 0` صار `limit` صفراً. ماذا يُطبع؟\n\n```js\nconst limit = 0;\nconsole.log(limit || 100);\n```', 'With `--limit 0` the `limit` is a zero. What is printed?\n\n```js\nconst limit = 0;\nconsole.log(limit || 100);\n```'), ['100'], B('الصفر قاله إنسان، و`||` تجاوزته. اكتب `??` في الإعدادات.', 'A person said the zero, and `||` passed over it. Write `??` for settings.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst commands = { add: 1 };\nconsole.log(typeof commands["constructor"]);\n```', 'What is printed?\n\n```js\nconst commands = { add: 1 };\nconsole.log(typeof commands["constructor"]);\n```'), ['function'], B('كل كائن ورث أسماء. لذلك نسأل بـ`Object.hasOwn`.', 'Each object has inherited names. That is why we ask with `Object.hasOwn`.'), {}),
    T(B('أي خاصية في `process.stderr` تقول إن أمامك شاشة؟', 'Which property of `process.stderr` says that there is a screen?'), ['isTTY', 'process.stderr.isTTY'], B('مع ملف أو أنبوب أو جدولة تكون `undefined`.', 'With a file, a pipe or a scheduler it is `undefined`.'), {}),
    Q(B('القيمة موجودة في الخيار وفي البيئة وفي الملف. من يغلب؟', 'The value is in the option, in the environment and in the file. Which one wins?'), [
      B('الخيار', 'the option'),
      B('البيئة', 'the environment'),
      B('الملف', 'the file'),
      B('آخر ما تغيّر', 'the one that changed last')
    ], B('الأقرب إلى يد من يكتب الأمر الآن هو الذي يقصده.', 'What is nearest to the hand that types now is what the person means.')),
    Q(B('أين تضع الأداة دفترها؟', 'Where does a tool keep its notebook?'), [
      B('في مجلد بيت المستخدم', 'in the home folder of the user'),
      B('بجانب كود الأداة', 'next to the code of the tool'),
      B('حيث وقف من كتب الأمر', 'where the one who typed stood'),
      B('في المجلد المؤقت', 'in the temp folder')
    ], B('مجلد الكود قد يمسحه التحديث، والمؤقت يمسحه النظام.', 'An update may wipe the folder of the code, and the system wipes the temp folder.')),
    Q(B('لماذا لا يكون المفتاح السري خياراً في الأمر؟', 'Why is a secret key never an option of the command?'), [
      B('يبقى في تاريخ الأوامر', 'it stays in the history of commands'),
      B('‏`parseArgs` لا تقبل نصاً طويلاً', '`parseArgs` takes no long text'),
      B('الخيارات تُطبع دائماً', 'options are always printed'),
      B('الخيار أضعف من الملف', 'an option is weaker than a file')
    ], B('ويراه أيضاً من يعرض قائمة البرامج العاملة على الجهاز.', 'It can also be seen by whoever lists the running programs of the computer.')),
    Q(B('جاء `TypeError: x is not a function` من أداتك. ماذا تعرض؟', 'Your tool gets a `TypeError: x is not a function`. What do you show?'), [
      B('الخطأ كاملاً مع المكدس', 'the whole error with its stack'),
      B('«حاول لاحقاً» فقط', 'only “try later”'),
      B('لا شيء، ورقم الخروج 0', 'nothing, and the exit code 0'),
      B('نص المساعدة', 'the help text')
    ], B('هذا خطأ في كودك، والمكدس يقول السطر. وما تتوقعه فقط يكون سطراً واحداً.', 'This is a mistake in your code, and the stack tells the line. Only what you expect becomes one line.')),
    Q(B('بعد `npm install -g .` غيّرت سطراً في الملف. ماذا تفعل ليعمل؟', 'After an `npm install -g .` you change a line of the file. What do you do to make it work?'), [
      B('لا شيء، يعمل في الحال', 'nothing, it works at once'),
      B('أثبّتها من جديد', 'I install it again'),
      B('أرفعها إلى متجر npm', 'I publish it in the npm store'),
      B('أعيد تشغيل الجهاز', 'I restart the computer')
    ], B('التثبيت من مجلد يصنع إشارة إليه، وليس نسخة منه.', 'An install from a folder makes a pointer to it, and not a copy.')),
    O(B('رتّب الأماكن من الأقوى إلى الأضعف.', 'Put the places in order, from the strongest to the weakest.'), [
      B('خيار في الأمر', 'an option in the command'),
      B('متغير بيئة', 'an environment variable'),
      B('ملف الإعدادات', 'the settings file'),
      B('القيمة المعتادة في الكود', 'the usual value in the code')
    ], B('من «هذه المرة فقط» إلى «لمن لم يقل شيئاً».', 'From “this time only” to “for those who said nothing”.'))
  ]
};
