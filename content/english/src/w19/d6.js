const { B, Q, T, O } = require('../lib');
const SOL = `**Slide 1: Your orders now move by themselves**
Hi, I'm Karim, and I build automations. How many of you copied an order by hand this week? Today I'm going to show you how we stopped doing that. It saves your team about an hour a day. I have three points, and then we'll have time for questions.

**Slide 2: We copied every order by hand**
Let's start with the problem. In March, two people typed 1,200 orders. 60 of them had a mistake.

**Slide 3: The new flow does it in seconds**
Moving on to the solution. When an order arrives, the flow checks it, saves it, and sends a message to the store. A person looks only at the strange ones.

**Slide 4: Errors fell from 60 to 20**
\`\`\`
Errors per month
Mar  ############   60
Apr  ######         30
May  ####           20
\`\`\`
This bar chart shows errors per month. As you can see, they fell sharply, from 60 in March to 20 in May. This means that the store calls fewer angry clients.

**Slide 5: It costs less than one lunch a month**
This brings me to my third point: the cost. We pay $12 a month for the server. If the number of orders stays the same, this is likely to remain stable.

**Slide 6: We need one test week with your branch**
So, to sum up: it is faster, it makes fewer mistakes, and it is cheap. What I need from you is a yes by Thursday. Thank you. Any questions?

**Three questions that I prepared**
1. So you're asking what happens when the internet is down. The orders wait in a list, and they go out when it is back.
2. You want to know whether you can stop it. Yes, with one button.
3. How much will it cost in two years? I don't have that number with me. I'll check and get back to you by tomorrow.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تقدّم عرضاً من خمس دقائق أمام الكاميرا: ست شرائح، ورسم موصوف، وثلاثة أسئلة جاهزة. ثم تؤدي الاختبار. يُفتح الأسبوع 20 عندما تحصل على 70% أو أكثر.', 'Give a five-minute talk to a camera: six slides, one chart that you describe, and three questions with answers. Then take the test. Week 20 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل بداية عرضك من الذاكرة: من أنت، والموضوع، والفائدة، والخطة.', 'Day 1: say the start of your talk from memory: who you are, the topic, the benefit, the plan.'),
    B('اليوم 2: رقم كان 80 وصار 50. قله بـ from و to، ثم بـ by.', 'Day 2: a number was 80, and now it is 50. Say it with from and to, and then with by.'),
    B('اليوم 3: قل الفرق بين 5% و 5 percentage points بمثال من عندك.', 'Day 3: explain the difference between 5% and 5 percentage points with an example of your own.'),
    B('اليوم 4: صف رسم اليوم الرابع بثلاث جمل، وأنت لا تنظر إلى النص.', 'Day 4: describe the chart of day 4 in three sentences, without looking at the text.'),
    B("اليوم 5: ثلاثة أسئلة، وأعد كل واحد بـ You're asking whether أو how أو when.", "Day 5: three questions. Say each one again with You're asking whether, how or when."),
    B('من الأسبوع 18: ضع خطاً تحت الكلمات القوية في أول جملة وآخر جملة من عرضك.', 'From week 18: underline the strong words in the first and the last sentence of your talk.')
  ],
  project: B('**عرض من خمس دقائق** عن مشروع لك أو workflow بنيته.\n\nالملفات:\n1. `slides`: ست شرائح في أيّ برنامج. عنوان كل شريحة جملة فيها فعل.\n2. `week-19-talk.md`: سطر ملاحظات لكل شريحة، وجمل الانتقال، وثلاثة أسئلة متوقعة مع أجوبتها.\n3. فيديو أو تسجيل صوت، من أربع إلى ست دقائق.\n\nالمطلوب في العرض:\n- بداية فيها فائدة لهم.\n- رسم واحد على الأقل، موصوف في ثلاث خطوات، ومعه مصدره.\n- خاتمة فيها طلب واحد وموعد.\n\nأرقامك حقيقية؟ اكتب من أين جاءت. ليست عندك أرقام؟ اكتب على الشريحة Example data، ولا تقدّمها كنتيجة حقيقية.\n\nسجّل مرتين فقط: الأولى لتسمع نفسك، والثانية بعد إصلاح ثلاثة أشياء.', '**A five-minute talk** about a project of yours, or a workflow that you built.\n\nThe files:\n1. `slides`: six slides in any program. Each title is a sentence with a verb.\n2. `week-19-talk.md`: one line of notes for each slide, the transitions, and three questions that you expect, with answers.\n3. A video or a voice recording, four to six minutes long.\n\nThe talk must have:\n- a start with a benefit for them.\n- one chart or more, described in three steps, with its source.\n- an end with one request and a date.\n\nAre your numbers real? Write where they come from. No numbers yet? Write Example data on the slide, and do not show them as a real result.\n\nRecord it only two times: once to hear yourself, and again after you correct three things.'),
  doneIf: [
    B('العناوين الستة وحدها تحكي القصة لمن لم يسمع العرض.', 'The six titles alone tell the story to somebody who did not hear the talk.'),
    B('مدة التسجيل بين أربع وست دقائق.', 'The recording is between four and six minutes long.'),
    B('لا توجد شريحة فيها أكثر من 20 كلمة.', 'No slide has more than 20 words.'),
    B('وُصف الرسم في ثلاث خطوات: يعرض، والمهم، والمعنى.', 'The chart is described in three steps: what it shows, what is important, what it means.'),
    B('تحت كل رقم مصدره، أو كلمة Example data.', 'Each number has its source under it, or the words Example data.'),
    B('كل جواب من الثلاثة يبدأ بإعادة السؤال، أو بـ لا أعرف مع موعد.', 'Each of the three answers starts with the question again, or says that you do not know, with a time.')
  ],
  solution: B(SOL + '**لاحظ**\nالأرقام هنا مثال للتدريب، لا نتيجة حقيقية. كل عنوان جملة، والخاتمة تطلب شيئاً واحداً. والسؤال الثالث بلا جواب جاهز، وهذا مقبول.', SOL + '**Notice**\nThe numbers here are examples for practice, and not a real result. Every title is a sentence, and the end asks for one thing. The third question has no ready answer, and that is fine.'),
  pitfalls: [
    B('قراءة الشريحة كلمة كلمة. الناس يقرؤون أسرع منك.', 'You read the slide word by word. People read faster than you speak.'),
    B('عشر دقائق في التصميم ودقيقة في التدريب. اعكسهما.', 'Ten minutes on the design, and one on practice. Do it the other way round.'),
    B('رقم كبير بلا مقارنة: 1,200 orders. كثير أم قليل؟ قارنه بشيء.', 'A big number with nothing next to it: 1,200 orders. Is that a lot? Compare it with something.'),
    B('خاتمة بلا طلب: Thank you, that is all. ماذا يفعلون الآن؟', 'An end with no request: Thank you, that is all. What should they do now?')
  ],
  test: [
    Q(B('أيّ عنوان شريحة أفضل؟', 'Which slide title is the best?'), ['Errors fell by half', 'Errors: some information and numbers', 'Errors', 'About errors'], B('جملة كاملة فيها فعل، وتقول النتيجة مباشرة.', 'It is a full sentence with a verb, and it gives the result.')),
    Q(B('This ___ me to my last point.', 'This ___ me to my last point.'), ['brings', 'takes up', 'moves on', 'goes'], B('عبارة انتقال ثابتة: This brings me to، ثم الاسم.', 'It is a fixed transition: This brings me to, and a noun.')),
    Q(B('أين تضع التفاصيل الكثيرة؟', 'Where do the many details go?'), ['in a handout', 'on slide one, in small letters', 'in the title', 'in the first sentence'], B('الشريحة لفكرة واحدة، والتفاصيل في ورقة أو ملف.', 'A slide has one idea. The details go on paper or in a file.')),
    Q(B('أفضل خاتمة:', 'The best end is:'), ['What I need from you is a yes by Thursday.', 'So… yes… that was it, I think, more or less.', 'Sorry, it was long.', 'Goodbye.'], B('طلب واحد واضح وموعد، فيعرف الناس ماذا يفعلون.', 'One clear request and a date, so people know what to do.')),
    Q(B('Sales ___ last year. (الماضي من rise)', 'Sales ___ last year. (the past of rise)'), ['rose', 'rised', 'raised', 'risen'], B('الفعل rise شاذ، وماضيه rose بلا مفعول بعده.', 'rise is irregular. The past is rose, with no object.')),
    Q(B('كان 80 فصار 60. أيّها صحيح؟', 'It was 80, and now it is 60. Which one is right?'), ['It fell to 60.', 'It fell by 60.', 'It fell to 20.', 'It rose from 60 to 80.'], B('الرقم الجديد بعد to، ومقدار التغيّر 20 بعد by.', 'The new number goes after to. The change, 20, goes after by.')),
    Q(B('The price goes up and down every day. It ___ .', 'The price goes up and down every day. It ___ .'), ['fluctuates', 'remains stable', 'peaks', 'declines slowly all the time'], B('صعود ونزول مرات كثيرة: هذا هو fluctuate.', 'Up and down many times: that is to fluctuate.')),
    Q(B('Visitors ___ 900 in May, the highest number of the year.', 'Visitors ___ 900 in May, the highest number of the year.'), ['peaked at', 'peaked by', 'peaked from', 'peaked of'], B('القمة نقطة واحدة على الرسم، فنستعمل معها at.', 'The peak is a point on the chart, so it takes at.')),
    Q(B('There was a fall ___ errors.', 'There was a fall ___ errors.'), ['in', 'of', 'by', 'to'], B('الشيء الذي تغيّر يأتي بعد in: a fall in errors.', 'The thing that changed comes after in: a fall in errors.')),
    Q(B('The company ___ its prices.', 'The company ___ its prices.'), ['raised', 'rose', 'rised', 'risen'], B('الشركة فعلت هذا بالأسعار، فالفعل هو raise.', 'The company did this to its prices, so the verb is raise.')),
    Q(B('الخدمة تغيّرت، وفي الشهر نفسه زادت الأخطاء. الصادق:', 'We changed the service, and errors went up in the same month. The honest sentence is:'), ['Errors rose after the change. We are checking the reason.', 'Errors rose because of the change, and we have no doubt.', 'The change is bad.', 'Errors never rise.'], B('الترتيب في الوقت لا يثبت السبب، فنقول after ونتحقق.', 'The order in time does not prove the reason, so we say after, and check.')),
    Q(B('It rose ___ , from 10 to 11.', 'It rose ___ , from 10 to 11.'), ['slightly', 'sharply', 'slight', 'dramatically'], B('الزيادة صغيرة، ونصف فعلاً، فنضع slightly.', 'The change is small, and we describe a verb: slightly.')),
    Q(B('a ___ fall in costs', 'a ___ fall in costs'), ['sharp', 'sharply', 'sharpen', 'more sharply'], B('كلمة fall هنا اسم بعد a، فتأخذ صفة لا ظرفاً.', 'fall is a noun here, after a, so it takes an adjective.')),
    Q(B('نسبة كانت 4% وصارت 6%. أيّ جملة لا تخدع أحداً؟', 'A share was 4%, and now it is 6%. Which sentence tricks nobody?'), ['It rose from 4% to 6%.', 'It rose by a huge 50%!', 'It exploded.', 'It rose by 2%.'], B('الرقمان معاً يُظهران الحجم الحقيقي للتغيّر.', 'Both numbers together show the real size of the change.')),
    Q(B('twenty ___ of users', 'twenty ___ of users'), ['percent', 'percentage', 'percents', 'percentages'], B('بعد رقم نقول percent، وهي لا تأخذ s أبداً.', 'After a number we say percent, and it never takes an s.')),
    Q(B('2, 2, 3, 4, 39. الوسيط (median):', '2, 2, 3, 4, 39. The median is:'), ['3', '10', '39', '2'], B('الرقم في الوسط بعد الترتيب. أما 10 فهو المتوسط.', 'It is the number in the middle. The average is 10.')),
    Q(B('We expect ___ by Sunday.', 'We expect ___ by Sunday.'), ['to finish', 'finish', 'finishing it to', 'that finish'], B('بعد expect يأتي to ثم الفعل في شكله الأصلي.', 'After expect we use to and the base verb.')),
    Q(B('two ___ users', 'two ___ users'), ['million', 'millions', 'millions of the', "million's"], B('مع رقم قبلها تبقى million بلا s في آخرها.', 'With a number before it, million has no s.')),
    Q(B('لتقارن المبيعات في ستة فروع:', 'To compare sales in six branches:'), ['a bar chart', 'a line chart with one line for each day', 'a diagram', 'a paragraph'], B('الأعمدة جنباً إلى جنب تجعل المقارنة سهلة للعين.', 'Bars next to each other are easy to compare.')),
    Q(B('الخط الأفقي في الرسم، وفيه الأشهر غالباً:', 'The line at the bottom of a chart, often with the months:'), ['the x-axis', 'the legend', 'the y-axis', 'the title'], B('x للأفقي، و y للعمودي، و legend يشرح الألوان.', 'x is at the bottom, y is on the side, and the legend explains the colours.')),
    Q(B('Store A: 60. Store B: 30. Store A sells ___ store B.', 'Store A: 60. Store B: 30. Store A sells ___ store B.'), ['twice as much as', 'twice more than of', 'two as much as', 'half as much as'], B('ستون ضعف الثلاثين، والشكل: twice as much as.', '60 is two times 30, and the shape is twice as much as.')),
    Q(B('الرقم 1,004. تقول:', 'The number is 1,004. You say:'), ['just over a thousand', 'nearly a thousand', 'just under a thousand', 'about four thousand'], B('أكثر من ألف بقليل جداً، فالعبارة just over.', 'It is a tiny bit more than a thousand: just over.')),
    Q(B('الخطوة الثالثة في وصف الرسم تبدأ بـ:', 'The third step of a chart starts with:'), ['This means that…', 'This chart shows…', 'As you can see on the left side of the axis…', 'Sorry, but…'], B('نقول المعنى في الآخر، بعد ما يعرضه وما هو مهم.', 'We give the meaning last, after what it shows and what is important.')),
    Q(B('Does it work on phones? تعيد السؤال:', 'Does it work on phones? You say it again:'), ["You're asking whether it works on phones.", "You're asking does it work on phones.", "You're asking whether does it work on phones.", "You're asking that it work on phones."], B('سؤال yes / no يأخذ whether، وتختفي does.', 'A yes / no question takes whether, and does goes away.')),
    Q(B('Could you tell me ___ ?', 'Could you tell me ___ ?'), ['when the call is', 'when is the call', 'when does the call', 'the call is when is'], B('السؤال داخل جملة مهذبة، فيأتي الفعل بعد الفاعل.', 'The question is inside a polite sentence, so the verb comes after the subject.')),
    Q(B('سؤال كبير خارج موضوع العرض:', 'A big question about something else:'), ['Can we talk about it after the session?', 'That is not my problem at all.', 'Why do you ask?', 'No.'], B('بهذا تحترم السائل، وتحمي وقت بقية الحضور أيضاً.', 'You respect the person, and protect the time of the others.')),
    Q(B('عمود المدينة، وفيه أخطاء إملائية كثيرة. ماذا يمنعها؟', 'The city column has many typing mistakes. What stops them?'), ['a drop-down list', 'a pie chart', 'raw data', 'sorting from A to Z every day'], B('يختار الناس من قائمة، فلا يكتب أحد الاسم بيده.', 'People choose from a list, so nobody types the name.')),
    Q(B('الأحدث أولاً في عمود التاريخ:', 'The newest first, in a date column:'), ['sort by date, descending', 'sort by date, ascending', 'filter by date', 'delete old dates'], B('من الأكبر إلى الأصغر، والتاريخ الأحدث هو الأكبر.', 'From the biggest to the smallest. The newest date is the biggest.')),
    Q(B('من الأسبوع 18: صوتك في آخر We need tests, docs, and a review:', 'From week 18: at the end of We need tests, docs, and a review, your voice goes:'), ['down', 'up', 'up two times', 'nowhere'], B('آخر بند في القائمة ينزل، فيعرف الناس أنها انتهت.', 'The last item goes down, so people know that the list is over.')),
    Q(B('من الأسبوع 18: أيّ كلمة هي الأقوى في: Errors fell by **HALF**؟ ولماذا؟', 'From week 18: in Errors fell by **HALF**, why is HALF strong?'), [B('لأنها الخبر المهم', 'it is the important news'), B('لأنها آخر كلمة، وآخر كلمة قوية دائماً', 'it is the last word, and the last word is always strong'), B('لأنها قصيرة', 'it is short'), B('لأنها فعل', 'it is a verb')], B('نضغط على ما يحمل المعنى الجديد، لا على مكان الكلمة.', 'We make the new information strong, wherever it is.')),
    Q(B('من الأسبوع 17: The speaker ___ that costs fell, but gave no data.', 'From week 17: The speaker ___ that costs fell, but gave no data.'), ['claimed', 'proved', 'showed with a chart', 'measured'], B('قال شيئاً بلا دليل، والفعل claim يصف هذا.', 'He said it with no proof, and claim is the verb for that.')),
    Q(B('من الأسبوع 16: The tool is ___ the price.', 'From week 16: The tool is ___ the price.'), ['worth', 'worths', 'worth to', 'worthing'], B('نقول is worth ثم اسم مباشرة، بلا to وبلا s.', 'is worth and then a noun, with no to and no s.')),
    T(B('اكتب الماضي من grow:', 'Write the past of grow:'), ['grew'], B('فعل شاذ، وأشكاله: grow ثم grew ثم grown، بلا ed.', 'It is irregular: grow, grew, grown, with no ed.')),
    T(B('أكمل بكلمة واحدة: It fell ___ 10, from 50 to 40.', 'Complete with one word: It fell ___ 10, from 50 to 40.'), ['by'], B('العدد 10 هو مقدار التغيّر، فيأتي بعد by.', '10 is the size of the change, so it takes by.')),
    T(B('أكمل بكلمة واحدة: ___ on to the next point.', 'Complete with one word: ___ on to the next point.'), ['Moving', "Let's move"], B('عبارة انتقال: Moving on to، ثم النقطة التالية.', 'It is a transition: Moving on to, and the next point.')),
    T(B('اكتب بالأرقام: two point five million (بالخانات كلها)', 'Write it with all its digits: two point five million'), ['2500000', '2,500,000'], B('مليونان ونصف مليون: 2 ثم 500 ألف، سبع خانات.', 'Two million and half a million: seven digits.')),
    T(B('أكمل بكلمة واحدة: Orders ___ stable in June. (لم تتغيّر، ماضٍ)', 'Complete with one word: Orders ___ stable in June. (no change, in the past)'), ['remained', 'stayed', 'were'], B('الفعل remain يعني بقي كما هو، وماضيه remained.', 'remain means to stay the same. The past is remained.')),
    T(B('أكمل بكلمة واحدة: Let me check and get ___ to you.', 'Complete with one word: Let me check and get ___ to you.'), ['back'], B('العبارة get back to you: سأعود إليك بالجواب.', 'get back to you means to answer you later.')),
    T(B('أكمل بكلمة واحدة: ___ the rows by city, so that we see only Riyadh.', 'Complete with one word: ___ the rows by city, so that we see only Riyadh.'), ['Filter'], B('نعرض بعض الصفوف فقط، ونخفي الباقي بلا حذف.', 'We show only some rows, and hide the others without deleting them.')),
    O(B('رتّب بداية العرض:', 'Put the start of a talk in order:'), ["Hi, I'm Karim.", "Today I'm going to show you our new flow.", 'It saves you an hour a day.', 'I have three points.'], B('من أنت، ثم الموضوع، ثم الفائدة لهم، ثم الخطة.', 'Who you are, the topic, the benefit for them, and the plan.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Late orders', 'rose slightly,', 'from 10%', 'to 12%,', 'in June.'], B('الشيء، ثم الفعل مع الظرف، ثم from و to، ثم الوقت.', 'The thing, the verb with its adverb, from and to, and the time.')),
    O(B('رتّب وصف الرسم:', 'Put the description of a chart in order:'), ['This line chart shows visitors per month.', 'As you can see, they doubled in May.', 'This means that we need a bigger server.'], B('ماذا يعرض، ثم الشيء المهم، ثم ماذا يعني لنا.', 'What it shows, the important thing, and what it means for us.'))
  ]
};
