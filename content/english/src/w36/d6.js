const { B, Q, T, O } = require('../lib');
const SOL = `**My month project** (the shop, the people and the numbers are invented)

**1. The talk in one page**
Big idea: A small queue can save every order on a busy day.
Opening line: At 11 PM on a Friday, my phone rang 30 times.
How things were → 400 orders in ten minutes → a bigger server didn't help → the queue worked → «If you try one thing on Monday, count your failed orders.»

**2. The titles of my slides**
1. On Friday night, my phone rang 30 times
2. We lost 210 orders in 37 minutes
3. A bigger server didn't help
4. Every order now waits in one table first
5. We have lost no orders since March
6. Count your failed orders on Monday

**3. The demo**
I send ten orders, and I stop the worker. The ten orders stay in the table.
Plan B: a video of 90 seconds on my laptop.

**4. Questions that I expected**
- What if the table is full? → It gets slower, and it doesn't lose anything. I tested it with 50,000 rows.
- Why not Kafka? → For 300 orders a day, it's more than we need.
- Does it work with a million? → I don't know. I only know our case.

**5. Feedback from three people** (SBI)
- Sara: When you showed the table, you stopped for two seconds. I could read it. Thank you.
- Omar: In the demo, you spoke to the screen. From the back, I didn't hear the result.
- Lina: At the end, you said the big idea again. I told it to my team the same day.

**6. The second talk**
I'll look at the audience before each result in the demo. I'll cut slide 3 to one minute, because I used 17 minutes and not 15.

`;
module.exports = {
  title: B('ختام الشهر التاسع والاختبار', 'Close month 9, and take the test'),
  goal: B('تقدم عرضاً حقيقياً من 15 دقيقة، وتجمع ملاحظات ثلاثة أشخاص، وتكتب خطة لعرض أفضل، ثم تؤدي الاختبار. يُفتح الأسبوع 37 عندما تحصل على 70% أو أكثر.', 'Give a real talk of 15 minutes, collect feedback from three people, write a plan for a better one, and then take the test. Week 37 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل فكرتك الكبيرة وأول جملة من العرض من الذاكرة.', 'Day 1: say your big idea and your opening line from memory.'),
    B('اليوم 2: اشرح رسماً لمن لا يرى الشاشة.', 'Day 2: explain a picture to a person who cannot see the screen.'),
    B('اليوم 3: قل جملة فيها رقم، ثم اسكت ثانيتين.', 'Day 3: say a sentence with a number, and then pause for two seconds.'),
    B('اليوم 4: أعد سؤالاً صعباً بكلمات هادئة، ثم أجب.', 'Day 4: repeat a hard question in calm words, and then answer it.'),
    B('اليوم 5: قل أربع جمل تبدأ بها عرضاً على الإنترنت.', 'Day 5: say four sentences that start a talk online.'),
    B('من الأسبوع 35: أعطِ ملاحظة SBI عن عرض شاهدته.', 'From week 35: give SBI feedback about a talk that you watched.')
  ],
  project: B('**مشروع ختام الشهر: عرض حقيقي**. اختر فكرة من مشاريعك، وقدّمها بالإنجليزية في 15 دقيقة لفريقك، أو في لقاء محلي، أو في تسجيل ترسله إلى ثلاثة أشخاص. واجمع في `week-36/`:\n1. `talk.md`: الفكرة الكبيرة، وخطوات القصة الخمس، ووصف من 60 إلى 100 كلمة.\n2. الشرائح: 12 على الأكثر، وكل عنوان جملة.\n3. تجربة حية من ثلاث دقائق، ومعها تسجيل احتياطي.\n4. `questions.md`: سبعة أسئلة متوقعة مع أجوبتها، منها واحد جوابه I don’t know مع خطوة.\n5. التسجيل، مع ترجمة نصية راجعتها بنفسك وفصول.\n6. `feedback.md`: ملاحظة SBI من ثلاثة أشخاص بكلماتهم، ثم خطة للعرض الثاني: شيئان تغيّرهما، وشيء تبقيه.\n7. فقرة عن الشهر التاسع: الاجتماعات، والإقناع، والملاحظات، والعروض. ما الأصعب؟\n\nلا تنشر التسجيل قبل أن يوافق كل من ظهر فيه. وافحص الشاشة: لا مفاتيح، ولا بريد، ولا أسماء عملاء. ولا تكتب ملاحظات لم يقلها أحد.', '**Month project: a real talk**. Choose an idea from your projects, and give a talk of 15 minutes in English: to your team, at a local event, or in a recording for three people. Collect in `week-36/`:\n1. `talk.md`: the big idea, the five steps of the story, and a description of 60 to 100 words.\n2. The slides: no more than 12, and each title is a sentence.\n3. A live demo of three minutes, with a backup recording.\n4. `questions.md`: seven questions that you expect, with answers. One answer is I don’t know, with a step.\n5. The recording, with chapters and with captions that you checked yourself.\n6. `feedback.md`: SBI feedback from three people in their own words, and a plan for the second talk: two things to change, and one to keep.\n7. A paragraph about month 9: meetings, persuasion, feedback and talks. What was the hardest?\n\nDo not publish the recording before all the people in it agree. Look at the screen: no keys, no email, no client names. And do not write feedback that nobody gave you.'),
  doneIf: [
    B('العرض بين 13 و16 دقيقة في التسجيل.', 'The talk is between 13 and 16 minutes in the recording.'),
    B('عناوين الشرائح وحدها تحكي القصة.', 'The slide titles alone tell the story.'),
    B('التسجيل الاحتياطي يعمل بلا إنترنت.', 'The backup recording works with no internet.'),
    B('قرأت الترجمة النصية كلها وصححت الأرقام والأسماء والنفي.', 'You read all the captions, and corrected numbers, names and not.'),
    B('ثلاثة أشخاص حقيقيون كتبوا أو قالوا ملاحظاتهم.', 'Three real people wrote or said their feedback.'),
    B('خطة العرض الثاني فيها شيئان يمكن قياسهما.', 'The plan for the second talk has two things that you can measure.')
  ],
  solution: B(SOL + '**لاحظ**\nعناوين الشرائح الستة وحدها تحكي القصة. وصاحب العرض كتب أنه تجاوز الوقت بدقيقتين، ولم يخفِ ذلك. وملاحظة Omar محددة: متى، وماذا فعل، وما أثره.', SOL + '**Notice**\nThe six titles alone tell the story. The speaker wrote that the talk was two minutes too long, and did not hide it. The feedback from Omar is specific: when, what happened, and what it did.'),
  pitfalls: [
    B('انتظار أن تصير لغتك كاملة قبل أول عرض. أول عرض هو الذي يحسّنها.', 'You wait for perfect English before your first talk. The first talk is what makes it better.'),
    B('زيادة الشرائح قبل العرض بيوم. احذف، ولا تضف.', 'You add slides one day before. Cut, and do not add.'),
    B('التمرن على الشاشة فقط. تمرّن واقفاً، وبصوت عالٍ.', 'You practise only on the screen. Practise standing up, and aloud.'),
    B('سؤال الناس هل أعجبكم؟ اسألهم أين تاهوا.', 'You ask people if they liked it. Ask them where they got lost.')
  ],
  test: [
    Q(B('أيّ واحدة big idea؟', 'Which one is a big idea?'), ['A clear error message saves an hour of work.', 'Error messages, their types, and our tools', 'Error messages', 'How I work'], B('جملة كاملة يمكن أن يوافق عليها أحد أو يخالفها.', 'It is a full sentence, and people can agree or disagree.')),
    Q(B('في القصة، ماذا يأتي بعد المشكلة مباشرة؟', 'In the story, what comes right after the problem?'), [B('ما جربناه ولم ينجح', 'what we tried, and it did not work'), B('شكر لكل من ساعد في تنظيم الفعالية', 'thanks to all who helped with the event'), B('السعر', 'the price'), B('الأسئلة', 'the questions')], B('المحاولة الفاشلة تجعل الحل مفهوماً، والقصة صادقة.', 'The failed try makes the fix clear and the story honest.')),
    Q(B('We ___ when the server went down.', 'We ___ when the server went down.'), ['were sleeping', 'have slept', 'sleep', 'are sleeping'], B('مشهد طويل قطعه حدث قصير، فهو ماضٍ مستمر.', 'It is a long scene that a short event cut, so past continuous.')),
    Q(B('How many of you ___ tried this?', 'How many of you ___ tried this?'), ['have', 'has', 'are', 'did'], B('you هنا جمع، ومع التصريف الثالث نستعمل have.', 'Here you is plural, and the third form needs have.')),
    Q(B('أيّ جملة لا تبدأ بها عرضاً؟', 'Which sentence should not start a talk?'), ['Sorry, my English is bad.', 'At 11 PM on a Friday, my phone rang 30 times.', 'Imagine a shop with no orders.', 'Last year, we lost 210 orders.'], B('اعتذار قبل أن يحدث شيء يجعل الناس يبحثون عن العيب.', 'An apology before anything happens makes them look for faults.')),
    Q(B('عنوان الشريحة الأفضل:', 'What is the best slide title?'), ['We have lost no orders since March', 'Results and other numbers from this year', 'Results', 'Thank you'], B('العنوان نفسه يقول النتيجة، ويفهمها من تأخر أيضاً.', 'The title itself gives the result, so nobody gets lost.')),
    Q(B('The menu is ___ the left.', 'The menu is ___ the left.'), ['on', 'in', 'at of', 'to'], B('on the left و on the right، ولكن in the middle.', 'It is on the left and on the right, but in the middle.')),
    Q(B('This is where the error ___ .', 'This is where the error ___ .'), ['happens', 'does happen it', 'happen', 'does it happen'], B('بعد This is where جملة عادية لا سؤال، والفاعل مفرد.', 'A normal sentence comes next, and error is singular.')),
    Q(B('Orders ___ to 400 in ten minutes.', 'Orders ___ to 400 in ten minutes.'), ['rose', 'raised', 'were risen', 'have raise'], B('rise بلا مفعول وماضيه rose، و raise يحتاج إلى مفعول.', 'rise has no object, its past is rose, and raise needs one.')),
    Q(B('As you can see here, … ما المشكلة؟', 'As you can see here, … What is the problem?'), [B('بعض الناس لا يرون الشاشة', 'some people cannot see the screen'), B('الجملة خطأ في القواعد، ولا يقولها أحد', 'the grammar is wrong, and nobody says it'), B('طويلة جداً', 'it is too long'), B('كلمة see ممنوعة', 'the word see is not allowed')], B('صِف المهم بكلامك، فيفهم من يسمع التسجيل أيضاً.', 'Describe what matters, and those who only listen follow too.')),
    Q(B('متى تسكت؟', 'When do you pause?'), [B('بعد الرقم الأهم', 'after the main number'), B('في وسط كل كلمة طويلة حتى أتذكرها', 'in the middle of each long word'), B('أبداً', 'never'), B('حين يضحك أحد فقط', 'only when somebody laughs')], B('ثانيتان تعطيان الناس وقتاً كي يفهموا حجم الرقم.', 'Two seconds let people feel how big the number is.')),
    Q(B('It was the queue ___ saved us.', 'It was the queue ___ saved us.'), ['that', 'what', 'who it', 'where'], B('It was … that: نبرز شيئاً واحداً دون غيره.', 'It was … that makes one thing stronger than the rest.')),
    Q(B('Tell me where you ___ lost.', 'Tell me where you ___ lost.'), ['got', 'did get', 'did you get', 'getting'], B('سؤال داخل جملة: ترتيب عادي وماضٍ بلا did.', 'A question inside a sentence has normal order and no did.')),
    Q(B('نسيت ما بعدها في وسط العرض. تقول:', 'You forget what comes next in your talk. You say:'), ['Where was I? Ah, yes: the queue.', 'Sorry, sorry, I am so bad at this, I am very sorry.', 'The end.', 'Nothing, and leave'], B('سؤال هادئ لنفسك بصوت عالٍ، ثم تكمل من ملاحظاتك.', 'It is a calm question to yourself, and then you go on.')),
    Q(B('I’m ___ to send ten orders.', 'I’m ___ to send ten orders.'), ['about', 'near', 'soon', 'ready for'], B('be about to: على وشك أن أفعل الشيء خلال ثوانٍ.', 'be about to is for something in the next seconds.')),
    Q(B('التجربة لا تعمل. كم مرة تحاول قبل التسجيل الاحتياطي؟', 'The demo fails. How many times do you try before the backup recording?'), [B('مرة واحدة', 'one time'), B('حتى تعمل، مهما احتاجت من وقت', 'until it works, however long it takes'), B('عشر مرات', 'ten times'), B('لا أستعمل التسجيل', 'I never use the recording')], B('وقت الجمهور أغلى من أن تصلح فيه عطلاً أمامهم.', 'The time of the audience is worth more than your bug.')),
    Q(B('أول خطوة بعد أن تسمع سؤالاً:', 'What is the first step after you hear a question?'), [B('أعيده بصوت عالٍ للجميع', 'repeat it aloud for all'), B('أقول إن السؤال رائع جداً في كل مرة', 'say that it is a great question, every time'), B('أنظر إلى الساعة', 'look at the clock'), B('أجيب بسرعة', 'answer very fast')], B('من يجلس في الخلف لم يسمع، وأنت تتأكد من فهمك.', 'The back did not hear it, and you check that you understood.')),
    Q(B('سؤال هجومي. بعد جوابك تنظر إلى:', 'It was a hostile question. After your answer, you look at:'), [B('شخص آخر في القاعة', 'another person in the room'), B('السائل نفسه حتى يعتذر أمام الجميع', 'the same person, until they say sorry'), B('الأرض', 'the floor'), B('هاتفي', 'my phone')], B('النظر إليه دعوة إلى جولة ثانية، والتحويل ينهيها.', 'To keep looking at them invites a second round.')),
    Q(B('سؤال خارج الموضوع. تقول:', 'The question is off-topic. You say:'), ['Happy to talk about it at the break.', 'Why do you ask about that? It has nothing to do with us.', 'No.', 'That is silly.'], B('لا تغلق الباب، وتحفظ وقت بقية الجمهور للموضوع.', 'You do not close the door, and you save time for the topic.')),
    Q(B('___ everyone hear me?', '___ everyone hear me?'), ['Can', 'Is', 'Are', 'Has'], B('سؤال عن القدرة: Can ثم الفاعل ثم الفعل الأصلي.', 'It asks if they are able: Can, the subject, the base verb.')),
    Q(B('الترجمة الآلية كتبت We can lose it. وأنت قلت can’t. ماذا تفعل؟', 'The captions say We can lose it, but you said can’t. What do you do?'), [B('أصححها قبل النشر', 'correct it before I publish'), B('أتركها، فالمشاهد سيفهم من السياق غالباً', 'leave it, because viewers will understand from the rest'), B('أحذف الترجمة كلها', 'delete all the captions'), B('أخفض الصوت', 'turn the sound down')], B('كلمة نفي واحدة قلبت المعنى، ومن لا يسمع لن يعرف.', 'One lost not changes it all, and a deaf viewer cannot know.')),
    Q(B('The line keeps ___ .', 'The line keeps ___ .'), ['dropping', 'to drop', 'drop', 'dropped it'], B('keep ثم ing: يحدث مرة بعد مرة، ولا يتوقف.', 'keep with ing: it happens again and again.')),
    Q(B('آخر شيء يسمعه الجمهور يجب أن يكون:', 'The last thing that the audience hears should be:'), [B('فكرتي الكبيرة', 'my big idea'), B('جواباً طويلاً عن سؤال خارج الموضوع', 'a long answer to an off-topic question'), B('اعتذاراً عن الوقت', 'an apology about the time'), B('صوت الميكروفون', 'the sound of the microphone')], B('النهاية هي أكثر ما يحمله الناس معهم إلى البيت.', 'People take the end home with them.')),
    Q(B('وصف العرض للفعالية. أيّ جملة أفضل؟', 'It is a description for an event. Which sentence is best?'), ["You'll leave with a queue that you can use on Monday.", 'I have worked with many different systems for a very long time.', 'I am great.', 'Queues.'], B('تقول للقارئ ماذا سيأخذ هو معه، لا من أنت.', 'It tells readers what they get, and not who you are.')),
    Q(B('من الأسبوع 35: أيّ جملة observation؟', 'From week 35: which sentence is an observation?'), ['You spoke to the screen for two minutes.', 'You were not really interested in the audience at all.', 'You are shy.', 'You are boring.'], B('حدث يمكن أن تصوّره الكاميرا، وليس حكماً على الشخص.', 'A camera could film it, and it is not about who they are.')),
    Q(B('من الأسبوع 35: What have you ___ so far?', 'From week 35: What have you ___ so far?'), ['tried', 'try', 'trying', 'did try'], B('have ثم التصريف الثالث: محاولات حتى هذه اللحظة.', 'have with the third form, for tries until now.')),
    Q(B('من الأسبوع 35: It might be worth ___ it again.', 'From week 35: It might be worth ___ it again.'), ['recording', 'to record', 'record', 'recorded'], B('worth ثم ing: اقتراح لطيف، ولا تأتي بعدها to.', 'worth comes with ing, and never with to.')),
    Q(B('من الأسبوع 34: عندك بديل جاهز. اسمه:', 'From week 34: you have an alternative that is ready. We call it:'), ['a BATNA', 'an agenda', 'a softener for the talk', 'a dry run'], B('أفضل ما يمكنك فعله إن لم تصلوا إلى اتفاق.', 'It is the best thing that you can do with no agreement.')),
    Q(B('من الأسبوع 34: ___ being new, it is stable.', 'From week 34: ___ being new, it is stable.'), ['Despite', 'Although', 'But', 'However'], B('قبل ing أو اسم نستعمل Despite، لا Although.', 'Before ing or a noun it is Despite, and not Although.')),
    Q(B('من الأسبوع 33: من يكتب ما اتُّفق عليه في الاجتماع؟', 'From week 33: who writes down what the meeting agreed on?'), ['the note-taker', 'the person who came last, as a kind of game', 'the client', 'nobody'], B('دور واحد معروف من البداية، فلا تضيع القرارات.', 'It is one clear role from the start, so no decision is lost.')),
    Q(B('من الأسبوع 30: صفحة how-to تجيب عن:', 'From week 30: a how-to page answers:'), [B('كيف أفعل شيئاً محدداً؟', 'how do I do one exact thing?'), B('ما تاريخ هذه الشركة منذ تأسيسها؟', 'what is the history of the company?'), B('من كتب الكود؟', 'who wrote the code?'), B('كم السعر؟', 'how much is it?')], B('القارئ عنده مهمة الآن، ويريد خطواتها بلا قصة.', 'The reader has a task now, and wants the steps.')),
    Q(B('شخص ظهر في تسجيلك ولم يوافق على النشر:', 'A person is in your recording, and does not agree to publish it:'), [B('أقص الجزء الذي ظهر فيه', 'cut the part with that person'), B('أنشره، فقد وافق حين حضر العرض', 'publish it, because they came to the talk'), B('أنشره بلا اسمه', 'publish it without the name'), B('أنتظر شهراً ثم أنشره', 'wait for a month and publish it')], B('الحضور ليس موافقة على النشر، والقص يحل المشكلة.', 'To come is not to agree, and a cut solves it.')),
    T(B('أكمل بكلمة واحدة: What I ___ you to remember is this. (أريد)', 'Complete with one word: What I ___ you to remember is this. (I would like)'), ['want', 'need'], B('What I want you to remember is: تؤخر الأهم إلى الآخر.', 'What I want you to remember is puts the main thing last.')),
    T(B('أكمل بكلمة واحدة: If you take one thing ___ , take this.', 'Complete with one word: If you take one thing ___ , take this.'), ['home', 'away'], B('take home: ما يبقى معك من العرض بعد أن ينتهي.', 'take home is what stays with you after the talk.')),
    T(B('أكمل بكلمة واحدة: Don’t worry about the ___ . Look at line 3. (الباقي)', 'Complete with one word: Don’t worry about the ___ . Look at line 3. (all the other lines)'), ['rest', 'others'], B('the rest: كل ما بقي، والعين تذهب إلى سطر واحد.', 'the rest is all that is left, and eyes go to one line.')),
    T(B('أكمل بكلمة واحدة: We have time for ___ more question. (الأخير)', 'Complete with one word: We have time for ___ more question. (it is the last)'), ['one', '1'], B('جملة تنبه الناس إلى النهاية، وبعدها تقول خاتمتك.', 'It tells people that the end is near, and then you close.')),
    T(B('أكمل بكلمة واحدة: Let me ___ to the recording. (أنتقل)', 'Complete with one word: Let me ___ to the recording. (change to it)'), ['switch', 'go', 'move', 'change'], B('switch to: تنتقل من التجربة إلى التسجيل بلا دراما.', 'switch to: you move from the demo to the video, calmly.')),
    T(B('أكمل بكلمة واحدة: Can everyone see my ___ ?', 'Complete with one word: Can everyone see my ___ ?'), ['screen', 'slides'], B('هذا سؤال الدقيقة الأولى في كل عرض على الإنترنت.', 'It is the question of the first minute in each talk online.')),
    T(B('من الأسبوع 35. أكمل بكلمة واحدة: Thanks ___ telling me.', 'From week 35. Complete with one word: Thanks ___ telling me.'), ['for'], B('Thanks for ثم ing: أول جملة بعد كل ملاحظة تسمعها.', 'Thanks for with ing is the first sentence after feedback.')),
    O(B('رتّب القصة:', 'Put the story in order:'), ['We run a small shop.', 'Then 400 orders arrived in ten minutes.', "A bigger server didn't help.", 'What finally worked was a queue.', 'If you take one thing home, take this.'], B('الوضع، ثم الحدث، ثم الفشل، ثم الحل، ثم ما تأخذه.', 'How it was, the event, the failed try, the fix, and the takeaway.')),
    O(B('رتّب الجواب عن سؤال:', 'Put the answer to a question in order:'), ['The question is: why not Kafka?', "It's more than we need,", 'because we have 300 orders a day.', 'Does that answer your question?'], B('أعد السؤال، ثم الجواب، ثم السبب، ثم تأكد من السائل.', 'Repeat it, answer it, give the reason, and check.')),
    O(B('رتّب الاستعداد:', 'Put the preparation in order:'), ['Write the big idea.', 'Make the slides.', 'Rehearse with a clock.', 'Do a dry run in the real room or tool.'], B('الفكرة تسبق الشرائح، والتجربة الكاملة قرب الموعد.', 'The idea comes before slides, and the dry run comes near the day.'))
  ]
};
