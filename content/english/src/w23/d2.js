const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('ملفك المهني على الإنترنت', 'Your professional profile online'),
  goal: B('تكتب عنواناً ونبذة وخبرات بالإنجليزية يجدها من يبحث، وتجهّز صفحتك على GitHub، وتحمي خصوصيتك.', 'Write a headline, an About and your experience in English that people can find, prepare your GitHub page, and keep your privacy.'),
  learn: [
    L(B('العنوان: من أنت في سطر', 'The headline: who you are in one line'),
      B("أول ما يُقرأ على LinkedIn هو **the headline**:\n**الدور + الأدوات + لمن**\n\n- Junior Automation Developer | n8n, Python, APIs | I help small shops save time\n\n✗ Looking for a job\n✗ Hard worker and fast learner\n✗ CEO of my life\n\nمسؤول التوظيف يبحث بكلمات (**keywords**): n8n، لا passionate. اكتب اسم الأداة كما يكتبه أصحابها: **JavaScript**، و **GitHub**، و **PostgreSQL**.\n\nلا تكتب senior ولا expert إن كنت تبدأ. junior كلمة محترمة.", "The first thing that people read on LinkedIn is **the headline**:\n**role + tools + for whom**\n\n- Junior Automation Developer | n8n, Python, APIs | I help small shops save time\n\n✗ Looking for a job\n✗ Hard worker and fast learner\n✗ CEO of my life\n\nRecruiters search with **keywords**: n8n, and not passionate. Write the name of a tool as its makers write it: **JavaScript**, **GitHub**, **PostgreSQL**.\n\nDo not write senior or expert when you are starting. junior is a good word."),
      'Junior Automation Developer: I help small shops save time.',
      B('✗ Java script ✗ Github ✓ JavaScript ✓ GitHub. الأخطاء في الأسماء تُرى فوراً.', '✗ Java script ✗ Github ✓ JavaScript ✓ GitHub. People see mistakes in names at once.')),
    L(B('النبذة: ثلاث فقرات', 'The About: three paragraphs'),
      B("بضمير **I**، كأنك تتكلم:\n1. **ماذا تفعل ولمن**: I build automations for small shops.\n2. **دليلان**: My order workflow handled 100 test orders with no loss. I also wrote a tool that renames files.\n3. **ماذا تريد، وكيف يصلون إليك**: I'm looking for a junior role in a team that reviews code. The best way to reach me is a message here.\n\nأول سطرين يظهران وحدهما قبل **see more**، فضع أهم شيء هناك.\n\nجمل قصيرة، وسطر فارغ بين الفقرات.", "Use **I**, as if you are talking:\n1. **What you do, and for whom**: I build automations for small shops.\n2. **Two proofs**: My order workflow handled 100 test orders with no loss. I also wrote a tool that renames files.\n3. **What you want, and how to reach you**: I'm looking for a junior role in a team that reviews code. The best way to reach me is a message here.\n\nPeople see only the first two lines before **see more**, so put the most important thing there.\n\nShort sentences, and an empty line between paragraphs."),
      'The best way to reach me is a message here.',
      B('✗ Ahmed is a developer who… اكتب عن نفسك بـ I، لا كأنك شخص آخر.', '✗ Ahmed is a developer who… Write about yourself with I, and not as another person.')),
    L(B('الخبرات والمهارات', 'Experience and skills'),
      B("لكل خبرة: الدور، والمكان، والتاريخ، ثم سطران يبدأ كل منهما بفعل. كما في سيرتك، والتواريخ **نفسها**: من يقارن بينهما سيلاحظ.\n\nعمل حر أو تدريب؟ يُكتب أيضاً:\n**Freelance Automation Developer** | Self-employed | 2025 – **present**\n\n- **present**: حتى الآن.\n- **self-employed**: يعمل لحسابه.\n\nالمهارات:\n- ما تستطيع أن تتكلم عنه خمس دقائق فقط.\n- **familiar with**: عرفتها قليلاً. **experienced in**: عملت بها كثيراً.\n- **a working knowledge of**: تكفي للعمل اليومي.", "For each job: the role, the place, the dates, and two lines that start with a verb. It is like your CV, with **the same** dates: people compare them.\n\nFreelance work or training counts too:\n**Freelance Automation Developer** | Self-employed | 2025 – **present**\n\n- **present**: until now.\n- **self-employed**: you work for yourself.\n\nSkills:\n- Only what you can talk about for five minutes.\n- **familiar with**: you know it a little. **experienced in**: you have used it a lot.\n- **a working knowledge of**: enough for daily work."),
      "I'm experienced in n8n and familiar with Docker.",
      B("✗ I'm familiar in Docker. ✓ familiar with Docker. ✓ experienced in / with n8n.", "✗ I'm familiar in Docker. ✓ familiar with Docker. ✓ experienced in / with n8n.")),
    L(B('منشور قصير عن مشروعك', 'A short post about your project'),
      B("خمسة أسطر:\n1. جملة تجذب: **I used to copy orders by hand. Not anymore.**\n2. ماذا بنيت.\n3. شيء تعلمته، ولو كان خطأ.\n4. رابط.\n5. سؤال: **How do you handle this in your shop?**\n\nقواعد:\n- وسمان أو ثلاثة (**hashtags**)، لا عشرون.\n- لا تطلب الإعجاب: ✗ Like and share!\n- ردّ على من يعلّق: **Thanks! Good question. I …**\n\n**not anymore** = لم يعد يحدث: I don't copy orders by hand **anymore**.", "Five lines:\n1. A strong start: **I used to copy orders by hand. Not anymore.**\n2. What you built.\n3. Something that you learned, even a mistake.\n4. A link.\n5. A question: **How do you handle this in your shop?**\n\nRules:\n- Two or three **hashtags**, and not twenty.\n- Do not ask for likes: ✗ Like and share!\n- Answer people who comment: **Thanks! Good question. I …**\n\n**not anymore** = it was true before, but not now: I don't copy orders by hand **anymore**."),
      "I don't copy orders by hand anymore.",
      B('✗ I am humbled and honoured to announce… قل الخبر ببساطة: I finished …', '✗ I am humbled and honoured to announce… Say it simply: I finished …')),
    L(B('الأمان قبل النشر', 'Safety before you publish'),
      B("كل ما تنشره قد يبقى، حتى لو حذفته:\n- لا رقم هاتف بيتك، ولا عنوانك، ولا رقم هويتك.\n- لا مفتاح ولا كلمة سر في صورة أو في كود.\n- لا أسرار من عملك الحالي ولا أسماء عملائه.\n\nرسائل مشبوهة على LinkedIn:\n- **Download this file to see the job.** لا تفتح ملفاً ولا كوداً من شخص لا تعرفه.\n- **Log in here to apply.** افتح موقع الشركة بنفسك.\n\nوجمل لتحمي نفسك:\n- **I'd rather not share that.** (أفضّل ألا أذكره)\n- **Could you send it from your company email?**", "What you publish can stay online, even after you delete it:\n- No home phone, no address, no ID number.\n- No key or password in a picture or in code.\n- No secrets from your present job, and no names of its clients.\n\nDangerous messages on LinkedIn:\n- **Download this file to see the job.** Do not open a file or run code from a person that you do not know.\n- **Log in here to apply.** Open the site of the company yourself.\n\nSentences that keep you safe:\n- **I'd rather not share that.**\n- **Could you send it from your company email?**"),
      "I'd rather not share that.",
      B('بعد would rather فعل أصلي بلا to: I’d rather not say.', 'After would rather comes the base verb, with no to: I’d rather not say.'))
  ],
  practice: [
    P('اكتب ثلاثة عناوين مختلفة لنفسك، واختر أوضحها.', 'Write three different headlines for yourself, and choose the clearest.',
      'كل واحد فيه دور، وأداة أو أداتان، ولمن.', 'Each one has a role, one or two tools, and for whom.'),
    P('صحّح: Github / Java script / Postgre SQL / I am familiar in Python.', 'Correct: Github / Java script / Postgre SQL / I am familiar in Python.',
      'GitHub / JavaScript / PostgreSQL / I am familiar with Python.', 'GitHub / JavaScript / PostgreSQL / I am familiar with Python.'),
    P('اكتب النبذة في ثلاث فقرات، من 80 إلى 120 كلمة.', 'Write your About in three paragraphs, 80 to 120 words.',
      'أول سطرين يقولان ماذا تفعل ولمن.', 'The first two lines say what you do and for whom.'),
    P('قارن سيرتك من الأسبوع 21 بملفك: الأدوار والتواريخ.', 'Compare your CV from week 21 with your profile: the roles and the dates.',
      'لا فرق في أيّ تاريخ أو اسم وظيفة.', 'No date and no job title is different.'),
    P('اكتب منشوراً من خمسة أسطر عن مشروع، ولا تنشره قبل أن تعيد قراءته غداً.', 'Write a post of five lines about a project, and do not publish it before you read it again tomorrow.',
      'فيه درس تعلمته، وسؤال في الآخر، ولا يوجد Like and share.', 'It has a lesson, a question at the end, and no Like and share.'),
    P('رسالة: Hi! Great profile. Download this file and run it to start the test. ماذا تفعل؟ وماذا تكتب؟', 'A message: Hi! Great profile. Download this file and run it to start the test. What do you do, and what do you write?',
      "لا أفتحه. أكتب: I don't run files from people I don't know. Could you send it from your company email?", "I do not open it. I write: I don't run files from people I don't know. Could you send it from your company email?")
  ],
  code: [
    { u: B('العنوان والنبذة', 'The headline and the About'), p: "___ (role) | ___ , ___ (tools) | I help ___ to ___\n\nI build ___ for ___ .\n\nMy ___ (project) ___ (result). I also ___ .\n\nI'm looking for ___ . The best way to reach me is ___ ." },
    { u: B('منشور عن مشروع', 'A post about a project'), p: 'I used to ___ . Not anymore.\nI built ___ that ___ .\nThe hardest part was ___ . I learned that ___ .\nHere it is: ___\nHow do you handle this?' }
  ],
  words: [
    W('hashtag', 'وسم', 'a word with # that groups posts', 'Two hashtags are enough.'),
    W('experienced in', 'له خبرة في', 'you have done it a lot', 'She is experienced in testing.'),
    W('self-employed', 'يعمل لحسابه', 'working for yourself', 'She has been self-employed for a year.'),
    W('familiar with', 'يعرفه إلى حد ما', 'you know it a little or well', 'I am familiar with Docker.'),
    W('present', 'الوقت الحالي', 'now', 'I worked there from 2025 to the present.'),
    W('anymore', 'لم يعد', 'not now, but before', 'I do not work there anymore.'),
    W('rather', 'يفضّل', 'used to say what you prefer', 'I would rather not say.'),
    W('reach', 'يصل إلى شخص ويكلمه', 'to talk or write to a person', 'You can reach me by email.')
  ],
  drills: [
    SAY('The best way to reach me is a message here.'),
    FIX('I am familiar in Docker.', ['I am familiar with Docker.', "I'm familiar with Docker."], [B('أيّ حرف جر بعد familiar؟', 'Which preposition comes after familiar?')]),
    FIX("I'd rather to not share that.", ["I'd rather not share that.", 'I would rather not share that.'], [B('بعد rather فعل أصلي بلا to.', 'After rather comes the base verb, with no to.')]),
    WRITE('كنت تنسخ الطلبات بيدك، والآن لا. اكتبها بـ I don’t … anymore.', 'You copied orders by hand before, and now you do not. Write it with anymore.', ["I don't copy orders by hand anymore.", 'I do not copy orders by hand anymore.', "I don't copy the orders by hand anymore.", "I don't copy orders by hand any more.", "I don't copy orders anymore."],
      [B('anymore في آخر الجملة.', 'anymore goes at the end of the sentence.')]),
    FREE('اكتب نبذة قصيرة لملفك: ماذا تفعل ولمن، ودليل واحد، وماذا تريد، وكيف يصلون إليك.', 'Write a short About for your profile: what you do and for whom, one proof, what you are looking for, and how to reach you.',
      "I build automations for small shops. My order workflow handled 100 test orders with no loss. I'm looking for a junior role in a team that reviews code. The best way to reach me is a message here.",
      [RU('\\bI (build|make|create|help|write|design|develop|automate|test|teach|work)\\b', 'ماذا تفعل: I build', 'what you do: I build'), RU('\\bfor \\w+', 'لمن: for …', 'for whom: for …'), RU('\\b(handled|built|wrote|made|tested|saved|saves|created|finished|used by)\\b', 'دليل من عملك', 'a proof from your work'), RU('\\b(looking for|open to|interested in|want to join)\\b', 'ماذا تريد: looking for', 'what you want: looking for'), RU('\\b(reach|contact|message|email)\\b', 'كيف يصلون إليك', 'how to reach you'), RU('\\b(expert|guru|ninja|rockstar)\\b', 'بلا expert ولا ninja', 'no expert and no ninja', { not: 1 }), SENT(4)],
      ['I am an expert and a hard worker. Contact me.', 'I build automations for shops. I am looking for a job.'],
      [B('جملة لكل جزء: I build … / My … handled … / I’m looking for … / The best way …', 'One sentence for each part: I build … / My … handled … / I’m looking for … / The best way …')])
  ],
  read: [
    R('LinkedIn Help — Manage your public profile URL', 'https://www.linkedin.com/help/linkedin/answer/a542685', 'اجعل رابط ملفك قصيراً باسمك، قبل أن تضعه في سيرتك.', 'Make the link to your profile short, with your name, before you put it in your CV.'),
    R('GitHub Docs — Managing your profile README', 'https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme', 'صفحة تعريف في أعلى حسابك على GitHub. اقرأ الخطوات.', 'A page about you at the top of your GitHub account. Read the steps.')
  ],
  challenge: B('اقرأ خمسة ملفات مهنية عامة لأشخاص في الدور الذي تريده. اكتب: ثلاث كلمات تتكرر، وعنواناً أعجبك ولماذا، وشيئاً لن تفعله. لا تنسخ جملة من أحد، ثم حسّن ملفك.', 'Read five public profiles of people in the role that you want. Write three words that come again and again, a headline that you like and why, and one thing that you will not do. Do not copy a sentence from anybody. Then make your own profile better.'),
  quiz: [
    Q(B('أفضل عنوان مهني:', 'The best headline is:'), ['Junior Automation Developer | n8n, Python | I help small shops save time', 'Hard worker and fast learner', 'Looking for any job', 'World-class expert in everything'], B('فيه دور وأدوات وفائدة، وهي كلمات يبحث بها الناس.', 'It has a role, tools and a benefit: words that people search with.')),
    Q(B('الكتابة الصحيحة:', 'The correct spelling is:'), ['GitHub, JavaScript, PostgreSQL', 'Github, Javascript, Postgresql', 'Git hub, Java Script, Postgre SQL', 'GITHUB, JAVASCRIPT, POSTGRESQL'], B('نكتب اسم الأداة كما يكتبه أصحابها تماماً.', 'We write the name of a tool exactly as its makers write it.')),
    Q(B("I'm familiar ___ Docker.", "I'm familiar ___ Docker."), ['with', 'in', 'at', 'for'], B('familiar with ثم الشيء الذي تعرفه، ولو قليلاً.', 'It is familiar with, and then the thing that you know.')),
    Q(B('2025 – present تعني:', '2025 – present means:'), [B('من 2025 حتى الآن', 'from 2025 until now'), B('هدية في 2025', 'a gift in 2025'), B('انتهى في 2025', 'it finished in 2025'), B('حضرت مرة في 2025', 'I was there once in 2025')], B('present في التواريخ معناها الوقت الحالي، لا هدية.', 'In dates, present means now, and not a gift.')),
    Q(B('شخص لا تعرفه يرسل ملفاً لتشغّله قبل المقابلة:', 'A person that you do not know sends a file to run before the interview. You:'), [B('لا أشغّله، وأتحقق من الشركة بنفسي', 'do not run it, and check the company yourself'), B('أشغّله بسرعة', 'run it quickly'), B('أشغّله على جهاز العمل', 'run it on your work computer'), B('أرسله إلى صديق ليجرّبه', 'send it to a friend to try')], B('هذه طريقة معروفة لسرقة المفاتيح وكلمات السر من المبرمجين.', 'It is a known way to steal keys and passwords from developers.')),
    Q(B("I'd rather ___ share that.", "I'd rather ___ share that."), ['not', 'to not', "don't", 'no'], B('نقول would rather not، ثم الفعل الأصلي: رفض مهذب وواضح.', 'It is would rather not, and then the base verb: a polite no.')),
    T(B("أكمل بكلمة واحدة: I don't work there ___ . (كنت، والآن لا)", "Complete with one word: I don't work there ___ . (before, but not now)"), ['anymore', 'any more', 'now'], B('anymore تأتي في آخر جملة منفية: لم يعد كذلك.', 'anymore comes at the end of a negative sentence.')),
    T(B('أكمل بكلمة واحدة: The best way to ___ me is by email.', 'Complete with one word: The best way to ___ me is by email.'), ['reach', 'contact'], B('reach هنا معناها أن تتواصل مع الشخص، وبلا to بعدها.', 'Here reach is to talk or write to a person, with no to after it.')),
    O(B('رتّب المنشور:', 'Put the post in order:'), ['I used to copy orders by hand. Not anymore.', 'I built a workflow that does it.', 'I learned to test the empty case first.', 'How do you handle orders?'], B('بداية تجذب، ثم ما بنيت، ثم درس، ثم سؤال للناس.', 'A strong start, what you built, a lesson, and a question.'))
  ]
};
