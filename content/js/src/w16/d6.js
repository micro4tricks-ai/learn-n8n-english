// JavaScript week 16, day 6 — review, the project of month four (a copy of the shop's orders on your own disk, which survives a pulled plug), and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11: the solution gets 24 of 24, a folder with only the given files gets 0, and each of 75 single mistakes put in on purpose gets less than 24.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع الشهر الرابع', 'Review, and the project of month four'),
  goal: B('تبني أداة تعمل كل مساء وحدها: تنسخ من خدمة على الشبكة، وتكمل من حيث توقفت، ولا يضرها أن تُقطع عنها الكهرباء في أي سطر.',
        'You build a tool that works each evening by itself: it copies from a service on the network, goes on from where it stopped, and takes no harm if the power goes at any line.'),
  review: [
    B('الحفظ الآمن: اكتب في ملف جانبي، ثم غيّر الاسم. فالقارئ يجد القديم كاملاً أو الجديد كاملاً.', 'Safe saving: write into a file next to it, and then rename it. So whoever reads finds the whole old one, or the whole new one.'),
    B('المسار النسبي يُحسب من مكان وقوفك. ملف يخص البرنامج مكانه `import.meta.dirname`، وملف يسميه المستخدم يُحسب من مكانه هو.', 'A relative path counts from where you stand. A file that belongs to the program goes by `import.meta.dirname`, and a file that the user names goes by where they stand.'),
    B('النتيجة على `stdout`، والكلام على `stderr`، والحكم في رقم الخروج: ‏0 نجاح، و1 فشل، و2 أمر خاطئ.', 'The result goes to `stdout`, the talk to `stderr`, and the verdict is the exit code: 0 is fine, 1 failed, and 2 is a wrong command.'),
    B('الإشارة ترفع علماً. الحلقة تراه، وتكمل ما في يدها، وتحفظ، وتغلق. وموعد أخير لمن لا ينتهي.', 'A signal raises a flag. The loop sees it, finishes what is in hand, saves and closes. And there is a deadline for what does not end.'),
    B('التوقف النظيف هدية، وليس ضماناً: ‏`SIGKILL` والكهرباء لا تستأذنان. رتّب الحفظ بحيث لا يضر التوقف في أي سطر.', 'A clean stop is a gift and no guarantee: a `SIGKILL` and the power do not ask. Order your saving so that a stop at any line does no harm.'),
    B('برنامج آخر يُشغّل باسم وقائمة، ولا يُلصق له أمر. والملف الكبير يُقرأ سطراً سطراً، ولا تحتفظ إلا بما لا يكبر معه.', 'Another program is run with a name and a list, and never with a glued command. A large file is read line by line, and you keep only what does not grow with it.')
  ],
  project: B('**مشروع الشهر الرابع: نسخة على قرصك.** كل طلبات المقهى عند شركة المتجر. سألت هدى: «وإن أغلقت الشركة غداً؟» فلم يجب أحد. المطلوب برنامج يعمل كل مساء، وينسخ الطلبات الجديدة إلى مجلد عندها. **ويمكن أن تُقطع عنه الكهرباء في أي لحظة، فلا يضيع طلب، ولا يُكتب طلب مرتين.**\n\n```text\ncopy/\n  shop.mjs        given: the shop, slow and sometimes busy. node shop.mjs in a window of its own\n  check.mjs       given: the checker\n  copy.mjs        <- yours: the copy\n  evening.mjs     <- yours: the work of each evening\n```\n\nقسّم `copy.mjs` إلى ملفات كما تحب. لا تحتاج إلى أي حزمة.\n\n**سؤال المتجر:** ‏`GET /orders?after=1050&size=50` يعطي الطلبات التي أرقامها **بعد** 1050، خمسين على الأكثر، من الأصغر: ‏`{ "orders": [ … ], "more": true }`. وعنوانه في `SHOP_URL`، وبدونه `http://localhost:3916`.\n\n**المجلد الناتج:** ملف لكل شهر، في كل سطر منه طلب واحد بصيغة JSON، مرتبة بالرقم، وكل رقم مرة واحدة. ومعها الدفتر:\n\n```text\norders/\n  2026-11.jsonl       {"id":1001,"date":"2026-11-03","name":"Reem", …}\n  2026-12.jsonl\n  state.json          {"last":1120}        the last order that is surely saved\n```\n\n**الأمر:**\n\n| الخيار | العمل |\n| --- | --- |\n| `--to <folder>` | مكان النسخة. بدونه: ‏`orders` بجانب البرنامج، من أي مجلد شغّلته |\n| `--timeout <ms>` | أطول انتظار لجواب واحد. رقم صحيح من 1، وبدونه 10000 |\n| `--dry-run` | يسأل ويعدّ، ولا يكتب شيئاً، ولا حتى المجلد |\n| `--check` | يقرأ النسخة ويجمعها، ولا يسأل المتجر |\n| `-h, --help` | يشرح الخيارات و`SHOP_URL` |\n\n**القواعد:**\n\n1. **على `stdout` سطر واحد:** ‏`new: 120, last: 1120`. ومع `--dry-run`: ‏`would copy: 120, last: 1120`. وكل كلام آخر على `stderr`، ومنه سطر لكل صفحة.\n2. **رقم الخروج:** ‏0 تم كل شيء، و1 فشل، و2 أمر خاطئ، و130 توقف بـ`Ctrl+C`. ولا مكدس أخطاء في أي حال.\n3. **يكمل من `last`.** ويحفظ بعد كل صفحة، حفظاً آمناً، والدفتر بعد ملفات الأشهر.\n4. **‏503، أو خط انقطع، أو جواب تأخر:** ثلاث محاولات للصفحة. ومع 503 ينتظر ما يقوله `retry-after` بالثواني. وأي رقم خطأ آخر: لا يعيد السؤال.\n5. **إن فشل** بقي ما حُفظ، وطُبع السطر نفسه بما تم فعلاً.\n6. **تاريخ لا تفهمه** (مثل `../../evil` أو `2026-13-01`) يوقف البرنامج قبل أن تُحفظ صفحته، ورقم الطلب في الرسالة. فالتاريخ يصير اسم ملف.\n7. **‏`state.json` تالف:** يقول ذلك، ولا يلمسه، ولا يبدأ من الصفر وحده.\n8. **‏`Ctrl+C`:** الصفحة التي سألنا عنها تكتمل وتُحفظ. وأما الانتظار بين المحاولات فيُقطع.\n\n**و`--check`** يطبع سطراً لكل شهر، ثم المجموع (`bags * price` لكل الطلبات):\n\n```text\n2026-11: 40 orders, 7996.00 SAR\ntotal: 40 orders, 7996.00 SAR\n```\n\nويقول أين الخطأ، باسم الملف ورقم السطر: سطر ليس JSON، وطلب مكرر، وطلب في غير شهره. ويقارن آخر رقم في الملفات بـ`state.json`.\n\n**و`evening.mjs [--to <folder>]`** يشغّل `copy.mjs`، ثم `copy.mjs --check` إن نجح الأول فقط. يمرر كلامهما كما هو، وينتهي برقم آخر خطوة، ويضيف في كل مرة سطراً واحداً إلى `evening.log` داخل مجلد النسخة:\n\n```text\n2027-01-02T19:00:03.118Z code=0 new: 12, last: 1132 | total: 132 orders, 26420.00 SAR\n```\n\n**طريقة العمل:**\n\n1. ابدأ بالطريق السليم: صفحات، وملفات أشهر، ودفتر. شغّل الفاحص، واقرأ أول علامة ✗.\n2. ثم أوقفه بيدك: افتح `shop.mjs`، وشغّل النسخة، واقتل النافذة في الوسط. ثم شغّلها من جديد، ثم `--check`.\n3. ثم الأخطاء، واحداً واحداً، من جدول القواعد.\n4. و`evening.mjs` في الآخر، فهو يحتاج إلى كل ما قبله.',
        '**The project of month four: a copy on your own disk.** All orders of the café are with the company that runs the shop. Huda asked: “And if that company closes tomorrow?” Nobody had an answer. What we need is a program that works each evening and copies the new orders into a folder of hers. **And the power may go at any moment: no order gets lost, and none is written twice.**\n\n```text\ncopy/\n  shop.mjs        given: the shop, slow and sometimes busy. node shop.mjs in a window of its own\n  check.mjs       given: the checker\n  copy.mjs        <- yours: the copy\n  evening.mjs     <- yours: the work of each evening\n```\n\nSplit `copy.mjs` into files as you like. You need no package.\n\n**The question to the shop:** `GET /orders?after=1050&size=50` gives the orders whose numbers come **after** 1050, fifty at the most, the smallest first: `{ "orders": [ … ], "more": true }`. Its address is in `SHOP_URL`, and without that it is `http://localhost:3916`.\n\n**The folder that comes out:** one file for each month, with one order as JSON on each line, sorted by number, and each number once. And the notebook with them:\n\n```text\norders/\n  2026-11.jsonl       {"id":1001,"date":"2026-11-03","name":"Reem", …}\n  2026-12.jsonl\n  state.json          {"last":1120}        the last order that is surely saved\n```\n\n**The command:**\n\n| The option | What it does |\n| --- | --- |\n| `--to <folder>` | where the copy is. Without it: `orders` next to the program, from whatever folder you start it |\n| `--timeout <ms>` | the longest wait for one answer. A whole number from 1, and 10000 without it |\n| `--dry-run` | asks and counts, and writes nothing, not even the folder |\n| `--check` | reads the copy and adds it up, and does not ask the shop |\n| `-h, --help` | explains the options and `SHOP_URL` |\n\n**The rules:**\n\n1. **On `stdout` there is one line:** `new: 120, last: 1120`. With `--dry-run` it is `would copy: 120, last: 1120`. All other talk goes to `stderr`, with a line for each page.\n2. **The exit code:** 0 all is done, 1 it failed, 2 the command is wrong, and 130 it was stopped with `Ctrl+C`. There is never a stack.\n3. **It goes on from `last`.** It saves after each page, safely, and the notebook comes after the files of the months.\n4. **A 503, a line that broke, or an answer that is late:** three tries for a page. With a 503 it waits for what `retry-after` says, in seconds. With any other error number it does not ask again.\n5. **If it fails,** what was saved stays, and the same line is printed with what was really done.\n6. **A date that you do not understand** (such as `../../evil` or `2026-13-01`) stops the program before its page is saved, and the number of the order is in the message. For the date becomes a file name.\n7. **A broken `state.json`:** it says so, does not touch it, and does not begin from zero by itself.\n8. **`Ctrl+C`:** the page that we asked for is finished and saved. But a wait between two tries is cut off.\n\n**And `--check`** prints a line for each month and then the total (`bags * price` of all orders):\n\n```text\n2026-11: 40 orders, 7996.00 SAR\ntotal: 40 orders, 7996.00 SAR\n```\n\nIt says where a fault is, with the file and the number of the line: a line that is not JSON, an order that is there twice, an order in the wrong month. And it compares the last number in the files with `state.json`.\n\n**And `evening.mjs [--to <folder>]`** runs `copy.mjs`, and then `copy.mjs --check`, but only if the first one worked. It passes on what both say, ends with the code of the last step, and each time adds one line to `evening.log` in the folder of the copy:\n\n```text\n2027-01-02T19:00:03.118Z code=0 new: 12, last: 1132 | total: 132 orders, 26420.00 SAR\n```\n\n**How to work:**\n\n1. Begin with the good road: pages, files of the months, notebook. Run the checker, and read the first ✗.\n2. Then stop it by hand: open `shop.mjs`, start the copy, and kill the window in the middle. Then start it again, and then run `--check`.\n3. Then the errors, one by one, from the list of rules.\n4. And `evening.mjs` at the end, as it needs all that came before.'),
  data: `// ----- shop.mjs -----
// shop.mjs: the shop that you copy from. Start it in a window of its own: node shop.mjs
// It answers slowly and is sometimes busy, so that you can stop your program in the middle. Ctrl+C closes it.
// How a server is built is the subject of week 18. Use it from outside, and do not change it.
import { createServer } from "node:http";

const names = ["Reem", "Fahad", "Maha", "Abu Ali", "نورة", "Noura, Malqa branch"];
const products = [["House blend", 92], ["Yirgacheffe", 110], ["Decaf", 100], ["Gift box", 150]];
const days = ["2026-11-03", "2026-11-17", "2026-12-02", "2026-12-19", "2027-01-01"];

export const makeOrders = count => Array.from({ length: count }, (_, i) => ({
  id: 1001 + i, date: days[Math.floor(i * days.length / count)], name: names[i % names.length],
  product: products[i % 4][0], bags: 1 + i % 3, price: products[i % 4][1], status: i % 7 === 0 ? "cancelled" : "paid"
}));

// GET /orders?after=1050&size=50  ->  { orders: [ …the next 50 after number 1050 ], more: true }
export async function openShop({ orders, port = 0, before = () => {} }) {
  const asked = [];
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost"), after = Number(url.searchParams.get("after") ?? 0), size = Math.min(Number(url.searchParams.get("size") ?? 50), 50);
    asked.push({ path: url.pathname, after, size, at: Date.now() });
    const other = await before(asked.length, after);
    const rest = orders.filter(order => order.id > after).sort((a, b) => a.id - b.id);
    const answer = other ?? (url.pathname === "/orders" ? { body: { orders: rest.slice(0, size), more: rest.length > size } } : { status: 404, body: { error: "no such address" } });
    if (answer.cut) return request.socket.destroy();
    response.writeHead(answer.status ?? 200, { "content-type": "application/json", ...answer.headers }).end(answer.text ?? JSON.stringify(answer.body));
  });
  await new Promise((ready, failed) => { server.once("error", failed); server.listen(port, "localhost", ready); });
  return { url: \`http://localhost:\${server.address().port}\`, asked, close: () => { server.closeAllConnections(); server.close(); } };
}

if (import.meta.main) {
  const wait = ms => new Promise(ready => setTimeout(ready, ms));
  const shop = await openShop({ orders: makeOrders(430), port: 3916, before: async (n, after) => {
    await wait(700);
    const busy = n % 4 === 0;
    console.log(\`after \${after}: \${busy ? "busy, come back in 1 second" : "here you are"}\`);
    return busy ? { status: 503, headers: { "retry-after": "1" }, body: { error: "busy" } } : undefined;
  } });
  console.log(\`The shop is open: \${shop.url}/orders?after=0&size=3\`);
}

// ----- check.mjs -----
// node check.mjs: twenty-four checks of copy.mjs and evening.mjs. It opens small shops of its own, and works
// with a copy of your programs in a temp folder: your own orders folder is not touched. It takes less than a minute.
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { openShop } from "./shop.mjs";

const wait = ms => new Promise(ready => setTimeout(ready, ms));
const root = mkdtempSync(join(tmpdir(), "mokha check ")), tool = join(root, "tool");
cpSync(import.meta.dirname, tool, { recursive: true, filter: path => !["orders", "node_modules", ".git"].includes(basename(path)) });
let boxes = 0;
const newBox = () => join(root, \`copy \${boxes += 1}\`);

// --- a small day at the shop: 120 orders in three months, with names that break a careless file
const NAMES = ["Reem", "Abu Ali", "نورة", "Noura, Malqa", 'Fahad "the baker"', "Maha\\nsecond line"];
const order = (id, date, more) => ({ id, date, name: NAMES[id % 6], product: "Decaf", bags: 1 + id % 3, price: 99.95, status: "paid", ...more });
const ORDERS = Array.from({ length: 120 }, (_, i) => order(1001 + i, i < 40 ? "2026-11-20" : i < 110 ? "2026-12-05" : "2027-01-01"));
const totals = list => { const sum = all => all.reduce((a, o) => a + o.bags * o.price, 0).toFixed(2), months = [...Map.groupBy(list, o => o.date.slice(0, 7))]; return [...months.map(([m, all]) => \`\${m}: \${all.length} orders, \${sum(all)} SAR\`), \`total: \${list.length} orders, \${sum(list)} SAR\`].join("\\n"); };

// --- run a program. \`stop\` is given a function that sends it a SIGINT, on Windows too
const HELPER = \`data:text/javascript,\${encodeURIComponent('process.on("message", name => { if (!process.emit(name, name)) process.exit(99); }); process.channel?.unref();')}\`;
function run(name, args, { url = "http://localhost:1", cwd = root, limit = 20_000, onStart = () => {} } = {}) {
  return new Promise(ready => {
    const began = Date.now(), child = spawn(process.execPath, ["--import", HELPER, join(tool, name), ...args], { cwd, env: { ...process.env, SHOP_URL: url }, stdio: ["ignore", "pipe", "pipe", "ipc"] });
    let out = "", err = "", late = false;
    child.stdout.setEncoding("utf8").on("data", text => { out += text; });
    child.stderr.setEncoding("utf8").on("data", text => { err += text; });
    child.on("error", () => {});
    const timer = setTimeout(() => { late = true; child.kill("SIGKILL"); }, limit);
    child.on("close", code => { clearTimeout(timer); ready({ code: late ? "nothing: it did not end" : code, out: out.replaceAll("\\r", "").trimEnd(), err: err.replaceAll("\\r", "").trimEnd(), ms: Date.now() - began }); });
    onStart({ stop: () => child.connected && child.send("SIGINT", () => {}), kill: () => child.kill("SIGKILL") });
  });
}
async function withShop(options, use) { const shop = await openShop({ orders: ORDERS, ...options }); try { return await use(shop); } finally { shop.close(); } }

// --- look at a copy
const show = value => JSON.stringify(value) ?? "nothing";
const same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want).slice(0, 150)} and found \${show(got).slice(0, 150)}\`;
const all = (...tests) => tests.find(Boolean) || "";
const files = box => existsSync(box) ? readdirSync(box).filter(name => name.endsWith(".jsonl")).sort() : [];
const read = (box, name) => readFileSync(join(box, name), "utf8").split("\\n").filter(Boolean).map(line => JSON.parse(line));
const last = box => existsSync(join(box, "state.json")) ? JSON.parse(readFileSync(join(box, "state.json"), "utf8")).last : "no state.json";
const plain = list => list.map(o => [o.id, o.date, o.name, o.product, o.bags, o.price, o.status]);
function holds(box, want) {
  const months = Map.groupBy(want, o => o.date.slice(0, 7)), names = [...months.keys()].map(m => \`\${m}.jsonl\`).sort();
  return same(files(box), names, "the month files") || all(...names.map(name => { const got = read(box, name), need = months.get(name.slice(0, 7)); return all(same(got.map(o => o.id), need.map(o => o.id), \`the numbers in \${name}\`), same(plain(got), plain(need), name)); }), want.length && same(last(box), want.at(-1).id, "last in state.json"), readdirSync(box).some(name => name.endsWith(".tmp")) && "a .tmp file is left over");
}
const ended = (done, code) => done.code === code ? "" : done.code === 99 ? "nobody listens for SIGINT" : \`the exit code is \${done.code}, and not \${code}\${done.err ? \`: \${done.err.split("\\n").find(line => line.includes("Error")) ?? done.err.split("\\n")[0]}\` : ""}\`;
const noStack = done => done.err.includes("\\n    at ") && "there is a stack: catch the error, and print its message";
const put = (box, map) => { mkdirSync(box, { recursive: true }); for (const [name, value] of Object.entries(map)) writeFileSync(join(box, name), typeof value === "string" ? value : value.map(o => \`\${JSON.stringify(o)}\\n\`).join("")); return box; };
const busy = (seconds = "0") => ({ status: 503, headers: { "retry-after": seconds }, body: { error: "busy" } });

const results = [];
async function check(title, test) {
  let why;
  try { why = await test(); } catch (error) { why = error.message.split("\\n")[0]; }
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("--help explains itself on stdout, and ends with 0", async () => { const done = await run("copy.mjs", ["--help"]), miss = ["--to", "--timeout", "--dry-run", "--check", "SHOP_URL"].filter(word => !done.out.includes(word)); return all(ended(done, 0), miss.length && \`I miss \${miss.join(", ")}\`, same(done.err, "", "stderr")); });
await check("a wrong command: the exit code 2, a word on stderr, and nothing on stdout", async () => { for (const args of [["--tu", "x"], ["extra"], ["--timeout", "soon"], ["--timeout", "0"], ["--timeout", "2.5"], ["--to"], ["--to", ""]]) { const done = await run("copy.mjs", args), why = all(ended(done, 2), same(done.out, "", "stdout"), !done.err && "stderr is empty", noStack(done)); if (why) return \`\${show(args.join(" "))}: \${why}\`; } });
const first = newBox();
await check("the first copy: every order, in the file of its month", () => withShop({}, async ({ url }) => { const done = await run("copy.mjs", ["--to", first], { url }); return all(ended(done, 0), holds(first, ORDERS)); }));
await check("stdout has the result alone, and the talk goes to stderr", () => withShop({}, async ({ url }) => { const done = await run("copy.mjs", ["--to", newBox()], { url }); return all(same(done.out, "new: 120, last: 1120", "stdout"), done.err.split("\\n").length < 3 && "stderr should have a line for each page"); }));
await check("a second time there is nothing new, and it asks one question", () => withShop({}, async ({ url, asked }) => { const done = await run("copy.mjs", ["--to", first], { url }); return all(ended(done, 0), same(done.out, "new: 0, last: 1120", "stdout"), same(asked.map(a => a.after), [1120], "after which number it asked"), holds(first, ORDERS)); }));
const more = [...ORDERS, order(1121, "2027-01-01"), order(1122, "2027-01-02"), order(1123, "2027-02-01")];
await check("new orders join the month that is already there", () => withShop({ orders: more }, async ({ url }) => { const done = await run("copy.mjs", ["--to", first], { url }); return all(ended(done, 0), same(done.out, "new: 3, last: 1123", "stdout"), holds(first, more)); }));
await check("without --to the copy is next to the program, wherever you stand", () => withShop({}, async ({ url }) => { const done = await run("copy.mjs", [], { url, cwd: tmpdir() }); return all(ended(done, 0), !existsSync(join(tool, "orders")) && "there is no orders folder next to copy.mjs", holds(join(tool, "orders"), ORDERS)); }));
await check("--dry-run asks, counts, and writes nothing", () => withShop({}, async ({ url }) => { const box = newBox(), done = await run("copy.mjs", ["--to", box, "--dry-run"], { url }); return all(ended(done, 0), same(done.out, "would copy: 120, last: 1120", "stdout"), existsSync(box) && "it made the folder"); }));
await check("killed in the middle: the next run goes on from there", async () => { const box = newBox(); let child; await withShop({ before: async n => { if (n === 3) { child.kill(); await wait(100); } } }, ({ url }) => run("copy.mjs", ["--to", box], { url, onStart: c => { child = c; } })); const kept = last(box); return all(same(kept, 1100, "last in state.json after the kill"), await withShop({}, async ({ url, asked }) => { const done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 0), same(asked.map(a => a.after), [1100], "after which number it asked"), holds(box, ORDERS)); })); });
await check("killed between the month files and state.json: no order is there twice", () => withShop({}, async ({ url }) => { const box = put(newBox(), { "2026-11.jsonl": ORDERS.slice(0, 40), "2026-12.jsonl": ORDERS.slice(40, 100), "state.json": '{"last":1050}' }); const done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 0), holds(box, ORDERS)); }));
await check("the orders are saved first, and state.json after them", () => withShop({}, async ({ url }) => { const box = newBox(); mkdirSync(join(box, "2026-12.jsonl"), { recursive: true }); const done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 1), noStack(done), last(box) !== "no state.json" && \`a month could not be written, and state.json says \${last(box)}\`); }));
await check("busy two times: it waits as long as the shop says, and goes on", () => withShop({ before: n => n === 2 || n === 3 ? busy("1") : undefined }, async ({ url, asked }) => { const box = newBox(), done = await run("copy.mjs", ["--to", box], { url }); const gaps = [asked[2]?.at - asked[1]?.at, asked[3]?.at - asked[2]?.at]; return all(ended(done, 0), gaps.some(ms => !(ms >= 950)) && \`it waited \${gaps.join(" and ")} ms, and the shop said 1 second\`, holds(box, ORDERS)); }));
await check("busy for ever: three tries, the exit code 1, and the first page is kept", () => withShop({ before: n => n > 1 ? busy() : undefined }, async ({ url, asked }) => { const box = newBox(), done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 1), same(asked.length, 4, "questions (1 page, and 3 tries)"), same(done.out, "new: 50, last: 1050", "stdout"), noStack(done), !done.err.includes("503") && "stderr does not say 503", holds(box, ORDERS.slice(0, 50))); }));
await check("a line that breaks once is no reason to give up", () => withShop({ before: n => n === 2 ? { cut: true } : undefined }, async ({ url }) => { const box = newBox(), done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 0), holds(box, ORDERS)); }));
await check("404 and 401: asking again does not help, so it asks once", async () => { for (const status of [404, 401]) { const why = await withShop({ before: () => ({ status, body: { error: "no" } }) }, async ({ url, asked }) => { const done = await run("copy.mjs", ["--to", newBox()], { url }); return all(ended(done, 1), same(asked.length, 1, \`questions after a \${status}\`), !done.err.includes(String(status)) && \`stderr does not say \${status}\`, noStack(done)); }); if (why) return why; } });
await check("--timeout 300: a shop that does not answer is cut off", () => withShop({ before: () => wait(4000) }, async ({ url, asked }) => { const done = await run("copy.mjs", ["--to", newBox(), "--timeout", "300"], { url, limit: 9000 }); return all(ended(done, 1), same(asked.length, 3, "tries"), done.ms > 6000 && \`it took \${done.ms} ms\`, noStack(done)); }));
await check("an order with a strange date stops it, and writes nothing outside", async () => { for (const date of ["../../evil-01", "../.-12-01", "2026-13-01", null]) { const list = [...ORDERS.slice(0, 50), order(1051, date), order(1052, "2026-12-09")], box = newBox(), before = readdirSync(root).length; const why = await withShop({ orders: list }, async ({ url }) => { const done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 1), !done.err.includes("1051") && "stderr does not name the order 1051", noStack(done), readdirSync(root).some(name => name.includes("evil")) || readdirSync(root).length > before + 1 ? "it wrote a file outside the folder" : "", holds(box, ORDERS.slice(0, 50))); }); if (why) return \`\${show(date)}: \${why}\`; } });
await check("a broken state.json: it says so, and does not begin again by itself", async () => { for (const text of ['{"las', "{}", '{"last":"many"}']) { const why = await withShop({}, async ({ url, asked }) => { const box = put(newBox(), { "state.json": text }), done = await run("copy.mjs", ["--to", box], { url }); return all(ended(done, 1), !done.err.includes("state.json") && "stderr does not name state.json", noStack(done), same([asked.length, readFileSync(join(box, "state.json"), "utf8")], [0, text], "questions, and the file afterwards")); }); if (why) return \`\${show(text)}: \${why}\`; } });
await check("Ctrl+C while a page comes: it saves that page, and ends with 130", async () => { const box = newBox(); let child; const done = await withShop({ before: async n => { if (n === 2) { child.stop(); await wait(400); } } }, ({ url }) => run("copy.mjs", ["--to", box], { url, onStart: c => { child = c; } })); return all(ended(done, 130), same(done.out, "new: 100, last: 1100", "stdout"), holds(box, ORDERS.slice(0, 100))); });
await check("Ctrl+C while it waits for a busy shop: it does not wait to the end", async () => { const box = newBox(); let child; const done = await withShop({ before: n => { if (n === 2) { setTimeout(() => child.stop(), 500); return busy("15"); } } }, ({ url }) => run("copy.mjs", ["--to", box], { url, onStart: c => { child = c; } })); return all(ended(done, 130), done.ms > 8000 && \`it ended after \${done.ms} ms\`, same(done.out, "new: 50, last: 1050", "stdout"), noStack(done), holds(box, ORDERS.slice(0, 50))); });
await check("--check adds up each month, and needs no shop", async () => { const box = put(newBox(), { "2026-11.jsonl": ORDERS.slice(0, 40), "2026-12.jsonl": ORDERS.slice(40, 110), "2027-01.jsonl": ORDERS.slice(110), "state.json": '{"last":1120}', "evening.log": "a line\\n" }); const done = await run("copy.mjs", ["--to", box, "--check"]); return all(ended(done, 0), same(done.out, totals(ORDERS), "stdout")); });
await check("--check finds what is wrong, and says in which file and line", async () => { const good = ORDERS.slice(0, 40), text = good.map(o => JSON.stringify(o)), state = '{"last":1040}'; const cases = [["half a line", { "2026-11.jsonl": [...text.slice(0, 6), '{"id":1007,"da', ...text.slice(7)].join("\\n") + "\\n", "state.json": state }, ["2026-11.jsonl", "7"]], ["an order twice", { "2026-11.jsonl": [...good.slice(0, 9), good[3], ...good.slice(9)], "state.json": state }, ["2026-11.jsonl", "10"]], ["an order in the wrong month", { "2026-11.jsonl": good, "2026-12.jsonl": [ORDERS[45], order(1047, "2026-11-20")], "state.json": '{"last":1047}' }, ["2026-12.jsonl", "2"]], ["files that end before state.json does", { "2026-11.jsonl": good, "state.json": '{"last":1050}' }, ["state.json"]]]; for (const [what, map, words] of cases) { const done = await run("copy.mjs", ["--to", put(newBox(), map), "--check"]), why = all(ended(done, 1), words.some(word => !done.err.includes(word)) && \`stderr has to name \${words.join(" and ")}: \${show(done.err.slice(0, 120))}\`, noStack(done)); if (why) return \`\${what}: \${why}\`; } });
await check("evening.mjs: the copy, then the check, and one line in evening.log each time", () => withShop({}, async ({ url }) => { const box = newBox(), one = await run("evening.mjs", ["--to", box], { url }), two = await run("evening.mjs", ["--to", box], { url }); const log = existsSync(join(box, "evening.log")) ? readFileSync(join(box, "evening.log"), "utf8").trim().split("\\n") : []; return ended(one, 0) || ended(two, 0) || same(log.length, 2, "lines in evening.log") || all(log.some(line => !line.startsWith(new Date().toISOString().slice(0, 4)) || !line.includes("code=0")) && "a line begins with the time and has code=0", !log[0].includes("new: 120, last: 1120") && "the line does not say what was new", !one.out.includes("total: 120 orders") && "stdout does not have the check", holds(box, ORDERS)); }));
await check("evening.mjs: if the copy fails there is no check, and the code goes on", () => withShop({ before: () => ({ status: 401, body: {} }) }, async ({ url }) => { const good = { "2026-11.jsonl": ORDERS.slice(0, 40), "state.json": '{"last":1040}' }; for (const [what, box] of [["with a copy from yesterday", put(newBox(), good)], ["on the first evening", newBox()]]) { const done = await run("evening.mjs", ["--to", box], { url }), log = existsSync(join(box, "evening.log")) ? readFileSync(join(box, "evening.log"), "utf8") : "", why = all(ended(done, 1), !log.includes("code=1") && "evening.log does not have code=1", (done.out + log).includes("total") && "it ran the check after a copy that failed", !done.err.includes("401") && "stderr does not say why"); if (why) return \`\${what}: \${why}\`; } }));

rmSync(root, { recursive: true, force: true, maxRetries: 5 });
const right = results.filter(Boolean).length;
console.log(\`\\n\${right} of \${results.length}\${right === results.length ? ": you can pull the plug now" : ""}\`);
process.exitCode = right === results.length ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`.', '`node check.mjs` says `24 of 24`.'),
    B('قتلت النافذة بيدك ثلاث مرات في أماكن مختلفة، وبعد التشغيل الأخير قال `--check` العدد الصحيح: 430 طلباً.', 'You killed the window by hand three times at different places, and after the last run `--check` gave the right count: 430 orders.'),
    B('تستطيع أن تقول لماذا يُكتب الدفتر بعد ملفات الأشهر، وماذا يحدث لو عُكس الترتيب.', 'You can say why the notebook is written after the files of the months, and what would happen the other way round.'),
    B('‏`node copy.mjs > result.txt` يترك في الملف سطراً واحداً، والتقدم ما زال على الشاشة.', '`node copy.mjs > result.txt` leaves one line in the file, and the progress is still on the screen.'),
    B('شغّلته من مجلد آخر، فوجد النسخة نفسها.', 'You started it from another folder, and it found the same copy.'),
    B('فتحت ملف شهر، وأفسدت سطراً واحداً، فقال `--check` اسمه ورقم سطره. ثم أصلحته.', 'You opened the file of a month and spoiled one line, and `--check` named the file and the line. Then you repaired it.')
  ],
  solution: B('**الحل أربعة ملفات:** ‏`client.mjs` يعرف كيف يسأل ومتى يعيد السؤال، و`store.mjs` وحده يلمس المجلد، و`copy.mjs` يقرأ الأمر ويدير الحلقة، و`evening.mjs` يشغّله مرتين.\n\n**قلب المشروع ثلاثة أسطر في `saveOrders`:**\n\n- **تقرأ ملف الشهر في `Map` بالرقم، وتضع فوقه الصفحة.** طلب يأتي مرتين يقف في المكان نفسه. فإن قُطعت الكهرباء بعد ملف الشهر وقبل الدفتر، جاءت الصفحة من جديد في المرة التالية، ولم يتغير شيء. العمل الذي يعطي النتيجة نفسها ولو تكرر لا يخاف من الإعادة.\n- **ملف الشهر يُكتب جانباً، ثم يُغيّر اسمه.** إضافة الأسطر في آخر الملف أسرع، لكنها تترك نصف سطر إن توقفت في وسطها، وتكرر الطلبات عند الإعادة.\n- **الدفتر في الآخر دائماً.** إن كُتب أولاً، وجاء التوقف بعده، قال «حُفظ حتى 1100»، والصفحة ليست عندك. ولن يسأل عنها أحد بعد ذلك.\n\n**وفي الحلقة:** العلم `stopping` يذهب إلى الانتظار فقط، وليس إلى `fetch`. فالصفحة التي خرج سؤالها تكتمل، وهذا جزء من ثانية.\n\n**حد هذه الطريقة:** تعيد كتابة ملف الشهر مع كل صفحة. مع آلاف الطلبات في الشهر لا تشعر بذلك. ومع مئات الآلاف تصير قاعدة بيانات أفضل، وهي في الأسبوع 33.\n\n**وما لا تفعله:** نسختان تعملان معاً على المجلد نفسه. الأسبوع القادم يضيف ملف القفل.',
        '**The solution has four files:** `client.mjs` knows how to ask and when to ask again, `store.mjs` alone touches the folder, `copy.mjs` reads the command and runs the loop, and `evening.mjs` starts it twice.\n\n**The heart of the project is three lines in `saveOrders`:**\n\n- **It reads the file of the month into a `Map` by number, and lays the page over it.** An order that comes twice stands at the same place. So if the power goes after the file of the month and before the notebook, the page comes again the next time, and nothing changes. Work that gives the same result when it is repeated is not afraid of being repeated.\n- **The file of the month is written next to the old one, and then renamed.** To add lines at the end is faster, but it leaves half a line if it is stopped in the middle, and it doubles the orders when it is repeated.\n- **The notebook is always last.** If it is written first and the stop comes after it, it says “saved up to 1100”, and you do not have that page. And nobody will ever ask for it again.\n\n**And in the loop:** the flag `stopping` goes only to the waits, and not to the `fetch`. So a page that was asked for is finished, and that is a part of a second.\n\n**The limit of this way:** it writes the file of the month again with each page. With some thousand orders a month you do not feel it. With hundreds of thousands a database is better, and that is week 33.\n\n**And what it does not do:** two copies of the program on the same folder at once. Next week adds the lock file.'),
  solutionCode: `// ----- copy.mjs -----
// copy.mjs: a copy of the shop's orders on your own disk. node copy.mjs --help
import { join } from "node:path";
import { parseArgs } from "node:util";
import { getPage } from "./client.mjs";
import { checkCopy, readLast, saveOrders } from "./store.mjs";

const HELP = \`Usage: node copy.mjs [options]
      --to <folder>     where the copy is (orders, next to this program)
      --timeout <ms>    how long to wait for one answer (10000)
      --dry-run         ask the shop, and write nothing
      --check           read the copy and add it up; the shop is not asked
  -h, --help            this text
The address of the shop is in SHOP_URL (http://localhost:3916).
Exit codes: 0 all is done, 1 something failed, 2 the command is wrong, 130 stopped. Run it again to go on.\`;

const say = text => console.error(text);
const wrong = text => Object.assign(new Error(text), { usage: true });

function readCommand() {
  let values;
  try {
    ({ values } = parseArgs({ options: {
      to: { type: "string", default: join(import.meta.dirname, "orders") }, timeout: { type: "string", default: "10000" },
      "dry-run": { type: "boolean", default: false }, check: { type: "boolean", default: false }, help: { type: "boolean", short: "h", default: false }
    } }));
  } catch (error) { throw wrong(error.message); }
  const timeout = Number(values.timeout);
  if (!Number.isInteger(timeout) || timeout < 1) throw wrong("--timeout must be a whole number from 1");
  if (values.to === "") throw wrong("--to needs the name of a folder");
  return { ...values, timeout, dryRun: values["dry-run"] };
}

function listen() {
  const controller = new AbortController();
  for (const [name, number] of [["SIGINT", 130], ["SIGTERM", 143]]) {
    process.on(name, () => {
      if (controller.signal.aborted) process.exit(number);           // the second time: at once
      say(\`\${name}: I save the page in hand, and then I stop\`);
      process.exitCode = number;
      controller.abort();
    });
  }
  return controller.signal;
}

async function copy({ to, timeout, dryRun }) {
  const stopping = listen(), base = process.env.SHOP_URL ?? "http://localhost:3916";
  let last = await readLast(to), fresh = 0, more = true;
  const line = () => \`\${dryRun ? "would copy" : "new"}: \${fresh}, last: \${last}\`;
  try {
    while (more && !stopping.aborted) {
      const page = await getPage(base, last, { timeout, stopping, say });
      if (!dryRun) await saveOrders(to, page.orders);
      fresh += page.orders.length;
      last = page.orders.at(-1)?.id ?? last;
      more = page.more && page.orders.length > 0;
      say(\`\${page.orders.length} orders, up to \${last}\`);
    }
  } catch (error) {
    if (error.name !== "AbortError") throw Object.assign(error, { line: line() });
  }
  return line();
}

try {
  const command = readCommand();
  if (command.help) console.log(HELP);
  else if (command.check) console.log((await checkCopy(command.to)).join("\\n"));
  else console.log(await copy(command));
} catch (error) {
  if (error.line) console.log(error.line);                           // what was saved before it failed
  say(error.usage ? \`\${error.message}\\n\\n\${HELP}\` : error.message);
  process.exitCode = error.usage ? 2 : 1;
}

// ----- client.mjs -----
// client.mjs: asks the shop, and knows when it makes sense to ask again
import { setTimeout as wait } from "node:timers/promises";

const TRIES = 3;

export async function getPage(base, after, { timeout, stopping, say }) {
  const url = new URL("/orders", base);
  url.search = new URLSearchParams({ after, size: 50 });
  for (let attempt = 1; ; attempt += 1) {
    let problem, pause = 200 * attempt;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
      if (response.ok) return await response.json();
      problem = \`the shop said \${response.status}\`;
      await response.body?.cancel();
      if (response.status !== 503) throw Object.assign(new Error(problem), { final: true });       // asking again will not help
      pause = Number(response.headers.get("retry-after") ?? 1) * 1000;
    } catch (error) {
      if (error.final) throw error;
      problem = error.name === "TimeoutError" ? \`no answer in \${timeout} ms\` : \`I cannot reach the shop (\${error.cause?.code ?? error.message})\`;
    }
    if (attempt === TRIES) throw new Error(\`\${problem}, \${TRIES} times\`);
    say(\`\${problem}, I try again in \${pause} ms\`);
    await wait(pause, undefined, { signal: stopping });              // the signal cuts the wait, and never an answer on its way
  }
}

// ----- store.mjs -----
// store.mjs: the folder with the copy. One file for each month, one order on each line, and state.json
import { createReadStream } from "node:fs";
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { join } from "node:path";

const ENDING = ".jsonl";

async function save(path, text) {                                    // the old file or the new one, never a half
  await writeFile(\`\${path}.tmp\`, text);
  await rename(\`\${path}.tmp\`, path);
}

export function monthOf(order) {                                     // this text becomes a file name, so trust nothing
  const month = String(order.date).slice(0, 7), time = Date.parse(\`\${month}-01\`);
  const again = Number.isNaN(time) ? "" : new Date(time).toISOString().slice(0, 7);         // there and back: Date.parse alone accepts "../.-12" too
  if (again !== month) throw new Error(\`order \${order.id}: I do not understand the date \${JSON.stringify(order.date)}\`);
  return month;
}

export async function readLast(folder) {
  let text;
  try { text = await readFile(join(folder, "state.json"), "utf8"); }
  catch (error) { if (error.code === "ENOENT") return 0; throw error; }       // the first run
  let last;
  try { last = JSON.parse(text).last; } catch { /* the line below speaks about it */ }
  if (!Number.isInteger(last)) throw new Error("state.json is broken. Look at it, or delete it to copy everything again");
  return last;
}

export async function eachOrder(folder, month, use) {                // line by line, however long the file is
  let line = 0;
  for await (const text of createInterface({ input: createReadStream(join(folder, month + ENDING), "utf8") })) {
    line += 1;
    let order;
    try { order = JSON.parse(text); } catch { throw new Error(\`\${month}\${ENDING}, line \${line}: this is not JSON\`); }
    use(order, line);
  }
}

export async function saveOrders(folder, orders) {
  const months = Map.groupBy(orders, monthOf);                       // a bad date stops us here, before anything is written
  await mkdir(folder, { recursive: true });
  for (const [month, fresh] of months) {
    const all = new Map();                                           // by number: an order that comes twice stands here once
    try { await eachOrder(folder, month, order => all.set(order.id, order)); }
    catch (error) { if (error.code !== "ENOENT") throw error; }      // the first orders of this month
    for (const order of fresh) all.set(order.id, order);
    const sorted = [...all.values()].sort((a, b) => a.id - b.id);
    await save(join(folder, month + ENDING), sorted.map(order => \`\${JSON.stringify(order)}\\n\`).join(""));
  }
  if (orders.length > 0) await save(join(folder, "state.json"), JSON.stringify({ last: orders.at(-1).id }));      // last of all
}

export async function checkCopy(folder) {
  const months = (await readdir(folder)).filter(name => name.endsWith(ENDING)).map(name => name.slice(0, -ENDING.length)).sort();
  const seen = new Set(), lines = [];
  let count = 0, sum = 0, highest = 0;
  for (const month of months) {
    let monthCount = 0, monthSum = 0;
    await eachOrder(folder, month, (order, line) => {
      const fault = seen.has(order.id) ? \`order \${order.id} is here twice\` : monthOf(order) !== month ? \`order \${order.id} belongs to another month\` : "";
      if (fault) throw new Error(\`\${month}\${ENDING}, line \${line}: \${fault}\`);
      seen.add(order.id);
      highest = Math.max(highest, order.id);
      monthCount += 1;
      monthSum += order.bags * order.price;
    });
    lines.push(\`\${month}: \${monthCount} orders, \${monthSum.toFixed(2)} SAR\`);
    count += monthCount;
    sum += monthSum;
  }
  const last = await readLast(folder);
  if (last !== highest) throw new Error(\`state.json says \${last}, and the last order in the files is \${highest}\`);
  return [...lines, \`total: \${count} orders, \${sum.toFixed(2)} SAR\`];
}

// ----- evening.mjs -----
// evening.mjs: the work of each evening. First the copy, then the check, and one line in the log
import { execFile } from "node:child_process";
import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs, promisify } from "node:util";

const run = promisify(execFile);
const { values } = parseArgs({ options: { to: { type: "string", default: join(import.meta.dirname, "orders") } } });

async function step(...options) {                                    // never throws: how it ended is part of the answer
  const args = [join(import.meta.dirname, "copy.mjs"), "--to", values.to, ...options];
  const { code = 0, stdout, stderr } = await run(process.execPath, args, { timeout: 10 * 60_000 }).catch(error => error);
  process.stdout.write(stdout);
  process.stderr.write(stderr);
  return { code: Number.isInteger(code) ? code : 1, text: stdout.trim().split("\\n").at(-1) };
}

process.on("SIGINT", () => {});                                      // Ctrl+C reaches the copy too: it stops cleanly, and we wait for it

const steps = [await step()];
if (steps[0].code === 0) steps.push(await step("--check"));
const { code } = steps.at(-1);

await mkdir(values.to, { recursive: true });
await appendFile(join(values.to, "evening.log"), \`\${new Date().toISOString()} code=\${code} \${steps.map(one => one.text).filter(Boolean).join(" | ")}\\n\`);
process.exitCode = code;`,
  pitfalls: [
    B('الفاحص يقول إن `state.json` تقدم مع أن شهراً لم يُكتب: الدفتر يُحفظ قبل الملفات، أو لا تنتظر الحفظ بـ`await`.', 'The checker says that `state.json` moved on although a month was not written: the notebook is saved before the files, or an `await` is missing at the saving.'),
    B('‏`nobody listens for SIGINT`: تضيف الدالة بعد أول صفحة. أضفها قبل أن تبدأ الحلقة.', '`nobody listens for SIGINT`: you add the function after the first page. Add it before the loop begins.'),
    B('رقم الخروج 1 بعد `Ctrl+C`: الانتظار المقطوع يرمي `AbortError`، فعاملته كفشل. افحص `error.name`.', 'The exit code is 1 after a `Ctrl+C`: a wait that is cut off throws an `AbortError`, and you treated it as a failure. Look at `error.name`.'),
    B('اسم فيه سطر جديد كسر ملفك: جمعت السطر بيدك. ‏`JSON.stringify` تكتبه `\\n`، فيبقى الطلب سطراً واحداً.', 'A name with a line break broke your file: you put the line together by hand. `JSON.stringify` writes it as `\\n`, so that the order stays one line.'),
    B('تفحص التاريخ بـ`Date.parse` وحدها: تقبل أشياء كثيرة. ‏`Date.parse("../.-12-01")` رقم وليست `NaN`، والمسار يخرج من المجلد. اذهب وارجع: حوّلها إلى تاريخ ثم إلى نص، وقارن بالأصل.', 'You check the date with `Date.parse` alone: it accepts a great deal. `Date.parse("../.-12-01")` is a number and not `NaN`, and that path leads out of the folder. Go there and back: turn it into a date and then into text again, and compare with the original.'),
    B('‏`ENOENT` في المرة الأولى: لا مجلد ولا دفتر ولا ملف شهر بعد. هذا هو البدء، وليس خطأ. وكل رمز آخر خطأ.', 'An `ENOENT` the first time: there is no folder, no notebook and no month yet. That is the beginning and not an error. And each other code is an error.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconst all = new Map([[1, "a"], [2, "b"]]);\nfor (const [id, v] of [[2, "b"], [3, "c"]]) all.set(id, v);\nconsole.log(all.size);\n```', 'What is printed?\n\n```js\nconst all = new Map([[1, "a"], [2, "b"]]);\nfor (const [id, v] of [[2, "b"], [3, "c"]]) all.set(id, v);\nconsole.log(all.size);\n```'), ['3'], B('الرقم 2 جاء مرتين، ووقف في مكانه نفسه. لذلك لا تخاف من الإعادة.', 'The number 2 came twice and stands at the same place. That is why a repeat does no harm.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst order = { name: "Maha\\nAli" };\nconst line = JSON.stringify(order);\nconsole.log(line.split("\\n").length);\n```', 'What is printed?\n\n```js\nconst order = { name: "Maha\\nAli" };\nconst line = JSON.stringify(order);\nconsole.log(line.split("\\n").length);\n```'), ['1'], B('‏JSON تكتب السطر الجديد حرفين: شرطة مائلة و`n`. فيبقى الطلب سطراً واحداً.', 'JSON writes a line break as two letters, a backslash and an `n`. So the order stays on one line.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst codes = { done: 0, failed: 1, usage: 2 };\nconst error = { usage: true };\nconsole.log(error.usage ? codes.usage : codes.failed);\n```', 'What is printed?\n\n```js\nconst codes = { done: 0, failed: 1, usage: 2 };\nconst error = { usage: true };\nconsole.log(error.usage ? codes.usage : codes.failed);\n```'), ['2'], B('الأمر الخاطئ له رقم وحده، فيعرف من شغّله أن الإعادة لا تنفع.', 'A wrong command has a number of its own, so whoever started it knows that trying again is no use.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst last = undefined ?? 0;\nconst orders = [];\nconsole.log(orders.at(-1)?.id ?? last);\n```', 'What is printed?\n\n```js\nconst last = undefined ?? 0;\nconst orders = [];\nconsole.log(orders.at(-1)?.id ?? last);\n```'), ['0'], B('صفحة فارغة لا آخر لها، فنبقي الرقم الذي عندنا.', 'An empty page has no last one, so we keep the number that we have.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst date = "2026-12-05";\nconsole.log(`${date.slice(0, 7)}.jsonl`);\n```', 'What is printed?\n\n```js\nconst date = "2026-12-05";\nconsole.log(`${date.slice(0, 7)}.jsonl`);\n```'), ['2026-12.jsonl'], B('أول سبعة أحرف هي السنة والشهر. وافحصها قبل أن تصير اسم ملف.', 'The first seven letters are the year and the month. Check them before they become a file name.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst bytes = new TextEncoder().encode("بن");\nconsole.log(bytes.length);\n```', 'What is printed?\n\n```js\nconst bytes = new TextEncoder().encode("بن");\nconsole.log(bytes.length);\n```'), ['4'], B('كل حرف عربي بايتان في UTF-8. طول النص ليس حجم الملف.', 'Each Arabic letter is two bytes in UTF-8. The length of a text is not the size of a file.'), {}),
    T(B('أي رمز خطأ يقول إن الملف غير موجود؟', 'Which error code says that the file is not there?'), ['ENOENT'], B('غالباً تسأل عن هذا الرمز وحده، وترمي كل خطأ آخر كما هو.', 'Most of the time you ask for this one alone, and throw each other one.'), {}),
    T(B('أكمل: المجلد الذي فيه ملف البرنامج نفسه: `import.meta.____`', 'Complete: the folder that holds the file of the program itself: `import.meta.____`'), ['dirname', 'import.meta.dirname'], B('و`process.cwd()` هو المكان الذي وقف فيه من كتب الأمر.', 'And `process.cwd()` is the place where the one who typed the command stood.'), {}),
    T(B('برنامج A يكتب `3` في `process.exitCode`. ما قيمة `error.code` عند من شغّله بـ`execFile`؟', 'Program A puts `3` into `process.exitCode`. What is `error.code` for the one who ran it with `execFile`?'), ['3'], B('أي رقم غير الصفر يصير خطأ، ومعه `stdout` و`stderr`.', 'Each number that is not zero becomes an error, and `stdout` and `stderr` come with it.'), {}),
    T(B('أكمل: إشارة `Ctrl+C` اسمها `____`.', 'Complete: the signal of `Ctrl+C` is called `____`.'), ['SIGINT'], B('والخادم يرسل `SIGTERM` حين يريد إيقافه. استمع للاثنتين.', 'And a server sends a `SIGTERM`. Listen for both.'), {}),
    T(B('في أي قناة يكتب `console.error`: ‏`stdout` أم `stderr`؟', 'Which channel does `console.error` write to, `stdout` or `stderr`?'), ['stderr'], B('لذلك يبقى ملف النتيجة نظيفاً مع `>`، والكلام على الشاشة.', 'That is why the result file stays clean with a `>`, and the talk is on the screen.'), {}),
    O(B('رتّب حفظ صفحة واحدة من الطلبات.', 'Put in order how one page of orders is saved.'), [
      B('نفحص تواريخ الصفحة كلها', 'check all dates of the page'),
      B('نقرأ ملف الشهر الموجود', 'read the file of the month that is there'),
      B('نضع الطلبات الجديدة فوقه بالرقم', 'lay the new orders over it, by number'),
      B('نكتب ملفاً جانبياً ونغيّر اسمه', 'write a file next to it, and rename it'),
      B('نكتب `state.json`', 'write `state.json`')
    ], B('الفحص قبل أي كتابة، والدفتر بعد كل كتابة.', 'The check is before all writing, and the notebook after all of it.')),
    O(B('رتّب ما يفعله برنامج سطر الأوامر.', 'Put in order what a command-line program does.'), [
      B('يقرأ الأمر ويفحصه', 'reads the command and checks it'),
      B('يستمع للإشارات', 'listens for the signals'),
      B('يعمل، ويكتب تقدمه على `stderr`', 'works, and writes its progress to `stderr`'),
      B('يطبع النتيجة على `stdout`', 'prints the result on `stdout`'),
      B('ينتهي برقم خروج', 'ends with an exit code')
    ], B('الأمر الخاطئ ينتهي هنا في أول خطوة، قبل أن يبدأ أي عمل.', 'A wrong command ends before any work begins.')),
    O(B('رتّب عمل المساء في `evening.mjs`.', 'Put in order the work of `evening.mjs`.'), [
      B('يشغّل النسخ', 'runs the copy'),
      B('ينظر في رقم الخروج', 'looks at the exit code'),
      B('يشغّل الفحص إن كان صفراً', 'runs the check if it is zero'),
      B('يضيف سطراً إلى السجل', 'adds a line to the log'),
      B('ينتهي برقم آخر خطوة', 'ends with the code of the last step')
    ], B('السطر يُكتب في الحالتين، فمساء بلا سطر يعني أن البرنامج لم يعمل أصلاً.', 'The line is written in both cases, so an evening without a line means that the program did not run at all.')),
    Q(B('لماذا يُكتب `state.json` بعد ملفات الأشهر؟', 'Why is `state.json` written after the files of the months?'), [
      B('فلا يعد بما ليس محفوظاً', 'so that it promises nothing that is not saved'),
      B('لأنه أصغر ملف في المجلد', 'because it is the smallest file in the folder'),
      B('لأن الأسماء ترتب هكذا', 'because the names are sorted that way'),
      B('ليقرأه المتجر قبل السؤال التالي', 'so that the shop reads it before the next question')
    ], B('التوقف بينهما يعيد صفحة، والإعادة لا تضر. والعكس يضيّع صفحة إلى الأبد.', 'A stop between them repeats a page, and that does no harm. The other way round loses a page for good.')),
    Q(B('تضيف كل صفحة بـ`appendFile`، ثم تكتب الدفتر. توقف البرنامج بينهما. ماذا تجد بعد التشغيل التالي؟', 'You add each page with `appendFile`, and then write the notebook. The program stops between the two. What do you find after the next run?'), [
      B('صفحة مكتوبة مرتين', 'one page that is written twice'),
      B('صفحة ناقصة في الوسط', 'one page that is missing in the middle'),
      B('ملفاً فارغاً', 'an empty file'),
      B('كل شيء كما يجب', 'all as it should be')
    ], B('الدفتر لم يعرف بها، فجاءت من جديد. الكتابة بالرقم تمنع التكرار.', 'The notebook did not know of it, so it came again. Writing by number prevents the double.')),
    Q(B('‏`writeFile("orders.json", text)` توقف في وسطه. ماذا في الملف؟', '`writeFile("orders.json", text)` is stopped in the middle. What is in the file?'), [
      B('جزء من الجديد أو لا شيء', 'a part of the new one, or nothing'),
      B('القديم كاملاً', 'the whole old one'),
      B('القديم ثم الجديد', 'the old one and then the new one'),
      B('الجديد كاملاً، فالنظام يكمله', 'the whole new one, as the system finishes it')
    ], B('يُفرغ الملف أولاً ثم يُكتب. لذلك نكتب جانباً ونغيّر الاسم.', 'The file is emptied first and then written. That is why we write next to it and rename.')),
    Q(B('عشرة أعمال معاً تقرأ عدّاداً من ملف وتزيده واحداً وتحفظه. ما القيمة في الآخر غالباً؟', 'Ten jobs at once read a counter from a file, add one, and save it. What is the value at the end, most likely?'), [
      B('أقل من عشرة', 'less than ten'),
      B('عشرة بالضبط', 'exactly ten'),
      B('أكثر من عشرة', 'more than ten'),
      B('صفر دائماً', 'always zero')
    ], B('كلها قرأت الرقم القديم نفسه. اجعل القراءة والحفظ في دور واحد.', 'They all read the same old number. Put the reading and the saving into one queue.')),
    Q(B('‏`JSON.parse` تشكو من أول حرف، والملف يبدو سليماً. ما السبب الغالب؟', '`JSON.parse` complains of the first letter, and the file looks fine. What is the likely reason?'), [
      B('علامة BOM في أوله', 'a BOM at its beginning'),
      B('الملف كبير جداً', 'the file is too large'),
      B('الاسم فيه مسافة', 'the name has a space in it'),
      B('ينقصه سطر في آخره', 'a line is missing at its end')
    ], B('يضعها بعض برامج Windows ولا تُرى. ‏`TextDecoder` تزيلها.', 'Some Windows programs put it there, and it cannot be seen. A `TextDecoder` takes it away.')),
    Q(B('اسم الملف يأتي من عميل: ‏`../../config.env`. ما الفحص الصحيح؟', 'A file name comes from a customer: `../../config.env`. What is the right check?'), [
      B('أن يبقى المسار الكامل داخل المجلد', 'that the full path stays inside the folder'),
      B('أن ينتهي الاسم بـ`.env`', 'that the name ends in `.env`'),
      B('أن يكون الاسم أقصر من خمسين حرفاً', 'that the name has fewer than fifty letters'),
      B('أن يكون الملف موجوداً', 'that the file is there')
    ], B('احسبه بـ`resolve`، ثم قارنه بالمجلد. والحذف بالبحث عن `..` ينسى صوراً أخرى.', 'Work it out with `resolve`, and compare it with the folder. Looking for `..` and deleting it forgets other forms.')),
    Q(B('يعمل البرنامج من مجلده، ومن جدول المهام يقول `ENOENT: config.json`. لماذا؟', 'The program works from its folder, and from the task scheduler it says `ENOENT: config.json`. Why?'), [
      B('المسار يُحسب من مجلد آخر', 'the path counts from another folder'),
      B('الجدول يمنع قراءة JSON', 'the scheduler forbids reading JSON'),
      B('الملف حُذف في الليل', 'the file was deleted at night'),
      B('النسخة هناك من Node قديمة', 'the Node there is an old one')
    ], B('لكل من يشغّله مكان وقوف. استعمل `import.meta.dirname` لملفات البرنامج.', 'Whoever starts it stands somewhere else. Use `import.meta.dirname` for the files of the program.')),
    Q(B('لماذا `join(folder, name)` وليس `folder + "/" + name`؟', 'Why `join(folder, name)`, and not `folder + "/" + name`?'), [
      B('تنظّف الشرطات والنقاط', 'it tidies the slashes and the dots'),
      B('تصنع المجلد إن لم يوجد', 'it makes the folder if it is not there'),
      B('تفحص أن الملف موجود', 'it checks that the file is there'),
      B('تمنع الخروج من المجلد', 'it stops a way out of the folder')
    ], B('تحسب نصاً فقط، ولا تلمس القرص. و`..` في الاسم تخرج بك كما كانت.', 'It only works out a text and does not touch the disk. And a `..` in the name still leads out.')),
    Q(B('في الأمر `--timeout soon`. ماذا يفعل برنامج جيد؟', 'The command has `--timeout soon`. What does a good program do?'), [
      B('يشرح على `stderr` وينتهي بـ2', 'explains it on `stderr`, and ends with 2'),
      B('يأخذ القيمة المعتادة بصمت', 'takes the usual value without a word'),
      B('يعمل بلا حد للوقت', 'works without a limit of time'),
      B('يسأل عن رقم آخر وينتظر الجواب', 'asks for a number and waits for the answer')
    ], B('‏`Number("soon")` هي `NaN`، وكل مقارنة معها خاطئة. افحص قبل العمل.', '`Number("soon")` is `NaN`, and each comparison with it is false. Check before the work.')),
    Q(B('شغّل أحدهم `node copy.mjs > out.txt`، فوجد في الملف أسطر التقدم. ما الخطأ؟', 'Somebody ran `node copy.mjs > out.txt` and found the lines of progress in the file. What is wrong?'), [
      B('التقدم مكتوب بـ`console.log`', 'the progress is written with `console.log`'),
      B('ينقص الأمر `--quiet`', 'the command needs a `--quiet`'),
      B('‏`>` تنقل كل ما على الشاشة', 'a `>` takes all that is on the screen'),
      B('الملف كان موجوداً من قبل', 'the file was there before')
    ], B('‏`>` تنقل `stdout` وحدها. اكتب الكلام بـ`console.error`.', 'A `>` takes `stdout` alone. Write the talk with `console.error`.')),
    Q(B('لماذا `process.exitCode = 1` أفضل غالباً من `process.exit(1)`؟', 'Why is `process.exitCode = 1` better than `process.exit(1)` most of the time?'), [
      B('يترك ما بدأ ينتهي', 'it lets what has begun come to its end'),
      B('يعمل في Windows أيضاً', 'it works on Windows too'),
      B('يكتب الخطأ في السجل', 'it writes the error into the log'),
      B('يقبل أرقاماً أكبر', 'it takes larger numbers')
    ], B('‏`exit` تقطع في الحال، وقد تضيع كتابة لم تكتمل.', '`exit` cuts at once, and a writing that is not finished may be lost.')),
    Q(B('برنامج يسأل «متأكد؟ (y/n)»، ويعمل في الليل بلا إنسان. ما التصميم الأفضل؟', 'A program asks “Are you sure? (y/n)”, and runs at night with nobody there. What is the better design?'), [
      B('خيار `--yes`، وبدونه يرفض', 'an option `--yes`, and it refuses without it'),
      B('ينتظر الجواب حتى الصباح', 'it waits for the answer until the morning'),
      B('يعدّ الصمت موافقة بعد دقيقة', 'it takes silence as a yes after a minute'),
      B('يعيد السؤال كل خمس دقائق', 'it asks again every five minutes')
    ], B('من يكتب الجدول يوافق مرة بخيار واضح. والصمت ليس موافقة.', 'Whoever writes the schedule agrees once, with a clear option. And silence is no consent.')),
    Q(B('ماذا تفعل `--dry-run` في أداة جيدة؟', 'What does `--dry-run` do in a good tool?'), [
      B('كل شيء إلا التغيير', 'everything except the change'),
      B('لا شيء، وتنتهي بصفر', 'nothing, and it ends with a zero'),
      B('التغيير في نسخة احتياطية', 'the change in a backup copy'),
      B('نصف العمل للتجربة', 'half of the work, as a trial')
    ], B('تقرأ وتسأل وتحسب بالكود نفسه، وتقول ماذا كانت ستكتب.', 'It reads, asks and works out with the same code, and says what it would have written.')),
    Q(B('جاءت `SIGTERM`. أي عمل يُقطع في الحال؟', 'A `SIGTERM` comes. Which work is cut off at once?'), [
      B('انتظار خمس دقائق قبل محاولة', 'a wait of five minutes before a try'),
      B('إرسال دفعة بدأ', 'the sending of a payment that has begun'),
      B('تغيير اسم الملف المؤقت', 'the renaming of the temp file'),
      B('كتابة الدفتر', 'the writing of the notebook')
    ], B('الانتظار لا يترك نصف عمل. والباقي يكتمل، فهو أجزاء من ثانية.', 'A wait leaves no half of a job. The rest is finished, as it takes a part of a second.')),
    Q(B('الموعد الأخير `setTimeout(() => process.exit(1), 8000)` بلا `unref`. ماذا يحدث؟', 'The deadline is `setTimeout(() => process.exit(1), 8000)` without an `unref`. What happens?'), [
      B('كل توقف يأخذ ثماني ثوانٍ', 'each stop takes eight seconds'),
      B('لا يعمل الموعد أبداً', 'the deadline never comes'),
      B('يتوقف البرنامج في الحال', 'the program stops at once'),
      B('يتكرر كل ثماني ثوانٍ', 'it repeats every eight seconds')
    ], B('المؤقت نفسه يُبقي البرنامج حياً، ثم ينهيه بالرقم 1.', 'The timer itself keeps the program alive, and then ends it with a 1.')),
    Q(B('برنامجك يحفظ فقط حين يتوقف بنظافة. ما الخطر؟', 'Your program saves only when it stops cleanly. What is the danger?'), [
      B('انقطاع الكهرباء يضيّعه', 'if the power goes, all is lost'),
      B('الحفظ يصير أبطأ', 'the saving gets slower'),
      B('‏`Ctrl+C` لا يعمل معه', '`Ctrl+C` does not work with it'),
      B('الملف يُكتب مرتين', 'the file is written twice')
    ], B('التوقف النظيف ليس مضموناً. احفظ في الطريق بعد كل جزء.', 'A clean stop is not guaranteed. Save on the way, after each part.')),
    Q(B('‏`uncaughtException` وصل. ما الصحيح؟', 'An `uncaughtException` comes. What is right?'), [
      B('سطر في السجل، ثم الانتهاء بـ1', 'a line in the log, and then an end with 1'),
      B('سطر في السجل، ثم الإكمال', 'a line in the log, and then go on'),
      B('إعادة آخر دالة', 'run the last function again'),
      B('تجاهله إن كان نادراً', 'leave it alone if it is rare')
    ], B('لا أحد يعرف ما بقي سليماً. البدء من الدفتر أسلم.', 'Nobody knows what is still sound. To begin from the notebook is safer.')),
    Q(B('الأمر `` exec(`zip out.zip ${name}`) ``، والاسم كتبه عميل. ما الإصلاح؟', 'The command is `` exec(`zip out.zip ${name}`) ``, and a customer typed the name. What is the repair?'), [
      B('‏`execFile` مع قائمة كلمات', '`execFile` with a list of words'),
      B('علامتا تنصيص حول الاسم', 'quotes around the name'),
      B('حذف علامة `&` من الاسم', 'deleting the `&` from the name'),
      B('تشغيله في مجلد آخر', 'running it in another folder')
    ], B('بلا نافذة أوامر لا معنى لأي علامة. والتنصيص يُكسر بعلامة تنصيص.', 'Without a command window no sign has a meaning. And quotes are broken by a quote.')),
    Q(B('برنامج آخر انتهى بالرقم 4. أين تجد السبب؟', 'Another program ended with the number 4. Where do you find the reason?'), [
      '`error.stderr`',
      '`error.signal`',
      '`error.cmd`',
      '`error.killed`'
    ], B('رسالة الخطأ تذكر الأمر وحده. والبرنامج كتب سببه على `stderr`.', 'The message names the command alone. The program wrote its reason to `stderr`.')),
    Q(B('برنامج له نافذة انتهى بصفر في لحظة، وما زال يعمل. لماذا؟', 'A program with a window ended with a zero in a moment, and it is still working. Why?'), [
      B('شغّلنا مُطلِقه الصغير', 'we ran its small launcher'),
      B('الصفر يعني أنه يعمل', 'a zero means that it is working'),
      B('‏`execFile` لا تنتظر أبداً', '`execFile` never waits'),
      B('ينقصه `cwd` صحيح', 'it needs a right `cwd`')
    ], B('ابحث في خيارات البرنامج عن شيء مثل `--wait`، فينتظر حتى يُغلق.', 'Look in its options for something like `--wait`.')),
    Q(B('ملف سجل من 6 غيغابايت. تريد عدد الأخطاء فيه. ما الطريقة؟', 'A log file has 6 gigabytes. You want the number of errors in it. Which way?'), [
      B('سطراً سطراً، وعدّاد واحد', 'line by line, and one counter'),
      B('‏`readFile` ثم `filter`', '`readFile` and then `filter`'),
      B('سطراً سطراً إلى قائمة ثم `length`', 'line by line into a list, and then `length`'),
      B('تقسيمه بيدك إلى ستة ملفات', 'splitting it by hand into six files')
    ], B('العدّاد لا يكبر مع الملف. والقائمة تكبر معه حتى تمتلئ الذاكرة.', 'A counter does not grow with the file. A list grows with it until the memory is full.')),
    Q(B('لماذا `pipeline` بدلاً من نسخ كل قطعة بيدك؟', 'Why a `pipeline`, and not copy each piece by hand?'), [
      B('تنتظر البطيء وتغلق عند الفشل', 'it waits, and closes on a failure'),
      B('تضغط الملف بلا طلب منك', 'it packs the file without being asked'),
      B('تقرأ الملف كله مرة واحدة', 'it reads the whole file at once'),
      B('تعمل بلا `await`', 'it works without an `await`')
    ], B('وترمي خطأ واحداً من أي جزء فشل، فتمسكه في مكان واحد.', 'And it throws one error from whichever part failed, so you catch it in one place.')),
    Q(B('لماذا `mkdtemp` وليس مجلد ثابت اسمه `temp`؟', 'Why `mkdtemp`, and not a fixed folder called `temp`?'), [
      B('نسختان معاً لا تختلطان', 'two copies at once do not mix'),
      B('يحذف نفسه في النهاية', 'it deletes itself at the end'),
      B('أسرع من القرص العادي', 'it is faster than the usual disk'),
      B('لا يحتاج إلى مساحة', 'it needs no space')
    ], B('اسم جديد في كل مرة. والحذف عملك أنت في `finally`.', 'There is a new name each time. And the removal is your job, in the `finally`.')),
    Q(B('المتجر أجاب 404 على سؤال الطلبات. لماذا لا نعيد المحاولة؟', 'The shop answered the question for orders with a 404. Why do we not try again?'), [
      B('العنوان خاطئ، والانتظار لا يصلحه', 'the address is wrong, and waiting does not mend it'),
      B('المتجر يمنعنا بعد محاولتين', 'the shop shuts us out after two tries'),
      B('‏404 تعني أنه لا جديد اليوم', 'a 404 means that there is nothing new today'),
      B('‏`fetch` لا تستطيع أن تعيد', '`fetch` is not able to repeat')
    ], B('أعد ما قد يتغير وحده: مشغول، أو خط انقطع، أو جواب تأخر.', 'Repeat what may change by itself: busy, a line that broke, an answer that is late.')),
    Q(B('الدفتر تالف. لماذا لا نبدأ من الصفر تلقائياً؟', 'The notebook is broken. Why do we not begin from zero by ourselves?'), [
      B('التلف خبر يجب أن يراه إنسان', 'the damage is news that a person has to see'),
      B('النسخ من الصفر ممنوع في المتجر', 'the shop forbids a copy from zero'),
      B('‏Node لا يكتب فوق ملف تالف', 'Node does not write over a broken file'),
      B('الأرقام القديمة حُذفت هناك', 'the old numbers were deleted there')
    ], B('قد يكون القرص يتلف. والبدء بصمت يخفي ذلك، ويعيد العمل كله.', 'The disk may be failing. A silent new start hides that, and does all the work again.')),
    Q(B('نسخة احتياطية تعمل كل ليلة منذ سنة. متى تعرف أنها سليمة؟', 'A backup has run each night for a year. When do you know that it is sound?'), [
      B('حين تقرؤها وتقارن الأعداد', 'when you read it and compare the numbers'),
      B('حين ينتهي البرنامج بصفر', 'when the program ends with a zero'),
      B('حين يكبر المجلد كل ليلة', 'when the folder grows each night'),
      B('حين لا يشكو أحد منها', 'when nobody complains of it')
    ], B('لهذا يعمل `--check` بعد كل نسخ، ويقرأ كل سطر من جديد.', 'That is why `--check` runs after each copy and reads every line again.'))
  ]
};
