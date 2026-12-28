const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اطلب، وارفض، واعتذر بأدب', 'Ask, say no and say sorry politely'),
  goal: B('تختار درجة الأدب المناسبة للطلب، وترفض مع حل آخر، وتكتب اعتذاراً مهنياً: ما حدث، وكيف أصلحته، وكيف تمنع تكراره.', 'Choose the right level of politeness for a request, say no and offer another way, and write a professional apology: what happened, the fix, and how you will prevent it.'),
  learn: [
    L(B('سلّم الطلب', 'The ladder of requests'),
      B("من المباشر إلى الأكثر أدباً:\n1. **Send** me the file. (أمر، للتعليمات فقط)\n2. **Can you** send me the file? (لزميل)\n3. **Could you** send me the file? (آمن دائماً)\n4. **Would you mind sending** me the file? (طلب فيه تعب)\n5. **I'd appreciate it if you could** send me the file. (رسمي)\n\nبعد Would you mind يأتي الفعل بـ **ing**.\n\nكلما كبر الطلب، صعدنا درجة.", "From direct to very polite:\n1. **Send** me the file. (a command, only for instructions)\n2. **Can you** send me the file? (to a colleague)\n3. **Could you** send me the file? (always safe)\n4. **Would you mind sending** me the file? (it takes some work)\n5. **I'd appreciate it if you could** send me the file. (formal)\n\nAfter Would you mind, the verb takes **ing**.\n\nFor a bigger request, go one step up."),
      'Would you mind checking the numbers again?',
      B('Would you mind…? معناها: هل يزعجك؟ فالموافقة عليها **No, not at all**، وليست Yes.', 'Would you mind…? means: is it a problem for you? So we agree with **No, not at all**, and not with Yes.')),
    L(B('السؤال داخل جملة', 'A question inside a sentence'),
      B("- When **is the meeting**? ← Could you tell me when **the meeting is**?\n- Where **did they save** it? ← Do you know where **they saved** it?\n- **Is it** ready? ← I wanted to ask **if it is** ready.\n\nداخل الجملة يعود الترتيب عادياً: **فاعل ثم فعل**، وتختفي do و does و did.\n\nسؤال جوابه نعم أو لا نضع فيه **if**.", "- When **is the meeting**? → Could you tell me when **the meeting is**?\n- Where **did they save** it? → Do you know where **they saved** it?\n- **Is it** ready? → I wanted to ask **if it is** ready.\n\nInside a sentence the order is normal again: **subject and then verb**. do, does and did go away.\n\nFor a yes or no question, we add **if**."),
      'Could you tell me how much it costs?',
      B('✗ Could you tell me where is the file? الصحيح: where the file is.', '✗ Could you tell me where is the file? The correct form: where the file is.')),
    L(B('الرفض: لين، ثم سبب، ثم حل', 'Saying no: soft start, reason, another way'),
      B("- **I'm afraid** we can't add this before Friday. (آسف، لا يمكن)\n- **Unfortunately**, the old plan has ended.\n\nثم سبب قصير، ثم ما **تستطيع** فعله:\n> I'm afraid we can't finish it by Friday, because the tests take two days. **However, we can** send a first version on Thursday.\n\nI'm afraid هنا لا علاقة لها بالخوف.", "- **I'm afraid** we can't add this before Friday. (a soft no)\n- **Unfortunately**, the old plan has ended.\n\nThen give a short reason, and say what you **can** do:\n> I'm afraid we can't finish it by Friday, because the tests take two days. **However, we can** send a first version on Thursday.\n\nHere I'm afraid has nothing to do with fear."),
      "I'm afraid I can't join the call. However, I can send my notes before it.",
      B("لا تقل maybe وأنت تعني لا. القارئ سيبني خطته على جوابك.", 'Do not say maybe when you mean no. The reader will plan with your answer.')),
    L(B('اختلف مع الفكرة، لا مع الشخص', 'Disagree with the idea, not with the person'),
      B("- ✗ You're wrong.\n- ✗ This is a bad idea.\n- ✓ **I see your point, but** the change may slow down the page.\n- ✓ **I'm not sure about** the second step.\n- ✓ **How about** testing it with ten users first?\n- ✓ **I'd suggest** starting with a small file.\n\nبعد How about و suggest يأتي ing: I suggest **waiting**.\n\nأعطِ سبباً دائماً، وأفضل سبب هو رقم أو تجربة.", "- ✗ You're wrong.\n- ✗ This is a bad idea.\n- ✓ **I see your point, but** the change may slow down the page.\n- ✓ **I'm not sure about** the second step.\n- ✓ **How about** testing it with ten users first?\n- ✓ **I'd suggest** starting with a small file.\n\nAfter How about and suggest we use ing: I suggest **waiting**.\n\nAlways give a reason. The best reason is a number or a test."),
      'I see your point, but we tried this in March and it was slower.',
      B('✗ I suggest you to wait. الصحيح: I suggest waiting أو I suggest that you wait.', '✗ I suggest you to wait. The correct forms: I suggest waiting, or I suggest that you wait.')),
    L(B('الاعتذار المهني في أربعة أسطر', 'A professional apology in four lines'),
      B("1. **اعترف**: I'm sorry **that** the report was late. / We apologize **for the delay**.\n2. **ما حدث** باختصار: Our server was down for two hours.\n3. **الإصلاح**: The report is attached now.\n4. **المنع**: From now on, we will send it one day earlier.\n\nبعد sorry for و apologize for: اسم أو ing: sorry for **the delay** / for **sending** the wrong file.", "1. **admit it**: I'm sorry **that** the report was late. / We apologize **for the delay**.\n2. **what happened**, in one line: Our server was down for two hours.\n3. **the fix**: The report is attached now.\n4. **prevent it**: From now on, we will send it one day earlier.\n\nAfter sorry for and apologize for, use a noun or ing: sorry for **the delay** / for **sending** the wrong file."),
      'I apologize for the mistake in the invoice. The correct one is attached.',
      B('✗ Sorry if you felt that it was late. هذا ليس اعتذاراً، بل لوم للقارئ على شعوره.', '✗ Sorry if you felt that it was late. This is not an apology: it blames the reader for a feeling.'))
  ],
  practice: [
    P('اطلب الشيء نفسه (موعد جديد للاجتماع) من: زميل قريب، ثم عميل، ثم شخص لا تعرفه.', 'Ask for the same thing (a new time for a meeting) from a close colleague, a client, and a person you do not know.',
      "مثل: Can we move it to 3? / Could we move the meeting to 3 p.m.? / I'd appreciate it if we could move the meeting to 3 p.m.", "Like: Can we move it to 3? / Could we move the meeting to 3 p.m.? / I'd appreciate it if we could move the meeting to 3 p.m."),
    P('حوّلها إلى سؤال مهذب بـ Could you tell me: Where is the office? / When does it start? / Is the price final?', 'Make these polite with Could you tell me: Where is the office? / When does it start? / Is the price final?',
      'Could you tell me where the office is? / … when it starts? / … if the price is final?', 'Could you tell me where the office is? / … when it starts? / … if the price is final?'),
    P('ارفض مع سبب وحل: عميل يريد ميزة كبيرة غداً.', 'Say no, with a reason and another way: a client wants a big feature tomorrow.',
      "مثل: I'm afraid we can't finish it by tomorrow, because it needs a week of testing. However, we can show you a first version on Sunday.", "Like: I'm afraid we can't finish it by tomorrow, because it needs a week of testing. However, we can show you a first version on Sunday."),
    P("خفّفها: You're wrong about the date. / This design is bad. / No, we can't do that.", "Make these softer: You're wrong about the date. / This design is bad. / No, we can't do that.",
      "مثل: I think the date is 5 May. Could you check it? / I'm not sure about the colors: the text is hard to read. / I'm afraid that isn't possible this week.", "Like: I think the date is 5 May. Could you check it? / I'm not sure about the colors: the text is hard to read. / I'm afraid that isn't possible this week."),
    P('أرسلت ملف عميل إلى عميل آخر بالخطأ. اكتب للعميل صاحب الملف اعتذاراً من أربعة أسطر.', 'You sent the file of one client to another client by mistake. Write a four-line apology to the owner of the file.',
      'مثل: I apologize for a serious mistake. This morning I sent your price list to another client. I have asked them to delete it, and they have confirmed this. From now on, a second person will check every file before we send it.', 'Like: I apologize for a serious mistake. This morning I sent your price list to another client. I have asked them to delete it, and they have confirmed this. From now on, a second person will check every file before we send it.'),
    P('أصلح: Would you mind to wait? / I suggest you to call them. / Sorry for send it late.', 'Correct these: Would you mind to wait? / I suggest you to call them. / Sorry for send it late.',
      'Would you mind waiting? / I suggest calling them. / Sorry for sending it late.', 'Would you mind waiting? / I suggest calling them. / Sorry for sending it late.')
  ],
  code: [
    { u: B('رفض مع حل', 'A no with another way'), p: "I'm afraid we can't ___, because ___.\nHowever, we can ___." },
    { u: B('اعتذار مهني', 'A professional apology'), p: 'I apologize for ___.\n___ (what happened)\n___ (the fix)\nFrom now on, we will ___.' }
  ],
  words: [
    W('apologize', 'يعتذر', 'to say that you are sorry (formal)', 'We apologize for the delay.'),
    W('apology', 'اعتذار', 'the words that say you are sorry', 'She sent a short apology.'),
    W('inconvenience', 'إزعاج', 'a small problem for somebody', 'Sorry for the inconvenience.'),
    W('appreciate', 'يقدّر', 'to be thankful for something', 'I appreciate your help.'),
    W('disagree', 'لا يوافق', 'to have a different opinion', 'I disagree with the second point.'),
    W('suggestion', 'اقتراح', 'an idea that you offer', 'Do you have any suggestions?'),
    W('complaint', 'شكوى', 'when a person says that something is bad', 'We got a complaint about the price.'),
    W('compromise', 'حل وسط', 'an answer in the middle that both sides accept', 'Thursday is a good compromise.')
  ],
  drills: [
    FIX('Could you tell me where is the report?', ['Could you tell me where the report is?'], [B('داخل الجملة: الفاعل أولاً ثم is.', 'Inside a sentence: the subject first, and then is.')]),
    FIX('Would you mind to send it again?', ['Would you mind sending it again?'], [B('بعد mind يأتي الفعل بـ ing.', 'After mind, the verb takes ing.')]),
    WRITE("ارفض بلطف: لا نستطيع إنهاءه قبل الجمعة. ابدأ بـ I'm afraid واستخدم finish it.", "Say no softly: the work will not be ready on Friday. Start with I'm afraid we, and use finish it.", ["I'm afraid we can't finish it by Friday.", "I'm afraid we cannot finish it by Friday.", "I'm afraid that we can't finish it by Friday.", "I'm afraid we can't finish it before Friday.", "I'm afraid we won't finish it by Friday."],
      [B("I'm afraid ثم we can't ثم الموعد بـ by.", "I'm afraid, then we can't, and then the day with by.")]),
    SAY('I see your point, but I have a suggestion.'),
    FREE('اعتذر لعميل عن تأخير في 3 جمل أو أكثر: sorry for أو apologize for مع اسم أو ing، وجملة تقول ما حدث أو الإصلاح، وجملة منع بـ From now on.', 'Say sorry to a client for a delay in 3 sentences or more: sorry for or apologize for with a noun or ing, a sentence about what happened or the fix, and a sentence with From now on.',
      'I apologize for the delay. The server was down, and the report is attached now. From now on, we will send it one day earlier.',
      [SENT(3), RU('\\b(sorry|apologi[sz]e) for (the|this|our|my|any|a|an|\\w+ing)\\b', '`sorry for` أو `apologize for` ثم اسم أو ing', '`sorry for` or `apologize for`, and a noun or ing'), RU("\\bfrom now on\\b[^.!?]*\\b(we|i)('ll| will)\\b", '`From now on, we will`', '`From now on, we will`'), RU('\\bif you (felt|feel|think|thought)\\b', 'بلا `if you felt`', 'no `if you felt`', { not: 1 })],
      ['I apologize for be late. The server was down. From now on, we will send it early.', 'We apologize for the delay if you felt it was late. The report is attached. From now on, we will send it early.'],
      [B('القالب الثاني في قسم الكود فيه الأسطر الأربعة.', 'The second pattern in the code section has the four lines.')])
  ],
  read: [
    R('Cambridge Grammar — Mind', 'https://dictionary.cambridge.org/grammar/british-grammar/mind', 'اقرأ قسم Would you mind، وانتبه إلى الجواب: كيف نوافق؟', 'Read the part Would you mind, and look at the answers: how do we agree?'),
    R('Perfect English Grammar — Indirect questions', 'https://www.perfect-english-grammar.com/indirect-questions.html', 'اقرأ الأمثلة، وقارن ترتيب الكلمات قبل وبعد.', 'Read the examples, and compare the word order before and after.'),
    R('Cambridge Grammar — Suggestions', 'https://dictionary.cambridge.org/grammar/british-grammar/suggestions', 'اختر ثلاث طرق للاقتراح ستستخدمها هذا الأسبوع.', 'Choose three ways to suggest something that you will use this week.')
  ],
  challenge: B('تذكّر خطأ حقيقياً ارتكبته في عمل أو دراسة. اكتب عنه اعتذاراً مهنياً من أربعة أسطر، بلا أعذار وبلا if you felt.', 'Think of a real mistake that you made at work or in your studies. Write a professional apology in four lines, with no excuses and no if you felt.'),
  quiz: [
    Q(B('Would you mind ___ the window?', 'Would you mind ___ the window?'), ['closing', 'to close', 'close', 'closed'], B('بعد Would you mind يأتي الفعل بـ ing دائماً.', 'After Would you mind, the verb always takes ing.')),
    Q(B('"Would you mind waiting?" وأنت موافق. تقول:', '"Would you mind waiting?" You are happy to wait. You say:'), ['No, not at all.', 'Yes, I mind.', 'Yes, I would.', "I'm afraid so."], B('السؤال معناه: هل يزعجك؟ والموافقة: لا، أبداً.', 'The question means: is it a problem? You agree with no, not at all.')),
    Q(B('Do you know when ___?', 'Do you know when ___?'), ['the server restarted', 'did the server restart', 'restarted the server did', 'the server did restarted'], B('داخل الجملة يعود الترتيب عادياً، وتختفي did.', 'Inside a sentence the order is normal again, and did goes away.')),
    Q(B('I wanted to ask ___ the price is final.', 'I wanted to ask ___ the price is final.'), ['if', 'that', 'what', 'do'], B('السؤال جوابه نعم أو لا، فنضع if قبل الجملة.', 'The answer is yes or no, so we put if before the sentence.')),
    Q(B('أفضل رفض لعميل:', 'The best way to say no to a client:'), ["I'm afraid we can't do it today, but we can do it on Sunday.", 'Maybe. We will see what happens with this in the future, I think.', 'No.', 'It is not my job.'], B('فيه لين ووضوح، ومعه أيضاً حل بديل بموعد محدد.', 'It is soft and clear, and it offers another way with a day.')),
    Q(B('أيّ جملة اعتذار حقيقي؟', 'Which sentence is a real apology?'), ['I apologize for the wrong total.', "I'm sorry if you felt that the total was wrong.", 'The total was wrong because you were in a hurry.', 'Mistakes happen to everybody.'], B('تعترف بالخطأ نفسه، ولا تلوم القارئ أو الظروف.', 'It names the mistake, and it does not blame the reader.')),
    T(B('أكمل بكلمة واحدة: I suggest ___ (start) with a small test.', 'Complete with one word: I suggest ___ (start) with a small test.'), ['starting'], B('suggest يأتي بعدها الفعل بـ ing، وليس to start.', 'After suggest we use the verb with ing, and not to start.')),
    T(B("أكمل بكلمة واحدة: I'm ___ we don't have this size. (رفض لطيف)", "Complete with one word: I'm ___ we don't have this size. (a soft no)"), ['afraid', 'sorry'], B("I'm afraid تخفف الخبر السيئ، ولا تعني الخوف هنا.", "I'm afraid makes bad news softer, and it has nothing to do with fear.")),
    O(B('رتّب الاعتذار:', 'Put the apology in order:'), ['I apologize for the wrong invoice.', 'I used an old price list.', 'The correct invoice is attached.', 'From now on, a colleague will check each one.'], B('الاعتراف، ثم ما حدث، ثم الإصلاح، ثم المنع.', 'Admit it, say what happened, fix it, and then prevent it.'))
  ]
};
