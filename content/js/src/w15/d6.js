// JavaScript week 15, day 6 — review, the project (a one-file program becomes a project that a colleague can start), and the test of the week.
// The project was checked 2027-01-02 in Node 24 with npm 11: the solution gets 20 of 20, a folder with only the given files gets 0, and each of 76 single mistakes put in on purpose gets less than 20. A fresh copy was installed with npm ci from the practice store and started without a .env.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع يشغّله غيرك', 'Review, and a project that others can start'),
  goal: B('تحوّل برنامجاً من ملف واحد إلى مشروع منظم يشغّله زميل من README وحده، ويطبع ما كان يطبعه حرفاً بحرف.',
        'You turn a program of one file into an orderly project that a colleague starts with the README alone, and that prints what it printed before, letter for letter.'),
  review: [
    B('كل ملف وحدة: أسماؤه له وحده، و`export` تفتح باباً، و`import` تدخل منه. ويعمل مرة واحدة مهما كثر من يستورده.', 'Each file is a module: its names are its own, `export` opens a door, and `import` comes in through it. It runs once, however many files import it.'),
    B('القلب يحسب، والأطراف تلمس العالم. الساعة والملفات و`process` في `main` وحده.', 'The core works things out, and the edges touch the world. The clock, the files and `process` are in `main` alone.'),
    B('‏`package.json` يقول ما يحتاجه المشروع وكيف يُشغّل. ما يحتاجه البرنامج في `dependencies`، وأدواتك أنت في `devDependencies`.', '`package.json` says what the project needs and how to start it. What the program needs is in `dependencies`, and your own tools are in `devDependencies`.'),
    B('‏`^1.1.1` تعني: أو أحدث، حتى قبل 2. وملف القفل يقول ما عندك بالضبط، فمكانه git. و`npm ci` لا يغيّره.', '`^1.1.1` means: or newer, but before 2. The lockfile says exactly what you have, so it belongs in git. And `npm ci` never changes it.'),
    B('الحزمة كود غريب يعمل باسمك. اسأل أولاً هل تحتاج إليها، ثم من كتبها، وماذا يعمل لحظة التثبيت. وضعها خلف ملف واحد.', 'A package is strange code that runs in your name. Ask first whether you need it, then who wrote it, and what runs during the install. And put it behind one file.'),
    B('الإعدادات خارج الكود، وتُفحص كلها في أول ثانية. و`.env` على جهازك وحده، و`.env.example` في git.', 'Settings are outside the code, and are all checked in the first second. `.env` is only on your computer, and `.env.example` is in git.')
  ],
  project: B('**مشروع الأسبوع: ملف واحد يصير مشروعاً.** عند هدى ملف اسمه `old.mjs`، يطبع تقرير الشهر. يعمل منذ سنة، ولا يجرؤ أحد على لمسه: اسم المتجر فيه، ومفتاح خدمة الرسائل فيه، والشهر يُكتب بيد أحدهم كل مرة. وانضم عمر إلى الفريق، وسأل: كيف أشغّله؟ فلم يعرف أحد أن يجيب.\n\n**المطلوب:** أن يشغّله عمر من README وحده في خمس دقائق، **وأن يطبع الأسطر نفسها حرفاً بحرف.**\n\n```text\nreport/\n  old.mjs           given: read it, and do not change it\n  orders.csv        given\n  check.mjs         given: the checker\n  .npmrc            registry=http://localhost:4873/      (the practice store of day two has to be open)\n  package.json      <- all the rest is yours\n  package-lock.json\n  .gitignore   .env   .env.example   README.md\n  src/\n    config.mjs      readConfig(env)\n    money.mjs       withVat and format, from the package mokha-money\n    orders.mjs      readOrders(text)\n    report.mjs      makeReport(orders, { shop, month, top })\n    main.mjs        the only file that touches the world\n```\n\n**المطلوب من كل جزء:**\n\n1. **‏`package.json`:** خاص، ونوعه `module`، وفيه `engines.node`. والأمر `start` يشغّل `src/main.mjs` مع `--env-file-if-exists=.env`، والأمر `check` يشغّل الأداة `mokha-check` على ملفاتك.\n2. **الحزم:** ‏`mokha-money` يحتاجها البرنامج. و`mokha-check` أداة لك أنت. ولا شيء غيرهما. ولا تقبل النسخة `1.1.0`، ففيها عيب، ولا `2.0.0`.\n3. **‏git:** ملف القفل يدخل. و`node_modules` و`.env` لا يدخلان.\n4. **‏`readConfig(env)`** تعيد `{ shop, top, phone, token }` من أربعة إعدادات، كلها مطلوبة:\n\n| الإعداد | القاعدة |\n| --- | --- |\n| `SHOP_NAME` | نص |\n| `TOP` | رقم صحيح من 1 إلى 10 |\n| `MANAGER_PHONE` | ‏`05` وبعدها ثمانية أرقام |\n| `SMS_TOKEN` | نص، ولا تظهر قيمته في أي رسالة |\n\n العيوب كلها في خطأ واحد، وكل عيب باسم إعداده.\n\n5. **‏`readOrders(text)`** تعيد قائمة طلبات: ‏`{ id, date, name, product, bags, price, status }`، و`bags` و`price` رقمان. تتجاهل الأسطر الفارغة، وتقبل ملفاً من Windows. والسطر الناقص أو الذي فيه رقم خاطئ يرمي خطأ فيه رقم السطر في الملف.\n6. **‏`makeReport`** تعيد نصاً، ولا تطبعه. بلا سطر `Message for`.\n7. **‏`main.mjs`** يأخذ الشهر من الأمر: ‏`npm start -- 2026-11`. وبدونه يأخذ آخر شهر في الطلبات. ويعمل من أي مجلد. وإن كان الإعداد ناقصاً يكتب الأسماء على `stderr`، بلا مكدس أخطاء، وينتهي بالرقم 1.\n8. **الملفات الأربعة الأولى قلب:** لا `process` ولا `node:` ولا `console` ولا الساعة. واستيرادها لا يفعل شيئاً. ولا دائرة بينها، ولا `export default`.\n9. **‏README:** ما هو، وكيف يبدأ زميل: ‏`npm ci`، ثم `.env.example`، ثم `npm start`.\n\n**طريقة العمل، وهي أهم من الكود:**\n\n1. احفظ ما يطبعه القديم: ‏`node old.mjs > before.txt`. هذا ميزانك.\n2. ابدأ بـ`package.json` والحزمتين، وشغّل الفاحص.\n3. انقل جزءاً واحداً كل مرة: الطلبات، ثم المال، ثم التقرير، ثم الإعدادات. وبعد كل نقل شغّل الفاحص واحفظ في git.\n\n```bash\nnode registry.mjs\nnode check.mjs\n```\n\nالأمر الأول في نافذة أخرى، ويبقى مفتوحاً. لا تنظر إلى الحل قبل 15 من 20.',
        '**The project of the week: one file becomes a project.** Huda has a file called `old.mjs` that prints the report of the month. It has worked for a year, and nobody dares to touch it: the name of the shop is in it, the key of the message service is in it, and somebody types the month into it each time. Then Omar joined the team and asked: how do I start it? And nobody could say.\n\n**What to do:** Omar has to get it running with the README alone, in five minutes, **and it has to print the same lines, letter for letter.**\n\n```text\nreport/\n  old.mjs           given: read it, and do not change it\n  orders.csv        given\n  check.mjs         given: the checker\n  .npmrc            registry=http://localhost:4873/      (the practice store of day two has to be open)\n  package.json      <- all the rest is yours\n  package-lock.json\n  .gitignore   .env   .env.example   README.md\n  src/\n    config.mjs      readConfig(env)\n    money.mjs       withVat and format, from the package mokha-money\n    orders.mjs      readOrders(text)\n    report.mjs      makeReport(orders, { shop, month, top })\n    main.mjs        the only file that touches the world\n```\n\n**What each part has to do:**\n\n1. **`package.json`:** private, of the type `module`, and with `engines.node`. The command `start` runs `src/main.mjs` with `--env-file-if-exists=.env`, and the command `check` runs the tool `mokha-check` on your files.\n2. **The packages:** the program needs `mokha-money`. `mokha-check` is a tool for you. And there is nothing else. Do not accept version `1.1.0`, which has a fault, and not `2.0.0`.\n3. **git:** the lockfile goes in. `node_modules` and `.env` do not.\n4. **`readConfig(env)`** returns `{ shop, top, phone, token }` from four settings, and all are needed:\n\n| The setting | The rule |\n| --- | --- |\n| `SHOP_NAME` | a text |\n| `TOP` | a whole number from 1 to 10 |\n| `MANAGER_PHONE` | `05` and then eight digits |\n| `SMS_TOKEN` | a text, and its value shows in no message |\n\n All faults are in one error, each with the name of its setting.\n\n5. **`readOrders(text)`** returns a list of orders: `{ id, date, name, product, bags, price, status }`, where `bags` and `price` are numbers. It leaves out empty lines, and takes a file from Windows. A line that is too short or has a wrong number throws an error with the number of that line in the file.\n6. **`makeReport`** returns a text and does not print it. It is without the line `Message for`.\n7. **`main.mjs`** takes the month from the command: `npm start -- 2026-11`. Without one it takes the last month in the orders. It works from any folder. If a setting is missing, it writes the names to `stderr`, without a stack, and ends with the number 1.\n8. **The first four files are the core:** no `process`, no `node:`, no `console` and no clock. An import of them does nothing. There is no circle between them, and no `export default`.\n9. **The README:** what this is, and how a colleague starts: `npm ci`, then `.env.example`, then `npm start`.\n\n**How to work, which matters more than the code:**\n\n1. Keep what the old one prints: `node old.mjs > before.txt`. That is your scale.\n2. Begin with `package.json` and the two packages, and run the checker.\n3. Move one part at a time: the orders, then the money, then the report, then the settings. After each move, run the checker and save in git.\n\n```bash\nnode registry.mjs\nnode check.mjs\n```\n\nThe first command is in another window, and stays open. Do not look at the solution before 15 of 20.'),
  data: `// ----- old.mjs -----
// old.mjs: the report of the month. It works. Nobody wants to touch it.
import { readFileSync } from "node:fs";

const SHOP = "Mokha Coffee";
const TOKEN = "mokha-secret-7f3a";          // the key of the message service (invented, for practice)
const month = process.argv[2] ?? "2026-12"; // change me every month!!

const lines = readFileSync("orders.csv", "utf8").split("\\n");
let sum = 0, count = 0, waiting = [], people = {};
for (let i = 1; i < lines.length; i += 1) {
  if (lines[i].trim() === "") continue;
  const p = lines[i].trim().split(",");
  if (!p[1].startsWith(month)) continue;
  if (p[6] === "paid") {
    sum += Number(p[4]) * Number(p[5]);
    count += 1;
    people[p[2]] = (people[p[2]] ?? 0) + Number(p[4]) * Number(p[5]);
  }
  if (p[6] === "waiting") waiting.push(p[0]);
}

console.log(SHOP + ", " + month);
console.log("Paid orders: " + count);
console.log("Before VAT: " + sum.toFixed(2) + " SAR");
console.log("With VAT: " + (Math.round(sum * 1.15 * 100) / 100).toFixed(2) + " SAR");
console.log("");
console.log("Best customers");
const list = Object.entries(people).sort((a, b) => b[1] - a[1]).slice(0, 3);
for (let i = 0; i < list.length; i += 1) {
  console.log((i + 1) + ". " + list[i][0] + ": " + (Math.round(list[i][1] * 1.15 * 100) / 100).toFixed(2) + " SAR");
}
console.log("");
console.log("Waiting for payment: " + (waiting.length === 0 ? "none" : waiting.join(", ")));

// the real program sends the report here, with TOKEN. In this practice it only says so.
console.log("Message for 0500000000: " + count + " paid orders, " + sum.toFixed(2) + " SAR");
if (TOKEN === "") console.log("no key, no message");

// ----- orders.csv -----
id,date,name,product,bags,price,status
1001,2026-11-02,Reem,House blend,2,92,paid
1002,2026-11-09,Abu Ali,Yirgacheffe,1,110,paid
1003,2026-11-21,Maha,Decaf,1,100,cancelled
1004,2026-11-28,Fahad,House blend,3,92,paid
1005,2026-12-01,Reem,Yirgacheffe,1,110,paid
1006,2026-12-03,Fahad,House blend,1,92,paid
1007,2026-12-03,Maha,Decaf,2,100,paid
1008,2026-12-06,Abu Ali,House blend,4,92,paid
1009,2026-12-08,Reem,House blend,1,92,waiting
1010,2026-12-12,Maha,Yirgacheffe,1,110,paid
1011,2026-12-15,Noura,Decaf,1,100,paid
1012,2026-12-19,Fahad,Yirgacheffe,2,110,waiting
1013,2026-12-22,Reem,House blend,2,92,paid
1014,2026-12-27,Noura,House blend,1,92,cancelled
1015,2026-12-30,Abu Ali,Decaf,1,100,paid

// ----- check.mjs -----
// node check.mjs: twenty checks of your project. Nothing leaves your computer.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const here = import.meta.dirname, at = (...parts) => join(here, ...parts), SECRET = "mokha-secret-7f3a";
const tidy = (key, value) => value && typeof value === "object" && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : 1)) : value;      // the order of the names does not count
const show = value => JSON.stringify(value, tidy) ?? "nothing";
const same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want)} and found \${show(got)}\`;
const all = (...tests) => tests.find(Boolean) || "";
const text = name => { if (!existsSync(at(name))) throw new Error(\`there is no \${name}\`); return readFileSync(at(name), "utf8"); };
const lines = name => text(name).split("\\n").map(line => line.trim()).filter(line => line && !line.startsWith("#"));
const json = name => JSON.parse(text(name));
const load = name => import(pathToFileURL(at("src", name)).href);
const files = () => existsSync(at("src")) ? readdirSync(at("src")).filter(name => name.endsWith(".mjs") || name.endsWith(".js")) : [];
const code = name => text(join("src", name)).replace(/\\/\\*[\\s\\S]*?\\*\\//g, "").replace(/(^|\\s)\\/\\/.*$/gm, "$1");      // without the comments
const imports = name => [...code(name).matchAll(/(?:from\\s*|import\\s*\\(?\\s*)["']([^"']+)["']/g)].map(found => found[1]);

const NAMES = ["SHOP_NAME", "TOP", "MANAGER_PHONE", "SMS_TOKEN"], CORE = ["config.mjs", "money.mjs", "orders.mjs", "report.mjs"];
const GOOD = { SHOP_NAME: "Mokha Coffee", TOP: "3", MANAGER_PHONE: "0500000000", SMS_TOKEN: "practice-token" };
const plain = Object.fromEntries(Object.entries(process.env).filter(([name]) => !NAMES.includes(name)));
const run = (args, { env = GOOD, cwd = here } = {}) => spawnSync(process.execPath, args, { cwd, env: { ...plain, ...env }, encoding: "utf8", timeout: 20_000 });
const npm = (command, env = GOOD) => text("package.json") && spawnSync(\`npm \${command}\`, { cwd: here, env: { ...plain, ...env }, encoding: "utf8", shell: true, timeout: 60_000 });
const clean = out => out.replaceAll("\\r", "").trimEnd();
const first = (got, want) => { const a = clean(got).split("\\n"), b = clean(want).split("\\n"), i = b.findIndex((line, n) => line !== a[n]); return i < 0 && a.length === b.length ? "" : i < 0 ? \`there is a line too many: \${show(a[b.length])}\` : \`line \${i + 1}: I expected \${show(b[i])} and found \${show(a[i])}\`; };
const message = action => { try { action(); return null; } catch (error) { return error.message; } };

const results = [];
async function check(title, test) {
  let why;
  try { why = await test(); } catch (error) { why = error.message.split("\\n")[0]; }
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("package.json says what the project is", () => { const p = json("package.json"); return all(!p.name && "name is missing", same([p.private, p.type, Boolean(p.engines?.node)], [true, "module", true], "private, type, and is engines.node there"), !p.scripts?.start?.includes("src/main.mjs") && "scripts.start does not run src/main.mjs", !p.scripts.start.includes("--env-file-if-exists=.env") && "scripts.start needs --env-file-if-exists=.env"); });
await check("the packages: mokha-money is needed, mokha-check is a tool, and nothing else", () => { const p = json("package.json"), range = p.dependencies?.["mokha-money"] ?? ""; return all(same([Object.keys(p.dependencies ?? {}), Object.keys(p.devDependencies ?? {})], [["mokha-money"], ["mokha-check"]], "dependencies and devDependencies"), !["^1.1.1", "~1.1.1", "1.1.1", "^1.2.0", "~1.2.0", "1.2.0"].includes(range) && \`the range of mokha-money is \${show(range)}: 1.1.0 has a fault, and 2.0.0 breaks the report\`); });
await check("package-lock.json belongs to package.json, and so does node_modules", () => { const p = json("package.json"), lock = json("package-lock.json"), root = lock.packages?.[""] ?? {}; return all(same([root.dependencies, root.devDependencies], [p.dependencies, p.devDependencies], "the lists in the lock file"), ...["mokha-money", "mokha-round", "mokha-check"].map(name => { const one = lock.packages[\`node_modules/\${name}\`]; return all(!one?.integrity && \`\${name} has no fingerprint in the lock file\`, !existsSync(at("node_modules", name)) && \`\${name} is not installed: run npm ci\`, same(json(join("node_modules", name, "package.json")).version, one.version, \`the version of \${name} in node_modules\`)); })); });
await check("npm run check works", () => { const done = npm("run check --silent"); return all(done.status !== 0 && \`it ended with \${done.status}: \${clean(done.stderr).split("\\n")[0]}\`, !done.stdout.includes("mokha-check:") && "mokha-check said nothing"); });
await check(".gitignore keeps out node_modules and .env, and nothing that others need", () => { const list = lines(".gitignore").map(line => line.replace(/^\\/|\\/$/g, "")); return all(!list.includes("node_modules") && "node_modules is missing", !list.includes(".env") && ".env is missing", list.some(line => ["package-lock.json", ".env.example", ".env*", ".env.*", "*.json"].includes(line)) && "it keeps out a file that others need"); });
await check(".env.example has all four names, and no secret", () => { const list = Object.fromEntries(lines(".env.example").map(line => [line.split("=")[0].trim(), line.slice(line.indexOf("=") + 1).trim()])); return all(same(Object.keys(list).sort(), [...NAMES].sort(), "the names"), list.SMS_TOKEN.includes("secret-7f3a") && "the real key is in it"); });
await check("README.md: how a colleague starts", () => { const words = ["npm ci", ".env.example", "npm start"].filter(word => !text("README.md").includes(word)); return words.length ? \`I miss \${words.join(", ")}\` : ""; });
await check("the key is in no file that goes into git", () => { const list = ["package.json", "README.md", ".env.example", ...files().map(name => join("src", name))].filter(name => existsSync(at(name)) && text(name).includes(SECRET)); return all(!files().length && "there is no src", list.length && \`it is in \${list.join(", ")}\`); });
await check("an import of config, money, orders or report does nothing by itself", () => { const script = CORE.map(name => \`await import(\${show(pathToFileURL(at("src", name)).href)});\`).join("\\n"); const done = run(["--input-type=module", "-e", script], { env: {}, cwd: tmpdir() }); return all(done.status !== 0 && (clean(done.stderr).split("\\n").find(line => line.includes("Error")) ?? \`it ended with \${done.status}\`), same(done.stdout + done.stderr, "", "what they wrote")); });
await check("the core does not touch the world", () => { for (const name of CORE) { const found = ["process.", "node:", "console.", "fetch(", "new Date()", "Date.now", "document."].find(word => code(name).includes(word)); if (found) return \`\${name} uses \${found}\`; } });
await check("only money.mjs knows the package, and no address is wrong", () => { const users = files().filter(name => imports(name).some(from => from.startsWith("mokha-"))); return all(same(users, ["money.mjs"], "the files that import a package"), ...files().flatMap(name => imports(name).filter(from => from.startsWith(".")).map(from => !existsSync(join(here, "src", from)) && \`\${name} imports \${from}, and that is not there\`))); });
await check("no cycle, nobody imports main.mjs, and no default exports", () => { const seen = [], visit = (name, way) => { if (way.includes(name)) return [...way.slice(way.indexOf(name)), name].join(" -> "); if (seen.includes(name)) return ""; seen.push(name); return all(...imports(name).filter(from => from.startsWith("./")).map(from => visit(from.slice(2), [...way, name]))); }; const cycle = all(...files().map(name => visit(name, []))); return all(!files().includes("main.mjs") && "there is no src/main.mjs", cycle && \`a cycle: \${cycle}\`, files().some(name => imports(name).includes("./main.mjs")) && "a file imports main.mjs", files().some(name => code(name).includes("export default")) && "there is an export default"); });
await check("readConfig: good settings, and the limits", async () => { const { readConfig } = await load("config.mjs"); const wrong = more => message(() => readConfig({ ...GOOD, ...more })); const bad = [["TOP", ["0", "11", "2.5", "three", "-1"]], ["MANAGER_PHONE", ["0600000000", "050000000", "05000000000", "05abcdefgh"]]]; return all(same(readConfig({ ...GOOD, SHOP_NAME: " Mokha Coffee ", TOP: "10" }), { shop: "Mokha Coffee", top: 10, phone: "0500000000", token: "practice-token" }, "the config"), same(readConfig({ ...GOOD, TOP: "1" }).top, 1, "TOP=1"), ...bad.flatMap(([name, values]) => values.map(value => !wrong({ [name]: value })?.includes(name) && \`\${name}=\${value} gave no error with its name\`))); });
await check("readConfig: all faults in one message, and never the value of the key", async () => { const { readConfig } = await load("config.mjs"); const empty = message(() => readConfig({})) ?? "", mixed = message(() => readConfig({ SHOP_NAME: "  ", TOP: "99", MANAGER_PHONE: "0500000000", SMS_TOKEN: "practice-token" })) ?? ""; const missing = NAMES.filter(name => !empty.includes(name)); return all(missing.length && \`with nothing set, I miss \${missing.join(", ")} in the message\`, same(["SHOP_NAME", "TOP", "MANAGER_PHONE", "SMS_TOKEN"].map(name => mixed.includes(name)), [true, true, false, false], "with two faults, which names are in the message"), mixed.includes("practice-token") && "the value of the key is in the message"); });
await check("readOrders: numbers, spaces, empty lines, and a file from Windows", async () => { const { readOrders } = await load("orders.mjs"); const got = readOrders("id,date,name,product,bags,price,status\\r\\n7,2027-01-02, Abu Ali ,Decaf,2,99.5,paid\\r\\n\\r\\n8,2027-01-03,Reem,House blend,1,92,waiting\\r\\n"); return same(got, [{ id: "7", date: "2027-01-02", name: "Abu Ali", product: "Decaf", bags: 2, price: 99.5, status: "paid" }, { id: "8", date: "2027-01-03", name: "Reem", product: "House blend", bags: 1, price: 92, status: "waiting" }], "the orders"); });
await check("readOrders: a broken line is an error that says which line", async () => { const { readOrders } = await load("orders.mjs"), head = "id,date,name,product,bags,price,status\\n7,2027-01-02,Reem,Decaf,2,99,paid\\n"; return all(...["8,2027-01-02,Reem,Decaf,two,99,paid", "8,2027-01-02,Reem,Decaf,,99,paid", "8,2027-01-02,Reem,Decaf,1,99", "8,2027-01-02,Reem"].map(line => { const why = message(() => readOrders(head + line)); return all(!why && \`\${show(line)} gave no error\`, !why?.includes("3") && \`the message does not say line 3: \${why}\`); })); });
await check("makeReport: another shop, another month, and the orders stay as they were", async () => { const { makeReport } = await load("report.mjs"); const one = (id, date, name, bags, price, status) => ({ id, date, name, product: "Decaf", bags, price, status }); const orders = [one("1", "2027-02-01", "Maha", 1, 10, "paid"), one("2", "2027-02-02", "Reem", 3, 33.33, "paid"), one("3", "2027-02-03", "Maha", 1, 5, "cancelled"), one("4", "2027-03-01", "Maha", 9, 99, "paid")], before = show(orders); Object.freeze(orders); const got = makeReport(orders, { shop: "Falcon Tea", month: "2027-02", top: 1 }), none = makeReport(orders, { shop: "Falcon Tea", month: "2027-05", top: 1 }); return all(typeof got !== "string" && "it has to return a text", first(got, "Falcon Tea, 2027-02\\nPaid orders: 2\\nBefore VAT: 109.99 SAR\\nWith VAT: 126.49 SAR\\n\\nBest customers\\n1. Reem: 114.99 SAR\\n\\nWaiting for payment: none"), same(show(orders), before, "the orders afterwards"), !none.includes("Paid orders: 0") && "a month without orders does not work"); });
await check("npm start prints the same as old.mjs", () => { const old = run(["old.mjs"]), now = npm("start --silent"); return all(now.status !== 0 && \`it ended with \${now.status}: \${clean(now.stderr).split("\\n")[0]}\`, first(now.stdout, old.stdout)); });
await check("another month, started from another folder, with other settings", () => { const old = run(["old.mjs", "2026-11"]), now = run([at("src", "main.mjs"), "2026-11"], { cwd: tmpdir(), env: { ...GOOD, SHOP_NAME: "Mokha Airport", TOP: "2" } }); const want = clean(old.stdout).replace("Mokha Coffee", "Mokha Airport").split("\\n").filter(line => !line.startsWith("3. ")).join("\\n"); return all(now.status !== 0 && \`it ended with \${now.status}: \${clean(now.stderr).split("\\n").find(line => line.includes("Error")) ?? clean(now.stderr).split("\\n")[0]}\`, first(now.stdout, want)); });
await check("without settings: the exit code 1, the names on stderr, and no stack", () => { const now = run([at("src", "main.mjs")], { env: { TOP: "3", SHOP_NAME: "Mokha Coffee" } }); return all(now.status !== 1 && \`the exit code is \${now.status}\`, same(now.stdout, "", "what stands on stdout"), !["MANAGER_PHONE", "SMS_TOKEN"].every(name => now.stderr.includes(name)) && \`both names have to be on stderr: \${show(clean(now.stderr).slice(0, 120))}\`, now.stderr.includes("    at ") && "there is a stack: catch the error, and print its message"); });

const right = results.filter(Boolean).length;
console.log(\`\\n\${right} of \${results.length}\${right === results.length ? ": this is a project now" : ""}\`);
process.exitCode = right === results.length ? 0 : 1;`,
  doneIf: [
    B('الفاحص يقول 20 من 20.', 'The checker says 20 of 20.'),
    B('نسخت المجلد بلا `node_modules` وبلا `.env` إلى مكان آخر، واتبعت README وحده، فعمل.', 'You copied the folder without `node_modules` and `.env` to another place, followed the README alone, and it worked.'),
    B('شغّلته بلا `.env`: أربعة أسماء ناقصة في رسالة واحدة، بلا مكدس.', 'You ran it without a `.env`: four missing names in one message, and no stack.'),
    B('فتحت المتجر على حاله بعد أسابيع (`node registry.mjs 2`)، ونفّذت `npm outdated`، وقلت ماذا تأخذ الآن وماذا تؤجل ولماذا.', 'You opened the store as it is some weeks later (`node registry.mjs 2`), ran `npm outdated`, and said what you take now, what you put off, and why.'),
    B('‏`git status` لا يذكر `.env` ولا `node_modules`، ويذكر ملف القفل.', '`git status` does not mention `.env` or `node_modules`, and it does mention the lockfile.'),
    B('كتبت في سطرين ماذا تفعل هدى بالمفتاح الذي كان في `old.mjs`.', 'You wrote in two lines what Huda does with the key that was in `old.mjs`.')
  ],
  solution: B('**المفتاح القديم احترق.** نقله إلى `.env` لا يكفي: كان في `old.mjs`، فهو في تاريخ git وفي كل نسخة أُرسلت. من معه نسخة معه المفتاح. الحل الوحيد أن تلغيه هدى من صفحة الخدمة، وتصنع غيره، ثم يُحذف `old.mjs`.\n\n**‏`money.mjs` سطر واحد، وفائدته كبيرة.** لا يعرف اسم الحزمة غيره. جاءت النسخة 2 وصارت `format` تحتاج إلى العملة؟ تغيّر هذا الملف، ولا يشعر التقرير بشيء.\n\n**‏`makeReport` تعيد نصاً.** لذلك يقارنها الفاحص بنص، بلا ملف ولا شاشة. ولو كانت تطبع لاحتاج إلى أن يلتقط الشاشة.\n\n**الشهر يُحسب من الطلبات، وليس من الساعة.** لو أخذناه من الساعة لتغيّر التقرير وحده في أول يناير، ولاحتجنا إلى ساعة في الفحص.\n\n**‏`read` في `config.mjs` تجمع ولا ترمي.** الخطأ يُرمى مرة واحدة في الآخر، فيرى عمر الأسماء الأربعة معاً.\n\n**‏`process.exitCode = 1` وليس `process.exit(1)`:** البرنامج ينتهي بهدوء بعد أن يكتب كل ما عنده.\n\n**وثلاثة حدود صريحة لهذا الحل:**\n\n- **قراءة CSV بسيطة.** فاصلة داخل اسم العميل تكسر السطر. ستعرف ذلك من رسالة الخطأ في أغلب الحالات، وليس فيها كلها. القراءة الصحيحة في الأسبوع 19.\n- **‏`try` في `main` تمسك كل خطأ،** حتى خطأك أنت في الكود، وتطبع رسالته وحدها. حين تحتار شغّله مع `console.error(error)` لترى المكدس.\n- **الفاحص يقارن شهرين.** هذا يكفي هنا. ومع برنامج حقيقي خذ سنة كاملة من الأشهر، وقارنها كلها قبل أن تحذف القديم.',
        '**The old key is burnt.** To move it into `.env` is not enough: it was in `old.mjs`, so it is in the history of git, and in each copy that was sent. Whoever has a copy has the key. The only cure is that Huda cancels it on the page of the service and makes another, and then `old.mjs` is deleted.\n\n**`money.mjs` is one line, and very useful.** No other file knows the name of the package. Version 2 came, and `format` needs the currency now? You change this file, and the report does not notice.\n\n**`makeReport` returns a text.** So the checker compares it with a text, without a file or a screen. If it printed, the checker would have to catch the screen.\n\n**The month comes from the orders, and not from the clock.** With the clock, the report would change by itself on the first of January, and a check would need a clock.\n\n**`read` in `config.mjs` collects and does not throw.** The error is thrown once, at the end, so Omar sees all four names.\n\n**`process.exitCode = 1`, and not `process.exit(1)`:** the program ends quietly after it has written all it has.\n\n**And three honest limits of this solution:**\n\n- **The reading of the CSV is simple.** A comma in the name of a customer breaks the line. Mostly the error message tells you, but not always. The right way to read comes in week 19.\n- **The `try` in `main` catches every error,** even a mistake of yours in the code, and prints only its message. When you are lost, run it with `console.error(error)` to see the stack.\n- **The checker compares two months.** That is enough here. With a real program take the months of a whole year, and compare them all before you delete the old one.'),
  solutionCode: `// ----- package.json   (npm install mokha-money, and then npm install -D mokha-check, add the two lists and the lockfile) -----
{
  "name": "mokha-report",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "start": "node --env-file-if-exists=.env src/main.mjs",
    "check": "mokha-check src/config.mjs src/money.mjs src/orders.mjs src/report.mjs src/main.mjs"
  }
}

// ----- .gitignore -----
node_modules/
.env

// ----- .env.example -----
# copy this file to .env, and fill it in there
SHOP_NAME=Mokha Coffee
# how many of the best customers, from 1 to 10
TOP=3
# 05 and eight digits
MANAGER_PHONE=0500000000
# from the page of the message service; never into git
SMS_TOKEN=

// ----- README.md -----
# mokha-report

The report of the month: paid orders, the best customers, and who has not paid yet.

1. \`npm ci\`
2. Copy \`.env.example\` to \`.env\` and fill it in.
3. \`npm start\` for the last month in \`orders.csv\`, or \`npm start -- 2026-11\` for another.

\`npm run check\` looks at the files. The settings are explained in \`.env.example\`.

// ----- src/config.mjs -----
// the only file that knows the names of the settings
export function readConfig(env) {
  const problems = [];
  const read = (name, rule, isFine) => {
    const value = env[name]?.trim() ?? "";
    if (value === "") problems.push(\`\${name} is missing\`);
    else if (!isFine(value)) problems.push(\`\${name} must be \${rule}\`);
    return value;
  };
  const digits = text => [...text].every(sign => sign >= "0" && sign <= "9");

  const config = {
    shop: read("SHOP_NAME", "a text", () => true),
    top: Number(read("TOP", "a whole number from 1 to 10", value => digits(value) && Number(value) >= 1 && Number(value) <= 10)),
    phone: read("MANAGER_PHONE", "05 and eight digits", value => value.startsWith("05") && value.length === 10 && digits(value)),
    token: read("SMS_TOKEN", "a text", () => true)
  };
  if (problems.length > 0) throw new Error(\`Please correct the settings (see .env.example):\\n  \${problems.join("\\n  ")}\`);
  return Object.freeze(config);
}

// ----- src/money.mjs -----
// the only file that knows which package works with money
export { withVat, format } from "mokha-money";

// ----- src/orders.mjs -----
// text goes in, orders come out
export function readOrders(text) {
  const orders = [];
  for (const [index, line] of text.split("\\n").entries()) {
    if (index === 0 || line.trim() === "") continue;
    const [id, date, name, product, bags, price, status] = line.split(",").map(part => part.trim());
    const order = { id, date, name, product, bags: Number(bags), price: Number(price), status };
    if (!status || !bags || !price || Number.isNaN(order.bags) || Number.isNaN(order.price)) throw new Error(\`line \${index + 1} of the orders is not right: \${line.trim()}\`);
    orders.push(order);
  }
  return orders;
}

export const lastMonth = orders => orders.map(order => order.date.slice(0, 7)).sort().at(-1);

// ----- src/report.mjs -----
// orders go in, text comes out
import { withVat, format } from "./money.mjs";

const worth = order => order.bags * order.price;
const sumOf = orders => orders.reduce((sum, order) => sum + worth(order), 0);

export function summarize(orders, month) {
  const ofMonth = orders.filter(order => order.date.startsWith(month));
  const paid = ofMonth.filter(order => order.status === "paid");
  const people = Map.groupBy(paid, order => order.name);
  return {
    count: paid.length,
    sum: sumOf(paid),
    best: [...people].map(([name, own]) => ({ name, sum: sumOf(own) })).sort((a, b) => b.sum - a.sum),
    waiting: ofMonth.filter(order => order.status === "waiting").map(order => order.id)
  };
}

export function makeReport(orders, { shop, month, top }) {
  const { count, sum, best, waiting } = summarize(orders, month);
  return [
    \`\${shop}, \${month}\`,
    \`Paid orders: \${count}\`,
    \`Before VAT: \${format(sum)}\`,
    \`With VAT: \${format(withVat(sum))}\`,
    "",
    "Best customers",
    ...best.slice(0, top).map((person, index) => \`\${index + 1}. \${person.name}: \${format(withVat(person.sum))}\`),
    "",
    \`Waiting for payment: \${waiting.length === 0 ? "none" : waiting.join(", ")}\`
  ].join("\\n");
}

export function makeMessage(orders, month) {
  const { count, sum } = summarize(orders, month);
  return \`\${count} paid orders, \${format(sum)}\`;
}

// ----- src/main.mjs -----
// the edges: the settings, the file, the argument and the screen. All the rest is in the other files.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readConfig } from "./config.mjs";
import { readOrders, lastMonth } from "./orders.mjs";
import { makeReport, makeMessage } from "./report.mjs";

try {
  const { shop, top, phone, token } = readConfig(process.env);
  const orders = readOrders(readFileSync(join(import.meta.dirname, "..", "orders.csv"), "utf8"));
  const month = process.argv[2] ?? lastMonth(orders);

  console.log(makeReport(orders, { shop, month, top }));
  send(phone, makeMessage(orders, month), token);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

// the real program asks the message service here, with the token in a header. In this practice it only says so.
function send(phone, text, token) {
  console.log(\`Message for \${phone}: \${text}\`);
}`,
  pitfalls: [
    B('‏`ECONNREFUSED` عند `npm install`: متجر التدريب مغلق. افتحه في نافذة أخرى بـ`node registry.mjs`.', '`ECONNREFUSED` at `npm install`: the practice store is closed. Open it in another window with `node registry.mjs`.'),
    B('‏`ERR_MODULE_NOT_FOUND` والملف أمامك: نسيت `.mjs` في آخر الاسم، أو `./` في أوله.', '`ERR_MODULE_NOT_FOUND`, and the file is right there: you forgot the `.mjs` at the end of the name, or the `./` at its beginning.'),
    B('الفاحص يقول إن سطراً واحداً مختلف: ابحث عن مسافة أو نقطتين. الفرق بين قوسين في الرسالة.', 'The checker says that one line differs: look for a space or a colon. The message shows both lines in quotes.'),
    B('يعمل من مجلده، ولا يعمل من غيره: ‏`"orders.csv"` تُحسب من المكان الذي تقف فيه. استعمل `import.meta.dirname`.', 'It works in its own folder and not from another: `"orders.csv"` is worked out from where you stand. Use `import.meta.dirname`.'),
    B('الخطأ يأتي من استيراد `config.mjs` نفسه: ناديت `readConfig(process.env)` في أعلى الملف. النداء مكانه `main.mjs`.', 'The error comes from the import of `config.mjs` itself: you called `readConfig(process.env)` at the top of the file. That call belongs in `main.mjs`.')
  ],
  test: [
    T(B('في البيئة `TOP=3`. ماذا يُطبع؟\n\n```js\nconst env = { TOP: "3" };\nconsole.log(env.TOP + 1);\n```', 'The environment has `TOP=3`. What is printed?\n\n```js\nconst env = { TOP: "3" };\nconsole.log(env.TOP + 1);\n```'), ['31'], B('ما يأتي من البيئة نص، و`+` تلصق النصوص. حوّله في ملف الإعدادات.', 'What comes from the environment is text, and `+` joins texts. Turn it into a number in the file for the settings.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst env = { DRY_RUN: "false" };\nconsole.log(env.DRY_RUN ? "dry" : "real");\n```', 'What is printed?\n\n```js\nconst env = { DRY_RUN: "false" };\nconsole.log(env.DRY_RUN ? "dry" : "real");\n```'), ['dry'], B('النص `"false"` غير فارغ، فهو صحيح في الشرط.', 'The text `"false"` is not empty, so it is true in a condition.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst later = ["1.9.3", "1.10.0"].map(v => Number(v.split(".")[1]));\nconsole.log(Math.max(...later));\n```', 'What is printed?\n\n```js\nconst later = ["1.9.3", "1.10.0"].map(v => Number(v.split(".")[1]));\nconsole.log(Math.max(...later));\n```'), ['10'], B('كل جزء من النسخة رقم وحده، فـ`1.10.0` أحدث من `1.9.3`.', 'Each part of a version is a number of its own, so `1.10.0` is newer than `1.9.3`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst settings = Object.freeze({ top: 3 });\nconst copy = { ...settings, top: 5 };\nconsole.log(settings.top + copy.top);\n```', 'What is printed?\n\n```js\nconst settings = Object.freeze({ top: 3 });\nconst copy = { ...settings, top: 5 };\nconsole.log(settings.top + copy.top);\n```'), ['8'], B('المجمّد لا يتغيّر، والنسخة كائن جديد تضع فيه ما تشاء.', 'The frozen one does not change, and the copy is a new object with what you like in it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst path = "src/report/money.mjs";\nconst url = new URL("../config.mjs", "file:///shop/" + path);\nconsole.log(url.pathname);\n```', 'What is printed?\n\n```js\nconst path = "src/report/money.mjs";\nconst url = new URL("../config.mjs", "file:///shop/" + path);\nconsole.log(url.pathname);\n```'), ['/shop/src/config.mjs'], B('‏`..` تصعد مجلداً واحداً من مجلد الملف الذي يستورد.', '`..` goes up one folder, from the folder of the file that imports.'), {}),
    T(B('أكمل الأمر الذي يثبّت أداة لك أنت، لا للبرنامج: `npm install ____ mokha-check`', 'Complete the command that installs a tool for you, and not for the program: `npm install ____ mokha-check`'), ['-D', '--save-dev'], B('تذهب إلى `devDependencies`، فلا تصل إلى الخادم مع `npm ci --omit=dev`.', 'It goes into `devDependencies`, and does not get to a server with `npm ci --omit=dev`.'), {}),
    T(B('‏`"money": "^1.4.0"`، وفي المتجر 1.3.9 و1.4.2 و1.9.0 و2.0.0. أي نسخة تُثبّت إن لم يوجد ملف قفل؟', '`"money": "^1.4.0"`, and the store has 1.3.9, 1.4.2, 1.9.0 and 2.0.0. Which one is installed if there is no lockfile?'), ['1.9.0'], B('الأحدث الذي يبدأ بالرقم 1 نفسه. و2.0.0 قد تكسر كودك.', 'The newest one that still begins with 1. And 2.0.0 may break your code.'), {}),
    T(B('‏`"money": "~1.4.0"` مع النسخ نفسها: 1.3.9 و1.4.2 و1.9.0 و2.0.0. أي نسخة تُثبّت؟', '`"money": "~1.4.0"` with the same versions, 1.3.9, 1.4.2, 1.9.0 and 2.0.0. Which one is installed?'), ['1.4.2'], B('‏`~` تسمح للرقم الثالث وحده أن يكبر، فتأخذ الإصلاحات فقط.', '`~` lets only the third number grow.'), {}),
    T(B('اكتب الأمر الذي يريك أي حزم لها نسخ أحدث، دون أن يغيّر شيئاً.', 'Type the command that shows which packages have newer versions, without changing anything.'), ['npm outdated'], B('جدول فيه ما عندك، وما يسمح به المدى، والأحدث في المتجر.', 'A table with what you have, what the range allows, and the newest in the store.'), {}),
    T(B('أكمل: اسم الملف الذي يدخل git ويقول لزميلك أي إعدادات يحتاج: `.env.____`', 'Complete the name of the file that goes into git and tells a colleague which settings are needed: `.env.____`'), ['example', '.env.example'], B('فيه الأسماء كلها، وبلا قيمة حقيقية لأي مفتاح.', 'It has all the names, and no real value of any key.'), {}),
    O(B('رتّب تحويل ملف واحد قديم إلى مشروع.', 'Put in order how one old file becomes a project.'), [
      B('تحفظ ما يطبعه القديم في ملف', 'keep what the old one prints in a file'),
      B('تصنع `package.json` وتثبّت الحزم', 'make `package.json` and install the packages'),
      B('تنقل جزءاً واحداً إلى وحدة', 'move one part into a module'),
      B('تقارن الناتج بالمحفوظ', 'compare the output with what you kept'),
      B('تحذف القديم بعد أن يتطابق كل شيء', 'delete the old one when all is the same')
    ], B('بلا نسخة محفوظة قبل البدء لا تعرف هل غيّرت شيئاً.', 'Without a copy from before you start, you cannot know whether you changed something.')),
    O(B('مفتاح سري دخل git ونُشر. رتّب ما تفعله.', 'A secret key got into git and was published. Put in order what you do.'), [
      B('تلغي المفتاح من صفحة الخدمة', 'cancel the key on the page of the service'),
      B('تصنع مفتاحاً جديداً', 'make a new key'),
      B('تضعه في `.env` وعلى الخادم', 'put it into `.env` and on the server'),
      B('تزيل القديم من الكود', 'take the old one out of the code'),
      B('تقرأ ما فعله أحد به في السجل', 'read in the log what somebody did with it')
    ], B('الإلغاء أولاً: كل دقيقة والمفتاح يعمل خطر. وحذفه من الكود لا يلغيه.', 'Cancelling comes first: each minute that the key works is a danger. To delete it from the code does not cancel it.')),
    O(B('رتّب ما يحدث عند `npm ci`.', 'Put in order what happens with `npm ci`.'), [
      B('يقارن القفل بـ`package.json`', 'it compares the lockfile with `package.json`'),
      B('يحذف `node_modules`', 'it deletes `node_modules`'),
      B('ينزّل النسخ المكتوبة في القفل', 'it gets the versions that the lockfile names'),
      B('يقارن البصمات', 'it compares the fingerprints')
    ], B('إن اختلف الملفان توقف قبل أن يلمس شيئاً.', 'If the two files do not agree, it stops before it touches anything.')),
    O(B('رتّب بداية برنامج جيد.', 'Put in order how a good program starts.'), [
      B('يقرأ الإعدادات ويفحصها', 'it reads the settings and checks them'),
      B('يقرأ الملفات', 'it reads the files'),
      B('يحسب في القلب', 'it works things out in the core'),
      B('يطبع النتيجة أو يحفظها', 'it prints the result or saves it'),
      B('ينتهي برقم خروج', 'it ends with an exit code')
    ], B('الإعداد الناقص يظهر قبل أن يبدأ أي عمل، فلا يبقى نصف نتيجة.', 'A missing setting shows before any work begins, so no half result is left.')),
    Q(B('ما الذي يجعل `const secret = 7;` في `a.mjs` غير مرئي في `b.mjs`؟', 'What makes `const secret = 7;` in `a.mjs` invisible in `b.mjs`?'), [
      B('كل وحدة أسماؤها لها وحدها', 'the names of a module are its own'),
      B('‏`const` تمنع القراءة من ملف آخر', '`const` forbids reading from another file'),
      B('الملفان في مجلد واحد', 'both files are in the same folder'),
      B('القيمة رقم، وليست دالة', 'the value is a number and not a function')
    ], B('لا يخرج من الوحدة إلا ما كتبت قبله `export`.', 'Only what has an `export` before it gets out of a module.')),
    Q(B('الرسالة: `does not provide an export named \'formt\'`. أين تنظر؟', 'The message is `does not provide an export named \'formt\'`. Where do you look?'), [
      B('إلى الاسم بين القوسين في `import`', 'at the name in the braces of the `import`'),
      B('إلى عنوان الملف بعد `from`', 'at the address of the file after `from`'),
      B('إلى النوع في `package.json`', 'at the type in `package.json`'),
      B('إلى نسخة Node على الجهاز', 'at the version of Node on the computer')
    ], B('الملف وُجد، والاسم هو الخاطئ: `format` تنقصها `a`.', 'The file was found, and the name is wrong: `format` without its `a`.')),
    Q(B('‏`import { total } from "./cart.mjs"` ثم `total = 0;`. ماذا يحدث؟', '`import { total } from "./cart.mjs"`, and then `total = 0;`. What happens?'), [
      B('خطأ، فالمستورد لا يُعاد تعيينه', 'an error, as an import cannot be set again'),
      B('تتغير القيمة في `cart.mjs` أيضاً', 'the value changes in `cart.mjs` too'),
      B('تتغير هنا وحدها، بلا أي أثر هناك', 'it changes here only, and not over there'),
      B('لا شيء، ويتجاهل Node السطر', 'nothing, and Node leaves the line out')
    ], B('الوحدة وحدها تغيّر أسماءها. اطلب منها ذلك بدالة تصدّرها.', 'Only the module itself changes its names. Ask it to, with a function that it exports.')),
    Q(B('عدّاد في أعلى `counter.mjs`، واستورده ملفان وزاده كل منهما مرة. ما قيمته؟', 'There is a counter at the top of `counter.mjs`. Two files import it, and each adds one. What is its value?'), [
      B('2، فالوحدة واحدة للجميع', '2, as all share the one module'),
      B('1 في كل ملف من الاثنين', '1 in each of the two files'),
      B('0، فالأعلى لا يتغير أبداً', '0, as the top never changes'),
      B('خطأ، فلا يُستورد مرتين', 'an error, as it cannot be imported twice')
    ], B('تعمل الوحدة مرة واحدة، والملفان يريان العدّاد نفسه. لهذا يفسد فحص على فحص بعده.', 'A module runs once, and both files see the same counter. That is how one check spoils the next one.')),
    Q(B('لماذا نعطي التاريخ لـ`makeReport` ولا تأخذه هي من الساعة؟', 'Why do we give `makeReport` the date, and not let it look at the clock?'), [
      B('لنفحصها بأي يوم نريده', 'so that we can check it with any day'),
      B('لأن الساعة بطيئة في Node', 'because the clock is slow in Node'),
      B('لأن `new Date()` لا تعمل في وحدة', 'because `new Date()` does not work in a module'),
      B('ليصير الملف أصغر عند النشر', 'so that the file is smaller when published')
    ], B('بلا ساعة في الداخل يعطي المدخل نفسه الناتج نفسه دائماً.', 'With no clock inside, the same input always gives the same output.')),
    Q(B('أي سطر مكانه `main.mjs` وليس القلب؟', 'Which line belongs in `main.mjs`, and not in the core?'), [
      '`process.exitCode = 1;`',
      '`return orders.length;`',
      '`const vat = 0.15;`',
      '`if (bags < 1) return 0;`'
    ], B('رقم الخروج كلام مع العالم الخارجي. والقلب يرمي خطأ، و`main` يقرر.', 'The exit code speaks to the world outside. The core throws an error, and `main` decides.')),
    Q(B('ملف يستورد عشرة ملفات، وعشرون ملفاً تستورده. ماذا يقول ذلك؟', 'One file imports ten files, and twenty files import it. What does that tell you?'), [
      B('أي تغيير فيه يمس كل شيء', 'a change in it touches everything'),
      B('هو أفضل ملف في المشروع', 'it is the best file of the project'),
      B('يجب أن يصير `export default`', 'it should be an `export default`'),
      B('يجب أن يصير حزمة منشورة', 'it should become a published package')
    ], B('قسّمه حسب من يستعمل ماذا. ملف `utils` الكبير يبدأ هكذا دائماً.', 'Split it by who uses what. That is how every big `utils` file begins.')),
    Q(B('‏`"private": true` في `package.json`. ما فائدته؟', '`"private": true` is in `package.json`. What is it for?'), [
      B('يمنع النشر في المتجر بالخطأ', 'it stops you from publishing by mistake'),
      B('يخفي الكود عن زملائك في git', 'it hides the code from your colleagues in git'),
      B('يشفّر ملف `.env` تلقائياً', 'it encrypts the `.env` file by itself'),
      B('يمنع تثبيت حزم من الآخرين', 'it forbids packages of other people')
    ], B('أمر `npm publish` يرفض حين يجده. ولا علاقة له بمن يرى الكود.', '`npm publish` refuses when it sees this. It has nothing to do with who can see the code.')),
    Q(B('الأمر `npm run check` يقول `mokha-check: command not found` على جهاز زميل. ما الأقرب؟', 'On the computer of a colleague, `npm run check` says `mokha-check: command not found`. What is most likely?'), [
      B('لم تُثبّت الحزم بعد', 'the packages are not installed yet'),
      B('الأداة لا تعمل على جهازه', 'the tool does not work on that computer'),
      B('ينقص `--` قبل اسم الملف', 'a `--` is missing before the file name'),
      B('‏`check` اسم محجوز في npm', '`check` is a reserved name in npm')
    ], B('‏`npm run` يجد الأداة في `node_modules/.bin`. ابدأ بـ`npm ci`.', '`npm run` finds the tool in `node_modules/.bin`. Begin with `npm ci`.')),
    Q(B('يعمل البرنامج على جهازك، وعلى الخادم يقول `Cannot find package \'mokha-money\'` بعد `npm ci --omit=dev`. لماذا؟', 'The program works on your computer. On the server, after `npm ci --omit=dev`, it says `Cannot find package \'mokha-money\'`. Why?'), [
      B('الحزمة في `devDependencies`', 'the package is in `devDependencies`'),
      B('الخادم لا يقرأ ملف القفل', 'the server does not read the lockfile'),
      B('الحزمة لا تعمل على Linux', 'the package does not work on Linux'),
      B('‏`ci` لا تثبّت إلا الأدوات', '`ci` installs nothing but tools')
    ], B('‏`--omit=dev` تترك أدواتك. وما يستورده البرنامج نفسه مكانه `dependencies`.', '`--omit=dev` leaves your tools out. What the program itself imports belongs in `dependencies`.')),
    Q(B('الكود القديم فيه `const fs = require("fs");`، والملف `.mjs`. ماذا يظهر؟', 'Old code has `const fs = require("fs");`, and the file is a `.mjs`. What comes up?'), [
      '`require is not defined`',
      '`fs is not a function`',
      '`Cannot find package \'fs\'`',
      '`Unexpected token \'const\'`'
    ], B('‏`require` من النوع القديم. اكتب `import fs from "node:fs";`.', '`require` belongs to the old kind. Write `import fs from "node:fs";`.')),
    Q(B('من 1.4.2 إلى 1.5.0. ماذا وعدك صاحب الحزمة؟', 'From 1.4.2 to 1.5.0. What did the author of the package promise you?'), [
      B('شيء جديد، وكودك يبقى يعمل', 'something new, and your code still works'),
      B('إصلاح عيب، ولا شيء غير ذلك', 'a fault was repaired, and there is nothing else'),
      B('تغيير يكسر ما كان من قبل', 'a change that breaks what was before'),
      B('لا وعد، فالأرقام للزينة', 'no promise, as the numbers are for show')
    ], B('هذا وعد، وليس ضماناً. لذلك نشغّل الفحص بعد كل تحديث.', 'It is a promise and not a guarantee. So we run our checks after each update.')),
    Q(B('‏`"^0.3.1"`: هل تأخذ `0.4.0`؟', '`"^0.3.1"`: does it take `0.4.0`?'), [
      B('لا، فتحت الصفر الثاني هو الكاسر', 'no, below 1 the second number breaks things'),
      B('نعم، فالرقم الأول لم يتغير بعد', 'yes, as the first number did not change'),
      B('نعم، إن لم يكن هناك ملف قفل', 'yes, if there is no lockfile'),
      B('لا، فـ`^` تقبل نسخة واحدة', 'no, as `^` takes one version only')
    ], B('قبل 1.0.0 كل شيء قد يتغير، فتصير `^` أضيق.', 'Before 1.0.0 all may still change, so the `^` is narrower.')),
    Q(B('في تغيّر ملف القفل مئتا سطر، وأنت أضفت حزمة واحدة. ماذا تقرأ أولاً؟', 'The change of the lockfile has two hundred lines, and you added one package. What do you read first?'), [
      B('الأسماء الجديدة ومن أين جاءت', 'the new names and where they come from'),
      B('البصمات كلها، حرفاً بحرف', 'all fingerprints, letter for letter'),
      B('لا شيء، فالملف تكتبه آلة', 'nothing, as a machine writes this file'),
      B('الأقواس، لتتأكد أنها مغلقة', 'the brackets, to see that they are closed')
    ], B('حزم جديدة، أو عنوان ليس من المتجر، أو سكربت تثبيت: هذه الثلاثة هي المهم.', 'New packages, an address that is not the store, or an install script: these three matter.')),
    Q(B('لماذا نثبّت حزمة واحدة في كل تحديث؟', 'Why do we update one package at a time?'), [
      B('لنعرف أيها كسر البرنامج', 'so that we know which one broke the program'),
      B('لأن npm لا يقبل اثنتين معاً', 'because npm does not take two at once'),
      B('لأن المتجر يحسب كل تنزيل', 'because the store counts each download'),
      B('ليبقى ملف القفل قصيراً', 'so that the lockfile stays short')
    ], B('عشر حزم معاً وخطأ واحد تعني عشرة متهمين.', 'Ten packages at once and one error mean ten suspects.')),
    Q(B('نفّذت `npm audit fix --force` فانكسر البرنامج. ماذا فعلت `--force`؟', 'You ran `npm audit fix --force`, and the program broke. What did the `--force` do?'), [
      B('أخذت نسخاً كاسرة خارج المدى', 'it took breaking versions outside the range'),
      B('حذفت الحزم التي فيها ثغرات', 'it deleted the packages with a weakness'),
      B('أوقفت كل سكربتات التثبيت', 'it stopped all install scripts'),
      B('غيّرت كود برنامجك أنت', 'it changed the code of your own program')
    ], B('ارجع بـ`git restore` إلى الملفين، ثم `npm ci`، وحدّث واحدة واحدة.', 'Go back with a `git restore` of the two files and an `npm ci`, and then update one by one.')),
    Q(B('أي حزمة لا تحتاج إليها لأن Node يفعلها وحده؟', 'Which package do you not need, as Node does it by itself?'), [
      B('قراءة ملف `.env`', 'one that reads a `.env` file'),
      B('قراءة ملف Excel', 'one that reads an Excel file'),
      B('صنع ملف PDF', 'one that makes a PDF'),
      B('الاتصال بقاعدة PostgreSQL', 'one that talks to PostgreSQL')
    ], B('‏`--env-file` موجود في Node. اسأل دائماً هذا السؤال أولاً.', '`--env-file` is in Node. Always ask this question first.')),
    Q(B('حزمة اسمها `mokha-mony`، وأنت تريد `mokha-money`. ما الخطر؟', 'There is a package called `mokha-mony`, and you want `mokha-money`. What is the danger?'), [
      B('اسم قريب ينتظر خطأ الكتابة', 'a similar name that waits for a typing mistake'),
      B('نسخة أقدم من الحزمة نفسها', 'it is an older version of the same package'),
      B('ترجمة للحزمة بلغة أخرى', 'it is the package in another language'),
      B('لا خطر، فالمتجر يصحح الاسم', 'none, as the store corrects the name')
    ], B('قد تحمل سكربتاً يعمل لحظة التثبيت ويقرأ ملفاتك.', 'It may carry a script that runs during the install and reads your files.')),
    Q(B('الحزمة تطلب سكربت تثبيت، ولا تعرف لماذا. ماذا تفعل؟', 'A package wants to run an install script, and you do not know why. What do you do?'), [
      B('أقرأ السكربت قبل أن أسمح به', 'read the script before I allow it'),
      B('أسمح، فكل الحزم تطلب ذلك', 'allow it, as all packages ask for that'),
      B('أسمح، ثم أفحص الجهاز بعدها', 'allow it, and check the computer later'),
      B('أثبّتها على الخادم بدل جهازي', 'install it on the server and not here')
    ], B('السكربت يعمل بصلاحياتك كلها، وفي لحظة. بعدها فات الوقت.', 'The script runs with all your rights, in a moment. Afterwards it is too late.')),
    Q(B('‏`money.mjs` فيه سطر واحد: `export { withVat, format } from "mokha-money";`. لماذا نبقيه؟', '`money.mjs` has one line: `export { withVat, format } from "mokha-money";`. Why do we keep it?'), [
      B('مكان واحد نغيّره إن تغيّرت الحزمة', 'it is the one place to change if the package does'),
      B('الحزم لا تُستورد من مجلد `src`', 'packages cannot be imported from the folder `src`'),
      B('يجعل الحساب أسرع عند البدء', 'it makes the calculation faster at the start'),
      B('بدونه يضيع ملف القفل', 'without it the lockfile gets lost')
    ], B('التقرير لا يعرف من أين جاءت الدالة، فلا يتأثر بتبديلها.', 'The report does not know where the function comes from, so a change does not touch it.')),
    Q(B('‏`readConfig` ترمي خطأ عند أول إعداد ناقص. ما العيب؟', '`readConfig` throws at the first missing setting. What is wrong with that?'), [
      B('يكتشف زميلك النواقص واحداً واحداً', 'a colleague finds the missing ones one by one'),
      B('يتوقف البرنامج مبكراً جداً', 'the program stops far too early'),
      B('لا يظهر اسم الإعداد الناقص', 'the name of the missing one does not show'),
      B('يبقى ملف `.env` مفتوحاً', 'the `.env` file stays open')
    ], B('اجمع العيوب في قائمة، ثم ارمِ خطأ واحداً في الآخر.', 'Collect the faults in a list, and throw one error at the end.')),
    Q(B('الإعداد مكتوب في `.env`، وفي بيئة الجهاز قيمة أخرى للاسم نفسه. أيهما يصل؟', 'A setting is in `.env`, and the computer has another value under the same name. Which one arrives?'), [
      B('قيمة الجهاز، فهي أقوى', 'the one of the computer, as it is stronger'),
      B('قيمة الملف، فهو أقرب', 'the one of the file, as it is nearer to the code'),
      B('الاثنتان، وبينهما فاصلة', 'both, with a comma between them'),
      B('لا شيء، ويظهر خطأ', 'none, and there is an error')
    ], B('لذلك يعمل البرنامج نفسه على الخادم بقيم اللوحة، ولو بقي ملف قديم.', 'So the same program works on a server with the values of its panel, even if an old file is lying there.')),
    Q(B('‏`SMS_TOKEN=ab#cd` في `.env`، والخدمة ترفض المفتاح. ما السبب؟', '`.env` has `SMS_TOKEN=ab#cd`, and the service refuses the key. Why?'), [
      B('قُطعت القيمة عند `#`', 'the value was cut off at the `#`'),
      B('المفاتيح لا تُكتب في `.env`', 'keys are not written into `.env`'),
      B('الاسم يجب أن يبدأ بـ`VITE_`', 'the name has to begin with `VITE_`'),
      B('تنقص فاصلة منقوطة في الآخر', 'a semicolon is missing at the end')
    ], B('ما بعد `#` تعليق. ضع القيمة بين علامتي تنصيص.', 'What comes after a `#` is a comment. Put the value into quotes.')),
    Q(B('أين ترى مفتاحاً وُضع في كود صفحة؟', 'Where can a key be seen that was put into the code of a page?'), [
      B('عند كل زائر يفتح أدوات المطور', 'at every visitor who opens the developer tools'),
      B('على جهازك أنت وحدك وقت الكتابة', 'only on your own computer while you write'),
      B('على الخادم الذي يرسل الصفحة فقط', 'only on the server that sends the page'),
      B('لا أحد، فالمجمّع يصغّر الكود', 'nowhere, as the bundler makes the code small')
    ], B('التصغير ليس إخفاء. ما يصل إلى المتصفح يصل إلى صاحبه.', 'Small does not mean hidden. What gets to a browser gets to its owner.')),
    Q(B('صفحة فيها ثلاث وحدات صغيرة وبلا حزم. ما الذي تحتاج إليه؟', 'A page has three small modules and no packages. What do you need?'), [
      '`<script type="module">`',
      B('‏Vite مع `npm run build`', 'Vite with `npm run build`'),
      B('خريطة أسماء لكل ملف', 'an import map for each file'),
      B('‏`require` في أول الصفحة', 'a `require` at the top of the page')
    ], B('أضف الأداة حين تظهر المشكلة التي تحلها، وليس قبلها.', 'Add a tool when the problem that it solves comes up, and not before.')),
    Q(B('‏`npm run dev` يعمل، وبعد النشر الشاشة بيضاء. ما أول ما تفحصه؟', '`npm run dev` works, and after publishing the screen is white. What do you look at first?'), [
      B('هل نشرتُ `dist` أم `src`؟', 'did I publish `dist` or `src`?'),
      B('هل عند الزائر Node على جهازه؟', 'does the visitor have Node?'),
      B('هل وصل `node_modules` إلى الموقع؟', 'did `node_modules` get to the site?'),
      B('هل ملف `.env` على الموقع؟', 'is the `.env` file on the site?')
    ], B('‏`src` لا يفهمه المتصفح وحده. ثم انظر في `Network`: أي ملف رقمه 404؟', 'A browser alone does not understand `src`. Then look at `Network`: which file has a 404?')),
    Q(B('في اسم الملف `index-C_HdeZsH.js`، ما فائدة الحروف الغريبة؟', 'In the file name `index-C_HdeZsH.js`, what are the strange letters for?'), [
      B('تتغير مع الكود، فلا تبقى نسخة قديمة', 'they change with the code, so no old copy stays'),
      B('تخفي اسم الملف الحقيقي عن الزائر', 'they hide the real file name from visitors'),
      B('تقول أي متصفح يستطيع تشغيله', 'they say which browser can run it'),
      B('كلمة سر يفتح بها الخادم الملف', 'they are a password for the server')
    ], B('المتصفح يحتفظ بالملف طويلاً بأمان، فالاسم الجديد ملف جديد.', 'The browser can safely keep the file for long, as a new name is a new file.')),
    Q(B('زميل يقول: «عندي يعمل». أي ملف يفسّر الفرق بينكما أولاً؟', 'A colleague says: “It works for me.” Which file explains the difference first?'), [
      '`package-lock.json`',
      '`README.md`',
      '`.gitignore`',
      '`src/config.mjs`'
    ], B('قارن النسخ أولاً: هل نفّذ كلاكما `npm ci` على القفل نفسه؟', 'Compare the versions first: did you both run `npm ci` with the same lockfile?'))
  ]
};
