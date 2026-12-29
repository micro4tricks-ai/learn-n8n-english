const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('ناقش، ثم قرّروا', 'Discuss, and then decide'),
  goal: B('توافق وتختلف مع سبب، وتتخيل خياراً بـ if، وتشرح ما نكسبه وما نخسره، وتنهي النقاش بقرار ومهام لها أصحاب.', 'Agree and disagree with a reason, imagine an option with if, explain what we win and lose, and end with a decision and tasks that have owners.'),
  learn: [
    L(B('أوافق، أوافق جزئياً، لا أوافق', 'I agree, I partly agree, I disagree'),
      B("- **I agree** with Sara. / **That makes sense.** / **Good point.**\n- **I agree with** the plan, **but** the date worries me.\n- **I'm not sure I agree**, because the old users will lose their data.\n- **I see it differently.**\n\nagree **with** شخص أو رأي، و agree **on** شيء نقرره معاً: We agreed **on** Tuesday.\n\nagree فعل عادي: ✗ I am agree. ✓ I agree.", "- **I agree** with Sara. / **That makes sense.** / **Good point.**\n- **I agree with** the plan, **but** the date worries me.\n- **I'm not sure I agree**, because the old users will lose their data.\n- **I see it differently.**\n\nagree **with** a person or an opinion, and agree **on** a thing that we decide together: We agreed **on** Tuesday.\n\nagree is a normal verb: ✗ I am agree. ✓ I agree."),
      'I agree with the plan, but the date worries me.',
      B('✗ Are you agree? الصحيح: Do you agree? مثل أيّ فعل عادي.', '✗ Are you agree? The correct form is Do you agree? It works like any normal verb.')),
    L(B('ماذا لو؟ تخيّل بـ if + ماضٍ', 'What if? Imagine with if + past'),
      B("- **If we moved** to a new server, **we'd save** $40 a month.\n- **If I were** you, **I'd test** it first.\n- **What if we waited** one week?\n\nالشكل: If + **ماضٍ**، ثم **would** + فعل أصلي. والمعنى الآن أو المستقبل، لا الماضي.\n\nقارن:\n- If we **move**, we**'ll save** money. (خطة ممكنة قريبة)\n- If we **moved**, we**'d save** money. (فكرة نتخيلها)", "- **If we moved** to a new server, **we'd save** $40 a month.\n- **If I were** you, **I'd test** it first.\n- **What if we waited** one week?\n\nThe form: If + **past**, and then **would** + base verb. The meaning is now or the future, and not the past.\n\nCompare:\n- If we **move**, we**'ll save** money. (a real plan)\n- If we **moved**, we**'d save** money. (an idea that we imagine)"),
      'If we released on Thursday, support would have no time to help users.',
      B('✗ If we would move, we would save. لا نضع would في نصف الجملة الذي فيه if.', '✗ If we would move, we would save. We do not put would in the half with if.')),
    L(B('المقايضة: نكسب ونخسر', 'The trade-off: win something, lose something'),
      B("كل خيار له ثمن:\n- **The trade-off is** speed **versus** cost.\n- Option A is **faster, but** it costs more.\n- **On the one hand**, it is simple. **On the other hand**, it does not work offline.\n- **It depends on** how many users we have.\n\nطريقة عادلة: اذكر أفضل ما في الخيار الذي **لا** تفضّله، ثم اختر.", "Every option has a price:\n- **The trade-off is** speed **versus** cost.\n- Option A is **faster, but** it costs more.\n- **On the one hand**, it is simple. **On the other hand**, it does not work offline.\n- **It depends on** how many users we have.\n\nA fair way: say the best thing about the option that you do **not** like, and then choose."),
      'The trade-off is speed versus cost. Option A is faster, but it costs more.',
      B('✗ It depends of. الصحيح: It depends on. وللسؤال: What does it depend on?', '✗ It depends of. The correct form: It depends on. The question is: What does it depend on?')),
    L(B('أعد النقاش إلى الطريق', 'Bring the discussion back'),
      B("- **Let's go back to** the main question.\n- That's important, but **it's a different topic**. Can we add it to the next meeting?\n- **We have ten minutes left.** Can we decide?\n- **Can I bring up** one more risk?\n\n**scope creep**: العمل يكبر شيئاً فشيئاً بلا قرار: **Can we also add…?** جوابه:\n> We can add it. **What should we take out**, or can we move the date?", "- **Let's go back to** the main question.\n- That's important, but **it's a different topic**. Can we add it to the next meeting?\n- **We have ten minutes left.** Can we decide?\n- **Can I bring up** one more risk?\n\n**scope creep**: the work grows little by little, and nobody decided it: **Can we also add…?** An answer:\n> We can add it. **What should we take out**, or can we move the date?"),
      "That's a good idea, but it's a different topic. Can we add it to the next meeting?",
      B('مرّر الموضوع الجانبي إلى مكان مكتوب، وإلا ظن صاحبه أنك تجاهلته.', 'Write the side topic down somewhere. If not, the person will think that you did not listen.')),
    L(B('قرار + مهام: من، وماذا، ومتى', 'A decision and tasks: who, what, when'),
      B("**القرار** في جملة واحدة:\n- **We decided to** use option B.\n- **We decided not to** change the date.\n\n**المهام (action items)**:\n- **Omar will** update the docs **by** Monday.\n- **Sara will** ask the client **by** Wednesday.\n\nكل مهمة لها **شخص واحد** ويوم. مهمة للفريق كله لن يفعلها أحد.\n\nثم اسأل: **Does everyone agree?**", "**The decision** in one sentence:\n- **We decided to** use option B.\n- **We decided not to** change the date.\n\n**The action items**:\n- **Omar will** update the docs **by** Monday.\n- **Sara will** ask the client **by** Wednesday.\n\nEach task has **one person** and a day. If a task is for the full team, nobody will do it.\n\nThen ask: **Does everyone agree?**"),
      'We decided to use option B. Omar will update the docs by Monday.',
      B('✗ Somebody should update the docs. من somebody؟ ومتى؟', '✗ Somebody should update the docs. Who is somebody? And when?'))
  ],
  practice: [
    P('أصلح: I am agree with you. / If we would wait, we would lose the client. / It depends of the price.', 'Correct these: I am agree with you. / If we would wait, we would lose the client. / It depends of the price.',
      'I agree with you. / If we waited, we would lose the client. / It depends on the price.', 'I agree with you. / If we waited, we would lose the client. / It depends on the price.'),
    P('أكمل: If I ___ (be) you, I ___ (ask) the client. / What if we ___ (start) with one page?', 'Complete: If I ___ (be) you, I ___ (ask) the client. / What if we ___ (start) with one page?',
      'were, would ask / started', 'were, would ask / started'),
    P('اختلف مع سبب: "Let\'s delete the old site today."', 'Disagree, and give a reason: "Let\'s delete the old site today."',
      "مثل: I'm not sure I agree, because some clients still have the old links. What if we kept it for one more month?", "Like: I'm not sure I agree, because some clients still have the old links. What if we kept it for one more month?"),
    P('اشرح مقايضة حقيقية من عملك أو حياتك في 3 جمل، واذكر أفضل ما في الخيار الذي لم تختره.', 'Explain a real trade-off from your work or your life in 3 sentences, with the best thing about the option that you did not choose.',
      'مثل: The trade-off is price versus time. The bus is cheap, but it takes an hour. I take the train, because I can read on it.', 'Like: The trade-off is price versus time. The bus is cheap, but it takes an hour. I take the train, because I can read on it.'),
    P('حوّلها إلى مهام: "Somebody should call the client, and we need to fix the logo soon."', 'Turn this into action items: "Somebody should call the client, and we need to fix the logo soon."',
      'مثل: Sara will call the client by Tuesday. Omar will fix the logo by Wednesday.', 'Like: Sara will call the client by Tuesday. Omar will fix the logo by Wednesday.'),
    P('عميل يقول: "Can we also add a chat?" والموعد بعد أسبوع. رد في جملتين.', 'A client says: "Can we also add a chat?" The release is in a week. Answer in two sentences.',
      "مثل: That's a good idea. If we added it now, we'd need to move the date by a week, so what do you prefer?", "Like: That's a good idea. If we added it now, we'd need to move the date by a week, so what do you prefer?")
  ],
  code: [
    { u: B('رأي مع سبب', 'An opinion with a reason'), p: "I agree with ___, but ___.\nIf we ___ed ___, we'd ___." },
    { u: B('قرار ومهام', 'A decision and tasks'), p: 'We decided to ___.\n___ will ___ by ___.\n___ will ___ by ___.' }
  ],
  words: [
    W('action item', 'مهمة لها صاحب وموعد', 'a task from a meeting with an owner and a date', 'We have three action items.'),
    W('trade-off', 'مقايضة: تكسب شيئاً وتخسر آخر', 'when you win one thing and lose another', 'Every design has a trade-off.'),
    W('scope creep', 'تضخم العمل بلا قرار', 'when the work grows and nobody decided it', 'Scope creep moved the date two times.'),
    W('decision', 'قرار', 'what you choose after thinking', 'We need a decision today.'),
    W('option', 'خيار', 'one of the things that you can choose', 'We have two options.'),
    W('retrospective', 'اجتماع: كيف نعمل أفضل؟', 'a meeting about how the team can work better', 'We said it in the retrospective.'),
    W('move on', 'ينتقل إلى التالي', 'to go to the next topic', "Let's move on to item two."),
    W('bring up', 'يطرح موضوعاً', 'to start to talk about a topic', 'Can I bring up a risk?')
  ],
  drills: [
    FIX('I am agree with you, but it depends of the price.', ['I agree with you, but it depends on the price.'], [B('agree فعل عادي بلا am. وأيّ حرف بعد depends؟', 'agree is a normal verb with no am. And which word comes after depends?')]),
    FIX('If we would wait one week, we would lose the client.', ['If we waited one week, we would lose the client.', "If we waited one week, we'd lose the client."], [B('لا نضع would في النصف الذي فيه if.', 'We do not put would in the half with if.')]),
    WRITE("انصح زميلك: لو كنت مكانك لاختبرته أولاً. ابدأ بـ If I were you واستخدم test it first.", 'Give advice: imagine that you are in the place of your colleague, and say that the test comes first. Start with If I were you, and use test it first.', ["If I were you, I'd test it first.", 'If I were you, I would test it first.'],
      [B("بعد الفاصلة: I'd ثم الفعل الأصلي test.", "After the comma: I'd, and then the base verb test.")]),
    SAY("That's a good point, but it's a different topic."),
    FREE('اكتب نهاية اجتماع في 3 جمل أو أكثر: We decided to، ثم مهمتان لشخصين باسميهما بـ will و by ويوم. لا تكتب somebody.', 'Write the end of a meeting in 3 sentences or more: We decided to, and then two tasks for two people with their names, will, by and a day. Do not write somebody.',
      'We decided to use option B. Omar will update the docs by Monday. Sara will ask the client by Wednesday.',
      [SENT(3), RU('\\bwe( have|\'ve)? decided (not )?to \\w+', '`We decided to`', '`We decided to`'), RU('\\bwill \\w+[^.!?]*\\bby (sunday|monday|tuesday|wednesday|thursday|friday|saturday|tomorrow|noon)[^.!?]*[.!?][^.!?]*\\bwill \\w+[^.!?]*\\bby (sunday|monday|tuesday|wednesday|thursday|friday|saturday|tomorrow|noon)', 'مهمتان بـ `will … by` ويوم', 'two tasks with `will … by` and a day'), RU('\\b(somebody|someone)\\b', 'بلا `somebody`', 'no `somebody`', { not: 1 })],
      ['We decided to use option B. Somebody will update the docs by Monday. Sara will ask the client by Wednesday.', 'We decided to use option B. Omar will update the docs by Monday. Sara will ask the client soon.'],
      [B('القالب الثاني في قسم الكود هو الأسطر الثلاثة.', 'The second pattern in the code section is the three lines.')])
  ],
  read: [
    R('Atlassian — Project trade-off analysis', 'https://www.atlassian.com/team-playbook/plays/trade-offs', 'اقرأ What is a project trade-off?', 'Read What is a project trade-off?'),
    R('Perfect English Grammar — The second conditional', 'https://www.perfect-english-grammar.com/second-conditional.html', 'اقرأ الشكل، ثم الفرق بينه وبين الأول.', 'Read the form, and then how it is different from the first conditional.'),
    R('Atlassian — Sprint retrospectives', 'https://www.atlassian.com/team-playbook/plays/retrospective', 'اعمل scan، واجمع ثلاثة أسئلة تُطرح في هذا الاجتماع.', 'Scan it, and collect three questions that people ask in this meeting.')
  ],
  challenge: B('اختر قراراً صغيراً حقيقياً هذا الأسبوع. اكتب خيارين، والمقايضة، وجملة بـ If we، والقرار، ومهمة باسم وموعد.', 'Choose a small, real decision this week. Write two options, the trade-off, a sentence with If we, the decision, and a task with a name and a day.'),
  quiz: [
    Q(B('___ you agree with this plan?', '___ you agree with this plan?'), ['Do', 'Are', 'Have', 'Is'], B('agree فعل عادي في المضارع، فالسؤال بـ Do.', 'agree is a normal verb, so we ask with Do.')),
    Q(B('If we ___ more time, we would test it on every phone.', 'If we ___ more time, we would test it on every phone.'), ['had', 'would have', 'have', 'will have'], B('نتخيل وضعاً غير حقيقي الآن: if مع الماضي had.', 'We imagine something that is not true now: if with the past, had.')),
    Q(B('If I were you, I ___ the client today.', 'If I were you, I ___ the client today.'), ["'d call", 'called', "'ll called", 'calling'], B('النصف الثاني: would ثم الفعل الأصلي call.', 'The second half takes would and the base verb call.')),
    Q(B('أيّ مهمة مكتوبة جيداً؟', 'Which action item is written well?'), ['Lina will send the report by Sunday.', 'The team should think about the report at some time.', 'Report!', 'Somebody will do it.'], B('لها شخص واحد مسؤول، وفعل واضح، ويوم محدد.', 'It has one person, a clear verb and an exact day.')),
    Q(B('It depends ___ the number of users.', 'It depends ___ the number of users.'), ['on', 'of', 'from', 'to'], B('depend يأتي معها on دائماً، خلافاً للترجمة الحرفية.', 'depend always goes with on, and never with of.')),
    Q(B('العميل يضيف كل أسبوع "شيئاً صغيراً" والموعد لا يتغير. هذا:', 'Every week the client adds "one small thing", and the date stays the same. This is:'), ['scope creep', 'a sprint', 'a trade-off that we chose', 'velocity'], B('العمل يكبر من دون أن يقرر أحد ذلك بوضوح.', 'The work grows, and nobody really decided it.')),
    T(B("أكمل بكلمة واحدة: Good ___! I didn't think of that.", "Complete with one word: Good ___! I didn't think of that."), ['point', 'idea'], B('Good point نقولها لمن ذكر فكرة أو سبباً مهماً.', 'We say Good point when somebody gives an important idea or reason.')),
    T(B('أكمل بكلمة واحدة: We decided ___ to change the date. (قرار بالنفي)', 'Complete with one word: We decided ___ to change the date. (the date stays the same)'), ['not'], B('كلمة النفي تأتي قبل to: decided not to change.', 'not goes before to: we decided not to change it.')),
    O(B('رتّب نهاية النقاش:', 'Put the end of the discussion in order:'), ['We have five minutes left. Can we decide?', 'We decided to use option A.', 'Omar will tell the client by Monday.', 'Does everyone agree?'], B('الوقت، ثم القرار، ثم المهمة، ثم التأكد من الجميع.', 'The time, the decision, the task, and then a check with everybody.'))
  ]
};
