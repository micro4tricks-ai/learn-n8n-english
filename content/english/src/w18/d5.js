const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU } = require('../lib');
module.exports = {
  title: B('الكلام المتصل، والراحة', 'Linked speech, and rest'),
  goal: B('تصل الكلمات ببعضها، وتفهم gonna و wanna، وتفرّق بين good و well، وتقول إنك متعب وتطلب راحة بأدب.', 'Join your words, understand gonna and wanna, tell good and well apart, and say politely that you are tired and need a break.'),
  learn: [
    L(B('الكلمات تلتصق', 'Words stick together'),
      B("في الكلام لا توجد مسافات بين الكلمات. إذا انتهت كلمة بحرف ساكن وبدأت التالية بحرف علة، انتقل الساكن إليها:\n- turn it off → tur-ni-toff\n- pick it up → pi-ki-tup\n- an error → a-nerror\n- log in again → lo-gi-na-gain\n\nوإذا التقى صوتان متشابهان نطقناهما مرة واحدة أطول:\n- a big group → bi-group\n- next task → nex-task\n\nابدأ بعبارة من كلمتين، وقلها عشر مرات حتى تصبح كلمة واحدة.", "In speech there are no spaces between words. When a word ends in a consonant and the next one starts with a vowel, the consonant moves over:\n- turn it off → tur-ni-toff\n- pick it up → pi-ki-tup\n- an error → a-nerror\n- log in again → lo-gi-na-gain\n\nWhen two sounds that are the same meet, we say them once, and a little longer:\n- a big group → bi-group\n- next task → nex-task\n\nStart with two words. Say them ten times, until they feel like one."),
      'Turn it off, wait a minute, and log in again.',
      B('الوصل لا يعني السرعة. تستطيع أن تصل الكلمات وأنت تتكلم ببطء.', 'Linked does not mean fast. You can join words and still speak slowly.')),
    L(B('gonna و wanna: افهمها، ولا تكتبها', 'gonna and wanna: understand them, do not write them'),
      B("| تسمع | المعنى |\n|---|---|\n| gonna | going to |\n| wanna | want to |\n| gotta | have got to |\n| lemme | let me |\n| gimme | give me |\n| kinda | kind of |\n| dunno | don't know |\n\nهي عادية في الكلام بين الزملاء. في الإيميل والمستندات اكتب الشكل الكامل: I'm **going to** send it today.\n\nوانتبه: gonna بمعنى going to قبل **فعل** فقط. مع مكان نقول going to كاملة: I'm going to the office.", "| You hear | It means |\n|---|---|\n| gonna | going to |\n| wanna | want to |\n| gotta | have got to |\n| lemme | let me |\n| gimme | give me |\n| kinda | kind of |\n| dunno | don't know |\n\nThey are normal when colleagues talk. In emails and documents, write the full form: I'm **going to** send it today.\n\nBe careful: gonna works only before a **verb**. With a place we say all of it: I'm going to the office."),
      'I am going to check the logs, and then I will call you.',
      B("✗ I'm gonna to call. كلمة gonna فيها to أصلاً. ✓ I'm gonna call.", "✗ I'm gonna to call. The to is already inside gonna. ✓ I'm gonna call.")),
    L(B('good أم well؟', 'good or well?'),
      B("**good** صفة، تصف اسماً: a **good** test.\n**well** ظرف، يصف فعلاً: The test works **well**.\n\nبعد feel و look و sound نستعمل صفة:\n- That **sounds good**.\n- The new page **looks good**.\n\nوعن الصحة:\n- I **feel good**: أنا سعيد ومرتاح.\n- I don't **feel well**: أنا مريض. (well هنا صفة بمعنى «بصحة جيدة»)", "**good** is an adjective, for a noun: a **good** test.\n**well** is an adverb, for a verb: The test works **well**.\n\nAfter feel, look and sound, we use an adjective:\n- That **sounds good**.\n- The new page **looks good**.\n\nAbout your health:\n- I **feel good**: I am happy and relaxed.\n- I don't **feel well**: I am ill. (here well is an adjective: in good health)"),
      "The new page looks good, and it works well on phones.",
      B('✗ The app works good. ✓ The app works well. تسمع الأولى في الكلام، ولا نكتبها.', '✗ The app works good. ✓ The app works well. You may hear the first one, but do not write it.')),
    L(B('tired أم exhausted؟', 'tired or exhausted?'),
      B("بعض الصفات قوية أصلاً، فلا نضع قبلها very:\n- very tired = **exhausted**\n- very big = **huge**\n- very bad = **terrible**\n\nمعها نستعمل really أو completely: I'm **completely exhausted**.\n\nو **-ed** لما تشعر به، و **-ing** لما يسبب الشعور:\n- I'm **tired**. / The trip was **tiring**.\n- I'm **relaxed**. / The music is **relaxing**.\n\n**have a headache**: عندي صداع. ونقول a headache مع a.", "Some adjectives are already strong, so we do not put very before them:\n- very tired = **exhausted**\n- very big = **huge**\n- very bad = **terrible**\n\nWith them we use really or completely: I'm **completely exhausted**.\n\n**-ed** is for what you feel, and **-ing** is for what gives you the feeling:\n- I'm **tired**. / The trip was **tiring**.\n- I'm **relaxed**. / The music is **relaxing**.\n\nWe say **a** headache: I **have a headache**."),
      'I was completely exhausted after the release, so I went home early.',
      B("✗ I'm very exhausted. ✓ I'm really tired، أو I'm exhausted.", "✗ I'm very exhausted. ✓ I'm really tired, or I'm exhausted.")),
    L(B('اطلب راحة', 'Ask for a break'),
      B("في اجتماع طويل:\n- Could we **take a** five-minute **break**?\n- Let's **stop here** and continue after lunch.\n\nعن نفسك، بلا تفاصيل:\n- I'm not feeling well today. I'm going to **rest** and come back tomorrow.\n- I need a day off on Monday. Is that OK?\n\nلزميل متعب:\n- You look tired. Do you want me to take this one?\n- **Get some rest.** It can wait until tomorrow.\n\nلا يلزمك أن تشرح مرضك لأحد في رسالة عمل. جملة واحدة وموعد عودتك يكفيان.", "In a long meeting:\n- Could we **take a** five-minute **break**?\n- Let's **stop here** and continue after lunch.\n\nAbout yourself, with no details:\n- I'm not feeling well today. I'm going to **rest** and come back tomorrow.\n- I need a day off on Monday. Is that OK?\n\nTo a tired colleague:\n- You look tired. Do you want me to take this one?\n- **Get some rest.** It can wait until tomorrow.\n\nYou do not have to explain an illness in a work message. One sentence and the day when you come back are enough."),
      'Could we take a five-minute break before the next topic?',
      B('✗ make a break. ✓ take a break أو have a break.', '✗ make a break. ✓ take a break, or have a break.'))
  ],
  practice: [
    P('صِل الكلمات بصوتك، خمس مرات لكل عبارة: turn it on / check it out / an old app / as soon as I can', 'Join the words, five times each: turn it on / check it out / an old app / as soon as I can',
      'tur-ni-ton / che-ki-tout / a-nol-dapp / a-soo-na-zai-can', 'tur-ni-ton / che-ki-tout / a-nol-dapp / a-soo-na-zai-can'),
    P("اكتبها كما في إيميل: I'm gonna test it. / I wanna see the log. / Lemme check. / I dunno why.", "Write them as in an email: I'm gonna test it. / I wanna see the log. / Lemme check. / I dunno why.",
      "I'm going to test it. / I want to see the log. / Let me check. / I don't know why.", "I'm going to test it. / I want to see the log. / Let me check. / I don't know why."),
    P('good أم well: It runs ___ . / a ___ idea / That sounds ___ . / She explains things ___ .', 'good or well: It runs ___ . / a ___ idea / That sounds ___ . / She explains things ___ .',
      'well / good / good / well', 'well / good / good / well'),
    P('-ed أم -ing: The meeting was (tire). / I am (tire). / a (relax) walk', '-ed or -ing: The meeting was (tire). / I am (tire). / a (relax) walk',
      'tiring / tired / relaxing', 'tiring / tired / relaxing'),
    P('اكتب رسالة من سطرين لمديرك: لست بخير اليوم، ومتى تعود، ومن يتابع العمل العاجل.', 'Write two lines to your manager: you are not well today, when you come back, and who follows the urgent work.',
      "مثل: Good morning, Sara. I'm not feeling well today, so I'm going to rest. I'll be back tomorrow, and Omar can help with anything urgent.", "Like: Good morning, Sara. I'm not feeling well today, so I'm going to rest. I'll be back tomorrow, and Omar can help with anything urgent."),
    P('قف الآن، ومدّ ذراعيك وظهرك دقيقة، وقل بصوتك ما تفعله: I am stretching my back.', 'Stand up now, stretch your arms and back for one minute, and say what you are doing: I am stretching my back.',
      'جمل بالمضارع المستمر، بصوت مسموع: I’m stretching my arms. I’m breathing slowly.', 'Sentences in the present continuous, out loud: I’m stretching my arms. I’m breathing slowly.')
  ],
  code: [
    { u: B('رسالة غياب ليوم واحد', 'A message for one day away'), p: "Good morning, ___ .\nI'm not feeling well today, so I'm going to rest.\nI'll be back ___ . If something is urgent, please ask ___ ." }
  ],
  words: [
    W('exhausted', 'مُنهَك', 'very, very tired', 'I was exhausted after the release.'),
    W('rest', 'يستريح، راحة', 'to stop work and get your energy back', 'Get some rest tonight.'),
    W('take a break', 'يأخذ استراحة', 'to stop for a short time', "Let's take a break at eleven."),
    W('stretch', 'يمدّد جسمه', 'to make your arms, legs or back long', 'Stand up and stretch every hour.'),
    W('headache', 'صداع', 'a pain in your head', 'I have a headache.'),
    W('energy', 'طاقة', 'the power to do things', 'I have more energy in the morning.'),
    W('relax', 'يسترخي', 'to become calm and rest', 'Relax your mouth when you say this sound.'),
    W('natural', 'طبيعي', 'normal, not forced', 'Linked words sound more natural.')
  ],
  drills: [
    SAY('Turn it off and log in again.'),
    HEAR('اضغط **استمع**. زميلة تترك رسالة صوتية. اكتب: ما بها، ومتى تعود، ومن يساعد.', 'Press **Listen**. A colleague leaves a voice message. Write what is wrong, when she comes back, and who can help.',
      'Hi, it is Mona. I have a headache, so I am going to rest today. I will be back on Wednesday. If something is urgent, please call Adam.',
      'headache, back Wednesday, call Adam',
      [RU('\\bheadache\\b', 'ما بها', 'what is wrong'), RU('\\bwednesday\\b', 'يوم العودة', 'the day when she comes back'), RU('\\badam\\b', 'من يساعد', 'the person who can help')],
      ['headache, back Monday, call Adam', 'she is tired, Wednesday'],
      [B('ثلاث معلومات بالترتيب: السبب، ثم اليوم، ثم الاسم.', 'Three facts in this order: the reason, the day, the name.')]),
    FIX('The new version works good.', ['The new version works well.'], [B('كلمة تصف الفعل works، لا اسماً.', 'You need the word that describes the verb works, and not a noun.')]),
    FIX("I'm gonna to call the client.", ["I'm going to call the client.", 'I am going to call the client.', "I'm gonna call the client."], [B('كلمة to مكررة. والأفضل في الكتابة الشكل الكامل.', 'There is one to too many. In writing, the full form is better.')]),
    WRITE('اطلب استراحة من عشر دقائق في اجتماع. ابدأ بـ Could we.', 'Ask for a break of ten minutes in a meeting. Start with Could we.', ['Could we take a ten-minute break?', 'Could we take a 10-minute break?', 'Could we have a ten-minute break?', 'Could we have a 10-minute break?', 'Could we take a break for ten minutes?', 'Could we take a break for 10 minutes?', 'Could we take a ten minute break?', 'Could we have a break for ten minutes?', 'Could we take a break of ten minutes?', 'Could we have a break of ten minutes?', 'Could we take a ten-minute break, please?'],
      [B('الفعل take مع a break. و ten-minute صفة قبل الاسم، بلا s.', 'The verb is take, with a break. ten-minute comes before the noun, with no s.')])
  ],
  read: [
    R('Cambridge Grammar — Good or well?', 'https://dictionary.cambridge.org/grammar/british-grammar/good-or-well', 'صفحة قصيرة: متى good ومتى well.', 'A short page: when to use good, and when well.'),
    R('BBC Learning English — Pronunciation', 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation', 'اختر حلقة عن وصل الكلمات من Tim\'s Pronunciation Workshop.', "Choose an episode about joining words in Tim's Pronunciation Workshop."),
    R('WHO — Mental health at work', 'https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work', 'اقرأ Key facts فقط، بصوت مسموع، وتوقف بين الأفكار.', 'Read only the Key facts, out loud, and stop between the ideas.')
  ],
  challenge: B('اضبط ساعة كل 50 دقيقة من العمل اليوم. عندما تدق، قف ومدّد ظهرك، وقل ثلاث جمل متصلة من الدرس الأول.', 'Set a timer for every 50 minutes of work today. When it rings, stand up, stretch your back, and say three linked sentences from the first lesson.'),
  quiz: [
    Q(B('كيف تُسمع turn it off في كلام طبيعي؟', 'How does turn it off sound in natural speech?'), ['tur-ni-toff', 'turn / it / off, with a stop after each word', 'tur-it-of', 'turn-off-it'], B('ينتقل الحرف الساكن إلى حرف العلة الذي بعده.', 'The consonant moves to the vowel that comes after it.')),
    Q(B("تسمع: I'm gonna deploy it. المعنى:", "You hear: I'm gonna deploy it. This means:"), ["I'm going to deploy it", 'I have already deployed it', 'I want to deploy it', 'I gave it to them'], B('كلمة gonna هي going to عندما نقولها بسرعة.', 'gonna is what going to becomes when we say it quickly.')),
    Q(B('أيّها مناسب في إيميل لعميل؟', 'Which one is right in an email to a client?'), ['Let me check and call you.', 'Lemme check and call you.', "I'm gonna check n call u.", 'Gimme a minute, I dunno.'], B('الأشكال القصيرة للكلام، والإيميل يأخذ الشكل الكامل.', 'The short forms are for speaking. An email takes the full form.')),
    Q(B('The backup works ___ .', 'The backup works ___ .'), ['well', 'good', 'goodly', 'very good'], B('نصف هنا الفعل works، فنحتاج إلى الظرف well بعده.', 'We describe the verb works, so we need the adverb well.')),
    Q(B('أيّها صحيح؟', 'Which one is correct?'), ["I'm completely exhausted.", "I'm very exhausted today.", "I'm exhausting.", "I'm a little exhausted very."], B('كلمة exhausted قوية أصلاً، فلا نضع very قبلها أبداً.', 'exhausted is already strong, so very does not go before it.')),
    Q(B('The trip was ___ , and now I am ___ .', 'The trip was ___ , and now I am ___ .'), ['tiring / tired', 'tired / tiring', 'tiring / tiring', 'tired / tired'], B('الرحلة سببت الشعور فتأخذ ing، وأنت تشعر به فتأخذ ed.', 'The trip gives the feeling: ing. You have the feeling: ed.')),
    T(B('أكمل بكلمة واحدة: Could we ___ a five-minute break?', 'Complete with one word: Could we ___ a five-minute break?'), ['take', 'have'], B('نقول take a break أو have a break، ولا نقول make.', 'We say take a break or have a break, and never make.')),
    T(B('اكتب الشكل الكامل من wanna:', 'Write the full form of wanna:'), ['want to'], B('كلمتان: want ثم to، ويأتي الفعل بعدهما مباشرة.', 'Two words: want and to, and then the verb comes.')),
    O(B('رتّب الرسالة:', 'Put the message in order:'), ['Good morning, Sara.', "I'm not feeling well today,", "so I'm going to rest.", "I'll be back tomorrow."], B('التحية، ثم السبب في جملة، ثم ماذا ستفعل، ثم موعد عودتك.', 'A greeting, the reason, what you will do, and when you come back.'))
  ]
};
