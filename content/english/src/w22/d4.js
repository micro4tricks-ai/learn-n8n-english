const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('الحجز والمطار والفندق', 'Booking, the airport and the hotel'),
  goal: B('تحجز رحلة وغرفة، وتعبر المطار من تسجيل الوصول إلى البوابة، وتجيب عند الجوازات، وتحل مشكلة في الفندق.', 'Book a flight and a room, go through the airport from check-in to the gate, answer at passport control, and solve a problem at the hotel.'),
  learn: [
    L(B('احجز وأكّد', 'Book and confirm'),
      B("- **I'd like to book a flight from** Riyadh **to** London **on** 10 May.\n- **one-way**: ذهاب فقط. **return** (بريطانيا) / **round trip** (أمريكا): ذهاب وعودة.\n- **a direct flight**: بلا توقف. **a layover**: انتظار بين رحلتين.\n- **I'd like a room for two nights, from** 10 **to** 12 May.\n- **Is breakfast included?**\n- **Can I cancel for free?**\n- **Could you send me the confirmation by email?**\n\nقبل الدفع راجع ثلاثة: التاريخ، والمدينة، واسمك **كما في جواز السفر** تماماً.\n\nو `05/10` تختلف بين أمريكا وبريطانيا. اكتب 10 May.", "- **I'd like to book a flight from** Riyadh **to** London **on** 10 May.\n- **one-way**: you go, and do not come back. **return** (UK) / **round trip** (US): there and back.\n- **a direct flight**: it does not stop. **a layover**: you wait between two flights.\n- **I'd like a room for two nights, from** 10 **to** 12 May.\n- **Is breakfast included?**\n- **Can I cancel for free?**\n- **Could you send me the confirmation by email?**\n\nBefore you pay, check three things: the date, the city, and your name, **exactly as in your passport**.\n\n`05/10` is different in the US and the UK. Write 10 May."),
      "I'd like a room for two nights, from 10 to 12 May.",
      B('✗ I want to reserve since 10 May. ✓ from 10 to 12 May.', '✗ I want to reserve since 10 May. ✓ from 10 to 12 May.')),
    L(B('في المطار خطوة خطوة', 'At the airport, step by step'),
      B("1. **Check-in**: تعطيهم الجواز والحقيبة الكبيرة.\n   - **How many bags are you checking in?** / Just one.\n   - **I'd like an aisle seat, please.** (بجانب الممر) أو **a window seat**.\n2. **Security**: التفتيش.\n   - **Please take your laptop out of your bag.**\n3. **Passport control**: الجوازات.\n4. **The gate**: البوابة. **Boarding starts at** 9:20.\n   - تعرض **your boarding pass**.\n\n**aisle** تُنطق «آيل»، بلا s.\n**carry-on** / **hand luggage**: الحقيبة التي معك في الطائرة.\n**luggage** لا تُعد: two **bags**، لا two luggages.", "1. **Check-in**: you give them your passport and the big bag.\n   - **How many bags are you checking in?** / Just one.\n   - **I'd like an aisle seat, please.** (next to where people walk) or **a window seat**.\n2. **Security**: they check you and your bags.\n   - **Please take your laptop out of your bag.**\n3. **Passport control**.\n4. **The gate**. **Boarding starts at** 9:20.\n   - You show **your boarding pass**.\n\n**aisle** sounds like I'll. The s is silent.\n**carry-on** / **hand luggage**: the bag that stays with you on the plane.\nWe do not count **luggage**: two **bags**, and not two luggages."),
      "I'd like an aisle seat, please.",
      B('✗ two luggages ✓ two bags / two pieces of luggage', '✗ two luggages ✓ two bags / two pieces of luggage')),
    L(B('عند الجوازات والجمارك', 'Passport control and customs'),
      B("أجوبة قصيرة وصادقة:\n- What's the purpose of your visit? / **I'm here on business.** أو **for a conference.**\n- How long are you staying? / **Three days.**\n- Where are you staying? / **At the City Hotel.** Here's my booking.\n- Do you have a return ticket? / **Yes, here it is.**\n- Do you have anything to declare? / **No, nothing.** (عند الجمارك **customs**)\n\nلم تفهم؟ **Sorry, could you say that again more slowly?**\n\nاحمل معك: الجواز، والتأشيرة، وحجز الفندق، ورسالة الدعوة. قواعد التأشيرة تتغير، فراجع الموقع الرسمي للبلد قبل السفر.", "Short and honest answers:\n- What's the purpose of your visit? / **I'm here on business.** or **for a conference.**\n- How long are you staying? / **Three days.**\n- Where are you staying? / **At the City Hotel.** Here's my booking.\n- Do you have a return ticket? / **Yes, here it is.**\n- Do you have anything to declare? / **No, nothing.** (this is at **customs**)\n\nYou did not understand? **Sorry, could you say that again more slowly?**\n\nCarry with you: your passport, the visa, the hotel booking and the letter that invites you. The rules for visas change, so check the official site of the country before you go."),
      "I'm here on business, for three days.",
      B("لا تمزح في التفتيش أو الجوازات، ولا تقل I'm here to work إن كانت تأشيرتك لاجتماعات فقط.", "Do not make jokes at security or passport control. And do not say I'm here to work if your visa is only for meetings.")),
    L(B('الإعلانات والتأخير', 'Announcements and delays'),
      B("تسمع:\n- Flight 218 to London **is delayed by two hours**.\n- Flight 218 **has been cancelled**.\n- **The gate has changed to** B14.\n- **This is the final call for** …\n\nتقول:\n- **My flight was cancelled. What are my options?**\n- **Can you put me on** the next flight?\n- **I missed my connection.** (فاتتني الرحلة الثانية)\n- **My bag didn't arrive.** It's a small black case.\n- **Will the airline pay for** the hotel?\n\nالمواعيد نقولها بالمضارع البسيط: The flight **leaves** at 9:50 tomorrow.", "You hear:\n- Flight 218 to London **is delayed by two hours**.\n- Flight 218 **has been cancelled**.\n- **The gate has changed to** B14.\n- **This is the final call for** …\n\nYou say:\n- **My flight was cancelled. What are my options?**\n- **Can you put me on** the next flight?\n- **I missed my connection.** (the second flight left without me)\n- **My bag didn't arrive.** It's a small black case.\n- **Will the airline pay for** the hotel?\n\nFor timetables we use the present simple, also for the future: The flight **leaves** at 9:50 tomorrow."),
      'My flight was cancelled. What are my options?',
      B('✗ I lost my flight. ✓ I missed my flight.', '✗ I lost my flight. ✓ I missed my flight.')),
    L(B('في الفندق', 'At the hotel'),
      B("**الوصول**:\n- Hi, **I have a booking under the name** Ahmed.\n- **Could I leave my bag here until** check-in?\n- **What's the Wi-Fi password?** / **What time is** breakfast?\n\n**مشكلة**: قل ما هي، ثم ما تريده:\n- **The air conditioning isn't working. Could someone take a look?**\n- **There are no towels in my room.**\n- **It's quite noisy. Is there another room available?**\n\n**المغادرة**:\n- **I'd like to check out, please.**\n- **Could I have a receipt?** (لاسترداد المصروف)\n- **I think there's a mistake on the bill.**", "**Arriving**:\n- Hi, **I have a booking under the name** Ahmed.\n- **Could I leave my bag here until** check-in?\n- **What's the Wi-Fi password?** / **What time is** breakfast?\n\n**A problem**: say what it is, and then what you would like:\n- **The air conditioning isn't working. Could someone take a look?**\n- **There are no towels in my room.**\n- **It's quite noisy. Is there another room available?**\n\n**Leaving**:\n- **I'd like to check out, please.**\n- **Could I have a receipt?** (your company needs it to pay you back)\n- **I think there's a mistake on the bill.**"),
      "The air conditioning isn't working. Could someone take a look?",
      B('✗ The air conditioning is not work. ✓ is not working / does not work', '✗ The air conditioning is not work. ✓ is not working / does not work'))
  ],
  practice: [
    P('رتّب: gate / check-in / passport control / security', 'Put in order: gate / check-in / passport control / security',
      'check-in → security → passport control → gate (وفي بعض المطارات تأتي الجوازات قبل التفتيش)', 'check-in → security → passport control → gate (in some airports, passport control comes before security)'),
    P('أجب: What is the purpose of your visit? / How long are you staying? / Where are you staying?', 'Answer: What is the purpose of your visit? / How long are you staying? / Where are you staying?',
      'مثل: I’m here on business. / Three days. / At the City Hotel.', 'Like: I’m here on business. / Three days. / At the City Hotel.'),
    P('اكتب رسالة إلى فندق: غرفة لليلتين، والتواريخ، وسؤال عن الفطور، وسؤال عن الإلغاء.', 'Write to a hotel: a room for two nights, the dates, a question about breakfast, and one about cancelling.',
      "فيها I'd like a room for two nights, from … to …، وسؤالان.", "It has I'd like a room for two nights, from … to …, and two questions."),
    P('رحلتك أُلغيت. اكتب ثلاث جمل تقولها للموظف.', 'Your flight was cancelled. Write three sentences for the person at the desk.',
      'My flight was cancelled. What are my options? Can you put me on the next flight?', 'My flight was cancelled. What are my options? Can you put me on the next flight?'),
    P('افتح موقع شركة طيران بالإنجليزية، وابحث عن رحلة دون أن تحجز. اكتب خمس كلمات من الصفحة.', 'Open the site of an airline in English, and look for a flight, but do not book it. Write five words from the page.',
      'مثل: departure, arrival, one-way, passengers, fare', 'Like: departure, arrival, one-way, passengers, fare'),
    P('ثلاث مشاكل في الغرفة: لا ماء ساخن، والإنترنت بطيء، والمصباح لا يعمل. اكتب المشكلة والطلب.', 'Three problems in the room: no hot water, slow internet, and a lamp that does not work. Write the problem and the request.',
      'مثل: There’s no hot water. Could someone take a look?', 'Like: There’s no hot water. Could someone take a look?')
  ],
  code: [
    { u: B('رسالة إلى فندق', 'A message to a hotel'), p: "Hello,\nI'd like a ___ room for ___ nights, from ___ to ___ .\nIs breakfast included? Can I cancel for free?\nPlease send me a confirmation by email.\nThank you,\n___" }
  ],
  words: [
    W('boarding pass', 'بطاقة صعود الطائرة', 'what you show to get on the plane', 'Your boarding pass is on your phone.'),
    W('luggage', 'أمتعة', 'the bags that you travel with', 'My luggage did not arrive.'),
    W('aisle seat', 'مقعد بجانب الممر', 'a seat next to where people walk', 'I would like an aisle seat.'),
    W('customs', 'الجمارك', 'the place where they check what you bring', 'We went through customs quickly.'),
    W('delayed', 'متأخر', 'later than planned', 'The flight is delayed by an hour.'),
    W('layover', 'توقف بين رحلتين', 'the time between two flights', 'I have a layover in Istanbul.'),
    W('one-way', 'ذهاب فقط', 'you go, and do not come back', 'I need a one-way ticket.'),
    W('passport', 'جواز السفر', 'the book that you need to travel', 'Keep your passport with you.')
  ],
  drills: [
    SAY("I'd like an aisle seat, please."),
    HEAR('اضغط **استمع**. إعلان في المطار. اكتب: المدينة، ومدة التأخير، والبوابة الجديدة.', 'Press **Listen**. It is an announcement at the airport. Write the city, how long the delay is, and the new gate.',
      'The flight to London is delayed by two hours. The gate has changed. Please go to gate fourteen.',
      'London, two hours, gate 14',
      [RU('\\blondon\\b', 'المدينة', 'the city'), RU('\\b(2|two) ?(hours?|h|hrs)\\b', 'مدة التأخير', 'how long the delay is'), RU('\\b(14|fourteen)\\b', 'البوابة الجديدة', 'the new gate')],
      ['London, two hours, gate 40', 'London, twelve hours, gate 14'],
      [B('fourteen: الضغط على آخرها، و forty: الضغط على أولها.', 'fourteen is strong at the end, and forty is strong at the start.')]),
    FIX('I lost my flight because of the traffic.', ['I missed my flight because of the traffic.'], [B('الطائرة لم تضع منك، بل غادرت قبل أن تصل.', 'The plane is not lost: it left before you arrived.')]),
    WRITE('الفطور: هل هو ضمن السعر؟ اكتب السؤال. ابدأ بـ Is.', 'You want to know if the price has the morning meal in it. Start with Is.', ['Is breakfast included?', 'Is breakfast included in the price?', 'Is the breakfast included?', 'Is breakfast part of the price?'],
      [B('التصريف الثالث من include.', 'Use the third form of include.')]),
    FREE('في الفندق: المكيف لا يعمل، والغرفة فيها ضوضاء. اكتب للاستقبال: المشكلتين، وطلباً مهذباً لكل واحدة أو طلباً واحداً لهما.', 'At the hotel, the air conditioning does not work and the room is noisy. Tell the front desk about both problems, and make a polite request.',
      "Hello, the air conditioning in my room isn't working, and it's quite noisy. Could I have another room, please?",
      [RU("\\b(air[ -]?con(ditioning|ditioner)?|AC)\\b", 'المكيف', 'the air conditioning'), RU("(isn't|is not|doesn't|does not|not) work|\\bbroken\\b", 'أنه لا يعمل', 'that it does not work'), RU('\\b(nois[ye]|loud)\\b', 'الضوضاء: noisy', 'the noise: noisy'), RU('\\b(could|can|would|is there|may)\\b[^.?]*\\?', 'طلب مهذب بصيغة سؤال', 'a polite request, as a question')],
      ['The room is bad. Change it now!', 'The air conditioning is not working and it is noisy.'],
      [B('المشكلة أولاً، ثم Could I … أو Could someone …', 'The problem first, and then Could I … or Could someone …')])
  ],
  read: [
    R('Wikivoyage — Flying', 'https://en.wikivoyage.org/wiki/Flying', 'اقرأ Preparation، وانقل خمس كلمات عن الحقائب.', 'Read Preparation, and copy five words about bags.'),
    R('Wikivoyage — Hotels', 'https://en.wikivoyage.org/wiki/Hotels', 'اقرأ Booking a room و Checking in and out.', 'Read Booking a room, and Checking in and out.'),
    R('Cambridge Grammar — Present simple for the future', 'https://dictionary.cambridge.org/grammar/british-grammar/future-present-simple-to-talk-about-the-future-i-work-tomorrow', 'لماذا نقول The flight leaves tomorrow؟ صفحة قصيرة.', 'Why do we say The flight leaves tomorrow? It is a short page.')
  ],
  challenge: B('خطط رحلة عمل متخيَّلة من يومين إلى مدينة تتكلم الإنجليزية: اكتب جدولاً بالرحلات والفندق والمواعيد، ثم مثّل بصوتك أربعة مواقف: تسجيل الوصول، والجوازات، والتأخير، والفندق. لا تحجز شيئاً.', 'Plan an imagined work trip of two days to a city where people speak English. Write a plan with flights, the hotel and times. Then act four scenes with your voice: check-in, passport control, a delay and the hotel. Do not book anything.'),
  quiz: [
    Q(B('الورقة أو الشاشة التي تعرضها عند البوابة:', 'What you show at the gate is:'), ['a boarding pass', 'a receipt', 'a layover', 'an aisle'], B('فيها رقم الرحلة والمقعد والبوابة ووقت الصعود إلى الطائرة.', 'It has the flight, the seat, the gate and the time.')),
    Q(B('مقعد تقوم منه بسهولة:', 'You want a seat that is easy to leave. You ask for:'), ['an aisle seat', 'a window seat', 'a middle seat', 'a connection'], B('aisle هو الممر الذي يمشي فيه الناس، والـ s لا تُنطق.', 'The aisle is where people walk. The s is silent.')),
    Q(B("What's the purpose of your visit? تجيب:", "What's the purpose of your visit? You answer:"), ["I'm here on business.", 'Yes, I am.', 'By plane.', 'My visit has many purposes in life.'], B('يسأل عن سبب الزيارة، والجواب القصير الصادق هو الأفضل.', 'They ask why you came. A short and honest answer is the best.')),
    Q(B('The flight ___ at 9:50 tomorrow.', 'The flight ___ at 9:50 tomorrow.'), ['leaves', 'is leave', 'leaving', 'has left'], B('المواعيد الثابتة نقولها بالمضارع البسيط، ولو كانت غداً.', 'For timetables we use the present simple, even for tomorrow.')),
    Q(B('وصلت بعد أن أقلعت الطائرة:', 'You arrived after the plane left:'), ['I missed my flight.', 'I lost my flight.', 'I forgot my flight away.', 'I cancelled my flight.'], B('miss مع المواعيد ووسائل النقل، و lose مع الأشياء.', 'We miss a plane or a meeting, and we lose a thing.')),
    Q(B('كم حقيبة؟ الجواب الصحيح:', 'How many bags? The correct answer is:'), ['Two bags.', 'Two luggages.', 'Two luggage.', 'Many luggage.'], B('luggage لا تُعد، فنعدّ bags أو pieces of luggage.', 'We do not count luggage. We count bags, or pieces of luggage.')),
    T(B('أكمل بكلمة واحدة: The flight is delayed ___ two hours.', 'Complete with one word: The flight is delayed ___ two hours.'), ['by'], B('مقدار التأخير يأتي بعد by، كما في rose by 10.', 'The size of the delay comes after by, like rose by 10.')),
    T(B('أكمل بكلمة واحدة: I have a booking ___ the name Ahmed.', 'Complete with one word: I have a booking ___ the name Ahmed.'), ['under', 'in'], B('التعبير الأشهر في الفنادق والمطاعم: under the name.', 'The common phrase in hotels and restaurants is under the name.')),
    O(B('رتّب الرحلة:', 'Put the trip in order:'), ['Check in your bag.', 'Go through security.', 'Wait at the gate.', 'Show your boarding pass and get on.'], B('الحقيبة، ثم التفتيش، ثم البوابة، ثم الصعود إلى الطائرة.', 'The bag, security, the gate, and then the plane.'))
  ]
};
