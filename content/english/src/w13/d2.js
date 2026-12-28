const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('النبرة في الشات', 'Tone in chat'),
  goal: B('تكتب رسالة قصيرة لا تبدو غاضبة، وتختار المكان المناسب لها، وتستخدم a lot و fewer و less بشكل صحيح.', 'Write a short message that does not sound angry, choose the right place for it, and use a lot, fewer and less correctly.'),
  learn: [
    L(B('المكتوب أقسى من المنطوق', 'Written words sound harder'),
      B("القارئ لا يرى وجهك ولا يسمع صوتك:\n- ✗ Send me the logs.\n- ✓ **Could you** send me the logs? **Thanks!**\n- ✗ Why did you change this?\n- ✓ **I was wondering** why this changed.\n- ✗ Fine.\n- ✓ **Sounds good**, let's do that.\n\nكلمة لطيفة واحدة تكفي: thanks، please، **when you have a minute**، **no rush** (على مهلك).", "The reader cannot see your face or hear your voice:\n- ✗ Send me the logs.\n- ✓ **Could you** send me the logs? **Thanks!**\n- ✗ Why did you change this?\n- ✓ **I was wondering** why this changed.\n- ✗ Fine.\n- ✓ **Sounds good**, let's do that.\n\nOne friendly word is enough: thanks, please, **when you have a minute**, **no rush**."),
      'Could you check this when you have a minute? No rush.',
      B('لا تكتب no rush إذا كان الأمر مستعجلاً. اكتب الموعد الحقيقي.', 'Do not write no rush when you need it soon. Write the real time.')),
    L(B('نبّه قبل أن تغيّر', 'Give a heads-up before a change'),
      B("**a heads-up** تنبيه مبكر، حتى لا يتفاجأ أحد:\n- **Heads-up**: I'm going to restart the test server at 2 p.m.\n- **Just a heads-up**: the client may call you today.\n\nالتنبيه الجيد فيه ثلاثة: ماذا، ومتى، ومن يتأثر.\n\nو **touch base** تعني نتحدث قليلاً لنعرف أين وصلنا: Let's touch base on Tuesday.", "**a heads-up** is an early warning, so nobody is surprised:\n- **Heads-up**: I'm going to restart the test server at 2 p.m.\n- **Just a heads-up**: the client may call you today.\n\nA good one says three things: what, when, and who will notice it.\n\n**touch base** means to talk for a short time and see where we are: Let's touch base on Tuesday."),
      "Heads-up: I'm going to restart the test server at 2 p.m. It will be down for five minutes.",
      B('a heads-up اسم يُعد: give me a heads-up. وليس give me heads.', 'a heads-up is a noun that we can count: give me a heads-up, and not give me heads.')),
    L(B('أين أكتب؟ قناة، أم thread، أم DM', 'Where do I write? Channel, thread or DM'),
      B("- **channel**: القناة، لما يهم الفريق. سؤالك هناك يفيد غيرك أيضاً.\n- **thread**: الردود تحت الرسالة نفسها، فلا تضيع بين غيرها.\n- **DM** (direct message): رسالة خاصة، للأمور الشخصية أو للنقد.\n\nقاعدة سهلة: **امدح أمام الجميع، وانتقد على انفراد.**\n\n**@channel** يرسل تنبيهاً لكل الناس. استخدمه عند الضرورة فقط.", "- **channel**: for things that matter to the team. Your question there helps other people too.\n- **thread**: the replies stay under the same message, so they do not get lost.\n- **DM** (direct message): private, for personal topics or for criticism.\n\nAn easy rule: **praise in public, and criticize in private.**\n\n**@channel** sends a notification to everybody. Use it only when you must."),
      "Let's continue in the thread, so the channel stays clean.",
      B('سؤال تقني في DM يعرف جوابه شخص واحد. اسأله في القناة فيجيبك من يعرف، ويجده غيرك بالبحث.', 'If you ask a technical question in a DM, only one person sees it. In the channel, anybody can answer, and other people can find it later.')),
    L(B('a lot، وليس alot', 'a lot, and not alot'),
      B("- ✓ Thanks **a lot**! (كلمتان دائماً)\n- ✗ Thanks alot!\n- We have **a lot of** open issues.\n\nفي السؤال والنفي نستخدم أيضاً:\n- **many** مع ما يُعد: not **many** bugs.\n- **much** مع ما لا يُعد: not **much** time.\n\n- **as well** كلمتان أيضاً، و**in fact** كذلك.", "- ✓ Thanks **a lot**! (always two words)\n- ✗ Thanks alot!\n- We have **a lot of** open issues.\n\nIn questions and negatives we also use:\n- **many** for things that we can count: not **many** bugs.\n- **much** for things that we cannot count: not **much** time.\n\n- **as well** is also two words, and so is **in fact**."),
      'Thanks a lot for your help. It saved me a lot of time.',
      B('allot كلمة أخرى معناها يخصص، والمصحح الآلي قد يضعها مكان a lot.', 'allot is a different word: to give a part of something. Your spell checker may put it in place of a lot.')),
    L(B('fewer و less', 'fewer and less'),
      B("- **fewer** + ما يُعد (جمع): **fewer** errors، **fewer** meetings.\n- **less** + ما لا يُعد: **less** time، **less** memory.\n\nWe have **fewer** bugs, so we spend **less** time on support.\n\nمع الأرقام والمال والمسافة والوقت ككمية نقول **less than**: less than five minutes، less than $20.\n\nعكس الاثنتين واحد: **more** errors، **more** time.", "- **fewer** + things that we can count (plural): **fewer** errors, **fewer** meetings.\n- **less** + things that we cannot count: **less** time, **less** memory.\n\nWe have **fewer** bugs, so we spend **less** time on support.\n\nFor time, money and distance as one amount, we say **less than**: less than five minutes, less than $20.\n\nThe opposite of both is the same: **more** errors, **more** time."),
      'The new version uses less memory and has fewer screens.',
      B('ستسمع less errors كثيراً في الكلام. في الكتابة المهنية اكتب fewer errors.', 'You will often hear less errors in speech. In professional writing, use fewer errors.'))
  ],
  practice: [
    P('اجعلها ألطف: Send me the file. / Why is this broken? / No.', 'Make these friendlier: Send me the file. / Why is this broken? / No.',
      "مثل: Could you send me the file when you have a minute? / Do you know why this stopped? / I'm afraid I can't today, but I can tomorrow.", "Like: Could you send me the file when you have a minute? / Do you know why this stopped? / I'm afraid I can't today, but I can tomorrow."),
    P('channel أم thread أم DM؟ رد على سؤال زميل / خطأ متكرر لزميل / الموقع متوقف للجميع / عيد ميلاد مديرك مفاجأة.', "Channel, thread or DM? An answer to a colleague's question / a mistake that a colleague repeats / the site is down for everybody / a surprise birthday for your manager.",
      'thread / DM / channel / DM (أو قناة لا يراها المدير)', 'thread / DM / channel / DM (or a channel that the manager cannot see)'),
    P('أكمل بـ fewer أو less: ___ users / ___ money / ___ clicks / ___ work / ___ than ten minutes', 'Complete with fewer or less: ___ users / ___ money / ___ clicks / ___ work / ___ than ten minutes',
      'fewer / less / fewer / less / less', 'fewer / less / fewer / less / less'),
    P('أصلح: Thanks alot for you help! / We dont have much users. / We have less bugs now.', 'Correct these: Thanks alot for you help! / We dont have much users. / We have less bugs now.',
      "Thanks a lot for your help! / We don't have many users. / We have fewer bugs now.", "Thanks a lot for your help! / We don't have many users. / We have fewer bugs now."),
    P('اكتب heads-up عن توقف 10 دقائق: ماذا، ومتى، ومن يتأثر.', 'Write a heads-up about ten minutes of downtime: what, when, and who will notice it.',
      "مثل: Heads-up: I'm going to update the database at 6 p.m., Cairo time. The orders page will be down for about ten minutes. The rest of the site will work.", "Like: Heads-up: I'm going to update the database at 6 p.m., Cairo time. The orders page will be down for about ten minutes. The rest of the site will work."),
    P('افتح آخر عشر رسائل عمل كتبتها. أيّها قد يقرؤها شخص متعب على أنها غاضبة؟ أعد كتابتها بالإنجليزية.', 'Open the last ten work messages that you wrote. Which ones could sound angry to a tired person? Write them again in English.',
      'ابحث عن: كلمة واحدة وحدها، وأمر بلا please، وسؤال يبدأ بـ Why did you.', 'Look for: one word alone, a command with no please, and a question that starts with Why did you.')
  ],
  code: [
    { u: B('تنبيه مبكر', 'An early warning'), p: "Heads-up: I'm going to ___ at ___.\n___ will be ___ for about ___." },
    { u: B('طلب لطيف', 'A friendly request'), p: 'Could you ___ when you have a minute? I need it by ___. Thanks!' }
  ],
  words: [
    W('heads-up', 'تنبيه مبكر', 'an early warning', 'Thanks for the heads-up.'),
    W('BTW', 'بالمناسبة', 'by the way', 'BTW, the coffee machine works again.'),
    W('DM', 'رسالة خاصة', 'a direct message, only for one person', 'I sent you a DM.'),
    W('touch base', 'نتواصل سريعاً لنعرف أين وصلنا', 'to talk for a short time about how things are', "Let's touch base after lunch."),
    W('MVP', 'أصغر نسخة مفيدة من المنتج', 'the smallest version that is useful to real users', 'The MVP has only two screens.'),
    W('POC', 'تجربة تثبت أن الفكرة ممكنة', 'a small test that shows an idea can work', 'We built a POC in three days.'),
    W('SLA', 'اتفاق مكتوب على مستوى الخدمة', 'a written promise about a service', 'The SLA says 99.9% uptime.'),
    W('KPI', 'رقم يقيس النجاح', 'a number that shows if a plan works', 'Our main KPI is orders per day.')
  ],
  drills: [
    FIX('We have less errors this week, and it takes fewer time.', ['We have fewer errors this week, and it takes less time.'], [B('errors تُعد، و time لا تُعد.', 'We can count errors, and we cannot count time.')]),
    FIX('Thanks alot! We dont have much issues.', ["Thanks a lot! We don't have many issues.", 'Thanks a lot! We do not have many issues.'], [B('ثلاثة أخطاء: كلمتان ملتصقتان، وعلامة ناقصة، و issues تُعد.', 'Three mistakes: two words are joined, a mark is missing, and we can count issues.')], { strict: 1 }),
    WRITE("اجعل هذا الأمر طلباً لطيفاً: Check this. ابدأ بـ Could you واختم بـ when you have a minute.", 'Make this command a friendly request: Check this. Start with Could you, and end with when you have a minute.', ['Could you check this when you have a minute?', 'Could you please check this when you have a minute?'],
      [B('Could you check this ثم العبارة ثم علامة سؤال.', 'Could you check this, then the phrase, and then a question mark.')]),
    SAY("No rush. Let's touch base on Tuesday."),
    FREE("اكتب تنبيهاً للفريق في 3 جمل أو أكثر: يبدأ بـ Heads-up:، وفيه I'm going to مع ساعة، وجملة تقول من يتأثر بـ will be، وكلمة شكر.", "Write a warning to your team in 3 sentences or more: start with Heads-up:, use I'm going to with a time, say who or what is affected with will be, and thank them.",
      "Heads-up: I'm going to update the database at 6 p.m. The orders page will be down for ten minutes. Thanks for your patience!",
      [SENT(3), RU('^heads-up:', 'ابدأ بـ `Heads-up:`', 'start with `Heads-up:`'), RU("\\b(i'm|i am|we're|we are) going to\\b[^!?]*\\d", "`I'm going to` ومعها ساعة", "`I'm going to` with a time"), RU('\\bwill be \\w+', '`will be`', '`will be`'), RU('\\b(thanks|thank you)\\b', 'كلمة شكر', 'a word of thanks')],
      ["Heads-up: I'm going to update the database soon. The page will be down. Thanks!", 'I update the database at 6 p.m. The page will be down. Thanks!'],
      [B('القالب الأول في قسم الكود فيه أهم جملتين.', 'The first pattern in the code section has the two main sentences.')])
  ],
  read: [
    R('Slack — Etiquette tips', 'https://slack.com/blog/collaboration/etiquette-tips-in-slack', 'اقرأ العناوين والنصائح القصيرة. أيّها لا تفعله الآن؟', 'Read the headings and the quick tips. Which ones do you not do now?'),
    R('Cambridge Grammar — Less or fewer?', 'https://dictionary.cambridge.org/grammar/british-grammar/less-or-fewer', 'اقرأ القسم الأول وأمثلته.', 'Read the first part and its examples.'),
    R('Cambridge Grammar — Lots, a lot, plenty', 'https://dictionary.cambridge.org/grammar/british-grammar/lots-a-lot-plenty', 'اقرأ متى نضع of ومتى لا نضعها.', 'Read when we use of, and when we do not.')
  ],
  challenge: B('اكتب الخبر نفسه (تأخر الإصدار يومين) ثلاث مرات: في قناة الفريق، وفي DM لمديرك، وفي إيميل للعميل. ما الذي تغيّر؟', 'Write the same news (the release is two days late) three times: in the team channel, in a DM to your manager, and in an email to the client. What changed?'),
  quiz: [
    Q(B('أيّ رسالة تبدو ألطف؟', 'Which message sounds the friendliest?'), ['Could you look at this today? Thanks!', 'Look at this now, I have been waiting for hours.', 'Look at this.', 'Why is this not done?'], B('سؤال بـ Could you مع كلمة شكر لا يبدو أمراً.', 'A question with Could you and a thank you does not sound like a command.')),
    Q(B('This week we had ___ support tickets.', 'This week we had ___ support tickets.'), ['fewer', 'less', 'much', 'a little'], B('كلمة tickets تُعد وهي جمع، فنستخدم معها fewer.', 'We can count tickets, and the word is plural, so we use fewer.')),
    Q(B('The new query needs ___ memory.', 'The new query needs ___ memory.'), ['less', 'fewer', 'many', 'a few'], B('memory لا تُعد، فنستخدم less للكمية الأقل.', 'We cannot count memory, so we use less.')),
    Q(B('زميلك كرر الخطأ نفسه مرتين. أين تكتب له؟', 'Your colleague made the same mistake two times. Where do you write?'), [B('في رسالة خاصة', 'in a DM'), B('في قناة الشركة كلها حتى يتعلم الجميع من ذلك', 'in the company channel, so everybody can learn'), B('في إيميل مع المدير', 'in an email with the manager'), B('في صفحة عامة', 'on a public page')], B('ننتقد على انفراد، ونمدح أمام الجميع: هكذا نحفظ الاحترام.', 'We criticize in private, and we praise in public.')),
    Q(B('Thanks for the heads-up. الكاتب يشكرك على:', 'Thanks for the heads-up. The writer thanks you for:'), [B('تنبيه مبكر', 'an early warning'), B('هدية وصلته في عيد ميلاده الأخير', 'a present on their last birthday'), B('عمل إضافي', 'extra work'), B('رأي في التصميم', 'an opinion about a design')], B('عرف الكاتب بالأمر قبل حدوثه، فلم يتفاجأ به.', 'They knew about it before it happened, so there was no surprise.')),
    Q(B('الكتابة الصحيحة:', 'The correct spelling is:'), ['Thanks a lot!', 'Thanks alot!', 'Thanks allot!', 'Thanks a lots!'], B('a lot كلمتان دائماً، في كل جملة وكل معنى.', 'a lot is always two words, in every sentence.')),
    T(B("أكمل بكلمة واحدة: Take your time. No ___.", 'Complete with one word: Take your time. No ___.'), ['rush', 'hurry'], B('no rush تقول للقارئ إن الأمر غير مستعجل.', 'no rush tells the reader that there is no hurry.')),
    T(B("أكمل بكلمة واحدة: Let's touch ___ tomorrow.", "Complete with one word: Let's touch ___ tomorrow."), ['base'], B('touch base عبارة ثابتة: نتحدث سريعاً عن الوضع.', 'touch base is a fixed phrase: to talk for a short time about how things are.')),
    O(B('رتّب التنبيه:', 'Put the warning in order:'), ['Heads-up:', "I'm going to restart the server at noon.", 'The site will be down for two minutes.', 'Thanks for your patience!'], B('كلمة التنبيه، ثم ماذا ومتى، ثم الأثر، ثم الشكر.', 'The warning word, what and when, the effect, and then thanks.'))
  ]
};
