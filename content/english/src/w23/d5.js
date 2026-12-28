const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('شقة وجيران وحياة يومية', 'A flat, neighbours and daily life'),
  goal: B('تبحث عن شقة وتسأل الأسئلة المهمة، وتكتب عن عطل فيها، وتتعامل مع الجيران بلطف، وتعرف علامات الاحتيال.', 'Look for a flat and ask the important questions, report a problem in it, be polite with neighbours, and know the signs of a scam.'),
  learn: [
    L(B('اقرأ الإعلان', 'Read the ad'),
      B("شقة: **a flat** (بريطانيا) / **an apartment** (أمريكا).\n\n| في الإعلان | المعنى |\n|---|---|\n| 1-bed | غرفة نوم واحدة |\n| studio | غرفة واحدة لكل شيء |\n| **furnished** | مفروشة |\n| **bills included** | الماء والكهرباء ضمن السعر |\n| **deposit** | مبلغ يعود إليك إن لم تُتلف شيئاً |\n| **pcm** | في الشهر (per calendar month) |\n| **available from** 1 May | متاحة من |\n\n**the landlord** صاحب الشقة، و **the tenant** المستأجر، و **the rent** الإيجار.\n\nنعيش **in** a flat، **on** the third floor، **near** the office.", "A home in a building: **a flat** (UK) / **an apartment** (US).\n\n| In the ad | Meaning |\n|---|---|\n| 1-bed | one bedroom |\n| studio | one room for everything |\n| **furnished** | with a bed, a table and so on |\n| **bills included** | the price has water and electricity in it |\n| **deposit** | money that you get back if you break nothing |\n| **pcm** | for each month (per calendar month) |\n| **available from** 1 May | you can move in then |\n\n**The landlord** owns the flat, **the tenant** lives there, and **the rent** is what you pay.\n\nWe live **in** a flat, **on** the third floor, **near** the office."),
      'The flat is furnished, and bills are included.',
      B('first floor في بريطانيا هو الطابق فوق الأرضي، وفي أمريكا هو الأرضي نفسه.', 'In the UK, the first floor is the one above the ground. In the US, it is the ground floor.')),
    L(B('اسأل قبل أن توقّع', 'Ask before you sign'),
      B("**a viewing** زيارة لرؤية الشقة: **Could I come for a viewing on** Saturday?\n\nهناك تسأل:\n- **How much is the rent, and what does it include?**\n- **How much is the deposit, and when do I get it back?**\n- **How long is the contract?**\n- **Is there** heating / parking / a lift?\n- **What are the neighbours like?** / **Is it noisy at night?**\n- **Who do I call if something breaks?**\n\n**there is** مع المفرد، و **there are** مع الجمع:\nThere **is** a park. There **are** two shops.\n\nصوّر الشقة يوم تستلمها، واكتب كل عيب.", "**A viewing** is a visit to see the flat: **Could I come for a viewing on** Saturday?\n\nThere you ask:\n- **How much is the rent, and what does it include?**\n- **How much is the deposit, and when do I get it back?**\n- **How long is the contract?**\n- **Is there** heating / parking / a lift?\n- **What are the neighbours like?** / **Is it noisy at night?**\n- **Who do I call if something breaks?**\n\nWe use **there is** for one, and **there are** for more:\nThere **is** a park. There **are** two shops.\n\nTake photos on the day when you get the keys, and write down every problem."),
      'How much is the deposit, and when do I get it back?',
      B('✗ It has a park near. ✗ There is two shops. ✓ There is a park nearby. ✓ There are two shops.', '✗ It has a park near. ✗ There is two shops. ✓ There is a park nearby. ✓ There are two shops.')),
    L(B('شيء انكسر', 'Something broke'),
      B("رسالة إلى صاحب الشقة: ما المشكلة، ومنذ متى، وماذا تريد، ومتى تكون في البيت.\n```\nHi Mr Brown,\nThe kitchen tap has been leaking since Monday.\nCould you send someone to fix it, please?\nI'm at home every day after five.\nI've attached a photo.\nThanks, Sara\n```\n\n- The heating **isn't working**.\n- The tap **is leaking**. (الصنبور يسرّب)\n- The toilet **is blocked**. (مسدود)\n- The light **has gone out**.\n- **I'm locked out.** (نسيت المفتاح في الداخل)\n\n**has been leaking since** Monday: بدأ وما زال مستمراً.", "A message to the landlord: the problem, since when, what you would like, and when you are at home.\n```\nHi Mr Brown,\nThe kitchen tap has been leaking since Monday.\nCould you send someone to fix it, please?\nI'm at home every day after five.\nI've attached a photo.\nThanks, Sara\n```\n\n- The heating **isn't working**.\n- The tap **is leaking**. (water comes out)\n- The toilet **is blocked**. (water cannot go down)\n- The light **has gone out**.\n- **I'm locked out.** (the key is inside)\n\n**has been leaking since** Monday: it started then, and it still goes on."),
      'The kitchen tap has been leaking since Monday.',
      B('اكتب ولا تكتفِ بالكلام. الرسالة دليل على أنك أخبرته، ومتى.', 'Write it, and do not only say it. The message shows that you told them, and when.')),
    L(B('الجيران', 'The neighbours'),
      B("**أول يوم**:\nHi, **I've just moved in next door.** I'm Sara. / **Welcome! Let me know if you need anything.**\n\n**ضوضاء**، بلطف:\n- **Sorry to bother you, but** the music is quite loud. **Would you mind turning it down a bit?**\n\n**Would you mind** + ing. والجواب الموافق هو **No**:\n- Would you mind helping me? / **No, not at all.** (أساعدك بكل سرور)\n\n**طلب صغير**:\n- **Could you** take a parcel **for me** tomorrow?\n- **What day do they collect the rubbish?** (بريطانيا) / **the trash** (أمريكا)", "**The first day**:\nHi, **I've just moved in next door.** I'm Sara. / **Welcome! Let me know if you need anything.**\n\n**Noise**, politely:\n- **Sorry to bother you, but** the music is quite loud. **Would you mind turning it down a bit?**\n\nAfter **Would you mind** the verb takes ing. If you are happy to do it, you say **No**:\n- Would you mind helping me? / **No, not at all.** (I am happy to help)\n\n**A small request**:\n- **Could you** take a parcel **for me** tomorrow?\n- **What day do they collect the rubbish?** (UK) / **the trash** (US)"),
      'Would you mind turning the music down a bit?',
      B('✗ Would you mind to turn it down? ✓ Would you mind turning it down?', '✗ Would you mind to turn it down? ✓ Would you mind turning it down?')),
    L(B('احتيال الإيجار', 'Rental scams'),
      B("يحدث كثيراً لمن ينتقل من بلد آخر:\n- السعر أقل بكثير من كل الشقق حولها.\n- **I'm abroad, so I can't show you the flat.**\n- **Send the deposit today, or someone else will take it.**\n- يطلب المال قبل المعاينة وقبل العقد.\n- يطلب صورة جواز سفرك في أول رسالة.\n\nماذا تقول:\n- **I don't pay anything before a viewing and a signed contract.**\n- **Could a friend of mine see the flat this week?**\n\nنم في فندق أول أسبوع، وابحث وأنت هناك. وقواعد الإيجار تختلف من بلد إلى بلد، فاقرأ الموقع الرسمي.", "This often happens to people who move from another country:\n- The price is much lower than all the flats around it.\n- **I'm abroad, so I can't show you the flat.**\n- **Send the deposit today, or someone else will take it.**\n- They want money before a viewing and before a contract.\n- They want a photo of your passport in the first message.\n\nWhat to say:\n- **I don't pay anything before a viewing and a signed contract.**\n- **Could a friend of mine see the flat this week?**\n\nStay in a hotel for the first week, and look for a flat when you are there. The rules for renting are different in each country, so read the official site."),
      "I don't pay anything before a viewing and a signed contract.",
      B('العجلة سلاح المحتال. من يستعجلك بالدفع اليوم، فاتركه.', 'A scammer uses hurry. If they push you to pay today, walk away.'))
  ],
  practice: [
    P('اقرأ واشرح: 1-bed flat, furnished, £900 pcm, bills not included, available from 1 May.', 'Read and explain: 1-bed flat, furnished, £900 pcm, bills not included, available from 1 May.',
      'غرفة نوم واحدة، مفروشة، 900 جنيه في الشهر، والفواتير عليك، ومتاحة من أول مايو.', 'It has one bedroom and furniture. It costs £900 a month, you pay the bills too, and you can move in on 1 May.'),
    P('اكتب خمسة أسئلة لزيارة شقة، مرتبة من الأهم.', 'Write five questions for a viewing, with the most important first.',
      'الإيجار وما يشمله، والعربون ومتى يعود، ومدة العقد، والضوضاء، ومن تتصل به عند العطل.', 'The rent and what it includes, the deposit and when it comes back, the contract, the noise, and who to call.'),
    P('there is أم there are؟ ___ a lift. / ___ three rooms. / ___ any shops nearby?', 'there is or there are? ___ a lift. / ___ three rooms. / ___ any shops nearby?',
      'There is / There are / Are there', 'There is / There are / Are there'),
    P('التدفئة لا تعمل منذ أمس. اكتب إلى صاحب الشقة.', 'The heating has not worked since yesterday. Write to the landlord.',
      "The heating hasn't been working since yesterday. Could you send someone, please? + متى تكون في البيت", "The heating hasn't been working since yesterday. Could you send someone, please? And when you are at home."),
    P('الجار يعزف الموسيقى الساعة 12 ليلاً. اكتب جملتين مهذبتين.', 'A neighbour plays music at midnight. Write two polite sentences.',
      'Sorry to bother you, but it’s quite late. Would you mind turning the music down?', 'Sorry to bother you, but it’s quite late. Would you mind turning the music down?'),
    P('رسالة: The flat is yours! I am abroad. Send $600 today and I post the keys. كم علامة خطر؟', 'A message: The flat is yours! I am abroad. Send $600 today and I post the keys. How many danger signs are there?',
      'أربع: مسافر، ومال قبل المعاينة، واستعجال، وبلا عقد. لا ترسل شيئاً.', 'Four: they are away, money before a viewing, hurry, and no contract. Send nothing.')
  ],
  code: [
    { u: B('سؤال عن شقة', 'Ask about a flat'), p: "Hi, I'm interested in the ___ (flat) on ___ .\nIs it still available? How much is the deposit, and are bills included?\nCould I come for a viewing on ___ ?\nThanks, ___" },
    { u: B('عطل في الشقة', 'A problem in the flat'), p: "Hi ___ ,\nThe ___ has been ___ since ___ .\nCould you send someone to fix it, please?\nI'm at home ___ . I've attached a photo.\nThanks, ___" }
  ],
  words: [
    W('flat', 'شقة', 'a home in a building (UK)', 'We live in a small flat.'),
    W('landlord', 'صاحب العقار المؤجَّر', 'the owner of a home that you rent', 'The landlord lives downstairs.'),
    W('tenant', 'مستأجر', 'a person who rents a home', 'The last tenant left in April.'),
    W('furnished', 'مفروش', 'with furniture in it', 'Is the flat furnished?'),
    W('viewing', 'معاينة شقة', 'a visit to see a home', 'I have a viewing on Saturday.'),
    W('next door', 'في البيت المجاور', 'in the home beside yours', 'I have just moved in next door.'),
    W('neighbour', 'جار', 'a person who lives near you', 'Our neighbours are very quiet.'),
    W('tap', 'صنبور ماء', 'you turn it to get water', 'The kitchen tap is leaking.')
  ],
  drills: [
    SAY('Would you mind turning the music down a bit?'),
    HEAR('اضغط **استمع**. صاحب الشقة يصفها. اكتب: الإيجار، وهل الفواتير ضمنه، ومتى تستطيع الانتقال.', 'Press **Listen**. The landlord describes the flat. Write the rent, if the bills are in it, and when you can move in.',
      'The rent is seven hundred pounds a month. Bills are included. You can move in on the first of June.',
      '700 pounds, bills included, 1 June',
      [RU('\\b(700|seven hundred)\\b', 'الإيجار', 'the rent'), RU('\\b(included|include|includes|yes|with bills)\\b', 'هل الفواتير ضمن السعر', 'if the bills are in the price'), RU('\\bjune\\b', 'شهر الانتقال', 'the month when you can move in')],
      ['700 pounds, no bills, 1 July', '900 pounds, bills included, 1 June'],
      [B('Bills are included: ضمن السعر.', 'Bills are included: they are in the price.')]),
    FIX('There is two shops near the flat.', ['There are two shops near the flat.'], [B('مفرد أم جمع؟', 'Is it one, or more than one?')]),
    FIX('Would you mind to close the window?', ['Would you mind closing the window?'], [B('ما شكل الفعل بعد mind؟', 'Which form of the verb comes after mind?')]),
    FREE('صنبور المطبخ يسرّب منذ يوم الاثنين. اكتب إلى صاحب الشقة Mr Brown: المشكلة، ومنذ متى، وطلب مهذب، ومتى تكون في البيت.', 'The kitchen tap has a leak since Monday. Write to the landlord, Mr Brown: the problem, since when, a polite request, and when you are at home.',
      "Hi Mr Brown, the kitchen tap has been leaking since Monday. Could you send someone to fix it, please? I'm at home every day after five. Thanks, Sara",
      [RU('\\bbrown\\b', 'اسم صاحب الشقة', 'the name of the landlord'), RU('\\btap\\b', 'المشكلة: tap', 'the problem: tap'), RU('\\bsince monday\\b', 'منذ متى: since Monday', 'since when: since Monday'), RU('\\b(could|can|would) you\\b[^?]*\\?', 'طلب مهذب بصيغة سؤال', 'a polite request, as a question'), RU('\\b(home|available|free|here|in)\\b[^.?]*\\b(after|before|from|every|all day|today|tomorrow|morning|evening|at)\\b', 'متى تكون في البيت', 'when you are at home')],
      ['Mr Brown, the tap is broken. Fix it now.', 'Hi Mr Brown, the kitchen tap leaks since Monday. Could you help?'],
      [B('المشكلة ومنذ متى في جملة واحدة: has been leaking since …', 'Put the problem and the time in one sentence: has been leaking since …')])
  ],
  read: [
    R('GOV.UK — Private renting', 'https://www.gov.uk/private-renting', 'مثال من بريطانيا، للكلمات: tenancy، rent، deposit. القواعد في بلد آخر مختلفة.', 'An example from the UK, for the words: tenancy, rent, deposit. In another country the rules are different.'),
    R('Cambridge Grammar — There is, there are', 'https://dictionary.cambridge.org/grammar/british-grammar/there-is-there-s-and-there-are', 'اقرأ الأمثلة، وانتبه إلى السؤال والنفي.', 'Read the examples, and look at questions and negatives.')
  ],
  challenge: B('ابحث في موقع إيجار بالإنجليزية عن ثلاث شقق في مدينة تختارها، دون أن تراسل أحداً. اكتب جدولاً: السعر، وما يشمله، والعربون، والعيب. ثم اختر واحدة، واكتب الرسالة التي كنت سترسلها، في ملفك فقط.', 'Look at a rental site in English for three flats in a city that you choose, and do not write to anybody. Make a table: the price, what it includes, the deposit, and one bad thing. Then choose one, and write the message that you would send, in your file only.'),
  quiz: [
    Q(B('مبلغ تدفعه أولاً، ويعود إليك إن لم تُتلف شيئاً:', 'Money that you pay first, and get back if you break nothing:'), ['a deposit', 'the rent', 'a bill', 'a tip'], B('الإيجار rent لا يعود، أما deposit فيعود في الآخر.', 'You do not get the rent back, but you get the deposit back.')),
    Q(B('الذي يملك الشقة ويؤجّرها:', 'The person who owns the flat is:'), ['the landlord', 'the tenant', 'the neighbour', 'the plumber'], B('landlord يملك، و tenant يستأجر ويعيش فيها.', 'The landlord owns it, and the tenant rents it.')),
    Q(B('___ three rooms and a kitchen.', '___ three rooms and a kitchen.'), ['There are', 'There is', 'It has are', 'They are have'], B('الاسم الأول بعدها جمع rooms، فنستعمل there are.', 'The first noun after it is plural, so we use there are.')),
    Q(B('The heating ___ since yesterday.', 'The heating ___ since yesterday.'), ["hasn't been working", "isn't working", "didn't work", 'not works'], B('بدأ العطل أمس وما زال، ومعه since، فالتام المستمر.', 'It started yesterday and still goes on: since, with the present perfect.')),
    Q(B('Would you mind helping me? أنت موافق. تقول:', 'Would you mind helping me? You are happy to help. You say:'), ['No, not at all.', 'Yes, I mind.', 'Yes, I would.', 'No, I will not help.'], B('السؤال حرفياً: هل يزعجك؟ فالموافقة تكون بـ No.', 'The question is: is it a problem for you? So No means that you will help.')),
    Q(B('صاحب شقة مسافر، ويريد المال اليوم قبل المعاينة:', 'A landlord is abroad, and wants money today before a viewing:'), [B('لا أدفع، وأتركه', 'I do not pay, and walk away'), B('أدفع بسرعة قبل غيري', 'I pay quickly, before other people'), B('أدفع النصف', 'I pay half'), B('أرسل صورة جوازي بدل المال', 'I send a photo of my passport in place of money')], B('هذه أشهر طريقة احتيال على من ينتقل من بلد آخر.', 'This is the most common scam for people who move from another country.')),
    T(B('أكمل بكلمة واحدة: We live ___ the third floor.', 'Complete with one word: We live ___ the third floor.'), ['on'], B('مع الطوابق نقول on، ومع الشقة نقول in a flat.', 'We say on a floor, and in a flat.')),
    T(B('أكمل بكلمة واحدة: Bills are ___ in the rent. (ضمن السعر)', 'Complete with one word: Bills are ___ in the rent. (they are part of the price)'), ['included'], B('included أي ضمن السعر، فلا تدفعها وحدها.', 'included means part of the price, so you do not pay them again.')),
    O(B('رتّب رسالة العطل:', 'Put the message in order:'), ['Hi Mr Brown,', 'The tap has been leaking since Monday.', 'Could you send someone, please?', "I'm at home after five."], B('تحية، ثم المشكلة ومنذ متى، ثم الطلب، ثم موعد وجودك.', 'A greeting, the problem and since when, the request, and when you are at home.'))
  ]
};
