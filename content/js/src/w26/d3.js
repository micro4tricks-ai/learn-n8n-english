// JavaScript week 26, day 3 — types from values: keyof, the type of a field, typeof from a table, why Object.keys gives text, and two parameters that belong together.
// Checked 2027-01-02: TypeScript handbook (keyof, typeof, indexed access); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أنواع من القيم', 'Types from values'),
  goal: B('تكتب دالة تقبل أسماء الحقول الصحيحة وحدها، وتأخذ نوع حقل أو عنصر، وتشتق نوعاً من جدول، وتعرف لماذا تعطي `Object.keys` نصوصاً، وتربط وسيطين ببعضهما.',
        'You write a function that takes only the right names of fields, take the type of a field or an item, derive a type from a table, know why `Object.keys` gives texts, and link two parameters.'),
  learn: [
    L(B('‏`keyof`: أسماء الحقول نوع', '`keyof`: the names of the fields are a type'),
      B('كتبت هدى دالة ترتّب أي قائمة حسب أي حقل: ‏`sortBy(orders, "total")`. ونوع الوسيط الثاني `string`. فكتب سامي `sortBy(orders, "totl")`.\n\nلا رسالة، ولا خطأ عند التشغيل. ‏`order["totl"]` هي `undefined` في كل سطر، والمقارنة بين `undefined` و`undefined` لا تغيّر شيئاً. فبقيت القائمة كما كانت، وظنها الجميع مرتبة.\n\n`string` واسعة جداً: فيها كل نص في العالم. ونحن نريد **أسماء حقول هذا النوع وحدها**:\n\n`type Field = keyof Order;`  وهي `"id" | "customer" | "total"`.\n\n‏`keyof` تأخذ نوعاً، وتعطي اتحاد أسماء حقوله. ومع النوع العام تعمل على أي قائمة:\n\n`function sortBy<T>(items: readonly T[], key: keyof T): T[]`\n\nتعرف TypeScript نوع `T` من القائمة، ثم تفحص الاسم. وفي المحرر تظهر لك الأسماء وأنت تكتب.\n\n**وتضيّق حسب نوع القيمة أحياناً.** الجمع `sumBy` لا معنى له على حقل نصي. غداً سترى كيف تأخذ الحقول الرقمية وحدها. واليوم تكفي حيلة أبسط: بدل اسم الحقل خذ دالة، ‏`sumBy(orders, order => order.total)`. وهي أوضح في كثير من الأحيان.',
        'Huda wrote a function that sorts any list by any field: `sortBy(orders, "total")`. The type of the second parameter was `string`. And Sami wrote `sortBy(orders, "totl")`.\n\nThere was no message, and no error when it ran. `order["totl"]` is `undefined` in each line, and comparing `undefined` with `undefined` changes nothing. So the list stayed as it was, and everybody thought that it was sorted.\n\n`string` is far too wide: every text in the world is in it. What we want is **only the names of the fields of this type**:\n\n`type Field = keyof Order;`, which is `"id" | "customer" | "total"`.\n\n`keyof` takes a type, and gives the union of the names of its fields. Together with a generic type it works for any list:\n\n`function sortBy<T>(items: readonly T[], key: keyof T): T[]`\n\nTypeScript learns `T` from the list, and then checks the name. And the editor shows you the names while you write.\n\n**Sometimes the type of the value matters too.** A `sumBy` makes no sense for a field with text. Tomorrow you will see how to take only the fields with numbers. For today a simpler trick is enough: take a function in place of the name of a field, `sumBy(orders, order => order.total)`. It is often clearer too.'),
      `type Order = { id: string; customer: string; total: number };
const orders: Order[] = [
  { id: "MK-2", customer: "Reem", total: 184 },
  { id: "MK-1", customer: "Fahad", total: 92 },
  { id: "MK-3", customer: "Maha", total: 276 },
];

const loose = (items: any[], key: string) => [...items].sort((a, b) => a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0);
console.log(loose(orders, "totl").map(order => order.total).join(" "));       // not sorted, and nobody says so

function sortBy<T>(items: readonly T[], key: keyof T): T[] {
  return [...items].sort((a, b) => a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0);
}
console.log(sortBy(orders, "total").map(order => order.total).join(" "));
console.log(sortBy(orders, "customer").map(order => order.customer).join(" "));

const field: keyof Order = "id";
console.log(sortBy(orders, field)[0]?.id);
sortBy(orders, "totl");`,
      B('قائمة «الأقدم أولاً» لطلبات الشحن رُتّبت بحقل أُعيدت تسميته من `at` إلى `createdAt`. بقي أقدم طلب في آخر القائمة أربعة أيام.', 'The list “oldest first” for the couriers was sorted by a field that had been renamed from `at` to `createdAt`. The oldest order stayed at the end of the list for four days.'), { run: 'ts', err: 1 }),
    L(B('نوع حقل واحد', 'The type of one field'),
      B('كتبت الأسبوع الماضي `Payment["kind"]` وقلنا: الأسبوع القادم نشرحها. ها هي.\n\nالقيمة `order["total"]` تعطيك ما في الحقل. والنوع `Order["total"]` يعطيك **نوع** ما في الحقل: ‏`number`. القوس نفسه، لكن في مكان الأنواع.\n\n| تكتب | تحصل على |\n|---|---|\n| ‏`Order["total"]` | نوع الحقل `total` |\n| ‏`Order["items"][number]` | نوع عنصر واحد من القائمة |\n| ‏`Order["id" \\| "total"]` | ‏`string \\| number` |\n| ‏`Order[keyof Order]` | نوع أي حقل فيه |\n\nالثانية تحتاج إليها كثيراً: مكتبة فيها نوع كبير، وداخله قائمة بلا اسم لعنصرها. ‏`[number]` تعني «عند أي رقم».\n\n**والقوة في الجمع بينها وبين `keyof`.** دالة تأخذ كائناً واسم حقل، وتعيد قيمته:\n\n`function get<T, Key extends keyof T>(item: T, key: Key): T[Key]`\n\nلماذا نوع عام ثانٍ `Key`، ولا نكتفي بـ`key: keyof T`؟ لأن `T[keyof T]` هي «نوع **أحد** الحقول»: ‏`string | number`. أما `Key` فتُحفظ فيها الكلمة التي كُتبت فعلاً، `"total"`، فيكون الجواب `number`.\n\n**القاعدة:** إن كان نوع الجواب يتبع الاسم، فأعطِ الاسم نوعاً عاماً. وإن لم يتبعه، كما في `sortBy`، فيكفي `keyof T`.',
        'Last week you wrote `Payment["kind"]`, and we said: next week we explain it. Here it is.\n\nThe value `order["total"]` gives you what is in the field. The type `Order["total"]` gives you the **type** of what is in the field: `number`. It is the same bracket, in the place where types go.\n\n| You write | You get |\n|---|---|\n| `Order["total"]` | the type of the field `total` |\n| `Order["items"][number]` | the type of one item of the list |\n| `Order["id" \\| "total"]` | `string \\| number` |\n| `Order[keyof Order]` | the type of any of its fields |\n\nYou need the second one often: a library has a big type, and in it a list with no name for its items. `[number]` means “at any number”.\n\n**The power is in joining it with `keyof`.** A function takes an object and the name of a field, and returns its value:\n\n`function get<T, Key extends keyof T>(item: T, key: Key): T[Key]`\n\nWhy a second generic type `Key`, and not just `key: keyof T`? Because `T[keyof T]` is “the type of **one of** the fields”: `string | number`. `Key` keeps the word that was really written, `"total"`, and so the answer is a `number`.\n\n**The rule:** if the type of the answer follows the name, give the name a generic type. If it does not, as in `sortBy`, then `keyof T` is enough.'),
      `type Order = { id: string; total: number; items: { name: string; bags: number }[] };
type Item = Order["items"][number];                               // { name: string; bags: number }

const order: Order = { id: "MK-1", total: 184, items: [{ name: "House blend", bags: 2 }] };
const label = (item: Item): string => \`\${item.bags} x \${item.name}\`;
console.log(order.items.map(label).join(", "));

const vague = <T,>(item: T, key: keyof T) => item[key];
function get<T, Key extends keyof T>(item: T, key: Key): T[Key] {
  return item[key];
}
console.log(get(order, "total").toFixed(2));                      // a number
console.log(get(order, "id").toLowerCase());                      // a text

const all = <T, Key extends keyof T>(items: readonly T[], key: Key): T[Key][] => items.map(item => item[key]);
console.log(Math.max(...all([order, { ...order, total: 92 }], "total")));

vague(order, "total").toFixed(2);                                 // one of the fields: which one?`,
      B('دالة `read(settings, "wait")` تعيد `string | number | boolean`، فكُتب عند كل نداء `as number`. ثم صارت `wait` نصاً مثل `"2s"`، وسكت الجميع.', 'A function `read(settings, "wait")` returned `string | number | boolean`, so each call had an `as number`. Then `wait` became a text such as `"2s"`, and everybody was silent.'), { run: 'ts', err: 1 }),
    L(B('‏`typeof`: من جدول إلى نوع', '`typeof`: from a table to a type'),
      B('عندك جدول يعرض الحالة للزبون: ‏`{ new: "We have your order", paid: "Paid", … }`. وعندك `type Status = "new" | "paid" | …`. الكلمات نفسها في مكانين. أضف حالة في أحدهما، وانسَ الآخر.\n\nالجدول **قيمة**، يبقى وقت التشغيل. والنوع يُحذف. فاجعل القيمة هي الأصل، وخذ النوع منها:\n\n`type Status = keyof typeof LABELS;`\n\nتُقرأ من اليمين: خذ القيمة `LABELS`، ثم نوعها (`typeof`)، ثم أسماء حقوله (`keyof`).\n\n**‏`typeof` هنا ليست التي تعرفها.** الاسم واحد والمكان مختلف:\n\n- في الكود: ‏`typeof x === "string"` تعمل وقت التشغيل، وتعطي نصاً.\n- في مكان نوع: ‏`typeof LABELS` تعمل وقت الفحص، وتعطي نوع المتغير كما تراه TypeScript.\n\nومع قائمة بدل جدول: ‏`type Branch = (typeof BRANCHES)[number]`. ولا بد من `as const` عند تعريف القائمة، وإلا كان نوعها `string[]`، وصار `Branch` هو `string`: فحص لا يفحص شيئاً، **وبلا رسالة**.\n\n**متى القيمة أولاً، ومتى النوع أولاً؟** إن كنت تحتاج إلى القائمة وقت التشغيل أيضاً (لتعرضها، أو لتفحص نصاً جاء من الخارج)، فابدأ بالقيمة. وإن لم تحتج إليها، فاكتب النوع مباشرة. فالمختصر أوضح.',
        'You have a table that shows the status to the customer: `{ new: "We have your order", paid: "Paid", … }`. And you have `type Status = "new" | "paid" | …`. The same words are in two places. Add a status in one of them, and forget the other.\n\nThe table is a **value**, and it is there at run time. A type is taken away. So let the value be the original, and take the type from it:\n\n`type Status = keyof typeof LABELS;`\n\nRead it from the right: take the value `LABELS`, then its type (`typeof`), and then the names of its fields (`keyof`).\n\n**This `typeof` is not the one that you know.** It has the same name, in another place:\n\n- In code: `typeof x === "string"` works at run time, and gives a text.\n- In the place of a type: `typeof LABELS` works while checking, and gives the type of the variable as TypeScript sees it.\n\nWith a list in place of a table it is: `type Branch = (typeof BRANCHES)[number]`. You need an `as const` where the list is written. Otherwise its type is `string[]`, and `Branch` is just `string`: a check that checks nothing, **and there is no message**.\n\n**When does the value come first, and when the type?** If you need the list at run time too (to show it, or to check a text from outside), begin with the value. If you do not, write the type directly. What is short is clearer.'),
      `const LABELS = { new: "We have your order", paid: "Paid", sent: "On its way" } as const;
type Status = keyof typeof LABELS;                                // "new" | "paid" | "sent"
const label = (status: Status): string => LABELS[status];
console.log(label("sent"));

const BRANCHES = ["Olaya", "Malqa", "Airport"] as const;
type Branch = (typeof BRANCHES)[number];
const branchOf = (text: string): Branch | undefined => BRANCHES.find(branch => branch === text);
console.log(branchOf("Malqa"), branchOf("malqa"));

const couriers = ["Swift", "Camel"];                              // no "as const"
type Courier = (typeof couriers)[number];                         // string!
const wrong: Courier = "Fast and good";                           // and no message
console.log(wrong, typeof couriers);                              // the other typeof, at run time

label("lost");
const home: Branch = "Jeddah";`,
      B('القائمة المنسدلة فيها ست حالات، والنوع فيه خمس. اختارت سارة السادسة، وحُفظت، ولم يظهر الطلب في أي تقرير.', 'The drop-down list had six statuses, and the type had five. Sara chose the sixth, it was saved, and the order did not show in any report.'), { run: 'ts', err: 1 }),
    L(B('لماذا تعطي `Object.keys` نصوصاً؟', 'Why does `Object.keys` give texts?'),
      B('تريد أن تمر على جدول المجاميع:\n\n`for (const branch of Object.keys(totals)) console.log(totals[branch]);`\n\nفتعترض TypeScript: ‏`branch` من نوع `string`، لا `Branch`. يبدو هذا عناداً، لكن السبب حقيقي، ورأيته أمس: **الكائن قد يحمل أكثر مما يقول نوعه**. ‏`const totals: Totals = bigger` مقبولة، وفي `bigger` حقل زائد اسمه `note`. فلو وعدتك `Object.keys` بـ`Branch` لكذبت.\n\nثلاثة طرق، والأول أفضلها:\n\n1. **مُرّ على القائمة، لا على الكائن.** عندك `BRANCHES`، وهي الأصل. والترتيب ترتيبها، والحقل الزائد لا يدخل.\n2. **‏`Object.entries`** إن كنت تريد القيم أكثر من الأسماء: نوع القيمة معروف، والاسم `string`.\n3. **افحص الاسم**: ‏`if (key === "Olaya" || …)`، أو دالة حارسة.\n\nو`Object.keys(x) as Branch[]` تراها في كل مكان. هي وعد منك بأن لا حقل زائداً. صحيحة لكائن كتبته في السطر السابق، وخاطئة لكائن جاء من الخارج.\n\n**وجدول لا تعرف أسماء حقوله** مثل «كمية كل منتج»، تكتبه بتوقيع فهرس: ‏`{ [name: string]: number }`، وهو نفسه `Record<string, number>`. ومع `noUncheckedIndexedAccess` تصير كل قراءة `number | undefined`. وغالباً `Map` أنسب له (الأسبوع السابع).',
        'You want to walk through a table of totals:\n\n`for (const branch of Object.keys(totals)) console.log(totals[branch]);`\n\nAnd TypeScript complains: `branch` is a `string`, and not a `Branch`. That looks stubborn, but the reason is real, and you saw it yesterday: **an object may carry more than its type says**. `const totals: Totals = bigger` is allowed, and `bigger` has one field more, a `note`. If `Object.keys` promised you a `Branch`, it would be a lie.\n\nThere are three ways, and the first is the best:\n\n1. **Walk through the list, and not the object.** You have `BRANCHES`, and it is the original. The order is its order, and a field too many does not come in.\n2. **`Object.entries`**, if you want the values more than the names: the type of the value is known, and the name is a `string`.\n3. **Check the name**: `if (key === "Olaya" || …)`, or a guard function.\n\n`Object.keys(x) as Branch[]` can be seen everywhere. It is a promise by you that no field is too many. It is right for an object that you wrote one line before, and wrong for one that came from outside.\n\n**A table whose field names you do not know**, such as “how many of each product”, is written with an index signature: `{ [name: string]: number }`, which is the same as `Record<string, number>`. With `noUncheckedIndexedAccess` each reading becomes `number | undefined`. Often a `Map` suits it better (week seven).'),
      `const BRANCHES = ["Olaya", "Malqa"] as const;
type Branch = (typeof BRANCHES)[number];
type Totals = Record<Branch, number>;

const fromFile = { Olaya: 1840, Malqa: 920, note: 7 };            // a field too many
const totals: Totals = fromFile;                                  // allowed

let sum = 0;
for (const [, value] of Object.entries(totals)) sum += value;
console.log(sum);                                                 // 2767: the 7 was added too
console.log(BRANCHES.reduce((sum, branch) => sum + totals[branch], 0));     // 2760
for (const branch of BRANCHES) console.log(branch, totals[branch].toFixed(2));

const stock: { [name: string]: number } = { Decaf: 4 };
console.log(stock["House blend"] ?? "not in the table");

for (const key of Object.keys(totals)) console.log(totals[key]);`,
      B('تقرير الفروع جُمع بـ`Object.values`، وفي الملف حقل `total` أيضاً. فظهر دخل اليوم ضعف الحقيقة.', 'The report of the branches was added up with `Object.values`, and the file had a field `total` as well. So the income of the day looked twice as big as it was.'), { run: 'ts', err: 1, ts: { noUncheckedIndexedAccess: true } }),
    L(B('وسيطان يتبع أحدهما الآخر', 'Two parameters, where one follows the other'),
      B('البرنامج يرسل رسائل. وكل رسالة لها اسم وبيانات مختلفة:\n\n- ‏`paid`: رقم الطلب والمبلغ.\n- ‏`sent`: رقم الطلب وشركة الشحن.\n- ‏`late`: رقم الطلب وعدد الأيام.\n\n`send(name: string, data: object)` تقبل كل شيء. فأرسل أحدهم `send("late", { id, total })`، ووصلت للزبون رسالة: «طلبك متأخر undefined أيام».\n\nاكتب **خريطة**: اسم كل رسالة، ونوع بياناتها. ثم اربط الوسيطين:\n\n`function send<Name extends keyof Messages>(name: Name, data: Messages[Name]): void`\n\nحين تكتب `"late"`، تصير `Name` هي `"late"`، فتصير `data` هي `Messages["late"]`. والمحرر يقترح عليك الحقول الصحيحة وحدها.\n\nهذا أنفع شكل في هذا الأسبوع، وستراه في كل مكتبة جيدة: أحداث الصفحة في `addEventListener`، والأحداث في Node، وعناوين الواجهات البرمجية.\n\n**وأين حدوده؟** داخل الدالة لا يضيّق السؤال عن `name` نوع `data`: ‏`if (name === "late") data.days` مرفوضة. فهما وسيطان منفصلان في نظر TypeScript. إن احتجت إلى ذلك، فاجعل الرسالة **كائناً واحداً** بحقل مشترك: اتحاد الأسبوع الماضي. الخريطة لمن ينادي، والاتحاد لمن يستقبل ويفرّق.',
        'The program sends messages. Each has a name, and data of its own:\n\n- `paid`: the number of the order, and the amount.\n- `sent`: the number of the order, and the courier.\n- `late`: the number of the order, and how many days.\n\n`send(name: string, data: object)` takes everything. So somebody sent `send("late", { id, total })`, and the customer got the message: “your order is undefined days late”.\n\nWrite **a map**: the name of each message, and the type of its data. Then link the two parameters:\n\n`function send<Name extends keyof Messages>(name: Name, data: Messages[Name]): void`\n\nWhen you write `"late"`, `Name` becomes `"late"`, and so `data` becomes `Messages["late"]`. And the editor offers you only the right fields.\n\nThis is the most useful shape of the week, and you will meet it in every good library: the events of a page in `addEventListener`, the events in Node, the addresses of an API.\n\n**And where does it end?** Inside the function, asking about `name` does not narrow `data`: `if (name === "late") data.days` is refused. For TypeScript these are two separate parameters. If you need that, make the message **one object** with a shared field: the union of last week. The map is for whoever calls, and the union for whoever receives and tells them apart.'),
      `type Messages = {
  paid: { id: string; total: number };
  sent: { id: string; courier: string };
  late: { id: string; days: number };
};
const outbox: string[] = [];
function send<Name extends keyof Messages>(name: Name, data: Messages[Name]): void {
  outbox.push(\`\${name} \${JSON.stringify(data)}\`);
}

send("paid", { id: "MK-1", total: 184 });
send("late", { id: "MK-2", days: 3 });
console.log(outbox.join("\\n"));

send("late", { id: "MK-2", total: 92 });                          // the data of another message
send("lost", { id: "MK-2" });                                     // there is no such message

function read<Name extends keyof Messages>(name: Name, data: Messages[Name]): string {
  return name === "late" ? \`\${data.days} days\` : data.id;         // asking about the name does not help here
}
console.log(read("late", { id: "MK-2", days: 3 }));`,
      B('قالب «وصل طلبك» أُرسل ببيانات قالب «تأخر طلبك». وصلت 60 رسالة فيها كلمة undefined قبل أن يلاحظ أحد.', 'The template “your order has arrived” was sent with the data of “your order is late”. Sixty messages with the word undefined in them went out before anybody noticed.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('في المثال الأول أعد تسمية الحقل `total` إلى `amount` في النوع وفي البيانات.', 'In the first example rename the field `total` to `amount`, in the type and in the data.', 'كل نداء قديم لـ`sortBy` ظهرت فيه رسالة. وماذا قالت `loose`؟', 'Each old call of `sortBy` has a message. And what did `loose` say?'),
    P('في المثال الثاني اكتب نوع اسم الصنف وحده انطلاقاً من `Order`.', 'In the second example write the type of just the name of an item, beginning at `Order`.', '‏`Order["items"][number]["name"]`، وهو `string`.', '`Order["items"][number]["name"]`, which is `string`.'),
    P('في المثال الثالث احذف `as const` من `BRANCHES`.', 'In the third example take the `as const` of `BRANCHES` away.', 'اختفت رسالة `Jeddah`، ولم تظهر أخرى. هذا هو الخطر.', 'The message about `Jeddah` is gone, and no other came. That is the danger.'),
    P('في المثال الثالث أضف حالة `lost` إلى `LABELS`.', 'In the third example add a status `lost` to `LABELS`.', 'اختفت رسالة `label("lost")` بتعديل سطر واحد.', 'The message about `label("lost")` is gone, after one line was changed.'),
    P('في المثال الرابع أصلح السطر الأخير بلا `as`.', 'In the fourth example mend the last line, without an `as`.', 'مُرّ على `BRANCHES` بدل الكائن.', 'Walk through `BRANCHES` in place of the object.'),
    P('في المثال الخامس أضف رسالة `refund` فيها `id` و`amount` و`reason`، ثم أرسلها.', 'In the fifth example add a message `refund` with `id`, `amount` and `reason`, and send it.', 'اكتب الاسم أولاً، وانظر ماذا يطلب منك المحرر أو الفاحص.', 'Write the name first, and look at what the editor or the checker asks of you.')
  ],
  drills: [
    X(B('اكتب `pluck(items, key)`: تعيد قائمة بقيم حقل واحد، بنوع هذا الحقل تماماً. وخطأ الكتابة في اسم الحقل يجب أن يُرفض.', 'Write `pluck(items, key)`: it returns a list of the values of one field, with exactly the type of that field. A typing mistake in the name of the field has to be refused.'),
      `function pluck(items: any[], key: string) {
  return items.map(item => item[key]);
}`,
      `const orders = [{ id: "MK-1", total: 184, paid: true }, { id: "MK-2", total: 92, paid: false }];
expect(pluck(orders, "total"), [184, 92]);
expect(pluck(orders, "id"), ["MK-1", "MK-2"]);
const totals = pluck(orders, "total");
const t1: __Same<typeof totals, number[]> = true; //: pluck(orders, "total") is a number[]
const ids = pluck(orders, "id");
const t2: __Same<typeof ids, string[]> = true; //: pluck(orders, "id") is a string[]
// @ts-expect-error there is no such field
() => pluck(orders, "totl");
const fixed: readonly { name: string }[] = [{ name: "Decaf" }];
expect(pluck(fixed, "name"), ["Decaf"], "a readonly list");
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('تحتاج إلى نوعين عامين: ‏`<T, Key extends keyof T>`.', 'You need two generic types: `<T, Key extends keyof T>`.'), B('نوع الجواب: ‏`T[Key][]`.', 'The type of the answer: `T[Key][]`.')],
      `function pluck<T, Key extends keyof T>(items: readonly T[], key: Key): T[Key][] {
  return items.map(item => item[key]);
}`),
    X(B('‏`LABELS` هي الأصل. اشتق منها `Status`، ثم اكتب `isStatus(text)` حارساً بلا كتابة أي حالة بيدك، و`show(text)` تعيد نص الحالة أو `"unknown: …"`. واحذر من `toString`: هي ليست حالة.', '`LABELS` is the original. Derive `Status` from it. Then write `isStatus(text)`, a guard that names no status by hand, and `show(text)`, which returns the text of the status, or `"unknown: …"`. And take care of `toString`: it is no status.'),
      `const LABELS = { new: "We have your order", paid: "Paid", sent: "On its way" } as const;

type Status = string;

function isStatus(text: string): boolean {
  return text in LABELS;
}
function show(text: string): string {
  return LABELS[text] ?? "unknown: " + text;
}`,
      `const t1: __Same<Status, "new" | "paid" | "sent"> = true; //: Status has the three words of the table
expect(["new", "sent", "Sent", ""].map(isStatus), [true, true, false, false]);
expect([isStatus("toString"), isStatus("constructor")], [false, false], "what every object has is no status");
expect([show("paid"), show("lost"), show("toString")], ["Paid", "unknown: lost", "unknown: toString"]);
const text: string = "paid";
if (isStatus(text)) { const s: Status = text; expect(LABELS[s], "Paid"); }
assert((yourCode.match(/\\bsent\\b/g) ?? []).length === 1, "each status is written once, in LABELS");
assert(!/\\bany\\b|[^"]\\bas\\b(?! const)/.test(yourCode), "without any and as");`,
      [B('‏`type Status = keyof typeof LABELS;`', '`type Status = keyof typeof LABELS;`'), B('نوع الجواب `text is Status`، والفحص `Object.hasOwn(LABELS, text)`.', 'The type of the answer is `text is Status`, and the check is `Object.hasOwn(LABELS, text)`.')],
      `const LABELS = { new: "We have your order", paid: "Paid", sent: "On its way" } as const;

type Status = keyof typeof LABELS;

function isStatus(text: string): text is Status {
  return Object.hasOwn(LABELS, text);
}
function show(text: string): string {
  return isStatus(text) ? LABELS[text] : "unknown: " + text;
}`),
    X(B('اشتق `Branch` من `BRANCHES`. ثم اكتب `branchOf(text)` تعيد الفرع أو `undefined`، و`byBranch(orders)` تعيد صفاً لكل فرع بترتيب القائمة، ولو كان مجموعه صفراً.', 'Derive `Branch` from `BRANCHES`. Then write `branchOf(text)`, which returns the branch or `undefined`, and `byBranch(orders)`, which returns one row for each branch, in the order of the list, even when its total is zero.'),
      `const BRANCHES = ["Olaya", "Malqa", "Airport"];

type Branch = (typeof BRANCHES)[number];

function branchOf(text: string): Branch | undefined {
  return text;
}
function byBranch(orders: readonly { branch: Branch; total: number }[]): { branch: Branch; total: number }[] {
  return [...orders];
}`,
      `const t1: __Same<Branch, "Olaya" | "Malqa" | "Airport"> = true; //: Branch has three words, and is not string
expect([branchOf("Malqa"), branchOf("malqa"), branchOf("")], ["Malqa", undefined, undefined]);
expect(byBranch([{ branch: "Airport", total: 92 }, { branch: "Olaya", total: 184 }, { branch: "Airport", total: 8 }]),
  [{ branch: "Olaya", total: 184 }, { branch: "Malqa", total: 0 }, { branch: "Airport", total: 100 }]);
expect(byBranch([]).map(row => row.total), [0, 0, 0], "a day without orders");
// @ts-expect-error no such branch
() => byBranch([{ branch: "Jeddah", total: 5 }]);
assert((yourCode.match(/Malqa/g) ?? []).length === 1, "each branch is written once, in BRANCHES");
assert(!/\\bany\\b|\\bas\\b(?! const)/.test(yourCode), "without any and as");`,
      [B('تنقص كلمتان في السطر الأول: ‏`as const`.', 'Two words are missing in the first line: `as const`.'), B('‏`BRANCHES.find(branch => branch === text)`', '`BRANCHES.find(branch => branch === text)`'), B('‏`BRANCHES.map(branch => ({ branch, total: … }))`', '`BRANCHES.map(branch => ({ branch, total: … }))`')],
      `const BRANCHES = ["Olaya", "Malqa", "Airport"] as const;

type Branch = (typeof BRANCHES)[number];

function branchOf(text: string): Branch | undefined {
  return BRANCHES.find(branch => branch === text);
}
function byBranch(orders: readonly { branch: Branch; total: number }[]): { branch: Branch; total: number }[] {
  return BRANCHES.map(branch => ({
    branch,
    total: orders.filter(order => order.branch === branch).reduce((sum, order) => sum + order.total, 0),
  }));
}`),
    X(B('اكتب `setting(settings, key)` تقرأ إعداداً بنوعه، و`withSetting(settings, key, value)` تعيد نسخة فيها القيمة الجديدة. القيمة يجب أن تناسب الاسم.', 'Write `setting(settings, key)`, which reads a setting with its type, and `withSetting(settings, key, value)`, which returns a copy with the new value. The value has to fit the name.'),
      `type Settings = { shop: string; tries: number; night: boolean };

function setting(settings: Settings, key: keyof Settings) {
  return settings[key];
}
function withSetting(settings: Settings, key: keyof Settings, value: string | number | boolean): Settings {
  return settings;
}`,
      `const settings: Settings = Object.freeze({ shop: "Mokha Coffee", tries: 3, night: false });
const tries = setting(settings, "tries");
const t1: __Same<typeof tries, number> = true; //: setting(settings, "tries") is a number
const night = setting(settings, "night");
const t2: __Same<typeof night, boolean> = true; //: setting(settings, "night") is a boolean
expect(withSetting(settings, "tries", 5), { shop: "Mokha Coffee", tries: 5, night: false });
expect(withSetting(settings, "night", true).night, true);
expect(settings.tries, 3, "the old one is not changed");
// @ts-expect-error a text is no number of tries
() => withSetting(settings, "tries", "5");
// @ts-expect-error there is no such setting
() => withSetting(settings, "trys", 5);
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`<Key extends keyof Settings>(settings: Settings, key: Key): Settings[Key]`', '`<Key extends keyof Settings>(settings: Settings, key: Key): Settings[Key]`'), B('‏`{ ...settings, [key]: value }`', '`{ ...settings, [key]: value }`')],
      `type Settings = { shop: string; tries: number; night: boolean };

function setting<Key extends keyof Settings>(settings: Settings, key: Key): Settings[Key] {
  return settings[key];
}
function withSetting<Key extends keyof Settings>(settings: Settings, key: Key, value: Settings[Key]): Settings {
  return { ...settings, [key]: value };
}`),
    X(B('اكتب `outbox()`: تعيد `{ send, sent }`. ‏`send(name, data)` تحفظ الرسالة، وبياناتها يجب أن تناسب اسمها. و`sent(name)` تعيد عدد الرسائل بهذا الاسم.', 'Write `outbox()`: it returns `{ send, sent }`. `send(name, data)` keeps the message, and its data has to fit its name. `sent(name)` returns how many messages with that name there are.'),
      `type Messages = {
  paid: { id: string; total: number };
  late: { id: string; days: number };
};

function outbox() {
  return {
    send(name: string, data: object): void {},
    sent(name: string): number { return 0; },
  };
}`,
      `const box = outbox();
box.send("paid", { id: "MK-1", total: 184 });
box.send("late", { id: "MK-2", days: 3 });
box.send("late", { id: "MK-3", days: 1 });
expect([box.sent("paid"), box.sent("late")], [1, 2]);
expect(outbox().sent("late"), 0, "each box has its own messages");
// @ts-expect-error the data of another message
() => box.send("late", { id: "MK-2", total: 92 });
// @ts-expect-error there is no such message
() => box.send("lost", { id: "MK-2" });
// @ts-expect-error and nobody can ask for it
() => box.sent("lost");
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`send<Name extends keyof Messages>(name: Name, data: Messages[Name])`', '`send<Name extends keyof Messages>(name: Name, data: Messages[Name])`'), B('احفظ الأسماء في قائمة `(keyof Messages)[]`، ثم عُدّها.', 'Keep the names in a list, `(keyof Messages)[]`, and count them.')],
      `type Messages = {
  paid: { id: string; total: number };
  late: { id: string; days: number };
};

function outbox() {
  const kept: { name: keyof Messages; data: Messages[keyof Messages] }[] = [];
  return {
    send<Name extends keyof Messages>(name: Name, data: Messages[Name]): void { kept.push({ name, data }); },
    sent(name: keyof Messages): number { return kept.filter(message => message.name === name).length; },
  };
}`)
  ],
  code: [
    C(B('قالب: جدول واحد، ومنه النوع والقائمة والحارس', 'A template: one table, and from it the type, the list and the guard'), `const STATUS = {
  new: { label: "We have your order", open: true },
  paid: { label: "Paid", open: true },
  done: { label: "Delivered", open: false },
} as const satisfies Record<string, { label: string; open: boolean }>;

type Status = keyof typeof STATUS;
const isStatus = (text: string): text is Status => Object.hasOwn(STATUS, text);

function parseStatus(text: string): Status {
  if (!isStatus(text)) throw new Error(\`no such status: \${text} (known: \${Object.keys(STATUS).join(", ")})\`);
  return text;
}
console.log(STATUS[parseStatus("paid")].label);
try { parseStatus("payed"); } catch (error) { console.log(error instanceof Error ? error.message : error); }`, { run: 'ts' })
  ],
  words: [
    W('keyof', 'يعطي أسماء حقول نوع، كاتحاد كلمات.', 'Gives the names of the fields of a type, as a union of words.', 'type Field = keyof Order;'),
    W('type query', '‏`typeof` في مكان نوع: نوع متغير موجود في الكود.', 'A `typeof` in the place of a type: the type of a variable in the code.', 'type Labels = typeof LABELS;'),
    W('indexed access type', 'نوع حقل واحد من نوع، بالقوس المربع.', 'The type of one field of a type, with square brackets.', 'Order["total"]  // number'),
    W('derived type', 'نوع مأخوذ من نوع أو قيمة، فيتغير معها وحده.', 'A type taken from another type or a value, so it changes with it by itself.', 'type Status = keyof typeof LABELS;'),
    W('index signature', 'نوع جدول لا تعرف أسماء حقوله، وتعرف نوع قيمها.', 'The type of a table where you know the type of the values, but not the names of the fields.', '{ [name: string]: number }'),
    W('magic string', 'نص له معنى خاص، مكتوب بيدك في أماكن كثيرة بلا فحص.', 'A text with a special meaning, written by hand in many places, and never checked.', 'if (status === "payed") …')
  ],
  read: [
    R('TypeScript: Keyof, Typeof and Indexed Access', 'https://www.typescriptlang.org/docs/handbook/2/keyof-types.html', 'ثلاث صفحات قصيرة متتالية في الدليل: هذه، ثم التي بعدها، ثم التي بعدها.', 'Three short pages in a row in the handbook: this one, the next, and the one after it.'),
    R('TypeScript: Indexed Access Types', 'https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html', 'انظر المثال الذي يأخذ نوع عنصر من قائمة بـ`[number]`.', 'Look at the example that takes the type of an item of a list with `[number]`.')
  ],
  challenge: B('ابحث في مشروعك عن نص يتكرر وله معنى، مثل حالة الطلب أو اسم الفرع.\n\n1. عُدّ في كم مكان كُتب. استعمل البحث في كل الملفات.\n2. اكتب جدولاً أو قائمة واحدة فيها كل الكلمات المقبولة، مع `as const`.\n3. اشتق النوع، واكتب الحارس، واستعمله عند الباب: حيث يأتي النص من نموذج أو ملف.\n4. ضع النوع في الوسائط. كم خطأ كتابة أو كلمة منسية ظهر؟\n5. أضف كلمة جديدة إلى الجدول، وعُدّ كم ملفاً غيّرت.',
        'Look in your project for a text that comes back and has a meaning, such as the status of an order or the name of a branch.\n\n1. Count in how many places it is written. Use the search in all files.\n2. Write one table or one list with all the words that are allowed, with an `as const`.\n3. Derive the type, write the guard, and use it at the door: where the text comes from a form or a file.\n4. Put the type into the parameters. How many typing mistakes and forgotten words came up?\n5. Add a new word to the table, and count how many files you changed.'),
  quiz: [
    Q(B('ما النوع `Field`؟\n\n```ts\n\ntype Coffee = { name: string; price: number };\ntype Field = keyof Coffee;\n\n```', 'What is the type `Field`?\n\n```ts\n\ntype Coffee = { name: string; price: number };\ntype Field = keyof Coffee;\n\n```'), [
      '`"name" | "price"`',
      '`string | number`',
      '`string`',
      '`["name", "price"]`'
    ], B('‏`keyof` تعطي أسماء الحقول. وأنواع القيم هي `Coffee[keyof Coffee]`.', '`keyof` gives the names of the fields. The types of the values are `Coffee[keyof Coffee]`.')),
    Q(B('ماذا يكون نوع `Courier`؟\n\n```ts\n\nconst couriers = ["Swift", "Camel"];\ntype Courier = (typeof couriers)[number];\n\n```', 'What is the type of `Courier`?\n\n```ts\n\nconst couriers = ["Swift", "Camel"];\ntype Courier = (typeof couriers)[number];\n\n```'), [
      '`string`',
      '`"Swift" | "Camel"`',
      '`string[]`',
      '`number`'
    ], B('بلا `as const` تكون القائمة `string[]`، وعنصرها أي نص. ولا تظهر رسالة.', 'Without an `as const` the list is a `string[]`, and its item is any text. No message shows.')),
    Q(B('متى تحتاج الدالة إلى `<T, Key extends keyof T>` ولا يكفيها `key: keyof T`؟', 'When does a function need `<T, Key extends keyof T>`, where `key: keyof T` is not enough?'), [
      B('حين يتبع نوع الجواب الاسمَ الذي كُتب', 'when the type of the answer follows the name'),
      B('حين تكون القائمة طويلة جداً', 'when the list is a very long one'),
      B('حين يكون في النوع حقل اختياري', 'when the type has an optional field'),
      B('دائماً، فالشكل الثاني قديم', 'always, as the second form is an old one')
    ], B('‏`Key` تحفظ الكلمة نفسها، فيكون `T[Key]` نوع حقل واحد، لا نوع أي حقل.', '`Key` keeps the very word, so `T[Key]` is the type of one field, and not of any field.')),
    Q(B('لماذا تعطي `Object.keys(totals)` نصوصاً من نوع `string`؟', 'Why does `Object.keys(totals)` give texts of type `string`?'), [
      B('لأن الكائن قد يحمل حقولاً أكثر من نوعه', 'an object may carry more fields than its type says'),
      B('لأن أسماء الحقول تُحفظ كأرقام', 'the names of the fields are kept as numbers'),
      B('لأنه خطأ قديم في اللغة لم يُصلح بعد', 'it is an old mistake that nobody has mended so far'),
      B('لأن `strict` غير مفعّلة في هذا المشروع', '`strict` is not turned on in this project')
    ], B('لو وعدت بأكثر لكذبت أحياناً. مُرّ على القائمة الأصل بدلاً منها.', 'If it promised more, that would sometimes be a lie. Walk through the original list in place of it.')),
    Q(B('داخل `send(name, data)` المربوطة بخريطة، ماذا يفعل `if (name === "late")` بنوع `data`؟', 'Inside `send(name, data)`, linked by a map, what does `if (name === "late")` do to the type of `data`?'), [
      B('لا شيء، فهما وسيطان منفصلان', 'nothing, they are two separate parameters'),
      B('يضيّقه إلى بيانات `late`', 'it narrows it to the data of `late`'),
      B('يجعله `never`', 'it turns it into `never`'),
      B('يجعله `any`', 'it turns it into `any`')
    ], B('لتضيّق معاً، اجعل الاسم والبيانات كائناً واحداً من اتحاد بحقل مشترك.', 'To narrow them together, make the name and the data one object of a union with a shared field.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nconst SIZES = { small: 250, big: 1000 } as const;\ntype Size = keyof typeof SIZES;\nconst grams = (size: Size, bags: number): number => SIZES[size] * bags;\nconsole.log(grams("small", 3), typeof SIZES);\n\n```', 'What does this code print? (one line)\n\n```ts\n\nconst SIZES = { small: 250, big: 1000 } as const;\ntype Size = keyof typeof SIZES;\nconst grams = (size: Size, bags: number): number => SIZES[size] * bags;\nconsole.log(grams("small", 3), typeof SIZES);\n\n```'), ['750 object'], B('‏250 في 3 هي 750. و`typeof` في الكود تعطي نصاً وقت التشغيل: `object`.', '250 times 3 is 750. And a `typeof` in code gives a text at run time: `object`.'), {}),
    T(B('اكتب النوع: أسماء حقول الجدول `LABELS`، وهو قيمة في الكود.', 'Write the type: the names of the fields of the table `LABELS`, which is a value in the code.'), ['keyof typeof LABELS'], B('‏`typeof` تعطي نوع القيمة أولاً، ثم `keyof` أسماء حقوله.', '`typeof` gives the type of the value first, and then `keyof` the names of its fields.'), {}),
    T(B('اكتب نوع عنصر واحد من القائمة `items` داخل النوع `Order`.', 'Write the type of one item of the list `items` inside the type `Order`.'), ['Order["items"][number]', 'Order[\'items\'][number]'], B('القوس الأول يعطي نوع القائمة، و`[number]` نوع ما عند أي رقم فيها.', 'The first bracket gives the type of the list, and `[number]` the type of what is at any number in it.'), { sp: 0 }),
    O(B('رتّب الخطوات: كلمة حالة واحدة في مكان واحد.', 'Put the steps in order: each status word in one place.'), [
      B('اكتب الجدول مع `as const`', 'write the table with an `as const`'),
      B('اشتق النوع بـ`keyof typeof`', 'derive the type with `keyof typeof`'),
      B('اكتب حارساً يسأل الجدول', 'write a guard that asks the table'),
      B('افحص به النص عند الباب', 'check the text with it at the door'),
      B('استعمل النوع في باقي البرنامج', 'use the type in the rest of the program')
    ], B('القيمة أولاً، ثم ما يُشتق منها، ثم استعماله من الباب إلى الداخل.', 'The value first, then what is derived from it, and then its use from the door to the inside.'))
  ]
};
