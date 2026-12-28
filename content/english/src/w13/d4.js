const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اطلب المساعدة وأعطِ تحديثاً', 'Ask for help and give a status'),
  goal: B('تكتب طلب مساعدة كاملاً في رسالة واحدة، وتعطي تحديثاً من أربعة أسطر قبل أن يسألك أحد، وتغلق الموضوع عندما ينتهي.', 'Write a full request for help in one message, give a status in four lines before anybody asks, and close the topic when it is done.'),
  learn: [
    L(B('لا تكتب Hi وتنتظر', "Don't write Hi and wait"),
      B("- ✗ Hi\n- ✗ Hi, are you there?\n- ✗ Can I ask you a question?\n\nالقارئ يرى التنبيه ويتوقف عن عمله، ثم ينتظر السؤال.\n\n- ✓ Hi Sara! **Do you know where** the staging password is saved? I looked in the wiki and didn't find it.\n\nالتحية جميلة، لكن ضع السؤال **في الرسالة نفسها**.", "- ✗ Hi\n- ✗ Hi, are you there?\n- ✗ Can I ask you a question?\n\nThe reader sees the notification, stops working, and then waits for your question.\n\n- ✓ Hi Sara! **Do you know where** the staging password is saved? I looked in the wiki and didn't find it.\n\nIt is nice to say hi, but put the question **in the same message**."),
      "Hi Omar! Is the old API still in use? I want to turn it off next week.",
      B('لا تعتذر عن السؤال ثلاث مرات. Quick question: تكفي.', 'Do not say sorry three times for asking. Quick question: is enough.')),
    L(B('طلب المساعدة في أربعة أسطر', 'A request for help in four lines'),
      B("1. **ماذا أحاول**: I'm trying to import a file with 5,000 rows.\n2. **ماذا حدث**: It stops at row 731 with this error: …\n3. **ماذا جربت**: I've tried a smaller file, and it works.\n4. **ماذا أحتاج**: Do you know where the row limit is set?\n\nالسطر الثالث أهمها: يوفّر على من يساعدك اقتراح ما جربته، ويُظهر أنك تعبت في البحث.", "1. **what I'm trying to do**: I'm trying to import a file with 5,000 rows.\n2. **what happened**: It stops at row 731 with this error: …\n3. **what I've tried**: I've tried a smaller file, and it works.\n4. **what I need**: Do you know where the row limit is set?\n\nLine 3 matters most: people will not suggest things that you did, and they see that you worked on it first."),
      "I'm trying to log in to the test server. I get a timeout. I've tried another network. Is there a VPN that I need?",
      B('ألصق رسالة الخطأ نصاً لا صورة، فالنص يمكن نسخه والبحث عنه. واحذف الأسرار أولاً.', 'Paste the error as text, and not as a picture: people can copy and search text. Take out the secrets first.')),
    L(B('التحديث: تم، وجارٍ، والتالي، وما يوقفني', 'The status: done, doing, next, blocked'),
      B("- **Done**: I've finished the login page.\n- **In progress**: I'm working on the emails.\n- **Next**: I'll start the tests tomorrow.\n- **Blocked**: I can't test payments **until** I get the key.\n\nاكتبه **قبل** أن يسألك أحد. وإذا تغير الموعد فقله في اليوم نفسه:\n\n> The export will be ready on Tuesday, **not Monday**. It took longer than I expected.", "- **Done**: I've finished the login page.\n- **In progress**: I'm working on the emails.\n- **Next**: I'll start the tests tomorrow.\n- **Blocked**: I can't test payments **until** I get the key.\n\nWrite it **before** anybody asks. If the date changes, say it on the same day:\n\n> The export will be ready on Tuesday, **not Monday**. It took longer than I expected."),
      "I've finished the form. I'm working on the emails now. I'm blocked by the missing key.",
      B('Almost done لا تعطي معلومة. قل ما بقي: Two tests are left.', 'Almost done gives no information. Say what is left: Two tests are left.')),
    L(B('أفعال التقدم والتعثر', 'Verbs for moving on and getting stuck'),
      B("- **carry out**: تنفّذ: We carried out the test on Sunday.\n- **put off**: تؤجّل: Let's put off the release until Monday.\n- **give up**: تتوقف عن المحاولة: I gave up after two hours and asked Sara.\n- **work out**: ينجح، أو تجد الحل: The plan worked out well.\n- **fall back on**: تلجأ إلى البديل: We can fall back on the old version.\n- **look up**: تبحث عن معلومة: Look up the code in the docs.\n- **turn off**: تطفئ: Turn off the old job.\n\nبعد put off و give up يأتي **ing**: Don't put off **writing** the tests.", "- **carry out**: do a planned thing: We carried out the test on Sunday.\n- **put off**: move to a later time: Let's put off the release until Monday.\n- **give up**: stop trying: I gave up after two hours and asked Sara.\n- **work out**: end well, or find the answer: The plan worked out well.\n- **fall back on**: use the other plan: We can fall back on the old version.\n- **look up**: find a fact: Look up the code in the docs.\n- **turn off**: stop a machine or a job: Turn off the old job.\n\nAfter put off and give up we use **ing**: Don't put off **writing** the tests."),
      "If the new version fails, we'll fall back on the old one.",
      B('put it off تنفصل: Let\'s put it off. أما fall back on it فلا تنفصل.', "put off can split: Let's put it off. fall back on it cannot.")),
    L(B('أغلق الموضوع', 'Close the topic'),
      B("حُلّت المشكلة؟ اكتب الحل في المكان نفسه:\n\n> **Solved!** The limit was in the config file. **Thanks, Sara!**\n\nمن يبحث بعد شهر سيجد السؤال **ومعه** الجواب.\n\nولم يرد أحد؟ انتظر، ثم تابع بلطف في الموضوع نفسه:\n\n> **Following up on this**: I still need the key by Thursday.\n\nولا تفتح السؤال نفسه في ثلاث قنوات.", "Is the problem solved? Write the answer in the same place:\n\n> **Solved!** The limit was in the config file. **Thanks, Sara!**\n\nA person who searches next month will find the question **with** its answer.\n\nNobody replied? Wait, and then follow up in the same thread:\n\n> **Following up on this**: I still need the key by Thursday.\n\nDo not post the same question in three channels."),
      'Solved! The key had expired. Thanks for your help, Omar.',
      B('Never mind, fixed it. بلا شرح أسوأ جواب لمن عنده المشكلة نفسها.', 'Never mind, fixed it. With no reason, this is the worst answer for a person with the same problem.'))
  ],
  practice: [
    P('أصلح هذه المحادثة في رسالة واحدة: "Hi" / "You there?" / "I have a problem" / "with the server"', 'Turn this chat into one message: "Hi" / "You there?" / "I have a problem" / "with the server"',
      "مثل: Hi Omar! The test server has given me a timeout since 10 a.m. I've tried two networks. Is it down for you too?", "Like: Hi Omar! The test server has given me a timeout since 10 a.m. I've tried two networks. Is it down for you too?"),
    P('اكتب طلب مساعدة من أربعة أسطر عن مشكلة حقيقية عندك.', 'Write a request for help in four lines about a real problem that you have.',
      "مثل: I'm trying to send an email from n8n. The node says the password is wrong. I've checked it twice, and it works on the website. Do I need an app password?", "Like: I'm trying to send an email from n8n. The node says the password is wrong. I've checked it twice, and it works on the website. Do I need an app password?"),
    P('اكتب تحديثك اليوم في أربعة أسطر: Done / In progress / Next / Blocked.', 'Write your status for today in four lines: Done / In progress / Next / Blocked.',
      "إذا لم يوقفك شيء فاكتب: Blocked: nothing. لا تترك السطر.", 'If nothing stops you, write Blocked: nothing. Do not leave the line out.'),
    P('أكمل: We ___ the test on Sunday. (نفّذنا) / Let\'s ___ the meeting until Monday. (نؤجل) / Don\'t ___! You are close. (تستسلم) / I\'ll ___ the code in the docs. (أبحث)', "Complete: We ___ the test on Sunday. (did it) / Let's ___ the meeting until Monday. (later) / Don't ___! You are close. (stop trying) / I'll ___ the code in the docs. (find)",
      'carried out / put off / give up / look up', 'carried out / put off / give up / look up'),
    P('الموعد غداً، ولن تنتهي قبل الخميس. اكتب رسالة لمديرك الآن.', 'The deadline is tomorrow, and you will finish on Thursday. Write to your manager now.',
      'مثل: The report will be ready on Thursday, not tomorrow. The data from May was missing, and I got it only today. I can send the first half tomorrow. Does that work?', 'Like: The report will be ready on Thursday, not tomorrow. The data from May was missing, and I got it only today. I can send the first half tomorrow. Does that work?'),
    P('ابحث عن سؤال قديم لك في شات أو منتدى بلا جواب نهائي. اكتب له سطر Solved.', 'Find an old question of yours in a chat or a forum with no final answer. Write the Solved line for it.',
      'سطر واحد: ماذا كان السبب، ومن ساعدك.', 'One line: what the reason was, and who helped you.')
  ],
  code: [
    { u: B('طلب مساعدة', 'A request for help'), p: "Hi ___! I'm trying to ___.\nWhat happened: ___\nI've tried ___.\nDo you know ___?" },
    { u: B('تحديث', 'A status'), p: "Done: I've ___.\nIn progress: I'm ___ing ___.\nNext: I'll ___.\nBlocked: ___" }
  ],
  words: [
    W('fall back', 'يلجأ إلى الخطة البديلة', 'to use another plan when the first one fails', 'We can fall back on the old server.'),
    W('carry out', 'ينفّذ', 'to do something that was planned', 'They carried out a security test.'),
    W('put off', 'يؤجّل', 'to do something later', "Don't put off the backup."),
    W('turn off', 'يطفئ', 'to stop a machine or an option', 'Turn off the old alerts.'),
    W('work out', 'ينجح؛ يجد الحل', 'to end well, or to find an answer', 'It all worked out in the end.'),
    W('give up', 'يتوقف عن المحاولة', 'to stop trying', 'I gave up and asked for help.'),
    W('look up', 'يبحث عن معلومة', 'to find a fact in a book or a site', 'I looked up the error code.'),
    W('follow up', 'يتابع', 'to write again about the same topic', "I'll follow up on Sunday.")
  ],
  drills: [
    FIX("Let's put off it until Monday.", ["Let's put it off until Monday.", 'Let us put it off until Monday.'], [B('put off ينفصل، والضمير في الوسط.', 'put off can split, and the pronoun goes in the middle.')]),
    FIX("I've try a smaller file, and it works.", ["I've tried a smaller file, and it works.", 'I have tried a smaller file, and it works.', "I've tried a smaller file, and it worked."], [B("بعد I've يأتي التصريف الثالث.", "After I've we use the third form.")]),
    WRITE("قل بالإنجليزية إنك لا تستطيع اختبار الدفع قبل أن يصلك المفتاح. ابدأ بـ I can't واستخدم test payments و until و get the key.", "Say what blocks you: the key must come before you test payments. Start with I can't, and use test payments, until and get the key.", ["I can't test payments until I get the key.", 'I cannot test payments until I get the key.'],
      [B('بعد until نستخدم المضارع: until I get.', 'After until we use the present: until I get.')]),
    SAY("I've tried another network, but I still get a timeout."),
    FREE("اكتب طلب مساعدة في 4 جمل أو أكثر: I'm trying to، وجملة عما حدث، و I've tried، وسؤال محدد في النهاية. لا تكتب Can I ask you a question.", "Write a request for help in 4 sentences or more: I'm trying to, a sentence about what happened, I've tried, and an exact question at the end. Do not write Can I ask you a question.",
      "Hi Sara! I'm trying to import a file with 5,000 rows. It stops at row 731 with an error. I've tried a smaller file, and it works. Do you know where the limit is set?",
      [SENT(4), RU("\\b(i'm|i am) trying to \\w+", "`I'm trying to`", "`I'm trying to`"), RU("\\b(i've|i have) (already |also )?tried\\b", "`I've tried`", "`I've tried`"), RU('\\b(do you know|is there|could you|do i need|where|how|which|can you)\\b[^.!?]*\\?$', 'سؤال محدد في آخر الرسالة', 'an exact question at the end'), RU('\\bcan i ask\\b', 'بلا `Can I ask you a question`', 'no `Can I ask you a question`', { not: 1 })],
      ["Hi Sara! Can I ask you a question? I'm trying to import a file. I've tried a small one. Do you know where the limit is?", "Hi Sara! I'm trying to import a file. It stops at row 731. I've tried a smaller file. Please help me."],
      [B('القالب الأول في قسم الكود هو الرسالة كلها.', 'The first pattern in the code section is the full message.')])
  ],
  read: [
    R('nohello.net', 'https://nohello.net/en/', 'صفحة قصيرة. اقرأها، ثم انظر إلى آخر محادثة بدأتها أنت.', 'A short page. Read it, and then look at the last chat that you started.'),
    R('Julia Evans — How to ask good questions', 'https://jvns.ca/blog/good-questions/', 'اقرأ أول ثلاثة أقسام. ما معنى State what you know؟', 'Read the first three parts. What does State what you know mean?'),
    R('Stack Overflow — How do I ask a good question?', 'https://stackoverflow.com/help/how-to-ask', 'اعمل scan للعناوين، وقارنها بأسطرك الأربعة.', 'Scan the headings, and compare them with your four lines.')
  ],
  challenge: B('اسأل سؤالاً حقيقياً واحداً هذا الأسبوع في منتدى أو قناة، بالأسطر الأربعة. وعندما تُحل المشكلة، اكتب الحل تحته.', 'Ask one real question this week in a forum or a channel, with the four lines. When the problem is solved, write the answer under it.'),
  quiz: [
    Q(B('أفضل أول رسالة لزميل:', 'The best first message to a colleague is:'), ['Hi Lina! Do you know who owns the billing page?', 'Hi Lina, are you there? I have something to ask.', 'Hi', 'Question!'], B('التحية والسؤال معاً، فتستطيع أن تجيب متى أرادت.', 'It has the greeting and the question, so she can answer at any time.')),
    Q(B('أيّ سطر يوفّر أكثر وقت على من يساعدك؟', 'Which line saves the most time for your helper?'), ["I've tried two browsers, and both fail.", 'It is really urgent, and my manager is waiting for it.', 'Please help!', 'I hate this tool.'], B('يعرف ما جربته أنت، فلا يقترحه عليك مرة أخرى.', 'They know what you did, so they will not suggest it again.')),
    Q(B("I can't start until I ___ access.", "I can't start until I ___ access."), ['get', 'will get', 'got to', 'getting'], B('بعد until نستخدم المضارع البسيط للمستقبل، لا will.', 'After until we use the present for the future, and not will.')),
    Q(B('لنؤجل الاجتماع إلى الأحد:', 'You want to have the meeting later, on Sunday:'), ["Let's put it off until Sunday.", "Let's give it up until Sunday.", "Let's turn it off until Sunday.", "Let's look it up until Sunday."], B('put off يؤجل. أما give up فمعناه يتوقف عن المحاولة.', 'put off means to do it later. give up means to stop trying.')),
    Q(B('أفضل تحديث:', 'The best status is:'), ['Two of five tests pass. The rest will be ready by noon.', 'Almost done, just a few small things here and there.', 'Working on it.', 'Soon!'], B('فيه أرقام وموعد، فلا يحتاج أحد إلى أن يسأل.', 'It has numbers and a time, so nobody needs to ask.')),
    Q(B('حللت مشكلتك التي سألت عنها في القناة. ماذا تكتب؟', 'You solved the problem that you asked about in the channel. What do you write?'), [B('السبب والحل في الـ thread نفسه', 'the reason and the fix, in the same thread'), B('لا شيء، فالمشكلة انتهت ولم تعد تهم أحداً', 'nothing, because it is over and nobody cares now'), B('Never mind فقط', 'only Never mind'), B('أحذف السؤال', 'I delete the question')], B('من يقابل المشكلة نفسها لاحقاً سيجد الحل بالبحث.', 'A person who has the same problem later can search and find the answer.')),
    T(B('أكمل بكلمة واحدة: If it fails, we can fall ___ on the old version.', 'Complete with one word: If it fails, we can fall ___ on the old version.'), ['back'], B('fall back on معناها نلجأ إلى الخطة البديلة.', 'fall back on means to use the other plan.')),
    T(B('أكمل بـ ing: Don\'t put off ___ (update) the docs.', "Complete with ing: Don't put off ___ (update) the docs."), ['updating'], B('بعد فعل من كلمتين يأتي الفعل بـ ing: updating.', 'After a two-word verb, the next verb takes ing: updating.')),
    O(B('رتّب طلب المساعدة:', 'Put the request for help in order:'), ["Hi Omar! I'm trying to send a test email.", 'The app says that the password is wrong.', "I've checked it on the website, and it works there.", 'Do I need a different password for the app?'], B('ماذا أحاول، ثم ما حدث، ثم ما جربت، ثم السؤال.', 'What I want, what happened, what I tried, and then the question.'))
  ]
};
