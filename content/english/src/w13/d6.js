const { B, Q, T, O } = require('../lib');
const SOL = `**Sunday — status, team channel**
Done: I've finished the search page. In progress: I'm working on the filters. Next: I'll start the export tomorrow. Blocked: nothing.

**Sunday — request for help, team channel**
Hi all! I'm trying to run the tests on my laptop. They stop with "port 5432 is already in use". I've restarted the computer, and nothing changed. Do you know how to find the program that uses the port?

**Sunday — closing it, in the thread**
Solved! An old database was still running. I shut it down. Thanks for the tip, Lina!

**Monday — heads-up, team channel**
Heads-up: I'm going to restart the test server at 2 p.m., Cairo time. It will be down for about five minutes.

**Monday — bad news with a TL;DR, team channel**
TL;DR: the export will be ready on Thursday, not Wednesday. I ran into a problem with Arabic names in the file. I've figured out the reason, and I need one more day to test it.

**Tuesday — a worry, DM to the manager**
Two of the four reports are still open. I'm concerned that we won't finish them by Thursday. Could we release the first two and put off the others until Sunday?

**Tuesday — thanks, team channel**
Thanks for testing the filters on your old phone, Omar. We found a bug that nobody else could see.

**Wednesday — an answer, in a thread**
AFAIK, the key works until June. Sara can confirm.

**Wednesday — a reminder, DM**
Hi Noor! Following up on this: I still need the logo by tomorrow. Could you send it when you have a minute?

**Thursday — being away, team channel**
I'm OOO on Sunday. For the export, please ask Lina.

**Two of them as emails to a client**

**Subject:** Update: the export will be ready on Thursday
Dear Ms Adel,
I'm writing to let you know that the export will be ready on Thursday, and not on Wednesday. We found a problem with Arabic names, and we need one more day to test the fix. I apologize for the delay.
Kind regards,
Karim

**Subject:** Out of the office on Sunday
Dear Ms Adel,
I will be out of the office on Sunday. If you have any questions about the export, please write to my colleague Lina. I will reply to your emails on Monday.
Kind regards,
Karim

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تكتب أسبوع عمل كاملاً على الشات في عشر رسائل، كل واحدة بنبرتها ومكانها، ثم تؤدي الاختبار. يُفتح الأسبوع 14 عندما تحصل على 70% أو أكثر.', 'Write a full work week in chat in ten messages, each with the right tone and place. Then take the test. Week 14 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: اكتب ثمانية اختصارات من ذاكرتك، ومع كل واحد كلماته الكاملة.', 'Day 1: write eight abbreviations from memory, each with its full words.'),
    B('اليوم 2: heads-up من ثلاثة أسطر، وثلاث جمل بـ fewer وثلاث بـ less.', 'Day 2: a heads-up in three lines, three sentences with fewer, and three with less.'),
    B('اليوم 3: ضع it مع: back up، shut down، look into، set up، run into.', 'Day 3: use it with: back up, shut down, look into, set up, run into.'),
    B("اليوم 4: طلب مساعدة من أربعة أسطر، ثم تحديث من أربعة أسطر.", 'Day 4: a request for help in four lines, and then a status in four lines.'),
    B('اليوم 5: ثماني صفات مع حروف الجر، وقلق مهني من ثلاثة أجزاء.', 'Day 5: eight adjectives with their prepositions, and a professional worry in three parts.'),
    B('من الأسبوع 12: حوّل رسالة شات واحدة إلى إيميل كامل من خمسة أجزاء.', 'From week 12: turn one chat message into a full email with five parts.')
  ],
  project: B('اكتب ملفاً `week-13-chat.md` فيه **أسبوع عمل على الشات**: عشر رسائل عن مشروع واحد، حقيقي أو متخيّل. فوق كل رسالة اكتب اليوم والمكان (channel، أو thread، أو DM).\n\n1. تحديث: Done / In progress / Next / Blocked.\n2. طلب مساعدة من أربعة أسطر.\n3. إغلاق الموضوع نفسه بـ Solved.\n4. heads-up قبل تغيير.\n5. خبر سيئ يبدأ بـ TL;DR.\n6. قلق مهني لمديرك.\n7. شكر محدد لزميل.\n8. جواب لست متأكداً منه تماماً.\n9. تذكير لطيف.\n10. رسالة غياب.\n\nثم اكتب **اثنتين منها كإيميل رسمي لعميل**، بلا أيّ اختصار.\n\nفي الملف كله ستة على الأقل من أفعال الأسبوع (ran into، put off، shut down …).', 'Write a file, `week-13-chat.md`, with **a work week in chat**: ten messages about one project, real or imagined. Above each message, write the day and the place (channel, thread or DM).\n\n1. A status: Done / In progress / Next / Blocked.\n2. A request for help in four lines.\n3. The same topic closed with Solved.\n4. A heads-up before a change.\n5. Bad news that starts with TL;DR.\n6. A professional worry for your manager.\n7. An exact thank you to a colleague.\n8. An answer that you are not fully sure about.\n9. A friendly reminder.\n10. A message about being away.\n\nThen write **two of them as formal emails to a client**, with no abbreviations.\n\nUse six or more verbs from this week in the file (ran into, put off, shut down …).'),
  doneIf: [
    B('كل رسالة تُفهم وحدها، ولا تحتاج إلى رسالة قبلها.', 'Every message is clear on its own and needs no message before it.'),
    B('طلب المساعدة فيه ما جربته، وينتهي بسؤال محدد.', 'The request for help says what you tried and ends with an exact question.'),
    B('كل موعد فيه يوم أو ساعة، وليس فيه soon.', 'Every date is a day or an hour, and never soon.'),
    B('النقد والقلق في DM، والشكر في القناة.', 'Worries and criticism are in a DM, and thanks are in the channel.'),
    B('الإيميلان بلا اختصار واحد، وفي كل منهما موضوع وتحية وخاتمة.', 'The two emails have no abbreviations, and each has a subject, a greeting and a closing.'),
    B('قرأت الرسائل بصوت غاضب، ولم تبدُ أيّ منها قاسية.', 'You read the messages out loud in an angry voice, and none of them sounded rude.')
  ],
  solution: B(SOL + '**لاحظ**\nالخبر نفسه في الشات وفي الإيميل، لكن الإيميل أطول قليلاً، وبلا OOO، وفيه اعتذار.', SOL + '**Notice**\nThe news is the same in the chat and in the email. The email is a little longer, has no OOO, and has an apology.'),
  pitfalls: [
    B('خمس رسائل قصيرة متتالية بدلاً من واحدة. كل واحدة تنبيه جديد لكل من في القناة.', 'Five short messages in a row and not one. Each of them is a new notification for everybody in the channel.'),
    B('@channel لسؤال يخص شخصاً واحداً. اكتب اسمه فقط.', '@channel for a question that is for one person. Write only their name.'),
    B('OK. وحدها رداً على رسالة طويلة. قل ما فهمته وما ستفعله: OK, I\'ll test it today.', "Only OK. as an answer to a long message. Say what you will do: OK, I'll test it today."),
    B('مفتاح أو كلمة مرور في الشات «لدقيقة واحدة». الرسالة تبقى في السجل حتى بعد حذفها أحياناً.', 'A key or a password in the chat just for a minute. It may stay in the history or in a notification, even after you delete it.')
  ],
  test: [
    Q(B('رسالة طويلة عن عطل. أول سطر فيها:', 'A long message about a problem. The first line is:'), ['TL;DR: payments work again.', 'It all started on Sunday when I came to the office.', 'FYI OOO TBD.', 'Hello?'], B('الخلاصة أولاً، ومن يريد التفاصيل يكمل القراءة.', 'The short version comes first, and people can read on for details.')),
    Q(B("What's the ETA? يسأل الكاتب:", "What's the ETA? The writer asks:"), [B('متى تتوقع أن ينتهي؟', 'when do you think it will be ready?'), B('كم سيكلّف هذا العمل من البداية إلى النهاية؟', 'how much will this work cost from start to finish?'), B('أين المشكلة؟', 'where is the problem?'), B('من المسؤول؟', 'who is responsible?')], B('estimated time of arrival: الوقت المتوقع لا المؤكد.', 'estimated time of arrival: the time that you expect.')),
    Q(B('Sara is OOO until Sunday. أين Sara؟', 'Sara is OOO until Sunday. Where is Sara?'), [B('ليست في العمل', 'away from work'), B('في اجتماع طويل لا ينتهي قبل يوم الأحد', 'in a long meeting that ends on Sunday'), B('في المكتب', 'in the office'), B('على الهاتف', 'on the phone')], B('out of office: إجازة أو سفر، وستعود يوم الأحد.', 'out of office: she is on holiday or travelling, and she is back on Sunday.')),
    Q(B('إيميل رسمي لعميل. أيّ سطر مناسب؟', 'A formal email to a client. Which line fits?'), ['We will send the date next week.', 'ETA TBD, will ping u.', 'FYI: EOD, IMO.', 'AFAIK it is OK, BTW.'], B('كلمات كاملة وواضحة، فقد لا يعرف العميل اختصاراتك.', 'It uses full, clear words. The client may not know your abbreviations.')),
    Q(B('نسخة صغيرة يستخدمها أول العملاء ليعطوا رأيهم:', 'A small version that the first clients use and give opinions about:'), ['MVP', 'POC', 'SLA', 'EOD'], B('minimum viable product: أصغر نسخة مفيدة لمستخدم حقيقي.', 'minimum viable product: the smallest version that is useful to real users.')),
    Q(B('Our SLA is 99.9% uptime. هذه الجملة:', 'Our SLA is 99.9% uptime. This is:'), [B('وعد مكتوب للعميل', 'a written promise to the client'), B('رقم اخترناه لأنه يبدو جميلاً على الموقع', 'a number that we chose because it looks nice on the site'), B('عدد المستخدمين', 'the number of users'), B('اسم الخادم', 'the name of the server')], B('service-level agreement: اتفاق على مستوى الخدمة.', 'service-level agreement: what the service promises to the client.')),
    Q(B('We need ___ meetings and more writing.', 'We need ___ meetings and more writing.'), ['fewer', 'less', 'much', 'little'], B('كلمة meetings جمع ويمكن عدها، فنقول fewer.', 'We can count meetings, and the word is plural: fewer.')),
    Q(B('This takes ___ time than before.', 'This takes ___ time than before.'), ['less', 'fewer', 'many', 'few'], B('كلمة time لا تُعد في هذه الجملة، فنقول less.', 'We cannot count time in this sentence, so we say less.')),
    Q(B('We have ___ of open tickets.', 'We have ___ of open tickets.'), ['a lot', 'alot', 'allot', 'lot'], B('نكتبها كلمتين دائماً: a ثم lot، وبعدهما of.', 'It is always two words, a and lot, and then of.')),
    Q(B('تريد أن تنبّه الفريق قبل إعادة التشغيل:', 'You want to warn the team before a restart:'), ['Heads-up: the server restarts at noon.', 'The server restarted, by the way, an hour ago.', 'Who is on the server?', 'Restart!!!'], B('التنبيه يأتي قبل الحدث لا بعده، وفيه ماذا ومتى.', 'A warning comes before the event and says what and when.')),
    Q(B('ملاحظة سلبية على عمل زميل واحد. أين تكتبها؟', 'You have a negative comment about the work of one colleague. Where do you write it?'), ['In a DM', 'In the company channel, with their name', 'In a public thread', 'With @channel'], B('النقد على انفراد يحفظ الاحترام، والمدح أمام الجميع.', 'We criticize in private, and we praise in public.')),
    Q(B('الزر الذي يُدخلك إلى حسابك:', 'The button that takes you into your account says:'), ['Log in', 'Backup', 'Setup', 'Sign up'], B('الزر ينفذ فعلاً، والفعل يُكتب كلمتين: Log in.', 'The button does an action, and the verb is two words: Log in.')),
    Q(B('The files are important. Please ___ .', 'The files are important. Please ___ .'), ['back them up', 'back up them', 'backup them', 'them back up'], B('الضمير them يأتي في وسط الفعل الذي ينفصل.', 'The pronoun goes in the middle of a verb that can split.')),
    Q(B('The error is new. Omar is ___ .', 'The error is new. Omar is ___ .'), ['looking into it', 'looking it into', 'looking it out', 'look into it'], B('look into لا ينفصل، فالضمير بعد الجزأين.', 'look into never splits, so the pronoun comes after both parts.')),
    Q(B('Yesterday I ___ a strange bug.', 'Yesterday I ___ a strange bug.'), ['ran into', 'run into', 'ran out', 'was run into'], B('ماضي run هو ran، والمعنى: واجهت خطأ لم أتوقعه.', 'The past of run is ran, and it means that I met the bug by surprise.')),
    Q(B('After an hour we ___ why it was slow.', 'After an hour we ___ why it was slow.'), ['figured out', 'gave up', 'put off', 'signed up'], B('figured out: فهمنا السبب بعد تفكير وبحث.', 'figured out: we understood the reason after some work.')),
    Q(B('كلمة رسمية بمعنى look into:', 'A formal word for look into is:'), ['investigate', 'postpone', 'discover', 'register'], B('investigate يبحث في السبب، وتناسب التقارير الرسمية.', 'investigate means to look for the reason, and it fits formal reports.')),
    Q(B('لا تقل Hi وتنتظر، لأن:', 'Do not write Hi and wait, because:'), [B('القارئ يتوقف عن عمله بلا فائدة', 'the reader stops working for nothing'), B('كلمة Hi غير مهذبة في كل الشركات', 'the word Hi is rude in every company'), B('الشات لا يقبلها', 'the chat does not allow it'), B('يجب أن تكتب Dear', 'you should write Dear')], B('ضع التحية والسؤال معاً، فيجيب في الوقت المناسب له.', 'Put the greeting and the question together, and they can answer when they have time.')),
    Q(B("I'm blocked ___ I get the password.", "I'm blocked ___ I get the password."), ['until', 'by', 'during', 'since'], B('أنا متوقف طوال هذه المدة، وتنتهي عندما تصل كلمة المرور.', 'I am blocked for all this time, and it ends when the password comes.')),
    Q(B("We can't finish today, so we ___ the release until Monday.", "We can't finish today, so we ___ the release until Monday."), ['put off', 'carried out', 'looked up', 'turned on'], B('put off يؤجل، والماضي منه لا يتغير: put off.', 'put off means to move to a later time, and its past is the same.')),
    Q(B("Don't give up ___ .", "Don't give up ___ ."), ['trying', 'to try', 'try', 'tried'], B('بعد give up يأتي الفعل دائماً بـ ing: trying.', 'After give up the verb takes ing: trying.')),
    Q(B('أفضل تحديث لمديرك:', 'The best status for your manager is:'), ['Three of four pages are done. The last one is due on Tuesday.', 'It is going really well, and everybody is very happy with it.', 'Almost.', 'No problems, I think.'], B('أرقام وموعد، فيعرف أين وصلت من دون سؤال.', 'It has numbers and a day, so your manager does not need to ask.')),
    Q(B('The new menu is ___, and users are ___ .', 'The new menu is ___, and users are ___ .'), ['confusing / confused', 'confused / confusing', 'confusing / confusing', 'confuse / confused'], B('الشيء يأخذ ing، والشخص الذي يشعر يأخذ ed.', 'The thing takes ing, and the people who feel it take ed.')),
    Q(B("I'm worried ___ the budget.", "I'm worried ___ the budget."), ['about', 'of', 'at', 'with'], B('worried و nervous و excited كلها مع about.', 'worried, nervous and excited all go with about.')),
    Q(B('We are proud ___ this release.', 'We are proud ___ this release.'), ['of', 'about to', 'with', 'at'], B('proud مع of دائماً، احفظهما كقطعة واحدة.', 'proud always goes with of. Learn them as one piece.')),
    Q(B('الرسالة الأنسب عن موعد صعب:', 'The best message about a hard deadline is:'), ["I'm concerned about Friday. Could we release half of it?", "It's impossible, and this whole plan makes no sense at all!", "I'm so stressed.", 'Do what you want.'], B('قلق هادئ ومعه اقتراح يمكن أن يقبله المدير.', 'It is a calm worry with an idea that the manager can accept.')),
    Q(B('The mobile page is the same ___ the desktop page.', 'The mobile page is the same ___ the desktop page.'), ['as', 'like', 'from', 'than'], B('the same as للتطابق، و different from للاختلاف.', 'the same as when they are equal, and different from when they are not.')),
    Q(B('من الأسبوع 12: Could you tell me ___ ?', 'From week 12: Could you tell me ___ ?'), ['when the call starts', 'when does the call start', 'when starts the call', 'when the call does start it'], B('السؤال داخل جملة: الفاعل ثم الفعل، وبلا does.', 'The question is inside a sentence: subject, then verb, and no does.')),
    Q(B('من الأسبوع 12: We look forward to ___ you.', 'From week 12: We look forward to ___ you.'), ['meeting', 'meet', 'met', 'be meeting'], B('to هنا حرف جر، وبعدها يأتي الفعل بـ ing.', 'Here to is a preposition, and the verb after it takes ing.')),
    Q(B('من الأسبوع 11: عنوان جيد لتقرير خطأ:', 'From week 11: a good title for a bug report is:'), ['Search returns nothing for Arabic names', 'Search bug, please fix it as soon as you can', 'Search!!!', 'Problem'], B('يقول ماذا يحدث، وأين، وفي أيّ حالة بالضبط.', 'It says what happens, where, and in which case.')),
    Q(B('من الأسبوع 7: I ___ the report. Here is the link.', 'From week 7: I ___ the report. Here is the link.'), ["'ve finished", 'finishing', "'m finish", 'have finish'], B('خبر جديد أثره الآن: have مع التصريف الثالث.', 'It is news with a result now: have and the third form.')),
    Q(B('من الأسبوع 9: أيّ رسالة commit صحيحة؟', 'From week 9: which commit message is correct?'), ['Back up the database before each update', 'Backup the database before each update', 'Backed up database.', 'database backup stuff'], B('فعل أمر من كلمتين: Back up. أما backup فاسم.', 'It needs a command verb with two words: Back up. backup is a noun.')),
    T(B('أكمل باختصار: ___: the office is closed on Thursday. (للعلم فقط)', 'Complete with an abbreviation: ___: the office is closed on Thursday. (only so that you know)'), ['FYI'], B('for your information: خبر للعلم، بلا طلب.', 'for your information: news with no request.')),
    T(B('أكمل باختصار: ___, the API is free, but please check. (على حد علمي)', 'Complete with an abbreviation: ___, the API is free, but please check. (I think so, but I am not sure)'), ['AFAIK'], B('as far as I know: أظن ذلك، ولست متأكداً.', 'as far as I know: I think so, but I am not sure.')),
    T(B('أكمل بكلمة واحدة: This week we have ___ bugs than last week. (أقل)', 'Complete with one word: This week we have ___ bugs than last week. (not as many)'), ['fewer'], B('كلمة bugs تُعد وهي جمع، فالمناسب هو fewer.', 'We can count bugs, and the word is plural: fewer.')),
    T(B("أكمل بكلمة واحدة: The old server is still on. Please shut ___ down.", 'Complete with one word: The old server is still on. Please shut ___ down.'), ['it'], B('الضمير يأتي في وسط shut down، بين الجزأين.', 'The pronoun goes between the two parts of shut down.')),
    T(B('اكتب الماضي من run into.', 'Write the past of run into.'), ['ran into'], B('الفعل run ماضيه ran، أما into فلا تتغير أبداً.', 'The past of run is ran, and into never changes.')),
    T(B("أكمل بكلمة واحدة: I'm good ___ writing tests.", "Complete with one word: I'm good ___ writing tests."), ['at'], B('نستخدم good at مع المهارات، وبعدها اسم أو ing.', 'We use good at for skills, with a noun or ing.')),
    T(B("أكمل بـ ing أو ed: I was ___ (bore) in the long meeting.", 'Complete with ing or ed: I was ___ (bore) in the long meeting.'), ['bored'], B('أنت الشخص الذي يشعر بالملل، فالنهاية ed.', 'You are the person with the feeling, so the ending is ed.')),
    O(B('رتّب طلب المساعدة:', 'Put the request for help in order:'), ["Hi! I'm trying to open the test site.", 'I get a timeout after 30 seconds.', "I've tried my phone and my laptop.", 'Is there a VPN that I need?'], B('المحاولة، ثم ما حدث، ثم ما جربت، ثم السؤال.', 'What you want, what happened, what you tried, and then the question.')),
    O(B('رتّب الخبر السيئ:', 'Put the bad news in order:'), ['TL;DR: the release moves to Thursday.', 'We ran into a problem with the payments.', "We've figured out the reason, and we need a day to test the fix.", "I'll post an update tomorrow at noon."], B('الخلاصة، ثم السبب، ثم أين وصلنا، ثم الخبر القادم.', 'The short version, the reason, where we are, and when the next news comes.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Could', 'you', 'look', 'into it', 'when you have a minute?'], B('هذا طلب لطيف، و look into يبقى معاً قبل it.', 'It is a friendly request, and look into stays together before it.'))
  ]
};
