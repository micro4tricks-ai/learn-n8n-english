const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('وصف الرسم البياني', 'Describe a chart'),
  goal: B('تختار الرسم المناسب، وتصفه في ثلاث خطوات: ماذا يعرض، وما المهم فيه، وماذا يعني.', 'Choose the right chart, and describe it in three steps: what it shows, what is important, and what it means.'),
  learn: [
    L(B('أيّ رسم؟', 'Which chart?'),
      B("| الرسم | متى |\n|---|---|\n| bar chart | لتقارن بين أشياء: المبيعات في خمسة محلات |\n| line chart | لتغيّر مع الوقت: الزوار كل شهر |\n| pie chart | لأجزاء من كل: ثلاثة أنواع من الطلبات |\n| table | عندما يحتاجون إلى الرقم الدقيق |\n\nأجزاء الرسم:\n- **the x-axis**: الخط الأفقي، غالباً الوقت.\n- **the y-axis**: الخط العمودي، غالباً الكمية.\n- **the legend**: يشرح الألوان.\n\nchart و graph قريبان جداً في المعنى. و diagram شيء آخر: رسم يشرح كيف يعمل نظام.", "| Chart | When |\n|---|---|\n| bar chart | to compare things: sales in five shops |\n| line chart | for a change over time: visitors each month |\n| pie chart | for parts of a whole: three types of orders |\n| table | when people need the exact number |\n\nThe parts of a chart:\n- **the x-axis**: the line at the bottom, often time.\n- **the y-axis**: the line on the side, often how many.\n- **the legend**: it explains the colours.\n\nchart and graph are very close in meaning. A diagram is different: a picture of how a system works."),
      'This bar chart compares sales in five shops.',
      B('pie chart بعشر قطع لا يقرؤه أحد. ثلاث أو أربع، وإلا فاستعمل bar chart.', 'Nobody can read a pie chart with ten pieces. Use three or four, or choose a bar chart.')),
    L(B('ثلاث خطوات', 'Three steps'),
      B("أرقام للتدريب:\n\n```\nOrders by channel, May\nWebsite   ####################   200\nWhatsApp  ##########             100\nPhone     ###                     30\n```\n\n1. **ماذا يعرض**: This bar chart shows our orders by channel in May.\n2. **المهم**: As you can see, the website brings twice as many orders as WhatsApp.\n3. **ماذا يعني**: This means that a problem with the website costs us the most.\n\nالخطوة الثالثة هي التي ينتظرها الناس، وهي التي ننساها أكثر.", "Numbers for practice:\n\n```\nOrders by channel, May\nWebsite   ####################   200\nWhatsApp  ##########             100\nPhone     ###                     30\n```\n\n1. **What it shows**: This bar chart shows our orders by channel in May.\n2. **What is important**: As you can see, the website brings twice as many orders as WhatsApp.\n3. **What it means**: This means that a problem with the website costs us the most.\n\nPeople wait for step three, and it is the one that we forget most often."),
      'As you can see, the website brings twice as many orders as WhatsApp.',
      B('✗ This chart is showing. ✓ This chart shows: المضارع البسيط.', '✗ This chart is showing. ✓ This chart shows, in the present simple.')),
    L(B('قارن بالضِّعف والنصف', 'Compare with twice and half'),
      B("- 200 و 100: **twice as many** orders **as** WhatsApp.\n- 100 و 200: **half as many** orders **as** the website.\n- 90 و 30: **three times as many**.\n- The number **doubled**: صار ضعفين.\n- **more than half of** the orders / **a third of** the orders\n\nmany مع ما يُعد: twice as **many** orders. و much مع ما لا يُعد: twice as **much** time.\n\nوللمقارنة العامة: **compared to** last year، و **while**: The website grew, **while** phone orders fell.", "- 200 and 100: **twice as many** orders **as** WhatsApp.\n- 100 and 200: **half as many** orders **as** the website.\n- 90 and 30: **three times as many**.\n- The number **doubled**: it became two times bigger.\n- **more than half of** the orders / **a third of** the orders\n\nmany is for things that you can count: twice as **many** orders. much is for the others: twice as **much** time.\n\nTo compare in general: **compared to** last year, and **while**: The website grew, **while** phone orders fell."),
      'The website grew, while phone orders fell.',
      B('✗ twice more than. ✓ twice as many as. الشكل: as … as.', '✗ twice more than. ✓ twice as many as. The shape is as … as.')),
    L(B('رقم تقريبي', 'A number that is not exact'),
      B("في الكلام نقرّب، ثم نقول كيف:\n- **about / around / roughly / approximately** 200\n- 198 → **nearly** 200، أو almost 200 (أقل قليلاً)\n- 203 → **just over** 200 (أكثر قليلاً)\n- 197 → **just under** 200\n\napproximately رسمية، و about للكلام.\n\nوالتقريب الصادق لا يغيّر الصورة: 151 ليست nearly 200.", "When we speak, we use round numbers, and we say how:\n- **about / around / roughly / approximately** 200\n- 198 → **nearly** 200, or almost 200 (a bit less)\n- 203 → **just over** 200 (a bit more)\n- 197 → **just under** 200\n\napproximately is formal, and about is for speaking.\n\nAn honest round number does not change the picture: 151 is not nearly 200."),
      'We had just over 200 orders in May.',
      B('✗ about approximately 200. واحدة تكفي.', '✗ about approximately 200. One of them is enough.')),
    L(B('رسم صادق', 'An honest chart'),
      B("الرسم نفسه قد يخدع. اسأل قبل أن تعرضه أو تصدّقه:\n1. **أين يبدأ المحور؟** إن بدأ من 95 لا من 0، بدا الفرق بين 96 و 98 ضخماً.\n2. **كم المدة؟** شهران لا يصنعان trend.\n3. **ما المصدر؟** Source: our shop system, May 2026.\n4. **ماذا غاب؟** هل أُخفي شهر سيئ؟\n\nفي اجتماع، اسأل بأدب:\n- Where does the axis start?\n- What is the source of this data?\n- Does this include returns?", "A chart can trick people. Ask before you show one, or believe one:\n1. **Where does the axis start?** If it starts at 95 and not at 0, the difference between 96 and 98 looks huge.\n2. **How long is the time?** Two months do not make a trend.\n3. **What is the source?** Source: our shop system, May 2026.\n4. **What is missing?** Is there a bad month that nobody shows?\n\nIn a meeting, ask politely:\n- Where does the axis start?\n- What is the source of this data?\n- Does this include returns?"),
      'What is the source of this data, and where does the axis start?',
      B('ليس كل محور لا يبدأ من الصفر خداعاً. المهم أن تقول ذلك بصوتك.', 'An axis that does not start at zero is not always a trick. Say it out loud, and it is fine.'))
  ],
  practice: [
    P('أيّ رسم: المبيعات كل أسبوع في سنة / مقارنة أربعة فروع / نوعان من العملاء كأجزاء / أسعار دقيقة لعشرين منتجاً', 'Which chart: sales each week for a year / four branches compared / two types of clients as parts / exact prices of twenty products',
      'line chart / bar chart / pie chart / table', 'line chart / bar chart / pie chart / table'),
    P('Paid 120, Late 60, Cancelled 20. اكتب الخطوات الثلاث.', 'Paid 120, Late 60, Cancelled 20. Write the three steps.',
      'مثل: This bar chart shows our invoices in May. As you can see, there are twice as many paid invoices as late ones. This means that we should send reminders earlier.', 'Like: This bar chart shows our invoices in May. As you can see, there are twice as many paid invoices as late ones. This means that we should send reminders earlier.'),
    P('nearly أم just over أم about: 302 → ___ 300 / 298 → ___ 300 / 290 أو 310 → ___ 300', 'nearly, just over or about: 302 → ___ 300 / 298 → ___ 300 / 290 or 310 → ___ 300',
      'just over / nearly / about', 'just over / nearly / about'),
    P('many أم much: twice as ___ users / half as ___ time / three times as ___ errors', 'many or much: twice as ___ users / half as ___ time / three times as ___ errors',
      'many / much / many', 'many / much / many'),
    P('ارسم على ورقة bar chart لثلاثة أرقام من يومك، وصفه بصوتك في 30 ثانية.', 'Draw a bar chart on paper with three numbers from your day, and describe it out loud in 30 seconds.',
      'الخطوات الثلاث موجودة، ولم تقرأ كل الأرقام.', 'All three steps are there, and you did not read out every number.'),
    P('محور يبدأ من 90، والعمودان 92 و 96. كيف يبدو الفرق؟ وكم هو؟', 'The axis starts at 90, and the bars are 92 and 96. How does the difference look? How big is it?',
      'يبدو العمود الثاني ثلاثة أضعاف (6 مقابل 2 فوق خط البداية)، والفرق الحقيقي 4، أي نحو 4%.', 'The second bar looks three times as tall (6 against 2 above the start). The real difference is 4, or about 4%.')
  ],
  code: [
    { u: B('وصف رسم في ثلاث جمل', 'Describe a chart in three sentences'), p: '1. This ___ chart shows ___ in ___ .\n2. As you can see, ___ is twice as ___ as ___ .\n3. This means that ___ .\nSource: ___' }
  ],
  words: [
    W('chart', 'رسم بياني', 'a picture that shows numbers', 'This chart shows sales by month.'),
    W('axis', 'محور', 'one of the two lines of a chart', 'The axis starts at zero.'),
    W('legend', 'مفتاح الرسم', 'the part that explains the colours', 'Look at the legend: blue is 2026.'),
    W('double', 'يتضاعف، ضعف', 'to become two times bigger', 'Orders doubled in one year.'),
    W('half', 'نصف', 'one of two equal parts', 'Half of our clients pay by card.'),
    W('approximately', 'تقريباً', 'not exactly, but close', 'It takes approximately ten minutes.'),
    W('compared to', 'مقارنةً بـ', 'when we look at two things together', 'Errors are low compared to last year.'),
    W('dashboard', 'لوحة معلومات', 'one page with the most important charts', 'The dashboard shows errors live.')
  ],
  drills: [
    SAY('This chart shows our orders by channel.'),
    FIX('This chart is showing that sales is twice more than last year.', ['This chart shows that sales are twice as high as last year.', 'This chart shows that sales are twice as high as they were last year.', 'This chart shows that sales are twice as much as last year.', 'This chart shows that sales are twice as high as last year’s.'], [B('ثلاثة أخطاء: زمن show، و sales جمع، وشكل المقارنة as … as. استعمل high.', 'Three mistakes: the tense of show, sales is plural, and the shape as … as. Use high.')]),
    FIX('The website brings twice more orders than WhatsApp.', ['The website brings twice as many orders as WhatsApp.', 'The website brings twice as many orders as WhatsApp does.'], [B('مع twice نستعمل as many … as.', 'With twice we use as many … as.')]),
    WRITE('الرقم 203. قل: كان عندنا أكثر من 200 طلب بقليل. ابدأ بـ We had.', 'The number is 203. Say it as a round number: a bit more than 200 orders. Start with We had, and use over.', ['We had just over 200 orders.', 'We had just over two hundred orders.', 'We had a little over 200 orders.', 'We had slightly over 200 orders.'],
      [B('العبارة just over تعني أكثر بقليل.', 'just over means a bit more.')]),
    FREE('أرقام للتدريب: Website 200, WhatsApp 100, Phone 30. صف الرسم في ثلاث جمل: يعرض، والمهم، والمعنى.', 'Numbers for practice: Website 200, WhatsApp 100, Phone 30. Describe the chart in three sentences: what it shows, what is important, what it means.',
      'This bar chart shows our orders by channel. As you can see, the website brings twice as many orders as WhatsApp. This means that the website is our most important channel.',
      [RU('\\bshows?\\b', 'الخطوة 1: ماذا يعرض', 'step 1: what it shows'), RU('\\b(twice|half|double|most|more|fewer|less|least|highest|lowest)\\b', 'الخطوة 2: مقارنة', 'step 2: a comparison'), RU('\\b(means?|so|therefore|should)\\b', 'الخطوة 3: ماذا يعني', 'step 3: what it means'), SENT(3), RU('\\bis showing\\b', 'shows لا is showing', 'shows, and not is showing', { not: 1 })],
      ['This chart shows 200, 100 and 30.', 'This chart is showing orders. The website is twice as big. So it is good.'],
      [B('ابدأ الجملة الثالثة بـ This means that.', 'Start the third sentence with This means that.')])
  ],
  read: [
    R('Atlassian — Choosing the right chart', 'https://www.atlassian.com/data/charts/how-to-choose-data-visualization', 'اقرأ أول قسمين: التغيّر مع الوقت، وأجزاء من كل.', 'Read the first two parts: change over time, and parts of a whole.'),
    R('Our World in Data', 'https://ourworldindata.org/', 'افتح رسماً، وابحث عن المحورين والمصدر قبل أن تقرأ أيّ شيء آخر.', 'Open a chart, and find both axes and the source before you read anything else.'),
    R('Cambridge Grammar — Half', 'https://dictionary.cambridge.org/grammar/british-grammar/half', 'متى نقول half of the، ومتى half an hour.', 'When we say half of the, and when half an hour.')
  ],
  challenge: B('ابحث عن رسم في خبر لا يبدأ محوره من الصفر. أعد رسمه على ورقة من الصفر، واكتب جملتين: كيف تغيّر شكله؟', 'Find a chart in the news with an axis that does not start at zero. Draw it again on paper from zero, and write two sentences: how did the picture change?'),
  quiz: [
    Q(B('لتعرض الزوار كل شهر لمدة سنة:', 'To show visitors each month for a year:'), ['a line chart', 'a pie chart with twelve pieces', 'a diagram', 'a photo'], B('التغيّر مع الوقت يظهر أوضح في خط واحد متصل.', 'A change over time is clearest in one line.')),
    Q(B('This chart ___ our orders in May.', 'This chart ___ our orders in May.'), ['shows', 'is showing', 'show', 'showing'], B('ما في الرسم ثابت، فنستعمل المضارع البسيط مع s.', 'What is in a chart does not change, so we use the present simple.')),
    Q(B('Website 300, Phone 100. The website brings ___ orders.', 'Website 300, Phone 100. The website brings ___ orders.'), ['three times as many', 'three more times than', 'three as many', 'third as many'], B('ثلاث مئة هي ثلاثة أضعاف المئة، والشكل as many.', '300 is three times 100, and the shape is as many.')),
    Q(B('الرقم 497. تقول في العرض:', 'The number is 497. In the talk you say:'), ['nearly 500', 'just over 500', 'exactly 500', 'nearly 600'], B('أقل من 500 بقليل، فالكلمة nearly تناسبه تماماً.', 'It is a bit less than 500, so nearly is the right word.')),
    Q(B('أيّ خطوة ينساها الناس، وهي الأهم؟', 'Which step do people forget, although it matters most?'), [B('ماذا يعني هذا', 'what it means'), B('قراءة كل رقم في الرسم بالترتيب', 'reading out every number in order'), B('لون الأعمدة', 'the colour of the bars'), B('اسم البرنامج', 'the name of the program')], B('الناس يرون الرسم بأعينهم، ويحتاجون منك إلى المعنى.', 'People can see the chart. They need the meaning from you.')),
    Q(B('محور يبدأ من 95. ماذا قد يحدث؟', 'An axis starts at 95. What can happen?'), [B('فرق صغير يبدو كبيراً', 'a small difference looks big'), B('الأرقام نفسها تصبح خاطئة في الجدول', 'the numbers become wrong in the table'), B('يختفي الرسم', 'the chart disappears'), B('لا شيء أبداً', 'nothing at all')], B('نرى جزءاً صغيراً فقط من العمود، فيكبر الفرق في العين.', 'We see only a small part of each bar, so the difference looks bigger.')),
    T(B('أكمل بكلمة واحدة: 100 became 200. The number ___ . (الماضي)', 'Complete with one word: 100 became 200. The number ___ . (one verb in the past)'), ['doubled'], B('صار ضعف ما كان، والفعل double ماضيه doubled.', 'It became two times bigger: double, and doubled in the past.')),
    T(B('أكمل بكلمة واحدة: Errors are low compared ___ last year.', 'Complete with one word: Errors are low compared ___ last year.'), ['to', 'with'], B('نقول compared to أو compared with، وكلاهما صحيح.', 'We say compared to or compared with. Both are right.')),
    O(B('رتّب وصف الرسم:', 'Put the description in order:'), ['This bar chart shows orders by channel.', 'As you can see, the website is first.', 'This means that it must never stop.'], B('ماذا يعرض، ثم المهم فيه، ثم ماذا يعني لنا.', 'What it shows, what is important, and what it means for us.'))
  ]
};
