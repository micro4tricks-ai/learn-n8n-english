const { B, Q, T, O } = require('../lib');
const SOL = `**«Order alerts»: a tutorial and an article** (the project, the people and the numbers in this example are invented)

**Plan**
- Reader: a shop owner who has used n8n one or two times.
- Promise: by the end, they get a message when an order fails.
- Not covered: payments, and servers.

**tutorial.md**
# Get a message when an order fails
In this tutorial, you will build a workflow that sends you a message for each failed order. It takes about 20 minutes. You need an n8n account and a Telegram account.

## Step 1: Receive an order
Add a **Webhook** node, and click **Listen for test event**. You should see «Waiting».

(steps 2 to 4 come here)

## If it doesn't work
| What you see | Why | What to do |
|---|---|---|
| 404 | the workflow is not active | click **Publish** |

## What's next
You now have a working alert. Next, add a queue.

**article.md** (the start and the end)
# How we stopped losing orders with a queue
We lost 60 orders in one weekend. The server was fine, and the code hadn't changed. If you take orders through a webhook, this can happen to you too. In this post, I'll show you how we found the cause.

## A bigger server didn't help
At first, we thought that the server was too slow. …

## All the errors had the same minute
It turned out that a report had been running every day at noon. …

## What we do now
Since then, we haven't lost a single order. This worked for us, with 100 orders an hour. With 10,000, you may need something else.
If you remember only one thing: look at the time of the errors first. Have you seen this too?

**Description:** We lost 60 orders in one weekend, and the server was fine. How we found the cause, and what we changed.

**Editing notes:** first draft 1,240 words, final version 985. I read it out loud, and made six long sentences shorter. Omar followed the tutorial and stopped at step 3, so I added an image there.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تكتب درساً مجرّباً ومقالاً جاهزاً للنشر عن الموضوع نفسه، ثم تؤدي الاختبار. يُفتح الأسبوع 32 عندما تحصل على 70% أو أكثر.', 'Write a tested tutorial and an article that is ready to publish, about the same topic, and then take the test. Week 32 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل في جملة واحدة من قارئك، وما الذي سيستطيع أن يفعله في النهاية.', 'Day 1: say in one sentence who your reader is, and what they will be able to do at the end.'),
    B('اليوم 2: اكتب خطوة مع كودها، ومع ما يجب أن يراه القارئ بعدها.', 'Day 2: write one step with its code, and with what the reader should see after it.'),
    B('اليوم 3: احكِ مشكلة في خمس جمل، وفيها It turned out that.', 'Day 3: tell the story of a problem in five sentences, with It turned out that.'),
    B('اليوم 4: اكتب ثلاثة عناوين صادقة لمقال واحد، واختر الأقوى.', 'Day 4: write three honest titles for one article, and choose the strongest.'),
    B('اليوم 5: قل جولات المراجعة الأربع بالترتيب.', 'Day 5: say the four rounds of editing in order.'),
    B('من الأسبوع 30: قل الفرق بين tutorial و how-to guide.', 'From week 30: say how a tutorial is different from a how-to guide.')
  ],
  project: B('**مشروع الأسبوع: درس ومقال عن موضوع واحد**. اختر شيئاً بنيته أو مشكلة حللتها، واكتب بالإنجليزية:\n1. `plan.md`: القارئ، والوعد، وما ليس فيه.\n2. `tutorial.md`: من ثلاث إلى خمس خطوات، بعد كل خطوة ما يراه القارئ، ثم جدول للأخطاء، ثم What\'s next.\n3. `article.md`: نحو 1,000 كلمة: عنوان صادق، وبداية قوية، ومحاولة فاشلة، وعناوين فرعية تحكي القصة، ودرس في النهاية.\n4. وصف من جملتين، وسطر للمشاركة.\n5. `notes.md`: كم كلمة قبل المراجعة وبعدها، وأين توقف من جرّب الدرس.\n\nالنشر اختياري. ضعه في مستودعك إن أردت، ولا حاجة إلى حساب جديد في أيّ موقع.', '**Week project: a tutorial and an article about one topic**. Choose something that you built, or a problem that you solved, and write in English:\n1. `plan.md`: the reader, the promise, and what is not covered.\n2. `tutorial.md`: three to five steps, with what the reader sees after each one, a table for errors, and What\'s next.\n3. `article.md`: about 1,000 words: an honest title, a strong start, a try that failed, subheadings that tell the story, and a lesson at the end.\n4. A description of two sentences, and a line for sharing.\n5. `notes.md`: how many words you had before and after editing, and where the person who tried the tutorial stopped.\n\nYou do not have to publish it. Put it in your repo if you like. You do not need a new account anywhere.'),
  doneIf: [
    B('جرّبت كل خطوة وكل كود كما هو في الصفحة.', 'You ran every step and every snippet as it is on the page.'),
    B('شخص واحد على الأقل تبع الدرس ووصل إلى النتيجة.', 'At least one person followed the tutorial and got the result.'),
    B('المقال فيه محاولة لم تنجح، ورقم حقيقي واحد على الأقل.', 'The article has a try that failed, and at least one real number.'),
    B('العناوين الفرعية وحدها تحكي القصة.', 'The subheadings alone tell the story.'),
    B('النسخة الأخيرة أقصر من المسودة الأولى.', 'The final version is shorter than the first draft.'),
    B('لا مفاتيح ولا أسماء عملاء في النص أو الصور.', 'There are no keys and no client names in the text or the images.')
  ],
  solution: B(SOL + '**لاحظ**\nالموضوع واحد، والسؤال مختلف. الدرس يبدأ بما ستبنيه، والمقال يبدأ بما حدث. والمقال يقول حدود تجربته: 100 طلب في الساعة.', SOL + '**Notice**\nThe topic is the same, but the question is different. The tutorial starts with what you will build, and the article starts with what happened. The article also gives its limits: 100 orders an hour.'),
  pitfalls: [
    B('خلط الدرس بالقصة. القارئ الذي ينفذ خطوات لا يريد ذكرياتك.', 'You mix the tutorial with the story. A reader who follows steps does not need your memories.'),
    B('كود لم تشغّله بعد آخر تعديل. شغّل كل مقطع مرة أخيرة.', 'You changed a snippet and did not run it. Run each one a last time.'),
    B('تصحيح الإملاء وأنت تكتب المسودة. أكملها أولاً.', 'You correct the spelling while you write the draft. Finish it first.'),
    B('انتظار الكمال. اقرأه بصوت عالٍ مرة، وأصلح، ثم انتهِ.', 'You wait for a perfect text. Read it out loud one time, correct it, and stop.')
  ],
  test: [
    Q(B('درس بعنوان «كل شيء عن n8n». المشكلة:', 'A tutorial has the title «Everything about n8n». What is wrong?'), [B('ليس له نتيجة واحدة واضحة', 'it has no single, clear result'), B('العنوان لا يحتوي على علامة تعجب في آخره', 'the title has no exclamation mark'), B('الأداة غير مشهورة', 'the tool is not famous'), B('لا مشكلة', 'nothing')], B('الدرس الجيد يبني شيئاً واحداً، ويعرف القارئ متى انتهى.', 'A good tutorial builds one thing, and readers know when it is done.')),
    Q(B('By the end, you will be able ___ an alert.', 'By the end, you will be able ___ an alert.'), ['to send', 'send', 'sending', 'to sending'], B('be able to ثم الفعل في شكله الأصلي: to send.', 'After be able comes to with the base verb: to send.')),
    Q(B('أين تكتب أن القارئ يحتاج إلى حساب؟', 'Where do you say that the reader needs an account?'), [B('في البداية قبل الخطوة الأولى', 'at the start, before step 1'), B('في الخطوة التي يُطلب فيها الحساب فقط', 'only in the step that asks for it'), B('في آخر الصفحة', 'at the end of the page'), B('لا تكتبه', 'nowhere')], B('حتى لا يتوقف في الوسط ليجهّز شيئاً لم يعرف به.', 'So readers do not have to stop in the middle and prepare it.')),
    Q(B('بعد خطوة في الدرس، أيّ جملة تطمئن القارئ؟', 'After a step, which sentence tells readers that they are on the right way?'), ['You should see a green check.', 'You maybe did it, or maybe you did not do it.', 'It is easy.', 'Go on.'], B('يقارن ما على شاشته بما كتبت، فيعرف أنه نجح.', 'They compare their screen with your words, and know that it worked.')),
    Q(B('لماذا نتجنب صورة لكود؟', 'Why do we not use an image of code?'), [B('لا يمكن نسخها ولا البحث فيها', 'nobody can copy it or search in it'), B('لأن الصور ممنوعة في كل صفحات التوثيق', 'images are not allowed in docs'), B('لأنها ملونة', 'it has colors'), B('لأنها صغيرة', 'it is small')], B('وقارئ الشاشة لا يقرؤها أيضاً. اكتب الكود نصاً.', 'A screen reader cannot read it either. Write the code as text.')),
    Q(B('كود في درس فيه مفتاح. تكتب مكانه:', 'A snippet needs a key. In its place, you write:'), ['YOUR_API_KEY', 'your real key, and you change it next month', 'half of your real key', 'the key of a friend'], B('اسم واضح مكان القيمة، والمفتاح الحقيقي لا يُنشر أبداً.', 'It is a clear name in the place of the value. A real key is never published.')),
    Q(B('أيّ سطر من مقال، لا من درس؟', 'Which line is from an article, and not from a tutorial?'), ['We spent two days on the wrong server.', 'Click Save. You should see a message in green.', 'Open the menu.', 'You need an account.'], B('يحكي ما حدث لنا في الماضي، ولا يطلب منك شيئاً.', 'It tells what happened to us, and does not ask you to do anything.')),
    Q(B('أول ما فتحنا الملف كان فارغاً منذ أسبوع: The file ___ empty for a week.', 'We opened the file, and it was empty from a week before: The file ___ empty for a week.'), ['had been', 'has been', 'is being', 'have been'], B('كان ذلك قبل لحظة في الماضي، فنستعمل had been.', 'It was before a moment in the past, so we use had been.')),
    Q(B('We ___ 100 orders an hour when the alerts stopped.', 'We ___ 100 orders an hour when the alerts stopped.'), ['were getting', 'had get', 'are getting', 'was getting'], B('خلفية مستمرة في الماضي، ومع we نقول were.', 'It was going on in the past, and with we it is were.')),
    Q(B('Since then, we ___ a single order.', 'Since then, we ___ a single order.'), ["haven't lost", "didn't lost", "don't lose", "hadn't lose"], B('Since then من ذلك الوقت حتى الآن: haven’t والتصريف الثالث.', 'Since then goes up to now: haven’t with the third form.')),
    Q(B('We should ___ the date first. (لم نفعل، وندمنا)', 'We should ___ the date first. (we did not, and we are sorry)'), ['have checked', 'checked', 'had checked', 'be check'], B('should have ثم التصريف الثالث لشيء لم نفعله.', 'should have and the third form is for what we did not do.')),
    Q(B('أيّ عنوان فرعي أفضل في قصة؟', 'Which subheading is better in a story?'), ["A bigger server didn't help", 'Section 2: the solution that was tried', 'Problem', 'Details'], B('يقول ما حدث، فيفهم القصة من يمسح الصفحة بعينه.', 'It says what happened, so people who scan the page follow the story.')),
    Q(B('عنوان: This trick will change your life. المقال: اختصار لوحة مفاتيح. هذا:', 'The title: This trick will change your life. The article: one keyboard shortcut. This is:'), ['clickbait', 'a canonical URL', 'a snippet', 'an honest and exact headline'], B('الوعد كبير جداً، والمقال صغير، فيضيع ثقة القارئ.', 'The promise is far bigger than the article, so readers lose trust.')),
    Q(B('أيّ بداية نحذفها؟', 'Which start do we delete?'), ["In today's fast-changing world, data is everything.", 'We lost 60 orders in one weekend.', 'The phone rang at 2 AM, and the shop was down.', 'Our backup was empty.'], B('تصلح لأيّ مقال، فلا تقول شيئاً عن هذا المقال.', 'It fits any article, so it says nothing about this one.')),
    Q(B("I'll show you how ___ .", "I'll show you how ___ ."), ['we fixed it', 'did we fix it', 'we did fixed it', 'fixed we it'], B('بعد how في وسط الجملة يأتي ترتيب عادي بلا did.', 'After how inside a sentence, use the usual order with no did.')),
    Q(B('meta description لكل صفحات الموقع نفسه. هذا:', 'All pages of a site have the same meta description. This is:'), [B('خطأ، فلكل صفحة وصفها', 'wrong: each page needs its own'), B('أفضل طريقة، لأنها توفر وقت الكاتب', 'the best way, because it saves time'), B('مطلوب في القانون', 'something that the law asks for'), B('غير ممكن', 'not possible')], B('الوصف يساعد القارئ ليختار بين الصفحات في البحث.', 'It helps readers to choose between pages in the results.')),
    Q(B('أيّ جملة أقصر بالمعنى نفسه؟ The team made a decision to stop.', 'Which one is shorter, with the same meaning? The team made a decision to stop.'), ['The team decided to stop.', 'A decision of stopping was made by the team.', 'The team decision stop.', 'The team stopped to decide.'], B('الفعل decide يقول ما يقوله الاسم والفعل معاً.', 'The verb decide says the same as the verb and noun together.')),
    Q(B('تقرأ جملتك بصوت عالٍ وينقطع نفَسك. ماذا تفعل؟', 'You read a sentence out loud, and you have no breath left. What do you do?'), [B('أقسمها إلى جملتين', 'make it two sentences'), B('أقرؤها أسرع حتى أصل إلى آخرها', 'read it faster, to get to the end'), B('أضيف فاصلة', 'add a comma'), B('أكتبها بخط عريض', 'put it in bold')], B('الجملة الطويلة تتعب القارئ كما أتعبتك أنت.', 'If a sentence is hard for you to say, it is hard to read too.')),
    Q(B('This article ___ on my own site.', 'This article ___ on my own site.'), ['was first published', 'first published', 'has first publish', 'is first publishing'], B('المقال لا ينشر نفسه، فنستعمل was والتصريف الثالث.', 'Somebody published it, so we use was with the third form.')),
    Q(B('مقالك على موقعك، ونسخة على منصة أخرى. خانة canonical URL:', 'Your article is on your site, with a copy on another platform. In the field canonical URL, you put:'), [B('رابط صفحتك', 'the link of your page'), B('رابط النسخة الموجودة على المنصة نفسها', 'the link of the copy on the platform'), B('رابط صورتك', 'the link of your photo'), B('لا شيء', 'nothing')], B('هكذا تقول لمحركات البحث إن النسخة الأصلية عندك أنت.', 'So you tell search engines that the original is yours.')),
    Q(B('طلب رأي في مسودة. أيّ سؤال أنفع؟', 'You ask for an opinion on a draft. Which question helps more?'), ['Where did you stop reading?', 'It is a really nice article, isn’t it?', 'Do you like me?', 'Good?'], B('سؤال محدد، وجوابه يدلك على المكان الذي يحتاج إصلاحاً.', 'It is exact, and the answer shows you the place to correct.')),
    Q(B('خاتمة فيها: follow, share, like, subscribe. المشكلة:', 'The end says: follow, share, like, subscribe. What is wrong?'), [B('طلبات كثيرة، فلا يفعل القارئ شيئاً', 'too many requests, so readers do nothing'), B('الكلمات صعبة جداً على من يتعلم الإنجليزية', 'the words are too hard for learners'), B('ينقصها طلب خامس', 'it needs a fifth one'), B('لا مشكلة', 'nothing')], B('طلب واحد واضح أقوى من أربعة طلبات في سطر واحد.', 'One clear request is stronger than four at the same time.')),
    Q(B('من الأسبوع 30: القارئ يريد أن ينجز مهمة يعرف أساسها. يحتاج:', 'From week 30: a reader knows the basics, and wants to do one task. They need:'), ['a how-to guide', 'a tutorial from the very beginning', 'an explanation', 'a changelog'], B('خطوات مباشرة لهدف واحد، بلا تعليم من الصفر.', 'It gives direct steps to one goal, and does not teach from zero.')),
    Q(B('من الأسبوع 30: أيّ خطوة مكتوبة جيداً؟', 'From week 30: which step is well written?'), ['In the left menu, click Settings.', 'The user should now simply click on the Settings.', 'Settings!', 'Clicking Settings.'], B('المكان أولاً، ثم فعل الأمر، بلا simply وبلا the user.', 'The place comes first, then the verb, with no simply.')),
    Q(B('من الأسبوع 30: click Save، والزر:', 'From week 30: in click Save, the name of the button is:'), [B('بخط عريض', 'in bold'), B('بين نجمتين وبحروف كبيرة وبلون أحمر', 'in capital letters, and red'), B('بخط الكود', 'in code font'), B('مترجَماً', 'in another language')], B('أسماء الأزرار عريضة، والأوامر والملفات بخط الكود.', 'Buttons are in bold. Commands and files are in code font.')),
    Q(B('من الأسبوع 29: Decision: we will use a queue. ثم تكتب:', 'From week 29: Decision: we will use a queue. What do you write next?'), [B('لماذا، وما البدائل التي تركناها', 'why, and the options that we did not choose'), B('سيرة ذاتية لكل من حضر الاجتماع', 'the CV of each person in the meeting'), B('كلمة شكر', 'a thank-you'), B('لا شيء', 'nothing')], B('بعد سنة سيسأل أحدهم: لماذا لم نختر الحل الآخر؟', 'In a year, somebody will ask why you did not choose the other way.')),
    Q(B('من الأسبوع 28: ملخص بكلماتك أنت. لماذا؟', 'From week 28: you write a summary in your own words. Why?'), [B('لتتأكد أنك فهمت', 'to be sure that you understood'), B('ليكون أطول من النص الأصلي بكثير', 'to make it longer than the text'), B('لتخفي المصدر', 'to hide the source'), B('لأن النسخ أبطأ', 'because copying is slower')], B('من لا يستطيع أن يقولها بكلماته لم يفهمها بعد.', 'If you cannot say it in your own words, you do not know it yet.')),
    Q(B('من الأسبوع 27: we found a correlation. يعني:', 'From week 27: we found a correlation. It means:'), [B('يتغيران معاً، وقد لا يكون أحدهما سبباً', 'they change together, but one may not cause the other'), B('أحدهما سبب الآخر بلا أيّ شك، والتجربة أثبتت ذلك', 'one of them surely causes the other, and the test proves it'), B('التجربة فشلت', 'the test failed'), B('لا علاقة بينهما', 'there is no link')], B('التغير معاً لا يثبت السبب. قد يوجد عامل ثالث.', 'To change together is no proof. There may be a third thing.')),
    Q(B('من الأسبوع 24: أيّ رابط بين جملتين متعاكستين؟', 'From week 24: which word joins two opposite ideas?'), ['However', 'For example', 'As a result', 'In addition'], B('However تعني لكن، وتأتي بعدها فاصلة في أول الجملة.', 'However means but, and it takes a comma after it.')),
    Q(B('من الأسبوع 24: تستعمل فكرة من مقال آخر. ماذا تكتب؟', 'From week 24: you use an idea from another article. What do you write?'), [B('المصدر مع رابطه', 'the source, with a link'), B('لا شيء، لأنك غيّرت بعض الكلمات', 'nothing, because you changed some words'), B('اسمك مكان الاسم', 'your name in place of the other'), B('اعتذاراً', 'an apology')], B('تغيير الكلمات لا يغيّر صاحب الفكرة، فاذكره دائماً.', 'New words do not make it your idea, so always say whose it is.')),
    Q(B('Thanks ___ Sara ___ the review.', 'Thanks ___ Sara ___ the review.'), ['to / for', 'for / to', 'to / to', 'for / for'], B('نضع to قبل الشخص الذي نشكره، و for قبل سبب الشكر.', 'to goes before the person, and for goes before the reason.')),
    Q(B('This worked for us, with 100 orders an hour. لماذا نكتبها؟', 'This worked for us, with 100 orders an hour. Why do we write it?'), [B('ليعرف القارئ حدود التجربة', 'so that readers know the limits'), B('لنفتخر بعدد الطلبات الكبير جداً عندنا', 'to show how big we are'), B('لنملأ السطر', 'to fill the line'), B('لأن الحل لا يعمل', 'because it does not work')], B('ما ينجح مع 100 طلب قد لا ينجح مع عشرة آلاف.', 'What works with 100 orders may not work with 10,000.')),
    T(B('أكمل بكلمة واحدة: It turned ___ that the key was old.', 'Complete with one word: It turned ___ that the key was old.'), ['out'], B('turn out تعني يتبين في النهاية، وفيها شيء من المفاجأة.', 'turn out means that you see it in the end, as a surprise.')),
    T(B("أكمل بكلمة واحدة: I'd love to ___ how you solved it.", "Complete with one word: I'd love to ___ how you solved it."), ['hear', 'know', 'see', 'learn'], B('ختام مهذب يدعو القارئ أن يكتب تجربته هو.', 'It is a polite end that asks readers for their own story.')),
    T(B('أكمل بكلمة واحدة: How we stopped ___ orders (الفعل lose)', 'Complete with one word: How we stopped ___ orders (the verb lose)'), ['losing'], B('stop ثم ing، و lose بحرف o واحد: losing.', 'It is stop with ing, and lose has only one o: losing.')),
    T(B('أكمل بكلمة واحدة: We cut the text ___ to one page.', 'Complete with one word: We cut the text ___ to one page.'), ['down'], B('cut down to ثم الطول الذي وصلنا إليه في النهاية.', 'It is cut down to, and then the length that you want.')),
    T(B('أكمل بكلمة واحدة: It took us two days to find ___ the cause.', 'Complete with one word: It took us two days to find ___ the cause.'), ['out'], B('find out تعني يعرف معلومة لم يكن يعرفها من قبل.', 'find out means to learn a fact that you did not know.')),
    T(B('أكمل بكلمة واحدة: At ___ , we thought that it was the server.', 'Complete with one word: At ___ , we thought that it was the server.'), ['first'], B('At first: في البداية، ثم عرفنا أن الحقيقة غير ذلك.', 'At first means in the beginning, before you knew better.')),
    T(B('من الأسبوع 30. أكمل بكلمة واحدة: Use one word for one thing, and keep it ___ . (متسقاً)', 'From week 30. Complete with one word: Use one name for one thing, so that the docs are ___ . (always the same)'), ['consistent'], B('consistent: الاسم نفسه للشيء نفسه في كل الصفحات.', 'consistent means the same name for the same thing on all pages.')),
    O(B('رتّب الدرس:', 'Put the tutorial in order:'), ['What you will build', 'What you need', 'Step 1: Add a node', "If it doesn't work", "What's next"], B('الوعد، ثم المتطلبات، ثم الخطوات، ثم الأخطاء، ثم التالي.', 'The promise, what you need, the steps, the errors, and what is next.')),
    O(B('رتّب المقال:', 'Put the article in order:'), ['We lost 60 orders in one weekend.', 'At first, we bought a bigger server.', "It didn't help.", 'Then we noticed that all errors came at noon.', 'If you remember one thing: check the time first.'], B('الحدث، ثم المحاولة، ثم الفشل، ثم الفهم، ثم الدرس.', 'What happened, the try, it failed, you understood, and the lesson.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['By the end,', 'you will', 'be able', 'to send', 'an alert.'], B('By the end ثم will be able to ثم الفعل الأصلي.', 'By the end, then will be able to, and then the base verb.'))
  ]
};
