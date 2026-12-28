const { B, Q, T, O } = require('../lib');
const SOL = `**1. README (the first lines)**
**Order Helper** sends each new order of a small shop to the store in a minute. It needs n8n and a Telegram account. Start here: Setup in four steps. This is a practice project with test data.

**2. Article: the outline**
- Reader: a shop owner who has never used n8n
- After it, they can: send an alert for each order
- Headings: The problem / What you need / Build it in four steps / Test it / What can go wrong / Next steps
- First sentence of the test part: Test the empty case first. Many orders arrive with no email.

**3. Demo video (five minutes)**
- Sara orders at 11 at night. Now I'm going to press Send. And there it is: the store has the message.
- Let's see what happens when the email is missing.

**4. PR description**
- What: adds a check for orders with no email
- Why: these orders stopped the workflow, and others had to wait
- How I tested it: 100 test orders, 10 of them with no email
- What can break: nothing outside this workflow; to undo it, turn the check off

**5. Email to a client**
Subject: Get each order in a minute
Hi Mr Hassan, I saw that your shop takes orders on the website. I built a small tool that sends each order to the store at once. Here is a two-minute demo: example.com/demo. Would Tuesday at 11 work for a short call?

**6. Practice interview: my notes**
- Good: clear story, honest about the numbers, I asked three questions
- Work on: I spoke too fast at the start

**7. What I learned in 24 weeks**
I used to translate every word. Now I read docs without stopping. My first README had two lines, and this one has a full setup. I still speak slowly, and I can't follow fast films yet. By the end of June, I'll have recorded ten more demos.

`;
module.exports = {
  title: B('مراجعة نصف الرحلة والاختبار', 'Half-way review and test'),
  goal: B('تراجع ستة أشهر، وتسلّم مشروعاً واحداً يجمع القراءة والكتابة والكلام، ثم تؤدي الاختبار. يُفتح الأسبوع 25 عندما تحصل على 70% أو أكثر.', 'Look back at six months, and finish one project that joins reading, writing and speaking. Then take the test. Week 25 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: افتح آخر رسالة كتبتها، واختبر كل its و then و to و your فيها.', 'Day 1: open the last message that you wrote, and test each its, then, to and your.'),
    B('اليوم 2: اكتب من الذاكرة جملة لكل من: affect، و lend، و lose، و fewer، و eventually.', 'Day 2: from memory, write a sentence with each: affect, lend, lose, fewer, eventually.'),
    B('اليوم 3: خذ فقرة قديمة، واحذف خُمس كلماتها.', 'Day 3: take an old paragraph, and take out a fifth of its words.'),
    B('اليوم 4: اقرأ أول جملة من كل فقرة في مقالك. هل تكفي لفهمه؟', 'Day 4: read the first sentence of each paragraph in your article. Is it enough to understand it?'),
    B('اليوم 5: قل خطتك بصوت عالٍ: By the end of …, I’ll …', 'Day 5: say your plan aloud: By the end of …, I’ll …'),
    B('من الشهر السادس: قصة STAR، ورسالة تفاوض، وبطاقة مشروع. واحدة من كل نوع بلا نظر.', 'From month 6: a STAR story, a message about an offer, and a project card. One of each, without looking.')
  ],
  project: B('**مشروع الشهر السادس: نصف الطريق**. اختر مشروعاً تقنياً واحداً بنيته، وسلّم عنه بالإنجليزية في مجلد `month-06`:\n1. `README.md`: ما هو، ولمن، والإعداد في خطوات.\n2. `article.md`: مقال من 600 إلى 900 كلمة، من مخطط، وحُرر في ثلاث جولات.\n3. فيديو عرض من خمس دقائق.\n4. `pr.md`: وصف PR كامل لتعديل حقيقي أو تجريبي.\n5. `email.md`: إيميل يعرض المشروع على عميل متخيَّل.\n6. مقابلة تجريبية من 20 دقيقة عن المشروع، وملاحظاتك عليها.\n7. `half-way.md`: ماذا تعلمت في 24 أسبوعاً، في عشر جمل، وخطتك للأشهر الستة القادمة.\n\nهذا عمل يومين أو ثلاثة، لا يوم واحد. خذ وقتك.\n\nلا ترسل الإيميل إلى أحد، ولا تنشر شيئاً فيه بيانات حقيقية.', '**Month 6 project: half-way**. Choose one technical project that you built, and make these in English, in a folder called `month-06`:\n1. `README.md`: what it is, for whom, and the setup in steps.\n2. `article.md`: an article of 600 to 900 words, from an outline, edited in three rounds.\n3. A demo video of five minutes.\n4. `pr.md`: the full text of a PR for a real or practice change.\n5. `email.md`: an email that shows the project to an imagined client.\n6. A practice interview of 20 minutes about the project, and your notes on it.\n7. `half-way.md`: what you learned in 24 weeks, in ten sentences, and your plan for the next six months.\n\nThis is work for two or three days, and not for one. Take your time.\n\nDo not send the email to anybody, and do not publish anything with real private data.'),
  doneIf: [
    B('شخص لم ير المشروع اتّبع الـ README، ووصل إلى النهاية أو أخبرك أين توقف.', 'Somebody who had not seen the project followed the README to the end, or told you where they stopped.'),
    B('المقال يُفهم من أول جملة في كل فقرة.', 'People can understand the article from the first sentence of each paragraph.'),
    B('الفيديو بين أربع وست دقائق، وفيه حالة خطأ واحدة.', 'The video is four to six minutes long, and shows one error case.'),
    B('الإيميل أقل من 100 كلمة، وفيه طلب واحد.', 'The email is under 100 words, and has one request.'),
    B('مررت على كل الملفات بقائمة كلماتك: its، و then، و affect، وغيرها.', 'You checked all the files with your own list: its, then, affect and the others.'),
    B('كتبت بصدق شيئاً واحداً لا تستطيعه بعد، ومتى ستعود إليه.', 'You wrote one thing honestly that you cannot do yet, and when you will come back to it.')
  ],
  solution: B(SOL + '**لاحظ**\nهذا مثال قصير بأرقام للتدريب، ومقالك أطول منه. الأجزاء كلها تحكي المشروع نفسه بكلمات مختلفة لقراء مختلفين: مطور، وصاحب متجر، ومقابِل. هذا هو ما تدربت عليه ستة أشهر.', SOL + '**Notice**\nThis is a short example with practice numbers, and your article is longer. All the parts tell about the same project in different words for different readers: a developer, the owner of a shop, and an interviewer. That is what you have practised for six months.'),
  pitfalls: [
    B('اختيار مشروع جديد لم تبنه بعد. المشروع هنا موجود، والعمل هو الكتابة والكلام.', 'You choose a new project that is not built yet. Here the project exists, and the work is writing and speaking.'),
    B('كتابة كل شيء في يوم واحد بلا تحرير. اترك ليلة بين المقال وتحريره.', 'You write everything in one day, with no editing. Leave a night between the article and the editing.'),
    B('ترك الذكاء الاصطناعي يكتبه كله. سيسألونك عنه في المقابلة، وستعرف أنت أيضاً.', 'You let an AI write all of it. They will ask you about it in an interview, and you will know too.'),
    B('تأجيل المقابلة التجريبية لأنها مخيفة. هي أكثر جزء ينفعك.', 'You leave out the practice interview because it is scary. It is the part that helps you the most.')
  ],
  test: [
    Q(B('The company changed ___ logo.', 'The company changed ___ logo.'), ['its', "it's", "its'", 'it is'], B('الشعار يخص الشركة، و it is logo لا معنى لها.', 'The logo belongs to the company. it is logo makes no sense.')),
    Q(B('___ late, but ___ report is ready.', '___ late, but ___ report is ready.'), ["They're / their", "Their / they're", 'There / their', "They're / there"], B('they are late، ثم التقرير الذي يخصهم: their.', 'they are late, and then the report that belongs to them.')),
    Q(B('This way is safer ___ the old one.', 'This way is safer ___ the old one.'), ['than', 'then', 'that', 'as'], B('safer صفة مقارنة، وبعدها than دائماً لا then.', 'safer compares two things, so we use than.')),
    Q(B('We have ___ much data for one file.', 'We have ___ much data for one file.'), ['too', 'to', 'two', 'so to'], B('المعنى أكثر من اللازم، فنكتب too بحرفي o ثم much.', 'It is more than is good: too, with two o’s.')),
    Q(B('a client ___ order was lost', 'a client ___ order was lost'), ['whose', "who's", 'who his', 'which his'], B('الطلب يخص العميل، فنربط الجملتين بـ whose.', 'The order belongs to the client, so we use whose.')),
    Q(B('How does this ___ our users?', 'How does this ___ our users?'), ['affect', 'effect', 'affects', 'effects'], B('بعد does يأتي الفعل الأصلي بلا s، والفعل هو affect.', 'After does comes the base verb, and the verb is affect.')),
    Q(B('It had a good ___ on sales.', 'It had a good ___ on sales.'), ['effect', 'affect', 'effective', 'affected'], B('بعد a good نحتاج اسماً، والاسم هو effect.', 'After a good we need a noun, and the noun is effect.')),
    Q(B('We may ___ the client if we are late.', 'We may ___ the client if we are late.'), ['lose', 'loose', 'lost', 'loss'], B('بعد may يأتي الفعل الأصلي، وهو lose بحرف o واحد.', 'After may comes the base verb: lose, with one o.')),
    Q(B('Can I ___ your laptop for an hour?', 'Can I ___ your laptop for an hour?'), ['borrow', 'lend', 'rent to', 'give'], B('أنا آخذ الشيء لوقت ثم أعيده، فالفعل هو borrow.', 'I take it for a time and give it back: borrow.')),
    Q(B('There are ___ errors this week.', 'There are ___ errors this week.'), ['fewer', 'less', 'little', 'lesser'], B('كلمة errors تُعد بالأرقام، فنقول fewer ولا نقول less.', 'We count errors, so we say fewer and not less.')),
    Q(B('We eventually found it. أيّ معنى؟', 'We eventually found it. Which meaning?'), [B('وجدناه بعد وقت', 'we found it after some time'), B('ربما نجده', 'maybe we will find it'), B('لم نجده', 'we did not find it'), B('وجدناه صدفة', 'we found it by accident')], B('eventually حدث فعلاً لكن متأخراً، وليست ربما.', 'eventually says that it happened, but late. It is not maybe.')),
    Q(B('Names, phone numbers and passwords are ___ data.', 'Names, phone numbers and passwords are ___ data.'), ['sensitive', 'sensible', 'sense', 'principal'], B('sensitive حساسة تحتاج حماية، و sensible عاقل.', 'sensitive data needs care. sensible is about good thinking.')),
    Q(B('Please ___ with your email.', 'Please ___ with your email.'), ['log in', 'login', 'logging', 'log-in to'], B('هذا فعل أمر، والفعل يُكتب كلمتين منفصلتين: log in.', 'It is a command, and the verb has two words.')),
    Q(B('Make a ___ before you start.', 'Make a ___ before you start.'), ['backup', 'back up', 'backs up', 'backed up'], B('بعد a نحتاج اسماً، والاسم كلمة واحدة: backup.', 'After a we need a noun, and the noun is one word.')),
    Q(B('It ___ the network.', 'It ___ the network.'), ['may be', 'maybe', 'maybe is', 'may to be'], B('فعل بكلمتين بعد It، و maybe تأتي في أول الجملة.', 'After It we need a verb in two words. maybe starts a sentence.')),
    Q(B('أقصر شكل: We are able to make a decision now.', 'The shortest form of: We are able to make a decision now.'), ['We can decide now.', 'We are deciding able.', 'Decision now.', 'We have the ability to decide now.'], B('can بدل able to، و decide بدل make a decision.', 'can in place of able to, and decide in place of make a decision.')),
    Q(B('أول جولة تحرير تنظر إلى:', 'The first round of editing looks at:'), ['the meaning', 'the commas', 'the font', 'the links'], B('المعنى أولاً، فقد تحذف فقرات كاملة فلا تتعب في تجميلها.', 'First the meaning: you may take out full paragraphs.')),
    Q(B('الجملة الأولى في الفقرة:', 'The first sentence of a paragraph should:'), [B('تقول الفكرة', 'give the idea'), B('تعتذر', 'say sorry'), B('تقول إنك ستتكلم عن شيء', 'say that you will talk about something'), B('تكون الأطول', 'be the longest')], B('القارئ السريع يقرأ أول الجمل فقط، فضع الفكرة هناك.', 'Fast readers read only first sentences, so put the idea there.')),
    Q(B('في وثيقة التصميم، ماذا فكرت فيه أيضاً ولم تختره:', 'In a design doc, what else you thought about, but did not choose:'), ['alternatives considered', 'context', 'open questions', 'goals'], B('البدائل مع سبب رفض كل واحد منها باختصار.', 'It has the alternatives, with a short reason for each no.')),
    Q(B('معلومة من صفحة شخص آخر:', 'You use a fact from the page of another person. You:'), [B('أكتبها بكلماتي وأذكر المصدر', 'write it in your own words, and name the source'), B('أنسخها وأغيّر كلمتين', 'copy it, and change two words'), B('أنسخها كما هي', 'copy it as it is'), B('أقول إنها فكرتي', 'say that it is your idea')], B('تغيير كلمتين نسخ أيضاً، والمصدر حق لصاحبه.', 'Two changed words are still a copy, and people must know the source.')),
    Q(B("I can't speak without notes ___ .", "I can't speak without notes ___ ."), ['yet', 'still', 'already', 'ever since'], B('الجملة منفية وأتوقع أن أصل، فنضع yet في آخرها.', 'It is negative, and I expect to get there: yet at the end.')),
    Q(B('I ___ a decision yesterday.', 'I ___ a decision yesterday.'), ['made', 'did', 'done', 'maked'], B('كلمة decision تأتي مع make، والماضي منه هو made.', 'It is make a decision, and the past is made.')),
    Q(B("By May, I ___ six projects.", "By May, I ___ six projects."), ["'ll have built", "'ll be build", 'build', 'have build'], B('by مع وقت قادم: سيكون العمل قد انتهى قبله.', 'by and a future time: the work will be finished before it.')),
    Q(B('At ten tomorrow, I ___ to Dubai.', 'At ten tomorrow, I ___ to Dubai.'), ["'ll be flying", "'ll have fly", 'flew', 'am flown'], B('سأكون في وسط الرحلة عند العاشرة: will be مع ing.', 'I will be in the middle of it at ten: will be with ing.')),
    Q(B('هدف جيد فيه:', 'A good goal has:'), [B('شيء محدد وموعد', 'an exact thing and a date'), B('أمنية كبيرة', 'a big wish'), B('مقارنة بصديق', 'a comparison with a friend'), B('خمس مهارات معاً', 'five skills together')], B('عندما يأتي الموعد تعرف هل وصلت أم لا، بلا جدال.', 'On that date, you know if you are there or not.')),
    Q(B('من الأسبوع 23: I chose n8n ___ a script.', 'From week 23: I chose n8n ___ a script.'), ['over', 'than', 'from', 'then'], B('نقول choose A over B عند التفضيل، ثم السبب بعد because.', 'It is choose A over B, and then the reason.')),
    Q(B('من الأسبوع 23: I am ___ in maps.', 'From week 23: I am ___ in maps.'), ['interested', 'interesting', 'interest', 'interests'], B('من يشعر بالاهتمام يأخذ النهاية ed، ومعها in.', 'The person who feels it takes ed, with in.')),
    Q(B("من الأسبوع 22: You ___ come on Friday; it's a day off.", "From week 22: You ___ come on Friday; it's a day off."), ["don't have to", "mustn't to", "haven't", "don't must"], B("ليس ضرورياً، ولكنه مسموح: don't have to.", "It is not needed, but you can: don't have to.")),
    Q(B('من الأسبوع 22: Lina said she ___ call.', 'From week 22: Lina said she ___ call.'), ['would', 'will to', 'can to', 'had to called'], B('في الكلام المنقول ترجع will خطوة إلى الماضي: would.', 'When we report it, will goes into the past: would.')),
    Q(B('من الأسبوع 21: The site ___ when I arrived.', 'From week 21: The site ___ when I arrived.'), ['was failing', 'has failed', 'fails', 'is failing'], B('كان مستمراً في الخلفية وقت وصولي: was مع ing.', 'It was going on when I arrived: was with ing.')),
    Q(B('من الأسبوع 21: توقفت في الجولة التقنية. تقول:', 'From week 21: you are stuck in a technical round. You say:'), ["I'm stuck on this case. Could I have a hint?", 'I give up.', 'Next question.', '(nothing for ten minutes)'], B('تقول أين توقفت، وتطلب إشارة صغيرة، لا الحل.', 'You say where you are, and ask for a small hint.')),
    Q(B('من الشهر الخامس: It rose ___ 5 points, from 20% to 25%.', 'From month 5: It rose ___ 5 points, from 20% to 25%.'), ['by', 'to', 'at', 'until'], B('مقدار الزيادة يأتي بعد by، والرقم الجديد بعد to.', 'The size of the change comes after by, and the new number after to.')),
    T(B('اكتب الشكل القصير من they are:', 'Write the short form of they are:'), ["they're", 'they’re'], B('الفاصلة مكان الحرف a، ولا تخلطها مع their.', 'The apostrophe is in the place of the a. Do not mix it up with their.')),
    T(B('أكمل بكلمة واحدة: Test it first, and ___ send it. (بعد ذلك)', 'Complete with one word: Test it first, and ___ send it. (after that)'), ['then'], B('ترتيب في الزمن، ويمكن أن نقول after that.', 'It is an order in time: you can say after that.')),
    T(B('أكمل بكلمة واحدة: Could you ___ me your charger? (تعطيني إياه لوقت)', 'Complete with one word: Could you ___ me your charger? (you give it for a time)'), ['lend'], B('الشخص الآخر يعطيك الشيء لوقت، فالفعل lend ثم me.', 'They give it for a time, so it is lend, and then me.')),
    T(B('أكمل بكلمة واحدة: Thanks a ___ !', 'Complete with one word: Thanks a ___ !'), ['lot', 'million'], B('a lot تُكتب كلمتين دائماً، ولا توجد alot.', 'a lot is always two words. alot does not exist.')),
    T(B('أكمل بكلمة واحدة: ___ to the docs, it is free.', 'Complete with one word: ___ to the docs, it is free.'), ['according'], B('According to ثم المصدر الذي أخذت منه المعلومة.', 'It is According to, and then the source of the fact.')),
    T(B('أكمل بكلمة واحدة: I used to ___ every word. Now I do not. (translate)', 'Complete with one word: I used to ___ every word. Now I do not. (translate)'), ['translate'], B('بعد used to يأتي الفعل الأصلي بلا أيّ نهاية: لا ed ولا ing.', 'After used to comes the base verb, with no ending.')),
    T(B('من الأسبوع 21. أكمل بكلمة واحدة: I look forward to ___ from you. (hear)', 'From week 21. Complete with one word: I look forward to ___ from you. (hear)'), ['hearing'], B('كلمة to هنا حرف جر، فيأتي الفعل بعدها بنهاية ing.', 'Here to is a preposition, so the verb takes ing.')),
    O(B('رتّب كتابة مقال:', 'Put the writing of an article in order:'), ['Decide who reads it.', 'Write the headings.', 'Write the first draft.', 'Edit it in three rounds.', 'Ask a reader to try it.'], B('القارئ، ثم المخطط، ثم المسودة، ثم التحرير، ثم التجربة.', 'The reader, the outline, the draft, the editing, and a real test.')),
    O(B('رتّب الفقرة:', 'Put the paragraph in order:'), ['Back up your data every day.', 'One wrong click can delete a year of work.', 'Last month, it happened to a shop in our street.', 'In short, five minutes a day can save your business.'], B('الفكرة، ثم السبب، ثم المثال، ثم الخلاصة.', 'The idea, the reason, an example, and then the end.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['By the end of June,', "I'll have recorded", 'ten demos', 'without notes.'], B('الموعد، ثم will have مع التصريف الثالث، ثم المفعول.', 'The date, will have with the third form, and then the object.'))
  ]
};
