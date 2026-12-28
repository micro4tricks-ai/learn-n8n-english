const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أدلة الإعداد: اتبع الخطوات إلى النهاية', 'Setup guides: follow the steps to the end'),
  goal: B('تنفّذ دليل إعداد بالإنجليزية خطوة خطوة، وتعرف أين أنت في المجلدات، وتكتب دليلاً يستطيع غيرك أن يتبعه.', 'Follow a setup guide in English step by step, know where you are in the folders, and write a guide that another person can follow.'),
  learn: [
    L(B('أفعال الأدلة', 'Verbs in guides'),
      B('كل خطوة أمر يبدأ بفعل، من دون You:\n- **Open** a terminal.\n- **Navigate to** / **Go to** the project folder.\n- **Create** a file called `.env`.\n- **Copy** `.env.example` **to** `.env`.\n- **Paste** your key.\n- **Run** the command below.\n- **Restart** the app.\n\nوالنفي: **Do not close** the window.', 'Every step is an instruction that starts with a verb, with no You:\n- **Open** a terminal.\n- **Navigate to** / **Go to** the project folder.\n- **Create** a file called `.env`.\n- **Copy** `.env.example` **to** `.env`.\n- **Paste** your key.\n- **Run** the command below.\n- **Restart** the app.\n\nThe negative: **Do not close** the window.'),
      '1. Open a terminal.\n2. Go to the project folder: cd my-app\n3. Copy .env.example to .env.\n4. Run: npm install',
      B('the command below يعني الأمر المكتوب تحت هذا السطر، و above يعني المكتوب فوقه.', 'the command below is the one under this line, and above is the one over it.')),
    L(B('أين الملف؟', 'Where is the file?'),
      B('- **in** the folder، **in** the file، **in** line 5 (أو **on** line 5)\n- **inside** `src`، و **outside** the function\n- **on** the desktop، **on** the server، **on** the page\n- **at** the top / **at** the bottom of the page\n- **next to** `package.json`: بجانبه\n- **under** Settings: داخل قائمة Settings\n- the **root folder**: المجلد الأول للمشروع', '- **in** the folder, **in** the file, **on** line 5\n- **inside** `src`, **outside** the function\n- **on** the desktop, **on** the server, **on** the page\n- **at** the top / **at** the bottom of the page\n- **next to** `package.json`\n- **under** Settings: in the Settings menu\n- the **root folder**: the first folder of the project'),
      'Put the .env file in the root folder, next to package.json.\nThe button is at the bottom of the page.',
      B('in the desktop خطأ: نقول on the desktop. و on the folder خطأ: نقول in the folder.', '"in the desktop" is wrong: say on the desktop. "on the folder" is wrong: say in the folder.')),
    L(B('مجلد العمل والمسارات', 'The working directory and paths'),
      B('- **directory** = folder\n- **working directory**: المجلد الذي أنت فيه الآن في الـ terminal\n- **path**: عنوان الملف: `C:\\projects\\app\\index.js`\n- `.` هذا المجلد، و `..` المجلد الذي فوقه (the parent folder)\n\nلمعرفة أين أنت: `pwd`، ولرؤية الملفات: `ls` (أو `dir`).', '- **directory** = folder\n- **working directory**: the folder where you are now in the terminal\n- **path**: the address of a file: `C:\\projects\\app\\index.js`\n- `.` is this folder, and `..` is the folder above it (the parent folder)\n\nTo see where you are: `pwd`. To see the files: `ls` (or `dir`).'),
      'No such file or directory\n= the name or the path is wrong, or you are in the wrong folder',
      B('نصف أخطاء الإعداد سببها أنك في مجلد آخر. اكتب pwd قبل أن تبحث عن سبب أصعب.', 'Very often the only problem is that you are in the wrong folder. Type pwd before you look for a harder reason.')),
    L(B('متغيرات البيئة و placeholders', 'Environment variables and placeholders'),
      B('- **environment variable**: قيمة خارج الكود يقرؤها البرنامج: `API_KEY`\n- **placeholder**: كلمة مؤقتة تبدلها أنت: `YOUR_KEY`، و `<name>`، و `example.com`\n\nنقول: **Set** the `API_KEY` environment variable **to** your key. / **Replace** `YOUR_KEY` **with** your key.', '- **environment variable**: a value outside the code that the program reads: `API_KEY`\n- **placeholder**: a word that you have to change: `YOUR_KEY`, `<name>`, `example.com`\n\nWe say: **Set** the `API_KEY` environment variable **to** your key. / **Replace** `YOUR_KEY` **with** your key.'),
      'API_KEY=YOUR_KEY     ← in the guide\nAPI_KEY=abc123       ← in your file (with your real key)',
      B('replace A with B: احذف A وضع B. الترتيب مهم: "Replace your key with YOUR_KEY" يعني العكس.', 'replace A with B: A goes out and B comes in. The order matters: "Replace your key with YOUR_KEY" means the opposite.')),
    L(B('كيف تكتب خطوة لا يسأل أحد عنها؟', 'How do you write a step with no questions?'),
      B('1. **فعل واحد** في كل خطوة.\n2. **المكان قبل العمل**: In the terminal, run … / On the Settings page, click …\n3. اكتب **ماذا سيرى** القارئ: You should see "Server is running".\n4. إذا كان هناك خطر فاكتب Warning **قبل** الخطوة.\n\nYou should see … معناها: هذا هو المتوقع إذا كان كل شيء سليماً.', '1. **One action** in each step.\n2. **The place before the action**: In the terminal, run … / On the Settings page, click …\n3. Say **what the reader will see**: You should see "Server is running".\n4. If there is a danger, write the Warning **before** the step.\n\nYou should see … means: this is what you expect when everything is OK.'),
      'In the terminal, run: npm start\nYou should see "Server is running on port 3000".',
      B('"Just run it" و "simply install it" لا تساعد أحداً، وتُشعر المبتدئ أن المشكلة فيه.', '"Just run it" and "simply install it" do not help anybody, and they make a beginner feel bad.'))
  ],
  practice: [
    P('اكتب 6 خطوات لفتح مشروعك وتشغيله على جهاز جديد. كل خطوة تبدأ بفعل.', 'Write 6 steps to open and run your project on a new computer. Start each step with a verb.',
      'مثل: Open a terminal. / Go to the project folder. / Install the dependencies. لا You ولا Please في أول الخطوة.', 'Like: Open a terminal. / Go to the project folder. / Install the dependencies. No You and no Please at the start of a step.'),
    P('in أم on أم at؟ ___ the desktop / ___ the root folder / ___ the top of the file / ___ the server / ___ the settings page', 'in, on or at? ___ the desktop / ___ the root folder / ___ the top of the file / ___ the server / ___ the settings page',
      'on / in / at / on / on', 'on / in / at / on / on'),
    P('افتح terminal ونفّذ `pwd` ثم `ls`. اكتب 3 جمل: أين أنت، وكم ملفاً ترى، وما المجلد الذي فوقك.', 'Open a terminal and run `pwd` and then `ls`. Write 3 sentences: where you are, how many files you see, and the name of the parent folder.',
      'مثل: My working directory is /home/sara/app. There are six files in it. The parent folder is sara.', 'Like: My working directory is /home/sara/app. There are six files in it. The parent folder is sara.'),
    P('حوّل إلى خطوات واضحة: "You just need to put the key in the file and then it should work after you start it again."', 'Turn this into clear steps: "You just need to put the key in the file and then it should work after you start it again."',
      '1. Open the .env file in the root folder. 2. Replace YOUR_KEY with your key. 3. Save the file. 4. Restart the app. You should see "Connected".', '1. Open the .env file in the root folder. 2. Replace YOUR_KEY with your key. 3. Save the file. 4. Restart the app. You should see "Connected".'),
    P('اكتب 3 أسباب ممكنة لرسالة `No such file or directory`، و3 لرسالة `Permission denied`.', 'Write 3 possible reasons for `No such file or directory`, and 3 for `Permission denied`.',
      'الأولى: The name has a typo. / I am in the wrong folder. / The file does not exist. الثانية: I am not the owner. / The file is read-only. / Another program is using it.', 'First: The name has a typo. / I am in the wrong folder. / The file does not exist. Second: I am not the owner. / The file is read-only. / Another program is using it.'),
    P('اختر أداة صغيرة، واتبع دليل إعدادها، وتوقف قبل التنزيل إذا لم تكن بحاجة إليها. اكتب كل جملة أوقفتك، ومعناها بكلماتك.', 'Choose a small tool and read its setup guide. Stop before the download if you do not need the tool. Write every sentence that stopped you, and its meaning in your own words.',
      'قائمة قصيرة: الجملة الأصلية، وبجانبها معناها. إذا لم توقفك أي جملة فاختر دليلاً أصعب.', 'A short list: the original sentence and its meaning next to it. If nothing stopped you, choose a harder guide.')
  ],
  code: [
    { u: B('خطوات إعداد', 'Setup steps'), p: '1. Open ___.\n2. Go to ___.\n3. Create a file called ___.\n4. Replace ___ with ___.\n5. Run ___.\nYou should see "___".' },
    { u: B('أبلغ أن خطوة لم تنجح', 'Say that a step did not work'), p: 'I am on step ___ of the setup guide.\nI ran ___, but I got: ___\nMy working directory is ___.' }
  ],
  words: [
    W('directory', 'مجلد', 'another word for folder', 'Create a new directory.'),
    W('working directory', 'المجلد الذي تعمل فيه الآن', 'the folder where you are now in the terminal', 'Check your working directory first.'),
    W('root folder', 'المجلد الأول للمشروع', 'the first folder, with everything in it', 'The file is in the root folder.'),
    W('environment variable', 'متغيّر بيئة', 'a value outside the code that a program can read', 'Set the environment variable before you start.'),
    W('placeholder', 'كلمة مؤقتة تبدلها', 'a word that you have to change to your own value', 'YOUR_KEY is a placeholder.'),
    W('navigate to', 'اذهب إلى', 'to go to a folder or a page', 'Navigate to the project folder.'),
    W('paste', 'يلصق', 'to put copied text in a new place', 'Paste the key into the file.'),
    W('extension', 'آخر اسم الملف مثل .txt', 'the last part of a file name, like .txt', 'The file has a .js extension.')
  ],
  drills: [
    FIX('Put the file on the root folder.', ['Put the file in the root folder.'], [B('الملف داخل المجلد أم فوقه؟', 'Is the file inside the folder or on top of it?')]),
    FIX('Replace YOUR_KEY to your API key.', ['Replace YOUR_KEY with your API key.'], [B('set … to، لكن replace …؟', 'We say set … to. What do we say with replace?')]),
    WRITE('اكتب خطوة: انسخ `.env.example` إلى `.env`. ابدأ بـ Copy.', 'Write this step: make a copy of `.env.example` with the name `.env`. Start with Copy.', ['Copy .env.example to .env.', 'Copy .env.example to .env', 'Copy the .env.example file to .env.', 'Copy the file .env.example to .env.'],
      [B('الأصل أولاً، ثم to، ثم الاسم الجديد.', 'The original first, then to, then the new name.')]),
    SAY('Navigate to the project folder and run the command below.'),
    FREE('اكتب دليلاً من 4 خطوات على الأقل لتشغيل تطبيق، كل خطوة في سطر يبدأ بفعل. فيه: الذهاب إلى المجلد (Go to أو Navigate to)، و Replace … with، و Run، وفي آخره You should see.', 'Write a guide of 4 or more steps to start an app. Each step is on its own line and starts with a verb. Use: Go to or Navigate to, Replace … with, Run, and at the end You should see.',
      'Go to the project folder.\nCopy .env.example to .env.\nReplace YOUR_KEY with your API key.\nRun npm start.\nYou should see "Server is running".',
      [RU('(^|\\n)(\\d[.)] *)?(go|navigate) to (the|your) [^\\n]*(folder|directory)', 'سطر يبدأ بـ `Go to` أو `Navigate to` مع المجلد', 'A line starts with `Go to` or `Navigate to` and has the folder'), RU('\\breplace [^\\n]+ with [^\\n]+', 'فيها `Replace … with …`', 'It has `Replace … with …`'), RU('(^|\\n)(\\d[.)] *)?(in the terminal, )?run\\b', 'سطر فيه أمر `Run`', 'A line with the instruction `Run`'), RU('\\byou should see\\b', 'فيها `You should see`', 'It has `You should see`'), RU('(\\n[^\\n]*){3,}', '4 أسطر أو أكثر', 'It has 4 lines or more'), RU('\\b(just|simply|please)\\b', 'من دون `just` و `simply` و `please`', 'It has no `just`, `simply` or `please`', { not: 1 })],
      ['Go to the project folder.\nReplace YOUR_KEY to your API key.\nRun npm start.\nYou should see "Server is running".', 'Go to the project folder, replace YOUR_KEY with your key, run npm start. You should see "Server is running".', 'Go to the project folder.\nReplace YOUR_KEY with your key.\nJust run npm start.\nYou should see "Server is running".'],
      [B('القالب الأول في قسم الكود. سطر لكل خطوة.', 'Use the first pattern in the code section, with one line for each step.')])
  ],
  read: [
    R('GitHub Docs — Set up Git', 'https://docs.github.com/en/get-started/git-basics/set-up-git', 'اقرأ خطوات الإعداد، وضع خطاً تحت أول فعل في كل خطوة.', 'Read the setup steps and underline the first verb of each.'),
    R('npm Docs — Downloading and installing Node.js and npm', 'https://docs.npmjs.com/downloading-and-installing-node-js-and-npm', 'جد التحذيرات والنصائح، واكتب: هل هي must أم should؟', 'Find the warnings and the advice, and write: is it must or should?'),
    R('Cambridge Grammar — Imperative clauses', 'https://dictionary.cambridge.org/grammar/british-grammar/imperative-clauses-be-quiet', 'اقرأ أول قسمين: الأمر، ثم نفي الأمر.', 'Read the first two sections: the instruction and its negative.')
  ],
  challenge: B('اكتب دليل إعداد لمشروع أو جهاز في بيتك، وأعطه لشخص لم يجربه من قبل. لا تتكلم وهو ينفّذ. أصلح كل خطوة توقف عندها.', 'Write a setup guide for a project or a device at home, and give it to a person who does not know it. Do not speak while they follow it. Fix every step where they stopped.'),
  quiz: [
    Q(B('أيّ خطوة مكتوبة كما في الأدلة الجيدة؟', 'Which step is written as in a good guide?'), ['Create a folder called data.', 'You can maybe create a data folder.', 'The folder data is creating.', 'Creating the folder data now.'], B('أمر مباشر يبدأ بفعل، وفيه الاسم الذي يجب أن يكتبه القارئ.', 'It is a direct instruction that starts with a verb, and it gives the exact name.')),
    Q(B('Replace PORT with 8080. ماذا يبقى في الملف؟', 'Replace PORT with 8080. What is in the file at the end?'), ['8080', 'PORT', 'PORT8080', '8080PORT'], B('replace A with B: تخرج A وتدخل B، فيبقى 8080.', 'replace A with B: A goes out and B comes in, so 8080 is left.')),
    Q(B('اختر العبارة الصحيحة:', 'Choose the correct phrase:'), ['on the desktop', 'in the desktop', 'at the desktop', 'inside of desktop'], B('سطح المكتب والصفحة والخادم مع on، والمجلد والملف مع in.', 'We say on for the desktop, a page and a server, and in for a folder and a file.')),
    Q(B('ظهرت الرسالة No such file or directory. ما أول شيء تتأكد منه؟', 'You see No such file or directory. What do you check first?'), [B('المجلد الذي أنا فيه واسم الملف', 'my working directory and the file name'), B('سرعة الاتصال بالإنترنت عندي', 'the speed of my internet connection'), B('كلمة مرور الجهاز', 'the password of the computer'), B('عمر الجهاز', 'the age of the computer')], B('الرسالة تقول إن هذا الاسم غير موجود في هذا المكان، فراجع الاثنين.', 'The message says that this name is not in this place, so check both.')),
    Q(B('You should see "Connected". ماذا يعني إذا لم ترها؟', 'You should see "Connected". What does it mean if you do not see it?'), [B('في خطوة سابقة مشكلة', 'something is wrong in an earlier step'), B('كل شيء سليم فأكمل', 'everything is OK, so go on'), B('الدليل للنصيحة فقط', 'the guide is only advice'), B('يجب أن أكتبها بيدي', 'I have to type it myself')], B('هذه الجملة تصف المتوقع. إذا لم تره فارجع خطوة وتأكد منها.', 'The sentence describes what you expect. If you do not see it, go back one step and check.')),
    Q(B('أيّ كلمة هنا placeholder؟ `curl https://api.shop.com/users/USER_ID`', 'Which part is a placeholder? `curl https://api.shop.com/users/USER_ID`'), ['USER_ID', 'curl', 'https', 'users'], B('الكلمة المكتوبة بحروف كبيرة تبدلها بقيمتك، والباقي تكتبه كما هو.', 'You change the word in capitals to your own value, and type the rest as it is.')),
    T(B('أكمل بكلمة واحدة: Set the PORT variable ___ 8080.', 'Complete with one word: Set the PORT variable ___ 8080.'), ['to'], B('مع set نستخدم to، ومع replace نستخدم with.', 'We use to with set, and with with replace.')),
    T(B('أكمل بكلمة واحدة: The menu is ___ the top of the page.', 'Complete with one word: The menu is ___ the top of the page.'), ['at'], B('العبارتان at the top و at the bottom تأتيان مع at.', 'at the top and at the bottom are fixed phrases with at.')),
    O(B('رتّب خطوات الإعداد:', 'Put the setup steps in order:'), ['Open a terminal.', 'Go to the project folder.', 'Install the dependencies.', 'Start the app.', 'You should see "Server is running".'], B('تفتح الأداة، ثم تذهب إلى المكان، ثم تثبّت، ثم تشغّل، ثم تتأكد.', 'Open the tool, go to the place, install, start and then check.'))
  ]
};
