const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('already و just و yet: أين تضعها؟', 'already, just and yet: where do they go?'),
  goal: B('تجيب عن «هل انتهيت؟» بدقة: انتهيت قبل وقت، أو الآن حالاً، أو ليس بعد، وترد على زميلك برسالة قصيرة طبيعية.', 'Answer "Have you finished?" exactly: some time ago, a moment ago or not yet, and reply to a colleague with a short, natural message.'),
  learn: [
    L(B('ثلاث كلمات، ثلاثة معانٍ', 'Three words, three meanings'),
      B('- **already**: حدث قبل الآن، وربما أسرع مما تتوقع: I\'ve **already** sent it.\n- **just**: حدث الآن، قبل لحظات: I\'ve **just** sent it.\n- **yet**: حتى الآن، في السؤال والنفي فقط: Have you sent it **yet**? / I haven\'t sent it **yet**.', '- **already**: before now, maybe sooner than you think: I\'ve **already** sent it.\n- **just**: a moment ago: I\'ve **just** sent it.\n- **yet**: until now, only in questions and negatives: Have you sent it **yet**? / I haven\'t sent it **yet**.'),
      "A: Have you paid yet?\nB: Yes, I've already paid.\nC: I've just paid, one minute ago.\nD: No, I haven't paid yet.",
      B('"I have sent it yet" خطأ. yet لا تأتي في جملة مثبتة.', '"I have sent it yet" is wrong. yet never goes in a positive sentence.')),
    L(B('المكان في الجملة', 'The place in the sentence'),
      B('- **already, just, ever, never, recently**: بين have والتصريف الثالث\n  I\'ve **just** restarted it. / She\'s **never** seen it.\n- **yet**: في آخر الجملة\n  It hasn\'t finished **yet**.\n- **so far, today, this week**: في الأول أو الآخر\n  We\'ve fixed two **so far**.', '- **already, just, ever, never, recently**: between have and the third form\n  I\'ve **just** restarted it. / She\'s **never** seen it.\n- **yet**: at the end\n  It hasn\'t finished **yet**.\n- **so far, today, this week**: at the start or at the end\n  We\'ve fixed two **so far**.'),
      "The build has just finished.\nI haven't read your message yet.",
      B('"I already have finished" و "I have finished just" ترتيبهما غير طبيعي. الكلمة بعد have مباشرة.', 'The order in "I already have finished" and "I have finished just" is not natural. Put the word directly after have.')),
    L(B('still و yet و already معاً', 'still, yet and already together'),
      B('- **still** = ما زال: It\'s **still** running. / I **still** haven\'t got an answer.\n- **not … yet** = لم يحدث بعد، ونتوقع أن يحدث: It hasn\'t started **yet**.\n- **not … any more** = كان وتوقف: We don\'t use it **any more**.\n\n"I **still** haven\'t got it" أقوى من "I haven\'t got it **yet**": فيها ضيق من التأخير.', '- **still** = nothing changed: It\'s **still** running. / I **still** haven\'t got an answer.\n- **not … yet** = it did not happen, and we think it will: It hasn\'t started **yet**.\n- **not … any more** = it was true before: We don\'t use it **any more**.\n\n"I **still** haven\'t got it" is stronger than "I haven\'t got it **yet**": you are not happy about the wait.'),
      "The file is still uploading.\nIt hasn't finished yet.\nWe don't support version 1 any more.",
      B('في رسالة إلى عميل استخدم yet، فهي ألطف من still.', 'In a message to a client use yet. It is softer than still.')),
    L(B('ردود جاهزة في العمل', 'Ready answers for work'),
      B('سؤال: Have you had time to look at my page yet?\n- **Not yet.** I\'ll do it after lunch.\n- **I\'ve just started.** I\'ll send you my notes by three.\n- **Yes, I have.** I\'ve left two comments.\n- **Almost.** I just need ten more minutes.\n\nدائماً: الجواب، ثم **متى** أو **ما الخطوة التالية**.', 'The question: Have you had time to look at my page yet?\n- **Not yet.** I\'ll do it after lunch.\n- **I\'ve just started.** I\'ll send you my notes by three.\n- **Yes, I have.** I\'ve left two comments.\n- **Almost.** I just need ten more minutes.\n\nAlways give the answer and then **when** or **the next step**.'),
      "Not yet, but I'll finish it by noon.\nI've just pushed the fix. Can you try again now?",
      B('Not yet وحدها تترك زميلك ينتظر. أضف موعداً.', 'Not yet alone leaves your colleague waiting. Add a time.')),
    L(B('just لها معنيان', 'just has two meanings'),
      B('1. قبل لحظة: I\'ve **just** arrived.\n2. فقط: It\'s **just** a small change. = only\n\nو **by now**: كان يجب أن يكون قد حدث: The email **should have arrived by now**. = ربما توجد مشكلة\n\nفي النطق تختفي t من just قبل حرف ساكن: jus\' sent.', '1. a moment ago: I\'ve **just** arrived.\n2. only: It\'s **just** a small change.\n\n**by now** says that you expected something before this moment: The email **should have arrived by now**. = maybe there is a problem\n\nWhen you speak, the t in just disappears before a consonant: jus\' sent.'),
      "I've just seen your message.\nIt's just a test. Don't worry.\nThe backup should have finished by now. Let me check.",
      B('Can you just fix this quickly? قد تبدو كأن العمل سهل وبلا قيمة. احذف just من طلباتك.', '"Can you just fix this quickly?" can sound as if the work is easy and has no value. Leave just out of your requests.'))
  ],
  practice: [
    P("ضع الكلمة في مكانها: I've finished. (just) / Have you tested it? (yet) / She has left. (already) / It hasn't started. (yet) / We've seen this error. (never)", "Put the word in its place: I've finished. (just) / Have you tested it? (yet) / She has left. (already) / It hasn't started. (yet) / We've seen this error. (never)",
      "I've just finished. / Have you tested it yet? / She has already left. / It hasn't started yet. / We've never seen this error.", "I've just finished. / Have you tested it yet? / She has already left. / It hasn't started yet. / We've never seen this error."),
    P('اكتب قائمة مشروعك: 5 جمل بـ already، و5 بـ not … yet.', 'Write a list for your project: 5 sentences with already and 5 with not … yet.',
      "مثل: I've already chosen a name. / I haven't bought a domain yet.", "Like: I've already chosen a name. / I haven't bought a domain yet."),
    P('رد على كل سؤال بجواب ثم موعد أو خطوة: Have you paid the invoice yet? / Have you read my comments? / Has the test finished? / Have you called the client?', 'Answer each question, and add a time or the next step: Have you paid the invoice yet? / Have you read my comments? / Has the test finished? / Have you called the client?',
      "مثل: Not yet. I'll pay it by Thursday. / Yes, I have. I've changed two things. / It's still running. I'll tell you when it finishes.", "Like: Not yet. I'll pay it by Thursday. / Yes, I have. I've changed two things. / It's still running. I'll tell you when it finishes."),
    P('still أم yet أم any more؟ The page is ___ loading. / I haven\'t got the key ___. / He doesn\'t work here ___. / It ___ fails on my phone.', "still, yet or any more? The page is ___ loading. / I haven't got the key ___. / He doesn't work here ___. / It ___ fails on my phone.",
      'still / yet / any more / still', 'still / yet / any more / still'),
    P('أيهما ألطف لعميل؟ ولماذا؟ (1) I still haven\'t received the logo. (2) I haven\'t received the logo yet. Could you send it by Monday?', "Which one is softer for a client, and why? (1) I still haven't received the logo. (2) I haven't received the logo yet. Could you send it by Monday?",
      'الثانية: yet بلا ضيق، ومعها طلب واضح وموعد.', 'The second: yet does not sound unhappy, and there is a clear request with a date.'),
    P("قل بسرعة طبيعية وسجّل: I've just sent it. / I've already done it. / It hasn't finished yet. / Have you started yet?", "Say at a natural speed and record: I've just sent it. / I've already done it. / It hasn't finished yet. / Have you started yet?",
      'النبرة على just و already و yet، وصوت v في I\'ve مسموع.', "The stress is on just, already and yet, and you can hear the v in I've.")
  ],
  code: [
    { u: B('رد على «هل انتهيت؟»', 'Answer "Have you finished?"'), p: "Not yet. I'll ___ by ___.\nI've just ___. Can you ___?\nYes, I've already ___." },
    { u: B('ذكّر بلطف', 'A soft reminder'), p: "I haven't received ___ yet.\nCould you send it by ___?" }
  ],
  words: [
    W('already', 'سبق أن، قبل الآن', 'before now', "I've already told them."),
    W('yet', 'بعد، حتى الآن', 'until now, in questions and negatives', "It hasn't started yet."),
    W('just', 'قبل لحظة؛ فقط', 'a moment ago; only', "I've just restarted the app."),
    W('by now', 'كان يجب أن يحدث قبل هذه اللحظة', 'before this moment, as you expected', 'It should be ready by now.'),
    W('any more', 'لم يعد', 'not now, but before', "We don't use this library any more."),
    W('almost', 'تقريباً، أوشك', 'nearly', "I've almost finished."),
    W('upgrade', 'يرقّي إلى إصدار أحدث', 'to move to a newer version', "We've already upgraded to version 5."),
    W('remind', 'يذكّر', 'to help somebody remember', 'Please remind me on Monday.')
  ],
  drills: [
    FIX('I have sent the email yet.', ["I have already sent the email.", "I've already sent the email.", "I haven't sent the email yet.", 'I have not sent the email yet.', 'Have I sent the email yet?', 'I have sent the email.', "I've sent the email.", "I have just sent the email.", "I've just sent the email."], [B('yet لا تأتي في جملة مثبتة. غيّر الكلمة، أو اجعل الجملة منفية.', 'yet does not go in a positive sentence. Change the word or make the sentence negative.')]),
    FIX('The test has finished just.', ['The test has just finished.', "The test's just finished."], [B('أين مكان just مع has؟', 'Where does just go with has?')]),
    WRITE('اسأل: هل بدأ الاجتماع؟ (وتتوقع أن يبدأ قريباً). استخدم the meeting و start و yet.', 'You think the meeting starts soon. Ask if it is on now. Use the meeting, start and yet.', ['Has the meeting started yet?'],
      [B('has قبل الفاعل، و yet في الآخر.', 'has comes before the subject, and yet comes at the end.')], { spot: [SP('did the meeting start yet', 'شائع في الكلام الأمريكي. المطلوب هنا الشكل بـ Has.', 'You can hear this in American English. Here we practise the form with Has.')] }),
    SAY("I haven't finished yet, but I'll send it by noon."),
    FREE("سألك مدير المشروع: Have you finished the login page yet? اكتب رداً من 3 جمل على الأقل: Not yet أو Almost، ثم ما أنجزته بـ already أو just، ثم موعد بـ I'll و by.", "Your project manager asks: Have you finished the login page yet? Write an answer in 3 or more sentences: Not yet or Almost, then what is finished with already or just, and then a time with I'll and by.",
      "Not yet, but it's close.\nI've already finished the form, and I've just started the tests.\nI'll send you the page by four.",
      [SENT(3), RU('^(hi|hello|hey)?[ ,\\w]*\\b(not yet|almost)\\b', 'يبدأ بـ `Not yet` أو `Almost`', 'It starts with `Not yet` or `Almost`'), RU("\\b(i've|i have|we've|we have) (already|just) (\\w+ed|written|sent|built|made|done|found|set|put|begun|run)\\b", "`I've already` أو `I've just` ثم التصريف الثالث", "`I've already` or `I've just` and then the third form"), RU("\\b(i'll|i will|we'll|we will) \\w+[^.]*\\bby \\w+", "`I'll` ثم موعد بعد `by`", "`I'll` and then a time after `by`")],
      ["Not yet. I've already finish the form. I'll send you the page by four.", "Not yet. I'm working on it. I'll send it soon.", "I've already finished the form. I've just started the tests. I'll send it by four."],
      [B('الأسطر في القالب الأول في قسم الكود تكفي مع قليل من التغيير.', 'The lines in the first pattern of the code section are enough, with small changes.')])
  ],
  read: [
    R('Cambridge Grammar — Already, still or yet', 'https://dictionary.cambridge.org/grammar/british-grammar/already-still-or-yet', 'اقرأ الصفحة كلها، وقارن بين still و yet.', 'Read the whole page and compare still and yet.'),
    R('Python — venv', 'https://docs.python.org/3/library/venv.html', 'اقرأ أول فقرتين، وجد جملة فيها has been أو have been.', 'Read the first two paragraphs and look for a sentence with has been or have been.'),
    R('Visual Studio Code — Updates', 'https://code.visualstudio.com/updates', 'اعمل skim لآخر إصدار، واكتب 3 أشياء أُضيفت.', 'Skim the latest release and write 3 things that are new.')
  ],
  challenge: B('راجع آخر 5 رسائل أرسلتها وفيها «لم أنته بعد» أو «انتهيت»، واكتبها بالإنجليزية بـ yet و already و just، ومع كل واحدة موعد أو خطوة.', 'Look at your last 5 messages that say "finished" or "not finished". Write them in English with yet, already and just, and add a time or a next step to each.'),
  quiz: [
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ["We haven't chosen a name yet.", "We have chosen a name yet.", "We haven't yet choose a name.", "We didn't chosen a name yet."], B('yet في آخر جملة منفية، وبعد haven\'t التصريف الثالث chosen.', "yet goes at the end of a negative sentence, and the third form chosen follows haven't.")),
    Q(B("I've just deployed the fix. متى حدث ذلك؟", "I've just deployed the fix. When did it happen?"), [B('قبل لحظات', 'a moment ago'), B('الأسبوع الماضي', 'last week'), B('سيحدث بعد قليل', 'it will happen soon'), B('لم يحدث أبداً', 'it never happened')], B('كلمة just مع have تعني قبل لحظة، فتستطيع أن تجرّب الآن.', 'just with have means a moment ago, so you can try it now.')),
    Q(B('أين تضع already؟ She has (1) seen (2) the page (3).', 'Where does already usually go? She has (1) seen (2) the page (3).'), ['1', '2', '3', B('قبل She', 'before She')], B('مكانها الطبيعي بين has والتصريف الثالث: has already seen.', 'Its natural place is between has and the third form: has already seen.')),
    Q(B('سألك زميل: Have you tested it yet? أيّ رد أفيد؟', 'A colleague asks: Have you tested it yet? Which answer helps most?'), ["Not yet. I'll do it after lunch.", 'Not yet.', 'No.', 'I have many other things to do.'], B('جواب ثم موعد، فيعرف زميلك متى يعود إليك.', 'An answer and then a time, so your colleague knows when to come back.')),
    Q(B("We don't use this server any more. ماذا يعني؟", "We don't use this server any more. What does it mean?"), [B('استخدمناه من قبل وتوقفنا', 'we used it before, and we stopped'), B('لم نستخدمه أبداً في حياتنا', 'we never used it in the past'), B('سنستخدمه أكثر', 'we will use it more'), B('نستخدمه الآن فقط', 'we use it only now')], B('not … any more: كان صحيحاً في الماضي ولم يعد كذلك.', 'not … any more: it was true in the past, but it is not true now.')),
    Q(B('The email should have arrived by now. ماذا يقصد المتكلم؟', 'The email should have arrived by now. What does the speaker mean?'), [B('توقعت وصوله قبل هذه اللحظة', 'I expected it before this moment'), B('وصل البريد الآن بالضبط', 'it arrived at exactly this moment'), B('سيصل البريد غداً', 'it will arrive tomorrow'), B('لا أريد هذا البريد', 'I do not want this email')], B('تأخر عن المتوقع، فربما توجد مشكلة تستحق الفحص.', 'It is later than expected, so maybe there is a problem to check.')),
    T(B("أكمل بكلمة واحدة: Is it ___ running? It started an hour ago!", 'Complete with one word: Is it ___ running? It started an hour ago!'), ['still'], B('ما زال يعمل من دون تغيير: still، ومكانها قبل الفعل.', 'Nothing changed: still. It comes before the main verb.')),
    T(B("أكمل بكلمة واحدة: You don't need to call. I've ___ called them. (سبق)", "Complete with one word: You don't need to call. I've ___ called them. (before now)"), ['already'], B('حدث قبل الآن، فلا حاجة إلى أن تتصل: already.', 'It happened before now, so there is no need to call: already.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['The build', 'has', 'just', 'finished.'], B('الفاعل، ثم has، ثم just، ثم التصريف الثالث.', 'The subject, has, just, and then the third form.'))
  ]
};
