const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('التفاوض: شيء مقابل شيء', 'Negotiating: something for something'),
  goal: B('ترد على طلب خصم بهدوء، وتعرض خيارين، ولا تعطي شيئاً بلا مقابل، وتنهي النقاش باتفاق واضح.', 'Answer a request for a discount in a calm way, offer two options, get something back for everything you give, and finish with a clear agreement.'),
  learn: [
    L(B('الجملة الأولى بعد طلب الخصم', 'The first sentence after a discount request'),
      B("العميل: Your price is too high.\n\nلا توافق فوراً، ولا تدافع. اسأل أولاً:\n- **I understand.** What budget do you have in mind?\n- **Which part** is the most important for you?\n- **What are you comparing it with?**\n\nقد يكون السبب ميزانية محددة، أو عرضاً آخر، أو جزءاً لا يحتاج إليه. ولكل سبب رد مختلف.\n\n**have in mind** تعني: تفكر فيه. وهي ألطف من How much can you pay?", "The client: Your price is too high.\n\nDo not say yes at once, and do not defend the price. Ask first:\n- **I understand.** What budget do you have in mind?\n- **Which part** is the most important for you?\n- **What are you comparing it with?**\n\nThe reason may be a fixed budget, another offer, or a part that they do not need. Each reason has a different answer.\n\n**have in mind** means to be thinking of. It is softer than How much can you pay?"),
      'I understand. What budget do you have in mind?',
      B('✗ OK, 20% off! خصم فوري بلا سؤال يقول إن السعر الأول لم يكن حقيقياً.', '✗ OK, 20% off! A quick discount with no question says that your first price was not real.')),
    L(B('If you can …, we can …', 'If you can …, we can …'),
      B("كل تنازل له مقابل، وتحمله جملة if:\n- **If you pay** for a full year, **we can take** 10% off.\n- **If we remove** the reports, **we can do it** for $900.\n- **If you send** the data by Sunday, **we can finish** a week earlier.\n\nبعد if مضارع، وفي النصف الثاني can أو will.\n\n**العرض الأخف** يستخدم الماضي و could (الأسبوع 14):\n- **If we removed** the reports, **we could do it** for $900.\n\nالأولى عرض حقيقي تستطيع أن توقّع عليه، والثانية فكرة تجرّبها.", "Everything that you give has a price, and an if sentence carries it:\n- **If you pay** for a full year, **we can take** 10% off.\n- **If we remove** the reports, **we can do it** for $900.\n- **If you send** the data by Sunday, **we can finish** a week earlier.\n\nThe present goes after if, and the second half has can or will.\n\n**A softer offer** uses the past and could (week 14):\n- **If we removed** the reports, **we could do it** for $900.\n\nThe first is a real offer that you can sign, and the second is an idea that you try."),
      'If you pay for a full year, we can take 10% off.',
      B('✗ If you will pay for a year. لا نضع will بعد if في هذا القالب.', '✗ If you will pay for a year. We do not put will after if in this pattern.')),
    L(B('عبارات التفاوض', 'Phrases for negotiating'),
      B("**تقترح**:\n- **Would you be open to** a smaller first version?\n- **What if we** started with one shop?\n- **How about** two payments?\n\n**تضع حداً**:\n- **That's a bit above** our budget.\n- **I'm afraid $900 is the lowest** we can go.\n\n**تقترب من الاتفاق**:\n- **Let's meet in the middle**: $1,000.\n- **That works for us.**\n- **We have a deal.**\n\nبعد **Would you be open to** يأتي اسم أو ing: open to **paying** monthly. لأن to هنا حرف جر.", "**You suggest**:\n- **Would you be open to** a smaller first version?\n- **What if we** started with one shop?\n- **How about** two payments?\n\n**You set a limit**:\n- **That's a bit above** our budget.\n- **I'm afraid $900 is the lowest** we can go.\n\n**You get close to an agreement**:\n- **Let's meet in the middle**: $1,000.\n- **That works for us.**\n- **We have a deal.**\n\nAfter **Would you be open to** we use a noun or ing: open to **paying** monthly. The word to is a preposition here."),
      'Would you be open to paying in two parts?',
      B("Let's meet in the middle ليست دائماً عادلة: من بدأ برقم بعيد يربح منها. قلها عندما يناسبك الرقم.", "Let's meet in the middle is not always fair: the side that started far away wins. Say it only if the number works for you.")),
    L(B('worth و afford و enough', 'worth, afford and enough'),
      B("- **It's worth it**: الفائدة أكبر من الثمن. The guide **is worth reading**.\n- **We can't afford it**: ليس معنا المال الكافي. We can't **afford to wait**.\n- **We don't have enough time.** (enough قبل الاسم)\n- The plan isn't **big enough**. (enough بعد الصفة)\n\nلتشرح القيمة اربط السعر برقم من العميل: Your team spends two hours a day on this. **At that rate, it pays for itself in** three months.\n\nلا تقل هذا إلا بعد أن تحسبه معه.", "- **It's worth it**: you get more than you pay. The guide **is worth reading**.\n- **We can't afford it**: we do not have the money. We can't **afford to wait**.\n- **We don't have enough time.** (enough before a noun)\n- The plan isn't **big enough**. (enough after an adjective)\n\nTo explain the value, join the price to a number from the client: Your team spends two hours a day on this. **At that rate, it pays for itself in** three months.\n\nSay this only after you do the maths together."),
      "We can't afford the big plan, but the small one isn't fast enough.",
      B('✗ It worths the price. كلمة worth ليست فعلاً: It is worth the price.', '✗ It worths the price. worth is not a verb: It is worth the price.')),
    L(B('إنجليزية بريطانية وأمريكية', 'British and American English'),
      B("العميل قد يكتب بأيّ منهما، وكلتاهما صحيحة:\n\n| بريطانية | أمريكية |\n|---|---|\n| colour | color |\n| centre | center |\n| organise | organize |\n| cancelled | canceled |\n| the bill (مطعم) | the check |\n| at the weekend | on the weekend |\n| mobile | cell phone |\n\nاختر واحدة، وابق عليها في المستند كله. وفي الكود والمكتبات الغالب هو الأمريكي: `color` في CSS.", "A client may write either one, and both are correct:\n\n| British | American |\n|---|---|\n| colour | color |\n| centre | center |\n| organise | organize |\n| cancelled | canceled |\n| the bill (restaurant) | the check |\n| at the weekend | on the weekend |\n| mobile | cell phone |\n\nChoose one, and keep it in the full document. Code and libraries mostly use the American one: `color` in CSS."),
      'The colour of the button is set with the color property.',
      B('التاريخ أخطر من التهجئة: 03/04 هو 3 أبريل في بريطانيا، و 4 مارس في أمريكا. اكتب اسم الشهر.', 'Dates are more dangerous than spelling: 03/04 is 3 April in Britain, and March 4 in America. Write the name of the month.'))
  ],
  practice: [
    P('العميل: "Your price is too high." اكتب جملتين: تفهّم، ثم سؤال.', 'The client writes: "Your price is too high." Write two sentences: understand, and then ask.',
      'مثل: I understand. What budget do you have in mind?', 'Like: I understand. What budget do you have in mind?'),
    P('اكتب ثلاثة عروض بـ If you …, we can …: دفع سنوي / نطاق أصغر / بيانات أبكر.', 'Write three offers with If … , we can …: a yearly payment / a smaller scope / getting the data earlier.',
      'مثل: If you pay yearly, we can take 10% off. / If we remove the reports, we can do it for $900. / If you send the data by Sunday, we can finish a week earlier.', 'Like: If you pay yearly, we can take 10% off. / If we remove the reports, we can do it for $900. / If you send the data by Sunday, we can finish a week earlier.'),
    P('أصلح: If you will sign today, we can start. / It worths the price. / open to pay monthly / The plan is not enough big.', 'Correct these: If you will sign today, we can start. / It worths the price. / open to pay monthly / The plan is not enough big.',
      'If you sign today, we can start. / It is worth the price. / open to paying monthly / The plan is not big enough.', 'If you sign today, we can start. / It is worth the price. / open to paying monthly / The plan is not big enough.'),
    P('العميل يريد 30% خصماً. أقل سعر يناسبك هو 10%. قل حدك بأدب، واطلب شيئاً مقابله.', 'The client wants 30% off. The most that you can give is 10%. Say your limit politely, and ask for something back.',
      "مثل: I'm afraid 10% is the most we can do, and only if you pay for a full year.", "Like: I'm afraid 10% is the most we can do, and only if you pay for a full year."),
    P('بريطانية أم أمريكية؟ color / centre / canceled / at the weekend / the check', 'British or American? color / centre / canceled / at the weekend / the check',
      'color أمريكية / centre بريطانية / canceled أمريكية / at the weekend بريطانية / the check أمريكية', 'color: American / centre: British / canceled: American / at the weekend: British / the check: American'),
    P('مثّل مكالمة من دقيقتين بصوتك: أنت، ثم العميل. ابدأ بطلب خصم، وانته بـ We have a deal.', 'Act out a two-minute call in your own voice: you, and then the client. Start with a request for a discount, and finish with We have a deal.',
      'مثل: Your price is too high. / I understand. What budget do you have in mind? / Around $1,000. / If we remove the reports, we can do it for $1,000. / That works for us. / Great, we have a deal.', 'Like: Your price is too high. / I understand. What budget do you have in mind? / Around $1,000. / If we remove the reports, we can do it for $1,000. / That works for us. / Great, we have a deal.')
  ],
  code: [
    { u: B('رد على طلب خصم', 'Answer a discount request'), p: 'I understand. What budget do you have in mind?\nIf you ___, we can ___.\nIf we remove ___, we can do it for ___.\nWhich option works better for you?' },
    { u: B('حد مهذب', 'A polite limit'), p: "I'm afraid ___ is the lowest we can go.\nWould you be open to ___ instead?" }
  ],
  words: [
    W('budget', 'ميزانية', 'the money that you plan to spend', 'What is your budget?'),
    W('negotiate', 'يتفاوض', 'to talk until both sides agree', 'We can negotiate the price.'),
    W('offer', 'عرض، يعرض', 'to say that you will give something', 'They offer a lower price.'),
    W('in return', 'في المقابل', 'as something back', 'We got a longer contract in return.'),
    W('flexible', 'مرن', 'able to change easily', 'The start date is flexible.'),
    W('reasonable', 'معقول', 'fair, and not too much', 'That is a reasonable price.'),
    W('worth', 'يستحق ثمنه', 'good enough for its price', 'The course is worth the money.'),
    W('afford', 'يقدر على ثمنه', 'to have enough money for something', "We can't afford two servers.")
  ],
  drills: [
    FIX('If you will pay yearly, we can take 10% off.', ['If you pay yearly, we can take 10% off.', 'If you paid yearly, we could take 10% off.'], [B('بعد if نستخدم المضارع، بلا will.', 'After if we use the present, with no will.')]),
    FIX('Would you be open to pay in two parts?', ['Would you be open to paying in two parts?'], [B('كلمة to هنا حرف جر، فيأتي بعدها ing.', 'The word to is a preposition here, so ing comes next.')]),
    WRITE('اسأل العميل عن ميزانيته بلطف. استخدم What budget و do you have in mind.', 'Ask the client about the budget in a soft way. Use What budget and do you have in mind.', ['What budget do you have in mind?'],
      [B('What budget ثم do you have ثم in mind.', 'What budget, then do you have, and then in mind.')]),
    SAY('If we remove the reports, we can finish a week earlier.'),
    FREE("رد على طلب خصم في 4 جمل أو أكثر: I understand، ثم سؤال عن budget، ثم عرض بـ If you …, we can …، ثم سؤال أخير.", 'Answer a request for a discount in 4 sentences or more: I understand, then a question about the budget, then an offer with If you …, we can …, and then a last question.',
      'I understand. What budget do you have in mind? If you pay for a full year, we can take 10% off. Does that work for you?',
      [SENT(4), RU('\\bi understand\\b', '`I understand`', '`I understand`'), RU('\\bbudget\\b[^.!?]*\\?', 'سؤال فيه `budget`', 'a question with `budget`'), RU('\\bif (you|we) [^.!?]*, we (can|will|could)\\b', 'عرض: `If you …, we can …`', 'an offer: `If you …, we can …`'), RU('\\bif (you|we) will\\b', 'بلا `will` بعد `if`', 'no `will` after `if`', { not: 1 })],
      ['I understand. What is your budget? If you will pay for a year, we can take 10% off. Is that OK?', 'OK, 20% off. We can start now. What is your budget? Thank you.'],
      [B('القالب الأول في قسم الكود يعطيك الجمل بالترتيب.', 'The first pattern in the code section gives the sentences in order.')])
  ],
  read: [
    R('Cambridge Grammar — Conditionals: if', 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-if', 'اقرأ first conditional و second conditional، وقارن العرضين.', 'Read the first and second conditional, and compare the two kinds of offer.'),
    R('Cambridge Grammar — British and American English', 'https://dictionary.cambridge.org/grammar/british-grammar/british-and-american-english', 'اختر ثلاثة فروق قد تراها في رسائل العملاء.', 'Choose three differences that you may see in messages from clients.'),
    R('Cambridge Grammar — Enough', 'https://dictionary.cambridge.org/grammar/british-grammar/enough', 'اقرأ مكان enough مع الاسم ومع الصفة.', 'Read where enough goes with a noun and with an adjective.')
  ],
  challenge: B('اكتب لنفسك قبل أيّ تفاوض ثلاثة أسطر: السعر الذي أريده، وأقل سعر أقبله، وما سأطلبه مقابل كل خصم. ثم اطلب من صديق أن يمثّل العميل خمس دقائق.', 'Before you negotiate, write three lines for yourself: the price that I want, the lowest price that I accept, and what I ask for in return for each discount. Then ask a friend to act as the client for five minutes.'),
  quiz: [
    Q(B('العميل: "Your price is too high." أول رد جيد:', 'The client says: "Your price is too high." A good first answer is:'), ['I understand. What budget do you have in mind?', 'OK, OK, I will do it for half of the price today!', 'No, it is not.', 'Then find another person.'], B('السؤال يكشف السبب قبل أن تغيّر أيّ رقم في العرض.', 'The question shows you the reason before you change any number.')),
    Q(B('If you ___ for a year, we can take 10% off.', 'If you ___ for a year, we can take 10% off.'), ['pay', 'will pay', 'would to pay', 'paying'], B('بعد if في العرض الحقيقي نستخدم المضارع البسيط.', 'In a real offer, the present simple goes after if.')),
    Q(B('أيّ جملة تعطي شيئاً مقابل شيء؟', 'Which sentence gives something for something?'), ['If we remove the reports, we can do it for $900.', 'We can do everything that you want for $900.', "Fine, it's free.", 'The price is $1,200.'], B('السعر نزل لأن العمل صار أقل، وليس بلا سبب.', 'The price went down because the work is smaller, and not for no reason.')),
    Q(B('Would you be open to ___ monthly?', 'Would you be open to ___ monthly?'), ['paying', 'pay', 'paid', 'pays it'], B('بعد open to يأتي اسم أو فعل بـ ing: paying.', 'After open to we use a noun or a verb with ing: paying.')),
    Q(B('The small plan is not ___ .', 'The small plan is not ___ .'), ['fast enough', 'enough fast', 'enough of fast', 'fast of enough'], B('تأتي enough بعد الصفة، وقبل الاسم: enough time.', 'enough goes after an adjective, and before a noun: enough time.')),
    Q(B('العميل كتب colour و organise. كيف ترد؟', 'The client writes colour and organise. What do you do?'), [B('أفهمها كما هي: هذه تهجئة بريطانية', 'I read them as they are: this is British spelling'), B('أصحح له الكلمتين في أول سطر من الرد', 'I correct both words in the first line of my answer'), B('أتجاهل الرسالة', 'I ignore the message'), B('أطلب مترجماً', 'I ask for a translator')], B('الطريقتان صحيحتان، وعملك أن تثبت على واحدة منهما.', 'Both ways are correct, and your job is to stay with one of them.')),
    T(B('أكمل بكلمة واحدة: The course is ___ the money.', 'Complete with one word: The course is ___ the money.'), ['worth'], B('نقول is worth: ما نحصل عليه يساوي ما ندفعه.', 'We say is worth: what we get is as good as what we pay.')),
    T(B("أكمل بكلمة واحدة: Let's meet in the ___ : $1,000.", "Complete with one word: Let's meet in the ___ : $1,000."), ['middle'], B('العبارة ثابتة: كل طرف يتحرك نحو الآخر في السعر.', 'The phrase is fixed: each side moves closer to the other.')),
    O(B('رتّب المكالمة:', 'Put the call in order:'), ['Your price is too high.', 'What budget do you have in mind?', 'Around $900.', 'If we remove the reports, that works.'], B('الاعتراض، ثم السؤال، ثم الرقم، ثم عرض له مقابل.', 'The problem, the question, the number, and then an offer with something back.'))
  ]
};
