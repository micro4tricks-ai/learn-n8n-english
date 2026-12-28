const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('القراءة الناقدة وذكر المصدر', 'Critical reading, and naming your source'),
  goal: B('تنقد مقالاً بإنصاف، وتستعمل كلام غيرك بأمانة: اقتباساً أو بكلماتك، ومعه المصدر دائماً.', 'Review an article fairly, and use the words of others honestly: as a quote or in your own words, and always with the source.'),
  learn: [
    L(B('أسئلة الناقد', 'The critic’s questions'),
      B("- **Who** did the study, and **who paid** for it?\n- **How many** people or cases? = **sample size**\n- **Compared with** what?\n- Is it **data**, or one story? قصة واحدة = **anecdote**\n- **Has anybody else** found the same?\n- Does it **apply to** my situation?\n\nمثال على anecdote: My cousin uses it and loves it.\nقصة جميلة، ولكنها شخص واحد.\n\n**critique** = تقييم فيه الجيد والضعيف معاً. ليست هجوماً.", "- **Who** did the study, and **who paid** for it?\n- **How many** people or cases? = the **sample size**\n- **Compared with** what?\n- Is it **data**, or one story? One story is an **anecdote**.\n- **Has anybody else** found the same?\n- Does it **apply to** my situation?\n\nAn anecdote is, for example: My cousin uses it and loves it.\nIt is a nice story, but it is one person.\n\nA **critique** looks at the good and the weak points together. It is not an attack."),
      'How many people did they ask?',
      B('من يدفع للدراسة لا يجعلها خاطئة. يجعلك فقط تقرأ الطريقة بعناية أكبر.', 'Who paid for a study does not make it wrong. It only tells you to read the method with more care.')),
    L(B('نقد منصف', 'A fair review'),
      B("ثلاثة أجزاء، بالترتيب:\n1. **ما قاله**، بطريقة يوافق عليها الكاتب\n2. **القوي** فيه\n3. **الضعيف**، مع سبب\n\n«**The author argues that** small shops need chat alerts. **The strength of** the article **is** its data: two months from a real shop. **A weakness is that** it was only one shop. **I would like to see** the same test in three more.»\n\nقوالب:\n- **The author argues / claims / points out that** …\n- **I agree that** …, **but** …\n- **It is not clear** how / why …\n- **I'm not convinced that** …\n\n✗ This article is garbage.", "It has three parts, in this order:\n1. **what it says**, in a way that the author would accept\n2. what is **strong**\n3. what is **weak**, with a reason\n\n«**The author argues that** small shops need chat alerts. **The strength of** the article **is** its data: two months from a real shop. **A weakness is that** it was only one shop. **I would like to see** the same test in three more.»\n\nTemplates:\n- **The author argues / claims / points out that** …\n- **I agree that** …, **but** …\n- **It is not clear** how / why …\n- **I'm not convinced that** …\n\n✗ This article is garbage."),
      'The author argues that small shops need chat alerts.',
      B('انقد النص لا الشخص: The data is weak، لا The author is stupid.', 'Review the text, and not the person: The data is weak, and not The author is stupid.')),
    L(B('اقتباس أم إعادة صياغة؟', 'A quote, or your own words?'),
      B("**Quote** = الكلمات نفسها بين علامتي تنصيص، ومعها المصدر. استعملها قليلاً:\n- تعريف دقيق\n- جملة مشهورة أو مختلف عليها\n\n**Paraphrase** = الفكرة بكلماتك أنت، ومعها المصدر أيضاً!\n\nالأصل (مثال للتدريب): «Teams that test early spend less time on bugs.»\n- Quote: Hassan writes that «teams that test early spend less time on bugs».\n- Paraphrase: According to Hassan, early tests save time later.\n- ✗ Teams that test early need less time for bugs. → تغيير كلمتين بلا مصدر = سرقة\n\nأفضل طريقة: اقرأ، **أغلق الصفحة**، ثم اكتب من ذاكرتك، ثم قارن.", "A **quote** is the same words, in quotation marks, with the source. Use it only a little:\n- for an exact definition\n- for a famous line, or one that people argue about\n\nTo **paraphrase** is to give the idea in your own words, and with the source too!\n\nThe text (an example for practice): «Teams that test early spend less time on bugs.»\n- Quote: Hassan writes that «teams that test early spend less time on bugs».\n- Paraphrase: According to Hassan, early tests save time later.\n- ✗ Teams that test early need less time for bugs. → Two new words and no source: that is stealing.\n\nThe best way is to read it, **close the page**, write from memory, and then compare."),
      'According to Hassan, early tests save time later.',
      B('حتى مع paraphrase تذكر المصدر. الكلمات صارت لك، والفكرة ليست لك.', 'You name the source with a paraphrase too. The words are yours, but the idea is not.')),
    L(B('كيف تكتب المصدر', 'How to write the source'),
      B("في العمل التقني يكفي: **من، وماذا، ومتى، والرابط**.\n\nVaswani et al. (2017). Attention Is All You Need. arxiv.org/abs/1706.03762\n\n**et al.** = وآخرون، عندما يكون هناك مؤلفون كثيرون.\n\nوفي النص:\n- **According to** the n8n docs, …\n- **As** Keshav **explains**, …\n- This idea **comes from** …\n- (**source:** link)\n\nفي README أو PR، ضع الرابط **بجانب المعلومة** لا في آخر الصفحة.\n\nو**accessed on 28 December 2026** نافعة لصفحة تتغير: تاريخ قراءتك.", "In technical work, this is enough: **who, what, when, and the link**.\n\nVaswani et al. (2017). Attention Is All You Need. arxiv.org/abs/1706.03762\n\n**et al.** = and others, when there are many authors.\n\nIn your text:\n- **According to** the n8n docs, …\n- **As** Keshav **explains**, …\n- This idea **comes from** …\n- (**source:** link)\n\nIn a README or a PR, put the link **next to the fact**, and not at the end of the page.\n\nFor a page that changes, add the day when you read it: **accessed on 28 December 2026**."),
      'According to the docs, the limit is one hundred.',
      B('اذكر المصدر الذي قرأته أنت. إن أخذت معلومة من مدونة تنقل عن ورقة، فافتح الورقة أولاً.', 'Name the source that you really read. If a blog talks about a paper, open the paper first.')),
    L(B('الذكاء الاصطناعي ليس مصدراً', 'An AI is not a source'),
      B("نموذج الذكاء الاصطناعي قد يعطيك ورقة لا وجود لها: عنوان جميل، ومؤلفون حقيقيون، ورابط لا يعمل. هذا يسمى **hallucination**.\n\nالقاعدة:\n1. استعمله لتجد كلمات بحث أو لتفهم فقرة.\n2. **افتح كل رابط بنفسك.**\n3. تأكد أن الصفحة **تقول ذلك فعلاً**.\n4. اذكر الصفحة، لا النموذج.\n\nوتقول:\n- I used an AI to find the paper, and then I **checked it myself**.\n- I **couldn't find** the paper that it named.\n\nوإن طلبت الجهة أن تذكر استعمالك للذكاء الاصطناعي، فاذكره بوضوح.", "An AI model can give you a paper that does not exist: a nice title, real authors, and a link that does not work. This is called a **hallucination**.\n\nThe rule:\n1. Use it to find words to search for, or to understand a paragraph.\n2. **Open every link yourself.**\n3. Check that the page **really says it**.\n4. Name the page, and not the model.\n\nYou can say:\n- I used an AI to find the paper, and then I **checked it myself**.\n- I **couldn't find** the paper that it named.\n\nIf somebody asks you to say when you use an AI, say it clearly."),
      'I opened every link, and I checked it myself.',
      B('ملخص الذكاء الاصطناعي لورقة لم تفتحها ليس قراءة. قد يحذف Limitations كلها.', 'An AI summary of a paper that you did not open is not reading. It may leave out all the limitations.'))
  ],
  practice: [
    P('data أم anecdote؟ «My friend lost his files with this tool.» / «12 of 400 users lost a file.»', 'Data, or an anecdote? «My friend lost his files with this tool.» / «12 of 400 users lost a file.»',
      'anecdote / data', 'an anecdote / data'),
    P('ما المشكلة؟ الأصل: «Short names are hard to search.» ما كتبه الطالب: Short names are difficult to search.', 'What is wrong? The text: «Short names are hard to search.» The student wrote: Short names are difficult to search.',
      'غيّر كلمة واحدة ولم يذكر المصدر، فهذا نسخ.', 'Only one word is different, and there is no source, so it is a copy.'),
    P('أعد صياغتها مع المصدر: Omar Hassan: «A backup that you never tested is only a hope.»', 'Say it in your own words, with the source: Omar Hassan: «A backup that you never tested is only a hope.»',
      'مثل: According to Omar Hassan, you can’t trust a backup until you test it.', 'For example: According to Omar Hassan, you can’t trust a backup until you test it.'),
    P('أصلح النقد: This article is bad and the author knows nothing.', 'Make this review fair: This article is bad and the author knows nothing.',
      'مثل: The idea is interesting, but the test was very small, so I’m not convinced yet.', 'For example: The idea is interesting, but the test was very small, so I’m not convinced yet.'),
    P('اكتب مصدراً كاملاً لثلاث صفحات استعملتها هذا الشهر: من، وماذا، ومتى، والرابط.', 'Write a full source for three pages that you used this month: who, what, when, and the link.',
      'ثلاثة أسطر بالشكل نفسه تماماً.', 'Three lines, all in the same form.'),
    P('اطلب من ذكاء اصطناعي ثلاث أوراق عن موضوع. افتح كل رابط: كم واحدة موجودة وتقول ما قاله؟', 'Ask an AI for three papers on a topic. Open every link: how many are real, and say what it told you?',
      'اكتب النتيجة بالأرقام: 3 of 3 أو 1 of 3.', 'Write the result in numbers: 3 of 3, or 1 of 3.')
  ],
  code: [
    { u: B('نقد منصف', 'A fair review'), p: 'The author argues that ___ .\nThe strength of the article is ___ .\nA weakness is that ___ .\nIt is not clear ___ .\nFor my work, ___ .' },
    { u: B('سطر مصدر', 'A line for a source'), p: '___ (year). ___ (title). ___ (link), accessed on ___ .' }
  ],
  words: [
    W('critique', 'تقييم ناقد', 'a text about the good and weak points of something', 'She wrote a fair critique of the paper.'),
    W('sample size', 'حجم العينة', 'how many people or things were tested', 'The sample size was only 20.'),
    W('anecdote', 'قصة شخصية واحدة', 'one short story, and not data', 'That is an anecdote, not data.'),
    W('cite', 'يذكر المصدر', 'to name the source of an idea', 'Always cite your source.'),
    W('plagiarism', 'سرقة كلام الآخرين', 'using the words of others as your own', 'Copying with no source is plagiarism.'),
    W('argue that', 'يرى ويدافع عن أن', 'to give reasons for an idea', 'The author argues that tests save time.'),
    W('convinced', 'مقتنع', 'sure that it is true', 'I am not convinced yet.'),
    W('fair', 'منصف', 'it looks at both sides honestly', 'This is a fair review.')
  ],
  drills: [
    SAY("The idea is interesting, but I'm not convinced yet."),
    FIX('According for the docs, the limit is 100.', ['According to the docs, the limit is 100.'], [B('انظر إلى الكلمة بعد According.', 'Look at the word after According.')]),
    FIX('The author argue that tests save time.', ['The author argues that tests save time.'], [B('الفاعل The author مفرد.', 'The author is one person.')]),
    FIX('A weakness is the sample size was small.', ['A weakness is that the sample size was small.', 'One weakness is that the sample size was small.'], [B('كلمة ناقصة قبل the sample size.', 'A word is missing before the sample size.')]),
    FREE('اكتب نقداً منصفاً لمقال في أربع جمل على الأقل: ما يقوله الكاتب، والقوي، والضعيف مع سبب، ورأيك.', 'Write a fair review of an article in at least four sentences: what the author says, what is strong, what is weak and why, and what you think.',
      'The author argues that small shops need chat alerts. The strength of the article is its data from a real shop. A weakness is that it was only one shop. I agree with the idea, but I would like to see more tests.',
      [RU('\\b(argues|says|claims|points out|explains|writes) that\\b', 'ما يقوله الكاتب مع that', 'what the author says, with that'), RU('\\b(strength|strong|good|clear|useful|interesting)\\b', 'القوي', 'what is strong'), RU('\\b(weakness|weak|but|however|not clear|only)\\b', 'الضعيف', 'what is weak'), RU('\\b(I agree|I would|I think|I\'m not convinced|for my work|for us)\\b', 'رأيك', 'what you think'), RU('\\b(garbage|stupid|terrible|knows nothing|trash)\\b', 'بلا إهانة', 'nothing rude', { not: 1 }), SENT(4)],
      ['The author says that alerts help. It is good. It is short. I like it.', 'The author argues that tests help. The data is strong. But it is garbage. I think no.'],
      [B('ابدأ بـ The author argues that …', 'Start with The author argues that …')])
  ],
  read: [
    R('UNC Writing Center — Plagiarism', 'https://writingcenter.unc.edu/tips-and-tools/plagiarism/', 'ما الذي يُعد سرقة، وكيف تتجنبها بخطوات واضحة.', 'What counts as plagiarism, and clear steps to keep away from it.'),
    R('arXiv — About', 'https://info.arxiv.org/about/index.html', 'ما هو الموقع الذي ستجد فيه كثيراً من أوراق الذكاء الاصطناعي.', 'What this site is. You will find many AI papers there.')
  ],
  challenge: B('اختر مقالاً لا توافق عليه، ولخّص رأي كاتبه في ثلاث جمل بطريقة يقول عنها: نعم، هذا رأيي. ثم اكتب نقدك في ثلاث جمل. أيّ الجزأين كان أصعب؟', 'Choose an article that you do not agree with. Sum up the author’s view in three sentences, so that the author would say: yes, that is what I think. Then write your review in three sentences. Which part was harder?'),
  quiz: [
    Q(B('I tried it twice, and it never works! ما هذا؟', 'I tried it twice, and it never works! What is this?'), ['an anecdote', 'a sample of good size', 'a peer review', 'a baseline'], B('تجربة شخص واحد مرتين هي قصة، وليست بيانات.', 'One person who tried it twice is a story, and not data.')),
    Q(B('أعدت صياغة فكرة بكلماتك. هل تذكر المصدر؟', 'You gave an idea in your own words. Do you name the source?'), [B('نعم، فالفكرة ليست لي', 'yes, the idea is not mine'), B('لا، فالكلمات صارت كلماتي', 'no, because the words are mine now'), B('فقط إن كانت طويلة', 'only if it is long'), B('فقط في الجامعة', 'only at a university')], B('الكلمات لك، والفكرة لصاحبها، فاذكره دائماً.', 'The words are yours, and the idea belongs to somebody else.')),
    Q(B('أيّ بداية نقد منصفة؟', 'Which is a fair start for a review?'), ['The author argues that tests save time.', 'The author clearly never wrote any code in his life.', 'I hate this article.', 'Nobody should read this.'], B('تبدأ بما قاله الكاتب بأمانة قبل أن تنقد.', 'You first say honestly what the author says.')),
    Q(B('et al. بعد اسم المؤلف تعني:', 'et al. after the name of an author means:'), ['and others', 'and more pages', 'the first author', 'at last'], B('تُكتب بعد أول اسم عندما يكون للورقة مؤلفون كثيرون.', 'We write it when a paper has many authors.')),
    Q(B('أعطاك نموذج ذكاء اصطناعي ورقة ورابطها. ماذا تفعل؟', 'An AI model gives you a paper and a link. What do you do?'), [B('أفتح الرابط وأتأكد مما تقوله', 'open the link, and check what it says'), B('أنسخ السطر في قائمة المصادر كما هو', 'copy the line into my list of sources as it is'), B('أكتب المصدر: AI', 'write the source: AI'), B('أحذف كل المصادر', 'delete all the sources')], B('قد لا تكون الورقة موجودة، أو قد تقول شيئاً آخر.', 'The paper may not exist, or it may say another thing.')),
    Q(B('The sample size was 8. معناها:', 'The sample size was 8. It means:'), [B('اختبروا ثمانية فقط', 'they tested only eight'), B('كان حجم الملف 8 ميغابايت', 'the file was 8 MB'), B('أعادوا الاختبار ثماني مرات في اليوم', 'they did the test eight times a day'), B('نجح ثمانية', 'eight were right')], B('sample size عدد الأشخاص أو الحالات في الاختبار.', 'The sample size is how many people or cases were tested.')),
    T(B('أكمل بكلمة واحدة: ___ to the docs, the limit is 100.', 'Complete with one word: ___ to the docs, the limit is 100.'), ['according'], B('According to ثم المصدر، ثم فاصلة، ثم المعلومة.', 'It is According to, the source, a comma, and then the fact.')),
    T(B('أكمل بكلمة واحدة: The author argues ___ small teams are faster.', 'Complete with one word: The author argues ___ small teams are faster.'), ['that'], B('argue that ثم جملة كاملة فيها فاعل وفعل.', 'It is argue that, and then a full sentence.')),
    O(B('رتّب النقد المنصف:', 'Put the fair review in order:'), ['The author argues that shops need alerts.', 'The strength is the data from a real shop.', 'A weakness is that it was only one shop.', 'I would like to see three more.'], B('ما قاله، ثم القوي، ثم الضعيف، ثم ما ينقص.', 'What it says, what is strong, what is weak, and what you want to see.'))
  ]
};
