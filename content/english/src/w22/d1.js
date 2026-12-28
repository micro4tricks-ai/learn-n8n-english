const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('عرض العمل', 'The job offer'),
  goal: B('تقرأ عرض العمل وتفهم كل بند فيه، وتسأل عما ينقصه، وتطلب تحسيناً بأدب، ثم تقبل أو ترفض كتابةً.', 'Read a job offer and understand each part, ask about what is missing, ask politely for something better, and then accept or refuse in writing.'),
  learn: [
    L(B('ماذا في العرض؟', 'What is in an offer?'),
      B("| الكلمة | المعنى |\n|---|---|\n| **salary** | الراتب، وقد يُكتب لسنة أو لشهر |\n| **benefits** | مزايا: تأمين صحي، تدريب، سكن |\n| **probation** | فترة تجربة في البداية |\n| **notice period** | مدة الإشعار قبل ترك العمل |\n| **working hours** | ساعات العمل |\n| **start date** | يوم البداية |\n\nاقرأ جملة الراتب مرتين:\n- $24,000 **a year** / **per year**\n- $2,000 **a month**\n- **before tax**: قبل الخصومات. **after tax**: ما يصل إليك.\n\nبند غير واضح؟ اسأل قبل أن توقّع، لا بعده.", "| Word | Meaning |\n|---|---|\n| **salary** | your pay, for a year or for a month |\n| **benefits** | extra things: health insurance, training, housing |\n| **probation** | a test period at the start |\n| **notice period** | the time between saying that you leave and leaving |\n| **working hours** | when you work |\n| **start date** | your first day |\n\nRead the salary line twice:\n- $24,000 **a year** / **per year**\n- $2,000 **a month**\n- **before tax**: before money is taken out. **after tax**: what you really get.\n\nIs one part not clear? Ask before you sign, and not after."),
      'Is that before or after tax?',
      B('عرض شفوي ليس عرضاً بعد. لا تترك عملك الحالي قبل أن يصلك العرض مكتوباً.', 'An offer by phone is not an offer yet. Do not leave your present job before you have it in writing.')),
    L(B('الرد الأول: اشكر واطلب وقتاً', 'The first reply: thank them, and ask for time'),
      B("لا تقل نعم في الدقيقة الأولى:\n- **Thank you for the offer. I'm really happy to hear that.**\n- **Could you send me** the details **in writing**?\n- **Could I have** two days **to think about it**?\n- **When do you need** my answer **by**?\n\nطلب يومين أو ثلاثة أمر عادي. لكن اذكر يوماً محدداً، والتزم به:\n**I'll get back to you by Thursday.**", "Do not say yes in the first minute:\n- **Thank you for the offer. I'm really happy to hear that.**\n- **Could you send me** the details **in writing**?\n- **Could I have** two days **to think about it**?\n- **When do you need** my answer **by**?\n\nIt is normal to ask for two or three days. But name a day, and keep it:\n**I'll get back to you by Thursday.**"),
      'Could I have two days to think about it?',
      B('✗ I must think. ✗ Wait me. ✓ Could I have two days to think about it?', '✗ I must think. ✗ Wait me. ✓ Could I have two days to think about it?')),
    L(B('اطلب أكثر بأدب', 'Ask for more, politely'),
      B("أربع خطوات في رسالة واحدة:\n1. فرح: **I'm excited about** the role.\n2. طلب: **I was hoping for** $2,300 a month.\n3. سبب: **Based on** the tasks and my projects, …\n4. باب مفتوح: **Is there any flexibility on** the salary?\n\nنقول **I was hoping for**، لا I want: الماضي هنا يجعل الطلب ألطف، والمعنى الآن.\n\nقالوا لا في الراتب؟ اسأل عن غيره:\n- **Would it be possible to** work from home two days a week?\n- **Could we look at the salary again after** six months?\n\nاطلب مرة واحدة أو مرتين، ثم قرّر.", "Four steps in one message:\n1. You are happy: **I'm excited about** the role.\n2. What you ask for: **I was hoping for** $2,300 a month.\n3. The reason: **Based on** the tasks and my projects, …\n4. An open door: **Is there any flexibility on** the salary?\n\nWe say **I was hoping for**, and not I want. The past form makes it softer, but the meaning is now.\n\nThey say no to more money? Ask about something else:\n- **Would it be possible to** work from home two days a week?\n- **Could we look at the salary again after** six months?\n\nAsk once or twice, and then decide."),
      'Is there any flexibility on the salary?',
      B('لا تقل إن عندك عرضاً آخر إن لم يكن حقيقياً. قد يقولون: مبروك، خذه.', 'Do not say that you have another offer if it is not true. They may answer: Good for you, take it.')),
    L(B('إن وإلا: if و unless', 'if and unless'),
      B("في الاتفاقات نتكلم عن شروط:\n- **If** you **accept**, we **will send** the contract today.\n- **If** I **get** the contract by Sunday, I **can start** in March.\n\nبعد If مضارع، لا will.\n\n**unless** = if … not:\n- I can't start in March **unless** I get the contract this week.\n  = **if** I **don't** get it this week.\n\n✗ unless I don't get it (نفي مرتين)\n✓ unless I get it\n\nو **as long as** = بشرط أن: I'm happy to start early **as long as** it's in the contract.", "When we agree on something, we talk about conditions:\n- **If** you **accept**, we **will send** the contract today.\n- **If** I **get** the contract by Sunday, I **can start** in March.\n\nAfter If we use the present, and not will.\n\n**unless** = if … not:\n- I can't start in March **unless** I get the contract this week.\n  = **if** I **don't** get it this week.\n\n✗ unless I don't get it (this is negative two times)\n✓ unless I get it\n\n**as long as** = only if: I'm happy to start early **as long as** it's in the contract."),
      "I can't start in March unless I get the contract this week.",
      B('✗ If you will send it, I will sign. ✓ If you send it, I will sign.', '✗ If you will send it, I will sign. ✓ If you send it, I will sign.')),
    L(B('اقبل أو ارفض كتابةً', 'Accept or refuse in writing'),
      B("**قبول**:\n```\nHi Lina,\nThank you. I'm happy to accept the offer.\nJust to confirm: $2,200 a month before tax,\nstarting on 1 March, with two days a week at home.\nPlease send me the contract to sign.\nBest regards,\nSara\n```\nتكرار الأرقام يحميك: إن كان هناك خطأ، ظهر الآن.\n\n**رفض**:\nThank you for the offer and for your time. **After careful thought, I've decided not to accept it.** I hope we can work together in the future.\n\nجملتان تكفيان. لا يلزمك أن تشرح السبب.", "**Yes**:\n```\nHi Lina,\nThank you. I'm happy to accept the offer.\nJust to confirm: $2,200 a month before tax,\nstarting on 1 March, with two days a week at home.\nPlease send me the contract to sign.\nBest regards,\nSara\n```\nWhen you repeat the numbers, you are safe: a mistake shows up now.\n\n**No**:\nThank you for the offer and for your time. **After careful thought, I've decided not to accept it.** I hope we can work together in the future.\n\nTwo sentences are enough. You do not have to give the reason."),
      "I'm happy to accept the offer.",
      B('كل ما اتفقتم عليه شفوياً يجب أن يكون في العقد. اسأل: Could you add that to the contract?', 'Everything that you agreed on by voice must be in the contract. Ask: Could you add that to the contract?'))
  ],
  practice: [
    P('اقرأ: $18,000 a year before tax. كم في الشهر قبل الضريبة؟ وماذا تسأل؟', 'Read: $18,000 a year before tax. How much is it a month before tax? What do you ask?',
      '$1,500 في الشهر قبل الضريبة. والسؤال: How much is that after tax?', 'It is $1,500 a month before tax. You ask: How much is that after tax?'),
    P('اتصلوا بك بعرض. اكتب ثلاث جمل: شكر، وطلب التفاصيل كتابةً، ويوم الرد.', 'They call you with an offer. Write three sentences: thanks, the details in writing, and the day of your answer.',
      "مثل: Thank you, I'm really happy to hear that. Could you send me the details in writing? I'll get back to you by Thursday.", "Like: Thank you, I'm really happy to hear that. Could you send me the details in writing? I'll get back to you by Thursday."),
    P('حوّل إلى أدب: I want more money.', 'Make it polite: I want more money.',
      "I was hoping for … a month. Is there any flexibility on the salary?", "I was hoping for … a month. Is there any flexibility on the salary?"),
    P('أعد الجملة بـ unless: If you don’t sign by Friday, the offer ends.', 'Say it with unless: If you don’t sign by Friday, the offer ends.',
      'Unless you sign by Friday, the offer ends.', 'Unless you sign by Friday, the offer ends.'),
    P('اكتب رسالة قبول فيها الراتب، ويوم البداية، وشيء اتفقتم عليه شفوياً.', 'Write a message that accepts an offer, with the pay, the first day, and one thing that you agreed on by voice.',
      'تبدأ بـ I’m happy to accept، وفيها Just to confirm والأرقام.', 'It has I’m happy to accept, and Just to confirm with the numbers.'),
    P('اكتب خمسة أسئلة عن عرض لا يذكر إلا الراتب.', 'An offer gives only the salary. Write five questions about it.',
      'عن: ساعات العمل، والإجازة، والتأمين، وفترة التجربة، ومدة الإشعار.', 'About: the hours, the holidays, the insurance, the probation and the notice period.')
  ],
  code: [
    { u: B('طلب تحسين العرض', 'Ask for a better offer'), p: "Hi ___ ,\nThank you for the offer. I'm excited about ___ .\nI was hoping for ___ . Based on ___ , I think this is fair.\nIs there any flexibility on ___ ?\nBest regards,\n___" },
    { u: B('قبول العرض', 'Accept the offer'), p: "Hi ___ ,\nThank you. I'm happy to accept the offer.\nJust to confirm: ___ (pay), starting on ___ (day), with ___ .\nPlease send me the contract to sign.\nBest regards,\n___" }
  ],
  words: [
    W('job offer', 'عرض عمل', 'when a company asks you to work for it', 'She got a job offer yesterday.'),
    W('benefits', 'مزايا الوظيفة', 'good things from a job, not only the pay', 'The benefits include health insurance.'),
    W('start date', 'يوم بداية العمل', 'your first day in a job', 'My start date is 1 March.'),
    W('probation', 'فترة تجربة', 'a test period at the start of a job', 'Probation is three months.'),
    W('health insurance', 'تأمين صحي', 'a plan that pays for your doctor', 'The job comes with health insurance.'),
    W('flexibility', 'مرونة', 'being able to change', 'Is there any flexibility on the hours?'),
    W('relocate', 'ينتقل للعيش في مكان آخر', 'to move to another city or country', 'I am ready to relocate.'),
    W('promotion', 'ترقية', 'a better job in the same company', 'He got a promotion after a year.')
  ],
  drills: [
    SAY('Is there any flexibility on the salary?'),
    HEAR('اضغط **استمع**. شركة تعرض عليك وظيفة. اكتب الراتب الشهري، ويوم البداية، ومدة فترة التجربة.', 'Press **Listen**. A company offers you a job. Write the pay for a month, the first day, and how long the probation is.',
      'We would like to offer you the job. The salary is two thousand dollars a month. You start on the first of March. The probation is three months.',
      '$2,000 a month, 1 March, three months',
      [RU('\\b2,?000\\b|\\btwo thousand\\b', 'الراتب', 'the pay'), RU('\\b(1(st)? (of )?march|march (the )?(1(st)?|first)|(the )?first of march)\\b', 'يوم البداية', 'the first day'), RU('\\b(3|three)[ -]months?\\b', 'مدة التجربة', 'how long the probation is')],
      ['$3,000 a month, 1 March, three months', '$2,000, 1 May, two months'],
      [B('اسمع الجمل بالترتيب: الراتب، ثم اليوم، ثم المدة.', 'The sentences come in this order: the pay, the day, the length.')]),
    FIX('If you will send the contract, I will sign it.', ['If you send the contract, I will sign it.', "If you send the contract, I'll sign it."], [B('أيّ زمن بعد If؟', 'Which tense comes after If?')]),
    FIX("I can't start unless I don't get the contract.", ["I can't start unless I get the contract.", "I can't start if I don't get the contract.", 'I cannot start unless I get the contract.'], [B('كلمة unless فيها نفي.', 'The word unless is already negative.')]),
    FREE('العرض 2000 دولار في الشهر، وأنت تريد 2300. اكتب رسالة إلى Lina: شكر، وحماس، وطلب بـ I was hoping for، وسبب، وسؤال مفتوح.', 'The offer is $2,000 a month, and you would like $2,300. Write to Lina: thanks, interest, your request with I was hoping for, a reason, and an open question.',
      "Hi Lina, thank you for the offer. I'm excited about the role. I was hoping for $2,300 a month. Based on the tasks and my projects, I think this is fair. Is there any flexibility on the salary?",
      [RU('\\b(thank you|thanks)\\b', 'الشكر', 'thanks'), RU('\\b(excited|happy|interested|glad|love)\\b', 'حماسك للوظيفة', 'your interest in the role'), RU('\\b(was|were) hoping (for|to)\\b', 'الطلب: I was hoping for', 'the request: I was hoping for'), RU('\\b2,?300\\b', 'الرقم الذي تريده', 'the number that you would like'), RU('\\b(based on|because|since|as I)\\b', 'السبب: Based on أو because', 'the reason: Based on or because'), RU('\\?', 'سؤال مفتوح', 'an open question'), RU('\\bI want\\b', 'بلا I want', 'no I want', { not: 1 })],
      ['Hi Lina, I want $2,300 or I will not come.', 'Thank you. I was hoping for $2,300. I am happy.'],
      [B('السؤال في الآخر يترك الباب مفتوحاً: Is there any flexibility on …?', 'A question at the end keeps the door open: Is there any flexibility on …?')])
  ],
  read: [
    R('GOV.UK — Employment contracts', 'https://www.gov.uk/employment-contracts-and-conditions', 'مثال من بريطانيا على ما يكون في العقد. قانون بلدك مختلف، فتعلّم الكلمات فقط.', 'An example from the UK of what a contract has. The law in your country is different, so read it for the words.'),
    R('GOV.UK — Understanding your pay', 'https://www.gov.uk/understanding-your-pay', 'كلمات الراتب والخصومات من صفحة رسمية بريطانية.', 'Words about pay and what is taken out of it, from an official UK page.'),
    R('Cambridge Grammar — Unless', 'https://dictionary.cambridge.org/grammar/british-grammar/unless', 'اقرأ Unless and if … not، ثم Typical errors.', 'Read Unless and if … not, and then Typical errors.')
  ],
  challenge: B('مكالمة تفاوض من ثلاث دقائق مع صديق أو ذكاء اصطناعي: هو يعرض راتباً أقل مما تريد. اطلب، واذكر السبب، ثم اطلب شيئاً غير المال، ثم اختم بيوم الرد. سجّلها، وعدّ كم مرة قلت I want.', 'A call of three minutes with a friend or an AI: they offer less than you would like. Ask, give the reason, ask for something that is not money, and finish with the day of your answer. Record it, and count how many times you said I want.'),
  quiz: [
    Q(B('الأشهر الأولى التي يجرّبك فيها صاحب العمل:', 'The first months, when the company sees if you fit, are:'), ['probation', 'promotion', 'a notice period', 'an internship fee'], B('probation فترة تجربة، أما promotion فهي ترقية.', 'probation is a test period. A promotion is a better job.')),
    Q(B('عرض وصل بالهاتف. أول ما تطلبه:', 'An offer comes by phone. First, you ask for:'), ['the details in writing', 'a promotion', 'a taxi', 'nothing, and you leave your job today'], B('الكتابة تحمي الطرفين، والكلام في الهاتف يُنسى أو يتغيّر.', 'Writing keeps both sides safe. People forget what was said by phone.')),
    Q(B('ألطف طلب:', 'The softest request is:'), ['I was hoping for $2,300 a month.', 'I want $2,300.', 'Give me $2,300 or I leave.', '$2,300.'], B('صيغة الماضي المستمر تلطّف الطلب، مع أن المعنى هو الآن.', 'The past form makes it softer, but the meaning is now.')),
    Q(B('If you ___ today, we will send the contract tomorrow.', 'If you ___ today, we will send the contract tomorrow.'), ['accept', 'will accept', 'accepted to', 'accepting'], B('بعد If في الشرط الحقيقي نستعمل المضارع البسيط، لا will.', 'After If, for a real condition, we use the present and not will.')),
    Q(B("I can't start ___ I get the contract.", "I can't start ___ I get the contract."), ['unless', 'as long as', 'because', 'so that'], B('unless تعني إلا إذا، ففيها معنى النفي من غير not.', 'unless means if not: no contract, no start.')),
    Q(B('$24,000 a year before tax. الذي يصلك في الشهر:', '$24,000 a year before tax. What you get each month is:'), [B('أقل من 2000 إن كانت هناك خصومات', 'less than $2,000, if money is taken out'), B('2000 دائماً', 'always $2,000'), B('24000', '$24,000'), B('أكثر من 2000', 'more than $2,000')], B('24000 على 12 تساوي 2000، ثم تُخصم الضريبة إن وُجدت.', '24,000 divided by 12 is 2,000, and then tax may be taken out.')),
    T(B('أكمل بكلمة واحدة: Is there any flexibility ___ the start date?', 'Complete with one word: Is there any flexibility ___ the start date?'), ['on', 'with', 'in', 'about'], B('الأشهر flexibility on، ثم الشيء الذي تريد أن يتغيّر.', 'The most common is flexibility on, and then the thing that you would like to change.')),
    T(B("أكمل بكلمة واحدة: I'm happy to ___ the offer. (أقول نعم)", "Complete with one word: I'm happy to ___ the offer. (I say yes)"), ['accept', 'take'], B('accept معناها أقبل، والاسم المكتوب للعرض هو offer.', 'accept is to say yes to something that people offer you.')),
    O(B('رتّب رسالة التفاوض:', 'Put the message in order:'), ['Thank you for the offer.', 'I was hoping for $2,300 a month.', 'Based on the tasks, I think this is fair.', 'Is there any flexibility?'], B('شكر، ثم طلب، ثم سبب، ثم سؤال يترك الباب مفتوحاً.', 'Thanks, the request, the reason, and an open question.'))
  ]
};
