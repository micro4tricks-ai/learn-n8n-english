const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('I\'ve fixed أم I fixed؟', "I've fixed or I fixed?"),
  goal: B('تختار الزمن الصحيح بسؤال واحد: هل ذكرتُ متى؟ وتكتب خبراً عن عطل يبدأ بالحال الآن ثم القصة.', 'Choose the right tense with one question: did I say when? Write news about a problem that starts with the state now and then tells the story.'),
  learn: [
    L(B('السؤال الذي يحسم', 'The one question to ask'),
      B('**هل في الجملة وقت انتهى؟**\n- نعم → الماضي البسيط: I fixed it **yesterday**. / **When** did you fix it?\n- لا → have + التصريف الثالث: I\'ve fixed it.\n\nوالمحادثة تنتقل من الثاني إلى الأول:\nA: Have you sent it?\nB: Yes, I have. I sent it at nine.', '**Is there a finished time in the sentence?**\n- yes → past simple: I fixed it **yesterday**. / **When** did you fix it?\n- no → have + the third form: I\'ve fixed it.\n\nA conversation often goes from the second to the first:\nA: Have you sent it?\nB: Yes, I have. I sent it at nine.'),
      "I've changed the password. I changed it this morning at 8:00.\n✗ I have changed it yesterday.",
      B('"I have fixed it yesterday" من أكثر الأخطاء شيوعاً. إذا كتبت yesterday فاحذف have.', '"I have fixed it yesterday" is a very common mistake. If you write yesterday, remove have.')),
    L(B('وقت انتهى ووقت مفتوح', 'Finished time and open time'),
      B('**انتهى** → الماضي البسيط:\nyesterday، last week، two days ago، in 2025، at 9 a.m.، on Monday\n\n**مفتوح إلى الآن** → have + الثالث:\n**so far**، **recently** / **lately**، **this week**، **today**، **since** Monday، **in the last** two days', '**Finished** → past simple:\nyesterday, last week, two days ago, in 2025, at 9 a.m., on Monday\n\n**Open until now** → have + the third form:\n**so far**, **recently** / **lately**, **this week**, **today**, **since** Monday, **in the last** two days'),
      "We had two crashes last week.\nWe've had two crashes this week. (the week is not over)",
      B('last week انتهى، و in the last week يعني السبعة أيام حتى الآن. كلمة in تغيّر الزمن.', 'last week is finished. in the last week means the seven days until now. The little word in changes the tense.')),
    L(B('ever و never: هل حدث في حياتك؟', 'ever and never: in your life'),
      B('للتجارب، من دون ذكر متى:\n- **Have you ever used** Docker?\n- Yes, I **have**. / No, I **haven\'t**.\n- I**\'ve never** used it, but I\'d like to learn.\n- **It\'s the first time** I\'ve used it.\n\nثم إذا سُئلت عن التفاصيل فالماضي البسيط: I used it in my last job.', 'For experience, without saying when:\n- **Have you ever used** Docker?\n- Yes, I **have**. / No, I **haven\'t**.\n- I**\'ve never** used it, but I\'d like to learn.\n- **It\'s the first time** I\'ve used it.\n\nFor the details, go to the past simple: I used it in my last job.'),
      "Have you ever worked with an API?\nYes, I have. I built a small weather app last year.",
      B('never منفية بنفسها: "I haven\'t never used it" خطأ.', 'never is already negative: "I haven\'t never used it" is wrong.')),
    L(B('خبر عن عطل: الحال ثم القصة', 'News about a problem: the state, then the story'),
      B('1. **الحال الآن** (have): We **have restored** the service. / We **have found** the cause.\n2. **القصة** (ماضٍ مع أوقات): **At** 14:05 the database **ran** out of memory.\n3. **الأثر** (ماضٍ): 40 orders **failed** between 14:05 and 14:20.\n4. **القادم** (will): We **will** send a full report tomorrow.', '1. **the state now** (have): We **have restored** the service. / We **have found** the cause.\n2. **the story** (past, with times): **At** 14:05 the database **ran** out of memory.\n3. **the effect** (past): 40 orders **failed** between 14:05 and 14:20.\n4. **what is next** (will): We **will** send a full report tomorrow.'),
      'We have fixed the problem with payments.\nAt 14:05 the database ran out of memory, and 40 payments failed.\nWe will send a full report tomorrow.',
      B('الناس يقرؤون أول سطر فقط. لا تبدأ بالقصة وتترك «انتهت المشكلة» إلى الآخر.', 'People read only the first line. Do not start with the story and leave "it is fixed" for the end.')),
    L(B('أسئلة وأجوبة قصيرة', 'Short questions and answers'),
      B('أجب بالفعل المساعد نفسه الذي في السؤال:\n- **Have** you finished? Yes, I **have**. / No, I **haven\'t**.\n- **Did** it work? Yes, it **did**. / No, it **didn\'t**.\n- **Is** it ready? Yes, it **is**. / No, it **isn\'t**.\n\nولا تختصر في الجواب المثبت: Yes, I have، وليس Yes, I\'ve.', 'Answer with the same helper verb as the question:\n- **Have** you finished? Yes, I **have**. / No, I **haven\'t**.\n- **Did** it work? Yes, it **did**. / No, it **didn\'t**.\n- **Is** it ready? Yes, it **is**. / No, it **isn\'t**.\n\nDo not use the short form in a positive answer: Yes, I have, not "Yes, I\'ve".'),
      "Have you tested it on a phone?\nNot yet, but I've tested it on a tablet.",
      B('جواب Yes وحده قد يبدو جافاً. أضف كلمتين: Yes, I have، أو معلومة مفيدة.', 'Yes alone can sound cold. Add two words, Yes, I have, or some useful information.'))
  ],
  practice: [
    P('اختر الزمن: I (finish) it an hour ago. / We (finish) three pages so far. / She (join) in 2024. / (you / ever / use) Linux? / The site (be) slow this week.', 'Choose the tense: I (finish) it an hour ago. / We (finish) three pages so far. / She (join) in 2024. / (you / ever / use) Linux? / The site (be) slow this week.',
      'finished / have finished / joined / Have you ever used / has been', 'finished / have finished / joined / Have you ever used / has been'),
    P("اكتب 5 أزواج عن عملك: الجملة الأولى بـ I've من دون وقت، والثانية بالماضي مع وقت.", "Write 5 pairs about your work: the first with I've and no time, the second in the past with a time.",
      "مثل: I've set up the database. I set it up on Sunday.", "Like: I've set up the database. I set it up on Sunday."),
    P('صحّح: I have seen it last week. / Did you ever used Git? / We released it so far. / When have you started?', 'Correct: I have seen it last week. / Did you ever used Git? / We released it so far. / When have you started?',
      "I saw it last week. / Have you ever used Git? / We've released it. (أو: We've released two versions so far.) / When did you start?", "I saw it last week. / Have you ever used Git? / We've released it. (or: We've released two versions so far.) / When did you start?"),
    P('أجب عن 6 أسئلة عن نفسك بجوابين قصيرين وتفصيل: Have you ever used a terminal / built a website / worked in a team / lost a file / fixed a computer / spoken English at work?', 'Answer 6 questions about yourself with a short answer and a detail: Have you ever used a terminal / built a website / worked in a team / lost a file / fixed a computer / spoken English at work?',
      "Yes, I have. I built one last year. أو No, I haven't, but I'd like to.", "Yes, I have. I built one last year. Or: No, I haven't, but I'd like to."),
    P('اكتب خبراً عن عطل من 5 جمل: توقف موقع متجر من 10:00 إلى 10:25 لأن القرص امتلأ، ولم تصل 12 رسالة، وقد حُذفت ملفات قديمة والموقع يعمل الآن.', 'Write news about a problem in 5 sentences: the website of a shop was down from 10:00 to 10:25 because the disk was full, 12 emails did not arrive, somebody deleted old files, and the site works now.',
      'We have fixed the problem, and the website is working again. At 10:00 the disk became full, and the website stopped. It was down for 25 minutes, and 12 emails did not arrive. We have deleted old files. We will send the 12 emails today.', 'We have fixed the problem, and the website is working again. At 10:00 the disk became full, and the website stopped. It was down for 25 minutes, and 12 emails did not arrive. We have deleted old files. We will send the 12 emails today.'),
    P('افتح صفحة أخبار حالة GitHub (في قسم القراءة)، واختر عطلاً واحداً. اكتب 3 أفعال وجدتها مع have و3 بالماضي البسيط.', 'Open the GitHub status history (see the reading section) and choose one incident. Write 3 verbs with have and 3 in the past simple that you find there.',
      'الأخبار أثناء العطل فيها have كثيراً، والملخص الأخير أكثره ماضٍ مع أوقات. إذا لم تجد 3 فافتح عطلاً ثانياً.', 'Updates during the incident often have have, and the final summary is mostly past with times. If you cannot find 3, open a second incident.')
  ],
  code: [
    { u: B('خبر عن عطل', 'News about a problem'), p: 'We have ___ the problem with ___.\nAt ___, the ___ ___ (past).\n___ failed between ___ and ___.\nWe will ___.' },
    { u: B('سؤال عن تجربة', 'Ask about experience'), p: "Have you ever ___?\nYes, I have. I ___ (past) in ___.\nNo, I haven't, but I'd like to." }
  ],
  words: [
    W('so far', 'حتى الآن', 'from the start until now', "We've fixed three bugs so far."),
    W('recently', 'مؤخراً', 'not long ago', 'I have recently changed my job.'),
    W('lately', 'في الفترة الأخيرة', 'in the last days or weeks', 'The site has been slow lately.'),
    W('ever', 'في أي وقت (في السؤال)', 'at any time in your life', 'Have you ever used Linux?'),
    W('incident', 'عطل أو حادث في الخدمة', 'a problem that stops a service', 'The incident started at 14:05.'),
    W('downtime', 'مدة توقف الخدمة', 'the time when a service does not work', 'We had 20 minutes of downtime.'),
    W('monitoring', 'مراقبة الخدمة', 'watching a system to see if it works', 'Our monitoring found the problem first.'),
    W('go back to normal', 'يعود إلى طبيعته', 'to become OK again', 'Everything has gone back to normal.')
  ],
  drills: [
    FIX('I have fixed the bug yesterday.', ['I fixed the bug yesterday.', 'Yesterday I fixed the bug.', "I've fixed the bug.", 'I have fixed the bug.'], [B('وقت انتهى مع have لا يجتمعان. احذف واحداً منهما.', 'have and a finished time do not go together. Remove one of them.')]),
    FIX('When have you sent the invoice?', ['When did you send the invoice?'], [B('السؤال بـ When عن وقت انتهى.', 'A question with When asks about a finished time.')]),
    WRITE('اسأل زميلك عن تجربته في حياته مع Docker. استخدم ever و use.', 'Ask a colleague about experience with Docker at any time in life. Use ever and use.', ['Have you ever used Docker?', 'Have you ever used Docker before?'],
      [B('Have ثم you ثم ever ثم التصريف الثالث.', 'Have, you, ever, and then the third form.')], { spot: [SP('did you ever', 'مفهوم في الكلام الأمريكي، لكن المعتاد للتجارب: Have you ever …', 'You can hear this in American English, but the usual form for experience is Have you ever …')] }),
    SAY("We've had two incidents so far this month."),
    FREE('اكتب خبراً عن عطل انتهى، في 3 جمل على الأقل: أول جملة We have مع fixed أو restored، ثم ما حدث بالماضي مع وقت بـ At، ثم الأثر أو We will.', 'Write news about a problem that is over, in 3 or more sentences: the first sentence has We have with fixed or restored, then what happened in the past with a time after At, and then the effect or We will.',
      'We have restored the payment service.\nAt 14:05 the database ran out of memory, and 40 payments failed.\nWe will send a full report tomorrow.',
      [RU("^[^.]*\\b(we have|we've) (fixed|restored|solved|resolved)\\b", 'أول جملة فيها `We have fixed` أو `We have restored`', 'The first sentence has `We have fixed` or `We have restored`'), SENT(3), RU('\\bat \\d{1,2}([:.]\\d\\d)?( ?[ap]\\.?m\\.?)?', 'وقت بعد `At`، مثل `At 14:05`', 'A time after `At`, like `At 14:05`'), RU('\\b(ran|stopped|failed|crashed|became|went|was|were|lost|broke|did not|didn\'t)\\b', 'القصة بالماضي البسيط: `stopped` أو `failed`', 'The story is in the past simple: `stopped` or `failed`'), RU("\\b(have|has|'ve) \\w+ [^.]*\\b(yesterday|ago|at \\d)", 'لا وقت انتهى في جملة have', 'No finished time in the sentence with have', { not: 1 })],
      ['At 14:05 the database stopped. 40 payments failed. We have fixed it.', 'We have restored the service at 14:30. The database stopped. We will send a report.', 'We have fixed the problem. The database had a problem. We will send a report tomorrow.'],
      [B('القالب الأول في قسم الكود، والحال قبل القصة.', 'Use the first pattern in the code section: the state before the story.')])
  ],
  read: [
    R('Perfect English Grammar — Present perfect or past simple', 'https://www.perfect-english-grammar.com/present-perfect-or-past-simple.html', 'اقرأ المقارنة، وحل تمريناً واحداً على الأقل.', 'Read the comparison and do at least one exercise.'),
    R('Cambridge Grammar — Past simple or present perfect', 'https://dictionary.cambridge.org/grammar/british-grammar/past-simple-or-present-perfect', 'اقرأ الجدول الذي يقارن بين الزمنين.', 'Read the part that compares the two tenses.'),
    R('GitHub Status — Incident history', 'https://www.githubstatus.com/history', 'أخبار أعطال حقيقية. اقرأ عطلاً واحداً من أسفله إلى أعلاه.', 'Real news about incidents. Read one incident from the bottom to the top.')
  ],
  challenge: B('تخيل أن خدمة تستخدمها توقفت الآن. اكتب 3 أخبار قصيرة للمستخدمين: عند بداية العطل، وعند معرفة السبب، وعند انتهائه. لا تعد بوقت لا تعرفه.', 'Imagine that a service of yours stopped now. Write 3 short messages for the users: at the start, when you find the cause, and at the end. Do not promise a time that you do not know.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['I sent it on Monday.', 'I have sent it on Monday.', "I've send it on Monday.", 'I did sent it on Monday.'], B('on Monday وقت انتهى، فنستخدم الماضي البسيط sent.', 'on Monday is a finished time, so we use the past simple, sent.')),
    Q(B('This week we ___ five bugs. والأسبوع لم ينته.', 'This week we ___ five bugs. (The week is not over.)'), ['have fixed', 'fix', 'are fixed', 'had fix'], B('الوقت ما زال مفتوحاً، فنستخدم have مع التصريف الثالث.', 'The time is still open, so we use have and the third form.')),
    Q(B('Have you ever used SQL? أيّ جواب صحيح؟', 'Have you ever used SQL? Which answer is correct?'), ['Yes, I have. I used it at university.', "Yes, I've. I have used it in 2020.", 'Yes, I did ever used it at university.', 'Yes, I use ever.'], B('جواب كامل بـ I have، ثم التفصيل بالماضي مع وقته أو مكانه.', 'The full answer is I have, and the detail is in the past simple.')),
    Q(B('أيّ كلمة لا تأتي مع have fixed؟', 'Which word does not go with have fixed?'), ['yesterday', 'recently', 'already', 'today'], B('yesterday وقت انتهى. أما الباقي فمفتوح أو قريب من الآن.', 'yesterday is a finished time. The other words are open or close to now.')),
    Q(B('أيّ سطر يجب أن يكون الأول في خبر عن عطل انتهى؟', 'The problem is over. Which line comes first in your news?'), ['We have fixed the problem with sign-in.', 'At 09:12 a server ran out of memory.', 'Our servers are in two places.', 'It was a difficult morning for us.'], B('القارئ يريد الحال الآن أولاً: هل انتهت المشكلة؟', 'The reader wants the state now first: is the problem over?')),
    Q(B("We've had no downtime in the last month. ماذا يعني؟", "We've had no downtime in the last month. What does it mean?"), [B('الخدمة لم تتوقف في آخر 30 يوماً', 'the service did not stop in the last 30 days'), B('الخدمة توقفت الشهر الماضي كله', 'the service was down for all of last month'), B('الخدمة ستتوقف شهراً', 'the service will stop for a month'), B('الخدمة تتوقف كل شهر', 'the service stops every month')], B('in the last month مدة مفتوحة تنتهي الآن، و no downtime بلا توقف.', 'in the last month is the time until now, and no downtime means that it never stopped.')),
    T(B('أكمل بكلمة واحدة: Have you ___ been to Jeddah?', 'Complete with one word: Have you ___ been to Jeddah?'), ['ever'], B('للسؤال عن تجربة في أي وقت من الحياة نستخدم ever.', 'To ask about any time in life, we use ever.')),
    T(B('اكتب الفعل بالشكل الصحيح: She (leave) an hour ago.', 'Write the verb in the correct form: She (leave) an hour ago.'), ['left'], B('كلمة ago لوقت انتهى، فنستخدم الماضي البسيط: left.', 'ago is a finished time, so we use the past simple: left.')),
    O(B('رتّب المحادثة:', 'Put the conversation in order:'), ['Have you sent the report?', 'Yes, I have.', 'When did you send it?', 'I sent it at nine.'], B('السؤال العام أولاً، ثم الجواب القصير، ثم متى، ثم الوقت بالماضي.', 'The general question, the short answer, when, and then the time in the past.'))
  ]
};
