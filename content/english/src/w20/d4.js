const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU } = require('../lib');
module.exports = {
  title: B('عندما يتعطل العرض', 'When the demo breaks'),
  goal: B('تبقى هادئاً عندما تتجمد الشاشة أو ينقطع الاتصال، وتقول ما يحدث، وتنتقل إلى خطتك البديلة.', 'Stay calm when the screen freezes or the connection drops, say what is happening, and move to your plan B.'),
  learn: [
    L(B('ثلاث جمل عند العطل', 'Three sentences when it breaks'),
      B("1. **قل ما يحدث**، بلا ذعر: It looks like the connection dropped.\n2. **قل ماذا ستفعل**: Give me a second. I'll try again.\n3. **املأ الوقت**: While this loads, let me explain what it does.\n\nإن لم ينجح بعد دقيقة، فتوقف:\n- I don't want to waste your time. **Let me show you the recording.**\n\nالناس لا يتذكرون العطل. يتذكرون كيف تصرفت.\n\nلا تلُم أحداً: ✗ Your internet is terrible. ✓ It looks like we lost the connection.", "1. **Say what is happening**, with no panic: It looks like the connection dropped.\n2. **Say what you will do**: Give me a second. I'll try again.\n3. **Fill the time**: While this loads, let me explain what it does.\n\nIf it does not work after a minute, stop:\n- I don't want to waste your time. **Let me show you the recording.**\n\nPeople do not remember the problem. They remember how you acted.\n\nDo not blame anyone: ✗ Your internet is terrible. ✓ It looks like we lost the connection."),
      "It looks like the connection dropped, so give me a second.",
      B('عشر اعتذارات أسوأ من العطل. Sorry about that مرة واحدة تكفي.', 'Ten apologies are worse than the problem. One Sorry about that is enough.')),
    L(B('يبدو أن', 'It looks like, it seems'),
      B("عندما لا تكون متأكداً من السبب:\n- **It looks like** the server is down.\n- **It seems that** the file is too big.\n- **It seems to be** a network problem.\n- **It might be** the cable.\n\nوعندما تتأكد: **It was** the cable. It's working now.\n\nبعد It looks like جملة كاملة، وبعد It seems to الفعل الأصلي.\n\nهذه العبارات تحميك: لم تقل إن السبب هو كذا قبل أن تفحص.", "When you are not sure of the reason:\n- **It looks like** the server is down.\n- **It seems that** the file is too big.\n- **It seems to be** a network problem.\n- **It might be** the cable.\n\nAnd when you are sure: **It was** the cable. It's working now.\n\nAfter It looks like comes a full sentence. After It seems to comes the base verb.\n\nThese phrases protect you: you do not name a reason before you check."),
      'It seems to be a network problem, but let me check.',
      B('✗ It looks like that the server is down. ✓ It looks like the server is down.', '✗ It looks like that the server is down. ✓ It looks like the server is down.')),
    L(B('كلمات الأعطال', 'Words for problems'),
      B("- The screen is **frozen**: لا يتحرك شيء.\n- The app **crashed**: أُغلق فجأة.\n- The sound is **cutting out**: يأتي ويذهب.\n- The projector is **out of order**: لا يعمل، ويحتاج إلى إصلاح.\n- The battery is **dead**.\n- I'm **locked out**: لا أستطيع الدخول.\n\nثلاثة أفعال قريبة:\n- **restart** the computer: أغلقه وشغّله.\n- **reset** the password: أعده إلى البداية، أو اضبط واحدة جديدة.\n- **repair** the machine: أصلح جهازاً، ومعناه قريب من fix.\n\nفي الماضي freeze فعل شاذ: The screen **froze** twice.", "- The screen is **frozen**: nothing moves.\n- The app **crashed**: it closed suddenly.\n- The sound is **cutting out**: it comes and goes.\n- The projector is **out of order**: it does not work, and somebody has to repair it.\n- The battery is **dead**.\n- I'm **locked out**: I cannot get in.\n\nThree verbs that are close:\n- **restart** the computer: turn it off and on.\n- **reset** the password: set it back to the start, or set a new one.\n- **repair** the machine: like fix, for a thing.\n\nThe past of freeze is irregular: The screen **froze** twice."),
      'My screen is frozen, so I have to restart the computer.',
      B('out of order للأجهزة. لبرنامج قل: The site is down، أو It is not working.', 'We say out of order for machines. For software, say: The site is down, or It is not working.')),
    L(B('أعطِ تعليمات بسيطة', 'Give simple instructions'),
      B("- **Plug in** the charger. / **Unplug** it, and wait ten seconds.\n- **Turn** the screen **off and on** again.\n- **Make sure** the cable is in.\n- **Try** a different browser.\n- **Hold down** the button for five seconds.\n\n**try + ing**: جرّبه، وانظر هل يحل المشكلة. Try **restarting** the app.\n**try to**: حاول شيئاً صعباً. I **tried to** open it, but I couldn't.\n\nواسأل قبل أن تأمر: What do you see on the screen now?", "- **Plug in** the charger. / **Unplug** it, and wait ten seconds.\n- **Turn** the screen **off and on** again.\n- **Make sure** the cable is in.\n- **Try** a different browser.\n- **Hold down** the button for five seconds.\n\n**try + ing**: do it, and see if it helps. Try **restarting** the app.\n**try to**: something is hard to do. I **tried to** open it, but I couldn't.\n\nAsk before you give instructions: What do you see on the screen now?"),
      'Try restarting the app, and make sure the cable is in.',
      B('✗ Make sure from the cable. ✓ Make sure the cable is in.', '✗ Make sure from the cable. ✓ Make sure the cable is in.')),
    L(B('الخطة البديلة', 'Plan B'),
      B("قائمة قبل كل عرض:\n\n```\n[ ] Recording of the full demo (2 minutes)\n[ ] Screenshots in the slides\n[ ] Test data, ready to use\n[ ] Internet: phone as a backup\n[ ] Charger plugged in\n[ ] Notifications off\n[ ] One full practice today, on this computer\n```\n\nوجملة لكل حالة:\n- **I have a recording as a backup.**\n- **I'll send you the link after the call.**\n- **Let's come back to this** at the end.\n\nجرّب العرض في **اليوم نفسه**. تحديث في الليل قد يغيّر الشاشة كلها.", "A list before every demo:\n\n```\n[ ] Recording of the full demo (2 minutes)\n[ ] Screenshots in the slides\n[ ] Test data, ready to use\n[ ] Internet: phone as a backup\n[ ] Charger plugged in\n[ ] Notifications off\n[ ] One full practice today, on this computer\n```\n\nAnd a sentence for each case:\n- **I have a recording as a backup.**\n- **I'll send you the link after the call.**\n- **Let's come back to this** at the end.\n\nPractise on the **same day**. An update at night can change the whole screen."),
      'I have a recording as a backup, so let me show you that.',
      B('تسجيل قديم لا يشبه النسخة الحالية يربك الناس. جدّده.', 'An old recording that looks different from the product confuses people. Make a new one.'))
  ],
  practice: [
    P('الصفحة لا تفتح أمام عميل. اكتب الجمل الثلاث: ما يحدث، وما ستفعله، وما تملأ به الوقت.', 'The page does not open in front of a client. Write three sentences: what is happening, what you will do, how you fill the time.',
      "مثل: It looks like the page isn't loading. Give me a second, I'll try again. While it loads, let me explain what you're going to see.", "Like: It looks like the page isn't loading. Give me a second, I'll try again. While it loads, let me explain what you're going to see."),
    P('أكمل: It looks like the server (be) down. / It seems (be) a cable problem. / It might (be) the battery.', 'Complete: It looks like the server (be) down. / It seems (be) a cable problem. / It might (be) the battery.',
      'is / to be / be', 'is / to be / be'),
    P('reset أم restart أم repair: ___ my password / ___ the computer / ___ the broken door', 'reset, restart or repair: ___ my password / ___ the computer / ___ the broken door',
      'reset / restart / repair', 'reset / restart / repair'),
    P('try + ing أم try to: Try (open) it in another browser. / I tried (call) you, but there was no answer.', 'try + ing or try to: Try (open) it in another browser. / I tried (call) you, but there was no answer.',
      'opening / to call', 'opening / to call'),
    P('زميل يقول: My screen is black. اكتب سؤالين وتعليمتين.', 'A colleague says: My screen is black. Write two questions and two instructions.',
      'مثل: Is the light on? What happened before that? Make sure the cable is in. Hold down the power button for five seconds.', 'Like: Is the light on? What happened before that? Make sure the cable is in. Hold down the power button for five seconds.'),
    P('مثّل العطل: قل الجمل الثلاث بصوت هادئ وبطيء، ثم انتقل إلى التسجيل. سجّل نفسك.', 'Act it out: say the three sentences in a calm, slow voice, and then move to the recording. Record yourself.',
      'اعتذار واحد على الأكثر، ولا لوم لأحد.', 'One apology at most, and nobody is blamed.')
  ],
  code: [
    { u: B('جمل الطوارئ', 'Emergency sentences'), p: "It looks like ___ .\nGive me a second. I'll ___ .\nWhile this loads, let me explain ___ .\nI don't want to waste your time. Let me show you the recording." }
  ],
  words: [
    W('connection', 'اتصال', 'the link to the internet or to a device', 'The connection dropped for a minute.'),
    W('frozen', 'متجمد، لا يستجيب', 'not moving, and not answering', 'My screen is frozen.'),
    W('out of order', 'معطّل', 'not working (for a machine)', 'The printer is out of order.'),
    W('repair', 'يصلح', 'to make a broken thing work again', 'They repaired the machine yesterday.'),
    W('reset', 'يعيد الضبط', 'to set back to the start', 'Reset your password from this page.'),
    W('plug in', 'يوصل بالكهرباء', 'to connect to electricity', 'Plug in your laptop before the call.'),
    W('unplug', 'يفصل عن الكهرباء', 'to take out the cable', 'Unplug it, and wait ten seconds.'),
    W('charger', 'شاحن', 'the thing that gives power to a battery', 'I left my charger at home.')
  ],
  drills: [
    SAY('It looks like the connection dropped.'),
    HEAR('اضغط **استمع**. الدعم الفني يعطيك ثلاث خطوات. اكتبها باختصار، بالأرقام.', 'Press **Listen**. The support person gives you three steps. Write them in short, with the number.',
      'First, unplug the charger. Then wait ten seconds. After that, hold down the power button, and tell me what you see.',
      'unplug charger, wait 10 s, hold power button',
      [RU('\\bunplug\\b', 'الخطوة الأولى', 'the first step'), RU('\\b(10|ten)\\b', 'كم ثانية تنتظر', 'how many seconds to wait'), RU('\\bbutton\\b', 'ماذا تضغط', 'what to hold down')],
      ['plug in charger, wait 10, button', 'unplug, wait 2 seconds, button'],
      [B('unplug عكس plug in. اسمع أول الكلمة.', 'unplug is the opposite of plug in. Listen to the start of the word.')]),
    FIX('It looks like that the server is down.', ['It looks like the server is down.'], [B('كلمة واحدة زائدة بعد like.', 'There is one word too many after like.')]),
    FIX('The screen freezed two times.', ['The screen froze two times.', 'The screen froze twice.'], [B('freeze فعل شاذ في الماضي.', 'freeze is irregular in the past.')]),
    WRITE('اقترح على زميل أن يجرب إعادة تشغيل البرنامج. ابدأ بـ Try واستعمل the app.', 'A colleague has a problem with the app. Suggest a restart, to see if it helps. Start with Try, and use the app.', ['Try restarting the app.', 'Try to restart the app.', 'Try restarting the app again.'],
      [B('try ثم الفعل بـ ing: جرّبه وانظر.', 'try and the verb in ing: do it, and see.')])
  ],
  read: [
    R('Cambridge Grammar — Seem', 'https://dictionary.cambridge.org/grammar/british-grammar/seem', 'صفحة قصيرة: seem مع صفة، و seem to مع فعل.', 'A short page: seem with an adjective, and seem to with a verb.'),
    R('Cambridge Grammar — Look', 'https://dictionary.cambridge.org/grammar/british-grammar/look', 'اقرأ look like و look as if.', 'Read look like and look as if.'),
    R('Google Meet Help — Present during a video meeting', 'https://support.google.com/meet/answer/9308856', 'اقرأ خطوات مشاركة الشاشة، وانقل ثلاث تعليمات.', 'Read the steps to share your screen, and copy three instructions.')
  ],
  challenge: B('اعمل عرضاً لصديق، واطلب منه أن يقطع عنك الإنترنت في لحظة لا تعرفها. هل بقيت هادئاً؟ كم ثانية مرت قبل الخطة البديلة؟', 'Give a demo to a friend, and ask them to turn off your internet at a moment that you do not know. Did you stay calm? How many seconds passed before plan B?'),
  quiz: [
    Q(B('الصفحة لا تفتح أمام العميل. أول جملة:', 'The page does not open in front of a client. Your first sentence:'), ["It looks like the page isn't loading. Give me a second.", 'Oh no, oh no! This never happens, I promise you!', 'Your internet is bad.', 'The demo is over.'], B('تصف ما يحدث بهدوء، وتقول ماذا ستفعل الآن.', 'You say calmly what is happening, and what you do now.')),
    Q(B('لست متأكداً من السبب. تقول:', 'You are not sure of the reason. You say:'), ['It seems to be a network problem.', 'It is 100% the network, believe me.', 'It seems be the network.', 'It looks like that the network.'], B('It seems to تقول رأيك، وتترك الباب مفتوحاً للفحص.', 'It seems to gives your idea, and leaves room for a check.')),
    Q(B('آلة القهوة لا تعمل، وعليها ورقة:', 'The coffee machine does not work. The paper on it says:'), ['Out of order', 'Out of office', 'Order now', 'Under construction site'], B('للأجهزة المعطلة. أما out of office فللإنسان الغائب.', 'It is for machines. out of office is for a person who is away.')),
    Q(B('نسيت كلمة المرور. تريد أن:', 'You forgot your password. You need to:'), ['reset it', 'repair it', 'restart it', 'unplug it'], B('reset: نعيد الشيء إلى البداية، ونضبط واحدة جديدة.', 'reset: we set it back to the start, and choose a new one.')),
    Q(B('Try ___ another browser, and see if it helps.', 'Try ___ another browser, and see if it helps.'), ['using', 'used', 'to be use', 'uses'], B('تجربة لنرى النتيجة، فيأتي بعد try الفعل بـ ing.', 'It is a test to see the result, so try takes ing.')),
    Q(B('حاولت دقيقتين ولم يعمل. الأفضل:', 'You tried for two minutes, and it still does not work. The best step:'), ['Let me show you the recording.', 'Please wait. It will work in the end, maybe.', 'Who touched this?', 'I will try twenty more times.'], B('تحترم وقتهم، وتنتقل إلى الخطة البديلة بهدوء.', 'You respect their time, and calmly move to plan B.')),
    T(B('اكتب الماضي من freeze:', 'Write the past of freeze:'), ['froze'], B('فعل شاذ: freeze ثم froze ثم frozen، بلا ed.', 'It is irregular: freeze, froze, frozen.')),
    T(B('أكمل بكلمة واحدة: ___ this loads, let me explain what it does.', 'Complete with one word: ___ this loads, let me explain what it does.'), ['While', 'As'], B('شيئان في الوقت نفسه: التحميل وكلامك أنت.', 'Two things at the same time: it loads, and you speak.')),
    O(B('رتّب تصرفك عند العطل:', 'Put your reaction in order:'), ['It looks like the connection dropped.', "Give me a second. I'll try again.", 'While this loads, let me explain.', 'OK, let me show you the recording.'], B('ما يحدث، ثم محاولة، ثم ملء الوقت، ثم الخطة البديلة.', 'What is happening, one try, fill the time, and then plan B.'))
  ]
};
