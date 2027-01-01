// JavaScript week 4, day 3 — the copy and the original: a part with slice, two names for one list, a copy with spread and how deep it goes, taking a list apart into names, and pages of ten.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('النسخة والأصل', 'The copy and the original'),
  goal: B('تعرف متى عندك قائمتان ومتى عندك اسمان لواحدة، وتنسخ بالعمق الذي تحتاج إليه، وتوزّع سطراً على أسماء، وتقسم قائمة طويلة إلى صفحات.',
        'Know when you have two lists and when you have two names for one, copy as deep as you need, hand a line out to names, and cut a long list into pages.'),
  learn: [
    L(B('جزء من القائمة: `slice`', 'A part of a list: `slice`'),
      B('«أعطني أكبر ثلاثة»، «آخر خمسة طلبات»، «كل الأسطر ما عدا العناوين». كلها جزء من قائمة.\n\n`list.slice(from, to)` كما في النص تماماً: من المكان `from` إلى **ما قبل** `to`. وتعطي قائمة جديدة، والأصل لا يتغير.\n\n- `slice(0, 3)` أول ثلاثة.\n- `slice(-2)` آخر اثنين.\n- `slice(1)` الكل ما عدا الأول. هكذا تترك سطر العناوين.\n- `slice()` الكل: نسخة.\n\nوإذا طلبت أكثر مما يوجد أخذت ما يوجد، بلا خطأ وبلا فراغات. فـ`slice(0, 3)` على قائمة فيها اثنان تعطي الاثنين.\n\n**العدد هو `to - from`:** `slice(10, 20)` عشرة عناصر. ومن هذا تصنع الصفحات في آخر هذا اليوم.',
        '“Give me the top three”, “the last five orders”, “all the lines but the headings”. All of these are a part of a list.\n\n`list.slice(from, to)` works just as with a text: from the place `from` up to **before** `to`. It gives a new list, and the original does not change.\n\n- `slice(0, 3)` is the first three.\n- `slice(-2)` is the last two.\n- `slice(1)` is all but the first. This is how you leave out a line with headings.\n- `slice()` is all of it: a copy.\n\nWhen you ask for more than there is, you get what there is, with no error and no holes. So `slice(0, 3)` on a list of two gives the two.\n\n**The number is `to - from`:** `slice(10, 20)` is ten elements. From this you build pages, at the end of this day.'),
      `const lines = ["name,total", "Reem,185", "Fahad,310", "Maha,92"];
const data = lines.slice(1);
console.log(data.length, "orders");
console.log(data.slice(0, 2));
console.log(data.slice(-1));
console.log(data.slice(0, 50).length);
console.log("The list still has", lines.length, "lines.");`,
      B('‏`slice(2)` لا تعني «اثنين»، بل «من المكان 2 إلى الآخر». لأول اثنين: `slice(0, 2)`.', '`slice(2)` does not mean “two of them”, but “from place 2 to the end”. For the first two: `slice(0, 2)`.'), { run: 'js' }),
    L(B('اسمان وقائمة واحدة', 'Two names, one list'),
      B('كتبت `const backup = prices;` لتحفظ الأسعار قبل التخفيض. ثم خفّضت `prices`. وفتحت `backup` فوجدت الأسعار المخفّضة! أين النسخة؟\n\nلم تصنع نسخة. القائمة في مكان من الذاكرة، والاسم **ورقة عليها عنوانها**. و`=` تنسخ الورقة لا القائمة. ورقتان وعنوان واحد. من يدخل بأي ورقة يجد الأثاث نفسه.\n\nهذا اسمه **مرجع**. والقاعدة:\n\n- **القيم البسيطة** تُنسخ: الرقم، والنص، و`true`، و`null`.\n- **القوائم والسجلات** يُنسخ عنوانها فقط.\n\nوالآن تفهم لغز اليوم الأول: `[1] === [1]` جوابها لا، لأن `===` تقارن العنوانين. وتفهم لماذا تغيّر السجل في `paid` فيتغيّر في `orders`: القائمتان فيهما عنوان السجل نفسه.\n\nليس هذا خطأ في اللغة. هو سريع، وكثيراً ما تريده. المشكلة حين لا تعرف.',
        'You wrote `const backup = prices;` to keep the prices before a discount. Then you lowered `prices`. And when you opened `backup`, you found the lowered prices! Where is the copy?\n\nYou did not make one. The list is at a place in the memory, and the name is **a note with its address**. The `=` copies the note, and not the list. Two notes, one address. Whoever goes in with either note finds the same furniture.\n\nThis is called **a reference**. And the rule is:\n\n- **Simple values** are copied: a number, a text, `true`, `null`.\n- **Lists and records** only have their address copied.\n\nNow you understand the riddle of day 1: `[1] === [1]` says no, as `===` compares the two addresses. And you understand why a record that changes in `paid` also changes in `orders`: both lists hold the address of the same record.\n\nThis is not a mistake in the language. It is fast, and often it is what you want. The trouble is when you do not know.'),
      `const prices = [92, 110, 45];
const backup = prices;          // a second name, not a copy
prices[0] = 80;
console.log(backup);
console.log(backup === prices);

let a = 92;
let b = a;                      // a number is copied
a = 80;
console.log(a, b);`,
      B('الأعراض دائماً واحدة: شيء تغيّر ولم تلمسه. لا تبحث في السطر الذي ظهر فيه. ابحث عن `=` وُضعت فيها قائمة في اسم ثانٍ.', 'The signs are always the same: something changed, and you did not touch it. Do not search the line where it shows. Look for an `=` that put a list into a second name.'), { run: 'js' }),
    L(B('نسخة حقيقية: `...`', 'A real copy: `...`'),
      B('ثلاث نقاط تفرش ما في القائمة في مكانها:\n\n- `[...prices]` قائمة جديدة فيها العناصر نفسها. نسخة.\n- `[...today, ...yesterday]` قائمتان في واحدة.\n- `[...list, "Noor"]` نسخة وفي آخرها واحد.\n- `Math.max(...prices)` القائمة تصير أرقاماً بينها فواصل.\n\nومع السجلات: `{ ...order, paid: true }` نسخة من الطلب وفيها خانة تغيّرت. الأخير يربح، فضع التغيير **بعد** النقاط.\n\n**ولكن كم هي عميقة؟** النسخة طبقة واحدة. قائمة السجلات تُنسخ، والسجلات داخلها عناوين، فتبقى مشتركة! غيّر `copy[0].total` فيتغير الأصل.\n\nلنسخة كاملة بكل الطبقات: `structuredClone(orders)`. جاهزة في المتصفح وفي Node. ولا تستعملها لكل شيء: نسخ مئة ألف سجل له وقته.\n\nستقرأ في كود قديم `JSON.parse(JSON.stringify(x))` للغرض نفسه. تضيع معها التواريخ وما قيمته `undefined`.',
        'Three dots spread out what is in a list, right where they stand:\n\n- `[...prices]` is a new list with the same elements. A copy.\n- `[...today, ...yesterday]` is two lists in one.\n- `[...list, "Noor"]` is a copy with one more at the end.\n- `Math.max(...prices)` turns the list into numbers with commas in between.\n\nWith records: `{ ...order, paid: true }` is a copy of the order in which one field is different. The last one wins, so put the change **after** the dots.\n\n**But how deep is it?** The copy is one layer. A list of records is copied, and the records in it are addresses, so they remain shared! Change `copy[0].total`, and the original changes.\n\nFor a full copy with all its layers: `structuredClone(orders)`. It is ready in the browser and in Node. Do not use it for everything: copying a hundred thousand records takes its time.\n\nIn older code you will read `JSON.parse(JSON.stringify(x))` for the same purpose. It loses dates, and all that is `undefined`.'),
      `const orders = [{ name: "Reem", total: 185 }, { name: "Maha", total: 92 }];
const copy = [...orders];
copy.push({ name: "Noor", total: 60 });
console.log(orders.length, copy.length);

copy[0].total = 0;
console.log("The original:", orders[0].total);

const full = structuredClone(orders);
full[1].total = 0;
console.log("The original:", orders[1].total);

const changed = { ...orders[1], total: 100 };
console.log(changed, orders[1]);`,
      B('‏`{ total: 100, ...order }` بالترتيب المقلوب: قيمة الطلب القديمة تكتب فوق 100، ولا يتغير شيء. ولا رسالة.', '`{ total: 100, ...order }`, the other way round: the old value of the order writes over the 100, and nothing changes. And there is no message.'), { run: 'js' }),
    L(B('فكّك القائمة إلى أسماء', 'Take a list apart into names'),
      B('في الأسبوع الثالث كتبت: `const total = row[0]; const isFar = row[1]; const isVip = row[2];`. ثلاثة أسطر لتعطي أسماء. وهذا سطر واحد:\n\n`const [total, isFar, isVip] = row;`\n\nالقوسان على **يسار** `=` يعنيان: وزّع. الأول للأول، والثاني للثاني. وهذا أوضح من `row[2]` في كل مكان.\n\n- تترك واحداً بفاصلة: `const [name, , total] = row;`\n- وتجمع الباقي: `const [first, ...rest] = queue;`\n- وقيمة بديلة: `const [name, city = "RYD"] = row;`\n\nوفي الحلقة مباشرة: `for (const [name, total] of rows)`.\n\nومع `split` يظهر جماله: `const [name, city, total] = line.split(",");`. سطر من ملف، وثلاثة أسماء. وكلها **نصوص**، فلا تنس `Number(total)`.\n\nومن السجل بالاسم لا بالمكان: `const { name, total } = order;`. يكفي أن تقرأه اليوم، وفي الأسبوع القادم تستعمله.',
        'In week 3 you wrote: `const total = row[0]; const isFar = row[1]; const isVip = row[2];`. Three lines, only to give names. This is one line:\n\n`const [total, isFar, isVip] = row;`\n\nBrackets to **the left** of the `=` mean: hand them out. The first to the first, the second to the second. It is clearer than a `row[2]` all over the place.\n\n- Leave one out with a comma: `const [name, , total] = row;`\n- Collect the rest: `const [first, ...rest] = queue;`\n- Give a value for when it is missing: `const [name, city = "RYD"] = row;`\n\nRight in the loop: `for (const [name, total] of rows)`.\n\nWith `split` you see its beauty: `const [name, city, total] = line.split(",");`. One line of a file, three names. All of them are **text**, so do not forget `Number(total)`.\n\nFrom a record it goes by name, and not by place: `const { name, total } = order;`. Today it is enough to be able to read it, and next week you use it.'),
      `const line = "Reem,RYD,185";
const [name, city, total] = line.split(",");
console.log(name, city, Number(total) + 25);

const [first, ...rest] = ["Reem", "Fahad", "Maha"];
console.log("Serving", first, "- then", rest);

const rows = [["House", 92], ["Mug", 45]];
for (const [item, price] of rows) {
  console.log(item.padEnd(8), price);
}

let left = "tea", right = "coffee";
[left, right] = [right, left];
console.log(left, right);`,
      B('التوزيع بالمكان لا بالاسم. إذا أضاف سامي عموداً في أول الملف صار `name` رقم الطلب، و`city` اسم العميل، بلا خطأ. في مشروع الشهر تقرأ سطر العناوين بنفسك.', 'They are handed out by place, and not by name. When Sami adds a column at the front of the file, `name` becomes the number of the order and `city` the name, with no error. In the project of the month you read the line with the headings yourself.'), { run: 'js' }),
    L(B('صفحات من عشرة', 'Pages of ten'),
      B('300 طلب لا تُعرض دفعة واحدة. كل المواقع تقسمها صفحات: «41–60 من 300». وهي `slice` وحساب صغير:\n\n- عدد الصفحات: `Math.ceil(length / size)`. الأعلى دائماً، لأن الباقي يحتاج إلى صفحة أيضاً.\n- بداية الصفحة: `(page - 1) * size`. الناس تعد من 1، والأماكن من 0.\n- الصفحة: `slice(start, start + size)`.\n\nجرّب الحدود قبل أن تثق: الصفحة الأولى، والأخيرة الناقصة، وصفحة غير موجودة، وقائمة فارغة.\n\nفي المثال سبعة طلبات، ثلاثة في الصفحة. الأخيرة فيها واحد.\n\n**والنص المعروض** يخطئ فيه الكثيرون: «من» هي `start + 1`، و«إلى» هي `start + shown.length`. من يكتب `start + size` يقول «7–9 من 7» في الصفحة الأخيرة.\n\nوللتقسيم إلى دفعات الشكل نفسه: أرسل ألف رسالة، خمسين في كل مرة: `for (let i = 0; i < list.length; i += 50)` ثم `slice(i, i + 50)`.',
        '300 orders are not shown at once. All web sites cut them into pages: “41–60 of 300”. This is `slice` and a small calculation:\n\n- The number of pages: `Math.ceil(length / size)`. Always up, as what is left over needs a page too.\n- The start of a page: `(page - 1) * size`. People count from 1, and places from 0.\n- The page: `slice(start, start + size)`.\n\nTry the limits before you trust it: the first page, the last one that is not full, a page that does not exist, and an empty list.\n\nIn the example there are seven orders, three on a page. The last page has one.\n\n**And the text that is shown** is where many go wrong: “from” is `start + 1`, and “to” is `start + shown.length`. Whoever writes `start + size` says “7–9 of 7” on the last page.\n\nCutting into batches has the same form. Send a thousand messages, fifty at a time: `for (let i = 0; i < list.length; i += 50)`, and then `slice(i, i + 50)`.'),
      `const orders = [101, 102, 103, 104, 105, 106, 107];
const size = 3;
const pages = Math.ceil(orders.length / size);
for (let page = 1; page <= pages; page++) {
  const start = (page - 1) * size;
  const shown = orders.slice(start, start + size);
  console.log(\`Page \${page} of \${pages}: \${shown.join(" ")}   (\${start + 1}-\${start + shown.length} of \${orders.length})\`);
}
console.log(orders.slice(30, 33));
console.log(Math.ceil(0 / size), "pages for an empty list");`,
      B('‏`Math.round` بدل `Math.ceil` تنجح مع 8 طلبات (2.67) وتفشل مع 7 (2.33): الصفحة الأخيرة تختفي، ومعها طلب لا يراه أحد.', '`Math.round` in place of `Math.ceil` works for 8 orders (2.67), and fails for 7 (2.33): the last page is gone, and with it an order that nobody sees.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اطبع `data.slice(2)` و`data.slice(0, 2)`.', 'In the first example print `data.slice(2)` and `data.slice(0, 2)`.', '‏`[ \'Maha,92\' ]` ثم أول اثنين.', '`[ \'Maha,92\' ]`, and then the first two.'),
    P('في المثال الثاني اجعل `backup` نسخة حقيقية بثلاث نقاط.', 'In the second example make `backup` a real copy, with three dots.', '‏`[ 92, 110, 45 ]` و`false`.', '`[ 92, 110, 45 ]` and `false`.'),
    P('في المثال الثالث بدّل `[...orders]` بـ`structuredClone(orders)`.', 'In the third example replace `[...orders]` with `structuredClone(orders)`.', '‏`The original: 185`. السجلات نُسخت أيضاً.', '`The original: 185`. The records were copied as well.'),
    P('في المثال الرابع أضف `Saudi Arabia` في آخر السطر بعد فاصلة، ولا تغيّر التوزيع.', 'In the fourth example add `,SA` at the end of the line, and do not change the names on the left.', 'لا شيء يتغير: الزائد يُترك بصمت.', 'Nothing changes: what is too much is left out in silence.'),
    P('في المثال الأخير اجعل `size` أربعة، ثم عشرة.', 'In the last example make `size` four, and then ten.', 'صفحتان: `1-4` و`5-7`. ثم صفحة واحدة: `1-7 of 7`.', 'Two pages: `1-4` and `5-7`. Then one page: `1-7 of 7`.'),
    P('ارسم على ورقة سهماً من كل اسم إلى قائمته في المثال الثاني، ثم بعد إصلاحه.', 'On paper draw an arrow from each name to its list for the second example, and then for the repaired one.', 'سهمان إلى صندوق واحد، ثم سهمان إلى صندوقين.', 'Two arrows to one box, and then two arrows to two boxes.')
  ],
  drills: [
    D(B('ضع في `top3` أول ثلاثة أسماء، دون أن تتغير `names`.', 'Put the first three names into `top3`, without changing `names`.'),
      `const names = ['Reem', 'Fahad', 'Maha', 'Noor', 'Omar'];
const top3 = names.splice(0, 3);`,
      { test: `expect(top3.join(), 'Reem,Fahad,Maha', 'top3')
expect(names.length, 5, 'names left')` },
      [B('حرف واحد بين الأمرين.', 'There is one letter between the two commands.'), B('‏`names.slice(0, 3)`', '`names.slice(0, 3)`')],
      `const names = ['Reem', 'Fahad', 'Maha', 'Noor', 'Omar'];
const top3 = names.slice(0, 3);`),
    D(B('خفّض أول سعر في `sale` فقط. `prices` يجب أن تبقى كما هي.', 'Lower the first price in `sale` only. `prices` has to stay as it is.'),
      `const prices = [92, 110];
const sale = prices;
sale[0] = 80;`,
      { test: `expect(prices[0], 92, 'prices[0]')
expect(sale[0], 80, 'sale[0]')` },
      [B('‏`=` تعطي القائمة اسماً ثانياً.', '`=` gives the list a second name.'), B('‏`const sale = [...prices];`', '`const sale = [...prices];`')],
      `const prices = [92, 110];
const sale = [...prices];
sale[0] = 80;`),
    D(B('اصنع `paidOrder`: نسخة من `order` وفيها `paid` صحيحة. الأصل لا يتغير.', 'Make `paidOrder`: a copy of `order` in which `paid` is true. The original does not change.'),
      `const order = { name: 'Reem', paid: false };
const paidOrder = { paid: true, ...order };`,
      { test: `expect(paidOrder.paid, true, 'paidOrder.paid')
expect(order.paid, false, 'order.paid')
expect(paidOrder.name, 'Reem', 'paidOrder.name')` },
      [B('الأخير يربح.', 'The last one wins.'), B('‏`{ ...order, paid: true }`', '`{ ...order, paid: true }`')],
      `const order = { name: 'Reem', paid: false };
const paidOrder = { ...order, paid: true };`),
    D(B('وزّع السطر على `name` و`city` و`total` في سطر واحد. و`total` رقم.', 'Hand the line out to `name`, `city` and `total`. `total` has to be a number.'),
      `const line = 'Maha,JED,92';`,
      { test: `expect(name, 'Maha', 'name')
expect(city, 'JED', 'city')
expect(total, 92, 'total')` },
      [B('‏`const [name, city, text] = line.split(\',\');`', '`const [name, city, text] = line.split(\',\');`'), B('‏`const total = Number(text);`', '`const total = Number(text);`')],
      `const line = 'Maha,JED,92';
const [name, city, text] = line.split(',');
const total = Number(text);`),
    D(B('ضع في `shown` الصفحة الثالثة، وفي `pages` عدد الصفحات. في كل صفحة 4.', 'Put page three into `shown`, and the number of pages into `pages`. There are 4 on a page.'),
      `const list = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const size = 4;
const page = 3;
const pages = Math.round(list.length / size);
const shown = list.slice(page * size, page * size + size);`,
      { test: `expect(pages, 3, 'pages')
expect(shown.join(), '9', 'page 3')` },
      [B('الأعلى دائماً: `Math.ceil`.', 'Always up: `Math.ceil`.'), B('الصفحة الأولى تبدأ من المكان 0: `(page - 1) * size`.', 'Page one begins at place 0: `(page - 1) * size`.')],
      `const list = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const size = 4;
const page = 3;
const pages = Math.ceil(list.length / size);
const start = (page - 1) * size;
const shown = list.slice(start, start + size);`)
  ],
  code: [
    C(B('دفعات، مع سجل بما أُرسل', 'Batches, and a record of what was sent'), `// batches.mjs    node batches.mjs 20     how many in one batch
const size = Number(process.argv[2] ?? 20);
if (!(Number.isInteger(size) && size > 0)) {
  console.error("The size of a batch is a whole number above zero, such as 20.");
  process.exit(1);
}

const phones = [];
for (let i = 1; i <= 47; i++) {
  phones.push(\`9665\${String(i).padStart(8, "0")}\`);      // invented numbers
}

const sent = [];
for (let start = 0; start < phones.length; start += size) {
  const batch = phones.slice(start, start + size);
  console.log(\`Batch of \${batch.length}: \${batch[0]} to \${batch.at(-1)}\`);
  sent.push(...batch);                                   // the real sending comes in week 13
}
console.log(sent.length === phones.length ? "All of them, each once." : "Something is missing!");`, { node: 1, args: ['20'] })
  ],
  words: [
    W('reference', 'عنوان القائمة أو السجل، لا القيمة نفسها', 'the address of a list or a record, and not the value itself', 'Both names hold a reference to the same list.'),
    W('copy', 'نسخة مستقلة', 'a second one that stands by itself', 'Make a copy before you change the prices.'),
    W('shallow copy', 'نسخة من طبقة واحدة، وما في الداخل مشترك', 'a copy of one layer, with what is inside still shared', '`[...orders]` is a shallow copy.'),
    W('spread', 'فرش ما في القائمة بثلاث نقاط', 'to lay out what is in a list, with three dots', '`[...a, ...b]` spreads two lists into one.'),
    W('destructuring', 'توزيع قائمة أو سجل على أسماء', 'handing the parts of a list or a record out to names', '`const [name, city] = row` is destructuring.'),
    W('page size', 'كم عنصراً يُعرض في الصفحة', 'how many elements are shown on one page', 'With a page size of 20, 41 orders need 3 pages.')
  ],
  read: [
    R('MDN: Spread syntax (...)', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax', 'كل استعمالات النقاط الثلاث.', 'All the uses of the three dots.'),
    R('MDN: Shallow copy', 'https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy', 'صفحة قصيرة عن النسخة من طبقة واحدة.', 'A short page on the copy of one layer.')
  ],
  challenge: B('ابحث في كودك من هذا الأسبوع عن سطر يضع قائمة في اسم ثانٍ بـ`=`. هل كنت تريد نسخة أم اسماً ثانياً؟ ثم اكتب برنامجاً فيه قائمة أسعار ونسخة للتخفيض، واختبره بجدول: بعد التخفيض يجب أن تبقى الأصلية كما هي، سعراً سعراً. جرّبه بالنقاط الثلاث وبـ`structuredClone`، مرة مع قائمة أرقام ومرة مع قائمة سجلات، واكتب أي الأربعة فشل.',
        'Search your code of this week for a line that puts a list into a second name with `=`. Did you want a copy, or a second name? Then write a program with a list of prices and a copy for a sale, and test it: after the sale the original has to be as it was, price by price. Try it with the three dots and with `structuredClone`, once with a list of numbers and once with a list of records, and write down which of the four failed.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);\n```', 'What does this code print?\n\n```js\nconst a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);\n```'), ['3'], B('اسمان لقائمة واحدة، فما يُضاف من هنا يظهر هناك.', 'Two names for one list, so what is added here shows there.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [1, 2];\nconst b = [...a];\nb.push(3);\nconsole.log(a.length);\n```', 'What does this code print?\n\n```js\nconst a = [1, 2];\nconst b = [...a];\nb.push(3);\nconsole.log(a.length);\n```'), ['2'], B('النقاط صنعت قائمة جديدة، فالأصل لم يتغير.', 'The dots made a new list, so the original did not change.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst [x, , y] = [5, 6, 7];\nconsole.log(x + y);\n```', 'What does this code print?\n\n```js\nconst [x, , y] = [5, 6, 7];\nconsole.log(x + y);\n```'), ['12'], B('الفاصلة وحدها تترك العنصر الثاني، فيبقى 5 مع 7.', 'The comma by itself leaves out the second: 5 and 7.'), {}),
    Q(B('‏`const copy = [...orders]` ثم غيّرت `copy[0].total` فتغيّر الأصل. لماذا؟', '`const copy = [...orders]`, then you changed `copy[0].total`, and the original changed. Why?'), [
      B('القائمة نُسخت، والسجلات فيها مشتركة', 'the list was copied, and its records are shared'),
      B('النقاط الثلاث لا تصنع نسخة أبداً', 'the three dots never make a copy of a list'),
      B('‏`const` تربط النسخة بالقائمة الأصلية', 'the `const` ties the copy to the first list'),
      B('التغيير في المكان صفر يصيب الاثنين', 'a change at place zero always hits both')
    ], B('نسخة من طبقة واحدة. للكل: `structuredClone(orders)`.', 'It is a copy of one layer. For all of it there is `structuredClone(orders)`.')),
    Q(B('كيف تأخذ كل الأسطر ما عدا سطر العناوين؟', 'How do you take all the lines except the one with the headings?'), [
      '`lines.slice(1)`',
      '`lines.splice(1)`',
      '`lines.slice(0, 1)`',
      '`lines.slice(-1)`'
    ], B('من المكان 1 إلى الآخر. والثاني يقطع من القائمة نفسها.', 'From place 1 to the end. The second one cuts out of the list itself.')),
    Q(B('أي سطر يصنع طلباً جديداً مدفوعاً، ولا يلمس القديم؟', 'Which line makes a new order that is paid, and does not touch the old one?'), [
      '`{ ...order, paid: true }`',
      '`{ paid: true, ...order }`',
      '`order.paid = true`',
      '`const next = order`'
    ], B('النقاط تفرش الخانات القديمة، ثم يأتي التغيير بعدها فيربح.', 'The dots lay out the old fields, and the change comes after them and wins.')),
    Q(B('‏41 طلباً وفي الصفحة 20. كم صفحة؟ وبأي أمر؟', 'There are 41 orders, with 20 on a page. How many pages, and with which command?'), [
      B('3، بـ`Math.ceil`', '3, with `Math.ceil`'),
      B('2، بـ`Math.round`', '2, with `Math.round`'),
      B('2، بـ`Math.floor`', '2, with `Math.floor`'),
      B('3، بـ`Math.max`', '3, with `Math.max`')
    ], B('الطلب الواحد والأربعون يحتاج إلى صفحة أيضاً.', 'Order number forty-one needs a page too.')),
    Q(B('شيء تغيّر في قائمة لم تلمسها. أين تبحث أولاً؟', 'Something changed in a list that you did not touch. Where do you look first?'), [
      B('عن `=` أعطت القائمة اسماً ثانياً', 'for an `=` that gave it a second name'),
      B('في السطر الذي طبع القيمة الخاطئة', 'in the line that printed the wrong value'),
      B('في إعدادات المتصفح أو الطرفية', 'in the settings of the browser or terminal'),
      B('عن `const` يجب أن تصير `let`', 'for a `const` that should become a `let`')
    ], B('التغيير حدث باسم آخر للقائمة نفسها، وقد يكون في آخر الملف.', 'The change was made through another name for the same list, maybe far down in the file.')),
    O(B('عرض الصفحة 2 من قائمة. رتّب:', 'Showing page 2 of a list. Put it in order.'), [
      B('احسب عدد الصفحات', 'work out the number of pages'),
      B('تأكد أن الصفحة موجودة', 'make sure that the page exists'),
      B('احسب البداية `(page - 1) * size`', 'work out the start `(page - 1) * size`'),
      B('خذ الجزء بـ`slice`', 'take the part with `slice`'),
      B('اكتب «من – إلى» بعدد ما ظهر', 'write “from – to” with the number that shows')
    ], B('السؤال عن وجود الصفحة قبل الحساب، والنص من العدد الفعلي.', 'The question whether the page exists comes before the calculation, and the text uses the real number.'))
  ]
};
