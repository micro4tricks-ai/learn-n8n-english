const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('let و allow و prevent: من يستطيع ماذا؟', 'let, allow, prevent: who can do what?'),
  goal: B('تصف الأذونات والحماية بأفعال صحيحة، وتكتب بلاغاً هادئاً عن مشكلة أمنية.', 'Describe permissions and protection with the right verbs, and write a calm message about a security problem.'),
  learn: [
    L(B('let و allow و enable', 'let, allow and enable'),
      B('المعنى واحد: يسمح أو يتيح. والشكل مختلف:\n- **let** + شخص + فعل **بلا to**: This page **lets you change** your password.\n- **allow** + شخص + **to**: This page **allows you to change** your password.\n- **enable** + شخص + **to**: The API **enables apps to read** the data.\n\nو let ثابتة في الماضي: Yesterday they **let** me see the report.', 'They all say that something is possible or permitted, but the form is different:\n- **let** + person + verb **with no to**: This page **lets you change** your password.\n- **allow** + person + **to**: This page **allows you to change** your password.\n- **enable** + person + **to**: The API **enables apps to read** the data.\n\nlet does not change in the past: Yesterday they **let** me see the report.'),
      'The app lets you save your work.\nThe app allows you to save your work.',
      B('"allows to save" ناقصة: ضع الشخص بينهما: allows **you** to save.', '"allows to save" is not complete. Put the person in the middle: allows **you** to save.')),
    L(B('prevent و stop و block', 'prevent, stop and block'),
      B('- **prevent** + شيء + **from** + ing: The rule **prevents users from deleting** orders.\n- **stop** + شيء + **from** + ing: It **stops bots from sending** spam.\n- **block** + شيء: The firewall **blocks** this address.\n- **protect** + شيء + **from**: A strong password **protects** your account **from** attackers.', '- **prevent** + thing + **from** + ing: The rule **prevents users from deleting** orders.\n- **stop** + thing + **from** + ing: It **stops bots from sending** spam.\n- **block** + thing: The firewall **blocks** this address.\n- **protect** + thing + **from**: A strong password **protects** your account **from** attackers.'),
      'Two-step sign-in prevents strangers from opening your account.',
      B('بعد from يأتي الفعل بـ ing: from deleting، وليس from delete.', 'After from the verb takes ing: from deleting, not "from delete".')),
    L(B('صف الأدوار والأذونات', 'Describe roles and permissions'),
      B('- **be allowed to** مسموح له: Editors **are allowed to** change pages.\n- **not be allowed to** ممنوع: Guests **aren\'t allowed to** download files.\n- **have access to** يصل إلى: The support team **has access to** the orders, but not to the cards.\n- **only**: **Only** admins can delete users.\n\n**least privilege**: كل شخص أو خدمة تأخذ **أقل إذن يكفي** لعملها.', '- **be allowed to**: Editors **are allowed to** change pages.\n- **not be allowed to**: Guests **aren\'t allowed to** download files.\n- **have access to**: The support team **has access to** the orders, but not to the cards.\n- **only**: **Only** admins can delete users.\n\n**least privilege**: every person or service gets **the smallest permission that is enough** for the job.'),
      'This key is only allowed to read data. It cannot delete anything.',
      B('مكان only يغيّر المعنى: Only admins can delete (لا أحد غيرهم). Admins can only delete (لا يفعلون غير ذلك).', 'The place of only changes the meaning: Only admins can delete (nobody else can). Admins can only delete (they can do nothing else).')),
    L(B('كلمات الأمان الأساسية', 'The basic words of security'),
      B('- **hash**: كلمة المرور تُحوَّل إلى نص لا يمكن إرجاعه. Passwords are **hashed**, not saved as text.\n- **encrypt**: يُخفى النص، ويُقرأ بالمفتاح فقط. الفرق: encrypt يمكن فكّه بالمفتاح، أما hash فلا.\n- **sanitize**: ينظّف ما يكتبه المستخدم قبل استخدامه.\n- **vulnerability**: ثغرة يمكن أن يستغلها أحد.\n- **SQL injection**: يكتب المهاجم أمر قاعدة بيانات في خانة عادية، والبرنامج ينفذه.', '- **hash**: a password is changed into text that cannot be changed back. Passwords are **hashed**, not saved as text.\n- **encrypt**: the text is hidden, and you need a key to read it. The difference: with the key you can open encrypted text, but nobody can open a hash.\n- **sanitize**: to clean what a user types before you use it.\n- **vulnerability**: a weak point that somebody can use.\n- **SQL injection**: an attacker types a database command in a normal field, and the program runs it.'),
      'User input is never put directly in a query.\nThe card number is encrypted.',
      B('أهم حماية من SQL injection ليست التنظيف وحده، بل إرسال القيم منفصلة عن الأمر (parameterized queries).', 'Cleaning alone is not the best protection from SQL injection. Send the values separately from the command (parameterized queries).')),
    L(B('بلّغ عن مشكلة أمنية بهدوء', 'Report a security problem calmly'),
      B('1. **ماذا رأيت**: I think our API key **has been leaked**. It **was posted** in a public page.\n2. **متى وأين**: I found it at 10:20 in ___.\n3. **ماذا فعلت**: I\'ve already **replaced** the key.\n4. **المطلوب**: Please **check** the logs since yesterday.\n\nولا تضع المفتاح نفسه في الرسالة أبداً.', '1. **what you saw**: I think our API key **has been leaked**. It **was posted** on a public page.\n2. **when and where**: I found it at 10:20 in ___.\n3. **what you did**: I\'ve already **replaced** the key.\n4. **what you need**: Please **check** the logs since yesterday.\n\nNever put the key itself in the message.'),
      "I think our API key has been leaked. I've already replaced it. Please check the logs since yesterday.",
      B('حذف المفتاح من الصفحة لا يكفي، فربما نسخه أحد. المفتاح نفسه يجب أن يُستبدل.', 'It is not enough to delete the key from the page. Maybe somebody copied it, so the key itself must be replaced.'))
  ],
  practice: [
    P('أكمل بـ let أو allow أو prevent بالشكل الصحيح: The button ___ you to print. / This page ___ you see your orders. / The lock ___ people from entering.', 'Complete with let, allow or prevent in the right form: The button ___ you to print. / This page ___ you see your orders. / The lock ___ people from entering.',
      'allows / lets / prevents', 'allows / lets / prevents'),
    P('اكتب 4 جمل عن أدوار في موقع متجر: admin و editor و customer و guest. من يستطيع ماذا؟', 'Write 4 sentences about the roles in an online shop: admin, editor, customer and guest. Who can do what?',
      "مثل: Only admins can delete users. Editors are allowed to change prices. Customers have access to their own orders. Guests aren't allowed to write reviews.", "Like: Only admins can delete users. Editors are allowed to change prices. Customers have access to their own orders. Guests aren't allowed to write reviews."),
    P('hash أم encrypt؟ كلمات مرور المستخدمين / رقم هاتف نحتاج إلى قراءته لاحقاً / ملف يفتحه من معه المفتاح', 'hash or encrypt? User passwords / a phone number that we need to read later / a file that opens with a key',
      'hash / encrypt / encrypt', 'hash / encrypt / encrypt'),
    P('طبّق least privilege: برنامج يقرأ الطلبات ليصنع تقريراً، وعنده الآن إذن بالقراءة والتعديل والحذف. اكتب جملتين.', 'Use least privilege: a program reads orders to make a report, and now it can read, change and delete. Write two sentences.',
      "مثل: The program only needs to read the orders. It shouldn't be allowed to change or delete them.", "Like: The program only needs to read the orders. It shouldn't be allowed to change or delete them."),
    P('اكتب رسالة لفريقك: وجدت كلمة مرور قاعدة البيانات في ملف مشترك. لا تكتب كلمة المرور.', 'Write to your team: you found the database password in a shared file. Do not write the password.',
      "مثل: I found our database password in a shared file at 9:15. I've removed it from the file. The password must be changed today. Please check who opened the file.", "Like: I found our database password in a shared file at 9:15. I've removed it from the file. The password must be changed today. Please check who opened the file."),
    P('افتح أذونات تطبيق في هاتفك، وقل بصوتك: ما المسموح له؟ وهل يحتاج إليه فعلاً؟', 'Open the permissions of an app on your phone and say what it is allowed to do. Does it really need that?',
      "مثل: This app has access to my photos and my location. It doesn't need my location, so I've turned it off.", "Like: This app has access to my photos and my location. It doesn't need my location, so I've turned it off.")
  ],
  code: [
    { u: B('جدول أدوار في جمل', 'Roles in sentences'), p: 'Only ___ can ___.\n___ are allowed to ___.\n___ aren\'t allowed to ___.\n___ have access to ___, but not to ___.' },
    { u: B('بلاغ أمني', 'A security message'), p: "I think ___ has been leaked. I found it at ___ in ___.\nI've already ___.\nPlease ___." }
  ],
  words: [
    W('vulnerability', 'ثغرة', 'a weak point that an attacker can use', 'The update fixes a vulnerability.'),
    W('hash', 'نص ناتج لا يمكن إرجاعه', 'text made from other text that cannot be changed back', 'We save a hash of the password.'),
    W('sanitize', 'ينظّف المدخلات', 'to clean what a user types', 'Sanitize the name before you show it.'),
    W('SQL injection', 'هجوم بأوامر قاعدة بيانات في خانة عادية', 'an attack that puts database commands in a normal field', 'This form is open to SQL injection.'),
    W('leak', 'تسريب؛ يتسرّب', 'when secret data gets out', 'The leak was found on Sunday.'),
    W('least privilege', 'أقل إذن يكفي', 'only the permissions that are needed', 'Follow the rule of least privilege.'),
    W('attacker', 'مهاجم', 'a person who tries to break into a system', 'The attacker used an old password.'),
    W('encrypt', 'يشفّر', 'to hide text so that only a key can open it', 'The app encrypts your messages.')
  ],
  drills: [
    FIX('This page allows to change your password.', ['This page allows you to change your password.', 'This page lets you change your password.'], [B('من المسموح له؟ ضع الشخص بعد allows.', 'Who is allowed? Put the person after allows.')]),
    FIX('The rule prevents users from delete orders.', ['The rule prevents users from deleting orders.'], [B('ما شكل الفعل بعد from؟', 'Which form of the verb comes after from?')]),
    WRITE('قل إن المديرين وحدهم يستطيعون حذف المستخدمين. ابدأ بـ Only admins واستخدم can.', 'Say that nobody can delete users except admins. Start with Only admins and use can.', ['Only admins can delete users.', 'Only admins can delete the users.'],
      [B('Only admins ثم can ثم الفعل بلا to.', 'Only admins, then can, and then the verb with no to.')]),
    SAY('The passwords are hashed and the card numbers are encrypted.'),
    FREE('بلّغ فريقك أن مفتاح API تسرّب، في 3 جمل أو أكثر: has been leaked، ثم ما فعلته بـ I\'ve، ثم طلب بـ Please. لا تكتب أي مفتاح.', "Tell your team that an API key is no longer secret, in 3 sentences or more: has been leaked, what you did with I've, and a request with Please. Do not write any key.",
      "I think our API key has been leaked. I found it at 10:20 on a public page. I've already replaced it. Please check the logs since yesterday.",
      [SENT(3), RU('\\bhas been leaked\\b', '`has been leaked`', '`has been leaked`'), RU("\\b(i've|i have) (already |just )?\\w+", "ما فعلته بـ `I've`", "what you did, with `I've`"), RU('\\bplease \\w+', 'طلب بـ `Please`', 'a request with `Please`')],
      ["Our API key is leaked. I've already replaced it. Please check the logs.", 'Our API key has been leaked. I replaced it. Please check the logs.'],
      [B('القالب الثاني في قسم الكود: ماذا حدث، ثم ماذا فعلت، ثم المطلوب.', 'The second pattern in the code section: what happened, what you did, and what you need.')])
  ],
  read: [
    R('OWASP — SQL Injection', 'https://owasp.org/www-community/attacks/SQL_Injection', 'اقرأ قسم Overview فقط، وابحث عن allow و can.', 'Read only the Overview, and look for the words allow and can.'),
    R('OWASP — Password storage', 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html', 'اقرأ الجزء الذي يقارن بين hashing و encryption.', 'Read the part that compares hashing and encryption.'),
    R('OWASP — Top Ten', 'https://owasp.org/www-project-top-ten/', 'اقرأ أسماء المخاطر فقط. كم كلمة منها تعرف الآن؟', 'Read only the names of the risks. How many of the words do you know now?')
  ],
  challenge: B('اكتب جدول أذونات لمشروع عندك: كل دور في سطر، وثلاث جمل بـ allowed to و only و have access to. ثم اسأل: هل يوجد إذن زائد؟', 'Write the permissions of a project of yours: one line for each role, and three sentences with allowed to, only and have access to. Then ask: is any permission too big?'),
  quiz: [
    Q(B('This tool lets you ___ large files.', 'This tool lets you ___ large files.'), ['send', 'to send', 'sending', 'sent'], B('بعد let والشخص يأتي الفعل بلا to: lets you send.', 'After let and the person, the verb has no to: lets you send.')),
    Q(B('The admin allowed me ___ the report.', 'The admin allowed me ___ the report.'), ['to see', 'see', 'seeing', 'from seeing'], B('allow ثم الشخص ثم to والفعل: allowed me to see.', 'allow, the person, and then to with the verb: allowed me to see.')),
    Q(B('Two-step sign-in prevents strangers ___ your account.', 'Two-step sign-in prevents strangers ___ your account.'), ['from opening', 'to open', 'open', 'from open'], B('prevent ثم الشخص ثم from والفعل بـ ing: from opening.', 'prevent, the person, and then from with an ing verb.')),
    Q(B('كيف نحفظ كلمات مرور المستخدمين؟', 'How do we store the passwords of users?'), [B('كـ hash لا يمكن إرجاعه', 'as a hash that cannot be changed back'), B('كنص عادي في جدول المستخدمين', 'as normal text in the users table'), B('في ملف مشترك', 'in a shared file'), B('في رسالة بريد', 'in an email')], B('إذا تسرّبت قاعدة البيانات فلا تظهر كلمات المرور نفسها.', 'If the database is leaked, the passwords themselves are not there.')),
    Q(B('ما معنى least privilege؟', 'What does least privilege mean?'), [B('كل واحد يأخذ أقل إذن يكفي لعمله', 'everyone gets the smallest permission that is enough'), B('كل الموظفين لهم الأذونات نفسها دائماً', 'all workers always have the same permissions'), B('المدير بلا أذونات', 'the manager has no permissions'), B('لا أحد يدخل النظام', 'nobody can open the system')], B('إذا سُرق حساب واحد فإن الضرر يبقى صغيراً ومحدوداً.', 'If one account is stolen, the damage stays small.')),
    Q(B('وجدت مفتاح API في صفحة عامة. ما أهم خطوة؟', 'You find your API key on a public page. What is the most important step?'), [B('استبدال المفتاح بآخر جديد', 'replace it with a new key'), B('حذف الصفحة فقط ونسيان الأمر', 'only delete the page and forget it'), B('إرسال المفتاح إلى الفريق', 'send the key to the team'), B('الانتظار أسبوعاً', 'wait for a week')], B('ربما نسخه أحد قبل الحذف، فالمفتاح القديم لم يعد آمناً.', 'Maybe somebody copied it before, so the old key is not safe any more.')),
    T(B('أكمل بكلمة واحدة: Guests are not allowed ___ download files.', 'Complete with one word: Guests are not allowed ___ download files.'), ['to'], B('العبارة be allowed to ثم الفعل من دون أي إضافة.', 'The phrase is be allowed to, and then the verb with no ending.')),
    T(B('أكمل بكلمة واحدة: The support team has access ___ the orders.', 'Complete with one word: The support team has access ___ the orders.'), ['to'], B('access اسم يأتي معه to دائماً: have access to.', 'The noun access always goes with to: have access to.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['The firewall', 'prevents', 'attackers', 'from', 'reaching the database.'], B('الفاعل، ثم prevents، ثم من نمنعه، ثم from والفعل بـ ing.', 'The subject, prevents, the people, and then from with an ing verb.'))
  ]
};
