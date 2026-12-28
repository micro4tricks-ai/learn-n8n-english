const { B, Q, T, O } = require('../lib');
const SOL = `**1. Project card**
**Orders reach the store in a minute**
A small shop copied each order by hand. I built a workflow that sends it to the store at once. In tests with 100 orders, none was lost. Tools: n8n, Telegram. This is a practice project with test data.

**2. Case study (short form)**
- **The problem**: The shop lost some orders at night, because nobody was there to copy them.
- **My role**: I built and tested the whole workflow alone.
- **The approach**: I chose a queue over a direct call because orders come in waves. An order with no email is flagged, and not lost.
- **The result**: In tests with 100 orders, all of them arrived. The slowest one took 40 seconds.
- **What I learned**: Next time, I would add the alerts on the first day.

**3. Profile**
Junior Automation Developer | n8n, Python, APIs | I help small shops save time

I build automations for small shops. My order workflow handled 100 test orders with no loss. I also wrote a tool that renames files.

I'm looking for a junior role in a team that reviews code. The best way to reach me is a message here.

**4. Post**
I used to copy orders by hand. Not anymore. I built a workflow that sends each order to the store at once. The hardest part was the empty case: an order with no email. I learned to test it first. Here it is: example.com/orders. How do you handle orders in your shop?

**5. After a meeting**
Hi Mona, it was great talking to you today about bookings for clinics. Here is the tool I mentioned: example.com/tool. Let's keep in touch. Sara

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تنهي حضورك المهني بالإنجليزية: ثلاث بطاقات ودراسة حالة وملف ومنشور، ثم تؤدي الاختبار. يُفتح الأسبوع 24 عندما تحصل على 70% أو أكثر.', 'Finish your professional presence in English: three cards, a case study, a profile and a post. Then take the test. Week 24 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: اقرأ عناوين بطاقاتك وحدها. هل تقول كل واحدة فائدة؟', 'Day 1: read only the titles of your cards. Does each one give a benefit?'),
    B('اليوم 2: قل عنوانك المهني ونبذتك بصوت عالٍ في أقل من دقيقة.', 'Day 2: say your headline and your About aloud in under a minute.'),
    B('اليوم 3: خمسة أسئلة مفتوحة، ثم وافق على: I like it. / I don’t like it. / I’m new here.', 'Day 3: five open questions. Then agree with: I like it. / I don’t like it. / I’m new here.'),
    B('اليوم 4: ادعُ، ثم اقبل، ثم ارفض بلطف. ثلاث جمل بلا نظر.', 'Day 4: invite, say yes, and say no kindly. Three sentences without looking.'),
    B('اليوم 5: صف بيتك بـ there is و there are في خمس جمل، ثم اكتب رسالة عن عطل.', 'Day 5: describe your home with there is and there are in five sentences, and then write about a problem in it.'),
    B('من الأسبوع 22: رسالة تفاوض من أربع خطوات، وطلب إجازة.', 'From week 22: the message about an offer in four steps, and a request for leave.')
  ],
  project: B('**حضورك المهني بالإنجليزية** في مجلد واحد اسمه `presence`:\n1. `portfolio.md`: ثلاث بطاقات مشاريع كاملة، الأفضل أولاً.\n2. `case-study.md`: دراسة حالة لأفضل مشروع، من 300 إلى 500 كلمة، بخمسة أجزاء.\n3. `profile.md`: عنوان، ونبذة من ثلاث فقرات، وخبرتان أو مشروعان.\n4. `post.md`: منشور قصير عن المشروع.\n5. `message.md`: رسالة متابعة بعد لقاء.\n\nثم:\n- افتح كل رابط بنفسك.\n- اطلب من شخص أن يقرأ البطاقات دقيقة واحدة، ثم يقول لك ماذا تعمل.\n\n**النشر اختياري**. إن أردت أن تنشر، فراجع أولاً قائمة الأمان في اليوم الثاني: لا عنوان، ولا هاتف، ولا مفتاح، ولا اسم عميل لم يوافق.', '**Your professional presence in English**, in one folder called `presence`:\n1. `portfolio.md`: three full project cards, with the best one first.\n2. `case-study.md`: a case study of the best project, 300 to 500 words, in five parts.\n3. `profile.md`: a headline, an About in three paragraphs, and two jobs or projects.\n4. `post.md`: a short post about the project.\n5. `message.md`: a message for after a meeting.\n\nThen:\n- Open every link yourself.\n- Ask somebody to read the cards for one minute, and then to tell you what you do.\n\n**You choose if you publish it**. If you do, first read the safety list of day 2 again: no address, no phone, no key, and no client name without a yes.'),
  doneIf: [
    B('كل عنوان بطاقة يقول فائدة، لا اسم أداة فقط.', 'Every card title gives a benefit, and not only the name of a tool.'),
    B('كل رقم معه مصدره: in tests، أو so far، أو on my machine.', 'Every number says where it comes from: in tests, so far, or on my machine.'),
    B('دراسة الحالة فيها قرار واحد على الأقل بـ I chose … over … because …', 'The case study has at least one choice with I chose … over … because …'),
    B('التواريخ والأدوار في الملف هي نفسها في سيرتك.', 'The dates and roles in the profile are the same as in your CV.'),
    B('شخص قرأ البطاقات دقيقة، وقال ماذا تعمل بشكل صحيح.', 'Somebody read the cards for one minute, and could say what you do.'),
    B('لا expert ولا شهادة عميل مخترعة ولا بيانات خاصة.', 'There is no expert, no invented quote from a client, and no private data.')
  ],
  solution: B(SOL + '**لاحظ**\nالمشروع وأرقامه مثال للتدريب، والبطاقة نفسها تقول ذلك. هذا لا يضعفها: الصدق مع نتيجة واضحة يقنع أكثر من كلام كبير.', SOL + '**Notice**\nThe project and its numbers are a practice example, and the card says so. That does not make it weak: honest words with a clear result are stronger than big words.'),
  pitfalls: [
    B('البدء بالأدوات. ابدأ بالشخص ومشكلته، ثم ما بنيته، ثم الأدوات في آخر سطر.', 'You start with the tools. Start with the person and the problem, then what you built, and put the tools in the last line.'),
    B('نسخ نبذة شخص آخر. من يقرأ مئة ملف في اليوم سيعرف الجملة المنسوخة.', 'You copy the About of another person. People who read a hundred profiles a day will know the copied sentence.'),
    B('انتظار الكمال قبل أن تعرض شيئاً. ثلاث بطاقات جيدة اليوم أفضل من موقع كامل لا يكتمل.', 'You wait for a perfect site. Three good cards today are better than a big site that never gets finished.'),
    B('صورة شاشة فيها أسماء حقيقية أو مفتاح. كبّرها واقرأ كل كلمة قبل أن تضعها.', 'A screenshot with real names or a key. Make it big, and read every word before you use it.')
  ],
  test: [
    Q(B('أول مشروع في معرض أعمالك هو:', 'The first project in your portfolio should be:'), ['the best one', 'the oldest one', 'the longest one', 'the one that is not finished'], B('كثيرون يفتحون مشروعاً واحداً فقط، فليكن الأفضل.', 'Many people open only one project, so make it the best.')),
    Q(B('أفضل عنوان:', 'The best title is:'), ['Clients book a visit by themselves', 'Booking app v2', 'My second project', 'React + Node + Postgres'], B('يقول ما الذي يستطيعه الناس الآن بفضل المشروع.', 'It says what people can do now because of the project.')),
    Q(B('الشكل الواحد:', 'One shape:'), ['Sends, saves and reports', 'Sending, saves and report', 'Sends, saving and reported', 'Send, saved and reports'], B('الأفعال الثلاثة بالشكل نفسه، فتُقرأ بسهولة.', 'All three verbs have the same form, so it is easy to read.')),
    Q(B('I chose n8n ___ a script because the client can edit it.', 'I chose n8n ___ a script because the client can edit it.'), ['over', 'than', 'instead', 'from'], B('نقول choose A over B، ثم نذكر السبب بعد because.', 'It is choose A over B, and then the reason after because.')),
    Q(B('So far, nobody ___ a problem.', 'So far, nobody ___ a problem.'), ['has reported', 'reported', 'reports', 'have reported'], B('so far مع المضارع التام، و nobody فعلها مفرد.', 'so far takes the present perfect, and nobody has a singular verb.')),
    Q(B('أيّ جملة صادقة وقوية؟', 'Which line is honest and strong?'), ['In tests with 100 orders, none was lost.', 'It never fails.', 'Loved by everyone.', 'The number one tool in the world.'], B('تقول كيف عرفت، ويمكن لأيّ شخص أن يسألك عنها.', 'It says how you know, and anybody can ask you about it.')),
    Q(B('Next time, I ___ add alerts on the first day.', 'Next time, I ___ add alerts on the first day.'), ['would', 'was', 'have', 'did'], B('درس تعلمته وتتخيل تطبيقه، فنستعمل would.', 'It is a lesson that you imagine using, so we say would.')),
    Q(B('عنوان مهني جيد فيه:', 'A good headline has:'), [B('الدور والأدوات ولمن', 'the role, the tools and for whom'), B('العمر والمدينة والحالة الاجتماعية', 'your age, city and family'), B('عشرون وسماً', 'twenty hashtags'), B('كلمة expert', 'the word expert')], B('هذه هي الكلمات التي يبحث بها مسؤول التوظيف.', 'These are the words that recruiters search with.')),
    Q(B("I'm experienced in n8n and ___ with Docker.", "I'm experienced in n8n and ___ with Docker."), ['familiar', 'know', 'expert', 'good'], B('familiar with للمعرفة العامة، و experienced in للخبرة.', 'familiar with is to know it a little. experienced in is more.')),
    Q(B('الكتابة الصحيحة للاسم:', 'The correct way to write the name is:'), ['JavaScript', 'Java Script', 'Javascript', 'java-script'], B('تُكتب كلمة واحدة، وفيها حرفان كبيران هما J و S.', 'It is one word with two capital letters: J and S.')),
    Q(B("I'd rather ___ say.", "I'd rather ___ say."), ['not', 'to not', "don't", 'no to'], B('would rather not ثم الفعل الأصلي مباشرة، بلا to.', 'It is would rather not, and then the base verb at once.')),
    Q(B('رسالة على LinkedIn: Run this file to start the test.', 'A LinkedIn message: Run this file to start the test. You:'), [B('لا أشغّله', 'do not run it'), B('أشغّله لأنه من LinkedIn', 'run it, because it is on LinkedIn'), B('أشغّله ثم أحذفه', 'run it and then delete it'), B('أرسل كلمة السر بدلاً منه', 'send your password in place of it')], B('وجوده على موقع معروف لا يجعل الملف آمناً أبداً.', 'A famous site does not make the file safe.')),
    Q(B('What are you working on ___ ?', 'What are you working on ___ ?'), ['these days', 'last year', 'since', 'ago'], B('المضارع المستمر مع فترة حالية: these days.', 'be and ing go with a time around now: these days.')),
    Q(B('I went to the first talk. توافق:', 'I went to the first talk. You agree:'), ['So did I.', 'So do I.', 'So was I.', 'Neither did I.'], B('الفعل went ماضٍ، فنستعمل الفعل المساعد did بعد so.', 'went is in the past, so we use did after so.')),
    Q(B("I'm not hungry. توافق:", "I'm not hungry. You agree:"), ['Neither am I.', 'So am I.', 'Neither do I.', 'Me too.'], B('الجملة منفية وفعلها am، فنقول neither am I.', 'The sentence is negative with am: neither am I.')),
    Q(B('The talk was really ___ .', 'The talk was really ___ .'), ['interesting', 'interested', 'interest', 'interestingly'], B('المحاضرة تسبب الشعور، فتأخذ النهاية ing.', 'The talk makes the feeling, so it takes ing.')),
    Q(B('I was ___ by the numbers.', 'I was ___ by the numbers.'), ['surprised', 'surprising', 'surprise', 'surprises'], B('أنا من يشعر بالمفاجأة، فالنهاية ed، ويأتي بعدها by.', 'I am the one who feels it: ed, with by.')),
    Q(B("I can't stand ___ in line.", "I can't stand ___ in line."), ['waiting', 'wait', 'to waiting', 'waited'], B("بعد can't stand يأتي الفعل بـ ing في العادة.", "After can't stand the verb usually takes ing.")),
    Q(B('دعوة إلى الغداء اليوم:', 'An invitation to lunch today:'), ['Would you like to join us for lunch?', 'Do you like join us for lunch?', 'Would you like joining us at lunch time every day?', 'You like lunch?'], B('Would you like to ثم الفعل الأصلي: عرض مهذب.', 'Would you like to, and then the base verb: a polite offer.')),
    Q(B('This bread ___ good.', 'This bread ___ good.'), ['smells', 'is smelling well', 'smell', 'smells to'], B('الفعل smell مع المفرد يأخذ s، وتأتي بعده صفة مباشرة.', 'With one thing smell takes s, and an adjective comes next.')),
    Q(B('لا تريد المزيد من الطعام:', 'You do not want more food:'), ["I'm full, thank you.", 'I am complete.', 'I finished you.', 'Enough!'], B('كلمة full هنا معناها شبعت، ونقول معها شكراً دائماً.', 'full means that you have had enough food, and we add thanks.')),
    Q(B('شقة فيها سرير وطاولة وخزانة:', 'A flat with a bed, a table and so on is:'), ['furnished', 'included', 'available', 'blocked'], B('furnished مفروشة، وعكسها unfurnished بلا أثاث.', 'furnished has furniture. The opposite is unfurnished.')),
    Q(B('الذي يستأجر الشقة ويعيش فيها:', 'The person who rents the flat and lives there:'), ['the tenant', 'the landlord', 'the recruiter', 'the client'], B('كلمة tenant تعني المستأجر، و landlord صاحب الشقة.', 'The tenant rents, and the landlord owns the flat.')),
    Q(B('Would you mind ___ the door?', 'Would you mind ___ the door?'), ['closing', 'to close', 'close', 'closed'], B('بعد Would you mind يأتي الفعل بـ ing دائماً.', 'After Would you mind the verb always takes ing.')),
    Q(B('The tap ___ since Monday.', 'The tap ___ since Monday.'), ['has been leaking', 'is leaking', 'leaks', 'leaked'], B('بدأ يوم الاثنين وما زال مستمراً حتى الآن.', 'It started on Monday, and it still goes on.')),
    Q(B('___ any shops near the flat?', '___ any shops near the flat?'), ['Are there', 'Is there', 'Have there', 'There are'], B('السؤال عن أكثر من متجر، فيأتي are قبل there.', 'It is a question about more than one, so are comes first.')),
    Q(B('قبل أن تدفع أيّ مال لشقة:', 'Before you pay any money for a flat, you need:'), ['a viewing and a signed contract', 'a nice photo', 'a kind message', 'a low price'], B('الصور والكلام اللطيف والسعر القليل يستعملها المحتال.', 'A scammer has nice photos, kind words and a low price too.')),
    Q(B("من الأسبوع 22: I can't start unless I ___ the contract.", "From week 22: I can't start unless I ___ the contract."), ['get', "don't get", 'will get', 'got not'], B('unless فيها معنى النفي، فالفعل بعدها مثبت.', 'unless is already negative, so the verb is positive.')),
    Q(B('من الأسبوع 22: She ___ me she was ill.', 'From week 22: She ___ me she was ill.'), ['told', 'said', 'spoke', 'talked'], B('told يأتي بعدها الشخص مباشرة، و said لا.', 'A person comes right after told, and not after said.')),
    Q(B('من الأسبوع 22: I need some ___ .', 'From week 22: I need some ___ .'), ['advice', 'advices', 'an advice', 'advise'], B('كلمة advice اسم لا يُعد، أما advise بحرف s فهي الفعل.', 'advice is a noun that we do not count. advise is the verb.')),
    Q(B('من الأسبوع 21: أيّ جزء من STAR هو الأطول؟', 'From week 21: which part of STAR is the longest?'), ['Action', 'Situation', 'Task', 'Result'], B('هو الجزء عما فعلته أنت، وهذا ما يريدون أن يسمعوه.', 'It is what you did, and that is what they want to hear.')),
    Q(B('من الأسبوع 20: للتشبيه: Think of it ___ a doorbell.', 'From week 20: to compare: Think of it ___ a doorbell.'), ['as', 'than', 'same', 'to'], B('العبارة الثابتة think of … as … للتشبيه.', 'The fixed phrase is think of … as …')),
    T(B('أكمل بكلمة واحدة: It replaces six steps ___ one.', 'Complete with one word: It replaces six steps ___ one.'), ['with', 'by'], B('replace القديم with الجديد، بهذا الترتيب.', 'It is replace the old thing with the new one.')),
    T(B("أكمل بكلمة واحدة: I don't copy orders by hand ___ .", "Complete with one word: I don't copy orders by hand ___ ."), ['anymore', 'any more', 'now'], B('كان يحدث ولم يعد: anymore في آخر الجملة.', 'It was true before, but not now: anymore at the end.')),
    T(B('أكمل بكلمة واحدة: She is interested ___ photography.', 'Complete with one word: She is interested ___ photography.'), ['in'], B('interested in دائماً، ثم الاسم أو الفعل بـ ing.', 'It is always interested in, and then a noun or ing.')),
    T(B('أكمل بكلمة واحدة: It was great ___ to you.', 'Complete with one word: It was great ___ to you.'), ['talking', 'speaking'], B('نقولها عند نهاية الحديث، والفعل فيها بـ ing.', 'We say it at the end of a talk, with ing.')),
    T(B('أكمل بكلمة واحدة: Sorry to ___ you, but the music is loud.', 'Complete with one word: Sorry to ___ you, but the music is loud.'), ['bother', 'disturb', 'trouble'], B('Sorry to bother you: بداية مهذبة لأيّ طلب.', 'Sorry to bother you is a polite start for a request.')),
    T(B('أكمل بكلمة واحدة: We live ___ the second floor.', 'Complete with one word: We live ___ the second floor.'), ['on'], B('مع الطابق نستعمل on، ومع الشقة نفسها نستعمل in.', 'A floor takes on, and the flat takes in.')),
    T(B('من الأسبوع 22. أكمل بكلمة واحدة: The flight is delayed ___ two hours.', 'From week 22. Complete with one word: The flight is delayed ___ two hours.'), ['by'], B('مقدار التأخير أو التغيّر يأتي دائماً بعد حرف الجر by.', 'The size of a delay or a change comes after by.')),
    O(B('رتّب بطاقة المشروع:', 'Put the project card in order:'), ['Orders reach the store in a minute', 'A shop copied each order by hand.', 'I built a workflow that sends it at once.', 'In 100 tests, none was lost.', 'Tools: n8n, Telegram'], B('الفائدة، ثم المشكلة، ثم الحل، ثم النتيجة، ثم الأدوات.', 'The benefit, the problem, what you built, the result, the tools.')),
    O(B('رتّب الدعوة والرد:', 'Put the invitation and the answers in order:'), ['Are you free for lunch on Thursday?', "I'd love to, but I have a call. Maybe Sunday?", 'Sunday works for me.', 'Great, see you then!'], B('دعوة، ثم اعتذار مع بديل، ثم قبول، ثم ختام.', 'An invitation, a no with another idea, a yes, and an end.')),
    O(B('رتّب استئجار الشقة:', 'Put renting a flat in order:'), ['Read the ad.', 'Go to a viewing.', 'Sign the contract.', 'Pay the deposit.', 'Move in.'], B('لا مال قبل المعاينة والعقد، ثم تنتقل إليها.', 'No money before the viewing and the contract. Then you move in.'))
  ]
};
