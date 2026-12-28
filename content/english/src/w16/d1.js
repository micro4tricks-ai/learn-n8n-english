const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('العرض: ماذا ستسلّم، وماذا لن تسلّم', 'The proposal: what you will deliver, and what you will not'),
  goal: B('تكتب عرضاً من صفحة واحدة: المشكلة، والحل، وما سيستلمه العميل، وما هو خارج النطاق، والمدة، والسعر، والخطوة التالية.', 'Write a one-page proposal: the problem, the solution, what the client will receive, what is out of scope, the timeline, the price and the next step.'),
  learn: [
    L(B('سبعة أجزاء في صفحة واحدة', 'Seven parts on one page'),
      B("1. **Problem**: ما الذي يتعب العميل الآن؟\n2. **Solution**: ماذا ستبني، في جملتين؟\n3. **Deliverables**: الأشياء التي سيستلمها، في قائمة.\n4. **Out of scope**: ما لن تفعله.\n5. **Timeline**: متى يبدأ العمل، ومتى ينتهي؟\n6. **Price**: كم، وماذا يشمل؟\n7. **Next step**: شيء واحد يفعله العميل الآن.\n\nالعميل يقرأ أول جزء ليعرف هل فهمته، ثم يقفز إلى السعر. لذلك ابدأ به هو، لا بك أنت.", "1. **Problem**: what is hard for the client now?\n2. **Solution**: what will you build, in two sentences?\n3. **Deliverables**: the things that they will receive, in a list.\n4. **Out of scope**: what you will not do.\n5. **Timeline**: when does the work start, and when does it end?\n6. **Price**: how much, and what is in it?\n7. **Next step**: one thing that the client does now.\n\nClients read the first part to see if you understood them, and then they jump to the price. So start with them, and not with you."),
      'This proposal has seven short parts, and it fits on one page.',
      B('✗ proposition للعرض المكتوب. الكلمة المعتادة لعرض العمل هي proposal.', '✗ proposition for the written document. The usual word for it is proposal.')),
    L(B('المشكلة بكلمات العميل', "The problem in the client's words"),
      B("خذ الكلمات من رسالته، وأضف رقماً قاله هو:\n- **At the moment, your team copies** every order by hand.\n- **This takes** about two hours a day.\n- **As a result, some orders arrive** late.\n- **You need** a way to see new orders at once.\n\nنستخدم المضارع البسيط لأن المشكلة تتكرر كل يوم.\n\n**At the moment** تعني الآن. و **As a result** تعني: ونتيجة لذلك.", "Take the words from their message, and add a number that they gave you:\n- **At the moment, your team copies** every order by hand.\n- **This takes** about two hours a day.\n- **As a result, some orders arrive** late.\n- **You need** a way to see new orders at once.\n\nWe use the present simple because the problem comes back every day.\n\n**At the moment** means now. **As a result** means because of this."),
      'At the moment, your team copies every order by hand. This takes about two hours a day.',
      B('لا تكتب رقماً لم يقله العميل ولم تقسه أنت. اسأل: How long does it take now?', 'Do not write a number that the client did not say and you did not measure. Ask: How long does it take now?')),
    L(B('الحل وما سيستلمه', 'The solution and the deliverables'),
      B("**الحل** جملة بـ will:\n- **We will build** a workflow that sends every new order to your team chat.\n\n**ما سيستلمه** أسماء، لا أفعال:\n- one workflow, tested with your real orders\n- a two-page guide\n- one training call of 45 minutes\n\n**The price includes** two rounds of changes.\n\nاختبار سهل: هل يستطيع العميل أن يضع علامة أمام كل سطر ويقول: وصلني؟ جملة مثل better work لا يمكن أن تصل.", "**The solution** is a sentence with will:\n- **We will build** a workflow that sends every new order to your team chat.\n\n**The deliverables** are nouns, and not verbs:\n- one workflow, tested with your real orders\n- a two-page guide\n- one training call of 45 minutes\n\n**The price includes** two rounds of changes.\n\nAn easy test: can the client tick each line and say that it arrived? A line like better work can never arrive."),
      'We will build one workflow, write a two-page guide and give one training call.',
      B("two-page guide بلا s: عندما يصف الرقمُ الاسمَ يبقى page مفرداً.", 'two-page guide has no s: when the number describes a noun, page stays singular.')),
    L(B('خارج النطاق: جملة تحمي الطرفين', 'Out of scope: a line that protects both sides'),
      B("- **Out of scope:** changes to your website, and data from before January.\n- **This price does not include** hosting.\n- **We assume that** you can give us a test account.\n\nوعندما يأتي طلب جديد في منتصف العمل:\n- **That's outside the current scope, but I'm happy to** price it separately.\n- **We can add it, and it will take** two more days.\n\nهكذا لا تقول لا، ولا تعمل بلا مقابل. وتذكر من الأسبوع 14: الطلبات الصغيرة التي تتجمع اسمها scope creep.", "- **Out of scope:** changes to your website, and data from before January.\n- **This price does not include** hosting.\n- **We assume that** you can give us a test account.\n\nAnd when a new request comes in the middle of the work:\n- **That's outside the current scope, but I'm happy to** price it separately.\n- **We can add it, and it will take** two more days.\n\nSo you do not say no, and you do not work for free. Remember from week 14: small requests that add up are called scope creep."),
      "That's outside the current scope, but I'm happy to price it separately.",
      B('العميل لا يقرأ ما في رأسك. ما لم تكتب أنه خارج النطاق سيظنه داخل السعر.', 'Clients cannot read your mind. If you do not write that something is out, they will think that it is in the price.')),
    L(B('رقم أم كلمة؟', 'Digits or words?'),
      B("قاعدة شائعة في الكتابة العادية: من one إلى nine بالكلمات، ومن 10 بالأرقام.\n\nلكن **الأرقام دائماً** مع:\n- المال: **$1,200**\n- النسبة: **15%**\n- الوقت والقياس: **3 p.m.**، **5 GB**\n- التواريخ: **12 March**\n\nوفي أول الجملة نكتب كلمة: **Twelve** orders arrived late.\n\nفي الإنجليزية الفاصلة للآلاف والنقطة للكسور: **1,250.50**. وبعض اللغات تعكسهما، فانتبه في الأسعار.", "A common rule in normal text: words from one to nine, and digits from 10.\n\nBut **always digits** with:\n- money: **$1,200**\n- percent: **15%**\n- time and measures: **3 p.m.**, **5 GB**\n- dates: **12 March**\n\nAt the start of a sentence we write a word: **Twelve** orders arrived late.\n\nEnglish uses a comma for thousands and a point for the smaller part: **1,250.50**. Some languages do the opposite, so be careful with prices."),
      'The project takes three weeks and costs $1,200.',
      B('ليست قاعدة واحدة للجميع: بعض الشركات تكتب 3 weeks دائماً. المهم أن تثبت على طريقة واحدة.', 'There is no single rule: some companies always write 3 weeks. Choose one way, and use it everywhere.'))
  ],
  practice: [
    P('اكتب المشكلة في ثلاث جمل من هذه الرسالة: "we type the bookings in a sheet, my sister does it, 1 hour every night, sometimes she forgets one".', 'Write the problem in three sentences from this message: "we type the bookings in a sheet, my sister does it, 1 hour every night, sometimes she forgets one".',
      'مثل: At the moment, you type every booking in a sheet by hand. This takes about one hour every night. As a result, some bookings are missing.', 'Like: At the moment, you type every booking in a sheet by hand. This takes about one hour every night. As a result, some bookings are missing.'),
    P('أيّ هذه الأسطر يصلح في Deliverables؟ better communication / one tested workflow / a happy team / a one-page guide', 'Which of these lines can go under Deliverables? better communication / one tested workflow / a happy team / a one-page guide',
      'one tested workflow و a one-page guide. الآخران لا يستطيع أحد أن يستلمهما.', 'one tested workflow and a one-page guide. Nobody can receive the other two.'),
    P('اكتب سطرين تحت Out of scope لمشروع ينقل طلبات متجر إلى جدول.', 'Write two lines under Out of scope for a project that moves the orders of a shop into a sheet.',
      'مثل: Out of scope: changes to the shop website. Orders from before this month.', 'Like: Out of scope: changes to the shop website. Orders from before this month.'),
    P('أصلح: a three-weeks project / The price is include training. / it costs 1.200$ / 12 orders arrived late. (في أول الجملة)', 'Correct these: a three-weeks project / The price is include training. / it costs 1.200$ / 12 orders arrived late. (at the start of a sentence)',
      'a three-week project / The price includes training. / It costs $1,200. / Twelve orders arrived late.', 'a three-week project / The price includes training. / It costs $1,200. / Twelve orders arrived late.'),
    P('العميل: "Can you also fix my logo while you are there?" رد في جملتين بلا كلمة No.', 'The client writes: "Can you also fix my logo while you are there?" Answer in two sentences without the word No.',
      "مثل: That's outside the current scope, but I'm happy to price it separately. Shall I send you a number tomorrow?", "Like: That's outside the current scope, but I'm happy to price it separately. Shall I send you a number tomorrow?"),
    P('اقرأ بصوت عالٍ: $1,200 / 15% / 12 March / 1,250.50', 'Read out loud: $1,200 / 15% / 12 March / 1,250.50',
      'one thousand two hundred dollars / fifteen percent / the twelfth of March (أو March twelfth) / one thousand two hundred and fifty point five', 'one thousand two hundred dollars / fifteen percent / the twelfth of March (or March twelfth) / one thousand two hundred and fifty point five')
  ],
  code: [
    { u: B('عرض من صفحة واحدة', 'A one-page proposal'), p: 'Problem: At the moment, ___. This takes ___.\nSolution: We will build ___.\nDeliverables:\n- ___\n- ___\nOut of scope: ___\nTimeline: ___ weeks, from ___ to ___\nPrice: ___. It includes ___.\nNext step: Reply to this email by ___, and we start on ___.' },
    { u: B('طلب جديد خارج النطاق', 'A new request outside the scope'), p: "That's outside the current scope, but I'm happy to ___. It would take ___." }
  ],
  words: [
    W('proposal', 'عرض عمل مكتوب', 'a document that says what you will do and for how much', 'I will send the proposal tonight.'),
    W('deliverable', 'شيء يستلمه العميل', 'a thing that the client receives', 'The guide is the last deliverable.'),
    W('requirement', 'متطلب', 'a thing that the client needs', 'Speed is the main requirement.'),
    W('include', 'يشمل', 'to have something as a part', 'The price includes training.'),
    W('exclude', 'يستثني', 'to leave something out', 'The price excludes hosting.'),
    W('fixed price', 'سعر ثابت للمشروع كله', 'one price that does not change with the hours', 'We agreed on a fixed price.'),
    W('hourly rate', 'سعر الساعة', 'the money for one hour of work', 'What is your hourly rate?'),
    W('in total', 'المجموع كله', 'with everything counted', 'It is ten hours in total.')
  ],
  drills: [
    FIX('This is a three-weeks project.', ['This is a three-week project.', "It's a three-week project."], [B('الرقم هنا يصف project، فيبقى week مفرداً.', 'The number describes project here, so week stays singular.')]),
    FIX('The price is include two rounds of changes.', ['The price includes two rounds of changes.', 'The price will include two rounds of changes.'], [B('include فعل، فلا يحتاج إلى is قبله. وأضف s مع the price.', 'include is a verb, so it needs no is. Add s after the price.')]),
    WRITE('قل إن السعر لا يشمل الاستضافة. استخدم This price و does not include و hosting.', 'Say that hosting is not in the price. Use This price, does not include and hosting.', ['This price does not include hosting.', "This price doesn't include hosting."],
      [B('This price ثم does not include ثم الشيء.', 'This price, then does not include, and then the thing.')]),
    SAY('We will build one workflow and write a short guide.'),
    FREE('اكتب المشكلة والحل في 4 جمل أو أكثر: ابدأ بـ At the moment، ثم This takes، ثم We will build، ثم جملة بـ include أو includes.', 'Write the problem and the solution in 4 sentences or more: start with At the moment, then This takes, then We will build, and then a sentence with include or includes.',
      'At the moment, your team copies every order by hand. This takes two hours a day. We will build a workflow that sends new orders to your chat. The price includes a short guide.',
      [SENT(4), RU('\\bat the moment, \\w+', '`At the moment` ثم فاصلة', '`At the moment` and a comma'), RU('\\bthis takes\\b', 'كم يأخذ العمل الآن: `This takes`', 'how long it takes now: `This takes`'), RU('\\bwe will build\\b', '`We will build`', '`We will build`'), RU('\\b(does not |doesn\'t )?includes?\\b', 'جملة بـ `include` أو `includes`', 'a sentence with `include` or `includes`'), RU('\\bis includes?\\b', 'بلا `is include`', 'no `is include`', { not: 1 })],
      ['At the moment, you copy orders. This takes two hours. We will build a workflow. The price is include a guide.', 'You copy orders by hand. We will build a workflow. It is fast. The price includes a guide.'],
      [B('القالب الأول في قسم الكود يعطيك أول ثلاث جمل.', 'The first pattern in the code section gives the first three sentences.')])
  ],
  read: [
    R('Asana — Project proposal', 'https://asana.com/resources/project-proposal', 'قارن أجزاء العرض هناك بالأجزاء السبعة هنا.', 'Compare the parts of the proposal there with the seven parts here.'),
    R('Shape Up — Set boundaries', 'https://basecamp.com/shapeup/1.2-chapter-03', 'اقرأ Fixed time, variable scope.', 'Read Fixed time, variable scope.'),
    R('GOV.UK — A to Z style guide', 'https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/', 'ابحث عن numbers، وقارن قاعدتهم بقاعدة هذا اليوم.', 'Look for numbers, and compare their rule with the one from today.')
  ],
  challenge: B('اكتب عرضاً من صفحة واحدة لنفسك: مشكلة حقيقية في بيتك أو عملك، والحل، وسطران خارج النطاق. أعطه لشخص واسأله: ماذا ستستلم بالضبط؟', 'Write a one-page proposal for yourself: a real problem at home or at work, the solution, and two lines out of scope. Give it to somebody and ask: what exactly will you receive?'),
  quiz: [
    Q(B('بماذا يبدأ العرض الجيد؟', 'What does a good proposal start with?'), [B('مشكلة العميل', 'the problem of the client'), B('تاريخ شركتك وكل جوائزها منذ البداية', 'the story of your company and all its prizes'), B('السعر وحده', 'only the price'), B('شروط الدفع', 'the payment terms')], B('العميل يريد أن يعرف أولاً هل فهمت مشكلته أم لا.', 'The client first wants to know if you understood the problem.')),
    Q(B('أيّ سطر يصلح في Deliverables؟', 'Which line can go under Deliverables?'), ['a two-page guide', 'a much better and happier way of working', 'success', 'working hard'], B('شيء واضح يصل إلى العميل، ويستطيع أن يضع أمامه علامة.', 'It is a clear thing that arrives, and the client can tick it.')),
    Q(B('This price ___ hosting. You pay for it separately.', 'This price ___ hosting. You pay for it separately.'), ['does not include', 'is not include', 'not includes', 'does not includes any'], B('النفي: does not ثم الفعل الأصلي، بلا s في آخره.', 'The negative is does not and then the base verb with no s.')),
    Q(B('كلمة At the moment تعني:', 'At the moment means:'), ['now', 'one minute later', 'in the past', 'very fast'], B('نصف بها الوضع الحالي قبل أن يبدأ المشروع.', 'We use it for the situation now, before the project starts.')),
    Q(B('أيّها صحيح؟', 'Which one is correct?'), ['a 45-minute call', 'a 45-minutes call', 'a call of 45-minute', 'a 45 minutes long of call'], B('عندما يصف الرقم اسماً بعده يبقى minute مفرداً.', 'When the number describes the next noun, minute stays singular.')),
    Q(B('كيف نكتب ألفاً ومئتي دولار؟', 'How do we write one thousand two hundred dollars?'), ['$1,200', '1.200$', '$1.200', '1200 $,'], B('العلامة أولاً، والفاصلة للآلاف في الإنجليزية.', 'The sign comes first, and English uses a comma for thousands.')),
    T(B('أكمل بكلمة واحدة: That is outside the current ___ , but I can price it separately.', 'Complete with one word: That is outside the current ___ , but I can price it separately.'), ['scope'], B('كلمة scope هي حدود ما اتفقنا على عمله في المشروع.', 'The scope is the limit of the work that we agreed on.')),
    T(B('أكمل بكلمة واحدة: Copying orders ___ two hours a day.', 'Complete with one word: Copying orders ___ two hours a day.'), ['takes'], B('نقول takes مع الوقت، وأضفنا s لأن الفاعل مفرد.', 'We use takes with time, and the s is there because the subject is singular.')),
    O(B('رتّب العرض:', 'Put the proposal in order:'), ['Problem: orders arrive late', 'Solution: one automatic workflow', 'Price: $1,200', 'Next step: reply by Sunday'], B('المشكلة، ثم الحل، ثم السعر، ثم ما يفعله العميل.', 'The problem, the solution, the price, and then what the client does.'))
  ]
};
