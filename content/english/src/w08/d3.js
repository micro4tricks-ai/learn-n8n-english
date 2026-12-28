const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('متى يكون المعلوم أوضح؟', 'When is the active clearer?'),
  goal: B('تختار بين المعلوم والمجهول، وتصف ما يحدث في صفحة ويب عندما يضغط المستخدم زراً.', 'Choose between active and passive, and describe what happens in a web page when a user clicks a button.'),
  learn: [
    L(B('القاعدة: من سيفعل؟', 'The rule: who will do it?'),
      B('- **القارئ سيفعل** → خاطبه مباشرة: **Click** Save. وليس: The Save button should be clicked.\n- **النظام يفعل، وهذا واضح** → المجهول جيد: The file **is saved** automatically.\n- **من يفعل مهم** → المعلوم: **The admin** approves each order.\n\nدليل Google للكتابة يفضّل المعلوم، ويقبل المجهول عندما لا يهم من يفعل.', '- **the reader will do it** → speak to them: **Click** Save. Not: The Save button should be clicked.\n- **the system does it, and that is clear** → the passive is fine: The file **is saved** automatically.\n- **it is important who does it** → active: **The admin** approves each order.\n\nThe Google style guide prefers the active, and it accepts the passive when it is not important who does it.'),
      '✗ The form should be filled in and the button should be clicked.\n✓ Fill in the form and click Send.',
      B('ليس المجهول خطأ. الخطأ أن يسأل القارئ: من سيفعل هذا؟ أنا أم النظام؟', 'The passive is not a mistake. The problem starts when readers ask: who does this, me or the system?')),
    L(B('المجهول الذي يخفي المسؤول', 'The passive that hides who did it'),
      B('- **The backup must be done every week.** من سيفعله؟ لا أحد يعرف، ولن يفعله أحد.\n  ✓ **Omar runs** the backup every Sunday.\n- **A mistake was made.** من؟\n  ✓ **We sent** the wrong invoice. We\'re sorry.\n\nفي المهام والاعتذار استخدم المعلوم.', '- **The backup must be done every week.** By whom? Nobody knows, so nobody does it.\n  ✓ **Omar runs** the backup every Sunday.\n- **A mistake was made.** By whom?\n  ✓ **We sent** the wrong invoice. We\'re sorry.\n\nFor tasks and for saying sorry, use the active.'),
      '✗ The logs should be checked.\n✓ The support team checks the logs every morning.',
      B('اختبار سريع: ضع by whom? بعد الجملة. إذا احتاج القارئ إلى الجواب، فاكتبه.', 'A quick test: put by whom? after the sentence. If the reader needs the answer, write it.')),
    L(B('صف ما يحدث في الصفحة', 'Describe what happens on the page'),
      B('هنا الأجزاء هي التي تعمل، فالمعلوم أوضح:\n1. The user **clicks** the button.\n2. The **event listener calls** a function.\n3. The function **sends** a request to the API.\n4. The **state changes**.\n5. The **component renders** again with the new data.', 'Here the parts do the work, so the active is clearer:\n1. The user **clicks** the button.\n2. The **event listener calls** a function.\n3. The function **sends** a request to the API.\n4. The **state changes**.\n5. The **component renders** again with the new data.'),
      'When you click Add, the count changes from 2 to 3 and the page shows the new number.',
      B('state هنا بيانات يتذكرها الجزء (العدد في السلة)، وليست «دولة» ولا «ولاية».', 'Here state is the data that a component remembers, like the number of items in your cart. It is not a country.')),
    L(B('الانتظار: callback و promise', 'Waiting: callback and promise'),
      B('طلب البيانات يأخذ وقتاً، والصفحة لا تتوقف:\n- **callback**: دالة تعطيها لدالة أخرى لتشغّلها لاحقاً. **When** the data arrives, the callback **is called**.\n- **promise**: وعد بنتيجة ستأتي. It is **pending**, and then it is **fulfilled** or **rejected**.\n- **await**: انتظر النتيجة قبل السطر التالي. The function **waits for** the response.', 'A request takes time, and the page does not stop:\n- **callback**: a function that you give to another function, to run later. **When** the data arrives, the callback **is called**.\n- **promise**: a result that will come later. It is **pending**, and then it is **fulfilled** or **rejected**.\n- **await**: wait for the result before the next line. The function **waits for** the response.'),
      'The promise was rejected because the network failed.\nThe code waits for the answer and then shows the list.',
      B('pending ليست خطأ: النتيجة لم تأت بعد. أما rejected فتعني أن العملية فشلت.', 'pending is not an error: the result is not here yet. rejected means that it failed.')),
    L(B('جمل غامضة وكيف تصلحها', 'Sentences with two meanings'),
      B('- **it** لشيئين: Copy the file to the folder and delete **it**. أحذف الملف أم المجلد؟\n  ✓ …and delete **the original file**.\n- **this** وحدها: This is not supported. ما هو؟\n  ✓ **This format** is not supported.\n- **should** في مكان القاعدة: The key should be secret. نصيحة أم شرط؟\n  ✓ The key **must** be secret.', '- **it** for two things: Copy the file to the folder and delete **it**. Delete the file or the folder?\n  ✓ …and delete **the original file**.\n- **this** alone: This is not supported. What is not?\n  ✓ **This format** is not supported.\n- **should** for a rule: The key should be secret. Is it advice or a rule?\n  ✓ The key **must** be secret.'),
      '✗ The user sends the form to the server and it checks it.\n✓ The user sends the form, and the server checks it.',
      B('التكرار في التوثيق ليس عيباً. كرّر اسم الشيء إذا كان الضمير يحتمل معنيين.', 'It is fine to repeat a word in documentation. Say the name again when it can mean two things.'))
  ],
  practice: [
    P('اجعلها خطوات مباشرة: The file should be opened. The name should be changed. The page should be closed.', 'Make these direct steps: The file should be opened. The name should be changed. The page should be closed.',
      '1. Open the file. 2. Change the name. 3. Close the page.', '1. Open the file. 2. Change the name. 3. Close the page.'),
    P('معلوم أم مجهول أفضل؟ خطوة في دليل / كلمة المرور تُشفّر / مهمة لزميل / الموقع يُحدَّث كل جمعة / اعتذار لعميل', 'Active or passive? A step in a guide / passwords and encryption / a task for a colleague / the site and its Friday update / saying sorry to a client',
      'معلوم (أمر) / مجهول / معلوم / مجهول / معلوم', 'active (a command) / passive / active / passive / active'),
    P('أصلح الغموض: Take the key from the box and clean it. / This is wrong. / The report must be sent every week.', 'Fix the two meanings: Take the key from the box and clean it. / This is wrong. / The report must be sent every week.',
      'مثل: Take the key from the box and clean the key. / This price is wrong. / Sara must send the report every week.', 'Like: Take the key from the box and clean the key. / This price is wrong. / Sara must send the report every week.'),
    P('اشرح في 5 جمل ما يحدث عندما تضغط زر «أعجبني» في تطبيق: من الضغط حتى تغيّر الرقم.', 'Explain in 5 sentences what happens when you click Like in an app: from the click to the new number.',
      'مثل: The user clicks Like. The app sends a request to the server. The server saves the like in the database. It returns the new number. The page shows the number.', 'Like: The user clicks Like. The app sends a request to the server. The server saves the like in the database. It returns the new number. The page shows the number.'),
    P('خذ دليلاً كتبته من قبل، أو صفحة مساعدة، وابحث عن جملة مجهولة واحدة تخفي من يفعل. أعد كتابتها.', 'Take a guide that you wrote, or a help page, and find one passive sentence that hides who does it. Write it again.',
      'الجملة الجديدة تبدأ بمن يفعل، أو بفعل أمر إذا كان القارئ هو من يفعل.', 'The new sentence starts with who does it, or it is a command if the reader does it.'),
    P('اشرح لصديق ما معنى pending بمثال من الحياة: طلب طعام مثلاً.', 'Explain pending to a friend with an example from life, like a food order.',
      "مثل: I've ordered the food, but it hasn't arrived yet. The order is pending. If the food arrives, it is fulfilled. If the restaurant cancels, it is rejected.", "Like: I've ordered the food, but it hasn't arrived yet. The order is pending. If the food arrives, it is fulfilled. If the restaurant cancels, it is rejected.")
  ],
  code: [
    { u: B('ما يحدث عند الضغط', 'What happens after a click'), p: 'When the user clicks ___, the ___ sends ___ to ___.\nThe server ___ and returns ___.\nThe page shows ___.' },
    { u: B('مهمة لها صاحب', 'A task with a name'), p: '___ (who) checks ___ every ___.\nIf ___, ___ (who) ___.' }
  ],
  words: [
    W('DOM', 'الصفحة كشجرة عناصر يغيّرها الكود', 'the page as a tree of parts that code can change', 'The script adds a button to the DOM.'),
    W('event listener', 'كود ينتظر حدثاً مثل الضغط', 'code that waits for something, like a click', 'Add an event listener to the button.'),
    W('callback', 'دالة تُشغَّل لاحقاً', 'a function that is called later', 'The callback runs when the file is ready.'),
    W('promise', 'وعد بنتيجة ستأتي', 'a result that will come later', 'The promise was rejected.'),
    W('component', 'جزء من الواجهة يُعاد استخدامه', 'a part of a page that you can use again', 'The menu is one component.'),
    W('state', 'بيانات يتذكرها الجزء', 'data that a component remembers', 'The cart is saved in the state.'),
    W('render', 'يعرض على الشاشة', 'to show something on the screen', 'The page renders in one second.'),
    W('ambiguous', 'غامض، له أكثر من معنى', 'with more than one possible meaning', 'This sentence is ambiguous.')
  ],
  drills: [
    FIX('The error is happened every night.', ['The error happens every night.', 'The error happened every night.'], [B('happen ليس له مفعول، فلا يأتي بالمجهول.', 'happen has no object, so it has no passive.')]),
    FIX('The button should be click by the user.', ['The button should be clicked by the user.', 'The user should click the button.', 'Click the button.'], [B('بعد should be التصريف الثالث. أو اجعلها أمراً مباشراً.', 'After should be we need the third form. Or make it a direct command.')]),
    WRITE('اجعلها خطوة مباشرة للقارئ: The file should be saved.', 'Make this a direct step for the reader: The file should be saved.', ['Save the file.'],
      [B('ابدأ بالفعل مباشرة.', 'Start with the verb.')]),
    SAY('The server checks the form and returns an error.'),
    FREE('اشرح في 4 جمل ما يحدث عندما يضغط المستخدم Pay. استخدم The user clicks و sends و The server و shows.', 'Explain in 4 sentences what happens when a user clicks Pay. Use The user clicks, sends, The server and shows.',
      'The user clicks Pay. The app sends the order to the server. The server checks the card and saves the payment. The page shows a message.',
      [SENT(4), RU('\\bthe user clicks\\b', '`The user clicks`', '`The user clicks`'), RU('\\bsends\\b', '`sends` مع s', '`sends`, with an s'), RU('\\bthe server (\\w+ly )?\\w+s\\b', '`The server` وبعدها فعل فيه s', '`The server` and a verb with s'), RU('\\bshows\\b', '`shows` لما يراه المستخدم', '`shows` for what the user sees')],
      ['The user clicks Pay. The app send the order to the server. The server checks the card. The page shows a message.', 'The user clicks Pay. The app sends the order to the server. The card is checked. The page shows a message.'],
      [B('اسأل بعد كل جملة: من يفعل الخطوة التالية؟', 'After each sentence ask: who does the next step?')])
  ],
  read: [
    R('Google style guide — Active voice', 'https://developers.google.com/style/voice', 'صفحة قصيرة. متى يقبل الدليل المجهول؟ اكتب سببين.', 'A short page. When does the guide accept the passive? Write two reasons.'),
    R('Microsoft style guide — Verbs', 'https://learn.microsoft.com/en-us/style-guide/grammar/verbs', 'اقرأ الجزء الخاص بـ active and passive voice.', 'Read the part about active and passive voice.'),
    R('React — State: a component\'s memory', 'https://react.dev/learn/state-a-components-memory', 'اقرأ المقدمة فقط. ما الذي يجب أن يتذكره الجزء؟', 'Read only the introduction. What does a component need to remember?')
  ],
  challenge: B('خذ صفحة كتبتها بالإنجليزية وعدّ جمل المجهول فيها. اترك ما كان من يفعله غير مهم، وغيّر الباقي إلى المعلوم.', 'Take a page that you wrote in English and count the passive sentences. Keep the ones where it is not important who does it, and make the others active.'),
  quiz: [
    Q(B('خطوة في دليل المستخدم. أيّ جملة أوضح؟', 'A step in a user guide. Which sentence is the clearest?'), ['Enter your email.', 'Your email should be entered.', 'The email is entered by the user.', 'An email must be entered here.'], B('القارئ هو من سيفعل، فخاطبه بفعل أمر مباشر.', 'The reader does it, so speak to them with a direct command.')),
    Q(B('أين يكون المجهول مناسباً؟', 'Where is the passive a good choice?'), ['Your data is encrypted.', 'The Save button should be clicked.', 'The wrong file was sent by somebody here.', 'The backup must be done.'], B('النظام هو من يشفّر، وهذا واضح ولا يهم القارئ من فعله.', 'The system does it. That is clear, and the reader does not need to know more.')),
    Q(B('The logs must be checked daily. ما المشكلة؟', 'The logs must be checked daily. What is the problem?'), [B('لا نعرف من سيفحصها', 'we do not know who does it'), B('القواعد فيها خاطئة', 'the grammar is wrong'), B('الجملة طويلة جداً', 'the sentence is too long'), B('daily ليست كلمة', 'daily is not a word')], B('المهمة التي بلا صاحب لا يفعلها أحد. اكتب الاسم أو الفريق.', 'Nobody does a task that has no owner. Write the name or the team.')),
    Q(B('الـ promise ما زال pending. المعنى:', 'The promise is still pending. It means:'), [B('النتيجة لم تأت بعد', 'the result is not here yet'), B('العملية فشلت تماماً', 'the operation failed completely'), B('النتيجة وصلت', 'the result arrived'), B('الكود محذوف', 'the code was deleted')], B('pending قيد الانتظار، وبعدها fulfilled أو rejected.', 'pending means waiting. After that it is fulfilled or rejected.')),
    Q(B('Move the card to the list and rename it. ما المشكلة؟', 'Move the card to the list and rename it. What is the problem?'), [B('it قد تعني البطاقة أو القائمة', 'it can be the card or the list'), B('الجملة ليس فيها أيّ فعل', 'the sentence has no verb'), B('rename كلمة خاطئة', 'rename is a wrong word'), B('لا توجد مشكلة', 'there is no problem')], B('الضمير يحتمل شيئين، فاكتب الاسم: and rename the card.', 'it has two possible meanings, so say the name: and rename the card.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['The problem started at noon.', 'The problem was happened at noon.', 'The problem is happened at noon.', 'The problem was appeared at noon.'], B('happen و appear بلا مفعول، فلا يأتيان بالمجهول.', 'happen and appear have no object, so they have no passive.')),
    T(B('أكمل بكلمة واحدة: The page ___ the new number. (show)', 'Complete with one word: The page ___ the new number. (show)'), ['shows'], B('الفاعل مفرد (The page) والجملة في المعلوم، فنضيف s.', 'The page is one thing and the sentence is active, so we add s.')),
    T(B('اجعلها معلومة بكلمة واحدة: The orders are checked by Sara. → Sara ___ the orders.', 'Make it active with one word: The orders are checked by Sara. → Sara ___ the orders.'), ['checks'], B('Sara مفرد في المضارع البسيط، فالفعل checks.', 'Sara is one person, in the present simple, so the verb is checks.')),
    O(B('رتّب ما يحدث بعد الضغط:', 'Put what happens after a click in order:'), ['The user clicks Save.', 'The app sends a request.', 'The server saves the data.', 'The server returns an answer.', 'The page shows a message.'], B('المستخدم، ثم التطبيق، ثم الخادم، ثم الجواب، ثم الصفحة.', 'The user, the app, the server, the answer, and then the page.'))
  ]
};
