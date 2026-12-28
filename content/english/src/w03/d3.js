const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الماضي البسيط: ماذا حدث؟', 'The past simple: what happened?'),
  goal: B('تحكي ما حدث أمس بترتيبه، وتنفي وتسأل بـ did، وتنطق ed نطقاً صحيحاً.', 'Tell what happened yesterday in order, make negatives and questions with did, and say ed correctly.'),
  learn: [
    L(B('ed للأفعال المنتظمة', 'ed for regular verbs'),
      B('الماضي البسيط لشيء حدث **وانتهى**. وشكله واحد مع كل الأشخاص: I, she, they.\n- أكثر الأفعال: start → start**ed**\n- ينتهي بـ e: update → update**d**\n- ساكن ثم y: try → tr**ied**\n- بعض القصير يضاعف آخره: stop → sto**pped**', 'The past simple is for something that happened **and finished**. The form is the same for everyone: I, she, they.\n- most verbs: start → start**ed**\n- ends in e: update → update**d**\n- a consonant and y: try → tr**ied**\n- some short verbs double the last letter: stop → sto**pped**'),
      'The server stopped at 3 a.m.\nWe updated the app yesterday.',
      B('لا s في الماضي: She updated، وليس She updateds ولا She updates yesterday.', 'There is no s in the past: She updated, never "She updates yesterday".')),
    L(B('عشرة أفعال شاذة تكفي للبداية', 'Ten irregular verbs to start with'),
      B('أكثر الأفعال استخداماً لا تأخذ ed. احفظ هذه العشرة أولاً:\n\nis → **was** / are → **were**\nhave → **had**، do → **did**، go → **went**\nget → **got**، send → **sent**، find → **found**\nwrite → **wrote**، run → **ran**، break → **broke**', 'The most common verbs do not take ed. Learn these first:\n\nis → **was** / are → **were**\nhave → **had**, do → **did**, go → **went**\nget → **got**, send → **sent**, find → **found**\nwrite → **wrote**, run → **ran**, break → **broke**'),
      'I found the bug and sent a message.\nThe files were empty.',
      B('was للمفرد و were للجمع ومع you: The files were empty. وليس The files was.', 'was is for one, and were is for many and for you: The files were empty, not "The files was".')),
    L(B('النفي والسؤال: did تحمل الماضي', 'Negatives and questions: did carries the past'),
      B('- النفي: **didn\'t** + الفعل الأصلي: It didn\'t **work**.\n- السؤال: **Did** + الفاعل + الفعل الأصلي: Did you **save** it?\n- كلمة سؤال: When **did** it **start**?\n\nأما was و were فتنتقلان وحدهما: Was it slow? / It wasn\'t slow.', '- the negative: **didn\'t** + the base verb: It didn\'t **work**.\n- the question: **Did** + subject + base verb: Did you **save** it?\n- with a question word: When **did** it **start**?\n\nwas and were move alone: Was it slow? / It wasn\'t slow.'),
      "Did you find the file?\nNo, I didn't find it.\nWhen did the problem start?",
      B('"I didn\'t found it" و "Did you found it?" خطأ: الماضي موجود في did مرة واحدة.', '"I didn\'t found it" and "Did you found it?" are wrong. The past is already in did.')),
    L(B('متى حدث؟', 'When did it happen?'),
      B('كلمات تدل على وقت انتهى:\n- **yesterday**، **last** week / night / Sunday\n- two hours **ago**، three days **ago**\n- **in** 2025، **on** Monday، **at** 3 a.m.\n\nوللحكاية بالترتيب: **First** … **Then** … **After that** … **In the end** …', 'Words for a finished time:\n- **yesterday**, **last** week / night / Sunday\n- two hours **ago**, three days **ago**\n- **in** 2025, **on** Monday, **at** 3 a.m.\n\nTo tell a story in order: **First** … **Then** … **After that** … **In the end** …'),
      'The app stopped two hours ago.\nFirst, I read the logs. Then I found the error. In the end, I restarted the server.',
      B('ago تأتي بعد المدة: two days ago. وليس ago two days ولا before two days.', 'ago comes after the time: two days ago. Not "ago two days" and not "before two days".')),
    L(B('ثلاثة أصوات لـ ed', 'The three sounds of ed'),
      B('ed لا تُنطق «إد» إلا في حالة واحدة:\n- صوت **t** بعد k, p, s, sh, ch, f: check**ed**, fix**ed**, push**ed**\n- صوت **d** بعد الباقي: sav**ed**, call**ed**, deploy**ed**\n- مقطع زائد **«إد»** بعد t و d فقط: start**ed**, updat**ed**, need**ed**', 'You say ed as an extra part in one case only:\n- a **t** sound after k, p, s, sh, ch, f: check**ed**, fix**ed**, push**ed**\n- a **d** sound after the others: sav**ed**, call**ed**, deploy**ed**\n- an extra part **"id"** only after t and d: start**ed**, updat**ed**, need**ed**'),
      'fixed = "fixt"   saved = "savd"   started = "start-id"',
      B('"work-ed" بمقطعين خطأ شائع. قل workt بمقطع واحد.', '"work-ed" with two parts is a common mistake. Say it with one part: workt.'))
  ],
  practice: [
    P('اكتب الماضي: save, try, stop, send, find, go, have, break, write, are.', 'Write the past: save, try, stop, send, find, go, have, break, write, are.',
      'saved, tried, stopped, sent, found, went, had, broke, wrote, were', 'saved, tried, stopped, sent, found, went, had, broke, wrote, were'),
    P('اكتب 8 جمل عن أمس بترتيب ما حدث، فيها 4 أفعال شاذة على الأقل.', 'Write 8 sentences about yesterday, in order. Use 4 or more irregular verbs.',
      'كل فعل في الماضي، ولا فعل فيه s. ضع دائرة حول الأفعال الشاذة وتأكد منها في الجدول.', 'Every verb is in the past and none has an s. Circle the irregular verbs and check them in the table.'),
    P('حوّل كل جملة إلى نفي ثم إلى سؤال: She sent the report. / The page was slow. / They found the bug.', 'Make each one negative, then a question: She sent the report. / The page was slow. / They found the bug.',
      "She didn't send the report. Did she send the report? / The page wasn't slow. Was the page slow? / They didn't find the bug. Did they find the bug?", "She didn't send the report. Did she send the report? / The page wasn't slow. Was the page slow? / They didn't find the bug. Did they find the bug?"),
    P('اقرأ هذا السجل واكتبه جملاً بالماضي: `03:00 backup start` / `03:12 disk full` / `03:13 backup stop` / `08:00 Sara find the problem`', 'Read this log and write it as sentences in the past: `03:00 backup start` / `03:12 disk full` / `03:13 backup stop` / `08:00 Sara find the problem`',
      'The backup started at 3:00. The disk was full at 3:12. The backup stopped at 3:13. Sara found the problem at 8:00.', 'The backup started at 3:00. The disk was full at 3:12. The backup stopped at 3:13. Sara found the problem at 8:00.'),
    P('ضع كل فعل في مجموعة صوته: worked, called, added, pushed, opened, tested, fixed, needed.', 'Put each verb in its sound group: worked, called, added, pushed, opened, tested, fixed, needed.',
      'صوت t: worked, pushed, fixed. صوت d: called, opened. مقطع زائد: added, tested, needed.', 't: worked, pushed, fixed. d: called, opened. An extra part: added, tested, needed.'),
    P('احكِ بصوتك مشكلة حقيقية حللتها في دقيقة: متى بدأت؟ ماذا فعلت؟ ماذا حدث في النهاية؟', 'Record a one-minute story about a real problem you solved: when did it start, what did you do, and what happened in the end?',
      'تسمع First و Then و In the end، وكل الأفعال في الماضي.', 'You can hear First, Then and In the end, and all the verbs are in the past.')
  ],
  code: [
    { u: B('قصة مشكلة', 'The story of a problem'), p: 'The problem started ___ ago.\nFirst, I ___.\nThen I found ___.\nIn the end, I ___.' },
    { u: B('سؤال عما حدث', 'Ask what happened'), p: 'When did it ___?\nDid you ___?' }
  ],
  words: [
    W('past simple', 'الماضي البسيط', 'the verb form for finished actions', 'I worked is in the past simple.'),
    W('regular verb', 'فعل منتظم', 'a verb that takes ed in the past', 'Start is a regular verb.'),
    W('irregular verb', 'فعل شاذ', 'a verb with a special past form', 'Send is an irregular verb.'),
    W('yesterday', 'أمس', 'the day before today', 'I fixed it yesterday.'),
    W('ago', 'منذ، قبل الآن', 'before now', 'The app stopped two hours ago.'),
    W('in the end', 'في النهاية', 'finally, after everything', 'In the end, we found the bug.'),
    W('timestamp', 'وقت الحدث في السجل', 'the date and time written next to an event', 'Look at the timestamp of the error.'),
    W('happen', 'يحدث', 'to take place', 'What happened at 3 a.m.?')
  ],
  drills: [
    FIX("I didn't found the file.", ["I didn't find the file."], [B('أين الماضي في الجملة؟ كم مرة؟', 'Where is the past in this sentence? How many times?'), B('بعد didn\'t يعود الفعل إلى أصله.', "After didn't the verb goes back to its base form.")]),
    FIX('The files was empty.', ['The files were empty.'], [B('files مفرد أم جمع؟', 'Is files singular or plural?')], { spot: [SP('the file was', 'اترك files جمعاً وغيّر الفعل.', 'Keep files plural and change the verb.')] }),
    WRITE('اسأل: متى بدأت المشكلة؟ ابدأ بـ When واستخدم the problem و start.', 'Ask for the time when the problem started. Begin with When, and use the problem and start.', ['When did the problem start?'],
      [B('السؤال عن الماضي يحتاج إلى did.', 'A question about the past needs did.')], { spot: [SP('started', 'did تحمل الماضي، فالفعل يعود إلى أصله: start.', 'did carries the past, so the verb goes back to start.')] }),
    SAY('The server stopped two hours ago.'),
    FREE('اكتب قصة مشكلة حدثت أمس في 4 جمل على الأقل: متى بدأت؟ ماذا فعلت أولاً؟ ماذا وجدت؟ كيف انتهت؟ استخدم found، وكلمة وقت (yesterday أو ago أو last)، و First أو Then، و In the end.', 'Tell the story of a problem in 4 or more sentences: when did it start, what did you do first, what did you find, and how did it end? Use found, a time word (yesterday, ago or last), First or Then, and In the end.',
      'The app stopped yesterday at 3 p.m.\nFirst, I read the logs.\nThen I found an old password.\nIn the end, I changed the password and the app worked again.',
      [RU('\\bfound\\b', 'فيها `found`', 'It has `found`'), RU('\\b(yesterday|ago|last (night|week|month|sunday|monday|tuesday|wednesday|thursday|friday|saturday))\\b', 'فيها كلمة وقت للماضي', 'It has a time word for the past'), RU('\\b(first|then)\\b', 'فيها `First` أو `Then`', 'It has `First` or `Then`'), RU('\\bin the end\\b', 'فيها `In the end`', 'It has `In the end`'),
        SENT(4), RU("(didn't|did not|did (i|you|he|she|it|we|they)) (\\w+ed|found|sent|went|had|was|broke|wrote)\\b", 'لا فعل ماضٍ بعد didn\'t أو did', "No past form after didn't or did", { not: 1 })],
      ['The app stop yesterday. I read the logs. I find a problem. It works.', "The app stopped yesterday. First, I read the logs. I didn't found the error. In the end, I found it.", 'First, I found the problem. In the end, I fixed it.'],
      [B('القالب «قصة مشكلة» في قسم الكود فيه الجمل الأربع.', 'The pattern "The story of a problem" has the four sentences.')])
  ],
  read: [
    R('Perfect English Grammar — Past simple', 'https://www.perfect-english-grammar.com/past-simple.html', 'اقرأ الشرح وحل تمريناً واحداً على الأفعال الشاذة.', 'Read the explanation and do one exercise with irregular verbs.'),
    R('Cambridge Grammar — Past simple (I worked)', 'https://dictionary.cambridge.org/grammar/british-grammar/past-simple-i-worked', 'اقرأ جدول الإثبات والنفي والسؤال.', 'Read the table: positive, negative and question.'),
    R('Cambridge Grammar — Table of irregular verbs', 'https://dictionary.cambridge.org/grammar/british-grammar/table-of-irregular-verbs', 'لا تحفظ الجدول كله. ضع علامة على 10 أفعال تستخدمها في عملك.', 'Do not learn the whole table. Mark 10 verbs that you use at work.')
  ],
  challenge: B('افتح سجل عملك أو رسائلك أمس، واكتب عنها فقرة من 6 جمل بالماضي، ثم احكها من دون أن تنظر.', 'Open your messages or notes from yesterday and write 6 sentences about them in the past. Then tell the story without looking.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['She sent the file yesterday.', 'She sended the file yesterday.', 'She sends the file yesterday.', 'She did sent the file yesterday.'], B('send فعل شاذ وماضيه sent، ولا نضيف did في الجملة المثبتة العادية.', 'send is irregular: sent. In a normal positive sentence we do not add did.')),
    Q(B('Why ___ the backup fail last night?', 'Why ___ the backup fail last night?'), ['did', 'was', 'does', 'were'], B('last night وقت انتهى، و fail فعل عادي، فنسأل بـ did.', 'last night is finished, and fail is a normal verb, so we ask with did.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['We updated it three days ago.', 'We updated it ago three days.', 'We updated it before three days.', 'We update it three days ago.'], B('تأتي المدة أولاً ثم ago بعدها، والفعل في الماضي.', 'The time comes first, then ago, and the verb is in the past.')),
    Q(B('في أيّ فعل تسمع مقطعاً زائداً؟', 'In which verb do you hear an extra part?'), ['needed', 'saved', 'worked', 'pushed'], B('need ينتهي بصوت d، فتُنطق ed مقطعاً كاملاً: need-id.', 'need ends with a d sound, so ed is a full extra part: need-id.')),
    Q(B('سألك المدير: Was the page slow? ولم تكن بطيئة. تجيب:', 'Your manager asks: Was the page slow? It was fast. You answer:'), ["No, it wasn't.", "No, it didn't.", "No, it isn't.", "No, it weren't."], B('السؤال بدأ بـ Was، فالجواب القصير بـ wasn\'t لا بـ didn\'t.', "The question has Was, so the answer has wasn't.")),
    Q(B('في السجل: `03:12 disk full`. الجملة الصحيحة في تقريرك صباحاً:', 'The log says `03:12 disk full`. In the morning you write:'), ['The disk was full at 3:12.', 'The disk is full at 3:12.', 'The disk did full at 3:12.', 'The disk were full at 3:12.'], B('حدث وانتهى الليلة الماضية، والقرص واحد: was.', 'It happened last night, and there is one disk: was.')),
    T(B('اكتب ماضي try بكلمة واحدة.', 'Write the past of try in one word.'), ['tried'], B('قبل y حرف ساكن، فتتحول y إلى i ثم نضيف ed.', 'There is a consonant before y, so y becomes i and we add ed.')),
    T(B('أكمل بكلمة واحدة: I ___ not save the file. (في الماضي)', 'Complete with one word, in the past: I ___ not save the file.'), ['did'], B('النفي في الماضي: did not ثم الفعل الأصلي.', 'The past negative is did not and then the base verb.')),
    O(B('رتّب القصة:', 'Put the story in order:'), ['The app stopped at 9.', 'First, we read the logs.', 'Then we found the error.', 'In the end, we fixed it.'], B('الحدث، ثم أول خطوة، ثم ما وجدناه، ثم النهاية.', 'What happened, the first step, what we found, and the end.'))
  ]
};
