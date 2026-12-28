const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('السعر والخصم والاشتراك', 'Price, discount and subscription'),
  goal: B('تقول السعر بثقة، وتفرّق بين price و cost و fee، وتحسب الخصم بالكلمات، وتشرح اشتراكاً وفترة تجربة وسياسة استرداد.', 'Say a price with confidence, use price, cost and fee correctly, describe a discount in words, and explain a subscription, a trial and a refund policy.'),
  learn: [
    L(B('اسأل عن السعر، وقل السعر', 'Ask for the price, and say the price'),
      B("- **How much is** the Pro plan? / **How much does it cost?**\n- **It's $20 a month.** / **It costs $20 per month.**\n- **The price is** $20 **per user, per month**.\n- **Prices start at** $9.\n\nفي السؤال نستخدم does، فيبقى cost بلا s: How much **does** it **cost**?\n\nوقل الرقم ثم اسكت. الجملة التي تعتذر عن السعر تضعفه: ✗ It's $900, sorry, I know it's a lot…\n\nالأسعار في هذا اليوم أمثلة، وليست أسعار منتج حقيقي.", "- **How much is** the Pro plan? / **How much does it cost?**\n- **It's $20 a month.** / **It costs $20 per month.**\n- **The price is** $20 **per user, per month**.\n- **Prices start at** $9.\n\nThe question uses does, so cost has no s: How much **does** it **cost**?\n\nSay the number, and then stop. A sentence that says sorry makes the price weaker: ✗ It's $900, sorry, I know it's a lot…\n\nThe prices in this day are examples, and not those of a real product."),
      'How much does it cost? It costs $20 per user, per month.',
      B('✗ How much it costs? السؤال المباشر يحتاج إلى does.', '✗ How much it costs? A direct question needs does.')),
    L(B('price و cost و fee و charge', 'price, cost, fee and charge'),
      B("- **price**: ما يدفعه المشتري. The **price** is $50.\n- **cost**: ما يكلفك أنت العمل. Our server **costs** went up.\n- **fee**: مبلغ مقابل خدمة. The payment service takes a small **fee**.\n- **charge** فعل: يأخذ مبلغاً. We **charge** $30 an hour. / They **charged** me twice.\n\n**cost** لا يتغير في الماضي: It **cost** $10 yesterday. ✗ costed\n\nوتذكر من الأسبوع 13: free قد تعني مجاناً أو غير مشغول. **free of charge** تعني مجاناً فقط.", "- **price**: what the buyer pays. The **price** is $50.\n- **cost**: what you pay to do the work. Our server **costs** went up.\n- **fee**: money for a service. The payment service takes a small **fee**.\n- **charge** is a verb: to ask for money. We **charge** $30 an hour. / They **charged** me twice.\n\n**cost** does not change in the past: It **cost** $10 yesterday. ✗ costed\n\nBe careful with free: it can also mean not busy. **free of charge** has only one meaning: you pay nothing."),
      'We charge a fixed price, and there is no extra fee.',
      B('✗ The price is expensive. الشيء expensive، أما السعر فهو high أو low.', '✗ The price is expensive. A thing is expensive, but a price is high or low.')),
    L(B('الخصم بالكلمات', 'A discount in words'),
      B("- **There's a 10% discount** for annual plans.\n- **You get 10% off** if you pay yearly.\n- The price went down **from** $20 **to** $18.\n- The price went down **by** 10%.\n\n**from … to** للرقمين القديم والجديد، و **by** للفرق بينهما.\n\nمع الاشتراك السنوي احسبها للعميل: 12 × $20 = $240، وبعد 10% تصبح $216. اكتب: **You save $24 a year.** هذا أوضح من النسبة وحدها.", "- **There's a 10% discount** for annual plans.\n- **You get 10% off** if you pay yearly.\n- The price went down **from** $20 **to** $18.\n- The price went down **by** 10%.\n\n**from … to** gives the old and the new number, and **by** gives the difference.\n\nWith a yearly plan, do the maths for the client: 12 × $20 = $240, and with 10% off it is $216. Write: **You save $24 a year.** This is clearer than the percent alone."),
      'You get 10% off if you pay yearly, so you save $24 a year.',
      B('percent بعد رقم، بلا s: ten percent. أما percentage فبلا رقم: a small percentage.', 'percent goes after a number with no s: ten percent. percentage goes with no number: a small percentage.')),
    L(B('اشتراك، وتجربة، واسترداد', 'Subscription, trial and refund'),
      B("- **The subscription renews** every month.\n- **You can cancel at any time.**\n- **The free trial lasts** 14 days. **You don't need** a card.\n- **We offer a full refund within** 14 days.\n- After that, **we do not refund** part of a month.\n\n**within 14 days** تعني: في أي يوم قبل انتهاء 14 يوماً.\n\nسياسة الاسترداد يقرأها عميل غاضب، فاجعلها قصيرة: متى؟ وكم؟ وكيف يطلبها؟", "- **The subscription renews** every month.\n- **You can cancel at any time.**\n- **The free trial lasts** 14 days. **You don't need** a card.\n- **We offer a full refund within** 14 days.\n- After that, **we do not refund** part of a month.\n\n**within 14 days** means on any day before the 14 days are over.\n\nPeople read a refund policy when they are unhappy, so keep it short: when, how much, and how do they ask?"),
      'You can cancel at any time, and we offer a full refund within 14 days.',
      B('لا تعد باسترداد لا تنوي تنفيذه. وقوانين حماية المشتري تختلف من بلد إلى بلد.', 'Do not promise a refund that you will not give. And the laws that protect buyers are different in each country.')),
    L(B('رتّب الصفات قبل الاسم', 'Put adjectives in order before a noun'),
      B("الرأي أولاً، ثم الحجم، ثم العمر، ثم اللون، ثم الأصل، ثم النوع:\n- a **simple monthly** plan\n- a **nice small** office\n- a **big old** database\n- a **small new Egyptian** shop\n\nنادراً ما نحتاج إلى أكثر من صفتين. وإن كثرت فاكتب جملة أخرى.\n\n**cheap** قد تعني رخيصاً وضعيف الجودة. وفي الكلام عن سعرك قل **affordable**: سعره في متناول الناس.", "The opinion comes first, then size, age, colour, origin and type:\n- a **simple monthly** plan\n- a **nice small** office\n- a **big old** database\n- a **small new Egyptian** shop\n\nWe almost never need more than two. If you have more, write another sentence.\n\n**cheap** can also mean that the quality is low. When you talk about your own price, say **affordable**: people can pay it."),
      'We have a simple monthly plan that is affordable for small shops.',
      B('✗ a monthly simple plan. النوع monthly يلتصق بالاسم، والرأي simple قبله.', '✗ a monthly simple plan. The type, monthly, stays next to the noun, and the opinion, simple, goes before it.'))
  ],
  practice: [
    P('قل بصوت عالٍ: $20 a month / $1,500 in total / 15% off / from $20 to $18', 'Say out loud: $20 a month / $1,500 in total / 15% off / from $20 to $18',
      'twenty dollars a month / one thousand five hundred dollars in total / fifteen percent off / from twenty dollars to eighteen dollars', 'twenty dollars a month / one thousand five hundred dollars in total / fifteen percent off / from twenty dollars to eighteen dollars'),
    P('احسب واكتب جملة: خطة بـ $30 في الشهر، وخصم 20% لمن يدفع عن سنة.', 'Do the maths and write a sentence: a plan is $30 a month, with 20% off for people who pay for a year.',
      '12 × 30 = 360، والخصم 72، فالسعر 288. مثل: Pay yearly and you save $72: the price is $288 a year.', '12 × 30 = 360, the discount is 72, so the price is 288. Like: Pay yearly and you save $72: the price is $288 a year.'),
    P('price أم cost أم fee أم charge؟ The bank takes a small ___ . / We ___ $30 an hour. / The ___ of this book is $12. / Our server ___s went up.', 'price, cost, fee or charge? The bank takes a small ___ . / We ___ $30 an hour. / The ___ of this book is $12. / Our server ___s went up.',
      'fee / charge / price / cost', 'fee / charge / price / cost'),
    P('أصلح: How much it costs? / The price is expensive. / It costed $10. / a monthly simple plan / ten percents', 'Correct these: How much it costs? / The price is expensive. / It costed $10. / a monthly simple plan / ten percents',
      'How much does it cost? / The price is high. / It cost $10. / a simple monthly plan / ten percent', 'How much does it cost? / The price is high. / It cost $10. / a simple monthly plan / ten percent'),
    P('افتح صفحة أسعار لأداة تستخدمها. اكتب: كم سعر الخطة؟ وكل كم تتجدد؟ وهل فيها تجربة؟', 'Open the pricing page of a tool that you use. Write: how much is the plan, how often does it renew, and is there a trial?',
      'مثل: The plan is $… per month. It renews every month. The free trial lasts … days.', 'Like: The plan is $… per month. It renews every month. The free trial lasts … days.'),
    P('اكتب سياسة استرداد في ثلاث جمل: متى، وكم، وكيف.', 'Write a refund policy in three sentences: when, how much and how.',
      'مثل: We offer a full refund within 14 days. After that, we do not refund part of a month. To ask for a refund, reply to your receipt.', 'Like: We offer a full refund within 14 days. After that, we do not refund part of a month. To ask for a refund, reply to your receipt.')
  ],
  code: [
    { u: B('وصف خطة', 'Describe a plan'), p: 'The ___ plan costs $___ per month.\nIt includes ___ and ___.\nYou get ___% off if you pay yearly, so you save $___ a year.\nYou can cancel at any time.' },
    { u: B('سياسة استرداد', 'A refund policy'), p: 'We offer a full refund within ___ days.\nTo ask for a refund, ___.' }
  ],
  words: [
    W('price', 'سعر', 'the money that you pay for a thing', 'The price is on the website.'),
    W('cost', 'تكلفة، يكلّف', 'to have a price', 'How much does it cost?'),
    W('fee', 'رسوم مقابل خدمة', 'money that you pay for a service', 'The bank takes a small fee.'),
    W('discount', 'خصم', 'a lower price than usual', 'Students get a discount.'),
    W('subscription', 'اشتراك', 'when you pay every month or year to use something', 'My subscription ends in May.'),
    W('refund', 'استرداد المال', 'money that comes back to you', 'I asked for a refund.'),
    W('free trial', 'تجربة مجانية', 'a short time when you use a product and do not pay', 'The free trial lasts 14 days.'),
    W('affordable', 'سعره في المتناول', 'not too expensive for people', 'It is an affordable plan.')
  ],
  drills: [
    FIX('How much it costs per month?', ['How much does it cost per month?', 'How much does it cost a month?', 'How much is it per month?'], [B('السؤال يحتاج إلى does، ثم cost بلا s.', 'The question needs does, and then cost with no s.')]),
    FIX('The price is very expensive for us.', ['The price is very high for us.', 'It is very expensive for us.', "It's very expensive for us."], [B('السعر high، والشيء نفسه expensive.', 'A price is high, and the thing is expensive.')]),
    WRITE('قل إن العميل يستطيع الإلغاء في أي وقت. استخدم You can و cancel و at any time.', 'Say that the client is free to stop the plan. Use You can, cancel and at any time.', ['You can cancel at any time.', 'You can cancel it at any time.', 'You can cancel the plan at any time.'],
      [B('You can ثم cancel ثم at any time.', 'You can, then cancel, and then at any time.')]),
    SAY('You get ten percent off if you pay for a year.'),
    FREE('صف خطة أسعار في 4 جمل أو أكثر: سعر بـ costs و per month، ثم ما تشمله بـ includes، ثم الخصم بـ off، ثم الإلغاء بـ cancel.', 'Describe a price plan in 4 sentences or more: the price with costs and per month, then what is in it with includes, then the discount with off, and then stopping it with cancel.',
      'The Team plan costs $20 per month. It includes five users. You get 10% off if you pay yearly. You can cancel at any time.',
      [SENT(4), RU('\\bcosts \\$?\\d[\\d,.]*[^.!?]*\\b(per|a) month\\b', 'السعر: `costs` ثم رقم ثم `per month`', 'the price: `costs`, a number and `per month`'), RU('\\bincludes\\b', '`includes`', '`includes`'), RU('\\d ?(%|percent) off\\b', 'الخصم مثل `10% off`', 'the discount, like `10% off`'), RU('\\bcancel\\b', '`cancel`', '`cancel`'), RU('\\bcosted\\b|\\bprice is (very )?expensive\\b', 'بلا `costed` ولا `price is expensive`', 'no `costed` and no `price is expensive`', { not: 1 })],
      ['The plan is good. It includes five users. You get 10% off. You can cancel at any time.', 'The plan costs $20 per month. It includes five users. The price is expensive. You can cancel it.'],
      [B('استعمل القالب الأول في قسم الكود، واملأ الأرقام.', 'Use the first pattern in the code section, and fill in the numbers.')])
  ],
  read: [
    R('GitHub — Pricing', 'https://github.com/pricing', 'اجمع أفعال الخطط: includes، save، pay. واقرأ الأسئلة في آخر الصفحة.', 'Collect the verbs of the plans: includes, save, pay. Read the questions at the end of the page.'),
    R('37signals — Refund policy', 'https://37signals.com/policies/refund', 'اقرأ سياسة استرداد مكتوبة بكلام بسيط.', 'Read a refund policy in plain words.'),
    R('Cambridge Grammar — Adjectives: order', 'https://dictionary.cambridge.org/grammar/british-grammar/adjectives-order', 'اقرأ جدول الترتيب، وجرّبه مع ثلاثة أشياء حولك.', 'Read the table with the order, and try it with three things around you.')
  ],
  challenge: B('اكتب صفحة أسعار قصيرة لخدمة تتخيلها: خطتان، وما في كل واحدة، وخصم سنوي محسوب بالدولار، وثلاث جمل عن الاسترداد. راجع الحساب بآلة حاسبة.', 'Write a short pricing page for a service that you imagine: two plans, what is in each one, a yearly discount in dollars, and three sentences about refunds. Check the maths with a calculator.'),
  quiz: [
    Q(B('كيف تسأل عن السعر؟', 'How do you ask for the price?'), ['How much does it cost?', 'How much it costs for one person?', 'How many is it?', 'What cost?'], B('السؤال: How much ثم does ثم it ثم cost بلا s.', 'How much, does, it, and then cost with no s.')),
    Q(B('We ___ $40 an hour for training.', 'We ___ $40 an hour for training.'), ['charge', 'price to', 'cost you us', 'fee'], B('الفعل charge: نطلب من العميل هذا المبلغ مقابل العمل.', 'The verb charge means that we ask the client for this money.')),
    Q(B('كان السعر $50 وصار $40. أيّها صحيح؟', 'The price was $50, and now it is $40. Which is correct?'), ['It went down by $10.', 'It went down by $40 from the old price.', 'It went up to $10.', 'It went down to $10.'], B('حرف by للفرق بين الرقمين: 50 ناقص 40 يساوي 10.', 'by gives the difference: 50 minus 40 is 10.')),
    Q(B('خطة $10 في الشهر، و 10% خصم لمن يدفع عن سنة. كم يوفر؟', 'A plan is $10 a month, with 10% off for a full year. How much do you save?'), ['$12 a year', '$10 a month', '$120 a year', '$1 a year'], B('السنة 120 دولاراً، وعشرة في المئة منها 12 دولاراً.', 'A year is $120, and ten percent of it is $12.')),
    Q(B('We offer a full refund ___ 14 days.', 'We offer a full refund ___ 14 days.'), ['within', 'until to', 'by', 'since'], B('كلمة within مع مدة: في أي يوم قبل أن تنتهي.', 'We use within with a length of time: on any day before it ends.')),
    Q(B('أيّ وصف يناسب سعر خدمتك أنت؟', 'Which word is best for the price of your own service?'), ['affordable', 'cheap and simple, almost nothing', 'poor', 'costed'], B('كلمة cheap قد تعني جودة ضعيفة، أما affordable فلا.', 'cheap can also mean low quality, and affordable does not.')),
    T(B('أكمل بكلمة واحدة: The price is not low. It is ___ .', 'Complete with one word: The price is not low. It is ___ .'), ['high'], B('نصف السعر بـ high و low، والشيء بـ expensive و cheap.', 'A price is high or low, and a thing is expensive or cheap.')),
    T(B('أكمل بكلمة واحدة: Pay yearly and get 10% ___ .', 'Complete with one word: Pay yearly and get 10% ___ .'), ['off'], B('نقول 10% off، أي أقل من السعر العادي بهذه النسبة.', 'We say 10% off: this much less than the normal price.')),
    O(B('رتّب الكلمات:', 'Put the words in order:'), ['a', 'simple', 'monthly', 'plan'], B('الرأي simple، ثم النوع monthly بجوار الاسم.', 'The opinion, simple, comes first, and the type, monthly, is next to the noun.'))
  ]
};
