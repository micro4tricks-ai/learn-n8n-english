// JavaScript week 5, day 3 — a record as a small table: names, values and pairs, from pairs back to a record, the order of the keys, settings over defaults, two records compared, and what changed between yesterday and today.
// Checked 2027-01-02 on Node 24 and in Edge.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('السجل جدول صغير', 'A record is a small table'),
  goal: B('تمر على السجل وترتّبه وتحوّله وتعود به، وتضع الإعدادات فوق البديل بلا مفاجأة، وتقول لمن يسأل ما الذي تغيّر منذ أمس.',
        'Go over a record, sort it, change it and bring it back, put settings over the standard ones with no surprise, and tell those who ask what changed since yesterday.'),
  learn: [
    L(B('أسماء، قيم، أزواج', 'Names, values, pairs'),
      B('`sales` سجل فيه مبيعات كل فرع. لتمر عليه تحوّله إلى قائمة، وعندك ثلاث:\n\n- `Object.keys(sales)` الأسماء: `["Olaya", "Malqa", "Airport"]`\n- `Object.values(sales)` القيم: `[864, 110, 1593.5]`\n- `Object.entries(sales)` أزواج، كل زوج قائمة من اثنين: `[["Olaya", 864], …]`\n\nوما دامت قوائم، فكل ما تعرفه عن القوائم يعمل: `.length` و`toSorted` و`includes` و`Math.max(...)`.\n\n- أكبر مبيعات؟ `Math.max(...Object.values(sales))`.\n- **مَن** صاحبها؟ القيم وحدها لا تعرف أسماءها. رتّب **الأزواج** بالقيمة، وخذ الأول: `toSorted((a, b) => b[1] - a[1])[0]`. المكان 1 في الزوج هو القيمة.\n\nوتقرأ الحلقة بوضوح أكثر بالتفكيك: `for (const [branch, total] of Object.entries(sales))`.\n\n**سجل فارغ؟** `Object.keys(x).length === 0`. لا تكتب `if (x)`: السجل الفارغ «نعم» دائماً، كالقائمة الفارغة.',
        '`sales` is a record with the sales of each branch. To go over it you turn it into a list, and you have three:\n\n- `Object.keys(sales)`, the names: `["Olaya", "Malqa", "Airport"]`\n- `Object.values(sales)`, the values: `[864, 110, 1593.5]`\n- `Object.entries(sales)`, pairs, and each pair is a list of two: `[["Olaya", 864], …]`\n\nAs they are lists, all that you know about lists works: `.length`, `toSorted`, `includes`, `Math.max(...)`.\n\n- The highest sales? `Math.max(...Object.values(sales))`.\n- And **who** made them? The values alone do not know their names. Sort **the pairs** by value, and take the first: `toSorted((a, b) => b[1] - a[1])[0]`. The place 1 in a pair is the value.\n\nA loop is easier to read when you take the pair apart: `for (const [branch, total] of Object.entries(sales))`.\n\n**An empty record?** `Object.keys(x).length === 0`. Do not write `if (x)`: an empty record is always a yes, like an empty list.'),
      `const sales = { Olaya: 864, Malqa: 110, Airport: 1593.5 };

let total = 0;
for (const value of Object.values(sales)) total += value;
console.log("Together:", total, "| highest:", Math.max(...Object.values(sales)));

const ranked = Object.entries(sales).toSorted((a, b) => b[1] - a[1]);
const [best, amount] = ranked[0];
console.log("Best:", best, amount);
for (const [branch, value] of ranked) {
  console.log(branch.padEnd(8), \`\${Math.round((value / total) * 100)}%\`);
}
console.log({} ? "an empty record is a yes" : "no", Object.keys({}).length);`,
      B('‏`for (const x of sales)` خطأ: `sales is not iterable`. والحلقة `for…in` التي ستراها في كود قديم تمر على المفاتيح الموروثة أيضاً. `Object.entries` أوضح وأأمن.', '`for (const x of sales)` is an error: `sales is not iterable`. And the `for…in` loop that you will see in older code also goes over inherited keys. `Object.entries` is clearer and safer.'), { run: 'js' }),
    L(B('من أزواج إلى سجل', 'From pairs back to a record'),
      B('`Object.fromEntries` هي الطريق المعاكس: قائمة أزواج، فيخرج سجل. فيصير كل تغيير في سجل ثلاث خطوات:\n\n**سجل ← أزواج ← غيّر أو اترك ← سجل**\n\nخصم على كل الأسعار؟ أزواج جديدة بأسعار جديدة ثم سجل. حذف ما قيمته صفر؟ اترك الزوج. ترتيب السجل حسب القيمة؟ رتّب الأزواج.\n\n`const cheap = Object.fromEntries(pairs);`\n\nوهي تفهم أزواجاً من مصادر أخرى أيضاً:\n\n- أسطر إعدادات مثل `fee=25`: كل سطر `split("=")` زوج جاهز.\n- العنوان في المتصفح `?city=RYD&page=2`: `Object.fromEntries(new URLSearchParams(text))`.\n\nوكل القيم تصل **نصوصاً**. `fee` هنا `"25"`. التحويل إلى رقم عملك أنت، كما كان مع CSV.\n\n**مفتاح تكرر في الأزواج؟** الأخير يفوز. `?city=RYD&city=JED` تعطي جدة وحدها.',
        '`Object.fromEntries` is the way back: a list of pairs goes in, and a record comes out. So each change to a record is three steps:\n\n**record → pairs → change or leave out → record**\n\nA discount on all the prices? New pairs with new prices, and then a record. Take out what is zero? Leave the pair out. A record sorted by value? Sort the pairs.\n\n`const cheap = Object.fromEntries(pairs);`\n\nIt also understands pairs from other places:\n\n- Lines of settings such as `fee=25`: each line with `split("=")` is a pair that is ready.\n- The address in the browser `?city=RYD&page=2`: `Object.fromEntries(new URLSearchParams(text))`.\n\nAll the values come as **text**. Here `fee` is `"25"`. To turn it into a number is your work, as it was with CSV.\n\n**And a key that comes twice in the pairs?** The last one wins. `?city=RYD&city=JED` gives only Jeddah.'),
      `const prices = { house: 92, yirgacheffe: 110, sample: 0 };
const pairs = [];
for (const [name, price] of Object.entries(prices)) {
  if (price === 0) continue;
  pairs.push([name, Math.round(price * 0.9 * 100) / 100]);
}
console.log(Object.fromEntries(pairs));

const settings = {};
for (const line of "fee=25\\ncity=RYD\\nnote=a=b".split("\\n")) {
  const at = line.indexOf("=");
  settings[line.slice(0, at)] = line.slice(at + 1);
}
console.log(settings, settings.fee + 5, Number(settings.fee) + 5);

console.log(Object.fromEntries(new URLSearchParams("city=RYD&page=2&city=JED")));`,
      B('‏`"note=a=b".split("=")` تعطي ثلاث قطع، فيضيع `b` بصمت. كلمة سر أو رابط فيه `=` ينكسر هكذا. اقطع عند **أول** علامة بـ`indexOf`.', '`"note=a=b".split("=")` gives three pieces, and `b` is lost in silence. A password or a link with a `=` in it breaks this way. Cut at **the first** sign with `indexOf`.'), { run: 'js' }),
    L(B('الترتيب داخل السجل', 'The order in a record'),
      B('المفاتيح تخرج بالترتيب الذي كتبتها به. **إلا** المفاتيح التي هي أعداد صحيحة: تخرج أولاً، من الصغير إلى الكبير.\n\n`{ b: 1, 10: 2, a: 3, 2: 4 }` تخرج: `2`، `10`، `b`، `a`.\n\nمتى يؤذيك هذا؟ سجل مفاتيحه أرقام طلبات، وأنت تريد ترتيب الوصول. أو سنوات تريدها من الأحدث: مهما كتبتها عكساً، عادت من الأقدم.\n\n**القاعدة:** لا تعتمد على ترتيب السجل في شيء يراه إنسان. حوّل إلى أزواج، ورتّب بما تريد، واعرض.\n\nثم اسأل سؤالاً آخر: هل نقصت خانة أم قيمتها صفر؟ في تقرير الأسبوع يظهر السبت ثم الاثنين، والأحد غير موجود لأنه بلا مبيعات. القارئ لا يلاحظ! إذا كانت المفاتيح معروفة (أيام، فروع، أشهر) فمر على **القائمة المعروفة**، لا على ما وُجد:\n\n`for (const day of days) console.log(day, sales[day] ?? 0);`\n\nالصفر المكتوب خبر. والسطر الغائب سر.',
        'Keys come out in the order in which you wrote them. **Except** for keys that are whole numbers: they come first, from the smallest to the largest.\n\n`{ b: 1, 10: 2, a: 3, 2: 4 }` comes out as `2`, `10`, `b`, `a`.\n\nWhen does this hurt? With a record whose keys are numbers of orders, when you want the order in which they came. Or with years that you want from the newest: however you write them, they come back from the oldest.\n\n**The rule:** never rely on the order of a record for something that a person sees. Turn it into pairs, sort them as you want, and show them.\n\nThen ask one more question: is a field missing, or is it zero? In the report of the week there is Saturday and then Monday, and Sunday is not there, as it had no sales. The reader does not notice! When the keys are known (days, branches, months), go over **the known list**, and not over what was found:\n\n`for (const day of days) console.log(day, sales[day] ?? 0);`\n\nA zero that is written is news. A line that is not there is a secret.'),
      `console.log(Object.keys({ b: 1, 10: 2, a: 3, 2: 4 }).join(" "));

const byYear = { 2027: 40, 2026: 310, 2025: 280 };
console.log(Object.keys(byYear).join(" "));
console.log(Object.entries(byYear).toSorted((a, b) => b[0] - a[0]).join(" | "));

const days = ["Sat", "Sun", "Mon", "Tue"];
const sales = { Mon: 420, Sat: 980, Tue: 150 };
for (const day of days) {
  console.log(day, String(sales[day] ?? 0).padStart(5));
}`,
      B('مفتاح كـ`"007"` ليس عدداً عند اللغة بل نص، فيبقى في مكانه. فسجل مفاتيحه `7` و`"007"` و`12` يخرج بترتيب لا يتوقعه أحد. المعرفات التي تبدأ بصفر: احفظها في قائمة.', 'A key such as `"007"` is no number for the language, it is text, and stays in its place. So a record with the keys `7`, `"007"` and `12` comes out in an order that nobody expects. For ids that begin with a zero, use a list.'), { run: 'js' }),
    L(B('إعدادات فوق البديل', 'Settings on top of the standard ones'),
      B('برنامج التقرير له إعدادات: العملة، عدد الأسطر، إظهار الضريبة. أكثر الناس يريدونها كما هي، وهدى تريد تغيير واحدة. اكتب الكل مرة، ثم ضع فوقه ما تغيّر:\n\n`const settings = { ...defaults, ...chosen };`\n\nالأخير يكتب فوق الأول. والترتيب هو المعنى كله: لو عكستهما لما نفع اختيار أحد.\n\n**ثلاثة أفخاخ:**\n\n1. `undefined` **تكتب فوق** البديل. `{ rows: undefined }` تجعل `rows` بلا قيمة، مع أن البديل كان 10. احذف الناقص من `chosen` أولاً.\n2. الطبقة الداخلية تُستبدل **كلها**: `colors: { text: "red" }` تمحو `colors.back`. ادمج الداخلية وحدها أيضاً.\n3. خطأ الإملاء يمر: `{ row: 5 }` يضيف خانة لا يقرؤها أحد، وهدى تتساءل لماذا لم يتغير شيء.\n\nللثالث فحص من سطر: كل مفتاح في `chosen` يجب أن يكون في `defaults`. وإلا فقل اسمه.',
        'The report program has settings: the currency, the number of lines, whether it shows the tax. Most people want them as they are, and Huda wants to change one. Write them all once, and put what changes on top:\n\n`const settings = { ...defaults, ...chosen };`\n\nThe last one is written over the first. And the order is the whole meaning: turned round, nobody\'s choice would count.\n\n**Three traps:**\n\n1. An `undefined` **is written over** the standard value. `{ rows: undefined }` leaves `rows` without a value, although the standard was 10. Take out what is missing from `chosen` first.\n2. An inner layer is replaced **as a whole**: `colors: { text: "red" }` wipes out `colors.back`. Put the inner layers together on their own too.\n3. A spelling mistake passes: `{ row: 5 }` adds a field that nobody reads, and Huda wonders why nothing changed.\n\nFor the third there is a check of one line: each key in `chosen` has to be in `defaults`. If not, say its name.'),
      `const defaults = { currency: "SAR", rows: 10, colors: { text: "black", back: "white" } };
const chosen = { rows: undefined, row: 5, colors: { text: "red" } };

console.log("Simply on top:", { ...defaults, ...chosen });

const given = {};
for (const [key, value] of Object.entries(chosen)) {
  if (!Object.hasOwn(defaults, key)) {
    console.log(\`Unknown setting: \${key}. There is: \${Object.keys(defaults).join(", ")}\`);
  } else if (value !== undefined) {
    given[key] = value;
  }
}
const settings = { ...defaults, ...given, colors: { ...defaults.colors, ...given.colors } };
console.log("With care:", settings);`,
      B('‏`{ ...chosen, ...defaults }` تعمل بلا خطأ، وتهمل كل اختيار. وقد تمر شهوراً، لأن من لم يغيّر شيئاً لا يلاحظ. جرّب دائماً بقيمة **تختلف** عن البديل.', '`{ ...chosen, ...defaults }` runs with no error, and ignores each choice. It may pass for months, as those who changed nothing do not notice. Always try it with a value that is **not** the standard one.'), { run: 'js' }),
    L(B('ما الذي تغيّر منذ أمس؟', 'What changed since yesterday?'),
      B('هل السجلان متساويان؟ `a === b` تسأل: هل هما السجل **نفسه**؟ سجلان بالقيم نفسها وُلدا في مكانين جوابهما «لا».\n\nولتقارن المحتوى تقارن خانة خانة. وما دمت تمر على الخانات فلا تكتفِ بنعم أو لا. اجمع **ما تغيّر**، فهذا ما يريده الناس:\n\n- في اليوم وليس في أمس: **أُضيف**.\n- في أمس وليس في اليوم: **حُذف**.\n- في الاثنين بقيمتين: **تغيّر**، من كذا إلى كذا.\n\nالحيلة: مر على مفاتيح **الاثنين معاً**. `Object.keys({ ...before, ...after })` تعطيها بلا تكرار. من يمر على مفاتيح واحد فقط يفوته نوع كامل من التغيير.\n\nبهذا التقرير الصغير تعرف ما غيّره المورد في قائمة أسعاره، بدل أن تقارن ورقتين بعينك.',
        'Are two records equal? `a === b` asks: are they **the same** record? For two records with the same values that were born in two places, the answer is no.\n\nTo compare what is in them, you compare field by field. And as you go over the fields anyway, do not stop at yes or no. Collect **what changed**, as that is what people want:\n\n- In today\'s and not in yesterday\'s: **added**.\n- In yesterday\'s and not in today\'s: **removed**.\n- In both with two values: **changed**, from this to that.\n\nThe trick: go over the keys of **both**. `Object.keys({ ...before, ...after })` gives them with no repeats. Whoever goes over the keys of only one misses a whole kind of change.\n\nWith this small report you know what the supplier changed in the list of prices, in place of comparing two sheets by eye.'),
      `const before = { house: 92, yirgacheffe: 110, decaf: 88 };
const after = { house: 92, yirgacheffe: 118, colombia: 105 };
console.log(before === after, { a: 1 } === { a: 1 });

let changes = 0;
for (const name of Object.keys({ ...before, ...after })) {
  const was = before[name];
  const now = after[name];
  if (was === now) continue;
  changes += 1;
  if (was === undefined) console.log(\`+ \${name}: \${now}\`);
  else if (now === undefined) console.log(\`- \${name} (was \${was})\`);
  else console.log(\`~ \${name}: \${was} -> \${now} (\${now > was ? "+" : ""}\${(((now - was) / was) * 100).toFixed(1)}%)\`);
}
console.log(\`\${changes} changes\`);`,
      B('مقارنة نصّي JSON للسجلين تبدو اختصاراً ذكياً. لكن `{ a: 1, b: 2 }` و`{ b: 2, a: 1 }` متساويان عندك، ونصاهما مختلفان. فتأخذ «تغيّر» بلا أي تغيير.', 'To compare the JSON texts of two records looks like a clever short way. But `{ a: 1, b: 2 }` and `{ b: 2, a: 1 }` are equal for you, and their texts are not. So you get “changed” where nothing did.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول اطبع أضعف فرع بدل الأفضل.', 'In the first example print the weakest branch in place of the best.', '‏`ranked.at(-1)`: Malqa و110.', '`ranked.at(-1)`: Malqa with 110.'),
    P('في المثال الثاني اقطع السطور بـ`split("=")` بدل `indexOf`، واقرأ `note`.', 'In the second example cut the lines with `split("=")` in place of `indexOf`, and read `note`.', '‏`a` وحدها: القطعة الثالثة ضاعت.', 'Only `a`: the third piece is lost.'),
    P('في المثال الثالث احذف `?? 0` ثم اجمع الأيام الأربعة.', 'In the third example remove the `?? 0`, and then add up the four days.', '‏`NaN`: يوم واحد بلا قيمة أفسد المجموع.', '`NaN`: one day without a value spoiled the sum.'),
    P('في المثال الرابع اعكس الترتيب: `{ ...chosen, ...defaults }`.', 'In the fourth example turn the order round: `{ ...chosen, ...defaults }`.', 'كل اختيار ضاع إلا `row` الغريبة.', 'Each choice is gone, except for the strange `row`.'),
    P('في المثال الخامس مر على مفاتيح `after` وحدها.', 'In the fifth example go over the keys of `after` only.', 'اختفى سطر `decaf`. المحذوف لا يظهر في قائمة اليوم.', 'The line of `decaf` is gone. What was removed does not show in today\'s list.'),
    P('في المثال الخامس اعرض التغييرات من الأكبر نسبة إلى الأصغر.', 'In the fifth example show the changes from the largest percentage to the smallest.', 'اجمع سجلات في قائمة أولاً، ثم `toSorted`، ثم اطبع.', 'First collect records in a list, then `toSorted`, and then print.')
  ],
  drills: [
    D(B('ضع في `best` اسم الفرع صاحب أعلى مبيعات.', 'Put the name of the branch with the highest sales into `best`.'),
      `const sales = { Olaya: 864, Malqa: 110, Airport: 1593.5 };
const best = Math.max(...Object.values(sales));`,
      { test: `expect(best, 'Airport', 'best')` },
      [B('رتّب الأزواج بالقيمة: `b[1] - a[1]`.', 'Sort the pairs by value: `b[1] - a[1]`.'), B('والاسم في المكان 0 من الزوج الأول.', 'The name is in the place 0 of the first pair.')],
      `const sales = { Olaya: 864, Malqa: 110, Airport: 1593.5 };
const best = Object.entries(sales).toSorted((a, b) => b[1] - a[1])[0][0];`),
    D(B('اصنع `dearer`: السجل نفسه وكل سعر زاد 10. الأصل لا يتغير.', 'Make `dearer`: the same record with each price 10 higher. The original does not change.'),
      `const prices = { house: 92, decaf: 88 };
const pairs = [];

const dearer = Object.fromEntries(pairs);`,
      { test: `expect(dearer.house, 102, 'dearer.house')
expect(dearer.decaf, 98, 'dearer.decaf')
expect(prices.house, 92, 'the original')` },
      [B('مر على `Object.entries(prices)`.', 'Go over `Object.entries(prices)`.'), B('‏`pairs.push([name, price + 10]);`', '`pairs.push([name, price + 10]);`')],
      `const prices = { house: 92, decaf: 88 };
const pairs = [];
for (const [name, price] of Object.entries(prices)) pairs.push([name, price + 10]);
const dearer = Object.fromEntries(pairs);`),
    D(B('اطبع مبيعات كل يوم بترتيب `days`، وصفراً لليوم الذي لا بيع فيه.', 'Print the sales of each day in the order of `days`, with a zero for a day without sales.'),
      `const days = ['Sat', 'Sun', 'Mon'];
const sales = { Mon: 420, Sat: 980 };
for (const [day, value] of Object.entries(sales)) console.log(day, value);`,
      { out: `Sat 980
Sun 0
Mon 420` },
      [B('الحلقة على القائمة المعروفة، لا على ما وُجد.', 'Loop over the known list, and not over what was found.'), B('‏`console.log(day, sales[day] ?? 0);`', '`console.log(day, sales[day] ?? 0);`')],
      `const days = ['Sat', 'Sun', 'Mon'];
const sales = { Mon: 420, Sat: 980 };
for (const day of days) console.log(day, sales[day] ?? 0);`),
    D(B('ضع اختيار هدى فوق الإعدادات. لون الخلفية يجب أن يبقى.', 'Put the choice of Huda on top of the settings. The colour at the back has to stay.'),
      `const defaults = { rows: 10, colors: { text: 'black', back: 'white' } };
const chosen = { rows: 5, colors: { text: 'red' } };
const settings = { ...chosen, ...defaults };`,
      { test: `expect(settings.rows, 5, 'rows')
expect(settings.colors.text, 'red', 'colors.text')
expect(settings.colors.back, 'white', 'colors.back')` },
      [B('الأخير يفوز، فمن الأخير؟', 'The last one wins, so who comes last?'), B('والطبقة الداخلية تُدمج وحدها: `colors: { ...defaults.colors, ...chosen.colors }`.', 'And the inner layer is put together on its own: `colors: { ...defaults.colors, ...chosen.colors }`.')],
      `const defaults = { rows: 10, colors: { text: 'black', back: 'white' } };
const chosen = { rows: 5, colors: { text: 'red' } };
const settings = { ...defaults, ...chosen, colors: { ...defaults.colors, ...chosen.colors } };`),
    D(B('اجمع في `changed` أسماء كل ما أُضيف أو حُذف أو تغيّر.', 'Collect in `changed` the names of all that was added, removed or changed.'),
      `const before = { a: 1, b: 2, c: 3 };
const after = { a: 1, b: 5, d: 4 };
const changed = [];
for (const key of Object.keys(after)) {
  if (before[key] !== after[key]) changed.push(key);
}`,
      { test: `expect(changed.toSorted().join(), 'b,c,d', 'changed')` },
      [B('‏`c` حُذفت، فلا تراها في مفاتيح `after`.', 'The `c` was removed, so you do not see it among the keys of `after`.'), B('‏`Object.keys({ ...before, ...after })`', '`Object.keys({ ...before, ...after })`')],
      `const before = { a: 1, b: 2, c: 3 };
const after = { a: 1, b: 5, d: 4 };
const changed = [];
for (const key of Object.keys({ ...before, ...after })) {
  if (before[key] !== after[key]) changed.push(key);
}`)
  ],
  code: [
    C(B('قائمة أسعار المورد: ما الجديد؟', 'The price list of the supplier: what is new?'), `// pricediff.mjs    node pricediff.mjs old.txt new.txt      a line is: name = price
import { readFileSync } from "node:fs";

const lists = [];
for (const file of process.argv.slice(2, 4)) {
  const prices = {};
  for (const line of readFileSync(file, "utf8").split("\\n")) {
    const at = line.indexOf("=");
    if (at === -1) continue;
    const price = Number(line.slice(at + 1));
    if (Number.isNaN(price)) console.error(\`\${file}: not a price: \${line.trim()}\`);
    else prices[line.slice(0, at).trim()] = price;
  }
  lists.push(prices);
}
const [before, after] = lists;
const rows = [];
for (const name of Object.keys({ ...before, ...after })) {
  const was = before[name] ?? null;
  const now = after[name] ?? null;
  if (was === now) continue;
  const percent = was && now ? Math.round(((now - was) / was) * 1000) / 10 : null;
  rows.push({ name, was, now, percent });
}
rows.sort((a, b) => Math.abs(b.percent ?? 0) - Math.abs(a.percent ?? 0));
console.table(rows);
console.log(\`\${rows.length} of \${Object.keys({ ...before, ...after }).length} changed\`);`, { node: 1, args: ["old.txt", "new.txt"], files: { "old.txt": "House blend = 61\nYirgacheffe = 74\nDecaf = 58\n", "new.txt": "House blend = 61\nYirgacheffe = 79.5\nColombia = 70\nCups = ask\n" } })
  ],
  words: [
    W('entry', 'زوج: اسم وقيمته', 'a pair: a name and its value', 'Each entry is a list of two.'),
    W('merge', 'جمع شيئين في واحد', 'to put two things together into one', 'Merge the settings into the defaults.'),
    W('precede', 'جاء قبل غيره', 'to come before another', 'Whole-number keys precede all the others.'),
    W('overwrite', 'كتب فوق القديم فضاع', 'to write over the old value, which is lost', 'The last key overwrites the first.'),
    W('diff', 'ما اختلف بين نسختين', 'what is different between two versions', 'The diff shows three changes.'),
    W('explicit', 'مكتوب صراحة لا مفهوم ضمناً', 'said openly, and not left to be guessed', 'An explicit zero is news.')
  ],
  read: [
    R('javascript.info: Object.keys, values, entries', 'https://javascript.info/keys-values-entries', 'الثلاث مع `fromEntries`، وتمارين قصيرة.', 'The three with `fromEntries`, and short tasks.'),
    R('MDN: Object.fromEntries()', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries', 'من أزواج إلى سجل، بأمثلة.', 'From pairs to a record, with examples.')
  ],
  challenge: B('اكتب أسعار عشرة أشياء تشتريها كل أسبوع كما تتذكرها، في سجل. ثم خذ الأسعار الحقيقية من آخر فاتورة في سجل ثانٍ. شغّل مقارنة اليوم عليهما. أي سعر كانت ذاكرتك أبعد فيه عن الحقيقة؟ وما الذي نسيته كلياً؟',
        'Write the prices of ten things that you buy each week, as you remember them, in a record. Then take the real prices from your last receipt into a second one. Run today\'s comparison on the two. Which price was furthest from the truth in your memory? And what did you forget altogether?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { z: 1, 5: 2, a: 3, 1: 4 };\nconsole.log(Object.keys(o).join(""));\n```', 'What does this code print?\n\n```js\nconst o = { z: 1, 5: 2, a: 3, 1: 4 };\nconsole.log(Object.keys(o).join(""));\n```'), ['15za'], B('الأعداد الصحيحة أولاً من الصغير، ثم الباقي بترتيب كتابته.', 'Whole numbers come first from the smallest, and then the rest as they were written.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst s = { ...{ rows: 10, city: "RYD" }, ...{ rows: 5 } };\nconsole.log(s.rows, s.city);\n```', 'What does this code print?\n\n```js\nconst s = { ...{ rows: 10, city: "RYD" }, ...{ rows: 5 } };\nconsole.log(s.rows, s.city);\n```'), ['5 RYD'], B('الأخير كتب فوق `rows`، وما لم يُذكر بقي كما هو.', 'The last one was written over `rows`, and what it does not name stayed.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst e = Object.entries({ a: 3, b: 9 });\nconsole.log(e.length, e[1][0], e[0][1]);\n```', 'What does this code print?\n\n```js\nconst e = Object.entries({ a: 3, b: 9 });\nconsole.log(e.length, e[1][0], e[0][1]);\n```'), ['2 b 3'], B('زوجان: اسم الثاني في مكانه 0، وقيمة الأول في مكانه 1.', 'Two pairs: the name of the second is in its place 0, and the value of the first in its place 1.'), {}),
    Q(B('‏`Math.max(...Object.values(sales))` أعطت 1593.5. ما الذي لا تعرفه منها؟', '`Math.max(...Object.values(sales))` gave 1593.5. What do you not learn from it?'), [
      B('أي فرع صاحبه', 'which branch it is'),
      B('هل الرقم أكبر من غيره', 'whether it is the largest'),
      B('هل الرقم فوق الألف', 'whether it is above a thousand'),
      B('كم كسراً بعد النقطة', 'how many digits are after the point')
    ], B('القيم وحدها بلا أسماء. رتّب الأزواج لتعرف الاسم مع الرقم.', 'Values alone have no names. Sort the pairs to get the name with the number.')),
    Q(B('تقرير الأسبوع لا يذكر الأحد، ولم ينتبه أحد. ما الحل؟', 'The report of the week has no Sunday, and nobody noticed. What is the repair?'), [
      B('المرور على قائمة الأيام السبعة', 'go over the list of the seven days'),
      B('ترتيب السجل بالأحرف', 'sort the record by letters'),
      B('حذف الأيام ذات الصفر', 'remove the days that are zero'),
      B('إضافة رقم الأسبوع في العنوان', 'add the week number to the title')
    ], B('القائمة المعروفة تُظهر الغائب بصفر، وما وُجد لا يخبر عما لم يوجد.', 'The known list shows an absent day as a zero. What was found says nothing of what was not.')),
    Q(B('‏`{ rows: undefined }` فوق بديل فيه `rows: 10`. ما قيمة `rows`؟', '`{ rows: undefined }` is put over defaults with `rows: 10`. What is `rows`?'), [
      '`undefined`',
      '`10`',
      '`0`',
      '`null`'
    ], B('الخانة موجودة، فقيمتها تُكتب فوق البديل ولو كانت لا شيء.', 'The field is there, so its value is written over the default, even when it is nothing.')),
    Q(B('لماذا لا تقارن سجلين بنصّي JSON؟', 'Why do you not compare two records by their JSON texts?'), [
      B('ترتيب الخانات يغيّر النص', 'the order of the fields changes the text'),
      B('النص أبطأ من أن يُقارن', 'a text is too slow to compare'),
      B('JSON لا يعرف الأرقام', 'JSON knows no numbers'),
      B('المقارنة تغيّر السجلين', 'comparing changes both records')
    ], B('السجلان متساويان في القيم، لكن كتابتهما بترتيب آخر تعطي نصاً آخر.', 'The records have the same values, but written in another order they give another text.')),
    Q(B('تمر على مفاتيح قائمة اليوم وتقارنها بأمس. ما الذي يفوتك؟', 'You go over the keys of today\'s list, and compare with yesterday. What do you miss?'), [
      B('ما حُذف', 'what was removed'),
      B('ما أُضيف اليوم', 'what was added'),
      B('ما زاد سعره', 'what became dearer'),
      B('ما نقص سعره', 'what became cheaper')
    ], B('المحذوف ليس في قائمة اليوم، فلا تصل إليه الحلقة.', 'What was removed is not in today\'s list, so the loop never reaches it.')),
    O(B('حذف الأصناف ذات السعر صفر من سجل الأسعار. رتّب:', 'Taking the products with the price zero out of the record of prices. Put it in order.'), [
      B('حوّل السجل إلى أزواج', 'turn the record into pairs'),
      B('مر على الأزواج', 'go over the pairs'),
      B('اترك ما سعره صفر', 'leave out those with the price zero'),
      B('ضع الباقي في قائمة جديدة', 'put the rest into a new list'),
      B('اصنع منها سجلاً بـ`Object.fromEntries`', 'make a record of it with `Object.fromEntries`')
    ], B('من سجل إلى أزواج، ثم إلى سجل جديد، والأصل لم يُلمس.', 'From a record to pairs, and back to a record. The original is not touched.'))
  ]
};
