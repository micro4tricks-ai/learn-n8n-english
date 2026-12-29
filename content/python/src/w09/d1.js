// Python week 9, day 1 — open(), modes, with, encoding, reading line by line, writing lists, appending, the usual errors.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (tutorial/inputoutput, whatsnew/3.15 for the UTF-8 default).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اقرأ ملفاً واكتب ملفاً', 'Read a file, write a file'),
  goal: B('تفتح ملفاً بالوضع الصحيح والترميز الصحيح، وتقرؤه سطراً سطراً، وتكتب فيه دون أن تمسح ما لا تريد مسحه.',
    'Open a file in the right mode and encoding, read it line by line, and write to it without wiping what you wanted to keep.'),
  learn: [
    L(B('افتح داخل `with`', 'Open inside a `with`'),
      B('كل ما في المتغيرات يضيع عند انتهاء البرنامج. **الملف** يبقى.\n\n`open(name, mode, encoding=...)` تفتح الملف وتعيد **كائن الملف**، وبه تقرأ وتكتب. واكتبها دائماً داخل `with`: يُغلق الملف عند الخروج من الجزء، حتى لو وقع خطأ.\n\nلماذا يهم الإغلاق؟ ما تكتبه ينتظر في الذاكرة قليلاً قبل أن يصل إلى القرص. إذا لم يُغلق الملف فقد تجده ناقصاً، وقد يرفض Windows حذفه لأنه مفتوح.\n\nوالملف يُحفظ في المجلد الذي تشغّل منه البرنامج. وفي هذه الصفحة تُحفظ الملفات في ذاكرة المتصفح، وتختفي عند إعادة فتح الصفحة.',
        'Everything in variables is lost when the program ends. A **file** stays.\n\n`open(name, mode, encoding=...)` opens the file and returns a **file object**, which you read and write with. Always write it inside a `with`: the file is closed when the block ends, even if an error occurs.\n\nWhy does closing matter? What you write waits in memory for a moment before it reaches the disk. If the file is not closed, you may find it cut short, and Windows may refuse to delete it because it is open.\n\nThe file is saved in the folder you run the program from. On this page, files live in the memory of the browser and disappear when you open the page again.'),
      `with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Call Sara\\n")
    f.write("Send the invoice\\n")

with open("notes.txt", encoding="utf-8") as f:
    text = f.read()

print(text)
print("characters:", len(text))
print("closed by itself:", f.closed)`, null, { run: 1 }),
    L(B('الوضع: حرف واحد قد يمسح ملفك', 'The mode: one letter can wipe your file'),
      B('**وضع الملف** هو المدخل الثاني:\n\n| الوضع | ماذا يفعل | إذا كان الملف موجوداً | إذا لم يكن موجوداً |\n|---|---|---|---|\n| `"r"` | يقرأ (المبدئي) | يفتحه | `FileNotFoundError` |\n| `"w"` | يكتب من الصفر | **يمسحه فوراً** | ينشئه |\n| `"a"` | يضيف في الآخر | يبقي ما فيه | ينشئه |\n| `"x"` | ينشئ جديداً فقط | `FileExistsError` | ينشئه |\n\nانتبه: `"w"` تمسح عند **الفتح**، قبل أن تكتب أي شيء. من فتح ملفاً بها «ليقرأه» فقده.\n\nوقاعدة سهلة: للسجل واليوميات `"a"`، وللتقرير الذي تعيد بناءه كل مرة `"w"`، وللملف الذي لا يجوز استبداله `"x"`.\n\nوأضف `b` للملفات التي ليست نصاً، مثل الصور وPDF: `"rb"` و`"wb"`، دون `encoding`.',
        'The **file mode** is the second input:\n\n| Mode | What it does | If the file exists | If it does not |\n|---|---|---|---|\n| `"r"` | reads (the default) | opens it | `FileNotFoundError` |\n| `"w"` | writes from the start | **wipes it at once** | makes it |\n| `"a"` | adds at the end | keeps what is in it | makes it |\n| `"x"` | only makes a new one | `FileExistsError` | makes it |\n\nTake care: `"w"` wipes when the file is **opened**, before you write anything. Whoever opened a file with it “to read” has lost the file.\n\nAn easy rule: `"a"` for a log or a diary, `"w"` for a report you rebuild each time, and `"x"` for a file that must not be replaced.\n\nAdd `b` for files that are not text, such as images and PDF: `"rb"` and `"wb"`, with no `encoding`.'),
      `def show(step):
    with open("day.txt", encoding="utf-8") as f:
        print(f"{step:<12}", f.read().split())

with open("day.txt", "w", encoding="utf-8") as f:
    f.write("one\\n")
show("after w")

with open("day.txt", "a", encoding="utf-8") as f:
    f.write("two\\n")
show("after a")

with open("day.txt", "w", encoding="utf-8") as f:
    pass                                  # wrote nothing, and still...
show("after w")

try:
    open("day.txt", "x", encoding="utf-8")
except FileExistsError:
    print("x refused: the file is already there")`, null, { run: 1 }),
    L(B('الترميز: لماذا تصبح العربية رموزاً؟', 'The encoding: why does Arabic turn into symbols?'),
      B('القرص لا يعرف الحروف، بل الأرقام فقط. **الترميز** هو الجدول الذي يحول كل حرف إلى أرقام. و**UTF-8** هو الجدول المعتاد اليوم، وفيه كل لغات العالم.\n\nإذا كتبت بجدول وقرأت بجدول آخر ظهرت رموز مثل `Ø³Ø§Ø±Ø©` بدلاً من الاسم. الملف سليم، والقراءة هي الخاطئة.\n\nمنذ بايثون 3.15 أصبح UTF-8 هو المبدئي على كل الأجهزة. وقبله كان Windows يستعمل ترميزاً قديماً، فيعمل البرنامج عندك ويفسد عند غيرك. لذلك **اكتب `encoding="utf-8"` في كل مرة**: يعمل بالشكل نفسه مع كل إصدار.\n\nوالحرف العربي يأخذ بايتين في UTF-8، فحجم الملف أكبر من عدد حروفه.',
        'A disk does not know letters, only numbers. The **encoding** is the table that turns each letter into numbers. **UTF-8** is the usual table today, and it holds all the languages of the world.\n\nIf you write with one table and read with another, you get symbols such as `Ø³Ø§Ø±Ø©` in place of the name. The file is fine; the reading is wrong.\n\nSince Python 3.15, UTF-8 is the default on every machine. Before it, Windows used an older encoding, so a program worked for you and broke for others. So **write `encoding="utf-8"` every time**: it works the same with every version.\n\nAn Arabic letter takes two bytes in UTF-8, so the size of a file is larger than its number of letters.'),
      `name = "\\u0633\\u0627\\u0631\\u0629"          # the name Sara in Arabic letters

with open("name.txt", "w", encoding="utf-8") as f:
    f.write(name)

with open("name.txt", encoding="utf-8") as f:
    good = f.read()
with open("name.txt", encoding="cp1252") as f:     # the wrong table
    bad = f.read()
with open("name.txt", "rb") as f:                  # the raw numbers
    raw = f.read()

print("right table:", good == name, "| letters:", len(good))
print("wrong table:", bad == name, "| letters:", len(bad))
print("on the disk:", len(raw), "bytes, first two:", list(raw[:2]))`, null, { run: 1 }),
    L(B('سطراً سطراً', 'Line by line'),
      B('`f.read()` تحضر الملف كله إلى الذاكرة. مناسبة لملف صغير، وخطيرة مع سجل حجمه 5 غيغابايت.\n\n`for line in f:` تعطيك سطراً بعد سطر، والذاكرة لا تمتلئ مهما كبر الملف. وهي الطريقة المعتادة.\n\nكل سطر يصل **ومعه `\\n` في آخره**. لذلك اكتب `line.rstrip("\\n")`، أو `strip()` إذا كانت المسافات غير مهمة. نسيانها هو سبب السطور الفارغة بين كل سطرين عند الطباعة، وسبب فشل المقارنة `line == "done"`.\n\nو`enumerate(f, 1)` تعطيك رقم السطر، وستحتاج إليه في كل رسالة خطأ.\n\nوإذا أردت قائمة سطور نظيفة من ملف صغير: `f.read().splitlines()`.',
        '`f.read()` brings the whole file into memory. Fine for a small file, and dangerous with a 5 GB log.\n\n`for line in f:` gives you one line after another, and memory does not fill however large the file is. It is the usual way.\n\nEach line arrives **with its `\\n` at the end**. So write `line.rstrip("\\n")`, or `strip()` when spaces do not matter. Forgetting it is why empty lines show between every two lines you print, and why the comparison `line == "done"` fails.\n\n`enumerate(f, 1)` gives you the line number, which you will want in every error message.\n\nFor a clean list of lines from a small file, use `f.read().splitlines()`.'),
      `with open("sales.txt", "w", encoding="utf-8") as f:
    f.write("Riyadh;1200\\nJeddah;950\\n\\nAbha;abc\\nRiyadh;300\\n")

total, bad = 0, []
with open("sales.txt", encoding="utf-8") as f:
    for n, line in enumerate(f, 1):
        line = line.strip()
        if not line:
            continue
        city, amount = line.split(";")
        try:
            total += int(amount)
        except ValueError:
            bad.append(f"line {n}: bad amount {amount!r}")

print("total:", total)
print(bad)

with open("sales.txt", encoding="utf-8") as f:
    first = f.readline()
print(repr(first), "<- see the newline at the end")`, null, { run: 1 }),
    L(B('اكتب قائمة، وتعامل مع الملف الناقص', 'Write a list, and deal with a missing file'),
      B('`write` تأخذ **نصاً واحداً**، ولا تضيف سطراً جديداً من نفسها. ثلاث طرق لكتابة قائمة:\n\n1. `f.write("\\n".join(lines) + "\\n")`: الأقصر.\n2. `print(..., file=f)` في حلقة: تعمل مثل `print` العادية، وتقبل الأرقام.\n3. `f.writelines(lines)`: لا تضيف `\\n`، رغم اسمها.\n\nوالملف قد لا يكون موجوداً. إذا كان ذلك طبيعياً في أول تشغيل فأمسك `FileNotFoundError` وابدأ فارغاً. وإذا كان الملف مطلوباً فأخبر المستخدم باسمه **ومكان البحث عنه**. أكثر أسباب هذا الخطأ أن البرنامج يعمل من مجلد آخر.\n\nو`PermissionError` على Windows معناها غالباً أن الملف مفتوح في Excel، أو أن الاسم اسم مجلد.',
        '`write` takes **one text** and does not add a new line by itself. There are three ways to write a list:\n\n1. `f.write("\\n".join(lines) + "\\n")`: the shortest.\n2. `print(..., file=f)` in a loop: works like the usual `print`, and accepts numbers.\n3. `f.writelines(lines)`: despite its name, it adds no `\\n`.\n\nThe file may not exist. If that is normal on the first run, catch `FileNotFoundError` and start empty. If the file is needed, tell the user its name **and where you looked**. The most common cause of this error is a program running from another folder.\n\nOn Windows, a `PermissionError` mostly means that the file is open in Excel, or that the name is the name of a folder.'),
      `import os

def read_lines(name):
    try:
        with open(name, encoding="utf-8") as f:
            return f.read().splitlines()
    except FileNotFoundError:
        return []                       # normal on the first run

customers = ["Sara", "Omar", "Huda"]
with open("customers.txt", "w", encoding="utf-8") as f:
    for i, name in enumerate(customers, 1):
        print(i, name, sep=";", file=f)

print(read_lines("customers.txt"))
print(read_lines("not_here.txt"))

try:
    open("prices.txt", encoding="utf-8")
except FileNotFoundError as e:
    print("Not found:", e.filename, "| looked in a folder with", len(os.listdir()), "items")`, null, { run: 1 })
  ],
  practice: [
    P('اكتب `diary.py`: يسأل عن جملة ويضيفها إلى `diary.txt`. شغّله ثلاث مرات.', 'Write `diary.py`: it asks for a sentence and adds it to `diary.txt`. Run it three times.', 'ثلاثة سطور في الملف. إذا وجدت واحداً فقط فقد استعملت `"w"`.', 'Three lines in the file. If you find only one, you used `"w"`.'),
    P('اكتب اسمك بالعربية في ملف، ثم اقرأه مرة بـ `utf-8` ومرة بـ `cp1252`.', 'Write a name in Arabic to a file, then read it once with `utf-8` and once with `cp1252`.', 'الثانية رموز غريبة. هذا شكل الترميز الخاطئ، فاحفظه.', 'The second one shows odd symbols. That is what a wrong encoding looks like, so remember it.'),
    P('اطبع سطور ملف بـ `print(line)` دون `strip`، ثم بها.', 'Print the lines of a file with `print(line)` without `strip`, then with it.', 'الأولى فيها سطر فارغ بعد كل سطر.', 'The first shows an empty line after each line.'),
    P('شغّل البرنامج نفسه من مجلدين مختلفين في الطرفية. أين ظهر الملف؟', 'Run the same program from two different folders in the terminal. Where did the file appear?', 'في المجلد الذي شغّلت منه، وليس بجوار `diary.py`. الحل في درس الغد.', 'In the folder you ran it from, not next to `diary.py`. Tomorrow has the cure.'),
    P('افتح ملفاً في Excel، ثم حاول الكتابة فيه من بايثون.', 'Open a file in Excel, then try to write to it from Python.', '`PermissionError`. أغلق Excel وأعد المحاولة.', 'A `PermissionError`. Close Excel and try again.'),
    P('انسخ ملفاً مهماً، وافتح **النسخة** بـ `"w"` دون أن تكتب شيئاً. كم حجمها؟', 'Copy an important file and open the **copy** with `"w"`, writing nothing. How large is it?', 'صفر. المسح يحدث عند الفتح.', 'Zero. The wiping happens on opening.')
  ],
  drills: [
    D(B('اكتب `save_lines(name, lines)`: تكتب كل عنصر في سطر، وفي آخر الملف سطر جديد. القائمة الفارغة تعطي ملفاً فارغاً.', 'Write `save_lines(name, lines)`: it writes each item on a line of its own, with a newline at the end of the file. An empty list gives an empty file.'),
      'def save_lines(name, lines):\n    pass\n', { test: 'save_lines("t1.txt", ["a", "b"])\nwith open("t1.txt", encoding="utf-8") as f:\n    got = f.read()\nassert got == "a\\nb\\n", repr(got)\nsave_lines("t1.txt", [])\nwith open("t1.txt", encoding="utf-8") as f:\n    assert f.read() == "", "an empty list gives an empty file"' },
      [B('حلقة فيها `f.write(line + "\\n")`.', 'A loop with `f.write(line + "\\n")`.'), B('افتح بـ `"w"` وبالترميز.', 'Open with `"w"` and the encoding.')],
      'def save_lines(name, lines):\n    with open(name, "w", encoding="utf-8") as f:\n        for line in lines:\n            f.write(line + "\\n")\n'),
    D(B('اكتب `add_note(name, text)`: تضيف سطراً في آخر الملف وتبقي ما فيه، وتعيد عدد السطور بعد الإضافة.', 'Write `add_note(name, text)`: it adds a line at the end of the file, keeps what is there, and returns the number of lines after adding.'),
      'def add_note(name, text):\n    with open(name, "w", encoding="utf-8") as f:\n        f.write(text)\n    return 1\n', { test: 'open("t2.txt", "w").close()\nassert add_note("t2.txt", "one") == 1\nassert add_note("t2.txt", "two") == 2\nwith open("t2.txt", encoding="utf-8") as f:\n    got = f.read()\nassert got == "one\\ntwo\\n", repr(got)' },
      [B('الوضع `"a"`، ولا تنس `\\n`.', 'The mode `"a"`, and mind the `\\n`.'), B('ثم افتح للقراءة وعدّ: `sum(1 for _ in f)`.', 'Then open to read and count: `sum(1 for _ in f)`.')],
      'def add_note(name, text):\n    with open(name, "a", encoding="utf-8") as f:\n        f.write(text + "\\n")\n    with open(name, encoding="utf-8") as f:\n        return sum(1 for _ in f)\n'),
    D(B('اكتب `count_words(name)` تعيد عدد الكلمات في الملف، و0 إذا لم يكن موجوداً.', 'Write `count_words(name)` that returns the number of words in the file, and 0 if it does not exist.'),
      'def count_words(name):\n    return 0\n', { test: 'with open("t3.txt", "w", encoding="utf-8") as f:\n    f.write("one two\\n\\n  three\\n")\nassert count_words("t3.txt") == 3, str(count_words("t3.txt"))\nassert count_words("missing_file.txt") == 0' },
      [B('`len(line.split())` لكل سطر.', '`len(line.split())` for each line.'), B('`except FileNotFoundError: return 0`', '`except FileNotFoundError: return 0`')],
      'def count_words(name):\n    try:\n        with open(name, encoding="utf-8") as f:\n            return sum(len(line.split()) for line in f)\n    except FileNotFoundError:\n        return 0\n'),
    D(B('اكتب `errors_only(source, target)`: تنسخ السطور التي فيها كلمة `ERROR` إلى ملف آخر، وتعيد عددها.', 'Write `errors_only(source, target)`: it copies the lines that hold the word `ERROR` to another file and returns how many there were.'),
      'def errors_only(source, target):\n    return 0\n', { test: 'with open("t4.log", "w", encoding="utf-8") as f:\n    f.write("INFO start\\nERROR disk\\nINFO ok\\nERROR net\\n")\nassert errors_only("t4.log", "t4.txt") == 2\nwith open("t4.txt", encoding="utf-8") as f:\n    got = f.read()\nassert got == "ERROR disk\\nERROR net\\n", repr(got)' },
      [B('افتح الاثنين في `with` واحدة تفصل بينهما فاصلة.', 'Open both in one `with`, with a comma between them.'), B('السطر فيه `\\n` من قبل، فاكتبه كما هو.', 'The line already has its `\\n`, so write it as it is.')],
      'def errors_only(source, target):\n    n = 0\n    with open(source, encoding="utf-8") as src, open(target, "w", encoding="utf-8") as out:\n        for line in src:\n            if "ERROR" in line:\n                out.write(line)\n                n += 1\n    return n\n'),
    D(B('اكتب `create_once(name, text)`: تنشئ الملف وتعيد `True`، وإذا كان موجوداً لا تلمسه وتعيد `False`.', 'Write `create_once(name, text)`: it makes the file and returns `True`; if the file is there already, it leaves it alone and returns `False`.'),
      'def create_once(name, text):\n    with open(name, "w", encoding="utf-8") as f:\n        f.write(text)\n    return True\n', { test: 'import os\nif os.path.exists("t5.txt"):\n    os.remove("t5.txt")\nassert create_once("t5.txt", "first") is True\nassert create_once("t5.txt", "second") is False\nwith open("t5.txt", encoding="utf-8") as f:\n    assert f.read() == "first", "the old file was touched"' },
      [B('هناك وضع لهذا بالضبط.', 'There is a mode for exactly this.'), B('`"x"` مع `except FileExistsError`.', '`"x"` with `except FileExistsError`.')],
      'def create_once(name, text):\n    try:\n        with open(name, "x", encoding="utf-8") as f:\n            f.write(text)\n    except FileExistsError:\n        return False\n    return True\n')
  ],
  code: [
    C(B('ملخص ملف كبير سطراً سطراً', 'A summary of a large file, line by line'),
      `from collections import Counter

# a small trial file; the same code works for one of several GB
with open("app.log", "w", encoding="utf-8") as f:
    for n in range(1, 1001):
        level = "ERROR" if n % 250 == 0 else "INFO"
        print("2026-03-01", level, f"row {n}", file=f)

levels, last_error = Counter(), None
with open("app.log", encoding="utf-8") as f:
    for n, line in enumerate(f, 1):
        day, level, message = line.rstrip("\\n").split(maxsplit=2)
        levels[level] += 1
        if level == "ERROR":
            last_error = (n, message)

print(dict(levels))
print("last error: line {}, {}".format(*last_error))`),
    C(B('تقرير نصي في ملف', 'A text report in a file'),
      `sales = {"Riyadh": 1500, "Jeddah": 950, "Abha": 420.5}

with open("report.txt", "w", encoding="utf-8") as f:
    print("Sales report", file=f)
    print("-" * 22, file=f)
    for city, amount in sorted(sales.items(), key=lambda row: -row[1]):
        print(f"{city:<12}{amount:>10,.2f}", file=f)
    print("-" * 22, file=f)
    print(f"{'Total':<12}{sum(sales.values()):>10,.2f}", file=f)

with open("report.txt", encoding="utf-8") as f:
    print(f.read())`)
  ],
  words: [
    W('file object', 'الشيء الذي تعيده `open`، وبه تقرأ وتكتب', 'what `open` returns, used to read and write', 'with open("a.txt") as f:'),
    W('file mode', 'يحدد هل تقرأ أم تكتب أم تضيف', 'says whether you read, write or add', '"r", "w", "a", "x"'),
    W('encoding', 'الجدول الذي يحول الحروف إلى أرقام على القرص', 'the table that turns letters into numbers on the disk', 'encoding="utf-8"'),
    W('UTF-8', 'الترميز المعتاد اليوم، وفيه كل اللغات', 'the usual encoding today, with all languages in it', 'b"\\xd8\\xb3".decode("utf-8")'),
    W('append mode', 'يكتب في آخر الملف ويبقي ما فيه', 'writes at the end and keeps what is there', 'open("diary.txt", "a")'),
    W('FileNotFoundError', 'خطأ: لا يوجد ملف بهذا الاسم في هذا المكان', 'an error: no file of this name in this place', 'open("not_here.txt")'),
    W('binary file', 'ملف ليس نصاً، مثل صورة أو PDF', 'a file that is not text, such as an image or a PDF', 'open("logo.png", "rb")')
  ],
  read: [
    R('Python Tutorial: Reading and Writing Files', 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files', 'اقرأ القسم 7.2 كاملاً، وهو قصير.', 'Read all of section 7.2; it is short.'),
    R('Automate the Boring Stuff: Reading and Writing Files', 'https://automatetheboringstuff.com/3e/chapter10.html', 'اقرأ الجزء الخاص بـ `open` والوضع `a`.', 'Read the part on `open` and the mode `a`.')
  ],
  challenge: B('اكتب `merge.py`: يأخذ أسماء عدة ملفات نصية من `sys.argv` ويجمعها في `all.txt`، وقبل كل ملف سطر فيه اسمه وعدد سطوره. الملف الناقص يُذكر في الآخر ولا يوقف البرنامج.',
    'Write `merge.py`: it takes the names of several text files from `sys.argv` and joins them in `all.txt`, with a line before each that has its name and number of lines. A missing file is named at the end and does not stop the program.'),
  quiz: [
    Q(B('فتحت ملفاً مهماً بـ `open(name, "w")` ثم أغلقته دون كتابة. ماذا بقي فيه؟', 'You opened an important file with `open(name, "w")` and closed it without writing. What is left in it?'), [B('لا شيء', 'Nothing at all'), B('كل ما كان فيه', 'All that was there'), B('السطر الأول فقط', 'Only the first line'), B('نسخة احتياطية منه', 'A backup copy of it')], B('`"w"` تمسح لحظة الفتح، وليس عند أول كتابة.', '`"w"` wipes at the moment of opening, not at the first write.')),
    Q(B('أي وضع تختار لسجل يكبر كل يوم؟', 'Which mode do you choose for a log that grows each day?'), ['"a"', '"w"', '"x"', '"r"'], B('يضيف في الآخر، وينشئ الملف في اليوم الأول.', 'It adds at the end, and makes the file on the first day.')),
    T(B('الملف فيه `one\\ntwo\\n`. ما ناتج `len(f.readline())`؟', 'The file holds `one\\ntwo\\n`. What does `len(f.readline())` give?'), '4', B('ثلاثة حروف ومعها `\\n` التي تصل في آخر كل سطر.', 'Three letters and the `\\n` at the end of the line.'), null, 'import io\nprint(len(io.StringIO("one\\ntwo\\n").readline()))'),
    Q(B('ملف حجمه 5 غيغابايت. كيف تقرؤه؟', 'A file of 5 GB. How do you read it?'), ['for line in f:', 'f.read()', 'f.readlines()', 'f.read().splitlines()'], B('سطر واحد في الذاكرة كل مرة. والثلاثة الأخرى تحضر الملف كله.', 'One line in memory at a time. The other three bring in the whole file.')),
    Q(B('ظهر الاسم العربي على شكل `Ø³Ø§Ø±Ø©`. ما السبب؟', 'An Arabic name shows as `Ø³Ø§Ø±Ø©`. Why?'), [B('قُرئ بترميز غير الذي كُتب به', 'It was read in another encoding'), B('الملف تلف على القرص', 'The file broke on the disk'), B('الخط لا يدعم العربية', 'The font has no Arabic letters'), B('بايثون لا تقرأ العربية', 'Python does not read Arabic')], B('كُتب بـ UTF-8 وقُرئ بـ cp1252. أعد القراءة بالترميز الصحيح ويعود سليماً.', 'Written in UTF-8 and read as cp1252. Read it again with the right encoding and it is fine.')),
    T(B('`f.writelines(["a", "b"])` في ملف جديد. ما محتوى الملف بالضبط؟', '`f.writelines(["a", "b"])` into a new file. What exactly is in the file?'), 'ab', B('لا تضيف سطراً جديداً رغم اسمها. أضف `\\n` بنفسك.', 'It adds no new line, despite its name. Add the `\\n` yourself.'), null, 'import io\nf = io.StringIO()\nf.writelines(["a", "b"])\nprint(f.getvalue())'),
    Q(B('الملف بجوار `app.py`، ومع ذلك ظهر `FileNotFoundError`. ما السبب الغالب؟', 'The file is next to `app.py`, yet you get a `FileNotFoundError`. What is the likely cause?'), [B('شغّلت البرنامج من مجلد آخر', 'You ran it from another folder'), B('الملف كبير جداً', 'The file is far too large'), B('الملف مفتوح في محرر', 'The file is open in an editor'), B('نسيت كتابة `encoding`', 'You left out the `encoding`')], B('الاسم وحده يُبحث عنه في المجلد الحالي للطرفية، وليس في مجلد البرنامج.', 'A bare name is looked up in the present folder of the terminal, not in the folder of the program.')),
    Q(B('لماذا تكتب `encoding="utf-8"` وهو المبدئي في بايثون 3.15؟', 'Why write `encoding="utf-8"` when it is the default in Python 3.15?'), [B('ليعمل بالشكل نفسه على إصدار أقدم', 'To work the same on an older version'), B('لأن القراءة تصبح أسرع بكثير', 'Because reading becomes much faster'), B('لأن الملف يصبح أصغر', 'Because the file becomes smaller'), B('لأن الملف يُغلق من نفسه', 'Because the file closes by itself')], B('قبل 3.15 كان Windows يستعمل ترميزاً آخر، وكثيرون لم يحدّثوا بعد.', 'Before 3.15, Windows used another encoding, and many people have not upgraded yet.')),
    O(B('رتّب برنامجاً ينسخ السطور غير الفارغة.', 'Put in order a program that copies the lines that are not empty.'), ['with open("in.txt", encoding="utf-8") as src, open("out.txt", "w", encoding="utf-8") as out:', '    for line in src:', '        if line.strip():', '            out.write(line)'], B('السطر يحمل `\\n` معه، فيُكتب كما هو دون إضافة.', 'The line carries its `\\n`, so it is written as it is.'))
  ]
};
