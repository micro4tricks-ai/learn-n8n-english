// JavaScript week 8, day 6 — review, project of the second month (a program that somebody left, nine reports in people's words, a repair and a case for each), test bank for the week and the month.
// Checked 2027-01-02: check.mjs gives 24 of 24 with the solution on Node 24, 9 of 24 with the program as it was given, and fewer than 24 with each of fourteen single mistakes that were put in on purpose.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر: البرنامج الموروث', 'Project of the month: the program that somebody left'),
  goal: B('تستلم برنامجاً كتبه غيرك، وتسعة بلاغات بكلام الناس، فتصطاد كل خطأ وتصلح سببه وتترك حالة تحرسه. ثم تختبر الأسبوع والشهر كله.',
        'Take over a program that somebody else wrote, with nine reports in people\'s own words, hunt each mistake, repair its reason, and leave a case that guards it. Then test the week and the whole month.'),
  review: [
    B('اقرأ السطر الأول من الخطأ، ثم أول سطر في الأثر يحمل اسم ملفك. والصمت خطأ أيضاً: `NaN` و`undefined`.', 'Read the first line of an error, and then the first line of the trace that has the name of your file. Silence is a mistake too: `NaN` and `undefined`.'),
    B('أمسك ما تعرف ماذا تفعل به فقط. والباقي ارمِه مع `cause`. ولا `catch` فارغة أبداً.', 'Catch only what you know how to handle. Throw the rest, with a `cause`. And never an empty `catch`.'),
    B('أظهر الخطأ كل مرة، وصغّره، وخمّن واسأل، ثم أصلح شيئاً واحداً.', 'Make the mistake show each time, make it small, guess and ask, and then repair one thing.'),
    B('المنقّح لترى كل شيء في لحظة واحدة، والطباعة لترى كل المرات معاً.', 'The debugger shows everything at one moment, and printing shows all the times together.'),
    B('افحص عند الباب. النتيجة في stdout، والكلام في stderr، والفشل برمز 1.', 'Check at the door. The result goes to stdout, the talk to stderr, and a failure leaves the code 1.'),
    B('القيمة البديلة صحيحة أو كذبة. ما لا تعرفه قل إنك لا تعرفه.', 'A default is true, or it is a lie. When you do not know, say that you do not know.')
  ],
  project: B('**المشروع: البرنامج الموروث.** ترك أحد الموظفين المتجر، وترك معه برنامجاً يقول كل صباح ما على الرف وما يجب أن يُطلب. يعمل… تقريباً. وهدى جمعت لك تسعة بلاغات. هذا أكثر ما ستفعله في أي عمل: ليس كوداً جديداً، بل إصلاح كود كتبه غيرك.\n\n**عندك في الأسفل:** `stock-old.mjs` (البرنامج كما هو)، و`morning.mjs` (يقرأ ويطبع)، و`products.txt` و`moves.txt`، والفاحص.\n\n**سطر المنتج:** الرمز، والاسم، وما كان على الرف، والحد الأدنى، وعدد الأكياس في الكرتون. **وسطر الحركة:** اليوم، والرمز، والعدد، والنوع: `in` دخل، و`out` بيع، و`waste` تلف، و`count` جرد: هذا هو العدد الآن، مهما كنا نظن.\n\n**البلاغات كما وصلت:**\n\n| # | من | ماذا قال |\n|---|---|---|\n| 1 | هدى | ملف الحركات لم يكن موجوداً يوم الجمعة، والتقرير جاء كأن شيئاً لم يحدث. وn8n قال «نجح». |\n| 2 | سامي | كتبت `yg` بدل `YG` في سطر، ومنذ ذلك لا تقرير، فقط كلام أحمر. |\n| 3 | عمر | الملف من جهازي (ويندوز) لا يُحسب منه إلا آخر سطر. |\n| 4 | نور | عددنا الأكواب: لا يوجد شيء. كتبت `count` صفر، والتقرير يقول 14. |\n| 5 | هدى | على الرف 12 من House blend، وتحتها مباشرة يطلب 5 كراتين، كأن الرف تحت الصفر. |\n| 6 | سارة | القاعدة: عند الحد الأدنى **أو تحته** نطلب. ‏Decaf عند 10 والحد 10، وليس في القائمة. |\n| 7 | عمر | نطلب حتى نصل إلى **ضعف** الحد الأدنى على الأقل. من 12 والحد 20 قال كرتونين، فصار 36 لا 40. |\n| 8 | هدى | «الأكثر مبيعاً» دائماً بترتيب ملف المنتجات. |\n| 9 | نور | علبة الهدايا: `Infinity days left`. |\n\n**وهناك خطأ عاشر لم يلاحظه أحد.** القاعدة التي تكشفه: كل سطر في الملف إما حركة وإما مشكلة. لا يختفي سطر بصمت.\n\n**طريقة العمل:**\n\n1. انسخ `stock-old.mjs` إلى `stock.mjs`. أصلح النسخة، **ولا تلمس القديم**.\n2. ابدأ بالبلاغ 1، في `morning.mjs`. ما دام البرنامج يبتلع أخطاءه فأنت تصطاد في الظلام.\n3. لكل بلاغ: أظهره بسطر واحد، ثم اكتب **حالة** في `cases.mjs`، ثم أصلح، ثم شغّل كل الحالات.\n4. إصلاح واحد في كل مرة، ثم حفظ في git برسالة تذكر رقم البلاغ.\n\n**الملف `cases.mjs`** يصدّر قائمة: اسم، ودالة تأخذ البرنامج `lib`، والجواب المنتظر.\n\n```js\nexport const cases = [\n  ["6 Sara: exactly at the minimum",\n    lib => lib.toOrder(lib.readProducts("HB,House blend,40,20,12"), new Map([["HB", 20]])).length, 1],\n];\n```\n\nالفاحص يشغّل كل حالة على **البرنامجين**: يجب أن تفشل على القديم وتنجح على الجديد. الحالة التي تنجح على القديم لا تثبت شيئاً. والمطلوب تسع حالات: واحدة لكل بلاغ من 2 إلى 9، وواحدة للخطأ العاشر.\n\n**كلمات المشكلات بالضبط:** `line 12: no product yg`، و`line 11: no kind sold`، و`line 3: the amount is "two"` كما هي الآن. سبب واحد لكل سطر، بهذا الترتيب: المنتج، ثم العدد، ثم النوع. ومن لم يُبع منه شيء: `daysLeft` تعيد `null`، والتقرير يكتب `no sales`.\n\n**وفي النهاية** `node morning.mjs products.txt moves.txt` يعطي:\n\n```text\nOn the shelf\n  House blend   12   1 days left\n  Yirgacheffe   14   4 days left\n  Decaf         10   no sales\n  Cups           0   0 days left\n  Gift box       9   no sales\nTo order\n  House blend  3 x pack = 36\n  Decaf        2 x pack = 12\n  Cups         1 x pack = 24\nMost sold: House blend 28, Cups 16, Yirgacheffe 9\nmoves.txt, line 11: no kind sold\nmoves.txt, line 12: no product yg\n```\n\nآخر سطرين في مخرج الأخطاء. وإذا لم يوجد الملف: لا شيء في المخرج العادي، وجملة واحدة `Stopped: …`، والرمز 1.\n\nالفاحص يبدأ معك من 9 من 24 بعد النسخ ومع `cases` فارغة. لا تنظر إلى الحل قبل 20.',
        '**The project: the program that somebody left.** One of the staff left the shop, and left a program that says each morning what is on the shelf and what to order. It works… nearly. And Huda has collected nine reports for you. This is what you will do most in any job: not new code, but the repair of code that somebody else wrote.\n\n**You have, below:** `stock-old.mjs` (the program as it is), `morning.mjs` (it reads and prints), `products.txt` and `moves.txt`, and the checker.\n\n**A line of a product:** the code, the name, what was on the shelf, the minimum, and how many bags are in a pack. **A line of a move:** the day, the code, the amount and the kind: `in` came in, `out` was sold, `waste` was spoiled, and `count` was counted by hand: this is the number now, whatever we believed.\n\n**The reports, as they came:**\n\n| # | Who | What they said |\n|---|---|---|\n| 1 | Huda | The file of moves was not there on Friday, and the report came as if nothing had happened. And n8n said “it worked”. |\n| 2 | Sami | I typed `yg` and not `YG` in one line, and since then there is no report, only red text. |\n| 3 | Omar | In the file from my computer (Windows) only the last line counts. |\n| 4 | Noor | We counted the cups, and there are none. I wrote a `count` of zero, and the report says 14. |\n| 5 | Huda | There are 12 of House blend on the shelf, and right below it orders 5 packs, as if the shelf was below zero. |\n| 6 | Sara | The rule is that we order at the minimum **or below it**. Decaf is at 10 and the minimum is 10, and it is not in the list. |\n| 7 | Omar | We order up to at least the **double** of the minimum. From 12, with a minimum of 20, it said two packs, and that made 36 and not 40. |\n| 8 | Huda | “Most sold” is always in the order of the file of products. |\n| 9 | Noor | The gift box has `Infinity days left`. |\n\n**And there is a tenth mistake that nobody has noticed.** The rule that finds it: each line of the file is a move or a problem. No line disappears in silence.\n\n**How to work:**\n\n1. Copy `stock-old.mjs` to `stock.mjs`. Repair the copy, and **do not touch the old one**.\n2. Begin with report 1, in `morning.mjs`. As long as the program swallows its errors, you are hunting in the dark.\n3. For each report: show it with one line, then write a **case** in `cases.mjs`, then repair, and then run all the cases.\n4. One repair at a time, and then a commit in git, with the number of the report in its message.\n\n**The file `cases.mjs`** exports a list: a name, a function that takes the program `lib`, and the expected answer.\n\n```js\nexport const cases = [\n  ["6 Sara: exactly at the minimum",\n    lib => lib.toOrder(lib.readProducts("HB,House blend,40,20,12"), new Map([["HB", 20]])).length, 1],\n];\n```\n\nThe checker runs each case on **both programs**: it has to fail on the old one and pass on the new one. A case that passes on the old one proves nothing. Nine cases are wanted: one for each report from 2 to 9, and one for the tenth mistake.\n\n**The words of the problems, exactly:** `line 12: no product yg`, `line 11: no kind sold`, and `line 3: the amount is "two"` as it is now. One reason for each line, in this order: the product, then the amount, then the kind. And when none of a product was sold, `daysLeft` gives `null`, and the report says `no sales`.\n\n**In the end** `node morning.mjs products.txt moves.txt` gives:\n\n```text\nOn the shelf\n  House blend   12   1 days left\n  Yirgacheffe   14   4 days left\n  Decaf         10   no sales\n  Cups           0   0 days left\n  Gift box       9   no sales\nTo order\n  House blend  3 x pack = 36\n  Decaf        2 x pack = 12\n  Cups         1 x pack = 24\nMost sold: House blend 28, Cups 16, Yirgacheffe 9\nmoves.txt, line 11: no kind sold\nmoves.txt, line 12: no product yg\n```\n\nThe last two lines are in the output for errors. And when a file is not there: nothing in the normal output, one sentence `Stopped: …`, and the code 1.\n\nWith the copy made, and an empty `cases`, the checker starts at 9 of 24. Do not look at the solution before 20.'),
  data: `// ----- stock-old.mjs -----
// stock-old.mjs    the program as you got it. Copy it to stock.mjs, repair the copy, and never change this one.

export function readProducts(text) {
  const products = new Map();
  for (const line of text.trim().split("\\n")) {
    const [sku, name, start, min, pack] = line.split(",");
    products.set(sku, { sku, name, start: Number(start), min: Number(min), pack: Number(pack) });
  }
  return products;
}

export function readMoves(text, products) {
  const moves = [], problems = [];
  text.trim().split("\\n").forEach((line, i) => {
    const [day, sku, amount, kind] = line.split(",");
    if (Number.isInteger(Number(amount))) moves.push({ day, sku, amount: Number(amount), kind });
    else problems.push(\`line \${i + 1}: the amount is "\${amount}"\`);
  });
  return { moves, problems };
}

export function stockNow(products, moves) {
  for (const move of moves) {
    const product = products.get(move.sku);
    if (move.kind === "in") product.start += move.amount;
    if (move.kind === "out" || move.kind === "waste") product.start -= move.amount;
    if (move.kind === "count" && move.amount) product.start = move.amount;
  }
  return new Map([...products.values()].map(product => [product.sku, product.start]));
}

export function toOrder(products, stock) {
  const list = [];
  for (const { sku, name, min, pack } of products.values()) {
    if (stock.get(sku) < min) {
      const packs = Math.round((min * 2 - stock.get(sku)) / pack);
      list.push({ name, packs, bags: packs * pack });
    }
  }
  return list;
}

export function soldOf(moves, sku) {
  return moves.filter(move => move.sku === sku && move.kind === "out").reduce((sum, move) => sum + move.amount, 0);
}

export function topSold(products, moves, n) {
  return [...products.values()]
    .map(product => ({ name: product.name, sold: soldOf(moves, product.sku) }))
    .sort((a, b) => b.sold > a.sold)
    .slice(0, n);
}

export function daysLeft(stock, moves, sku) {
  const days = new Set(moves.map(move => move.day)).size;
  return Math.floor(stock.get(sku) / (soldOf(moves, sku) / days));
}

// ----- morning.mjs -----
// morning.mjs    the report of the morning.   node morning.mjs products.txt moves.txt
import { readFileSync } from "node:fs";
import { readProducts, readMoves, stockNow, toOrder, topSold, daysLeft } from "./stock.mjs";

const [, , productFile = "products.txt", moveFile = "moves.txt"] = process.argv;
let products = new Map(), moves = [], problems = [];
try {
  products = readProducts(readFileSync(productFile, "utf8"));
  const answer = readMoves(readFileSync(moveFile, "utf8"), products);
  moves = answer.moves;
  problems = answer.problems;
} catch {}

const stock = stockNow(products, moves);
console.log("On the shelf");
for (const { sku, name } of products.values()) {
  const days = daysLeft(stock, moves, sku);
  console.log(\`  \${name.padEnd(12)} \${String(stock.get(sku)).padStart(3)}   \${days} days left\`);
}
console.log("To order");
for (const { name, packs, bags } of toOrder(products, stockNow(products, moves))) {
  console.log(\`  \${name.padEnd(12)} \${packs} x pack = \${bags}\`);
}
console.log("Most sold: " + topSold(products, moves, 3).map(row => \`\${row.name} \${row.sold}\`).join(", "));
for (const problem of problems) console.error(\`\${moveFile}, \${problem}\`);

// ----- products.txt -----
HB,House blend,40,20,12
YG,Yirgacheffe,18,8,6
DEC,Decaf,10,10,6
CUP,Cups,30,12,24
GIFT,Gift box,9,3,5

// ----- moves.txt -----
2026-12-29,HB,9,out
2026-12-29,CUP,10,out
2026-12-29,YG,4,out
2026-12-30,HB,12,out
2026-12-30,CUP,6,out
2026-12-30,YG,6,in
2026-12-31,HB,7,out
2026-12-31,YG,1,waste
2026-12-31,YG,5,out
2026-12-31,CUP,0,count
2026-12-31,GIFT,2,sold
2026-12-31,yg,2,out

// ----- check.mjs -----
// check.mjs    tries your stock.mjs, your morning.mjs and your cases.mjs.   node check.mjs
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inspect, isDeepStrictEqual } from "node:util";

const load = async file => { try { return await import(file); } catch (error) { console.error(\`\${file}: \${error.message}\`); process.exit(1); } };
const mine = await load("./stock.mjs"), old = await load("./stock-old.mjs"), { cases: own = [] } = await load("./cases.mjs");

const P = "HB,House blend,40,20,12\\nYG,Yirgacheffe,18,8,6\\nCUP,Cups,30,12,24\\nGIFT,Gift box,9,3,5\\n";
const all = () => mine.readProducts(P);
const move = (sku, amount, kind, day = "2026-12-31") => ({ day, sku, amount, kind });
const read = text => mine.readMoves(text, all());
const stockOf = (sku, moves) => mine.stockNow(all(), moves).get(sku);
const order = (sku, now) => mine.toOrder(new Map([[sku, all().get(sku)]]), new Map([[sku, now]]));

const cases = [
  ["readProducts: names, and numbers that are numbers", () => all().get("CUP"), { sku: "CUP", name: "Cups", start: 30, min: 12, pack: 24 }],
  ["readProducts: a file from Windows", () => mine.readProducts("YG,Yirgacheffe,18,8,6\\r\\nHB,House blend,40,20,12\\r\\n").size, 2],
  ["readMoves: a good line", () => read("2026-12-31,HB,7,out\\n"), { moves: [move("HB", 7, "out")], problems: [] }],
  ["readMoves: a file from Windows", () => read("2026-12-30,HB,7,out\\r\\n2026-12-31,YG,1,waste\\r\\n").moves.map(m => m.kind), ["out", "waste"]],
  ["readMoves: an unknown product is refused, and the rest goes on", () => { const r = read("2026-12-31,yg,2,out\\n2026-12-31,HB,7,out"); return [r.moves.length, r.problems]; }, [1, ["line 1: no product yg"]]],
  ["readMoves: an unknown kind is refused", () => read("2026-12-31,HB,7,out\\n2026-12-31,GIFT,2,sold").problems, ["line 2: no kind sold"]],
  ["readMoves: an amount that is no whole number", () => read("2026-12-31,HB,two,out").problems, ['line 1: the amount is "two"']],
  ["readMoves: each line is a move or a problem", () => { const r = read("2026-12-31,HB,1,out\\n2026-12-31,XX,1,out\\n2026-12-31,HB,x,in\\n2026-12-31,HB,1,lost\\n2026-12-31,CUP,0,count"); return r.moves.length + r.problems.length; }, 5],
  ["stockNow: in, out and waste", () => stockOf("HB", [move("HB", 10, "out"), move("HB", 5, "in"), move("HB", 1, "waste")]), 34],
  ["stockNow: a count replaces what we believed", () => stockOf("CUP", [move("CUP", 4, "out"), move("CUP", 20, "count"), move("CUP", 1, "out")]), 19],
  ["stockNow: a count of zero", () => stockOf("CUP", [move("CUP", 0, "count")]), 0],
  ["stockNow: asked twice, the same answer", () => { const p = all(), m = [move("HB", 10, "out")]; mine.stockNow(p, m); return [mine.stockNow(p, m).get("HB"), p.get("HB").start]; }, [30, 40]],
  ["toOrder: above the minimum there is no order", () => order("HB", 21), []],
  ["toOrder: exactly at the minimum there is one", () => order("YG", 8), [{ name: "Yirgacheffe", packs: 2, bags: 12 }]],
  ["toOrder: never less than the double of the minimum", () => [order("HB", 12)[0]?.packs, order("HB", 16)[0]?.packs, order("CUP", 0)[0]?.packs], [3, 2, 1]],
  ["topSold: the highest first", () => mine.topSold(all(), [move("HB", 2, "out"), move("YG", 9, "out"), move("CUP", 12, "out")], 3), [{ name: "Cups", sold: 12 }, { name: "Yirgacheffe", sold: 9 }, { name: "House blend", sold: 2 }]],
  ["topSold: what came in or was wasted is not sold", () => mine.topSold(all(), [move("HB", 50, "in"), move("HB", 50, "waste"), move("YG", 1, "out")], 1), [{ name: "Yirgacheffe", sold: 1 }]],
  ["daysLeft: whole days, from the average of a day", () => mine.daysLeft(new Map([["HB", 12]]), [move("HB", 9, "out", "2026-12-29"), move("HB", 12, "out", "2026-12-30"), move("HB", 7, "out")], "HB"), 1],
  ["daysLeft: null when nothing was sold", () => mine.daysLeft(new Map([["GIFT", 9]]), [move("HB", 1, "out")], "GIFT"), null],
];

const dir = mkdtempSync(join(tmpdir(), "stock-"));
const file = (name, text) => { const path = join(dir, name); writeFileSync(path, text); return path; };
const morning = (...args) => { const r = spawnSync(process.execPath, ["morning.mjs", ...args], { encoding: "utf8" }); return { code: r.status, out: r.stdout, err: r.stderr }; };
const products = file("p.txt", "HB,House blend,40,20,12\\nCUP,Cups,30,12,24\\nGIFT,Gift box,9,3,5\\n");
const moves = file("m.txt", "2026-12-30,HB,10,out\\n2026-12-30,CUP,14,out\\n2026-12-31,hb,3,out\\n2026-12-31,HB,11,out\\n");
cases.push(
  ["morning.mjs: the report, exactly", () => morning(products, moves).out, "On the shelf\\n  House blend   19   1 days left\\n  Cups          16   2 days left\\n  Gift box       9   no sales\\nTo order\\n  House blend  2 x pack = 24\\nMost sold: House blend 21, Cups 14, Gift box 0\\n"],
  ["morning.mjs: a refused line is named on the screen, and the code is 0", () => { const r = morning(products, moves); return [r.err.includes("line 3: no product hb"), r.code]; }, [true, 0]],
  ["morning.mjs: no file of moves, so no report and the code 1", () => { const r = morning(products, join(dir, "none.txt")); return [r.out, r.err.includes("none.txt"), r.code]; }, ["", true, 1]],
  ["cases.mjs: at least 9 cases, and all are right on your stock.mjs", () => own.length >= 9 && own.every(([, run, want]) => isDeepStrictEqual(run(mine), want)), true],
  ["cases.mjs: at least 9 of them are wrong on stock-old.mjs", () => own.filter(([, run, want]) => { try { return !isDeepStrictEqual(run(old), want); } catch { return true; } }).length >= 9, true],
);

const show = value => inspect(value, { depth: 5, breakLength: Infinity });
let right = 0;
for (const [name, run, want] of cases) {
  let got, fell = "";
  try { got = run(); } catch (error) { fell = \`\${error.name}: \${error.message}\`; }
  if (!fell && isDeepStrictEqual(got, want)) { right += 1; continue; }
  console.log(\`x \${name}\\n    wanted \${show(want)}\\n    got    \${fell || show(got)}\`);
}
rmSync(dir, { recursive: true, force: true });
console.log(\`\${right} of \${cases.length}\`);
process.exitCode = right === cases.length ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`.', '`node check.mjs` says `24 of 24`.'),
    B('‏`stock-old.mjs` لم يتغير فيه حرف.', 'Not one letter of `stock-old.mjs` has changed.'),
    B('في git حفظ لكل إصلاح، ورقم البلاغ في رسالته.', 'Git has a commit for each repair, with the number of the report in its message.'),
    B('غيّرت اسم `moves.txt`، فوقف البرنامج بجملة واضحة ورمز 1.', 'You renamed `moves.txt`, and the program stopped with a clear sentence and the code 1.'),
    B('حفظت النتيجة بـ`>` في ملف، ولم تدخل إليه سطور المشكلات.', 'You saved the result in a file with `>`, and the lines of the problems did not get into it.'),
    B('كتبت لهدى ثلاث جمل: ما الذي كان خاطئاً، وما الذي تغيّر، وأي أرقام قديمة لا تثق بها.', 'You wrote three sentences for Huda: what was wrong, what has changed, and which old numbers should not be trusted.')
  ],
  solution: B('**البلاغ 1، الابتلاع:** ‏`catch {}` حوّلت «لا ملف» إلى «لا حركات». الإصلاح ليس `if` جديدة، بل نقل الإمساك إلى أعلى البرنامج: دالة `main`، وحولها `try` واحدة تكتب جملة وتضع الرمز 1. ولأن القراءة تسبق أول طباعة، لا يخرج نصف تقرير.\n\n**2 والعاشر، الباب:** رمز لا نعرفه، أو نوع لا نعرفه، يُرفض عند القراءة باسم سطره. لم نحوّل `yg` إلى `YG`: هذا قرار هدى، لا قرار البرنامج. والنوع `sold` كان يمر بصمت، وهو أخطر من الأحمر الذي رآه سامي.\n\n**3، ويندوز:** السطر هناك ينتهي بعلامتين، `\\r\\n`. بعد القص على `\\n` تبقى `\\r` ملتصقة بآخر خانة، فيصير النوع `"out\\r"`. على الشاشة لا تراها! ‏`JSON.stringify(kind)` تكشفها. ونجا السطر الأخير وحده، لأن `text.trim()` نظّفته.\n\n**4، الصفر:** ‏`move.kind === "count" && move.amount`. الصفر «لا» في الشرط. من الأسبوع الثاني، وما زال يصطاد المحترفين.\n\n**5، التغيير في المكان:** ‏`stockNow` كانت تكتب في المنتجات نفسها، فالنداء الثاني يطرح مرة ثانية. الإصلاح `Map` جديدة في كل نداء. وفي `morning.mjs` نداء واحد يكفي، لكن إصلاحه وحده يخفي العرض ويترك السبب.\n\n**6 و7، الحدود:** ‏`<=` بدل `<`، و`Math.ceil` بدل `Math.round`. لا يُشترى نصف كرتون، و«على الأقل» تعني إلى أعلى.\n\n**8، الترتيب:** ‏`b.sold > a.sold` تعطي نعم أو لا، والترتيب يحتاج إلى رقم: سالب أو صفر أو موجب. لا خطأ ولا تحذير، فقط قائمة لا تتحرك.\n\n**9، القسمة على صفر:** «كم يوماً يبقى؟» لا جواب له إن لم يُبع شيء. ‏`null` تقول ذلك بصدق.\n\n**ولاحظ البلاغ 6:** كان Decaf مخفياً خلف القسم الذي لا يتحرك. ولو كان فيه حركة واحدة لأخفاه الخطأ 5 تماماً، لأن الطرح مرتين يُنزله تحت الحد. الأخطاء يغطي بعضها بعضاً، ولهذا نشغّل **كل** الحالات بعد كل إصلاح.\n\n**وخطأ وقع أثناء كتابة هذا الحل:** الحالة الأولى للبلاغ 3 كانت بسطر واحد، فنجحت على القديم أيضاً. الفاحص رفضها. بلا هذه الخطوة لبقيت حالة لا تحرس شيئاً.',
        '**Report 1, the swallowing:** the `catch {}` turned “no file” into “no moves”. The repair is no new `if`, but to move the catching to the top of the program: a function `main`, and one `try` around it that writes a sentence and sets the code 1. And as the reading comes before the first print, no half report comes out.\n\n**2 and the tenth, the door:** a code that we do not know, or a kind that we do not know, is refused when it is read, with the number of its line. We did not turn `yg` into `YG`: that is for Huda to decide, and not for the program. And the kind `sold` went past in silence, which is more dangerous than the red text that Sami saw.\n\n**3, Windows:** a line ends there with two signs, `\\r\\n`. After a split at `\\n` the `\\r` sticks to the last field, and the kind becomes `"out\\r"`. You can not see it on the screen! `JSON.stringify(kind)` shows it. Only the last line escaped, as `text.trim()` had cleaned it.\n\n**4, the zero:** `move.kind === "count" && move.amount`. A zero is a no in a condition. It is from week 2, and it still catches professionals.\n\n**5, changing in place:** `stockNow` wrote into the products themselves, so the second call took everything away a second time. The repair is a new `Map` in each call. In `morning.mjs` a single call is enough too, but to repair only that hides the symptom and leaves the reason.\n\n**6 and 7, the limits:** `<=` and not `<`, and `Math.ceil` and not `Math.round`. Nobody can buy half a pack, and “at least” means upwards.\n\n**8, the sorting:** `b.sold > a.sold` gives a yes or a no, and sorting needs a number: below zero, zero, or above it. There is no error and no warning, only a list that does not move.\n\n**9, dividing by zero:** “how many days are left?” has no answer when nothing was sold. `null` says so honestly.\n\n**And look at report 6:** it only showed because Decaf had no moves at all. With a single one, mistake 5 would have hidden it completely, as taking away twice pulls it below the limit. Mistakes cover each other up, and that is why we run **all** the cases after each repair.\n\n**And a mistake that was made while this solution was written:** the first case for report 3 had a single line, so it passed on the old program too. The checker refused it. Without that step there would now be a case that guards nothing.'),
  solutionCode: `// ----- stock.mjs -----
// stock.mjs    the repaired copy of stock-old.mjs: what is on the shelf, and what to order
const KINDS = ["in", "out", "waste", "count"];
const rowsOf = text => text.trim().split("\\n").map(line => line.trim().split(","));

export function readProducts(text) {
  const products = new Map();
  for (const [sku, name, start, min, pack] of rowsOf(text)) {
    products.set(sku, { sku, name, start: Number(start), min: Number(min), pack: Number(pack) });
  }
  return products;
}

export function readMoves(text, products) {
  const moves = [], problems = [];
  rowsOf(text).forEach(([day, sku, amount, kind], i) => {
    let why = "";
    if (!products.has(sku)) why = \`no product \${sku}\`;
    else if (!Number.isInteger(Number(amount))) why = \`the amount is "\${amount}"\`;
    else if (!KINDS.includes(kind)) why = \`no kind \${kind}\`;
    if (why) problems.push(\`line \${i + 1}: \${why}\`);
    else moves.push({ day, sku, amount: Number(amount), kind });
  });
  return { moves, problems };
}

export function stockNow(products, moves) {
  const stock = new Map([...products.values()].map(product => [product.sku, product.start]));
  for (const { sku, amount, kind } of moves) {
    if (kind === "count") stock.set(sku, amount);
    else stock.set(sku, stock.get(sku) + (kind === "in" ? amount : -amount));
  }
  return stock;
}

export function toOrder(products, stock) {
  const list = [];
  for (const { sku, name, min, pack } of products.values()) {
    if (stock.get(sku) <= min) {
      const packs = Math.ceil((min * 2 - stock.get(sku)) / pack);
      list.push({ name, packs, bags: packs * pack });
    }
  }
  return list;
}

export function soldOf(moves, sku) {
  return moves.filter(move => move.sku === sku && move.kind === "out").reduce((sum, move) => sum + move.amount, 0);
}

export function topSold(products, moves, n) {
  return [...products.values()]
    .map(product => ({ name: product.name, sold: soldOf(moves, product.sku) }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, n);
}

export function daysLeft(stock, moves, sku) {
  const sold = soldOf(moves, sku);
  if (sold === 0) return null;
  const days = new Set(moves.map(move => move.day)).size;
  return Math.floor(stock.get(sku) / (sold / days));
}

// ----- morning.mjs -----
// morning.mjs    the report of the morning, repaired.   node morning.mjs products.txt moves.txt
import { readFileSync } from "node:fs";
import { readProducts, readMoves, stockNow, toOrder, topSold, daysLeft } from "./stock.mjs";

const main = () => {
  const [, , productFile = "products.txt", moveFile = "moves.txt"] = process.argv;
  const products = readProducts(readFileSync(productFile, "utf8"));
  const { moves, problems } = readMoves(readFileSync(moveFile, "utf8"), products);
  const stock = stockNow(products, moves);

  console.log("On the shelf");
  for (const { sku, name } of products.values()) {
    const days = daysLeft(stock, moves, sku);
    console.log(\`  \${name.padEnd(12)} \${String(stock.get(sku)).padStart(3)}   \${days === null ? "no sales" : days + " days left"}\`);
  }
  console.log("To order");
  for (const { name, packs, bags } of toOrder(products, stock)) {
    console.log(\`  \${name.padEnd(12)} \${packs} x pack = \${bags}\`);
  }
  console.log("Most sold: " + topSold(products, moves, 3).map(row => \`\${row.name} \${row.sold}\`).join(", "));
  for (const problem of problems) console.error(\`\${moveFile}, \${problem}\`);
};

try {
  main();
} catch (error) {
  console.error(\`Stopped: \${error.message}\`);
  process.exitCode = 1;
}

// ----- cases.mjs -----
// cases.mjs    one case for each mistake. It runs on both programs: wrong on the old one, right on yours.
const P = "HB,House blend,40,20,12\\nYG,Yirgacheffe,18,8,6\\nGIFT,Gift box,9,3,5";
const HB = "HB,House blend,40,20,12";
const move = (sku, amount, kind, day = "2026-12-31") => ({ day, sku, amount, kind });

export const cases = [
  ["2 Sami: a code in small letters is refused", lib => lib.readMoves("2026-12-31,yg,2,out", lib.readProducts(P)).problems, ["line 1: no product yg"]],
  ["3 Omar: a file from Windows", lib => lib.readMoves("2026-12-31,HB,2,out\\r\\n2026-12-31,YG,1,out\\r\\n", lib.readProducts(P)).moves, [move("HB", 2, "out"), move("YG", 1, "out")]],
  ["4 Noor: we counted zero", lib => [...lib.stockNow(lib.readProducts(HB), [move("HB", 0, "count")])], [["HB", 0]]],
  ["5 Huda: asked twice, the same answer", lib => {
    const products = lib.readProducts(HB);
    lib.stockNow(products, [move("HB", 28, "out")]);
    return lib.stockNow(products, [move("HB", 28, "out")]).get("HB");
  }, 12],
  ["6 Sara: exactly at the minimum", lib => lib.toOrder(lib.readProducts(HB), new Map([["HB", 20]])).length, 1],
  ["7 Omar: enough packs for the double", lib => lib.toOrder(lib.readProducts(HB), new Map([["HB", 12]])), [{ name: "House blend", packs: 3, bags: 36 }]],
  ["8 Huda: the most sold comes first", lib => lib.topSold(lib.readProducts(P), [move("HB", 2, "out"), move("YG", 9, "out")], 2).map(row => row.name), ["Yirgacheffe", "House blend"]],
  ["9 Noor: nothing was sold", lib => lib.daysLeft(new Map([["GIFT", 9]]), [move("HB", 2, "out")], "GIFT"), null],
  ["nobody: a kind that does not exist", lib => lib.readMoves("2026-12-31,GIFT,2,sold", lib.readProducts(P)).problems, ["line 1: no kind sold"]],
];`,
  pitfalls: [
    B('**الحالة تنجح على القديم.** لم تصطد الخطأ بعد. شغّلها وحدها على `stock-old.mjs`، وغيّر البيانات حتى تفشل.', '**The case passes on the old program.** You have not caught the mistake yet. Run it alone on `stock-old.mjs`, and change the data until it fails.'),
    B('**‏`wanted 12, got -16` في البلاغ 5.** ما زلت تكتب في `product.start`. اجعل الكتابة في `Map` جديدة فقط.', '**`wanted 12, got -16` for report 5.** You still write into `product.start`. Write only into the new `Map`.'),
    B('**التقرير صحيح والفاحص يرفضه.** سطور المشكلات خرجت بـ`console.log`. هي كلام عن العمل، فاستخدم `console.error`.', '**The report is right, and the checker refuses it.** The lines of the problems came out with `console.log`. They are talk about the work, so use `console.error`.'),
    B('**اختفى البلاغ 5 بعد أن حذفت النداء الثاني في `morning.mjs`.** اختفى العرض. الفاحص ينادي `stockNow` مرتين بنفسه.', '**Report 5 is gone after you removed the second call in `morning.mjs`.** The symptom is gone. The checker calls `stockNow` twice by itself.'),
    B('**أصلحت أربعة معاً وانكسر شيء.** ارجع إلى آخر حفظ في git، وأعدها واحداً واحداً. هذا أسرع من البحث في الأربعة.', '**You repaired four together, and something broke.** Go back to the last commit in git, and do them again one by one. That is faster than to search all four.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\ntry {\n  null.name;\n} catch (error) {\n  console.log(error.name);\n}\n```', 'What does this code print?\n\n```js\ntry {\n  null.name;\n} catch (error) {\n  console.log(error.name);\n}\n```'), ['TypeError'], B('‏`null` لا يُقرأ منها شيء، وهذا خطأ نوع.', 'Nothing can be read from `null`, and that is an error of type.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\ntry {\n  console.log(total);\n} catch (error) {\n  console.log(error.name, error.message);\n}\n```', 'What does this code print?\n\n```js\ntry {\n  console.log(total);\n} catch (error) {\n  console.log(error.name, error.message);\n}\n```'), ['ReferenceError total is not defined'], B('الاسم `total` لم يُعرَّف في أي مكان، فالمرجع لا يوجد.', 'The name `total` was not declared anywhere, so the reference is not there.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst out = [];\ntry {\n  out.push(1);\n  JSON.parse("{");\n  out.push(2);\n} catch {\n  out.push(3);\n}\nconsole.log(out.join(""));\n```', 'What does this code print?\n\n```js\nconst out = [];\ntry {\n  out.push(1);\n  JSON.parse("{");\n  out.push(2);\n} catch {\n  out.push(3);\n}\nconsole.log(out.join(""));\n```'), ['13'], B('القراءة وقعت، فلم يعمل السطر الذي بعدها في `try`.', 'The reading fell, so the line after it in the `try` did not run.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst out = [];\nconst f = n => {\n  try {\n    if (n > 1) throw new Error("big");\n    out.push("ok");\n  } finally {\n    out.push("end");\n  }\n};\nf(1);\ntry { f(2); } catch { out.push("caught"); }\nconsole.log(out.join(" "));\n```', 'What does this code print?\n\n```js\nconst out = [];\nconst f = n => {\n  try {\n    if (n > 1) throw new Error("big");\n    out.push("ok");\n  } finally {\n    out.push("end");\n  }\n};\nf(1);\ntry { f(2); } catch { out.push("caught"); }\nconsole.log(out.join(" "));\n```'), ['ok end end caught'], B('‏`finally` تعمل في الحالتين، وقبل أن يصل الخطأ إلى من نادى.', 'The `finally` runs in both cases, and before the error gets to the caller.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst inner = new Error("no price");\nconst outer = new Error("order 8", { cause: inner });\nconsole.log(outer.message + " <- " + outer.cause.message);\n```', 'What does this code print?\n\n```js\nconst inner = new Error("no price");\nconst outer = new Error("order 8", { cause: inner });\nconsole.log(outer.message + " <- " + outer.cause.message);\n```'), ['order 8 <- no price'], B('الخطأ الخارجي يحمل الأصل كاملاً في `cause`.', 'The outer error carries the whole original in `cause`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet done = 0, failed = 0;\nfor (const text of ["1", "{", "[]"]) {\n  try {\n    JSON.parse(text);\n    done += 1;\n  } catch {\n    failed += 1;\n  }\n}\nconsole.log(done, failed);\n```', 'What does this code print?\n\n```js\nlet done = 0, failed = 0;\nfor (const text of ["1", "{", "[]"]) {\n  try {\n    JSON.parse(text);\n    done += 1;\n  } catch {\n    failed += 1;\n  }\n}\nconsole.log(done, failed);\n```'), ['2 1'], B('‏`try` داخل الحلقة: واحد وقع، والآخران اكتملا.', 'The `try` is inside the loop: one fell, and the other two were finished.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst kind = "out\\r";\nconsole.log(kind === "out", kind.trim() === "out", kind.length);\n```', 'What does this code print?\n\n```js\nconst kind = "out\\r";\nconsole.log(kind === "out", kind.trim() === "out", kind.length);\n```'), ['false true 4'], B('حرف رابع لا يُرى في آخر النص. هكذا تأتي سطور ويندوز.', 'There is a fourth letter at the end that you can not see. That is how lines from Windows come.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst list = [3, 10, 7];\nconsole.log([...list].sort((a, b) => b > a).join(" "), [...list].sort((a, b) => b - a).join(" "));\n```', 'What does this code print?\n\n```js\nconst list = [3, 10, 7];\nconsole.log([...list].sort((a, b) => b > a).join(" "), [...list].sort((a, b) => b - a).join(" "));\n```'), ['3 10 7 10 7 3'], B('نعم ولا لا ترتبان شيئاً. الترتيب يحتاج إلى رقم سالب أو موجب.', 'A yes and a no sort nothing. Sorting needs a number below or above zero.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst count = { kind: "count", amount: 0 };\nlet stock = 14;\nif (count.kind === "count" && count.amount) stock = count.amount;\nconsole.log(stock);\n```', 'What does this code print?\n\n```js\nconst count = { kind: "count", amount: 0 };\nlet stock = 14;\nif (count.kind === "count" && count.amount) stock = count.amount;\nconsole.log(stock);\n```'), ['14'], B('الصفر «لا» في الشرط، فلم يُسجَّل الجرد وبقي الرقم القديم.', 'The zero is a no in the condition, so the count was not written down.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst sold = 0, stock = 9;\nconst days = sold === 0 ? null : stock / sold;\nconsole.log(stock / sold, days);\n```', 'What does this code print?\n\n```js\nconst sold = 0, stock = 9;\nconst days = sold === 0 ? null : stock / sold;\nconsole.log(stock / sold, days);\n```'), ['Infinity null'], B('القسمة على صفر لا ترمي خطأ، بل تعطي قيمة غريبة تمر بصمت.', 'Dividing by zero throws no error, and gives a strange value.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst product = { start: 40 };\nconst sell = p => { p.start -= 28; return p.start; };\nsell(product);\nconsole.log(sell(product));\n```', 'What does this code print?\n\n```js\nconst product = { start: 40 };\nconst sell = p => { p.start -= 28; return p.start; };\nsell(product);\nconsole.log(sell(product));\n```'), ['-16'], B('كل نداء يطرح من السجل نفسه، فيبدأ الثاني من 12 لا من 40.', 'Each call takes away from the same record, so the second one begins at 12.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst need = 28, pack = 12;\nconsole.log(Math.round(need / pack), Math.ceil(need / pack));\n```', 'What does this code print?\n\n```js\nconst need = 28, pack = 12;\nconsole.log(Math.round(need / pack), Math.ceil(need / pack));\n```'), ['2 3'], B('‏28 على 12 تساوي 2.33، و«على الأقل» تعني التقريب إلى أعلى.', '28 by 12 is 2.33. And “at least” means upwards.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst log = [];\nconst b = () => { throw new Error("b"); };\nconst a = () => { b(); log.push("after b"); };\ntry { a(); } catch (error) { log.push(error.message); }\nconsole.log(log.join());\n```', 'What does this code print?\n\n```js\nconst log = [];\nconst b = () => { throw new Error("b"); };\nconst a = () => { b(); log.push("after b"); };\ntry { a(); } catch (error) { log.push(error.message); }\nconsole.log(log.join());\n```'), ['b'], B('الخطأ عبر من `b` ومن `a` معاً، فلم يعمل ما بعد النداء.', 'The error went through `b` and `a` both, so what came after the call did not run.'), {}),
    T(B('اكتب السطر الذي يترك رمز الفشل ولا يقطع البرنامج في مكانه.', 'Write the line that leaves the code of a failure, and does not cut the program off where it is.'), ['process.exitCode = 1', 'process.exitCode = 1;', 'process.exitCode=1', 'process.exitCode=1;'], B('‏`process.exit(1)` تقطع، وقد يضيع كلام لم يُكتب.', '`process.exit(1)` cuts, and words that were not written yet may be lost.'), {}),
    T(B('أي دالة من `node:assert/strict` تقارن قائمتين بما في داخلهما؟ الاسم فقط.', 'Which function of `node:assert/strict` compares two lists by what is in them? Only its name.'), ['deepEqual', 'assert.deepEqual', 'deepStrictEqual', 'assert.deepStrictEqual', 'deepEqual()'], B('‏`equal` تسأل بـ`===`، وكل قائمة كائن وحدها.', '`equal` asks with `===`, and each list is an object of its own.'), {}),
    T(B('أي خيار في Node يعيد تشغيل البرنامج كلما حفظت الملف؟', 'Which option of Node runs the program again each time you save the file?'), ['--watch', 'node --watch', 'watch'], B('‏`node --watch report.mjs`، وتوقفه بـ Ctrl+C.', '`node --watch report.mjs`, and Ctrl+C stops it.'), {}),
    Q(B('رسالة الخطأ طويلة وفيها عشرون سطراً من `node_modules`. من أين تبدأ؟', 'The message is long, and twenty of its lines are from `node_modules`. Where do you begin?'), [
      B('أول سطر فيه ملف لك', 'the first line with a file of yours'),
      B('آخر سطر في الأثر كله', 'the last line of the whole trace'),
      B('السطر الذي فيه أطول مسار', 'the line that has the longest path'),
      B('أول سطر من المكتبة', 'the first line from the library')
    ], B('المكتبة مجرّبة عند الآلاف. والأرجح أنك أعطيتها شيئاً خاطئاً.', 'Thousands have tried the library. Most likely you gave it something wrong.')),
    Q(B('‏`Cannot read properties of undefined (reading \'name\')`. ما الذي هو `undefined`؟', '`Cannot read properties of undefined (reading \'name\')`. What is `undefined` here?'), [
      B('ما قبل `.name`', 'what stands before `.name`'),
      B('قيمة `name` نفسها', 'the value of `name` itself'),
      B('الدالة التي فيها السطر', 'the function with this line'),
      B('الملف الذي قُرئ', 'the file that was read')
    ], B('قُرئ `name` من شيء غير موجود. اسأل لماذا هو غير موجود.', '`name` was read from something that is not there. Ask why it is not there.')),
    Q(B('أي `catch` أسوأ؟', 'Which `catch` is the worst?'), [
      '`catch { return []; }`',
      '`catch (e) { throw e; }`',
      '`catch (e) { console.error(e); throw e; }`',
      '`catch (e) { throw new Error("x", { cause: e }); }`'
    ], B('الأولى تحوّل أي فشل إلى قائمة فارغة تبدو صحيحة.', 'The first one turns any failure into an empty list that looks right.')),
    Q(B('الخطأ يحمل `code` اسمه `ENOENT`. ماذا يعني؟', 'An error carries the `code` with the name `ENOENT`. What does it mean?'), [
      B('لا ملف بهذا الاسم', 'no file with this name'),
      B('الملف مقفل من برنامج آخر', 'another program has locked it'),
      B('‏JSON الملف مكسور', 'the JSON in it is broken'),
      B('القرص ممتلئ', 'the disk is full')
    ], B('غالباً الاسم خاطئ، أو شغّلت الأمر من مجلد آخر.', 'Mostly the name is wrong, or you ran the command from another folder.')),
    Q(B('لماذا تفرّق بين الأخطاء بـ`code` لا بنص الرسالة؟', 'Why do you tell errors apart by a `code`, and not by the text of the message?'), [
      B('النص يُحسَّن يوماً فينكسر الشرط', 'the text gets improved one day'),
      B('النص أبطأ في المقارنة', 'a text is slower to compare with'),
      B('الرسالة لا تُقرأ من الكود', 'code can not read a message'),
      B('‏`code` يمنع الخطأ', 'a `code` prevents the error')
    ], B('الجملة للناس، والرمز للكود. لا تجعل أحدهما يقوم بعمل الآخر.', 'The sentence is for people, and the code is for your program. Do not let one do the work of the other.')),
    Q(B('عميل يرى: `ENOENT: no such file, open \'/srv/orders.json\'`. ما الخطأ هنا؟', 'A customer sees `ENOENT: no such file, open \'/srv/orders.json\'`. What is wrong with that?'), [
      B('رسالة المبرمج وصلت إلى العميل', 'they got the message for programmers'),
      B('الملف يجب أن يكون في مجلد آخر', 'the file should be in another folder'),
      B('الرسالة تحتاج إلى ترجمة فقط', 'the message only needs a translation'),
      B('لا شيء، فهي صادقة', 'nothing, it is honest')
    ], B('لا تفيده، وتكشف أسماء ملفاتك. له جملة، ولك السجل.', 'It does not help them, and it shows the names of your files. They get a sentence, and you get the log.')),
    Q(B('البلاغ: «لا يعمل». ما أول سؤال؟', 'The report says “it does not work”. What do you ask first?'), [
      B('ماذا فعلت، وماذا ظهر؟', 'what did you do, and what showed?'),
      B('هل أعدت تشغيل الجهاز؟', 'did you restart the computer?'),
      B('منذ متى تستخدمه؟', 'how long have you used it?'),
      B('من كتب هذا البرنامج؟', 'who wrote this program?')
    ], B('الخطوات والمنتظر والذي حدث. بدونها تبحث في كل مكان.', 'The steps, what was expected, and what happened. Without them you search everywhere.')),
    Q(B('شغّلت الحالة الجديدة **قبل** الإصلاح فنجحت. ماذا يعني ذلك؟', 'You ran the new case **before** the repair, and it passed. What does it mean?'), [
      B('لا تكشف الخطأ', 'it does not find the mistake'),
      B('الخطأ أصلح نفسه', 'the mistake repaired itself'),
      B('الحالة ممتازة', 'the case is excellent'),
      B('الفاحص لا يعمل', 'the checker does not run')
    ], B('غيّر بياناتها حتى تفشل. الحالة التي لا تفشل لا تحرس شيئاً.', 'Change its data until it fails. A case that never fails guards nothing.')),
    Q(B('ألف حفظ بين نسخة سليمة ونسخة مكسورة. كم تجربة تكفي تقريباً؟', 'There are a thousand commits between a good version and a broken one. About how many tries are enough?'), [
      '10',
      '100',
      '500',
      '1000'
    ], B('النصف في كل مرة: 1000 ثم 500 ثم 250 حتى واحد.', 'Half each time: 1000, then 500, then 250, down to one.')),
    Q(B('متى يتوقف البرنامج عند `debugger;`؟', 'When does a program stop at `debugger;`?'), [
      B('حين تكون الأدوات مفتوحة', 'when the tools are open'),
      B('دائماً، عند كل الزوار', 'always, for every visitor'),
      B('حين يقع خطأ قبله', 'when an error comes before it'),
      B('في Node فقط', 'only in Node')
    ], B('وإلا مرّ بلا أثر. ومع ذلك احذفه قبل أن تسلّم.', 'Otherwise it goes past and leaves no trace. Remove it all the same before you hand over.')),
    Q(B('في المنقّح تريد أن تعرف من أرسل القيمة الفاسدة. أي قسم؟', 'In the debugger you want to know who sent the bad value. Which part?'), [
      B('Call Stack', 'Call Stack'),
      B('Watch', 'Watch'),
      B('Network', 'Network'),
      B('Elements', 'Elements')
    ], B('اضغط السطر الذي تحت الأول، فترى من نادى وبماذا.', 'Click the line below the first one, and you see who called, and with what.')),
    Q(B('نقطة بشرط `order.id = 342`، وبعدها صارت كل الطلبات 342. لماذا؟', 'A breakpoint has the condition `order.id = 342`, and after it all orders are 342. Why?'), [
      B('‏`=` تضع ولا تسأل', '`=` puts in, and does not ask'),
      B('المنقّح يعيد الترتيب', 'the debugger sorts them again'),
      B('الشرط يعمل مرة واحدة', 'a condition runs only once'),
      B('الطلبات كانت مكررة', 'the orders were repeated')
    ], B('الشرط كود حقيقي يعمل، والسؤال يُكتب بـ`===`.', 'The condition is code that runs. A question is written with `===`.')),
    Q(B('ماذا تفحص عند باب البرنامج؟', 'What do you check at the door of a program?'), [
      B('ما لم تصنعه أنت', 'what you did not make'),
      B('كل متغير في الكود', 'each variable of the code'),
      B('نتائج دوالك أنت', 'the results of your functions'),
      B('أسماء الدوال', 'the names of the functions')
    ], B('ملف، ووسيط، وحقل، ورد من خادم. وفي الداخل تثق.', 'A file, an argument, a field, an answer. Inside, you trust.')),
    Q(B('‏`node report.mjs > report.csv`، وأول سطر في الملف «reading 500 orders…». أين الخطأ؟', '`node report.mjs > report.csv`, and the first line of the file is “reading 500 orders…”. What is wrong?'), [
      B('كُتب بـ`console.log`', 'it was written with `console.log`'),
      B('كُتب بـ`console.error`', 'it was written with `console.error`'),
      B('العلامة يجب أن تكون `>>`', 'the sign has to be `>>`'),
      B('الملف كان مفتوحاً', 'the file was open')
    ], B('الكلام عن العمل يذهب إلى stderr، والنتيجة وحدها إلى stdout.', 'Talk about the work goes to stderr, and only the result goes to stdout.')),
    Q(B('أي سطر يصلح للسجل؟', 'Which line is fit for a log?'), [
      '`WARN order.refused id=8`',
      '`something went wrong`',
      '`order: { phone: "05…", card: "…" }`',
      '`here 2`'
    ], B('فيه مستوى واسم حدث ورقم، بلا أي بيانات خاصة.', 'A level, a name and a number, and nothing private.')),
    Q(B('أي هذه يستحق `ERROR` في السجل؟', 'Which of these deserves an `ERROR` in the log?'), [
      B('التقرير لم يُكتب', 'the report was not written'),
      B('طلب واحد رُفض', 'one order was refused'),
      B('بدأ العمل في الثالثة', 'the work began at three'),
      B('‏97 طلباً قُبلت', '97 orders were taken')
    ], B('العمل لم يتم، ويجب أن ينظر إنسان الآن، لا هذا الأسبوع.', 'The work was not done, and a person has to look now, and not this week.')),
    Q(B('‏`item.price ?? 0` في مجموع المبيعات. ما رأيك؟', '`item.price ?? 0` in the sum of the sales. What do you think?'), [
      B('كذبة: السعر غير معروف', 'a lie: the price is not known'),
      B('صحيحة: لا يبقى `NaN`', 'true: there is no `NaN` left'),
      B('صحيحة إذا كان المتجر صغيراً', 'true when the shop is small'),
      B('لا تعمل مع `null`', 'it does not work with `null`')
    ], B('اختفى `NaN` وبقي المال ناقصاً بلا أي علامة.', 'The `NaN` is gone, and the money is still missing, with no sign of it.')),
    Q(B('أصلحت خطأ التقريب في صفحة الطلب. ما الخطوة التي ينساها الناس؟', 'You repaired the rounding on the order page. Which step do people forget?'), [
      B('البحث عن إخوته', 'to look for its brothers'),
      B('إعادة تسمية الملف', 'to rename the file'),
      B('حذف الحالات القديمة', 'to remove the old cases'),
      B('كتابة الدالة من جديد', 'to write the function again')
    ], B('من كتبه مرة كتبه غالباً في الفاتورة والتقرير أيضاً.', 'Whoever wrote it once has mostly written it in the invoice and the report too.')),
    Q(B('بعد إصلاح البلاغ 5 ظهر خطأ لم يكن يظهر. ماذا يعني غالباً؟', 'After the repair of report 5 a mistake shows that did not show before. What does it mean, mostly?'), [
      B('كان مغطى بالأول', 'the first one covered it'),
      B('إصلاحك خاطئ قطعاً', 'your repair is surely wrong'),
      B('البيانات تغيّرت وحدها', 'the data changed by itself'),
      B('نسخة Node قديمة', 'the version of Node is old')
    ], B('الأخطاء يخفي بعضها بعضاً. لهذا تُشغَّل كل الحالات بعد كل إصلاح.', 'Mistakes hide each other. That is why all the cases run after each repair.')),
    Q(B('من الشهر كله: أي سطر لا يغيّر `order` الأصلي؟', 'From the whole month: which line does not change the original `order`?'), [
      '`const o = { ...order, fee: 0 };`',
      '`const o = order; o.fee = 0;`',
      '`order.items.push(gift);`',
      '`Object.assign(order, { fee: 0 });`'
    ], B('النسخة كائن جديد. والثاني اسم آخر للكائن نفسه.', 'The copy is a new object. The second is another name for the same one.')),
    Q(B('من الشهر كله: أي دالة أسهل في الاختبار؟', 'From the whole month: which function is the easiest to test?'), [
      B('كل ما تحتاجه يدخل من الباب', 'all it needs comes in by the door'),
      B('تقرأ ساعة الجهاز بنفسها', 'it reads the clock by itself'),
      B('تطبع نتيجتها على الشاشة', 'it prints its result on the screen'),
      B('تكتب في ملف ثم تنتهي', 'it writes to a file, and ends')
    ], B('المدخل نفسه يعطي الجواب نفسه، فتكفيها حالة في سطر.', 'The same input gives the same answer, so a case in one line is enough for it.')),
    Q(B('من الشهر كله: طلب فيه ثلاثة أصناف، ورسومه 25. فُتحت الأصناف ثم جُمعت الرسوم. ماذا خرج؟', 'From the whole month: an order has three items and a fee of 25. The items were opened, and then the fees added. What came out?'), [
      '75',
      '25',
      '8.33',
      '0'
    ], B('تكررت الرسوم مع كل صنف. اجمعها من الطلبات.', 'The fee was repeated with each item. Add it from the orders.')),
    O(B('وصل بلاغ جديد. رتّب:', 'A new report came in. Put the work in order.'), [
      B('أظهر الخطأ بسطر واحد', 'show the mistake with one line'),
      B('اكتب حالة تفشل', 'write a case that fails'),
      B('جد السبب بتخمين وسؤال', 'find the reason by a guess and a question'),
      B('أصلح السبب وحده', 'repair the reason, and nothing else'),
      B('شغّل كل الحالات واحفظ', 'run all the cases, and commit')
    ], B('كل خطوة تثبت التي قبلها، ولا إصلاح قبل أن يُرى الفشل.', 'Each step proves the one before, and there is no repair before the failure was seen.')),
    O(B('‏`c` رمت خطأ، ونادتها `b`، ونادتها `a` وفيها `catch`. رتّب الأحداث:', '`c` threw an error. It was called by `b`, and that by `a`, which has a `catch`. Put the events in order.'), [
      B('تقف `c` عند `throw`', '`c` stops at the `throw`'),
      B('تعمل `finally` في `b`', 'the `finally` in `b` runs'),
      B('تبدأ `catch` في `a`', 'the `catch` in `a` begins'),
      B('يكمل ما بعد `catch`', 'what is after the `catch` goes on')
    ], B('الخطأ يصعد درجة درجة، وكل درجة تنظّف قبل أن تتركه.', 'The error climbs step by step, and each step cleans up before it lets it go.'))
  ]
};
