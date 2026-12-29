// Python week 9, day 4 — copy, move, rename and delete without losing a file: what overwrites, plan first, dry run, backup, undo, dates and ages.
// Checked 2026-12-29 on Python 3.14 (Windows and the in-page Linux-like system) and docs.python.org (shutil, pathlib).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('انقل ورتّب دون أن تفقد ملفاً', 'Move and sort without losing a file'),
  goal: B('تنسخ وتنقل وتعيد تسمية مئات الملفات بأمان: خطة أولاً، ثم تجربة، ثم تنفيذ يمكن التراجع عنه.',
    'Copy, move and rename hundreds of files safely: a plan first, then a trial, then a run that can be undone.'),
  learn: [
    L(B('انسخ وانقل بـ `shutil`', 'Copy and move with `shutil`'),
      B('وحدة **`shutil`** للعمل على الملفات كاملة:\n\n| الأمر | ماذا يفعل |\n|---|---|\n| `shutil.copy2(a, b)` | ينسخ ملفاً ويحفظ تاريخه |\n| `shutil.copytree(a, b)` | ينسخ مجلداً بكل ما فيه |\n| `shutil.move(a, b)` | ينقل ملفاً أو مجلداً، حتى إلى قرص آخر |\n| `shutil.rmtree(a)` | **يحذف مجلداً بكل ما فيه** |\n\nإذا كانت `b` مجلداً موجوداً فالملف يدخل فيه باسمه. وإذا لم يكن المجلد موجوداً فالملف نفسه يأخذ ذلك الاسم. لذلك أنشئ المجلد قبل النقل دائماً.\n\nومنذ بايثون 3.14 تجد في `Path` نفسها `p.copy(b)` و`p.copy_into(folder)` و`p.move(b)` و`p.move_into(folder)`. وستجد `shutil` في كل كود تقرؤه، فتعلمها أولاً.',
        'The module **`shutil`** works on whole files:\n\n| Command | What it does |\n|---|---|\n| `shutil.copy2(a, b)` | copies a file and keeps its date |\n| `shutil.copytree(a, b)` | copies a folder with all that is in it |\n| `shutil.move(a, b)` | moves a file or a folder, even to another disk |\n| `shutil.rmtree(a)` | **deletes a folder with all that is in it** |\n\nIf `b` is a folder that exists, the file goes into it under its own name. If there is no such folder, the file itself takes that name. So always make the folder before you move.\n\nSince Python 3.14, `Path` has its own `p.copy(b)`, `p.copy_into(folder)`, `p.move(b)` and `p.move_into(folder)`. You will meet `shutil` in all the code you read, so learn it first.'),
      `import shutil
from pathlib import Path

shutil.rmtree("lab4", ignore_errors=True)        # our own trial folder
base = Path("lab4")
base.mkdir()
(base / "offer.txt").write_text("v1", encoding="utf-8")

(base / "archive").mkdir()
shutil.copy2(base / "offer.txt", base / "archive")              # into the folder
shutil.copy2(base / "offer.txt", base / "archive" / "old.txt")  # under a new name
shutil.move(base / "offer.txt", base / "missing")               # no such folder!

for p in sorted(base.rglob("*")):
    kind = "folder" if p.is_dir() else "file"
    print(f"{kind:<7}{p.relative_to(base).as_posix()}")
print("our offer became a file named:", (base / "missing").name)`, null, { run: 1 }),
    L(B('متى يُمسح ملف بصمت؟', 'When is a file wiped in silence?'),
      B('اسمان متشابهان في مجلد واحد: واحد منهما يضيع. ومن يفعل ذلك؟\n\n- `shutil.copy2` و`shutil.move`: **يستبدلان الملف القديم بصمت**.\n- `p.rename(new)`: يستبدل بصمت على Linux وMac، ويرفع `FileExistsError` على Windows. برنامج جرّبته على جهازك قد يفقد ملفات على الخادم.\n- `p.replace(new)`: يستبدل على كل الأنظمة، وهذا قصده.\n\nلذلك لا تنقل أبداً دون سؤال `new.exists()`، ثم اختر: تجاوزه، أو أضف رقماً `(2)`. الدالة `free_name` من تدريب أمس تفعل ذلك.\n\nوعلى Windows وMac يُعد `A.txt` و`a.txt` ملفاً واحداً، وعلى Linux هما ملفان.',
        'Two equal names in one folder: one of them is lost. Who does that?\n\n- `shutil.copy2` and `shutil.move` **replace the old file in silence**.\n- `p.rename(new)` replaces in silence on Linux and Mac, and raises a `FileExistsError` on Windows. A program you tried on your machine may lose files on the server.\n- `p.replace(new)` replaces on every system, and that is its purpose.\n\nSo never move without asking `new.exists()`, then choose: skip it, or add a number, `(2)`. The function `free_name` from yesterday’s exercise does this.\n\nOn Windows and Mac, `A.txt` and `a.txt` count as one file; on Linux they are two.'),
      `import shutil
from pathlib import Path

shutil.rmtree("lab5", ignore_errors=True)
box = Path("lab5/box")
box.mkdir(parents=True)

def new(name, text):
    p = Path("lab5") / name
    p.write_text(text, encoding="utf-8")
    return p

shutil.move(new("a.txt", "the contract"), box / "a.txt")
shutil.move(new("a.txt", "a shopping list"), box / "a.txt")
print("without asking:", [p.read_text(encoding="utf-8") for p in box.iterdir()])

def move_safe(src, folder):
    dst, n = folder / src.name, 2
    while dst.exists():
        dst = folder / f"{src.stem} ({n}){src.suffix}"
        n += 1
    shutil.move(src, dst)
    return dst.name

print(move_safe(new("a.txt", "third"), box), "|", move_safe(new("a.txt", "fourth"), box))
print("files kept:", sorted(p.name for p in box.iterdir()))`, null, { run: 1 }),
    L(B('افصل الخطة عن التنفيذ', 'Keep the plan apart from the action'),
      B('هذه أهم فكرة في الأسبوع. لا تجعل الحلقة نفسها تقرر وتنقل. اكتب دالتين:\n\n1. `make_plan(folder)`: تنظر وتعيد قائمة أزواج `(من، إلى)`. **لا تلمس شيئاً**.\n2. `apply_plan(plan)`: تنفذ القائمة.\n\nوبينهما ترى الخطة. هذه هي **التجربة الجافة** (dry run): البرنامج يطبع ما **كان سيفعله** ولا يفعله. اجعلها هي **المبدئية**، والتنفيذ الحقيقي يحتاج إلى كلمة صريحة: `--apply`.\n\nثلاث فوائد: تختبر القرارات دون ملفات، وتكتشف الخطأ وهو سطر على الشاشة وليس 500 ملف في غير مكانه، وتحفظ الخطة فتتراجع عنها.',
        'This is the most important idea of the week. Do not let one loop both decide and move. Write two functions:\n\n1. `make_plan(folder)`: it looks, and returns a list of pairs `(from, to)`. **It touches nothing.**\n2. `apply_plan(plan)`: it carries the list out.\n\nBetween the two you see the plan. This is a **dry run**: the program prints what it **would** do and does not do it. Make it the **default**, and let the real run need a clear word: `--apply`.\n\nThree gains: you test the decisions without files, you find a mistake while it is a line on the screen and not 500 files in the wrong place, and you can save the plan and undo it.'),
      `import shutil
from pathlib import Path

GROUPS = {"images": {".jpg", ".png"}, "documents": {".pdf", ".docx"}}

def group_of(path):
    for group, endings in GROUPS.items():
        if path.suffix.lower() in endings:
            return group
    return "other"

def make_plan(folder):
    """Look only: a list of (from, to)."""
    files = sorted(p for p in Path(folder).iterdir() if p.is_file())
    return [(p, p.parent / group_of(p) / p.name) for p in files]

def apply_plan(plan):
    for src, dst in plan:
        dst.parent.mkdir(exist_ok=True)
        shutil.move(src, dst)

shutil.rmtree("lab6", ignore_errors=True)
Path("lab6").mkdir()
for name in ["cat.jpg", "cv.pdf", "logo.PNG", "notes.md"]:
    (Path("lab6") / name).write_text("x", encoding="utf-8")

plan = make_plan("lab6")
for src, dst in plan:
    print(f"would move {src.name:<10} -> {dst.parent.name}/")
print("nothing moved yet:", len(list(Path("lab6").glob("*.*"))), "files")

apply_plan(plan)
print("after --apply:", sorted(p.name for p in Path("lab6").iterdir()))`, null, { run: 1 }),
    L(B('التراجع والنسخة الاحتياطية', 'Undo and backup'),
      B('الخطة قائمة أزواج، إذن التراجع هو القائمة نفسها **معكوسة**: من `إلى` إلى `من`، وبالترتيب العكسي. احفظها في JSON قبل التنفيذ، فيصبح للأداة أمر `--undo`.\n\nوإذا كان البرنامج **يغير محتوى** الملفات فلا تكفي الأسماء، وتحتاج إلى نسخة احتياطية قبل البدء: مجلد فيه التاريخ، و`copy2` أو `copytree`.\n\nوالحذف آخر ما تفعله. بدلاً من `unlink`، انقل إلى مجلد `_trash` فيه التاريخ، واحذفه بيدك بعد أسبوع. و`unlink` و`rmtree` لا يمران على سلة المحذوفات: ما حُذف بهما انتهى.\n\nوقبل أي `rmtree` اسأل: هل بنيت هذا المسار من متغير؟ إذا كان المتغير فارغاً فقد يصبح المسار هو المجلد كله.',
        'The plan is a list of pairs, so the undo is the same list **turned around**: from `to` back to `from`, in reverse order. Save it as JSON before you act, and the tool gains a command `--undo`.\n\nIf the program **changes what is inside** files, names are not enough, and you need a backup before you begin: a folder with the date in its name, and `copy2` or `copytree`.\n\nDeleting is the last thing you do. In place of `unlink`, move to a folder `_trash` with the date, and delete it by hand a week later. `unlink` and `rmtree` do not go through the recycle bin: what they delete is gone.\n\nBefore any `rmtree`, ask: did I build this path from a variable? If the variable is empty, the path may be the whole folder.'),
      `import json
import shutil
from pathlib import Path

shutil.rmtree("lab7", ignore_errors=True)
base = Path("lab7")
(base / "done").mkdir(parents=True)
for name in ["a.txt", "b.txt"]:
    (base / name).write_text(name, encoding="utf-8")

plan = [(base / n, base / "done" / n) for n in ["a.txt", "b.txt"]]

log = base / "undo.json"                          # written BEFORE anything moves
log.write_text(json.dumps([[str(a), str(b)] for a, b in plan], indent=2), encoding="utf-8")
for src, dst in plan:
    shutil.move(src, dst)
print("moved: ", sorted(p.name for p in (base / "done").iterdir()))

def undo(log):
    back = 0
    for src, dst in reversed(json.loads(log.read_text(encoding="utf-8"))):
        if Path(dst).exists() and not Path(src).exists():
            shutil.move(dst, src)
            back += 1
    log.unlink()
    return back

print("undone:", undo(log), sorted(p.name for p in base.glob("*.txt")))`, null, { run: 1 }),
    L(B('العمر والحجم: `stat`', 'Age and size: `stat`'),
      B('`p.stat()` تعطيك معلومات الملف: `st_size` الحجم بالبايت، و`st_mtime` **وقت آخر تعديل** بالثواني منذ سنة 1970.\n\nعمر الملف بالأيام: `(time.time() - p.stat().st_mtime) / 86400`. وهذا يكفي لأشهر مهمة: «احذف السجلات الأقدم من 30 يوماً».\n\nانتبه إلى ثلاثة أشياء:\n\n1. التاريخ هو تاريخ **التعديل** وليس الإنشاء. والملف المنسوخ بـ `copy` يأخذ تاريخ اليوم، وبـ `copy2` يبقي القديم.\n2. ابقِ دائماً آخر عدد من النسخ مهما كان عمرها. إذا توقف النسخ شهراً حذف برنامجك كل ما عندك.\n3. الحجم بالبايت: اقسم على 1,000,000 للميغابايت.',
        '`p.stat()` gives you the facts of a file: `st_size`, the size in bytes, and `st_mtime`, the **modification time** in seconds since the year 1970.\n\nThe age of a file in days is `(time.time() - p.stat().st_mtime) / 86400`. That is enough for a famous job: “delete logs older than 30 days”.\n\nTake care with three things:\n\n1. The date is that of the last **change**, not of the creation. A file copied with `copy` gets the date of today, and with `copy2` it keeps the old one.\n2. Always keep the last few backups, whatever their age. If the backups stopped for a month, your program would delete all that you have.\n3. The size is in bytes: divide by 1,000,000 for megabytes.'),
      `import os
import shutil
import time
from pathlib import Path

shutil.rmtree("lab8", ignore_errors=True)
base = Path("lab8")
base.mkdir()
DAY = 86400
now = time.time()
for name, days in [("mon.bak", 90), ("tue.bak", 45), ("wed.bak", 40), ("thu.bak", 2)]:
    p = base / name
    p.write_text("x" * 2000, encoding="utf-8")
    os.utime(p, (now - days * DAY,) * 2)              # pretend that it is old

def too_old(folder, days, keep):
    """Files older than the limit, but the newest 'keep' always stay."""
    files = sorted(Path(folder).iterdir(), key=lambda p: p.stat().st_mtime, reverse=True)
    return [p for p in files[keep:] if now - p.stat().st_mtime > days * DAY]

print("keep 1:", [p.name for p in too_old(base, 30, keep=1)])
print("keep 3:", [p.name for p in too_old(base, 30, keep=3)])
print("size:", sum(p.stat().st_size for p in base.iterdir()) / 1000, "KB")`, null, { run: 1 })
  ],
  practice: [
    P('أنشئ مجلد تجربة فيه 20 ملفاً فارغاً بامتدادات مختلفة، بحلقة. **كل تجارب اليوم فيه**.', 'Make a trial folder with 20 empty files of different extensions, with a loop. **All of today’s trials happen in it.**', 'لا تجرّب أبداً على ملفاتك الحقيقية أول مرة.', 'Never try things on your real files the first time.'),
    P('انقل ملفاً إلى مجلد لم تنشئه، وانظر ماذا حدث.', 'Move a file to a folder that you did not make, and see what happens.', 'لا مجلد. صار الملف نفسه بهذا الاسم.', 'No folder. The file itself now has that name.'),
    P('اكتب `rename_all.py` يضيف التاريخ في أول كل اسم، بتجربة جافة أولاً.', 'Write `rename_all.py`: it adds the date at the start of each name, with a dry run first.', 'شغّله مرتين. هل أضاف التاريخ مرتين؟ افحص البداية قبل الإضافة.', 'Run it twice. Did it add the date twice? Check the start before you add.'),
    P('احفظ الخطة في JSON، ونفذها، ثم تراجع. قارن المجلد قبل وبعد.', 'Save the plan as JSON, carry it out, then undo it. Compare the folder before and after.', 'القائمتان متطابقتان: `sorted(p.name for p in folder.iterdir())`.', 'The two lists are equal: `sorted(p.name for p in folder.iterdir())`.'),
    P('انسخ ملفاً قديماً بـ `shutil.copy` ثم بـ `shutil.copy2`، وقارن التاريخ.', 'Copy an old file with `shutil.copy` and then with `shutil.copy2`, and compare the dates.', 'الأول بتاريخ اليوم، والثاني بالتاريخ القديم.', 'The first has the date of today, the second the old date.'),
    P('اكتب ثلاثة أسئلة تسألها لنفسك قبل تشغيل أي برنامج يحذف.', 'Write three questions to ask yourself before you run any program that deletes.', 'مثلاً: هل رأيت القائمة؟ هل عندي نسخة؟ من أين جاء المسار؟', 'For example: have I seen the list? Do I have a copy? Where did the path come from?')
  ],
  drills: [
    D(B('اكتب `move_all(src, dst)`: تنقل كل الملفات (وليس المجلدات) من مجلد إلى آخر، وتنشئه إذا لزم، وتعيد عددها.', 'Write `move_all(src, dst)`: it moves all files (not folders) from one folder to another, makes it if needed, and returns how many there were.'),
      'import shutil\nfrom pathlib import Path\n\ndef move_all(src, dst):\n    n = 0\n    for p in Path(src).iterdir():\n        shutil.move(p, dst)\n        n += 1\n    return n\n', { test: 'shutil.rmtree("f1", ignore_errors=True)\nPath("f1/in/sub").mkdir(parents=True)\nfor n in "ab":\n    (Path("f1/in") / (n + ".txt")).write_text(n)\nassert move_all("f1/in", "f1/out") == 2\nassert sorted(p.name for p in Path("f1/out").iterdir()) == ["a.txt", "b.txt"], "both files go into the folder out"\nassert Path("f1/in/sub").is_dir(), "the folder sub stays"' },
      [B('`Path(dst).mkdir(parents=True, exist_ok=True)` قبل الحلقة.', '`Path(dst).mkdir(parents=True, exist_ok=True)` before the loop.'), B('خذ قائمة الملفات أولاً: `[p for p in ... if p.is_file()]`.', 'Take the list of files first: `[p for p in ... if p.is_file()]`.')],
      'import shutil\nfrom pathlib import Path\n\ndef move_all(src, dst):\n    dst = Path(dst)\n    dst.mkdir(parents=True, exist_ok=True)\n    files = [p for p in Path(src).iterdir() if p.is_file()]\n    for p in files:\n        shutil.move(p, dst / p.name)\n    return len(files)\n'),
    D(B('اكتب `plan(names)` **دون ملفات**: تأخذ أسماء وتعيد قائمة `(الاسم، المجلد)`. `.jpg` و`.png` إلى `images`، و`.pdf` إلى `documents`، والباقي `other`.', 'Write `plan(names)` **without files**: it takes names and returns a list of `(name, folder)`. `.jpg` and `.png` go to `images`, `.pdf` to `documents`, the rest to `other`.'),
      'from pathlib import Path\n\ndef plan(names):\n    return []\n', { test: 'got = plan(["a.jpg", "B.PDF", "c.PNG", "README", "x.tar.gz"])\nassert got == [("a.jpg", "images"), ("B.PDF", "documents"), ("c.PNG", "images"), ("README", "other"), ("x.tar.gz", "other")], str(got)\nassert plan([]) == []' },
      [B('قاموس من الامتداد إلى المجلد، و`get(ext, "other")`.', 'A dictionary from extension to folder, and `get(ext, "other")`.'), B('`Path(name).suffix.lower()`', '`Path(name).suffix.lower()`')],
      'from pathlib import Path\n\nFOLDER = {".jpg": "images", ".png": "images", ".pdf": "documents"}\n\ndef plan(names):\n    return [(n, FOLDER.get(Path(n).suffix.lower(), "other")) for n in names]\n'),
    D(B('اكتب `copy_safe(src, folder)`: تنسخ الملف إلى المجلد دون أن تمسح ملفاً موجوداً، بإضافة ` (2)` ثم ` (3)`، وتعيد الاسم الجديد.', 'Write `copy_safe(src, folder)`: it copies the file into the folder without wiping one that is there, adding ` (2)`, then ` (3)`, and returns the new name.'),
      'import shutil\nfrom pathlib import Path\n\ndef copy_safe(src, folder):\n    src = Path(src)\n    shutil.copy2(src, Path(folder) / src.name)\n    return src.name\n', { test: 'shutil.rmtree("f3", ignore_errors=True)\nPath("f3/box").mkdir(parents=True)\nPath("f3/a.txt").write_text("one")\ngot = [copy_safe("f3/a.txt", "f3/box") for _ in range(3)]\nassert got == ["a.txt", "a (2).txt", "a (3).txt"], str(got)\nassert len(list(Path("f3/box").iterdir())) == 3\nassert Path("f3/a.txt").exists(), "copy, not move"' },
      [B('حلقة `while dst.exists():` فيها عدّاد.', 'A loop `while dst.exists():` with a counter in it.'), B('`dst = folder / f"{src.stem} ({n}){src.suffix}"`', '`dst = folder / f"{src.stem} ({n}){src.suffix}"`')],
      'import shutil\nfrom pathlib import Path\n\ndef copy_safe(src, folder):\n    src, folder = Path(src), Path(folder)\n    dst, n = folder / src.name, 2\n    while dst.exists():\n        dst = folder / f"{src.stem} ({n}){src.suffix}"\n        n += 1\n    shutil.copy2(src, dst)\n    return dst.name\n'),
    D(B('اكتب `undo(plan)`: الخطة قائمة `(من، إلى)` نُفذت من قبل. أعد كل ملف إلى مكانه، وأعد عدد ما رجع. لا تمسح ملفاً جديداً ظهر في المكان القديم.', 'Write `undo(plan)`: the plan is a list of `(from, to)` that was carried out. Put each file back and return how many came back. Do not wipe a new file that appeared in the old place.'),
      'import shutil\nfrom pathlib import Path\n\ndef undo(plan):\n    return 0\n', { test: 'shutil.rmtree("f4", ignore_errors=True)\nPath("f4/box").mkdir(parents=True)\nfor n in ["a", "b"]:\n    (Path("f4/box") / n).write_text("old " + n)\nPath("f4/b").write_text("new b")\nassert undo([("f4/a", "f4/box/a"), ("f4/b", "f4/box/b"), ("f4/c", "f4/box/c")]) == 1\nassert Path("f4/a").read_text() == "old a"\nassert Path("f4/b").read_text() == "new b", "the new file was wiped"' },
      [B('اعكس القائمة، وانقل من الثاني إلى الأول.', 'Reverse the list, and move from the second to the first.'), B('الشرط: `Path(dst).exists() and not Path(src).exists()`.', 'The condition: `Path(dst).exists() and not Path(src).exists()`.')],
      'import shutil\nfrom pathlib import Path\n\ndef undo(plan):\n    back = 0\n    for src, dst in reversed(plan):\n        if Path(dst).exists() and not Path(src).exists():\n            shutil.move(dst, src)\n            back += 1\n    return back\n'),
    D(B('اكتب `to_delete(files, now, days, keep)`: `files` قائمة `(الاسم، وقت التعديل بالثواني)`. أعد أسماء الأقدم من `days` يوماً مرتبة أبجدياً، لكن أحدث `keep` ملفات تبقى دائماً.', 'Write `to_delete(files, now, days, keep)`: `files` is a list of `(name, modification time in seconds)`. Return the names of those older than `days` days in alphabetical order, but the newest `keep` files always stay.'),
      'def to_delete(files, now, days, keep):\n    return []\n', { test: 'D = 86400\nnow = 1000 * D\nfiles = [("c", now - 50 * D), ("a", now - 90 * D), ("d", now - 1 * D), ("b", now - 40 * D)]\nassert to_delete(files, now, 30, 1) == ["a", "b", "c"], str(to_delete(files, now, 30, 1))\nassert to_delete(files, now, 30, 3) == ["a"]\nassert to_delete(files, now, 60, 0) == ["a"]\nassert to_delete([("x", now - 99 * D)], now, 30, 1) == [], "the last copy must stay"' },
      [B('رتّب من الأحدث إلى الأقدم، وتجاوز أول `keep`.', 'Sort from newest to oldest, and skip the first `keep`.'), B('`now - t > days * 86400`', '`now - t > days * 86400`')],
      'def to_delete(files, now, days, keep):\n    newest = sorted(files, key=lambda f: f[1], reverse=True)\n    return sorted(name for name, t in newest[keep:] if now - t > days * 86400)\n')
  ],
  code: [
    C(B('إعادة تسمية جماعية بتجربة جافة', 'Renaming many files, with a dry run'),
      `import shutil
from pathlib import Path

def plan_names(names, prefix):
    """IMG_7.jpg -> trip-001.jpg ... ; pure, so it is easy to test."""
    return [(n, f"{prefix}-{i:03d}{Path(n).suffix.lower()}") for i, n in enumerate(sorted(names), 1)]

def rename_all(folder, prefix, apply=False):
    folder = Path(folder)
    plan = plan_names([p.name for p in folder.iterdir() if p.is_file()], prefix)
    old, new = {a for a, _ in plan}, [b for _, b in plan]
    clash = [b for b in new if (folder / b).exists() and b not in old]
    if clash:
        raise FileExistsError(f"already there: {clash}")
    if apply:                                   # two steps, so that names cannot collide
        for a, b in plan:
            (folder / a).rename(folder / (b + ".part"))
        for _, b in plan:
            (folder / (b + ".part")).rename(folder / b)
    return plan

shutil.rmtree("photos", ignore_errors=True)
Path("photos").mkdir()
for name in ["IMG_9.JPG", "IMG_2.jpg", "IMG_31.jpg"]:
    (Path("photos") / name).write_text(name)

for a, b in rename_all("photos", "trip"):
    print(f"{a:<12} -> {b}")
rename_all("photos", "trip", apply=True)
print(sorted(p.name for p in Path("photos").iterdir()))`),
    C(B('نسخة احتياطية بتاريخ اليوم قبل أي تغيير', 'A backup with a date before any change'),
      `import shutil
import time
from pathlib import Path

def backup(folder, to="backups"):
    folder = Path(folder)
    stamp = time.strftime("%Y-%m-%d_%H%M%S")
    target = Path(to) / f"{folder.name}_{stamp}"
    n = 2
    while target.exists():
        target = Path(to) / f"{folder.name}_{stamp}_{n}"
        n += 1
    shutil.copytree(folder, target)
    before = sorted((p.relative_to(folder), p.stat().st_size) for p in folder.rglob("*") if p.is_file())
    after = sorted((p.relative_to(target), p.stat().st_size) for p in target.rglob("*") if p.is_file())
    if before != after:
        raise RuntimeError("the copy is not complete; stop here")
    return target

Path("work/2026").mkdir(parents=True, exist_ok=True)
Path("work/2026/a.txt").write_text("important", encoding="utf-8")
copy = backup("work")
print("copied to a folder that starts with:", copy.name.split("_")[0])
print([p.relative_to(copy).as_posix() for p in copy.rglob("*.txt")])`)
  ],
  words: [
    W('shutil', 'وحدة مدمجة لنسخ الملفات والمجلدات ونقلها', 'a built-in module that copies and moves files and folders', 'shutil.copy2("a.txt", "box")'),
    W('overwrite', 'أن تكتب مكان ملف موجود فيضيع القديم', 'to write over a file that exists, losing the old one', 'shutil.move("a.txt", "box/a.txt")'),
    W('dry run', 'تشغيل يطبع ما سيفعله ولا يفعله', 'a run that prints what it would do and does not do it', 'python sort.py inbox'),
    W('undo log', 'ملف يسجل ما تغير حتى تتراجع عنه', 'a file that records the changes so that you can take them back', '[["a.txt", "box/a.txt"]]'),
    W('backup', 'نسخة تحفظها قبل التغيير', 'a copy that you keep before a change', 'shutil.copytree("work", "backups/work_2026-03-09")'),
    W('modification time', 'وقت آخر تعديل للملف', 'when the file was last changed', 'p.stat().st_mtime')
  ],
  read: [
    R('shutil', 'https://docs.python.org/3/library/shutil.html', 'اقرأ أول قسم حتى `move`، وانظر ماذا تفعل كل دالة إذا كان الهدف موجوداً.', 'Read the first section up to `move`, and see what each does when the target exists.'),
    R('Automate the Boring Stuff: Organizing Files', 'https://automatetheboringstuff.com/3e/chapter11.html', 'فصل كامل عن النسخ والنقل والحذف، ومشروع في آخره.', 'A whole chapter on copying, moving and deleting, with a project at the end.')
  ],
  challenge: B('اكتب `clean_downloads.py`: ينقل من مجلد التنزيلات ما لم يتغير منذ 60 يوماً إلى `_old/YYYY-MM`، بتجربة جافة مبدئية وأمر `--apply` وأمر `--undo`، ولا يلمس ملفاً حجمه يتغير الآن (تنزيل لم يكتمل).',
    'Write `clean_downloads.py`: it moves what has not changed for 60 days from your downloads folder to `_old/YYYY-MM`, with a dry run by default, an `--apply` and an `--undo`. It leaves alone a file whose size is changing right now (a download in progress).'),
  quiz: [
    Q(B('`shutil.move("a.txt", "box")` ولا يوجد مجلد اسمه `box`. ماذا يحدث؟', '`shutil.move("a.txt", "box")`, and there is no folder named `box`. What happens?'), [B('يصبح اسم الملف `box`', 'The file is now named `box`'), B('يُنشأ المجلد ويدخله الملف', 'The folder is made and the file goes in'), B('يظهر `FileNotFoundError`', 'A `FileNotFoundError` shows'), B('لا يحدث أي شيء', 'Nothing happens at all')], B('لا يوجد مجلد، إذن الكلمة اسم جديد. أنشئ المجلد أولاً.', 'There is no folder, so the word is a new name. Make the folder first.')),
    Q(B('أي سطر يستبدل ملفاً موجوداً بصمت على كل الأنظمة؟', 'Which line replaces an existing file in silence on every system?'), ['shutil.copy2(a, b)', 'open(b, "x")', 'Path(b).mkdir()', 'Path(b).touch()'], B('النسخ والنقل في `shutil` لا يسألان. اسأل أنت بـ `exists()`.', 'Copying and moving in `shutil` do not ask. You ask, with `exists()`.')),
    Q(B('جرّبت `p.rename(new)` على Windows فرفضت لأن الملف موجود. ماذا تفعل على خادم Linux؟', 'You tried `p.rename(new)` on Windows and it refused, as the file exists. What does it do on a Linux server?'), [B('تستبدل القديم بصمت', 'Replaces the old one in silence'), B('ترفض بالخطأ نفسه', 'Refuses with the same error'), B('تضيف رقماً إلى الاسم', 'Adds a number to the name'), B('تنقل الملف إلى السلة', 'Moves the file to the bin')], B('سلوك مختلف بين النظامين. لذلك لا تعتمد على الرفض، وافحص بنفسك.', 'The two systems behave differently. So do not count on the refusal; check yourself.')),
    T(B('أي دالة في `shutil` تنسخ ملفاً **وتحفظ تاريخ تعديله**؟', 'Which function in `shutil` copies a file **and keeps its modification time**?'), ['copy2', 'shutil.copy2', 'copy2()', 'shutil.copy2()'], B('أما `copy` فيأخذ الملف الجديد تاريخ اليوم.', 'With `copy`, the new file gets the date of today.')),
    Q(B('لماذا تكون التجربة الجافة هي المبدئية؟', 'Why is the dry run the default?'), [B('من نسي الخيار لا يخسر شيئاً', 'Whoever forgets the option loses nothing'), B('لأنها أسرع من التنفيذ', 'Because it is faster than the real run'), B('لأن بايثون تطلب ذلك', 'Because Python asks for it'), B('حتى لا يُكتب سجل', 'So that no log is written')], B('الخطأ الشائع هو النسيان، فاجعل نتيجته بلا ضرر.', 'Forgetting is the common mistake, so make its result harmless.')),
    Q(B('متى تكتب ملف التراجع؟', 'When do you write the undo log?'), [B('قبل نقل أول ملف', 'Before the first file moves'), B('بعد نقل آخر ملف', 'After the last file has moved'), B('عندما يطلب المستخدم التراجع', 'When the user asks for an undo'), B('في اليوم التالي للتنفيذ', 'On the day after the run')], B('إذا توقف البرنامج في المنتصف، فأنت أحوج ما تكون إلى هذا الملف.', 'If the program stops halfway, that is when you need the file most.')),
    T(B('ملف عمره 3 أيام. كم ثانية؟ اكتب الرقم.', 'A file is 3 days old. How many seconds? Write the number.'), ['259200', '259,200'], B('اليوم 86400 ثانية، أي 24 × 60 × 60، والناتج ثلاثة أمثالها.', 'A day is 86400 seconds, that is 24 × 60 × 60, and the answer is three times that.'), null, 'print(3 * 24 * 60 * 60)'),
    Q(B('برنامج يحذف النسخ الأقدم من 30 يوماً. توقف النسخ منذ شهرين. ماذا بقي؟', 'A program deletes backups older than 30 days. The backups stopped two months ago. What is left?'), [B('لا شيء، إلا إذا أبقيت الأحدث دائماً', 'Nothing, unless the newest always stay'), B('كل النسخ القديمة كما هي دون أي تغيير', 'All of the old backups, as they were'), B('نسخة واحدة من كل أسبوع', 'One backup of each week'), B('آخر 30 نسخة دائماً', 'The last 30 backups, always')], B('الشرط بالعمر وحده خطير. أضف `keep`: آخر عدد من النسخ يبقى مهما كان عمره.', 'A rule on age alone is dangerous. Add `keep`: the last few stay, whatever their age.')),
    O(B('رتّب عمل أداة تنظم مجلداً.', 'Put in order the work of a tool that sorts a folder.'), [B('ابنِ الخطة دون لمس أي ملف', 'Build the plan without touching a file'), B('اعرض الخطة على المستخدم', 'Show the plan to the user'), B('احفظ ملف التراجع', 'Save the undo log'), B('انقل الملفات', 'Move the files'), B('اطبع ملخصاً بالأعداد', 'Print a summary with counts')], B('كل خطوة قبل النقل يمكن التوقف عندها دون خسارة.', 'You can stop at any step before the move and lose nothing.'))
  ]
};
