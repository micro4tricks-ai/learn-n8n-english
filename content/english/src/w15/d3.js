const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('تكلّم عن الأداء', 'Talk about performance'),
  goal: B('تقرأ Big O بصوت عالٍ، وتختار بنية البيانات المناسبة في جملة، وتقارن السرعة بأرقام قستها أنت.', 'Read Big O out loud, choose the right data structure in one sentence, and compare speed with numbers that you measured.'),
  learn: [
    L(B('Big O: ماذا يحدث عندما تكبر البيانات؟', 'Big O: what happens when the data grows?'),
      B("نقرأ O(n) هكذا: **O of n** أو **big O of n**.\n- **O(1)** constant: الوقت نفسه مهما كبرت البيانات.\n- **O(log n)** logarithmic: مليون عنصر = نحو 20 خطوة فقط.\n- **O(n)** linear: ضِعف البيانات = ضِعف الوقت.\n- **O(n²)** quadratic: ضِعف البيانات = **أربعة** أضعاف الوقت.\n\nThis search is O(n), **so** it gets slower **as** the list **grows**.", "We read O(n) as **O of n** or **big O of n**.\n- **O(1)** constant: the same time for any amount of data.\n- **O(log n)** logarithmic: a million items = only about 20 steps.\n- **O(n)** linear: two times the data = two times the time.\n- **O(n²)** quadratic: two times the data = **four** times the time.\n\nThis search is O(n), **so** it gets slower **as** the list **grows**."),
      'This loop is O(n squared), so it gets slow as the list grows.',
      B('Big O تصف النمو، لا السرعة. مع عشرة عناصر قد يكون O(n²) أسرع من غيره.', 'Big O describes growth, and not speed. With ten items, O(n²) can be faster than the others.')),
    L(B('الحلقة داخل حلقة', 'A loop inside a loop'),
      B("```\nfor order in orders:\n    for client in clients:\n        if client.id == order.client_id: …\n```\n1,000 طلب × 1,000 عميل = مليون مقارنة.\n\nفي المراجعة:\n> This **nested loop** checks every client **for every** order. With 1,000 of each, that's a million checks. Could we build a map of clients by id first?\n\n**for every** و **for each** بعدهما مفرد: for every **order**.", "```\nfor order in orders:\n    for client in clients:\n        if client.id == order.client_id: …\n```\n1,000 orders × 1,000 clients = a million checks.\n\nIn a review:\n> This **nested loop** checks every client **for every** order. With 1,000 of each, that's a million checks. Could we build a map of clients by id first?\n\n**for every** and **for each** take a singular noun: for every **order**."),
      "This nested loop checks every client for every order. That's a million checks.",
      B('استعلام داخل حلقة أسوأ: مئة طلب = مئة رحلة إلى قاعدة البيانات. ويسمى N+1 query.', 'A query inside a loop is worse: 100 orders = 100 trips to the database. People call it an N+1 query.')),
    L(B('أيّ بنية تناسب؟', 'Which structure fits?'),
      B("- **list / array**: ترتيب، ووصول برقم المكان.\n- **set**: هل هذا موجود؟ سريع جداً.\n- **map / dictionary**: من المفتاح إلى القيمة.\n- **stack**: آخر من يدخل أول من يخرج: undo.\n- **queue**: أول من يدخل أول من يخرج: طابور المهام.\n- **linked list**: كل عنصر يشير إلى التالي.\n- **heap**: الأصغر أو الأكبر دائماً في الأعلى.\n\nWe only check **if** an id **exists**, so a set **fits better than** a list.", "- **list / array**: keeps the order, and you reach an item by its place.\n- **set**: is this item in it? Very fast.\n- **map / dictionary**: from a key to a value.\n- **stack**: last in, first out: undo.\n- **queue**: first in, first out: jobs that wait.\n- **linked list**: each item points to the next one.\n- **heap**: the smallest or the biggest is always on top.\n\nWe only check **if** an id **exists**, so a set **fits better than** a list."),
      'We only check if an id exists, so a set fits better than a list.',
      B('كلمة heap لها معنى آخر: جزء من الذاكرة. و stack كذلك. السياق يقرر.', 'heap has a second meaning: a part of the memory. stack does too. The context tells you which one.')),
    L(B('قارن بدقة: faster، و twice as fast، و 30% less', 'Compare exactly: faster, twice as fast, 30% less'),
      B("- The new version is **faster than** the old one.\n- It's **twice as fast as** the old one. (مرتين)\n- It's **three times as fast**.\n- It uses **30% less** memory.\n- The time **went down from** 1.9 ms **to** 0.1 ms.\n- It's **as fast as** before. (مثله)\n\nالقالب: **as** + صفة + **as**. وقبلها twice أو three times.", "- The new version is **faster than** the old one.\n- It's **twice as fast as** the old one. (two times)\n- It's **three times as fast**.\n- It uses **30% less** memory.\n- The time **went down from** 1.9 ms **to** 0.1 ms.\n- It's **as fast as** before. (the same)\n\nThe pattern: **as** + adjective + **as**. Put twice or three times before it."),
      "It's twice as fast as the old version, and it uses 30% less memory.",
      B('✗ more faster. و ✗ twice faster than قد تُفهم بطريقتين. قل twice as fast as.', '✗ more faster. And ✗ twice faster than can have two meanings. Say twice as fast as.')),
    L(B('قِس قبل أن تتكلم', 'Measure before you speak'),
      B("- ✗ This is slow.\n- ✓ **I measured it**: with 100,000 items, one lookup **took** about 2 ms in a list. In a set it took **less than** a thousandth of that.\n\n(رقم حقيقي قسته أداة timeit على حاسوب واحد. رقمك سيختلف.)\n\nوقل كيف قست: on my laptop، with 100,000 rows، the average of 200 runs.\n\nوإذا لم تقس: **I haven't measured it, but** this **might** be slow with big files.", "- ✗ This is slow.\n- ✓ **I measured it**: with 100,000 items, one lookup **took** about 2 ms in a list. In a set it took **less than** a thousandth of that.\n\n(A real number, measured with timeit on one computer. Yours will be different.)\n\nSay how you measured: on my laptop, with 100,000 rows, the average of 200 runs.\n\nIf you did not measure: **I haven't measured it, but** this **might** be slow with big files."),
      "I haven't measured it, but this might be slow with big files.",
      B('كود يعمل مرة في اليوم على 50 صفاً لا يحتاج إلى تسريع. اسأل أولاً: How big can this get?', 'Code that runs once a day on 50 rows does not need to be faster. Ask first: How big can this get?'))
  ],
  practice: [
    P('اقرأ بصوت عالٍ: O(1) / O(n) / O(log n) / O(n²). ثم قل كلمة لكل واحدة.', 'Read out loud: O(1) / O(n) / O(log n) / O(n²). Then give the word for each one.',
      'O of one: constant / O of n: linear / O of log n: logarithmic / O of n squared: quadratic', 'O of one: constant / O of n: linear / O of log n: logarithmic / O of n squared: quadratic'),
    P('أيّ بنية؟ زر التراجع / طابور الطباعة / هل البريد مسجّل من قبل؟ / سعر كل منتج من رقمه', 'Which structure? an undo button / a line of print jobs / is this email already registered? / the price of each product from its number',
      'stack / queue / set / map', 'stack / queue / set / map'),
    P('احسب: الدالة O(n²) وتأخذ ثانية مع 1,000 صف. كم تأخذ تقريباً مع 3,000؟ قلها بالإنجليزية.', 'Work it out: an O(n²) function takes one second with 1,000 rows. About how long does it take with 3,000? Say it in English.',
      'ثلاثة أضعاف البيانات = تسعة أضعاف الوقت: It would take about nine seconds.', 'Three times the data = nine times the time: It would take about nine seconds.'),
    P('قارن: القديم 800 ms والجديد 400 ms / القديم 10 MB والجديد 7 MB', 'Compare: old 800 ms, new 400 ms / old 10 MB, new 7 MB',
      "It's twice as fast. / It uses 30% less memory.", "It's twice as fast. / It uses 30% less memory."),
    P('اكتب ملاحظة عن استعلام داخل حلقة تمر على كل الطلبات.', 'Write a comment about a query inside a loop that goes over all the orders.',
      'مثل: This runs one query for every order. With 500 orders, that\'s 500 trips to the database. Could we load all the clients with one query?', "Like: This runs one query for every order. With 500 orders, that's 500 trips to the database. Could we load all the clients with one query?"),
    P('قِس شيئاً حقيقياً (وقت فتح صفحة ثلاث مرات) واكتب النتيجة في جملتين مع طريقة القياس.', 'Measure something real (the time to open a page, three times), and write the result in two sentences with how you measured it.',
      'مثل: The page took 1.2 seconds to open on my phone. This is the average of three tries on the home network.', 'Like: The page took 1.2 seconds to open on my phone. This is the average of three tries on the home network.')
  ],
  code: [
    { u: B('ملاحظة أداء', 'A performance comment'), p: 'This checks every ___ for every ___.\nWith ___ of each, that\'s ___ checks.\nCould we ___?' },
    { u: B('مقارنة', 'A comparison'), p: "It's twice as ___ as ___.\nThe time went down from ___ to ___.\nI measured it on ___ with ___." }
  ],
  words: [
    W('time complexity', 'كيف ينمو الوقت مع البيانات', 'how the time grows when the data grows', 'The time complexity is O(n).'),
    W('data structure', 'بنية بيانات', 'a way to keep data in a program', 'A set is a useful data structure.'),
    W('stack', 'مكدّس: آخر داخل أول خارج', 'a structure where the last item in comes out first', 'The undo button uses a stack.'),
    W('linked list', 'قائمة كل عنصر فيها يشير إلى التالي', 'a list where each item points to the next', 'A linked list is slow to search.'),
    W('heap', 'بنية أعلاها الأصغر أو الأكبر', 'a structure with the smallest or biggest item on top', 'We keep the next job in a heap.'),
    W('pointer', 'مؤشر إلى مكان في الذاكرة', 'a value that says where something is in memory', 'The pointer moves to the next item.'),
    W('nested loop', 'حلقة داخل حلقة', 'a loop inside another loop', 'This nested loop is slow.'),
    W('lookup', 'البحث عن قيمة', 'finding a value in a structure', 'A lookup in a map is fast.')
  ],
  drills: [
    FIX('The new version is more faster than the old one.', ['The new version is faster than the old one.'], [B('faster وحدها تكفي للمقارنة.', 'faster is enough to compare.')]),
    FIX('It is twice as fast than before.', ['It is twice as fast as before.', "It's twice as fast as before."], [B('as … as قطعة واحدة.', 'as … as is one piece.')]),
    WRITE('قل إن الوقت نزل من ثانيتين إلى ثانية واحدة. ابدأ بـ The time واستخدم went down و seconds.', 'Say that the time was two seconds and is now one second. Start with The time, and use went down, two seconds and one second.', ['The time went down from two seconds to one second.', 'The time went down from 2 seconds to 1 second.', 'The time went down from two seconds to one.'],
      [B('went down ثم from ثم to.', 'went down, then from, and then to.')]),
    SAY('This gets slower as the list grows.'),
    FREE("اكتب ملاحظة أداء في 3 جمل أو أكثر: for every مع اسم مفرد، ورقم بـ With، واقتراح بـ Could we.", 'Write a performance comment in 3 sentences or more: for every with a singular noun, a number with With, and a suggestion with Could we.',
      "This runs one query for every order. With 500 orders, that's 500 trips to the database. Could we load all the clients with one query?",
      [SENT(3), RU('\\bfor (every|each) \\w+', '`for every` ثم اسم', '`for every` and a noun'), RU('\\bfor (every|each) (orders|clients|users|rows|items|files|products)\\b', 'الاسم بعد `every` مفرد', 'the noun after `every` is singular', { not: 1 }), RU('\\bwith [^.!?]*\\d', 'رقم بـ `With`', 'a number with `With`'), RU('\\bcould we\\b[^.!?]*\\?', 'اقتراح بـ `Could we … ?`', 'a suggestion with `Could we … ?`')],
      ['This runs one query for every orders. With 500 orders, it is slow. Could we load them once?', 'This runs one query for every order. It is slow. Could we load them once?'],
      [B('القالب الأول في قسم الكود هو الملاحظة كلها.', 'The first pattern in the code section is the full comment.')])
  ],
  read: [
    R('Big-O Cheat Sheet', 'https://www.bigocheatsheet.com/', 'انظر إلى الرسم والجدول الأول. ما سرعة البحث في Hash Table؟', 'Look at the chart and the first table. How fast is a search in a hash table?'),
    R('Python docs — Time complexity of built-in types', 'https://docs.python.org/3/builtins/time-complexity.html', 'قارن سطر x in l للقائمة بسطر x in s للـ set.', 'Compare the line x in l for a list with the line x in s for a set.'),
    R('Google — What to look for in a code review', 'https://google.github.io/eng-practices/review/reviewer/looking-for.html', 'اقرأ قسم Complexity. ما معنى too complex عندهم؟', 'Read the part Complexity. What does too complex mean for them?')
  ],
  challenge: B('قِس البحث في قائمة وفي set على حاسوبك (اسأل مساعداً برمجياً عن الأمر إن لزم). اكتب النتيجة في ثلاث جمل، وفيها كيف قست.', 'Measure a search in a list and in a set on your computer (ask a coding assistant for the command if you need it). Write the result in three sentences, and say how you measured.'),
  quiz: [
    Q(B('الدالة O(n²)، وتضاعفت البيانات مرتين. الوقت:', 'The function is O(n²), and the data doubles. The time is:'), [B('أربعة أضعاف', 'four times as long'), B('الوقت نفسه تماماً، لأن الكود لم يتغير', 'the same, because the code did not change'), B('ضعفان', 'twice as long'), B('نصف الوقت', 'half as long')], B('2 × 2 = 4: الوقت ينمو مع مربع حجم البيانات.', '2 × 2 = 4: the time grows with the square of the data.')),
    Q(B('زر undo يحتاج إلى:', 'An undo button needs:'), ['a stack', 'a queue', 'a set', 'a heap'], B('آخر ما فعلته هو أول ما تتراجع عنه: last in, first out.', 'The last thing you did is the first to go back: last in, first out.')),
    Q(B('The page is ___ fast as before.', 'The page is ___ fast as before.'), ['as', 'more', 'so than', 'than'], B('as fast as: السرعة نفسها، والجزآن معاً دائماً.', 'as fast as means the same speed, and the two parts go together.')),
    Q(B('We check the price for every ___ .', 'We check the price for every ___ .'), ['item', 'items', 'of items', 'the items'], B('بعد every يأتي اسم مفرد، ولو كان العدد كبيراً.', 'After every we use a singular noun, even for a big number.')),
    Q(B('أيّ ملاحظة أداء أقوى؟', 'Which performance comment is the strongest?'), ['With 10,000 rows this took 4 seconds on my laptop.', 'I feel that this code is very slow and really heavy.', 'Slow!', 'Make it faster.'], B('فيها رقم، وحجم البيانات، والجهاز الذي قست عليه.', 'It has a number, the size of the data and where you measured it.')),
    Q(B('لم تقس بعد، لكنك تشك. تقول:', 'You did not measure it, but you think it is slow. You say:'), ["I haven't measured it, but this might be slow.", 'This is certainly the slowest code in our project.', 'It must take 10 seconds.', 'I measured it in my head.'], B('might صادقة: تقول إنه احتمال ولم يُقَس بعد.', 'might is honest: it is possible, and nobody has measured it.')),
    T(B('أكمل بكلمة واحدة: It is ___ as fast as the old one. (مرتين)', 'Complete with one word: It is ___ as fast as the old one. (two times)'), ['twice'], B('كلمة twice تعني مرتين، وتأتي قبل as fast as.', 'twice means two times, and it goes before as fast as.')),
    T(B('أكمل بكلمة واحدة: It gets slower ___ the list grows. (كلما)', 'Complete with one word: It gets slower ___ the list grows. (at the same time)'), ['as', 'when'], B('as هنا تربط تغيّرين يحدثان معاً: الحجم والوقت.', 'Here as joins two changes that happen together: size and time.')),
    O(B('رتّب من الأبطأ نمواً إلى الأسرع نمواً:', 'Order these from the slowest growth to the fastest growth:'), ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], B('ثابت أولاً، ثم لوغاريتمي، ثم خطي، ثم تربيعي.', 'Constant, logarithmic, linear, and then quadratic.'))
  ]
};
