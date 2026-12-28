const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('التثبيت والاستخدام: خطوات تعمل من أول مرة', 'Installation and usage: steps that work the first time'),
  goal: B('تكتب خطوات تثبيت ومثال استخدام ينفذهما شخص لا يعرف المشروع، من دون أن يسألك.', 'Write installation steps and a usage example that a stranger can follow without asking you.'),
  learn: [
    L(B('المتطلبات قبل الخطوات', 'What you need comes before the steps'),
      B('اكتب ما يجب أن يكون عند القارئ **قبل** أن يبدأ، مع رقم الإصدار:\n- Node.js 22 **or later**\n- A **free** GitHub account\n- **About** 200 MB of free space\n\nوكيف يتأكد: To check your version, run `node --version`.\n\nor later تعني هذا الإصدار أو أحدث.', 'Say what the reader must have **before** they start, with the version number:\n- Node.js 22 **or later**\n- A **free** GitHub account\n- **About** 200 MB of free space\n\nAnd how to check: To check your version, run `node --version`.\n\nor later means this version or a newer one.'),
      'You need Node.js 22 or later.\nTo check your version, run node --version.',
      B('لا تكتب "the latest version" وحدها. الأحدث اليوم ليس الأحدث بعد سنة.', 'Do not write only "the latest version". The latest today is not the latest in a year.')),
    L(B('خطوة واحدة في كل رقم', 'One action in each step'),
      B('- كل خطوة تبدأ **بفعل أمر**.\n- **المكان أولاً ثم الفعل**: In the project folder, run `npm install`.\n- **الهدف أولاً** إذا كانت الخطوة اختيارية: To change the port, edit `.env`.\n- بعد الخطوة المهمة قل **ماذا يرى**: You should see "Server is running".', '- Every step starts with a **command verb**.\n- **First the place, then the action**: In the project folder, run `npm install`.\n- **First the goal** when the step is optional: To change the port, edit `.env`.\n- After an important step, say **what they see**: You should see "Server is running".'),
      '1. Clone the repository.\n2. In the project folder, run npm install.\n3. Run npm start. You should see "Server is running".',
      B('"Install everything and then start it" خطوتان على الأقل. إذا وجدت and then فاقسم الخطوة.', '"Install everything and then start it" is two steps or more. When you find and then, make two steps.')),
    L(B('المثال قبل الشرح', 'The example comes before the explanation'),
      B('في قسم Usage:\n1. جملة: **ماذا ستفعل** This command converts one file.\n2. **الأمر** في code block\n3. **الناتج** The result is `report.xlsx`.\n4. الخيارات بعد ذلك، إن وُجدت\n\nابدأ بأبسط مثال يعمل، ثم مثال من الحياة.', 'In the Usage part:\n1. one sentence: **what it does** This command converts one file.\n2. **the command** in a code block\n3. **the result** The result is `report.xlsx`.\n4. then the options, if there are any\n\nStart with the smallest example that works, and then show a real one.'),
      'Convert one file:\n  convert report.pdf\nThe result is report.xlsx in the same folder.',
      B('كل أمر في README يجب أن تكون قد شغّلته بنفسك، بالنسخ واللصق من الملف، لا من الذاكرة.', 'You must run every command in your README yourself. Copy it from the file, and do not type it from memory.')),
    L(B('قيم يغيّرها القارئ', 'Values that the reader changes'),
      B('- اكتبها بحروف كبيرة وشرطات سفلية: `YOUR_API_KEY`, `PROJECT_NAME`\n- واشرحها تحت الأمر: **Replace** `YOUR_API_KEY` **with** your key.\n- وقل من أين يأتي بها: You can find it **in** Settings > API.\n\nفي توثيق كثير ترى `<name>` بأقواس. الأقواس لا تُكتب.', '- Write them in capitals with underscores: `YOUR_API_KEY`, `PROJECT_NAME`\n- Explain them under the command: **Replace** `YOUR_API_KEY` **with** your key.\n- Say where to find it: You can find it **in** Settings > API.\n\nIn many docs you see `<name>` in angle brackets. You do not type the brackets.'),
      'Replace YOUR_API_KEY with your key. You can find it in Settings > API.',
      B('لا تضع مفتاحك الحقيقي في المثال أبداً، ولو «مؤقتاً». تاريخ Git يحفظه حتى بعد حذفه.', 'Never put your real key in an example, not even for a minute. The Git history keeps it after you delete it.')),
    L(B('Troubleshooting: مشكلات وحلولها', 'Troubleshooting: problems and answers'),
      B('العنوان هو **الرسالة التي يراها** القارئ، فيجدها بالبحث:\n\n**Port 3000 is already in use**\nAnother program is using this port. Close it, or change the port in `.env`.\n\nالترتيب: الرسالة، ثم **السبب** بجملة، ثم **الحل** بفعل أمر.', 'The title is **the message that the reader sees**, so that a search finds it:\n\n**Port 3000 is already in use**\nAnother program is using this port. Close it, or change the port in `.env`.\n\nThe order: the message, the **reason** in one sentence, and the **answer** with a command verb.'),
      'npm: command not found\nNode.js is not installed. Install it, and open a new terminal.',
      B('خذ المشكلات من أسئلة حقيقية سألك إياها الناس، لا من خيالك.', 'Take the problems from real questions that people asked you. Do not invent them.'))
  ],
  practice: [
    P('قسّم: "Download the file and open it and then type your name and save."', 'Make separate steps: "Download the file and open it and then type your name and save."',
      '1. Download the file. 2. Open it. 3. Type your name. 4. Save the file.', '1. Download the file. 2. Open it. 3. Type your name. 4. Save the file.'),
    P('اكتب Requirements لبرنامج يحتاج إلى: بايثون 3.12 أو أحدث، وحساب مجاني، واتصال بالإنترنت. وأضف كيف يتأكد القارئ من إصدار بايثون.', 'Write the requirements of a program that needs Python 3.12 or a newer version, a free account and the internet. Add how to check the Python version.',
      'مثل: You need Python 3.12 or later, a free account, and an internet connection. To check your version, run python --version.', 'Like: You need Python 3.12 or later, a free account, and an internet connection. To check your version, run python --version.'),
    P('اكتب جملتين تحت هذا الأمر: `login --token YOUR_TOKEN`. ماذا يستبدل القارئ؟ ومن أين يأتي به؟', 'Write two sentences under this command: `login --token YOUR_TOKEN`. What does the reader replace, and where do they find it?',
      'مثل: Replace YOUR_TOKEN with your own token. You can find it in your account settings.', 'Like: Replace YOUR_TOKEN with your own token. You can find it in your account settings.'),
    P('اكتب بند Troubleshooting لهذه الرسالة: `Permission denied`، والسبب أن الملف مفتوح في برنامج آخر.', 'Write a troubleshooting item for this message: `Permission denied`. The reason is that the file is open in another program.',
      'مثل: Permission denied. The file is open in another program. Close that program and run the command again.', 'Like: Permission denied. The file is open in another program. Close that program and run the command again.'),
    P('اختر برنامجاً ثبّته من قبل، واكتب خطوات تثبيته من ذاكرتك، ثم قارنها بصفحته الرسمية. ماذا نسيت؟', 'Choose a program that you installed before. Write the steps from memory, and compare them with the official page. What did you forget?',
      'خطوة أو خطوتان ناقصتان غالباً، مثل فتح نافذة جديدة أو قبول إذن.', 'There are usually one or two missing steps, like opening a new window or accepting a permission.'),
    P('أعطِ خطواتك لشخص، واجلس بجانبه صامتاً. أين توقف؟ أصلح تلك الخطوة.', 'Give your steps to somebody and sit next to them in silence. Where did they stop? Correct that step.',
      'جملة عن المكان الذي توقف فيه، والخطوة بعد إصلاحها.', 'One sentence about where they stopped, and the step after the correction.')
  ],
  code: [
    { u: B('التثبيت', 'Installation'), p: 'You need ___ ___ or later.\n1. Clone the repository.\n2. In the ___ folder, run ___.\n3. Run ___. You should see "___".' },
    { u: B('مشكلة وحل', 'A problem and an answer'), p: '___ (the message)\n___ (the reason).\n___ (a command verb) ___, and try again.' }
  ],
  words: [
    W('usage', 'طريقة الاستخدام', 'how to use something', 'The usage section has two examples.'),
    W('guide', 'دليل', 'a text that shows how to do something', 'Follow the guide step by step.'),
    W('sample', 'عيّنة، مثال جاهز', 'a small example that you can try', 'Try the sample file first.'),
    W('compatible', 'متوافق', 'able to work with something', 'The app is compatible with Windows 11.'),
    W('troubleshooting', 'حل المشكلات', 'finding and fixing problems', 'Look at the troubleshooting page.'),
    W('getting started', 'البداية', 'the first steps with something new', 'Read the getting started page.'),
    W('table of contents', 'فهرس المحتويات', 'a list of the parts of a text', 'A long README needs a table of contents.'),
    W('or later', 'أو أحدث', 'this version or a newer one', 'You need version 3.12 or later.')
  ],
  drills: [
    FIX('Replace YOUR_KEY by your own key.', ['Replace YOUR_KEY with your own key.'], [B('ما الكلمة التي تأتي مع replace؟', 'Which small word goes with replace?')]),
    FIX('For check your version, run node --version.', ['To check your version, run node --version.'], [B('للهدف قبل فعل نستخدم كلمة أخرى.', 'For a goal before a verb we use another word.')]),
    WRITE('اكتب المتطلب: تحتاج إلى بايثون 3.12 أو أحدث. ابدأ بـ You need.', 'Write the requirement: Python 3.12, and newer versions are fine too. Start with You need.', ['You need Python 3.12 or later.', 'You need Python 3.12 or newer.', 'You need Python 3.12 or higher.'],
      [B('الاسم، ثم الرقم، ثم or later.', 'The name, the number, and then or later.')]),
    SAY('In the project folder, run the command again.'),
    FREE('اكتب قسم Installation: سطر You need … or later، ثم 3 خطوات مرقمة تبدأ بأفعال، وفي آخرها You should see مع النص بين علامتي تنصيص.', 'Write an Installation part: a line with You need … or later, 3 numbered steps that start with verbs, and You should see with the text in quotation marks.',
      'You need Node.js 22 or later.\n1. Clone the repository.\n2. In the project folder, run npm install.\n3. Run npm start. You should see "Server is running".',
      [RU('\\byou need [^\\n]*\\bor (later|newer|higher)\\b', '`You need … or later`', '`You need … or later`'), RU('1\\. ?\\w[\\s\\S]*\\n *2\\. ?\\w[\\s\\S]*\\n *3\\. ?\\w', 'ثلاث خطوات: `1.` ثم `2.` ثم `3.`', 'three steps: `1.`, `2.` and `3.`'), RU('you should see ["“][^"”]+["”]', '`You should see` والنص بين علامتي تنصيص', '`You should see` with the text in quotation marks'), RU('\\n *\\d\\. ?(you|then|i|we)\\b', 'كل خطوة تبدأ بفعل، لا بـ You أو Then', 'each step starts with a verb, and not with You or Then', { not: 1 })],
      ['You need Node.js.\n1. Clone the repository.\n2. Run npm install.\n3. Run npm start. You should see "Server is running".', 'You need Node.js 22 or later.\n1. Clone the repository.\n2. You run npm install.\n3. Run npm start. You should see "Server is running".', 'You need Node.js 22 or later.\n1. Clone the repository.\n2. Run npm install.\n3. Run npm start. It works.'],
      [B('القالب الأول في قسم الكود هو القسم كله.', 'The first pattern in the code section is the full part.')])
  ],
  read: [
    R('Google style guide — Procedures', 'https://developers.google.com/style/procedures', 'اقرأ الأمثلة: أين يأتي المكان؟ وأين يأتي الهدف؟', 'Read the examples: where does the place go, and where does the goal go?'),
    R('Google style guide — Placeholders', 'https://developers.google.com/style/placeholders', 'كيف يشرح الدليل القيمة التي يغيّرها القارئ؟', 'How does the guide explain a value that the reader changes?'),
    R('Diátaxis', 'https://diataxis.fr/', 'اقرأ الصفحة الأولى: ما أنواع التوثيق الأربعة؟', 'Read the first page: what are the four types of documentation?')
  ],
  challenge: B('نفّذ خطوات README لمشروعك في مجلد جديد فارغ، بالنسخ واللصق فقط. كل ما تضطر إلى معرفته من رأسك خطوة ناقصة.', 'Follow the README of your project in a new, empty folder, only with copy and paste. Everything that you need from your own head is a missing step.'),
  quiz: [
    Q(B('أيّ خطوة مكتوبة أفضل؟', 'Which step is written best?'), ['In the project folder, run npm install.', 'You can install all of the things now.', 'Installing is done with npm install.', 'Run npm install and start it and open the page.'], B('تعطي المكان، ثم فعل أمر واحداً، ثم الأمر نفسه.', 'It gives the place, one command verb and the exact command.')),
    Q(B('Python 3.12 or later. أيّ إصدار لا يصلح؟', 'Python 3.12 or later. Which version is not OK?'), ['3.11', '3.12', '3.13', '3.14'], B('or later تعني 3.12 وما بعده، و 3.11 أقدم منه.', 'or later means 3.12 and newer versions, and 3.11 is older.')),
    Q(B('`git clone <url>`. ماذا تكتب فعلاً؟', '`git clone <url>`. What do you really type?'), [B('العنوان نفسه من دون الأقواس', 'the address, with no brackets'), B('كلمة url كما هي بين القوسين', 'the word url in the brackets'), B('العنوان داخل الأقواس', 'the address inside the brackets'), B('لا شيء بعد clone', 'nothing after clone')], B('الأقواس تقول: ضع قيمتك هنا. وهي ليست جزءاً من الأمر.', 'The brackets say: put your value here. They are not part of the command.')),
    Q(B('ماذا يأتي أولاً في قسم Usage؟', 'What comes first in the Usage part?'), [B('أبسط مثال يعمل', 'the smallest example that works'), B('قائمة بكل الخيارات الممكنة وشرحها', 'a list of all the options with explanations'), B('تاريخ المشروع', 'the history of the project'), B('الرخصة', 'the license')], B('القارئ يريد أن يرى النتيجة أولاً، ثم يقرأ التفاصيل.', 'Readers want to see a result first, and then they read the details.')),
    Q(B('عنوان جيد لبند في Troubleshooting:', 'A good title for a troubleshooting item is:'), ['Port 3000 is already in use', 'A problem that you can have sometimes', 'Help!', 'Common errors number 4'], B('هو نص الرسالة نفسها، فيجده من يبحث عنها.', 'It is the text of the message, so people find it when they search.')),
    Q(B('أين تكتب مفتاح API في مثال README؟', 'How do you show an API key in a README example?'), ['YOUR_API_KEY', 'your real key', 'the key of a friend', 'half of your real key'], B('اسم واضح يستبدله القارئ. ولا يُنشر أي جزء من مفتاح حقيقي.', 'It is a clear name that the reader replaces. Never publish any part of a real key.')),
    T(B('أكمل بكلمة واحدة: ___ change the color, open Settings.', 'Complete with one word: ___ change the color, open Settings.'), ['To'], B('الهدف قبل الخطوة يبدأ بـ To ثم الفعل: To change.', 'A goal before a step starts with To and the verb: To change.')),
    T(B('أكمل بكلمة واحدة: You ___ see a green message.', 'Complete with one word: You ___ see a green message.'), ['should', 'will'], B('should see تصف النتيجة المتوقعة بعد الخطوة.', 'should see describes the expected result after a step.')),
    O(B('رتّب بند Troubleshooting وما بعده:', 'Put the troubleshooting item in order:'), ['npm: command not found', 'Node.js is not installed.', 'Install Node.js.', 'Open a new terminal and try again.'], B('الرسالة، ثم السبب، ثم الحل، ثم إعادة المحاولة.', 'The message, the reason, the answer, and then another try.'))
  ]
};
