const { B, Q, T, O } = require('../lib');
const SOL = `**My two meetings** (the project, the people and the numbers in this example are invented)

**1. invite-decision.md**
By the end, we will have chosen a database for the orders.
Please read the two-page doc before Thursday, so that we can use the meeting to decide.
- 5 min: goal and context (me)
- 15 min: compare Postgres and Redis (Omar)
- 5 min: decision (Lina has the final say)
- 5 min: actions

**2. What I said** (from the recording, 28 minutes)
- 00:10 Thanks for joining. The goal today is to choose a database.
- 06:40 Mona, you worked on the payment part. What do you think?
- 14:05 That's a good point. Let's put it in the parking lot.
- 19:30 I propose that we use Postgres for now. Can everyone live with this?
- 24:00 We have five minutes left, so let's wrap up.

**3. decision-log.md**
Decision: we will store the orders in Postgres. Date: 12 January 2027. Decided by: Lina.
Why: the team knows it, and it is cheaper this year.
What we didn't choose: Redis, because we would have two databases to look after.
Look at it again: when we reach 50,000 orders a day.

**4. minutes-decision.md**
Present: Lina, Omar, Mona, me (chair). Apologies: Sara.
Decisions: Postgres for now.
Actions: Omar will run the load test by 20 January. I will update the design doc by 18 January.
Parking lot: backups in a second country.

**5. The second meeting: planning a week** (20 minutes, with an AI tool playing two people)
Outcome: a list of five tasks, each with an owner and a day.

**6. How did I do?**
| | Meeting 1 | Meeting 2 |
|---|---|---|
| Started and finished on time | no, 3 minutes over | yes |
| People who did not speak | 1 | 0 |
| Times that I said «um, OK, so» | 22 | 13 |

Next time I want to change two things: I will wait longer after a question, and I will say the decision again before we move on.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تقود اجتماعين بالإنجليزية، وتسجلهما، وتكتب محضريهما، ثم تؤدي الاختبار. يُفتح الأسبوع 34 عندما تحصل على 70% أو أكثر.', 'Lead two meetings in English, record them, write their minutes, and then take the test. Week 34 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل outcome لاجتماع واحد مع By the end, we will have ….', 'Day 1: say the outcome of one meeting with By the end, we will have ….'),
    B('اليوم 2: افتتح اجتماعاً في ثلاثين ثانية دون أن تقرأ.', 'Day 2: open a meeting in thirty seconds, without reading.'),
    B('اليوم 3: ادعُ شخصاً هادئاً إلى الكلام، مع السبب.', 'Day 3: invite a quiet person to speak, and give the reason.'),
    B('اليوم 4: اقترح شيئاً، ثم اسأل هل يستطيع الجميع أن يقبل به.', 'Day 4: propose something, and ask if everyone can live with it.'),
    B('اليوم 5: قل قراراً ومهمتين بأسماء ومواعيد.', 'Day 5: say one decision, and two tasks with names and dates.'),
    B('من الأسبوع 32: قل Here’s where we are في ثلاث جمل عن مشكلة.', 'From week 32: say Here’s where we are, in three sentences about a problem.')
  ],
  project: B('**مشروع الأسبوع: اجتماعان تقودهما أنت**. الأول لاتخاذ قرار تقني، والثاني لتخطيط أسبوع. نفذهما مع زملاء، أو مجموعة دراسة، أو صديق، أو مساعد ذكاء اصطناعي تطلب منه أن يؤدي دور شخصين (اطلب أن يكون أحدهما هادئاً، والآخر كثير الكلام). احفظ في `week-33/`:\n1. دعوة لكل اجتماع، فيها outcome وجدول بأوقات.\n2. تسجيل صوتي لكل اجتماع، بعد أن يوافق الحاضرون.\n3. `decision-log.md`: سطر القرار كاملاً.\n4. محضر لكل اجتماع، في اليوم نفسه.\n5. `self-review.md`: استمع إلى التسجيل، واملأ جدولاً صغيراً، واكتب شيئين ستغيّرهما.\n\nلا تضع تسجيلات الناس في مستودع عام.', '**Week project: two meetings that you lead**. The first is for a technical decision, and the second is to plan a week. Do them with teammates, a study group, a friend, or an AI tool that you ask to play two people (ask for a quiet one, and one who talks a lot). Keep in `week-33/`:\n1. An invite for each meeting, with an outcome and an agenda with times.\n2. A sound recording of each meeting, after the people agreed to it.\n3. `decision-log.md`: the full entry of the decision.\n4. The minutes of each meeting, on the same day.\n5. `self-review.md`: listen to the recording, fill in a small table, and write two things that you will change.\n\nDo not put recordings of people in a public repo.'),
  doneIf: [
    B('كل دعوة فيها By the end, we will have ….', 'Each invite has By the end, we will have ….'),
    B('انتهى كل اجتماع في موعده، أو كتبت لماذا لا.', 'Each meeting finished on time, or you wrote why not.'),
    B('دعوت شخصاً واحداً على الأقل إلى الكلام باسمه.', 'You invited at least one person to speak, by name.'),
    B('قلت القرار بصوت عالٍ قبل أن تنتقل.', 'You said the decision aloud before you moved on.'),
    B('كل مهمة في المحضر لها اسم وموعد.', 'Each task in the minutes has a name and a date.'),
    B('وافق الحاضرون على التسجيل قبل أن يبدأ.', 'The people agreed to the recording before it started.')
  ],
  solution: B(SOL + '**لاحظ**\nالجدول صادق: الاجتماع الأول تأخر ثلاث دقائق، وبقي شخص لم يتكلم. لذلك يعرف الكاتب ما الذي يغيّره بالضبط.', SOL + '**Notice**\nThe table is honest: the first meeting was three minutes over, and one person did not speak. That is why the writer knows exactly what to change.'),
  pitfalls: [
    B('قراءة الجمل من الورقة. احفظ الافتتاح والختام فقط، وتكلم في الباقي.', 'You read your sentences from paper. Learn only the opening and the close, and speak freely in the rest.'),
    B('الجواب عن سؤالك بنفسك بعد ثانيتين. عدّ إلى سبعة.', 'You answer your own question after two seconds. Count to seven.'),
    B('ترك القرار بلا جملة واضحة. قل: So the decision is ….', 'You leave with no clear decision. Say: So the decision is ….'),
    B('كره صوتك في التسجيل. هذا طبيعي عند الجميع، فاستمع إلى الجمل لا إلى الصوت.', 'You hate your voice in the recording. Everybody does, so listen to the sentences and not to the voice.')
  ],
  test: [
    Q(B('أيّ دعوة أوضح؟', 'Which invite is clearer?'), ['By the end, we will have chosen a launch date.', 'Meeting to talk about the launch and other small things', 'Launch', 'Quick sync?'], B('يعرف المدعو ما الذي سيخرج به، وهل يلزم حضوره.', 'People know what they will leave with, and if they need to come.')),
    Q(B('By noon, we will have ___ the plan.', 'By noon, we will have ___ the plan.'), ['written', 'write', 'wrote', 'writing'], B('will have ثم التصريف الثالث للفعل write وهو written.', 'After will have comes the third form: written.')),
    Q(B('خبر قصير لا يحتاج نقاشاً. الأفضل:', 'It is short news, with nothing to discuss. What is best?'), [B('رسالة مكتوبة', 'a written message'), B('اجتماع من ساعة مع الفريق كله', 'a one-hour meeting with all'), B('مكالمة لكل شخص', 'a call to each person'), B('عرض من 20 شريحة', 'a talk with 20 slides')], B('الاجتماع للخلاف والقرار، أما الخبر فيُقرأ في دقيقة.', 'A meeting is for a decision. News takes a minute to read.')),
    Q(B('Would you mind ___ the timer?', 'Would you mind ___ the timer?'), ['watching', 'to watch', 'watch', 'watched'], B('بعد mind يأتي الفعل مع ing: Would you mind watching.', 'After mind comes the verb with ing.')),
    Q(B('Who has the final say? السؤال عن:', 'Who has the final say? The question is about:'), [B('من يقرر', 'who decides'), B('من يتكلم آخر واحد في نهاية الاجتماع', 'who speaks last at the end'), B('من كتب المستند', 'who wrote the doc'), B('من تأخر', 'who is late')], B('يجب أن يعرف الجميع اسمه قبل أن يبدأ النقاش.', 'All should know the name before the talk starts.')),
    Q(B('أيّ افتتاح أفضل؟', 'Which opening is better?'), ['Thanks for joining. The goal today is to pick a date.', 'So, um, hello, I think that maybe we can slowly begin now.', 'Is everyone here? No? Let us wait.', 'Why are we here?'], B('شكر ثم هدف في جملتين، ثم يبدأ العمل مباشرة.', 'Thanks and the goal in two sentences, and the work starts.')),
    Q(B('We have ten minutes ___ .', 'We have ten minutes ___ .'), ['left', 'leaving', 'leave', 'leaved'], B('left هنا تعني الباقي، ومكانها بعد الاسم دائماً.', 'Here left means that they remain, and it comes after the noun.')),
    Q(B('فكرة جيدة، ولكن لاجتماع آخر. مكانها:', 'It is a good idea, but for another meeting. Where does it go?'), ['the parking lot', 'the recording of the last meeting', 'the final say', 'the chair'], B('قائمة نكتب فيها ما سنعود إليه، حتى لا يضيع.', 'It is a list of things for later, so that they are not lost.')),
    Q(B('Let’s take this offline. أنسب حين:', 'When do you say Let’s take this offline?'), [B('يهم الموضوع شخصين فقط', 'when the topic is only for two people'), B('ينقطع الإنترنت عن أحد الحاضرين', 'when a person has no internet'), B('ينتهي الاجتماع', 'when the meeting is over'), B('يتفق الجميع', 'when all agree')], B('يكملان الحديث بعد الاجتماع، ولا ينتظرهما الباقون.', 'They finish it later, and the others do not have to wait.')),
    Q(B('سؤال مفتوح:', 'Which question is open?'), ['How would this change your work?', 'Do you agree with all of these points?', 'Is it OK?', 'Any questions?'], B('يبدأ بـ How، فلا يكفي جواباً له نعم أو لا.', 'It starts with How, so yes or no is not enough.')),
    Q(B('I’d like to ___ the support team.', 'I’d like to ___ the support team.'), ['hear from', 'hear from the opinion of', 'hearing', 'hear to'], B('hear from شخص: نريد أن يتكلم هو ويقول رأيه.', 'hear from a person means that we want them to speak.')),
    Q(B('زميل يتكلم منذ وقت طويل. الألطف:', 'A teammate has been talking for a long time. Which one is kinder?'), ["Thanks, that's helpful. Let's hear from others too.", 'You always talk too much, let other people speak now!', 'Stop.', 'Blah, blah.'], B('تشكر أولاً، ثم تنقل الكلمة، بلا إحراج لأحد.', 'You thank first, and then pass the word on.')),
    Q(B('So what you’re saying is that it is too slow. لماذا نقولها؟', 'Why do we say: So what you’re saying is that it is too slow?'), [B('لنتأكد أننا فهمنا', 'to check that we understood'), B('لنسخر من طريقة كلام الزميل ولهجته', 'to laugh at how a teammate speaks'), B('لننهي الاجتماع', 'to end the meeting'), B('لنغيّر الموضوع', 'to change the topic')], B('نعيد الفكرة بكلماتنا، فيصححنا صاحبها إن أخطأنا.', 'You say it in your own words, and they can correct you.')),
    Q(B('قال: This plan is garbage! تعيد صياغتها:', 'They said: This plan is garbage! You say it again as:'), ["I hear that you're worried about the plan.", 'He says that your plan is garbage, Omar.', 'Garbage, OK.', 'You are garbage too.'], B('تبقى الفكرة، وتذهب الإهانة، ويعود الكلام إلى الخطة.', 'The worry stays, the insult goes, and you are back to the plan.')),
    Q(B('I suggest ___ one week.', 'I suggest ___ one week.'), ['waiting', 'to wait', 'you to wait', 'wait for to'], B('suggest ثم ing، أو suggest that ثم جملة كاملة.', 'It is suggest with ing, or suggest that with a full sentence.')),
    Q(B('Can everyone live with this? جواب صادق ممن لم يكن خياره الأول:', 'Can everyone live with this? It was not your first choice. An honest answer is:'), ["It's not my first choice, but yes.", 'Yes!!! It is the best idea in the whole world!!!', 'Whatever.', '…'], B('تقول رأيك بصدق وتقبل القرار، فيعرف الفريق أين تقف.', 'You say what you think and accept it, so the team knows.')),
    Q(B('بعد القرار الذي خالفته:', 'You did not agree with the decision. After it, you:'), [B('تنفذ دورك بصدق', 'really do your part'), B('تنتظر أن يفشل لتقول: لقد أخبرتكم', 'wait for it to fail, to say I told you so'), B('تتوقف عن العمل', 'stop working'), B('تعيد التصويت وحدك', 'vote again alone')], B('هذا معنى commit: التزام، حتى لو كان رأيك مختلفاً.', 'That is the word commit: you do it, even with another opinion.')),
    Q(B('ما الذي لا يُكتب في decision log؟', 'What does not go in a decision log?'), [B('من غضب في الاجتماع', 'who got angry in the meeting'), B('السبب الذي جعلنا نختار هذا الحل', 'the reason for this choice'), B('التاريخ', 'the date'), B('من قرر', 'who decided')], B('السجل للقرار وسببه، لا لمشاعر الناس في ذلك اليوم.', 'The log is for the decision and its reason, and not for feelings.')),
    Q(B('We decided ___ Postgres.', 'We decided ___ Postgres.'), ['on', 'to', 'at', 'for to'], B('نقول decide on ثم اسم، ونقول decide to ثم فعل.', 'It is decide on with a noun, and decide to with a verb.')),
    Q(B('أيّ سطر مهمة في المحضر صحيح؟', 'Which action line is right for the minutes?'), ['Omar: run the load test, by 20 January', 'Somebody: maybe look at the test when there is time', 'Test', 'Omar: test?'], B('اسم واحد، وفعل واضح، وموعد محدد لا يختلف عليه.', 'It has one name, a clear verb and a date.')),
    Q(B('Lina is the chair. يعني:', 'Lina is the chair. It means:'), [B('هي من يرأس الاجتماع', 'she leads the meeting'), B('هي تجلس في أول الغرفة بجانب الباب', 'she sits near the door'), B('هي تكتب المحضر', 'she writes the minutes'), B('هي غائبة', 'she is not there')], B('chair هنا منصب لا كرسي، وتُستعمل في الاجتماعات الرسمية.', 'Here chair is a role, and not a thing to sit on.')),
    Q(B('If I got anything wrong, please tell me. لماذا؟', 'Why do you write: If I got anything wrong, please tell me?'), [B('ليصحح الحاضرون المحضر', 'so that people correct the minutes'), B('لتعتذر عن كل أخطائك في هذا الشهر', 'to say sorry for all your mistakes'), B('لتطيل الرسالة', 'to make the message longer'), B('لأن المحضر سيئ', 'because the minutes are bad')], B('بعدها يصير صمت الحاضرين موافقة على ما كُتب.', 'After it, silence means that they agree with the text.')),
    Q(B('مهمة موعدها غداً. رسالة متابعة جيدة:', 'A task is due tomorrow. Which message is good?'), ['Just checking in. Is tomorrow still OK?', 'I hope that you did not forget it again this time.', 'Tomorrow!!!', 'Did you do it?'], B('قبل الموعد بيوم، بنبرة لطيفة، ومع سؤال واضح.', 'It is a day before, in a kind tone, with a clear question.')),
    Q(B('من الأسبوع 32: أيّ سؤال يصلح لاجتماع بعد عطل؟', 'From week 32: which question is right for a meeting after an outage?'), ['What did you see at that moment?', 'Who was the person that broke our payments?', 'Are you sorry now?', 'Why you?'], B('يبحث عمّا كان ظاهراً للشخص، لا عن المذنب.', 'It asks what the person could see, and does not look for guilt.')),
    Q(B('من الأسبوع 32: Payments ___ since 6 PM.', 'From week 32: Payments ___ since 6 PM.'), ['have been failing', 'have been to fail', 'were failing', 'fail'], B('مع since وشيء ما زال مستمراً: have been ثم ing.', 'With since, for something that goes on: have been and ing.')),
    Q(B('من الأسبوع 32: أيّ مهمة actionable؟', 'From week 32: which task is actionable?'), ['Add an alert for a full disk by Friday.', 'Everybody should think more about the disk space.', 'Disk!', 'Be careful.'], B('نعرف ماذا نفعل، ومتى ينتهي. ينقصها اسم فقط.', 'You know what to do and when. It only needs a name.')),
    Q(B('من الأسبوع 31: أول جملة في مقال:', 'From week 31: which first sentence is best for an article?'), ['We lost a week in meetings.', 'Meetings are a very important part of modern business.', 'In this article I will write about meetings.', 'Hello.'], B('حدث حقيقي وقصير، فيريد القارئ أن يعرف كيف.', 'It is real and short, so readers want to know how.')),
    Q(B('من الأسبوع 30: صفحة فيها أوامر البرنامج كلها بالترتيب الأبجدي:', 'From week 30: a page has all commands of a program, from A to Z. It is:'), ['a reference', 'a tutorial for the first day of a beginner', 'an explanation', 'an article'], B('نبحث فيها عن معلومة واحدة، ولا نقرؤها من أولها.', 'You look up one thing in it, and do not read it from the start.')),
    Q(B('من الأسبوع 29: a trade-off يعني:', 'From week 29: a trade-off is when:'), [B('نكسب شيئاً ونخسر شيئاً', 'you win one thing and lose another'), B('نبيع المشروع كله إلى شركة أخرى', 'you sell the full project to another company'), B('نؤجل القرار', 'you wait with the decision'), B('نتفق جميعاً', 'all agree')], B('كل خيار له ثمن، والقائد يقوله بصوت عالٍ.', 'Each option has a price, and a good leader says it aloud.')),
    Q(B('من الأسبوع 14: Can you hear me? نقولها:', 'From week 14: when do we say Can you hear me?'), [B('في أول اجتماع الفيديو', 'at the start of a video meeting'), B('حين نغضب من زميل لا يوافقنا الرأي', 'when we are angry with a teammate'), B('في المحضر', 'in the minutes'), B('بعد التصويت', 'after a vote')], B('نتأكد من الصوت قبل أن نتكلم خمس دقائق وحدنا.', 'You check the sound before you talk for five minutes alone.')),
    Q(B('من الأسبوع 14: She said that the test ___ ready.', 'From week 14: She said that the test ___ ready.'), ['was', 'is being', 'be', 'were'], B('الكلام المنقول: خطوة إلى الماضي، is تصير was.', 'In reported speech, go one step back: is turns into was.')),
    Q(B('اجتماع متكرر لم يعد مفيداً. ماذا يفعل القائد الجيد؟', 'A recurring meeting is not useful any more. What does a good leader do?'), [B('يوقفه، ويقول لماذا', 'stops it, and says why'), B('يضيف إليه ثلاثين دقيقة وستة أشخاص', 'adds thirty minutes and six people'), B('لا يحضره دون أن يخبر أحداً', 'does not come, and tells nobody'), B('ينتظر سنة', 'waits a year')], B('وقت الفريق أغلى من عادة قديمة لم يعد لها سبب.', 'The time of the team is worth more than an old habit.')),
    T(B('أكمل بكلمة واحدة: Read it now, so ___ we can decide on Thursday.', 'Complete with one word: Read it now, so ___ we can decide on Thursday.'), ['that'], B('so that ثم جملة: تقول لماذا نطلب هذا الشيء.', 'so that comes before the reason for what you ask.')),
    T(B('أكمل بكلمة واحدة: Sara, over ___ you.', 'Complete with one word: Sara, over ___ you.'), ['to'], B('over to you: الكلمة لك الآن، وتُقال بعد اسم الشخص.', 'over to you means that it is your turn, after the name.')),
    T(B('أكمل بكلمة واحدة: Let’s ___ round the table, one minute each.', 'Complete with one word: Let’s ___ round the table, one minute each.'), ['go'], B('go round the table: يتكلم كل شخص بالدور لوقت قصير.', 'go round the table: each person speaks for a short time.')),
    T(B('أكمل بكلمة واحدة: I ___ that we use Postgres for now. (أقترح رسمياً)', 'Complete with one word: I ___ that we use Postgres for now. (a formal idea)'), ['propose', 'suggest', 'recommend'], B('I propose that we ثم الفعل الأصلي بلا to بعد that.', 'It is I propose that we, and then the base verb.')),
    T(B('أكمل بكلمة واحدة: The ___ are ready. (محضر الاجتماع)', 'Complete with one word: The ___ are ready. (the written record of a meeting)'), ['minutes', 'notes'], B('minutes بمعنى المحضر جمع دائماً، ولذلك نقول are.', 'minutes is always plural here, and so we say are.')),
    T(B('أكمل بكلمة واحدة: It’s not my first ___ , but I can live with it.', 'Complete with one word: It’s not my first ___ , but I can live with it.'), ['choice', 'option', 'pick', 'preference'], B('ليس خياري الأول، ولكني أقبل به وسأعمل معه.', 'You accept it, even if you wanted another one.')),
    T(B('من الأسبوع 32. أكمل بكلمة واحدة: Four ___ the five actions are done.', 'From week 32. Complete with one word: Four ___ the five actions are done.'), ['of'], B('جزء من مجموعة نعرف عددها: four of the five.', 'It is a part of a known group: four of the five.')),
    O(B('رتّب الاجتماع:', 'Put the meeting in order:'), ['The goal today is to choose a database.', 'Omar, over to you.', 'I propose that we use Postgres.', 'So the decision is: Postgres.', "Let's wrap up."], B('الهدف، ثم النقاش، ثم الاقتراح، ثم القرار، ثم الختام.', 'The goal, the talk, the proposal, the decision, and the close.')),
    O(B('رتّب ما تقوله لإيقاف موضوع جانبي:', 'Put the sentences in order, to stop a side topic:'), ["That's a good point.", "I'll put it in the parking lot.", "Let's go back to the date."], B('اعترف بالفكرة، ثم اكتبها، ثم ارجع إلى البند.', 'See the point, write it, and go back to the item.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ["Let's hear", 'from someone', 'who', "hasn't spoken", 'yet.'], B('hear from ثم الشخص ثم who ثم hasn’t spoken yet.', 'It is hear from, the person, who, and hasn’t spoken yet.'))
  ]
};
