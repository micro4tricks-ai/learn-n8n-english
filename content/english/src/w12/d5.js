const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('مكالمات الهاتف والفيديو', 'Phone and video calls'),
  goal: B('تبدأ مكالمة وتنهيها، وتترك رسالة صوتية، وتتصرف عندما ينقطع الصوت أو لا تفهم، وتثبت ما اتفقتم عليه.', 'Start and end a call, leave a voicemail, handle bad sound or words that you did not catch, and confirm what you agreed on.'),
  learn: [
    L(B('ابدأ المكالمة', 'Start the call'),
      B("- **Hello, this is Karim from** the web team. (لا I am Karim)\n- **Could I speak to** Ms Hassan, please?\n- **I'm calling about** the invoice.\n- **Is this a good time?**\n\nإذا سألوا عنك أنت: **Speaking.** أي: أنا هو.\n\nوإذا أجبت أنت لغيرك:\n- **Who's calling, please?**\n- **Hold on**, I'll **put you through**. (أحوّلك إليه)", "- **Hello, this is Karim from** the web team. (not I am Karim)\n- **Could I speak to** Ms Hassan, please?\n- **I'm calling about** the invoice.\n- **Is this a good time?**\n\nThey ask for you? Say: **Speaking.** It means: that's me.\n\nYou answer for another person?\n- **Who's calling, please?**\n- **Hold on**, I'll **put you through**. (I'll connect you)"),
      "Hello, this is Karim from the web team. Could I speak to Ms Hassan, please?",
      B('على الهاتف نقول This is Karim، ونسأل Who\'s calling? وليس Who are you?', "On the phone we say This is Karim, and we ask Who's calling? and not Who are you?")),
    L(B('غير موجود؟ اترك رسالة', 'Not there? Leave a message'),
      B("- She's not at her desk. **Can I take a message?**\n- **Could you ask her to call me back?**\n\n**رسالة صوتية** في أقل من 30 ثانية:\n1. الاسم: Hi, this is Karim.\n2. السبب: I'm calling about the May report.\n3. الطلب: Could you call me back before three?\n4. الرقم ببطء، **مرتين**.\n\nالرقم رقماً رقماً: 0 تُقرأ oh أو zero، و 55 تُقرأ double five.", "- She's not at her desk. **Can I take a message?**\n- **Could you ask her to call me back?**\n\n**A voicemail** in under 30 seconds:\n1. your name: Hi, this is Karim.\n2. the reason: I'm calling about the May report.\n3. the request: Could you call me back before three?\n4. your number, slowly, **two times**.\n\nSay a number digit by digit: 0 is oh or zero, and 55 is double five."),
      'Hi, this is Karim. Could you call me back before three? My number is 555 0142.',
      B("✗ I'll call you back إذا كنت أنت من سيتصل أول مرة. call back تعني الرد على اتصال سابق.", 'Do not say call back for a first call. To call back is to answer an earlier call.')),
    L(B('الصوت سيئ، أو لم تفهم', "Bad sound, or you didn't understand"),
      B("**الصوت**:\n- Sorry, **you're breaking up**. (صوتك يتقطع)\n- I think **you're on mute**.\n- Can you hear me now?\n- The line is bad. **I'll call you back.**\n\n**لم تفهم**:\n- Sorry, **I didn't catch that**. (لم ألتقط ما قلت)\n- **Could you say that again**, more slowly?\n- **Could you spell that**, please?\n- **Do you mean** Tuesday or Thursday?\n\nالطلب بالإعادة احتراف، لا ضعف. أما التظاهر بالفهم فيكلّف كثيراً.", "**The sound**:\n- Sorry, **you're breaking up**. (I hear only parts of it)\n- I think **you're on mute**.\n- Can you hear me now?\n- The line is bad. **I'll call you back.**\n\n**You didn't understand**:\n- Sorry, **I didn't catch that**.\n- **Could you say that again**, more slowly?\n- **Could you spell that**, please?\n- **Do you mean** Tuesday or Thursday?\n\nIt is professional to ask again. It costs much more to say yes to something that you did not understand."),
      "Sorry, I didn't catch that. Do you mean Tuesday or Thursday?",
      B('✗ Repeat! أمر قاسٍ. قل Could you say that again?', '✗ Repeat! It is too hard. Say Could you say that again?')),
    L(B('can و could و be able to', 'can, could and be able to'),
      B("**القدرة**:\n- الآن: I **can** hear you.\n- الماضي عموماً: I **could** read when I was four.\n- مرة واحدة ونجحت: The line was bad, but I **was able to** hear the date.\n- المستقبل: I'll **be able to** join at three.\n- بعد have أو might: I **haven't been able to** log in.\n\nفي النفي couldn't تصلح دائماً: I **couldn't** open the link.\n\nلا تجمع can مع will: ✗ I will can.", "**Ability**:\n- now: I **can** hear you.\n- the past, in general: I **could** read when I was four.\n- one time, and it worked: The line was bad, but I **was able to** hear the date.\n- the future: I'll **be able to** join at three.\n- after have or might: I **haven't been able to** log in.\n\nIn the negative, couldn't is always fine: I **couldn't** open the link.\n\nNever put can after will: ✗ I will can."),
      "I couldn't join yesterday, but I'll be able to join today.",
      B('✗ I could fix it yesterday لمرة نجحت فيها. قل I was able to fix it، أو ببساطة I fixed it.', '✗ I could fix it yesterday, for one time that worked. Say I was able to fix it, or just I fixed it.')),
    L(B('أنهِ المكالمة وثبّت الاتفاق', 'End the call and confirm the agreement'),
      B("قبل النهاية:\n- **Just to confirm**: you'll send the file today, and I'll test it tomorrow.\n- **Is that right?**\n- **Is there anything else?**\n\nالنهاية:\n- Thanks for your time. **I'll send you a summary by email.**\n\nثم خلال ساعة **إيميل ملخص**: ما اتفقنا عليه، ومن يفعل ماذا، ومتى. ما لم يُكتب يُنسى، أو يتذكره كل شخص بطريقته.", "Before the end:\n- **Just to confirm**: you'll send the file today, and I'll test it tomorrow.\n- **Is that right?**\n- **Is there anything else?**\n\nThe end:\n- Thanks for your time. **I'll send you a summary by email.**\n\nThen write **a summary email** within an hour: what you agreed on, who does what, and when. If it is not written, people forget it, or each person remembers it in a different way."),
      "Just to confirm: you'll send the file today, and I'll test it tomorrow. Is that right?",
      B('تريد تسجيل المكالمة؟ اسأل أولاً: Do you mind if I record this? وانتظر الموافقة من الجميع.', 'Do you want to record the call? Ask first: Do you mind if I record this? Wait until everybody agrees.'))
  ],
  practice: [
    P('رتّب المكالمة بصوت عالٍ: I\'m calling about my order. / Hello, this is Lina. / Hold on, please. / Could I speak to Omar?', "Put the call in order and say it out loud: I'm calling about my order. / Hello, this is Lina. / Hold on, please. / Could I speak to Omar?",
      "Hello, this is Lina. Could I speak to Omar? I'm calling about my order. — Hold on, please.", "Hello, this is Lina. Could I speak to Omar? I'm calling about my order. — Hold on, please."),
    P('سجّل بهاتفك رسالة صوتية أقل من 30 ثانية: الاسم، والسبب، والطلب، والرقم مرتين. ثم استمع إليها: هل تستطيع كتابة الرقم؟', 'Record a voicemail on your phone in under 30 seconds: name, reason, request, and the number two times. Listen to it. Can you write the number down?',
      'إذا لم تستطع أنت كتابة الرقم، فلن يستطيع غيرك. أبطئ وسجّل مرة أخرى.', 'If you cannot write the number down, nobody can. Go slower and record it again.'),
    P('ماذا تقول؟ الصوت يتقطع / المتحدث يتكلم ولا صوت / لم تفهم اسماً / لم تفهم هل قال 15 أم 50.', 'What do you say? The sound comes and goes / somebody talks and there is no sound / you did not understand a name / you are not sure about 15 or 50.',
      "Sorry, you're breaking up. / I think you're on mute. / Could you spell that, please? / Do you mean one five or five zero?", "Sorry, you're breaking up. / I think you're on mute. / Could you spell that, please? / Do you mean one five or five zero?"),
    P("أكمل بـ can أو couldn't أو be able to: I ___ hear you well now. / Yesterday I ___ open the file. / Next week I'll ___ help you.", "Complete with can, couldn't or be able to: I ___ hear you well now. / Yesterday I ___ open the file. / Next week I'll ___ help you.",
      "can / couldn't / be able to", "can / couldn't / be able to"),
    P('تهجَّ اسمك وبريدك بصوت عالٍ بالإنجليزية. علامة @ تُقرأ at، والنقطة dot، و - تُقرأ hyphen أو dash.', 'Spell your name and an email address out loud. We say at for @, dot for the point, and hyphen or dash for -.',
      'مثل: K-A-R-I-M, karim dash web at example dot com', 'Like: K-A-R-I-M, karim dash web at example dot com'),
    P('اكتب ملخص مكالمة من 4 أسطر: ما اتفقتم عليه، ومن يفعل ماذا، ومتى.', 'Write the summary of a call in 4 lines: what you agreed on, who does what, and when.',
      'مثل: Thanks for the call today. Just to confirm: Omar will send the logo by Tuesday. I will update the page on Wednesday. We will check it together on Thursday at 11.', 'Like: Thanks for the call today. Just to confirm: Omar will send the logo by Tuesday. I will update the page on Wednesday. We will check it together on Thursday at 11.')
  ],
  code: [
    { u: B('رسالة صوتية', 'A voicemail'), p: "Hi, this is ___ from ___.\nI'm calling about ___.\nCould you call me back ___?\nMy number is ___. Again, that's ___." },
    { u: B('تثبيت الاتفاق', 'Confirming the agreement'), p: "Just to confirm: you'll ___ by ___, and I'll ___.\nIs that right?" }
  ],
  words: [
    W('hold on', 'انتظر لحظة', 'wait for a short time', 'Hold on, I need to find the file.'),
    W('put through', 'يحوّل المكالمة', 'to connect a phone call to another person', "I'll put you through to Omar."),
    W('call back', 'يعاود الاتصال', 'to phone a person who phoned you', 'I will call you back in ten minutes.'),
    W('leave a message', 'يترك رسالة', 'to give words for a person who is not there', 'Would you like to leave a message?'),
    W('voicemail', 'رسالة صوتية', 'a spoken message on a phone', 'I left you a voicemail.'),
    W('breaking up', 'صوته يتقطع', 'when the sound of a call comes and goes', "You're breaking up."),
    W('mute', 'كتم الصوت', 'with the sound off', "You're on mute."),
    W('spell', 'يتهجى', 'to say or write the letters of a word', 'Could you spell your name?')
  ],
  drills: [
    FIX('I will can join the call at three.', ["I will be able to join the call at three.", "I'll be able to join the call at three.", 'I can join the call at three.'], [B('لا تجتمع will مع can. ما بديل can للمستقبل؟', 'will and can do not go together. What do we use for ability in the future?')]),
    FIX("Hello, I'm Karim from the web team speaking to.", ['Hello, this is Karim from the web team.', 'Hello, this is Karim from the web team speaking.'], [B('على الهاتف نقدم أنفسنا بـ this is.', 'On the phone we give our name with this is.')]),
    WRITE("لم تلتقط ما قاله المتحدث. قل ذلك بالإنجليزية: ابدأ بـ Sorry, I didn't واستخدم catch.", "You did not hear the words well. Say so: start with Sorry, I didn't, and use catch.", ["Sorry, I didn't catch that.", 'Sorry, I did not catch that.', "Sorry, I didn't catch what you said."],
      [B("didn't ثم الفعل الأصلي catch ثم that.", "didn't, then the base verb catch, and then that.")]),
    SAY('Could you say that again, please?'),
    FREE("اكتب رسالة صوتية في 4 جمل أو أكثر: this is مع اسم، و I'm calling about، وطلب بـ Could you call me back، و My number is مع رقم.", "Write a voicemail in 4 sentences or more: this is and a name, I'm calling about, a request with Could you call me back, and My number is with a number.",
      "Hi, this is Karim from the web team. I'm calling about the May report. Could you call me back before three? My number is 555 0142.",
      [SENT(4), RU('\\bthis is \\w+', '`this is` ثم اسم', '`this is` and a name'), RU("\\bi('m| am) calling (about|to)\\b", "`I'm calling about`", "`I'm calling about`"), RU('\\bcould you call me back\\b[^.!?]*\\?', '`Could you call me back … ?`', '`Could you call me back … ?`'), RU('\\bmy number is [^.!?]*\\d', '`My number is` ثم رقم', '`My number is` and a number')],
      ["Hi, I am Karim. I'm calling about the report. Could you call me back? My number is 555 0142.", "Hi, this is Karim. I'm calling about the report. Call me back. My number is 555 0142."],
      [B('القالب الأول في قسم الكود هو الرسالة كلها.', 'The first pattern in the code section is the full message.')])
  ],
  read: [
    R('Cambridge Grammar — Telephoning', 'https://dictionary.cambridge.org/grammar/british-grammar/telephoning', 'اقرأ كيف نبدأ المكالمة وكيف ننهيها، وقل الجمل بصوت عالٍ.', 'Read how we start and end a call, and say the sentences out loud.'),
    R('Cambridge Grammar — Could', 'https://dictionary.cambridge.org/grammar/british-grammar/could', 'اقرأ قسمي Past achievement و Ability فقط.', 'Read only the parts Past achievement and Ability.'),
    R('Cambridge Grammar — Be able to', 'https://dictionary.cambridge.org/grammar/british-grammar/be-able-to', 'اقرأ قسم Be able to، وقارن could بـ was able to.', 'Read the part Be able to, and compare could with was able to.')
  ],
  challenge: B('اتصل بصديق وأجريا مكالمة عمل من دقيقتين بالإنجليزية: تعريف، وسبب، وسؤال، وتثبيت. ثم اكتب ملخصها في أربعة أسطر.', 'Call a friend and act out a two-minute work call in English: who you are, the reason, a question, and a confirmation. Then write the summary in four lines.'),
  quiz: [
    Q(B('على الهاتف تعرّف بنفسك هكذا:', 'On the phone you give your name like this:'), ['This is Lina from support.', 'Here I am Lina of support speaking you.', 'I Lina.', 'Who is Lina?'], B('على الهاتف نستخدم This is قبل الاسم، لا I am.', 'On the phone we use This is before the name.')),
    Q(B('A: Could I speak to Karim? وأنت Karim. تقول:', 'A: Could I speak to Karim? You are Karim. You say:'), ['Speaking.', 'He is speaking to you by phone.', 'I speak.', 'Who are you?'], B('كلمة واحدة على الهاتف معناها: أنا هو، تفضل.', 'This one word means: that is me, go on.')),
    Q(B("Sorry, you're breaking up. المشكلة:", "Sorry, you're breaking up. The problem is:"), [B('الصوت يتقطع', 'the sound comes and goes'), B('الشخص غاضب ويريد إنهاء المكالمة', 'the person is angry and wants to stop'), B('الهاتف انكسر', 'the phone is broken'), B('الاجتماع انتهى', 'the meeting is over')], B('تصف الاتصال الضعيف، ولا علاقة لها بالكسر.', 'It describes a weak connection, and nothing is broken.')),
    Q(B('لم تفهم اسم الشركة. أفضل جملة:', 'You did not understand the name of the company. The best sentence is:'), ['Could you spell that, please?', 'Yes, yes, OK, I know it very well.', 'Repeat!', 'What?'], B('تهجئة الاسم تعطيك الحروف بدقة، والطلب مهذب.', 'You get the exact letters, and the request is polite.')),
    Q(B("I'll ___ send it tonight.", "I'll ___ send it tonight."), ['be able to', 'can', 'could', 'able'], B("بعد will نستخدم be able to، لأن can لا تأتي بعدها.", 'After will we use be able to, because can does not come after will.')),
    Q(B('The line was bad, but in the end I ___ hear the address.', 'The line was bad, but in the end I ___ hear the address.'), ['was able to', 'could to', 'can', 'am able'], B('حدث مرة واحدة في الماضي ونجح: was able to.', 'It was one time in the past, and it worked: was able to.')),
    T(B('أكمل بكلمة واحدة: Just to ___: we meet on Sunday at ten.', 'Complete with one word: Just to ___: we meet on Sunday at ten.'), ['confirm', 'check'], B('Just to confirm تثبت الاتفاق قبل نهاية المكالمة.', 'Just to confirm makes the agreement clear before the call ends.')),
    T(B("أكمل بكلمة واحدة: We can't hear you. You're on ___.", "Complete with one word: We can't hear you. You're on ___."), ['mute'], B('on mute تعني أن صوت الميكروفون مغلق عندك.', 'on mute means that the sound of your microphone is off.')),
    O(B('رتّب الرسالة الصوتية:', 'Put the voicemail in order:'), ['Hi, this is Sara from the design team.', "I'm calling about the new logo.", 'Could you call me back today?', 'My number is 555 0117.'], B('الاسم، ثم السبب، ثم الطلب، ثم الرقم ببطء.', 'The name, the reason, the request, and then the number, slowly.'))
  ]
};
