// JavaScript week 25, day 6 — review, the project (the close of the day: an old program with six mistakes that made no sound becomes five TypeScript files) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 with TypeScript 6.0.3 and 7.0.2: the solution gets 29 of 29, and each of 52 single mistakes put in on purpose gets less than 29.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع: إغلاق اليوم', 'Review and project: the close of the day'),
  goal: B('تحوّل برنامجاً قديماً يخطئ بصمت إلى خمسة ملفات TypeScript: أنواع لا تسمح بالمستحيل، وباب يقول أين الخطأ، وإنذار للحالة الجديدة. ثم اختبار الأسبوع.',
        'You turn an old program that is wrong in silence into five TypeScript files: types that do not allow the impossible, a gate that says where the fault is, and an alarm for a new case. Then comes the test of the week.'),
  review: [
    B('‏`tsc` يفحص ولا يشغّل، و`node` يشغّل ولا يفحص. فتحتاج إلى الأمرين.', '`tsc` checks and does not run, and `node` runs and does not check. So you need both commands.'),
    B('اكتب النوع عند الحدود: الوسائط وما تعيده الدالة. والباقي تعرفه TypeScript وحدها.', 'Write types at the borders: the parameters, and what a function returns. TypeScript works out the rest.'),
    B('حقل `kind` بدل حقول اختيارية كثيرة. فالحالة المستحيلة لا تُكتب.', 'A field `kind` in place of many optional fields. Then an impossible case cannot be written.'),
    B('‏`never` في آخر `switch` إنذار: حالة جديدة تظهر رسالتها في كل مكان نسيها.', 'A `never` at the end of a `switch` is an alarm: a new case gives a message in each place that forgot it.'),
    B('‏`as` و`!` وعود لا يفحصها أحد. وما يأتي من الخارج `unknown` حتى يفحصه باب واحد.', '`as` and `!` are promises that nobody checks. And what comes from outside is `unknown`, until one gate has checked it.'),
    B('الفحص لا يجد وعداً وحيداً في سطر، ولا رسوماً محسوبة خطأ. الاختبارات ما زالت عملك.', 'The check does not find a promise alone on its line, nor a fee that is worked out wrongly. The tests are still your work.')
  ],
  project: B('**المشروع: إغلاق اليوم.** منذ 2023 يعمل `close.mjs` كل ليلة في Mokha: يقرأ طلبات اليوم، ويطبع مجموع كل فرع وكل طريقة دفع. لم يتوقف مرة واحدة. لكن هدى وجدت `NaN` في تقرير، وملف تقرير فارغاً، وزبوناً أخذ خصم الجملة على ثلاثة أكياس.\n\nشغّله أولاً، وقارن بـ`expected.txt`. فيه **ستة أخطاء**، ولا واحد منها يطبع رسالة. ثم اكتبه من جديد بـ TypeScript في خمسة ملفات:\n\n```text\nclose-day/\n  package.json, tsconfig.json          given\n  close.mjs                            given: the old program\n  orders.json, expected.txt            given: one day, and its right report\n  check.mjs                            given: the checker, 29 checks\n  types.ts    <- yours: what an order is\n  read.ts     <- yours: the gate\n  price.ts    <- yours: two pure functions\n  report.ts   <- yours: orders in, text out\n  main.ts     <- yours: files and exit codes\n```\n\nفي المجلد: `npm install -D typescript @types/node`. ثم ثلاثة أوامر: `npm start` و`npm run check` و`npm test`. والفاحص يعرف هذه الأسماء:\n\n```ts\n// types.ts     export type Payment, Item, Order\n// read.ts      export function readOrders(json: string): { orders: Order[]; bad: string[] }\n// price.ts     export function total(order: Order): number\n//              export function fee(payment: Payment, total: number): number\n// report.ts    export function report(orders: readonly Order[], bad: readonly string[]): string\n```\n\n**الأنواع:**\n\n1. الفروع `Olaya` و`Malqa` و`Airport`. والمنتجات بأسعارها في `close.mjs`. كلمة أخرى لا تُكتب.\n2. ‏`Payment` ثلاثة أشكال بحقل `kind`: ‏`cash` ومعه `given` رقماً، و`card` ومعه `last4` نصاً، و`transfer` ومعه `ref` نصاً.\n3. الطلب: ‏`id` و`branch` و`items` و`payment`، و`discount` قد يغيب. ولا شيء فيه يتغير بعد إنشائه، ولا في قائمة `items`.\n4. من يضيف طريقة دفع رابعة يرى رسالة في `price.ts`، ورسالة أخرى حيث يعدّد التقرير الطرق.\n\n**الباب `readOrders`:**\n\n5. يعيد الطلبات السليمة بالحقول المعروفة وحدها (لا هاتف)، ومعها `bad`: مكان أول خطأ في كل طلب سيئ، مثل `orders[1].items[0].bags` و`orders[4].payment.kind`. وما ليس كائناً أصلاً: `orders[7]`. والعدّ من صفر.\n6. ‏`id` مثل `MK-1101` بالضبط. ‏`items` قائمة غير فارغة. ‏`bags` رقم صحيح من 1 إلى 500، والنص `"2"` خطأ. ‏`given` رقم لا يقل عن صفر. ‏`last4` نص من أربعة أرقام. ‏`ref` نص غير فارغ. ‏`discount` رقم من 0 إلى 50، أو غائب.\n7. معرّف جاء في طلب سليم قبله: الثاني خطأ في `id`.\n8. نص ليس JSON، أو ليس قائمة: ترمي الدالة `Error`.\n\n**السعر:**\n\n9. ‏`total`: مجموع الأسعار، ناقص الخصم، وزائد الضريبة، بتقريب واحد إلى الهللة كما في البرنامج القديم. إن **لم يُذكر** خصم، وفي الطلب عشرة أكياس أو أكثر، فالخصم 10٪. وخصم `0` يعني: اتفقنا على لا خصم.\n10. ‏`fee`: النقد 0، والبطاقة 2٪ بتقريب إلى الهللة، والتحويل ريال. وطريقة لا نعرفها: خطأ فيه اسمها.\n\n**التقرير والبرنامج:**\n\n11. النص كما في `expected.txt` تماماً. وفي يوم بلا طلبات: `biggest: none`. وإن تساوى اثنان فالأول في القائمة. والقائمة التي أُعطيت للدالة لا تتغير.\n12. ‏`node main.ts orders.json report.txt` يطبع التقرير ويكتبه في الملف. رمز الخروج 0، أو 1 إن وُجد طلب سيئ.\n13. ملف غير موجود، أو مكسور، أو اسم ناقص: سطر في `stderr` يبدأ بـ`close: `، والرمز 2، ولا يُكتب تقرير.\n\n**وبلا** `any`، ولا `as` (إلا `as const`)، ولا `!`، ولا `@ts-ignore` وأخواتها.\n\n**طريقة العمل:** ‏`types.ts` أولاً، وشغّل الفحص. ثم `price.ts`، ثم `read.ts`، وهو أصعبها. الفاحص يريد الملفات الخمسة موجودة، فاكتب في كل منها الدالة بنوعها، و`throw new Error("later")` في داخلها. ثم شغّل `node check.mjs price` أو `types` أو `read` وحدها.\n\nالمجموع `29 of 29`، في نحو عشر ثوانٍ.',
        '**The project: the close of the day.** Since 2023 `close.mjs` has run every night at Mokha: it reads the orders of the day, and prints the sum of each branch and each way to pay. It has never stopped. But Huda found a `NaN` in a report, a report file that was empty, and a customer who got the discount for large orders with three bags.\n\nRun it first, and compare with `expected.txt`. There are **six mistakes** in it, and not one of them prints a message. Then write it again in TypeScript, in five files:\n\n```text\nclose-day/\n  package.json, tsconfig.json          given\n  close.mjs                            given: the old program\n  orders.json, expected.txt            given: one day, and its right report\n  check.mjs                            given: the checker, 29 checks\n  types.ts    <- yours: what an order is\n  read.ts     <- yours: the gate\n  price.ts    <- yours: two pure functions\n  report.ts   <- yours: orders in, text out\n  main.ts     <- yours: files and exit codes\n```\n\nIn the folder: `npm install -D typescript @types/node`. Then there are three commands: `npm start`, `npm run check` and `npm test`. And the checker knows these names:\n\n```ts\n// types.ts     export type Payment, Item, Order\n// read.ts      export function readOrders(json: string): { orders: Order[]; bad: string[] }\n// price.ts     export function total(order: Order): number\n//              export function fee(payment: Payment, total: number): number\n// report.ts    export function report(orders: readonly Order[], bad: readonly string[]): string\n```\n\n**The types:**\n\n1. The branches are `Olaya`, `Malqa` and `Airport`. The products, with their prices, are in `close.mjs`. Another word cannot be written.\n2. `Payment` has three shapes, with a field `kind`: `cash` with `given`, a number; `card` with `last4`, a text; and `transfer` with `ref`, a text.\n3. An order: `id`, `branch`, `items` and `payment`, and a `discount` that may be missing. Nothing in it changes after it was made, and nothing in its list `items`.\n4. Whoever adds a fourth way to pay sees a message in `price.ts`, and another one where the report lists the ways.\n\n**The gate `readOrders`:**\n\n5. It returns the good orders with only the known fields (no phone), and with them `bad`: the place of the first fault in each bad order, such as `orders[1].items[0].bags` and `orders[4].payment.kind`. What is no object at all: `orders[7]`. We count from zero.\n6. An `id` is exactly like `MK-1101`. `items` is a list that is not empty. `bags` is a whole number from 1 to 500, and the text `"2"` is a fault. `given` is a number that is not below zero. `last4` is a text of four digits. `ref` is a text that is not empty. `discount` is a number from 0 to 50, or missing.\n7. An id that was there before, in a good order: the second one has a fault in its `id`.\n8. A text that is no JSON, or no list: the function throws an `Error`.\n\n**The price:**\n\n9. `total`: the sum of the prices, less the discount, plus VAT, rounded once to a halala as in the old program. If a discount **was not mentioned**, and the order has ten bags or more, it is 10%. And a discount of `0` means: we agreed on none.\n10. `fee`: 0 for cash, 2% for a card, rounded to a halala, and one riyal for a transfer. A way to pay that we do not know: an error with its name in it.\n\n**The report and the program:**\n\n11. The text is exactly as in `expected.txt`. On a day without orders: `biggest: none`. If two are equal, it is the first one in the list. And the list that the function was given does not change.\n12. `node main.ts orders.json report.txt` prints the report, and writes it into the file. The exit code is 0, or 1 if there was a bad order.\n13. A file that is not there, a broken one, or a missing name: a line on `stderr` that begins with `close: `, the code 2, and no report is written.\n\n**And without** `any`, without `as` (except for `as const`), without `!`, and without `@ts-ignore` and its family.\n\n**How to work:** `types.ts` first, and run the check. Then `price.ts`, and then `read.ts`, which is the hardest. The checker wants all five files to be there, so write the function with its types into each of them, and `throw new Error("later")` inside. Then run `node check.mjs price`, or `types` or `read`, by themselves.\n\nThe total is `29 of 29`, in about ten seconds.'),
  data: `// ----- package.json -----
{
  "name": "close-day",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node main.ts orders.json report.txt",
    "check": "tsc",
    "test": "node check.mjs"
  }
}

// ----- tsconfig.json -----
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noEmit": true,
    "target": "esnext",
    "module": "nodenext",
    "types": ["node"],
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "allowImportingTsExtensions": true
  },
  "include": ["*.ts"]
}

// ----- close.mjs -----
// close.mjs: the close of the day at Mokha Coffee, since 2023.   node close.mjs orders.json report.txt
import { readFile, writeFile } from "node:fs/promises";

const PRICES = { house: 92, yirgacheffe: 110, decaf: 100 };
const [from, to] = process.argv.slice(2);
const orders = JSON.parse(await readFile(from, "utf8")).filter(Boolean);

function total(order) {
  let net = 0, bags = 0;
  for (const item of order.items) {
    net += PRICES[item.product] * item.bags;
    bags += item.bags;
  }
  const discount = order.discount || (bags >= 10 ? 10 : 0);      // ten bags or more: 10% off
  return Math.round(net * (100 - discount) * 115 / 100) / 100;   // with VAT, rounded to a halala
}

function fee(payment, total) {
  if (payment.kind === "cash") return 0;
  if (payment.kind === "transfer") return 1;
  return Math.round(total * 2) / 100;
}

const sum = list => list.reduce((sum, order) => sum + total(order), 0).toFixed(2);
const biggest = orders.sort((a, b) => total(b) - total(a))[0];
const lines = [\`orders: good \${orders.length}, bad 0\`];
for (const branch of ["Olaya", "Malqa", "Airport"]) {
  const here = orders.filter(order => order.branch === branch);
  lines.push(\`\${branch}: orders \${here.length}, sum \${sum(here)}\`);
}
for (const kind of ["cash", "card", "transfer"]) {
  const these = orders.filter(order => order.payment.kind === kind);
  lines.push(\`\${kind}: orders \${these.length}, sum \${sum(these)}, fee \${these.reduce((sum, order) => sum + fee(order.payment, total(order)), 0).toFixed(2)}\`);
}
lines.push(\`biggest: \${biggest.id}, \${total(biggest).toFixed(2)}\`);

console.log(lines.join("\\n"));
writeFile(to, lines.join("\\n") + "\\n");
process.exit(0);

// ----- orders.json -----
[
  { "id": "MK-1101", "branch": "Olaya", "items": [{ "product": "house", "bags": 2 }], "payment": { "kind": "cash", "given": 250 }, "phone": "0500000000" },
  { "id": "MK-1102", "branch": "Malqa", "items": [{ "product": "decaf", "bags": "2" }, { "product": "house", "bags": 1 }], "payment": { "kind": "card", "last4": "6411" } },
  { "id": "MK-1103", "branch": "Olaya", "items": [{ "product": "yirgacheffe", "bags": 12 }], "payment": { "kind": "transfer", "ref": "T-88" }, "discount": 0 },
  { "id": "MK-1104", "branch": "Malqa", "items": [{ "product": "house", "bags": 6 }, { "product": "decaf", "bags": 4 }], "payment": { "kind": "card", "last4": "0042" } },
  { "id": "MK-1105", "branch": "Malqa", "items": [{ "product": "house", "bags": 1 }], "payment": { "kind": "wallet", "phone": "0500000000" } },
  { "id": "MK-1106", "branch": "Airport", "items": [{ "product": "yirgacheffe", "bags": 1 }], "payment": { "kind": "card", "last4": "9307" }, "discount": 5 },
  { "id": "MK-1107", "branch": "Olaya", "items": [{ "product": "Decaf", "bags": 1 }], "payment": { "kind": "cash", "given": 200 } },
  null,
  { "id": "MK-1104", "branch": "Malqa", "items": [{ "product": "house", "bags": 6 }, { "product": "decaf", "bags": 4 }], "payment": { "kind": "card", "last4": "0042" } },
  { "id": "MK-1108", "branch": "Olaya", "items": [{ "product": "decaf", "bags": 1 }], "payment": { "kind": "cash", "given": 115 } }
]

// ----- expected.txt -----
orders: good 5, bad 5
Olaya: orders 3, sum 1844.60
Malqa: orders 1, sum 985.32
Airport: orders 1, sum 120.18
cash: orders 2, sum 326.60, fee 0.00
card: orders 2, sum 1105.50, fee 22.11
transfer: orders 1, sum 1518.00, fee 1.00
biggest: MK-1103, 1518.00
bad: orders[1].items[0].bags
bad: orders[4].payment.kind
bad: orders[6].items[0].product
bad: orders[7]
bad: orders[8].id

// ----- check.mjs -----
// node check.mjs: runs your five files, and asks TypeScript about them
//   node check.mjs price        only the checks with this word
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { isDeepStrictEqual } from "node:util";

const here = import.meta.dirname, FILES = ["types.ts", "read.ts", "price.ts", "report.ts", "main.ts"];
const missing = FILES.filter(name => !existsSync(join(here, name)));
if (missing.length) { console.log("not written yet:", missing.join(", ")); process.exit(1); }
let tsc;
try { const pack = createRequire(join(here, "x.js")).resolve("typescript/package.json"); tsc = join(dirname(pack), JSON.parse(readFileSync(pack, "utf8")).bin.tsc); }
catch { console.log("TypeScript is not in this folder yet:  npm install -D typescript @types/node"); process.exit(1); }
const load = name => import(\`./\${name}\`).catch(error => { console.log(\`✗ \${name}:\`, error.message); process.exit(1); });
const { readOrders } = await load("read.ts"), { total, fee } = await load("price.ts"), { report } = await load("report.ts");

const results = [], wanted = process.argv[2] ?? "";
const show = value => (typeof value === "string" ? value : JSON.stringify(value) ?? String(value));
const same = (got, want, what) => (isDeepStrictEqual(got, want) ? "" : \`\${what} should be \${show(want)}, and is \${show(got)}\`.slice(0, 700));
const all = (...notes) => notes.flat().filter(Boolean)[0] ?? "";
function check(name, work) {
  if (!name.includes(wanted)) return;
  let note;
  try { note = work(); } catch (error) { note = \`\${error.name}: \${error.message}\`; }
  results.push(!note);
  console.log(note ? \`✗ \${name}\\n    \${note}\` : \`✓ \${name}\`);
}

// ----- what TypeScript says, in a copy of your files
const room = join(here, ".check-types");
function types(change = () => {}) {
  rmSync(room, { recursive: true, force: true });
  mkdirSync(room);
  for (const name of FILES) cpSync(join(here, name), join(room, name));
  const options = JSON.parse(readFileSync(join(here, "tsconfig.json"), "utf8"));
  writeFileSync(join(room, "tsconfig.json"), JSON.stringify({ ...options, include: ["*.ts"] }));
  change();
  const run = spawnSync(process.execPath, [tsc, "-p", room, "--pretty", "false"], { cwd: room, encoding: "utf8" });
  rmSync(room, { recursive: true, force: true });
  return [...run.stdout.matchAll(/^(\\S+?\\.ts)\\((\\d+),\\d+\\): error (.*)$/gm)].map(([, file, line, text]) => ({ file, line: Number(line), text }));
}
const first = list => (list.length ? \`\${list[0].file}:\${list[0].line}  \${list[0].text}   (\${list.length} in all)\` : "");

const GOOD = \`{ id: "MK-1", branch: "Olaya", items: [{ product: "house", bags: 1 }], payment: { kind: "cash", given: 200 } }\`;
const MUST_FAIL = [
  ["a branch that we do not have", \`const x: Order = { ...good, branch: "Abha" };\`],
  ["a product with a capital letter", \`const x: Item = { product: "Decaf", bags: 1 };\`],
  ["bags as text", \`const x: Item = { product: "decaf", bags: "2" };\`],
  ["cash with the number of a card", \`const x: Payment = { kind: "cash", last4: "6411" };\`],
  ["a card without its number", \`const x: Payment = { kind: "card" };\`],
  ["a kind of payment that we do not have", \`const x: Payment = { kind: "wallet", phone: "0500000000" };\`],
  ["an order without a payment", \`const { payment, ...rest } = good; const x: Order = rest;\`],
  ["reading last4 before asking for the kind", \`const x = (payment: Payment) => payment.last4;\`],
  ["a new id for an order", \`const x = (order: Order) => { order.id = "MK-2"; };\`],
  ["one more item in an order that is done", \`const x = (order: Order) => { order.items.push({ product: "decaf", bags: 1 }); };\`],
  ["a discount of undefined", \`const x: Order = { ...good, discount: undefined };\`],
];
const clean = text => text.replace(/^\\s*(import|export)\\b[^;]*?\\bfrom\\b.*$/gm, "").replace(/"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`|\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\//g, '""');

check("types: TypeScript has no message", () => first(types()));
check("types: the impossible cannot be written", () => {
  const lines = [\`import type { Item, Order, Payment } from "./types.ts";\`, \`export const good: Order = \${GOOD};\`, ...MUST_FAIL.map(([, code], i) => \`{ \${code.replaceAll(/\\bx\\b/g, \`x\${i}\`)} }\`)];
  const said = types(() => writeFileSync(join(room, "zz.ts"), lines.join("\\n"))).filter(one => one.file === "zz.ts");
  const early = said.find(one => one.line <= 2);
  if (early) return \`a good order is refused, or a name is missing in types.ts: \${early.text}\`;
  const passed = MUST_FAIL.filter((_, i) => !said.some(one => one.line === i + 3)).map(([name]) => name);
  return passed.length ? "TypeScript lets this through: " + passed.join("; ") : "";
});
check("types: a new kind of payment rings the alarm", () => {
  let found = true;
  const said = types(() => {
    const path = join(room, "types.ts"), text = readFileSync(path, "utf8"), next = text.replace(/export type Payment\\s*=\\s*\\|?/, "export type Payment = { kind: \\"wallet\\"; phone: string } | ");
    found = next !== text; writeFileSync(path, next);
  });
  if (!found) return "there is no “export type Payment = …” in types.ts";
  if (!said.some(one => one.file === "price.ts")) return "a fourth kind was added to Payment, and price.ts had no message";
  return said.some(one => one.file !== "price.ts") ? "" : "a fourth kind was added to Payment, and the report would miss it in silence: no message outside of price.ts";
});
check("types: no any, no as, no ! and nothing that is switched off", () => all(FILES.map(name => {
  const text = readFileSync(join(here, name), "utf8"), code = clean(text);
  const bad = /@ts-(ignore|nocheck|expect-error)/.exec(text) ?? /\\bany\\b/.exec(code) ?? /\\bas\\s+(?!const\\b)[\\w{[(]+/.exec(code) ?? /[\\w)\\]]!(?!=)/.exec(code);
  return bad && \`\${name} has “\${bad[0]}”\`;
})));
check("types: the options of tsconfig.json are still on", () => {
  const { compilerOptions } = JSON.parse(readFileSync(join(here, "tsconfig.json"), "utf8"));
  return all(["strict", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes", "noImplicitReturns"].map(name => compilerOptions[name] !== true && \`\${name} is off\`));
});

// ----- the gate
const order = (change = {}) => ({ id: "MK-1", branch: "Olaya", items: [{ product: "house", bags: 1 }, { product: "decaf", bags: 2 }], payment: { kind: "cash", given: 400 }, ...change });
const read = list => readOrders(JSON.stringify(list));
const faults = (place, changes) => all(changes.map(change => same(read([change]), { orders: [], bad: ["orders[0]" + place] }, \`reading \${JSON.stringify(change)?.slice(0, 220)}\`)));
const pay = payment => order({ payment });
check("read: good orders, and only the fields that we know", () => all(
  same(read([order({ phone: "0500000000", ip: "10.0.0.7" })]), { orders: [order()], bad: [] }, "an order with a phone and an ip"),
  same(read([order({ items: [{ product: "yirgacheffe", bags: 500, grind: "fine" }], payment: { kind: "card", last4: "0042", name: "Reem" } })]).orders, [order({ items: [{ product: "yirgacheffe", bags: 500 }], payment: { kind: "card", last4: "0042" } })], "an order by card"),
  same(read([pay({ kind: "transfer", ref: "T-88", given: 5 })]).orders, [pay({ kind: "transfer", ref: "T-88" })], "an order by transfer"),
  same(read([pay({ kind: "cash", given: 0 })]).orders.length, 1, "orders with 0 given in cash"),
  same(read([]), { orders: [], bad: [] }, "an empty day")));
check("read: a discount of 0 is not the same as none", () => all(
  same(read([order({ discount: 0 })]).orders, [order({ discount: 0 })], "a discount of 0"), same(read([order({ discount: 12.5 })]).orders, [order({ discount: 12.5 })], "a discount of 12.5"),
  same("discount" in (read([order()]).orders[0] ?? {}), false, "“discount” in an order without one")));
check("read: id and branch", () => all(faults(".id", [order({ id: 1101 }), order({ id: "" }), order({ id: "1101" }), order({ id: "MK-" }), order({ id: "MK-1 " }), order({ id: undefined })]), faults(".branch", [order({ branch: "Abha" }), order({ branch: "olaya" }), order({ branch: undefined }), order({ branch: 1 })])));
check("read: the list of items", () => faults(".items", [order({ items: [] }), order({ items: undefined }), order({ items: { product: "house", bags: 1 } }), order({ items: "house" }), order({ items: null })]));
check("read: each item, with its place", () => all(
  faults(".items[1].product", ["Decaf", "", "tea", "toString", "constructor", null, 7].map(product => order({ items: [{ product: "house", bags: 1 }, { product, bags: 1 }] }))),
  faults(".items[1].bags", ["2", 0, -1, 1.5, 501, null, undefined, true].map(bags => order({ items: [{ product: "house", bags: 1 }, { product: "decaf", bags }] }))),
  faults(".items[0]", [null, "house", 5, []].map(item => order({ items: [item] })))));
check("read: the payment", () => all(
  faults(".payment", [pay(null), pay("cash"), pay(undefined), pay([])]), faults(".payment.kind", [pay({}), pay({ kind: "wallet", phone: "0500000000" }), pay({ kind: "Cash", given: 5 }), pay({ kind: null })]),
  faults(".payment.given", [pay({ kind: "cash" }), pay({ kind: "cash", given: "400" }), pay({ kind: "cash", given: -5 }), pay({ kind: "cash", last4: "6411" })]),
  faults(".payment.last4", [pay({ kind: "card" }), pay({ kind: "card", last4: 6411 }), pay({ kind: "card", last4: "641" }), pay({ kind: "card", last4: "64111" }), pay({ kind: "card", last4: "64x1" })]),
  faults(".payment.ref", [pay({ kind: "transfer" }), pay({ kind: "transfer", ref: "" }), pay({ kind: "transfer", ref: "  " }), pay({ kind: "transfer", ref: 88 })])));
check("read: the discount", () => faults(".discount", [order({ discount: -1 }), order({ discount: 51 }), order({ discount: "5" }), order({ discount: null }), order({ discount: false })]));
check("read: what is no order at all", () => faults("", [null, "MK-1", 5, [], true]));
check("read: one bad order does not stop the others", () => same(read([order(), order({ id: "MK-2", branch: "x" }), order({ id: "MK-3" }), null, order({ id: "MK-4" })]), { orders: [order(), order({ id: "MK-3" }), order({ id: "MK-4" })], bad: ["orders[1].branch", "orders[3]"] }, "a day with two bad ones"));
check("read: the same order twice", () => all(
  same(read([order(), order({ id: "MK-2" }), order()]), { orders: [order(), order({ id: "MK-2" })], bad: ["orders[2].id"] }, "the same id again"),
  same(read([order({ branch: "x" }), order()]), { orders: [order()], bad: ["orders[0].branch"] }, "an order that was sent again because the first one was bad")));
check("read: a text that is no list of orders", () => all(["{oops", "", "{}", "null", '"MK-1"', "5"].map(text => { try { readOrders(text); return \`readOrders(\${JSON.stringify(text)}) should throw an error\`; } catch (error) { return error instanceof Error ? "" : "what it throws should be an Error"; } })));

// ----- the prices
const bags = (product, count, more) => order({ items: [{ product, bags: count }], ...more });
check("price: the total, with VAT", () => all(same(total(order()), 335.8, "1 house and 2 decaf"), same(total(bags("yirgacheffe", 1)), 126.5, "1 yirgacheffe"), same(total(bags("decaf", 9)), 1035, "9 decaf")));
check("price: ten bags or more, and nobody said anything", () => all(same(total(bags("decaf", 10)), 1035, "10 decaf"), same(total(order({ items: [{ product: "house", bags: 6 }, { product: "decaf", bags: 4 }] })), 985.32, "6 house and 4 decaf")));
check("price: a discount that was agreed on", () => all(same(total(bags("yirgacheffe", 12, { discount: 0 })), 1518, "12 yirgacheffe, with a discount of 0"), same(total(bags("decaf", 20, { discount: 5 })), 2185, "20 decaf, with 5%"), same(total(bags("yirgacheffe", 1, { discount: 5 })), 120.18, "1 yirgacheffe, with 5%")));
check("price: the fee", () => all(same(fee({ kind: "cash", given: 200 }, 105.8), 0, "cash"), same(fee({ kind: "card", last4: "6411" }, 105.8), 2.12, "a card"), same(fee({ kind: "transfer", ref: "T-1" }, 105.8), 1, "a transfer")));
check("price: a payment that nobody knows is an error, and no card", () => { try { return \`fee gave \${fee({ kind: "wallet", phone: "0500000000" }, 100)}\`; } catch (error) { return /wallet/.test(error.message) ? "" : \`the error should say what came, and says: \${error.message}\`; } });

// ----- the report
const frozen = value => { if (value && typeof value === "object") { Object.values(value).forEach(frozen); Object.freeze(value); } return value; };
const EMPTY = ["orders: good 0, bad 0", "Olaya: orders 0, sum 0.00", "Malqa: orders 0, sum 0.00", "Airport: orders 0, sum 0.00", "cash: orders 0, sum 0.00, fee 0.00", "card: orders 0, sum 0.00, fee 0.00", "transfer: orders 0, sum 0.00, fee 0.00", "biggest: none"];
check("report: a whole day", () => same(report(frozen([bags("house", 1), bags("decaf", 2, { id: "MK-2", branch: "Malqa", payment: { kind: "card", last4: "6411" } }), bags("house", 1, { id: "MK-3", branch: "Malqa", payment: { kind: "transfer", ref: "T" } })]), frozen(["orders[3]", "orders[5].id"])),
  ["orders: good 3, bad 2", "Olaya: orders 1, sum 105.80", "Malqa: orders 2, sum 335.80", "Airport: orders 0, sum 0.00", "cash: orders 1, sum 105.80, fee 0.00", "card: orders 1, sum 230.00, fee 4.60", "transfer: orders 1, sum 105.80, fee 1.00", "biggest: MK-2, 230.00", "bad: orders[3]", "bad: orders[5].id"].join("\\n"), "the report"));
check("report: a day without orders", () => same(report([], []), EMPTY.join("\\n"), "the report"));
check("report: two are the biggest, and the first one counts", () => same(/biggest: .*/.exec(report([bags("house", 1, { id: "MK-9" }), bags("decaf", 1, { id: "MK-8" }), bags("decaf", 1, { id: "MK-7" })], []))?.[0], "biggest: MK-8, 115.00", "the line"));
check("report: it leaves your list as it was", () => { const list = [bags("house", 1), bags("decaf", 9, { id: "MK-2" })]; report(list, []); return same(list.map(one => one.id), ["MK-1", "MK-2"], "the order of the list after the report"); });

// ----- the program
function run(text, { to = "report.txt", name = "orders.json" } = {}) {
  const folder = mkdtempSync(join(tmpdir(), "close-"));
  try {
    if (text !== null) writeFileSync(join(folder, "orders.json"), text);
    const args = [join(here, "main.ts"), name, to].filter(Boolean), { status, stdout, stderr } = spawnSync(process.execPath, args, { cwd: folder, encoding: "utf8", timeout: 20_000 });
    const file = readdirSync(folder).includes("report.txt") ? readFileSync(join(folder, "report.txt"), "utf8") : null;
    return { status, out: stdout.trim(), err: stderr.trim(), file: file?.trim() ?? null };
  } finally { rmSync(folder, { recursive: true, force: true }); }
}
const quiet = ({ status, out, err, file }, what) => all(same(status, 2, \`the exit code for \${what}\`), !err && \`\${what}: there is no message on stderr\`, /\\n\\s+at /.test(err) && \`\${what}: the message shows where the code stopped, and not what is wrong\`, !err.startsWith("close: ") && \`\${what}: the message should begin with “close: ”, and is \${err}\`, same([out, file], ["", null], \`the output and the file for \${what}\`));
check("main: the day of Mokha", () => { const want = readFileSync(join(here, "expected.txt"), "utf8").trim(), got = run(readFileSync(join(here, "orders.json"), "utf8")); return all(same(got.out, want, "the report"), same(got.status, 1, "the exit code when there are bad orders")); });
check("main: the same report is in the file", () => { const got = run(JSON.stringify([order()])); return all(same(got.status, 0, "the exit code of a good day"), got.file === null && "there is no report.txt", same(got.file, got.out, "the file")); });
check("main: a file that is not there, and a broken one", () => all(quiet(run(null), "a missing file"), quiet(run("[{"), "a broken file"), quiet(run("{}"), "a file without a list")));
check("main: nobody said where to write", () => quiet(run("[]", { to: "" }), "a missing name"));

console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.length && results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`npm run check` بلا رسالة، و`npm test` يقول `29 of 29`.', '`npm run check` has no message, and `npm test` says `29 of 29`.'),
    B('كتبت قائمة بالأخطاء الستة في `close.mjs`، وبجانب كل واحد: أي ملف من ملفاتك يمنعه الآن.', 'You wrote a list of the six mistakes in `close.mjs`, and next to each one which of your files prevents it now.'),
    B('أضفت طريقة دفع رابعة، وتبعت الرسائل وحدها حتى سكت الفحص، ثم تراجعت.', 'You added a fourth way to pay, followed only the messages until the check was silent, and then took it back.'),
    B('غيّرت `"bags": 2` إلى نص في `orders.json`، ورأيت مكانه في التقرير، لا مجموعاً خطأ.', 'You changed a `"bags": 2` to text in `orders.json`, and saw its place in the report, and not a wrong sum.'),
    B('تشرح لغيرك لماذا يحتاج الباب إلى فحص وقت التشغيل مع أن الأنواع كلها مكتوبة.', 'You can explain to somebody why the gate needs a check at run time although all types are written.'),
    B('حفظت المشروع في git، وكل ملف في التزام وحده.', 'The project is in git, with each file in a commit of its own.')
  ],
  solution: B('خمسة ملفات. `types.ts` لا يستورد شيئاً، و`main.ts` لا يستورده أحد.\n\n**الأخطاء الستة في البرنامج القديم:**\n\n1. ‏`bags: "2"` نص. فصار عدد الأكياس `"021"`، وهو أكبر من 10 عند المقارنة، فأخذ الزبون خصم الجملة.\n2. ‏`discount || 10` ترى `0` كأنه غائب. خسرنا 10٪ في طلب اتفقنا فيه على لا خصم.\n3. المنتج `"Decaf"` بحرف كبير: سعره `undefined`، فصار المجموع `NaN`.\n4. ‏`wallet` لم تكن معروفة يوم كُتب البرنامج، فحُسبت عليها رسوم البطاقة.\n5. الطلب `MK-1104` جاء مرتين، وحُسب مرتين.\n6. ‏`writeFile` بلا `await`، ثم `process.exit`: خرج البرنامج قبل أن يكتب، فالملف فارغ.\n\nوسطر سابع ليس خطأ بعد: ‏`orders.sort` تغيّر ترتيب القائمة الأصلية. لم يضرّ اليوم، لأن لا أحد يستعمل الترتيب بعدها.\n\n**أي منها تجده الأنواع؟** الرابع بـ`never`. والأول والثالث لا، لأن البيانات تأتي من ملف، فيجدهما **الباب**. والثاني والخامس والسادس لا تقول عنها TypeScript شيئاً: يجدها الاختبار. هذا توزيع عادي. الأنواع تحرس الداخل فقط.\n\n**أربعة قرارات تستحق النظر:**\n\n- **الخطأ `Fault` ورسالته المكان.** ‏`class Fault extends Error {}` تصنع نوع خطأ خاصاً بنا، فتعرفه `instanceof` من بين الأخطاء كلها (ونكتب مثله الأسبوع القادم). كل سؤال صغير يعرف مكانه، ومن فوقه يضيف `orders[1].`. ونلتقط `Fault` وحده: خطأ برمجي منا يجب أن يوقف البرنامج، لا أن يظهر كطلب سيئ.\n- **‏`Object.hasOwn` لا `in`.** ‏`"toString" in PRICES` صحيحة! فكل كائن يرث أسماء لم تكتبها.\n- **المعرّف يُسجَّل بعد نجاح الطلب.** لو جاء طلب مكسور ثم أُعيد سليماً، قبلنا الثاني.\n- **‏`KINDS` جدول مع `satisfies`.** مصفوفة عادية فيها ثلاث كلمات كانت ستبقى ثلاثاً بعد إضافة الرابعة، بصمت. وهذا هو الخطأ القديم نفسه.\n\n**وما لا يفعله:** لا يفحص أن المبلغ المدفوع نقداً يكفي، ولا يصلح شيئاً في الملف، بل يقول أين الخطأ. ومع Zod يصير `read.ts` نحو نصف طوله.',
        'Five files. `types.ts` imports nothing, and nobody imports `main.ts`.\n\n**The six mistakes in the old program:**\n\n1. `bags: "2"` is text. So the number of bags became `"021"`, which is above 10 when it is compared, and the customer got the discount for large orders.\n2. `discount || 10` sees a `0` as if it were missing. We lost 10% on an order for which we had agreed on no discount.\n3. The product `"Decaf"` has a capital letter: its price is `undefined`, and the sum became a `NaN`.\n4. A `wallet` was not known on the day when the program was written, so it was charged the fee of a card.\n5. The order `MK-1104` came twice, and was counted twice.\n6. `writeFile` without an `await`, and then `process.exit`: the program left before it had written, so the file is empty.\n\nA seventh line is no mistake yet: `orders.sort` changes the order of the original list. It did no harm so far, because nobody uses the order after it.\n\n**Which of them do types find?** The fourth, with `never`. Not the first and the third, because the data come from a file: **the gate** finds those. And about the second, the fifth and the sixth TypeScript says nothing: a test finds them. This is how it normally is. Types guard only the inside.\n\n**Four decisions are worth a look:**\n\n- **The error `Fault`, with the place as its message.** `class Fault extends Error {}` makes a kind of error of our own, so that `instanceof` can tell it from all others (next week we write more of these). Each small question knows its own place, and the one above it adds `orders[1].`. We catch only a `Fault`: a mistake in our own code has to stop the program, and not show up as a bad order.\n- **`Object.hasOwn`, and not `in`.** `"toString" in PRICES` is true! Each object inherits names that you did not write.\n- **An id is noted after its order was good.** If a broken order came first, and then again in good form, we take the second one.\n- **`KINDS` is a table with `satisfies`.** A plain array with three words would still have three after the fourth was added, in silence. That is the very mistake of the old program.\n\n**And what it does not do:** it does not check that the cash was enough, and it repairs nothing in the file, but says where the fault is. With Zod `read.ts` gets about half as long.'),
  solutionCode: `// ----- types.ts -----
// types.ts: what an order is. Only the cases that are real in the shop.
export const BRANCHES = ["Olaya", "Malqa", "Airport"] as const;
export type Branch = (typeof BRANCHES)[number];

export const PRICES = { house: 92, yirgacheffe: 110, decaf: 100 } as const;
export type Product = keyof typeof PRICES;

export type Payment =
  | { readonly kind: "cash"; readonly given: number }
  | { readonly kind: "card"; readonly last4: string }
  | { readonly kind: "transfer"; readonly ref: string };

export type Item = { readonly product: Product; readonly bags: number };

export type Order = {
  readonly id: string;
  readonly branch: Branch;
  readonly items: readonly Item[];
  readonly payment: Payment;
  readonly discount?: number;      // in percent. 0: we agreed on none. Missing: nobody said anything
};

// ----- read.ts -----
// read.ts: the gate. Text comes in, and sure orders go out, with the place of each fault.
import { BRANCHES, PRICES } from "./types.ts";
import type { Branch, Item, Order, Payment, Product } from "./types.ts";

class Fault extends Error {}                                  // its message is the place, such as items[0].bags
const fail = (place: string): never => { throw new Fault(place); };

const fields = (value: unknown, place: string): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? { ...value } : fail(place);
const text = (value: unknown, place: string, shape = /\\S/): string =>
  typeof value === "string" && shape.test(value) ? value : fail(place);
const number = (value: unknown, place: string, from: number, to: number): number =>
  typeof value === "number" && value >= from && value <= to ? value : fail(place);

const isBranch = (value: unknown): value is Branch => BRANCHES.some(branch => branch === value);
const isProduct = (value: unknown): value is Product => typeof value === "string" && Object.hasOwn(PRICES, value);

function readItem(value: unknown, place: string): Item {
  const { product, bags } = fields(value, place);
  if (!isProduct(product)) return fail(\`\${place}.product\`);
  if (!Number.isInteger(bags)) return fail(\`\${place}.bags\`);
  return { product, bags: number(bags, \`\${place}.bags\`, 1, 500) };
}

function readPayment(value: unknown): Payment {
  const { kind, given, last4, ref } = fields(value, "payment");
  switch (kind) {
    case "cash": return { kind, given: number(given, "payment.given", 0, Infinity) };
    case "card": return { kind, last4: text(last4, "payment.last4", /^\\d{4}$/) };
    case "transfer": return { kind, ref: text(ref, "payment.ref") };
    default: return fail("payment.kind");
  }
}

function readOrder(value: unknown): Order {
  const order = fields(value, "");
  const id = text(order.id, "id", /^MK-\\d+$/);
  const branch = isBranch(order.branch) ? order.branch : fail("branch");
  if (!Array.isArray(order.items) || order.items.length === 0) return fail("items");
  const items = order.items.map((item, index) => readItem(item, \`items[\${index}]\`));
  const payment = readPayment(order.payment);
  const base = { id, branch, items, payment };
  return order.discount === undefined ? base : { ...base, discount: number(order.discount, "discount", 0, 50) };
}

export function readOrders(json: string): { orders: Order[]; bad: string[] } {
  const list: unknown = JSON.parse(json);
  if (!Array.isArray(list)) throw new Error("a list of orders was expected");
  const orders: Order[] = [], bad: string[] = [], seen = new Set<string>();
  for (const [index, value] of list.entries()) {
    try {
      const order = readOrder(value);
      if (seen.has(order.id)) fail("id");
      seen.add(order.id);
      orders.push(order);
    } catch (error) {
      if (!(error instanceof Fault)) throw error;             // a mistake of ours, and not of the data
      bad.push(\`orders[\${index}]\` + (error.message && \`.\${error.message}\`));
    }
  }
  return { orders, bad };
}

// ----- price.ts -----
// price.ts: two pure functions
import { PRICES } from "./types.ts";
import type { Order, Payment } from "./types.ts";

export function total({ items, discount }: Order): number {
  let net = 0, bags = 0;
  for (const item of items) {
    net += PRICES[item.product] * item.bags;
    bags += item.bags;
  }
  const percent = discount ?? (bags >= 10 ? 10 : 0);          // ??, so that a 0 stays a 0
  return Math.round(net * (100 - percent) * 115 / 100) / 100;
}

export function fee(payment: Payment, total: number): number {
  switch (payment.kind) {
    case "cash": return 0;
    case "card": return Math.round(total * 2) / 100;
    case "transfer": return 1;
    default: {
      const missing: never = payment;
      throw new Error("unknown payment: " + JSON.stringify(missing));
    }
  }
}

// ----- report.ts -----
// report.ts: orders in, text out
import { BRANCHES } from "./types.ts";
import type { Order, Payment } from "./types.ts";
import { fee, total } from "./price.ts";

const KINDS = { cash: "cash", card: "card", transfer: "transfer" } satisfies Record<Payment["kind"], string>;     // a new kind is missed here

const sum = (numbers: number[]): string => numbers.reduce((a, b) => a + b, 0).toFixed(2);

export function report(orders: readonly Order[], bad: readonly string[]): string {
  const lines = [\`orders: good \${orders.length}, bad \${bad.length}\`];
  for (const branch of BRANCHES) {
    const here = orders.filter(order => order.branch === branch);
    lines.push(\`\${branch}: orders \${here.length}, sum \${sum(here.map(total))}\`);
  }
  for (const [kind, name] of Object.entries(KINDS)) {
    const these = orders.filter(order => order.payment.kind === kind);
    lines.push(\`\${name}: orders \${these.length}, sum \${sum(these.map(total))}, fee \${sum(these.map(order => fee(order.payment, total(order))))}\`);
  }
  const biggest = orders.toSorted((a, b) => total(b) - total(a))[0];
  lines.push(biggest === undefined ? "biggest: none" : \`biggest: \${biggest.id}, \${total(biggest).toFixed(2)}\`);
  return [...lines, ...bad.map(place => \`bad: \${place}\`)].join("\\n");
}

// ----- main.ts -----
// main.ts: files and exit codes.   node main.ts orders.json report.txt
import { readFile, writeFile } from "node:fs/promises";
import { readOrders } from "./read.ts";
import { report } from "./report.ts";

const [from, to] = process.argv.slice(2);
try {
  if (from === undefined || to === undefined) throw new Error("node main.ts orders.json report.txt");
  const { orders, bad } = readOrders(await readFile(from, "utf8"));
  const text = report(orders, bad);
  await writeFile(to, text + "\\n");
  console.log(text);
  process.exitCode = bad.length > 0 ? 1 : 0;
} catch (error) {
  console.error("close: " + (error instanceof Error ? error.message : String(error)));
  process.exitCode = 2;
}`,
  pitfalls: [
    B('تبدأ من `main.ts`. لا شيء يعمل قبل أن يكتمل كل شيء، ولا تعرف أين الخطأ.', 'Beginning with `main.ts`. Nothing works before all is finished, and you do not know where a mistake is.'),
    B('تكتب `JSON.parse(json) as Order[]` لتصل بسرعة. يسكت الفحص، ويعود برنامج 2023 بامتداد جديد.', 'Writing `JSON.parse(json) as Order[]` to get there fast. The check is silent, and the program of 2023 is back with a new ending.'),
    B('تجعل `bags` من نوع `number | string` لأن الملف فيه نص. الخطأ في البيانات، لا في النوع.', 'Making `bags` a `number | string` because the file has a text in it. The fault is in the data, and not in the type.'),
    B('تصلح `"2"` إلى `2` بصمت في الباب. ربما كان هذا ما يريده الزبون، وربما لا. قل أين الخطأ، ودع إنساناً يقرر.', 'Repairing `"2"` to `2` in silence at the gate. It may be what the customer wanted, or not. Say where the fault is, and let a person decide.'),
    B('تلتقط كل خطأ كأنه طلب سيئ. فيصير خطأ في كودك «كل الطلبات سيئة اليوم».', 'Catching each error as if it were a bad order. Then a mistake in your code becomes “all orders are bad today”.'),
    B('تعتبر سكوت `tsc` نهاية العمل. الخصم والرسوم أرقام سليمة النوع، ولو كانت خطأ.', 'Taking a silent `tsc` for the end of the work. A discount and a fee are numbers of the right type, even when they are wrong.')
  ],
  test: [
    Q(B('ماذا يفعل `node main.ts` بالأنواع؟', 'What does `node main.ts` do with the types?'), [
      B('يحذفها، ولا يفحصها', 'it takes them away, unchecked'),
      B('يفحصها، ثم يشغّل الكود', 'it checks them, and then runs'),
      B('يرفض الملف حتى تحذفها أنت', 'it refuses the file until you do'),
      B('يحوّلها إلى فحوص وقت التشغيل', 'it turns them into run-time checks')
    ], B('الفحص عمل `tsc` وحده. لذلك في `package.json` أمران: `start` و`check`.', 'Checking is the work of `tsc` alone. That is why `package.json` has two commands: `start` and `check`.')),
    Q(B('أي رسالة تظهر هنا؟\n\n```ts\n\nconst add = (a: number, b: number) => a + b;\nadd("2", 1);\n\n```', 'Which message do you get here?\n\n```ts\n\nconst add = (a: number, b: number) => a + b;\nadd("2", 1);\n\n```'), [
      B('نص أُعطي لمن يريد رقماً', 'a text was given to who wants a number'),
      B('لا رسالة، فالناتج `"21"`', 'no message, and the answer is `"21"`'),
      B('نوع ما تعيده الدالة ناقص', 'the return type of `add` is missing'),
      B('النص `"2"` حُوّل إلى رقم', 'the text `"2"` was made a number')
    ], B('هذا هو الخطأ الذي لم يصرخ في اليوم الأول. والآن يظهر قبل التشغيل.', 'This is the mistake of day one that made no sound. Now it shows before the program runs.')),
    Q(B('أين **يجب** أن تكتب النوع؟', 'Where do you **have to** write the type?'), [
      B('في وسائط الدالة', 'at the parameters of a function'),
      B('في كل متغير `const`', 'at each `const`'),
      B('في نتيجة كل `map`', 'at the result of each `map`'),
      B('في كل رقم تكتبه', 'at each number that you write')
    ], B('لا شيء هناك يدل على النوع. أما `const price = 92` فتعرفه وحدها.', 'Nothing there tells the type. TypeScript works out a `const price = 92` by itself.')),
    Q(B('ظهرت 60 رسالة بعد تغيير اسم حقل. ماذا تفعل؟', '60 messages came up after you renamed a field. What do you do?'), [
      B('أصلح الأولى، وأشغّل مرة أخرى', 'I repair the first one, and run again'),
      B('أعيد كل شيء كما كان', 'I put everything back to the way it was'),
      B('أضع `any` في الأماكن الستين', 'I put an `any` in all sixty places'),
      B('أبدأ من الرسالة الأخيرة', 'I begin with the last message')
    ], B('الرسائل غالباً من سبب واحد أو سببين. وهي أيضاً قائمة بكل مكان يستعمل الحقل.', 'The messages mostly come from one or two causes. And they are a list of all places that use the field.')),
    Q(B('لماذا يرفض Node كلمة `enum`؟', 'Why does Node.js refuse an `enum`?'), [
      B('لأنها تحتاج إلى كود جديد، لا حذف', 'it needs new code, not only removing'),
      B('لأنها من إصدار TypeScript أحدث', 'it comes from a newer version of TypeScript'),
      B('لأن فيها نصوصاً وأرقاماً معاً', 'it mixes texts and numbers'),
      B('لأن `tsconfig.json` غير موجود', 'there is no `tsconfig.json`')
    ], B('‏Node يضع مسافات مكان الأنواع فقط. و`erasableSyntaxOnly` يجعل `tsc` يقول ذلك قبل التشغيل.', 'Node.js only puts spaces in place of the types. With `erasableSyntaxOnly`, `tsc` tells you before you run.')),
    Q(B('كائن فيه خمسة حقول، والدالة تريد اثنين منها. أعطيته لها في متغير. ماذا يحدث؟', 'An object has five fields, and the function wants two of them. You hand it over in a variable. What happens?'), [
      B('يُقبل، ففيه ما تحتاجه', 'it is fine, as it has what is needed'),
      B('يُرفض، لأن فيه حقولاً زائدة', 'it is refused, for the extra fields'),
      B('تُحذف الحقول الثلاثة الزائدة', 'the three extra fields are removed'),
      B('يُقبل مع تحذير عند التشغيل', 'it is fine, with a warning at run time')
    ], B('تُقارن الأشكال لا الأسماء. والحقل الزائد خطأ فقط في كائن تكتبه في مكانه.', 'Shapes are compared, and not names. A field too many is a mistake only in an object that you write in its place.')),
    Q(B('‏`phone?: string` و`phone: string | null`. ما الفرق؟', '`phone?: string` and `phone: string | null`. What is the difference?'), [
      B('الثاني يجب أن يُكتب دائماً', 'the second one must always be written'),
      B('الأول يقبل `null` أيضاً', 'the first one takes a `null` too'),
      B('لا فرق بينهما في الفحص', 'there is no difference at all for the check'),
      B('الثاني يقبل الأرقام أيضاً', 'the second one takes numbers too')
    ], B('من يكتب الثاني لا يستطيع أن ينسى الحقل: عليه أن يقول `null` عمداً.', 'With the second nobody can forget the field: they have to say `null` on purpose.')),
    Q(B('دالة وسيطها `readonly Order[]`. أي سطر في داخلها ترفضه TypeScript؟', 'A function has a parameter `readonly Order[]`. Which line inside it does TypeScript refuse?'), [
      '`orders.sort(byTotal)`',
      '`orders.toSorted(byTotal)`',
      '`orders.filter(isPaid)`',
      '`[...orders].sort(byTotal)`'
    ], B('‏`sort` تغيّر المصفوفة نفسها. والثلاثة الأخرى تعمل على نسخة.', '`sort` changes the array itself. The other three work on a copy.')),
    Q(B('ما نوع `Record<string, number>`؟', 'What does `Record<string, number>` describe?'), [
      B('كائن: مفاتيحه نصوص وقيمه أرقام', 'an object with text keys and number values'),
      B('مصفوفة فيها نص ثم رقم', 'an array that has a text and then a number'),
      B('نص أو رقم، واحد منهما فقط', 'a text or a number, only one of them'),
      B('دالة تأخذ نصاً وتعيد رقماً', 'a function from a text to a number')
    ], B('مثل جدول الأسعار بالاسم. ومع `Record<Status, string>` يجب أن توجد كل المفاتيح.', 'Like a table of prices by name. With a `Record<Status, string>` all the keys have to be there.')),
    Q(B('‏`[string, number]` تصف:', 'What does `[string, number]` describe?'), [
      B('زوجاً: نص ثم رقم', 'a pair: a text, then a number'),
      B('قائمة نصوص وأرقام بأي طول', 'a list of both, of any length'),
      B('قائمة نصوص أو قائمة أرقام', 'a list of texts or one of numbers'),
      B('كائناً بحقلين لهما اسم', 'an object with two named fields')
    ], B('هذا tuple: الطول والترتيب ثابتان، مثل ما تعطيك `Object.entries`.', 'This is a tuple: its length and order are fixed, like what `Object.entries` gives you.')),
    Q(B('لماذا يُرفض السطر الأخير؟\n\n```ts\n\ntype Status = "new" | "paid";\nconst order = { status: "paid" };\nconst status: Status = order.status;\n\n```', 'Why is the last line refused?\n\n```ts\n\ntype Status = "new" | "paid";\nconst order = { status: "paid" };\nconst status: Status = order.status;\n\n```'), [
      B('نوع `order.status` هو `string`', 'the type of `order.status` is `string`'),
      B('الكلمة `"paid"` ليست في القائمة', 'the word `"paid"` is not in the list'),
      B('لا يجوز نقل حقل إلى `const`', 'a field cannot go into a `const`'),
      B('‏`Status` نوع، وليست قيمة', '`Status` is a type, and not a value')
    ], B('الحقل قد يتغير لاحقاً، فوُسّع إلى `string`. قل من البداية: `const order: { status: Status }`.', 'The field may change later, so it was widened to `string`. Say it from the start: `const order: { status: Status }`.')),
    Q(B('أي سؤال يترك `0` ويمسك الغائب فقط؟', 'Which question lets a `0` through and stops only what is missing?'), [
      B('`value === undefined`', '`value === undefined`'),
      B('`!value`', '`!value`'),
      B('`value == false`', '`value == false`'),
      B('`Boolean(value) === false`', '`Boolean(value) === false`')
    ], B('الثلاثة الأخرى تعامل `0` كأنه غائب. وهذا هو الخطأ الثاني في `close.mjs`.', 'The other three treat a `0` as if it were missing. That is the second mistake in `close.mjs`.')),
    Q(B('في فرع `if (payment.kind === "cash")`، ماذا تعرف TypeScript؟', 'In the branch `if (payment.kind === "cash")`, what does TypeScript know?'), [
      B('أن `given` موجود، و`last4` لا', 'there is a `given`, and no `last4`'),
      B('أن كل الحقول الثلاثة موجودة', 'all three fields are there'),
      B('أن `payment` ليس `null` فقط', 'only that `payment` is not `null`'),
      B('لا شيء جديداً قبل التشغيل', 'nothing new before it runs')
    ], B('الحقل المشترك يقول أي شكل هو، فتعرف باقي حقوله كلها.', 'The common field tells which shape it is, and with it all of its other fields.')),
    Q(B('أضفت حالة إلى الاتحاد، ولا رسالة في أي مكان. ما السبب الأرجح؟', 'You added a case to a union, and there is no message anywhere. What is the likely reason?'), [
      B('‏`default` تعطي جواباً عادياً', 'a `default` gives a normal answer'),
      B('‏`strict` لا تعمل مع الاتحاد', '`strict` does not work with unions'),
      B('الحالة الجديدة في آخر القائمة', 'the new case is last in the list'),
      B('‏`kind` ليست كلمة محجوزة', '`kind` is not a reserved word')
    ], B('جواب لكل شيء يطفئ الإنذار. ضع `const missing: never = …` و`throw` مكانه.', 'An answer for everything turns the alarm off. Put a `const missing: never = …` and a `throw` there.')),
    Q(B('لماذا `throw` بعد سطر `never`، والأنواع فحصت كل شيء؟', 'Why a `throw` after the line with `never`, when the types have checked everything?'), [
      B('قد تأتي من الخارج حالة لا نعرفها', 'an unknown case may come from outside'),
      B('لأن `never` تحتاج إلى `throw`', 'a `never` always needs a `throw`'),
      B('لتعمل الدالة أسرع', 'so that the function is faster'),
      B('لأن `tsc` يحذف سطر `never`', '`tsc` takes the line with `never` away')
    ], B('الأنواع تُمحى. والـ API قد يرسل غداً ما لم يخبرك به أحد.', 'Types are taken away. And tomorrow the API may send what nobody told you about.')),
    Q(B('سألت `if (order.courier)`، ثم ضاع الجواب داخل `setTimeout(() => …)`. لماذا؟', 'You asked `if (order.courier)`, and the answer was lost inside a `setTimeout(() => …)`. Why?'), [
      B('الحقل قد يتغير قبل أن تعمل', 'the field may change before it runs'),
      B('‏`setTimeout` تحوّل القيمة إلى نص', '`setTimeout` turns the value into text'),
      B('الدوال السهمية بلا أنواع', 'arrow functions have no types'),
      B('السؤال بـ`if` لا يضيّق الحقول', 'an `if` does not narrow a field')
    ], B('ضعه في `const` أولاً، واسأل عن الـ`const`. لا شيء يستطيع تغييرها.', 'Put it into a `const` first, and ask about that. Nothing can change it.')),
    Q(B('أي واحدة تضيّق الأنواع في القائمة كلها؟', 'Which one narrows the type of the whole list?'), [
      '`names.filter(name => name !== null)`',
      '`names.map(name => name !== null)`',
      '`names.some(name => name !== null)`',
      '`names.forEach(name => name !== null)`'
    ], B('يصير النوع `string[]` بلا `null`. والثلاث الأخرى لا تعطيك القائمة نفسها.', 'The type becomes `string[]`, without the `null`. The other three do not give you the list itself.')),
    Q(B('ما أسوأ ما في `any`؟', 'What is the worst thing about `any`?'), [
      B('ينتشر إلى كل ما يخرج منه', 'it spreads to all that comes out of it'),
      B('يجعل البرنامج أبطأ', 'it makes the program slower'),
      B('لا يقبل `null` و`undefined`', 'it takes no `null` and no `undefined`'),
      B('يظهر في رسائل الزبائن', 'it shows up in messages to customers')
    ], B('حقل من `any` هو `any`. فكلمة واحدة في أول الملف تطفئ الفحص في نصفه.', 'A field of an `any` is an `any`. So one word at the top of a file turns off the check in half of it.')),
    Q(B('‏`catch (error)`: ما نوع `error` مع `strict`؟', '`catch (error)`: what type is `error` with `strict`?'), [
      '`unknown`',
      '`Error`',
      '`string`',
      '`never`'
    ], B('‏`throw` تقبل أي شيء، حتى نصاً. فاسأل: `error instanceof Error`.', '`throw` takes anything, even a text. So ask: `error instanceof Error`.')),
    Q(B('زميلك كتب `as Order` بعد `response.json()`. ماذا تسأل في المراجعة؟', 'Your colleague wrote `as Order` after `response.json()`. What do you ask in the review?'), [
      B('كيف تعرف أنه `Order`؟', 'how do you know that it is one?'),
      B('لماذا لم تكتبها قبلها؟', 'why is it not in front?'),
      B('هل جرّبتها مع `Order[]`؟', 'did you try it with an `Order[]`?'),
      B('هل `Order` حرفها كبير؟', 'has `Order` got a capital letter?')
    ], B('هي وعد، لا فحص. فإن لم يكن هناك جواب، فالمكان يحتاج إلى باب.', 'It is a promise, and no check. If there is no answer, this place needs a gate.')),
    Q(B('ما الفرق بين دالة تعيد `boolean` وأخرى تعيد `value is Order`؟', 'What is the difference between returning `boolean` and returning `value is Order`?'), [
      B('الثانية تضيّق النوع بعد السؤال', 'the second narrows the type after you ask'),
      B('الثانية تفحص كل الحقول وحدها', 'the second checks all fields by itself'),
      B('الأولى أبطأ وقت التشغيل', 'the first is slower at run time'),
      B('الثانية تحوّل القيمة إلى `Order`', 'the second turns the value into an `Order`')
    ], B('وقت التشغيل هما سواء: `true` أو `false`. الفرق فيما تعرفه TypeScript بعدها.', 'At run time they are the same: `true` or `false`. The difference is what TypeScript knows after it.')),
    Q(B('أين تفحص بيانات الـ API؟', 'Where do you check the data of an API?'), [
      B('مرة واحدة، عند دخولها', 'once, where they come in'),
      B('في كل دالة تستعملها', 'in each function that uses them'),
      B('قبل طباعتها فقط', 'only before you print them'),
      B('في ملف الأنواع `types.ts`', 'in the file `types.ts`')
    ], B('باب واحد يعيد نوعاً أكيداً. وبعده لا يسأل أحد مرة أخرى.', 'One gate returns a sure type. After it nobody asks again.')),
    Q(B('الـ API يعيد 60 حقلاً وأنت تستعمل ثلاثة. ماذا تصف؟', 'The API returns 60 fields, and you use three. What do you describe?'), [
      B('الثلاثة، وأفحصها', 'the three, and I check them'),
      B('الستين، فقد أحتاج إليها', 'all sixty, as I may need them'),
      B('لا شيء، وأستعمل `any`', 'nothing, and I use `any`'),
      B('الستين، بلا فحص', 'all sixty, without a check')
    ], B('وصف لا تستعمله لا يفحصه أحد، ويصير كذباً مع أول تغيير عندهم.', 'Nobody checks a description that you do not use, and their first change turns it into a lie.')),
    Q(B('ما نوع `City`؟\n\n```ts\n\nconst CITIES = ["Riyadh", "Jeddah"] as const;\ntype City = (typeof CITIES)[number];\n\n```', 'What is the type `City`?\n\n```ts\n\nconst CITIES = ["Riyadh", "Jeddah"] as const;\ntype City = (typeof CITIES)[number];\n\n```'), [
      '`"Riyadh" | "Jeddah"`',
      '`string`',
      '`readonly string[]`',
      '`0 | 1`'
    ], B('أي عنصر في هذه القائمة. وبلا `as const` يكون `string`.', 'Any item of this list. Without the `as const` it is `string`.')),
    Q(B('ماذا تفعل `satisfies` ولا تفعله علامة النوع `: Record<string, number>`؟', 'What does `satisfies` do that the annotation `: Record<string, number>` does not?'), [
      B('تتذكر المفاتيح بعينها', 'it remembers the exact keys'),
      B('تفحص أن القيم أرقام', 'it checks that the values are numbers'),
      B('تفحص وقت التشغيل أيضاً', 'it checks at run time as well'),
      B('تمنع تغيير الكائن لاحقاً', 'it stops later changes of the object')
    ], B('كلاهما يفحص القيم. لكن مع العلامة يُقبل `fees.Riyad` عند القراءة بلا رسالة.', 'Both check the values. But with the annotation, reading `fees.Riyad` is fine and gives no message.')),
    Q(B('‏`z.infer<typeof Order>` تعطيك:', 'What does `z.infer<typeof Order>` give you?'), [
      B('النوع، من وصف الفحص نفسه', 'the type, from the same description'),
      B('فحصاً لكل حقل وقت التشغيل', 'a check of each field at run time'),
      B('نسخة من الوصف بلا أخطاء', 'a copy of the description, without faults'),
      B('مثالاً عشوائياً من الطلب', 'a random example of an order')
    ], B('وصف واحد: تعمل به `safeParse` وقت التشغيل، وتقرأ منه TypeScript النوع.', 'One description: `safeParse` works with it at run time, and TypeScript reads the type from it.')),
    Q(B('جواب خدمة لا تملكها. ‏`z.object` أم `z.strictObject`؟', 'The answer of a service that is not yours. `z.object` or `z.strictObject`?'), [
      B('‏`z.object`، فسيضيفون حقولاً', '`z.object`, as they will add fields'),
      B('‏`z.strictObject`، فهي أدق', '`z.strictObject`, as it is more exact'),
      B('الاثنان معاً، واحد بعد الآخر', 'both of them, one after the other'),
      B('لا هذا ولا ذاك، فهي موثوقة', 'neither, as we can trust them')
    ], B('حقل جديد عندهم يجب ألا يوقف برنامجك. والصارم لما يرسله الناس إليك.', 'A new field on their side must not stop your program. The strict one is for what people send to you.')),
    Q(B('‏`noUncheckedIndexedAccess` يعمل. ما نوع `list[0]` في `string[]`؟', '`noUncheckedIndexedAccess` is on. What is the type of `list[0]` in a `string[]`?'), [
      '`string | undefined`',
      '`string`',
      '`string | null`',
      '`string | string[]`'
    ], B('قد تكون القائمة فارغة. والحلقة `for … of` لا تحتاج إلى سؤال.', 'The list may be empty. A `for … of` loop needs no question.')),
    Q(B('تنقل مشروعاً قديماً، ووجدت خطأ حقيقياً في الحساب. ماذا تفعل؟', 'You move an old project, and find a real mistake in a calculation. What do you do?'), [
      B('أكتبه، وأصلحه في التزام وحده', 'I note it, and repair it in its own commit'),
      B('أصلحه الآن مع نقل الملف', 'I repair it now, as I move the file'),
      B('أتركه، فالنقل لا يخصه', 'I leave it, as it is not about moving'),
      B('أوقف النقل وأعيد المشروع', 'I stop moving, and put the project back')
    ], B('نقل بلا تغيير، ثم إصلاح. فإن انكسر شيء عرفت أيهما السبب.', 'First a move without changes, and then a repair. If something breaks, you know which one it was.')),
    Q(B('كود يجب أن يبقى `.js`. كيف تفحصه TypeScript؟', 'Code has to stay a `.js` file. How does TypeScript check it?'), [
      B('‏`// @ts-check` وأنواع في التعليقات', 'with `// @ts-check` and types in comments'),
      B('لا تستطيع، فهي تفحص `.ts` فقط', 'it cannot, as it only checks `.ts`'),
      B('بملف `.ts` فيه الكود نفسه مرة ثانية', 'with the same code once more in a `.ts`'),
      B('بتشغيله في Node مع خيار خاص', 'by running it in Node.js with an option')
    ], B('‏`@param {number} price` وأخواتها. والملف يعمل في كل مكان كما كان.', 'With `@param {number} price` and the like. And the file runs everywhere, as before.')),
    Q(B('ماذا في ملف `.d.ts`؟', 'What is in a `.d.ts` file?'), [
      B('أنواع فقط، بلا كود يعمل', 'only types, and no code that runs'),
      B('الكود بعد حذف الأنواع', 'the code after the types are removed'),
      B('نتائج آخر فحص بـ`tsc`', 'the results of the last run of `tsc`'),
      B('إعدادات المحرر للمشروع', 'the settings of the editor')
    ], B('وعد عما في مكتبة JavaScript. لا أحد يقارنه بالكود، فجرّب الدالة أولاً.', 'A promise about what is in a JavaScript library. Nobody compares it with the code, so try the function first.')),
    Q(B('أي انتظار منسي تجده TypeScript وحدها؟', 'Which forgotten `await` does TypeScript find by itself?'), [
      '`if (isPaid(id)) …`',
      '`save(order);`',
      '`ids.forEach(async id => save(id));`',
      '`send(mail).then(log);`'
    ], B('استُعمل الوعد في مكان شرط، وهو صحيح دائماً. وللباقي قاعدة `no-floating-promises`.', 'The promise is used as a condition, and is always true. For the others there is the rule `no-floating-promises`.')),
    Q(B('‏`process.env.PORT`: أي نوع يأتيك؟', '`process.env.PORT`: which type do you get?'), [
      '`string | undefined`',
      '`number | undefined`',
      '`number`',
      '`any`'
    ], B('كل متغير بيئة نص، أو غير موجود. فحوّله وافحصه مرة عند بداية البرنامج.', 'Each environment variable is a text, or not there. Turn it into what you need, and check it once at the start.')),
    Q(B('الفحص أخضر، والرسوم المحسوبة 20٪ بدل 2٪. لماذا سكتت TypeScript؟', 'The check is green, and the fee is 20% in place of 2%. Why was TypeScript silent?'), [
      B('‏0.2 و0.02 كلاهما رقم', '0.2 and 0.02 are both numbers'),
      B('لأن `strict` لم تُكتب', 'because `strict` was not written'),
      B('لأن الدالة بلا نوع عائد', 'because the function has no return type'),
      B('لأن الخطأ في ملف `.ts` آخر', 'because it is in another `.ts` file')
    ], B('الأنواع تعرف الشكل لا المعنى. اختبار من سطر واحد كان سيجده.', 'Types know the shape, and not the meaning. A test of one line would have found it.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Line = { price: number; bags?: number };\nconst lines: Line[] = [{ price: 92, bags: 2 }, { price: 100 }];\nconsole.log(lines.reduce((sum, { price, bags = 1 }) => sum + price * bags, 0));\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Line = { price: number; bags?: number };\nconst lines: Line[] = [{ price: 92, bags: 2 }, { price: 100 }];\nconsole.log(lines.reduce((sum, { price, bags = 1 }) => sum + price * bags, 0));\n\n```'), ['284'], B('‏92 مرتين، ثم 100 مرة واحدة لأن `bags` غائبة وقيمتها البديلة 1.', '92 two times, and then 100 once, as `bags` is missing and falls back to 1.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Entry = { kind: "in"; amount: number } | { kind: "out"; amount: number };\nconst entries: Entry[] = [{ kind: "in", amount: 184 }, { kind: "out", amount: 40 }, { kind: "in", amount: 6 }];\nconsole.log(entries.reduce((sum, entry) => sum + (entry.kind === "in" ? entry.amount : -entry.amount), 0));\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Entry = { kind: "in"; amount: number } | { kind: "out"; amount: number };\nconst entries: Entry[] = [{ kind: "in", amount: 184 }, { kind: "out", amount: 40 }, { kind: "in", amount: 6 }];\nconsole.log(entries.reduce((sum, entry) => sum + (entry.kind === "in" ? entry.amount : -entry.amount), 0));\n\n```'), ['150'], B('‏184 ناقص 40، زائد 6. والشكلان يشتركان في `amount`، فلا سؤال قبل قراءتها.', '184 minus 40, plus 6. Both shapes have an `amount`, so it can be read without a question.'), {}),
    T(B('هكذا عدّ البرنامج القديم الأكياس. ماذا يطبع؟ (سطر واحد)\n\n```js\n\nlet bags = 0;\nfor (const item of [{ bags: "2" }, { bags: 1 }]) bags += item.bags;\nconsole.log(bags, bags >= 10);\n\n```', 'This is how the old program counted the bags. What does it print? (one line)\n\n```js\n\nlet bags = 0;\nfor (const item of [{ bags: "2" }, { bags: 1 }]) bags += item.bags;\nconsole.log(bags, bags >= 10);\n\n```'), ['021 true'], B('‏`0 + "2"` نص، ثم أُضيف 1 في آخره. والمقارنة تحوّله إلى 21، فأخذ ثلاثة أكياس خصم الجملة.', '`0 + "2"` is text, and then a 1 was put at its end. The comparison turns it into 21, and so three bags got the discount for large orders.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nconst percent = (bags: number, discount?: number) => discount ?? (bags >= 10 ? 10 : 0);\nconsole.log(percent(12), percent(12, 0), percent(2, 5));\n\n```', 'What does this code print? (one line)\n\n```ts\n\nconst percent = (bags: number, discount?: number) => discount ?? (bags >= 10 ? 10 : 0);\nconsole.log(percent(12), percent(12, 0), percent(2, 5));\n\n```'), ['10 0 5'], B('‏`??` تترك الصفر كما هو. ولو كانت `||` لكان الثاني 10.', '`??` leaves the zero as it is. With `||` the second one would be 10.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nconst isText = (value: unknown): value is string => typeof value === "string" && value !== "";\nconst row: unknown[] = ["Reem", "", 7, null, "Riyadh"];\nconsole.log(row.filter(isText).join("-"));\n\n```', 'What does this code print? (one line)\n\n```ts\n\nconst isText = (value: unknown): value is string => typeof value === "string" && value !== "";\nconst row: unknown[] = ["Reem", "", 7, null, "Riyadh"];\nconsole.log(row.filter(isText).join("-"));\n\n```'), ['Reem-Riyadh'], B('النص الفارغ والرقم و`null` لا تمر من الحارس. ونوع النتيجة `string[]`.', 'The empty text, the number and the `null` do not get past the guard. And the type of the result is `string[]`.'), {}),
    T(B('اكتب الأمر الذي يثبّت TypeScript كأداة عمل في المشروع.', 'Write the command that installs TypeScript as a tool for work in the project.'), ['npm install -D typescript', 'npm i -D typescript', 'npm install --save-dev typescript', 'npm i --save-dev typescript', 'npm install typescript -D', 'npm i typescript -D', 'npm install typescript --save-dev', 'npm i typescript --save-dev', 'npm add -D typescript'], B('‏`-D` لأن من يشغّل البرنامج لا يحتاجها. ‏Node يحذف الأنواع بنفسه.', 'With `-D`, as whoever runs the program does not need it. Node.js takes the types away by itself.'), {}),
    T(B('اكتب نوع دالة تأخذ `Order` وتعيد رقماً. اسم الوسيط `order`.', 'Write the type of a function that takes an `Order` and returns a number. Call the parameter `order`.'), ['(order: Order) => number'], B('السهم هنا جزء من النوع. ومثلها `total` في المشروع.', 'The arrow is a part of the type here. `total` in the project is one of these.'), { sp: 0 }),
    T(B('أي كلمة قبل نوع المصفوفة تمنع `push` و`sort`؟', 'Which word in front of the type of an array prevents `push` and `sort`?'), ['readonly'], B('‏`readonly Order[]`. من يقرأ الدالة يعرف أنها لن تغيّر قائمته.', '`readonly Order[]`. Whoever reads the function knows that it will not change their list.'), {}),
    O(B('رتّب طريق طلب من الملف إلى التقرير.', 'Put the way of an order, from the file to the report, in order.'), [
      B('‏`readFile` تعيد نصاً', '`readFile` returns a text'),
      B('‏`JSON.parse` تعيد قيمة نعدّها `unknown`', '`JSON.parse` returns what we take as `unknown`'),
      B('الباب يعيد `Order` أو مكان الخطأ', 'the gate returns an `Order`, or the place of the fault'),
      B('‏`total` و`fee` تحسبان', '`total` and `fee` work out the numbers'),
      B('‏`report` تكتب الأسطر', '`report` writes the lines')
    ], B('بعد الباب لا يسأل أحد عن الأنواع. فـ`price.ts` كله حساب.', 'After the gate nobody asks about types. So `price.ts` is nothing but arithmetic.')),
    O(B('طلب فيه أخطاء. رتّب ما يحدث لرسالة `Fault` من الداخل إلى الخارج.', 'An order has a fault. Put what happens to the message of a `Fault`, from the inside to the outside, in order.'), [
      B('السؤال الصغير يجد نصاً مكان رقم', 'the small question finds a text in place of a number'),
      B('يرمي `Fault` ومعه `items[0].bags`', 'it throws a `Fault` with `items[0].bags`'),
      B('‏`readOrders` تلتقطه وتضيف `orders[1].`', '`readOrders` catches it, and adds `orders[1].`'),
      B('تكمل مع الطلب التالي', 'it goes on with the next order'),
      B('يظهر المكان في آخر التقرير', 'the place is at the end of the report')
    ], B('كل مستوى يضيف ما يعرفه. فترى هدى مكان الخطأ، ولا يتوقف اليوم كله.', 'Each level adds what it knows. So Huda sees where the fault is, and the day does not stop.')),
    O(B('رتّب من الأضعف إلى الأقوى في حماية `Order` من بيانات خطأ.', 'Put these in order, from the weakest to the strongest protection of an `Order` against wrong data.'), [
      B('‏`const order: any = JSON.parse(text)`', '`const order: any = JSON.parse(text)`'),
      B('‏`const order = JSON.parse(text) as Order`', '`const order = JSON.parse(text) as Order`'),
      B('حارس يسأل عن `id` وحده', 'a guard that asks only about the `id`'),
      B('باب يسأل عن كل حقل في النوع', 'a gate that asks about each field of the type')
    ], B('الأول لا يفحص حتى ما بعده. والثاني يفحص ما بعده فقط. والثالث يكذب في باقي الحقول. والرابع وحده أكيد.', 'The first does not even check what comes after it. The second only checks that. The third is wrong about the other fields. Only the fourth is sure.'))
  ]
};
