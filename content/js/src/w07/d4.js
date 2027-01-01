// JavaScript week 7, day 4 — grouping: groupBy and what comes out, one line for each group, the grain of a list, the sum that counts the delivery twice, averages that lie, the top few and the share of each.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('جمّع ولا تعد مرتين', 'Group, and do not count twice'),
  goal: B('تجيب عن كل سؤال فيه «لكل»: صناديق، ثم سطر لكل صندوق، ثم ترتيب ونسبة. وتعرف الأخطاء التي تعطي رقماً معقولاً وخاطئاً.',
        'Answer each question with “for each” in it: boxes, then a line for each box, then the order and the share. And know the mistakes that give a number which is reasonable, and wrong.'),
  learn: [
    L(B('ضع كل طلب في صندوقه', 'Put each order into its box'),
      B('هدى تسأل دائماً بكلمة «لكل»: المبيعات **لكل** مدينة، والطلبات **لكل** موظف، والأكياس **لكل** يوم.\n\nكلمة «لكل» تعني تجميعاً. والتجميع خطوتان، لا واحدة:\n\n1. ضع كل طلب في صندوق عليه اسم.\n2. احسب شيئاً من كل صندوق.\n\nالخطوة الأولى جاهزة في اللغة:\n\n```js\nconst boxes = Map.groupBy(orders, order => order.city);\n```\n\nتعطيها القائمة، ودالة تقول اسم الصندوق. ويخرج `Map`: المفتاح مدينة، والقيمة **قائمة طلباتها**.\n\nولها أخت: `Object.groupBy` تعطي سجلاً بدل `Map`. استعملها حين تكون الأسماء قليلة وتعرفها، مثل `paid` و`open`.\n\nاسم الصندوق تقرره أنت، ولا يلزم أن يكون خانة:\n\n- الشهر: `o => o.day.slice(0, 7)`\n- الحجم: `o => o.total >= 200 ? "large" : "small"`\n\n**وما لا صندوق له؟** طلب بلا مدينة يذهب إلى صندوق اسمه `undefined`. لا يضيع، وهذا جيد: تراه. أعطه اسماً: `o.city || "(no city)"`.\n\nهذه الدوال من 2024 أيضاً. في برنامج قديم تكتبها بـ`reduce`، وستكتبها في التمارين مرة واحدة حتى تعرف ما في داخلها.',
        'Huda always asks with the words “for each”: the sales **for each** city, the orders **for each** of the staff, the bags **for each** day.\n\n“For each” means grouping. And grouping is two steps, not one:\n\n1. Put each order into a box with a name on it.\n2. Work something out from each box.\n\nThe first step is ready in the language:\n\n```js\nconst boxes = Map.groupBy(orders, order => order.city);\n```\n\nYou give it the list, and a function that says the name of the box. Out comes a `Map`: the key is a city, and the value **the list of its orders**.\n\nIt has a sister: `Object.groupBy` gives a record in place of a `Map`. Use it when the names are few and you know them, like `paid` and `open`.\n\nYou decide the name of the box, and it does not have to be a field:\n\n- the month: `o => o.day.slice(0, 7)`\n- the size: `o => o.total >= 200 ? "large" : "small"`\n\n**And what has no box?** An order without a city goes into a box with the name `undefined`. It is not lost, and that is good: you see it. Give it a name: `o.city || "(no city)"`.\n\nThese functions are from 2024 too. In an old program you write them with `reduce`, and in the drills you will write one once, to know what is inside.'),
      `const orders = [
  { id: 7, city: "RYD", day: "2026-12-30", total: 185, paid: true },
  { id: 8, city: "JED", day: "2026-12-31", total: 92, paid: false },
  { id: 9, city: "RYD", day: "2027-01-02", total: 240, paid: true },
  { id: 10, city: "", day: "2027-01-02", total: 60, paid: true },
];
const boxes = Map.groupBy(orders, o => o.city || "(no city)");
for (const [city, list] of boxes) console.log(city.padEnd(10), list.length, list.map(o => o.id));

const { true: paid = [], false: open = [] } = Object.groupBy(orders, o => o.paid);
console.log("paid", paid.length, "open", open.length);

console.log([...Map.groupBy(orders, o => o.day.slice(0, 7)).keys()]);
console.log(Object.keys(Object.groupBy(orders, o => o.total >= 200 ? "large" : "small")));
console.log(Map.groupBy([], o => o.city).size, orders.length);`,
      B('صندوق لا يوجد فيه أحد **لا يولد**. إذا لم يبع فرع المطار شيئاً فلن تراه في التقرير أصلاً، وهو أهم سطر فيه! ابدأ من قائمة الفروع، واسأل عن صندوق كل واحد: `boxes.get(branch) ?? []`.', 'A box with nobody in it **is not born**. When the airport branch sold nothing you will not see it in the report at all, and it is the most important line of it! Begin with the list of branches, and ask for the box of each: `boxes.get(branch) ?? []`.'), { run: 'js' }),
    L(B('سطر لكل صندوق', 'One line for each box'),
      B('الخطوة الثانية `map` على الصناديق. كل صندوق قائمة، فكل ما تعلمته هذا الأسبوع يعمل عليه.\n\n```js\nconst rows = [...boxes].map(([city, list]) => ({\n  city,\n  orders: list.length,\n  sales: sumOf(list, o => o.total),\n}));\n```\n\nدخلت صناديق، وخرجت **قائمة سجلات مرة أخرى**. وهذا أجمل ما فيها: القائمة الجديدة تُرتّب وتُصفّى وتُعرض كأي قائمة. ترتيب بالمبيعات، وأول ثلاثة، ثم `console.table`.\n\nهذا الشكل هو أغلب تقارير العالم:\n\n**قائمة ← صناديق ← سطر لكل صندوق ← ترتيب ← عرض**\n\nمن استعمل جدولاً محورياً في Excel فقد فعل هذا بالضبط. ومن سيتعلم SQL سيجده باسم `GROUP BY`.\n\nولا تنسَ فحصاً واحداً في الآخر: **مجموع السطور يساوي مجموع القائمة الأولى.** سطر واحد من الكود، ويكشف أكثر أخطاء التجميع.',
        'The second step is a `map` over the boxes. Each box is a list, so all that you learned this week works on it.\n\n```js\nconst rows = [...boxes].map(([city, list]) => ({\n  city,\n  orders: list.length,\n  sales: sumOf(list, o => o.total),\n}));\n```\n\nBoxes went in, and **a list of records came out again**. That is the best of it: the new list can be sorted, filtered and shown like any other. Sort by sales, take the first three, and then `console.table`.\n\nThis form is most of the reports in the world:\n\n**a list → boxes → a line for each box → sort → show**\n\nWhoever has used a pivot table in Excel has done exactly this. And whoever learns SQL will find it by the name `GROUP BY`.\n\nAnd do not forget one check at the end: **the sum of the lines is the sum of the first list.** It is one line of code, and it finds most mistakes of grouping.'),
      `const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);
const branches = ["Olaya", "Malqa", "Airport"];
const sales = [
  { branch: "Olaya", day: "Sat", total: 980 },
  { branch: "Malqa", day: "Sat", total: 310 },
  { branch: "Olaya", day: "Sun", total: 760 },
  { branch: "Malqa", day: "Sun", total: 420 },
];
const boxes = Map.groupBy(sales, s => s.branch);
const rows = branches
  .map(branch => {
    const list = boxes.get(branch) ?? [];
    return { branch, days: list.length, sales: sumOf(list, s => s.total) };
  })
  .toSorted((a, b) => b.sales - a.sales);
console.table(rows);

const all = sumOf(sales, s => s.total);
console.log(sumOf(rows, r => r.sales) === all ? "checked: the lines give " + all : "WRONG: the lines do not give the total");`,
      B('ماذا لو بدأت من قائمة الفروع، وفي الملف فرع اسمه «olaya» بحرف صغير؟ لن يدخل أي سطر، ولن يشتكي أحد. الفحص الأخير وحده يكشفه، لأن مجموع السطور سيكون أقل.', 'What if you begin with the list of branches, and the file has one called “olaya” with a small letter? It gets into no line, and nobody complains. Only the last check finds it, as the sum of the lines will be less.'), { run: 'js' }),
    L(B('ما معنى السطر الواحد؟', 'What does one line mean?'),
      B('قبل أن تجمع، اسأل سؤالاً واحداً: **السطر الواحد في هذه القائمة، ماذا يمثّل؟**\n\nعندك قائمتان عن الأشياء نفسها:\n\n| القائمة | السطر الواحد |\n|---|---|\n| `orders` | طلب، وفيه رسوم التوصيل |\n| `lines` | صنف داخل طلب |\n\nالمبرمجون يسمون هذا «حبة» الجدول: أصغر شيء يقوله سطر.\n\nوالآن فخ يقع فيه حتى المحترفون. تريد تقريراً فيه الأصناف والمدينة، فتضيف إلى كل صنف معلومات طلبه: المدينة، والرسوم. ثم تجمع الرسوم.\n\nالطلب الأول فيه ثلاثة أصناف، فصارت رسومه ثلاثة أسطر. **فجمعتها ثلاث مرات!** الحقيقة 55 ريالاً، والتقرير يقول 105. لا خطأ أحمر، ولا `NaN`، ورقم يبدو معقولاً.\n\n**القاعدة: اجمع كل رقم في قائمته هو.**\n\n- رسوم التوصيل رقم عن الطلب: اجمعها من `orders`.\n- الأكياس رقم عن الصنف: اجمعها من `lines`.\n\nوإذا أردتهما في تقرير واحد، فاجمع كل قائمة وحدها **لكل مدينة**، ثم ضع النتيجتين جنباً إلى جنب. لا تدمج قبل أن تجمع.',
        'Before you add, ask one question: **what does one line in this list stand for?**\n\nYou have two lists about the same things:\n\n| The list | One line |\n|---|---|\n| `orders` | an order, with its delivery fee |\n| `lines` | an item in an order |\n\nProgrammers call it the “grain” of a table: the smallest thing that a line says.\n\nNow a trap into which even professionals fall. You want a report with the items and the city, so you add to each item the facts of its order: the city and the fee. And then you add up the fees.\n\nThe first order has three items, so its fee is in three lines. **You added it three times!** The truth is 55 SAR, and the report says 105. There is no red error, no `NaN`, and the number looks reasonable.\n\n**The rule: add each number in its own list.**\n\n- The delivery fee is a number about the order: add it from `orders`.\n- The bags are a number about the item: add them from `lines`.\n\nWhen you want both in one report, add up each list alone **for each city**, and then put the two results next to each other. Do not join before you add.'),
      `const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);
const orders = [{ id: 1, city: "RYD", fee: 25 }, { id: 2, city: "JED", fee: 30 }];
const lines = [
  { order: 1, sku: "HB", bags: 2 }, { order: 1, sku: "GIFT", bags: 1 }, { order: 1, sku: "CUP", bags: 4 },
  { order: 2, sku: "HB", bags: 1 },
];
const byId = new Map(orders.map(o => [o.id, o]));

const joined = lines.map(line => ({ ...line, city: byId.get(line.order).city, fee: byId.get(line.order).fee }));
console.log("fees from the joined lines:", sumOf(joined, x => x.fee));
console.log("fees from the orders:      ", sumOf(orders, x => x.fee));
console.log("bags from the joined lines:", sumOf(joined, x => x.bags));

const feeBoxes = Map.groupBy(orders, o => o.city);
const bagBoxes = Map.groupBy(joined, x => x.city);
console.table([...feeBoxes.keys()].map(city => ({
  city,
  orders: feeBoxes.get(city).length,
  fees: sumOf(feeBoxes.get(city), o => o.fee),
  bags: sumOf(bagBoxes.get(city) ?? [], x => x.bags),
})));`,
      B('«أحذف المكرر من الرسوم» ليس حلاً: `new Set([25, 25, 25, 30])` تعطي 55 هنا، بالصدفة! وعندما يكون لطلبين مختلفين رسوم 25 تضيع واحدة. المكرر يُعرف برقم الطلب، لا بقيمة الرسوم.', '“I remove the repeated fees” is no answer: `new Set([25, 25, 25, 30])` gives 55 here, by chance! When two different orders both have a fee of 25, one is lost. What is repeated is known by the number of the order, and not by the value of the fee.'), { run: 'js' }),
    L(B('متوسط المتوسطات', 'The average of averages'),
      B('متوسط الطلب في العليا 100، وفي المطار 200. فما متوسط الطلب في المتجر؟\n\n«150» جواب سريع، وغالباً خاطئ. ماذا لو كان في العليا 90 طلباً، وفي المطار 10؟\n\n‏`(90 × 100 + 10 × 200) / 100 = 110`\n\nمتوسط المتوسطات يعطي فرعاً صغيراً صوتاً يساوي صوت الفرع الكبير.\n\n**القاعدة: لا تحتفظ بالمتوسط. احتفظ بالمجموع والعدد**، واقسم في آخر لحظة.\n\n- المجاميع تُجمع: مجموع يومين هو مجموع مجموعيهما.\n- الأعداد تُجمع أيضاً.\n- المتوسطات والنسب **لا تُجمع** أبداً.\n\nوالعملاء المختلفون لا يُجمعون أيضاً! خمسون عميلاً يوم السبت وأربعون يوم الأحد ليسوا تسعين، فمنهم من جاء في اليومين. عدّهم من القائمة الأصلية بـ`Set`.\n\nفإذا أعطاك أحد جدولاً فيه متوسط كل فرع وحده وسألك عن المتوسط الكلي، فالجواب الأمين: «أحتاج إلى عدد الطلبات أيضاً».',
        'The average order in Olaya is 100, and at the airport 200. So what is the average order of the shop?\n\n“150” is a quick answer, and mostly a wrong one. What if Olaya has 90 orders, and the airport 10?\n\n`(90 × 100 + 10 × 200) / 100 = 110`\n\nThe average of averages gives a small branch a voice as loud as that of a large one.\n\n**The rule: do not keep the average. Keep the sum and the count**, and divide at the last moment.\n\n- Sums can be added: the sum of two days is the sum of their sums.\n- Counts can be added too.\n- Averages and percentages can **never** be added.\n\nAnd neither can different customers! Fifty customers on Saturday and forty on Sunday are not ninety, as some came on both days. Count them from the original list, with a `Set`.\n\nSo when somebody gives you a table with only the average of each branch and asks for the average of all, the honest answer is: “I need the number of orders too”.'),
      `const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);
const visits = [
  { day: "Sat", customer: "C1", total: 100 }, { day: "Sat", customer: "C2", total: 100 },
  { day: "Sat", customer: "C3", total: 100 }, { day: "Sun", customer: "C1", total: 300 },
];
const days = [...Map.groupBy(visits, v => v.day)].map(([day, list]) => ({
  day,
  count: list.length,
  sum: sumOf(list, v => v.total),
  customers: new Set(list.map(v => v.customer)).size,
}));
for (const d of days) console.log(d.day, "average", d.sum / d.count, "customers", d.customers);

console.log("average of the averages:", sumOf(days, d => d.sum / d.count) / days.length);
console.log("the true average:       ", sumOf(days, d => d.sum) / sumOf(days, d => d.count));
console.log("customers added up:", sumOf(days, d => d.customers), "| the truth:", new Set(visits.map(v => v.customer)).size);`,
      B('لوحة تعرض «متوسط الأسبوع» من سبعة متوسطات يومية: يوم الجمعة بطلبين يشدها كما يشدها السبت بمئة. يبدو أن الأسبوع ضعيف، وتُلغى حملة ناجحة.', 'A board shows “the average of the week” from seven daily averages: a day with two orders pulls it as much as a day with a hundred. The week looks weak, and a campaign that works is stopped.'), { run: 'js' }),
    L(B('الأوائل، والنسبة من الكل', 'The top few, and the share of each'),
      B('السؤالان الأخيران في كل تقرير: من الأوائل؟ وكم يمثّلون؟\n\n**الأوائل:** رتّب، ثم `slice(0, 3)`. وماذا عن البقية؟ لا ترمهم بصمت. اجمعهم في سطر واحد: «البقية (12 صنفاً)». هكذا يبقى المجموع صحيحاً، ولا يظن أحد أن المتجر يبيع ثلاثة أصناف فقط.\n\n**التساوي:** إذا كان الثالث والرابع متساويين، فمن يدخل؟ أضف ترتيباً ثانياً بالاسم، فيخرج الجواب نفسه كل مرة.\n\n**النسبة:** قيمة السطر على المجموع في مئة. ثلاثة انتباهات:\n\n- المجموع صفر؟ صفر على صفر `NaN`. اسأل أولاً.\n- المجموع من **كل** السطور، لا من الأوائل وحدهم.\n- النسب المقرّبة قد تعطي 99 أو 101. هذا عادي: `33 + 33 + 33 = 99`. لا تغيّر رقماً ليصير مئة. اكتب تحت الجدول «النسب مقرّبة».\n\nوهناك سؤال ثالث يستحق: **كم صنفاً يعطي 80٪ من المبيعات؟** رتّب، واجمع وأنت نازل، وتوقف عند 80. غالباً تجد قليلاً من الأصناف يحمل المتجر، وتعرف هدى أي الأصناف لا يجوز أن تنفد.',
        'The last two questions of each report: who is at the top? And how much of it all are they?\n\n**The top few:** sort, and then `slice(0, 3)`. And the others? Do not throw them out in silence. Put them together in one line: “others (12 items)”. So the total stays right, and nobody thinks that the shop sells only three items.\n\n**Equal ones:** when the third and the fourth are equal, who gets in? Add a second order, by name, and the same answer comes out each time.\n\n**The share:** the value of the line, divided by the total, in a hundred. Take care with three things:\n\n- Is the total zero? Zero divided by zero is `NaN`. Ask first.\n- The total is of **all** the lines, and not only of the top ones.\n- Rounded percentages may give 99 or 101. That is normal: `33 + 33 + 33 = 99`. Do not change a number to make it a hundred. Write under the table “percentages are rounded”.\n\nThere is a third question that is worth it: **how many items give 80% of the sales?** Sort, add as you go down, and stop at 80. Most of the time a few items carry the shop, and Huda knows which of them must never run out.'),
      `const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);
const items = [
  { name: "House blend", sales: 4600 }, { name: "Cups", sales: 150 }, { name: "Yirgacheffe", sales: 2200 },
  { name: "Gift box", sales: 900 }, { name: "Filters", sales: 150 },
];
const total = sumOf(items, x => x.sales);
const share = sales => total === 0 ? "-" : Math.round(sales / total * 100) + "%";

const sorted = items.toSorted((a, b) => b.sales - a.sales || a.name.localeCompare(b.name));
const best = sorted.slice(0, 2), others = sorted.slice(2);
const rows = [...best, { name: \`others (\${others.length})\`, sales: sumOf(others, x => x.sales) }];
for (const r of rows) console.log(r.name.padEnd(12), String(r.sales).padStart(5), share(r.sales).padStart(5));
console.log("total".padEnd(12), String(sumOf(rows, r => r.sales)).padStart(5));

let carried = 0;
const core = [];
for (const item of sorted) {
  if (carried >= total * 0.8) break;
  core.push(item.name);
  carried += item.sales;
}
console.log(\`\${core.length} of \${items.length} items give \${share(carried)}:\`, core.join(", "));`,
      B('«مبيعات الهدايا زادت 100٪» قد تعني أنها صارت علبتين بدل واحدة. اكتب الرقم بجانب النسبة دائماً: `900 (11%)`. النسبة بلا رقم نصف معلومة.', '“Sales of gifts grew by 100%” may mean two boxes in place of one. Always write the number next to the percentage: `900 (11%)`. A percentage without its number is half a fact.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول جمّع الطلبات باليوم بدل المدينة.', 'In the first example group the orders by day, in place of the city.', 'ثلاثة صناديق، وفي `2027-01-02` طلبان: 9 و10.', 'Three boxes, and `2027-01-02` has two orders: 9 and 10.'),
    P('في المثال الثاني غيّر `Malqa` في سطر يوم الأحد إلى `malqa`. ماذا يقول الفحص؟', 'In the second example change the `Malqa` of Sunday to `malqa`. What does the check say?', '`WRONG: the lines do not give the total`', '`WRONG: the lines do not give the total`'),
    P('في المثال الثالث أضف طلباً ثالثاً في الرياض برسوم 25 وصنف واحد. ماذا تعطي حيلة `Set` على الرسوم؟', 'In the third example add a third order in Riyadh, with a fee of 25 and one item. What does the trick with a `Set` of the fees give?', '55، والحقيقة 80. ضاعت رسوم طلب حقيقي.', '55, and the truth is 80. The fee of a real order is lost.'),
    P('في المثال الرابع أضف طلباً يوم الأحد بمبلغ 100. أي المتوسطين تغيّر أكثر؟', 'In the fourth example add an order of 100 on Sunday. Which of the two averages changes more?', 'متوسط المتوسطات: من 200 إلى 150. والحقيقي: من 150 إلى 140.', 'The average of the averages: from 200 to 150. The true one: from 150 to 140.'),
    P('في المثال الخامس اجعل الأوائل ثلاثة، واقرأ سطر البقية.', 'In the fifth example make it the top three, and read the line of the others.', '‏`others (2)` ومبيعاتها 300.', '`others (2)`, with sales of 300.'),
    P('افتح أي جدول في Excel عندك، وقل بجملة: السطر الواحد فيه هو …', 'Open any table that you have in Excel, and say in one sentence: one line of it is …', 'إذا احتجت إلى «أو» في الجملة، ففي الجدول حبتان مختلطتان.', 'If you need an “or” in the sentence, two grains are mixed in the table.')
  ],
  drills: [
    D(B('اكتب `groupBy(list, keyOf)` بيدك: ‏`Map` من اسم الصندوق إلى قائمته.', 'Write `groupBy(list, keyOf)` by hand: a `Map` from the name of the box to its list.'),
      `function groupBy(list, keyOf) {
  const boxes = new Map();
  for (const item of list) {
    boxes.set(keyOf(item), [item]);
  }
  return boxes;
}`,
      { test: `const b = groupBy([1, 2, 3, 4, 5], n => n % 2 === 0 ? 'even' : 'odd')
expect(b.get('odd'), [1, 3, 5], 'odd')
expect(b.get('even'), [2, 4], 'even')
expect(groupBy([], n => n).size, 0, 'an empty list')` },
      [B('كل عنصر يكتب فوق الذي قبله في الصندوق.', 'Each element writes over the one before it in the box.'), B('‏`if (!boxes.has(key)) boxes.set(key, []);` ثم `boxes.get(key).push(item);`', '`if (!boxes.has(key)) boxes.set(key, []);`, and then `boxes.get(key).push(item);`')],
      `function groupBy(list, keyOf) {
  const boxes = new Map();
  for (const item of list) {
    const key = keyOf(item);
    if (!boxes.has(key)) boxes.set(key, []);
    boxes.get(key).push(item);
  }
  return boxes;
}`),
    D(B('اكتب `byBranch(sales, branches)`: سطر `{ branch, total }` لكل فرع في القائمة، حتى من لم يبع.', 'Write `byBranch(sales, branches)`: a line `{ branch, total }` for each branch of the list, also for one that sold nothing.'),
      `function byBranch(sales, branches) {
  return [...Map.groupBy(sales, s => s.branch)].map(([branch, list]) => ({ branch, total: list.reduce((t, s) => t + s.total, 0) }));
}`,
      { test: `expect(byBranch([{ branch: 'Olaya', total: 5 }, { branch: 'Olaya', total: 2 }], ['Olaya', 'Airport']), [{ branch: 'Olaya', total: 7 }, { branch: 'Airport', total: 0 }], 'the airport sold nothing')
expect(byBranch([], ['Malqa']), [{ branch: 'Malqa', total: 0 }], 'no sales at all')` },
      [B('مر على الفروع، لا على الصناديق.', 'Go over the branches, and not over the boxes.'), B('‏`branches.map(branch => …)` مع `boxes.get(branch) ?? []`', '`branches.map(branch => …)` with `boxes.get(branch) ?? []`')],
      `function byBranch(sales, branches) {
  const boxes = Map.groupBy(sales, s => s.branch);
  return branches.map(branch => ({ branch, total: (boxes.get(branch) ?? []).reduce((t, s) => t + s.total, 0) }));
}`),
    D(B('في كل سطر صنف ومعه رسوم طلبه. اكتب `totalFees(rows)` بلا أن تجمع رسوم طلب مرتين.', 'Each line is an item, with the fee of its order. Write `totalFees(rows)`, and do not add the fee of an order twice.'),
      `function totalFees(rows) {
  return [...new Set(rows.map(r => r.fee))].reduce((a, b) => a + b, 0);
}`,
      { test: `expect(totalFees([{ order: 1, fee: 25 }, { order: 1, fee: 25 }, { order: 2, fee: 30 }]), 55, 'two orders')
expect(totalFees([{ order: 1, fee: 25 }, { order: 2, fee: 25 }]), 50, 'two orders with the same fee')
expect(totalFees([]), 0, 'no lines')` },
      [B('المكرر يُعرف برقم الطلب.', 'What is repeated is known by the number of the order.'), B('‏`new Map(rows.map(r => [r.order, r.fee]))` ثم اجمع `.values()`.', '`new Map(rows.map(r => [r.order, r.fee]))`, and then add up its `.values()`.')],
      `function totalFees(rows) {
  const feeOf = new Map(rows.map(r => [r.order, r.fee]));
  return [...feeOf.values()].reduce((a, b) => a + b, 0);
}`),
    D(B('كل فرع أعطاك `{ sum, count }`. اكتب `overallAverage(branches)`، و`null` إذا لم توجد طلبات.', 'Each branch gave you `{ sum, count }`. Write `overallAverage(branches)`, and `null` when there are no orders.'),
      `function overallAverage(branches) {
  const averages = branches.map(b => b.sum / b.count);
  return averages.reduce((a, b) => a + b, 0) / averages.length;
}`,
      { test: `expect(overallAverage([{ sum: 9000, count: 90 }, { sum: 2000, count: 10 }]), 110, '90 orders and 10 orders')
expect(overallAverage([{ sum: 300, count: 3 }, { sum: 0, count: 0 }]), 100, 'one branch is closed')
expect(overallAverage([]), null, 'no branches')` },
      [B('اجمع المجاميع وحدها، والأعداد وحدها.', 'Add the sums alone, and the counts alone.'), B('ثم اسأل عن العدد صفر قبل القسمة.', 'Then ask about a count of zero before you divide.')],
      `function overallAverage(branches) {
  const sum = branches.reduce((t, b) => t + b.sum, 0);
  const count = branches.reduce((t, b) => t + b.count, 0);
  return count === 0 ? null : sum / count;
}`),
    D(B('اكتب `topWithOthers(items, n)`: أول `n` بالمبيعات، ثم سطر `others` بمجموع البقية إن وُجدت.', 'Write `topWithOthers(items, n)`: the top `n` by sales, and then a line `others` with the sum of the rest, if there is any.'),
      `function topWithOthers(items, n) {
  return items.toSorted((a, b) => b.sales - a.sales).slice(0, n);
}`,
      { test: `const items = [{ name: 'a', sales: 1 }, { name: 'b', sales: 9 }, { name: 'c', sales: 4 }, { name: 'd', sales: 2 }]
expect(topWithOthers(items, 2), [{ name: 'b', sales: 9 }, { name: 'c', sales: 4 }, { name: 'others', sales: 3 }], 'top two of four')
expect(topWithOthers(items.slice(0, 2), 2), [{ name: 'b', sales: 9 }, { name: 'a', sales: 1 }], 'no others')` },
      [B('‏`slice(n)` تعطي ما بعد الأوائل.', '`slice(n)` gives what comes after the top.'), B('إذا كان طول البقية صفراً فأعد الأوائل وحدهم.', 'When there are no others, give back only the top.')],
      `function topWithOthers(items, n) {
  const sorted = items.toSorted((a, b) => b.sales - a.sales);
  const rest = sorted.slice(n);
  if (rest.length === 0) return sorted;
  return [...sorted.slice(0, n), { name: 'others', sales: rest.reduce((t, x) => t + x.sales, 0) }];
}`)
  ],
  code: [
    C(B('جدول محوري صغير: صفوف وأعمدة من قائمة واحدة', 'A small pivot table: rows and columns out of one list'), `// pivot.mjs    node pivot.mjs    the sales of each branch (rows) on each day (columns)
const sales = [
  { branch: "Olaya", day: "Sat", total: 980 }, { branch: "Malqa", day: "Sat", total: 310 },
  { branch: "Olaya", day: "Sun", total: 760 }, { branch: "Olaya", day: "Sat", total: 120 },
  { branch: "Airport", day: "Mon", total: 1500 },
];
const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);
const unique = list => [...new Set(list)];

function pivot(list, rowOf, columnOf, amountOf) {
  const columns = unique(list.map(columnOf));
  const rows = [...Map.groupBy(list, rowOf)].map(([row, inRow]) => {
    const cells = columns.map(column => sumOf(inRow.filter(x => columnOf(x) === column), amountOf));
    return { row, cells, total: sumOf(cells, n => n) };
  });
  return { columns, rows: rows.toSorted((a, b) => b.total - a.total) };
}

const { columns, rows } = pivot(sales, s => s.branch, s => s.day, s => s.total);
const cell = value => String(value).padStart(7);
console.log("".padEnd(8) + [...columns, "total"].map(cell).join(""));
for (const r of rows) console.log(r.row.padEnd(8) + [...r.cells, r.total].map(cell).join(""));
console.log(sumOf(rows, r => r.total) === sumOf(sales, s => s.total) ? "The rows give the total." : "WRONG total");`, { node: 1 })
  ],
  words: [
    W('group', 'جمع المتشابه معاً', 'to put alike things together', 'Group the orders by city.'),
    W('grain', 'أصغر شيء يقوله السطر الواحد', 'the smallest thing that one line says', 'The grain of this table is one item.'),
    W('fan trap', 'رقم يُجمع مرات لأنه تكرر بعد الدمج', 'a number added several times, as joining repeated it', 'The delivery fee fell into a fan trap.'),
    W('share', 'حصة الشيء من الكل', 'how much of the whole something is', 'Its share of the sales is 11%.'),
    W('breakdown', 'تقسيم الرقم إلى أجزائه', 'a number taken apart into its parts', 'Here is a breakdown by branch.'),
    W('top', 'الأعلى في الترتيب', 'the highest in the order', 'Show the top three items.')
  ],
  read: [
    R('MDN: Map.groupBy()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy', 'ومنها متى تختارها على `Object.groupBy`.', 'With when to choose it over `Object.groupBy`.'),
    R('MDN: Object.groupBy()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy', 'ومنها مثال صغير لمخزن، وجدول المتصفحات.', 'With a small example of a store, and the table of browsers.')
  ],
  challenge: B('خذ كشف حسابك لشهر، أو اكتب مصروفات أسبوعين في قائمة. جمّعها بالنوع، ورتّبها، وأظهر أول ثلاثة وسطر البقية، مع الرقم والنسبة. أي نوع فاجأك؟ وهل مجموع السطور هو مجموع الكشف؟',
        'Take a statement of your account for a month, or write what you spent in two weeks as a list. Group it by kind, sort it, and show the top three and a line for the others, with the number and the share. Which kind surprised you? And do the lines give the total of the statement?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst b = Map.groupBy(["ab", "c", "de", "f"], t => t.length);\nconsole.log(b.size, b.get(2).join(), b.get(3));\n```', 'What does this code print?\n\n```js\nconst b = Map.groupBy(["ab", "c", "de", "f"], t => t.length);\nconsole.log(b.size, b.get(2).join(), b.get(3));\n```'), ['2 ab,de undefined'], B('صندوقان، للطولين 2 و1، ولا يوجد صندوق للطول 3.', 'There are two boxes, for the lengths 2 and 1, and none for the length 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [{ sum: 10, n: 1 }, { sum: 20, n: 4 }];\nconst s = a.reduce((t, x) => t + x.sum, 0);\nconst n = a.reduce((t, x) => t + x.n, 0);\nconsole.log(s / n);\n```', 'What does this code print?\n\n```js\nconst a = [{ sum: 10, n: 1 }, { sum: 20, n: 4 }];\nconst s = a.reduce((t, x) => t + x.sum, 0);\nconst n = a.reduce((t, x) => t + x.n, 0);\nconsole.log(s / n);\n```'), ['6'], B('المجموع 30 على العدد 5، وليس متوسط الرقمين 10 و5.', 'The sum 30 divided by the count 5, and not the average of 10 and 5.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst days = [["C1", "C2"], ["C2", "C3"]];\nconst added = days[0].length + days[1].length;\nconst real = new Set([...days[0], ...days[1]]).size;\nconsole.log(added, real);\n```', 'What does this code print?\n\n```js\nconst days = [["C1", "C2"], ["C2", "C3"]];\nconst added = days[0].length + days[1].length;\nconst real = new Set([...days[0], ...days[1]]).size;\nconsole.log(added, real);\n```'), ['4 3'], B('‏`C2` جاء في اليومين، فهو عميل واحد لا اثنان.', '`C2` came on both days, so that is one customer and not two.'), {}),
    Q(B('فرع لم يبع شيئاً، ولم يظهر في التقرير. لماذا؟', 'A branch sold nothing, and does not show in the report. Why?'), [
      B('الصندوق الفارغ لا يولد', 'an empty box is not born'),
      B('‏`reduce` حذفت الصفر', 'the `reduce` removed the zero'),
      B('الترتيب أخفاه', 'the sorting hid it'),
      B('اسمه مكتوب بحرف كبير', 'its name begins with a large letter')
    ], B('التجميع يبدأ من البيع. ابدأ أنت من قائمة الفروع.', 'Grouping begins with the sales. Begin with the list of branches yourself.')),
    Q(B('دمجت الطلبات بأصنافها ثم جمعت رسوم التوصيل، فزادت على الحقيقة. ما السبب؟', 'You joined orders with their items, then added up the delivery fees, and they are above the truth. Why?'), [
      B('رسوم الطلب تكررت مع كل صنف', 'the fee of an order is there with each of its items'),
      B('أصناف بلا طلب دخلت في المجموع', 'items without an order got into the sum'),
      B('الرسوم قُرّبت قبل الجمع', 'the fees were rounded before the sum'),
      B('الطلبات الملغاة حُسبت أيضاً', 'orders that were cancelled are in it too')
    ], B('كل رقم يُجمع في قائمته: الرسوم من الطلبات.', 'Each number is added in its own list: the fees from the orders.')),
    Q(B('أي هذه يجوز أن تجمعه من الفروع لتحصل على رقم المتجر؟', 'Which of these may you add over the branches, to get the number of the shop?'), [
      B('عدد الطلبات', 'the number of orders'),
      B('متوسط الطلب', 'the average order'),
      B('عدد العملاء المختلفين', 'the number of different customers'),
      B('نسبة المدفوع', 'the percentage that is paid')
    ], B('الطلب في فرع واحد فقط. والعميل قد يزور فرعين.', 'An order is in one branch only. A customer may go to two of them.')),
    Q(B('النسب في الجدول مجموعها 99٪. ماذا تفعل؟', 'The percentages of a table add up to 99%. What do you do?'), [
      B('تكتب أنها مقرّبة', 'write that they are rounded'),
      B('تزيد أكبرها واحداً', 'add one to the largest'),
      B('تحذف أصغر سطر', 'remove the smallest line'),
      B('تعيد حسابها من الأوائل', 'work them out again from the top few')
    ], B('التقريب يفعل ذلك. وتغيير رقم ليبدو جميلاً كذب صغير.', 'Rounding does that. And changing a number so that it looks nice is a small lie.')),
    Q(B('ما أسرع فحص يكشف سطوراً ضاعت في التجميع؟', 'Which is the quickest check that finds lines lost in grouping?'), [
      B('مجموع السطور يساوي مجموع القائمة', 'the lines give the sum of the list'),
      B('عدد الصناديق أكبر من واحد', 'there is more than one box'),
      B('كل صندوق فيه طلب على الأقل', 'each box has at least one order'),
      B('أسماء الصناديق مرتبة', 'the names of the boxes are in order')
    ], B('سطر واحد من الكود، ويكشف الاسم المكتوب خطأ أيضاً.', 'It is one line of code, and it finds a name with a mistake in it too.')),
    O(B('تكتب تقرير مبيعات لكل مدينة. رتّب:', 'You write a report of sales for each city. Put it in order.'), [
      B('قل ما معنى السطر الواحد', 'say what one line means'),
      B('ضع الطلبات في صناديق بالمدينة', 'put the orders into boxes by city'),
      B('احسب سطراً من كل صندوق', 'work out a line from each box'),
      B('رتّب السطور بالمبيعات', 'sort the lines by sales'),
      B('قارن مجموعها بمجموع القائمة', 'compare their sum with the sum of the list')
    ], B('السؤال عن معنى السطر أولاً، والفحص آخراً، وبينهما الحساب.', 'First the question of what a line means, last the check, and the sums in between.'))
  ]
};
