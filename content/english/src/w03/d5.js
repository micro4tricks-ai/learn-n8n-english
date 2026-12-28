const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المضارع المستمر: العمل الجاري الآن', 'The present continuous: work in progress'),
  goal: B('تقول ما يجري الآن، وتفرّق بينه وبين العادة، وتقدّم تقرير standup في دقيقة.', 'Say what is happening now, tell it from a habit, and give a stand-up update in one minute.'),
  learn: [
    L(B('am / is / are + ing', 'am / is / are + ing'),
      B('لشيء يجري **الآن**، أو في هذه الأيام:\n- I**\'m** work**ing** on the login page.\n- النفي: The test **isn\'t** runn**ing**.\n- السؤال: **Are** you us**ing** this laptop?\n\nالكتابة: write → wri**ting** (تسقط e)، run → ru**nning** (يتضاعف الحرف).', 'For something that is happening **now**, or these days:\n- I**\'m** work**ing** on the login page.\n- the negative: The test **isn\'t** runn**ing**.\n- the question: **Are** you us**ing** this laptop?\n\nSpelling: write → wri**ting** (the e goes), run → ru**nning** (the letter doubles).'),
      "I'm fixing the menu now.\nThe file isn't uploading.\nWhat are you working on?",
      B('جزآن معاً دائماً: "I working on it" ينقصها am، و "I am work on it" ينقصها ing.', 'You always need two parts: "I working on it" has no am, and "I am work on it" has no ing.')),
    L(B('الآن أم عادة؟', 'Now or a habit?'),
      B('- عادة أو حقيقة: المضارع **البسيط**. I **fix** bugs every day.\n- الآن أو مؤقتاً: المضارع **المستمر**. I**\'m fixing** a bug now.\n\nالكلمات تدلك: every day و usually للأول. و **now** و **at the moment** و **today** و **this week** للثاني.', '- a habit or a fact: present **simple**. I **fix** bugs every day.\n- now or for a short time: present **continuous**. I**\'m fixing** a bug now.\n\nTime words help: every day and usually go with the first; **now**, **at the moment**, **today** and **this week** go with the second.'),
      'Sara writes the docs. (her job)\nSara is writing the docs. (now)',
      B('السؤال What do you do? عن مهنتك، و What are you doing? عما تفعله الآن.', 'What do you do? asks about your job. What are you doing? asks about this moment.')),
    L(B('أفعال لا تأخذ ing', 'Verbs that do not take ing'),
      B('أفعال الفهم والرغبة والملكية تصف **حالة** لا عملاً يجري، فتبقى في المضارع البسيط ولو كان المعنى الآن:\n\n**know, understand, need, want, like, mean, belong**\n\nI **need** help now. وليس I am needing.', 'Verbs of thinking, wanting and having describe a **state**, not an action. They stay in the present simple, even for now:\n\n**know, understand, need, want, like, mean, belong**\n\nI **need** help now. Not "I am needing".'),
      "I don't understand this error.\nI want to change the title.",
      B('"I am not understanding" تُسمع كثيراً، لكن الصحيح I don\'t understand.', 'You may hear "I am not understanding". The correct form is I don\'t understand.')),
    L(B('تقرير الـ standup: ثلاثة أزمنة في دقيقة', 'The stand-up update: three tenses in one minute'),
      B('كثير من الفرق تجتمع دقائق كل يوم، ويجيب كل شخص عن ثلاثة أسئلة:\n1. ماذا أنجزت؟ **الماضي**: Yesterday I **finished** the form.\n2. ماذا تعمل الآن؟ **المستمر**: Today I**\'m working** on the emails.\n3. ما الذي يعطلك؟ I**\'m blocked by** … / I**\'m waiting for** …\n\nإذا لا شيء: No blockers.', 'Many teams meet for a few minutes every day, and each person answers three questions:\n1. What did you do? The **past**: Yesterday I **finished** the form.\n2. What are you doing? The **continuous**: Today I**\'m working** on the emails.\n3. What stops you? I**\'m blocked by** … / I**\'m waiting for** …\n\nIf nothing stops you: No blockers.'),
      "Yesterday I finished the form.\nToday I'm working on the emails.\nI'm waiting for the new password from Omar.",
      B('لا تحكِ كل التفاصيل. ثلاث جمل تكفي، والنقاش بعد الاجتماع.', 'Do not tell every detail. Three sentences are enough. Discuss the rest after the meeting.')),
    L(B('ing في الأذن، وكلمات الملء', 'The sound of ing, and filler words'),
      B('- ing صوت واحد من الأنف، من دون g قوية: worki**ng**، لا «ووركِنْغْ» بحرف غ واضح.\n- عندما تفكر، اسكت ثانية. هذا أفضل من تكرار um و like و you know.\n\nوهذه عبارات مفيدة لكسب الوقت: **Let me think.** / **One moment, please.**', '- ing is one sound through the nose, without a hard g at the end.\n- When you think, stop for a second. It is better than saying um, like and you know again and again.\n\nTwo useful sentences to win time: **Let me think.** / **One moment, please.**'),
      'I\'m working on it. Let me think… I\'ll finish it today.',
      B('الصمت القصير يبدو لك طويلاً جداً، ولا يلاحظه السامع.', 'A short silence feels very long to you, but the listener does not notice it.'))
  ],
  practice: [
    P('اكتب ing: write, run, use, stop, test, make, plan, try.', 'Write the ing form: write, run, use, stop, test, make, plan, try.',
      'writing, running, using, stopping, testing, making, planning, trying', 'writing, running, using, stopping, testing, making, planning, trying'),
    P('انظر حولك الآن واكتب 6 جمل عما يحدث: أشخاص، وأجهزة، والطقس.', 'Look around you now and write 6 sentences about what is happening: people, machines, the weather.',
      'مثل: My brother is reading. و The fan is running. في كل جملة جزآن: is أو are، و ing.', 'Like: My brother is reading. The fan is running. Every sentence has two parts: is or are, and ing.'),
    P('اختر الزمن: I (work) from home this week. / She (work) from home every Monday. / We (need) more time now. / The backup (run) at the moment.', 'Choose the tense: I (work) from home this week. / She (work) from home every Monday. / We (need) more time now. / The backup (run) at the moment.',
      "I'm working / works / need / is running", "I'm working / works / need / is running"),
    P('صحّح: I am understand. / She working now. / They are write a test. / I\'m needing your help.', "Correct: I am understand. / She working now. / They are write a test. / I'm needing your help.",
      'I understand. / She is working now. / They are writing a test. / I need your help.', 'I understand. / She is working now. / They are writing a test. / I need your help.'),
    P('اكتب تقرير standup حقيقياً عن أمس واليوم، ولو كان عملك هو المذاكرة.', 'Write a real stand-up update about yesterday and today. Your work can be this course.',
      'ثلاثة أسطر: ماضٍ، ثم مستمر، ثم ما يعطلك أو No blockers.', 'Three lines: the past, the continuous, and what stops you, or No blockers.'),
    P('قل التقرير بصوتك في أقل من 45 ثانية من دون ورقة. سجّله وعدّ كلمات الملء (um و like).', 'Say the update in less than 45 seconds without paper. Record it and count the filler words (um, like).',
      'مدة التسجيل، وعدد كلمات الملء. أعده مرة ثانية وحاول أن تنقص العدد.', 'The length of the recording and the number of filler words. Do it again and try to make the number smaller.')
  ],
  code: [
    { u: B('تقرير standup', 'A stand-up update'), p: "Yesterday I ___.\nToday I'm ___ing ___.\nI'm waiting for ___. / No blockers." },
    { u: B('سؤال عما يجري', 'Ask what is happening'), p: 'What are you working on?\nIs the ___ still running?' }
  ],
  words: [
    W('present continuous', 'المضارع المستمر', 'the form with am, is or are and ing', "I'm working is in the present continuous."),
    W('at the moment', 'في هذه اللحظة', 'now', 'The server is restarting at the moment.'),
    W('currently', 'حالياً', 'now, at this time', 'We are currently testing the new page.'),
    W('progress', 'تقدّم', 'when work moves closer to its end', 'We made good progress this week.'),
    W('stand-up', 'اجتماع يومي قصير', 'a short daily team meeting', 'Our stand-up is at ten.'),
    W('wait for', 'تنتظر', 'to stay until something comes or happens', "I'm waiting for your answer."),
    W('ASAP', 'في أقرب وقت ممكن', 'as soon as possible', 'Please call me ASAP.'),
    W('filler words', 'كلمات لملء الصمت مثل um', 'words with no meaning, like um, that we say when we think', 'Try to use fewer filler words.')
  ],
  drills: [
    FIX('I am understand the problem now.', ['I understand the problem now.', 'Now I understand the problem.'], [B('هل understand عمل يجري أم حالة؟', 'Is understand an action or a state?'), B('احذف am.', 'Remove am.')],
      { spot: [SP('understanding', 'understand من الأفعال التي لا تأخذ ing.', 'understand is one of the verbs that do not take ing.')] }),
    FIX('She working on the new page.', ["She is working on the new page.", "She's working on the new page."], [B('ما الجزء الأول الذي ينقص؟', 'Which part is missing before working?')]),
    WRITE('اسأل زميلك عما يعمل عليه الآن. ابدأ بـ What واستخدم work on.', 'Ask a colleague about their work at this moment. Start with What, and use work on.', ['What are you working on?', 'What are you working on now?', 'What are you working on at the moment?', 'What are you working on today?', 'What are you working on right now?'],
      [B('المستمر مع you: are … ing.', 'The continuous with you: are … ing.')], { spot: [SP('what do you work', 'هذا سؤال عن العادة. المطلوب الآن: are … working.', 'This asks about a habit. For now we need are … working.')] }),
    SAY("I'm waiting for the new password."),
    FREE('اكتب تقرير standup من 3 جمل على الأقل: ما أنجزته أمس (الماضي)، وما تعمل عليه اليوم (المستمر)، وما تنتظره أو No blockers.', 'Write a stand-up update in 3 or more sentences: what you did yesterday (past), what you are working on today (continuous), and what you are waiting for, or No blockers.',
      "Yesterday I finished the sign-in page.\nToday I'm testing it on two phones.\nI'm waiting for the logo from Mona.",
      [RU('\\byesterday,? (i|we) (\\w+ed|wrote|found|sent|made|had|did|went|got|ran|read|built|spoke|met|took|began|learned|learnt)\\b', '`Yesterday I` ثم فعل ماضٍ', '`Yesterday I` and a verb in the past'), RU("\\btoday,? (i'm|i am|we're|we are) (currently )?\\w+ing\\b", "`Today I'm` ثم فعل بـ ing", "`Today I'm` and a verb with ing"), RU('(waiting for|blocked by|no blockers)', 'فيها `waiting for` أو `blocked by` أو `No blockers`', 'It has `waiting for`, `blocked by` or `No blockers`'),
        RU('\\b(needing|wanting|knowing|understanding)\\b', 'لا ing مع need و want و know و understand', 'No ing with need, want, know or understand', { not: 1 })],
      ['Yesterday I finish the page. Today I am testing it. No blockers.', 'Yesterday I finished the page. Today I test it. No blockers.', "Yesterday I finished the page. Today I'm testing it."],
      [B('القالب في قسم الكود هو الجواب نفسه، املأ الفراغات.', 'The pattern in the code section is the answer. Fill in the spaces.')])
  ],
  read: [
    R('Perfect English Grammar — Present continuous', 'https://www.perfect-english-grammar.com/present-continuous.html', 'اقرأ الشرح وحل تمريناً يقارنه بالمضارع البسيط.', 'Read the explanation and do an exercise that compares it with the present simple.'),
    R('Cambridge Grammar — Present continuous (I am working)', 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working', 'اقرأ الأمثلة، وابحث عن now و at the moment.', 'Read the examples and look for now and at the moment.'),
    R('Atlassian — Stand-ups', 'https://www.atlassian.com/agile/scrum/standups', 'اعمل scan وابحث عن الأسئلة الثلاثة.', 'Scan the page for the three questions.')
  ],
  challenge: B('اكتب تقرير standup كل صباح لخمسة أيام متتالية وقله بصوتك. في اليوم الخامس اسمع التسجيل الأول.', 'Write a stand-up update every morning for five days and say it aloud. On the fifth day, listen to the first recording.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['The test is running now.', 'The test running now.', 'The test is run now.', 'The test are running now.'], B('جزآن معاً: is للمفرد، ثم running بتضعيف n.', 'Two parts together: is for one thing, and running with two n letters.')),
    Q(B('سألك شخص تقابله أول مرة: What do you do? عمّ يسأل؟', 'You meet a person who asks: What do you do? What is the question about?'), [B('عن مهنتك', 'your job'), B('عما تفعله الآن', 'your actions at this moment'), B('عن خطتك غداً', 'your plan for tomorrow'), B('عما فعلته أمس', 'your work yesterday')], B('المضارع البسيط للعادة والمهنة. ولو أراد الآن لقال What are you doing?', 'The present simple is for habits and jobs. For this moment the question is What are you doing?')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['I need more time.', 'I am needing more time.', 'I needing more time.', 'I am need more time.'], B('need فعل حالة، فيبقى في المضارع البسيط ولو كنت تقصد الآن.', 'need is a state verb, so it stays in the present simple, even for now.')),
    Q(B('This week we ___ from home, but we usually ___ in the office.', 'This week we ___ from home, but we usually ___ in the office.'), ['are working / work', 'work / are working', 'are working / are work', 'working / works'], B('this week مؤقت فنستخدم المستمر، و usually عادة فنستخدم البسيط.', 'this week is for a short time: continuous. usually is a habit: simple.')),
    Q(B('أيّ تقرير standup أفضل؟', 'Which stand-up update is the best?'), ["Yesterday I fixed the menu. Today I'm testing it. No blockers.", 'Yesterday was a very long day, and I had many calls and emails.', "I'm working. Everything is fine. I'm always working hard here.", 'Today I will tell you the full story of the menu from the start.'], B('ثلاث جمل: ما انتهى، وما يجري، وما يعطل. السامع يعرف حالك في عشر ثوانٍ.', 'Three sentences: what is finished, what is happening, and what stops you. The team knows your state in ten seconds.')),
    Q(B('احتجت إلى ثانية لتفكر في اجتماع. ماذا تقول؟', 'You need a second to think in a meeting. You say:'), ['Let me think.', 'Um, um, like, um.', 'I am thinking you.', 'What do you do?'], B('جملة قصيرة ثم صمت ثانية. هذا أوضح من كلمات الملء.', 'A short sentence and then one second of silence. It is clearer than filler words.')),
    T(B('اكتب use بصيغة ing: I am ___ your laptop.', 'Write use in the ing form: I am ___ your laptop.'), ['using'], B('الحرف e في آخر الفعل يسقط قبل ing: using.', 'The e at the end of the verb goes before ing: using.')),
    T(B('أكمل بكلمة واحدة: What ___ you doing?', 'Complete with one word: What ___ you doing?'), ['are'], B('المستمر مع you يحتاج إلى are قبل الفاعل في السؤال.', 'The continuous with you needs are, and in a question it comes before you.')),
    O(B('رتّب تقرير standup:', 'Put the stand-up update in order:'), ['Yesterday I finished the form.', "Today I'm working on the emails.", "I'm waiting for the password from Omar."], B('ابدأ بما انتهى أمس، ثم ما يجري اليوم، ثم ما يعطلك.', 'What is finished, what is happening, and then what stops you.'))
  ]
};
