const { B, Q, T, O } = require('../lib');
const SOL = `**My last project** (a short example; the person and the numbers are invented)

**1. check.md**

| Skill | I can… | Last time | How hard? |
|---|---|---|---|
| Reading | read a changelog and tell my team what breaks | Monday | easily |
| Listening | follow a 30-minute meeting with no subtitles | Wednesday | with some help |
| Writing | write a one-pager that asks for a decision | last week | easily |
| Speaking | answer client questions on the phone | Tuesday | with some help |

Two minutes about my work: 5 long stops, 1 sentence that I did not finish. (Month one: 19 and 8.)

**2. log.md**

| Mistake | Correct | My sentence | Seen |
|---|---|---|---|
| the file that I sent it | the file that I sent | The file that I sent has two sheets. | 9, then 2 |
| discuss about | discuss | We need to discuss the price. | 6, then 1 |

**3. portfolio.pdf**

Eight pieces. Names and numbers are changed. One before and after: one long sentence became four short ones, and the request is now a question.

**4. talk**

Ten minutes: How three shops stopped losing orders. Five questions, and one that I could not answer. I wrote to Omar the next day with the answer.

**5. plan.md**

By the end of June, I'll have given one talk in English to people I don't know. I'll record two minutes every Sunday. On a bad day, I'll do five minutes. Lina will ask me every week.

**6. letter.md**

Dear me,
You're afraid of the phone. The first call will be hard, and the tenth will be boring. Don't spend a month on apps. Speak in week one, even if it's only to your laptop. A year from now, you'll still make mistakes, and people will understand you.

`;
module.exports = {
  title: B('ختام الرحلة والاختبار الأخير', 'The end of the journey, and the last test'),
  goal: B('تجمع عمل السنة في ستة ملفات، وتختبر نفسك من الأسبوع الأول إلى الأخير. تنجح بنسبة 70% أو أكثر.', 'Bring the work of the year together in six files, and test yourself from the first week to the last. You pass with 70% or more.'),
  review: [
    B('اليوم 1: قل ثلاث جمل I can، ومع كل واحدة آخر مرة.', 'Day 1: say three sentences with I can, with the last time for each.'),
    B('اليوم 2: قل خمس جمل فيها خطؤك القديم، وهو الآن صحيح.', 'Day 2: say five sentences with your old mistake, now right.'),
    B('اليوم 3: قل فرقاً واحداً بين قطعة قديمة وجديدة.', 'Day 3: say one difference between an old piece and a new one.'),
    B('اليوم 4: اسحب موضوعاً وتكلم دقيقتين بالخطوات الأربع.', 'Day 4: take a topic, and speak for two minutes with the four steps.'),
    B('اليوم 5: قل هدف السنة بـ By the end of.', 'Day 5: say your goal for the year with By the end of.'),
    B('من الأسبوع الأول: عرّف نفسك في ثلاث جمل، ثم في دقيقة.', 'From week 1: introduce yourself in three sentences, and then in one minute.')
  ],
  project: B('**مشروع الختام**. في `week-48/`:\n1. `check.md`: جدول المهارات الأربع مع آخر مرة، ورقما التسجيل، ونتيجة اختبار تجريبي إن أخذته.\n2. `log.md`: سجل أخطائك، والعدد قبل العمل عليها وبعده.\n3. `portfolio`: ثماني قطع، وواحدة منها قبل وبعد، بلا أسماء حقيقية.\n4. **تسجيل**: عرض عشر دقائق، ثم خمسة أسئلة لا تعرفها، ثم المواقف الثلاثة (عميل غاضب، وسعر، ومقابلة).\n5. `plan.md`: هدف واحد، وخطواته، ومن سيسألك.\n6. `letter.md`: رسالة إلى نفسك في اليوم الأول.\n\nثم **علّم شخصاً** درساً واحداً مدة نصف ساعة.\n\nهذا المشروع دليلك أنت. الموقع **لا يمنح مستوى ولا شهادة**: إن احتجت إلى واحدة، فخذ اختباراً رسمياً تقبله الجهة التي تطلبه.',
    '**The last project**. In `week-48/`:\n1. `check.md`: the table of the four skills with the last time, the two numbers from your recording, and the result of a mock test if you took one.\n2. `log.md`: your error log, with the number before you worked on each mistake and after it.\n3. `portfolio`: eight pieces, one of them before and after, with no real names.\n4. **A recording**: a ten-minute talk, five questions that you do not know, and the three cases (an angry client, a price, an interview).\n5. `plan.md`: one goal, its steps, and who will ask you.\n6. `letter.md`: a letter to yourself on day one.\n\nThen **teach a person** one lesson for half an hour.\n\nThis project is your own evidence. The site **gives no level and no certificate**: if you need one, take an official exam that the people who ask for it accept.'),
  doneIf: [
    B('كل جملة I can معها تاريخ حقيقي.', 'Each I can sentence has a real date.'),
    B('سجل الأخطاء فيه رقمان لكل خطأ: قبل وبعد.', 'The error log has two numbers for each mistake: before and after.'),
    B('ثماني قطع، ولا يظهر فيها أي اسم أو بريد أو رقم حقيقي لغيرك.', 'There are eight pieces, with no real name, email address or number of another person.'),
    B('أجبت عن خمسة أسئلة لم تعرفها مسبقاً، بلا لغة أخرى.', 'You answered five questions that you did not know before, with no other language.'),
    B('هدف السنة يستطيع شخص آخر أن يتأكد منه.', 'Another person could check your goal for the year.'),
    B('علّمت شخصاً، وكتبت السؤال الذي أوقفك.', 'You taught a person, and wrote the question that stopped you.')
  ],
  solution: B(SOL + '**لاحظ**\nلا توجد في هذا المثال كلمة fluent، ولا مستوى. توجد أفعال، وتواريخ، وأرقام قبل وبعد، وحدود مكتوبة بصراحة: with some help. من يقرؤه يعرف ماذا يستطيع هذا الشخص أن يفعل يوم الأحد. وهذا أنفع من أي وصف.', SOL + '**Notice**\nThere is no fluent in this example, and no level. There are verbs, dates, numbers before and after, and honest limits: with some help. The reader knows what this person can do on Sunday, and that is worth more than any nice word.'),
  pitfalls: [
    B('تكتب مستوى في سيرتك لأنك أنهيت 48 أسبوعاً.', 'You write a level in your CV because you finished 48 weeks.'),
    B('تصلح القطعة القديمة، فيضيع دليل تقدمك.', 'You fix the old piece, and lose the evidence of your progress.'),
    B('تتوقف تماماً بعد الختام «لأستريح قليلاً».', 'You stop completely after the end, «to rest a little».'),
    B('تضع عشرة أهداف للسنة القادمة.', 'You set ten goals for next year.')
  ],
  test: [
    Q(B('أيّ جملة تصلح can-do statement؟', 'Which sentence works as a can-do statement?'), ['I can run a 30-minute meeting in English.', 'I can say that my English is really good in general.', 'I like English.', 'English is easy.'], B('عمل محدد حدث أو لم يحدث، فيمكن اختباره بسهولة.', 'It happened or it did not, so you can test it.')),
    Q(B('شخص له لكنة قوية ويفهمه الجميع من أول مرة:', 'A person has a strong accent, and everybody understands the first time:'), [B('كلامه واضح ولا مشكلة', 'the speech is clear, and it is fine'), B('يجب أن يعمل سنة كاملة على إخفاء لكنته', 'they need a full year to hide the accent'), B('لا يصلح للاجتماعات', 'they cannot join meetings'), B('ليس عنده قواعد', 'they have no grammar')], B('الهدف أن تُفهم، واللكنة وحدها ليست مشكلة أبداً.', 'The goal is that people understand. An accent is fine.')),
    Q(B('كيف تقيس طلاقتك بنفسك؟', 'How do you check your own fluency?'), [B('أسجل دقيقتين وأعدّ التوقفات الطويلة', 'record two minutes, and count the long stops'), B('أسأل نفسي في المساء هل أشعر أنني أفضل', 'ask myself in the evening if I feel better'), B('أعدّ الكلمات التي أعرفها', 'count the words that I know'), B('أقرأ بسرعة', 'read fast')], B('رقم ترجع إليه بعد شهر خير من شعور يتغير كل يوم.', 'A number that you can compare is better than a feeling.')),
    Q(B('ماذا يعني إنهاء هذا المسار؟', 'What does it mean to finish this course?'), [B('تدربت سنة، والمستوى يقيسه اختبار', 'I practised for a year, and a test measures my level'), B('عندي شهادة رسمية أستطيع أن أقدمها للجامعة', 'I have an official paper that I can give to a university'), B('أتكلم كأهل اللغة', 'I speak like a person born in England'), B('لا أحتاج إلى المراجعة', 'I need no more review')], B('الموقع لا يعطي مستوى، وما تستطيع فعله هو دليلك.', 'The site gives no level. Your evidence is what you can do.')),
    Q(B('الخطأ في كل رسائلك منذ سنتين:', 'The mistake is in all of your messages for two years. It is:'), ['a fossilised error', 'a slip that you do not need to think about', 'an accent', 'a chunk'], B('يتكرر كل مرة، فيحتاج إلى عمل مقصود لأسبوعين.', 'It is there each time, so it needs work for two weeks.')),
    Q(B('الجملة الصحيحة:', 'Choose the right one:'), ['The report that I sent is old.', 'The report that I sent it is a little bit old.', 'The report which I sent it old.', 'The report I sent it is old.'], B('that تعود على report، فلا ضمير بعد الفعل sent.', 'that goes back to the report, so it needs no it.')),
    Q(B('الجملة الصحيحة:', 'Which one has the right order?'), ["I don't know what the reason is.", "I don't know what is the reason for all of this.", "I don't know the reason what is.", "I don't know is what the reason."], B('داخل جملة أخرى يأتي الفاعل قبل is، لا بعدها.', 'Inside another sentence, the subject comes before is.')),
    Q(B('كيف تصحح نفسك أثناء الكلام؟', 'How do you self-correct when you speak?'), ['We need to discuss about… to discuss the price.', 'Oh no, sorry, I made a mistake again, my English is terrible.', 'Silence.', 'I start from the first sentence.'], B('تقول الصحيح مرة واحدة بسرعة، ثم تكمل فكرتك.', 'Say the right one, one time, and go on.')),
    Q(B('ما أول سؤال في المراجعة الأخيرة؟', 'What is the first question of the final edit?'), [B('هل الخلاصة في أول سطرين؟', 'is the main point in the first two lines?'), B('هل كل الفواصل في مكانها الصحيح تماماً؟', 'is each comma in exactly the right place?'), B('هل اللون مناسب؟', 'is the colour right?'), B('كم صفحة؟', 'how many pages?')], B('الفكرة أولاً، ثم البناء، ثم الجملة، ثم التفاصيل.', 'The idea, then structure, sentences and details.')),
    Q(B('The bank changed its page. ___ broke our script.', 'The bank changed its page. ___ broke our script.'), ['This change', 'Furthermore, and also', 'It which', 'However,'], B('this + اسم يربط الجملتين بوضوح ومن غير تكرار.', 'this + a noun connects the two clearly.')),
    Q(B('ما الذي لا تفعله بالقطعة القديمة؟', 'What do you not do with the old piece?'), [B('أصلحها', 'fix it'), B('أضعها بجانب القطعة الجديدة في الملف نفسه', 'put it next to the new one in the same file'), B('أكتب تاريخها', 'write its date'), B('أحفظ نسخة منها', 'keep a copy')], B('هي دليلك على ما كنت عليه، وإصلاحها يمحوه.', 'It shows where you were. A fix deletes the evidence.')),
    Q(B('سؤال مفاجئ في اجتماع، ولا رأي عندك بعد:', 'A sudden question in a meeting, and you have no opinion yet:'), ["I haven't made up my mind. On one side, it's cheaper.", 'Yes, of course, I agree with all of you about everything.', 'No idea.', 'Ask Omar.'], B('صادق، ويعطي الناس شيئاً مفيداً وأنت تفكر.', 'It is honest, and still gives them something useful.')),
    Q(B('هربت منك كلمة umbrella:', 'You lost the word umbrella:'), ['the thing that you open when it rains', 'the rain thing, you know it, the one, that one, yes', 'it is a noun', 'never mind'], B('the thing that + ماذا تفعل به: يفهمك الجميع فوراً.', 'the thing that + what you do with it: all is clear.')),
    Q(B('متى تكون البطاقة سيئة في المراجعة على فترات؟', 'In spaced repetition, when is a card bad?'), [B('كلمة وحدها بلا جملة', 'it is one word, with no sentence'), B('فيها جملة قصيرة من عملي وفراغ واحد', 'it has a short sentence from my work and one gap'), B('أعرف جوابها', 'I know the answer'), B('قرأتها أمس', 'I read it yesterday')], B('الجملة تعلمك المعنى وحرف الجر والموقف معاً.', 'A sentence teaches the meaning, preposition and place.')),
    Q(B('By the end of the year, I ___ one long article.', 'By the end of the year, I ___ one long article.'), ["'ll have written", "'ll wrote", 'have write', 'am written'], B('will have + التصريف الثالث لما ينتهي قبل موعد.', 'will have + the third form, for what ends before a date.')),
    Q(B('أفضل ما تفعله في يوم سيئ:', 'The best thing to do on a bad day:'), [B('خمس دقائق فقط', 'only five minutes'), B('أترك كل شيء وأبدأ من جديد في السنة القادمة', 'leave it all, and start again next year'), B('ثلاث ساعات عقاباً', 'three hours, to be hard on myself'), B('أغيّر الهدف', 'change the goal')], B('العادة تبقى حية، وغداً تعود إلى المقدار المعتاد.', 'The habit stays alive, and tomorrow is a normal day.')),
    Q(B('من الشهر الأول. الجملة الصحيحة:', 'From month 1. The right sentence:'), ['She works in Jeddah.', 'She work in Jeddah from Sunday to Thursday.', 'She is work in Jeddah.', 'She working in Jeddah.'], B('s مع he و she و it في المضارع البسيط دائماً.', 'he, she and it take s in the simple present.')),
    Q(B('من الشهر الأول. تسأل عن الاسم:', 'From month 1. Ask about a name:'), ["What's your name?", 'How is your name, please, and where you live?', 'What your name?', 'Who name you?'], B('نستعمل What مع is، ثم يأتي الاسم بعدها في السؤال.', 'It is What with is, and then the subject.')),
    Q(B('من الشهر الثاني. ___ you call the client yesterday?', 'From month 2. ___ you call the client yesterday?'), ['Did', 'Do', 'Have', 'Were'], B('yesterday ماضٍ منتهٍ، والسؤال بـ Did + فعل بسيط.', 'yesterday is finished: use Did + a simple verb.')),
    Q(B('من الشهر الثالث. رسالة خطأ: Permission denied. المعنى:', 'From month 3. An error says Permission denied. It means:'), [B('لا يُسمح لك بذلك', 'you may not do this'), B('الملف غير موجود في هذا المكان على الجهاز', 'the file is not in this place on the computer'), B('انتهت المساحة', 'there is no more space'), B('تم بنجاح', 'it worked')], B('denied = مرفوض. راجع الصلاحيات قبل أي شيء آخر.', 'denied = they said no. Look at who may open it.')),
    Q(B('من الشهر الرابع. طلب مهذب من زميل:', 'From month 4. A polite request to a colleague:'), ['Could you send me the file by three?', 'Send me the file now, because I need it very quickly.', 'File!', 'You must send.'], B('عبارة Could you مع وقت محدد طلب مهذب وواضح معاً.', 'Could you with an exact time is polite and clear.')),
    Q(B('من الشهر الخامس. الخطوات حتى تظهر المشكلة:', 'From month 5. What you do until the problem shows:'), ['steps to reproduce', 'steps to happiness and a very long life', 'a screenshot', 'the severity'], B('أول ما يحتاجه من سيصلح المشكلة في بلاغك.', 'It is the first thing that a developer needs.')),
    Q(B('من الشهر السادس. If I ___ you, I’d test it first.', 'From month 6. If I ___ you, I’d test it first.'), ['were', 'am', 'will be', 'be'], B('If I were you: نصيحة متخيلة، و were مع كل الضمائر.', 'If I were you is advice, and were goes with I here.')),
    Q(B('من الشهر السابع. عميل غاضب. أول جملة:', 'From month 7. An angry client. Your first sentence:'), ["I'm sorry about the delay. Here's what I'll do today.", 'It was not me, it was the other team, and they never listen.', 'Calm down.', 'Read the contract.'], B('اعتذار عن أثر محدد، ثم خطوة واضحة اليوم نفسه.', 'You are sorry for one exact thing, and then act.')),
    Q(B('من الشهر الثامن. خارج المتفق عليه في العمل:', 'From month 8. It is not in the work that you agreed on:'), ['out of scope', 'out of order', 'out of office', 'out of stock'], B('scope: حدود العمل المكتوبة. وما خارجها له سعر.', 'scope = the limits of the work. The rest has its own price.')),
    Q(B('من الشهر التاسع. ملاحظة لطيفة وواضحة:', 'From month 9. Feedback that is kind and clear:'), ['The demo ran ten minutes over, so we had no time for questions.', 'You are always late, and nobody likes to work with you.', 'It was bad.', 'Hmm.'], B('تذكر ما حدث وأثره، بلا حكم على الشخص نفسه.', 'What happened and what it did, and nothing about the person.')),
    Q(B('من الشهر العاشر. دليلك ليس قوياً. تكتب:', 'From month 10. Your evidence is not strong. You write:'), ['This may be one reason for the drop.', 'This is clearly the only reason for the drop, as you see.', 'The reason!', 'I am sure.'], B('may be مع one تناسب دليلاً لم يكتمل بعد.', 'may be and one are right when you are not sure yet.')),
    Q(B('من الأسبوع 43. الأقصر بالمعنى نفسه:', 'From week 43. The shorter one with the same meaning:'), ['We tested it.', 'We carried out a test of it in order to see.', 'A test was carried out by us.', 'The testing of it was done.'], B('فعل واحد بدل carried out a test، والفاعل واضح.', 'It uses one verb, and the subject is clear.')),
    Q(B('من الأسبوع 45. أول سطر لمن يقرر:', 'From week 45. The first line for the person who decides:'), ['Please approve $2,000 for testing by Monday.', 'I would like to tell you the full story of our testing.', 'Testing.', 'Hello again!'], B('طلب ومبلغ وموعد، ويستطيع أن يجيب بنعم أو لا.', 'A request, an amount and a date: yes or no is enough.')),
    Q(B('من الأسبوع 46. قصة فشل ناضجة تنتهي بـ:', 'From week 46. A mature failure story ends with:'), ['Now a second person checks a sample first.', 'It was really the fault of the client, as everybody knows.', 'I was so stupid.', 'The end.'], B('ما الذي تغيّر بعدها، وهو أكثر ما يهم المقابِل.', 'What changed after it matters most to them.')),
    Q(B('من الأسبوع 47. لا مهذبة:', 'From week 47. A polite no:'), ["I can't take this on before June, so I have to say no.", 'Maybe, I will see, please write to me again and again.', 'No way!', 'I am sorry, sorry, sorry.'], B('سبب قصير ثم لا واضحة، فيبحثون عن غيرك مبكراً.', 'A short reason and a clear no: they can ask another person.')),
    Q(B('من الأسبوع 47. مشروع بلا license:', 'From week 47. A project with no license:'), [B('لا إذن واضح لاستعماله', 'there is no clear permission to use it'), B('مجاني لكل الناس في كل البلدان بلا أي شرط', 'it is free for everybody in all countries'), B('لا يعمل', 'it does not work'), B('سري', 'it is secret')], B('أن تراه لا يعني أن لك حق استعماله في عملك.', 'You can see it, but nobody said that you may use it.')),
    T(B('أكمل بكلمة واحدة: I’ve ___ a long way since last year.', 'Complete with one word: I’ve ___ a long way since last year.'), ['come'], B('come a long way: تقدمت كثيراً. والثالث من come هو come.', 'come a long way = a lot of progress. The third form is come.')),
    T(B('أكمل بكلمة واحدة: We need to ___ the price. (نناقش)', 'Complete with one word: We need to ___ the price. (talk about)'), ['discuss'], B('discuss + الشيء مباشرة، بلا about بعدها أبداً.', 'discuss + the thing, and never with about.')),
    T(B('أكمل بكلمة واحدة: What do you ___ this in English?', 'Complete with one word: What do you ___ this in English?'), ['call'], B('What do you call this? هكذا تسأل عن اسم شيء.', 'What do you call this? This is how you ask for a name.')),
    T(B('أكمل بكلمة واحدة: The server has been down ___ two hours.', 'Complete with one word: The server has been down ___ two hours.'), ['for'], B('for + مدة مثل ساعتين، و since + بداية مثل الساعة 9.', 'for + two hours, and since + nine o’clock.')),
    T(B('أكمل بكلمة واحدة: Sorry, I lost my place. Let me ___ that again. (أبدأ)', 'Complete with one word: Sorry, I lost my place. Let me ___ that again. (go from the first word)'), ['start', 'say', 'try'], B('let me + فعل بسيط بلا to، ثم تكمل بهدوء.', 'let me + a simple verb, with no to.')),
    T(B('أكمل بكلمة واحدة: I agree ___ Lina on this.', 'Complete with one word: I agree ___ Lina on this.'), ['with'], B('نقول agree with + شخص، ولا نقول أبداً I am agree.', 'agree with + a person, and never I am agree.')),
    T(B('أكمل بكلمة واحدة: If it ___ again, call me. (happen)', 'Complete with one word: If it ___ again, call me. (happen)'), ['happens'], B('بعد if يأتي المضارع البسيط، مع s لأن الفاعل it.', 'After if, use the simple present, with s for it.')),
    O(B('رتّب من أول الرحلة إلى آخرها:', 'Put these in order, from the start of the journey to the end:'), ['My name is Ali, and I work in Riyadh.', 'Could you send me the file by three?', 'We recommend starting with one shop.', "By June, I'll have given a talk in English."], B('تعريف، ثم طلب، ثم توصية، ثم هدف تصنعه بنفسك.', 'Who you are, a request, advice, and your own goal.')),
    O(B('رتّب جواباً بلا تحضير:', 'Put the four steps in order:'), ['I think small shops should start with email.', 'The reason is that everybody has it.', 'For example, our baker sends one each Friday.', "So I'd leave the app for next year."], B('رأي، ثم سبب، ثم مثال، ثم الرأي مرة أخرى.', 'An opinion, a reason, an example, and the opinion.')),
    O(B('رتّب ما يحفظ لغتك بعد اليوم:', 'Put the plan after today in order:'), ['I choose one goal with a date.', 'I do fifteen minutes each day.', 'I record the same topic after three months.', 'I choose the next goal.'], B('هدف واحد، ثم عادة يومية، ثم قياس، ثم هدف جديد.', 'A goal, a habit, a check, and then a new goal.'))
  ]
};
