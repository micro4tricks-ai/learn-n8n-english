// JavaScript week 7, day 5 — longer chains: lists in lists with flatMap, joining two lists and the ones without a partner, what changes the list and what gives a new one, looking inside a chain, and a program as a row of small steps.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صف من الخطوات الصغيرة', 'A row of small steps'),
  goal: B('تفتح القوائم المتداخلة، وتصل قائمتين وتعرض من لا شريك له، وتعرف أي الدوال يغيّر الأصل، وتبني تقريراً من دوال صغيرة يقول كم سطراً رفض.',
        'Open lists within lists, join two lists and show those without a partner, know which functions change the original, and build a report out of small functions that says how many lines it refused.'),
  learn: [
    L(B('قائمة داخل قائمة', 'A list inside a list'),
      B('كل طلب فيه قائمة أصناف. وتريد قائمة واحدة فيها **كل** الأصناف من كل الطلبات.\n\nجرّب `orders.map(o => o.items)`. ثلاثة طلبات دخلت، فخرجت ثلاث… قوائم! قائمة فيها قوائم، ولا تستطيع أن تجمع أكياسها.\n\nتريد فتح الأكياس الصغيرة في كيس واحد كبير. هذا عمل `flatMap`:\n\n```js\nconst lines = orders.flatMap(order => order.items);\n```\n\nهي `map`، ثم فتح طبقة واحدة. و`flat()` تفتح طبقة وحدها إذا كانت القوائم عندك من قبل.\n\nولا تنسَ أن الصنف وحده لا يعرف طلبه! أعطه الرقم قبل أن يخرج:\n\n```js\norders.flatMap(o => o.items.map(item => ({ order: o.id, ...item })))\n```\n\n**ولها استعمال ثانٍ ذكي.** لأن دالتك تعيد قائمة، تستطيع أن تعيد:\n\n- ‏`[x]`: واحداً يبقى.\n- ‏`[]`: لا شيء، فيُحذف.\n- ‏`[x, y]`: اثنين من واحد.\n\nفهي `filter` و`map` في خطوة، وهذا مفيد حين تقرأ سطوراً بعضها صحيح وبعضها لا.',
        'Each order has a list of items. And you want one list with **all** the items of all the orders.\n\nTry `orders.map(o => o.items)`. Three orders went in, and out came three… lists! It is a list of lists, and you can not add up its bags.\n\nYou want to open the small bags into one large one. That is the work of `flatMap`:\n\n```js\nconst lines = orders.flatMap(order => order.items);\n```\n\nIt is a `map`, and then it opens one layer. And `flat()` opens one layer by itself, when you have such lists already.\n\nAnd do not forget that an item alone does not know its order! Give it the number before it comes out:\n\n```js\norders.flatMap(o => o.items.map(item => ({ order: o.id, ...item })))\n```\n\n**It has a second use, and a clever one.** As your function gives back a list, it can give back:\n\n- `[x]`: one, which stays.\n- `[]`: nothing, so it is removed.\n- `[x, y]`: two out of one.\n\nSo it is a `filter` and a `map` in one step, which is useful when you read lines of which some are right and some are not.'),
      `const orders = [
  { id: 7, items: [{ sku: "HB", bags: 2 }, { sku: "CUP", bags: 4 }] },
  { id: 8, items: [] },
  { id: 9, items: [{ sku: "HB", bags: 1 }, { sku: "GIFT", bags: 1 }] },
];
console.log(orders.map(o => o.items).length, orders.flatMap(o => o.items).length);

const lines = orders.flatMap(o => o.items.map(item => ({ order: o.id, ...item })));
for (const line of lines) console.log(line.order, line.sku, line.bags);
console.log("orders in the lines:", new Set(lines.map(l => l.order)).size, "of", orders.length);

const numbers = ["12", "x", "7", ""].flatMap(text => {
  const n = Number(text);
  return text === "" || Number.isNaN(n) ? [] : [n];
});
console.log(numbers);
console.log([[1, 2], [3, [4]]].flat());`,
      B('الطلب 8 بلا أصناف، فاختفى من `lines` تماماً. إذا عددت الطلبات من السطور خرج 2 بدل 3. ما يُعد عن الطلبات يُعد من `orders`، كما في درس أمس.', 'Order 8 has no items, so it disappeared from `lines`. When you count the orders from the lines you get 2, and not 3. What you count about orders you count from `orders`, as in the lesson of yesterday.'), { run: 'js' }),
    L(B('صِل قائمتين', 'Join two lists'),
      B('قائمة من المتجر فيها الطلبات، وقائمة من شركة التوصيل فيها ما وصل. السؤال: هل تتفقان؟\n\nالوصل سهل بعد درس `Map`: دفتر من الثانية، ومرور على الأولى. الصعب هو **من لا شريك له**:\n\n| الحالة | معناها |\n|---|---|\n| في المتجر وعند التوصيل | تمام |\n| في المتجر فقط | لم يُرسل، أو ضاع! |\n| عند التوصيل فقط | رقم خاطئ، أو طلب حُذف |\n\nمن يكتب `map` مع `?.` ينتهي وهو سعيد، ولا يرى إلا الصف الأول. والصفان الآخران هما سبب التقرير!\n\n**قرّر لكل وصل ثلاثة أشياء:**\n\n1. من أي قائمة أبدأ؟ كل ما فيها سيظهر.\n2. ماذا أكتب لمن لا شريك له؟ كلمة واضحة، لا خانة فارغة.\n3. من بقي في القائمة الثانية ولم يسأل عنه أحد؟\n\n**وشيء رابع يُنسى:** هل يمكن أن يكون للواحد شريكان؟ طلب خرج مرتين للتوصيل له سطران. ‏`Map` العادية تحتفظ بالأخير وتخفي الأول. إذا كان ذلك ممكناً فابنِ الدفتر بـ`Map.groupBy`، فتكون القيمة قائمة.',
        'One list is from the shop, with the orders, and one is from the courier, with what arrived. The question is whether they agree.\n\nJoining is easy after the lesson on `Map`: a book of the second, and you go over the first. What is hard is **the one without a partner**:\n\n| The case | What it means |\n|---|---|\n| in the shop, and with the courier | fine |\n| only in the shop | it was not sent, or it was lost! |\n| only with the courier | a wrong number, or an order that was deleted |\n\nWhoever writes a `map` with a `?.` ends up happy, and sees only the first row. And the other two rows are the reason for the report!\n\n**Decide three things for each join:**\n\n1. With which list do I begin? All that is in it will show.\n2. What do I write for one without a partner? A clear word, and not an empty field.\n3. Who is left in the second list, with nobody asking about them?\n\n**And a fourth that gets forgotten:** can one have two partners? An order that went out twice has two lines. A normal `Map` keeps the last and hides the first. If that is possible, build the book with `Map.groupBy`, so that the value is a list.'),
      `const orders = [{ id: 7, name: "Reem" }, { id: 8, name: "Fahad" }, { id: 9, name: "Maha" }];
const rides = [
  { ref: 7, status: "delivered" },
  { ref: 9, status: "nobody home" },
  { ref: 9, status: "delivered" },
  { ref: 77, status: "delivered" },
];
const ridesOf = Map.groupBy(rides, r => r.ref);

for (const order of orders) {
  const list = ridesOf.get(order.id) ?? [];
  const text = list.length === 0 ? "NOT SENT" : list.map(r => r.status).join(", then ");
  console.log(\`#\${order.id} \${order.name.padEnd(6)} \${text}\`);
}
const ids = new Set(orders.map(o => o.id));
const strangers = rides.filter(r => !ids.has(r.ref));
console.log("with the courier only:", strangers.map(r => r.ref));
console.log("lines:", rides.length, "=", rides.length - strangers.length, "of our orders +", strangers.length);`,
      B('الرقم `77` غالباً هو `7` كُتب خطأ عند شركة التوصيل. لو حذفته بصمت لبقي طلب آخر «غير مرسل»، ويتصل الموظف بعميل وصلته قهوته. من لا شريك له يُعرض دائماً.', 'The number `77` is most likely a `7` that the courier mistyped. If you remove it in silence, some other order stays “not sent”, and the shop calls a customer who has the coffee already. The ones without a partner are always shown.'), { run: 'js' }),
    L(B('من يغيّر ومن يعطي جديداً؟', 'What changes, and what gives a new one?'),
      B('كل دوال هذا الأسبوع تعطي شيئاً جديداً وتترك الأصل. لكن في القائمة دوالاً أقدم **تغيّرها في مكانها**، وبعضها في أسماء متشابهة:\n\n| تغيّر الأصل | تعطي جديدة |\n|---|---|\n| `sort` | `toSorted` |\n| `reverse` | `toReversed` |\n| `splice` | `toSpliced` |\n| `list[2] = x` | `with(2, x)` |\n| `push`، `pop`، `shift`، `unshift` | `[...list, x]`، `slice` |\n\nالخطر أن `sort` **تعيد القائمة أيضاً**، فيبدو السطر بريئاً:\n\n```js\nconst byTotal = orders.sort((a, b) => b.total - a.total);\n```\n\n‏`byTotal` و`orders` الآن اسمان لقائمة واحدة. والصفحة التي تعرض الطلبات بترتيب الوصول انقلبت.\n\n**متى لا بأس؟** بعد `filter` أو `map`. القائمة ولدت للتو ولا يعرفها أحد: `orders.filter(…).sort(…)`. لكن `toSorted` آمنة في كل مكان، فاجعلها عادتك.\n\nو`const`؟ لا تحمي. تمنع أن يشير الاسم إلى قائمة أخرى، ولا تمنع أن تتغير القائمة.\n\nوفي الأسبوع 32، في React، سيصير هذا قانوناً: الصفحة تُعاد حين تعطيها قائمة **جديدة**.',
        'All the functions of this week give something new, and leave the original. But a list has older functions that **change it in its place**, and some have names that look alike:\n\n| Changes the original | Gives a new one |\n|---|---|\n| `sort` | `toSorted` |\n| `reverse` | `toReversed` |\n| `splice` | `toSpliced` |\n| `list[2] = x` | `with(2, x)` |\n| `push`, `pop`, `shift`, `unshift` | `[...list, x]`, `slice` |\n\nThe danger is that `sort` **gives the list back too**, so the line looks innocent:\n\n```js\nconst byTotal = orders.sort((a, b) => b.total - a.total);\n```\n\n`byTotal` and `orders` are now two names of one list. And the page that shows the orders as they came in has turned round.\n\n**When is it fine?** After a `filter` or a `map`. The list was born just now, and nobody knows it: `orders.filter(…).sort(…)`. But `toSorted` is safe everywhere, so make it your habit.\n\nAnd `const`? It does not protect. It forbids that the name points to another list, and not that the list changes.\n\nIn week 32, in React, this becomes a law: the page is drawn again when you give it a **new** list.'),
      `const orders = [{ id: 7, total: 185 }, { id: 8, total: 92 }, { id: 9, total: 240 }];
const ids = list => list.map(o => o.id).join(" ");

const safe = orders.toSorted((a, b) => b.total - a.total);
console.log("toSorted:", ids(safe), "| the original:", ids(orders), "| same list:", safe === orders);

const sorted = orders.sort((a, b) => b.total - a.total);
console.log("sort:    ", ids(sorted), "| the original:", ids(orders), "| same list:", sorted === orders);

const week = [980, 760, 0, 910];
console.log(week.with(2, 640), week.toReversed(), week.toSpliced(2, 1), week);

const fresh = orders.filter(o => o.total > 100).sort((a, b) => a.id - b.id);
console.log("after a filter:", ids(fresh), "| the original:", ids(orders));`,
      B('‏`[10, 9, 100].toSorted()` بلا دالة ترتّب كنصوص: `[10, 100, 9]`. تعرف هذا من الأسبوع الرابع، ويعود كل مرة تكتب سلسلة بسرعة. أرقام؟ اكتب `(a, b) => a - b` دائماً.', '`[10, 9, 100].toSorted()` without a function sorts as texts: `[10, 100, 9]`. You know this from week 4, and it comes back each time you write a chain in a hurry. Numbers? Always write `(a, b) => a - b`.'), { run: 'js' }),
    L(B('نافذة في السلسلة', 'A window in the chain'),
      B('سلسلة من خمس خطوات تعطي قائمة أقصر مما توقعت. أين ضاعت السطور؟\n\nلا تستطيع أن تضع `console.log` بين نقطتين. لكنك تستطيع أن تضع **دالة تنظر ولا تلمس**:\n\n```js\nconst look = label => list => { console.log(label, list.length); return list; };\n```\n\nدالة تصنع دالة، كما في الأسبوع الماضي. والأبسط أن تقطع السلسلة إلى أسماء:\n\n```js\nconst rows = text.split("\\n");\nconst filled = rows.filter(row => row.trim() !== "");\nconst good = filled.filter(isGood);\n```\n\nالآن لكل خطوة اسم وعدد. وهذا ليس للبحث عن الخطأ فقط. **ضع الأعداد في التقرير نفسه:**\n\n`120 rows → 118 filled → 97 good → 12 above 200`\n\nهذا السطر يساوي ذهباً. من يقرؤه يعرف أن 21 سطراً رُفضت، فيسأل عنها. وبدونه يرى تقريراً جميلاً، ولا يعلم أن خُمس البيانات لم يدخل.\n\n**قاعدة:** كل خطوة تحذف شيئاً يجب أن تقول كم حذفت. والأفضل أن تحتفظ بما حُذف وسببه، كما فعلت في مشروع الأسبوع الثالث.',
        'A chain of five steps gives a shorter list than you expected. Where were the lines lost?\n\nYou can not put a `console.log` between two dots. But you can put in **a function that looks and does not touch**:\n\n```js\nconst look = label => list => { console.log(label, list.length); return list; };\n```\n\nIt is a function that makes a function, as last week. And it is simpler to cut the chain into names:\n\n```js\nconst rows = text.split("\\n");\nconst filled = rows.filter(row => row.trim() !== "");\nconst good = filled.filter(isGood);\n```\n\nNow each step has a name and a number. And that is not only for finding mistakes. **Put the numbers into the report itself:**\n\n`120 rows → 118 filled → 97 good → 12 above 200`\n\nThis line is worth gold. Whoever reads it knows that 21 lines were refused, and asks about them. Without it they see a beautiful report, and do not know that a fifth of the data never got in.\n\n**A rule:** each step that removes something has to say how much. Better still, keep what was removed and why, as you did in the project of week 3.'),
      `const text = \`id,city,total
7,RYD,185

8,JED,92
9,,240
10,RYD,abc
11,DMM,310\`;
const [, ...rows] = text.split("\\n");
const filled = rows.filter(row => row.trim() !== "");
const records = filled.map(row => {
  const [id, city, total] = row.split(",");
  return { id, city, total: Number(total) };
});
const isGood = r => r.city !== "" && Number.isFinite(r.total);
const { good = [], bad = [] } = Object.groupBy(records, r => isGood(r) ? "good" : "bad");
const large = good.filter(r => r.total > 100);

console.log(\`\${rows.length} rows -> \${filled.length} filled -> \${good.length} good -> \${large.length} above 100\`);
console.log("refused:", bad.map(r => "#" + r.id).join(", "));
console.log("sum of the good ones:", good.reduce((sum, r) => sum + r.total, 0));`,
      B('‏`.filter(r => r.total > 100)` ترمي `NaN` بصمت، لأن كل مقارنة معه «لا». الطلب 10 لم يكن صغيراً، بل كان **مكسوراً**، والتصفية لا تعرف الفرق. افحص قبل أن تصفّي.', '`.filter(r => r.total > 100)` throws out a `NaN` in silence, as each comparison with it is a no. Order 10 was not small, it was **broken**, and a filter does not know the difference. Check before you filter.'), { run: 'js' }),
    L(B('البرنامج صف من الخطوات', 'A program is a row of steps'),
      B('ما كتبته هذا الأسبوع كله شكل واحد: نص يدخل، ثم سجلات، ثم سجلات صحيحة، ثم صناديق، ثم سطور، ثم نص يخرج.\n\nفسمِّ كل خطوة دالة:\n\n```js\nconst report = toText(toRows(goodOnes(toRecords(text))));\n```\n\nصحيح، لكنه يُقرأ من الداخل إلى الخارج. الأسماء أوضح:\n\n```js\nconst records = toRecords(text);\nconst { good, bad } = check(records);\nconst rows = salesByCity(good);\nconsole.log(toText(rows, bad));\n```\n\nكل دالة نقية من الأسبوع السادس: مدخل، ومخرج، وجدول حالات. تستطيع أن تجرّب `salesByCity` بثلاثة سجلات تكتبها بيدك، بلا ملف ولا نص.\n\n**أين تضع كل قرار؟** مرة واحدة، في خطوة واحدة. خذ الضريبة مثلاً: هل تقرّب كل سطر ثم تجمع، أم تجمع ثم تقرّب؟ قد يختلف الجوابان بهللة أو أكثر! ليس فيهما خطأ وصواب في الكود. هو قرار تسأل عنه المحاسب، ثم تكتبه في مكان واحد. المشكلة حين تفعل الفاتورة هذا، والتقرير ذاك.\n\nوهكذا انتهى ما تحتاج إليه من القوائم. من هنا إلى آخر الرحلة ستجد هذا الصف نفسه: في n8n، وفي React، وفي قواعد البيانات.',
        'All that you wrote this week has one form: a text goes in, then there are records, then good records, then boxes, then lines, and then a text comes out.\n\nSo give each step a function with a name:\n\n```js\nconst report = toText(toRows(goodOnes(toRecords(text))));\n```\n\nThat is right, but it is read from the inside to the outside. Names are clearer:\n\n```js\nconst records = toRecords(text);\nconst { good, bad } = check(records);\nconst rows = salesByCity(good);\nconsole.log(toText(rows, bad));\n```\n\nEach one is a pure function, as in week 6: an input, an output, and a table of cases. You can try `salesByCity` with three records that you write by hand, with no file and no text.\n\n**Where do you put each decision?** Once, in one step. Take the tax: do you round each line and then add, or add and then round? The two answers may differ by a halala or more! In the code neither is right or wrong. It is a decision for which you ask the accountant, and then write in one place. The trouble comes when the invoice does this and the report does that.\n\nAnd so you have all that you need of lists. From here to the end of the journey you will find this same row: in n8n, in React, in databases.'),
      `const toRecords = text => text.trim().split("\\n").map(line => {
  const [id, city, halalas] = line.split(",");
  return { id, city, halalas: Number(halalas) };
});
const check = list => {
  const { good = [], bad = [] } = Object.groupBy(list, r => r.city && r.halalas > 0 ? "good" : "bad");
  return { good, bad };
};
const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);
const salesByCity = list => [...Map.groupBy(list, r => r.city)]
  .map(([city, inCity]) => ({ city, halalas: sumOf(inCity, r => r.halalas) }))
  .toSorted((a, b) => b.halalas - a.halalas);
const toText = (rows, bad) => [...rows.map(r => \`\${r.city} \${(r.halalas / 100).toFixed(2)}\`), \`refused: \${bad.length}\`].join("\\n");

const { good, bad } = check(toRecords("7,RYD,18500\\n8,JED,9250\\n9,RYD,24000\\n10,,500"));
console.log(toText(salesByCity(good), bad));

const lines = [1003, 1003, 1003];
const taxOf = halalas => Math.round(halalas * 15 / 100);
console.log("round each line:", sumOf(lines, taxOf), "| round the sum:", taxOf(sumOf(lines, h => h)));`,
      B('دالة واحدة تقرأ وتفحص وتجمع وتطبع تبدو أقصر اليوم. وغداً تطلب هدى الأرقام نفسها في صفحة، فتنسخها وتحذف الطباعة، فيصير عندك تقريران سيختلفان يوماً. افصل الحساب عن العرض.', 'One function that reads, checks, adds and prints looks shorter today. Tomorrow Huda wants the same numbers on a page, so you copy it and remove the printing, and now you have two reports that will differ one day. Keep the sums apart from the showing.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول احذف `order: o.id` من السطر. ما السؤال الذي لا تستطيع أن تجيب عنه الآن؟', 'In the first example remove the `order: o.id`. Which question can you not answer now?', 'من أي طلب جاء هذا الصنف. يطبع أول عمود `undefined`.', 'From which order the item came. The first column prints `undefined`.'),
    P('في المثال الثاني غيّر `Map.groupBy` إلى `new Map(rides.map(r => [[r.ref], r]))`. لماذا صار كل شيء «NOT SENT»؟', 'In the second example change the `Map.groupBy` to `new Map(rides.map(r => [[r.ref], r]))`. Why is all of it “NOT SENT” now?', 'المفتاح قائمة `[7]` لا الرقم 7، والقوائم تُقارن بالمكان.', 'The key is a list `[7]` and not the number 7, and lists are compared by their place.'),
    P('في المثال الثالث ضع سطر `sort` قبل سطر `toSorted`. ماذا يتغير في السطر الأول؟', 'In the third example put the line with `sort` above the one with `toSorted`. What changes in the first line?', 'الأصل صار مرتباً من قبل: `9 7 8`.', 'The original is sorted already: `9 7 8`.'),
    P('في المثال الرابع اكتب سبب رفض كل سطر بجانب رقمه.', 'In the fourth example write the reason of each refused line next to its number.', '‏`r.city === "" ? "no city" : "no number"` داخل `map`.', '`r.city === "" ? "no city" : "no number"` in the `map`.'),
    P('في المثال الخامس جرّب `salesByCity` وحدها بسجلين تكتبهما بيدك.', 'In the fifth example try `salesByCity` alone, with two records that you write by hand.', '‏`salesByCity([{ city: "RYD", halalas: 5 }, { city: "RYD", halalas: 7 }])` تعطي سطراً واحداً بـ12.', '`salesByCity([{ city: "RYD", halalas: 5 }, { city: "RYD", halalas: 7 }])` gives one line with 12.'),
    P('في المثال الخامس غيّر 1003 إلى 1000. هل بقي الفرق؟', 'In the fifth example change 1003 to 1000. Is there still a difference?', 'لا: 450 و450. الفرق يأتي من كسور تُقرّب.', 'No: 450 and 450. The difference comes from fractions that are rounded.')
  ],
  drills: [
    D(B('اكتب `allTags(products)`: كل الوسوم `tags` بلا تكرار، مرتبة.', 'Write `allTags(products)`: all the `tags` with nothing repeated, in order.'),
      `function allTags(products) {
  return products.map(p => p.tags);
}`,
      { test: `expect(allTags([{ tags: ['new', 'dark'] }, { tags: [] }, { tags: ['dark', 'gift'] }]), ['dark', 'gift', 'new'], 'three products')
expect(allTags([]), [], 'no products')` },
      [B('تحتاج إلى فتح الطبقة، ثم كيس بلا تكرار.', 'You need to open the layer, and then a bag with nothing repeated.'), B('‏`[...new Set(products.flatMap(p => p.tags))].toSorted()`', '`[...new Set(products.flatMap(p => p.tags))].toSorted()`')],
      `function allTags(products) {
  return [...new Set(products.flatMap(p => p.tags))].toSorted();
}`),
    D(B('اكتب `compare(ours, theirs)`: قائمتا أرقام، ويخرج `{ both, onlyOurs, onlyTheirs }`.', 'Write `compare(ours, theirs)`: two lists of numbers, and out comes `{ both, onlyOurs, onlyTheirs }`.'),
      `function compare(ours, theirs) {
  const both = ours.filter(id => theirs.includes(id));
  return { both, onlyOurs: [], onlyTheirs: [] };
}`,
      { test: `expect(compare([7, 8, 9], [7, 9, 77]), { both: [7, 9], onlyOurs: [8], onlyTheirs: [77] }, 'two lists')
expect(compare([], [1]), { both: [], onlyOurs: [], onlyTheirs: [1] }, 'we have nothing')` },
      [B('‏`Set` من كل قائمة، ثم ثلاثة أسئلة.', 'A `Set` of each list, and then three questions.'), B('‏`ours.filter(id => !t.has(id))` و`theirs.filter(id => !o.has(id))`', '`ours.filter(id => !t.has(id))` and `theirs.filter(id => !o.has(id))`')],
      `function compare(ours, theirs) {
  const o = new Set(ours), t = new Set(theirs);
  return {
    both: ours.filter(id => t.has(id)),
    onlyOurs: ours.filter(id => !t.has(id)),
    onlyTheirs: theirs.filter(id => !o.has(id)),
  };
}`),
    D(B('الدالة تعطي الجواب الصحيح، وتفسد قائمة من ناداها. أصلحها.', 'The function gives the right answer, and spoils the list of its caller. Repair it.'),
      `function lastThree(orders) {
  return orders.sort((a, b) => b.id - a.id).splice(0, 3);
}`,
      { test: `const list = [{ id: 1 }, { id: 4 }, { id: 2 }, { id: 3 }]
expect(lastThree(list).map(o => o.id), [4, 3, 2], 'the three newest')
expect(list.map(o => o.id), [1, 4, 2, 3], 'the original')` },
      [B('كلتا الدالتين تغيّران في المكان.', 'Both functions change in place.'), B('‏`toSorted` و`slice`', '`toSorted` and `slice`')],
      `function lastThree(orders) {
  return orders.toSorted((a, b) => b.id - a.id).slice(0, 3);
}`),
    D(B('اكتب `split(list, test)` تعيد `[yes, no]`، ولا يضيع عنصر.', 'Write `split(list, test)`, which gives back `[yes, no]`, and no element is lost.'),
      `function split(list, test) {
  return [list.filter(test)];
}`,
      { test: `expect(split([1, 2, 3, 4], n => n > 2), [[3, 4], [1, 2]], 'above 2')
expect(split([], n => true), [[], []], 'an empty list')
expect(split([1], n => n > 2), [[], [1]], 'nobody passes')` },
      [B('‏`filter` ثانية بعكس السؤال تكفي.', 'A second `filter` with the opposite question is enough.'), B('‏`[list.filter(x => test(x)), list.filter(x => !test(x))]`', '`[list.filter(x => test(x)), list.filter(x => !test(x))]`')],
      `function split(list, test) {
  return [list.filter(x => test(x)), list.filter(x => !test(x))];
}`),
    D(B('اكتب `topSkus(orders, n)`: رموز أكثر الأصناف أكياساً، من طلبات في كل منها `items`.', 'Write `topSkus(orders, n)`: the codes of the items with the most bags, from orders that each have `items`.'),
      `function topSkus(orders, n) {
  const lines = orders.flatMap(o => o.items);
  
}`,
      { test: `const orders = [{ items: [{ sku: 'HB', bags: 2 }, { sku: 'YG', bags: 3 }] }, { items: [{ sku: 'HB', bags: 2 }] }, { items: [] }]
expect(topSkus(orders, 1), ['HB'], 'the first')
expect(topSkus(orders, 5), ['HB', 'YG'], 'more than there are')
expect(topSkus([], 3), [], 'no orders')` },
      [B('سطور، ثم صناديق بالرمز، ثم مجموع، ثم ترتيب، ثم أول n.', 'Lines, then boxes by code, then a sum, then the order, then the first n.'), B('‏`[...Map.groupBy(lines, l => l.sku)].map(([sku, list]) => ({ sku, bags: … }))`', '`[...Map.groupBy(lines, l => l.sku)].map(([sku, list]) => ({ sku, bags: … }))`')],
      `function topSkus(orders, n) {
  const lines = orders.flatMap(o => o.items);
  return [...Map.groupBy(lines, l => l.sku)]
    .map(([sku, list]) => ({ sku, bags: list.reduce((t, l) => t + l.bags, 0) }))
    .toSorted((a, b) => b.bags - a.bags)
    .slice(0, n)
    .map(x => x.sku);
}`)
  ],
  code: [
    C(B('طابق كشف التوصيل مع طلباتك', 'Match the courier\'s list with your orders'), `// match.mjs    node match.mjs    our orders against the list of the courier: what agrees, and what does not
const orders = [{ id: "7", cod: 18500 }, { id: "8", cod: 9250 }, { id: "9", cod: 24000 }, { id: "10", cod: 6000 }];
const courier = [{ ref: " 7", paid: 18500 }, { ref: "9", paid: 20000 }, { ref: "10", paid: 6000 }, { ref: "77", paid: 9250 }];
const sar = halalas => (halalas / 100).toFixed(2);
const sumOf = (list, amountOf) => list.reduce((sum, x) => sum + amountOf(x), 0);

const byRef = new Map(courier.map(r => [r.ref.trim(), r]));
const rows = orders.map(o => ({ ...o, paid: byRef.get(o.id)?.paid ?? null }));
const ours = new Set(orders.map(o => o.id));

const missing = rows.filter(r => r.paid === null);
const wrong = rows.filter(r => r.paid !== null && r.paid !== r.cod);
const strangers = [...byRef].filter(([ref]) => !ours.has(ref)).map(([, r]) => r);

console.log(\`\${orders.length} orders: \${rows.length - missing.length - wrong.length} agree, \${wrong.length} with another amount, \${missing.length} missing\`);
for (const r of wrong) console.log(\`  #\${r.id}: we expect \${sar(r.cod)}, the courier says \${sar(r.paid)} (\${sar(r.paid - r.cod)})\`);
for (const r of missing) console.log(\`  #\${r.id}: not in the list of the courier, \${sar(r.cod)}\`);
for (const r of strangers) console.log(\`  "\${r.ref.trim()}": only with the courier, \${sar(r.paid)}. A wrong number?\`);
const gap = sumOf(courier, r => r.paid) - sumOf(orders, o => o.cod);
console.log(\`The courier paid \${sar(sumOf(courier, r => r.paid))} of \${sar(sumOf(orders, o => o.cod))}. Gap: \${sar(gap)}\`);`, { node: 1 })
  ],
  words: [
    W('join', 'وصل قائمتين بمفتاح مشترك', 'to connect two lists by a key that both have', 'Join the orders with the customers.'),
    W('partner', 'الطرف الآخر في الزوج', 'the other one of two', 'Order 8 has no partner in the other list.'),
    W('layer', 'طبقة', 'one level of something, over or under another', '`flat` opens one layer.'),
    W('in place', 'في مكانه، بلا نسخة', 'in the same spot, with no copy made', '`sort` changes the list in place.'),
    W('pipeline', 'صف من الخطوات، مخرج كل خطوة مدخل التالية', 'a row of steps, where each gives to the next', 'Our report is a pipeline of four steps.'),
    W('refuse', 'رفض', 'to say no to something', 'We refuse lines without a city.')
  ],
  read: [
    R('MDN: Array.prototype.flatMap()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap', 'ومنها حيلة الحذف والزيادة في خطوة واحدة.', 'With the trick of removing and adding in one step.'),
    R('MDN: Array (copying and mutating methods)', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', 'ابحث عن «mutating»: جدول يقول أي دالة تغيّر الأصل وما بديلها.', 'Look for “mutating”: a table says which method changes the original, and what to use in its place.')
  ],
  challenge: B('قارن قائمتين حقيقيتين عن الشيء نفسه: أسماء مجموعة على الهاتف وأسماء من حضروا، أو ما طلبته وما وصلك. اكتب المتفق، وما في الأولى فقط، وما في الثانية فقط. كم اسماً لم يتطابق بسبب الكتابة لا الحقيقة؟',
        'Compare two real lists about the same thing: the names of a group on your phone and the names of those who came, or what you ordered and what arrived. Write what agrees, what is only in the first, and what is only in the second. How many names did not match because of how they were written, and not because of the truth?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [[1, 2], [], [3]];\nconsole.log(a.length, a.flat().length, a.map(x => x.length).join(""));\n```', 'What does this code print?\n\n```js\nconst a = [[1, 2], [], [3]];\nconsole.log(a.length, a.flat().length, a.map(x => x.length).join(""));\n```'), ['3 3 201'], B('ثلاث قوائم فيها ثلاثة أرقام، وأطوالها 2 و0 و1.', 'There are three lists with three numbers in them, and their lengths are 2, 0 and 1.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [3, 1, 2];\nconst b = a.sort();\nb.push(9);\nconsole.log(a.length, a === b);\n```', 'What does this code print?\n\n```js\nconst a = [3, 1, 2];\nconst b = a.sort();\nb.push(9);\nconsole.log(a.length, a === b);\n```'), ['4 true'], B('‏`sort` أعادت القائمة نفسها، فالإضافة إلى `b` إضافة إلى `a`.', '`sort` gave back the same list, so adding to `b` is adding to `a`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst r = [5, -1, 8].flatMap(n => n < 0 ? [] : [n, n * 10]);\nconsole.log(r.join());\n```', 'What does this code print?\n\n```js\nconst r = [5, -1, 8].flatMap(n => n < 0 ? [] : [n, n * 10]);\nconsole.log(r.join());\n```'), ['5,50,8,80'], B('السالب أعاد قائمة فارغة فاختفى، والبقية صار كل منها اثنين.', 'The one below zero gave an empty list and is gone, and each of the others became two.'), {}),
    Q(B('‏`orders.map(o => o.items)` أعطت قائمة قوائم. ما الذي يعطي قائمة واحدة؟', '`orders.map(o => o.items)` gave a list of lists. What gives one list?'), [
      '`orders.flatMap(o => o.items)`',
      '`orders.filter(o => o.items)`',
      '`orders.map(o => [o.items])`',
      '`orders.find(o => o.items)`'
    ], B('هي `map`، وبعدها تُفتح طبقة واحدة من القوائم.', 'It is a `map` that then opens one layer of the lists.')),
    Q(B('تطابق طلباتك مع كشف التوصيل. أي سؤال يُنسى غالباً؟', 'You match your orders with the courier\'s list. Which question is mostly forgotten?'), [
      B('ما الذي عندهم وليس عندنا؟', 'what do they have that we do not?'),
      B('كم طلباً عندنا في الكشف؟', 'how many orders do we have?'),
      B('ما اسم كل عميل؟', 'what is the name of each customer?'),
      B('أي الطلبات وصلت؟', 'which of the orders arrived?')
    ], B('المرور على طلباتنا لا يرى سطراً ليس له طلب عندنا.', 'Going over our orders never sees a line that has no order with us.')),
    Q(B('صفحة الطلبات انقلب ترتيبها بعد أن أضفت تقريراً. ما السطر المشبوه؟', 'The order of the page of orders turned round after you added a report. Which line do you suspect?'), [
      '`orders.sort(…)`',
      '`orders.toSorted(…)`',
      '`orders.slice().sort(…)`',
      '`orders.filter(…).sort(…)`'
    ], B('الثلاثة الأخرى ترتّب قائمة جديدة، وهذا يرتّب الأصل.', 'The other three sort a new list, and this one sorts the original.')),
    Q(B('‏`filter(r => r.total > 100)` حذفت طلباً مبلغه `NaN`. لماذا هذا خطر؟', '`filter(r => r.total > 100)` removed an order with an amount of `NaN`. Why is that a danger?'), [
      B('اختفى سطر مكسور بلا رسالة', 'a broken line is gone without a message'),
      B('توقف البرنامج في وسطه', 'the program stopped in the middle'),
      B('صار المجموع `NaN`', 'the sum became `NaN`'),
      B('تغيّرت القائمة الأصلية', 'the original list was changed')
    ], B('التصفية لا تفرّق بين صغير ومكسور. افحص أولاً وعدّ المرفوض.', 'A filter does not tell a small one from a broken one. Check first, and count what was refused.')),
    Q(B('تقريب الضريبة لكل سطر ثم جمعها أعطى رقماً غير تقريب المجموع. ماذا تفعل؟', 'Rounding the tax of each line and adding gave another number than rounding the sum. What do you do?'), [
      B('تسأل المحاسب وتكتبه في مكان واحد', 'ask the accountant, and write it in one place'),
      B('تختار الرقم الأكبر ليكون آمناً في كل الحالات', 'take the larger number each time, so that you are always on the safe side'),
      B('تحذف التقريب من الكود كله', 'take the rounding out of the whole code'),
      B('تقرّب في المكانين معاً', 'round in both of the places')
    ], B('كلاهما ممكن، والخطر أن تفعل الفاتورة شيئاً والتقرير شيئاً آخر.', 'Both are possible, and the danger is that the invoice does one thing and the report another.')),
    O(B('برنامج يحوّل ملف نص إلى تقرير. رتّب الخطوات:', 'A program turns a text file into a report. Put the steps in order.'), [
      B('نص إلى سطور', 'the text becomes lines'),
      B('سطور إلى سجلات', 'the lines become records'),
      B('فصل الصحيح عن المرفوض', 'the good are parted from the refused'),
      B('تجميع وحساب', 'grouping, and the sums'),
      B('ترتيب ثم عرض', 'sorting, and then showing')
    ], B('كل خطوة دالة، وما يخرج منها يدخل في التي بعدها.', 'Each step is a function, and what comes out of it goes into the next one.'))
  ]
};
