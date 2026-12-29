const { B, Q, T, O } = require('../lib');
const SOL = `**1. Reply to the offer**
Hi Lina, thank you for the offer. I'm excited about the role. I was hoping for $2,300 a month. Based on the tasks and my projects, I think this is fair. Is there any flexibility on the salary? I can give you my answer by Thursday.

**2. Accept it**
Hi Lina, thank you. I'm happy to accept the offer. Just to confirm: $2,200 a month before tax, starting on 1 March, with two days a week at home. Please send me the contract to sign.

**3. Leave**
Hi Lina, I'd like to request annual leave from 10 to 14 March. Omar will cover for me, and I'll finish the report before I go. Is that OK with you?

**4. Hotel**
Hello, I'd like a single room for two nights, from 26 to 28 February. Is breakfast included? Can I cancel for free? Please send me a confirmation by email.

**5. First day, to the team**
Hi everyone, I'm Sara. I've just joined as a junior developer. I'll be working with Omar on the orders system. Outside work, I like football. I'm looking forward to working with you all.

**6. From the hotel to the office**
Leave the hotel and turn left. Go straight ahead for two blocks. Turn right at the traffic lights. The office is on your right, opposite the bank. It's about a ten-minute walk.

**7. Plan B messages**
- My flight was cancelled. What are my options? Can you put me on the next flight?
- Hi Omar, I'm stuck in traffic. I'll be about 15 minutes late. Please start without me. Sorry about that.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجهّز حزمة انتقال كاملة كأنك قبلت وظيفة في مدينة أخرى، ثم تؤدي الاختبار. يُفتح الأسبوع 23 عندما تحصل على 70% أو أكثر.', 'Prepare a full relocation pack, as if you had said yes to a job in another city. Then take the test. Week 23 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: اكتب رسالة تفاوض من أربع خطوات بلا نظر، ثم جملتين بـ unless.', 'Day 1: write the message with four steps without looking, and then two sentences with unless.'),
    B('اليوم 2: عرّف بنفسك للفريق بصوتك، وصحّح: an information, many works, equipments.', 'Day 2: introduce yourself to the team aloud, and correct: an information, many works, equipments.'),
    B('اليوم 3: انقل ثلاث جمل قالها لك أحد اليوم، بـ said و told.', 'Day 3: report three sentences that somebody said to you today, with said and told.'),
    B('اليوم 4: قل ما تقوله في كل محطة: check-in، والجوازات، والبوابة، والفندق.', 'Day 4: say what you say at each place: check-in, passport control, the gate and the hotel.'),
    B('اليوم 5: صف طريقاً تعرفه في خمس جمل، ثم اكتب رسالة تأخير.', 'Day 5: give directions for a way that you know in five sentences, and then write a message that you are late.'),
    B('من الأسبوع 21: قل تعريفك بنفسك في دقيقة، وقصة STAR واحدة.', 'From week 21: say your introduction in one minute, and one STAR story.')
  ],
  project: B('**حزمة الانتقال** في ملف واحد اسمه `relocation-pack.md`. تخيّل أنك حصلت على وظيفة في مدينة أخرى:\n1. رد على العرض فيه تفاوض خفيف.\n2. رسالة قبول فيها الأرقام والمواعيد.\n3. رسالة إلى HR: طلب إجازة بعد شهرين.\n4. رسالة حجز إلى فندق لأول ليلتين.\n5. رسالة أول يوم إلى الفريق.\n6. الطريق من الفندق إلى المكتب في خمس جمل، من خريطة حقيقية.\n7. رسالتا طوارئ: الرحلة أُلغيت، وأنت متأخر.\n\nثم سجّل **مكالمة تفاوض** من ثلاث دقائق مع صديق أو ذكاء اصطناعي.\n\nلا ترسل شيئاً إلى فندق أو شركة حقيقية، ولا تكتب رقم جواز سفرك في الملف.', '**Your relocation pack**, in one file called `relocation-pack.md`. Imagine that you got a job in another city:\n1. A reply to the offer that asks for something better.\n2. A message that accepts it, with the numbers and dates.\n3. A message to HR: a request for leave after two months.\n4. A message to a hotel for the first two nights.\n5. A first-day message to the team.\n6. The way from the hotel to the office in five sentences, from a real map.\n7. Two emergency messages: the flight was cancelled, and you are late.\n\nThen record **a call about the offer**, three minutes long, with a friend or an AI.\n\nDo not send anything to a real hotel or company, and do not write your passport number in the file.'),
  doneIf: [
    B('كل رسالة فيها طلب واحد واضح، وتاريخ مكتوب باسم الشهر.', 'Every message has one clear request, and dates with the name of the month.'),
    B('لا توجد I want في الملف كله.', 'There is no I want in the whole file.'),
    B('رسالة القبول فيها الراتب، وهل هو قبل الضريبة، ويوم البداية.', 'The message that accepts the offer has the pay, before or after tax, and the first day.'),
    B('شخص آخر تتبّع وصفك للطريق على الخريطة، ووصل إلى المكان الصحيح.', 'Another person followed your directions on the map, and arrived at the right place.'),
    B('في المكالمة طلبت مرة، وذكرت سبباً، وسألت عن شيء غير المال.', 'In the call you asked once, gave a reason, and asked about something that is not money.'),
    B('لا رقم جواز، ولا عنوان بيت، ولا بيانات حقيقية في الملف.', 'There is no passport number, home address or real private data in the file.')
  ],
  solution: B(SOL + '**لاحظ**\nالأسماء والأرقام متخيَّلة. انظر إلى الطول: أطول رسالة خمس جمل. الناس في العمل يقرؤون القصير، ويجيبون عن السؤال الواضح.', SOL + '**Notice**\nThe names and numbers are imagined. Look at the length: most messages have about five sentences. People at work read short messages, and answer clear questions.'),
  pitfalls: [
    B('قبول العرض في الهاتف فوراً. اشكر، واطلبه مكتوباً، وحدد يوماً للرد.', 'You say yes on the phone at once. Say thank you, ask for it in writing, and name a day for your answer.'),
    B('ترك العمل الحالي قبل توقيع العقد الجديد.', 'You leave your present job before you have signed the new contract.'),
    B('كتابة التاريخ أرقاماً فقط، فيُفهم `05/10` بمعنيين. اكتب اسم الشهر.', 'You write dates in numbers only, and `05/10` has two meanings. Write the name of the month.'),
    B('رسالة التأخير بعد بداية الاجتماع. أرسلها حين تعرف أنك ستتأخر.', 'You send the message after the meeting has started. Send it as soon as you know that you will be late.')
  ],
  test: [
    Q(B('الأشهر الثلاثة الأولى التي يجرّبونك فيها:', 'The first three months, when they see if you fit:'), ['probation', 'overtime', 'handover', 'layover'], B('فترة التجربة probation، ومدتها مكتوبة في العقد.', 'It is probation, and the contract says how long it is.')),
    Q(B('I was ___ for $2,300 a month.', 'I was ___ for $2,300 a month.'), ['hoping', 'hope', 'hoped', 'wanting to'], B('I was hoping for طلب لطيف، ومعناه الآن لا الماضي.', 'I was hoping for is a soft request, and it means now.')),
    Q(B('If they ___ the contract today, I can start in March.', 'If they ___ the contract today, I can start in March.'), ['send', 'will send', 'would sent', 'sending'], B('بعد If في الشرط الحقيقي مضارع بسيط، بلا will.', 'After If we use the present for a real condition, with no will.')),
    Q(B("I can't travel unless I ___ a visa.", "I can't travel unless I ___ a visa."), ['get', "don't get", 'will get', "won't get"], B('unless فيها النفي، فالفعل بعدها يبقى مثبتاً.', 'unless is already negative, so the verb after it is positive.')),
    Q(B('الراتب الذي يصلك فعلاً هو:', 'The pay that you really get is the pay:'), ['after tax', 'before tax', 'per year', 'in advance'], B('بعد الخصومات after tax، وقبلها before tax.', 'after tax is after money was taken out.')),
    Q(B('بعد التفاوض، تقبل كتابةً وتكرر الأرقام. لماذا؟', 'You accept in writing, and repeat the numbers. Why?'), [B('ليظهر أيّ خطأ الآن', 'so that a mistake shows up now'), B('لتبدو الرسالة أطول', 'so that the message looks longer'), B('لأنك لا تثق بأحد', 'because you trust nobody'), B('لتطلب المزيد', 'to ask for more')], B('التأكيد المكتوب يحميك أنت، ويحمي الشركة أيضاً.', 'When it is written, both you and the company are safe.')),
    Q(B('It has ___ in Dubai and Riyadh.', 'It has ___ in Dubai and Riyadh.'), ['branches', 'headquarter', 'staffs', 'shifts'], B('المقر headquarters واحد، والفروع branches كثيرة.', 'There is one headquarters, and there are many branches.')),
    Q(B('كلمة عن كل من يعمل في الشركة:', 'All the people who work in a company are the:'), ['staff', 'employers', 'candidates', 'a staff'], B('staff للمجموعة كلها، ولشخص واحد member of staff.', 'staff is for all of them. One person is a member of staff.')),
    Q(B('I need ___ about the new system.', 'I need ___ about the new system.'), ['some information', 'an information', 'informations', 'many information'], B('information لا تُعد، فلا an قبلها ولا s بعدها.', 'We do not count information: no an, and no s.')),
    Q(B('The equipment ___ new.', 'The equipment ___ new.'), ['is', 'are', 'were', 'have'], B('equipment لا تُعد، والفعل معها مفرد دائماً.', 'We do not count equipment, and its verb is singular.')),
    Q(B('How ___ tasks are left?', 'How ___ tasks are left?'), ['many', 'much', 'little', 'more'], B('task تُعد، فنسأل عنها بـ many لا بـ much.', 'We count tasks, so we ask with many.')),
    Q(B("I've just joined ___ a junior developer.", "I've just joined ___ a junior developer."), ['as', 'like', 'for', 'to'], B('اسم الوظيفة يأتي بعد as، والمعنى: انضممت بصفتي مطوراً.', 'The name of the job comes after as, with a or an.')),
    Q(B('Am I ___ to fill in this form? (هل هذا مطلوب مني؟)', 'Am I ___ to fill in this form? (do they expect it from me?)'), ['supposed', 'suppose', 'must', 'should'], B('التعبير be supposed to يحتاج النهاية ed دائماً.', 'The phrase be supposed to always has the d at the end.')),
    Q(B('Omar will ___ for me next week. (يقوم بعملي)', 'Omar will ___ for me next week. (he does my work)'), ['cover', 'resign', 'request', 'check'], B('نقول cover for ثم اسم الشخص: يقوم بعمله أثناء غيابه.', 'cover for a person is to do their work while they are away.')),
    Q(B("You ___ share your password. (ممنوع)", "You ___ share your password. (it is not allowed)"), ["mustn't", "don't have to", "needn't", "don't must"], B("mustn't للمنع، أما don't have to فمعناها غير ضروري.", "mustn't is not allowed. don't have to is not needed.")),
    Q(B('She ___ me that the office was closed.', 'She ___ me that the office was closed.'), ['told', 'said', 'asked', 'spoke'], B('told يأتي بعدها الشخص مباشرة، و said لا.', 'A person comes right after told, and not after said.')),
    Q(B('Lina: I can help. نقلها: Lina said she ___ help.', 'Lina: I can help. We report: Lina said she ___ help.'), ['could', 'can to', 'will', 'had'], B('في الكلام المنقول can ترجع إلى الماضي: could.', 'When we report it, can goes into the past: could.')),
    Q(B('تترك العمل بقرارك أنت:', 'You leave a job, and it is your decision. You:'), ['resign', 'are fired', 'are laid off', 'commute'], B('resign قرارك، و be laid off قرار الشركة.', 'resign is your decision. To be laid off is the decision of the company.')),
    Q(B('مريض اليوم. أفضل بداية:', 'You are sick today. The best start:'), ["I'm not feeling well today, so I won't be able to work.", 'I have sick.', 'I will not come today, bye.', 'I am patient today.'], B('patient اسم المريض عند الطبيب، ومعناها أيضاً صبور.', 'A patient is a person at a doctor, and patient also means able to wait.')),
    Q(B('رحلة ذهاب بلا عودة:', 'A trip with no way back is:'), ['one-way', 'round trip', 'direct', 'delayed'], B('one-way ذهاب فقط، و direct بلا توقف في الطريق.', 'one-way is only there. direct is a flight that does not stop.')),
    Q(B('وقت الانتظار بين رحلتين:', 'The time that you wait between two flights is:'), ['a layover', 'a handover', 'overtime', 'a platform'], B('layover توقف بين رحلتين، و handover تسليم العمل.', 'A layover is between flights. A handover is about work.')),
    Q(B('في الجوازات: How long are you staying?', 'At passport control: How long are you staying?'), ['Three days.', 'At the City Hotel.', 'On business.', 'Since Sunday.'], B('السؤال عن مدة الإقامة، فنجيب بعدد الأيام فقط ولا نزيد.', 'It asks for a length of time, so we give the number of days.')),
    Q(B('لم تلحق بالطائرة:', 'The plane left without you:'), ['I missed my flight.', 'I lost my flight.', 'I left my flight.', 'I dropped my flight.'], B('miss لما يفوتك في وقته، و lose لما يضيع منك.', 'We miss something that has a time. We lose a thing.')),
    Q(B('مشكلة في غرفة الفندق. الأفضل:', 'There is a problem in your hotel room. The best way:'), ["The shower isn't working. Could someone take a look?", 'This hotel is terrible!', 'Shower!', 'The shower is not work.'], B('نذكر المشكلة أولاً بهدوء، ثم نطلب بأدب بصيغة سؤال.', 'The problem first, and then a polite request.')),
    Q(B('We ___ the train at the next stop.', 'We ___ the train at the next stop.'), ['get off', 'get out', 'get in', 'get up'], B('القطار والحافلة مع on و off، والسيارة مع in و out.', 'on and off are for trains and buses. in and out are for cars.')),
    Q(B('Excuse me, how ___ to the station?', 'Excuse me, how ___ to the station?'), ['do I get', 'I get', 'I can get', 'get I'], B('في السؤال المباشر يأتي الفعل المساعد do قبل الفاعل I.', 'In a question, do comes before I.')),
    Q(B('الشركة تحتاج ورقة لترد لك ثمن التاكسي. تطلب:', 'Your company needs a paper to pay you back for the taxi. You ask for:'), ['a receipt', 'a recipe', 'a boarding pass', 'a reference'], B('receipt إيصال ولا تُنطق p، و recipe وصفة طعام.', 'A receipt has a silent p. A recipe is for food.')),
    Q(B('من الأسبوع 21: I look forward to ___ the team.', 'From week 21: I look forward to ___ the team.'), ['meeting', 'meet', 'met', 'have met'], B('كلمة to هنا حرف جر، وبعد حرف الجر يأتي الفعل بـ ing.', 'Here to is a preposition, so the verb takes ing.')),
    Q(B('من الأسبوع 21: في STAR، ماذا فعلت أنت؟', 'From week 21: in STAR, what you did is the:'), ['Action', 'Situation', 'Task', 'Result'], B('جزء Action هو أطول أجزاء القصة، ونقول فيه I لا we.', 'The action is the longest part, and we say I there.')),
    Q(B('من الأسبوع 21: If I had more time, I ___ more tests.', 'From week 21: If I had more time, I ___ more tests.'), ['would add', 'will add', 'added', 'would added'], B('موقف متخيَّل: ماضٍ بعد If، ثم would وفعل أصلي.', 'It is imagined: a past form after If, and then would.')),
    Q(B('من الأسبوع 20: 12 rows need to be ___ .', 'From week 20: 12 rows need to be ___ .'), ['checked', 'check', 'checking', 'checks'], B('بعد need to be يأتي التصريف الثالث للفعل.', 'After need to be we use the third form.')),
    Q(B('من الأسبوع 19: The price rose ___ 20%. (مقدار الزيادة)', 'From week 19: The price rose ___ 20%. (the size of the change)'), ['by', 'to', 'at', 'until'], B('نستعمل by لمقدار التغيّر، ونستعمل to للرقم الجديد نفسه.', 'by gives the size of the change, and to gives the new number.')),
    T(B("أكمل بكلمة واحدة: I'd like to take Sunday ___ . (يوم إجازة)", "Complete with one word: I'd like to take Sunday ___ . (a free day)"), ['off'], B('العبارة take a day off تعني أن تأخذ يوماً بلا عمل.', 'To take a day off is to have a day with no work.')),
    T(B('أكمل بكلمة واحدة: WFH means “work from ___”.', 'Complete with one word: WFH means “work from ___”.'), ['home'], B('اختصار شائع في رسائل العمل، ويُكتب عادة في الحالة أو التقويم.', 'A common short form in work messages, often seen in a status or a calendar.')),
    T(B('أكمل بكلمة واحدة: He asked ___ I could start in March. (نعم أو لا)', 'Complete with one word: He asked ___ I could start in March. (yes or no)'), ['if', 'whether'], B('السؤال الذي جوابه نعم أو لا ننقله بـ if أو whether.', 'We report a yes or no question with if or whether.')),
    T(B('أكمل بكلمة واحدة: The flight is delayed ___ an hour.', 'Complete with one word: The flight is delayed ___ an hour.'), ['by'], B('مقدار التأخير يأتي دائماً بعد حرف الجر by في الإعلانات.', 'The size of the delay comes after by.')),
    T(B("أكمل بكلمة واحدة: I'll be there ___ ten minutes.", "Complete with one word: I'll be there ___ ten minutes."), ['in'], B('المدة المحسوبة من الآن تأخذ in، لا after.', 'A time that we count from now takes in, and not after.')),
    T(B('أكمل بكلمة واحدة: Go straight ___ , and then turn left.', 'Complete with one word: Go straight ___ , and then turn left.'), ['ahead', 'on'], B('straight ahead: إلى الأمام بلا أيّ انعطاف.', 'straight ahead is in front of you, with no turn.')),
    T(B('من الأسبوع 21. أكمل بكلمة واحدة: I want to apply ___ this role.', 'From week 21. Complete with one word: I want to apply ___ this role.'), ['for'], B('apply for مع الوظيفة، و apply to مع الشركة.', 'We apply for a job, and apply to a company.')),
    O(B('رتّب من العرض إلى العمل:', 'Put it in order, from the offer to the job:'), ['The offer arrives.', 'You ask for a better salary.', 'You accept in writing.', 'You sign the contract.', 'You start work.'], B('عرض، ثم تفاوض، ثم قبول، ثم عقد، ثم أول يوم.', 'The offer, the talk, your yes, the contract, and the first day.')),
    O(B('رتّب طلب الإجازة:', 'Put the request in order:'), ['Hi Lina,', "I'd like to request leave from 10 to 14 March.", 'Omar will cover for me.', 'Is that OK with you?'], B('تحية، ثم التواريخ، ثم من يغطي عملك، ثم سؤال في الآخر.', 'A greeting, the dates, who covers, and a question.')),
    O(B('رتّب المطار:', 'Put the airport in order:'), ['Give them your big bag at check-in.', 'Take out your laptop at security.', 'Go to the gate.', 'Get on the plane.'], B('الحقيبة، ثم التفتيش، ثم البوابة، ثم الطائرة.', 'The bag, security, the gate, and the plane.'))
  ]
};
