const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المفاتيح والصلاحيات', 'Keys and permissions'),
  goal: B('تقرأ قسم Authentication في أي API: أين تضع المفتاح، وما الفرق بين 401 و403، وماذا تفعل إذا تسرّب.', 'Read the Authentication section of any API: where the key goes, how 401 and 403 are different, and what to do if a key leaks.'),
  learn: [
    L(B('من أنت؟ وماذا يُسمح لك؟', 'Who are you? What are you allowed to do?'),
      B('كلمتان متشابهتان ومعناهما مختلف:\n- **authentication**: من أنت؟ تثبت هويتك بكلمة مرور أو مفتاح\n- **authorization**: ماذا **يُسمح لك** أن تفعل؟\n\nوأرقامهما:\n- **401 Unauthorized**: لا أعرفك: المفتاح ناقص أو خاطئ\n- **403 Forbidden**: أعرفك، لكن هذا **ممنوع** عليك', 'Two words that look the same and mean different things:\n- **authentication**: who are you? You show it with a password or a key\n- **authorization**: what are you **allowed to** do?\n\nTheir codes:\n- **401 Unauthorized**: I don\'t know you: the key is missing or wrong\n- **403 Forbidden**: I know you, but you are **not allowed** to do this'),
      '401 → check the key\n403 → check the permissions of the key',
      B('الاسم مضلل: 401 اسمه Unauthorized لكن معناه أنك لم تثبت من أنت. وبعض الخدمات، مثل GitHub، تعيد 404 مكان 403 كي لا تكشف أن الشيء موجود.', 'The name is confusing: 401 is called Unauthorized, but it means that you did not show who you are. Some services, like GitHub, can send a 404 in place of a 403, so that you do not learn that the thing exists.')),
    L(B('أين يذهب المفتاح؟', 'Where does the key go?'),
      B('ابحث في الصفحة عن هذه الأفعال: **pass, include, send, add** … **in the header**.\n- **header**: سطر معلومات يُرسل مع الطلب\n- **Bearer** token: مفتاح يكفي أن تحمله ليُسمح لك\n- `YOUR-TOKEN` و `<your-token>`: ضع مفتاحك **مكانها**، ومن دون القوسين', 'Look for these verbs on the page: **pass, include, send, add** … **in the header**.\n- **header**: a line of information that goes with the request\n- **Bearer** token: anyone who has this key can use it\n- `YOUR-TOKEN` and `<your-token>`: **replace** them with your key, with no < >'),
      'Include your token in the Authorization header.\nAuthorization: Bearer YOUR-TOKEN',
      B('لا تضع المفتاح في العنوان URL: العناوين تُحفظ في السجلات وفي تاريخ المتصفح.', 'Do not put the key in the URL: URLs stay in logs and in the browser history.')),
    L(B('have to و must و be allowed to', 'have to, must, be allowed to'),
      B('- **have to** = must في المعنى: You **have to** sign in. / She **has to** sign in.\n- النفي **يختلف تماماً**:\n  - You **must not** share it: ممنوع\n  - You **don\'t have to** pay: ليس ضرورياً\n- **be allowed to**: مسموح لك: You **are allowed to** read the files.', '- **have to** means the same as must: You **have to** sign in. / She **has to** sign in.\n- the negatives are **very different**:\n  - You **must not** share it: it is not allowed\n  - You **don\'t have to** pay: it is not necessary\n- **be allowed to**: you have permission: You **are allowed to** read the files.'),
      "You don't have to create an account. (you can, but it is not necessary)\nYou must not post your key. (never do it)",
      B('الخلط بين don\'t have to و must not خطأ خطير في التعليمات: الأول «لا يلزم»، والثاني «ممنوع».', "Mixing don't have to and must not is a dangerous mistake in instructions: the first is \"not necessary\", and the second is \"never\".")),
    L(B('حياة المفتاح بأفعال', 'The life of a key, in verbs'),
      B('1. **create** / **generate** a key: تنشئه\n2. **store** it in a safe place: تحفظه، مثل ملف `.env`\n3. **grant** permissions: تعطيه صلاحيات، أقل ما يكفي\n4. it **expires**: ينتهي في تاريخ محدد\n5. **revoke** it: تلغيه فوراً إذا رآه أحد\n\nوإذا **تسرّب** المفتاح (it **leaked**): ألغه أولاً، ثم أنشئ غيره.', '1. **create** / **generate** a key\n2. **store** it in a safe place, like a `.env` file\n3. **grant** permissions, only the ones that you need\n4. it **expires** on a date\n5. **revoke** it: stop it immediately if somebody saw it\n\nIf a key **leaked**: revoke it first, and then create a new one.'),
      'This token expires in 30 days.\nThe key leaked, so I revoked it and created a new one.',
      B('حذف الرسالة أو الملف الذي فيه المفتاح لا يكفي. نسخة منه قد تكون عند غيرك، فألغ المفتاح نفسه.', 'It is not enough to delete the message or the file with the key. Someone can have a copy, so revoke the key itself.')),
    L(B('كلمات السرية بالصوت', 'Say the security words'),
      B('النبرة تفرّق بين الكلمتين:\n- au-then-ti-**CA**-tion\n- au-thor-i-**ZA**-tion\n\nالكلمات التي تنتهي بـ **tion** نبرتها على المقطع الذي قبلها دائماً: per-**MIS**-sion، ap-pli-**CA**-tion، con-**NEC**-tion.\n\nوصوت **th** بين الأسنان، وليس s ولا z.', 'The stress helps you hear the difference:\n- au-then-ti-**CA**-tion\n- au-thor-i-**ZA**-tion\n\nIn words that end in **tion** or **sion**, the stress is on the part just before it: per-**MIS**-sion, ap-pli-**CA**-tion, con-**NEC**-tion.\n\nThe **th** sound is between the teeth. It is not s or z.'),
      'authentication = who you are\nauthorization = what you are allowed to do',
      B('كثيرون يقولون auth للاثنتين. إذا لم تكن متأكداً فاسأل: Do you mean sign-in or permissions?', 'Many people say auth for both. If you are not sure, ask: Do you mean sign-in or permissions?'))
  ],
  practice: [
    P('401 أم 403؟ لم أرسل المفتاح. / مفتاحي للقراءة فقط وحاولت أن أحذف. / المفتاح انتهى أمس. / لست مديراً وفتحت صفحة المدير.', '401 or 403? I did not send the key. / My key is only for reading, and I tried to delete. / The key expired yesterday. / I am not an admin, and I opened the admin page.',
      '401 / 403 / 401 / 403', '401 / 403 / 401 / 403'),
    P('افتح `https://api.github.com/user` في المتصفح من دون مفتاح. اقرأ الرسالة واشرحها في جملتين.', 'Open `https://api.github.com/user` in your browser without a key. Read the message and explain it in two sentences.',
      'ترى "Requires authentication" والرقم 401. The API returns 401 because I did not send a token.', 'You see "Requires authentication" and the status 401. The API returns 401 because I did not send a token.'),
    P("must not أم don't have to؟ You ___ share your password. / The service is free, so you ___ pay. / You ___ commit the .env file. / You ___ add a photo; it is optional.", "must not or don't have to? You ___ share your password. / The service is free, so you ___ pay. / You ___ commit the .env file. / You ___ add a photo; it is optional.",
      "must not / don't have to / must not / don't have to", "must not / don't have to / must not / don't have to"),
    P('افتح صفحة المصادقة في توثيق GitHub (في قسم القراءة)، وجد: أين يوضع المفتاح؟ وما الأرقام التي تعود إذا كان خاطئاً أو ناقص الصلاحية؟', 'Open the authentication page in the GitHub docs (see the reading section) and find: where does the token go, and which codes come back when it is wrong or has too few permissions?',
      'In the Authorization header. مفتاح خاطئ: 401. بلا مفتاح أو صلاحيته لا تكفي: 404 أو 403.', 'In the Authorization header. A wrong token: 401. No token, or too few permissions: 404 or 403.'),
    P('اكتب «قواعد المفاتيح» لفريق صغير في 5 جمل: 2 بـ must not، و2 بـ have to، وواحدة بـ don\'t have to.', "Write \"rules for keys\" for a small team in 5 sentences: 2 with must not, 2 with have to and one with don't have to.",
      'مثل: You must not send keys in a chat. و You have to revoke a key when somebody leaves the team.', 'Like: You must not send keys in a chat. You have to revoke a key when somebody leaves the team.'),
    P('قل بصوت عالٍ مع النبرة: authentication, authorization, permission, application, connection, documentation.', 'Say aloud with the right stress: authentication, authorization, permission, application, connection, documentation.',
      'النبرة على المقطع الذي قبل tion أو sion في كل كلمة: …CA-tion، …ZA-tion، …MIS-sion.', 'In every word the stress is on the part before tion or sion: …CA-tion, …ZA-tion, …MIS-sion.')
  ],
  code: [
    { u: B('قسم المصادقة في التوثيق', 'An authentication section'), p: 'You have to include your token in the ___ header.\nThe token expires in ___.\nYou must not ___ your token.\nIf the token is wrong, the API returns ___.' },
    { u: B('رسالة عند تسرّب مفتاح', 'A message about a leaked key'), p: 'A key for ___ leaked in ___.\nI revoked it at ___ and created a new one.\nYou don\'t have to do anything. / You have to update your .env file.' }
  ],
  words: [
    W('authentication', 'إثبات الهوية', 'showing who you are', 'The API needs authentication.'),
    W('authorization', 'تحديد المسموح به', 'the rules about what you are allowed to do', 'Authorization comes after authentication.'),
    W('permission', 'صلاحية', 'the right to do something', "You don't have permission to delete this file."),
    W('API key', 'مفتاح API', 'a secret text that lets your program use an API', 'Keep your API key secret.'),
    W('token', 'رمز دخول', 'a secret text that shows who you are for some time', 'The token expires in one hour.'),
    W('header', 'سطر معلومات مع الطلب', 'a line of information that goes with a request', 'Send the token in the header.'),
    W('expire', 'تنتهي مدته', 'to stop working after a date or time', 'My password expires today.'),
    W('revoke', 'يلغي صلاحية أو مفتاحاً', 'to stop a key or permission', 'Revoke the old key now.')
  ],
  drills: [
    FIX('She have to sign in first.', ['She has to sign in first.'], [B('have مع she تصبح …', 'With she, have becomes …')]),
    FIX('You are allowed read this file.', ['You are allowed to read this file.', "You're allowed to read this file."], [B('ما الكلمة الصغيرة بعد allowed؟', 'Which small word comes after allowed?')]),
    WRITE('الخدمة مجانية. اكتب أن الدفع ليس ضرورياً. ابدأ بـ You واستخدم have to و pay.', 'The service is free. Say that payment is not necessary. Start with You, and use have to and pay.', ["You don't have to pay.", 'You do not have to pay.', "You don't have to pay for it.", "You don't have to pay anything."],
      [B('must not تعني ممنوع، وهذا ليس المعنى.', 'must not means it is not allowed. That is not the meaning here.')], { spot: [SP("mustn't|must not", 'هذا يعني أن الدفع ممنوع! المطلوب: ليس ضرورياً.', 'This says that you are not allowed to pay! You need: it is not necessary.')] }),
    SAY('The token expires in thirty days.', { accept: ['The token expires in thirty days.', 'The token expires in 30 days.'] }),
    FREE('تسرّب مفتاح من مشروعك. اكتب رسالة لفريقك في 3 جمل على الأقل: ماذا حدث (leaked)، وماذا فعلت (revoked، ومفتاح جديد)، وماذا على الفريق أن يفعل (have to). لا تكتب أي مفتاح في الرسالة.', 'A key from your project leaked. Write a message to your team in 3 or more sentences: what happened (leaked), what you did (revoked, and a new key), and what the team has to do (have to). Do not write any key in the message.',
      'Our email API key leaked in a public chat this morning.\nI revoked it at 10:15 and created a new one.\nYou have to update your .env file before you run the app.',
      [SENT(3), RU('\\b(key|token)\\b[^.!?\\n]*\\bleaked\\b', 'المفتاح `leaked` بالماضي', 'The key `leaked`, in the past'), RU('\\bi (\\w+ )?revoked\\b', 'فيها `I revoked`', 'It has `I revoked`'), RU('\\b(created|made|generated|added) (a|another) new (one|key|token)\\b', 'فيها `created a new one` أو `a new key`', 'It has `created a new one` or `a new key`'), RU("\\b(you|we|everyone|everybody)( all)? (don't have to|do not have to|have to|has to|must)\\b", 'ما على الفريق أن يفعله: `You have to`', 'What the team has to do: `You have to`'), RU('\\b[A-Za-z0-9_-]{20,}\\b', 'لا تكتب المفتاح نفسه', 'Do not write the key itself', { not: 1 })],
      ['Our key leak this morning. I revoked it and created a new one. You have to update your file.', 'Our key leaked this morning. I deleted the message. You have to be careful.', 'Our key sk_test_1234567890abcdefXYZ leaked. I revoked it and created a new one. You have to update your file.'],
      [B('القالب الثاني في قسم الكود.', 'Use the second pattern in the code section.')])
  ],
  read: [
    R('GitHub Docs — Authenticating to the REST API', 'https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api', 'اقرأ أول قسم، وجد أين يوضع المفتاح.', 'Read the first section and find where the token goes.'),
    R('MDN — 401 Unauthorized', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401', 'اقرأ أول فقرتين، وابحث عن المقارنة مع 403.', 'Read the first two paragraphs and look for the comparison with 403.'),
    R('OWASP — Secrets management', 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html', 'صفحة صعبة وطويلة. اعمل skim للعناوين فقط، واختر عنواناً واحداً واقرأ أول فقرة منه.', 'This page is long and difficult. Skim the titles only, choose one, and read its first paragraph.')
  ],
  challenge: B('اكتب قسم Authentication لملف README في مشروع لك: من أين نأخذ المفتاح، وأين نضعه، وما الممنوع. استخدم مفتاحاً مخترعاً مثل YOUR-TOKEN.', 'Write the Authentication section for the README of a project: where to get the key, where to put it and what is not allowed. Use an invented key, like YOUR-TOKEN.'),
  quiz: [
    Q(B('رجع لك 401. ماذا تفعل أولاً؟', 'You get a 401. What do you do first?'), [B('أراجع المفتاح', 'I check my key'), B('أطلب صلاحية أعلى', 'I ask for more permissions'), B('أنتظر عودة الخادم', 'I wait for the server'), B('أغيّر العنوان', 'I change the path')], B('401 يعني أن الخادم لم يعرفك: المفتاح ناقص أو خاطئ أو انتهى.', 'A 401 means that the server does not know you: the key is missing, wrong or expired.')),
    Q(B("You don't have to create an account. ماذا يعني؟", "You don't have to create an account. What does it mean?"), [B('يمكنك أن تعمل من دون حساب', 'you can work without an account'), B('ممنوع أن تنشئ حساباً', 'you are not allowed to create one'), B('يجب أن تنشئ حساباً', 'you must create an account'), B('حسابك غير موجود', 'your account does not exist')], B("don't have to يعني أنه ليس ضرورياً، وتستطيع أن تفعله إن أردت.", "don't have to means that it is not necessary. You can do it if you want.")),
    Q(B('أيّ كلمة عن «من أنت؟»', 'Which word is about "who are you?"'), ['authentication', 'authorization', 'application', 'administration'], B('authentication إثبات الهوية، و authorization ما يُسمح لك به.', 'authentication shows who you are, and authorization is what you are allowed to do.')),
    Q(B('تسرّب مفتاحك في محادثة عامة. ما أول خطوة؟', 'Your key leaked in a public chat. What is the first step?'), [B('ألغي المفتاح', 'I revoke the key'), B('أحذف الرسالة وأكمل', 'I delete the message and go on'), B('أنتظر لأرى ما يحدث', 'I wait to see what happens'), B('أكتب المفتاح في ملف آخر', 'I write the key in another file')], B('بعد الإلغاء لا يفيد المفتاح أحداً. أما حذف الرسالة وحده فلا يكفي.', 'After you revoke it, nobody can use the key. Deleting the message is not enough.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['He has to update the file.', 'He have to update the file.', 'He has update the file.', 'He has to updates the file.'], B('مع he نقول has to، ثم الفعل الأصلي update.', 'With he we say has to, and then the base verb update.')),
    Q(B('This token expires in 7 days. ماذا يحدث بعد أسبوع؟', 'This token expires in 7 days. What happens after a week?'), [B('يتوقف عن العمل', 'it stops working'), B('يبدأ العمل', 'it starts working'), B('يصير أقوى', 'it becomes stronger'), B('يصير عاماً للجميع', 'it becomes public')], B('expire تعني انتهاء المدة، فتحتاج إلى رمز جديد بعدها.', 'expire means that its time ends. After that you need a new token.')),
    T(B('أكمل بكلمة واحدة: Are guests allowed ___ edit this page?', 'Complete with one word: Are guests allowed ___ edit this page?'), ['to'], B('العبارة كاملة: be allowed to ثم الفعل الأصلي.', 'The full phrase is be allowed to, and then the base verb.')),
    T(B('ما الرقم الذي معناه: أعرفك لكن هذا ممنوع عليك؟', 'Which status code means: I know you, but you are not allowed to do this?'), ['403'], B('403 Forbidden: الهوية معروفة لكن الصلاحية لا تكفي.', '403 Forbidden: the server knows you, but you do not have the permission.')),
    O(B('رتّب ما تفعله بعد تسرّب مفتاح:', 'Order the steps after a key leaks:'), ['Revoke the old key.', 'Create a new key.', 'Put the new key in the .env file.', 'Tell the team what happened.'], B('أوقف الخطر أولاً، ثم أنشئ البديل، ثم ضعه مكانه، ثم أخبر الفريق.', 'Stop the danger first, make a new key, put it in its place, and then tell the team.'))
  ]
};
