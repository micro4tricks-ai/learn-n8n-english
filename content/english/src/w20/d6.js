const { B, Q, T, O } = require('../lib');
const SOL = `**1. One-page summary (for the shop)**
**Order Helper: your orders reach the store by themselves**
Today, people copy each order from the website by hand. It is slow, and sometimes an order is lost. Order Helper sends each new order to the store at once. In our practice data, errors fell from 60 to 20 a month. It costs $12 a month to run. Next step: one test week with one branch.

**2. Two slides**
Slide 1: We copy every order by hand
Slide 2: Errors fell from 60 to 20 (example data)
"This bar chart shows errors per month. As you can see, they fell sharply, from 60 to 20. This means fewer angry calls."

**3. The demo, step by step**
- This is test data. No real clients. Is the text big enough?
- Sara orders at 11 at night. On the left, you can see her order.
- Now I'm going to press Send. … And there it is: the store has the message.
- Let's see what happens when the email is missing. Notice that the order is flagged, and not lost.
- That's the full path: from the order to the message.

**4. For non-technical people**
It's like a doorbell for your store. You don't open the door every minute to check. It rings when somebody comes. But unlike a doorbell, it also tells you what they want.

**5. Questions and answers**
- So you're asking what happens when the internet is down. The orders wait in a list, and go out when it is back.
- You want to know who can see the data. Only the store and me. I can show you the settings after this.
- How much will it cost with 10,000 orders? I'm not sure. I'll check and get back to you by tomorrow.

**6. Plan B**
[x] Recording, 2 minutes, made this morning
[x] Screenshots in the slides
[x] Phone as a backup for the internet
[x] Charger plugged in, notifications off
[x] One full practice today

`;
module.exports = {
  title: B('مراجعة الشهر الخامس والاختبار', 'Month 5 review and test'),
  goal: B('تراجع الأسبوع والشهر الخامس كله، وتسلّم مشروع الشهر: يوم العرض. ثم تؤدي الاختبار. يُفتح الأسبوع 21 عندما تحصل على 70% أو أكثر.', 'Review the week and all of month 5, and finish the month project: your demo day. Then take the test. Week 21 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: صف الشاشة التي أمامك في أربع جمل، والمكان أولاً.', 'Day 1: describe the screen in front of you in four sentences, with the place first.'),
    B('اليومان 2 و3: اكتب سجل تنظيف من خمسة أسطر، ثم اشرح فرقاً بين مصدرين بـ It turns out that.', 'Days 2 and 3: write a cleaning log of five lines, and then explain a difference between two sources with It turns out that.'),
    B('اليوم 4: قل جمل الطوارئ الثلاث بلا نظر.', 'Day 4: say the three emergency sentences without looking.'),
    B('اليوم 5: جملة I help … to … so that …، وتشبيه واحد مع حدّه.', 'Day 5: the sentence I help … to … so that …, and one comparison with its limit.'),
    B('من الأسبوع 17: لخّص مقطعاً في خمس جمل. ومن الأسبوع 18: خمس كلمات مع المقطع القوي.', 'From week 17: sum up a video in five sentences. From week 18: five words with the strong syllable.'),
    B('من الأسبوع 19: ثلاثة عناوين شرائح فيها أفعال، ووصف رسم في ثلاث خطوات.', 'From week 19: three slide titles with verbs, and a chart in three steps.')
  ],
  project: B('**مشروع الشهر الخامس: يوم العرض**. قدّم مشروعاً لك، أو workflow بنيته في رحلة n8n، في فيديو واحد من خمس إلى سبع دقائق.\n\nفي الفيديو:\n1. **عرض قصير**: شريحتان، المشكلة والنتيجة بالأرقام.\n2. **عرض عملي حي**: مسار واحد كامل، وحالة خطأ واحدة. تحكي ما تفعله وأنت تعمل.\n3. **تشبيه** لغير التقنيين، مع حدّه.\n4. **أسئلة وأجوبة**: ثلاثة، وواحد منها لا تعرف جوابه.\n\nوفي `month-05-demo.md`:\n- ملخص مكتوب من صفحة واحدة لصاحب عمل.\n- قائمة Plan B، وكل بند فيها جُرّب.\n- جملة عن كل رقم: من أين جاء.\n\nاستعمل بيانات تجريبية فقط. ولا يظهر في الفيديو اسم عميل، ولا مفتاح، ولا صندوق بريدك. شاهده كله قبل أن ترسله لأحد.', '**Month 5 project: demo day**. Present a project of yours, or a workflow that you built in the n8n track, in one video of five to seven minutes.\n\nIn the video:\n1. **A short talk**: two slides, the problem and the result in numbers.\n2. **A live demo**: one full path, and one error case. Say what you are doing while you work.\n3. **A comparison** for non-technical people, with its limit.\n4. **Questions and answers**: three, and one of them is a question that you cannot answer yet.\n\nIn `month-05-demo.md`:\n- a written summary of one page, for the owner of a business.\n- your plan B list, with each item tested.\n- a sentence about each number: where it comes from.\n\nUse only test data. No client name, no key and no inbox may be in the video. Watch all of it before you send it to anybody.'),
  doneIf: [
    B('الفيديو بين خمس وسبع دقائق، وفيه الأجزاء الأربعة.', 'The video is between five and seven minutes long, and has all four parts.'),
    B('ظهرت حالة خطأ واحدة، ورأى الناس ما يفعله النظام معها.', 'One error case is there, and people can see what the system does with it.'),
    B('قلت كل خطوة قبل أن تفعلها، بلا سلسلة here و here و here.', 'You said each step before you did it, with no here, here and here.'),
    B('الملخص المكتوب بلا مصطلح غير مشروح، وفهمه شخص خارج المجال.', 'The written summary has no unexplained technical word, and a person from another field understood it.'),
    B('كل رقم له مصدر، أو بجانبه Example data.', 'Every number has a source, or Example data next to it.'),
    B('شاهدت الفيديو كله، وليس فيه بيانات حقيقية ولا مفاتيح.', 'You watched the full video, and there is no real data and no key in it.')
  ],
  solution: B(SOL + '**لاحظ**\nهذا نص مثال، وأرقامه للتدريب. العرض يبدأ بشخص، ويُظهر خطأ عمداً، ويعترف بسؤال بلا جواب. هذه الثلاثة تجعل الناس يصدقونك.', SOL + '**Notice**\nThis is an example, and its numbers are for practice. The demo starts with a person, shows an error on purpose, and has a question with no answer yet. These three things make people believe you.'),
  pitfalls: [
    B('عرض بلا أيّ خطأ يبدو مزيفاً. أظهر حالة خطأ واحدة جهّزتها.', 'A demo with no error looks fake. Show one error case that you prepared.'),
    B('كتابة النص كله ثم قراءته. اكتب كلمات مهمة، وتدرّب ثلاث مرات.', 'You write every word, and then read it. Write keywords, and practise three times.'),
    B('شرح الأدوات قبل المشكلة. صاحب العمل لا يهمه اسم الأداة.', 'You explain the tools before the problem. The owner of a business does not care about the name of the tool.'),
    B('إشعار شخصي يظهر في التسجيل. أوقف الإشعارات، وأغلق كل نافذة أخرى.', 'A private message pops up in the recording. Turn off notifications, and close every other window.')
  ],
  test: [
    Q(B('Now I ___ the form, so watch the left side.', 'Now I ___ the form, so watch the left side.'), ["'m opening", 'open always', 'opening', 'am open'], B('ما نفعله أمامهم الآن يأخذ be ثم الفعل بـ ing.', 'What we do in front of them now takes be and ing.')),
    Q(B('Every hour, the flow ___ for new orders.', 'Every hour, the flow ___ for new orders.'), ['checks', 'is checking', 'check', 'checking'], B('عمل يتكرر كل ساعة، فنستعمل المضارع البسيط.', 'It happens again and again, so we use the present simple.')),
    Q(B('___ the right, there is a list of clients.', '___ the right, there is a list of clients.'), ['On', 'In', 'At', 'To in'], B('نقول on the right و on the left دائماً في الوصف.', 'We always say on the right and on the left.')),
    Q(B('العناوين يجب أن تبقى ظاهرة عند النزول:', 'The headings must stay when you scroll down:'), ['freeze panes', 'merge cells', 'crop the sheet', 'round up'], B('نثبّت الصف الأول، فيبقى على الشاشة دائماً.', 'We freeze the first row, and it stays on the screen.')),
    Q(B('=SUM(B2:B9) هي:', '=SUM(B2:B9) is:'), ['a formula', 'a worksheet', 'a macro that somebody recorded', 'a duplicate'], B('هذا حساب داخل خلية، ويبدأ دائماً بعلامة =.', 'It is a calculation in a cell, and it starts with =.')),
    Q(B('Riyadh، و riyadh، و Riyad في عمود واحد:', 'Riyadh, riyadh and Riyad in one column:'), ['The names are inconsistent.', 'The names are blank.', 'The names are unique, so everything is fine.', 'The names are frozen.'], B('المدينة نفسها كُتبت بثلاث طرق، فلا نظام واحد.', 'It is the same city, written in three ways.')),
    Q(B('Two rows need to be ___ by hand.', 'Two rows need to be ___ by hand.'), ['checked', 'check', 'checking', 'checks'], B('بعد need to be نستعمل التصريف الثالث للفعل.', 'After need to be we use the third form of the verb.')),
    Q(B('12 duplicates ___ removed yesterday.', '12 duplicates ___ removed yesterday.'), ['were', 'was', 'are been', 'did'], B('الاسم جمع والزمن ماضٍ، فالفعل المساعد were.', 'The noun is plural, and the time is past: were.')),
    Q(B('400 صف، حذفت 25 ووضعت علامة على 8. الباقي:', '400 rows. You removed 25 and flagged 8. How many are left?'), ['375', '367', '392', '408'], B('الصفوف التي عليها علامة باقية: 400 ناقص 25.', 'The flagged rows are still there: 400 minus 25.')),
    Q(B('No price ___ negative.', 'No price ___ negative.'), ['should be', 'should to be', 'shoulds be', 'should being'], B('بعد should الفعل الأصلي be، بلا to قبله.', 'After should comes the base verb be, with no to.')),
    Q(B('أن تقارن مصدرين وتشرح كل فرق بينهما:', 'To compare two sources and explain each difference is to:'), ['reconcile them', 'merge them into one cell', 'export them', 'crop them'], B('نفعل هذا مع البنك والمتجر في آخر كل شهر.', 'We do this with the bank and the shop at the end of a month.')),
    Q(B('الشرط: 50 دولاراً أو أكثر. تقول:', 'The condition is $50 or more. You say:'), ['at least $50', 'over $50', 'up to $50', 'under $50'], B('at least تشمل الخمسين نفسها، و over لا تشملها.', 'at least includes 50 itself, and over does not.')),
    Q(B('إخراج الجدول إلى ملف CSV:', 'To take the table out to a CSV file is to:'), ['export it', 'import it', 'reset it', 'unplug it'], B('export من البرنامج إلى الخارج، و import عكسه.', 'export goes out of the program. import is the opposite.')),
    Q(B('2.71828 إلى خانتين عشريتين:', '2.71828 to two decimal places is:'), ['2.72', '2.71', '2.7', '3'], B('الخانة الثالثة 8، فنرفع الرقم الذي قبلها.', 'The third digit is 8, so the one before it goes up.')),
    Q(B('الاتصال انقطع أمام الناس. أول جملة:', 'The connection drops in front of people. Your first sentence:'), ['It looks like we lost the connection. Give me a second.', 'I knew it! This always happens to me, every time!', 'Whose fault is this?', 'Goodbye.'], B('هدوء، ووصف قصير لما يحدث، وماذا ستفعل الآن.', 'Calm, what is happening, and what you do now.')),
    Q(B('It ___ to be a cable problem.', 'It ___ to be a cable problem.'), ['seems', 'looks like', 'seem', 'is seeming'], B('العبارة It seems to be، ثم الشيء الذي تظنه.', 'The phrase is It seems to be, and then your idea.')),
    Q(B('الشاشة لا تتحرك، ولا تستجيب لأيّ زر. هي:', 'The screen does not move, and no button works. It is:'), ['frozen', 'out of office', 'rounded', 'plugged in'], B('كالماء المتجمد: لا شيء يتحرك على الشاشة.', 'Like ice: nothing moves on the screen.')),
    Q(B('Try ___ the app, and see if it helps.', 'Try ___ the app, and see if it helps.'), ['restarting', 'restarted', 'to be restart', 'restarts'], B('try مع ing: جرّب شيئاً، وانظر إلى النتيجة.', 'try with ing: do it, and see the result.')),
    Q(B('أفضل شرح لصاحب متجر:', 'The best explanation for the owner of a shop:'), ['When a customer orders, your store knows at once.', 'A POST request with a JSON body goes to the endpoint.', 'It uses Postgres and Redis.', 'It is complicated.'], B('يقول ما يحدث في عمله هو، بلا مصطلح واحد.', 'It says what happens in their work, with no technical word.')),
    Q(B('Think of a backup ___ a spare key.', 'Think of a backup ___ a spare key.'), ['as', 'like that', 'same', 'to'], B('التعبير الثابت هو think of … as … في التشبيه.', 'The fixed phrase is think of … as …')),
    Q(B('الصورة نائمة على جنبها:', 'The photo lies on its side:'), ['rotate it', 'resize it', 'crop it', 'trim it'], B('ندير الصورة 90 درجة، فتقف في وضعها الصحيح.', 'We turn it 90 degrees, and it stands up.')),
    Q(B('في RGB، اللون 255, 0, 0 هو:', 'In RGB, the colour 255, 0, 0 is:'), ['red', 'green', 'blue', 'white'], B('الرقم الأول للأحمر، وهو هنا في أعلى قيمة.', 'The first number is for red, and here it is at its highest.')),
    Q(B('سؤال لا تعرف جوابه في العرض:', 'In the demo, you get a question that you cannot answer:'), ["I'm not sure. I'll check and get back to you by tomorrow.", 'I think it is probably about $500, more or less.', 'That is a bad question.', 'Next!'], B('الجواب الصادق مع موعد أقوى من رقم مخترع.', 'An honest answer with a time is stronger than an invented number.')),
    Q(B('من الأسبوع 19: They ___ the price to $20.', 'From week 19: They ___ the price to $20.'), ['raised', 'rose', 'rised', 'risen'], B('هم رفعوا شيئاً، فالفعل raise ومعه مفعول.', 'They did it to something: raise, with an object.')),
    Q(B('من الأسبوع 19: كان 40 فصار 30. It fell ___ 10.', 'From week 19: It was 40, and now it is 30. It fell ___ 10.'), ['by', 'to', 'at', 'from'], B('عشرة هي مقدار التغيّر، وليست الرقم الجديد.', 'Ten is the size of the change, and not the new number.')),
    Q(B('من الأسبوع 19: أفضل عنوان شريحة:', 'From week 19: the best slide title:'), ['We lose one order in twenty', 'Information about our lost orders', 'Orders', 'Problems'], B('جملة فيها فعل ورقم، وتقول الرسالة وحدها.', 'It has a verb and a number, and it gives the message.')),
    Q(B("من الأسبوع 19: You're asking ___ .", "From week 19: You're asking ___ ."), ['whether it is safe', 'is it safe', 'whether is it safe', 'that is it safe'], B('داخل الجملة يأتي الفاعل قبل الفعل، ومعه whether.', 'Inside the sentence, the subject comes before the verb.')),
    Q(B('من الأسبوع 18: أين الضغط في presentation؟', 'From week 18: where is the stress in presentation?'), ['pres-en-TA-tion', 'PRES-en-ta-tion', 'pres-EN-ta-tion', 'pres-en-ta-TION'], B('قبل النهاية tion مباشرة، مثل كل أخواتها.', 'Right before the ending -tion, like the others.')),
    Q(B('من الأسبوع 18: كيف تقرأ my_file؟', 'From week 18: how do you read my_file?'), ['my underscore file', 'my dash file', 'my slash file', 'my dot file'], B('الخط في الأسفل underscore، وفي الوسط dash.', 'The line at the bottom is an underscore. A dash is in the middle.')),
    Q(B('من الأسبوع 18: I ___ tired today.', 'From week 18: I ___ tired today.'), ['feel', 'feel me', 'am feel', 'feeling'], B('بعد feel تأتي الصفة مباشرة، بلا me بينهما.', 'After feel the adjective comes at once, with no me.')),
    Q(B('من الأسبوع 17: أول مرة تسمع فيديو، هدفك:', 'From week 17: the first time you hear a video, your goal is:'), [B('الفكرة الرئيسية', 'the main idea'), B('كل كلمة جديدة وكل رقم', 'every new word and every number'), B('الترجمة', 'a translation'), B('النطق', 'the pronunciation')], B('التفاصيل للمرة الثانية، بعد أن تعرف الموضوع.', 'The details are for the second time, when you know the topic.')),
    Q(B('من الأسبوع 17: ___ the demo was short, we understood it all.', 'From week 17: ___ the demo was short, we understood it all.'), ['Although', 'However', 'But', 'Because of'], B('جملتان متعارضتان في جملة واحدة، فنبدأ بـ although.', 'Two opposite ideas in one sentence, so we use although.')),
    T(B('أكمل بكلمة واحدة: Let me ___ you the recording.', 'Complete with one word: Let me ___ you the recording.'), ['show', 'send'], B('الخطة البديلة: نعرض التسجيل بدل العرض الحي.', 'This is plan B: we show the recording in place of the live demo.')),
    T(B('أكمل بكلمة واحدة: The same order is there two times. It is a ___ .', 'Complete with one word: The same order is there two times. It is a ___ .'), ['duplicate'], B('هذا صف مكرر، والدليل أن رقم الطلب هو نفسه.', 'It is a repeated row: the order number is the same.')),
    T(B('أكمل بكلمة واحدة: In other ___ , it is faster.', 'Complete with one word: In other ___ , it is faster.'), ['words'], B('العبارة In other words تعيد الفكرة بكلام أبسط.', 'In other words gives the same idea in a simpler way.')),
    T(B('أكمل بكلمة واحدة: ___ in the charger. The battery is dead.', 'Complete with one word: ___ in the charger. The battery is dead.'), ['Plug', 'Put'], B('plug in: نوصل الكابل بالكهرباء، وعكسها unplug.', 'plug in: we connect it to electricity. The opposite is unplug.')),
    T(B('أكمل بكلمة واحدة: It turns ___ that the file was old.', 'Complete with one word: It turns ___ that the file was old.'), ['out'], B('It turns out that: بحثنا، ثم عرفنا السبب.', 'It turns out that: we looked, and then we knew.')),
    T(B('من الأسبوع 19. اكتب الماضي من fall:', 'From week 19. Write the past of fall:'), ['fell'], B('فعل شاذ، وأشكاله: fall ثم fell ثم fallen.', 'It is irregular: fall, fell, fallen.')),
    T(B('من الأسبوع 18. اكتب الشكل الكامل من gonna:', 'From week 18. Write the full form of gonna:'), ['going to'], B('نسمعها في الكلام، ونكتبها كاملة في العمل.', 'We hear it in speech, and write the full form at work.')),
    O(B('رتّب العرض العملي:', 'Put the demo in order:'), ['Sara orders at 11 at night.', "Now I'm going to send her order.", 'And there it is: the store has the message.', 'What would you like to see again?'], B('المشكلة مع شخص، ثم الفعل، ثم النتيجة، ثم أسئلتهم.', 'A person with a problem, the action, the result, and their questions.')),
    O(B('رتّب التنظيف:', 'Put the cleaning in order:'), ['Copy the raw data.', 'Remove duplicates.', 'Do a sanity check.', 'Share the result with a log.'], B('نسخة، ثم تنظيف، ثم فحص، ثم مشاركة مع السجل.', 'A copy, the cleaning, a check, and then you share it with the log.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['I help', 'small shops', 'to handle orders', 'so that', 'nobody works at night.'], B('من تساعد، ثم في ماذا، ثم النتيجة بعد so that.', 'Who you help, with what, and then the result after so that.'))
  ]
};
