const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('احكِ ما حدث: was doing و had done', 'Tell what happened: was doing and had done'),
  goal: B('تحكي قصة خطأ بترتيب واضح: ما كان يجري، وما حدث فجأة، وما كان قد تغيّر قبل ذلك، ثم السبب الحقيقي.', 'Tell the story of a bug in a clear order: what was going on, what happened suddenly, what had changed before it, and then the real cause.'),
  learn: [
    L(B('ما كان يجري: was + ing', 'What was going on: was + ing'),
      B('**was / were + ing**: شيء كان مستمراً في لحظة من الماضي:\n- I **was importing** a file **when** the app **crashed**.\n- **While** the backup **was running**, the site was slow.\n\nالطويل (was importing) هو الخلفية، والقصير (crashed) هو الحدث.\n\n- **when** + الحدث القصير\n- **while** + الشيء المستمر', '**was / were + ing**: something was in progress at a moment in the past:\n- I **was importing** a file **when** the app **crashed**.\n- **While** the backup **was running**, the site was slow.\n\nThe long action (was importing) is the background, and the short one (crashed) is the event.\n\n- **when** + the short event\n- **while** + the long action'),
      'I was typing a message when the screen went black.\nWhat were you doing when it happened?',
      B('أفعال الحالة بلا ing هنا أيضاً: I **knew** the password، وليس I was knowing.', 'State verbs have no ing here either: I **knew** the password, not "I was knowing".')),
    L(B('ما حدث قبل ذلك: had + الثالث', 'What happened before: had + the third form'),
      B('عندما تحكي في الماضي وتعود **خطوة إلى الخلف**:\n- The app crashed on Monday. I **had updated** it on Sunday.\n- When I opened the file, somebody **had** already **changed** it.\n\nالترتيب الحقيقي: التحديث أولاً، ثم العطل. و had تخبر القارئ بذلك.\n\nhad للجميع: I had، she had، they had.', 'You are telling a story in the past, and you go **one step back**:\n- The app crashed on Monday. I **had updated** it on Sunday.\n- When I opened the file, somebody **had** already **changed** it.\n\nThe real order: the update first, and then the crash. had tells the reader about it.\n\nhad is the same for everybody: I had, she had, they had.'),
      'The import failed because the client had renamed a column.',
      B('إذا حكيت بالترتيب فلا تحتاج إلى had: I updated the app on Sunday. It crashed on Monday.', 'If you tell the story in order, you do not need had: I updated the app on Sunday. It crashed on Monday.')),
    L(B('القصة كلها في ثلاثة أزمنة', 'The full story in three tenses'),
      B('1. **الخلفية**: I **was importing** 3,000 orders\n2. **الحدث**: **when** the app **froze**.\n3. **ما قبله**: I **had changed** the date format an hour before.\n4. **الآن**: The import **works** again with the old format.\n\nكلمات للترتيب: suddenly، a few minutes later، an hour before، at that moment.', '1. **the background**: I **was importing** 3,000 orders\n2. **the event**: **when** the app **froze**.\n3. **before it**: I **had changed** the date format an hour before.\n4. **now**: The import **works** again with the old format.\n\nWords for the order: suddenly, a few minutes later, an hour before, at that moment.'),
      'I was testing the form when it suddenly stopped. A few minutes later it worked again.',
      B('ago من الآن: an hour **ago**. و before من لحظة في القصة: an hour **before**.', 'ago counts from now: an hour **ago**. before counts from a moment in the story: an hour **before**.')),
    L(B('العَرَض والسبب الحقيقي', 'The symptom and the root cause'),
      B('- **symptom** (العَرَض): ما تراه: The page is slow.\n- **cause** (السبب): لماذا: The query reads the full table.\n- **root cause** (السبب الأصلي): لماذا حقاً: Nobody **had added** an index.\n\nاسأل why? مرة بعد مرة حتى تصل إلى شيء تستطيع إصلاحه:\n- Why did it fail? The disk was full.\n- Why was it full? The old logs **were never deleted**.', '- **symptom**: what you see: The page is slow.\n- **cause**: why: The query reads the full table.\n- **root cause**: the real reason behind it: Nobody **had added** an index.\n\nAsk why? again and again, until you find something that you can fix:\n- Why did it fail? The disk was full.\n- Why was it full? The old logs **were never deleted**.'),
      'The root cause was a missing index. To prevent this, we now check every new query.',
      B('إعادة التشغيل تزيل العَرَض، ولا تصلح السبب. سيعود الخطأ.', 'A restart removes the symptom, but does not fix the cause. The bug will come back.')),
    L(B('جملة كاملة، لا نصف جملة ولا جملتان ملتصقتان', 'One full sentence: not half, and not two stuck together'),
      B('**نصف جملة**:\n- ✗ When I clicked Save.\n- ✓ When I clicked Save, **the page froze**.\n\n**جملتان ملتصقتان بفاصلة**:\n- ✗ The page froze**,** I closed it.\n- ✓ The page froze**.** I closed it.\n- ✓ The page froze**, so** I closed it.', '**half a sentence**:\n- ✗ When I clicked Save.\n- ✓ When I clicked Save, **the page froze**.\n\n**two sentences with only a comma**:\n- ✗ The page froze**,** I closed it.\n- ✓ The page froze**.** I closed it.\n- ✓ The page froze**, so** I closed it.'),
      'Because the disk was full, the backup failed.',
      B('جملة تبدأ بـ Because أو When أو If تحتاج دائماً إلى نصف ثانٍ.', 'A sentence that starts with Because, When or If always needs a second half.'))
  ],
  practice: [
    P('أكمل: I ___ (write) an email when the internet ___ (stop). / While we ___ (test), the server ___ (crash).', 'Complete: I ___ (write) an email when the internet ___ (stop). / While we ___ (test), the server ___ (crash).',
      'was writing, stopped / were testing, crashed', 'was writing, stopped / were testing, crashed'),
    P('أيّهما حدث أولاً؟ "When I arrived, the meeting had started." / "When I arrived, the meeting started."', 'Which happened first? "When I arrived, the meeting had started." / "When I arrived, the meeting started."',
      'في الأولى بدأ الاجتماع قبل وصولي. وفي الثانية وصلت، ثم بدأ.', 'In the first one, the meeting started before I came. In the second one, I came and then it started.'),
    P('احكِ قصة خطأ في 4 جمل: كنت تفعل شيئاً، فحدث شيء فجأة، وكان شيء قد تغيّر قبله، وما الحال الآن.', 'Tell the story of a bug in 4 sentences: you were doing something, something happened suddenly, something had changed before, and how it is now.',
      'مثل: I was printing an invoice when the app suddenly closed. I had installed an update that morning. I restarted the computer. It prints again now.', 'Like: I was printing an invoice when the app suddenly closed. I had installed an update that morning. I restarted the computer. It prints again now.'),
    P('عَرَض أم سبب؟ The site is down. / A key has expired. / Users see a white page. / Somebody deleted the config file.', 'Symptom or cause? The site is down. / A key has expired. / Users see a white page. / Somebody deleted the config file.',
      'symptom / cause / symptom / cause', 'symptom / cause / symptom / cause'),
    P('أصلح: "When the test failed." / "The app closed, I lost my work." / "Because I had no backup."', 'Correct these: "When the test failed." / "The app closed, I lost my work." / "Because I had no backup."',
      'مثل: When the test failed, I read the log. / The app closed, and I lost my work. / I lost my work because I had no backup.', 'Like: When the test failed, I read the log. / The app closed, and I lost my work. / I lost my work because I had no backup.'),
    P('خذ مشكلة حقيقية واسأل why? ثلاث مرات على الأقل. اكتب السؤال والجواب كل مرة.', 'Take a real problem and ask why? three times or more. Write every question with its answer.',
      'مثل: Why was I late? I woke up late. Why? My phone was off. Why? I had not charged it.', 'Like: Why was I late? I woke up late. Why? My phone was off. Why? I had not charged it.')
  ],
  code: [
    { u: B('قصة الخطأ', 'The story of a bug'), p: 'I was ___ing ___ when ___ suddenly ___.\nI had ___ an hour before.\nNow ___.' },
    { u: B('السبب والمنع', 'The cause and how to prevent it'), p: 'The root cause was ___.\n___ had ___.\nTo prevent this, we ___.' }
  ],
  words: [
    W('while', 'بينما', 'during the time that something is going on', 'While I was typing, the screen froze.'),
    W('suddenly', 'فجأة', 'quickly, when nobody expected it', 'The app suddenly closed.'),
    W('root cause', 'السبب الأصلي', 'the real reason behind a problem', 'We found the root cause.'),
    W('symptom', 'عَرَض، علامة على المشكلة', 'a sign of a problem', 'The slow page is only a symptom.'),
    W('investigate', 'يبحث في السبب', 'to look for the reason of a problem', "We're investigating the error."),
    W('stack trace', 'سلسلة الاستدعاءات عند الخطأ', 'the list of functions that ran before an error', 'The stack trace shows line 42.'),
    W('timeout', 'انتهاء مهلة الانتظار', 'when something takes too long and stops', 'The request ended with a timeout.'),
    W('corrupted', 'تالف', 'damaged, so it cannot be read', 'The file is corrupted.')
  ],
  drills: [
    FIX('I was import a file when the app crashed.', ['I was importing a file when the app crashed.'], [B('بعد was شيء كان مستمراً: ما شكل الفعل؟', 'After was, the action was in progress: which form?')]),
    FIX('The page froze, I closed it.', ['The page froze. I closed it.', 'The page froze, so I closed it.', 'The page froze, and I closed it.'], [B('جملتان كاملتان لا تكفي بينهما فاصلة.', 'A comma alone cannot join two full sentences.')], { strict: 1 }),
    WRITE('أكمل القصة: The import failed. السبب أن العميل كان قد غيّر اسم العمود. ابدأ بـ The client had واستخدم renamed the column.', 'The import failed. Give the reason, which came earlier: a new name for the column. Start with The client had, and use renamed the column.', ['The client had renamed the column.', 'The client had already renamed the column.'],
      [B('had ثم التصريف الثالث renamed.', 'had, and then the third form renamed.')]),
    SAY('While the backup was running, the site was slow.'),
    FREE('احكِ قصة خطأ في 3 جمل أو أكثر: جملة فيها was أو were مع ing ثم when، وجملة فيها had مع التصريف الثالث، وجملة بـ The root cause was.', 'Tell the story of a bug in 3 sentences or more: one with was or were, ing and when, one with had and a third form, and one with The root cause was.',
      'I was importing 3,000 orders when the app froze. I had changed the date format an hour before. The root cause was a wrong date.',
      [SENT(3), RU('\\b(was|were) \\w+ing\\b[^.!?]*\\bwhen\\b', '`was …ing … when`', '`was …ing … when`'), RU("\\b(had|i'd|we'd) (\\w+ly |just |already |not )?(\\w+ed|made|sent|built|found|left|lost|got|put|set|cut|done|gone|written|broken|taken|chosen|given|run|begun|forgotten)\\b", '`had` مع التصريف الثالث', '`had` with a third form'), RU('\\bthe root cause was\\b', '`The root cause was`', '`The root cause was`')],
      ['I imported 3,000 orders when the app froze. I had changed the date format. The root cause was a wrong date.', 'I was importing 3,000 orders when the app froze. I have changed the date format. The root cause was a wrong date.'],
      [B('القالبان في قسم الكود يكفيان للقصة كلها.', 'The two patterns in the code section are enough for the full story.')])
  ],
  read: [
    R('Cambridge Grammar — Past continuous', 'https://dictionary.cambridge.org/grammar/british-grammar/past-continuous', 'اقرأ أول قسمين، وابحث عن أمثلة when و while.', 'Read the first two parts, and look for the examples with when and while.'),
    R('Perfect English Grammar — Past perfect', 'https://www.perfect-english-grammar.com/past-perfect.html', 'اقرأ متى نستخدمه، ثم مثالين فقط.', 'Read when we use it, and then only two examples.'),
    R('Google SRE — Effective troubleshooting', 'https://sre.google/sre-book/effective-troubleshooting/', 'نص متقدم. اعمل skim، وابحث عن What, where, and why.', 'An advanced text. Skim it, and look for What, where, and why.')
  ],
  challenge: B('اقرأ خبراً عن عطل مشهور في خدمة تستخدمها. اكتب في ثلاث جمل: العَرَض، والسبب الأصلي، وما الذي سيمنع تكراره.', 'Read about a famous problem in a service that you use. Write three sentences: the symptom, the root cause, and what will stop it from happening again.'),
  quiz: [
    Q(B('I ___ a photo when the phone died.', 'I ___ a photo when the phone died.'), ['was taking', 'took off', 'am taking', 'have taken'], B('التصوير كان مستمراً عندما انطفأ الهاتف: was taking.', 'Taking the photo was in progress when the phone died.')),
    Q(B('The file was empty because somebody ___ it.', 'The file was empty because somebody ___ it.'), ['had deleted', 'has delete', 'was deleted', 'deletes'], B('الحذف حدث قبل لحظة فتح الملف: had deleted.', 'It was deleted before the moment in the story: had deleted.')),
    Q(B('___ the update was running, nobody could log in.', '___ the update was running, nobody could log in.'), ['While', 'Suddenly', 'Ago', 'Until now'], B('while مع الشيء المستمر، أي طوال مدة التحديث.', 'while goes with the long action: during the full update.')),
    Q(B('أيّ جملة تصف السبب الأصلي؟', 'Which sentence gives the root cause?'), ['No check stopped files over 5 MB.', 'Users saw a white page.', 'The upload was slow on Monday morning.', 'The page did not open.'], B('الباقي أعراض يراها المستخدم. وهذه تقول ما الذي يجب إصلاحه.', 'The others are symptoms. This one says what we need to fix.')),
    Q(B('أيّ جملة كاملة وصحيحة؟', 'Which sentence is full and correct?'), ['When I logged in, the menu was empty.', 'When I logged in.', 'I logged in, the menu was empty, I closed it.', 'Because the menu empty.'], B('نصفان بينهما فاصلة، وفي كل نصف فاعل وفعل.', 'It has two halves with a comma, and each half has a subject and a verb.')),
    Q(B('It crashed at noon. I had installed the update an hour ___.', 'It crashed at noon. I had installed the update an hour ___.'), ['before', 'ago', 'since', 'later on'], B('نحسب من لحظة في القصة (الظهر)، لا من الآن: before.', 'We count from a moment in the story, noon, and not from now: before.')),
    T(B('أكمل بكلمة واحدة: They ___ working when the lights went out.', 'Complete with one word: They ___ working when the lights went out.'), ['were'], B('مع الضمير they نستخدم were، وبعدها الفعل بـ ing.', 'With they we use were, and then the verb with ing.')),
    T(B('أكمل بالتصريف الثالث: Somebody had ___ (break) the link.', 'Complete with the third form: Somebody had ___ (break) the link.'), ['broken'], B('بعد had يأتي التصريف الثالث: break ثم broke ثم broken.', 'After had we use the third form: break, broke, broken.')),
    O(B('رتّب ما حدث فعلاً: The app crashed. I had changed the settings after I had made a backup.', 'Put the real events in order: The app crashed. I had changed the settings after I had made a backup.'), ['I made a backup.', 'I changed the settings.', 'The app crashed.'], B('had تعود إلى الخلف: النسخة أولاً، ثم التغيير، ثم العطل.', 'had takes us back: the backup, the change, and then the crash.'))
  ]
};
