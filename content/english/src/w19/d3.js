const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU } = require('../lib');
module.exports = {
  title: B('الدقة مع الأرقام', 'Be exact with numbers'),
  goal: B('تقول كم كان التغيّر وكم كان سريعاً، وتفرّق بين النسبة والنقطة المئوية، وتقدّم توقعاً صادقاً.', 'Say how big and how fast a change was, tell percent from percentage points, and give an honest forecast.'),
  learn: [
    L(B('كبير أم صغير؟ سريع أم بطيء؟', 'Big or small? Fast or slow?'),
      B("| المعنى | ظرف مع الفعل | صفة مع الاسم |\n|---|---|---|\n| كبير وسريع | rose **sharply** | a **sharp** rise |\n| كبير | rose **significantly** | a **significant** rise |\n| صغير | rose **slightly** | a **slight** rise |\n| ببطء مع الوقت | rose **gradually** | a **gradual** rise |\n| بالسرعة نفسها | rose **steadily** | a **steady** rise |\n\nالظرف (-ly) مع **الفعل**، والصفة مع **الاسم**. الكلمة وحدها رأي، فأضف الرقم: It rose sharply, from 20 to 90.", "| Meaning | Adverb with a verb | Adjective with a noun |\n|---|---|---|\n| big and fast | rose **sharply** | a **sharp** rise |\n| big | rose **significantly** | a **significant** rise |\n| small | rose **slightly** | a **slight** rise |\n| slowly, over time | rose **gradually** | a **gradual** rise |\n| at the same speed | rose **steadily** | a **steady** rise |\n\nThe adverb (-ly) goes with a **verb**, and the adjective with a **noun**. The word alone is an opinion, so add the number: It rose sharply, from 20 to 90."),
      'Costs rose slightly, but errors fell sharply.',
      B('✗ a slightly rise / rose slight. ✓ a slight rise / rose slightly.', '✗ a slightly rise / rose slight. ✓ a slight rise / rose slightly.')),
    L(B('percent و percentage', 'percent and percentage'),
      B("- **percent** مع رقم: 20 **percent** of orders. ونكتبها 20%.\n- **percentage** بلا رقم: What **percentage** of orders are late?\n\nو percent لا تأخذ s: ✗ 20 percents.\n\n**النقطة المئوية (percentage point)**: نسبة كانت 10% فصارت 15%.\n- زادت **5 percentage points**.\n- وزادت **50 percent** (لأن 5 نصف 10).\n\nكلاهما صحيح، والثاني يبدو أكبر بكثير. الصادق يقول الرقمين: It rose from 10% to 15%.", "- **percent** with a number: 20 **percent** of orders. We write 20%.\n- **percentage** with no number: What **percentage** of orders are late?\n\npercent never takes an s: ✗ 20 percents.\n\n**Percentage points**: a share was 10%, and now it is 15%.\n- It rose by **5 percentage points**.\n- It rose by **50 percent** (because 5 is half of 10).\n\nBoth are right, and the second one sounds much bigger. The honest way is to give both ends: It rose from 10% to 15%."),
      'Late orders rose from 10 percent to 15 percent.',
      B('✗ It rose by 5% عندما تكون النسبة 10% وصارت 15%. قل 5 percentage points.', '✗ It rose by 5%, when a share went from 10% to 15%. Say 5 percentage points.')),
    L(B('المتوسط والمجموع', 'The average and the total'),
      B("- **on average**: On average, a reply takes two hours.\n- **the average**: The average reply time is two hours.\n- **in total**: In total, we had 90 calls.\n- **per**: 30 calls **per** day.\n\nالمتوسط قد يخفي الحقيقة. خمسة ردود: 1، 1، 1، 1، 26 ساعة.\n- المتوسط: 30 ÷ 5 = 6 ساعات.\n- لكن أربعة من خمسة جاءت في ساعة واحدة!\n\nلهذا نقول أيضاً **the median**: الرقم في الوسط بعد الترتيب، وهو هنا 1. أو نقول: Most replies take one hour, but one took 26.", "- **on average**: On average, a reply takes two hours.\n- **the average**: The average reply time is two hours.\n- **in total**: In total, we had 90 calls.\n- **per**: 30 calls **per** day.\n\nAn average can hide the truth. Five replies took 1, 1, 1, 1 and 26 hours.\n- The average is 30 ÷ 5 = 6 hours.\n- But four of the five came in one hour!\n\nSo we also use **the median**: the number in the middle, when you put them in order. Here it is 1. Or say: Most replies take one hour, but one took 26."),
      'On average, a reply takes two hours.',
      B('✗ In average. ✓ On average.', '✗ In average. ✓ On average.')),
    L(B('توقّع بصدق', 'An honest forecast'),
      B("قل كم أنت متأكد:\n- **We expect** 200 orders next month. (متوقع)\n- It **is likely to** grow. (غالباً)\n- It **will probably** stay the same. (غالباً)\n- It **might** fall. (ممكن)\n\nوقل على ماذا بنيت كلامك:\n- **If this trend continues**, we will reach 500 users by June.\n- **Based on** the last three months, …\n\nبعد **expect** يأتي اسم أو to: We expect **to finish** on Sunday. وبعد **likely** يأتي to: likely **to grow**.", "Say how sure you are:\n- **We expect** 200 orders next month.\n- It **is likely to** grow. (most of the time, yes)\n- It **will probably** stay the same.\n- It **might** fall. (it is possible)\n\nSay where your idea comes from:\n- **If this trend continues**, we will reach 500 users by June.\n- **Based on** the last three months, …\n\nAfter **expect** we use a noun or to: We expect **to finish** on Sunday. After **likely** we use to: likely **to grow**."),
      'If this trend continues, we will reach 500 users by June.',
      B('✗ It will likely to grow. ✓ It is likely to grow.', '✗ It will likely to grow. ✓ It is likely to grow.')),
    L(B('كيف تقرأ الرقم بصوتك', 'Say the number out loud'),
      B("| تكتب | تقول |\n|---|---|\n| 1,250 | one thousand two hundred and fifty |\n| 2.5% | two point five percent |\n| $1.2M | one point two million dollars |\n| 1/3 | a third |\n| 3/4 | three quarters |\n| 2x | twice as many, two times |\n\n- الفاصلة **,** للآلاف، والنقطة **.** للكسور. في بعض البلاد العكس!\n- في عرض قل رقماً مستديراً: about twelve hundred، والدقيق على الشريحة.\n- وبعد million مع رقم لا نضع s: two **million** users.", "| You write | You say |\n|---|---|\n| 1,250 | one thousand two hundred and fifty |\n| 2.5% | two point five percent |\n| $1.2M | one point two million dollars |\n| 1/3 | a third |\n| 3/4 | three quarters |\n| 2x | twice as many, two times |\n\n- The comma **,** is for thousands, and the point **.** is for decimals. In some countries it is the other way!\n- In a talk, say a round number, about twelve hundred, and keep the exact one on the slide.\n- With a number, million has no s: two **million** users."),
      'It costs one point two million dollars.',
      B('✗ two millions users. ✓ two million users.', '✗ two millions users. ✓ two million users.'))
  ],
  practice: [
    P('ظرف أم صفة: a (sharp) fall / it fell (sharp) / a (gradual) change / it grew (steady)', 'Adverb or adjective: a (sharp) fall / it fell (sharp) / a (gradual) change / it grew (steady)',
      'a sharp fall / it fell sharply / a gradual change / it grew steadily', 'a sharp fall / it fell sharply / a gradual change / it grew steadily'),
    P('percent أم percentage: 30 ___ of users / a high ___ / What ___ of files? / five ___ points', 'percent or percentage: 30 ___ of users / a high ___ / What ___ of files? / five ___ points',
      'percent / percentage / percentage / percentage', 'percent / percentage / percentage / percentage'),
    P('نسبة كانت 20% وصارت 30%. اكتب الزيادة بطريقتين، واحسب.', 'A share was 20%, and now it is 30%. Write the change in two ways, and do the maths.',
      '10 percentage points / 50 percent, لأن 10 نصف 20.', '10 percentage points / 50 percent, because 10 is half of 20.'),
    P('احسب المتوسط والوسيط: 2, 2, 3, 3, 40. أيّهما يصف اليوم العادي؟', 'Find the average and the median: 2, 2, 3, 3, 40. Which one describes a normal day?',
      'average = 50 ÷ 5 = 10. median = 3. الوسيط يصف اليوم العادي.', 'average = 50 ÷ 5 = 10. median = 3. The median describes a normal day.'),
    P('رتّب من الأكثر تأكداً إلى الأقل: It might grow. / It will grow. / It is likely to grow.', 'Put in order, from the most sure to the least: It might grow. / It will grow. / It is likely to grow.',
      'It will grow. → It is likely to grow. → It might grow.', 'It will grow. → It is likely to grow. → It might grow.'),
    P('اقرأ بصوتك: 3,400 / 7.5% / $2.3M / 2/3', 'Say out loud: 3,400 / 7.5% / $2.3M / 2/3',
      'three thousand four hundred / seven point five percent / two point three million dollars / two thirds', 'three thousand four hundred / seven point five percent / two point three million dollars / two thirds')
  ],
  code: [
    { u: B('جملة رقم صادقة', 'An honest sentence with a number'), p: '___ rose / fell sharply / slightly, from ___ to ___ , in ___ .\nOn average, ___ takes ___ , but most take ___ .\nIf this trend continues, we will reach ___ by ___ .' }
  ],
  words: [
    W('sharply', 'بشدة وسرعة', 'by a lot, and quickly', 'Costs fell sharply in May.'),
    W('slightly', 'قليلاً', 'by a small amount', 'The price rose slightly.'),
    W('gradually', 'تدريجياً', 'slowly, step by step', 'Usage grew gradually.'),
    W('forecast', 'توقّع، تنبؤ', 'an idea of what will happen, based on data', 'The forecast for June is 500 users.'),
    W('percentage', 'نسبة مئوية', 'a part of every hundred', 'A high percentage of orders are late.'),
    W('average', 'متوسط', 'the total divided by how many there are', 'The average order is $40.'),
    W('median', 'الوسيط', 'the number in the middle of an ordered list', 'The median wait is one hour.'),
    W('total', 'مجموع', 'all the numbers together', 'The total is at the bottom.')
  ],
  drills: [
    SAY('On average, a reply takes two hours.'),
    HEAR('اضغط **استمع**، واكتب ثلاثة أرقام أو معلومات: المتوسط، والنسبة، والموعد.', 'Press **Listen**, and write three facts: the average, the share, and the month.',
      'On average, we get 30 orders per day. About 15 percent of them are late. If this trend continues, we will reach 50 orders per day by June.',
      '30 a day, 15% late, 50 by June',
      [RU('\\b(30|thirty)\\b', 'المتوسط في اليوم', 'the average per day'), RU('\\b(15|fifteen)\\b', 'نسبة الطلبات المتأخرة', 'the share of late orders'), RU('\\bjune?\\b', 'شهر التوقع', 'the month of the forecast')],
      ['13 a day, 50% late, June', '30 a day, 15% late'],
      [B('انتبه إلى نهاية الرقم: thirty أم thirteen، و fifteen أم fifty.', 'Listen to the end of the number: thirty or thirteen, fifteen or fifty.')]),
    FIX('In average, the test takes ten minutes.', ['On average, the test takes ten minutes.'], [B('حرف الجر قبل average هو الخطأ.', 'The mistake is the preposition before average.')]),
    FIX('Costs rose slight in May.', ['Costs rose slightly in May.'], [B('كلمة تصف الفعل rose تحتاج إلى نهاية.', 'The word that describes the verb rose needs an ending.')]),
    WRITE('اكتب توقعاً: من المرجح أن تنمو المبيعات. استعمل Sales are likely.', 'Write a forecast: most probably, sales will grow. Start with Sales are likely.', ['Sales are likely to grow.', 'Sales are likely to increase.', 'Sales are likely to rise.', 'Sales are likely to go up.'],
      [B('بعد likely يأتي to ثم الفعل الأصلي.', 'After likely comes to, and then the base verb.')])
  ],
  read: [
    R('Cambridge Grammar — Likely and unlikely', 'https://dictionary.cambridge.org/grammar/british-grammar/likely-and-unlikely', 'اقرأ الأمثلة والخطأ الشائع في آخر الصفحة.', 'Read the examples, and the typical error at the end.'),
    R('Cambridge Grammar — Expect, hope or wait?', 'https://dictionary.cambridge.org/grammar/british-grammar/expect', 'ثلاثة أفعال نخلط بينها: توقّع، وأمل، وانتظار.', 'Three verbs that people mix up. Read the short explanation of each one.'),
    R('Cambridge Grammar — Numbers', 'https://dictionary.cambridge.org/grammar/british-grammar/numbers', 'كيف نقول الأرقام الكبيرة والكسور.', 'How to say large numbers and decimals.')
  ],
  challenge: B('ابحث عن خبر فيه نسبة مئوية زادت. هل قال النص from و to، أم النسبة وحدها؟ أعد كتابة الجملة لتكون صادقة، وإن غاب رقم فاكتب: The article does not say from what number.', 'Find a news story with a percentage that went up. Does it say from and to, or only the change? Write the sentence again in an honest way. If a number is missing, write: The article does not say from what number.'),
  quiz: [
    Q(B('Errors fell ___ in June.', 'Errors fell ___ in June.'), ['sharply', 'sharp', 'a sharp', 'sharpness'], B('نصف الفعل fell، فنحتاج إلى الظرف بنهاية ly.', 'We describe the verb fell, so we need the adverb in ly.')),
    Q(B('There was a ___ rise in costs.', 'There was a ___ rise in costs.'), ['slight', 'slightly', 'slighted', 'slightness'], B('كلمة rise هنا اسم، فنضع قبلها صفة لا ظرفاً.', 'rise is a noun here, so an adjective goes before it.')),
    Q(B('كانت 40% وصارت 50%. الزيادة:', 'It was 40%, and now it is 50%. It rose by:'), ['10 percentage points', '10 percents exactly', '50 percent', '90 percent'], B('الفرق بين نسبتين نقيسه بالنقاط: 50 ناقص 40.', 'We count the difference between two shares in points: 50 minus 40.')),
    Q(B('What ___ of users are on phones?', 'What ___ of users are on phones?'), ['percentage', 'percent', 'percents', 'the percent'], B('لا رقم قبلها، فالكلمة هي percentage لا percent.', 'There is no number before it, so the word is percentage.')),
    Q(B('1, 1, 2, 2, 44: المتوسط 10. ماذا تقول بصدق؟', '1, 1, 2, 2, 44: the average is 10. What is honest to say?'), ['Most take one or two hours, but one took 44.', 'Every reply takes about ten hours, so be patient.', 'The average is 10, and that is all.', 'We are always fast.'], B('رقم واحد كبير رفع المتوسط، والباقي سريع جداً.', 'One big number pulled the average up. The others are very fast.')),
    Q(B('Traffic is likely ___ in May.', 'Traffic is likely ___ in May.'), ['to grow', 'grow', 'growing', 'will grow'], B('بعد likely يأتي to ثم الفعل في شكله الأصلي.', 'After likely we use to and the base verb.')),
    T(B('أكمل بكلمة واحدة: ___ average, we get 30 calls a day.', 'Complete with one word: ___ average, we get 30 calls a day.'), ['On'], B('العبارة ثابتة: On average، ولا نقول In average.', 'It is a fixed phrase: On average, and never In average.')),
    T(B('اكتب بالأرقام: one thousand two hundred and fifty', 'Write it in digits: one thousand two hundred and fifty'), ['1250', '1,250'], B('ألف، ثم مئتان، ثم خمسون: أربع خانات كاملة.', 'One thousand, two hundred, and fifty: four digits.')),
    O(B('رتّب التوقع:', 'Put the forecast in order:'), ['If this trend continues,', 'we will reach', '500 users', 'by June.'], B('الشرط أولاً، ثم will مع الفعل، ثم الرقم، ثم الموعد.', 'The condition, will and the verb, the number, and then the time.'))
  ]
};
