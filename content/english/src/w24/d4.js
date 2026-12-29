const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('المقال التقني ووثيقة التصميم', 'The article and the design doc'),
  goal: B('تبني نصاً طويلاً من مخطط، وتكتب فقرة قوية، وتكتب مقالاً ينفع القارئ ووثيقة تصميم قصيرة يناقشها الفريق.', 'Build a long text from an outline, write a strong paragraph, and write an article that helps the reader and a short design doc that a team can discuss.'),
  learn: [
    L(B('ابدأ بالمخطط لا بالجملة الأولى', 'Start with an outline, and not with the first sentence'),
      B("قبل أن تكتب، أجب في ثلاثة أسطر:\n- **من يقرأ؟** A shop owner who has never used n8n.\n- **ماذا سيستطيع بعد القراءة؟** Send an alert for each order.\n- **ماذا لن أشرح؟** How to install n8n.\n\nثم اكتب العناوين وحدها، خمسة أو ستة:\n1. The problem\n2. What you need\n3. Build it in four steps\n4. Test it\n5. What can go wrong\n6. Next steps\n\nاقرأ العناوين وحدها: هل تحكي القصة؟ الآن فقط ابدأ الكتابة، ومن أيّ قسم تريد.", "Before you write, answer in three lines:\n- **Who reads it?** A shop owner who has never used n8n.\n- **What can they do after it?** Send an alert for each order.\n- **What will I not explain?** How to install n8n.\n\nThen write only the headings, five or six:\n1. The problem\n2. What you need\n3. Build it in four steps\n4. Test it\n5. What can go wrong\n6. Next steps\n\nRead only the headings: do they tell the story? Only now start to write, from any part that you like."),
      'After this article, you can send an alert for each order.',
      B('مقال بلا قارئ محدد يشرح كل شيء ولا ينفع أحداً.', 'An article with no clear reader explains everything, and helps nobody.')),
    L(B('الفقرة: فكرة واحدة', 'The paragraph: one idea'),
      B("**الجملة الأولى** تقول الفكرة (**topic sentence**)، والباقي يثبتها:\n\n**Test the empty case first.** Many orders arrive with no email. If the workflow does not expect this, it stops, and every order after it waits. In my tests, this was the cause of four errors out of five.\n\n- الفكرة، ثم السبب، ثم المثال أو الرقم.\n- من ثلاث جمل إلى ست.\n- فكرة جديدة؟ فقرة جديدة.\n\nاختبار: اقرأ **أول جملة من كل فقرة** فقط. من يقرأ بسرعة يفعل هذا تماماً، ويجب أن يفهم المقال.", "**The first sentence** gives the idea (the **topic sentence**), and the others prove it:\n\n**Test the empty case first.** Many orders arrive with no email. If the workflow does not expect this, it stops, and every order after it waits. In my tests, this was the cause of four errors out of five.\n\n- The idea, the reason, and then an example or a number.\n- Three to six sentences.\n- A new idea? A new paragraph.\n\nA test: read only **the first sentence of each paragraph**. Fast readers do exactly this, and they must understand the article."),
      'Test the empty case first. Many orders arrive with no email.',
      B('✗ In this paragraph, I will talk about testing. قل الفكرة نفسها.', '✗ In this paragraph, I will talk about testing. Say the idea.')),
    L(B('المقدمة والخاتمة', 'The introduction and the end'),
      B("**المقدمة**: ثلاث جمل، بلا تاريخ الإنترنت:\n1. المشكلة: Small shops lose orders because nobody sees them in time.\n2. ما ستعطيه: This article shows how to get an alert for each order.\n3. لمن وما يحتاجه: You need n8n and a Telegram account. No code.\n\n✗ In today's fast-moving digital world, …\n\n**الخاتمة**: لا تكرر المقال:\n- أهم شيء في جملة.\n- ماذا يفعل القارئ الآن: **Try it with one test order today.**\n- حدود ما كتبت: **I tested this with** 100 orders, **not with** 10,000.", "**The introduction**: three sentences, and no history of the internet:\n1. The problem: Small shops lose orders because nobody sees them in time.\n2. What you give: This article shows how to get an alert for each order.\n3. For whom, and what they need: You need n8n and a Telegram account. No code.\n\n✗ In today's fast-moving digital world, …\n\n**The end**: do not repeat the article:\n- The most important thing, in one sentence.\n- What the reader does now: **Try it with one test order today.**\n- The limits: **I tested this with** 100 orders, **not with** 10,000."),
      'This article shows how to get an alert for each order.',
      B('اكتب المقدمة في الآخر. الآن فقط تعرف ماذا في المقال.', 'Write the introduction last. Only then do you know what is in the article.')),
    L(B('وثيقة التصميم', 'The design doc'),
      B("تُكتب **قبل** الكود، ليناقشها الفريق:\n1. **Context**: ما الذي يحدث اليوم؟\n2. **Goals** / **Non-goals**: ما سنفعله، وما لن نفعله.\n3. **Proposal**: ما أقترحه.\n4. **Alternatives considered**: ماذا فكرت فيه أيضاً، ولماذا لا؟\n5. **Risks**: ما قد يسوء، وماذا نفعل عندها.\n6. **Open questions**: ما لا أعرفه بعد.\n\nلغتها:\n- **I propose that we** use a queue.\n- **We considered** a direct call, **but** it fails when many orders arrive.\n- **This does not cover** payments.\n\nصفحة أو صفحتان تكفيان.", "You write it **before** the code, so that the team can discuss it:\n1. **Context**: what happens today?\n2. **Goals** / **Non-goals**: what we will do, and what we will not do.\n3. **Proposal**: what I suggest.\n4. **Alternatives considered**: what else you thought about, and why not?\n5. **Risks**: what can go wrong, and what we do then.\n6. **Open questions**: what I do not know yet.\n\nIts language:\n- **I propose that we** use a queue.\n- **We considered** a direct call, **but** it fails when many orders arrive.\n- **This does not cover** payments.\n\nOne or two pages are enough."),
      'I propose that we use a queue. This does not cover payments.',
      B('وثيقة بلا بدائل تبدو كقرار انتهى. البدائل هي ما يناقشه الناس.', 'A doc with no alternatives looks like a finished decision. People discuss the alternatives.')),
    L(B('القوائم والجداول والمصادر', 'Lists, tables and sources'),
      B("- **قائمة مرقمة**: خطوات لها ترتيب.\n- **قائمة نقاط**: أشياء بلا ترتيب.\n- **جدول**: عدة أشياء، ولكل منها عدة صفات.\n- **فقرة**: سبب أو قصة.\n\nقبل القائمة جملة تنتهي بنقطتين: `You need three things:`\n\n**المصادر**: معلومة ليست منك، فاذكر من أين:\n- **According to** the n8n docs, …\n- رابط في الكلمة نفسها، لا click here.\n\nنسخ فقرة من غيرك بلا ذكره سرقة (**plagiarism**)، حتى لو غيّرت كلمتين. اقرأ، وأغلق الصفحة، ثم اكتب بكلماتك، واذكر المصدر.", "- **A numbered list**: steps with an order.\n- **A list of points**: things with no order.\n- **A table**: several things, and several facts about each one.\n- **A paragraph**: a reason or a story.\n\nBefore a list, write a sentence that ends with a colon: You need three things:\n\n**Sources**: if a fact is not yours, say where it comes from:\n- **According to** the n8n docs, …\n- Put the link on the words, and not on click here.\n\nTo copy a paragraph and not say whose it is, is stealing (**plagiarism**), even if you change two words. Read it, close the page, write it in your own words, and name the source."),
      'According to the docs, the limit is 100 requests a minute.',
      B('إن كتب ذكاء اصطناعي جزءاً، فراجع كل معلومة فيه من مصدرها قبل أن تنشرها باسمك.', 'If an AI wrote a part, check each fact at its source before you publish it with your name.'))
  ],
  practice: [
    P('اختر موضوعاً بنيته، واكتب الأسطر الثلاثة: من يقرأ، وماذا سيستطيع، وماذا لن تشرح.', 'Choose something that you built, and write the three lines: who reads, what they can do after it, what you will not explain.',
      'القارئ شخص واحد محدد، لا everyone.', 'The reader is one clear kind of person, and not everyone.'),
    P('اكتب ستة عناوين لمقالك، واقرأها وحدها.', 'Write six headings for your article, and read only them.',
      'شخص آخر يستطيع أن يقول ما في المقال من العناوين.', 'Another person can say what is in the article from the headings.'),
    P('أضف جملة أولى: … Without a copy, one wrong click deletes a year of work. It takes five minutes, and it runs by itself every night.', 'Add a first sentence: … Without a copy, one wrong click deletes a year of work. It takes five minutes, and it runs by itself every night.',
      'مثل: Back up your data every day.', 'Like: Back up your data every day.'),
    P('ما الشكل الأنسب: خطوات التثبيت / مقارنة ثلاث أدوات في السعر والسرعة / لماذا فشل المشروع الأول', 'Which shape fits: steps to install / three tools with price and speed / why the first project failed',
      'قائمة مرقمة / جدول / فقرة', 'a numbered list / a table / a paragraph'),
    P('اكتب Goals و Non-goals لمشروع صغير تريد أن تبنيه. سطران لكل منهما.', 'Write the Goals and Non-goals of a small project that you would like to build: two lines for each.',
      'الـ Non-goal شيء قد يتوقعه الناس، ولن تفعله الآن.', 'A non-goal is something that people may expect, but that you will not do now.'),
    P('أعد كتابة المقدمة: In today’s fast-moving digital world, automation is very important for everyone.', 'Write this introduction again: In today’s fast-moving digital world, automation is very important for everyone.',
      'مثل: Small shops lose orders at night. This article shows how to get an alert for each one.', 'Like: Small shops lose orders at night. This article shows how to get an alert for each one.')
  ],
  code: [
    { u: B('مخطط مقال', 'The outline of an article'), p: 'Reader: ___\nAfter it, they can: ___\nI will not explain: ___\n\n# ___\n## The problem\n## What you need\n## Build it in ___ steps\n## Test it\n## What can go wrong\n## Next steps' },
    { u: B('وثيقة تصميم', 'A design doc'), p: '# ___\n## Context\n## Goals / Non-goals\n## Proposal\nI propose that we ___ .\n## Alternatives considered\nWe considered ___ , but ___ .\n## Risks\n## Open questions' }
  ],
  words: [
    W('topic sentence', 'جملة الفكرة في أول الفقرة', 'the sentence that gives the idea of a paragraph', 'Start each paragraph with a topic sentence.'),
    W('introduction', 'مقدمة', 'the first part of a text', 'Write the introduction last.'),
    W('conclusion', 'خاتمة', 'the last part of a text', 'The conclusion has one next step.'),
    W('alternative', 'بديل', 'another thing that you could do', 'We looked at two alternatives.'),
    W('reader', 'قارئ', 'a person who reads the text', 'Think about your reader first.'),
    W('source', 'مصدر', 'where a fact comes from', 'Always name your source.'),
    W('cover', 'يتناول موضوعاً', 'to talk or write about something', 'This article does not cover payments.'),
    W('main idea', 'الفكرة الرئيسة', 'the most important point of a text', 'Say the main idea first.')
  ],
  drills: [
    SAY('I propose that we use a queue.'),
    FIX('According for the docs, the limit is 100.', ['According to the docs, the limit is 100.'], [B('حرف الجر بعد According.', 'Look at the preposition after According.')]),
    FIX("In this paragraph I will talk about that you must test the empty case.", ['Test the empty case.', 'Test the empty case first.', 'You must test the empty case.', 'Always test the empty case.'], [B('احذف المقدمة، وقل الفكرة وحدها.', 'Take out the start, and say only the idea.')]),
    WRITE('مقالك لا يتكلم عن المدفوعات. اكتبها بـ This article does not … payments.', 'Payments are not in your article. Say it with This article does not, and one verb.', ['This article does not cover payments.', "This article doesn't cover payments.", 'This article does not discuss payments.', 'This article does not include payments.', 'This article does not explain payments.'],
      [B('فعل معناه يتناول، من كلمات اليوم.', 'Use the verb for talking about a topic. It is in the words of today.')]),
    FREE('اكتب فقرة واحدة عن نصيحة تعلمتها في هذه الرحلة: جملة فكرة، ثم سبب، ثم مثال أو رقم. من ثلاث جمل إلى ست.', 'Write one paragraph with a tip from this journey: a topic sentence, a reason, and an example or a number. Three to six sentences.',
      'Test the empty case first. Many orders arrive with no email, because the field is optional. If the workflow does not expect this, it stops. In my tests, four errors out of five came from it.',
      [SENT(3), RU('\\b(because|since|so|if|as a result)\\b', 'سبب: because أو if', 'a reason: because or if'), RU('\\b(for example|for instance|such as|in my|last|once|\\d+|one|two|three|four|five|ten)\\b', 'مثال أو رقم', 'an example or a number'), RU('^\\s*(in this paragraph|i will talk|i want to talk|today i)', 'لا In this paragraph في البداية', 'no In this paragraph at the start', { not: 1 }), RU('(\\S+\\s+){100,}', 'أقل من 100 كلمة', 'under 100 words', { not: 1 })],
      ['In this paragraph I will talk about testing. Testing is good. I like it.', 'Test it.'],
      [B('الجملة الأولى أمر قصير: Test … أو Back up … أو Ask …', 'The first sentence is a short command: Test …, Back up … or Ask …')])
  ],
  read: [
    R('Google — Paragraphs', 'https://developers.google.com/tech-writing/one/paragraphs', 'اقرأ عن الجملة الأولى في الفقرة، وحل التمرين.', 'Read about the first sentence of a paragraph, and do the exercise.'),
    R('Google — Documents', 'https://developers.google.com/tech-writing/one/documents', 'كيف تحدد القارئ وما لن تشرحه.', 'How to say who reads it, and what you will not explain.'),
    R('Industrial Empathy — Design docs at Google', 'https://www.industrialempathy.com/posts/design-docs-at-google/', 'اقرأ Goals and non-goals فقط اليوم. باقي المقال للأسبوع القادم.', 'Today, read only Goals and non-goals. Keep the other parts for next week.')
  ],
  challenge: B('اكتب مقالاً تقنياً من 500 إلى 700 كلمة عن شيء بنيته، من المخطط إلى التحرير في ثلاث جولات. أعطه لشخص يمثل القارئ، واطلب منه أن ينفذه. أين توقف؟ هناك ينقص مقالك شيء.', 'Write a technical article of 500 to 700 words about something that you built, from the outline to three rounds of editing. Give it to a person like your reader, and ask them to do it. Where did they stop? That is where something is missing.'),
  quiz: [
    Q(B('أول شيء تكتبه لمقال طويل:', 'The first thing to write for a long article is:'), [B('لمن هو، وماذا سيستطيع بعده', 'who it is for, and what they can do after it'), B('المقدمة كاملة', 'the full introduction'), B('الخاتمة', 'the conclusion'), B('نكتة', 'a joke')], B('كل قرار بعده يعتمد على القارئ وما يحتاجه.', 'Every decision after that depends on the reader.')),
    Q(B('أفضل جملة أولى لفقرة:', 'The best first sentence of a paragraph is:'), ['Back up your data every day.', 'In this paragraph, I will talk about backups.', 'There are many things to say.', 'Data is a word from Latin.'], B('تقول الفكرة كلها، والباقي يشرح السبب والمثال.', 'It gives the full idea, and the others give the reason and an example.')),
    Q(B('Non-goals في وثيقة التصميم:', 'In a design doc, the non-goals are:'), [B('ما قد يتوقعه الناس ولن نفعله الآن', 'things that people may expect, and that we will not do now'), B('أهداف فشلت', 'goals that failed'), B('أخطاء في الكود', 'mistakes in the code'), B('ما لا نفهمه', 'what we do not understand')], B('تمنع سؤالاً يتكرر، وتُبقي العمل صغيراً وواضحاً.', 'They stop a question that comes again and again, and keep the work small.')),
    Q(B('ثلاث أدوات، ولكل منها سعر وسرعة وحد:', 'Three tools, each with a price, a speed and a limit. Use:'), ['a table', 'a numbered list', 'one long paragraph', 'a joke'], B('عدة أشياء ولكل منها الصفات نفسها: هذا عمل الجدول.', 'Several things with the same facts about each: a table does this.')),
    Q(B('___ the docs, the limit is 100.', '___ the docs, the limit is 100.'), ['According to', 'According for', 'As say', 'By according'], B('According to ثم المصدر، فيعرف القارئ من أين المعلومة.', 'It is According to, and then the source.')),
    Q(B('متى تكتب المقدمة؟', 'When is it best to write the introduction?'), [B('في الآخر', 'last'), B('أولاً ولا تغيّرها', 'first, and never change it'), B('لا حاجة إليها', 'never'), B('بعد النشر', 'after you publish')], B('بعد أن تكتب كل شيء تعرف ما الذي تقدّمه حقاً.', 'After you write everything, you know what you really introduce.')),
    T(B('أكمل بكلمة واحدة: I ___ that we use a queue. (أقترح، في وثيقة)', 'Complete with one word: I ___ that we use a queue. (in a design doc)'), ['propose', 'suggest', 'recommend'], B('propose that we ثم الفعل الأصلي، في الكتابة الرسمية.', 'propose that we, and then the base verb, in formal writing.')),
    T(B('أكمل بكلمة واحدة: This article does not ___ payments. (لا يتناول)', 'Complete with one word: This article does not ___ payments. (it is not in it)'), ['cover', 'discuss', 'include', 'explain'], B('cover هنا معناها يتناول الموضوع، لا يغطي بغطاء.', 'Here cover means to write about a topic.')),
    O(B('رتّب الفقرة:', 'Put the paragraph in order:'), ['Test the empty case first.', 'Many orders arrive with no email.', 'Then the workflow stops, and other orders wait.', 'In my tests, this caused four errors out of five.'], B('الفكرة، ثم السبب، ثم ما ينتج عنه، ثم الدليل بالأرقام.', 'The idea, the reason, what happens, and then the proof in numbers.'))
  ]
};
