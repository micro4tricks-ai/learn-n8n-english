// JavaScript week 6, day 6 — review, project (the orders of a day, taken apart into functions that the terminal and the page share), test bank.
// Checked 2027-01-02: check.mjs gives 24 of 24 and the checker of week 3 still gives 10 of 10 on Node 24. The page ran in Edge through serve.mjs.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: قواعد واحدة للطرفية والصفحة', 'Project: one set of rules for the terminal and the page'),
  goal: B('تقسم برنامجاً يعمل إلى دوال دون أن تكسره، وتضع قواعد المتجر في ملف يستعمله برنامجان، ثم تختبر الأسبوع كله.',
        'Take a program that works apart into functions without breaking it, put the rules of the shop into one file that two programs use, and then test the whole week.'),
  review: [
    B('الدالة تحسب وتعيد، والطباعة في مكان واحد. بلا `return` تخرج `undefined`.', 'A function works something out and gives it back, and printing is in one place. Without a `return` you get `undefined`.'),
    B('ما لا بد منه بالمكان، والخيارات في سجل أخير ببدائل: `{ rows = 10 } = {}`.', 'What is always needed goes by place, and the options in a record at the end with defaults: `{ rows = 10 } = {}`.'),
    B('لا تلمس ما أُعير لك. والساعة والملف والنسبة تدخل من الباب.', 'Do not touch what was lent to you. And the clock, the file and the rate come in by the door.'),
    B('جدول حالات فيه الحواف، مكتوب من القاعدة لا من الشاشة، ثم غيّر بلا خوف.', 'A table of cases with the edges in it, written from the rule and not from the screen. Then change without fear.'),
    B('‏`save` تُعار، و`save()` تُنادى. وإذا احتاجت إلى قيمة: `() => save(order)`.', '`save` is lent, and `save()` is called. When it needs a value: `() => save(order)`.'),
    B('الدالة تتذكر الأسماء التي وُلدت بينها. ضع البيانات في الداخل، وأخرج أبواباً تفحص.', 'A function remembers the names among which it was born. Keep the data inside, and let out doors that check.')
  ],
  project: B('**المشروع: دكان له قواعد واحدة.** في الأسبوع الثالث كتبت `day.mjs` للطرفية و`day.html` للصفحة، وفي كل منهما نسخة من الحساب. غيّرت هدى رسوم أبها في الأولى فقط، فأعطت الصفحة رقماً آخر. هذا الأسبوع تصلح السبب: **ملف واحد فيه القواعد، واثنان يستعملانه.**\n\n**كيف يستعمل ملف ملفاً؟** سطران:\n\n- في `shop.mjs` اكتب `export` قبل كل ما يُستعمل في الخارج: `export function priceOf(…) { … }`.\n- في `day.mjs`: ‏`import { priceOf, money } from "./shop.mjs";`. النقطة والشرطة في أول الاسم تعنيان: في مجلدي هذا.\n\nوما لا تكتب قبله `export` لا يراه أحد. هو الباب الخاص نفسه الذي تعلمته أمس، لكن للملف كله.\n\n**الملف `shop.mjs` فيه ست قطع:**\n\n| القطعة | ما يدخل | ما يخرج |\n|---|---|---|\n| `FEES` | | رسوم المدن: RYD 25، JED 30، DMM 30، AHB 45 |\n| `readLine(line)` | سطر من الملف | سجل، أو `null` لسطر فارغ أو ملاحظة |\n| `problemsOf(order, { fees })` | سجل | قائمة بكل ما فيه من مشاكل |\n| `priceOf(order, { fees, freeFrom })` | سجل | `{ goods, fee, toPay }` بالهللات |\n| `money(halalas)` | `21000` | `"210.00"` |\n| `createDay()` | | سجل فيه بابان: `add(order, toPay)` و`result()` |\n\n**القواعد:**\n\n- ‏`readLine(" Reem | ryd | 2 | 92.50 | PAID ")` تعيد `{ parts: 5, name: "Reem", city: "RYD", bags: 2, halalas: 9250, status: "paid" }`. و`parts` عدد القطع. والرقم الفارغ `NaN` لا صفر. والسطر القصير لا يوقفها.\n- ‏`problemsOf`: خمسة أجزاء، وإلا فهذه المشكلة وحدها. ثم: حالة معروفة (`paid` أو `new` أو `cancelled`)، واسم، ومدينة في الرسوم، وأكياس عدد صحيح فوق الصفر، وسعر فوق الصفر. رسالة لكل واحدة.\n- ‏`priceOf`: خصم 15٪ من 500 ريال، و10٪ من 200، على مجموع البضاعة. والتوصيل مجاني إذا بقي بعد الخصم 200 أو أكثر (`freeFrom` بديلها 200).\n- ‏`result()` تعيد `{ orders, sales, largest: { name, toPay }, cities }`، نسخة لا يغيّر أحد بها الأصل. وبلا طلبات `largest` هي `null`. وعند التساوي الأول هو الأكبر.\n- **لا شيء في `shop.mjs` يطبع، أو يقرأ ملفاً، أو يعرف الصفحة.**\n\n**الجزء الأول:** `shop.mjs`. الفاحص `check.mjs` من الأسفل ينادي دوالك 24 نداء.\n\n**الجزء الثاني، إعادة الترتيب:** `day.mjs` تصير قصة قصيرة تستعمل `shop.mjs`. والفاحص القديم من الأسبوع الثالث هو شبكة الأمان: يجب أن يقول `10 of 10` قبل أن تبدأ، وبعد كل خطوة.\n\n**الجزء الثالث:** `day.html` تستعمل الملف نفسه:\n\n```html\n<script type="module">\n  import { readLine, problemsOf, priceOf, money, createDay } from "./shop.mjs";\n```\n\nوالمتصفح يرفض `import` من ملف فُتح بنقرتين. يحتاج إلى خادم. انسخ `serve.mjs` من الأسفل، وشغّل `node serve.mjs`، وافتح العنوان الذي يطبعه. لا تقلق من كوده الآن، فهو درس الأسبوع 18.\n\n**والاختبار الأخير:** غيّر رسوم أبها إلى 50 في سطر واحد. الطرفية والصفحة معاً.\n\nلا تنظر إلى الحل قبل 18 من 24.',
        '**The project: one shop, one set of rules.** In week 3 you wrote `day.mjs` for the terminal and `day.html` for the page, each with its own copy of the sums. Huda changed the fee of Abha in only the first of them, and the page gave another number. This week you repair the cause: **one file with the rules, and two that use it.**\n\n**How does one file use another?** With two lines:\n\n- In `shop.mjs` write `export` before all that is used outside: `export function priceOf(…) { … }`.\n- In `day.mjs`: `import { priceOf, money } from "./shop.mjs";`. The dot and the slash at the front mean: in this folder of mine.\n\nWhat has no `export` before it nobody sees. It is the private door of yesterday, only that now it is for a whole file.\n\n**The file `shop.mjs` has six parts:**\n\n| The part | What goes in | What comes out |\n|---|---|---|\n| `FEES` | | the fees of the cities: RYD 25, JED 30, DMM 30, AHB 45 |\n| `readLine(line)` | a line of the file | a record, or `null` for an empty line or a remark |\n| `problemsOf(order, { fees })` | a record | a list of all that is wrong with it |\n| `priceOf(order, { fees, freeFrom })` | a record | `{ goods, fee, toPay }`, in halalas |\n| `money(halalas)` | `21000` | `"210.00"` |\n| `createDay()` | | a record with two doors: `add(order, toPay)` and `result()` |\n\n**The rules:**\n\n- `readLine(" Reem | ryd | 2 | 92.50 | PAID ")` gives `{ parts: 5, name: "Reem", city: "RYD", bags: 2, halalas: 9250, status: "paid" }`. Here `parts` is how many pieces there are. An empty number is `NaN`, and not zero. A line that is too short does not stop it.\n- `problemsOf`: five parts, and if not, only this one problem. Then: a known status (`paid`, `new` or `cancelled`), a name, a city that is in the fees, bags that are a whole number above zero, and a price above zero. There is one message for each.\n- `priceOf`: a discount of 15% from 500 SAR, and 10% from 200, on the sum of the goods. Delivery is free when 200 or more are left after the discount (`freeFrom` is 200 by default).\n- `result()` gives back `{ orders, sales, largest: { name, toPay }, cities }`, as a copy with which nobody changes the original. Without orders `largest` is `null`. For equals the first is the largest.\n- **Nothing in `shop.mjs` prints, reads a file, or knows the page.**\n\n**Part one:** `shop.mjs`. The checker `check.mjs` below calls your functions 24 times.\n\n**Part two, refactoring:** `day.mjs` becomes a short story that uses `shop.mjs`. The old checker of week 3 is your safety net: it has to say `10 of 10` before you begin, and after each step.\n\n**Part three:** `day.html` uses the same file:\n\n```html\n<script type="module">\n  import { readLine, problemsOf, priceOf, money, createDay } from "./shop.mjs";\n```\n\nA browser refuses an `import` in a file that was opened with a double click. It needs a server. Copy `serve.mjs` from below, run `node serve.mjs`, and open the address that it prints. Do not worry about its code now, it is the lesson of week 18.\n\n**And the last test:** change the fee of Abha to 50, in one line. Both the terminal and the page follow.\n\nDo not look at the solution before 18 of 24.'),
  data: `// ----- check.mjs -----
// check.mjs    calls the functions of your shop.mjs and compares.   node check.mjs
import { isDeepStrictEqual } from "node:util";
const said = [], realLog = console.log;
console.log = (...values) => said.push(values.join(" "));
let shop = {};
try { shop = await import("./shop.mjs"); } catch (error) { realLog(\`shop.mjs can not be read: \${error.message}\`); process.exit(1); }
const { FEES, createDay, money, priceOf, problemsOf, readLine } = shop;
const good = { parts: 5, name: "Reem", city: "RYD", bags: 2, halalas: 9250, status: "paid" };
const count = more => problemsOf({ ...good, ...more }).length;
const checks = [
  ["FEES", "the fee of RYD", () => FEES.RYD, 25],
  ["readLine", "a good line", () => readLine(" Reem | ryd | 2 | 92.50 | PAID \\r"), good],
  ["readLine", "an empty line and a remark", () => [readLine("  \\r"), readLine("# today")], [null, null]],
  ["readLine", "19.99 becomes 1999 halalas", () => readLine("Noor | AHB | 3 | 19.99 | paid").halalas, 1999],
  ["readLine", "a line that is too short does not stop it", () => readLine("Omar | DMM").parts, 2],
  ["readLine", "an empty number of bags is no zero", () => Number.isNaN(readLine("Omar | DMM | | 92 | paid").bags), true],
  ["problemsOf", "a good order has none", () => problemsOf(good), []],
  ["problemsOf", "one problem each: name, city, bags, price, status", () => [count({ name: "" }), count({ city: "TIF" }), count({ bags: 1.5 }), count({ halalas: 0 }), count({ status: "send" })], [1, 1, 1, 1, 1]],
  ["problemsOf", "all the problems, and not only the first", () => count({ name: "", city: "TIF", bags: 0 }), 3],
  ["problemsOf", "a line that is too short has only this one problem", () => problemsOf(readLine("Omar | DMM | 2")).length, 1],
  ["problemsOf", "a city with the name of an inherited tool", () => count({ city: "toString" }), 1],
  ["problemsOf", "other fees can be sent", () => problemsOf({ ...good, city: "TIF" }, { fees: { TIF: 40 } }), []],
  ["priceOf", "2 x 92.50 to RYD", () => priceOf(good), { goods: 18500, fee: 2500, toPay: 21000 }],
  ["priceOf", "exactly 200: 180 after the discount", () => priceOf({ ...good, halalas: 10000 }), { goods: 18000, fee: 2500, toPay: 20500 }],
  ["priceOf", "exactly 500: 15 percent and free delivery", () => priceOf({ ...good, bags: 5, halalas: 10000 }), { goods: 42500, fee: 0, toPay: 42500 }],
  ["priceOf", "a discount with half a halala", () => priceOf({ ...good, bags: 3, halalas: 7035 }).goods, 18994],
  ["priceOf", "free delivery from 100 in this call, and from 200 in the next", () => [priceOf(good, { freeFrom: 100 }).fee, priceOf(good).fee], [0, 2500]],
  ["priceOf", "the order is not changed", () => { const o = Object.freeze({ ...good }); priceOf(o); problemsOf(o); return o; }, good],
  ["money", "21000, 5 and 0", () => [money(21000), money(5), money(0)], ["210.00", "0.05", "0.00"]],
  ["createDay", "a day without orders", () => createDay().result(), { orders: 0, sales: 0, largest: null, cities: {} }],
  ["createDay", "three orders; the first of two equal ones is the largest", () => { const d = createDay(); d.add(good, 300); d.add({ ...good, name: "Maha", city: "JED" }, 300); d.add(good, 100); return d.result(); }, { orders: 3, sales: 700, largest: { name: "Reem", toPay: 300 }, cities: { RYD: 2, JED: 1 } }],
  ["createDay", "two days do not share their numbers", () => { const a = createDay(), b = createDay(); a.add(good, 300); return [a.result().orders, b.result().orders]; }, [1, 0]],
  ["createDay", "nobody outside can change the numbers", () => { const d = createDay(); d.add(good, 300); d.result().cities.RYD = 99; d.orders = 99; d.sales = 0; return d.result(); }, { orders: 1, sales: 300, largest: { name: "Reem", toPay: 300 }, cities: { RYD: 1 } }],
  ["shop.mjs", "nothing in it prints", () => said.length, 0],
];
let right = 0;
for (const [name, title, work, want] of checks) {
  let got;
  try { got = work(); } catch (error) { got = \`an error: \${error.message}\`; }
  if (isDeepStrictEqual(got, want)) { right += 1; continue; }
  realLog(\`\\n\${name}: \${title}\\n  should be \${JSON.stringify(want)}\\n  and is    \${JSON.stringify(got)}\`);
}
realLog(\`\\n\${right} of \${checks.length}\`);

// ----- serve.mjs -----
// serve.mjs    node serve.mjs      then open http://localhost:8000/day.html      Ctrl+C ends it
import { createReadStream, existsSync } from "node:fs";
import { createServer } from "node:http";
import { basename, extname } from "node:path";
const kinds = { ".html": "text/html; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css", ".txt": "text/plain; charset=utf-8" };
createServer((request, response) => {
  const name = basename(new URL(request.url, "http://localhost").pathname) || "day.html";   // only files of this folder
  const kind = kinds[extname(name)];
  if (kind === undefined || !existsSync(name)) return response.writeHead(404).end("There is no such file.");
  response.writeHead(200, { "content-type": kind, "cache-control": "no-store" });
  createReadStream(name).pipe(response);
}).listen(8000, "127.0.0.1", () => console.log("http://localhost:8000/day.html"));`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`.', '`node check.mjs` says `24 of 24`.'),
    B('فاحص الأسبوع الثالث ما زال يقول `10 of 10 files`.', 'The checker of week 3 still says `10 of 10 files`.'),
    B('غيّرت رسوم أبها في سطر واحد، فتغيّرت الطرفية والصفحة.', 'You changed the fee of Abha in one line, and both the terminal and the page changed.'),
    B('لا يوجد `console.log` ولا `document` في `shop.mjs`.', 'There is no `console.log` and no `document` in `shop.mjs`.'),
    B('تصف كل دالة بجملة بلا «و».', 'You can describe each function in a sentence without “and”.'),
    B('الجزء الأول من `day.mjs` يقرؤه من لا يبرمج ويفهم القصة.', 'Somebody who does not write code can read the first part of `day.mjs`, and understands the story.')
  ],
  solution: B('**ابدأ من الشكل لا من الكود.** الجدول في نص المشروع كُتب أولاً: ما يدخل وما يخرج. بعده كل دالة عمل صغير مستقل، وتستطيع أن تكتبها بأي ترتيب.\n\n**القواعد بيانات.** ‏`RULES` قائمة من رسالة وسؤال. ولأن الرسوم تدخل إلى السؤال من الباب، يعمل المتجر نفسه برسوم أخرى في التجربة بلا أن نلمس `FEES`. وعدد الأجزاء سُئل قبل القائمة: سطر من جزأين ليس فيه سعر ولا حالة، وخمس رسائل عنه تضلّل من يصلحه.\n\n**‏`discountFor` بلا `export`.** لا يحتاج إليها أحد في الخارج، فأخفيناها. غداً يصير الخصم جدولاً ولا ينكسر شيء.\n\n**‏`createDay` تحرس أرقامها.** أربعة أسماء في الداخل، وبابان. و`result` تعيد `structuredClone`: لو أعادت `cities` نفسها لاستطاعت الصفحة أن تغيّر عدد الطلبات وهي تعرضها.\n\n**القصة والتفاصيل.** ‏`day.mjs` تقرأ، وتسأل، وتطبع. عشرون سطراً، ولا حساب فيها. والصفحة فيها القصة نفسها بكلمات الصفحة. التكرار الذي بقي هو في **العرض** فقط، وهو مختلف حقاً.\n\n**‏`serve.mjs` يعطي ملفات هذا المجلد وحدها.** ‏`basename` تحذف أي طريق إلى مجلد آخر، والعنوان `127.0.0.1` يعني أن جهازك فقط يراه. هو للتجربة، لا للنشر.',
        '**Begin with the shape, and not with the code.** The table in the text of the project was written first: what goes in, and what comes out. After that each function is a small job of its own, and you can write them in any order.\n\n**The rules are data.** `RULES` is a list of messages and questions. As the fees come to the question by the door, the same shop works with other fees in a test, and we do not touch `FEES`. And the number of parts is asked before the list: a line of two parts has no price and no status, and five messages about it mislead whoever repairs it.\n\n**`discountFor` has no `export`.** Nobody outside needs it, so we hid it. Tomorrow the discount becomes a table, and nothing breaks.\n\n**`createDay` guards its numbers.** There are four names inside, and two doors. And `result` gives a `structuredClone`: if it gave `cities` itself, the page could change the number of orders while showing it.\n\n**The story and the details.** `day.mjs` reads, asks and prints. It is twenty lines, with no sums in them. The page has the same story in the words of a page. What is still repeated is only how things are **shown**, and that really is different.\n\n**`serve.mjs` only hands out the files of this folder.** `basename` takes away any path to another one, and the address `127.0.0.1` means that only your own computer can see it. It is for trying things, and not for publishing.'),
  solutionCode: `// ----- shop.mjs -----
// shop.mjs    the rules of the shop, in one place. Nothing here prints, reads a file or looks at the page.

export const FEES = { RYD: 25, JED: 30, DMM: 30, AHB: 45 };

/** One line of the file to a record, or null for an empty line and a remark. */
export function readLine(line) {
  const clean = line.trim();
  if (clean === "" || clean.startsWith("#")) return null;
  const parts = clean.split("|");
  const [name = "", city = "", bags = "", price = "", status = ""] = parts;
  return {
    parts: parts.length,
    name: name.trim(),
    city: city.trim().toUpperCase(),
    bags: bags.trim() === "" ? NaN : Number(bags),
    halalas: price.trim() === "" ? NaN : Math.round(Number(price) * 100),
    status: status.trim().toLowerCase(),
  };
}

// each rule: what is wrong, and a question that a good order answers with yes
const RULES = [
  ["the status is not known", o => ["paid", "new", "cancelled"].includes(o.status)],
  ["the name is missing", o => o.name !== ""],
  ["there is no delivery to this city", (o, fees) => Object.hasOwn(fees, o.city)],
  ["the bags have to be a whole number from 1", o => Number.isInteger(o.bags) && o.bags > 0],
  ["the price has to be above 0", o => o.halalas > 0],
];

/** What is wrong with a paid order, as a list of texts. Empty when it is good. */
export function problemsOf(order, { fees = FEES } = {}) {
  if (order.parts !== 5) return [\`it needs 5 parts, and has \${order.parts}\`];     // the rest would only confuse
  const problems = [];
  for (const [message, isGood] of RULES) {
    if (!isGood(order, fees)) problems.push(message);
  }
  return problems;
}

/** The price of an order, in halalas: { goods, fee, toPay }. */
export function priceOf({ bags, halalas, city }, { fees = FEES, freeFrom = 200 } = {}) {
  const sum = bags * halalas;
  const goods = sum - Math.round(sum * discountFor(sum) / 100);
  const fee = goods >= freeFrom * 100 ? 0 : fees[city] * 100;
  return { goods, fee, toPay: goods + fee };
}
function discountFor(sum) {
  if (sum >= 500 * 100) return 15;
  if (sum >= 200 * 100) return 10;
  return 0;
}

/** 21000 to "210.00" */
export const money = halalas => (halalas / 100).toFixed(2);

/** Collects the orders of a day. Only these two doors lead to the numbers. */
export function createDay() {
  const cities = {};
  let orders = 0;
  let sales = 0;
  let largest = null;
  return {
    add(order, toPay) {
      orders += 1;
      sales += toPay;
      cities[order.city] = (cities[order.city] ?? 0) + 1;
      if (largest === null || toPay > largest.toPay) largest = { name: order.name, toPay };
    },
    result: () => structuredClone({ orders, sales, largest, cities }),
  };
}

// ----- day.mjs -----
// day.mjs    node day.mjs orders.txt
import { readFileSync } from "node:fs";
import { createDay, money, priceOf, problemsOf, readLine } from "./shop.mjs";

const day = createDay();
const counted = { new: 0, cancelled: 0, refused: 0 };

// the story
const lines = readFileSync(process.argv[2] ?? "orders.txt", "utf8").split("\\n");
for (const [i, line] of lines.entries()) {
  const order = readLine(line);
  if (order === null) continue;
  if (order.parts === 5 && (order.status === "new" || order.status === "cancelled")) {
    counted[order.status] += 1;
    continue;
  }
  const problems = problemsOf(order);
  if (problems.length > 0) {
    console.log(\`Line \${i + 1}: \${problems.join("; ")}\`);
    counted.refused += 1;
    continue;
  }
  const { toPay } = priceOf(order);
  console.log(toRow(order, toPay));
  day.add(order, toPay);
}
printEnd(day.result());

// the details
function toRow({ name, city, bags }, toPay) {
  const unit = bags === 1 ? "bag" : "bags";
  return name.padEnd(12) + city + String(bags).padStart(5) + " " + unit.padEnd(4) + money(toPay).padStart(10);
}
function printEnd({ orders, sales, largest, cities }) {
  console.log("-".repeat(35));
  if (orders === 0) {
    console.log("No paid orders.");
  } else {
    console.log(\`Paid: \${orders}, together \${money(sales)} SAR\`);
    console.log(\`Largest: \${largest.name}, \${money(largest.toPay)} SAR\`);
    for (const [city, count] of Object.entries(cities)) console.log(\`\${city}: \${count}\`);
  }
  console.log(\`Waiting: \${counted.new}, cancelled: \${counted.cancelled}, refused: \${counted.refused}\`);
}

// ----- day.html -----
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Today's orders</title></head>
<body>
  <p><label for="orders">Paste the orders:</label></p>
  <p><textarea id="orders" rows="7" cols="44">Reem | RYD | 2 | 92.50 | paid
Maha | JED | 1 | 92 | paid
Noor | TIF | 3 | 92 | paid
Sara | RYD | 4 | 92 | new</textarea></p>
  <button id="go">Count</button>
  <pre id="report"></pre>
  <script type="module">
    import { createDay, money, priceOf, problemsOf, readLine } from "./shop.mjs";

    document.querySelector("#go").addEventListener("click", showDay);

    function showDay() {
      const day = createDay();
      const report = [];
      for (const [i, line] of document.querySelector("#orders").value.split("\\n").entries()) {
        const order = readLine(line);
        if (order === null || order.status === "new" || order.status === "cancelled") continue;
        const problems = problemsOf(order);
        if (problems.length > 0) report.push(\`Line \${i + 1}: \${problems.join("; ")}\`);
        else day.add(order, priceOf(order).toPay);
      }
      const { orders, sales } = day.result();
      report.push(orders === 0 ? "No paid orders." : \`Paid orders: \${orders}\\nTo pay: \${money(sales)} SAR\`);
      document.querySelector("#report").textContent = report.join("\\n");
    }
  </script>
</body>
</html>`,
  pitfalls: [
    B('**‏`Cannot use import statement outside a module`.** الملف ينتهي بـ`.js`، أو الوسم بلا `type="module"`. في هذا المشروع كل شيء `.mjs`.', '**`Cannot use import statement outside a module`.** The file ends in `.js`, or the tag has no `type="module"`. In this project everything is `.mjs`.'),
    B('**‏`blocked by CORS policy` في الصفحة.** فتحتها بنقرتين، والعنوان يبدأ بـ`file://`. شغّل `serve.mjs` وافتح `http://localhost:8000/day.html`.', '**`blocked by CORS policy` in the page.** You opened it with a double click, and the address begins with `file://`. Run `serve.mjs`, and open `http://localhost:8000/day.html`.'),
    B('**‏`does not provide an export named`.** الاسم في `import` غير الاسم بعد `export`، أو نسيت `export`. الأسماء هنا حرف بحرف.', '**`does not provide an export named`.** The name in the `import` is not the one after `export`, or you forgot the `export`. Names here have to match letter by letter.'),
    B('**يوم ثانٍ يبدأ بأرقام الأول.** الأسماء مكتوبة خارج `createDay`، فيتقاسمها الجميع. انقلها إلى الداخل.', '**A second day begins with the numbers of the first.** The names are written outside `createDay`, so all share them. Move them inside.'),
    B('**أعدت كتابة الملف كله ثم شغّلت الفاحص.** ستة أخطاء معاً، ولا تعرف أيها أولاً. انقل دالة واحدة، وشغّل، ثم التالية.', '**You wrote the whole file anew, and then ran the checker.** There are six mistakes at once, and you do not know where to begin. Move one function, run, and then the next one.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(a) {\n  return a + 1;\n}\nconsole.log(f(f(f(0))));\n```', 'What does this code print?\n\n```js\nfunction f(a) {\n  return a + 1;\n}\nconsole.log(f(f(f(0))));\n```'), ['3'], B('الداخلية تنتهي أولاً، وجوابها يدخل في التي حولها.', 'The inner one ends first, and its answer goes into the one around it.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f() {\n  return\n  5;\n}\nconsole.log(f());\n```', 'What does this code print?\n\n```js\nfunction f() {\n  return\n  5;\n}\nconsole.log(f());\n```'), ['undefined'], B('‏`return` وحدها في سطر تنهي الدالة بلا قيمة.', 'A `return` alone in its line ends the function with no value.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(n) {\n  if (n < 0) return "no";\n  if (n === 0) return "zero";\n  return "yes";\n}\nconsole.log(f(0), f(-1), f(3));\n```', 'What does this code print?\n\n```js\nfunction f(n) {\n  if (n < 0) return "no";\n  if (n === 0) return "zero";\n  return "yes";\n}\nconsole.log(f(0), f(-1), f(3));\n```'), ['zero no yes'], B('كل حارس يخرج بجوابه، وما بقي يصل إلى آخر سطر.', 'Each guard leaves with its answer, and the rest gets to the last line.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction area(w, h = w) {\n  return w * h;\n}\nconsole.log(area(3), area(3, 2));\n```', 'What does this code print?\n\n```js\nfunction area(w, h = w) {\n  return w * h;\n}\nconsole.log(area(3), area(3, 2));\n```'), ['9 6'], B('البديل يرى ما قبله، فـ`h` صارت 3 في الأولى.', 'A default sees what comes before it, so `h` was 3 in the first.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f({ a, b = 2 } = {}) {\n  return `${a}-${b}`;\n}\nconsole.log(f({ a: 1 }), f());\n```', 'What does this code print?\n\n```js\nfunction f({ a, b = 2 } = {}) {\n  return `${a}-${b}`;\n}\nconsole.log(f({ a: 1 }), f());\n```'), ['1-2 undefined-2'], B('بلا أي شيء يُفكّ سجل فارغ، فلا توجد `a`.', 'With nothing sent an empty record is taken apart, so there is no `a`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(...xs) {\n  return xs.at(-1);\n}\nconsole.log(f(4, 5, 6), f(...[7, 8]));\n```', 'What does this code print?\n\n```js\nfunction f(...xs) {\n  return xs.at(-1);\n}\nconsole.log(f(4, 5, 6), f(...[7, 8]));\n```'), ['6 8'], B('في التعريف تجمع النقاط، وفي النداء تفرد.', 'In the definition the dots collect, and in the call they spread.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [3, 1, 2];\nfunction first(list) {\n  list.sort();\n  return list[0];\n}\nconsole.log(first(a), a.join(""));\n```', 'What does this code print?\n\n```js\nconst a = [3, 1, 2];\nfunction first(list) {\n  list.sort();\n  return list[0];\n}\nconsole.log(first(a), a.join(""));\n```'), ['1 123'], B('‏`sort` رتبت قائمة المنادي نفسها، لا نسخة منها.', '`sort` put the very list of the caller in order, and no copy.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst f = (a, b) => ({ sum: a + b });\nconsole.log(f(2, 3).sum, typeof f);\n```', 'What does this code print?\n\n```js\nconst f = (a, b) => ({ sum: a + b });\nconsole.log(f(2, 3).sum, typeof f);\n```'), ['5 function'], B('القوسان حول `{` جعلاه سجلاً يخرج من السهم، لا بداية عمل.', 'The brackets made the `{` into a record that comes out of the arrow.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst run = (work, n) => {\n  for (let i = 0; i < n; i++) work(i);\n};\nlet sum = 0;\nrun(i => { sum += i; }, 4);\nconsole.log(sum);\n```', 'What does this code print?\n\n```js\nconst run = (work, n) => {\n  for (let i = 0; i < n; i++) work(i);\n};\nlet sum = 0;\nrun(i => { sum += i; }, 4);\nconsole.log(sum);\n```'), ['6'], B('نوديت الدالة أربع مرات، بالأرقام 0 و1 و2 و3، فجمعتها.', 'The function was called four times, with 0, 1, 2 and 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst ops = { a: n => n + 1, b: n => n * 10 };\nlet v = 1;\nfor (const k of ["a", "b", "a"]) v = ops[k](v);\nconsole.log(v);\n```', 'What does this code print?\n\n```js\nconst ops = { a: n => n + 1, b: n => n * 10 };\nlet v = 1;\nfor (const k of ["a", "b", "a"]) v = ops[k](v);\nconsole.log(v);\n```'), ['21'], B('تبدأ بواحد، ثم اثنان، ثم عشرون، ثم واحد وعشرون.', 'One, then two, then twenty, then twenty-one.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst add = a => b => a + b;\nconst five = add(5);\nconsole.log(five(1), five(10), add(1)(1));\n```', 'What does this code print?\n\n```js\nconst add = a => b => a + b;\nconst five = add(5);\nconsole.log(five(1), five(10), add(1)(1));\n```'), ['6 15 2'], B('‏`five` تتذكر 5، والأخيرة صنعت دالة ونادتها فوراً.', '`five` remembers the 5, and the last one made a function and called it at once.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 1;\nconst f = () => n;\nn = 2;\nconst m = n;\nconst g = () => m;\nn = 3;\nconsole.log(f(), g());\n```', 'What does this code print?\n\n```js\nlet n = 1;\nconst f = () => n;\nn = 2;\nconst m = n;\nconst g = () => m;\nn = 3;\nconsole.log(f(), g());\n```'), ['3 2'], B('‏`f` تقرأ `n` وقت النداء، و`m` ثبتت عند 2.', '`f` reads `n` at the time of the call, and `m` stayed at 2.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction box() {\n  let v = 0;\n  return { up() { v += 1; }, get: () => v };\n}\nconst a = box();\nconst b = box();\na.up();\na.up();\nb.up();\nconsole.log(a.get(), b.get(), a.v);\n```', 'What does this code print?\n\n```js\nfunction box() {\n  let v = 0;\n  return { up() { v += 1; }, get: () => v };\n}\nconst a = box();\nconst b = box();\na.up();\na.up();\nb.up();\nconsole.log(a.get(), b.get(), a.v);\n```'), ['2 1 undefined'], B('لكل صندوق `v` خاصة به، ولا تظهر في الخارج.', 'Each box has a `v` of its own, and it does not show outside.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst late = [];\nfor (let i = 0; i < 3; i++) late.push(() => i * 10);\nconsole.log(late[2](), late[0]());\n```', 'What does this code print?\n\n```js\nconst late = [];\nfor (let i = 0; i < 3; i++) late.push(() => i * 10);\nconsole.log(late[2](), late[0]());\n```'), ['20 0'], B('‏`let` تصنع `i` جديدة في كل دورة، فتتذكر كل دالة رقمها.', '`let` makes a new `i` in each round, so each function remembers its own.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet calls = 0;\nconst f = x => { calls += 1; return x > 1; };\n[1, 2, 3].find(f);\nconsole.log(calls);\n```', 'What does this code print?\n\n```js\nlet calls = 0;\nconst f = x => { calls += 1; return x > 1; };\n[1, 2, 3].find(f);\nconsole.log(calls);\n```'), ['2'], B('‏`find` تتوقف عند أول نعم، وكانت عند العنصر الثاني.', '`find` stops at the first yes, which came at the second element.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nfunction f(x) {\n  x = x + 1;\n  return x;\n}\nlet x = 5;\nf(x);\nconsole.log(x, f(x));\n```', 'What does this code print?\n\n```js\nfunction f(x) {\n  x = x + 1;\n  return x;\n}\nlet x = 5;\nf(x);\nconsole.log(x, f(x));\n```'), ['5 6'], B('الرقم في الداخل اسم آخر، فلا يتغير الذي في الخارج.', 'The number inside has a name of its own, so the one outside does not change.'), {}),
    Q(B('دالة تطبع الرسوم ولا تعيدها. ما الذي لا تستطيع أن تفعله بها؟', 'A function prints the fee and does not give it back. What can you not do with it?'), [
      B('جمع الرسوم على المبلغ', 'add the fee to the amount'),
      B('رؤية الرسوم في الطرفية', 'see the fee in the terminal'),
      B('مناداتها أكثر من مرة', 'call it more than once'),
      B('إرسال المدينة إليها', 'send a city to it')
    ], B('ما يخرج منها `undefined`، فلا يدخل في أي حساب.', 'What comes out is `undefined`, so it can not go into a sum.')),
    Q(B('أي اسم يقول ما تفعله الدالة؟', 'Which name says what the function does?'), [
      '`cleanPhone`',
      '`phone2`',
      '`doIt`',
      '`data`'
    ], B('فعل ثم ما يعمل عليه. من يقرأ النداء يفهمه وحده.', 'A verb, and what it works on. Whoever reads the call understands it alone.')),
    Q(B('‏`addTax(100, null)` أعطت 100 والبديل 15. لماذا؟', '`addTax(100, null)` gave 100, and the default is 15. Why?'), [
      B('‏`null` قيمة أُرسلت', '`null` is a value that was sent'),
      B('البديل للنصوص فقط', 'defaults are only for texts'),
      B('البديل يعمل مرة واحدة', 'a default works only for the first call'),
      B('المئة بلا ضريبة أصلاً', 'there is no tax on a hundred')
    ], B('البديل يعمل مع `undefined` وحدها، و`null` تُحسب صفراً.', 'A default only acts on `undefined`, and `null` counts as zero.')),
    Q(B('نداء فيه ست قيم، اثنتان منها `true`. ما أول تحسين؟', 'A call has six values, and two of them are `true`. What do you improve first?'), [
      B('سجل خيارات بأسماء', 'a record with named options'),
      B('تعليق فوق كل نداء', 'a comment above each call'),
      B('تقصير اسم الدالة', 'a shorter name for the function'),
      B('نقل الدالة إلى ملف آخر', 'a file of its own for the function')
    ], B('الأسماء تظهر في النداء نفسه، فلا يخطئ أحد في المكان.', 'The names show in the call itself, so nobody gets the place wrong.')),
    Q(B('دالة تعيد رقماً أو `"error"` أو `false`. ما الضرر؟', 'A function gives back a number, `"error"` or `false`. What is the harm?'), [
      B('كل مناداة تحتاج ثلاثة شروط', 'each caller needs three conditions'),
      B('الدالة تصير أبطأ', 'the function gets slower with each of them'),
      B('اللغة ترفض الأنواع الثلاثة', 'the language refuses three kinds'),
      B('لا يمكن أن تُستعمل مرتين', 'it can not be used twice')
    ], B('شكل واحد للفشل يكفي: `null` أو سجل فيه السبب.', 'One form for a failure is enough: `null`, or a record with the reason.')),
    Q(B('متى تكون `throw` هي الجواب الصحيح؟', 'When is a `throw` the right answer?'), [
      B('حين يكون النداء خطأ برمجياً', 'when the call is a mistake in the code'),
      B('حين يخطئ العميل في جواله', 'when a customer types a wrong phone number'),
      B('حين لا يوجد الطلب', 'when there is no such order'),
      B('حين تكون القائمة فارغة', 'when the list is empty')
    ], B('الحالات الأخرى تحدث كل يوم، ولكل منها جواب عادي.', 'The others happen each day, and have a normal answer.')),
    Q(B('كيف تجعل `isLate(order)` تُختبر بأي تاريخ؟', 'How do you make `isLate(order)` something that can be tried on any date?'), [
      '`(order, now = new Date())`',
      '`(order) => new Date()`',
      '`(order, now) => new Date()`',
      '`(now) => order.now`'
    ], B('الوقت يدخل من الباب، وبديله ساعة الجهاز.', 'The time comes in by the door, and its default is the clock of the computer.')),
    Q(B('نسخت ما تطبعه الدالة إلى عمود «المطلوب» في الجدول. ماذا يثبت نجاحه؟', 'You copied what the function prints into the column “wanted” of the table. What does it prove when it passes?'), [
      B('أنها لم تتغير فقط', 'only that it did not change'),
      B('أنها صحيحة', 'that it is right'),
      B('أن الحواف مغطاة', 'that the edges are in the table'),
      B('أنها سريعة', 'that it is fast')
    ], B('إذا كان فيها خطأ فقد كتبته في الجدول على أنه الصواب.', 'If there is a mistake in it, you wrote it into the table as the right answer.')),
    Q(B('الشحن مجاني من 200. أي حالة تكشف `>` مكان `>=`؟', 'Delivery is free from 200. Which case shows a `>` in place of a `>=`?'), [
      '200',
      '199',
      '201',
      '0'
    ], B('الشرطان يتفقان في كل مكان إلا عند الحد نفسه.', 'The two conditions agree all over, except at the limit itself.')),
    Q(B('ما معنى إعادة ترتيب الكود؟', 'What does refactoring mean?'), [
      B('تغيير شكله لا عمله', 'changing its shape, not what it does'),
      B('إصلاح أخطائه', 'repairing its mistakes'),
      B('إضافة عمل جديد إليه', 'adding a new piece of work to it'),
      B('جعله أسرع', 'making it faster')
    ], B('جدول الحالات نفسه ينجح قبلها وبعدها، وهذا ما يثبتها.', 'The same table of tests passes before it and after it.')),
    Q(B('‏`setTimeout(remind(order), 60000)`. متى يصل التذكير؟', '`setTimeout(remind(order), 60000)`. When does the reminder go out?'), [
      B('الآن', 'now'),
      B('بعد دقيقة', 'in a minute'),
      B('بعد دقيقة، ثم كل دقيقة', 'in a minute, and then each minute'),
      B('لا يصل أبداً', 'never')
    ], B('القوسان ينادونها فوراً. الصحيح: `() => remind(order)`.', 'The brackets call it at once. Right is `() => remind(order)`.')),
    Q(B('‏`if (test) kept.push(item)` أبقت كل العناصر. ما الخطأ؟', '`if (test) kept.push(item)` kept all the elements. What is wrong?'), [
      B('الدالة لم تُنادَ', 'the function was not called'),
      B('القائمة فارغة', 'the list is empty'),
      B('‏`push` لا تعيد شيئاً', '`push` gives nothing back'),
      B('السؤال بلا `return`', 'the question has no `return`')
    ], B('الدالة نفسها «نعم» دائماً. اكتب `test(item)`.', 'A function by itself is always a yes. Write `test(item)`.')),
    Q(B('لماذا تضع قواعد الفحص في قائمة من رسالة ودالة؟', 'Why do you put the rules of a check into a list of messages and functions?'), [
      B('لتزيد بسطر ويقرأها غيرك', 'one more is a line, and others can read it'),
      B('لأن `if` لا تعمل مع السجلات', 'an `if` does not work with records'),
      B('لتتوقف عند أول مشكلة', 'so that it stops at the first problem'),
      B('لتعمل بلا حلقة', 'so that the check works without any loop')
    ], B('الحلقة مكتوبة مرة، والقواعد بيانات تراجعها هدى.', 'The loop is written once, and the rules are data that Huda can check.')),
    Q(B('من أين ترى الدالة الأسماء التي ليست فيها؟', 'Where does a function see the names that are not its own?'), [
      B('من مكان كتابتها', 'where it was written'),
      B('من مكان ندائها', 'where it was called'),
      B('من آخر ملف حُفظ', 'in the last file that was saved'),
      B('من كل الملفات معاً', 'in all the files together')
    ], B('تبحث حول مكان كتابتها، من الداخل إلى أعلى الملف.', 'It searches around the place where it is written, from the inside to the top of the file.')),
    Q(B('السلة تعيد `items` نفسها من `list()`. ما الخطر؟', 'The cart gives back `items` itself from `list()`. What is the danger?'), [
      B('تعديل بلا فحص من الخارج', 'changes from outside, with no check'),
      B('نسختان مختلفتان', 'two copies that are no longer alike'),
      B('بطء في القراءة', 'slow reading'),
      B('ضياع الأسماء العربية', 'Arabic names get lost')
    ], B('من أخذ القائمة يضيف إليها مباشرة ويتجاوز `add`.', 'Whoever has the list adds to it directly, and goes around `add`.')),
    Q(B('أي دالة يفيدها `memoize`؟', 'Which function gains from `memoize`?'), [
      B('حساب بطيء يتكرر سؤاله', 'a slow sum that is asked for again'),
      B('طباعة سطر في الطرفية', 'printing one line in the terminal'),
      B('قراءة الساعة الآن', 'reading the clock'),
      B('رقم عشوائي جديد', 'a new random number')
    ], B('نقية وبطيئة ومتكررة. والبقية جوابها يجب أن يتجدد.', 'It is pure, slow and repeated. The others need a fresh answer each time.')),
    Q(B('الصفحة تقول `blocked by CORS policy` عند `import`. ما السبب هنا؟', 'The page says `blocked by CORS policy` at the `import`. What is the cause here?'), [
      B('فُتحت بنقرتين بلا خادم', 'it was opened without a server'),
      B('اسم الدالة خاطئ', 'the name of the function is wrong'),
      B('الملف كبير جداً', 'the file is too large'),
      B('الإنترنت مقطوع', 'there is no internet')
    ], B('العنوان يبدأ بـ`file://`. شغّل خادماً صغيراً على جهازك.', 'The address begins with `file://`. Run a small server on your computer.')),
    Q(B('لماذا لا تطبع `shop.mjs` شيئاً؟', 'Why does `shop.mjs` print nothing?'), [
      B('لتستعملها الصفحة والطرفية', 'so that the page and the terminal can use it'),
      B('لأن `export` تمنع الطباعة', 'because `export` forbids printing'),
      B('لأن الطباعة تبطئ الحساب', 'because printing makes the sums much slower'),
      B('لأن المتصفح لا يطبع', 'because a browser can not print')
    ], B('الحساب لا يعرف أين يُعرض، فيعمل في كل مكان.', 'The sums do not know where they are shown, so they work in any place.')),
    Q(B('‏`discountFor` في `shop.mjs` بلا `export`. من يستطيع أن يناديها؟', '`discountFor` in `shop.mjs` has no `export`. Who can call it?'), [
      B('دوال الملف نفسه', 'functions of the same file'),
      B('كل ملف يستورد `shop.mjs`', 'each file that imports `shop.mjs`'),
      B('الصفحة وحدها', 'only the page'),
      B('لا أحد', 'nobody')
    ], B('بلا `export` تبقى خاصة بالملف، وتستطيع تغييرها بأمان.', 'Without `export` it stays private to the file, and you can change it safely.')),
    O(B('تقسيم برنامج طويل يعمل. رتّب:', 'Taking apart a long program that works. Put it in order.'), [
      B('شغّل الفاحص وتأكد أنه ناجح', 'run the checker, and see it pass'),
      B('اختر كتلة لها عمل واحد', 'choose a block with one job'),
      B('انقلها إلى دالة لها اسم', 'move it into a function with a name'),
      B('شغّل الفاحص مرة أخرى', 'run the checker again'),
      B('احفظ بـgit ثم خذ التالية', 'save with git, and take the next one')
    ], B('خطوة صغيرة بين نجاحين، فتعرف دائماً أين الخطأ.', 'A small step between two passes, so you always know where a mistake is.')),
    O(B('ماذا يحدث في `pay` بعد `const pay = once(send)` ونداءين؟ رتّب:', 'What happens after `const pay = once(send)` and two calls of `pay`? Put it in order.'), [
      B('تولد دالة تتذكر `done`', 'a function is born that remembers `done`'),
      B('النداء الأول يجد `done` لا', 'the first call finds `done` to be no'),
      B('تعمل `send` ويُحفظ جوابها', '`send` works, and its answer is kept'),
      B('النداء الثاني يجد `done` نعم', 'the second call finds `done` to be yes'),
      B('يخرج الجواب المحفوظ', 'the answer that was kept comes out')
    ], B('العمل حدث مرة واحدة فقط، أما الجواب فخرج مرتين.', 'The work happened once, and the answer came out twice.')),
    O(B('تكتب دالة رسوم بالجدول أولاً. رتّب:', 'You write a function for fees, with the table first. Put it in order.'), [
      B('اسأل هدى عن الحدود', 'ask Huda about the limits'),
      B('اكتب الحالات وما يجب أن يخرج', 'write the cases, and what has to come out'),
      B('شغّل الجدول وشاهده يفشل', 'run the table, and see it fail'),
      B('اكتب الدالة', 'write the function'),
      B('شغّله حتى ينجح كله', 'run it until all of it passes')
    ], B('القرار قبل الكود، والفشل الأول يثبت أن الجدول يعمل.', 'The decision comes before the code, and the first failure proves that the table works.')),
    T(B('اكتب سطر الاستيراد الذي يأخذ `money` من الملف `shop.mjs` في المجلد نفسه.', 'Write the line that imports `money` from the file `shop.mjs` in the same folder.'), ['import { money } from "./shop.mjs";', 'import { money } from \'./shop.mjs\';', 'import { money } from "./shop.mjs"', 'import { money } from \'./shop.mjs\'', 'import {money} from "./shop.mjs";', 'import {money} from \'./shop.mjs\';'], B('الاسم بين القوسين المعقوفين، وطريق الملف يبدأ بـ`./`.', 'The name goes in the braces, and the path begins with `./`.'), {}),
    T(B('اكتب سهماً قصيراً يأخذ `n` ويعيد ضعفها.', 'Write a short arrow that takes `n` and gives back twice its value.'), ['n => n * 2', '(n) => n * 2', 'n => 2 * n', '(n) => 2 * n', 'n=>n*2', 'n => n + n'], B('بلا قوسين حول العمل، فلا حاجة إلى `return`.', 'There are no braces around the work, so no `return` is needed.'), {})
  ]
};
