const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('أخطاء تكشفها المراجعة', 'Bugs that a review can catch'),
  goal: B('تسمّي الأخطاء الشائعة باسمها، وتشرح كيف قد تحدث، وتقول ما كان يمكن أن يحدث بـ would have و could have.', 'Call common bugs by their names, explain how they can happen, and say what could have happened with would have and could have.'),
  learn: [
    L(B('قيمة فارغة، وخطأ بواحد', 'An empty value, and a mistake by one'),
      B("- **null pointer**: الكود يستخدم قيمة غير موجودة. ستراها هكذا:\n  - JavaScript: `Cannot read properties of null`\n  - Python: `'NoneType' object has no attribute 'name'`\n- **off-by-one**: عدّ ناقص أو زائد بواحد: القائمة من ثلاثة عناصر آخر مكان فيها هو 2، لا 3.\n\nفي المراجعة:\n- **What happens if** user is null here?\n- **I think this is off by one**: the last item is never read.", "- **null pointer**: the code uses a value that does not exist. You will see it like this:\n  - JavaScript: `Cannot read properties of null`\n  - Python: `'NoneType' object has no attribute 'name'`\n- **off-by-one**: counting one too many or one too few: in a list of three items, the last place is 2, and not 3.\n\nIn a review:\n- **What happens if** user is null here?\n- **I think this is off by one**: the last item is never read."),
      'What happens if the user has no address? This line may crash.',
      B('off-by-one بشرطتين قبل الاسم: an off-by-one error. وبلا شرطات بعد be: It is off by one.', 'Use hyphens before a noun: an off-by-one error. Use no hyphens after be: It is off by one.')),
    L(B('اثنان في وقت واحد', 'Two at the same time'),
      B("- **race condition**: النتيجة تعتمد على من يصل أولاً: شخصان يحجزان آخر مقعد في اللحظة نفسها.\n- **deadlock**: كل واحد ينتظر الآخر، فلا يتحرك أحد.\n\nفي المراجعة:\n- **If two users** click **at the same time**, both **may** get the last seat.\n- A waits for B, and B waits for A, **so neither can finish**.\n\n**neither** = لا هذا ولا ذاك، وفعلها مفرد. و **both** = الاثنان.", "- **race condition**: the result depends on who comes first: two people book the last seat at the same moment.\n- **deadlock**: each one waits for the other, so nobody moves.\n\nIn a review:\n- **If two users** click **at the same time**, both **may** get the last seat.\n- A waits for B, and B waits for A, **so neither can finish**.\n\n**neither** = not one and not the other, with a singular verb. **both** = the two of them."),
      'If two users click at the same time, both may get the last seat.',
      B('race هنا سباق، لا عِرق. و condition حالة، لا شرط.', 'Here race is a competition to be first, and condition means a situation.')),
    L(B('الذاكرة والأرقام الكبيرة', 'Memory and big numbers'),
      B("- **memory leak**: البرنامج يحجز ذاكرة ولا يعيدها، فيكبر يوماً بعد يوم.\n- **garbage collection**: اللغة تنظف وحدها ما لم يعد مستخدماً.\n- **overflow**: رقم أكبر من المكان المخصص له.\n- **stack overflow**: دالة تنادي نفسها بلا نهاية. في Python: `maximum recursion depth exceeded`\n\n- The list **keeps growing**, because nothing removes old items.\n- **It never stops**, because there is no exit condition.\n\n**keep + ing**: يستمر في.", "- **memory leak**: the program takes memory and never gives it back, so it grows day after day.\n- **garbage collection**: the language cleans up what nobody uses.\n- **overflow**: a number is too big for its place.\n- **stack overflow**: a function calls itself with no end. In Python: `maximum recursion depth exceeded`\n\n- The list **keeps growing**, because nothing removes old items.\n- **It never stops**, because there is no exit condition.\n\n**keep + ing**: go on doing something."),
      'The memory keeps growing, because nothing removes the old items.',
      B('Stack Overflow اسم موقع أيضاً، سُمّي على اسم الخطأ.', 'Stack Overflow is also the name of a website. The site took its name from the bug.')),
    L(B('متى يظهر الخطأ؟', 'When does the error appear?'),
      B("- **at compile time**: قبل التشغيل، عندما يُترجم الكود: خطأ في الكتابة أو في النوع.\n- **at runtime**: أثناء التشغيل: ملف غير موجود، أو قيمة فارغة.\n- **in production**: عند المستخدمين الحقيقيين. وهو أغلاها.\n\n- TypeScript **catches** this **at compile time**.\n- This **only fails at runtime**, when the file is missing.\n- **Could we catch this earlier?**", "- **at compile time**: before it runs, when the code is translated: a spelling or a type error.\n- **at runtime**: while it runs: a missing file, or an empty value.\n- **in production**: with real users. This is the most expensive one.\n\n- TypeScript **catches** this **at compile time**.\n- This **only fails at runtime**, when the file is missing.\n- **Could we catch this earlier?**"),
      'This only fails at runtime, when the file is missing. Could we catch it earlier?',
      B('catch a bug: تكتشفه. و fix a bug: تصلحه. المراجعة تكتشف، والكاتب يصلح.', 'To catch a bug is to find it. To fix a bug is to correct it. The review catches it, and the author fixes it.')),
    L(B('ما كان يمكن أن يحدث', 'What could have happened'),
      B("الخطأ **لم يحدث**، أو حدث وانتهى، ونتخيل الماضي بشكل آخر:\n\n**If** + had + ثالث، **would have** + ثالث:\n- If we **had merged** this, users **would have lost** their data.\n- If we **had tested** it, we **would have found** the bug.\n\n**could have** + ثالث: كان ممكناً:\n- This **could have deleted** all the orders. Good catch!\n\n- ✗ could **of** / would **of**\n- ✓ could **have** / could**'ve**", "The bug **did not happen**, or it is over, and we imagine a different past:\n\n**If** + had + third form, **would have** + third form:\n- If we **had merged** this, users **would have lost** their data.\n- If we **had tested** it, we **would have found** the bug.\n\n**could have** + third form: it was possible:\n- This **could have deleted** all the orders. Good catch!\n\n- ✗ could **of** / would **of**\n- ✓ could **have** / could**'ve**"),
      'If we had merged this, users would have lost their data.',
      B("'ve في could've تُسمع مثل of، ولذلك يكتبها كثيرون خطأً.", "The 've in could've sounds like of, and this is why many people write it wrong."))
  ],
  practice: [
    P('سمِّ الخطأ: حسابان يسحبان آخر 100 في اللحظة نفسها / الحلقة تتوقف قبل آخر عنصر / الذاكرة تكبر كل يوم / كل خدمة تنتظر الأخرى', 'Give the name of the bug: two withdrawals take the last $100 at the same moment / the loop stops before the last item / the memory grows every day / each service waits for the other',
      'race condition / off-by-one / memory leak / deadlock', 'race condition / off-by-one / memory leak / deadlock'),
    P('أكمل: If we ___ (check) the date, the report ___ (be) correct. / This ___ (could, delete) everything!', 'Complete: If we ___ (check) the date, the report ___ (be) correct. / This ___ (could, delete) everything!',
      'had checked, would have been / could have deleted', 'had checked, would have been / could have deleted'),
    P('compile time أم runtime؟ قوس ناقص في لغة تُترجم أولاً / ملف حذفه المستخدم / كلمة مرور خاطئة لقاعدة البيانات', 'Compile time or runtime? a missing bracket in a compiled language / a file that the user deleted / a wrong database password',
      'compile time / runtime / runtime', 'compile time / runtime / runtime'),
    P('راجع هذا الكود واكتب ملاحظة: `for i in range(1, len(rows)): print(rows[i])`', 'Review this code and write a comment: `for i in range(1, len(rows)): print(rows[i])`',
      "مثل: Question: is it on purpose that this starts at 1? The first row is never printed. If not, it's off by one.", "Like: Question: is it on purpose that this starts at 1? The first row is never printed. If not, it's off by one."),
    P('أصلح: You could of told me. / If we would have tested it, we had found the bug. / The list keeps to grow.', 'Correct these: You could of told me. / If we would have tested it, we had found the bug. / The list keeps to grow.',
      'You could have told me. / If we had tested it, we would have found the bug. / The list keeps growing.', 'You could have told me. / If we had tested it, we would have found the bug. / The list keeps growing.'),
    P('تذكّر خطأً أوشك أن يحدث في حياتك أو عملك. اكتب جملتين: If I had …، و It could have …', 'Remember something that almost went wrong in your life or work. Write two sentences: If I had …, and It could have …',
      'مثل: If I had sent that email, the client would have seen our notes. It could have cost us the project.', 'Like: If I had sent that email, the client would have seen our notes. It could have cost us the project.')
  ],
  code: [
    { u: B('خطأ محتمل', 'A possible bug'), p: 'Blocking: what happens if ___?\nThis may ___, because ___.\nCould we ___?' },
    { u: B('ماضٍ لم يحدث', 'A past that did not happen'), p: 'If we had ___, ___ would have ___.\nThis could have ___.' }
  ],
  words: [
    W('null pointer', 'استعمال قيمة غير موجودة', 'when code uses a value that does not exist', 'The crash was a null pointer.'),
    W('off-by-one', 'خطأ في العد بواحد', 'counting one too many or one too few', 'It is an off-by-one error.'),
    W('race condition', 'نتيجة تعتمد على من يصل أولاً', 'when the result depends on who comes first', 'Two clicks can cause a race condition.'),
    W('deadlock', 'كل طرف ينتظر الآخر', 'when each part waits for the other', 'The two jobs are in a deadlock.'),
    W('memory leak', 'تسرّب الذاكرة', 'memory that a program never gives back', 'The app has a memory leak.'),
    W('overflow', 'رقم أكبر من مكانه', 'when a number is too big for its place', 'A very big total can cause an overflow.'),
    W('garbage collection', 'تنظيف الذاكرة آلياً', 'cleaning memory that nobody uses', 'Python has garbage collection.'),
    W('runtime', 'وقت التشغيل', 'the time when a program is running', 'The error appears at runtime.')
  ],
  drills: [
    FIX('This could of deleted all the orders.', ['This could have deleted all the orders.', "This could've deleted all the orders."], [B('of ليست فعلاً. ما الكلمة التي تُنطق مثلها؟', 'of is not a verb. Which word sounds like it?')]),
    FIX('If we would have tested it, we would have found the bug.', ['If we had tested it, we would have found the bug.', "If we'd tested it, we would have found the bug.", "If we had tested it, we'd have found the bug."], [B('النصف الذي فيه if يأخذ had.', 'The half with if takes had.')]),
    WRITE('اسأل بالإنجليزية: ماذا يحدث إذا كانت القائمة فارغة؟ ابدأ بـ What happens if واستخدم the list.', 'Ask about an edge case: the list has no items. Start with What happens if, and use the list and empty.', ['What happens if the list is empty?'],
      [B('بعد if: الفاعل، ثم is، ثم empty.', 'After if: the subject, then is, and then empty.')]),
    SAY('If two users click at the same time, both may get the last seat.'),
    FREE("اكتب ملاحظة عن خطأ لم يصل إلى المستخدمين في 3 جمل أو أكثر: What happens if، و If we had merged this، و would have أو could have.", 'Write about a bug that did not reach the users, in 3 sentences or more: What happens if, If we had merged this, and would have or could have.',
      'Blocking: what happens if the list is empty? This line deletes every order. If we had merged this, clients would have lost their data.',
      [SENT(3), RU('\\bwhat happens if\\b[^.!?]*\\?', '`What happens if … ?`', '`What happens if … ?`'), RU("\\bif we('d| had) (merged|released|shipped|deployed|published) (this|it)\\b", '`If we had merged this`', '`If we had merged this`'), RU("\\b(would|could)( have|'ve) \\w+", '`would have` أو `could have`', '`would have` or `could have`'), RU('\\b(would|could|should) of\\b', 'بلا `could of`', 'no `could of`', { not: 1 })],
      ['What happens if the list is empty? If we had merged this, clients would of lost their data. It is bad.', 'What happens if the list is empty? If we merged this, clients would lose data. It is bad.'],
      [B('القالبان في قسم الكود يكفيان.', 'The two patterns in the code section are enough.')])
  ],
  read: [
    R('Perfect English Grammar — The third conditional', 'https://www.perfect-english-grammar.com/third-conditional.html', 'اقرأ الشكل، ثم خمسة أمثلة.', 'Read the form, and then five examples.'),
    R('Python docs — Glossary', 'https://docs.python.org/3/glossary.html', 'ابحث عن garbage collection، واقرأ الجملة الأولى.', 'Look up garbage collection, and read the first sentence.'),
    R('Google — What to look for in a code review', 'https://google.github.io/eng-practices/review/reviewer/looking-for.html', 'اقرأ قسم Functionality: ما الأخطاء التي يصعب رؤيتها بالتشغيل؟', 'Read the part Functionality: which bugs are hard to see when you run the code?')
  ],
  challenge: B('خذ دالة من كود لك فيها حلقة. اسأل عنها ستة أسئلة What happens if (فارغة، وعنصر واحد، وnull، ورقم سالب، ونقرتان معاً، وملف ناقص).', 'Take a function of yours that has a loop. Ask six What happens if questions about it (empty, one item, null, a negative number, two clicks together, a missing file).'),
  quiz: [
    Q(B("'NoneType' object has no attribute 'name'. السبب:", "'NoneType' object has no attribute 'name'. The reason:"), [B('القيمة غير موجودة', 'the value does not exist'), B('الاسم طويل جداً ولا يتسع له المكان', 'the name is too long for its place'), B('الملف كبير', 'the file is big'), B('الذاكرة ممتلئة', 'the memory is full')], B('الكود يطلب name من None، أي من قيمة غير موجودة.', 'The code asks None for its name, and None is nothing.')),
    Q(B('عميلان يشتريان آخر قطعة في اللحظة نفسها، والمتجر يبيعها مرتين:', 'Two clients buy the last item at the same moment, and the shop sells it two times:'), ['a race condition', 'a memory leak', 'an off-by-one error', 'dead code'], B('النتيجة تعتمد على ترتيب الوصول، ولم يحمِ الكود ذلك.', 'The result depends on who comes first, and the code did not protect it.')),
    Q(B('The memory keeps ___ .', 'The memory keeps ___ .'), ['growing', 'to grow', 'grow', 'grown'], B('بعد keep التي معناها يستمر يأتي الفعل بـ ing.', 'After keep, when it means go on, the verb takes ing.')),
    Q(B('If you had asked me, I ___ you.', 'If you had asked me, I ___ you.'), ['would have helped', 'would helped', 'had helped', 'will have help'], B('ماضٍ لم يحدث: would have ثم التصريف الثالث.', 'A past that did not happen: would have and the third form.')),
    Q(B('A waits for B, and B waits for A. إذن:', 'A waits for B, and B waits for A. So:'), ['Neither can finish.', 'Both can finish at the same time.', 'Either finish.', 'None of them are finish.'], B('هذا deadlock، و neither تعني لا هذا ولا ذاك.', 'It is a deadlock, and neither means not one and not the other.')),
    Q(B('خطأ يظهر فقط عندما يعمل البرنامج ولا يجد الملف:', 'An error that appears only when the program runs and finds no file:'), ['a runtime error', 'a compile time error', 'a nitpick', 'a design pattern'], B('المترجم لا يعرف مسبقاً هل سيكون الملف موجوداً.', 'Before it runs, nobody can know if the file will be there.')),
    T(B('أكمل بكلمة واحدة: That could ___ been a big problem.', 'Complete with one word: That could ___ been a big problem.'), ['have'], B('could have been، وليس could of أبداً في الكتابة.', 'We write could have been, and never could of.')),
    T(B('أكمل بكلمة واحدة: The loop misses the last item. It is off by ___.', 'Complete with one word: The loop misses the last item. It is off by ___.'), ['one'], B('off by one: العدّ أقل أو أكثر من الصحيح بواحد.', 'off by one: the count is one more or one less than it should be.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['If we', 'had merged this,', 'users', 'would have', 'lost their data.'], B('if مع had أولاً، ثم would have مع التصريف الثالث.', 'First if with had, and then would have with the third form.'))
  ]
};
