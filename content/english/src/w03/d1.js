const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المضارع البسيط في التوثيق والروتين', 'The present simple in docs and routines'),
  goal: B('تقرأ جملة توثيق وتعرف ماذا يفعل الشيء، وتصف روتينك وكم مرة يتكرر كل عمل.', 'Read a sentence in the docs and know what a thing does, and describe your routine and how often you do each job.'),
  learn: [
    L(B('لغة التوثيق هي المضارع البسيط', 'Docs are written in the present simple'),
      B('التوثيق يصف ما يحدث **دائماً**، فزمنه المضارع البسيط. وفيه بضعة أفعال تتكرر كثيراً:\n- **returns** يعطيك النتيجة\n- **takes** يستقبل قيمة\n- **creates** ينشئ\n- **sends** يرسل\n- **contains** يحتوي على\n\nافهم هذه الخمسة وستفهم نصف جمل التوثيق القصيرة.', 'Docs describe what **always** happens, so they use the present simple. A few verbs come again and again:\n- **returns** gives you the result\n- **takes** needs a value from you\n- **creates** makes something new\n- **sends** moves it to another place\n- **contains** has inside it\n\nLearn these five and short docs become much easier.'),
      'This function takes a name and returns a message.\nThe folder contains three files.',
      B('إذا كان الفاعل محذوفاً في أول السطر فهو الدالة نفسها: "Returns the total" تعني It returns the total.', 'When a line of docs has no subject, the subject is the function itself: "Returns the total" means It returns the total.')),
    L(B('كلمات التكرار، من 0 إلى 100', 'Frequency words, from never to always'),
      B('**never** ← **rarely** ← **sometimes** ← **often** ← **usually** ← **always**\n\nالمكان:\n- قبل الفعل العادي: I **always** test my code.\n- بعد am و is و are: The server is **never** slow.\n- بعد don\'t: I don\'t **usually** work on Friday.', '**never** → **rarely** → **sometimes** → **often** → **usually** → **always**\n\nThe place:\n- before a normal verb: I **always** test my code.\n- after am, is and are: The server is **never** slow.\n- after don\'t: I don\'t **usually** work on Friday.'),
      'She often works from home.\nHe is always on time.',
      B('never منفية بنفسها، فلا تضف إليها not: "I don\'t never save" خطأ.', 'never is already negative, so do not add not: "I don\'t never save" is wrong.')),
    L(B('كم مرة بالضبط؟', 'How often exactly?'),
      B('- **once** مرة، **twice** مرتين، **three times** ثلاث مرات\n- بعدها **a** ثم المدة: once **a** day، twice **a** week\n- **every** ثم المدة: every hour، every two weeks\n\nوهي تأتي في آخر الجملة.', '- **once**, **twice**, **three times**\n- then **a** and the time: once **a** day, twice **a** week\n- **every** and the time: every hour, every two weeks\n\nThey go at the end of the sentence.'),
      'The backup runs once a day.\nWe meet twice a week.\nThe page refreshes every 30 seconds.',
      B('قل once a day، لا "one time in the day". وقل twice، لا "two times" في الكتابة الجيدة.', 'Say once a day, not "one time in the day". And twice is better than "two times" in writing.')),
    L(B('رتّب روتينك', 'Put your routine in order'),
      B('كلمات الترتيب تجعل كلامك سهل المتابعة:\n**First**, … **Then** … **After that**, … **Finally**, …\n\nوبعد **before** و **after** يمكن أن يأتي فعل فيه ing: before start**ing**، after check**ing**.', 'Order words make your story easy to follow:\n**First**, … **Then** … **After that**, … **Finally**, …\n\nAfter **before** and **after** you can use a verb with ing: before start**ing**, after check**ing**.'),
      'First, I check my messages.\nThen I choose one task.\nAfter that, I work for two hours.\nFinally, I write my notes.',
      B('"After I check" صحيحة، و "After checking" صحيحة. لكن "After check" خطأ.', '"After I check" is correct and "After checking" is correct. "After check" is wrong.')),
    L(B('أصوات الـ s الثلاثة في أفعال التوثيق', 'The three sounds of s in docs verbs'),
      B('عرفتها في الأسبوع الأول. طبّقها على أفعال اليوم:\n- صوت s: takes, gets, starts, checks, creates\n- صوت z: returns, sends, contains, runs\n- مقطع زائد: **uses, fixes, refreshes, changes**', 'You met them in week 1. Now use them with the verbs of today:\n- s: takes, gets, starts, checks, creates\n- z: returns, sends, contains, runs\n- an extra part: **uses, fixes, refreshes, changes**'),
      'returns /z/   takes /s/   refreshes /ɪz/',
      B('لا تحكم من الكتابة: takes و uses كلاهما فيه es، لكن الصوت مختلف.', 'The spelling does not tell you: takes and uses both end in es, but the sound is different.'))
  ],
  practice: [
    P('افتح صفحة Built-in Functions في توثيق Python (الرابط أسفله)، وانقل 5 جمل فيها returns أو return، وترجم معناها.', 'Open the Built-in Functions page in the Python docs (the link is below). Copy 5 sentences with return or returns and say what they mean.',
      'خمس جمل. في توثيق Python ستجد غالباً Return من دون s: يكتبونها بأسلوب التعليمات. كلا الأسلوبين موجود.', 'Five sentences. In the Python docs you will often see Return without an s: they write it like an instruction. Both styles are common.'),
    P('صف 6 تطبيقات على هاتفك، جملة لكل واحد: This app + فعل فيه s.', 'Describe 6 apps on your phone, one sentence each: This app + a verb with s.',
      'مثل: This app sends messages. و This app shows the weather. الفعل بعد This app فيه s دائماً.', 'Like: This app sends messages. This app shows the weather. The verb after This app always has an s.'),
    P('اكتب 6 جمل عنك، جملة لكل كلمة: never, rarely, sometimes, often, usually, always.', 'Write 6 sentences about you, one for each word: never, rarely, sometimes, often, usually, always.',
      'كل كلمة قبل الفعل، أو بعد am. وجمل صادقة تتذكرها أسهل.', 'Each word comes before the verb, or after am. True sentences are easier to remember.'),
    P('قل بـ once أو twice أو every: 1 في اليوم / 2 في الأسبوع / 3 في السنة / كل ساعتين.', 'Say with once, twice, times or every: 1 per day / 2 per week / 3 per year / 1 per two hours.',
      'once a day / twice a week / three times a year / every two hours', 'once a day / twice a week / three times a year / every two hours'),
    P('اكتب روتين أول ساعة في يومك بأربع جمل: First, Then, After that, Finally.', 'Write the first hour of your day in four sentences: First, Then, After that, Finally.',
      'أربع خطوات بترتيبها الحقيقي، وفاصلة بعد First و After that و Finally.', 'Four steps in their real order, with a comma after First, After that and Finally.'),
    P('اقرأ بصوت عالٍ وضع كل فعل في مجموعته: returns, takes, uses, sends, fixes, starts, changes, runs.', 'Read aloud and put each verb in its group: returns, takes, uses, sends, fixes, starts, changes, runs.',
      'صوت s: takes, starts. صوت z: returns, sends, runs. مقطع زائد: uses, fixes, changes.', 's: takes, starts. z: returns, sends, runs. An extra part: uses, fixes, changes.')
  ],
  code: [
    { u: B('صف دالة أو تطبيقاً', 'Describe a function or an app'), p: 'This ___ takes ___ and returns ___.' },
    { u: B('روتين', 'A routine'), p: 'First, I ___.\nThen I ___.\nAfter that, I ___.\nFinally, I ___.' }
  ],
  words: [
    W('present simple', 'المضارع البسيط', 'the verb form for facts and habits', 'I work is in the present simple.'),
    W('routine', 'روتين', 'the things you do every day in the same order', 'Coffee is part of my morning routine.'),
    W('weekday', 'يوم عمل', 'a normal day of work in the week', 'We have a meeting every weekday.'),
    W('weekend', 'عطلة نهاية الأسبوع', 'the days with no work at the end of the week', 'The office is closed at the weekend.'),
    W('rarely', 'نادراً', 'almost never', 'The app rarely crashes.'),
    W('once', 'مرة واحدة', 'one time', 'The backup runs once a day.'),
    W('twice', 'مرتين', 'two times', 'We meet twice a week.'),
    W('contain', 'يحتوي على', 'to have something inside', 'The folder contains three files.')
  ],
  drills: [
    FIX('The function return the total price.', ['The function returns the total price.'], [B('الدالة شيء واحد.', 'A function is one thing.'), B('ماذا ينقص الفعل return؟', 'What is missing in the verb return?')]),
    FIX('He always is on time.', ['He is always on time.', "He's always on time."], [B('أين تأتي always مع is؟', 'Where does always go with is?'), B('بعد is، لا قبلها.', 'After is, not before it.')]),
    WRITE('النسخة الاحتياطية تعمل مرتين كل يوم. ابدأ بـ The backup واستخدم run و twice.', 'The backup runs 2 times per day. Start with The backup, and use run and twice.', ['The backup runs twice a day.', 'The backup runs twice every day.'],
      [B('بعد twice يأتي a ثم المدة.', 'After twice comes a and then the time.')], { spot: [SP('\\brun twice', 'النسخة شيء واحد: runs.', 'The backup is one thing: runs.')] }),
    SAY('First, I check my messages. Then I choose one task.'),
    FREE('صف تطبيقاً تستخدمه في 4 جمل على الأقل. استخدم فعلين من هذه الأفعال: sends, takes, contains, returns, creates, shows. وقل كم مرة تستخدمه بـ once أو twice أو every، وفيها كلمة تكرار واحدة مثل usually أو never.', 'Describe an app you use in 4 or more sentences. Use two of these verbs: sends, takes, contains, returns, creates, shows. Say how often you use it with once, twice or every, and use one frequency word like usually or never.',
      'My notes app creates a new page for each day.\nIt contains my tasks and my photos.\nI usually open it in the morning.\nI use it twice a day.',
      [RU('\\b(sends|takes|contains|returns|creates|shows)\\b[\\s\\S]*\\b(sends|takes|contains|returns|creates|shows)\\b', 'فيها فعلان من القائمة، وفي آخرهما s', 'It has two verbs from the list, with an s'), RU('\\b(once|twice|times|every)\\b', 'فيها `once` أو `twice` أو `every`', 'It has `once`, `twice` or `every`'), RU('\\b(never|rarely|sometimes|often|usually|always)\\b', 'فيها كلمة تكرار', 'It has a frequency word'), SENT(4)],
      ['This app send messages. It show photos. I usually use it. I use it twice a day.', 'This app sends messages and shows photos. I usually use it twice a day.', 'This app sends messages. It shows photos. I like it. It is fast.'],
      [B('ابدأ بـ This app أو باسم التطبيق.', 'Start with This app or with its name.'), B('راجع الـ s بعد It.', 'Check the s after It.')])
  ],
  read: [
    R('Python docs — Built-in Functions', 'https://docs.python.org/3/library/functions.html', 'اعمل scan عن كلمة Return، واقرأ جملة واحدة عند abs وأخرى عند len.', 'Scan for the word Return. Read one sentence at abs and one at len.'),
    R('Cambridge Grammar — Adverbs', 'https://dictionary.cambridge.org/grammar/british-grammar/adverbs', 'اقرأ الجزء الخاص بمكان الظرف في الجملة (position).', 'Read the part about the position of adverbs.'),
    R('Cambridge Dictionary — routine', 'https://dictionary.cambridge.org/dictionary/english/routine', 'اسمع النطق: الجزء الأعلى هو الثاني، rou-TINE.', 'Listen to the word: the second part is the loud one, rou-TINE.')
  ],
  challenge: B('اختر دالة أو أداة تعرفها، واكتب لها وصفاً من 3 أسطر كأنه في التوثيق: ماذا تأخذ؟ ماذا تفعل؟ ماذا تعطي؟', 'Choose a function or a tool you know and write 3 lines about it, like in the docs: what does it take, what does it do, and what does it return?'),
  quiz: [
    Q(B('قرأت: Returns the number of items. ما الذي يعطيك النتيجة؟', 'You read: Returns the number of items. What gives you the result?'), [B('الدالة التي تقرأ وصفها', 'the function that the line describes'), B('المستخدم الذي يقرأ الوصف', 'the user who reads the line'), B('الملف الذي فيه الوصف', 'the file that has the line in it'), B('العناصر التي عددناها', 'the items in the list')], B('الفاعل محذوف في وصف الدوال، وهو الدالة نفسها: It returns.', 'In function docs the subject is often missing. It is the function itself: It returns.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['She is usually online at nine.', 'She usually is at nine online.', 'She is online usually nine at.', 'Usually she online at nine.'], B('usually بعد is، ثم المكان أو الحال، والوقت في الآخر.', 'usually comes after is, and the time comes at the end.')),
    Q(B('التطبيق يتوقف مرة في السنة تقريباً. أيّ جملة أصدق؟', 'The app crashes about one time per year. Which sentence is true?'), ['It rarely crashes.', 'It often crashes.', 'It never crashes.', 'It usually crashes.'], B('rarely تعني نادراً جداً. أما never فتعني ولا مرة، وهذا غير صحيح هنا.', 'rarely means almost never. never means zero times, and that is not true here.')),
    Q(B('كيف تقول «ثلاث مرات في الأسبوع»؟', 'How do you say 3 times per week?'), ['three times a week', 'three times the week', 'third time a week', 'three in a week times'], B('العدد ثم times ثم a ثم المدة. ومرة ومرتان لهما once و twice.', 'The number, times, a, and the time. For 1 and 2 we have once and twice.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['After checking the logs, I write a note.', 'After check the logs, I write a note.', 'After to check the logs, I write a note.', 'After checks the logs, I write a note.'], B('بعد after مباشرة يأتي الفعل بـ ing، أو جملة كاملة: After I check.', 'After the word after comes a verb with ing, or a full sentence: After I check.')),
    Q(B('أيّ فعل فيه مقطع زائد عند إضافة s؟', 'Which verb gets an extra part with the final s?'), ['changes', 'returns', 'takes', 'contains'], B('change ينتهي بصوت «ج»، ولا تُنطق s بعده من دون مقطع زائد.', 'change ends with a j sound, and you cannot say s after it without an extra part.')),
    T(B('أكمل بكلمة واحدة: The report runs ___ a day, at nine and at five.', 'Complete with one word: The report runs ___ a day, at nine and at five.'), ['twice'], B('وقتان في اليوم، أي مرتان: twice a day. ولا نقول two times a day في الكتابة الجيدة.', 'There are two times in the day, so we say twice a day.')),
    T(B('اكتب contain بالشكل الصحيح: This file ___ the settings.', 'Write contain in the correct form: This file ___ the settings.'), ['contains'], B('الملف شيء واحد، فالفعل يأخذ s: contains.', 'The file is one thing, so the verb takes an s: contains.')),
    O(B('رتّب من الأقل إلى الأكثر:', 'Order these from the least to the most:'), ['never', 'rarely', 'sometimes', 'usually', 'always'], B('never صفر، ثم نادراً، ثم أحياناً، ثم عادةً، ثم دائماً.', 'never is zero times and always is every time. The others are between them.'))
  ]
};
