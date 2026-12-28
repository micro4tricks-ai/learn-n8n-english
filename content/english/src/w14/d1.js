const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('قبل الاجتماع: الدعوة وجدول الأعمال', 'Before the meeting: the invite and the agenda'),
  goal: B('تكتب دعوة وجدول أعمال يعرف منهما كل شخص لماذا يحضر وماذا يجهّز، وتقدّم نفسك في ثلاث جمل.', 'Write an invite and an agenda that tell each person why they should come and what to prepare, and introduce yourself in three sentences.'),
  learn: [
    L(B('هل نحتاج إلى اجتماع؟', 'Do we need a meeting?'),
      B("اجتماع من ساعة لستة أشخاص = ست ساعات عمل. اسأل أولاً:\n- خبر فقط؟ **رسالة** تكفي.\n- سؤال لشخص واحد؟ **رسالة** أو مكالمة قصيرة.\n- قرار فيه آراء مختلفة؟ **اجتماع**.\n\nجمل مفيدة:\n- **Could this be an email?**\n- Do you need me in this meeting, or can I read the notes?\n- Can we do this in 15 minutes?", "A one-hour meeting for six people = six hours of work. Ask first:\n- Is it only news? **A message** is enough.\n- Is it a question for one person? **A message** or a short call.\n- Is it a decision with different opinions? **A meeting**.\n\nUseful sentences:\n- **Could this be an email?**\n- Do you need me in this meeting, or can I read the notes?\n- Can we do this in 15 minutes?"),
      'Do you need me in the full meeting, or only for the first item?',
      B('الاعتذار عن اجتماع لا تحتاج إليه مهني، بشرط أن تقوله مبكراً ومع سبب.', 'It is professional to say no to a meeting that does not need you, if you say it early and give a reason.')),
    L(B('الدعوة في أربعة أسطر', 'The invite in four lines'),
      B("1. **الهدف**: The goal is **to choose** a payment provider.\n2. **الوقت**: Tuesday, 11:00 to 11:30, Cairo time.\n3. **التحضير**: Please **read** the two offers **before** the meeting.\n4. **الرابط**: Here is the link.\n\nالهدف الجيد يبدأ بفعل له نهاية: to choose، to decide، to agree on. أما to talk about فلا نهاية له.\n\nعنوان الدعوة: Choose a payment provider، وليس Meeting.", "1. **the goal**: The goal is **to choose** a payment provider.\n2. **the time**: Tuesday, 11:00 to 11:30, Cairo time.\n3. **what to prepare**: Please **read** the two offers **before** the meeting.\n4. **the link**: Here is the link.\n\nA good goal starts with a verb that has an end: to choose, to decide, to agree on. to talk about has no end.\n\nThe title of the invite is Choose a payment provider, and not Meeting."),
      'The goal is to choose a payment provider. Please read the two offers before the meeting.',
      B('للشهر وليوم الأسبوع حرف كبير دائماً: on Tuesday, 5 May.', 'Days and months always have a capital letter: on Tuesday, 5 May.')),
    L(B('جدول الأعمال: بنود، ووقت، واسم', 'The agenda: items, time and a name'),
      B("**Agenda** (30 minutes)\n1. The two offers, side by side — Sara, 5 min\n2. Questions — everyone, 10 min\n3. Decision — Omar, 10 min\n4. Next steps — Karim, 5 min\n\nكل بند له وقت واسم. اجمع الأوقات: هل تساوي مدة الاجتماع؟\n\n- **on the agenda**: What's on the agenda today?\n- **add to the agenda**: Can I add one item?", "**Agenda** (30 minutes)\n1. The two offers, side by side — Sara, 5 min\n2. Questions — everyone, 10 min\n3. Decision — Omar, 10 min\n4. Next steps — Karim, 5 min\n\nEach item has a time and a name. Add up the times: are they as long as the meeting?\n\n- **on the agenda**: What's on the agenda today?\n- **add to the agenda**: Can I add one item?"),
      'Can I add one item to the agenda? It needs five minutes.',
      B('everyone و everybody مفرد في القواعد: Everyone **has** the link، وليس have.', 'everyone and everybody take a singular verb: Everyone **has** the link, and not have.')),
    L(B('قدّم نفسك في ثلاث جمل', 'Introduce yourself in three sentences'),
      B("1. **من**: Hi everyone, I'm Karim.\n2. **ماذا تعمل**: I'm **a** web developer **on** the payments team.\n3. **علاقتك بالاجتماع**: I'll build the page, so I'm here to understand the two offers.\n\n- I work **for** a bank. (الشركة)\n- I work **on** the mobile app. (المشروع)\n- I work **with** Sara. (الزميل)\n- I **report to** Omar. (مديرك المباشر)", "1. **who**: Hi everyone, I'm Karim.\n2. **your job**: I'm **a** web developer **on** the payments team.\n3. **why you are here**: I'll build the page, so I'm here to understand the two offers.\n\n- I work **for** a bank. (the company)\n- I work **on** the mobile app. (the project)\n- I work **with** Sara. (a colleague)\n- I **report to** Omar. (your direct manager)"),
      "Hi everyone, I'm Karim. I'm a web developer on the payments team.",
      B("✗ I'm developer. قبل المهنة نضع a أو an: I'm a developer.", "✗ I'm developer. We need a or an before a job: I'm a developer.")),
    L(B('كم مرة؟ always و usually ومكانهما', 'How often? always, usually and their place'),
      B("100% **always** — **usually** — **often** — **sometimes** — **rarely** — **never** 0%\n\nالمكان:\n- **قبل** الفعل العادي: We **usually** meet on Sunday.\n- **بعد** be: The call **is always** short.\n- **بين** المساعد والفعل: I **have never** missed a call. / I **can usually** join.\n\nوعبارات العدد في آخر الجملة:\n- We meet **every day** / **twice a week** / **once a month**.", "100% **always** — **usually** — **often** — **sometimes** — **rarely** — **never** 0%\n\nThe place:\n- **before** a normal verb: We **usually** meet on Sunday.\n- **after** be: The call **is always** short.\n- **between** the helper and the verb: I **have never** missed a call. / I **can usually** join.\n\nPhrases with a number go at the end:\n- We meet **every day** / **twice a week** / **once a month**."),
      'We usually meet twice a week, and the call is always short.',
      B('every day كلمتان تعني كل يوم. أما everyday كلمة واحدة فصفة تعني عادي: everyday tasks.', 'every day (two words) means each day. everyday (one word) means normal: everyday tasks.'))
  ],
  practice: [
    P('اجتماع أم رسالة؟ خبر عن إجازة / الاختيار بين تصميمين يختلف عليهما الفريق / سؤال عن رابط / خطة عمل لثلاثة أشهر', 'Meeting or message? News about a holiday / a choice between two designs that the team does not agree on / a question about a link / a plan for three months',
      'message / meeting / message / meeting', 'message / meeting / message / meeting'),
    P('أصلح الهدف: "to talk about the website" / "to discuss some problems"', 'Make the goal better: "to talk about the website" / "to discuss some problems"',
      'مثل: to choose the three pages that we will change first / to agree on who fixes the login problem, and when', 'Like: to choose the three pages that we will change first / to agree on who fixes the login problem, and when'),
    P('اكتب جدول أعمال لاجتماع من 20 دقيقة: ثلاثة بنود، لكل بند وقت واسم.', 'Write an agenda for a 20-minute meeting: three items, each with a time and a name.',
      'مثل: 1. Results of the test — Lina, 5 min / 2. What to fix first — everyone, 10 min / 3. Next steps — Omar, 5 min', 'Like: 1. Results of the test — Lina, 5 min / 2. What to fix first — everyone, 10 min / 3. Next steps — Omar, 5 min'),
    P('ضع الكلمة في مكانها: (always) She is on time. / (usually) We start at ten. / (never) I have used this tool.', 'Put the word in its place: (always) She is on time. / (usually) We start at ten. / (never) I have used this tool.',
      'She is always on time. / We usually start at ten. / I have never used this tool.', 'She is always on time. / We usually start at ten. / I have never used this tool.'),
    P('أكمل: I work ___ a small company. / I work ___ the search page. / I report ___ Lina. / Everyone ___ (have) the link.', 'Complete: I work ___ a small company. / I work ___ the search page. / I report ___ Lina. / Everyone ___ (have) the link.',
      'for / on / to / has', 'for / on / to / has'),
    P('قدّم نفسك بصوت عالٍ في 20 ثانية، وسجّلها. اسمك، وعملك، ولماذا أنت هنا.', 'Introduce yourself out loud in 20 seconds, and record it: your name, your job, and why you are here.',
      "مثل: Hi everyone, I'm Lina. I'm a tester on the mobile team. I'm here because I found the bug that we will talk about.", "Like: Hi everyone, I'm Lina. I'm a tester on the mobile team. I'm here because I found the bug that we will talk about.")
  ],
  code: [
    { u: B('دعوة اجتماع', 'A meeting invite'), p: 'Title: ___ (verb + topic)\n\nThe goal is to ___.\nWhen: ___, ___ to ___, ___ time.\nPlease ___ before the meeting.' },
    { u: B('تقديم النفس', 'Introducing yourself'), p: "Hi everyone, I'm ___.\nI'm a ___ on the ___ team.\nI'm here to ___." }
  ],
  words: [
    W('agenda', 'جدول الأعمال', 'the list of topics for a meeting', 'What is on the agenda?'),
    W('attendee', 'حاضر', 'a person who comes to a meeting', 'There are six attendees.'),
    W('invite', 'دعوة؛ يدعو', 'to ask a person to come', 'I sent you an invite for Tuesday.'),
    W('colleague', 'زميل عمل', 'a person who works with you', 'My colleague Lina will join us.'),
    W('department', 'قسم', 'one part of a company', 'She works in the sales department.'),
    W('manager', 'مدير', 'the person who leads a team', 'My manager is on holiday.'),
    W('note taker', 'كاتب ملاحظات الاجتماع', 'the person who writes down what people say', 'Who is the note taker today?'),
    W('conference call', 'مكالمة جماعية', 'a phone call with many people', 'The conference call starts at noon.')
  ],
  drills: [
    FIX("Hi everyone, I'm developer on the web team.", ["Hi everyone, I'm a developer on the web team.", 'Hi everyone, I am a developer on the web team.'], [B('ماذا نضع قبل اسم المهنة؟', 'What do we need before a job?')]),
    FIX('We meet usually on Sunday, and the call always is short.', ['We usually meet on Sunday, and the call is always short.'], [B('قبل الفعل العادي، وبعد is.', 'Before a normal verb, and after is.')]),
    WRITE('اكتب هدف الاجتماع: اختيار تصميم جديد. ابدأ بـ The goal is to واستخدم new design.', 'Write the goal of a meeting that ends with one new design. Start with The goal is to, and use choose and new design.', ['The goal is to choose a new design.', 'The goal is to choose the new design.'],
      [B('بعد to الفعل choose ثم a new design.', 'After to use choose, and then a new design.')]),
    SAY('Can I add one item to the agenda?'),
    FREE('اكتب دعوة اجتماع في 3 جمل أو أكثر: The goal is to مع فعل له نهاية (choose أو decide أو agree)، ويوم وساعة، و Please … before the meeting.', 'Write a meeting invite in 3 sentences or more: The goal is to with a verb that has an end (choose, decide or agree), a day and a time, and Please … before the meeting.',
      'The goal is to choose a payment provider. We will meet on Tuesday at 11:00, Cairo time. Please read the two offers before the meeting.',
      [SENT(3), RU('\\bthe goal is to (choose|decide|agree)\\b', '`The goal is to choose` أو `decide` أو `agree`', '`The goal is to choose`, `decide` or `agree`'), RU('\\b(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\\b[^!?]*\\d', 'يوم وساعة', 'a day and a time'), RU('\\bplease [^.!?]*\\bbefore the (meeting|call)\\b', '`Please … before the meeting`', '`Please … before the meeting`')],
      ['The goal is to talk about payments. We will meet on Tuesday at 11:00. Please read the offers before the meeting.', 'The goal is to choose a provider. We will meet soon. Please read the offers before the meeting.'],
      [B('القالب الأول في قسم الكود فيه الأسطر كلها.', 'The first pattern in the code section has all the lines.')])
  ],
  read: [
    R('GitLab Handbook — All-remote meetings', 'https://handbook.gitlab.com/handbook/company/culture/all-remote/meetings/', 'اقرأ What to do before the meeting فقط.', 'Read only What to do before the meeting.'),
    R('Cambridge Grammar — Adverbs and adverb phrases: position', 'https://dictionary.cambridge.org/grammar/british-grammar/adverbs-and-adverb-phrases-position', 'ابحث عن always و usually، وانظر إلى مكانهما.', 'Look for always and usually, and see where they go.'),
    R('Atlassian — Team playbook', 'https://www.atlassian.com/team-playbook/plays', 'اعمل scan للأسماء، واختر نوع اجتماع واحداً واقرأ هدفه.', 'Scan the names, choose one kind of meeting, and read its goal.')
  ],
  challenge: B('خذ آخر اجتماع أو لقاء حضرته. اكتب له دعوة كما كان يجب أن تكون: هدف له نهاية، وثلاثة بنود بأوقات.', 'Take the last meeting that you went to. Write the invite that it needed: a goal with an end, and three items with times.'),
  quiz: [
    Q(B('أفضل هدف لاجتماع:', 'The best goal for a meeting is:'), ['to decide which bug we fix first', 'to talk about bugs and other things in general', 'to meet', 'bugs'], B('له نهاية واضحة: عندما نقرر، ينتهي الاجتماع.', 'It has a clear end: when we decide, the meeting is over.')),
    Q(B('We ___ start with the hard topics.', 'We ___ start with the hard topics.'), ['usually', 'every day', 'once a week', 'twice'], B('الكلمة قبل الفعل start هي usually. والباقي في آخر الجملة.', 'usually goes before the verb. The others go at the end.')),
    Q(B('Omar is ___ late.', 'Omar is ___ late.'), ['never', 'twice a week', 'every day', 'once'], B('بعد be نضع never، والعبارات الأخرى تأتي في النهاية.', 'never goes after be. The other phrases go at the end.')),
    Q(B("She's ___ designer on the web team.", "She's ___ designer on the web team."), ['a', 'an', '(nothing)', 'one of'], B('قبل المهنة نضع a، و designer تبدأ بصوت ساكن.', 'We need a before a job, and designer starts with a consonant sound.')),
    Q(B('I report ___ Lina.', 'I report ___ Lina.'), ['to', 'for', 'on', 'at'], B('العبارة report to تعني أن Lina مديرتي المباشرة.', 'report to means that Lina is my direct manager.')),
    Q(B('خبر قصير لا يحتاج إلى نقاش. ماذا تفعل؟', 'You have short news with nothing to discuss. What do you do?'), [B('أرسل رسالة', 'I send a message'), B('أدعو الفريق كله إلى اجتماع من ساعة كاملة', 'I invite the full team to a meeting of one hour'), B('أنتظر الاجتماع القادم', 'I wait for the next meeting'), B('أتصل بكل واحد وحده', 'I call each person')], B('الاجتماع للنقاش والقرار، والخبر تكفيه رسالة.', 'A meeting is for discussing and deciding. A message is enough for news.')),
    T(B("أكمل بكلمة واحدة: What's ___ the agenda today?", "Complete with one word: What's ___ the agenda today?"), ['on'], B('نقول on the agenda للبند الموجود في الجدول.', 'We say on the agenda for a topic that is on the list.')),
    T(B('أكمل بـ have أو has: Everyone ___ the link.', 'Complete with have or has: Everyone ___ the link.'), ['has'], B('كلمة everyone مفرد في القواعد، مثل he و she.', 'everyone takes a singular verb, like he and she.')),
    O(B('رتّب الدعوة:', 'Put the invite in order:'), ['Choose a new logo', 'The goal is to choose one of three logos.', 'Sunday, 10:00 to 10:20, Cairo time.', 'Please look at the three files before the meeting.'], B('العنوان، ثم الهدف، ثم الوقت، ثم التحضير.', 'The title, the goal, the time, and then what to prepare.'))
  ]
};
