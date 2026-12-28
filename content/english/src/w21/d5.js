const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('يوم المقابلة وما بعده', 'Interview day, and after it'),
  goal: B('تبدأ المقابلة وتنهيها بثقة، وتسأل أسئلتك، وتتكلم عن الراتب بهدوء، وترسل رسالة شكر في اليوم نفسه.', 'Start and finish the interview with confidence, ask your own questions, talk about pay calmly, and send a thank-you email on the same day.'),
  learn: [
    L(B('أول دقيقتين', 'The first two minutes'),
      B("- Hi, I'm Sara. **It's nice to meet you.** / **Nice to meet you too.**\n- **Thanks for taking the time to** talk to me.\n- How are you? / **I'm well, thank you. How about you?**\n- Did you find us easily? / **Yes, no problem at all.**\n\nفي مكالمة فيديو:\n- **Can you hear me** all right?\n- **You're on mute.**\n- **Sorry, you froze for a second.** Could you repeat the last part?\n\nافتح الرابط قبل الموعد بخمس دقائق، وجرّب الصوت والكاميرا قبله بيوم.", "- Hi, I'm Sara. **It's nice to meet you.** / **Nice to meet you too.**\n- **Thanks for taking the time to** talk to me.\n- How are you? / **I'm well, thank you. How about you?**\n- Did you find us easily? / **Yes, no problem at all.**\n\nIn a video call:\n- **Can you hear me** all right?\n- **You're on mute.**\n- **Sorry, you froze for a second.** Could you repeat the last part?\n\nOpen the link five minutes early, and test the sound and the camera the day before."),
      'Thanks for taking the time to talk to me.',
      B('How are you? تحية، لا سؤال طبي. جملة قصيرة ثم اسأل عنه.', 'How are you? is a greeting, and not a question about your health. Give a short answer, and ask back.')),
    L(B('عندما لا تفهم السؤال', 'When you do not understand the question'),
      B("- **Sorry, could you repeat the question?**\n- **Do you mean** my last job, or my own projects?\n- **I'm not sure I understood.** Are you asking about …?\n- **What does** aptitude **mean here?**\n\nلتكسب ثواني:\n- **That's a good question.** (مرة واحدة فقط)\n- **Let me think of an example.**\n\nلم تعجبك إجابتك؟\n- **Let me put that another way.**\n- **Can I go back to** your question about testing?\n\nأن تسأل أفضل من أن تجيب عن سؤال آخر.", "- **Sorry, could you repeat the question?**\n- **Do you mean** my last job, or my own projects?\n- **I'm not sure I understood.** Are you asking about …?\n- **What does** aptitude **mean here?**\n\nTo win some seconds:\n- **That's a good question.** (only once)\n- **Let me think of an example.**\n\nYou did not like your answer?\n- **Let me put that another way.**\n- **Can I go back to** your question about testing?\n\nIt is better to ask than to answer a different question."),
      'Let me put that another way.',
      B('✗ What? ✗ Repeat! ✓ Sorry, could you repeat the question?', '✗ What? ✗ Repeat! ✓ Sorry, could you repeat the question?')),
    L(B('أسئلتك أنت', 'Your own questions'),
      B("في الآخر يسألون: **Do you have any questions for us?** لا تقل No.\n\nاختر ثلاثة:\n- **What does a normal day look like** in this role?\n- **How big is** the team, and **who would I work with**?\n- **How do you** review code?\n- **What would you like** the new person to do in the first three months?\n- **What do you like about** working here?\n- **What are the next steps?**\n\nلا تسأل عما هو مكتوب في موقعهم.\n\n**What … like?** تسأل عن الوصف: What is the team **like**? يعني كيف هو، لا ماذا يحب.", "At the end they ask: **Do you have any questions for us?** Do not say No.\n\nChoose three:\n- **What does a normal day look like** in this role?\n- **How big is** the team, and **who would I work with**?\n- **How do you** review code?\n- **What would you like** the new person to do in the first three months?\n- **What do you like about** working here?\n- **What are the next steps?**\n\nDo not ask about things that are on their site.\n\n**What … like?** asks you to describe something: What is the team **like**? It does not ask what they enjoy."),
      'What does a normal day look like in this role?',
      B('✗ How is the team like? ✓ What is the team like?', '✗ How is the team like? ✓ What is the team like?')),
    L(B('الراتب والبداية', 'Pay and the start date'),
      B("سؤالهم: **What are your salary expectations?**\n\n- لا تعرف بعد: **Could you share the range for this role?**\n- تعرف: **I'm looking for something between** X **and** Y a month, **depending on** the whole offer.\n- بعد بحث: **Based on** similar roles here, …\n\nابحث عن رواتب بلدك قبل المقابلة. لا تكذب في راتبك السابق. ويمكنك أن تقول: **I'd prefer to talk about this role.**\n\nسؤال آخر: **When could you start?**\n- **I could start** on 1 March.\n- **I need to give** one month's **notice**. (إشعار لعملك الحالي)", "They ask: **What are your salary expectations?**\n\n- You do not know yet: **Could you share the range for this role?**\n- You know: **I'm looking for something between** X **and** Y a month, **depending on** the whole offer.\n- After some research: **Based on** similar roles here, …\n\nLook for salaries in your country before the interview. Do not lie about your last salary. You can say: **I'd prefer to talk about this role.**\n\nAnother question: **When could you start?**\n- **I could start** on 1 March.\n- **I need to give** one month's **notice**. (you tell your present employer before you leave)"),
      'Could you share the range for this role?',
      B('اسأل هل الرقم قبل الضريبة والخصومات أم بعدها: Is that before or after tax?', 'Ask about the number: Is that before or after tax?')),
    L(B('رسالة الشكر', 'The thank-you email'),
      B("في اليوم نفسه، أربع أو خمس جمل:\n\n```\nSubject: Thank you - Junior Developer interview\n\nHi Lina,\nThank you for your time today.\nI enjoyed hearing about how your team tests its code.\nAfter our talk, I'm even more interested in the role.\nI look forward to hearing from you.\nBest regards,\nSara\n```\n\n- جملة واحدة عن شيء قيل فعلاً.\n- **look forward to** بعدها اسم أو فعل بـ **ing**: to **hearing**.\n\nجاء الرفض؟ **Thank you for letting me know. Could you share any feedback?** ثم تابع. الرفض يحدث للجميع.", "On the same day, in four or five sentences:\n\n```\nSubject: Thank you - Junior Developer interview\n\nHi Lina,\nThank you for your time today.\nI enjoyed hearing about how your team tests its code.\nAfter our talk, I'm even more interested in the role.\nI look forward to hearing from you.\nBest regards,\nSara\n```\n\n- One sentence about something that they really said.\n- After **look forward to** we use a noun or a verb in **ing**: to **hearing**.\n\nThe answer is no? **Thank you for letting me know. Could you share any feedback?** Then go on. It happens to everybody."),
      'I look forward to hearing from you.',
      B('✗ I look forward to hear from you. ✓ I look forward to hearing from you.', '✗ I look forward to hear from you. ✓ I look forward to hearing from you.'))
  ],
  practice: [
    P('اكتب ثلاثة أسئلة تسألها أنت في آخر مقابلة، لا يجيب عنها موقع الشركة.', 'Write three questions that you ask at the end of an interview, and that the company site does not answer.',
      'مثل: How do you review code? / What is the team like? / What are the next steps?', 'Like: How do you review code? / What is the team like? / What are the next steps?'),
    P('لم تفهم السؤال. اكتب جملتين مختلفتين بلا What? وحدها.', 'You did not understand the question. Write two different sentences, and not just What?',
      'Sorry, could you repeat the question? / Do you mean my last job?', 'Sorry, could you repeat the question? / Do you mean my last job?'),
    P('أجب بصدق في جملة أو جملتين: When could you start? / What are your salary expectations?', 'Answer honestly in one or two sentences: When could you start? / What are your salary expectations?',
      'فيها تاريخ واضح، ومدى أو سؤال عن المدى.', 'There is a clear date, and a range or a question about the range.'),
    P('اكتب رسالة شكر من خمس جمل بعد مقابلة متخيَّلة، وفيها شيء محدد من الحديث.', 'Write a thank-you email of five sentences after an imagined interview, with one exact thing from the talk.',
      'فيها look forward to مع ing، وبلا أخطاء في اسم الشخص.', 'It has look forward to with ing, and the name of the person is right.'),
    P('مثّل أول دقيقتين مع صديق أو وحدك بصوتين: تحية، وجواب، وشكر.', 'Act the first two minutes with a friend, or alone with two voices: a greeting, an answer, a thank-you.',
      'كل جواب قصير، وبعد How are you? تسأل أنت أيضاً.', 'Every answer is short, and after How are you? you ask back.'),
    P('جاءك رفض. اكتب رداً من جملتين.', 'The answer is no. Write a reply of two sentences.',
      'Thank you for letting me know. Could you share any feedback for next time?', 'Thank you for letting me know. Could you share any feedback for next time?')
  ],
  code: [
    { u: B('رسالة الشكر', 'The thank-you email'), p: "Subject: Thank you - ___ interview\n\nHi ___ ,\nThank you for your time today. I enjoyed hearing about ___ .\nAfter our talk, I'm even more interested in ___ .\nI look forward to hearing from you.\nBest regards,\n___" }
  ],
  words: [
    W('interviewer', 'من يجري المقابلة', 'the person who asks the questions', 'The interviewer was very kind.'),
    W('soft skills', 'مهارات التعامل', 'how you talk, listen and work with people', 'Soft skills matter in every team.'),
    W('aptitude test', 'اختبار قدرات', 'a test of how you think, not of what you know', 'The aptitude test has 20 questions.'),
    W('expectations', 'توقعات', 'what you hope to get', 'What are your salary expectations?'),
    W('salary range', 'مدى الراتب', 'the lowest and the highest pay for a job', 'Could you share the salary range?'),
    W('work experience', 'خبرة عملية', 'the jobs that you had before', 'I have two years of work experience.'),
    W('feedback', 'رأي في عملك يساعدك', 'what people say about your work, to help you', 'Could you share any feedback?'),
    W('rejection', 'رفض', 'an answer of no', 'A rejection is not the end.')
  ],
  drills: [
    SAY('I look forward to hearing from you.'),
    HEAR('اضغط **استمع**. المحاورة تشرح الخطوات القادمة. اكتب: ما الخطوة القادمة، وكم تستغرق، ومتى يردون.', 'Press **Listen**. The interviewer explains the next steps. Write what comes next, how long it takes, and when they will answer.',
      'Thank you for coming. The next step is a small task at home. It takes about two hours. We will answer you by Friday.',
      'a task at home, two hours, by Friday',
      [RU('\\b(task|home|take-home)\\b', 'الخطوة القادمة', 'the next step'), RU('\\b(2|two) ?(hours?|h|hrs)\\b', 'المدة', 'how long it takes'), RU('\\bfriday\\b', 'يوم الرد', 'the day of the answer')],
      ['a call, two hours, Friday', 'a task, two days, Friday'],
      [B('by Friday: يوم الجمعة أو قبله.', 'by Friday: on that day, or before it.')]),
    FIX('I look forward to hear from you.', ['I look forward to hearing from you.', "I'm looking forward to hearing from you."], [B('هذه to حرف جر، فما شكل الفعل بعدها؟', 'Here to is a preposition. Which form of the verb comes after it?')]),
    FIX('How is the team like?', ['What is the team like?', "What's the team like?"], [B('مع like في آخر السؤال نبدأ بكلمة أخرى.', 'With like at the end, the question starts with another word.')]),
    FREE('اكتب رسالة شكر إلى Lina بعد مقابلة اليوم: شكر، وشيء محدد أعجبك، واهتمامك بالوظيفة، وجملة ختام.', "Write a thank-you email to Lina after today's interview: thanks, one exact thing that you liked, your interest in the role, and a last sentence.",
      "Hi Lina, thank you for your time today. I enjoyed hearing about how your team tests its code. After our talk, I'm even more interested in the role. I look forward to hearing from you. Best regards, Sara",
      [RU('\\blina\\b', 'اسم الشخص', 'the name of the person'), RU('\\b(thank you|thanks) for\\b', 'الشكر: Thank you for', 'thanks: Thank you for'), RU('\\b(enjoyed|liked|was interesting|learned|learnt|loved)\\b', 'شيء من الحديث أعجبك', 'something from the talk that you liked'), RU('\\b(role|job|position|team)\\b', 'الوظيفة أو الفريق', 'the role or the team'), RU('\\bforward to \\w+ing\\b', 'الختام: look forward to مع ing', 'the end: look forward to with ing'), SENT(4)],
      ['Hi Lina, thanks. Did I get the job? Please answer me fast.', 'Hi Lina, thank you for today. I enjoyed it. I like the job. I look forward to hear from you.'],
      [B('خمس جمل قصيرة تكفي. لا تُعد سيرتك فيها.', 'Five short sentences are enough. Do not write your CV again.')])
  ],
  read: [
    R('National Careers Service — Interview tips', 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice', 'اقرأ النصائح ليوم المقابلة، واصنع منها قائمة من خمسة أسطر.', 'Read the tips for the day, and make a list of five lines from them.'),
    R('Cambridge Grammar — Look forward to', 'https://dictionary.cambridge.org/grammar/british-grammar/look-forward-to', 'صفحة قصيرة عن الخطأ الأشهر في رسائل الشكر.', 'A short page about the most famous mistake in thank-you emails.'),
    R('BBC Learning English — English at Work', 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work', 'قصة في مكتب. الحلقة الأولى عن مقابلة عمل: استمع مرتين.', 'A story in an office. Start from the first episode, and listen twice.')
  ],
  challenge: B('مقابلة تجريبية كاملة، 30 دقيقة، مع صديق أو ذكاء اصطناعي: دقيقتان تحية، ثم عرّف بنفسك، ثم سؤالان بطريقة STAR، ثم سؤال تقني سهل، ثم أسئلتك. اكتب بعدها ثلاثة أشياء جيدة، وشيئاً واحداً تصلحه.', 'A full practice interview of 30 minutes with a friend or an AI: two minutes of greetings, tell them about yourself, two STAR questions, one easy technical question, and your questions. Then write three good things, and one thing to work on.'),
  quiz: [
    Q(B('I look forward to ___ you.', 'I look forward to ___ you.'), ['meeting', 'meet', 'met', 'will meet'], B('كلمة to هنا حرف جر، فيأتي بعدها الفعل بـ ing.', 'Here to is a preposition, so the verb after it takes ing.')),
    Q(B('Do you have any questions for us? الأفضل:', 'Do you have any questions for us? The best answer is:'), ['Yes. What does a normal day look like?', 'No, everything is clear.', 'Yes. What does your company do?', 'Did I pass?'], B('سؤال عن العمل اليومي نفسه، ولا تجد جوابه في موقعهم.', 'It is about the work itself, and their site does not answer it.')),
    Q(B('لتطلب وصف الفريق:', 'You want them to describe the team:'), ['What is the team like?', 'How is the team like?', 'What does the team like?', 'What like is the team?'], B('What … like? تطلب وصفاً، أما What does … like فعن ما يحبه.', 'What … like? asks for a description. What does … like asks what they enjoy.')),
    Q(B('سألوك عن الراتب، ولا تعرف المدى:', 'They ask about pay, and you do not know the range:'), ['Could you share the range for this role?', 'Money is not important to me.', 'Give me the maximum.', 'I had a very big salary before. (not true)'], B('سؤال مهذب ومباشر، ويعطيك معلومة قبل أن تذكر رقماً.', 'It is polite and direct, and you learn something before you give a number.')),
    Q(B("I need to give one month's notice. تعني:", "I need to give one month's notice. It means:"), [B('أخبر عملي الحالي قبل شهر من تركه', 'I tell my employer a month before I leave'), B('أحتاج إجازة شهر', 'I need a month of holiday'), B('سأرد عليكم بعد شهر', 'I will answer you in a month'), B('أعمل شهراً بلا راتب', 'I work for a month without pay')], B('notice هنا إشعار ترك العمل، ومدته في عقدك.', 'Here notice is what you give before you leave a job; the time is in your contract.')),
    Q(B('متى ترسل رسالة الشكر؟', 'When do you send the thank-you email?'), [B('في اليوم نفسه', 'on the same day'), B('بعد شهر', 'after a month'), B('قبل المقابلة', 'before the interview'), B('فقط إن قبلوك', 'only if they say yes')], B('ترسلها وهم ما زالوا يتذكرون الحديث، وقبل أن يقرروا.', 'They still remember the talk, and they have not decided yet.')),
    T(B('أكمل بكلمة واحدة: Sorry, you are on ___ . We cannot hear you.', 'Complete with one word: Sorry, you are on ___ . We cannot hear you.'), ['mute'], B('الصوت مغلق في المكالمة، والجملة تُقال كل يوم.', 'The sound is off in the call. People say this every day.')),
    T(B('أكمل بكلمة واحدة: Thank you ___ your time today.', 'Complete with one word: Thank you ___ your time today.'), ['for'], B('بعد Thank you نضع for، ثم اسماً أو فعلاً بـ ing.', 'Thank you for, and then a noun or a verb in ing.')),
    O(B('رتّب المقابلة:', 'Put the interview in order:'), ['Nice to meet you too.', 'I build automations for small shops.', 'What does a normal day look like?', 'Thank you for your time today.'], B('تحية، ثم تعريف بنفسك، ثم أسئلتك، ثم شكر.', 'A greeting, your introduction, your questions, and then thanks.'))
  ]
};
