const { B, Q, T, O } = require('../lib');
const SPEC = `**Order Alert, version 1 (invented for practice)**

**1. Introduction.** This spec says how a shop app sends an order alert to a store. The key words in capitals have the meaning in RFC 2119.

**2. Terminology.** A **sender** is the shop app. A **receiver** is the program in the store. An **alert** is one message about one order.

**3. Sending.**
3.1 The sender MUST put an ID in each alert. The ID MUST NOT change when the same alert is sent again.
3.2 The sender SHOULD send the alert within 10 seconds, unless the store is closed, in which case the sender MAY wait until it opens.

**4. Receiving.**
4.1 The receiver MUST answer within 5 seconds.
4.2 Alerts are sent at least once. A receiver that gets the same ID again MUST discard the second alert, and SHOULD answer as it did the first time.
4.3 If there is no answer, the sender SHOULD wait 10 seconds and try again.

**5. Security.** Alerts MUST NOT include card numbers. The phone number is OPTIONAL.`.replace(/\*(sender|receiver|alert)\*/g, '«$1»');
const SOL = `**1. Summary**
About: how a shop app sends an order alert to a store, and how the store answers.

MUST
1. The sender puts an ID in each alert, and keeps it for a second try (3.1)
2. The receiver answers within 5 seconds (4.1)
3. The receiver drops an alert if it already has the ID (4.2)
4. No card numbers in an alert (5)

SHOULD
1. Send within 10 seconds, unless the store is closed (3.2)
2. With no answer, wait 10 seconds and try again (4.3)
3. Give the same answer for a second alert (4.2)

MAY
1. Wait until the store opens (3.2)
2. Add a phone number (5)

**2. Glossary (three lines of ten)**
- ***sender***: the shop app that sends the alert. Not the same as the user.
- ***alert***: one message about one order. Not the same as an error.
- **discard**: to throw away, and not use.

**3. Open questions**
1. Section 4.3 says that the sender should try again. It does not say how many times. Should it stop after three tries, or go on? For now, we stop after three.
2. Section 3.2 does not say how the sender knows that the store is closed. Is there a list of hours, or should we ask the receiver?
3. Section 4.2 needs the receiver to remember IDs. For how long: a day, or a month?

**4. Two minutes, spoken**
This spec is about how an app sends order alerts. There are three things we have to do. First, each alert needs an ID. Second, the store has to answer in five seconds. Third, if the same alert comes twice, we drop the second one. The part to be careful with is the second try. I have three open questions, and the first one is how many times to try.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع الأسبوع، وتحوّل مواصفة كاملة إلى وثيقة عمل، ثم تؤدي الاختبار. يُفتح الأسبوع 26 عندما تحصل على 70% أو أكثر.', 'Look back at the week, turn a full spec into a working document, and then take the test. Week 26 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل من الذاكرة مرادفاً لكل من: MUST، و SHOULD، و MAY.', 'Day 1: from memory, say one other word for MUST, SHOULD and MAY.'),
    B('اليوم 2: افتح أيّ RFC، وقل في دقيقة: هل هي حديثة؟ وأين القواعد؟', 'Day 2: open any RFC, and say in one minute: is it still the right one? Where are the rules?'),
    B('اليوم 3: خذ جملة طويلة، واكتبها ثلاث خطوات.', 'Day 3: take a long sentence, and write it as three steps.'),
    B('اليوم 4: اكتب جملة لكل من: respectively، و the latter، و e.g.، و i.e.', 'Day 4: write a sentence with each: respectively, the latter, e.g., i.e.'),
    B('اليوم 5: اقرأ ملخصك. هل لكل سطر رقم قسم؟', 'Day 5: read your summary. Does each line have a section number?'),
    B('من الأسبوع 24: مرّ على كل ملفاتك بقائمة its و then و affect.', 'From week 24: check all your files with your list: its, then, affect.')
  ],
  project: B('**مشروع الأسبوع: من مواصفة إلى وثيقة عمل**. اقرأ هذه المواصفة القصيرة، وسلّم في مجلد `week-25`:\n1. `summary.md`: ملخص المتطلبات بالدرجات وأرقام الأقسام.\n2. `glossary.md`: عشر كلمات بتعريف من جملة واحدة.\n3. `questions.md`: ثلاثة أسئلة عما لا تقوله الوثيقة.\n4. تسجيل من دقيقتين تشرح فيه الملخص.\n\nثم كرّر الخطوات نفسها على وثيقة حقيقية تستعملها: من ثلاث إلى خمس صفحات من وثائق webhook أو API.\n\n' + SPEC, '**Week project: from a spec to a working document**. Read this short spec, and make these in a folder called `week-25`:\n1. `summary.md`: a summary of the rules, with the levels and the section numbers.\n2. `glossary.md`: ten words, with a meaning of one sentence each.\n3. `questions.md`: three questions about what the document does not say.\n4. A two-minute recording where you explain the summary.\n\nThen do the same with a real document that you use: three to five pages from the docs of a webhook or an API.\n\n' + SPEC),
  doneIf: [
    B('كل سطر في الملخص له درجة ورقم قسم.', 'Each line in the summary has a level and a section number.'),
    B('الأرقام والشروط كما هي في الأصل.', 'The numbers and the conditions are the same as in the spec.'),
    B('في القاموس عشر كلمات، ولا تعريف يستعمل الكلمة نفسها.', 'The glossary has ten words, and no meaning uses the word itself.'),
    B('كل سؤال فيه القسم وما ينقص واحتمالان.', 'Each question has the section, what is missing, and two answers.'),
    B('التسجيل بين دقيقة ونصف ودقيقتين ونصف، بلا قراءة.', 'The recording is between a minute and a half and two and a half, with no reading out.'),
    B('طبّقت الخطوات على وثيقة حقيقية واحدة.', 'You did the same steps with one real document.')
  ],
  solution: B(SOL + '**لاحظ**\nأرقام الأقسام في كل سطر، وعبارة unless the store is closed لم تضع. والأسئلة الثلاثة لا تنتقد الوثيقة، بل تذكر حالة ناقصة واحتمالين.', SOL + '**Notice**\nEach line has a section number, and unless the store is closed is still there. The three questions do not say that the document is bad. Each one names a missing case and gives two answers.'),
  pitfalls: [
    B('كتابة SHOULD كأنها MUST. الدرجة جزء من القاعدة.', 'You write a SHOULD as if it is a MUST. The level is a part of the rule.'),
    B('نسيان من عليه الواجب: المرسل أم المستقبل؟', 'You forget who has to do it: the sender, or the receiver?'),
    B('ترجمة الوثيقة كلها بدل تلخيصها. اقرأ القسم، ثم أغلقه، ثم اكتب.', 'You translate the document and do not summarise it. Read a section, close it, and then write.'),
    B('سؤال عام مثل Can you explain this? لن يعرف أحد بماذا يجيب.', 'You ask a wide question, like Can you explain this? Nobody knows what to answer.')
  ],
  test: [
    Q(B('The client MUST NOT save the key. معناها:', 'The client MUST NOT save the key. It means:'), [B('حفظ المفتاح ممنوع', 'saving the key is never allowed'), B('حفظ المفتاح ليس ضرورياً، ولكنه مسموح', 'it can save the key, but it does not need to'), B('حفظ المفتاح فكرة جيدة', 'saving the key is a good idea'), B('الخادم يحفظ المفتاح', 'the server saves the key')], B('MUST NOT منع تام، وليست مثل do not have to.', 'MUST NOT means never. It is not the same as do not have to.')),
    Q(B('أيّ كلمة تساوي SHOULD؟', 'Which word is the same as SHOULD?'), ['RECOMMENDED', 'REQUIRED', 'OPTIONAL', 'SHALL'], B('RECOMMENDED لها درجة SHOULD نفسها في RFC 2119.', 'RECOMMENDED is on the same level as SHOULD in RFC 2119.')),
    Q(B('A client MAY send a name. الخادم لم يستلم اسماً. هل هذا خطأ من العميل؟', 'A client MAY send a name. The server gets no name. Is it the client’s mistake?'), [B('لا، فالاسم اختياري', 'no, the name is up to the client'), B('نعم، فالاسم واجب', 'yes, the name has to be there'), B('نعم، إلا يوم الجمعة', 'yes, but not on Fridays'), B('لا، لأن الخادم يكتبه', 'no, because the server writes it')], B('MAY تعني أن العميل حرّ، وعلى الخادم أن يتوقع الحالتين.', 'MAY says that the client is free, so the server has to be ready for both.')),
    Q(B('متى يكون للكلمات معنى خاص حسب RFC 8174؟', 'When do the words have a special meaning, as RFC 8174 says?'), [B('عندما تكون بحروف كبيرة', 'when they are in capitals'), B('عندما تكون بخط مائل', 'when the letters lean to one side'), B('في أول الجملة فقط', 'only at the start of a sentence'), B('في كل مكان', 'everywhere')], B('must بحروف صغيرة كلام عادي في هذه الوثائق.', 'In these documents, must in small letters is normal English.')),
    Q(B('The key MUST be sent in the header by the app. من يرسل؟', 'The key MUST be sent in the header by the app. Who sends it?'), ['the app', 'the header', 'the key', 'the server'], B('في المبني للمجهول، يأتي من يفعل الشيء بعد كلمة by.', 'In the passive, the one who does it comes after by.')),
    Q(B('تريد معنى كلمة client في هذه الوثيقة. تفتح:', 'You want to know what client means in this document. You open:'), ['Terminology', 'References', 'Abstract', 'Security Considerations'], B('Terminology فيها معاني الكلمات داخل هذه الوثيقة.', 'Terminology has the meaning of the words in this document.')),
    Q(B('This section is informative. إذن هو:', 'This section is informative. So it is:'), [B('يشرح فقط، وليس فيه قواعد ملزمة', 'only there to explain, with no rules to follow'), B('أهم قسم في الوثيقة', 'the most important section of all'), B('قسم أُلغي', 'a section that was taken out'), B('قاعدة يجب اتباعها بلا استثناء', 'a rule that you have to follow, with no exception')], B('القواعد في الأقسام normative، والباقي يشرحها.', 'The rules are in the normative sections. The rest explains them.')),
    Q(B('Obsoletes: 7231 أعلى صفحة RFC 9110. أيهما الأحدث؟', 'Obsoletes: 7231, at the top of RFC 9110. Which one is newer?'), ['RFC 9110', 'RFC 7231', 'They came out together.', 'We cannot know.'], B('الوثيقة 9110 هي التي حلّت محل 7231، فهي الأحدث.', '9110 took the place of 7231, so it is the newer one.')),
    Q(B('You can find it ___ 4.', 'You can find it ___ 4.'), ['in section', 'in the section', 'at section number the', 'on the section'], B('لا نضع كلمة the قبل قسم يأتي بعده رقم مباشرة.', 'There is no the before a section with a number.')),
    Q(B('This chapter refers ___ an older one.', 'This chapter refers ___ an older one.'), ['to', 'for', 'at', 'on'], B('الفعل refer يأتي معه to دائماً في هذا المعنى.', 'With this meaning, refer always comes with to.')),
    Q(B('Users that have no email MUST add a phone number. من عليه أن يضيف رقماً؟', 'Users that have no email MUST add a phone number. Who has to add one?'), [B('من ليس عنده إيميل فقط', 'only users with no email'), B('كل المستخدمين', 'every user'), B('من عنده إيميل فقط', 'only users with an email'), B('لا أحد', 'nobody')], B('that have no email تحدد المقصودين، فلا تُحذف.', 'that have no email tells you which users, so it has to stay.')),
    Q(B('الجملة الرئيسة في: The app, which Lina built, MUST save each order.', 'The main clause in: The app, which Lina built, MUST save each order.'), ['The app MUST save each order.', 'Lina built the app.', 'Lina MUST save each order.', 'The order is saved by Lina.'], B('ما بين الفاصلتين إضافة، فضعه جانباً أولاً.', 'The part between the commas is added, so move it to one side.')),
    Q(B('You can use the photo, ___ you name the author.', 'You can use the photo, ___ you name the author.'), ['provided that', 'otherwise', 'in which case', 'regardless of'], B('هذا شرط: يُسمح بالأول فقط إذا حدث الثاني معه.', 'It is a condition: the first is fine only if the second happens.')),
    Q(B('The room may be full, ___ we call the guest.', 'The room may be full, ___ we call the guest.'), ['in which case', 'unless', 'provided that', 'regardless'], B('المعنى: وإن حدث ذلك فعلاً، فإننا نتصل بالضيف.', 'It means: and if that happens, we call the guest.')),
    Q(B('Save the file, unless it is empty. الملف فارغ. ماذا تفعل؟', 'Save the file, unless it is empty. The file is empty. What do you do?'), [B('لا أحفظه', 'I do not save it'), B('أحفظه', 'I save it'), B('أحفظه مرتين', 'I save it twice'), B('أملؤه ثم أحفظه', 'I fill it, and then save it')], B('unless تلغي الأمر الذي قبلها عندما يتحقق ما بعدها.', 'unless stops the order when the part after it is true.')),
    Q(B('أيّ جملة صحيحة؟', 'Which sentence is right?'), ["Call me, unless you are busy.", "Call me, unless you aren't free not.", "Call me, unless of you are busy.", "Call me, unless to be busy."], B('بعد unless تأتي جملة عادية كاملة بلا نفي آخر.', 'unless comes before a normal sentence, with no other not.')),
    Q(B('A and B cost 5 and 9 riyals, respectively. كم ثمن B؟', 'A and B cost 5 and 9 riyals, respectively. How much is B?'), ['9', '5', '14', '4'], B('respectively بالترتيب نفسه: الثاني يأخذ الرقم الثاني.', 'respectively keeps the order, so the second takes the second number.')),
    Q(B('We use chat and email. The former is faster. ما الأسرع؟', 'We use chat and email. The former is faster. Which is faster?'), ['chat', 'email', 'both', 'neither'], B('the former هو الأول من الاثنين اللذين ذُكرا قبلها.', 'the former is the first of the two.')),
    Q(B('Send it to the owner, ___ Mr Hassan. (هو نفسه)', 'Send it to the owner, ___ Mr Hassan. (he is the owner)'), ['i.e.', 'e.g.', 'etc.', 'vs.'], B('المقصود شخص واحد بعينه لا مثال، فنستعمل i.e.', 'We mean exactly one person, so we use i.e.')),
    Q(B('Prices are subject to change. معناها:', 'Prices are subject to change. It means:'), [B('قد تتغير الأسعار', 'the prices can change'), B('الأسعار موضوع مهم', 'prices are an important topic'), B('لن تتغير الأسعار', 'the prices will stay the same'), B('غيّرنا الأسعار أمس', 'we changed the prices yesterday')], B('subject to هنا: قابلة للتغيير في أيّ وقت.', 'Here subject to says that it can happen at any time.')),
    Q(B('An alert is sent at least once. على المستقبل أن يستعد لـ:', 'An alert is sent at least once. The receiver has to be ready for:'), [B('وصول التنبيه نفسه مرتين', 'the same alert, twice'), B('عدم وصول أيّ تنبيه أبداً', 'no alerts at all, ever'), B('تنبيه واحد فقط في اليوم', 'only one alert a day'), B('تنبيه فارغ', 'an empty alert')], B('at least once تعني مرة أو أكثر، فتأكد من الرقم ID.', 'at least once is one time or more, so check the ID.')),
    Q(B('أبسط شكل لـ terminate the process:', 'The plain form of terminate the process:'), ['end the process', 'begin the process', 'commence the process', 'test the process'], B('terminate رسمية، ومعناها ببساطة أن تنهي الشيء.', 'terminate is formal, and it just means end.')),
    Q(B('الأصل: at least 10 seconds. أيّ ملخص صحيح؟', 'The spec: at least 10 seconds. Which summary is right?'), ['10 seconds or more', '10 seconds or less', 'about 10 seconds', 'under 10 seconds'], B('at least هي الحد الأدنى، فالمعنى: عشر ثوانٍ أو أكثر.', 'at least gives the smallest number: ten or more.')),
    Q(B('الأصل فيه SHOULD، وكتب زميلك must في الملخص. ما المشكلة؟', 'The spec has SHOULD, and your teammate wrote must in the summary. What is the problem?'), [B('تغيّرت درجة القاعدة', 'the level of the rule changed'), B('must كلمة عامية', 'must is not formal'), B('لا مشكلة، فالمعنى واحد', 'no problem, they mean the same'), B('يجب أن تُكتب shall', 'it has to be shall')], B('SHOULD تسمح بالترك لسبب قوي، و must لا تسمح.', 'With SHOULD, you can say no for a strong reason. With must, you cannot.')),
    Q(B('أيّ سؤال جيد عن مواصفة؟', 'Which is a good question about a spec?'), ['4.3 does not say how many tries. Three, or more?', 'Why did you write such a bad and unclear section?', 'Can somebody please read this for me and explain it?', 'Is 4.3 OK?'], B('يذكر القسم وما ينقصه، ويعطي احتمالاً للجواب.', 'It names the section and what is missing, and gives a possible answer.')),
    Q(B('The spec does not ___ what happens next.', 'The spec does not ___ what happens next.'), ['say', 'says', 'said', 'saying'], B('بعد does not يأتي الفعل الأصلي دائماً بلا حرف s.', 'After does not comes the base verb, with no s.')),
    Q(B('من الأسبوع 24: The new rule will ___ all our clients.', 'From week 24: The new rule will ___ all our clients.'), ['affect', 'effect', 'affects', 'effective'], B('بعد will يأتي الفعل الأصلي بلا s، والفعل هو affect.', 'After will comes the base verb, and the verb is affect.')),
    Q(B('من الأسبوع 24: The spec has ___ own glossary.', 'From week 24: The spec has ___ own glossary.'), ['its', "it's", 'it is', 'their is'], B('القاموس يخص المواصفة، فالكلمة للملكية: its.', 'The glossary belongs to the spec, so we need its.')),
    Q(B('من الأسبوع 24: ___ steps mean fewer mistakes. (عدد أقل)', 'From week 24: ___ steps mean fewer mistakes. (a smaller number)'), ['Fewer', 'Less', 'Little', 'Lesser'], B('steps تُعد بالأرقام، فنقول fewer ولا نقول less.', 'We count steps, so we say fewer and not less.')),
    Q(B('من الأسبوع 23: I chose this library ___ the other one.', 'From week 23: I chose this library ___ the other one.'), ['over', 'than', 'from', 'against'], B('choose A over B عندما نفضّل الأول على الثاني.', 'We say choose A over B when we like the first one more.')),
    Q(B('من الأسبوع 22: You ___ read all 100 pages. The abstract is enough.', 'From week 22: You ___ read all 100 pages. The abstract is enough.'), ["don't have to", "mustn't", "can't", "shouldn't to"], B('قراءتها كلها ليست ضرورية، ولكنها ليست ممنوعة أيضاً.', 'It is not needed, but you can do it if you like.')),
    Q(B('من الأسبوع 21: While I ___ the spec, I found an error.', 'From week 21: While I ___ the spec, I found an error.'), ['was reading', 'have read', 'am reading', 'readed'], B('عمل مستمر في الماضي قطعه حدث قصير: was مع ing.', 'It was going on when something short happened: was with ing.')),
    T(B('أكمل بكلمة واحدة: MAY means that it is up to ___ .', 'Complete with one word: MAY means that it is up to ___ .'), ['you'], B('up to you تعني أن القرار لك، وهذا معنى MAY.', 'up to you says that you decide, and that is what MAY means.')),
    T(B('أكمل بكلمة واحدة: Read the ___ first. It is a summary in one paragraph.', 'Complete with one word: Read the ___ first. It is a summary in one paragraph.'), ['abstract'], B('abstract هو الملخص القصير الذي يأتي في أول الوثيقة.', 'The abstract is the short summary at the top of a document.')),
    T(B('أكمل بكلمة واحدة: Reply by noon. ___, we will call you. (وإلا)', 'Complete with one word: Reply by noon. ___, we will call you. (if not)'), ['otherwise'], B('Otherwise في أول الجملة تعني: إن لم يحدث ذلك.', 'Otherwise starts the sentence, and means if that does not happen.')),
    T(B('أكمل بكلمة واحدة: Save all orders, ___ of their size.', 'Complete with one word: Save all orders, ___ of their size.'), ['regardless'], B('regardless of تعني أن الحجم لا يهم في هذه القاعدة.', 'regardless of says that the size does not matter.')),
    T(B('أكمل بكلمة واحدة: Tea and coffee are both free, but the ___ is cold. (الثاني)', 'Complete with one word: Tea and coffee are both free, but the ___ is cold. (the second one)'), ['latter'], B('the latter هو الثاني، و the former هو الأول.', 'the latter is the second one, and the former is the first.')),
    T(B('أكمل بكلمة واحدة: I need to check, so I will get back ___ you today.', 'Complete with one word: I need to check, so I will get back ___ you today.'), ['to'], B('get back to you تعني أن أعود إليك بالجواب لاحقاً.', 'get back to you means that I will answer you later.')),
    T(B('من الأسبوع 24. أكمل بكلمة واحدة: This spec is longer ___ the old one.', 'From week 24. Complete with one word: This spec is longer ___ the old one.'), ['than'], B('longer صفة مقارنة، والمقارنة تأخذ than لا then.', 'longer compares two things, so we use than, and not then.')),
    O(B('رتّب قراءة مواصفة جديدة:', 'Put the reading of a new spec in order:'), ['Check that it is not obsolete.', 'Read the abstract.', 'Read the terminology.', 'Read the section that you need.', 'Write a summary with section numbers.'], B('الحداثة، ثم الملخص، ثم المصطلحات، ثم القسم، ثم الكتابة.', 'Is it the right one? Then the abstract, the words, the section, and the summary.')),
    O(B('رتّب السؤال:', 'Put the question in order:'), ['Section 4.3 says that the sender tries again.', 'It does not say how many times.', 'Should it stop after three tries, or go on?', 'For now, we stop after three.'], B('ما تقوله الوثيقة، ثم ما ينقص، ثم الاحتمالان، ثم الحل المؤقت.', 'What it says, what is missing, the two answers, and what you do now.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['You may retry,', 'provided that', 'you wait', 'ten seconds', 'first.'], B('ما يُسمح به أولاً، ثم الشرط بعد provided that.', 'First what you can do, and then the condition after provided that.'))
  ]
};
