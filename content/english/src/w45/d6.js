const { B, Q, T, O } = require('../lib');
const SOL = `**An executive pack for one project** (a short example; the company, the people and all of the numbers are invented)

**1. One-pager: Automating invoices saves 12 hours a week**

We send about 400 invoices a month by hand. Since we opened two new shops, about 15 a month go out with a mistake. How do we fix this without hiring? We recommend a ready tool, starting with one shop.

1. It saves time: 12 hours a week (measured for 4 weeks in May, in one shop).
2. It cuts mistakes: today, 15 invoices a month are wrong.
3. It pays for itself in about 7 months.

**2. Business case**

| | Hours a week | Saved in a year | After $9,000 |
|---|---|---|---|
| Worst case | 7 | $8,750 | -$250 |
| Base case | 12 | $15,000 | +$6,000 |
| Best case | 16 | $20,000 | +$11,000 |

This is time, not cash. It is based on $25 an hour (from the finance team) and 50 weeks. The hours matter most: if the team saves fewer than 7.2 hours a week, we lose money in the first year.

**3. Decision memo**

Decision needed: approve $9,000 for option B by Thursday 12 June. Decision maker: Huda.
Options: A. do nothing (15 mistakes a month go on). B. a ready tool (2 weeks to start). C. build it ($16,000, 3 months, and it fits our work best).
Option C is the better product. We still recommend B, because we need it before Ramadan.
Main risk: the team doesn't use it. Now: Sara trains two people first. If it happens: we go back to the old way in a day. Owner: Sara.
If you approve, we start with the Jeddah shop on 15 June.

**4. Weekly update**

At a glance: invoices are green, and the payment page is red. Red: we don't have the new key. Huda, could you call the bank today? Next week: training for two people.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجهّز ملفاً كاملاً لمدير: صفحة، وأرقام، وقرار، وتحديث، كلها بالأرقام نفسها. يُفتح الأسبوع 46 عندما تحصل على 70% أو أكثر.', 'Make a full pack for a manager: a page, numbers, a decision and an update, all with the same numbers. Week 46 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل طلباً في سطر، ثم اسأل نفسك So what?', 'Day 1: say a request in one line, and then ask yourself So what?'),
    B('اليوم 2: قل مقدمة SCQA من أربع جمل.', 'Day 2: say an SCQA introduction in four sentences.'),
    B('اليوم 3: احسب ROI ومدة الاسترداد بصوت عالٍ.', 'Day 3: work out an ROI and a payback period aloud.'),
    B('اليوم 4: اطلب موافقة جوابها نعم أو لا.', 'Day 4: ask for an approval that takes a yes or a no.'),
    B('اليوم 5: أعط لوناً لكل عمل عندك هذا الأسبوع.', 'Day 5: give a colour to each of your tasks this week.'),
    B('من الأسبوع 44: اشرح مصطلحاً in plain terms.', 'From week 44: explain a term in plain terms.')
  ],
  project: B('**مشروع الأسبوع: ملف لمدير**. اختر مشروعاً واحداً، حقيقياً أو متخيلاً (واكتب ذلك). في `week-45/`:\n1. `one-pager.md`: عنوان هو الرسالة، وSCQA، وثلاث نقاط لها مصادر.\n2. `business-case.md`: الحساب كاملاً، وثلاثة سيناريوهات، والافتراضات، وأيها يغيّر القرار.\n3. `decision-memo.md`: صاحب قرار واحد، وثلاثة خيارات حقيقية، وثلاثة أخطار، وطلب جوابه نعم أو لا.\n4. `update.md`: تحديث أسبوعي يبدأ بـ At a glance.\n\n**الأرقام نفسها في الملفات الأربعة.** أعد كل حساب بآلة حاسبة. ثم أعط الصفحة الأولى لشخص مدة دقيقتين، وخذها منه، واسأله: ماذا أريد منك؟',
    '**Project of the week: a pack for a manager**. Choose one project, real or invented (and write which). In `week-45/`:\n1. `one-pager.md`: a title that is the message, an SCQA, and three points with sources.\n2. `business-case.md`: the full calculation, three scenarios, the assumptions, and which one changes the decision.\n3. `decision-memo.md`: one decision maker, three real options, three risks, and a request that takes a yes or a no.\n4. `update.md`: a weekly update that starts with At a glance.\n\n**All four files have the same numbers.** Do each calculation again with a calculator. Then give the one-pager to a person for two minutes, take it back, and ask: what do I want from you?'),
  doneIf: [
    B('الطلب والمبلغ والموعد في أول سطرين من كل وثيقة تطلب شيئاً.', 'The request, the amount and the date are in the first two lines of each document that asks for something.'),
    B('كل رقم متطابق في الملفات الأربعة.', 'Each number is the same in all four files.'),
    B('لكل رقم مصدر، أو عبارة we don’t know this.', 'Each number has a source, or the words we don’t know this.'),
    B('الخيارات الثلاثة يمكن لشخص عاقل أن يختار أيّاً منها.', 'A sensible person could choose any of the three options.'),
    B('كُتب بوضوح هل الوفر وقت أم مال.', 'It is clear if the saving is time or cash.'),
    B('قارئك عرف المطلوب بعد دقيقتين.', 'Your reader knew what you want after two minutes.')
  ],
  solution: B(SOL + '**لاحظ**\nالمذكرة تقول إن الخيار C أفضل كمنتج، ثم توصي بـ B لسبب واضح هو الوقت. ولو أخفت قوة C، لاكتشفها المدير بسؤال واحد، وفقدت التوصية قيمتها.', SOL + '**Notice**\nThe memo says that option C is the better product, and then recommends B for one clear reason: time. If it hid the strong side of C, the manager could find it with one question, and the recommendation would lose its value.'),
  pitfalls: [
    B('رقم في الصفحة، ورقم آخر في المذكرة.', 'There is one number on the page, and another in the memo.'),
    B('ثلاثة خيارات، اثنان منها لا يختارهما أحد.', 'There are three options, and nobody would choose two of them.'),
    B('تحديث أخضر دائماً، ثم أحمر فجأة.', 'The update is always green, and then suddenly red.'),
    B('الطلب في آخر فقرة، بعد القصة كلها.', 'The request is in the last paragraph, after all of the story.')
  ],
  test: [
    Q(B('أول سطر لمدير وقته ضيق:', 'A first line for a time-poor manager:'), ['Please approve $9,000 for option B by Thursday.', 'I would like to start by telling you how this project began.', 'Dear Sir, how are you?', 'Three things…'], B('الطلب والمبلغ والموعد، ثم القصة لمن أرادها.', 'The request, the amount and the date come first.')),
    Q(B('BLUF تعني أن تبدأ بـ:', 'BLUF means that you start with:'), [B('الخلاصة', 'the main point'), B('تاريخ المشروع منذ أول اجتماع إلى اليوم', 'the history, from the first meeting until today'), B('الشكر', 'a thank you'), B('الأخطار', 'the risks')], B('bottom line up front: أهم شيء في المقدمة.', 'bottom line up front: the most important thing is first.')),
    Q(B('We’d like you ___ option B.', 'We’d like you ___ option B.'), ['to approve', 'that you approve', 'approving', 'approve on'], B('would like + شخص + to + فعل، بلا that وبلا on.', 'would like + a person + to + a verb, with no that.')),
    Q(B('لا شيء مطلوب من القارئ. تكتب:', 'The reader has nothing to do. You write:'), ['For your information only. No action needed.', 'For your informations, please read all of it with care.', 'Read this!', 'FYI please do nothing now or later.'], B('يرتاح القارئ، ولا يبحث عن طلب غير موجود.', 'The reader relaxes, and does not look for a request.')),
    Q(B('The page loads in 1 second. أفضل so what:', 'The page loads in 1 second. The best so what:'), ['Fewer customers leave before they pay, as our May test showed.', 'It uses a new library that the whole team really likes.', 'It was 3 seconds.', 'We are the best in the world.'], B('أثر يهم المدير، ومعه دليل من اختبار حقيقي.', 'An effect that matters, with evidence from a test.')),
    Q(B('أيّ رسالة هي key message واحدة؟', 'Which one is a single key message?'), ['We should move the shop to one server because it cuts the bill.', 'We should move the shop and hire a tester and change the logo.', 'Servers, tests and logos.', 'Some ideas for June.'], B('توصية واحدة وسبب واحد يمكن أن يتذكرهما القارئ.', 'One recommendation and one reason are easy to remember.')),
    Q(B('ما الذي تحت القمة مباشرة في الهرم؟', 'What is right under the top of the pyramid?'), [B('الأسباب', 'the reasons'), B('كل الأرقام والجداول التي في الملحق', 'all of the numbers and tables at the back'), B('التاريخ', 'the date'), B('السلام', 'the greeting')], B('الفكرة، ثم أسباب تجيب عن Why?، ثم أدلة كل سبب.', 'The idea, reasons that answer Why?, and the evidence.')),
    Q(B('«Since May, 15 a month are wrong.» في SCQA هي:', '«Since May, 15 a month are wrong.» In SCQA, it is the:'), ['complication', 'situation', 'answer', 'question'], B('ما تغيّر فخلق المشكلة. وSince تدل على البداية.', 'It is what changed and made the problem.')),
    Q(B('أيّ عنوان رسالة؟', 'Which title is a message?'), ['Returns doubled in the second quarter', 'An overview of returns in the second quarter of the year', 'Returns', 'Q2'], B('فيه فعل ونتيجة، فيفهمه من لا يقرأ شيئاً غير العنوان.', 'It has a verb and a result, so a title reader understands.')),
    Q(B('Moving all shops to one tool ___ time.', 'Moving all shops to one tool ___ time.'), ['saves', 'save', 'are saving', 'saving'], B('الفاعل Moving مفرد، مع أن shops جمع بجانبه.', 'The subject is Moving, and it is singular.')),
    Q(B('الجملة الصحيحة:', 'The right sentence:'), ['We can fix it without hiring.', 'We can fix it without to hire a new person.', 'We can fix it without hire.', 'We can fix without it hiring.'], B('بعد without يأتي الفعل مع -ing، كبقية حروف الجر.', 'After without, the verb takes -ing.')),
    Q(B('التكلفة $2,000، والوفر $5,000. كم ROI؟', 'The cost is $2,000, and it saves $5,000. What is the ROI?'), ['150%', '250%', '40%', '3,000%'], B('نطرح التكلفة أولاً: (5,000 − 2,000) ÷ 2,000 = 1.5، أي 150%.', '(5,000 − 2,000) ÷ 2,000 = 1.5, so it is 150%.')),
    Q(B('التكلفة $6,000، والوفر $12,000 في السنة. متى يعود المال؟', 'The cost is $6,000, and it saves $12,000 a year. When does the money come back?'), [B('بعد ستة أشهر', 'after six months'), B('بعد سنتين كاملتين أو أكثر قليلاً', 'after two years, or a little more'), B('بعد شهرين', 'after two months'), B('لا يعود', 'never')], B('6,000 ÷ 12,000 × 12 شهراً = 6 أشهر تماماً.', '6,000 ÷ 12,000 × 12 months = 6 months.')),
    Q(B('الوفر ساعات، والراتب ثابت. تكتب:', 'You save hours, and the pay is the same. You write:'), ['This is time, not cash.', 'We will have $15,000 more in the bank by December.', 'We get rich.', 'It is free money.'], B('تقولها قبل أن يسألك المدير، فيصدّق باقي الأرقام.', 'Say it before they ask, and they believe the rest.')),
    Q(B('لماذا تكتب ثمن do nothing؟', 'Why do you write the cost of do nothing?'), [B('لأنه يبدو مجانياً وليس كذلك', 'it looks free, and it is not'), B('كي أخيف المدير من أن يرفض طلبي', 'to scare the manager, so that they say yes'), B('كي تطول المذكرة', 'to make the memo longer'), B('لأنه الأفضل دائماً', 'it is always the best')], B('المشكلة تستمر وتكلّف كل شهر، والرقم يُظهر ذلك.', 'The problem goes on, and costs money each month.')),
    Q(B('___ worst case, we lose $250.', '___ worst case, we lose $250.'), ['In the', 'In', 'At', 'On the'], B('In the worst case مع the، ومثلها in the base case.', 'It is in the worst case, with the. The same for base.')),
    Q(B('افتراض لو كان خطأً انقلب القرار. أين تضعه؟', 'If one assumption is wrong, the decision changes. Where do you put it?'), [B('في الواجهة، مع مصدره', 'in front, with its source'), B('في آخر سطر من الملحق كي لا يقلق أحد', 'in the last line at the back, so nobody worries'), B('لا أكتبه', 'I do not write it'), B('في بريد آخر', 'in another email')], B('المدير يحتاج إلى أن يعرف على ماذا يراهن فعلاً.', 'The manager needs to know what the decision stands on.')),
    Q(B('الخيار الآخر أقوى كمنتج. ماذا تكتب؟', 'The other option is a better product. What do you write?'), ['Option C is the better product. We still recommend B.', 'Option C is terrible, and I do not know who thought of it.', 'There is no option C.', 'Do not ask about C.'], B('تعترف بقوة غيره، ثم تعطي سبب اختيارك بوضوح.', 'You say what is strong about it, and why you choose B.')),
    Q(B('«Sara trains two people first.» هذا:', '«Sara trains two people first.» This is:'), ['a mitigation', 'a contingency for after the problem', 'an upside', 'a run-rate'], B('نفعله الآن كي يقل الاحتمال. و contingency لما بعد.', 'We do it now to make the risk smaller, not after.')),
    Q(B('We need your ___ .', 'We need your ___ .'), ['approval', 'approve', 'approving on', 'approved'], B('بعد your اسم: approval. والفعل approve بلا on.', 'After your comes the noun: approval.')),
    Q(B('الموعد مرّ بلا رد. متابعتك:', 'The date passed with no answer. Your follow-up:'), ['I still need your decision. The price goes up on Friday.', 'Any update? I sent you this last week, and the week before that.', 'Hello???', 'I will assume that it is a yes.'], B('الطلب وأثر التأخير، بلا لوم وبلا افتراض موافقة.', 'The request and the effect of waiting, with no blame.')),
    Q(B('مشروعك قد يفوت موعده وعندك خطة. لونه:', 'Your project may miss its date, and you have a plan. The colour:'), ['Amber', 'Green, so that nobody worries', 'Red', 'Blue'], B('تنبيه مبكر مع خطة. وRed حين تحتاج إلى مساعدة.', 'An early warning with a plan. Red is when you need help.')),
    Q(B('1,000 في الربع السابق، و1,080 الآن. الجملة الصحيحة:', '1,000 last quarter, and 1,080 now. The right sentence:'), ['Orders grew by 8% quarter-over-quarter.', 'Orders grew with 8% compared to the same quarter last year.', 'Orders grew by 80%.', 'Orders grew 1,080%.'], B('الفرق 80 من 1,000، أي 8%، ومقارنته بالربع السابق.', '80 out of 1,000 is 8%, compared with the last quarter.')),
    Q(B('90 طلباً في الشهر، فالسنة 1,080. هذا الرقم:', '90 orders a month, so 1,080 a year. This number is:'), ['a run-rate', 'a result that we already have', 'an ROI', 'a QBR'], B('تقدير يفترض أن كل الأشهر متشابهة، وهي ليست كذلك.', 'It is a guess: it takes all months as the same.')),
    Q(B('أيّ جملة تستحق كلمة strategic؟', 'Which sentence really needs strategic?'), ['It is a strategic goal for the next three years.', 'We had a strategic lunch with a strategic salad last week.', 'This is a strategic email.', 'A strategic hello!'], B('هدف بعيد للشركة. وفي الباقي كلمة لا تضيف شيئاً.', 'It is a big, far goal. The others do not need the word.')),
    Q(B('The tool lets us ___ faster.', 'The tool lets us ___ faster.'), ['start', 'to start', 'starting', 'started to'], B('let + مفعول + فعل بسيط، بلا to في كل الأزمنة.', 'let + an object + a simple verb, with no to.')),
    Q(B('من الأسبوع 44. 99.9% uptime لصاحبة متجر:', 'From week 44. 99.9% uptime, for the owner of a shop:'), ['It may be closed for about 43 minutes a month.', 'It has three nines, thanks to two availability zones.', 'It never closes.', 'It is 0.1% bad.'], B('أثر بلغتها: كم دقيقة قد يُغلق المتجر في الشهر.', 'An effect in her words: how many minutes a month.')),
    Q(B('من الأسبوع 44. Our provider is certified. We are not. لماذا تكتبها؟', 'From week 44. Our provider is certified. We are not. Why do you write it?'), [B('لأن الشهادة لا تنتقل إليّ', 'their paper does not cover me'), B('كي أخسر العقد وأرتاح من هذا العميل', 'to lose the contract and that client'), B('لأنها موضة', 'it is in fashion'), B('لا أكتبها', 'I do not write it')], B('جواب كاذب في استبيان يصبح جزءاً من عقدك.', 'A false answer becomes a part of your contract.')),
    Q(B('من الأسبوع 43. We recommend that the team ___ with one shop.', 'From week 43. We recommend that the team ___ with one shop.'), ['start', 'starts', 'to start', 'starting'], B('الفعل الأساسي بلا s بعد recommend that، دائماً.', 'The simple verb with no s, after recommend that.')),
    Q(B('من الأسبوع 43. بديل Due to the fact that:', 'From week 43. In place of Due to the fact that:'), ['Because', 'Owing to the fact which', 'In the event that', 'At this point'], B('كلمة واحدة بالمعنى نفسه، والمدير يشكرك عليها.', 'One word with the same meaning, and less to read.')),
    Q(B('من الأسبوع 42. رأيت المشكلة بعينك. تكتب:', 'From week 42. You saw the problem yourself. You write:'), ['The key is public. Please change it now.', 'It might possibly be that the key is maybe public.', 'The key tends to be public.', 'Somewhat public.'], B('هذه حقيقة وخطر معاً: لا تحفّظ هنا، بل طلب واضح ومباشر.', 'It is a fact and a danger, so be clear and firm.')),
    Q(B('من الأسبوع 41. I don’t know yet. I’ll ___ you on Thursday. (أرد عليك)', 'From week 41. I don’t know yet. I’ll ___ you on Thursday. (answer you later)'), ['get back to', 'get you back', 'go back', 'back up'], B('get back to you: أرد لاحقاً. و get you back: أنتقم!', 'get back to you is to answer. get you back is bad!')),
    T(B('أكمل بكلمة واحدة: It pays for ___ in seven months.', 'Complete with one word: It pays for ___ in seven months.'), ['itself'], B('pay for itself: يعيد ثمنه بنفسه، مع for دائماً.', 'pay for itself = give back its price, always with for.')),
    T(B('أكمل بكلمة واحدة: It depends ___ the price.', 'Complete with one word: It depends ___ the price.'), ['on'], B('نقول depend on، ولا نقول depend of ولا from.', 'depend on, and never depend of or from.')),
    T(B('أكمل بكلمة واحدة: Orders grew ___ 20% compared with last year.', 'Complete with one word: Orders grew ___ 20% compared with last year.'), ['by'], B('grow by + مقدار التغيّر، و grow to + الرقم الجديد.', 'grow by + how much, and grow to + the new number.')),
    T(B('أكمل بكلمة واحدة: Orders are up 20%, compared ___ last year.', 'Complete with one word: Orders are up 20%, compared ___ last year.'), ['with', 'to'], B('compared with أو compared to، ولا نقول compared by.', 'compared with or compared to, and never compared by.')),
    T(B('أكمل بكلمة واحدة: We tested it in one shop, ___ took four weeks.', 'Complete with one word: We tested it in one shop, ___ took four weeks.'), ['which'], B('which بعد فاصلة تعود على الجملة السابقة كلها.', 'which after a comma goes back to all of the sentence.')),
    T(B('أكمل بكلمة واحدة: Customers wait half as ___ . (نصف المدة)', 'Complete with one word: Customers wait half as ___ . (50% of the time)'), ['long'], B('half as long للمدة، و half as much للكمية والمال.', 'half as long is for time, and half as much for money.')),
    T(B('أكمل بكلمة واحدة: The project is ___ track, and there is nothing to worry about.', 'Complete with one word: The project is ___ track, and there is nothing to worry about.'), ['on'], B('on track يعني كما خططنا، وعكسه off track.', 'on track is as planned, and the opposite is off track.')),
    O(B('رتّب SCQA:', 'Put the SCQA in order:'), ['We have three shops, and each one has its own list.', 'Since June, customers get two emails for one order.', 'How do we send only one?', 'We recommend one shared list.'], B('وضع متفق عليه، ثم مشكلة، ثم سؤال، ثم توصية.', 'What we agree on, the problem, a question, the answer.')),
    O(B('رتّب من الأسوأ إلى الأفضل:', 'Put them in order, from the worst to the best:'), ['The worst case: we lose $250.', 'The base case: we gain $6,000.', 'The best case: we gain $11,000.'], B('الأسوأ، ثم المتوقع، ثم الأفضل: مدى صادق لا وعد.', 'Worst, expected and best: an honest range, not a promise.')),
    O(B('رتّب متابعة قرار متأخر:', 'Put a follow-up for a late decision in order:'), ['I still need your decision on option B.', 'The price goes up on Friday.', "You can reply with «yes», «no» or «let's talk».", 'The memo is attached again.'], B('الطلب، ثم أثر التأخير، ثم جواب سهل، ثم المرفق.', 'The request, the effect, an easy answer, and the file.'))
  ]
};
