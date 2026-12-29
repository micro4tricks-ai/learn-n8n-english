const { B, Q, T, O } = require('../lib');
const SOL = `**Docs for «Order alerts»** (the project and the numbers in this example are invented)

**docs/style-guide.md**
We follow the Google developer documentation style guide. These are our own rules:
- We write **workflow**, not flow or scenario. We write **sign in** (verb) and **sign-in** (noun).
- We use American spelling.
- Our voice is friendly, clear and calm.

**docs/tutorial-first-alert.md** (tutorial)
In this tutorial, you will send your first order alert. It takes about 15 minutes. You need a Telegram account. You don't need any experience with n8n.
1. In the left menu, click **Workflows**. You should see an empty list.
2. Click **Add workflow**. A new page opens.
…
Well done! You have sent your first alert. Next: **Retry a failed order**.

**docs/retry-a-failed-order.md** (how-to guide)
This guide shows you how to retry an order that failed.
1. In the left menu, click **Executions**.
2. To see only the failed orders, choose **Error** in the filter.
3. Open the order, and click **Retry**.

**Note:** If the order fails again, see **Error messages**.

**docs/settings.md** (reference)
| Name | Type | Default | Description |
|---|---|---|---|
| \`retries\` | number | 3 | How many times the app tries again. Maximum: 10. |
| \`timeout\` | number | 5 | The time to wait for an answer, in seconds. |

**docs/why-a-queue.md** (explanation)
You can think of the queue as a line in a shop. We chose it because orders were lost when n8n restarted. This has a downside: one more service to watch.

**docs/report.md** (before and after)
| | Before | After |
|---|---|---|
| Pages | 1 long README | 9 short pages |
| simply, just, easy | 14 | 0 |
| Time for a new person to send an alert | 50 minutes | 18 minutes (one person, one test) |

One reader is not enough to be sure, so I will test it with two more people.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تعيد كتابة توثيق أحد مشاريعك بمستوى احترافي، وتجرّبه مع قارئ حقيقي، ثم تؤدي الاختبار. يُفتح الأسبوع 31 عندما تحصل على 70% أو أكثر.', 'Write the docs of one of your projects again at a professional level, try them with a real reader, and then take the test. Week 31 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: حوّل جملة فيها the user و will إلى you والمضارع.', 'Day 1: take a sentence with the user and will, and write it with you in the present.'),
    B('اليوم 2: قل ثلاث كلمات فيها تعالٍ، وماذا تكتب بدلاً منها.', 'Day 2: say three words that talk down to the reader, and what you write in their place.'),
    B('اليوم 3: اكتب خطوة واحدة: المكان، ثم الفعل، ثم ما يراه القارئ.', 'Day 3: write one step: the place, the verb, and what the reader sees.'),
    B('اليوم 4: قل الأنواع الأربعة وسؤال القارئ في كل واحد.', 'Day 4: say the four kinds of docs, and what the reader asks in each one.'),
    B('اليوم 5: اكتب تعليق مراجعة نافعاً على خطوة لم تعمل.', 'Day 5: write a useful review comment about a step that did not work.'),
    B('من الأسبوع 29: قل هدفاً يمكن قياسه لتوثيق مشروعك.', 'From week 29: say a goal for your docs that you can measure.')
  ],
  project: B('**مشروع الأسبوع: توثيق بمستوى احترافي**. اختر مشروعاً بنيته، واكتب بالإنجليزية في مجلد `docs/`:\n1. `style-guide.md`: صفحة واحدة، وفيها word list من ثمانية أسطر أو أكثر.\n2. درس واحد للمبتدئ (tutorial).\n3. ثلاثة أدلة خطوات (how-to guides).\n4. مرجع كامل للإعدادات (reference).\n5. صفحة شرح واحدة عن أهم قرار (explanation).\n6. `report.md`: قبل وبعد في جدول صغير.\n\nثم اطلب من شخص واحد أن يتبع الدرس وأنت صامت، وأصلح كل مكان توقف عنده.\n\nاختياري: أضف Vale وفحص الروابط إلى الفحوص الآلية. من دونهما، ابحث بيدك عن كلمات القائمة.', '**Week project: docs at a professional level**. Choose a project that you built, and write in English, in the folder `docs/`:\n1. `style-guide.md`: one page, with a word list of eight lines or more.\n2. One tutorial for a beginner.\n3. Three how-to guides.\n4. A full reference of the settings.\n5. One explanation of the most important decision.\n6. `report.md`: before and after, in a small table.\n\nThen ask one person to follow the tutorial while you stay silent, and fix each place where they stopped.\n\nIf you like, add Vale and a check for dead links to your automatic checks. Without them, search by hand for the words on your list.'),
  doneIf: [
    B('كل صفحة من نوع واحد من الأنواع الأربعة.', 'Each page is only one of the four kinds.'),
    B('لا simply ولا just ولا easy في الخطوات.', 'There is no simply, just or easy in the steps.'),
    B('العناوين كلها sentence case، والأزرار بخط عريض.', 'All headings are in sentence case, and buttons are in bold.'),
    B('جرّبت كل خطوة بنفسك على حساب أو جهاز نظيف.', 'You did every step yourself, on a clean account or machine.'),
    B('شخص واحد على الأقل أنهى الدرس بلا مساعدتك.', 'At least one person finished the tutorial without your help.'),
    B('التقرير فيه أرقام حقيقية، ويقول كم شخصاً جرّب.', 'The report has real numbers, and says how many people tried it.')
  ],
  solution: B(SOL + '**لاحظ**\nلكل صفحة أول سطر يقول نوعها: In this tutorial، أو This guide shows you how to. والتقرير لا يبالغ: شخص واحد جرّب، وهو يقول ذلك.', SOL + '**Notice**\nThe first line of each page says what kind it is: In this tutorial, or This guide shows you how to. The report does not claim too much: only one person tried it, and it says so.'),
  pitfalls: [
    B('كتابة دليل أسلوب طويل بدل التوثيق نفسه. صفحة واحدة، ثم ابدأ.', 'You write a long style guide, and no docs. Write one page, and then start.'),
    B('درس فيه خيارات كثيرة. اختر طريقاً واحداً، وانقل الباقي.', 'Your tutorial has many options. Choose one way, and move the others.'),
    B('كتابة الخطوات من الذاكرة. افتح التطبيق واكتب ما تراه.', 'You write the steps from memory. Open the app, and write what you see.'),
    B('مساعدة القارئ وهو يجرّب. اصمت واكتب أين توقف.', 'You help the reader during the test. Stay silent, and write where they stop.')
  ],
  test: [
    Q(B('فريق من خمسة يكتب التوثيق. لماذا دليل أسلوب؟', 'Five people write the docs. Why do they need a style guide?'), [B('لتبدو الصفحات بصوت واحد', 'so that the pages sound like one person'), B('ليكتب كل واحد منهم بأسلوبه الخاص بحرية', 'so that each one can write in their own way'), B('ليصير النص أطول', 'to make the text longer'), B('لأن القانون يطلبه', 'because the law says so')], B('القارئ لا يلاحظ أن الكاتب تغيّر، فلا يتوقف.', 'The reader does not see that the writer changed.')),
    Q(B('أيّ جملة بصيغة المخاطَب؟', 'Which sentence is in the second person?'), ['You can add up to ten people.', 'The administrator can add up to ten people here.', 'We can add ten people.', 'They can add ten people.'], B('second person هي صيغة you: نخاطب القارئ نفسه.', 'The second person is the form with you: we talk to the reader.')),
    Q(B('When the disk is full, the app ___ .', 'When the disk is full, the app ___ .'), ['stops', 'will stops', 'stopping', 'stop'], B('حقيقة تحدث كل مرة: مضارع بسيط، ومعه s للمفرد.', 'It is true every time: the present, with an s for one app.')),
    Q(B('أيّ رسالة خطأ أفضل؟', 'Which error message is better?'), ['We couldn’t open the file. Check its name, and try again.', 'Oh no! Something went terribly wrong, so sorry about that!!!', 'Error 0x80.', 'You did it wrong.'], B('تقول ماذا حدث وماذا أفعل، بنبرة هادئة وبلا لوم.', 'It says what happened and what to do, in a calm tone.')),
    Q(B('في صفحة خطوات. أيّ جملة نحذف منها كلمة؟', 'Which of these steps has a word that we take out?'), ['Just add your key to the file.', 'Add your key to the settings file, and save the file.', 'Click Save.', 'Open the menu.'], B('just هنا فيها تعالٍ، والجملة كاملة بدونها.', 'Here just talks down to the reader, and the step is complete without it.')),
    Q(B('كلمة تناسب أيّ شخص: Each writer has ___ own page.', 'Which word fits any person? Each writer has ___ own page.'), ['their', 'his', 'its', 'there'], B('their تناسب شخصاً لا نعرفه، و there تعني هناك.', 'their is for a person that we do not know, and there is a place.')),
    Q(B('leverage our synergy مثال على:', 'leverage our synergy is an example of:'), ['jargon', 'sentence case', 'a reference', 'plain and clear words'], B('كلمات كبيرة لا تقول شيئاً محدداً. اكتب work together.', 'They are big words that say little. Write work together.')),
    Q(B('كيف تذكر 2FA أول مرة في صفحة للعملاء؟', 'How do you write 2FA the first time, on a page for clients?'), ['two-factor authentication (2FA)', '2FA, also known by its many other names', '2FA', '(2FA)'], B('الاسم كاملاً ثم الاختصار، وبعدها تكفي 2FA وحدها.', 'Use the full name and then the short one. After that, 2FA is enough.')),
    Q(B('الزر مكتوب عليه Log in، وقائمتك تقول sign in. تكتب في الخطوة:', 'The button says Log in, but your word list says sign in. In the step, you write:'), ['Click **Log in**.', 'Click **Sign in**, that is called Log in.', 'Click the blue button.', 'Click **Login**.'], B('القارئ يبحث بعينيه عن الكلمة نفسها على الشاشة.', 'The reader looks for exactly the same word on the screen.')),
    Q(B('أيّ جملة مكتوبة لقارئ من أيّ بلد؟', 'Which sentence works for a reader from any country?'), ['The change happens on 3 April 2027, at 9 AM UTC.', 'The change happens this spring, bright and early.', 'It happens on 03/04.', 'It happens next Monday.'], B('الشهر بالحروف، ومعه السنة والمنطقة الزمنية.', 'The month is a word, and the year and time zone are there.')),
    Q(B('أيّ عنوان لصفحة خطوات؟', 'Which heading is right for a page with steps?'), ['Export your orders', 'Exporting Of The Orders', 'Orders And Exports', 'export'], B('يبدأ بفعل أمر، وفيه حرف كبير واحد في أوله.', 'It starts with an order, and only the first word has a capital letter.')),
    Q(B('ما الذي يُكتب بخط الكود؟', 'What goes in code font?'), ['config.json', 'the Save button', 'the name of a menu', 'the title of the page'], B('أسماء الملفات والأوامر والقيم، أما الأزرار فعريضة.', 'File names, commands and values. Buttons are in bold.')),
    Q(B('أكمل القائمة: create, edit, ___', 'Complete the list: create, edit, ___'), ['delete', 'deleting', 'to delete', 'deletion'], B('الفعلان الأولان بالشكل الأصلي، فالثالث مثلهما.', 'The first two are base verbs, so the third one is too.')),
    Q(B('أيّ خطوة ترتيبها صحيح؟', 'Which step is in the right order?'), ['To see your key, click Show.', 'Click Show if you ever want to see your key.', 'Show, click.', 'Click to see Show.'], B('الهدف أولاً، فيقرر القارئ هل يحتاج الخطوة.', 'The reason comes first, so readers know if they need the step.')),
    Q(B('Warning: this deletes all data. مكانها:', 'Warning: this deletes all data. It goes:'), [B('قبل خطوة الحذف', 'before the step that deletes'), B('في صفحة الأسئلة الشائعة', 'on the page of common questions'), B('بعد آخر خطوة', 'after the last step'), B('في التذييل بخط صغير', 'at the end, in small letters')], B('يجب أن يراها القارئ وهو ما زال يستطيع أن يتوقف.', 'The reader has to see it while they can still stop.')),
    Q(B('القارئ يعمل الآن، ويريد أن يعرف أقصى قيمة لإعداد. يحتاج:', 'A reader is working, and wants the highest value of a setting. They need:'), ['a reference', 'a tutorial that starts from scratch', 'an explanation', 'a welcome page'], B('يبحث عن معلومة دقيقة واحدة ثم يعود إلى عمله.', 'They look up one exact fact, and go back to work.')),
    Q(B('Why does the app use a queue? الصفحة:', 'Why does the app use a queue? This page is:'), ['an explanation', 'a how-to guide with seven steps', 'a reference', 'a tutorial'], B('السؤال why، فالجواب فقرات عن السبب والبدائل.', 'The question is why, so the page gives reasons.')),
    Q(B('درس للمبتدئ فيه: You can use A, B or C. ماذا تفعل؟', 'A tutorial for beginners says: You can use A, B or C. What do you do?'), [B('أختار واحداً وأترك رابطاً للباقي', 'choose one, and link to the others'), B('أشرح الثلاثة بالتفصيل مع جدول مقارنة', 'explain all three, with a table'), B('أضيف D و E', 'add D and E'), B('أحذف الدرس', 'delete the tutorial')], B('المبتدئ لا يملك ما يختار به، ويريد أن ينجح أولاً.', 'A beginner cannot choose yet, and wants to succeed first.')),
    Q(B('This guide shows you how ___ a backup.', 'This guide shows you how ___ a backup.'), ['to restore', 'restore', 'restoring', 'you restoring'], B('بعد how نستعمل to والفعل: how to restore.', 'After how comes to with the verb: how to restore.')),
    Q(B('أداة تقول: error Use ‘email’ instead of ‘e-mail’. ماذا حدث؟', 'A tool says: error Use ‘email’ instead of ‘e-mail’. What happened?'), [B('الكلمة ليست كما في قائمة الفريق', 'the word is not the one on the team’s list'), B('خادم البريد الإلكتروني توقف عن العمل', 'the email server stopped working'), B('العنوان البريدي خاطئ', 'an email address is wrong'), B('وصل فيروس', 'there is a virus')], B('هذا linter للكتابة، يقارن كلماتك بقواعد الفريق.', 'This is a linter for writing. It compares your words with the rules.')),
    Q(B('أيّ تعليق مراجعة أنفع؟', 'Which review comment helps more?'), ["Step 3 didn't work for me. I see Export, not Save.", 'I do not really like this page, it feels a bit strange.', 'LGTM', 'Bad page.'], B('يقول أين المشكلة وماذا رأيت، فيصلحها الكاتب فوراً.', 'It says where and what you saw, so the author can fix it.')),
    Q(B('Last reviewed: today، ولم تقرأ الصفحة. هذا:', 'Last reviewed: today, but you did not read the page. This is:'), [B('معلومة كاذبة تضر بالثقة', 'a lie that hurts trust'), B('طريقة جيدة لتبدو الصفحات كلها حديثة', 'a good way to make all pages look new'), B('عمل الآلة', 'the job of a machine'), B('غير مهم', 'not important')], B('القارئ يعتمد على التاريخ ليعرف هل يثق بالصفحة.', 'Readers use the date to know if they can trust the page.')),
    Q(B('من الأسبوع 29: أيّ جملة non-goal؟', 'From week 29: which sentence is a non-goal?'), ['This guide does not cover payments.', 'Reduce the time to the first alert to 15 minutes.', 'The guide should be good.', 'We need approval by Monday.'], B('شيء قد يتوقعه القارئ، واخترنا ألا نفعله الآن.', 'A reader could expect it, and we chose not to do it now.')),
    Q(B('من الأسبوع 29: The benefits ___ the costs.', 'From week 29: The benefits ___ the costs.'), ['outweigh', 'outweighs', 'outweighing', 'out weight'], B('benefits جمع، فالفعل outweigh بلا s في آخره.', 'There is more than one benefit, so the verb has no s.')),
    Q(B('من الأسبوع 29: We are asking ___ two days to fix the docs.', 'From week 29: We are asking ___ two days to fix the docs.'), ['for', 'to', 'about', 'of'], B('ask for تعني نطلب شيئاً، وهنا نطلب يومين.', 'ask for is to want something, and here it is two days.')),
    Q(B('من الأسبوع 29: Once the review ___ over, we publish.', 'From week 29: Once the review ___ over, we publish.'), ['is', 'will be', 'would be', 'was being'], B('بعد once المضارع، ولو كنا نتكلم عن المستقبل.', 'After once comes the present, even for the future.')),
    Q(B('من الأسبوع 28: ملخص لمدير مشغول. طوله:', 'From week 28: a summary for a busy manager. How long is it?'), [B('أربعة إلى ستة أسطر', 'four to six lines'), B('ثلاث صفحات مع كل الأمثلة والجداول', 'three pages, with all examples and tables'), B('كلمة واحدة', 'one word'), B('مثل طول النص', 'as long as the text')], B('المشكلة والنتيجة والمطلوب، وهذا يكفي ليقرر.', 'The problem, the result and what you need are enough to decide.')),
    Q(B('من الأسبوع 27: It worked for two users out of three. الأدق:', 'From week 27: It worked for two users out of three. What can you say?'), ['It may work for most users.', 'It works for every single user.', 'Studies show that it works.', '66% of all people love it.'], B('ثلاثة أشخاص عدد صغير جداً، فالحذر واجب هنا.', 'Three people are very few, so you have to be careful.')),
    Q(B('من الأسبوع 26: Deprecated in version 4. يعني:', 'From week 26: Deprecated in version 4. It means:'), [B('يعمل الآن، وسيُحذف لاحقاً', 'it still works, but it will go away later'), B('حُذف نهائياً ولا يعمل منذ سنوات طويلة', 'it was removed many years ago'), B('ميزة جديدة', 'it is a new feature'), B('أسرع من قبل', 'it is faster now')], B('هو إنذار مبكر: ابدأ بالانتقال إلى البديل.', 'It is an early warning: start to move to the new way.')),
    Q(B('من الأسبوع 25: في مواصفة مصطلح لا تعرفه. تبحث عن:', 'From week 25: you do not know a term in a spec. You look for:'), ['the Terminology section', 'the list of authors and their companies', 'the date', 'the last page'], B('قسم المصطلحات في أول المواصفة يعرّف الكلمات المهمة.', 'This part near the start explains the important words.')),
    Q(B('من الأسبوع 24: الجملة الأولى في الفقرة:', 'From week 24: the first sentence of a paragraph:'), [B('تقول الفكرة', 'gives the idea'), B('تعتذر للقارئ عن طول النص كله', 'says sorry for the long text'), B('تذكر المصادر', 'lists the sources'), B('تكرر العنوان', 'repeats the title')], B('من يقرأ أول جملة من كل فقرة يفهم النص كله.', 'A reader who takes only the first sentences gets the full idea.')),
    Q(B('من الأسبوع 20: قبل عرض عملي، تجهّز أيضاً:', 'From week 20: before a live demo, you also prepare:'), [B('تسجيلاً أو صوراً إن فشل', 'a recording or images, in case it fails'), B('اعتذاراً طويلاً تقوله في أول العرض', 'a long apology for the start'), B('نكتة عن العميل', 'a joke about the client'), B('لا شيء', 'nothing')], B('الاتصال قد ينقطع في أسوأ لحظة، والبديل ينقذك.', 'The connection can fail at the worst moment, so have a second way.')),
    T(B('أكمل بكلمة واحدة: Talk to the reader as ___ , not as the user.', 'Complete with one word: Talk to the reader as ___ , not as the user.'), ['you'], B('نخاطب القارئ مباشرة بـ you في كل صفحات التوثيق.', 'In docs, we talk to the reader directly.')),
    T(B('أكمل بكلمة واحدة: Write headings in sentence ___ .', 'Complete with one word: Write headings in sentence ___ .'), ['case'], B('sentence case: حرف كبير في أول كلمة وفي الأسماء.', 'sentence case has a capital letter only at the start and in names.')),
    T(B('أكمل بكلمة واحدة: For more information, ___ Move your data. (رابط)', 'Complete with one word: For more information, ___ Move your data. (a link)'), ['see', 'read'], B('For more information, see ثم عنوان الصفحة نفسها.', 'It is For more information, see and the title of the page.')),
    T(B('أكمل بكلمة واحدة: Use email instead ___ e-mail.', 'Complete with one word: Use email instead ___ e-mail.'), ['of'], B('instead of تعني بدلاً من، وبعدها ما نتركه.', 'instead of comes before the thing that we do not use.')),
    T(B('أكمل بكلمة واحدة: Enter your name ___ the Name field.', 'Complete with one word: Enter your name ___ the Name field.'), ['in', 'into'], B('نكتب الاسم داخل الحقل، فنستعمل in ولا نستعمل on.', 'You write inside a field, so it is in and not on.')),
    T(B('أكمل بكلمة واحدة: We build the app from ___ . (من الصفر)', 'Complete with one word: We build the app from ___ . (with nothing ready)'), ['scratch', 'zero'], B('from scratch تعني من البداية بلا شيء جاهز.', 'from scratch means that you start with nothing.')),
    T(B('من الأسبوع 29. أكمل بكلمة واحدة: There is a risk ___ readers miss this page.', 'From week 29. Complete with one word: There is a risk ___ readers miss this page.'), ['that'], B('There is a risk that ثم جملة كاملة تصف ما قد يحدث.', 'It is There is a risk that, and then a full sentence.')),
    O(B('رتّب الخطوة الواحدة:', 'Put one step in order:'), ['To add a teammate,', 'in the left menu,', 'click Team.', 'A new page opens.'], B('الهدف، ثم المكان، ثم الفعل، ثم ما يراه القارئ.', 'The reason, the place, the verb, and what the reader sees.')),
    O(B('رتّب مراجعة صفحة توثيق:', 'Put the review of a page in order:'), ['Do the steps yourself.', 'Check the title and the order.', 'Check that each sentence is clear.', 'Correct the spelling.'], B('الحقيقة أولاً، ثم الترتيب، ثم الوضوح، ثم الإملاء.', 'First the facts, then the order, then clear words, and spelling last.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['If', 'you already have', 'a key,', 'skip', 'this step.'], B('الشرط أولاً، ثم فاصلة، ثم فعل الأمر بلا you.', 'The condition, a comma, and then the order with no you.'))
  ]
};
