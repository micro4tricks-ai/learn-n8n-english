const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('المشاعر والقلق في العمل', 'Feelings and worries at work'),
  goal: B('تقول ما تشعر به بكلمة دقيقة وحرف الجر الصحيح، وتعبّر عن قلق مهني مع اقتراح، وتشكر زميلاً على شيء محدد.', 'Say how you feel with an exact word and the right preposition, raise a worry together with an idea, and thank a colleague for something exact.'),
  learn: [
    L(B('boring أم bored؟', 'boring or bored?'),
      B("- **ing**: الشيء الذي يسبب الشعور: The meeting was **boring**.\n- **ed**: الشخص الذي يشعر: I was **bored**.\n\n| الشيء | الشخص |\n|---|---|\n| an **exciting** project | I'm **excited** |\n| an **annoying** bug | I'm **annoyed** |\n| **worrying** news | I'm **worried** |\n| a **confusing** page | users are **confused** |", "- **ing**: the thing that gives the feeling: The meeting was **boring**.\n- **ed**: the person who has the feeling: I was **bored**.\n\n| The thing | The person |\n|---|---|\n| an **exciting** project | I'm **excited** |\n| an **annoying** bug | I'm **annoyed** |\n| **worrying** news | I'm **worried** |\n| a **confusing** page | users are **confused** |"),
      "The docs are confusing, and new users are confused.",
      B("✗ I'm boring تعني: أنا شخص ممل. تقصد I'm bored.", "✗ I'm boring says that other people find you boring. You mean I'm bored.")),
    L(B('الصفة وحرف الجر', 'Adjective + preposition'),
      B("- nervous **about** the demo\n- worried **about** the deadline\n- excited **about** the project\n- proud **of** the team\n- annoyed **with** a person / **about** a thing\n- confident **about** / **in** the plan\n- good **at** testing\n- responsible **for** the server\n\nبعد حرف الجر: اسم أو **ing**: I'm nervous about **speaking** in English.", "- nervous **about** the demo\n- worried **about** the deadline\n- excited **about** the project\n- proud **of** the team\n- annoyed **with** a person / **about** a thing\n- confident **about** / **in** the plan\n- good **at** testing\n- responsible **for** the server\n\nAfter the preposition, use a noun or **ing**: I'm nervous about **speaking** in English."),
      "I'm proud of our team, and I'm excited about the launch.",
      B('✗ I\'m good in SQL. الصحيح: good at SQL. احفظ الصفة مع حرفها كقطعة واحدة.', "✗ I'm good in SQL. The correct form: good at SQL. Learn the adjective and its preposition as one piece.")),
    L(B('قلق مهني: حقيقة + أثر + اقتراح', 'A professional worry: fact + effect + idea'),
      B("- ✗ This is impossible!\n- ✗ I'm very stressed.\n- ✓ **I'm concerned that** we won't finish by Friday.\n\nثلاثة أجزاء:\n1. **حقيقة**: Three of the five tasks are still open.\n2. **أثر**: I'm concerned that we won't finish by Friday.\n3. **اقتراح**: Could we move the reports to next week?\n\nقلها مبكراً. قلق يوم الاثنين له حلول، وقلق مساء الخميس له اعتذار فقط.", "- ✗ This is impossible!\n- ✗ I'm very stressed.\n- ✓ **I'm concerned that** we won't finish by Friday.\n\nThree parts:\n1. **a fact**: Three of the five tasks are still open.\n2. **the effect**: I'm concerned that we won't finish by Friday.\n3. **an idea**: Could we move the reports to next week?\n\nSay it early. On Monday there are ways to solve it. On Thursday evening you can only say sorry."),
      "I'm concerned that we won't finish by Friday. Could we move the reports to next week?",
      B('concerned أهدأ من worried وأنسب للعمل. و afraid للخوف الحقيقي أو للرفض اللطيف.', 'concerned is calmer than worried and fits work better. afraid is for real fear, or for a soft no.')),
    L(B('المبالغة تُضعف كلامك', 'Too strong is too weak'),
      B("كل شيء عندك amazing؟ إذن لا شيء كذلك.\n- ✗ I'm super super excited!!!\n- ✓ I'm **really looking forward to** this project.\n- ✗ It's a disaster.\n- ✓ The export is down, and two clients can't work.\n\nدرجات تفيدك:\n- **a bit** nervous (قليلاً)\n- **quite** confident (إلى حد جيد)\n- **really** proud (جداً)", "If everything is amazing, then nothing is.\n- ✗ I'm super super excited!!!\n- ✓ I'm **really looking forward to** this project.\n- ✗ It's a disaster.\n- ✓ The export is down, and two clients can't work.\n\nUseful steps:\n- **a bit** nervous (a little)\n- **quite** confident (more than a little)\n- **really** proud (very)"),
      "I'm a bit nervous about the demo, but I'm quite confident about the product.",
      B('quite و quiet كلمتان مختلفتان: quite confident، و a quiet room.', 'quite and quiet are two different words: quite confident, and a quiet room.')),
    L(B('شكر محدد', 'Say thank you for something exact'),
      B("- ✗ Great job!\n- ✓ **Thanks for** finding the bug in the totals. It **saved us** a bad Monday.\n\nجزآن: ماذا فعل، وما الفرق الذي صنعه.\n\nتحب شيئاً وتريد تغيير شيء آخر؟ لا تخلطهما:\n- The new page is **the same as** the old one, but faster.\n- It is **different from** what we agreed. Can we talk about it?\n\nthe same **as**، و different **from**.", "- ✗ Great job!\n- ✓ **Thanks for** finding the bug in the totals. It **saved us** a bad Monday.\n\nTwo parts: what the person did, and what it changed.\n\nTo compare two things in a calm way:\n- The new page is **the same as** the old one, but faster.\n- It is **different from** what we agreed. Can we talk about it?\n\nWe say the same **as**, and different **from**."),
      'Thanks for writing the setup steps. Two new people used them today with no help.',
      B('✗ the same like. الصحيح: the same as. أو like وحدها: It looks like the old one.', '✗ the same like. The correct form: the same as. Or use like alone: It looks like the old one.'))
  ],
  practice: [
    P('ing أم ed؟ The talk was ___ (interest). / We were ___ (interest) in the tool. / This error message is ___ (confuse). / I feel ___ (tire).', 'ing or ed? The talk was ___ (interest). / We were ___ (interest) in the tool. / This error message is ___ (confuse). / I feel ___ (tire).',
      'interesting / interested / confusing / tired', 'interesting / interested / confusing / tired'),
    P('ضع حرف الجر: nervous ___ / proud ___ / good ___ / responsible ___ / different ___ / the same ___', 'Add the preposition: nervous ___ / proud ___ / good ___ / responsible ___ / different ___ / the same ___',
      'about / of / at / for / from / as', 'about / of / at / for / from / as'),
    P('حوّل القلق إلى رسالة مهنية: "This deadline is crazy!"', 'Turn this into a professional message: "This deadline is crazy!"',
      "مثل: We have six days for a ten-day job. I'm concerned that the quality will suffer. Could we release the search first and the reports a week later?", "Like: We have six days for a ten-day job. I'm concerned that the quality will suffer. Could we release the search first and the reports a week later?"),
    P('اشكر شخصاً حقيقياً في جملتين: ماذا فعل، وما الفرق.', 'Thank a real person in two sentences: what they did, and what it changed.',
      'مثل: Thanks for testing the form on your old phone. We found a bug that nobody else could see.', 'Like: Thanks for testing the form on your old phone. We found a bug that nobody else could see.'),
    P("خفّف المبالغة: I'm super excited!!! / This tool is the worst ever. / It's a total disaster.", "Make these calmer: I'm super excited!!! / This tool is the worst ever. / It's a total disaster.",
      "مثل: I'm really looking forward to it. / This tool is slow with big files. / The site is down, and we are working on it.", "Like: I'm really looking forward to it. / This tool is slow with big files. / The site is down, and we are working on it."),
    P('اكتب 4 جمل عن عملك أو دراستك الآن: a bit nervous، و proud of، و confident، و annoyed.', 'Write 4 sentences about your work or studies now: a bit nervous, proud of, confident, annoyed.',
      "مثل: I'm a bit nervous about my first interview. I'm proud of my small project. I'm confident about my SQL. I'm annoyed about the slow internet.", "Like: I'm a bit nervous about my first interview. I'm proud of my small project. I'm confident about my SQL. I'm annoyed about the slow internet.")
  ],
  code: [
    { u: B('قلق مهني', 'A professional worry'), p: "___ (a fact).\nI'm concerned that ___.\nCould we ___?" },
    { u: B('شكر محدد', 'An exact thank you'), p: 'Thanks for ___ing ___. It ___.' }
  ],
  words: [
    W('nervous', 'متوتر', 'a little afraid before something', 'I am nervous about the talk.'),
    W('motivated', 'متحمس للعمل', 'with a strong wish to do something', 'The team is motivated.'),
    W('confident', 'واثق', 'sure that something will go well', "We're confident about the date."),
    W('annoyed', 'منزعج', 'a little angry', 'Users are annoyed about the ads.'),
    W('worried', 'قلق', 'thinking that something bad may happen', "I'm worried about the budget."),
    W('relaxed', 'هادئ، مرتاح', 'calm and with no worries', 'The meeting was relaxed.'),
    W('proud of', 'فخور بـ', 'very happy about what you or your team did', "I'm proud of this feature."),
    W('excited', 'متحمس', 'very happy about something new', "We're excited about the new office.")
  ],
  drills: [
    FIX("I'm boring in this meeting, and I'm worry about the deadline.", ["I'm bored in this meeting, and I'm worried about the deadline.", 'I am bored in this meeting, and I am worried about the deadline.'], [B('أنت من يشعر: أيّ نهاية نستخدم للشخص؟', 'You have the feeling: which ending do we use for people?')]),
    FIX('The new form is the same like the old one, but different of the mobile form.', ['The new form is the same as the old one, but different from the mobile form.'], [B('the same مع as، و different مع from.', 'the same goes with as, and different goes with from.')]),
    WRITE("قل بالإنجليزية إنك فخور بهذا الفريق. ابدأ بـ I'm واستخدم this team.", "Say that this team makes you feel proud. Start with I'm, and use this team.", ["I'm proud of this team.", 'I am proud of this team.', "I'm really proud of this team.", "I'm very proud of this team."],
      [B('بعد proud يأتي of.', 'After proud we use of.')]),
    SAY("I'm concerned that we won't finish by Friday."),
    FREE("عبّر عن قلق مهني في 3 جمل أو أكثر: حقيقة فيها رقم، و I'm concerned that، واقتراح بـ Could we. لا تكتب impossible ولا crazy.", "Raise a professional worry in 3 sentences or more: a fact with a number, I'm concerned that, and an idea with Could we. Do not write impossible or crazy.",
      "Three of the five tasks are still open. I'm concerned that we won't finish by Friday. Could we move the reports to next week?",
      [SENT(3), RU('\\b(\\d+|two|three|four|five|six|seven|eight|nine|ten)\\b', 'حقيقة فيها رقم', 'a fact with a number'), RU("\\b(i'm|i am|we're|we are) (a bit |quite |really )?concerned that \\w+", "`I'm concerned that`", "`I'm concerned that`"), RU('\\bcould we\\b[^.!?]*\\?', 'اقتراح بـ `Could we … ?`', 'an idea with `Could we … ?`'), RU('\\b(impossible|crazy)\\b', 'بلا `impossible` ولا `crazy`', 'no `impossible` or `crazy`', { not: 1 })],
      ["This is impossible. I'm concerned that we won't finish the 5 tasks. Could we wait?", "We have a lot of tasks. I'm concerned that we won't finish. Could we move the reports?"],
      [B('القالب الأول في قسم الكود فيه الأجزاء الثلاثة.', 'The first pattern in the code section has the three parts.')])
  ],
  read: [
    R('Cambridge Grammar — Adjectives: with -ing and -ed', 'https://dictionary.cambridge.org/grammar/british-grammar/adjectives-ed-and-ing', 'انزل إلى قسم with -ing and -ed، واقرأ الأمثلة.', 'Go down to the part with -ing and -ed, and read the examples.'),
    R('Perfect English Grammar — Adjectives and prepositions', 'https://www.perfect-english-grammar.com/adjectives-and-prepositions.html', 'اختر عشر صفات تصلح للعمل، واحفظها مع حروفها.', 'Choose ten adjectives for work, and learn them with their prepositions.'),
    R('Cambridge Grammar — Same, similar, identical', 'https://dictionary.cambridge.org/grammar/british-grammar/same-similar-identical', 'اقرأ قسم The same as فقط.', 'Read only the part The same as.')
  ],
  challenge: B('أرسل اليوم شكراً محدداً واحداً لشخص ساعدك، بأيّ لغة. ثم اكتبه بالإنجليزية في جملتين.', 'Send one exact thank you today to a person who helped you, in any language. Then write it in English in two sentences.'),
  quiz: [
    Q(B('The training was very ___ .', 'The training was very ___ .'), ['interesting', 'interested', 'interest', 'interests'], B('التدريب يسبب الشعور، فنستخدم ing. والشخص يأخذ ed.', 'The training gives the feeling, so it takes ing. A person takes ed.')),
    Q(B("I'm nervous about ___ the demo.", "I'm nervous about ___ the demo."), ['giving', 'give', 'to give', 'gave'], B('كلمة about حرف جر، والفعل بعدها يأخذ ing.', 'about is a preposition, and the verb after it takes ing.')),
    Q(B('She is very good ___ explaining things.', 'She is very good ___ explaining things.'), ['at', 'in', 'on', 'of'], B('نقول good at مع المهارات، سواء كانت اسماً أو فعلاً.', 'We say good at for skills, with a noun or a verb.')),
    Q(B('أفضل طريقة لقول القلق من الموعد:', 'The best way to say that a date worries you:'), ["I'm concerned that we need two more days.", 'This plan is crazy, and nobody asked me about it!', 'I am so stressed.', 'Whatever.'], B('جملة هادئة فيها رقم يمكن مناقشته، بلا لوم.', 'It is calm, it has a number that we can discuss, and it blames nobody.')),
    Q(B('أيّ شكر أقوى أثراً؟', 'Which thank you is the strongest?'), ['Thanks for fixing the login. Support got no calls today.', 'You are the best developer in the whole world!!!', 'Nice.', 'Good job, everybody, as always.'], B('يقول ما فعله بالضبط، وما الفرق الذي حدث بسببه.', 'It says exactly what the person did and what it changed.')),
    Q(B('The price is the same ___ last year.', 'The price is the same ___ last year.'), ['as', 'like', 'than', 'from'], B('the same as دائماً. أما than فللمقارنة: higher than.', 'It is always the same as. than is for comparing: higher than.')),
    T(B('أكمل بكلمة واحدة: This is different ___ the first design.', 'Complete with one word: This is different ___ the first design.'), ['from', 'to', 'than'], B('different from هي الأكثر أماناً في كل مكان.', 'different from is the safest choice everywhere.')),
    T(B("أكمل بـ ing أو ed: The error messages are ___ (confuse).", 'Complete with ing or ed: The error messages are ___ (confuse).'), ['confusing'], B('الرسائل تسبب الشعور، والمستخدم هو confused.', 'The messages give the feeling. The users are confused.')),
    O(B('رتّب القلق المهني:', 'Put the professional worry in order:'), ['We have lost two days this week.', "I'm concerned that we won't finish the tests.", 'Could we release on Tuesday?'], B('حقيقة أولاً، ثم أثرها، ثم اقتراح يمكن قبوله.', 'A fact, its effect, and then an idea that people can accept.'))
  ]
};
