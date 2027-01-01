// JavaScript week 2, day 3 — numbers: the order of operations, the remainder, why 0.1 + 0.2 is not 0.3, money in whole halalas, the four ways to round, and a number too large to be exact.
// Checked 2027-01-01 on Node 24 and in Edge; each surprising result below was printed by the computer.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حساب لا يخطئ في هللة', 'Sums that are right to the halala'),
  goal: B('تعرف من يُحسب أولاً، وماذا يبقى بعد القسمة، ولماذا لا يساوي 0.1 + 0.2 الرقم 0.3، ثم تحسب المال بالهللات كما تفعل أنظمة الدفع.',
        'Know what is worked out first, what is left after dividing, and why 0.1 + 0.2 is not 0.3, and then calculate money in halalas as payment systems do.'),
  learn: [
    L(B('من يُحسب أولاً؟', 'What is worked out first?'),
      B('سارة تحسب متوسط كيسين، الأول بـ23 والثاني بـ55: `23 + 55 / 2`. ظهر 50.5. والمتوسط الصحيح 39!\n\nالحاسوب لا يقرأ من اليسار إلى اليمين فقط. عنده ترتيب، هو ترتيب المدرسة:\n\n1. ما بين **القوسين** `( )`.\n2. الأُس `**`.\n3. الضرب والقسمة والباقي: `*` و`/` و`%`.\n4. الجمع والطرح.\n\nوما كان في الدرجة نفسها فمن اليسار. فحسب `55 / 2` أولاً، ثم جمع.\n\nالصحيح: `(23 + 55) / 2`.\n\nولا تحفظ الترتيب كله. ضع القوسين **كلما شككت**؛ لا تكلف شيئاً، ومن يقرأ بعدك يفهم قصدك. وأحسن من القوسين أن تعطي الجزء اسماً: `const sum = 23 + 55;`.\n\nو`**` للأس: `1.05 ** 3` تعني 1.05 مضروبة في نفسها ثلاث مرات. تستعملها حين يزيد السعر 5% كل سنة، ثلاث سنوات.',
        'Sara works out the average of two bags, one at 23 and one at 55: `23 + 55 / 2`. It shows 50.5. And the right average is 39!\n\nA computer does not simply read from left to right. It has an order, and it is the order that you learned at school:\n\n1. What is inside **brackets** `( )`.\n2. The power `**`.\n3. Multiplying, dividing and the remainder: `*`, `/` and `%`.\n4. Adding and subtracting.\n\nWhat is on the same step goes from the left. So it worked out `55 / 2` first, and then added.\n\nWhat is right: `(23 + 55) / 2`.\n\nDo not learn the whole order by heart. Put brackets **whenever you have a doubt**; they cost nothing, and whoever reads after you sees what you meant. Even better than brackets is to give the part a name: `const sum = 23 + 55;`.\n\nAnd `**` is the power: `1.05 ** 3` means 1.05 multiplied by itself, three times in all. You use it when a price goes up by 5% each year, for three years.'),
      `console.log(23 + 55 / 2);
console.log((23 + 55) / 2);
const sum = 23 + 55;
console.log(sum / 2);
console.log(2 + 3 * 4 ** 2);
console.log(100 * 1.05 ** 3);
console.log(100 - 20 - 5);`,
      B('الخصم أشهر ضحية: `price - price * 10 / 100` صحيحة، و`price - 10 / 100` تطرح 0.1 ريال فقط. الناتج يبدو سعراً معقولاً، فلا ينتبه أحد.', 'A discount is the best-known victim: `price - price * 10 / 100` is right, and `price - 10 / 100` only takes off 0.1 of a riyal. The result looks like a fair price, so nobody notices.'), { run: 'js' }),
    L(B('الباقي `%`: كم يبقى بعد القسمة؟', 'The remainder `%`: what is left after dividing?'),
      B('عند هدى 26 كيساً، والصندوق يتسع لـ6. كم صندوقاً ممتلئاً، وكم كيساً يبقى؟\n\n- الصناديق: `Math.floor(26 / 6)` أي 4. ‏`Math.floor` تحذف الكسر.\n- الباقي: `26 % 6` أي **2**.\n\n‏`%` هنا ليست النسبة المئوية. هي «ما يبقى».\n\nوأين تفيدك؟\n\n| السؤال | الكود |\n|---|---|\n| هل الرقم زوجي؟ | `n % 2 === 0` |\n| كم دقيقة بعد الساعات الكاملة؟ | `135 % 60` أي 15 |\n| كل خامس عميل له هدية | `id % 5 === 0` |\n| اليوم بعد 10 أيام، في أسبوع من 7 | `(day + 10) % 7` |\n\nوللسالب مفاجأة: `-1 % 7` تعطي `-1` لا 6. فمن يرجع يوماً من الأحد (0) يقع خارج الأسبوع. الحل أن تضيف 7 قبل الباقي: `(day - 1 + 7) % 7`.',
        'Huda has 26 bags, and a box takes 6. How many full boxes, and how many bags are left?\n\n- The boxes: `Math.floor(26 / 6)`, which is 4. `Math.floor` takes the fraction away.\n- What is left: `26 % 6`, which is **2**.\n\nHere `%` is not the percent sign. It is “what is left”.\n\nWhere is it useful?\n\n| The question | The code |\n|---|---|\n| is the number even? | `n % 2 === 0` |\n| how many minutes after the full hours? | `135 % 60`, which is 15 |\n| each fifth customer gets a gift | `id % 5 === 0` |\n| the day after 10 days, in a week of 7 | `(day + 10) % 7` |\n\nWith a negative number there is a surprise: `-1 % 7` gives `-1`, and not 6. So whoever goes one day back from Sunday (0) falls out of the week. The repair is to add 7 before the remainder: `(day - 1 + 7) % 7`.'),
      `const bags = 26;
console.log(Math.floor(bags / 6), "full boxes,", bags % 6, "left");
console.log(207 % 2 === 0);
console.log(\`\${Math.floor(135 / 60)} h \${135 % 60} min\`);
const sunday = 0;
console.log((sunday + 10) % 7);
console.log((sunday - 1) % 7);
console.log((sunday - 1 + 7) % 7);`,
      B('كم صندوقاً **تحتاج** لـ26 كيساً؟ خمسة لا أربعة! الكيسان الباقيان يحتاجان إلى صندوق. للحاجة استعمل `Math.ceil`، وللممتلئ `Math.floor`.', 'How many boxes do you **need** for 26 bags? Five, and not four! The two bags that are left need a box, too. For what you need use `Math.ceil`, and for what is full `Math.floor`.'), { run: 'js' }),
    L(B('لماذا 0.1 + 0.2 ليس 0.3؟', 'Why is 0.1 + 0.2 not 0.3?'),
      B('اطبعها: `0.30000000000000004`. واسأل `0.1 + 0.2 === 0.3`، والجواب `false`.\n\nاكتب ثلثاً بأرقامنا: `0.3333…`. لا ينتهي، فتقف عند حد. جمعت ثلاثة أثلاث فصار 0.9999 لا 1. الحاسوب عنده المشكلة نفسها مع أرقام **أخرى**: يحفظ الكسور بالأنصاف والأرباع والأثمان، والعُشر فيها لا ينتهي. فكل 0.1 عنده تقريب قريب جداً.\n\nليس عيباً في جافاسكريبت. بايثون وExcel واللغات الأخرى تحفظ الكسور هكذا.\n\nمتى يؤذيك؟\n\n1. **المقارنة:** `total === 0.3` قد تكون `false` والمبلغ صحيح.\n2. **التقريب على الحد:** `(1.005).toFixed(2)` تعطي `1.00` لا `1.01`، لأن المحفوظ أقل من 1.005 بشيء لا يُرى.\n3. **الجمع الطويل:** آلاف الأسطر تجمع فروقاً صغيرة.\n\nومتى لا يؤذيك؟ في الوزن والمسافة والمتوسطات. قرّب عند العرض وانتهى الأمر. أما المال فله درس وحده، وهو التالي.',
        'Print it: `0.30000000000000004`. And ask `0.1 + 0.2 === 0.3`: the answer is `false`.\n\nWrite a third in our digits: `0.3333…`. It does not end, so you stop somewhere. Add three thirds and you get 0.9999, and not 1. A computer has the same trouble with **other** numbers: it keeps fractions as halves, quarters and eighths, and there a tenth does not end. So each 0.1 that it has is a very close guess.\n\nIt is not a fault of JavaScript. Python, Excel and other languages keep fractions in this way.\n\nWhen does it hurt?\n\n1. **Comparing:** `total === 0.3` can be `false` while the amount is right.\n2. **Rounding at the limit:** `(1.005).toFixed(2)` gives `1.00`, and not `1.01`, as what is kept is less than 1.005 by something that nobody sees.\n3. **Long sums:** thousands of lines add up small differences.\n\nAnd when does it not hurt? With weights, distances and averages. Round when you show it, and that is all. Money has a lesson of its own, and it comes next.'),
      `console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log((1.005).toFixed(2));
console.log(19.99 * 100);
console.log(1.1 * 3);
console.log(0.5 + 0.25 === 0.75);
console.log(Math.abs(0.1 + 0.2 - 0.3) < 0.000001);`,
      B('لا تقارن كسرين بـ`===`. إذا احتجت فاسأل هل الفرق أصغر من حد صغير، كما في السطر الأخير. وللمال لا تحتاج إلى ذلك أصلاً: احسب بالهللات.', 'Do not compare two fractions with `===`. When you need to, ask whether the difference is smaller than a small limit, as in the last line. For money you do not need this at all: calculate in halalas.'), { run: 'js' }),
    L(B('المال بالهللات', 'Money in halalas'),
      B('الحل الذي تستعمله أنظمة الدفع: **لا تحسب بالكسور أبداً**. 92.50 ريالاً هي 9250 هللة، رقم صحيح، والأرقام الصحيحة عند الحاسوب دقيقة تماماً.\n\nثلاث خطوات:\n\n1. **عند الباب** حوّل إلى هللات: `Math.round(price * 100)`.\n2. **احسب بالهللات.** وكل ضرب في نسبة ينتهي بـ`Math.round` مرة واحدة، لأنه لا يوجد نصف هللة.\n3. **عند العرض** ارجع إلى الريال: `(halalas / 100).toFixed(2)`.\n\nلماذا `Math.round` في الأولى؟ انظر إلى أول سطر في المثال: `19.99 * 100` ليست 1999.\n\nوفائدة ثانية: تقرر أين تقرّب، ولا يقرر الحاسوب عنك. ثلاثة أكياس بـ10.05، والضريبة 15%. على المجموع: 452 هللة. على كل كيس وحده ثم الجمع: 453. كلاهما حساب سليم، والفرق هللة. اسأل المحاسب **أي قاعدة** نتبع، واكتبها في تعليق، والتزم بها في الفاتورة وفي التقرير.\n\nخدمات الدفع مثل Stripe تستقبل المبلغ هكذا أيضاً، رقماً صحيحاً بأصغر وحدة للعملة.',
        'This is the way of payment systems: **never calculate with fractions**. 92.50 riyals are 9250 halalas, a whole number, and for a computer whole numbers are completely exact.\n\nThree steps:\n\n1. **At the door** turn it into halalas: `Math.round(price * 100)`.\n2. **Calculate in halalas.** Each time you multiply by a rate, end with one `Math.round`, as there is no half halala.\n3. **When you show it** go back to riyals: `(halalas / 100).toFixed(2)`.\n\nWhy `Math.round` in the first step? Look at the first line of the example: `19.99 * 100` is not 1999.\n\nThere is a second use: you decide where to round, and the computer does not decide for you. Three bags at 10.05, with VAT of 15%. On the sum: 452 halalas. On each bag by itself, and then added: 453. Both are sound, and the difference is one halala. Ask the accountant **which rule** we follow, write it in a comment, and keep to it on the bill and in the report.\n\nPayment services such as Stripe take the amount like this, too: a whole number in the smallest unit of the currency.'),
      `console.log(19.99 * 100, Math.round(19.99 * 100));
const price = Math.round(10.05 * 100);          // 1005 halalas
const three = price * 3;
const vatOnSum = Math.round(three * 0.15);
const vatOnEach = Math.round(price * 0.15) * 3;
console.log(three, vatOnSum, vatOnEach);
console.log(((three + vatOnSum) / 100).toFixed(2));
console.log(((three + vatOnEach) / 100).toFixed(2));`,
      B('ضع الوحدة في الاسم: `priceHalalas` أو `priceInHalalas`. من يقرأ `price` لا يعرف هل 9250 ريالات أم هللات، والخطأ هنا مئة ضعف.', 'Put the unit into the name: `priceHalalas`. Whoever reads `price` can not know whether 9250 is riyals or halalas, and the mistake here is a hundred times.'), { run: 'js' }),
    L(B('أربع طرق للتقريب، ورقم أكبر من اللازم', 'Four ways to round, and a number that is too large'),
      B('| تكتب | تفعل | 3.5 | 3.2 | ‎-3.5 |\n|---|---|---|---|---|\n| `Math.round` | إلى الأقرب | 4 | 3 | ‎-3 |\n| `Math.floor` | إلى الأسفل | 3 | 3 | ‎-4 |\n| `Math.ceil` | إلى الأعلى | 4 | 4 | ‎-3 |\n| `Math.trunc` | تحذف الكسر | 3 | 3 | ‎-3 |\n\nاختر بالسؤال: «كم صندوقاً أحتاج؟» `ceil`. «كم كوباً يكفي له البن؟» `floor`. «كم المبلغ؟» `round`.\n\nانظر إلى السالب: نصف بالسالب يذهب إلى الأعلى. مبلغ مرتجع `-3.5` هللة يُقرّب إلى `-3`، والمبلغ نفسه موجباً إلى `4`. قرّب المبلغ موجباً، ثم ضع السالب.\n\n**والرقم الكبير.** كم أكبر رقم صحيح مضمون؟ `Number.MAX_SAFE_INTEGER`، وهو 9,007,199,254,740,991. بعده يبدأ الحاسوب بالقفز: اكتب `9007199254740993` فتُطبع `...992`!\n\nلن يبلغ مبلغ في متجر ذلك. لكن **رقم طلب** من ستة عشر أو سبعة عشر خانة يبلغه: رقم من خدمة أخرى يتغير آخره بصمت، ثم لا تجد الطلب. العلاج من الأسبوع الأول: الرقم الذي لا تحسب به نص.',
        '| You write | It goes | 3.5 | 3.2 | -3.5 |\n|---|---|---|---|---|\n| `Math.round` | to the nearest | 4 | 3 | -3 |\n| `Math.floor` | down | 3 | 3 | -4 |\n| `Math.ceil` | up | 4 | 4 | -3 |\n| `Math.trunc` | takes off the fraction | 3 | 3 | -3 |\n\nChoose by the question: “how many boxes do I need?” `ceil`. “For how many cups is the coffee enough?” `floor`. “What is the amount?” `round`.\n\nLook at the negative number: a half goes up there, too. A refund of `-3.5` halalas is rounded to `-3`, and the same amount as a positive number to `4`. Round the positive amount, and then put the minus.\n\n**And the large number.** What is the largest whole number that is sure to be exact? `Number.MAX_SAFE_INTEGER`, which is 9,007,199,254,740,991. After it the computer begins to jump: write `9007199254740993`, and `...992` is printed!\n\nNo amount in a shop gets there. But **an order number** of sixteen or seventeen digits does: the end of a number from another service changes in silence, and then you can not find the order. The cure is from week 1: a number that you do not calculate with is text.'),
      `console.log(Math.ceil(26 / 6), Math.floor(1000 / 18), Math.round(92.5));
console.log(Math.round(-3.5), Math.floor(-3.5), Math.ceil(-3.5), Math.trunc(-3.5));
console.log(-Math.round(3.5));
console.log(Number.MAX_SAFE_INTEGER);
console.log(9007199254740993);
console.log(Number.isSafeInteger(9007199254740993));
console.log(Math.max(23, 55, 41), Math.min(23, 55, 41));`,
      B('ملف JSON من خدمة أخرى فيه `"id": 9007199254740993` بلا علامتي تنصيص؟ الرقم يتغير **وأنت تقرأ الملف**، قبل أن يصل إلى كودك. اطلب منهم أن يرسلوه نصاً.', 'A JSON file from another service has `"id": 9007199254740993` in it, without quotes? The number changes **while you read the file**, before it reaches your code. Ask them to send it as text.'), { run: 'js' })
  ],
  practice: [
    P('بلا تشغيل اكتب على ورقة ناتج `10 - 4 / 2 + 1`، ثم شغّله.', 'Without running it write down the result of `10 - 4 / 2 + 1`, and then run it.', '`9`. القسمة أولاً، ثم من اليسار.', '`9`. Dividing comes first, and then from the left.'),
    P('عند المتجر 100 كيس والصندوق لـ12. اطبع كم صندوقاً ممتلئاً، وكم يبقى، وكم صندوقاً تحتاج.', 'The shop has 100 bags, and a box takes 12. Print how many full boxes, how many bags are left, and how many boxes you need.', '`8` و`4` و`9`.', '`8`, `4` and `9`.'),
    P('جرّب `toFixed(2)` على `1.005` و`1.015` و`1.025` و`1.035`. أيها قُرّب إلى الأعلى؟', 'Try `toFixed(2)` on `1.005`, `1.015`, `1.025` and `1.035`. Which of them was rounded up?', '`1.00` و`1.01` و`1.02` و`1.03`. ولا واحد منها صعد!', '`1.00`, `1.01`, `1.02` and `1.03`. Not one of them went up!'),
    P('في مثال الهللات غيّر السعر إلى 92.50 والعدد إلى 4، واحسب الضريبة بالطريقتين.', 'In the example on halalas change the price to 92.50 and the number to 4, and work out the VAT in both ways.', '`37000`، والضريبة `5550` على المجموع و`5552` على كل كيس.', '`37000`, and the VAT is `5550` on the sum and `5552` on each bag.'),
    P('اطبع `9007199254740991 + 1` ثم `9007199254740991 + 2`.', 'Print `9007199254740991 + 1`, and then `9007199254740991 + 2`.', '`9007199254740992` مرتين! جمعان مختلفان وناتج واحد.', '`9007199254740992` two times! Two different sums, and one result.'),
    P('في قالب اليوم اقسم 100 ريال على 3، ثم 10 على 4.', 'In the template of today split 100 riyals between 3, and then 10 between 4.', '`33.34` مرة و`33.33` مرتين، ومجموعها 100.00. ثم `2.50` للجميع.', '`33.34` once and `33.33` two times, and together 100.00. Then `2.50` for all.')
  ],
  drills: [
    D(B('أنشئ `average` متوسط الأسعار الثلاثة. القوسان ناقصان.', 'Make `average`, the average of the three prices. The brackets are missing.'),
      `const a = 20;
const b = 26;
const c = 35;
const average = a + b + c / 3;`,
      { test: `expect(average, 27, 'average')` },
      [B('القسمة تسبق الجمع.', 'Dividing comes before adding.'), B('‏`(a + b + c) / 3`', '`(a + b + c) / 3`')],
      `const a = 20;
const b = 26;
const c = 35;
const average = (a + b + c) / 3;`),
    D(B('كيس فيه `grams` غراماً، والكوب يأخذ 18. أنشئ `cups` عدد الأكواب الكاملة، و`left` الغرامات الباقية.', 'A bag holds `grams` grams, and a cup takes 18. Make `cups`, the number of full cups, and `left`, the grams that are left.'),
      `const grams = 250;
const cups = grams / 18;
const left = 0;`,
      { test: `expect(cups, 13, 'cups')
expect(left, 16, 'left')` },
      [B('الكامل: احذف الكسر. والباقي له علامة خاصة.', 'Full cups: take the fraction away. What is left has a sign of its own.'), B('‏`Math.floor(grams / 18)` و`grams % 18`.', '`Math.floor(grams / 18)` and `grams % 18`.')],
      `const grams = 250;
const cups = Math.floor(grams / 18);
const left = grams % 18;`),
    D(B('حوّل `price` إلى هللات في `halalas`، رقماً صحيحاً بالضبط.', 'Turn `price` into halalas in `halalas`, as an exact whole number.'),
      `const price = 19.99;
const halalas = price * 100;`,
      { test: `expect(halalas, 1999, 'halalas')` },
      [B('اطبع `price * 100` أولاً وانظر.', 'First print `price * 100`, and look.'), B('‏`Math.round(price * 100)`', '`Math.round(price * 100)`')],
      `const price = 19.99;
const halalas = Math.round(price * 100);`),
    D(B('فاتورة بالهللات: أنشئ `vat` وهي 15% من `subtotal` مقرّبة إلى هللة، و`text` المجموع بالريال بمنزلتين.', 'A bill in halalas: make `vat`, which is 15% of `subtotal` rounded to a halala, and `text`, the total in riyals with two decimals.'),
      `const subtotal = 3015;
const vat = subtotal * 0.15;
const text = (subtotal + vat).toFixed(2);`,
      { test: `expect(vat, 452, 'vat')
expect(text, '34.67', 'text')` },
      [B('لا يوجد ربع هللة.', 'There is no quarter of a halala.'), B('‏`Math.round(...)`، وعند العرض اقسم على 100 ثم `toFixed(2)`.', '`Math.round(...)`, and to show it divide by 100, and then `toFixed(2)`.')],
      `const subtotal = 3015;
const vat = Math.round(subtotal * 0.15);
const text = ((subtotal + vat) / 100).toFixed(2);`),
    D(B('أيام الأسبوع من 0 (الأحد) إلى 6. اليوم `day`. أنشئ `before` اليوم قبل 3 أيام، وهو دائماً من 0 إلى 6.', 'The days of the week go from 0 (Sunday) to 6. Today is `day`. Make `before`, the day three days ago, always from 0 to 6.'),
      `const day = 1;
const before = (day - 3) % 7;`,
      { test: `expect(before, 5, 'before')` },
      [B('الباقي من رقم سالب سالب.', 'The remainder of a negative number is negative.'), B('أضف 7 قبل `%`.', 'Add 7 before the `%`.')],
      `const day = 1;
const before = (day - 3 + 7) % 7;`)
  ],
  code: [
    C(B('قسّم مبلغاً بلا هللة ضائعة', 'Split an amount without losing a halala'), `const total = 100;       // riyals
const people = 3;
// work in halalas: whole numbers only
const all = Math.round(total * 100);
const each = Math.floor(all / people);
const extra = all % people;              // this many people pay one halala more
console.log(\`\${extra} pay \${((each + 1) / 100).toFixed(2)}\`);
console.log(\`\${people - extra} pay \${(each / 100).toFixed(2)}\`);
// the check: together it is the whole amount again
console.log((each + 1) * extra + each * (people - extra) === all);`, { run: 'js' })
  ],
  words: [
    W('operator', 'علامة تصنع من قيمتين قيمة، مثل `+` و`%`', 'a sign that makes one value out of two, such as `+` or `%`', 'The operator `%` gives what is left.'),
    W('precedence', 'ترتيب الحساب: من يُحسب قبل من', 'the order of calculating: what is worked out before what', 'Multiplying has precedence over adding.'),
    W('remainder', 'ما يبقى بعد القسمة الصحيحة', 'what is left after dividing into whole parts', 'The remainder of 26 and 6 is 2.'),
    W('floating point', 'طريقة الحاسوب في حفظ الكسور، وهي تقريب', 'the way a computer keeps fractions, as a close guess', 'Floating point is why 0.1 + 0.2 is not 0.3.'),
    W('integer', 'رقم صحيح بلا كسر', 'a whole number, without a fraction', 'Keep money as an integer in halalas.'),
    W('rounding', 'تقريب الرقم إلى أقرب قيمة مسموحة', 'moving a number to the nearest value that is allowed', 'Agree on the rounding rule with the accountant.')
  ],
  read: [
    R('0.30000000000000004.com', 'https://0.30000000000000004.com/', 'موقع صغير يعرض ناتج `0.1 + 0.2` في عشرات اللغات، مع شرح قصير.', 'A small site that shows the result of `0.1 + 0.2` in dozens of languages, with a short explanation.'),
    R('MDN: Math', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math', 'كل أوامر الحساب في صفحة واحدة. ابحث عن `round` و`floor` و`ceil` و`trunc`.', 'All the commands for calculating on one page. Look for `round`, `floor`, `ceil` and `trunc`.')
  ],
  challenge: B('اكتب فاتورة بالهللات لثلاثة بنود: كيسان بـ46.00، وثلاثة أكواب بـ19.99، وهدية بـ7.05. خصم 10% على المجموع، ثم ضريبة 15%. اطبع كل سطر بالريال. بعدها احسب الفاتورة نفسها بالكسور، بلا هللات وبلا تقريب إلا في الطباعة، وقارن السطر الأخير. غيّر الأسعار حتى تجد فاتورة يختلف فيها الناتجان، واحتفظ بها: هي حالة اختبار ممتازة.',
        'Write a bill in halalas with three lines: two bags at 46.00, three cups at 19.99, and a gift at 7.05. Take a discount of 10% off the sum, and then add VAT of 15%. Print each line in riyals. After that work out the same bill with fractions, without halalas and with no rounding except when printing, and compare the last line. Change the prices until you find a bill where the two differ, and keep it: it is an excellent test case.'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(20 - 6 / 2);\n```', 'What does this code print?\n\n```js\nconsole.log(20 - 6 / 2);\n```'), ['17'], B('القسمة أولاً: 6 على 2 هي 3، ثم 20 ناقص 3.', 'Dividing comes first: 6 by 2 is 3, and then 20 less 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(17 % 5);\n```', 'What does this code print?\n\n```js\nconsole.log(17 % 5);\n```'), ['2'], B('خمسة تدخل في 17 ثلاث مرات، أي 15، ويبقى 2.', 'Five goes into 17 three times, which is 15, and 2 is left.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(0.1 + 0.2 === 0.3);\n```', 'What does this code print?\n\n```js\nconsole.log(0.1 + 0.2 === 0.3);\n```'), ['false'], B('المجموع المحفوظ أكبر بشيء ضئيل جداً، والمقارنة `===` لا تسامح.', 'The sum that is kept is larger by something tiny, and `===` does not forgive.'), {}),
    Q(B('لماذا تحفظ أنظمة الدفع المبلغ بالهللات؟', 'Why do payment systems keep an amount in halalas?'), [
      B('الأرقام الصحيحة دقيقة، والكسور تقريب', 'whole numbers are exact, and fractions a guess'),
      B('الرقم الكبير أسرع في الحساب من الصغير', 'a large number is quicker to work out than a small one'),
      B('القانون يمنع كتابة الفاصلة العشرية', 'the law does not allow a decimal point there'),
      B('قاعدة البيانات لا تقبل إلا الأرقام الزوجية', 'a database accepts nothing but even numbers')
    ], B('‏92.50 تصير 9250. تجمع وتطرح بلا فرق، وتقرّب حيث تقرر أنت.', '92.50 becomes 9250. You add and subtract without a difference, and round where you decide.')),
    Q(B('عندك 50 كيساً والصندوق لـ12. كم صندوقاً تطلب؟', 'You have 50 bags, and a box takes 12. How many boxes do you order?'), [
      '`Math.ceil(50 / 12)`',
      '`Math.floor(50 / 12)`',
      '`Math.round(50 / 12)`',
      '`Math.trunc(50 / 12)`'
    ], B('‏4.17 تصير 5. الكيسان الباقيان يحتاجان إلى صندوق خامس.', '4.17 becomes 5. The two bags that are left need a fifth box.')),
    Q(B('‏`19.99 * 100` تعطي `1998.9999999999998`. ماذا تفعل؟', '`19.99 * 100` gives `1998.9999999999998`. What do you do?'), [
      '`Math.round(19.99 * 100)`',
      '`Math.floor(19.99 * 100)`',
      '`Math.trunc(19.99 * 100)`',
      '`parseInt(19.99 * 100)`'
    ], B('الثلاثة الأخرى تحذف الكسر فتعطي 1998، وتضيع هللة من كل كوب.', 'The other three take the fraction off and give 1998, and a halala is lost with each cup.')),
    Q(B('رقم طلب من 17 خانة جاء من خدمة أخرى، وآخره تغيّر عندك. لماذا؟', 'An order number of 17 digits came from another service, and its end is different on your side. Why?'), [
      B('حُفظ رقماً، وهو أكبر من الحد الآمن', 'it was kept as a number, above the safe limit'),
      B('الخدمة الأخرى أرسلت رقماً خاطئاً', 'the other service sent a wrong number'),
      B('الطباعة تقصّ آخر رقمين دائماً', 'printing always cuts off the last two digits'),
      B('الأصفار الأولى حُذفت عند الحفظ', 'the zeros at the front were removed on saving')
    ], B('فوق `Number.MAX_SAFE_INTEGER` يقفز الحاسوب إلى أقرب ما يستطيع حفظه. اطلبه نصاً.', 'Above `Number.MAX_SAFE_INTEGER` the computer jumps to the nearest that it can keep. Ask for it as text.')),
    Q(B('الضريبة على المجموع 452 هللة، وعلى كل سطر ثم الجمع 453. أيهما الصحيح؟', 'VAT on the sum is 452 halalas, and on each line and then added it is 453. Which is right?'), [
      B('قاعدة يقررها المحاسب، وتُكتب', 'a rule that the accountant sets, written down'),
      B('‏453 دائماً، لأن الأكبر أكثر أماناً', 'always 453, as the larger one is safer'),
      B('‏452 دائماً، لأن الأصغر يرضي العميل', 'always 452, as the smaller one pleases people'),
      B('لا هذا ولا ذاك، فالحساب فيه خطأ', 'neither, as there is a mistake in the work')
    ], B('الطريقتان سليمتان. الخطأ أن تستعمل الفاتورة واحدة والتقرير الأخرى.', 'Both ways are sound. The mistake is when the bill uses one of them and the report the other.')),
    O(B('فاتورة بالهللات. رتّب الخطوات:', 'A bill in halalas. Put the steps in order.'), [
      B('حوّل السعر إلى هللات', 'turn the price into halalas'),
      B('اضرب في العدد واجمع', 'multiply by the number, and add'),
      B('احسب الضريبة وقرّبها', 'work out the VAT and round it'),
      B('اقسم على 100 واعرض', 'divide by 100 and show it')
    ], B('التحويل عند الباب والرجوع عند العرض، وبينهما أرقام صحيحة فقط.', 'Convert at the door and go back when you show it. Between the two there are only whole numbers.'))
  ]
};
