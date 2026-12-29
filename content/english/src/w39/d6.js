const { B, Q, T, O } = require('../lib');
const SOL = `**My money kit** (an example; the client, the prices and the numbers are invented)

**1. Quote email**
Subject: Quote for your order system (valid until 31 March)
Hi Sara, thank you for the call on Tuesday. You said that typing orders takes about four hours a week, and that some orders get lost. I've attached a quote with three options, from $700 to $1,500. I'd recommend option B at $1,000, because it includes the alerts. If you'd like to go ahead, just reply with the option you want.

Option A, Basic, $700: new orders only.
Option B, Standard, $1,000: orders, alerts, and a training call.
Option C, Plus, $1,500: everything in B, plus three months of support.
All prices are in US dollars. Bank charges are paid by the Client. The price does not include VAT.

**2. My three numbers** (only for me)
I ask for $1,000. The lowest for this scope is $900. If we do not agree, I finish my portfolio project this month.

**3. Counter-offers**
I could do $900 if you pay it all in advance.
For $800, we could leave out the alerts.
You need net 60, and I need net 30. Could we meet halfway at net 45?

**4. Invoice INV-014**
Invoice date: 15 March. Due date: 14 April. PO number: 5521.
1. Order system setup, second payment of three: 40% of $1,000 on delivery: 1 x $400 = $400
Subtotal: $400. VAT: none. Total due: $400 (USD).
Bank details: (not real here)

**5. Reminders**
First: Just a quick reminder that invoice INV-014 for $400 was due on 14 April. If you've already sent it, please ignore this email.
Second: We still haven't received the payment for invoice INV-014, which is now ten days overdue. Is there a problem with the invoice?
Final: This is a final notice. If we don't receive it by 16 May, we will stop work, as set out in section 5 of our agreement.

**6. Price increase**
From 1 June, the monthly support will go from $80 to $95. This is the first change in two years. You'll keep the same service.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجمع حقيبة المال بلغتك أنت: عرض، وعروض مقابلة، وفاتورة، وتذكيرات، ثم تؤدي الاختبار. يُفتح الأسبوع 40 عندما تحصل على 70% أو أكثر.', 'Collect your own money kit: a quote, counter-offers, an invoice and reminders, and then take the test. Week 40 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل ثلاثة خيارات لخدمتك، وأوصِ بواحد مع سبب.', 'Day 1: say three options for your service, and recommend one with a reason.'),
    B('اليوم 2: قل سعرك، ثم اسكت خمس ثوانٍ.', 'Day 2: say your price, and then be silent for five seconds.'),
    B('اليوم 3: قدّم عرضاً مقابلاً فيه شيء تأخذه.', 'Day 3: make a counter-offer, and get something for it.'),
    B('اليوم 4: سمِّ ستة أشياء في كل فاتورة.', 'Day 4: name six things that are on each invoice.'),
    B('اليوم 5: قل التذكير الأول من الذاكرة.', 'Day 5: say the first reminder from memory.'),
    B('من الأسبوع 38: قل شروط دفع مجموعها 100%.', 'From week 38: say payment terms that add up to 100%.')
  ],
  project: B('**مشروع الأسبوع: حقيبة المال**. اكتب في `week-39/` لخدمة تقدمها فعلاً، بأسعار تختارها أنت:\n1. `quote.md`: بريد عرض بثلاثة خيارات، وفيه العملة والرسوم والضريبة وتاريخ الصلاحية.\n2. `limits.md`: أرقامك الثلاثة، وأربعة عروض مقابلة. هذا الملف لك وحدك.\n3. `invoice.md`: فاتورة تدريبية كاملة لعميل متخيل، ثم credit note لخطأ فيها.\n4. `reminders.md`: ثلاثة تذكيرات متدرجة، وبريد زيادة سعر.\n5. **صوت**: سجّل نفسك تقول السعر وترد على «That’s more than we expected» في أقل من دقيقة.\n\nلا تكتب رقم حساب بنكي حقيقياً، ولا اسم عميل حقيقي، في مستودع عام.', '**Week project: a money kit**. Write in `week-39/`, for a service that you really offer, with prices that you choose:\n1. `quote.md`: a quote email with three options, the currency, the bank charges, the tax, and the date until which it is valid.\n2. `limits.md`: your three numbers, and four counter-offers. This file is only for you.\n3. `invoice.md`: a full practice invoice for an imagined client, and then a credit note for a mistake in it.\n4. `reminders.md`: three reminders, each one stronger, and an email about a price increase.\n5. **Voice**: record yourself saying the price, and answering «That’s more than we expected», in less than a minute.\n\nDo not write a real bank account number, or the name of a real client, in a public repository.'),
  doneIf: [
    B('السعر في نص البريد، ومعه العملة.', 'The price is in the text of the email, with the currency.'),
    B('لا توجد sorry قرب أيّ سعر.', 'There is no sorry near a price.'),
    B('كل رقم أقل معه شيء تأخذه.', 'Each lower number comes with something that you get.'),
    B('مجموع الفاتورة صحيح، وراجعته مرتين.', 'The sum of the invoice is right, and you checked it two times.'),
    B('في كل تذكير رقم الفاتورة والمبلغ وتاريخ.', 'Each reminder has the invoice number, the amount and a date.'),
    B('في التسجيل صمت واضح بعد السعر.', 'In the recording, there is a clear silence after the price.')
  ],
  solution: B(SOL + '**لاحظ**\nالدفعة الثانية 40% من 1,000 تساوي 400، والرقم نفسه في الفاتورة وفي التذكيرات. والموعد 30 يوماً بعد تاريخ الفاتورة. والتذكير الأخير يذكر القسم 5 لأنه في العقد فعلاً، ولا يهدد بغيره.', SOL + '**Notice**\nThe second payment is 40% of 1,000, so it is 400, and the number is the same in the invoice and in the reminders. The due date is 30 days after the invoice date. And the final notice names section 5 because it is really in the contract, and says nothing more.'),
  pitfalls: [
    B('ملء الصمت بخصم بعد أن تقول السعر.', 'You fill the silence after the price with a discount.'),
    B('حساب السعر بساعاتك، والعميل ينتظر أن يسمع ماذا سيكسب.', 'You explain the price with your hours, and the client wants to hear what they get.'),
    B('الانتظار شهرين قبل أول تذكير، لأنك خجلت.', 'You wait two months before the first reminder, because you are shy.'),
    B('تعديل فاتورة أُرسلت من قبل بدل إصدار credit note.', 'You edit an invoice that you already sent, and do not send a credit note.')
  ],
  test: [
    Q(B('الفرق بين estimate و quote:', 'An estimate and a quote are different because:'), [B('الأول قد يتغير، والثاني ثابت', 'the first can change, and the second is fixed'), B('الأول للشركات الكبيرة، والثاني للأفراد فقط', 'the first is for big companies, and the second for people'), B('لا فرق', 'there is no difference'), B('الأول أغلى', 'the first is more expensive')], B('فلا ترسل quote قبل أن يكون نطاق العمل واضحاً.', 'So do not send a quote before the scope is clear.')),
    Q(B('Could you send me a quote ___ the setup?', 'Could you send me a quote ___ the setup?'), ['for', 'of', 'to', 'about of'], B('a quote for العمل، و a quote of $1,000 للمبلغ.', 'a quote for the work, and a quote of $1,000 for the amount.')),
    Q(B('عمل لا تعرف حجمه بعد. أنسب تسعير:', 'You do not know how big the work is. The best way to price it:'), ['a day rate', 'a fixed fee that covers everything they may ever ask for', 'a bundle for a year', 'for free'], B('السعر الثابت لنطاق واضح، والوقت للعمل المجهول.', 'A fixed fee needs a clear scope, and time is for the rest.')),
    Q(B('الفرق بين الخيارات الثلاثة يجب أن يكون في:', 'The three options should be different in:'), [B('النطاق', 'the scope'), B('مستوى الأمان وحماية بيانات العملاء', 'how safe the data of the customers is'), B('الأدب', 'how polite you are'), B('العملة', 'the currency')], B('الأمان والجودة ليسا إضافة يدفع ثمنها من يريد.', 'Safety and quality are not extras that some people pay for.')),
    Q(B('I’d recommend ___ .', 'I’d recommend ___ .'), ['option B', 'you to take option B', 'to you take B', 'you option B to'], B('recommend شيئاً، أو recommend that you take شيئاً.', 'recommend a thing, or recommend that you take it.')),
    Q(B('أرسلت 1,000 ووصلك 955. ما السطر الناقص في العرض؟', 'You asked for 1,000 and got 955. Which line was missing in the quote?'), ['Bank charges are paid by the Client.', 'Thank you very much for your time on the call last Tuesday.', 'Please be nice.', 'Best regards,'], B('الفرق أخذته البنوك في الطريق، فاكتب من يدفعه.', 'The banks took the difference, so write who pays it.')),
    Q(B('كيف تقول $1,500؟', 'How do you say $1,500?'), ['one thousand five hundred dollars', 'one thousands five hundreds dollars', 'fifteen thousand dollars', 'dollars fifteen hundreds'], B('بلا s بعد الرقم. والأمريكي قد يقول fifteen hundred.', 'There is no s. Americans may also say fifteen hundred.')),
    Q(B('قال: That’s more than we expected. أول ما تقوله:', 'They said: That’s more than we expected. What do you say first?'), ['Can I ask what you had in mind?', 'OK, then I can give you a discount of thirty percent today.', 'Sorry, I know it’s too much.', 'It’s cheap.'], B('اعرف السبب أولاً: المبلغ أم التوقيت أم القيمة؟', 'First find the reason: the total, the timing or the value?')),
    Q(B('المشكلة هي التوقيت، لا المبلغ. تعرض:', 'The problem is the timing, and not the total. You offer:'), ['two installments', 'a lower price for the same scope and the same dates', 'a smaller logo', 'a free month'], B('الدفع على مراحل يحل التوقيت، ولا يخفض السعر.', 'Paying in parts fixes the timing, and keeps the price.')),
    Q(B('Option A is ___ than option C.', 'Option A is ___ than option C.'), ['much cheaper', 'very cheaper', 'more cheaper', 'cheapest'], B('much + مقارنة. و very مع الصفة العادية: very cheap.', 'much with a comparative, and very with a plain adjective.')),
    Q(B('It costs twice ___ option A.', 'It costs twice ___ option A.'), ['as much as', 'more than of', 'much as than', 'the much of'], B('twice as much as: ضعف المبلغ. ومثلها half as much as.', 'twice as much as is two times. Also: half as much as.')),
    Q(B('It would pay for itself in six months. ما معناها؟', 'It would pay for itself in six months. What does it mean?'), [B('يوفر ما يساوي ثمنه في ستة أشهر', 'it saves as much as it cost in six months'), B('العميل يدفع لك ستة أشهر ثم يتوقف', 'the client pays you for six months and then stops'), B('النظام يدفع الفواتير', 'the system pays the invoices'), B('هو مجاني', 'it is free')], B('قلها مع would و about، ومن أرقام العميل نفسه.', 'Say it with would and about, from their own numbers.')),
    Q(B('أيّ جملة أمينة عن القيمة؟', 'Which sentence about value is honest?'), ['Based on your numbers, it would save about four hours a week.', 'I guarantee that you will double your sales in one month!', 'Everyone gets rich.', 'You will never work again.'], B('فيها رقم العميل، مع would و about، وبلا أيّ وعد.', 'The number of the client, with would and about, and no promise.')),
    Q(B('ماذا تكتب قبل مكالمة التفاوض؟', 'What do you write before the negotiation call?'), [B('ما أطلبه، وأقل ما أقبله، وبديلي', 'what I ask, the lowest I accept, and my alternative'), B('كل عيوب العميل التي لاحظتها حتى الآن بالتفصيل', 'all the bad things that I saw in the client so far'), B('لا شيء، أرتجل', 'nothing'), B('رسالة اعتذار', 'an email to say sorry')], B('من يعرف حدّه قبل المكالمة لا يقرره وهو متوتر.', 'If you know your limit, you do not choose it under stress.')),
    Q(B('أيّ عرض مقابل أفضل؟', 'Which counter-offer is best?'), ['For $800, we could leave out the alerts.', 'OK, $800 for all of it, and I will add the report for free.', '$800? No!', 'Whatever you want.'], B('الرقم نزل لأن النطاق صغر، فالسعر بقي منطقياً.', 'The number is lower because the scope is smaller.')),
    Q(B('$900 is fine as long as you ___ in advance.', '$900 is fine as long as you ___ in advance.'), ['pay', 'will pay', 'would pay', 'are pay'], B('as long as شرط مثل if، وبعدها مضارع بسيط.', 'as long as is a condition, and takes the present.')),
    Q(B('You need net 60, and I need net 30. حل وسط:', 'You need net 60, and I need net 30. The middle:'), ['Could we meet halfway at net 45?', 'Could we meet in the halfway at net 90?', 'Net 30 or nothing!', 'Let’s not write it.'], B('كل طرف يتحرك خطوة، و halfway بلا حرف قبلها.', 'Each side moves a step, and halfway needs no in.')),
    Q(B('The deposit is non-negotiable. متى تقول مثلها؟', 'The deposit is non-negotiable. When do you say such a thing?'), [B('نادراً، ومع سبب', 'not often, and with a reason'), B('عن كل بند في العقد كي أبدو قوياً أمامهم', 'about each clause, to look strong'), B('حين أغضب', 'when I am angry'), B('أبداً', 'never')], B('إن كان كل شيء لا تفاوض فيه، فلن تصدَّق في المهم.', 'If nothing is open, they do not believe the important one.')),
    Q(B('السعر تحت حدّك، والنطاق لا يصغر. تكتب:', 'The price is under your limit, and the scope cannot get smaller. You write:'), ["I don't think we can make this work, so I'll step back this time.", 'You wasted my time, and I will tell all my friends about your company.', 'OK, I accept.', '(no answer)'], B('قرار واضح بلا لوم، والباب يبقى مفتوحاً للمستقبل.', 'A clear decision with no blame, and the door stays open.')),
    Q(B('1 × $1,000، و2 × $50، و1 × $150. الـ subtotal:', '1 × $1,000, 2 × $50 and 1 × $150. The subtotal is:'), ['$1,250', '$1,200', '$1,150', '$1,350'], B('1,000 + 100 + 150 = 1,250. واجمع دائماً مرتين.', '1,000 + 100 + 150 = 1,250. Always add it two times.')),
    Q(B('no PO, no payment. ماذا تفعل قبل البدء؟', 'No PO, no payment. What do you do before you start?'), ['Ask: Do you need a PO number on the invoice?', 'Wait for the payment, and ask after two or three months.', 'Invent a number.', 'Stop using invoices.'], B('سؤال واحد قبل البدء يوفر شهراً من الانتظار.', 'One question before you start saves a month.')),
    Q(B('كتبت $480 بدل $400 في فاتورة أرسلتها:', 'You wrote $480 and not $400 on an invoice that you sent:'), [B('credit note بمبلغ $80', 'a credit note for $80'), B('فاتورة أخرى بالرقم نفسه INV-014', 'another invoice with the same number, INV-014'), B('أنتظر أن ينتبهوا', 'wait until they see it'), B('credit note بمبلغ $400', 'a credit note for $400')], B('الفرق 80، والباقي على الفاتورة يبقى 400 صحيحة.', 'The difference is 80, and the invoice then stands at 400.')),
    Q(B('أفضل عنوان لبريد الفاتورة:', 'The best subject for the invoice email:'), ['Invoice INV-014 for $400, due 14 April', 'Hello again from Ali, I hope that you are very well today', 'Invoice', 'Money!!!'], B('المحاسب سيبحث بالرقم أو بالمبلغ بعد أسبوعين.', 'The accountant looks for the number and the amount later.')),
    Q(B('The invoice is overdue. ما معناها؟', 'The invoice is overdue. What does it mean?'), [B('فات موعد دفعها', 'the date to pay it is in the past'), B('دُفعت قبل موعدها بأيام', 'they paid it some days before the date'), B('فيها خطأ', 'it has a mistake'), B('لم تُرسل بعد', 'you have not sent it')], B('due هو الموعد، و overdue بعد أن يمر الموعد.', 'due is the date, and overdue is after the date.')),
    Q(B('We ___ received it yet.', 'We ___ received it yet.'), ["haven't", "didn't", "don't", "wasn't"], B('مع yet مضارع تام: من الماضي حتى هذه اللحظة.', 'yet goes with the present perfect: up to this moment.')),
    Q(B('We’re waiting for our client to pay us. ترد:', 'We’re waiting for our client to pay us. You say:'), ['I understand. Our agreement is separate, though.', 'OK, then I will also wait until they pay you, no problem at all.', 'That’s a lie.', 'Who is your client? I’ll call them.'], B('تفهّم أولاً، ثم حدّ واضح، ثم اقترح خطة دفع.', 'Understand first, be clear, and then offer a plan.')),
    Q(B('أفضل جملة لزيادة السعر:', 'The best sentence for a price increase:'), ['From 1 June, support will go from $80 to $95.', 'So sorry, but maybe the price could be a little higher sometime.', 'The price will raise.', 'Pay more, please.'], B('فيها التاريخ والرقمان معاً، بلا اعتذار ولا غموض.', 'The date and both numbers, with no sorry.')),
    Q(B('من الأسبوع 38: كلمة الواجب في العقد:', 'From week 38: the word for a duty in a contract:'), ['shall', 'may', 'could', 'might'], B('تدل shall و must على واجب، و may على حق أو إذن.', 'shall and must are a duty, and may is a right.')),
    Q(B('من الأسبوع 38: ماذا يفعل change request؟', 'From week 38: what does a change request do?'), [B('يكتب الجديد مع وقته وثمنه', 'it writes what is new, with the time and price'), B('يلغي العقد كله ويبدأ من جديد مع العميل', 'it cancels the full contract and starts again'), B('يطلب خصماً', 'it asks for a discount'), B('يغير كلمة السر', 'it changes the password')], B('ثم موافقة مكتوبة قبل أن تبدأ العمل الجديد.', 'And you get a yes in writing before the new work.')),
    Q(B('من الأسبوع 37: What did you have ___ mind?', 'From week 37: What did you have ___ mind?'), ['in', 'on', 'at', 'into the'], B('have in mind تعني: ما كنت تتوقعه أو تفكر فيه.', 'have in mind is what you were thinking of.')),
    Q(B('من الأسبوع 36: بعد أهم رقم في العرض:', 'From week 36: after the most important number in a talk:'), [B('أتوقف ثانيتين', 'I stop for two seconds'), B('أسرع كي أصل إلى الشريحة التالية قبل السؤال', 'I go faster to reach the next slide'), B('أعتذر', 'I say sorry'), B('أخفض صوتي', 'I speak very quietly')], B('مثل السعر تماماً: الرقم يحتاج إلى صمت كي يُسمع.', 'It is the same with a price: a number needs silence.')),
    Q(B('من الأسبوع 34: الاعتراض هو:', 'From week 34: an objection is:'), [B('معلومة عما يقلقهم', 'information about what worries them'), B('إهانة شخصية يجب أن أرد عليها بقوة', 'an insult, and I must answer it strongly'), B('نهاية البيع', 'the end of the deal'), B('خطأ في اللغة', 'a language mistake')], B('اسأل عنه قبل أن تجيب، فالسبب ليس دائماً السعر.', 'Ask about it before you answer. It is not always the price.')),
    T(B('أكمل بكلمة واحدة: Support is $80 ___ month.', 'Complete with one word: Support is $80 ___ month.'), ['a', 'per', 'each', 'every'], B('نقول a month أو per month، ولا نجمعهما أبداً.', 'a month or per month, and never both.')),
    T(B('أكمل بكلمة واحدة: The price ___ on the scope.', 'Complete with one word: The price ___ on the scope.'), ['depends'], B('It depends on: مع s للمفرد، وبلا is قبل الفعل.', 'depends on: with an s, and with no is.')),
    T(B('أكمل بكلمة واحدة: The price is too ___ for us. (ليست expensive)', 'Complete with one word: The price is too ___ for us. (not expensive)'), ['high'], B('السعر high أو low، أما الخدمة فهي expensive.', 'A price is high or low, and a service is expensive.')),
    T(B('أكمل بكلمة واحدة: It’s worth ___ about support. (ask)', 'Complete with one word: It’s worth ___ about support. (ask)'), ['asking'], B('worth + فعل مع ing دائماً: worth trying, worth reading.', 'worth takes a verb with ing: worth trying, worth reading.')),
    T(B('أكمل بكلمة واحدة: We’ll invoice you ___ the setup.', 'Complete with one word: We’ll invoice you ___ the setup.'), ['for'], B('الترتيب نفسه مع charge و thank: شخص ثم for ثم الشيء.', 'invoice, charge or thank a person for a thing.')),
    T(B('أكمل بكلمة واحدة: We ___ haven’t received the payment. (حتى الآن)', 'Complete with one word: We ___ haven’t received the payment. (up to now, a strong word)'), ['still'], B('still قبل النفي، وهي أقوى من yet في آخر الجملة.', 'still goes before the not, and is stronger than yet.')),
    T(B('من الأسبوع 38. أكمل بكلمة واحدة: We agreed ___ a 30% deposit.', 'From week 38. Complete with one word: We agreed ___ a 30% deposit.'), ['on', 'to'], B('agree on شيء اتفق عليه الطرفان، بلا about.', 'agree on a thing, and not about it, in business.')),
    O(B('رتّب بريد العرض:', 'Put the quote email in order:'), ['Thank you for the call on Tuesday.', "I've attached a quote with three options.", "I'd recommend option B, because it includes the alerts.", 'The quote is valid until 31 March.'], B('شكر، ثم المرفق، ثم توصية بسبب، ثم تاريخ الصلاحية.', 'Thanks, the file, your opinion with a reason, and the date.')),
    O(B('رتّب الرد على طلب الخصم:', 'Put the answer to a discount request in order:'), ['Thank you for telling me your budget.', 'I could do $900 if you pay in advance.', 'For $800, we could leave out the alerts.', 'Which one would work better for you?'], B('شكر، ثم عرضان في كل منهما مقابل، ثم سؤال.', 'Thanks, two offers with a trade in each, and a question.')),
    O(B('رتّب تصحيح الفاتورة:', 'Put the correction of the invoice in order:'), ["I'm sorry, invoice INV-014 has a mistake.", 'It says $480, and it should be $400.', "I've attached a credit note for $80.", 'The due date is the same.'], B('الخبر، ثم الخطأ والصحيح، ثم الحل، ثم ما لم يتغير.', 'The news, wrong and right, the fix, and what did not change.'))
  ]
};
