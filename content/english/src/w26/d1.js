const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('كود لم تكتبه أنت', 'Code that you did not write'),
  goal: B('تفهم كوداً جديداً من أسمائه وتعليقاته، وتسأل صاحبه سؤالاً محترماً ومحدداً.', 'Understand new code from its names and comments, and ask its author a polite and exact question.'),
  learn: [
    L(B('الأسماء تحكي', 'Names tell a story'),
      B("أول كلمة في اسم الدالة تقول ماذا تفعل:\n\n| البداية | المعنى |\n|---|---|\n| `get_` / `fetch_` | يحضر شيئاً (fetch غالباً من الشبكة) |\n| `parse_` | يقرأ نصاً ويفهم أجزاءه |\n| `build_` | يركّب شيئاً |\n| `ensure_` | يتأكد أنه موجود، وينشئه إن لم يكن |\n| `is_` / `has_` | نعم أو لا |\n| `handle_` | يتعامل مع حدث |\n| `try_` | يحاول، وقد لا ينجح |\n\nاقرأ الاسم كجملة: `ensure_folder_exists` = make sure that the folder exists.", "The first word in the name of a function says what it does:\n\n| Start | Meaning |\n|---|---|\n| `get_` / `fetch_` | brings something (fetch is often from the network) |\n| `parse_` | reads a text and understands its parts |\n| `build_` | puts something together |\n| `ensure_` | makes sure it is there, and creates it if not |\n| `is_` / `has_` | yes or no |\n| `handle_` | does something when an event happens |\n| `try_` | tries, and may not succeed |\n\nRead a name as a sentence: `ensure_folder_exists` = make sure that the folder exists."),
      'This function makes sure that the folder exists.',
      B('الاسم دليل وليس برهاناً. قد تكون get_user تحفظ شيئاً أيضاً، فاقرأ ما بداخلها.', 'A name is a clue, and not a proof. get_user may also save something, so read what is inside.')),
    L(B('علامات في التعليقات', 'Signs in comments'),
      B("تعليقات قصيرة لها معنى متفق عليه:\n- **TODO** = عمل لم يتم بعد\n- **FIXME** = فيه خلل معروف\n- **HACK** = حل غير جميل، ولكنه يعمل\n- **NOTE** = انتبه إلى هذا\n- **XXX** = خطر أو سؤال مفتوح\n\nوكلمات تحذّرك:\n- **legacy** = قديم وبقي من أجل من يستعمله\n- **deprecated** = لا تستعمله، سيُحذف\n- **do not touch** = شيء آخر يعتمد عليه\n- **for some reason** = الكاتب نفسه لا يعرف السبب!\n- **on purpose** = مقصود، ليس خطأ", "Some short comments have a meaning that everyone knows:\n- **TODO** = work that is not done yet\n- **FIXME** = there is a known problem here\n- **HACK** = it is not nice, but it works\n- **NOTE** = pay attention to this\n- **XXX** = danger, or an open question\n\nAnd words that warn you:\n- **legacy** = old, and kept for the people who still use it\n- **deprecated** = do not use it, it will be taken out\n- **do not touch** = something else needs it\n- **for some reason** = the author does not know why!\n- **on purpose** = it is meant to be like this, it is not a mistake"),
      'It looks strange, but it is like this on purpose.',
      B('لا «تصلح» سطراً غريباً قبل أن تقرأ التعليق فوقه. قد يكون on purpose.', 'Do not «fix» a strange line before you read the comment above it. It can be on purpose.')),
    L(B('من أين تبدأ؟', 'Where do you start?'),
      B("لا تبدأ من أول ملف. اتبع **طلباً واحداً** من البداية إلى النهاية:\n1. اقرأ README: ما الذي يفعله؟\n2. ابحث عن **entry point**: الملف الذي يبدأ منه البرنامج (`main`، أو `index`، أو `app`).\n3. اتبع شيئاً واحداً: ماذا يحدث حين يصل طلب؟\n4. لكل دالة مهمة ابحث عن **call sites**: الأماكن التي تستدعيها.\n5. اكتب خريطة من خمسة أسطر.\n\nلغة الخريطة:\n- The request **comes in** through `app`.\n- It **goes to** `parse_order`.\n- That **calls** `ensure_client`.\n- **In the end**, it saves the order.", "Do not start from the first file. Follow **one request** from start to end:\n1. Read the README: what does it do?\n2. Find the **entry point**: the file where the program starts (`main`, `index` or `app`).\n3. Follow one thing: what happens when a request comes in?\n4. For each important function, look for its **call sites**: the places that call it.\n5. Write a map of five lines.\n\nThe language of the map:\n- The request **comes in** through `app`.\n- It **goes to** `parse_order`.\n- That **calls** `ensure_client`.\n- **In the end**, it saves the order."),
      'The request comes in here, and in the end it is saved.',
      B('لا تحاول أن تفهم كل سطر. اتبع طلباً واحداً، واترك الباقي لوقته.', 'Do not try to understand every line. Follow one request, and leave the rest for later.')),
    L(B('اسأل بعد أن تحاول', 'Ask after you try'),
      B("السؤال المحترم فيه ما فهمته أولاً:\n\n✗ I don't understand this code.\n✗ Why is this so complicated?\n✓ **I think** `wait` is in seconds, **because of** line 42. **Is that right, or** is it milliseconds?\n\nقوالب:\n- **If I understand it right**, this function … Is that correct?\n- **What is the reason for** the second check on line 80?\n- **Is it on purpose that** an empty list is saved?\n- **I'm new to this code, so I may be wrong.**\n\nصاحب الكود يجيب بكلمة، لأنك قمت بالبحث.", "A polite question first says what you already understand:\n\n✗ I don't understand this code.\n✗ Why is this so complicated?\n✓ **I think** `wait` is in seconds, **because of** line 42. **Is that right, or** is it milliseconds?\n\nTemplates:\n- **If I understand it right**, this function … Is that correct?\n- **What is the reason for** the second check on line 80?\n- **Is it on purpose that** an empty list is saved?\n- **I'm new to this code, so I may be wrong.**\n\nThe author can answer in one word, because you did the work first."),
      'If I understand it right, the time is in seconds.',
      B('Why did you …? قد تبدو اتهاماً. قل: What is the reason for …?', 'Why did you …? can sound like blame. Say: What is the reason for …?')),
    L(B('قل ما لا تعرفه', 'Say how sure you are'),
      B("عندما تشرح كوداً، فرّق بين ما رأيته وما تظنه:\n- **I can see that** it saves the file. → رأيته في الكود.\n- **It seems to** run every hour. → أظن من الدلائل.\n- **It looks like** a retry. → يشبه.\n- **It must be** the old format. → استنتاج قوي.\n- **I haven't checked** the tests yet. → لم أصل إليه.\n- **As far as I can tell**, nobody calls it. → حسب ما بحثت.\n\nهذا مهم جداً قبل أن تحذف شيئاً:\nAs far as I can tell, nothing calls this function. **Can you confirm?**", "When you explain code, separate what you saw from what you think:\n- **I can see that** it saves the file. → You saw it in the code.\n- **It seems to** run every hour. → You think so, from some signs.\n- **It looks like** a retry. → It has that shape.\n- **It must be** the old format. → You are almost sure.\n- **I haven't checked** the tests yet. → You did not get there.\n- **As far as I can tell**, nobody calls it. → From what you looked at.\n\nThis is very important before you delete something:\nAs far as I can tell, nothing calls this function. **Can you confirm?**"),
      'As far as I can tell, nothing calls this function.',
      B('It seems to run، و It looks like a retry. لا تقل: It seems like run.', 'It seems to run, and It looks like a retry. Do not say: It seems like run.'))
  ],
  practice: [
    P('خمّن ماذا تفعل من الاسم: has_paid / build_report / ensure_backup / parse_date', 'What does each one do? Guess from the name: has_paid / build_report / ensure_backup / parse_date',
      'هل دفع؟ / يركّب تقريراً / يتأكد أن النسخة موجودة أو ينشئها / يقرأ نصاً ويخرج منه تاريخاً', 'did they pay, yes or no / puts a report together / makes sure there is a backup, or makes one / reads a text and gets a date from it'),
    P('ماذا تفعل عند كل تعليق؟ «TODO: add a limit» / «do not touch, the store app needs this» / «empty on purpose»', 'What do you do with each comment? «TODO: add a limit» / «do not touch, the store app needs this» / «empty on purpose»',
      'عمل ناقص، اسأل هل تكمله / لا تغيّره قبل أن تسأل / اتركه، ليس خطأ', 'Work to do, so ask if you can do it / Do not change it before you ask / Leave it, it is not a mistake'),
    P('أصلح السؤال: Why did you write this strange loop?', 'Make the question better: Why did you write this strange loop?',
      'مثل: What is the reason for the loop on line 30? I may be missing something.', 'For example: What is the reason for the loop on line 30? I may be missing something.'),
    P('أكمل: It ___ to run at night. / It looks ___ a test. / As ___ as I can tell, it is safe.', 'Complete: It ___ to run at night. / It looks ___ a test. / As ___ as I can tell, it is safe.',
      'seems / like / far', 'seems / like / far'),
    P('اختر مشروعاً مفتوح المصدر تستعمله، وجد ملف البداية. كيف عرفته؟', 'Choose an open-source project that you use, and find the entry point. How did you know?',
      'اسم الملف، ودليل واحد: README، أو اسم main، أو ملف الإعداد.', 'The name of the file, and one sign: the README, the name main, or the setup file.'),
    P('اكتب خريطة من خمسة أسطر لما يحدث داخل المشروع عند طلب واحد.', 'Write a map of five lines: what happens inside the project with one request?',
      'فيها: comes in، و goes to، و calls، و In the end.', 'It has: comes in, goes to, calls, and In the end.')
  ],
  code: [
    { u: B('خريطة كود', 'A map of the code'), p: 'This project ___ .\nThe entry point is ___ .\nA request comes in through ___ .\nIt goes to ___ , and that calls ___ .\nIn the end, it ___ .\nI have not checked ___ yet.' },
    { u: B('سؤال لصاحب الكود', 'A question for the author'), p: "Hi! I'm new to this code, so I may be wrong. If I understand it right, `___` ___ , because of line ___ . Is that right, or does it ___ ?" }
  ],
  words: [
    W('entry point', 'نقطة بداية البرنامج', 'the place where a program starts', 'The entry point is app.js.'),
    W('call site', 'مكان استدعاء الدالة', 'a place in the code that calls a function', 'This function has only one call site.'),
    W('ensure', 'يضمن أو يتأكد', 'to make sure', 'This line ensures that the folder is there.'),
    W('put together', 'يركّب', 'to make one thing from its parts', 'It puts the report together.'),
    W('on purpose', 'عن قصد', 'because you wanted it, not by accident', 'I left it empty on purpose.'),
    W('as far as I can tell', 'حسب ما أرى', 'from what I know or see', 'As far as I can tell, it is safe.'),
    W('clue', 'دليل يساعد على الفهم', 'something that helps you find the answer', 'The name is a good clue.'),
    W('strange', 'غريب', 'not normal, or hard to understand', 'There is a strange line here.')
  ],
  drills: [
    SAY('If I understand it right, the time is in seconds.'),
    FIX('It seems run every hour.', ['It seems to run every hour.'], [B('كلمة ناقصة بين seems والفعل.', 'A word is missing between seems and the verb.')]),
    FIX('It looks a test file.', ['It looks like a test file.'], [B('قبل اسم نقول looks مع كلمة أخرى.', 'Before a noun, looks needs one more word.')]),
    FIX('What is the reason of this check?', ['What is the reason for this check?', "What's the reason for this check?"], [B('انظر إلى الكلمة بعد reason.', 'Look at the word after reason.')]),
    FREE('اسأل صاحب كود عن سطر لا تفهمه، في ثلاث جمل على الأقل: ما فهمته، ولماذا، وسؤال فيه or.', 'Ask the author about a line of code that you do not understand, in at least three sentences: what you think, why, and a question with or.',
      "Hi! I'm new to this code, so I may be wrong. I think the wait time is in seconds, because of line 42. Is that right, or is it in milliseconds?",
      [RU('\\b(I think|If I understand|It seems|It looks like|As far as I can tell)\\b', 'ما فهمته أولاً', 'what you understand first'), RU('\\b(because|line \\d)', 'السبب أو رقم السطر', 'the reason, or the line number'), RU('\\bor\\b[^?]*\\?', 'سؤال فيه or', 'a question with or'), RU('\\b(bad|stupid|wrong code|why did you)\\b', 'بلا لوم', 'no blame', { not: 1 }), SENT(3)],
      ["I don't understand this code. Please explain it. Is it good or bad?", 'Why did you write this? I think it is wrong. Is it old or new?'],
      [B('ابدأ بـ I think … because …', 'Start with I think … because …')])
  ],
  read: [
    R('GitHub Docs — Viewing and understanding files', 'https://docs.github.com/en/repositories/working-with-files/using-files/viewing-and-understanding-files', 'كيف تفتح ملفاً وتتنقل فيه وترى من كتب كل سطر.', 'How to open a file, move around in it, and see who wrote each line.')
  ],
  challenge: B('افتح مشروعاً لا تعرفه أبداً، وأعط نفسك عشرين دقيقة. ثم سجّل دقيقة واحدة بالإنجليزية: ماذا يفعل، ومن أين يبدأ، وشيء واحد لم تفهمه. استعمل It seems to مرتين.', 'Open a project that you do not know at all, and give yourself twenty minutes. Then record one minute in English: what it does, where it starts, and one thing that you did not understand. Use It seems to two times.'),
  quiz: [
    Q(B('ماذا تفعل ensure_table؟', 'What does ensure_table do?'), [B('تتأكد أن الجدول موجود، وتنشئه إن لم يكن', 'makes sure there is a table, and creates one if not'), B('تحذف الجدول دائماً وتبدأ من جديد', 'always deletes the table, and starts again'), B('تجيب بنعم أو لا فقط', 'only answers yes or no'), B('ترسل الجدول إلى شخص', 'sends the table to somebody')], B('ensure = make sure، وقد تنشئ الشيء إن لم يوجد.', 'ensure = make sure. It may create the thing if it is not there.')),
    Q(B('تعليق فوق السطر: FIXME. ماذا يقول لك؟', 'The comment above the line says FIXME. What does it tell you?'), [B('هنا خلل معروف', 'there is a known problem here'), B('هذا السطر مثالي', 'this line is perfect'), B('اضغط هنا للإصلاح', 'click here to fix it'), B('لا أحد يستعمل هذا', 'nobody uses this')], B('الكاتب يعرف أن هنا مشكلة ولم يصلحها بعد.', 'The author knows about the problem, and has not fixed it yet.')),
    Q(B('سطر غريب وفوقه: on purpose. تفعل:', 'A strange line, with this above it: on purpose. You:'), [B('أتركه، وأسأل إن احتجت', 'leave it, and ask if you need to'), B('أصلحه فوراً', 'fix it at once'), B('أحذف التعليق', 'delete the comment'), B('أكتب bug في مكانه', 'write bug in its place')], B('on purpose تعني أنه مقصود، فله سبب عند الكاتب.', 'on purpose says that the author wanted it, so there is a reason.')),
    Q(B('أين تبدأ قراءة مشروع جديد؟', 'Where do you start in a new project?'), [B('README ثم ملف البداية', 'the README, and then the entry point'), B('أول ملف حسب الأبجدية', 'the first file by letter, from A to Z'), B('أطول ملف', 'the longest file'), B('ملفات الاختبار فقط', 'only the test files')], B('اعرف ماذا يفعل المشروع، ثم اتبع طلباً واحداً من بدايته.', 'Know what it does, and then follow one request from the start.')),
    Q(B('It ___ to be an old format.', 'It ___ to be an old format.'), ['seems', 'looks', 'seem', 'is seems'], B('نقول seems to ثم الفعل، ومع It نضيف حرف s.', 'It is seems to and then the verb, with an s after It.')),
    Q(B('أيّ سؤال أكثر احتراماً؟', 'Which question is the most polite?'), ['What is the reason for the check on line 80?', 'Why did you add this useless check on line 80?', 'Who wrote this check on line 80, and why?', 'Line 80???'], B('يسأل عن السبب لا عن الشخص، ويذكر المكان.', 'It asks about the reason, not the person, and gives the place.')),
    T(B('أكمل بكلمة واحدة: As ___ as I can tell, nobody uses it.', 'Complete with one word: As ___ as I can tell, nobody uses it.'), ['far'], B('As far as I can tell تعني: حسب ما بحثت ورأيت.', 'As far as I can tell means from what I have looked at.')),
    T(B('أكمل بكلمة واحدة: It is not a mistake. They did it on ___ .', 'Complete with one word: It is not a mistake. They did it on ___ .'), ['purpose'], B('on purpose = عن قصد، وعكسها by accident.', 'on purpose means that they wanted it. The opposite is by accident.')),
    O(B('رتّب خريطة الكود:', 'Put the map of the code in order:'), ['The request comes in through app.', 'It goes to the order parser.', 'That calls the price check.', 'In the end, the order is saved.'], B('من الدخول، إلى القراءة، إلى الفحص، ثم النهاية.', 'It comes in, somebody reads it, checks it, and then it ends.'))
  ]
};
