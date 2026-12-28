const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('رسائل الأخطاء بعمق: من الرسالة إلى السبب', 'Error messages in depth: from the message to the cause'),
  goal: B('تقرأ traceback من آخره، وتشرح أي خطأ في ثلاث جمل: ماذا حدث، ولماذا، وكيف أصلحته.', 'Read a traceback from the end, and explain any error in three sentences: what happened, why, and how you fixed it.'),
  learn: [
    L(B('اقرأ الـ traceback من آخره', 'Read a traceback from the end'),
      B('بايثون يطبع الطريق إلى الخطأ. ابدأ من **آخر سطر**:\n1. **نوع الخطأ** قبل النقطتين: `KeyError`\n2. **التفصيل** بعدهما: `\'email\'`\n3. ثم اصعد إلى أقرب سطر من **ملفك أنت**: `line 7`\n\nنقول: The error is on line 7 of app.py. / It is a KeyError.', 'Python prints the way to the error. Start from the **last line**:\n1. the **kind of error**, before the colon: `KeyError`\n2. the **detail**, after it: `\'email\'`\n3. then go up to the nearest line in **your own file**: `line 7`\n\nWe say: The error is on line 7 of app.py. / It is a KeyError.'),
      'Traceback (most recent call last):\n  File "app.py", line 7, in <module>\n    print(user["email"])\nKeyError: \'email\'',
      B('العبارة most recent call last معناها أن آخر استدعاء في الأسفل، ولذلك نبدأ من الأسفل.', 'The words "most recent call last" say that the newest call is at the bottom. That is why we start there.')),
    L(B('expected … got …', 'expected … got …'),
      B('كثير من الرسائل تقارن بين ما انتظره البرنامج وما وصل إليه:\n- **expected** 2 arguments, **got** 3: انتظر 2 ووصل 3\n- **must be** str, **not** int: يجب أن يكون نصاً\n- **invalid literal** for int(): القيمة لا تصلح عدداً\n- list index **out of range**: الموضع خارج القائمة\n- name \'x\' is **not defined**: الاسم غير معروف هنا', 'Many messages compare what the program wanted with what it received:\n- **expected** 2 arguments, **got** 3\n- **must be** str, **not** int: it has to be text\n- **invalid literal** for int(): this value cannot become a number\n- list index **out of range**: the list has no item at that place\n- name \'x\' is **not defined**: the name is not known here'),
      'TypeError: can only concatenate str (not "int") to str\n= you can join text only with text, not with a number',
      B('ما بعد got أو not هو ما أرسلته أنت، وهو غالباً مكان الإصلاح.', 'The part after got or not is what you sent. That is usually the thing to fix.')),
    L(B('because و because of و so', 'because, because of, so'),
      B('- **because** + جملة: It failed **because** the file **was** empty.\n- **because of** + اسم: It failed **because of** an empty file.\n- **so** + نتيجة: The file was empty, **so** the script failed.\n\nوللسؤال: **Why did it fail?** / What\'s the **cause**?', '- **because** + a full sentence: It failed **because** the file **was** empty.\n- **because of** + a noun: It failed **because of** an empty file.\n- **so** + the result: The file was empty, **so** the script failed.\n\nTo ask: **Why did it fail?** / What\'s the **cause**?'),
      'The list was empty, so there was no first item.\nThe test failed because of a typo.',
      B('"because of the file was empty" خطأ: بعد because of اسم فقط، من دون فعل.', '"because of the file was empty" is wrong. After because of comes only a noun, with no verb.')),
    L(B('ثلاث جمل تشرح أي خطأ', 'Three sentences for any error'),
      B('1. **This happens when** ___. القاعدة العامة، بالمضارع.\n2. **In my case,** ___. ما حدث عندك، بالماضي.\n3. **I fixed it by** ___**ing** ___. الحل، والفعل بعد by ينتهي بـ ing.\n\nبهذا القالب تكتب ملاحظة لنفسك، أو سؤالاً، أو رداً لزميل.', '1. **This happens when** ___. The general rule, in the present.\n2. **In my case,** ___. What happened to you, in the past.\n3. **I fixed it by** ___**ing** ___. The fix. The verb after by ends in ing.\n\nUse this pattern for a note, a question or an answer to a colleague.'),
      'KeyError: this happens when a key does not exist in a dictionary.\nIn my case, one user had no email.\nI fixed it by checking the key first.',
      B('"I fixed it by change" خطأ شائع. قل: by changing.', '"I fixed it by change" is a common mistake. Say: by changing.')),
    L(B('أفعال التصحيح', 'Verbs for finding a bug'),
      B('- **debug** the code: تبحث عن الخطأ وتصلحه\n- **set a breakpoint**: توقف الكود عند سطر لترى القيم\n- **step through** the code: تمشي سطراً سطراً\n- **reproduce** the error: تجعله يحدث مرة ثانية\n- **handle** the error: تتعامل معه في الكود كي لا يتوقف البرنامج', '- **debug** the code: find the bug and fix it\n- **set a breakpoint**: stop the code at a line to see the values\n- **step through** the code: run it line by line\n- **reproduce** the error: make it happen again\n- **handle** the error: deal with it in the code, so the program does not stop'),
      "I set a breakpoint on line 12 and stepped through the loop.\nI can't reproduce the error on my computer.",
      B('error هو ما تراه، و bug هو العيب في الكود الذي سبّبه.', 'An error is what you see. A bug is the mistake in the code that made it.'))
  ],
  practice: [
    P('اقرأ هذا الخطأ وأجب: ما نوعه؟ في أي ملف وسطر؟ ما القيمة التي سببته؟ `File "bill.py", line 12, in total` ثم `ValueError: invalid literal for int() with base 10: \'12a\'`', 'Read this error and answer: what kind is it, in which file and line, and which value caused it? `File "bill.py", line 12, in total`, then `ValueError: invalid literal for int() with base 10: \'12a\'`',
      "It is a ValueError. It is in bill.py on line 12. The value is '12a'. It has a letter, so it cannot become a number.", "It is a ValueError. It is in bill.py on line 12. The value is '12a'. It has a letter, so it cannot become a number."),
    P('اشرح كل رسالة بجملة بسيطة: `list index out of range` / `expected 2 arguments, got 3` / `name \'totl\' is not defined`', 'Explain each message with one simple sentence: `list index out of range` / `expected 2 arguments, got 3` / `name \'totl\' is not defined`',
      "The list has no item at that place. / I sent three values, but the function takes two. / The name totl doesn't exist; it is probably a typo.", "The list has no item at that place. / I sent three values, but the function takes two. / The name totl doesn't exist; it is probably a typo."),
    P('أكمل بـ because أو because of أو so: It failed ___ a typo. / It failed ___ the key was wrong. / The key was wrong, ___ it failed.', 'Complete with because, because of or so: It failed ___ a typo. / It failed ___ the key was wrong. / The key was wrong, ___ it failed.',
      'because of / because / so', 'because of / because / so'),
    P('سبّب 3 أخطاء بيدك في مشغل بايثون في الموقع: `print(x)` و `[1, 2][5]` و `int("abc")`. انسخ آخر سطر من كل خطأ واشرحه بالجمل الثلاث.', 'Cause 3 errors on purpose in the Python runner on this site: `print(x)`, `[1, 2][5]` and `int("abc")`. Copy the last line of each one and explain it with the three sentences.',
      'سترى NameError ثم IndexError ثم ValueError. لكل واحد: This happens when … In my case, … I fixed it by …ing', 'You see NameError, IndexError and ValueError. For each one: This happens when … In my case, … I fixed it by …ing'),
    P('صحّح: I fixed it by add a check. / It failed because of the file was missing. / In my case, I forget the colon yesterday.', 'Correct: I fixed it by add a check. / It failed because of the file was missing. / In my case, I forget the colon yesterday.',
      'by adding a check / because the file was missing / I forgot the colon yesterday', 'by adding a check / because the file was missing / I forgot the colon yesterday'),
    P('اشرح خطأ واحداً بصوتك في 40 ثانية من دون ورقة: القاعدة، ثم ما حدث عندك، ثم الحل.', 'Explain one error aloud in 40 seconds without paper: the rule, what happened to you, and the fix.',
      'في التسجيل: This happens when، ثم In my case، ثم I fixed it by.', 'The recording has This happens when, In my case and I fixed it by.')
  ],
  code: [
    { u: B('اشرح أي خطأ', 'Explain any error'), p: '___Error: this happens when ___.\nIn my case, ___.\nI fixed it by ___ing ___.' },
    { u: B('اطلب مساعدة في خطأ', 'Ask for help with an error'), p: 'I get this error on line ___: ___\nI expected ___, but I got ___.\nI already tried ___ing ___.' }
  ],
  words: [
    W('traceback', 'مسار الخطأ الذي يطبعه بايثون', 'the lines Python prints to show the way to an error', 'Read the last line of the traceback first.'),
    W('exception', 'خطأ يحدث أثناء التشغيل', 'an error that happens when the code runs', 'The code raised an exception.'),
    W('syntax error', 'خطأ في كتابة الكود', 'a mistake in how the code is written', 'A missing colon gives a syntax error.'),
    W('out of range', 'خارج الحدود المسموحة', 'outside the numbers that are possible', 'The index is out of range.'),
    W('cause', 'سبب', 'the reason why something happened', 'We found the cause of the crash.'),
    W('typo', 'خطأ في الكتابة', 'a small mistake in typing', 'There is a typo in the variable name.'),
    W('debug', 'يبحث عن الخطأ ويصلحه', 'to find and fix a bug', 'I debugged the script for an hour.'),
    W('breakpoint', 'نقطة يتوقف عندها الكود', 'a line where the code stops so that you can look', 'Set a breakpoint on line 12.')
  ],
  drills: [
    FIX('I fixed it by change the name.', ['I fixed it by changing the name.'], [B('ما شكل الفعل بعد by؟', 'Which form of the verb comes after by?')]),
    FIX('The script failed because of the file was empty.', ['The script failed because the file was empty.'], [B('بعد because of اسم فقط. وهنا جملة كاملة.', 'Only a noun can follow because of. Here you have a full sentence.')], { spot: [SP('because of (an|the) empty file', 'معنى صحيح. لكن غيّر أقل ما يمكن: احذف كلمة واحدة.', 'The meaning is right, but change as little as possible: remove one word.')] }),
    WRITE('اشرح الرسالة `expected 2 arguments, got 3` لزميل: الدالة تأخذ قيمتين، لكنني أرسلت ثلاثاً. ابدأ بـ The function takes واستخدم values و but و sent.', 'Explain `expected 2 arguments, got 3` to a colleague. Start with The function takes, and use values, but and sent.',
      ['The function takes two values, but I sent three.', 'The function takes two values but I sent three.', 'The function takes two values, but I sent three values.', 'The function takes 2 values, but I sent 3.', 'The function takes 2 values but I sent 3.'],
      [B('جزآن: ما تأخذه الدالة، ثم ما أرسلته أنت بالماضي.', 'Two parts: what the function takes, and then what you sent, in the past.')]),
    SAY('The list index is out of range.'),
    FREE('اشرح خطأ `IndexError: list index out of range` بالجمل الثلاث: This happens when، ثم In my case، ثم I fixed it by مع فعل بـ ing.', 'Explain `IndexError: list index out of range` with the three sentences: This happens when, In my case, and I fixed it by with an ing verb.',
      'This happens when the list has no item at that index.\nIn my case, the list was empty.\nI fixed it by checking the length first.',
      [SENT(3), RU('\\bthis happens when\\b', 'فيها `This happens when`', 'It has `This happens when`'), RU('\\bin my case,', '`In my case` وبعدها فاصلة', '`In my case` with a comma after it'), RU('\\b(fixed|solved) it by \\w+ing\\b', '`I fixed it by` ثم فعل بـ ing', '`I fixed it by` and a verb with ing'), RU('\\b(index|list|item)\\b', 'تتحدث عن القائمة أو الموضع', 'It talks about the list, the item or the index')],
      ['This happens when the list is short. In my case, the list was empty. I fixed it by check the length.', 'The list was empty. I fixed it by checking the length first. It works now.', 'This happens when you make a mistake. In my case, I made a mistake. I fixed it by changing the code.'],
      [B('القالب الأول في قسم الكود هو الجمل الثلاث.', 'The first pattern in the code section has the three sentences.')])
  ],
  read: [
    R('Python Tutorial — Errors and exceptions', 'https://docs.python.org/3/tutorial/errors.html', 'اقرأ أول قسمين فقط، واكتب اسم كل خطأ ومعناه.', 'Read only the first two sections, and write the name and the meaning of each error.'),
    R('MDN — JavaScript error reference', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors', 'افتح خطأ واحداً، واقرأ الجزء الذي عنوانه What went wrong?', 'Open one error and read the part called What went wrong?'),
    R('Stack Overflow — Minimal, reproducible example', 'https://stackoverflow.com/help/minimal-reproducible-example', 'اعمل skim، واكتب بكلماتك: ماذا تضع في سؤالك؟', 'Skim the page and write in your own words what to put in a question.')
  ],
  challenge: B('ابدأ «دفتر أخطاء» بالإنجليزية: كل خطأ تراه تكتب عنه الجمل الثلاث. أضف 3 أخطاء هذا الأسبوع.', 'Start an "error notebook" in English: write the three sentences for every error that you see. Add 3 errors this week.'),
  quiz: [
    Q(B('من أين تبدأ قراءة traceback في بايثون؟', 'Where do you start to read a Python traceback?'), [B('من آخر سطر', 'at the last line'), B('من أول سطر', 'at the first line'), B('من منتصفه', 'in the middle'), B('من أطول سطر', 'at the longest line')], B('آخر سطر فيه نوع الخطأ وتفصيله، ثم تصعد إلى السطر الذي في ملفك.', 'The last line has the kind of error and the detail. Then you go up to the line in your file.')),
    Q(B('`TypeError: expected str, got int`. ماذا أرسلت؟', '`TypeError: expected str, got int`. What did you send?'), [B('عدداً، والمطلوب نص', 'a number, but it wants text'), B('نصاً، والمطلوب عدد', 'text, but it wants a number'), B('قيمتين، والمطلوب واحدة', 'two values, but it wants one'), B('لم أرسل أي قيمة', 'I did not send any value')], B('ما بعد expected هو المطلوب، وما بعد got هو ما وصل.', 'After expected is what it wants, and after got is what it received.')),
    Q(B("`NameError: name 'pirce' is not defined`. ما السبب الأرجح؟", "`NameError: name 'pirce' is not defined`. What is the most likely cause?"), [B('خطأ في كتابة الاسم', 'a typo in the name'), B('السعر كبير جداً', 'the price is too big'), B('الملف غير موجود', 'the file does not exist'), B('الإنترنت بطيء', 'the internet is slow')], B('الاسم pirce غير معروف لأن الصحيح price: حرفان مقلوبان.', 'The name pirce is not known because the right name is price: two letters changed places.')),
    Q(B('اختر الجملة الصحيحة:', 'Choose the correct sentence:'), ['It failed because the key was wrong.', 'It failed because of the key was wrong.', 'It failed so the key was wrong.', 'It failed because was wrong the key.'], B('بعد because جملة كاملة فيها فاعل وفعل: the key was wrong.', 'After because comes a full sentence with a subject and a verb: the key was wrong.')),
    Q(B('قال زميلك: I can\'t reproduce the error. ماذا يعني؟', "A colleague says: I can't reproduce the error. What does it mean?"), [B('لا يحدث الخطأ عنده', 'the error does not happen for them'), B('لا يستطيع إصلاح الخطأ', 'they are not able to fix the error'), B('لا يفهم رسالة الخطأ', 'they do not understand the message'), B('لا يريد أن يعمل عليه', 'they do not want to work on it')], B('reproduce يعني أن تجعل الخطأ يحدث مرة ثانية. أرسل له الخطوات.', 'To reproduce is to make the error happen again. Send your colleague the steps.')),
    Q(B('أيّ جملة تشرح القاعدة العامة للخطأ؟', 'Which sentence explains the general rule of an error?'), ['This happens when a key is missing.', 'In my case, I forgot the key.', 'I fixed it by adding the key.', 'I got it yesterday at noon.'], B('This happens when مع المضارع للقاعدة، و In my case لما حدث عندك.', 'This happens when, in the present, is for the rule. In my case is for what happened to you.')),
    T(B('أكمل بكلمة واحدة: I fixed it by ___ the file name. استخدم change.', 'Complete with one word: I fixed it by ___ the file name. Use change.'), ['changing'], B('بعد by يأخذ الفعل ing، ويسقط حرف e: changing.', 'After by the verb takes ing, and the e goes: changing.')),
    T(B('أكمل بكلمة واحدة: The disk was full, ___ the backup failed.', 'Complete with one word: The disk was full, ___ the backup failed.'), ['so'], B('السبب أولاً ثم النتيجة، فنربط بينهما بكلمة so.', 'The cause comes first and then the result, so we join them with so.')),
    O(B('رتّب شرح الخطأ:', 'Put the explanation of the error in order:'), ['KeyError: this happens when a key does not exist.', 'In my case, one user had no email.', 'I fixed it by checking the key first.'], B('القاعدة العامة، ثم ما حدث عندك، ثم الحل.', 'The general rule, what happened to you, and then the fix.'))
  ]
};
