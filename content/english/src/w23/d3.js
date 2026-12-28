const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('تعرّف على أشخاص جدد', 'Meet new people'),
  goal: B('تبدأ حديثاً في لقاء أو مكالمة، وتتكلم عن هواياتك، وتُبقي الحديث حياً، ثم تتابع برسالة في اليوم نفسه.', 'Start a talk at an event or on a call, speak about your hobbies, keep the talk going, and then write a message on the same day.'),
  learn: [
    L(B('ابدأ الحديث', 'Start the talk'),
      B("في مؤتمر أو لقاء:\n- **Hi, I'm Sara. Is this seat free?**\n- **What brings you here?** (لماذا جئت؟)\n- **What did you think of** the last talk?\n- **What are you working on these days?**\n- **How did you get into** automation? (كيف بدأت؟)\n\nأسئلة تبدأ بـ What و How تفتح الحديث. وأسئلة نعم أو لا تغلقه:\n✗ Do you like your job?\n✓ **What do you like about** your job?\n\n**these days** = في هذه الفترة، ومعها be + ing.", "At a conference or a meeting:\n- **Hi, I'm Sara. Is this seat free?**\n- **What brings you here?** (why did you come?)\n- **What did you think of** the last talk?\n- **What are you working on these days?**\n- **How did you get into** automation? (how did you start?)\n\nQuestions with What and How open a talk. Yes or no questions close it:\n✗ Do you like your job?\n✓ **What do you like about** your job?\n\n**these days** = around now, and we use it with be and ing."),
      'What are you working on these days?',
      B("✗ What's your work? ✓ What do you do?", "✗ What's your work? ✓ What do you do?")),
    L(B('أبقِ الحديث حياً', 'Keep it going'),
      B("ثلاث حركات:\n1. **ردّ فعل**: Really? / **That sounds interesting.** / Oh, nice.\n2. **سؤال تكملة** من كلامه هو: You said clinics. **How does that work?**\n3. **شيء عنك**: **I had the same problem** last year.\n\nتتفق مع كلامه:\n- I like it. / **So do I.** أو **Me too.**\n- I don't like it. / **Neither do I.** أو **Me neither.**\n- I'm new here. / **So am I.**\n\nالفعل المساعد يتبع جملته: I **am** → So **am** I. و I **like** → So **do** I. و I **went** → So **did** I.", "Three moves:\n1. **A reaction**: Really? / **That sounds interesting.** / Oh, nice.\n2. **A question** from what they said: You said clinics. **How does that work?**\n3. **Something about you**: **I had the same problem** last year.\n\nYou agree with them:\n- I like it. / **So do I.** or **Me too.**\n- I don't like it. / **Neither do I.** or **Me neither.**\n- I'm new here. / **So am I.**\n\nThe small verb follows their sentence: I **am** → So **am** I. I **like** → So **do** I. I **went** → So **did** I."),
      'That sounds interesting. How does that work?',
      B('✗ Me too, I don’t like it. ✓ Me neither. / Neither do I.', '✗ Me too, I don’t like it. ✓ Me neither. / Neither do I.')),
    L(B('الهوايات والآراء', 'Hobbies and opinions'),
      B("- **I'm into** photography. (أحبه كثيراً)\n- **I'm interested in** maps.\n- **I enjoy** cook**ing**.\n- **I'm a big fan of** football.\n- **I'm not really into** video games. (رفض لطيف)\n- **I can't stand** wait**ing**. (قوي: لا أطيق)\n- **It's not really my thing.**\n\nبعد **enjoy** و **can't stand** وحروف الجر: فعل بـ **ing**.\nبعد **like** و **love**: ing أو to، والمعنى قريب.\n✗ I enjoy to cook. ✓ I enjoy cooking.\n\nوتسأل: **What do you do in your free time?**", "- **I'm into** photography. (I like it a lot)\n- **I'm interested in** maps.\n- **I enjoy** cook**ing**.\n- **I'm a big fan of** football.\n- **I'm not really into** video games. (a kind way to say no)\n- **I can't stand** wait**ing**. (strong: I hate it)\n- **It's not really my thing.**\n\nAfter **enjoy**, **can't stand** and prepositions, the verb takes **ing**.\nAfter **like** and **love**: ing or to, with nearly the same meaning.\n✗ I enjoy to cook. ✓ I enjoy cooking.\n\nYou ask: **What do you do in your free time?**"),
      "I'm into photography, and I enjoy cooking.",
      B('✗ My hobby is to football. ✓ I play football. / I enjoy playing football.', '✗ My hobby is to football. ✓ I play football. / I enjoy playing football.')),
    L(B('ing أم ed؟', 'ing or ed?'),
      B("- **ing** لما يسبب الشعور: The talk was **interesting**. The meeting was **boring**.\n- **ed** لمن يشعر: I was **interested**. I was **bored**.\n\n| الشيء | أنا |\n|---|---|\n| exciting | excited |\n| tiring | tired |\n| confusing | confused |\n| surprising | surprised |\n\n✗ I am boring. تعني: أنا شخص ممل!\n✓ I am **bored**.\n\nوحروف الجر: interested **in**، و excited **about**، و tired **of**، و surprised **by**.", "- **ing** is for the thing that makes the feeling: The talk was **interesting**. The meeting was **boring**.\n- **ed** is for the person who feels it: I was **interested**. I was **bored**.\n\n| The thing | Me |\n|---|---|\n| exciting | excited |\n| tiring | tired |\n| confusing | confused |\n| surprising | surprised |\n\n✗ I am boring. This says that people get tired of you!\n✓ I am **bored**.\n\nPrepositions: interested **in**, excited **about**, tired **of**, surprised **by**."),
      'The talk was interesting, and I was surprised by the numbers.',
      B('✗ I am interesting in your project. ✓ I am interested in your project.', '✗ I am interesting in your project. ✓ I am interested in your project.')),
    L(B('اختم وتابع', 'Finish, and follow up'),
      B("**تنهي الحديث**:\n- **It was great talking to you.**\n- **Can I add you on LinkedIn?** / **Let's keep in touch.**\n- **I'll let you go.** (لا أريد أن آخذ وقتك)\n\n**في اليوم نفسه** ترسل:\n```\nHi Mona, it was great talking to you today\nabout bookings for clinics.\nHere is the tool I mentioned: example.com/tool\nLet's keep in touch.\nSara\n```\n\n- أين التقيتما، وشيء واحد من الحديث.\n- أعط شيئاً قبل أن تطلب شيئاً.\n- لا تطلب وظيفة في أول رسالة.\n\nلم يرد؟ لا بأس، ولا ترسل ثلاث رسائل.", "**You finish the talk**:\n- **It was great talking to you.**\n- **Can I add you on LinkedIn?** / **Let's keep in touch.**\n- **I'll let you go.** (I do not want to take more of your time)\n\n**On the same day** you send:\n```\nHi Mona, it was great talking to you today\nabout bookings for clinics.\nHere is the tool I mentioned: example.com/tool\nLet's keep in touch.\nSara\n```\n\n- Where you met, and one thing from the talk.\n- Give something before you ask for something.\n- Do not ask for a job in the first message.\n\nNo answer? That is fine. Do not send three messages."),
      'It was great talking to you. Can I add you on LinkedIn?',
      B('طلب إضافة بلا كلمة واحدة يُنسى. جملة عن مكان اللقاء تكفي.', 'People forget a request with no words. One sentence about where you met is enough.'))
  ],
  practice: [
    P('حوّل إلى أسئلة مفتوحة: Do you like your job? / Is the talk good? / Do you work with data?', 'Make open questions: Do you like your job? / Is the talk good? / Do you work with data?',
      'What do you like about your job? / What did you think of the talk? / What kind of data do you work with?', 'What do you like about your job? / What did you think of the talk? / What kind of data do you work with?'),
    P("وافق: I'm tired. / I like tea. / I don't like meetings. / I went to Cairo.", "Agree: I'm tired. / I like tea. / I don't like meetings. / I went to Cairo.",
      'So am I. / So do I. / Neither do I. / So did I.', 'So am I. / So do I. / Neither do I. / So did I.'),
    P('ing أم ed؟ The film was (bore). I was (bore). We are (excite) about the trip.', 'ing or ed? The film was (bore). I was (bore). We are (excite) about the trip.',
      'boring / bored / excited', 'boring / bored / excited'),
    P('اكتب خمس جمل عن وقت فراغك بخمسة تعبيرات مختلفة.', 'Write five sentences about your free time, with five different phrases.',
      "مثل: I'm into … / I enjoy …ing / I'm a big fan of … / I'm not really into … / I can't stand …ing", "Like: I'm into … / I enjoy …ing / I'm a big fan of … / I'm not really into … / I can't stand …ing"),
    P('مثّل حديثاً من دقيقتين بصوتين، أو مع ذكاء اصطناعي: بداية، وثلاثة أسئلة تكملة، وختام.', 'Act a talk of two minutes with two voices, or with an AI: a start, three questions from what they said, and an end.',
      'كل سؤال فيه كلمة قالها الآخر.', 'Every question has a word that the other person said.'),
    P('التقيت اليوم شخصاً يعمل في بيانات المستشفيات. اكتب له رسالة المتابعة.', 'Today you met a person who works with hospital data. Write the message for the same day.',
      'أين التقيتما، وشيء من الحديث، ورابط أو معلومة، وختام.', 'Where you met, something from the talk, a link or a fact, and an end.')
  ],
  code: [
    { u: B('رسالة بعد لقاء', 'A message after you meet'), p: "Hi ___ , it was great talking to you today about ___ .\nHere is ___ I mentioned: ___\nLet's keep in touch.\n___" }
  ],
  words: [
    W('hobby', 'هواية', 'something that you do for fun', 'My hobby is photography.'),
    W('free time', 'وقت الفراغ', 'time when you do not work', 'What do you do in your free time?'),
    W('be into', 'يحب شيئاً كثيراً', 'to like something a lot', 'She is into old maps.'),
    W("can't stand", 'لا يطيق', 'to hate something', "I can't stand loud music."),
    W('bored', 'يشعر بالملل', 'tired because nothing is interesting', 'I was bored in the meeting.'),
    W('boring', 'ممل', 'not interesting', 'The film was boring.'),
    W('conference', 'مؤتمر', 'a big meeting with talks, for one or more days', 'We met at a conference in Dubai.'),
    W('these days', 'في هذه الفترة', 'around now', 'I am very busy these days.')
  ],
  drills: [
    SAY('What are you working on these days?'),
    HEAR('اضغط **استمع**. شخص يعرّف بنفسه في مؤتمر. اكتب: من أين هو، وماذا يعمل، وما هوايته.', 'Press **Listen**. A person says who they are at a conference. Write where they are from, their job, and what they do for fun.',
      'Hi, I am Marco. I am from Italy. I test apps for a bank. In my free time, I enjoy cooking.',
      'Italy, tests apps for a bank, cooking',
      [RU('\\bital(y|ian)\\b', 'من أين هو', 'where he is from'), RU('\\b(test(s|er|ing)?|bank)\\b', 'عمله', 'his job'), RU('\\bcook(s|ing)?\\b', 'هوايته', 'what he does for fun')],
      ['Spain, bank, cooking', 'Italy, tester, football'],
      [B('بعد In my free time تأتي الهواية.', 'What he does for fun comes after In my free time.')]),
    FIX('I am interesting in your project.', ['I am interested in your project.', "I'm interested in your project."], [B('من يشعر يأخذ ed.', 'The person who feels it takes ed.')]),
    FIX('I enjoy to cook at the weekend.', ['I enjoy cooking at the weekend.', 'I enjoy cooking on the weekend.'], [B('ما شكل الفعل بعد enjoy؟', 'Which form of the verb comes after enjoy?')]),
    FREE('التقيت Mona اليوم في مؤتمر، وتكلمتما عن الحجوزات في العيادات. اكتب لها رسالة: أين التقيتما أو متى، وموضوع الحديث، وشيء تعطيه، وختام.', 'Today you met Mona at a conference, and talked about bookings for clinics. Write to her: when or where you met, the topic, something that you give, and an end.',
      "Hi Mona, it was great talking to you at the conference today about bookings for clinics. Here is the tool I mentioned: example.com/tool. Let's keep in touch.",
      [RU('\\bmona\\b', 'اسم الشخص', 'the name of the person'), RU('\\b(great|nice|good|lovely) (talking|meeting|speaking|to (meet|talk|speak))\\b', 'It was great talking to you', 'It was great talking to you'), RU('\\b(today|conference|event|yesterday|this morning)\\b', 'أين أو متى', 'where or when'), RU('\\b(bookings?|clinics?)\\b', 'موضوع الحديث', 'the topic'), RU('\\b(here is|here\'s|here are|link|article|tool|I can send)\\b', 'شيء تعطيه: Here is …', 'something that you give: Here is …'), RU('\\b(touch|soon|see you|hope)\\b', "ختام: Let's keep in touch", "an end: Let's keep in touch"), RU('\\b(give me a job|need a job|hire me)\\b', 'بلا طلب وظيفة', 'no request for a job', { not: 1 })],
      ['Hi Mona, I need a job. Can you help me?', 'Hi Mona, nice to meet you.'],
      [B('أربع جمل قصيرة تكفي، والرابط يجعلها مفيدة.', 'Four short sentences are enough, and a link makes it useful.')])
  ],
  read: [
    R('BBC Learning English — Real Easy English', 'https://www.bbc.co.uk/learningenglish/english/features/real-easy-english', 'أحاديث قصيرة عن الحياة اليومية. استمع إلى حلقة، واكتب ثلاثة أسئلة سمعتها.', 'Short talks about daily life. Listen to one, and write three questions that you heard.'),
    R('Cambridge Grammar — Enjoy', 'https://dictionary.cambridge.org/grammar/british-grammar/enjoy', 'صفحة قصيرة عن الفعل بعد enjoy.', 'A short page about the verb after enjoy.'),
    R('Cambridge Grammar — Verb + infinitive or -ing?', 'https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing', 'قوائم بالأفعال التي تأخذ to والتي تأخذ ing.', 'Lists of verbs that take to, and verbs that take ing.')
  ],
  challenge: B('تكلم بالإنجليزية خمس دقائق مع شخص حقيقي أو ذكاء اصطناعي عن هواياتكما، دون أن تسأل سؤالاً جوابه نعم أو لا. بعدها اكتب ثلاثة أشياء عرفتها عنه، وسؤالاً تمنيت لو سألته.', 'Talk in English for five minutes with a real person or an AI about your hobbies, with no yes or no questions. Then write three things that you learned about them, and one question that you wish you had asked.'),
  quiz: [
    Q(B('سؤال يفتح الحديث:', 'A question that opens a talk:'), ['What do you like about your job?', 'Do you like your job?', 'Is your job good?', 'You have a job, yes?'], B('جوابه جملة كاملة، أما نعم أو لا فتنهي الحديث.', 'The answer is a full sentence. A yes or a no ends the talk.')),
    Q(B("I don't like long meetings. توافقه:", "I don't like long meetings. You agree:"), ['Neither do I.', 'So do I.', 'Me too.', 'I also.'], B('جملته منفية، فنوافق بـ neither لا بـ so ولا بـ too.', 'The sentence is negative, so we agree with neither.')),
    Q(B("I'm new here. توافقه:", "I'm new here. You agree:"), ['So am I.', 'So do I.', 'So I am.', 'Neither am I.'], B('الفعل في جملته am، فنعيده بعد so ثم نضع I.', 'The verb was am, so we repeat it after so, and then I.')),
    Q(B('انتظرت ساعتين بلا شيء تفعله. تقول:', 'You waited two hours with nothing to do. You say:'), ["I'm bored.", "I'm boring.", "I'm bore.", 'I bored.'], B('من يشعر يأخذ ed، أما boring فتصف الشيء الممل.', 'The person who feels it takes ed. boring is for the thing.')),
    Q(B('I enjoy ___ photos of old buildings.', 'I enjoy ___ photos of old buildings.'), ['taking', 'to take', 'take', 'took'], B('بعد enjoy يأتي الفعل بـ ing دائماً، ولا تأتي to.', 'After enjoy the verb always takes ing, and never to.')),
    Q(B('What brings you here? تعني:', 'What brings you here? It means:'), [B('لماذا جئت إلى هنا؟', 'Why did you come?'), B('بأيّ سيارة جئت؟', 'Which car did you come in?'), B('ماذا أحضرت معك؟', 'What did you bring with you?'), B('من دفع لك؟', 'Who paid for you?')], B('سؤال ودود عن سبب الحضور، لا عن وسيلة النقل.', 'It is a friendly question about the reason, and not about cars.')),
    T(B('أكمل بكلمة واحدة: I am interested ___ maps.', 'Complete with one word: I am interested ___ maps.'), ['in'], B('interested in، ثم اسم أو فعل بـ ing: in learning.', 'It is interested in, and then a noun or a verb in ing.')),
    T(B("أكمل بكلمة واحدة: Let's keep in ___ .", "Complete with one word: Let's keep in ___ ."), ['touch', 'contact'], B('keep in touch: نبقى على تواصل بعد هذا اللقاء.', 'keep in touch is to go on writing to each other.')),
    O(B('رتّب الحديث:', 'Put the talk in order:'), ["Hi, I'm Sara. What brings you here?", 'You said clinics. How does that work?', 'It was great talking to you.', 'Can I add you on LinkedIn?'], B('بداية، ثم سؤال من كلامه، ثم ختام، ثم تواصل.', 'A start, a question from what they said, an end, and the contact.'))
  ]
};
