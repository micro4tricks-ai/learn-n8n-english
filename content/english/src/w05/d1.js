const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('شكل صفحة التوثيق', 'How a docs page is built'),
  goal: B('تعرف نوع الصفحة من عنوانها، وتجد ما تحتاج إليه قبل التثبيت، وتفرّق بين must و should و can.', 'Know the kind of page from its title, find what you need before you install, and tell must, should and can apart.'),
  learn: [
    L(B('أربعة أنواع من الصفحات', 'Four kinds of pages'),
      B('- **Tutorial**: درس من البداية إلى النهاية، تتعلم وأنت تنفّذ\n- **How-to guide**: حل مهمة واحدة: How to send an email\n- **Reference**: كل دالة وكل خيار، تبحث فيه ولا تقرؤه كله\n- **Explanation**: لماذا يعمل الشيء هكذا؟\n\nاسأل نفسك أولاً: أتعلّم؟ أحل مهمة؟ أبحث عن تفصيل؟ أريد أن أفهم؟', '- **Tutorial**: a lesson from start to end; you learn while you do it\n- **How-to guide**: the answer to one task: How to send an email\n- **Reference**: every function and option; you search it and do not read all of it\n- **Explanation**: why does it work like this?\n\nFirst ask yourself: am I learning, solving a task, looking for a detail, or trying to understand?'),
      'Your first app           → tutorial\nHow to upload a file     → how-to guide\nAPI reference            → reference\nHow the cache works      → explanation',
      B('لا تبدأ تعلّم أداة جديدة من الـ reference. ابدأ من Tutorial أو Quickstart.', 'Do not start a new tool with the reference. Start with the Tutorial or the Quickstart.')),
    L(B('كلمات صفحة التثبيت', 'Words on an install page'),
      B('- **Prerequisites** / **Before you begin**: ما يجب أن يكون عندك أولاً\n- **Requirements**: الجهاز أو الإصدار المطلوب\n- **Installation**: أوامر التثبيت\n- **Verify the installation**: تأكد أنه يعمل\n- **Troubleshooting**: حلول للمشاكل\n\nوالإصدارات: Python 3.10 **or later** = 3.10 أو أحدث.', '- **Prerequisites** / **Before you begin**: what you need to have first\n- **Requirements**: the machine or version that you need\n- **Installation**: the commands\n- **Verify the installation**: check that it works\n- **Troubleshooting**: answers to problems\n\nFor versions: Python 3.10 **or later** = 3.10 or a newer one.'),
      'Prerequisites\n- Python 3.10 or later\n- An account on the service\n\nTo verify the installation, run: python --version',
      B('كثيرون يقفزون إلى أوامر التثبيت. اقرأ Prerequisites أولاً، ففيها سبب أكثر الأخطاء.', 'Many people jump to the commands. Read the Prerequisites first: most errors start there.')),
    L(B('must و should و can و may', 'must, should, can and may'),
      B('هذه الكلمات الصغيرة تغيّر المعنى كله:\n- **must**: إجباري. You **must** set a password.\n- **must not**: ممنوع. You **must not** share the key.\n- **should**: نصيحة قوية. You **should** use a new folder.\n- **can** / **may**: ممكن ومسموح. You **can** change the port.\n\nوبعدها كلها الفعل الأصلي من دون to.', 'These small words change the whole meaning:\n- **must**: there is no choice. You **must** set a password.\n- **must not**: it is not allowed. You **must not** share the key.\n- **should**: strong advice. You **should** use a new folder.\n- **can** / **may**: possible and allowed. You **can** change the port.\n\nAfter all of them comes the base verb with no to.'),
      'You must sign in first.\nYou should make a backup.\nYou can skip this step.',
      B('"You must to install" خطأ. قل: You must install، أو You have to install.', '"You must to install" is wrong. Say: You must install, or You have to install.')),
    L(B('علامات الطريق', 'Signposts'),
      B('كلمات تخبرك ماذا سيأتي بعدها:\n- **Note:** معلومة مفيدة\n- **Tip:** طريقة أسهل\n- **Warning:** / **Caution:** خطر، فاقرأ قبل أن تنفّذ\n- **For example,** مثال\n- **However,** عكس ما سبق\n- **By default,** ما يحدث إذا لم تغيّر شيئاً', 'Words that tell you what comes next:\n- **Note:** useful information\n- **Tip:** an easier way\n- **Warning:** / **Caution:** danger, so read it before you do the step\n- **For example,** an example\n- **However,** the opposite of what came before\n- **By default,** what happens if you change nothing'),
      'By default, the app uses port 3000. However, you can change it.\nWarning: This command deletes all your data.',
      B('Warning تأتي أحياناً بعد الأمر لا قبله. مرّ بعينك على الخطوة كلها قبل أن تنسخ.', 'Sometimes the Warning comes after the command. Look over the whole step before you copy anything.')),
    L(B('الكلمة الجديدة: متى تتوقف؟', 'A new word: when do you stop?'),
      B('لا تترجم كل كلمة. اسأل ثلاثة أسئلة:\n1. هل الكلمة في **عنوان** أو في **Warning**؟ ابحث عنها.\n2. هل **تكررت** ثلاث مرات؟ ابحث عنها.\n3. غير ذلك؟ خمّن من الجملة وأكمل.\n\nوكثير من الكلمات يُفهم من أجزائه: **un**install، **re**start، **pre**requisite، read**able**.', 'Do not translate every word. Ask three questions:\n1. Is it in a **title** or a **Warning**? Look it up.\n2. Do you see it for the **third** time? Look it up.\n3. If not, guess from the sentence and go on.\n\nYou can often understand a word from its parts: **un**install, **re**start, **pre**requisite, read**able**.'),
      're + install = install again\nun + zip = open a zip file\npre + view = see before',
      B('الترجمة الآلية للصفحة كلها تترجم أحياناً أسماء الأوامر والأزرار. اقرأ الأصل، وترجم كلمة واحدة عند الحاجة.', 'When a tool translates the whole page, it sometimes translates commands and button names too. Read the original, and translate one word when you need it.'))
  ],
  practice: [
    P('ما نوع كل صفحة؟ "Getting started in 10 minutes" / "How to reset a password" / "All configuration options" / "Why we use queues"', 'What kind is each page? "Getting started in 10 minutes" / "How to reset a password" / "All configuration options" / "Why we use queues"',
      'tutorial / how-to guide / reference / explanation', 'tutorial / how-to guide / reference / explanation'),
    P('افتح توثيق أداة تستخدمها، وجد فيه صفحة واحدة من كل نوع. اكتب العناوين الأربعة.', 'Open the docs of a tool that you use, and find one page of each kind. Write the four titles.',
      'أربعة عناوين وبجانب كل واحد نوعه. إذا لم تجد نوعاً فاكتب: There is no explanation page.', 'Four titles with the kind next to each. If one kind is missing, write: There is no explanation page.'),
    P('must أم should أم can؟ (إجباري) You ___ enter an email. / (نصيحة) You ___ use a long password. / (ممكن) You ___ add a photo later.', 'must, should or can? (no choice) You ___ enter an email. / (advice) You ___ use a long password. / (possible) You ___ add a photo later.',
      'must / should / can', 'must / should / can'),
    P('افتح صفحة التثبيت لمكتبة Requests (في قسم القراءة)، واكتب: ما أمر التثبيت؟ وهل في الصفحة خطوات أخرى؟', 'Open the install page of the Requests library (see the reading section) and write: what is the install command, and are there other steps on the page?',
      'الأمر في الصفحة: `python -m pip install requests`. وبعده قسم Get the Source Code لمن يريد الكود نفسه.', 'The command on the page is `python -m pip install requests`. After it, Get the Source Code is for people who want the code itself.'),
    P('اكتب معنى كل كلمة من أجزائها: reinstall, unsupported, preview, rename, unlimited, reusable.', 'Write the meaning of each word from its parts: reinstall, unsupported, preview, rename, unlimited, reusable.',
      'install again / not supported / see before / give a new name / with no limit / you can use it again', 'install again / not supported / see before / give a new name / with no limit / you can use it again'),
    P('اكتب قسم Before you begin لمشروع عندك أو لوصفة طعام: 5 أسطر فيها must مرتين، و should مرة، و can مرة.', 'Write a "Before you begin" section for a project or a recipe: 5 lines with must twice, should once and can once.',
      'كل must شيء لا يعمل المشروع من دونه. إذا كان يعمل من دونه فهي should.', 'Every must is something that the project does not work without. If it works without it, use should.')
  ],
  code: [
    { u: B('قسم المتطلبات', 'A prerequisites section'), p: 'Before you begin, you must:\n- Install ___ (version ___ or later).\n- Create ___.\nYou should also ___.' },
    { u: B('ملاحظة وتحذير', 'A note and a warning'), p: 'Note: By default, ___.\nWarning: ___ deletes ___.' }
  ],
  words: [
    W('documentation', 'توثيق', 'pages that explain how to use something', 'Read the documentation first.'),
    W('prerequisite', 'متطلب قبل البدء', 'something you need to have before you start', 'Python is a prerequisite for this tool.'),
    W('install', 'يثبّت برنامجاً', 'to put a program on a computer', 'Install the package with pip.'),
    W('library', 'مكتبة كود جاهز', 'ready code that you can use in your program', 'Requests is a Python library.'),
    W('package', 'حزمة كود تُثبَّت', 'code that you can download and install', 'This package has two dependencies.'),
    W('dependency', 'حزمة يحتاج إليها مشروعك', 'a package that your project needs', 'Install the dependencies first.'),
    W('signpost', 'كلمة تدل على ما سيأتي', 'a word that tells you what comes next', 'However is a signpost.'),
    W('troubleshoot', 'يبحث عن المشكلة ويحلها', 'to look for a problem and solve it', 'This page helps you troubleshoot the installation.')
  ],
  drills: [
    FIX('You must to restart the server.', ['You must restart the server.', 'You have to restart the server.'], [B('ماذا يأتي بعد must مباشرة؟', 'What comes directly after must?')]),
    FIX('You should installing the latest version.', ['You should install the latest version.'], [B('بعد should الفعل الأصلي.', 'The base verb comes after should.')]),
    WRITE('اكتب المتطلب: يجب أن تثبّت بايثون 3.10 أو أحدث. ابدأ بـ You must install.', 'Write this prerequisite: Python 3.10 or a newer version is needed. Start with You must install.', ['You must install Python 3.10 or later.', 'You must install Python 3.10 or newer.', 'You must install Python version 3.10 or later.'],
      [B('«أو أحدث» في التوثيق كلمتان: or …', 'In docs, "or a newer one" is two words: or …')]),
    SAY('By default, the app uses port three thousand.', { accept: ['By default, the app uses port three thousand.', 'By default, the app uses port 3000.', 'By default, the app uses port 3,000.'] }),
    FREE('اكتب قسم Before you begin لأداة تعرفها في 3 جمل على الأقل: واحدة فيها must، وواحدة فيها should، وواحدة فيها can، مع or later في مكان مناسب.', 'Write a "Before you begin" section for a tool that you know, in 3 or more sentences: one with must, one with should and one with can. Use or later in the right place.',
      'You must install Node.js 20 or later.\nYou should create a new folder for the project.\nYou can use any code editor.',
      [SENT(3), RU('\\bmust (not )?(?!to\\b)\\w+', '`must` ثم الفعل الأصلي', '`must` and the base verb'), RU('\\bshould (not |also )?(?!to\\b)\\w+', '`should` ثم الفعل الأصلي', '`should` and the base verb'), RU('\\b(can|may) (?!to\\b)\\w+', '`can` ثم الفعل الأصلي', '`can` and the base verb'), RU('\\d[\\d.]* or (later|newer)\\b', 'رقم إصدار ثم `or later`', 'A version number and then `or later`'),
        RU('\\b(must|should|can|may) to\\b', 'لا `to` بعد must و should و can', 'No `to` after must, should or can', { not: 1 })],
      ['You must to install Node.js 20 or later. You should create a folder. You can use any editor.', 'You must install Node.js. You should create a folder. You can use any editor.', 'Install Node.js 20 or later. Create a folder. Use any editor.'],
      [B('القالب الأول في قسم الكود.', 'Use the first pattern in the code section.')])
  ],
  read: [
    R('Diátaxis', 'https://diataxis.fr/', 'اقرأ الصفحة الأولى فقط: أنواع التوثيق الأربعة.', 'Read only the first page: the four kinds of documentation.'),
    R('Requests — Installation', 'https://requests.readthedocs.io/en/latest/user/install/', 'صفحة تثبيت قصيرة. اقرأها كلها.', 'A short install page. Read all of it.'),
    R('Cambridge Grammar — Must', 'https://dictionary.cambridge.org/grammar/british-grammar/must', 'اقرأ أول قسمين، وقارن must بـ must not.', 'Read the first two sections and compare must with must not.')
  ],
  challenge: B('اختر أداة لم تستخدمها من قبل، واقرأ صفحة تثبيتها 5 دقائق من دون ترجمة. ثم اكتب في 3 جمل: ماذا تحتاج، وما الأمر، وكيف تتأكد.', 'Choose a tool that you do not know and read its install page for 5 minutes without translating. Then write 3 sentences: what you need, what the command is, and how you check it.'),
  quiz: [
    Q(B('تريد أن ترى كل خيارات دالة واحدة. أيّ نوع تفتح؟', 'You want to see all the options of one function. Which kind of page do you open?'), ['Reference', 'Tutorial', 'Explanation', 'Quickstart'], B('الـ reference مكان التفاصيل الكاملة، تبحث فيه عن شيء محدد.', 'The reference has all the details. You go there to look for one exact thing.')),
    Q(B('You should make a backup. ماذا يعني ذلك؟', 'You should make a backup. What does it mean?'), [B('نصيحة قوية، وليست شرطاً', 'it is strong advice, but you have a choice'), B('إجباري، ولن يعمل شيء من دونها', 'there is no choice; nothing works without it'), B('ممنوع أن تفعل ذلك', 'it is not allowed'), B('لا فائدة من ذلك', 'it is not useful')], B('should للنصيحة، و must للإجبار. لكن هذه النصيحة تستحق أن تتبعها.', 'should is for advice, and must is when there is no choice. This advice is worth following.')),
    Q(B('Requires Node.js 20 or later. أيّ إصدار لا يصلح؟', 'Requires Node.js 20 or later. Which version is wrong?'), ['18', '20', '22', '24'], B('or later تعني 20 أو أي إصدار بعده. والإصدار 18 قبله.', 'or later means 20 or any version after it. 18 comes before it.')),
    Q(B('By default, the file is private. ماذا يحدث إذا لم تغيّر شيئاً؟', 'By default, the file is private. What happens if you change nothing?'), [B('يبقى الملف خاصاً', 'the file is private'), B('يصير الملف عاماً', 'the file is public'), B('يُحذف الملف', 'the file is deleted'), B('يسألك البرنامج', 'the program asks you')], B('by default هو الوضع الأول قبل أن تختار أنت شيئاً آخر.', 'by default is how things are before you choose anything else.')),
    Q(B('ماذا تتوقع بعد كلمة However؟', 'What do you expect after the word However?'), [B('شيئاً عكس ما سبق', 'something opposite to what came before'), B('مثالاً على ما سبق', 'an example of what came before'), B('الخطوة التالية بالترتيب', 'the next step in the list'), B('نهاية الصفحة', 'the end of the page')], B('However تعني «لكن»، فالجملة بعدها تغيّر المعنى. لا تتوقف قبلها.', 'However works like but: the next sentence changes the meaning. Do not stop reading before it.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['You must not share the key.', 'You must not to share the key.', "You mustn't sharing the key.", 'You not must share the key.'], B('must not ثم الفعل الأصلي share، ومعناها ممنوع.', 'must not and then the base verb share. It means that it is not allowed.')),
    T(B('أكمل بكلمة واحدة: Python 3.12 or ___ is required. (أو أحدث)', 'Complete with one word: Python 3.12 or ___ is required. (this version or a newer one)'), ['later', 'newer', 'higher', 'above'], B('العبارة الشائعة في التوثيق: or later، وتجد أيضاً or newer.', 'The usual words in docs are or later. You also see or newer.')),
    T(B('أكمل بكلمة واحدة: You ___ sign in first. It does not work without it.', 'Complete with one word: You ___ sign in first. It does not work without it.'), ['must'], B('الشيء لا يعمل من دونه، فهو إجباري: must.', 'It does not work without it, so there is no choice: must.')),
    O(B('رتّب أقسام صفحة التثبيت كما تأتي عادة:', 'Put the parts of an install page in the usual order:'), ['Prerequisites', 'Installation', 'Verify the installation', 'Troubleshooting'], B('ما تحتاج إليه، ثم الأوامر، ثم التأكد، ثم حل المشاكل.', 'What you need, the commands, the check, and then help with problems.'))
  ]
};
