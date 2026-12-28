const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('صف نظاماً كاملاً في فقرة', 'Describe a full system in a paragraph'),
  goal: B('تشرح أجزاء أي نظام وطريق الطلب بينها، وتربط الجمل بكلمات مثل however و therefore.', 'Explain the parts of any system and the path of a request between them, and connect sentences with words like however and therefore.'),
  learn: [
    L(B('من الكبير إلى الصغير', 'From big to small'),
      B('1. **ما النظام؟** This is a delivery app for small shops.\n2. **ما أجزاؤه؟** The system **consists of** three parts: a website, an API and a database.\n3. **ماذا يفعل كل جزء؟** The website shows the orders. The API checks each request.\n4. **أين البيانات؟** The orders **are stored in** PostgreSQL.\n5. **مع من يتكلم في الخارج؟** Payments **are handled by** another company.', '1. **What is it?** This is a delivery app for small shops.\n2. **What are its parts?** The system **consists of** three parts: a website, an API and a database.\n3. **What does each part do?** The website shows the orders. The API checks each request.\n4. **Where is the data?** The orders **are stored in** PostgreSQL.\n5. **What does it use from outside?** Payments **are handled by** another company.'),
      'The system consists of three parts: a website, an API and a database.',
      B('لا تبدأ باسم المكتبات والإصدارات. القارئ لا يعرف بعد ما الذي يفعله النظام.', 'Do not start with the names of libraries and versions. The reader does not know yet what the system does.')),
    L(B('طريق الطلب', 'The path of a request'),
      B('اتبع طلباً واحداً من أوله إلى آخره:\n1. **First**, the browser sends the form **to** the API.\n2. The API checks the data **before** it saves the order.\n3. The order is saved **in** the database.\n4. **Then** a message is sent **to** the shop.\n5. **Finally**, the user sees the order number.', 'Follow one request from start to end:\n1. **First**, the browser sends the form **to** the API.\n2. The API checks the data **before** it saves the order.\n3. The order is saved **in** the database.\n4. **Then** a message is sent **to** the shop.\n5. **Finally**, the user sees the order number.'),
      'The request goes through the firewall to the API, and the API reads the data from the database.',
      B('through تعني يمر من خلاله، و to هي النهاية: goes through the firewall to the API.', 'through is for something on the way, and to is for the end: goes through the firewall to the API.')),
    L(B('كلمات تربط الجمل', 'Words that connect sentences'),
      B('- **however** لكن: The app is fast. **However**, the reports are slow.\n- **therefore** / **so** لذلك: The key was leaked. **Therefore**, it was replaced.\n- **as a result** نتيجة ذلك: The disk was full. **As a result**, the backup failed.\n- **for example** مثلاً\n- **also** / **in addition** أيضاً\n\nفي أول الجملة تأتي بعدها **فاصلة**.', '- **however** = but: The app is fast. **However**, the reports are slow.\n- **therefore** = so: The key was leaked. **Therefore**, it was replaced.\n- **as a result**: The disk was full. **As a result**, the backup failed.\n- **for example**\n- **also** / **in addition**\n\nAt the start of a sentence, a **comma** comes after them.'),
      'The database is small. However, it is used by three services.',
      B('لا تصل جملتين بـ however وفاصلة: ✗ It is fast, however it is hard. ✓ It is fast. However, it is hard. أو استخدم but.', 'Do not join two sentences with a comma and however: ✗ It is fast, however it is hard. ✓ It is fast. However, it is hard. Or use but.')),
    L(B('قائمة متوازنة', 'A balanced list'),
      B('كل عناصر القائمة تبدأ بالشكل نفسه:\n- ✗ The app can **send** emails, **saving** files and **reports**.\n- ✓ The app can **send** emails, **save** files and **create** reports.\n\nوفي النقاط أيضاً: كلها أفعال أمر، أو كلها أسماء.', 'Every item in a list starts with the same form:\n- ✗ The app can **send** emails, **saving** files and **reports**.\n- ✓ The app can **send** emails, **save** files and **create** reports.\n\nThe same is true for bullet points: all commands, or all nouns.'),
      '✓ Create an account, add your shop and share the link.',
      B('اقرأ بداية كل نقطة وحدها من أعلى إلى أسفل، وستسمع العنصر المختلف فوراً.', 'Read only the first word of each point from top to bottom, and you will hear the different one.')),
    L(B('من يكلّم من؟ كلمات الرسم', 'Who talks to whom? The words of a diagram'),
      B('- **frontend** ما يراه المستخدم، و **backend** ما يعمل خلفه\n- **monolith** تطبيق واحد كبير، و **microservices** خدمات صغيرة منفصلة\n- **protocol** لغة التخاطب: HTTP، HTTPS\n- **firewall** يقرر ما يدخل وما يخرج\n- **on the left / in the middle / at the bottom** أماكن في الرسم\n- The arrow **shows** that… السهم يوضح أن', '- **frontend**: what the user sees; **backend**: what works behind it\n- **monolith**: one big app; **microservices**: small separate services\n- **protocol**: the language between two computers, like HTTP\n- **firewall**: it decides what can go in and out\n- **on the left / in the middle / at the bottom**: places in a diagram\n- The arrow **shows** that…'),
      'On the left you can see the frontend. The arrow shows that it sends requests to the backend.',
      B('microservices ليست أفضل دائماً. لمشروع صغير يكون التطبيق الواحد أسهل في البناء والصيانة.', 'microservices are not always better. For a small project, one app is easier to build and to look after.'))
  ],
  practice: [
    P('اكتب فقرة من 6 جمل عن نظام تعرفه (واتساب مثلاً، بما تراه كمستخدم): ما هو، وأجزاؤه، وطريق رسالة واحدة.', 'Write 6 sentences about a system that you know, like a chat app that you use: what it is, its parts and the path of one message.',
      'مثل: It is a chat app. The system consists of an app on each phone and servers in the middle. First, I write a message. The message is encrypted on my phone. Then it is sent to the server. Finally, it is delivered to my friend.', 'Like: It is a chat app. The system consists of an app on each phone and servers in the middle. First, I write a message. The message is encrypted on my phone. Then it is sent to the server. Finally, it is delivered to my friend.'),
    P('اربط بـ However أو Therefore أو As a result: The API is free. It has a limit. / The server was full. The upload failed. / The data is private. It is encrypted.', 'Connect with However, Therefore or As a result: The API is free. It has a limit. / The server was full. The upload failed. / The data is private. It is encrypted.',
      'The API is free. However, it has a limit. / The server was full. As a result, the upload failed. / The data is private. Therefore, it is encrypted.', 'The API is free. However, it has a limit. / The server was full. As a result, the upload failed. / The data is private. Therefore, it is encrypted.'),
    P('أصلح القائمتين: You can search, filtering and to export the orders. / Steps: Open the page. Clicking Add. The name is typed.', 'Fix both lists: You can search, filtering and to export the orders. / Steps: Open the page. Clicking Add. The name is typed.',
      'You can search, filter and export the orders. / Open the page. Click Add. Type the name.', 'You can search, filter and export the orders. / Open the page. Click Add. Type the name.'),
    P('ارسم ثلاثة مربعات: browser و API و database، وبينها أسهم. اكتب جملة لكل سهم.', 'Draw three boxes, browser, API and database, with arrows between them. Write one sentence for each arrow.',
      'مثل: The browser sends a request to the API. The API reads the order from the database. The database returns the order to the API. The API sends the answer to the browser.', 'Like: The browser sends a request to the API. The API reads the order from the database. The database returns the order to the API. The API sends the answer to the browser.'),
    P('frontend أم backend؟ لون الزر / التحقق من كلمة المرور / ترتيب الصفحة على الهاتف / حفظ الطلب / إرسال بريد كل ليلة', 'frontend or backend? The color of a button / checking a password / the page on a phone / saving an order / sending an email every night',
      'frontend / backend / frontend / backend / backend', 'frontend / backend / frontend / backend / backend'),
    P('اشرح رسمك بصوتك في دقيقة. ابدأ بـ On the left you can see… واستخدم The arrow shows that… مرتين.', 'Explain your diagram aloud in one minute. Start with On the left you can see… and use The arrow shows that… twice.',
      'في التسجيل: مكان كل جزء، وفعل لكل سهم، والنهاية ما يراه المستخدم.', 'The recording has the place of each part, a verb for each arrow, and at the end what the user sees.')
  ],
  code: [
    { u: B('فقرة عن النظام', 'A paragraph about the system'), p: '___ is a ___ for ___.\nThe system consists of ___ parts: ___, ___ and ___.\nThe ___ sends requests to ___.\nThe data is stored in ___.\n___ is handled by ___.' },
    { u: B('شرح رسم', 'Explain a diagram'), p: 'On the left you can see ___.\nIn the middle there is ___.\nThe arrow shows that ___ sends ___ to ___.' }
  ],
  words: [
    W('frontend', 'واجهة المستخدم', 'the part of an app that users see', 'The frontend is built with React.'),
    W('backend', 'الجزء الذي يعمل خلف الواجهة', 'the part of an app that works on the server', 'The backend checks the password.'),
    W('protocol', 'بروتوكول، قواعد التخاطب', 'the rules that two computers use to talk', 'HTTPS is a safe protocol.'),
    W('network', 'شبكة', 'computers that are connected', 'The printer is on the same network.'),
    W('firewall', 'جدار حماية', 'a system that decides what can go in and out', 'The firewall blocked the request.'),
    W('microservice', 'خدمة صغيرة منفصلة', 'a small service that does one job', 'Emails are sent by a microservice.'),
    W('diagram', 'رسم توضيحي', 'a simple picture that explains something', 'The diagram shows three servers.'),
    W('overview', 'نظرة عامة', 'a short description of the full thing', 'Start with a short overview.')
  ],
  drills: [
    FIX('The system consists from three parts.', ['The system consists of three parts.'], [B('ما الكلمة التي تأتي مع consist؟', 'Which small word goes with consist?')]),
    FIX('The app can send emails, saving files and create reports.', ['The app can send emails, save files and create reports.'], [B('أيّ فعل شكله مختلف عن الآخرين؟', 'Which verb has a different form?')]),
    WRITE('اربط الجملتين بـ However: The app is fast. The reports are slow.', 'Connect the two sentences with However: The app is fast. The reports are slow.', ['The app is fast. However, the reports are slow.'],
      [B('نقطة، ثم However وبعدها فاصلة.', 'A full stop, then However, and then a comma.')]),
    SAY('The request goes through the firewall to the server.'),
    FREE('صف نظاماً صغيراً في 5 جمل أو أكثر: consists of، و sends requests to، و is stored in أو are stored in، وجملة بـ However أو Therefore.', 'Describe a small system in 5 sentences or more: consists of, sends requests to, is stored in or are stored in, and one sentence with However or Therefore.',
      'This is a delivery app for small shops. The system consists of three parts: a website, an API and a database. The website sends requests to the API. The orders are stored in the database. The app is fast. However, the reports are slow.',
      [SENT(5), RU('\\bconsists of\\b', '`consists of`', '`consists of`'), RU('\\bsends? (\\w+ )?requests? to\\b', '`sends requests to`', '`sends requests to`'), RU('\\b(is|are) (stored|saved) in\\b', '`is stored in` أو `are stored in`', '`is stored in` or `are stored in`'), RU('[.!?]\\s+(However|Therefore),', '`However` أو `Therefore` في أول جملة وبعدها فاصلة', '`However` or `Therefore` at the start of a sentence, with a comma', { cs: 1 })],
      ['This is a delivery app. The system consists of three parts. The website sends requests to the API. The orders are stored in the database. It is fast, however the reports are slow.', 'This is a delivery app. The system consists of three parts. The website sends requests to the API. The orders stored in the database. The app is fast. However, the reports are slow.'],
      [B('القالب الأول في قسم الكود يعطيك أول خمس جمل.', 'The first pattern in the code section gives you the first five sentences.')])
  ],
  read: [
    R('C4 model', 'https://c4model.com/', 'طريقة مشهورة لرسم الأنظمة من الكبير إلى الصغير. اقرأ المقدمة وانظر إلى الرسم الأول.', 'A well-known way to draw systems from big to small. Read the introduction and look at the first diagram.'),
    R('MDN — Client-server overview', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview', 'اقرأ الجزء الأول عن الطلب والجواب، وابحث عن أفعال المجهول.', 'Read the first part about requests and responses, and look for passive verbs.'),
    R('React — Learn', 'https://react.dev/learn', 'اقرأ العناوين فقط. هل كلها متوازنة، أي بالشكل نفسه؟', 'Read only the headings. Do they all have the same form?')
  ],
  challenge: B('اختر مشروعاً مفتوحاً على GitHub وابحث في ملفاته عن architecture. لخّص النظام في 5 جمل من عندك.', 'Choose an open project on GitHub and look for the word architecture in its files. Describe the system in 5 sentences of your own.'),
  quiz: [
    Q(B('أيّ جملة تأتي أولاً عند وصف نظام؟', 'Which sentence comes first when you describe a system?'), ['This is a booking app for clinics.', 'The API uses version 5 of a library.', 'The bookings table has nine columns.', 'Then the clinic gets a message.'], B('القارئ يحتاج أولاً إلى أن يعرف ما هو النظام ولمن هو.', 'The reader first needs to know what the system is and who it is for.')),
    Q(B('The site was down. ___, we lost ten orders.', 'The site was down. ___, we lost ten orders.'), ['As a result', 'However', 'For example', 'In addition'], B('ضياع الطلبات نتيجة للتوقف، فنستخدم As a result.', 'We lost the orders because the site was down: As a result.')),
    Q(B('The plan is cheap. ___, it has no support.', 'The plan is cheap. ___, it has no support.'), ['However', 'Therefore', 'As a result', 'For example'], B('الفكرة الثانية عكس الأولى: رخيصة، لكن بلا دعم.', 'The second idea is against the first one: cheap, but with no support.')),
    Q(B('أيّ قائمة متوازنة؟', 'Which list is balanced?'), ['add, edit and delete', 'add, editing and delete', 'to add, edit and deletes', 'adding, edit and to delete'], B('العناصر الثلاثة بالشكل نفسه: أفعال من دون إضافة.', 'All three items have the same form: verbs with no ending.')),
    Q(B('The email goes ___ a filter before it reaches you.', 'The email goes ___ a filter before it reaches you.'), ['through', 'into to', 'of', 'at'], B('الفلتر شيء تمر به الرسالة في الطريق: goes through.', 'The filter is on the way, so the email goes through it.')),
    Q(B('ما وظيفة الـ firewall؟', 'What does a firewall do?'), [B('يقرر ما يدخل إلى الشبكة وما يخرج', 'it decides what can go in and out'), B('يحفظ نسخة احتياطية من كل البيانات', 'it keeps a copy of all the data'), B('يجعل الموقع أجمل', 'it makes the site look better'), B('يرسل البريد للعملاء', 'it sends emails to clients')], B('يسمح بالاتصالات المطلوبة ويمنع الباقي حسب قواعد.', 'It follows rules: it allows some connections and blocks the others.')),
    T(B('أكمل بكلمة واحدة: The team consists ___ four people.', 'Complete with one word: The team consists ___ four people.'), ['of'], B('consist يأتي معه of دائماً، وليس from ولا in.', 'consist always goes with of, and not with from or in.')),
    T(B('أكمل بكلمة واحدة: The payments are handled ___ another company.', 'Complete with one word: The payments are handled ___ another company.'), ['by'], B('في جملة المجهول يأتي من يفعل الشيء بعد كلمة by.', 'In a passive sentence, by comes before the one who does it.')),
    O(B('رتّب طريق الطلب:', 'Put the path of the request in order:'), ['First, the browser sends the form to the API.', 'The API checks the data.', 'The order is saved in the database.', 'Finally, the user sees the order number.'], B('المتصفح، ثم الفحص، ثم الحفظ، ثم ما يراه المستخدم.', 'The browser, the check, the database, and then what the user sees.'))
  ]
};
