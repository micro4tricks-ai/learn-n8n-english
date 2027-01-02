// JavaScript week 28, day 6 — review, the project of month 7 (mokha-handover: an old program becomes a TypeScript project that a team can take over, and a checker looks at what is in Git) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 with Git 2.56, ESLint 10.17, typescript-eslint 8.79, Prettier 3.10, TypeScript 6.0, Vitest 5.0.3, husky 9.1 and lint-staged 17.7: the solution gets 50 of 50, and each of 17 weak hand-ins made on purpose gets less, for the right reason.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع الشهر: التسليم', 'Review and the project of the month: the handover'),
  goal: B('تحوّل برنامجاً قديماً فوضوياً إلى مشروع يستلمه فريق: أنواع واختبارات وحراس وتاريخ نظيف وأوراق، وينسخه فاحص من Git ويجرّبه بخمسين فحصاً. ثم اختبار الأسبوع.',
        'You turn an old, messy program into a project that a team can take over: types, tests, guards, a clean history and papers. A checker copies it out of Git and tries it in fifty ways. Then comes the test of the week.'),
  review: [
    B('‏ESLint تقرأ الكود دون أن تشغّله، وتجد ما هو سليم في اللغة وخاطئ في المعنى. ومعها الأنواع ترى الوعد الذي لا ينتظره أحد.', 'ESLint reads the code without running it, and finds what is right in the language and wrong in the meaning. With the types it also sees the promise that nobody waits for.'),
    B('الشكل للأداة، والمعنى للناس. ‏Prettier تكتب، ولا يناقشها أحد.', 'Looks belong to the tool, and meaning to people. Prettier writes, and nobody argues with it.'),
    B('أمر واحد يفحص كل شيء: ‏`npm run check`. ومن لا يشغّله يذكّره الخطاف ثم الخادم.', 'One command checks everything: `npm run check`. Those who forget it are reminded by the hook, and then by the server.'),
    B('صورة واحدة لموضوع واحد، ورسالتها تجيب عن «لماذا؟».', 'One commit for one subject, with a message that answers “why?”.'),
    B('ما دخل Git لا يخرج منه. المفتاح الذي دخل يُلغى أولاً، ثم نتكلم عن التاريخ.', 'What went into Git does not leave it. A key that went in is cancelled first, and then we talk about the history.'),
    B('المشروع الجيد يعمل عند غيرك: انسخه من Git إلى مجلد فارغ، واتبع README حرفياً.', 'A good project works for somebody else: copy it out of Git into an empty folder, and follow the README to the letter.')
  ],
  project: B('**مشروع الشهر السابع: ‏`mokha-handover`، التسليم.** قبل سنتين كتب شخص برنامجاً في ليلة واحدة: يقرأ طلبات اليوم ويطبع تقريراً لهدى. رحل الشخص، وبقي `app.js`. ستجعل منه **مشروعاً يستلمه فريق**: ‏TypeScript، واختبارات، وحراس، وتاريخ يُقرأ، وأوراق.\n\nوهذه المرة ينظر الفاحص إلى **ما في Git**، لا إلى مجلدك. ينسخه إلى مجلد جديد كما سيفعل زميلك. فما نسيت أن تضيفه غير موجود.\n\n```text\nmokha-handover/\n  app.js  orders.txt  check.mjs        given: the old program, an example, the checker\n  src/orders.ts   src/orders.test.ts   <- yours, and so is all below\n  src/price.ts    src/price.test.ts\n  src/report.ts   src/report.test.ts\n  src/main.ts\n  package.json  package-lock.json  tsconfig.json  eslint.config.js\n  .gitignore  .gitattributes  .prettierignore  .env.example  .husky/\n  README.md  CHANGELOG.md  docs/decisions/0001-….md\n```\n\n**الأدوات** (من الأيام الخمسة). رقم TypeScript مكتوب لأن typescript-eslint لا تدعم 7 بعد:\n\n```text\nnpm init -y\nnpm install --save-dev eslint @eslint/js typescript-eslint typescript@6 prettier vitest @types/node husky lint-staged\n```\n\n**ماذا يفعل البرنامج؟** ‏`node src/main.ts orders.txt`، ومع `--save report.txt` يحفظ التقرير أيضاً. شغّل القديم أولاً: ‏`node app.js orders.txt`. فيه **خمسة أخطاء**. ثلاثة لاحظتها هدى: المجموع يعدّ كل الطلبات، وعشرة أكياس بلا خصم، والملف المحفوظ فارغ. والآخران يراهما من ينظر إلى السطور جيداً.\n\n**القواعد:**\n\n- السطر خمسة أجزاء بينها `;`: الرقم، والزبون، والقهوة، والحالة، والمدينة. المسافات حولها لا تهم، والأسطر الفارغة تُترك، لكنها **تُعد** في أرقام الأسطر.\n- ‏House blend بـ25 ريالاً، وYirgacheffe بـ30، وDecaf بـ28.\n- **عشرة أكياس أو أكثر** في الطلب كله: خصم العُشر.\n- التوصيل في Riyadh ‏20 ريالاً، ومجاني من 200 ريال بعد الخصم. وفي أي مدينة أخرى 35 دائماً.\n- الطلب `cancelled` لا يظهر ولا يُحسب. والحالات الأخرى `new` و`paid`.\n- ما لا يُقرأ يُذكر في آخر التقرير، ولا يوقف الباقي.\n\n**التقرير لملف المثال:**\n\n```text\nMK-1042  Reem  x3  98.00\nMK-1043  Fahad  x10  270.00\nMK-1045  Abu Ali  x8  200.00\nMK-1047  Reem  x11  323.00\n\n4 orders, 891.00 riyals\nline 6: unknown coffee "Mocha"\nline 8: "two" is not a number of bags\n```\n\nوالرسالتان الباقيتان: ‏`unknown status "lost"`، و`expected 5 parts, found 3` (الجزء الفارغ لا يُعد). لكل سطر أول خطأ فيه، من اليسار إلى اليمين. وملف غير موجود، أو تشغيل بلا ملف: رسالة قصيرة على stderr ورمز 1.\n\n**ما يتفق عليه الملفات** (الفاحص يناديها بهذه الأسماء، والمبالغ **بالهللات**):\n\n```text\ntype Line  = { name: string; bags: number }\ntype Order = { number: string; customer: string; lines: Line[]; status: "new" | "paid" | "cancelled"; city: string }\n\nsrc/price.ts    total(lines: Line[], city: string): number\nsrc/orders.ts   parseOrders(text: string): { orders: Order[]; problems: string[] }\nsrc/report.ts   report(orders: Order[], problems: string[]): string      ends with a new line\n```\n\n**خطوات العمل:**\n\n1. ‏`git init -b main`، ثم `.gitignore` **قبل** أول `git add`: فيه `node_modules/` و`check-rooms/` و`.env` و`report.txt`.\n2. في `app.js` مفتاح مكتوب. انقله إلى `.env`، واكتب `SMS_KEY=` في `.env.example`. **ثم** خذ أول صورة.\n3. الأدوات، وخمسة سكربتات: ‏`format:check` و`lint` و`types` و`test`، و`check` تشغّلها كلها. وضع `check.mjs` و`check-rooms/` فيما تتركه Prettier وESLint.\n4. الخطافان: ‏`pre-commit` و`commit-msg`. سكربت الرسالة في اليوم الرابع.\n5. الآن الكود، ملفاً بعد ملف، مع اختباره، وصورة لكل موضوع.\n6. احذف `app.js`. ‏Git يتذكره.\n7. ‏README بالأجزاء الخمسة، وCHANGELOG، وقرار واحد مكتوب: مثلاً لماذا الهللات؟\n8. ‏`npm version 1.0.0 -m "chore: release %s"`. الرسالة ضرورية: دونها يكتب npm عنواناً هو الرقم وحده، فيرفضه خطافك.\n\nثم `node check.mjs`: خمسون فحصاً في أقل من دقيقة. ينسخ ما في Git كما يصل إلى جهاز Windows، ويشغّل البرنامج والحراس، ويضع أخطاء عن قصد ليرى من يوقفها، ويجرّب اختباراتك على 19 نسخة خاطئة.',
        '**The project of month seven: `mokha-handover`.** Two years ago somebody wrote a program in one night: it reads the orders of the day and prints a report for Huda. That person has left, and `app.js` has stayed. You will make of it **a project that a team can take over**: TypeScript, tests, guards, a history that can be read, and papers.\n\nAnd this time the checker looks at **what is in Git**, and not at your folder. It copies it into a new one, as your colleague will. What you forgot to add is not there.\n\n```text\nmokha-handover/\n  app.js  orders.txt  check.mjs        given: the old program, an example, the checker\n  src/orders.ts   src/orders.test.ts   <- yours, and so is all below\n  src/price.ts    src/price.test.ts\n  src/report.ts   src/report.test.ts\n  src/main.ts\n  package.json  package-lock.json  tsconfig.json  eslint.config.js\n  .gitignore  .gitattributes  .prettierignore  .env.example  .husky/\n  README.md  CHANGELOG.md  docs/decisions/0001-….md\n```\n\n**The tools** (from the five days). TypeScript has its number, as typescript-eslint does not support 7 yet:\n\n```text\nnpm init -y\nnpm install --save-dev eslint @eslint/js typescript-eslint typescript@6 prettier vitest @types/node husky lint-staged\n```\n\n**What does the program do?** `node src/main.ts orders.txt`, and with `--save report.txt` it also saves the report. Run the old one first: `node app.js orders.txt`. It has **five faults**. Huda noticed three: the total counts every order, ten bags get no discount, and the saved file is empty. The other two are seen by those who look at the lines closely.\n\n**The rules:**\n\n- A line has five parts with `;` between them: the number, the customer, the coffee, the status and the city. Spaces around them do not matter, and empty lines are passed over, but they **do count** in the numbers of the lines.\n- House blend costs 25 riyals, Yirgacheffe 30, and Decaf 28.\n- **Ten bags or more** in the whole order: a tenth off.\n- Delivery in Riyadh costs 20 riyals, and is free from 200 riyals after the discount. In any other city it is always 35.\n- An order that is `cancelled` is neither shown nor counted. The other statuses are `new` and `paid`.\n- What cannot be read is named at the end of the report, and does not stop the rest.\n\n**The report for the example:**\n\n```text\nMK-1042  Reem  x3  98.00\nMK-1043  Fahad  x10  270.00\nMK-1045  Abu Ali  x8  200.00\nMK-1047  Reem  x11  323.00\n\n4 orders, 891.00 riyals\nline 6: unknown coffee "Mocha"\nline 8: "two" is not a number of bags\n```\n\nThe other two messages are `unknown status "lost"` and `expected 5 parts, found 3` (an empty part does not count). Each line gets the first mistake in it, from left to right. A file that is not there, or a call without a file, gives a short message on stderr and the exit code 1.\n\n**What the files agree on** (the checker calls them by these names, and sums are in **halalas**):\n\n```text\ntype Line  = { name: string; bags: number }\ntype Order = { number: string; customer: string; lines: Line[]; status: "new" | "paid" | "cancelled"; city: string }\n\nsrc/price.ts    total(lines: Line[], city: string): number\nsrc/orders.ts   parseOrders(text: string): { orders: Order[]; problems: string[] }\nsrc/report.ts   report(orders: Order[], problems: string[]): string      ends with a new line\n```\n\n**How to work:**\n\n1. `git init -b main`, and then `.gitignore` **before** the first `git add`: with `node_modules/`, `check-rooms/`, `.env` and `report.txt`.\n2. There is a key written in `app.js`. Move it to `.env`, and write `SMS_KEY=` in `.env.example`. **Then** make the first commit.\n3. The tools, and five scripts: `format:check`, `lint`, `types`, `test`, and `check`, which runs them all. Put `check.mjs` and `check-rooms/` among the things that Prettier and ESLint leave alone.\n4. The two hooks: `pre-commit` and `commit-msg`. The script for the message is in day four.\n5. Now the code, file by file, each with its test, and one commit for each subject.\n6. Delete `app.js`. Git remembers it.\n7. A README with the five parts, a CHANGELOG, and one written decision: why halalas, for example?\n8. `npm version 1.0.0 -m "chore: release %s"`. The message is needed: without it npm writes a title that is nothing but the number, and your hook refuses it.\n\nThen `node check.mjs`: fifty checks in less than a minute. It copies what is in Git the way it arrives on a Windows computer, runs the program and the guards, plants mistakes on purpose to see who stops them, and tries your tests on 19 wrong copies.'),
  data: `// ----- app.js -----
// app.js: written in one night, two years ago.   node app.js orders.txt report.txt
import { readFileSync } from "fs";
import { writeFile } from "fs/promises";
var key = "mokha-demo-key-20250117"; // the message company, for later
var data = readFileSync(process.argv[2], "utf8").split("\\n");
let out = "", tmp = 0, cnt = 0, flag = false;
for (let i = 0; i < data.length; i++) {
  if (data[i] != "") {
    let p = data[i].split(";").map((a) => a.trim());
    let s = 0, n = 0;
    let st = p[3];
    for (const q of p[2].split(",")) {
      let y = q.trim().split(" x");
      if (y[0] == "House blend") { s = s + 2500 * y[1]; } else { if (y[0] == "Yirgacheffe") { s = s + 3000 * y[1]; } else { if (y[0] == "Decaf") { s = s + 2800 * y[1]; } } }
      n = n + y[1];
    }
    if (n > 10) { s = s - s / 10; }
    if (p[4] == "Riyadh") { if (s < 20000) { s = s + 2000; } } else { s = s + 3500; }
    if (st = "cancelled") { tmp = tmp + s; cnt = cnt + 1; }
    out = out + p[0] + "  " + p[1] + "  x" + n + "  " + (s / 100).toFixed(2) + "\\n";
  }
}
out = out + "\\n" + cnt + " orders, " + (tmp / 100).toFixed(2) + " riyals\\n";
console.log(out);
if (process.argv[3]) { writeFile(process.argv[3], out); process.exit(0); }

// ----- orders.txt -----
MK-1042; Reem; House blend x2, Decaf x1; paid; Riyadh
MK-1043; Fahad; Yirgacheffe x10; paid; Riyadh
MK-1044; Maha; Decaf x3; cancelled; Jeddah

MK-1045; Abu Ali; House blend x8; new; Riyadh
MK-1046; Noura; Mocha x2; paid; Abha
MK-1047; Reem; Yirgacheffe x6, Decaf x5; paid; Jeddah
MK-1048; Fahad; Decaf xtwo; new; Riyadh

// ----- check.mjs -----
// node check.mjs: takes what is in Git, and not what is in your folder, and tries it like somebody who sees it for the first time
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { delimiter, dirname, join, relative } from "node:path";

const here = import.meta.dirname, rooms = join(here, "check-rooms"), clone = join(rooms, "clone");
const env = { ...process.env, NO_COLOR: "1", PATH: join(here, "node_modules", ".bin") + delimiter + process.env.PATH };
delete env.FORCE_COLOR;
const sh = (line, cwd = clone) => { const done = spawnSync(line, { cwd, env, encoding: "utf8", shell: true }); return { ok: done.status === 0, text: done.stdout + done.stderr }; };
const tryGit = (args, cwd = here) => { const done = spawnSync("git", args, { cwd, env, encoding: "utf8" }); return { ok: done.status === 0, text: String(done.stdout), all: String(done.stdout) + done.stderr }; };
const git = (...args) => tryGit(args).text.trim();
const results = [];
const say = (name, note) => { results.push(!note); console.log(note ? \`✗ \${name}\\n    \${String(note).trim().split("\\n").slice(0, 6).join("\\n    ")}\` : \`✓ \${name}\`); };
const part = (name) => console.log(\`\\n\${name}\`);
const read = (file) => existsSync(join(clone, file)) ? readFileSync(join(clone, file), "utf8").replaceAll("\\r\\n", "\\n") : "";
const stop = (note) => { console.log(note); rmSync(rooms, { recursive: true, force: true, maxRetries: 5 }); process.exit(1); };

if (!existsSync(join(here, ".git"))) stop("no Git in this folder yet:  git init -b main");
if (!tryGit(["rev-parse", "HEAD"]).ok) stop("nothing is committed yet");
let vitest;
try { vitest = join(dirname(createRequire(join(here, "x.js")).resolve("vitest/package.json")), "vitest.mjs"); } catch { stop("the tools are not in this folder yet: see the first step"); }
rmSync(rooms, { recursive: true, force: true });
const dirty = git("status", "--porcelain");

// ----- the three files again, written by somebody else. With one change each they become wrong.
const PRICE = \`export * from "./price.real.ts";
const P = { "House blend": 2500, Yirgacheffe: 3000, Decaf: 2800 };
export const total = (lines, city) => {
  const bags = lines.reduce((n, l) => n + l.bags, 0), goods = lines.reduce((n, l) => n + P[l.name] * l.bags, 0);
  const left = bags >= 10 ? goods * 9 / 10 : goods;
  return left + (city !== "Riyadh" ? 3500 : left >= 20000 ? 0 : 2000);
};\`;
const ORDERS = \`export * from "./orders.real.ts";
const COFFEE = ["House blend", "Yirgacheffe", "Decaf"], STATUS = ["new", "paid", "cancelled"];
const one = (row) => {
  const all = row.split(";").map((p) => p.trim()), full = all.filter((p) => p !== "").length;
  if (all.length !== 5 || full !== 5) return "expected 5 parts, found " + full;
  const [number, customer, coffee, status, city] = all, lines = [];
  for (const piece of coffee.split(",")) {
    const [name, bags = ""] = piece.trim().split(" x");
    if (!COFFEE.includes(name)) return 'unknown coffee "' + name + '"';
    if (!/^[1-9][0-9]*$/.test(bags)) return '"' + bags + '" is not a number of bags';
    lines.push({ name, bags: Number(bags) });
  }
  if (!STATUS.includes(status)) return 'unknown status "' + status + '"';
  return { number, customer, lines, status, city };
};
export const parseOrders = (text) => {
  const orders = [], problems = [];
  text.split("\\\\n").forEach((row, i) => {
    if (!row.trim()) return;
    const order = one(row);
    if (typeof order === "string") problems.push("line " + (i + 1) + ": " + order); else orders.push(order);
  });
  return { orders, problems };
};\`;
const REPORT = \`export * from "./report.real.ts";
import { total } from "./price.ts";
const money = (h) => (h / 100).toFixed(2);
export const report = (orders, problems) => {
  const real = orders.filter((o) => o.status !== "cancelled"), rows = real.map((o) => [o, total(o.lines, o.city)]);
  return rows.map(([o, t]) => o.number + "  " + o.customer + "  x" + o.lines.reduce((n, l) => n + l.bags, 0) + "  " + money(t) + "\\\\n").join("")
    + "\\\\n" + real.length + " orders, " + money(rows.reduce((n, [, t]) => n + t, 0)) + " riyals\\\\n" + problems.map((p) => p + "\\\\n").join("");
};\`;
const RIGHT = { price: PRICE, orders: ORDERS, report: REPORT };
const MISTAKES = [
  ["price", "10 bags get no discount", "bags >= 10", "bags > 10"],
  ["price", "9 bags get one", "bags >= 10", "bags >= 9"],
  ["price", "only bags of one kind are counted for the discount", "bags >= 10", "lines.some((l) => l.bags >= 10)"],
  ["price", "delivery in Riyadh costs something at exactly 200 riyals", "left >= 20000", "left > 20000"],
  ["price", "delivery to other cities is free from 200 riyals too", "city !== \\"Riyadh\\" ? 3500 : left >= 20000 ? 0 : 2000", "left >= 20000 ? 0 : city !== \\"Riyadh\\" ? 3500 : 2000"],
  ["price", "Decaf has the price of House blend", "Decaf: 2800", "Decaf: 2500"],
  ["orders", "the lines are counted from zero", "(i + 1)", "i"],
  ["orders", "empty lines are not counted", "text.split(\\"\\\\n\\")", "text.split(\\"\\\\n\\").filter((r) => r.trim())"],
  ["orders", "a coffee that nobody knows is passed over in silence", "if (!COFFEE.includes(name)) return 'unknown coffee \\"' + name + '\\"';", "if (!COFFEE.includes(name)) continue;"],
  ["orders", "zero bags are an order", "[1-9][0-9]*$", "[0-9]+$"],
  ["orders", "only the first coffee of a line is read", "coffee.split(\\",\\")", "coffee.split(\\",\\").slice(0, 1)"],
  ["orders", "any word will do as a status", "!STATUS.includes(status)", "!status"],
  ["orders", "after one wrong line nothing more is read", "if (!row.trim())", "if (!row.trim() || problems.length)"],
  ["orders", "the spaces stay in the names", "map((p) => p.trim())", "map((p, n) => n === 1 ? p : p.trim())"],
  ["report", "cancelled orders are counted", "o.status !== \\"cancelled\\"", "o"],
  ["report", "what was not read is kept quiet", "problems.map((p) => p + \\"\\\\n\\").join(\\"\\")", "\\"\\""],
  ["report", "the total is a hundred times too big", "money(rows.reduce", "String(rows.reduce"],
  ["report", "the bags are glued together and not added", "n + l.bags, 0)", "n + String(l.bags), \\"\\")"],
  ["report", "98.00 is written as 98", ".toFixed(2)", ""],
];
function room(name, file, text) {
  cpSync(join(clone, "src"), join(rooms, "v", name, "src"), { recursive: true });
  const at = join(rooms, "v", name, "src");
  cpSync(join(at, file + ".ts"), join(at, file + ".real.ts"));
  writeFileSync(join(at, file + ".ts"), text);
}

const ORDER = (coffee, status = "paid", city = "Riyadh") => \`MK-7; Omar; \${coffee}; \${status}; \${city}\`;
const program = (text, more = "") => {
  writeFileSync(join(rooms, "in.txt"), text);
  const done = spawnSync(process.execPath, [join(clone, "src", "main.ts"), join(rooms, "in.txt"), ...(more ? [more, join(rooms, "out.txt")] : [])], { cwd: clone, env, encoding: "utf8" });
  return done.status === 0 ? done.stdout.replaceAll("\\r\\n", "\\n").trimEnd() : \`it ended with \${done.status}: \${done.stderr}\`;
};
const same = (text, want) => { const got = program(text); return got === want ? "" : \`wanted: \${JSON.stringify(want)}\\ngot:    \${JSON.stringify(got)}\`; };

try {
  mkdirSync(rooms);
  part("1. What is in Git");
  const copy = tryGit(["clone", "-q", "--no-hardlinks", "-c", "core.autocrlf=true", here, clone]);   // as on many Windows computers
  if (!copy.ok) stop(copy.all);
  say("the folder is clean: everything is committed or ignored", dirty);
  const titles = git("log", "--format=%s").split("\\n"), odd = titles.filter((title) => !/^(feat|fix|refactor|docs|test|chore|style|build|ci)(\\([\\w-]+\\))?!?: \\S.{5,}$/.test(title) || title.length > 72);
  say("at least eight commits", titles.length < 8 && \`there are \${titles.length}\`);
  say("every title has the agreed shape", odd.length && odd.join("\\n"));
  const why = git("log", "--format=%b%x00").split("\\0").filter((body) => body.replace(/^[\\w-]+-by:.*$/gim, "").trim().length >= 40);
  say("at least two messages also say why, below the title", why.length < 2 && \`there are \${why.length}\`);
  const ever = new Set(git("log", "--all", "--format=", "--name-only").split("\\n")), never = [...ever].filter((file) => /(^|\\/)(node_modules\\/|check-rooms\\/|report\\.txt$|\\.env$)/.test(file));
  say("no .env, no node_modules and no report.txt, not even in an old commit", never.length && never.slice(0, 5).join("\\n"));
  const key = ["mokha", "demo", "key"].join("-"), seen = git("log", "--all", "--format=%h %s", "-S" + key);
  say("the key of the old program was never committed", seen && \`it is in the history, and there it stays:\\n\${seen}\`);
  say("Git ignores .env, and .env.example names what belongs in it", !tryGit(["check-ignore", "-q", ".env"]).ok ? ".env is not ignored" : !/^SMS_KEY=/m.test(read(".env.example")) && "no line SMS_KEY= in .env.example");
  say("package-lock.json is there, and the old app.js is not", !read("package-lock.json") ? "no package-lock.json: npm ci needs it" : existsSync(join(clone, "app.js")) && "app.js is still there. Git remembers it, you may delete it");
  const tagged = tryGit(["show", "v1.0.0:package.json"]);
  say("v1.0.0 is a tag with a message, on a commit whose package.json says 1.0.0", !tagged.ok ? "no tag v1.0.0" : git("cat-file", "-t", "v1.0.0") !== "tag" ? "a light tag: npm version or git tag -a makes the right kind" : JSON.parse(tagged.text).version !== "1.0.0" && "there the version is " + JSON.parse(tagged.text).version);
  const absent = ["orders", "price", "report", "main"].map((name) => \`src/\${name}.ts\`).filter((file) => !existsSync(join(clone, file)));
  if (absent.length) stop(\`\\nnot in Git: \${absent.join(", ")}. Not written yet, or not added? This will tell you:  git check-ignore -v \${absent[0]}\`);

  part("2. The program");
  say("the example", same(readFileSync(join(here, "orders.txt"), "utf8"), "MK-1042  Reem  x3  98.00\\nMK-1043  Fahad  x10  270.00\\nMK-1045  Abu Ali  x8  200.00\\nMK-1047  Reem  x11  323.00\\n\\n4 orders, 891.00 riyals\\nline 6: unknown coffee \\"Mocha\\"\\nline 8: \\"two\\" is not a number of bags"));
  say("the borders: 9 bags, 200 riyals, another city", same([ORDER("House blend x9", "new", "Abha"), ORDER("House blend x7"), ORDER("House blend x9")].join("\\n"), "MK-7  Omar  x9  260.00\\nMK-7  Omar  x7  195.00\\nMK-7  Omar  x9  225.00\\n\\n3 orders, 680.00 riyals"));
  say("lines that are wrong", same([ORDER("Decaf x0"), ORDER("Decaf x1, Decaf x2.5"), "", ORDER("Decaf"), ORDER("Decaf x1", "lost"), "MK-7; Omar; Decaf x1", ORDER("Decaf x1", "paid", "")].join("\\n"), "\\n0 orders, 0.00 riyals\\nline 1: \\"0\\" is not a number of bags\\nline 2: \\"2.5\\" is not a number of bags\\nline 4: \\"\\" is not a number of bags\\nline 5: unknown status \\"lost\\"\\nline 6: expected 5 parts, found 3\\nline 7: expected 5 parts, found 4"));
  say("names that every object in JavaScript knows", same([ORDER("constructor x1"), ORDER("Decaf x1", "toString")].join("\\n"), "\\n0 orders, 0.00 riyals\\nline 1: unknown coffee \\"constructor\\"\\nline 2: unknown status \\"toString\\""));
  say("a file from Windows", same(ORDER("Decaf x1", "paid", "Riyadh") + "\\r\\n\\r\\n" + ORDER("Tea x1") + "\\r\\n", "MK-7  Omar  x1  48.00\\n\\n1 orders, 48.00 riyals\\nline 3: unknown coffee \\"Tea\\""));
  const long = Array(5000).fill(ORDER("Decaf x1")).join("\\n"), shown = program(long, "--save"), saved = existsSync(join(rooms, "out.txt")) ? readFileSync(join(rooms, "out.txt"), "utf8").trimEnd() : "";
  say("--save writes the whole report, and not an empty file", !shown.endsWith("5000 orders, 240000.00 riyals") ? shown.slice(-200) : saved !== shown && \`\${saved.length} characters in the file, and \${shown.length} on the screen\`);
  const fail = (args, word) => { const done = spawnSync(process.execPath, [join(clone, "src", "main.ts"), ...args], { cwd: clone, env, encoding: "utf8" }); return done.status !== 1 ? \`it ended with \${done.status}\` : done.stdout ? "the message belongs on stderr" : /^\\s+at /m.test(done.stderr) ? "a stack trace is not a message for people" : !done.stderr.includes(word) && \`the message does not say “\${word}”\`; };
  say("a file that is not there: a message, and exit code 1", fail(["nothing.txt"], "nothing.txt"));
  say("no file at all: how to call it, and exit code 1", fail([], "main.ts"));

  part("3. The guards");
  const scripts = JSON.parse(read("package.json") || "{}").scripts ?? {}, names = ["format:check", "lint", "types", "test"];
  const lost = names.filter((name) => !scripts[name] || !(scripts.check ?? "").includes(name));
  say("npm run check is green in a fresh copy, and runs all four", lost.length ? "missing, or not in check: " + lost.join(", ") : (({ ok, text }) => !ok && text.split("\\n").filter((row) => row.trim() && !row.startsWith(">")).join("\\n"))(sh("npm run check")));
  const silent = readdirSync(join(clone, "src"), { recursive: true }).filter((file) => String(file).endsWith(".ts")).flatMap((file) => readFileSync(join(clone, "src", file), "utf8").split("\\n").flatMap((row, i) => /@ts-(ignore|nocheck)|\\bas any\\b|as unknown as/.test(row) || (/eslint-disable/.test(row) && !/ -- \\S/.test(row)) ? [\`src/\${file}:\${i + 1} \${row.trim()}\`] : []));
  say("no guard is silenced without a reason", silent.join("\\n"));
  const probe = (file, text, script) => { writeFileSync(join(clone, "src", file), text); const done = sh("npm run " + script); rmSync(join(clone, "src", file)); return done; };
  say("format:check stops a file with another look", probe("probe.ts", "export   const a = 'x'\\n", "format:check").ok && "nothing stopped it");
  const lint = probe("probe.ts", "const save = async (x: any) => { await Promise.resolve(x); };\\nexport function go(n: number) {\\n  save(n);\\n  return n == 1;\\n}\\n", "lint");
  for (const [rule, words] of [["no-floating-promises", "a promise that nobody waits for"], ["eqeqeq", "two equals signs"], ["no-explicit-any", "any"]]) say(\`lint stops \${words}\`, lint.ok || !lint.text.includes(rule) ? \`\${rule} said nothing\` : !lint.text.split("\\n").some((row) => row.includes(rule) && (/\\berror\\b/.test(row) || /max-warnings[ =]0/.test(scripts.lint))) && "it is only a warning, and a warning stops nobody");
  say("types stops text in place of a number", probe("probe.ts", "export const bags: number = \\"3\\";\\n", "types").ok && "nothing stopped it");
  say("test stops a red test", probe("probe.test.ts", "import { expect, it } from \\"vitest\\";\\nit(\\"is red\\", () => expect(1).toBe(2));\\n", "test").ok && "nothing stopped it");
  const hook = (name, ...args) => existsSync(join(clone, ".husky", name)) ? tryGit(["-c", \`alias.hook-try=!sh -e .husky/\${name}\`, "hook-try", ...args], clone) : undefined;
  const message = (text) => { writeFileSync(join(rooms, "message"), text + "\\n"); return hook("commit-msg", join(rooms, "message").replaceAll("\\\\", "/")); };
  say("the hook refuses the title “update”, and takes “feat: sell tea”", !message("update") ? "no .husky/commit-msg" : message("update").ok ? "“update” went through" : !message("feat: sell tea").ok && message("feat: sell tea").all);
  writeFileSync(join(clone, "src", "probe.ts"), "export const isOne = (n: number) => n == 1;\\n");
  tryGit(["add", "src/probe.ts"], clone);
  say("the hook before a commit stops a file with a mistake", ((done) => !done ? "no .husky/pre-commit" : done.ok ? "it went through" : !done.all.includes("eqeqeq") && done.all)(hook("pre-commit")));
  tryGit(["reset", "-q", "--hard"], clone);

  part("4. The tests");
  for (const [file, text] of Object.entries(RIGHT)) room("right-" + file, file, text);
  MISTAKES.forEach(([file, , from, to], i) => room("m" + i, file, RIGHT[file].replace(from, () => to)));
  const out = join(rooms, "tests.json");
  const run = spawnSync(process.execPath, [vitest, "run", "--root", rooms, "--dir", join(rooms, "v"), "--reporter=json", "--outputFile=" + out, "--testTimeout=4000", "--maxWorkers=4"], { cwd: rooms, env, encoding: "utf8" });
  const files = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")).testResults.map((file) => ({ room: relative(join(rooms, "v"), file.name).split(/[\\\\/]/)[0], red: file.assertionResults.find((test) => test.status === "failed") ?? (file.status === "failed" ? { title: "the file itself", failureMessages: [file.message] } : undefined) })) : [];
  if (!files.length) say("your tests", "no tests in src/, or Vitest did not start:\\n" + run.stderr);
  const red = files.find((file) => file.room.startsWith("right-") && file.red);
  say("they do not mind when the inside is written anew", red && \`\${red.room.slice(6)}.ts: “\${red.red.title}”\\n\${String(red.red.failureMessages[0]).split("\\n")[0]}\`);
  MISTAKES.forEach(([file, words], i) => say(\`\${file}: \${words}\`, !files.some((one) => one.room === "m" + i && one.red) && "nobody noticed: all of your tests stayed green"));

  part("5. The papers");
  const readme = read("README.md"), need = [["npm ci", /npm ci/], ["how to start it", /src\\/main\\.ts|npm start/], ["npm run check", /npm run check/], ["SMS_KEY", /SMS_KEY/], ["the folder src", /src/], ["at least four headings", /(^#{1,3} .+[^]*){4}/m]].filter(([, pattern]) => !pattern.test(readme));
  say("README.md: what, how, settings, check, where", need.length && "not found: " + need.map(([name]) => name).join(", "));
  const log = read("CHANGELOG.md");
  say("CHANGELOG.md: 1.0.0, its day, and what was repaired", !/^## \\[?1\\.0\\.0\\]?.*20\\d\\d/m.test(log) ? "no heading like  ## 1.0.0 (2 January 2027)" : !/repaired|fixed/i.test(log) && "no part “Repaired”");
  const folder = join(clone, "docs", "decisions"), pages = existsSync(folder) ? readdirSync(folder).filter((file) => file.endsWith(".md")) : [];
  say("docs/decisions: one page, with what was turned down and when to look again", !pages.length ? "no page yet" : !pages.some((file) => /turned down/i.test(read("docs/decisions/" + file)) && /again/i.test(read("docs/decisions/" + file))) && "the two parts are missing");
} finally {
  rmSync(rooms, { recursive: true, force: true, maxRetries: 5 });
}
console.log(\`\\n\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `50 of 50`، والمجلد نظيف في `git status`.', '`node check.mjs` says `50 of 50`, and the folder is clean in `git status`.'),
    B('نسخت المشروع بـ`git clone` إلى مجلد جديد، ونفّذت README حرفياً، وعمل من أول مرة.', 'You copied the project into a new folder with `git clone`, followed the README to the letter, and it worked the first time.'),
    B('تشرح أخطاء `app.js` الخمسة، وتدلّ في كل واحد على الاختبار الذي يمنع عودته.', 'You can explain the five faults of `app.js`, and for each one point at the test that keeps it from coming back.'),
    B('‏`git log --oneline` يحكي القصة لمن لم يكن معك.', '`git log --oneline` tells the story to somebody who was not there.'),
    B('القرار المكتوب فيه شيء رفضته حقاً، وسبب، ورقم أو حدث لإعادة النظر.', 'The written decision names something that you really turned down, a reason, and a number or an event for looking again.'),
    B('كتبت وصف طلب دمج للمشروع كله، وفيه سطران صادقان تحت «ما لم أفحصه».', 'You wrote the description of a pull request for the whole project, with two honest lines under “not checked”.')
  ],
  solution: B('أربعة ملفات كود في نحو مئة وعشرين سطراً، و18 اختباراً، وعشر صور في Git.\n\n**الأخطاء الخمسة في القديم، وما كان سيمنع كلاً منها:**\n\n| الخطأ | السطر | من كان سيوقفه |\n|---|---|---|\n| المجموع يعدّ كل الطلبات | ‏`if (st = "cancelled")` علامة واحدة، والعدّ للملغى لا لغيره | ‏ESLint: ‏`no-cond-assign` |\n| لا خصم عند عشرة | ‏`n > 10` | اختبار الحد فقط |\n| ‏`x021` مكان `x3` | ‏`n + y[1]` يلصق نصاً | ‏TypeScript: نص مكان رقم |\n| قهوة مجهولة مجاناً | لا `else` في الآخر | اختبار، أو سؤال في المراجعة |\n| ملف محفوظ فارغ | ‏`writeFile` دون `await`، ثم `process.exit` | ‏ESLint: ‏`no-floating-promises` |\n\nوهذا جواب سؤال الشهر: **لا يوجد حارس واحد يرى كل شيء.** اثنان للأداة، وواحد للأنواع، واثنان لا يراهما إلا من يعرف قواعد المتجر.\n\n**ثلاثة قرارات في الحل:**\n\n- **‏`parseRow` تعيد الطلب أو جملة.** لا ترمي خطأ، لأن السطر الخاطئ هنا شيء متوقع، لا عطل. وتحويل `typeof order === "string"` يكفي TypeScript لتعرف أيهما عندها.\n- **الأسعار في `Map`.** مع كائن عادي و`in` تمر قهوة اسمها `constructor`، وسعرها دالة.\n- **‏`main.ts` وحدها تعرف الملفات.** لذلك تُختبر الثلاثة الباقية بنصوص قصيرة، دون قرص.\n\n**وما لا يفحصه الفاحص:** هل أسماؤك جيدة، وهل رسائلك صادقة، وهل يفهم شخص آخر README. لهذه اطلب من إنسان عشر دقائق.',
        'Four files of code in about a hundred and twenty lines, 18 tests, and ten commits in Git.\n\n**The five faults of the old one, and what would have stopped each of them:**\n\n| The fault | The line | Who would have stopped it |\n|---|---|---|\n| The total counts every order | `if (st = "cancelled")`, one sign only, and it counts the cancelled ones and not the others | ESLint: `no-cond-assign` |\n| No discount at ten | `n > 10` | only a test of the border |\n| `x021` in place of `x3` | `n + y[1]` glues text | TypeScript: text in place of a number |\n| An unknown coffee is free | there is no `else` at the end | a test, or a question in the review |\n| A saved file that is empty | `writeFile` without an `await`, and then `process.exit` | ESLint: `no-floating-promises` |\n\nAnd that is the answer to the question of this month: **no single guard sees everything.** Two belong to the linter, one to the types, and two are seen only by those who know the rules of the shop.\n\n**Three decisions in the solution:**\n\n- **`parseRow` returns the order or a sentence.** It does not throw, as a wrong line is something to be expected here, and not a breakdown. And `typeof order === "string"` is enough for TypeScript to know which of the two it has.\n- **The prices are in a `Map`.** With a plain object and `in`, a coffee called `constructor` gets through, and its price is a function.\n- **Only `main.ts` knows about files.** So the other three are tested with short texts, and without a disk.\n\n**And what the checker does not check:** whether your names are good, whether your messages are honest, and whether somebody else understands the README. For these, ask a human being for ten minutes.'),
  solutionCode: `// ----- package.json -----
{
  "name": "mokha-handover",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/main.ts",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "lint": "eslint . --max-warnings 0",
    "types": "tsc --noEmit",
    "test": "vitest run",
    "check": "npm run format:check && npm run lint && npm run types && npm run test",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.ts": [
      "eslint --fix --max-warnings 0",
      "prettier --write"
    ],
    "*.{js,json,md}": "prettier --write"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/node": "^26.6.5",
    "eslint": "^10.17.0",
    "husky": "^9.1.7",
    "lint-staged": "^17.7.1",
    "prettier": "^3.10.3",
    "typescript": "~6.0.3",
    "typescript-eslint": "^8.79.0",
    "vitest": "^5.0.3"
  }
}

// ----- tsconfig.json -----
{
  "compilerOptions": {
    "strict": true,
    "target": "es2024",
    "module": "nodenext",
    "allowImportingTsExtensions": true,
    "erasableSyntaxOnly": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["src"]
}

// ----- eslint.config.js -----
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["check.mjs", "check-rooms/"]),
  {
    files: ["**/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true } },
    rules: { eqeqeq: "error", "prefer-const": "error" },
  },
]);

// ----- .gitignore -----
node_modules/
check-rooms/
.env
report.txt

// ----- .gitattributes -----
* text=auto eol=lf

// ----- .husky/pre-commit -----
npx lint-staged

// ----- .husky/commit-msg -----
node hooks/message.mjs "$1"

// ----- src/price.ts -----
import type { Line } from "./orders.ts";

/** halalas for one bag */
export const PRICES = new Map([
  ["House blend", 2500],
  ["Yirgacheffe", 3000],
  ["Decaf", 2800],
]);
const BAGS_FOR_DISCOUNT = 10;
const FREE_FROM = 20000;
const DELIVERY = { riyadh: 2000, elsewhere: 3500 };

export function total(lines: Line[], city: string): number {
  const bags = lines.reduce((sum, line) => sum + line.bags, 0);
  const goods = lines.reduce(
    (sum, line) => sum + priceOf(line.name) * line.bags,
    0,
  );
  const toPay = bags >= BAGS_FOR_DISCOUNT ? goods - goods / 10 : goods;
  return toPay + delivery(toPay, city);
}

function priceOf(name: string): number {
  const price = PRICES.get(name);
  if (price === undefined) throw new Error(\`no price for \${name}\`);
  return price;
}

function delivery(toPay: number, city: string): number {
  if (city !== "Riyadh") return DELIVERY.elsewhere;
  return toPay >= FREE_FROM ? 0 : DELIVERY.riyadh;
}

// ----- src/orders.ts -----
import { PRICES } from "./price.ts";

const STATUSES = ["new", "paid", "cancelled"] as const;
type Status = (typeof STATUSES)[number];
export type Line = { name: string; bags: number };
export type Order = {
  number: string;
  customer: string;
  lines: Line[];
  status: Status;
  city: string;
};

export function parseOrders(text: string): {
  orders: Order[];
  problems: string[];
} {
  const orders: Order[] = [];
  const problems: string[] = [];
  for (const [i, row] of text.split(/\\r?\\n/).entries()) {
    if (row.trim() === "") continue;
    const order = parseRow(row);
    if (typeof order === "string") problems.push(\`line \${i + 1}: \${order}\`);
    else orders.push(order);
  }
  return { orders, problems };
}

/** the order, or what is wrong with the row */
function parseRow(row: string): Order | string {
  const parts = row.split(";").map((part) => part.trim());
  const [number, customer, coffee, word, city] = parts;
  if (parts.length !== 5 || !number || !customer || !coffee || !word || !city)
    return \`expected 5 parts, found \${parts.filter(Boolean).length}\`;
  const lines: Line[] = [];
  for (const piece of coffee.split(",")) {
    const [name = "", bags = ""] = piece.trim().split(" x");
    if (!PRICES.has(name)) return \`unknown coffee "\${name}"\`;
    if (!/^[1-9]\\d*$/.test(bags)) return \`"\${bags}" is not a number of bags\`;
    lines.push({ name, bags: Number(bags) });
  }
  const status = STATUSES.find((known) => known === word);
  if (!status) return \`unknown status "\${word}"\`;
  return { number, customer, lines, status, city };
}

// ----- src/report.ts -----
import type { Order } from "./orders.ts";
import { total } from "./price.ts";

const riyals = (halalas: number) => (halalas / 100).toFixed(2);

export function report(orders: Order[], problems: string[]): string {
  const counted = orders
    .filter((order) => order.status !== "cancelled")
    .map((order) => ({
      ...order,
      total: total(order.lines, order.city),
      bags: order.lines.reduce((sum, line) => sum + line.bags, 0),
    }));
  const rows = counted.map(
    (order) =>
      \`\${order.number}  \${order.customer}  x\${order.bags}  \${riyals(order.total)}\`,
  );
  const sum = counted.reduce((all, order) => all + order.total, 0);
  return [
    ...rows,
    "",
    \`\${counted.length} orders, \${riyals(sum)} riyals\`,
    ...problems,
    "",
  ].join("\\n");
}

// ----- src/main.ts -----
import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { parseOrders } from "./orders.ts";
import { report } from "./report.ts";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { save: { type: "string" } },
});
const [file] = positionals;

if (!file) {
  console.error("usage: node src/main.ts orders.txt [--save report.txt]");
  process.exitCode = 1;
} else {
  try {
    const { orders, problems } = parseOrders(await readFile(file, "utf8"));
    const text = report(orders, problems);
    if (values.save) await writeFile(values.save, text);
    process.stdout.write(text);
  } catch (error) {
    console.error(\`cannot finish: \${(error as Error).message}\`);
    process.exitCode = 1;
  }
}

// ----- src/price.test.ts -----
import { expect, it } from "vitest";
import { total } from "./price.ts";

const house = (bags: number) => [{ name: "House blend", bags }];

it.each([
  ["a small order, with delivery", house(2), "Riyadh", 7000],
  ["below 200 riyals", house(7), "Riyadh", 19500],
  ["exactly 200: delivery is free", house(8), "Riyadh", 20000],
  ["another city always pays", house(8), "Jeddah", 23500],
  ["9 bags: no discount", house(9), "Riyadh", 22500],
  ["10 bags: a tenth off", house(10), "Riyadh", 22500],
  ["11 bags", house(11), "Riyadh", 24750],
])("%s", (_, lines, city, want) => {
  expect(total(lines, city)).toBe(want);
});
it("counts the bags of all lines together", () => {
  const lines = [
    { name: "Yirgacheffe", bags: 6 },
    { name: "Decaf", bags: 5 },
  ];
  expect(total(lines, "Jeddah")).toBe(32300); // 32000 - 3200 + 3500
});

// ----- src/orders.test.ts -----
import { expect, it } from "vitest";
import { parseOrders } from "./orders.ts";

const row = (coffee: string, status = "paid") =>
  \`MK-1; Reem; \${coffee}; \${status}; Riyadh\`;

it("reads an order, and the spaces do not matter", () => {
  const { orders, problems } = parseOrders(
    "  MK-1 ;Reem; House blend x2 ,Decaf x10;  new ; Riyadh \\r\\n",
  );
  expect(problems).toEqual([]);
  expect(orders).toEqual([
    {
      number: "MK-1",
      customer: "Reem",
      lines: [
        { name: "House blend", bags: 2 },
        { name: "Decaf", bags: 10 },
      ],
      status: "new",
      city: "Riyadh",
    },
  ]);
});
it.each([
  [row("Mocha x2"), 'line 1: unknown coffee "Mocha"'],
  [row("constructor x2"), 'line 1: unknown coffee "constructor"'],
  [row("Decaf x0"), 'line 1: "0" is not a number of bags'],
  [row("Decaf x2.5"), 'line 1: "2.5" is not a number of bags'],
  [row("Decaf x1, Decaf xtwo"), 'line 1: "two" is not a number of bags'],
  [row("Decaf x1", "lost"), 'line 1: unknown status "lost"'],
  ["MK-1; Reem; Decaf x1", "line 1: expected 5 parts, found 3"],
])("says what is wrong with %s", (text, problem) => {
  expect(parseOrders(text)).toEqual({ orders: [], problems: [problem] });
});
it("goes on after a wrong line, and counts empty lines too", () => {
  const { orders, problems } = parseOrders(
    \`\\n\\n\${row("Mocha x1")}\\n\${row("Decaf x1")}\\n\`,
  );
  expect(problems).toEqual(['line 3: unknown coffee "Mocha"']);
  expect(orders).toHaveLength(1);
});

// ----- src/report.test.ts -----
import { expect, it } from "vitest";
import { parseOrders } from "./orders.ts";
import { report } from "./report.ts";

it("lists what counts, and says what was not read", () => {
  const { orders, problems } = parseOrders(
    "MK-1; Reem; Decaf x1, House blend x2; paid; Riyadh\\nMK-2; Maha; Decaf x1; cancelled; Riyadh\\nMK-3; Omar; Tea x1; new; Abha\\n",
  );
  expect(report(orders, problems)).toBe(
    'MK-1  Reem  x3  98.00\\n\\n1 orders, 98.00 riyals\\nline 3: unknown coffee "Tea"\\n',
  );
});

// ----- CHANGELOG.md -----
# What has changed

## 1.0.0 (2 January 2027)

Repaired

- The total counts all orders except the cancelled ones. It used to count every order as cancelled.
- The discount begins at 10 bags, as the sign in the shop says, and no longer at 11.
- The number of bags is a sum: 3, and not 021.
- \`--save\` writes the whole report. The file used to stay empty.

New

- A line that cannot be read is named at the end of the report. It used to cost nothing, or NaN.

// ----- docs/decisions/0001-money-in-halalas.md -----
# 1. Money is counted in whole halalas

Status: accepted, 2 January 2027 (Huda, Sara)

## Situation

Filter paper at 12.50 riyals is coming, there is a tenth off, and a total that has to agree with the bank to the last halala.

## Decision

Every sum inside the program is a whole number of halalas. Riyals appear only in \`src/report.ts\`.

## What we turned down

- Riyals with a decimal point: 0.1 + 0.2 is not 0.3, and a day of orders adds the small mistakes up.
- A library for money: one more thing to keep up to date, for one currency.

## What follows from it

Nobody can forget to round. But 2500 in the code is 25 riyals, and that has to be said once in a comment.

## Look at it again when

We sell in a second currency, or a price needs less than one halala.`,
  pitfalls: [
    B('‏`git add .` قبل `.gitignore`. يدخل `node_modules` والمفتاح، ويبقيان في التاريخ ولو حذفتهما بعد دقيقة. في مشروع لم يُرسل بعد، ابدأ من مجلد `.git` جديد.', 'A `git add .` before the `.gitignore`. In go `node_modules` and the key, and they stay in the history even if you delete them a minute later. In a project that has not been sent anywhere yet, begin again with a new `.git`.'),
    B('‏`report.*` في `.gitignore` لمنع `report.txt`. يمنع `src/report.ts` أيضاً، بصمت. عندك يعمل كل شيء، وعند زميلك لا. اكتب الاسم كاملاً.', 'A `report.*` in `.gitignore`, to keep `report.txt` out. It keeps `src/report.ts` out as well, in silence. Everything works for you, and nothing for your colleague. Write the whole name.'),
    B('لا `.gitattributes`: الفحص أخضر عندك، وعلى Windows يقول Prettier إن كل ملف خاطئ.', 'No `.gitattributes`: the check is green for you, and on Windows Prettier says that every file is wrong.'),
    B('‏`recommended` مكان `recommendedTypeChecked`. تعمل ESLint، ولا ترى الوعد الضائع أبداً.', '`recommended` in place of `recommendedTypeChecked`. ESLint runs, and never sees the lost promise.'),
    B('ترك `npm test` التي كتبها `husky init` في `pre-commit`. الاختبارات لا تلاحظ `==`، فضع `npx lint-staged` مكانها.', 'Leaving the `npm test` that `husky init` wrote into `pre-commit`. The tests do not notice a `==`, so put `npx lint-staged` in its place.'),
    B('‏`npm version 1.0.0` دون `-m`، فيرفض الخطاف. والرقم الجديد بقي في الملفين، فيرفض الأمر الثاني أيضاً: المجلد غير نظيف. أعدهما بـ`git restore -SW package.json package-lock.json`، ثم اكتب الأمر كاملاً.', 'An `npm version 1.0.0` without the `-m`, and the hook refuses. The new number has stayed in the two files, so the second try is refused too: the folder is not clean. Put them back with `git restore -SW package.json package-lock.json`, and then write the whole command.'),
    B('صورة واحدة كبيرة في آخر يوم، ثم سبع صور صغيرة لأن الفاحص يريد ثمانية. التاريخ يُكتب أثناء العمل.', 'One big commit on the last day, and then seven little ones because the checker wants eight. A history is written while you work.')
  ],
  test: [
    Q(B('أي خطأ لا تراه ESLint ولا TypeScript في برنامج هدى؟', 'Which mistake in Huda\'s program is seen by neither ESLint nor TypeScript?'), [
      B('الخصم يبدأ عند 11 مكان 10', 'the discount begins at 11 in place of 10'),
      B('وعد لم ينتظره أحد', 'a promise that nobody waited for'),
      B('نص مكان رقم الأكياس', 'text in place of the number of bags'),
      B('علامة `=` واحدة في الشرط', 'a single `=` in a condition')
    ], B('الأداتان لا تعرفان قاعدة المتجر. يعرفها الاختبار الذي كتبه من قرأ اللافتة.', 'Neither tool knows the rule of the shop. It is known by a test, written by somebody who has read the sign.')),
    Q(B('ما الذي تحتاجه `no-floating-promises` ولا تحتاجه `eqeqeq`؟', 'What does `no-floating-promises` need that `eqeqeq` does not?'), [
      B('معرفة أنواع القيم في المشروع', 'to know the types of the values in the project'),
      B('تشغيل البرنامج مرة على الأقل', 'to run the program at least once'),
      B('اتصالاً بالشبكة أثناء الفحص', 'a connection to the network during the check'),
      B('إصداراً أقدم من Node', 'an older version of Node')
    ], B('لا يظهر من الشكل أن `save(order)` تعيد وعداً. الأنواع تقول ذلك.', 'The look of `save(order)` does not show that it returns a promise. The types do.')),
    Q(B('شغّل أحدهم `eslint . --fix` وصار كل شيء أخضر. ماذا بقي؟', 'Somebody ran `eslint . --fix`, and everything turned green. What is left to do?'), [
      B('قراءة ما تغيّر قبل حفظه', 'to read what has changed before committing it'),
      B('لا شيء، فالأداة لا تخطئ', 'nothing, as the tool makes no mistakes'),
      B('تشغيل الأمر مرة ثانية للتأكد', 'to run the command again to be sure'),
      B('إطفاء القواعد التي أصلحتها', 'to turn off the rules that it repaired')
    ], B('‏`git diff` يأخذ دقيقة، ويريك هل أصلحت الأداة ما قصدته أنت.', 'A `git diff` takes a minute, and shows you whether the tool repaired what you meant.')),
    Q(B('أي تعليق إسكات يقبله فريق جيد؟', 'Which silencing comment does a good team accept?'), [
      '`// eslint-disable-next-line no-console -- the report is meant for the screen`',
      '`/* eslint-disable -- this old file will be repaired later, when there is time */`',
      '`// eslint-disable-next-line -- it has to be like this, and everybody knows why`',
      '`// eslint-disable-next-line no-console, eqeqeq, no-unused-vars, no-undef`'
    ], B('قاعدة واحدة، وسطر واحد، وسبب بعد الشرطتين يقرؤه من يأتي بعدك.', 'One rule, one line, and a reason after the two dashes for those who come after you.')),
    Q(B('قاعدة على `warn` منذ شهر، وفيها 60 تحذيراً. ما الذي يحدث عادة؟', 'A rule has been on `warn` for a month, with 60 warnings. What usually happens?'), [
      B('لا يقرؤها أحد', 'nobody reads them'),
      B('تنقص وحدها أسبوعاً بعد أسبوع', 'they become fewer by themselves, week by week'),
      B('تتحول إلى أخطاء بعد مدة', 'they turn into errors after some time'),
      B('يرفض Git حفظ الملفات', 'Git refuses to commit the files')
    ], B('إما خطأ يوقف، وإما لا شيء. لذلك نكتب `--max-warnings 0`.', 'Either it is an error that stops you, or it is nothing. That is why we write `--max-warnings 0`.')),
    Q(B('ماذا يفعل `prettier --check` بالملف الذي شكله مختلف؟', 'What does `prettier --check` do to a file with another look?'), [
      B('يذكر اسمه وينتهي برمز 1', 'it names it and ends with the code 1'),
      B('يعيد كتابته وينتهي برمز 0', 'it writes it anew and ends with the code 0'),
      B('يتركه ولا يقول شيئاً', 'it leaves it and says nothing'),
      B('يسأل قبل أن يغيّره', 'it asks before changing it')
    ], B('الفحص على الخادم لا يغيّر شيئاً. الكتابة عندك بـ`--write`.', 'A check on the server changes nothing. Writing is done on your side, with `--write`.')),
    Q(B('كيف تنسّق مشروعاً قديماً دون أن تفسد `git blame`؟', 'How do you format an old project without spoiling `git blame`?'), [
      B('صورة للتنسيق وحده، ورقمها في ملف تقرؤه blame', 'a commit for the format alone, and blame is told to skip it'),
      B('صورة واحدة للتنسيق مع إصلاحات اليوم كلها', 'one commit that holds the format and all repairs of the day'),
      B('تنسيق كل ملف حين يشتكي أحد من شكله', 'formatting each file on the day when somebody complains about it'),
      B('حذف التاريخ القديم وبداية Git من جديد', 'deleting the old history and beginning with a new Git')
    ], B('‏`.git-blame-ignore-revs` فيه رقم الصورة، فتظهر الأسطر بأصحابها الحقيقيين.', 'The file `.git-blame-ignore-revs` holds the number of the commit, and the lines show their real authors.')),
    Q(B('السكربت: ‏`"check": "npm run lint; npm run test"`. ما عيبه؟', 'The script is `"check": "npm run lint; npm run test"`. What is wrong with it?'), [
      B('يستمر بعد فشل الأول', 'it goes on after a failure'),
      B('يشغّل الاثنين في وقت واحد', 'it runs the two at the same time'),
      B('يكتب فوق ملفات المشروع', 'it writes over the files of the project'),
      B('يعمل على جهاز واحد فقط', 'it works on one computer only')
    ], B('مع `;` تكون النتيجة نتيجة الأخير وحده. ‏`&&` تتوقف عند أول فشل. وعلى Windows لا تفهم `;` أصلاً.', 'With a `;` the result is that of the last one alone. An `&&` stops at the first failure. And on Windows the `;` is not even understood.')),
    Q(B('على جهاز سارة أخضر، وعلى جهاز Windows جديد يرفض Prettier كل الملفات. ما الأقرب؟', 'It is green on Sara\'s computer, and on a new Windows computer Prettier refuses every file. What is the likely cause?'), [
      B('نهايات الأسطر عنده مختلفة', 'the ends of the lines differ'),
      B('‏Prettier لا يعمل على Windows', 'Prettier does not work on Windows'),
      B('الملفات فيها أخطاء في الأنواع', 'the files have mistakes in their types'),
      B('القرص بطيء في قراءة الملفات', 'the disk is slow in reading the files')
    ], B('ملف `.gitattributes` فيه `* text=auto eol=lf` يجعلها واحدة عند الجميع.', 'A `.gitattributes` with `* text=auto eol=lf` makes them the same for everybody.')),
    Q(B('غيّرت ثلاثة ملفات، وتريد منها ملفاً واحداً في الصورة. ماذا تكتب؟', 'You changed three files, and want only one of them in the commit. What do you write?'), [
      '`git add src/price.ts`',
      '`git add .`',
      '`git commit -a`',
      '`git reset --hard`'
    ], B('ما تضعه على المنصة وحده يدخل. والأمران الآخران يأخذان كل شيء، والأخير يمحو عملك.', 'Only what you put on the staging area goes in. The next two take everything, and the last one wipes out your work.')),
    Q(B('أي عنوان يمر من خطاف المشروع؟', 'Which title gets past the hook of the project?'), [
      '`fix: count bags as numbers`',
      '`Fixed the bags bug.`',
      '`1.0.0`',
      '`fix - count bags as numbers`'
    ], B('نوع، ثم نقطتان ومسافة، ثم جملة قصيرة بلا نقطة في آخرها.', 'A type, then a colon and a space, then a short sentence without a full stop at its end.')),
    Q(B('أين تكتب **لماذا** تغيّر الخصم من 11 إلى 10؟', 'Where do you write **why** the discount changed from 11 to 10?'), [
      B('تحت عنوان الصورة', 'below the title of the commit'),
      B('في اسم الملف الذي تغيّر', 'in the name of the file that changed'),
      B('في محادثة الفريق ذلك اليوم', 'in the chat of the team on that day'),
      B('في اسم المتغير الجديد', 'in the name of the new variable')
    ], B('الكود يقول ماذا، والرسالة تقول لماذا، وتبقى مع السطر سنوات.', 'The code says what, the message says why, and it stays with the line for years.')),
    Q(B('وُضع المفتاح في صورة، ثم حُذف في الصورة التالية، وأُرسلت الاثنتان. هل هو آمن؟', 'A key was put into a commit, deleted in the next one, and both were sent. Is it safe?'), [
      B('لا، ما زال في التاريخ', 'no, it is still in the history'),
      B('نعم، لأن آخر نسخة لا تحتويه', 'yes, as the latest version does not hold it'),
      B('نعم، بعد يوم من الإرسال', 'yes, one day after it was sent'),
      B('لا، لكن يكفي تغيير اسم المتغير', 'no, but it is enough to rename the variable')
    ], B('‏`git log -p` يعرضه لكل من عنده نسخة. الحذف لا يفيد مفتاحاً قُرئ.', 'A `git log -p` shows it to everybody who has a copy. Deleting does not help a key that has been read.')),
    Q(B('في `.gitignore` السطر `report.*`. أي ملف يغيب عن زميلك؟', 'The `.gitignore` has the line `report.*`. Which file is missing for your colleague?'), [
      '`src/report.ts`',
      '`src/reports.ts`',
      '`docs/my-report.md`',
      '`src/price.ts`'
    ], B('النمط بلا شرطة مائلة يعمل في كل مجلد. اكتب `/report.txt` إن قصدت ملفاً واحداً.', 'A pattern without a slash works in every folder. Write `/report.txt` if you mean one file.')),
    Q(B('أضفت `.env` إلى `.gitignore`، وما زال Git يتابعه. لماذا؟', 'You added `.env` to `.gitignore`, and Git still follows it. Why?'), [
      B('لأنه دخل في صورة من قبل', 'because it went into a commit before'),
      B('لأن اسمه يبدأ بنقطة', 'because its name begins with a dot'),
      B('لأن فيه سطراً واحداً فقط', 'because it has one line only'),
      B('لأن المحرر ما زال يفتحه', 'because the editor still has it open')
    ], B('التجاهل لما لا يعرفه Git. أخرجه بـ`git rm --cached .env`، ثم ألغِ المفتاح.', 'Ignoring is for what Git does not know. Take it out with `git rm --cached .env`, and then cancel the key.')),
    Q(B('صورة أرسلتها أمس كسرت التقرير، وعند الزملاء نسخة منها. ما الأسلم؟', 'A commit that you sent yesterday broke the report, and your colleagues have it. What is the safest?'), [
      '`git revert`',
      '`git reset --hard`',
      '`git push --force`',
      '`git commit --amend`'
    ], B('تضيف صورة جديدة تعكس القديمة، ولا تغيّر تاريخاً عند غيرك.', 'It adds a new commit that turns the old one round, and does not change a history that others have.')),
    Q(B('دمجت فرعين دون تعارض، والبرنامج لا يبدأ. كيف؟', 'Two branches were merged without a conflict, and the program does not start. How can that be?'), [
      B('غيّر فرع اسماً يستعمله الآخر', 'one renamed what the other one uses'),
      B('نسي Git أسطراً من أحد الفرعين', 'Git forgot some lines of one of the branches'),
      B('الدمج يحذف الأسطر المكررة', 'a merge deletes lines that are repeated'),
      B('تحتاج الفروع إلى وقت', 'the branches need some time')
    ], B('‏Git يقارن الأسطر لا المعاني. لذلك يعمل `npm run check` بعد كل دمج.', 'Git compares lines, and not meanings. That is why `npm run check` runs after every merge.')),
    Q(B('طلب دمج فيه 1400 سطر. ما أنفع ما تقوله؟', 'A pull request has 1400 lines. What is the most useful thing to say?'), [
      B('«هل نقسمه إلى ثلاثة؟»', '“could this be three?”'),
      B('«يبدو جيداً، ادمجه»', '“looks good, merge it”'),
      B('«لا أحب أسماء الملفات»', '“I do not like the names of the files”'),
      B('«سأقرؤه حين أجد وقتاً»', '“I shall read it when I find the time”')
    ], B('لا أحد يقرأ 1400 سطر بعناية. الطلب الصغير يُقرأ حقاً، ويُصلح سريعاً.', 'Nobody reads 1400 lines with care. A small request is really read, and quickly put right.')),
    Q(B('أي سطر تحت «ما لم أفحصه» ينفع من يراجع؟', 'Which line under “not checked” helps the person who reviews?'), [
      B('«لم أجرّب ملفاً كبيراً جداً»', '“I did not try a very big file”'),
      B('«لا شيء، كل شيء يعمل»', '“nothing, it all works”'),
      B('«ربما توجد أخطاء في مكان ما من الكود»', '“there may be mistakes somewhere in the code”'),
      B('«اسأل من كتب النسخة القديمة»', '“ask whoever wrote the old version”')
    ], B('يقول بالضبط أين لم تنظر، فيقرر المراجع هل يهم ذلك أم لا.', 'It says exactly where you have not looked, and the reviewer can decide whether that matters.')),
    Q(B('لماذا تعمل lint-staged على ما على المنصة فقط؟', 'Why does lint-staged work only on what is staged?'), [
      B('ليبقى الخطاف ثواني قليلة', 'so that the hook takes seconds'),
      B('لأن ESLint لا تقرأ أكثر من ملف', 'because ESLint cannot read more than one file'),
      B('لأن بقية الملفات سليمة دائماً', 'because the other files are always right'),
      B('ليمنع إرسال الفرع إلى الخادم', 'to keep the branch from being sent to the server')
    ], B('الخطاف البطيء يعلّم الناس `--no-verify`. والفحص الكامل مكانه قبل الإرسال وعلى الخادم.', 'A slow hook teaches people `--no-verify`. The full check belongs before sending, and on the server.')),
    Q(B('زميل جديد نسخ المشروع، وخطافات husky لا تعمل عنده. ماذا نسي؟', 'A new colleague copied the project, and the husky hooks do not run. What was forgotten?'), [
      '`npm ci`',
      '`git pull`',
      '`npm version`',
      '`git tag`'
    ], B('التثبيت يشغّل `prepare`، وهي التي تدل Git على مجلد الخطافات.', 'Installing runs `prepare`, and that is what tells Git about the folder with the hooks.')),
    Q(B('شغّلت `npm version 1.0.0` فرفض الخطاف. لماذا؟', 'You ran `npm version 1.0.0`, and the hook refused. Why?'), [
      B('العنوان رقم وحده', 'the title is a number alone'),
      B('الوسم موجود من قبل دائماً', 'the tag is always there already'),
      B('لا يُسمح لـnpm بالحفظ', 'npm is not allowed to commit'),
      B('الرقم يحتاج إلى حرف v', 'the number needs a letter v')
    ], B('اكتب الرسالة بنفسك: ‏`-m "chore: release %s"`.', 'Write the message yourself: `-m "chore: release %s"`.')),
    Q(B('تبدأ ترتيب دالة قديمة بلا اختبارات. ما أول خطوة؟', 'You begin to tidy an old function that has no tests. What is the first step?'), [
      B('أحفظ ما تعيده اليوم', 'I save what it returns today'),
      B('أعيد كتابتها كلها من الصفر', 'I write all of it again from nothing'),
      B('أغيّر أسماء المتغيرات فيها', 'I change the names of its variables'),
      B('أسأل الزبائن عما يتوقعونه', 'I ask the customers what they expect')
    ], B('هذه هي الشبكة: تقارن بعد كل خطوة صغيرة، وتعرف فوراً ماذا تغيّر.', 'That is the net: you compare after every little step, and know at once what has changed.')),
    Q(B('أي اسم يجيب عن سؤال؟', 'Which name answers a question?'), [
      '`isLate(order)`',
      '`checkOrder2(order)`',
      '`data(order)`',
      '`doIt(order)`'
    ], B('تقرؤه داخل `if` كجملة: إن كان الطلب متأخراً.', 'Inside an `if` it reads like a sentence: if the order is late.')),
    Q(B('في الكود `left >= 20000`. ما أفضل تحسين؟', 'The code says `left >= 20000`. What is the best improvement?'), [
      B('ثابت اسمه `FREE_FROM`', 'a constant called `FREE_FROM`'),
      B('كتابته `2 * 10 ** 4`', 'writing it as `2 * 10 ** 4`'),
      B('تعليق: «عشرون ألفاً»', 'a comment: “twenty thousand”'),
      B('نقله إلى سطر وحده', 'moving it to a line of its own')
    ], B('الاسم يقول ما هو، ويوم يتغير الحد تغيّره في مكان واحد.', 'The name says what it is, and when the border changes you change it in one place.')),
    Q(B('القيمتان 10 (خصم) و10 (حد الأكياس في العلبة) متساويتان اليوم. هل تجمعهما في ثابت واحد؟', 'The values 10 (discount) and 10 (bags that fit in a box) are equal today. Do you join them in one constant?'), [
      B('لا، لكل منهما سبب آخر', 'no, they change for other reasons'),
      B('نعم، فالتكرار خطأ دائماً', 'yes, repeating is always a mistake'),
      B('نعم، إن كانا في ملف واحد', 'yes, if they are in the same file'),
      B('لا، إلا إن طلبت ESLint ذلك', 'no, unless ESLint asks for it')
    ], B('لو جمعتهما لغيّرت علبة أكبر خصم المتجر كله، دون أن يقصد أحد.', 'If you joined them, a bigger box would change the discount of the shop.')),
    Q(B('ما الذي يجب أن يستطيعه شخص بعد قراءة README وحده؟', 'What should somebody be able to do after reading the README alone?'), [
      B('تشغيل المشروع وفحصه', 'run the project and check it'),
      B('شرح كل دالة في الكود', 'explain every function in the code'),
      B('معرفة من كتب كل سطر', 'know who wrote every line'),
      B('كتابة الإصدار القادم', 'write the next release')
    ], B('ما هو، وكيف يعمل، وإعداداته، وكيف أفحصه، وماذا أين. والباقي في مكانه.', 'What it is, how it runs, its settings, how to check it, and what is where. The rest has its own place.')),
    Q(B('أي سطر مكانه CHANGELOG؟', 'Which line belongs in a CHANGELOG?'), [
      B('«الخصم يبدأ من عشرة أكياس»', '“the discount begins at ten bags”'),
      B('«نقلت `parseRow` إلى ملف آخر»', '“moved `parseRow` to another file”'),
      B('«رفعت رقم Prettier»', '“raised the number of Prettier”'),
      B('«أضفت اختبارين للحد»', '“added two tests for the border”')
    ], B('يُكتب لمن يستعمل البرنامج. والباقي في رسائل الصور.', 'It is written for those who use the program. The rest is in the messages of the commits.')),
    Q(B('بعد سنة يتغير القرار 0001. ماذا تفعل بالصفحة القديمة؟', 'A year later decision 0001 changes. What do you do with the old page?'), [
      B('أتركها، وأكتب واحدة جديدة', 'I leave it, and write a new one'),
      B('أعدّلها حتى تقول القرار الجديد', 'I edit it so that it says the new decision'),
      B('أحذفها كي لا تربك أحداً', 'I delete it so that it confuses nobody'),
      B('أنقلها إلى رسالة صورة', 'I move it into the message of a commit')
    ], B('القديمة تشرح لماذا كان الكود هكذا. والجديدة تقول ما الذي تغيّر.', 'The old one explains why the code was like that. The new one says what has changed.')),
    Q(B('لماذا ينسخ فاحص المشروع ما في Git، ولا ينظر إلى مجلدك؟', 'Why does the checker of the project copy what is in Git, and not look at your folder?'), [
      B('ليرى ما يصل إلى زميلك', 'to see what reaches your colleague'),
      B('لأن النسخ أسرع من القراءة', 'because copying is faster than reading'),
      B('لأن المجلد محمي من القراءة', 'because the folder cannot be read'),
      B('ليحذف الملفات الزائدة منه', 'to delete the files that are too many')
    ], B('ملف نسيت إضافته يعمل عندك سنة كاملة، ولا يعمل عند غيرك دقيقة.', 'A file that you forgot to add works for you a whole year, and not a minute for anybody else.')),
    T(B('ماذا يُطبع؟\n\n```js\nconst order = { status: "new" };\nif (order.status = "cancelled") console.log(order.status);\n```', 'What is printed?\n\n```js\nconst order = { status: "new" };\nif (order.status = "cancelled") console.log(order.status);\n```'), ['cancelled'], B('علامة واحدة تضع القيمة ولا تقارن. والبرنامج القديم عدّ كل الطلبات بهذا السطر.', 'One sign puts the value in and does not compare. The old program counted every order with a line like this.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nlet bags = 0;\nfor (const piece of ["House blend x2", "Decaf x1"]) bags = bags + piece.split(" x")[1];\nconsole.log(bags);\n```', 'What is printed?\n\n```js\nlet bags = 0;\nfor (const piece of ["House blend x2", "Decaf x1"]) bags = bags + piece.split(" x")[1];\nconsole.log(bags);\n```'), ['021'], B('الصفر رقم، والباقي نص، فلُصقت. ‏`Number(…)` تجمعها، وTypeScript كانت سترفض السطر.', 'The zero is a number and the rest is text, so they were glued together. `Number(…)` adds them up, and TypeScript would have refused the line.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst PRICES = { Decaf: 2800 };\nconsole.log("constructor" in PRICES, Object.hasOwn(PRICES, "constructor"));\n```', 'What is printed?\n\n```js\nconst PRICES = { Decaf: 2800 };\nconsole.log("constructor" in PRICES, Object.hasOwn(PRICES, "constructor"));\n```'), ['true false'], B('‏`in` تنظر أيضاً فيما يرثه كل كائن. لذلك استعمل الحل `Map`.', 'An `in` also looks at what every object inherits. That is why the solution uses a `Map`.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst ok = (title) => /^(feat|fix|docs|chore)(\\([\\w-]+\\))?!?: \\S/.test(title);\nconsole.log(["fix: tax", "Fix: tax", "fix(cart)!: tax", "fix:tax"].map(ok).filter(Boolean).length);\n```', 'What is printed?\n\n```js\nconst ok = (title) => /^(feat|fix|docs|chore)(\\([\\w-]+\\))?!?: \\S/.test(title);\nconsole.log(["fix: tax", "Fix: tax", "fix(cart)!: tax", "fix:tax"].map(ok).filter(Boolean).length);\n```'), ['2'], B('الأول والثالث فقط. الثاني بحرف كبير، والرابع بلا مسافة.', 'Only the first and the third. The second has a capital letter, and the fourth has no space.'), {}),
    T(B('النسخة `1.4.2`، وفي الرسائل `feat!: new price list` و`fix: tax`. ما النسخة القادمة؟', 'The version is `1.4.2`, and among the messages are `feat!: new price list` and `fix: tax`. What is the next version?'), ['2.0.0', 'v2.0.0'], B('علامة التعجب تغيير كاسر: يرتفع الأول ويصير الباقي صفراً.', 'The exclamation mark is a breaking change: the first number goes up, and the rest become zero.'), {}),
    T(B('ما الأمر الذي يثبّت ما في `package-lock.json` بالضبط، ولا يغيّره؟', 'Which command installs exactly what is in `package-lock.json`, and does not change it?'), ['npm ci'], B('لذلك هو أول سطر في README، وأول خطوة على الخادم أيضاً.', 'That is why it is the first line of the README, and of the server.'), {}),
    T(B('أي خيار في `git commit` يتجاوز الخطاف؟ اكتبه مع الشرطتين.', 'Which option of `git commit` goes round the hook? Write it with its two dashes.'), ['--no-verify', 'git commit --no-verify'], B('لذلك يعيد الخادم الفحص نفسه: الخطاف للراحة، والخادم للأمان.', 'That is why the server repeats the same check: the hook is for comfort, and the server for safety.'), {}),
    T(B('ما الأمر الذي يصنع فرعاً جديداً اسمه `fix/total` وينتقل إليه؟', 'Which command makes a new branch called `fix/total` and goes to it?'), ['git switch -c fix/total', 'git checkout -b fix/total', 'git switch --create fix/total'], B('فرع لكل تغيير، وعمره يوم أو يومان، ثم يُدمج ويُحذف.', 'A branch for every change, which lives for a day or two.'), {}),
    O(B('رتّب استلام برنامج قديم.', 'Put the taking over of an old program in order.'), [
      B('أخرج المفاتيح المكتوبة فيه', 'Take out the keys that are written in it'),
      B('خذ أول صورة له كما هو', 'Make a first commit of it as it is'),
      B('احفظ ما يطبعه اليوم', 'Save what it prints today'),
      B('غيّره خطوة خطوة مع المقارنة', 'Change it step by step, and compare'),
      B('احذف القديم حين يتفق الجديد', 'Delete the old one when the new one agrees')
    ], B('المفاتيح أولاً، لأن ما يدخل Git لا يخرج. والصورة قبل أي تغيير، كي تستطيع العودة.', 'The keys come first, as what goes into Git does not leave it. And the commit comes before any change, so that you can go back.')),
    O(B('رتّب الفحوص من أسرعها عند الخطأ إلى آخرها.', 'Put the guards in order, from the first that a mistake meets to the last.'), [
      B('المحرر وأنت تكتب', 'The editor while you type'),
      B('الخطاف قبل الصورة', 'The hook before the commit'),
      B('الأمر الكامل قبل الإرسال', 'The full command before sending'),
      B('الخادم على طلب الدمج', 'The server on the pull request'),
      B('زميل يقرأ التغيير', 'A colleague who reads the change')
    ], B('كل حارس أبطأ من الذي قبله ويرى أكثر. ولا تشغل إنساناً بما تراه أداة.', 'Each guard is slower than the one before and sees more. Do not keep a human being busy with what a tool can see.')),
    O(B('رتّب أجزاء أمر `check` كما في هذا الأسبوع.', 'Put the parts of the `check` command in the order of this week.'), [
      B('الشكل', 'The looks'),
      B('القواعد', 'The rules'),
      B('الأنواع', 'The types'),
      B('الاختبارات', 'The tests')
    ], B('يتوقف عند أول فشل، فابدأ بما يجيب سريعاً وبأوضح جواب.', 'It stops at the first failure, so begin with what answers quickly and most plainly.')),
    O(B('رتّب إصدار 1.0.0.', 'Put the release of 1.0.0 in order.'), [
      B('شغّل الفحص الكامل', 'Run the full check'),
      B('اكتب ما تغيّر في CHANGELOG', 'Write what has changed into the CHANGELOG'),
      B('خذ صورة حتى يصير المجلد نظيفاً', 'Commit, until the folder is clean'),
      B('شغّل `npm version`', 'Run `npm version`'),
      B('أرسل مع الوسم', 'Send it together with the tag')
    ], B('‏`npm version` ترفض مجلداً غير نظيف، والوسم لا يُرسل إلا مع `--follow-tags`.', '`npm version` refuses a folder that is not clean, and the tag is sent only with `--follow-tags`.'))
  ]
};
