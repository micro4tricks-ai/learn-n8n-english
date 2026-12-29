// Python week 9, day 2 — pathlib: parts of a path, / joining, the folder of the script, making folders, glob and rglob, relative_to.
// Checked 2026-12-29 on Python 3.14 and docs.python.org/3/library/pathlib.html.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المسارات مع `pathlib`', 'Paths with `pathlib`'),
  goal: B('تبني مساراً يعمل على Windows وLinux، وتأخذ منه الاسم والامتداد، وتنشئ مجلدات، وتجد الملفات بنمط.',
    'Build a path that works on Windows and Linux, take the name and the extension from it, make folders, and find files with a pattern.'),
  learn: [
    L(B('المسار كائن، وليس نصاً', 'A path is an object, not a text'),
      B('المسار هو عنوان الملف على القرص. Windows يكتبه بـ `\\` وLinux بـ `/`. إذا جمعت النصوص بـ `+` كسرت برنامجك على أحدهما، أو نسيت الفاصل.\n\nوحدة **`pathlib`** تعطيك `Path`: كائن يعرف كيف يُكتب المسار على جهازك. وتجمع الأجزاء بعلامة `/`:\n\n`Path("reports") / "2026" / "sales.xlsx"`\n\nوكل دالة تعرف `open` تقبل `Path` بدلاً من النص.\n\nوإذا كتبت مسار Windows نصاً فاستعمل `/` أو `r"..."`. في `"C:\\new"` تصبح `\\n` سطراً جديداً.',
        'A path is the address of a file on the disk. Windows writes it with `\\` and Linux with `/`. If you join texts with `+`, you break your program on one of them, or forget the separator.\n\nThe module **`pathlib`** gives you `Path`: an object that knows how a path is written on your machine. You join the parts with the sign `/`:\n\n`Path("reports") / "2026" / "sales.xlsx"`\n\nEverything that works with `open` accepts a `Path` in place of a text.\n\nIf you type a Windows path as text, use `/` or `r"..."`. In `"C:\\new"`, the `\\n` becomes a new line.'),
      `from pathlib import Path

p = Path("reports") / "2026" / "sales_march.xlsx"

print("name:  ", p.name)
print("stem:  ", p.stem)
print("suffix:", p.suffix)
print("parent:", p.parent.name)
print("parts: ", p.parts)

print(p.with_suffix(".pdf").name)
print(p.with_name("costs.xlsx").name)
print(p.with_stem(p.stem + "_v2").name)
print(p.as_posix())                      # with / on every system`, null, { run: 1 }),
    L(B('أين أنا؟ المطلق والنسبي', 'Where am I? Absolute and relative'),
      B('**المسار النسبي** يبدأ من المجلد الحالي للطرفية: `data/a.txt`. و**المسار المطلق** يبدأ من جذر القرص: `C:/work/data/a.txt`.\n\nالخطأ الأشهر: برنامج يعمل من مجلده، ويفشل عندما يشغله الجدول الليلي من مجلد آخر. العلاج سطر واحد في أول البرنامج:\n\n`HERE = Path(__file__).resolve().parent`\n\nثم `HERE / "data" / "a.txt"`. هكذا يبدأ المسار من **مكان البرنامج** مهما كان المجلد الحالي.\n\nوأدوات أخرى:\n\n- `Path.cwd()`: المجلد الحالي.\n- `Path.home()`: مجلد المستخدم.\n- `p.resolve()`: المسار المطلق كاملاً. اكتبه في رسالة الخطأ، فيعرف القارئ أين بحثت.\n\nوالمتغير `__file__` غير موجود في الوضع التفاعلي ولا في هذه الصفحة، فجرّبه في ملف.',
        'A **relative path** starts from the present folder of the terminal: `data/a.txt`. An **absolute path** starts from the root of the disk: `C:/work/data/a.txt`.\n\nThe most famous mistake is a program that works from its own folder and fails when the night schedule runs it from another. The cure is one line at the top of the program:\n\n`HERE = Path(__file__).resolve().parent`\n\nThen `HERE / "data" / "a.txt"`. The path now starts from **where the program is**, whatever the present folder.\n\nOther tools:\n\n- `Path.cwd()`: the present folder.\n- `Path.home()`: the folder of the user.\n- `p.resolve()`: the full absolute path. Put it in an error message, so the reader knows where you looked.\n\nThe variable `__file__` does not exist in the REPL or on this page, so try it in a file.'),
      `from pathlib import Path

rel = Path("data/a.txt")
print("absolute?", rel.is_absolute(), "->", rel.resolve().is_absolute())
print("same end:", rel.resolve().parts[-2:])

# a stand-in for __file__, as this page has none
script = Path.cwd() / "shop" / "app.py"
HERE = script.resolve().parent
data = HERE / "data" / "prices.txt"
print("next to the program:", data.relative_to(HERE).as_posix())

# careful: an absolute part throws away what came before it
print((Path("safe") / "/etc/passwd").as_posix())`, null, { run: 1 }),
    L(B('اسأل، وأنشئ، واقرأ في سطر', 'Ask, make, and read in one line'),
      B('الأسئلة: `p.exists()` و`p.is_file()` و`p.is_dir()`. الأولى تعيد `True` للمجلد أيضاً، فاستعمل `is_file` إذا كنت ستقرأ.\n\nإنشاء المجلد: `p.mkdir(parents=True, exist_ok=True)`. المدخل الأول ينشئ المجلدات فوقه، والثاني لا يغضب إذا كان موجوداً. احفظ السطر كما هو.\n\nوللملفات الصغيرة `p.read_text(encoding="utf-8")` و`p.write_text(text, encoding="utf-8")`: تفتح وتغلق في سطر واحد. و`write_text` مثل `"w"`، تمسح القديم.\n\nوللصور وغيرها `read_bytes` و`write_bytes`. وإذا أردت سطراً سطراً أو الإضافة: `with p.open("a", encoding="utf-8") as f:`.',
        'The questions: `p.exists()`, `p.is_file()` and `p.is_dir()`. The first is `True` for a folder too, so use `is_file` if you are about to read.\n\nTo make a folder: `p.mkdir(parents=True, exist_ok=True)`. The first input makes the folders above it, and the second does not mind if it is there already. Learn the line as it is.\n\nFor small files, `p.read_text(encoding="utf-8")` and `p.write_text(text, encoding="utf-8")` open and close in one line. `write_text` is like `"w"`: it wipes the old text.\n\nFor images and the like, use `read_bytes` and `write_bytes`. For line by line, or to add: `with p.open("a", encoding="utf-8") as f:`.'),
      `from pathlib import Path

out = Path("out") / "daily"
print("before:", out.exists())
out.mkdir(parents=True, exist_ok=True)
out.mkdir(parents=True, exist_ok=True)        # twice is fine
print("after: ", out.is_dir(), "| a file?", out.is_file())

report = out / "monday.txt"
report.write_text("42 orders\\n", encoding="utf-8")
with report.open("a", encoding="utf-8") as f:
    f.write("3 returns\\n")

print(report.read_text(encoding="utf-8").splitlines())
print("size in bytes:", report.stat().st_size)`, null, { run: 1 }),
    L(B('ابحث بنمط: `glob` و`rglob`', 'Search with a pattern: `glob` and `rglob`'),
      B('**`glob`** تعطيك الملفات التي يطابق اسمها نمطاً:\n\n- `*`: أي حروف. `*.csv` كل ملفات CSV.\n- `?`: حرف واحد. `day_?.txt` تجد `day_1.txt` ولا تجد `day_10.txt`.\n- `[0-9]`: رقم واحد.\n\n`folder.glob("*.csv")` تبحث في المجلد نفسه فقط. و`folder.rglob("*.csv")` تبحث فيه وفي كل ما تحته. و`folder.iterdir()` تعطيك كل ما في المجلد دون نمط.\n\nثلاث ملاحظات من الواقع:\n\n1. الترتيب **غير مضمون**. استعمل `sorted(...)` إذا كان يهمك.\n2. النتيجة مولّد، فلا تنقل ملفات وأنت تمر عليها. حوّلها إلى قائمة أولاً.\n3. `*.pdf` قد لا تجد `B.PDF` على Linux. لذلك قارن `p.suffix.lower()`.',
        '**`glob`** gives you the files whose name fits a pattern:\n\n- `*`: any characters. `*.csv` is every CSV file.\n- `?`: one character. `day_?.txt` finds `day_1.txt` and not `day_10.txt`.\n- `[0-9]`: one digit.\n\n`folder.glob("*.csv")` looks in that folder only. `folder.rglob("*.csv")` looks in it and in everything below. `folder.iterdir()` gives you all that is in the folder, with no pattern.\n\nThree notes from real life:\n\n1. The order is **not certain**. Use `sorted(...)` when it matters.\n2. The result is a generator, so do not move files while you loop over it. Turn it into a list first.\n3. `*.pdf` may miss `B.PDF` on Linux. So compare `p.suffix.lower()`.'),
      `from pathlib import Path

base = Path("inbox")
for name in ["a.pdf", "b.PDF", "notes.txt", "2026/c.pdf", "2026/03/d.pdf", "day_1.txt", "day_10.txt"]:
    f = base / name
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text("x", encoding="utf-8")

print("this folder:", sorted(p.name for p in base.glob("*.txt")))
print("one char:   ", [p.name for p in base.glob("day_?.txt")])

pdfs = sorted(p for p in base.rglob("*") if p.suffix.lower() == ".pdf")
print("all below:  ", len(pdfs))
for p in pdfs:
    print("  ", p.relative_to(base).as_posix())

print("folders:", [p.name for p in base.iterdir() if p.is_dir()])`, null, { run: 1 }),
    L(B('أسماء ملفات آمنة', 'Safe file names'),
      B('إذا جاء اسم الملف من مستخدم أو من رسالة فلا تثق به:\n\n- Windows يرفض `< > : " / \\ | ? *` في الاسم، وأسماء مثل `CON` و`NUL`.\n- الاسم `../../secret.txt` يخرج من مجلدك إلى مكان آخر. هذه ثغرة أمنية معروفة اسمها **path traversal**.\n- الاسم المكرر يمسح القديم.\n\nثلاث قواعد: استبدل الحروف الممنوعة، ثم تأكد أن المسار النهائي ما زال **داخل** مجلدك بـ `is_relative_to`، ثم أضف رقماً إذا كان الاسم موجوداً.\n\nوللتاريخ في الاسم استعمل شكل `2026-03-09`: الترتيب بالاسم يصبح هو الترتيب بالزمن.',
        'If a file name comes from a user or a message, do not trust it:\n\n- Windows refuses `< > : " / \\ | ? *` in a name, and names such as `CON` and `NUL`.\n- The name `../../secret.txt` climbs out of your folder to another place. This is a known security hole called **path traversal**.\n- A repeated name wipes the old file.\n\nThree rules: replace the forbidden characters, then make sure that the final path is still **inside** your folder with `is_relative_to`, then add a number if the name is taken.\n\nFor a date in a name use the form `2026-03-09`: sorting by name then becomes sorting by time.'),
      `from pathlib import Path

BAD = '<>:"/\\\\|?*'

def clean_name(text):
    name = "".join("_" if c in BAD or ord(c) < 32 else c for c in text).strip(" .")
    return name or "file"

def inside(folder, name):
    folder = Path(folder).resolve()
    return (folder / name).resolve().is_relative_to(folder)

print(clean_name('Offer: pens / paper?.pdf'))
print(clean_name("..."))
for name in ["report.txt", "2026/report.txt", "../secret.txt", "/etc/passwd"]:
    print(f"{name:<18} inside the folder: {inside('uploads', name)}")

print(sorted(["9-3-2026", "10-1-2026"]), sorted(["2026-03-09", "2026-01-10"]))`, null, { run: 1 })
  ],
  practice: [
    P('في الوضع التفاعلي: `from pathlib import Path` ثم `Path.cwd()` و`Path.home()`.', 'In the REPL: `from pathlib import Path`, then `Path.cwd()` and `Path.home()`.', 'الأول مجلد الطرفية، والثاني مجلد المستخدم.', 'The first is the folder of the terminal, the second the folder of the user.'),
    P('أصلح برنامج اليوميات من أمس بـ `HERE`، ثم شغّله من مجلدين.', 'Fix the diary program of yesterday with `HERE`, then run it from two folders.', 'الملف نفسه يكبر في الحالتين، بجوار البرنامج.', 'The same file grows in both cases, next to the program.'),
    P('اطبع أكبر خمسة ملفات في مجلد التنزيلات. القراءة فقط.', 'Print the five largest files in your downloads folder. Reading only.', '`sorted(files, key=lambda p: p.stat().st_size, reverse=True)[:5]`', '`sorted(files, key=lambda p: p.stat().st_size, reverse=True)[:5]`'),
    P('عُدّ الملفات في مشروع لك حسب الامتداد، بـ `rglob` و`Counter`.', 'Count the files of a project of yours by extension, with `rglob` and `Counter`.', 'رقم `.pyc` كبير؟ هذه من `__pycache__`، وليست ملفاتك.', 'A large number for `.pyc`? They come from `__pycache__`; they are not yours.'),
    P('جرّب `Path("a.tar.gz").suffix` و`Path(".env").suffix`.', 'Try `Path("a.tar.gz").suffix` and `Path(".env").suffix`.', '`.gz` فقط، ثم نص فارغ: `.env` اسم وليس امتداداً.', 'Only `.gz`, then an empty text: `.env` is a name, not an extension.'),
    P('أنشئ مجلداً لكل شهر من السنة: `2026/01` إلى `2026/12`.', 'Make a folder for each month of the year: `2026/01` to `2026/12`.', '`f"{m:02d}"` تعطي الصفر، فيصح الترتيب.', '`f"{m:02d}"` gives the zero, so the order comes out right.')
  ],
  drills: [
    D(B('اكتب `pdf_name(path)` تعيد **اسم** الملف نفسه بامتداد `.pdf` دون المجلد.', 'Write `pdf_name(path)` that returns the **name** of the same file with the extension `.pdf`, without the folder.'),
      'from pathlib import Path\n\ndef pdf_name(path):\n    return path + ".pdf"\n', { test: 'assert pdf_name("docs/offer.docx") == "offer.pdf", str(pdf_name("docs/offer.docx"))\nassert pdf_name("a/b/plan.v2.xlsx") == "plan.v2.pdf"' },
      [B('`Path(path).with_suffix(...)`', '`Path(path).with_suffix(...)`'), B('ثم `.name`.', 'Then `.name`.')],
      'from pathlib import Path\n\ndef pdf_name(path):\n    return Path(path).with_suffix(".pdf").name\n'),
    D(B('اكتب `save(folder, name, text)`: تنشئ المجلد مع ما فوقه إذا لم يكن موجوداً، وتكتب الملف، وتعيد `Path` الخاص به.', 'Write `save(folder, name, text)`: it makes the folder, and those above it, if missing, writes the file and returns its `Path`.'),
      'from pathlib import Path\n\ndef save(folder, name, text):\n    p = Path(folder) / name\n    p.write_text(text, encoding="utf-8")\n    return p\n', { test: 'import shutil\nshutil.rmtree("d2x", ignore_errors=True)\np = save("d2x/2026/03", "a.txt", "hi")\nassert p == Path("d2x/2026/03/a.txt"), str(p)\nassert p.read_text(encoding="utf-8") == "hi"\nsave("d2x/2026/03", "a.txt", "again")\nassert p.read_text(encoding="utf-8") == "again"' },
      [B('المجلد قبل الملف: `mkdir`.', 'The folder before the file: `mkdir`.'), B('`folder.mkdir(parents=True, exist_ok=True)`', '`folder.mkdir(parents=True, exist_ok=True)`')],
      'from pathlib import Path\n\ndef save(folder, name, text):\n    folder = Path(folder)\n    folder.mkdir(parents=True, exist_ok=True)\n    p = folder / name\n    p.write_text(text, encoding="utf-8")\n    return p\n'),
    D(B('اكتب `find(folder, ext)`: قائمة مرتبة بأسماء كل الملفات بهذا الامتداد في المجلد وما تحته، سواء كُتب بحروف كبيرة أو صغيرة.', 'Write `find(folder, ext)`: a sorted list of the names of all files with this extension in the folder and below, in capital or small letters.'),
      'from pathlib import Path\n\ndef find(folder, ext):\n    return [p.name for p in Path(folder).glob("*" + ext)]\n', { test: 'import shutil\nshutil.rmtree("d2y", ignore_errors=True)\nfor n in ["b.JPG", "sub/a.jpg", "sub/deep/c.jpg", "x.png"]:\n    f = Path("d2y") / n\n    f.parent.mkdir(parents=True, exist_ok=True)\n    f.write_text("x")\n(Path("d2y") / "folder.jpg").mkdir()\nassert find("d2y", ".jpg") == ["a.jpg", "b.JPG", "c.jpg"], str(find("d2y", ".jpg"))' },
      [B('`rglob("*")` ثم قارن `suffix.lower()`.', '`rglob("*")`, then compare `suffix.lower()`.'), B('مجلد اسمه `folder.jpg` ليس ملفاً: `is_file()`.', 'A folder named `folder.jpg` is not a file: `is_file()`.')],
      'from pathlib import Path\n\ndef find(folder, ext):\n    return sorted(p.name for p in Path(folder).rglob("*")\n                  if p.is_file() and p.suffix.lower() == ext.lower())\n'),
    D(B('اكتب `free_name(path)`: تعيد المسار نفسه إذا كان خالياً، وإلا `name (2).ext` ثم `name (3).ext`.', 'Write `free_name(path)`: it returns the same path if it is free, else `name (2).ext`, then `name (3).ext`.'),
      'from pathlib import Path\n\ndef free_name(path):\n    return Path(path)\n', { test: 'import shutil\nshutil.rmtree("d2z", ignore_errors=True)\nPath("d2z").mkdir()\np = Path("d2z") / "a.txt"\nassert free_name(p).name == "a.txt"\np.write_text("1")\nassert free_name(p).name == "a (2).txt", free_name(p).name\n(Path("d2z") / "a (2).txt").write_text("2")\nassert free_name(p).name == "a (3).txt"\nassert free_name(p).parent == Path("d2z")' },
      [B('عدّاد يبدأ من 2، وحلقة `while` ما دام الاسم موجوداً.', 'A counter from 2, and a `while` loop as long as the name is taken.'), B('`path.with_stem(f"{path.stem} ({n})")`', '`path.with_stem(f"{path.stem} ({n})")`')],
      'from pathlib import Path\n\ndef free_name(path):\n    path = Path(path)\n    new, n = path, 2\n    while new.exists():\n        new = path.with_stem(f"{path.stem} ({n})")\n        n += 1\n    return new\n'),
    D(B('اكتب `safe_join(folder, name)`: تعيد المسار الكامل إذا بقي داخل المجلد، وترفع `ValueError` إذا خرج منه.', 'Write `safe_join(folder, name)`: it returns the full path if it stays inside the folder, and raises a `ValueError` if it leaves it.'),
      'from pathlib import Path\n\ndef safe_join(folder, name):\n    return Path(folder) / name\n', { test: 'ok = safe_join("up", "a/b.txt")\nassert ok == Path("up").resolve() / "a" / "b.txt", str(ok)\nfor bad in ["../x.txt", "a/../../x.txt", "/etc/passwd"]:\n    try:\n        safe_join("up", bad)\n    except ValueError:\n        pass\n    else:\n        assert False, "let through: " + bad' },
      [B('`resolve()` تحسب `..` قبل الفحص.', '`resolve()` works out the `..` before the check.'), B('`if not p.is_relative_to(folder): raise ValueError(...)`', '`if not p.is_relative_to(folder): raise ValueError(...)`')],
      'from pathlib import Path\n\ndef safe_join(folder, name):\n    folder = Path(folder).resolve()\n    p = (folder / name).resolve()\n    if not p.is_relative_to(folder):\n        raise ValueError(f"{name!r} is outside the folder")\n    return p\n')
  ],
  code: [
    C(B('جرد مجلد: العدد والحجم لكل امتداد', 'A folder survey: count and size per extension'),
      `from collections import defaultdict
from pathlib import Path

# a trial folder; in real life: Path.home() / "Downloads"
base = Path("survey")
for name, size in [("a.pdf", 120_000), ("b.PDF", 80_000), ("img/c.jpg", 2_400_000), ("img/d.jpg", 900_000), ("README", 300)]:
    f = base / name
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_bytes(b"0" * size)

counts, sizes = defaultdict(int), defaultdict(int)
for p in base.rglob("*"):
    if p.is_file():
        ext = p.suffix.lower() or "(none)"
        counts[ext] += 1
        sizes[ext] += p.stat().st_size

for ext in sorted(sizes, key=sizes.get, reverse=True):
    print(f"{ext:<8}{counts[ext]:>4} files{sizes[ext] / 1_000_000:>8.2f} MB")`),
    C(B('بداية كل برنامج يستعمل ملفات', 'The start of every program that uses files'),
      `from pathlib import Path

HERE = Path(__file__).resolve().parent if "__file__" in globals() else Path.cwd()
DATA = HERE / "data"
OUT = HERE / "out"

def main():
    source = DATA / "orders.txt"
    if not source.is_file():
        print(f"Not found: data/{source.name} (looked in the folder of the program)")
        return 1
    OUT.mkdir(exist_ok=True)
    (OUT / "report.txt").write_text("done\\n", encoding="utf-8")
    return 0

print("exit code:", main())
DATA.mkdir(exist_ok=True)
(DATA / "orders.txt").write_text("1001\\n", encoding="utf-8")
print("exit code:", main(), "|", [p.name for p in OUT.iterdir()])`)
  ],
  words: [
    W('pathlib', 'وحدة مدمجة للمسارات، وفيها `Path`', 'a built-in module for paths; it holds `Path`', 'from pathlib import Path'),
    W('absolute path', 'مسار كامل يبدأ من جذر القرص', 'a full path from the root of the disk', 'C:/work/data/a.txt'),
    W('relative path', 'مسار يبدأ من المجلد الحالي', 'a path that starts from the present folder', 'data/a.txt'),
    W('suffix', 'امتداد الملف ومعه النقطة', 'the extension of a file, with its dot', 'Path("a.pdf").suffix'),
    W('stem', 'اسم الملف دون الامتداد', 'the file name without its extension', 'Path("a.pdf").stem'),
    W('glob', 'البحث عن ملفات بنمط في الاسم', 'finding files with a pattern in the name', 'folder.glob("*.csv")'),
    W('rglob', 'مثل `glob`، ويبحث أيضاً في كل ما تحت المجلد', 'like `glob`, and it also looks in everything below the folder', 'folder.rglob("*.csv")')
  ],
  read: [
    R('pathlib', 'https://docs.python.org/3/library/pathlib.html', 'اقرأ `Basic use`، ثم الجدول الذي يقارنها بـ `os.path` في الآخر.', 'Read `Basic use`, then the table at the end that compares it with `os.path`.'),
    R('Automate the Boring Stuff: Reading and Writing Files', 'https://automatetheboringstuff.com/3e/chapter10.html', 'اقرأ النصف الأول، عن المسارات والمجلد الحالي.', 'Read the first half, on paths and the present folder.')
  ],
  challenge: B('اكتب `tree.py`: يطبع شجرة مجلد مع مسافة لكل مستوى، ويتجاوز `.git` و`.venv` و`__pycache__`، ويكتب في الآخر عدد الملفات والمجلدات.',
    'Write `tree.py`: it prints the tree of a folder with an indent for each level, skips `.git`, `.venv` and `__pycache__`, and ends with the number of files and folders.'),
  quiz: [
    Q(B('كيف تبني مساراً يعمل على كل الأنظمة؟', 'How do you build a path that works on every system?'), ['Path("data") / "a.txt"', '"data" + "a.txt"', '"data\\a.txt"', 'Path("data") + "a.txt"'], B('علامة `/` بين أجزاء `Path` تضع الفاصل الصحيح لنظامك.', 'The sign `/` between the parts of a `Path` puts in the right separator for your system.')),
    T(B('ما ناتج `Path("docs/plan.v2.xlsx").stem`؟', 'What does `Path("docs/plan.v2.xlsx").stem` give?'), 'plan.v2', B('يُحذف الامتداد الأخير فقط، أي ما بعد آخر نقطة.', 'Only the last extension goes: what follows the last dot.'), null, 'from pathlib import Path\nprint(Path("docs/plan.v2.xlsx").stem)'),
    Q(B('برنامجك يقرأ `data/a.txt`، ويفشل من الجدول الليلي فقط. ما الإصلاح؟', 'Your program reads `data/a.txt`, and fails only from the night schedule. What is the fix?'), ['Path(__file__).resolve().parent / "data"', 'Path("data").resolve() / "a.txt"', 'Path("data/a.txt").exists()', 'Path.cwd() / "data" / "a.txt"'], B('الجدول يبدأ من مجلد آخر. و`cwd` و`resolve` وحدها تبدآن من ذلك المجلد نفسه، فلا تصلحان شيئاً.', 'The schedule starts in another folder. `cwd`, and `resolve` by itself, start from that very folder, so they fix nothing.')),
    Q(B('ماذا تفعل `mkdir(parents=True, exist_ok=True)` إذا كان المجلد موجوداً وفيه ملفات؟', 'What does `mkdir(parents=True, exist_ok=True)` do if the folder is there with files in it?'), [B('لا شيء، وتبقى الملفات', 'Nothing, and the files stay'), B('تمسح الملفات وتنشئه', 'Wipes the files and makes it'), B('ترفع `FileExistsError`', 'Raises `FileExistsError`'), B('تنشئ نسخة برقم 2', 'Makes a copy numbered 2')], B('`exist_ok` تعني: موجود؟ حسناً. لذلك تستطيع كتابتها في كل تشغيل.', '`exist_ok` means: it is there? Fine. So you can write it in every run.')),
    Q(B('أي نمط يجد `day_1.txt` و`day_7.txt` ولا يجد `day_10.txt`؟', 'Which pattern finds `day_1.txt` and `day_7.txt`, but not `day_10.txt`?'), ['day_?.txt', 'day_*.txt', 'day_.txt', '*_1.txt'], B('`?` حرف واحد بالضبط، و`*` أي عدد من الحروف.', '`?` is exactly one character, and `*` any number of them.')),
    T(B('أي دالة تبحث بنمط في المجلد **وكل ما تحته**؟', 'Which method searches with a pattern in the folder **and everything below**?'), ['rglob', 'rglob()', '.rglob()'], B('الحرف `r` من recursive. و`glob` تكتفي بالمجلد نفسه.', 'The `r` is for recursive. `glob` stays in the folder itself.')),
    Q(B('مستخدم أرسل ملفاً اسمه `../../app.py` فحفظته كما هو. ما الخطر؟', 'A user sent a file named `../../app.py` and you saved it as it is. What is the danger?'), [B('يستبدل ملفاً خارج المجلد', 'It replaces a file outside the folder'), B('لا يُحفظ الملف أبداً', 'The file is never saved'), B('يصبح الاسم أطول من اللازم', 'The name becomes too long'), B('يُحفظ بترميز آخر', 'It is saved in another encoding')], B('احسب المسار بـ `resolve()`، ثم تأكد بـ `is_relative_to` قبل الكتابة.', 'Work the path out with `resolve()`, then check with `is_relative_to` before writing.')),
    Q(B('لماذا تكتب التاريخ `2026-03-09` في أسماء الملفات؟', 'Why write the date as `2026-03-09` in file names?'), [B('ترتيب الأسماء يطابق الزمن', 'Sorting by name follows time'), B('Windows يرفض أي شكل غيره', 'Windows refuses other forms'), B('حجم الملف يصبح أصغر بكثير', 'The file takes less space'), B('بايثون لا تقرأ غيره', 'Python reads no other form')], B('السنة أولاً ثم الشهر ثم اليوم، من الأكبر إلى الأصغر.', 'The year first, then the month, then the day: from the largest to the smallest.')),
    O(B('رتّب خطوات حفظ ملف باسم جاء من مستخدم.', 'Put in order the steps to save a file whose name came from a user.'), [B('استبدل الحروف الممنوعة', 'Replace the forbidden characters'), B('احسب المسار الكامل بـ `resolve`', 'Work out the full path with `resolve`'), B('تأكد أنه داخل مجلدك', 'Check that it is inside your folder'), B('أضف رقماً إذا كان الاسم موجوداً', 'Add a number if the name is taken'), B('اكتب الملف', 'Write the file')], B('الفحص يأتي بعد حساب المسار النهائي، وقبل أي كتابة.', 'The check comes after the final path is known, and before any writing.'))
  ]
};
