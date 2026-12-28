const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المستقبل: will و going to', 'The future: will and going to'),
  goal: B('تفرّق بين الخطة والوعد والتوقع، وتعطي موعداً صادقاً لانتهاء عملك.', 'Tell a plan from a promise and a guess, and give an honest time for when your work will be ready.'),
  learn: [
    L(B('will: وعد أو قرار الآن', 'will: a promise or a decision now'),
      B('**will** + الفعل الأصلي، مع كل الأشخاص من دون s ومن دون to:\n- وعد: I**\'ll** send it by five.\n- قرار الآن: The page is down? I**\'ll** check.\n- النفي: **won\'t** = will not.\n- السؤال: **Will** it work on phones?', '**will** + the base verb, the same for everyone, with no s and no to:\n- a promise: I**\'ll** send it by five.\n- a decision now: The page is down? I**\'ll** check.\n- the negative: **won\'t** = will not.\n- the question: **Will** it work on phones?'),
      "I'll send you the link today.\nIt won't take long.",
      B('"I will to check" خطأ. وكذلك "She will checks".', '"I will to check" is wrong. So is "She will checks".')),
    L(B('going to: خطة قررتها من قبل', 'going to: a plan you already made'),
      B('**am / is / are** + going to + الفعل الأصلي:\n- We**\'re going to** launch in March. (قررنا وانتهى)\n- I**\'m not going to** use the old version.\n- **Are** you **going to** test it?\n\nالفرق: قررت الآن؟ will. قررت من قبل؟ going to.', '**am / is / are** + going to + the base verb:\n- We**\'re going to** launch in March. (we already decided)\n- I**\'m not going to** use the old version.\n- **Are** you **going to** test it?\n\nThe difference: you decide now → will. You decided before → going to.'),
      'A: The printer is empty.\nB: I know. I\'m going to buy paper today.   (a plan)\nC: Oh! I\'ll help you.   (a decision now)',
      B('لا تنسَ am أو is أو are: "I going to test" خطأ.', 'Do not forget am, is or are: "I going to test" is wrong.')),
    L(B('التوقع: كن صادقاً في درجة التأكد', 'A guess: be honest about how sure you are'),
      B('من الأكثر تأكداً إلى الأقل:\n- It **will** take two days. (متأكد)\n- It will **probably** take two days. (غالباً)\n- It **might** take two days. (ربما)\n\n**I think** تخفف الجملة أيضاً: I think it will take two days.', 'From very sure to not sure:\n- It **will** take two days.\n- It will **probably** take two days.\n- It **might** take two days. (it is possible)\n\n**I think** also makes it softer: I think it will take two days.'),
      "It'll probably take two days.\nIt might take longer. I'll tell you on Monday.",
      B('probably بعد will وقبل won\'t: It will probably work. / It probably won\'t work.', "probably comes after will, but before won't: It will probably work. / It probably won't work.")),
    L(B('لا will بعد when و if', 'No will after when and if'),
      B('بعد **when, if, before, after, as soon as** استخدم المضارع، ولو كان المعنى مستقبلاً:\n- I\'ll call you **when** the test **finishes**.\n- **If** it **fails**, I\'ll tell you.\n\nكلمة will في الجزء الآخر فقط.', 'After **when, if, before, after, as soon as** use the present, even for the future:\n- I\'ll call you **when** the test **finishes**.\n- **If** it **fails**, I\'ll tell you.\n\nwill goes only in the other part.'),
      "I'll send the report as soon as it is ready.",
      B('"When it will finish, I\'ll call you" خطأ، وهو من أكثر الأخطاء شيوعاً.', '"When it will finish, I\'ll call you" is wrong. It is one of the most common mistakes.')),
    L(B('by أم until؟', 'by or until?'),
      B('- **by** Thursday: في الخميس **أو قبله**. موعد أقصى لشيء يحدث مرة.\n- **until** Thursday: يستمر **حتى** الخميس.\n\nI\'ll finish it by Thursday. / I\'m busy until Thursday.\n\nوإذا كان الموعد غير ممكن فقل ذلك مبكراً: I can\'t finish it by Thursday. I can finish it by Sunday.', '- **by** Thursday: on Thursday **or before it**. It is the last time for one action.\n- **until** Thursday: it continues **up to** Thursday.\n\nI\'ll finish it by Thursday. / I\'m busy until Thursday.\n\nIf a date is not possible, say it early: I can\'t finish it by Thursday. I can finish it by Sunday.'),
      "The page will be ready by noon.\nThe office is closed until Sunday.",
      B('"I will finish it until Thursday" خطأ: الانتهاء يحدث مرة واحدة، فنقول by.', '"I will finish it until Thursday" is wrong: you finish something once, so say by.'))
  ],
  practice: [
    P('اختر will أو going to: قررنا الشهر الماضي: We ___ move to a new office. / الهاتف يرن: I ___ answer it. / خطتك هذا المساء: I ___ study. / زميل يحمل صناديق: I ___ help you.', 'Choose will or going to: You decided last month: We ___ move to a new office. / The phone rings: I ___ answer it. / Your plan for this evening: I ___ study. / A colleague has many boxes: I ___ help you.',
      "We're going to move / I'll answer / I'm going to study / I'll help", "We're going to move / I'll answer / I'm going to study / I'll help"),
    P('اكتب 5 جمل عن خطتك الحقيقية هذا الأسبوع بـ I\'m going to.', "Write 5 sentences about your real plans for this week with I'm going to.",
      'خمسة أفعال بعد going to بشكلها الأصلي، ومع كل جملة وقت: on Monday, tomorrow.', 'Five base verbs after going to, and a time in each sentence: on Monday, tomorrow.'),
    P('خذ 3 أعمال عليك الآن، واكتب عن كل واحد توقعاً صادقاً بـ will أو will probably أو might.', 'Take 3 jobs you have now. For each one write an honest guess with will, will probably or might.',
      'مثل: The page will probably take three hours. إذا كتبت will في الثلاثة فاسأل نفسك: هل أنت متأكد فعلاً؟', 'Like: The page will probably take three hours. If all three have only will, ask yourself: are you really sure?'),
    P('صل الجملتين بـ when أو if: The upload finishes. I\'ll send you the link. / It fails. I\'ll try again. / The manager arrives. We\'ll start.', "Join with when or if: The upload finishes. I'll send you the link. / It fails. I'll try again. / The manager arrives. We'll start.",
      "When the upload finishes, I'll send you the link. / If it fails, I'll try again. / When the manager arrives, we'll start.", "When the upload finishes, I'll send you the link. / If it fails, I'll try again. / When the manager arrives, we'll start."),
    P('اختر by أو until: I\'m on holiday ___ Sunday. / Send it ___ 5 p.m., please. / The shop is open ___ ten. / Can you finish ___ tomorrow?', "Choose by or until: I'm on holiday ___ Sunday. / Send it ___ 5 p.m., please. / The shop is open ___ ten. / Can you finish ___ tomorrow?",
      'until / by / until / by', 'until / by / until / by'),
    P('سجّل وعدين وخطتين وتوقعين بصوتك. انطق I\'ll صوتاً واحداً: «آيل».', "Record two promises, two plans and two guesses. Say I'll as one sound, close to \"aisle\".",
      'في الكلام السريع ستسمع going to قريبة من «غَنَ» (gonna). افهمها، ولا تكتبها في العمل.', 'In fast speech going to sounds like "gonna". Understand it, but do not write it at work.')
  ],
  code: [
    { u: B('وعد بموعد', 'A promise with a time'), p: "I'll ___ by ___." },
    { u: B('توقع صادق', 'An honest guess'), p: "It will probably take ___. If ___, I'll tell you." }
  ],
  words: [
    W('future', 'المستقبل', 'the time after now', 'We use will to talk about the future.'),
    W('tomorrow', 'غداً', 'the day after today', 'I will call you tomorrow.'),
    W('plan', 'خطة', 'what you decide to do later', 'The plan is to launch in March.'),
    W('probably', 'غالباً، على الأرجح', 'when something is almost sure', 'It will probably take two days.'),
    W('might', 'ربما', 'a verb for something that is possible', 'The test might fail.'),
    W('schedule', 'جدول المواعيد', 'a list of times for work or events', 'The launch is on the schedule.'),
    W('reschedule', 'ينقل إلى موعد آخر', 'to move something to another time', 'Can we reschedule the call?'),
    W('postpone', 'يؤجل', 'to do something later than the plan', 'They postponed the launch.'),
    W('available', 'متاح، غير مشغول', 'free to meet or ready to use', 'I am available after noon.')
  ],
  drills: [
    FIX("When it will finish, I'll call you.", ["When it finishes, I'll call you."], [B('هل نستخدم will بعد when؟', 'Do we use will after when?'), B('المضارع مع it: finishes.', 'The present with it: finishes.')]),
    FIX('I going to test the page tomorrow.', ["I'm going to test the page tomorrow.", 'Tomorrow, I am going to test the page.'], [B('ماذا ينقص قبل going؟', 'What is missing before going?')]),
    FIX('I will finish the report until Thursday.', ['I will finish the report by Thursday.'], [B('الانتهاء يحدث مرة أم يستمر؟', 'Does finishing happen once, or does it continue?')]),
    SAY("It'll probably take two days."),
    FREE('سألك زميل: When will the page be ready? اكتب رداً صادقاً في 3 جمل على الأقل: ما الذي ستفعله، ومتى ينتهي بـ by، وماذا ستفعل إذا حدثت مشكلة (جملة فيها If).', 'A colleague asks: When will the page be ready? Write an honest answer in 3 or more sentences: what you are going to do, when it will be ready with by, and what you will do if there is a problem (a sentence with If).',
      "I'm going to finish the page today.\nIt will probably be ready by 5 p.m.\nIf I find a problem, I'll tell you before noon.",
      [RU("\\b(i'm|i am|we're|we are) going to [a-z]+", 'الخطة بـ `I\'m going to`', "The plan, with `I'm going to`"), RU('\\bby (\\d|noon|midnight|tomorrow|today|the end|sunday|monday|tuesday|wednesday|thursday|friday|saturday|next)', 'الموعد بـ `by`', 'The time, with `by`'), RU('\\bif\\b', 'جملة فيها `If`', 'A sentence with `If`'), RU("(will|'ll|won't)\\b", 'فيها `will` أو `\'ll`', "It has `will` or `'ll`"),
        RU("\\b(if|when) (i|you|it|we|they|he|she|there|the \\w+)( will|'ll)\\b", 'لا will بعد If أو When مباشرة', 'No will just after If or When', { not: 1 }), SENT(3)],
      ['It will be ready soon.', "I'm going to finish it today. It will be ready by 5. If I will find a problem, I'll tell you.", "I going to finish it today. It'll be ready by noon. If it fails, I'll tell you."],
      [B('خذ جملة من كل قالب في قسم الكود.', 'Take one sentence from each pattern in the code section.'), B('بعد If استخدم المضارع: If I find.', 'After If use the present: If I find.')])
  ],
  read: [
    R('Cambridge Grammar — Future: will and shall', 'https://dictionary.cambridge.org/grammar/british-grammar/future-will-and-shall', 'اقرأ أمثلة will، واترك shall الآن.', 'Read the examples with will. Leave shall for now.'),
    R('Cambridge Grammar — Future: be going to', 'https://dictionary.cambridge.org/grammar/british-grammar/future-be-going-to-i-am-going-to-work', 'اقرأ أول قسم، وابحث عن كلمة plans.', 'Read the first section and look for the word plans.'),
    R('Perfect English Grammar — Simple future', 'https://www.perfect-english-grammar.com/simple-future.html', 'حل تمريناً واحداً على will.', 'Do one exercise with will.')
  ],
  challenge: B('اكتب توقعاً لثلاثة أعمال هذا الأسبوع مع موعد لكل واحد بـ by. في نهاية الأسبوع قارن: كم توقعاً كان صحيحاً؟', 'Write a guess for three jobs this week, each with a time and by. At the end of the week compare: how many were right?'),
  quiz: [
    Q(B('رن الهاتف الآن وأنت الأقرب إليه. تقول:', 'The phone rings and you are next to it. You say:'), ["I'll answer it.", "I'm going to answered it.", 'I answer it yesterday.', 'I will to answer it.'], B('قرار في هذه اللحظة، فنستخدم will ثم الفعل وحده.', 'It is a decision at this moment, so we use will and the base verb.')),
    Q(B('الخطة مكتوبة منذ شهر: الإطلاق في مايو. تقول:', 'The plan is one month old: launch in May. You say:'), ["We're going to launch in May.", 'We going to launch in May.', "We're going launch in May.", 'We will to launch in May.'], B('خطة قررناها من قبل: are going to ثم الفعل الأصلي.', 'We made the plan before now: are going to and the base verb.')),
    Q(B('لست متأكداً، لكن الفشل ممكن. أيّ جملة تناسب؟', 'You are not sure, but a problem is possible. Which sentence fits?'), ['It might fail.', 'It will fail.', "It won't fail.", 'It failed.'], B('might للاحتمال. أما will و won\'t ففيهما ثقة لا تملكها.', "might is for something possible. will and won't sound sure, and you are not.")),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ["If it rains, we'll work from home.", "If it will rain, we'll work from home.", "If it'll rain, we work from home.", 'If it rain, we will working from home.'], B('بعد If المضارع: rains، و will في الجزء الآخر فقط.', 'After If comes the present: rains. will goes only in the other part.')),
    Q(B('كتب لك مدير: I need it by Monday. متى تسلّم؟', 'Your manager writes: I need it by Monday. When do you send it?'), [B('يوم الاثنين أو قبله', 'on Monday or before it'), B('بعد يوم الاثنين فقط', 'only after Monday'), B('كل يوم حتى الاثنين', 'every day up to Monday'), B('في أيّ وقت يناسبك', 'at any time you like')], B('by تعني أن الاثنين آخر موعد، والتسليم قبله أفضل.', 'by means that Monday is the last day. Before it is fine too.')),
    Q(B('لن تستطيع أن تنتهي يوم الخميس. ماذا تكتب؟', 'You cannot finish by Thursday. What do you write?'), ["I can't finish by Thursday. I can finish by Sunday.", "I'll finish by Thursday, no problem at all.", 'I will write to you again on Friday about it.', 'Thursday is a very bad day for all of us.'], B('تقول الحقيقة مبكراً وتعطي موعداً بديلاً يمكن الاعتماد عليه.', 'You tell the truth early and give another date that people can trust.')),
    T(B('اكتب الصيغة المختصرة من will not بكلمة واحدة.', 'Write the short form of will not in one word.'), ["won't", 'wont'], B('will not تصير won\'t، وشكلها شاذ فاحفظها.', "will not becomes won't. The form is irregular, so learn it by heart.")),
    T(B('أكمل بكلمة واحدة: She is ___ to call you tomorrow. (خطة)', 'Complete with one word: She is ___ to call you tomorrow. (a plan)'), ['going'], B('is قبلها و to بعدها، فالكلمة الناقصة going.', 'There is is before it and to after it, so the missing word is going.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ["I'll", 'send you', 'the link', 'as soon as', 'it is ready.'], B('الوعد أولاً: من، وماذا، ثم as soon as وبعدها المضارع.', 'The promise first, then as soon as with the present after it.'))
  ]
};
