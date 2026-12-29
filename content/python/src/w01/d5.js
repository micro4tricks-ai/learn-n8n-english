// Python week 1, day 5 — VS Code, comments, reading a traceback, the four first errors, finding a mistake.
// Checked 2026-12-29: code.visualstudio.com/docs/python/python-tutorial, docs.python.org/3/tutorial/errors.html, PEP 8.
// Error texts were copied from Python 3.14.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('VS Code والتعليقات وقراءة الخطأ', 'VS Code, comments and reading an error'),
  goal: B('تكتب في VS Code براحة، وتكتب تعليقات مفيدة، وتقرأ رسالة الخطأ فتعرف السطر والسبب، وتبحث عن الخطأ بخطوات بدل التخمين.',
    'Work comfortably in VS Code, write useful comments, read an error message to find the line and the reason, and look for a mistake in steps instead of guessing.'),
  learn: [
    L(B('VS Code: ثلاث قطع تعمل معاً', 'VS Code: three pieces that work together'),
      B('**VS Code** هو المحرر الذي تكتب فيه، و**إضافة Python** من Microsoft تجعله يفهم اللغة ويلوّنها ويشغّلها، و**بايثون** نفسها هي التي تنفّذ. الإضافة لا تأتي ببايثون معها، ولهذا ثبّتّها في اليوم الأول.\n\nالخطوات: ثبّت VS Code من `code.visualstudio.com`، وافتح Extensions وابحث عن `Python` وثبّت إضافة Microsoft. ثم `File` > `Open Folder` وافتح مجلد `python-journey` كاملاً وليس ملفاً واحداً. أنشئ ملفاً ينتهي بـ `.py`، ثم اضغط زر ▶ في أعلى اليمين، فيظهر الخرج في الطرفية أسفل الشاشة.',
        '**VS Code** is the editor you write in, the **Python extension** by Microsoft makes it understand, colour and run the language, and **Python** itself does the running. The extension does not bring Python with it, which is why you installed it on day one.\n\nThe steps: install VS Code from `code.visualstudio.com`, open Extensions, search for `Python` and install the one by Microsoft. Then `File` > `Open Folder` and open the whole `python-journey` folder, not a single file. Make a file that ends in `.py` and press the ▶ button at the top right; the output shows in the terminal at the bottom.'),
      `Ctrl+S          save the file
Ctrl+/          turn the lines into comments, or back
Ctrl+\`          open or close the terminal
Ctrl+Shift+P    search every command, for example: Python: Select Interpreter
Shift+Alt+F     format the file (needs a formatter extension)`,
      B('النقطة التي تظهر بجانب اسم الملف تعني أنه غير محفوظ، وعندها يعمل الإصدار القديم من كودك. وإذا ثبّتّ بايثون وVS Code مفتوح فأغلقه وافتحه ليجدها.',
        'A dot beside the file name means it is not saved, so the old version of your code may be what runs. If you installed Python while VS Code was open, close it and open it again so it finds Python.'), { show: 1, lang: 'text' }),
    L(B('التعليق يشرح «لماذا»', 'A comment explains why'),
      B('تتجاهل بايثون كل ما بعد `#` إلى آخر السطر. التعليق الجيد يقول ما لا يقوله الكود: سبب رقم غريب، أو مصدر قاعدة، أو تحذير لمن يأتي بعدك. أما تكرار ما يفعله السطر فضجيج، ويصبح كذباً حين يتغير الكود.\n\nوللتعليق استعمال ثانٍ: ضع `#` أمام سطر لتعطيله مؤقتاً وأنت تبحث عن خطأ.',
        'Python ignores everything after `#` to the end of the line. A good comment says what the code does not: the reason for a strange number, the source of a rule, or a warning for the next person. Repeating what the line does is noise, and it becomes a lie when the code changes.\n\nComments have a second use: put `#` in front of a line to switch it off for a moment while you look for a mistake.'),
      `price = 200

# weak: multiply by 1.15
# good: VAT is added after the discount, as the invoice rules ask
after_discount = price * 0.9
total = after_discount * 1.15

# print("debug:", after_discount)
print(round(total, 2))   # two decimals, because this is money`, null, { run: 1 }),
    L(B('اقرأ الخطأ من آخره', 'Read the error from the bottom'),
      B('حين يتوقف البرنامج تطبع بايثون **traceback**. ابدأ من **السطر الأخير**: فيه نوع الخطأ ثم السبب. ثم اصعد سطراً لترى الكود الذي توقف، وتحته علامات `^` أو `~` تشير إلى المكان، وفوقه اسم الملف ورقم السطر.\n\nفي المثال: النوع `NameError`، والسبب أن الاسم `prise` غير معروف، واقتراح بالاسم الصحيح `price`، والمكان السطر 2.',
        'When the program stops, Python prints a **traceback**. Start from the **last line**: it has the type of the error, then the reason. Go up one line to see the code that stopped, with `^` or `~` signs under the place, and above it the file name and the line number.\n\nIn the example: the type is `NameError`, the reason is that the name `prise` is unknown, there is a suggestion of the right name `price`, and the place is line 2.'),
      `price = 120
print(prise * 2)`,
      B('لا تغلق رسالة الخطأ ولا تقفز إلى تغيير الكود قبل أن تقرأها. أكثر أخطاء البداية مكتوب حلها في السطر الأخير.', 'Do not close the message, and do not jump to changing the code before you read it. For most beginner mistakes the answer is in the last line.'), { run: 1, err: 1 }),
    L(B('الأخطاء الأربعة الأولى', 'The first four errors'),
      B('| الخطأ | معناه | السبب المعتاد |\n|---|---|---|\n| `SyntaxError` | الجملة نفسها غير مفهومة | قوس أو تنصيص لم يُغلق، أو نقطتان ناقصتان |\n| `NameError` | الاسم غير معروف | خطأ إملائي، أو استعمال المتغير قبل تعريفه |\n| `TypeError` | النوع لا يصلح لهذه العملية | جمع نص مع رقم |\n| `ValueError` | النوع مقبول والمحتوى لا يصلح | `int("abc")` |\n\nوفرق مهم: `SyntaxError` يمنع الملف كله من العمل، فلا يُطبع أي سطر، حتى الأسطر السليمة قبله. أما الثلاثة الأخرى فيعمل البرنامج حتى يصل إلى السطر الخاطئ. ويوجد أيضاً `IndentationError` حين تبدأ السطر بمسافة لا مكان لها.',
        '| Error | Meaning | Usual cause |\n|---|---|---|\n| `SyntaxError` | the sentence itself cannot be understood | a bracket or quote left open, or a missing colon |\n| `NameError` | the name is unknown | a spelling mistake, or using a variable before defining it |\n| `TypeError` | the type does not suit the operation | adding text and a number |\n| `ValueError` | the type is fine, the content is not | `int("abc")` |\n\nAn important difference: a `SyntaxError` stops the whole file, so nothing prints, not even the good lines before it. With the other three the program runs until it reaches the bad line. There is also `IndentationError`, when a line starts with a space that has no place there.'),
      `print("This line is fine")
print("so is this one"`,
      B('في `SyntaxError` قد يكون الخطأ في السطر **السابق** للسطر المذكور: قوس نسيته هناك. الرسالة `\'(\' was never closed` تخبرك بأي قوس.', 'With a `SyntaxError` the mistake may be on the line **before** the one shown: a bracket you left open there. The message `\'(\' was never closed` tells you which bracket.'), { run: 1, err: 1 }),
    L(B('النتيجة خاطئة ولا توجد رسالة', 'The result is wrong and there is no message'),
      B('أصعب الأخطاء هو الذي لا يوقف البرنامج، ويسمى **خطأ منطقياً**. لا تخمّن؛ امشِ بخطوات:\n\n1. اكتب الناتج الصحيح على ورقة لمثال صغير.\n2. اطبع كل قيمة وسيطة. الشكل `print(f"{x=}")` يطبع الاسم والقيمة معاً.\n3. أول قيمة تختلف عن ورقتك هي مكان الخطأ.\n4. غيّر شيئاً **واحداً**، ثم شغّل من جديد.\n5. احذف أسطر الفحص حين تنتهي.\n\nفي المثال: المتوقع بعد الخصم 270. السطر الأول من الفحص سليم، والثاني يكشف أن الخصم حُسب 10 ريالات وليس 10%.',
        'The hardest mistake is the one that does not stop the program: a **logic error**. Do not guess; go in steps:\n\n1. Write the right result on paper for a small example.\n2. Print every value on the way. The form `print(f"{x=}")` prints the name and the value together.\n3. The first value that differs from your paper is where the mistake is.\n4. Change **one** thing, then run again.\n5. Remove the checking lines when you finish.\n\nIn the example: after the discount we expect 270. The first checking line is fine, and the second shows that 10 riyals were taken off, not 10%.'),
      `price = 100
qty = 3
discount = 10          # per cent
subtotal = price * qty
print(f"{subtotal=}")
after = subtotal - discount
print(f"{after=}  (expected 270)")`,
      B('تغيير ثلاثة أشياء معاً قد يصلح البرنامج، لكنك لن تعرف أيها كان السبب، وقد تضيف خطأً جديداً.', 'Changing three things together may repair the program, but you will not know which one was the cause, and you may add a new mistake.'), { run: 1 })
  ],
  practice: [
    P('ثبّت VS Code وإضافة Python، وافتح مجلد `python-journey`، وشغّل `hello.py` بزر ▶.', 'Install VS Code and the Python extension, open the `python-journey` folder, and run `hello.py` with the ▶ button.',
      'الطرفية تفتح أسفل الشاشة وفيها خرج برنامجك.', 'The terminal opens at the bottom with the output of your program.'),
    P('جرّب الاختصارات: اكتب ثلاثة أسطر، وحدّدها، واضغط `Ctrl+/` مرتين. ثم احفظ بـ `Ctrl+S` وشاهد النقطة بجانب الاسم تختفي.', 'Try the shortcuts: write three lines, select them, and press `Ctrl+/` twice. Then save with `Ctrl+S` and watch the dot beside the name go away.',
      'الأسطر تصبح تعليقات ثم ترجع كوداً.', 'The lines become comments, then turn back into code.'),
    P('اصنع الأخطاء الأربعة عمداً، كل واحد في ملف صغير، وانسخ السطر الأخير من كل رسالة في ملف `errors.md` واكتب بجانبه معناه بكلماتك.', 'Make the four errors on purpose, each in a small file. Copy the last line of each message into a file called `errors.md` and write its meaning beside it in your own words.',
      'أربعة أسطر تبدأ بـ `SyntaxError` و`NameError` و`TypeError` و`ValueError`. أضف إلى هذا الملف كل خطأ جديد تقابله.', 'Four lines that start with `SyntaxError`, `NameError`, `TypeError` and `ValueError`. Add every new error you meet to this file.'),
    P('اكتب ملفاً من ثلاثة أسطر `print` سليمة، ثم أضف في آخره سطراً ينقصه قوس، وشغّله. ثم استبدل السطر الأخير بـ `print(xyz)` وشغّله.', 'Write a file with three good `print` lines, then add a last line with a missing bracket and run it. Then replace the last line with `print(xyz)` and run it.',
      'في الأولى لا يُطبع شيء من الأسطر الثلاثة، وفي الثانية تُطبع كلها قبل الخطأ.', 'The first time none of the three lines print; the second time all three print before the error.'),
    P('خذ حاسبة الفاتورة من أمس، واحذف التعليقات التي تكرر الكود، وأضف تعليقين يشرحان «لماذا».', 'Take yesterday’s invoice calculator, delete the comments that repeat the code, and add two that explain why.',
      'كل تعليق باقٍ يجيب عن سؤال قد يسأله زميل.', 'Every comment left answers a question a colleague might ask.'),
    P('شغّل المثال الأخير من الدرس، وأصلحه بتغيير سطر واحد ليعطي 270، ثم احذف أسطر الفحص واطبع النتيجة النهائية وحدها.', 'Run the last example of the lesson, repair it by changing one line so it gives 270, then remove the checking lines and print only the final result.',
      'الخصم نسبة، فاحسبه من المبلغ.', 'The discount is a rate, so work it out from the amount.', '270.0')
  ],
  drills: [
    D(B('في هذا البرنامج ثلاثة أخطاء. أصلحها ليطبع `Total: 240`.', 'This program has three mistakes. Repair them so it prints `Total: 240`.'),
      'price = 120\nqty = "2"\ntotal = prise * qty\nprint("Total:", total\n', { test: 'assert total == 240, "total should be the number 240"' },
      [B('شغّله، وأصلح خطأً واحداً، ثم شغّله من جديد. القوس أولاً.', 'Run it, repair one mistake, then run it again. The bracket first.'), B('بعد القوس: الاسم `prise`، ثم الكمية نص وليست رقماً.', 'After the bracket: the name `prise`, then the quantity, which is text and not a number.')],
      'price = 120\nqty = 2\ntotal = price * qty\nprint("Total:", total)\n'),
    D(B('البرنامج يعمل دون رسالة، لكن الناتج خاطئ: المتوقع `Pay: 270.0`. صحّح سطراً واحداً.', 'The program runs with no message, but the result is wrong: we expect `Pay: 270.0`. Correct one line.'),
      'price = 100\nqty = 3\ndiscount_percent = 10\nsubtotal = price * qty\npay = subtotal - discount_percent\nprint("Pay:", pay)\n', { test: 'assert pay == 270, "pay should be 270"\nassert discount_percent == 10, "keep the discount at 10"' },
      [B('أضف `print(f"{subtotal=}")` لتتأكد أن أول قيمة سليمة، ثم احذفه.', 'Add `print(f"{subtotal=}")` to see that the first value is fine, then remove it.'), B('عشرة بالمئة من المبلغ: `subtotal * discount_percent / 100`.', 'Ten per cent of the amount: `subtotal * discount_percent / 100`.')],
      'price = 100\nqty = 3\ndiscount_percent = 10\nsubtotal = price * qty\npay = subtotal - subtotal * discount_percent / 100\nprint("Pay:", pay)\n'),
    D(B('عطّل سطر الخصم بتعليق دون أن تحذفه، ليطبع البرنامج `500`.', 'Switch the discount line off with a comment, without deleting it, so the program prints `500`.'),
      'total = 500\ntotal = total - 50   # summer offer, ended on 31 August\nprint(total)\n', { out: '500' },
      [B('علامة واحدة في أول السطر تكفي.', 'One sign at the start of the line is enough.'), B('ضع `#` قبل `total = total - 50`.', 'Put `#` before `total = total - 50`.')],
      'total = 500\n# total = total - 50   # summer offer, ended on 31 August\nprint(total)\n'),
    D(B('المتغير يُستعمل قبل تعريفه. رتّب الأسطر ليطبع `Hello Mona` ثم `You have 3 orders`.', 'A variable is used before it is defined. Put the lines in the right order to print `Hello Mona` and then `You have 3 orders`.'),
      'print("Hello", name)\nname = "Mona"\nprint(f"You have {orders} orders")\norders = 3\n', { out: 'Hello Mona\nYou have 3 orders' },
      [B('أي سطر يعطي `NameError`؟ ما الذي يحتاج إليه قبله؟', 'Which line gives a `NameError`? What does it need before it?'), B('ضع التعريفين في أعلى الملف.', 'Put the two definitions at the top of the file.')],
      'name = "Mona"\norders = 3\nprint("Hello", name)\nprint(f"You have {orders} orders")\n'),
    M(B('أنت في الطرفية داخل مجلد مشروعك. اكتب الأمر الذي يفتح هذا المجلد في VS Code.', 'You are in the terminal, inside your project folder. Type the command that opens this folder in VS Code.'),
      ['code .', 'code ./', 'code .\\'],
      [B('اسم البرنامج في الطرفية `code`.', 'The name of the program in the terminal is `code`.'), B('المجلد الحالي يُكتب نقطة واحدة.', 'The current folder is written as one dot.')])
  ],
  code: [
    C(B('سطر فحص يطبع الاسم والقيمة', 'A checking line that prints the name and the value'),
      `price = 85.5
qty = 4
print(f"{price=} {qty=} {price * qty=}")`),
    C(B('رأس ملف مرتب تبدأ به كل برنامج', 'A tidy file header to start every program with'),
      `# invoice.py - prints one invoice line
# Run: python invoice.py

VAT_RATE = 0.15   # official rate; change it here only

price = 200
print(f"Total with VAT: {price * (1 + VAT_RATE):.2f}")`)
  ],
  words: [
    W('comment', 'سطر يبدأ بـ `#` يشرح الكود وتتجاهله بايثون', 'a line that starts with `#`, explains the code, and is ignored by Python', '# VAT is added after the discount'),
    W('traceback', 'ما تطبعه بايثون حين يتوقف البرنامج: المكان ثم نوع الخطأ وسببه', 'what Python prints when a program stops: the place, then the type of the error and its reason', 'Read the last line of the traceback first.'),
    W('SyntaxError', 'خطأ في كتابة الجملة نفسها يمنع الملف من العمل', 'a mistake in writing the sentence itself, which stops the file from running', "'(' was never closed"),
    W('NameError', 'استعمال اسم لا تعرفه بايثون', 'using a name Python does not know', "name 'prise' is not defined"),
    W('TypeError', 'عملية لا تصلح لهذا النوع من القيم', 'an operation that does not suit this type of value', '"Total: " + 250'),
    W('IDE', 'برنامج لكتابة الكود وتشغيله وفحصه في مكان واحد', 'a program for writing, running and checking code in one place', 'VS Code with the Python extension works as an IDE.'),
    W('PEP 8', 'الدليل الرسمي لأسلوب كتابة بايثون', 'the official style guide for writing Python', 'PEP 8 asks for 4 spaces per level.'),
    W('logic error', 'خطأ لا يوقف البرنامج لكنه يعطي نتيجة غير صحيحة', 'a mistake that does not stop the program but gives a wrong result', 'subtotal - 10 instead of 10%')
  ],
  read: [
    R('Getting Started with Python in VS Code', 'https://code.visualstudio.com/docs/python/python-tutorial', 'الدليل الرسمي. اقرأ حتى «Run Python code»، واترك البيئات الافتراضية إلى الأسبوع 7.', 'The official guide. Read up to “Run Python code” and leave virtual environments for week 7.'),
    R('Python Tutorial: Errors and Exceptions', 'https://docs.python.org/3/tutorial/errors.html', 'اقرأ 8.1 و8.2 فقط: الفرق بين خطأ الكتابة والخطأ أثناء التشغيل.', 'Read 8.1 and 8.2 only: the difference between a syntax error and an error while running.')
  ],
  challenge: B('اطلب من زميل، أو من نفسك بعد يوم، أن يفسد برنامجاً من عشرين سطراً بثلاثة أخطاء: واحد في الكتابة، وواحد في الاسم، وواحد منطقي. أصلحها واكتب لكل خطأ: الرسالة، والسبب، والحل.',
    'Ask a colleague, or yourself a day later, to break a program of twenty lines with three mistakes: one in the writing, one in a name and one in the logic. Repair them and write for each: the message, the cause and the fix.'),
  quiz: [
    Q(B('أين تبدأ قراءة الـ traceback؟', 'Where do you start reading a traceback?'),
      [B('من السطر الأخير: النوع والسبب', 'The last line: the type and the reason'), B('من السطر الأول: كلمة Traceback', 'The first line: the word Traceback'), B('من اسم الملف في الوسط', 'The file name in the middle'), B('من أول سطر في الكود', 'The first line of your code')],
      B('السطر الأخير يقول ماذا حدث، والذي فوقه يقول أين. بعدهما تعرف ما تبحث عنه.', 'The last line says what happened and the ones above it say where. After those you know what to look for.')),
    T(B('اكتب اسم الخطأ الذي يظهر عند `int("hello")`.', 'Type the name of the error you get from `int("hello")`.'), 'ValueError', B('النوع نص، وهو مقبول عند `int`، لكن محتواه لا يصلح رقماً. لذلك المشكلة في القيمة.', 'The type is text, which `int` accepts, but the content cannot be a number. So the problem is the value.'), null, 'int("hello")'),
    Q(B('في الملف خمسة أسطر سليمة والسادس ينقصه قوس. ماذا يُطبع؟', 'A file has five good lines and the sixth has a missing bracket. What is printed?'),
      [B('لا شيء غير رسالة الخطأ', 'Nothing but the error message'), B('الأسطر الخمسة ثم رسالة الخطأ', 'The five lines, then the error'), B('الأسطر الخمسة فقط دون رسالة', 'Only the five lines, no message'), B('السطر الأول وحده ثم يتوقف', 'Only line one, then it stops')],
      B('تقرأ بايثون الملف كله قبل التنفيذ، وخطأ الكتابة يوقفها عند القراءة، فلا يبدأ التنفيذ أصلاً.', 'Python reads the whole file before running it, and a syntax error stops it while reading, so running never begins.')),
    Q(B('أي تعليق أفيد؟', 'Which comment is more useful?'),
      [B('`# the bank rejects amounts under 10`', '`# the bank rejects amounts under 10`'), B('`# if amount is less than 10, stop here`', '`# if amount is less than 10, stop here`'), B('`# this is the amount variable we use`', '`# this is the amount variable we use`'), B('`# check amount and compare it with 10`', '`# check amount and compare it with 10`')],
      B('الأول يذكر السبب، وهو غير موجود في الكود. والثلاثة الأخرى تكرر ما تقرؤه في السطر نفسه.', 'The first gives the reason, which is not in the code. The other three repeat what you read in the line itself.')),
    Q(B('الرسالة: `NameError: name \'totl\' is not defined. Did you mean: \'total\'?`. ما الحل؟', 'The message is `NameError: name \'totl\' is not defined. Did you mean: \'total\'?`. What is the fix?'),
      [B('صحّح كتابة الاسم في السطر المذكور', 'Correct the spelling on the line it shows'), B('حوّل القيمة إلى رقم بـ `int()`', 'Convert the value to a number with `int()`'), B('أضف قوساً في آخر السطر المذكور', 'Add a bracket at the end of that line'), B('أعد تثبيت بايثون من الموقع', 'Install Python again from the site')],
      B('الاسم مكتوب خطأً، وبايثون تقترح أقرب اسم تعرفه. اقرأ الاقتراح قبل أن تبحث.', 'The name is misspelt, and Python suggests the closest one it knows. Read the suggestion before you search.')),
    O(B('رتّب خطوات البحث عن خطأ منطقي.', 'Put the steps of finding a logic error in order.'),
      [B('احسب الناتج الصحيح على ورقة', 'Work out the right result on paper'), B('اطبع القيم الوسيطة', 'Print the values on the way'), B('حدد أول قيمة تختلف', 'Find the first value that differs'), B('غيّر شيئاً واحداً وشغّل', 'Change one thing and run'), B('احذف أسطر الفحص', 'Remove the checking lines')],
      B('دون ناتج صحيح تقارن به لا تعرف أي قيمة خاطئة، وتغيير شيء واحد يخبرك بالسبب الحقيقي.', 'With no right result to compare with, you cannot tell which value is wrong; changing one thing shows you the real cause.')),
    T(B('ماذا يطبع هذا الكود؟ `qty = 4` ثم `print(f"{qty=}")`', 'What does this code print? `qty = 4`, then `print(f"{qty=}")`'), 'qty=4', B('علامة `=` بعد الاسم داخل الأقواس تطبع الاسم والقيمة معاً، وهي مفيدة أثناء الفحص.', 'The `=` after the name inside the brackets prints the name and the value together, which is handy while checking.'), { sp: 0 }, 'qty = 4\nprint(f"{qty=}")'),
    Q(B('غيّرت الكود وشغّلت الملف من الطرفية فظهرت النتيجة القديمة. ما أول احتمال؟', 'You changed the code and ran the file in the terminal, and the old result showed. What is the first thing to suspect?'),
      [B('الملف لم يُحفظ بعد التعديل', 'The file was not saved'), B('بايثون تحفظ النتائج القديمة', 'Python keeps old results'), B('يجب إعادة تشغيل الحاسوب', 'The computer needs a restart'), B('التعليقات أوقفت الملف كله', 'The comments stopped the file')],
      B('تقرأ بايثون الملف من القرص، فإن لم تحفظه قرأت النسخة السابقة. اضغط `Ctrl+S`.', 'Python reads the file from the disk, so when it is not saved it reads the earlier version. Press `Ctrl+S`.')),
    Q(B('ما الذي يعطي `TypeError`؟', 'Which one gives a `TypeError`?'), ['"Age: " + 30', 'int("thirty")', 'print("Age"', 'print(agee)'], B('جمع نص مع رقم عملية لا تصلح لهذين النوعين. والبقية: `ValueError` ثم `SyntaxError` ثم `NameError`.', 'Adding text and a number is an operation that does not suit those types. The others give `ValueError`, `SyntaxError` and `NameError`.'))
  ]
};
