const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('المقطع القوي في الكلمة', 'The strong part of a word'),
  goal: B('تعرف أين يقع الضغط في كلمات عملك، وكيف يغيّر المعنى أحياناً، وكيف تجده في القاموس.', 'Know where the stress goes in the words of your work, how it sometimes changes the meaning, and how to find it in a dictionary.'),
  learn: [
    L(B('ما هو الضغط؟', 'What is stress?'),
      B("الكلمة الإنجليزية مقطع أو أكثر، وواحد منها **أقوى**: أطول وأعلى وأوضح. وبقية المقاطع قصيرة وخفيفة.\n\nفي هذا الأسبوع نكتب المقطع القوي بحروف كبيرة:\n- de-**PLOY**\n- de-**VEL**-op-er\n- **SER**-ver\n- **DA**-ta-base\n\nلماذا هو مهم؟ إذا قلت **DE**-ve-lo-per بضغط على الأول، فقد لا يفهمك السامع مع أن كل حروفك صحيحة. أذنه تبحث عن شكل الكلمة قبل حروفها.", "An English word has one part or more, and one of them is **stronger**: longer, higher and clearer. The other parts are short and light. Each part is a **syllable**.\n\nThis week we write the strong one in big letters:\n- de-**PLOY**\n- de-**VEL**-op-er\n- **SER**-ver\n- **DA**-ta-base\n\nWhy does it matter? If you say **DE**-ve-lo-per with the start strong, people may not understand you, although every letter is right. The ear looks for the shape of the word before its letters."),
      'The developer will deploy the database to a new server.',
      B('لا تجعل كل المقاطع متساوية في القوة. في الإنجليزية المقطع الخفيف يكاد يختفي: ser-vər.', 'Do not make all the parts equally strong. In English the light part almost disappears: ser-vər.')),
    L(B('جدها في القاموس', 'Find it in the dictionary'),
      B("افتح Cambridge واكتب deploy. تجد: **/dɪˈplɔɪ/**\n\nالعلامة الصغيرة **ˈ** تأتي **قبل** المقطع القوي مباشرة.\n\nتحتاج إلى أربعة أشياء فقط من هذه الرموز:\n- **ˈ** الضغط\n- **ː** الصوت طويل: /ʃiːp/\n- **ə** أخف صوت في الإنجليزية، كما في آخر server\n- **θ ð** صوتا th\n\nثم اضغط السماعة، وكرّر ثلاث مرات: ببطء، ثم بسرعة عادية، ثم داخل جملة.", "Open Cambridge and type deploy. You find: **/dɪˈplɔɪ/**\n\nThe small mark **ˈ** comes right **before** the strong syllable.\n\nYou need only four things from these symbols:\n- **ˈ** the stress\n- **ː** a long sound: /ʃiːp/\n- **ə** the lightest sound in English, as at the end of server\n- **θ ð** the two th sounds\n\nThen press the audio button, and repeat three times: slowly, at normal speed, and in a sentence."),
      'The small mark comes before the strong syllable.',
      B('القاموس يعطي نطقاً بريطانياً UK وأمريكياً US. اختر واحداً، وابق عليه.', 'The dictionary gives a UK sound and a US sound. Choose one, and stay with it.')),
    L(B('نهايات تخبرك بمكان الضغط', 'Endings that tell you'),
      B("مع هذه النهايات يقع الضغط على المقطع الذي **قبلها** مباشرة:\n- **-tion / -sion**: in-for-**MA**-tion، au-then-ti-**CA**-tion\n- **-ic**: au-to-**MAT**-ic، spe-**CIF**-ic\n- **-ity**: se-**CUR**-ity، pri-**OR**-ity\n- **-ical**: **TECH**-ni-cal\n\nلاحظ كيف يتحرك في العائلة الواحدة:\n- **AU**-to-mate، au-to-**MA**-tion، au-to-**MAT**-ic\n- a-**NAL**-y-sis، an-a-**LYT**-ics\n\nهذه القواعد تصيب غالباً، لا دائماً. القاموس هو الحكم.", "With these endings, the stress goes on the syllable right **before** them:\n- **-tion / -sion**: in-for-**MA**-tion, au-then-ti-**CA**-tion\n- **-ic**: au-to-**MAT**-ic, spe-**CIF**-ic\n- **-ity**: se-**CUR**-ity, pri-**OR**-ity\n- **-ical**: **TECH**-ni-cal\n\nSee how it moves in one family:\n- **AU**-to-mate, au-to-**MA**-tion, au-to-**MAT**-ic\n- a-**NAL**-y-sis, an-a-**LYT**-ics\n\nThese rules are right most of the time, but not always. The dictionary decides."),
      'Security is a priority, so we need automatic authentication.',
      B('النهاية ed- تضيف مقطعاً فقط بعد t أو d: test-ed و need-ed. أما fixed فمقطع واحد: fikst.', 'The ending -ed adds a syllable only after t or d: test-ed, need-ed. But fixed is one syllable: fikst.')),
    L(B('اسم أم فعل؟ الضغط يقرر', 'Noun or verb? The stress decides'),
      B("كلمات تُكتب بالشكل نفسه: **الاسم** ضغطه على الأول، و**الفعل** على الثاني:\n- a **RE**cord / to re**CORD**\n- an **IN**crease / to in**CREASE**\n- a **PRO**ject / to pro**JECT**\n- a **PRE**sent / to pre**SENT**\n- an **IM**port / to im**PORT**\n- a **PER**mit / to per**MIT**\n\nجملة واحدة فيها الاثنان: We re**CORD** every call and keep the **RE**cord for a year.\n\nوليست كل الكلمات كذلك: re**PORT** اسم وفعل بالضغط نفسه.", "Some words look the same: the **noun** is strong at the start, and the **verb** at the end:\n- a **RE**cord / to re**CORD**\n- an **IN**crease / to in**CREASE**\n- a **PRO**ject / to pro**JECT**\n- a **PRE**sent / to pre**SENT**\n- an **IM**port / to im**PORT**\n- a **PER**mit / to per**MIT**\n\nBoth in one sentence: We re**CORD** every call and keep the **RE**cord for a year.\n\nNot all words do this: re**PORT** has the same stress as a noun and as a verb."),
      'We record every call and keep the record for a year.',
      B('إن أخطأت هنا فسيفهمك الناس من الجملة غالباً. ابدأ بكلمات عملك، ثم بهذه الأزواج.', 'If you make a mistake here, the sentence will often save you. Start with the words of your work, and then do these pairs.')),
    L(B('اسمان معاً: الأول أقوى', 'Two nouns together: the first is stronger'),
      B("عندما يصبح اسمان شيئاً واحداً، نضغط على **الأول**:\n- a **PASS**word، a **KEY**board، a **WEB**site\n- a **DATA**base، a **CREDIT** card، a **CODE** review\n\nأما الصفة مع اسم، فالاسم أقوى أو مثلها:\n- a new **SER**ver، a long **MEET**ing\n\nقارن:\n- a **HOT** dog شطيرة\n- a hot **DOG** كلب يشعر بالحر", "When two nouns become one thing, the **first** one is stronger:\n- a **PASS**word, a **KEY**board, a **WEB**site\n- a **DATA**base, a **CREDIT** card, a **CODE** review\n\nWith an adjective and a noun, the noun is stronger, or as strong:\n- a new **SER**ver, a long **MEET**ing\n\nCompare:\n- a **HOT** dog is something that you eat\n- a hot **DOG** is a dog that feels hot"),
      'I need a code review before I change the password.',
      B('✗ pass-WORD بضغط على الثاني. الكلمة PASSword.', '✗ pass-WORD with the end strong. The word is PASSword.'))
  ],
  practice: [
    P('ضع خطاً تحت المقطع القوي، ثم تأكد من القاموس: developer / algorithm / analysis / component / parameter / variable', 'Underline the strong syllable, and then check in the dictionary: developer / algorithm / analysis / component / parameter / variable',
      'de-VEL-op-er / AL-go-rithm / a-NAL-y-sis / com-PO-nent / pa-RAM-e-ter / VAR-i-a-ble', 'de-VEL-op-er / AL-go-rithm / a-NAL-y-sis / com-PO-nent / pa-RAM-e-ter / VAR-i-a-ble'),
    P('قل العائلة بصوت عالٍ: automate, automation, automatic / secure, security / analyse, analysis, analytics', 'Say each family out loud: automate, automation, automatic / secure, security / analyse, analysis, analytics',
      'AU-to-mate, au-to-MA-tion, au-to-MAT-ic / se-CURE, se-CUR-ity / AN-a-lyse, a-NAL-y-sis, an-a-LYT-ics', 'AU-to-mate, au-to-MA-tion, au-to-MAT-ic / se-CURE, se-CUR-ity / AN-a-lyse, a-NAL-y-sis, an-a-LYT-ics'),
    P('اسم أم فعل؟ وأين الضغط؟ There was an increase in errors. / Prices increase every year. / Can I record this? / Open the record.', 'Noun or verb, and where is the stress? There was an increase in errors. / Prices increase every year. / Can I record this? / Open the record.',
      'IN-crease اسم / in-CREASE فعل / re-CORD فعل / RE-cord اسم', 'IN-crease, noun / in-CREASE, verb / re-CORD, verb / RE-cord, noun'),
    P('كم مقطعاً؟ fixed / tested / worked / needed / deployed / started', 'How many syllables? fixed / tested / worked / needed / deployed / started',
      'واحد / اثنان / واحد / اثنان / اثنان / اثنان. في deployed المقطعان من الكلمة نفسها.', 'one / two / one / two / two / two. In deployed, both syllables are from the word itself.'),
    P('سجّل عشر كلمات من عملك، ثم اسمع القاموس، ثم سجّلها مرة ثانية. كم كلمة تغيّرت؟', 'Record ten words of your work. Then hear them in the dictionary, and record them again. How many changed?',
      'لا يوجد جواب واحد. احتفظ بالتسجيل الأول: ستحتاج إليه في اليوم السادس.', 'There is no single answer. Keep the first recording: you will need it on day 6.'),
    P('افتح صفحة **تدريب الكلام** في هذا الموقع، واختر المستوى المتوسط، وقل خمس جمل.', 'Open the **Speaking practice** page of this site, choose Intermediate, and say five sentences.',
      'تُظهر الصفحة الكلمات التي فهمها المتصفح. وقد يخطئ المتصفح نفسه، فأعد الجملة قبل أن تحكم.', 'The page shows the words that the browser understood. The browser makes mistakes too, so try a sentence again before you decide.')
  ],
  code: [
    { u: B('بطاقة نطق لكلمة', 'A sound card for a word'), p: 'Word: ___\nStress: ___ (big letters for the strong part)\nIn a sentence: ___\nFirst try: ok / not yet\nAfter 3 days: ok / not yet' }
  ],
  words: [
    W('syllable', 'مقطع من كلمة', 'one part of a word with one vowel sound', 'Server has two syllables.'),
    W('stress', 'ضغط على مقطع', 'the strong part of a word or a sentence', 'The stress is on the first part.'),
    W('pronounce', 'ينطق', 'to say the sound of a word', 'How do you pronounce this name?'),
    W('pronunciation', 'النطق', 'the way that you say a word', 'Your pronunciation is clear.'),
    W('prefix', 'بادئة في أول الكلمة', 'letters at the start of a word that change it', 'The prefix re means again.'),
    W('suffix', 'لاحقة في آخر الكلمة', 'letters at the end of a word that change it', 'The suffix less means without.'),
    W('increase', 'زيادة، يزيد', 'to become more or bigger', 'Prices increase every year.'),
    W('analysis', 'تحليل', 'when you study something in detail', 'The analysis took two days.')
  ],
  drills: [
    SAY('The developer will deploy the new component today.'),
    HEAR('اضغط **استمع**. ستسمع كلمة record مرتين: مرة اسماً ومرة فعلاً. اكتب بالترتيب noun أو verb لكل مرة.', 'Press **Listen**. You will hear the word record two times: once as a noun and once as a verb. Write noun or verb for each one, in order.',
      'The record is from May. We record every call.',
      'noun, verb',
      [RU('\\bnoun\\b[\\s\\S]*\\bverb\\b|\\bthe record\\b[\\s\\S]*\\bwe record\\b', 'الترتيب الصحيح للمرتين', 'the right order of the two'), RU('^\\s*verb', 'المرة الأولى: هل قبلها the؟', 'the first one: is there a the before it?', { not: 1 })],
      ['verb, noun', 'noun, noun'],
      [B('بعد the يأتي اسم، وبعد we يأتي فعل.', 'A noun comes after the, and a verb after we.'), B('الاسم ضغطه على الأول: RE-cord.', 'The noun is strong at the start: RE-cord.')]),
    FIX('How do you pronunciation this word?', ['How do you pronounce this word?'], [B('بعد do you نحتاج إلى فعل. والفعل بحرف o زائد عن الاسم.', 'After do you we need a verb. The verb has an o that the noun does not have.')]),
    WRITE('اسأل أين الضغط في هذه الكلمة. استخدم Where is و the stress و in this word.', 'Ask which part of this word is strong. Use Where is, the stress and in this word.', ['Where is the stress in this word?', "Where's the stress in this word?"],
      [B('Where is ثم the stress ثم in this word.', 'Where is, then the stress, and then in this word.')]),
    SAY('Security is a priority, so we need automatic updates.')
  ],
  read: [
    R('Cambridge Dictionary — deploy', 'https://dictionary.cambridge.org/dictionary/english/deploy', 'اسمع النطقين UK و US، وابحث عن علامة الضغط.', 'Hear the UK and the US sound, and look for the stress mark.'),
    R('BBC Learning English — Pronunciation', 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation', 'افتح The Sounds of English، وشاهد مقطعاً واحداً.', 'Open The Sounds of English, and watch one video.'),
    R('YouGlish', 'https://youglish.com/', 'اسمع algorithm و component من ثلاثة أشخاص.', 'Hear algorithm and component from three people.')
  ],
  challenge: B('اختر عشرين مصطلحاً تقولها كل يوم في عملك، واكتبها في بطاقات نطق. ابدأ بالكلمات التي طلب منك أحد أن تعيدها.', 'Choose twenty words that you say every day at work, and write a sound card for each. Start with the words that somebody asked you to repeat.'),
  quiz: [
    Q(B('أين الضغط في developer؟', 'Where is the stress in developer?'), ['de-VEL-op-er', 'DE-vel-op-er', 'de-vel-OP-er', 'de-vel-op-ER'], B('المقطع الثاني هو القوي، والأخير يكاد يختفي.', 'The second syllable is strong, and the last one almost disappears.')),
    Q(B('في /dɪˈplɔɪ/ ماذا تعني العلامة ˈ ؟', 'In /dɪˈplɔɪ/, what does the mark ˈ mean?'), [B('المقطع الذي بعدها قوي', 'the next syllable is strong'), B('توقف هنا ثانية كاملة قبل أن تكمل الكلمة', 'stop here for a full second before you go on'), B('حرف لا يُنطق', 'a silent letter'), B('الكلمة جمع', 'the word is a plural')], B('العلامة تأتي قبل المقطع القوي مباشرة، لا بعده.', 'The mark comes right before the strong syllable, and not after it.')),
    Q(B('We need to ___ this meeting. (فعل: reCORD)', 'We need to ___ this meeting. (a verb: reCORD)'), [B('الضغط على المقطع الثاني', 'the second syllable is strong'), B('الضغط على المقطع الأول كما في الاسم', 'the first syllable is strong, as in the noun'), B('لا ضغط فيها', 'there is no stress'), B('المقطعان متساويان', 'both are the same')], B('الفعل record ضغطه على الثاني، والاسم على الأول.', 'The verb record is strong at the end, and the noun at the start.')),
    Q(B('مع النهاية -tion يقع الضغط:', 'With the ending -tion, the stress is:'), [B('على المقطع الذي قبلها', 'on the syllable before it'), B('على أول مقطع في الكلمة دائماً', 'always on the first syllable of the word'), B('على -tion', 'on -tion'), B('في أيّ مكان', 'anywhere')], B('مثل in-for-MA-tion و au-to-MA-tion، وهكذا أخواتها.', 'As in in-for-MA-tion and au-to-MA-tion, and many others.')),
    Q(B('كم مقطعاً في fixed؟', 'How many syllables does fixed have?'), ['1', '2', '3', '5'], B('نضيف مقطعاً مع ed فقط بعد t أو d، مثل tested.', '-ed adds a syllable only after t or d, as in tested.')),
    Q(B('أيّها النطق الصحيح؟', 'Which one is right?'), ['PASS-word', 'pass-WORD', 'PASS-WORD', 'pa-SSWORD'], B('اسمان صارا كلمة واحدة، فالأول منهما هو الأقوى.', 'Two nouns became one word, so the first one is stronger.')),
    T(B('أكمل بكلمة واحدة: Server has two ___ : ser and ver.', 'Complete with one word: Server has two ___ : ser and ver.'), ['syllables', 'parts'], B('كلمة syllable تعني مقطعاً، وهنا اثنان، فنضيف s.', 'A syllable is one part of a word. Here there are two, so we add s.')),
    T(B('أكمل بكلمة واحدة: How do you ___ this word? (تنطق)', 'Complete with one word: How do you ___ this word? (say its sound)'), ['pronounce', 'say'], B('الفعل pronounce، أما الاسم فهو pronunciation.', 'The verb is pronounce, and the noun is pronunciation.')),
    O(B('رتّب طريقة تعلم كلمة:', 'Put the steps for a new word in order:'), ['Find it in the dictionary', 'Hear the audio', 'Repeat it slowly', 'Use it in a sentence'], B('الشكل، ثم الصوت، ثم التكرار، ثم الاستعمال.', 'First you find it, then you hear it, repeat it and use it.'))
  ]
};
