const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الـ stand-up وكلمات Scrum', 'The stand-up and Scrum words'),
  goal: B('تعطي تحديثاً منطوقاً في أقل من دقيقة، وتفهم كلمات Scrum في إعلانات الوظائف والاجتماعات، وتقارن بين الماضي والآن بـ used to.', 'Give a spoken update in under a minute, understand the Scrum words in job ads and meetings, and compare the past with now by using used to.'),
  learn: [
    L(B('ثلاثة أسطر في أقل من دقيقة', 'Three lines in under a minute'),
      B("1. **ما انتهى** (ماضٍ): Yesterday I **finished** the login page.\n2. **اليوم** (خطة): Today **I'm going to** test it on mobile.\n3. **ما يوقفني**: I'm **blocked by** the missing key. / No blockers.\n\nالاجتماع قصير، فلا تحل المشكلة فيه:\n- **Can we talk about it after the stand-up?**\n\nتكلم للفريق، لا للمدير وحده.", "1. **what is done** (past): Yesterday I **finished** the login page.\n2. **today** (plan): Today **I'm going to** test it on mobile.\n3. **what stops me**: I'm **blocked by** the missing key. / No blockers.\n\nThe meeting is short, so do not solve the problem in it:\n- **Can we talk about it after the stand-up?**\n\nSpeak to the team, and not only to the manager."),
      "Yesterday I finished the login page. Today I'm going to test it on mobile. No blockers.",
      B('✗ Yesterday I was working on some stuff. قل ما تغيّر: I finished two of the four forms.', '✗ Yesterday I was working on some stuff. Say what changed: I finished two of the four forms.')),
    L(B('قل النتيجة لا قائمة المهام', 'Say the result, and not a list of tasks'),
      B("| ضعيف | أوضح |\n|---|---|\n| I had three meetings. | We agreed on the new price page. |\n| I worked on the bug. | I found the cause of the bug. |\n| I'll continue. | I'll finish the tests by noon. |\n\nوإذا لم يتقدم العمل فقل ذلك ببساطة:\n- **I didn't get to** the emails yesterday. I'll do them today.\n- **It's taking longer than** I expected.", "| Weak | Clearer |\n|---|---|\n| I had three meetings. | We agreed on the new price page. |\n| I worked on the bug. | I found the cause of the bug. |\n| I'll continue. | I'll finish the tests by noon. |\n\nIf the work did not move, just say so:\n- **I didn't get to** the emails yesterday. I'll do them today.\n- **It's taking longer than** I expected."),
      "I didn't get to the emails yesterday. I'll finish them by noon.",
      B("I didn't get to it تعني لم أجد وقتاً له، ولا تعني لم أصل إلى مكان.", "I didn't get to it means that I had no time for it. It is not about a place.")),
    L(B('كلمات Scrum من مصدرها', 'Scrum words from the source'),
      B("**Agile**: نعمل على خطوات قصيرة، ونغيّر الخطة عندما نتعلم. و**Scrum** إطار واحد لذلك. حسب دليل Scrum:\n- **sprint**: مدة ثابتة، شهر أو أقل.\n- **product backlog**: قائمة مرتبة بكل ما قد يحتاجه المنتج.\n- **product owner**: من يرتب القائمة حسب الأهمية.\n- **daily scrum**: ربع ساعة كل يوم.\n- **retrospective**: في آخر الـ sprint: كيف نعمل أفضل؟\n\n**Waterfall** عكس ذلك: كل المراحل بالترتيب، مرة واحدة.", "**Agile**: we work in short steps, and change the plan when we learn something. **Scrum** is one way to do it. The Scrum Guide says:\n- **sprint**: a fixed length of one month or less.\n- **product backlog**: an ordered list of what the product may need.\n- **product owner**: the person who puts the list in order.\n- **daily scrum**: 15 minutes every day.\n- **retrospective**: at the end of the sprint: how can we work better?\n\n**Waterfall** is the other way: all the steps in order, one time."),
      'The product owner moved this story to the top of the backlog.',
      B('الأسئلة الثلاثة مشهورة، لكن دليل Scrum لعام 2020 لا يفرضها. كل فريق يختار شكله.', 'The three questions are famous, but the 2020 Scrum Guide does not ask for them. Each team chooses its own form.')),
    L(B('story points و velocity', 'story points and velocity'),
      B("ليستا في دليل Scrum، لكن فرقاً كثيرة تستخدمهما:\n- **story point**: رقم يقارن حجم المهام بعضها ببعض، وليس عدد ساعات.\n- **velocity**: كم نقطة ينهيها الفريق عادة في sprint.\n\n- This story is **a five**.\n- Our velocity is **about** 30 points.\n- We finished 28 **out of** 32 points.\n\nنقاط فريقين لا تُقارن: كل فريق له مقياسه.", "They are not in the Scrum Guide, but many teams use them:\n- **story point**: a number that compares the size of tasks. It is not a number of hours.\n- **velocity**: how many points the team usually finishes in a sprint.\n\n- This story is **a five**.\n- Our velocity is **about** 30 points.\n- We finished 28 **out of** 32 points.\n\nDo not compare the points of two teams: each team has its own scale."),
      'We finished 28 out of 32 points in this sprint.',
      B('قل points لا hours. من يسمع hours سيحولها إلى موعد وعدت به.', 'Say points, and not hours. People will turn hours into a date that you promised.')),
    L(B('used to: كان كذلك ولم يعد', 'used to: true before, not now'),
      B("- We **used to have** a one-hour meeting every day. (انتهى)\n- We **didn't use to** write tests.\n- **Did you use to** work with Java?\n\nفي النفي والسؤال: use بلا d، لأن did أخذت الماضي.\n\nلا تخلط:\n- I **used to work** at night. (عادة قديمة)\n- I'm **used to working** at night. (متعوّد عليه الآن)", "- We **used to have** a one-hour meeting every day. (not now)\n- We **didn't use to** write tests.\n- **Did you use to** work with Java?\n\nIn negatives and questions we write use with no d, because did is already in the past.\n\nDo not mix these:\n- I **used to work** at night. (an old habit)\n- I'm **used to working** at night. (it is normal for me now)"),
      'We used to meet for an hour every day. Now we write a short update.',
      B('لمرة واحدة في الماضي لا نستخدم used to: I visited the office last week.', 'For one time in the past we do not use used to: I visited the office last week.'))
  ],
  practice: [
    P('قل تحديثك الآن بصوت عالٍ في أقل من 60 ثانية: ما انتهى، واليوم، وما يوقفك. سجّله.', 'Say your update out loud now in under 60 seconds: what is done, today, and what stops you. Record it.',
      "مثل: Yesterday I finished week 13. Today I'm going to write an agenda and practise my update. No blockers.", "Like: Yesterday I finished week 13. Today I'm going to write an agenda and practise my update. No blockers."),
    P("اجعلها نتيجة: I worked on the search. / I had a call with the client. / I'll continue with the tests.", "Turn these into results: I worked on the search. / I had a call with the client. / I'll continue with the tests.",
      "مثل: The search now finds Arabic names. / The client approved the first design. / I'll finish the last three tests today.", "Like: The search now finds Arabic names. / The client approved the first design. / I'll finish the last three tests today."),
    P('ما الكلمة؟ قائمة مرتبة بالعمل / من يرتبها / مدة ثابتة للعمل / اجتماع: كيف نعمل أفضل؟', 'What is the word? an ordered list of work / the person who orders it / a fixed length of time for work / a meeting: how can we work better?',
      'product backlog / product owner / sprint / retrospective', 'product backlog / product owner / sprint / retrospective'),
    P("أكمل بـ used to أو use to: We ___ send files by email. / Did they ___ test by hand? / I didn't ___ like meetings.", "Complete with used to or use to: We ___ send files by email. / Did they ___ test by hand? / I didn't ___ like meetings.",
      'used to / use to / use to', 'used to / use to / use to'),
    P('عادة قديمة أم متعوّد الآن؟ "I used to wake up at five." / "I\'m used to waking up at five."', 'An old habit, or normal now? "I used to wake up at five." / "I\'m used to waking up at five."',
      'الأولى عادة انتهت. والثانية أمر عادي عندي الآن.', 'The first is an old habit that stopped. The second is normal for me now.'),
    P('زميلك بدأ يشرح مشكلة طويلة في الـ stand-up. ماذا تقول بلطف؟', 'A colleague starts to explain a long problem in the stand-up. What do you say, in a friendly way?',
      'مثل: This is important. Can we talk about it right after the stand-up? Who needs to stay?', 'Like: This is important. Can we talk about it right after the stand-up? Who needs to stay?')
  ],
  code: [
    { u: B('الـ stand-up', 'The stand-up'), p: "Yesterday I ___ed ___.\nToday I'm going to ___.\nI'm blocked by ___. / No blockers." },
    { u: B('قبل والآن', 'Before and now'), p: 'We used to ___. Now we ___.' }
  ],
  words: [
    W('agile', 'أسلوب عمل بخطوات قصيرة وخطة تتغير', 'a way to work in short steps and change the plan', 'We work in an agile way.'),
    W('scrum', 'إطار عمل مشهور للفرق', 'a popular way to organize agile teams', 'Our team uses Scrum.'),
    W('sprint', 'مدة عمل ثابتة، شهر أو أقل', 'a fixed time for work, one month or less', 'The sprint ends on Thursday.'),
    W('backlog', 'قائمة الأعمال المنتظرة', 'an ordered list of work to do', 'Add it to the backlog.'),
    W('product owner', 'مسؤول المنتج', 'the person who decides what comes first', 'Ask the product owner about this story.'),
    W('velocity', 'ما ينجزه الفريق عادة في sprint', 'how much a team usually finishes in a sprint', 'Our velocity went up.'),
    W('waterfall', 'العمل على مراحل متتالية', 'a way to work with all steps in order', 'The old project was waterfall.'),
    W('blocker', 'ما يوقف العمل', 'a problem that stops your work', 'The missing key is a blocker.')
  ],
  drills: [
    FIX('We use to have long meetings, but now they are short.', ['We used to have long meetings, but now they are short.'], [B('جملة مثبتة عن الماضي: ماذا ينقص use؟', 'It is a positive sentence about the past: what does use need?')]),
    FIX("Yesterday I finish the login page, and today I'm going to testing it.", ["Yesterday I finished the login page, and today I'm going to test it.", 'Yesterday I finished the login page, and today I am going to test it.'], [B('Yesterday تحتاج إلى الماضي، وبعد going to الفعل الأصلي.', 'Yesterday needs the past, and after going to we use the base verb.')]),
    WRITE("قل بالإنجليزية إن المفتاح الناقص يوقفك. ابدأ بـ I'm واستخدم blocked و the missing key.", "Say that you cannot work because a key is missing. Start with I'm, and use blocked and the missing key.", ["I'm blocked by the missing key.", 'I am blocked by the missing key.'],
      [B('مبني للمجهول: blocked ثم by.', 'It is a passive: blocked, and then by.')]),
    SAY('Can we talk about it after the stand-up?'),
    FREE("اكتب تحديث stand-up في 3 جمل أو أكثر: Yesterday مع فعل ماضٍ، و Today I'm going to، وما يوقفك بـ blocked أو No blockers.", "Write a stand-up update in 3 sentences or more: Yesterday with a past verb, Today I'm going to, and what stops you with blocked or No blockers.",
      "Yesterday I finished the login page. Today I'm going to test it on mobile. I'm blocked by the missing key.",
      [SENT(3), RU("\\byesterday,? (i|we) (didn't |did not )?(\\w+ed|made|sent|built|found|wrote|fixed|got|put|set|met|did|had|began|started|get)\\b", '`Yesterday I` مع فعل ماضٍ', '`Yesterday I` with a past verb'), RU("\\btoday,? (i'm|i am|we're|we are) going to \\w+", "`Today I'm going to`", "`Today I'm going to`"), RU("\\b(blocked|no blockers)\\b", '`blocked` أو `No blockers`', '`blocked` or `No blockers`')],
      ["Yesterday I finish the login page. Today I'm going to test it. No blockers.", 'Yesterday I finished the login page. Today I test it. No blockers.'],
      [B('القالب الأول في قسم الكود هو التحديث كله.', 'The first pattern in the code section is the full update.')])
  ],
  read: [
    R('The 2020 Scrum Guide', 'https://scrumguides.org/scrum-guide.html', 'اقرأ قسمي The Sprint و Daily Scrum فقط. كلمات قليلة ودقيقة.', 'Read only the parts The Sprint and Daily Scrum. The words are few and exact.'),
    R('Atlassian — Stand-ups', 'https://www.atlassian.com/agile/scrum/standups', 'اعمل scan للعناوين، ثم اقرأ شكل الاجتماع ومدته.', 'Scan the headings, and then read about the form and the length.'),
    R('Cambridge Grammar — Used to', 'https://dictionary.cambridge.org/grammar/british-grammar/used-to', 'اقرأ النفي والسؤال، ثم Used to or be used to?', 'Read the negative and the questions, and then Used to or be used to?')
  ],
  challenge: B('خمسة أيام متتالية: سجّل تحديثاً منطوقاً أقل من دقيقة. استمع إلى الأول والخامس. ما الذي تحسّن؟', 'For five days, record a spoken update in under a minute. Listen to the first and the fifth. What is better?'),
  quiz: [
    Q(B('أيّ تحديث أوضح؟', 'Which update is the clearest?'), ['I fixed the date bug, and I tested it on two phones.', 'I was working on many different things all day long.', 'I was busy.', 'Same as yesterday.'], B('يقول نتيجتين محددتين يستطيع الفريق أن يبني عليهما.', 'It gives two exact results that the team can use.')),
    Q(B('Today I ___ the emails.', 'Today I ___ the emails.'), ["'m going to write", "'m going to writing", 'going write', 'wrote tomorrow'], B('going to وبعدها الفعل الأصلي write للخطة.', 'We use going to and the base verb write for a plan.')),
    Q(B('من يرتب الـ product backlog حسب دليل Scrum؟', 'Who puts the product backlog in order, in the Scrum Guide?'), ['the product owner', 'the newest developer on the team', 'the client, by email', 'nobody'], B('مسؤول المنتج يقرر ما الأهم وما يأتي أولاً.', 'The product owner decides what matters most and what comes first.')),
    Q(B('كم يستمر الـ sprint؟', 'How long is a sprint?'), [B('مدة ثابتة، شهر أو أقل', 'a fixed time of one month or less'), B('إلى أن تنتهي كل المهام مهما طال الوقت', 'until all the tasks are finished, with no limit'), B('يوم واحد دائماً', 'always one day'), B('سنة', 'one year')], B('المدة ثابتة، وكثير من الفرق تختار أسبوعين.', 'The length is fixed, and many teams choose two weeks.')),
    Q(B('We ___ release once a year. Now we release every week.', 'We ___ release once a year. Now we release every week.'), ['used to', 'use to', 'are used to', 'used'], B('عادة قديمة انتهت: used to مع الفعل الأصلي.', 'It is an old habit that stopped: used to and the base verb.')),
    Q(B("I'm used to ___ in noisy offices.", "I'm used to ___ in noisy offices."), ['working', 'work', 'worked', 'be work'], B("العبارة I'm used to معناها متعوّد، وبعدها ing.", "I'm used to means that it is normal for me, and it takes ing.")),
    T(B("أكمل بكلمة واحدة: Did you ___ to work in a bank?", "Complete with one word: Did you ___ to work in a bank?"), ['use'], B('كلمة did أخذت الماضي، فنكتب use بلا حرف d.', 'did is already in the past, so we write use with no d.')),
    T(B("أكمل بكلمة واحدة: I'm blocked ___ a missing password.", "Complete with one word: I'm blocked ___ a missing password."), ['by'], B('blocked by: السبب الذي يوقفني يأتي بعد by.', 'blocked by: the thing that stops me comes after by.')),
    O(B('رتّب الـ stand-up:', 'Put the stand-up in order:'), ['Yesterday I finished the form.', "Today I'm going to connect it to the database.", "I'm blocked by the missing password.", 'Lina, can we talk after this?'], B('ما انتهى، ثم اليوم، ثم ما يوقفني، ثم طلب المساعدة.', 'What is done, today, what stops me, and then who can help.'))
  ]
};
