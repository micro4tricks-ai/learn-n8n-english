// JavaScript week 4, day 4 — putting things in order: why 10 comes before 9, the small function that compares, names in Arabic and file2 before file10, two keys, and the top three with a fair place for equals.
// Checked 2027-01-02 on Node 24 and in Edge. Timed on this machine: 20,000 names, localeCompare with options 3.1 s, one reused Intl.Collator 0.1 s.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('رتّب كما يرتّب الناس', 'Put in order as people do'),
  goal: B('ترتّب الأرقام والأسماء العربية والملفات المرقمة ترتيباً صحيحاً، دون أن تفسد القائمة الأصلية، وترتّب بمفتاحين، وتعطي المتساوين المرتبة نفسها.',
        'Put numbers, names and numbered files in the right order without spoiling the original list, sort by two keys, and give equals the same rank.'),
  learn: [
    L(B('لماذا 10 قبل 9؟', 'Why does 10 come before 9?'),
      B('`[9, 10, 100, 25].sort()` تعطي `10, 100, 25, 9`. ليس خطأ في حاسوبك!\n\n`sort()` بلا شيء بين القوسين تحوّل كل عنصر إلى **نص**، وتقارن حرفاً بحرف. و`1` قبل `9`، فكل ما يبدأ بواحد يأتي أولاً.\n\nفللأرقام تقول لها كيف تقارن:\n\n`list.sort((a, b) => a - b)`\n\nما بين القوسين دالة صغيرة كالتي في `find` قبل يومين. تأخذ اثنين، `a` و`b`، وتعطي رقماً:\n\n- **سالب**: `a` أولاً.\n- **موجب**: `b` أولاً.\n- **صفر**: متساويان، ويبقى ترتيبهما.\n\nو`a - b` تعطي هذا تماماً: 9 ناقص 10 سالب، فالتسعة أولاً. من الصغير إلى الكبير. واقلبها `b - a` للعكس.\n\nاحفظ الشكلين الآن. في الأسبوع 6 تفهم كل حرف فيهما.\n\nومن يجرّب `sort()` على `[3, 1, 2]` يجدها صحيحة! الخطأ يظهر حين يختلف عدد الخانات.',
        '`[9, 10, 100, 25].sort()` gives `10, 100, 25, 9`. This is not a fault of your computer!\n\n`sort()` with nothing in the brackets turns each element into **text**, and compares letter by letter. And `1` comes before `9`, so all that begins with a one is first.\n\nSo for numbers you tell it how to compare:\n\n`list.sort((a, b) => a - b)`\n\nBetween the brackets is a small function, like the one in `find` the other day. It takes two, `a` and `b`, and gives a number:\n\n- **below zero**: `a` first.\n- **above zero**: `b` first.\n- **zero**: they are equal, and keep their order.\n\nAnd `a - b` gives just that: 9 minus 10 is below zero, so nine is first. From small to large. Turn it round, `b - a`, for the other way.\n\nLearn the two forms by heart for now. In week 6 you understand each letter of them.\n\nWhoever tries `sort()` on `[3, 1, 2]` finds it right! The mistake shows when the numbers differ in length.'),
      `const totals = [9, 10, 100, 25];
console.log([...totals].sort());
console.log([...totals].sort((a, b) => a - b));
console.log([...totals].sort((a, b) => b - a));

console.log([3, 1, 2].sort());                  // looks fine, by luck
console.log([3, 1, 2].sort((a, b) => a > b));   // gives yes or no, not a number`,
      B('‏`(a, b) => a > b` تعطي `true` أو `false`، لا رقماً سالباً. فلا يتغير شيء! ستجدها في إجابات قديمة على الإنترنت، وكانت تنجح أحياناً.', '`(a, b) => a > b` gives `true` or `false`, and never a number below zero. So nothing moves! You will find it in old answers on the web, and it used to work at times.'), { run: 'js' }),
    L(B('هل ترتّب الأصل أم نسخة؟', 'Do you sort the original, or a copy?'),
      B('`sort` ترتّب القائمة **نفسها**. وتعطيك إياها أيضاً، فتظن أنها نسخة:\n\n`const sorted = orders.sort(...);` اسمان لقائمة واحدة، كدرس أمس. والترتيب الذي وصلت به الطلبات ضاع، وكان يقول من جاء أولاً!\n\nالحل كلمة واحدة أطول: **`toSorted`**. تعطي قائمة جديدة مرتبة، والأصل كما هو.\n\n`const sorted = orders.toSorted((a, b) => a.total - b.total);`\n\nوهي في كل المتصفحات منذ 2023، وفي Node من الإصدار 20. وفي كود أقدم ترى `[...orders].sort(...)`، وهو الشيء نفسه.\n\nومثلها أخوات: `toReversed()` تعكس نسخة، و`toSpliced()` تحذف من نسخة، و`with(1, x)` تغيّر عنصراً في نسخة.\n\n**متى `sort` وحدها؟** حين صنعت القائمة أنت في السطر السابق، ولا أحد غيرك ينظر إليها.',
        '`sort` puts **the list itself** in order. It also hands it to you, so you think that it is a copy:\n\n`const sorted = orders.sort(...);` is two names for one list, as in the lesson of yesterday. And the order in which the orders arrived is gone, which told you who came first!\n\nThe answer is a word that is a little longer: **`toSorted`**. It gives a new list in order, and the original stays as it is.\n\n`const sorted = orders.toSorted((a, b) => a.total - b.total);`\n\nIt is in all browsers since 2023, and in Node from version 20. In older code you see `[...orders].sort(...)`, which is the same.\n\nIt has sisters: `toReversed()` turns a copy round, `toSpliced()` removes from a copy, and `with(1, x)` changes one element in a copy.\n\n**When is `sort` alone right?** When you made the list yourself on the line before, and nobody else looks at it.'),
      `const arrived = [
  { name: "Reem", total: 185 },
  { name: "Fahad", total: 310 },
  { name: "Maha", total: 92 },
];
const byTotal = arrived.toSorted((a, b) => b.total - a.total);
for (const order of byTotal) {
  console.log(order.name.padEnd(6), order.total);
}
console.log("First to arrive is still", arrived[0].name);

const wrong = arrived.sort((a, b) => b.total - a.total);
console.log("After sort:", arrived[0].name, wrong === arrived);`,
      B('القائمة الجديدة فيها السجلات نفسها، كما عرفت أمس. الترتيب منفصل، أما تغيير `byTotal[0].total` فيصيب الأصل.', 'The new list holds the same records, as you know from yesterday. The order is separate, but a change to `byTotal[0].total` hits the original.'), { run: 'js' }),
    L(B('رتّب الأسماء للناس', 'Put names in order for people'),
      B('رتّب أسماء عملائك بـ`sort()` وانظر أين ذهبت «ابتسام»: **بعد** «أحمد» و«إيمان». لأن الحاسوب يرتّب برقم الحرف، و`أ` و`إ` و`آ` و`ا` أربعة أرقام. ودفتر الهاتف يعدّها حرفاً واحداً. وفي الإنجليزية يضع كل الكبيرة قبل الصغيرة: `Zed` قبل `ali`.\n\nالذي يعرف كيف ترتّب كل لغة هو `Intl.Collator`:\n\n```js\nconst order = new Intl.Collator("ar", { numeric: true });\nnames.toSorted(order.compare)\n```\n\n- `"ar"` لغة الترتيب.\n- `numeric: true` تقرأ الأرقام داخل النص كأرقام: `file2` قبل `file10`، و«فرع 2» قبل «فرع 10».\n- `order.compare` دالة جاهزة بالشكل الذي تريده `sort`.\n\nوهناك أقصر: `a.localeCompare(b, "ar", { numeric: true })`. تعطي الجواب نفسه، وتحضّر القواعد **في كل مقارنة**. جرّبنا 20 ألف اسم على جهازنا: 3.1 ثانية بها، و0.1 ثانية بـ`Collator` واحد نصنعه مرة. لعشرة أسماء لا فرق.',
        'Put the names of your customers in order with `sort()`, and look where things go. In English all the capitals come before the small letters: `Zed` stands before `ali`. In Arabic it is worse, as the letter `ا` has four forms with four codes, and a phone book counts them as one.\n\nWhat knows how each language is put in order is `Intl.Collator`:\n\n```js\nconst order = new Intl.Collator("en", { numeric: true });\nnames.toSorted(order.compare)\n```\n\n- `"en"` is the language of the order.\n- `numeric: true` reads digits inside a text as numbers: `file2` comes before `file10`, and “Branch 2” before “Branch 10”.\n- `order.compare` is a function that is ready in the form that `sort` wants.\n\nThere is something shorter: `a.localeCompare(b, "en", { numeric: true })`. It gives the same answer, and prepares the rules **at each comparison**. We tried 20 thousand names on our computer: 3.1 seconds with it, and 0.1 with one `Collator` that is made once. For ten names there is no difference.'),
      `const names = ["هدى", "إيمان", "بدر", "ابتسام", "أحمد"];
console.log(names.toSorted().join(" - "));
const arabic = new Intl.Collator("ar", { numeric: true });
console.log(names.toSorted(arabic.compare).join(" - "));

const files = ["file10", "file2", "File1"];
console.log(files.toSorted().join(" "));
const english = new Intl.Collator("en", { numeric: true });
console.log(files.toSorted(english.compare).join(" "));`,
      B('‏`order.compare` بلا قوسين بعدها! أنت تعطي الدالة لـ`sort` لتستعملها، ولا تشغّلها أنت. `order.compare()` تعطي رقماً واحداً، فيقف البرنامج بـ`TypeError`.', '`order.compare` has no brackets after it! You hand the function to `sort`, and do not run it yourself. `order.compare()` gives a single number, and the program stops with a `TypeError`.'), { run: 'js' }),
    L(B('بالمدينة، ثم بالمبلغ', 'By city, and then by amount'),
      B('تقرير هدى: المدن بالترتيب، وفي كل مدينة الأكبر أولاً. مفتاحان للترتيب.\n\nالمقارنة بالأول. إذا أعطت **صفراً**، أي المدينة نفسها، فاسأل الثاني:\n\n`(a, b) => order.compare(a.city, b.city) || b.total - a.total`\n\nتعرف `||` من الأسبوع الثاني: إذا كان اليسار صفراً خذ اليمين. هنا هذا ما نريده تماماً.\n\nاقرأها هكذا: «رتّب بالمدينة، وإذا تساوت فبالمبلغ نزولاً». وتضيف ثالثاً بـ`||` أخرى.\n\n**وترتيب خاص؟** الحالات `new` ثم `paid` ثم `sent` ليست أبجدية. اصنع جدولاً يعطي كل كلمة رقماً، وقارن الأرقام:\n\n`const step = { new: 1, paid: 2, sent: 3 };`\n\n`(a, b) => step[a.status] - step[b.status]`\n\nوإذا كانت خانة ناقصة فالناتج `NaN`، والترتيب يصير عشوائياً بلا رسالة. نظّف قبل أن ترتّب.',
        'The report of Huda: the cities in order, and within each city the largest first. Two keys for one order.\n\nCompare by the first. When it gives **zero**, which means the same city, ask the second:\n\n`(a, b) => order.compare(a.city, b.city) || b.total - a.total`\n\nYou know `||` from week 2: when the left is zero, take the right. Here this is just what we want.\n\nRead it like this: “in order of the city, and when that is equal, of the amount, going down”. You add a third with another `||`.\n\n**And an order of your own?** The states `new`, `paid` and `sent` are not in the order of the alphabet. Make a table that gives each word a number, and compare the numbers:\n\n`const step = { new: 1, paid: 2, sent: 3 };`\n\n`(a, b) => step[a.status] - step[b.status]`\n\nWhen a field is missing the result is `NaN`, and the order becomes random with no message. Clean before you sort.'),
      `const orders = [
  { name: "Reem", city: "RYD", total: 185, status: "sent" },
  { name: "Fahad", city: "JED", total: 310, status: "new" },
  { name: "Maha", city: "RYD", total: 240, status: "paid" },
  { name: "Noor", city: "JED", total: 60, status: "sent" },
];
const order = new Intl.Collator("en");
for (const o of orders.toSorted((a, b) => order.compare(a.city, b.city) || b.total - a.total)) {
  console.log(o.city, o.name.padEnd(6), o.total);
}

const step = { new: 1, paid: 2, sent: 3 };
const byStep = orders.toSorted((a, b) => step[a.status] - step[b.status]);
for (const o of byStep) {
  console.log(o.status, o.name);
}`,
      B('‏`a.total - b.total` مع نصوص من ملف **تعمل**، لأن الطرح يحوّل. ثم تجمعها في السطر التالي فتلتصق. حوّل إلى أرقام عند القراءة، لا عند كل استعمال.', '`a.total - b.total` **works** with text from a file, as minus converts. Then you add them up on the next line, and they join. Convert to numbers when you read, and not at each use.'), { run: 'js' }),
    L(B('أول ثلاثة، والمتساوون', 'The top three, and equals'),
      B('هدى تعطي جائزة لأفضل ثلاثة بائعين. رتّب ثم `slice(0, 3)`. سهل. ثم وصل سؤال من عمر: «مبيعاتي 40 ومبيعات نور 40، فلماذا المركز الثالث لنور وحدها؟»\n\n`slice` تقص عند العدد ولا تعرف العدل. والمرتبة ليست المكان في القائمة: **المتساوون لهم المرتبة نفسها.** 50 أولاً، و45 ثانياً، و40 و40 ثالثاً معاً، ثم 30 **خامساً** لا رابعاً.\n\nكيف تحسبها؟ مرّ على القائمة المرتبة، واحفظ المرتبة. لا تتغير إلا إذا اختلف الرقم عن الذي قبله، وعندها تصير المكان + 1.\n\nثم خذ كل من مرتبته 3 أو أقل، لا أول ثلاثة أماكن.\n\n**ومن يقرر الباقي؟** ليس أنت. قد تقول هدى: نقسم الجائزة، أو الأقدم يفوز. اكتب الأمر سؤالاً لها، وبعد جوابها ضعه مفتاحاً ثانياً في الترتيب.\n\nو`sort` في جافاسكريبت تحفظ ترتيب المتساويين كما جاؤوا. هذا مضمون، فيمكنك الاعتماد عليه.',
        'Huda gives a prize to the best three sellers. Sort, and then `slice(0, 3)`. Easy. Then Omar came and said: Noor and I both sold 40, so why is Noor third, and I am nothing?\n\n`slice` cuts at the number, and does not know what is fair. And a rank is not the place in the list: **equals have the same rank.** 50 is first, 45 second, 40 and 40 are third together, and then 30 is **fifth**, not fourth.\n\nHow do you work it out? Go over the sorted list, and keep the rank. It only changes when the number differs from the one before, and then it is the place + 1.\n\nThen take all whose rank is 3 or better, and not the first three places.\n\n**And who decides the rest?** Not you. Huda may say that the prize is shared, or that the older one wins. Write it down as a question for her, and after the answer make it a second key of the order.\n\nIn JavaScript `sort` keeps equals in the order in which they came. This is guaranteed, so you can rely on it.'),
      `const sellers = [
  { name: "Sami", sold: 30 }, { name: "Noor", sold: 40 }, { name: "Sara", sold: 50 },
  { name: "Omar", sold: 40 }, { name: "Huda", sold: 45 },
];
const sorted = sellers.toSorted((a, b) => b.sold - a.sold);
let rank = 0;
let before = null;
for (let i = 0; i < sorted.length; i++) {
  if (sorted[i].sold !== before) {
    rank = i + 1;
    before = sorted[i].sold;
  }
  const prize = rank <= 3 ? "  prize" : "";
  console.log(\`\${rank}. \${sorted[i].name} \${sorted[i].sold}\${prize}\`);
}`,
      B('‏`sorted.slice(0, 3)` على قائمة غير مرتبة تعطي أول ثلاثة **وصلوا**، والناتج يبدو معقولاً. تأكد أن سطر الترتيب قبلها، وأنك تقص القائمة المرتبة لا الأصل.', '`slice(0, 3)` on a list that is not sorted gives the first three that **arrived**, and the result looks fine. Make sure that the line that sorts is above it, and that you cut the sorted list and not the original.'), { run: 'js' })
  ],
  practice: [
    P('رتّب `[1, 11, 2, 22]` بـ`sort()` في رأسك، ثم شغّل.', 'Put `[1, 11, 2, 22]` in order with `sort()` in your head, and then run it.', '‏`[ 1, 11, 2, 22 ]`: حرفاً بحرف.', '`[ 1, 11, 2, 22 ]`: letter by letter.'),
    P('في المثال الثاني رتّب من الأصغر إلى الأكبر.', 'In the second example sort from the smallest to the largest.', '‏`a.total - b.total`، ومها أولاً.', '`a.total - b.total`, and Maha is first.'),
    P('في المثال الثالث احذف `numeric: true` من الإنجليزية.', 'In the third example take `numeric: true` out of the English one.', '‏`File1 file10 file2`: عادت الأرقام حروفاً.', '`File1 file10 file2`: the digits are letters again.'),
    P('رتّب أسماء عشرة من أقاربك بـ`sort()` ثم بـ`Intl.Collator("ar")`.', 'Put the names of ten relatives in order with `sort()`, and then with `Intl.Collator`, in the language of the names.', 'من يبدأ اسمه بهمزة ينتقل إلى مكانه.', 'Names with a small first letter, or with an accent, move to their right place.'),
    P('في المثال الرابع اجعل المبلغ من الأصغر داخل المدينة.', 'In the fourth example put the amounts within a city from the smallest.', '‏`JED Noor 60` أول سطر.', '`JED Noor 60` is the first line.'),
    P('في المثال الخامس اجعل مبيعات هدى 40.', 'In the fifth example let Huda have sold 40.', '‏`1. Sara` ثم ثلاثة في المرتبة 2، ثم `5. Sami`.', '`1. Sara`, then three with rank 2, and then `5. Sami`.')
  ],
  drills: [
    D(B('رتّب الأسعار من الأصغر في `sorted`، و`prices` لا تتغير.', 'Put the prices in order from the smallest in `sorted`, without changing `prices`.'),
      `const prices = [110, 9, 45, 1250];
const sorted = prices.sort();`,
      { test: `expect(sorted.join(), '9,45,110,1250', 'sorted')
expect(prices.join(), '110,9,45,1250', 'prices')` },
      [B('بلا دالة تُقارن كنصوص.', 'With no function they are compared as text.'), B('‏`prices.toSorted((a, b) => a - b)`', '`prices.toSorted((a, b) => a - b)`')],
      `const prices = [110, 9, 45, 1250];
const sorted = prices.toSorted((a, b) => a - b);`),
    D(B('رتّب السجلات بالمبلغ من الأكبر، في `best`.', 'Put the records in order of the amount, the largest first, in `best`.'),
      `const orders = [{ n: 'Reem', total: 185 }, { n: 'Fahad', total: 1310 }, { n: 'Maha', total: 920 }];
const best = orders.toSorted((a, b) => b - a);`,
      { test: `expect(best[0].n, 'Fahad', 'first')
expect(best[2].n, 'Reem', 'last')` },
      [B('السجل ناقص السجل ليس رقماً.', 'A record minus a record is not a number.'), B('‏`b.total - a.total`', '`b.total - a.total`')],
      `const orders = [{ n: 'Reem', total: 185 }, { n: 'Fahad', total: 1310 }, { n: 'Maha', total: 920 }];
const best = orders.toSorted((a, b) => b.total - a.total);`),
    D(B('رتّب الملفات كما يرتبها إنسان: 2 قبل 10.', 'Put the files in order as a person would: 2 before 10.'),
      `const files = ['inv-10.pdf', 'inv-2.pdf', 'inv-1.pdf'];
const sorted = files.toSorted();`,
      { test: `expect(sorted.join(' '), 'inv-1.pdf inv-2.pdf inv-10.pdf', 'sorted')` },
      [B('‏`new Intl.Collator(\'en\', { numeric: true })`', '`new Intl.Collator(\'en\', { numeric: true })`'), B('ثم `files.toSorted(order.compare)`، بلا قوسين.', 'Then `files.toSorted(order.compare)`, with no brackets after it.')],
      `const files = ['inv-10.pdf', 'inv-2.pdf', 'inv-1.pdf'];
const order = new Intl.Collator('en', { numeric: true });
const sorted = files.toSorted(order.compare);`),
    D(B('رتّب بالمدينة، ثم بالمبلغ من الأكبر، في `sorted`.', 'Put them in order of the city, and then of the amount from the largest, in `sorted`.'),
      `const list = [{ c: 'RYD', t: 5 }, { c: 'JED', t: 2 }, { c: 'RYD', t: 9 }, { c: 'JED', t: 7 }];
const order = new Intl.Collator('en');
const sorted = list.toSorted((a, b) => order.compare(a.c, b.c));`,
      { test: `expect(sorted.map(x => x.c + x.t).join(' '), 'JED7 JED2 RYD9 RYD5', 'sorted')` },
      [B('إذا كانت المدينة نفسها فالناتج صفر.', 'When the city is the same, the result is zero.'), B('أضف `|| b.t - a.t`.', 'Add `|| b.t - a.t`.')],
      `const list = [{ c: 'RYD', t: 5 }, { c: 'JED', t: 2 }, { c: 'RYD', t: 9 }, { c: 'JED', t: 7 }];
const order = new Intl.Collator('en');
const sorted = list.toSorted((a, b) => order.compare(a.c, b.c) || b.t - a.t);`),
    D(B('القائمة مرتبة. ضع في `winners` أسماء كل من له أحد أكبر رقمين، مع المتساوين.', 'The list is sorted. Put into `winners` the names of all whose rank is 2 or better, with the equals.'),
      `const sorted = [{ n: 'Sara', s: 50 }, { n: 'Noor', s: 40 }, { n: 'Omar', s: 40 }, { n: 'Sami', s: 30 }];
const winners = [];
for (const x of sorted.slice(0, 2)) {
  winners.push(x.n);
}`,
      { test: `expect(winners.join(), 'Sara,Noor,Omar', 'winners')` },
      [B('الحد هو رقم صاحب المكان الثاني: `sorted[1].s`.', 'The limit is the number of the one at the second place: `sorted[1].s`.'), B('مرّ على الكل، وخذ من `x.s >= sorted[1].s`.', 'Go over all of them, and take those with `x.s >= sorted[1].s`.')],
      `const sorted = [{ n: 'Sara', s: 50 }, { n: 'Noor', s: 40 }, { n: 'Omar', s: 40 }, { n: 'Sami', s: 30 }];
const winners = [];
for (const x of sorted) {
  if (x.s >= sorted[1].s) winners.push(x.n);
}`)
  ],
  code: [
    C(B('رتّب كما تريد من سطر الأوامر', 'Sort as you like, from the command line'), `// sort.mjs    node sort.mjs city     or: total, name
const orders = [
  { name: "Reem", city: "RYD", total: 185 },
  { name: "fahad", city: "JED", total: 1310 },
  { name: "Maha", city: "RYD", total: 92 },
  { name: "Abu Ali", city: "JED", total: 240 },
];
const text = new Intl.Collator("en", { numeric: true });

const by = process.argv[2] ?? "total";
let sorted;
if (by === "total") {
  sorted = orders.toSorted((a, b) => b.total - a.total);
} else if (by === "city" || by === "name") {
  sorted = orders.toSorted((a, b) => text.compare(a[by], b[by]) || b.total - a.total);
} else {
  console.error(\`I can not sort by "\${by}". Use total, city or name.\`);
  process.exit(1);
}
for (const o of sorted) {
  console.log(o.name.padEnd(10) + o.city.padEnd(5) + String(o.total).padStart(6));
}`, { node: 1, args: ['city'] })
  ],
  words: [
    W('sort', 'ترتيب', 'to put in order', 'Sort the orders by city.'),
    W('compare function', 'دالة تأخذ اثنين وتقول أيهما أولاً', 'a function that takes two and says which comes first', '`(a, b) => a - b` is a compare function.'),
    W('ascending', 'من الصغير إلى الكبير', 'from small to large', 'Ascending order puts the cheapest first.'),
    W('descending', 'من الكبير إلى الصغير', 'from large to small', 'The report is in descending order.'),
    W('rank', 'المرتبة، والمتساوون فيها سواء', 'the position in a contest, the same for equals', 'Two sellers share rank 3.'),
    W('tie', 'تساوٍ بين اثنين أو أكثر', 'when two or more are equal', 'With a tie the prize is shared.')
  ],
  read: [
    R('MDN: Array.prototype.sort()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort', 'الصفحة الرسمية، وأولها عن تحويل العناصر إلى نص.', 'The official page, which begins with how the elements are turned into text.'),
    R('MDN: Intl.Collator', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator', 'خيارات الترتيب لكل لغة.', 'The options for putting text in order, for each language.')
  ],
  challenge: B('خذ مجلداً على جهازك فيه ملفات مرقمة، واكتب أسماءها في قائمة بترتيب مخلوط. رتّبها بثلاث طرق: `sort()`، و`Collator` بلا `numeric`، ومعها. قارن كل ناتج بترتيب مستكشف الملفات في Windows. ثم أضف ملفين بالاسم نفسه بحروف كبيرة وصغيرة: من يأتي أولاً؟ وهل يهمك؟',
        'Take a folder on your computer with numbered files, and write their names in a list, in a mixed order. Put them in order in three ways: with `sort()`, with a `Collator` without `numeric`, and with it. Compare each result with the order in the file window of Windows. Then add two files with the same name in capitals and in small letters: which comes first? And does it matter to you?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log([5, 40, 300].sort().join());\n```', 'What does this code print?\n\n```js\nconsole.log([5, 40, 300].sort().join());\n```'), ['300,40,5'], B('تُقارن كنصوص: `3` قبل `4`، و`4` قبل `5`.', 'They are compared as text: `3` comes before `4`, and `4` before `5`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log([5, 40, 300].sort((a, b) => b - a)[0]);\n```', 'What does this code print?\n\n```js\nconsole.log([5, 40, 300].sort((a, b) => b - a)[0]);\n```'), ['300'], B('‏`b - a` من الكبير إلى الصغير، فالأول هو الأكبر.', '`b - a` goes from large to small, so the first one is the largest.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [3, 1, 2];\nconst b = a.toSorted((x, y) => x - y);\nconsole.log(a[0], b[0]);\n```', 'What does this code print?\n\n```js\nconst a = [3, 1, 2];\nconst b = a.toSorted((x, y) => x - y);\nconsole.log(a[0], b[0]);\n```'), ['3 1'], B('‏`toSorted` أعطت قائمة جديدة، والأصل لم يتحرك.', '`toSorted` gave a new list, and the original did not move.'), {}),
    Q(B('ماذا تعني النتيجة السالبة من دالة المقارنة؟', 'What does a result below zero from the compare function mean?'), [
      B('‏`a` تأتي أولاً', '`a` comes first'),
      B('‏`b` تأتي أولاً', '`b` comes first'),
      B('الاثنان متساويان', 'the two are equal'),
      B('المقارنة فشلت', 'the comparison failed')
    ], B('‏9 ناقص 10 سالب، والتسعة أولاً. الموجب عكسه، والصفر تساوٍ.', '9 minus 10 is below zero, and nine is first. Above zero is the other way, and zero is a tie.')),
    Q(B('لماذا لا تكتب `const sorted = orders.sort(...)`؟', 'Why do you not write `const sorted = orders.sort(...)`?'), [
      B('لأنها ترتّب الأصل أيضاً', 'it puts the original in order too'),
      B('لأن `sort` لا تعطي أي شيء', '`sort` does not give you anything'),
      B('لأنها لا تعمل مع السجلات', 'it does not work on records'),
      B('لأن `const` تمنع الترتيب', 'a `const` can not be sorted')
    ], B('الاسمان لقائمة واحدة، وترتيب الوصول ضاع. استعمل `toSorted`.', 'Both names are for one list, and the order of arrival is lost. Use `toSorted`.')),
    Q(B('قائمة الفروع: «فرع 10» قبل «فرع 2». ما الحل؟', 'In the list “Branch 10” stands before “Branch 2”. What do you do?'), [
      B('‏`Intl.Collator` مع `numeric: true`', '`Intl.Collator` with `numeric: true`'),
      B('‏`(a, b) => a - b` على الأسماء', '`(a, b) => a - b` on the names'),
      B('أكتب «فرع 02» في كل مكان', 'write “Branch 02” all over the place'),
      B('‏`sort()` مرتين متتاليتين', '`sort()` two times in a row')
    ], B('يقرأ الرقم داخل النص كرقم. والطرح بين نصين كهذين `NaN`.', 'It reads the digits inside a text as a number. Minus between two such texts is `NaN`.')),
    Q(B('‏`compare(a.city, b.city) || b.total - a.total`. متى يُستعمل الجزء الثاني؟', '`compare(a.city, b.city) || b.total - a.total`. When is the second part used?'), [
      B('حين تكون المدينة نفسها', 'when the city is the same'),
      B('حين تختلف المدينتان', 'when the cities are different'),
      B('حين يكون المبلغ صفراً', 'when the amount is zero'),
      B('في كل مقارنة بعد الأولى', 'in each round after the first')
    ], B('المقارنة تعطي صفراً عند التساوي، و`||` تأخذ اليمين عندها.', 'The comparison gives zero for equals, and then `||` takes the right side.')),
    Q(B('المبيعات مرتبة: 50، 45، 40، 40، 30. ما مرتبة صاحب الـ30؟', 'The sales in order: 50, 45, 40, 40, 30. What is the rank of the one with 30?'), [
      '5',
      '4',
      '3',
      '6'
    ], B('المتساويان أخذا المرتبة 3 معاً، وقبله أربعة أشخاص.', 'The two equals share rank 3, and there are four people in front.')),
    O(B('أفضل ثلاثة في كل مدينة. رتّب:', 'The best sellers of each city, in a report. Put it in order.'), [
      B('حوّل المبالغ إلى أرقام', 'turn the amounts into numbers'),
      B('رتّب نسخة بالمدينة ثم المبلغ', 'sort a copy by city and then amount'),
      B('مرّ على القائمة المرتبة', 'go over the sorted list'),
      B('ابدأ المرتبة من جديد مع كل مدينة', 'begin the rank again at each new city'),
      B('اطبع من مرتبته 3 أو أقل', 'print those with rank 3 or better')
    ], B('التحويل قبل الترتيب، والمرتبة تُحسب على القائمة المرتبة فقط.', 'Convert before you sort, and work out the rank on the sorted list only.'))
  ]
};
