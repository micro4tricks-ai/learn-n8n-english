const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('نغمة الجملة', 'The music of a sentence'),
  goal: B('تضغط على الكلمات المهمة، وترفع صوتك أو تخفضه في مكانه، وتتوقف حيث يجب، وتغيّر المعنى بكلمة قوية واحدة.', 'Make the important words strong, let your voice go up or down in the right place, stop where you should, and change the meaning with one strong word.'),
  learn: [
    L(B('أيّ الكلمات قوية؟', 'Which words are strong?'),
      B("**قوية** لأنها تحمل المعنى: الأسماء، والأفعال، والصفات، والأرقام، والنفي.\n**خفيفة**: a, the, to, of, is, and, for.\n\n- The **BUILD** **FAILED** on the **STAGING** server.\n- We have **THREE** **BUGS** in the **REPORT**.\n- I **CAN'T** **OPEN** the **FILE**.\n\nاحذف الكلمات الخفيفة: build failed staging server. المعنى ما زال واضحاً، وهذا ما يسمعه الناس أولاً.\n\nلا تقرأ كل كلمة بالقوة نفسها، فذلك يتعب السامع.", "**Strong**, because they carry the meaning: nouns, verbs, adjectives, numbers and negatives.\n**Light**: a, the, to, of, is, and, for.\n\n- The **BUILD** **FAILED** on the **STAGING** server.\n- We have **THREE** **BUGS** in the **REPORT**.\n- I **CAN'T** **OPEN** the **FILE**.\n\nTake out the light words: build failed staging server. The meaning is still clear, and this is what people hear first.\n\nDo not read every word with the same strength. It makes the listener tired."),
      'We have three bugs in the report, and I can’t open the file.',
      B('النفي دائماً قوي: CAN\'T، NOT، NEVER. ضياعه يقلب المعنى.', 'Negatives are always strong: CAN\'T, NOT, NEVER. If people miss them, the meaning turns around.')),
    L(B('كلمة قوية تغيّر المعنى', 'One strong word changes the meaning'),
      B("الجملة نفسها، بأربعة معانٍ:\n- **I** didn't delete the file. (شخص آخر حذفه)\n- I didn't **DELETE** the file. (نقلته فقط)\n- I didn't delete the **FILE**. (حذفت شيئاً آخر)\n- I didn't delete **THAT** file. (حذفت ملفاً غيره)\n\nولهذا نستعمل الضغط لنصحح بلطف:\n- Is the meeting on Monday? — No, it's on **TUESDAY**.\n- Did you test it on Chrome? — I tested it on **FIREFOX**.", "The same sentence, with four meanings:\n- **I** didn't delete the file. (somebody else did)\n- I didn't **DELETE** the file. (I only moved it)\n- I didn't delete the **FILE**. (I deleted something else)\n- I didn't delete **THAT** file. (I deleted another one)\n\nSo we use stress to correct somebody in a friendly way:\n- Is the meeting on Monday? No, it's on **TUESDAY**.\n- Did you test it on Chrome? I tested it on **FIREFOX**."),
      "No, the meeting is on Tuesday, and not on Monday.",
      B('الضغط ليس صراخاً. ارفع النغمة قليلاً، وأطل الكلمة.', 'Strong is not loud. Go a little higher, and make the word longer.')),
    L(B('الصوت يصعد وينزل', 'The voice goes up and down'),
      B("- **↗ يصعد** في أسئلة yes / no: Is it ready ↗؟\n- **↘ ينزل** في الخبر: It's ready ↘.\n- **↘ ينزل** غالباً في أسئلة wh: Where's the log ↘?\n- **القائمة**: كل بند يصعد، والأخير ينزل: We need tests ↗, docs ↗, and a review ↘.\n- **↘ ↗ ينزل ثم يصعد**: كلامي لم ينته، أو عندي تحفّظ: It works ↘↗… (لكن)\n\nإن صعد صوتك في آخر خبر، بدا كأنك تسأل: The server is down↗؟", "- **↗ up** in yes / no questions: Is it ready ↗?\n- **↘ down** in a statement: It's ready ↘.\n- **↘ down** in most wh questions: Where's the log ↘?\n- **A list**: each item goes up, and the last one goes down: We need tests ↗, docs ↗, and a review ↘.\n- **↘↗ down and up**: I am not finished, or there is a but: It works ↘↗…\n\nIf your voice goes up at the end of a statement, it sounds like a question: The server is down↗?"),
      'We need tests, documentation, and a review.',
      B('هذه عادات عامة لا قوانين. اللهجات والأشخاص يختلفون فيها.', 'These are general habits, and not laws. Accents and people are different.')),
    L(B('توقف بين الأفكار', 'Stop between the ideas'),
      B("قسّم الجملة الطويلة إلى قطع، وتوقف لحظة بينها ( / ):\n\nThe client called this morning / and asked for two changes / but we can only do one / before Thursday.\n\n- داخل القطعة لا تتوقف: ✗ The / client / called.\n- بعد رقم أو اسم مهم توقف ثانية: It costs 900 dollars. / That includes training.\n- الصمت القصير أفضل من eeeh أو umm.\n\nوتوقّف قبل الكلمة المهمة أيضاً. الناس ينتبهون لما يأتي بعد الصمت.", "Cut a long sentence into pieces, and stop for a moment between them ( / ):\n\nThe client called this morning / and asked for two changes / but we can only do one / before Thursday.\n\n- Do not stop inside a piece: ✗ The / client / called.\n- After an important number or name, stop for a second: It costs 900 dollars. / That includes training.\n- A short silence is better than eeeh or umm.\n\nStop before the important word too. People listen to what comes after a silence."),
      'The client asked for two changes, but we can only do one before Thursday.',
      B('من يخاف من الصمت يسرع. البطء مع توقف يبدو أكثر ثقة من السرعة بلا توقف.', 'People who are afraid of silence go faster. Slow, with short stops, sounds more confident than fast with none.')),
    L(B('التصغير والمقارنة في الكلام', 'Comparing out loud'),
      B("في المقارنة تكون **الصفة** و**الرقم** أقوى الكلمات، و than خفيفة جداً:\n- It's **FAST**er than the **OLD** one. (تُسمع: thən)\n- It's the **FAST**est.\n- It's **TWICE** as fast.\n\nالنهاية **-er** خفيفة: fas-tə. و **-est** لا تُضغط.\n\nوصفة طويلة تأخذ more: It's **more** re**LI**able.\n\nاسمان من القواعد قد تسمعهما: **comparative** (faster) و **superlative** (the fastest).", "In a comparison, the **adjective** and the **number** are the strongest words, and than is very light:\n- It's **FAST**er than the **OLD** one. (it sounds like thən)\n- It's the **FAST**est.\n- It's **TWICE** as fast.\n\nThe ending **-er** is light: fas-tə. **-est** is not strong either.\n\nA long adjective takes more: It's **more** re**LI**able.\n\nTwo grammar names that you may hear: **comparative** (faster) and **superlative** (the fastest)."),
      'The new version is faster than the old one, and more reliable.',
      B('✗ more faster. صيغة واحدة تكفي: faster أو more reliable.', '✗ more faster. One form is enough: faster, or more reliable.'))
  ],
  practice: [
    P('ضع خطاً تحت الكلمات القوية: "The app is slow on old phones, but it works well on the new ones."', 'Underline the strong words: "The app is slow on old phones, but it works well on the new ones."',
      'app, slow, old, phones, works, well, new', 'app, slow, old, phones, works, well, new'),
    P("قل I didn't delete the file أربع مرات، وفي كل مرة كلمة قوية أخرى. ماذا يفهم السامع؟", "Say I didn't delete the file four times, with another strong word each time. What does the listener understand?",
      'I: شخص آخر. / delete: فعلت شيئاً آخر به. / file: حذفت شيئاً غيره. / didn’t: تنفي بقوة.', 'I: somebody else did it. / delete: I did something else to it. / file: I deleted another thing. / didn’t: a strong no.'),
    P('↗ أم ↘ ؟ Is it done? / It is done. / When is the call? / tests, docs, and a review', '↗ or ↘? Is it done? / It is done. / When is the call? / tests, docs, and a review',
      '↗ / ↘ / ↘ / ↗ ↗ ↘', '↗ / ↘ / ↘ / ↗ ↗ ↘'),
    P('قسّمها إلى قطع بعلامة / : "We tested the form yesterday and found two bugs but none of them can lose data."', 'Cut it into pieces with / : "We tested the form yesterday and found two bugs but none of them can lose data."',
      'We tested the form yesterday / and found two bugs / but none of them / can lose data.', 'We tested the form yesterday / and found two bugs / but none of them / can lose data.'),
    P('أصلح: It is more faster than before. / the most fast one / It is reliabler.', 'Correct these: It is more faster than before. / the most fast one / It is reliabler.',
      'It is faster than before. / the fastest one / It is more reliable.', 'It is faster than before. / the fastest one / It is more reliable.'),
    P('سجّل stand-up من أربع جمل. اسمعه: هل نزل صوتك في آخر كل خبر؟ وهل توقفت بين الأفكار؟', 'Record a stand-up of four sentences. Listen: does your voice go down at the end of each statement? Do you stop between the ideas?',
      'مثل: Yesterday / I fixed the login page ↘. Today / I’m testing the reports ↘. I have one blocker ↘: / I need access to the server ↘.', 'Like: Yesterday / I fixed the login page ↘. Today / I’m testing the reports ↘. I have one blocker ↘: / I need access to the server ↘.')
  ],
  code: [
    { u: B('جهّز جملة قبل أن تقولها', 'Prepare a sentence before you say it'), p: '1. The sentence: ___\n2. BIG letters for the strong words: ___\n3. / where I stop: ___\n4. ↗ or ↘ at the end: ___' }
  ],
  words: [
    W('rise', 'يصعد، يرتفع', 'to go up', 'Let your voice rise in this question.'),
    W('fall', 'ينزل', 'to go down', 'Your voice should fall at the end.'),
    W('microphone', 'ميكروفون', 'the thing that hears your voice', 'Your microphone is too far.'),
    W('comparative', 'صيغة المقارنة', 'the form like faster', 'Faster is a comparative.'),
    W('superlative', 'صيغة التفضيل', 'the form like the fastest', 'The best is a superlative.'),
    W('silence', 'صمت', 'when there is no sound', 'A short silence is fine.'),
    W('loud', 'عالي الصوت', 'with a lot of sound', 'The music is too loud.'),
    W('rhythm', 'إيقاع', 'a regular pattern of strong and light sounds', 'English has its own rhythm.')
  ],
  drills: [
    SAY("I can't open the file on the new server."),
    HEAR('اضغط **استمع**. المتحدث يصحح معلومتين. اكتب اليوم الصحيح والمتصفح الصحيح.', 'Press **Listen**. The speaker corrects two things. Write the right day and the right browser.',
      'No, the meeting is not on Monday. It is on Tuesday. And I did not test it on Chrome. I tested it on Firefox.',
      'Tuesday, Firefox',
      [RU('\\btuesday\\b', 'يوم الاجتماع', 'the day of the meeting'), RU('\\bfirefox\\b', 'المتصفح الذي جُرّب', 'the browser that was tested'), RU('^\\W*(monday|chrome)\\b', 'ابدأ بالمعلومة الصحيحة، لا بالخاطئة', 'start with the right information, and not the wrong one', { not: 1 })],
      ['Monday, Firefox', 'Tuesday, Chrome'],
      [B('المعلومة الخاطئة تأتي مع not، والصحيحة بعدها.', 'The wrong information comes with not, and the right one after it.')]),
    FIX('The new version is more faster than the old one.', ['The new version is faster than the old one.', 'The new version is much faster than the old one.'], [B('صيغة مقارنة واحدة تكفي.', 'One comparative form is enough.')]),
    SAY('We need tests, documentation, and a review before Thursday.'),
    WRITE('صحّح لزميلك بلطف: الاجتماع يوم الثلاثاء. استخدم No و the meeting is و on Tuesday.', 'Correct a colleague: the right day is Tuesday. Use No, the meeting is and on Tuesday.', ['No, the meeting is on Tuesday.', "No, the meeting's on Tuesday."],
      [B('No ثم فاصلة، ثم الجملة. واجعل TUESDAY قوية عندما تقولها.', 'No, a comma, and then the sentence. Make TUESDAY strong when you say it.')])
  ],
  read: [
    R('Cambridge Grammar — Intonation', 'https://dictionary.cambridge.org/grammar/british-grammar/intonation', 'اقرأ الأنواع الثلاثة: Falling و Rising و Fall-rise، مع أمثلتها.', 'Read the three types, falling, rising and fall-rise, with their examples.'),
    R('BBC Learning English — Pronunciation', 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation', 'افتح مقطعاً من Tim\'s Pronunciation Workshop.', "Open one video from Tim's Pronunciation Workshop."),
    R('TED — Talks', 'https://www.ted.com/talks', 'اختر حديثاً، واستمع إلى دقيقة منه، وعدّ مرات الصمت.', 'Choose a talk, listen to one minute, and count the silences.')
  ],
  challenge: B('خذ دقيقة من حديث تحبه، واكتب نصها. ضع الكلمات القوية بحروف كبيرة، و / عند كل توقف، ثم اقرأها مثله. لا تنشر النص: هو للتدريب فقط.', 'Take one minute of a talk that you like, and write its words. Put the strong ones in big letters, and a / for each stop. Then read it like the speaker. Do not post the text: it is only for practice.'),
  quiz: [
    Q(B('أيّ الكلمات قوية في: The server is down on Sunday؟', 'Which words are strong in: The server is down on Sunday?'), ['server, down, Sunday', 'the, is, on, and also Sunday', 'the, is', 'on'], B('الاسم والصفة واليوم تحمل المعنى، والباقي خفيف.', 'The noun, the adjective and the day carry the meaning.')),
    Q(B("I didn't delete THAT file. ماذا يفهم السامع؟", "I didn't delete THAT file. What does the listener understand?"), [B('حذفت ملفاً آخر', 'I deleted another file'), B('شخص آخر حذف كل الملفات من الخادم', 'another person deleted all the files on the server'), B('لم يُحذف شيء أبداً', 'nothing was ever deleted'), B('لا أعرف الملف', 'I do not know the file')], B('القوة على THAT تعني: ليس هذا بالذات، بل غيره.', 'With THAT strong, it means: not this one, but another.')),
    Q(B('Is it ready? صوتك في الآخر غالباً:', 'Is it ready? At the end, your voice most often goes:'), ['up ↗', 'down ↘', 'nowhere, it stops before the end', 'very low'], B('سؤال جوابه yes أو no، فيصعد الصوت في آخره.', 'The answer is yes or no, so the voice goes up at the end.')),
    Q(B('We need a, b, and c. أين ينزل الصوت؟', 'We need a, b, and c. Where does the voice go down?'), [B('مع c', 'with c'), B('مع a ثم b ثم c، كلها بالطريقة نفسها', 'with a, b and c, all in the same way'), B('مع a', 'with a'), B('مع need', 'with need')], B('النزول يقول للسامع إن القائمة انتهت هنا.', 'Going down tells the listener that the list is over.')),
    Q(B('أفضل من eeeh بين جملتين:', 'Better than eeeh between two sentences:'), [B('صمت قصير', 'a short silence'), B('أن تسرع أكثر حتى لا يقاطعك أحد', 'going faster, so that nobody interrupts you'), B('أن تعيد الجملة', 'saying the sentence again'), B('أن تعتذر', 'saying sorry')], B('الصمت القصير يعطيك وقتاً، ويجعل السامع ينتبه.', 'A short silence gives you time and makes people listen.')),
    Q(B('This tool is ___ than the old one.', 'This tool is ___ than the old one.'), ['more reliable', 'reliabler', 'more reliabler', 'most reliable'], B('الصفة الطويلة تأخذ more قبلها، ولا تأخذ er.', 'A long adjective takes more before it, and no er.')),
    T(B('أكمل بكلمة واحدة: Your voice goes down: it ___s. (عكس rise)', 'Complete with one word: Your voice goes down: it ___s. (the opposite of rise)'), ['fall'], B('الفعل fall ينزل، و rise يصعد، وهما فعلان شاذان.', 'fall means to go down, and rise to go up. Both are irregular.')),
    T(B('أكمل بصيغة المقارنة من fast: It is ___ than before.', 'Complete with the comparative of fast: It is ___ than before.'), ['faster'], B('صفة قصيرة: نضيف er، ولا نضيف more قبلها.', 'A short adjective takes er, with no more before it.')),
    O(B('رتّب قطع الجملة:', 'Put the pieces in order:'), ['The client called', 'and asked for two changes,', 'but we can only do one', 'before Thursday.'], B('كل قطعة فكرة، ونتوقف لحظة قصيرة بين القطع.', 'Each piece is one idea, and we stop for a moment between them.'))
  ]
};
