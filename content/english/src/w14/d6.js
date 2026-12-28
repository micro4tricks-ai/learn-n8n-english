const { B, Q, T, O } = require('../lib');
const SOL = `**1. The invite**
**Title:** Choose the first language of the new help page
The goal is to choose one language for the first version.
Tuesday, 11:00 to 11:20, Cairo time.
Please read the two lists of questions before the meeting.

**Agenda** (20 minutes)
1. Stand-up — everyone, 5 min
2. The two options — Lina, 5 min
3. Decision — Omar, 7 min
4. Next steps — Karim, 3 min

**2. My stand-up**
Yesterday I finished the search on the help page. Today I'm going to connect it to the database. I'm blocked by the missing list of questions. Lina, can we talk about it after the stand-up?

**3. The discussion**
Karim: Thanks for joining. Can everyone hear me? Let's get started.
Lina: I'll share my screen. Can you see it? Option A is Arabic first. Option B is English first.
Omar: The trade-off is speed versus users. English is faster, because the text is ready. But most of our users write to us in Arabic.
Karim: I agree with Omar. If we started with English, support would get the same questions again.
Lina: I see your point, but the Arabic text isn't ready. What if we started with the ten most common questions?
Omar: That makes sense.
Karim: So, if I understand correctly, we start with ten questions in Arabic. Is that right?
Lina: Yes. Can we also add a chat?
Karim: That's a good idea, but it's a different topic. Can we add it to the next meeting?

**4. The summary**
**Subject:** Summary: the help page starts in Arabic
Hi all,
Thanks for the meeting today. Here's a short summary.
**Decision:** We decided to start with ten questions in Arabic.
Omar said that most users wrote to us in Arabic. Lina said that the full Arabic text wasn't ready, and she asked if we could start with ten questions.
**Action items**
- Lina will write the ten questions by Thursday.
- Karim will connect the search by Sunday.
**Next meeting:** the chat.
Please let me know if I missed anything.
Best regards,
Karim

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تدير اجتماعاً قصيراً حقيقياً بالإنجليزية من الدعوة إلى الملخص، ثم تؤدي الاختبار. يُفتح الأسبوع 15 عندما تحصل على 70% أو أكثر.', 'Run a short, real meeting in English from the invite to the summary. Then take the test. Week 15 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: دعوة من أربعة أسطر، وتقديم نفسك من ذاكرتك في 20 ثانية.', 'Day 1: an invite in four lines, and introduce yourself from memory in 20 seconds.'),
    B('اليوم 2: stand-up منطوق في أقل من دقيقة، وثلاث جمل بـ used to.', 'Day 2: a spoken stand-up in under a minute, and three sentences with used to.'),
    B('اليوم 3: عشر جمل لاجتماع فيديو من دون أن تنظر.', 'Day 3: ten sentences for a video meeting, without looking.'),
    B('اليوم 4: ثلاث جمل بـ If we … ed, we would، وقرار مع مهمتين.', 'Day 4: three sentences with If we … ed, we would, and a decision with two tasks.'),
    B('اليوم 5: انقل خمس جمل سمعتها اليوم بـ said و told و asked.', 'Day 5: report five sentences that you heard today with said, told and asked.'),
    B('من الأسبوع 13: اكتب دعوة الاجتماع كرسالة شات، ثم كإيميل لعميل.', 'From week 13: write the invite as a chat message, and then as an email to a client.')
  ],
  project: B('أدر **اجتماعاً حقيقياً من 15 إلى 20 دقيقة بالإنجليزية**: مع زميل، أو صديق يتعلم معك. وإن لم تجد أحداً فمثّل الأدوار كلها وسجّل صوتك.\n\nالموضوع: قرار واحد صغير له خياران.\n\nاكتب في `week-14-meeting.md`:\n1. **الدعوة وجدول الأعمال**: هدف له نهاية، وبنود بأوقات وأسماء.\n2. **الـ stand-up الخاص بك**: اكتبه، ثم قله من دون قراءة.\n3. **النقاش**: أهم 8 جمل قيلت فعلاً، وفيها موافقة، واختلاف بسبب، وجملة بـ If we، وتأكد من الفهم.\n4. **الملخص**: إيميل فيه القرار، ومن قال ماذا (ثلاث جمل منقولة على الأقل)، ومهمتان بأسماء ومواعيد.\n\nستسجّل الاجتماع؟ اسأل الحاضرين أولاً، واحذف التسجيل بعد أن تنتهي.', 'Run **a real meeting of 15 to 20 minutes in English** with a colleague, or with a friend who is learning too. If you have nobody, play all the roles and record your voice.\n\nThe topic: one small decision with two options.\n\nWrite in `week-14-meeting.md`:\n1. **The invite and the agenda**: a goal with an end, and items with times and names.\n2. **Your stand-up**: write it, and then say it without reading.\n3. **The discussion**: the 8 most important sentences that people really said. They should have an agreement, a disagreement with a reason, a sentence with If we, and a check that you understood.\n4. **The summary**: an email with the decision, who said what (three or more reported sentences), and two tasks with names and days.\n\nWill you record the meeting? Ask the others first, and delete the recording when you finish.'),
  doneIf: [
    B('انتهى الاجتماع في وقته، ومعه قرار واحد مكتوب.', 'The meeting ended on time, with one written decision.'),
    B('الـ stand-up أقل من 60 ثانية ومن دون قراءة.', 'Your stand-up is under 60 seconds, and you did not read it.'),
    B('كل حاضر تكلم مرة واحدة على الأقل.', 'Every person spoke at least one time.'),
    B('كل مهمة لها شخص واحد ويوم.', 'Every task has one person and a day.'),
    B('الجمل المنقولة خطوة إلى الماضي، وليس فيها said me.', 'The reported sentences are one step back in time, and none of them has said me.'),
    B('قرأ أحد الحاضرين ملخصك وقال: نعم، هذا ما اتفقنا عليه.', 'A person from the meeting read your summary and said: yes, this is what we agreed on.')
  ],
  solution: B(SOL + '**لاحظ**\nطلب الشات لم يُرفض ولم يُقبل: انتقل إلى الاجتماع القادم، ومكتوب في الملخص. هكذا لا يضيع ولا يوقف القرار.', SOL + '**Notice**\nThe chat was not refused, and it was not accepted: it moved to the next meeting, and it is in the summary. This way nobody forgets it, and it does not stop the decision.'),
  pitfalls: [
    B('اجتماع بلا هدف مكتوب. بعد 20 دقيقة يسأل أحدهم: ماذا نقرر اليوم؟', 'A meeting with no written goal. After 20 minutes somebody asks: what are we deciding today?'),
    B('حفظ الـ stand-up نصاً طويلاً. احفظ ثلاث كلمات فقط، وتكلم منها.', 'You learn a long stand-up by heart. Remember only three words, and speak from them.'),
    B('الصمت لأن لغتك ليست كاملة. جملة قصيرة صحيحة أفضل من فكرة جيدة لم يسمعها أحد.', 'You say nothing because your English is not perfect. A short sentence is better than a good idea that nobody hears.'),
    B('ملخص يصل بعد ثلاثة أيام. تذكّر كل شخص القرار بطريقته في هذه المدة.', 'A summary that comes three days later. By then, each person remembers the decision in a different way.')
  ],
  test: [
    Q(B('أيّ هدف له نهاية واضحة؟', 'Which goal has a clear end?'), ['to choose the colors of the app', 'to talk about the app and its future a little', 'to discuss', 'the app'], B('نعرف بوضوح متى ننتهي: عندما نختار الألوان.', 'We know when we are done: when the colors are chosen.')),
    Q(B('Lina works ___ the payments page.', 'Lina works ___ the payments page.'), ['on', 'for', 'to', 'at with'], B('مع المشروع أو جزء منه نقول work on، ومع الشركة work for.', 'For a project or a part of it we say work on.')),
    Q(B('We ___ the call at ten. (في أغلب الأيام)', 'We ___ the call at ten. (on most days)'), ['usually start', 'start usually always', 'are usually start', 'usually are start'], B('usually قبل الفعل العادي start، وبلا are.', 'usually goes before the normal verb start, and there is no are.')),
    Q(B('Everybody ___ the agenda.', 'Everybody ___ the agenda.'), ['has', 'have', 'are having', 'having'], B('everybody تأخذ فعلاً مفرداً مثل he و she.', 'everybody takes a singular verb, like he and she.')),
    Q(B("Hi all, I'm Noor. I'm ___ tester.", "Hi all, I'm Noor. I'm ___ tester."), ['a', 'an', 'the one', '(nothing)'], B('قبل المهنة نضع a، وكلمة tester تبدأ بصوت ساكن.', 'We put a before a job, and tester starts with a consonant sound.')),
    Q(B('أفضل جملة في الـ stand-up:', 'The best sentence for a stand-up is:'), ['I found the cause of the login bug.', 'I was looking at a lot of things yesterday, you know.', 'Work, work, work.', 'Nothing special.'], B('هذه نتيجة محددة يستفيد منها بقية أعضاء الفريق.', 'It is an exact result that the team can use.')),
    Q(B('مشكلة تحتاج إلى عشر دقائق ظهرت في الـ stand-up:', 'A problem that needs ten minutes comes up in the stand-up:'), ['Can we talk about it after the stand-up?', "Let's solve it now while everybody waits.", 'It is not important.', 'Ask somebody.'], B('الاجتماع قصير، ومن يهمه الأمر يبقى بعده.', 'The meeting is short. The people who need to can stay after it.')),
    Q(B('اجتماع في آخر الـ sprint عن طريقة العمل نفسها:', 'A meeting at the end of a sprint about how the team works:'), ['retrospective', 'backlog', 'velocity', 'waterfall'], B('السؤال فيه: كيف نعمل أفضل في المرة القادمة؟', 'The question is: how can we work better next time?')),
    Q(B('الـ product backlog هو:', 'The product backlog is:'), [B('قائمة مرتبة بالعمل المنتظر', 'an ordered list of work to do'), B('سجل بكل الأخطاء التي أُصلحت في العام الماضي', 'a record of all the bugs from the last year'), B('خادم احتياطي', 'a backup server'), B('ملخص الاجتماع', 'the summary of a meeting')], B('يرتبها مسؤول المنتج، ويضع أهم الأعمال في أعلاها.', 'The product owner puts it in order, with the most important work at the top.')),
    Q(B('This story is five story points. الرقم يقول:', 'This story is five story points. The number shows:'), [B('حجم المهمة مقارنة بغيرها', 'the size of the task next to other tasks'), B('أن العمل سينتهي بعد خمس ساعات بالضبط', 'that the work will be done in exactly five hours'), B('عدد الأشخاص', 'the number of people'), B('ترتيبها في القائمة', 'its place in the list')], B('النقاط للمقارنة داخل الفريق، وليست ساعات.', 'Points compare tasks inside one team, and they are not hours.')),
    Q(B('We ___ meet every day, but now we write updates.', 'We ___ meet every day, but now we write updates.'), ['used to', 'are used to', 'use to', 'were use'], B('هذه عادة كانت في الماضي ثم انتهت: used to.', 'It was a habit in the past, and it stopped: used to.')),
    Q(B("After a year here, I'm used to ___ up early.", "After a year here, I'm used to ___ up early."), ['getting', 'get', 'got', 'gets'], B("be used to متعوّد على، وبعدها الفعل بـ ing.", 'be used to means that it is normal now, and it takes ing.')),
    Q(B('شاشة زميلك ظاهرة، لكن النص صغير:', "You can see your colleague's screen, but the text is small:"), ['Could you zoom in a bit?', 'Could you mute for a moment, please?', 'There is an echo.', 'You dropped off.'], B('zoom in تكبّر ما على الشاشة، و zoom out تصغّره.', 'zoom in makes the text bigger, and zoom out makes it smaller.')),
    Q(B("___ a lot of background noise.", "___ a lot of background noise."), ["There's", "It's have", 'There are', 'They have'], B('كلمة noise لا تُعد هنا، فنستخدم معها There is.', 'We cannot count noise here, so we use There is.')),
    Q(B('Sorry ___ interrupt, but we have two minutes left.', 'Sorry ___ interrupt, but we have two minutes left.'), ['to', 'for', 'of', 'at'], B('sorry to مع الفعل الأصلي، و sorry for مع ing.', 'We say sorry to with the base verb, and sorry for with ing.')),
    Q(B('لتتأكد من فهمك بكلماتك:', 'To check your understanding in your own words:'), ['So, if I understand correctly, …', 'You are not explaining this well, …', 'As you can see, …', 'Before we move on, …'], B('تعيد الفكرة بكلماتك أنت، ثم تسأل: Is that right؟', 'You repeat the idea, and then you ask: Is that right?')),
    Q(B("Let's ___ this topic to the next meeting.", "Let's ___ this topic to the next meeting."), ['move', 'to move', 'moving', 'moved'], B("بعد Let's يأتي الفعل الأصلي مباشرة، بلا to وبلا ing.", "After Let's we use the base verb with no to.")),
    Q(B('أيّ سؤال صحيح؟', 'Which question is correct?'), ['Do you agree with Omar?', 'Are you agree with Omar?', 'Do you agreed with Omar?', 'You are agree with Omar?'], B('agree فعل عادي، والسؤال بـ Do وبعده الفعل الأصلي.', 'agree is a normal verb, so we use Do and the base verb.')),
    Q(B('If we ___ the date, the client would be angry.', 'If we ___ the date, the client would be angry.'), ['moved', 'would move', 'will move', 'moving'], B('هذا تخيل لا خطة: النصف الذي فيه if يأخذ الماضي.', 'We imagine it: the half with if takes the past.')),
    Q(B('Option A is cheap, but it is slow. هذه:', 'Option A is cheap, but it is slow. This is:'), ['a trade-off', 'a sprint', 'an echo', 'an invite'], B('تكسب في السعر وتخسر في السرعة. هذا معنى المقايضة.', 'You win on the price, and you lose on the speed.')),
    Q(B('The answer depends ___ the budget.', 'The answer depends ___ the budget.'), ['on', 'of', 'in', 'with'], B('بعد الفعل depend نستخدم on دائماً، وفي كل الأزمنة.', 'depend goes with on in every tense.')),
    Q(B('العميل: "Can we also add maps?" والموعد غداً. أفضل رد:', 'A client says: "Can we also add maps?" The release is tomorrow. The best answer is:'), ['Good idea. If we added it, we would need another week.', 'Yes, of course, we can always add everything that you want!', 'No way.', 'Maps are easy.'], B('يرحّب بفكرة العميل، ثم يقول ثمنها من الوقت بوضوح.', 'It welcomes the idea and clearly says what it costs.')),
    Q(B('أيّ سطر يصلح action item؟', 'Which line is a good action item?'), ['Omar will call the bank by Monday.', 'We should think about calling the bank at some point.', 'The bank.', 'Somebody will call.'], B('فيه من يفعل، وماذا يفعل، ومتى. والباقي ينقصه شيء.', 'It has who, what and when. The others miss something.')),
    Q(B('"I need help." ← She said she ___ help.', '"I need help." → She said she ___ help.'), ['needed', 'needs to', 'needing', 'is need'], B('الفعل المضارع يرجع خطوة واحدة إلى الماضي: needed.', 'The present goes one step back into the past: needed.')),
    Q(B('Omar ___ me that the file was old.', 'Omar ___ me that the file was old.'), ['told', 'said', 'spoke', 'explained'], B('عندما يأتي الشخص بعد الفعل مباشرة (me) نستخدم told.', 'With a person directly after the verb (me), we use told.')),
    Q(B('"Can you wait?" ← He asked if I ___ wait.', '"Can you wait?" → He asked if I ___ wait.'), ['could', 'can to', 'would can', 'was can'], B('في الكلام المنقول ترجع can خطوة إلى الماضي: could.', 'In reported speech, can becomes could.')),
    Q(B('"Don\'t open it." ← She told us ___ it.', '"Don\'t open it." → She told us ___ it.'), ['not to open', 'to not opening', "don't open", 'not open to'], B('عند نقل النهي نقول: told ثم الشخص ثم not to ثم الفعل.', 'To report a negative command: told, the person, and not to.')),
    Q(B('عكس organized:', 'The opposite of organized is:'), ['disorganized', 'unorganizing', 'imorganized', 'nonorganized'], B('نضيف dis في أول هذه الكلمة: disorganized أي غير منظم.', 'We add dis at the start of the word: disorganized.')),
    Q(B('أيّ جملة تصف مشكلة بعدل؟', 'Which sentence describes a problem in a fair way?'), ['The report came two days late.', 'You never do anything on time, and everybody knows it.', 'You are lazy.', 'I knew it.'], B('تصف ما حدث بالضبط، ولا تحكم على الشخص نفسه.', 'It describes what happened, and it does not judge the person.')),
    Q(B('من الأسبوع 13: ملخص خبر طويل في أول سطر:', 'From week 13: the short version of long news, in the first line:'), ['TL;DR', 'ETA', 'OOO', 'DM'], B('الخلاصة في أول سطر، ثم التفاصيل لمن يريد أن يقرأها.', 'The short version comes first, and then the details.')),
    Q(B('من الأسبوع 13: The server is slow. I ___ .', 'From week 13: The server is slow. I ___ .'), ["'m looking into it", "'m looking it into", 'look out it', "'m into looking"], B('look into لا ينفصل، والضمير بعد الجزأين.', 'look into never splits, and the pronoun comes after both parts.')),
    Q(B('من الأسبوع 12: Would you mind ___ notes today?', 'From week 12: Would you mind ___ notes today?'), ['taking', 'to take', 'take', 'took'], B('بعد mind يأتي الفعل بـ ing: taking notes.', 'After mind the verb takes ing: taking notes.')),
    T(B('أكمل بكلمة واحدة: I report ___ Sara. (هي مديرتي)', 'Complete with one word: I report ___ Sara. (she is my manager)'), ['to'], B('report to تعني أن هذا الشخص مديرك المباشر.', 'report to means that this person is your direct manager.')),
    T(B("أكمل بكلمة واحدة: I'm blocked ___ the slow review.", "Complete with one word: I'm blocked ___ the slow review."), ['by'], B('الشيء الذي يوقفك يأتي بعد by، مثل كل مبني للمجهول.', 'The thing that stops you comes after by, as in every passive.')),
    T(B("أكمل بكلمة واحدة: We didn't ___ to write tests, but now we do.", "Complete with one word: We didn't ___ to write tests, but now we do."), ['use'], B("بعد didn't نكتب use بلا d، لأن did هي الماضي.", "After didn't we write use with no d, because did is the past.")),
    T(B('أكمل بكلمة واحدة: Before we move ___, I have one question.', 'Complete with one word: Before we move ___, I have one question.'), ['on'], B('move on ننتقل إلى الموضوع التالي في الاجتماع.', 'move on means to go to the next topic of the meeting.')),
    T(B('أكمل بكلمة واحدة: If I ___ you, I would ask the client.', 'Complete with one word: If I ___ you, I would ask the client.'), ['were', 'was'], B('النصيحة المشهورة: If I were you, I would.', 'This is a famous way to give advice: If I were you, I would.')),
    T(B('أكمل بكلمة واحدة: The client asked ___ we had a backup. (سؤال نعم أو لا)', 'Complete with one word: The client asked ___ we had a backup. (a yes or no question)'), ['if', 'whether'], B('عندما ننقل سؤالاً جوابه نعم أو لا نضع if قبل الجملة.', 'We use if when we report a yes or no question.')),
    T(B('حوّل إلى الكلام المنقول: "I will help." ← He said he ___ help.', 'Report it with one word: "I will help." → He said he ___ help.'), ['would', "'d"], B('الفعل will يرجع خطوة إلى الماضي، فيصبح would.', 'will goes one step back into the past and becomes would.')),
    O(B('رتّب مراحل الاجتماع:', 'Put the steps of a meeting in order:'), ['Send the invite with a goal.', 'Start on time and go through the items.', 'Make the decision and share the tasks.', 'Send the summary on the same day.'], B('الدعوة أولاً، ثم النقاش، ثم القرار والمهام، ثم الملخص.', 'The invite, the discussion, the decision with tasks, and then the summary.')),
    O(B('رتّب النقاش:', 'Put the discussion in order:'), ['We have two options.', 'Option A is faster, but it costs more.', "If we chose B, we'd save $200.", 'We decided to use option B.'], B('الخياران، ثم المقايضة، ثم التخيل، ثم القرار.', 'The options, the trade-off, the idea with if, and then the decision.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['She', 'asked', 'us', 'not to', 'change the date.'], B('عند نقل النهي: الشخص أولاً، ثم not to، ثم الفعل.', 'To report a negative request: the person, not to, and then the verb.'))
  ]
};
