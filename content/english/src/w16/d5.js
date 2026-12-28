const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الاتفاق المكتوب، والفاتورة، والدفع', 'The written agreement, the invoice and the payment'),
  goal: B('تلخص الاتفاق في إيميل، وتكتب شروط دفع لا تُفهم بطريقتين، وتقرأ فاتورة وتكتبها، وتتكلم عن المال في الحياة اليومية.', 'Sum up an agreement in an email, write payment terms that nobody can read in two ways, read and write an invoice, and talk about money in daily life.'),
  learn: [
    L(B('إيميل بعد المكالمة', 'The email after the call'),
      B("ما قيل في المكالمة يُنسى. اكتبه في اليوم نفسه:\n- **Thank you for the call. Here is what we agreed:**\n- **Scope:** one workflow and a two-page guide.\n- **Price:** $1,000 in total.\n- **Dates:** we start on 7 March and deliver by 28 March.\n- **Not included:** hosting.\n- **Please reply \"I agree\" by** Thursday, **or tell me what to change.**\n\nالفعل agree له ثلاثة أشكال:\n- We **agreed on** a price.\n- We **agreed to** start in March.\n- I **agree with** you.", "People forget what they said in a call. Write it on the same day:\n- **Thank you for the call. Here is what we agreed:**\n- **Scope:** one workflow and a two-page guide.\n- **Price:** $1,000 in total.\n- **Dates:** we start on 7 March and deliver by 28 March.\n- **Not included:** hosting.\n- **Please reply \"I agree\" by** Thursday, **or tell me what to change.**\n\nThe verb agree has three patterns:\n- We **agreed on** a price.\n- We **agreed to** start in March.\n- I **agree with** you."),
      'Thank you for the call. Here is what we agreed.',
      B('✗ I am agree. كلمة agree فعل: I agree، و We agreed.', '✗ I am agree. agree is a verb: I agree, We agreed.')),
    L(B('شروط دفع لا تُفهم بطريقتين', 'Payment terms with only one meaning'),
      B("- **40% upfront, and 60% on delivery.**\n- **The first payment is due** before we start.\n- **Each invoice is due within** 14 days.\n- **Payment is by** bank transfer.\n- **If a payment is late, we stop** the work until it arrives.\n\n**upfront** تعني مقدماً، قبل العمل. و **due** تعني: هذا آخر يوم للدفع.\n\nفي الفواتير ترى **Net 30**: الدفع خلال 30 يوماً من تاريخ الفاتورة.\n\nجملة غامضة: ✗ Payment after the project. بعده بيوم أم بسنة؟", "- **40% upfront, and 60% on delivery.**\n- **The first payment is due** before we start.\n- **Each invoice is due within** 14 days.\n- **Payment is by** bank transfer.\n- **If a payment is late, we stop** the work until it arrives.\n\n**upfront** means before the work. **due** tells you the last day to pay.\n\nOn invoices you may see **Net 30**: pay within 30 days of the invoice date.\n\nA line that is not clear: ✗ Payment after the project. One day after, or one year?"),
      'We ask for 40% upfront, and each invoice is due within 14 days.',
      B('✗ The invoice is due to 14 days. قل due within 14 days، أو due on 12 March.', '✗ The invoice is due to 14 days. Say due within 14 days, or due on 12 March.')),
    L(B('اقرأ الفاتورة', 'Read an invoice'),
      B("- **Invoice number**: INV-014\n- **Invoice date**: 28 February 2027\n- **Due date**: 7 March 2027\n- **From** / **Bill to**: من يرسلها، ومن يدفع\n- **Description**: ما الذي ندفع ثمنه\n- **Subtotal**: المجموع قبل الضريبة\n- **Tax**: الضريبة إن وجدت\n- **Total due**: المبلغ المطلوب كله\n\nوالإيميل معها قصير: **Please find attached invoice INV-014 for** $400. **It is due on** 7 March.\n\n**invoice** تطلب الدفع، و **receipt** تثبت أن الدفع تم.", "- **Invoice number**: INV-014\n- **Invoice date**: 28 February 2027\n- **Due date**: 7 March 2027\n- **From** / **Bill to**: who sends it, and who pays\n- **Description**: what the money is for\n- **Subtotal**: the sum before tax\n- **Tax**: if there is any\n- **Total due**: all the money to pay\n\nThe email with it is short: **Please find attached invoice INV-014 for** $400. **It is due on** 7 March.\n\nAn **invoice** asks for money, and a **receipt** shows that somebody paid."),
      'Please find attached invoice INV-014 for $400. It is due on 7 March.',
      B('ما يجب أن يظهر في الفاتورة تحدده قوانين كل بلد. اسأل محاسباً قبل أول فاتورة لك.', 'The law in each country says what an invoice must show. Ask an accountant before your first one.')),
    L(B('التواريخ والأوقات في العقد', 'Dates and times in a contract'),
      B("- اكتب الشهر بالحروف: **7 March 2027**، أو March 7, 2027 في أمريكا.\n- اقرأها: the **seventh of** March / March **seventh**.\n- **on** مع اليوم: on 7 March. و **in** مع الشهر: in March. و **at** مع الساعة: at 3 p.m.\n- **12 p.m.** هي الظهر، و **12 a.m.** منتصف الليل. والأوضح: **noon** و **midnight**.\n- **14 days** كل الأيام، و **10 working days** بلا العطلات.\n\nوأيام العمل ليست واحدة في كل بلد: اكتبها إن كانت مهمة.", "- Write the month as a word: **7 March 2027**, or March 7, 2027 in America.\n- Say it: the **seventh of** March / March **seventh**.\n- **on** with a day: on 7 March. **in** with a month: in March. **at** with an hour: at 3 p.m.\n- **12 p.m.** is in the middle of the day, and **12 a.m.** is in the middle of the night. **noon** and **midnight** are clearer.\n- **14 days** counts every day, and **10 working days** leaves out days off.\n\nWorking days are not the same in every country, so write them down if they matter."),
      'We start on 7 March and deliver by noon on 28 March.',
      B('✗ 03/04/2027 في اتفاق. قد تكون في مارس أو في أبريل، والفرق شهر كامل.', '✗ 03/04/2027 in an agreement. It can be in March or in April, and that is a full month.')),
    L(B('المال خارج العمل', 'Money outside work'),
      B("- **Can I pay by card?** / Sorry, **cash only**.\n- **Could we have the bill, please?** (في أمريكا: the check)\n- **Do you have change for** a fifty?\n- **Keep the change.**\n- I **save** $50 a month, and I **spend** too much on coffee.\n- Can you **lend** me ten dollars? (أنت تعطي)\n- Can I **borrow** ten dollars? (أنا آخذ)\n- I **owe** you ten dollars. (عليّ لك)\n\nلاحظ: **by card**، لكن **in cash**.", "- **Can I pay by card?** / Sorry, **cash only**.\n- **Could we have the bill, please?** (in America: the check)\n- **Do you have change for** a fifty?\n- **Keep the change.**\n- I **save** $50 a month, and I **spend** too much on coffee.\n- Can you **lend** me ten dollars? (you give)\n- Can I **borrow** ten dollars? (I take)\n- I **owe** you ten dollars. (I have to give it back)\n\nNotice: **by card**, but **in cash**."),
      'Could we have the bill, please? Can I pay by card?',
      B('✗ Can you borrow me ten dollars? الذي يعطي يفعل lend: Can you lend me…?', '✗ Can you borrow me ten dollars? The person who gives does the lending: Can you lend me…?'))
  ],
  practice: [
    P('العقد يقول: "Payment after the project." اكتبها بلا غموض، من دفعتين.', 'The agreement says: "Payment after the project." Write it clearly, with two payments.',
      'مثل: 40% is due before we start, and 60% is due within 14 days of delivery.', 'Like: 40% is due before we start, and 60% is due within 14 days of delivery.'),
    P('احسب: المشروع بـ $1,500، والدفعة الأولى 30%. كم الأولى؟ وكم الباقي؟ قلها بجملة.', 'Do the maths: the project is $1,500, and the first payment is 30%. How much is the first, and how much is left? Say it in a sentence.',
      '450 و 1,050. مثل: The first payment is $450, and the other $1,050 is due on delivery.', '450 and 1,050. Like: The first payment is $450, and the other $1,050 is due on delivery.'),
    P('أصلح: I am agree. / We agreed for the price. / due to 14 days / Can you borrow me a pen? / pay with cash only by', 'Correct these: I am agree. / We agreed for the price. / due to 14 days / Can you borrow me a pen? / pay with cash only by',
      'I agree. / We agreed on the price. / due within 14 days / Can you lend me a pen? / cash only', 'I agree. / We agreed on the price. / due within 14 days / Can you lend me a pen? / cash only'),
    P('اكتب إيميل فاتورة في جملتين: رقمها INV-022، والمبلغ $600، وآخر يوم 11 April.', 'Write an email for an invoice in two sentences: the number is INV-022, the money is $600, and the last day is 11 April.',
      'مثل: Please find attached invoice INV-022 for $600. It is due on 11 April.', 'Like: Please find attached invoice INV-022 for $600. It is due on 11 April.'),
    P('on أم in أم at؟ ___ 7 March / ___ noon / ___ March / ___ Sunday', 'on, in or at? ___ 7 March / ___ noon / ___ March / ___ Sunday',
      'on / at / in / on', 'on / at / in / on'),
    P('أنت في مطعم مع زميل. اطلب الحساب، واسأل عن الدفع بالبطاقة، واقترض خمسة دولارات منه.', 'You are in a restaurant with a colleague. Ask for the bill, ask to use your card, and ask your colleague for five dollars.',
      'مثل: Could we have the bill, please? Can I pay by card? Can I borrow five dollars? I will give it back tomorrow.', 'Like: Could we have the bill, please? Can I pay by card? Can I borrow five dollars? I will give it back tomorrow.')
  ],
  code: [
    { u: B('تلخيص الاتفاق', 'Sum up the agreement'), p: 'Thank you for the call. Here is what we agreed:\nScope: ___\nNot included: ___\nPrice: $___ in total\nPayment: ___% upfront, and ___% on delivery\nDates: we start on ___ and deliver by ___\nPlease reply "I agree" by ___, or tell me what to change.' },
    { u: B('إيميل الفاتورة', 'The email with an invoice'), p: 'Please find attached invoice ___ for $___. It is due on ___.' }
  ],
  words: [
    W('contract', 'عقد', 'a written agreement that the law protects', 'Read the contract before you sign.'),
    W('invoice', 'فاتورة تطلب الدفع', 'a paper that asks for money', 'The invoice is for $400.'),
    W('receipt', 'إيصال يثبت الدفع', 'a paper that shows you paid', 'Keep the receipt.'),
    W('sign', 'يوقّع', 'to write your name to say yes', 'Please sign on page two.'),
    W('clause', 'بند في عقد', 'one part of a contract', 'This clause is about payment.'),
    W('upfront', 'مقدماً', 'before the work starts', 'We ask for 40% upfront.'),
    W('due', 'مستحق في موعد', 'to be paid or finished by a date', 'The payment is due on Sunday.'),
    W('expense', 'مصروف', 'money that you spend for work', 'Hosting is a monthly expense.')
  ],
  drills: [
    FIX('I am agree with the new dates.', ['I agree with the new dates.'], [B('agree فعل، فلا يحتاج إلى am.', 'agree is a verb, so it needs no am.')]),
    FIX('The invoice is due to 14 days.', ['The invoice is due within 14 days.', 'The invoice is due in 14 days.'], [B('مع مدة نقول within: في أي يوم قبل أن تنتهي.', 'With a length of time we say within: any day before it ends.')]),
    WRITE('قل إنكم تطلبون 40% مقدماً. استخدم We ask for و 40% و upfront.', 'Say that you want 40% before the work. Use We ask for, 40% and upfront.', ['We ask for 40% upfront.'],
      [B('We ask for ثم الرقم ثم upfront.', 'We ask for, then the number, and then upfront.')]),
    SAY('Thank you for the call. Here is what we agreed.'),
    FREE('لخّص اتفاقاً في 4 جمل أو أكثر: Here is what we agreed، ثم السعر بـ in total، ثم الدفع بـ due، ثم بداية العمل بـ We start on.', 'Sum up an agreement in 4 sentences or more: Here is what we agreed, then the price with in total, then the payment with due, and then the first day with We start on.',
      'Here is what we agreed. The price is $1,000 in total. The first payment of $400 is due before we start. We start on 7 March.',
      [SENT(4), RU('\\bhere is what we agreed\\b', '`Here is what we agreed`', '`Here is what we agreed`'), RU('\\$\\d[\\d,]*[^.!?]*\\bin total\\b', 'السعر ثم `in total`', 'the price and `in total`'), RU('\\bdue\\b', 'الدفع بـ `due`', 'the payment with `due`'), RU('\\bwe start on (\\d|[a-z])', '`We start on` ثم التاريخ', '`We start on` and the date'), RU('\\bdue to \\d', 'بلا `due to` مع المدة', 'no `due to` with a length of time', { not: 1 })],
      ['Here is what we agreed. The price is $1,000 in total. Payment is due to 14 days. We start on 7 March.', 'We agreed on the price. It is $1,000 in total. It is due soon. We start on 7 March.'],
      [B('القالب الأول في قسم الكود فيه كل الأجزاء.', 'The first pattern in the code section has all the parts.')])
  ],
  read: [
    R('GOV.UK — Invoices: what they must include', 'https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include', 'هذه قواعد بريطانيا. اقرأ القائمة لتتعلم الكلمات، ثم ابحث عن قواعد بلدك.', 'These are the rules of the UK. Read the list for its words, and then look for the rules of your country.'),
    R('Stripe — What is an invoice?', 'https://stripe.com/resources/more/what-is-an-invoice', 'اقرأ Key components of an invoice.', 'Read Key components of an invoice.'),
    R('Cambridge Grammar — Dates', 'https://dictionary.cambridge.org/grammar/british-grammar/dates', 'اقرأ كيف نكتب التاريخ وكيف نقوله، والفرق في أمريكا.', 'Read how we write a date and how we say it, and what is different in America.')
  ],
  challenge: B('خذ أيّ اتفاق شفوي في حياتك هذا الأسبوع، واكتبه بالإنجليزية في خمسة أسطر: من، وماذا، وكم، ومتى، وما ليس فيه. كم شيئاً اكتشفت أنكما لم تتفقا عليه؟', 'Take any spoken agreement in your life this week, and write it in English in five lines: who, what, how much, when, and what is not in it. How many things did you find that you never agreed on?'),
  quiz: [
    Q(B('أيّها صحيح؟', 'Which one is correct?'), ['We agreed on the price.', 'We are agreed with the price of it.', 'We agreed for the price.', 'We were agree the price.'], B('مع الشيء الذي اتفقنا عليه نقول agreed on.', 'With the thing that both sides accept, we say agreed on.')),
    Q(B('40% upfront تعني:', '40% upfront means:'), [B('تدفع هذا الجزء قبل بداية العمل', 'you pay this part before the work starts'), B('تدفع هذا الجزء بعد أن تجرّب العمل شهراً كاملاً', 'you pay this part after a full month with the work'), B('تحصل على خصم 40%', 'you get 40% off'), B('تدفع نقداً', 'you pay in cash')], B('كلمة upfront تعني مقدماً، أي قبل أن يبدأ العمل.', 'upfront means early: before any work is done.')),
    Q(B('Net 30 على فاتورة تعني:', 'Net 30 on an invoice means:'), [B('الدفع خلال 30 يوماً', 'pay within 30 days'), B('الخصم 30% لمن يدفع قبل نهاية الشهر', '30% off for people who pay this month'), B('ثلاثون دولاراً', 'thirty dollars'), B('ثلاثون فاتورة', 'thirty invoices')], B('العدد هو عدد الأيام من تاريخ الفاتورة حتى آخر يوم للدفع.', 'The number is the days from the invoice date to the last day to pay.')),
    Q(B('دفعتَ، وتريد ورقة تثبت ذلك. تطلب:', 'You paid, and you want a paper that shows it. You ask for:'), ['a receipt', 'an invoice for the next month', 'a clause', 'a discount'], B('الإيصال يأتي بعد الدفع، والفاتورة تأتي قبله.', 'A receipt comes after you pay, and an invoice comes before.')),
    Q(B('أوضح تاريخ في عقد مع شركة أجنبية:', 'The clearest date in a contract with a foreign company:'), ['3 April 2027', '03/04/2027 or 04/03/2027', '3/4', 'next month'], B('اسم الشهر بالحروف لا يُفهم إلا بطريقة واحدة.', 'When the month is a word, there is only one way to read it.')),
    Q(B('___ me your pen for a minute, please?', '___ me your pen for a minute, please?'), ['Can you lend', 'Can you borrow', 'Can I lend', 'Do you owe'], B('الذي يعطي يفعل lend، والذي يأخذ يفعل borrow.', 'The person who gives lends, and the person who takes borrows.')),
    T(B('أكمل بكلمة واحدة: The invoice is due ___ 7 March.', 'Complete with one word: The invoice is due ___ 7 March.'), ['on', 'by'], B('حرف on مع اليوم المحدد، و by تعني في ذلك اليوم أو قبله.', 'We use on with an exact day, and by means on that day or before.')),
    T(B('أكمل بكلمة واحدة: Can I pay ___ card?', 'Complete with one word: Can I pay ___ card?'), ['by', 'with'], B('العبارة المعتادة by card، ومع النقود نقول in cash.', 'The usual phrase is by card. With notes and coins we say in cash.')),
    O(B('رتّب ما يحدث:', 'Put the events in order:'), ['We agree on the price.', 'We sign the contract.', 'I send an invoice.', 'You pay, and I send a receipt.'], B('الاتفاق، ثم التوقيع، ثم الفاتورة، ثم الدفع والإيصال.', 'We agree, we sign, the invoice goes out, and then the money and the receipt.'))
  ]
};
