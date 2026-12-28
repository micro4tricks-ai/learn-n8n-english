const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('خطوات التوظيف', 'The steps of hiring'),
  goal: B('تعرف مراحل التوظيف وأسماءها، وتكتب لمسؤول التوظيف رسالة قصيرة، وتحدد موعداً، وتكشف العرض المزيف.', 'Know the steps of hiring and their names, write a short message to a recruiter, agree on a time, and spot a fake job.'),
  learn: [
    L(B('الطريق من الطلب إلى العرض', 'From the application to the offer'),
      B("1. **Application**: ترسل سيرتك.\n2. **HR screen**: مكالمة قصيرة مع الموارد البشرية.\n3. **Technical round**: كود أو أسئلة تقنية.\n4. **Take-home task**: مهمة تعملها في بيتك.\n5. **Final round**: مع المدير أو الفريق.\n6. **Offer**: العرض المكتوب.\n\nليست كل شركة تمر بكل المراحل، والترتيب يتغير. اسأل في أول مكالمة:\n**Could you tell me what the next steps are?**\n\nو **HR** (human resources) هم المسؤولون عن الموظفين، و **a recruiter** من يبحث عن المرشحين.", "1. **Application**: you send your CV.\n2. **HR screen**: a short call with human resources.\n3. **Technical round**: code, or technical questions.\n4. **Take-home task**: work that you do at home.\n5. **Final round**: with the manager or the team.\n6. **Offer**: in writing.\n\nNot every company has all of these, and the order changes. Ask in the first call:\n**Could you tell me what the next steps are?**\n\n**HR** (human resources) looks after the people in a company, and **a recruiter** looks for candidates."),
      'Could you tell me what the next steps are?',
      B('✗ what are the next steps بعد Could you tell me. ✓ what the next steps are.', '✗ Could you tell me what are the next steps? ✓ what the next steps are.')),
    L(B('أنواع العمل', 'Types of work'),
      B("- **full-time**: دوام كامل. **part-time**: دوام جزئي.\n- **permanent**: وظيفة بلا تاريخ نهاية. **contract**: لمدة محددة.\n- **freelance**: تعمل لعملاء، لا لصاحب عمل واحد.\n- **internship**: تدريب لفترة. **an intern** هو المتدرب.\n- **entry-level** أو **junior**: لمن يبدأ.\n- **mid-level** ثم **senior**: خبرة أكبر.\n\nنكتب الشرطة قبل الاسم: a **full-time** job. ونقول: I work **full time**.\n\nإعلان يقول entry-level ويطلب خبرة خمس سنوات؟ يحدث كثيراً. إن كان عندك أغلب المطلوب، فتقدّم.", "- **full-time**: all the working week. **part-time**: a part of it.\n- **permanent**: a job with no end date. **contract**: for a fixed time.\n- **freelance**: you work for clients, and not for one employer.\n- **internship**: training for some months. The person is **an intern**.\n- **entry-level** or **junior**: for people who are starting.\n- **mid-level** and then **senior**: more experience.\n\nBefore a noun, we write the dash: a **full-time** job. After the verb: I work **full time**.\n\nAn ad says entry-level and asks for five years? It happens often. If you have most of what they want, apply."),
      "I'm looking for a full-time, entry-level job.",
      B('✗ I am a fresh graduate with 5 years experience. اكتب سنواتك الحقيقية، واذكر المشاريع.', '✗ I am a fresh graduate with 5 years experience. Write your real years, and name your projects.')),
    L(B('رسالة إلى مسؤول التوظيف', 'A message to a recruiter'),
      B("أربع جمل:\n\n```\nHi Omar,\nI saw the Junior Automation Developer role on your site.\nI've built ten n8n workflows, and one runs in a real shop.\nHere is a two-minute demo: example.com/demo\nCould we have a short call this week?\n```\n\n- الوظيفة بالاسم.\n- سبب واحد، ودليل واحد.\n- سؤال واحد في الآخر.\n\n✗ Hi. هل ترسل كلمة وحدها ثم تنتظر؟ لا يعرف ماذا تريد، ولن يسأل.\n\nلم يرد بعد أسبوع؟ رسالة واحدة: Hi Omar, I'm **following up on** my message from last week.", "Four sentences:\n\n```\nHi Omar,\nI saw the Junior Automation Developer role on your site.\nI've built ten n8n workflows, and one runs in a real shop.\nHere is a two-minute demo: example.com/demo\nCould we have a short call this week?\n```\n\n- The role by its name.\n- One reason, and one proof.\n- One question at the end.\n\n✗ Do not send Hi alone, and then wait. They do not know what you want, and they will not ask.\n\nNo answer after a week? Send one more: Hi Omar, I'm **following up on** my message from last week."),
      "I'm following up on my message from last week.",
      B('✗ Dear Sir, please give me any job. حدّد الوظيفة وما تستطيع أن تقدّمه.', '✗ Dear Sir, please give me any job. Name the role and what you can do.')),
    L(B('اتفق على موعد', 'Agree on a time'),
      B("- **Are you available** on Tuesday at 3 p.m.?\n- Yes, **that works for me**.\n- I'm afraid I **can't make it** on Tuesday. **Would** Wednesday morning **work** for you?\n- **Which time zone** is that? / 3 p.m. **Riyadh time**\n- **Will it be** a video call?\n- **Who will I be** speaking with?\n\nثم أكد في سطر: **Just to confirm**: Wednesday, 10 a.m. Riyadh time, on Google Meet.\n\nفرق التوقيت سبب شائع لضياع المقابلات. اكتب المدينة، لا 3 p.m. وحدها.", "- **Are you available** on Tuesday at 3 p.m.?\n- Yes, **that works for me**.\n- I'm afraid I **can't make it** on Tuesday. **Would** Wednesday morning **work** for you?\n- **Which time zone** is that? / 3 p.m. **Riyadh time**\n- **Will it be** a video call?\n- **Who will I be** speaking with?\n\nThen confirm in one line: **Just to confirm**: Wednesday, 10 a.m. Riyadh time, on Google Meet.\n\nPeople often miss interviews because of time zones. Write the city, and not only 3 p.m."),
      'Just to confirm: Wednesday at ten, Riyadh time.',
      B("✗ I can't come at Tuesday. ✓ I can't make it on Tuesday.", "✗ I can't come at Tuesday. ✓ I can't make it on Tuesday.")),
    L(B('هل العرض حقيقي؟', 'Is the job real?'),
      B("علامات خطر:\n- يطلبون **مالاً**: a fee for training, or for equipment.\n- يطلبون صورة هويتك أو حسابك البنكي **قبل** أيّ مقابلة.\n- وظيفة براتب كبير جداً، بلا مقابلة: You're hired!\n- الإيميل من عنوان عام، لا من موقع الشركة.\n- مهمة منزلية كبيرة تبدو كعمل حقيقي مجاني.\n- يطلبون أن تشغّل ملفاً أو برنامجاً لا تعرفه.\n\nماذا تقول:\n- **I'd like to check this on your official site first.**\n- **I can share my documents after I get a written offer.**\n\nابحث عن الشركة بنفسك، ولا تستعمل الرابط الذي أرسلوه.", "Danger signs:\n- They ask for **money**: a fee for training, or for equipment.\n- They want your ID or bank details **before** any interview.\n- A very high salary with no interview: You're hired!\n- The email is from a free address, and not from the company's site.\n- A big home task that looks like real work for free.\n- They ask you to run a file or a program that you do not know.\n\nWhat to say:\n- **I'd like to check this on your official site first.**\n- **I can share my documents after I get a written offer.**\n\nLook for the company yourself, and do not use the link that they sent."),
      'I can share my documents after I get a written offer.',
      B('صاحب العمل يدفع لك، ولا تدفع له. من يطلب رسوماً لتوظيفك فتوقف عنده.', 'An employer pays you, and you do not pay them. If somebody asks for a fee to give you a job, stop.'))
  ],
  practice: [
    P('رتّب: offer / HR screen / application / technical round', 'Put in order: offer / HR screen / application / technical round',
      'application → HR screen → technical round → offer', 'application → HR screen → technical round → offer'),
    P('اكتب رسالة من أربع جمل لمسؤول توظيف عن وظيفة رأيتها.', 'Write a message of four sentences to a recruiter about a job that you saw.',
      'فيها اسم الوظيفة، وسبب واحد، ورابط أو مثال، وسؤال في الآخر.', 'It has the name of the role, one reason, a link or an example, and a question at the end.'),
    P('ارفض الموعد واقترح آخر: Are you available on Sunday at 9?', 'Say no to this time, and offer another one: Are you available on Sunday at 9?',
      "مثل: I'm afraid I can't make it on Sunday at 9. Would 2 p.m. work for you?", "Like: I'm afraid I can't make it on Sunday at 9. Would 2 p.m. work for you?"),
    P('ما النوع: 20 ساعة في الأسبوع / ثلاثة أشهر تدريب / ستة أشهر ثم ينتهي / لعملاء كثيرين', 'What type is it: 20 hours a week / three months of training / six months, and then it ends / for many clients',
      'part-time / an internship / a contract / freelance', 'part-time / an internship / a contract / freelance'),
    P('حقيقي أم خطر؟ Pay $50 for your training pack, and start tomorrow. ماذا تكتب لهم؟', 'Real or dangerous? Pay $50 for your training pack, and start tomorrow. What do you write to them?',
      'خطر. No, thank you. ثم لا ترد بعدها، ولا تفتح أيّ رابط.', 'Dangerous. No, thank you. Then do not answer again, and do not open any link.'),
    P('اكتب سطر تأكيد لموعد فيه اليوم والساعة والمدينة وطريقة الاتصال.', 'Write one line that confirms a time, with the day, the hour, the city and the type of call.',
      'مثل: Just to confirm: Monday, 11 a.m. Cairo time, by video call.', 'Like: Just to confirm: Monday, 11 a.m. Cairo time, by video call.')
  ],
  code: [
    { u: B('رسالة إلى مسؤول توظيف', 'A message to a recruiter'), p: "Hi ___ ,\nI saw the ___ role on ___ .\nI've ___ . Here is ___ : (link)\nCould we have a short call this week?" },
    { u: B('تأكيد الموعد', 'Confirm the time'), p: 'Just to confirm: ___ (day), ___ (hour) ___ (city) time, by ___ . Thank you, and see you then.' }
  ],
  words: [
    W('recruiter', 'مسؤول توظيف', 'a person who looks for candidates', 'The recruiter called me this morning.'),
    W('entry-level', 'للمبتدئين', 'for people who are starting', 'This is an entry-level role.'),
    W('internship', 'تدريب عملي', 'a time of training in a company', 'The internship is three months long.'),
    W('full-time', 'دوام كامل', 'for all the working week', 'She has a full-time job.'),
    W('part-time', 'دوام جزئي', 'for a part of the week', 'He works in a part-time role.'),
    W('freelance', 'عمل حر', 'working for many clients, not for one company', 'I do freelance work at the weekend.'),
    W('degree', 'شهادة جامعية', 'what you get at the end of university', 'You do not need a degree for this job.'),
    W('permanent', 'دائم', 'with no end date', 'It is a permanent position.')
  ],
  drills: [
    SAY("I'm following up on my message from last week."),
    HEAR('اضغط **استمع**. مسؤولة التوظيف تترك رسالة. اكتب اليوم، والساعة، ومدينة التوقيت.', 'Press **Listen**. A recruiter leaves a message. Write the day, the hour, and the city for the time.',
      'Hi, this is Lina. Your technical interview is on Thursday at eleven in the morning, Dubai time. It will be a video call.',
      'Thursday, 11 a.m., Dubai time',
      [RU('\\bthursday\\b', 'اليوم', 'the day'), RU('\\b(11|eleven)\\b', 'الساعة', 'the hour'), RU('\\bdubai\\b', 'المدينة التي يُحسب بها الوقت', 'the city for the time')],
      ['Tuesday, 11 a.m., Dubai', 'Thursday, 7, Dubai'],
      [B('Tuesday و Thursday متشابهتان: اسمع أول الكلمة.', 'Tuesday and Thursday are close: listen to the start.')]),
    FIX('Could you tell me what are the next steps?', ['Could you tell me what the next steps are?'], [B('سؤال داخل سؤال: أين يذهب are؟', 'It is a question inside a question. Where does are go?')]),
    WRITE('لا تستطيع يوم الثلاثاء. اسأل بأدب إن كان الأربعاء يناسبه. ابدأ بـ Would Wednesday.', 'You cannot come on Tuesday. Ask politely if the next day is OK for them. Start with Would Wednesday.', ['Would Wednesday work for you?', 'Would Wednesday be OK for you?', 'Would Wednesday be okay for you?', 'Would Wednesday work?', 'Would Wednesday suit you?'],
      [B('الفعل work هنا معناه يناسب.', 'Here the verb work means to be OK.')]),
    FREE('اكتب رسالة إلى مسؤول توظيف اسمه Omar عن وظيفة Junior Developer: الوظيفة، وسبب أو دليل، وسؤال في الآخر.', 'Write a message to a recruiter called Omar about a Junior Developer role: the role, a reason or a proof, and a question at the end.',
      "Hi Omar, I saw the Junior Developer role on your site. I've built three web apps, and one is in use in a real shop. Could we have a short call this week?",
      [RU('\\bomar\\b', 'اسم الشخص', 'the name of the person'), RU('\\bjunior developer\\b', 'اسم الوظيفة', 'the name of the role'), RU("\\b(built|made|worked|created|automated|have|i've|github|demo)\\b", 'سبب أو دليل من عملك', 'a reason or a proof from your work'), SENT(3), RU('\\?', 'سؤال في الرسالة', 'a question in the message'), RU('\\b(any job|dear sir)\\b', 'بلا any job وبلا Dear Sir', 'no any job, and no Dear Sir', { not: 1 })],
      ['Hi Omar.', 'Dear Sir, please give me any job. I am a hard worker. Thank you.'],
      [B('الجملة الأولى: I saw the … role on …', 'The first sentence: I saw the … role on …')])
  ],
  read: [
    R('National Careers Service — How to write a cover letter', 'https://nationalcareers.service.gov.uk/careers-advice/covering-letter', 'اقرأ When to include a cover letter و Research.', 'Read When to include a cover letter, and Research.'),
    R('National Careers Service — Interview tips', 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice', 'اقرأ What to expect in an interview و Check the details.', 'Read What to expect in an interview, and Check the details.'),
    R('Tech Interview Handbook', 'https://www.techinterviewhandbook.org/', 'دليل مجاني لمقابلات المبرمجين. اقرأ قائمة الأقسام فقط اليوم.', 'A free guide to interviews for developers. Today, read only the list of its parts.')
  ],
  challenge: B('ابحث عن ثلاثة إعلانات وظائف بالإنجليزية تناسبك. اكتب لكل واحد: النوع، والمستوى، وثلاثة مطالب، وهل هو حقيقي؟ كيف تأكدت؟', 'Find three job ads in English that fit you. For each one write the type, the level, three things that they want, and whether it is real. How did you check?'),
  quiz: [
    Q(B('مكالمة قصيرة أولى مع الموارد البشرية:', 'A first short call with human resources is:'), ['an HR screen', 'a take-home task', 'an offer in writing', 'a reference'], B('يتأكدون من الأساسيات قبل الجولة التقنية.', 'They check the basics before the technical round.')),
    Q(B('عمل لعدة عملاء، بلا صاحب عمل واحد:', 'Work for many clients, with no single employer:'), ['freelance', 'permanent', 'entry-level', 'full-time for one company'], B('الـ freelancer يعمل لحسابه، ويختار عملاءه بنفسه.', 'A freelancer works for themselves, and chooses the clients.')),
    Q(B('Tuesday is not possible. تقول:', 'Tuesday is not possible. You say:'), ["I'm afraid I can't make it on Tuesday.", 'Tuesday is a very bad idea of yours.', 'I no can Tuesday.', 'I will not come at Tuesday.'], B("can't make it تعني لا أستطيع الحضور، بأدب.", "can't make it is a polite way to say that you cannot come.")),
    Q(B('أفضل أول رسالة لمسؤول توظيف:', 'The best first message to a recruiter:'), ["I saw the Junior Tester role. I've tested two apps. Could we talk?", 'Hi', 'Please, I need any job, I can do everything you want!', 'Check my CV.'], B('الوظيفة، ثم دليل واحد، ثم سؤال سهل الجواب.', 'The role, one proof, and a question that is easy to answer.')),
    Q(B('شركة تطلب 100 دولار قبل أن تبدأ العمل:', 'A company asks for $100 before you start:'), [B('علامة احتيال، وأتوقف', 'a sign of a scam, so I stop'), B('أمر عادي، لأن التدريب له ثمن دائماً', 'normal, because training always has a price'), B('أدفع نصفها', 'I pay half of it'), B('أطلب خصماً', 'I ask for a discount')], B('صاحب العمل الحقيقي يدفع لك، ولا يأخذ منك.', 'A real employer pays you, and does not take money from you.')),
    Q(B('Could you tell me ___ ?', 'Could you tell me ___ ?'), ['who I will be speaking with', 'who will I be speaking with', 'with who will I speak', 'who speaking I will be'], B('داخل السؤال المهذب يعود الترتيب: I will be.', 'Inside a polite question, the normal order comes back: I will be.')),
    T(B('أكمل بكلمة واحدة: I work for three hours a day, so it is a ___-time job.', 'Complete with one word: I work for three hours a day, so it is a ___-time job.'), ['part'], B('جزء من اليوم فقط: part-time، وعكسها full-time.', 'It is only a part of the day. The opposite is full-time.')),
    T(B('أكمل بكلمة واحدة: Just to ___ : Monday at 10, Cairo time.', 'Complete with one word: Just to ___ : Monday at 10, Cairo time.'), ['confirm'], B('نكرر الموعد كاملاً في سطر واحد حتى لا يخطئ فيه أحد.', 'We repeat the time in one line, so that nobody misses it.')),
    O(B('رتّب الرسالة:', 'Put the message in order:'), ['Hi Omar,', 'I saw the Junior Tester role on your site.', "I've tested two apps for local shops.", 'Could we have a short call?'], B('الاسم، ثم الوظيفة، ثم الدليل، ثم السؤال.', 'The name, the role, the proof, and then the question.'))
  ]
};
