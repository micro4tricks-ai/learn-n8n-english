const { B, Q, T, O } = require('../lib');
const SOL = `**1. The answer to the first message**
Hi Noor,

Thank you for your message. At the moment, your team types every order by hand, and this takes about two hours a day. Did I understand you correctly?

I have three questions before I send you a proposal:
1. Where do the orders come from: only the website, or the phone too?
2. How many orders do you get on a busy day?
3. When would you like to start?

Best regards,
Karim

**2. The proposal**
**Problem:** At the moment, your team types every order from the website into a sheet. This takes about two hours a day. As a result, some orders go out late.
**Solution:** We will build a workflow that adds each new order to your sheet and sends a message to your team chat.
**Deliverables:** one tested workflow, a two-page guide, and one training call of 45 minutes
**Out of scope:** changes to the website, and orders that come by phone
**Timeline:** three weeks, from 7 March to 28 March 2027
**Price:** $1,200 in total. It includes two rounds of changes.
**Next step:** Reply by 25 February, and we start on 7 March.

**3. The answer to "Can you give me 25% off?"**
I understand. What budget do you have in mind? We can't take 25% off for the same work. If we replace the training call with a short video, we can do it for $1,000. Would that work for you?

**4. The answer to "Can you add a weekly sales report too?"**
That's a good idea. It's outside the current scope, but I'm happy to price it separately. It would take two more days and cost $200. We could start it after 28 March.

**5. The agreement**
Thank you for the call. Here is what we agreed:
**Scope:** one tested workflow, a two-page guide and a short video
**Not included:** website changes, phone orders and the weekly report
**Price:** $1,000 in total
**Payment:** 40% ($400) upfront, and 60% ($600) within 14 days of delivery
**Dates:** we start on 7 March and deliver by 28 March 2027, as long as we get a test account by 7 March
Please reply "I agree" by Thursday, or tell me what to change.

**6. The first invoice**
Invoice number: INV-014
Invoice date: 28 February 2027
Due date: 7 March 2027
Description: Order workflow, first payment (40% of $1,000)
Total due: $400

Please find attached invoice INV-014 for $400. It is due on 7 March.

`;
module.exports = {
  title: B('مراجعة الشهر الرابع والاختبار', 'Month 4 review and test'),
  goal: B('تراجع الأسبوع والشهر الرابع كله، وتسلّم مشروع الشهر: كل ما يُكتب بين أول رسالة من عميل وأول فاتورة. ثم تؤدي الاختبار. يُفتح الأسبوع 17 عندما تحصل على 70% أو أكثر.', 'Review the week and all of month 4, and hand in the month project: everything that you write between the first message of a client and the first invoice. Then take the test. Week 17 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: اكتب من الذاكرة الأجزاء السبعة للعرض، ومثالاً على سطر خارج النطاق.', 'Day 1: write the seven parts of a proposal from memory, and one example of a line that is out of scope.'),
    B('اليوم 2: قل سعراً، وخصماً بالدولار، وسياسة استرداد، بصوت عالٍ.', 'Day 2: say a price, a discount in dollars, and a refund policy out loud.'),
    B('اليومان 3 و4: خمس جمل بـ If you …, we can …، وثلاث مرات لا مع بديل.', 'Days 3 and 4: five sentences with If you …, we can …, and say no three times with another option.'),
    B('اليوم 5: لخّص اتفاقاً في ستة أسطر، ثم اقرأه بحثاً عن كل كلمة تُفهم بطريقتين.', 'Day 5: sum up an agreement in six lines, and then look for every word that has two meanings.'),
    B('من الأسبوع 13: رسالة قصيرة فيها طلب ووقت. ومن الأسبوع 14: ملخص اجتماع بـ said و asked.', 'From week 13: a short message with a request and a time. From week 14: a meeting summary with said and asked.'),
    B('من الأسبوع 15: ملاحظة مراجعة من ثلاثة أجزاء، ورد عليها.', 'From week 15: a review comment in three parts, and an answer to it.')
  ],
  project: B('**مشروع الشهر الرابع: من أول رسالة إلى الاتفاق**. عميلة متخيَّلة اسمها Noor عندها متجر على الإنترنت، وكتبت لك:\n\n> Hi, my team types every order from the website into a sheet. It takes 2 hours every day and sometimes orders go out late. Can you help? How much?\n\nاكتب في `month-04-client.md` ستة نصوص:\n1. **الرد الأول**: أعد المشكلة بكلماتك، واسأل ثلاثة أسئلة.\n2. **العرض** بأجزائه السبعة.\n3. **الرد** على: Can you give me 25% off?\n4. **الرد** على: Can you add a weekly sales report too?\n5. **إيميل الاتفاق** مع شروط الدفع.\n6. **أول فاتورة**، مع إيميلها القصير.\n\nثم مثّل مكالمة التفاوض بصوتك في دقيقتين، وسجّلها لنفسك.\n\nالأسماء والأسعار هنا متخيَّلة. وهذا تدريب على اللغة، لا نموذج عقد: في العمل الحقيقي يراجع العقدَ مختص في بلدك.', "**Month 4 project: from the first message to the deal**. An imagined client, Noor, has an online shop, and she writes to you:\n\n> Hi, my team types every order from the website into a sheet. It takes 2 hours every day and sometimes orders go out late. Can you help? How much?\n\nWrite six texts in `month-04-client.md`:\n1. **The first answer**: say the problem in your own words, and ask three questions.\n2. **The proposal** with its seven parts.\n3. **The answer** to: Can you give me 25% off?\n4. **The answer** to: Can you add a weekly sales report too?\n5. **The agreement email** with the payment terms.\n6. **The first invoice**, with its short email.\n\nThen act out the negotiation call in your own voice in two minutes, and record it for yourself.\n\nThe names and the prices here are imagined. This is language practice, and not a model contract: for real work, ask a specialist in your country to read the contract."),
  doneIf: [
    B('كل سطر في Deliverables شيء يستطيع العميل أن يستلمه.', 'Every line under Deliverables is a thing that the client can receive.'),
    B('الأرقام متفقة: الدفعتان معاً تساويان السعر، والتواريخ نفسها في كل النصوص.', 'The numbers agree: the two payments add up to the price, and the dates are the same in every text.'),
    B('الخصم له مقابل، ومكتوب بجملة if بلا will بعدها.', 'You get something back for the discount, in an if sentence with no will after if.'),
    B('الرد على التقرير الأسبوعي ليس نعم مجانية ولا لا جافة.', 'The answer about the weekly report is not a free yes and not a cold no.'),
    B('كل شهر مكتوب بالحروف، وكل موعد فيه by أو within أو on.', 'Every month is a word, and every date has by, within or on.'),
    B('قرأ شخص آخر إيميل الاتفاق، وقال لك: كم سأدفع، ومتى، وماذا سأستلم.', 'Another person read the agreement email and could tell you how much, when, and what they receive.')
  ],
  solution: B(SOL + '**لاحظ**\nالسعر نزل من $1,200 إلى $1,000 لأن المكالمة صارت مقطع فيديو قصيراً. و 400 + 600 = 1,000. والتقرير الأسبوعي ظهر تحت Not included حتى لا يظنه أحد داخل السعر.', SOL + '**Notice**\nThe price went down from $1,200 to $1,000 because a short video replaced the call. And 400 + 600 = 1,000. The weekly report is under Not included, so nobody thinks that it is in the price.'),
  pitfalls: [
    B('عرض يبدأ بصفحة عن شركتك. العميلة تبحث عن مشكلتها هي.', 'A proposal that starts with a page about your company. Clients look for their own problem.'),
    B('خصم بلا مقابل. في المشروع القادم سيُطلب منك خصم أكبر.', 'A discount for nothing. In the next project they will ask for a bigger one.'),
    B('نعم سريعة لطلب صغير خارج النطاق. عشرة طلبات صغيرة تساوي مشروعاً ثانياً.', 'A quick yes to a small request outside the scope. Ten small requests are a second project.'),
    B('السعر في العرض $1,000 وفي الفاتورة $1,200. راجع الأرقام في كل النصوص معاً قبل الإرسال.', 'The price is $1,000 in the agreement and $1,200 on the invoice. Check the numbers in all the texts together before you send them.')
  ],
  test: [
    Q(B('أول جزء في العرض:', 'The first part of a proposal is:'), ['the problem', 'the bank account and the payment terms', 'the price', 'the invoice'], B('العميل يريد أن يرى أولاً أنك فهمت ما يتعبه.', 'The client first wants to see that you understood what is hard.')),
    Q(B('أيّها لا يصلح في Deliverables؟', 'Which one can NOT go under Deliverables?'), ['a better feeling at work', 'a guide of two pages with pictures', 'one tested workflow', 'a training call'], B('الشعور لا يُستلم. نكتب فقط ما يصل إلى العميل.', 'Nobody can receive a feeling. We write only things that arrive.')),
    Q(B('We need a ___ call.', 'We need a ___ call.'), ['30-minute', '30-minutes', '30 of minutes', 'minutes-30'], B('الرقم يصف call، فيبقى minute مفرداً وبينهما شرطة.', 'The number describes call, so minute stays singular, with a hyphen.')),
    Q(B('This price ___ two rounds of changes.', 'This price ___ two rounds of changes.'), ['includes', 'is include', 'including', 'include of'], B('include فعل، وأضفنا s لأن الفاعل this price مفرد.', 'include is a verb, and the s is there because this price is singular.')),
    Q(B('طلب جديد في منتصف المشروع. أفضل رد:', 'A new request comes in the middle of the project. The best answer is:'), ["It's outside the current scope, but I can price it separately.", 'Yes, sure, everything you ask for is free until the end of the project!', 'No.', 'You always ask for more.'], B('لا ترفض ولا تعمل بلا مقابل، بل تعطي الطلب سعره.', 'You do not refuse, and you do not work for free. You give it a price.')),
    Q(B('كيف نكتب ألفين وخمسمئة دولار؟', 'How do we write two thousand five hundred dollars?'), ['$2,500', '$2.500', '2,500 of $', '$25,00'], B('الفاصلة للآلاف، والنقطة للكسور في الإنجليزية.', 'English uses the comma for thousands and the point for smaller parts.')),
    Q(B('How much ___ the plan cost?', 'How much ___ the plan cost?'), ['does', 'is', 'do it', 'has'], B('السؤال مع الفعل cost يحتاج إلى does قبل الفاعل.', 'The question with the verb cost needs does before the subject.')),
    Q(B('The bank takes a small ___ for each transfer.', 'The bank takes a small ___ for each transfer.'), ['fee', 'cost price', 'refund', 'budget'], B('المبلغ الذي ندفعه مقابل خدمة ما اسمه fee.', 'The money that we pay for a service is a fee.')),
    Q(B('كان السعر $80 وصار $60. أيّها صحيح؟', 'The price was $80, and now it is $60. Which is correct?'), ['It went down by $20.', 'It went down by $60 since last week.', 'It went down from $60.', 'It went up by $20.'], B('حرف by يعطي الفرق بين الرقمين: 80 ناقص 60.', 'by gives the difference between the two numbers: 80 minus 60.')),
    Q(B('خطة $50 في الشهر، وخصم 10% لمن يدفع عن سنة. كم يدفع في السنة؟', 'A plan is $50 a month, with 10% off for a full year. How much is the year?'), ['$540', '$600', '$60', '$590'], B('السنة 600، وعشرة في المئة منها 60، فيبقى 540.', 'A year is 600, ten percent of it is 60, and so 540 is left.')),
    Q(B('أيّ ترتيب صحيح؟', 'Which order is correct?'), ['a simple monthly plan', 'a monthly simple plan', 'a plan simple monthly', 'monthly a simple plan'], B('الرأي قبل النوع: simple ثم monthly ثم الاسم.', 'The opinion goes before the type: simple, monthly, and then the noun.')),
    Q(B('You can ask for a refund ___ 14 days.', 'You can ask for a refund ___ 14 days.'), ['within', 'until', 'since', 'by the'], B('كلمة within مع مدة: في أي يوم قبل نهايتها.', 'within goes with a length of time: on any day before it ends.')),
    Q(B('العميل يقول إن السعر مرتفع. تبدأ بـ:', 'The client says that the price is high. You start with:'), ['What budget do you have in mind?', 'OK, 30% off, and we can start working today!', 'You are wrong.', 'Goodbye.'], B('السؤال أولاً: السبب يحدد ما ستعرضه بعد ذلك.', 'Ask first. The reason tells you what to offer next.')),
    Q(B('If you ___ the data today, we can finish on Sunday.', 'If you ___ the data today, we can finish on Sunday.'), ['send', 'will send', 'sending', 'would sent'], B('بعد if في العرض الحقيقي نستخدم المضارع البسيط.', 'After if in a real offer we use the present simple.')),
    Q(B('عرض أخف، مجرد فكرة: If we ___ the reports, we could do it for $900.', 'A softer offer, only an idea: If we ___ the reports, we could do it for $900.'), ['removed', 'will remove', 'removing', 'are remove'], B('مع could في النصف الثاني يأتي الماضي بعد if.', 'With could in the second half, the past goes after if.')),
    Q(B('Would you be open to ___ in March?', 'Would you be open to ___ in March?'), ['starting', 'start', 'started', 'starts'], B('كلمة to هنا حرف جر، فيأتي بعدها الفعل بـ ing.', 'The word to is a preposition here, so the verb takes ing.')),
    Q(B("We can't ___ two servers. We don't have the money.", "We can't ___ two servers. We don't have the money."), ['afford', 'worth', 'charge', 'owe'], B('الفعل afford: عندنا المال الكافي لشيء ما.', 'afford means to have enough money for a thing.')),
    Q(B('We do not have ___ .', 'We do not have ___ .'), ['enough time', 'time of enough', 'enough of time', 'the time enough it'], B('تأتي enough قبل الاسم، وبعد الصفة: big enough.', 'enough goes before a noun, and after an adjective: big enough.')),
    Q(B('أيّ كلمة أمريكية التهجئة؟', 'Which word has the American spelling?'), ['center', 'centre', 'colour', 'organise'], B('الأمريكية تنتهي بـ er، والبريطانية بـ re: centre.', 'The American word ends with er, and the British one with re: centre.')),
    Q(B("I'll finish the guide ___ Wednesday.", "I'll finish the guide ___ Wednesday."), ['by', 'until', 'within', 'for'], B('الانتهاء يحدث مرة واحدة في الموعد أو قبله.', 'Finishing happens once, on that day or before.')),
    Q(B('The offer is open ___ Friday, and then it ends.', 'The offer is open ___ Friday, and then it ends.'), ['until', 'by', 'in', 'within'], B('العرض يستمر كل هذه المدة، ثم يتوقف: until.', 'The offer goes on all this time, and then it stops: until.')),
    Q(B("We'll deliver on Sunday ___ we get the test account today.", "We'll deliver on Sunday ___ we get the test account today."), ['as long as', 'unless', 'until', 'as long than'], B('شرط: فقط إذا وصلنا الحساب اليوم نسلّم يوم الأحد.', 'It is a condition: we deliver on Sunday only if the account comes today.')),
    Q(B('أفضل طريقة لرفض مشروع:', 'The best way to say no to a project is:'), [B('شكر، ولا واضحة، وبديل', 'thanks, a clear no, and another option'), B('خمسة أعذار طويلة وبلا قرار واضح في النهاية', 'five long excuses and no clear decision at the end'), B('عدم الرد', 'no answer'), B('كلمة maybe', 'the word maybe')], B('العميل يعرف القرار فوراً، ويستطيع أن يكمل طريقه.', 'The client knows the decision at once and can move on.')),
    Q(B('خبر تأخير جيد:', 'A good message about a delay is:'), ["We won't meet Thursday. The new date is Sunday.", 'There may be a small delay at some point, sorry about that.', 'We are late.', 'Please wait.'], B('فيه الموعد القديم والموعد الجديد، فيعرف العميل ماذا يفعل.', 'It has the old date and the new one, so the client can plan.')),
    Q(B('أعطيت زميلك جزءاً من عملك. الفعل:', 'You gave a part of your work to a colleague. The verb is:'), ['delegate', 'turn down', 'extend', 'afford'], B('الفعل delegate: تسلّم مهمة مع ما يلزمها من شرح.', 'delegate means to give a task to somebody, with what they need.')),
    Q(B('We agreed ___ start in March.', 'We agreed ___ start in March.'), ['to', 'on', 'with', 'for'], B('مع فعل نقول agreed to، ومع شيء نقول agreed on.', 'With a verb we say agreed to, and with a thing agreed on.')),
    Q(B('The invoice is ___ on 7 March.', 'The invoice is ___ on 7 March.'), ['due', 'worth', 'upfront of', 'late than'], B('كلمة due تقول آخر يوم للدفع: السابع من مارس.', 'due tells you the last day to pay: 7 March.')),
    Q(B('Can I ___ your charger? I will give it back at noon.', 'Can I ___ your charger? I will give it back at noon.'), ['borrow', 'lend', 'owe', 'spend'], B('أنا آخذ شيئاً وأعيده: borrow. ومن يعطي يفعل lend.', 'I take it and give it back: borrow. The other person lends it.')),
    Q(B('من الأسبوع 15: ملاحظة جيدة على كود:', 'From week 15: a good comment on code is:'), ['Could we give 5 a name? It is hard to understand here.', 'You always write numbers that nobody can understand.', 'Bad code.', 'Why???'], B('عن الكود لا عن الشخص، وفيها سبب واقتراح.', 'It is about the code and not the person, with a reason and an idea.')),
    Q(B('من الأسبوع 14: Lina said that she ___ the tests.', 'From week 14: Lina said that she ___ the tests.'), ['had finished', 'has finish', 'finishing', 'will finished'], B('عند نقل الكلام نرجع خطوة: have finished تصبح had finished.', 'When we report, we go one step back: have finished becomes had finished.')),
    Q(B('من الأسبوع 13: The server is down. I ___ a problem this morning.', 'From week 13: The server is down. I ___ a problem this morning.'), ['ran into', 'ran in to it', 'run out', 'ran up of'], B('الفعل run into: قابلتَ مشكلة لم تكن تتوقعها.', 'run into means to meet a problem that you did not expect.')),
    Q(B('من الأسبوع 12: آخر سطر جيد في إيميل رسمي:', 'From week 12: a good last line in a formal email is:'), ['Best regards,', 'Bye bye, see you later my friend!', 'LOL', 'That is all.'], B('عبارة Best regards مناسبة لأغلب رسائل العمل.', 'Best regards works for most emails at work.')),
    T(B('أكمل بكلمة واحدة: The price is $900 in ___ .', 'Complete with one word: The price is $900 in ___ .'), ['total'], B('العبارة in total: المبلغ كله، ولا شيء يضاف بعده.', 'in total means all the money, and nothing comes on top.')),
    T(B('أكمل بكلمة واحدة: Pay yearly and get 15% ___ .', 'Complete with one word: Pay yearly and get 15% ___ .'), ['off'], B('نقول 15% off: أقل من السعر العادي بهذه النسبة.', 'We say 15% off: this much less than the normal price.')),
    T(B('أكمل بكلمة واحدة: The guide is ___ reading.', 'Complete with one word: The guide is ___ reading.'), ['worth'], B('نقول worth ثم فعل بـ ing: يستحق أن تقرأه.', 'worth and a verb with ing: it is good to read it.')),
    T(B('أكمل بكلمة واحدة: I have to turn ___ the offer.', 'Complete with one word: I have to turn ___ the offer.'), ['down'], B('الفعل turn down يعني أن ترفض عرضاً أو طلباً.', 'turn down means to say no to an offer or a request.')),
    T(B('أكمل بكلمة واحدة: We start on Sunday ___ something changes.', 'Complete with one word: We start on Sunday ___ something changes.'), ['unless'], B('كلمة unless تعني: إلا إذا. والنفي موجود داخلها.', 'unless means if not. The negative is already in the word.')),
    T(B('مشروع بـ $2,000، والدفعة الأولى 40%. كم الدفعة الأولى؟ اكتب الرقم فقط.', 'A project is $2,000, and the first payment is 40%. How much is the first payment? Type only the number.'), ['800', '$800'], B('أربعون في المئة من ألفين تساوي ثمانمئة دولار.', 'Forty percent of two thousand is eight hundred dollars.')),
    T(B('اكتب ماضي cost.', 'Write the past of cost.'), ['cost'], B('فعل شاذ لا يتغير: cost ثم cost، ولا نقول costed هنا.', 'It is irregular and does not change: cost, cost. We do not say costed here.')),
    O(B('رتّب العمل مع عميل:', 'Put the work with a client in order:'), ['Questions', 'Proposal', 'Agreement', 'First invoice'], B('نفهم أولاً، ثم نعرض، ثم نتفق، ثم نطلب الدفع.', 'We understand first, then offer, then agree, and then ask for money.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['If we', 'remove the reports,', 'we can', 'do it for', '$900.'], B('نصف if أولاً مع المضارع، ثم الفاصلة، ثم we can.', 'The if half comes first with the present, then a comma, and then we can.')),
    O(B('رتّب رسالة الرفض:', 'Put the message in order:'), ['Thank you for your offer.', "Unfortunately, we can't start now.", 'We are free from April.', 'Shall we talk then?'], B('شكر، ثم لا، ثم بديل، ثم سؤال يفتح الباب.', 'Thanks, no, another option, and then a question that keeps the door open.'))
  ]
};
