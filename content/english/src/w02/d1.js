const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SP } = require('../lib');
module.exports = {
  title: B('ترتيب الجملة وأقسام الكلام', 'Word order and parts of speech'),
  goal: B('تعرف نوع كل كلمة، وترتب أيّ جملة: الفاعل، ثم الفعل، ثم المفعول.', 'Know what kind of word you have, and put any sentence in order: subject, verb, object.'),
  learn: [
    L(B('خمسة أنواع من الكلمات', 'Five kinds of words'),
      B('نوع الكلمة يحدد مكانها في الجملة:\n- **noun** اسم: file, user, Sara\n- **verb** فعل: open, send, is\n- **adjective** صفة تصف اسماً: large, new\n- **adverb** ظرف يصف فعلاً: quickly, slowly\n- **pronoun** ضمير يحل محل اسم: it, she, they', 'The kind of word decides its place in the sentence:\n- a **noun** is a person or thing: file, user, Sara\n- a **verb** says what happens: open, send, is\n- an **adjective** describes a noun: large, new\n- an **adverb** describes a verb: quickly, slowly\n- a **pronoun** takes the place of a noun: it, she, they'),
      'She (pronoun) quickly (adverb) opens (verb) the large (adjective) file (noun).',
      B('الكلمة الواحدة قد يكون لها نوعان: a **test** اسم، و We **test** the app فعل. انظر إلى مكانها لا إلى شكلها.', 'One word can have two kinds: a **test** is a noun, but in We **test** the app it is a verb. Look at its place, not only at the word.')),
    L(B('الترتيب ثابت: فاعل، فعل، مفعول', 'The order is fixed: subject, verb, object'),
      B('العربية تسمح بأن تبدأ بالفعل: «أرسل الخادم التقرير». الإنجليزية لا تسمح:\n1. **subject**: من يفعل؟ The server\n2. **verb**: ماذا يفعل؟ sends\n3. **object**: ماذا؟ the report\n4. المكان ثم الزمان: to the team every day', 'Some languages can start with the verb. In English the order is fixed:\n1. **subject**: who or what? The server\n2. **verb**: does what? sends\n3. **object**: what? the report\n4. place, then time: to the team every day'),
      'The server sends the report to the team every day.',
      B('"Sends the server the report" خطأ. وكذلك "I every day check the logs": الزمان يأتي في الآخر.', '"Sends the server the report" is wrong. So is "I every day check the logs": the time goes to the end.')),
    L(B('لكل جملة فاعل، ولو كان it', 'Every sentence has a subject, even if it is only it'),
      B('في العربية تكفي «يعمل الآن»، فالفاعل مفهوم. في الإنجليزية يجب أن تكتبه: **It** works now.\n\nالفعل من دون فاعل في أول الجملة يعني تعليمة: Open the file.', 'In some languages "works now" is a full sentence. In English you must write the subject: **It** works now.\n\nA verb without a subject at the start is an instruction: Open the file.'),
      'The link is old. It does not work.',
      B('"Is important to save your work" ينقصها فاعل: **It** is important to save your work.', '"Is important to save your work" has no subject: **It** is important to save your work.')),
    L(B('الصفة قبل الاسم، ولا جمع لها', 'The adjective comes before the noun and has no plural'),
      B('العربية تقول «ملف كبير»، والإنجليزية تعكس: a **large** file.\n\nوالصفة لا تتغير مع الجمع: **new** files. لكنها تأتي بعد is و are: The file is **large**.', 'In English the adjective comes before the noun: a **large** file.\n\nIt does not change in the plural: **new** files. After is and are it stands alone: The file is **large**.'),
      'a large file\nnew files\nThe files are new.',
      B('خطآن شائعان: "a file large" و "news files". وكلمة news معناها أخبار.', 'Two common mistakes: "a file large" and "news files". The word news means something else: new information about the world.')),
    L(B('أيّ الكلمات أعلى صوتاً في الجملة؟', 'Which words are loud in a sentence?'),
      B('لا تنطق كل الكلمات بالقوة نفسها:\n- **أعلى وأوضح**: الأسماء والأفعال والصفات والأرقام.\n- **أخف وأسرع**: a, the, to, of, is\n\nجرّب: the **SER**ver **SENDS** the re**PORT**. وأفضل تدريب هو **shadowing**: تسمع جملة وتكررها فوراً بالإيقاع نفسه.', 'Do not say every word with the same force:\n- **louder and clearer**: nouns, verbs, adjectives, numbers.\n- **light and quick**: a, the, to, of, is\n\nTry it: the **SER**ver **SENDS** the re**PORT**. The best practice is **shadowing**: listen to a sentence and repeat it at once with the same rhythm.'),
      'the SER-ver SENDS the re-PORT',
      B('إذا أعطيت the و is قوة كاملة صار كلامك بطيئاً وصعب المتابعة.', 'If you say the and is with full force, your speech becomes slow and hard to follow.'))
  ],
  practice: [
    P('حدّد نوع كل كلمة في: `The new app quickly sends messages.`', 'Name the kind of each word in: `The new app quickly sends messages.`',
      'new صفة، app اسم، quickly ظرف، sends فعل، messages اسم. أما The فأداة، ودرسها بعد غد.', 'new: adjective. app: noun. quickly: adverb. sends: verb. messages: noun. The is an article: you study it on day 3.'),
    P('رتّب: `the report / Sara / every day / checks` و `opens / the user / a file / large`.', 'Put in order: `the report / Sara / every day / checks` and `opens / the user / a file / large`.',
      'Sara checks the report every day. / The user opens a large file.', 'Sara checks the report every day. / The user opens a large file.'),
    P('اكتب 8 جمل عن أشياء حولك بالترتيب: فاعل، فعل، مفعول. ضع خطاً تحت الفاعل وخطين تحت الفعل.', 'Write 8 sentences about things around you: subject, verb, object. Draw one line under the subject and two under the verb.',
      'في كل جملة خط واحد ثم خطان، بهذا الترتيب. إذا جاء الخطان أولاً فالجملة تعليمة أو خطأ.', 'Every sentence has one line and then two lines, in this order. If the two lines come first, it is an instruction or a mistake.'),
    P('اكتب 6 أسماء من جهازك وأمام كل اسم صفة مناسبة: large, new, old, empty, slow, important.', 'Write 6 nouns from your computer with an adjective before each one: large, new, old, empty, slow, important.',
      'مثل: an old photo، empty folders. الصفة دائماً أولاً ومن دون s.', 'Like: an old photo, empty folders. The adjective is always first and never has an s.'),
    P('أصلح الجمل: `Works fine.` / `Is important to test.` / `The page is old. Does not open.`', 'Correct: `Works fine.` / `Is important to test.` / `The page is old. Does not open.`',
      'It works fine. / It is important to test. / The page is old. It does not open.', 'It works fine. / It is important to test. / The page is old. It does not open.'),
    P('اختر جملة من هذا الدرس، واسمعها من زر النطق في قسم الكلمات أو من القاموس، ثم كررها فوراً 5 مرات وسجّل المرة الأخيرة.', 'Choose an example sentence from today\'s words, listen to it, repeat it at once 5 times and record the last time.',
      'في التسجيل تسمع الأسماء والأفعال أعلى من the و is.', 'In the recording the nouns and verbs are louder than the and is.')
  ],
  code: [
    { u: B('جملة كاملة', 'A full sentence'), p: 'The ___ (subject) ___ (verb) the ___ (object) every ___.' },
    { u: B('شيء وصفته', 'A thing and its adjective'), p: 'This is a ___ (adjective) ___ (noun). It is ___.' }
  ],
  words: [
    W('noun', 'اسم: شخص أو شيء أو فكرة', 'a word for a person, a thing or an idea', 'The word file is a noun.'),
    W('verb', 'فعل', 'a word that says what someone or something does', 'Every sentence needs a verb.'),
    W('adjective', 'صفة', 'a word that describes a noun', 'In a large file, large is an adjective.'),
    W('adverb', 'ظرف يصف الفعل', 'a word that describes a verb', 'In it runs slowly, slowly is an adverb.'),
    W('subject', 'الفاعل', 'the person or thing that does the action', 'The subject comes before the verb.'),
    W('object (grammar)', 'المفعول به', 'the person or thing that receives the action', 'In she opens the file, the file is the object.'),
    W('sentence stress', 'الكلمات التي تُنطق أقوى في الجملة', 'the words you say louder in a sentence', 'Sentence stress makes your English easy to follow.'),
    W('shadowing', 'تكرار كلام متحدث فوراً بالإيقاع نفسه', 'repeating a speaker at once with the same rhythm', 'I do ten minutes of shadowing every day.')
  ],
  drills: [
    FIX('I every day check the logs.', ['I check the logs every day.', 'Every day, I check the logs.'], [B('أين يأتي الزمان في الجملة؟', 'Where does the time go in a sentence?'), B('فاعل، فعل، مفعول، ثم الزمان.', 'Subject, verb, object, then the time.')]),
    FIX('This is a file large.', ['This is a large file.', 'This file is large.'], [B('أين تأتي الصفة؟', 'Where does the adjective go?'), B('الصفة قبل الاسم مباشرة.', 'The adjective comes just before the noun.')]),
    FIX('The link is old. Does not work.', ["The link is old. It doesn't work.", 'The link is old and it does not work.', 'The link is old and does not work.'], [B('من الذي لا يعمل في الجملة الثانية؟', 'What does not work? Look at the second sentence.'), B('ضع ضميراً يعود على link قبل does.', 'Put a pronoun for the link before does.')]),
    WRITE('كوّن جملة من هذه الكلمات كلها، وغيّر شكل الفعل إذا لزم: the server / send / the report / every day', 'Make one sentence with all these words, and change the verb if you need to: the server / send / the report / every day',
      ['The server sends the report every day.', 'Every day, the server sends the report.'], [B('ابدأ بالفاعل: من الذي يرسل؟', 'Start with the subject: what sends the report?')],
      { spot: [SP('server send\\b', 'الخادم شيء واحد، فالفعل يأخذ s.', 'The server is one thing, so the verb takes an s.')] }),
    SAY('She quickly opens the new file.')
  ],
  read: [
    R('Cambridge Grammar — Word order: structures', 'https://dictionary.cambridge.org/grammar/british-grammar/word-order-structures', 'اقرأ أول قسم والأمثلة. اترك الأسماء الصعبة للقواعد.', 'Read the first section and the examples. Leave the difficult grammar names.'),
    R('Cambridge Grammar — Adjectives: order', 'https://dictionary.cambridge.org/grammar/british-grammar/adjectives-order', 'اقرأ الأمثلة فقط: ماذا يحدث عندما تجتمع صفتان؟', 'Read only the examples: what happens when there are two adjectives?'),
    R('Cambridge Dictionary — quickly', 'https://dictionary.cambridge.org/dictionary/english/quickly', 'لاحظ أن القاموس يكتب نوع الكلمة (adverb) بجانبها.', 'Notice that the dictionary gives the kind of word (adverb) next to it.')
  ],
  challenge: B('خذ فقرة عربية من 5 جمل كتبتها أنت، واكتبها بالإنجليزية من دون مترجم: ابدأ كل جملة بسؤال «من الفاعل؟».', 'Take 5 sentences you wrote in your own language and write them in English without a translation tool. Start each one with the question: who or what is the subject?'),
  quiz: [
    Q(B('اختر الترتيب الصحيح:', 'Choose the correct order:'), ['The user opens the page.', 'Opens the user the page.', 'The user the page opens.', 'The page opens the user.'],
      B('من يفعل؟ the user. ماذا يفعل؟ opens. ماذا؟ the page. والجملة الأخيرة سليمة شكلاً لكنها تقول إن الصفحة تفتح المستخدم.', 'Who? the user. Does what? opens. What? the page. In the last option the page opens the user, and that makes no sense.')),
    Q(B('ما نوع كلمة slowly في: The page opens slowly؟', 'What kind of word is slowly in: The page opens slowly?'), ['an adverb', 'an adjective', 'a noun', 'a verb'],
      B('slowly تصف الفعل opens: كيف تُفتح؟ وكثير من الظروف ينتهي بـ ly.', 'slowly describes the verb opens: how does it open? Many adverbs end in ly.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['We need new laptops.', 'We need laptops new.', 'We need news laptops.', 'We new laptops need.'],
      B('الصفة قبل الاسم ومن دون s، والمفعول بعد الفعل.', 'The adjective comes before the noun without an s, and the object comes after the verb.')),
    Q(B('أيّ جملة ينقصها فاعل؟', 'Which sentence has no subject and is wrong?'), ['Is a good idea.', 'It is a good idea.', 'Click the button.', 'The idea is good.'],
      B('Is a good idea تحتاج إلى It. أما Click the button فتعليمة، والتعليمة لا تحتاج إلى فاعل.', 'Is a good idea needs It. Click the button is an instruction, and an instruction needs no subject.')),
    Q(B('ما المفعول به في: The team tests the app on Sunday؟', 'What is the object in: The team tests the app on Sunday?'), ['the app', 'the team', 'tests', 'on Sunday'],
      B('الفريق يختبر ماذا؟ the app. أما on Sunday فزمان.', 'The team tests what? the app. on Sunday is the time.')),
    Q(B('أيّ الكلمات تنطقها أخف في: The server is down؟', 'Which words are light in: The server is down?'), ['the, is', 'server, down', 'the, server', 'is, down'],
      B('server و down تحملان المعنى فتكونان أوضح. و the و is كلمتا ربط خفيفتان.', 'server and down carry the meaning, so they are clearer. the and is are light words.')),
    T(B('أكمل بكلمة واحدة: The app is new. ___ works well.', 'Complete with one word: The app is new. ___ works well.'), ['it'],
      B('الجملة الثانية تحتاج إلى فاعل، والضمير الذي يعود على app هو It.', 'The second sentence needs a subject, and the pronoun for an app is It.')),
    T(B('اكتب الصفة وحدها من هذه الجملة: The old server stops every night.', 'Write only the adjective in this sentence: The old server stops every night.'), ['old'],
      B('old تصف الاسم server وتأتي قبله. ولا صفة أخرى في الجملة.', 'old describes the noun server and comes before it. There is no other adjective.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['My colleague', 'sends', 'a short report', 'to the manager', 'every Thursday.'],
      B('الفاعل، الفعل، المفعول مع صفته، ثم إلى من، والزمان في الآخر.', 'The subject, the verb, the object with its adjective, the person who gets it, and the time at the end.'))
  ]
};
