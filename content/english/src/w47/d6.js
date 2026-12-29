const { B, Q, T, O } = require('../lib');
const SOL = `**My public work, first steps** (a short example; the people, the project and all of the numbers are invented)

**1. talk.md**

Title: How three shops stopped losing orders
For people who run a small online shop. You don't need to know any code.
You will leave with a checklist, two mistakes to avoid, and a way to test your own shop.
Why me: I built this for three shops, and I will show what went wrong in the first month.
Bio: Sara Ali builds order systems for small shops in Jeddah. She writes about the mistakes she makes, and she drinks too much coffee.

**2. contribution.md**

Project: a date tool that I use each week. The maintainers answered an issue three days ago.
Title: Support Arabic numbers in the date filter
The date filter now reads Arabic numbers. I added this because many of our users type them. I tested it with six new cases, and all of the old tests pass. Should this be on by default?

**3. README.md**

Finds duplicate orders in a CSV file. For small online shops.
To run it: 1. Open the page. 2. Choose your file. 3. Click Check.
You should see: a list of the orders that are there two times.
It doesn't fix the orders. It only shows them.
I use this every week, and I usually answer within two weeks. This project is under the MIT license.

**4. post.md**

We lost 14 orders in one night, and nobody saw it. The system stopped at 2 a.m., and a customer told us in the morning. The lesson: we watched for errors, and we never watched for silence. Now we get a message if there are no orders for two hours. How do you find out when something stops?
(The client read it first, and said yes.)

**5. limits.md**

Two talks a year. One article a month, on Sunday. No comments after eight. If I say yes to something new, I stop something old.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تجهّز خمس قطع يمكن نشرها، وتقرر أنت ما يُنشر ومتى. يُفتح الأسبوع 48 عندما تحصل على 70% أو أكثر.', 'Make five pieces that are ready for the public, and you decide what to publish and when. Week 48 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل عنوان عرضك، ولمن هو، وماذا سيأخذون.', 'Day 1: say the title of your talk, who it is for, and what they will take home.'),
    B('اليوم 2: قل وصف طلب تعديل في أربع جمل.', 'Day 2: say the description of a pull request in four sentences.'),
    B('اليوم 3: قل ما الذي لا يفعله مشروعك.', 'Day 3: say what your project does not do.'),
    B('اليوم 4: قل منشوراً من خمسة أجزاء عن خطأ لك.', 'Day 4: say a post with five parts about a mistake of yours.'),
    B('اليوم 5: قل «لا» مهذبة في ثلاث جمل.', 'Day 5: say a polite no in three sentences.'),
    B('من الأسبوع 46: قل قصة فيها we للنتيجة و I لعملك.', 'From week 46: tell a story with we for the result and I for your work.')
  ],
  project: B('**مشروع الأسبوع: خمس قطع جاهزة**. في `week-47/`:\n1. `talk.md`: اقتراح عرض وتعريف بك من 25 كلمة.\n2. `contribution.md`: مشروع تستعمله، وما ينقصه، ووصف التعديل كاملاً.\n3. `README.md`: لمشروع صغير عندك، جرّبه شخص وأنت صامت.\n4. `post.md`: منشور من خمسة أجزاء عن خطأ حقيقي.\n5. `limits.md`: سقفك لهذه السنة.\n\n**النشر اختياري، وقرارك وحدك.** تنجح في هذا الأسبوع ولو بقيت الملفات عندك. وإن نشرت، فمرّ أولاً على هذه الأسئلة: هل فيه اسم عميل أو رقمه؟ هل في الصور بريد أو مفتاح؟ هل الكود ملكي؟ هل كل رقم حدث فعلاً؟',
    '**Project of the week: five pieces that are ready**. In `week-47/`:\n1. `talk.md`: a talk proposal, and 25 words about you.\n2. `contribution.md`: a project that you use, what is missing, and the full description of your change.\n3. `README.md`: for a small project of yours. A person tried it, and you said nothing.\n4. `post.md`: a post with five parts about a real mistake.\n5. `limits.md`: your limits for this year.\n\n**To publish is a choice, and it is only yours.** You pass this week even if the files stay with you. If you do publish, go through these questions first: Does it have the name or the numbers of a client? Do the pictures show an email address or a key? Is the code mine? Did each number really happen?'),
  doneIf: [
    B('عنوان العرض يقول ماذا سيتعلم الجمهور.', 'The title of the talk says what the audience will learn.'),
    B('وصف التعديل فيه: ماذا، ولماذا، وكيف اختبرته، وسؤال.', 'The description of the change has what, why, how you tested it, and a question.'),
    B('شخص شغّل مشروعك من README بلا مساعدة منك.', 'A person ran your project from the README with no help from you.'),
    B('كل رقم في المنشور حدث فعلاً، ومعك إذن بنشره.', 'Each number in the post really happened, and you may publish it.'),
    B('سقفك مكتوب، وأخبرت به شخصاً واحداً.', 'Your limits are written down, and you told one person.'),
    B('لا يوجد في الملفات الخمسة أي اسم أو مفتاح خاص.', 'There is no private name or key in the five files.')
  ],
  solution: B(SOL + '**لاحظ**\nاقتراح العرض والمنشور من التجربة نفسها: الطلبات الضائعة. درس واحد حقيقي يكفي لعدة قطع. ولاحظ السطر بين القوسين: العميل قرأ المنشور ووافق **قبل** النشر.', SOL + '**Notice**\nThe talk and the post come from the same story: lost orders. One real lesson is enough for many pieces. Look at the line in brackets too: the client read the post and said yes **before** it went out.'),
  pitfalls: [
    B('تنتظر حتى تعرف كل شيء قبل أن تكتب أي شيء.', 'You wait until you know it all, before you write anything.'),
    B('ترسل تعديلاً كبيراً لمشروع لم تسأل أصحابه.', 'You send a big change to a project, and you never asked the maintainers.'),
    B('تنشر لقطة شاشة فيها بريد عميل.', 'You publish a screenshot that shows the email address of a client.'),
    B('تقول نعم لكل دعوة، ثم تختفي بعد شهرين.', 'You say yes to each invitation, and disappear after two months.')
  ],
  test: [
    Q(B('أيّ سطر يجب أن يكون في talk proposal؟', 'Which line should be in a talk proposal?'), ['You will leave with a checklist and two mistakes to avoid.', 'I have always loved computers, since I was a very small child.', 'Please choose me.', 'It is a good talk.'], B('ما يحمله الجمهور معه إلى البيت، لا قصتك أنت.', 'It is what the audience takes home, and not your story.')),
    Q(B('الشكل الصحيح:', 'The right form:'), ['a 20-minute talk', 'a 20-minutes talk', 'a talk of 20 minute', 'a 20 minutes’s talk'], B('الوحدة قبل الاسم بلا s لأنها تعمل عمل الصفة.', 'The unit before a noun works as an adjective: no s.')),
    Q(B('في panel discussion، كم يكون الجواب؟', 'In a panel discussion, how long is an answer?'), [B('نحو دقيقة', 'about a minute'), B('عشر دقائق كي أشرح كل خبرتي بالتفصيل', 'ten minutes, to explain all of my experience'), B('كلمة واحدة', 'one word'), B('حتى يوقفني المدير', 'until the moderator stops me')], B('فكرة واحدة ومثال واحد، ثم تترك المجال لغيرك.', 'One idea and one example, and then the others speak.')),
    Q(B('أنت moderator، ولينا ساكتة منذ ربع ساعة:', 'You are the moderator, and Lina has been quiet for a long time:'), ["Lina, we haven't heard from you on this one.", 'Lina, why are you so quiet today, is there any problem?', 'Lina!', 'Next topic.'], B('تعطيها الكلمة بلطف، ولا تحرجها أمام الناس.', 'You give her the turn kindly, and it is not a question about her.')),
    Q(B('تريد استعمال قصة عميل في عرض. قبلها:', 'You want to use the story of a client in a talk. Before it:'), ['Are you OK with me using our project in a talk?', 'I used your name in my talk yesterday, and people loved it!', 'Your numbers are public now.', 'Do not be angry.'], B('إذن قبل النشر، وإن رفض تغيّر ما يكشف هويته.', 'Ask before. If it is a no, change what shows who it is.')),
    Q(B('تؤكد مشكلة في مشروع مفتوح:', 'You confirm a problem in an open project:'), ['I can reproduce this on Windows 11 with version 2.4.1.', 'Yes, I have the same problem too, please fix it very soon.', '+1', 'It is broken!!!'], B('النظام والنسخة يساعدان صاحب المشروع على الإصلاح.', 'The system and the version help them to fix it.')),
    Q(B('لم يردّ أحد على سؤالك في المشروع منذ أسبوعين:', 'Nobody has answered your question in the project for two weeks:'), ["Just checking if this is something you'd like. No rush.", 'I have been waiting for two weeks, and this is not acceptable.', 'Hello???', 'Wake up.'], B('متابعة واحدة هادئة، فأغلبهم يعمل بلا أجر.', 'One calm message. Most of them work with no pay.')),
    Q(B('طلب تعديل فيه 900 سطر وثلاثة مواضيع. الأفضل:', 'A pull request has 900 lines and three topics. It is better to:'), [B('أقسمه إلى ثلاثة طلبات', 'make three requests from it'), B('أضيف إليه موضوعاً رابعاً كي يكتمل', 'add a fourth topic, so that it is complete'), B('أكتب Please hurry', 'write Please hurry'), B('أحذف الوصف', 'delete the description')], B('شيء واحد في كل طلب، فيُراجع بسرعة وبدقة أكبر.', 'One thing in each request is faster to review well.')),
    Q(B('Why not use the old function? تردّ:', 'Why not use the old function? You answer:'), ['I kept it separate because old files have no year. Happy to change it.', 'Because I know this code much better than you do, trust me.', 'Why not?', 'OK.'], B('سبب مرة واحدة، ثم تترك القرار لأصحاب المشروع.', 'One reason, one time, and then they decide.')),
    Q(B('وجدت ثغرة أمنية في مشروع:', 'You found a security hole in a project:'), ['Where can I report it in private?', 'Look, everybody, this is how you can get into the system!', 'I will sell it.', 'Not my problem.'], B('الإبلاغ الخاص يعطيهم وقتاً للإصلاح قبل أن يعرف غيرهم.', 'In private, they have time to fix it before others know.')),
    Q(B('كيف تختبر README؟', 'How do you test a README?'), [B('أراقب شخصاً يستعمله وأنا صامت', 'watch a person use it, and say nothing'), B('أقرؤه وحدي مرات كثيرة حتى يعجبني تماماً', 'read it alone many times until I really like it'), B('أعدّ كلماته', 'count the words'), B('أضيف صوراً', 'add pictures')], B('كل توقف عنده سطر ناقص عندك، وأنت لا تراه وحدك.', 'Each time they stop, a line is missing that you cannot see.')),
    Q(B('أضفت خياراً جديداً والقديم يعمل. بعد 2.4.1:', 'You added a new option, and the old way works. After 2.4.1:'), ['2.5.0', '3.0.0', '2.4.2', '25.0'], B('شيء جديد لا يكسر القديم، فيتغير الرقم الأوسط.', 'New, and nothing breaks: the middle number changes.')),
    Q(B('كود كتبته في عملك. هل تنشره؟', 'You wrote the code at work. Do you publish it?'), [B('أسأل الشركة أولاً', 'I ask the company first'), B('نعم، لأنني أنا من كتبه بيدي في المكتب', 'yes, because I wrote it myself in the office'), B('نعم، ليلاً', 'yes, at night'), B('أغيّر الاسم وأنشره', 'I change the name, and publish it')], B('ما تكتبه في العمل ملك الشركة غالباً حسب العقد.', 'Often it belongs to the company. Look at your contract.')),
    Q(B('الجملة الصحيحة:', 'Which one is right?'), ['This tool allows you to find duplicates.', 'This tool allows to find all of the duplicates.', 'This tool allows finding you.', 'This tool allow you find.'], B('allow + شخص + to + فعل، والفعل مع s للمفرد.', 'allow + a person + to + a verb, with s for one tool.')),
    Q(B('ستحذف إعداداً قديماً. الترتيب العادل:', 'You will remove an old setting. The fair way:'), [B('أعلن، ثم أنتظر إصداراً، ثم أحذف', 'tell people, wait for one version, remove it'), B('أحذفه اليوم وأخبر من يسألني عنه لاحقاً', 'remove it today, and tell people who ask me later'), B('أغيّر معناه', 'change what it means'), B('لا أحذف شيئاً أبداً', 'never remove anything')], B('هذه هي deprecation: وقت كافٍ وبديل معروف.', 'This is a deprecation: enough time, and another way.')),
    Q(B('We won’t add this here. ماذا تضيف كي يبقى الباب مفتوحاً؟', 'We won’t add this here. What can you add to leave the door open?'), ["You're welcome to do it in a fork.", 'You are welcome for doing it when you have the time.', 'Never ask again.', 'Maybe one day.'], B('welcome to + فعل: يسعدني أن تفعل، بلا وعد مني.', 'welcome to + a verb: do it if you like, with no promise.')),
    Q(B('أيّ وصف يتذكره الناس؟', 'Which description do people remember?'), ['The person who writes about orders in small shops.', 'A person who is into tech, business and many other things.', 'A nice person.', 'An expert.'], B('موضوع واحد ضيق، فيعرف الناس متى يسألونك.', 'It is one small topic, so people know when to ask you.')),
    Q(B('أيّ طلب testimonial صادق؟', 'Which request for a testimonial is honest?'), ['Would you be happy to write two or three lines?', 'I wrote five stars in your name, so please just say yes.', 'Good words for a 20% discount?', 'Write that I am the best.'], B('الكلمات كلماته هو، وله أن يرفض، ولا مقابل لذلك.', 'They use their own words, may say no, and get no payment.')),
    Q(B('أخطأت في مقال قبل شهرين. الأفضل:', 'You made a mistake in an article two months ago. It is best to write:'), ["I was wrong about this. Here's what I missed.", 'Some readers did not understand what I really wanted to say.', 'Nothing at all.', 'It was a test.'], B('تصحيح علني قصير، وهو نادر فيزيد ثقة القراء بك.', 'A short correction in public is rare, and builds trust.')),
    Q(B('أخذت الفكرة من عرض لينا:', 'The idea came from Lina’s talk:'), ["I got this idea from Lina's talk.", 'I had this great idea one night, when I was all alone.', 'Ideas are free.', 'Somebody said it.'], B('ذكر صاحب الفكرة لا ينقص منك، وإخفاؤه ينقص.', 'To give credit costs you nothing. To hide it does.')),
    Q(B('Fair point. In a big team, I’d do it your way. هذا رد على:', 'Fair point. In a big team, I’d do it your way. This answers:'), [B('من يختلف معك بأدب', 'a person who disagrees politely'), B('من يهينك أنت وأهلك في تعليق طويل', 'a person who insults you in a long comment'), B('من يبيع شيئاً', 'a person who sells something'), B('من لم يقرأ', 'a person who did not read it')], B('تقبل ما هو صحيح في كلامه وتحدد متى يصلح رأيك.', 'You accept the good part, and say when your way works.')),
    Q(B('I can’t ___ before June. (مشروع جديد)', 'I can’t ___ before June. (a new project)'), ['take it on', 'take on it', 'take it over on', 'on take it'], B('الضمير it يقع دائماً بين الكلمتين take و on.', 'The pronoun it always goes between take and on.')),
    Q(B('أيّ جملة تساعدك حين يكثر العمل؟', 'Which sentence helps you when there is too much work?'), ['I can finish A this week, or B. Which one matters more?', 'I will do it all, even if I do not sleep until Sunday.', 'It is not fair.', 'I quit!'], B('تعرض اختياراً واضحاً، فيقرر المدير ما يؤجَّل.', 'You offer a clear choice, and the manager decides.')),
    Q(B('أيّ رسالة تصلح لـ keep in touch؟', 'Which message is good to keep in touch?'), ['I saw this and thought of you. No need to reply.', 'I have not talked to you for two years, but I need some money.', 'Do you remember me?', 'Buy my course!'], B('لا طلب فيها ولا ضغط، فيسعد بها من يستقبلها.', 'It has no request and no stress, so it is nice to get.')),
    Q(B('من الأسبوع 46. كنتم ثلاثة، وأنت كتبت الاختبارات:', 'From week 46. You were three, and you wrote the tests:'), ['We were a team of three, and I wrote the tests.', 'I made the product, and two people were also in the room.', 'We wrote.', 'Tests were written.'], B('حجم الفريق ثم دورك الدقيق، ويستطيع أحد أن يتأكد.', 'The size of the team, and then your exact part.')),
    Q(B('من الأسبوع 46. I should ___ asked first.', 'From week 46. I should ___ asked first.'), ['have', 'of', 'had', 'be'], B('should have + التصريف الثالث، و of خطأ سمعي شائع.', 'should have + the third form. of is only how it sounds.')),
    Q(B('من الأسبوع 46. قبل أن تصمم أي نظام:', 'From week 46. Before you design any system:'), ['What must work on day one?', 'Which database is the most popular in the world this year?', 'Is it hard?', 'Can I use my laptop?'], B('المطلوب أولاً، ثم الأدوات التي تناسبه بعد ذلك.', 'What they need comes first, and the tools after it.')),
    Q(B('من الأسبوع 45. تكلفة 4,000 ووفر 6,000. كم ROI؟', 'From week 45. It costs 4,000 and saves 6,000. The ROI is:'), ['50%', '150%', '66%', '2,000%'], B('(6,000 − 4,000) ÷ 4,000 = 0.5، أي 50% ربحاً.', '(6,000 − 4,000) ÷ 4,000 = 0.5, so it is 50%.')),
    Q(B('من الأسبوع 45. مشروع Amber يعني:', 'From week 45. An Amber project is:'), [B('في خطر، وعندنا خطة', 'at risk, and we have a plan'), B('متوقف تماماً ولا يعرف أحد ماذا يفعل', 'stopped, and nobody knows what to do'), B('منتهٍ', 'finished'), B('بلا مشكلات', 'with no problems')], B('تنبيه مبكر، ومن ينبّه مبكراً يبقى موثوقاً.', 'It is an early warning, and people trust you for it.')),
    Q(B('من الأسبوع 44. a vulnerability هي:', 'From week 44. A vulnerability is:'), [B('ضعف يمكن استغلاله', 'a weak place that somebody could use'), B('هجوم حدث فعلاً وسُرقت فيه كل البيانات', 'an attack that happened, and took all of the data'), B('كلمة مرور قوية', 'a strong password'), B('نسخة احتياطية', 'a backup')], B('الباب المفتوح نفسه، لا اللص الذي قد يدخل منه.', 'It is the open door, and not the thief.')),
    Q(B('من الأسبوع 43. I recommend that he ___ early.', 'From week 43. I recommend that he ___ early.'), ['come', 'comes', 'coming', 'to come'], B('بعد recommend that يأتي الفعل الأساسي بلا s.', 'After recommend that, use the simple verb with no s.')),
    Q(B('من الأسبوع 42. رأي مهذب غير مؤكد:', 'From week 42. A polite view that is not sure:'), ['It seems to be a problem with the date.', 'It is one hundred percent the date, and I am never wrong.', 'Date!', 'The date is guilty.'], B('It seems to be تناسب ما لم تتأكد منه بعد.', 'It seems to be is right when you have not checked yet.')),
    T(B('أكمل بكلمة واحدة: ___ on what Omar said, we saw the same thing. (أضيف إلى كلامه)', 'Complete with one word: ___ on what Omar said, we saw the same thing. (I add to it)'), ['Building'], B('Building on what … said: تضيف إلى فكرة غيرك.', 'Building on what … said: you add to the idea of another.')),
    T(B('أكمل بكلمة واحدة: As a new user, I got ___ at step 2. (توقفت)', 'Complete with one word: As a new user, I got ___ at step 2. (I could not go on)'), ['stuck'], B('get stuck: تتوقف ولا تعرف كيف تكمل الخطوات.', 'get stuck = you do not know how to go on.')),
    T(B('أكمل بكلمة واحدة: This project is ___ the MIT license.', 'Complete with one word: This project is ___ the MIT license.'), ['under'], B('under the … license: حرف الجر الثابت مع الرخصة.', 'The preposition with a license is always under.')),
    T(B('أكمل بكلمة واحدة: Large files open twice as ___ now. (السرعة)', 'Complete with one word: Large files open twice as ___ now. (speed: 10 seconds before, 5 now)'), ['fast', 'quickly'], B('twice as + صفة أو ظرف، ولا نقول twice as faster.', 'twice as + fast, and never twice as faster.')),
    T(B('أكمل بكلمة واحدة: I ___ this idea from a colleague. (أخذتها، ماضي)', 'Complete with one word: I ___ this idea from a colleague. (now it is mine too, past)'), ['got', 'took', 'learned', 'learnt', 'borrowed'], B('get an idea from someone: هكذا تذكر المصدر.', 'get an idea from someone: this is how you give credit.')),
    T(B('أكمل بكلمة واحدة: I’m ___ a break until September. (take)', 'Complete with one word: I’m ___ a break until September. (take)'), ['taking'], B('take a break، ولا نقول make a break في الإنجليزية.', 'We say take a break, and never make a break.')),
    T(B('أكمل بكلمة واحدة: Thank you for ___ of me. (think)', 'Complete with one word: Thank you for ___ of me. (think)'), ['thinking'], B('بعد for يأتي الفعل مع -ing، كبقية حروف الجر.', 'After for, the verb takes -ing.')),
    O(B('رتّب أول مساهمة لك:', 'Put your first contribution in order:'), ['I read the contributing guide.', 'I ask if they want the change.', 'I make it in my fork.', 'I answer the review.'], B('القواعد، ثم السؤال، ثم العمل، ثم الحوار حوله.', 'The rules, a question, the work, and then the talk.')),
    O(B('رتّب README:', 'Put a README in order:'), ['Finds duplicate orders in a CSV file. For small shops.', 'To run it, open the page and choose your file.', 'You should see a list of orders.', "It doesn't fix the orders."], B('ما هو، ثم كيف يعمل، ثم النتيجة، ثم حدوده.', 'What it is, how to run it, the result, and its limits.')),
    O(B('رتّب cold pitch:', 'Put a cold pitch in order:'), ['I listened to your episode on small shops.', "I'd like to suggest an episode on lost orders.", 'Your listeners would get three quick checks.', "If it isn't a fit, no problem at all."], B('شيء عنه، ثم الاقتراح، ثم الفائدة، ثم باب للرفض.', 'About them, the offer, what they get, an easy no.'))
  ]
};
