const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('الورقة البحثية', 'The research paper'),
  goal: B('تقرر في خمس عشرة دقيقة هل تستحق ورقة بحثية وقتك، وتجد نتيجتها وحدودها.', 'Decide in fifteen minutes if a research paper is worth your time, and find its result and its limits.'),
  learn: [
    L(B('الأقسام المعتادة', 'The usual parts'),
      B("| القسم | السؤال الذي يجيب عنه |\n|---|---|\n| **Abstract** | ما القصة كلها في فقرة؟ |\n| **Introduction** | ما المشكلة؟ وماذا أضفنا؟ |\n| **Related Work** | ماذا فعل غيرنا؟ |\n| **Method** | كيف فعلناها؟ |\n| **Results** | ماذا وجدنا؟ |\n| **Discussion** | ماذا يعني ذلك؟ |\n| **Limitations** | أين لا ينطبق؟ |\n| **Conclusion** | ما الخلاصة؟ |\n\nوالورقة تقول غالباً: **In this paper, we show that** … هذه أهم جملة. ابحث عنها في Abstract وفي آخر Introduction.", "| Part | The question it answers |\n|---|---|\n| **Abstract** | What is the full story in one paragraph? |\n| **Introduction** | What is the problem? What is new here? |\n| **Related Work** | What did other people do? |\n| **Method** | How did we do it? |\n| **Results** | What did we find? |\n| **Discussion** | What does it mean? |\n| **Limitations** | Where does it not work? |\n| **Conclusion** | What should you remember? |\n\nA paper often says: **In this paper, we show that** … This is the most important sentence. Look for it in the abstract and at the end of the introduction."),
      'In this paper, we show that short prompts can work well.',
      B('Method هو أصعب قسم، وليس أول قسم تقرؤه. كثيرون يتوقفون عنده لأنهم قرؤوا بالترتيب.', 'The method is the hardest part, and not the first one to read. Many people stop there, because they read in order.')),
    L(B('لا تقرأها بالترتيب', 'Do not read it in order'),
      B("خمس عشرة دقيقة:\n1. **Abstract** (دقيقتان)\n2. **الرسوم والجداول** وما تحتها (4 دقائق)\n3. **Conclusion** (دقيقتان)\n4. آخر فقرة من **Introduction** (دقيقتان)\n5. **Limitations** (3 دقائق)\n6. قرار (دقيقتان)\n\nثم قل واحدة من ثلاث:\n- **It's worth reading in full.**\n- **I only need the results.**\n- **It's not relevant to my work.**\n\nو**relevant** تعني: له علاقة بما أحتاج. ترك ورقة لا تخصك قرار جيد، وليس فشلاً.", "Fifteen minutes:\n1. the **abstract** (2 minutes)\n2. the **figures and tables**, and the text under them (4 minutes)\n3. the **conclusion** (2 minutes)\n4. the last paragraph of the **introduction** (2 minutes)\n5. the **limitations** (3 minutes)\n6. decide (2 minutes)\n\nThen say one of three things:\n- **It's worth reading in full.**\n- **I only need the results.**\n- **It's not relevant to my work.**\n\n**Relevant** means that it is about what you need. To leave a paper that is not for you is a good decision, and not a failure."),
      "It's worth reading in full.",
      B('✗ It’s worth to read. ✓ It’s worth reading. بعد worth نستعمل ing.', '✗ It’s worth to read. ✓ It’s worth reading. After worth, we use ing.')),
    L(B('هل راجعها أحد؟', 'Did anybody check it?'),
      B("- **peer review** = باحثون آخرون يقرؤون الورقة قبل نشرها، ويطلبون تصحيحات.\n- **preprint** = ورقة نشرها أصحابها قبل ذلك.\n- **conference** / **journal** = مؤتمر / مجلة علمية\n- **published in** = نُشرت في\n\nموقع arXiv ينشر أوراقاً مجاناً، وهو لا يقوم بمراجعة الأقران. قد تكون الورقة ممتازة، وقد تكون راجعتها مجلة فيما بعد، ولكن الموقع وحده لا يثبت ذلك.\n\nوتقول:\n- It's a **preprint**, so it **hasn't been peer reviewed yet**.\n- **As far as I know**, nobody has repeated the test.\n- It was **published in** 2017 and is **widely cited**.", "- **peer review** = other researchers read the paper before it comes out, and ask for changes.\n- **preprint** = a paper that the authors share before that.\n- **conference** / **journal** = where papers are published\n- **published in**\n\nThe site arXiv shares papers for free, and it does not do peer review. A paper there can be very good, and a journal may check it later. But being on the site does not prove it.\n\nYou can say:\n- It's a **preprint**, so it **hasn't been peer reviewed yet**.\n- **As far as I know**, nobody has repeated the test.\n- It was **published in** 2017 and is **widely cited**."),
      "It's a preprint, so it hasn't been peer reviewed yet.",
      B('widely cited تعني أن كثيرين ذكروها، وليس أنها صحيحة حتماً.', 'widely cited means that many people name it. It does not mean that it has to be true.')),
    L(B('الحدود أصدق قسم', 'The limits are the honest part'),
      B("في **Limitations** يقول الباحثون أين لا تصلح نتيجتهم:\n- We **only tested** English texts.\n- The test had **only 40 people**.\n- The results **may not hold for** other models.\n- We **did not measure** the cost.\n- **Future work** should look at Arabic.\n\n**hold** هنا تعني: تبقى صحيحة.\n\nقبل أن تطبّق فكرة على عملك، قارن:\n| | الورقة | عملي |\n|---|---|---|\n| اللغة | English | Arabic |\n| الحجم | 10,000 texts | 200 a day |\n\nأيّ فرق كبير = **جرّب بنفسك أولاً**.", "In the **limitations**, the researchers say where their result may not work:\n- We **only tested** English texts.\n- The test had **only 40 people**.\n- The results **may not hold for** other models.\n- We **did not measure** the cost.\n- **Future work** should look at Arabic.\n\nHere **hold** means: stay true.\n\nBefore you use an idea at work, compare:\n| | The paper | My work |\n|---|---|---|\n| language | English | Arabic |\n| size | 10,000 texts | 200 a day |\n\nIs there a big difference? Then **test it yourself first**."),
      'The results may not hold for other languages.',
      B('إن لم تجد قسماً للحدود، فابحث عن only و however في Discussion. الحدود موجودة دائماً.', 'If there is no part for limitations, look for only and however in the discussion. There are always limits.')),
    L(B('تكلم عن ورقة', 'Talk about a paper'),
      B("في اجتماع، يكفي دقيقة واحدة:\n\n«I read a paper **on** short prompts. The authors **wanted to know if** a short prompt works as well as a long one. They **compared** the two on 500 questions. They **found that** the short one was almost as good, and cheaper. **However**, they only tested English. **For us**, it's worth a small test in Arabic.»\n\nالأزمنة:\n- ما فعلوه: الماضي — **compared**، **found**\n- ما تقوله الورقة: المضارع — The paper **shows** that …\n- ما يخصنا: المضارع أو would", "In a meeting, one minute is enough:\n\n«I read a paper **on** short prompts. The authors **wanted to know if** a short prompt works as well as a long one. They **compared** the two on 500 questions. They **found that** the short one was almost as good, and cheaper. **However**, they only tested English. **For us**, it's worth a small test in Arabic.»\n\nThe tenses:\n- what they did: the past: **compared**, **found**\n- what the paper says: the present: The paper **shows** that …\n- what it means for us: the present or would"),
      'They found that the short prompt was almost as good.',
      B('قل The authors found، لا The research discovered the truth. نتيجة واحدة ليست الحقيقة كلها.', 'Say The authors found, and not The research discovered the truth. One result is not the full truth.'))
  ],
  practice: [
    P('في أيّ قسم؟ «We asked 60 people to use both tools» / «Our test was only in one country» / «Other teams tried this in 2021»', 'Which part is it from? «We asked 60 people to use both tools» / «Our test was only in one country» / «Other teams tried this in 2021»',
      'Method / Limitations / Related Work', 'Method / Limitations / Related Work'),
    P('أكمل: It’s worth ___ . (read) / The results may not ___ for Arabic. / It hasn’t been peer ___ yet.', 'Complete: It’s worth ___ . (read) / The results may not ___ for Arabic. / It hasn’t been peer ___ yet.',
      'reading / hold / reviewed', 'reading / hold / reviewed'),
    P('ورقة اختبرت 20 طالباً في جامعة واحدة. هل تكفي لتغيّر نظام شركتك؟ أجب في جملتين.', 'A paper tested 20 students at one university. Is that enough to change the system in your company? Answer in two sentences.',
      'مثل: It’s interesting, but the test was very small. We should try it ourselves first.', 'For example: It’s interesting, but the test was very small. We should try it ourselves first.'),
    P('افتح «Attention Is All You Need» على arXiv. اقرأ Abstract فقط، واكتب: ما الجديد الذي يقدمونه؟', 'Open «Attention Is All You Need» on arXiv. Read only the abstract, and write: what is the new thing?',
      'اسم النموذج الجديد (the Transformer) وما الذي استغنى عنه، بكلماتك.', 'The name of the new model (the Transformer), and what it does without, in your own words.'),
    P('طبّق قراءة الخمس عشرة دقيقة على ورقة تهمك. ما قرارك؟', 'Do the fifteen-minute reading with a paper that you care about. What do you decide?',
      'واحدة من ثلاث: worth reading in full، أو only the results، أو not relevant.', 'One of three: worth reading in full, only the results, or not relevant.'),
    P('تكلم عن الورقة دقيقة واحدة: السؤال، والطريقة، والنتيجة، والحد، ونحن.', 'Talk about the paper for one minute: the question, the method, the result, the limit, and us.',
      'فيها: wanted to know if، و found that، و However.', 'It has: wanted to know if, found that, and However.')
  ],
  code: [
    { u: B('بطاقة ورقة بحثية', 'A card for a paper'), p: 'Paper: ___ (year, link)\nPreprint or published: ___\nQuestion: ___\nMethod: ___ (how many? compared with what?)\nResult: ___\nLimits: ___\nFor us: ___' },
    { u: B('دقيقة في اجتماع', 'One minute in a meeting'), p: 'I read a paper on ___ . The authors wanted to know if ___ . They compared ___ with ___ . They found that ___ . However, ___ . For us, ___ .' }
  ],
  words: [
    W('research paper', 'ورقة بحثية', 'a long text about a study', 'I read a research paper on prompts.'),
    W('peer review', 'مراجعة الأقران', 'when other researchers check a paper', 'Peer review can take months.'),
    W('preprint', 'ورقة قبل المراجعة', 'a paper that nobody has checked yet', 'This is only a preprint.'),
    W('limitation', 'حدّ أو قيد', 'a place where the result may not work', 'The main limitation is the size.'),
    W('journal', 'مجلة علمية', 'a magazine for research', 'It was published in a journal.'),
    W('author', 'مؤلف', 'a person who wrote the text', 'The authors are from two companies.'),
    W('worth reading', 'يستحق القراءة', 'good enough to give it your time', 'This paper is worth reading.'),
    W('in full', 'كاملاً', 'all of it, with nothing left out', 'I read this one in full.')
  ],
  drills: [
    SAY("It's a preprint, so it hasn't been peer reviewed yet."),
    FIX('This paper is worth to read.', ['This paper is worth reading.'], [B('بعد worth نستعمل ing.', 'After worth, we use ing.')]),
    FIX('The authors was found that short prompts work.', ['The authors found that short prompts work.'], [B('هم الذين وجدوا، فلا مجهول هنا.', 'They did it, so there is no passive here.')]),
    FIX('The result may not holds for Arabic.', ['The result may not hold for Arabic.'], [B('انظر إلى الفعل بعد may not.', 'Look at the verb after may not.')]),
    FREE('تكلم عن ورقة أو دراسة في أربع جمل على الأقل: ماذا أرادوا أن يعرفوا، وماذا وجدوا، وحدّ واحد مع However، وماذا يعني لك.', 'Talk about a paper or a study in at least four sentences: what they wanted to know, what they found, one limit with However, and what it means for you.',
      'I read a paper on short prompts. The authors wanted to know if a short prompt works as well as a long one. They found that it was almost as good. However, they only tested English. For us, it is worth a small test in Arabic.',
      [RU('\\b(wanted to know|asked|wanted to find out|the question)\\b', 'السؤال', 'the question'), RU('\\b(found|showed|shows)( that)?\\b', 'النتيجة', 'the result'), RU('\\bhowever\\b', 'However', 'However'), RU('\\b(only|did not|didn\'t|small|may not)\\b', 'الحد', 'the limit'), RU('\\b(for us|for me|I would|we should|I will|we could|my work)\\b', 'ماذا يعني لك', 'what it means for you'), SENT(4)],
      ['I read a paper. It is good. They found many things. I like it.', 'They found that it works. However, it is long. We should use it. It is good.'],
      [B('ابدأ بـ I read a paper on …', 'Start with I read a paper on …')])
  ],
  read: [
    R('How to Read a Paper — S. Keshav (PDF)', 'https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf', 'ورقة قصيرة مشهورة عن قراءة الأوراق في ثلاث جولات.', 'A short and famous paper about reading papers in three rounds.'),
    R('arXiv — Attention Is All You Need', 'https://arxiv.org/abs/1706.03762', 'اقرأ Abstract فقط، وابحث عن جملة We propose.', 'Read only the abstract, and look for the sentence with We propose.')
  ],
  challenge: B('ابحث عن خبر يقول «دراسة أثبتت…»، ثم ابحث عن الورقة نفسها. قارن بين ما يقوله الخبر وما تقوله الورقة في Abstract و Limitations. اكتب فرقاً واحداً.', 'Find a news story that says «a study proved…», and then look for the paper itself. Compare the story with the abstract and the limitations. Write down one difference.'),
  quiz: [
    Q(B('عندك خمس عشرة دقيقة. ماذا تقرأ بعد Abstract؟', 'You have fifteen minutes. What do you read after the abstract?'), ['the figures and tables', 'the method, line by line', 'the related work', 'the list of references'], B('الرسوم والجداول تُظهر النتيجة بسرعة، و Method يأتي لاحقاً.', 'The figures and tables show the result fast. The method can wait.')),
    Q(B('ورقة على arXiv بلا اسم مجلة. تقول عنها:', 'A paper is on arXiv, with no name of a journal. You say:'), ['It may not have been peer reviewed.', 'It has been checked by the site, so we can trust it.', 'It is surely wrong.', 'It is an opinion piece.'], B('arXiv ينشر ولا يقوم بمراجعة الأقران، فتحفّظ فقط.', 'arXiv shares papers and does not do peer review, so be careful.')),
    Q(B('The results may not hold for Arabic. معناها:', 'The results may not hold for Arabic. It means:'), [B('قد لا تكون صحيحة مع العربية', 'they may not be true with Arabic'), B('العربية لا تُمسك باليد', 'you cannot hold Arabic in your hand'), B('العربية ممنوعة', 'Arabic is not allowed'), B('النتائج أفضل مع العربية', 'the results are better in Arabic')], B('كلمة hold هنا تعني تبقى صحيحة في حالة أخرى.', 'Here hold means that it stays true in another case.')),
    Q(B('أين تجد ما لم يختبره الباحثون؟', 'Where do you find what the researchers did not test?'), ['Limitations', 'Abstract', 'Related Work', 'the title'], B('Limitations تذكر الحدود، وهي أول ما تقارنه بعملك.', 'The limitations say it, and you compare them with your work.')),
    Q(B('This article is worth ___ .', 'This article is worth ___ .'), ['reading', 'to read', 'read', 'to reading'], B('بعد worth يأتي الفعل بنهاية ing دائماً، بلا to.', 'After worth, the verb always takes ing.')),
    Q(B('أيّ جملة أدق عن نتيجة؟', 'Which sentence about a result is more exact?'), ['The authors found that it helped in this test.', 'Science has now proved that it always helps everybody.', 'The paper is the truth about prompts.', 'It helps.'], B('تذكر من وجد النتيجة وأين، ولا تعد بأكثر من ذلك.', 'It says who found it and where, and promises no more than that.')),
    T(B('أكمل بكلمة واحدة: In this ___, we show that short prompts work.', 'Complete with one word: In this ___, we show that short prompts work.'), ['paper', 'study', 'work', 'article'], B('In this paper, we show that هي الجملة الأهم فيها.', 'In this paper, we show that is the most important sentence.')),
    T(B('أكمل بكلمة واحدة: This part is not ___ to my work. (لا علاقة له)', 'Complete with one word: This part is not ___ to my work. (it is not about it)'), ['relevant', 'related'], B('relevant to تعني أن له علاقة بما أحتاج إليه.', 'relevant to means that it is about what I need.')),
    O(B('رتّب الحديث عن ورقة:', 'Put the talk about a paper in order:'), ['I read a paper on short prompts.', 'The authors wanted to know if they work well.', 'They found that they were almost as good.', 'However, they only tested English.', 'For us, it is worth a small test.'], B('الموضوع، ثم السؤال، ثم النتيجة، ثم الحد، ثم نحن.', 'The topic, the question, the result, the limit, and then us.'))
  ]
};
