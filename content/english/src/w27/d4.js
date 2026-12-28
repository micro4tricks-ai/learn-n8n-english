const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('الأرقام والرسوم في المقالات', 'Numbers and charts in articles'),
  goal: B('تقرأ جدولاً أو رسماً بلا أن تُخدع، وتصفه بجمل دقيقة: من كم إلى كم، وفي أيّ مدة.', 'Read a table or a chart without being misled, and describe it exactly: from what, to what, and over what time.'),
  learn: [
    L(B('قبل الأرقام', 'Before the numbers'),
      B("خمسة أسئلة لأيّ جدول:\n1. **What is the unit?** ثوانٍ؟ نسبة؟ دولار؟\n2. **Is higher better, or lower?** في زمن الرد، الأقل أفضل.\n3. **How many were tested?** عشرة أم عشرة آلاف؟\n4. **Compared with what?** هذا هو **baseline**: نقطة المقارنة.\n5. **Over what period?** يوم أم سنة؟\n\nوفي الجداول البحثية ترى أسهماً: `Accuracy ↑` الأعلى أفضل، و `Time ↓` الأقل أفضل. والرقم **بالخط العريض** هو أفضل نتيجة في العمود غالباً.\n\nإن لم تجد جواب سؤال منها، فاكتبه كملاحظة على المقال.", "Ask five questions about any table:\n1. **What is the unit?** Seconds? Percent? Dollars?\n2. **Is higher better, or lower?** For a reply time, lower is better.\n3. **How many were tested?** Ten, or ten thousand?\n4. **Compared with what?** This is the **baseline**: the point that you compare with.\n5. **Over what period?** A day, or a year?\n\nIn research tables, you see arrows: `Accuracy ↑` means that higher is better, and `Time ↓` means that lower is better. The number in **bold** is often the best one in the column.\n\nIf you cannot find one of these answers, write it down as a point against the article."),
      'Is higher better here, or lower?',
      B('40% أفضل من ماذا؟ رقم بلا baseline لا يقول شيئاً.', '40% better than what? A number with no baseline tells you nothing.')),
    L(B('صف الاتجاه', 'Describe the trend'),
      B("شكل الخط له كلمات:\n- **rise** / **increase** = يرتفع\n- **fall** / **drop** = ينخفض\n- **a sharp increase** = ارتفاع حاد\n- **a gradual rise** = ارتفاع تدريجي\n- **level off** = يستقر بعد حركة\n- **plateau** = مستوى ثابت\n- **fluctuate** = يصعد وينزل\n- **peak at** = يبلغ أعلى نقطة عند\n- **an outlier** = نقطة بعيدة عن الباقي\n\nالجملة الكاملة:\nOrders **rose sharply from** 40 **to** 120 a day **between** May **and** June, and then **leveled off**.\n\nالصفة مع الاسم: a **sharp** rise. والحال مع الفعل: rose **sharply**.", "The shape of the line has its own words:\n- **rise** / **increase** = go up\n- **fall** / **drop** = go down\n- **a sharp increase** = big and fast\n- **a gradual rise** = slow, step by step\n- **level off** = stop moving and stay the same\n- **plateau** = a flat part\n- **fluctuate** = go up and down\n- **peak at** = have the highest point at\n- **an outlier** = one point far from the others\n\nA full sentence:\nOrders **rose sharply from** 40 **to** 120 a day **between** May **and** June, and then **leveled off**.\n\nWith a noun: a **sharp** rise. With a verb: rose **sharply**."),
      'Orders rose sharply in May, and then leveled off.',
      B('✗ Orders raised. ✓ Orders rose. الفعل rise بلا مفعول: rise، rose، risen.', '✗ Orders raised. ✓ Orders rose. The verb rise stands alone: rise, rose, risen.')),
    L(B('نسبة أم نقطة مئوية؟', 'Percent or percentage points?'),
      B("ارتفع النجاح من 20% إلى 30%:\n- هذا **10 percentage points** (الفرق: 30 − 20)\n- وهو أيضاً **50% more** من قبل (10 من 20)\n\nالاثنان صحيحان، ولكن 50% تبدو أكبر! لذلك اكتب الرقمين الأصليين دائماً:\n**It went from 20% to 30%.** لا أحد يخطئ في فهمها.\n\nوحيلة أخرى: الأرقام الصغيرة.\n- Errors **doubled**! → من 1 إلى 2.\n\nو **three times faster**: بعض الناس يفهمها بطرق مختلفة. قل: from 9 seconds to 3.", "Success went up from 20% to 30%:\n- that is **10 percentage points** (30 − 20)\n- it is also **50% more** than before (10 out of 20)\n\nBoth are true, but 50% looks bigger! So always write the two real numbers:\n**It went from 20% to 30%.** Nobody can get that wrong.\n\nAnother trick is small numbers.\n- Errors **doubled**! → from 1 to 2.\n\nAnd **three times faster** does not mean the same to everyone. Say: from 9 seconds to 3."),
      'It went from twenty percent to thirty percent.',
      B('قل ten percentage points، لا ten percent، عندما تطرح نسبة من نسبة.', 'Say ten percentage points, and not ten percent, when you take one percent number from another.')),
    L(B('رسوم تخدع', 'Charts that mislead'),
      B("- **The axis doesn't start at zero.** الفرق بين 95 و 97 يبدو هائلاً. انظر إلى أرقام **y-axis** (المحور العمودي).\n- **They only show the best month.** اطلب السنة كلها.\n- **There is no unit or label.**\n- **Two axes** في رسم واحد: تجعل خطين يبدوان مرتبطين.\n- **The average hides a lot.** متوسط الرد 2 ثانية، ولكن واحداً من كل عشرين ينتظر دقيقة.\n\nوتقول بلا اتهام:\n- **Note that** the axis starts at 90, so the difference **looks bigger than it is**.\n- **Do we have** the full year?\n- **What does the slowest 5% look like?**", "- **The axis doesn't start at zero.** Then the difference between 95 and 97 looks huge. Look at the numbers on the **y-axis** (the line that goes up).\n- **They only show the best month.** Ask for the full year.\n- **There is no unit or label.**\n- **Two axes** in one chart: two lines look linked, and they may not be.\n- **The average hides a lot.** The average reply takes 2 seconds, but one in twenty people waits a minute.\n\nYou can say it with no blame:\n- **Note that** the axis starts at 90, so the difference **looks bigger than it is**.\n- **Do we have** the full year?\n- **What does the slowest 5% look like?**"),
      'The axis starts at ninety, so the difference looks bigger than it is.',
      B('افحص رسومك أنت أولاً. كثير من الرسوم المضللة صُنعت بلا قصد.', 'Check your own charts first. Many misleading charts are made by accident.')),
    L(B('ثلاث جمل لكل رسم', 'Three sentences for each chart'),
      B("لا تصف كل نقطة. قل:\n1. **ما هو**: The chart shows the number of orders a day, from January to June.\n2. **أهم شيء**: Orders stayed around 40 until April, and then rose sharply to 120.\n3. **المعنى والحد**: This was after the chat alerts. It was also a holiday month, so we need more data.\n\nكلمات نافعة:\n- **As you can see**, …\n- **around** / **about** / **just over** / **nearly**\n- **This is probably because** …\n- **compared with** last year\n\nإن احتجت عشر جمل، فالرسم ليس واضحاً.", "Do not describe every point. Say:\n1. **what it is**: The chart shows the number of orders a day, from January to June.\n2. **the main thing**: Orders stayed around 40 until April, and then rose sharply to 120.\n3. **the meaning and the limit**: This was after the chat alerts. It was also a holiday month, so we need more data.\n\nUseful words:\n- **As you can see**, …\n- **around** / **about** / **just over** / **nearly**\n- **This is probably because** …\n- **compared with** last year\n\nIf you need ten sentences, the chart is not clear."),
      'The chart shows the number of orders a day.',
      B('✗ The chart shows about orders. ✓ The chart shows orders. لا about بعد show.', '✗ The chart shows about orders. ✓ The chart shows orders. There is no about after show.'))
  ],
  practice: [
    P('الأعلى أفضل أم الأقل؟ accuracy / reply time / cost per order / errors a day', 'Is higher better, or lower? accuracy / reply time / cost per order / errors a day',
      'الأعلى / الأقل / الأقل / الأقل', 'higher / lower / lower / lower'),
    P('من 40% إلى 60%: كم نقطة مئوية؟ وكم في المئة أكثر من قبل؟', 'From 40% to 60%: how many percentage points? How many percent more than before?',
      '20 نقطة مئوية، و 50% أكثر (20 من 40).', '20 percentage points, and 50% more (20 out of 40).'),
    P('صف بجملة: Jan 100, Feb 98, Mar 101, Apr 60, May 61', 'Describe it in one or two sentences: Jan 100, Feb 98, Mar 101, Apr 60, May 61',
      'مثل: It stayed around 100 until March, and then dropped sharply to 60 in April.', 'For example: It stayed around 100 until March, and then dropped sharply to 60 in April.'),
    P('صحّح: Orders raised in May. / a sharply increase / The chart shows about the errors.', 'Correct: Orders raised in May. / a sharply increase / The chart shows about the errors.',
      'rose / a sharp increase / shows the errors', 'rose / a sharp increase / shows the errors'),
    P('إعلان يقول: Errors cut by 50%! والأصل: من خطأين إلى خطأ واحد. اكتبها بصدق.', 'An ad says: Errors cut by 50%! The real numbers: from two errors to one. Write it honestly.',
      'مثل: We had one error this month, down from two.', 'For example: We had one error this month, down from two.'),
    P('ابحث عن رسم في مقال تقني، واسأله الأسئلة الخمسة، ثم صفه في ثلاث جمل بصوتك.', 'Find a chart in a technical article. Ask it the five questions, and then describe it aloud in three sentences.',
      'ما هو، وأهم شيء فيه، والمعنى مع الحد.', 'What it is, the main thing, and the meaning with a limit.')
  ],
  code: [
    { u: B('وصف رسم', 'Describe a chart'), p: 'The chart shows ___ , from ___ to ___ .\n___ stayed around ___ until ___ , and then ___ from ___ to ___ .\nThis is probably because ___ , but ___ .' },
    { u: B('أسئلة قبل أن تصدّق رقماً', 'Questions before you trust a number'), p: 'Unit: ___\nHigher or lower is better: ___\nHow many were tested: ___\nCompared with: ___\nPeriod: ___\nDoes the axis start at zero: ___' }
  ],
  words: [
    W('sharp', 'حاد', 'big and fast', 'There was a sharp rise in May.'),
    W('gradual', 'تدريجي', 'slow, step by step', 'The change was gradual.'),
    W('level off', 'يستقر', 'to stop going up or down', 'Sales leveled off in June.'),
    W('baseline', 'نقطة المقارنة', 'the point that you compare with', 'What is the baseline here?'),
    W('percentage point', 'نقطة مئوية', 'the difference between two percent numbers', 'It rose by ten percentage points.'),
    W('stay around', 'يبقى قريباً من', 'to be near a number for some time', 'Orders stayed around 40.'),
    W('mislead', 'يضلل', 'to make people believe a wrong thing', 'This chart can mislead you.'),
    W('nearly', 'تقريباً (أقل بقليل)', 'a little less than', 'Nearly half of them came back.')
  ],
  drills: [
    SAY('Orders rose sharply in May, and then leveled off.'),
    FIX('Orders raised from 40 to 120 in May.', ['Orders rose from 40 to 120 in May.'], [B('الفعل بلا مفعول: rise.', 'The verb that stands alone is rise.')]),
    FIX('There was a sharply increase in errors.', ['There was a sharp increase in errors.'], [B('قبل الاسم نحتاج صفة.', 'Before a noun, we need an adjective.')]),
    FIX('The chart shows about the number of orders.', ['The chart shows the number of orders.'], [B('احذف كلمة بعد shows.', 'Take out one word after shows.')]),
    FREE('صف هذه الأرقام في ثلاث جمل على الأقل: زمن الرد كان 9 ثوانٍ من يناير إلى مارس، ثم صار 3 ثوانٍ في أبريل بعد تغيير الخادم.', 'Describe these numbers in at least three sentences: the reply time was 9 seconds from January to March, and 3 seconds in April, after a new server.',
      'The chart shows the reply time from January to April. It stayed at 9 seconds until March. Then it dropped sharply from 9 to 3 seconds in April. This is probably because of the new server.',
      [RU('\\bchart shows\\b|\\breply time\\b', 'ما هو الرسم', 'what the chart is'), RU('\\b(dropped|fell|went down|decreased)\\b', 'الانخفاض', 'the fall'), RU('\\bfrom (9|nine)\\b[^.]*\\bto (3|three)\\b', 'from 9 to 3', 'from 9 to 3'), RU('\\b(probably|may|after|because)\\b', 'السبب بحذر', 'a careful reason'), RU('\\bshows about\\b|\\braised\\b', 'لا shows about ولا raised', 'no shows about or raised', { not: 1 }), SENT(3)],
      ['The reply time is good now. It was 9. It is 3 in April.', 'The chart shows about the time. It dropped from 9 to 3. It is because of the server.'],
      [B('ابدأ بـ The chart shows …', 'Start with The chart shows …')])
  ],
  read: [
    R('UNC Writing Center — Figures and charts', 'https://writingcenter.unc.edu/tips-and-tools/figures-and-charts/', 'متى تختار جدولاً ومتى رسماً، وأمثلة على رسوم مضللة.', 'When to choose a table or a chart, and examples of what can mislead.')
  ],
  challenge: B('خذ أرقاماً من عملك أو من بيانات عامة، وارسمها مرتين: مرة بصدق، ومرة بمحور لا يبدأ من الصفر. أظهرهما لصديق، واسأله عن الفرق. ثم احذف الثاني.', 'Take some numbers from your work, or from public data. Draw them twice: one honest chart, and one with an axis that does not start at zero. Ask a friend what they see. Then delete the second one.'),
  quiz: [
    Q(B('ارتفعت النسبة من 10% إلى 15%. أيّ جملة صحيحة؟', 'It went from 10% to 15%. Which sentence is right?'), ['It rose by 5 percentage points.', 'It rose by 5 percent, so it is 15 times more.', 'It rose by 15 percentage points.', 'It rose to 5%.'], B('الفرق بين نسبتين يُقاس بالنقاط المئوية: 15 − 10.', 'The difference between two percent numbers is in points: 15 − 10.')),
    Q(B('ما هو baseline؟', 'What is a baseline?'), [B('النقطة التي نقارن بها', 'the point that we compare with'), B('أعلى رقم في الجدول', 'the highest number in the table'), B('الخط السفلي في الصفحة', 'the line at the end of the page'), B('عنوان الرسم', 'the title of the chart')], B('بلا baseline لا نعرف معنى الرقم: أفضل من ماذا؟', 'With no baseline, we cannot know: better than what?')),
    Q(B('Sales ___ sharply last month.', 'Sales ___ sharply last month.'), ['fell', 'felt', 'fallen', 'were fell'], B('الماضي من fall هو fell، أما felt فمن feel.', 'The past of fall is fell. felt is the past of feel.')),
    Q(B('المحور يبدأ من 90. ماذا يحدث؟', 'The axis starts at 90. What happens?'), [B('يبدو الفرق أكبر مما هو', 'the difference looks bigger than it is'), B('يبدو الفرق أصغر مما هو', 'the difference looks smaller than it is'), B('لا تأثير لذلك أبداً', 'it changes nothing at all'), B('تتغير الأرقام نفسها', 'the numbers themselves change')], B('الأرقام صحيحة، ولكن العين ترى فرقاً ضخماً.', 'The numbers are right, but the eye sees something huge.')),
    Q(B('الخط يصعد وينزل كل أسبوع. نقول:', 'The line goes up and down every week. We say that it:'), ['fluctuates', 'levels off', 'peaks', 'rises'], B('fluctuate للحركة صعوداً ونزولاً بلا اتجاه واحد.', 'We use fluctuate when it moves both ways, with no one direction.')),
    Q(B('Time ↓ في رأس عمود. ما معنى السهم؟', 'Time ↓ at the top of a column. What does the arrow say?'), [B('الأقل أفضل', 'lower is better'), B('الوقت ينخفض كل يوم', 'the time falls every day'), B('اقرأ العمود من تحت', 'read the column from the end'), B('الأعلى أفضل', 'higher is better')], B('السهم يقول لك في أيّ اتجاه تكون النتيجة أفضل.', 'The arrow tells you which way is better.')),
    T(B('أكمل بكلمة واحدة: It rose, and then it leveled ___ .', 'Complete with one word: It rose, and then it leveled ___ .'), ['off', 'out'], B('level off تعني توقف عن الحركة وبقي ثابتاً.', 'level off means that it stopped moving and stayed there.')),
    T(B('أكمل بكلمة واحدة: Errors ___ from 9 to 3. (drop، في الماضي)', 'Complete with one word: Errors ___ from 9 to 3. (drop, in the past)'), ['dropped'], B('نضاعف حرف p قبل ed، فنكتب drop ثم dropped.', 'We write p twice before ed: drop, dropped.')),
    O(B('رتّب وصف الرسم:', 'Put the description of the chart in order:'), ['The chart shows orders a day, from January to June.', 'They stayed around 40 until April.', 'Then they rose sharply to 120.', 'This is probably because of the new alerts.'], B('ما هو، ثم البداية، ثم التغيير، ثم المعنى.', 'What it is, the start, the change, and then the meaning.'))
  ]
};
