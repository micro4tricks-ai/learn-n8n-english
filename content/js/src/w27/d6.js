// JavaScript week 27, day 6 — review, the project (mokha-guard: the learner writes the tests for a small shop, and a checker tries them on many wrong copies of it) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 with Vitest 5.0.3: the solution gets 45 of 45, and each of 14 sets of weak tests made on purpose gets less, for the right reason.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع: حارس المتجر', 'Review and project: the guard of the shop'),
  goal: B('تكتب اختبارات لمتجر صغير جاهز، ويجرّبها فاحص على 39 نسخة في كل منها خطأ واحد، وعلى نسخة كُتب داخلها من جديد. ثم اختبار الأسبوع.',
        'You write the tests for a small shop that is ready, and a checker tries them on 39 copies with one mistake in each, and on a copy whose inside was written anew. Then comes the test of the week.'),
  review: [
    B('الاختبار يتذكر ما ستنساه. فائدته يوم تغيّر الكود، لا يوم تكتبه.', 'A test remembers what you will forget. Its use comes on the day when you change the code, and not on the day when you write it.'),
    B('جرّب الحد نفسه وجاريه. الأخطاء لا تسكن في الوسط.', 'Try the border itself and its neighbours. Mistakes do not live in the middle.'),
    B('أخرج القرار إلى دالة نقية، وأدخل الساعة والحظ والشبكة من الباب.', 'Move the decision out into a pure function, and let the clock, chance and the network in by the door.'),
    B('افحص ما يراه من يستعمل الشيء، لا ما في داخله. ثم أفسد الكود وتأكد أن الاختبار يحمرّ.', 'Check what the user of a thing sees, and not what is inside it. Then spoil the code, and make sure that the test goes red.'),
    B('البديل عند الحدود فقط، ومن جواب حقيقي محفوظ. والقطع بينها اختبار تكامل.', 'A stand-in only at the border, taken from a real answer that you saved. And the seams between the pieces need an integration test.'),
    B('ابدأ دون انتظار، أدر الساعة، ثم انتظر. ونظّف في `afterEach`.', 'Begin without waiting, turn the clock, and then wait. And clean up in `afterEach`.')
  ],
  project: B('**المشروع: ‏`mokha-guard`، حارس المتجر.** هذه المرة بالعكس: **الكود جاهز وصحيح**، وأنت تكتب الاختبارات. خمسة ملفات صغيرة من متجر «Mokha Coffee»: الفاتورة، والمواعيد، ورسالة «طلبك جاهز»، والمخزون، والخادم. بعد شهر سيغيّرها شخص لا يعرفها. اختباراتك هي كل ما سيوقفه.\n\n```text\nmokha-guard/\n  package.json                                  given\n  price.js dates.js notify.js stock.js server.js   given: the shop, and it is right\n  check.mjs                                     given: the checker, 45 checks\n  price.test.js     <- yours\n  dates.test.js     <- yours\n  notify.test.js    <- yours\n  stock.test.js     <- yours\n  server.test.js    <- yours\n```\n\nفي المجلد: `npm install --save-dev vitest`. ثم `npx vitest` مفتوحة وأنت تكتب، و`node check.mjs price` حين تظن أن ملفاً انتهى.\n\n**ماذا يفعل الفاحص؟**\n\n1. يشغّل اختباراتك على الكود الصحيح: يجب أن تمر، وكل واحد منها يفحص شيئاً.\n2. يخلط ترتيبها ثلاث مرات، ويشغّلها في نيويورك وأوكلاند، ويتأكد أن لا أحد ينتظر وقتاً حقيقياً، وأنها لا تترك ملفاً بعدها.\n3. يعطيها ثلاثة ملفات **كُتب داخلها من جديد** بالسلوك نفسه: يجب ألا تلاحظ شيئاً.\n4. يضع في كل نسخة من المتجر **خطأ واحداً**، 39 مرة. ويجب أن يحمرّ شيء في كل مرة.\n\n**ما يعد به الكود**، وهذا ما تختبره:\n\n**‏`price.js`**: ‏`receipt(lines, { coupon, pickup })`، وكل المبالغ **بالهللات**.\n\n- عشرة أكياس أو أكثر في الطلب كله: خصم عُشر المجموع، مقرّباً إلى هللة كاملة.\n- كوبون `WELCOME`: ‏30 ريالاً، إن كانت البضاعة **بعد الخصم الأول** 100 ريال أو أكثر. لا تهمه حالة الحروف ولا مسافة في طرفه.\n- التوصيل 20 ريالاً، ومجاني من 200 ريال بعد الخصم، أو مع `pickup`.\n- ‏`vat` هي الضريبة **الموجودة داخل** المجموع (15 من 115).\n- سلة فارغة، أو عدد أكياس ليس صحيحاً موجباً: ‏`RangeError`.\n\n**‏`dates.js`**: ‏`lateOrders(orders, now)` المدفوع غير المرسل منذ يومين كاملين أو أكثر، والأقدم أولاً. و`pickupDay(now)` يوم الاستلام في الرياض: اليوم قبل الساعة 16:00، وغداً منها، ولا استلام يوم الجمعة.\n\n**‏`notify.js`**: ‏`notifyReady(order, send)` تعيد `sent` أو `no phone` أو `wrong number` (خطأ 400، لا يعاد) أو `gave up` بعد ثلاث محاولات، بينها ثانية ثم ثانيتان.\n\n**‏`stock.js`**: ‏`makeStock(start)` فيها `count` و`take` و`put` و`low(min)`: ما هو **أقل من** الحد، مرتباً بالاسم.\n\n**‏`server.js`**: ‏`makeApp({ stock, file })` خادم بلا باب. ‏`POST /orders`: ‏201 برقم جديد وسطر في الملف، أو 409 وكم بقي، أو 422، أو 400، أو 404. ولا يُكتب إلا ما نعرفه.\n\n**طريقة العمل:** ابدأ بـ`stock`، ثم `price`، ثم `dates`، ثم `notify`، ثم `server`. لكل ملف: اقرأ وعوده أعلاه وحوّل كل وعد إلى اختبار أو سطر في جدول، **قبل** أن تسأل الفاحص. فإن قال «لم يلاحظ أحد»، فاسأل نفسك: أي وعد نسيت؟\n\nلا تغيّر ملفات المتجر الخمسة. المجموع `45 of 45`، في نحو نصف دقيقة.',
        '**The project: `mokha-guard`.** This time it is the other way round: **the code is ready and right**, and you write the tests. They are five small files of the shop «Mokha Coffee»: the receipt, the dates, the message “your order is ready”, the stock and the server. A month from now somebody who does not know them will change them. Your tests are all that will stand in the way of a mistake.\n\n```text\nmokha-guard/\n  package.json                                  given\n  price.js dates.js notify.js stock.js server.js   given: the shop, and it is right\n  check.mjs                                     given: the checker, 45 checks\n  price.test.js     <- yours\n  dates.test.js     <- yours\n  notify.test.js    <- yours\n  stock.test.js     <- yours\n  server.test.js    <- yours\n```\n\nIn the folder: `npm install --save-dev vitest`. Then keep `npx vitest` open while you write, and run `node check.mjs price` when you think that a file is finished.\n\n**What does the checker do?**\n\n1. It runs your tests on the right code: they have to pass, and each of them has to check something.\n2. It mixes up their order three times, runs them in New York and in Auckland, and makes sure that nobody waits for real time, and that no file is left behind.\n3. It gives them three files whose **inside was written anew**, with the same behaviour: they must not notice a thing.\n4. Into each copy of the shop it puts **one mistake**, 39 times. Each time something has to go red.\n\n**What the code promises**, which is what you test:\n\n**`price.js`**: `receipt(lines, { coupon, pickup })`, and all sums are in **halalas**.\n\n- Ten bags or more in the whole order: a tenth of the sum off, rounded to a whole halala.\n- The coupon `WELCOME`: 30 riyals off, if the goods come to 100 riyals or more **after the first discount**. Small letters and a space at its end do not matter.\n- Delivery costs 20 riyals, and is free from 200 riyals after the discounts, or with `pickup`.\n- `vat` is the tax that is **already inside** the total (15 out of 115).\n- An empty cart, or a number of bags that is not whole and positive: a `RangeError`.\n\n**`dates.js`**: `lateOrders(orders, now)` gives what was paid two full days ago or more and has not been sent, the oldest first. `pickupDay(now)` is the day for fetching it in Riyadh: today before 16:00, tomorrow from then on, and never on a Friday.\n\n**`notify.js`**: `notifyReady(order, send)` returns `sent`, `no phone`, `wrong number` (an error 400, which is not tried again), or `gave up` after three tries, with one second and then two between them.\n\n**`stock.js`**: `makeStock(start)` has `count`, `take`, `put`, and `low(min)`: what is **below** the limit, sorted by name.\n\n**`server.js`**: `makeApp({ stock, file })` is a server without a door. `POST /orders` gives a 201 with a new number and a line in the file, or a 409 with how many are left, or a 422, a 400 or a 404. Only what we know is written down.\n\n**How to work:** begin with `stock`, then `price`, `dates`, `notify` and `server`. For each file, read its promises above and turn each one into a test or a row of a table, **before** you ask the checker. If it says “nobody noticed”, ask yourself which promise you forgot.\n\nDo not change the five files of the shop. The total is `45 of 45`, in about half a minute.'),
  data: `// ----- package.json -----
{
  "name": "mokha-guard",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run",
    "check": "node check.mjs"
  }
}

// ----- price.js -----
// every sum is in halalas: 100 halalas are one riyal
const COUPONS = { WELCOME: 3000 };

export function receipt(lines, { coupon = "", pickup = false } = {}) {
  if (lines.length === 0) throw new RangeError("the cart is empty");
  let sum = 0, bags = 0;
  for (const line of lines) {
    if (!Number.isInteger(line.bags) || line.bags < 1) throw new RangeError(\`bags of \${line.name}: \${line.bags}\`);
    sum += line.price * line.bags;
    bags += line.bags;
  }
  let off = bags >= 10 ? Math.round(sum / 10) : 0;
  if (sum - off >= 10000) off += COUPONS[coupon.trim().toUpperCase()] ?? 0;
  const delivery = pickup || sum - off >= 20000 ? 0 : 2000;
  const total = sum - off + delivery;
  return { sum, off, delivery, total, vat: Math.round((total * 15) / 115) };
}

// ----- dates.js -----
const HOUR = 60 * 60 * 1000, DAY = 24 * HOUR;

export function lateOrders(orders, now = Date.now()) {
  return orders
    .filter((order) => order.status === "paid" && now - Date.parse(order.paidAt) >= 2 * DAY)
    .sort((a, b) => Date.parse(a.paidAt) - Date.parse(b.paidAt));
}

export function pickupDay(now = Date.now()) {
  const day = new Date(now + 3 * HOUR);                                   // Riyadh, all year round
  if (day.getUTCHours() >= 16) day.setUTCDate(day.getUTCDate() + 1);      // too late for today
  if (day.getUTCDay() === 5) day.setUTCDate(day.getUTCDate() + 1);        // closed on Fridays
  return day.toISOString().slice(0, 10);
}

// ----- notify.js -----
export async function notifyReady(order, send, tries = 3) {
  if (!order.phone) return "no phone";
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      await send(order.phone, \`\${order.name}, your order \${order.id} is ready.\`);
      return "sent";
    } catch (error) {
      if (error.status === 400) return "wrong number";
      if (attempt < tries) await new Promise((go) => setTimeout(go, 1000 * attempt));
    }
  }
  return "gave up";
}

// ----- stock.js -----
export function makeStock(start) {
  const bags = new Map(Object.entries(start));
  const count = (name) => bags.get(name) ?? 0;
  return {
    count,
    take(name, wanted) {
      if (count(name) < wanted) return false;
      bags.set(name, count(name) - wanted);
      return true;
    },
    put(name, more) {
      bags.set(name, count(name) + more);
    },
    low: (min) => [...bags].filter(([, left]) => left < min).map(([name]) => name).sort(),
  };
}

// ----- server.js -----
import { appendFile } from "node:fs/promises";
import { createServer } from "node:http";

export function makeApp({ stock, file }) {
  let last = 0;
  return createServer(async (request, response) => {
    const answer = (status, body) => response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
    if (request.method !== "POST" || request.url !== "/orders") return answer(404, { error: "not here" });
    let text = "", order;
    for await (const piece of request) text += piece;
    try { order = JSON.parse(text); } catch { return answer(400, { error: "not JSON" }); }
    if (!Number.isInteger(order?.bags) || order.bags < 1) return answer(422, { error: "bags: 1 or more" });
    if (!stock.take(order.name, order.bags)) return answer(409, { error: \`only \${stock.count(order.name)} left\` });
    const number = "MK-" + ++last;
    await appendFile(file, JSON.stringify({ number, name: order.name, bags: order.bags }) + "\\n");
    answer(201, { number });
  });
}

// ----- check.mjs -----
// node check.mjs: tries your tests on the right code, and then on many copies of it with one mistake in each
//   node check.mjs price        only the mistakes in price.js, with price.test.js
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";

const here = import.meta.dirname, rooms = join(here, "check-rooms"), ALL = ["price", "dates", "notify", "stock", "server"];
const wanted = ALL.filter((name) => !process.argv[2] || name === process.argv[2]);
const missing = wanted.map((name) => name + ".test.js").filter((name) => !existsSync(join(here, name)));
if (missing.length) { console.log("not written yet:", missing.join(", ")); process.exit(1); }
let vitest;
try { vitest = join(dirname(createRequire(join(here, "x.js")).resolve("vitest/package.json")), "vitest.mjs"); }
catch { console.log("Vitest is not in this folder yet:  npm install --save-dev vitest"); process.exit(1); }

// ----- the mistakes: [file, in words, the right text, the wrong text]
const MISTAKES = [
  ["price", "10 bags get no discount", "bags >= 10", "bags > 10"],
  ["price", "the discount is not rounded", "Math.round(sum / 10)", "sum / 10"],
  ["price", "the coupon is refused at exactly 100 riyals", ">= 10000", "> 10000"],
  ["price", "the coupon looks at the goods before the discount", "if (sum - off >= 10000)", "if (sum >= 10000)"],
  ["price", "the coupon minds a space", "coupon.trim()", "coupon"],
  ["price", "delivery costs something at exactly 200 riyals", ">= 20000", "> 20000"],
  ["price", "fetching it yourself costs as much as delivery", "pickup || ", ""],
  ["price", "the tax is taken on top, and not out of the total", "/ 115", "/ 100"],
  ["price", "half a bag is sold", "!Number.isInteger(line.bags) || ", ""],
  ["price", "an empty cart gets a receipt", "if (lines.length === 0)", "if (lines === null)"],
  ["dates", "after exactly two days it is not late yet", ">= 2 * DAY", "> 2 * DAY"],
  ["dates", "orders that were sent are late too", "order.status === \\"paid\\"", "order.status !== \\"new\\""],
  ["dates", "the newest order comes first", "Date.parse(a.paidAt) - Date.parse(b.paidAt)", "Date.parse(b.paidAt) - Date.parse(a.paidAt)"],
  ["dates", "the day changes at midnight in London", "now + 3 * HOUR", "now"],
  ["dates", "at exactly 16:00 it is still today", "getUTCHours() >= 16", "getUTCHours() > 16"],
  ["dates", "a pickup on a Friday", "if (day.getUTCDay() === 5) day.setUTCDate(day.getUTCDate() + 1);", ""],
  ["dates", "the given time is not used", "pickupDay(now = Date.now()) {", "pickupDay(now = Date.now()) { now = Date.now();"],
  ["notify", "a message to nobody", "if (!order.phone) return \\"no phone\\";", ""],
  ["notify", "the message does not say which order", " \${order.id}", ""],
  ["notify", "a wrong number is tried again", "if (error.status === 400) return \\"wrong number\\";", ""],
  ["notify", "the second wait is as short as the first", "1000 * attempt", "1000"],
  ["notify", "it waits once more after the last try", "if (attempt < tries) await", "await"],
  ["notify", "only two tries", "tries = 3", "tries = 2"],
  ["notify", "it does not wait for the answer", "await send(", "send("],
  ["notify", "it says “sent” in the end, though nothing was", "return \\"gave up\\"", "return \\"sent\\""],
  ["stock", "the last bag cannot be sold", "count(name) < wanted", "count(name) <= wanted"],
  ["stock", "it sells more than there is", "return false;", "bags.set(name, 0);"],
  ["stock", "new bags replace the old ones", "count(name) + more", "more"],
  ["stock", "the limit itself counts as low", "left < min", "left <= min"],
  ["stock", "the low ones are in no order", ".map(([name]) => name).sort()", ".map(([name]) => name)"],
  ["stock", "the number of an unknown coffee is undefined", "bags.get(name) ?? 0", "bags.get(name)"],
  ["stock", "all stocks are one and the same", "export function makeStock(start) {\\n  const bags = new Map(Object.entries(start));", "const bags = new Map();\\nexport function makeStock(start) {\\n  for (const [name, count] of Object.entries(start)) if (!bags.has(name)) bags.set(name, count);"],
  ["server", "every order has the same number", "++last", "1"],
  ["server", "the price of the customer is written down", "{ number, name: order.name, bags: order.bags }", "{ number, ...order }"],
  ["server", "what is missing is sold all the same", "if (!stock.take(order.name, order.bags)) return", "if (!stock.take(order.name, order.bags) && !order) return"],
  ["server", "it does not say how many are left", "only \${stock.count(order.name)} left", "not enough"],
  ["server", "it answers before the address is checked", " || request.url !== \\"/orders\\"", ""],
  ["server", "zero bags are an order", "order.bags < 1", "order.bags < 0"],
  ["server", "a text that is not JSON is called a mistake of the server", "answer(400", "answer(500"],
];
// the same behaviour, written in another way: your tests should not notice
const REWRITTEN = {
  "stock.js": \`const copy = (o) => ({ __proto__: null, ...o });
export const makeStock = (start) => new (class { #b = copy(start); count = (n) => this.#b[n] ?? 0;
  take = (n, w) => { const left = this.count(n) - w; if (left >= 0) this.#b[n] = left; return left >= 0; };
  put = (n, m) => { this.#b = { ...this.#b, [n]: m + this.count(n) }; };
  low = (min) => Object.keys(this.#b).toSorted().filter((n) => this.#b[n] < min); })();\`,
  "notify.js": \`const pause = (ms) => new Promise((go) => { setTimeout(go, ms); });
export async function notifyReady({ phone, name, id }, send, tries = 3) {
  const once = async (n) => { try { await send(phone, name + ", your order " + id + " is ready."); return "sent"; } catch ({ status }) { return status === 400 ? "wrong number" : n < tries ? pause(n * 1000).then(() => once(n + 1)) : "gave up"; } };
  return phone ? once(1) : "no phone";
}\`,
  "price.js": \`export const receipt = (lines, o = {}) => {
  if (!lines.length) throw new RangeError("the cart is empty");
  const odd = lines.find((l) => !(Number.isInteger(l.bags) && l.bags > 0));
  if (odd) throw new RangeError("bags of " + odd.name + ": " + odd.bags);
  const of = (f) => lines.reduce((all, l) => all + f(l), 0), sum = of((l) => l.price * l.bags), tenth = of((l) => l.bags) > 9 ? Math.round(sum / 10) : 0;
  const coupon = (o.coupon ?? "").trim().toLowerCase() === "welcome" && sum - tenth > 9999 ? 3000 : 0, off = tenth + coupon;
  const delivery = o.pickup ? 0 : sum - off > 19999 ? 0 : 2000, total = sum - off + delivery;
  return { total, delivery, off, sum, vat: Math.round((total / 115) * 15) };
};\`,
};

// ----- rooms: a copy of your folder for each
const own = readdirSync(here).filter((name) => name.endsWith(".js") && !(name.endsWith(".test.js") && ALL.includes(name.slice(0, -8)) && !wanted.includes(name.slice(0, -8))));
function room(name, changes = {}) {
  mkdirSync(join(rooms, name), { recursive: true });
  for (const file of own) {
    if (changes[file]) writeFileSync(join(rooms, name, file), changes[file]);
    else copyFileSync(join(here, file), join(rooms, name, file));
  }
}
function run(name, { options = [], zone } = {}) {
  const out = join(rooms, "report.json");
  rmSync(out, { force: true });
  const done = spawnSync(process.execPath, [vitest, "run", "--root", rooms, "--dir", join(rooms, name), "--reporter=json", "--outputFile=" + out, "--testTimeout=4000", "--maxWorkers=4", ...options],
    { cwd: join(rooms, name), encoding: "utf8", env: { ...process.env, ...(zone && { TZ: zone }) } });
  if (!existsSync(out)) throw new Error(done.stderr || done.stdout);
  const files = JSON.parse(readFileSync(out, "utf8")).testResults.map((file) => {
    const tests = file.assertionResults, red = tests.filter((test) => test.status === "failed");
    return { where: relative(rooms, file.name).split(/[\\\\/]/), tests, red: file.status === "failed" && !red.length ? [{ title: "the file itself", failureMessages: [file.message] }] : red };
  });
  return { ok: done.status === 0, files, loose: done.status !== 0 && files.every((file) => !file.red.length) };
}
const first = ({ files, loose }) => {
  for (const file of files) for (const test of file.red) return \`\${file.where.at(-1)}: “\${test.title}”\\n    \${String(test.failureMessages[0]).split("\\n")[0]}\`;
  return loose ? "the tests are green, but a promise failed and nobody waited for it. Run: npx vitest run" : "";
};

const results = [];
const say = (name, note) => { results.push(!note); console.log(note ? \`✗ \${name}\\n    \${note}\` : \`✓ \${name}\`); };
rmSync(rooms, { recursive: true, force: true });
try {
  room("right");
  const right = run("right", { options: ["--expect.requireAssertions"] }), tests = right.files.flatMap((file) => file.tests);
  say(\`your \${tests.length} tests pass on the right code, and each of them checks something\`, tests.some((test) => test.status !== "passed" && test.status !== "failed") ? "a test is skipped or still to do" : first(right));
  if (!results[0]) { console.log("Make this one green first: npx vitest run"); process.exit(1); }
  const slow = tests.find((test) => test.duration >= 950);
  say("nobody really waits", slow && \`“\${slow.title}” takes \${Math.round(slow.duration)} ms. Turn a fake clock.\`);
  say("in any order", [1, 2, 3].map((seed) => first(run("right", { options: ["--sequence.shuffle.tests", "--sequence.seed=" + seed] }))).find(Boolean));
  say("in New York and in Auckland", ["America/New_York", "Pacific/Auckland"].map((zone) => first(run("right", { zone }))).find(Boolean));
  const left = readdirSync(join(rooms, "right")).filter((name) => !own.includes(name));
  const port = own.filter((name) => name.endsWith(".test.js")).find((name) => /\\blisten\\(\\s*[1-9]/.test(readFileSync(join(here, name), "utf8")));
  say("they leave nothing behind in the folder, and ask for no port of their own", left.length ? "left over: " + left.join(", ") : port && \`\${port}: listen(0, …) lets the system choose a free port\`);

  const mistakes = MISTAKES.filter(([file]) => wanted.includes(file));
  mistakes.forEach(([file, , from, to], i) => {
    const text = readFileSync(join(here, file + ".js"), "utf8").replaceAll("\\r\\n", "\\n");
    if (text.split(from).length !== 2) throw new Error(\`\${file}.js was changed: put the given file back\`);
    room("m" + i, { [file + ".js"]: text.replace(from, () => to) });
  });
  room("rewritten", REWRITTEN);
  const all = run(".");
  say("they do not mind when the inside is written anew", first({ files: all.files.filter((file) => file.where[0] === "rewritten") }));
  mistakes.forEach(([file, words], i) => say(\`\${file}: \${words}\`, all.files.some((one) => one.where[0] === "m" + i && one.red.length) ? "" : "nobody noticed: all of your tests stayed green"));
} finally {
  rmSync(rooms, { recursive: true, force: true });
}
console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`npx vitest run` أخضر، و`node check.mjs` يقول `45 of 45`.', '`npx vitest run` is green, and `node check.mjs` says `45 of 45`.'),
    B('أسماء اختباراتك جمل: من يقرؤها وحدها يعرف قواعد المتجر.', 'The names of your tests are sentences: somebody who reads nothing else knows the rules of the shop.'),
    B('لا يوجد بديل إلا لـ`send` والساعة. المخزون والملف في اختبار الخادم حقيقيان.', 'There is no stand-in except for `send` and the clock. The stock and the file in the test of the server are real.'),
    B('أفسدت كل ملف بخطأ من اختراعك أنت، ليس في الفاحص، ولاحظته اختباراتك.', 'You spoiled each file with a mistake of your own making, one that the checker does not have, and your tests noticed it.'),
    B('شغّلت `npx vitest run` عشر مرات متتالية، وكانت خضراء عشر مرات.', 'You ran `npx vitest run` ten times in a row, and it was green ten times.'),
    B('أضفت ملف CI من اليوم الخامس، وتعمل الاختبارات عند كل رفع.', 'You added the CI file of day five, and the tests run on every push.')
  ],
  solution: B('خمسة ملفات، و45 اختباراً بعد أن تُفرد الجداول، ونحو 190 سطراً. تعمل كلها في أقل من ثانية.\n\n**ستة أماكن يقف عندها أكثر الناس:**\n\n- **التقريب.** ‏`Math.round` لا يظهر أثرها إلا مع عدد لا يقسم على عشرة: 11 كيساً بـ25.55 ريالاً. مع أرقام مستديرة يبقى كل شيء أخضر دونها.\n- **«بعد الخصم الأول».** تحتاج إلى سلة قبلها فوق 100 ريال وبعدها تحتها: عشرة أكياس بـ11 ريالاً، 110 ثم 99. اختبار الحد وحده لا يرى أي المبلغين قورن.\n- **مساء الخميس.** القاعدتان معاً: بعد 16:00 فغداً، وغداً جمعة، فالسبت. من اختبر كل قاعدة وحدها فاته ترتيبهما.\n- **«لا انتظار بعد الأخيرة».** الجواب نفسه في الحالتين، والفرق في الساعة: ‏`vi.getTimerCount()` بعد ثلاث ثوان بالضبط يجب أن يكون صفراً.\n- **الرفض لا يغيّر شيئاً.** رمز 409 وحده لا يكفي. المخزون ما زال ثلاثة، والملف لم يُكتب.\n- **سعر من الزبون.** أرسل حقلاً زائداً، وقارن سطر الملف كله.\n\n**ولماذا لا بديل للمخزون في اختبار الخادم؟** لأنه كودنا، وسريع، والوصلة بينهما هي ما نريد أن نراه. البديل هنا كان سيثبت أن الخادم يعمل مع مخزون تخيّلناه.\n\n**وما لا تختبره هذه الملفات:** طلبان في اللحظة نفسها، وقرص ممتلئ، وألف سطر في الملف. والأول مهم، وستعود إليه في الأسبوع 33 مع قاعدة بيانات.',
        'Five files, 45 tests once the tables are counted row by row, and about 190 lines. All of them run in less than a second.\n\n**Six places where most people stop:**\n\n- **Rounding.** What `Math.round` does shows only with a sum that ten does not divide: 11 bags at 25.55 riyals. With round numbers everything stays green without it.\n- **“After the first discount.”** You need a cart that is above 100 riyals before it and below after it: ten bags at 11 riyals, 110 and then 99. A test of the border alone does not see which of the two sums was compared.\n- **Thursday evening.** Both rules at once: after 16:00 means tomorrow, tomorrow is a Friday, so it is Saturday. Whoever tested each rule by itself missed their order.\n- **“No waiting after the last one.”** The answer is the same either way, and the difference is in the clock: after exactly three seconds `vi.getTimerCount()` has to be zero.\n- **A refusal changes nothing.** The status 409 alone is not enough. The stock is still three, and the file was not written.\n- **A price from the customer.** Send a field too many, and compare the whole line of the file.\n\n**And why is there no stand-in for the stock in the test of the server?** Because it is our own code, it is fast, and the seam between the two is what we want to see. A stand-in here would prove that the server works with a stock that we made up.\n\n**And what these files do not test:** two orders at the same moment, a disk that is full, a thousand lines in the file. The first one matters, and you will come back to it in week 33 with a database.'),
  solutionCode: `// ----- price.test.js -----
import { expect, it } from "vitest";
import { receipt } from "./price.js";

const bags = (count, price = 1000) => [{ name: "Decaf", price, bags: count }];

it("adds up every line, and knows the tax inside the total", () => {
  const cart = [{ name: "Decaf", price: 2800, bags: 2 }, { name: "Mug", price: 4500, bags: 1 }];
  expect(receipt(cart)).toEqual({ sum: 10100, off: 0, delivery: 2000, total: 12100, vat: 1578 });
});
it.each([[9, 0], [10, 1000], [11, 1100]])("%i bags take %i halalas off", (count, off) => {
  expect(receipt(bags(count)).off).toBe(off);
});
it("counts the bags of all lines together", () => {
  expect(receipt([...bags(5), ...bags(5)]).off).toBe(1000);
});
it("rounds the discount to a whole halala", () => {
  expect(receipt(bags(11, 2555)).off).toBe(2811);                     // 28105 / 10 = 2810.5
});
it.each([[9999, 0], [10000, 3000]])("the coupon for goods of %i takes %i off", (price, off) => {
  expect(receipt(bags(1, price), { coupon: "WELCOME" }).off).toBe(off);
});
it("looks at the goods after the discount for the coupon", () => {
  expect(receipt(bags(10, 1100), { coupon: "WELCOME" }).off).toBe(1100);      // 11000 - 1100 is below 10000
});
it("forgives small letters and spaces, and ignores what it does not know", () => {
  expect(receipt(bags(1, 10000), { coupon: " welcome " }).off).toBe(3000);
  expect(receipt(bags(1, 10000), { coupon: "HELLO" }).off).toBe(0);
});
it.each([[19999, 2000], [20000, 0]])("delivery for goods of %i costs %i", (price, delivery) => {
  expect(receipt(bags(1, price)).delivery).toBe(delivery);
});
it("costs nothing to fetch it yourself", () => {
  expect(receipt(bags(1), { pickup: true })).toMatchObject({ delivery: 0, total: 1000 });
});
it.each([0, -1, 1.5, "2"])("refuses %s bags", (count) => {
  expect(() => receipt(bags(count))).toThrow("Decaf");
});
it("refuses an empty cart", () => {
  expect(() => receipt([])).toThrow("empty");
});

// ----- dates.test.js -----
import { afterEach, expect, it, vi } from "vitest";
import { lateOrders, pickupDay } from "./dates.js";

afterEach(() => { vi.useRealTimers(); });

const now = Date.parse("2027-01-10T12:00:00Z");
const order = (id, paidAt, status = "paid") => ({ id, paidAt, status });
const ids = (list) => list.map((one) => one.id);

it("is late after exactly two days, and not one second before", () => {
  const orders = [order("a", "2027-01-08T12:00:00Z"), order("b", "2027-01-08T12:00:01Z")];
  expect(ids(lateOrders(orders, now))).toEqual(["a"]);
});
it("looks only at orders that are paid and not sent", () => {
  const old = "2027-01-01T12:00:00Z";
  expect(ids(lateOrders([order("a", old, "sent"), order("b", old, "new"), order("c", old)], now))).toEqual(["c"]);
});
it("puts the one that has waited longest first, and leaves the list alone", () => {
  const orders = [order("a", "2027-01-07T00:00:00Z"), order("b", "2027-01-05T00:00:00Z"), order("c", "2027-01-06T00:00:00Z")];
  expect(ids(lateOrders(orders, now))).toEqual(["b", "c", "a"]);
  expect(ids(orders)).toEqual(["a", "b", "c"]);
});
it.each([
  ["Sunday 15:59", "2027-01-10T12:59:59Z", "2027-01-10"],
  ["Sunday 16:00", "2027-01-10T13:00:00Z", "2027-01-11"],
  ["after midnight in Riyadh", "2027-01-10T21:00:00Z", "2027-01-11"],
  ["Thursday evening", "2027-01-14T14:00:00Z", "2027-01-16"],
  ["Friday morning", "2027-01-15T06:00:00Z", "2027-01-16"],
  ["the last evening of a month", "2027-01-31T14:00:00Z", "2027-02-01"],
])("%s", (name, moment, day) => {
  expect(pickupDay(Date.parse(moment))).toBe(day);
});
it("takes the clock of the computer when nobody gives a time", () => {
  vi.useFakeTimers({ now });
  expect(pickupDay()).toBe("2027-01-10");
  expect(lateOrders([order("a", "2027-01-08T12:00:00Z")])).toHaveLength(1);
});

// ----- notify.test.js -----
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { notifyReady } from "./notify.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

const order = { id: "MK-7", name: "Reem", phone: "0500000001" };
const busy = Object.assign(new Error("busy"), { status: 503 });

it("sends one message to the customer", async () => {
  const send = vi.fn().mockResolvedValue(undefined);
  expect(await notifyReady(order, send)).toBe("sent");
  expect(send).toHaveBeenCalledExactlyOnceWith("0500000001", "Reem, your order MK-7 is ready.");
});
it("sends nothing without a number", async () => {
  const send = vi.fn();
  expect(await notifyReady({ id: "MK-8", name: "Fahad" }, send)).toBe("no phone");
  expect(send).not.toHaveBeenCalled();
});
it("waits one second, and then two", async () => {
  const send = vi.fn().mockRejectedValueOnce(busy).mockRejectedValueOnce(busy).mockResolvedValue(undefined);
  const answer = notifyReady(order, send);
  await vi.advanceTimersByTimeAsync(999);
  expect(send).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(send).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(1999);
  expect(send).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(1);
  expect(await answer).toBe("sent");
});
it("gives up after the third time, without waiting once more", async () => {
  const send = vi.fn().mockRejectedValue(busy);
  const answer = notifyReady(order, send);
  await vi.advanceTimersByTimeAsync(3000);
  expect(send).toHaveBeenCalledTimes(3);
  expect(vi.getTimerCount()).toBe(0);
  expect(await answer).toBe("gave up");
});
it("does not try a wrong number again", async () => {
  const send = vi.fn().mockRejectedValue(Object.assign(new Error("no such number"), { status: 400 }));
  const answer = notifyReady(order, send);
  await vi.advanceTimersByTimeAsync(3000);
  expect(await answer).toBe("wrong number");
  expect(send).toHaveBeenCalledTimes(1);
});

// ----- stock.test.js -----
import { expect, it } from "vitest";
import { makeStock } from "./stock.js";

it("takes bags until none is left", () => {
  const stock = makeStock({ Decaf: 3 });
  expect(stock.take("Decaf", 2)).toBe(true);
  expect(stock.count("Decaf")).toBe(1);
  expect(stock.take("Decaf", 1)).toBe(true);
  expect(stock.count("Decaf")).toBe(0);
});
it("refuses more than there is, and takes nothing", () => {
  const stock = makeStock({ Decaf: 3 });
  expect(stock.take("Decaf", 4)).toBe(false);
  expect(stock.count("Decaf")).toBe(3);
});
it("knows that there is none of what it has never seen", () => {
  const stock = makeStock({});
  expect(stock.count("Mocha")).toBe(0);
  expect(stock.take("Mocha", 1)).toBe(false);
});
it("puts new bags on top of the old ones", () => {
  const stock = makeStock({ Decaf: 3 });
  stock.put("Decaf", 10);
  stock.put("Mocha", 5);
  expect([stock.count("Decaf"), stock.count("Mocha")]).toEqual([13, 5]);
});
it("names what is below the limit, from a to z", () => {
  const stock = makeStock({ Mug: 1, Decaf: 4, "House blend": 5, Brava: 0 });
  expect(stock.low(5)).toEqual(["Brava", "Decaf", "Mug"]);
});
it("keeps two stocks apart, and leaves the given object alone", () => {
  const start = { Decaf: 3 }, olaya = makeStock(start), malqa = makeStock(start);
  olaya.take("Decaf", 3);
  expect(malqa.count("Decaf")).toBe(3);
  expect(start).toEqual({ Decaf: 3 });
});

// ----- server.test.js -----
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { makeApp } from "./server.js";
import { makeStock } from "./stock.js";

let folder, file, stock, server, post;
beforeEach(async () => {
  folder = await mkdtemp(join(tmpdir(), "guard-"));
  file = join(folder, "orders.jsonl");
  stock = makeStock({ Decaf: 3 });
  server = makeApp({ stock, file });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  const address = \`http://127.0.0.1:\${server.address().port}\`;
  post = (body, path = "/orders") => fetch(address + path, { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) });
});
afterEach(async () => {
  await new Promise((closed) => server.close(closed));
  await rm(folder, { recursive: true });
});

it("takes an order from the door to the file", async () => {
  const answer = await post({ name: "Decaf", bags: 2, price: 1 });
  expect(answer.status).toBe(201);
  expect(await answer.json()).toEqual({ number: "MK-1" });
  expect(await readFile(file, "utf8")).toBe('{"number":"MK-1","name":"Decaf","bags":2}\\n');
  expect(stock.count("Decaf")).toBe(1);
});
it("gives each order a number of its own", async () => {
  await post({ name: "Decaf", bags: 1 });
  expect(await (await post({ name: "Decaf", bags: 1 })).json()).toEqual({ number: "MK-2" });
});
it("says how many are left when there are not enough", async () => {
  const answer = await post({ name: "Decaf", bags: 4 });
  expect(answer.status).toBe(409);
  expect(await answer.json()).toEqual({ error: "only 3 left" });
  await expect(readFile(file)).rejects.toThrow("ENOENT");
});
it.each([
  ["what is not JSON", "hello", "/orders", 400],
  ["no bags", { name: "Decaf", bags: 0 }, "/orders", 422],
  ["another address", { name: "Decaf", bags: 1 }, "/admin", 404],
])("refuses %s, and changes nothing", async (name, body, path, status) => {
  expect((await post(body, path)).status).toBe(status);
  expect(stock.count("Decaf")).toBe(3);
  await expect(readFile(file)).rejects.toThrow("ENOENT");
});`,
  pitfalls: [
    B('نسخ الأرقام من الكود إلى `expect`. احسب 12100 × 15 ÷ 115 بيدك مرة، وإلا حرست خطأ لا تعرفه.', 'Copying the numbers from the code into `expect`. Work out 12100 × 15 ÷ 115 by hand once, or you may be guarding a mistake that you do not know of.'),
    B('كتابة `new Date(2027, 0, 10, 16)` في اختبار الرياض. هذا توقيت جهازك، فيفشل في نيويورك. اكتب اللحظة بـ`Z`.', 'Writing `new Date(2027, 0, 10, 16)` in the test for Riyadh. That is the time of your computer, and it fails in New York. Write the moment with a `Z`.'),
    B('‏`await notifyReady(…)` قبل إدارة الساعة: يقف الاختبار حتى تنتهي المهلة. ابدأ، أدر، ثم انتظر.', 'An `await notifyReady(…)` before you turn the clock: the test stands still until its limit is over. Begin, turn, and then wait.'),
    B('خادم على منفذ 3000 وملف باسم ثابت. يعملان وحدهما، ويتصادمان حين تعمل الملفات معاً.', 'A server on port 3000, and a file with a fixed name. They work alone, and clash when the files run together.'),
    B('مخزون واحد في أعلى الملف لكل الاختبارات. يخضرّ بترتيبك أنت، ويحمرّ حين يُخلط.', 'One stock at the top of the file for all tests. It is green in your order, and red when the order is mixed.')
  ],
  test: [
    Q(B('متى يعطيك الاختبار أكبر فائدة؟', 'When is a test of the greatest use to you?'), [
      B('حين يغيّر أحد الكود بعد شهور', 'when somebody changes the code months later'),
      B('في اللحظة التي تكتبه فيها لأول مرة', 'at the moment when you first write it'),
      B('حين يسأل الزبون عن عدد الاختبارات', 'when a customer asks how many tests there are'),
      B('حين يكون البرنامج بطيئاً على الخادم', 'when the program is slow on the server')
    ], B('اليوم تتذكر لماذا كتبت كل سطر. وبعد شهور يتذكر الاختبار وحده.', 'Today you remember why you wrote each line. Months later only the test does.')),
    Q(B('ملف اسمه `cart_tests.js`. ماذا يحدث عند `npx vitest run`؟', 'A file is called `cart_tests.js`. What happens with `npx vitest run`?'), [
      B('لا يُشغّل، ولا يشتكي أحد', 'it does not run, and nobody complains'),
      B('يُشغّل كأي ملف آخر في المجلد', 'it runs like any other file in the folder'),
      B('يسأل Vitest هل هو ملف اختبار', 'Vitest asks whether it is a test file'),
      B('يتوقف Vitest برسالة عن اسمه', 'Vitest stops with a message about its name')
    ], B('يبحث عن `.test.` أو `.spec.` في الاسم فقط. لذلك راقب عدد الاختبارات لا اللون.', 'It looks only for `.test.` or `.spec.` in the name. That is why you watch the number of tests, and not the colour.')),
    Q(B('الخصم يبدأ عند 10. أي خطأ لا يراه اختبار بـ20 كيساً؟', 'The discount begins at 10. Which mistake is not seen by a test with 20 bags?'), [
      B('‏`>` مكان `>=`', 'a `>` in place of `>=`'),
      B('نسيان الخصم كله', 'forgetting the discount altogether'),
      B('خصم خمسين بالمئة', 'a discount of fifty percent'),
      B('جمع السعر بدل ضربه', 'adding the price in place of multiplying')
    ], B('العشرون فوق الحد في الحالتين. والفرق بين العلامتين يظهر عند 10 بالضبط.', 'Twenty is above the border either way. The two signs differ at exactly 10.')),
    Q(B('أي مطابق لكائن بالمحتوى نفسه؟', 'Which matcher is for an object with the same content?'), [
      '`toEqual`',
      '`toBe`',
      '`toContain`',
      '`toHaveLength`'
    ], B('أما `toBe` فتسأل هل هو الكائن نفسه في الذاكرة، مثل `===` من الأسبوع 5.', '`toBe` asks whether it is the very same object in memory, like the `===` of week 5.')),
    Q(B('كتب أحدهم `expect(total(100, 10));` وتوقف. ماذا يفحص الاختبار؟', 'Somebody wrote `expect(total(100, 10));` and stopped there. What does the test check?'), [
      B('لا شيء، وهو أخضر', 'nothing, and it is green'),
      B('أن الناتج ليس صفراً', 'that the result is not zero'),
      B('أن الناتج رقم صحيح', 'that the result is a whole number'),
      B('أن الناتج مثل المرة الماضية', 'that the result is as it was last time')
    ], B('السؤال لم يُكتب: لا مطابق بعد القوس. و`expect.hasAssertions()` لا تنقذك إلا إن لم يعمل أي مطابق.', 'The question was never written: no matcher comes after the bracket. Always look for the word that compares.')),
    Q(B('أي سطر يفحص أن `parse("x")` ترمي خطأ؟', 'Which line checks that `parse("x")` throws an error?'), [
      '`expect(() => parse("x")).toThrow()`',
      '`expect(parse("x")).toThrow()`',
      '`expect(parse("x")).toBeUndefined()`',
      '`expect(parse, "x").toThrow()`'
    ], B('تُعطى دالة كي تناديها `toThrow` بنفسها. النداء المباشر يرمي قبل أن يبدأ الفحص.', 'It is given a function, so that `toThrow` can call it itself. A direct call throws before the check has begun.')),
    Q(B('أي الأسماء أنفع يوم يحمرّ الاختبار؟', 'Which name is the most useful on the day when the test goes red?'), [
      B('«يرفض طلباً دون أكياس»', '“refuses an order without bags”'),
      B('«اختبار الدالة رقم ثلاثة»', '“test number three of the function”'),
      B('«يعمل كما يجب في كل الحالات»', '“works as it should in all cases”'),
      B('«parseBags»', '“parseBags”')
    ], B('الاسم أول ما تقرؤه عند الفشل، فليقل أي سلوك انكسر دون أن تفتح الملف.', 'The name is the first thing that you read after a failure. Let it say which behaviour broke, without opening the file.')),
    Q(B('أين مكان `vitest` في `package.json`؟', 'Where does `vitest` belong in `package.json`?'), [
      '`devDependencies`',
      '`dependencies`',
      '`peerDependencies`',
      '`scripts`'
    ], B('هي أداة للعمل، ولا يحتاج إليها البرنامج وهو يخدم الزبائن.', 'It is a tool for the work, and the program does not need it while it serves customers.')),
    Q(B('دالة تقرأ ملفاً وتقرر وتكتب النتيجة. كيف تجعلها سهلة الاختبار؟', 'A function reads a file, decides, and writes the result. How do you make it easy to test?'), [
      B('أفصل القرار في دالة نقية', 'split the decision off into a pure function'),
      B('أجعل اسم الملف متغيراً عاماً', 'make the name of the file a global variable'),
      B('أنسخها إلى ملف الاختبار', 'copy it into the test file'),
      B('أضيف `if (testing)` في أولها', 'add an `if (testing)` at its beginning')
    ], B('القرار لا يحتاج إلى ملف. فيُختبر بكل حوافه، وتبقى القشرة ثلاثة أسطر.', 'The decision needs no file. So it is tested at all its edges, and the shell is down to three lines.')),
    Q(B('اختبار أخضر صباحاً وأحمر مساءً. ما اسمه؟', 'A test is green in the morning and red in the evening. What is it called?'), [
      'flaky',
      'stub',
      'smoke',
      'fixture'
    ], B('يتغير لونه دون أن يتغير الكود، فيتعلم الناس تجاهل الأحمر. وعلاجه أن تدخل الساعة من الباب.', 'It changes colour when the code has not changed, and so people learn to ignore red. The remedy is to let the clock in by the door.')),
    Q(B('غيّرت القائمة في داخل السلة إلى `Map`، فاحمرّت اختبارات والبرنامج سليم. ما العيب؟', 'You changed the list inside the cart into a `Map`. Tests went red, and the program is fine. What is the fault?'), [
      B('الاختبارات تنظر إلى الداخل', 'the tests look at the inside'),
      B('‏`Map` أبطأ من القائمة', 'a `Map` is slower than a list'),
      B('السلة تحتاج إلى بديل', 'the cart needs a stand-in'),
      B('عدد الاختبارات كبير جداً', 'there are far too many tests')
    ], B('من يستعمل السلة يرى المجموع والنص، لا كيف حُفظت. فافحص ذلك.', 'Whoever uses the cart sees the total and the text, and not how they are kept. So check those.')),
    Q(B('كيف تتأكد أن اختباراً جديداً يرى شيئاً؟', 'How do you make sure that a new test sees anything?'), [
      B('أفسد الكود وأنتظر الأحمر', 'spoil the code, and expect red'),
      B('أشغّله مرتين وأنتظر الأخضر', 'run it twice, and expect green'),
      B('أطلب من زميل أن يقرأ اسمه', 'ask a colleague to read its name'),
      B('أنظر كم ثانية يأخذ', 'look at how many seconds it takes')
    ], B('اختبار لم تره أحمر قط لا تعرف عنه شيئاً. والأحمر الأول أهم من الأخضر الأول.', 'You know nothing about a test that you have never seen red. The first red matters more than the first green.')),
    Q(B('في اختبار: ‏`for (const o of orders.filter(big)) expect(…)`. ما الخطر؟', 'In a test: `for (const o of orders.filter(big)) expect(…)`. What is the danger?'), [
      B('لا أحد كبير، فلا يُفحص شيء', 'none is big, and nothing is checked'),
      B('الحلقة تجعل الاختبار أبطأ بكثير', 'the loop makes the test much slower'),
      B('‏`filter` تغيّر قائمة الطلبات', '`filter` changes the list of orders'),
      B('‏`expect` لا تعمل داخل حلقة', '`expect` does not work in a loop')
    ], B('قائمة فارغة، ولا مرور واحد، والاختبار أخضر. اكتب قيماً ثابتة، أو ابدأ بفحص عددها.', 'An empty list, not one turn, and the test is green. Write fixed values, or begin by checking how many there are.')),
    Q(B('وصلت شكوى، وأصلحت الخطأ. ماذا يبقى في المشروع؟', 'A complaint came in, and you repaired the mistake. What stays in the project?'), [
      B('اختبار يعيد الشكوى', 'a test that repeats the complaint'),
      B('تعليق باسم الزبون وتاريخه', 'a comment with the customer\'s name and a date'),
      B('نسخة من الكود القديم المكسور', 'a copy of the old broken code'),
      B('لا شيء، فقد انتهى الأمر', 'nothing, as the matter is closed')
    ], B('اسمه regression test. يحرس شيئاً انكسر فعلاً، فهو أنفع اختبار عندك.', 'It is called a regression test. It guards something that really broke, so it is the most useful test you have.')),
    Q(B('ما ترتيب TDD؟', 'What is the order of TDD?'), [
      B('أحمر، أخضر، ترتيب', 'red, green, tidy'),
      B('أخضر، أحمر، ترتيب', 'green, red, tidy'),
      B('ترتيب، أحمر، أخضر', 'tidy, red, green'),
      B('أحمر، ترتيب، أخضر', 'red, tidy, green')
    ], B('اختبار لما لا يوجد، ثم أقل كود يمرّره، ثم التنظيف والاختبار يحرسك.', 'A test for what does not exist, then the least code that passes it, and then the tidying, while the test guards you.')),
    Q(B('أي هذه لا يحتاج غالباً إلى اختبار منك؟', 'Which of these usually needs no test from you?'), [
      B('أن مكتبة التواريخ تجمع الأيام', 'that the date library adds days correctly'),
      B('حساب الضريبة في الفاتورة', 'working out the tax on the receipt'),
      B('من يسمح له بإلغاء الطلب', 'who is allowed to cancel an order'),
      B('خطأ اشتكى منه زبون مرة', 'a mistake that a customer once complained about')
    ], B('للمكتبة اختباراتها عند أصحابها. اختبر أنت ما قررته أنت: المال، والصلاحيات، وما انكسر.', 'The library has tests of its own, where it is made. Test what you decided: money, permissions, and what broke before.')),
    Q(B('أي بديل يعيد جواباً أعددته، ولا يسجّل شيئاً؟', 'Which stand-in returns an answer that you prepared, and records nothing?'), [
      'stub',
      'spy',
      'fake',
      'seam'
    ], B('والـspy يسجّل النداءات، والـfake نسخة صغيرة تعمل، كمتجر في الذاكرة.', 'A spy records the calls, and a fake is a small version that works, such as a store in memory.')),
    Q(B('تريد أن تتأكد أن الرسالة أُرسلت مرة واحدة إلى الرقم الصحيح. ما الأقوى؟', 'You want to be sure that the message was sent once, to the right number. Which is strongest?'), [
      '`toHaveBeenCalledExactlyOnceWith(phone, text)`',
      '`toHaveBeenCalledWith(phone, text)`',
      '`toHaveBeenNthCalledWith(1, phone, text)`',
      '`toHaveBeenCalledTimes(1)`'
    ], B('الثانية يكفيها نداء واحد بين كثير، والثالثة تنظر إلى الأول وتترك ما بعده، والرابعة لا تنظر إلى الرقم.', 'The second is content with one call among many, the third looks at the first one and leaves what comes after it, and the fourth does not look at the number.')),
    Q(B('رُفضت البطاقة. ما الفحص الذي ينساه أكثر الناس؟', 'The card was refused. Which check do most people forget?'), [
      B('أن الطلب لم يُحفظ', 'that the order was not saved'),
      B('أن دالة الدفع نوديت', 'that the function for paying was called'),
      B('أن المبلغ كان رقماً', 'that the amount was a number'),
      B('أن الجواب وصل سريعاً', 'that the answer came quickly')
    ], B('ما يجب ألا يحدث يحتاج إلى سطر أيضاً: ‏`expect(save).not.toHaveBeenCalled()`.', 'What must not happen needs a line as well: `expect(save).not.toHaveBeenCalled()`.')),
    Q(B('أين تضع البديل في اختبار الدفع كله؟', 'Where do you put the stand-in, in a test of the whole checkout?'), [
      B('مكان شركة الدفع فقط', 'only where the payment company is'),
      B('مكان المجموع والخصم أيضاً', 'where the total and the discount are, too'),
      B('مكان كل دالة في ملف آخر', 'in the place of each function from another file'),
      B('لا بديل، بل بطاقة حقيقية', 'nowhere: with a real card')
    ], B('عند الحد بين كودك وكود غيرك. حسابك أنت يبقى حقيقياً، وإلا فماذا تختبر؟', 'At the border between your code and somebody else\'s. Your own calculation stays real, or what would you be testing?')),
    Q(B('كيف تبني بديلاً لخدمة لا يكذب؟', 'How do you build a stand-in for a service that does not lie?'), [
      B('من جواب حقيقي محفوظ', 'from a real answer that was saved'),
      B('مما أتذكره من وثائقها', 'from what I remember of its documentation'),
      B('من نوع TypeScript الذي كتبته لها', 'from the TypeScript type that I wrote for it'),
      B('بأن يعيد `{ ok: true }` دائماً', 'by always returning `{ ok: true }`')
    ], B('الذاكرة والنوع ظنك أنت. والجواب المحفوظ ما قالته الخدمة فعلاً، بنصوصه وأرقامه.', 'Memory and the type are what you believe. The saved answer is what the service really said, with its texts and numbers.')),
    Q(B('ماذا يفعل contract test؟', 'What does a contract test do?'), [
      B('يشغّل الاختبارات نفسها على البديل وعلى الحقيقي', 'it runs the same tests on the stand-in and on the real thing'),
      B('يفحص العقد القانوني مع شركة التوصيل', 'it checks the legal contract with the courier company'),
      B('يقيس سرعة الخدمة كل يوم ويقارنها بسرعة الأمس', 'it measures the speed of the service against yesterday'),
      B('يمنع الخدمة من تغيير شكل أجوبتها', 'it keeps the service from changing its answers')
    ], B('إن اختلفا في بند، فاختبارات من يستعمل البديل تثبت شيئاً غير صحيح.', 'If the two differ on one point, then tests that use the stand-in prove something that is not true.')),
    Q(B('‏`vi.spyOn(Math, "random")` في اختبار، ولا تنظيف. من يتأثر؟', 'There is a `vi.spyOn(Math, "random")` in one test, and no cleaning. Who is affected?'), [
      B('الاختبارات التالية في الملف نفسه', 'the tests after it in the same file'),
      B('الاختبارات السابقة في الملف', 'the tests before it in the file'),
      B('كل ملفات المشروع الأخرى', 'all the other files of the project'),
      B('لا أحد، فهو ينتهي وحده', 'nobody, as it ends by itself')
    ], B('يعزل Vitest الملفات بعضها عن بعض، لا الاختبارات داخل الملف. والتنظيف في `afterEach`.', 'Vitest keeps files apart, but not the tests inside one. The cleaning belongs in `afterEach`.')),
    Q(B('علامة ✓ بجانب الاختبار، وفي آخر التقرير `Unhandled Rejection`. ما الذي نُسي؟', 'There is a ✓ next to the test, and an `Unhandled Rejection` at the end of the report. What was forgotten?'), [
      '`await`',
      '`describe`',
      '`import`',
      '`return true`'
    ], B('انتهى الاختبار قبل وصول الجواب، ثم فشلت `expect` ولا أحد ينتظرها.', 'The test was over before the answer came, and then the `expect` failed with nobody waiting for it.')),
    Q(B('كود ينتظر 300 جزء من الثانية. ما أدق اختبار له؟', 'Some code waits 300 milliseconds. What is the most exact test for it?'), [
      B('ساعة مزيّفة: 299 لا، و300 نعم', 'a fake clock: not at 299, and yes at 300'),
      B('انتظار 300 حقيقية ثم الفحص', 'really waiting 300, and then the check'),
      B('انتظار ثانية ثم الفحص', 'waiting a second, and then the check'),
      B('قراءة المدة من نص الكود', 'reading the time from the text of the code')
    ], B('الساعة في يدك، فتفحص الحد وجاره، ولا تنتظر شيئاً، والنتيجة نفسها كل مرة.', 'The clock is in your hand, so you check the border and its neighbour, wait for nothing, and get the same result each time.')),
    Q(B('الكود فيه `await` بين موعد وآخر. أي أمر يدير الساعة؟', 'The code has an `await` between one appointment and the next. Which command turns the clock?'), [
      '`await vi.advanceTimersByTimeAsync(3000)`',
      '`vi.advanceTimersByTime(3000)`',
      '`await vi.useFakeTimers({ now: 3000 })`',
      '`vi.useRealTimers(3000)`'
    ], B('المنتهي بـ`Async` يفسح للوعود كي تضع الموعد التالي. ودونه يتوقف كل شيء بعد الأول.', 'The one that ends in `Async` makes room for the promises, so that they can make the next appointment. Without it all stops after the first.')),
    Q(B('كيف تبدأ كل اختبار بسلة جديدة؟', 'How do you begin each test with a new cart?'), [
      B('أبنيها في `beforeEach`', 'build it in `beforeEach`'),
      B('أبنيها في أعلى الملف', 'build it at the top of the file'),
      B('أفرغها في آخر كل اختبار', 'empty it at the end of each test'),
      B('أبنيها في `beforeAll`', 'build it in `beforeAll`')
    ], B('أعلى الملف و`beforeAll` مرة واحدة للجميع. وآخر الاختبار لا يُصل إليه إن فشل.', 'The top of the file and `beforeAll` happen once for everybody. And the end of a test is not reached if it fails.')),
    Q(B('اختبار خادم على المنفذ 3000. ما المشكلة؟', 'A test opens a server on port 3000. What is the trouble?'), [
      B('قد يكون مشغولاً، فاطلب 0', 'it may be taken, so ask for 0'),
      B('‏3000 أبطأ من المنافذ الصغيرة', '3000 is slower than the small ports'),
      B('‏`fetch` لا تصل إلى ما فوق 1024', '`fetch` does not reach above 1024'),
      B('لا مشكلة، فالجميع يستعمله', 'none, as everybody uses it')
    ], B('ملفا اختبار معاً، أو برنامجك المفتوح، يتصادمان. والصفر يعطي كل واحد منفذاً حراً.', 'Two test files at once, or your own open program, will clash. Zero gives each of them a free port.')),
    Q(B('بأي شيء يجد الاختبار زراً في الصفحة؟', 'By what does a test find a button on the page?'), [
      B('بدوره واسمه المكتوب', 'by its role and the name on it'),
      B('بصنفه في CSS', 'by its class in the CSS'),
      B('بترتيبه بين الأزرار', 'by its place among the buttons'),
      B('بلونه وحجمه', 'by its colour and size')
    ], B('هذا ما يبحث عنه الزبون. وإن اختفى الاسم احمرّ الاختبار، وهو المطلوب.', 'That is what a customer looks for. If the name disappears the test goes red, as it should.')),
    Q(B('التغطية 100% والمتجر فيه خطأ. كيف؟', 'Coverage is 100%, and there is a mistake in the shop. How come?'), [
      B('السطر عمل، ولم يُفحص ناتجه', 'the line ran, and its result was not checked'),
      B('التغطية لا تعمل مع JavaScript', 'coverage does not work with JavaScript'),
      B('أداة التغطية فيها خطأ', 'there is a fault in the tool for coverage'),
      B('لا يمكن أن يحدث هذا أبداً', 'this can never happen')
    ], B('التغطية تعدّ ما عمل. فاستعملها كي تجد ما لم يعمل قط، لا دليلاً على الصواب.', 'Coverage counts what ran. So use it to find what has never run, and not as a proof that all is right.')),
    Q(B('أي خطأ يحتاج إلى متصفح حقيقي كي يُرى؟', 'Which mistake needs a real browser to be seen?'), [
      B('شريط يغطي زر الدفع', 'a bar that covers the button for paying'),
      B('خصم يبدأ من 11 كيساً', 'a discount that begins at 11 bags'),
      B('مجموع بالريال مكان الهللة', 'a total in riyals in place of halalas'),
      B('يوم استلام يقع في الجمعة', 'a pickup day that falls on a Friday')
    ], B('الباقي قرارات، وأصغر اختبار يراها وحدة أو تكامل. أما التغطية بالرسم فلا يراها إلا ما يرسم.', 'The others are decisions, and the smallest test that sees them is unit or integration. What is drawn on top of what is seen only by something that draws.')),
    T(B('ماذا يقول سطر الفشل بعد `AssertionError:` وقبل `//`؟\n\n```js\nimport { expect, it } from "vitest";\nconst size = (grams) => (grams < 250 ? "small" : "medium");\n\nit("250 grams are medium", () => {\n  expect(size(249)).toBe("medium");\n});\n```', 'What does the line of the failure say after `AssertionError:` and before the `//`?\n\n```js\nimport { expect, it } from "vitest";\nconst size = (grams) => (grams < 250 ? "small" : "medium");\n\nit("250 grams are medium", () => {\n  expect(size(249)).toBe("medium");\n});\n```'), ['expected \'small\' to be \'medium\''], B('الأول ما جاء من الكود. والمخطئ هنا هو الاختبار: أرسل 249 واسمه يقول 250.', 'The first is what came from the code. Here it is the test that is wrong: it sends 249, and its name says 250.'), {}),
    T(B('كم اختباراً في التقرير؟ اكتب الرقم داخل القوسين في سطر `Tests`.\n\n```js\nimport { expect, it } from "vitest";\n\nit.each([9, 10, 11])("%i bags", (bags) => {\n  expect(bags).toBeGreaterThan(8);\n});\nit("nothing", () => {\n  expect([]).toHaveLength(0);\n});\n```', 'How many tests are in the report? Write the number in the brackets of the `Tests` line.\n\n```js\nimport { expect, it } from "vitest";\n\nit.each([9, 10, 11])("%i bags", (bags) => {\n  expect(bags).toBeGreaterThan(8);\n});\nit("nothing", () => {\n  expect([]).toHaveLength(0);\n});\n```'), ['4 passed (4)', '4'], B('كل سطر من الجدول اختبار باسمه، ومعها الأخير: ثلاثة وواحد.', 'Each row of the table is a test with a name of its own, and then there is the last one: three and one.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst late = (order, now) => !order.sentAt && now - Date.parse(order.paidAt) >= 2 * 86400000;\nconst now = Date.parse("2027-01-10T12:00:00Z");\nconsole.log(late({ paidAt: "2027-01-08T12:00:01Z" }, now), late({ paidAt: "2027-01-08T12:00:00Z" }, now));\n```', 'What is printed?\n\n```js\nconst late = (order, now) => !order.sentAt && now - Date.parse(order.paidAt) >= 2 * 86400000;\nconst now = Date.parse("2027-01-10T12:00:00Z");\nconsole.log(late({ paidAt: "2027-01-08T12:00:01Z" }, now), late({ paidAt: "2027-01-08T12:00:00Z" }, now));\n```'), ['false true'], B('ينقص الأول ثانية واحدة عن اليومين، والثاني عند الحد بالضبط. والساعة دخلت من الباب، فالجواب نفسه كل يوم.', 'The first is one second short of two days, and the second is exactly at the border. The clock came in by the door, so the answer is the same every day.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst pick = (names, random = Math.random) => names[Math.floor(random() * names.length)];\nconsole.log(pick(["Reem", "Fahad", "Maha"], () => 0.5));\n```', 'What is printed?\n\n```js\nconst pick = (names, random = Math.random) => names[Math.floor(random() * names.length)];\nconsole.log(pick(["Reem", "Fahad", "Maha"], () => 0.5));\n```'), ['Fahad'], B('‏0.5 ضرب 3 يساوي 1.5، وبعد `Math.floor` ‏1، أي الثاني.', '0.5 times 3 is 1.5, and after `Math.floor` it is 1, which means the second one.'), {}),
    T(B('أي رقم جاء من الكود؟\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("tries three times", async () => {\n  const send = vi.fn().mockRejectedValueOnce(new Error("503")).mockResolvedValue("ok");\n  for (let i = 0; i < 3; i++) { try { await send(); break; } catch {} }\n  expect(send).toHaveBeenCalledTimes(3);\n});\n```', 'Which number came from the code?\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("tries three times", async () => {\n  const send = vi.fn().mockRejectedValueOnce(new Error("503")).mockResolvedValue("ok");\n  for (let i = 0; i < 3; i++) { try { await send(); break; } catch {} }\n  expect(send).toHaveBeenCalledTimes(3);\n});\n```'), ['2'], B('الأول فشل مرة واحدة بسبب Once، ونجح الثاني فخرجت الحلقة. والرسالة: but got 2 times.', 'The first failed once because of the Once, the second worked, and the loop ended. The message says: but got 2 times.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst calls = [];\nconst charge = (sum) => calls.push(sum);\nconst total = (price, bags) => price * bags;\nconst checkout = (price, bags) => charge(Math.round(total(price, bags) * 100));\ncheckout(28.5, 2);\nconsole.log(calls.join());\n```', 'What is printed?\n\n```js\nconst calls = [];\nconst charge = (sum) => calls.push(sum);\nconst total = (price, bags) => price * bags;\nconst checkout = (price, bags) => charge(Math.round(total(price, bags) * 100));\ncheckout(28.5, 2);\nconsole.log(calls.join());\n```'), ['5700'], B('‏57 ريالاً صارت 5700 هللة عند الوصلة. والمسجّل هنا قائمة بيدك، بلا أي أداة.', '57 riyals became 5700 halalas at the seam. The recorder here is a list of your own, without any tool.'), {}),
    T(B('أي رقم جاء من الكود؟\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("saves every minute", () => {\n  vi.useFakeTimers();\n  const save = vi.fn();\n  setInterval(save, 60_000);\n  vi.advanceTimersByTime(10 * 60_000 - 1);\n  expect(save).toHaveBeenCalledTimes(10);\n});\n```', 'Which number came from the code?\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("saves every minute", () => {\n  vi.useFakeTimers();\n  const save = vi.fn();\n  setInterval(save, 60_000);\n  vi.advanceTimersByTime(10 * 60_000 - 1);\n  expect(save).toHaveBeenCalledTimes(10);\n});\n```'), ['9'], B('ينقص جزء واحد من الثانية عن عشر دقائق، فلم يحن العاشر. والرسالة: but got 9 times.', 'It is one millisecond short of ten minutes, so the tenth was not due yet. The message says: but got 9 times.'), {}),
    T(B('أي خطاف يعمل بعد كل اختبار، ولو فشل؟', 'Which hook runs after each test, even when it failed?'), ['afterEach', 'afterEach()'], B('فيه مكان التنظيف: الساعة الحقيقية، والدوال الأصلية، والخادم، والمجلد المؤقت.', 'It is the place for the cleaning: the real clock, the original functions, the server, the temporary folder.'), {}),
    T(B('أي دالة في `vi` تصنع مسجّلاً جديداً؟', 'Which function of `vi` makes a new recorder?'), ['vi.fn', 'vi.fn()', 'fn', 'fn()'], B('أما `vi.spyOn` فتضع المسجّل فوق دالة موجودة في كائن.', '`vi.spyOn`, on the other hand, puts the recorder on top of a function that an object already has.'), {}),
    T(B('أي كلمة قبل `.toThrow` تفحص أن وعداً فشل؟', 'Which word in front of `.toThrow` checks that a promise failed?'), ['rejects', '.rejects'], B('وقبل السطر كله `await`، وإلا انتهى الاختبار قبل الفحص.', 'And there is an `await` in front of the whole line, or the test is over before the check.'), {}),
    O(B('رتّب خطوات الاختبار الواحد.', 'Put the steps of one test in order.'), [
      B('جهّز ما تحتاج إليه', 'Prepare what you need'),
      B('نفّذ شيئاً واحداً', 'Do one thing'),
      B('قارن ما جاء بما توقعت', 'Compare what came with what you expected'),
      B('نظّف ما غيّرته، في `afterEach`', 'Clean up what you changed, in `afterEach`')
    ], B('جهّز، نفّذ، تأكد. والتنظيف في الخطاف، كي يحدث ولو فشل ما قبله.', 'Arrange, act, assert. The cleaning is in the hook, so that it happens even when something before it failed.')),
    O(B('جاءت شكوى. رتّب العمل.', 'A complaint came in. Put the work in order.'), [
      B('أعد ما حدث في اختبار', 'Repeat what happened in a test'),
      B('شاهده أحمر', 'See it red'),
      B('أصلح الكود', 'Repair the code'),
      B('شاهد كل الاختبارات خضراء', 'See all of the tests green'),
      B('انشر والاختبار مع الإصلاح', 'Publish the repair together with the test')
    ], B('من يصلح أولاً لا يعرف أبداً هل كان اختباره سيلاحظ الخطأ.', 'Whoever repairs first never knows whether their test would have noticed the mistake.')),
    O(B('رتّب من الأكثر عدداً إلى الأقل في مشروع سليم.', 'Put these in order for a healthy project, from the most to the fewest.'), [
      B('اختبارات الوحدة', 'Unit tests'),
      B('اختبارات التكامل', 'Integration tests'),
      B('اختبارات المتصفح من أوله إلى آخره', 'End-to-end tests in the browser')
    ], B('كلما صعدت في الهرم رأيت أكثر، لكن أبطأ، وأقل دلالة على مكان الخطأ.', 'The higher you go in the pyramid the more you see, but more slowly, and with less of a hint where the mistake is.'))
  ]
};
