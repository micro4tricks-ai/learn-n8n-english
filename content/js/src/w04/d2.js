// JavaScript week 4, day 2 — adding, taking away and finding: push and the queue, splice, a new list with what passes, includes and find, and why nothing is removed while you go over a list.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أضف واحذف وابحث', 'Add, remove and find'),
  goal: B('تضيف إلى قائمة وتأخذ منها من أي طرف، وتحذف الذي تقصده لا غيره، وتبني قائمة مما يمر من سؤالك، وتجد سجلاً برقمه.',
        'Add to a list and take from either end, remove the one that you mean and no other, build a list of what passes your question, and find a record by its number.'),
  learn: [
    L(B('الطابور: أضف في الآخر وخذ من الأول', 'The queue: add at the end, take from the front'),
      B('الطلبات تصل واحداً بعد واحد، والقائمة تكبر. أربعة أوامر للطرفين:\n\n| الأمر | ماذا يفعل | ماذا يعطيك |\n|---|---|---|\n| `push(x)` | يضيف في الآخر | الطول الجديد |\n| `pop()` | يأخذ الأخير | العنصر المأخوذ |\n| `unshift(x)` | يضيف في الأول | الطول الجديد |\n| `shift()` | يأخذ الأول | العنصر المأخوذ |\n\n**طابور** القهوة: `push` لمن يصل، و`shift` لمن يُخدم. من جاء أولاً يُخدم أولاً.\n\n**وكومة** الصحون: `push` ثم `pop`. آخر ما وُضع أول ما يُؤخذ. هكذا يعمل زر التراجع: آخر تغيير يُلغى أولاً.\n\nوأكثر ما ستكتبه `push` داخل حلقة: قائمة فارغة قبلها، ثم تمتلئ.\n\nومن قائمة فارغة تعطي `pop` و`shift` القيمة `undefined`، بلا خطأ. اسأل عن الطول قبل أن تخدم أحداً.',
        'Orders arrive one after another, and the list grows. There are four commands for the two ends:\n\n| The command | What it does | What it gives you |\n|---|---|---|\n| `push(x)` | adds at the end | the new length |\n| `pop()` | takes the last | the element it took |\n| `unshift(x)` | adds at the front | the new length |\n| `shift()` | takes the first | the element it took |\n\n**A queue** for coffee: `push` for who arrives, and `shift` for who is served. First come, first served.\n\n**A pile** of plates: `push` and then `pop`. What was put there last is taken first. This is how an undo button works: the last change is undone first.\n\nWhat you will write most is `push` inside a loop: an empty list before it, which then fills.\n\nFrom an empty list `pop` and `shift` give `undefined`, and no error. Ask about the length before you serve somebody.'),
      `const queue = ["Reem", "Fahad"];
queue.push("Maha");
console.log(queue);
const next = queue.shift();
console.log("Serving", next, "- waiting:", queue.length);

const undo = [];
undo.push("price 92");
undo.push("price 95");
console.log("Take back:", undo.pop());

const list = [];
console.log(list.pop());`,
      B('‏`const list = list.push("Maha")` أو `list = list.push(...)`: تفقد القائمة وتأخذ رقماً! `push` تعطي الطول، والقائمة نفسها تغيّرت. اكتبها وحدها في السطر.', '`list = list.push("Maha")` loses the list, and you hold a number! `push` gives the length, and the list itself has changed. Write it alone on its line.'), { run: 'js' }),
    L(B('في الوسط: `splice`', 'In the middle: `splice`'),
      B('ألغى فهد طلبه وهو في وسط القائمة. `list.splice(start, count)`: من المكان `start` احذف `count` عنصراً. والباقي يقترب فلا يبقى فراغ.\n\n- `splice(1, 1)` احذف الذي في المكان 1.\n- `splice(1, 2)` احذف اثنين من هناك.\n- `splice(1, 0, "Noor")` لا تحذف شيئاً، وأدخل نور في المكان 1.\n- `splice(1, 1, "Noor")` ضع نور مكانه.\n\nوتعطيك قائمة بما حذفته، فيمكنك أن تخبر به.\n\n**كيف تعرف المكان؟** `list.indexOf("Fahad")`، وإذا لم يوجد تعطي ‎-1. وهنا أخطر سطر في هذا اليوم:\n\n`list.splice(list.indexOf("Fhad"), 1)`\n\nالاسم فيه خطأ كتابة، فالمكان ‎-1، و`splice(-1, 1)` تعني **احذف الأخير**. ألغيت طلب شخص آخر بلا أي رسالة! اسأل أولاً: هل المكان ‎-1؟\n\nولا تكتب `delete list[1]`. تترك فراغاً، والطول لا يتغير.',
        'Fahad cancelled, and the order is in the middle of the list. `list.splice(start, count)`: from the place `start` remove `count` elements. The others move up, so no hole is left.\n\n- `splice(1, 1)` removes the one at place 1.\n- `splice(1, 2)` removes two from there.\n- `splice(1, 0, "Noor")` removes nothing, and puts Noor in at place 1.\n- `splice(1, 1, "Noor")` puts Noor in its place.\n\nIt gives you a list of what it removed, so you can report it.\n\n**How do you know the place?** With `list.indexOf("Fahad")`, which gives -1 when there is none. And here is the most dangerous line of this day:\n\n`list.splice(list.indexOf("Fhad"), 1)`\n\nThe name has a typing mistake, so the place is -1, and `splice(-1, 1)` means **remove the last**. You cancelled the order of somebody else, with no message! Ask first whether the place is -1.\n\nAnd do not write `delete list[1]`. It leaves a hole, and the length does not change.'),
      `const queue = ["Reem", "Fahad", "Maha", "Noor"];
const gone = queue.splice(1, 1);
console.log(gone, queue);

queue.splice(1, 0, "Omar");
console.log(queue);

const place = queue.indexOf("Mha");        // a typing mistake
if (place === -1) {
  console.log("Nobody with this name. Nothing was removed.");
} else {
  queue.splice(place, 1);
}
console.log(queue.length);`,
      B('‏`splice` و`slice` حرف واحد بينهما! `slice` تنسخ جزءاً ولا تلمس الأصل، و`splice` تقطع منه. اقرأ الكلمة مرتين قبل أن تشغّل.', '`splice` and `slice` are one letter apart! `slice` copies a part and does not touch the original, and `splice` cuts out of it. Read the word twice before you run it.'), { run: 'js' }),
    L(B('قائمة جديدة مما يمر', 'A new list of what passes'),
      B('تريد الطلبات المدفوعة فقط. عندك طريقتان: تحذف غير المدفوع من القائمة، أو تبني قائمة **جديدة** من المدفوع.\n\nالثانية أفضل دائماً تقريباً:\n\n1. `const paid = [];`\n2. مرّ على القائمة.\n3. إذا مرّ الطلب من السؤال: `paid.push(order);`\n\nالقائمة الأصلية بقيت كما هي، فيمكنك أن تبني منها قائمة ثانية للملغى، وثالثة للرياض. ومن حذف منها لا يستطيع.\n\nهذا مرشّح الأسبوع الثالث، للسجلات بدل الحروف. وفي الأسبوع 7 تكتبه في سطر واحد.\n\n**والبناء يغيّر الشكل أيضاً:** من قائمة سجلات إلى قائمة أسماء: `names.push(order.name);`. ثم `names.join(", ")` فتصير جملة.\n\nوانتبه: القائمتان فيهما **السجلات نفسها** لا نسخ منها. إذا غيّرت السعر في `paid` تغيّر في `orders`. الدرس غداً.',
        'You want the paid orders only. There are two ways: remove from the list what is not paid, or build a **new** list of what is.\n\nThe second is nearly always better:\n\n1. `const paid = [];`\n2. Go over the list.\n3. When the order passes the question: `paid.push(order);`\n\nThe first list stays as it was, so you can build a second from it for what was cancelled, and a third for Riyadh. Whoever removed from it can not.\n\nThis is the filter of week 3, with records and not letters. In week 7 you write it in one line.\n\n**Building also changes the form:** from a list of records to a list of names: `names.push(order.name);`. And then `names.join(", ")` makes a sentence of it.\n\nTake care: both lists hold **the same records**, and not copies. When you change a price in `paid`, it changes in `orders`. That is the lesson of tomorrow.'),
      `const orders = [
  { name: "Reem", total: 185, paid: true },
  { name: "Fahad", total: 310, paid: false },
  { name: "Maha", total: 92, paid: true },
];
const paid = [];
const waiting = [];
for (const order of orders) {
  if (order.paid) {
    paid.push(order);
  } else {
    waiting.push(order.name);
  }
}
console.log(paid.length, "paid of", orders.length);
console.log("Please call:", waiting.join(", "));`,
      B('‏`const paid = orders;` ليست قائمة جديدة! هي اسم ثانٍ للقائمة نفسها، وكل `push` فيها يضيف إلى الطلبات. ابدأ بـ`[]`.', '`const paid = orders;` is not a new list! It is a second name for the same list, and each `push` into it adds to the orders. Begin with `[]`.'), { run: 'js' }),
    L(B('هل هو فيها؟ وأين؟', 'Is it in there? And where?'),
      B('ثلاثة أسئلة عن قائمة قيم:\n\n- `codes.includes("RYD")` هل هو فيها؟ نعم أو لا.\n- `codes.indexOf("RYD")` أين؟ المكان أو ‎-1.\n- `codes.join()` اعرضها كلها.\n\nو`includes` تختصر سلسلة طويلة: بدل `city === "JED" || city === "DMM" || city === "AHB"` تكتب `far.includes(city)`.\n\n**لكنها لا تنفع مع السجلات.** `orders.includes({ id: 7 })` جوابها لا دائماً، لأنها تسأل بـ`===`، والسجل الذي كتبته الآن سجل جديد.\n\nللسجلات توجد `find`:\n\n`orders.find(order => order.id === 7)`\n\nتُقرأ: «من الطلبات جد الطلب الذي رقمه 7». وما بين القوسين سؤال يُسأل عن كل سجل: اسم، ثم `=>`، ثم الشرط. هذه دالة صغيرة، وشرحها الكامل في الأسبوع 6. اليوم انسخ الشكل وغيّر الشرط.\n\nتعطيك **أول** سجل يمر، أو `undefined`. فاسأل قبل أن تقرأ منه.',
        'There are three questions about a list of values:\n\n- `codes.includes("RYD")`: is it in there? Yes or no.\n- `codes.indexOf("RYD")`: where? The place, or -1.\n- `codes.join()`: show all of them.\n\n`includes` shortens a long chain: in place of `city === "JED" || city === "DMM" || city === "AHB"` you write `far.includes(city)`.\n\n**But it is no use with records.** `orders.includes({ id: 7 })` always says no, as it asks with `===`, and the record that you wrote just now is a new one.\n\nFor records there is `find`:\n\n`orders.find(order => order.id === 7)`\n\nIt reads: “from the orders, find the order whose number is 7”. Between the brackets is a question that is asked about each record: a name, then `=>`, then the condition. This is a small function, and week 6 explains it in full. For today copy the form, and change the condition.\n\nIt gives you **the first** record that passes, or `undefined`. So ask before you read from it.'),
      `const far = ["DMM", "AHB", "TIF"];
console.log(far.includes("AHB"), far.includes("RYD"));

const orders = [
  { id: 5, name: "Reem", total: 185 },
  { id: 7, name: "Fahad", total: 310 },
];
console.log(orders.includes({ id: 7, name: "Fahad", total: 310 }));

const order = orders.find(order => order.id === 7);
console.log(order === undefined ? "Not found." : \`\${order.name}: \${order.total}\`);

const other = orders.find(order => order.id === 9);
console.log(other?.name ?? "No order 9.");`,
      B('رقم الطلب من خانة أو رابط نص: `"7" === 7` لا. فيقول البرنامج إن الطلب غير موجود وهو أمامك. حوّل بـ`Number` قبل البحث.', 'The number of an order from a box or a link is text: `"7" === 7` is no. So the program says that the order does not exist, while you see it. Convert with `Number` before you look.'), { run: 'js' }),
    L(B('لا تحذف وأنت تمر', 'Do not remove while you go over it'),
      B('تريد حذف كل الملغى. تكتب حلقة، وفيها `splice`. تبدو صحيحة، وتترك بعضها!\n\nتتبعها بالقلم مع `[x, x, a]`، ونحذف كل `x`:\n\n| `i` | القائمة قبل | ماذا حدث |\n|---|---|---|\n| 0 | `x x a` | حذفنا، فصارت `x a` |\n| 1 | `x a` | نظرنا إلى `a`. والـ`x` الثانية **قفزنا فوقها** |\n\nبعد الحذف يقترب الباقي خطوة، و`i` تقدمت خطوة. فيُترك كل عنصر يأتي بعد محذوف. ومع قائمة ليس فيها ملغيان متتاليان ينجح كل شيء، فلا تكتشفه إلا في يوم مزدحم.\n\n**ثلاثة حلول، بهذا الترتيب:**\n\n1. ابنِ قائمة جديدة مما تريد أن **يبقى**. واضح وسريع.\n2. مرّ من الآخر إلى الأول: `i--`. ما يقترب مررت به قبلاً.\n3. لا تحذف. اكتب في السجل `cancelled: true`. في العمل هذا هو الأصح غالباً: غداً تسأل هدى كم طلباً أُلغي.',
        'You want to remove all that was cancelled. You write a loop with a `splice` in it. It looks right, and it leaves some of them!\n\nFollow it with a pencil for `[x, x, a]`, where we remove each `x`:\n\n| `i` | The list before | What happened |\n|---|---|---|\n| 0 | `x x a` | removed, so it is `x a` |\n| 1 | `x a` | we looked at `a`. The second `x` was **jumped over** |\n\nAfter a removal the others move up by one, and `i` moved on by one. So each element that follows a removed one is left out. In a list without two cancelled orders in a row all works, and you only find out on a busy day.\n\n**Three ways out, in this order:**\n\n1. Build a new list of what should **stay**. It is clear, and fast.\n2. Go from the last to the first: `i--`. What moves up, you have already passed.\n3. Do not remove. Write `cancelled: true` into the record. In a business this is often the right one: tomorrow Huda asks how many orders were cancelled.'),
      `const wrong = ["x", "x", "a", "x", "b"];
for (let i = 0; i < wrong.length; i++) {
  if (wrong[i] === "x") {
    wrong.splice(i, 1);
  }
}
console.log("Wrong:", wrong);

const list = ["x", "x", "a", "x", "b"];
const kept = [];
for (const item of list) {
  if (item !== "x") {
    kept.push(item);
  }
}
console.log("Right:", kept, "and the list is still", list.length);`,
      B('والعكس أخطر: `push` إلى القائمة التي تمر عليها. كل دورة تضيف عنصراً، فلا تصل إلى آخرها أبداً. حلقة بلا نهاية تأكل الذاكرة.', 'The other way round is worse: a `push` into the list that you are going over. Each round adds an element, so you never reach the end. It is an endless loop that eats the memory.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اخدم شخصين آخرين، ثم اطبع `queue`.', 'In the first example serve two more people, and then print `queue`.', '‏`[]`. ولو خدمت ثالثاً لأخذت `undefined`.', '`[]`. With one more you would get `undefined`.'),
    P('في مثال `splice` احذف السؤال واترك `queue.splice(queue.indexOf("Mha"), 1)`. من حُذف؟', 'In the example of `splice` take the question away and leave `queue.splice(queue.indexOf("Mha"), 1)`. Who was removed?', 'نور، الأخير. اطبع القائمة لتراه.', 'Noor, the last one. Print the list to see it.'),
    P('في المثال الثالث ابنِ قائمة ثالثة `large` للطلبات من 180 فأكثر.', 'In the third example build a third list, `large`, for orders from 180 up.', 'فيها ريم وفهد، والقائمتان الأخريان لم تتغيرا.', 'It holds Reem and Fahad, and the other two lists did not change.'),
    P('في المثال الرابع ابحث عن الطلب بالاسم `Fahad` بدل الرقم.', 'In the fourth example look for the order by the name `Fahad`, and not by its number.', '‏`orders.find(order => order.name === "Fahad")`', '`orders.find(order => order.name === "Fahad")`'),
    P('في المثال نفسه غيّر 7 إلى `"7"` واقرأ الناتج.', 'In the same example change 7 to `"7"`, and read the output.', '‏`Not found.`: النص ليس الرقم.', '`Not found.`: the text is not the number.'),
    P('في المثال الأخير مرّ على `wrong` من الآخر إلى الأول.', 'In the last example go over `wrong` from the last to the first.', '‏`for (let i = wrong.length - 1; i >= 0; i--)`، والناتج `[ \'a\', \'b\' ]`.', '`for (let i = wrong.length - 1; i >= 0; i--)`, which gives `[ \'a\', \'b\' ]`.')
  ],
  drills: [
    D(B('وصلت نور، ثم خُدم أول شخص. ضع من خُدم في `served`.', 'Noor arrives, and then the first person is served. Put who was served into `served`.'),
      `const queue = ['Reem', 'Fahad'];
let served = '';`,
      { test: `expect(served, 'Reem', 'served')
expect(queue.join(), 'Fahad,Noor', 'queue')` },
      [B('‏`push` في الآخر، و`shift` من الأول.', '`push` at the end, and `shift` from the front.'), B('‏`served = queue.shift();`', '`served = queue.shift();`')],
      `const queue = ['Reem', 'Fahad'];
let served = '';
queue.push('Noor');
served = queue.shift();`),
    D(B('هذا الكود يحذف آخر شخص حين لا يجد الاسم. اجعله لا يحذف أحداً في هذه الحالة.', 'This code removes the last person when it does not find the name. Make it remove nobody in that case.'),
      `const queue = ['Reem', 'Fahad', 'Maha'];
const name = 'Fhad';
queue.splice(queue.indexOf(name), 1);`,
      { test: `expect(queue.length, 3, 'people in the queue')` },
      [B('ماذا تعطي `indexOf` حين لا تجد؟', 'What does `indexOf` give when it finds nothing?'), B('‏`const place = …; if (place !== -1) { … }`', '`const place = …; if (place !== -1) { … }`')],
      `const queue = ['Reem', 'Fahad', 'Maha'];
const name = 'Fhad';
const place = queue.indexOf(name);
if (place !== -1) {
  queue.splice(place, 1);
}`),
    D(B('ضع في `names` أسماء من دفعوا فقط.', 'Put only the names of those who paid into `names`.'),
      `const orders = [{ name: 'Reem', paid: true }, { name: 'Fahad', paid: false }, { name: 'Maha', paid: true }];
const names = [];
for (const order of orders) {
  names.push(order);
}`,
      { test: `expect(names.join(), 'Reem,Maha', 'names')` },
      [B('سؤال، ثم الخانة لا السجل كله.', 'A question, and then the field and not the whole record.'), B('‏`if (order.paid) { names.push(order.name); }`', '`if (order.paid) { names.push(order.name); }`')],
      `const orders = [{ name: 'Reem', paid: true }, { name: 'Fahad', paid: false }, { name: 'Maha', paid: true }];
const names = [];
for (const order of orders) {
  if (order.paid) {
    names.push(order.name);
  }
}`),
    D(B('جد السجل الذي رقمه `id` وضع اسمه في `name`. القيمة جاءت نصاً من رابط.', 'Find the record with the number `id`, and put its name into `name`. The value came as text, from a link.'),
      `const orders = [{ id: 5, name: 'Reem' }, { id: 7, name: 'Fahad' }];
const id = '7';
const order = orders.find(order => order.id === id);
const name = order?.name ?? 'none';`,
      { test: `expect(name, 'Fahad', 'name')` },
      [B('‏`"7"` ليست 7.', '`"7"` is not 7.'), B('‏`order.id === Number(id)`', '`order.id === Number(id)`')],
      `const orders = [{ id: 5, name: 'Reem' }, { id: 7, name: 'Fahad' }];
const id = '7';
const order = orders.find(order => order.id === Number(id));
const name = order?.name ?? 'none';`),
    D(B('يجب أن يُحذف كل صفر، لكن واحداً يبقى. ضع الناتج الصحيح في `clean`.', 'Each zero should go, and one stays. Put the right result into `clean`.'),
      `const list = [0, 0, 5, 0, 8];
for (let i = 0; i < list.length; i++) {
  if (list[i] === 0) list.splice(i, 1);
}
const clean = list;`,
      { test: `expect(clean.join(), '5,8', 'clean')` },
      [B('لا تحذف من قائمة وأنت تمر عليها.', 'Do not remove from a list while you go over it.'), B('‏`const clean = [];` ثم `push` لما ليس صفراً.', '`const clean = [];`, and then `push` what is not a zero.')],
      `const list = [0, 0, 5, 0, 8];
const clean = [];
for (const n of list) {
  if (n !== 0) clean.push(n);
}`)
  ],
  code: [
    C(B('سلة مشتريات بأوامر', 'A shopping basket with commands'), `// basket.mjs    node basket.mjs +house +mug +filter -mug ?
const basket = [];
for (const typed of process.argv.slice(2)) {
  const sign = typed[0];
  const item = typed.slice(1).trim().toLowerCase();

  if (sign === "+" && item !== "") {
    basket.push(item);
  } else if (sign === "-") {
    const place = basket.indexOf(item);
    if (place === -1) {
      console.log(\`There is no "\${item}" in the basket.\`);
    } else {
      basket.splice(place, 1);
    }
  } else if (sign === "?") {
    console.log(basket.length === 0 ? "Empty." : \`\${basket.length}: \${basket.join(", ")}\`);
  } else {
    console.log(\`Not clear: "\${typed}". Use +item, -item or ?\`);
  }
}`, { node: 1, args: ['+house', '+mug', '+filter', '-mug', '-cup', '?'] })
  ],
  words: [
    W('push', 'إضافة عنصر في آخر القائمة', 'to add an element at the end of a list', 'Push each paid order into the new list.'),
    W('queue', 'طابور: من جاء أولاً يُخدم أولاً', 'a line where the first to come is the first to be served', 'The queue has three people.'),
    W('stack', 'كومة: آخر ما وُضع أول ما يُؤخذ', 'a pile where the last thing put there is taken first', 'The undo button uses a stack.'),
    W('splice', 'حذف أو إدخال في وسط القائمة', 'to remove or to put in, in the middle of a list', '`splice(1, 1)` removes the second element.'),
    W('remove', 'أزال من القائمة', 'to take away from a list', 'Ask for the place before you remove anything.'),
    W('match', 'ما يوافق الشرط', 'something that fits the condition', '`find` gives the first match.')
  ],
  read: [
    R('MDN: Array.prototype.splice()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice', 'كل أشكال الأمر مع أمثلة قصيرة.', 'All the forms of the command, with short examples.'),
    R('MDN: Array.prototype.find()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find', 'البحث في السجلات، وما يعيده حين لا يجد.', 'Looking in records, and what it gives when there is none.')
  ],
  challenge: B('اكتب قائمة مهام بأوامر من الطرفية كالقالب: إضافة، وإنهاء، وعرض. لكن لا تحذف المنتهية: اجعل كل مهمة سجلاً فيه `text` و`done`، والإنهاء يجعل `done` صحيحة. ثم اعرض المتبقي أولاً والمنتهي بعده، وفي الآخر كم أنجزت. أي الأوامر صار أبسط حين توقفت عن الحذف؟',
        'Write a list of tasks with commands from the terminal, like the template: add, finish and show. But do not remove what is finished: make each task a record with `text` and `done`, and finishing sets `done` to true. Then show what is left first, what is finished after it, and at the end how many you did. Which of the commands got simpler when you stopped removing?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst q = ["a", "b"];\nq.push("c");\nq.shift();\nconsole.log(q.join(""));\n```', 'What does this code print?\n\n```js\nconst q = ["a", "b"];\nq.push("c");\nq.shift();\nconsole.log(q.join(""));\n```'), ['bc'], B('أُضيفت `c` في الآخر، وخرجت `a` من الأول.', '`c` was added at the end, and `a` left from the front.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst list = [1, 2, 3, 4];\nlist.splice(1, 2);\nconsole.log(list.join());\n```', 'What does this code print?\n\n```js\nconst list = [1, 2, 3, 4];\nlist.splice(1, 2);\nconsole.log(list.join());\n```'), ['1,4'], B('من المكان 1 حُذف عنصران، وهما 2 و3، وبقي الطرفان.', 'From place 1 two elements were removed: 2 and 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst list = ["x"];\nconst n = list.push("y");\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nconst list = ["x"];\nconst n = list.push("y");\nconsole.log(n);\n```'), ['2'], B('‏`push` تعطي الطول الجديد، لا القائمة ولا العنصر.', '`push` gives the new length, and not the list or the element.'), {}),
    Q(B('‏`list.splice(list.indexOf(name), 1)` والاسم غير موجود. ماذا يحدث؟', '`list.splice(list.indexOf(name), 1)`, and the name is not there. What happens?'), [
      B('يُحذف آخر عنصر', 'the last element goes'),
      B('لا يُحذف أي عنصر', 'no element is removed'),
      B('يُحذف أول عنصر', 'the first element goes'),
      B('يتوقف البرنامج بخطأ', 'the program stops')
    ], B('‏`indexOf` تعطي ‎-1، و`splice(-1, 1)` تعني واحداً من الآخر.', '`indexOf` gives -1, and `splice(-1, 1)` means one from the end.')),
    Q(B('لماذا نبني قائمة جديدة للمدفوع ولا نحذف غير المدفوع؟', 'Why do we build a new list for what is paid, and not remove the rest?'), [
      B('لتبقى القائمة الأصلية لأسئلة أخرى', 'the first list stays for other questions'),
      B('لأن `splice` لا تعمل مع السجلات', '`splice` does not work on records'),
      B('لأن القائمة الجديدة تأخذ ذاكرة أقل', 'a new list takes less of the memory'),
      B('لأن الحذف يحتاج إلى `let` لا `const`', 'removing needs a `let`, not a `const`')
    ], B('بعد دقيقة تسأل هدى عن الملغى، وما حُذف لا يعود.', 'A minute later Huda asks about what was cancelled, and what was removed does not come back.')),
    Q(B('‏`orders.includes({ id: 7 })` تقول لا، والطلب 7 في القائمة. ماذا تكتب؟', '`orders.includes({ id: 7 })` says no, and order 7 is in the list. What do you write?'), [
      '`orders.find(o => o.id === 7)`',
      '`orders.indexOf({ id: 7 })`',
      '`orders.includes(7)`',
      '`orders[7] === true`'
    ], B('‏`includes` تقارن بـ`===`، والسجل الذي كتبته بين القوسين سجل جديد.', '`includes` compares with `===`, and the record that you wrote in the brackets is a new one.')),
    Q(B('حلقة تحذف الملغى بـ`splice` نجحت أمس وتركت واحداً اليوم. ما الفرق؟', 'A loop that removes the cancelled with `splice` worked yesterday, and left one today. What is different?'), [
      B('اليوم يوجد ملغيان متتاليان', 'today two of them are next to each other'),
      B('القائمة اليوم أطول من مئة', 'today the list is longer than a hundred'),
      B('الملغى اليوم في أول القائمة', 'today the cancelled one is the first'),
      B('اليوم أُضيف طلب بعد الحلقة', 'today one was added after the loop')
    ], B('بعد الحذف يقترب التالي خطوة، و`i` تقفز فوقه.', 'After a removal the next one moves up by one, and `i` jumps over it.')),
    Q(B('زر «تراجع» يلغي آخر تغيير. ما الزوج المناسب؟', 'An undo button takes back the last change. Which pair fits?'), [
      '`push` + `pop`',
      '`push` + `shift`',
      '`unshift` + `pop`',
      '`splice` + `indexOf`'
    ], B('كومة: آخر ما دخل أول ما يخرج. والطابور هو `push` مع `shift`.', 'It is a pile: the last one in is the first one out. A queue is `push` with `shift`.')),
    O(B('حذف اسم من قائمة بأمان. رتّب:', 'Removing a name from a list, safely. Put it in order.'), [
      B('نظّف الاسم المكتوب', 'clean the name that was typed'),
      B('ابحث عن مكانه بـ`indexOf`', 'look for its place with `indexOf`'),
      B('إذا كان ‎-1 فأخبر وتوقف', 'when it is -1, say so and stop'),
      B('احذفه بـ`splice(place, 1)`', 'remove it with `splice(place, 1)`'),
      B('اعرض القائمة الجديدة', 'show the list as it is now')
    ], B('السؤال عن ‎-1 بين البحث والحذف، ولا يُترك أبداً.', 'The question about -1 stands between looking and removing, and is never left out.'))
  ]
};
