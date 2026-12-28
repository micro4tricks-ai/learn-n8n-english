const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('تقرير التقدم: أربعة أجزاء وأربعة أزمنة', 'The progress report: four parts, four tenses'),
  goal: B('تكتب تقرير تقدم يقرؤه العميل في نصف دقيقة ويعرف منه: أين نحن، وماذا بقي، وماذا تحتاج منه.', 'Write a progress report that a client reads in half a minute, and learns where you are, what is left and what you need.'),
  learn: [
    L(B('القالب', 'The pattern'),
      B('1. **Status**: كلمة واحدة: on track / at risk / behind schedule\n2. **Done** (have + الثالث): We\'ve finished the order form.\n3. **In progress** (المستمر): We\'re testing the payments.\n4. **Next** (going to / will): Next week we\'ll add the emails.\n5. **We need** (المضارع): We need the logo by Thursday.', '1. **Status**: on track / at risk / behind schedule\n2. **Done** (have + the third form): We\'ve finished the order form.\n3. **In progress** (continuous): We\'re testing the payments.\n4. **Next** (going to / will): Next week we\'ll add the emails.\n5. **We need** (present): We need the logo by Thursday.'),
      "Status: on track.\nDone: We've finished the order form and tested 50 orders.\nIn progress: We're building the emails.\nNext: On Sunday we'll start the reports.\nWe need: the logo, by Thursday.",
      B('إذا لم تحتج إلى شيء فاكتب: We need: nothing from you this week. الفراغ يترك العميل قلقاً.', 'If you need nothing, write: We need: nothing from you this week. An empty line makes the client worry.')),
    L(B('الحال بكلمتين', 'The status in two words'),
      B('- **on track**: كما خططنا\n- **ahead of schedule**: أسرع من الخطة\n- **at risk**: قد نتأخر، والسبب معروف\n- **behind schedule**: تأخرنا فعلاً\n\nومع at risk و behind اكتب **السبب** و**ما ستفعله**: We\'re two days behind schedule because the API changed. We\'ll skip the export feature for now.', '- **on track**: as we planned\n- **ahead of schedule**: faster than the plan\n- **at risk**: we can be late, and we know why\n- **behind schedule**: we are late\n\nWith at risk and behind, give the **reason** and **what you will do**: We\'re two days behind schedule because the API changed. We\'ll skip the export feature for now.'),
      "We're on track for 5 March.\nWe're three days behind schedule.",
      B('لا تكتب on track وأنت متأخر. العميل يسامح في تأخير عرفه مبكراً أكثر مما يسامح في مفاجأة.', 'Do not write on track when you are late. Clients accept a delay that they know early much better than a surprise.')),
    L(B('أرقام مكان الصفات', 'Numbers in place of adjectives'),
      B('- ✗ We\'ve done **a lot**.\n- ✓ We\'ve moved **1,200 of 2,000** customers. / **60%** of the customers\n\nوكلمات للمقارنة: **so far**، **left** (بقي)، **out of**:\n- We\'ve tested 8 **out of** 10 pages.\n- There are two pages **left**.', '- ✗ We\'ve done **a lot**.\n- ✓ We\'ve moved **1,200 of 2,000** customers. / **60%** of the customers\n\nUseful words: **so far**, **left**, **out of**:\n- We\'ve tested 8 **out of** 10 pages.\n- There are two pages **left**.'),
      "So far we've migrated 1,200 out of 2,000 customers.\nThere are 800 left.",
      B('لا تكتب 90% done إذا لم تعدّ شيئاً. قل ما انتهى وما بقي بالاسم.', 'Do not write 90% done if you did not count anything. Name what is finished and what is left.')),
    L(B('good أم well؟', 'good or well?'),
      B('- **good** يصف اسماً: good news، a good result\n- **well** يصف فعلاً: It works well. / The meeting went well.\n- بعد is و looks و sounds نستخدم good: The page **looks good**. / That **sounds good**.\n\nوللصحة: I\'m not feeling well today.', '- **good** describes a noun: good news, a good result\n- **well** describes a verb: It works well. / The meeting went well.\n- after is, looks and sounds, we say good: The page **looks good**. / That **sounds good**.\n\nFor your health: I\'m not feeling well today.'),
      'The demo went well.\nThe new design looks good.',
      B('"The project is going good" شائعة في الكلام، وفي الكتابة اكتب: is going well.', '"The project is going good" is common in speech. When you write, use: is going well.')),
    L(B('قل خبراً سيئاً', 'Give bad news'),
      B('1. **الخبر مباشرة**: The launch will be two days late.\n2. **السبب في جملة**، من دون لوم أحد: The payment service has changed its rules.\n3. **ما فعلته**: We\'ve already updated half of the code.\n4. **الموعد الجديد**، وما تحتاجه: The new date is 7 March.\n\nعبارة مفيدة: **I\'m afraid** the page isn\'t ready yet. = للأسف', '1. **the news, directly**: The launch will be two days late.\n2. **the reason in one sentence**, with no blame: The payment service has changed its rules.\n3. **what you did**: We\'ve already updated half of the code.\n4. **the new date**, and what you need: The new date is 7 March.\n\nA useful phrase: **I\'m afraid** the page isn\'t ready yet. It means that you are sorry about the news.'),
      "I'm afraid the launch will be two days late. The payment service has changed its rules. We've already updated half of the code. The new date is 7 March.",
      B('I\'m afraid هنا لا تعني أنك خائف، بل «للأسف».', "I'm afraid does not mean fear here. It is a polite way to start bad news."))
  ],
  practice: [
    P('اكتب تقرير تقدم عن مذاكرتك هذا الأسبوع بالأجزاء الخمسة.', 'Write a progress report about your studies this week with all five parts.',
      "مثل: Status: on track. Done: I've finished four days of week 7. In progress: I'm learning the third forms. Next: I'll take the test on Friday. We need → I need: one more hour every day.", "Like: Status: on track. Done: I've finished four days of week 7. In progress: I'm learning the third forms. Next: I'll take the test on Friday. I need: one more hour every day."),
    P('حوّل إلى أرقام أو أسماء: "We\'ve done a lot of pages." / "Almost everything works." / "It\'s nearly finished."', 'Use numbers or names: "We\'ve done a lot of pages." / "Almost everything works." / "It\'s nearly finished."',
      "مثل: We've finished 7 out of 9 pages. / Sign-in and payments work. The search doesn't work yet. / The report page is left.", "Like: We've finished 7 out of 9 pages. / Sign-in and payments work. The search doesn't work yet. / The report page is left."),
    P('أيّ حال؟ الخطة 10 صفحات اليوم وأنجزت 10. / الخطة 10 وأنجزت 6. / أنجزت كل شيء، لكن مزود الخدمة قد يتأخر. / أنهيت قبل الموعد بيومين.', 'Which status? The plan was 10 pages by today and 10 are done. / The plan was 10 and 6 are done. / All is done, but another company can be late. / You finished two days early.',
      'on track / behind schedule / at risk / ahead of schedule', 'on track / behind schedule / at risk / ahead of schedule'),
    P('good أم well؟ The test went ___. / It was a ___ meeting. / The page looks ___. / He writes ___. / I have ___ news.', 'good or well? The test went ___. / It was a ___ meeting. / The page looks ___. / He writes ___. / I have ___ news.',
      'well / good / good / well / good', 'well / good / good / well / good'),
    P('اكتب خبراً سيئاً لعميل في 4 جمل: صفحة الدفع ستتأخر 3 أيام لأن الاختبار أظهر خطأين.', 'Write bad news for a client in 4 sentences: the payment page will be 3 days late because the tests found two bugs.',
      "I'm afraid the payment page will be three days late. Our tests have found two bugs. We've already fixed one of them. The new date is Thursday, 11 March.", "I'm afraid the payment page will be three days late. Our tests have found two bugs. We've already fixed one of them. The new date is Thursday, 11 March."),
    P('قل تقريرك في أقل من دقيقة كأنك في مكالمة، ثم اسمع: هل قلت الحال في أول 5 ثوانٍ؟', 'Say your report in less than a minute, as on a call. Then listen: did you say the status in the first 5 seconds?',
      'أول كلمات في التسجيل: We\'re on track أو We\'re two days behind.', "The first words of the recording are We're on track, or We're two days behind.")
  ],
  code: [
    { u: B('تقرير تقدم أسبوعي', 'A weekly progress report'), p: "Status: ___.\nDone: We've ___.\nIn progress: We're ___ing ___.\nNext: We'll ___.\nWe need: ___, by ___." },
    { u: B('خبر عن تأخير', 'News about a delay'), p: "I'm afraid ___ will be ___ late.\n(reason) ___.\nWe've already ___.\nThe new date is ___." }
  ],
  words: [
    W('on track', 'يسير كما خُطط له', 'going as planned', "We're on track for Thursday."),
    W('behind schedule', 'متأخر عن الخطة', 'later than the plan', "We're two days behind schedule."),
    W('at risk', 'مهدد بالتأخير أو المشكلة', 'with a chance of a problem', 'The date is at risk.'),
    W('milestone', 'مرحلة مهمة في المشروع', 'an important point in a project', "We've reached the first milestone."),
    W('estimate', 'تقدير؛ يقدّر', 'a careful guess about time or cost', 'My estimate is five days.'),
    W('priority', 'أولوية', 'the most important thing to do first', 'Security is our priority.'),
    W('deliver', 'يسلّم', 'to give the finished work', "We'll deliver the site on 5 March."),
    W('delay', 'تأخير؛ يؤخّر', 'when something happens later than planned', 'There is a two-day delay.')
  ],
  drills: [
    FIX('The demo went good.', ['The demo went well.'], [B('نصف الفعل went. ما الظرف من good؟', 'We describe the verb went. What is the adverb of good?')]),
    FIX('We are two days behind the schedule because the API is changed last week.', ['We are two days behind schedule because the API changed last week.', "We're two days behind schedule because the API changed last week."], [B('عبارة ثابتة من دون the.', 'The fixed phrase has no "the".'), B('last week: الماضي البسيط.', 'last week goes with the past simple.')],
      { task: B('في هذه الجملة خطآن. صحّحهما.', 'There are two mistakes in this sentence. Correct them.') }),
    WRITE("أخبر العميل أن 8 صفحات من 10 انتهى اختبارها. ابدأ بـ We've tested واستخدم out of.", "Tell the client that 8 of the 10 pages are tested. Start with We've tested, and use out of.", ["We've tested 8 out of 10 pages.", "We've tested eight out of ten pages.", 'We have tested 8 out of 10 pages.', 'We have tested eight out of ten pages.', "We've tested 8 pages out of 10.", "We've tested eight pages out of ten."],
      [B('العدد المنجز، ثم out of، ثم العدد كله.', 'The finished number, out of, and then the full number.')]),
    SAY("I'm afraid the report isn't ready yet."),
    FREE('اكتب تقرير تقدم لعميل بخمسة أسطر، كل سطر يبدأ بعنوانه: Status: ثم Done: ثم In progress: ثم Next: ثم We need:.', 'Write a progress report for a client in five lines. Each line starts with its title: Status:, Done:, In progress:, Next:, We need:.',
      "Status: on track.\nDone: We've finished the order form.\nIn progress: We're testing the payments.\nNext: We'll add the emails on Sunday.\nWe need: the logo, by Thursday.",
      [RU('status: ?(we\'re |we are |it\'s )?[^\\n]*(on track|at risk|behind schedule|ahead of schedule)', '`Status:` ثم واحدة من الحالات الأربع', '`Status:` and one of the four states'), RU("done: ?[^\\n]*\\b(we've|we have|i've|i have) (\\w+ )?(\\w+ed|built|made|written|sent|found|set|done|put|chosen|run)\\b", "`Done:` ثم `We've` والتصريف الثالث", "`Done:` and then `We've` with the third form"), RU("in progress: ?[^\\n]*\\b(we're|we are|i'm|i am) (\\w+ )?\\w+ing\\b", "`In progress:` ثم `We're` وفعل بـ ing", "`In progress:` and then `We're` and an ing verb"), RU("next: ?[^\\n]*\\b(we'll|we will|i'll|i will|going to)\\b", "`Next:` ثم `We'll` أو `going to`", "`Next:` and then `We'll` or `going to`"), RU('we need: ?[^\\n]*\\b(by \\w+|nothing)\\b', '`We need:` ثم موعد بـ `by`، أو `nothing`', '`We need:` and then a time with `by`, or `nothing`')],
      ["Status: good.\nDone: We've finished the form.\nIn progress: We're testing.\nNext: We'll add the emails.\nWe need: the logo by Thursday.", "Status: on track.\nDone: We finish the form.\nIn progress: We're testing.\nNext: We'll add the emails.\nWe need: the logo by Thursday.", "Status: on track.\nDone: We've finished the form.\nIn progress: We test the payments.\nNext: We'll add the emails.\nWe need: the logo."],
      [B('القالب الأول في قسم الكود هو الأسطر الخمسة.', 'The first pattern in the code section has the five lines.')])
  ],
  read: [
    R('Cambridge Grammar — Good or well', 'https://dictionary.cambridge.org/grammar/british-grammar/good-or-well', 'صفحة قصيرة. اقرأها كلها.', 'A short page. Read all of it.'),
    R('Atlassian — Incident communication', 'https://www.atlassian.com/incident-management/incident-communication', 'اعمل skim، وابحث عن نصيحة واحدة عن الأخبار السيئة.', 'Skim the page and look for one piece of advice about bad news.'),
    R('n8n — Releases', 'https://github.com/n8n-io/n8n/releases', 'افتح آخر إصدار، وعدّ: كم سطراً تحت Bug Fixes وكم تحت Features؟', 'Open the latest release and count: how many lines are under Bug Fixes and how many under Features?')
  ],
  challenge: B('أرسل تقريراً من خمسة أسطر عن عملك كل أسبوع لمدة شهر، ولو لنفسك. في آخر الشهر اقرأ الأربعة معاً: هل كانت on track صادقة؟', 'Write a five-line report about your work every week for a month, even if only for yourself. At the end, read all four together: was on track always true?'),
  quiz: [
    Q(B('أيّ سطر مناسب تحت Done؟', 'Which line belongs under Done?'), ["We've added the search box.", "We're adding the search box.", "We'll add the search box.", 'We need the search box.'], B('ما انتهى ونتيجته موجودة: have مع التصريف الثالث.', 'It is finished and the result is here: have and the third form.')),
    Q(B('الخطة: التسليم اليوم. والعمل يحتاج إلى يومين آخرين. الحال:', 'The plan was to deliver today, but the work needs two more days. The status is:'), ['behind schedule', 'on track', 'ahead of schedule', 'finished'], B('العمل تأخر عن الخطة فعلاً، فلا يصح أن نكتب on track.', 'You are later than the plan, so on track is not true.')),
    Q(B('أيّ جملة أدق للعميل؟', 'Which sentence is the most exact for a client?'), ["We've moved 300 out of 500 products.", "We've moved really a lot of products.", 'Nearly all of it is OK now, I think.', "The products are going well so far."], B('عدد ما انتهى من العدد كله، فيعرف العميل ما بقي.', 'It gives the finished number and the full number, so the client knows what is left.')),
    Q(B('The meeting went ___.', 'The meeting went ___.'), ['well', 'good', 'nice good', 'goodly'], B('نصف هنا الفعل went لا الاسم، فنحتاج إلى الظرف well.', 'We describe the verb went, so we need the adverb well.')),
    Q(B("I'm afraid we can't open the file. ماذا يعني المتكلم؟", "I'm afraid we can't open the file. What does the speaker mean?"), [B('للأسف لا نستطيع فتحه', 'I am sorry, but we cannot open it'), B('أنا خائف من هذا الملف', 'this file makes me feel fear'), B('لا تفتح الملف أبداً', 'you must never open the file'), B('سنفتحه بعد قليل', 'we will open it soon')], B('I\'m afraid بداية مهذبة لخبر سيئ، وليست عن الخوف.', "I'm afraid is a polite start for bad news. It is not about fear.")),
    Q(B('كيف تبدأ رسالة عن تأخير؟', 'How do you start a message about a delay?'), [B('بالخبر مباشرة ثم السبب', 'with the news, and then the reason'), B('بقصة طويلة عن المشكلة', 'with a long story about the problem'), B('بلوم الشركة الأخرى', 'by blaming the other company'), B('من دون ذكر التأخير', 'without saying that you are late')], B('العميل يحتاج إلى أن يعرف أولاً ماذا تغيّر، ثم لماذا وما الموعد الجديد.', 'The client first needs to know what changed, and then why and what the new date is.')),
    T(B('أكمل بكلمة واحدة: There are three pages ___. (بقيت)', 'Complete with one word: There are three pages ___. (not done yet)'), ['left', 'remaining'], B('left هنا تعني «باقٍ»، وهي تصريف الفعل leave.', 'Here left means not done yet or not used yet. It comes from the verb leave.')),
    T(B("أكمل بكلمة واحدة: We're ___ track for 5 March.", "Complete with one word: We're ___ track for 5 March."), ['on'], B('العبارة ثابتة: on track، أي كما خُطط له.', 'The phrase is fixed: on track, which means as planned.')),
    O(B('رتّب تقرير التقدم:', 'Put the progress report in order:'), ['Status: on track.', "Done: We've finished the form.", "In progress: We're testing the payments.", "Next: We'll add the emails.", 'We need: the logo, by Thursday.'], B('الحال، ثم ما انتهى، ثم ما يجري، ثم القادم، ثم ما نحتاج إليه.', 'The status, what is finished, what is happening, what is next, and what you need.'))
  ]
};
