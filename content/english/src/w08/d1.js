const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('is + التصريف الثالث: ماذا يحدث للبيانات؟', 'is + the third form: what happens to the data?'),
  goal: B('تفهم جمل المبني للمجهول التي تملأ التوثيق، وتصف بها جدولاً في قاعدة بيانات.', 'Understand the passive sentences that fill documentation, and use them to describe a database table.'),
  learn: [
    L(B('الشكل: is أو are + التصريف الثالث', 'The form: is or are + the third form'),
      B('- المفرد: The password **is stored** here. تُحفظ\n- الجمع: The files **are deleted** every night. تُحذف\n- النفي: The data **isn\'t shared**.\n- السؤال: **Is** the data **saved**? / Where **are** the logs **stored**?\n\nهذا اسمه **passive** (المبني للمجهول). تعرفه من علامتين معاً: فعل be، وبعده التصريف الثالث.', '- one: The password **is stored** here.\n- more than one: The files **are deleted** every night.\n- negative: The data **isn\'t shared**.\n- question: **Is** the data **saved**? / Where **are** the logs **stored**?\n\nThis is the **passive**. Look for two signs together: the verb be, and then the third form.'),
      'Each order is saved in the orders table.\nThe emails are sent every hour.',
      B('لا تنس be: "The file saved in the folder" جملة ناقصة. الصحيح: The file **is** saved in the folder.', 'Do not forget be: "The file saved in the folder" is not a full sentence. Correct: The file **is** saved in the folder.')),
    L(B('لماذا يحبه التوثيق؟', 'Why does documentation like it?'),
      B('لأن المهم هو **ما يحدث للشيء**، وليس من يفعله:\n- The password **is encrypted**. من يشفّرها؟ النظام طبعاً، فلا نذكره.\n- The site **is updated** every Friday. لا يهم من يحدّثه.\n\nوالمعلوم (active) يبدأ بمن يفعل: **The script** deletes the files.\nوالمجهول يبدأ بالشيء: **The files** are deleted.', 'Because the important part is **what happens to the thing**, not who does it:\n- The password **is encrypted**. By whom? The system, of course, so we do not say it.\n- The site **is updated** every Friday. It is not important who does it.\n\nThe active starts with the one who does it: **The script** deletes the files.\nThe passive starts with the thing: **The files** are deleted.'),
      'Active: The system creates an ID.\nPassive: An ID is created automatically.',
      B('أفعال بلا مفعول لا تأتي بالمجهول: The error **happens** at night، وليس "is happened".', 'Verbs with no object have no passive: The error **happens** at night, not "is happened".')),
    L(B('من المعلوم إلى المجهول في ثلاث خطوات', 'From active to passive in three steps'),
      B('The script **deletes** old files.\n1. ضع المفعول في الأول: Old files…\n2. أضف be حسب المفرد والجمع: Old files **are**…\n3. ضع التصريف الثالث: Old files are **deleted**.\n\nوإذا كان من يفعل مهماً فأضف by في الآخر: …**by the script**.', 'The script **deletes** old files.\n1. Move the object to the start: Old files…\n2. Add be, for one or for many: Old files **are**…\n3. Add the third form: Old files are **deleted**.\n\nIf it is important who does it, add by at the end: …**by the script**.'),
      'Omar checks the invoices. → The invoices are checked by Omar.\nWe send a code. → A code is sent.',
      B('لا تكتب by us أو by the system إذا كان ذلك واضحاً. هي كلمات زائدة.', 'Do not write by us or by the system when it is clear. They are extra words.')),
    L(B('by أم with أم in؟', 'by, with or in?'),
      B('- **by** + من يفعل: The report is created **by** a cron job.\n- **with** + الأداة: The file is opened **with** a password.\n- **in** + المكان: The data is stored **in** a table.\n- **from** + المصدر: The price is copied **from** the shop.\n- **into** + الأجزاء أو الداخل: The text is split **into** words.', '- **by** + who does it: The report is created **by** a cron job.\n- **with** + the tool: The file is opened **with** a password.\n- **in** + the place: The data is stored **in** a table.\n- **from** + where it comes from: The price is copied **from** the shop.\n- **into** + the parts, or inside: The text is split **into** words.'),
      'The orders are read from the database by the server.\nThe results are saved in a CSV file.',
      B('written **in** Python، وليس by Python. أما by فللشخص: written by Sara in Python.', 'We say written **in** Python, not by Python. by is for the person: written by Sara in Python.')),
    L(B('صف جدولاً في قاعدة بيانات', 'Describe a table in a database'),
      B('1. ما الجدول؟ The orders **table** contains one **row** for each order.\n2. ما الأعمدة؟ It has four **columns**: id, customer_id, total and paid.\n3. كيف نميّز الصف؟ Each order **is identified by** its id. This is the **primary key**.\n4. بمن يرتبط؟ Each order **is linked to** a customer by customer_id. This is a **foreign key**.\n5. ماذا يحدث له؟ A row **is added** when a customer pays.', '1. What is the table? The orders **table** contains one **row** for each order.\n2. What are the columns? It has four **columns**: id, customer_id, total and paid.\n3. How do we know which row it is? Each order **is identified by** its id. This is the **primary key**.\n4. What is it connected to? Each order **is linked to** a customer by customer_id. This is a **foreign key**.\n5. What happens to it? A row **is added** when a customer pays.'),
      'Each customer is identified by an id.\nEach invoice is linked to one customer.',
      B('row أفقي (سجل واحد)، و column عمودي (معلومة واحدة عن الجميع).', 'A row goes across (one record). A column goes down (one kind of information about all of them).'))
  ],
  practice: [
    P('حوّل إلى المجهول: The app saves the photo. / We test the pages. / Somebody checks the logs every day.', 'Make these passive: The app saves the photo. / We test the pages. / Somebody checks the logs every day.',
      'The photo is saved (by the app). / The pages are tested. / The logs are checked every day.', 'The photo is saved (by the app). / The pages are tested. / The logs are checked every day.'),
    P('حوّل إلى المعلوم: The report is sent by Sara. / The files are copied by a script. / The orders are read by the server.', 'Make these active: The report is sent by Sara. / The files are copied by a script. / The orders are read by the server.',
      'Sara sends the report. / A script copies the files. / The server reads the orders.', 'Sara sends the report. / A script copies the files. / The server reads the orders.'),
    P('اختر by أو with أو in أو from: written ___ Python / opened ___ a key / created ___ Omar / copied ___ the old site / saved ___ a folder', 'Choose by, with, in or from: written ___ Python / opened ___ a key / created ___ Omar / copied ___ the old site / saved ___ a folder',
      'in / with / by / from / in', 'in / with / by / from / in'),
    P('صف جدول customers في 5 جمل: صف لكل عميل، وثلاثة أعمدة (id و name و email)، وما يميّز الصف، ومتى يُضاف.', 'Describe a customers table in 5 sentences: one row for each customer, three columns (id, name, email), how a row is identified and when it is added.',
      'The customers table contains one row for each customer. It has three columns: id, name and email. Each customer is identified by the id. The id is created automatically. A row is added when somebody signs up.', 'The customers table contains one row for each customer. It has three columns: id, name and email. Each customer is identified by the id. The id is created automatically. A row is added when somebody signs up.'),
    P('افتح أول رابط في «اقرأ اليوم» وابحث عن 4 جمل فيها is أو are ثم تصريف ثالث. اكتب الأفعال فقط.', "Open the first link in today's reading and find 4 sentences with is or are and a third form. Write only the verbs.",
      'أربعة أفعال في شكل be + التصريف الثالث، مثل: is made، are sent. وليست is running لأنها ing.', 'Four verbs in the form be + the third form, like is made or are sent. is running does not count, because it has ing.'),
    P('قل بصوتك أين تُحفظ ثلاثة أشياء عندك: صورك، وكلمات مرورك، وملفات عملك. لا تذكر كلمة مرور.', 'Say where three things are kept: your photos, your passwords and your work files. Do not say a password.',
      'مثل: My photos are saved on my phone. My passwords are stored in a password manager. My work files are kept in the cloud.', 'Like: My photos are saved on my phone. My passwords are stored in a password manager. My work files are kept in the cloud.')
  ],
  code: [
    { u: B('وصف جدول', 'Describe a table'), p: 'The ___ table contains one row for each ___.\nIt has ___ columns: ___.\nEach ___ is identified by ___.\nEach ___ is linked to ___ by ___.\nA row is added when ___.' },
    { u: B('ما يحدث للبيانات', 'What happens to the data'), p: 'The ___ is saved in ___.\nThe ___ are deleted after ___ days.\nThe ___ is not shared with ___.' }
  ],
  words: [
    W('database', 'قاعدة بيانات', 'a place where an app keeps its data', 'The orders are stored in a database.'),
    W('table', 'جدول', 'data in rows and columns', 'The users table has 200 rows.'),
    W('row', 'صف، سجل واحد', 'one line of a table', 'Each row is one order.'),
    W('column', 'عمود', 'one kind of information in a table', 'The email column is empty.'),
    W('query', 'استعلام', 'a question that you send to a database', 'This query returns ten rows.'),
    W('primary key', 'المفتاح الأساسي', 'the column that identifies each row', 'The id is the primary key.'),
    W('foreign key', 'مفتاح يشير إلى جدول آخر', 'a column that points to a row in another table', 'customer_id is a foreign key.'),
    W('relational database', 'قاعدة بيانات علائقية', 'a database with tables that are linked', 'PostgreSQL is a relational database.')
  ],
  drills: [
    FIX('The old files is deleted every night.', ['The old files are deleted every night.'], [B('files جمع. ما شكل be معه؟', 'files is plural. Which form of be goes with it?')]),
    FIX('The password stored in the database.', ['The password is stored in the database.'], [B('كلمة ناقصة قبل stored.', 'One word is missing before stored.')]),
    WRITE('حوّل إلى المجهول من دون by: The system creates an ID.', 'Make this passive, without by: The system creates an ID.', ['An ID is created.', 'The ID is created.'],
      [B('ابدأ بـ An ID، ثم be، ثم التصريف الثالث من create.', 'Start with An ID, then be, and then the third form of create.')]),
    SAY('The emails are sent every hour.'),
    FREE('صف جدول products في 4 جمل: صف لكل منتج، والأعمدة، وما يميّز كل منتج (is identified by)، وأين تُحفظ الصور.', 'Describe a products table in 4 sentences: one row for each product, the columns, how each product is identified (is identified by), and where the photos are stored.',
      'The products table contains one row for each product. It has three columns: id, name and price. Each product is identified by its id. The photos are stored in a separate folder.',
      [SENT(4), RU('\\brow', 'كلمة `row`', 'the word `row`'), RU('\\bcolumns?\\b', 'كلمة `columns`', 'the word `columns`'), RU('\\bis identified by\\b', 'العبارة `is identified by`', 'the phrase `is identified by`'), RU('\\bare (stored|saved|kept)\\b', '`are stored` أو `are saved` أو `are kept` للصور', '`are stored`, `are saved` or `are kept` for the photos')],
      ['The products table contains one row for each product. It has three columns: id, name and price. Each product identified by its id. The photos are stored in a folder.', 'The products table contains one row for each product. It has three columns. Each product is identified by its id. The photos stored in a folder.'],
      [B('القالب الأول في قسم الكود يعطيك الجمل بالترتيب.', 'The first pattern in the code section gives the sentences in order.')])
  ],
  read: [
    R('Cambridge Grammar — Passive', 'https://dictionary.cambridge.org/grammar/british-grammar/passive', 'اقرأ الأمثلة فقط، وقل في كل مثال: من فعل؟ وهل هو مذكور؟', 'Read only the examples. For each one, say who did it, and whether the sentence tells you.'),
    R('PostgreSQL — Creating a New Table', 'https://www.postgresql.org/docs/current/tutorial-table.html', 'صفحة قصيرة. ابحث عن كلمة column وعن جملة passive واحدة.', 'A short page. Find the word column and one passive sentence.'),
    R('Perfect English Grammar — The Passive', 'https://www.perfect-english-grammar.com/passive.html', 'اقرأ الجزء الأول وجدول المضارع البسيط فقط.', 'Read the first part and only the present simple in the table.')
  ],
  challenge: B('ارسم جدولين لمتجر صغير: customers و orders، واكتب تحت كل جدول 4 جمل. الجملة الأهم: كيف يرتبط الطلب بالعميل؟', 'Draw two tables for a small shop, customers and orders, and write 4 sentences under each one. The most important sentence: how is an order linked to a customer?'),
  quiz: [
    Q(B('أيّ جملة مبنية للمجهول؟', 'Which sentence is passive?'), ['The photo is saved in the cloud.', 'The app is saving the photo.', 'The app saves the photo.', 'The photo is very big.'], B('be ثم التصريف الثالث: is saved. أما is saving فمستمر.', 'be and then the third form: is saved. is saving is the continuous form.')),
    Q(B('The invoices ___ every Monday.', 'The invoices ___ every Monday.'), ['are sent', 'is sent', 'are send', 'are sending'], B('invoices جمع، والتصريف الثالث من send هو sent.', 'invoices is plural, and the third form of send is sent.')),
    Q(B('The website is built ___ React.', 'The website is built ___ React.'), ['with', 'by', 'from the', 'at'], B('React أداة نبني بها، فنستخدم with. أما by فلمن بناه.', 'React is a tool, so we use with. by is for the person or company.')),
    Q(B('لماذا لا نذكر من يفعل في: The password is encrypted؟', 'The password is encrypted. Why does it not say who does it?'), [B('لأنه واضح وليس مهماً', 'because it is clear and not important'), B('لأن الجملة فيها خطأ في القواعد', 'because the sentence has a mistake in it'), B('لأنه سر', 'because it is a secret'), B('لأن المستخدم هو من يفعل', 'because the user does it')], B('المهم ما يحدث لكلمة المرور، والنظام هو من يفعل طبعاً.', 'What happens to the password is important, and of course the system does it.')),
    Q(B('حوّل: Sara checks the orders. الجملة الصحيحة:', 'Make this passive: Sara checks the orders.'), ['The orders are checked by Sara.', 'The orders is checked by Sara.', 'The orders are check from Sara.', 'Sara is checked by the orders.'], B('المفعول في الأول، ثم are للجمع، ثم checked، ثم by.', 'The object goes first, then are for the plural, checked, and by.')),
    Q(B('عمود يميّز كل صف ولا يتكرر. ما اسمه؟', 'A column that identifies each row and is never the same twice. What is it?'), ['primary key', 'foreign key', 'query', 'header'], B('المفتاح الأساسي قيمة مختلفة لكل صف، مثل id.', 'The primary key has a different value for each row, like an id.')),
    T(B('أكمل بكلمة واحدة: The data ___ stored in three tables. (data كلمة مفردة هنا)', 'Complete with one word: The data ___ stored in three tables. (here, data is singular)'), ['is', 'are'], B('في التوثيق الشائع data is، وفي النصوص العلمية قد ترى data are.', 'Most documentation says data is. In scientific texts you may see data are.')),
    T(B('أكمل بالتصريف الثالث: The report is ___ (write) by a script.', 'Complete with the third form: The report is ___ (write) by a script.'), ['written'], B('بعد is في المجهول يأتي التصريف الثالث: written.', 'In the passive, the third form comes after is: written.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Each order', 'is linked', 'to a customer', 'by', 'customer_id.'], B('الشيء، ثم is linked to، ثم بمن يرتبط، ثم بأي عمود.', 'The thing, is linked to, what it is linked to, and then the column.'))
  ]
};
