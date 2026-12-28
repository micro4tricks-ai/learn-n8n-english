const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU } = require('../lib');
module.exports = {
  title: B('هل الأرقام صحيحة؟', 'Are the numbers right?'),
  goal: B('تفحص نتيجتك فحصاً سريعاً، وتطابق مصدرين وتشرح الفرق بينهما، وتصف الاستيراد والتصدير والشروط.', 'Check your result quickly, match two sources and explain the difference, and talk about import, export and conditions.'),
  learn: [
    L(B('فحص المنطق', 'The sanity check'),
      B("**A sanity check** سؤال سريع: هل هذه النتيجة معقولة أصلاً؟\n- No price **should be** negative.\n- Every order **should have** a client.\n- The total **should be close to** last month's.\n- There **shouldn't be** any dates in the future.\n\n**should** هنا تعني: أتوقع هذا، وإن لم يكن، فهناك مشكلة.\n\nثم قل النتيجة:\n- The total **looks right**.\n- **Something is off**: we have 300 orders and only 12 clients.", "**A sanity check** is a quick question: does this result make sense at all?\n- No price **should be** negative.\n- Every order **should have** a client.\n- The total **should be close to** last month's.\n- There **shouldn't be** any dates in the future.\n\nHere **should** means: I expect this, and if it is not true, there is a problem.\n\nThen say the result:\n- The total **looks right**.\n- **Something is off**: we have 300 orders and only 12 clients."),
      'No price should be negative, and every order should have a client.',
      B('الفحص السريع يكشف الخطأ الكبير، ولا يثبت أن كل شيء صحيح.', 'A quick check finds big mistakes. It does not prove that everything is right.')),
    L(B('طابِق بين مصدرين', 'Match two sources'),
      B("**to reconcile**: أن تقارن مصدرين وتشرح كل فرق.\n\n```\nCRM:    1,204 orders\nSheet:  1,198 orders\nDifference: 6\n```\n\nثلاث جمل:\n1. **The CRM shows** 1,204 orders, **but the sheet shows** 1,198.\n2. **The difference is** 6 orders.\n3. **It turns out that** those 6 were refunded, and the sheet doesn't include refunds.\n\n**It turns out that** تعني: بحثت، ووجدت أن. وإن لم تعرف بعد: I'm **still looking into** the last two.", "**to reconcile** is to compare two sources and explain every difference.\n\n```\nCRM:    1,204 orders\nSheet:  1,198 orders\nDifference: 6\n```\n\nThree sentences:\n1. **The CRM shows** 1,204 orders, **but the sheet shows** 1,198.\n2. **The difference is** 6 orders.\n3. **It turns out that** those 6 were refunded, and the sheet doesn't include refunds.\n\n**It turns out that** means: I looked, and I found this. If you do not know yet: I'm **still looking into** the last two."),
      "The difference is six orders, and it turns out that they were refunded.",
      B('لا تغيّر رقماً حتى يتطابق الملفان. الفرق الذي لا يُشرح خبر مهم، لا إزعاج.', 'Never change a number to make two files match. A difference that nobody can explain is important news.')),
    L(B('شروط: كل، وبعض، وبين', 'Conditions'),
      B("**criteria** = الشروط (جمع، ومفردها criterion).\nFilter the rows that **meet these criteria**: paid, in October, **over** $100.\n\n| الرمز | تقول |\n|---|---|\n| > 100 | over 100, more than 100 |\n| ≥ 100 | 100 or more, at least 100 |\n| < 100 | under 100, less than 100 |\n| ≤ 100 | 100 or less, up to 100 |\n| 10–20 | between 10 and 20 |\n\nالفرق بين over 100 و at least 100 هو الطلب الذي ثمنه 100 بالضبط. اسأل: **Does that include 100?**", "**criteria** are the conditions (one is a criterion).\nFilter the rows that **meet these criteria**: paid, in October, **over** $100.\n\n| The sign | You say |\n|---|---|\n| > 100 | over 100, more than 100 |\n| ≥ 100 | 100 or more, at least 100 |\n| < 100 | under 100, less than 100 |\n| ≤ 100 | 100 or less, up to 100 |\n| 10–20 | between 10 and 20 |\n\nThe difference between over 100 and at least 100 is the order that costs exactly 100. Ask: **Does that include 100?**"),
      'Show me the paid orders of at least one hundred dollars.',
      B('✗ this criteria is. ✓ these criteria are.', '✗ this criteria is. ✓ these criteria are.')),
    L(B('أدخل وأخرج', 'In and out'),
      B("- **import** a file **into** the sheet: أدخله.\n- **export** the table **to** CSV / **as** a PDF: أخرجه.\n- **an add-in** (أو add-on): إضافة صغيرة تعطي البرنامج وظيفة جديدة.\n- **a macro**: خطوات مسجلة تعيدها بضغطة واحدة.\n\nتحذير تقوله لزميلك:\n- Don't enable macros in a file **from someone you don't know**. A macro can run code on your computer.\n\nوكلمة CSV: ملف نص، كل صف في سطر، وبين القيم فاصلة. ليس فيه ألوان ولا formulas.", "- **import** a file **into** the sheet: bring it in.\n- **export** the table **to** CSV / **as** a PDF: take it out.\n- **an add-in** (or add-on): a small extra that gives the program a new feature.\n- **a macro**: recorded steps that you can repeat with one click.\n\nA warning for a colleague:\n- Don't enable macros in a file **from someone you don't know**. A macro can run code on your computer.\n\nA CSV is a text file: one row on each line, with commas between the values. It has no colours and no formulas."),
      "Export the table to CSV, and import it into the new sheet.",
      B('افتح CSV في Excel بحذر: الرقم 00123 قد يصبح 123، ويضيع الصفران.', 'Be careful when you open a CSV in Excel: 00123 can become 123, and the zeros are lost.')),
    L(B('التقريب', 'Rounding'),
      B("- **round to two decimal places**: 3.14159 → 3.14\n- **round up**: 4.2 → 5، إلى الأعلى دائماً.\n- **round down**: 4.8 → 4، إلى الأسفل دائماً.\n- **round to the nearest ten**: 47 → 50\n- **a decimal**: رقم فيه نقطة، مثل 2.5.\n\nلماذا لا يساوي المجموع 100؟\n\n```\n33.3% + 33.3% + 33.3% = 99.9%\n```\n\nاكتب ملاحظة صغيرة: **Numbers may not add up to 100% because of rounding.**\n\nقرّب في الآخر فقط. من يقرّب كل خطوة يجمع أخطاء صغيرة.", "- **round to two decimal places**: 3.14159 → 3.14\n- **round up**: 4.2 → 5, always to the higher number.\n- **round down**: 4.8 → 4, always to the lower number.\n- **round to the nearest ten**: 47 → 50\n- **a decimal**: a number with a point in it, like 2.5.\n\nWhy is the total not 100?\n\n```\n33.3% + 33.3% + 33.3% = 99.9%\n```\n\nAdd a small note: **Numbers may not add up to 100% because of rounding.**\n\nRound only at the end. If you round at every step, small mistakes grow."),
      'Round the price to two decimal places.',
      B('لأيام العمل أو الصناديق نقرّب إلى الأعلى: 4.2 صندوق تعني 5 صناديق.', 'For boxes or days we round up: 4.2 boxes means 5 boxes.'))
  ],
  practice: [
    P('اكتب أربعة فحوص بـ should أو should not لجدول رواتب.', 'Write four checks with should or should not for a table of salaries.',
      'مثل: No salary should be zero. Every row should have an employee number. There should not be two rows for one person in a month. The total should be close to last month.', 'Like: No salary should be zero. Every row should have an employee number. There should not be two rows for one person in a month. The total should be close to last month.'),
    P('المتجر يعرض 310، والبنك 305، وخمسة طلبات دُفعت نقداً. اكتب ثلاث جمل.', 'The shop shows 310, the bank shows 305, and five orders were paid in cash. Write three sentences.',
      'The shop shows 310 orders, but the bank shows 305. The difference is 5 orders. It turns out that they were paid in cash.', 'The shop shows 310 orders, but the bank shows 305. The difference is 5 orders. It turns out that they were paid in cash.'),
    P('قلها بالكلمات: ≥ 50 / < 10 / 5–15 / > 200', 'Say it in words: ≥ 50 / < 10 / 5–15 / > 200',
      '50 or more (at least 50) / under 10 / between 5 and 15 / over 200', '50 or more (at least 50) / under 10 / between 5 and 15 / over 200'),
    P('قرّب: 7.456 إلى خانتين / 12.1 إلى الأعلى / 12.9 إلى الأسفل / 184 إلى أقرب عشرة', 'Round: 7.456 to two decimal places / 12.1 up / 12.9 down / 184 to the nearest ten',
      '7.46 / 13 / 12 / 180', '7.46 / 13 / 12 / 180'),
    P('import أم export: من البرنامج إلى ملف / من ملف إلى البرنامج. اكتب جملة لكل واحد.', 'import or export: from the program to a file / from a file to the program. Write a sentence for each.',
      'I exported the clients to CSV. / I imported the CSV into the CRM.', 'I exported the clients to CSV. / I imported the CSV into the CRM.'),
    P('خذ جدولاً عندك، واعمل ثلاثة فحوص سريعة، وقل النتيجة بصوتك.', 'Take a table of your own, do three quick checks, and say the result out loud.',
      'مثل: The total looks right. Every row has a date. Something is off in row 12.', 'Like: The total looks right. Every row has a date. Something is off in row 12.')
  ],
  code: [
    { u: B('شرح فرق بين مصدرين', 'Explain a difference between two sources'), p: '___ shows ___ , but ___ shows ___ .\nThe difference is ___ .\nIt turns out that ___ .\nI am still looking into ___ .' }
  ],
  words: [
    W('reconcile', 'يطابق ويفسّر الفروق', 'to compare two sources and explain each difference', 'We reconcile the bank and the shop every week.'),
    W('sanity check', 'فحص سريع للمعقولية', 'a quick test that a result makes sense', 'Do a sanity check before you send it.'),
    W('criteria', 'معايير، شروط', 'the conditions that decide', 'Ten rows meet the criteria.'),
    W('export', 'يصدّر', 'to take data out to a file', 'Export the list to CSV.'),
    W('macro', 'ماكرو، خطوات مسجلة', 'recorded steps that run by themselves', 'This macro formats the report.'),
    W('add-in', 'إضافة برمجية', 'a small extra for a program', 'The add-in sends the sheet by email.'),
    W('decimal', 'كسر عشري', 'a number with a point, like 2.5', 'Use two decimal places for prices.'),
    W('nearest', 'الأقرب', 'the closest one', 'Round it to the nearest ten.')
  ],
  drills: [
    SAY('The difference is six orders.'),
    HEAR('اضغط **استمع**. زميل يشرح فرقاً. اكتب الرقمين، وسبب الفرق.', 'Press **Listen**. A colleague explains a difference. Write both numbers, and the reason.',
      'The shop shows 90 orders, but the bank shows 86. The difference is 4 orders. It turns out that they were paid in cash.',
      '90 and 86, paid in cash',
      [RU('\\b(90|ninety)\\b', 'رقم المتجر', 'the number in the shop'), RU('\\b(86|eighty[- ]six)\\b', 'رقم البنك', 'the number in the bank'), RU('\\bcash\\b', 'سبب الفرق', 'the reason for the difference')],
      ['19 and 86, cash', '90 and 86, refunded'],
      [B('السبب يأتي بعد It turns out that.', 'The reason comes after It turns out that.')]),
    FIX('This criteria is not clear.', ['These criteria are not clear.', "These criteria aren't clear.", 'This criterion is not clear.', "This criterion isn't clear."], [B('criteria جمع، ومفردها criterion.', 'criteria is more than one. One is a criterion.')]),
    FIX('No price should to be negative.', ['No price should be negative.'], [B('بعد should يأتي الفعل بلا to.', 'After should, the verb has no to.')]),
    WRITE('اكتب تعليمات: قرّب المجموع إلى خانتين عشريتين. ابدأ بـ Round the total.', 'Write an instruction: the total needs two numbers after the point. Start with Round the total.', ['Round the total to two decimal places.', 'Round the total to 2 decimal places.', 'Round the total to two decimals.', 'Round the total to 2 decimals.'],
      [B('حرف الجر to، ثم two decimal places.', 'Use to, and then two decimal places.')])
  ],
  read: [
    R('Cambridge Grammar — Should', 'https://dictionary.cambridge.org/grammar/british-grammar/should', 'اقرأ أول استعمال: What is ideal or desired.', 'Read the first use: What is ideal or desired.'),
    R('n8n Docs — Compare Datasets', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.comparedatasets', 'هذه العقدة تطابق بين قائمتين. اقرأ Understand item comparison.', 'This node reconciles two lists. Read Understand item comparison.'),
    R('Cambridge Dictionary — Numbers', 'https://dictionary.cambridge.org/grammar/british-grammar/numbers', 'راجع كيف نقول الأرقام التي فيها نقطة.', 'Review how we say numbers with a point.')
  ],
  challenge: B('طابق بين مصدرين حقيقيين في حياتك: مصروفك المكتوب ورسائل البنك في أسبوع، أو درجات الحرارة في تطبيقين. اكتب الفرق في ثلاث جمل. لا تنشر أرقامك المالية.', 'Reconcile two real sources in your life: a week of your notes about money and your bank messages, or the temperature in two apps. Write the difference in three sentences. Do not post your own money numbers.'),
  quiz: [
    Q(B('300 طلب، و 12 عميلاً فقط. تقول:', '300 orders, and only 12 clients. You say:'), ['Something is off.', 'Something is on.', 'The total looks perfect, so send it.', 'Something is out.'], B('العبارة تعني: النتيجة غريبة، ويجب أن نبحث.', 'It means: this looks strange, and we have to check.')),
    Q(B('Every order ___ a client.', 'Every order ___ a client.'), ['should have', 'should has', 'should to have', 'shoulds have'], B('بعد should الفعل الأصلي have، حتى مع المفرد.', 'After should comes the base verb have, also for he, she and it.')),
    Q(B('طلب ثمنه 100 بالضبط. أيّ شرط يشمله؟', 'An order costs exactly 100. Which condition includes it?'), ['at least 100', 'over 100', 'more than 100', 'under 100'], B('at least 100 تعني مئة أو أكثر، فتشمل المئة.', 'at least 100 means 100 or more, so 100 is in.')),
    Q(B('مصدران، وفرق لا تعرف سببه بعد:', 'Two sources, and you do not know the reason for the difference yet:'), ["I'm still looking into it.", 'I changed one number, so now they are the same.', 'It turns out that it is fine.', 'Forget it.'], B('تقول الحقيقة: ما زلت أبحث. ولا تخفي الفرق.', 'You tell the truth, you are still looking, and you hide nothing.')),
    Q(B('ملف من شخص لا تعرفه يطلب تشغيل macros:', 'A file from a person you do not know asks you to enable macros:'), ["Don't enable them.", 'Enable them, because Excel asked politely.', 'Enable them only once.', 'Print the file.'], B('الـ macro كود يعمل على جهازك، وقد يكون ضاراً.', 'A macro is code that runs on your computer, and it can be harmful.')),
    Q(B('6.2 سيارات لنقل البضاعة. نحتاج إلى سبع. هذا:', 'We need 6.2 trucks, so we book 7. This is to:'), ['round up', 'round down', 'round to two decimal places', 'export'], B('إلى الأعلى دائماً، لأن ست سيارات لا تكفي.', 'We always go up here, because six trucks are not enough.')),
    T(B('أكمل بكلمة واحدة: It ___ out that they were refunded.', 'Complete with one word: It ___ out that they were refunded.'), ['turns', 'turned'], B('العبارة It turns out that: بحثنا، ووجدنا السبب.', 'It turns out that means: we looked, and found the reason.')),
    T(B('أكمل بكلمة واحدة: ___ the CSV file into the CRM. (أدخله)', 'Complete with one word: ___ the CSV file into the CRM. (bring it in)'), ['Import'], B('import للداخل مع into، و export للخارج مع to.', 'import goes in, with into. export goes out, with to.')),
    O(B('رتّب شرح الفرق:', 'Put the explanation in order:'), ['The CRM shows 1,204 orders, but the sheet shows 1,198.', 'The difference is 6 orders.', 'It turns out that they were refunded.'], B('الرقمان أولاً، ثم الفرق، ثم السبب الذي وجدته.', 'Both numbers, the difference, and then the reason that you found.'))
  ]
};
