const { B, Q, T, O } = require('../lib');
const SOL = `**The client file: Sara, tea shop** (an example; all names, numbers and dates are invented)

**1. First call: my summary**
So, just to check that I understood: you get about 50 orders a day by email, Omar types them, and some get lost. You'd like them in one file. Does that sound right?

**2. Quote email**
I've attached a quote with three options, from $700 to $1,500. I'd recommend option B at $1,000, because it includes the alerts. The quote is valid until 31 March.

**3. Negotiation, and what we agreed**
Sara asked for $800. I offered $900 if she pays in advance, or $800 with no alerts. We agreed on $900, paid in advance, with orders and alerts.

**4. Scope, in short**
We will deliver: one workflow, one page of instructions, one call of 60 minutes. Not included: hosting, old orders.
Accepted when: 50 test orders each appear in the file once.

**5. Welcome message**
I'm really looking forward to working with you. Today: could you give me access to the orders mailbox? Wednesday: I'll show you a first version. 6 March: delivery.

**6. Bad news**
I have some bad news about the date: delivery moves from 6 March to 11 March. This is because the email service changed its rules. Option 1: you get everything on 11 March. Option 2: you get new orders on 6 March, and the alerts on 11 March. Which one do you prefer?

**7. A problem, and an apology**
I'm sorry that two orders were lost yesterday. That was my mistake: I should have tested the new format. I've added both orders by hand. From now on, I test each change on a copy first.

**8. A no**
Thanks for thinking of me for the website. I won't be able to take this on right now. I can put you in touch with a colleague.

**9. Invoice and reminder**
Please find attached invoice INV-014 for $80, for support in March. It's due on 14 April.
Just a quick reminder that invoice INV-014 for $80 was due on 14 April. If you've already sent it, please ignore this email.

**10. Renewal**
Our support agreement ends on 14 April next year. Would you like to renew for another year?

`;
module.exports = {
  title: B('مراجعة الشهر العاشر ومشروعه', 'Month 10 review and project'),
  goal: B('تختم الشهر بملف عميل كامل: عشر رسائل من أول مكالمة إلى التجديد، وتسجيل لمكالمة، وبنك جمل. ثم تؤدي اختبار الشهر. يُفتح الأسبوع 41 عندما تحصل على 70% أو أكثر.', 'Close the month with the full file of one client: ten messages from the first call to the renewal, a recording of a call, and a phrase bank. Then take the test of the month. Week 41 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل الأجزاء الأربعة لرد الدعم.', 'Day 1: say the four parts of a support reply.'),
    B('اليوم 2: اعتذر عن خطأ حقيقي في أربع جمل.', 'Day 2: say sorry for a real mistake in four sentences.'),
    B('اليوم 3: قل خبراً سيئاً في أول سطر، ثم خيارين.', 'Day 3: say bad news in the first line, and then two options.'),
    B('اليوم 4: ارفض طلباً في ثلاثة أسطر.', 'Day 4: refuse a request in three lines.'),
    B('اليوم 5: سمِّ محطات العميل الثماني بالترتيب.', 'Day 5: name the eight stops of a client in order.'),
    B('من الأسبوع 39: قل سعرك، ثم اسكت خمس ثوانٍ.', 'From week 39: say your price, and be silent for five seconds.')
  ],
  project: B('**مشروع الشهر العاشر: ملف عميل كامل**. اختر عميلاً واحداً متخيلاً لخدمتك، واكتب في `month-10/`:\n1. `client.md`: عشر رسائل بالترتيب: ملخص أول مكالمة، وعرض السعر، وما اتفقتما عليه بعد التفاوض، والنطاق، والترحيب، وخبر سيئ بخيارين، واعتذار، ورفض، وفاتورة مع تذكير، وتجديد.\n2. **صوت**: مثّل أول مكالمة (10 دقائق على الأقل) مع شخص أو وحدك بالدورين. ثم استمع إليها واكتب ثلاثة أشياء تغيّرها.\n3. `phrases.md`: 60 جملة من هذا الشهر، مرتبة حسب الموقف. لا تضف جملة لم تقلها بصوت عالٍ.\n4. `check.md`: اقرأ الرسائل العشر مرة واحدة متتابعة: هل الأسعار والتواريخ والأسماء هي نفسها في كلها؟\n\nالعميل متخيل، والأسعار أسعارك. لا تضع بيانات عميل حقيقي.', '**Month 10 project: the full file of one client**. Choose one imagined client for your service, and write in `month-10/`:\n1. `client.md`: ten messages in order: the summary of the first call, the quote, what you agreed after the negotiation, the scope, the welcome, bad news with two options, an apology, a no, an invoice with a reminder, and the renewal.\n2. **Voice**: play the first call (10 minutes or more) with a person, or alone as both people. Then listen to it, and write three things that you would change.\n3. `phrases.md`: 60 sentences from this month, in order by situation. Do not add one that you did not say aloud.\n4. `check.md`: read the ten messages one after the other: are the prices, dates and names the same in all of them?\n\nThe client is imagined, and the prices are yours. Do not use the data of a real client.'),
  doneIf: [
    B('الرسائل العشر كلها عن العميل نفسه، والأرقام لا تتناقض.', 'All ten messages are about the same client, and the numbers agree.'),
    B('الخبر السيئ في أول سطر، ومعه خياران حقيقيان.', 'The bad news is in the first line, with two real options.'),
    B('الاعتذار بلا but وبلا if.', 'The apology has no but and no if.'),
    B('الرفض واضح في الجملة الثانية.', 'The no is clear in the second sentence.'),
    B('التسجيل عشر دقائق أو أكثر، ومعه ثلاث ملاحظات.', 'The recording is ten minutes or more, with three notes.'),
    B('60 جملة، وكل واحدة قلتها بصوت عالٍ.', 'There are 60 sentences, and you said each one aloud.')
  ],
  solution: B(SOL + '**لاحظ**\nالسعر 1,000 في العرض صار 900 بعد التفاوض، ومكتوب لماذا. وبعد ذلك لا يظهر 1,000 مرة أخرى. والتأخير يذكر التاريخ نفسه الذي في رسالة الترحيب (6 مارس). هذا هو معنى أن الملف متسق.', SOL + '**Notice**\nThe price is 1,000 in the quote and 900 after the negotiation, and the file says why. After that, 1,000 does not come again. The bad news uses the same date as the welcome message (6 March). This is what it means when the messages agree.'),
  pitfalls: [
    B('كتابة عشر رسائل منفصلة لعشرة عملاء. القوة في القصة الواحدة.', 'You write ten messages for ten clients. One story is what teaches you.'),
    B('ترك التسجيل إلى آخر يوم، ثم حذفه من الجدول.', 'You leave the recording for the last day, and then you drop it.'),
    B('بنك جمل منسوخ لم تقل منه شيئاً بصوت عالٍ.', 'You copy a phrase bank, and say none of it aloud.'),
    B('الاعتذار في كل رسالة. اعتذر عن خطئك فقط.', 'You say sorry in each message. Say it only for your own mistake.')
  ],
  test: [
    Q(B('أول سطر في رد الدعم:', 'The first line of a support reply:'), ['I can see that two orders are missing.', 'Your request is very important to all of us at the company.', 'Works for me.', 'Read the guide, please.'], B('مشكلته بأرقامه هو، فيعرف أنك قرأت وفهمت.', 'Their problem with their numbers: you read it and got it.')),
    Q(B('رد يقول «وصلتني وأعمل عليها» اسمه:', 'A reply that says «I got it and I am working on it» is a:'), ['holding reply', 'final notice of the contract', 'referral', 'credit note'], B('يرسل بسرعة قبل الحل، وفيه وقت التحديث التالي.', 'It goes out fast, with the time of the next update.')),
    Q(B('I’ll write at 3, even if it ___ finished.', 'I’ll write at 3, even if it ___ finished.'), ["isn't", "won't be", "wouldn't", 'not'], B('بعد even if مضارع بسيط، كما بعد if تماماً.', 'After even if comes the present, the same as after if.')),
    Q(B('The ___ of the problem was a new format.', 'The ___ of the problem was a new format.'), ['cause', 'reason for', 'because', 'due'], B('cause of، أما reason فتأخذ for: the reason for the problem.', 'cause of, and reason takes for: the reason for the problem.')),
    Q(B('أيّ جملة لغتها إيجابية وصادقة؟', 'Which sentence is positive and true?'), ['It looks like this is last month’s file. Could you send the one for March?', 'You sent the wrong file again, so I could not start the work today.', 'Wrong file.', 'Perfect file! (it is wrong)'], B('المعنى واضح، وفيه الخطوة التالية بلا لوم.', 'It is clear, and gives the next step with no blame.')),
    Q(B('العميل يصرخ في الهاتف. ما الذي يزيد الأمر سوءاً؟', 'The client is shouting on the phone. What makes it worse?'), ['Calm down.', 'Go on, I’m listening to you.', 'Which customers are still waiting?', 'Let’s start with those two.'], B('هذه الجملة لا تهدّئ أحداً. الاستماع هو ما يهدّئ.', 'This sentence never calmed anybody. Listening does.')),
    Q(B('I should ___ the new format.', 'I should ___ the new format.'), ['have tested', 'have test', 'had tested', 'tested'], B('should have + تصريف ثالث: خطأ في الماضي.', 'should have + the third form: a mistake in the past.')),
    Q(B('أيّها اعتذار شكلي (non-apology)؟', 'Which one is a non-apology?'), ["I'm sorry if you feel that way.", "I'm sorry that my email wasn't clear to you.", 'That was my mistake.', 'I should have told you.'], B('if تنقل المشكلة إلى شعور العميل، لا إلى ما فعلته.', 'if moves the problem to their feelings, and not to you.')),
    Q(B('I’m sorry ___ the delay.', 'I’m sorry ___ the delay.'), ['for', 'that', 'of', 'to'], B('sorry for + اسم، و sorry that + جملة كاملة.', 'sorry for with a noun, and sorry that with a sentence.')),
    Q(B('كتبت رداً وأنت غاضب. ماذا تفعل؟', 'You wrote an answer while you were angry. What do you do?'), [B('أتركه، ثم أقرؤه بعد أن أهدأ', 'leave it, and read it when I am calm'), B('أرسله الآن كي يعرف العميل ما أشعر به', 'send it now, so that they know how I feel'), B('أضيف علامات تعجب', 'add exclamation marks'), B('أرسله إلى الجميع', 'send it to everybody')], B('والمسودة بلا عنوان في To، كي لا تُرسل بالخطأ.', 'And the To box is empty, so it cannot go by mistake.')),
    Q(B('I have ___ about the date.', 'I have ___ about the date.'), ['some bad news', 'a bad news', 'bad newses', 'one bad news'], B('news لا تُعد: some news أو a piece of news.', 'You cannot count news: some news, or a piece of news.')),
    Q(B('التأخير أكيد، والموعد بعد خمسة أيام. متى تكتب؟', 'You know that you will be late, and the date is in five days. When do you write?'), [B('اليوم', 'today'), B('في يوم الموعد، بعد أن أحاول حتى آخر دقيقة', 'on the day, after I try until the last minute'), B('بعد الموعد', 'after the date'), B('حين يسألون', 'when they ask')], B('خمسة أيام قد تكفي العميل كي يغيّر خطته هو أيضاً.', 'Five days are enough for them to change a plan.')),
    Q(B('It’s late ___ the service changed its rules.', 'It’s late ___ the service changed its rules.'), ['because', 'because of', 'due to', 'as a result'], B('بعدها جملة فيها فعل، فنختار because وحدها.', 'A sentence with a verb follows, so use because.')),
    Q(B('ما الذي يجعل خبر التأخير أسهل على العميل؟', 'What makes a delay easier for the client?'), [B('خياران يختار بينهما', 'two options to choose from'), B('ثلاث صفحات عن الأسباب التقنية كلها', 'three pages with all the technical reasons'), B('كلمة AMAZING', 'the word AMAZING'), B('لا شيء', 'nothing')], B('الاختيار يعيد إليه شيئاً من السيطرة على وقته.', 'A choice gives them back some control of their time.')),
    Q(B('ضاعت بيانات، ولا تعرف كم. تكتب:', 'Data is lost, and you do not know how much. You write:'), [B('ما نعرفه، وما لا نعرفه، ومتى نكتب', 'what we know, what we do not, and when we write again'), B('كل شيء بخير، ولا داعي للقلق أبداً', 'all is well, and there is no need to worry at all'), B('لا شيء حتى أتأكد بعد أسبوع', 'nothing, until I am sure in a week'), B('من المذنب', 'who did it')], B('الطمأنة بلا دليل قد تصير كذبة بعد ساعة واحدة.', 'If you say that all is well and it is not, it is a lie.')),
    Q(B('I’d rather ___ on weekends.', 'I’d rather ___ on weekends.'), ['not work', 'not to work', 'not working', "don't work"], B('would rather + فعل أصلي، والنفي not قبله مباشرة.', 'would rather takes the base verb, with not before it.')),
    Q(B('أفضل رفض:', 'The best no:'), ["Thanks for asking. I won't be able to take this on.", "Maybe, I'm not sure, I'll try to see if I can find a day.", 'No way.', '(no answer for a month)'], B('ينتهي الأمر في سطرين، ويبحث العميل عن غيرك مبكراً.', 'It takes two lines, and they can look for another person.')),
    Q(B('ما الحدّ (boundary) الجيد؟', 'What is a good boundary?'), [B('قاعدة معلنة من أول يوم', 'a rule that you say on day one'), B('غضب مفاجئ بعد سنة من الرد ليلاً', 'sudden anger after a year of answering at night'), B('سرّ لا أخبر به أحداً', 'a secret that I tell nobody'), B('عقوبة', 'a punishment')], B('من يعرف القاعدة من البداية يسهل عليه احترامها.', 'If they know the rule from the start, few break it.')),
    Q(B('We both want this to be easy for your team. ما هذه الجملة؟', 'We both want this to be easy for your team. What is this sentence?'), [B('أرضية مشتركة', 'common ground'), B('إنذار أخير قبل إيقاف العمل', 'a final notice before the work stops'), B('عرض مقابل', 'a counter-offer'), B('اعتذار', 'an apology')], B('ابدأ بها الكلام، قبل أن تقول أين تختلفان.', 'Start with it, before you say where you do not agree.')),
    Q(B('محادثة صعبة: أيّ حقيقة أفضل؟', 'A difficult conversation: which fact is best?'), ['The last three questions waited nine days.', 'You never answer me, and everybody in the team says so.', 'You are slow.', 'I feel bad.'], B('فيها رقم يمكن التحقق منه، بلا never وبلا حكم.', 'A number that you can check, with no never.')),
    Q(B('I’m looking forward to ___ from you.', 'I’m looking forward to ___ from you.'), ['hearing', 'hear', 'heard', 'be hearing'], B('look forward to + ing، وهي في آخر كثير من الرسائل.', 'look forward to takes ing, at the end of many emails.')),
    Q(B('متى تطلب توصية من عميل؟', 'When do you ask a client for a referral?'), [B('بعد أن يشكرك على نتيجة', 'after they thank you for a result'), B('في وسط مشكلة لم تُحل بعد، كي أغيّر الموضوع', 'in the middle of a problem, to change the topic'), B('في أول تحية', 'at the first hello'), B('مع الإنذار الأخير', 'with the final notice')], B('حين يكون راضياً، يسهل عليه أن يذكر اسمك.', 'When they are happy, it is easy to give your name.')),
    Q(B('We’ll have it ___ today.', 'We’ll have it ___ today.'), ['fixed', 'fix', 'to fix', 'fixing it'], B('have + شيء + تصريف ثالث: سيكون مُصلحاً اليوم.', 'have + a thing + the third form: it will be fixed.')),
    Q(B('من الأسبوع 39: الرقم أقل، إذن:', 'From week 39: the number is lower, so:'), [B('آخذ شيئاً في المقابل', 'I get something for it'), B('أعتذر عن السعر الأول الذي قلته لهم', 'I say sorry for the first price that I gave'), B('أضيف عملاً مجانياً', 'I add free work'), B('أخفض الجودة سراً', 'I lower the quality in secret')], B('مثل دفع مقدم، أو نطاق أصغر، أو مدة أطول.', 'Payment in advance, a smaller scope, or a longer time.')),
    Q(B('من الأسبوع 39: The invoice ___ due on 14 April. (اليوم 20 أبريل)', 'From week 39: The invoice ___ due on 14 April. (today is 20 April)'), ['was', 'is', 'has', 'will be'], B('الموعد مضى، فنقول was due، والفاتورة overdue.', 'The date is in the past, so was due, and it is overdue.')),
    Q(B('من الأسبوع 39: أرسلت فاتورة بمبلغ خطأ:', 'From week 39: you sent an invoice with the wrong amount:'), ['a credit note', 'the same number again, with a new amount in the file', 'a final notice', 'a referral'], B('لا تُرسل نسختين بالرقم نفسه، فيرتبك المحاسب.', 'Do not send two copies with the same number.')),
    Q(B('من الأسبوع 38: أيّ شرط قبول أفضل؟', 'From week 38: which acceptance criterion is best?'), ['50 test orders each appear in the file once.', 'The client is really happy with the system in the end.', 'It works well.', 'It is fast.'], B('فيه رقم وحدث، وجوابه نعم أو لا، بلا نقاش طويل.', 'A number and an event, and the answer is yes or no.')),
    Q(B('من الأسبوع 38: indemnify في العقد. تقول:', 'From week 38: you see indemnify in a contract. You say:'), ["I'll have my lawyer look at this one.", "Fine, it's only a word that all contracts have, let's sign.", 'What a nice word!', 'I’ll delete it and tell nobody.'], B('قد تعني أنك تدفع خسائر غيرك بلا أيّ سقف.', 'It may mean that you pay the losses of others.')),
    Q(B('من الأسبوع 37: أفضل سؤال مفتوح:', 'From week 37: the best open question:'), ['What happens when an order gets lost?', 'Do you have a problem with your orders, yes or no?', 'Is it bad?', 'You want alerts, right?'], B('يبدأ بـ What، فيحكي العميل قصة بدل كلمة.', 'It starts with What, so they tell you a story.')),
    Q(B('من الأسبوع 37: آخر دقيقة في أول مكالمة:', 'From week 37: the last minute of the first call:'), [B('ملخص وخطوة لها يوم', 'a summary, and a step with a day'), B('أسأله عن رأيه في السياسة والأخبار', 'a question about politics and the news'), B('أغلق فجأة', 'I hang up at once'), B('أطلب المال', 'I ask for the money')], B('إن انتهت المكالمة بلا خطوة، غالباً تنتهي القصة.', 'With no next step, it is often the end of the story.')),
    Q(B('من الأسبوع 34: You have a point. تعني:', 'From week 34: You have a point. It means:'), [B('كلامك فيه حق', 'what you say is right in part'), B('عندك نقطة سوداء على الشاشة أمامك', 'there is a black point on your screen'), B('أنت مخطئ', 'you are wrong'), B('انتهى الكلام', 'the talk is over')], B('هذا اعتراف صادق بما هو صحيح، ثم تضيف رأيك أنت.', 'You say what is right before you add your opinion.')),
    Q(B('من الأسبوع 35: الملاحظة الجيدة تتكلم عن:', 'From week 35: good feedback is about:'), [B('ما حدث', 'what happened'), B('شخصية زميلك وطباعه منذ عرفته', 'the character of your colleague since you met'), B('الطقس', 'the weather'), B('ما يقوله الآخرون عنه', 'what others say about them')], B('الفعل يمكن تغييره، أما الحكم على الشخص فيؤذي.', 'They can change an action. A judgement only hurts.')),
    T(B('أكمل بكلمة واحدة: Thanks ___ telling me so quickly.', 'Complete with one word: Thanks ___ telling me so quickly.'), ['for'], B('thanks for + ing: أول جملة جيدة في رد الدعم.', 'thanks for takes ing: a good first line in a support reply.')),
    T(B('أكمل بكلمة واحدة: That was my ___ . (خطأ)', 'Complete with one word: That was my ___ . (I did it wrong)'), ['mistake', 'fault', 'error'], B('جملة قصيرة تنهي نصف الغضب، بلا but بعدها.', 'A short sentence, with no but, ends half of the anger.')),
    T(B('أكمل بكلمة واحدة: She prefers option 2 ___ option 1.', 'Complete with one word: She prefers option 2 ___ option 1.'), ['to', 'over'], B('نقول prefer A to B، ولا تأتي than بعد prefer.', 'We say prefer A to B, and never use than here.')),
    T(B('أكمل بكلمة واحدة: I’d advise ___ sending passwords by email. (ضد)', 'Complete with one word: I’d advise ___ sending passwords by email. (not to do it)'), ['against'], B('advise against + ing: أنصح بألا تفعل ذلك.', 'advise against with ing says that it is a bad idea.')),
    T(B('أكمل بكلمة واحدة: I wish I ___ asked earlier.', 'Complete with one word: I wish I ___ asked earlier.'), ['had', "'d"], B('حين تتكلم wish عن الماضي، تأخذ had + تصريف ثالث.', 'A wish about the past takes had + the third form.')),
    T(B('أكمل بكلمة واحدة: Would you like to ___ for another year? (تجدّد)', 'Complete with one word: Would you like to ___ for another year? (make it go on)'), ['renew'], B('renew an agreement: يجدّد الاتفاق، والاسم renewal.', 'You renew an agreement, and the noun is renewal.')),
    T(B('من الأسبوع 39. أكمل بكلمة واحدة: Could we meet ___ at net 45?', 'From week 39. Complete with one word: Could we meet ___ at net 45?'), ['halfway'], B('meet halfway: كل طرف يتحرك خطوة نحو الآخر.', 'meet halfway: each side moves one step to the other.')),
    O(B('رتّب الاعتذار:', 'Put the apology in order:'), ["I'm sorry that my email wasn't clear.", 'I should have added an example.', "I've sent a new version today.", 'From now on, I add one each time.'], B('ما حدث، ثم مسؤوليتي، ثم الإصلاح، ثم ما تغيّر.', 'What happened, that it is mine, the fix, and the change.')),
    O(B('رتّب الخبر السيئ:', 'Put the bad news in order:'), ['The delivery moves to 11 March.', 'This is because the service changed its rules.', "I'd suggest that you get new orders on the 6th.", 'Does that work for you?'], B('الخبر أولاً، ثم سبب واحد، ثم اقتراح، ثم سؤال.', 'The news first, one reason, an idea, and a question.')),
    O(B('رتّب محطات العميل:', 'Put the stops of the client in order:'), ['the first call', 'the quote', 'the contract', 'the invoice', 'the renewal'], B('هذه هي رحلة الشهر كله، من الأسبوع 37 إلى 40.', 'This is the full month, from week 37 to week 40.'))
  ]
};
