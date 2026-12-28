const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الرد والمتابعة', 'Replies and follow-ups'),
  goal: B('ترد على إيميل رداً كاملاً، وتذكّر من لم يرد من دون أن تبدو غاضباً، وتكتب رد إجازة.', 'Answer an email fully, remind a person who did not reply without sounding angry, and write an out of office message.'),
  learn: [
    L(B('الرد الجيد: شكر، وجواب، وخطوة تالية', 'A good reply: thanks, answer, next step'),
      B("1. **شكر**: Thank you for your email. / Thanks for the quick reply.\n2. **الجواب**: Yes, the report is ready.\n3. **الخطوة التالية**: I'll send it by noon.\n\nسألك ثلاثة أسئلة؟ أجب عن الثلاثة، ولو كان جواب أحدها I'm not sure yet.\n\nبعد Thank you for اسم أو فعل بـ ing: Thank you for **your help** / for **helping** me.", "1. **thanks**: Thank you for your email. / Thanks for the quick reply.\n2. **the answer**: Yes, the report is ready.\n3. **the next step**: I'll send it by noon.\n\nDid they ask three questions? Answer all three, even if one answer is I'm not sure yet.\n\nAfter Thank you for, use a noun or a verb with ing: Thank you for **your help** / for **helping** me."),
      "Thank you for your questions. The price is the same, and the work takes two weeks. I'll check the third point today.",
      B('الجواب عن سؤال واحد من ثلاثة يعني إيميلين آخرين على الأقل.', 'If you answer one question of three, you will get at least two more emails.')),
    L(B('لا تعرف الجواب الآن؟ قل متى', "You don't know the answer yet? Say when"),
      B("لا تترك المرسل ينتظر في صمت:\n- **I've received your email**, and I'm looking into it.\n- **I'll let you know by** Wednesday.\n- I need to check with the team first.\n\nثم أوفِ بالموعد، حتى لو كان الخبر: ما زلت أبحث.\n\n**by** Wednesday: قبل نهايته. **until** Wednesday: مستمر حتى ذلك اليوم.", "Do not leave the person waiting in silence:\n- **I've received your email**, and I'm looking into it.\n- **I'll let you know by** Wednesday.\n- I need to check with the team first.\n\nThen keep your promise, even if the news is: I'm still checking.\n\n**by** Wednesday: not later than that day. **until** Wednesday: it goes on, and stops on that day."),
      "I've received your email. I'll let you know by Wednesday.",
      B("soon كلمة لا تعني شيئاً محدداً. اكتب يوماً.", 'soon does not mean anything exact. Write a day.')),
    L(B('look forward to + ing', 'look forward to + ing'),
      B("- I look forward to **hearing** from you.\n- I'm looking forward to **meeting** the team.\n- We look forward to **your reply**.\n\nto هنا حرف جر، وليست to التي قبل الفعل، فيأتي بعدها ing أو اسم.\n\n- I look forward to… أكثر رسمية.\n- I'm looking forward to… أقرب وأدفأ.", "- I look forward to **hearing** from you.\n- I'm looking forward to **meeting** the team.\n- We look forward to **your reply**.\n\nHere to is a preposition, so we use ing or a noun after it.\n\n- I look forward to… is more formal.\n- I'm looking forward to… is warmer."),
      'I look forward to working with you.',
      B('✗ I look forward to hear from you. من أكثر الأخطاء شيوعاً في إيميلات العمل.', '✗ I look forward to hear from you. This is one of the most common mistakes in work emails.')),
    L(B('المتابعة: ذكّر ولا تلُم', 'The follow-up: remind, and do not blame'),
      B("لم يردوا؟ غالباً نسوا أو انشغلوا.\n- **Just a quick reminder** about the contract.\n- **I wanted to check** if you had time to read my email.\n- **Could you let me know by** Thursday?\n\nلا تكتب:\n- ✗ Why didn't you reply?\n- ✗ I have sent you three emails!\n\nأعد الطلب نفسه في سطر، حتى لا يبحث القارئ عن الإيميل القديم. وقل لماذا الموعد مهم: We need it before the release on Friday.", "They did not reply? Most of the time they forgot, or they were busy.\n- **Just a quick reminder** about the contract.\n- **I wanted to check** if you had time to read my email.\n- **Could you let me know by** Thursday?\n\nDo not write:\n- ✗ Why didn't you reply?\n- ✗ I have sent you three emails!\n\nWrite the request again in one line, so the reader does not need to look for the old email. Say why the day matters: We need it before the release on Friday."),
      "Hi Omar,\nJust a quick reminder about the contract. Could you send it by Thursday? We need it before the release.\nThanks,\nKarim",
      B('انتظر يومين أو ثلاثة أيام عمل قبل أول تذكير، إلا إذا كان الأمر مستعجلاً حقاً.', 'Wait two or three working days before the first reminder, if it is not really urgent.')),
    L(B('Reply أم Reply all أم Forward؟ ورد الإجازة', 'Reply, Reply all or Forward? And the out of office message'),
      B("- **Reply**: للمرسل فقط.\n- **Reply all**: للجميع. استخدمها إذا كان الجميع يحتاج إلى الجواب.\n- **Forward**: لشخص جديد. احذف ما لا يخصه، وقل له ماذا تريد: Could you answer point 2?\n\n**رد الإجازة** ثلاثة أشياء: من متى إلى متى، ومن يساعد بدلاً منك، ومتى سترد.", "- **Reply**: only to the sender.\n- **Reply all**: to everybody. Use it if all of them need the answer.\n- **Forward**: to a new person. Take out what is not for them, and say what you want: Could you answer point 2?\n\n**An out of office message** has three things: from when to when, who can help, and when you will reply."),
      "I'm out of office from 3 to 10 May. For urgent questions, please write to support@example.com. I'll reply when I'm back.",
      B('قبل Forward اقرأ السلسلة كلها. قد يكون في أسفلها سعر أو رأي لا يجوز أن يراه الشخص الجديد.', 'Before you forward, read the full thread. There may be a price or an opinion at the bottom that the new person must not see.'))
  ],
  practice: [
    P('أصلح: Thank you for help me. / I look forward to meet you. / I will reply until Monday. (الموعد الأخير)', 'Correct these: Thank you for help me. / I look forward to meet you. / I will reply until Monday. (the last day)',
      'Thank you for helping me. / I look forward to meeting you. / I will reply by Monday.', 'Thank you for helping me. / I look forward to meeting you. / I will reply by Monday.'),
    P('عميل سألك: كم السعر؟ متى يبدأ العمل؟ هل تدعمون العربية؟ أنت تعرف جواب الأول والثالث فقط. اكتب الرد.', 'A client asks: How much is it? When can you start? Do you support Arabic? You only know the first and the third. Write the reply.',
      "مثل: Thank you for your email. The price is $400, and yes, we support Arabic. I need to check the start date with the team. I'll let you know by Tuesday.", "Like: Thank you for your email. The price is $400, and yes, we support Arabic. I need to check the start date with the team. I'll let you know by Tuesday."),
    P("اجعلها مهذبة: Why didn't you answer? / Send me the file today. / I told you this last week.", "Make these polite: Why didn't you answer? / Send me the file today. / I told you this last week.",
      'مثل: I wanted to check if you had time to read my email. / Could you send me the file today? / As I wrote last week, the date is 5 May.', 'Like: I wanted to check if you had time to read my email. / Could you send me the file today? / As I wrote last week, the date is 5 May.'),
    P('Reply أم Reply all أم Forward؟ دعوة اجتماع لعشرين شخصاً وأنت لن تحضر / سؤال عن موعد يهم الفريق كله / شكوى يجب أن يراها زميلك.', 'Reply, Reply all or Forward? A meeting with 20 people, and you cannot come / a question about a date for the full team / a client problem that your colleague should see.',
      'Reply / Reply all / Forward', 'Reply / Reply all / Forward'),
    P('اكتب رد إجازة من ثلاث جمل لأسبوع كامل.', 'Write an out of office message in three sentences for one week.',
      "مثل: I'm out of office from 1 to 7 June. For urgent problems, please contact Sara. I'll reply to your email on 8 June.", "Like: I'm out of office from 1 to 7 June. For urgent problems, please contact Sara. I'll reply to your email on 8 June."),
    P('اكتب تذكيراً أول ثم تذكيراً ثانياً بعد أسبوع عن الملف نفسه. ما الذي تغيّر؟', 'Write a first reminder, and then a second one a week later about the same file. What changed?',
      'الثاني يذكر أثر التأخير وحلاً آخر: Without the file, we cannot start on Monday. Is there another person I can ask?', 'The second one gives the result of the delay and another way: Without the file, we cannot start on Monday. Is there another person I can ask?')
  ],
  code: [
    { u: B('رد من ثلاثة أجزاء', 'A reply in three parts'), p: "Thank you for ___.\n___ (answer)\nI'll ___ by ___." },
    { u: B('تذكير مهذب', 'A polite reminder'), p: 'Just a quick reminder about ___.\nCould you ___ by ___?\nWe need it before ___.' }
  ],
  words: [
    W('reply', 'رد؛ يرد', 'to answer an email or a message', 'Thanks for your quick reply.'),
    W('reply all', 'الرد على الجميع', 'to answer everybody in an email', 'Do not press reply all.'),
    W('forward', 'يعيد إرسال رسالة لشخص آخر', 'to send an email that you got to another person', 'Can you forward me her email?'),
    W('inbox', 'صندوق الوارد', 'the place where new emails come', 'My inbox is full.'),
    W('look forward to', 'يتطلع إلى', 'to be happy about something in the future', 'I look forward to meeting you.'),
    W('out of office', 'خارج المكتب، في إجازة', 'not at work for some time', "I'm out of office until Sunday."),
    W('let me know', 'أخبرني', 'tell me', 'Let me know if it works.'),
    W('regarding', 'بخصوص', 'about (formal)', 'I have a question regarding the price.')
  ],
  drills: [
    FIX('I look forward to hear from you.', ['I look forward to hearing from you.', "I'm looking forward to hearing from you."], [B('to هنا حرف جر. ما شكل الفعل بعد حرف الجر؟', 'Here to is a preposition. Which form comes after a preposition?')]),
    FIX('Thank you for send the file so quickly.', ['Thank you for sending the file so quickly.'], [B('بعد for يأتي الفعل بـ ing.', 'After for, the verb takes ing.')]),
    WRITE('اكتب بالإنجليزية: سأخبرك قبل نهاية يوم الأربعاء. استخدم let you know.', 'Promise an answer: the last day is Wednesday. Use let you know.', ["I'll let you know by Wednesday.", 'I will let you know by Wednesday.'],
      [B('الموعد الأخير بـ by، لا بـ until.', 'For the last possible day we use by, and not until.')]),
    SAY('Could you let me know by Thursday?'),
    FREE('اكتب تذكيراً مهذباً من 3 جمل أو أكثر: فيه reminder، وطلب بـ Could you مع by ويوم، وسبب بـ We need. لا تكتب Why didn\'t you.', "Write a polite reminder in 3 sentences or more: use reminder, a request with Could you, by and a day, and a reason with We need. Do not write Why didn't you.",
      'Just a quick reminder about the contract. Could you send it by Thursday? We need it before the release.',
      [SENT(3), RU('\\breminder\\b', '`reminder`', '`reminder`'), RU('\\bcould you\\b[^.!?]*\\bby (\\w+ )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday|tomorrow|noon|\\d)', 'طلب بـ `Could you … by` ثم يوم', 'a request with `Could you … by` and a day'), RU('\\bwe need\\b', 'سبب بـ `We need`', 'a reason with `We need`'), RU("\\bwhy (didn't|did not|don't|haven't) you\\b", 'بلا `Why didn\'t you`', "no `Why didn't you`", { not: 1 })],
      ["Just a quick reminder about the contract. Why didn't you reply? Could you send it by Thursday? We need it.", 'Just a quick reminder about the contract. Could you send it soon? We need it before the release.'],
      [B('القالب الثاني في قسم الكود يكفي.', 'The second pattern in the code section is enough.')])
  ],
  read: [
    R('Cambridge Grammar — Look forward to', 'https://dictionary.cambridge.org/grammar/british-grammar/look-forward-to', 'اقرأ الأمثلة، وانتبه إلى ما يأتي بعد to.', 'Read the examples, and look at what comes after to.'),
    R('Cambridge Grammar — Please and thank you', 'https://dictionary.cambridge.org/grammar/british-grammar/thank-you', 'اقرأ قسم Thank you for + -ing form، وكيف نرد على الشكر.', 'Read the part Thank you for + -ing form, and how we answer thanks.'),
    R('Gmail Help — Automatic reply when you are out of office', 'https://support.google.com/mail/answer/25922', 'اقرأ خطوات إعداد الرد التلقائي، ومتى يُرسل.', 'Read the steps to set up an automatic reply, and when it is sent.')
  ],
  challenge: B('ابحث في بريدك عن شخص تنتظر رده. اكتب له تذكيراً من ثلاثة أسطر، وأرسله إن كان مناسباً.', 'Look in your email for a person who has not replied to you. Write a reminder in three lines, and send it if it is right to do so.'),
  quiz: [
    Q(B('I look forward to ___ with your team.', 'I look forward to ___ with your team.'), ['working', 'work', 'be working', 'worked'], B('بعد look forward to يأتي الفعل بـ ing دائماً.', 'After look forward to, the verb always takes ing.')),
    Q(B('Thank you for ___ me so quickly.', 'Thank you for ___ me so quickly.'), ['answering', 'answer', 'to answer', 'answered'], B('for حرف جر، والفعل بعد حرف الجر يأخذ ing.', 'for is a preposition, and a verb after a preposition takes ing.')),
    Q(B('الموعد الأخير هو الثلاثاء. تكتب:', 'The last day is Tuesday. You write:'), ['Please reply by Tuesday.', 'Please reply until Tuesday.', 'Please reply since Tuesday.', 'Please reply soon, or maybe Tuesday.'], B('by تعني: في هذا اليوم أو قبله، وليس بعده.', 'by means: on that day or before it, and not after it.')),
    Q(B('أفضل تذكير:', 'The best reminder is:'), ['Just a quick reminder about the signed form.', "Why didn't you send the form? I have asked you many times.", 'FORM???', 'You forgot the form again.'], B('يذكّر بالمطلوب من دون لوم أو اتهام للقارئ.', 'It reminds the reader about the form and does not blame anybody.')),
    Q(B('وصلك إيميل لا تعرف جوابه اليوم. ماذا تفعل؟', 'You get an email, and you do not know the answer today. What do you do?'), [B('أرد بموعد للجواب', 'reply with a day for the answer'), B('أنتظر في صمت إلى أن أعرف كل شيء', 'wait in silence until I know everything'), B('أكتب soon', 'write soon'), B('أحذف الإيميل', 'delete the email')], B('الشخص يعرف أن رسالته وصلت، ومتى ينتظر جوابك.', 'The person knows that you got the email and when to expect an answer.')),
    Q(B('20 شخصاً في الدعوة، وتريد أن تعتذر عن الحضور للمنظم فقط:', '20 people are in the invitation, and only the organizer needs to know that you cannot come:'), ['Reply', 'Reply all', 'Forward', 'Bcc'], B('الباقون لا يحتاجون إلى هذه المعلومة، فلا تملأ بريدهم.', 'The others do not need this news, so do not fill their inbox.')),
    T(B("أكمل بكلمة واحدة: Let me ___ if you have any questions.", 'Complete with one word: Let me ___ if you have any questions.'), ['know'], B('let me know تعني أخبرني، وبعد let يأتي الفعل بلا to.', 'let me know means tell me, and after let we use the verb with no to.')),
    T(B("أكمل بكلمة واحدة: I'm ___ of office until Monday.", "Complete with one word: I'm ___ of office until Monday."), ['out'], B('out of office عبارة ثابتة لمن هو في إجازة أو سفر.', 'out of office is a fixed phrase for a person who is away from work.')),
    O(B('رتّب رد العمل:', 'Put the reply in order:'), ['Thank you for your email.', 'Yes, we can add a new language.', "I'll send you the price by Tuesday.", 'Kind regards,'], B('شكر، ثم الجواب، ثم الخطوة التالية بموعد، ثم الخاتمة.', 'Thanks, the answer, the next step with a day, and then the closing.'))
  ]
};
