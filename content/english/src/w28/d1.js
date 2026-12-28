const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('ملخص بالطول المناسب', 'A summary of the right length'),
  goal: B('تلخّص النص نفسه في جملة، أو في فقرة، أو في صفحة، حسب من سيقرأ.', 'Sum up the same text in one sentence, in a paragraph or on a page, for the person who will read it.'),
  learn: [
    L(B('ثلاثة أطوال', 'Three lengths'),
      B("- **one-liner**: جملة واحدة. لرسالة أو عنوان.\n- **executive summary**: من أربعة إلى ستة أسطر لمدير مشغول: المشكلة، والنتيجة، والمطلوب.\n- **full summary**: صفحة بعناوين، لمن سيعمل عليه.\n\nمثال على النص نفسه:\n- one-liner: The alerts now work with orders that have no email.\n- executive: Last week, 12 orders got stuck, because guests can order with no email. We fixed the check on Monday, and no order has been stuck since then. We need 30 minutes from the store team to test it.\n\nقبل أن تكتب، اسأل: **Who is it for, and how much time do they have?**", "- a **one-liner**: one sentence, for a message or a title.\n- an **executive summary**: four to six lines for a busy manager: the problem, the result, and what you need.\n- a **full summary**: a page with headings, for the people who will work on it.\n\nThe same text in two lengths:\n- one-liner: The alerts now work with orders that have no email.\n- executive: Last week, 12 orders got stuck, because guests can order with no email. We fixed the check on Monday, and no order has been stuck since then. We need 30 minutes from the store team to test it.\n\nBefore you write, ask: **Who is it for, and how much time do they have?**"),
      'Who is it for, and how much time do they have?',
      B('ملخص من صفحة لمدير عنده دقيقة لن يُقرأ. ابدأ بالجملة الواحدة، ثم زد.', 'A one-page summary for a manager with one minute will not be read. Start with the one-liner, and then add more.')),
    L(B('ماذا تُبقي وماذا تترك؟', 'What to keep, and what to leave out'),
      B("**أبقِ**:\n- الفكرة الرئيسة (**the main point**)\n- أهم رقم أو رقمين\n- القرار أو الخطوة القادمة\n- الحدّ أو الخطر\n\n**اترك** (**leave out**):\n- الأمثلة الكثيرة\n- القصة الطويلة: كيف وصلنا\n- التكرار\n- تفاصيل لا يحتاجها هذا القارئ\n\nالملخص **اختيار**، وليس النص نفسه بخط أصغر.\n\nاختبار سريع: احذف جملة. هل يتغير قرار القارئ؟ لا؟ إذن لا تُعدها.", "**Keep**:\n- **the main point**\n- the one or two most important numbers\n- the decision, or the next step\n- the limit, or the danger\n\n**Leave out**:\n- most of the examples\n- the long story of how we got here\n- anything that you say twice\n- details that this reader does not need\n\nA summary is a **choice**. It is not the same text in small letters.\n\nA fast test: take out a sentence. Does it change what the reader will decide? No? Then do not put it back."),
      'I left out the details that they do not need.',
      B('لا تترك الحدّ أو الخطر لأنه غير مريح. هو أول ما سيسألك عنه المدير لاحقاً.', 'Do not leave out a limit because it is not nice to say. Your manager will ask about it later.')),
    L(B('جملة واحدة قوية', 'One strong sentence'),
      B("للـ one-liner قالب يعمل دائماً تقريباً:\n**من/ماذا + فعل + النتيجة + لماذا يهم**\n\n- The team moved the alerts to a queue, so no order is lost at night.\n- The author argues that small teams should test early, because bugs cost more later.\n\nالطريقة:\n1. أغلق النص.\n2. قلها لصديق بصوتك: It's about …\n3. اكتب ما قلته.\n4. احذف نصف الكلمات.\n\n✗ This text is about some interesting things in testing.\n✓ Early tests save time, because old bugs are harder to find.", "This form for a one-liner works almost every time:\n**who or what + verb + result + why it matters**\n\n- The team moved the alerts to a queue, so no order is lost at night.\n- The author argues that small teams should test early, because bugs cost more later.\n\nHow to do it:\n1. Close the text.\n2. Tell a friend aloud: It's about …\n3. Write what you said.\n4. Take out half of the words.\n\n✗ This text is about some interesting things in testing.\n✓ Early tests save time, because old bugs are harder to find."),
      'Early tests save time, because old bugs are harder to find.',
      B('This article talks about … لا تقول شيئاً. قل الفكرة نفسها، لا موضوعها.', 'This article talks about … tells us nothing. Give the idea itself, and not only the topic.')),
    L(B('اضغط النص', 'Make it shorter'),
      B("**word limit** = حد للكلمات. اكتب ملخصك، ثم اختصره إلى النصف (**condense**):\n\n| طويل | قصير |\n|---|---|\n| in order to | to |\n| due to the fact that | because |\n| at this point in time | now |\n| a large number of | many |\n| It is important to note that | (احذفها) |\n| We made the decision to | We decided to |\n\n40 كلمة ← 20 ← 10. في كل مرة ستختار ما هو أهم.\n\nوتوقف عندما يضيع معنى: الشرط والرقم لا يُحذفان من أجل القِصَر.", "A **word limit** is the most words that you can use. Write your summary, and then **condense** it to half:\n\n| Long | Short |\n|---|---|\n| in order to | to |\n| due to the fact that | because |\n| at this point in time | now |\n| a large number of | many |\n| It is important to note that | (take it out) |\n| We made the decision to | We decided to |\n\n40 words, then 20, then 10. Each time, you choose what matters more.\n\nStop when you lose some meaning: do not take out a condition or a number only to be short."),
      'We decided to use a queue, because orders were lost.',
      B('ملخص أقصر ليس أفضل دائماً. إن سأل القارئ «ولكن متى؟»، فقد حذفت أكثر من اللازم.', 'Shorter is not always better. If the reader asks «but when?», you took out too much.')),
    L(B('ملخصك لا رأيك', 'Your summary, not your opinion'),
      B("الملخص ينقل ما قاله النص. رأيك يأتي بعده، منفصلاً:\n\n**Summary:** The author says that every team needs a style guide.\n**My view:** I think it's too much for a team of two.\n\nأفعال تنقل بأمانة:\n- **says** / **explains** = محايدة\n- **argues** = يدافع عن رأي\n- **recommends** = ينصح\n- **warns** = يحذّر\n- **admits** = يعترف\n\nاختر الفعل الصحيح: warns بدل says تغيّر المعنى إن لم يكن هناك خطر.\n\nواكتب المصدر في أول سطر أو آخره.", "A summary gives what the text says. Your opinion comes after it, on its own:\n\n**Summary:** The author says that every team needs a style guide.\n**My view:** I think it's too much for a team of two.\n\nVerbs that report honestly:\n- **says** / **explains** = they take no side\n- **argues** = gives reasons for an opinion\n- **recommends** = says that it is a good idea\n- **warns** = tells about a danger\n- **admits** = says a hard thing that is true\n\nChoose the right one: warns in place of says changes the meaning if there is no danger.\n\nWrite the source in the first line, or in the last."),
      'The author warns that old backups may not work.',
      B('✗ The author says me that … ✓ The author says that … أو tells us that …', '✗ The author says me that … ✓ The author says that … or tells us that …'))
  ],
  practice: [
    P('أيّ طول؟ عنوان PR / تقرير لمدير قبل اجتماع / ملف لزميل سيكمل عملك', 'Which length? the title of a PR / a report for a manager before a meeting / a file for a teammate who takes over your work',
      'one-liner / executive summary / full summary', 'a one-liner / an executive summary / a full summary'),
    P('اختصر: Due to the fact that the server was slow, we made the decision to move the alerts.', 'Make it shorter: Due to the fact that the server was slow, we made the decision to move the alerts.',
      'The server was slow, so we decided to move the alerts.', 'The server was slow, so we decided to move the alerts.'),
    P('ما الأهم للمدير؟ (أ) فقدنا 12 طلباً (ب) اسم المكتبة (ج) نحتاج موافقة قبل الخميس (د) جرّبنا ثلاث أفكار', 'What does a manager need most? (a) we lost 12 orders (b) the name of the library (c) we need a yes before Thursday (d) we tried three ideas',
      '(أ) و (ج)', '(a) and (c)'),
    P('اختر الفعل: The author ___ that this can delete your files. / The team ___ that the first plan was a mistake. (admits / warns)', 'Choose the verb: The author ___ that this can delete your files. / The team ___ that the first plan was a mistake. (admits / warns)',
      'warns / admits', 'warns / admits'),
    P('خذ مقالاً قرأته الأسبوع الماضي، واكتب له one-liner بلا أن تفتحه.', 'Take an article that you read last week, and write a one-liner without opening it.',
      'جملة أقل من 20 كلمة تقول الفكرة لا الموضوع.', 'One sentence under 20 words that gives the idea, and not the topic.'),
    P('لخّص المقال نفسه في 80 كلمة، ثم 40، ثم 20.', 'Sum up the same article in 80 words, then 40, and then 20.',
      'ثلاث نسخ، وأهم رقم موجود في كل واحدة.', 'Three versions, and the most important number is in each one.')
  ],
  code: [
    { u: B('ملخص لمدير', 'A summary for a manager'), p: 'Problem: ___ (one number)\nResult: ___\nRisk or limit: ___\nWe need: ___ by ___ .' },
    { u: B('ملخص مقال', 'A summary of an article'), p: 'Source: ___ (link)\nIn one sentence: ___\nMain points: 1. ___ 2. ___ 3. ___\nMy view: ___' }
  ],
  words: [
    W('one-liner', 'ملخص في جملة واحدة', 'a summary in one sentence', 'Give me the one-liner first.'),
    W('executive summary', 'ملخص للإدارة', 'a short summary for a busy manager', 'Put the executive summary at the top.'),
    W('main point', 'النقطة الرئيسة', 'the most important idea', 'What is the main point?'),
    W('condense', 'يختصر بشدة', 'to say the same in far fewer words', 'Condense it to twenty words.'),
    W('word limit', 'حد الكلمات', 'the most words that you can use', 'The word limit is 100.'),
    W('admit', 'يعترف', 'to say a hard thing that is true', 'They admit that it was a mistake.'),
    W('hand over', 'يسلّم العمل إلى غيره', 'to give your work to another person', 'I will hand over the project to Lina.'),
    W('get stuck', 'يعلق ويتوقف', 'to stop, and not be able to move', 'Twelve orders got stuck.')
  ],
  drills: [
    SAY('Who is it for, and how much time do they have?'),
    WRITE('اختصرها في خمس كلمات: We made the decision to wait until Monday. (ابدأ بـ We decided)', 'Make it shorter: We made the decision to wait until Monday. (start with We decided)', ['We decided to wait until Monday.'], [B('We decided ثم to والفعل.', 'We decided, and then to with the verb.')]),
    FIX('The author says me that tests are important.', ['The author says that tests are important.', 'The author tells me that tests are important.', 'The author tells us that tests are important.'], [B('says بلا شخص بعدها، أو tells ومعها شخص.', 'says has no person after it, and tells needs one.')]),
    FIX('I leaved out the details.', ['I left out the details.', 'I left the details out.'], [B('ما الماضي من leave؟', 'What is the past of leave?')]),
    FREE('اكتب ملخصاً لمدير مشغول من ثلاث إلى خمس جمل: المشكلة برقم، والنتيجة، وما تحتاجه ومتى.', 'Write a summary for a busy manager in three to five sentences: the problem with a number, the result, and what you need and when.',
      'Last week, 12 orders got stuck. We fixed the check on Monday, and no order has been stuck since then. We need 30 minutes from the store team by Thursday to test it.',
      [RU('\\d', 'رقم', 'a number'), RU('\\b(fixed|solved|works|now|since then|finished|changed)\\b', 'النتيجة', 'the result'), RU('\\b(we|I) need\\b', 'ما تحتاجه', 'what you need'), RU('\\b(by|before|on) (monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|noon|the end)\\b', 'الموعد', 'the date'), RU('\\b(in order to|due to the fact|it is important to note)\\b', 'بلا كلمات زائدة', 'no extra words', { not: 1 }), SENT(3)],
      ['There was a problem. We fixed it. We need time by Thursday.', 'Last week 12 orders got stuck. It is important to note that we fixed it. We need help by Monday.'],
      [B('ابدأ بالمشكلة ورقم واحد.', 'Start with the problem and one number.')])
  ],
  read: [
    R('UNC Writing Center — Summary: using it wisely', 'https://writingcenter.unc.edu/tips-and-tools/summary-using-it-wisely/', 'متى يكفي التلخيص، ومتى يحتاج القارئ إلى رأيك أيضاً.', 'When a summary is enough, and when the reader needs your view too.')
  ],
  challenge: B('لخّص فيلماً أو كتاباً تحبه في جملة واحدة لا تذكر اسمه. أعطها لثلاثة أصدقاء: كم واحداً عرفه؟ إن لم يعرفه أحد، فأيّ كلمة تنقص؟', 'Sum up a film or a book that you love in one sentence, with no title. Give it to three friends: how many of them know it? If nobody does, which word is missing?'),
  quiz: [
    Q(B('مديرك عنده دقيقة قبل الاجتماع. ترسل:', 'Your manager has one minute before the meeting. You send:'), [B('أربعة أسطر: المشكلة والنتيجة والمطلوب', 'four lines: the problem, the result, and what you need'), B('التقرير كاملاً من عشرين صفحة مع كل الجداول', 'the full report of twenty pages, with all the tables'), B('رابط الكود', 'a link to the code'), B('كلمة واحدة: Done', 'one word: Done')], B('executive summary قصير، وفيه كل ما يلزم للقرار.', 'An executive summary is short, and it has what they need to decide.')),
    Q(B('أيّ one-liner أفضل؟', 'Which one-liner is better?'), ['Early tests save time, because old bugs are hard to find.', 'This very interesting article talks about many things in testing.', 'Tests.', 'It is about tests and time and bugs.'], B('تقول الفكرة والسبب، ولا تكتفي بذكر الموضوع.', 'It gives the idea and the reason, and not only the topic.')),
    Q(B('ما الذي تتركه عادةً في ملخص؟', 'What do you often leave out of a summary?'), [B('أكثر الأمثلة', 'most of the examples'), B('القرار', 'the decision'), B('أهم رقم', 'the most important number'), B('الخطر', 'the danger')], B('الأمثلة تشرح، والقارئ المستعجل يحتاج الفكرة والقرار.', 'Examples explain, but a reader in a hurry needs the idea and the decision.')),
    Q(B('due to the fact that أقصر شكل لها:', 'The short form of due to the fact that:'), ['because', 'in order to', 'although', 'fact'], B('خمس كلمات طويلة بمعنى كلمة واحدة هي because.', 'Five words that mean the same as one: because.')),
    Q(B('الكاتب يذكر خطراً على ملفاتك. نقول: The author ___ that …', 'The writer talks about a danger to your files. We say: The author ___ that …'), ['warns', 'admits', 'promises', 'agrees'], B('warns للتحذير من خطر، و admits للاعتراف بشيء.', 'warns is for a danger. admits is for a hard thing that is true.')),
    Q(B('أين تضع رأيك؟', 'Where do you put your opinion?'), [B('بعد الملخص، منفصلاً عنه', 'after the summary, on its own'), B('داخل كل جملة من جمل الملخص', 'inside every sentence of the summary'), B('مكان المصدر', 'in place of the source'), B('لا أكتبه أبداً', 'nowhere, ever')], B('هكذا يعرف القارئ ما قاله الكاتب وما تقوله أنت.', 'Then the reader knows what the author says, and what you say.')),
    T(B('أكمل بكلمة واحدة: I left ___ the long examples.', 'Complete with one word: I left ___ the long examples.'), ['out'], B('leave out تعني لا أذكر الشيء، والماضي left out.', 'leave out means not to include it, and the past is left out.')),
    T(B('أكمل بكلمة واحدة: What is the ___ point? (الأهم)', 'Complete with one word: What is the ___ point? (the most important)'), ['main', 'key', 'central'], B('the main point هي الفكرة التي لا يصح أن تضيع.', 'the main point is the idea that you must not lose.')),
    O(B('رتّب الملخص لمدير:', 'Put the summary for a manager in order:'), ['Last week, 12 orders got stuck.', 'We fixed the check on Monday.', 'No order has been stuck since then.', 'We need 30 minutes to test it by Thursday.'], B('المشكلة، ثم ما فعلناه، ثم النتيجة، ثم المطلوب.', 'The problem, what we did, the result, and what we need.'))
  ]
};
