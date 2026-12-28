const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('تنظيف البيانات', 'Clean the data'),
  goal: B('تسمّي مشاكل البيانات بدقة، وتصف خطوات تنظيفها بالترتيب، وتكتب ما غيّرته حتى يثق الناس بأرقامك.', 'Name data problems exactly, describe the cleaning steps in order, and write down what you changed so that people trust your numbers.'),
  learn: [
    L(B('سمِّ المشكلة', 'Name the problem'),
      B("| المشكلة | مثال |\n|---|---|\n| **a duplicate** صف مكرر | الطلب 1042 مرتين |\n| **a blank cell** خلية فارغة | لا يوجد رقم هاتف |\n| **a typo** خطأ كتابة | Riyadhh |\n| **an extra space** مسافة زائدة | \"Sara \" |\n| **a mismatch** لا يتطابقان | 50 في ملف و 55 في آخر |\n| **inconsistent** بلا نظام واحد | `3/4` و `4 March` و `2026-03-04` |\n\ninconsistent صفة: The date format is inconsistent.\nولا تقل The data is bad. قل ما الخطأ، وأين، وكم صفاً.", "| The problem | An example |\n|---|---|\n| **a duplicate** | order 1042 is there twice |\n| **a blank cell** | there is no phone number |\n| **a typo** | Riyadhh |\n| **an extra space** | \"Sara \" |\n| **a mismatch** | 50 in one file, and 55 in the other |\n| **inconsistent** | 3/4, 4 March and 2026-03-04 |\n\ninconsistent is an adjective: The date format is inconsistent.\nDo not say The data is bad. Say what is wrong, where, and how many rows."),
      'There are twelve duplicates, and the date format is inconsistent.',
      B('3/4 هو 3 أبريل في بلد، و 4 مارس في آخر. اكتب 2026-04-03.', '3/4 is 3 April in one country and 4 March in another. Write 2026-04-03.')),
    L(B('خطوات بالأمر', 'Steps as instructions'),
      B("في دليل أو عرض نستعمل الفعل الأصلي وحده:\n1. **Make** a copy of the raw data.\n2. **Remove** duplicates.\n3. **Trim** extra spaces.\n4. **Convert** all dates to one format.\n5. **Fill in** or **flag** blank cells.\n6. **Double-check** the totals.\n\nوللنفي: **Don't** delete rows with blank cells.\n\n**flag** يعني ضع علامة ليراجعه إنسان. وهو أصدق من أن تملأ الخلية بتخمين.\n\nالخطوة الأولى أهمها: النسخة الأصلية لا تُلمس.", "In a guide or a demo, use the base verb alone:\n1. **Make** a copy of the raw data.\n2. **Remove** duplicates.\n3. **Trim** extra spaces.\n4. **Convert** all dates to one format.\n5. **Fill in** or **flag** blank cells.\n6. **Double-check** the totals.\n\nFor no: **Don't** delete rows with blank cells.\n\nTo **flag** something is to mark it, so that a person looks at it. That is more honest than a guess in the cell.\n\nThe first step matters most: nobody touches the original."),
      'Make a copy, remove duplicates, and flag the blank cells.',
      B('✗ To remove duplicates. ✗ You removing. ✓ Remove duplicates.', '✗ To remove duplicates. ✗ You removing. ✓ Remove duplicates.')),
    L(B('يحتاج إلى أن يُصلح', 'It needs to be fixed'),
      B("عندما يهم **الشيء** لا الفاعل:\n- The dates **need to be converted**.\n- Two rows **need to be checked** by hand.\n- 12 duplicates **were removed**. (الماضي)\n- The blank cells **were flagged**.\n\nالشكل: **need to be** + التصريف الثالث، أو **was / were** + التصريف الثالث.\n\nفي سجل التغييرات هذا الشكل طبيعي، لأن القارئ يهمه ما تغيّر. لكن إن كان هناك خطأ، فقل من سيصلحه: I'll check the two rows today.", "When the **thing** matters, and not the person:\n- The dates **need to be converted**.\n- Two rows **need to be checked** by hand.\n- 12 duplicates **were removed**. (past)\n- The blank cells **were flagged**.\n\nThe shape: **need to be** + the third form, or **was / were** + the third form.\n\nIn a list of changes this shape is natural, because the reader wants to know what changed. But when there is a problem, say who will solve it: I'll check the two rows today."),
      'Twelve duplicates were removed, and two rows need to be checked.',
      B('✗ need to be check. ✓ need to be checked.', '✗ need to be check. ✓ need to be checked.')),
    L(B('متى يكون الصف مكرراً؟', 'When is a row a duplicate?'),
      B("سؤال يبدو سهلاً:\n\n```\n1042  Sara Ali   $40   3 May\n1042  Sara Ali   $40   3 May\n1057  Sara Ali   $40   3 May\n```\n\nالصفان الأولان مكرران: **the same order number**. والثالث طلب آخر من العميلة نفسها، وله رقم مختلف. من يحذفه يخسر طلباً حقيقياً!\n\nلهذا اسأل قبل الحذف:\n- **Which column makes a row unique?**\n- **Which one do we keep**, the first or the latest?\n\n**unique** يعني لا يتكرر، مثل رقم الطلب.", "A question that looks easy:\n\n```\n1042  Sara Ali   $40   3 May\n1042  Sara Ali   $40   3 May\n1057  Sara Ali   $40   3 May\n```\n\nThe first two rows are duplicates: **the same order number**. The third one is another order from the same client, with a different number. If you delete it, you lose a real order!\n\nSo ask before you delete:\n- **Which column makes a row unique?**\n- **Which one do we keep**, the first or the latest?\n\n**unique** means that it comes only once, like an order number."),
      'Which column makes a row unique, and which one do we keep?',
      B('اسم العميل لا يصلح وحده. شخصان قد يحملان الاسم نفسه.', 'The name of a client is not enough. Two people can have the same name.')),
    L(B('سجّل ما غيّرت', 'Write down what you changed'),
      B("من يرى رقماً جديداً يسأل: لماذا تغيّر؟ اكتب سجلاً قصيراً:\n\n```\nCleaning log, 3 June\nRaw rows: 1,216\nRemoved: 12 duplicates (same order number)\nFlagged: 4 rows with no email\nConverted: dates to YYYY-MM-DD\nClean rows: 1,204\n```\n\nتأكد من الحساب: 1,216 − 12 = 1,204 ✓. الصفوف التي عليها علامة ما زالت موجودة، فلا نطرحها.\n\nوفي العرض جملة واحدة تكفي: We started with 1,216 rows and removed 12 duplicates.", "People who see a new number ask why it changed. Write a short log:\n\n```\nCleaning log, 3 June\nRaw rows: 1,216\nRemoved: 12 duplicates (same order number)\nFlagged: 4 rows with no email\nConverted: dates to YYYY-MM-DD\nClean rows: 1,204\n```\n\nCheck the maths: 1,216 − 12 = 1,204 ✓. The flagged rows are still there, so we do not take them away.\n\nIn a demo, one sentence is enough: We started with 1,216 rows and removed 12 duplicates."),
      'We started with 1,216 rows and removed 12 duplicates.',
      B('تنظيف بلا سجل يبدو كأنك غيّرت الأرقام كما تحب.', 'Cleaning with no log looks as if you changed the numbers to suit you.'))
  ],
  practice: [
    P('سمِّ المشكلة: Jeddahh / 10 May و 2026-05-11 / رقم الفاتورة نفسه مرتين / خلية بلا شيء', 'Name the problem: Jeddahh / 10 May and 2026-05-11 / the same invoice number two times / a cell with nothing',
      'a typo / inconsistent dates / a duplicate / a blank cell', 'a typo / inconsistent dates / a duplicate / a blank cell'),
    P('اكتب أربع خطوات بالأمر لتنظيف قائمة عملاء.', 'Write four steps, as instructions, to clean a list of clients.',
      'مثل: Make a copy. Trim extra spaces. Remove duplicates by email. Flag rows with no phone number.', 'Like: Make a copy. Trim extra spaces. Remove duplicates by email. Flag rows with no phone number.'),
    P('حوّل: We removed 5 rows. / Somebody must check the total. / We converted the dates.', 'Change these, so that the thing comes first: We removed 5 rows. / Somebody must check the total. / We converted the dates.',
      '5 rows were removed. / The total needs to be checked. / The dates were converted.', '5 rows were removed. / The total needs to be checked. / The dates were converted.'),
    P('عندك 800 صف. حذفت 30 مكرراً، ووضعت علامة على 9. كم صفاً نظيفاً؟ اكتب جملة العرض.', 'You have 800 rows. You removed 30 duplicates and flagged 9. How many rows are left? Write the sentence for the demo.',
      '770. We started with 800 rows and removed 30 duplicates. 9 rows are flagged.', '770. We started with 800 rows and removed 30 duplicates. 9 rows are flagged.'),
    P('أيّ عمود يجعل الصف فريداً: قائمة فواتير / قائمة موظفين / رسائل واردة', 'Which column makes a row unique: a list of invoices / a list of employees / incoming messages',
      'invoice number / employee number / message ID. لا الاسم، ولا التاريخ.', 'invoice number / employee number / message ID. Not the name, and not the date.'),
    P('افتح جدولاً عندك، وابحث عن ثلاث مشاكل، وصفها بصوتك مع عدد الصفوف.', 'Open a table of your own, find three problems, and describe them out loud, with the number of rows.',
      'مثل: There are three typos in the city column.', 'Like: There are three typos in the city column.')
  ],
  code: [
    { u: B('سجل التنظيف', 'A cleaning log'), p: 'Raw rows: ___\nRemoved: ___ duplicates (same ___ )\nFlagged: ___ rows with no ___\nConverted: ___ to ___\nClean rows: ___' }
  ],
  words: [
    W('duplicate', 'مكرر', 'the same thing two times', 'Remove duplicates before you count.'),
    W('mismatch', 'عدم تطابق', 'two things that should be the same, but are not', 'There is a mismatch between the two files.'),
    W('inconsistent', 'غير متسق', 'not done in the same way each time', 'The names are inconsistent.'),
    W('flag', 'يضع علامة للمراجعة', 'to mark something so that a person checks it', 'Flag the rows with no email.'),
    W('blank', 'فارغ', 'with nothing in it', 'Leave this cell blank.'),
    W('trim', 'يقصّ الزائد', 'to cut away what is extra', 'Trim the spaces at the end.'),
    W('double-check', 'يتأكد مرة ثانية', 'to check again, to be sure', 'Double-check the total before the call.'),
    W('tidy', 'مرتّب ونظيف', 'clean and in order', 'A tidy table is easy to read.')
  ],
  drills: [
    SAY('Remove duplicates, and flag the blank cells.'),
    FIX('The dates need to be convert.', ['The dates need to be converted.'], [B('بعد be يأتي التصريف الثالث.', 'After be we need the third form.')]),
    FIX('12 duplicates was removed.', ['12 duplicates were removed.', 'Twelve duplicates were removed.'], [B('duplicates جمع.', 'duplicates is more than one.')]),
    WRITE('اكتب خطوة بالأمر: حوّل كل التواريخ إلى تنسيق واحد. استعمل convert و all و one format.', 'Write a step as an instruction: every date must have the same format. Use convert, all and one format.', ['Convert all dates to one format.', 'Convert all the dates to one format.', 'Convert all dates into one format.', 'Convert all the dates into one format.'],
      [B('ابدأ بالفعل Convert وحده، ثم to قبل الشكل الجديد.', 'Start with Convert alone, and use to before the new format.')]),
    FREE('ملف فيه 500 صف. حذفت 20 مكرراً، ووضعت علامة على 6 صفوف بلا إيميل. اكتب ثلاث جمل: بكم بدأت، وماذا حذفت، وما الذي يحتاج إلى مراجعة.', 'A file has 500 rows. You removed 20 duplicates and flagged 6 rows with no email. Write three sentences: how many rows at the start, what you removed, and what needs a check.',
      'We started with 500 rows. 20 duplicates were removed, so 480 rows are left. 6 rows have no email and need to be checked.',
      [RU('\\b500\\b', 'عدد الصفوف في البداية', 'the number of rows at the start'), RU('\\bduplicates?\\b', 'ما الذي حذفته', 'what you removed'), RU('\\b(6|six)\\b', 'عدد الصفوف التي تحتاج إلى مراجعة', 'how many rows need a check'), SENT(3), RU('\\b474\\b', 'الصفوف التي عليها علامة لم تُحذف', 'flagged rows are still in the file', { not: 1 })],
      ['I cleaned the data. It is good now. Thank you.', 'We started with 500 rows. 20 duplicates and 6 rows were removed. 474 rows are left.'],
      [B('500 ناقص 20 يساوي 480. والستة ما زالت في الملف.', '500 minus 20 is 480. The six are still in the file.')])
  ],
  read: [
    R('Google Docs Help — Remove duplicates or trim spaces', 'https://support.google.com/docs/answer/6325535', 'اقرأ Remove rows with repeat data و Remove extra spaces، وجرّبهما على نسخة.', 'Read Remove rows with repeat data and Remove extra spaces, and try them on a copy.'),
    R('n8n Docs — Remove Duplicates', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.removeduplicates', 'اقرأ أول وضع فقط: Remove Items Repeated Within Current Input.', 'Read only the first mode: Remove Items Repeated Within Current Input.'),
    R('Cambridge Grammar — Need', 'https://dictionary.cambridge.org/grammar/british-grammar/need', 'اقرأ الشكل المثبت والمنفي والسؤال.', 'Read the affirmative, the negative and the question form.')
  ],
  challenge: B('اصنع جدولاً من 10 صفوف فيه خمس مشاكل مختلفة، وأعطه لصديق أو لنموذج: Find five problems in this data. هل وجدها كلها؟ وهل اخترع مشكلة سادسة؟', 'Make a table of ten rows with five different problems, and give it to a friend or a model: Find five problems in this data. Did they find all of them? Did they invent another one?'),
  quiz: [
    Q(B('التواريخ في عمود واحد: `3/4` و `4 March`. هي:', 'The dates in one column are 3/4 and 4 March. They are:'), ['inconsistent', 'duplicates', 'blank', 'unique and correct'], B('لا يوجد نظام واحد للكتابة، وقد يُفهم التاريخ خطأ.', 'There is no single way of writing, and a date can be misread.')),
    Q(B('صف بلا رقم هاتف، ولا تعرفه. الأفضل:', 'A row has no phone number, and you do not know it. The best step is:'), ['flag it', 'write 000000 so that it looks full', 'delete the client', 'guess'], B('العلامة تقول الحقيقة، وتترك القرار لإنسان يعرف.', 'A flag tells the truth, and leaves it to a person who knows.')),
    Q(B('The totals need to be ___ .', 'The totals need to be ___ .'), ['checked', 'check', 'checking', 'to check'], B('بعد need to be يأتي التصريف الثالث من الفعل.', 'After need to be comes the third form of the verb.')),
    Q(B('أول خطوة قبل أيّ تنظيف:', 'The first step before any cleaning:'), ['Make a copy of the raw data.', 'Delete the rows that look strange to you.', 'Send the report.', 'Change the colours.'], B('إن أخطأت، تعود إلى الأصل. بلا نسخة لا رجوع.', 'If you make a mistake, you can go back. With no copy, you cannot.')),
    Q(B('طلبان للعميلة نفسها بالمبلغ نفسه، ورقمان مختلفان. هل هما مكرران؟', 'Two orders: the same client and price, but different order numbers. Is one a duplicate?'), [B('لا، رقم الطلب مختلف', 'No, the order numbers are different'), B('نعم، لأن الاسم والمبلغ متطابقان تماماً', 'Yes, because the name and the price are the same'), B('نعم دائماً', 'Yes, always'), B('لا يهم', 'It does not matter')], B('العمود الفريد هو رقم الطلب، لا اسم العميل.', 'The unique column is the order number, and not the name.')),
    Q(B('300 صف، حذفت 10 ووضعت علامة على 5. كم بقي؟', '300 rows. You removed 10 and flagged 5. How many are left?'), ['290', '285', '295', '315'], B('العلامة لا تحذف الصف، فنطرح العشرة وحدها.', 'A flag does not delete a row, so we take away only ten.')),
    T(B('أكمل بكلمة واحدة: The number is 50 here and 55 there. There is a ___ .', 'Complete with one word: The number is 50 here and 55 there. There is a ___ .'), ['mismatch', 'difference', 'discrepancy'], B('رقمان كان يجب أن يتطابقا، ولم يتطابقا: mismatch.', 'Two numbers should be the same, and they are not.')),
    T(B('أكمل بكلمة واحدة: ___ the extra spaces at the end of each name. (اقطعها)', 'Complete with one word: ___ the extra spaces at the end of each name. (cut them)'), ['Trim', 'Remove', 'Cut', 'Delete'], B('الفعل trim هو المعتاد للمسافات في أول النص وآخره.', 'trim is the usual verb for spaces at the start and the end.')),
    O(B('رتّب التنظيف:', 'Put the cleaning in order:'), ['Make a copy of the raw data.', 'Remove duplicates.', 'Double-check the total.', 'Write what you changed.'], B('نسخة أولاً، ثم التنظيف، ثم التأكد، ثم السجل.', 'A copy first, then the cleaning, the check, and the log.'))
  ]
};
