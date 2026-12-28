const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المجهول في كل الأزمنة ومع must و can', 'The passive in every tense, and with must and can'),
  goal: B('تفهم رسائل مثل has been deleted و cannot be empty، وتكتب قواعد لنظامك بلا أخطاء.', 'Understand messages like has been deleted and cannot be empty, and write the rules of your system with no mistakes.'),
  learn: [
    L(B('be وحدها هي التي تتغيّر', 'Only be changes'),
      B('التصريف الثالث ثابت، والزمن كله في be:\n- الآن دائماً: The file **is** deleted.\n- أمس: The file **was** deleted. / The files **were** deleted.\n- نتيجة الآن: The file **has been** deleted.\n- غداً: The file **will be** deleted.\n- يحدث الآن: The file **is being** deleted.', 'The third form never changes. The tense is in be:\n- always: The file **is** deleted.\n- yesterday: The file **was** deleted. / The files **were** deleted.\n- the result now: The file **has been** deleted.\n- tomorrow: The file **will be** deleted.\n- happening now: The file **is being** deleted.'),
      'Your order was sent on Monday.\nYour order has been sent.\nYour order will be sent on Monday.',
      B('been بعد have، و being بعد is. لا تقل: is been deleted.', 'been comes after have, and being comes after is. Do not say "is been deleted".')),
    L(B('مع can و must و should', 'With can, must and should'),
      B('**الفعل المساعد + be + التصريف الثالث**\n- The key **must be kept** secret. يجب أن يُحفظ\n- The color **can be changed** in Settings. يمكن تغييره\n- Old logs **should be deleted**. يُفضّل حذفها\n- This **cannot be undone**. لا يمكن التراجع عنه', '**the helper + be + the third form**\n- The key **must be kept** secret.\n- The color **can be changed** in Settings.\n- Old logs **should be deleted**.\n- This **cannot be undone**. You cannot go back.'),
      'The token must be sent in the header.\nThe name cannot be empty.\nPhotos can be uploaded in two formats.',
      B('بعد must و can تأتي be كما هي، وليس is: must be sent، وليس must is sent.', 'After must and can, be does not change: must be sent, not "must is sent".')),
    L(B('المجهول في رسائل الأخطاء', 'The passive in error messages'),
      B('- Access **denied**. = Access is denied. لا تملك الإذن\n- Connection **refused**. وصلت إلى الجهاز، ولا أحد يستمع على هذا المنفذ\n- Your card **was declined**. رُفضت البطاقة\n- The request **was rejected**. رُفض الطلب\n- This page **has been moved**. نُقلت\n- The session **has expired**. ليست passive: انتهت وحدها', '- Access **denied**. = Access is denied. You have no permission\n- Connection **refused**. You reached the computer, but nothing is listening on this port\n- Your card **was declined**. The bank said no\n- The request **was rejected**. The server said no\n- This page **has been moved**.\n- The session **has expired**. This is not passive: it ended by itself'),
      'Error: connect ECONNREFUSED 127.0.0.1:5432\nPermission denied',
      B('في الرسائل القصيرة تختفي is: Permission denied. أعدها في ذهنك: Permission **is** denied.', 'Short messages drop is: Permission denied. Put it back in your head: Permission **is** denied.')),
    L(B('قواعد قاعدة البيانات', 'The rules of a database'),
      B('قاعدة البيانات ترفض البيانات التي تخالف قواعدها (constraints):\n- **NOT NULL**: The email **cannot be empty**.\n- **UNIQUE**: The email **must be unique**. لا يتكرر\n- **FOREIGN KEY**: The customer **must exist**.\n- **CHECK**: The price **must be greater than** 0.\n\nورسالة PostgreSQL عند التكرار:\nduplicate key value **violates** unique constraint = خالفت القاعدة', 'A database rejects data that breaks its rules (constraints):\n- **NOT NULL**: The email **cannot be empty**.\n- **UNIQUE**: The email **must be unique**. No two rows are the same\n- **FOREIGN KEY**: The customer **must exist**.\n- **CHECK**: The price **must be greater than** 0.\n\nThe PostgreSQL message when a value is there twice:\nduplicate key value **violates** unique constraint = you broke the rule'),
      'ERROR: duplicate key value violates unique constraint "users_email_key"\n= This email is already used by another user.',
      B('null تعني «لا قيمة»، وليست صفراً ولا نصاً فارغاً.', 'null means that there is no value. It is not zero, and it is not an empty text.')),
    L(B('كل شيء أو لا شيء: transaction', 'All or nothing: a transaction'),
      B('تحويل مال من حساب إلى حساب خطوتان: يُخصم المال، ثم يُضاف. إذا فشلت الثانية فيجب إلغاء الأولى.\n\n**transaction**: مجموعة خطوات **تُنفذ كلها أو لا يُنفذ منها شيء**:\n- All the steps **are saved** together. = commit\n- If one step fails, all the changes **are cancelled**. = rollback', 'Moving money between two accounts has two steps: the money is taken out of one, and it is added to the other. If the second step fails, the first one must be cancelled.\n\nA **transaction** is a group of steps that **all happen, or none of them happens**:\n- All the steps **are saved** together. = commit\n- If one step fails, all the changes **are cancelled**. = rollback'),
      'The payment failed, so the order was not created.\nBoth changes were cancelled.',
      B('commit هنا في قاعدة البيانات، وليست commit في Git. الفكرة واحدة: احفظ نهائياً.', 'This commit is in a database, not in Git. The idea is the same: save it for good.'))
  ],
  practice: [
    P('ضع The page + update في خمسة أزمنة: كل يوم، وأمس، ونتيجة الآن، وغداً، ويحدث الآن.', 'Put The page + update in five tenses: every day, yesterday, the result now, tomorrow, and happening now.',
      'The page is updated every day. / was updated yesterday. / has been updated. / will be updated tomorrow. / is being updated.', 'The page is updated every day. / was updated yesterday. / has been updated. / will be updated tomorrow. / is being updated.'),
    P('اكتب 4 قواعد لصفحة تسجيل: الاسم، والبريد، وكلمة المرور، والعمر. استخدم must be و cannot be و can be.', 'Write 4 rules for a sign-up page: name, email, password and age. Use must be, cannot be and can be.',
      'مثل: The name cannot be empty. The email must be unique. The password must be at least 12 characters long. The age can be left empty.', 'Like: The name cannot be empty. The email must be unique. The password must be at least 12 characters long. The age can be left empty.'),
    P('اشرح للمستخدم بجملة سهلة: Permission denied / Your card was declined / Connection refused', 'Explain each message to a user in one easy sentence: Permission denied / Your card was declined / Connection refused',
      "مثل: You can't open this file. Ask the owner for access. / The bank didn't accept the payment. Try another card. / The app can't reach the database. Check that it is running.", "Like: You can't open this file. Ask the owner for access. / The bank didn't accept the payment. Try another card. / The app can't reach the database. Check that it is running."),
    P('أيّ قاعدة خالفتها؟ price = -5 / email = null / طلب لعميل رقم 99 وهو غير موجود / بريد مستخدم من قبل', 'Which rule is broken? price = -5 / email = null / an order for customer 99, who does not exist / an email that is already used',
      'CHECK / NOT NULL / FOREIGN KEY / UNIQUE', 'CHECK / NOT NULL / FOREIGN KEY / UNIQUE'),
    P('اكتب إشعار صيانة في 3 جمل: متى تتوقف الخدمة، وماذا سيُحدَّث، وهل تُفقد بيانات.', 'Write a notice in 3 sentences: when the service will be stopped, what will be updated, and whether any data will be lost.',
      'مثل: The site will be stopped for maintenance on Friday from 2 to 3 a.m. The database will be moved to a faster server. No data will be lost.', 'Like: The site will be stopped for maintenance on Friday from 2 to 3 a.m. The database will be moved to a faster server. No data will be lost.'),
    P('قل بصوتك ما حدث في طلب اشتريته من الإنترنت: طُلب، ثم دُفع ثمنه، ثم شُحن، ثم وصل.', 'Say what happened to something you bought online: it was ordered, paid for, sent and delivered.',
      'مثل: It was ordered on Sunday. It was paid for by card. It was sent on Monday. It was delivered two days later.', 'Like: It was ordered on Sunday. It was paid for by card. It was sent on Monday. It was delivered two days later.')
  ],
  code: [
    { u: B('قواعد حقل', 'The rules of a field'), p: 'The ___ must be ___.\nThe ___ cannot be empty.\nThe ___ can be changed ___.' },
    { u: B('إشعار صيانة', 'A maintenance notice'), p: 'The ___ will be stopped for maintenance on ___ from ___ to ___.\nThe ___ will be ___.\nNo data will be lost.' }
  ],
  words: [
    W('transaction', 'خطوات تُنفذ كلها أو لا شيء', 'a group of steps that all happen or none happens', 'The payment is one transaction.'),
    W('constraint', 'قاعدة تفرضها قاعدة البيانات', 'a rule that the data must follow', 'This constraint stops empty names.'),
    W('null', 'لا قيمة', 'no value at all', 'The phone number is null.'),
    W('insert', 'يضيف صفاً', 'to add a new row to a table', 'Insert a row for each product.'),
    W('reject', 'يرفض', 'to say no to something', 'The form was rejected.'),
    W('deny', 'يمنع، يرفض الإذن', 'to not give permission', 'Access was denied.'),
    W('schema', 'تصميم الجداول وأعمدتها وقواعدها', 'the plan of the tables, their columns and rules', 'The schema has six tables.'),
    W('maintenance', 'صيانة', 'work that keeps a system in good condition', 'The site is down for maintenance.')
  ],
  drills: [
    FIX('The key must kept secret.', ['The key must be kept secret.'], [B('بعد must في المجهول كلمة ناقصة.', 'In the passive, one word is missing after must.')]),
    FIX('Your account is been deleted.', ['Your account has been deleted.', 'Your account is being deleted.'], [B('been تأتي بعد has، و being بعد is.', 'been comes after has, and being comes after is.')]),
    WRITE('اكتب قاعدة: البريد لا يمكن أن يكون فارغاً. ابدأ بـ The email واستخدم cannot.', 'Write the rule that an empty email is not possible. Start with The email and use cannot.', ['The email cannot be empty.', "The email can't be empty."],
      [B('cannot ثم be ثم الصفة.', 'cannot, then be, and then the adjective.')]),
    SAY('The file has been moved to another folder.'),
    FREE('اكتب إشعار صيانة لعملائك في 3 جمل أو أكثر: متى (will be stopped)، وماذا سيتغيّر (will be)، وأن البيانات لن تُفقد (No data will be lost).', 'Write a maintenance notice for your clients in 3 sentences or more: when (will be stopped), what will change (will be), and that the data is safe (No data will be lost).',
      'The site will be stopped for maintenance on Friday from 2 to 3 a.m. The database will be moved to a new server. No data will be lost.',
      [SENT(3), RU('\\bwill be stopped\\b', '`will be stopped`', '`will be stopped`'), RU('\\bmaintenance\\b', 'كلمة `maintenance`', 'the word `maintenance`'), RU('\\b(on|at|from) \\w+', 'اليوم أو الوقت بـ `on` أو `at` أو `from`', 'the day or time with `on`, `at` or `from`'), RU('\\bno data will be lost\\b', '`No data will be lost`', '`No data will be lost`')],
      ['The site will stopped for maintenance on Friday. The database will be moved. No data will be lost.', 'The site will be stopped for maintenance on Friday. The database will be moved. No data will lost.'],
      [B('القالب الثاني في قسم الكود هو الإشعار نفسه.', 'The second pattern in the code section is this notice.')])
  ],
  read: [
    R('PostgreSQL — Constraints', 'https://www.postgresql.org/docs/current/ddl-constraints.html', 'اقرأ أول فقرتين، ثم ابحث عن must be واكتب جملتين.', 'Read the first two paragraphs. Then search for must be and copy the idea of two rules in your own words.'),
    R('PostgreSQL — Transactions', 'https://www.postgresql.org/docs/current/tutorial-transactions.html', 'اقرأ حتى مثال البنك. ماذا يحدث إذا فشلت خطوة في الوسط؟', 'Read as far as the bank example. What happens if a step in the middle fails?'),
    R('Perfect English Grammar — The Passive', 'https://www.perfect-english-grammar.com/passive.html', 'اقرأ جدول الأزمنة كله، وغطّ عمود المجهول وحاول أن تقوله.', 'Read the full table of tenses. Cover the passive column and try to say it.')
  ],
  challenge: B('اختر نموذجاً تستخدمه على الإنترنت، واكتب قواعد كل حقل فيه بـ must be و cannot be، ثم اكتب لكل قاعدة رسالة لطيفة للمستخدم.', 'Choose an online form that you use. Write the rules of every field with must be and cannot be, and then a friendly message for each rule.'),
  quiz: [
    Q(B('The links ___ yesterday.', 'The links ___ yesterday.'), ['were fixed', 'are fixed', 'have been fixed', 'was fixed'], B('yesterday وقت انتهى، و links جمع، فنستخدم were fixed.', 'yesterday is a finished time and links is plural: were fixed.')),
    Q(B('ما معنى: The backup is being created؟', 'What does "The backup is being created" mean?'), [B('يُنشأ الآن ولم ينته', 'it is happening now and is not finished'), B('أُنشئ أمس وانتهى كل شيء', 'it was made yesterday and is finished'), B('سيُنشأ غداً', 'it will be made tomorrow'), B('لن يُنشأ', 'it will not be made')], B('is being + التصريف الثالث: يحدث في هذه اللحظة.', 'is being and the third form: it is happening at this moment.')),
    Q(B('اختر القاعدة الصحيحة:', 'Choose the correct rule:'), ['The token must be sent in the header.', 'The token must sent in the header.', 'The token must is sent in the header.', 'The token must be send in the header.'], B('must ثم be كما هي ثم التصريف الثالث sent.', 'must, then be with no change, and then the third form sent.')),
    Q(B('This action cannot be undone. ماذا تفعل قبل الضغط؟', 'This action cannot be undone. What do you do before you click?'), [B('أتأكد، فلا رجوع بعده', 'I check first, because there is no way back'), B('أضغط، فأستطيع الرجوع', 'I click, because I can go back later'), B('أغلق الجهاز', 'I turn off the computer'), B('أغيّر كلمة المرور', 'I change my password')], B('undo تراجع، و cannot be undone تعني أن التراجع غير ممكن.', 'undo means go back to before, and here it is not possible.')),
    Q(B('duplicate key value violates unique constraint "users_email_key". ما السبب؟', 'duplicate key value violates unique constraint "users_email_key". What is the reason?'), [B('البريد مستخدم من قبل', 'the email is already used'), B('كلمة المرور قصيرة جداً', 'the password is too short'), B('الجدول غير موجود', 'the table does not exist'), B('البريد فارغ', 'the email is empty')], B('duplicate مكرر، و unique لا يتكرر، والعمود هو email.', 'duplicate means the same value again, and this column must be unique.')),
    Q(B('إذا فشلت خطوة داخل transaction فإن:', 'If one step in a transaction fails:'), [B('كل التغييرات تُلغى', 'all the changes are cancelled'), B('الخطوات الأولى تُحفظ وحدها', 'only the first steps are saved'), B('الخطوة تُحذف وحدها', 'only that step is deleted'), B('قاعدة البيانات تُحذف', 'the database is deleted')], B('الفكرة كلها: إما كل الخطوات وإما لا شيء منها.', 'That is the full idea: all of the steps, or none of them.')),
    T(B('أكمل بكلمة واحدة: The order has ___ sent.', 'Complete with one word: The order has ___ sent.'), ['been'], B('بعد has في المجهول تأتي been ثم التصريف الثالث.', 'In the passive, been comes after has, and then the third form.')),
    T(B('أكمل بكلمة واحدة: The color can ___ changed later.', 'Complete with one word: The color can ___ changed later.'), ['be'], B('بعد can تبقى be كما هي من دون أي تغيير: can be changed.', 'After can, the verb be stays as it is, with no change.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['The site', 'will be', 'stopped', 'for maintenance', 'on Friday.'], B('الشيء، ثم will be، ثم التصريف الثالث، ثم السبب، ثم الوقت.', 'The thing, will be, the third form, the reason, and then the time.'))
  ]
};
