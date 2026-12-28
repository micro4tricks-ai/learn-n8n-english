const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('كلمات تُسمع واحدة وتُكتب مختلفة', 'Words that sound the same'),
  goal: B('تفرّق في الكتابة بين its و it’s، و your و you’re، و their و there و they’re، و then و than، و to و too، و whose و who’s.', 'Tell these apart when you write: its and it’s, your and you’re, their, there and they’re, then and than, to and too, whose and who’s.'),
  learn: [
    L(B('اختبار الفك', 'The long-form test'),
      B("الفاصلة العليا هنا تعني حرفاً محذوفاً. فكّ الكلمة:\n- **it's** = it is / it has\n- **you're** = you are\n- **they're** = they are\n- **who's** = who is / who has\n\nوبلا فاصلة = ملكية: **its**، و **your**، و **their**، و **whose**.\n\nالاختبار: ضع الشكل الطويل. هل بقيت الجملة صحيحة؟\n- The app lost (its/it's) settings. → lost **it is** settings؟ لا. إذن **its**.\n- (Its/It's) ready. → **It is** ready؟ نعم. إذن **It's**.\n\nالمدقق الآلي لا يمسك هذا دائماً، لأن الكلمتين موجودتان.", "Here the apostrophe shows that a letter is missing. Say the long form:\n- **it's** = it is / it has\n- **you're** = you are\n- **they're** = they are\n- **who's** = who is / who has\n\nWith no apostrophe, it says who owns it: **its**, **your**, **their**, **whose**.\n\nThe test: use the long form. Is the sentence still right?\n- The app lost (its/it's) settings. → lost **it is** settings? No. So it is **its**.\n- (Its/It's) ready. → **It is** ready? Yes. So it is **It's**.\n\nA spell checker does not always find this, because both words exist."),
      "It's ready, and its settings are saved.",
      B("✗ The tool and it's users. ✓ The tool and its users.", "✗ The tool and it's users. ✓ The tool and its users.")),
    L(B('their و there و they’re', 'their, there and they’re'),
      B("ثلاث كلمات بصوت واحد:\n- **their** = ملكهم: **their** orders\n- **there** = هناك، أو there is: Put it **there**. / **There** are two errors.\n- **they're** = they are: **They're** late.\n\nجملة فيها الثلاث:\n**They're** over **there** with **their** laptops.\n\nحيلة: **there** فيها **here**، وكلتاهما مكان.\n\nو **your** / **you're** بالطريقة نفسها:\n**You're** going to need **your** password.", "Three words with one sound:\n- **their** = it belongs to them: **their** orders\n- **there** = in that place, or there is: Put it **there**. / **There** are two errors.\n- **they're** = they are: **They're** late.\n\nA sentence with all three:\n**They're** over **there** with **their** laptops.\n\nA trick: **there** has **here** in it, and both are places.\n\n**your** and **you're** work in the same way:\n**You're** going to need **your** password."),
      "They're over there with their laptops.",
      B('✗ Your welcome. ✓ You’re welcome. تُكتب كل يوم في الدردشة.', '✗ Your welcome. ✓ You’re welcome. You write it every day in chat.')),
    L(B('then و than', 'then and than'),
      B("- **than** للمقارنة: faster **than**، و more **than**، و rather **than**\n- **then** للزمن والترتيب: Save it, and **then** close it.\n- **then** بعد if: If it fails, **then** send an alert.\n\nالاختبار: هل تستطيع أن تضع **after that**؟ إذن **then**.\n\n✗ It is better then before.\n✓ It is better **than** before.\n\n✗ First test it, than send it.\n✓ First test it, **then** send it.\n\nفي الكود أيضاً: if … **then** … else.", "- **than** is for comparing: faster **than**, more **than**, rather **than**\n- **then** is for time and order: Save it, and **then** close it.\n- **then** after if: If it fails, **then** send an alert.\n\nThe test: can you say **after that**? Then it is **then**.\n\n✗ It is better then before.\n✓ It is better **than** before.\n\n✗ First test it, than send it.\n✓ First test it, **then** send it.\n\nIt is the same in code: if … **then** … else."),
      'Test it first, and then check if it is faster than before.',
      B('بعد كل صفة مقارنة، مثل better و faster و more، تأتي than.', 'After better, faster, more and other comparing words, we use than.')),
    L(B('to و too و two، و whose و who’s', 'to, too and two; whose and who’s'),
      B("- **to**: اتجاه أو قبل الفعل: send **to** Omar، و want **to** go\n- **too**: أيضاً، أو أكثر من اللازم: Me **too**. / It's **too** slow.\n- **two**: العدد 2\n\n**too** لها o زائدة، ومعناها فيه زيادة.\n\n- **whose** = لمن، أو الذي له: **Whose** key is this? / a client **whose** order was lost\n- **who's** = who is: **Who's** on call today?\n\n**too slow** (سلبية: لا يصلح) غير **very slow** (بطيء جداً، وقد يصلح).", "- **to**: a direction, or before a verb: send **to** Omar, want **to** go\n- **too**: also, or more than is good: Me **too**. / It's **too** slow.\n- **two**: the number 2\n\n**too** has one more o, and its meaning has more in it.\n\n- **whose** = of which person: **Whose** key is this? / a client **whose** order was lost\n- **who's** = who is: **Who's** on call today?\n\n**too slow** (bad: we cannot use it) is not the same as **very slow** (we may still use it)."),
      "It's too slow for two hundred users, and it costs too much.",
      B('✗ a client who his order was lost ✓ a client whose order was lost', '✗ a client who his order was lost ✓ a client whose order was lost')),
    L(B('اصنع مدققك الخاص', 'Make your own checker'),
      B("كل كاتب له أخطاء تتكرر. اجمع أخطاءك في قائمة:\n1. افتح آخر عشر رسائل كتبتها.\n2. ابحث بـ Ctrl+F عن: its، و it's، و then، و than، و to، و your.\n3. اختبر كل واحدة.\n4. اكتب في ملفك ما أخطأت فيه فقط.\n\nوقبل أن ترسل شيئاً مهماً:\n- اقرأه **بصوت عالٍ** ببطء.\n- ابحث عن كلمات قائمتك فقط. دقيقة واحدة تكفي.\n\nوإن استعملت ذكاء اصطناعياً، فاطلب السبب:\n**List my mistakes with a short reason. Do not rewrite the text.**", "Every writer makes the same mistakes again and again. Collect yours in a list:\n1. Open the last ten messages that you wrote.\n2. Use Ctrl+F to find: its, it's, then, than, to, your.\n3. Test each one.\n4. In your file, write only the ones that you got wrong.\n\nBefore you send something important:\n- Read it **aloud**, slowly.\n- Look only for the words in your list. One minute is enough.\n\nIf you use an AI, ask for the reason:\n**List my mistakes with a short reason. Do not rewrite the text.**"),
      'List my mistakes with a short reason.',
      B('إن أعاد الذكاء الاصطناعي كتابة النص كله، ضاع التعلّم. اطلب القائمة فقط.', 'If the AI writes the text again for you, you learn nothing. Ask only for the list.'))
  ],
  practice: [
    P('أكمل: ___ a good tool, but ___ price is high. (its / it’s)', 'Complete: ___ a good tool, but ___ price is high. (its / it’s)',
      'It’s / its', 'It’s / its'),
    P('أكمل: ___ waiting over ___ with ___ manager. (their / there / they’re)', 'Complete: ___ waiting over ___ with ___ manager. (their / there / they’re)',
      'They’re / there / their', 'They’re / there / their'),
    P('صحّح: Your late again. / It’s faster then the old one. / I have to much work.', 'Correct: Your late again. / It’s faster then the old one. / I have to much work.',
      'You’re / than / too much', 'You’re / than / too much'),
    P('أكمل: ___ laptop is this? / ___ coming to lunch? (whose / who’s)', 'Complete: ___ laptop is this? / ___ coming to lunch? (whose / who’s)',
      'Whose / Who’s', 'Whose / Who’s'),
    P('افتح آخر عشر رسائل إنجليزية كتبتها، وابحث عن its و then و to و your.', 'Open the last ten English messages that you wrote, and look for its, then, to and your.',
      'اكتب عدد الأخطاء. الصفر ممكن، والعشرة عادية.', 'Write the number of mistakes. Zero is possible, and ten is normal.'),
    P('اكتب فقرة من خمس جمل فيها: it’s، و its، و than، و then، و too.', 'Write a paragraph of five sentences with it’s, its, than, then and too.',
      'اختبر كل it’s بـ it is، وكل then بـ after that.', 'Test every it’s with it is, and every then with after that.')
  ],
  code: [
    { u: B('قائمتي قبل الإرسال', 'My list before I send'), p: "[ ] it's = it is? If not, its\n[ ] you're = you are? If not, your\n[ ] comparing? than. After that? then\n[ ] more than is good? too\n[ ] my own mistakes: ___ , ___" },
    { u: B('طلب إلى ذكاء اصطناعي', 'A request to an AI'), p: 'Here is a text that I wrote. List my mistakes with a short reason for each. Do not rewrite the text.\n\n___' }
  ],
  words: [
    W('homophone', 'كلمة لها صوت كلمة أخرى', 'a word that sounds like another word', 'Their and there are homophones.'),
    W('mix up', 'يخلط بين شيئين', 'to think that one thing is another', 'I often mix up then and than.'),
    W('whose', 'لمن', 'of which person', 'Whose bag is this?'),
    W('than', 'من (للمقارنة)', 'used to compare two things', 'This way is faster than that one.'),
    W('spell checker', 'مدقق إملائي', 'a tool that finds spelling mistakes', 'The spell checker did not find it.'),
    W('trick', 'حيلة تساعد على التذكّر', 'an easy way to remember or do something', 'Here is a trick to remember it.'),
    W('confuse', 'يخلط أو يُربك', 'to make it hard to understand', 'These two words confuse everyone.'),
    W('pair', 'زوج', 'two things that go together', 'Its and it’s are a famous pair.')
  ],
  drills: [
    SAY("They're over there with their laptops."),
    FIX("The app lost it's settings after the update.", ['The app lost its settings after the update.'], [B('جرّب it is في مكانها.', 'Put it is in its place.')]),
    FIX('The new version is much faster then the old one.', ['The new version is much faster than the old one.'], [B('هذه مقارنة.', 'This compares two things.')]),
    FIX('We have a client who his order was lost.', ['We have a client whose order was lost.'], [B('كلمة واحدة بدل who his.', 'Use one word in place of who his.')]),
    FREE("اكتب أربع جمل عن أداة تستعملها، وفيها كلها: it's، و its، و than، و then أو too.", "Write four sentences about a tool that you use, and use all of these: it's, its, than, and then or too.",
      "It's a small tool for notes. Its search is faster than the old one. I write my list first, and then I share it. It isn't too expensive.",
      [RU("\\bit's\\b", "it's = it is", "it's = it is"), RU('\\bits\\b', 'its للملكية', 'its for owning'), RU('\\b(\\w+er|more|less|better|worse|rather) than\\b', 'مقارنة مع than', 'a comparison with than'), RU('\\b(then|too)\\b', 'then أو too', 'then or too'), RU("\\b(\\w+er|more|better) then\\b", 'لا then بعد مقارنة', 'no then after a comparison', { not: 1 }), SENT(4)],
      ['It is a good tool. I like it. I use it daily. It helps me.', "It's good. Its faster then the old one. I like it. It's cheap too."],
      [B('جملة لكل كلمة، ثم اختبر كل واحدة.', 'One sentence for each word. Then test each one.')])
  ],
  read: [
    R('Cambridge Grammar — Its or it’s?', 'https://dictionary.cambridge.org/grammar/british-grammar/its-or-it-s', 'صفحة قصيرة. اقرأها، ثم أغلقها واكتب مثالين.', 'It is a short page. Read it, close it, and write two examples.'),
    R('Cambridge Grammar — Then', 'https://dictionary.cambridge.org/grammar/british-grammar/then', 'أربعة معانٍ لكلمة واحدة، وليس بينها المقارنة.', 'Four meanings of one word, and none of them compares things.'),
    R('Cambridge Grammar — Spelling', 'https://dictionary.cambridge.org/grammar/british-grammar/spelling', 'روابط إلى قواعد الإملاء. اختر واحدة تخطئ فيها.', 'It has links to the rules of spelling. Choose one that you get wrong.')
  ],
  challenge: B('اكتب «رسالة ملغومة» من عشر جمل فيها ثمانية أخطاء من كلمات اليوم، وأعطها لصديق أو لذكاء اصطناعي ليجدها. ثم اطلب منه رسالة مثلها لك. كم وجدت؟', 'Write a message of ten sentences with eight mistakes from the words of today. Give it to a friend or an AI to find them. Then ask for one like it for you. How many did you find?'),
  quiz: [
    Q(B('The tool saves ___ settings by itself.', 'The tool saves ___ settings by itself.'), ['its', "it's", 'it is', "its'"], B('it is settings لا معنى لها، فالمقصود هو الملكية: its.', 'it is settings makes no sense, so we need the word for owning.')),
    Q(B('___ been a long week.', '___ been a long week.'), ["It's", 'Its', "Its'", 'It'], B("هنا it's = it has، ومعها been، فالفاصلة لازمة.", "Here it's = it has, with been, so it needs the apostrophe.")),
    Q(B('___ are two errors in ___ report.', '___ are two errors in ___ report.'), ['There / their', 'Their / there', "They're / there", 'There / they’re'], B('there are للوجود، و their report للتقرير الذي يخصهم.', 'there are says that they exist, and their report belongs to them.')),
    Q(B('It works better ___ before.', 'It works better ___ before.'), ['than', 'then', 'that', 'them'], B('بعد better مقارنة، والمقارنة تأخذ than دائماً.', 'better compares two things, so we use than.')),
    Q(B("It's ___ expensive. We can't buy it.", "It's ___ expensive. We can't buy it."), ['too', 'to', 'two', 'very too'], B('أكثر من اللازم، والنتيجة أننا لا نستطيع: too.', 'It is more than is good, so we cannot buy it: too.')),
    Q(B('لماذا لا يمسك المدقق الإملائي خطأ then و than دائماً؟', 'Why does a spell checker not always find then and than?'), [B('لأن الكلمتين صحيحتان في الإملاء', 'because both are real words'), B('لأنهما قصيرتان', 'because they are short'), B('لأنه لا يعمل بالإنجليزية', 'because it does not work in English'), B('لأن المعنى واحد', 'because they mean the same')], B('الخطأ في المعنى لا في الحروف، فعليك أنت أن تختبر.', 'The mistake is in the meaning, and not in the letters, so you test it.')),
    T(B('اكتب الشكل القصير من you are:', 'Write the short form of you are:'), ["you're", 'you’re'], B("الفاصلة مكان الحرف a المحذوف، أما your فللملكية.", 'The apostrophe is in the place of the a. your is for owning.')),
    T(B('أكمل بكلمة واحدة: ___ turn is it? (لمن؟)', 'Complete with one word: ___ turn is it? (of which person?)'), ['whose'], B("whose تسأل عن الملكية، أما who's فمعناها who is.", "whose asks which person it belongs to. who's is who is.")),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ["They're", 'testing', 'their app', 'over', 'there.'], B('they are أولاً، ثم الفعل، ثم ما يخصهم، ثم المكان.', 'First they are, then the verb, then their thing, then the place.'))
  ]
};
