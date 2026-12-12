const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: ['early on duty', 'end of deal', 'end of December'],
    d1q1: ['as fast as I can', 'as soon as I know', 'after all I knew'],
    d1q2: ['Thanks alot!', 'Thanks allot!', 'Thanks a lots!'],
    d2q0: ['most variable product', 'main version plan', 'maximum value of the project'],
    d2q1: ['Fix this now. I need it today.', 'WHY IS IT BROKEN AGAIN??', 'This is broken. Who did this? You must fix it.'],
    d2q2: [B('سعر المنتج النهائي للعميل', 'the final price for the client'), B('اسم السيرفر ومكانه في العالم', 'the name and location of the server'), B('عدد المبرمجين في الفريق', 'the number of developers in the team')],
    d3q0: ['Login to continue', 'Log-in to continue', 'Logging to continue'],
    d3q1: ['The back up failed last night.', 'The back-up it failed last night.', 'The backed up failed last night.'],
    d3q2: [B('تلف السيرفر حوالين نفسه', 'turn the server around'), B('تمسح السيرفر', 'delete the server'), B('تعمل restart لسيرفر قديم', 'restart an old server')],
    d4q0: ['Hi Sara', 'Hi Sara, are you there? I have a small problem and I need your help with it, please.', 'Sara, the deploy is broken!!! Please come and fix it for me now, it is very urgent!!!'],
    d4q1: [B('ألغينا الإصدار خالص', 'we cancelled the release'), B('نشرنا الإصدار بدري', 'we published the release early'), B('قفلنا النسخة القديمة', 'we turned off the old release')],
    d4q2: ['We have less bug now.', 'We have fewer memory now.', 'We have a little bugs now.'],
    d5q0: ['I\'m nervous from the demo.', 'I\'m nervous on the demo.', 'I\'m nerves about the demo.'],
    d5q1: ['We\'re proud from this release.', 'We\'re proud with this release.', 'We\'re proud on this release.'],
    d5q2: ['This version is differ from the old one.', 'This version is different of the old one.', 'This version is different with the old one.'],

    t0: [B('عاجل جدًا، رد دلوقتي', 'very urgent, reply now'), B('للعلم بس، مفيش رد مطلوب', 'for your information only'), B('لسه هيتحدد بعدين', 'to be decided later')],
    t1: [B('مشغول جدًا دلوقتي', 'very busy right now'), B('في اجتماع مع العميل', 'in a meeting with a client'), B('متأخر على الـ deadline', 'late for the deadline')],
    t2: ['plan of costs', 'price of change', 'product on the cloud'],
    t3: ['FYI, OOO till EOD.', 'OOO lol, ttyl', 'Gonna be OOO til EOD, so ping me tmrw, thx.'],
    t4: ['Please login again.', 'Please log-in again.', 'Please logging in again.'],
    t5: ['Setup the project first.', 'Set-up the project first.', 'Setting up the project first.'],
    t6: [B('اتطلب مننا خطة جديدة', 'we were asked for a new plan'), B('ألغينا الخطة كلها', 'we cancelled the whole plan'), B('رجعنا للخطة القديمة', 'we went back to the old plan')],
    t7: [B('بنمسح الكاش ونبدأ من الأول', 'we clear the cache and start again'), B('البرنامج كله بيقف', 'the whole app stops'), B('بنرجّع الفلوس للعميل', 'we pay the client back')],
    t8: ['Hi', 'Anyone here?', 'Hi team, npm is not working at all and I am really very tired of it. Please help me now, someone!'],
    t9: ['It uses fewer memory.', 'It uses lesser memorys.', 'It uses a few memory.'],
    t10: ['I\'m worried from the deadline.', 'I\'m worried of the deadline.', 'I\'m worried on the deadline.'],
    t11: ['This is impossible, and it is not my fault that the plan is so bad.', 'I give up.', 'I can\'t do it.']
  },
  test: [
    { q: B('عايز توضّح إن الكلام ده رأيك إنت. تبدأ الرسالة بـ:', 'You want to show that this is your own opinion. You start the message with:'), o: ['IMO', 'FYI', 'TBD', 'OOO'], a: 0, why: B('IMO = in my opinion.', 'IMO means "in my opinion".') },
    { q: B('«Release date: TBD» معناها:', '"Release date: TBD" means:'), o: [B('الإصدار اتلغى خلاص', 'the release is cancelled'), B('الميعاد هو النهارده آخر اليوم', 'the date is today, at end of day'), B('الميعاد لسه متحددش', 'the date has not been decided yet'), B('الإصدار خلص خلاص', 'the release is already done')], a: 2, why: B('TBD = to be decided.', 'TBD means "to be decided".') },
    { q: B('زميلك كتب `DM me the details.` تعمل إيه؟', 'A colleague writes `DM me the details.` What do you do?'), o: [B('تكتب التفاصيل في القناة العامة', 'post the details in the public channel'), B('تبعتله التفاصيل في رسالة خاصة', 'send them to him in a private message'), B('تبعت التفاصيل بإيميل للفريق', 'email the details to the team'), B('تستنى لحد ما هو يبعتلك', 'wait until he messages you')], a: 1, why: B('DM = direct message.', 'DM means a direct (private) message.') },
    { q: B('الـ KPI هو:', 'A KPI is:'), o: [B('مفتاح سري للدخول على الـ API', 'a secret key for using an API'), B('أول نسخة بسيطة من المنتج', 'the first simple version of a product'), B('اتفاق على مستوى الخدمة', 'an agreement about service level'), B('مؤشر بيقيس الأداء', 'a number that measures performance')], a: 3, why: B('KPI = key performance indicator.', 'KPI stands for "key performance indicator".') },
    { q: B('عايز زميلك يخلّص حاجة النهارده. أنسب رسالة:', 'You need a colleague to finish something today. The best message:'), o: ['Could you finish this today? Thanks!', 'Do this today.', 'Why is this not done yet?', 'You have to finish it. Today. No excuses.'], a: 0, why: B('السؤال بـ Could you مع شكر بيخلي الأمر ألطف.', 'A "Could you…?" question with thanks softens the command.') },
    { q: B('أنهي جملة من غير كلمة زيادة؟', 'Which sentence has no unnecessary word?'), o: ['Please return back the laptop.', 'Please repeat again the test.', 'Please return the laptop.', 'We share our future plans ahead.'], a: 2, why: B('return أصلاً معناها يرجّع، فـ back زيادة.', '"Return" already means give back, so "back" is extra.') },
    { q: B('اختار الصح: `New users must ___ before they can book.`', 'Choose the correct words: `New users must ___ before they can book.`'), o: ['shut down', 'sign up', 'put off', 'give up'], a: 1, why: B('sign up = يعمل حساب جديد.', 'To sign up is to create a new account.') },
    { q: B('«I found out why the job was slow.» معناها:', '"I found out why the job was slow." means:'), o: [B('اكتشفت سبب البطء', 'I discovered the reason for it'), B('خليت الـ job أبطأ', 'I made the job even slower'), B('مشيت من الشغل عشان البطء', 'I left work because of it'), B('لسه بدوّر على السبب', 'I am still looking for the reason')], a: 0, why: B('find out = يكتشف.', 'To find out is to discover.') },
    { q: B('«We finally worked out the bug.» معناها:', '"We finally worked out the bug." means:'), o: [B('استسلمنا وسبنا المشكلة', 'we gave up on the bug'), B('أجّلنا المشكلة للأسبوع الجاي', 'we put it off until next week'), B('اشتغلنا وقت إضافي على المشكلة', 'we worked overtime on the bug'), B('عرفنا نحل المشكلة', 'we managed to solve the bug')], a: 3, why: B('work out = يحل أو ينجح في.', 'To work out is to solve or succeed with something.') },
    { q: B('شفت error code مش فاهمه. «I\'ll look it up.» يعني:', 'You see an error code you do not know. "I\'ll look it up." means:'), o: [B('هبلّغ المدير بيه', 'I will report it to my manager'), B('هدوّر على معلومة عنه', 'I will search for information about it'), B('هتجاهله', 'I will ignore it'), B('همسحه من الـ log', 'I will delete it from the log')], a: 1, why: B('look up = يدوّر على معلومة.', 'To look something up is to search for information.') },
    { q: B('اختار الصح: `Yesterday we ___ the security tests.`', 'Choose the correct words: `Yesterday we ___ the security tests.`'), o: ['fell back on', 'turned up', 'carried out', 'looked after'], a: 2, why: B('carry out = ينفّذ أو يعمل.', 'To carry out means to do or perform.') },
    { q: B('عندك أول demo بكرة وقلقان منه ومتوتر. تقول:', 'You have your first demo tomorrow and you feel tense. You say:'), o: ['I\'m a bit nervous about the demo.', 'I\'m very nervy from the demo.', 'I\'m a bit relaxed about the demo.', 'I have a nervous from the demo.'], a: 0, why: B('nervous about + الحاجة.', 'Use "nervous about" plus the thing.') },
    { q: B('اختار الصح:', 'Choose the correct one:'), o: ['The new form is the same like the old one.', 'The new form is same of the old one.', 'The new form is the same with the old one.', 'The new form is the same as the old one.'], a: 3, why: B('التعبير الثابت the same as.', 'The fixed phrase is "the same as".') },
    { q: B('اختار الصح: `I\'m annoyed ___ Ali; he deleted my branch.`', 'Choose the preposition: `I\'m annoyed ___ Ali; he deleted my branch.`'), o: ['from', 'with', 'of', 'on'], a: 1, why: B('annoyed with شخص، annoyed about حاجة.', 'Use "annoyed with" a person and "annoyed about" a thing.') }
  ]
};
