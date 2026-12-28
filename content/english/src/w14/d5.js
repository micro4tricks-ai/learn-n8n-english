const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('بعد الاجتماع: قالت إن…', 'After the meeting: she said that…'),
  goal: B('تنقل ما قاله الآخرون بدقة، وتفرّق بين said و told، وتكتب ملخص اجتماع في خمسة أسطر، وتصف زميلاً بكلمات عادلة.', 'Report exactly what other people said, tell said from told, write a meeting summary in five lines, and describe a colleague in fair words.'),
  learn: [
    L(B('الكلام المنقول: خطوة إلى الماضي', 'Reported speech: one step back'),
      B("| ما قيل | كيف ننقله |\n|---|---|\n| \"I **need** the report.\" | She said (that) she **needed** the report. |\n| \"I**'m testing** it.\" | He said he **was testing** it. |\n| \"We **will** call you.\" | They said they **would** call us. |\n| \"I **can** help.\" | She said she **could** help. |\n| \"I **finished** it.\" | He said he **had finished** it. |\n\nوالضمير يتغير أيضاً: I تصبح she، و you تصبح us.", "| The words | How we report them |\n|---|---|\n| \"I **need** the report.\" | She said (that) she **needed** the report. |\n| \"I**'m testing** it.\" | He said he **was testing** it. |\n| \"We **will** call you.\" | They said they **would** call us. |\n| \"I **can** help.\" | She said she **could** help. |\n| \"I **finished** it.\" | He said he **had finished** it. |\n\nThe pronoun changes too: I becomes she, and you becomes us."),
      'Sara said that the client needed the report by Friday.',
      B('ما زال صحيحاً الآن؟ يجوز المضارع: She said the office is in Cairo.', 'Is it still true now? The present is also fine: She said the office is in Cairo.')),
    L(B('said أم told؟', 'said or told?'),
      B("- **say** + الكلام: She **said** (that) it was ready.\n- **tell** + **شخص** + الكلام: She **told me** (that) it was ready.\n\n- ✗ She said me that…\n- ✗ She told that…\n- ✓ She said **to me** that… (صحيحة، وأقل استعمالاً)\n\nولنقل طلب: **told / asked** + شخص + **to**:\n- \"Please test it.\" ← She **asked me to test** it.\n- \"Don't close it.\" ← He **told us not to close** it.", "- **say** + the words: She **said** (that) it was ready.\n- **tell** + **a person** + the words: She **told me** (that) it was ready.\n\n- ✗ She said me that…\n- ✗ She told that…\n- ✓ She said **to me** that… (correct, but less common)\n\nTo report a request, use **told / asked** + a person + **to**:\n- \"Please test it.\" → She **asked me to test** it.\n- \"Don't close it.\" → He **told us not to close** it."),
      'Omar told us that the server was full. He asked me to delete the old logs.',
      B('ask أنعم من tell في الطلبات. The client told us to change it تبدو أمراً.', 'ask is softer than tell for requests. The client told us to change it sounds like a command.')),
    L(B('انقل السؤال', 'Report a question'),
      B("- \"**When is** the release?\" ← He asked **when the release was**.\n- \"**Do you have** a backup?\" ← She asked **if we had** a backup.\n- \"**Can** we wait?\" ← They asked **if they could** wait.\n\nثلاث قواعد تعرفها من السؤال المهذب:\n1. فاعل ثم فعل.\n2. بلا do و does و did.\n3. **if** لسؤال نعم أو لا.\n\nوفي آخرها نقطة، لا علامة سؤال.", "- \"**When is** the release?\" → He asked **when the release was**.\n- \"**Do you have** a backup?\" → She asked **if we had** a backup.\n- \"**Can** we wait?\" → They asked **if they could** wait.\n\nYou know these three rules from polite questions:\n1. subject, and then verb.\n2. no do, does or did.\n3. **if** for a yes or no question.\n\nIt ends with a full stop, and not a question mark."),
      'The client asked if we had a backup, and Sara said that we had two.',
      B('✗ He asked when was the release. الصحيح: when the release was.', '✗ He asked when was the release. The correct form: when the release was.')),
    L(B('ملخص الاجتماع في خمسة أجزاء', 'The meeting summary in five parts'),
      B("1. **شكر**: Thanks for the meeting today.\n2. **القرار**: We decided to use option B.\n3. **من قال ماذا** (المهم فقط): The client said they needed Arabic from day one.\n4. **المهام**: Omar will … by … / Sara will … by …\n5. **باب للتصحيح**: **Please let me know if I missed anything.**\n\nأرسله في اليوم نفسه. من غاب يجب أن يفهم القرار من الملخص وحده.", "1. **thanks**: Thanks for the meeting today.\n2. **the decision**: We decided to use option B.\n3. **who said what** (only the important things): The client said they needed Arabic from day one.\n4. **the tasks**: Omar will … by … / Sara will … by …\n5. **a chance to correct you**: **Please let me know if I missed anything.**\n\nSend it on the same day. A person who was not there should understand the decision from the summary alone."),
      "Here's a short summary. Please let me know if I missed anything.",
      B('الملخص ليس نصاً حرفياً. لا أحد يحتاج إلى كل جملة، بل إلى القرارات والمهام.', 'A summary is not a full record. Nobody needs every sentence, only the decisions and the tasks.')),
    L(B('صف زميلاً بعدل', 'Describe a colleague in a fair way'),
      B("- She's **patient** with new people.\n- He's **organized**: his notes are always up to date.\n- They're **reliable**: they do what they say.\n- She's **honest** about problems.\n\nكلمة + دليل أقوى من كلمة وحدها.\n\nللسلبي: صف **ما حدث**، لا الشخص:\n- ✗ He's lazy.\n- ✓ Two of his tasks were late this month.\n\nالعكس: patient ← **im**patient، organized ← **dis**organized، honest ← **dis**honest.", "- She's **patient** with new people.\n- He's **organized**: his notes are always up to date.\n- They're **reliable**: they do what they say.\n- She's **honest** about problems.\n\nA word with an example is stronger than a word alone.\n\nFor something negative, describe **what happened**, and not the person:\n- ✗ He's lazy.\n- ✓ Two of his tasks were late this month.\n\nThe opposites: patient → **im**patient, organized → **dis**organized, honest → **dis**honest."),
      "Lina is reliable and patient. She answered all my questions in my first week.",
      B("hard-working بشرطة بين الكلمتين. و I'm hardly working تعني العكس: أكاد لا أعمل.", "hard-working has a hyphen. I'm hardly working says the opposite: I do almost no work."))
  ],
  practice: [
    P('انقلها بـ She said: "I need the logo." / "I\'m working on it." / "I will send it." / "I can\'t join."', 'Report these with She said: "I need the logo." / "I\'m working on it." / "I will send it." / "I can\'t join."',
      "She said she needed the logo. / … she was working on it. / … she would send it. / … she couldn't join.", "She said she needed the logo. / … she was working on it. / … she would send it. / … she couldn't join."),
    P('said أم told؟ He ___ us that it was late. / She ___ that the price was fine. / They ___ me to wait.', 'said or told? He ___ us that it was late. / She ___ that the price was fine. / They ___ me to wait.',
      'told / said / told', 'told / said / told'),
    P('انقل السؤال بـ The client asked: "When does it start?" / "Is it safe?" / "Can you add Arabic?"', 'Report these with The client asked: "When does it start?" / "Is it safe?" / "Can you add Arabic?"',
      'The client asked when it started. / … if it was safe. / … if we could add Arabic.', 'The client asked when it started. / … if it was safe. / … if we could add Arabic.'),
    P('شاهد أو تذكّر حديثاً من دقيقتين. انقل أهم أربع جمل: اثنتان بـ said واثنتان بـ asked.', 'Watch or remember a talk of two minutes. Report the four most important sentences: two with said and two with asked.',
      'تأكد: الزمن خطوة إلى الماضي، والضمير تغيّر، ولا علامة سؤال.', 'Check: the tense is one step back, the pronoun changed, and there is no question mark.'),
    P('صف زميلين أو صديقين: كلمة + دليل.', 'Describe two colleagues or friends: a word with an example.',
      'مثل: Omar is helpful. He stayed for an hour to fix my laptop. / Noor is honest. She told me that my design was hard to read.', 'Like: Omar is helpful. He stayed for an hour to fix my laptop. / Noor is honest. She told me that my design was hard to read.'),
    P("اجعلها عادلة: She's always late. / He never listens. / They're disorganized.", "Make these fair: She's always late. / He never listens. / They're disorganized.",
      'مثل: She came late to three calls this month. / He interrupted Lina two times today. / There were no notes from the last two meetings.', 'Like: She came late to three calls this month. / He interrupted Lina two times today. / There were no notes from the last two meetings.')
  ],
  code: [
    { u: B('ملخص اجتماع', 'A meeting summary'), p: "Thanks for the meeting today. Here's a short summary.\nDecision: We decided to ___.\n___ said that ___.\nAction items: ___ will ___ by ___.\nPlease let me know if I missed anything." },
    { u: B('نقل كلام', 'Reporting'), p: '___ said that ___.\n___ asked if ___.\n___ asked me to ___.' }
  ],
  words: [
    W('patient', 'صبور', 'calm when things take time', 'Be patient with new users.'),
    W('friendly', 'ودود', 'nice and easy to talk to', 'The support team is friendly.'),
    W('organized', 'منظّم', 'with everything in its right place', 'Her files are very organized.'),
    W('honest', 'صادق', 'telling the truth', 'Thanks for your honest answer.'),
    W('hard-working', 'مجتهد', 'doing a lot of work', 'They are a hard-working team.'),
    W('helpful', 'متعاون، مفيد', 'ready to help, or useful', 'Your comments were helpful.'),
    W('reliable', 'يُعتمد عليه', 'doing what they promise, every time', 'He is a reliable colleague.'),
    W('onboarding', 'تعريف الموظف الجديد بالعمل', 'the first steps for a new person in a job', 'Onboarding takes two weeks.')
  ],
  drills: [
    FIX('She said me that the client is needing a report.', ['She told me that the client needed a report.', 'She said that the client needed a report.', 'She said the client needed a report.', 'She told me the client needed a report.', 'She said to me that the client needed a report.'], [B('مع الشخص نستخدم told. و need خطوة إلى الماضي.', 'With a person we use told. And need goes one step back.')]),
    FIX('He asked when is the release?', ['He asked when the release was.', 'He asked when the release is.'], [B('الفاعل ثم الفعل، ونقطة في الآخر.', 'The subject, then the verb, and a full stop at the end.')], { strict: 1 }),
    WRITE('انقل بالإنجليزية ما قاله عمر: "I will fix it." ابدأ بـ Omar said.', 'Report the words of Omar: "I will fix it." Start with Omar said.', ['Omar said he would fix it.', 'Omar said that he would fix it.', 'Omar said they would fix it.', 'Omar said that they would fix it.'],
      [B('will تصبح would، و I تتغير أيضاً.', 'will becomes would, and I changes too.')]),
    SAY('Please let me know if I missed anything.'),
    FREE('اكتب ملخص اجتماع في 4 جمل أو أكثر: We decided to، وجملة فيها said that، ومهمة بـ will و by، و let me know if I missed anything.', 'Write a meeting summary in 4 sentences or more: We decided to, a sentence with said that, a task with will and by, and let me know if I missed anything.',
      'Thanks for the meeting today. We decided to use option B. The client said that they needed Arabic from day one. Omar will update the plan by Monday. Please let me know if I missed anything.',
      [SENT(4), RU('\\bwe (have )?decided (not )?to \\w+', '`We decided to`', '`We decided to`'), RU('\\bsaid that \\w+', '`said that`', '`said that`'), RU('\\bwill \\w+[^.!?]*\\bby \\w+', 'مهمة بـ `will … by`', 'a task with `will … by`'), RU('\\blet me know if i missed anything\\b', '`let me know if I missed anything`', '`let me know if I missed anything`'), RU('\\bsaid (me|us|him|her|them)\\b', 'بلا `said me`', 'no `said me`', { not: 1 })],
      ['We decided to use option B. The client said me that they needed Arabic. They said that it was important. Omar will do it by Monday. Please let me know if I missed anything.', 'We decided to use option B. The client said that they needed Arabic. Omar will do it. Please let me know if I missed anything.'],
      [B('القالب الأول في قسم الكود هو الملخص كله.', 'The first pattern in the code section is the full summary.')])
  ],
  read: [
    R('Cambridge Grammar — Say or tell?', 'https://dictionary.cambridge.org/grammar/british-grammar/say-or-tell', 'اقرأ القسم الأول و Typical errors.', 'Read the first part and Typical errors.'),
    R('Perfect English Grammar — Reported speech', 'https://www.perfect-english-grammar.com/reported-speech.html', 'اقرأ جدول الأزمنة، ثم قسم نقل الأسئلة.', 'Read the table of tenses, and then the part about questions.'),
    R('GitLab Handbook — All-remote meetings', 'https://handbook.gitlab.com/handbook/company/culture/all-remote/meetings/', 'اقرأ What to do after the meeting.', 'Read What to do after the meeting.')
  ],
  challenge: B('شاهد مقابلة قصيرة بالإنجليزية (خمس دقائق). اكتب ملخصاً من خمسة أسطر لمن لم يشاهدها: من قال ماذا، وماذا سُئل.', 'Watch a short interview in English (five minutes). Write a summary in five lines for a person who did not see it: who said what, and what they were asked.'),
  quiz: [
    Q(B('"I\'m busy." ← She said she ___ busy.', '"I\'m busy." → She said she ___ busy.'), ['was', 'were', 'be', 'has'], B('الفعل المضارع am يرجع خطوة إلى الماضي: was.', 'The present am goes one step back into the past: was.')),
    Q(B('He ___ us that the test had failed.', 'He ___ us that the test had failed.'), ['told', 'said', 'spoke', 'talked'], B('يأتي بعد الفعل شخص مباشرة (us)، فنستخدم told.', 'A person comes directly after it (us), so we use told.')),
    Q(B('"We will pay on Sunday." ← They said they ___ on Sunday.', '"We will pay on Sunday." → They said they ___ on Sunday.'), ['would pay', 'will paid', 'would paid', 'paying'], B('will تصبح would، وبعدها الفعل الأصلي pay.', 'will becomes would, with the base verb pay after it.')),
    Q(B('"Is it ready?" ← The client asked ___ .', '"Is it ready?" → The client asked ___ .'), ['if it was ready', 'was it ready', 'that is it ready', 'if was it ready'], B('السؤال جوابه نعم أو لا: if ثم الفاعل ثم الفعل.', 'It is a yes or no question: if, then the subject and the verb.')),
    Q(B('"Please check the logs." ← She asked me ___ the logs.', '"Please check the logs." → She asked me ___ the logs.'), ['to check', 'check', 'that check', 'checking'], B('نقل الطلب: asked ثم الشخص ثم to ثم الفعل.', 'To report a request: asked, the person, to, and then the verb.')),
    Q(B('أيّ وصف عادل لزميل؟', 'Which description of a colleague is fair?'), ['He missed two deadlines in May.', 'He is the laziest person that I have ever worked with.', 'He is bad.', 'Nobody likes him.'], B('حقيقة لها رقم وتاريخ، لا حكم على الشخص نفسه.', 'It is a fact with a number and a month, and not an opinion about the person.')),
    T(B('أكمل بكلمة واحدة: Please let me know if I ___ anything.', 'Complete with one word: Please let me know if I ___ anything.'), ['missed', 'forgot'], B('miss هنا بمعنى: نسيت أن أذكر شيئاً في الملخص.', 'Here miss means that I did not write something important.')),
    T(B('اكتب عكس patient بكلمة واحدة.', 'Write the opposite of patient in one word.'), ['impatient'], B('نضيف im قبل patient: impatient أي غير صبور.', 'We add im before patient: impatient.')),
    O(B('رتّب ملخص الاجتماع:', 'Put the meeting summary in order:'), ['Thanks for the meeting today.', 'We decided to start with the Arabic version.', 'Lina will send the text by Tuesday.', 'Please let me know if I missed anything.'], B('شكر، ثم القرار، ثم المهمة، ثم باب للتصحيح.', 'Thanks, the decision, the task, and then a chance to correct you.'))
  ]
};
