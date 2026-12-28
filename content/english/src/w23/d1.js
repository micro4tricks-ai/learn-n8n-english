const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('معرض الأعمال ودراسة الحالة', 'The portfolio and the case study'),
  goal: B('تختار ثلاثة مشاريع، وتكتب لكل واحد بطاقة قصيرة، ثم تكتب دراسة حالة كاملة لأفضلها.', 'Choose three projects, write a short card for each, and then write a full case study of the best one.'),
  learn: [
    L(B('اختر ثلاثة، لا عشرة', 'Choose three, and not ten'),
      B("**portfolio** معرض أعمالك: صفحة واحدة فيها أفضل ما بنيت.\n\n- ثلاثة مشاريع **مكتملة** أقوى من عشرة غير مكتملة.\n- **نوّع**: أتمتة، وصفحة ويب، وتحليل بيانات.\n- **الأفضل أولاً**. كثيرون يفتحون مشروعاً واحداً فقط.\n- كل مشروع **يعمل**: افتح كل رابط بنفسك اليوم.\n\nمشاريع التدريب مقبولة تماماً إن قلت ذلك:\n**This is a practice project with test data.**\n\nلا تضع مشروعاً لعميل قبل أن يوافق، ولا صورة فيها أسماء حقيقية.", "Your **portfolio** is one page with the best things that you have built.\n\n- Three **finished** projects are stronger than ten that are not finished.\n- **Make them different**: an automation, a web page, some data work.\n- **The best one first**. Many people open only one project.\n- Every project **works**: open each link yourself today.\n\nPractice projects are completely fine, if you say so:\n**This is a practice project with test data.**\n\nDo not show the project of a client before they say yes, and no picture with real names."),
      'This is a practice project with test data.',
      B('رابط لا يعمل أسوأ من مشروع غير موجود. افحص الروابط كل شهر.', 'A broken link is worse than no project. Check your links every month.')),
    L(B('بطاقة المشروع', 'The project card'),
      B("ستة أشياء في مساحة صغيرة:\n1. **عنوان فيه الفائدة**: Orders reach the store in a minute، لا My n8n project 2.\n2. **المشكلة** في جملة.\n3. **ما بنيته** في جملة.\n4. **النتيجة**، برقم إن كان عندك.\n5. **الأدوات**: n8n, Postgres, Telegram\n6. **رابط**: Live demo / Code\n\nمثال:\n**Orders reach the store in a minute**\nA small shop copied each order by hand. I built a workflow that sends it to the store at once. In tests with 100 orders, none was lost.", "Six things in a small space:\n1. **A title with the benefit**: Orders reach the store in a minute, and not My n8n project 2.\n2. **The problem**, in a sentence.\n3. **What you built**, in a sentence.\n4. **The result**, with a number if you have one.\n5. **The tools**: n8n, Postgres, Telegram\n6. **A link**: Live demo / Code\n\nAn example:\n**Orders reach the store in a minute**\nA small shop copied each order by hand. I built a workflow that sends it to the store at once. In tests with 100 orders, none was lost."),
      'I built a workflow that sends each order to the store at once.',
      B('✗ A nice project with many technologies. قل ما الذي تغيّر عند المستخدم.', '✗ A nice project with many technologies. Say what changed for the user.')),
    L(B('كل البنود بشكل واحد', 'Give all the points the same shape'),
      B("القائمة تُقرأ بسرعة إن بدأت كل بنودها بالشكل نفسه:\n\n✗\n- Sending emails\n- It saves orders\n- Report every day\n\n✓\n- **Sends** an email to the client\n- **Saves** each order in the database\n- **Creates** a report every day\n\nاختر شكلاً واحداً:\n- أفعال بـ s لما يفعله النظام: **Sends**, **Saves**\n- أفعال في الماضي لما فعلته أنت: **Built**, **Tested**\n\nلا تخلط الاثنين في قائمة واحدة.", "People read a list fast if every point starts in the same way:\n\n✗\n- Sending emails\n- It saves orders\n- Report every day\n\n✓\n- **Sends** an email to the client\n- **Saves** each order in the database\n- **Creates** a report every day\n\nChoose one shape:\n- verbs with s for what the system does: **Sends**, **Saves**\n- verbs in the past for what you did: **Built**, **Tested**\n\nDo not mix the two in one list."),
      'Sends an email, saves the order and creates a report.',
      B('اقرأ أول كلمة من كل بند وحدها. هل هي من النوع نفسه؟', 'Read only the first word of each point. Are they the same kind of word?')),
    L(B('دراسة الحالة', 'The case study'),
      B("**a case study** قصة مشروع واحد في صفحة:\n1. **The problem**: من كان يتعب، ومن ماذا؟\n2. **My role**: ماذا فعلت أنت؟\n3. **The approach**: كيف حللتها، ولماذا هكذا؟\n   **I chose** X **over** Y **because** …\n4. **The result**: ماذا تغيّر؟\n5. **What I learned**: ماذا كنت ستغيّر؟\n   **Next time, I would** …\n\n**choose A over B** = تفضّل A على B.\n\nالجزء الثالث هو ما يقرؤه المبرمجون: يريدون أن يروا كيف تفكر، لا الأدوات وحدها.", "A **case study** is the story of one project, on one page:\n1. **The problem**: who had a hard time, and with what?\n2. **My role**: what did you do?\n3. **The approach**: how did you solve it, and why like this?\n   **I chose** X **over** Y **because** …\n4. **The result**: what changed?\n5. **What I learned**: what would you change?\n   **Next time, I would** …\n\n**choose A over B** = you take A, and not B.\n\nDevelopers read the third part: they want to see how you think, and not only the tools."),
      'I chose a queue over a direct call because orders come in waves.',
      B('نسمي المشكلة باسم الناس لا باسم الأداة: The shop lost orders، لا There was no webhook.', 'Name the problem with people, and not with a tool: The shop lost orders, and not There was no webhook.')),
    L(B('الصدق في النتائج', 'Be honest about results'),
      B("ليس عندك أرقام من عميل؟ عندك طرق صادقة:\n- **In tests with** 100 orders, …\n- **On my machine**, the page loads in 0.8 seconds.\n- **It replaces** six manual steps **with** one.\n- **I use it myself** every day.\n\nوكلمات تحميك:\n- **about** 20 minutes / **up to** 50 orders\n- **so far**: حتى الآن. **So far**, it has handled 300 orders.\n\n✗ Trusted by thousands of companies.\n✗ 100% secure.\n\nفي المقابلة سيسألون عن كل رقم: How did you measure that?", "You have no numbers from a client? There are honest ways:\n- **In tests with** 100 orders, …\n- **On my machine**, the page loads in 0.8 seconds.\n- **It replaces** six manual steps **with** one.\n- **I use it myself** every day.\n\nAnd words that keep you safe:\n- **about** 20 minutes / **up to** 50 orders\n- **so far**: until now. **So far**, it has handled 300 orders.\n\n✗ Trusted by thousands of companies.\n✗ 100% secure.\n\nIn an interview they will ask about each number: How did you measure that?"),
      'So far, it has handled about 300 orders.',
      B('لا تكتب رأي عميل لم يقله. شهادة مخترعة تهدم كل ما في الصفحة.', 'Do not write words that a client did not say. One invented quote destroys the whole page.'))
  ],
  practice: [
    P('اكتب قائمة بكل ما بنيته، ثم اختر ثلاثة مختلفة ومكتملة.', 'List everything that you have built. Then choose three that are different and finished.',
      'لكل واحد رابط فتحته اليوم ويعمل.', 'Each one has a link that you opened today, and it works.'),
    P('حوّل العنوان إلى فائدة: My n8n project 2 / Python script / Website', 'Turn each title into a benefit: My n8n project 2 / Python script / Website',
      'مثل: Orders reach the store in a minute / Renames 500 files in ten seconds / Clients book a visit by themselves', 'Like: Orders reach the store in a minute / Renames 500 files in ten seconds / Clients book a visit by themselves'),
    P('وحّد القائمة: Sending emails / It saves orders / Report every day', 'Make the list one shape: Sending emails / It saves orders / Report every day',
      'Sends emails / Saves orders / Creates a report every day', 'Sends emails / Saves orders / Creates a report every day'),
    P('اكتب بطاقة كاملة لأفضل مشروع: ستة أجزاء.', 'Write the full card of your best project, with its six parts.',
      'عنوان، ومشكلة، وما بنيته، ونتيجة، وأدوات، ورابط.', 'A title, the problem, what you built, the result, the tools and a link.'),
    P('اكتب جملتين عن قرار: I chose … over … because … / Next time, I would …', 'Write two sentences about a choice: I chose … over … because … / Next time, I would …',
      'سبب حقيقي، لا It is popular.', 'A real reason, and not It is popular.'),
    P('اجعلها صادقة: Trusted by thousands. 100% bug free. (اختبرته بـ 40 طلباً، ويستعمله متجر واحد)', 'Make it honest: Trusted by thousands. 100% bug free. (you tested it with 40 orders, and one shop uses it)',
      'One shop uses it. In tests with 40 orders, none was lost.', 'One shop uses it. In tests with 40 orders, none was lost.')
  ],
  code: [
    { u: B('بطاقة مشروع', 'A project card'), p: '## ___ (the benefit)\n___ (who) had to ___ .\nI built ___ that ___ .\nResult: ___ .\nTools: ___ , ___\nLive demo: ___ | Code: ___' },
    { u: B('دراسة حالة', 'A case study'), p: '# ___\n**The problem**: ___\n**My role**: I ___\n**The approach**: I chose ___ over ___ because ___ .\n**The result**: ___\n**What I learned**: Next time, I would ___ .' }
  ],
  words: [
    W('portfolio', 'معرض أعمال', 'a page with your best work', 'My portfolio has three projects.'),
    W('broken link', 'رابط لا يعمل', 'a link that does not open', 'I found a broken link on the page.'),
    W('approach', 'طريقة في الحل', 'the way that you do something', 'I tried a simple approach first.'),
    W('test data', 'بيانات للتجربة', 'invented data that you use to test', 'The demo uses only test data.'),
    W('thumbnail', 'صورة مصغّرة', 'a small picture of a page or a video', 'Each project has a thumbnail.'),
    W('by hand', 'باليد', 'done by a person, not a machine', 'They copied each order by hand.'),
    W('showcase', 'يعرض أفضل ما عنده', 'to show the best of something', 'The page showcases my work.'),
    W('manual', 'يدوي', 'done by hand', 'It replaces six manual steps.')
  ],
  drills: [
    SAY('This is a practice project with test data.'),
    FIX('The tool sends emails, saves orders and creating reports.', ['The tool sends emails, saves orders and creates reports.', 'The tool sends emails, saves orders, and creates reports.'], [B('ثلاثة أفعال في قائمة: شكل واحد.', 'There are three verbs in a list: give them one shape.')]),
    FIX('So far, it handled 300 orders.', ['So far, it has handled 300 orders.', "So far, it's handled 300 orders."], [B('so far تعني من الماضي حتى الآن.', 'so far means from the past until now.')]),
    WRITE('اخترت Postgres وليس Sheets. اكتبها بـ I chose … over …، بلا سبب.', 'You had two options, and took Postgres, not Sheets. Write it with chose and over, and no reason.', ['I chose Postgres over Sheets.', 'I chose Postgres over Google Sheets.'],
      [B('ما اخترته أولاً، ثم over، ثم الآخر.', 'First the one that you took, then over, then the other.')]),
    FREE('اكتب بطاقة لمشروع بنيته في هذه الرحلة: من كان عنده مشكلة وما هي، وماذا بنيت، والنتيجة، والأدوات.', 'Write a card for a project from this journey: who had a problem and what it was, what you built, the result, and the tools.',
      'A small shop copied each order by hand. I built a workflow that sends it to the store at once. In tests with 100 orders, none was lost. Tools: n8n and Telegram.',
      [RU('\\b(had to|copied|lost|by hand|manual(ly)?|slow|problem|needed|took|could not|couldn\'t)\\b', 'المشكلة: had to أو by hand أو lost', 'the problem: had to, by hand or lost'), RU('\\bI (built|made|created|wrote|automated|designed|developed)\\b', 'ماذا بنيت: I built', 'what you built: I built'), RU('\\b(now|in tests|so far|result|saves?|fell|from|none|faster|instead)\\b', 'النتيجة', 'the result'), RU('\\b(tools?|with|using|uses)\\b', 'الأدوات: Tools أو using', 'the tools: Tools or using'), SENT(3), RU('\\b(100% secure|trusted by thousands|best in the world)\\b', 'بلا ادعاء كبير', 'no big claims', { not: 1 })],
      ['My project is very nice and it has many technologies.', 'I built an app. It is good.'],
      [B('ابدأ بشخص: A small shop … أو I had to …', 'Start with a person: A small shop … or I had to …')])
  ],
  read: [
    R('Nielsen Norman Group — 5 steps to a portfolio', 'https://www.nngroup.com/articles/ux-design-portfolios/', 'مكتوب للمصممين، وخطواته تنفع كل من يعرض عملاً. اقرأ العناوين وأول فقرة.', 'Written for designers, but its steps help anyone who shows their work. Read the headings and the first paragraph.'),
    R('GitHub Docs — Quickstart for GitHub Pages', 'https://docs.github.com/en/pages/quickstart', 'طريقة مجانية لنشر صفحة أعمالك. اقرأ الخطوات اليوم، وانشر حين تكون الصفحة جاهزة.', 'A free way to put your page online. Read the steps today, and publish when the page is ready.')
  ],
  challenge: B('اكتب دراسة حالة كاملة لأفضل مشاريعك: خمسة أجزاء، من 200 إلى 300 كلمة. أعطها لشخص لا يعرف المشروع، واسأله سؤالاً واحداً: ما الذي تغيّر بسبب هذا المشروع؟ إن لم يعرف، فأعد كتابة النتيجة.', 'Write a full case study of your best project: five parts, 200 to 300 words. Give it to a person who does not know the project, and ask one question: what changed because of this project? If they do not know, write the result again.'),
  quiz: [
    Q(B('أفضل عنوان لبطاقة مشروع:', 'The best title for a project card:'), ['Orders reach the store in a minute', 'My n8n project 2', 'Project', 'A nice workflow with many nodes'], B('يقول الفائدة، فيفهمه حتى من لا يعرف الأداة.', 'It gives the benefit, so people understand it without knowing the tool.')),
    Q(B('أيّ قائمة شكلها واحد؟', 'Which list has one shape?'), ['Sends emails / Saves orders / Creates reports', 'Sending emails / Saves orders / A report', 'Send emails / Saved orders / Creating reports', 'Emails / It saves orders / Creates'], B('كل بند يبدأ بفعل من الشكل نفسه، فيُقرأ بسرعة.', 'Each point starts with the same form of a verb.')),
    Q(B('I chose Postgres ___ Sheets because it is safer.', 'I chose Postgres ___ Sheets because it is safer.'), ['over', 'than', 'from', 'on'], B('choose A over B معناها أنك فضّلت الأول على الثاني.', 'choose A over B means that you took the first and not the second.')),
    Q(B('ليس عندك رقم من عميل. الصادق:', 'You have no number from a client. The honest line is:'), ['In tests with 40 orders, none was lost.', 'Trusted by thousands of companies.', '100% bug free.', 'The best tool in the market.'], B('يقول من أين جاء الرقم، ويمكنك أن تثبته لو سألوك.', 'It says where the number comes from, and you can prove it.')),
    Q(B('الجزء الذي يُظهر كيف تفكر في دراسة الحالة:', 'In a case study, the part that shows how you think is:'), ['the approach', 'the title', 'the thumbnail', 'the list of tools'], B('فيه القرارات وأسبابها: لماذا اخترت هذا وليس ذاك.', 'It has your choices and the reasons for them.')),
    Q(B('So far, it ___ 300 orders.', 'So far, it ___ 300 orders.'), ['has handled', 'handled', 'handles', 'is handle'], B('so far تربط الماضي بالآن، فنستعمل المضارع التام.', 'so far joins the past to now, so we use the present perfect.')),
    T(B('أكمل بكلمة واحدة: It replaces six manual steps ___ one.', 'Complete with one word: It replaces six manual steps ___ one.'), ['with', 'by'], B('التعبير replace A with B: القديم أولاً، ثم الجديد.', 'It is replace A with B: the old thing first, and then the new one.')),
    T(B('أكمل بكلمة واحدة: Next time, I ___ write the tests first. (تخيّل)', 'Complete with one word: Next time, I ___ write the tests first. (you imagine it)'), ['would', "'d", 'will'], B('Next time, I would: درس تعلمته من هذا المشروع.', 'Next time, I would gives a lesson from this project.')),
    O(B('رتّب دراسة الحالة:', 'Put the case study in order:'), ['The shop lost orders at night.', 'I chose a queue over a direct call.', 'In tests, no order was lost.', 'Next time, I would add alerts first.'], B('المشكلة، ثم الطريقة، ثم النتيجة، ثم ما تعلمته.', 'The problem, the approach, the result, and what you learned.'))
  ]
};
