const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SP } = require('../lib');
module.exports = {
  title: B('النفي والضمائر', 'Negatives and pronouns'),
  goal: B('تنفي مرة واحدة فقط، وتختار الضمير الصحيح، وتفرّق بين الممنوع وغير اللازم.', 'Make a sentence negative only once, choose the right pronoun, and tell "forbidden" from "not necessary".'),
  learn: [
    L(B('نفي واحد في الجملة', 'Only one negative'),
      B('العربية تقول «لا أرى أيّ شيء»، والإنجليزية لها طريقتان، ولا تجمع بينهما:\n- I do**n\'t** see **anything**.\n- I see **nothing**.\n\nبعد not استخدم any و anything و anyone.', 'English has two ways to say it, and you never use both together:\n- I do**n\'t** see **anything**.\n- I see **nothing**.\n\nAfter not, use any, anything and anyone.'),
      "I don't have any questions.\nThere isn't anyone in the call.",
      B('"I don\'t know nothing" في الإنجليزية الفصيحة خطأ. قل I don\'t know anything.', '"I don\'t know nothing" is wrong in standard English. Say I don\'t know anything.')),
    L(B('قبل الفعل أم بعده؟', 'Before the verb or after it?'),
      B('شكل الضمير يتغير بحسب مكانه:\n- **قبل** الفعل: I, you, he, she, it, we, they\n- **بعد** الفعل أو حرف الجر: me, you, him, her, it, us, them\n\nHe helps **me**. I send it to **them**.', 'A pronoun changes with its place:\n- **before** the verb: I, you, he, she, it, we, they\n- **after** the verb, or after words like to, for and with: me, you, him, her, it, us, them\n\nHe helps **me**. I send it to **them**.'),
      'She sends the file to me.\nWe work with them.',
      B('"Me and Omar work together" تُسمع في الكلام، لكن اكتب: Omar and I work together.', 'You may hear "Me and Omar work together". In writing use: Omar and I work together.')),
    L(B('my و mine', 'my and mine'),
      B('- قبل اسم: **my, your, his, her, its, our, their** — This is **my** laptop.\n- وحدها من دون اسم: **mine, yours, his, hers, ours, theirs** — This laptop is **mine**.\n\nلصاحب الشيء إذا كان اسماً: \'s — **Sara\'s** laptop. والسؤال: **Whose** laptop is it?', '- before a noun: **my, your, his, her, its, our, their** — This is **my** laptop.\n- alone, without a noun: **mine, yours, his, hers, ours, theirs** — This laptop is **mine**.\n\nWith a name use \'s: **Sara\'s** laptop. The question is: **Whose** laptop is it?'),
      "Is this your charger?\nNo, it's Sara's. Mine is black.",
      B('his لصاحب الشيء الرجل، و her للمرأة: Sara and **her** team. العبرة بصاحب الشيء لا بالشيء.', 'his and her follow the owner, not the thing: Sara and **her** team, Omar and **his** team.')),
    L(B('لا تكرر الفاعل', 'Do not say the subject twice'),
      B('العربية تقول «المدير هو في اجتماع». الإنجليزية تذكر الفاعل **مرة واحدة**:\n- The manager **is** in a meeting.\n\nالضمير يأتي في الجملة **التالية**: The manager is busy. **She** is in a meeting.', 'In English the subject comes **once**:\n- The manager **is** in a meeting.\n\nThe pronoun comes in the **next** sentence: The manager is busy. **She** is in a meeting.'),
      'My colleague knows the answer. He is online now.',
      B('"The manager she is in a meeting" و "The file I sent it" خطأ. احذف الضمير الزائد.', '"The manager she is in a meeting" is wrong. Remove the extra pronoun.')),
    L(B('ممنوع أم غير لازم؟', 'Forbidden or not necessary?'),
      B('أخطر فرق في قراءة الوثائق:\n- **You must not** share the password: **ممنوع**.\n- **You don\'t have to** restart: **غير لازم**، افعل ما تشاء.\n- **You should not** use this version: الأفضل ألا تفعل.\n- **You cannot** undo this: غير ممكن أصلاً.', 'This is the most important difference when you read documents:\n- **You must not** share the password: it is **forbidden**.\n- **You don\'t have to** restart: it is **not necessary**. You choose.\n- **You should not** use this version: it is better not to.\n- **You cannot** undo this: it is not possible.'),
      "You must not delete this file.\nYou don't have to sign in.",
      B('must تعني «يجب»، لكن don\'t have to لا تعني «يجب ألا». هنا يقع أكثر الناس.', "must and have to are close, but must not and don't have to are completely different. Most learners make this mistake."))
  ],
  practice: [
    P('أصلح النفي المزدوج: I don\'t have no time. / She doesn\'t know nobody here. / There isn\'t nothing in the folder.', "Correct the double negatives: I don't have no time. / She doesn't know nobody here. / There isn't nothing in the folder.",
      "I don't have any time. / She doesn't know anybody here. / There isn't anything in the folder.", "I don't have any time. / She doesn't know anybody here. / There isn't anything in the folder."),
    P('ضع ضميراً مكان الاسم: Omar helps Sara. / Sara sends the file to Omar. / The users like the app.', 'Put pronouns in place of the names and nouns: Omar helps Sara. / Sara sends the file to Omar. / The users like the app.',
      'He helps her. / She sends it to him. / They like it.', 'He helps her. / She sends it to him. / They like it.'),
    P('اختر: This is (my / mine) desk. / That one is (your / yours). / (Sara / Sara\'s) laptop is new. / They like (their / theirs) office.', "Choose: This is (my / mine) desk. / That one is (your / yours). / (Sara / Sara's) laptop is new. / They like (their / theirs) office.",
      "my, yours, Sara's, their", "my, yours, Sara's, their"),
    P('اكتب 6 جمل عن أشياء في مكتبك أو بيتك: من صاحب كل شيء؟ استخدم \'s و mine و hers أو his.', "Write 6 sentences about things in your office or home: who has each one? Use 's, mine, and hers or his.",
      'مثل: The big desk is mine. The white cup is Mona\'s.', "Like: The big desk is mine. The white cup is Mona's."),
    P('صنّف كل جملة: ممنوع، غير لازم، الأفضل ألا، غير ممكن: You cannot open this file on a phone. / You must not share this link. / You don\'t have to answer today. / You should not use an old version.', "Say what each one means (forbidden, not necessary, better not to, not possible): You cannot open this file on a phone. / You must not share this link. / You don't have to answer today. / You should not use an old version.",
      'غير ممكن، ممنوع، غير لازم، الأفضل ألا', 'not possible, forbidden, not necessary, better not to'),
    P('اكتب 5 قواعد لمن يستخدم حاسوبك: اثنتان ممنوعتان، واثنتان غير لازمتين، وواحدة بـ should not. اقرأها بصوت عالٍ.', 'Write 5 rules for a person who uses your computer: two forbidden things, two that are not necessary, and one with should not. Read them aloud.',
      'must not مرتين، و don\'t have to مرتين، و should not مرة، وبعد كل منها الفعل وحده.', "must not twice, don't have to twice, and should not once. After each one comes the base verb.")
  ],
  code: [
    { u: B('قاعدتان مختلفتان', 'Two different rules'), p: "You must not ___.\nYou don't have to ___." },
    { u: B('لا شيء', 'Nothing there'), p: "I don't have any ___.\nThere isn't anything in ___." }
  ],
  words: [
    W('no worries', 'لا عليك', 'it is OK, there is no problem', 'Sorry, I am late. No worries!'),
    W('actually', 'في الحقيقة', 'in fact; used to correct something politely', 'Actually, the meeting is on Monday.'),
    W('by the way', 'بالمناسبة', 'words to start a small new topic', 'By the way, your report is great.'),
    W('take care', 'اعتنِ بنفسك', 'a friendly way to say goodbye', 'Take care, see you on Sunday.'),
    W('see you later', 'أراك لاحقاً', 'goodbye, when you will meet again', 'I finish now. See you later.'),
    W('my pleasure', 'بكل سرور', 'a polite answer to thank you', 'Thanks for your help. My pleasure!'),
    W('forbidden', 'ممنوع', 'not allowed by a rule', 'Food is forbidden in the server room.'),
    W('necessary', 'لازم', 'needed; you must have it or do it', 'A new password is not necessary.')
  ],
  drills: [
    FIX("I don't know nothing about this bug.", ["I don't know anything about this bug.", 'I know nothing about this bug.'], [B('كم نفياً في الجملة؟', 'How many negatives are there?'), B('أبقِ don\'t وغيّر nothing.', "Keep don't and change nothing.")]),
    FIX('The manager she is in a meeting.', ['The manager is in a meeting.', 'She is in a meeting.'], [B('من الفاعل؟ كم مرة ذُكر؟', 'Who is the subject? How many times do you see it?')]),
    FIX('Can you send the file to I?', ['Can you send the file to me?', 'Can you send me the file?'], [B('ما الذي يأتي بعد to؟', 'What comes after to?'), B('I قبل الفعل. وبعد to شكلها الآخر.', 'I comes before the verb. After to, use the other form.')]),
    WRITE('قل للمستخدم إن إعادة التشغيل غير لازمة. ابدأ بـ You واستخدم have to و restart.', 'Tell the user that a restart is not necessary. Start with You, and use have to and restart.', ["You don't have to restart."], [B('انفِ have to، ولا تستخدم must.', 'Make have to negative. Do not use must.')],
      { spot: [SP("must", 'must not تعني «ممنوع»، والمطلوب «غير لازم».', 'must not means forbidden. We want: not necessary.')] }),
    SAY("This laptop isn't mine. It's hers.")
  ],
  read: [
    R('Cambridge Grammar — Pronouns: personal', 'https://dictionary.cambridge.org/grammar/british-grammar/pronouns-personal-i-me-you-him-it-they-etc', 'اقرأ أول جدول، ثم أمثلة me و I.', 'Read the first table, then the examples with me and I.'),
    R('Cambridge Grammar — Must', 'https://dictionary.cambridge.org/grammar/british-grammar/must', 'اعمل scan وابحث عن الجزء الذي يقارن must not و don\'t have to.', "Scan the page for the part that compares must not and don't have to."),
    R('Cambridge Dictionary — anything', 'https://dictionary.cambridge.org/dictionary/english/anything', 'اقرأ أول الأمثلة: كم مرة ترى not قبلها؟', 'Read the first examples: how often do you see not before it?')
  ],
  challenge: B('افتح صفحة شروط أو قواعد إنجليزية في موقع تستخدمه، وابحث عن 5 جمل فيها must not أو cannot أو do not have to، واكتب معنى كل واحدة بكلمتين.', 'Open a page of rules or terms on a site you use. Find 5 sentences with must not, cannot or do not have to, and write the meaning of each in two words.'),
  quiz: [
    Q(B('كتبت الوثائق: You don\'t have to install Java. ماذا تفعل؟', "The docs say: You don't have to install Java. What does it mean?"),
      [B('تثبيته غير لازم', 'you can, but you do not need to'), B('تثبيته ممنوع تماماً', 'you are not allowed to install it'), B('يجب أن تثبته أولاً', 'you must install it first'), B('لا يمكن تثبيته هنا', 'it is not possible to install it')],
      B('don\'t have to تعني غير لازم. لو كان ممنوعاً لكتبوا must not.', "don't have to means that it is not necessary. If it is forbidden, the docs say must not.")),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ["There isn't anyone online.", "There isn't no one online.", 'There not is anyone online.', "There isn't someone online no."],
      B('بعد isn\'t نستخدم anyone. أو نقول There is no one بنفي واحد.', "After isn't we use anyone. Or say There is no one, with one negative.")),
    Q(B('Omar works with Sara and ___.', 'Omar works with Sara and ___.'), ['me', 'I', 'my', 'mine'],
      B('بعد with يأتي الشكل me، ولو سبقه اسم آخر. جرّب حذف Sara and: works with me.', 'After with comes me, even after another name. Test it without Sara and: works with me.')),
    Q(B('الشاحن لك. كيف تقولها؟', 'The charger belongs to you. How do you say it?'), ['The charger is mine.', 'The charger is my.', 'The charger is me.', 'The charger is mine charger.'],
      B('لا اسم بعدها، فنستخدم mine. أما my فلا بد بعدها من اسم.', 'There is no noun after it, so we use mine. my always needs a noun after it.')),
    Q(B('شكرك زميلك: Thanks for your help! تجيب:', 'A colleague says: Thanks for your help! You answer:'), ['My pleasure!', 'By the way!', 'Excuse me!', 'Take care of it!'],
      B('My pleasure جواب مهذب على الشكر. و By the way لبدء موضوع جديد.', 'My pleasure is a polite answer to thank you. By the way starts a new topic.')),
    Q(B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), ["Sara's team is online.", 'Sara team is online.', 'Sara she team is online.', "Sara's team they are online."],
      B('صاحبة الفريق اسم، فنضيف \'s، ونذكر الفاعل مرة واحدة.', "The team belongs to a named person, so we add 's, and the subject comes only once.")),
    T(B('أكمل بكلمة واحدة: I don\'t have ___ questions.', "Complete with one word: I don't have ___ questions."), ['any'],
      B('الجملة منفية بـ don\'t، فنستخدم any لا no ولا some.', "The sentence is negative with don't, so we use any, not no or some.")),
    T(B('ممنوع أن تشارك كلمة المرور. أكمل بكلمتين: You ___ ___ share the password.', 'It is forbidden to share the password. Complete with two words: You ___ ___ share the password.'), ['must not', "mustn't", 'can not', 'cannot', "can't"],
      B('must not هي صيغة المنع الأوضح، وبعدها الفعل وحده من دون to.', 'must not is the clearest way to forbid something, and after it comes the base verb without to.')),
    O(B('رتّب المحادثة:', 'Put the conversation in order:'), ['Is this your laptop?', "No, it isn't mine.", 'Whose laptop is it?', "I think it's Sara's."],
      B('سؤال نعم/لا وجوابه، ثم سؤال عن صاحب الشيء بـ Whose وجوابه بـ \'s.', "A yes or no question and its answer, then a question about the owner with Whose and an answer with 's."))
  ]
};
