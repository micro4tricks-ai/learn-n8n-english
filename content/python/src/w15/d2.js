// Python week 15, day 2 — lists and objects: map, filter, reduce, find, the traps of sort, objects, copies, missing values, JSON, and the Code node of n8n.
// Checked 2026-12-29: every example ran in jsdom and in Chromium; the drills with "input" run as an n8n Code node does ("run once for all items").
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const JS = (task, starter, check, hints, solution, opts) => Object.assign(D(task, starter, check, hints, solution, opts), { kind: 'js' });
module.exports = {
  title: B('القوائم والكائنات وعقدة Code في n8n', 'Lists, objects and the Code node of n8n'),
  goal: B('تصفي وتحوّل وتجمع وترتب قائمة سجلات بأسطر قصيرة، وتكتب بها عقدة Code في n8n بنفسك.',
    'You filter, turn, add up and sort a list of records in short lines, and write a Code node in n8n with them by yourself.'),
  learn: [
    L(B('`map` و`filter` بدلاً من القائمة المختصرة', '`map` and `filter` in place of a list comprehension'),
      B('القائمة هنا اسمها **array**، ولا توجد فيها القائمة المختصرة. مكانها دوال تمرر إليها دالة سهمية:\n\n| بايثون | JavaScript |\n|---|---|\n| `[f(x) for x in items]` | `items.map((x) => f(x))` |\n| `[x for x in items if ok(x)]` | `items.filter((x) => ok(x))` |\n| `next((x for x in items if ok(x)), None)` | `items.find((x) => ok(x))` |\n| `any(ok(x) for x in items)` | `items.some((x) => ok(x))` |\n| `all(ok(x) for x in items)` | `items.every((x) => ok(x))` |\n| `sum(x.total for x in items)` | `items.reduce((sum, x) => sum + x.total, 0)` |\n\nو`map` و`filter` تعيدان قائمة جديدة، ولا تغيران الأصلية. فتُكتبان متتاليتين: `items.filter(...).map(...)`.\n\n**`reduce`** تمر على القائمة ومعها قيمة تكبر: أول ما تأخذه الدالة ما تجمع حتى الآن، والثاني العنصر. والصفر في الآخر هو البداية، ودونه تخطئ القائمة الفارغة. ولغير الجمع البسيط، فحلقة `for...of` أوضح منها.\n\nوإذا لم تجد `find` شيئاً، فالنتيجة `undefined`.',
        'A list here is called an **array**, and it has no list comprehension. In its place there are functions that you pass an arrow function to:\n\n| Python | JavaScript |\n|---|---|\n| `[f(x) for x in items]` | `items.map((x) => f(x))` |\n| `[x for x in items if ok(x)]` | `items.filter((x) => ok(x))` |\n| `next((x for x in items if ok(x)), None)` | `items.find((x) => ok(x))` |\n| `any(ok(x) for x in items)` | `items.some((x) => ok(x))` |\n| `all(ok(x) for x in items)` | `items.every((x) => ok(x))` |\n| `sum(x.total for x in items)` | `items.reduce((sum, x) => sum + x.total, 0)` |\n\n`map` and `filter` return a new list and do not change the first one. So they are written one after the other: `items.filter(...).map(...)`.\n\n**`reduce`** goes over the list with a value that grows: the first thing the function gets is what is gathered so far, and the second is the item. The zero at the end is the start, and without it an empty list is an error. For anything but a simple sum, a `for...of` loop is clearer.\n\nIf `find` finds nothing, the result is `undefined`.'),
      `const orders = [
  { id: 1, customer: "Sara", city: "Riyadh", total: 1200 },
  { id: 2, customer: "Omar", city: "Jeddah", total: 450 },
  { id: 3, customer: "Huda", city: "Riyadh", total: 5100 },
];

const riyadh = orders.filter((o) => o.city === "Riyadh");
console.log(riyadh.map((o) => o.customer));                     // → ["Sara","Huda"]

const sum = orders.reduce((all, o) => all + o.total, 0);
console.log(sum, sum / orders.length);                          // → 6750 2250

console.log(orders.find((o) => o.id === 2).customer);           // → Omar
console.log(orders.find((o) => o.id === 99));                   // → undefined
console.log(orders.some((o) => o.total > 5000), orders.every((o) => o.total > 1000));

try { [].reduce((a, b) => a + b); } catch (error) { console.log(error.message); }
console.log(Math.max(...orders.map((o) => o.total)));           // → 5100`,
      B('`orders.map((o) => { o.total * 2 })`: كتلة دون `return`، فالقائمة كلها `undefined`. احذف القوسين المعقوفين أو اكتب `return`.', '`orders.map((o) => { o.total * 2 })`: a block with no `return`, so the whole list is `undefined`. Take out the braces, or write `return`.'),
      { run: 'js' }),
    L(B('`sort`: ثلاثة فخاخ في كلمة', '`sort`: three traps in one word'),
      B('**الفخ الأول:** `sort()` وحدها ترتب **نصوصاً**، ولو كانت أعداداً. فتصير `[100, 25, 9]` بعد الترتيب كما هي: 100 ثم 25 ثم 9.\n\n**العلاج** دالة مقارنة تأخذ عنصرين، وتعيد عدداً سالباً إذا كان الأول قبل الثاني:\n\n- أعداد من الصغير: `(a, b) => a - b`\n- من الكبير: `(a, b) => b - a`\n- نصوص: `(a, b) => a.localeCompare(b, "ar")`، وهي ترتب العربية ترتيباً صحيحاً، ومنها الهمزات.\n- بحقلين: `(a, b) => b.total - a.total || a.name.localeCompare(b.name)`. إذا تساوى الأول فالفرق 0، و0 خاطئ، فينتقل إلى الثاني.\n\n**الفخ الثاني:** `sort` **تغير القائمة نفسها**، مثل `list.sort()` في بايثون، لكنها تعيدها أيضاً، فتظن أنها نسخة. ونظير `sorted()` هو `toSorted()`.\n\n**الفخ الثالث:** دالة مقارنة تعيد `true` أو `false`، مثل `(a, b) => a > b`. لا ترتب شيئاً، ولا تخطئ. يجب أن يكون الناتج عدداً.',
        '**The first trap:** `sort()` by itself sorts as **text**, even for numbers. So `[100, 25, 9]` stays as it is after the sort: 100, then 25, then 9.\n\n**The cure** is a function that compares two items, and returns a negative number if the first comes before the second:\n\n- numbers from the small: `(a, b) => a - b`\n- from the big: `(a, b) => b - a`\n- text: `(a, b) => a.localeCompare(b, "ar")`, which puts Arabic in its right order, the hamza letters too.\n- by two fields: `(a, b) => b.total - a.total || a.name.localeCompare(b.name)`. If the first is the same the difference is 0, a 0 is false, and it moves on to the second.\n\n**The second trap:** `sort` **changes the list itself**, as `list.sort()` does in Python, but it also returns it, so you take it for a copy. What matches `sorted()` is `toSorted()`.\n\n**The third trap:** a compare function that returns `true` or `false`, such as `(a, b) => a > b`. It sorts nothing and raises no error. The result has to be a number.'),
      `console.log([100, 25, 9].sort());                        // → [100,25,9]
console.log([100, 25, 9].sort((a, b) => a - b));         // → [9,25,100]
console.log([9, 100, 25].sort((a, b) => a > b));         // → [9,100,25]

const totals = [450, 5100, 1200];
const sorted = totals.toSorted((a, b) => b - a);
console.log(totals, sorted);                             // → [450,5100,1200] [5100,1200,450]
totals.sort((a, b) => b - a);
console.log(totals);                                     // the list itself has changed

const names = ["هدى", "إبراهيم", "أيمن", "بدر"];
console.log(names.toSorted().join(" "));
console.log(names.toSorted((a, b) => a.localeCompare(b, "ar")).join(" "));

const rows = [{ n: "B", t: 5 }, { n: "A", t: 5 }, { n: "C", t: 9 }];
rows.sort((a, b) => b.t - a.t || a.n.localeCompare(b.n));
console.log(rows.map((r) => r.n).join(""));              // → CAB`,
      B('ترتيب قائمة وصلتك من جزء آخر بـ `sort`، فيتغير ترتيبها هناك أيضاً. استعمل `toSorted`، أو انسخها أولاً: `[...list].sort(...)`.', 'Sorting with `sort` a list that came from another part, so its order changes there too. Use `toSorted`, or copy it first: `[...list].sort(...)`.'),
      { run: 'js' }),
    L(B('الكائن: القاموس بصورته الأخرى', 'The object: a dictionary in another form'),
      B('الكائن يشبه قاموس بايثون، والمفتاح يُكتب دون علامتي نص: `{ id: 7, city: "Abha" }`. وتقرؤه بنقطة: `order.city`. وإذا كان اسم الحقل في متغير أو فيه مسافة، فبالأقواس: `order[field]` و`order["due date"]`.\n\n**المرور عليه:** `Object.keys(o)` و`Object.values(o)` و`Object.entries(o)`، والأخيرة أزواج: `for (const [key, value] of Object.entries(o))`. وبالعكس: `Object.fromEntries(pairs)`.\n\n**الفك** يأخذ حقولاً بأسمائها: `const { city, total = 0 } = order;`\n\n**النقاط الثلاث `...`** تفرد كائناً أو قائمة داخل آخر، فتنسخ وتغير في سطر: `{ ...order, status: "paid" }`. والمكتوب **بعدها** يغلب ما قبله.\n\n**النسخة سطحية:** القائمة التي بداخل الكائن هي نفسها في الاثنين. للنسخ حتى العمق: `structuredClone(order)`.\n\n**التجميع** كما في بايثون: قاموس يبدأ فارغاً، و`totals[o.city] = (totals[o.city] ?? 0) + o.total`.',
        'An object is like a dictionary in Python, with keys written without quotes: `{ id: 7, city: "Abha" }`. You read it with a dot: `order.city`. If the name of the field is in a variable, or has a space, use brackets: `order[field]` and `order["due date"]`.\n\n**Going over it:** `Object.keys(o)`, `Object.values(o)` and `Object.entries(o)`, the last as pairs: `for (const [key, value] of Object.entries(o))`. The other way: `Object.fromEntries(pairs)`.\n\n**Taking it apart** picks fields by name: `const { city, total = 0 } = order;`\n\n**The three dots `...`** spread an object or a list inside another, so you copy and change in one line: `{ ...order, status: "paid" }`. What is written **after** them wins over what is before.\n\n**The copy is shallow:** a list inside the object is the same one in both. To copy all the way down: `structuredClone(order)`.\n\n**Grouping** is as in Python: a dictionary that starts empty, and `totals[o.city] = (totals[o.city] ?? 0) + o.total`.'),
      `const order = { id: 7, city: "Abha", items: ["Pen"], "due date": "2026-10-05" };
console.log(order.city, order["due date"]);               // → Abha 2026-10-05

const field = "city";
console.log(order[field], order.field);                   // → Abha undefined

const { id, total = 0 } = order;
console.log(id, total);                                   // → 7 0

const paid = { ...order, status: "paid", city: "Jeddah" };
console.log(order.city, paid.city, paid.status);          // → Abha Jeddah paid

paid.items.push("Paper");                                 // the list inside is shared
console.log(order.items);                                 // → ["Pen","Paper"]
const deep = structuredClone(order);
deep.items.push("Stapler");
console.log(order.items.length, deep.items.length);       // → 2 3

const totals = {};
for (const o of [{ c: "Riyadh", t: 5 }, { c: "Abha", t: 2 }, { c: "Riyadh", t: 3 }]) {
  totals[o.c] = (totals[o.c] ?? 0) + o.t;
}
for (const [city, sum] of Object.entries(totals)) console.log(city + ": " + sum);`,
      B('المفاتيح التي تشبه أعداداً صحيحة تُرتب من الصغير أولاً، مهما كان ترتيب إضافتها: `{ 30: "a", 4: "b" }` تمر على 4 أولاً. إذا كان الترتيب مهماً فاستعمل قائمة.', 'Keys that look like whole numbers come first, from the small up, in whatever order you added them: `{ 30: "a", 4: "b" }` gives 4 first. If the order matters, use a list.'),
      { run: 'js' }),
    L(B('ما قد يكون ناقصاً، و JSON', 'What may be missing, and JSON'),
      B('بيانات الخدمات فيها حقول ناقصة دائماً، والسطر `order.customer.address.city` يتوقف عند أول ناقص. العلامة **`?.`** تسأل قبل أن تدخل:\n\n`order.customer?.address?.city ?? "unknown"`\n\nإذا كان ما قبلها `null` أو `undefined` تتوقف وتعيد `undefined`، ثم تضع `??` البديل. وللقائمة: `items?.[0]`.\n\n**ولا تضعها في كل مكان.** حقل يجب أن يكون موجوداً، ككود الطلب، تريد له خطأً واضحاً لا `undefined` صامتة تصل إلى التقرير.\n\n**JSON** اسمه من هذه اللغة: `JSON.parse(text)` مثل `json.loads`، و`JSON.stringify(value, null, 2)` مثل `json.dumps(value, indent=2)`. والعربية تبقى كما هي دون خيار.\n\nوما لا يعرفه JSON:\n\n- `undefined`: الحقل **يُحذف**.\n- `NaN`: تصير `null`.\n- التاريخ: يصير نصاً بتوقيت UTC، ولا يعود تاريخاً عند القراءة.\n\nوالنص الخاطئ يرفع `SyntaxError`، فضعه في `try` إذا جاء من خارج برنامجك.',
        'The data of services always has missing fields, and the line `order.customer.address.city` stops at the first one. The sign **`?.`** asks before it goes in:\n\n`order.customer?.address?.city ?? "unknown"`\n\nIf what is before it is `null` or `undefined`, it stops and gives `undefined`, and then `??` puts the other value. For a list: `items?.[0]`.\n\n**Do not put it everywhere.** For a field that has to be there, such as the number of the order, you want a clear error and not a silent `undefined` that gets to the report.\n\n**JSON** has its name from this language: `JSON.parse(text)` is `json.loads`, and `JSON.stringify(value, null, 2)` is `json.dumps(value, indent=2)`. Arabic stays as it is with no option.\n\nWhat JSON does not know:\n\n- `undefined`: the field is **dropped**.\n- `NaN`: becomes `null`.\n- a date: becomes a text in UTC time, and is not a date again when it is read.\n\nA wrong text raises a `SyntaxError`, so put it in a `try` if it came from outside your program.'),
      `const orders = [
  { id: 1, customer: { name: "Sara", address: { city: "Riyadh" } }, items: ["Pen"] },
  { id: 2, customer: { name: "Omar" }, items: [] },
  { id: 3, customer: null },
];
for (const o of orders) {
  console.log(o.id, o.customer?.address?.city ?? "unknown", o.items?.[0] ?? "-");
}

console.log(JSON.stringify({ a: undefined, b: NaN, c: null, d: "سارة" }));   // → {"b":null,"c":null,"d":"سارة"}
console.log(JSON.stringify({ at: new Date(Date.UTC(2026, 8, 30, 21, 30)) }));

const back = JSON.parse('{"id": 7, "tags": ["new", "vip"]}');
console.log(back.tags.length, JSON.stringify(back, null, 2).split("\\n").length);

for (const text of ['{"ok": true}', "{'ok': true}", "<html>"]) {
  try {
    console.log(JSON.parse(text).ok);
  } catch (error) {
    console.log(error.name);
  }
}`,
      B('الشهر في `new Date(2026, 8, 30)` يبدأ من الصفر، فالرقم 8 هو سبتمبر. وهذا من أشهر أخطاء اللغة. اكتب التاريخ نصاً: `new Date("2026-09-30T21:30:00Z")`.', 'The month in `new Date(2026, 8, 30)` starts from zero, so 8 is September. It is one of the best known mistakes of the language. Write the date as text: `new Date("2026-09-30T21:30:00Z")`.'),
      { run: 'js' }),
    L(B('عقدة Code في n8n', 'The Code node of n8n'),
      B('كل ما تعلمته اليوم يعمل في n8n كما هو. عقدة **Code** تأخذ العناصر وتعيد عناصر، ولكل عنصر صورة ثابتة: `{ json: { ... } }`.\n\n**الوضع الأول: Run Once for All Items.** الكود يعمل مرة، والعناصر كلها أمامه:\n\n- `$input.all()` القائمة كلها.\n- `$input.first().json` بيانات العنصر الأول.\n- وتعيد قائمة: `return [{ json: { total } }];`\n\n**الوضع الثاني: Run Once for Each Item.** يعمل لكل عنصر وحده، والبيانات في `$json`، وتعيد عنصراً واحداً.\n\n**متى تكتبها؟** عندما يحتاج العمل إلى أربع عقد أو خمس: تجميع بحقلين، أو صف من كل طلب لكل صنف، أو نص رسالة طويل. أما تصفية بشرط واحد أو تغيير اسم حقل، فعقد Filter وEdit Fields أوضح لمن يفتح المسار بعدك.\n\nوفي المثال صنعنا `$input` بأنفسنا، لتجرب الكود هنا قبل أن تلصقه. وهذه طريقة جيدة للعمل: جرّب خارج n8n ببيانات صغيرة، ثم انقل.\n\nوالتمارين الثلاثة الأخيرة اليوم كود عقدة حقيقي.',
        'Everything you learned today works in n8n as it is. The **Code** node takes items and gives back items, and each item has a fixed form: `{ json: { ... } }`.\n\n**The first mode: Run Once for All Items.** The code runs once, with all of the items before it:\n\n- `$input.all()` is the whole list.\n- `$input.first().json` is the data of the first item.\n- You return a list: `return [{ json: { total } }];`\n\n**The second mode: Run Once for Each Item.** It runs for each item alone, with the data in `$json`, and you return one item.\n\n**When do you write it?** When the work needs four or five nodes: a grouping by two fields, a row for each product of each order, or a long message text. For one condition or a new name of a field, the Filter and Edit Fields nodes are clearer for who opens the workflow after you.\n\nIn the example we made the `$input` ourselves, so you can try the code here before you paste it. It is a good way to work: try outside n8n with small data, then move it.\n\nThe last three drills of today are the code of a real node.'),
      `// a small stand-in for n8n, to try the code here
const $input = { all: () => [
  { json: { id: 1, city: "Riyadh", items: [{ sku: "PEN", qty: 10 }, { sku: "PAP", qty: 2 }] } },
  { json: { id: 2, city: "Jeddah", items: [{ sku: "PEN", qty: 5 }] } },
  { json: { id: 3, city: "Riyadh", items: [] } },
] };

function code() {
  // ---- from here to the end goes into the node ----
  const rows = [];
  for (const { json: order } of $input.all()) {
    for (const item of order.items ?? []) {
      rows.push({ json: { order: order.id, city: order.city, ...item } });
    }
  }
  return rows;
  // ---- the end ----
}

for (const row of code()) console.log(JSON.stringify(row.json));
console.log(code().every((item) => "json" in item));      // → true`,
      B('إعادة بيانات في صورة لا تقبلها العقدة، كقائمة نصوص `return ["a", "b"]`. العنصر كائن دائماً، والبيانات داخل `json`.', 'Returning data in a form that the node does not accept, such as a list of texts, `return ["a", "b"]`. An item is always an object, with the data inside `json`.'),
      { run: 'js' })
  ],
  practice: [
    P('في Console اكتب `[10, 9, 1].sort()`، ثم أصلحها بدالة مقارنة.', 'In the Console write `[10, 9, 1].sort()`, and then repair it with a compare function.', '`[1, 10, 9]` ثم `[1, 9, 10]`.', '`[1, 10, 9]` and then `[1, 9, 10]`.'),
    P('خذ ثلاثة أسطر من القوائم المختصرة في برامجك، واكتبها بـ `filter` و`map`.', 'Take three list comprehensions from your programs, and write them with `filter` and `map`.', 'الترتيب ينعكس: في بايثون التحويل قبل الشرط، وهنا التصفية أولاً.', 'The order turns around: in Python the change comes before the condition, and here you filter first.'),
    P('افتح في المتصفح `https://dummyjson.com/products?limit=5`، وانسخ النص إلى Console: `const data = {...}`، ثم أخرج أسماء المنتجات التي سعرها فوق 10.', 'Open `https://dummyjson.com/products?limit=5` in the browser, and copy the text into the Console: `const data = {...}`, then get the names of the products over 10.', 'سطر واحد: `data.products.filter((p) => p.price > 10).map((p) => p.title)`.', 'One line: `data.products.filter((p) => p.price > 10).map((p) => p.title)`.'),
    P('اكتب في Console `console.table(data.products, ["title", "price"])`.', 'In the Console write `console.table(data.products, ["title", "price"])`.', 'جدول مرتب، وتضغط عنوان العمود فيترتب. أداة ممتازة للنظر في البيانات.', 'A neat table, sorted when you press the head of a column. An excellent tool for looking at data.'),
    P('في n8n أضف عقدة Code بعد Manual Trigger، واكتب `return [{ json: { a: 1 } }, { json: { a: 2 } }];`.', 'In n8n add a Code node after a Manual Trigger, and write `return [{ json: { a: 1 } }, { json: { a: 2 } }];`.', 'عنصران في النتيجة. أضف بعدها عقدة Code أخرى تجمع `a`.', 'Two items in the result. Add another Code node after it that adds up `a`.'),
    P('الصق كود الدرس الخامس في عقدة Code، ومعه بيانات صغيرة من عقدة قبلها.', 'Paste the code of lesson 5 into a Code node, with small data from a node before it.', 'صف لكل صنف، ومعه رقم الطلب والمدينة.', 'A row for each product, with the number of the order and the city.')
  ],
  drills: [
    JS(B('اكتب `topCustomers(orders, n)`: تعيد أسماء أكبر `n` عملاء بمجموع `total`، من الكبير. وعند التساوي حسب الاسم أبجدياً. ولا تغير القائمة التي وصلتك.', 'Write `topCustomers(orders, n)`: it returns the names of the `n` biggest customers by the sum of their `total`, from the big. When equal, by name from A. Do not change the list that you were given.'),
      'function topCustomers(orders, n) {\n  return orders.sort().slice(0, n);\n}\n',
      { test: 'const list = [{ customer: "Omar", total: 90 }, { customer: "Sara", total: 100 }, { customer: "Omar", total: 910 }, { customer: "Adel", total: 100 }];\nconst before = JSON.stringify(list);\nexpect(topCustomers(list, 2), ["Omar", "Adel"], "top 2");\nexpect(topCustomers(list, 9), ["Omar", "Adel", "Sara"], "more than there are");\nexpect(topCustomers([], 3), [], "none");\nexpect(JSON.stringify(list), before, "the list you were given");' },
      [B('اجمع أولاً في كائن: `sums[o.customer] = (sums[o.customer] ?? 0) + o.total`.', 'First add up in an object: `sums[o.customer] = (sums[o.customer] ?? 0) + o.total`.'), B('ثم رتب `Object.entries(sums)`، وكل زوج فيها اسم ومجموع.', 'Then sort `Object.entries(sums)`, where each pair is a name and a sum.')],
      'function topCustomers(orders, n) {\n  const sums = {};\n  for (const o of orders) sums[o.customer] = (sums[o.customer] ?? 0) + o.total;\n  return Object.entries(sums)\n    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))\n    .slice(0, n)\n    .map(([name]) => name);\n}\n'),
    JS(B('اكتب `cityOf(order)`: تعيد مدينة العميل من `order.customer.address.city`، أو `"unknown"` إذا نقص أي جزء أو كانت المدينة نصاً فارغاً. ولا تتوقف أبداً.', 'Write `cityOf(order)`: it returns the city of the customer from `order.customer.address.city`, or `"unknown"` if any part is missing or the city is an empty text. It never stops with an error.'),
      'function cityOf(order) {\n  return order.customer.address.city;\n}\n',
      { test: 'expect(cityOf({ customer: { address: { city: "Abha" } } }), "Abha");\nfor (const o of [{ customer: { address: { city: "" } } }, { customer: { address: null } }, { customer: null }, {}, null]) expect(cityOf(o), "unknown", JSON.stringify(o));' },
      [B('`?.` بعد كل جزء قد ينقص، ومنها `order` نفسه.', '`?.` after each part that may be missing, `order` itself too.'), B('النص الفارغ لا تمسكه `??`. هنا مكان `||`.', 'An empty text is not caught by `??`. This is a place for `||`.')],
      'function cityOf(order) {\n  return order?.customer?.address?.city || "unknown";\n}\n'),
    JS(B('كود عقدة (Run Once for All Items): أعد العناصر التي `status` فيها `"paid"` فقط، ومع كل منها حقل جديد `vat` هو 15% من `total` مقرباً إلى خانتين. وباقي الحقول كما هي.', 'The code of a node (Run Once for All Items): return only the items whose `status` is `"paid"`, each with a new field `vat`, which is 15% of `total` rounded to two decimals. The other fields stay as they are.'),
      'const items = $input.all();\nreturn items;\n',
      { test: 'expect(result.map((i) => i.json), [{ id: 1, status: "paid", total: 99.99, vat: 15 }, { id: 3, status: "paid", total: 10, vat: 1.5 }]);' },
      [B('كل عنصر `{ json: {...} }`، فالشرط على `item.json.status`.', 'Each item is `{ json: {...} }`, so the condition is on `item.json.status`.'), B('`{ json: { ...item.json, vat } }`', '`{ json: { ...item.json, vat } }`')],
      'return $input.all()\n  .filter((item) => item.json.status === "paid")\n  .map((item) => ({\n    json: { ...item.json, vat: Math.round(item.json.total * 0.15 * 100) / 100 },\n  }));\n',
      { input: [{ json: { id: 1, status: 'paid', total: 99.99 } }, { json: { id: 2, status: 'open', total: 50 } }, { json: { id: 3, status: 'paid', total: 10 } }] }),
    JS(B('كود عقدة: حوّل الطلبات إلى عنصر واحد لكل مدينة: `city` و`orders` (عددها) و`total` (مجموعها)، مرتبة من المجموع الأكبر. والمدينة الناقصة تُكتب `"unknown"`.', 'The code of a node: turn the orders into one item for each city: `city`, `orders` (how many) and `total` (their sum), sorted from the biggest total. A missing city is written `"unknown"`.'),
      'const groups = {};\nreturn Object.values(groups).map((json) => ({ json }));\n',
      { test: 'expect(result.map((i) => i.json), [{ city: "Jeddah", orders: 1, total: 900 }, { city: "Riyadh", orders: 2, total: 350 }, { city: "unknown", orders: 1, total: 40 }]);' },
      [B('`const city = json.city || "unknown";` ثم `groups[city] ??= { city, orders: 0, total: 0 };`', '`const city = json.city || "unknown";` and then `groups[city] ??= { city, orders: 0, total: 0 };`'), B('العلامة `??=` تضع القيمة إذا لم تكن موجودة.', 'The sign `??=` sets the value if it is not there.')],
      'const groups = {};\nfor (const { json } of $input.all()) {\n  const city = json.city || "unknown";\n  groups[city] ??= { city, orders: 0, total: 0 };\n  groups[city].orders += 1;\n  groups[city].total += json.total;\n}\nreturn Object.values(groups)\n  .sort((a, b) => b.total - a.total)\n  .map((json) => ({ json }));\n',
      { input: [{ json: { city: 'Riyadh', total: 100 } }, { json: { city: 'Jeddah', total: 900 } }, { json: { total: 40 } }, { json: { city: 'Riyadh', total: 250 } }] }),
    JS(B('كود عقدة: ابنِ رسالة واحدة في حقل `text`. أول سطر `Late orders: N`، ثم سطر لكل طلب `days` فيه أكبر من 7: `#ID customer (D days)`، من الأكثر تأخراً. وإذا لم يوجد متأخر، فأعد **قائمة فارغة**، حتى لا تُرسل رسالة.', 'The code of a node: build one message in a field `text`. The first line is `Late orders: N`, then a line for each order whose `days` is over 7: `#ID customer (D days)`, from the latest. If there are none, return **an empty list**, so that no message is sent.'),
      'const late = $input.all();\nreturn [{ json: { text: "Late orders: " + late.length } }];\n',
      { test: 'expect(result, [{ json: { text: "Late orders: 2\\n#4 Omar (12 days)\\n#1 Sara (9 days)" } }], "the message");' },
      [B('`.map((i) => i.json)` أولاً يجعل ما بعدها أقصر.', '`.map((i) => i.json)` first makes what follows shorter.'), B('`["first", ...lines].join("\\n")`', '`["first", ...lines].join("\\n")`')],
      'const late = $input.all()\n  .map((item) => item.json)\n  .filter((o) => o.days > 7)\n  .sort((a, b) => b.days - a.days);\n\nif (!late.length) return [];\n\nconst lines = late.map((o) => `#${o.id} ${o.customer} (${o.days} days)`);\nreturn [{ json: { text: [`Late orders: ${late.length}`, ...lines].join("\\n") } }];\n',
      { input: [{ json: { id: 1, customer: 'Sara', days: 9 } }, { json: { id: 2, customer: 'Huda', days: 7 } }, { json: { id: 4, customer: 'Omar', days: 12 } }] })
  ],
  code: [
    C(B('دوال القوائم التي تحتاجها', 'The list functions that you need'), `const n = [5, 3, 8, 3];

console.log(n.includes(8), n.indexOf(3), n.at(-1));           // → true 1 3
console.log(n.slice(1, 3), n.concat([1]), [...n, 1]);         // new lists
console.log([...new Set(n)]);                                 // → [5,3,8]
console.log(n.toSorted((a, b) => a - b), n.toReversed());     // new lists, n is as it was

const copy = [...n];
copy.push(9);            // adds at the end
copy.pop();              // takes the last
copy.unshift(0);         // adds at the start
copy.splice(1, 2);       // from place 1 take out 2
console.log(copy);                                            // → [0,8,3]

console.log([[1, 2], [3]].flat(), [1, 2].flatMap((x) => [x, x * 10]));
console.log(Array.from({ length: 5 }, (_, i) => i + 1));      // → [1,2,3,4,5]
console.log("a,b,,c".split(",").filter(Boolean));             // → ["a","b","c"]`, { run: 'js' }),
    C(B('ربط قائمتين بمفتاح', 'Joining two lists by a key'), `const customers = [{ id: 7, name: "Sara" }, { id: 9, name: "Omar" }];
const orders = [{ id: 1, customerId: 9, total: 450 }, { id: 2, customerId: 5, total: 80 }];

// a Map is a dictionary that keeps the type of its keys and the order you added them in
const byId = new Map(customers.map((c) => [c.id, c]));

const rows = orders.map((o) => ({ ...o, name: byId.get(o.customerId)?.name ?? "not found" }));
for (const r of rows) console.log(r.id, r.name, r.total);

// and what has no match, before it gets lost in a report
console.log(orders.filter((o) => !byId.has(o.customerId)).map((o) => o.id));   // → [2]`, { run: 'js' })
  ],
  words: [
    W('array', 'القائمة في JavaScript', 'a list in JavaScript', 'orders is an array of objects.'),
    W('object', 'أزواج مفتاح وقيمة، مثل القاموس في بايثون', 'pairs of a key and a value, like a dictionary in Python', 'An object with the fields id and city.'),
    W('to filter', 'أن تبقي ما يحقق شرطاً فقط', 'to keep only what meets a condition', 'Filter the paid orders.'),
    W('to map', 'أن تصنع من كل عنصر عنصراً جديداً', 'to make a new item from each item', 'Map each order to a row.'),
    W('compare function', 'دالة تقول أي العنصرين يأتي أولاً', 'a function that says which of two items comes first', 'Sort numbers with a compare function.'),
    W('spread', 'العلامة ... التي تفرد قائمة أو كائناً داخل آخر', 'the sign ... that opens a list or an object inside another', 'Use spread to copy an object.'),
    W('to reduce', 'أن تجمع قائمة كلها في قيمة واحدة', 'to bring a whole list down to one value', 'Reduce the totals to one sum.')
  ],
  read: [
    R('MDN: Array', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', 'كل دوال القوائم، ومنها جدول يفرق ما يغير القائمة عما يعيد نسخة.', 'All of the list functions, with a table of which change the list and which return a copy.'),
    R('n8n docs: Code node', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/', 'الوضعان، وما هو متاح داخل العقدة.', 'The two modes, and what is there inside the node.')
  ],
  challenge: B('خذ ملف الطلبات من مشروع الأسبوع الماضي، وحوّله إلى JSON ببايثون، ثم اكتب في JavaScript الأرقام نفسها التي حسبتها اللوحة: المجموع والمتوسط وأكبر عميل ومجموع كل مدينة. يجب أن تتطابق الأرقام مع بايثون إلى الهللة. وإذا اختلفت، فابحث عن السبب في التقريب قبل غيره.',
    'Take the orders file of last week’s project, turn it into JSON with Python, and then write in JavaScript the same figures that the dashboard worked out: the total, the average, the biggest customer and the sum of each city. The figures must match Python to the halala. If they do not, look for the cause in the rounding first.'),
  quiz: [
    Q(B('ما ناتج `[10, 9, 1].sort()`؟', 'What does `[10, 9, 1].sort()` give?'), ['[1, 10, 9]', '[1, 9, 10]', '[10, 9, 1]', B('خطأ في النوع', 'A type error')], B('ترتيب نصوص: `"10"` قبل `"9"`. مرر `(a, b) => a - b`.', 'It sorts as text: `"10"` is before `"9"`. Pass `(a, b) => a - b`.')),
    Q(B('رتبت نسخة بـ `const s = list.sort(...)`، فتغيرت `list` أيضاً. لماذا؟', 'You sorted a copy with `const s = list.sort(...)`, and `list` changed too. Why?'), [B('`sort` تغير القائمة نفسها وتعيدها', '`sort` changes the list itself and returns it'), B('`const` تربط الاسمين معاً دائماً', '`const` always ties the two names together'), B('دالة المقارنة خاطئة فأعادت الأصل', 'The compare function was wrong, so it gave back the first'), B('القائمة فيها كائنات لا أعداد', 'The list has objects and not numbers')], B('فالاسمان لقائمة واحدة. النسخة المرتبة من `toSorted`.', 'So the two names are of one list. `toSorted` gives a sorted copy.')),
    Q(B('`orders.map((o) => { o.id })` ماذا تعطي؟', 'What does `orders.map((o) => { o.id })` give?'), [B('قائمة كلها `undefined`', 'A list full of `undefined`'), B('قائمة بأرقام الطلبات', 'A list of the order numbers'), B('قائمة فارغة دائماً', 'Always an empty list'), B('القائمة الأولى كما هي', 'The first list as it was')], B('الأقواس المعقوفة كتلة، ولا `return` فيها. احذفها أو أضف `return`.', 'The braces are a block with no `return`. Take them out, or add a `return`.')),
    Q(B('تريد نسخة من `order` بحالة جديدة. أي سطر صحيح؟', 'You want a copy of `order` with a new status. Which line is right?'), ['{ ...order, status: "paid" }', '{ status: "paid", ...order }', 'order.status = "paid"', '[...order, "paid"]'], B('ما يأتي أخيراً يغلب. وفي الثاني تعود الحالة القديمة فوق الجديدة.', 'What comes last wins. In the second, the old status goes over the new one.')),
    Q(B('أي سطر يعطي المدينة أو `"unknown"` ولا يتوقف إذا كان العميل `null`؟', 'Which line gives the city or `"unknown"`, and does not stop when the customer is `null`?'), ['o.customer?.city ?? "unknown"', 'o.customer.city ?? "unknown"', 'o?.customer.city || "unknown"', 'o.customer.city?.unknown'], B('السؤال `?.` يجب أن يكون بعد الجزء الذي قد ينقص، وهو `customer`.', 'The `?.` has to come after the part that may be missing, which is `customer`.')),
    Q(B('عقدة Code في وضع All Items. ماذا تعيد؟', 'A Code node in All Items mode. What do you return?'), [B('قائمة، كل عنصر فيها `{ json: {...} }`', 'A list whose items are `{ json: {...} }`'), B('نصاً واحداً فيه JSON لكل البيانات', 'One text with the JSON of all the data'), B('لا شيء، فالعقدة تأخذ ما طبعته', 'Nothing, the node takes what you print'), B('قائمة نصوص مفصولة بفواصل', 'A list of texts with commas between')], B('والقائمة الفارغة تعني أن ما بعد العقدة لا يعمل، وهذا مفيد لرسالة لا تريدها كل يوم.', 'An empty list means that what comes after the node does not run, which is useful for a message you do not want every day.')),
    T(B('ما الدالة التي تعيد أول عنصر يحقق شرطاً؟ الكلمة وحدها.', 'Which function returns the first item that meets a condition? The word alone.'), ['find', 'find()', '.find', '.find()'], B('وتعيد `undefined` إذا لم تجد، بينما تعيد `filter` قائمة دائماً.', 'It returns `undefined` if there is none, while `filter` always returns a list.')),
    T(B('ما ناتج `JSON.stringify({ a: undefined, b: 1 })`؟', 'What does `JSON.stringify({ a: undefined, b: 1 })` give?'), ['{"b":1}', "'{\"b\":1}'", '{"b": 1}'], B('الحقل الذي قيمته `undefined` يُحذف. ولو كانت `null` لبقي.', 'A field whose value is `undefined` is dropped. With `null` it would stay.'), null, 'js:console.log(JSON.stringify({ a: undefined, b: 1 }))'),
    O(B('رتّب خطوات «أكبر ثلاثة عملاء» من قائمة الطلبات.', 'Put in order the steps of “the three biggest customers” from the list of orders.'), [B('اجمع لكل عميل في كائن', 'Add up for each customer in an object'), B('حوّل الكائن إلى أزواج', 'Turn the object into pairs'), B('رتب الأزواج بالمجموع', 'Sort the pairs by the sum'), B('خذ أول ثلاثة', 'Take the first three')], B('ولو أخذت الثلاثة قبل الجمع لأخذت أكبر الطلبات لا أكبر العملاء.', 'If you took the three before adding up, you would get the biggest orders and not the biggest customers.'))
  ]
};
