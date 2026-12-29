const { B, Q, T, O } = require('../lib');
const SOL = `**My feedback file** (the people and the examples are invented)

**1. Two of the six SBI notes**
- (praise) In Tuesday's stand-up, you said «I don't know yet, I'll find out». Because of that, Omar asked his own question too. Thank you for doing it.
- (change) In yesterday's review, you wrote «this is wrong» with no reason. The writer waited a day, because he didn't know what to fix. How did you see it?

**2. Three of the ten review comments**
- Nit: there are two spaces in the title.
- Optional: a shorter name might be easier to read here.
- Blocking: what happens if the ID is empty? Right now this deletes all rows. It might be worth adding a check first.

**3. The mentoring session** (15 minutes, I recorded it, and the mentee said yes)
I asked eleven questions, and seven were open. The best one: «What's stopping you?» She was silent for five seconds, and then she found the answer. One time I said «just add an index». Next time, I'll ask her to show me the slow page.

**4. Notes from a one-to-one**
We talked about: the migration (proud of it), and too many meetings.
You'll try one free morning until 12 January. I'll ask Mona about the course by Friday.
Next time, let's start with the free morning.

**5. Before and after**
Before: «Great job!» and «this is wrong». After: I say what I saw and what it did.
Still hard: I explain too much when the feedback is for me.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجمع ملفاً حقيقياً من ملاحظات ومراجعات ولقاءات، وتقارن أسلوبك قبل الأسبوع وبعده، ثم تؤدي الاختبار. يُفتح الأسبوع 36 عندما تحصل على 70% أو أكثر.', 'Collect a real file of feedback, reviews and meetings, compare the way that you speak before and after this week, and then take the test. Week 36 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل ملاحظة SBI عن شيء رأيته أمس.', 'Day 1: give SBI feedback about something that you saw yesterday.'),
    B('اليوم 2: حوّل أمراً إلى سؤال يبدأ بـ What happens if.', 'Day 2: turn an order into a question with What happens if.'),
    B('اليوم 3: رد على نقد بشكر، وسؤال، وخطوة.', 'Day 3: answer criticism with thanks, a question and a step.'),
    B('اليوم 4: قل أربعة أسئلة إرشاد بالترتيب.', 'Day 4: say four coaching questions in order.'),
    B('اليوم 5: اذكر شيئاً تفخر به وشيئاً تجده صعباً.', 'Day 5: say something that you are proud of, and something that you find hard.'),
    B('من الأسبوع 34: أجب عن اعتراض بأربع خطوات.', 'From week 34: answer an objection in four steps.')
  ],
  project: B('**مشروع الأسبوع: ملف الملاحظات**. اكتب في `week-35/`:\n1. ست ملاحظات SBI عن أشياء رأيتها فعلاً: أربع مدح، واثنتان لشيء تريد أن يتغير. أرسل مدحاً واحداً منها على الأقل.\n2. عشرة تعليقات مراجعة على كود أو نص، مع درجة وسبب لكل واحد. يمكن أن تكون على عمل قديم لك.\n3. لقاء إرشاد مدته 15 دقيقة مع زميل أو صديق أو مساعد ذكاء اصطناعي يؤدي دور مبتدئ. سجّله إن وافق الطرف الآخر.\n4. ملاحظات لقاءين فرديين، حقيقيين أو متخيلين، بخطوات ومواعيد.\n5. `before-after.md`: كيف كنت تقول الملاحظة قبل هذا الأسبوع، وكيف تقولها الآن، وما الذي ما زال صعباً.\n\nلا تكتب في الملف أسماء حقيقية ولا أسراراً. غيّر الأسماء قبل أن ترفعه.', '**Week project: a feedback file**. Write in `week-35/`:\n1. Six SBI notes about things that you really saw: four times praise, and two things to change. Send at least one praise note.\n2. Ten review comments on code or on a text, with a label and a reason for each. It can be old work of yours.\n3. A mentoring session of 15 minutes with a teammate, a friend, or an AI tool that plays a beginner. Record it if the other person says yes.\n4. Notes from two one-to-ones, real or role-play, with steps and dates.\n5. `before-after.md`: how you gave feedback before this week, how you do it now, and what is still hard.\n\nDo not write real names or secrets in the file. Change the names before you upload it.'),
  doneIf: [
    B('كل ملاحظة SBI فيها وقت، وشيء تصوّره الكاميرا، وأثر.', 'Each SBI note has a time, something that a camera could film, and an impact.'),
    B('لا توجد always ولا never عن شخص.', 'There is no always and no never about a person.'),
    B('كل تعليق مراجعة له درجة وسبب.', 'Each review comment has a label and a reason.'),
    B('أكثر من نصف أسئلتك في لقاء الإرشاد مفتوحة.', 'More than half of your questions in the mentoring session are open.'),
    B('كل خطوة في ملاحظات اللقاءين لها اسم وموعد.', 'Each step in the two notes has a name and a date.'),
    B('الأسماء في الملف ليست حقيقية.', 'The names in the file are not real.')
  ],
  solution: B(SOL + '**لاحظ**\nفي لقاء الإرشاد كتب صاحب الملف خطأه: قال just مرة، وكتب ماذا سيفعل بدلها. وفي الجزء الأخير شيء ما زال صعباً. ملف بلا ضعف واحد ليس مراجعة صادقة.', SOL + '**Notice**\nIn the mentoring part, the writer put down a mistake: one «just», and what to do in its place. The last part has something that is still hard. A file with no weak point is not an honest review.'),
  pitfalls: [
    B('جمع الملاحظات شهوراً ثم قولها كلها مرة واحدة. قل واحدة في وقتها.', 'You collect notes for months, and say them all at once. Say one, at the right time.'),
    B('قول you are بدل you did. الأول عن الشخص، والثاني عن شيء يتغير.', 'You say you are, and not you did. The first is the person, and the second can change.'),
    B('حل مشكلة الزميل بدلاً منه لأنه أسرع. أسرع اليوم، وأبطأ كل أسبوع بعده.', 'You solve it for them, because it is faster. It is faster today, and slower every week after.'),
    B('تسجيل شخص بلا إذنه. اسأل أولاً، واحترم الرفض.', 'You record a person who did not agree. Ask first, and respect a no.')
  ],
  test: [
    Q(B('أيّ جزء من SBI هذا؟ Because of that, the client called us twice.', 'Which part of SBI is it? Because of that, the client called us twice.'), ['impact', 'situation', 'behaviour of the person', 'praise'], B('هذه نتيجة السلوك، أي ما حدث بسببه لشخص آخر.', 'It is the result: what happened because of the behaviour.')),
    Q(B('أيّ جملة تصوّرها الكاميرا؟', 'Which sentence could a camera film?'), ['You closed the ticket before the test.', 'You are not very interested in quality these days.', 'You are lazy.', 'You do not care.'], B('إغلاق التذكرة حدث يُرى، أما الاهتمام فهو تخمين.', 'You can see a closed ticket, but interest is a guess.')),
    Q(B('Thank you for ___ me yesterday.', 'Thank you for ___ me yesterday.'), ['helping', 'help', 'to help', 'helped'], B('for حرف جر، والفعل بعد حرف الجر يأخذ ing.', 'for is a preposition, so the verb takes ing.')),
    Q(B('The new title made the page ___ to find.', 'The new title made the page ___ to find.'), ['easier', 'easily', 'more easy', 'to be easy'], B('make ثم الشيء ثم صفة، والمقارنة من easy هي easier.', 'It is make, the thing, and an adjective: easier.')),
    Q(B('أيّ جملة صحيحة؟', 'Which sentence is right?'), ['I have some feedback for you.', 'I have many feedbacks for you today.', 'I have a feedback.', 'I have feedbacks.'], B('feedback لا تُجمع ولا تأخذ a، ونقول some feedback.', 'feedback has no plural, and takes no a before it.')),
    Q(B('Have you considered ___ a queue?', 'Have you considered ___ a queue?'), ['using', 'to use', 'use', 'used'], B('considered يأتي بعدها ing، مثل worth تماماً.', 'After considered comes ing, the same as after worth.')),
    Q(B('مسافة زائدة في العنوان. أيّ درجة؟', 'There is an extra space in the title. Which label?'), ['Nit', 'Blocking', 'Urgent', 'Security'], B('شيء صغير يمكن للكاتب أن يتجاهله بلا ضرر.', 'It is a small thing, and the writer can ignore it.')),
    Q(B('Why did you do it like this? قد تبدو اتهاماً. الأفضل:', 'Why did you do it like this? It can sound like blame. What is better?'), ['What was the idea behind this part?', 'Why on earth would anybody do it like this?', 'Who told you to?', 'Is this a joke?'], B('تسأل عن الفكرة، وتفترض أن وراءها سبباً معقولاً.', 'It asks about the idea, and thinks that there was a reason.')),
    Q(B('مشكلة feedback sandwich:', 'What is the problem with the feedback sandwich?'), [B('الرسالة المهمة تضيع بين مدحين', 'the main message gets lost between praise'), B('تحتاج إلى ثلاثة أشخاص على الأقل في الغرفة', 'it needs at least three people in the room'), B('لا مدح فيها', 'there is no praise in it'), B('طويلة جداً دائماً', 'it is always too long')], B('قد يخرج السامع سعيداً، ولا يعرف أن هناك مشكلة.', 'The listener may leave happy, and miss the problem.')),
    Q(B('You ___ have told me. (لوم أخف)', 'You ___ have told me. (the softer blame)'), ['could', 'should', 'must', 'will'], B('could have ألطف من should have لأنها تذكر إمكاناً.', 'could have is softer, because it only says it was possible.')),
    Q(B('ما الذي يعنيه I hadn’t noticed that؟', 'What does I hadn’t noticed that mean?'), [B('لم أكن منتبهاً له حتى الآن', 'I did not know it until now'), B('لا أوافق على أيّ كلمة مما قلت', 'I do not agree with a word of it'), B('لا يهمني', 'I do not care'), B('كنت أعرفه', 'I knew it')], B('جواب صادق وهادئ، ويفتح الباب لسؤال بعده.', 'It is honest and calm, and opens the way to a question.')),
    Q(B('سمعت نقداً لا توافق عليه. ماذا تفعل أولاً؟', 'You hear criticism, and you do not agree. What do you do first?'), [B('أشكر، وأطلب مثالاً، وأفكر', 'say thanks, ask for an example, and think'), B('أشرح فوراً كل الأسباب التي تجعلني محقاً', 'explain at once all the reasons why I am right'), B('أخرج من الغرفة', 'leave the room'), B('أنتقده بالمثل', 'criticize them too')], B('قد يكون على حق جزئياً، والرد بعد تفكير أقوى.', 'They may be partly right, and an answer after thinking is stronger.')),
    Q(B('I ___ to speak more slowly for a month now.', 'I ___ to speak more slowly for a month now.'), ["'ve been trying", "'m trying", 'have been try', 'was tried'], B('بدأ في الماضي ومستمر الآن: have been ثم ing.', 'It started in the past and goes on: have been and ing.')),
    Q(B('Do you have any feedback? يجيب الناس: No. الأفضل:', 'Do you have any feedback? People say no. What is better?'), ["What's one thing I could change in the demo?", 'You have no feedback for me at all, do you?', 'Was I great?', 'Feedback, please!'], B('السؤال ضيق وعن شيء واحد، فيسهل الجواب عنه.', 'It is a small question about one thing, so it is easy.')),
    Q(B('blind spot هي:', 'A blind spot is:'), [B('عيب يراه غيرك ولا تراه أنت', 'something that others see in you, and you do not'), B('مكان مظلم في غرفة الاجتماعات', 'a dark place at the back of the meeting room'), B('خطأ في الشاشة', 'a bug on the screen'), B('سر تخفيه', 'a secret that you hide')], B('لهذا نطلب الملاحظات: غيرنا يرى ما لا نراه.', 'So we ask for feedback: others see what we do not.')),
    Q(B('أيّ سؤال إرشاد يأتي أولاً؟', 'Which coaching question comes first?'), ['What are you trying to do?', "What's one small step for this week?", 'What else could you try?', 'When will you finish?'], B('بلا هدف واضح، لا نعرف أيّ خيار أفضل من غيره.', 'With no goal, we cannot say which option is better.')),
    Q(B('أيّ جملة active listening؟', 'Which sentence shows active listening?'), ['So the hard part is the fear of breaking it?', 'Oh, the same thing happened to me, let me tell you!', 'That is easy.', 'Anyway, next topic.'], B('تعيد كلامه بكلماتك أنت، فيصحح لك أو يكمل حديثه.', 'You say it in your words, and they correct it or go on.')),
    Q(B('Lina is ___ because the bug is ___ .', 'Lina is ___ because the bug is ___ .'), ['frustrated / frustrating', 'frustrating / frustrated', 'frustrated / frustrated', 'frustrating / frustrating'], B('ed لما يشعر به الشخص، و ing لما يسبب الشعور.', 'ed is what a person feels, and ing is what causes it.')),
    Q(B('أيّ كلمة تجعل المتعلم يشعر أنه غبي؟', 'Which word can make a learner feel stupid?'), ['obviously', 'together', 'maybe', 'first'], B('إن لم يكن الأمر واضحاً له، فالكلمة تقول إن العيب فيه.', 'If it was not clear to them, it says that they are the problem.')),
    Q(B('Would it help if we ___ at it together?', 'Would it help if we ___ at it together?'), ['looked', 'will look', 'looking', 'looks'], B('ماضٍ بعد if للتلطيف، والكلام عن الآن لا عن أمس.', 'The past after if is softer, and it is about now.')),
    Q(B('أيّ موضوع مناسب لـ 1:1؟', 'Which topic is right for a 1:1?'), [B('أشعر بالتعب من كثرة الاجتماعات', 'I am tired of so many meetings'), B('قائمة بكل التذاكر التي أغلقتها هذا الأسبوع', 'a list of all tickets that I closed this week'), B('عنوان مكتب العميل', 'the address of the client'), B('كلمة سر الشبكة', 'the network password')], B('شيء شخصي يحتاج إلى حديث، أما القائمة فتُكتب.', 'It is personal and needs a talk. You can write a list.')),
    Q(B('I find it ___ to say no.', 'I find it ___ to say no.'), ['hard', 'hardly', 'that hard', 'is hard'], B('find it ثم صفة، و hardly معناها «بالكاد» لا «بصعوبة».', 'It is find it and an adjective, and hardly is almost not.')),
    Q(B('Last time, you said you ___ try it.', 'Last time, you said you ___ try it.'), ['would', 'will', 'can', 'are'], B('كلام منقول من الماضي، فتصير will في الجملة would.', 'It is reported speech from the past, so will is now would.')),
    Q(B('ما الذي لا يُكتب في ملاحظات 1:1 المشتركة؟', 'What do you not write in the shared note of a 1:1?'), [B('أمر خاص قاله لك', 'something private that they told you'), B('الخطوات التي اتفقتما عليها ومواعيدها', 'the steps that you agreed on, with dates'), B('موضوع اللقاء القادم', 'the topic of the next meeting'), B('اسم الدورة', 'the name of the course')], B('الثقة تنتهي في اليوم الذي يقرأ فيه غيره سره.', 'Trust ends on the day when others read the secret.')),
    Q(B('من الأسبوع 34: ___ it is slower, it is safer.', 'From week 34: ___ it is slower, it is safer.'), ['Although', 'Despite', 'However', 'But'], B('Although قبل جملة كاملة، و Despite قبل اسم أو ing.', 'Although comes before a sentence, and Despite before a noun.')),
    Q(B('من الأسبوع 34: عندك بديل بـ $950. هذا اسمه:', 'From week 34: you have another offer of $950. We call it:'), ['your BATNA', 'your discount', 'your deadline for the work', 'your invoice'], B('أفضل بديل إن فشل الاتفاق، ومنه تعرف حدّك.', 'It is your best alternative, and it shows your limit.')),
    Q(B('من الأسبوع 34: أيّ رفض مهذب؟', 'From week 34: which no is polite?'), ["I'm afraid I can't today. How about Thursday?", 'No, and please do not ask me about it again.', 'Impossible.', 'Why me?'], B('رفض واضح، ومعه بديل يمكن أن يقبله السائل.', 'It is a clear no, with another way.')),
    Q(B('من الأسبوع 33: اجتماع بلا agenda. تسأل:', 'From week 33: a meeting has no agenda. You ask:'), ['What do we want to decide by the end?', 'Why do you always send such bad invitations?', 'Can I sleep?', 'Who are you?'], B('السؤال عن النتيجة يصنع الجدول في دقيقة واحدة.', 'To ask about the outcome makes the agenda in a minute.')),
    Q(B('من الأسبوع 32: أيّ جملة بلا لوم؟', 'From week 32: which sentence is blameless?'), ['The script had no check for an empty list.', 'Omar broke the script again on Friday night.', 'It was Omar.', 'Someone was careless.'], B('تصف النظام، فيمكن إصلاحه، ولا تصف شخصاً.', 'It describes the system, and that can be fixed.')),
    Q(B('من الأسبوع 31: أول سطر في درس تقني يقول:', 'From week 31: the first line of a tutorial says:'), [B('ماذا ستبني في النهاية', 'what you will have at the end'), B('قصة حياة الكاتب منذ أيام المدرسة', 'the life of the writer since school'), B('شكراً لكم', 'thank you all'), B('اشترك الآن', 'follow me now')], B('القارئ يقرر في ثوانٍ هل هذا الدرس له أم لا.', 'The reader decides in seconds if it is for them.')),
    Q(B('من الأسبوع 24: By June, we ___ the migration.', 'From week 24: By June, we ___ the migration.'), ['will have finished', 'will finishing', 'have finish', 'finished will'], B('By مع وقت في المستقبل: will have ثم التصريف الثالث.', 'By with a future time takes will have and the third form.')),
    Q(B('شخص قال: لا تسجّلني. ماذا تفعل؟', 'A person says: do not record me. What do you do?'), [B('لا أسجّل، وأكتب ملاحظات', 'do not record, and take notes'), B('أسجّل بهدوء من دون أن أخبره', 'record it quietly, and tell nobody'), B('ألغي اللقاء', 'cancel the meeting'), B('أصر حتى يوافق', 'ask until they say yes')], B('الإذن شرط، والملاحظات المكتوبة تكفي للمشروع.', 'You need a yes, and written notes are enough.')),
    T(B('أكمل بكلمة واحدة: In ___ call, you explained it well. (الأمس، مع s)', 'Complete with one word: In ___ call, you explained it well. (the day before today, with s)'), ["yesterday's", 'yesterdays'], B('yesterday’s call: ملكية مع كلمة وقت، وهي شائعة.', 'yesterday’s call: we use the s with time words too.')),
    T(B('أكمل بكلمة واحدة: It might be ___ adding a test.', 'Complete with one word: It might be ___ adding a test.'), ['worth'], B('worth ثم ing: اقتراح لطيف لا يبدو كأنه أمر.', 'worth with ing is a soft idea, and not an order.')),
    T(B('أكمل بكلمة واحدة: Could you give me an ___ ? (كي أفهم الملاحظة)', 'Complete with one word: Could you give me an ___ ? (to understand the feedback)'), ['example', 'instance'], B('المثال يحوّل الكلام العام إلى شيء يمكن إصلاحه.', 'An example turns general words into something to fix.')),
    T(B('أكمل بكلمة واحدة: What have you ___ so far?', 'Complete with one word: What have you ___ so far?'), ['tried', 'done'], B('have ثم التصريف الثالث، لأن المحاولات حتى الآن.', 'have with the third form, because it is until now.')),
    T(B('أكمل بكلمة واحدة: I’m proud ___ how it went.', 'Complete with one word: I’m proud ___ how it went.'), ['of'], B('نقول proud of دائماً، وبعدها اسم أو جملة بـ how.', 'It is always proud of, with a noun or how.')),
    T(B('أكمل بكلمة واحدة: I have too much on my ___ this week.', 'Complete with one word: I have too much on my ___ this week.'), ['plate'], B('on my plate: عندي من العمل أكثر مما أستطيع.', 'on my plate: I have more work than I can do.')),
    T(B('من الأسبوع 34. أكمل بكلمة واحدة: I’ll get ___ to you by Monday.', 'From week 34. Complete with one word: I’ll get ___ to you by Monday.'), ['back'], B('get back to you: أعود إليك بالجواب في الموعد.', 'get back to you is to come back with an answer.')),
    O(B('رتّب ملاحظة SBI:', 'Put the SBI feedback in order:'), ["In Monday's demo,", 'you showed the error first.', 'Because of that, the client saw why we need the fix.', 'Thank you for doing it that way.'], B('الموقف، ثم السلوك، ثم الأثر، ثم الشكر في الآخر.', 'The situation, the behaviour, the impact, and the thanks.')),
    O(B('رتّب ما تفعله بملاحظة تلقيتها:', 'Put what you do with feedback in order:'), ['Thanks for telling me.', 'So the updates are too long. Is that right?', "From now on, I'll start with the status.", "I've been doing it for two weeks. Is it better?"], B('شكر، ثم تأكد، ثم خطوة، ثم عودة بعد أسبوعين.', 'Thanks, a check, a step, and coming back two weeks later.')),
    O(B('رتّب السؤال:', 'Put the question in order:'), ['What', 'would you', 'have done', 'differently?'], B('would قبل الفاعل، ثم have والتصريف الثالث للفعل.', 'would comes before the subject, then have and the third form.'))
  ]
};
