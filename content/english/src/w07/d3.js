const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('منذ متى؟ for و since', 'How long? for and since'),
  goal: B('تقول منذ متى يستمر شيء بدأ في الماضي: I\'ve been working on it for two hours، من دون ترجمة حرفية من العربية.', "Say how long something has been going on: I've been working on it for two hours, without translating word by word."),
  learn: [
    L(B('بدأ في الماضي وما زال مستمراً', 'It started in the past and it is still going on'),
      B('**have / has + been + ing**\n\nI**\'ve been working** on this bug **for** two hours.\n= بدأت قبل ساعتين، وما زلت أعمل.\n\n- She**\'s been waiting** since nine.\n- It **hasn\'t been working** since the update.\n- **How long have** you **been learning** English?', '**have / has + been + ing**\n\nI**\'ve been working** on this bug **for** two hours.\n= I started two hours ago, and I am still working on it.\n\n- She**\'s been waiting** since nine.\n- It **hasn\'t been working** since the update.\n- **How long have** you **been learning** English?'),
      "The job has been running for ten minutes.\nIt's been raining since the morning.",
      B('العربية تقول «أعمل هنا منذ سنتين» بالمضارع. في الإنجليزية "I work here since two years" خطأ.', 'Arabic uses the present here ("I work here since two years"). In English that is wrong.')),
    L(B('for مدة، و since بداية', 'for a length, since a start'),
      B('- **for** + كم المدة: for **two hours**، for **three days**، for **a long time**\n- **since** + متى بدأ: since **9 a.m.**، since **Monday**، since **2024**، since **the last update**\n\nاختبار سريع: هل تستطيع أن تضع الإجابة في سؤال «كم؟» فهي for. وإذا كانت جواب «منذ أي لحظة؟» فهي since.', '- **for** + how long: for **two hours**, for **three days**, for **a long time**\n- **since** + when it started: since **9 a.m.**, since **Monday**, since **2024**, since **the last update**\n\nA quick test: if it answers "how much time?", use for. If it answers "from which moment?", use since.'),
      'for two days   = since Sunday (today is Tuesday)\nfor an hour    = since three (it is four now)',
      B('"since two hours" و "from two hours" خطأ. المدة مع for دائماً.', '"since two hours" and "from two hours" are wrong. A length of time always goes with for.')),
    L(B('أفعال لا تأخذ ing هنا أيضاً', 'Verbs with no ing, here too'),
      B('أفعال الحالة تبقى بلا ing، فنقول **have + التصريف الثالث**:\n- I**\'ve known** Omar for ten years. (وليس I\'ve been knowing)\n- We**\'ve had** this server since 2023.\n- It**\'s been** slow since Monday.\n- I**\'ve wanted** to learn this for a long time.', 'State verbs still have no ing, so we use **have + the third form**:\n- I**\'ve known** Omar for ten years. (not "I\'ve been knowing")\n- We**\'ve had** this server since 2023.\n- It**\'s been** slow since Monday.\n- I**\'ve wanted** to learn this for a long time.'),
      "The site has been down for 20 minutes.\nHow long have you had this problem?",
      B('مع work و live يصح الشكلان: I\'ve worked here for a year = I\'ve been working here for a year.', "With work and live both are correct: I've worked here for a year = I've been working here for a year.")),
    L(B('انتهى أم مستمر؟', 'Finished, or still going?'),
      B('- I**\'ve written** the report. انتهى، والتقرير جاهز\n- I**\'ve been writing** the report. كنت أكتبه في الفترة الأخيرة، وربما لم ينته\n\nمع **عدد** نستخدم الأول: I\'ve written **three** pages.\nومع **مدة** نستخدم الثاني: I\'ve been writing **for an hour**.', '- I**\'ve written** the report. It is finished and ready\n- I**\'ve been writing** the report. This is what I was doing; maybe it is not finished\n\nWith a **number**, use the first: I\'ve written **three** pages.\nWith a **length of time**, use the second: I\'ve been writing **for an hour**.'),
      "I've fixed two bugs.\nI've been fixing bugs all day.",
      B('إذا قال زميلك I\'ve been testing it، فلا تفهم أن الاختبار انتهى. اسأل: Have you finished?', "When a colleague says I've been testing it, do not think that the test is finished. Ask: Have you finished?")),
    L(B('اطلب المساعدة: منذ متى تحاول؟', 'Ask for help: how long have you tried?'),
      B('رسالة طلب مساعدة واضحة:\n1. **I\'ve been trying to** ___ **for** ___.\n2. **So far I\'ve** ___ **and** ___. (ما جربته)\n3. **It still doesn\'t** ___.\n4. **Do you have time to** ___?\n\nكلمة **still** تعني «ما زال»، ومكانها قبل الفعل: It still fails.', 'A clear message that asks for help:\n1. **I\'ve been trying to** ___ **for** ___.\n2. **So far I\'ve** ___ **and** ___. (what you tried)\n3. **It still doesn\'t** ___.\n4. **Do you have time to** ___?\n\n**still** says that nothing changed. It comes before the verb: It still fails.'),
      "I've been trying to connect to the database for an hour.\nSo far I've checked the password and restarted the app.\nIt still doesn't connect. Do you have time to look at it with me?",
      B('"Help, it doesn\'t work" تحتاج إلى 5 أسئلة قبل أن يساعدك أحد. هذه الأسطر الأربعة تجيب عنها.', '"Help, it doesn\'t work" needs 5 questions before anybody can help. These four lines answer them.'))
  ],
  practice: [
    P('for أم since؟ ___ ten minutes / ___ this morning / ___ 2022 / ___ a week / ___ we moved to the new server / ___ a long time', 'for or since? ___ ten minutes / ___ this morning / ___ 2022 / ___ a week / ___ we moved to the new server / ___ a long time',
      'for / since / since / for / since / for', 'for / since / since / for / since / for'),
    P('اكتب 6 جمل حقيقية عن نفسك بـ I\'ve been …ing: 3 بـ for و3 بـ since.', "Write 6 true sentences about yourself with I've been …ing: 3 with for and 3 with since.",
      "مثل: I've been learning English for three months. و I've been using this laptop since 2023.", "Like: I've been learning English for three months. I've been using this laptop since 2023."),
    P('صحّح: I am working here since two years. / She is waiting from an hour. / I have been knowing him for a year. / How long do you learn Python?', 'Correct: I am working here since two years. / She is waiting from an hour. / I have been knowing him for a year. / How long do you learn Python?',
      "I've been working here for two years. / She has been waiting for an hour. / I've known him for a year. / How long have you been learning Python?", "I've been working here for two years. / She has been waiting for an hour. / I've known him for a year. / How long have you been learning Python?"),
    P('حوّل كل جملة من for إلى since أو العكس. الآن الساعة 4 مساءً يوم الثلاثاء: for two hours / since Sunday / for 30 minutes / since 1 p.m.', 'Change for to since, or since to for. It is 4 p.m. on Tuesday now: for two hours / since Sunday / for 30 minutes / since 1 p.m.',
      'since 2 p.m. / for two days / since 3:30 / for three hours', 'since 2 p.m. / for two days / since 3:30 / for three hours'),
    P('انتهى أم ربما لم ينته؟ I\'ve cleaned the data. / I\'ve been cleaning the data. / I\'ve been reading your code. / I\'ve read your code.', "Finished, or maybe not finished? I've cleaned the data. / I've been cleaning the data. / I've been reading your code. / I've read your code.",
      'انتهى / ربما لم ينته / ربما لم ينته / انتهى', 'finished / maybe not / maybe not / finished'),
    P('اكتب رسالة طلب مساعدة عن مشكلة حقيقية واجهتها، بالأسطر الأربعة. ثم قلها بصوتك.', 'Write a message that asks for help with a real problem that you had, using the four lines. Then say it aloud.',
      'في الرسالة: مدة المحاولة، وشيئان جربتهما، وما زال لا يعمل، وسؤال واضح في آخرها.', 'The message has: how long you tried, two things that you did, what still does not work, and a clear question at the end.')
  ],
  code: [
    { u: B('اطلب المساعدة', 'Ask for help'), p: "I've been trying to ___ for ___.\nSo far I've ___ and ___.\nIt still doesn't ___.\nDo you have time to ___?" },
    { u: B('منذ متى؟', 'How long?'), p: "How long have you been ___ing?\nI've been ___ing for ___ / since ___." }
  ],
  words: [
    W('since', 'منذ (لحظة البداية)', 'from a moment in the past until now', "It's been slow since Monday."),
    W('how long', 'كم المدة', 'a question about an amount of time', 'How long have you been waiting?'),
    W('still', 'ما زال', 'the same as before; nothing changed', "It still doesn't work."),
    W('ongoing', 'مستمر لم ينته', 'not finished yet', 'The work is ongoing.'),
    W('container', 'حاوية تشغّل تطبيقاً مع كل ما يحتاج', 'a package that runs an app with everything it needs', 'The container has been running for a week.'),
    W('port', 'رقم منفذ الاتصال', 'a number that a program uses for connections', 'The app has been using port 3000.'),
    W('localhost', 'جهازك أنت كعنوان', 'the address of your own computer', 'Open localhost in your browser.'),
    W('cron job', 'مهمة تعمل في وقت محدد', 'a task that runs at fixed times', 'The cron job has been failing since Friday.')
  ],
  drills: [
    FIX("I've been waiting since two hours.", ["I've been waiting for two hours.", 'I have been waiting for two hours.'], [B('two hours مدة أم لحظة بداية؟', 'Is two hours a length of time or a start?')]),
    FIX('I am working here since 2023.', ["I have been working here since 2023.", "I've been working here since 2023.", 'I have worked here since 2023.', "I've worked here since 2023."], [B('بدأ في الماضي ومستمر: have been … ing.', 'It started in the past and goes on: have been … ing.')]),
    WRITE('اسأل زميلك: منذ متى وهو ينتظر؟ ابدأ بـ How long واستخدم wait.', 'A colleague is waiting. Ask about the time from the start until now. Begin with How long, and use wait.', ['How long have you been waiting?'],
      [B('have قبل you، ثم been، ثم ing.', 'have before you, then been, then ing.')], { spot: [SP('how long (are|do|did) you', 'بدأ في الماضي ومستمر: have you been …', 'It started in the past and goes on: have you been …')] }),
    SAY("The server has been down for twenty minutes.", { accept: ['The server has been down for twenty minutes.', 'The server has been down for 20 minutes.'] }),
    FREE("اكتب رسالة طلب مساعدة في 4 جمل على الأقل: I've been trying to مع for أو since، ثم So far I've وما جربته، ثم جملة فيها still، ثم سؤال في آخرها.", "Write a message that asks for help in 4 or more sentences: I've been trying to with for or since, So far I've and what you did, a sentence with still, and a question at the end.",
      "I've been trying to run the project for an hour.\nSo far I've installed the dependencies and restarted my computer.\nThe page is still empty.\nDo you have time to look at it with me?",
      [SENT(4), RU("\\b(i've|i have) been trying to \\w+[^.]*\\b(for|since)\\b", "`I've been trying to` ثم `for` أو `since`", "`I've been trying to` and then `for` or `since`"), RU("\\bso far,? (i've|i have) (\\w+ed|run|read|written|found|sent|made|put|set|built|done)\\b", "`So far I've` ثم التصريف الثالث", "`So far I've` and then the third form"), RU('\\bstill\\b', 'فيها `still`', 'It has `still`'), RU('\\?\\s*$', 'آخر جملة سؤال', 'The last sentence is a question'), RU('\\bsince (an?|two|three|four|five|ten|\\d+) (hours?|minutes?|days?|weeks?)\\b', 'المدة مع `for` لا `since`', 'A length of time goes with `for`, not `since`', { not: 1 })],
      ["I've been trying to run it since two hours. So far I've restarted it. It still fails. Can you help?", "I am trying to run the project for an hour. So far I've restarted it. It still fails. Can you help me?", "I've been trying to run the project for an hour. It still fails. Please help me. Thank you."],
      [B('القالب الأول في قسم الكود هو الأسطر الأربعة.', 'The first pattern in the code section has the four lines.')])
  ],
  read: [
    R('Cambridge Grammar — For or since', 'https://dictionary.cambridge.org/grammar/british-grammar/for-or-since', 'صفحة قصيرة. اقرأها كلها.', 'A short page. Read all of it.'),
    R('Perfect English Grammar — Present perfect continuous', 'https://www.perfect-english-grammar.com/present-perfect-continuous.html', 'اقرأ الاستخدام الأول، وحل تمريناً.', 'Read the first use and do an exercise.'),
    R('Cambridge Grammar — Simple or continuous', 'https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-or-present-perfect-continuous', 'اقرأ المقارنة بين ما انتهى وما استمر.', 'Read how finished and continuing actions are compared.')
  ],
  challenge: B('عرّف نفسك في دقيقة كأنك في مقابلة: How long have you been learning / working / using …؟ 5 جمل، كلها صحيحة عنك، ومن دون ورقة.', 'Introduce yourself in one minute, as in an interview: How long have you been learning / working / using …? Say 5 sentences that are all true, without paper.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ["I've been learning Python for a year.", "I've been learning Python since a year.", "I'm learning Python for a year now.", 'I learn Python from a year.'], B('سنة كاملة مدة ما زالت مستمرة: have been …ing مع for.', 'It is a length of time that is still going on: have been …ing with for.')),
    Q(B('The site has been slow ___ the last update.', 'The site has been slow ___ the last update.'), ['since', 'for', 'from', 'ago'], B('the last update لحظة بدأ عندها البطء، فنستخدم since.', 'The last update is the moment when it started, so we use since.')),
    Q(B("I've been reading the report. هل انتهى؟", "I've been reading the report. Is it finished?"), [B('ربما لا، فالجملة لا تقول ذلك', 'maybe not; the sentence does not say'), B('نعم، انتهى بالتأكيد وهو مغلق', 'yes, it is certainly finished'), B('لا، لم يبدأ بعد', 'no, it has not started'), B('سيبدأ غداً', 'it will start tomorrow')], B('هذا الشكل عن العمل نفسه لا عن نهايته. للنهاية: I\'ve read it.', "This form is about the activity, not the end. For the end, say: I've read it.")),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ["I've known her since 2020.", "I've been knowing her since 2020.", 'I know her since 2020.', "I'm knowing her since 2020."], B('الفعل know من أفعال الحالة بلا ing، فنقول I\'ve known.', "know is a state verb with no ing, so we say I've known.")),
    Q(B('أيّ جملة فيها عدد، فلا تحتاج إلى been؟', 'Which sentence is about a number of finished things?'), ["I've tested four pages.", "I've been testing for four hours.", "I've been testing since four.", "I've been testing all day."], B('أربع صفحات انتهى اختبارها: عدد، فنستخدم التصريف الثالث.', 'Four pages are finished. With a number of things we use the third form.')),
    Q(B('الساعة الآن 5، والمهمة بدأت الساعة 3. أيّ جملة صحيحة؟', 'It is 5 now, and the job started at 3. Which sentence is correct?'), ['It has been running for two hours.', 'It has been running since two hours.', 'It is running for three.', 'It has been running for 3 p.m.'], B('من الثالثة إلى الخامسة ساعتان، والمدة تأتي مع for.', 'From 3 to 5 is two hours, and a length of time goes with for.')),
    T(B('أكمل بكلمة واحدة: She has ___ working here since May.', 'Complete with one word: She has ___ working here since May.'), ['been'], B('الشكل كامل: has been working، ولا يصح has working.', 'The full form is has been working. "has working" is wrong.')),
    T(B('أكمل بكلمة واحدة: We have had this server ___ three years.', 'Complete with one word: We have had this server ___ three years.'), ['for'], B('العبارة three years مدة، والمدة تأتي مع for دائماً.', 'three years is a length of time, so it always goes with for.')),
    O(B('رتّب رسالة طلب المساعدة:', 'Put the message in order:'), ["I've been trying to open the file for an hour.", "So far I've checked the name and the path.", "It still doesn't open.", 'Do you have time to help me?'], B('منذ متى تحاول، ثم ما جربته، ثم الحال، ثم السؤال.', 'How long you tried, what you did, the state now, and the question.'))
  ]
};
