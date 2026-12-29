// Python week 1, day 1 — what Python is, installing it, the REPL, a first file, print.
// Checked 2026-12-29: docs.python.org/3/using/windows.html (Python 3.15.3; the Python install manager is the current way
// on Windows, the old .exe installer and launcher are marked deprecated). Examples run on Python 3.14.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ما هي بايثون، وأول برنامج', 'What Python is, and your first program'),
  goal: B('تعرف فيمَ تُستخدم بايثون، وتثبّتها، وتشغّل كوداً من الـ REPL ومن ملف، وتتحكم فيما تطبعه `print`.',
    'Know what Python is used for, install it, run code from the REPL and from a file, and control what `print` shows.'),
  learn: [
    L(B('ما البرنامج، ولماذا بايثون؟', 'What a program is, and why Python'),
      B('البرنامج قائمة أوامر ينفّذها الحاسوب بالترتيب. وبايثون لغة تُكتب بها هذه الأوامر، وكلماتها قريبة من الإنجليزية البسيطة. ومعها مكتبات جاهزة للملفات وExcel والبريد والمواقع والبيانات والذكاء الاصطناعي. هدف هذه الرحلة عملي: كل مهمة تكررها على حاسوبك تكتب لها ملفاً ينفّذها عنك.\n\nالمثال أدناه يعيد تسمية كل الصور في مجلد. لا يلزمك فهمه اليوم؛ ستكتب مثله بنفسك في الأسبوع 9.',
        'A program is a list of instructions the computer follows in order. Python is a language for writing those instructions, and its words are close to plain English. It comes with ready libraries for files, Excel, email, websites, data and AI. The aim of this journey is practical: for every task you repeat on your computer, you write a file that does it for you.\n\nThe example below renames every photo in a folder. You do not need to understand it today; you will write one like it yourself in week 9.'),
      `from pathlib import Path

photos = sorted(Path("photos").glob("*.jpg"))
for i, photo in enumerate(photos, 1):
    photo.rename(photo.with_name(f"trip-{i:03}.jpg"))`, null, { show: 1 }),
    L(B('التثبيت على جهازك', 'Installing it on your computer'),
      B('**Windows:** افتح `python.org/downloads` ونزّل **Python install manager**، أو ثبّته من Microsoft Store. بعد التثبيت افتح برنامج PowerShell من قائمة Start واكتب `python`. إذا لم يكن على الجهاز أي إصدار فسيثبّت المدير أحدث إصدار مستقر وحده في أول مرة.\n\n**Mac:** نزّل ملف `.pkg` من الموقع نفسه وثبّته، ثم اكتب `python3` في برنامج Terminal.\n\nأحدث إصدار وقت كتابة هذا الدرس هو 3.15. وكل ما في الأشهر الأولى يعمل على 3.12 وما بعده، فلا تقلق إن كان عندك إصدار أقدم قليلاً.',
        '**Windows:** open `python.org/downloads` and download the **Python install manager**, or install it from the Microsoft Store. Then open PowerShell from the Start menu and type `python`. When the computer has no Python yet, the manager installs the latest stable version by itself the first time.\n\n**Mac:** download the `.pkg` file from the same site and install it, then type `python3` in the Terminal app.\n\nThe latest version when this lesson was written is 3.15. Everything in the first months works on 3.12 and later, so a slightly older version is fine.'),
      `python --version        # Windows: shows the version, for example Python 3.15.3
py list                 # Windows: every Python the install manager knows
python3 --version       # Mac and Linux`,
      B('إذا فتح أمر `python` متجر Microsoft بدل بايثون، فابحث في قائمة Start عن `Manage app execution aliases` وتأكد أن `Python (default)` مفعّل. وإن كان على الجهاز إصدار قديم فقد تحتاج إلى إزالته من `Installed apps`.',
        'If `python` opens the Microsoft Store instead of Python, search the Start menu for `Manage app execution aliases` and check that `Python (default)` is on. An old version on the computer may need to be removed from `Installed apps`.'), { show: 1, lang: 'text' }),
    L(B('الـ REPL: اسأل بايثون وخذ الجواب', 'The REPL: ask Python and get the answer'),
      B('اكتب `python` وحدها فتظهر العلامة `>>>`. هذا هو الـ **REPL**: تكتب سطراً وتضغط Enter فترى نتيجته فوراً. وهو أفضل مكان لتجربة شيء صغير. هنا تظهر النتيجة وحدها دون `print`. اكتب `exit()` للخروج.\n\nانتبه إلى مكانك دائماً: العلامة `PS C:\\Users\\you>` تعني أنك في الطرفية وتكتب أوامر النظام، والعلامة `>>>` تعني أنك داخل بايثون وتكتب بايثون.',
        'Type `python` alone and the `>>>` sign appears. This is the **REPL**: you type a line, press Enter and see its result at once. It is the best place to try something small. Here the result shows by itself, without `print`. Type `exit()` to leave.\n\nAlways notice where you are: `PS C:\\Users\\you>` means you are in the terminal and type system commands; `>>>` means you are inside Python and type Python.'),
      `PS C:\\Users\\you> python
>>> 7 * 6
42
>>> "Cairo"
'Cairo'
>>> exit()
PS C:\\Users\\you>`,
      B('كتابة `python hello.py` بعد العلامة `>>>` تعطي `SyntaxError`، لأنها أمر للطرفية وليست كود بايثون. اخرج بـ `exit()` أولاً.',
        'Typing `python hello.py` after `>>>` gives a `SyntaxError`, because it is a terminal command and not Python code. Leave with `exit()` first.'), { show: 1, lang: 'text' }),
    L(B('الملف: برنامج تحفظه وتشغّله متى شئت', 'A file: a program you keep and run any time'),
      B('ما تكتبه في الـ REPL يضيع حين تخرج. لذلك تُكتب البرامج في ملف نصي ينتهي بـ `.py`، ويسمى **script**. تنفّذ بايثون الملف **من أعلى إلى أسفل**، سطراً بعد سطر. وفي الملف لا يظهر شيء على الشاشة إلا إذا طلبته بـ `print`.\n\nلتشغيل الملف: انتقل في الطرفية إلى مجلده بـ `cd`، ثم اكتب `python hello.py`.',
        'What you type in the REPL is lost when you leave. So programs are written in a text file that ends in `.py`, called a **script**. Python runs the file **from top to bottom**, line after line. In a file nothing shows on the screen unless you ask for it with `print`.\n\nTo run the file: go to its folder in the terminal with `cd`, then type `python hello.py`.'),
      `# hello.py
print("Hello, automation!")
7 * 6                      # calculated, but not shown
print("7 * 6 =", 7 * 6)
print("This line runs last.")`,
      B('الرسالة `can\'t open file ... No such file or directory` تعني أن الطرفية ليست في مجلد الملف، أو أن اسم الملف مختلف. اكتب `dir` لترى الملفات الموجودة أمامك.',
        '`can\'t open file ... No such file or directory` means the terminal is not in the folder of the file, or the file name is different. Type `dir` to see the files in front of you.'), { run: 1 }),
    L(B('`print` من الداخل: `sep` و`end`', '`print` from the inside: `sep` and `end`'),
      B('تأخذ `print` أكثر من قيمة، بينها فاصلة، فتضع بينها **مسافة** وتنهي السطر. يمكنك تغيير الاثنين: `sep` هو ما يوضع بين القيم، و`end` هو ما يُكتب في النهاية بدل السطر الجديد. و`print()` الفارغة تطبع سطراً فارغاً.\n\nالنص يُكتب بين علامتي تنصيص، والرقم بدونهما: `print("7 * 6")` تطبع النص كما هو، و`print(7 * 6)` تحسب.',
        '`print` takes several values with commas between them; it puts a **space** between them and ends the line. You can change both: `sep` is what goes between the values, and `end` is what is written at the end instead of a new line. An empty `print()` prints an empty line.\n\nText goes in quotes and a number does not: `print("7 * 6")` prints the text as it is, and `print(7 * 6)` calculates.'),
      `print("Sara", "Cairo", 3)
print("Sara", "Cairo", 3, sep=" | ")
print("Loading", end="...")
print("done")
print()
print("7 * 6", 7 * 6)`, null, { run: 1 })
  ],
  practice: [
    P('ثبّت بايثون على جهازك بالطريقة التي في الدرس، ثم اكتب `python --version` في الطرفية (`python3 --version` على Mac).',
      'Install Python on your computer the way the lesson shows, then type `python --version` in the terminal (`python3 --version` on a Mac).',
      'سطر واحد فيه كلمة Python ورقم يبدأ بـ 3. اكتب الرقم في دفترك.', 'One line with the word Python and a number that starts with 3. Write the number in your notebook.'),
    P('افتح الـ REPL واحسب فيه: عدد دقائق الأسبوع، ثم 15% من 240، ثم اكتب اسمك بين علامتي تنصيص. اخرج بـ `exit()`.',
      'Open the REPL and work out: the minutes in a week, then 15% of 240, then type your name in quotes. Leave with `exit()`.',
      'النتائج `10080` ثم `36.0` ثم اسمك، دون أن تكتب `print`.', 'The results `10080`, then `36.0`, then your name, without typing `print`.'),
    P('أنشئ مجلداً اسمه `python-journey` في Documents. افتح Notepad واكتب فيه سطرين بـ `print`: اسمك ومدينتك، واحفظه باسم `hello.py` داخل المجلد (اختر `All files` في نوع الملف). شغّله من الطرفية.',
      'Make a folder called `python-journey` in Documents. Open Notepad, write two `print` lines with your name and your city, and save it as `hello.py` in that folder (choose `All files` as the file type). Run it from the terminal.',
      'سطران على الشاشة. وإذا ظهرت `No such file` فقد يكون الملف محفوظاً باسم `hello.py.txt`.', 'Two lines on the screen. If you get `No such file`, the file may have been saved as `hello.py.txt`.'),
    P('شغّل مثال الدرس الرابع هنا في الصفحة، ثم اضغط «عدّل الكود» وانقل السطر الأخير ليصبح الأول، وشغّله من جديد.',
      'Run the example of lesson four here on the page, then press “Edit the code”, move the last line to the top, and run it again.',
      'السطر الذي نقلته يظهر أولاً: الترتيب في الملف هو ترتيب التنفيذ.', 'The line you moved shows first: the order in the file is the order of running.'),
    P('اطبع قائمة أسعار من ثلاثة منتجات، في كل سطر: الاسم والسعر والكمية، والفاصل ` | `. استعمل `sep` في كل سطر.',
      'Print a price list of three products, each line with the name, the price and the quantity, separated by ` | `. Use `sep` on each line.',
      'ثلاثة أسطر بالشكل نفسه.', 'Three lines of the same shape.', 'Notebook | 45 | 3\nBackpack | 650 | 1\nPen | 7.5 | 12'),
    P('أفسد `hello.py` عمداً ثلاث مرات: احذف علامة تنصيص، ثم القوس الأخير، ثم اكتب `Print` بحرف كبير. شغّله بعد كل مرة، واقرأ آخر سطر، ثم أصلحه.',
      'Break `hello.py` on purpose three times: remove a quote mark, then the last bracket, then write `Print` with a capital. Run it each time, read the last line, then repair it.',
      '`SyntaxError` مرتين، ثم `NameError: name \'Print\' is not defined`: بايثون تفرّق بين الحرف الكبير والصغير.', '`SyntaxError` twice, then `NameError: name \'Print\' is not defined`: Python tells capitals from small letters.')
  ],
  drills: [
    M(B('أنت في مجلد فيه ملف اسمه `report.py`. اكتب أمر الطرفية الذي يشغّله على Windows.', 'You are in a folder that holds a file called `report.py`. Type the terminal command that runs it on Windows.'),
      ['python report.py', 'py report.py', 'python .\\report.py', 'py .\\report.py', 'python3 report.py', 'python ./report.py'],
      [B('اسم البرنامج أولاً، ثم اسم الملف.', 'The name of the program first, then the name of the file.'), B('`python` ثم مسافة ثم `report.py`.', '`python`, a space, then `report.py`.')]),
    M(B('اكتب الأمر الذي يعرض رقم إصدار بايثون على Windows.', 'Type the command that shows the Python version on Windows.'),
      ['python --version', 'py --version', 'python -V', 'py -V', 'python3 --version'],
      [B('اسم البرنامج ثم خيار يبدأ بشرطتين.', 'The name of the program, then an option that starts with two dashes.'), B('الخيار هو كلمة «إصدار» بالإنجليزية: `--version`.', 'The option is the word itself: `--version`.')], 'Python 3.15.3'),
    D(B('اطبع سطرين بالضبط: الأول `Hello, Sara!` والثاني ناتج 365 × 24، وتحسبه بايثون ولا تكتبه أنت.', 'Print exactly two lines: the first is `Hello, Sara!` and the second is the result of 365 × 24, calculated by Python and not typed by you.'),
      '# write your two lines here\n', { out: 'Hello, Sara!\n8760' },
      [B('النص بين علامتي تنصيص، والحساب بدونهما.', 'Text goes in quotes, the calculation does not.'), B('علامة الضرب في بايثون هي `*`.', 'The sign for multiplying in Python is `*`.')],
      'print("Hello, Sara!")\nprint(365 * 24)\n'),
    D(B('السطر المكتوب يطبع القيم وبينها مسافات. عدّله ليطبع بالضبط `1042;Sara;Cairo` دون أن تغيّر القيم الثلاث.', 'The line prints the values with spaces between them. Change it to print exactly `1042;Sara;Cairo` without changing the three values.'),
      'print(1042, "Sara", "Cairo")\n', { out: '1042;Sara;Cairo' },
      [B('ما الذي يحدد ما يوضع بين القيم؟', 'What sets the thing that goes between the values?'), B('أضف `sep=";"` بعد آخر قيمة، وقبلها فاصلة.', 'Add `sep=";"` after the last value, with a comma before it.')],
      'print(1042, "Sara", "Cairo", sep=";")\n'),
    D(B('أصلح البرنامج ليطبع `Saving... done` في سطر واحد، ثم سطراً فارغاً، ثم `Bye`.', 'Repair the program so that it prints `Saving... done` on one line, then an empty line, then `Bye`.'),
      'print("Saving...")\nprint("done")\nprint("Bye")\n', { out: 'Saving... done\n\nBye' },
      [B('السطر الأول ينهي السطر، وأنت تريده أن ينتهي بمسافة.', 'The first line ends the line, and you want it to end with a space.'), B('`end=" "` في الأول، و`print()` فارغة قبل الأخير.', '`end=" "` in the first, and an empty `print()` before the last.')],
      'print("Saving...", end=" ")\nprint("done")\nprint()\nprint("Bye")\n')
  ],
  code: [
    C(B('بطاقة تعريف: أول ملف كامل', 'A business card: a first complete file'),
      `# card.py
print("=" * 30)
print("Mona Adel")
print("Accountant", "Cairo", sep=" - ")
print("=" * 30)`),
    C(B('خرج مرتب تقرؤه برامج أخرى', 'Tidy output that other programs can read'),
      `print("order", "customer", "total", sep=",")
print(1042, "Sara", 360, sep=",")
print(1043, "Omar", 1250, sep=",")`)
  ],
  words: [
    W('interpreter', 'البرنامج الذي يقرأ كود بايثون وينفّذه من أعلى إلى أسفل', 'the program that reads Python code and runs it from top to bottom', 'python hello.py gives hello.py to the interpreter.'),
    W('REPL', 'شاشة تكتب فيها سطراً وترى نتيجته فوراً، وعلامتها `>>>`', 'a prompt where you type a line and see its result at once; its sign is `>>>`', '>>> 2 + 3\n5'),
    W('script', 'ملف كود يعمل من أوله إلى آخره لينفّذ مهمة', 'a code file that runs from start to end to do a task', 'python rename_photos.py'),
    W('print()', 'دالة تطبع ما تعطيه لها على الشاشة', 'a function that shows what you give it on the screen', 'print("Done!")'),
    W('terminal', 'نافذة تكتب فيها أوامر النظام، مثل PowerShell على Windows', 'a window where you type system commands, such as PowerShell on Windows', 'PS C:\\Users\\you> python hello.py'),
    W('PATH', 'قائمة المجلدات التي يبحث فيها النظام عن البرنامج حين تكتب اسمه', 'the list of folders the system searches when you type the name of a program', 'python is not recognized: it is not on PATH.'),
    W('stdout', 'الخرج العادي للبرنامج، وإليه تكتب `print`', 'the normal output of a program, where `print` writes', 'print("ok") writes to stdout.'),
    W('stderr', 'الخرج المخصص لرسائل الخطأ', 'the output kept for error messages', 'A crash writes its message to stderr.')
  ],
  read: [
    R('Using Python on Windows', 'https://docs.python.org/3/using/windows.html', 'الصفحة الرسمية للتثبيت على Windows. اقرأ 4.1.1 و4.1.2 فقط، وارجع إلى 4.1.16 إذا لم يعمل الأمر.', 'The official page on installing on Windows. Read 4.1.1 and 4.1.2 only, and go to 4.1.16 when the command does not work.'),
    R('Python Tutorial: Using the Python Interpreter', 'https://docs.python.org/3/tutorial/interpreter.html', 'اقرأ 2.1 عن تشغيل بايثون من الطرفية ومن ملف.', 'Read 2.1 on starting Python from the terminal and from a file.')
  ],
  challenge: B('اكتب `ticket.py` يطبع تذكرة فيها ستة أسطر على الأقل: إطار من علامات `=` بالضرب، واسم الراكب، ورحلة مفصولة بـ ` -> `، وسعر تحسبه بايثون لثلاثة مقاعد.',
    'Write `ticket.py` that prints a ticket of six lines or more: a frame of `=` signs made by multiplying, the name of the passenger, a trip separated by ` -> `, and a price Python works out for three seats.'),
  quiz: [
    Q(B('ماذا يحدث حين تكتب `python` وحدها في الطرفية وبايثون مثبتة؟', 'What happens when you type `python` alone in the terminal and Python is installed?'),
      [B('يفتح الـ REPL وتظهر `>>>`', 'The REPL opens and `>>>` appears'), B('يعمل آخر ملف `.py` حفظته', 'The last `.py` file you saved runs'), B('يظهر رقم الإصدار ثم يُغلق', 'The version shows and it closes'), B('يفتح محرر لكتابة ملف جديد', 'An editor opens for a new file')],
      B('دون اسم ملف تنتظر بايثون أن تكتب لها سطراً بعد سطر. ولتشغيل ملف تكتب اسمه بعد `python`.', 'With no file name Python waits for you to type line after line. To run a file you type its name after `python`.')),
    Q(B('في ملف `a.py` سطر واحد هو `5 + 5`. ماذا يظهر حين تشغّله؟', 'The file `a.py` has one line: `5 + 5`. What shows when you run it?'),
      [B('لا يظهر شيء', 'Nothing shows'), B('يظهر `10`', '`10` shows'), B('يظهر `5 + 5`', '`5 + 5` shows'), B('تظهر رسالة خطأ', 'An error message shows')],
      B('في الملف تُحسب النتيجة ثم تضيع ما لم تطلب عرضها بـ `print`. إظهار النتيجة وحدها من ميزات الـ REPL.', 'In a file the result is worked out and lost unless you ask for it with `print`. Showing it by itself is a feature of the REPL.')),
    T(B('ماذا يطبع هذا السطر؟ `print("a", "b", sep="-")`', 'What does this line print? `print("a", "b", sep="-")`'), 'a-b',
      B('القيمة التي في `sep` توضع بين القيم بدل المسافة، ولا توضع قبل الأولى ولا بعد الأخيرة.', 'The value in `sep` goes between the values in place of the space, not before the first or after the last.'), null, 'print("a", "b", sep="-")'),
    Q(B('ما الفرق بين `print("3 + 4")` و`print(3 + 4)`؟', 'What is the difference between `print("3 + 4")` and `print(3 + 4)`?'),
      [B('الأول يطبع النص والثاني يطبع 7', 'The first prints the text, the second prints 7'), B('كلاهما يطبع 7، والتنصيص للزينة', 'Both print 7, the quotes are decoration'), B('الأول خطأ، لأن الأرقام لا تُنصَّص', 'The first fails, numbers cannot be quoted'), B('الثاني خطأ، لأن `print` للنصوص فقط', 'The second fails, `print` is for text only')],
      B('ما بين علامتي التنصيص نص يُطبع كما هو. وبدونهما تحسب بايثون التعبير ثم تطبع ناتجه.', 'What is inside quotes is text and prints as it is. Without them Python works out the expression and prints the result.')),
    O(B('رتّب خطوات كتابة أول برنامج في ملف وتشغيله.', 'Put the steps of writing and running a first program in a file in order.'),
      [B('أنشئ مجلداً للمشروع', 'Make a folder for the project'), B('اكتب الكود واحفظه باسم `hello.py`', 'Write the code and save it as `hello.py`'), B('افتح الطرفية وانتقل إلى المجلد بـ `cd`', 'Open the terminal and go to the folder with `cd`'), B('اكتب `python hello.py`', 'Type `python hello.py`')],
      B('الطرفية تبحث عن الملف في المجلد الذي تقف فيه، لذلك يأتي الانتقال إلى المجلد قبل التشغيل.', 'The terminal looks for the file in the folder you are standing in, so moving to the folder comes before running.')),
    Q(B('كتبت `python hello.py` فظهرت `can\'t open file`. ما أول ما تفحصه؟', 'You typed `python hello.py` and got `can\'t open file`. What do you check first?'),
      [B('هل الطرفية في مجلد الملف؟', 'Is the terminal in the folder of the file?'), B('هل الكود داخل الملف صحيح؟', 'Is the code inside the file right?'), B('هل إصدار بايثون هو الأحدث؟', 'Is this the latest Python version?'), B('هل الجهاز متصل بالإنترنت؟', 'Is the computer online?')],
      B('الرسالة تقول إن بايثون لم تجد الملف أصلاً، فهي لم تصل إلى الكود الذي بداخله بعد.', 'The message says Python did not find the file at all, so it has not reached the code inside it yet.')),
    T(B('أكمل السطر ليطبع `Loading` دون أن ينتقل إلى سطر جديد: `print("Loading", ___="")`', 'Complete the line so it prints `Loading` without moving to a new line: `print("Loading", ___="")`'), 'end',
      B('`end` هو ما تكتبه `print` بعد آخر قيمة. قيمته المعتادة سطر جديد، وهنا جعلناها فارغة.', '`end` is what `print` writes after the last value. It is normally a new line, and here we made it empty.')),
    Q(B('أين تكتب `python report.py`؟', 'Where do you type `python report.py`?'),
      [B('في الطرفية، بعد `PS C:\\...>`', 'In the terminal, after `PS C:\\...>`'), B('في الـ REPL، بعد العلامة `>>>`', 'In the REPL, after the `>>>` sign'), B('في أول سطر من الملف نفسه', 'On the first line of the file itself'), B('داخل قوسي `print` في الملف', 'Inside the brackets of `print`')],
      B('هذا أمر للنظام يطلب منه تشغيل برنامج بايثون، وليس جملة من لغة بايثون.', 'This is a command asking the system to start the Python program, not a sentence of the Python language.')),
    Q(B('كتبت `Print("hi")` فظهر `NameError`. لماذا؟', 'You wrote `Print("hi")` and got a `NameError`. Why?'),
      [B('الاسم `Print` غير معروف، والصحيح `print`', 'The name `Print` is unknown; it is `print`'), B('النص `hi` قصير جداً على الطباعة', 'The text `hi` is too short to print'), B('يجب استعمال تنصيص مفرد هنا', 'Single quotes are needed here'), B('ينقص السطر فاصلة منقوطة في آخره', 'The line needs a semicolon at the end')],
      B('بايثون تفرّق بين الحروف الكبيرة والصغيرة، فالاسمان `Print` و`print` مختلفان عندها تماماً.', 'Python tells capital letters from small ones, so `Print` and `print` are two different names to it.'))
  ]
};
