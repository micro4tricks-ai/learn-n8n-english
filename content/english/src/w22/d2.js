const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('أسبوعك الأول في المكتب', 'Your first week at work'),
  goal: B('تصف الشركة وفروعها، وتعرّف بنفسك للفريق، وتسأل عن كل ما لا تعرفه، وتتكلم عن العمل من البيت.', 'Describe the company and its branches, introduce yourself to the team, ask about everything that you do not know, and talk about work from home.'),
  learn: [
    L(B('صف الشركة', 'Describe the company'),
      B("- The company **has about** 200 **employees**.\n- **It was founded in** 2015. (تأسست)\n- Its **headquarters** are in Cairo. (المقر الرئيسي، ويُختصر HQ)\n- It has **branches in** Dubai and Riyadh.\n- **We're based in** Jeddah.\n- **We make** software for clinics.\n\n**employer** صاحب العمل، و **employee** من يعمل عنده.\n**staff** كل الموظفين، وهي بلا s: All **staff** are here today.\n\nلشخص واحد: **a member of staff**، لا a staff.", "- The company **has about** 200 **employees**.\n- **It was founded in** 2015. (it started then)\n- Its **headquarters** are in Cairo. (the main office, HQ for short)\n- It has **branches in** Dubai and Riyadh.\n- **We're based in** Jeddah.\n- **We make** software for clinics.\n\nAn **employer** gives work, and an **employee** does it.\n**staff** means all the people who work there. It has no s: All **staff** are here today.\n\nFor one person: **a member of staff**, and not a staff."),
      'Its headquarters are in Cairo, and it has a branch in Dubai.',
      B('✗ We are 200 staffs. ✓ We have 200 employees. / We have 200 staff.', '✗ We are 200 staffs. ✓ We have 200 employees. / We have 200 staff.')),
    L(B('عرّف بنفسك للفريق', 'Introduce yourself to the team'),
      B("في اجتماع أو في قناة الفريق:\n**Hi everyone, I'm Sara. I've just joined as** a junior developer. **I'll be working with** Omar **on** the orders system. **Before this**, I built automations for small shops. **Outside work**, I like football. **I'm looking forward to working with you all.**\n\n- **I've just joined**: انضممت قبل وقت قصير.\n- **as** + الوظيفة.\n- **report to**: مديرك المباشر. I **report to** Lina.\n\nوإن عرّفك زميل: **Sara, this is Mona. Mona, this is Sara.** لا نقول she is Mona ونحن نعرّف.", "In a meeting or in the team channel:\n**Hi everyone, I'm Sara. I've just joined as** a junior developer. **I'll be working with** Omar **on** the orders system. **Before this**, I built automations for small shops. **Outside work**, I like football. **I'm looking forward to working with you all.**\n\n- **I've just joined**: I joined a short time ago.\n- **as** + the job.\n- **report to**: your manager is this person. I **report to** Lina.\n\nWhen somebody introduces two people: **Sara, this is Mona. Mona, this is Sara.** We do not say she is Mona here."),
      "I've just joined as a junior developer.",
      B("✗ I joined newly. ✗ I'm new join. ✓ I've just joined.", "✗ I joined newly. ✗ I'm new join. ✓ I've just joined.")),
    L(B('اسأل بلا خجل', 'Ask, and do not be shy'),
      B("في الأسبوع الأول كل الأسئلة مقبولة:\n- **Where can I find** the design files?\n- **Who should I ask about** access to the server?\n- **How do I** book a meeting room?\n- **Is there a** guide for new people?\n- **What time do people usually** have lunch?\n- **Am I supposed to** fill in this form? (هل المطلوب مني؟)\n\n**be supposed to** = هذا هو المتوقَّع: We're **supposed to** lock the door at six.\n\nقبل السؤال ابحث خمس دقائق، ثم قل: **I looked in the guide, but I couldn't find** …", "In the first week, every question is fine:\n- **Where can I find** the design files?\n- **Who should I ask about** access to the server?\n- **How do I** book a meeting room?\n- **Is there a** guide for new people?\n- **What time do people usually** have lunch?\n- **Am I supposed to** fill in this form? (do they expect it from me?)\n\n**be supposed to** = this is what people expect: We're **supposed to** lock the door at six.\n\nLook for five minutes before you ask. Then say: **I looked in the guide, but I couldn't find** …"),
      'Who should I ask about access to the server?',
      B('اكتب الجواب في ملف لك. السؤال نفسه ثلاث مرات يتعب الناس.', 'Write the answer in a file of your own. People get tired of the same question three times.')),
    L(B('من البيت أم من المكتب؟', 'At home or in the office?'),
      B("- **on-site**: في المكتب.\n- **remote** / **work remotely** / **work from home (WFH)**: من البيت.\n- **hybrid**: بعض الأيام هنا وبعضها هناك.\n- **I'm in the office on** Mondays.\n- **I work from home** two days a week.\n- **a shift**: وردية. I'm on the **night shift** this week.\n- **commute**: الطريق اليومي إلى العمل. My **commute** is 40 minutes.\n\nجمل للعمل عن بُعد:\n- **I'll be online from** 9 **to** 5, Riyadh time.\n- **I'm stepping away for** half an hour.\n- **I'm back.**", "- **on-site**: in the office.\n- **remote** / **work remotely** / **work from home (WFH)**: at home.\n- **hybrid**: some days here, and some days there.\n- **I'm in the office on** Mondays.\n- **I work from home** two days a week.\n- **a shift**: a part of the day or night when you work. I'm on the **night shift** this week.\n- **commute**: the way to work every day. My **commute** is 40 minutes.\n\nSentences for remote work:\n- **I'll be online from** 9 **to** 5, Riyadh time.\n- **I'm stepping away for** half an hour.\n- **I'm back.**"),
      "I'll be online from nine to five, Riyadh time.",
      B('✗ I work from the home. ✓ I work from home.', '✗ I work from the home. ✓ I work from home.')),
    L(B('يُعد وما لا يُعد', 'Things that we count, and things that we do not'),
      B("كلمات في المكتب **لا تُعد** في الإنجليزية، وتُعد في العربية:\n\n| ✗ | ✓ |\n|---|---|\n| an information | **some information** |\n| two advices | **two pieces of advice** |\n| many works | **a lot of work** |\n| equipments | **equipment** |\n| a feedback | **some feedback** |\n| softwares | **software** |\n\nالفعل معها مفرد: The equipment **is** new.\n\n**much** معها، و **many** مع ما يُعد:\n- How **much** work? / How **many** tasks?\n\nو **a few** tasks، لكن **a little** time.", "In the office, some English words are **not counted**, and in other languages they are:\n\n| ✗ | ✓ |\n|---|---|\n| an information | **some information** |\n| two advices | **two pieces of advice** |\n| many works | **a lot of work** |\n| equipments | **equipment** |\n| a feedback | **some feedback** |\n| softwares | **software** |\n\nThe verb is singular: The equipment **is** new.\n\nWe use **much** with these, and **many** with things that we count:\n- How **much** work? / How **many** tasks?\n\nAnd **a few** tasks, but **a little** time."),
      'Could you give me some advice about the equipment?',
      B('a work خطأ. قل a job أو a task، أو some work.', 'a work is a mistake. Say a job, a task or some work.'))
  ],
  practice: [
    P('صف شركة تعرفها في أربع جمل: العدد، والمقر، والفروع، وماذا تعمل.', 'Describe a company that you know in four sentences: people, headquarters, branches, and what it does.',
      'فيها has about، و headquarters are in، و branches in.', 'It has has about, headquarters are in, and branches in.'),
    P('اكتب رسالة تعريف بنفسك لقناة الفريق في خمس جمل.', 'Write a message of five sentences to the team channel, and introduce yourself.',
      "تبدأ بـ Hi everyone، وفيها I've just joined as.", "It starts with Hi everyone, and it has I've just joined as."),
    P('صحّح: I need an information. / We have many works. / The equipments are new.', 'Correct: I need an information. / We have many works. / The equipments are new.',
      'some information / a lot of work / The equipment is new.', 'some information / a lot of work / The equipment is new.'),
    P('ما الكلمة: أعمل يومين في البيت وثلاثة في المكتب / المكتب الرئيسي / كل من يعمل هناك', 'What is the word: two days at home and three in the office / the main office / all the people who work there',
      'hybrid / headquarters / staff', 'hybrid / headquarters / staff'),
    P('أول يوم لك. اكتب خمسة أسئلة: ملفات، ودخول، وغرفة اجتماع، وغداء، ومن تسأل.', 'It is your first day. Write five questions: files, access, a meeting room, lunch, and who to ask.',
      'Where can I find …? / Who should I ask about …? / How do I …? / What time do people …?', 'Where can I find …? / Who should I ask about …? / How do I …? / What time do people …?'),
    P('كم مرة: How ___ time do we have? / How ___ rooms are there? / a ___ tasks / a ___ help', 'Complete: How ___ time do we have? / How ___ rooms are there? / a ___ tasks / a ___ help',
      'much / many / few / little', 'much / many / few / little')
  ],
  code: [
    { u: B('عرّف بنفسك للفريق', 'Introduce yourself to the team'), p: "Hi everyone, I'm ___ . I've just joined as ___ .\nI'll be working with ___ on ___ . Before this, I ___ .\nOutside work, I like ___ .\nI'm looking forward to working with you all." }
  ],
  words: [
    W('employee', 'موظف', 'a person who works for a company', 'Every employee has a badge.'),
    W('employer', 'صاحب العمل', 'a person or company that gives work', 'My employer pays for the course.'),
    W('staff', 'مجموع الموظفين', 'all the people who work in a place', 'The staff are very helpful.'),
    W('headquarters', 'المقر الرئيسي', 'the main office of a company', 'The headquarters are in Cairo.'),
    W('hybrid', 'بين البيت والمكتب', 'some days at home, some in the office', 'We have a hybrid team.'),
    W('commute', 'الطريق اليومي إلى العمل', 'the way to work every day', 'My commute takes 40 minutes.'),
    W('supposed to', 'من المفترض أن', 'people expect you to do it', 'We are supposed to be here at nine.'),
    W('receptionist', 'موظف الاستقبال', 'the person at the front desk', 'Ask the receptionist for a key.')
  ],
  drills: [
    SAY("I've just joined as a junior developer."),
    FIX('I need an information about the project.', ['I need some information about the project.', 'I need information about the project.'], [B('هذه الكلمة لا تُعد، فلا an قبلها.', 'We do not count this word, so there is no an.')]),
    FIX('The equipments are in the store.', ['The equipment is in the store.'], [B('بلا s، والفعل مفرد.', 'No s, and a singular verb.')]),
    WRITE('اسأل: من الشخص المناسب للسؤال عن الدخول إلى النظام؟ ابدأ بـ Who should I.', 'You need access. Find the right person: start with Who should I, and finish with access.', ['Who should I ask about access?', 'Who should I ask for access?', 'Who should I talk to about access?', 'Who should I ask about the access?', 'Who should I contact about access?', 'Who should I speak to about access?'],
      [B('بعد should I يأتي الفعل الأصلي.', 'After should I comes the base verb.')]),
    FREE('اكتب رسالة أول يوم إلى الفريق: تحية، واسمك، و I have just joined as، ومع من ستعمل أو على ماذا، وختام.', "Write your first-day message to the team: a greeting, your name, I've just joined as, who or what you will work with, and an end.",
      "Hi everyone, I'm Sara. I've just joined as a junior developer. I'll be working with Omar on the orders system. I'm looking forward to working with you all.",
      [RU('\\b(hi|hello|good morning)\\b', 'تحية', 'a greeting'), RU("\\b(I'm|I am|my name is)\\b", 'اسمك', 'your name'), RU("\\b(I've|I have) just joined\\b", "I've just joined", "I've just joined"), RU('\\bas an? \\w+', 'وظيفتك: as a …', 'your job: as a …'), RU("\\b(work|working)\\b", 'مع من ستعمل أو على ماذا', 'who or what you will work with'), SENT(4)],
      ['Hi, I am new join here. Thank you.', "Hello, I'm Sara. I've just joined. Bye."],
      [B('جملة قصيرة لكل شيء. لا تكتب سيرتك كلها.', 'One short sentence for each thing. Do not write all of your CV.')])
  ],
  read: [
    R('Cambridge Grammar — Nouns: countable and uncountable', 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-countable-and-uncountable', 'اقرأ قائمة الأسماء التي لا تُعد، وانقل عشرة منها.', 'Read the list of nouns that we do not count, and copy ten.'),
    R('Cambridge Grammar — Be expressions', 'https://dictionary.cambridge.org/grammar/british-grammar/be-expressions-be-able-to-be-due-to', 'اقرأ جزء Be supposed to في آخر الصفحة.', 'Read the part Be supposed to, at the end of the page.'),
    R('BBC Learning English — English at Work', 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work', 'أكمل القصة: موظفة جديدة في أول أيامها.', 'Go on with the story: a new person in her first days.')
  ],
  challenge: B('اكتب دليلاً من صفحة واحدة لزميل جديد في عملك أو في مشروعك: من يسأل، وأين الملفات، ومواعيد العمل، وثلاثة أشياء تمنيت لو عرفتها في أول يوم.', 'Write a guide of one page for a new person in your job or project: who to ask, where the files are, the working hours, and three things that you wish you had known on the first day.'),
  quiz: [
    Q(B('من يدفع الراتب هو:', 'The one who pays the salary is:'), ['the employer', 'the employee', 'the receptionist', 'the candidate'], B('النهاية er لمن يفعل، و ee لمن يقع عليه الفعل.', 'The ending -er is for the one who gives work, and -ee for the one who gets it.')),
    Q(B('الجملة الصحيحة:', 'The correct sentence is:'), ['We have about 200 employees.', 'We have about 200 staffs.', 'We are 200 employee.', 'We have 200 staffes.'], B('employees تُجمع بـ s، أما staff فلا تأخذ s بهذا المعنى.', 'employees takes s. The word staff has no s with this meaning.')),
    Q(B('Could you give me ___ ?', 'Could you give me ___ ?'), ['some advice', 'an advice', 'advices', 'a few advices'], B('advice لا تُعد، ولنصيحة واحدة نقول a piece of advice.', 'We do not count advice. For one, we say a piece of advice.')),
    Q(B('Sara, ___ is Mona. (تعرّف شخصين)', 'Sara, ___ is Mona. (you introduce two people)'), ['this', 'she', 'here', 'it'], B('عند التعريف نقول This is، ثم الاسم، لا she is.', 'When we introduce people we say This is and the name.')),
    Q(B("We're supposed to be here at nine. تعني:", "We're supposed to be here at nine. It means:"), [B('هذا هو المتوقَّع منا', 'people expect it from us'), B('نظن أن الساعة تسعة', 'we think that it is nine'), B('كنا هنا أمس', 'we were here yesterday'), B('لا يسمحون لنا بالحضور', 'we may not come')], B('be supposed to: القاعدة أو المتوقَّع، وقد لا يحدث دائماً.', 'be supposed to is the rule, and it may not always happen.')),
    Q(B('How ___ work is left?', 'How ___ work is left?'), ['much', 'many', 'few', 'a lot'], B('work لا تُعد بهذا المعنى، فنسأل عنها بـ much لا many.', 'We do not count work, so we ask with much and not many.')),
    T(B("أكمل بكلمة واحدة: I've ___ joined the team. (قبل وقت قصير)", "Complete with one word: I've ___ joined the team. (a short time ago)"), ['just', 'recently'], B("تأتي just بين have والفعل: I've just joined.", 'just goes between have and the verb.')),
    T(B('أكمل بكلمة واحدة: Two days a week, I work ___ home.', 'Complete with one word: Two days a week, I work ___ home.'), ['from', 'at'], B('التعبير الأشهر work from home، وبلا the قبل home.', 'The most common phrase is work from home, with no the.')),
    O(B('رتّب التعريف:', 'Put the introduction in order:'), ["Hi everyone, I'm Sara.", "I've just joined as a junior developer.", "I'll be working with Omar on orders.", "I'm looking forward to working with you."], B('الاسم، ثم الوظيفة، ثم مع من ستعمل، ثم ختام لطيف.', 'The name, the job, who you will work with, and a kind end.'))
  ]
};
