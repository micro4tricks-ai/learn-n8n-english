const { B, Q, T, O } = require('../lib');
const SOL = `**My interview pack** (a short example; the person, the companies and all of the numbers are invented)

**1. My story (two minutes, four words on a card: hand work, itself, 60 to 33, scale)**

I take work that people do by hand, and I make it run by itself. I spent six years working in a warehouse, so I know what happens when the system is wrong. At a small shop, we were a team of four. I designed the order flow and trained the shop, and together we cut late orders from 60 a month to 33. Now I want to do it at a bigger scale, and that's why I applied here.

**2. My failure**

I sent 300 customers the wrong price. I had tested it on two rows, not on the real list. That was my mistake, and I should have asked for a second pair of eyes. We wrote to every customer before noon. Now a second person checks a sample before we send anything. That was two years ago, and it hasn't happened again.

**3. A design choice (from a 45-minute talk)**

So we need orders from three shops, about 2,000 a day, and no order can be lost. That's about 6,000 messages a day, or one a second at the busy time, so one small server is enough. One option is to answer each message right away, but if we stop, we lose the order. The other option is a queue. Given that no order can be lost, I'd go with the queue. If it was only a chat, I'd choose the simple way.

**4. My three questions**

Why is this role open? Can you tell me about the last time the team changed its mind? What's the hardest part of this job that isn't in the job ad?

**5. Two offers (in riyals)**

| | A | B |
|---|---|---|
| Base (12 months) | 180,000 | 198,000 |
| Bonus (not sure) | 18,000 | 0 |
| Signing bonus | 10,000 | 0 |
| Year one, if the bonus comes | 208,000 | 198,000 |
| Year two, if the bonus comes | 198,000 | 198,000 |
| Year two, with no bonus | 180,000 | 198,000 |

I'd choose B, because all of it is sure. If A could put the bonus in the base, I'd think again.

**6. My email**

Thank you for the offer. I'm really happy about it. Based on the level we discussed, would you be able to add two days from home? I'll give you my answer by Thursday.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجهّز ملف مقابلاتك كاملاً وتجرّبه مع شخص. يُفتح الأسبوع 47 عندما تحصل على 70% أو أكثر.', 'Make your full interview pack, and try it with a person. Week 47 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل خيطك في جملة، ثم قصة فيها we ثم I.', 'Day 1: say your line in one sentence, and then a story with we and I.'),
    B('اليوم 2: احسب حملاً بصوت عالٍ، وانتهِ بقرار.', 'Day 2: work out a load aloud, and end with a decision.'),
    B('اليوم 3: قل فشلاً في خمس جمل، أكثر من نصفها عمّا تغيّر.', 'Day 3: tell a failure in five sentences, with more than half on what changed.'),
    B('اليوم 4: اسأل ثلاثة أسئلة تطلب مثالاً حدث.', 'Day 4: ask three questions that need an example that happened.'),
    B('اليوم 5: قارن عرضين لسنتين، وقل اختيارك.', 'Day 5: compare two offers for two years, and say your choice.'),
    B('من الأسبوع 45: ابدأ طلباً بالخلاصة، ثم السبب.', 'From week 45: start a request with the main point, and then the reason.')
  ],
  project: B('**مشروع الأسبوع: ملف المقابلة**. اختر إعلان وظيفة حقيقياً. في `week-46/`:\n1. `story.md`: قصتك (250 كلمة على الأكثر) وبطاقة بأربع كلمات، وتسجيل لها.\n2. `stories.md`: ثماني قصص، كل قصة أربعة أسطر. إن نقصت واحدة فاكتب: ليست عندي بعد.\n3. تسجيل **30 دقيقة** لتصميم نظام مع صديق يقاطعك، أو وحدك.\n4. `questions.md`: خمسة أسئلة لهم، وجواب Why this company?\n5. `offer.md`: جدول عرضين مخترعين لسنتين، واختيارك، وبريد الطلب.\n\nثم **مقابلة تجريبية من 30 دقيقة** مع شخص. اطلب منه شيئاً واحداً تبقيه وشيئاً واحداً تغيّره.\n\nلا تضع في الملف راتبك الحقيقي ولا أسماء زملاء كاملة.',
    '**Project of the week: the interview pack**. Choose a real job ad. In `week-46/`:\n1. `story.md`: your story (250 words at most), a card with four words, and a recording.\n2. `stories.md`: eight stories, with four lines each. If one is missing, write: I do not have it yet.\n3. A **30-minute** recording of a system design with a friend who stops you, or alone.\n4. `questions.md`: five questions for them, and your answer to Why this company?\n5. `offer.md`: a table of two invented offers for two years, your choice, and the email with your request.\n\nThen do a **30-minute practice interview** with a person. Ask them for one thing to keep, and one thing to change.\n\nDo not put your real salary or the full names of colleagues in the pack.'),
  doneIf: [
    B('قصتك في دقيقتين أو أقل، وفيها رقمان على الأقل.', 'Your story takes two minutes or less, and has at least two numbers.'),
    B('كل قصة صحيحة، وتستطيع الجواب عن ثلاثة أسئلة عنها.', 'Each story is true, and you can answer three questions about it.'),
    B('أكثر من نصف قصة الفشل عمّا فعلته بعدها.', 'More than half of the failure story is about what you did after it.'),
    B('نقاش التصميم بدأ بأسئلة، وفيه حساب انتهى بقرار.', 'The design talk started with questions, and has maths that ends with a decision.'),
    B('جدول العرضين يفصل المضمون عن غير المضمون.', 'The table of offers shows what is sure and what is not.'),
    B('أجريت مقابلة تجريبية، وكتبت شيئاً واحداً غيّرته بعدها.', 'You did a practice interview, and wrote one thing that you changed after it.')
  ],
  solution: B(SOL + '**لاحظ**\nفي السنة الأولى يبدو A أعلى بعشرة آلاف. لكن 18,000 منها غير مضمونة: بدونها يصبح A 190,000 فقط، أي أقل من B. لذلك في الجدول سطر «بلا مكافأة»، ولذلك يكتب الجواب متى يتغير الاختيار.', SOL + '**Notice**\nIn year one, A looks higher by ten thousand. But 18,000 of it is not sure: without it, A is only 190,000, and that is less than B. This is why the table has a line «with no bonus», and why the answer says when the choice would change.'),
  pitfalls: [
    B('تحفظ نصاً كاملاً، ثم تتجمد عند سؤال مختلف.', 'You learn a full text, and then freeze at a different question.'),
    B('تبدأ بالرسم قبل أن تسأل من سيستعمل النظام.', 'You start to draw before you ask who will use the system.'),
    B('تحكي عن خلاف، والطرف الآخر فيه بلا أي سبب جيد.', 'You tell a disagreement where the other person has no good reason.'),
    B('تقارن راتبين وتنسى أن المكافأة قد لا تأتي.', 'You compare two salaries, and forget that the bonus may not come.')
  ],
  test: [
    Q(B('What level is this role? متى تسأله؟', 'What level is this role? When do you ask it?'), [B('مبكراً، قبل العرض', 'early, before the offer'), B('بعد سنة من العمل، حين يعرفونك جيداً', 'after a year of work, when they know you well'), B('لا أسأله', 'never'), B('يوم التوقيع', 'on the day that I sign')], B('المستوى يحدد المتوقع منك ويحدد مدى الراتب أيضاً.', 'The level decides what they expect, and the pay range.')),
    Q(B('الجملة الصحيحة:', 'The right sentence:'), ['I spent six years working in a warehouse.', 'I spent six years to work in a very big warehouse.', 'I spent six years for work.', 'I spend six years ago.'], B('spend + وقت + فعل ينتهي بـ -ing، بلا أي حرف جر.', 'spend + time + a verb with -ing, and nothing between.')),
    Q(B('كنتم أربعة وصممت أنت جزءاً. أيّ جملة صادقة وواضحة؟', 'You were four, and you designed one part. Which is true and clear?'), ['We were a team of four. I designed the order flow.', 'I built it all, and the other three people watched me do it.', 'We did everything.', 'It was built.'], B('حجم الفريق، ثم دورك أنت، بلا زيادة وبلا اختفاء.', 'The size of the team and your part, no more and no less.')),
    Q(B('influence without authority يعني:', 'influence without authority means:'), [B('إقناع من لا يعمل تحت إدارتك', 'to convince people who do not report to you'), B('أن تعمل بلا مدير وتقرر كل شيء وحدك', 'to work with no manager, and decide it all alone'), B('أن تأمر الناس', 'to give orders'), B('أن تسكت', 'to stay quiet')], B('تقنع بالدليل وبفهم ما يهمهم، لا بالمنصب والأوامر.', 'You use evidence and what they care about, not a title.')),
    Q(B('It was a cross-functional project. من كان فيه؟', 'It was a cross-functional project. Who was in it?'), [B('المالية والمبيعات والتقنية', 'finance, sales and tech'), B('ثلاثة مبرمجين من الفريق نفسه في الغرفة نفسها', 'three developers from one team in one room'), B('أنا وحدي', 'only me'), B('العملاء فقط', 'only customers')], B('أقسام مختلفة تعمل على هدف واحد، ولكل منها همّه.', 'Different departments with one goal, and different worries.')),
    Q(B('سألوك عن قيادة فريق، ولم تفعل ذلك:', 'They ask about leading a team, and you never did:'), ["Not officially. I've trained two people.", 'Yes, I led about forty people, but I forgot their names.', 'It is a secret.', 'Why?'], B('أقرب شيء صحيح. والقصة المخترعة قد يتحققون منها.', 'It is the closest true thing. They may check a story.')),
    Q(B('Design a booking system. أول جملة لك:', 'Design a booking system. Your first sentence:'), ['Before I start, can I ask who will use it?', 'I will use ten servers, three queues and a very big database.', 'That is easy.', 'I need a week.'], B('الأسئلة أولاً، ثم التلخيص، ثم الرسم والتفاصيل.', 'Questions first, then say it back, and then draw.')),
    Q(B('4,000 رسالة في اليوم خلال عشر ساعات. كم في الساعة؟', '4,000 messages a day in ten hours. How many an hour?'), ['400', '40', '4,000', '167'], B('4,000 ÷ 10 = 400 في الساعة، أي نحو سبع في الدقيقة.', '4,000 ÷ 10 = 400 an hour, or about seven a minute.')),
    Q(B('Payments are ___ scope. (لن نصممها)', 'Payments are ___ scope. (we will not design them)'), ['out of', 'out from', 'outside of the', 'off'], B('out of scope: خارج الحدود. وعكسها in scope.', 'out of scope, and the opposite is in scope.')),
    Q(B('الجملة الصحيحة:', 'Choose the right question:'), ['How many users will it have?', 'How many users it will have in the first year?', 'How many users will have it be?', 'How much users will it have?'], B('will قبل الفاعل في السؤال، وusers تُعدّ فمعها many.', 'will comes before the subject, and users takes many.')),
    Q(B('Given that no order can be lost, … أيّ تكملة؟', 'Given that no order can be lost, … Which end is right?'), ["I'd go with the queue.", "I'd go with the way that loses only a few orders a day.", 'I like orders.', 'the queue it is good.'], B('السبب يقود إلى الاختيار، وI’d go with اختيار مهذب.', 'The reason leads to the choice, in a polite form.')),
    Q(B('أيّ جزء هو single point of failure؟', 'Which one is a single point of failure?'), [B('قاعدة بيانات واحدة يحتاجها الجميع', 'one database that everything needs'), B('خادمان متشابهان يعمل أحدهما إن توقف الآخر', 'two servers, where one works if the other stops'), B('تقرير أسبوعي', 'a weekly report'), B('زر في صفحة', 'a button on a page')], B('إن توقفت توقف كل شيء، ولا بديل جاهز عنها.', 'If it stops, all of it stops, and nothing takes its place.')),
    Q(B('المقابِل يعترض على تصميمك. تقول:', 'The interviewer does not agree with your design. You say:'), ["That's a good point. Let me fix that.", 'I have done this for years, so please let me finish first.', 'No.', 'You asked a bad question.'], B('الاعتراض تلميح في أغلب الأحيان، لا هجوم عليك.', 'Most of the time it is a hint, and not an attack.')),
    Q(B('أيّ جواب فشل حقيقي؟', 'Which one is a real failure?'), ['I sent 300 customers the wrong price.', 'My problem is that I care too much about good work.', 'My last boss was bad.', 'I never fail.'], B('حدث محدد له حجم واضح، وكان لك أنت دور فيه.', 'It happened, it has a size, and you had a part in it.')),
    Q(B('When I pressed Send, I ___ the list.', 'When I pressed Send, I ___ the list.'), ["hadn't checked", "haven't checked", "wasn't check", "don't check"], B('حدثان في الماضي، والأسبق منهما يأخذ had.', 'Two things in the past: the earlier one takes had.')),
    Q(B('كتابة صحيحة لما تسمعه «شُدَف»:', 'What you hear is «shudav». How do you write it?'), ["should've", 'should of', 'should off', 'shoulda of'], B('should have مختصرة. و of لا تأتي بعد should أبداً.', 'It is short for should have. of never comes after should.')),
    Q(B('قصة خلاف جيدة تنتهي بـ:', 'A good story about a disagreement ends with:'), ['It turned out he was right, and we still work well together.', 'I won, and he had to say sorry to me in front of the team.', 'He left the company.', 'I never spoke to him again.'], B('النتيجة وحال العلاقة بعدها، لا من انتصر.', 'The result and how you work together now, not who won.')),
    Q(B('الجملة الصحيحة:', 'Which sentence is right?'), ['I taught her how to do it.', 'I learned her how to do it in a very short time.', 'I teached her to do.', 'I learned to her it.'], B('teach: تعلّم غيرك. و learn: تتعلم أنت. الماضي taught.', 'You teach another person, and you learn for yourself.')),
    Q(B('كيف تُظهر قيمة من قيم الشركة؟', 'How do you show one of their leadership principles?'), [B('أحكي ما فعلته، وأترك القيمة تظهر', 'tell what I did, and let them see it'), B('أكرر كلمات صفحتهم في كل جملة أقولها', 'say the words of their page in every sentence'), B('أمدح المدير', 'say nice things about the manager'), B('أحفظ الصفحة', 'learn the page by heart')], B('الفعل يكفي: اتصلت بعشرة عملاء قبل أن نغيّر شيئاً.', 'What you did is enough: I called ten customers first.')),
    Q(B('أيّ سؤال يطلب مثالاً حدث؟', 'Which question asks for an example that happened?'), ['Who was the last person to move up, and how long did it take?', 'Do you have good chances for growth here in this company?', 'Is it nice here?', 'Do people grow?'], B('جوابه اسم ومدة، فلا يكفي أن يقولوا: نعم، كثيراً.', 'The answer is a person and a time, so yes is not enough.')),
    Q(B('You need to sign today. هذه:', 'You need to sign today. This is:'), ['a red flag', 'a green flag, because they really want me', 'a take-home', 'a base salary'], B('هذا ضغط يمنعك من القراءة بهدوء. اطلب يومين بأدب.', 'They push you so that you do not read. Ask for two days.')),
    Q(B('الجملة الصحيحة:', 'Which one is polite and right?'), ['Could you explain why the role is open?', 'Could you explain me why is the role open?', 'Explain me the role why open.', 'Could you explain why is open the role?'], B('explain بلا شخص مباشرة، وبعد why ترتيب عادي.', 'explain takes no person, and why has the normal order.')),
    Q(B('الأفضل بعد المقابلة بساعات:', 'The best thing to send some hours after the interview:'), [B('ثلاثة أسطر فيها جواب أفضل عن سؤالهم', 'three lines with a better answer to their question'), B('رسالة طويلة عن كل ما نسيت أن أقوله', 'a long message about all that I forgot to say'), B('سؤال عن الراتب', 'a question about the pay'), B('لا شيء أبداً', 'nothing at all')], B('قصيرة ومفيدة، وتُظهر أنك ما زلت تفكر في عملهم.', 'It is short, and shows that you still think about it.')),
    Q(B('4,000 shares over four years, one-year cliff. كم بعد سنة؟', '4,000 shares over four years, with a one-year cliff. How many after one year?'), ['1,000', '4,000', '0', '333'], B('ربع الأسهم في نهاية السنة الأولى، وقبلها لا شيء.', 'A quarter at the end of year one, and nothing before.')),
    Q(B('راتب 16,500 في الشهر. كم في السنة؟', 'The base is 16,500 a month. How much is it a year?'), ['198,000', '165,000', '180,000', '208,000'], B('نضرب في اثني عشر شهراً: 16,500 × 12 = 198,000، بلا مكافآت.', '16,500 × 12 = 198,000, with no bonus.')),
    Q(B('طلب مهذب وله سبب:', 'A polite request with a reason:'), ['Based on the level we discussed, would you be able to move the base?', 'I want more money, because everybody wants more money these days.', 'More, please.', 'Give me 16,500.'], B('Based on يعطي السبب، و would you be able to يترك مجالاً.', 'Based on gives the reason, and the form is polite.')),
    Q(B('سألوك عن راتبك الحالي. جواب مهذب وصادق:', 'They ask about your pay now. A polite and honest answer:'), ["I'd rather talk about what this role is worth.", 'It is double what it really is, so please offer me more.', 'None of your business!', 'I forgot.'], B('لا تكذب، وتعيد الحديث إلى قيمة هذا العمل.', 'You do not lie, and you go back to this job.')),
    Q(B('من الأسبوع 45. أول سطر في مذكرة قرار:', 'From week 45. The first line of a decision memo:'), ['Please approve $9,000 for option B by Thursday.', 'This memo has four parts, and I will explain each one of them.', 'Hello all.', 'As you know…'], B('الطلب والمبلغ والموعد أولاً، والقصة لمن أرادها.', 'The request, the amount and the date come first.')),
    Q(B('من الأسبوع 45. الفرق بين 1,000 و1,100 كنسبة:', 'From week 45. From 1,000 to 1,100 is a rise of:'), ['10%', '9%', '100%', '1%'], B('100 ÷ 1,000: نقسم دائماً على الرقم القديم.', '100 ÷ 1,000: always divide by the old number.')),
    Q(B('من الأسبوع 44. Uptime 99.9% لشخص غير تقني:', 'From week 44. How do you say 99.9% uptime to a person who is not technical?'), ['It may stop for about 43 minutes a month.', 'It has three nines, and this is good for the availability.', 'It is 99.9.', 'It never stops.'], B('دقائق في الشهر يفهمها الجميع، والنسبة لا تكفي.', 'Everybody understands minutes a month.')),
    Q(B('من الأسبوع 43. أيّ جملة أقصر بالمعنى نفسه؟', 'From week 43. Which one is shorter with the same meaning?'), ['We decided to wait.', 'We made a decision that we would wait for some time.', 'A decision to wait was made by us.', 'The waiting was decided on.'], B('الفعل بدل الاسم، والفاعل واضح في أول الجملة.', 'A verb in place of a noun, with a clear subject.')),
    Q(B('من الأسبوع 42. الدليل ضعيف. تكتب:', 'From week 42. The evidence is weak. You write:'), ['The new page may be one reason.', 'The new page is without any doubt the only reason for it.', 'It is the page!', 'Everybody knows why.'], B('may be one reason يناسب دليلاً ضعيفاً، بلا مبالغة.', 'may be one reason is right when you are not sure.')),
    T(B('أكمل بكلمة واحدة: We were a team ___ five.', 'Complete with one word: We were a team ___ five.'), ['of'], B('a team of five، ولا نقول five persons team.', 'a team of five, and never five persons team.')),
    T(B('أكمل بكلمة واحدة: Given ___ no order can be lost, I’d use a queue.', 'Complete with one word: Given ___ no order can be lost, I’d use a queue.'), ['that'], B('تأتي بعد Given that جملة كاملة فيها فاعل وفعل.', 'Given that comes before a full sentence.')),
    T(B('أكمل بكلمة واحدة: I should ___ asked for help.', 'Complete with one word: I should ___ asked for help.'), ['have'], B('should have + التصريف الثالث: كان يجب ولم يحدث.', 'should have + the third form: it did not happen.')),
    T(B('أكمل بكلمة واحدة: He had a good point, and it turned ___ he was right.', 'Complete with one word: He had a good point, and it turned ___ he was right.'), ['out'], B('turn out: تبيّن في النهاية، غالباً على غير المتوقع.', 'turn out = we saw it in the end, often a surprise.')),
    T(B('أكمل بكلمة واحدة: I look forward to ___ from you. (hear)', 'Complete with one word: I look forward to ___ from you. (hear)'), ['hearing'], B('to هنا حرف جر، فيأتي بعده الفعل مع -ing.', 'to is a preposition here, so the verb takes -ing.')),
    T(B('أكمل بكلمة واحدة: I’d ___ talk about the role first. (أفضّل)', 'Complete with one word: I’d ___ talk about the role first. (I prefer it)'), ['rather'], B("بعد I'd rather فعل بسيط بلا to، ومعناها: أفضّل أن.", "I'd rather + a simple verb with no to.")),
    T(B('أكمل بكلمة واحدة: Before you sign, ask them to put it in ___ . (مكتوباً)', 'Complete with one word: Before you sign, ask them to put it in ___ . (on paper)'), ['writing'], B('in writing: مكتوباً. والكلام وحده لا يحميك لاحقاً.', 'in writing = on paper. Spoken words do not protect you.')),
    O(B('رتّب مقابلة التصميم:', 'Put the design interview in order:'), ['Can I ask who will use it?', 'So we need about 2,000 orders a day. Is that right?', "I'll start with the big picture, and then go deep on one part.", "To sum up, the queue keeps every order safe."], B('أسئلة، ثم تلخيص، ثم الصورة الكبيرة، ثم الخلاصة.', 'Questions, say it back, the big picture, a summary.')),
    O(B('رتّب من الدعوة إلى العمل الجديد:', 'Put them in order, from the invitation to the new job:'), ['I meet the hiring manager.', 'I get a written offer.', 'Both sides sign.', 'I tell my manager that I am leaving.'], B('الاستقالة بعد توقيع الطرفين، ولا تأتي قبله أبداً.', 'You leave only after both sides sign, and never before.')),
    O(B('رتّب قصة مساعدة زميلة:', 'Put a mentorship story in order:'), ['Lina had never spoken to a client.', 'For the first call, she watched me.', 'For the second, she led, and I stayed quiet.', 'After a month, she ran them alone.'], B('من لا تعرف، إلى المشاهدة، إلى القيادة، إلى الاستقلال.', 'New to it, watching, leading with help, and then alone.'))
  ]
};
