const { B, Q, T, O } = require('../lib');
const SOL = `**My contract pack** (an example for language practice; the client, the names and the prices are invented)

**1. Scope of work**
We will deliver: one workflow that reads order emails and fills in the file; one page of instructions; one training call of 60 minutes.
The following are not included: hosting fees, answering customers, old orders.
The Client will give access to the mailbox by 5 March.
Accepted when: 50 test orders each appear in the file once. The Client will test within five business days.
This price is based on no more than 100 orders a day, in one format. It is valid until 31 March.

**2. Terms**
Price: $1,000. The Client shall pay 30% ($300) before the work starts, 40% ($400) on delivery, and 30% ($300) on acceptance, within 14 days of each invoice.
Either party may end this agreement with 15 days' written notice. The Client shall pay for all work done until that date.
For 30 days after acceptance, the Provider will fix errors in the workflow for free. This does not cover problems caused by changes that the Client makes.
The Client owns the workflow after the final payment.

**3. A contract in plain English** (from the sample)
Section 4: you pay me in 60 days. Section 7: I pay for all damage, with no limit. Section 9: it renews by itself each year.

**4. The email with changes**
Hi Sara, thank you for the contract. Most of it looks good. I'd like to suggest three small changes. They are marked in the attached file.
Section 4: could we change 60 days to 30? I pay for the servers each month.
Section 7: could we add a cap? I'll have my lawyer look at this one.
Section 9: could we say that it ends after a year, unless we both agree in writing?

**5. Green, yellow, red**
Green: net 30, warranty of 30 days. Yellow: net 60, automatic renewal. Red: liability with no limit, indemnify, all my future work.
Last line: before I sign, a lawyer from my country reads it.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجمع ملفاً بلغتك أنت: نطاق عمل، وشروط، وبريد تعديلات، ودليل للبنود الخطرة، ثم تؤدي الاختبار. يُفتح الأسبوع 39 عندما تحصل على 70% أو أكثر.', 'Collect your own pack: a scope of work, terms, an email with changes, and a guide to risky clauses, and then take the test. Week 39 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: سمِّ خمسة أجزاء من عقد خدمات.', 'Day 1: name five parts of a service contract.'),
    B('اليوم 2: قل واجباً وحقاً وممنوعاً.', 'Day 2: say a duty, a right, and something that is not allowed.'),
    B('اليوم 3: اكتب شرط قبول فيه رقم.', 'Day 3: write an acceptance criterion with a number.'),
    B('اليوم 4: قل شروط دفع مجموعها 100%.', 'Day 4: say payment terms that add up to 100%.'),
    B('اليوم 5: اذكر ثلاث علامات تقول لك: محامٍ.', 'Day 5: name three signs that tell you: get a lawyer.'),
    B('من الأسبوع 37: لخّص مكالمة واختمها بخطوة.', 'From week 37: sum up a call, and close it with a step.')
  ],
  project: B('**مشروع الأسبوع: ملف التعاقد**. اكتب في `week-38/` لخدمة تقدمها فعلاً:\n1. `scope.md`: نطاق عمل من صفحة: ما تسلّمه، وما لا يدخل، ودور العميل، وشروط قبول فيها أرقام، وافتراضات، ومدة صلاحية.\n2. `terms.md`: الدفع، والتأخير، والإنهاء، والضمان، والملكية. جمل قصيرة، وفاعل في كل واجب.\n3. `plain.md`: خذ عقداً نموذجياً منشوراً أو شروط أداة تستعملها، واكتب ثلاثة أقسام منه بلغة واضحة.\n4. `changes.md`: بريد تطلب فيه ثلاثة تعديلات مع أسبابها.\n5. `risks.md`: دليلك للبنود الخطرة بثلاثة ألوان.\n\nهذا تدريب لغوي، **وليس عقداً جاهزاً**. لا تستعمله مع عميل حقيقي قبل أن يراجعه محامٍ في بلدك. ولا تضع في الملف عقداً حقيقياً لعميل.', '**Week project: a contract pack**. Write in `week-38/`, for a service that you really offer:\n1. `scope.md`: a scope of work of one page: what you deliver, what is not included, what the client does, acceptance criteria with numbers, assumptions, and until when it is valid.\n2. `terms.md`: payment, late payment, ending, warranty and ownership. Short sentences, and a subject for each duty.\n3. `plain.md`: take a sample contract that is public, or the terms of a tool that you use, and write three of its sections in plain English.\n4. `changes.md`: an email that asks for three changes, with reasons.\n5. `risks.md`: your guide to risky clauses, in three colours.\n\nThis is language practice, and **not a contract that is ready to use**. Do not use it with a real client before a lawyer in your country has read it. And do not put the real contract of a client in the file.'),
  doneIf: [
    B('كل شرط قبول يمكن أن يجاب عنه بنعم أو لا.', 'Each acceptance criterion has a yes or no answer.'),
    B('مجموع الدفعات 100%، وكل دفعة لها حدث.', 'The payments add up to 100%, and each one has an event.'),
    B('لا توجد كلمة soon ولا reasonable ولا if needed.', 'There is no soon, no reasonable and no if needed.'),
    B('كل واجب له فاعل: the Provider أو the Client.', 'Each duty has a subject: the Provider or the Client.'),
    B('الكلمة نفسها للشيء نفسه في كل الملف.', 'You use the same word for the same thing in the full file.'),
    B('آخر سطر يقول إن محامياً سيقرأ العقد قبل التوقيع.', 'The last line says that a lawyer reads the contract before you sign.')
  ],
  solution: B(SOL + '**لاحظ**\nالنسب مكتوبة بالمبالغ أيضاً، ومجموعها 1,000. وقائمة «لا يدخل» فيها ما قد يظنه العميل بديهياً: الطلبات القديمة. والبند 7 لم يناقشه الكاتب وحده، بل أرسله إلى محامٍ.', SOL + '**Notice**\nThe percentages are also written as amounts, and they add up to 1,000. The «not included» list has something that the client may think is clear: the old orders. And the writer did not decide on section 7 alone: a lawyer will read it.'),
  pitfalls: [
    B('نسخ عقد من الإنترنت من دون أن تفهم كل جملة فيه.', 'You copy a contract from the internet, and do not understand each sentence.'),
    B('الخجل من سؤال المال قبل البدء.', 'You are too shy to talk about money before you start.'),
    B('كتابة العقد بلغة صعبة كي يبدو مهنياً. الواضح أقوى.', 'You write it in hard language to look professional. Clear is stronger.'),
    B('قول نعم في الهاتف لشيء غير مكتوب. اكتبه في اليوم نفسه.', 'You say yes by phone to something that is not in writing. Write it the same day.')
  ],
  test: [
    Q(B('أين تجد ما ستسلّمه؟', 'Where do you find what you will deliver?'), ['Scope of work', 'Governing law and signatures of the parties', 'Definitions', 'Signatures'], B('النطاق يقول ماذا، وغالباً يوجد في ملحق منفصل.', 'The scope says what, and it is often in an appendix.')),
    Q(B('the Client بحرف كبير لأنه:', 'The Client has a capital letter because it is:'), [B('كلمة معرّفة في العقد', 'a defined term in the contract'), B('أهم شخص في المشروع، ويجب أن نحترمه', 'the most important person, and we show respect'), B('خطأ مطبعي', 'a typing mistake'), B('اسم مدينة', 'the name of a city')], B('معناه ثابت من التعريف، فلا يتغير بين الصفحات.', 'Its meaning is fixed by the definition on each page.')),
    Q(B('in the event that بلغة واضحة:', 'What is in the event that in plain English?'), ['if', 'when it is a party', 'although', 'before'], B('كلمة من حرفين بدل أربع كلمات، والمعنى نفسه.', 'One word of two letters does the job of four.')),
    Q(B('The Provider ___ deliver the report by 1 March. (واجب)', 'The Provider ___ deliver the report by 1 March. (a duty)'), ['shall', 'may', 'might', 'can'], B('shall و must للواجب، و may للحق أو الخيار.', 'shall and must are a duty, and may is a right or a choice.')),
    Q(B('The Client may end this agreement. ما معناها؟', 'The Client may end this agreement. What does it mean?'), [B('يحق له أن ينهيه', 'the client has the right to end it'), B('ربما ينهيه إن لم يعجبه العمل في النهاية', 'maybe they will end it if they do not like it'), B('يجب أن ينهيه', 'the client must end it'), B('لا يحق له', 'the client has no right to')], B('في العقد may تعطي حقاً، ولا تتكلم عن احتمال.', 'In a contract, may gives a right, and not a chance.')),
    Q(B('The Provider may not hire others. هل يجوز أن تستعين بصديق؟', 'The Provider may not hire others. Can you pay a friend to help?'), [B('لا، إلا بتعديل مكتوب', 'no, not without a change in writing'), B('نعم، فالكلمة تعني ربما لا، وليست أمراً', 'yes, because it only says maybe not'), B('نعم، إن كان رخيصاً', 'yes, if it is cheap'), B('نعم، في الليل فقط', 'yes, but only at night')], B('may not منع. اطلب استثناءً مكتوباً قبل أن تفعل.', 'may not is a no. Ask for an exception in writing first.')),
    Q(B('The passwords shall be changed. ماذا ينقصها؟', 'The passwords shall be changed. What is missing?'), [B('من يفعل ذلك، ومتى', 'who does it, and when'), B('كلمة please كي تكون الجملة أكثر أدباً', 'the word please, to make it more polite'), B('اسم الشركة', 'the name of the company'), B('لا شيء', 'nothing')], B('واجب بلا فاعل ولا موعد يضيع بين الطرفين.', 'A duty with no subject and no date gets lost.')),
    Q(B('Answer ___ two business days.', 'Answer ___ two business days.'), ['within', 'by', 'until', 'since'], B('مدة من يومين تأخذ within، والتاريخ يأخذ by.', 'A length of time takes within, and a date takes by.')),
    Q(B('It ends on 1 June ___ both parties agree to go on.', 'It ends on 1 June ___ both parties agree to go on.'), ['unless', 'if not to', 'until not', 'despite'], B('unless هنا: إلا إذا اتفقا، وعندها يستمر العقد.', 'unless is if not: if they do not agree, it ends.')),
    Q(B('أيّ كلمة قد تكون loophole؟', 'Which words could be a loophole?'), ['reasonable support', 'three hours of support a month by email', 'by 1 March', '50 test orders'], B('كل طرف يفهم reasonable بطريقته، ثم يختلفان.', 'Each side reads reasonable in its own way.')),
    Q(B('أيّ شرط قبول أفضل؟', 'Which acceptance criterion is best?'), ['An alert arrives within five minutes.', 'The system should always be fast and easy to use.', 'It works.', 'No bugs.'], B('فيه حدث ومدة محددة، ويمكن لأيّ شخص أن يجربه بنفسه.', 'It has an event and a time, and any person can test it.')),
    Q(B('The price ___ on 100 orders a day.', 'The price ___ on 100 orders a day.'), ['is based', 'bases', 'is basing', 'based is'], B('is based on: مبني على، بصيغة المجهول دائماً.', 'It is always is based on, in the passive.')),
    Q(B('These criteria ___ in section 3.', 'These criteria ___ in section 3.'), ['are set out', 'is set out', 'are set outed', 'sets out'], B('criteria جمع، و set لا تتغير في التصريف الثالث.', 'criteria is plural, and set stays the same in all forms.')),
    Q(B('العميل يطلب شيئاً خارج النطاق. ترسل:', 'The client asks for something outside the scope. You send:'), ['a change request', 'an angry message about how they always do this', 'nothing, and do it for free', 'an invoice at once'], B('ما الجديد، ولماذا، وكم الوقت والثمن، ثم موافقة مكتوبة.', 'What is new, why, the time and cost, and a yes in writing.')),
    Q(B('This one’s on me. تعني:', 'This one’s on me. It means:'), [B('هدية بلا مقابل', 'it is a gift, and you do not pay'), B('هذا خطئي وسأعتذر عنه في العقد', 'it is my mistake, and I will say so in the contract'), B('الملف عندي', 'I have the file'), B('أنا متعب', 'I am tired')], B('يعرف العميل أنه هدية هذه المرة، لا جزء من العقد.', 'They know that it is a gift, and not part of the contract.')),
    Q(B('سعر $2,000، و deposit نسبته 30%. كم تدفع أولاً؟', 'The price is $2,000, with a deposit of 30%. How much is it?'), ['$600', '$300', '$1,400', '$60'], B('30% من 2,000 هي 600، والباقي 1,400 على دفعات.', '30% of 2,000 is 600, and the other 1,400 comes later.')),
    Q(B('الفاتورة بتاريخ 1 أبريل، net 30. مستحقة في:', 'The invoice is from 1 April, net 30. It is due on:'), ['1 May', '30 April', '1 June', '4 April'], B('أبريل 30 يوماً، فثلاثون يوماً بعد 1 أبريل هي 1 مايو.', 'April has 30 days, so 30 days after 1 April is 1 May.')),
    Q(B('We will wait until the payment ___ .', 'We will wait until the payment ___ .'), ['arrives', 'will arrive', 'arrive', 'is arrive'], B('بعد until و if و when و unless يأتي المضارع.', 'until, if, when and unless all take the present.')),
    Q(B('Either party may end it with ___ notice.', 'Either party may end it with ___ notice.'), ["30 days'", '30 days', '30 day', "30 day's"], B('هذه ملكية لكلمة جمع، فالفاصلة العليا بعد s.', 'It is a plural with a possessive, so the mark is after s.')),
    Q(B('أول ما تنظر إليه في بند liability:', 'What do you look for first in a liability clause?'), [B('هل يوجد سقف؟', 'is there a cap?'), B('هل الخط واضح والهوامش متساوية في الصفحة؟', 'is the font clear, and are the margins equal?'), B('كم كلمة فيه؟', 'how many words does it have?'), B('هل اسمي أولاً؟', 'is my name first?')], B('بلا سقف قد تدفع أكثر بكثير مما كسبته من العمل.', 'With no cap, you may pay much more than you got.')),
    Q(B('NDA تشمل all information for ever. تطلب:', 'An NDA is about all information, for ever. You ask for:'), [B('تحديد المعلومات والمدة', 'a limit on the information and on the time'), B('توقيعها فوراً كي لا يغضب العميل مني', 'nothing, and sign now so that they are not angry'), B('سعراً أقل', 'a lower price'), B('حذف اسم العميل', 'the name of the client to be deleted')], B('مثل: ما كُتب عليه confidential، ولمدة سنتين.', 'For example: what is marked confidential, for two years.')),
    Q(B('The Client ___ the code after the final payment.', 'The Client ___ the code after the final payment.'), ['owns', 'is owning', 'own', 'is own'], B('own فعل حالة، فلا يأخذ ing، ومعه s للمفرد.', 'own is a state verb, so no ing, and it takes an s.')),
    Q(B('فيضان أوقف العمل أسبوعاً. قد ينطبق بند:', 'A flood stops the work for a week. Which clause may apply?'), ['force majeure', 'acceptance criteria for the final delivery', 'renewal', 'definitions'], B('حدث كبير لا يسيطر عليه أحد، ومنع العمل مباشرة.', 'It is a big event that nobody controls, and it stops the work.')),
    Q(B('متى تحتاج إلى محامٍ؟', 'When do you need a lawyer?'), [B('حين أرى indemnify أو مسؤولية بلا حد', 'when I see indemnify, or liability with no limit'), B('فقط بعد أن أوقّع ويحدث خلاف كبير مع العميل', 'only after I sign, and there is a big fight'), B('أبداً، فالإنترنت يكفي', 'never, the internet is enough'), B('حين يكون الخط صغيراً', 'when the letters are small')], B('سؤال قبل التوقيع أرخص بكثير من قضية بعده.', 'A question before you sign costs less than a court after it.')),
    Q(B('من الأسبوع 37: Could you tell me how many orders ___ ?', 'From week 37: Could you tell me how many orders ___ ?'), ['you get', 'do you get', 'you do get it', 'are you get'], B('سؤال غير مباشر، فالترتيب ترتيب جملة عادية.', 'It is an indirect question, so the order is normal.')),
    Q(B('من الأسبوع 37: تلخيصك كان خطأ، والعميل صححه. هذا:', 'From week 37: your summary was wrong, and the client corrected it. This is:'), [B('أنفع لحظة في المكالمة', 'the most useful moment of the call'), B('سبب كافٍ كي أعتذر وأنهي المكالمة فوراً', 'a reason to say sorry and end the call at once'), B('عيب في العميل', 'a problem with the client'), B('مضيعة للوقت', 'a waste of time')], B('وفّر عليك أن تبني حلاً لمشكلة ليست مشكلته.', 'It saved you from building for a problem they do not have.')),
    Q(B('من الأسبوع 37: It retries by itself, ___ means no lost orders.', 'From week 37: It retries by itself, ___ means no lost orders.'), ['which', 'what', 'that it', 'who'], B('which بعد فاصلة تعود على الجملة كلها قبلها.', 'After a comma, which is about the full sentence before.')),
    Q(B('من الأسبوع 36: عنوان الشريحة الجيد:', 'From week 36: a good slide title is:'), [B('جملة تقول النتيجة', 'a sentence that gives the result'), B('كلمة واحدة كبيرة مع شعار الشركة تحتها', 'one big word with the logo of the company'), B('رقم الشريحة', 'the number of the slide'), B('سؤال طويل جداً', 'a very long question')], B('يفهمها الجمهور في ثلاث ثوانٍ، ولو كان شارداً.', 'People get it in seconds, even if they were not listening.')),
    Q(B('من الأسبوع 35: Next time, ___ you tell us a day before?', 'From week 35: Next time, ___ you tell us a day before?'), ['could', 'should', 'did', 'must to'], B('هذا طلب مهذب عن المستقبل، بدل اللوم على ما مضى.', 'It is a polite request for the future, and not blame.')),
    Q(B('من الأسبوع 34: If you pay a deposit, I ___ start on Monday.', 'From week 34: If you pay a deposit, I ___ start on Monday.'), ['can', 'could have', 'started', 'would have'], B('مقايضة واضحة: مضارع بعد if، ثم can أو will.', 'It is a clear trade: the present after if, then can or will.')),
    Q(B('من الأسبوع 25: MUST في وثيقة RFC تشبه في العقد:', 'From week 25: MUST in an RFC is like which word in a contract?'), ['shall', 'may', 'might', 'hereby'], B('كلتاهما واجب لا خيار فيه، و MAY خيار في الاثنتين.', 'Both are a duty, and MAY is a choice in both.')),
    Q(B('اتفقتما في الهاتف على موعد جديد. بعدها:', 'You agreed on a new date by phone. What do you do next?'), ['Write one line, and ask them to confirm.', 'Trust their memory, because they sounded very sure.', 'Nothing.', 'Record them in secret.'], B('سطر واحد في اليوم نفسه يمنع خلافاً بعد شهر.', 'One line on the same day stops a fight a month later.')),
    T(B('أكمل بكلمة واحدة: The offer is valid ___ 31 March.', 'Complete with one word: The offer is valid ___ 31 March.'), ['until', 'till'], B('عبارة valid until تعني صالح حتى نهاية ذلك اليوم.', 'valid until: it is good up to the end of that day.')),
    T(B('أكمل بكلمة واحدة: Please confirm this in ___ . (كتابةً)', 'Complete with one word: Please confirm this in ___ . (not by phone)'), ['writing'], B('نقول in writing بمعنى كتابةً، ولا نقول in written.', 'It is in writing, and never in written.')),
    T(B('أكمل بكلمة واحدة: Hosting is not ___ in the price.', 'Complete with one word: Hosting is not ___ in the price.'), ['included'], B('is not included: تصريف ثالث، وأهم قائمة في النطاق.', 'is not included: third form, and the list that matters.')),
    T(B('أكمل بكلمة واحدة: The payment is ___ on 1 May.', 'Complete with one word: The payment is ___ on 1 May.'), ['due'], B('due on: يوم الاستحقاق، وبعده يُعدّ الدفع متأخراً.', 'due on gives the day, and after it the payment is late.')),
    T(B('أكمل بكلمة واحدة: Could we agree ___ net 30?', 'Complete with one word: Could we agree ___ net 30?'), ['on', 'to'], B('agree on شيء، و agree with شخص، و agree to فعل.', 'agree on a thing, with a person, and to do something.')),
    T(B('أكمل بكلمة واحدة: I’ll ___ my lawyer look at it.', 'Complete with one word: I’ll ___ my lawyer look at it.'), ['have', 'let'], B('have ثم شخص ثم فعل أصلي: يفعل ذلك من أجلك.', 'have, a person, and the base verb: they do it for you.')),
    T(B('من الأسبوع 37. أكمل بكلمة واحدة: We’re a good ___ . (مناسبان)', 'From week 37. Complete with one word: We’re a good ___ . (right for each other)'), ['fit', 'match'], B('a good fit: يناسب أحدنا الآخر، في العمل أو المشروع.', 'a good fit is right for each other, in a job or a project.')),
    O(B('رتّب الدفع:', 'Put the payment terms in order:'), ['The Client shall pay', '30% before the work starts,', '40% on delivery,', 'and 30% on acceptance.'], B('بترتيب الزمن، والمجموع 100%: قبل، ثم عند التسليم، ثم القبول.', 'In the order of time, and it adds up to 100%.')),
    O(B('رتّب بريد التعديلات:', 'Put the email in order:'), ['Thank you for the contract.', 'Most of it looks good.', 'In section 7, could we add a cap?', 'Happy to talk about it.'], B('شكر، ثم الجيد، ثم طلب مع رقم القسم، ثم باب مفتوح.', 'Thanks, what is good, the request, and an open door.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['This agreement renews', 'each year', 'unless one party', 'ends it in writing.'], B('الأصل أن العقد يتجدد، ثم الاستثناء بعد unless.', 'First the rule, and then the exception after unless.'))
  ]
};
