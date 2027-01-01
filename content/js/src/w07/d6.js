// JavaScript week 7, day 6 — review, project (the report of a month from the files of the shop: sums that do not count twice, products, and the movement of customers), test bank.
// Checked 2027-01-02: check.mjs gives 23 of 23 with the solution on Node 24, and fewer with each of six mistakes that were put in on purpose.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: تقرير الشهر', 'Project: the report of the month'),
  goal: B('تكتب تقريراً حقيقياً من ملف فيه أخطاء: مبيعات كل مدينة، والأصناف التي تحمل المتجر، ومن توقف عن الشراء، بأرقام تفحص نفسها. ثم تختبر الأسبوع كله.',
        'Write a real report from a file with mistakes in it: the sales of each city, the products that carry the shop and who stopped buying, with numbers that check themselves. Then test the whole week.'),
  review: [
    B('‏`filter` تبقي، و`map` تحوّل، و`reduce` تجمع في قيمة. و`some` و`every` و`find` لجواب واحد.', '`filter` keeps, `map` changes, and `reduce` collects into one value. `some`, `every` and `find` are for one answer.'),
    B('اكتب بداية `reduce` دائماً، وجرّب كل دالة على `[]`. و`[].every(…)` نعم!', 'Always write the start of a `reduce`, and try each function on `[]`. And `[].every(…)` is a yes!'),
    B('لا `find` ولا `includes` ولا `...` داخل حلقة كبيرة. ابنِ `Map` أو `Set` مرة واحدة قبلها.', 'No `find`, `includes` or `...` inside a large loop. Build a `Map` or a `Set` once, before it.'),
    B('«لكل» تعني: صناديق بـ`Map.groupBy`، ثم سطر لكل صندوق، ثم ترتيب، ثم فحص المجموع.', '“For each” means boxes with `Map.groupBy`, then a line for each box, then the order, and then a check of the total.'),
    B('اسأل: ما معنى السطر الواحد؟ واجمع كل رقم في قائمته. والمتوسط لا يُجمع.', 'Ask what one line means. Add each number in its own list. And averages can not be added.'),
    B('كل خطوة تحذف شيئاً تقول كم حذفت ولماذا. ومن لا شريك له يُعرض.', 'Each step that removes something says how much, and why. And the ones without a partner are shown.')
  ],
  project: B('**المشروع: تقرير الشهر.** هدى تريد في أول كل شهر صفحة واحدة: ماذا باعت كل مدينة؟ ما الأصناف التي تحمل المتجر؟ من توقف عن الشراء؟ والملف `shop.json` من الأسفل فيه العملاء والأصناف والطلبات، وفيه أخطاء كما في الحياة.\n\n**الملف `report.mjs` فيه الحساب فقط.** لا يطبع، ولا يقرأ ملفاً، ولا يغيّر ما دخل إليه. كل المبالغ بالهللات.\n\n| الدالة | ما يخرج |\n|---|---|\n| `sumOf(list, amountOf)` | المجموع، وصفر لقائمة فارغة |\n| `toLines(orders)` | سطر لكل صنف: `{ order, customer, city, sku, bags, price }` |\n| `check({ customers, products, orders })` | `{ good, problems }` |\n| `inMonth(orders, "2027-01")` | طلبات هذا الشهر |\n| `byCity(orders)` | سطر لكل مدينة: `{ city, orders, bags, sales, fees, average }` |\n| `topProducts(orders, products, n)` | أول `n`: ‏`{ name, bags, sales }`، ثم سطر `others (2)` إن بقي أحد |\n| `neverSold(orders, products)` | أسماء ما لم يُبع |\n| `movement(before, after, customers)` | `{ left, fresh, stayed }` بالأسماء |\n\n**قواعد `check`:**\n\n- الطلب الملغى `cancelled` لا يُحسب، وليس مشكلة.\n- رقم جاء مرتين: يُحسب الأخير، والمشكلة `came 2 times, the last one counts`.\n- عميل غير موجود: `no customer C9`. بلا أصناف: `no items`. صنف غير معروف: `no product XX`، وإن كانا اثنين `no product XX, YY`.\n- سبب واحد يكفي لكل طلب، بهذا الترتيب. وكل مشكلة `{ id, why }`، والقائمة مرتبة بالرقم.\n\n**قواعد الأرقام:**\n\n- ‏`sales` أكياس في سعر، بلا توصيل. و`fees` رسوم التوصيل، **مرة واحدة لكل طلب**.\n- ‏`average` متوسط مبيعات الطلب، مقرّباً إلى هللة.\n- الأعلى مبيعاً أولاً، وعند التساوي بالاسم.\n- ‏`left` اشترى في `before` ولم يشترِ في `after`. والأسماء بترتيب قائمة العملاء.\n\n**الملف `month.mjs` يقرأ ويطبع.** ‏`node month.mjs shop.json 2027-01 2026-12` يجب أن يعطي هذا بالضبط:\n\n```text\n2027-01: 15 orders in the file -> 9 good -> 5 in the month\nCity  orders  bags    sales     fees  average\nRYD        3    13   764.00    75.00   254.67\nDMM        1     3   294.00    30.00   294.00\nJED        1     2   220.00    30.00   220.00\nProducts\n  House blend     6    552.00  43%\n  Yirgacheffe     3    330.00  26%\n  Cups            6    210.00  16%\n  others (2)      3    186.00  15%\nNever sold: Decaf\nLeft: Fahad, Abu Ali | new: Maha, Noor, Sami | stayed: Reem\nTo look at:\n  #8 came 2 times, the last one counts\n  #9 no customer C9\n  #10 no product XX\n  #12 no items\nChecked: the cities and the products both give 1278.00\n```\n\nالسطر الأخير ليس زينة. يجمع مبيعات المدن ومبيعات الأصناف، ويطبع `WRONG` إذا اختلفا.\n\n**والفاحص `check.mjs`** ينادي دوالك 22 نداء، ثم يشغّل `month.mjs`. وفيه نداء بعشرين ألف طلب وعشرين ألف عميل يجب أن ينتهي في أقل من ثانيتين. إذا فشل فابحث عن الحلقة المخفية.\n\n**ابدأ بالترتيب:** `sumOf`، ثم `toLines`، ثم `byCity`، وشغّل الفاحص بعد كل دالة. ولا تنظر إلى الحل قبل 17 من 23.',
        '**The project: the report of the month.** On the first of each month Huda wants one page: what did each city sell? Which items carry the shop? Who stopped buying? The file `shop.json` below has the customers, the products and the orders, and mistakes too, as in life.\n\n**The file `report.mjs` only has the sums.** It does not print, read a file, or change what came in. All amounts are in halalas.\n\n| The function | What comes out |\n|---|---|\n| `sumOf(list, amountOf)` | the sum, and zero for an empty list |\n| `toLines(orders)` | a line for each item: `{ order, customer, city, sku, bags, price }` |\n| `check({ customers, products, orders })` | `{ good, problems }` |\n| `inMonth(orders, "2027-01")` | the orders of this month |\n| `byCity(orders)` | a line for each city: `{ city, orders, bags, sales, fees, average }` |\n| `topProducts(orders, products, n)` | the top `n`: `{ name, bags, sales }`, and then a line `others (2)` if any are left |\n| `neverSold(orders, products)` | the names of what was not sold |\n| `movement(before, after, customers)` | `{ left, fresh, stayed }`, as names |\n\n**The rules of `check`:**\n\n- An order that is `cancelled` does not count, and is no problem.\n- A number that came twice: the last one counts, and the problem is `came 2 times, the last one counts`.\n- A customer that is not there: `no customer C9`. Without items: `no items`. An unknown product: `no product XX`, and for two of them `no product XX, YY`.\n- One reason is enough for each order, in this order. Each problem is `{ id, why }`, and the list is sorted by the number.\n\n**The rules of the numbers:**\n\n- `sales` is bags times price, without delivery. And `fees` are the delivery fees, **once for each order**.\n- `average` is the average sales of an order, rounded to a halala.\n- The highest sales come first, and equal ones by name.\n- `left` bought in `before`, and not in `after`. The names are in the order of the list of customers.\n\n**The file `month.mjs` reads and prints.** `node month.mjs shop.json 2027-01 2026-12` has to give exactly this:\n\n```text\n2027-01: 15 orders in the file -> 9 good -> 5 in the month\nCity  orders  bags    sales     fees  average\nRYD        3    13   764.00    75.00   254.67\nDMM        1     3   294.00    30.00   294.00\nJED        1     2   220.00    30.00   220.00\nProducts\n  House blend     6    552.00  43%\n  Yirgacheffe     3    330.00  26%\n  Cups            6    210.00  16%\n  others (2)      3    186.00  15%\nNever sold: Decaf\nLeft: Fahad, Abu Ali | new: Maha, Noor, Sami | stayed: Reem\nTo look at:\n  #8 came 2 times, the last one counts\n  #9 no customer C9\n  #10 no product XX\n  #12 no items\nChecked: the cities and the products both give 1278.00\n```\n\nThe last line is no decoration. It adds the sales of the cities and the sales of the products, and prints `WRONG` if they differ.\n\n**And the checker, `check.mjs`,** calls your functions 22 times, and then runs `month.mjs`. One of the calls has twenty thousand orders and twenty thousand customers, and has to end in less than two seconds. If it fails, look for the hidden loop.\n\n**Begin in this order:** `sumOf`, then `toLines`, then `byCity`, and run the checker after each function. Do not look at the solution before 17 of 23.'),
  data: `// ----- check.mjs -----
// check.mjs    calls the functions of your report.mjs, and then runs month.mjs.   node check.mjs
import { spawnSync } from "node:child_process";
import { isDeepStrictEqual } from "node:util";

const order = (id, more) => ({ id, day: "2027-01-02", customer: "C1", city: "RYD", fee: 2500, status: "paid", items: [item("HB", 1)], ...more });
const item = (sku, bags, price = 9200) => ({ sku, bags, price });
const customers = [{ id: "C1", name: "Reem" }, { id: "C2", name: "Fahad" }, { id: "C3", name: "Maha" }];
const products = [{ sku: "HB", name: "House blend" }, { sku: "YG", name: "Yirgacheffe" }, { sku: "CUP", name: "Cups" }];
const data = orders => ({ customers, products, orders });
const freeze = value => { if (value && typeof value === "object") { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
const two = freeze([order(1, { items: [item("HB", 2), item("CUP", 1, 3500)] }), order(2, { city: "JED", customer: "C2", fee: 3000, items: [item("YG", 1, 11000)] })]);
const ids = list => list.map(x => x.id);

let m;
try { m = await import("./report.mjs"); } catch (error) { console.error(\`report.mjs: \${error.message}\`); process.exit(1); }
const cases = [
  ["sumOf adds what you ask for, and gives 0 for an empty list", () => [m.sumOf([{ n: 2 }, { n: 3 }], x => x.n), m.sumOf([], x => x.n)], [5, 0]],
  ["toLines: one line for each item, with the facts of its order", () => m.toLines(two)[1], { order: 1, customer: "C1", city: "RYD", sku: "CUP", bags: 1, price: 3500 }],
  ["toLines: an order without items gives no line", () => m.toLines([order(1, { items: [] }), order(2)]).length, 1],
  ["check: good orders pass, and there are no problems", () => { const r = m.check(data(two)); return [ids(r.good), r.problems]; }, [[1, 2], []]],
  ["check: a cancelled order is left out, and is no problem", () => { const r = m.check(data([order(1, { status: "cancelled", items: [] })])); return [r.good, r.problems]; }, [[], []]],
  ["check: a customer that is not in the list", () => m.check(data([order(9, { customer: "C9" })])), { good: [], problems: [{ id: 9, why: "no customer C9" }] }],
  ["check: an order without items", () => m.check(data([order(9, { items: [] })])).problems, [{ id: 9, why: "no items" }]],
  ["check: products that are not in the list", () => m.check(data([order(9, { items: [item("HB", 1), item("XX", 1), item("YY", 1)] })])).problems, [{ id: 9, why: "no product XX, YY" }]],
  ["check: one number twice, and the last one counts", () => { const r = m.check(data([order(8, { fee: 1 }), order(8, { fee: 2 })])); return [r.good.map(o => o.fee), r.problems]; }, [[2], [{ id: 8, why: "came 2 times, the last one counts" }]]],
  ["check: the problems are in the order of the numbers", () => ids(m.check(data([order(10, { items: [] }), order(9, { items: [] })])).problems), [9, 10]],
  ["inMonth: only the month that was asked for", () => ids(m.inMonth([order(1, { day: "2026-12-31" }), order(2), order(3, { day: "2027-10-01" }), order(4, { day: "2027-02-01" })], "2027-01")), [2]],
  ["byCity: orders, bags, sales, fees and average", () => m.byCity(two), [
    { city: "RYD", orders: 1, bags: 3, sales: 21900, fees: 2500, average: 21900 }, { city: "JED", orders: 1, bags: 1, sales: 11000, fees: 3000, average: 11000 }]],
  ["byCity: the fee of an order with many items counts once", () => m.byCity([order(1, { items: [item("HB", 1), item("YG", 1), item("CUP", 1)] })])[0].fees, 2500],
  ["byCity: two orders with the same fee are two fees", () => m.byCity([order(1), order(2)])[0].fees, 5000],
  ["byCity: the same sales, so by the name of the city", () => m.byCity([order(1, { city: "RYD" }), order(2, { city: "AHB" })]).map(r => r.city), ["AHB", "RYD"]],
  ["byCity: no orders, no rows", () => m.byCity([]), []],
  ["topProducts: the top, and one row for the others", () => m.topProducts(two, products, 1), [{ name: "House blend", bags: 2, sales: 18400 }, { name: "others (2)", bags: 2, sales: 14500 }]],
  ["topProducts: no others, no such row", () => m.topProducts(two, products, 3).map(r => r.name), ["House blend", "Yirgacheffe", "Cups"]],
  ["topProducts and byCity give the same total", () => m.sumOf(m.topProducts(two, products, 1), r => r.sales) - m.sumOf(m.byCity(two), r => r.sales), 0],
  ["neverSold: the names of products without a sale", () => [m.neverSold([order(1)], products), m.neverSold(two, products)], [["Yirgacheffe", "Cups"], []]],
  ["movement: left, new and stayed", () => m.movement([order(1), order(2, { customer: "C2" })], [order(3), order(4, { customer: "C3" }), order(5)], customers), { left: ["Fahad"], fresh: ["Maha"], stayed: ["Reem"] }],
  ["20,000 orders and 20,000 customers in less than 2 seconds", () => {
    const many = Array.from({ length: 20000 }, (_, i) => order(i, { customer: "K" + (19999 - i), city: "T" + i % 50 }));
    const people = many.map((_, i) => ({ id: "K" + i, name: "N" + i }));
    const from = performance.now();
    const { good } = m.check({ customers: people, products, orders: many });
    m.byCity(good); m.topProducts(good, products, 3); m.movement(good.slice(0, 10000), good, people);
    const ms = performance.now() - from;
    return ms < 2000 ? "fast" : \`\${Math.round(ms)} ms: is there a find or an includes in a loop?\`;
  }, "fast"],
];
let right = 0;
for (const [name, run, want] of cases) {
  let got;
  try { got = run(); } catch (error) { got = \`\${error.name}: \${error.message}\`; }
  if (isDeepStrictEqual(got, want)) right += 1;
  else console.log(\`x \${name}\\n    wanted \${JSON.stringify(want)}\\n    got    \${JSON.stringify(got)}\`);
}
const WANT = \`2027-01: 15 orders in the file -> 9 good -> 5 in the month
City  orders  bags    sales     fees  average
RYD        3    13   764.00    75.00   254.67
DMM        1     3   294.00    30.00   294.00
JED        1     2   220.00    30.00   220.00
Products
  House blend     6    552.00  43%
  Yirgacheffe     3    330.00  26%
  Cups            6    210.00  16%
  others (2)      3    186.00  15%
Never sold: Decaf
Left: Fahad, Abu Ali | new: Maha, Noor, Sami | stayed: Reem
To look at:
  #8 came 2 times, the last one counts
  #9 no customer C9
  #10 no product XX
  #12 no items
Checked: the cities and the products both give 1278.00\`.split("\\n");
const run = spawnSync(process.execPath, ["month.mjs", "shop.json", "2027-01", "2026-12"], { encoding: "utf8" });
const got = run.stdout.trim().split(/\\r?\\n/).map(line => line.trimEnd());
const at = WANT.findIndex((line, i) => line !== got[i]);
if (at === -1 && got.length === WANT.length) right += 1;
else console.log(\`x month.mjs, line \${at === -1 ? WANT.length + 1 : at + 1}\\n    wanted \${WANT[at] ?? "(nothing more)"}\\n    got    \${got[at === -1 ? WANT.length : at] ?? "(nothing)"}\${run.stderr ? "\\n    " + run.stderr.trim().split("\\n").find(l => l.includes("Error")) : ""}\`);
console.log(\`\\n\${right} of \${cases.length + 1}\`);

// ----- shop.json -----
{
  "customers": [
    {"id": "C1", "name": "Reem"},
    {"id": "C2", "name": "Fahad"},
    {"id": "C3", "name": "Maha"},
    {"id": "C4", "name": "Abu Ali"},
    {"id": "C5", "name": "Noor"},
    {"id": "C6", "name": "Sami"}
  ],
  "products": [
    {"sku": "HB", "name": "House blend"},
    {"sku": "YG", "name": "Yirgacheffe"},
    {"sku": "GIFT", "name": "Gift box"},
    {"sku": "CUP", "name": "Cups"},
    {"sku": "FLT", "name": "Filters"},
    {"sku": "DEC", "name": "Decaf"}
  ],
  "orders": [
    {"id": 1, "day": "2026-11-29", "customer": "C4", "city": "RYD", "fee": 2500, "status": "paid", "items": [{"sku": "HB", "bags": 1, "price": 9200}]},
    {"id": 2, "day": "2026-12-03", "customer": "C1", "city": "RYD", "fee": 2500, "status": "paid", "items": [{"sku": "HB", "bags": 2, "price": 9200}, {"sku": "CUP", "bags": 1, "price": 3500}]},
    {"id": 3, "day": "2026-12-09", "customer": "C2", "city": "JED", "fee": 3000, "status": "paid", "items": [{"sku": "YG", "bags": 1, "price": 11000}]},
    {"id": 4, "day": "2026-12-15", "customer": "C4", "city": "DMM", "fee": 3000, "status": "paid", "items": [{"sku": "GIFT", "bags": 1, "price": 15000}, {"sku": "HB", "bags": 1, "price": 9200}]},
    {"id": 5, "day": "2026-12-20", "customer": "C1", "city": "RYD", "fee": 0, "status": "cancelled", "items": [{"sku": "YG", "bags": 3, "price": 11000}]},
    {"id": 6, "day": "2027-01-02", "customer": "C1", "city": "RYD", "fee": 2500, "status": "paid", "items": [{"sku": "HB", "bags": 3, "price": 9200}, {"sku": "FLT", "bags": 2, "price": 1800}, {"sku": "CUP", "bags": 2, "price": 3500}]},
    {"id": 7, "day": "2027-01-02", "customer": "C5", "city": "JED", "fee": 3000, "status": "paid", "items": [{"sku": "YG", "bags": 2, "price": 11000}]},
    {"id": 8, "day": "2027-01-05", "customer": "C3", "city": "RYD", "fee": 2500, "status": "paid", "items": [{"sku": "GIFT", "bags": 2, "price": 15000}, {"sku": "HB", "bags": 1, "price": 9200}]},
    {"id": 9, "day": "2027-01-07", "customer": "C9", "city": "DMM", "fee": 3000, "status": "paid", "items": [{"sku": "HB", "bags": 1, "price": 9200}]},
    {"id": 10, "day": "2027-01-09", "customer": "C5", "city": "JED", "fee": 3000, "status": "paid", "items": [{"sku": "XX", "bags": 1, "price": 100}]},
    {"id": 11, "day": "2027-01-11", "customer": "C2", "city": "RYD", "fee": 2500, "status": "cancelled", "items": [{"sku": "HB", "bags": 5, "price": 9200}]},
    {"id": 12, "day": "2027-01-14", "customer": "C3", "city": "JED", "fee": 3000, "status": "paid", "items": []},
    {"id": 13, "day": "2027-01-20", "customer": "C6", "city": "DMM", "fee": 3000, "status": "paid", "items": [{"sku": "HB", "bags": 2, "price": 9200}, {"sku": "YG", "bags": 1, "price": 11000}]},
    {"id": 8, "day": "2027-01-06", "customer": "C3", "city": "RYD", "fee": 2500, "status": "paid", "items": [{"sku": "GIFT", "bags": 1, "price": 15000}, {"sku": "HB", "bags": 1, "price": 9200}]},
    {"id": 14, "day": "2027-01-28", "customer": "C1", "city": "RYD", "fee": 2500, "status": "paid", "items": [{"sku": "CUP", "bags": 4, "price": 3500}]}
  ]
}`,
  doneIf: [
    B('‏`node check.mjs` يقول `23 of 23`.', '`node check.mjs` says `23 of 23`.'),
    B('لا يوجد `console.log` في `report.mjs`.', 'There is no `console.log` in `report.mjs`.'),
    B('لا يوجد `find` ولا `includes` داخل دالة تمر على الطلبات.', 'There is no `find` and no `includes` inside a function that goes over the orders.'),
    B('تستطيع أن تقول أين تُجمع الرسوم، ولماذا ليس من `toLines`.', 'You can say where the fees are added, and why not from `toLines`.'),
    B('غيّرت `"HB"` في طلب واحد إلى `"hb"`، ورأيته في «To look at».', 'You changed the `"HB"` of one order to `"hb"`, and saw it under “To look at”.'),
    B('جرّبت شهراً بلا طلبات، مثل `2025-01`، ولم يظهر `NaN`.', 'You tried a month without orders, like `2025-01`, and no `NaN` showed.')
  ],
  solution: B('**الخطوات في `month.mjs` تُقرأ كقصة:** اقرأ، افحص، خذ الشهر، احسب المدن والأصناف والحركة، اطبع. ولا يوجد فيها جمع إلا سطر الفحص.\n\n**لماذا نفحص قبل أن نأخذ الشهر؟** لأن المشاكل تخص الملف كله. ولأن حذف المكرر يجب أن يرى الطلبين معاً: لو كان أحدهما في شهر والآخر في شهر لعددناهما مرتين.\n\n**‏`latest` هي حيلة يوم `Map`:** مفتاح واحد لكل رقم، والأخير يغلب. والمشكلة تُسجّل من `Map.groupBy`، فلا نحذف بصمت.\n\n**الرسوم من `list`، والأكياس من `toLines(list)`.** الطلب السادس فيه ثلاثة أصناف. لو جمعنا الرسوم من السطور لصارت رسومه ثلاثة أضعاف. ولاحظ أن `toLines` **لا تحمل** الرسوم أصلاً: لا تستطيع أن تخطئ في ما ليس عندك.\n\n**‏`movement` تمر على قائمة العملاء**، لا على المجموعات. بهذا تخرج الأسماء بترتيب ثابت، بلا ترتيب إضافي. و`a.difference(b)` صحيحة أيضاً، ثم تحتاج إلى الأسماء والترتيب.\n\n**السرعة:** كل بحث هنا `has` أو `get`. قسنا عشرين ألف طلب: أقل من ثانيتين بكثير. ومع `find` مكان `known.has` يفشل الفاحص.\n\n**ماذا تفعل هدى بهذا التقرير؟** تقرأ أن الرياض تبيع أكثر، لكن متوسط الطلب فيها أقل من الدمام، وأن فهداً وأبا علي لم يعودا. فيتصل بهما المتجر. هذا سبب البرنامج، وليس الجدول.',
        '**The steps in `month.mjs` read like a story:** read, check, take the month, work out the cities, the products and the movement, print. There is no adding in it, but for the line that checks.\n\n**Why do we check before we take the month?** Because the problems are about the whole file. And because whoever removes what is repeated has to see both orders: if one were in one month and the other in the next, we would count them twice.\n\n**`latest` is the trick from the day of `Map`:** one key for each number, and the last one wins. And the problem is noted from the `Map.groupBy`, so nothing is removed in silence.\n\n**The fees come from `list`, and the bags from `toLines(list)`.** The sixth order has three items. If we added the fees from the lines, its fee would count three times. And notice that `toLines` **does not carry** the fee at all: you can not get wrong what you do not have.\n\n**`movement` goes over the list of customers**, and not over the sets. So the names come out in a fixed order, with no sorting. `a.difference(b)` is right too, and then you still need the names and the order.\n\n**The speed:** each search here is a `has` or a `get`. We measured twenty thousand orders, and it is far below two seconds. With a `find` in place of `known.has` the checker fails.\n\n**What does Huda do with this report?** It says that Riyadh sells the most, but that its average is lower than that of Dammam, and that Fahad and Abu Ali did not come back. So the shop calls them. That is the reason for the program, and not the table.'),
  solutionCode: `// ----- report.mjs -----
// report.mjs    the sums of the shop: nothing here prints, reads a file, or changes what it was lent
export const sumOf = (list, amountOf) => list.reduce((sum, item) => sum + amountOf(item), 0);
const salesOf = order => sumOf(order.items, item => item.bags * item.price);

/** Every item of every order, with the facts of its order. The fee stays out: it belongs to the order. */
export const toLines = orders => orders.flatMap(order =>
  order.items.map(item => ({ order: order.id, customer: order.customer, city: order.city, ...item })));

/** The orders that can be trusted, and a reason for each of the others. */
export function check({ customers, products, orders }) {
  const known = new Set(customers.map(c => c.id));
  const skus = new Set(products.map(p => p.sku));
  const latest = new Map(orders.map(order => [order.id, order]));        // one id twice: the last one wins
  const problems = [];
  for (const [id, list] of Map.groupBy(orders, order => order.id)) {
    if (list.length > 1) problems.push({ id, why: \`came \${list.length} times, the last one counts\` });
  }
  const good = [];
  for (const order of latest.values()) {
    if (order.status === "cancelled") continue;
    const strange = order.items.filter(item => !skus.has(item.sku)).map(item => item.sku);
    if (!known.has(order.customer)) problems.push({ id: order.id, why: \`no customer \${order.customer}\` });
    else if (order.items.length === 0) problems.push({ id: order.id, why: "no items" });
    else if (strange.length > 0) problems.push({ id: order.id, why: \`no product \${strange.join(", ")}\` });
    else good.push(order);
  }
  return { good, problems: problems.toSorted((a, b) => a.id - b.id) };
}

export const inMonth = (orders, month) => orders.filter(order => order.day.startsWith(month));

/** One row for each city. Fees and orders are counted from the orders, bags from the lines. */
export function byCity(orders) {
  return [...Map.groupBy(orders, order => order.city)]
    .map(([city, list]) => ({
      city,
      orders: list.length,
      bags: sumOf(toLines(list), line => line.bags),
      sales: sumOf(list, salesOf),
      fees: sumOf(list, order => order.fee),
      average: Math.round(sumOf(list, salesOf) / list.length),
    }))
    .toSorted((a, b) => b.sales - a.sales || a.city.localeCompare(b.city));
}

/** The top n products by sales, and one row for the others. */
export function topProducts(orders, products, n = 3) {
  const nameOf = new Map(products.map(p => [p.sku, p.name]));
  const rows = [...Map.groupBy(toLines(orders), line => line.sku)]
    .map(([sku, list]) => ({
      name: nameOf.get(sku) ?? sku,
      bags: sumOf(list, line => line.bags),
      sales: sumOf(list, line => line.bags * line.price),
    }))
    .toSorted((a, b) => b.sales - a.sales || a.name.localeCompare(b.name));
  const rest = rows.slice(n);
  if (rest.length === 0) return rows;
  return [...rows.slice(0, n), { name: \`others (\${rest.length})\`, bags: sumOf(rest, r => r.bags), sales: sumOf(rest, r => r.sales) }];
}

export function neverSold(orders, products) {
  const sold = new Set(toLines(orders).map(line => line.sku));
  return products.filter(p => !sold.has(p.sku)).map(p => p.name);
}

/** Who stopped, who is new and who stayed, as names in the order of the list of customers. */
export function movement(before, after, customers) {
  const a = new Set(before.map(order => order.customer));
  const b = new Set(after.map(order => order.customer));
  const names = test => customers.filter(c => test(c.id)).map(c => c.name);
  return {
    left: names(id => a.has(id) && !b.has(id)),
    fresh: names(id => b.has(id) && !a.has(id)),
    stayed: names(id => a.has(id) && b.has(id)),
  };
}

// ----- month.mjs -----
// month.mjs    node month.mjs shop.json 2027-01 2026-12      the report of a month, compared with another one
import { readFileSync } from "node:fs";
import { byCity, check, inMonth, movement, neverSold, sumOf, topProducts } from "./report.mjs";

const [file = "shop.json", month = "2027-01", before = "2026-12"] = process.argv.slice(2);
const data = JSON.parse(readFileSync(file, "utf8"));
const sar = halalas => (halalas / 100).toFixed(2).padStart(9);
const names = list => list.join(", ") || "nobody";

const { good, problems } = check(data);
const now = inMonth(good, month);
const cities = byCity(now);
const products = topProducts(now, data.products, 3);
const total = sumOf(cities, row => row.sales);

console.log(\`\${month}: \${data.orders.length} orders in the file -> \${good.length} good -> \${now.length} in the month\`);
console.log("City  orders  bags    sales     fees  average");
for (const r of cities) console.log(r.city.padEnd(6) + String(r.orders).padStart(6) + String(r.bags).padStart(6) + sar(r.sales) + sar(r.fees) + sar(r.average));
console.log("Products");
for (const r of products) console.log(\`  \${r.name.padEnd(12)} \${String(r.bags).padStart(4)} \${sar(r.sales)} \${String(Math.round(r.sales / total * 100)).padStart(3)}%\`);
console.log("Never sold:", neverSold(now, data.products).join(", ") || "none");
const { left, fresh, stayed } = movement(inMonth(good, before), now, data.customers);
console.log(\`Left: \${names(left)} | new: \${names(fresh)} | stayed: \${names(stayed)}\`);
console.log("To look at:");
for (const p of problems) console.log(\`  #\${p.id} \${p.why}\`);
console.log(sumOf(products, row => row.sales) === total ? \`Checked: the cities and the products both give \${sar(total).trim()}\` : "WRONG: the cities and the products do not agree");`,
  pitfalls: [
    B('**الرسوم أعلى من الحقيقة.** تُجمع من السطور، لا من الطلبات. اجمعها من `list` مباشرة.', '**The fees are above the truth.** They are added from the lines, and not from the orders. Add them from `list` directly.'),
    B('**‏`came 2 times` ظهرت والمجموع ما زال عالياً.** سجّلت المشكلة ونسيت أن تحذف الأول. مر على `latest.values()`.', '**`came 2 times` shows, and the sum is still too high.** You noted the problem, and forgot to remove the first one. Go over `latest.values()`.'),
    B('**‏`Map.groupBy is not a function`.** نسخة Node أقدم من 21. افحص بـ`node --version`.', '**`Map.groupBy is not a function`.** Your Node is older than 21. Look with `node --version`.'),
    B('**‏`others (0)` في الآخر.** ‏`slice(n)` أعطت قائمة فارغة وأضفت السطر على أي حال. اسأل عن `rest.length`.', '**`others (0)` at the end.** `slice(n)` gave an empty list, and you added the line anyway. Ask about `rest.length`.'),
    B('**الفاحص يقف طويلاً ثم يقول `ms`.** بحث داخل حلقة. أكثر الأماكن احتمالاً: `customers.find` في `check`.', '**The checker stands still, and then says `ms`.** There is a search in a loop. The most likely place is a `customers.find` in `check`.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [4, 7, 10];\nconsole.log(a.map(n => n > 5).filter(Boolean).length);\n```', 'What does this code print?\n\n```js\nconst a = [4, 7, 10];\nconsole.log(a.map(n => n > 5).filter(Boolean).length);\n```'), ['2'], B('‏`map` أعطت لا ونعم ونعم، وبقي اثنان من نعم.', '`map` gave no, yes, yes, and the two yes stayed.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [1, 2, 3];\nconst b = a.forEach(n => n * 2);\nconsole.log(b, a.length);\n```', 'What does this code print?\n\n```js\nconst a = [1, 2, 3];\nconst b = a.forEach(n => n * 2);\nconsole.log(b, a.length);\n```'), ['undefined 3'], B('‏`forEach` لا تعيد شيئاً، والأصل لم يتغير.', '`forEach` gives nothing back, and the original did not change.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = ["7", "8"].map(Number);\nconsole.log(a[0] + a[1], typeof a[0]);\n```', 'What does this code print?\n\n```js\nconst a = ["7", "8"].map(Number);\nconsole.log(a[0] + a[1], typeof a[0]);\n```'), ['15 number'], B('‏`Number` تأخذ مدخلاً واحداً، فتُعار باسمها بأمان.', '`Number` takes one input, so it is safe to lend it by its name.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [3, 9, 4];\nconsole.log(a.findIndex(n => n > 3), a.find(n => n > 10));\n```', 'What does this code print?\n\n```js\nconst a = [3, 9, 4];\nconsole.log(a.findIndex(n => n > 3), a.find(n => n > 10));\n```'), ['1 undefined'], B('التسعة في المكان 1، ولا يوجد ما هو فوق العشرة.', 'The nine is in place 1, and there is none above ten.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [5, 3, 8];\nconsole.log(a.reduce((m, n) => n < m ? n : m));\n```', 'What does this code print?\n\n```js\nconst a = [5, 3, 8];\nconsole.log(a.reduce((m, n) => n < m ? n : m));\n```'), ['3'], B('بلا بداية مكتوبة تبدأ من 5، ثم تفوز 3 وتبقى.', 'Without a start it begins with 5, and then 3 wins and stays.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst r = ["a", "b"].reduce((all, k, i) => {\n  all[k] = i;\n  return all;\n}, {});\nconsole.log(Object.keys(r).length, r.b);\n```', 'What does this code print?\n\n```js\nconst r = ["a", "b"].reduce((all, k, i) => {\n  all[k] = i;\n  return all;\n}, {});\nconsole.log(Object.keys(r).length, r.b);\n```'), ['2 1'], B('مفتاحان، وقيمة كل منهما مكانه في القائمة.', 'There are two keys, and the value of each is its place in the list.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst m = new Map();\nm.set("x", 1).set("x", 2).set("y", 3);\nconsole.log([...m.values()].join("+"), m.size);\n```', 'What does this code print?\n\n```js\nconst m = new Map();\nm.set("x", 1).set("x", 2).set("y", 3);\nconsole.log([...m.values()].join("+"), m.size);\n```'), ['2+3 2'], B('القيمة الثانية للمفتاح `x` كُتبت فوق الأولى.', 'The second value of `x` was written over the first.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst m = new Map([["a", 0]]);\nconsole.log(m.get("a") || "none", m.has("a"));\n```', 'What does this code print?\n\n```js\nconst m = new Map([["a", 0]]);\nconsole.log(m.get("a") || "none", m.has("a"));\n```'), ['none true'], B('الصفر «لا» عند `||`، والمفتاح موجود مع ذلك.', 'Zero is a no for `||`, and the key is there all the same.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst s = new Set("coffee");\nconsole.log(s.size, [...s].join(""));\n```', 'What does this code print?\n\n```js\nconst s = new Set("coffee");\nconsole.log(s.size, [...s].join(""));\n```'), ['4 cofe'], B('النص حروف، وكل حرف منها يدخل الكيس مرة واحدة.', 'A text is made of letters, and each of them gets in only once.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = new Set([1, 2, 3]);\nconst b = new Set([3, 4]);\nconsole.log(a.union(b).size, [...b.difference(a)].join());\n```', 'What does this code print?\n\n```js\nconst a = new Set([1, 2, 3]);\nconst b = new Set([3, 4]);\nconsole.log(a.union(b).size, [...b.difference(a)].join());\n```'), ['4 4'], B('أربعة أرقام في الاثنتين معاً، و4 وحدها ليست في `a`.', 'There are four numbers in both together, and only 4 is not in `a`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst b = Object.groupBy([1, 2, 3, 4, 5], n => n > 3 ? "big" : "small");\nconsole.log(b.small.length, b.big.join(""), b.huge);\n```', 'What does this code print?\n\n```js\nconst b = Object.groupBy([1, 2, 3, 4, 5], n => n > 3 ? "big" : "small");\nconsole.log(b.small.length, b.big.join(""), b.huge);\n```'), ['3 45 undefined'], B('هما صندوقان، والاسم الذي لم يأتِ لا يولد له صندوق.', 'There are two boxes, and no box is born for a name that never came.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [[1, 2], [3]].flatMap(x => x.map(n => n * 2));\nconsole.log(a.join("-"));\n```', 'What does this code print?\n\n```js\nconst a = [[1, 2], [3]].flatMap(x => x.map(n => n * 2));\nconsole.log(a.join("-"));\n```'), ['2-4-6'], B('ضوعف كل رقم داخل قائمته، ثم فُتحت القائمتان.', 'Each number was doubled inside its list, and then the two lists were opened.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [2, 1];\nconst b = a.toSorted();\na.reverse();\nconsole.log(a.join(""), b.join(""));\n```', 'What does this code print?\n\n```js\nconst a = [2, 1];\nconst b = a.toSorted();\na.reverse();\nconsole.log(a.join(""), b.join(""));\n```'), ['12 12'], B('‏`reverse` قلبت الأصل في مكانه، و`b` نسخة مرتبة.', '`reverse` turned the original round in its place, and `b` is a sorted copy.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = [{ n: 1 }, { n: 2 }];\nconst c = o.map(x => ({ ...x, n: x.n * 10 }));\nconst d = o.filter(x => x.n > 1);\nd[0].n = 99;\nconsole.log(c[1].n, o[1].n);\n```', 'What does this code print?\n\n```js\nconst o = [{ n: 1 }, { n: 2 }];\nconst c = o.map(x => ({ ...x, n: x.n * 10 }));\nconst d = o.filter(x => x.n > 1);\nd[0].n = 99;\nconsole.log(c[1].n, o[1].n);\n```'), ['20 99'], B('‏`map` صنعت نسخاً، و`filter` أبقت السجل الأصلي نفسه.', '`map` made copies, and `filter` kept the very same record of the original.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet asked = 0;\n[5, 6, 7].some(n => { asked += 1; return n === 6; });\nconsole.log(asked);\n```', 'What does this code print?\n\n```js\nlet asked = 0;\n[5, 6, 7].some(n => { asked += 1; return n === 6; });\nconsole.log(asked);\n```'), ['2'], B('توقفت `some` عند أول نعم، وكانت الثانية.', '`some` stopped at the first yes, which was the second one.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst rows = [{ c: "R", n: 2 }, { c: "J", n: 5 }, { c: "R", n: 4 }];\nconst r = [...Map.groupBy(rows, x => x.c)]\n  .map(([c, l]) => c + l.reduce((s, x) => s + x.n, 0));\nconsole.log(r.join(" "));\n```', 'What does this code print?\n\n```js\nconst rows = [{ c: "R", n: 2 }, { c: "J", n: 5 }, { c: "R", n: 4 }];\nconst r = [...Map.groupBy(rows, x => x.c)]\n  .map(([c, l]) => c + l.reduce((s, x) => s + x.n, 0));\nconsole.log(r.join(" "));\n```'), ['R6 J5'], B('يخرج صندوقان بترتيب الظهور، مع مجموع كل منهما.', 'There are two boxes in the order in which they came, with the sum of each.'), {}),
    Q(B('تريد أسماء العملاء الذين لم يدفعوا. ما الترتيب؟', 'You want the names of customers who did not pay. Which order?'), [
      B('‏`filter` ثم `map`', '`filter`, then `map`'),
      B('‏`map` ثم `filter`', '`map`, then `filter`'),
      B('‏`reduce` ثم `map`', '`reduce`, then `map`'),
      B('‏`find` ثم `map`', '`find`, then `map`')
    ], B('بعد التحويل إلى أسماء لا تبقى خانة `paid` لتسأل عنها.', 'After you have made them into names there is no `paid` left to ask about.')),
    Q(B('أي سؤال جوابه `every`؟', 'Which question is one for `every`?'), [
      B('هل كل الأصناف جاهزة؟', 'are all the items ready?'),
      B('هل يوجد صنف ناقص؟', 'is an item missing?'),
      B('أين الصنف الناقص؟', 'where is the missing item?'),
      B('كم صنفاً ناقصاً؟', 'how many items are missing?')
    ], B('وللبقية بالترتيب: `some` و`find` وطول `filter`.', 'And the others are `some`, `find`, and the length of a `filter`.')),
    Q(B('‏`reduce` تعطي `NaN` مع أن كل المبالغ أرقام. ما الذي تفحصه أولاً؟', 'A `reduce` gives `NaN`, and all the amounts are numbers. What do you look at first?'), [
      B('هل في كل طريق `return`؟', 'does each way through it have a `return`?'),
      B('هل القائمة مرتبة؟', 'is the list in order?'),
      B('هل الأسماء مكررة؟', 'are names repeated?'),
      B('هل السهم أقصر من سطر؟', 'is the arrow longer than one single line?')
    ], B('بلا `return` يصير الدلو `undefined`، وجمعه مع رقم `NaN`.', 'Without a `return` the bucket is `undefined`, and adding a number to that is `NaN`.')),
    Q(B('أكبر مبلغ في يوم بلا طلبات. ما أصدق جواب؟', 'The largest amount on a day without orders. Which answer is the most honest?'), [
      '`null`',
      '`0`',
      '`-1`',
      '`"0"`'
    ], B('الصفر مبلغ، و`null` تقول إنه لا يوجد طلب أصلاً.', 'Zero is an amount, and `null` says that there is no order at all.')),
    Q(B('قائمة من 50 عنصراً تسأل فيها مرة واحدة. ماذا تستعمل؟', 'You ask once in a list of 50 elements. What do you use?'), [
      '`find`',
      '`new Map(…)`',
      '`new Set(…)`',
      '`reduce`'
    ], B('الدفتر يفيد حين تتكرر الأسئلة. لسؤال واحد هو عمل زائد.', 'The book helps when questions repeat. For a single one it is too much work.')),
    Q(B('كل `get` تعيد `undefined`، والأرقام تبدو صحيحة في القائمتين. ما السبب غالباً؟', 'Each `get` gives `undefined`, and the numbers look right in both lists. What is the likely reason?'), [
      B('نص في واحدة ورقم في الأخرى', 'text in one, number in the other'),
      B('‏`Map` امتلأت بالمفاتيح', 'the `Map` is full of keys'),
      B('القائمتان غير مرتبتين', 'the two lists are not in order'),
      B('نسيت `new` قبل `Map`', 'you forgot the `new` before `Map`')
    ], B('‏`"7"` و`7` مفتاحان مختلفان. وحّد النوع في المكانين.', '`"7"` and `7` are two different keys. Make them the same kind in both places.')),
    Q(B('‏`byId.size` أقل من `customers.length`. ماذا يعني؟', '`byId.size` is less than `customers.length`. What does it mean?'), [
      B('رقم عميل مكرر', 'a number is there twice'),
      B('عميل بلا اسم', 'a customer has no name'),
      B('عميل بلا طلبات', 'a customer has no orders'),
      B('القائمة فارغة', 'the list is empty')
    ], B('كل مفتاح صفحة واحدة، فالمكرر كتب فوق الذي قبله.', 'Each key is one page, so the repeated one was written over the one before.')),
    Q(B('أي سطر يعطي المدن بلا تكرار، قائمة؟', 'Which line gives the cities with nothing repeated, as a list?'), [
      '`[...new Set(list.map(o => o.city))]`',
      '`new Set(list.map(o => o.city))`',
      '`list.map(o => new Set(o.city))`',
      '`new Set(list).map(o => o.city)`'
    ], B('الثاني `Set` لا قائمة، والأخير يقف لأن `Set` بلا `map`.', 'The second is a `Set` and not a list, and the last stops, as a `Set` has no `map`.')),
    Q(B('حذفت 14 طلباً مكرراً بـ`Map`. ماذا تكتب في التقرير؟', 'You removed 14 repeated orders with a `Map`. What do you write in the report?'), [
      B('أن 14 حُذفت، وأرقامها', 'that 14 were removed, and which'),
      B('لا شيء، فقد أُصلحت', 'nothing, it is repaired'),
      B('المجموع قبل الحذف فقط', 'only the sum from before it'),
      B('«البيانات نظيفة»', '“the data is clean”')
    ], B('المكرر قد يكون دفعاً مرتين. من يقرأ يجب أن يعرف.', 'A repeated order may be a payment made twice. Whoever reads has to know.')),
    Q(B('في كل سطر صنف ومعه مدينة طلبه ورسومه. أي رقم آمن أن تجمعه من السطور؟', 'Each line is an item, with the city and fee of its order. Which number is safe to add from the lines?'), [
      B('الأكياس', 'the bags'),
      B('الرسوم', 'the fees'),
      B('عدد الطلبات', 'the number of orders'),
      B('مبلغ الطلب كله', 'the total of the whole order')
    ], B('الأكياس رقم عن الصنف. والبقية أرقام عن الطلب فتتكرر.', 'The bags are a number about the item. The others are about the order, and repeat.')),
    Q(B('متوسط فرع 100 ومتوسط الآخر 200. ما متوسط المتجر؟', 'The average of one branch is 100, and of the other 200. What is that of the shop?'), [
      B('لا يُعرف بلا عدد الطلبات', 'not known without the counts'),
      B('150، وهو الوسط بينهما', '150, half way between them'),
      B('200، وهو الأعلى', '200, the higher one'),
      B('300، وهو المجموع', '300, the sum of both')
    ], B('الفرع الذي طلباته أكثر يشد المتوسط نحوه.', 'The branch that has more orders pulls the average towards itself.')),
    Q(B('فرع مغلق يجب أن يظهر في التقرير بصفر. من أين تبدأ؟', 'A closed branch has to show in the report with a zero. Where do you begin?'), [
      B('قائمة الفروع', 'the list of branches'),
      B('صناديق المبيعات', 'the boxes of all the sales'),
      B('أكبر فرع', 'the largest branch'),
      B('قائمة الطلبات', 'the list of orders')
    ], B('الصندوق يولد مع أول بيع. والقائمة تعرف الجميع.', 'A box is born with the first sale. The list knows all of them.')),
    Q(B('أضفت تقريراً فانقلب ترتيب صفحة أخرى. ماذا تكتب مكان `orders.sort(f)`؟', 'You added a report, and the order of another page turned round. What do you write in place of `orders.sort(f)`?'), [
      '`orders.toSorted(f)`',
      '`const o = orders.sort(f)`',
      '`orders.sort(f).slice()`',
      '`(orders).sort(f)`'
    ], B('البقية ترتّب الأصل أولاً، ولو نسخت بعد ذلك.', 'The others sort the original first, even if they copy it afterwards.')),
    Q(B('السلسلة أعطت قائمة فارغة. ما أول ما تفعله؟', 'The chain gave an empty list. What do you do first?'), [
      B('تقطعها وتطبع عدد كل خطوة', 'cut it, and print the count of each step'),
      B('تعيد كتابتها بـ`reduce` واحدة', 'write it again as one `reduce`'),
      B('تضيف `?.` قبل كل نقطة', 'put a `?.` in place of each of its dots'),
      B('تجرّب ملفاً أكبر', 'try a larger file')
    ], B('العدد الذي يصير صفراً يدلك على الخطوة المكسورة.', 'The count that becomes zero shows you the broken step.')),
    Q(B('برنامج يعمل على 100 طلب في لحظة، وعلى 50,000 لا ينتهي. ما المشتبه به؟', 'A program takes a moment for 100 orders, and does not end for 50,000. What do you suspect?'), [
      B('بحث داخل حلقة', 'a search in a loop'),
      B('كثرة الأسماء', 'too many names'),
      B('‏`const` بدل `let`', 'a `const` in place of a `let`'),
      B('التعليقات الطويلة', 'long comments')
    ], B('كل طلب يمر على القائمة كلها، فينفجر العدد مع الحجم.', 'Each order goes over the whole list, so the count explodes with the size.')),
    Q(B('‏`JSON.stringify(new Map([["HB", 12]]))` ماذا تعطي؟', 'What does `JSON.stringify(new Map([["HB", 12]]))` give?'), [
      '`{}`',
      '`{"HB":12}`',
      '`[["HB",12]]`',
      '`null`'
    ], B('يضيع كل شيء بلا خطأ. حوّلها بـ`Object.fromEntries` أولاً.', 'All is lost without an error. Change it with `Object.fromEntries` first.')),
    Q(B('طلب عند شركة التوصيل بالرقم `77` وليس عندنا. ماذا تفعل به؟', 'The courier has an order with the number `77`, and we do not. What do you do with it?'), [
      B('تعرضه ليراجعه إنسان', 'show it, for a person to look at'),
      B('تحذفه، فليس لنا', 'remove it, as it is not one of ours'),
      B('تصلحه إلى `7`', 'repair it to `7`'),
      B('توقف البرنامج', 'stop the program')
    ], B('قد يكون رقماً خاطئاً لطلب حقيقي. البرنامج يعرض ولا يخمّن.', 'It may be a wrong number for a real order. A program shows, and does not guess.')),
    O(B('تكتب `byCity` من طلبات فيها أصناف. رتّب:', 'You write `byCity` from orders with items. Put it in order.'), [
      B('ضع الطلبات في صناديق بالمدينة', 'put the orders into boxes by city'),
      B('عد الطلبات واجمع رسومها', 'count the orders, and add their fees'),
      B('افتح الأصناف واجمع أكياسها', 'open the items, and add their bags'),
      B('رتّب السطور بالمبيعات', 'sort the lines by sales'),
      B('قارن المجموع بمجموع الأصناف', 'compare the total with that of the products')
    ], B('أرقام الطلب قبل فتح الأصناف، وأرقام الصنف بعده.', 'The numbers of the order come before the items are opened, and those of the item after.')),
    O(B('برنامج بطيء فيه `customers.find` داخل الحلقة. رتّب الإصلاح:', 'A slow program has a `customers.find` in its loop. Put the repair in order.'), [
      B('احفظ الجواب الحالي لملف صغير', 'save the answer of now for a small file'),
      B('قس الوقت على ملف كبير', 'measure the time for a large file'),
      B('ابنِ `Map` قبل الحلقة', 'build a `Map` before the loop'),
      B('ضع `get` مكان `find`', 'put a `get` in place of the `find`'),
      B('قارن الجواب ثم الوقت', 'compare the answer, and then the time')
    ], B('السرعة لا تفيد إذا تغيّر الجواب، فاحفظه قبل أن تلمس شيئاً.', 'Speed is no use when the answer changes, so save it before you touch anything.')),
    O(B('‏`[3, 1, 2].filter(n => n > 1).map(n => n * 2).reduce((s, n) => s + n, 0)`. رتّب ما يظهر:', '`[3, 1, 2].filter(n => n > 1).map(n => n * 2).reduce((s, n) => s + n, 0)`. Put what appears in order.'), [
      '`[3, 1, 2]`',
      '`[3, 2]`',
      '`[6, 4]`',
      '`10`'
    ], B('كل خطوة تنتهي كلها قبل أن تبدأ التي بعدها.', 'Each step ends completely before the next one begins.')),
    Q(B('تقرير الشهر يأخذ الطلبات الملغاة في المبيعات. أين الإصلاح؟', 'The report of the month has cancelled orders in its sales. Where do you repair it?'), [
      B('في خطوة الفحص', 'in the step that checks'),
      B('في كل دالة تجمع', 'in each function that adds'),
      B('في سطر الطباعة', 'in the line that prints'),
      B('في الملف نفسه، باليد', 'in the file itself, by hand')
    ], B('قرار واحد في مكان واحد، فتستفيد منه كل الدوال التي بعده.', 'One decision in one place, and all the functions that come after it gain from it.')),
    T(B('اكتب الأداة التي تعطي قائمة جديدة مرتبة وتترك الأصل: `orders.____(f)`. الاسم فقط.', 'Write the method that gives a new sorted list and leaves the original: `orders.____(f)`. Only its name.'), ['toSorted', 'toSorted()', '.toSorted', 'orders.toSorted(f)'], B('‏`sort` تغيّر في المكان، والتي تبدأ بـ`to` تعطي جديدة.', '`sort` changes in place, and the one that begins with `to` gives a new one.'), {}),
    T(B('عندك `Map` اسمها `stock`. اكتب السؤال: هل فيها المفتاح `"HB"`؟', 'You have a `Map` with the name `stock`. Write the question: is the key `"HB"` in it?'), ['stock.has("HB")', 'stock.has(\'HB\')', 'stock.has("HB");', 'stock.has(\'HB\');'], B('‏`has` تسأل عن المفتاح، فلا يخدعها الصفر.', '`has` asks about the key, so a zero does not fool it.'), {}),
    T(B('اكتب `reduce` تجمع قائمة أرقام اسمها `a`، وتعمل مع قائمة فارغة.', 'Write a `reduce` that adds a list of numbers with the name `a`, and works for an empty one.'), ['a.reduce((s, n) => s + n, 0)', 'a.reduce((sum, n) => sum + n, 0)', 'a.reduce((a, b) => a + b, 0)', 'a.reduce((x, y) => x + y, 0)', 'a.reduce((s, n) => s + n, 0);', 'a.reduce((sum, n) => sum + n, 0);', 'a.reduce((a, b) => a + b, 0);', 'a.reduce((s,n)=>s+n,0)'], B('الصفر في الآخر هو البداية، وهو جواب القائمة الفارغة.', 'The zero at the end is the answer for an empty list.'), {})
  ]
};
