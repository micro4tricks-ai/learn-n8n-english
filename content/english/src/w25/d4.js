const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('كلمات رسمية تتكرر', 'Formal words that come again and again'),
  goal: B('تفهم الكلمات الرسمية في المواصفات والعقود التقنية، وتعرف الفرق بين i.e. و e.g.، ومتى تكتب أنت كلمة أبسط.', 'Understand the formal words in specs and technical contracts, know i.e. from e.g., and know when to write a simpler word yourself.'),
  learn: [
    L(B('الإشارة إلى ما سبق', 'Pointing back'),
      B("المواصفة لا تكرر الكلام، بل تشير إليه:\n- **respectively** = بالترتيب نفسه\n  Red and green mean stop and go, **respectively**.\n  → red = stop، و green = go\n- **the former** = الأول من اثنين ذُكرا\n- **the latter** = الثاني منهما\n  We tested email and chat. **The latter** was faster. → chat\n- **the above** / **the following** = ما سبق / ما يلي\n- **said** أو **such** = المذكور: **such** a request\n\nعند القراءة، ضع سهماً إلى الشيء الأصلي.", "A spec does not say things twice. It points back to them:\n- **respectively** = in the same order\n  Red and green mean stop and go, **respectively**.\n  → red = stop, green = go\n- **the former** = the first of two things\n- **the latter** = the second of the two\n  We tested email and chat. **The latter** was faster. → chat\n- **the above** / **the following** = what came before / what comes next\n- **said** or **such** = the one that we talked about: **such** a request\n\nWhen you read, draw an arrow to the thing it points to."),
      'We tested email and chat. The latter was faster.',
      B('the former و the latter لاثنين فقط. مع ثلاثة قل: the first one, the last one.', 'Use the former and the latter only for two things. For three, say the first one or the last one.')),
    L(B('i.e. و e.g.', 'i.e. and e.g.'),
      B("اختصاران من اللاتينية، وخلطهما يغيّر المعنى:\n- **e.g.** = for example: بعض الأمثلة، وهناك غيرها.\n- **i.e.** = that is: هذا هو المقصود بالضبط.\n\n- Use a chat app, **e.g.** Telegram. → أو غيره.\n- Use our chat app, **i.e.** Telegram. → هو وحده.\n\nحيلة للتذكّر: **e.g.** = **e**xample given، و **i.e.** = **i**n **e**ffect. (هذه حيلة، وليست أصل الكلمتين.)\n\nوغيرهما:\n- **etc.** = وهكذا\n- **vs.** = مقابل\n- **cf.** = قارن مع\n- **N.B.** = انتبه", "These two short forms are from Latin, and the meaning changes if you mix them up:\n- **e.g.** = for example: some examples, and there are others.\n- **i.e.** = that is: this is exactly what we mean.\n\n- Use a chat app, **e.g.** Telegram. → Or another one.\n- Use our chat app, **i.e.** Telegram. → Only that one.\n\nA trick to remember: **e.g.** = **e**xample given, and **i.e.** = **i**n **e**ffect. (It is only a trick, and not where they come from.)\n\nOthers:\n- **etc.** = and so on\n- **vs.** = against\n- **cf.** = compare with\n- **N.B.** = note this"),
      'Use a chat app, for example Telegram.',
      B('✗ e.g. A, B, etc. لا تضع etc. بعد e.g.، لأن e.g. تعني أصلاً أن هناك غيرها.', '✗ e.g. A, B, etc. Do not put etc. after e.g. It already tells us that there are others.')),
    L(B('كلمات العلاقة', 'Words that join things'),
      B("- **subject to** = يخضع لـ، أو بشرط\n  All orders are **subject to** a limit of 100 a day.\n- **in accordance with** = وفقاً لـ\n- **pursuant to** = بموجب (في العقود)\n- **notwithstanding** = بالرغم من\n- **whereby** = الذي به\n  a system **whereby** each user has one key\n- **hereinafter** = من الآن فصاعداً في هذه الوثيقة\n- **prior to** = before\n- **in the event of** = if there is\n\nلا تحتاج أن تكتبها. تحتاج أن تفهمها حين تراها.", "- **subject to** = it has to follow a limit or a condition\n  All orders are **subject to** a limit of 100 a day.\n- **in accordance with** = as the rule says\n- **pursuant to** = because of this rule (in contracts)\n- **notwithstanding** = even with\n- **whereby** = by which\n  a system **whereby** each user has one key\n- **hereinafter** = from now on, in this document\n- **prior to** = before\n- **in the event of** = if there is\n\nYou do not need to write them. You need to understand them when you see them."),
      'All orders are subject to a limit of one hundred a day.',
      B('subject هنا ليست «موضوع». Prices are subject to change = قد تتغير الأسعار.', 'Here subject is not a topic. Prices are subject to change = the prices can change.')),
    L(B('كلمات لها معنى تقني خاص', 'Normal words with a special meaning'),
      B("كلمات تعرفها، ولكن معناها في المواصفات أضيق:\n- **to honour** a request = ينفّذه\n- **to discard** = يتخلص منه ولا يستعمله\n- **to omit** = لا يكتبه\n- **to yield** a value = يعطي نتيجة\n- **opaque** = لا تحاول أن تفهم ما في داخله\n- **arbitrary** = أيّ قيمة كانت\n- **at least once** = مرة أو أكثر\n- **at most once** = مرة أو لا شيء\n\nمثال: The message is sent **at least once**.\nأي قد تصلك الرسالة **مرتين**! فاستعد لذلك.", "You know these words, but in a spec the meaning is smaller:\n- **to honour** a request = to do what it asks\n- **to discard** = to throw away, and not use\n- **to omit** = to leave out\n- **to yield** a value = to give a result\n- **opaque** = do not try to understand what is inside\n- **arbitrary** = any value at all\n- **at least once** = one time or more\n- **at most once** = one time or never\n\nFor example: The message is sent **at least once**.\nSo the same message can come **twice**! Be ready for that."),
      'The message can come twice, so check the ID.',
      B('at least = على الأقل، و at most = على الأكثر. خلطهما في نظام دفع قد يخصم المبلغ مرتين.', 'at least = this number or more. at most = this number or less. If you mix them up in a payment, somebody can pay twice.')),
    L(B('ترجمها إلى إنجليزية بسيطة', 'Turn it into plain English'),
      B("اقرأ الرسمي، واكتب البسيط:\n\n| رسمي | بسيط |\n|---|---|\n| prior to | before |\n| in the event of | if there is |\n| in accordance with | as … says |\n| terminate | end |\n| commence | start |\n| subsequently | then, later |\n| in lieu of | in place of |\n\n✗ Prior to commencing, terminate the old process.\n✓ Before you start, end the old process.\n\nالبسيط أوضح لكل قارئ، وخاصة لمن لغته الأولى ليست الإنجليزية.", "Read the formal one, and write the plain one:\n\n| Formal | Plain |\n|---|---|\n| prior to | before |\n| in the event of | if there is |\n| in accordance with | as … says |\n| terminate | end |\n| commence | start |\n| subsequently | then, later |\n| in lieu of | in place of |\n\n✗ Prior to commencing, terminate the old process.\n✓ Before you start, end the old process.\n\nPlain English is clearer for every reader, and above all for people with another first language."),
      'Before you start, end the old process.',
      B('لا تبدّل الكلمة الرسمية عندما تنقل نصاً من عقد. انقله كما هو، ثم اكتب تحته شرحك.', 'Do not change a formal word when you quote a contract. Copy it as it is, and write your own words under it.'))
  ],
  practice: [
    P('ما المقصود؟ Codes 200 and 404 mean «found» and «not found», respectively.', 'What does it mean? Codes 200 and 404 mean «found» and «not found», respectively.',
      '200 = found، و 404 = not found', '200 = found, and 404 = not found'),
    P('أكمل بـ i.e. أو e.g.: Send it to the owner, ___ Sara. / Use any language, ___ Python.', 'Complete with i.e. or e.g.: Send it to the owner, ___ Sara. / Use any language, ___ Python.',
      'i.e. / e.g.', 'i.e. / e.g.'),
    P('إلى ماذا تشير؟ You can pay by card or by cash. The former is faster, but the latter has no fee.', 'What do they point to? You can pay by card or by cash. The former is faster, but the latter has no fee.',
      'the former = card، و the latter = cash', 'the former = card, and the latter = cash'),
    P('اكتبها بكلمات بسيطة: In the event of an error, terminate the process prior to sending.', 'Write it in plain English: In the event of an error, terminate the process prior to sending.',
      'If there is an error, end the process before you send.', 'If there is an error, end the process before you send.'),
    P('ما الذي قد يحدث؟ The alert is sent at least once. / The alert is sent at most once.', 'What can happen? The alert is sent at least once. / The alert is sent at most once.',
      'قد يصل مرتين / قد لا يصل أبداً', 'It can come twice / It may never come'),
    P('افتح شروط خدمة تستعملها، وابحث عن subject to. اشرح جملة منها بكلماتك.', 'Open the terms of a service that you use, and search for subject to. Say one of the sentences in your own words.',
      'جملة تقول ما الشرط، ومن الذي يخضع له.', 'One sentence that says what the condition is, and who it is for.')
  ],
  code: [
    { u: B('قاموسي الرسمي', 'My formal word list'), p: '| Formal | Plain | Where I saw it |\n|---|---|---|\n| prior to | before | ___ |\n| subject to | it has to follow | ___ |\n| ___ | ___ | ___ |' },
    { u: B('نقل ثم شرح', 'Quote it, and then explain it'), p: 'The contract says: «___» (section ___)\nIn plain English: ___\nWhat we have to do: ___' }
  ],
  words: [
    W('respectively', 'على الترتيب نفسه', 'in the same order', 'Omar and Lina are 30 and 28, respectively.'),
    W('the former', 'الأول من الاثنين', 'the first of two things', 'I like tea and coffee, but the former is cheaper.'),
    W('the latter', 'الثاني من الاثنين', 'the second of two things', 'We tested both, and the latter was faster.'),
    W('subject to', 'خاضع لـ', 'it has to follow a limit or a condition', 'Prices are subject to change.'),
    W('discard', 'يتخلص من', 'to throw away', 'Discard messages with no ID.'),
    W('at most', 'على الأكثر', 'this number or less', 'Send it at most once.'),
    W('prior to', 'قبل (رسمية)', 'a formal way to say before', 'Read it prior to the meeting.'),
    W('in the event of', 'في حالة حدوث', 'if there is', 'In the event of a fire, use the stairs.')
  ],
  drills: [
    SAY('The message is sent at least once, so it can come twice.'),
    WRITE('اكتبها بإنجليزية بسيطة: Prior to the test, close the app. (ابدأ بـ Before)', 'Write it in plain English: Prior to the test, close the app. (start with Before)', ['Before the test, close the app.'], [B('كلمة واحدة بدل Prior to.', 'One word in place of Prior to.')]),
    FIX('Use any chat app, i.e. Telegram or Slack.', ['Use any chat app, e.g. Telegram or Slack.', 'Use any chat app, for example Telegram or Slack.', 'Use any chat app, for example, Telegram or Slack.'], [B('any تعني أن هناك غيرهما.', 'any tells you that there are others.')]),
    FIX('All prices are subject for change.', ['All prices are subject to change.'], [B('انظر إلى الكلمة بعد subject.', 'Look at the word after subject.')]),
    FREE('قارن بين أداتين أو طريقتين في ثلاث جمل على الأقل. استعمل the former و the latter، ثم قل أيهما تختار.', 'Compare two tools or two ways in at least three sentences. Use the former and the latter, and then say which one you choose.',
      'We can send alerts by email or by chat. The former is easy to keep, but the latter is faster. I would choose chat, because the store needs each order at once.',
      [RU('\\bthe former\\b', 'the former', 'the former'), RU('\\bthe latter\\b', 'the latter', 'the latter'), RU('\\b(choose|chose|prefer|pick|go with|use|recommend)\\b', 'اختيارك', 'your choice'), SENT(3)],
      ['We can use email or chat. Chat is faster. I choose chat.', 'The former is good. The latter is bad.'],
      [B('سمّ الاثنين أولاً، بالترتيب.', 'First name the two, in order.')])
  ],
  read: [
    R('Google style guide — Abbreviations', 'https://developers.google.com/style/abbreviations', 'متى تستعمل الاختصارات، ولماذا تُفضّل for example على e.g.', 'When to use short forms, and why for example is better than e.g.'),
    R('Cambridge Grammar — Ancient, former or old?', 'https://dictionary.cambridge.org/grammar/british-grammar/former', 'معنى آخر لكلمة former: السابق، مثل my former manager.', 'Another meaning of former: the one before, like my former manager.')
  ],
  challenge: B('خذ فقرة رسمية من عقد أو شروط خدمة، وترجمها إلى إنجليزية بسيطة بنصف الكلمات. ثم اقرأ الاثنتين: هل ضاع شرط؟ إن ضاع، فأعده.', 'Take a formal paragraph from a contract or the terms of a service, and write it in plain English with half the words. Then read both: did you lose a condition? If you did, put it back.'),
  quiz: [
    Q(B('Sara and Omar work in Cairo and Dubai, respectively. أين يعمل Omar؟', 'Sara and Omar work in Cairo and Dubai, respectively. Where does Omar work?'), ['in Dubai', 'in Cairo', 'in both', 'we do not know'], B('respectively بالترتيب نفسه: الثاني مع الثاني.', 'respectively keeps the same order: the second goes with the second.')),
    Q(B('We have a phone line and a chat. The latter is open all night. ما المفتوح؟', 'We have a phone line and a chat. The latter is open all night. What is open?'), ['the chat', 'the phone line', 'both', 'neither'], B('the latter هو الثاني من الاثنين اللذين ذُكرا.', 'the latter is the second of the two things.')),
    Q(B('Pay with a card, ___ Visa or Mada. (أمثلة فقط)', 'Pay with a card, ___ Visa or Mada. (only examples)'), ['e.g.', 'i.e.', 'cf.', 'vs.'], B('e.g. للأمثلة، أما i.e. فتعني أنه لا غيرها.', 'e.g. is for examples. i.e. would mean only these two.')),
    Q(B('Your account is subject to a limit of ten users. معناها:', 'Your account is subject to a limit of ten users. It means:'), [B('لا يمكنك تجاوز عشرة مستخدمين', 'you cannot have more than ten users'), B('موضوع الحساب هو المستخدمون', 'the topic of the account is users'), B('يجب أن يكون عندك عشرة', 'you need to have ten users'), B('عشرة مستخدمين مجاناً', 'ten users are free')], B('subject to تعني أن الحساب يخضع لهذا الحد.', 'subject to says that the account has to follow this limit.')),
    Q(B('A message is sent at most once. ما الذي قد يحدث؟', 'A message is sent at most once. What can happen?'), [B('قد لا تصل أبداً', 'it may never come'), B('قد تصل مرتين', 'it can come twice'), B('تصل كل ساعة', 'it comes every hour'), B('تصل دائماً', 'it always comes')], B('at most تعني واحدة أو أقل، والأقل هنا هو صفر.', 'at most is one or less, and here less is zero.')),
    Q(B('أبسط شكل لـ in the event of a delay:', 'The plain form of in the event of a delay:'), ['if there is a delay', 'at the party of a delay', 'before a delay', 'without a delay'], B('in the event of تعني if there is، ولا علاقة لها بالحفلات.', 'in the event of means if there is. It is not about a party.')),
    T(B('أكمل بكلمة واحدة: All orders are ___ to a daily limit.', 'Complete with one word: All orders are ___ to a daily limit.'), ['subject'], B('subject to تعني أن الشيء يخضع لحد أو لشرط معيّن.', 'subject to means that it follows a limit or a condition.')),
    T(B('اكتب كلمة بسيطة واحدة بدل prior to:', 'Write one plain word for prior to:'), ['before'], B('prior to رسمية، وكلمة before أوضح في كل رسالة.', 'prior to is formal. before is clearer in every message.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['We tested email and chat,', 'and', 'the latter', 'was', 'faster.'], B('نسمّي الاثنين أولاً، ثم نشير إلى الثاني منهما.', 'First we name the two, and then we point to the second.'))
  ]
};
