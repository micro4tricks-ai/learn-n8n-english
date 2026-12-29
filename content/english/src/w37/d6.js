const { B, Q, T, O } = require('../lib');
const SOL = `**My first call** (the client is a friend who plays Sara; the shop and the numbers are invented)

**1. Before the call**
Sara sells tea online, in six countries. On her website, I saw no page about late orders.

**2. My best five questions**
- Could you walk me through what happens when an order comes in?
- When was the last time an order was late? What happened?
- Could you tell me how many orders you get in a day?
- What happens when Omar is off?
- If this worked by itself, what would change for you?

**3. My first summary, and what she corrected**
Me: So if I understand correctly, orders are late because there are too many of them. Is that right?
Sara: Almost. It's not the number. It's that only Omar can do it.

**4. The offer (one minute and a half)**
You said that only Omar can do it. What I'd suggest is a small system that reads the emails and fills in the file, which means Monday's orders are ready on Monday. It won't answer customers. As a ballpark, it's between $800 and $1,200. How does that sound?

**5. The email, the same day**
Subject: Late Monday orders: summary and next step
Hi Sara, thank you for your time today. Here is what I understood: about 50 orders a day come by email, and only Omar can type them. Next step: I'll send you a one-page plan by Thursday, and we talk on Monday at 10. If I got anything wrong, please tell me.

**6. Five things to do better**
I spoke for 14 of the 25 minutes. Next time, no more than 10.
I asked two questions together, three times.
I said «queue». She didn't know the word.
I forgot to ask who else decides.
I didn't do a time check in the middle.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجري مكالمة أولى كاملة مع من يؤدي دور العميل، وتستمع إلى تسجيلها، ثم تؤدي الاختبار. يُفتح الأسبوع 38 عندما تحصل على 70% أو أكثر.', 'Run a full first call with a person who plays the client, listen to the recording, and then take the test. Week 38 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: افتح مكالمة في أربع جمل.', 'Day 1: open a call in four sentences.'),
    B('اليوم 2: حوّل ثلاثة أسئلة مباشرة إلى غير مباشرة.', 'Day 2: turn three direct questions into indirect ones.'),
    B('اليوم 3: لخّص كلام شخص واسأل Is that right?', 'Day 3: sum up what a person says, and ask Is that right?'),
    B('اليوم 4: قل فائدة مع which means، وحداً مع won’t.', 'Day 4: say a benefit with which means, and a limit with won’t.'),
    B('اليوم 5: اختم مكالمة بخطوة وموعد.', 'Day 5: close a call with a step and a date.'),
    B('من الأسبوع 36: قل فكرتك الكبيرة في جملة.', 'From week 36: say your big idea in one sentence.')
  ],
  project: B('**مشروع الأسبوع: مكالمة أولى كاملة**. اطلب من صديق أو مساعد ذكاء اصطناعي أن يؤدي دور صاحب متجر عنده مشكلة لا يقولها كلها من البداية. مدة المكالمة 25 دقيقة، وتُسجَّل بموافقته. واجمع في `week-37/`:\n1. `before.md`: ثلاثة أسطر عن المتجر، وعشرة أسئلة مرتبة، ثلاثة منها غير مباشرة.\n2. التسجيل، أو نصه.\n3. `summary.md`: تلخيصك الأول كما قلته، وما صححه لك.\n4. `offer.md`: عرضك كما قلته: كلماته، واقتراحك، وفائدة، وحدّ واحد، ورقم تقريبي.\n5. `email.md`: بريد المتابعة، أقل من 120 كلمة.\n6. `review.md`: كم دقيقة تكلمت أنت وكم تكلم هو، وخمسة أشياء تحسّنها.\n\nلا تذكر عملاء أو نتائج لم تحدث. والتسجيل لك وحدك، ما لم يوافق الآخر على غير ذلك.', '**Week project: a full first call**. Ask a friend or an AI tool to play a shop owner with a problem, who does not tell you all of it at the start. The call takes 25 minutes, and you record it if they agree. Collect in `week-37/`:\n1. `before.md`: three lines about the shop, and ten questions in order, three of them indirect.\n2. The recording, or the text of it.\n3. `summary.md`: your first summary as you said it, and what they corrected.\n4. `offer.md`: your offer as you said it: their words, your idea, a benefit, one limit, and a rough price.\n5. `email.md`: the follow-up email, in fewer than 120 words.\n6. `review.md`: how many minutes you spoke and they spoke, and five things to do better.\n\nDo not talk about clients or results that are not real. The recording is only for you, unless the other person agrees to more.'),
  doneIf: [
    B('العميل تكلم أكثر منك في التسجيل.', 'The client speaks more than you in the recording.'),
    B('سألت ثلاثة أسئلة على الأقل عن جواب سمعته.', 'You asked at least three questions about an answer that you heard.'),
    B('لخّصت مرتين، وسألت هل هذا صحيح.', 'You summed up two times, and asked if it was right.'),
    B('قلت شيئاً لا تفعله خدمتك.', 'You said one thing that your service does not do.'),
    B('المكالمة انتهت بخطوة وموعد واسم.', 'The call ended with a step, a date and a name.'),
    B('أُرسل البريد في اليوم نفسه.', 'You wrote the email the same day.')
  ],
  solution: B(SOL + '**لاحظ**\nالتلخيص الأول كان خطأ، وهذا أنفع جزء في المكالمة: المشكلة ليست العدد، بل أن شخصاً واحداً يعرف العمل. والمراجعة فيها أرقام من التسجيل، لا انطباعات.', SOL + '**Notice**\nThe first summary was wrong, and that is the most useful part of the call: the problem is not the number, but that only one person knows the work. The review has numbers from the recording, and not feelings.'),
  pitfalls: [
    B('عرض الحل في الدقيقة الخامسة. اسأل ثلاثة أسئلة أخرى أولاً.', 'You offer the answer in minute five. Ask three more questions first.'),
    B('قراءة الأسئلة كاستبيان. اتبع كلامه، لا ورقتك.', 'You read the questions like a form. Follow what they say, and not your paper.'),
    B('الموافقة على كل شيء كي تكسب العمل. الندم يأتي في الأسبوع الثاني.', 'You say yes to everything to get the job. You are sorry in the second week.'),
    B('إنهاء المكالمة بلا موعد لأنك تخجل أن تطلبه.', 'You end the call with no date, because you are shy to ask.')
  ],
  test: [
    Q(B('هدف أول مكالمة:', 'What is the goal of the first call?'), [B('أن أفهم المشكلة', 'to understand the problem'), B('أن أوقّع العقد قبل أن يغيّر العميل رأيه', 'to sign the contract before they change their mind'), B('أن أعرض كل مشاريعي', 'to show all my projects'), B('أن أعرف عمره', 'to learn how old they are')], B('الحل يأتي بعد الفهم، وقد لا يأتي في المكالمة نفسها.', 'The answer comes after you understand, maybe not today.')),
    Q(B('أيّ ice-breaker آمن؟', 'Which ice-breaker is safe?'), ['How’s your week going?', 'Why are you not married at your age?', 'Who did you vote for?', 'Is your salary good?'], B('سؤال عام وخفيف، ويجيب عنه الشخص بما يريد.', 'It is light, and people can answer with as much as they like.')),
    Q(B('Do you mind if I ask about the budget? الموافق يقول:', 'Do you mind if I ask about the budget? A person who agrees says:'), ['Not at all.', 'Yes, I mind that question a lot.', 'Yes, very much.', 'I’d rather you didn’t.'], B('Not at all: لا أمانع أبداً، أي تفضل واسأل.', 'Not at all: it is no problem, so please ask.')),
    Q(B('I’ll tell you as soon as I ___ .', 'I’ll tell you as soon as I ___ .'), ['know', 'will know', 'knew it', 'knowing'], B('مضارع بعد as soon as، ولا تأتي will بعدها.', 'The present comes after as soon as, and never will.')),
    Q(B('Could you tell me how much ___ ?', 'Could you tell me how much ___ ?'), ['it costs', 'does it cost', 'costs it', 'is it cost'], B('هذا سؤال غير مباشر: ترتيب جملة عادية بلا does.', 'It is an indirect question, so normal order and no does.')),
    Q(B('Do you know ___ she got the email?', 'Do you know ___ she got the email?'), ['whether', 'did', 'that did', 'does'], B('سؤال بنعم أو لا في الداخل يأخذ whether أو if.', 'A yes or no question inside takes whether or if.')),
    Q(B('أيّ سؤال عن الواقع؟', 'Which question is about what really happens?'), ['When was the last time you lost an order?', 'Would you use a beautiful new tool if we built one?', 'Do you like tools?', 'Is it good?'], B('حدث وقع فعلاً أصدق من توقع عمّا قد يفعله.', 'A real event is truer than a guess about the future.')),
    Q(B('العميل: It takes a lot of time. السؤال التالي:', 'The client: It takes a lot of time. What is your next question?'), ['How many hours a week, roughly?', 'And do you also have a problem with your website?', 'OK. What is your budget?', 'Why?'], B('تتبع كلامه، وتحوّل «كثيراً» إلى رقم تفهمه أنت.', 'You follow their words, and turn «a lot» into a number.')),
    Q(B('hidden cost مثل:', 'What is an example of a hidden cost?'), [B('موظفة تضيع نصف يوم في النسخ', 'a person who loses half a day on copying'), B('سعر البرنامج المكتوب على الفاتورة', 'the price of the tool on the invoice'), B('إيجار المكتب', 'the rent of the office'), B('سعر المنتج', 'the price of the product')], B('لا يظهر في أيّ فاتورة، ولا يراه أحد حتى تسأل.', 'It is on no invoice, and nobody sees it until you ask.')),
    Q(B('We moved last month. رد يُظهر الاهتمام:', 'We moved last month. Which answer shows interest?'), ['Did you?', 'Do you?', 'Are you?', 'Have you?'], B('moved ماضٍ بسيط، فالفعل المساعد في السؤال did.', 'moved is past simple, so the helping verb is did.')),
    Q(B('العميل: We need it for the big one. لم تفهم. تقول:', 'The client: We need it for the big one. You did not understand. You say:'), ['Sorry, what do you mean by «the big one»?', 'Yes, of course, the big one is very important to us too.', 'What?', 'OK.'], B('اسأل عن الكلمة نفسها فوراً، قبل أن يُبنى عليها شيء.', 'Ask about the exact words now, before you build on them.')),
    Q(B('Thirteen أم thirty؟ كيف تتأكد؟', 'Thirteen or thirty? How do you check?'), ['One-three, or three-zero?', 'I will write one of them and see what happens.', 'Say it again! Again!', 'It does not matter.'], B('قول الأرقام منفصلة يزيل كل شك في ثانيتين.', 'To say the digits one by one leaves no doubt.')),
    Q(B('لخّصت، فقال: Exactly! ماذا يعني؟', 'You sum up, and they say: Exactly! What does it mean?'), [B('فهمته، ويمكنني أن أنتقل', 'I got it, and I can move on'), B('هو يسخر مني ويريد أن ينهي المكالمة', 'they are laughing at me and want to stop'), B('يريد خصماً', 'they want a discount'), B('لم يسمعني', 'they did not hear me')], B('هذه هي الكلمة التي تنتظرها قبل أن تعرض أيّ حل.', 'It is the word that you wait for before you offer anything.')),
    Q(B('Everything depends ___ one person.', 'Everything depends ___ one person.'), ['on', 'in', 'of', 'from'], B('نقول depend on مثل rely on، ولا نقول depend of.', 'It is depend on, the same as rely on.')),
    Q(B('It sends the invoice at once, ___ your team is free.', 'It sends the invoice at once, ___ your team is free.'), ['which means', 'what means', 'that means it', 'this which'], B('which means تربط ما يفعله النظام بما يكسبه العميل.', 'which means connects what it does to what they get.')),
    Q(B('أيّ وعد أمين؟', 'Which promise is honest?'), ["I'd expect it to save a few hours a week.", 'It will double your sales in the first month for sure.', 'It never breaks.', 'You will be rich.'], B('توقع حذر يمكن قياسه، لا ضمان لشيء ليس في يدك.', 'It is a careful guess that you can measure.')),
    Q(B('You’ll have the exact price ___ Thursday.', 'You’ll have the exact price ___ Thursday.'), ['by', 'until', 'since', 'for'], B('by للموعد النهائي: يوم الخميس أو قبله، لا بعده.', 'by is for a deadline: on Thursday or before it.')),
    Q(B('لماذا تقول ما لا يفعله حلّك؟', 'Why do you say what your system does not do?'), [B('كي يصدقني في الباقي ولا يتفاجأ', 'so they believe the rest, with no surprise later'), B('كي أبدو أقل خبرة من غيري في هذا المجال', 'to look like I know less than the others'), B('لأن القانون يطلبه', 'because the law asks for it'), B('كي أرفع السعر', 'to make the price higher')], B('مفاجأة بعد الدفع تكلفك أكثر من صدق قبله.', 'A surprise after they pay costs more than the truth before.')),
    Q(B('Who else ___ to agree?', 'Who else ___ to agree?'), ['needs', 'does need', 'need does', 'is need'], B('كلمة Who هي الفاعل، فيأتي الفعل بعدها بلا does.', 'Who is the subject, so the verb comes with no does.')),
    Q(B('أيّ عنوان لبريد المتابعة؟', 'Which subject is best for a follow-up email?'), ['Late Monday orders: summary and next step', 'Hello again from your friend Omar, how are you?', 'Follow up', 'Hi'], B('يعرف القارئ الموضوع، ويجده بعد شهر حين يبحث.', 'The reader knows the topic, and can find it in a month.')),
    Q(B('أول تذكير بعد أربعة أيام:', 'What is the first nudge after four days?'), [B('فكرة صغيرة نافعة', 'a small useful idea'), B('عتاب لطيف لأنه لم يرد علي حتى الآن', 'soft blame, because they did not answer yet'), B('خصم كبير جداً', 'a very big discount'), B('رسالة إلى مديره', 'a message to the boss')], B('تعطيه سبباً كي يرد، لا سبباً كي يشعر بالذنب.', 'It gives a reason to answer, and not a reason to feel bad.')),
    Q(B('المشروع ليس مناسباً لك. تقول:', 'The project is not right for you. You say:'), ["I don't think I'm the right person for this.", 'Yes, I can do anything, and I will learn it on the way.', 'Your idea is bad.', 'Nothing, and stop answering'], B('رفض صادق يحفظ وقتكما، وقد يعود بعمل يناسبك.', 'An honest no saves time, and they may come back.')),
    Q(B('May I ask what ___ you decide that?', 'May I ask what ___ you decide that?'), ['made', 'did make', 'does', 'was make'], B('كلمة what هي الفاعل: ما الذي جعلك، ثم فعل أصلي.', 'what is the subject here: made you, and the base verb.')),
    Q(B('سألك هل تسجّل، وهو لا يريد. ماذا تفعل؟', 'You ask to record, and the client says no. What do you do?'), [B('لا أسجّل، وأكتب ملاحظات', 'do not record, and take notes'), B('أسجّل، وأحذف التسجيل بعد أن أنتهي منه', 'record it, and delete it when I finish'), B('ألغي المكالمة', 'cancel the call'), B('أسأل مرة ثانية وثالثة', 'ask a second and a third time')], B('الموافقة شرط قبل التسجيل، والرفض لا يحتاج إلى سبب.', 'You need a yes before you record, and a no needs no reason.')),
    Q(B('من الأسبوع 36: ما الذي يبدأ به عرض قوي؟', 'From week 36: what does a strong talk start with?'), [B('حدث أو سؤال أو رقم حقيقي', 'a moment, a question or a real number'), B('اعتذار عن مستوى اللغة وقلة التحضير', 'an apology for the language and the preparation'), B('شعار الشركة', 'the logo of the company'), B('جدول المحتويات', 'a table of contents')], B('أول جملة تجعل الناس يريدون أن يعرفوا ما حدث بعدها.', 'The first line makes people want to know what came next.')),
    Q(B('من الأسبوع 36: سؤال في Q&A لا تعرف جوابه. الأفضل:', 'From week 36: you do not know the answer in a Q&A. What is best?'), ["I don't know, but I can find out.", 'That question is not important for this talk at all.', 'Yes, it does.', 'Next.'], B('صدق ومعه خطوة، ثم رسالة بعد العرض بالجواب.', 'It is honest and has a step, and then a message later.')),
    Q(B('من الأسبوع 35: أيّ جملة SBI؟', 'From week 35: which one is SBI feedback?'), ['In the call, you let her finish, and she told us the real problem.', 'You are a very good listener, and I like to work with you a lot.', 'Good call!', 'You talk too much.'], B('موقف، ثم سلوك رأيته، ثم ما نتج عنه للجميع.', 'It has the situation, the behaviour and the impact.')),
    Q(B('من الأسبوع 34: That’s too expensive. أول جواب:', 'From week 34: That’s too expensive. What is your first answer?'), ['Fair point. Too expensive compared to what?', 'No, it is really cheap, and everybody says so.', 'OK, half price!', 'Then goodbye.'], B('نقرّ بالاعتراض، ثم نسأل قبل أن نلمس السعر.', 'You acknowledge it, and ask before you touch the price.')),
    Q(B('من الأسبوع 34: We could start early, ___ you send the data today.', 'From week 34: We could start early, ___ you send the data today.'), ['provided that', 'despite', 'although of', 'because of'], B('عبارة provided that تعني بشرط أن، وبعدها مضارع.', 'provided that gives a condition, with the present.')),
    Q(B('من الأسبوع 33: ملخص الاجتماع يُرسل:', 'From week 33: you send the summary of a meeting:'), [B('في اليوم نفسه، بأسماء ومواعيد', 'the same day, with names and dates'), B('حين يسأل أحد عنه بعد أسبوع أو أسبوعين', 'when somebody asks, a week or two later'), B('لا يُرسل أبداً', 'never'), B('إلى المدير وحده', 'only to the boss')], B('قرار بلا اسم وموعد لا ينفذه أحد في النهاية.', 'Nobody does a decision that has no name and no date.')),
    Q(B('من الأسبوع 12: في طلب بالبريد، أين تضع ما تريده؟', 'From week 12: where does your request go in an email?'), [B('في البداية', 'near the start'), B('في آخر فقرة بعد كل التفاصيل والقصة', 'in the last paragraph, after all the details'), B('في المرفق', 'in the attached file'), B('لا أذكره', 'I do not say it')], B('القارئ المشغول يقرأ أول سطرين، ثم يقرر هل يكمل.', 'A busy reader reads two lines, and then decides.')),
    Q(B('العميل يقول «ASAP». تسأل:', 'A client says «ASAP». You ask:'), ['What date do you have in mind?', 'Why are all clients always in such a hurry?', 'Tomorrow, then?', 'OK, ASAP.'], B('ASAP ليست موعداً، والتاريخ يمنع خلافاً بعد أسبوع.', 'ASAP is not a date, and a date stops a fight later.')),
    T(B('أكمل بكلمة واحدة: Could you ___ me through a normal day?', 'Complete with one word: Could you ___ me through a normal day?'), ['walk', 'take', 'talk'], B('walk me through: اشرح لي الشيء خطوة بعد خطوة.', 'walk me through is to explain it step by step.')),
    T(B('أكمل بكلمة واحدة: Sorry to ___ in, but can I ask something?', 'Complete with one word: Sorry to ___ in, but can I ask something?'), ['jump', 'cut', 'butt'], B('jump in: تدخل في الكلام، ومعها اعتذار قصير وسبب.', 'jump in is to cut in, with a short sorry and a reason.')),
    T(B('أكمل بكلمة واحدة: So if I understand ___ , it’s one person.', 'Complete with one word: So if I understand ___ , it’s one person.'), ['correctly', 'right', 'well', 'you'], B('نقولها قبل كل تلخيص، ثم نسأل Is that right.', 'You say it before a summary, and then ask Is that right?')),
    T(B('أكمل بكلمة واحدة: Just as a ___ , around $1,000. (رقم تقريبي)', 'Complete with one word: Just as a ___ , around $1,000. (a rough number)'), ['ballpark', 'guide', 'estimate'], B('كلمة ballpark: رقم للتوجيه، وبعده سعر دقيق مكتوب.', 'A ballpark gives an idea, and the exact price comes later.')),
    T(B('أكمل بكلمة واحدة: How ___ talking again on Monday? (اقتراح)', 'Complete with one word: How ___ talking again on Monday? (a suggestion)'), ['about'], B('How about ثم ing: اقتراح خفيف في شكل سؤال.', 'How about with ing is a light suggestion as a question.')),
    T(B('أكمل بكلمة واحدة: Please get in ___ if you need help.', 'Complete with one word: Please get in ___ if you need help.'), ['touch', 'contact'], B('get in touch: تتواصل معي، وهي تترك الباب مفتوحاً.', 'get in touch leaves the door open for later.')),
    T(B('من الأسبوع 36. أكمل بكلمة واحدة: Let me ___ my notes.', 'From week 36. Complete with one word: Let me ___ my notes.'), ['check', 'see', 'read'], B('تقولها بهدوء حين تنسى، في عرض أو في مكالمة.', 'You say it calmly when you forget, in a talk or a call.')),
    O(B('رتّب المكالمة:', 'Put the call in order:'), ['Thanks for making the time today.', 'Could you walk me through a normal day?', 'So if I understand correctly, it all depends on Omar.', "What I'd suggest is a small system.", 'How about talking again on Monday?'], B('بداية، ثم أسئلة، ثم تلخيص، ثم عرض، ثم خطوة.', 'The start, questions, a summary, an offer, and a step.')),
    O(B('رتّب السؤال:', 'Put the question in order:'), ['Could you', 'tell me', 'how many orders', 'you get', 'in a week?'], B('السؤال غير مباشر: orders ثم you get بلا do بينهما.', 'It is an indirect question: you get, with no do.')),
    O(B('رتّب بريد المتابعة:', 'Put the follow-up email in order:'), ['Thank you for your time today.', 'Here is what I understood.', "Next step: I'll send you a plan by Thursday.", 'If I got anything wrong, please tell me.'], B('شكر، ثم ما فهمته، ثم الخطوة، ثم باب للتصحيح.', 'Thanks, what you understood, the step, and room to correct.'))
  ]
};
