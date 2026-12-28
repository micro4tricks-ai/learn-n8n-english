const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU } = require('../lib');
module.exports = {
  title: B('يصعد وينزل: وصف التغيّر', 'Up and down: describe a change'),
  goal: B('تصف رقماً يتغير: زاد، ونقص، وبلغ القمة، واستقر، وتختار حرف الجر الصحيح مع كل رقم.', 'Describe a number that changes: it went up, went down, reached its top or stayed the same, with the right preposition for each number.'),
  learn: [
    L(B('أفعال التغيّر', 'Verbs for change'),
      B("| الاتجاه | الأفعال | الماضي |\n|---|---|---|\n| ↑ | increase, rise, grow, go up | increased, rose, grew, went up |\n| ↓ | decrease, fall, drop, go down | decreased, fell, dropped, went down |\n| ↑↓ | fluctuate, go up and down | fluctuated |\n| → | stay the same, remain stable | stayed, remained |\n| ⤒ | peak | peaked |\n\nفي العرض نحكي ما حدث، فنستعمل **الماضي** مع زمن منتهٍ:\nErrors **fell** in June. Sales **rose** last month.", "| Direction | Verbs | Past |\n|---|---|---|\n| ↑ | increase, rise, grow, go up | increased, rose, grew, went up |\n| ↓ | decrease, fall, drop, go down | decreased, fell, dropped, went down |\n| ↑↓ | fluctuate, go up and down | fluctuated |\n| → | stay the same, remain stable | stayed, remained |\n| ⤒ | peak | peaked |\n\nIn a talk we say what happened, so with a finished time we use the **past**:\nErrors **fell** in June. Sales **rose** last month."),
      'Errors fell in June, and sales rose.',
      B('✗ falled, growed, rised. أفعال شاذة: fell, grew, rose.', '✗ falled, growed, rised. They are irregular: fell, grew, rose.')),
    L(B('from, to, by', 'from, to, by'),
      B("مثال: 100 أصبحت 120.\n\n- **from … to …** البداية والنهاية: Orders rose **from** 100 **to** 120.\n- **by** مقدار التغيّر: Orders rose **by** 20.\n- **at** نقطة: Orders peaked **at** 150 in May.\n- **of** بعد الاسم: an increase **of** 20 / a peak **of** 150.\n\nانتبه إلى الفرق الكبير:\n- Prices fell **to** $5. (صار السعر 5)\n- Prices fell **by** $5. (نقص 5)", "An example: 100 became 120.\n\n- **from … to …** the start and the end: Orders rose **from** 100 **to** 120.\n- **by** the size of the change: Orders rose **by** 20.\n- **at** a point: Orders peaked **at** 150 in May.\n- **of** after a noun: an increase **of** 20 / a peak **of** 150.\n\nBe careful, because the difference is big:\n- Prices fell **to** $5. (now the price is 5)\n- Prices fell **by** $5. (it is 5 less)"),
      'Orders rose from 100 to 120, so they went up by 20.',
      B('خطأ واحد بين to و by قد يغيّر قراراً. قل الرقمين معاً عندما يهم الأمر.', 'One mistake with to and by can change a decision. When it matters, say both numbers.')),
    L(B('فعل أو اسم', 'A verb or a noun'),
      B("الفكرة نفسها بطريقتين:\n\n| فعل | اسم |\n|---|---|\n| Sales increased by 10%. | There was a 10% increase in sales. |\n| Errors fell by 30. | There was a fall of 30 in errors. |\n| Traffic grew. | We saw growth in traffic. |\n\n- **in** بعد الاسم للشيء الذي تغيّر: an increase **in** sales.\n- مع الاسم نقول There was أو We saw.\n\nفي الكلام استعمل الفعل، فهو أقصر. الاسم أكثر في التقارير المكتوبة.", "The same idea in two ways:\n\n| Verb | Noun |\n|---|---|\n| Sales increased by 10%. | There was a 10% increase in sales. |\n| Errors fell by 30. | There was a fall of 30 in errors. |\n| Traffic grew. | We saw growth in traffic. |\n\n- **in** after the noun, for the thing that changed: an increase **in** sales.\n- With the noun we say There was or We saw.\n\nWhen you speak, use the verb, because it is shorter. The noun is more common in written reports."),
      'There was a big increase in sales in March.',
      B('✗ an increase of sales. ✓ an increase in sales.', '✗ an increase of sales. ✓ an increase in sales.')),
    L(B('rise أم raise؟', 'rise or raise?'),
      B("- **rise** (rose, risen): الشيء يصعد وحده، بلا مفعول. Costs **rose**.\n- **raise** (raised, raised): شخص يرفع شيئاً. The company **raised** its prices.\n\nالسؤال الذي يحل المشكلة: من فعلها؟ إن كان في الجملة من رفع، فالفعل raise.\n\nو increase يصلح للاثنين: Costs increased. / They increased the price.\n\nوتعرف raise من الاجتماعات أيضاً: raise your hand، و raise a problem.", "- **rise** (rose, risen): something goes up by itself, with no object. Costs **rose**.\n- **raise** (raised, raised): somebody makes a thing go up. The company **raised** its prices.\n\nOne question helps: who did it? If the sentence says who, the verb is raise.\n\nincrease works for both: Costs increased. / They increased the price.\n\nYou also know raise from meetings: raise your hand, raise a problem."),
      'The company raised its prices because costs rose.',
      B('✗ They rose the price. ✓ They raised the price.', '✗ They rose the price. ✓ They raised the price.')),
    L(B('احكِ القصة، لا كل الأرقام', 'Tell the story, not every number'),
      B("هذه أرقام تدريب، لا أرقام حقيقية:\n\n```\nErrors per month\nJan  ########            40\nFeb  ##########          50\nMar  ############        60\nApr  ####                20\nMay  ####                20\n```\n\nلا تقرأ خمسة أرقام. قل ثلاث جمل:\n1. **الاتجاه**: Errors rose from 40 in January to 60 in March.\n2. **التغيّر والسبب**: In April they fell to 20, after we added the new check.\n3. **الآن**: Since then, they have remained stable.\n\nكلمة after تقول إن الشيئين حدثا بالترتيب. ولا تقل because إلا إن كنت متأكداً من السبب.", "These numbers are for practice, and not real:\n\n```\nErrors per month\nJan  ########            40\nFeb  ##########          50\nMar  ############        60\nApr  ####                20\nMay  ####                20\n```\n\nDo not read out five numbers. Say three sentences:\n1. **The direction**: Errors rose from 40 in January to 60 in March.\n2. **The change and the reason**: In April they fell to 20, after we added the new check.\n3. **Now**: Since then, they have remained stable.\n\nThe word after says only that one thing came later. Say because only when you are sure of the reason."),
      'Errors fell to 20 in April, after we added the new check.',
      B('شيئان حدثا معاً لا يعني أن أحدهما سبب الآخر.', 'Two things happened together. That does not mean that one caused the other.'))
  ],
  practice: [
    P('اكتب الماضي: rise / fall / grow / drop / go up / peak', 'Write the past: rise / fall / grow / drop / go up / peak',
      'rose / fell / grew / dropped / went up / peaked', 'rose / fell / grew / dropped / went up / peaked'),
    P('كان 50 فصار 80. اكتب جملتين: واحدة بـ from … to، وواحدة بـ by.', 'It was 50, and now it is 80. Write two sentences: one with from … to, and one with by.',
      'It rose from 50 to 80. / It rose by 30.', 'It rose from 50 to 80. / It rose by 30.'),
    P('from أم to أم by أم at أم in: a fall ___ sales / It peaked ___ 90. / It fell ___ 40, so now it is 60. / It grew ___ 10 to 12.', 'from, to, by, at or in: a fall ___ sales / It peaked ___ 90. / It fell ___ 40, so now it is 60. / It grew ___ 10 to 12.',
      'in / at / by / from', 'in / at / by / from'),
    P('حوّل إلى اسم: Traffic increased by 15%. / Errors fell.', 'Say it with a noun: Traffic increased by 15%. / Errors fell.',
      'There was a 15% increase in traffic. / There was a fall in errors.', 'There was a 15% increase in traffic. / There was a fall in errors.'),
    P('rise أم raise: They ___ the limit last week. / Costs ___ last year. / Prices always ___ in summer.', 'rise or raise: They ___ the limit last week. / Costs ___ last year. / Prices always ___ in summer.',
      'raised / rose / rise', 'raised / rose / rise'),
    P('خذ خمسة أرقام حقيقية من عملك أو يومك (ساعات النوم مثلاً)، واكتب قصتها في ثلاث جمل.', 'Take five real numbers from your work or your day (hours of sleep, for example), and write their story in three sentences.',
      'جملة للاتجاه، وجملة للتغيّر، وجملة عن الآن. وليس فيها كل الأرقام.', 'One sentence for the direction, one for the change, one for now. Not every number is there.')
  ],
  code: [
    { u: B('قصة رقم في ثلاث جمل', 'The story of a number in three sentences'), p: '1. ___ rose / fell from ___ in ___ to ___ in ___ .\n2. In ___ it peaked at / dropped to ___ , after we ___ .\n3. Since then, it has remained stable / kept growing.' }
  ],
  words: [
    W('trend', 'اتجاه', 'the general direction of a change', 'The trend is clear: errors are falling.'),
    W('decrease', 'ينقص، نقصان', 'to become less', 'Waiting time decreased in May.'),
    W('drop', 'ينخفض، انخفاض', 'to fall, often quickly', 'Sales dropped after the holiday.'),
    W('peak', 'يبلغ القمة، قمة', 'the highest point', 'Traffic peaked at noon.'),
    W('fluctuate', 'يتذبذب', 'to go up and down many times', 'The price fluctuates every day.'),
    W('remain stable', 'يبقى مستقراً', 'to stay the same', 'Costs remained stable this year.'),
    W('growth', 'نمو', 'when something becomes bigger', 'We saw strong growth in March.'),
    W('decline', 'يتراجع، تراجع', 'to go down slowly over time', 'Phone orders declined last year.')
  ],
  drills: [
    SAY('Orders rose from 100 to 120.'),
    HEAR('اضغط **استمع**. ثلاث معلومات: من كم بدأت الأخطاء، وإلى كم وصلت، وفي أيّ شهر.', 'Press **Listen**. Write three facts: where the errors started, where they ended, and in which month.',
      'In January we had 60 errors. We added a new check, and in April errors fell to 20. Since then, they have remained stable.',
      '60 → 20, April',
      [RU('\\b(60|sixty)\\b', 'الرقم في البداية', 'the number at the start'), RU('\\b(20|twenty)\\b', 'الرقم بعد التغيّر', 'the number after the change'), RU('\\bapr(il)?\\b', 'شهر الانخفاض', 'the month of the fall')],
      ['16 → 20, April', '60 → 20, January'],
      [B('sixty و sixteen متشابهتان: أين الضغط؟ واكتب الأرقام بسهم بينها.', 'sixty or sixteen: where is the strong part? Use an arrow between the numbers.')]),
    FIX('The company rose its prices in May.', ['The company raised its prices in May.', 'The company increased its prices in May.'], [B('شركة رفعت شيئاً، فالفعل يحتاج إلى مفعول.', 'A company did this to something, so the verb needs an object.')]),
    FIX('There was an increase of sales in March.', ['There was an increase in sales in March.', 'There was an increase in sales.'], [B('أيّ حرف جر يأتي مع الشيء الذي تغيّر؟', 'Which preposition goes with the thing that changed?')]),
    WRITE('كانت الأخطاء 50 وصارت 30. اكتب جملة واحدة بـ fell و from و to. ابدأ بـ Errors.', 'Errors were 50, and then they were 30. Write one sentence with the past of fall, and with from and to. Start with Errors.', ['Errors fell from 50 to 30.', 'Errors fell from fifty to thirty.'],
      [B('البداية بعد from، والنهاية بعد to.', 'The start goes after from, and the end after to.')])
  ],
  read: [
    R('Cambridge Grammar — Raise or rise?', 'https://dictionary.cambridge.org/grammar/british-grammar/rise-or-raise', 'صفحة قصيرة، فيها أشكال الفعلين في الماضي.', 'A short page with the past forms of both verbs.'),
    R('Cambridge Dictionary — fluctuate', 'https://dictionary.cambridge.org/dictionary/english/fluctuate', 'اسمع النطق، واقرأ ثلاثة أمثلة من Business English.', 'Listen to the word, and read three examples from Business English.'),
    R('Our World in Data', 'https://ourworldindata.org/', 'افتح رسماً واحداً يهمك، وصف اتجاهه في جملتين.', 'Open one chart that interests you, and describe its trend in two sentences.')
  ],
  challenge: B('افتح رسماً من Our World in Data، وغطِّ النص الذي تحته. اكتب قصته في ثلاث جمل، ثم قارن بما كتبوه. اذكر المصدر إن استعملته في عرض.', 'Open a chart on Our World in Data, and cover the text under it. Write its story in three sentences, and then compare with what they wrote. If you use it in a talk, name the source.'),
  quiz: [
    Q(B('كان السعر 20 فصار 15. أيّها صحيح؟', 'The price was 20, and now it is 15. Which one is right?'), ['It fell by 5.', 'It fell to 5.', 'It fell from 15 to 20.', 'It fell at 5.'], B('مقدار التغيّر خمسة، ومع المقدار نستعمل by لا to.', 'The size of the change is five, and that takes by.')),
    Q(B('Sales ___ in March. (الماضي من grow)', 'Sales ___ in March. (the past of grow)'), ['grew', 'growed', 'grown', 'grows'], B('الفعل grow شاذ، وأشكاله: grow ثم grew ثم grown.', 'The verb is irregular: grow, grew, grown.')),
    Q(B('Traffic ___ 900 visitors at noon, its highest point.', 'Traffic ___ 900 visitors at noon, its highest point.'), ['peaked at', 'peaked by', 'peaked in', 'peaked from'], B('القمة نقطة واحدة على الرسم، ومعها نستعمل at.', 'A peak is one point, and with a point we use at.')),
    Q(B('We ___ the limit to 500 yesterday.', 'We ___ the limit to 500 yesterday.'), ['raised', 'rose', 'risen', 'rised'], B('نحن فعلنا هذا بشيء، فالفعل raise لا rise.', 'We did it to something, so the verb is raise, and not rise.')),
    Q(B('There was a 10% increase ___ traffic.', 'There was a 10% increase ___ traffic.'), ['in', 'of', 'by', 'at'], B('بعد الاسم increase يأتي in مع الشيء الذي زاد.', 'After the noun increase, the thing that grew takes in.')),
    Q(B('زادت المبيعات بعد الإعلان، ولست متأكداً من السبب. تقول:', 'Sales went up after the ad, and you are not sure of the reason. You say:'), ['Sales rose after the ad.', 'Sales rose because of the ad, for sure.', 'The ad raised sales by magic.', 'Sales rose, so the ad is perfect.'], B('كلمة after تصف الترتيب فقط، ولا تدّعي السبب.', 'after gives only the order. It does not claim a reason.')),
    T(B('اكتب الماضي من fall:', 'Write the past of fall:'), ['fell'], B('فعل شاذ: fall ثم fell ثم fallen، بلا ed.', 'It is irregular: fall, fell, fallen, with no ed.')),
    T(B('أكمل بكلمة واحدة: It rose ___ 100 to 150.', 'Complete with one word: It rose ___ 100 to 150.'), ['from'], B('نقطة البداية تأتي بعد from، والنهاية بعد to.', 'The start goes after from, and the end after to.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Errors', 'fell', 'from 60', 'to 20', 'in April.'], B('الشيء، ثم الفعل، ثم البداية، ثم النهاية، ثم الوقت.', 'The thing, the verb, the start, the end, and then the time.'))
  ]
};
