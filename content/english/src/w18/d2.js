const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('أصوات نخلط بينها', 'Sounds that we mix up'),
  goal: B('تفرّق بين p و b، و v و f، وصوتي th، وحرفي العلة القصير والطويل، وكلمات متشابهة مثل quite و quiet.', 'Tell p from b, v from f, the two th sounds, a short vowel from a long one, and words that look alike, such as quite and quiet.'),
  learn: [
    L(B('p و b', 'p and b'),
      B("**p** بلا اهتزاز في الحلق، ومعها هواء. **b** باهتزاز وبلا هواء.\n\n**اختبار الورقة**: ضع ورقة خفيفة أمام فمك. مع p تتحرك، ومع b لا تتحرك.\n\nأزواج يتغير معناها بحرف:\n- **p**ack يحزم / **b**ack ظهر، إلى الخلف\n- **p**ull يسحب / **b**ull ثور\n- **p**ush يدفع / **b**ush شجيرة\n- a **p**ie فطيرة / to **b**uy يشتري\n\nكلمات عملك فيها كثير من p: **p**ull، **p**ush، **p**rom**p**t، de**p**loy، a**pp**، **P**ython.", "**p** has no movement in the throat, and it comes with air. **b** moves the throat, with no air.\n\n**The paper test**: hold a thin paper in front of your mouth. It moves with p, and it does not move with b.\n\nPairs where one letter changes the meaning:\n- **p**ack your bag / go **b**ack\n- **p**ull a door / a **b**ull is an animal\n- **p**ush a door / a **b**ush is a small tree\n- a **p**ie to eat / to **b**uy a thing\n\nYour work has a lot of p: **p**ull, **p**ush, **p**rom**p**t, de**p**loy, a**pp**, **P**ython."),
      'Please pull the project and push your part of the app.',
      B('لا تبالغ في الهواء مع p في وسط الكلمة. أقوى ما يكون في أولها: push.', 'Do not add too much air to a p in the middle of a word. It is strongest at the start: push.')),
    L(B('v و f', 'v and f'),
      B("الشفة السفلى تلمس الأسنان العليا في الاثنين. الفرق في الحلق: **v** يهتز، و **f** لا يهتز. ضع يدك على حلقك.\n\n- **v**ery / **f**erry عبّارة\n- **v**an سيارة نقل / **f**an مروحة\n- sa**v**e يحفظ / sa**f**e آمن\n- lea**v**e يغادر / lea**f** ورقة شجر\n\nفي عملك: **v**ariable، **v**ersion، ser**v**er، sa**v**e.\n\nوكلمة **of** تُكتب بحرف f، وتُنطق v: a list **ov** names.", "In both, the lower lip touches the top teeth. The difference is in the throat: **v** moves it, and **f** does not. Put your hand on your throat.\n\n- **v**ery / a **f**erry is a boat\n- a **v**an is a car / a **f**an moves the air\n- sa**v**e a file / a sa**f**e place\n- lea**v**e the room / a lea**f** on a tree\n\nIn your work: **v**ariable, **v**ersion, ser**v**er, sa**v**e.\n\nAnd **of** has the letter f, but the sound v: a list **ov** names."),
      'Save the file in a safe place before you leave.',
      B('ser-fer تجعل السامع يتوقف. الشفة نفسها، وأضف الاهتزاز: ser-ver.', 'With ser-fer, people stop for a second. Use the same lip, and add the voice: ser-ver.')),
    L(B('صوتا th', 'The two th sounds'),
      B("طرف اللسان **بين الأسنان** في الاثنين:\n- **بلا اهتزاز**، مثل الثاء: **th**ink، **th**read، **th**ree، me**th**od، wid**th**\n- **باهتزاز**، مثل الذال: **th**is، **th**e، **th**ey، wi**th**out، o**th**er\n\nالعربية فيها ث و ذ، وهذه ميزة لك إن استعملتهما.\n\nالأخطاء المعتادة تغيّر الكلمة:\n- **th**ink يفكر / **s**ink حوض، يغرق\n- **th**ree ثلاثة / **t**ree شجرة\n- **th**read / **t**hread بصوت t: tread", "The end of the tongue goes **between the teeth** in both:\n- **with no voice**: **th**ink, **th**read, **th**ree, me**th**od, wid**th**\n- **with voice**: **th**is, **th**e, **th**ey, wi**th**out, o**th**er\n\nIf your language has these two sounds, use them: they are the same.\n\nThe usual mistakes change the word:\n- to **th**ink with your head / a **s**ink in the kitchen\n- the number **th**ree / a **t**ree in the garden\n- a **th**read in a program / to **t**read is to put your foot down"),
      'I think this method needs three threads.',
      B('ze و zis بدل the و this تُفهم غالباً، لكن sink بدل think قد تربك. ابدأ بالثانية.', 'People mostly understand ze and zis for the and this, but sink for think can confuse them. Work on that one first.')),
    L(B('قصير أم طويل؟', 'Short or long?'),
      B("- s**i**t / s**ea**t، sh**i**p / sh**ee**p، l**i**ve / l**ea**ve\n\nالفرق ليس في الطول وحده. مع **ee** تشدّ الشفتين كأنك تبتسم، ومع **i** القصيرة يرتخي فمك.\n\nفي العمل:\n- We **ship** on Friday. (نطلق، ليست sheep)\n- He will **leave** the team. / He **lives** in Cairo.\n- **fill** the form يملأ / **feel** good يشعر\n\nوانتبه إلى **sheet** و **beach**: اجعل ee طويلة وواضحة، فالقصيرة تعطي كلمة غير لائقة.", "- s**i**t / s**ea**t, sh**i**p / sh**ee**p, l**i**ve / l**ea**ve\n\nThe difference is not only the length. For **ee** you pull your lips as if you smile, and for the short **i** your mouth is relaxed.\n\nAt work:\n- We **ship** on Friday. (and not sheep)\n- He will **leave** the team. / He **lives** in Cairo.\n- **fill** in the form / **feel** good\n\nBe careful with **sheet** and **beach**: make the ee long and clear, because the short one gives a rude word."),
      'Fill in the sheet before you leave, and we will ship on Friday.',
      B('spreadsheet فيها sheet أيضاً. أطل الصوت، ولا أحد سيلاحظ شيئاً.', 'There is a sheet in spreadsheet too. Make it long, and nobody will notice anything.')),
    L(B('كلمات متشابهة', 'Words that look or sound alike'),
      B("**تتشابه في الكتابة**:\n- **quite** /kwaɪt/ إلى حد ما، مقطع واحد\n- **quiet** /ˈkwaɪət/ هادئ، مقطعان: kwai-et\n- **breath** /breθ/ نَفَس، اسم\n- **breathe** /briːð/ يتنفس، فعل\n\n**تُنطق بالشكل نفسه، وتُكتب بشكلين**:\n- **through** عبر / **threw** رمى\n- **write** يكتب / **right** صحيح\n- **their** لهم / **there** هناك\n\n**lead** لها نطقان: /liːd/ يقود، و /led/ معدن الرصاص. وماضي يقود هو **led**.", "**They look alike**:\n- **quite** /kwaɪt/ means a little or fairly, and has one syllable\n- **quiet** /ˈkwaɪət/ means with no noise, and has two: kwai-et\n- **breath** /breθ/ is a noun: take a breath\n- **breathe** /briːð/ is a verb: breathe slowly\n\n**They sound the same, but we write them in two ways**:\n- go **through** the list / she **threw** the ball\n- **write** a test / the **right** answer\n- **their** code / over **there**\n\n**lead** has two sounds: /liːd/ to be in front, and /led/ the metal. The past of the first one is **led**."),
      'It is quite quiet here, so take a breath and start the call.',
      B('✗ She lead the project last year. الماضي led، بلا a.', '✗ She lead the project last year. The past is led, with no a.'))
  ],
  practice: [
    P('اختبار الورقة: قل كل زوج خمس مرات: pack / back، pull / bull، push / bush. متى تتحرك الورقة؟', 'The paper test: say each pair five times: pack / back, pull / bull, push / bush. When does the paper move?',
      'تتحرك مع p فقط: pack, pull, push.', 'It moves only with p: pack, pull, push.'),
    P('ضع يدك على حلقك، وقل: very / ferry، save / safe، server. في أيّ حرف يهتز؟', 'Put your hand on your throat, and say: very / ferry, save / safe, server. Which letter moves it?',
      'مع v: very، save، و v في server.', 'The v: very, save, and the v in server.'),
    P('قسّم إلى قائمتين، بلا اهتزاز وباهتزاز: think / this / method / without / three / they / width / other', 'Make two lists, with no voice and with voice: think / this / method / without / three / they / width / other',
      'بلا اهتزاز: think, method, three, width. باهتزاز: this, without, they, other.', 'No voice: think, method, three, width. With voice: this, without, they, other.'),
    P('اقرأ ثلاث مرات، ثم سجّل: "I think the third thread is through with this method."', 'Read it three times, and then record it: "I think the third thread is through with this method."',
      'لسانك بين أسنانك سبع مرات: think, the, third, thread, through, with, this. وثامنة في method.', 'Your tongue is between your teeth seven times: think, the, third, thread, through, with, this. And an eighth time in method.'),
    P('quite أم quiet؟ breath أم breathe؟ lead أم led؟ The office is ___ today. / It is ___ hard. / Take a deep ___ . / She ___ the team last year.', 'quite or quiet, breath or breathe, lead or led? The office is ___ today. / It is ___ hard. / Take a deep ___ . / She ___ the team last year.',
      'quiet / quite / breath / led', 'quiet / quite / breath / led'),
    P('في صفحة **تدريب الكلام** قل خمس جمل فيها p و v و th. أيّ كلمة لم يفهمها المتصفح؟', 'On the **Speaking practice** page, say five sentences with p, v and th. Which word did the browser not understand?',
      'أعد الكلمة وحدها، ثم في الجملة. وإن تكررت، فأضفها إلى بطاقات النطق.', 'Say the word alone, and then in the sentence. If it happens again, add it to your sound cards.')
  ],
  code: [
    { u: B('عندما لا يفهمون كلمة', "When people don't get a word"), p: 'Sorry, I mean ___, with a ___.\nLet me spell it: ___.' }
  ],
  words: [
    W('quiet', 'هادئ', 'with no noise', 'The office is quiet today.'),
    W('quite', 'إلى حد ما', 'a little, or fairly', 'The test is quite long.'),
    W('breath', 'نَفَس', 'the air that goes in and out', 'Take a deep breath.'),
    W('breathe', 'يتنفس', 'to take air in and out', 'Breathe slowly before you speak.'),
    W('lead', 'يقود', 'to be in front and guide others', 'Who will lead the meeting?'),
    W('through', 'عبر، من خلال', 'from one side to the other', 'Let us go through the list.'),
    W('raw', 'خام، لم يُعالج', 'not changed or cooked yet', 'Save the raw data first.'),
    W('throat', 'حلق', 'the inside of your neck', 'My throat hurts today.')
  ],
  drills: [
    SAY('Please push your part of the project.'),
    HEAR('اضغط **استمع**. ستسمع ثلاث جمل قصيرة. اكتب من كل جملة كلمة واحدة: ship أم sheep؟ live أم leave؟ fill أم feel؟', 'Press **Listen**. You will hear three short sentences. Write one word from each: ship or sheep? live or leave? fill or feel?',
      'We ship on Friday. I leave at five. Please fill in the form.',
      'ship, leave, fill',
      [RU('\\bship\\b', 'الجملة الأولى', 'the first sentence'), RU('\\bleave\\b', 'الجملة الثانية', 'the second sentence'), RU('\\bfill\\b', 'الجملة الثالثة', 'the third sentence'), RU('\\b(sheep|live|feel)\\b', 'كلمة واحدة فقط من كل زوج', 'only one word from each pair', { not: 1 })],
      ['sheep, leave, feel', 'ship, live, fill'],
      [B('المعنى يساعدك أيضاً: ماذا يفعل فريق يوم الجمعة؟', 'The meaning helps too: what does a team do on Friday?')]),
    FIX('She lead the project last year.', ['She led the project last year.'], [B('last year ماضٍ. والماضي من lead ثلاثة أحرف.', 'last year is in the past. The past of lead has three letters.')]),
    SAY('I think this method is quite safe.'),
    FIX('Please be quite. I am on a call.', ['Please be quiet. I am on a call.', "Please be quiet. I'm on a call."], [B('هادئ مقطعان: kwai-et. أين يأتي حرف e؟', 'The word for no noise has two syllables: kwai-et. Where does the e go?')])
  ],
  read: [
    R('BBC Learning English — Pronunciation', 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation', 'اختر من The Sounds of English صوتاً واحداً يصعب عليك.', 'From The Sounds of English, choose one sound that is hard for you.'),
    R('Wikipedia — Minimal pair', 'https://en.wikipedia.org/wiki/Minimal_pair', 'اقرأ أول فقرة، ثم اجمع خمسة أزواج من الجدول.', 'Read the first paragraph, and then collect five pairs from the table.'),
    R('YouGlish', 'https://youglish.com/', 'اسمع quiet ثم quite، ثلاثة أشخاص لكل واحدة.', 'Hear quiet and then quite, three people for each.')
  ],
  challenge: B('اكتب عشرة أزواج مثل ship و sheep. سجّل واحدة من كل زوج بترتيب تختاره، وأعط التسجيل لشخص ليكتب ما سمع. كم كلمة أصاب؟', 'Write ten pairs like ship and sheep. Record one word from each pair, in any order. Give the recording to somebody, who writes what they hear. How many are right?'),
  quiz: [
    Q(B('مع أيّ حرف تتحرك الورقة أمام فمك؟', 'With which letter does the paper in front of your mouth move?'), ['p', 'b', 'v', 'm'], B('مع p يخرج هواء قوي من الفم، ومع b لا يخرج مثله.', 'p comes with a lot of air, and b does not.')),
    Q(B('الفرق بين v و f:', 'The difference between v and f is:'), [B('الحلق يهتز مع v', 'the throat moves with v'), B('الشفتان تُغلقان تماماً مع v ثم تُفتحان بسرعة', 'both lips close completely with v and open fast'), B('v أطول دائماً', 'v is always longer'), B('لا فرق', 'nothing')], B('الشفة والأسنان في المكان نفسه، والصوت هو الفرق.', 'The lip and the teeth are in the same place. The voice is different.')),
    Q(B('أين اللسان في think؟', 'Where is the tongue in think?'), [B('بين الأسنان', 'between the teeth'), B('خلف الأسنان السفلى بعيداً في الحلق', 'far back in the throat, behind everything'), B('لا يتحرك', 'it does not move'), B('على الشفة العليا', 'on the top lip')], B('هو صوت الثاء العربي نفسه، بلا اهتزاز في الحلق.', 'It is the th with no voice, and the tongue touches the teeth.')),
    Q(B('أيّ كلمة فيها th باهتزاز؟', 'Which word has a th with voice?'), ['this', 'think', 'three', 'method'], B('ضع يدك على حلقك: في this يهتز، وفي think لا.', 'Put your hand on your throat: this moves it, and think does not.')),
    Q(B('الغرفة بلا صوت. It is very ___ .', 'There is no noise in the room. It is very ___ .'), ['quiet', 'quite', 'quit', 'quietly'], B('كلمة quiet مقطعان وتعني هادئاً، و quite مقطع واحد.', 'quiet has two syllables and means no noise. quite has one.')),
    Q(B('She ___ a team of ten people in 2024.', 'She ___ a team of ten people in 2024.'), ['led', 'lead', 'leads', 'leaded'], B('الماضي من lead هو led، ويُنطق على وزن red.', 'The past of lead is led, and it sounds like red.')),
    T(B('اكتب الكلمة: a noun, the air that goes in and out: take a deep ___ .', 'Write the word: a noun, the air that goes in and out: take a deep ___ .'), ['breath'], B('الاسم breath بلا e في آخره، والفعل breathe.', 'The noun breath has no e at the end, and the verb is breathe.')),
    T(B('تُنطق مثل threw، وتعني من جهة إلى الأخرى. اكتبها.', 'It sounds like threw, and means from one side to the other. Write it.'), ['through'], B('الكلمتان بصوت واحد، والجملة تخبرك أيهما المقصودة.', 'The two words have one sound, and the sentence tells you which.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Take', 'a deep breath', 'before', 'you start', 'the call.'], B('الفعل، ثم breath الاسم، ثم before مع جملة.', 'The verb, then the noun breath, and then before with a sentence.'))
  ]
};
