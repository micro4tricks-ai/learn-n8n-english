const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('في المدينة: الطريق والتاكسي والمطعم', 'In the city: directions, taxis and restaurants'),
  goal: B('تسأل عن الطريق وتصفه، وتركب تاكسي، وتعتذر عن تأخرك، وتطلب الطعام، وتتكلم كلاماً خفيفاً مع زملاء جدد.', 'Ask for directions and give them, take a taxi, say that you will be late, order food, and make small talk with new colleagues.'),
  learn: [
    L(B('اسأل عن الطريق وصفه', 'Ask for directions, and give them'),
      B("**تسأل**: **Excuse me, how do I get to** the station? / **Is it far?** / **Is it within walking distance?**\n\n**تصف** بفعل أمر بسيط:\n1. **Go straight ahead** for two blocks.\n2. **Turn left at** the traffic lights.\n3. **Take the second** right.\n4. **Go past** the bank.\n5. **It's on your** right.\n\nالمكان:\n- **next to** بجانب، **opposite** / **across from** مقابل\n- **between** the bank **and** the café\n- **on the corner of** King Street\n\nثم أعد ما فهمته: **So, left at the lights, and then the second right?**", "**You ask**: **Excuse me, how do I get to** the station? / **Is it far?** / **Is it within walking distance?**\n\n**You explain**, with simple commands:\n1. **Go straight ahead** for two blocks.\n2. **Turn left at** the traffic lights.\n3. **Take the second** right.\n4. **Go past** the bank.\n5. **It's on your** right.\n\nThe place:\n- **next to** the bank, **opposite** / **across from** the bank\n- **between** the bank **and** the café\n- **on the corner of** King Street\n\nThen repeat what you understood: **So, left at the lights, and then the second right?**"),
      'Turn left at the traffic lights, and take the second right.',
      B('✗ How I can go to the station? ✓ How can I get to the station? / How do I get to …?', '✗ How I can go to the station? ✓ How can I get to the station? / How do I get to …?')),
    L(B('التاكسي والمواصلات', 'Taxis, buses and trains'),
      B("- **Could you take me to** this address, please? (تعرضه على الهاتف)\n- **How much will it be?** / **How long will it take?**\n- **Could you drop me off here?**\n- **Can I pay by card?**\n- **Could I have a receipt?**\n\nالمواصلات:\n- **get on** / **get off** مع bus و train و plane.\n- **get in** / **get out of** مع car و taxi.\n- **Which platform** does it leave from? (الرصيف)\n- **A single / a return to** …, please. (بريطانيا)\n- **Does this bus go to** the centre?\n\nاتفق على السعر قبل أن تركب، أو استعمل تطبيقاً معروفاً.", "- **Could you take me to** this address, please? (show it on your phone)\n- **How much will it be?** / **How long will it take?**\n- **Could you drop me off here?**\n- **Can I pay by card?**\n- **Could I have a receipt?**\n\nBuses and trains:\n- We **get on** and **get off** a bus, a train or a plane.\n- We **get in** and **get out of** a car or a taxi.\n- **Which platform** does it leave from?\n- **A single / a return to** …, please. (UK)\n- **Does this bus go to** the centre?\n\nAgree on the price before you get in, or use an app that you know."),
      'Could you take me to this address, please?',
      B('✗ get in the bus ✓ get on the bus. ✓ get in the taxi.', '✗ get in the bus ✓ get on the bus. ✓ get in the taxi.')),
    L(B('سأتأخر قليلاً', "I'm running late"),
      B("أرسلها **قبل** الموعد، لا بعده:\n**Hi Omar, I'm stuck in traffic. I'll be about 15 minutes late. Please start without me. Sorry about that.**\n\nأربعة أشياء: السبب، والمدة، وماذا يفعلون، واعتذار واحد.\n\n- **I'm running late.** = سأتأخر.\n- **I'm on my way.** = أنا في الطريق. (قلها فقط إن خرجت فعلاً)\n- **I'm almost there.**\n- **There's heavy traffic.**\n- **I'll be there in** ten minutes.\n\nin مع المدة من الآن: **in** ten minutes، لا after ten minutes.", "Send it **before** the time, and not after:\n**Hi Omar, I'm stuck in traffic. I'll be about 15 minutes late. Please start without me. Sorry about that.**\n\nFour things: the reason, how long, what they can do, and one sorry.\n\n- **I'm running late.** = I will be late.\n- **I'm on my way.** = I am coming. (say it only if you have really left)\n- **I'm almost there.**\n- **There's heavy traffic.**\n- **I'll be there in** ten minutes.\n\nWe use **in** for a time from now: **in** ten minutes, and not after ten minutes."),
      "I'm stuck in traffic. I'll be about fifteen minutes late.",
      B('✗ I will late. ✓ I will be late.', '✗ I will late. ✓ I will be late.')),
    L(B('في المطعم مع الزملاء', 'At a restaurant with colleagues'),
      B("- **A table for four, please.** / We have a booking.\n- **What do you recommend?**\n- **I'll have** the chicken, please. (لا I want)\n- **Does this have** pork / alcohol / nuts **in it**?\n- **Is it halal?** / **I don't eat** meat. / **I'm allergic to** nuts.\n- **Could we have the bill?** (بريطانيا) / **the check** (أمريكا)\n- **Shall we split it?** / **It's on me.** (أنا أدفع)\n\nترفض شيئاً بلا حرج:\n**No, thank you. I don't drink. I'll have an orange juice.**\n\nالحساسية تُقال بوضوح، ومرتين إن لزم.", "- **A table for four, please.** / We have a booking.\n- **What do you recommend?**\n- **I'll have** the chicken, please. (not I want)\n- **Does this have** pork / alcohol / nuts **in it**?\n- **Is it halal?** / **I don't eat** meat. / **I'm allergic to** nuts.\n- **Could we have the bill?** (UK) / **the check** (US)\n- **Shall we split it?** (each person pays a part) / **It's on me.** (I pay)\n\nSay no to something, with no problem:\n**No, thank you. I don't drink. I'll have an orange juice.**\n\nIf you have an allergy, say it clearly, and twice if you need to."),
      "I'll have the chicken, please. Does it have nuts in it?",
      B('✗ Give me the chicken. ✓ I’ll have … / Could I have …', '✗ Give me the chicken. ✓ I’ll have … / Could I have …')),
    L(B('كلام خفيف', 'Small talk'),
      B("مواضيع آمنة: الرحلة، والمدينة، والطعام، والطقس، والرياضة.\n- **How was your flight?** / Fine, thanks. A bit long.\n- **Is this your first time in** London?\n- **Have you been to** Riyadh?\n- **What do you do outside work?**\n- **Have you tried** the food here?\n\nجواب + شيء صغير + سؤال:\nYes, it's my first time. **It's colder than I expected! What should I see here?**\n\nتجنّب مع من لا تعرفه: الراتب، والعمر، والدين، والسياسة، ولماذا لست متزوجاً.\n\nوتنهي بلطف: **It was nice talking to you. I'd better get back to** my table.", "Safe topics: the flight, the city, food, the weather and sport.\n- **How was your flight?** / Fine, thanks. A bit long.\n- **Is this your first time in** London?\n- **Have you been to** Riyadh?\n- **What do you do outside work?**\n- **Have you tried** the food here?\n\nAn answer, a small thing, and a question:\nYes, it's my first time. **It's colder than I expected! What should I see here?**\n\nWith people that you do not know, do not ask about pay, age, religion, politics, or why they are not married.\n\nFinish kindly: **It was nice talking to you. I'd better get back to** my table."),
      "It's my first time here. What should I see?",
      B('جواب من كلمة واحدة، مثل Yes، يقتل الحديث. أضف شيئاً صغيراً.', 'An answer of one word, like Yes, ends the talk. Add something small.'))
  ],
  practice: [
    P('صف الطريق من بيتك إلى أقرب متجر في أربع جمل.', 'Give directions from your home to the nearest shop in four sentences.',
      'أفعال أمر: Go، Turn، Take، ثم It’s on your …', 'Simple commands: Go, Turn, Take, and then It’s on your …'),
    P('get on أم get in؟ ___ the taxi / ___ the train / ___ the plane / ___ my car', 'get on or get in? ___ the taxi / ___ the train / ___ the plane / ___ my car',
      'get in / get on / get on / get in', 'get in / get on / get on / get in'),
    P('اجتماعك بعد 10 دقائق، والطريق يحتاج 25. اكتب الرسالة.', 'Your meeting is in 10 minutes, and you need 25. Write the message.',
      "I'll be about 15 minutes late، مع السبب، وماذا يفعلون.", "I'll be about 15 minutes late, with the reason, and what they can do."),
    P('افتح خريطة على هاتفك، واجعل لغتها الإنجليزية، واستمع إلى طريق كامل.', 'Open a map on your phone, change its language to English, and listen to a full route.',
      'اكتب خمس جمل سمعتها، مثل: In 200 metres, turn right.', 'Write five sentences that you heard, like: In 200 metres, turn right.'),
    P('اطلب وجبة لك ولزميل عنده حساسية من المكسرات، ثم اطلب الحساب.', 'Order for yourself and for a colleague who is allergic to nuts. Then ask for the bill.',
      "I'll have …, please. / My colleague is allergic to nuts. Does this have nuts in it? / Could we have the bill?", "I'll have …, please. / My colleague is allergic to nuts. Does this have nuts in it? / Could we have the bill?"),
    P('أجب بجواب + شيء صغير + سؤال: How was your flight?', 'Give an answer, a small thing and a question: How was your flight?',
      'مثل: Fine, thanks. I slept the whole way! How was your week?', 'Like: Fine, thanks. I slept the whole way! How was your week?')
  ],
  code: [
    { u: B('من الفندق إلى المكتب', 'From the hotel to the office'), p: "From ___ , go straight ahead for ___ .\nTurn ___ at ___ .\nTake the ___ on the ___ .\nThe office is ___ (next to / opposite) ___ .\nIt's about a ___ -minute walk." },
    { u: B('سأتأخر', 'I will be late'), p: "Hi ___ , I'm ___ (reason). I'll be about ___ minutes late.\nPlease ___ . Sorry about that." }
  ],
  words: [
    W('straight ahead', 'إلى الأمام مباشرة', 'in front of you, with no turn', 'Go straight ahead for two minutes.'),
    W('traffic lights', 'إشارة المرور', 'red, yellow and green lights on a street', 'Turn left at the traffic lights.'),
    W('opposite', 'مقابل', 'on the other side, face to face', 'The office is opposite the bank.'),
    W('corner', 'زاوية الشارع', 'where two streets meet', 'The café is on the corner.'),
    W('drop off', 'ينزل شخصاً من السيارة', 'to take a person somewhere and leave them there', 'Could you drop me off here?'),
    W('platform', 'رصيف القطار', 'where you wait for a train', 'The train leaves from platform 3.'),
    W('get off', 'ينزل من حافلة أو قطار', 'to leave a bus, a train or a plane', 'Get off at the next stop.'),
    W('small talk', 'كلام خفيف', 'short and friendly talk about easy things', 'Small talk helps before a meeting.')
  ],
  drills: [
    SAY('Turn left at the traffic lights, and take the second right.'),
    HEAR('اضغط **استمع**. شخص يصف لك الطريق إلى المكتب. اكتب: أين تنعطف، وفي أيّ اتجاه، وماذا يقابل المكتب.', 'Press **Listen**. Somebody gives you directions to the office. Write where you turn, which way, and what is opposite the office.',
      'Go straight ahead. Turn right at the traffic lights. The office is on your left, opposite the bank.',
      'turn right at the traffic lights; opposite the bank',
      [RU('\\b(turn|go|take a) right\\b', 'اتجاه الانعطاف', 'which way you turn'), RU('\\blights?\\b', 'أين تنعطف', 'where you turn'), RU('\\bbank\\b', 'ما يقابل المكتب', 'what is opposite the office')],
      ['turn left at the traffic lights, opposite the bank', 'turn right at the bank'],
      [B('سمعت right و left معاً: أيهما مع turn؟', 'You heard both right and left. Which one goes with turn?')]),
    FIX('How I can go to the station?', ['How can I go to the station?', 'How can I get to the station?', 'How do I get to the station?', 'How do I go to the station?'], [B('في السؤال، can قبل I.', 'In a question, can comes before I.')]),
    FIX("I'll be there after ten minutes.", ["I'll be there in ten minutes.", 'I will be there in ten minutes.'], [B('مدة من الآن: أيّ حرف جر؟', 'It is a time from now. Which preposition?')]),
    FREE('أنت عالق في الزحام، وستتأخر 15 دقيقة عن اجتماع مع Omar. اكتب له: السبب، والمدة، وماذا يفعلون، واعتذار.', 'You are in traffic, and will be 15 minutes late for a meeting with Omar. Write to him: the reason, how long, what they can do, and sorry.',
      "Hi Omar, I'm stuck in traffic. I'll be about 15 minutes late. Please start without me. Sorry about that.",
      [RU('\\bomar\\b', 'اسم الشخص', 'the name of the person'), RU('\\btraffic\\b', 'السبب', 'the reason'), RU('\\b(15|fifteen)\\b', 'المدة', 'how long'), RU('\\b(late|be there in)\\b', 'أنك ستتأخر: late', 'that you will be late: late'), RU('\\b(start|begin|wait|go ahead|move|go first)\\b', 'ماذا يفعلون: Please start …', 'what they can do: Please start …'), RU('\\b(sorry|apologi[sz]e|apologies)\\b', 'اعتذار', 'sorry')],
      ['Hi Omar, I will late.', "Hi Omar, I'm on my way. Traffic."],
      [B('أربع جمل قصيرة، والمدة برقم واضح.', 'Four short sentences, with a clear number for the time.')])
  ],
  read: [
    R('Cambridge Grammar — Imperative clauses', 'https://dictionary.cambridge.org/grammar/british-grammar/imperative-clauses-be-quiet', 'فعل الأمر: Go، Turn، Take. ومتى يكون مهذباً.', 'Commands: Go, Turn, Take. And when they are polite.'),
    R('Cambridge Grammar — Across, over or through?', 'https://dictionary.cambridge.org/grammar/british-grammar/across-over-or-through', 'كلمات تحتاجها في وصف الطريق.', 'Words that you need for directions.'),
    R('Wikivoyage — Business travel', 'https://en.wikivoyage.org/wiki/Business_travel', 'اقرأ Get around و Data security.', 'Read Get around, and Data security.')
  ],
  challenge: B('اختر مدينة تتكلم الإنجليزية، وافتح خريطتها. اختر فندقاً ومكتباً، واكتب الطريق بينهما في خمس جمل، ثم سجّلها كأنك تشرح لزميل بالهاتف. دعه، أو دع ذكاء اصطناعياً، يعيد عليك الطريق.', 'Choose a city where people speak English, and open its map. Choose a hotel and an office, and write the way between them in five sentences. Record it as if you explain it to a colleague by phone. Ask them, or an AI, to say it back to you.'),
  quiz: [
    Q(B('___ the bus here, and walk for two minutes.', '___ the bus here, and walk for two minutes.'), ['Get off', 'Get out of', 'Get in', 'Take off'], B('مع الحافلة والقطار get on و get off، ومع السيارة get in و out.', 'For a bus or a train: get on and get off. For a car: get in and out.')),
    Q(B('The café is ___ the bank. (وجهاً لوجه، والشارع بينهما)', 'The café is ___ the bank. (face to face, with the street between them)'), ['opposite', 'next to', 'behind', 'under'], B('opposite أو across from: على الجانب الآخر من الشارع.', 'opposite, or across from: on the other side of the street.')),
    Q(B('سؤال صحيح عن الطريق:', 'The correct question is:'), ['How do I get to the station?', 'How I get to the station?', 'How to go station?', 'Where I can the station?'], B('كلمة السؤال، ثم do، ثم I، ثم الفعل الأصلي get.', 'The question word, then do, then I, and then the base verb.')),
    Q(B("I'll be there ___ ten minutes.", "I'll be there ___ ten minutes."), ['in', 'after', 'since', 'at'], B('مدة نحسبها من الآن تأخذ in، ولا نقول after هنا.', 'A time that we count from now takes in, and not after.')),
    Q(B('ستتأخر. الرسالة الأفضل:', 'You will be late. The best message is:'), ["I'll be about 15 minutes late. Please start without me.", 'Traffic!!!', "I'm not there. I will explain it later.", 'Wait for me.'], B('فيها مدة واضحة، وتقول لهم ماذا يفعلون حتى تصل.', 'It has a clear time, and says what they can do until you arrive.')),
    Q(B("It's on me. في المطعم تعني:", "At a restaurant, It's on me means:"), [B('أنا أدفع', 'I pay'), B('سقط الطعام على ملابسي', 'the food fell on my clothes'), B('كل واحد يدفع نصيبه', 'each person pays a part'), B('الخطأ مني', 'it is my mistake')], B('دعوة لطيفة، وعكسها split the bill: كل واحد يدفع جزءاً.', 'It is a kind offer. To split the bill is the opposite.')),
    T(B('أكمل بكلمة واحدة: Turn right ___ the traffic lights.', 'Complete with one word: Turn right ___ the traffic lights.'), ['at'], B('نقطة محددة على الطريق تأخذ at: at the lights.', 'An exact point on the way takes at: at the lights.')),
    T(B('أكمل بكلمة واحدة: I am allergic ___ nuts.', 'Complete with one word: I am allergic ___ nuts.'), ['to'], B('allergic to، ثم اسم الطعام، وقلها بوضوح دائماً.', 'It is allergic to, and then the food. Always say it clearly.')),
    O(B('رتّب الطريق:', 'Put the directions in order:'), ['Leave the hotel and turn left.', 'Go straight ahead for two blocks.', 'Turn right at the traffic lights.', 'The office is on your right, next to the bank.'], B('نبدأ من باب الفندق، وننتهي بمكان المكتب نفسه.', 'We start at the door of the hotel, and finish at the office.'))
  ]
};
