const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أفعال من كلمتين: clean up و sort out', 'Verbs with two words: clean up, sort out'),
  goal: B('تفهم الأفعال المركبة التي يستخدمها الفريق كل يوم، وتضع الضمير في مكانه الصحيح.', 'Understand the two-word verbs that a team uses every day, and put it and them in the right place.'),
  learn: [
    L(B('كلمتان ومعنى واحد', 'Two words, one meaning'),
      B('**phrasal verb** = فعل + كلمة صغيرة، ومعناهما معاً جديد:\n- **clean up** the code: رتّبه ونظّفه\n- **sort out** the problem: حُلّه\n- **point out** a mistake: نبّه إليه\n- **go over** the list: راجعها بنداً بنداً\n- **break down** a task: قسّمها إلى أجزاء\n- **wrap up** the meeting: أنهه\n- **check out** this page: انظر إليها\n- **get rid of** the old file: تخلّص منه', 'A **phrasal verb** is a verb and a small word. Together they have a new meaning:\n- **clean up** the code: make it tidy\n- **sort out** the problem: solve it\n- **point out** a mistake: show it to somebody\n- **go over** the list: read it carefully, one by one\n- **break down** a task: make small parts from it\n- **wrap up** the meeting: finish it\n- **check out** this page: look at it\n- **get rid of** the old file: throw it away'),
      "Let's go over the list and wrap up.\nThanks for pointing that out.",
      B('لا تترجم الكلمتين منفصلتين. احفظهما مع مثال، كأنهما كلمة واحدة.', 'Do not translate the two words separately. Learn them with an example, as if they are one word.')),
    L(B('أين يقف الضمير؟', 'Where do it and them go?'),
      B('أفعال **تنفصل** (clean up, sort out, point out, break down, wrap up, check out, turn off):\n- مع اسم، المكانان صحيحان: Clean up **the code**. = Clean **the code** up.\n- مع ضمير، **الوسط فقط**: Clean **it** up. ✓ / Clean up it. ✗\n\nأفعال **لا تنفصل** (go over, look into, get rid of):\n- Go over **it**. ✓ / Get rid of **them**. ✓', 'Some verbs can **open** (clean up, sort out, point out, break down, wrap up, check out, turn off):\n- with a noun, both places are correct: Clean up **the code**. = Clean **the code** up.\n- with it or them, **only the middle**: Clean **it** up. ✓ / Clean up it. ✗\n\nSome verbs **never open** (go over, look into, get rid of):\n- Go over **it**. ✓ / Get rid of **them**. ✓'),
      "There's a bug in the form. I'll sort it out today.\nHere is the plan. Let's go over it.",
      B('الاختبار دائماً بـ it. إذا سمعت sort it out فالفعل ينفصل.', 'Always test with it. If you hear sort it out, the verb can open.')),
    L(B('في مراجعة الكود', 'In a code review'),
      B('- Could you **break** this function **down**? It does three things.\n- Thanks for **pointing** that **out**. I\'ll fix it.\n- I **got rid of** the unused files.\n- Let\'s **go over** the open comments.\n- I\'ll **clean up** the names and then we can **wrap up**.\n- **Check out** the example in the docs.', '- Could you **break** this function **down**? It does three things.\n- Thanks for **pointing** that **out**. I\'ll fix it.\n- I **got rid of** the unused files.\n- Let\'s **go over** the open comments.\n- I\'ll **clean up** the names and then we can **wrap up**.\n- **Check out** the example in the docs.'),
      "Good point. I'll clean it up in this PR.",
      B('git checkout كلمة واحدة وأمر من أوامر Git، أما check out the page فكلمتان ومعناها انظر.', 'git checkout is one word and a Git command. check out the page is two words, and it means look at it.')),
    L(B('كلام رسمي أم يومي؟', 'Formal or everyday?'),
      B('الفعل المركب للكلام و Slack والمراجعة. وفي عقد أو تقرير رسمي نستخدم كلمة واحدة:\n- sort out ← **resolve**\n- get rid of ← **remove**\n- go over ← **review**\n- wrap up ← **finish**\n- find out ← **discover**\n- set up ← **configure** / **prepare**', 'Two-word verbs are for speech, chat and reviews. In a contract or a formal report we use one word:\n- sort out → **resolve**\n- get rid of → **remove**\n- go over → **review**\n- wrap up → **finish**\n- find out → **discover**\n- set up → **configure** / **prepare**'),
      "Chat: We've sorted it out.\nReport: The problem has been resolved.",
      B('لا أحد منهما أفضل من الآخر. المهم من سيقرأ: زميل أم عميل في عقد؟', 'Neither is better. Think about the reader: a colleague, or a client with a contract?')),
    L(B('كيف تُنطق؟', 'How do they sound?'),
      B('الكلمة الصغيرة هي **القوية** في الأفعال التي تنفصل: clean **UP**، sort it **OUT**.\n\nوالكلمتان تلتصقان:\n- clean up: «كلي-نَب»\n- sort it out: «سور-تِت-آوت»\n- point out: «بوين-تاوت»\n\nلذلك تسمعها كأنها كلمة واحدة لا تعرفها.', 'In the verbs that can open, the small word is **strong**: clean **UP**, sort it **OUT**.\n\nThe words also stick together:\n- clean up sounds like "clea-nup"\n- sort it out sounds like "sor-ti-tout"\n- point out sounds like "poin-tout"\n\nThat is why you hear one long word that you do not know.'),
      "I'll sort it OUT.\nCan you clean this UP?",
      B('إذا سمعت كلمة غريبة آخرها «آوت» أو «أَب»، فاسأل نفسك: هل هي فعل مع out أو up؟', 'When you hear a strange word that ends in "out" or "up", ask yourself: is it a verb with out or up?'))
  ],
  practice: [
    P('ضع it في مكانها: clean up / go over / sort out / get rid of / point out', 'Put it in the right place: clean up / go over / sort out / get rid of / point out',
      'clean it up / go over it / sort it out / get rid of it / point it out', 'clean it up / go over it / sort it out / get rid of it / point it out'),
    P('قلها بفعل من كلمتين: finish the call / solve the problem / remove the old files / look at this link / review the plan', 'Say it with a two-word verb: finish the call / solve the problem / remove the old files / look at this link / review the plan',
      'wrap up the call / sort out the problem / get rid of the old files / check out this link / go over the plan', 'wrap up the call / sort out the problem / get rid of the old files / check out this link / go over the plan'),
    P('اجعلها رسمية لتقرير: We sorted out the bug. / We got rid of two pages. / We went over the contract.', 'Make these formal for a report: We sorted out the bug. / We got rid of two pages. / We went over the contract.',
      'We resolved the bug. / We removed two pages. / We reviewed the contract.', 'We resolved the bug. / We removed two pages. / We reviewed the contract.'),
    P('قسّم هذه المهمة (break it down) إلى 4 أجزاء صغيرة: «موقع لمطعم».', 'Break this task down into 4 small parts: "a website for a restaurant".',
      'مثل: 1. Design the home page. 2. Add the menu. 3. Add a booking form. 4. Test it on a phone.', 'Like: 1. Design the home page. 2. Add the menu. 3. Add a booking form. 4. Test it on a phone.'),
    P('اكتب ردين في مراجعة: واحد فيه point out، وواحد فيه clean up.', 'Write two answers in a review: one with point out and one with clean up.',
      "مثل: Thanks for pointing that out. I missed it. / You're right, this file is messy. I'll clean it up.", "Like: Thanks for pointing that out. I missed it. / You're right, this file is messy. I'll clean it up."),
    P('سجّل نفسك تقول: sort it out, clean it up, point it out. هل آخر كلمة هي الأقوى؟', 'Record yourself: sort it out, clean it up, point it out. Is the last word the strongest?',
      'تسمع out و up أعلى من باقي الكلمات، والكلمات ملتصقة بلا توقف.', 'out and up are stronger than the other words, and there is no stop between the words.')
  ],
  code: [
    { u: B('في المراجعة', 'In a review'), p: "Could you break ___ down? It ___.\nThanks for pointing that out. I'll ___.\nI got rid of ___.\nI'll clean ___ up in this PR." },
    { u: B('في الاجتماع', 'In a meeting'), p: "Let's go over ___.\nWho can sort ___ out?\nLet's wrap up. ___ will ___ by ___." }
  ],
  words: [
    W('clean up', 'يرتّب وينظّف', 'to make something tidy', 'I cleaned up the old code.'),
    W('break down', 'يقسّم إلى أجزاء', 'to make small parts from something big', 'Break the task down into steps.'),
    W('point out', 'ينبّه إلى', 'to show something to somebody', 'She pointed out a mistake.'),
    W('go over', 'يراجع بنداً بنداً', 'to check something carefully', "Let's go over the numbers."),
    W('sort out', 'يحل، يرتّب', 'to solve a problem', "We'll sort it out today."),
    W('wrap up', 'ينهي', 'to finish a meeting or a job', "Let's wrap up in five minutes."),
    W('check out', 'ينظر إلى، يجرّب', 'to look at something interesting', 'Check out this example.'),
    W('get rid of', 'يتخلص من', 'to throw away or remove', 'We got rid of the old server.')
  ],
  drills: [
    FIX('The code is messy. Can you clean up it?', ['The code is messy. Can you clean it up?'], [B('مع it، ما المكان الوحيد الصحيح؟', 'With it, which is the only correct place?')]),
    FIX('Thanks for point that out.', ['Thanks for pointing that out.'], [B('ما شكل الفعل بعد for؟', 'Which form of the verb comes after for?')]),
    WRITE('قل لزميلك إنك ستحل المشكلة اليوم. استخدم sort out مع it، وآخر كلمة today.', "Tell a colleague that you will solve the problem today. Use I'll, sort out with it, and today at the end.", ["I'll sort it out today.", 'I will sort it out today.'],
      [B("I'll ثم sort ثم it في الوسط ثم out.", "I'll, sort, it in the middle, and then out.")]),
    SAY("Let's go over the list and wrap up."),
    FREE('اكتب رسالة لفريقك بعد مراجعة، في 3 جمل أو أكثر: واشكر من نبّهك (pointing)، وقل ماذا رتّبت (cleaned up)، وماذا حذفت (got rid of).', 'Write to your team after a review, in 3 sentences or more: thank the person who showed you a mistake (pointing), say what is tidy now (cleaned up) and what you removed (got rid of).',
      'Thanks for pointing that out, Omar. I cleaned up the names in the orders file. I also got rid of two old functions.',
      [SENT(3), RU('\\bfor pointing\\b', '`for pointing … out`', '`for pointing … out`'), RU('\\bcleaned\\b[^.!?]*\\bup\\b', '`cleaned up` أو `cleaned … up`', '`cleaned up` or `cleaned … up`'), RU('\\bgot rid of\\b', '`got rid of`', '`got rid of`'), RU('\\b(cleaned up|pointing out|sorted out) (it|them)\\b', 'الضمير في الوسط: `cleaned it up`', 'it and them go in the middle: `cleaned it up`', { not: 1 })],
      ['Thanks for point that out. I cleaned up the names. I got rid of two functions.', 'Thanks for pointing that out. The names were bad, so I cleaned up them. I got rid of two functions.'],
      [B('ابدأ بـ Thanks for pointing that out.', 'Start with Thanks for pointing that out.')])
  ],
  read: [
    R('Cambridge Grammar — Phrasal verbs', 'https://dictionary.cambridge.org/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs', 'اقرأ الجزء الخاص بمكان المفعول، وقارنه بالدرس الثاني اليوم.', "Read the part about the place of the object, and compare it with today's second lesson."),
    R('Google — Handling reviewer comments', 'https://google.github.io/eng-practices/review/developer/handling-comments.html', 'صفحة قصيرة عن الرد على ملاحظات المراجعة. ابحث عن فعل واحد من كلمتين.', 'A short page about answering review comments. Look for one two-word verb.'),
    R('Google — Small CLs', 'https://google.github.io/eng-practices/review/developer/small-cls.html', 'اقرأ أول قسم: لماذا التغيير الصغير أفضل؟ اكتب سببين.', 'Read the first part: why is a small change better? Write two reasons.')
  ],
  challenge: B('اسمع فيديو تقنياً مدته 5 دقائق، واكتب كل فعل من كلمتين تسمعه مع جملته. اختر ثلاثة منها، واستخدمها غداً في رسالة.', 'Listen to a technical video for 5 minutes, and write every two-word verb that you hear with its sentence. Choose three, and use them in a message tomorrow.'),
  quiz: [
    Q(B('The list is long. Let\'s ___.', "The list is long. Let's ___."), ['go over it', 'go it over', 'over go it', 'going over it'], B('go over لا ينفصل، فيأتي الضمير بعد الكلمتين.', 'go over never opens, so it comes after both words.')),
    Q(B('This problem is easy. I can ___.', 'This problem is easy. I can ___.'), ['sort it out', 'sort out it', 'out sort it', 'sorting it out'], B('sort out ينفصل، والضمير مكانه الوسط فقط.', 'sort out can open, and it goes only in the middle.')),
    Q(B('She pointed out a mistake. ماذا فعلت؟', 'She pointed out a mistake. What did she do?'), [B('نبّهتنا إلى الخطأ', 'she showed us the mistake'), B('ارتكبت الخطأ بنفسها أمس', 'she made the mistake herself'), B('أصلحت الخطأ', 'she corrected the mistake'), B('أخفت الخطأ', 'she hid the mistake')], B('point يشير بإصبعه، و point out ينبّه الناس إلى شيء.', 'To point is to show with your finger, and point out is to show with words.')),
    Q(B('أيّ كلمة رسمية مكان get rid of؟', 'Which formal word means get rid of?'), ['remove', 'receive', 'resolve', 'review'], B('get rid of يتخلص من، والكلمة الرسمية remove.', 'get rid of something is to remove it. remove is better in a formal text.')),
    Q(B("Let's wrap up. ماذا يريد المتكلم؟", "Let's wrap up. What does the speaker want?"), [B('إنهاء الاجتماع', 'to finish the meeting'), B('بدء موضوع جديد وطويل', 'to start a long new topic'), B('أخذ استراحة', 'to have a break'), B('تغليف هدية', 'to put paper on a present')], B('تُقال في آخر الاجتماع: نلخص المهام ثم ننهي.', 'People say it at the end of a meeting: a short list of the tasks, and then the end.')),
    Q(B('This task is too big. ماذا تقترح؟', 'This task is too big. What do you say?'), ["Let's break it down.", "Let's break down it.", "Let's point it out.", "Let's get it rid of."], B('break down يقسّم إلى أجزاء، والضمير في الوسط.', 'break down means to make small parts, and it goes in the middle.')),
    T(B('أكمل بكلمة واحدة: Get rid ___ the old files.', 'Complete with one word: Get rid ___ the old files.'), ['of'], B('العبارة من ثلاث كلمات ثابتة: get rid of.', 'The phrase has three fixed words: get rid of.')),
    T(B('أكمل بكلمة واحدة: Check ___ this new tool. (انظر إلى)', 'Complete with one word: Check ___ this new tool. (look at)'), ['out'], B('check out تعني انظر إلى شيء يستحق أو جرّبه.', 'check out means to look at something interesting, or to try it.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Thanks', 'for', 'pointing', 'that', 'out.'], B('بعد for يأتي ing، و that في وسط الفعل المركب.', 'After for we use ing, and that goes in the middle of the two-word verb.'))
  ]
};
