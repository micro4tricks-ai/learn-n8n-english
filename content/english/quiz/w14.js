const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: [B('المدة التي استغرقها الاجتماع بالضبط', 'the exact length of time the meeting took'), B('أول دقائق في الاجتماع قبل أن يبدأ', 'the first few minutes before it starts'), B('قائمة المواعيد المتاحة', 'the list of available times')],
    d1q1: [B('قائمة بأسماء الحاضرين فقط', 'only the list of attendee names'), B('عنوان من دون أي تفاصيل', 'a title with no details at all'), B('كل الكلام الذي سيُقال حرفيًا', 'every sentence people will say')],
    d1q2: ['I report Sara.', 'I report for Sara.', 'I report at Sara.'],
    d2q0: ['present simple', 'present perfect', 'future with will'],
    d2q1: [B('سرعة السيرفر في الرد', 'how fast the server responds'), B('سرعة كتابة المبرمج', 'how fast a developer types'), B('عدد الاجتماعات في الأسبوع', 'the number of meetings per week')],
    d2q2: ['We use to release every month before.', 'We used release every month.', 'We used to releasing every month.'],
    d3q0: [B('الكاميرا عندك مغلقة', 'your camera is turned off'), B('الإنترنت عندك مقطوع', 'your internet is down'), B('صوتك عالٍ ومزعج', 'your voice is too loud')],
    d3q1: ['Stop talking now, it is my turn.', 'Wait, wait, wait!', 'You talk too much, listen to me.'],
    d3q2: ['I can\'t able to share my screen.', 'I can\'t to share my screen.', 'I not able to share my screen.'],
    d4q0: ['You\'re wrong, and the cost of this plan is completely crazy.', 'No way, that is never going to happen with our budget.', 'I am not agree, this is a bad plan.'],
    d4q1: ['If we have more developers, we would finish sooner.', 'If we had more developers, we will finish sooner.', 'If we would have more developers, we finish sooner.'],
    d4q2: [B('سرعة الفريق في العمل تزيد', 'the team slowly working faster'), B('خطأ في الكود يتكرر', 'a code bug that keeps coming back'), B('الميزانية تقل مع الوقت', 'the budget shrinking over time')],
    d5q0: ['She said me the build was green.', 'She told that the build was green me.', 'She told to me the build was green.'],
    d5q1: ['He said he will fixed it.', 'He said he would fixed it.', 'He said he fix it.'],
    d5q2: [B('عصبي ويصرخ كثيرًا', 'angry and loud'), B('بطيء في عمله', 'slow at work'), B('خجول وقليل الكلام', 'quiet and shy')],

    t0: [B('موعد الاجتماع القادم', 'the date of the next meeting'), B('قائمة بالشكاوى', 'a list of complaints'), B('أي مواضيع أخرى تظهر', 'any other business that comes up')],
    t1: [B('الإنجازات التي أنهيتها', 'the things you have finished'), B('الاجتماعات التي عندك اليوم', 'the meetings you have today'), B('الأشخاص الذين عملت لهم block في الشات', 'people you have blocked in the chat')],
    t2: ['Today I will working on the tests.', 'Today I working on the tests.', 'Today I am work on the tests.'],
    t3: [B('اجتماع نخطط فيه للـ sprint القادم', 'a meeting to plan the next sprint'), B('اجتماع نعرض فيه العمل على العميل', 'a meeting to show the client the work'), B('اختبار للبرنامج قبل النشر', 'a test of the app before release')],
    t4: [B('الكاميرا الخاصة بك مغلقة', 'your camera is turned off'), B('صوتك مغلق ولا أحد يسمعك', 'you are muted and nobody hears you'), B('شخص آخر يشارك شاشته', 'someone else is sharing a screen')],
    t5: ['Stop talking now because I want to speak first!', 'Hey you, listen to me!', 'Excuse me, you must finish now.'],
    t6: ['If I was you, I will test it first.', 'If I am you, I would test it first.', 'If I would be you, I test it first.'],
    t7: [B('فكرة عامة من دون صاحب', 'a general idea with no owner'), B('سؤال من دون إجابة', 'a question with no answer'), B('شكوى من العميل فقط', 'only a complaint from a client')],
    t8: ['He told that the API was ready.', 'He said me that the API was ready.', 'He said to that the API was ready.'],
    t9: ['They said they can did it.', 'They said we can doing it.', 'They said they could did it.'],
    t10: [B('صفقة بيع وشراء بين شركتين', 'a sales deal between two companies'), B('خطأ يتكرر في كل مرة', 'a mistake that happens every time'), B('استبدال موظف بموظف آخر', 'swapping one employee for another')],
    t11: [B('ركوب الطائرة قبل السفر', 'getting on a plane before a trip'), B('إنهاء عمل موظف قديم', 'ending the job of an old employee'), B('نقل البيانات إلى سيرفر جديد', 'moving data to a new server')]
  },
  test: [
    { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['I test always my code.', 'Always I test my code.', 'I always test my code.', 'I test my code always before.'], a: 2, why: B('always تأتي قبل الفعل العادي.', '"Always" goes before a normal verb.') },
    { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The server is always slow.', 'The server always is slow on.', 'The server slow is always.', 'Always the server slow.'], a: 0, why: B('مع verb to be، always تأتي بعده.', 'With the verb "to be", "always" comes after it.') },
    { q: B('اختر الصحيح: `I\'m responsible ___ the API integrations.`', 'Choose the preposition: `I\'m responsible ___ the API integrations.`'), o: ['of', 'for', 'about', 'from'], a: 1, why: B('responsible for.', 'The phrase is "responsible for".') },
    { q: B('في Scrum، من الذي يحدد الأولويات؟', 'In Scrum, who sets the priorities?'), o: ['the scrum master', 'the newest developer', 'the head of sales', 'the product owner'], a: 3, why: B('الـ product owner يحدد الأولويات في الـ backlog.', 'The product owner sets the priorities.') },
    { q: B('الـ backlog هو:', 'The backlog is:'), o: [B('قائمة العمل الذي ينتظر التنفيذ', 'the list of work waiting to be done'), B('سجل أخطاء السيرفر', 'the server\'s error log'), B('العمل الذي انتهى ونُشر', 'the work that is already released'), B('محضر آخر اجتماع', 'the minutes of the last meeting')], a: 0, why: B('backlog = العمل المتراكم المنتظر.', 'The backlog is the work still waiting.') },
    { q: B('اختر الصحيح: `___ you use to work with PHP?`', 'Choose the correct word: `___ you use to work with PHP?`'), o: ['Do', 'Were', 'Did', 'Have'], a: 2, why: B('السؤال: Did you use to…?', 'The question form is "Did you use to...?"') },
    { q: B('وأنت تتكلم في مكالمة تسمع صوتك يعود إليك مرتين. تقول:', 'On a call you hear your own voice coming back. You say:'), o: ['You\'re on mute.', 'There\'s an echo.', 'My camera is off.', 'Can you see my screen?'], a: 1, why: B('echo = صدى الصوت.', 'An echo is your sound coming back.') },
    { q: B('الإنترنت عندك ضعيف والصوت يتقطع. أنسب جملة:', 'Your connection is weak and the sound keeps cutting. The best sentence:'), o: ['I\'ll turn on my camera to help.', 'I\'ll share my screen in high quality.', 'I\'ll speak louder so you can hear me.', 'I\'ll turn off my camera to save bandwidth.'], a: 3, why: B('إغلاق الكاميرا يوفر bandwidth.', 'Turning the camera off saves bandwidth.') },
    { q: B('«Could you go back to the previous slide?» معناها:', '"Could you go back to the previous slide?" means:'), o: [B('هل يمكنك العودة إلى الشريحة السابقة؟', 'please show the slide before this one'), B('هل يمكنك الانتقال إلى الشريحة التالية؟', 'please show the next slide'), B('هل يمكنك إغلاق العرض؟', 'please close the presentation'), B('هل يمكنك العودة إلى أول شريحة؟', 'please go back to the first slide')], a: 0, why: B('previous = السابق.', '"Previous" means the one before.') },
    { q: B('قال زميلك `What if we start with a POC?` ماذا يفعل؟', 'A colleague says `What if we start with a POC?` What is he doing?'), o: [B('يرفض الفكرة تمامًا', 'rejecting the whole idea'), B('يقترح طريقة', 'suggesting a way forward'), B('يسأل ما معنى POC', 'asking what POC means'), B('ينهي الاجتماع', 'ending the meeting')], a: 1, why: B('What if we…? صيغة اقتراح مهذبة.', '"What if we...?" is a polite way to make a suggestion.') },
    { q: B('سأل العميل «Can you add Arabic support?». بالكلام المنقول:', 'The client asked "Can you add Arabic support?". In reported speech:'), o: ['The client asked whether can we add Arabic support.', 'The client asked us we could add Arabic support?', 'The client asked whether we could add Arabic support.', 'The client said whether could we add Arabic support.'], a: 2, why: B('asked whether + فاعل + could، بترتيب الجملة العادي.', 'Use "asked whether" plus normal word order, and "can" becomes "could".') },
    { q: B('«Let\'s have a quick sync.» معناها:', '"Let\'s have a quick sync." means:'), o: [B('نرفع الملفات على الـ cloud', 'let us upload the files to the cloud'), B('نأخذ استراحة سريعة', 'let us take a short break'), B('نعمل أسرع', 'let us work faster'), B('نتكلم قليلًا لكي نكون على نفس الفهم', 'let us talk briefly to align')], a: 3, why: B('sync = اجتماع قصير للتنسيق.', 'A sync is a short meeting to align.') },
    { q: B('رسالة ملخص بعد الاجتماع. أنسب جملة أخيرة:', 'A summary email after a meeting. The best last line:'), o: ['Let me know if I missed anything.', 'Do not reply to this message.', 'You should have listened better.', 'I hope you remember it all.'], a: 0, why: B('تعطي الناس فرصة لتصحيح الملخص.', 'It invites others to correct the summary.') },
    { q: B('زميلة تشرح نفس النقطة ثلاث مرات بهدوء ومن دون ضيق. هي:', 'A colleague calmly explains the same point three times. She is:'), o: ['patient', 'impatient', 'annoyed', 'careless'], a: 0, why: B('patient = صبور.', 'Patient means able to stay calm and wait.') }
  ]
};
