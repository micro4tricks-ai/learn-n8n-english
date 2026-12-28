const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SP } = require('../lib');
module.exports = {
  title: B('الساعة والتاريخ والمواعيد', 'Times, dates and appointments'),
  goal: B('تقول الساعة والتاريخ بطريقتين، وتختار in أو on أو at، وتحدد موعداً لا يخطئ فيه أحد.', 'Say times and dates, choose in, on or at, and give an appointment that nobody gets wrong.'),
  learn: [
    L(B('قل الساعة بطريقتين', 'Two ways to say the time'),
      B('**الطريقة السهلة**: اقرأ الأرقام، وهي تكفي في العمل:\n- 9:15 nine fifteen\n- 9:30 nine thirty\n\n**الطريقة التقليدية**، لتفهمها إذا سمعتها:\n- 9:00 nine **o\'clock**\n- 9:15 a quarter **past** nine\n- 9:30 **half past** nine\n- 9:45 a quarter **to ten**', '**The easy way**: read the numbers. It is enough at work:\n- 9:15 nine fifteen\n- 9:30 nine thirty\n\n**The traditional way**, so that you understand it:\n- 9:00 nine **o\'clock**\n- 9:15 a quarter **past** nine\n- 9:30 **half past** nine\n- 9:45 a quarter **to ten**'),
      'The call is at nine thirty.\nThe call is at half past nine.',
      B('9:45 هي a quarter to **ten**، أي ربع ساعة قبل العاشرة. كثيرون يقولون nine خطأً.', '9:45 is a quarter to **ten**: fifteen minutes before ten. Many learners say nine by mistake.')),
    L(B('صباحاً أم مساءً؟', 'Morning or evening?'),
      B('- **a.m.** من منتصف الليل إلى الظهر، و **p.m.** من الظهر إلى منتصف الليل.\n- 12 ظهراً: **noon**. 12 ليلاً: **midnight**.\n\nوفي الأنظمة يُستخدم نظام 24 ساعة: 15:00 = 3 p.m. اكتب noon أو midnight بدلاً من 12، لأن 12 a.m. تربك الناس.', '- **a.m.** is from midnight to noon, and **p.m.** is from noon to midnight.\n- 12 in the day is **noon**. 12 at night is **midnight**.\n\nComputer systems use 24 hours: 15:00 = 3 p.m. Write noon or midnight in place of 12, because 12 a.m. confuses people.'),
      'The backup runs at midnight.\nLunch is at noon.\nThe meeting is at 3 p.m. (15:00).',
      B('لا تجمع الاثنين: "15:00 p.m." خطأ.', 'Do not mix the two systems: "15:00 p.m." is wrong.')),
    L(B('at و on و in', 'at, on and in'),
      B('من الأدق إلى الأوسع:\n- **at** ساعة: at 9:30، at noon، at night\n- **on** يوم أو تاريخ: on Sunday، on March 5\n- **in** مدة أطول: in the morning، in March، in 2027\n\nولا شيء قبل today و tomorrow و every و next و last: See you tomorrow.', 'From the exact to the wide:\n- **at** a clock time: at 9:30, at noon, at night\n- **on** a day or a date: on Sunday, on March 5\n- **in** a longer time: in the morning, in March, in 2027\n\nWrite nothing before today, tomorrow, every, next and last: See you tomorrow.'),
      'The launch is on Sunday at noon.\nWe start in March.\nSee you next week.',
      B('on Sunday morning وليس in Sunday morning: إذا وُجد يوم فاستخدم on.', 'Say on Sunday morning, not in Sunday morning: when there is a day, use on.')),
    L(B('تاريخ لا يُفهم خطأً', 'A date that nobody gets wrong'),
      B('05/03 تعني 5 مارس في بريطانيا، و 3 مايو في أمريكا. لذلك:\n- في الرسائل **اكتب الشهر بالحروف**: 5 March 2027 أو March 5, 2027.\n- في الملفات والأنظمة استخدم الشكل **2027-03-05**: السنة ثم الشهر ثم اليوم.\n\nونقرأ اليوم رقماً ترتيبياً: March **fifth** أو the **fifth of** March.', '05/03 is 5 March in Britain and May 3 in the United States. So:\n- in messages, **write the month in letters**: 5 March 2027 or March 5, 2027.\n- in files and systems, use **2027-03-05**: the year, the month, the day.\n\nWe say the day as an ordinal number: March **fifth**, or the **fifth of** March.'),
      'The deadline is 5 March 2027.\nreport-2027-03-05.csv',
      B('الشهور والأيام بحرف كبير دائماً: March, Sunday.', 'Months and days always have a capital letter: March, Sunday.')),
    L(B('حدّد موعداً: اليوم والساعة والمنطقة', 'Give an appointment: day, time, time zone'),
      B('الموعد الواضح فيه ثلاثة أشياء، ورابع إذا كان الناس في بلاد مختلفة:\n1. اليوم والتاريخ\n2. الساعة\n3. المدة: **for** 30 minutes\n4. **المنطقة الزمنية**: 3 p.m. Riyadh time\n\nواسأل عن رأي الآخر: **Does that work for you?**', 'A clear appointment has three things, and a fourth when people are in different countries:\n1. the day and the date\n2. the time\n3. how long: **for** 30 minutes\n4. the **time zone**: 3 p.m. Riyadh time\n\nThen ask the other person: **Does that work for you?**'),
      'Can we meet on Sunday, 7 March, at 3 p.m. Riyadh time, for 30 minutes?\nDoes that work for you?',
      B('"Tomorrow morning" قد يكون عند زميلك في بلد آخر يوماً مختلفاً. اكتب التاريخ.', '"Tomorrow morning" can be a different day for a colleague in another country. Write the date.'))
  ],
  practice: [
    P('اكتب كل وقت بالطريقتين: 8:15, 10:30, 11:45, 7:00, 12:00 (ظهراً).', 'Write each time in two ways: 8:15, 10:30, 11:45, 7:00, 12:00 (in the day).',
      'eight fifteen / a quarter past eight. ten thirty / half past ten. eleven forty-five / a quarter to twelve. seven / seven o\'clock. noon / twelve o\'clock', "eight fifteen / a quarter past eight. ten thirty / half past ten. eleven forty-five / a quarter to twelve. seven / seven o'clock. noon / twelve o'clock"),
    P('ضع at أو on أو in أو لا شيء: ___ Sunday / ___ 9:30 / ___ the evening / ___ March / ___ tomorrow / ___ 5 March / ___ midnight / ___ next week.', 'Put at, on, in or nothing: ___ Sunday / ___ 9:30 / ___ the evening / ___ March / ___ tomorrow / ___ 5 March / ___ midnight / ___ next week.',
      'on / at / in / in / لا شيء / on / at / لا شيء', 'on / at / in / in / nothing / on / at / nothing'),
    P('اكتب 5 تواريخ مهمة لك بطريقة الرسائل، ثم بطريقة الملفات.', 'Write 5 important dates for you, first for a message and then for a file name.',
      'مثل: 5 March 2027 ثم 2027-03-05. في الثانية الشهر واليوم من رقمين دائماً.', 'Like: 5 March 2027, then 2027-03-05. In the second way, the month and the day always have two digits.'),
    P('اكتب 6 جمل عن أسبوعك القادم من تقويمك: كل جملة فيها يوم وساعة.', 'Write 6 sentences about your next week from your calendar. Each one has a day and a time.',
      'مثل: I have a call on Monday at 10:30. ترتيب الكلمات: الشيء، ثم اليوم، ثم الساعة.', 'Like: I have a call on Monday at 10:30. The order: the thing, the day, the time.'),
    P('حوّل: الاجتماع الساعة 3 عصراً بتوقيت الرياض. كم الساعة عند زميل في القاهرة ولندن اليوم؟ ابحث في محرك البحث عن: 3 pm Riyadh time in London.', 'A meeting is at 3 p.m. Riyadh time. What time is it for a colleague in Cairo and in London today? Search for: 3 pm Riyadh time in London.',
      'الجواب يتغير بين الصيف والشتاء في القاهرة ولندن، ولا يتغير في الرياض. لذلك نكتب المنطقة ونراجعها.', 'The answer changes between summer and winter in Cairo and London, but not in Riyadh. That is why we write the time zone and check it.'),
    P('سجّل صوتك وأنت تقول 5 مواعيد كاملة، ثم اسمعها واكتبها. هل كتبت ما قصدته؟', 'Record yourself saying 5 full appointments. Then listen and write them down. Did you write what you meant?',
      'انتبه إلى thirty و thirteen: في thirteen الجزء الثاني طويل (thir-TEEN)، وفي thirty الأول أعلى (THIR-ty).', 'Be careful with thirteen and thirty: thir-TEEN has a long second part, and in THIR-ty the first part is loud.')
  ],
  code: [
    { u: B('اقترح موعداً', 'Suggest a time'), p: 'Can we meet on ___ at ___, ___ time, for ___ minutes?\nDoes that work for you?' },
    { u: B('غيّر موعداً', 'Move an appointment'), p: 'Sorry, I need to reschedule. Can we meet on ___ at ___?' }
  ],
  words: [
    W('noon', 'الظهر، 12 نهاراً', '12 o\'clock in the day', 'The meeting ends at noon.'),
    W('midnight', 'منتصف الليل', '12 o\'clock at night', 'The backup starts at midnight.'),
    W('half past', 'والنصف', '30 minutes after the hour', 'The call is at half past nine.'),
    W('quarter', 'ربع', '15 minutes, or one of four equal parts', 'It is a quarter past ten.'),
    W('calendar', 'تقويم', 'a page or app with all the days and your plans', 'The meeting is in my calendar.'),
    W('reminder', 'تذكير', 'a message that helps you remember something', 'Set a reminder for Sunday.'),
    W('appointment', 'موعد', 'a time you agree to meet someone', 'I have an appointment at three.'),
    W('time zone', 'منطقة زمنية', 'an area of the world with the same time', 'Write the time zone in the invitation.'),
    W('on time', 'في الموعد', 'not late', 'The team delivers on time.')
  ],
  drills: [
    FIX('The meeting is in Sunday at noon.', ['The meeting is on Sunday at noon.', 'The meeting is at noon on Sunday.'], [B('ما الكلمة التي تأتي قبل اليوم؟', 'Which word comes before a day?'), B('on لليوم، و at للساعة.', 'on for a day, at for a clock time.')]),
    FIX('See you in tomorrow at nine.', ['See you tomorrow at nine.', 'See you at nine tomorrow.'], [B('هل تحتاج tomorrow إلى كلمة قبلها؟', 'Does tomorrow need a word before it?')]),
    WRITE('اكتب بالكلمات، بالطريقة التقليدية: 9:45. (أربع كلمات تبدأ بـ a)', 'Write 9:45 in words, in the traditional way. (four words, the first is a)', ['a quarter to ten', 'quarter to ten'], [B('بقي ربع ساعة على أيّ ساعة؟', 'Fifteen minutes before which hour?')],
      { spot: [SP('nine', 'نذكر الساعة القادمة لا الحالية: ten.', 'We name the next hour, not this one: ten.')] }),
    SAY('Can we meet on Monday at half past ten?'),
    FREE('اكتب رسالة تقترح فيها موعداً على زميل في بلد آخر: تحية، ثم اليوم مع التاريخ (الشهر بالحروف)، والساعة مع a.m. أو p.m.، والمنطقة الزمنية، والمدة بـ for، ثم سؤال: هل يناسبك؟', 'Write a message that suggests a meeting to a colleague in another country: a greeting, the day and the date (the month in letters), the time with a.m. or p.m., the time zone, how long with for, and a question to check that it fits.',
      'Hi Omar,\nCan we meet on Sunday, 7 March, at 3 p.m. Riyadh time, for 30 minutes?\nDoes that work for you?',
      [RU('^(hi|hello|dear)\\b', 'تبدأ بتحية', 'It starts with a greeting'), RU('\\bon (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\\b', '`on` ثم اليوم', '`on` and the day'), RU('(\\d{1,2}(st|nd|rd|th)?( of)? (january|february|march|april|may|june|july|august|september|october|november|december)|(january|february|march|april|may|june|july|august|september|october|november|december) \\d{1,2})', 'التاريخ والشهر بالحروف', 'The date, with the month in letters'),
        RU('\\bat (\\d{1,2}(:\\d\\d)?|noon)\\b', '`at` ثم الساعة', '`at` and the clock time'), RU('(a\\.?m|p\\.?m|noon)\\b', 'فيها a.m. أو p.m.', 'It has a.m. or p.m.'), RU('\\b(time|gmt|utc)\\b', 'المنطقة الزمنية، مثل `Riyadh time`', 'The time zone, like `Riyadh time`'), RU('\\bfor (\\d+|an|one|half|thirty|twenty|fifteen|ten) ', 'المدة بـ `for`', 'How long, with `for`'), RU('\\?', 'فيها سؤال', 'It has a question')],
      ['Hi Omar, can we meet tomorrow at 3?', 'Hi Omar, can we meet in Sunday, 7 March, at 3 p.m. Riyadh time, for 30 minutes?', 'Hi Omar, can we meet on Sunday, 07/03, at 3 p.m. Riyadh time, for 30 minutes?'],
      [B('القالب الأول في قسم الكود يكفيك، ثم أضف التاريخ.', 'The first pattern in the code section is almost enough. Add the date.')])
  ],
  read: [
    R('Cambridge Grammar — At, on and in (time)', 'https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-time', 'اقرأ الصفحة كلها، فهي قصيرة.', 'Read the whole page. It is short.'),
    R('Cambridge Grammar — Time', 'https://dictionary.cambridge.org/grammar/british-grammar/time', 'اقرأ الجزء الخاص بقراءة الساعة.', 'Read the part about telling the time.'),
    R('Cambridge Dictionary — schedule', 'https://dictionary.cambridge.org/dictionary/english/schedule', 'اسمع النطقين: البريطاني والأمريكي مختلفان كثيراً في هذه الكلمة.', 'Listen to both: British and American English are very different in this word.')
  ],
  challenge: B('أضف 3 مواعيد حقيقية إلى تقويمك بالإنجليزية، بعنوان واضح ومدة وتذكير.', 'Add 3 real appointments to your calendar in English, each with a clear title, a length and a reminder.'),
  quiz: [
    Q(B('كم الساعة: a quarter to six؟', 'What time is a quarter to six?'), ['5:45', '6:15', '6:45', '5:15'], B('to تعني قبل: ربع ساعة قبل السادسة، أي 5:45.', 'to means before: fifteen minutes before six, so 5:45.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['We launch on Monday morning.', 'We launch in Monday morning.', 'We launch at Monday morning.', 'We launch the Monday at morning.'], B('عند وجود يوم نستخدم on، ولو جاء بعده morning.', 'When there is a day we use on, even with morning after it.')),
    Q(B('كتب زميل أمريكي: 04/05. لماذا تسأله؟', 'An American colleague writes 04/05. Why do you ask about it?'), [B('قد تكون 4 مايو أو 5 أبريل', 'it can be 4 May or April 5'), B('ينقصها اسم اليوم فقط', 'only the name of the day is missing'), B('لأن الشهر لا يُكتب رقماً أبداً', 'because a month can never be a number'), B('لأن السنة تأتي في الأول', 'because the year must come first')], B('الأمريكي يكتب الشهر أولاً، والبريطاني اليوم أولاً. كتابة الشهر بالحروف تنهي الشك.', 'In American dates the month comes first, and in British dates the day comes first. The month in letters ends the doubt.')),
    Q(B('أيّ اسم ملف يترتب زمنياً ترتيباً صحيحاً في المجلد؟', 'Which file name sorts in the right time order in a folder?'), ['log-2027-03-05', 'log-05-03-2027', 'log-5-March-2027', 'log-03-05-27'], B('السنة ثم الشهر ثم اليوم: الترتيب الأبجدي هو نفسه الترتيب الزمني.', 'The year, the month, then the day: alphabetical order is then the same as time order.')),
    Q(B('الموعد الساعة 15:00. كيف تقولها؟', 'The appointment is at 15:00. How do you say it?'), ['at 3 p.m.', 'at 3 a.m.', 'at 15 p.m.', 'at 5 p.m.'], B('15 ناقص 12 = 3 بعد الظهر، أي p.m.، ولا نجمع 15 مع p.m.', '15 minus 12 is 3, after noon, so p.m. We never put 15 and p.m. together.')),
    Q(B('أيّ دعوة أوضح لفريق في ثلاث دول؟', 'Which invitation is the clearest for a team in three countries?'), ['Sunday, 7 March, 3 p.m. Riyadh time', 'Tomorrow afternoon at about three', 'Next Sunday at 3, as usual for us', '07/03 at 3, my time, please come'], B('فيها اليوم والتاريخ بالحروف والساعة والمنطقة. الباقي يحتاج إلى سؤال آخر.', 'It has the day, the date in letters, the time and the time zone. The others need one more question.')),
    T(B('أكمل بكلمة واحدة: The report is ready ___ noon.', 'Complete with one word: The report is ready ___ noon.'), ['at', 'by', 'before'], B('noon ساعة محددة، فنستخدم at. و by noon تعني «في موعد أقصاه الظهر».', 'noon is an exact time, so we use at. by noon means at noon or earlier.')),
    T(B('أكمل بكلمة واحدة: We start ___ March.', 'Complete with one word: We start ___ March.'), ['in'], B('الشهر مدة طويلة فنستخدم in. ولو كان 5 March لقلنا on.', 'A month is a long time, so we use in. With 5 March we say on.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Can we meet', 'on Sunday,', '7 March,', 'at 3 p.m.', 'for 30 minutes?'], B('الطلب، ثم اليوم، ثم التاريخ، ثم الساعة، ثم المدة.', 'The request, the day, the date, the time, and how long.'))
  ]
};
