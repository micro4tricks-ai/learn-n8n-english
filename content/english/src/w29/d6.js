const { B, Q, T, O } = require('../lib');
const SOL = `**# Keep every order when the store is offline** (the shop and the numbers in this example are invented)

**Status:** Approved on 7 January by Lina · **Version:** 3 · **Author:** Sara

**1. Context**
At the moment, the store sends each order straight to n8n. When n8n is busy or restarts, the store gets no answer and the order is lost. According to the logs, we lost 60 of 1,500 orders in the October sale. That is about $1,200. The next sale is on 20 January.

**2. Goals**
- Lose fewer than 1 order in 1,000 during a sale. We compare the two lists each night.
- Send every order to the team in under five minutes.

**3. Non-goals**
- Payments are out of scope, because another service does them.
- We will not move old orders.

**4. Proposal**
We put a queue between the store and n8n. The store always gets a fast answer, and the orders wait in line until n8n can take them. If an order waits for more than five minutes, Omar gets an alert.

**5. Alternatives considered**
| | A: do nothing | B: check by hand | C: queue |
|---|---|---|---|
| Lost orders in 1,000 | 40 | 0, but a day late | 0 |
| Work now | none | none | 2 weeks |
| Cost a month | $0 | 15 hours | $20 |

We recommend option C. We chose it over B, because clients should not wait until the next day. The main downside is one more service to watch. We would choose B if we had fewer than ten orders a day.

**6. Risks**
- There is a risk that an order is sent twice. To mitigate this, we check the order ID.
- The queue may get full. An alert goes out at 500 waiting orders.

**7. Rollout plan**
First, 20 fake orders (8 January). Then one small store (12 January). If all goes well for three days, all stores (15 January). To go back, we turn off the flag. It takes five minutes.

**8. Open questions**
- Who gets the alert at night? (Lina, by 14 January)

**What changed since version 2:** Omar asked about orders that arrive twice, so there is a new risk in part 6.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تكتب وثيقة تصميم كاملة ومقترحاً من صفحة، وتمر بهما بدورة ملاحظات حقيقية، ثم تؤدي الاختبار. يُفتح الأسبوع 30 عندما تحصل على 70% أو أكثر.', 'Write a full design doc and a one-page proposal, take them through a real round of comments, and then take the test. Week 30 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل سياق مشكلتك في أربع جمل، بلا كلمة عن الحل.', 'Day 1: say the context of your problem in four sentences, with no word about the solution.'),
    B('اليوم 2: قل هدفاً فيه من كم إلى كم ومتى، ثم non-goal مع سببه.', 'Day 2: say a goal with from, to and when, and a non-goal with its reason.'),
    B('اليوم 3: قارن شيئين من يومك مع whereas، ثم مع at the cost of.', 'Day 3: compare two things from your day with whereas, and then with at the cost of.'),
    B('اليوم 4: اكتب الطلب في سطر واحد: ماذا، وكم، ومتى.', 'Day 4: write the ask in one line: what, how much, and when.'),
    B('اليوم 5: رد بأدب على تعليق لا توافق عليه.', 'Day 5: give a polite answer to a comment that you do not agree with.'),
    B('من الأسبوع 28: لخّص وثيقتك في جملة أقل من 20 كلمة.', 'From week 28: sum up your doc in one sentence of under 20 words.')
  ],
  project: B('**مشروع الأسبوع: وثيقة تصل إلى قرار**. اختر تغييراً حقيقياً في أحد مشاريعك، واكتب بالإنجليزية في `week-29/`:\n1. `design-doc.md` من صفحتين إلى أربع: السياق بالأرقام، والأهداف وما لن نفعله، والحل، وثلاثة بدائل أولها Do nothing في جدول قرار، والمخاطر، وخطة الإطلاق، والأسئلة المفتوحة.\n2. `proposal.md` صفحة واحدة لمدير أو عميل، والطلب في أول ثلاثة أسطر.\n3. `comments.md`: أربعة تعليقات على الأقل مع ردك على كل واحد، من شخص حقيقي، أو من ذكاء اصطناعي يلعب دور مدير متشكك (واكتب أنه كذلك).\n4. نسخة ثانية من الوثيقة، فيها سطر What changed since version 1.\n5. سجّل نفسك تعرض المقترح في أربع دقائق.\n\nالأرقام التي لم تقسها اكتب أمامها We estimate.', '**Week project: a doc that gets a decision**. Choose a real change in one of your projects, and write in English, in `week-29/`:\n1. `design-doc.md`, two to four pages: the context with numbers, goals and non-goals, the solution, three options with Do nothing first in a decision matrix, the risks, the rollout plan and the open questions.\n2. `proposal.md`, one page for a manager or a client, with the ask in the first three lines.\n3. `comments.md`: at least four comments with your answer to each one. They come from a real person, or from an AI that plays a manager with doubts (say so in the file).\n4. A second version of the doc, with a line What changed since version 1.\n5. Record yourself while you present the proposal in four minutes.\n\nWrite We estimate before each number that you did not measure.'),
  doneIf: [
    B('السياق فيه رقم ومصدره، وليس فيه الحل.', 'The context has a number with its source, and not the solution.'),
    B('لكل هدف رقم وطريقة قياس.', 'Each goal has a number, and a way to measure it.'),
    B('البديل الأول Do nothing، ولكل بديل ميزة وعيب.', 'The first option is Do nothing, and each option has a good and a weak side.'),
    B('الطلب في المقترح يقول ماذا وكم ومتى.', 'The ask in the proposal says what, how much and when.'),
    B('كل تعليق له رد، ولا تعديل صامت.', 'Every comment has an answer, and no change was made in silence.'),
    B('الحالة في أول الوثيقة صحيحة، ومعها رقم النسخة.', 'The status at the top is right, with the number of the version.')
  ],
  solution: B(SOL + '**لاحظ**\nالوثيقة قصيرة لأن كل قسم يجيب عن سؤال واحد. والسطر الأخير يقول من سأل وماذا تغيّر، فيعرف المراجع أن تعليقه وصل. وجملة We would choose B if … تبيّن أن المقارنة كانت عادلة.', SOL + '**Notice**\nThe doc is short, because each part answers one question. The last line says who asked and what changed, so the reviewer knows that the comment helped. The sentence We would choose B if … shows that the comparison was fair.'),
  pitfalls: [
    B('البدء بالحل. اكتب السياق أولاً، وأعطه لشخص قبل أن تكمل.', 'You start with the solution. Write the context first, and show it to someone before you go on.'),
    B('بدائل وهمية وُضعت لتخسر. ابحث عن شخص يحب البديل واسأله لماذا.', 'Your options are only there to lose. Find a person who likes one of them, and ask why.'),
    B('أرقام دقيقة لم يقسها أحد. اكتب We estimate، ومن أين جاء الرقم.', 'You give exact numbers that nobody measured. Write We estimate, and where the number comes from.'),
    B('وثيقة من عشر صفحات لتغيير صغير. احذف كل قسم لا يغيّر القرار.', 'You write ten pages for a small change. Take out each part that does not change the decision.')
  ],
  test: [
    Q(B('أيّ عنوان أفضل لوثيقة تصميم؟', 'Which title is best for a design doc?'), ['Answer clients within one hour', 'A new chat tool for the support team, version 2', 'Some thoughts', 'Chat'], B('يقول النتيجة المطلوبة، ويترك الأداة للنقاش في الوثيقة.', 'It gives the result, and leaves the tool open for discussion.')),
    Q(B('الجملة الأولى في السياق تصف:', 'The first sentence of the context describes:'), [B('كيف تسير الأمور اليوم', 'how things work today'), B('الأداة الجديدة التي نريد أن نشتريها', 'the new tool that we want to buy'), B('أسماء المراجعين', 'the names of the reviewers'), B('الخطوة القادمة', 'the next step')], B('القارئ يحتاج أن يرى الوضع الحالي قبل المشكلة.', 'The reader has to see how things are before the problem.')),
    Q(B('أيّ جملة تقدير لا حقيقة مقيسة؟', 'Which sentence is an estimate, and not a measured fact?'), ['It takes roughly two weeks.', 'According to the logs, 12 calls failed on Sunday.', 'We measured 4 seconds.', 'The test had 40 users.'], B('كلمة roughly تعني تقريباً، ولم نقس شيئاً بعد.', 'The word roughly means about, and nothing was measured yet.')),
    Q(B("I'm not sure whether ___ .", "I'm not sure whether ___ ."), ['we can retry payments', 'can we retry payments', 'do we can retry payments', 'we can to retry payments'], B('بعد whether الفاعل ثم الفعل، بلا ترتيب سؤال.', 'After whether comes the person and then the verb.')),
    Q(B('حالة الوثيقة Rejected. ماذا يعني؟', 'The status of a doc is Rejected. What does it mean?'), [B('قررنا ألا ننفّذ هذه الفكرة', 'we decided not to do it'), B('ما زال الكاتب يعمل على النسخة الأولى', 'the author is still writing the first version'), B('الملف تالف', 'the file is broken'), B('تمت الموافقة', 'it was approved')], B('هي قرار أيضاً، ونحتفظ بالوثيقة مع سبب الرفض.', 'It is a decision too, and we keep the doc with the reason.')),
    Q(B('تغيير صغير في سطرين من الكود. الأنسب:', 'A small change of two lines of code. What fits best?'), [B('وصف جيد في الـ PR', 'a good description in the PR'), B('وثيقة من خمس صفحات وثلاثة بدائل واجتماع', 'five pages, three options and a meeting'), B('مقترح للمدير', 'a proposal for the manager'), B('لا شيء أبداً', 'nothing at all')], B('طول الكتابة يتبع حجم القرار وصعوبة الرجوع عنه.', 'How much you write follows the size of the decision.')),
    Q(B('هدف لا حل:', 'A goal, and not a solution:'), ['Cut manual work by 5 hours a week', 'Build a dashboard with five charts', 'Add Redis', 'Write a new API'], B('يقول ما سيتغير للناس، ولا يقول ماذا سنبني.', 'It says what will change for people, and not what we will build.')),
    Q(B('كان السعر 100 وصار 80. The price fell ___ 80.', 'The price was 100, and now it is 80. The price fell ___ 80.'), ['to', 'by', 'at', 'of'], B('to تعطي الرقم الذي وصلنا إليه، و by تعطي الفرق.', 'to gives the number at the end, and by gives the change.')),
    Q(B('أيّ non-goal ضعيف؟', 'Which non-goal is weak?'), ['The site should not be slow.', 'This doc does not cover the mobile app at all.', 'We will not move old orders.', 'Payments are out of scope.'], B('لا أحد يريد موقعاً بطيئاً، فالجملة لا تقول شيئاً جديداً.', 'Nobody wants a slow site, so the sentence says nothing new.')),
    Q(B("It's a nice-to-have. ماذا يعني؟", "It's a nice-to-have. What does it mean?"), [B('جيد، ولكن نستطيع البدء بدونه', 'good, but we can start without it'), B('أهم شيء، ولا عمل قبل أن ينتهي', 'it matters most, and has to come first'), B('هدية من العميل', 'a present from the client'), B('ممنوع', 'it is not allowed')], B('عكسها must-have، وهو ما لا تنفع المرحلة بدونه.', 'The opposite is a must-have, and the phase is useless without it.')),
    Q(B('We will wait until the client ___ .', 'We will wait until the client ___ .'), ['replies', 'will reply', 'would reply', 'reply'], B('بعد until المضارع، والعميل مفرد فنضيف s.', 'After until we use the present, and one client needs an s.')),
    Q(B('B is simple, ___ C can handle more orders.', 'B is simple, ___ C can handle more orders.'), ['whereas', 'on balance', 'instead of', 'at the cost'], B('whereas تضع جملتين كاملتين متقابلتين للمقارنة.', 'whereas puts two full sentences next to each other to compare.')),
    Q(B('We get more speed in exchange ___ a higher bill.', 'We get more speed in exchange ___ a higher bill.'), ['for', 'of', 'to', 'with'], B('العبارة in exchange for: نأخذ شيئاً ونعطي شيئاً.', 'The phrase is in exchange for: we get one thing and give another.')),
    Q(B('لماذا تكتب Do nothing كبديل؟', 'Why do you write Do nothing as an option?'), [B('ليظهر ثمن الانتظار', 'to show the price of waiting'), B('لأن المدير لا يحب العمل الكثير عادةً', 'because managers do not like a lot of work'), B('لتصير الوثيقة أطول', 'to make the doc longer'), B('ليضحك القارئ', 'to make the reader laugh')], B('إن كان الانتظار رخيصاً، فقد يكون هو القرار الصحيح.', 'If it is cheap to wait, then waiting may be the right decision.')),
    Q(B('Option C is twice ___ option B.', 'Option C is twice ___ option B.'), ['as fast as', 'faster as', 'as fast than', 'fast as'], B('twice as fast as: الصفة العادية بين as و as.', 'The normal adjective goes between two: twice as fast as.')),
    Q(B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), ['It is much cheaper than the old one.', 'It is much more cheaper than the old one.', 'It is more cheap as the old one.', 'It is cheaper as the old one.'], B('much قبل cheaper للتقوية، ولا نضيف more أبداً.', 'much makes cheaper stronger, and we never add more to it.')),
    Q(B('بعد التوصية تكتب أول شيء عن عيب الحل. لماذا؟', 'After your choice, you write about its weak side. Why?'), [B('القارئ يثق أكثر بمن يعترف بالعيوب', 'readers trust a writer who is honest'), B('لأن القاعدة تقول إن كل وثيقة تحتاج صفحتين', 'because each doc needs two pages'), B('لأنك غيّرت رأيك', 'because you changed your mind'), B('ليرفضوا الفكرة', 'so that they say no')], B('وتقول بعد العيب مباشرة ماذا ستفعل لتقليل ضرره.', 'You also say what you will do to make it less of a problem.')),
    Q(B('The form is long, ___ many people stop in the middle.', 'The form is long, ___ many people stop in the middle.'), ['which means that', 'that means', 'which means of', 'what it means that'], B('تربط الحقيقة التقنية بأثرها على الناس والعمل.', 'It joins a technical fact with what it does to people.')),
    Q(B('أين تضع الطلب في مقترح من صفحة؟', 'Where does the ask go in a one-page proposal?'), [B('في أول الأسطر، ومرة في النهاية', 'in the first lines, and again at the end'), B('في رسالة أخرى بعد أسبوع من المقترح', 'in another message, a week later'), B('في منتصف الجدول', 'in the middle of a table'), B('لا أكتبه، سيفهمون', 'nowhere, they will understand')], B('من يقرأ نصف دقيقة فقط يجب أن يعرف ما تريده منه.', 'A person who reads for half a minute must know what you want.')),
    Q(B('We can go back at any time. لماذا تنفع في المقترح؟', 'We can go back at any time. Why does it help in a proposal?'), [B('تجعل قول نعم أقل خطراً', 'it makes a yes less dangerous'), B('تعني أننا لا نعرف ماذا سنفعل بعد ذلك', 'it says that we do not know what to do'), B('تعد بربح أكبر', 'it promises more money'), B('تؤخر الموعد', 'it moves the date')], B('القرار الذي نستطيع الرجوع عنه أسهل على من يقرر.', 'It is easier to accept a decision that you can undo.')),
    Q(B('أيّ إطار يناسب صاحب المتجر؟', 'Which framing is right for the shop owner?'), ['You lose about 40 orders in each sale.', 'The handler blocks the event loop when it is busy.', 'We need async processing.', 'The code has no tests.'], B('الأثر على عمله بكلمات يعرفها، ومعه رقم واضح.', 'It is about their business, in words that they know, with a number.')),
    Q(B('To ___ this risk, we will add an alert.', 'To ___ this risk, we will add an alert.'), ['mitigate', 'mitigation', 'mitigating', 'mitigated'], B('بعد to نستعمل الفعل في شكله الأصلي: mitigate.', 'After to we use the base verb: mitigate.')),
    Q(B('سؤال مراجعة يعطيك أكثر الملاحظات نفعاً:', 'Which question to a reviewer helps you most?'), ['What would make you say no?', 'Do you like my document and the way I wrote it?', 'All good?', 'Did you read it?'], B('يدعو المراجع إلى قول ما يقلقه حقاً بلا حرج.', 'It lets the reviewer say what really worries them.')),
    Q(B('مراجع محق في تعليقه. أفضل رد:', 'The reviewer is right. The best answer is:'), ["You're right, I missed that. Addressed in version 2.", '(you change the text and do not write anything about it)', 'OK.', 'I knew that already.'], B('يعترف بالخطأ، ويقول أين يجد المراجع التعديل.', 'It says that they are right, and where to find the change.')),
    Q(B('من الأسبوع 28: أيّ عنوان ملاحظة أفضل؟', 'From week 28: which title is better for a note?'), ['A small pilot makes a yes easier', 'Notes about proposals, meetings and pilots', 'Pilots', 'Week 29'], B('جملة كاملة تقول الفكرة، فتكفي قراءتها وحدها.', 'It is a full sentence with the idea, so it is enough alone.')),
    Q(B('من الأسبوع 28: The author ___ us that old backups may fail.', 'From week 28: The author ___ us that old backups may fail.'), ['tells', 'says', 'admits', 'explains'], B('بعد الفعل شخص مباشرة: us، فنختار tell لا say.', 'A person comes right after the verb, so it is tell and not say.')),
    Q(B('من الأسبوع 28: ما الذي لا تغيّره عندما تعيد الصياغة؟', 'From week 28: what do you not change when you reword a sentence?'), [B('الشروط والأرقام', 'the conditions and the numbers'), B('ترتيب الجملة وكلماتها وطولها', 'the order, the words and the length'), B('المعلوم والمجهول', 'active and passive'), B('الأفعال والأسماء', 'verbs and nouns')], B('الأسلوب لك، والمعنى والقوة لصاحب الفكرة.', 'The style is yours, but the meaning and strength are not.')),
    Q(B('من الأسبوع 27: Our data ___ that short forms work better.', 'From week 27: Our data ___ that short forms work better.'), ['suggests', 'suggesting', 'suggest to', 'is suggest'], B('suggests that ثم جملة: دليل يشير ولا يثبت.', 'It is suggests that and a sentence: a sign, and not a proof.')),
    Q(B('من الأسبوع 27: من 40% إلى 50% هو ارتفاع بمقدار:', 'From week 27: from 40% to 50% is a rise of:'), ['10 percentage points', '10 percent of all the people', '50 percent', '90 percent'], B('الفرق بين نسبتين مئويتين يُقاس بالنقاط المئوية.', 'We measure the change between two percent numbers in points.')),
    Q(B('من الأسبوع 26: Fixes #42 في PR تعني:', 'From week 26: Fixes #42 in a PR means:'), [B('يحلّ المشكلة رقم 42', 'it solves issue number 42'), B('فيه 42 إصلاحاً مختلفاً في الكود', 'it has 42 different fixes in the code'), B('النسخة 42', 'it is version 42'), B('يحتاج 42 دقيقة', 'it takes 42 minutes')], B('وعند الدمج تُغلق المشكلة 42 تلقائياً على GitHub.', 'When the PR is merged, GitHub closes issue 42 by itself.')),
    Q(B('من الأسبوع 25: Clients SHOULD wait before a retry. يعني:', 'From week 25: Clients SHOULD wait before a retry. It means:'), [B('افعل ذلك، إلا لسبب قوي', 'do it, if you have no strong reason not to'), B('ممنوع أن تعيد المحاولة في أيّ حال', 'never try again, in any case'), B('لا فرق أبداً', 'it makes no difference'), B('سينتظر العميل البشري', 'a person will wait')], B('أضعف من MUST وأقوى من MAY، وتحتاج سبباً لتركها.', 'It is weaker than MUST and stronger than MAY.')),
    Q(B('من الأسبوع 21: في مقابلة، تصف مشكلة حللتها. تبدأ بـ:', 'From week 21: in an interview, you describe a problem that you solved. You start with:'), [B('الموقف', 'the situation'), B('النتيجة النهائية مع كل الأرقام', 'the last result, with all the numbers'), B('راتبك', 'your pay'), B('الاعتذار', 'an apology')], B('الموقف أولاً، ثم المهمة، ثم ما فعلته، ثم النتيجة.', 'First the situation, then the task, what you did, and the result.')),
    T(B('أكمل بكلمة واحدة: According ___ the logs, 60 orders failed.', 'Complete with one word: According ___ the logs, 60 orders failed.'), ['to'], B('According to ثم المصدر الذي جاء منه الرقم.', 'It is According to, and then where the number comes from.')),
    T(B('أكمل بكلمة واحدة: The mobile app is out ___ scope.', 'Complete with one word: The mobile app is out ___ scope.'), ['of'], B('العبارة ثابتة: out of scope، أي خارج هذا العمل.', 'The phrase is fixed: out of scope.')),
    T(B('أكمل بكلمة واحدة: We chose C ___ B, because it is safer. (بدلاً من)', 'Complete with one word: We chose C ___ B, because it is safer. (and not B)'), ['over'], B('choose A over B تعني اخترنا الأول وتركنا الثاني.', 'choose A over B means that you take A, and not B.')),
    T(B('أكمل بكلمة واحدة: We would choose B if we ___ fewer orders.', 'Complete with one word: We would choose B if we ___ fewer orders.'), ['had', 'got'], B('حالة نتخيلها الآن: الماضي بعد if و would في الأخرى.', 'We imagine it, so the past comes after if, and would in the other part.')),
    T(B('أكمل بكلمة واحدة: The queue pays for ___ after one sale.', 'Complete with one word: The queue pays for ___ after one sale.'), ['itself'], B('pay for itself تعني أن فائدته تغطي ثمنه.', 'pay for itself means that it brings back what it cost.')),
    T(B('أكمل بكلمة واحدة: I see your ___, but I would keep it.', 'Complete with one word: I see your ___, but I would keep it.'), ['point'], B('I see your point تعني فهمت رأيك، قبل أن تختلف معه.', 'I see your point means that you understand, before you disagree.')),
    T(B('من الأسبوع 28. أكمل بكلمة واحدة: By ___ do you need the summary?', 'From week 28. Complete with one word: By ___ do you need the summary?'), ['when'], B('By when تسأل عن آخر موعد، وجوابها by Friday.', 'By when asks about the last day, and the answer is by Friday.')),
    O(B('رتّب أقسام الوثيقة:', 'Put the parts of the doc in order:'), ['Context', 'Goals and non-goals', 'Proposal', 'Alternatives considered', 'Open questions'], B('المشكلة، ثم ما نريده، ثم الحل، ثم غيره، ثم ما بقي.', 'The problem, what we want, the solution, the others, and what is left.')),
    O(B('رتّب دورة الوثيقة:', 'Put the life of a doc in order:'), ['You write a draft.', 'You ask two people for comments.', 'You answer every comment.', 'Lina approves version 3.', 'You turn the open questions into issues.'], B('مسودة، ثم مراجعة، ثم ردود، ثم قرار، ثم عمل.', 'A draft, a review, answers, a decision, and then the work.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['We are asking for', 'two weeks', 'and $20 a month,', 'starting on', 'Monday.'], B('الطلب، ثم الوقت، ثم المال، ثم بداية العمل.', 'The ask, the time, the money, and when it starts.'))
  ]
};
