const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('أزواج متشابهة بمعنيين', 'Pairs that look alike'),
  goal: B('تستعمل بلا خلط: affect و effect، و lose و loose، و advice و advise، و borrow و lend، و ensure و make sure، و raise و rise، و fewer و less.', 'Use these without mixing them up: affect and effect, lose and loose, advice and advise, borrow and lend, ensure and make sure, raise and rise, fewer and less.'),
  learn: [
    L(B('فعل أم اسم؟', 'A verb or a noun?'),
      B("| الفعل | الاسم |\n|---|---|\n| **affect**: يؤثر في | **effect**: أثر |\n| **advise**: ينصح | **advice**: نصيحة |\n| **lose**: يفقد | **loss**: فقدان |\n| **choose**: يختار | **choice**: اختيار |\n| **practise** (بريطانيا) | **practice** |\n\n- The bug **affects** all users. / It has a big **effect on** sales.\n- I **advise** you to wait. / Thanks for the **advice**.\n\nحيلة: **a**ffect هو الفعل، مثل **a**ction. و **e**ffect هي النتيجة، مثل **e**nd.\n\nوالنطق: advice آخرها s، و advise آخرها z.", "| The verb | The noun |\n|---|---|\n| **affect** | **effect** |\n| **advise** | **advice** |\n| **lose** | **loss** |\n| **choose** | **choice** |\n| **practise** (UK) | **practice** |\n\n- The bug **affects** all users. / It has a big **effect on** sales.\n- I **advise** you to wait. / Thanks for the **advice**.\n\nA trick: **a**ffect is the verb, like **a**ction. An **e**ffect is what comes at the **e**nd.\n\nThe sound: advice ends in s, and advise ends in z."),
      'The bug affects all users, and it has a big effect on sales.',
      B('✗ The effect of this affect. ✗ It effects users. ✓ It affects users.', '✗ It effects users. ✓ It affects users.')),
    L(B('lose أم loose؟', 'lose or loose?'),
      B("- **lose** (فعل، بـ o واحدة، وآخرها z): يفقد أو يخسر. Don't **lose** your key.\n- **loose** (صفة، بـ oo، وآخرها s): غير مشدود. The cable is **loose**.\n\nالماضي من lose هو **lost**.\n\nأزواج أخرى:\n- **accept** يقبل / **except** ما عدا: I **accept** all of it, **except** point 3.\n- **quiet** هادئ / **quite** إلى حد ما: It's **quite** **quiet** here.\n- **past** الماضي / **passed** نجح أو مرّ: All tests **passed**. / in the **past**", "- **lose** (a verb, one o, it ends in z): not to have it anymore, or not to win. Don't **lose** your key.\n- **loose** (an adjective, two o's, it ends in s): not tight. The cable is **loose**.\n\nThe past of lose is **lost**.\n\nOther pairs:\n- **accept** is to say yes / **except** is but not: I **accept** all of it, **except** point 3.\n- **quiet** is with little noise / **quite** is a bit more than a little: It's **quite** **quiet** here.\n- **past** is the time before / **passed** is the past of pass: All tests **passed**. / in the **past**"),
      'All tests passed except one, so we did not lose any data.',
      B('✗ We will loose the client. ✓ We will lose the client. خطأ شائع حتى عند أهل اللغة.', '✗ We will loose the client. ✓ We will lose the client. Native speakers make this mistake too.')),
    L(B('من يعطي ومن يأخذ؟', 'Who gives, and who takes?'),
      B("- **borrow** آخذ لوقت: Can I **borrow** your charger? (**from** Omar)\n- **lend** أعطي لوقت: Can you **lend** me your charger? (**to** me)\n\n- **teach** يعلّم / **learn** يتعلم: She **taught** me SQL. ✗ She learned me.\n- **bring** إلى هنا / **take** إلى هناك: **Bring** it to my desk. / **Take** it to Omar.\n- **remind** يذكّر شخصاً / **remember** يتذكر: **Remind** me to call. / I **remember** her name.\n\n**remind** تحتاج شخصاً: remind **me**، و remind **the client**.", "- **borrow** is to take for a time: Can I **borrow** your charger? (**from** Omar)\n- **lend** is to give for a time: Can you **lend** me your charger? (**to** me)\n\n- **teach** gives / **learn** takes: She **taught** me SQL. ✗ She learned me.\n- **bring** is to here / **take** is to there: **Bring** it to my desk. / **Take** it to Omar.\n- **remind** makes another person remember / **remember** is what you do yourself: **Remind** me to call. / I **remember** her name.\n\n**remind** needs a person: remind **me**, remind **the client**."),
      'Can I borrow your charger? Omar lent me his yesterday.',
      B('✗ Can you borrow me your pen? ✓ Can you lend me your pen? / Can I borrow your pen?', '✗ Can you borrow me your pen? ✓ Can you lend me your pen? / Can I borrow your pen?')),
    L(B('هل يحدث وحده أم يفعله أحد؟', 'Does it happen alone, or does somebody do it?'),
      B("- **rise** (وحده): Prices **rise**, **rose**, have **risen**.\n- **raise** (يفعله أحد): They **raise** prices, **raised**.\n\n- **lie** يستلقي أو يوجد: The file **lies** in this folder. الماضي **lay**.\n- **lay** يضع: **Lay** the phone on the table. الماضي **laid**.\n\nوفي الأسئلة: **raise** a question = تطرح سؤالاً.\n\nوللعد:\n- **fewer** مع ما يُعد: **fewer** errors, **fewer** requests\n- **less** مع ما لا يُعد: **less** time, **less** data\n\nلا تقلق من lie و lay: قل put بدل lay، و is بدل lies.", "- **rise** (alone): Prices **rise**, **rose**, have **risen**.\n- **raise** (somebody does it): They **raise** prices, **raised**.\n\n- **lie** is to be flat, or to be in a place: The file **lies** in this folder. The past is **lay**.\n- **lay** is to put: **Lay** the phone on the table. The past is **laid**.\n\nWe also say **raise** a question.\n\nWhen we count:\n- **fewer** with things that we count: **fewer** errors, **fewer** requests\n- **less** with things that we do not: **less** time, **less** data\n\nDo not worry about lie and lay. Say put in place of lay, and is in place of lies."),
      'Fewer requests means less data and lower costs.',
      B('✗ less errors ✓ fewer errors. و less than 5 minutes صحيحة، لأنها مدة واحدة.', '✗ less errors ✓ fewer errors. But less than 5 minutes is right: it is one length of time.')),
    L(B('أصدقاء كاذبون', 'False friends'),
      B("كلمات تظن أنك تعرفها:\n- **actually** = في الحقيقة، لا «حالياً». حالياً = **currently**.\n- **eventually** = في النهاية، لا «ربما». ربما = **possibly**.\n- **sensible** = عاقل وعملي. **sensitive** = حساس: **sensitive** data.\n- **ensure** = **make sure** = يتأكد أن يحدث. **insure** = يؤمّن بالمال.\n- **principle** = مبدأ. **principal** = رئيسي، أو مدير مدرسة.\n- **complement** = يكمّل. **compliment** = مدح.\n\nفي العمل أهمها: **sensitive data**، و **ensure that**، و **eventually**.", "Words that you think you know:\n- **actually** = in fact. For now, we say **currently**.\n- **eventually** = in the end, after some time. For maybe, we say **possibly**.\n- **sensible** = with good thinking. **sensitive** = you must be careful with it: **sensitive** data.\n- **ensure** = **make sure** that it happens. **insure** = to pay for protection against loss.\n- **principle** = a rule or a belief. **principal** = main, or the head of a school.\n- **complement** = to go well with. **compliment** = kind words.\n\nAt work, the most important are: **sensitive data**, **ensure that**, and **eventually**."),
      'Please ensure that no sensitive data leaves the server.',
      B('It will eventually work = سيعمل في النهاية. ليست «قد يعمل».', 'It will eventually work = after some time, it will. It does not mean maybe.'))
  ],
  practice: [
    P('affect أم effect؟ The delay ___ our clients. / What is the ___ on sales?', 'affect or effect? The delay ___ our clients. / What is the ___ on sales?',
      'affects / effect', 'affects / effect'),
    P('أكمل: Don’t ___ (lose/loose) the ticket. / The screw is ___ . / I ___ (accept/except) the offer.', 'Complete: Don’t ___ (lose/loose) the ticket. / The screw is ___ . / I ___ (accept/except) the offer.',
      'lose / loose / accept', 'lose / loose / accept'),
    P('قلها من الجهتين: تريد سلّماً من جارك. (borrow / lend)', 'Say it from both sides: you need a ladder from your neighbour. (borrow / lend)',
      'Can I borrow your ladder? / Can you lend me your ladder?', 'Can I borrow your ladder? / Can you lend me your ladder?'),
    P('fewer أم less؟ ___ errors / ___ time / ___ steps / ___ work', 'fewer or less? ___ errors / ___ time / ___ steps / ___ work',
      'fewer / less / fewer / less', 'fewer / less / fewer / less'),
    P('صحّح: She learned me Python. / It effects everyone. / Can you borrow me $5?', 'Correct: She learned me Python. / It effects everyone. / Can you borrow me $5?',
      'taught me / affects / lend me', 'taught me / affects / lend me'),
    P('اكتب جملة صحيحة من عملك لكل من: sensitive، و eventually، و ensure.', 'Write a true sentence from your work with each of these: sensitive, eventually, ensure.',
      'مثل: We never put sensitive data in chat.', 'Like: We never put sensitive data in chat.')
  ],
  code: [
    { u: B('بطاقة الأزواج', 'A card for pairs'), p: '___ (word 1) = ___   e.g. ___\n___ (word 2) = ___   e.g. ___\nMy trick: ___' }
  ],
  words: [
    W('effect', 'أثر', 'a change that something makes', 'The change had a good effect.'),
    W('lose', 'يفقد', 'not to have something anymore', 'Do not lose the key.'),
    W('loose', 'غير مشدود', 'not tight', 'The cable is loose.'),
    W('borrow', 'يستعير', 'to take for a time, and give back', 'Can I borrow your charger?'),
    W('lend', 'يعير', 'to give for a time', 'Could you lend me your charger?'),
    W('except', 'ما عدا', 'but not', 'Everyone came except Omar.'),
    W('eventually', 'في النهاية', 'in the end, after some time', 'We eventually found the cause.'),
    W('sensitive', 'حساس', 'you must be careful with it', 'This file has sensitive data.')
  ],
  drills: [
    SAY('Fewer requests means less data.'),
    FIX('This bug effects all our users.', ['This bug affects all our users.'], [B('نحتاج فعلاً، لا اسماً.', 'We need a verb here, and not a noun.')]),
    FIX('Can you borrow me your charger?', ['Can you lend me your charger?', 'Can I borrow your charger?'], [B('من يعطي هنا؟', 'Who gives here?')]),
    WRITE('اختباراتك كلها ناجحة، وواحد لا. ابدأ بـ All tests passed.', 'One test failed, and the others were fine. Start with All tests passed, and add two words.', ['All tests passed except one.', 'All tests passed except one test.', 'All tests passed, except for one.', 'All tests passed except for one.', 'All tests passed but one.'],
      [B('كلمة معناها ما عدا.', 'Use the word that means but not.')]),
    FREE('اكتب تقريراً قصيراً عن عطل: من تأثر (affect)، وما الأثر (effect)، وأن شيئاً لم يُفقد (lose أو lost)، وأنك وجدت السبب في النهاية (eventually).', 'Write a short report about a problem: who it affected, the effect, that you did not lose something, and that you eventually found the reason.',
      'The bug affected 20 users. It had a small effect on sales. We did not lose any orders. We eventually found the cause: an old setting.',
      [RU('\\baffect(s|ed)?\\b', 'affect فعل', 'affect as a verb'), RU('\\b(an?|the|no|big|small|little|bad|serious) effect\\b', 'effect اسم', 'effect as a noun'), RU('\\b(lose|lost)\\b', 'lose أو lost', 'lose or lost'), RU('\\beventually\\b', 'eventually', 'eventually'), RU('\\bloose\\b', 'لا loose هنا', 'no loose here', { not: 1 }), SENT(3)],
      ['The bug effected users. We loose orders.', 'The bug affected users. We found it eventually.'],
      [B('جملة لكل كلمة، بالماضي.', 'One sentence for each word, in the past.')])
  ],
  read: [
    R('Cambridge Grammar — Affect or effect?', 'https://dictionary.cambridge.org/grammar/british-grammar/affect-or-effect', 'صفحة قصيرة بأمثلة. انقل مثالاً لكل كلمة.', 'A short page with examples. Copy one for each word.'),
    R('Cambridge Grammar — Lend or borrow?', 'https://dictionary.cambridge.org/grammar/british-grammar/borrow-or-lend', 'اقرأ Typical error في آخرها.', 'Read Typical error at the end.'),
    R('Cambridge Grammar — Less or fewer?', 'https://dictionary.cambridge.org/grammar/british-grammar/less-or-fewer', 'اقرأ أول جزء، ثم الجزء عن of.', 'Read the first part, and then the part about of.')
  ],
  challenge: B('اصنع عشر بطاقات للأزواج التي تخلط بينها أنت، لا كل الأزواج. على كل بطاقة: المعنيان، ومثالان من عملك، وحيلة. راجعها بعد يوم، ثم بعد أسبوع.', 'Make ten cards for the pairs that you mix up, and not for all pairs. On each card: the two meanings, two examples from your work, and a trick. Look at them again after a day, and then after a week.'),
  quiz: [
    Q(B('The delay ___ three teams.', 'The delay ___ three teams.'), ['affected', 'effected', 'effect', 'affect on'], B('نحتاج فعلاً في الماضي، والفعل هو affect بحرف a.', 'We need a verb in the past, and the verb starts with a.')),
    Q(B("Don't ___ your access card.", "Don't ___ your access card."), ['lose', 'loose', 'loss', 'lost'], B("بعد don't فعل أصلي، والفعل lose بحرف o واحد.", "After don't comes the base verb, and lose has one o.")),
    Q(B('Could you ___ me your charger?', 'Could you ___ me your charger?'), ['lend', 'borrow', 'loan from', 'owe'], B('هو يعطي وأنت تأخذ، فالفعل المناسب من جهته هو lend.', 'They give, and you take, so for them the verb is lend.')),
    Q(B('We need ___ steps and ___ time.', 'We need ___ steps and ___ time.'), ['fewer / less', 'less / fewer', 'fewer / fewer', 'little / few'], B('steps تُعد فتأخذ fewer، و time لا تُعد فتأخذ less.', 'We count steps, so fewer. We do not count time, so less.')),
    Q(B('Omar ___ me how to use Git.', 'Omar ___ me how to use Git.'), ['taught', 'learned', 'learnt', 'studied'], B('الذي يعطي العلم teach، والذي يأخذه learn.', 'The one who gives it teaches, and the one who gets it learns.')),
    Q(B('We eventually fixed it. تعني:', 'We eventually fixed it. It means:'), [B('أصلحناه في النهاية بعد وقت', 'we fixed it in the end, after some time'), B('ربما أصلحناه', 'maybe we fixed it'), B('أصلحناه فوراً', 'we fixed it at once'), B('لم نصلحه', 'we did not fix it')], B('eventually تعني حدث فعلاً، لكن بعد وقت أو محاولات.', 'eventually says that it really happened, but it took time.')),
    T(B('أكمل بكلمة واحدة: Thanks for the ___ . It was very useful. (نصيحة)', 'Complete with one word: Thanks for the ___ . It was very useful. (what you say to help someone decide)'), ['advice', 'tip'], B('الاسم advice بحرف c، والفعل advise بحرف s.', 'The noun advice has a c, and the verb advise has an s.')),
    T(B('أكمل بكلمة واحدة: Everyone came ___ Omar. (ما عدا)', 'Complete with one word: Everyone came ___ Omar. (but not him)'), ['except', 'but'], B('except معناها ما عدا، أما accept فمعناها يقبل.', 'except means but not. accept means to say yes.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Please ensure that', 'no sensitive data', 'leaves', 'the server.'], B('الطلب، ثم الشيء، ثم الفعل، ثم المكان الذي يخرج منه.', 'The request, the thing, the verb, and the place.'))
  ]
};
