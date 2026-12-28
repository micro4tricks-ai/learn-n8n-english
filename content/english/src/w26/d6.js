const { B, Q, T, O } = require('../lib');
const SOL = `**1. What it does and where it starts**
Order Helper is a small tool for shops. The entry point is app.js. A request comes in there, and goes to parse_order. That calls ensure_client, and in the end the order is saved. It seems to send the alert in the background, but I have not checked that part yet.

**2. The last three releases**
| Version | What matters | For us |
|---|---|---|
| 3.1.0 | Added: alerts by chat | nothing to do |
| 3.0.0 | BREAKING: get_user has been renamed to fetch_user | we use it in 3 places |
| 2.9.4 | Security: closed a hole in the login | upgrade soon |
The upgrade path is 2.9 first, and then 3.0.

**3. Three open issues**
- #88: the export stops with big files. Confirmed, open since May. Workaround: one month at a time.
- #91: somebody wants Arabic dates. Help wanted, and nobody works on it yet.
- #75: slow start on Windows. No answer for two months. As far as I can tell, nobody can reproduce it.

**4. The story of one file**
alerts.js was created in 2022. At first, it only sent emails. In version 3, they moved the settings into a new file. Since then, it has not changed much. One strange line was added to help an old store app. The reason is in PR #52.

**5. A comment that I would write on #88**
I can reproduce this on version 3.1, on Windows 11. It only happens when the file has more than 1,000 rows. It does not happen on 2.9. I can test a fix if you need it.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع الأسبوع، وتكتب «تقرير قارئ» عن مشروع حقيقي، ثم تؤدي الاختبار. يُفتح الأسبوع 27 عندما تحصل على 70% أو أكثر.', 'Look back at the week, write a «reader’s report» on a real project, and then take the test. Week 27 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: افتح ملفاً لا تعرفه، وخمّن عمل خمس دوال من أسمائها.', 'Day 1: open a file that you do not know, and guess what five functions do from their names.'),
    B('اليوم 2: قل الفرق بصوت عالٍ: deprecated و removed، ثم minor و major.', 'Day 2: say the difference aloud: deprecated and removed, and then minor and major.'),
    B('اليوم 3: اقرأ مشكلة طويلة في أربع دقائق، ولخّصها في أربعة أسطر.', 'Day 3: read a long issue in four minutes, and write it in four lines.'),
    B('اليوم 4: أعد كتابة Any update??? بثلاث طرق مهذبة.', 'Day 4: write Any update??? again in three polite ways.'),
    B('اليوم 5: اكتب ثلاث رسائل commit: feat، و fix، و docs.', 'Day 5: write three commit messages: feat, fix and docs.'),
    B('من الأسبوع 25: ابحث عن MUST و MAY في صفحة Semantic Versioning.', 'From week 25: look for MUST and MAY on the page of Semantic Versioning.')
  ],
  project: B('**مشروع الأسبوع: تقرير قارئ**. اختر مشروعاً مفتوح المصدر تستعمله، واكتب عنه بالإنجليزية صفحة إلى صفحتين في `week-26/report.md`:\n1. ماذا يفعل، ومن أين يبدأ، ورحلة طلب واحد فيه.\n2. آخر ثلاثة إصدارات: ما المهم فيها؟ وماذا يعني لنا؟\n3. ثلاث مشكلات مفتوحة وحالة كل واحدة.\n4. قصة ملف واحد من تاريخه.\n5. تعليق مفيد كنت ستكتبه على مشكلة منها.\n\nثم سجّل ملخصاً من ثلاث دقائق.\n\nلا تنشر التعليق إلا إن جرّبت بنفسك، وكان فيه جديد، وبلا بيانات خاصة.', '**Week project: a reader’s report**. Choose an open-source project that you use, and write one or two pages about it in English, in `week-26/report.md`:\n1. What it does, where it starts, and the way of one request through it.\n2. The last three releases: what matters, and what does it mean for us?\n3. Three open issues, and where each one stands.\n4. The story of one file, from its history.\n5. A helpful comment that you would write on one of the issues.\n\nThen record a summary of three minutes.\n\nPost the comment only if you tried it yourself, it says something new, and it has no private data.'),
  doneIf: [
    B('كل معلومة في التقرير لها رابط: ملف، أو إصدار، أو مشكلة، أو PR.', 'Every fact in the report has a link: a file, a release, an issue or a PR.'),
    B('فرّقت بين ما رأيته وما تظنه: I can see that، و It seems to.', 'You separated what you saw from what you think: I can see that, It seems to.'),
    B('جدول الإصدارات فيه عمود «ماذا يعني لنا».', 'The table of releases has a column for what it means for you.'),
    B('كل مشكلة لها حالة: مؤكدة، أو مدمجة، أو بلا رد.', 'Each issue has a state: confirmed, merged, or no answer.'),
    B('قصة الملف فيها At first و Since then و Today أو ما يشبهها.', 'The story of the file has At first, Since then, Today, or words like them.'),
    B('التسجيل بين دقيقتين ونصف وثلاث دقائق ونصف.', 'The recording is between two and a half and three and a half minutes long.')
  ],
  solution: B(SOL + '**لاحظ**\nالمشروع والأرقام هنا للتدريب. لاحظ أين يقول الكاتب إنه لم يتأكد: It seems to، و I have not checked، و As far as I can tell. هذا يجعل باقي التقرير موثوقاً.', SOL + '**Notice**\nThe project and the numbers here are for practice. See where the writer is not sure: It seems to, I have not checked, As far as I can tell. That is why we can trust the rest of the report.'),
  pitfalls: [
    B('اختيار مشروع ضخم مثل نظام تشغيل. اختر مكتبة صغيرة تستعملها.', 'You choose something very big, like an operating system. Choose a small library that you use.'),
    B('نسخ سجل التغييرات كما هو. اكتب ما يعنيه لك أنت.', 'You copy the changelog as it is. Write what it means for you.'),
    B('كتابة Closed كأنها Fixed. افتح المشكلة واقرأ السبب.', 'You write Closed as if it is Fixed. Open the issue and read the reason.'),
    B('الخجل من كتابة I have not checked. القارئ يحتاج أن يعرف ذلك.', 'You are shy to write I have not checked. The reader needs to know it.')
  ],
  test: [
    Q(B('ماذا تفعل has_email؟', 'What does has_email do?'), [B('تجيب بنعم أو لا', 'it answers yes or no'), B('ترسل إيميلاً', 'it sends an email'), B('تنشئ إيميلاً إن لم يوجد', 'it makes an email if there is none'), B('تحذف الإيميل', 'it deletes the email')], B('الأسماء التي تبدأ بـ is و has تجيب بنعم أو لا.', 'Names that start with is and has answer yes or no.')),
    Q(B('الملف الذي يبدأ منه البرنامج اسمه:', 'The file where the program starts is the:'), ['entry point', 'call site', 'upgrade path', 'end of life'], B('entry point باب البرنامج، و call site مكان استدعاء.', 'The entry point is the door. A call site is a place that calls.')),
    Q(B('It ___ to save the file twice.', 'It ___ to save the file twice.'), ['seems', 'looks', 'seem', 'seeming'], B('seems to ثم الفعل، أما looks فتأتي معها like.', 'It is seems to and then the verb. looks comes with like.')),
    Q(B('It looks ___ an old test.', 'It looks ___ an old test.'), ['like', 'to', 'as', 'that'], B('قبل الاسم نقول looks like، بلا to وبلا as.', 'Before a noun, we say looks like, with no to or as.')),
    Q(B('أيّ سؤال جيد لصاحب الكود؟', 'Which is a good question for the author?'), ['I think this is in seconds. Is that right?', 'Why is this code so hard to read and so long?', 'Can you explain the full project to me?', 'What is this?'], B('يقول ما فهمه أولاً، ثم يسأل سؤالاً صغيراً.', 'It says what you understand, and then asks one small thing.')),
    Q(B('TODO فوق سطر تعني:', 'TODO above a line means:'), [B('عمل لم يتم بعد', 'work that is not done yet'), B('ممنوع اللمس', 'do not touch it'), B('خلل أُصلح أمس', 'a bug that was fixed yesterday'), B('كود سريع جداً', 'very fast code')], B('ترك الكاتب ملاحظة لنفسه عن عمل سيأتي فيما بعد.', 'The author left a note about work that comes later.')),
    Q(B('في أيّ قسم تجد ثغرة أُغلقت؟', 'Where do you find a hole that was closed?'), ['Security', 'Added', 'Deprecated', 'Changed'], B('Security للثغرات، وهو سبب قوي للترقية بسرعة.', 'Security is for holes, and it is a strong reason to upgrade.')),
    Q(B('Removed: the old login page. ماذا يعني لمن يستعملها؟', 'Removed: the old login page. What does it mean for the people who use it?'), [B('لن تعمل عندهم بعد الترقية', 'it will not work after they upgrade'), B('ستعمل سنة أخرى بعد الترقية', 'it will work for one more year'), B('صارت أسرع', 'it is faster now'), B('لا شيء', 'nothing')], B('removed حُذفت فعلاً، أما deprecated فما زالت تعمل.', 'removed is gone. deprecated still works for now.')),
    Q(B('من 1.8.2 إلى 1.8.3. ما نوع التغيير؟', 'From 1.8.2 to 1.8.3. What kind of change is it?'), ['a patch', 'a minor version', 'a major version', 'a beta'], B('تغيّر الرقم الأخير فقط، وهو رقم الإصلاحات الصغيرة.', 'Only the last number changed, and that one is for fixes.')),
    Q(B('Version 2 reaches end of life in June. بعد يونيو:', 'Version 2 reaches end of life in June. After June:'), [B('لا إصلاحات للإصدار 2', 'version 2 gets no more fixes'), B('يتوقف الإصدار 2 عن العمل في كل الأجهزة', 'version 2 stops working on every computer'), B('يصير الإصدار 2 مجانياً', 'version 2 is free'), B('يصدر الإصدار 2', 'version 2 comes out')], B('يستمر في العمل، ولكن بلا إصلاحات أمنية، وهذا خطر.', 'It still runs, but with no security fixes, and that is a danger.')),
    Q(B('The option no longer ___ any effect.', 'The option no longer ___ any effect.'), ['has', 'have', 'having', 'is'], B('الفاعل مفرد، و no longer تأتي قبل الفعل has.', 'The option is one thing, and no longer comes before has.')),
    Q(B('The limit now ___ to 50.', 'The limit now ___ to 50.'), ['defaults', 'default', 'is default', 'defaulting'], B('default هنا فعل، ومع الفاعل المفرد يأخذ s.', 'Here default is a verb, and it takes an s with one thing.')),
    Q(B('ما أول شيء تفعله قبل ترقية حقيقية؟', 'What do you do before a real upgrade?'), [B('نسخة احتياطية وتجربة على نسخة أخرى', 'a backup, and a try on a test copy'), B('إرسال Nothing will break إلى العميل', 'tell the client that nothing will break'), B('حذف الإصدار القديم', 'delete the old version'), B('الترقية ليلة الإطلاق', 'upgrade on the night of the launch')], B('تحتاج طريق رجوع، وتحتاج أن ترى الأعطال قبل العميل.', 'You need a way back, and you want to see the problems first.')),
    Q(B('good first issue تعني أن المشكلة:', 'good first issue means that the issue is:'), [B('مناسبة لمن يشارك لأول مرة', 'good for people who are new to the project'), B('أول مشكلة كُتبت في المشروع', 'the first one that was written in the project'), B('الأخطر', 'the most dangerous'), B('حُلّت', 'done')], B('هي صغيرة وواضحة، وأفضل بداية لمساهمتك الأولى.', 'It is small and clear, and the best place for you to start.')),
    Q(B('This is working as intended. ماذا يقول لك؟', 'This is working as intended. What do they tell you?'), [B('هذا ليس خللاً عندنا', 'for us, this is not a bug'), B('سنصلحه في الإصدار القادم', 'we will fix it in the next version'), B('لا نستطيع أن نراه', 'we cannot see it'), B('كلامك غير واضح', 'you are not clear')], B('هكذا أراده الكاتب، فاطلب تغييراً لا إصلاحاً.', 'The author wants it like this, so ask for a change, not a fix.')),
    Q(B('We’ll consider it. هل تعد العميل بموعد؟', 'We’ll consider it. Can you give your client a date?'), [B('لا، فهي ليست وعداً', 'no, it is not a promise'), B('نعم، الأسبوع القادم', 'yes, next week'), B('نعم، مع الإصدار القادم', 'yes, with the next version'), B('لا، لأنهم رفضوا', 'no, because they said no')], B('معناها ربما، بلا أيّ موعد وبلا أيّ التزام منهم.', 'It means maybe, with no date and no promise.')),
    Q(B('merged but not released. أين الإصلاح الآن؟', 'merged but not released. Where is the fix now?'), [B('في الكود، وليس في إصدار بعد', 'in the code, but not in a version yet'), B('عند كل المستخدمين منذ أمس', 'with all the users, since yesterday'), B('أُلغي', 'it was undone'), B('لم يُكتب بعد', 'nobody wrote it yet')], B('يصل إلى الناس عندما يصدر إصدار جديد فيه الإصلاح.', 'People get it when a new version comes out.')),
    Q(B('Is this related ___ issue 88?', 'Is this related ___ issue 88?'), ['to', 'with', 'for', 'by'], B('related to دائماً، ثم الشيء الذي له علاقة به.', 'It is always related to, and then the other thing.')),
    Q(B('عندك المشكلة نفسها بلا جديد. ما الأفضل؟', 'You have the same problem, and nothing new. What is best?'), ['Press 👍 on the first comment.', 'Write +1 so that everybody gets a message.', 'Write to all the maintainers with @.', 'Open the same issue again.'], B('علامة 👍 تُحسب، ولا تزعج كل من يتابع المشكلة.', '👍 counts, and does not disturb everyone who follows it.')),
    Q(B('ما الناقص؟ «Workaround: use small files. Tested on 3.1.»', 'What would make it better? «Workaround: use small files. Tested on 3.1.»'), ['Note that it takes longer.', 'Please hurry up and fix it for us now.', 'I am a very good developer.', '+1'], B('الحل المؤقت له ثمن، والقارئ يحتاج أن يعرفه.', 'A workaround has a price, and the reader needs to know it.')),
    Q(B('أيّ متابعة مهذبة؟', 'Which one is a polite follow-up?'), ['Would a PR for this be welcome?', 'Why does nobody answer me here? It is two weeks!', 'Any news? Any news? Any news?', 'Fix it.'], B('تعرض أن تكتب الإصلاح بنفسك، وتسأل قبل أن تبدأ.', 'It offers your own work, and asks before you start.')),
    Q(B('أيّ إغلاق أنفع لمن يبحث بعد سنة؟', 'Which ending helps a person who searches a year later?'), ['Solved: my key was too old, so I made a new one.', 'Solved! Thank you so much to everybody who helped me!', 'Never mind.', 'Fixed.'], B('يذكر السبب والحل، فيستفيد منه من يأتي بعدك.', 'It gives the reason and the answer for the next person.')),
    Q(B('تعديل README فقط. رسالة commit:', 'Only the README changed. The commit message is:'), ['docs: explain the setup', 'feat: explain the setup', 'fix!: explain the setup', 'test: explain the setup'], B('نوع docs للوثائق وحدها، بلا أيّ تغيير في الكود.', 'docs is for the docs only, with no change in the code.')),
    Q(B('علامة ! في feat!: تعني:', 'The ! in feat!: means:'), [B('يعطل شيئاً قديماً', 'it breaks something old'), B('مهم وجميل جداً', 'it is very nice and important'), B('كُتب بسرعة', 'it was written in a hurry'), B('للتجربة فقط', 'it is only for testing')], B('هي تحذير: من يستعمل القديم عليه أن يغيّر شيئاً.', 'It is a warning: people with the old one have to change something.')),
    Q(B('The file ___ in 2022.', 'The file ___ in 2022.'), ['was created', 'has created', 'is created', 'has been created'], B('حدث انتهى وله تاريخ، والملف لا يُنشئ نفسه.', 'It is over and has a date, and a file does not create itself.')),
    Q(B('revert «feat: new menu» تعني:', 'revert «feat: new menu» means:'), [B('أُلغي تعديل القائمة الجديدة', 'the change with the new menu was undone'), B('أُضيفت قائمة ثانية', 'a second menu was added'), B('نُقلت القائمة إلى ملف آخر', 'the menu went to another file'), B('صارت القائمة أسرع', 'the menu is faster')], B('revert يعيد الكود كما كان قبل ذلك التعديل.', 'revert brings the code back to how it was before.')),
    Q(B('من الأسبوع 25: Clients SHOULD wait ten seconds. إن لم تنتظر:', 'From week 25: Clients SHOULD wait ten seconds. If you do not wait:'), [B('يجب أن يكون عندك سبب قوي', 'you need a strong reason'), B('لا يهم أبداً', 'it does not matter at all'), B('هذا ممنوع في كل الحالات', 'it is never allowed'), B('ينتظر الخادم بدلاً منك', 'the server waits for you')], B('SHOULD أضعف من MUST، ولكنها ليست اختيارية.', 'SHOULD is weaker than MUST, but it is not up to you.')),
    Q(B('من الأسبوع 25: Use a chat app, ___ Telegram. (مثال)', 'From week 25: Use a chat app, ___ Telegram. (an example)'), ['e.g.', 'i.e.', 'etc.', 'cf.'], B('e.g. للأمثلة، و i.e. لتقول ما تقصده بالضبط.', 'e.g. gives an example. i.e. says exactly what you mean.')),
    Q(B('من الأسبوع 25: Retry, ___ the server says stop.', 'From week 25: Retry, ___ the server says stop.'), ['unless', 'otherwise', 'provided', 'regardless'], B('unless تعني هنا: أعد المحاولة إلا إذا قال الخادم توقف.', 'unless means: but not if the server says stop.')),
    Q(B('من الأسبوع 24: It had a big ___ on speed.', 'From week 24: It had a big ___ on speed.'), ['effect', 'affect', 'effective', 'affected'], B('بعد a big نحتاج اسماً، والاسم هو effect.', 'After a big we need a noun, and the noun is effect.')),
    Q(B('من الأسبوع 23: He is interested ___ open source.', 'From week 23: He is interested ___ open source.'), ['in', 'on', 'with', 'at'], B('interested in دائماً، ثم الشيء الذي يهمّه.', 'It is always interested in, and then the thing.')),
    Q(B('من الأسبوع 22: She said the fix ___ ready.', 'From week 22: She said the fix ___ ready.'), ['was', 'is being', 'be', 'were'], B('في الكلام المنقول ترجع is إلى الماضي: was.', 'When we report it, is goes back to the past: was.')),
    T(B('أكمل بكلمة واحدة: As far as I can ___, nobody uses it.', 'Complete with one word: As far as I can ___, nobody uses it.'), ['tell', 'see'], B('العبارة تقول إن هذا ما وجدته، وقد أكون مخطئاً.', 'It says that this is what you found, and you may be wrong.')),
    T(B('أكمل بكلمة واحدة: Replace the old name ___ the new one.', 'Complete with one word: Replace the old name ___ the new one.'), ['with'], B('replace A with B: القديم أولاً، ثم الجديد.', 'It is replace A with B: first the old one, then the new one.')),
    T(B('أكمل بكلمة واحدة: It has been ___ to fetch_user. (rename)', 'Complete with one word: It has been ___ to fetch_user. (rename)'), ['renamed'], B('بعد has been يأتي التصريف الثالث: renamed.', 'After has been comes the third form: renamed.')),
    T(B('أكمل بكلمة واحدة: Sorry for the ___ ! It was my setup.', 'Complete with one word: Sorry for the ___ ! It was my setup.'), ['noise'], B('noise هنا رسائل لم تكن لازمة وأزعجت الناس.', 'Here noise is messages that nobody needed.')),
    T(B('أكمل بكلمة واحدة: Since ___, it has not changed. (منذ ذلك الوقت)', 'Complete with one word: Since ___, it has not changed. (from that time)'), ['then'], B('Since then مع has أو have والتصريف الثالث.', 'Since then comes with has or have, and the third form.')),
    T(B('أكمل بكلمة واحدة: I ___ reproduce this. It works for me. (لا أستطيع)', 'Complete with one word: I ___ reproduce this. It works for me. (it does not happen here)'), ["can't", 'cannot', 'can’t', "couldn't"], B("I can't reproduce this تعني أن الخلل لا يظهر عندي.", "I can't reproduce this means that the bug does not happen here.")),
    T(B('من الأسبوع 25. أكمل بكلمة واحدة: Section 3 refers ___ another document.', 'From week 25. Complete with one word: Section 3 refers ___ another document.'), ['to'], B('refer to دائماً، ثم الشيء الذي يشير إليه.', 'It is always refer to, and then the thing.')),
    O(B('رتّب قراءة مشكلة طويلة:', 'Put the reading of a long issue in order:'), ['Look at the title and the state.', 'Read the first comment.', 'Read the last five comments.', 'Look for a workaround with many 👍.', 'Write a summary in four lines.'], B('الحالة، ثم الخلل، ثم النهاية، ثم الحل المؤقت، ثم التلخيص.', 'The state, the bug, the end, the workaround, and then the summary.')),
    O(B('رتّب رسالة الترقية:', 'Put the upgrade message in order:'), ["I'd like to upgrade from 2.8 to 3.0 on Sunday.", 'The old version gets no more fixes.', 'One function has a new name.', 'If it goes wrong, we go back in ten minutes.'], B('ماذا سنفعل، ثم لماذا، ثم ما يتغير، ثم طريق الرجوع.', 'What, why, what changes, and then the way back.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['This line', 'was added', 'in 2024', 'to fix', 'a bug.'], B('الشيء أولاً، ثم المجهول، ثم الوقت، ثم السبب بعد to.', 'The thing, the passive, the time, and then the reason with to.'))
  ]
};
