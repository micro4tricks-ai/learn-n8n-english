const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('مكان واحد لكل ما تعلمته', 'One place for all that you learn'),
  goal: B('تبني نظاماً بسيطاً لملاحظاتك تجد فيه ما تريد في نصف دقيقة، وتراجعه عشرين دقيقة كل أسبوع.', 'Build a simple system for your notes, find what you want in half a minute, and review it for twenty minutes a week.'),
  learn: [
    L(B('مكان واحد فقط', 'Only one place'),
      B("ملاحظاتك الآن في خمسة أماكن: الهاتف، والدردشة، وورقة، وملف، ورأسك. اختر **مكاناً واحداً**:\n- ملفات Markdown في مجلد أو مستودع Git\n- أو تطبيق ملاحظات تعرفه\n\nهذا هو **knowledge base** الخاص بك. ثلاثة شروط فقط:\n1. **searchable**: البحث فيه يعمل\n2. تفتحه في ثانيتين\n3. تستطيع أن تأخذ ملفاتك منه (**export**)\n\nلا تقض أسبوعاً في اختيار الأداة. مجلد فيه ملفات نصية يكفي سنوات.\n\nوأول ملف: `inbox.md`، ترمي فيه كل شيء بسرعة، ثم ترتبه مرة في الأسبوع.", "Your notes are in five places now: your phone, a chat, some paper, a file, and your head. Choose **one place**:\n- Markdown files in a folder or a Git repo\n- or a notes app that you know\n\nThis is your **knowledge base**. It needs only three things:\n1. it is **searchable**\n2. you can open it in two seconds\n3. you can take your files out (**export**)\n\nDo not spend a week on choosing the tool. A folder of text files is enough for years.\n\nThe first file is `inbox.md`. Put everything there fast, and put it in order once a week."),
      'I keep all my notes in one place.',
      B('لا تضع في الملاحظات كلمات مرور أو مفاتيح أو بيانات عملاء. لها أدوات أخرى.', 'Do not keep passwords, keys or client data in your notes. There are other tools for that.')),
    L(B('أسماء ووسوم تجدها', 'Names and tags that you can find'),
      B("السؤال ليس «أين أضعها؟» بل «**كيف سأبحث عنها؟**»\n\n**اسم الملف**: كلمات ستكتبها في البحث\n- ✗ `notes-final-2.md`\n- ✓ `webhook-retry-same-id.md`\n\n**tags**: خمسة إلى عشرة وسوم تكفي\n- `#n8n` `#english` `#client-work` `#question`\n\n**أول سطر**: الفكرة في جملة.\n\nقواعد صغيرة:\n- وسم واحد للشيء الواحد: لا `#docs` و `#documentation` معاً.\n- لا أكثر من ثلاثة وسوم لملاحظة.\n- `#question` لما لم تفهمه بعد. هذا أنفع وسم.", "The question is not «where do I put it?», but «**how will I look for it?**»\n\n**The file name**: words that you will type in the search\n- ✗ `notes-final-2.md`\n- ✓ `webhook-retry-same-id.md`\n\n**Tags**: five to ten of them are enough\n- `#n8n` `#english` `#client-work` `#question`\n\n**The first line**: the idea in one sentence.\n\nSmall rules:\n- one tag for one thing: not `#docs` and `#documentation` together.\n- no more than three tags on a note.\n- `#question` is for what you do not understand yet. It is the most useful tag."),
      'How will I look for this in six months?',
      B('أربعون وسماً كأنها لا وسوم. إن لم تستعمل وسماً منذ شهر، فاحذفه.', 'Forty tags are like no tags at all. If you did not use a tag for a month, delete it.')),
    L(B('اربط الملاحظات', 'Link your notes'),
      B("ملاحظة وحيدة تُنسى. اربطها باثنتين على الأكثر:\n\n`Linked to: [[a queue keeps orders safe]]`\n\nبعض التطبيقات تصنع **backlink** تلقائياً: قائمة بكل ما يشير إلى هذه الملاحظة.\n\nواكتب **سبب** الرابط، فهو أهم من الرابط نفسه:\n- **This is an example of** …\n- **This is the opposite of** …\n- **This explains why** …\n- **See also** … ← الأضعف، لأنه لا يقول السبب\n\nعندما يصير عندك عشر ملاحظات عن موضوع واحد، اكتب صفحة تجمعها: هذا مقالك القادم.", "A note that stands alone gets forgotten. Link it to one or two others:\n\n`Linked to: [[a queue keeps orders safe]]`\n\nSome apps make a **backlink** by themselves: a list of all that points to this note.\n\nWrite the **reason** for the link. It matters more than the link itself:\n- **This is an example of** …\n- **This is the opposite of** …\n- **This explains why** …\n- **See also** … ← the weakest, because it gives no reason\n\nWhen you have ten notes on one topic, write a page that joins them: it is your next article."),
      'This explains why we need the same ID.',
      B('لا تربط كل شيء بكل شيء. رابط بلا سبب ضجيج.', 'Do not link everything to everything. A link with no reason is only noise.')),
    L(B('عشرون دقيقة كل أسبوع', 'Twenty minutes a week'),
      B("موعد ثابت، مثل الخميس في السادسة:\n1. **أفرغ inbox** (8 دقائق): رتّب، أو احذف.\n2. **راجع** ثلاث ملاحظات قديمة من الذاكرة (5 دقائق).\n3. **انقل** الكلمات الجديدة إلى المراجعة (3 دقائق).\n4. **اكتب** خمسة أسطر: What I learned this week (4 دقائق).\n\nمثال:\n**This week, I learned** how to read a changelog. **I used to** read only the new features. **Now I** start with what was removed. **I still don't understand** peer dependencies. **Next week, I'm going to** upgrade one small project.\n\nبعد سنة: 52 فقرة تحكي تقدمك.", "Choose a fixed time, like Thursday at six:\n1. **Empty the inbox** (8 minutes): put things in order, or delete them.\n2. **Review** three old notes from memory (5 minutes).\n3. **Move** the new words to your review (3 minutes).\n4. **Write** five lines: What I learned this week (4 minutes).\n\nFor example:\n**This week, I learned** how to read a changelog. **I used to** read only the new features. **Now I** start with what was removed. **I still don't understand** peer dependencies. **Next week, I'm going to** upgrade one small project.\n\nAfter a year, you have 52 paragraphs that show how far you came."),
      'This week, I learned how to read a changelog.',
      B('فاتك أسبوع؟ لا تعوّض. ابدأ من هذا الأسبوع فقط.', 'Did you miss a week? Do not try to catch up. Just start with this week.')),
    L(B('اسأل ملاحظاتك', 'Ask your notes'),
      B("قيمة النظام تظهر عندما تحتاجه:\n- قبل مقابلة: ابحث عن `#client-work`، واقرأ خمس ملاحظات.\n- قبل كتابة مقال: اجمع كل ما في الموضوع.\n- عند خطأ: ابحث عن رسالته. ربما حللته من قبل!\n\nلذلك اكتب لكل خطأ تحلّه:\n**Error:** … (النص حرفياً)\n**Cause:** …\n**Fix:** …\n\nوإن سألت ذكاء اصطناعياً عن ملاحظاتك، فاطلب مكان الجواب:\n**Which note says that? Quote the line.**\n\nوهكذا تتأكد أنه من ملاحظاتك لا من خياله.", "You see the value of the system when you need it:\n- before an interview: search for `#client-work`, and read five notes.\n- before you write an article: bring together everything on the topic.\n- when you get an error: search for the message. Maybe you fixed it before!\n\nSo for each error that you fix, write:\n**Error:** … (the exact text)\n**Cause:** …\n**Fix:** …\n\nIf you ask an AI about your notes, ask where the answer is:\n**Which note says that? Quote the line.**\n\nThen you know that it comes from your notes, and that the AI did not make it up."),
      'Which note says that? Quote the line.',
      B('قبل أن تعطي ملاحظاتك لأداة خارجية، تأكد أنه ليس فيها ما يخص عميلاً.', 'Before you give your notes to a tool on the web, check that there is nothing about a client in them.'))
  ],
  practice: [
    P('أصلح الأسماء: `new.md` / `meeting.md` / `important stuff 3.md` (اختر أنت المحتوى)', 'Make these names better: `new.md` / `meeting.md` / `important stuff 3.md` (you choose what is inside)',
      'مثل: `n8n-error-timeout-fix.md` / `2026-12-28-order-alerts-call.md` / `email-phrases-follow-up.md`', 'For example: `n8n-error-timeout-fix.md` / `2026-12-28-order-alerts-call.md` / `email-phrases-follow-up.md`'),
    P('اكتب سبب الرابط: «A token has a short life» ← «A stolen key is dangerous».', 'Write the reason for the link: «A token has a short life» → «A stolen key is dangerous».',
      'مثل: This explains why tokens expire.', 'For example: This explains why tokens expire.'),
    P('صحّح: I keep all my note in one place. / This explains why do we need it. / I still don’t understood it.', 'Correct: I keep all my note in one place. / This explains why do we need it. / I still don’t understood it.',
      'notes / why we need it / don’t understand', 'notes / why we need it / don’t understand'),
    P('اجمع ملاحظاتك من كل الأماكن في مجلد واحد اليوم. لا ترتّبها، فقط انقلها.', 'Bring your notes from all places into one folder today. Do not put them in order. Only move them.',
      'مجلد واحد، وملف inbox.md، وعدد الملفات.', 'One folder, a file inbox.md, and the number of files.'),
    P('اختر أفضل عشر ملاحظات، وأعطها أسماء جيدة، ووسوماً، ورابطاً واحداً مع سببه.', 'Choose your ten best notes. Give them good names, tags, and one link with a reason.',
      'تجد أيّ واحدة منها بالبحث في أقل من نصف دقيقة.', 'You can find any of them by search in under half a minute.'),
    P('اكتب فقرة هذا الأسبوع: This week, I learned …', 'Write the paragraph for this week: This week, I learned …',
      'خمس جمل، وفيها شيء لم تفهمه بعد.', 'Five sentences, with one thing that you do not understand yet.')
  ],
  code: [
    { u: B('خطأ حللته', 'An error that I fixed'), p: '# ___ (tool and error in a few words)\n#___\n\nError: ___ (the exact text)\nCause: ___\nFix: ___\nDate and version: ___' },
    { u: B('مراجعة الأسبوع', 'The review of the week'), p: "This week, I learned ___ .\nI used to ___ . Now I ___ .\nI still don't understand ___ .\nNext week, I'm going to ___ ." }
  ],
  words: [
    W('knowledge base', 'قاعدة معرفة', 'one place for all that you know about something', 'My knowledge base is a folder of text files.'),
    W('searchable', 'يمكن البحث فيه', 'you can search in it', 'All my notes are searchable.'),
    W('tag', 'وسم', 'a word that puts things in a group', 'This note has two tags.'),
    W('backlink', 'رابط راجع', 'a link that shows which pages point here', 'The app makes a backlink by itself.'),
    W('weekly', 'أسبوعي', 'one time every week', 'I do a weekly review.'),
    W('messy', 'غير مرتب', 'not in good order', 'My notes are messy.'),
    W('catch up', 'يلحق بما فاته', 'to do the things that you did not do in time', 'Do not try to catch up. Start today.'),
    W('make up', 'يختلق', 'to say a thing that is not real', 'The tool made up a source.')
  ],
  drills: [
    SAY('How will I look for this in six months?'),
    FIX('This explains why do we need the same ID.', ['This explains why we need the same ID.'], [B('داخل الجملة لا نستعمل ترتيب السؤال.', 'Inside a sentence, we do not use the order of a question.')]),
    FIX("I still don't understood this part.", ["I still don't understand this part.", 'I still do not understand this part.'], [B('انظر إلى الفعل بعد don’t.', 'Look at the verb after don’t.')]),
    FIX('I keep all my notes on one place.', ['I keep all my notes in one place.'], [B('انظر إلى الكلمة قبل one place.', 'Look at the word before one place.')]),
    FREE("اكتب فقرة الأسبوع في أربع جمل على الأقل: This week I learned، و I used to، و Now I، و I still don't.", "Write the paragraph of the week in at least four sentences: This week I learned, I used to, Now I, and I still don't.",
      "This week, I learned how to read a changelog. I used to read only the new features. Now I start with what was removed. I still don't understand peer dependencies.",
      [RU('\\bthis week\\b[^.]*\\b(learned|learnt)\\b', 'This week, I learned', 'This week, I learned'), RU('\\bused to [a-z]+', 'I used to', 'I used to'), RU('\\bnow,? I\\b', 'Now I', 'Now I'), RU("\\bstill (don't|do not|can't|cannot)\\b", "I still don't", "I still don't"), RU('\\bused to [a-z]+ing\\b', 'لا ing بعد used to', 'no ing after used to', { not: 1 }), SENT(4)],
      ['This week, I learned a lot. It was good. Now I know more. I am happy.', "This week, I learned to read a changelog. I used to reading only new features. Now I read all. I still don't like it."],
      [B('استعمل بدايات الجمل الأربع كما هي.', 'Use the four sentence starts as they are.')])
  ],
  read: [
    R('GitHub Docs — Basic writing and formatting syntax', 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax', 'كل ما تحتاجه من Markdown لملاحظاتك: عناوين، وقوائم، وروابط.', 'All the Markdown that you need for your notes: headings, lists and links.')
  ],
  challenge: B('اطلب من صديق أن يسألك خمسة أسئلة عن أشياء تعلمتها هذا العام. لكل سؤال: جد الملاحظة في أقل من ثلاثين ثانية. كم وجدت؟ ما الاسم الذي كان يجب أن تعطيه لما لم تجده؟', 'Ask a friend for five questions about things that you learned this year. For each one, find the note in under thirty seconds. How many did you find? What name should the missing ones have?'),
  quiz: [
    Q(B('أيّ اسم ملف أسهل في البحث بعد سنة؟', 'Which file name is easier to find after a year?'), ['webhook-timeout-fix.md', 'notes-new-final-really-final-2.md', 'stuff.md', 'monday.md'], B('فيه الكلمات نفسها التي ستكتبها عندما تبحث عنه.', 'It has the words that you will type when you look for it.')),
    Q(B('أهم شرط في أداة الملاحظات:', 'What matters most in a tool for notes?'), [B('أن تجد فيها وتخرج ملفاتك منها', 'you can search in it, and take your files out'), B('أن تكون الأحدث والأغلى في السوق', 'it is the newest and the most expensive'), B('أن تكون فيها ألوان كثيرة', 'it has a lot of colours'), B('أن يستعملها المشاهير', 'famous people use it')], B('الأدوات تتغير مع السنين، وملفاتك يجب أن تبقى معك.', 'Tools come and go, and your files have to stay with you.')),
    Q(B('أيّ رابط أنفع؟', 'Which link helps you more?'), ['This is the opposite of note 12: …', 'See also note 12, note 13, note 14 and note 15.', 'Note 12', 'More notes here'], B('يقول لك لماذا الملاحظتان مرتبطتان، لا أنهما كذلك فقط.', 'It says why the two notes are linked, and not only that they are.')),
    Q(B('ما الذي لا تضعه في ملاحظاتك؟', 'What do you never keep in your notes?'), [B('كلمات المرور والمفاتيح', 'passwords and keys'), B('أخطاء حللتها وأسبابها', 'errors that you fixed, and their causes'), B('أسئلة لم تفهمها', 'questions that you still have'), B('كلمات جديدة', 'new words')], B('لها مدير كلمات مرور، والملاحظات قد تُنسخ وتُشارك.', 'They go in a password manager. People copy and share notes.')),
    Q(B('This explains why ___ the same ID.', 'This explains why ___ the same ID.'), ['we need', 'do we need', 'need we', 'we do needing'], B('داخل الجملة يأتي الفاعل قبل الفعل، بلا do.', 'Inside a sentence, the person comes before the verb, with no do.')),
    Q(B('فاتتك مراجعة ثلاثة أسابيع. ماذا تفعل؟', 'You missed three weekly reviews. What do you do?'), [B('أبدأ بهذا الأسبوع فقط', 'start with this week only'), B('أعوّض الثلاثة في ليلة واحدة طويلة', 'do all three in one long night'), B('أتوقف نهائياً', 'stop for good'), B('أغيّر الأداة', 'change the tool')], B('الاستمرار أهم من الكمال، والتعويض يجعلك تكره النظام.', 'It matters more to go on. If you try to catch up, you will hate it.')),
    T(B('أكمل بكلمة واحدة: The tool ___ up a source. It is not real. (اختلق، في الماضي)', 'Complete with one word: The tool ___ up a source. It is not real. (make, in the past)'), ['made'], B('make up تعني يختلق شيئاً، والماضي منه made up.', 'make up means to say a thing that is not real. The past is made up.')),
    T(B('أكمل بكلمة واحدة: I ___ to read only the new features. (كنت، والآن لا)', 'Complete with one word: I ___ to read only the new features. (in the past, but not now)'), ['used'], B('used to والفعل الأصلي لعادة قديمة انتهت.', 'used to and the base verb is for an old habit that is over.')),
    O(B('رتّب مراجعة الأسبوع:', 'Put the weekly review in order:'), ['Empty the inbox.', 'Review three old notes.', 'Move the new words.', 'Write what you learned this week.'], B('الترتيب أولاً، ثم التذكّر، ثم الكلمات، ثم الكتابة.', 'First tidy up, then remember, then the words, and then write.'))
  ]
};
