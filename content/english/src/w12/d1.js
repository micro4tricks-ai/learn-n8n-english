const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أجزاء الإيميل الخمسة', 'The five parts of an email'),
  goal: B('تكتب إيميلاً كاملاً من خمسة أجزاء: موضوع محدد، وتحية، وغرض في أول سطر، وتفاصيل قصيرة، وخاتمة.', 'Write a full email in five parts: a specific subject, a greeting, the purpose in the first line, short details, and a closing.'),
  learn: [
    L(B('خمسة أجزاء دائماً', 'Always five parts'),
      B('1. **Subject**: المحتوى والمطلوب.\n2. **Greeting**: Hi Sara,\n3. **Purpose**: لماذا تكتب، في أول سطر.\n4. **Details**: ما يحتاجه القارئ فقط، ثم المطلوب منه.\n5. **Closing**: Best regards, ثم اسمك.\n\nالقارئ مشغول. إذا قرأ الموضوع وأول سطر فقط، فيجب أن يعرف ما تريد.', '1. **Subject**: the topic and the request.\n2. **Greeting**: Hi Sara,\n3. **Purpose**: why you are writing, in the first line.\n4. **Details**: only what the reader needs, and then the request.\n5. **Closing**: Best regards, and your name.\n\nThe reader is busy. If they read only the subject and the first line, they should know what you want.'),
      "Hi Sara,\n\nI'm writing to ask about invoice 1042. Could you check if it was paid?\n\nBest regards,\nKarim",
      B('لا تبدأ بقصة طويلة ثم تضع الطلب في آخر سطر. كثيرون لن يصلوا إليه.', 'Do not start with a long story and put the request in the last line. Many people will never get to it.')),
    L(B('سطر الموضوع: محتوى + مطلوب', 'The subject line: topic + request'),
      B('- ✗ Hello\n- ✗ Question\n- ✗ URGENT!!!\n- ✓ **Question about invoice 1042**\n- ✓ **Action needed: approve the budget by Friday**\n- ✓ **Update: the release moves to 12 October**\n\nكلمات بداية مفيدة: Question، Request، Update، Reminder، Action needed.\n\nالموضوع عنوان لا جملة، فلا نقطة في آخره.', '- ✗ Hello\n- ✗ Question\n- ✗ URGENT!!!\n- ✓ **Question about invoice 1042**\n- ✓ **Action needed: approve the budget by Friday**\n- ✓ **Update: the release moves to 12 October**\n\nUseful first words: Question, Request, Update, Reminder, Action needed.\n\nA subject is a title and not a sentence, so it has no full stop.'),
      'Request: access to the test server for two days',
      B('موضوع جديد يحتاج إلى إيميل جديد. لا ترد على إيميل قديم عن شيء آخر.', 'A new topic needs a new email. Do not reply to an old email about something else.')),
    L(B('التحية: من هو القارئ؟', 'The greeting: who is the reader?'),
      B('- زميل أو عميل تعرفه: **Hi Omar,**\n- أول مرة أو رسمي: **Dear Ms Hassan,** أو **Dear Omar Hassan,**\n- مجموعة: **Hi all,** أو **Hello everyone,**\n- لا تعرف الاسم: **Hello,** أو **Dear support team,**\n\nبعد Mr و Ms يأتي اسم العائلة، لا الاسم الأول.\n\nبعد التحية فاصلة، ثم سطر جديد يبدأ بحرف كبير.', '- a person you know: **Hi Omar,**\n- the first time, or formal: **Dear Ms Hassan,** or **Dear Omar Hassan,**\n- a group: **Hi all,** or **Hello everyone,**\n- you do not know the name: **Hello,** or **Dear support team,**\n\nAfter Mr and Ms we use the family name, and not the first name.\n\nPut a comma after the greeting. The next line starts with a capital letter.'),
      "Dear Ms Hassan,\n\nThank you for your message.",
      B('لا تعرف هل القارئ رجل أم امرأة؟ اكتب الاسم الكامل بلا Mr أو Ms: Dear Noor Adel,', 'You are not sure about Mr or Ms? Write the full name without a title: Dear Noor Adel,')),
    L(B('الغرض والمرفقات', 'The purpose and the attachments'),
      B("أول سطر:\n- **I'm writing to** ask about the price.\n- **I'm writing about** your order.\n\nبعد to فعل، وبعد about اسم.\n\nالملفات:\n- **I've attached** the invoice.\n- **Please find attached** the invoice. (أكثر رسمية)\n- **The invoice is attached.**", "The first line:\n- **I'm writing to** ask about the price.\n- **I'm writing about** your order.\n\nUse a verb after to, and a noun after about.\n\nFiles:\n- **I've attached** the invoice.\n- **Please find attached** the invoice. (more formal)\n- **The invoice is attached.**"),
      "I'm writing to send you the report for May. I've attached it as a PDF file.",
      B('أرفق الملف أولاً ثم اكتب النص. هكذا لن ترسل إيميلاً يقول attached بلا ملف.', 'Attach the file first, and then write the text. This way you will not send an email that says attached with no file.')),
    L(B('الخاتمة، و To و Cc و Bcc', 'The closing, and To, Cc and Bcc'),
      B('**الخاتمة**: Best regards, أو Kind regards, للعمل. و Thanks, لزميل. و Yours sincerely, للرسمي جداً.\n\n**المستلمون**:\n- **To**: من تطلب منه شيئاً.\n- **Cc**: من يحتاج أن يعرف فقط. الكل يراه.\n- **Bcc**: نسخة مخفية. لا يرى الباقون العنوان.\n\nإيميل لعملاء كثيرين لا يعرف بعضهم بعضاً؟ ضع عناوينهم في **Bcc**، وإلا كشفت عناوينهم للجميع.', '**The closing**: Best regards, or Kind regards, for work. Thanks, for a colleague. Yours sincerely, for a very formal email.\n\n**Who gets it**:\n- **To**: the people who should do something.\n- **Cc**: the people who only need to know. Everybody can see them.\n- **Bcc**: a hidden copy. The others cannot see the address.\n\nOne email to many clients who do not know each other? Put them in **Bcc**. If not, you show their addresses to everybody.'),
      'Kind regards,\nKarim Adel\nWeb developer',
      B('علامة تعجب واحدة في الإيميل كله تكفي، وغالباً لا تحتاج إلى أيّ واحدة.', 'One exclamation mark in a full email is enough, and often you need none.'))
  ],
  practice: [
    P('أصلح سطور الموضوع: "Hi" / "Problem!!!" / "File" / "Meeting"', 'Make these subject lines better: "Hi" / "Problem!!!" / "File" / "Meeting"',
      'مثل: Question about the May report / The login page shows error 500 / Request: the signed contract / Can we move the meeting to Tuesday?', 'Like: Question about the May report / The login page shows error 500 / Request: the signed contract / Can we move the meeting to Tuesday?'),
    P('اختر التحية: زميل اسمه Omar / عميل جديد اسمه Noor Adel / الفريق كله / فريق دعم لا تعرف أسماءهم.', 'Choose a greeting: a colleague, Omar / a new client, Noor Adel / the full team / a support team with no names.',
      'Hi Omar, / Dear Noor Adel, / Hi all, / Dear support team,', 'Hi Omar, / Dear Noor Adel, / Hi all, / Dear support team,'),
    P("أكمل بـ to أو about: I'm writing ___ your order. / I'm writing ___ confirm the date. / I'm writing ___ ask for a copy.", "Complete with to or about: I'm writing ___ your order. / I'm writing ___ confirm the date. / I'm writing ___ ask for a copy.",
      'about / to / to', 'about / to / to'),
    P('To أم Cc أم Bcc؟ مديرك يريد أن يعرف فقط / العميل الذي يجب أن يرد / 60 عميلاً في إعلان واحد.', 'To, Cc or Bcc? Your manager only wants to know / the client who should answer / 60 clients in one announcement.',
      'Cc / To / Bcc', 'Cc / To / Bcc'),
    P('اكتب إيميلاً من خمسة أجزاء ترسل فيه ملفاً إلى عميل. لا أكثر من 60 كلمة.', 'Write an email in five parts that sends a file to a client. Use 60 words or fewer.',
      "مثل: Subject: Your May report\nHi Noor,\nI'm writing to send you the report for May. I've attached it as a PDF file. Could you check the totals by Thursday?\nBest regards,\nKarim", "Like: Subject: Your May report\nHi Noor,\nI'm writing to send you the report for May. I've attached it as a PDF file. Could you check the totals by Thursday?\nBest regards,\nKarim"),
    P('افتح آخر خمس رسائل أرسلتها. كم موضوعاً منها يقول المطلوب؟ أعد كتابة أضعفها بالإنجليزية.', 'Open the last five emails that you sent. How many subjects say what you wanted? Write the weakest one again in English.',
      'الموضوع الجيد تفهمه بعد شهر من دون فتح الرسالة.', 'You can understand a good subject a month later, and you do not need to open the email.')
  ],
  code: [
    { u: B('إيميل عمل قصير', 'A short work email'), p: "Subject: ___\n\nHi ___,\n\nI'm writing to ___.\n___\nCould you ___ by ___?\n\nBest regards,\n___" },
    { u: B('إرسال ملف', 'Sending a file'), p: "I've attached ___.\nPlease let me know if you have any questions." }
  ],
  words: [
    W('subject line', 'سطر الموضوع', 'the title of an email', 'Write a clear subject line.'),
    W('recipient', 'المستلم', 'the person who gets an email', 'Check the recipient before you send it.'),
    W('cc', 'نسخة ظاهرة', 'to send a copy that everybody can see', 'Please cc my manager.'),
    W('bcc', 'نسخة مخفية', 'a hidden copy of an email', 'Put the clients in bcc.'),
    W('attachment', 'مرفق', 'a file that you send with an email', 'I cannot open the attachment.'),
    W('greeting', 'تحية', 'the first words, like Hi or Dear', 'The greeting ends with a comma.'),
    W('sign-off', 'خاتمة الرسالة', 'the last words before your name', 'Best regards is a safe sign-off.'),
    W('regards', 'تحيات', 'a polite word at the end of an email', 'Kind regards, Karim')
  ],
  drills: [
    FIX("I'm writing for ask about the invoice.", ["I'm writing to ask about the invoice.", 'I am writing to ask about the invoice.'], [B('قبل الفعل نستخدم to للغرض، لا for.', 'Before a verb we use to for the purpose, and not for.')]),
    FIX('Dear Mr Omar Please find the report attached', ['Dear Omar, Please find the report attached.', 'Dear Omar, Please find attached the report.'], [B('Omar اسم أول، فلا نضع قبله Mr.', 'Omar is a first name, so take Mr away.'), B('بعد التحية فاصلة، وفي آخر الجملة نقطة.', 'You need a comma after the greeting and a full stop at the end.')], { strict: 1 }),
    WRITE('اكتب بالإنجليزية: لقد أرفقت الفاتورة. ابدأ بـ I واستخدم attached.', 'Tell the reader that the invoice is with this email. Start with I, and use attached.', ["I've attached the invoice.", 'I have attached the invoice.', 'I attached the invoice.'],
      [B("I've ثم attached ثم اسم الملف.", "I've, then attached, and then the name of the file.")]),
    SAY("I'm writing to ask about your order."),
    FREE('اكتب إيميلاً قصيراً لعميل: تحية بـ Hi أو Dear مع فاصلة، وأول جملة بـ I\'m writing to أو I\'m writing about، وطلب بـ Could you، وخاتمة بـ regards.', "Write a short email to a client: a greeting with Hi or Dear and a comma, a first sentence with I'm writing to or I'm writing about, a request with Could you, and a closing with regards.",
      "Hi Noor,\nI'm writing to send you the report for May. Could you check the totals by Thursday?\nBest regards,\nKarim",
      [RU('^(hi|dear|hello)\\b[^,.!?]{2,40},', 'تحية ثم فاصلة', 'a greeting and a comma'), RU("\\bi('m| am) writing (to|about) \\w+", "`I'm writing to` أو `I'm writing about`", "`I'm writing to` or `I'm writing about`"), RU('\\bcould you\\b[^.!?]*\\?', 'طلب بـ `Could you … ?`', 'a request with `Could you … ?`'), RU('\\bregards,', 'خاتمة فيها `regards,`', 'a closing with `regards,`')],
      ["Hi Noor,\nI'm writing to send you the report. Check the totals.\nBest regards,\nKarim", "Hi Noor,\nI'm writing for the report. Could you check the totals?\nBest regards,\nKarim"],
      [B('القالب الأول في قسم الكود فيه الأجزاء كلها.', 'The first pattern in the code section has all the parts.')])
  ],
  read: [
    R('UNC Writing Center — Effective email communication', 'https://writingcenter.unc.edu/tips-and-tools/effective-e-mail-communication/', 'اقرأ أقسام Subject Lines و Greetings and Sign-offs و Cc: and Bcc:.', 'Read the parts Subject Lines, Greetings and Sign-offs, and Cc: and Bcc:.'),
    R('Purdue OWL — Email etiquette', 'https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html', 'اقرأ القواعد، واختر ثلاثاً لا تتبعها الآن.', 'Read the rules, and choose three that you do not follow now.'),
    R('Gmail Help — Send or unsend Gmail messages', 'https://support.google.com/mail/answer/2819488', 'ابحث عن قسم المستلمين، وعن طريقة التراجع عن الإرسال.', 'Look for the part about recipients, and for the way to unsend a message.')
  ],
  challenge: B('اكتب إيميلاً حقيقياً تحتاج إلى إرساله هذا الأسبوع. اعرض على شخص الموضوع وأول سطر فقط، واسأله: ماذا أريد؟', 'Write a real email that you need to send this week. Show a person only the subject and the first line, and ask: what do I want?'),
  quiz: [
    Q(B('أفضل سطر موضوع:', 'The best subject line is:'), ['Request: VPN access for a new laptop', 'Hello, I have one question for you today', 'IMPORTANT!!!', 'Laptop'], B('يقول المحتوى والمطلوب معاً قبل فتح الرسالة.', 'It gives the topic and the request before the email is open.')),
    Q(B("I'm writing ___ your order from Monday.", "I'm writing ___ your order from Monday."), ['about', 'to', 'for to', 'at'], B('بعدها اسم (your order)، فنستخدم about. و to تأتي قبل فعل.', 'A noun comes next, so we use about. We use to before a verb.')),
    Q(B('شخص اسمه Omar Hassan. التحية الرسمية:', 'The person is Omar Hassan. The formal greeting is:'), ['Dear Mr Hassan,', 'Dear Mr Omar,', 'Hey Hassan!', 'Dear Sir Omar Hassan the manager,'], B('بعد Mr يأتي اسم العائلة، وليس الاسم الأول.', 'After Mr we use the family name, and not the first name.')),
    Q(B('إعلان إلى 60 عميلاً لا يعرف بعضهم بعضاً. أين تضع العناوين؟', 'You send news to 60 clients who do not know each other. Where do the addresses go?'), ['Bcc', 'Cc', 'To', 'Subject'], B('هكذا لا يرى أيّ عميل عناوين الباقين، فتحمي خصوصيتهم.', 'This way no client can see the other addresses, and you protect them.')),
    Q(B('مديرك يحتاج أن يعرف فقط، ولا مطلوب منه شيء:', 'Your manager only needs to know, with nothing to do:'), ['Cc', 'To', 'Bcc', 'Reply'], B('To لمن عليه أن يفعل شيئاً، و Cc لمن يحتاج إلى العلم.', 'To is for people who must act, and Cc is for people who need to know.')),
    Q(B('أين تكتب ما تريده من القارئ؟', 'Where do you write what you want?'), [B('في أول الرسالة', 'near the start'), B('بعد القصة كلها في آخر سطر', 'after the full story, in the last line'), B('في التوقيع', 'under your name'), B('في رسالة ثانية', 'in a second email')], B('كثير من القراء يقرؤون أول سطرين ثم يقررون ماذا يفعلون.', 'Many readers look at the first two lines and then decide what to do.')),
    T(B('أكمل بكلمة واحدة: Please find ___ the signed contract.', 'Complete with one word: Please find ___ the signed contract.'), ['attached'], B('عبارة ثابتة ورسمية لإرسال ملف مع الرسالة.', 'This is a fixed, formal phrase for a file that comes with the email.')),
    T(B('أكمل بكلمة واحدة: Kind ___, (خاتمة)', 'Complete with one word: Kind ___, (a closing)'), ['regards'], B('Kind regards و Best regards آمنتان في كل إيميل عمل.', 'Kind regards and Best regards are safe in every work email.')),
    O(B('رتّب الإيميل:', 'Put the email in order:'), ['Hi Sara,', "I'm writing to ask about invoice 1042.", 'Could you check if it was paid?', 'Best regards,', 'Karim'], B('تحية، ثم الغرض، ثم الطلب، ثم الخاتمة والاسم.', 'The greeting, the purpose, the request, and then the closing and the name.'))
  ]
};
