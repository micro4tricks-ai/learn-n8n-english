const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('كلمة أم كلمتان؟ والتحرير', 'One word or two? And editing'),
  goal: B('تعرف متى تكتب setup ومتى set up، وتحرر نصك في ثلاث جولات، وتحذف الكلام الزائد.', 'Know when to write setup and when set up, edit your text in three rounds, and take out words that do nothing.'),
  learn: [
    L(B('اسم بكلمة، وفعل بكلمتين', 'A noun in one word, a verb in two'),
      B("| الفعل (كلمتان) | الاسم أو الصفة (كلمة) |\n|---|---|\n| **set up** the server | the **setup** takes an hour |\n| **log in** here | the **login** page |\n| **back up** your files | make a **backup** |\n| **sign up** today | the **signup** form |\n| **check out** at 11 | the **checkout** page |\n\nالاختبار: غيّر الزمن. إن استطعت أن تقول **logged in**، فهو فعل، ويُكتب كلمتين.\n\n✗ Please login here. ✓ Please **log in** here.\n✗ I backuped it. ✓ I **backed** it **up**.", "| The verb (two words) | The noun or adjective (one word) |\n|---|---|\n| **set up** the server | the **setup** takes an hour |\n| **log in** here | the **login** page |\n| **back up** your files | make a **backup** |\n| **sign up** today | the **signup** form |\n| **check out** at 11 | the **checkout** page |\n\nThe test: change the time. If you can say **logged in**, it is a verb, so write two words.\n\n✗ Please login here. ✓ Please **log in** here.\n✗ I backuped it. ✓ I **backed** it **up**."),
      'Log in first, and then open the setup page.',
      B('على الأزرار تراهما معاً: Log in للفعل، و Login page للاسم.', 'On buttons you see both: Log in for the verb, and Login page for the noun.')),
    L(B('أزواج أخرى', 'Other pairs'),
      B("- **every day** = كل يوم: I test it **every day**.\n- **everyday** = عادي، قبل اسم: an **everyday** problem\n\n- **maybe** = ربما: **Maybe** it's the cache.\n- **may be** = قد يكون: It **may be** the cache.\n\n- **a lot** دائماً كلمتان. ✗ alot\n- **all right** في الكتابة الرسمية، لا alright.\n- **into** إلى الداخل: put it **into** the box. أما log **in to** the site فثلاث كلمات: log in + to.\n- **anymore** لم يعد / **any more** المزيد: Do you want **any more** tea?", "- **every day** = each day: I test it **every day**.\n- **everyday** = normal, before a noun: an **everyday** problem\n\n- **maybe** = possibly: **Maybe** it's the cache.\n- **may be** = could be: It **may be** the cache.\n\n- **a lot** is always two words. ✗ alot\n- **all right** in formal writing, and not alright.\n- **into** is to the inside: put it **into** the box. But log **in to** the site has log in + to.\n- **anymore** = not now, but before / **any more** = more of it: Do you want **any more** tea?"),
      "Maybe it's the cache, or it may be the network.",
      B('✗ It maybe the cache. ✓ It may be the cache. ✓ Maybe it’s the cache.', '✗ It maybe the cache. ✓ It may be the cache. ✓ Maybe it’s the cache.')),
    L(B('احذف ما لا يعمل', 'Take out what does nothing'),
      B("| طويل | قصير |\n|---|---|\n| in order to | **to** |\n| due to the fact that | **because** |\n| at this point in time | **now** |\n| a large number of | **many** |\n| is able to | **can** |\n| make a decision | **decide** |\n| It is important to note that … | (احذفها) |\n\nو very و really و just و basically: احذفها، ثم اقرأ. إن لم يتغير المعنى، فلا تُعدها.\n\nجملة فيها أكثر من 25 كلمة؟ اقسمها عند and أو which.", "| Long | Short |\n|---|---|\n| in order to | **to** |\n| due to the fact that | **because** |\n| at this point in time | **now** |\n| a large number of | **many** |\n| is able to | **can** |\n| make a decision | **decide** |\n| It is important to note that … | (take it out) |\n\nTake out very, really, just and basically. Then read it. If the meaning is the same, leave them out.\n\nMore than 25 words in a sentence? Cut it at and, or at which."),
      'We moved the server because it was slow.',
      B('القصير لا يعني الناقص. لا تحذف السبب ولا الرقم ولا الموعد.', 'Short does not mean that something is missing. Keep the reason, the number and the date.')),
    L(B('حرر في ثلاث جولات', 'Edit in three rounds'),
      B("لا تبحث عن كل شيء معاً:\n1. **المعنى**: هل أول فقرة تقول المهم؟ هل كل فقرة فكرة واحدة؟ احذف فقرات كاملة.\n2. **الجمل**: اقسم الطويلة، واحذف الزائد، وضع فاعلاً واضحاً: **The script deletes** it، لا It is deleted.\n3. **الكلمات**: قائمتك من اليوم الأول، والأسماء، والأرقام، والروابط.\n\nاترك بين الكتابة والتحرير ساعة على الأقل، ويوماً إن كان النص مهماً.\n\nواقرأ من **آخر جملة إلى أول جملة** في الجولة الثالثة: ترى الأخطاء لا القصة.", "Do not look for everything at the same time:\n1. **The meaning**: does the first paragraph say the important thing? Is there one idea in each paragraph? Take out full paragraphs.\n2. **The sentences**: cut the long ones, take out extra words, and say who does it: **The script deletes** it, and not It is deleted.\n3. **The words**: your list from day 1, the names, the numbers and the links.\n\nWait at least an hour between writing and editing, and a day for an important text.\n\nIn round 3, read from **the last sentence to the first**: you see the mistakes, and not the story."),
      'The script deletes old files every night.',
      B('من يصحح الفواصل قبل المعنى، يصحح فقرات سيحذفها بعد قليل.', 'If you correct commas before the meaning, you correct paragraphs that you will soon take out.')),
    L(B('كلمات تربط الفقرات', 'Words that join paragraphs'),
      B("- **أضيف**: also / **besides** / in addition\n- **أعارض**: however / **on the other hand**\n- **نتيجة**: so / as a result / therefore\n- **مثال**: for example / such as\n- **ترتيب**: first / then / finally\n- **أختم**: **in short** / to sum up\n\nواحدة لكل فقرة تكفي. فقرة فيها However، ثم Moreover، ثم Therefore، تتعب القارئ.\n\n**beside** = بجانب. **besides** = بالإضافة إلى.\nThe desk is **beside** the door. / **Besides** English, she speaks French.", "- **Add**: also / **besides** / in addition\n- **The opposite**: however / **on the other hand**\n- **A result**: so / as a result / therefore\n- **An example**: for example / such as\n- **An order**: first / then / finally\n- **The end**: **in short** / to sum up\n\nOne in each paragraph is enough. A paragraph with However, Moreover and Therefore makes the reader tired.\n\n**beside** = next to. **besides** = and also.\nThe desk is **beside** the door. / **Besides** English, she speaks French."),
      'Besides English, she speaks French.',
      B('✗ On the other side, it is cheap. ✓ On the other hand, it is cheap.', '✗ On the other side, it is cheap. ✓ On the other hand, it is cheap.'))
  ],
  practice: [
    P('كلمة أم كلمتان؟ Please ___ (log in/login). / The ___ (set up/setup) is easy. / ___ (Back up/Backup) your files.', 'One word or two? Please ___ (log in/login). / The ___ (set up/setup) is easy. / ___ (Back up/Backup) your files.',
      'log in / setup / Back up', 'log in / setup / Back up'),
    P('اختصر: In order to be able to make a decision, we need a large number of tests.', 'Make it short: In order to be able to make a decision, we need a large number of tests.',
      'To decide, we need many tests.', 'To decide, we need many tests.'),
    P('everyday أم every day؟ I read ___ . / It is an ___ task.', 'everyday or every day? I read ___ . / It is an ___ task.',
      'every day / everyday', 'every day / everyday'),
    P('خذ نصاً كتبته قبل شهر، واحذف منه 20% من الكلمات دون أن تحذف معلومة.', 'Take a text that you wrote a month ago, and take out 20% of the words, but no information.',
      'عدّ الكلمات قبل وبعد. والسبب والرقم والموعد باقية.', 'Count the words before and after. The reason, the number and the date are still there.'),
    P('اقسم إلى جملتين: We tested the new server for a week with real traffic and it was faster but it used more memory which costs more.', 'Cut it in two or three: We tested the new server for a week with real traffic and it was faster but it used more memory which costs more.',
      'مثل: We tested the new server for a week with real traffic. It was faster, but it used more memory. That costs more.', 'Like: We tested the new server for a week with real traffic. It was faster, but it used more memory. That costs more.'),
    P('maybe أم may be؟ ___ we should wait. / The key ___ wrong.', 'maybe or may be? ___ we should wait. / The key ___ wrong.',
      'Maybe / may be', 'Maybe / may be')
  ],
  code: [
    { u: B('التحرير في ثلاث جولات', 'Editing in three rounds'), p: '1. Meaning: first paragraph says ___ ; one idea in each paragraph\n2. Sentences: under 25 words; who does it?; no extra words\n3. Words: my list, names, numbers, links\nWords before: ___  after: ___' }
  ],
  words: [
    W('setup', 'الإعداد', 'how something is made ready', 'The setup takes ten minutes.'),
    W('everyday', 'عادي يحدث كل يوم', 'normal, not special', 'It is an everyday problem.'),
    W('maybe', 'ربما', 'possibly', 'Maybe the key is wrong.'),
    W('besides', 'بالإضافة إلى', 'and also', 'Besides testing, she writes docs.'),
    W('on the other hand', 'من ناحية أخرى', 'used for an opposite idea', 'On the other hand, it costs more.'),
    W('round', 'جولة', 'one of several times that you do a job', 'Edit the text in three rounds.'),
    W('revise', 'ينقّح النص', 'to change a text to make it better', 'I revised the first part.'),
    W('extra', 'زائد', 'more than you need', 'Take out the extra words.')
  ],
  drills: [
    SAY('Log in first, and then open the setup page.'),
    FIX('Please login to see your orders.', ['Please log in to see your orders.'], [B('هذا فعل. جرّب logged.', 'This is a verb. Try logged.')]),
    FIX('It maybe a problem with the network.', ['It may be a problem with the network.', "Maybe it's a problem with the network.", 'Maybe it is a problem with the network.'], [B('فعل بكلمتين بعد It.', 'After It we need a verb in two words.')]),
    WRITE('اختصر إلى خمس كلمات: Due to the fact that it was late, we stopped. ابدأ بـ We stopped.', 'Make it short: Due to the fact that it was late, we stopped. Start with We stopped.', ['We stopped because it was late.'],
      [B('كلمة واحدة بدل due to the fact that.', 'Use one word in place of due to the fact that.')]),
    FREE('حرر هذا النص إلى جملتين أو ثلاث، في أقل من 30 كلمة: In order to make a decision about the new tool, we did a large number of tests, and at this point in time it is important to note that it is faster but it is more expensive.', 'Edit this into two or three sentences, under 30 words: In order to make a decision about the new tool, we did a large number of tests, and at this point in time it is important to note that it is faster but it is more expensive.',
      'We did many tests to decide about the new tool. It is faster, but more expensive.',
      [RU('\\btests?\\b|\\btested\\b', 'الاختبارات', 'the tests'), RU('\\bfaster\\b', 'أنها أسرع', 'that it is faster'), RU('\\b(expensive|costs? more)\\b', 'أنها أغلى', 'that it costs more'), RU('\\bin order to\\b|at this point in time|important to note|a large number of', 'بلا العبارات الطويلة', 'none of the long phrases', { not: 1 }), SENT(2), RU('^\\s*(\\S+\\s+){30,}\\S+', 'أقل من 30 كلمة', 'under 30 words', { not: 1 })],
      ['In order to decide, we did tests. It is faster but expensive.', 'It is faster.'],
      [B('ابدأ بـ We did many tests …', 'Start with We did many tests …')])
  ],
  read: [
    R('Google — Self-editing', 'https://developers.google.com/tech-writing/two/editing', 'نصائح قصيرة للتحرير من دورة مجانية. اختر اثنتين وجرّبهما اليوم.', 'Short tips for editing from a free course. Choose two, and try them today.'),
    R('Cambridge Grammar — Maybe or may be?', 'https://dictionary.cambridge.org/grammar/british-grammar/maybe-or-may-be', 'اقرأ Typical error.', 'Read Typical error.'),
    R('Cambridge Grammar — Beside or besides?', 'https://dictionary.cambridge.org/grammar/british-grammar/besides', 'حرف واحد يغيّر المعنى.', 'One letter changes the meaning.')
  ],
  challenge: B('خذ أطول نص كتبته بالإنجليزية، وحرره في ثلاث جولات بينها ساعة. احفظ نسخة بعد كل جولة، واكتب سطراً عما تغيّر في كل واحدة. أيّ جولة حسّنت النص أكثر؟', 'Take the longest text that you have written in English, and edit it in three rounds with an hour between them. Keep a copy after each round, and write a line about what changed. Which round helped the most?'),
  quiz: [
    Q(B('الصحيح على زر الدخول، وهو فعل:', 'The verb on the button:'), ['Log in', 'Login in', 'Loggin', 'Log-ing'], B('الفعل كلمتان، بدليل logged in. أما login فاسم.', 'The verb has two words: think of logged in. login is a noun.')),
    Q(B('The ___ takes an hour.', 'The ___ takes an hour.'), ['setup', 'set up', 'sets up', 'setting-up it'], B('بعد the اسم، والاسم يُكتب كلمة واحدة: setup.', 'After the we need a noun, and the noun is one word.')),
    Q(B('I check my messages ___ .', 'I check my messages ___ .'), ['every day', 'everyday', 'every-day', 'all day every'], B('معناها كل يوم فتُكتب كلمتين، و everyday صفة قبل اسم.', 'It means each day, so it has two words. everyday goes before a noun.')),
    Q(B('أقصر شكل صحيح لـ due to the fact that:', 'The short form of due to the fact that is:'), ['because', 'so', 'due', 'fact'], B('كلمة واحدة تقول المعنى نفسه: السبب هو كذا.', 'One word gives the same meaning: the reason is this.')),
    Q(B('أول جولة في التحرير:', 'The first round of editing is about:'), [B('المعنى وترتيب الفقرات', 'the meaning and the order of paragraphs'), B('الفواصل', 'commas'), B('لون العناوين', 'the colour of the headings'), B('الإملاء', 'spelling')], B('لا فائدة من تصحيح فقرة قد تحذفها بعد دقيقة.', 'There is no point in correcting a paragraph that you may take out.')),
    Q(B('It is fast. ___ , it costs a lot.', 'It is fast. ___ , it costs a lot.'), ['On the other hand', 'On the other side', 'Besides of', 'In short of'], B('لفكرة معاكسة نقول hand، و other side مكان حقيقي.', 'For an opposite idea we say hand. The other side is a real place.')),
    T(B('أكمل بكلمة واحدة: Thanks a ___ for your help! (كثيراً)', 'Complete with one word: Thanks a ___ for your help! (very much)'), ['lot'], B('a lot كلمتان دائماً، ولا توجد كلمة alot.', 'a lot is always two words. There is no word alot.')),
    T(B('أكمل بكلمة واحدة: It ___ be the cache. (قد)', 'Complete with one word: It ___ be the cache. (it is possible)'), ['may', 'might', 'could'], B('هنا فعل مساعد وبعده be، فنكتبهما كلمتين: may be.', 'It is a helping verb and then be: two words.')),
    O(B('رتّب التحرير:', 'Put the editing in order:'), ['Wait an hour.', 'Check the meaning.', 'Make the sentences short.', 'Check words, names and links.'], B('راحة، ثم المعنى، ثم الجمل، ثم الكلمات في الآخر.', 'A break, the meaning, the sentences, and the words last.'))
  ]
};
