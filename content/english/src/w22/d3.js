const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('الإجازة والمرض وترك العمل', 'Leave, sick days and leaving a job'),
  goal: B('تطلب إجازة، وتبلغ عن مرضك في سطرين، وتتكلم عن الساعات الإضافية، وتنقل كلام غيرك، وتترك عملاً باحترام.', 'Ask for leave, say that you are sick in two lines, talk about extra hours, report what another person said, and leave a job with respect.'),
  learn: [
    L(B('اطلب إجازة', 'Ask for leave'),
      B("```\nHi Lina,\nI'd like to request annual leave from 10 to 14 March.\nOmar will cover for me, and I'll finish the report before I go.\nIs that OK with you?\nThanks,\nSara\n```\n\n- **annual leave**: إجازة سنوية مدفوعة. في أمريكا: vacation أو PTO.\n- **a day off**: يوم إجازة. **I'd like to take** Sunday **off**.\n- **cover for me**: يقوم بعملي أثناء غيابي.\n- **in advance**: مقدماً. Please ask two weeks **in advance**.\n- **a public holiday**: عطلة رسمية للجميع.\n\nأنت **on leave**: I'm **on leave** next week.", "```\nHi Lina,\nI'd like to request annual leave from 10 to 14 March.\nOmar will cover for me, and I'll finish the report before I go.\nIs that OK with you?\nThanks,\nSara\n```\n\n- **annual leave**: days in the year when you do not work, but you are paid. In the US: vacation or PTO.\n- **a day off**: one free day. **I'd like to take** Sunday **off**.\n- **cover for me**: do my work while I am away.\n- **in advance**: before the time. Please ask two weeks **in advance**.\n- **a public holiday**: a free day for the whole country.\n\nYou are **on leave**: I'm **on leave** next week."),
      "I'd like to request annual leave from 10 to 14 March.",
      B('✗ I want vacation. ✗ I will take a leave tomorrow. اطلب، ولا تخبرهم فقط.', '✗ I want vacation. ✗ I will take a leave tomorrow. Ask, and do not only tell them.')),
    L(B('أنا مريض اليوم', 'I am sick today'),
      B("سطران يكفيان، في أول الصباح:\n**Hi Lina, I'm not feeling well today, so I won't be able to work. I'll let you know tomorrow morning how I am. Omar has the notes for the client call.**\n\n- **I'm sick** (أمريكا) = **I'm ill** / **I'm not well** (بريطانيا).\n- **a sick day**: يوم مرضي. **sick leave**: إجازة مرضية.\n- **I have** a fever / a cold / a headache.\n- **I feel better** today.\n- ترد على مريض: **Get well soon!** / **I hope you feel better soon.**\n\nلا يلزمك أن تكتب تفاصيل مرضك. هذا شأنك.", "Two lines are enough, early in the morning:\n**Hi Lina, I'm not feeling well today, so I won't be able to work. I'll let you know tomorrow morning how I am. Omar has the notes for the client call.**\n\n- **I'm sick** (US) = **I'm ill** / **I'm not well** (UK).\n- **a sick day**: one day. **sick leave**: a longer time.\n- **I have** a fever / a cold / a headache.\n- **I feel better** today.\n- To a sick person: **Get well soon!** / **I hope you feel better soon.**\n\nYou do not have to write the details of your illness. They are private."),
      "I'm not feeling well today, so I won't be able to work.",
      B('✗ I have sick. ✓ I am sick. ✓ I have a cold.', '✗ I have sick. ✓ I am sick. ✓ I have a cold.')),
    L(B('الساعات الإضافية', 'Extra hours'),
      B("- **overtime**: ساعات فوق دوامك. We **worked overtime** last week.\n- **Is overtime paid?**\n- **Can I take the time back** as a day off?\n- **I can stay late today, but I can't** tomorrow.\n- **I have to leave at** five today.\n\nقل لا مع بديل:\n**I'm afraid I can't work this weekend. I could finish it on Monday morning.**\n\nو **have to** لما تفرضه الظروف أو غيرك، و **don't have to** يعني غير ضروري:\n- You **don't have to** answer emails at night. (ليس مطلوباً)\n- You **mustn't** share your password. (ممنوع)", "- **overtime**: hours after your normal day. We **worked overtime** last week.\n- **Is overtime paid?**\n- **Can I take the time back** as a day off?\n- **I can stay late today, but I can't** tomorrow.\n- **I have to leave at** five today.\n\nSay no, and offer something:\n**I'm afraid I can't work this weekend. I could finish it on Monday morning.**\n\nWe use **have to** when a rule or another person needs it, and **don't have to** when it is not needed:\n- You **don't have to** answer emails at night. (you can, but nobody needs it)\n- You **mustn't** share your password. (it is not allowed)"),
      "You don't have to answer emails at night.",
      B("don't have to ليست منعاً. المنع هو mustn't.", "don't have to does not mean that it is not allowed. For that, we say mustn't.")),
    L(B('انقل كلام غيرك', 'Report what somebody said'),
      B("نرجع خطوة إلى الماضي:\n\n| قال | نقلنا |\n|---|---|\n| I **am** busy. | She said she **was** busy. |\n| I **will** call. | She said she **would** call. |\n| I **can** help. | He said he **could** help. |\n| I **sent** it. | He said he **had sent** it. |\n\n**said** بلا شخص بعدها، و **told** معها شخص:\n- She **said** (that) she was ill.\n- She **told me** (that) she was ill.\n\nسؤال منقول: He **asked if** I was free. / He **asked when** I could start.\n\nما زال صحيحاً الآن؟ يمكن أن تبقي المضارع: She said the office **is** closed.", "We go one step into the past:\n\n| They said | We report |\n|---|---|\n| I **am** busy. | She said she **was** busy. |\n| I **will** call. | She said she **would** call. |\n| I **can** help. | He said he **could** help. |\n| I **sent** it. | He said he **had sent** it. |\n\nAfter **said** there is no person. After **told** there is one:\n- She **said** (that) she was ill.\n- She **told me** (that) she was ill.\n\nA question: He **asked if** I was free. / He **asked when** I could start.\n\nIs it still true now? You can keep the present: She said the office **is** closed."),
      'She told me she would call tomorrow.',
      B('✗ She said me. ✗ She told that. ✓ She told me. ✓ She said that.', '✗ She said me. ✗ She told that. ✓ She told me. ✓ She said that.')),
    L(B('اترك العمل باحترام', 'Leave a job with respect'),
      B("أخبر مديرك وجهاً لوجه أولاً، ثم اكتب:\n```\nDear Lina,\nI am writing to resign from my position as Junior Developer.\nMy last day will be 30 April, in line with my notice period.\nI will help with the handover.\nThank you for everything I have learned here.\nBest regards,\nSara\n```\n\n- القرار، وآخر يوم، وعرض المساعدة، وشكر.\n- لا شكوى، ولا أسباب طويلة. الرسالة تبقى في ملفك.\n- **handover**: أن تسلّم عملك لمن بعدك.\n- **resign** تترك أنت. **be laid off**: يستغنون عنك لأسباب العمل. **be fired**: يطردونك بسبب خطأ.", "Tell your manager face to face first. Then write:\n```\nDear Lina,\nI am writing to resign from my position as Junior Developer.\nMy last day will be 30 April, in line with my notice period.\nI will help with the handover.\nThank you for everything I have learned here.\nBest regards,\nSara\n```\n\n- The decision, the last day, an offer to help, and thanks.\n- No complaints and no long reasons. The letter stays in your file.\n- **handover**: you give your work to the next person.\n- **resign**: you leave. **be laid off**: the company has no work for you. **be fired**: they send you away because of something that you did."),
      'My last day will be 30 April, in line with my notice period.',
      B('لا تستقل قبل أن توقّع العقد الجديد.', 'Do not resign before you have signed the new contract.'))
  ],
  practice: [
    P('اكتب طلب إجازة لثلاثة أيام: التواريخ، ومن يغطي عملك، وماذا تنهي قبلها، وسؤال.', 'Write a request for three days of leave: the dates, who covers for you, what you finish before, and a question.',
      "فيه I'd like to request، و cover for me، وسؤال في الآخر.", "It has I'd like to request, cover for me, and a question at the end."),
    P('أنت مريض وعندك اجتماع اليوم. اكتب سطرين.', 'You are sick, and you have a meeting today. Write two lines.',
      "مثل: I'm not feeling well today, so I won't be able to work. Could Omar take the 11 o'clock call?", "Like: I'm not feeling well today, so I won't be able to work. Could Omar take the 11 o'clock call?"),
    P("don't have to أم mustn't: You ___ wear a tie. (اختياري) / You ___ open this link. (خطر)", "don't have to or mustn't: You ___ wear a tie. (you choose) / You ___ open this link. (danger)",
      "don't have to / mustn't", "don't have to / mustn't"),
    P('انقل: Omar: I am ill. / Lina: I will send the file. / Mona: Can you help me?', 'Report: Omar: I am ill. / Lina: I will send the file. / Mona: Can you help me?',
      'Omar said he was ill. / Lina said she would send the file. / Mona asked if I could help her.', 'Omar said he was ill. / Lina said she would send the file. / Mona asked if I could help her.'),
    P('قل لا لعمل يوم الجمعة، واعرض بديلاً.', 'Say no to work on Friday, and offer something else.',
      "مثل: I'm afraid I can't work on Friday. I could start early on Sunday.", "Like: I'm afraid I can't work on Friday. I could start early on Sunday."),
    P('اكتب رسالة استقالة من خمس جمل من وظيفة متخيَّلة، بلا أيّ شكوى.', 'Write a letter of five sentences to resign from an imagined job, with no complaint at all.',
      'القرار، وآخر يوم، و handover، وشكر.', 'The decision, the last day, the handover, and thanks.')
  ],
  code: [
    { u: B('طلب إجازة', 'A request for leave'), p: "Hi ___ ,\nI'd like to request annual leave from ___ to ___ .\n___ will cover for me, and I'll finish ___ before I go.\nIs that OK with you?" },
    { u: B('استقالة', 'A letter to resign'), p: 'Dear ___ ,\nI am writing to resign from my position as ___ .\nMy last day will be ___ , in line with my notice period.\nI will help with the handover.\nThank you for ___ .\nBest regards,\n___' }
  ],
  words: [
    W('annual leave', 'إجازة سنوية', 'free days that you get paid for each year', 'I have ten days of annual leave left.'),
    W('sick leave', 'إجازة مرضية', 'time away from work because you are ill', 'He is on sick leave until Thursday.'),
    W('day off', 'يوم إجازة', 'one day when you do not work', 'Friday is my day off.'),
    W('cover for', 'يقوم بعمل غيره أثناء غيابه', 'to do the work of a person who is away', 'Could you cover for me on Monday?'),
    W('in advance', 'مقدماً', 'before the time', 'Please tell us two weeks in advance.'),
    W('overtime', 'ساعات عمل إضافية', 'hours after your normal day', 'We worked overtime before the launch.'),
    W('resign', 'يستقيل', 'to tell your company that you leave', 'She resigned in April.'),
    W('handover', 'تسليم العمل', 'giving your work to the next person', 'The handover took a week.')
  ],
  drills: [
    SAY("I'm not feeling well today, so I won't be able to work."),
    HEAR('اضغط **استمع**. زميل ترك رسالة. اكتب: ماذا به، ومتى يعود، ومن يقوم بعمله.', 'Press **Listen**. A colleague leaves a message. Write what is wrong, when he comes back, and who does his work.',
      'Hi, this is Adam. I have a bad cold, so I am staying at home. I will be back on Wednesday. Mona will cover for me.',
      'He has a cold. He is back on Wednesday. Mona covers for him.',
      [RU('\\bcold\\b', 'ماذا به', 'what is wrong'), RU('\\bwednesday\\b', 'يوم العودة', 'the day when he comes back'), RU('\\bmona\\b', 'من يقوم بعمله', 'who does his work')],
      ['He has a cold. Back on Tuesday. Mona.', 'He is on holiday until Wednesday.'],
      [B('back on: يوم العودة.', 'back on: the day when he comes back.')]),
    FIX('She said me that she was ill.', ['She told me that she was ill.', 'She said that she was ill.', 'She told me she was ill.'], [B('مع الشخص نستعمل فعلاً آخر.', 'With a person, we use a different verb.')]),
    FIX('He said he will call yesterday.', ['He said he would call yesterday.', 'He said yesterday he would call.', 'He said yesterday that he would call.'], [B('will ترجع خطوة إلى الماضي.', 'will goes one step into the past.')]),
    FREE('اكتب إلى مديرتك Lina: تطلب إجازة من 10 إلى 14 مارس، وتذكر من يغطي عملك، وتنهي بسؤال.', 'Write to your manager Lina: ask for leave from 10 to 14 March, say who covers for you, and finish with a question.',
      "Hi Lina, I'd like to request annual leave from 10 to 14 March. Omar will cover for me, and I'll finish the report before I go. Is that OK with you?",
      [RU('\\b(annual leave|leave|days? off|vacation|holiday|time off)\\b', 'كلمة الإجازة', 'a word for leave'), RU('\\b10\\b', 'أول يوم', 'the first day'), RU('\\b14\\b', 'آخر يوم', 'the last day'), RU('\\bcover', 'من يغطي عملك: cover for me', 'who covers for you: cover for me'), RU("\\b(I'd like|I would like|could I|may I|can I)\\b", 'طلب مهذب', 'a polite request'), RU('\\?', 'سؤال في الآخر', 'a question at the end'), RU('\\bI want\\b', 'بلا I want', 'no I want', { not: 1 })],
      ['Hi Lina, I want leave from 10 to 14 March. Omar will cover.', "Hi Lina, I'd like to take leave in March. OK?"],
      [B('التاريخان، ثم من يقوم بعملك، ثم Is that OK with you?', 'The two dates, then who does your work, and then Is that OK with you?')])
  ],
  read: [
    R('Cambridge Grammar — Reported speech', 'https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech', 'اقرأ reporting statements و reporting questions.', 'Read reporting statements, and reporting questions.'),
    R('Cambridge Grammar — Have got to and have to', 'https://dictionary.cambridge.org/grammar/british-grammar/have-got-to', 'اقرأ Obligation، وانتبه إلى معنى النفي.', 'Read Obligation, and look at what the negative means.'),
    R('Acas — Holiday, sickness and leave', 'https://www.acas.org.uk/holiday-sickness-leave', 'موقع بريطاني عن حقوق العمل. اقرأ العناوين للكلمات، فالقواعد في بلدك مختلفة.', 'A UK site about rights at work. Read the headings for the words: the rules in your country are different.')
  ],
  challenge: B('اكتب خمس رسائل قصيرة لا تزيد كل واحدة على 40 كلمة: طلب إجازة، ويوم مرضي، ورفض عمل إضافي مع بديل، ورد على زميل مريض، ورسالة تنقل فيها كلام مديرك لزميل كان غائباً.', 'Write five short messages, each under 40 words: a request for leave, a sick day, a no to overtime with another offer, a reply to a sick colleague, and a message that tells an absent colleague what your manager said.'),
  quiz: [
    Q(B('Could you ___ for me while I am away?', 'Could you ___ for me while I am away?'), ['cover', 'resign', 'request', 'leave'], B('cover for me: تقوم بعملي حتى أعود من الإجازة.', 'cover for me is to do my work until I come back.')),
    Q(B("You don't have to come on Friday. تعني:", "You don't have to come on Friday. It means:"), [B('الحضور اختياري', 'you can choose'), B('الحضور ممنوع', 'it is not allowed'), B('يجب أن تحضر', 'you must come'), B('حضرت يوم الجمعة', 'you came on Friday')], B("don't have to ليس ضرورياً، أما المنع فهو mustn't.", "don't have to is not needed. For something that is not allowed, we say mustn't.")),
    Q(B('Lina ___ me the office was closed.', 'Lina ___ me the office was closed.'), ['told', 'said', 'spoke', 'asked'], B('بعد told يأتي الشخص مباشرة، ولا يأتي بعد said.', 'A person comes right after told, and not after said.')),
    Q(B('Omar: I will send it. نقلها:', 'Omar: I will send it. We report:'), ['Omar said he would send it.', 'Omar said he will sent it.', 'Omar told he would send it.', 'Omar said me he would send it.'], B('will تصير would، و said تأتي بلا شخص بعدها.', 'will becomes would, and there is no person after said.')),
    Q(B('رسالة مرض جيدة:', 'A good message for a sick day is:'), ["I'm not well today, so I can't work. Omar has the notes.", 'I have sick.', 'I will not come.', 'A page with every detail of your stomach.'], B('السبب باختصار، ومن عنده العمل، بلا تفاصيل طبية.', 'It has a short reason and who has the work, with no medical details.')),
    Q(B('في رسالة الاستقالة لا نكتب:', 'In a letter to resign, we do not write:'), [B('شكاوى من الزملاء', 'complaints about colleagues'), B('آخر يوم عمل', 'the last day'), B('شكراً', 'thanks'), B('عرض المساعدة', 'an offer to help')], B('الرسالة تبقى في ملفك، وقد تحتاج توصية منهم يوماً.', 'The letter stays in your file, and you may need a reference one day.')),
    T(B('أكمل بكلمة واحدة: Please ask for leave two weeks in ___ .', 'Complete with one word: Please ask for leave two weeks in ___ .'), ['advance'], B('in advance معناها مقدماً، أي قبل الموعد بوقت.', 'in advance means before the time.')),
    T(B('أكمل بكلمة واحدة: He asked ___ I was free. (هل)', 'Complete with one word: He asked ___ I was free. (a yes or no question)'), ['if', 'whether'], B('سؤال جوابه نعم أو لا، فننقله بـ if أو whether.', 'It is a yes or no question, so we report it with if or whether.')),
    O(B('رتّب الاستقالة:', 'Put the letter in order:'), ['I am writing to resign from my position.', 'My last day will be 30 April.', 'I will help with the handover.', 'Thank you for everything.'], B('القرار، ثم آخر يوم، ثم عرض المساعدة، ثم الشكر.', 'The decision, the last day, the help, and then thanks.'))
  ]
};
