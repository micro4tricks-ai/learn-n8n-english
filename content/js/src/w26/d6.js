// JavaScript week 26, day 6 — review, the project (mokha-kit: a small library whose types do not allow it to be used wrongly) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 with TypeScript 6.0.3 and 7.0.2: the solution gets 32 of 32, and each of 70 single mistakes put in on purpose gets less than 32.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع: مكتبة mokha-kit', 'Review and project: the library mokha-kit'),
  goal: B('تجمع ما تكرر في برامجك في مكتبة من خمسة ملفات، يتبع فيها الجواب السؤال، ويصير الاستعمال الخاطئ رسالة قبل التشغيل. ثم اختبار الأسبوع.',
        'You put what your programs repeat into a library of five files, in which the answer follows the question, and wrong use becomes a message before the code runs. Then comes the test of the week.'),
  review: [
    B('النوع العام يربط ما يدخل بما يخرج. إن ظهر مرة واحدة فقط فلا حاجة إليه.', 'A generic type links what goes in with what comes out. If it shows up only once, you do not need it.'),
    B('نوع واحد هو الأصل، والباقي يُشتق منه. إلا إن كان كل واحد يتغير لسبب مختلف.', 'One type is the original, and the others are derived from it. Except when they change for different reasons.'),
    B('القيمة أولاً مع `as const`، ثم `keyof typeof`. فتُكتب كل كلمة في مكان واحد.', 'The value comes first, with `as const`, and then `keyof typeof`. So each word is written in one place.'),
    B('الأنواع لا تحذف حقلاً ولا تفحص خادماً. ما يأتي من الخارج يمر على قارئ.', 'Types remove no field, and check no server. What comes from outside goes through a reader.'),
    B('الفشل المتوقع نتيجة تُعاد، والخطأ في البرنامج يُرمى. ولكل خطأ حقول يقرؤها الكود.', 'An expected failure is a result to return, and a mistake in the program is thrown. An error has fields that code can read.'),
    B('إن لم تستطع أن تشرح النوع في دقيقة، فاكتب ثلاثة أسطر بيدك بدلاً منه.', 'If you cannot explain a type in one minute, write three lines by hand in its place.')
  ],
  project: B('**المشروع: ‏`mokha-kit`.** في كل برنامج كتبته منذ الشهر الثالث نسخة من الدوال نفسها: ترتيب، وتجميع، وإعادة محاولة، ونداء واجهة. كل نسخة تختلف قليلاً، وفي بعضها أخطاء أُصلحت في غيرها. اجمعها في مكتبة واحدة، واجعل استعمالها الخاطئ رسالة قبل التشغيل.\n\n```text\nmokha-kit/\n  package.json, tsconfig.json          given\n  use.ts, expected.txt                 given: a small program that uses your library\n  check.mjs                            given: the checker, 32 checks\n  result.ts   <- yours: success or failure as a value\n  lists.ts    <- yours: four functions for lists\n  ids.ts      <- yours: two stamped ids, each with one door\n  tools.ts    <- yours: retry and cached\n  client.ts   <- yours: a typed client for an API\n```\n\nفي المجلد: `npm install -D typescript @types/node`. ثم `npm run check` و`npm test` و`npm start`.\n\n**‏`result.ts`**\n\n```ts\nexport type Result<T, E = string> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E };\n```\n\n1. ‏`ok(value)` و`fail(error)` تصنعان الشكلين، ويقبلهما أي `Result` مناسب.\n2. ‏`attempt(work)` تعيد دائماً وعداً بنتيجة. ‏`work` قد تعيد قيمة أو وعداً. والخطأ فيها `Error` دائماً: نص مرمي يصير `Error` رسالته هذا النص.\n3. ‏`together(results)`: كل القيم بترتيبها، أو **كل** الأخطاء بترتيبها إن فشل واحد أو أكثر.\n\n**‏`lists.ts`** (ولا واحدة تغيّر القائمة التي أخذتها)\n\n4. ‏`pluck(items, key)`: قيم حقل واحد، بنوعه. ‏`sumBy(items, key)`: المجموع، ولا تقبل إلا حقلاً رقمياً.\n5. ‏`sortBy(items, key, { order })`، و`order` هي `"up"` (المعتاد) أو `"down"`. والمتساويان يبقيان بترتيبهما في الحالتين.\n6. ‏`groupBy(items, key)` تعيد `Map` من قيمة الحقل إلى قائمة عناصره، بترتيب أول ظهور.\n\n**‏`ids.ts`**\n\n7. ‏`orderId(text)` تعيد `Result<OrderId>`. تحذف المسافات في الطرفين، وتكبّر الحروف. المقبول `MK-` ثم رقم من 1 إلى 7 خانات لا يبدأ بصفر. والخطأ: ‏`"1042" is not an order number`، بالنص كما جاء.\n8. ‏`branchId(text)` مثلها: ‏`BR-` ثم رقمان، والخطأ `… is not a branch number`.\n\n**‏`tools.ts`**\n\n9. ‏`retry(work, { tries, wait, again, pause })`: تنادي `work(1)` ثم `work(2)`… والمعتاد 3 محاولات. بين كل محاولتين تنتظر `wait`، ثم ضعفه، ثم ضعفه. ولا انتظار بعد الأخيرة. ‏`again(error)` تقول هل تستحق الإعادة. وفي النهاية ترمي آخر خطأ كما هو.\n10. ‏`tries` أقل من 1 أو ليست عدداً صحيحاً: ‏`RangeError` قبل أي نداء.\n11. ‏`cached(work, { keep, now })` تعيد دالة بالوسائط نفسها. تحفظ جواب كل مجموعة وسائط `keep` ملّي ثانية. عشرة ينادون معاً: طلب واحد. والفشل لا يُحفظ.\n\n**‏`client.ts`**\n\n12. ‏`new ApiError(path, status, what)` فيه `path` و`status` للقراءة فقط.\n13. ‏`makeClient(readers, { send, tries, wait, pause })` تعيد `call(path, ask)`. ونوع الجواب هو ما يعيده قارئ هذا العنوان. و`ask` نصوص وأرقام، ويجوز ألا تُرسل، فلا تظهر `?`.\n14. ‏`call` تعيد `Result`. الرد 429 أو من 500 فأكثر، أو لا شبكة (`status` صفر): تُعاد المحاولة. و404 وأمثالها لا. وجواب رفضه قارئه لا يُعاد، والسبب الأصلي في `cause`.\n\n**وبلا** `any` ولا `!` ولا `@ts-ignore`. و`as` مسموحة مرتين فقط: مرة عند كل باب في `ids.ts`.\n\n**طريقة العمل:** بترتيب القائمة، فكل ملف يستعمل ما قبله. اكتب في كل ملف الدوال بأنواعها أولاً، و`throw new Error("later")` في داخلها، ثم `node check.mjs lists` وحدها، وهكذا.\n\nالمجموع `32 of 32`، في بضع ثوانٍ.',
        '**The project: `mokha-kit`.** Every program that you wrote since month three has its own copy of the same functions: sorting, grouping, trying again, calling an API. Each copy is a little different, and some have mistakes that were mended in the others. Put them into one library, and let wrong use give a message before the code runs.\n\n```text\nmokha-kit/\n  package.json, tsconfig.json          given\n  use.ts, expected.txt                 given: a small program that uses your library\n  check.mjs                            given: the checker, 32 checks\n  result.ts   <- yours: success or failure as a value\n  lists.ts    <- yours: four functions for lists\n  ids.ts      <- yours: two stamped ids, each with one door\n  tools.ts    <- yours: retry and cached\n  client.ts   <- yours: a typed client for an API\n```\n\nIn the folder: `npm install -D typescript @types/node`. Then there are `npm run check`, `npm test` and `npm start`.\n\n**`result.ts`**\n\n```ts\nexport type Result<T, E = string> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E };\n```\n\n1. `ok(value)` and `fail(error)` make the two shapes, and any `Result` that fits takes them.\n2. `attempt(work)` always returns a promise of a result. `work` may return a value or a promise. The error in it is always an `Error`: a thrown text becomes an `Error` with this text as its message.\n3. `together(results)`: all the values in their order, or **all** the errors in their order if one or more failed.\n\n**`lists.ts`** (and none of them changes the list that it was given)\n\n4. `pluck(items, key)`: the values of one field, with its type. `sumBy(items, key)`: the sum, and it takes only a field with numbers.\n5. `sortBy(items, key, { order })`, where `order` is `"up"` (the usual one) or `"down"`. Two that are equal stay in their order, both ways.\n6. `groupBy(items, key)` returns a `Map` from the value of the field to the list of its items, in the order in which they first came.\n\n**`ids.ts`**\n\n7. `orderId(text)` returns a `Result<OrderId>`. It removes spaces at both ends, and makes the letters capital. Good is `MK-` and then a number of 1 to 7 digits that does not begin with a zero. The error is `"1042" is not an order number`, with the text as it came.\n8. `branchId(text)` is like it: `BR-` and then two digits, and the error is `… is not a branch number`.\n\n**`tools.ts`**\n\n9. `retry(work, { tries, wait, again, pause })`: calls `work(1)`, then `work(2)`, and so on, and the usual number is 3 tries. Between two tries it waits for `wait`, then twice that, then twice that. There is no wait after the last one. `again(error)` says whether it is worth another try. In the end it throws the last error as it is.\n10. A `tries` below 1, or one that is not whole: a `RangeError` before any call.\n11. `cached(work, { keep, now })` returns a function with the same parameters. It keeps the answer for each set of parameters for `keep` milliseconds. Ten callers at the same time: one request. And a failure is not kept.\n\n**`client.ts`**\n\n12. `new ApiError(path, status, what)` has a `path` and a `status`, for reading only.\n13. `makeClient(readers, { send, tries, wait, pause })` returns `call(path, ask)`. The type of the answer is what the reader of this address returns. `ask` has texts and numbers, and may be left out, and then there is no `?`.\n14. `call` returns a `Result`. An answer of 429, or of 500 and above, or no network (a `status` of zero): it tries again. For a 404 and the like it does not. An answer that its reader refused is not asked for again, and the first error is in `cause`.\n\n**And without** `any`, without `!`, and without `@ts-ignore`. An `as` is allowed only twice: once at each door in `ids.ts`.\n\n**How to work:** in the order of the list, as each file uses the ones before it. First write the functions with their types into each file, with `throw new Error("later")` inside, and then run `node check.mjs lists` by itself, and so on.\n\nThe total is `32 of 32`, in a few seconds.'),
  data: `// ----- package.json -----
{
  "name": "mokha-kit",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node use.ts",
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

// ----- use.ts -----
// node use.ts: a small program that uses your library. There is no network: "shop" answers in place of fetch.
import { makeClient } from "./client.ts";
import { orderId, type OrderId } from "./ids.ts";
import { groupBy, pluck, sortBy, sumBy } from "./lists.ts";
import { together } from "./result.ts";

type Order = { id: OrderId; branch: string; total: number };

function readOrder(data: unknown): Order {
  if (typeof data !== "object" || data === null) throw new Error("an order should be an object");
  if (!("id" in data && typeof data.id === "string")) throw new Error("no id");
  if (!("branch" in data && typeof data.branch === "string")) throw new Error("no branch");
  if (!("total" in data && typeof data.total === "number")) throw new Error("no total");
  const id = orderId(data.id);
  if (!id.ok) throw new Error(id.error);
  return { id: id.value, branch: data.branch, total: data.total };
}

const ROWS: Record<string, unknown> = {
  "MK-1042": { id: "MK-1042", branch: "Malqa", total: 92 },
  "MK-1043": { id: "MK-1043", branch: "Olaya", total: 184 },
  "MK-1044": { id: "MK-1044", branch: "Malqa", total: 276 },
  "MK-1045": { id: "MK-1045", branch: "Olaya", total: "100" },
};
let asked = 0;
async function shop(url: string): Promise<Response> {
  asked++;
  if (asked === 2) return new Response("busy", { status: 503 });
  const row = ROWS[new URL(url, "https://mokha.test").searchParams.get("id") ?? ""];
  return row === undefined ? new Response("nothing here", { status: 404 }) : Response.json(row);
}

const call = makeClient({ "/order": readOrder }, { send: shop, tries: 3, wait: 5 });

const ids = together([" mk-1044", "MK-1042", "MK-1043"].map(orderId));
if (!ids.ok) throw new Error(ids.error.join("; "));

const answers = [];
for (const id of ids.value) answers.push(await call("/order", { id }));
const orders = together(answers);
if (orders.ok) {
  console.log(\`orders: \${orders.value.length}, sum \${sumBy(orders.value, "total").toFixed(2)}, asked \${asked} times\`);
  for (const [branch, group] of groupBy(sortBy(orders.value, "total", { order: "down" }), "branch")) {
    console.log(\`\${branch}: \${pluck(group, "id").join(" ")}\`);
  }
}
for (const id of ["MK-9", "MK-1045"]) {
  const answer = await call("/order", { id });
  if (!answer.ok) console.log(answer.error.message, answer.error.status, answer.error.cause instanceof Error ? answer.error.cause.message : "");
}
const wrong = together(["MK-7", "1042", "BR-07"].map(orderId));
console.log(wrong.ok ? "fine" : wrong.error.join("; "));

// ----- expected.txt -----
orders: 3, sum 552.00, asked 4 times
Malqa: MK-1044 MK-1042
Olaya: MK-1043
/order: answered 404 404 
/order: an answer that we cannot read 200 no total
"1042" is not an order number; "BR-07" is not an order number

// ----- check.mjs -----
// node check.mjs: runs your five files, and asks TypeScript about them
//   node check.mjs lists        only the checks with this word
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { isDeepStrictEqual } from "node:util";

const here = import.meta.dirname, FILES = ["result.ts", "lists.ts", "ids.ts", "tools.ts", "client.ts"];
const missing = FILES.filter(name => !existsSync(join(here, name)));
if (missing.length) { console.log("not written yet:", missing.join(", ")); process.exit(1); }
let tsc;
try { const pack = createRequire(join(here, "x.js")).resolve("typescript/package.json"); tsc = join(dirname(pack), JSON.parse(readFileSync(pack, "utf8")).bin.tsc); }
catch { console.log("TypeScript is not in this folder yet:  npm install -D typescript @types/node"); process.exit(1); }
const load = name => import(\`./\${name}\`).catch(error => { console.log(\`✗ \${name}:\`, error.message); process.exit(1); });
const { ok, fail, attempt, together } = await load("result.ts"), { pluck, sumBy, sortBy, groupBy } = await load("lists.ts"), { orderId, branchId } = await load("ids.ts");
const { retry, cached } = await load("tools.ts"), { ApiError, makeClient } = await load("client.ts");

const results = [], wanted = process.argv[2] ?? "";
const show = value => (typeof value === "string" ? value : value instanceof Error ? String(value) : JSON.stringify(value) ?? String(value));
const same = (got, want, what) => (isDeepStrictEqual(got, want) ? "" : \`\${what} should be \${show(want)}, and is \${show(got)}\`.slice(0, 700));
const all = (...notes) => notes.flat().filter(Boolean)[0] ?? "";
const thrown = async work => { try { return { value: await work() }; } catch (error) { return { error }; } };
async function check(name, work) {
  if (!name.includes(wanted)) return;
  let note;
  try { note = await Promise.race([work(), new Promise(done => setTimeout(done, 20_000, "no answer after 20 seconds").unref())]); } catch (error) { note = \`\${error?.name}: \${error?.message}\`; }
  results.push(!note);
  console.log(note ? \`✗ \${name}\\n    \${note}\` : \`✓ \${name}\`);
}

// ----- what TypeScript says, in a copy of your files: it is asked once, for all
const COMMON = \`type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false; type Order = { readonly id: string; readonly branch: "Olaya" | "Malqa"; readonly total: number; readonly paid: boolean }; declare const orders: readonly Order[]; \`;
const is = (value, type) => \`const got = \${value}; const t: Same<typeof got, \${type}> = true; return t;\`;
const GROUPS = [
  { name: "lists", head: \`import { pluck, sumBy, sortBy, groupBy } from "./lists.ts";\`, right: [
    [\`pluck(orders, "total")\`, is(\`pluck(orders, "total")\`, "number[]")], [\`pluck(orders, "branch")\`, is(\`pluck(orders, "branch")\`, \`("Olaya" | "Malqa")[]\`)],
    [\`sumBy(orders, "total")\`, is(\`sumBy(orders, "total")\`, "number")], [\`sortBy(orders, "id", { order: "down" })\`, is(\`sortBy(orders, "id", { order: "down" })\`, "Order[]")],
    [\`groupBy(orders, "branch")\`, is(\`groupBy(orders, "branch")\`, \`Map<"Olaya" | "Malqa", Order[]>\`)],
  ], wrong: [
    ["pluck with a field that is not there", \`pluck(orders, "totl");\`], ["sumBy with a text", \`sumBy(orders, "id");\`], ["sumBy with true and false", \`sumBy(orders, "paid");\`], ["sumBy with a field that is not there", \`sumBy(orders, "totl");\`],
    ["sortBy with a field that is not there", \`sortBy(orders, "at");\`], ["sortBy with a bare true", \`sortBy(orders, "total", true);\`], ["sortBy with a word that we do not know", \`sortBy(orders, "total", { order: "desc" });\`], ["groupBy with a field that is not there", \`groupBy(orders, "city");\`],
  ] },
  { name: "results and ids", head: \`import { ok, fail, attempt, together, type Result } from "./result.ts"; import { orderId, branchId, type OrderId, type BranchId } from "./ids.ts"; declare const id: OrderId; declare const branch: BranchId;\`, right: [
    ["Result<number>", \`const t: Same<Result<number>, { readonly ok: true; readonly value: number } | { readonly ok: false; readonly error: string }> = true; return t;\`],
    ["attempt of a promise", is(\`await attempt(async () => 184)\`, "Result<number, Error>")], ["attempt of a plain value", is(\`await attempt(() => "x")\`, "Result<string, Error>")],
    ["ok and fail as a Result", \`const x = (good: boolean): Result<number> => good ? ok(5) : fail("no"); return x;\`], ["together", is(\`together([orderId("MK-1")])\`, "Result<OrderId[], string[]>")],
    ["an OrderId is a text", \`const x: string = id; return x.length;\`], ["orderId", is(\`orderId("MK-1")\`, "Result<OrderId>")], ["branchId", is(\`branchId("BR-07")\`, "Result<BranchId>")],
  ], wrong: [
    ["the value before asking about ok", \`return orderId("MK-1").value;\`], ["a text in place of an OrderId", \`const x: OrderId = "MK-1";\`], ["a BranchId in place of an OrderId", \`const x: OrderId = branch;\`],
    ["an OrderId in place of a BranchId", \`const x: BranchId = id;\`], ["changing a result", \`const x: Result<number> = ok(5); if (x.ok) x.value = 6;\`],
  ] },
  { name: "tools", head: \`import { retry, cached } from "./tools.ts"; const load = async (day: string, limit = 5): Promise<Order[]> => orders.slice(0, limit);\`, right: [
    ["retry", is(\`await retry(async attempt => attempt * 2)\`, "number")], ["cached keeps the parameters", is(\`cached(load, { keep: 1000 })\`, "(day: string, limit?: number) => Promise<Order[]>")],
  ], wrong: [["cached, with a number in place of the day", \`cached(load, { keep: 1000 })(20270102);\`], ["cached without a time", \`cached(load);\`], ["retry with an option that is not there", \`retry(async () => 1, { times: 3 });\`]] },
  { name: "the client", head: \`import { ApiError, makeClient } from "./client.ts"; import type { Result } from "./result.ts"; const call = makeClient({ "/price": (data: unknown): number => Number(data), "/day": (data: unknown): Order[] => [] }, { send: async () => new Response("") });\`, right: [
    ["/price", is(\`await call("/price", { coffee: "Decaf", bags: 2 })\`, "Result<number, ApiError>")], ["/day", is(\`await call("/day")\`, "Result<Order[], ApiError>")], ["the fields of an ApiError", \`const x = new ApiError("/price", 404, "gone"); const n: number = x.status; const p: string = x.path; return [n, p];\`],
  ], wrong: [["an address that is not there", \`call("/prices");\`], ["reading the value before asking about ok", \`(await call("/price")).value;\`], ["a question with an object in it", \`call("/price", { coffee: {} });\`], ["a new status for an error", \`new ApiError("/price", 404, "gone").status = 200;\`]] },
];
let messages;
function said() {
  if (messages) return messages;
  const room = join(here, ".check-types");
  rmSync(room, { recursive: true, force: true });
  mkdirSync(room);
  for (const name of [...FILES, "use.ts"]) cpSync(join(here, name), join(room, name));
  GROUPS.forEach(({ head, right, wrong }, i) => writeFileSync(join(room, \`zz\${i}.ts\`), [COMMON + head, ...[...right, ...wrong].map(([, code], n) => \`export async function t\${n}() { \${code} }\`)].join("\\n")));
  writeFileSync(join(room, "tsconfig.json"), JSON.stringify({ ...JSON.parse(readFileSync(join(here, "tsconfig.json"), "utf8")), include: ["*.ts"] }));
  const run = spawnSync(process.execPath, [tsc, "-p", room, "--pretty", "false"], { cwd: room, encoding: "utf8" });
  rmSync(room, { recursive: true, force: true });
  return messages = [...run.stdout.matchAll(/^(\\S+?\\.ts)\\((\\d+),\\d+\\): error (.*)$/gm)].map(([, file, line, text]) => ({ file, line: Number(line), text }));
}
const clean = text => text.replace(/^\\s*(import|export)\\b[^;]*?\\bfrom\\b.*$/gm, "").replace(/"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`|\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\//g, '""');

await check("types: TypeScript has no message, and use.ts fits", () => { const list = said().filter(one => !one.file.startsWith("zz")); return list.length ? \`\${list[0].file}:\${list[0].line}  \${list[0].text}   (\${list.length} in all)\` : ""; });
await check("types: no any, no ! and nothing that is switched off", () => all(FILES.map(name => {
  const text = readFileSync(join(here, name), "utf8"), code = clean(text);
  const bad = /@ts-(ignore|nocheck|expect-error)/.exec(text) ?? /\\bany\\b/.exec(code) ?? /[\\w)\\]]!(?!=)/.exec(code);
  return bad && \`\${name} has “\${bad[0]}”\`;
})));
await check("types: “as” only at the two doors in ids.ts", () => all(FILES.map(name => {
  const found = clean(readFileSync(join(here, name), "utf8")).match(/\\bas\\s+(?!const\\b)[\\w{[(]+/g) ?? [];
  return found.length > (name === "ids.ts" ? 2 : 0) && \`\${name} has \${found.length}: \${found.join(", ")}\`;
})));
await check("types: the options of tsconfig.json are still on", () => {
  const { compilerOptions } = JSON.parse(readFileSync(join(here, "tsconfig.json"), "utf8"));
  return all(["strict", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes", "noImplicitReturns"].map(name => compilerOptions[name] !== true && \`\${name} is off\`));
});
for (const [i, { name, right, wrong }] of GROUPS.entries()) {
  const mine = () => said().filter(one => one.file === \`zz\${i}.ts\`);
  await check(\`types of \${name}: what comes out\`, () => { const one = mine().find(one => one.line <= right.length + 1); return !one ? "" : one.line === 1 ? "a name or a type is missing: " + one.text : \`\${right[one.line - 2][0]}: \${one.text}\`; });
  await check(\`types of \${name}: what is refused\`, () => { const list = mine(); if (list.some(one => one.line === 1)) return "a name or a type is missing"; const passed = wrong.filter((_, n) => !list.some(one => one.line === n + right.length + 2)); return passed.length ? "TypeScript lets this through: " + passed.map(([name]) => name).join("; ") : ""; });
}

// ----- results and ids
await check("result: ok, fail and attempt", async () => {
  const bad = await attempt(() => JSON.parse("{oops")), late = await attempt(async () => { throw new RangeError("late"); }), text = await attempt(() => { throw "a text"; });
  return all(same(ok(0), { ok: true, value: 0 }, "ok(0)"), same(fail("no"), { ok: false, error: "no" }, "fail(\\"no\\")"), same(await attempt(() => 184), { ok: true, value: 184 }, "attempt of a value"), same(await attempt(async () => undefined), { ok: true, value: undefined }, "attempt of a promise of nothing"),
    !(bad.ok === false && bad.error instanceof SyntaxError) && "a broken JSON should be a result with a SyntaxError", !(late.ok === false && late.error instanceof RangeError) && "a promise that fails should be a result with its error", !(text.ok === false && text.error instanceof Error && text.error.message === "a text") && "a thrown text should become an Error with this message");
});
await check("result: together gives all the values, or all the errors", () => all(same(together([ok(3), ok(0), ok(1)]), ok([3, 0, 1]), "three good ones"), same(together([ok(3), fail("a"), ok(1), fail("b")]), fail(["a", "b"]), "two bad ones"), same(together([]), ok([]), "an empty list"), same(together([fail("")]), fail([""]), "an error that is an empty text")));
await check("ids: the two doors", () => all(
  ["MK-1", " mk-1042 ", "MK-9999999"].map(text => same(orderId(text), ok(text.trim().toUpperCase()), \`orderId(\${JSON.stringify(text)})\`)), same(branchId("br-07"), ok("BR-07"), "branchId(\\"br-07\\")"),
  ["", "1042", " mk-", "MK-", "MK-0", "MK-007", "MK-1.5", "MK-12345678", "MK-1 2", "BR-07", "XMK-1"].map(text => same(orderId(text), fail(\`"\${text}" is not an order number\`), \`orderId(\${JSON.stringify(text)})\`)),
  ["BR-7", " br-7", "BR-007", "MK-1", ""].map(text => same(branchId(text), fail(\`"\${text}" is not a branch number\`), \`branchId(\${JSON.stringify(text)})\`))));

// ----- lists
const frozen = list => Object.freeze(list.map(item => Object.freeze(item)));
const rows = frozen([{ id: "b", branch: "Olaya", total: 92 }, { id: "a", branch: "Malqa", total: 100 }, { id: "c", branch: "Olaya", total: 9 }, { id: "d", branch: "Airport", total: 92 }]);
const ids = list => list.map(item => item.id).join("");
await check("lists: pluck and sumBy", () => all(same(pluck(rows, "total"), [92, 100, 9, 92], "pluck"), same(pluck([], "total"), [], "pluck of an empty list"), same(sumBy(rows, "total"), 293, "sumBy"), same(sumBy([], "total"), 0, "sumBy of an empty list")));
await check("lists: sortBy, up and down", () => all(same(ids(sortBy(rows, "total")), "cbda", "sorted by total"), same(ids(sortBy(rows, "total", { order: "up" })), "cbda", "sorted by total, up"), same(ids(sortBy(rows, "total", { order: "down" })), "abdc", "sorted by total, down: b came before d, and stays before it"), same(ids(sortBy(rows, "id")), "abcd", "sorted by id"), same(ids(rows), "bacd", "your list after the sorting")));
await check("lists: groupBy keeps the order", () => { const groups = groupBy(rows, "branch"); return all(!(groups instanceof Map) && "groupBy should return a Map", same([...groups].map(([name, list]) => name + ":" + ids(list)), ["Olaya:bc", "Malqa:a", "Airport:d"], "the groups"), same(groupBy([], "x").size, 0, "the groups of an empty list"), same([...groupBy([{ n: 1 }, { n: "1" }], "n").keys()], [1, "1"], "the keys for 1 and \\"1\\"")); });

// ----- tools
const failing = (times, value = "done") => { const seen = []; return { seen, work: async attempt => { seen.push(attempt); if (seen.length <= times) throw new Error("no " + seen.length); return value; } }; };
const pauses = () => { const list = []; return { list, pause: async ms => { list.push(ms); } }; };
await check("tools: retry tries again, and waits twice as long each time", async () => {
  const a = failing(2), p = pauses(), b = failing(9), q = pauses(), first = await retry(a.work, { tries: 4, wait: 100, pause: p.pause }), last = await thrown(() => retry(b.work, { tries: 4, wait: 100, pause: q.pause }));
  return all(same(first, "done", "the value"), same(a.seen, [1, 2, 3], "the numbers that the work was given"), same(p.list, [100, 200], "the pauses"), same(b.seen.length, 4, "the number of tries"), same(last.error?.message, "no 4", "the error is the last one, and its message"), same(q.list, [100, 200, 400], "the pauses when all four fail"));
});
await check("tools: retry without options is three tries", async () => { const a = failing(2), b = failing(3); await retry(a.work); return all(same(a.seen.length, 3, "the number of tries"), !(await thrown(() => retry(b.work))).error && "it should give up after three"); });
await check("tools: retry asks whether it is worth it", async () => { const a = failing(9), p = pauses(), got = await thrown(() => retry(a.work, { tries: 5, again: error => error.message !== "no 2", pause: p.pause })); return all(same(a.seen.length, 2, "the number of tries"), same(got.error?.message, "no 2", "the message of the error"), same(p.list.length, 1, "the number of pauses")); });
await check("tools: a number of tries that makes no sense", async () => { const a = failing(0), list = []; for (const tries of [0, -1, 1.5, NaN]) { const { error } = await thrown(() => retry(a.work, { tries })); list.push(!(error instanceof RangeError) && \`tries: \${tries} should be a RangeError\`); } return all(list, same(a.seen.length, 0, "the number of calls")); });
await check("tools: cached asks once, until the time is over", async () => {
  let time = 1000, asked = 0; const get = cached(async (name, size = 1) => { asked++; return name + size; }, { keep: 500, now: () => time });
  const a = await get("x"), b = await get("x"); time = 1499; await get("x"); const before = asked; time = 1500; await get("x"); const after = asked; await get("x", 2); await get("y");
  return all(same([a, b], ["x1", "x1"], "the values"), same(before, 1, "how often it asked within the time"), same(after, 2, "how often it asked when the time was over"), same(asked, 4, "how often it asked with other parameters"));
});
await check("tools: cached, ten callers at the same time", async () => { let asked = 0; const get = cached(async () => { asked++; await new Promise(done => setTimeout(done, 20)); return asked; }, { keep: 1000 }); return all(same(await Promise.all(Array.from({ length: 10 }, () => get())), Array(10).fill(1), "the ten answers"), same(asked, 1, "how often it asked")); });
await check("tools: cached does not keep a failure", async () => { let asked = 0; const get = cached(async () => { if (++asked === 1) throw new Error("closed"); return "open"; }, { keep: 1000 }), first = await thrown(get); return all(same(first.error?.message, "closed", "the first answer"), same((await thrown(get)).value, "open", "the second answer")); });

// ----- the client
const json = value => new Response(JSON.stringify(value), { headers: { "content-type": "application/json" } });
function shop(...answers) { const urls = [], p = pauses(); const send = async url => { urls.push(url); const next = answers[Math.min(urls.length, answers.length) - 1]; if (next instanceof Error) throw next; return typeof next === "number" ? new Response("x", { status: next }) : json(next.json); }; const readers = { "/price": data => { if (typeof data !== "number") throw new TypeError("not a price"); return data; }, "/list": data => data }; return { urls, pauses: p.list, call: makeClient(readers, { send, wait: 10, pause: p.pause }) }; }
const error = (result, status, what) => all(result.ok !== false && \`\${what}: a result with ok: false was expected\`, !(result.error instanceof ApiError) && \`\${what}: the error should be an ApiError\`, same([result.error?.name, result.error?.status, result.error?.path], ["ApiError", status, "/price"], \`name, status and path for \${what}\`));
await check("client: a good answer goes through its reader", async () => { const s = shop({ json: 92 }); return all(same(await s.call("/price", { coffee: "House blend", bags: 2 }), ok(92), "the answer"), same(s.urls, ["/price?coffee=House+blend&bags=2"], "the address")); });
await check("client: without a question there is no ?", async () => { const s = shop({ json: [1] }); return all(same(await s.call("/list"), ok([1]), "the answer"), same(s.urls, ["/list"], "the address")); });
await check("client: a 404 is a result, and nobody asks again", async () => { const s = shop(404); return all(error(await s.call("/price"), 404, "a 404"), same(s.urls.length, 1, "how often it asked")); });
await check("client: a busy server is asked again", async () => { const s = shop(503, 429, { json: 5 }), t = shop(500); return all(same(await s.call("/price"), ok(5), "the answer after a 503 and a 429"), same(s.pauses, [10, 20], "the pauses"), error(await t.call("/price"), 500, "a server that stays broken"), same(t.urls.length, 3, "how often it asked")); });
await check("client: no network", async () => { const why = new TypeError("fetch failed"), s = shop(why), got = await s.call("/price"); return all(error(got, 0, "no network"), same(s.urls.length, 3, "how often it asked"), got.error.cause !== why && "the first error should be in cause"); });
await check("client: an answer that is not what was agreed on", async () => { const s = shop({ json: "92" }), got = await s.call("/price"); return all(error(got, 200, "a price that is a text"), same(s.urls.length, 1, "how often it asked"), same(got.error.cause?.message, "not a price", "the message of the cause")); });
await check("use.ts: the small program", () => { const run = spawnSync(process.execPath, [join(here, "use.ts")], { encoding: "utf8", timeout: 20_000 }); return all(run.status !== 0 && \`it stopped: \${run.stderr.trim().split("\\n").find(one => /Error/.test(one))}\`, same(run.stdout.trim().replaceAll("\\r", ""), readFileSync(join(here, "expected.txt"), "utf8").trim().replaceAll("\\r", ""), "what it prints")); });

console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.length && results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`npm run check` بلا رسالة، و`npm test` يقول `32 of 32`، و`npm start` يطبع ما في `expected.txt`.', '`npm run check` has no message, `npm test` says `32 of 32`, and `npm start` prints what is in `expected.txt`.'),
    B('كتبت في `use.ts` خطأ كتابة في اسم حقل، وخلطت رقمين، ونسيت `ok`، ورأيت رسالة في كل مرة، ثم تراجعت.', 'In `use.ts` you made a typing mistake in the name of a field, mixed up two ids, and forgot to ask about `ok`. Each gave a message, and you took them back.'),
    B('أضفت عنواناً ثانياً إلى القارئين في `use.ts`، وعرف `call` نوع جوابه بلا أي تعديل في المكتبة.', 'You added a second address to the readers in `use.ts`, and `call` knew the type of its answer without any change in the library.'),
    B('تشرح كل نوع في الملفات الخمسة بجملة واحدة.', 'You can explain each type in the five files in one sentence.'),
    B('استعملت ملفاً واحداً منها على الأقل في مشروع قديم لك، بدل النسخة التي كانت فيه.', 'You used at least one of the files in an old project of yours, in place of the copy that it had.'),
    B('حفظت المشروع في git، وكل ملف في التزام وحده.', 'The project is in git, with each file in a commit of its own.')
  ],
  solution: B('خمسة ملفات، ونحو 130 سطراً. و`result.ts` لا يستورد شيئاً.\n\n**ستة قرارات تستحق النظر:**\n\n- **‏`ok` تعيد `Result<T, never>`.** لا خطأ فيها، فتقول ذلك. و`never` تناسب أي نوع، فتُقبل القيمة حيث يُطلب `Result<number, string>` أو `Result<number, Error>`. ولو كتبت `Result<T, unknown>` لرُفضت في كل مكان.\n- **‏`sumBy` من الجهة الأخرى.** ‏`Record<Key, number>` تقول: أي عنصر فيه حقل بهذا الاسم وهو رقم. لا حلقة ولا شرط.\n- **‏`"down"` ليست `reverse`.** قلب القائمة يقلب المتساويين أيضاً. لذلك نقلب إشارة المقارنة، لا الناتج.\n- **‏`cached` تحفظ الوعد، لا القيمة.** فمن ينادي والطلب في الطريق يأخذ الوعد نفسه. ولو حفظنا القيمة بعد وصولها، لأرسل العشرة عشرة طلبات. وعند الفشل نحذفها، لكن فقط إن كانت ما زالت هي المحفوظة.\n- **‏`Readers<Answers>` تقرأ الخريطة بالعكس.** نعطيها القارئين، فتستنتج TypeScript نوع جواب كل عنوان. فلا تكتب خريطة للأنواع بجانب القارئين، ولا تحتاج إلى `as`.\n- **‏`call` لا ترمي لفشل متوقع، لكنها ترمي لخطأ منا.** ‏`tries: 0` خطأ في البرنامج، فيخرج `RangeError` ولا يختبئ في نتيجة.\n\n**وفي `Options`** نوع مشتق: ‏`Omit<RetryOptions, "again">`. فمن يستعمل العميل يختار عدد المحاولات، لا متى تُعاد: هذا قرار العميل.\n\n**وما لا تفعله:** لا تقرأ ترويسة `Retry-After` (كما في الأسبوع 14)، ولا توقف طلباً طال انتظاره، و`cached` لا تحذف القديم إلا حين يُطلب مرة أخرى. في خادم يعمل شهوراً هذا يكبر. أضف ما تحتاج إليه حين تحتاج إليه.',
        'Five files, and about 130 lines. `result.ts` imports nothing.\n\n**Six decisions are worth a look:**\n\n- **`ok` returns a `Result<T, never>`.** There is no error in it, and it says so. A `never` fits any type, so the value is taken where a `Result<number, string>` or a `Result<number, Error>` is wanted. With `Result<T, unknown>` it would be refused everywhere.\n- **`sumBy` from the other side.** `Record<Key, number>` says: any item that has a field of this name, and it is a number. There is no loop, and no question.\n- **`"down"` is not a `reverse`.** Turning the list round also turns round two that are equal. So we turn the sign of the comparison, and not the result.\n- **`cached` keeps the promise, and not the value.** Whoever calls while the request is on its way gets the same promise. If we kept the value after it came, the ten would send ten requests. After a failure we take it out, but only if it is still the one that is kept.\n- **`Readers<Answers>` reads the map backwards.** We give it the readers, and TypeScript works out the type of the answer for each address. So you write no map of types next to the readers, and need no `as`.\n- **`call` does not throw for an expected failure, but it does for a mistake of ours.** `tries: 0` is a mistake in the program, so a `RangeError` comes out, and does not hide in a result.\n\n**In `Options`** there is a derived type: `Omit<RetryOptions, "again">`. Whoever uses the client chooses how many tries, and not when to try again: that is for the client to decide.\n\n**And what it does not do:** it does not read the header `Retry-After` (as in week 14), it does not stop a request that takes too long, and `cached` drops what is old only when it is asked for again. On a server that runs for months this grows. Add what you need when you need it.'),
  solutionCode: `// ----- result.ts -----
export type Result<T, E = string> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const fail = <E>(error: E): Result<never, E> => ({ ok: false, error });

export async function attempt<T>(work: () => T | Promise<T>): Promise<Result<T, Error>> {
  try {
    return ok(await work());
  } catch (error) {
    return fail(error instanceof Error ? error : new Error(String(error)));
  }
}

export function together<T, E>(results: readonly Result<T, E>[]): Result<T[], E[]> {
  const values: T[] = [], errors: E[] = [];
  for (const result of results) {
    if (result.ok) values.push(result.value);
    else errors.push(result.error);
  }
  return errors.length > 0 ? fail(errors) : ok(values);
}

// ----- lists.ts -----
export function pluck<T, Key extends keyof T>(items: readonly T[], key: Key): T[Key][] {
  return items.map(item => item[key]);
}

export function sumBy<Key extends string>(items: readonly Readonly<Record<Key, number>>[], key: Key): number {
  return items.reduce((sum, item) => sum + item[key], 0);
}

export function sortBy<T>(items: readonly T[], key: keyof T, { order = "up" }: { order?: "up" | "down" } = {}): T[] {
  const sign = order === "up" ? 1 : -1;
  return items.toSorted((a, b) => a[key] < b[key] ? -sign : a[key] > b[key] ? sign : 0);
}

export function groupBy<T, Key extends keyof T>(items: readonly T[], key: Key): Map<T[Key], T[]> {
  const groups = new Map<T[Key], T[]>();
  for (const item of items) {
    const group = groups.get(item[key]);
    if (group) group.push(item);
    else groups.set(item[key], [item]);
  }
  return groups;
}

// ----- ids.ts -----
import { fail, ok, type Result } from "./result.ts";

type Brand<T, Name extends string> = T & { readonly __brand: Name };
export type OrderId = Brand<string, "OrderId">;
export type BranchId = Brand<string, "BranchId">;

export function orderId(text: string): Result<OrderId> {
  const clean = text.trim().toUpperCase();
  return /^MK-[1-9]\\d{0,6}$/.test(clean) ? ok(clean as OrderId) : fail(\`"\${text}" is not an order number\`);
}

export function branchId(text: string): Result<BranchId> {
  const clean = text.trim().toUpperCase();
  return /^BR-\\d{2}$/.test(clean) ? ok(clean as BranchId) : fail(\`"\${text}" is not a branch number\`);
}

// ----- tools.ts -----
import { setTimeout as sleep } from "node:timers/promises";

export type RetryOptions = {
  readonly tries?: number;
  readonly wait?: number;
  readonly again?: (error: unknown) => boolean;
  readonly pause?: (ms: number) => Promise<unknown>;
};

export async function retry<T>(work: (attempt: number) => T | Promise<T>, options: RetryOptions = {}): Promise<T> {
  const { tries = 3, wait = 0, again = () => true, pause = ms => sleep(ms) } = options;
  if (!Number.isInteger(tries) || tries < 1) throw new RangeError("tries should be a whole number from 1, and is " + tries);
  for (let attempt = 1; ; attempt++) {
    try {
      return await work(attempt);
    } catch (error) {
      if (attempt >= tries || !again(error)) throw error;
      await pause(wait * 2 ** (attempt - 1));
    }
  }
}

export function cached<Args extends readonly unknown[], T>(
  work: (...args: Args) => Promise<T>,
  { keep, now = Date.now }: { keep: number; now?: () => number },
): (...args: Args) => Promise<T> {
  const kept = new Map<string, { until: number; value: Promise<T> }>();
  return (...args) => {
    const key = JSON.stringify(args), old = kept.get(key);
    if (old && now() < old.until) return old.value;
    const entry = { until: now() + keep, value: work(...args) };
    kept.set(key, entry);
    entry.value.catch(() => { if (kept.get(key) === entry) kept.delete(key); });
    return entry.value;
  };
}

// ----- client.ts -----
import { fail, ok, type Result } from "./result.ts";
import { retry, type RetryOptions } from "./tools.ts";

export class ApiError extends Error {
  readonly path: string;
  readonly status: number;
  constructor(path: string, status: number, what: string, options?: ErrorOptions) {
    super(\`\${path}: \${what}\`, options);
    this.name = "ApiError";
    this.path = path;
    this.status = status;
  }
}
const worthIt = (error: unknown): boolean =>
  error instanceof ApiError && (error.status === 0 || error.status === 429 || error.status >= 500);

type Readers<Answers> = { readonly [Path in keyof Answers]: (data: unknown) => Answers[Path] };
type Options = Omit<RetryOptions, "again"> & { readonly send: (url: string) => Promise<Response> };

export function makeClient<Answers>(readers: Readers<Answers>, { send, ...options }: Options) {
  async function once<Path extends keyof Answers & string>(path: Path, url: string): Promise<Answers[Path]> {
    const response = await send(url).catch((cause: unknown) => { throw new ApiError(path, 0, "no answer", { cause }); });
    if (!response.ok) throw new ApiError(path, response.status, "answered " + response.status);
    try {
      return readers[path](await response.json());
    } catch (cause) {
      throw new ApiError(path, response.status, "an answer that we cannot read", { cause });
    }
  }
  return async function call<Path extends keyof Answers & string>(path: Path, ask: Readonly<Record<string, string | number>> = {}): Promise<Result<Answers[Path], ApiError>> {
    const query = new URLSearchParams(Object.entries(ask).map(([name, value]) => [name, String(value)])).toString();
    try {
      return ok(await retry(() => once(path, query === "" ? path : \`\${path}?\${query}\`), { ...options, again: worthIt }));
    } catch (error) {
      if (error instanceof ApiError) return fail(error);
      throw error;
    }
  };
}`,
  pitfalls: [
    B('تكتب الأنواع بعد الكود. فتصف ما كتبته، لا ما أردته. ابدأ بسطر الدالة وحده.', 'Writing the types after the code. Then they describe what you wrote, and not what you wanted. Begin with just the line of the function.'),
    B('تضع `as` لتُسكت رسالة داخل دالة عامة. الرسالة غالباً تقول إن النوع العام في المكان الخطأ.', 'Putting an `as` to make a message in a generic function be quiet. Mostly the message says that the generic type is in the wrong place.'),
    B('‏`if (result.value)` بدل `if (result.ok)`. الصفر والنص الفارغ قيمتان صحيحتان.', 'Asking `if (result.value)` in place of `if (result.ok)`. A zero and an empty text are good values.'),
    B('تعيد المحاولة لكل خطأ. الرد 404 سيبقى 404، وجواب مكسور سيبقى مكسوراً، وأنت تزعج الخادم.', 'Trying again after each error. A 404 will stay a 404, a broken answer stays broken, and you trouble the server.'),
    B('تختبر الأنواع بالنظر فقط. نوع صار `any` يبدو سليماً، ولا يرفض شيئاً. اكتب السطر الذي يجب أن يُرفض.', 'Testing types just by looking. A type that became `any` looks fine, and refuses nothing. Write the line that has to be refused.'),
    B('تبني كل ما قد تحتاج إليه يوماً. المكتبة التي لها أربع دوال مفهومة تُستعمل، والتي لها أربعون تُنسخ منها دالة.', 'Building all that you may need one day. A library with four clear functions is used. From one with forty, people copy a function.')
  ],
  test: [
    Q(B('ما نوع `first`؟\n\n```ts\n\nfunction head<T>(items: readonly T[]): T | undefined { return items[0]; }\nconst first = head(["Olaya", "Malqa"]);\n\n```', 'What is the type of `first`?\n\n```ts\n\nfunction head<T>(items: readonly T[]): T | undefined { return items[0]; }\nconst first = head(["Olaya", "Malqa"]);\n\n```'), [
      '`string | undefined`',
      '`T | undefined`',
      '`unknown`',
      '`"Olaya" | "Malqa"`'
    ], B('‏`T` تُعرف من القائمة عند النداء: ‏`string`. وقد تكون القائمة فارغة.', '`T` becomes known from the list at the call: `string`. And the list may be empty.')),
    Q(B('متى لا تحتاج الدالة إلى نوع عام؟', 'When does a function not need a generic type?'), [
      B('حين يظهر `T` مرة واحدة فقط', 'when `T` shows up only once'),
      B('حين تأخذ الدالة قائمة', 'when the function takes a list'),
      B('حين يكون الجواب وعداً', 'when the answer is a promise'),
      B('حين يكون لها وسيطان أو ثلاثة', 'when it has two parameters')
    ], B('النوع العام رابط بين مكانين. إن لم يكن هناك مكان ثانٍ فاكتب `unknown` أو النوع نفسه.', 'A generic type is a link between two places. If there is no second place, write `unknown` or the type itself.')),
    Q(B('ماذا تعني `<T extends { id: string }>`؟', 'What does `<T extends { id: string }>` mean?'), [
      B('أي نوع، بشرط أن فيه `id` نصاً', 'any type, as long as it has a text `id`'),
      B('نوع جديد نسخته من `id`', 'a new type that is copied from the type of `id`'),
      B('النوع `{ id: string }` بالضبط', 'exactly the type `{ id: string }`'),
      B('أي نوع ليس فيه `id`', 'any type that does not have an `id`')
    ], B('هذا شرط. ومن ينادي يحتفظ بنوعه الكامل، ومعه كل حقوله الأخرى.', 'It is a condition. The caller keeps the full type, with all its other fields.')),
    Q(B('دالة أعادت `items[0]` من نوع `{ id: string }` بدل `T`. ماذا خسر من ينادي؟', 'A function returns `items[0]` as `{ id: string }` in place of `T`. What did the caller lose?'), [
      B('أنواع باقي الحقول', 'the types of the other fields'),
      B('قيم باقي الحقول عند التشغيل', 'the values of the other fields'),
      B('الحقل `id` نفسه', 'the field `id` itself'),
      B('سرعة الدالة', 'the speed of the function')
    ], B('القيمة كاملة وقت التشغيل، لكن النوع نسي ما عدا `id`. ومع `T` يبقى كل شيء.', 'The value is complete at run time, but the type forgot all but the `id`. With `T` everything stays.')),
    Q(B('أي نوع تعطيه `Pick<Order, "id" | "total">`؟', 'Which type does `Pick<Order, "id" | "total">` give?'), [
      B('فيه هذان الحقلان وحدهما', 'one with only these two fields'),
      B('فيه كل حقول `Order` إلا هذين', 'one with all the fields but these two'),
      B('‏`"id" | "total"`', '`"id" | "total"`'),
      B('فيه أحد الحقلين فقط', 'one with either of the two')
    ], B('‏`Pick` تُبقي، و`Omit` تحذف. وكلتاهما لحقول كائن.', '`Pick` keeps, and `Omit` leaves out. Both are for the fields of an object.')),
    Q(B('أُضيف `branch` إلى `Order`، فظهرت رسالة في نموذج الطلب الجديد. لماذا هذا جيد؟', '`branch` was added to `Order`, and a message came up at the form for a new order. Why is that good?'), [
      B('لأن النموذج كان سينسى الفرع بصمت', 'the form would have forgotten it in silence'),
      B('لأن الرسائل تجعل البرنامج أسرع', 'messages make the program faster'),
      B('لأن النوعين كُتبا كل واحد بيده', 'the two types were each written by hand'),
      B('لأن الحقل يُضاف إلى النموذج وحده', 'the new field is now added to the form by itself')
    ], B('النوع المشتق يتبع الأصل. ولو كان منسوخاً لما عرف أحد.', 'A derived type follows the original. If it were a copy, nobody would know.')),
    Q(B('كيف يصير `order` بعد هذا؟\n\n```ts\n\nconst order = { id: "MK-1", note: "ring" };\nconst patch: { note?: string } = { note: undefined };\nconsole.log({ ...order, ...patch });\n\n```', 'What does `order` look like after this?\n\n```ts\n\nconst order = { id: "MK-1", note: "ring" };\nconst patch: { note?: string } = { note: undefined };\nconsole.log({ ...order, ...patch });\n\n```'), [
      '`{ id: "MK-1", note: undefined }`',
      '`{ id: "MK-1", note: "ring" }`',
      '`{ id: "MK-1" }`',
      '`{ id: undefined, note: undefined }`'
    ], B('النشر ينسخ المفتاح ولو كانت قيمته `undefined`. لذلك نحذفها قبله.', 'The spread copies the key even when its value is `undefined`. So we take those out first.')),
    Q(B('ما الذي لا تفحصه `Omit<Order, "totl">`؟', 'What does `Omit<Order, "totl">` not check?'), [
      B('أن الحقل موجود في `Order`', 'that the field exists in `Order`'),
      B('أن `Order` نوع معروف في الملف', 'that `Order` is a type that it knows'),
      B('أن الاسم نص', 'that the name is a text'),
      B('أن الناتج كائن', 'that the result is an object')
    ], B('فخطأ الكتابة لا يحذف شيئاً، بصمت. ‏`Without` بشرط `keyof T` تصلح ذلك.', 'So a typing mistake leaves nothing out, in silence. A `Without` with the condition `keyof T` mends that.')),
    Q(B('تريد كل كلمات `Status` إلا `"done"`. ماذا تكتب؟', 'You want all the words of `Status` but `"done"`. What do you write?'), [
      '`Exclude<Status, "done">`',
      '`Omit<Status, "done">`',
      '`Extract<Status, "done">`',
      '`Status - "done"`'
    ], B('‏`Exclude` لاختيارات اتحاد. و`Omit` لحقول كائن، فلا تناسب هنا.', '`Exclude` is for the choices of a union. `Omit` is for the fields of an object, and does not fit here.')),
    Q(B('كيف تأخذ نوع ما تعيده `loadDay` بعد الانتظار؟', 'How do you get the type of what `loadDay` gives after waiting?'), [
      '`Awaited<ReturnType<typeof loadDay>>`',
      '`ReturnType<Awaited<loadDay>>`',
      '`typeof await loadDay()`',
      '`Promise<typeof loadDay>`'
    ], B('من الداخل: نوع الدالة، ثم ما تعيده، ثم ما داخل الوعد.', 'From the inside: the type of the function, what it returns, and what is in the promise.')),
    Q(B('متى **لا** تشتق نوعاً من آخر؟', 'When do you **not** derive one type from another?'), [
      B('حين يتشابهان اليوم صدفة', 'when they are alike today by chance'),
      B('حين يكون في الأصل حقول كثيرة', 'when the original has many fields'),
      B('حين يكونان في ملفين', 'when they are in two files'),
      B('حين يُستعمل كل منهما كثيراً', 'when both are used often')
    ], B('السؤال: إن تغيّر الأول، فهل أريد أن يتغير الثاني معه؟', 'The question is: if the first one changes, do I want the second to change with it?')),
    Q(B('ما النوع `X`؟\n\n```ts\n\ntype Order = { id: string; items: { name: string; bags: number }[] };\ntype X = Order["items"][number]["bags"];\n\n```', 'What is the type `X`?\n\n```ts\n\ntype Order = { id: string; items: { name: string; bags: number }[] };\ntype X = Order["items"][number]["bags"];\n\n```'), [
      '`number`',
      '`number[]`',
      '`{ name: string; bags: number }`',
      '`string | number`'
    ], B('نأخذ القائمة، ثم نوع عنصر منها، ثم نوع حقل فيه.', 'The list, then an item of it, and then one of its fields.')),
    Q(B('دالة ترتّب حسب حقل. أي نوع للوسيط `key` يرفض خطأ الكتابة؟', 'A function sorts by a field. Which type of the parameter `key` refuses a typing mistake?'), [
      '`keyof T`',
      '`string`',
      '`T[string]`',
      '`typeof T`'
    ], B('‏`keyof T` أسماء حقول هذا النوع وحدها. و`string` تقبل كل نص.', '`keyof T` is only the names of the fields of this type. A `string` takes any text.')),
    Q(B('كتبت قائمة بالفروع، واشتققت منها النوع، فقبل `"Jeddah"` بلا رسالة. ما الذي نُسي؟', 'You wrote a list of branches, and derived the type. It takes `"Jeddah"` without a message. What was forgotten?'), [
      '`as const`',
      '`readonly`',
      '`keyof`',
      '`extends`'
    ], B('بدونها القائمة `string[]`، وعنصرها أي نص. وهذا أخطر من رسالة.', 'Without it the list is a `string[]`, and its item is any text. That is worse than a message.')),
    Q(B('لماذا يُرفض السطر الأخير؟\n\n```ts\n\nconst totals: Record<"Olaya" | "Malqa", number> = { Olaya: 5, Malqa: 7 };\nfor (const key of Object.keys(totals)) console.log(totals[key]);\n\n```', 'Why is the last line refused?\n\n```ts\n\nconst totals: Record<"Olaya" | "Malqa", number> = { Olaya: 5, Malqa: 7 };\nfor (const key of Object.keys(totals)) console.log(totals[key]);\n\n```'), [
      B('‏`key` من نوع `string`، لا اسم فرع', '`key` is a `string`, and not a branch'),
      B('‏`totals` للقراءة فقط', '`totals` is for reading only'),
      B('الحلقة تحتاج إلى `await` قبل القراءة', 'the loop needs an `await` before it reads'),
      B('‏`Record` لا تُقرأ في حلقة', 'a `Record` cannot be read in a loop')
    ], B('الكائن قد يحمل حقولاً زائدة. مُرّ على قائمة الفروع بدلاً منه.', 'The object may carry additional fields. Walk through the list of branches in place of it.')),
    Q(B('في `send<Name extends keyof Messages>(name: Name, data: Messages[Name])`، ماذا يقرر نوع `data`؟', 'In `send<Name extends keyof Messages>(name: Name, data: Messages[Name])`, what decides the type of `data`?'), [
      B('الاسم الذي كُتب في هذا النداء', 'the name written in this call'),
      B('أول رسالة في `Messages`', 'the first message in `Messages`'),
      B('الحقول المشتركة بين الرسائل', 'the fields that all messages share'),
      B('البيانات التي أُرسلت في النداء السابق', 'what was sent in the call before')
    ], B('‏`Name` تصير الكلمة نفسها، فيُؤخذ نوع بياناتها وحدها من الخريطة.', '`Name` becomes the very word, so only the type of its data is taken from the map.')),
    Q(B('ماذا ينقص؟\n\n```ts\n\ntype Row = { name: string; bags: number };\ntype Titles = { [Key in keyof Row]: string };\nconst titles: Titles = { name: "Coffee" };\n\n```', 'What is missing?\n\n```ts\n\ntype Row = { name: string; bags: number };\ntype Titles = { [Key in keyof Row]: string };\nconst titles: Titles = { name: "Coffee" };\n\n```'), [
      B('عنوان للحقل `bags`', 'a title for the field `bags`'),
      B('نوع القيمة `"Coffee"`', 'the type of the value `"Coffee"`'),
      B('الكلمة `Key` في الكائن', 'the word `Key` in the object'),
      B('لا شيء، فالسطر سليم', 'nothing, the line is fine')
    ], B('الحلقة تطلب نصاً لكل حقل في `Row`، وهنا نُسي واحد.', 'The loop asks for a text for each field of `Row`, and here one is left out.')),
    Q(B('ماذا تفعل `-?` في نوع محوّل؟', 'What does a `-?` do in a mapped type?'), [
      B('تجعل كل حقل واجباً', 'it makes each field needed'),
      B('تجعل كل حقل اختيارياً', 'it lets each field be missing'),
      B('تحذف الحقول الاختيارية', 'it leaves out the optional fields'),
      B('تجعل القيم سالبة', 'it makes the values negative')
    ], B('تزيل علامة الاستفهام. وهكذا كُتبت `Required`.', 'It takes the question mark away. That is how `Required` is written.')),
    Q(B('ما النوع `A`؟\n\n```ts\n\ntype Inside<T> = T extends Promise<infer Value> ? Value : T;\ntype A = Inside<Promise<number> | string>;\n\n```', 'What is the type `A`?\n\n```ts\n\ntype Inside<T> = T extends Promise<infer Value> ? Value : T;\ntype A = Inside<Promise<number> | string>;\n\n```'), [
      '`string | number`',
      '`number`',
      '`Promise<number>`',
      '`never`'
    ], B('يُسأل كل اختيار وحده: من الوعد نأخذ `number`، و`string` تبقى كما هي.', 'Each choice is asked by itself: out of the promise comes `number`, and `string` stays as it is.')),
    Q(B('قرأت طلباً من `localStorage`. ما نوع الحقل الذي كان `Date`؟', 'You read an order from `localStorage`. What has become of the field that was a `Date`?'), [
      B('نص', 'a text'),
      B('‏`Date` كما كان', 'a `Date` as before'),
      B('رقم', 'a number'),
      B('‏`undefined`', '`undefined`')
    ], B('‏JSON لا يعرف التواريخ. النوع `Json<Order>` يقول ذلك قبل أن تسقط الصفحة.', 'JSON knows no dates. The type `Json<Order>` says so before the page fails.')),
    Q(B('أي نص يقبله النوع `` `MK-${number}` `` ولا تريده أنت؟', 'Which text does the type `` `MK-${number}` `` take, although you do not want it?'), [
      '`"MK-1.5"`',
      '`"MK-"`',
      '`"mk-15"`',
      '`"MK-5a"`'
    ], B('‏1.5 رقم أيضاً. للشكل الدقيق تحتاج إلى تعبير نمطي وقت التشغيل.', '1.5 is a number as well. For the exact pattern you need a regular expression at run time.')),
    Q(B('كيف تختبر أن خطأ ما يُرفض؟', 'How do you test that a mistake is refused?'), [
      B('أكتبه تحت `// @ts-expect-error`', 'I write it below `// @ts-expect-error`'),
      B('أكتبه تحت `// @ts-ignore`', 'I write it below `// @ts-ignore`'),
      B('أضعه في `try`، وأنظر إلى `catch`', 'I put it into a `try`, and look at the `catch`'),
      B('أنتظر حتى يكتبه أحد', 'I wait until somebody writes it')
    ], B('إن قُبل السطر يوماً، صار التعليق نفسه خطأ، فتعرف أن الحماية سقطت.', 'If the line is accepted one day, the comment itself becomes an error, and you know that the guard is gone.')),
    Q(B('رسالة تقول إن قيمتك لا تناسب `never`. أين تبحث؟', 'A message says that your value does not fit `never`. Where do you look?'), [
      B('عن سؤال في النوع كان جوابه لا', 'for a question answered with no'),
      B('عن قيمة `null` في البيانات', 'for a `null` in the data'),
      B('عن ملف نُسي استيراده في أول الكود', 'for a file that was not imported'),
      B('عن إصدار Node', 'for the version of Node')
    ], B('غالباً فرع `: never` في نوع شرطي، لأن ما أُعطي له لم يناسب الشكل.', 'It is mostly the branch `: never` of a conditional type, because what it was given did not fit the pattern.')),
    Q(B('نوع من أربعين سطراً، ولا أحد غير كاتبه يستطيع تعديله. ما الأفضل؟', 'A type has forty lines, and nobody but its author can change it. What is best?'), [
      B('أنواع مكتوبة بيدك، أطول وأوضح', 'types by hand, longer and clearer'),
      B('تعليق فوقه يقول لمن يأتي: لا تلمسه', 'a comment above it: do not touch'),
      B('‏`any` فوقه حتى يعود كاتبه', 'an `any` over it until the author is back'),
      B('نقله إلى ملف آخر وحده', 'moving it to another file by itself')
    ], B('النوع لمن يقرؤه بعدك. والتكرار الواضح أرخص من ذكاء لا يُلمس.', 'A type is for those who read it after you. Clear repetition is cheaper than cleverness that nobody dares to touch.')),
    Q(B('ما أول ما يعمل عند `new ApiError("gone", 404)`؟\n\n```ts\n\nclass ApiError extends Error {\n  readonly status: number;\n  constructor(message: string, status: number) {\n    super(message);\n    this.status = status;\n  }\n}\n\n```', 'What runs first at `new ApiError("gone", 404)`?\n\n```ts\n\nclass ApiError extends Error {\n  readonly status: number;\n  constructor(message: string, status: number) {\n    super(message);\n    this.status = status;\n  }\n}\n\n```'), [
      B('ما يفعله `Error`، عند `super`', 'what `Error` does, at `super`'),
      B('حفظ الرقم في `this.status`', 'keeping the number in `this.status`'),
      B('طباعة الرسالة على الشاشة', 'printing the message on the screen'),
      B('رمي الخطأ إلى أقرب `catch` فوقه', 'throwing the error to the next `catch`')
    ], B('ولا يُرمى شيء: الكائن يُصنع فقط. الرمي عمل `throw`.', 'And nothing is thrown: the object is only made. Throwing is the work of `throw`.')),
    Q(B('أين تضع ما يحتاج إليه الكود ليقرر بعد الخطأ؟', 'Where do you put what code needs to decide after an error?'), [
      B('في حقول الخطأ', 'in fields of the error'),
      B('في نص الرسالة', 'in the text of the message'),
      B('في متغير عام', 'in a global variable'),
      B('في اسم الملف', 'in the name of the file')
    ], B('الرسالة للناس وتتغير. والحقل له نوع، فتعرفه TypeScript.', 'The message is for people, and changes. A field has a type, so TypeScript knows it.')),
    Q(B('التقطت خطأ لا تعرفه. ماذا تفعل به؟', 'You caught an error that you do not know. What do you do with it?'), [
      B('أعيد رميه', 'I throw it again'),
      B('أتجاهله', 'I ignore it'),
      B('أعيد قيمة فارغة', 'I return an empty value'),
      B('أعتبره 404', 'I take it for a 404')
    ], B('قد يكون خطأ في كودك. ولو أخفيته، لصار «لا يوجد طلب» جواباً لكل شيء.', 'It may be a mistake in your code. If you hide it, “no such order” becomes the answer to everything.')),
    Q(B('أي حالة تناسبها نتيجة `Result`، لا رمي خطأ؟', 'Which case suits a `Result`, and not a thrown error?'), [
      B('كمية كتبها الزبون خطأ', 'an amount that a customer wrote wrongly'),
      B('إعداد ناقص عند بدء البرنامج', 'a setting that is missing at the start'),
      B('حالة كان يجب ألا تحدث أبداً', 'a case that should never have happened'),
      B('نفاد ذاكرة الجهاز', 'a computer that has no memory left')
    ], B('متوقعة كل يوم، ومن ينادي يعرف ماذا يفعل. الباقي لا يمكن الإكمال بعده.', 'It is expected every day, and the caller knows what to do. After the others the program cannot go on.')),
    Q(B('لماذا يسأل الكود `if (result.ok)`، لا `if (result.value)`؟', 'Why does code ask `if (result.ok)`, and not `if (result.value)`?'), [
      B('لأن الصفر والنص الفارغ نجاح أيضاً', 'a zero and an empty text are a success too'),
      B('لأن `ok` تُقرأ أسرع من `value`', '`ok` is read faster than a `value`'),
      B('لأن `value` تُحذف مع الأنواع وقت التشغيل', '`value` is taken away with the types at run time'),
      B('لأن `ok` نص، والقيمة رقم', '`ok` is a text, and the value a number')
    ], B('و`ok` هي ما يضيّق النوع. وقبل السؤال عنها لا توجد `value` أصلاً.', 'And `ok` is what narrows the type. Before asking about it, there is no `value` at all.')),
    Q(B('ماذا يضيف الختم `{ readonly __brand: "OrderId" }` وقت التشغيل؟', 'What does the stamp `{ readonly __brand: "OrderId" }` add at run time?'), [
      B('لا شيء', 'nothing'),
      B('حقلاً مخفياً', 'a hidden field'),
      B('فحصاً لكل نداء', 'a check at each call'),
      B('بضع ملّي ثوانٍ', 'a few milliseconds')
    ], B('يُحذف مع باقي الأنواع. والفحص الحقيقي في الباب الذي يختم.', 'It goes away with the other types. The real check is at the door that stamps.')),
    Q(B('أين يستحق الختم ثمنه؟', 'Where is a stamp worth its price?'), [
      B('رقم طلب ورقم زبون يُمرران معاً', 'an order id next to a customer id'),
      B('ملاحظة يكتبها الزبون', 'a note that a customer writes'),
      B('عنوان يظهر في صفحة واحدة من الموقع', 'a title that shows on only one page'),
      B('عداد داخل دالة قصيرة', 'a counter in a short function')
    ], B('حيث يتشابه اثنان ويؤدي الخلط بينهما إلى ضرر حقيقي، كحذف السجل الخطأ.', 'Where two look alike, and mixing them up does real harm, such as deleting the wrong record.')),
    Q(B('أي نداء يشرح نفسه؟', 'Which call explains itself?'), [
      '`send(order, { channel: "email" })`',
      '`send(order, true, false)`',
      '`send(order, 1)`',
      '`send(order, null, null, true, false)`'
    ], B('للاختيار اسم وكلمة، فلا تحتاج إلى فتح ملف الدالة.', 'The choice has a name and a word, so you need not open the file of the function.')),
    Q(B('طلب فيه `isSent: false` و`isDelivered: true`. كيف تمنع هذه الحالة؟', 'An order has `isSent: false` and `isDelivered: true`. How do you prevent this case?'), [
      B('حقل `status` واحد بكلمات', 'one field `status` with words'),
      B('تعليق واضح فوق الحقلين', 'a comment above the two fields'),
      B('حقل ثالث اسمه `isValid`', 'a third field called `isValid`'),
      B('جعل الحقلين اختياريين', 'letting both fields be missing')
    ], B('اثنان من الصح والخطأ أربع حالات، وواحدة منها مستحيلة. الكلمات تعدّ الحقيقي فقط.', 'Two booleans are four cases, and one is impossible. Words list only the real ones.')),
    Q(B('لماذا لا يكفي هذا العميل؟\n\n```ts\n\nasync function getOrder(id: string): Promise<Order> {\n  const response = await fetch("/orders/" + id);\n  return await response.json() as Order;\n}\n\n```', 'Why is this client not enough?\n\n```ts\n\nasync function getOrder(id: string): Promise<Order> {\n  const response = await fetch("/orders/" + id);\n  return await response.json() as Order;\n}\n\n```'), [
      B('لا أحد يفحص ما وصل فعلاً', 'nobody checks what really came'),
      B('‏`fetch` لا تعمل مع الأنواع', '`fetch` does not work with types'),
      B('الوعد يجب أن يكون `Promise<any>`', 'the promise has to be a `Promise<any>`'),
      B('‏`as` تبطئ قراءة JSON', 'the `as` slows down reading JSON')
    ], B('لا فحص لـ`response.ok`، ولا للشكل. و`as` تعد بما لا تعرفه.', 'There is no check of `response.ok`, and none of the shape. The `as` promises what it does not know.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nconst groupBy = <T, K>(items: readonly T[], key: (item: T) => K): Map<K, T[]> => {\n  const groups = new Map<K, T[]>();\n  for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);\n  return groups;\n};\nconsole.log([...groupBy([5, 8, 11, 4], n => n % 2 === 0).keys()].join(" "));\n\n```', 'What does this code print? (one line)\n\n```ts\n\nconst groupBy = <T, K>(items: readonly T[], key: (item: T) => K): Map<K, T[]> => {\n  const groups = new Map<K, T[]>();\n  for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);\n  return groups;\n};\nconsole.log([...groupBy([5, 8, 11, 4], n => n % 2 === 0).keys()].join(" "));\n\n```'), ['false true'], B('المفتاح الأول من أول عنصر: 5 فردي، فهو `false`.', 'The first key comes from the first item: 5 is odd, so it is `false`.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Options = { order?: "up" | "down" };\nconst sorted = (list: readonly number[], { order = "up" }: Options = {}): number[] =>\n  list.toSorted((a, b) => order === "up" ? a - b : b - a);\nconsole.log(sorted([92, 184, 9], { order: "down" }).join(","));\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Options = { order?: "up" | "down" };\nconst sorted = (list: readonly number[], { order = "up" }: Options = {}): number[] =>\n  list.toSorted((a, b) => order === "up" ? a - b : b - a);\nconsole.log(sorted([92, 184, 9], { order: "down" }).join(","));\n\n```'), ['184,92,9'], B('المقارنة `b - a` تضع الأكبر أولاً، والقائمة الأصلية لا تتغير.', 'The comparison `b - a` puts the biggest first, and the original list does not change.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Result<T> = { ok: true; value: T } | { ok: false; error: string };\nconst bags = (text: string): Result<number> =>\n  /^\\d+$/.test(text) ? { ok: true, value: Number(text) } : { ok: false, error: "no number" };\nconst results = ["2", "two", "0"].map(bags);\nconsole.log(results.filter(result => result.ok).length);\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Result<T> = { ok: true; value: T } | { ok: false; error: string };\nconst bags = (text: string): Result<number> =>\n  /^\\d+$/.test(text) ? { ok: true, value: Number(text) } : { ok: false, error: "no number" };\nconst results = ["2", "two", "0"].map(bags);\nconsole.log(results.filter(result => result.ok).length);\n\n```'), ['2'], B('‏`"0"` نجاح أيضاً، لأننا نسأل عن `ok`، لا عن القيمة.', 'The `"0"` is a success too, as we ask about `ok`, and not about the value.'), {}),
    T(B('أي أداة تجعل كل حقول النوع قد تغيب؟', 'Which tool lets each field of a type be missing?'), ['Partial'], B('مناسبة للتعديل: يُرسل ما تغيّر فقط. وعكسها `Required`.', 'It is right for a change: only what changed is sent. Its opposite is `Required`.'), {}),
    T(B('أي كلمة تعطي أسماء حقول نوع، كاتحاد؟', 'Which word gives the names of the fields of a type, as a union?'), ['keyof'], B('ومع قيمة نكتب `keyof typeof`، فنأخذ نوع القيمة أولاً.', 'For a value we write `keyof typeof`, so that we take the type of the value first.'), {}),
    T(B('أكمل الخيار الذي يحفظ الخطأ الأصلي: ‏`new ApiError("…", 500, { ___: error })`.', 'Complete the option that keeps the first error: `new ApiError("…", 500, { ___: error })`.'), ['cause'], B('فمن يقرأ السجل يرى ما حدث أولاً، لا ما غلّفته أنت فقط.', 'So whoever reads the log sees what happened first, and not only what you wrapped it in.'), {}),
    O(B('رتّب ما تفعله `retry` مع ثلاث محاولات، والأولى وحدها تفشل.', 'Put what `retry` does in order, with three tries, where only the first one fails.'), [
      B('تنادي العمل', 'it calls the work'),
      B('تلتقط الخطأ', 'it catches the error'),
      B('تسأل: هل تستحق الإعادة؟', 'it asks: is it worth another try?'),
      B('تنتظر', 'it waits'),
      B('تنادي العمل مرة ثانية', 'it calls the work a second time'),
      B('تعيد القيمة', 'it returns the value')
    ], B('والمحاولة الثالثة لا تحدث. الانتظار بين محاولتين فقط، لا بعد الأخيرة.', 'The third try does not take place. It waits only between two tries, and not after the last one.')),
    O(B('رتّب طريق نص من نموذج إلى دالة تأخذ `OrderId`.', 'Put the way of a text, from a form to a function that takes an `OrderId`, in order.'), [
      B('نص من نوع `string`', 'a text of type `string`'),
      B('الباب ينظفه', 'the door cleans it'),
      B('تعبير نمطي يفحصه', 'a regular expression checks it'),
      B('‏`as OrderId` تختمه', 'an `as OrderId` stamps it'),
      B('الدالة تأخذه بلا فحص ثانٍ', 'the function takes it, without a second check')
    ], B('الختم آخر خطوة في الباب، ولا يوجد في أي مكان آخر.', 'The stamp is the last step at the door, and is found nowhere else.')),
    O(B('رتّب الخطوات: دالة قديمة وسائطها `true` و`false` تصير واضحة.', 'Put the steps in order: an old function with `true` and `false` becomes clear.'), [
      B('اكتب معنى كل واحدة بكلمة', 'write down what each one means, in a word'),
      B('اجعلها نوعاً: `"now" | "later"`', 'make it a type: `"now" | "later"`'),
      B('اجمعها في كائن اختيارات', 'put them together in an object of options'),
      B('ضع القيم المعتادة عند فتحه', 'put the usual values where it is opened'),
      B('أصلح كل نداء ظهرت فيه رسالة', 'mend each call that shows a message')
    ], B('الأسماء أولاً، ثم النوع، ثم الرسائل تدلك على كل نداء قديم.', 'The names first, then the type, and then the messages lead you to each old call.'))
  ]
};
