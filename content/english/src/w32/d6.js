const { B, Q, T, O } = require('../lib');
const SOL = `**My writing file, month 8** (the project, the people and the numbers in this example are invented)

**1. design-doc.md** (from week 29, after one review)
Status: approved on 6 October 2026. Decision: we will put a queue between the shop and n8n.
What changed after the review: Lina asked what happens when the queue is full, so I added a limit and an alert.

**2. docs/** (from week 30)
One tutorial, three how-to guides, one reference, one explanation, and a style guide of one page.

**3. article.md** (from week 31)
How we stopped losing orders with a queue. 985 words. A friend read it to the end, and asked one question about the numbers.

**4. incident-report.md** (new this week)
# Incident report: card payments failed (9 October 2026)
**Summary.** Card payments failed for 37 minutes. The key for our payment provider had expired, and no alert told us in advance. We created a new key, and payments went back to normal at 18:37 UTC.

**Impact.** Duration: 37 minutes (18:00–18:37 UTC). Affected: 31% of payments. We estimate that about 210 orders failed. No data was lost, and nobody paid twice.

**Timeline** (all times are in UTC)
- 18:00 The key expired. The first payments failed.
- 18:07 An alert fired: 31% of payments were failing.
- 18:10 The engineer on call acknowledged the alert.
- 18:20 At this point, we thought that the last release was the cause, so we rolled it back. It didn't help.
- 18:31 We found that the key had expired.
- 18:37 We created a new key. Payments were restored.

**Causes.** The outage was triggered by the key expiring. The root cause was that we had no shared list of keys and dates. It was made worse by an error message that said only 401. If we had had an alert, we would have renewed the key in time.

**Where we got lucky.** It happened at 18:00, and not at 03:00.

| Task | Kind | Owner | Due |
|---|---|---|---|
| Add an alert 14 days before a key expires | detect | Sara | 20 October |
| Renew the keys automatically | prevent | Omar | 15 November |
| Write a runbook for payment errors | respond | Lina | 25 October |

**5. talk.md** (notes for six minutes)
The problem (1 min), the decision (1), the docs (1), the night when payments failed (2), what I would do again (1).

**6. A paragraph about month 8**
This month, I wrote for four kinds of readers: a team that decides, a user who works, a reader who is curious, and a team after a bad evening. The incident report was the hardest, because I had to leave out who did it. I still use too many words in my first draft.

`;
module.exports = {
  title: B('ختام الشهر الثامن والاختبار', 'Close month 8, and take the test'),
  goal: B('تجمع كتابة الشهر كله في ملف واحد عن مشروع واحد، وتضيف إليه تقرير عطل كاملاً، ثم تؤدي الاختبار. يُفتح الأسبوع 33 عندما تحصل على 70% أو أكثر.', 'Bring the writing of the full month together in one file about one project, add a full incident report, and then take the test. Week 33 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل كلمات صفحة الحالة الأربع بالترتيب، ومعنى كل واحدة.', 'Day 1: say the four words of a status page in order, with their meaning.'),
    B('اليوم 2: حوّل جملة لوم إلى جملة بلا لوم.', 'Day 2: take a sentence that blames somebody, and write it without blame.'),
    B('اليوم 3: اكتب ثلاثة أسطر من خط زمني، واحسب time to detect.', 'Day 3: write three lines of a timeline, and work out the time to detect.'),
    B('اليوم 4: قل جملة فيها If … had …, we would have ….', 'Day 4: say a sentence with If … had …, we would have ….'),
    B('اليوم 5: اكتب مهمة واحدة فيها فعل ومسؤول وموعد.', 'Day 5: write one task with a verb, an owner and a due date.'),
    B('من الأسبوع 31: قل لماذا نذكر المحاولة التي لم تنجح.', 'From week 31: say why we write about the try that failed.')
  ],
  project: B('**مشروع ختام الشهر: ملف الكتابة الاحترافية**. اختر مشروعاً واحداً من مشاريعك، واجمع بالإنجليزية في `week-32/`:\n1. `design-doc.md`: وثيقة الأسبوع 29 بعد أن راجعها شخص واحد، وسطر عمّا تغيّر بعد المراجعة.\n2. `docs/`: توثيق الأسبوع 30 بأنواعه الأربعة.\n3. `tutorial.md` و `article.md` من الأسبوع 31.\n4. `incident-report.md`: **الجديد هذا الأسبوع**. تقرير كامل عن عطل حقيقي، أو عن drill نفذته بنفسك على نسخة تجريبية: ملخص، وأثر، وخط زمني، وأسباب، وثلاث مهام.\n5. `talk.md`: نقاط عرض من ست دقائق عن قصة المشروع، ثم سجّل نفسك وأنت تقدمه.\n6. فقرة عن الشهر الثامن: ماذا تعلمت، وما الأصعب.\n\nلا تختبر على نظام يستعمله الناس. وإن كان العطل حقيقياً من عملك، فغيّر الأسماء واستأذن أولاً.', '**Month project: a professional writing file**. Choose one of your projects, and collect in English, in `week-32/`:\n1. `design-doc.md`: your document from week 29 after one person reviewed it, with a line about what changed after the review.\n2. `docs/`: your docs from week 30, with all four kinds.\n3. `tutorial.md` and `article.md` from week 31.\n4. `incident-report.md`: **new this week**. A full report about a real outage, or about a drill that you did yourself on a test copy: a summary, the impact, a timeline, the causes, and three tasks.\n5. `talk.md`: notes for a talk of six minutes about the story of the project. Then record yourself giving it.\n6. A paragraph about month 8: what you learned, and what was the hardest.\n\nDo not test on a system that people use. If the outage is a real one from your job, change the names, and ask first.'),
  doneIf: [
    B('التقرير فيه الأقسام كلها، ولا اسم فيه مع لوم.', 'The report has all its parts, and no name with blame.'),
    B('أوقات الخط الزمني من السجلات أو الرسائل، ومعها المنطقة الزمنية.', 'The times come from logs or messages, with the time zone.'),
    B('كل رقم إما دقيق، وإما مكتوب أنه تقدير.', 'Each number is exact, or you say that it is an estimate.'),
    B('ثلاث مهام على الأقل، لكل منها فعل ومسؤول وموعد.', 'There are at least three tasks, and each has a verb, an owner and a date.'),
    B('شخص واحد راجع وثيقة التصميم، وتغيّر شيء بعد تعليقه.', 'One person reviewed the design doc, and something changed after it.'),
    B('سجّلت العرض، ومدته بين خمس وسبع دقائق.', 'You recorded the talk, and it takes five to seven minutes.')
  ],
  solution: B(SOL + '**لاحظ**\nالتقرير يقول the engineer on call، ولا يقول اسماً في الخط الزمني. الأسماء تظهر في جدول المهام فقط، لأن كل واحد وافق على مهمته.', SOL + '**Notice**\nThe timeline says the engineer on call, and gives no name. Names come only in the table of tasks, because each person agreed to do one.'),
  pitfalls: [
    B('كتابة Resolved قبل التأكد. راقب أولاً، ثم أغلق.', 'You write Resolved before you are sure. Watch first, and then close it.'),
    B('الوقوف عند «خطأ بشري». اسأل why مرة أخرى على الأقل.', 'You stop at human error. Ask why at least one more time.'),
    B('عشرون مهمة لا يفعلها أحد. اختر من ثلاث إلى سبع.', 'You write twenty tasks that nobody does. Choose three to seven.'),
    B('محاولة جعل الملف كله مثالياً. وقت المراجعة محدود، فابدأ بالتقرير.', 'You try to make the full file perfect. Your time is limited, so start with the report.')
  ],
  test: [
    Q(B('أصلحنا المشكلة قبل دقيقة، ونراقب الأرقام. صفحة الحالة تقول:', 'We fixed the problem a minute ago, and we are watching the numbers. The status page says:'), ['Monitoring', 'Resolved forever', 'Investigating', 'Identified'], B('أصلحناه، لكننا لم نتأكد بعد من أنه لن يعود.', 'It is fixed, but we are not sure yet that it stays fixed.')),
    Q(B('أيّ رسالة للعملاء أفضل؟', 'Which message is better for customers?'), ['Card payments are failing. You can still pay by cash.', 'Our provider’s gateway returns 401 on the pay-gw-2 pod.', 'Oops! We broke it :)', 'It will be fixed in five minutes, we promise.'], B('تقول ما لا يعمل وما يعمل، بكلمات يفهمها أيّ شخص.', 'It says what fails and what works, in words for everybody.')),
    Q(B("We'll post an update ___ 18:45. (في موعد أقصاه)", "We'll post an update ___ 18:45. (not later)"), ['by', 'until', 'since', 'for'], B('by تعني في هذا الوقت أو قبله، و until تعني الاستمرار.', 'by means at that time or before. until means that it goes on.')),
    Q(B('Orders ___ since 9 AM.', 'Orders ___ since 9 AM.'), ['have been failing', 'are failing', 'was failing', 'have fail'], B('بدأ في التاسعة وما زال مستمراً: have been مع ing.', 'It started at 9 and goes on: have been with ing.')),
    Q(B('في ملاحظات الفريق: Ruled out: the network. هذا يفيد لأن:', 'A note says: Ruled out: the network. Why is it useful?'), [B('لا يعيد أحد الفحص نفسه', 'nobody checks the same thing again'), B('نعرف أن الشبكة هي سبب العطل كله', 'we know that the network is the cause'), B('نعرف من المذنب', 'we know who to blame'), B('ينتهي العطل', 'the outage is over')], B('السبب المستبعد معلومة، وهي توفر وقت الجميع.', 'To know what is not the cause saves time for all.')),
    Q(B('قائد العطل يحتاج إلى من يفحص المفتاح. يقول:', 'The incident commander needs somebody to check the key. They say:'), ['Sara, can you check the key?', 'Can somebody please check the key sometime soon?', 'The key!', 'Why did nobody check the key?'], B('ينادي شخصاً باسمه، فلا ينتظر كل واحد غيره.', 'With a name, nobody waits for another person to do it.')),
    Q(B('أيّ جملة بلا لوم؟', 'Which sentence is blameless?'), ['The renewal depended on one calendar.', 'Omar should have looked at his calendar.', 'Nobody cared about the key.', 'It was Omar’s fault.'], B('الفاعل هو طريقة العمل، وهي ما نستطيع أن نغيّره.', 'It is about the way of working, and that is what you can change.')),
    Q(B('The app ___ for 20 minutes.', 'The app ___ for 20 minutes.'), ['was down', 'was failed', 'has down', 'did downed'], B('was down صحيحة. ونقول failed وحدها بلا was.', 'was down is right. With fail, we say only failed.')),
    Q(B('About 12% ___ messages were lost.', 'About 12% ___ messages were lost.'), ['of', 'from', 'by', 'off'], B('النسبة جزء من مجموعة، فنستعمل of وليس from.', 'A percentage is a part of a group, so it is of.')),
    Q(B('كادت النسخة الاحتياطية تضيع، ولم يحدث شيء. تكتب تقريراً؟', 'The backup was almost lost, but nothing happened. Do you write a report?'), [B('نعم، فهو near miss', 'yes, it is a near miss'), B('لا، لأن العملاء لم يلاحظوا شيئاً أبداً', 'no, because customers did not notice'), B('لا، ننتظر المرة القادمة', 'no, wait for the next time'), B('نعم، لنعاقب أحداً', 'yes, to punish somebody')], B('درس مجاني: عرفنا الثغرة قبل أن يقع الضرر.', 'It is a free lesson: you found the gap before the damage.')),
    Q(B('أيّ سطر للخط الزمني؟', 'Which line is for a timeline?'), ['14:05 We restarted n8n. Errors did not stop.', '14:05 We should have checked the disk instead.', 'After lunch, a restart.', '14:05 What a bad idea!'], B('وقت، ثم فعل، ثم نتيجة. الرأي له قسم آخر.', 'A time, an action and a result. Opinions go in another part.')),
    Q(B('mitigated و resolved. الفرق:', 'What is the difference between mitigated and resolved?'), [B('الأولى خففت الضرر، والثانية أنهت المشكلة', 'the first makes the damage smaller, the second ends the problem'), B('الأولى للعملاء، والثانية للمدير وحده', 'the first is for customers, the second for the manager'), B('الأولى أقوى', 'the first is stronger'), B('لا فرق', 'there is none')], B('قد نخفف الضرر في دقائق، ونحتاج يوماً لننهي السبب.', 'You can mitigate in minutes, and need a day to resolve.')),
    Q(B('بدأ 08:00، والتنبيه 08:12، والعودة 08:50. الـ time to resolve من البداية:', 'It started at 08:00, the alert came at 08:12, and the service was back at 08:50. The time to resolve, from the start, is:'), [B('50 دقيقة', '50 minutes'), B('38 دقيقة', '38 minutes'), B('12 دقيقة', '12 minutes'), B('62 دقيقة', '62 minutes')], B('نحسب من أول فشل 08:00 إلى عودة الخدمة 08:50.', 'You count from the first failure at 08:00 to 08:50.')),
    Q(B('It failed because ___ .', 'It failed because ___ .'), ['the disk was full', 'of the disk was full', 'the full disk', 'due to full disk'], B('بعد because جملة كاملة فيها فعل، بلا of قبلها.', 'After because comes a full sentence with a verb, and no of.')),
    Q(B('لو أصلحنا هذا الشيء لما وقع العطل أصلاً. هو:', 'If you fix this one thing, the outage does not happen at all. It is the:'), ['root cause', 'trigger of that one evening', 'impact', 'timeline'], B('الشرارة تبدأ العطل اليوم، والسبب الجذري يسمح به دائماً.', 'The trigger starts it today, but the root cause always allows it.')),
    Q(B('31% من الدفعات فشلت. الأدق:', '31% of payments failed. What is the exact word?'), ['The service was partially down.', 'The whole system was completely destroyed.', 'There was a tiny issue.', 'Nothing worked.'], B('جزء يعمل وجزء لا يعمل، والرقم بجانب الكلمة.', 'One part worked and another did not: partially.')),
    Q(B('If we ___ an alert, we would have known sooner.', 'If we ___ an alert, we would have known sooner.'), ['had had', 'would have', 'have', 'would had'], B('لم يكن عندنا تنبيه في الماضي: If مع had ثم had.', 'We had no alert, so it is If with had, and the third form had.')),
    Q(B('أيّ مهمة actionable؟', 'Which task is actionable?'), ['Test the backup every Monday. Owner: Lina.', 'We all need to pay more attention to backups.', 'Better backups.', 'Consider backups.'], B('فعل واضح، وموعد متكرر، ومسؤولة واحدة عنها.', 'It has a clear verb, a time and one owner.')),
    Q(B('كل المهام في تقريرك من نوع prevent. ما الذي ينقص؟', 'All tasks in your report are of the kind prevent. What is missing?'), [B('مهام تكشف العطل أسرع وتقلل ضرره', 'tasks to see it sooner and make the damage smaller'), B('أسماء كل الذين حضروا الاجتماع وتوقيعاتهم', 'the names of all people in the meeting, and their signatures'), B('عشرون مهمة أخرى', 'twenty more tasks'), B('لا شيء', 'nothing')], B('العطل القادم سيكون مختلفاً، فاستعد له أيضاً.', 'The next outage will be different, so prepare for that too.')),
    Q(B('drill يعني هنا:', 'What does drill mean here?'), [B('تدريب على عطل متفق عليه', 'practice with a planned outage'), B('أداة يدوية لثقب جدار غرفة الخوادم', 'a tool that makes holes in a wall'), B('خطأ في الكود', 'a bug'), B('تقرير نهائي', 'a final report')], B('نجرب الـ runbook في النهار، قبل أن نحتاجه ليلاً.', 'You try the runbook in the day, before you need it at night.')),
    Q(B('من الأسبوع 31: أيّ عنوان لمقال عن هذا العطل؟', 'From week 31: which title fits an article about this outage?'), ['How an old key cost us 210 orders', 'You will NEVER believe what this key did!!!', 'Thoughts on keys', 'Article 7'], B('صادق، وفيه رقم حقيقي، ويعد بقصة سيجدها القارئ.', 'It is honest, has a real number, and promises a story.')),
    Q(B('من الأسبوع 31: بعد خطوة في الدرس نكتب:', 'From week 31: after a step in a tutorial, we write:'), ['You should see a green check.', 'I hope that you maybe understood this step.', 'This was the easy part.', 'Good luck.'], B('القارئ يقارن شاشته بما كتبت، فيعرف أنه نجح.', 'Readers compare their screen with your words.')),
    Q(B('من الأسبوع 31: Since then, no order ___ .', 'From week 31: Since then, no order ___ .'), ['has been lost', 'was being lost', 'had lost', 'is lose'], B('Since then حتى الآن، والطلب مفعول: has been lost.', 'It is up to now, and the order does not lose itself.')),
    Q(B('من الأسبوع 30: ما نوع الـ runbook في الأنواع الأربعة؟', 'From week 30: which of the four kinds of docs is a runbook?'), ['a how-to guide', 'a tutorial for complete beginners', 'an explanation', 'a reference table'], B('خطوات لمهمة محددة، لمن يعمل الآن ويحتاج الحل.', 'It gives steps for one task, to a person who is working now.')),
    Q(B('من الأسبوع 30: أيّ جملة في دليل؟', 'From week 30: which sentence is right in a guide?'), ['To confirm the change, click Save.', 'Simply click on the Save, it is really easy.', 'The user will click Save.', 'Saving is clicked.'], B('الهدف أولاً، ثم أمر مباشر، بلا simply ولا easy.', 'The reason, then a direct order, with no simply or easy.')),
    Q(B('من الأسبوع 29: قسم Alternatives في وثيقة التصميم فيه:', 'From week 29: what is in the part Alternatives of a design doc?'), [B('حلول أخرى، ولماذا لم نخترها', 'other ways, and why we did not choose them'), B('أسماء موظفين آخرين يمكنهم أن ينفذوا العمل', 'other people who could do the work'), B('تواريخ بديلة', 'other dates'), B('نسخة ثانية من الملخص', 'the summary again')], B('يعرف القارئ أنك فكرت فيها، فلا يعيد النقاش.', 'Readers see that you thought about them, and do not ask again.')),
    Q(B('من الأسبوع 29: الأقوى في مقترح:', 'From week 29: which is stronger in a proposal?'), ['We lost 210 orders in 37 minutes.', 'The current situation is really not very good at all.', 'A queue is cool.', 'Everybody uses queues.'], B('رقم حقيقي يصف المشكلة، فيرى المدير لماذا يدفع.', 'A real number shows the problem, so the manager sees why.')),
    Q(B('من الأسبوع 28: عنوان ملاحظة جيد:', 'From week 28: which is a good title for a note?'), ['Keys need an alert before they expire', 'Some things from the meeting on that Friday', 'Notes 4', 'Keys'], B('جملة كاملة تقول الفكرة، فتفهمها بعد سنة.', 'It is a full sentence with the idea, so you get it in a year.')),
    Q(B('من الأسبوع 26: Breaking change في changelog يعني:', 'From week 26: a breaking change in a changelog means:'), [B('قد يتوقف كودك بعد التحديث', 'your code may stop working after you update'), B('وقع عطل كبير عند الشركة في ذلك اليوم', 'the company had an outage on that day'), B('خبر عاجل', 'it is urgent news'), B('استراحة للفريق', 'the team has a break')], B('اقرأ خطوات الانتقال قبل أن تحدّث، لا بعد ذلك.', 'Read how to move before you update, and not after.')),
    Q(B('من الأسبوع 25: clients MUST send a key. يعني:', 'From week 25: clients MUST send a key. It means:'), [B('إلزامي بلا استثناء', 'it is required, always'), B('مستحسن إن كان عندك وقت كافٍ', 'it is a good idea if you have time'), B('اختياري', 'it is optional'), B('ممنوع', 'it is not allowed')], B('MUST في المواصفات إلزام، و SHOULD توصية قوية.', 'In a spec, MUST is a rule and SHOULD is strong advice.')),
    Q(B('من الأسبوع 19: أول دقيقة في عرض عن مشروعك:', 'From week 19: what goes in the first minute of a talk about your project?'), [B('المشكلة ولماذا تهم الحاضرين', 'the problem, and why it matters to the listeners'), B('كل أسماء الأدوات والمكتبات بالترتيب الأبجدي', 'the names of all tools and libraries, from A to Z'), B('اعتذار عن لغتك', 'an apology for your English'), B('الأسئلة', 'the questions')], B('من لا يعرف المشكلة لن يهتم بالحل مهما كان ذكياً.', 'If they do not know the problem, they do not care about the fix.')),
    Q(B('We chose not to add a second provider now. لماذا نكتبها؟', 'We chose not to add a second provider now. Why do we write it?'), [B('ليعرف القارئ أننا فكرنا فيه', 'so that readers know that we thought about it'), B('لنخفي أننا نسينا هذا الموضوع تماماً', 'to hide that we forgot about this topic'), B('لأننا نحب النفي', 'because we like the word not'), B('لا فائدة منها', 'there is no reason')], B('والسبب بجانبها، فلا يسأل أحد السؤال نفسه كل شهر.', 'With the reason next to it, nobody asks again every month.')),
    T(B('أكمل بكلمة واحدة: The engineer on ___ got the alert at 3 AM.', 'Complete with one word: The engineer on ___ got the alert at 3 AM.'), ['call'], B('on call: مناوب، مستعد للرد إن تعطل شيء في أيّ وقت.', 'on call means ready to answer when something breaks.')),
    T(B('أكمل بكلمة واحدة: We rolled ___ the release.', 'Complete with one word: We rolled ___ the release.'), ['back'], B('roll back تعني العودة إلى النسخة السابقة التي كانت تعمل.', 'roll back means to return to the version that worked.')),
    T(B('أكمل بكلمة واحدة: It took us 24 minutes to ___ the cause.', 'Complete with one word: It took us 24 minutes to ___ the cause.'), ['find', 'identify', 'discover', 'see', 'detect', 'understand'], B('It took us ثم المدة ثم to والفعل في شكله الأصلي.', 'It is It took us, the time, and to with the base verb.')),
    T(B('أكمل بكلمة واحدة: The delay ___ to 210 lost orders. (الفعل lead في الماضي)', 'Complete with one word: The delay ___ to 210 lost orders. (the past of lead)'), ['led'], B('ماضي lead هو led، وننطقه مثل red. لا تكتب leaded.', 'The past of lead is led, and it sounds like red.')),
    T(B('أكمل بكلمة واحدة: An alert will prevent it ___ happening again.', 'Complete with one word: An alert will prevent it ___ happening again.'), ['from'], B('prevent ثم الشيء ثم from ثم الفعل مع ing في آخره.', 'It is prevent, the thing, from, and the verb with ing.')),
    T(B('أكمل بكلمة واحدة: Each task has an owner and a due ___ .', 'Complete with one word: Each task has an owner and a due ___ .'), ['date'], B('due date هو اليوم الذي يجب أن تنتهي فيه المهمة.', 'The due date is the day when the task must be ready.')),
    T(B('من الأسبوع 31. أكمل بكلمة واحدة: Read your report out ___ before you send it.', 'From week 31. Complete with one word: Read your report out ___ before you send it.'), ['loud'], B('out loud: بصوت مسموع، فتسمع الجمل الطويلة بأذنك.', 'out loud means that you can hear it, and find long sentences.')),
    O(B('رتّب كلمات صفحة الحالة:', 'Put the words of the status page in order:'), ['Investigating', 'Identified', 'Monitoring', 'Resolved'], B('نبحث، ثم نعرف السبب، ثم نراقب الإصلاح، ثم ننهي.', 'You look, you know the cause, you watch the fix, and it is over.')),
    O(B('رتّب التقرير:', 'Put the report in order:'), ['Summary', 'Impact', 'Timeline', 'Causes', 'Tasks'], B('الخلاصة أولاً لمن لا وقت له، والمهام في النهاية.', 'The summary is for busy readers, and the tasks close the report.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['If', 'we had had', 'an alert,', 'we would have', 'renewed the key.'], B('If مع had والتصريف الثالث، ثم would have بعد الفاصلة.', 'If with had and the third form, a comma, and then would have.'))
  ]
};
