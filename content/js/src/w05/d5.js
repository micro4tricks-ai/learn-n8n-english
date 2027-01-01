// JavaScript week 5, day 5 — data that comes back the way it left: dates revived after JSON, a round-trip test, a check of the shape before the data is used, a version in the file for the day the shape changes, and one customer from three sources.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يعود كما ذهب', 'It comes back as it left'),
  goal: B('تحيي التواريخ بعد القراءة، وتثبت بأربعة أسطر أن شيئاً لم يضع، وتفحص بيانات الغير قبل أن تدخل، وتجمع عميلاً واحداً من ثلاثة أماكن.',
        'Revive dates after reading, prove in four lines that nothing was lost, check the data of others before you let it in, and bring one customer together from three places.'),
  learn: [
    L(B('التاريخ خرج تاريخاً وعاد نصاً', 'It left as a date, and came back as a text'),
      B('حفظت طلباً فيه `at: new Date()`. في اليوم التالي قرأته وكتبت `order.at.getFullYear()`:\n\n`TypeError: order.at.getFullYear is not a function`\n\nJSON لا تعرف التواريخ، فكتبتها نصاً، والنص عاد نصاً. وأخطر من الخطأ ما لا يعطي خطأ: `order.at < now` تقارن نصاً بتاريخ، فتصير المقارنة «لا» دائماً.\n\n**الطريقة المباشرة:** بعد القراءة، حوّل الخانة التي تعرفها: `order.at = new Date(order.at);`\n\n**وإذا كانت التواريخ في أماكن كثيرة؟** `JSON.parse` تأخذ شيئاً ثانياً: دالة تمر على **كل خانة** وهي تُقرأ، وما تعيده هو القيمة. اسمها في الكتب «المُحيي»:\n\n```js\nconst data = JSON.parse(text, (key, value) => key.endsWith("At") ? new Date(value) : value);\n```\n\nاقرأها كدالة الترتيب: تُعيرها كوداً صغيراً، وهي تناديه. إذا انتهى الاسم بـ`At` فتاريخ، وإلا فالقيمة كما هي.\n\nولهذا سمِّ خانات الوقت كلها بالنهاية نفسها: `createdAt` و`paidAt`. الاسم صار وعداً يفهمه الكود.\n\nولا تحوّل كل نص **يشبه** تاريخاً: كود المنتج `2027` أو ملاحظة «2027-01-02» ستصير تواريخ.',
        'You saved an order with `at: new Date()`. The next day you read it, and wrote `order.at.getFullYear()`:\n\n`TypeError: order.at.getFullYear is not a function`\n\nJSON knows no dates, so it wrote a text, and the text came back as a text. Worse than an error is what gives none: `order.at < now` compares a text with a date, and the answer is always no.\n\n**The direct way:** after you read it, turn the field that you know: `order.at = new Date(order.at);`\n\n**And when there are dates in many places?** `JSON.parse` takes a second thing: a function that goes over **each field** while it is read, and what it gives back is the value. In books it is called “the reviver”:\n\n```js\nconst data = JSON.parse(text, (key, value) => key.endsWith("At") ? new Date(value) : value);\n```\n\nRead it like the function for sorting: you lend it a small piece of code, and it calls it. If the name ends in `At` it is a date, and if not, the value as it is.\n\nThis is why all the fields with a time should end in the same way: `createdAt`, `paidAt`. The name is now a promise that code understands.\n\nAnd do not turn each text that **looks like** a date: the product code `2027`, or a note that says “2027-01-02”, would become dates.'),
      `const order = { id: 7, createdAt: new Date("2027-01-02T09:30:00Z"), note: "call 2027-01-05" };
const text = JSON.stringify(order);
const now = new Date("2027-01-04T00:00:00Z");

const plain = JSON.parse(text);
console.log(typeof plain.createdAt, plain.createdAt < now, plain.createdAt > now);

const revived = JSON.parse(text, (key, value) => key.endsWith("At") ? new Date(value) : value);
console.log(revived.createdAt < now, revived.createdAt.getUTCFullYear(), revived.note);

const days = Math.floor((now - revived.createdAt) / (24 * 60 * 60 * 1000));
console.log(\`\${days} day old\`);
console.log(plain.createdAt.getFullYear());`,
      B('‏`new Date(null)` ليست «لا تاريخ»، بل 1 يناير 1970! طلب لم يُدفع (`paidAt: null`) يصير مدفوعاً قبل أن تولد. في المُحيي: `value !== null && key.endsWith("At")`.', '`new Date(null)` is not “no date”, it is 1 January 1970! An order that is not paid (`paidAt: null`) becomes paid before you were born. In the reviver write `value !== null && key.endsWith("At")`.'), { run: 'js', err: 1 }),
    L(B('اختبار الذهاب والعودة', 'The round-trip test'),
      B('كيف تثق بأن ما تحفظه يعود كما كان؟ لا تقرأ الكود. **جرّبه**: احفظ، واقرأ، وقارن. اسمه اختبار الذهاب والعودة، ويمسك كل ما في جدول أمس.\n\nكيف تقارن سجلين؟ في Node أداة جاهزة:\n\n`import { isDeepStrictEqual } from "node:util";`\n\nتدخل كل الطبقات، وتعرف أن التاريخ غير النص، وأن `{ a: undefined }` غير `{}`. ولا يهمها ترتيب الخانات. هي المقارنة التي بحثت عنها في اليوم الثالث، بنعم أو لا.\n\n**و`Set` و`Map`؟** أفضل حل أن تحفظهما قائمة، وتعيد بناءهما:\n\n- عند الحفظ: `tags: [...order.tags]`\n- عند القراءة: `new Set(data.tags)`\n\n**أي سجل تجرّب؟** لا السجل الجميل. اصنع أقبح سجل ممكن: خانة فارغة، و`null`، واسم عربي فيه تنصيص، ومبلغ صفر، وقائمة فارغة، وتاريخ. إذا عاد هذا كما ذهب فسيعود غيره.\n\nكرر الاختبار كلما أضفت خانة. هو أربعة أسطر.',
        'How can you trust that what you save comes back as it was? Do not read the code. **Try it**: save, read, and compare. It is called a round-trip test, and it catches everything in yesterday\'s table.\n\nHow do you compare two records? Node has a tool that is ready:\n\n`import { isDeepStrictEqual } from "node:util";`\n\nIt goes into all the layers, and knows that a date is not a text, and that `{ a: undefined }` is not `{}`. The order of the fields does not matter to it. It is the comparison that you looked for on day 3, as a yes or a no.\n\n**And `Set` and `Map`?** The best way is to save them as a list, and build them again:\n\n- When you save: `tags: [...order.tags]`\n- When you read: `new Set(data.tags)`\n\n**Which record do you try?** Not the nice one. Make the ugliest record that you can: an empty field, a `null`, an Arabic name with a quote in it, an amount of zero, an empty list, a date. If this one comes back as it left, the others will.\n\nRepeat the test each time you add a field. It is four lines.'),
      `// roundtrip.mjs
import { isDeepStrictEqual } from "node:util";

const ugly = {
  id: 0,
  name: 'أبو "علي"',
  email: "",
  phone: null,
  items: [],
  tags: new Set(["gift"]),
  createdAt: new Date("2027-01-02T09:30:00Z"),
};

const simply = JSON.parse(JSON.stringify(ugly));
console.log("Simply:", isDeepStrictEqual(simply, ugly));
for (const key of Object.keys(ugly)) {
  if (!isDeepStrictEqual(simply[key], ugly[key])) console.log("  not the same:", key, simply[key]);
}

const text = JSON.stringify({ ...ugly, tags: [...ugly.tags] });
const data = JSON.parse(text);
const back = { ...data, tags: new Set(data.tags), createdAt: new Date(data.createdAt) };
console.log("With care:", isDeepStrictEqual(back, ugly));`,
      B('اختبار بسجل فيه اسم ورقم ينجح دائماً ولا يثبت شيئاً. قيمة الاختبار في القيم التي **قد** تنكسر، فابدأ بها.', 'A test with a record of a name and a number always passes, and proves nothing. The worth of a test is in the values that **may** break, so begin with them.'), { node: 1 }),
    L(B('افحص الشكل عند الباب', 'Check the shape at the door'),
      B('`JSON.parse` نجحت. هل البيانات صحيحة؟ لا تعرف! هي تقول إن **الكتابة** سليمة، لا إن فيها ما تحتاج إليه. `null` نص JSON سليم. و`{"total": "مئة"}` سليم أيضاً.\n\nفإذا دخلت هكذا ظهر الخطأ بعد مئة سطر، في مكان لا ذنب له. افحص **عند الباب**، مرة واحدة، ثم ثق بما في الداخل.\n\nاسأل عن كل خانة ثلاثة أسئلة:\n\n1. هل هي موجودة؟ ومن النوع الصحيح؟ `typeof order.total !== "number"`\n2. هل قيمتها معقولة؟ فوق الصفر، ومن قائمة معروفة.\n3. للقوائم: `Array.isArray(order.items)`، لأن `typeof` تقول `object` عن القائمة والسجل و`null`.\n\n**اجمع كل المشكلات، ولا تتوقف عند أولها.** الذي سيصلح الملف يريد قائمة كاملة مرة واحدة. وكل مشكلة تقول: أين، وما المطلوب، وما الذي وجدته.\n\nوالأسئلة يمكن أن تكون جدولاً: اسم الخانة ونوعها. خانة جديدة سطر في البيانات. المكتبات الكبيرة لهذا العمل تفعل هذا بالضبط، وستستعمل واحدة منها في أسابيع TypeScript.',
        '`JSON.parse` worked. Is the data right? You do not know! It says that **the writing** is correct, and not that what you need is in it. `null` is correct JSON. And `{"total": "a hundred"}` is too.\n\nIf you let it in like this, the error shows a hundred lines later, in a place that did nothing wrong. Check **at the door**, once, and then trust what is inside.\n\nAsk three questions about each field:\n\n1. Is it there, and of the right kind? `typeof order.total !== "number"`\n2. Does its value make sense? Above zero, or one of a known list.\n3. For lists: `Array.isArray(order.items)`, as `typeof` says `object` for a list, for a record and for `null`.\n\n**Collect all the problems, and do not stop at the first.** Whoever repairs the file wants the whole list at once. Each problem says where it is, what is needed, and what you found.\n\nThe questions can be a table: the name of a field and its kind. A new field is then a line of data. The large libraries for this work do exactly that, and you will use one of them in the weeks on TypeScript.'),
      `const kinds = { id: "number", name: "string", total: "number", items: "list" };
const text = '[{"id":1,"name":"Reem","total":92,"items":["House"]},' +
  '{"id":"2","name":"Fahad","total":-5,"items":{}},' +
  '{"id":3,"total":40,"items":[]}, null]';

const good = [];
const problems = [];
for (const [i, order] of JSON.parse(text).entries()) {
  const before = problems.length;
  if (order === null || typeof order !== "object") {
    problems.push(\`[\${i}]: a record is needed, and it is \${JSON.stringify(order)}\`);
    continue;
  }
  for (const [field, kind] of Object.entries(kinds)) {
    const value = order[field];
    const found = Array.isArray(value) ? "list" : typeof value;
    if (found !== kind) problems.push(\`[\${i}].\${field}: a \${kind} is needed, and it is \${JSON.stringify(value)}\`);
  }
  if (typeof order.total === "number" && !(order.total > 0)) problems.push(\`[\${i}].total: has to be above 0, and it is \${order.total}\`);
  if (problems.length === before) good.push(order);
}
console.log(\`\${good.length} good, \${problems.length} problems\`);
for (const problem of problems) console.log(problem);`,
      B('‏`typeof null` هي `"object"`. خطأ قديم في اللغة لا يُصلح لأن مواقع كثيرة تعتمد عليه. من يفحص بـ`typeof x === "object"` وحدها يسمح لـ`null` بالدخول، ثم يتوقف في السطر التالي.', '`typeof null` is `"object"`. It is an old mistake of the language, and can not be repaired, as many sites rely on it. Who only checks `typeof x === "object"` lets a `null` in, and stops in the next line.'), { run: 'js' }),
    L(B('رقم نسخة في الملف', 'A version number in the file'),
      B('بعد سنة تقرر أن `name` تصير `firstName` و`lastName`. والملفات القديمة على جهاز هدى؟ برنامجك الجديد يقرؤها فيجد `firstName` ناقصة في كل سجل.\n\nالحل تضعه **اليوم**، قبل أن تحتاج إليه: لا تحفظ القائمة وحدها، بل سجلاً يحملها ومعها رقم نسخة:\n\n`{ "version": 1, "orders": [ … ] }`\n\nثم عند القراءة ترفع القديم خطوة بعد خطوة:\n\n- إذا كانت 1: غيّر الشكل إلى 2.\n- إذا كانت 2: غيّر الشكل إلى 3.\n\n`if` منفصلة لكل خطوة، لا `else if`: ملف من النسخة 1 يمر على الخطوتين.\n\n**وإذا كانت النسخة أعلى مما تعرف؟** الملف من برنامج أحدث. توقف وقل «حدّث البرنامج». لو حفظته لمحوت خانات لا تعرفها.\n\nولماذا سجل حول القائمة؟ لأن القائمة ليس فيها مكان لشيء آخر. من يبدأ بقائمة عارية يندم يوم يحتاج إلى خانة واحدة عن الملف كله.',
        'In a year you decide that `name` becomes `firstName` and `lastName`. And the old files on Huda\'s computer? Your new program reads them, and finds `firstName` missing in each record.\n\nYou put the repair in **today**, before you need it. Do not save the list alone. Save a record that carries it, with the number of a version:\n\n`{ "version": 1, "orders": [ … ] }`\n\nWhen you read, you lift an old file step by step:\n\n- If it is 1: change the shape to 2.\n- If it is 2: change the shape to 3.\n\nThere is an `if` of its own for each step, and no `else if`: a file of version 1 goes through both steps.\n\n**And when the version is higher than you know?** The file comes from a newer program. Stop, and say “update the program”. If you saved it, you would wipe out fields that you do not know.\n\nWhy a record around the list? Because a list has no place for anything else. Who begins with a bare list regrets it on the day when one field about the whole file is needed.'),
      `const files = {
  old: '{"version":1,"orders":[{"id":1,"name":"Reem Salem","total":"92.50"}]}',
  middle: '{"version":2,"orders":[{"id":1,"firstName":"Reem","lastName":"Salem","total":"92.50"}]}',
  future: '{"version":9,"orders":[]}',
};
for (const [name, text] of Object.entries(files)) {
  const data = JSON.parse(text);
  if (data.version > 3) {
    console.log(\`\${name}: version \${data.version} is newer than this program. Update it.\`);
    continue;
  }
  if (data.version === 1) {
    for (const order of data.orders) {
      const [first, ...rest] = order.name.split(" ");
      order.firstName = first;
      order.lastName = rest.join(" ");
      delete order.name;
    }
    data.version = 2;
  }
  if (data.version === 2) {
    for (const order of data.orders) order.totalHalalas = Math.round(Number(order.total) * 100);
    data.version = 3;
  }
  console.log(name, data.version, data.orders[0].firstName, data.orders[0].totalHalalas);
}`,
      B('ملف بلا رقم نسخة؟ اكتب `data.version ?? 1`، ولا تكتب `data.version === 1` وحدها. الملفات التي كُتبت قبل هذه الفكرة ليس فيها رقم، وهي الأقدم والأكثر حاجة إلى التحويل.', 'A file without a version? Write `data.version ?? 1`, and not only `data.version === 1`. The files that were written before you had this idea have no number, and they are the oldest, and need the change most.'), { run: 'js' }),
    L(B('ثلاثة مصادر، عميل واحد', 'Three sources, one customer'),
      B('العميل نفسه في ثلاثة أماكن، واسمه في خانة مختلفة في كل منها: `fullName` في المتجر، و`customer` عند الكاشير، و`receiver` عند شركة التوصيل. وما دفعه موزع بينها. المشروع غداً يجمعها في بطاقة واحدة.\n\n**1. ما الذي يربطها؟** الاسم لا يصلح: «Reem» و«reem» و«Reem S.»، وفي المدينة ألف ريم. الجوال أحسن، بعد أن تجعل له شكلاً واحداً: الأرقام فقط، بالسطر الذي نسخته في الأسبوع 2، ثم **آخر تسعة**.\n\n**2. كل مصدر إلى شكلك أنت، عند الباب.** جدول أسماء لكل مصدر، من اليوم الأول. وبعده لا يعرف الكود من أين جاء السجل.\n\n**3. من الأصدق إذا اختلفوا؟** قرر لكل خانة، واكتب القرار: الاسم من المتجر لأن العميل كتبه بيده، والمدينة من التوصيل لأن الطرد وصل. ترتيب المصادر قائمة، وتأخذ أول قيمة غير فارغة.\n\n**4. سجّل من أين جاءت.** `nameFrom: "shop"`. بعد شهر تسأل هدى: «من أين هذا الاسم؟»، والجواب في البطاقة.\n\nالمجموع ليس كالاسم: الاسم **يُختار**، والمبالغ **تُجمع**، وآخر زيارة هي **الأحدث**. ثلاث قواعد مختلفة في بطاقة واحدة.',
        'One customer is in three places, with the name in another field in each: `fullName` in the shop, `customer` at the till, and `receiver` at the courier. What this customer paid is spread over them. Tomorrow\'s project brings them together in one card.\n\n**1. What ties them together?** Not the name: “Reem”, “reem” and “Reem S.”, and the city has a thousand of them. The phone is better, after you give it one form: only the digits, with the line that you copied in week 2, and of them **the last nine**.\n\n**2. Each source into your own shape, at the door.** One table of names for each source, from day 1. After that the code does not know where a record came from.\n\n**3. Who is right when they differ?** Decide for each field, and write the decision down: the name from the shop, as the customer typed it, and the city from the courier, as the parcel arrived. The order of the sources is a list, and you take the first value that is not empty.\n\n**4. Keep where it came from.** `nameFrom: "shop"`. In a month Huda asks: “where is this name from?”, and the answer is in the card.\n\nA sum is not like a name: a name is **chosen**, amounts are **added**, and the last visit is **the latest**. Three different rules in one card.'),
      `const names = {
  shop: { name: "fullName", phone: "mobile" },
  till: { name: "customer", phone: "tel", spent: "spent" },
  courier: { name: "receiver", phone: "mobile", city: "town" },
};
const data = {
  till: [{ customer: "reem", tel: "+966 50 123 4567", spent: 860 }, { customer: "Omar", tel: "", spent: 40 }],
  courier: [{ receiver: "Reem S.", mobile: "966501234567", town: "RYD" }],
  shop: [{ fullName: "Reem Salem", mobile: "0501234567" }],
};
const cards = {};
for (const source of ["shop", "courier", "till"]) {              // the first has the last word
  for (const record of data[source]) {
    const mine = {};
    for (const [ours, theirs] of Object.entries(names[source])) mine[ours] = record[theirs];

    const key = mine.phone.replace(/[^0-9]/g, "").slice(-9);
    if (key.length < 9) {
      console.log(\`\${source}: \${mine.name} has no phone that can be used\`);
      continue;
    }
    cards[key] ??= { phone: \`0\${key}\`, spent: 0, sources: [] };
    const card = cards[key];
    if (!card.name && mine.name) {
      card.name = mine.name;
      card.nameFrom = source;
    }
    card.city ??= mine.city;
    card.spent += mine.spent ?? 0;
    card.sources.push(source);
  }
}
console.log(Object.values(cards));`,
      B('رقم الجوال الفارغ مفتاح أيضاً! لولا سؤال الطول لاجتمع كل من لا رقم له في بطاقة **واحدة**: عميل وهمي اسمه عمر أنفق عشرة آلاف.', 'An empty phone is a key too! Without the question about the length, all those without a number would meet in **one** card: a customer who does not exist, by the name of Omar, who spent ten thousand.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أضف `paidAt: null` واطبع السنة بعد الإحياء.', 'In the first example add `paidAt: null`, and print its year after reviving.', '1970. أصلح المُحيي كما يقول الفخ، فتعود `null`.', '1970. Repair the reviver as the trap says, and it is `null` again.'),
    P('في المثال الأول اجعل شرط المُحيي `typeof value === "string"`، واقرأ الملاحظة.', 'In the first example make the condition of the reviver `typeof value === "string"`, and read the note.', 'الملاحظة صارت تاريخاً، وضاعت كلمة `call`.', 'The note became a date, and the word `call` is lost.'),
    P('في المثال الثاني أضف إلى السجل القبيح خانة `coupon: undefined`.', 'In the second example add the field `coupon: undefined` to the ugly record.', 'الأخير صار `false`: الخانة اختفت. استعمل `null`.', 'The last one is `false` now: the field is gone. Use `null`.'),
    P('في المثال الثالث أضف `city: "string"` إلى الجدول.', 'In the third example add `city: "string"` to the table.', 'مشكلة جديدة لكل سجل، بلا سطر كود جديد.', 'A new problem for each record, and no new line of code.'),
    P('في المثال الرابع احذف `"version":1` من النص القديم وأصلح الكود.', 'In the fourth example remove `"version":1` from the old text, and repair the code.', '‏`data.version ??= 1;` بعد القراءة مباشرة.', '`data.version ??= 1;` right after reading.'),
    P('في المثال الأخير ضع `till` أولاً في الترتيب، واقرأ الاسم.', 'In the last example put `till` first in the order, and read the name.', '‏`reem` من الكاشير. القرار كله في قائمة المصادر.', '`reem`, from the till. The whole decision is in the list of sources.')
  ],
  drills: [
    D(B('اقرأ النص بحيث تكون `createdAt` تاريخاً حقيقياً، و`paidAt` تبقى `null`.', 'Read the text so that `createdAt` is a real date, and `paidAt` stays `null`.'),
      `const text = '{"id":7,"createdAt":"2027-01-02T09:30:00Z","paidAt":null}';
const order = JSON.parse(text, (key, value) => key.endsWith('At') ? new Date(value) : value);`,
      { test: `expect(order.createdAt.getUTCDate(), 2, 'day of createdAt')
expect(order.paidAt, null, 'paidAt')` },
      [B('‏`new Date(null)` سنة 1970.', '`new Date(null)` is the year 1970.'), B('‏`value !== null && key.endsWith(\'At\')`', '`value !== null && key.endsWith(\'At\')`')],
      `const text = '{"id":7,"createdAt":"2027-01-02T09:30:00Z","paidAt":null}';
const order = JSON.parse(text, (key, value) => value !== null && key.endsWith('At') ? new Date(value) : value);`),
    D(B('احفظ `order` في `text` بحيث لا تضيع العلامات، ثم أعد بناءها في `back`.', 'Save `order` into `text` so that the tags are not lost, and build them again in `back`.'),
      `const order = { id: 7, tags: new Set(['gift', 'new']) };
const text = JSON.stringify(order);
const back = JSON.parse(text);`,
      { test: `expect(back.tags.has('gift'), true, "back.tags.has('gift')")
expect(back.tags.size, 2, 'back.tags.size')
expect(back.id, 7, 'back.id')` },
      [B('احفظ `{ ...order, tags: [...order.tags] }`.', 'Save `{ ...order, tags: [...order.tags] }`.'), B('ثم `back.tags = new Set(back.tags);`', 'And then `back.tags = new Set(back.tags);`')],
      `const order = { id: 7, tags: new Set(['gift', 'new']) };
const text = JSON.stringify({ ...order, tags: [...order.tags] });
const back = JSON.parse(text);
back.tags = new Set(back.tags);`),
    D(B('ضع في `problems` اسم كل خانة ناقصة أو من نوع آخر.', 'Put into `problems` the name of each field that is missing or of another kind.'),
      `const kinds = { id: 'number', name: 'string', items: 'list' };
const order = { id: '7', name: 'Reem', items: {} };
const problems = [];
for (const [field, kind] of Object.entries(kinds)) {
  if (order[field] === undefined) problems.push(field);
}`,
      { test: `expect(problems.join(), 'id,items', 'problems')` },
      [B('احسب النوع: `Array.isArray(v) ? \'list\' : typeof v`.', 'Work out the kind: `Array.isArray(v) ? \'list\' : typeof v`.'), B('وقارنه بـ`kind`.', 'And compare it with `kind`.')],
      `const kinds = { id: 'number', name: 'string', items: 'list' };
const order = { id: '7', name: 'Reem', items: {} };
const problems = [];
for (const [field, kind] of Object.entries(kinds)) {
  const v = order[field];
  const found = Array.isArray(v) ? 'list' : typeof v;
  if (found !== kind) problems.push(field);
}`),
    D(B('ارفع الملف إلى النسخة 3 من أي نسخة قديمة، ومن ملف بلا رقم (وهو 1).', 'Lift the file to version 3 from any older one, and from a file without a number (which is 1).'),
      `const data = { steps: [] };
if (data.version === 1) { data.steps.push('1-2'); data.version = 2; }
else if (data.version === 2) { data.steps.push('2-3'); data.version = 3; }`,
      { test: `expect(data.version, 3, 'version')
expect(data.steps.join(), '1-2,2-3', 'steps')` },
      [B('‏`data.version ??= 1;` أولاً.', 'First `data.version ??= 1;`.'), B('و`if` منفصلة بدل `else if`، ليمر على الخطوتين.', 'And an `if` of its own in place of `else if`, so that it goes through both steps.')],
      `const data = { steps: [] };
data.version ??= 1;
if (data.version === 1) { data.steps.push('1-2'); data.version = 2; }
if (data.version === 2) { data.steps.push('2-3'); data.version = 3; }`),
    D(B('خذ الاسم من أول مصدر فيه اسم غير فارغ، واكتب المصدر في `from`.', 'Take the name from the first source that has one that is not empty, and write the source into `from`.'),
      `const order = ['shop', 'courier', 'till'];
const names = { till: 'reem', courier: 'Reem S.', shop: '' };
let name = '';
let from = '';
for (const source of order) {
  name = names[source];
  from = source;
}`,
      { test: `expect(name, 'Reem S.', 'name')
expect(from, 'courier', 'from')` },
      [B('الآن الأخير يفوز دائماً.', 'Now the last one always wins.'), B('‏`if (names[source]) { …; break; }`', '`if (names[source]) { …; break; }`')],
      `const order = ['shop', 'courier', 'till'];
const names = { till: 'reem', courier: 'Reem S.', shop: '' };
let name = '';
let from = '';
for (const source of order) {
  if (names[source]) {
    name = names[source];
    from = source;
    break;
  }
}`)
  ],
  code: [
    C(B('سطر لكل حدث: ملف لا يفسده سطر', 'A line for each event: a file that one line can not spoil'), `// log.mjs    node log.mjs "order 7 packed"      each line of events.jsonl is a JSON text of its own
import { appendFileSync, readFileSync } from "node:fs";

const file = "events.jsonl";
if (process.argv[2]) {
  appendFileSync(file, JSON.stringify({ what: process.argv[2], createdAt: new Date() }) + "\\n");
}
const events = [];
let broken = 0;
for (const line of readFileSync(file, "utf8").split("\\n")) {
  if (line.trim() === "") continue;
  try {
    const event = JSON.parse(line);
    event.createdAt = new Date(event.createdAt);
    events.push(event);
  } catch {
    broken += 1;
  }
}
events.sort((a, b) => b.createdAt - a.createdAt);
for (const event of events.slice(0, 5)) {
  console.log(event.createdAt.getTime() > Date.now() - 60_000 ? "just now" : event.createdAt.toISOString().slice(0, 10), event.what);
}
if (broken > 0) console.log(\`\${broken} broken line(s), the others are fine.\`);`, { node: 1, args: ["order 7 packed"], files: { "events.jsonl": "{\"what\":\"order 5 sent\",\"createdAt\":\"2027-01-01T08:00:00Z\"}\n{\"what\":\"order 6 pa\n{\"what\":\"shop opened\",\"createdAt\":\"2026-12-30T06:00:00Z\"}\n" } })
  ],
  words: [
    W('revive', 'أعاد القيمة إلى نوعها الأصلي', 'to bring a value back to the kind it had', 'Revive the dates while you read.'),
    W('validate', 'فحص أن البيانات كما يجب', 'to check that data is as it has to be', 'Validate the file at the door.'),
    W('version', 'رقم شكل الملف أو البرنامج', 'the number of the form of a file or program', 'The version of this file is 2.'),
    W('migrate', 'نقل بيانات من شكل قديم إلى جديد', 'to move data from an old shape to a new one', 'Migrate the old files step by step.'),
    W('source', 'المكان الذي جاءت منه البيانات', 'the place that data came from', 'The name came from another source.'),
    W('timestamp', 'وقت مسجّل لحدث', 'the recorded time of an event', 'Each line has a timestamp.')
  ],
  read: [
    R('MDN: JSON.parse()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse', 'الجزء عن المُحيي، مع أمثلته.', 'The part about the reviver, with its examples.'),
    R('Node: util.isDeepStrictEqual', 'https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options', 'ما الذي تعدّه متساوياً، وما الذي لا.', 'What it takes as equal, and what not.')
  ],
  challenge: B('أين توجد معلوماتك أنت في أكثر من مكان؟ البنك، وشركة الجوال، ومتجر. اكتب أسماء الخانات الثلاث لرقمك واسمك في كل منها كما تراها في حسابك، بلا القيم. ثم قرر لكل خانة: من الأصدق، ولماذا؟',
        'Where are details about you in more than one place? A bank, a phone company, a shop. Write down what each of the three calls your number and your name, as you see it in your account, but not the values. Then decide for each field: who is most likely right, and why?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = JSON.parse(\'{"at":"2027-01-02T09:00:00Z"}\');\nconsole.log(typeof o.at, o.at.slice(0, 4));\n```', 'What does this code print?\n\n```js\nconst o = JSON.parse(\'{"at":"2027-01-02T09:00:00Z"}\');\nconsole.log(typeof o.at, o.at.slice(0, 4));\n```'), ['string 2027'], B('التاريخ عاد نصاً، فتعمل عليه أدوات النص لا أدوات التاريخ.', 'The date came back as a text, so the tools for text work on it, and not those for dates.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst text = \'{"a":1,"b":2}\';\nconst o = JSON.parse(text, (key, value) => key === "b" ? value * 10 : value);\nconsole.log(o.a + o.b);\n```', 'What does this code print?\n\n```js\nconst text = \'{"a":1,"b":2}\';\nconst o = JSON.parse(text, (key, value) => key === "b" ? value * 10 : value);\nconsole.log(o.a + o.b);\n```'), ['21'], B('الدالة مرت على كل خانة، وغيّرت `b` وحدها إلى 20.', 'The function went over each field, and only changed `b`, to 20.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(typeof null, typeof [], Array.isArray([]));\n```', 'What does this code print?\n\n```js\nconsole.log(typeof null, typeof [], Array.isArray([]));\n```'), ['object object true'], B('‏`typeof` لا تفرق بين الثلاثة، فللقائمة سؤالها الخاص.', '`typeof` does not tell them apart, so a list has a question of its own.'), {}),
    Q(B('‏`paidAt: null` صارت سنة 1970 بعد القراءة. ما السبب؟', '`paidAt: null` became the year 1970 after reading. Why?'), [
      '`new Date(null)`',
      '`JSON.stringify(null)`',
      '`typeof null`',
      '`paidAt ?? 1970`'
    ], B('‏`null` تُحسب صفراً، والصفر بداية العد: 1 يناير 1970.', '`null` counts as zero, and zero is where time begins to count: 1 January 1970.')),
    Q(B('أي سجل أنفع لاختبار الذهاب والعودة؟', 'Which record is the most useful for a round-trip test?'), [
      B('فيه `null` وتاريخ وتنصيص', 'one with a `null`, a date and a quote'),
      B('فيه اسم ورقم فقط', 'one with only a name and a number'),
      B('أول سجل في الملف', 'the first record of the file'),
      B('أطول سجل عندك', 'the longest record that you have')
    ], B('الاختبار ينفع بالقيم التي قد تنكسر، لا بالسهلة منها.', 'A test is useful with values that may break, and not with the easy ones.')),
    Q(B('‏`JSON.parse` لم تعطِ خطأ. ما الذي تأكد؟', '`JSON.parse` gave no error. What is certain?'), [
      B('الكتابة سليمة فقط', 'only that the writing is correct'),
      B('كل الخانات موجودة', 'that all the fields are there'),
      B('الأرقام فوق الصفر', 'that the numbers are above zero'),
      B('الملف من برنامجك', 'that the file is from your program')
    ], B('‏`null` وحدها JSON سليم. ما في الداخل تفحصه أنت.', 'A `null` alone is correct JSON. What is inside, you have to check yourself.')),
    Q(B('الملف نسخته 9 وبرنامجك يعرف حتى 3. ماذا تفعل؟', 'The file has version 9, and your program knows up to 3. What do you do?'), [
      B('تتوقف وتطلب تحديث البرنامج', 'stop, and ask for an update'),
      B('تقرؤه كأنه النسخة 3', 'read it as if it were version 3'),
      B('تغيّر الرقم إلى 3 وتحفظ', 'change the number to 3, and save it'),
      B('تبدأ بملف جديد فارغ', 'begin with a new, empty file')
    ], B('لو قرأته وحفظته لمحوت ما أضافه البرنامج الأحدث.', 'If you read and saved it, you would wipe out what the newer program added.')),
    Q(B('بماذا تربط سجل المتجر بسجل الكاشير للعميل نفسه؟', 'With what do you tie the record of the shop to that of the till for one customer?'), [
      B('بالجوال بعد توحيد شكله', 'the phone, in one form'),
      B('بالاسم كما كُتب', 'the name as it was typed'),
      B('بترتيب السجل في الملف', 'the place of the record in the file'),
      B('بالمدينة مع أول حرف', 'the city with the first letter')
    ], B('الاسم يُكتب بأشكال كثيرة ويتكرر بين الناس، والرقم أدق.', 'A name is typed in many ways and shared by many people, and the number is more exact.')),
    O(B('قراءة ملف بيانات من برنامج آخر. رتّب:', 'Reading a file of data from another program. Put it in order.'), [
      B('حوّل النص داخل `try`', 'parse the text in a `try`'),
      B('انظر إلى رقم النسخة', 'look at the number of the version'),
      B('افحص خانات كل سجل', 'check the fields of each record'),
      B('حوّل نصوص الوقت إلى تواريخ', 'turn the texts with a time into dates'),
      B('سلّم السليم إلى باقي البرنامج', 'hand the good ones to the rest of the program')
    ], B('كل شيء يُفحص عند الباب، فيثق الباقي بما يصله.', 'All is checked at the door, so the rest can trust what it gets.'))
  ]
};
