const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المواعيد، وكيف تقول لا', 'Deadlines, and how to say no'),
  goal: B('تعد بموعد تستطيع أن تفي به، وترد على موعد ضيق، وتقول لا مع بديل، وتخبر عن التأخير مبكراً، وتسلّم مهمة لغيرك بوضوح.', 'Promise a date that you can keep, answer a deadline that is too short, say no with another option, tell people early about a delay, and hand a task to somebody else clearly.'),
  learn: [
    L(B('by و until و within و in', 'by, until, within and in'),
      B("- **by** Thursday: في الخميس أو قبله. I'll send it **by** Thursday.\n- **until** Thursday: يستمر حتى الخميس. The test server is open **until** Thursday.\n- **within** two days: في أي وقت قبل انتهاء يومين.\n- **in** two days: بعد يومين من الآن.\n\nاسأل نفسك: هل هو شيء يحدث **مرة واحدة** قبل الموعد؟ إذن by. هل هو شيء **يستمر**؟ إذن until.\n\nويحسن أن تكتب اليوم والساعة والمنطقة: **by 3 p.m. on Thursday, Cairo time**.", "- **by** Thursday: on Thursday or before. I'll send it **by** Thursday.\n- **until** Thursday: it goes on and stops on Thursday. The test server is open **until** Thursday.\n- **within** two days: at any time before two days are over.\n- **in** two days: two days from now.\n\nAsk yourself: is it something that happens **once** before the time? Then by. Does it **go on**? Then until.\n\nIt is a good idea to write the day, the hour and the zone: **by 3 p.m. on Thursday, Cairo time**."),
      "I'll send the first version by 3 p.m. on Thursday.",
      B("✗ I'll finish it until Thursday. الانتهاء يحدث مرة واحدة: by Thursday.", "✗ I'll finish it until Thursday. Finishing happens once: by Thursday.")),
    L(B('وعد تستطيع أن تفي به', 'A promise that you can keep'),
      B("1. قدّر العمل: It's about three days of work.\n2. أضف وقتاً احتياطياً، واسمه **buffer**: I need two more days as a buffer.\n3. اذكر ما تحتاج إليه: **as long as** we get the data on Sunday.\n\nالجملة كاملة: **We can deliver it by** 12 March, **as long as** we get the data on Sunday.\n\n**as long as** تعني: بشرط أن. وبعدها مضارع، مثل if.\n\nو **unless** تعني: إلا إذا. We'll start on Sunday **unless** something changes.", "1. Estimate the work: It's about three days of work.\n2. Add some spare time, which is called a **buffer**: I need two more days as a buffer.\n3. Say what you need: **as long as** we get the data on Sunday.\n\nThe full sentence: **We can deliver it by** 12 March, **as long as** we get the data on Sunday.\n\n**as long as** means only if. The present goes after it, as with if.\n\nAnd **unless** means if not. We'll start on Sunday **unless** something changes."),
      'We can deliver it by 12 March, as long as we get the data on Sunday.',
      B("✗ unless something doesn't change. في unless نفي موجود، فلا نضيف نفياً آخر.", "✗ unless something doesn't change. unless already has a negative in it, so we do not add another one.")),
    L(B('الموعد ضيق جداً', 'The deadline is too short'),
      B("لا تقل نعم ثم تتأخر، ولا تقل لا وتسكت. اعرض ما **يمكن** في هذا الوقت:\n- **That's a tight deadline.** We can have the login ready by Friday, and the reports a week later.\n- **To be realistic, we need** ten days for the full version.\n- **We could do it by Friday if** we left out the reports.\n- **What happens on Friday?** لعل السبب عرض أمام أحد، فتكفي نسخة صغيرة.\n\nتستطيع أن تغيّر شيئاً من ثلاثة: الوقت، أو النطاق، أو السعر. الجودة ليست للتفاوض.", "Do not say yes and then be late, and do not say no and stop there. Offer what is **possible** in this time:\n- **That's a tight deadline.** We can have the login ready by Friday, and the reports a week later.\n- **To be realistic, we need** ten days for the full version.\n- **We could do it by Friday if** we left out the reports.\n- **What happens on Friday?** Maybe the client has to show something, and a small version is enough.\n\nYou can change one of three things: the time, the scope or the price. The quality is not part of the deal."),
      "That's a tight deadline. We can have the login ready by Friday, and the reports a week later.",
      B('tight deadline موعد ضيق. ✗ short deadline مفهومة، لكن tight هي المعتادة.', 'We say a tight deadline. People understand a short deadline too, but tight is the usual word.')),
    L(B('لا، في ثلاث خطوات', 'No, in three steps'),
      B("1. **شكر**: Thank you for thinking of us.\n2. **لا** واضحة مع سبب قصير: Unfortunately, we can't take on new work this month.\n3. **بديل**: We could start in April, or I can give you the name of a colleague.\n\nعبارات أخرى:\n- **I'm afraid that's not possible** this week.\n- **I'd love to help, but** my week is full.\n- **We have to turn it down** this time.\n\nسبب واحد يكفي. خمسة أسباب تبدو كأنك تبحث عن عذر.", "1. **Thanks**: Thank you for thinking of us.\n2. A clear **no** with a short reason: Unfortunately, we can't take on new work this month.\n3. **Another option**: We could start in April, or I can give you the name of a colleague.\n\nOther phrases:\n- **I'm afraid that's not possible** this week.\n- **I'd love to help, but** my week is full.\n- **We have to turn it down** this time.\n\nOne reason is enough. Five reasons sound like you are looking for an excuse."),
      "Unfortunately, we can't take on new work this month. We could start in April.",
      B("✗ Maybe, I will see… حين تقصد لا. العميل ينتظرك ولا يبحث عن غيرك.", '✗ Maybe, I will see… when you mean no. The client waits for you and does not look for somebody else.')),
    L(B('أخبر عن التأخير، وسلّم المهمة', 'Tell people about a delay, and hand over a task'),
      B("**التأخير**: قلها يوم تعرفها، لا يوم الموعد.\n- **We won't meet the deadline** on Thursday. **We need to extend it by** two days.\n- **The new date is** Sunday. The login part will still arrive on Thursday.\n\n**تسليم مهمة** لزميل اسمه delegate:\n- **Could you take care of** the guide?\n- **It should have** three pages, with pictures.\n- **I need it by** Wednesday at noon.\n- **Ask me if** anything is not clear.\n\nأربعة أشياء: ماذا، وكيف يكون شكله، ومتى، ومن يسأل.", "**A delay**: say it on the day that you know, and not on the day of the deadline.\n- **We won't meet the deadline** on Thursday. **We need to extend it by** two days.\n- **The new date is** Sunday. The login part will still arrive on Thursday.\n\nWhen you **give a task** to a colleague, you delegate it:\n- **Could you take care of** the guide?\n- **It should have** three pages, with pictures.\n- **I need it by** Wednesday at noon.\n- **Ask me if** anything is not clear.\n\nFour things: what, how it should look, when, and who to ask."),
      "We won't meet the deadline on Thursday. The new date is Sunday.",
      B('✗ There will be a small delay. كم؟ اكتب التاريخ الجديد دائماً.', '✗ There will be a small delay. How long? Always write the new date.'))
  ],
  practice: [
    P('by أم until؟ Send it ___ Friday. / The office is open ___ 5 p.m. / I need your answer ___ noon. / Wait ___ Monday.', 'by or until? Send it ___ Friday. / The office is open ___ 5 p.m. / I need your answer ___ noon. / Wait ___ Monday.',
      'by / until / by / until', 'by / until / by / until'),
    P('أصلح: I will finish until Friday. / as long as we will get the data / unless you do not agree, we start on Sunday', 'Correct these: I will finish until Friday. / as long as we will get the data / unless you do not agree, we start on Sunday',
      'I will finish by Friday. / as long as we get the data / unless you disagree, we start on Sunday', 'I will finish by Friday. / as long as we get the data / unless you disagree, we start on Sunday'),
    P('العميل يريد كل شيء يوم الأحد، وتحتاج أنت إلى أسبوعين. اكتب ما يمكن تسليمه يوم الأحد وما يأتي بعده.', 'The client wants everything on Sunday, and you need two weeks. Write what can be ready on Sunday and what comes later.',
      "مثل: That's a tight deadline. We can have the order form ready by Sunday, and the reports two weeks later.", "Like: That's a tight deadline. We can have the order form ready by Sunday, and the reports two weeks later."),
    P('قل لا لمشروع جديد في ثلاث جمل: شكر، ولا مع سبب، وبديل.', 'Say no to a new project in three sentences: thanks, no with a reason, another option.',
      "مثل: Thank you for thinking of us. Unfortunately, we can't take on new work this month. We could start in April if that works for you.", "Like: Thank you for thinking of us. Unfortunately, we can't take on new work this month. We could start in April if that works for you."),
    P('عرفت يوم الاثنين أنك لن تلحق بموعد الخميس. اكتب الرسالة في ثلاث جمل.', 'On Monday you know that you will miss the deadline on Thursday. Write the message in three sentences.',
      "مثل: We won't meet the deadline on Thursday, because the bank changed its system. We need to extend it by two days. The new date is Sunday.", "Like: We won't meet the deadline on Thursday, because the bank changed its system. We need to extend it by two days. The new date is Sunday."),
    P('سلّم زميلاً مهمة كتابة دليل. اكتب الأشياء الأربعة.', 'Give a colleague the task of writing a guide. Write the four things.',
      'مثل: Could you take care of the guide? It should have two pages, with pictures. I need it by Wednesday at noon. Ask me if anything is not clear.', 'Like: Could you take care of the guide? It should have two pages, with pictures. I need it by Wednesday at noon. Ask me if anything is not clear.')
  ],
  code: [
    { u: B('لا مع بديل', 'No, with another option'), p: "Thank you for ___.\nUnfortunately, we can't ___, because ___.\nWe could ___ instead." },
    { u: B('خبر تأخير', 'News about a delay'), p: "We won't meet the deadline on ___, because ___.\nWe need to extend it by ___.\nThe new date is ___." }
  ],
  words: [
    W('realistic', 'واقعي', 'possible in real life', 'Is this date realistic?'),
    W('extend', 'يمدد', 'to make something longer', 'Can we extend the deadline?'),
    W('meet a deadline', 'يلتزم بالموعد', 'to finish on time', 'We always meet our deadlines.'),
    W('delegate', 'يسلّم مهمة لغيره', 'to give a task to another person', 'Good managers delegate.'),
    W('workload', 'حجم العمل', 'how much work you have', 'My workload is high this week.'),
    W('buffer', 'وقت احتياطي', 'extra time for surprises', 'Add a buffer of two days.'),
    W('turn down', 'يرفض', 'to say no to an offer', 'We had to turn down the project.'),
    W('last-minute', 'في اللحظة الأخيرة', 'just before the time is over', 'It was a last-minute change.')
  ],
  drills: [
    FIX('I will send you the report until Thursday.', ['I will send you the report by Thursday.', "I'll send you the report by Thursday."], [B('الإرسال يحدث مرة واحدة قبل الموعد: by.', 'You send it once, before the time: by.')]),
    FIX("We will start on Sunday unless something doesn't change.", ['We will start on Sunday unless something changes.', "We'll start on Sunday unless something changes."], [B('في unless نفي موجود، فاجعل الفعل بعدها مثبتاً.', 'unless already has a negative in it, so the verb after it is positive.')]),
    WRITE('قل إنكم لن تلتزموا بموعد الخميس. استخدم We won\'t و meet the deadline و on Thursday.', "Say that you will be late for the date on Thursday. Use We won't, meet the deadline and on Thursday.", ["We won't meet the deadline on Thursday.", 'We will not meet the deadline on Thursday.'],
      [B("We won't ثم meet the deadline ثم on Thursday.", "We won't, then meet the deadline, and then on Thursday.")]),
    SAY("I'm afraid that's not possible this week, but we could start on Sunday."),
    FREE('ارفض طلباً في 3 جمل أو أكثر: شكر بـ Thank you for، ثم Unfortunately مع can\'t، ثم بديل بـ We could.', "Say no to a request in 3 sentences or more: thanks with Thank you for, then Unfortunately with can't, and then another option with We could.",
      "Thank you for thinking of us. Unfortunately, we can't take on new work this month. We could start in April.",
      [SENT(3), RU('\\bthank you for \\w+', '`Thank you for …`', '`Thank you for …`'), RU("\\bunfortunately,? [^.!?]*\\b(can't|cannot)\\b", "`Unfortunately` مع `can't`", "`Unfortunately` with `can't`"), RU('\\b(we|i) could\\b', 'بديل بـ `We could`', 'another option with `We could`'), RU('\\bmaybe\\b', 'بلا `maybe`: القرار واضح', 'no `maybe`: the decision is clear', { not: 1 })],
      ["Thank you for your email. Maybe we can't do it. We could see later.", "Unfortunately, we can't do it. We are busy. Sorry about that."],
      [B('القالب الأول في قسم الكود هو الجمل الثلاث.', 'The first pattern in the code section gives the three sentences.')])
  ],
  read: [
    R('Cambridge Grammar — By', 'https://dictionary.cambridge.org/grammar/british-grammar/by', 'اقرأ By and time فقط.', 'Read only By and time.'),
    R('Cambridge Grammar — Until', 'https://dictionary.cambridge.org/grammar/british-grammar/until', 'اقرأ Typical errors، ثم اكتب جملة بكل كلمة.', 'Read the typical errors, and then write one sentence with each word.'),
    R('Cambridge Grammar — Unless', 'https://dictionary.cambridge.org/grammar/british-grammar/unless', 'اقرأ Unless and if … not.', 'Read Unless and if … not.')
  ],
  challenge: B('اكتب ثلاث رسائل لن ترسلها: لا لمشروع، وخبر تأخير بيومين، وموعد مع شرط بـ as long as. ثم اقرأها بعد ساعة، واحذف كل عذر زائد.', 'Write three messages that you will not send: no to a project, news about a delay of two days, and a date with a condition (as long as). Read them after an hour, and remove every extra excuse.'),
  quiz: [
    Q(B("I'll send the file ___ Thursday, maybe earlier.", "I'll send the file ___ Thursday, maybe earlier."), ['by', 'until', 'since', 'within of'], B('الإرسال يحدث مرة واحدة في الموعد أو قبله: by.', 'You send it one time, on that day or before: by.')),
    Q(B('The test server is open ___ Sunday.', 'The test server is open ___ Sunday.'), ['until', 'by', 'within', 'in the'], B('حالة تستمر ثم تتوقف في ذلك اليوم: until.', 'It goes on, and it stops on that day: until.')),
    Q(B('We can finish by Friday, ___ we get the data today.', 'We can finish by Friday, ___ we get the data today.'), ['as long as', 'as long', 'unless', 'until then'], B('العبارة as long as تضع شرطاً: فقط إذا وصلت البيانات.', 'as long as gives a condition: only if the data arrives.')),
    Q(B("We'll start on Sunday unless ___ .", "We'll start on Sunday unless ___ ."), ['something changes', "something doesn't change", 'something will not change', 'nothing not changes'], B('معناها: إلا إذا تغيّر شيء. والنفي موجود داخل unless.', 'It means: if nothing changes. The negative is already in unless.')),
    Q(B('العميل يريد في ثلاثة أيام عملاً يحتاج إلى عشرة. أفضل رد:', 'The client wants ten days of work in three days. The best answer is:'), ['We can have the login ready in three days, and the rest a week later.', 'Yes, of course, everything will be ready in three days, no problem at all.', 'No.', 'Maybe. We will see.'], B('تعرض ما يمكن فعلاً، وتعطي موعداً للباقي.', 'You offer what is really possible, and you give a date for the rest.')),
    Q(B('عرفت يوم الاثنين أن موعد الخميس لن يتحقق. متى تخبر العميل؟', 'On Monday you know that Thursday is not possible. When do you tell the client?'), [B('يوم الاثنين، مع الموعد الجديد', 'on Monday, with the new date'), B('يوم الخميس في آخر ساعة من العمل', 'on Thursday, in the last hour of work'), B('عندما يسأل', 'when they ask'), B('لا أخبره', 'I do not tell them')], B('الخبر المبكر يعطي العميل وقتاً ليغيّر خطته.', 'Early news gives the client time to change the plan.')),
    T(B('أكمل بكلمة واحدة: We had to turn ___ the project. We have no time.', 'Complete with one word: We had to turn ___ the project. We have no time.'), ['down'], B('الفعل turn down: نرفض عرضاً أو طلباً وصل إلينا.', 'turn down means to say no to an offer or a request.')),
    T(B('أكمل بكلمة واحدة: We need to extend the deadline ___ two days.', 'Complete with one word: We need to extend the deadline ___ two days.'), ['by'], B('حرف by يقول مقدار الزيادة: يومان أكثر من قبل.', 'by gives the size of the change: two days more.')),
    O(B('رتّب الرد:', 'Put the answer in order:'), ['Thank you for thinking of us.', "Unfortunately, we can't start this month.", 'We could start in April.', 'Would that work for you?'], B('شكر، ثم لا مع سبب، ثم بديل، ثم سؤال للعميل.', 'Thanks, then no, then another option, and then a question.'))
  ]
};
