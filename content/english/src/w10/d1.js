const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أول ثلاثة أسطر في README', 'The first three lines of a README'),
  goal: B('ترتب README بعناوينه المعروفة، وتكتب جملة وصف يفهم منها القارئ فوراً: هل هذا ما أبحث عنه؟', 'Put a README in the usual order, and write a one-line description that tells readers at once: is this what I need?'),
  learn: [
    L(B('الأقسام بالترتيب', 'The parts, in order'),
      B('**README** هو أول ملف يقرؤه الزائر:\n1. **الاسم + جملة وصف**\n2. **Features**: ماذا يفعل؟\n3. **Requirements**: ماذا أحتاج قبل البدء؟\n4. **Installation**: كيف أثبّته؟\n5. **Usage**: كيف أستخدمه؟ مع مثال\n6. **Configuration**: ما الذي أستطيع تغييره؟\n7. **Contributing**: كيف أساعد؟\n8. **License**: ما المسموح لي؟\n\nمشروع صغير يكفيه 1 و 4 و 5 و 8.', 'A **README** is the first file that a visitor reads:\n1. **The name + a one-line description**\n2. **Features**: what does it do?\n3. **Requirements**: what do I need before I start?\n4. **Installation**: how do I install it?\n5. **Usage**: how do I use it? With an example\n6. **Configuration**: what can I change?\n7. **Contributing**: how can I help?\n8. **License**: what am I allowed to do?\n\nFor a small project, 1, 4, 5 and 8 are enough.'),
      '# Invoice Reminder\nSends a WhatsApp message when an invoice is late.\n\n## Installation\n## Usage\n## License',
      B('الاسم readme من read me: اقرأني. ويُكتب بحروف كبيرة README.md كي يظهر أولاً في القائمة.', 'The name comes from read me. People write it in capitals, README.md, so that it is easy to see in the list of files.')),
    L(B('جملة الوصف', 'The one-line description'),
      B('**فعل + ماذا + لمن أو متى**:\n- **Sends** a message **when** an invoice is late.\n- **Converts** PDF tables **to** Excel files.\n- A small app **that helps** shops save their orders.\n\nالجملة لا تبدأ بـ This is a project that… لأن القارئ يعرف أنه مشروع.', '**verb + what + for whom or when**:\n- **Sends** a message **when** an invoice is late.\n- **Converts** PDF tables **to** Excel files.\n- A small app **that helps** shops save their orders.\n\nDo not start with This is a project that… The reader knows that it is a project.'),
      '✗ This is a project that I made to learn about APIs.\n✓ Shows the weather for any city in your terminal.',
      B('كلمات مثل amazing و powerful و easy لا تقول شيئاً. قل ماذا يفعل، ودع القارئ يحكم.', 'Words like amazing, powerful and easy say nothing. Say what it does, and let the reader decide.')),
    L(B('Features: قائمة بأفعال', 'Features: a list with verbs'),
      B('كل نقطة تبدأ بالشكل نفسه، وتقول فائدة للقارئ:\n- **Search** orders by name or number\n- **Export** invoices to PDF\n- **Work** offline and sync later\n\nمن ثلاث إلى سبع نقاط. إذا زادت فاجمع المتشابه.\n\nوإذا كان شيء لم يُبن بعد، فضعه تحت **Roadmap** (خطة القادم)، لا تحت Features.', 'Every point starts with the same form and gives the reader something useful:\n- **Search** orders by name or number\n- **Export** invoices to PDF\n- **Work** offline and sync later\n\nThree to seven points are enough. If you have more, put similar ones together.\n\nIf something is not built yet, it goes under **Roadmap** (the plan), and not under Features.'),
      '## Features\n- Search orders by name or number\n- Export invoices to PDF',
      B('لا تكتب ميزة لم تجربها. أول ما يفعله الزائر هو تجربة ما كتبته.', 'Do not list a feature that you have not tested. A visitor will try it first.')),
    L(B('Markdown بالكلام', 'Markdown in words'),
      B('- `# Title` عنوان (**heading**)، و `##` عنوان أصغر\n- `- item` نقطة في قائمة (**bullet point**)\n- `1. step` قائمة مرقمة (**numbered list**)\n- `**word**` خط عريض (**bold**)\n- `[text](link)` رابط (**link**)\n- كلمة بين علامتي backtick: **inline code**، لاسم ملف أو أمر داخل جملة\n- ثلاث علامات backtick قبل الكود وبعده: **code block**، لأمر كامل في سطر وحده', '- `# Title` is a **heading**, and `##` is a smaller one\n- `- item` is a **bullet point**\n- `1. step` makes a **numbered list**\n- `**word**` is **bold**\n- `[text](link)` is a **link**\n- a word between two backticks is **inline code**, for a file name or a command in a sentence\n- three backticks before and after the code make a **code block**, for a full command on its own line'),
      'Open `config.json` and change the port.',
      B('المسافة بعد # ضرورية: "#Title" لا تصبح عنواناً على GitHub.', 'The space after # is necessary: "#Title" does not become a heading on GitHub.')),
    L(B('حروف العناوين', 'Capital letters in headings'),
      B('أسلوبان، فاختر واحداً في الملف كله:\n- **Sentence case**: Getting started with the API (أول كلمة والأسماء فقط)\n- **Title Case**: Getting Started with the API (كل كلمة مهمة)\n\nدليلا Google و Microsoft يستخدمان الأول، وهو الأسهل. والعنوان بلا نقطة في آخره.', 'There are two styles. Choose one for the full file:\n- **Sentence case**: Getting started with the API (only the first word and names)\n- **Title Case**: Getting Started with the API (every important word)\n\nThe Google and Microsoft guides use the first one, and it is easier. A heading has no full stop at the end.'),
      '✓ Install the app\n✓ Connect to GitHub\n✗ Connect To Github.',
      B('أسماء المنتجات كما يكتبها أصحابها في الأسلوبين: GitHub, npm, PostgreSQL, macOS.', 'In both styles, write product names as their owners write them: GitHub, npm, PostgreSQL, macOS.'))
  ],
  practice: [
    P('اكتب جملة وصف لثلاثة أشياء تعرفها: تطبيق خرائط، وآلة حاسبة، ومشروع لك.', 'Write a one-line description for three things that you know: a map app, a calculator and a project of yours.',
      'مثل: Shows you the fastest way to any address. / Adds, subtracts and divides numbers in your browser. / Sends a message when a new order arrives.', 'Like: Shows you the fastest way to any address. / Adds, subtracts and divides numbers in your browser. / Sends a message when a new order arrives.'),
    P('أصلح: "This is an amazing project that is made by me for converting images."', 'Make this better: "This is an amazing project that is made by me for converting images."',
      'Converts images to smaller files. (أو أي جملة تبدأ بفعل وتقول من ماذا إلى ماذا)', 'Converts images to smaller files. (or any sentence that starts with a verb and says from what to what)'),
    P('رتّب: Usage / License / Features / الاسم والوصف / Installation', 'Put these in order: Usage / License / Features / the name and description / Installation',
      'الاسم والوصف / Features / Installation / Usage / License', 'the name and description / Features / Installation / Usage / License'),
    P('اكتب قائمة Features من 4 نقاط لتطبيق مهام. ابدأ كل نقطة بفعل.', 'Write a Features list with 4 points for a to-do app. Start every point with a verb.',
      'مثل: Add tasks with one click / Set a date for each task / Share a list with your team / Get a message before the deadline', 'Like: Add tasks with one click / Set a date for each task / Share a list with your team / Get a message before the deadline'),
    P('افتح README لثلاثة مشاريع مشهورة. ما أول جملة في كل واحد؟ وأيّها فهمته أسرع؟', 'Open the README of three well-known projects. What is the first sentence of each one? Which did you understand fastest?',
      'ثلاث جمل قصيرة، والأسرع فهماً تقول ماذا يفعل المشروع بفعل واضح.', 'Three short sentences. The fastest one says what the project does with a clear verb.'),
    P('قل جملة الوصف لمشروعك بصوتك في أقل من 10 ثوانٍ، كأن شخصاً سألك: What does it do?', 'Say the description of your project in less than 10 seconds, as if somebody asked: What does it do?',
      'جملة واحدة تبدأ بـ It ثم فعل فيه s، مثل: It sends a message when an invoice is late.', 'One sentence that starts with It and a verb with s, like: It sends a message when an invoice is late.')
  ],
  code: [
    { u: B('هيكل README', 'The skeleton of a README'), p: '# ___ (name)\n___s ___ when ___.\n\n## Features\n- ___\n- ___\n\n## Installation\n1. ___\n\n## Usage\n___\n\n## License\n___' }
  ],
  words: [
    W('heading', 'عنوان قسم', 'the title of a part of a text', 'Every heading starts with a capital letter.'),
    W('paragraph', 'فقرة', 'a group of sentences about one idea', 'Keep each paragraph short.'),
    W('bullet point', 'نقطة في قائمة', 'one item in a list with small marks', 'Use a bullet point for each feature.'),
    W('code block', 'كود في سطور وحده', 'code on its own lines', 'Put the full command in a code block.'),
    W('inline code', 'كود داخل جملة', 'a short piece of code in a sentence', 'Use inline code for file names.'),
    W('badge', 'صورة صغيرة تعرض حالة المشروع', 'a small picture that shows the state of a project', 'The badge shows that the tests pass.'),
    W('installation', 'التثبيت', 'the steps that put a program on a computer', 'The installation takes two minutes.'),
    W('configuration', 'الإعدادات', 'the settings of a program', 'The configuration is in one file.')
  ],
  drills: [
    FIX('This tool convert PDF files to Excel.', ['This tool converts PDF files to Excel.'], [B('This tool مفرد. ماذا يحتاج الفعل؟', 'This tool is one thing. What does the verb need?')]),
    FIX('A small app that help shops save their orders.', ['A small app that helps shops save their orders.'], [B('that هنا تعود على app، وهو مفرد.', 'Here that is about app, which is one thing.')]),
    WRITE('أكمل وصفاً لمشروع بجملة تبدأ بـ Sends: رسالة عندما تتأخر فاتورة. استخدم a message when an invoice is late.', 'Write a description that starts with Sends. The project tells people about late invoices. Use a message, when and an invoice is late.', ['Sends a message when an invoice is late.', 'Sends a message when an invoice is late'],
      [B('الفعل، ثم ماذا، ثم متى.', 'The verb, what, and then when.')]),
    SAY('Every heading starts with a clear word.'),
    FREE('اكتب أول README لمشروع: اسم بعد `# `، وجملة وصف تبدأ بفعل فيه s، ثم `## Features` وتحتها 3 نقاط تبدأ بـ `- `.', 'Write the start of a README: a name after `# `, a description that starts with a verb with s, and then `## Features` with 3 points that start with `- `.',
      '# Invoice Reminder\nSends a message when an invoice is late.\n\n## Features\n- Check invoices every morning\n- Send a message to the client\n- Show all late invoices on one page',
      [RU('^# \\S', 'الاسم بعد `# ` مع مسافة', 'the name after `# `, with a space'), RU('^# [^\\n]+\\n\\s*(It )?[A-Z][a-z]+s [^\\n]{8,}', 'جملة وصف تبدأ بفعل فيه s، مثل `Sends`', 'a description that starts with a verb with s, like `Sends`', { cs: 1 }), RU('\\n## Features', '`## Features`', '`## Features`', { cs: 1 }), RU('(\\n- [A-Za-z][^\\n]+){3,}', 'ثلاث نقاط أو أكثر تبدأ بـ `- `', 'three or more points that start with `- `'), RU('\\b(amazing|powerful|awesome)\\b', 'بلا كلمات مدح مثل amazing', 'no words like amazing or powerful', { not: 1 })],
      ['# Invoice Reminder\nThis is a project for invoices.\n\n## Features\n- Check invoices\n- Send a message', '#Invoice Reminder\nSends a message when an invoice is late.\n\n## Features\n- Check invoices\n- Send a message\n- Show late invoices', '# Invoice Reminder\nSends an amazing message when an invoice is late.\n\n## Features\n- Check invoices\n- Send a message\n- Show late invoices'],
      [B('انسخ القالب من قسم الكود واملأ أول ثلاثة أجزاء.', 'Copy the pattern from the code section and fill in the first three parts.')])
  ],
  read: [
    R('GitHub Docs — About READMEs', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes', 'اقرأ القائمة في أولها: ما الأسئلة التي يجيب عنها README؟', 'Read the list at the top: which questions does a README answer?'),
    R('Make a README', 'https://www.makeareadme.com/', 'انظر إلى المثال، ثم اقرأ قسم Name وقسم Description فقط.', 'Look at the example, and then read only the Name and Description parts.'),
    R('GitHub Docs — Basic formatting', 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax', 'مرجع لعلامات Markdown. جرّب ثلاثاً منها.', 'A reference for the Markdown marks. Try three of them.')
  ],
  challenge: B('اعرض أول ثلاثة أسطر من README على شخص لا يعمل في البرمجة، ثم أخفها واسأله: ماذا يفعل هذا المشروع؟', 'Show the first three lines of a README to somebody who does not work with code. Then hide them and ask: what does this project do?'),
  quiz: [
    Q(B('أفضل جملة وصف:', 'The best description is:'), ['Renames your photos by date.', 'This is a project about photos.', 'The most powerful photo tool in the world!', 'I made this when I was learning Python.'], B('تبدأ بفعل، وتقول بالضبط ماذا يحدث للصور.', 'It starts with a verb and says exactly what happens to the photos.')),
    Q(B('زائر يريد أن يعرف ما يحتاجه قبل البدء. أيّ قسم؟', 'A visitor wants to know what they need before they start. Which part?'), ['Requirements', 'License', 'Features', 'Contributing'], B('Requirements لما يجب أن يكون عندك، مثل Node أو حساب.', 'Requirements lists what you must have, like Node or an account.')),
    Q(B('كيف تكتب عنواناً صحيحاً في Markdown؟', 'How do you write a correct heading in Markdown?'), ['## Usage', '##Usage', '**Usage##', '- Usage #'], B('علامات # ثم مسافة ثم النص، وإلا ظهر كنص عادي.', 'The # marks, a space, and then the text. With no space it is normal text.')),
    Q(B('اسم ملف داخل جملة. ماذا تستخدم؟', 'A file name in a sentence. What do you use?'), ['inline code', 'a code block', 'a heading', 'a numbered list'], B('inline code للكلمة داخل الجملة، و code block لأمر كامل وحده.', 'inline code is for a word in a sentence. A code block is for a full command on its own line.')),
    Q(B('ميزة تنوي بناءها الشهر القادم. أين تكتبها؟', 'You plan to build a feature next month. Where does it go?'), [B('تحت Roadmap', 'under Roadmap'), B('تحت Features مع باقي الميزات', 'under Features, with the others'), B('في جملة الوصف', 'in the description'), B('في اسم المشروع', 'in the name of the project')], B('Features لما يعمل الآن. الزائر سيجربها فوراً.', 'Features is for what works now. A visitor will try it at once.')),
    Q(B('أيّ عنوان بأسلوب sentence case؟', 'Which heading is in sentence case?'), ['Connect to your GitHub account', 'Connect To Your GitHub Account', 'connect to your github account', 'CONNECT TO YOUR GITHUB ACCOUNT'], B('الحرف الكبير لأول كلمة وللأسماء فقط، مثل GitHub.', 'Capitals are only for the first word and for names, like GitHub.')),
    T(B('اكتب بالإنجليزية اسم القسم الذي فيه خطوات التثبيت (كلمة واحدة).', 'Which part of a README has the steps that put the program on your computer? (one word)'), ['Installation'], B('Installation اسم من الفعل install أي يثبّت.', 'Installation is the noun of the verb install.')),
    T(B('أكمل بالشكل الصحيح: An app that ___ (send) your invoices.', 'Complete with the right form: An app that ___ (send) your invoices.'), ['sends'], B('that تعود على app، وهو مفرد، فالفعل sends.', 'Here that is about an app, which is one thing, so the verb is sends.')),
    O(B('رتّب أقسام README:', 'Put the parts of a README in order:'), ['Name and description', 'Features', 'Installation', 'Usage', 'License'], B('ما هو، ثم ماذا يفعل، ثم كيف أثبته، ثم أستخدمه، ثم ما المسموح.', 'What it is, what it does, how to install it, how to use it, and what is allowed.'))
  ]
};
