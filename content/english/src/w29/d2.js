const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('الأهداف والحدود', 'Goals and limits'),
  goal: B('تكتب أهدافاً يمكن قياسها، وتقول بوضوح ما لن تفعله، فلا يفاجأ أحد في نهاية المشروع.', 'Write goals that people can measure, and say clearly what you will not do, so that nobody is surprised at the end.'),
  learn: [
    L(B('هدف يمكن قياسه', 'A goal that you can measure'),
      B("الهدف يقول **ما سيتغير**، لا ما ستبنيه:\n\n✗ Use a queue. (هذا حل)\n✗ Make orders more reliable. (كيف نعرف؟)\n✓ **Lose fewer than** 1 order in 1,000 **during** a sale.\n\nقالب:\n**فعل + ماذا + من كم إلى كم + متى**\n- **Reduce** the search time **from** 8 seconds **to under** 2, **by the end of** March.\n- **Cut** manual work **by** 5 hours a week.\n\nأفعال للأهداف: **reduce**، **increase**، **keep** … **under**، **allow** users **to** …، **make it possible to** …\n\nمن هدفين إلى أربعة. عشرة أهداف تعني أنك لم تختر.", "A goal says **what will change**, and not what you will build:\n\n✗ Use a queue. (this is a solution)\n✗ Make orders more reliable. (how will we know?)\n✓ **Lose fewer than** 1 order in 1,000 **during** a sale.\n\nThe form is:\n**verb + what + from how much to how much + when**\n- **Reduce** the search time **from** 8 seconds **to under** 2, **by the end of** March.\n- **Cut** manual work **by** 5 hours a week.\n\nVerbs for goals: **reduce**, **increase**, **keep** … **under**, **allow** users **to** …, **make it possible to** …\n\nTwo to four goals are enough. Ten goals mean that you did not choose."),
      'Reduce the search time from 8 seconds to under 2.',
      B('reduce by 2 ليست reduce to 2. الأولى تنقص ثانيتين، والثانية تصل إلى ثانيتين.', 'reduce by 2 is not reduce to 2. The first takes away two seconds, and the second ends at two.')),
    L(B('كيف سنعرف أننا نجحنا؟', 'How will we know that it worked?'),
      B("لكل هدف **success metric**: رقم ومكان نقرؤه منه.\n\n| Goal | How we measure it | Now | Target |\n|---|---|---|---|\n| Lose fewer orders | orders in the store − orders in n8n | 40 in 1,000 | under 1 in 1,000 |\n| Faster search | time in the logs | 8 s | under 2 s |\n\nجُمل:\n- **We will know that it worked if** no order is lost in the January sale.\n- **We will measure this by** comparing the two lists each night.\n- **If** we still lose orders **after two weeks, we will** go back to this doc.\n\nإن لم تعرف كيف تقيسه، فهو أمنية لا هدف.", "Each goal needs a **success metric**: a number, and the place where we read it.\n\n| Goal | How we measure it | Now | Target |\n|---|---|---|---|\n| Lose fewer orders | orders in the store − orders in n8n | 40 in 1,000 | under 1 in 1,000 |\n| Faster search | time in the logs | 8 s | under 2 s |\n\nUseful sentences:\n- **We will know that it worked if** no order is lost in the January sale.\n- **We will measure this by** comparing the two lists each night.\n- **If** we still lose orders **after two weeks, we will** go back to this doc.\n\nIf you do not know how to measure it, it is a wish and not a goal."),
      'We will know that it worked if no order is lost.',
      B('✗ We will know if it will work. بعد if لا نضع will هنا: if no order is lost.', '✗ We will know that it worked if no order will be lost. There is no will after if: if no order is lost.')),
    L(B('ما لن نفعله', 'What we will not do'),
      B("**Non-goal** شيء معقول وقريب، وقررنا ألا نفعله **الآن**:\n- **We are not going to** redesign the order form.\n- **This doc does not cover** payments.\n- **Stock numbers in real time are out of scope.**\n- **We will leave** the mobile app **for a later phase.**\n\nالـ non-goal الجيد هو ما كان أحدهم **سيتوقعه**:\n✗ Non-goal: The system should not crash. (واضح، ولا ينفع أحداً)\n✓ Non-goal: Old orders. We only fix new ones.\n\nوأضف السبب في كلمات قليلة: … **because** only 2% of orders come from there.", "A **non-goal** is a good idea near your topic that you decided not to do **now**:\n- **We are not going to** redesign the order form.\n- **This doc does not cover** payments.\n- **Stock numbers in real time are out of scope.**\n- **We will leave** the mobile app **for a later phase.**\n\nA good non-goal is something that a person would **expect**:\n✗ Non-goal: The system should not crash. (this is clear, and helps nobody)\n✓ Non-goal: Old orders. We only fix new ones.\n\nGive the reason in a few words: … **because** only 2% of orders come from there."),
      'Payments are out of scope for this phase.',
      B('Non-goal ليس شيئاً سيئاً. هو شيء جيد اخترنا ألا نفعله الآن.', 'A non-goal is not a bad thing. It is a good thing that we chose not to do now.')),
    L(B('الآن أم لاحقاً؟', 'Now, or later?'),
      B("عندما يطلب أحدهم إضافة، لا تقل لا فقط. قسّم العمل إلى مراحل:\n\n**Phase 1** (by 15 January): the queue and one alert\n**Phase 2** (February): a page that shows the waiting orders\n**Later / maybe:** a mobile app\n\nجُمل:\n- **That's a good idea. Could we do it in phase two?**\n- **I'd like to defer** that **until** we have real numbers.\n- **The minimum that we need for January is** …\n- **It's a nice-to-have, not a must-have.**\n\nالمرحلة الأولى يجب أن تنفع **وحدها**، حتى لو لم تأت الثانية أبداً.", "When somebody asks for one more thing, do not only say no. Divide the work into phases:\n\n**Phase 1** (by 15 January): the queue and one alert\n**Phase 2** (February): a page that shows the waiting orders\n**Later / maybe:** a mobile app\n\nUseful sentences:\n- **That's a good idea. Could we do it in phase two?**\n- **I'd like to defer** that **until** we have real numbers.\n- **The minimum that we need for January is** …\n- **It's a nice-to-have, not a must-have.**\n\nThe first phase must be useful **alone**, even if the second one never comes."),
      "That's a good idea. Could we do it in phase two?",
      B('✗ until we will have numbers. ✓ until we have numbers. بعد until لا will.', '✗ until we will have numbers. ✓ until we have numbers. There is no will after until.')),
    L(B('على ماذا نعتمد؟', 'What does the plan need?'),
      B("خطتك تفترض أشياء موجودة. اكتبها:\n- **We assume that** the test server is already **in place**.\n- **This depends on** the store team: they have to turn on retries.\n- **We can't start until** we have the API key.\n- **It has to work with** the free plan.\n\nوميّز بين اثنين:\n- **constraint** = حدّ لا نستطيع تغييره: We have only two weeks.\n- **preference** = نفضّله، ويمكن أن نتركه: We would like to use Postgres.\n\nعندما تكتب ما تفضّله كأنه حدّ، تمنع الفريق من رؤية حل أفضل.", "Your plan needs some things to be there. Write them:\n- **We assume that** the test server is already **in place**.\n- **This depends on** the store team: they have to turn on retries.\n- **We can't start until** we have the API key.\n- **It has to work with** the free plan.\n\nThere are two different kinds:\n- a **constraint** is a limit that we cannot change: We have only two weeks.\n- a **preference** is what we like, but we can live without it: We would like to use Postgres.\n\nIf you write a preference as a constraint, the team may never see a better solution."),
      'This depends on the store team.',
      B('✗ It depends of the team. ✓ It depends on the team.', '✗ It depends of the team. ✓ It depends on the team.'))
  ],
  practice: [
    P('هدف أم حل؟ Use Redis. / Answer clients in under one hour. / Build a dashboard. / Cut the monthly cost by $20.', 'A goal or a solution? Use Redis. / Answer clients in under one hour. / Build a dashboard. / Cut the monthly cost by $20.',
      'حل / هدف / حل / هدف', 'a solution / a goal / a solution / a goal'),
    P('اجعله قابلاً للقياس: Make the page faster. / Have happier clients.', 'Make it possible to measure: Make the page faster. / Have happier clients.',
      'مثل: Load the page in under 2 seconds. / Get fewer than 5 complaints a month.', 'For example: Load the page in under 2 seconds. / Get fewer than 5 complaints a month.'),
    P('by أم to؟ اليوم 10 أخطاء، ونريد 4. Reduce the errors ___ 4. / Reduce the errors ___ 6.', 'by or to? Today there are 10 errors, and we want 4. Reduce the errors ___ 4. / Reduce the errors ___ 6.',
      'to / by', 'to / by'),
    P('أيّ non-goal ينفع القارئ في وثيقة عن تنبيه الطلبات؟ «No bugs» / «Alerts for returned orders» / «Not using a bad design»', 'In a doc about order alerts, which non-goal helps the reader? «No bugs» / «Alerts for returned orders» / «Not using a bad design»',
      'الثاني: شيء قد يتوقعه القارئ.', 'The second: a reader could expect it.'),
    P('اكتب هدفين واثنين من الـ non-goals للمشكلة التي اخترتها أمس، مع جدول القياس.', 'Write two goals and two non-goals for the problem that you chose yesterday, with the table of how you measure them.',
      'لكل هدف رقم الآن ورقم مطلوب ومكان القياس.', 'Each goal has a number for today, a target, and where you measure it.'),
    P('قسّم المشروع مرحلتين. هل تنفع الأولى وحدها؟', 'Divide the project into two phases. Is the first one useful alone?',
      'اكتب جملة: After phase one, people can …', 'Write a sentence: After phase one, people can …')
  ],
  code: [
    { u: B('الأهداف وما لن نفعله', 'Goals and non-goals'), p: '## Goals\n1. Reduce ___ from ___ to under ___ , by ___ .\n2. Allow ___ to ___ .\n\n## Non-goals\n- ___ , because ___ .\n- This doc does not cover ___ .' },
    { u: B('المراحل والافتراضات', 'Phases and what we assume'), p: '## Phases\nPhase 1 (by ___ ): ___\nPhase 2 ( ___ ): ___\nLater, maybe: ___\n\n## We assume that\n- ___ is already in place.\n- ___ . (to check: ___ , by ___ )' }
  ],
  words: [
    W('goal', 'هدف', 'what you want to change', 'Our goal is to lose no orders.'),
    W('non-goal', 'ما لن نفعله الآن', 'a good thing that you decided not to do now', 'The mobile app is a non-goal.'),
    W('success metric', 'مقياس النجاح', 'the number that shows if it worked', 'What is the success metric?'),
    W('out of scope', 'خارج النطاق', 'not part of this work', 'Payments are out of scope.'),
    W('defer', 'يؤجل إلى وقت لاحق', 'to decide to do it later', 'We deferred the app to phase two.'),
    W('measurable', 'يمكن قياسه', 'you can put a number on it', 'A good goal is measurable.'),
    W('phase', 'مرحلة', 'one part of a long plan', 'Phase one ends in January.'),
    W('in place', 'موجود وجاهز', 'there, and ready to use', 'The test server is in place.')
  ],
  drills: [
    SAY('We will know that it worked if no order is lost.'),
    FIX('It depends of the store team.', ['It depends on the store team.'], [B('انظر إلى الكلمة بعد depends.', 'Look at the word after depends.')]),
    FIX("Let's wait until we will have real numbers.", ["Let's wait until we have real numbers.", 'Let us wait until we have real numbers.'], [B('بعد until لا نستعمل will.', 'We do not use will after until.')]),
    WRITE('كان وقت البحث 8 ثوان، وتريده ثانيتين. اكتب الهدف: (استعمل: reduce / the search time / from … to … / seconds)', 'The search time is 8 seconds, and you want 2. Write the goal: (use: reduce / the search time / from … to … / seconds)', ['Reduce the search time from 8 to 2 seconds.', 'Reduce the search time from 8 seconds to 2 seconds.', 'Reduce the search time from 8 seconds to 2.', 'Reduce the search time from eight to two seconds.', 'Reduce the search time from eight seconds to two seconds.', 'Reduce the search time from eight seconds to two.'], [B('from للرقم القديم و to للجديد.', 'from is for the old number, and to for the new one.')]),
    FREE('اكتب هدفاً يمكن قياسه مع رقم وموعد، ثم non-goal مع out of scope أو does not cover، ثم السبب مع because.', 'Write a goal with a number and a date, then a non-goal with out of scope or does not cover, and the reason with because.',
      'We want to reduce lost orders from 40 to under 1 in 1,000, by the end of January. Payments are out of scope, because only a few clients pay online.',
      [RU('\\b(reduce|increase|cut|keep|lose|answer|load|get|allow|save|send)\\b', 'فعل للهدف', 'a verb for the goal'), RU('\\d', 'رقم', 'a number'), RU('\\b(by|before|in) (the end of|january|february|march|april|may|june|july|august|september|october|november|december|\\d+|next|two|three|four)', 'موعد', 'a date'), RU('\\b(out of scope|(does not|doesn\'t|will not|won\'t) cover|not going to)\\b', 'ما لن تفعله', 'what you will not do'), RU('\\bbecause\\b', 'السبب', 'the reason'), SENT(2)],
      ['We want to make orders better by the end of January. Payments are out of scope, because it is hard.', 'Reduce lost orders from 40 to 1 by the end of January. We use a queue.'],
      [B('ابدأ بـ We want to reduce … from … to …', 'Start with We want to reduce … from … to …')])
  ],
  read: [
    R('Industrial Empathy — Design docs at Google', 'https://www.industrialempathy.com/posts/design-docs-at-google/', 'اقرأ اليوم جزء Goals and non-goals: لماذا «لن يتعطل النظام» ليس non-goal؟', 'Today, read Goals and non-goals: why is «the system should not crash» not a non-goal?')
  ],
  challenge: B('اختر تطبيقاً تستعمله كل يوم، وخمّن ثلاثة non-goals اختارها أصحابه: أشياء جيدة، ولكنهم لا يفعلونها. اكتب لكل واحد سبباً محتملاً مع probably because.', 'Choose an app that you use every day, and guess three of its non-goals: good things that its makers do not do. For each one, write a possible reason with probably because.'),
  quiz: [
    Q(B('أيّ هدف يمكن قياسه؟', 'Which goal can you measure?'), ['Answer every client within one hour.', 'Give our clients a much better experience.', 'Be the best.', 'Use modern tools.'], B('فيه وقت محدد نستطيع أن نقرأه من السجلات كل يوم.', 'It has an exact time, and we can read it in the logs.')),
    Q(B('كانت 10 أخطاء، وصارت 7. نقول: Errors fell ___ 3.', 'There were 10 errors, and now there are 7. We say: Errors fell ___ 3.'), ['by', 'to', 'from', 'at'], B('الفرق ثلاثة، ولو كتبنا to لصار الباقي ثلاثة.', 'The change is three. With to, only three would be left.')),
    Q(B('أيّ non-goal ينفع القارئ؟', 'Which non-goal helps the reader?'), ['We will not move old orders in this phase.', 'We will not write bad code or make mistakes.', 'The app will not explode.', 'We will not be slow.'], B('قد يتوقع أحدهم نقل الطلبات القديمة، فالجملة تمنع المفاجأة.', 'Somebody could expect the old orders to move, so this helps.')),
    Q(B('We only have two weeks, and we cannot change that. هذا:', 'We only have two weeks, and we cannot change that. This is:'), ['a constraint', 'a preference', 'a success metric', 'a non-goal'], B('هو حدّ لا نستطيع تغييره، وليس شيئاً نفضّله فقط.', 'It is a limit that we cannot change, and not only what we like.')),
    Q(B('عميل يطلب شيئاً جديداً في منتصف المرحلة الأولى. تكتب:', 'A client asks for a new thing in the middle of phase one. You write:'), ['Good idea. Could we do it in phase two?', 'No. You should have told us this last month.', 'OK, no problem, we will add everything.', '(no answer)'], B('تحترم الفكرة، وتحمي موعد المرحلة الأولى أيضاً.', 'It respects the idea, and it keeps the date of phase one safe.')),
    Q(B("We can't start until we ___ the API key.", "We can't start until we ___ the API key."), ['have', 'will have', 'had', 'having'], B('بعد until نستعمل المضارع البسيط ولو كان الكلام عن المستقبل.', 'After until, we use the present, even for the future.')),
    T(B('أكمل بكلمة واحدة: Payments are out of ___ .', 'Complete with one word: Payments are out of ___ .'), ['scope'], B('out of scope تعني أنه ليس جزءاً من هذا العمل.', 'out of scope means that it is not part of this work.')),
    T(B('أكمل بكلمة واحدة: This depends ___ the store team.', 'Complete with one word: This depends ___ the store team.'), ['on', 'upon'], B('depend يأتي معه on دائماً، وليس of ولا from.', 'depend always comes with on, and never with of or from.')),
    O(B('رتّب من الهدف إلى الحكم:', 'Put these in order, from the goal to the check:'), ['We want to lose fewer orders.', 'Today we lose 40 in 1,000.', 'Our target is under 1 in 1,000.', 'We will compare the two lists each night.'], B('الهدف، ثم الرقم الحالي، ثم المطلوب، ثم كيف نقيس.', 'The goal, the number today, the target, and how we measure it.'))
  ]
};
