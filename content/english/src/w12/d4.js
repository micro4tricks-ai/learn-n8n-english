const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أول رسالة، والنبرة المناسبة', 'The first message and the right tone'),
  goal: B('تكتب لشخص لا يعرفك رسالة قصيرة تستحق الرد، وتختار بين الرسمي والعادي، وتعلن تغييراً للعملاء بلغة يفهمونها.', 'Write a short message to a person who does not know you, choose between formal and informal, and announce a change to clients in words that they understand.'),
  learn: [
    L(B('رسمي أم عادي؟', 'Formal or informal?'),
      B("| عادي | رسمي |\n|---|---|\n| Hi | Dear |\n| I want | I would like |\n| get | receive |\n| ask for | request |\n| Sorry about | We apologize for |\n| Thanks | Thank you |\n| can't | cannot |\n\nفي أغلب شركات البرمجة اليوم: **مهذب وبسيط**. الرسمي للعقود، والشكاوى، وأول رسالة إلى جهة كبيرة.\n\nلا تعرف الدرجة؟ ابدأ رسمياً قليلاً، ثم اتبع أسلوب ردهم.", "| Informal | Formal |\n|---|---|\n| Hi | Dear |\n| I want | I would like |\n| get | receive |\n| ask for | request |\n| Sorry about | We apologize for |\n| Thanks | Thank you |\n| can't | cannot |\n\nMost software teams today write in a **polite and simple** way. Formal is for contracts, complaints, and a first message to a big organization.\n\nNot sure? Start a little formal, and then follow the style of their reply."),
      'I would like to receive a copy of the contract.',
      B('لا تخلط: Dear Mr Hassan, what\'s up? الدرجة نفسها من أول الرسالة إلى آخرها.', "Do not mix them: Dear Mr Hassan, what's up? Keep one level from the first line to the last.")),
    L(B('would like: طلب ناعم', 'would like: a soft want'),
      B("- ✗ I want a meeting.\n- ✓ **I'd like** a meeting. (اسم)\n- ✓ **I'd like to** book a meeting. (to + فعل)\n- ✓ **We'd like you to** test it. (شخص + to + فعل)\n- **Would you like** a demo?\n\nI'd هنا اختصار I would.\n\nلا تخلط بين I like tea (أحبه دائماً) و I'd like tea (أريده الآن).", "- ✗ I want a meeting.\n- ✓ **I'd like** a meeting. (a noun)\n- ✓ **I'd like to** book a meeting. (to + verb)\n- ✓ **We'd like you to** test it. (a person + to + verb)\n- **Would you like** a demo?\n\nHere I'd is short for I would.\n\nI like tea (always) is different from I'd like tea (now)."),
      "I'd like to show you a short demo. Would you like to see it this week?",
      B("✗ I'd like that you test it. الصحيح: I'd like you to test it.", "✗ I'd like that you test it. The correct form: I'd like you to test it.")),
    L(B('أول رسالة لشخص لا يعرفك', 'The first message to a person who does not know you'),
      B("خمسة أسطر لا أكثر:\n1. **من أنت**: My name is Karim, and I build booking systems for clinics.\n2. **لماذا هو بالذات**: I saw that your clinic takes bookings by phone.\n3. **ما الفائدة له**: A form could save your team some calls.\n4. **طلب صغير**: Could we have a ten-minute call next week?\n5. **مخرج سهل**: If this isn't useful now, no problem.\n\nلا تخترع أرقاماً ولا عملاء. اذكر ما فعلته حقاً، ولو كان مشروعاً واحداً.", "Five lines and no more:\n1. **who you are**: My name is Karim, and I build booking systems for clinics.\n2. **why this person**: I saw that your clinic takes bookings by phone.\n3. **what they get**: A form could save your team some calls.\n4. **a small request**: Could we have a ten-minute call next week?\n5. **an easy way out**: If this isn't useful now, no problem.\n\nDo not make up numbers or clients. Say what you really did, even if it is one project."),
      'My name is Karim, and I build booking systems for clinics. I saw that your clinic takes bookings by phone.',
      B('الرسالة نفسها إلى 200 شخص ليست أول رسالة، بل إزعاج. وفي دول كثيرة لها قوانين.', 'The same message to 200 people is not a first message. It is spam, and many countries have laws about it.')),
    L(B('إعلان تغيير للعملاء', 'Announcing a change to clients'),
      B("العميل يسأل ثلاثة أسئلة:\n1. **ماذا تغيّر؟** You can now download your invoices as PDF files.\n2. **متى؟** The change will be live on 5 May.\n3. **ماذا أفعل أنا؟** You don't need to do anything.\n\nاكتب ما يراه هو، لا ما فعلته أنت:\n- ✗ We refactored the export module.\n- ✓ Exports are faster now.\n\nإذا كانت هناك مدة توقف فاذكرها بالساعة والمنطقة الزمنية.", "A client has three questions:\n1. **What changed?** You can now download your invoices as PDF files.\n2. **When?** The change will be live on 5 May.\n3. **What should I do?** You don't need to do anything.\n\nWrite what they see, and not what you did:\n- ✗ We refactored the export module.\n- ✓ Exports are faster now.\n\nIf the service will be down, give the hours and the time zone."),
      "The site will be down on Friday from 1 a.m. to 3 a.m. (Cairo time). You don't need to do anything.",
      B('We are excited to announce… لا تقول شيئاً. ابدأ بالخبر نفسه.', 'We are excited to announce… says nothing. Start with the news.')),
    L(B('ما لا يُكتب في إيميل', 'What does not go in an email'),
      B("الإيميل يُعاد إرساله ويبقى سنوات. لا تكتب فيه:\n- كلمات مرور أو مفاتيح: استخدم مدير كلمات المرور.\n- رأياً في شخص لن تقوله أمامه.\n- بيانات عميل لشخص لا يحتاج إليها.\n\nوإيميل يطلب منك مالاً أو كلمة مرور **بسرعة**؟ افحص العنوان الكامل للمرسل، ثم اتصل بالشخص على رقم تعرفه أنت، لا الرقم المكتوب في الرسالة.", "An email can be forwarded, and it stays for years. Do not write:\n- passwords or keys: use a password manager.\n- an opinion about a person that you would not say to them.\n- client data to a person who does not need it.\n\nAn email asks you for money or a password, **quickly**? Check the full address of the sender. Then call the person on a number that you already know, and not the number in the email."),
      "I can't send the password by email. I'll share it in our password manager.",
      B('كلمة confidential في الموضوع لا تحمي شيئاً. الحماية أن لا ترسل السر أصلاً.', 'The word confidential in a subject line does not protect anything. The real protection is not to send the secret.'))
  ],
  practice: [
    P('حوّل إلى الرسمي: Hi, I want to get the price list. Thanks!', 'Make it formal: Hi, I want to get the price list. Thanks!',
      'Dear …, I would like to receive the price list. Thank you.', 'Dear …, I would like to receive the price list. Thank you.'),
    P('حوّل إلى العادي لزميل: I would like to request your assistance regarding the report.', 'Make it informal for a colleague: I would like to request your assistance regarding the report.',
      'Can you help me with the report?', 'Can you help me with the report?'),
    P("أصلح: I'd like that you call me. / I'd like book a room. / Would you like seeing it?", "Correct these: I'd like that you call me. / I'd like book a room. / Would you like seeing it?",
      "I'd like you to call me. / I'd like to book a room. / Would you like to see it?", "I'd like you to call me. / I'd like to book a room. / Would you like to see it?"),
    P('اكتب للعميل: We fixed a race condition in the payment service.', 'Write this for a client: We fixed a race condition in the payment service.',
      'مثل: Some payments were counted twice. This is fixed now, and you don\'t need to do anything. (إن كان هذا ما حدث فعلاً)', "Like: Some payments were counted twice. This is fixed now, and you don't need to do anything. (if that is really what happened)"),
    P('اكتب أول رسالة من خمسة أسطر إلى مكان حقيقي في مدينتك. لا تخترع أيّ رقم.', 'Write a first message in five lines to a real place in your city. Do not make up any number.',
      'مثل: My name is Karim, and I build simple websites. I saw that your bakery has no menu online. A one-page site could help new customers. Could we talk for ten minutes on Sunday? If this isn\'t useful now, no problem.', "Like: My name is Karim, and I build simple websites. I saw that your bakery has no menu online. A one-page site could help new customers. Could we talk for ten minutes on Sunday? If this isn't useful now, no problem."),
    P('وصلك من "المدير": "I\'m in a meeting. Buy 5 gift cards and send me the codes now." ما ثلاث علامات الخطر؟ وماذا تفعل؟', 'You get this from "your manager": "I\'m in a meeting. Buy 5 gift cards and send me the codes now." What are three signs of danger? What do you do?',
      'استعجال، وطلب مال أو أكواد، وسبب يمنعك من الاتصال. لا أرد، وأتصل بالمدير على رقمه المعروف.', 'It is in a hurry, it asks for money or codes, and it gives a reason not to call. I do not reply. I call my manager on the number that I know.')
  ],
  code: [
    { u: B('أول رسالة', 'A first message'), p: "My name is ___, and I ___.\nI saw that ___.\n___ could ___.\nCould we have a ten-minute call ___?\nIf this isn't useful now, no problem." },
    { u: B('إعلان للعملاء', 'News for clients'), p: "You can now ___.\nThe change will be live on ___.\nYou don't need to do anything." }
  ],
  words: [
    W('formal', 'رسمي', 'for serious or official situations', 'This letter is very formal.'),
    W('informal', 'غير رسمي', 'relaxed, for people you know', 'Hey is an informal greeting.'),
    W('introduce', 'يقدّم، يعرّف', 'to tell people who somebody is', 'Let me introduce my colleague Sara.'),
    W('reach out', 'يتواصل مع', 'to write to or call somebody', 'Feel free to reach out to me.'),
    W('contact details', 'بيانات الاتصال', 'your phone number, email and address', 'My contact details are below.'),
    W('on behalf of', 'نيابة عن', 'for another person or group', "I'm writing on behalf of the team."),
    W('confidential', 'سرّي', 'secret, only for some people', 'This price is confidential.'),
    W('policy', 'سياسة، قاعدة مكتوبة', 'the written rules of a company', 'Our refund policy is on the site.')
  ],
  drills: [
    FIX("I'd like that you test the new form.", ["I'd like you to test the new form.", 'I would like you to test the new form.'], [B('الشخص، ثم to، ثم الفعل.', 'The person, then to, and then the verb.')]),
    FIX('I want receive the contract, please.', ["I'd like to receive the contract, please.", 'I would like to receive the contract, please.', "I'd like to receive the contract.", 'I would like to receive the contract.'], [B("استخدم الشكل الأنعم من want، وبعده to.", 'Use the softer form of want, and then to.')]),
    WRITE("أخبر العميل بالإنجليزية أنه لا يحتاج إلى فعل أيّ شيء. ابدأ بـ You واستخدم need to do.", 'Tell the client that there is no work for them. Start with You, and use need to do.', ["You don't need to do anything.", 'You do not need to do anything.', "You don't need to do anything now."],
      [B("don't ثم need to do ثم anything.", "don't, then need to do, and then anything.")]),
    SAY("I'd like to introduce our new service."),
    FREE("اكتب أول رسالة لشخص لا يعرفك في 4 جمل أو أكثر: My name is، و I saw that، وطلب صغير بـ Could we، ومخرج سهل بـ no problem.", 'Write a first message to a person who does not know you, in 4 sentences or more: My name is, I saw that, a small request with Could we, and an easy way out with no problem.',
      "My name is Karim, and I build simple websites. I saw that your bakery has no menu online. Could we have a ten-minute call on Sunday? If this isn't useful now, no problem.",
      [SENT(4), RU('\\bmy name is \\w+', '`My name is`', '`My name is`'), RU('\\bi saw that \\w+', '`I saw that`', '`I saw that`'), RU('\\bcould we\\b[^.!?]*\\?', 'طلب بـ `Could we … ?`', 'a request with `Could we … ?`'), RU('\\bno problem\\b', '`no problem`', '`no problem`')],
      ['My name is Karim, and I build simple websites. I saw that your bakery has no menu online. We must have a call on Sunday. If not, no problem.', 'I am the best developer. Could we have a call? You need a new site now. If not, no problem.'],
      [B('القالب الأول في قسم الكود فيه الأسطر الخمسة.', 'The first pattern in the code section has the five lines.')])
  ],
  read: [
    R('Cambridge Grammar — Politeness', 'https://dictionary.cambridge.org/grammar/british-grammar/politeness', 'اقرأ الأقسام الأولى، وابحث عن الكلمات التي تجعل الجملة أنعم.', 'Read the first parts, and look for the words that make a sentence softer.'),
    R('Cambridge Grammar — Formal and informal language', 'https://dictionary.cambridge.org/grammar/british-grammar/formal-and-informal-language', 'صفحة قصيرة. قارن بين المثال الرسمي والعادي.', 'A short page. Compare the formal example with the informal one.'),
    R('Nielsen Norman Group — Tone of voice', 'https://www.nngroup.com/articles/tone-of-voice-dimensions/', 'انظر إلى الأمثلة: الرسالة نفسها بنبرات مختلفة.', 'Look at the examples: the same message in different tones.')
  ],
  challenge: B('افتح إيميلاً إعلانياً وصلك من خدمة تستخدمها. هل أجاب عن: ماذا تغيّر، ومتى، وماذا أفعل؟ أعد كتابته في أربع جمل.', 'Open a news email from a service that you use. Does it say what changed, when, and what you should do? Write it again in four sentences.'),
  quiz: [
    Q(B('أيّ جملة تناسب عقداً مع شركة كبيرة؟', 'Which sentence fits a contract with a big company?'), ['We would like to request a copy.', 'We wanna get a copy, OK?', 'Hey, send us a copy when you have some free time!', 'Copy, please!!!'], B('would like و request من اللغة الرسمية المناسبة للعقود.', 'would like and request are formal, and they fit a contract.')),
    Q(B("I'd like you ___ the numbers.", "I'd like you ___ the numbers."), ['to check', 'check', 'checking', 'that check'], B('شخص ثم to ثم الفعل: I\'d like you to check.', "The person, then to, and then the verb: I'd like you to check.")),
    Q(B('أيّ جملة تقولها النادلة لتعرض عليك الشاي الآن؟', 'A waiter offers you tea now. What do they say?'), ['Would you like some tea?', 'Do you like tea every day?', 'Are you like tea?', 'You would tea?'], B('العرض الآن بـ Would you like، أما Do you like فسؤال عن ذوقك.', 'Would you like is an offer now. Do you like asks about your taste.')),
    Q(B('إعلان لعميل. أيّ جملة تفيده أكثر؟', 'News for a client. Which sentence helps them most?'), ['Your reports now open faster.', 'We moved the cache layer to a new cluster last night.', 'We are so excited!', 'Version 4.2.0'], B('تقول ما سيراه هو، لا ما فعله الفريق في الداخل.', 'It says what the client will see, and not what the team did inside.')),
    Q(B('إيميل عاجل من "البنك" يطلب كلمة مرورك:', 'An urgent email from "the bank" asks for your password:'), [B('لا أرد، وأتصل بالبنك على رقمه المعروف', 'I do not reply, and I call the bank on its known number'), B('أرسلها لأن الأمر عاجل وقد يغلقون الحساب فوراً في اليوم نفسه', 'I send it, because it is urgent and they may close my account on the same day'), B('أرسل نصفها', 'I send half of it'), B('أتصل بالرقم الذي في الإيميل', 'I call the number in the email')], B('الاستعجال مع طلب سر علامة احتيال، والرقم المكتوب قد يكون للمحتال.', 'A hurry and a request for a secret are signs of a trick, and the number may be theirs.')),
    Q(B('كيف ترسل كلمة مرور لزميل؟', 'How do you give a password to a colleague?'), ['With a shared password manager', 'In an email with the subject line Confidential', 'In a public chat', 'In a commit message'], B('الإيميل يبقى سنوات ويُعاد إرساله، ومدير كلمات المرور يحمي السر.', 'An email stays for years and can be forwarded. A password manager protects it.')),
    T(B("أكمل بكلمة واحدة: I'd ___ to book a demo.", "Complete with one word: I'd ___ to book a demo."), ['like', 'love'], B("I'd like to طلب ناعم بدلاً من I want to.", "I'd like to is a softer way to say I want to.")),
    T(B("أكمل بكلمة واحدة: I'm writing on ___ of the support team.", "Complete with one word: I'm writing on ___ of the support team."), ['behalf'], B('العبارة on behalf of تعني نيابة عن شخص أو فريق.', 'on behalf of means that you write for another person or group.')),
    O(B('رتّب أول رسالة:', 'Put the first message in order:'), ['My name is Lina, and I design menus.', 'I saw that your cafe opened last week.', 'Could we talk for ten minutes on Monday?', "If this isn't useful now, no problem."], B('من أنا، ثم لماذا أنت، ثم طلب صغير، ثم مخرج سهل.', 'Who I am, why you, a small request, and then an easy way out.'))
  ]
};
