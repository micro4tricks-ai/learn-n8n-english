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
    d3q2: [B('تلف السيرفر حول نفسه', 'turn the server around'), B('تحذف السيرفر', 'delete the server'), B('تقوم بـ restart لسيرفر قديم', 'restart an old server')],
    d4q0: ['Hi Sara', 'Hi Sara, are you there? I have a small problem and I need your help with it, please.', 'Sara, the deploy is broken!!! Please come and fix it for me now, it is very urgent!!!'],
    d4q1: [B('ألغينا الإصدار تمامًا', 'we cancelled the release'), B('نشرنا الإصدار مبكرًا', 'we published the release early'), B('أغلقنا النسخة القديمة', 'we turned off the old release')],
    d4q2: ['We have less bug now.', 'We have fewer memory now.', 'We have a little bugs now.'],
    d5q0: ['I\'m nervous from the demo.', 'I\'m nervous on the demo.', 'I\'m nerves about the demo.'],
    d5q1: ['We\'re proud from this release.', 'We\'re proud with this release.', 'We\'re proud on this release.'],
    d5q2: ['This version is differ from the old one.', 'This version is different of the old one.', 'This version is different with the old one.'],

    t0: [B('عاجل جدًا، رد الآن', 'very urgent, reply now'), B('للعلم فقط، لا رد مطلوب', 'for your information only'), B('سيُحدَّد لاحقًا', 'to be decided later')],
    t1: [B('مشغول جدًا الآن', 'very busy right now'), B('في اجتماع مع العميل', 'in a meeting with a client'), B('متأخر عن الـ deadline', 'late for the deadline')],
    t2: ['plan of costs', 'price of change', 'product on the cloud'],
    t3: ['FYI, OOO till EOD.', 'OOO lol, ttyl', 'Gonna be OOO til EOD, so ping me tmrw, thx.'],
    t4: ['Please login again.', 'Please log-in again.', 'Please logging in again.'],
    t5: ['Setup the project first.', 'Set-up the project first.', 'Setting up the project first.'],
    t6: [B('طُلبت منا خطة جديدة', 'we were asked for a new plan'), B('ألغينا الخطة كلها', 'we cancelled the whole plan'), B('عدنا إلى الخطة القديمة', 'we went back to the old plan')],
    t7: [B('نمسح الكاش ونبدأ من البداية', 'we clear the cache and start again'), B('البرنامج كله يتوقف', 'the whole app stops'), B('نعيد المال إلى العميل', 'we pay the client back')],
    t8: ['Hi', 'Anyone here?', 'Hi team, npm is not working at all and I am really very tired of it. Please help me now, someone!'],
    t9: ['It uses fewer memory.', 'It uses lesser memorys.', 'It uses a few memory.'],
    t10: ['I\'m worried from the deadline.', 'I\'m worried of the deadline.', 'I\'m worried on the deadline.'],
    t11: ['This is impossible, and it is not my fault that the plan is so bad.', 'I give up.', 'I can\'t do it.']
  },
  test: [
    { q: B('تريد أن توضّح أن هذا الكلام رأيك أنت. تبدأ الرسالة بـ:', 'You want to show that this is your own opinion. You start the message with:'), o: ['IMO', 'FYI', 'TBD', 'OOO'], a: 0, why: B('IMO = in my opinion.', 'IMO means "in my opinion".') },
    { q: B('«Release date: TBD» معناها:', '"Release date: TBD" means:'), o: [B('أُلغي الإصدار بالفعل', 'the release is cancelled'), B('الموعد اليوم في آخر النهار', 'the date is today, at end of day'), B('الموعد لم يُحدَّد بعد', 'the date has not been decided yet'), B('انتهى الإصدار بالفعل', 'the release is already done')], a: 2, why: B('TBD = to be decided.', 'TBD means "to be decided".') },
    { q: B('كتب زميلك `DM me the details.` ماذا تفعل؟', 'A colleague writes `DM me the details.` What do you do?'), o: [B('تكتب التفاصيل في القناة العامة', 'post the details in the public channel'), B('ترسل إليه التفاصيل في رسالة خاصة', 'send them to him in a private message'), B('ترسل التفاصيل بالبريد إلى الفريق', 'email the details to the team'), B('تنتظر حتى يرسل هو إليك', 'wait until he messages you')], a: 1, why: B('DM = direct message.', 'DM means a direct (private) message.') },
    { q: B('الـ KPI هو:', 'A KPI is:'), o: [B('مفتاح سري للدخول إلى الـ API', 'a secret key for using an API'), B('أول نسخة بسيطة من المنتج', 'the first simple version of a product'), B('اتفاق على مستوى الخدمة', 'an agreement about service level'), B('مؤشر يقيس الأداء', 'a number that measures performance')], a: 3, why: B('KPI = key performance indicator.', 'KPI stands for "key performance indicator".') },
    { q: B('تريد أن ينهي زميلك شيئًا اليوم. أنسب رسالة:', 'You need a colleague to finish something today. The best message:'), o: ['Could you finish this today? Thanks!', 'Do this today.', 'Why is this not done yet?', 'You have to finish it. Today. No excuses.'], a: 0, why: B('السؤال بـ Could you مع الشكر يجعل الأمر ألطف.', 'A "Could you…?" question with thanks softens the command.') },
    { q: B('أيّ جملة خالية من كلمة زائدة؟', 'Which sentence has no unnecessary word?'), o: ['Please return back the laptop.', 'Please repeat again the test.', 'Please return the laptop.', 'We share our future plans ahead.'], a: 2, why: B('return أصلًا معناها يعيد، فـ back زيادة.', '"Return" already means give back, so "back" is extra.') },
    { q: B('اختر الصحيح: `New users must ___ before they can book.`', 'Choose the correct words: `New users must ___ before they can book.`'), o: ['shut down', 'sign up', 'put off', 'give up'], a: 1, why: B('sign up = إنشاء حساب جديد.', 'To sign up is to create a new account.') },
    { q: B('«I found out why the job was slow.» معناها:', '"I found out why the job was slow." means:'), o: [B('اكتشفت سبب البطء', 'I discovered the reason for it'), B('جعلت الـ job أبطأ', 'I made the job even slower'), B('تركت العمل بسبب البطء', 'I left work because of it'), B('ما زلت أبحث عن السبب', 'I am still looking for the reason')], a: 0, why: B('find out = يكتشف.', 'To find out is to discover.') },
    { q: B('«We finally worked out the bug.» معناها:', '"We finally worked out the bug." means:'), o: [B('استسلمنا وتركنا المشكلة', 'we gave up on the bug'), B('أجّلنا المشكلة إلى الأسبوع القادم', 'we put it off until next week'), B('عملنا وقتًا إضافيًا على المشكلة', 'we worked overtime on the bug'), B('استطعنا حل المشكلة', 'we managed to solve the bug')], a: 3, why: B('work out = يحل أو ينجح في.', 'To work out is to solve or succeed with something.') },
    { q: B('رأيت error code لا تفهمه. «I\'ll look it up.» يعني:', 'You see an error code you do not know. "I\'ll look it up." means:'), o: [B('سأبلّغ المدير به', 'I will report it to my manager'), B('سأبحث عن معلومة عنه', 'I will search for information about it'), B('سأتجاهله', 'I will ignore it'), B('سأحذفه من الـ log', 'I will delete it from the log')], a: 1, why: B('look up = يبحث عن معلومة.', 'To look something up is to search for information.') },
    { q: B('اختر الصحيح: `Yesterday we ___ the security tests.`', 'Choose the correct words: `Yesterday we ___ the security tests.`'), o: ['fell back on', 'turned up', 'carried out', 'looked after'], a: 2, why: B('carry out = ينفّذ أو يُجري.', 'To carry out means to do or perform.') },
    { q: B('عندك أول demo غدًا وأنت قلق منه ومتوتر. تقول:', 'You have your first demo tomorrow and you feel tense. You say:'), o: ['I\'m a bit nervous about the demo.', 'I\'m very nervy from the demo.', 'I\'m a bit relaxed about the demo.', 'I have a nervous from the demo.'], a: 0, why: B('nervous about + الشيء.', 'Use "nervous about" plus the thing.') },
    { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The new form is the same like the old one.', 'The new form is same of the old one.', 'The new form is the same with the old one.', 'The new form is the same as the old one.'], a: 3, why: B('التعبير الثابت the same as.', 'The fixed phrase is "the same as".') },
    { q: B('اختر الصحيح: `I\'m annoyed ___ Ali; he deleted my branch.`', 'Choose the preposition: `I\'m annoyed ___ Ali; he deleted my branch.`'), o: ['from', 'with', 'of', 'on'], a: 1, why: B('annoyed with لشخص، وannoyed about لشيء.', 'Use "annoyed with" a person and "annoyed about" a thing.') }
  ]
};
