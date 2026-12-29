// Python week 9, day 5 — walking a tree while skipping folders, searching inside files, sha256 and duplicates, zip files, checking a copy.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (os.walk, pathlib.Path.walk, hashlib.file_digest, zipfile).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ابحث واكتشف المكرر واضغط', 'Search, find duplicates and zip'),
  goal: B('تمشي في شجرة مجلدات وتتجاوز ما لا يهم، وتبحث داخل الملفات، وتجد المكرر ببصمته، وتضغط مجلداً وتتأكد من النسخة.',
    'Walk a tree of folders and skip what does not matter, search inside files, find duplicates by their fingerprint, zip a folder and check the copy.'),
  learn: [
    L(B('امشِ في الشجرة: `os.walk`', 'Walk the tree: `os.walk`'),
      B('`rglob("*")` تدخل كل مجلد، حتى `.venv` و`node_modules` وفيهما آلاف الملفات. إذا أردت أن **تتجاوز** مجلداً كاملاً فاستعمل **`os.walk`**.\n\nفي كل دورة تعطيك ثلاثة أشياء: مسار المجلد الحالي، وقائمة المجلدات فيه، وقائمة الملفات.\n\nوالحيلة في قائمة المجلدات: إذا حذفت منها اسماً **في مكانها** فلن يدخله. لذلك تكتب `dirs[:] = [...]` وليس `dirs = [...]`. الثانية تصنع قائمة جديدة لا يراها `os.walk`.\n\nومنذ بايثون 3.12 توجد `Path.walk()` بالفكرة نفسها، وتعطيك المسار من نوع `Path`.\n\nومعنى recursive أي «يدخل في كل مستوى»، وهي فكرة الدالة التي تستدعي نفسها من الأسبوع السادس.',
        '`rglob("*")` goes into every folder, even `.venv` and `node_modules` with their thousands of files. To **skip** a whole folder, use **`os.walk`**.\n\nEach round gives you three things: the path of the present folder, the list of folders in it, and the list of files.\n\nThe trick is in the list of folders: remove a name from it **in place** and it is not entered. So you write `dirs[:] = [...]`, not `dirs = [...]`. The second makes a new list that `os.walk` does not see.\n\nSince Python 3.12 there is `Path.walk()` with the same idea, which gives you the path as a `Path`.\n\nRecursive means “goes into every level”, the idea of the function that calls itself, from week 6.'),
      `import os
from pathlib import Path

for name in ["app.py", "lib/tools.py", "docs/a.md", ".venv/lib/x.py", ".venv/lib/y.py", ".git/config"]:
    p = Path("proj") / name
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text("print(1)\\n", encoding="utf-8")

SKIP = {".git", ".venv", "node_modules", "__pycache__"}

def my_files(folder):
    for root, dirs, files in os.walk(folder):
        dirs[:] = sorted(d for d in dirs if d not in SKIP)
        for name in sorted(files):
            yield Path(root) / name

print("rglob sees:", sum(1 for p in Path("proj").rglob("*") if p.is_file()))
print("we see:    ", [p.relative_to("proj").as_posix() for p in my_files("proj")])`, null, { run: 1 }),
    L(B('ابحث داخل الملفات', 'Search inside files'),
      B('هذا ما يفعله `Ctrl+Shift+F` في VS Code: كل الملفات، وكل السطور، ومن وجد يطبع **المسار ورقم السطر**.\n\nثلاث قواعد تجعله يعمل على مجلد حقيقي:\n\n1. ابحث في الامتدادات النصية فقط. قراءة فيديو سطراً سطراً لا معنى لها.\n2. `errors="replace"` حتى لا يوقفك ملف واحد بترميز غريب. مسموحة هنا لأنك تعرض ولا تحفظ.\n3. أمسك `PermissionError` وأكمل، واعرض في الآخر عدد ما تجاوزته. البحث الذي يخفي ما لم يقرأه يعطيك ثقة كاذبة.\n\nواستعمال مفيد جداً: البحث عن أسرار نُسيت في الكود قبل رفعه.',
        'This is what `Ctrl+Shift+F` does in VS Code: all files, all lines, and each match prints **the path and the line number**.\n\nThree rules make it work on a real folder:\n\n1. Look only in text extensions. There is no sense in reading a video line by line.\n2. `errors="replace"`, so that one file in an odd encoding does not stop you. It is allowed here because you show and do not save.\n3. Catch `PermissionError` and go on, and at the end show how many you skipped. A search that hides what it did not read gives you false confidence.\n\nA very useful case: looking for secrets left in the code before you upload it.'),
      `from pathlib import Path

TEXT = {".py", ".txt", ".md", ".toml", ".env", ".json"}
MARKS = ("password", "api_key", "secret", "token")

def search(folder, words):
    """Yield (path, line number, line) for each line that has one of the words."""
    for p in sorted(Path(folder).rglob("*")):
        if not p.is_file() or (p.suffix.lower() not in TEXT and p.name != ".env"):
            continue
        with p.open(encoding="utf-8", errors="replace") as f:
            for n, line in enumerate(f, 1):
                if any(w in line.lower() for w in words):
                    yield p, n, line.strip()

base = Path("code")
(base / "old").mkdir(parents=True, exist_ok=True)
(base / "app.py").write_text("import os\\nkey = os.environ['API_KEY']\\nprint(1)\\n", encoding="utf-8")
(base / "old" / "test.py").write_text("print(2)\\npassword = 'not-a-real-one'\\n", encoding="utf-8")
(base / "logo.png").write_bytes(b"token")

for p, n, line in search(base, MARKS):
    name, _, value = line.partition("=")
    print(f"{p.relative_to(base).as_posix()}:{n}  {name.strip()} = ...")`, null, { run: 1 }),
    L(B('البصمة: هل الملفان متطابقان؟', 'The fingerprint: are two files the same?'),
      B('الاسم لا يخبرك بشيء: `plan.pdf` و`plan (2).pdf` قد يكونان الملف نفسه، وقد لا يكونان.\n\n**البصمة** (hash) نص قصير يُحسب من محتوى الملف كله. المحتوى نفسه يعطي البصمة نفسها دائماً، وتغيير حرف واحد يغيرها كلها. ولا يمكن الرجوع من البصمة إلى الملف.\n\nالوحدة `hashlib`، والنوع المعتاد `sha256`. ومنذ بايثون 3.11 تكفي `hashlib.file_digest(f, "sha256")` مع ملف مفتوح بـ `"rb"`: تقرأ على **قطع**، فلا يمتلئ الجهاز بملف كبير.\n\nوللبصمة استعمال ثان: مواقع التنزيل تكتب `sha256` بجوار الملف. احسبها عندك وقارن، فتعرف أن الملف وصل كما هو ولم يغيره أحد.\n\nولا تستعمل `md5` لهذا الغرض الثاني، لأن من يقصد الخداع يستطيع أن يصنع ملفين لهما البصمة نفسها.',
        'A name tells you nothing: `plan.pdf` and `plan (2).pdf` may be the same file, or may not.\n\nA **hash** is a short text worked out from the whole content of a file. The same content always gives the same hash, and one changed letter changes all of it. You cannot go back from the hash to the file.\n\nThe module is `hashlib`, and the usual kind is `sha256`. Since Python 3.11, `hashlib.file_digest(f, "sha256")` is enough, with a file opened in `"rb"`: it reads in **chunks**, so a large file does not fill the machine.\n\nA hash has a second use: download sites print the `sha256` next to a file. Work it out on your side and compare, and you know the file arrived as it was, changed by nobody.\n\nDo not use `md5` for this second purpose, as someone who means to deceive can make two files with the same hash.'),
      `import hashlib
from pathlib import Path

def file_hash(path):
    with open(path, "rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()

Path("plan.txt").write_text("Meet Sara at 10", encoding="utf-8")
Path("plan (2).txt").write_text("Meet Sara at 10", encoding="utf-8")
Path("plan_new.txt").write_text("Meet Sara at 11", encoding="utf-8")

for name in ("plan.txt", "plan (2).txt", "plan_new.txt"):
    print(f"{name:<14}{file_hash(name)[:16]}...")

print("length:", len(file_hash("plan.txt")), "characters, for any size of file")
print("same file?", file_hash("plan.txt") == file_hash("plan (2).txt"))`, null, { run: 1 }),
    L(B('ابحث عن المكرر بذكاء', 'Find duplicates the clever way'),
      B('عندك 20 ألف صورة. حساب بصمة كل واحدة يعني قراءة القرص كله.\n\nوالحيلة: **ملفان مختلفان في الحجم لا يمكن أن يتطابقا**. ومعرفة الحجم لا تحتاج إلى قراءة الملف. إذن:\n\n1. اجمع الملفات في قاموس حسب **الحجم**.\n2. اترك كل حجم فيه ملف واحد.\n3. احسب البصمة للباقي فقط، واجمع حسب البصمة.\n\nهذا نمط عام: ابدأ بفحص رخيص يستبعد الأكثرية، ثم الفحص الغالي لمن بقي.\n\nولا تحذف المكرر من البرنامج. اعرض المجموعات مع المساحة التي ستعود، أو انقل الزائد إلى مجلد كما تعلمت أمس. والملفات الفارغة كلها «متطابقة»، فتجاهلها.',
        'You have 20 thousand photos. A hash for each means reading the whole disk.\n\nThe trick: **two files of different sizes cannot be the same**. And knowing the size needs no reading. So:\n\n1. Group the files in a dictionary by **size**.\n2. Drop each size with one file in it.\n3. Work out the hash only for the rest, and group by hash.\n\nThis is a general pattern: begin with a cheap check that rules most out, then use the costly check on what is left.\n\nDo not delete duplicates from the program. Show the groups with the space you would get back, or move the extra ones to a folder as you learned yesterday. Empty files are all “the same”, so leave them out.'),
      `import hashlib
from collections import defaultdict
from pathlib import Path

hashed = 0

def file_hash(path):
    global hashed
    hashed += 1
    with open(path, "rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()

def duplicates(folder):
    """Groups of files with the same content; the first of each group is the one to keep."""
    by_size = defaultdict(list)
    for p in sorted(Path(folder).rglob("*")):
        if p.is_file() and p.stat().st_size > 0:
            by_size[p.stat().st_size].append(p)
    by_hash = defaultdict(list)
    for group in by_size.values():
        if len(group) > 1:                       # the cheap check comes first
            for p in group:
                by_hash[file_hash(p)].append(p)
    return [g for g in by_hash.values() if len(g) > 1]

base = Path("pics")
for name, body in [("a.jpg", "cat"), ("b/copy.jpg", "cat"), ("c.jpg", "dog"), ("d.jpg", "a long one"), ("e.jpg", ""), ("f.jpg", "")]:
    (base / name).parent.mkdir(parents=True, exist_ok=True)
    (base / name).write_text(body, encoding="utf-8")

for keep, *extra in duplicates(base):
    print("keep", keep.name, "| extra:", [p.relative_to(base).as_posix() for p in extra],
          "| bytes back:", sum(p.stat().st_size for p in extra))
print("files:", 6, "| hashes worked out:", hashed)`, null, { run: 1 }),
    L(B('اضغط وفك الضغط', 'Zip and unzip'),
      B('`zipfile.ZipFile(name, "w", zipfile.ZIP_DEFLATED)` ينشئ أرشيفاً مضغوطاً. ودون المدخل الثالث يجمع الملفات **دون ضغط**، وهذا خطأ شائع.\n\n`z.write(path, arcname)` تضيف ملفاً. و`arcname` هو الاسم **داخل** الأرشيف. إذا تركته دخل المسار الكامل بمجلدات جهازك.\n\nوللقراءة: `z.namelist()` الأسماء، و`z.testzip()` تفحص السلامة وتعيد `None` إذا كان سليماً، و`z.extractall(folder)` تفك الضغط.\n\nولمجلد كامل يكفي سطر: `shutil.make_archive("backup", "zip", folder)`.\n\nوأرشيف وصلك من غيرك: افحص الأسماء ومجموع `file_size` قبل الفك. ملف صغير قد يصبح مئات الغيغابايت، واسمه المعروف zip bomb.\n\nو**النسخة التي لم تجرب استرجاعها ليست نسخة**. فك الضغط في مجلد جديد وقارن.',
        '`zipfile.ZipFile(name, "w", zipfile.ZIP_DEFLATED)` makes a compressed archive. Without the third input it gathers the files **without compressing them**, a common mistake.\n\n`z.write(path, arcname)` adds a file. `arcname` is the name **inside** the archive. If you leave it out, the whole path goes in, with the folders of your machine.\n\nTo read: `z.namelist()` gives the names, `z.testzip()` checks that it is sound and returns `None` if so, and `z.extractall(folder)` unpacks it.\n\nFor a whole folder, one line is enough: `shutil.make_archive("backup", "zip", folder)`.\n\nWith an archive from someone else, check the names and the sum of `file_size` before you unpack. A small file may become hundreds of gigabytes; it is known as a zip bomb.\n\nAnd **a backup you never tried to restore is not a backup**. Unpack it into a new folder and compare.'),
      `import shutil
import zipfile
from pathlib import Path

shutil.rmtree("back", ignore_errors=True)
base = Path("month")
(base / "raw").mkdir(parents=True, exist_ok=True)
(base / "report.txt").write_text("Riyadh 1200\\n" * 500, encoding="utf-8")
(base / "raw" / "a.csv").write_text("id;total\\n1;50\\n", encoding="utf-8")

with zipfile.ZipFile("month.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for p in sorted(base.rglob("*")):
        if p.is_file():
            z.write(p, p.relative_to(base))

with zipfile.ZipFile("month.zip") as z:
    print(z.namelist(), "| sound:", z.testzip() is None)
    before = sum(i.file_size for i in z.infolist())
    after = sum(i.compress_size for i in z.infolist())
    print("smaller:", after < before / 10, "| too large to unpack?", before > 500_000_000)
    z.extractall("back")

same = all((Path("back") / p.relative_to(base)).read_bytes() == p.read_bytes()
           for p in base.rglob("*") if p.is_file())
print("restored and equal:", same)`, null, { run: 1 })
  ],
  practice: [
    P('اكتب بحثاً عن كلمة في مجلد مشاريعك، وقارن النتيجة بـ `Ctrl+Shift+F`.', 'Write a search for a word in your projects folder, and compare the result with `Ctrl+Shift+F`.', 'العدد نفسه، إذا تجاوزت المجلدات نفسها.', 'The same number, if you skip the same folders.'),
    P('جرّب `dirs = [...]` بدلاً من `dirs[:] = [...]` في `os.walk`.', 'Try `dirs = [...]` in place of `dirs[:] = [...]` in `os.walk`.', 'يدخل `.venv` رغم كل شيء، ودون أي خطأ.', 'It enters `.venv` all the same, with no error at all.'),
    P('شغّل باحث المكرر على مجلد التنزيلات. القراءة فقط.', 'Run the duplicate finder on your downloads folder. Reading only.', 'كم ميغابايت ستعود؟ انظر إلى الأسماء قبل أن تحذف بيدك.', 'How many megabytes would you get back? Look at the names before you delete by hand.'),
    P('غيّر حرفاً واحداً في ملف نصي، وقارن بصمته قبل وبعد.', 'Change one letter in a text file and compare its hash before and after.', 'البصمة كلها تتغير، وليس حرفاً منها.', 'The whole hash changes, not one letter of it.'),
    P('اضغط مجلداً مرة بـ `ZIP_DEFLATED` ومرة دونه، ثم اضغط مجلد صور JPG.', 'Zip a folder once with `ZIP_DEFLATED` and once without, then zip a folder of JPG photos.', 'النص يصغر كثيراً، والصور لا تصغر لأنها مضغوطة من قبل.', 'Text shrinks a lot; photos do not, as they are compressed already.'),
    P('في الطرفية: `Get-FileHash plan.txt`، وقارنها ببصمة بايثون.', 'In the terminal: `Get-FileHash plan.txt`, and compare it with the hash from Python.', 'متطابقتان، والفرق في الحروف الكبيرة فقط.', 'They are equal; only the capital letters differ.')
  ],
  drills: [
    D(B('اكتب `files_in(folder, skip)`: قائمة مرتبة بالمسارات النسبية (بـ `/`) لكل الملفات، دون دخول المجلدات التي اسمها في `skip`.', 'Write `files_in(folder, skip)`: a sorted list of the relative paths (with `/`) of all files, without entering folders whose name is in `skip`.'),
      'import os\nfrom pathlib import Path\n\ndef files_in(folder, skip):\n    out = []\n    for root, dirs, files in os.walk(folder):\n        dirs = [d for d in dirs if d not in skip]\n        for name in files:\n            out.append(name)\n    return sorted(out)\n', { test: 'for n in ["a.py", "lib/b.py", ".venv/c.py", "lib/.venv/deep/d.py"]:\n    p = Path("g1") / n\n    p.parent.mkdir(parents=True, exist_ok=True)\n    p.write_text("x")\nassert files_in("g1", {".venv"}) == ["a.py", "lib/b.py"], str(files_in("g1", {".venv"}))\nassert len(files_in("g1", set())) == 4' },
      [B('غيّر القائمة في مكانها: `dirs[:] = ...`.', 'Change the list in place: `dirs[:] = ...`.'), B('`(Path(root) / name).relative_to(folder).as_posix()`', '`(Path(root) / name).relative_to(folder).as_posix()`')],
      'import os\nfrom pathlib import Path\n\ndef files_in(folder, skip):\n    out = []\n    for root, dirs, files in os.walk(folder):\n        dirs[:] = [d for d in dirs if d not in skip]\n        for name in files:\n            out.append((Path(root) / name).relative_to(folder).as_posix())\n    return sorted(out)\n'),
    D(B('اكتب `grep(path, word)`: قائمة `(رقم السطر، السطر)` لكل سطر فيه الكلمة، دون فرق بين الحروف الكبيرة والصغيرة. بايت غريب لا يوقفها.', 'Write `grep(path, word)`: a list of `(line number, line)` for each line that holds the word, in capital or small letters. An odd byte does not stop it.'),
      'def grep(path, word):\n    return []\n', { test: 'with open("g2.txt", "wb") as f:\n    f.write(b"Total 5\\n\\xff\\xfe bad\\nsub-TOTAL 7\\n")\nassert grep("g2.txt", "total") == [(1, "Total 5"), (3, "sub-TOTAL 7")], str(grep("g2.txt", "total"))\nassert grep("g2.txt", "none") == []' },
      [B('`open(path, encoding="utf-8", errors="replace")`', '`open(path, encoding="utf-8", errors="replace")`'), B('`enumerate(f, 1)`، وقارن بـ `lower()` في الطرفين.', '`enumerate(f, 1)`, and compare with `lower()` on both sides.')],
      'def grep(path, word):\n    with open(path, encoding="utf-8", errors="replace") as f:\n        return [(n, line.rstrip("\\n")) for n, line in enumerate(f, 1) if word.lower() in line.lower()]\n'),
    D(B('اكتب `same(a, b)`: هل محتوى الملفين متطابق؟ قارن الحجم أولاً، ثم البصمة.', 'Write `same(a, b)`: do the two files have the same content? Compare the size first, then the hash.'),
      'import hashlib\nfrom pathlib import Path\n\ndef same(a, b):\n    return Path(a).stat().st_size == Path(b).stat().st_size\n', { test: 'for n, t in [("g3a", "cat"), ("g3b", "cat"), ("g3c", "dog"), ("g3d", "horse")]:\n    Path(n).write_text(t)\nassert same("g3a", "g3b") is True\nassert same("g3a", "g3c") is False, "the same size is not enough"\nassert same("g3a", "g3d") is False' },
      [B('دالة صغيرة `digest(path)` تفتح بـ `"rb"`.', 'A small function `digest(path)` that opens with `"rb"`.'), B('`hashlib.file_digest(f, "sha256").hexdigest()`', '`hashlib.file_digest(f, "sha256").hexdigest()`')],
      'import hashlib\nfrom pathlib import Path\n\ndef digest(path):\n    with open(path, "rb") as f:\n        return hashlib.file_digest(f, "sha256").hexdigest()\n\ndef same(a, b):\n    if Path(a).stat().st_size != Path(b).stat().st_size:\n        return False\n    return digest(a) == digest(b)\n'),
    D(B('اكتب `candidates(sizes)`: تأخذ قاموس `{الاسم: الحجم}` وتعيد مجموعات الأسماء المرتبة التي لها الحجم نفسه، دون الفارغ ودون الحجم الذي فيه ملف واحد.', 'Write `candidates(sizes)`: it takes a dictionary `{name: size}` and returns the sorted groups of names with the same size, without empty files and without sizes that have one file.'),
      'def candidates(sizes):\n    return []\n', { test: 'got = candidates({"a": 10, "b": 7, "c": 10, "d": 0, "e": 0, "f": 7, "g": 3})\nassert got == [["a", "c"], ["b", "f"]], str(got)\nassert candidates({}) == []' },
      [B('قاموس من الحجم إلى قائمة الأسماء: `setdefault`.', 'A dictionary from size to a list of names: `setdefault`.'), B('ثم `sorted(sorted(g) for g in groups.values() if len(g) > 1)`.', 'Then `sorted(sorted(g) for g in groups.values() if len(g) > 1)`.')],
      'def candidates(sizes):\n    groups = {}\n    for name, size in sizes.items():\n        if size > 0:\n            groups.setdefault(size, []).append(name)\n    return sorted(sorted(g) for g in groups.values() if len(g) > 1)\n'),
    D(B('اكتب `zip_folder(folder, target)`: تضغط كل الملفات بأسماء نسبية إلى المجلد، مع ضغط حقيقي، وتعيد عددها.', 'Write `zip_folder(folder, target)`: it zips all files under names relative to the folder, really compressed, and returns how many there were.'),
      'import zipfile\nfrom pathlib import Path\n\ndef zip_folder(folder, target):\n    with zipfile.ZipFile(target, "w") as z:\n        for p in Path(folder).rglob("*"):\n            z.write(p)\n    return 0\n', { test: 'Path("g5/sub").mkdir(parents=True, exist_ok=True)\nPath("g5/a.txt").write_text("hello " * 1000)\nPath("g5/sub/b.txt").write_text("b")\nassert zip_folder("g5", "g5.zip") == 2, "count files only"\nwith zipfile.ZipFile("g5.zip") as z:\n    assert sorted(z.namelist()) == ["a.txt", "sub/b.txt"], str(z.namelist())\n    assert z.getinfo("a.txt").compress_size < 1000, "it is not compressed"\n    assert z.testzip() is None' },
      [B('المدخل الثالث `zipfile.ZIP_DEFLATED`.', 'The third input is `zipfile.ZIP_DEFLATED`.'), B('`z.write(p, p.relative_to(folder))` للملفات فقط.', '`z.write(p, p.relative_to(folder))` for files only.')],
      'import zipfile\nfrom pathlib import Path\n\ndef zip_folder(folder, target):\n    files = [p for p in Path(folder).rglob("*") if p.is_file()]\n    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:\n        for p in files:\n            z.write(p, p.relative_to(folder))\n    return len(files)\n')
  ],
  code: [
    C(B('ما الذي تغير بين تشغيلين؟', 'What changed between two runs?'),
      `import hashlib
from pathlib import Path

def snapshot(folder):
    """{relative path: hash}; save it as JSON to compare tomorrow."""
    out = {}
    for p in sorted(Path(folder).rglob("*")):
        if p.is_file():
            with p.open("rb") as f:
                out[p.relative_to(folder).as_posix()] = hashlib.file_digest(f, "sha256").hexdigest()
    return out

def compare(old, new):
    return {
        "added": sorted(new.keys() - old.keys()),
        "removed": sorted(old.keys() - new.keys()),
        "changed": sorted(k for k in old.keys() & new.keys() if old[k] != new[k]),
    }

base = Path("site")
base.mkdir(exist_ok=True)
for p in base.iterdir():
    p.unlink()
for name in ("index.html", "about.html", "old.html"):
    (base / name).write_text(name, encoding="utf-8")
before = snapshot(base)

(base / "about.html").write_text("new text", encoding="utf-8")
(base / "old.html").unlink()
(base / "news.html").write_text("hi", encoding="utf-8")
print(compare(before, snapshot(base)))`),
    C(B('تأكد من ملف نزّلته', 'Check a file that you downloaded'),
      `import hashlib
from pathlib import Path

def check(path, expected):
    """Compare with the sha256 printed on the official download page."""
    with open(path, "rb") as f:
        got = hashlib.file_digest(f, "sha256").hexdigest()
    return got == expected.strip().lower()

Path("setup.bin").write_bytes(b"hello")
official = "2CF24DBA5FB0A30E26E83B2AC5B9E29E1B161E5C1FA7425E73043362938B9824"

print("as published:", check("setup.bin", official))
Path("setup.bin").write_bytes(b"hello!")
print("after one byte more:", check("setup.bin", official))`)
  ],
  words: [
    W('os.walk', 'تمر على كل المجلدات وتعطيك ما في كل واحد', 'goes through all folders and gives you what is in each', 'for root, dirs, files in os.walk("proj"):'),
    W('recursive', 'يدخل في كل المستويات، مجلداً داخل مجلد', 'goes into every level, folder inside folder', 'folder.rglob("*")'),
    W('hash', 'بصمة قصيرة تُحسب من محتوى الملف', 'a short fingerprint worked out from the content', 'sha256: 2cf24dba5fb0...'),
    W('hashlib', 'وحدة مدمجة تحسب البصمات', 'a built-in module that works out hashes', 'hashlib.file_digest(f, "sha256")'),
    W('duplicate file', 'ملف له محتوى ملف آخر تماماً', 'a file with exactly the content of another', 'plan.pdf, plan (2).pdf'),
    W('chunk', 'قطعة من ملف كبير تقرؤها في كل مرة', 'a piece of a large file, read one at a time', 'f.read(65536)'),
    W('zipfile', 'وحدة مدمجة لملفات zip', 'a built-in module for zip files', 'zipfile.ZipFile("a.zip")'),
    W('archive', 'ملف واحد يجمع ملفات كثيرة', 'one file that holds many files', 'month.zip')
  ],
  read: [
    R('hashlib: file hashing', 'https://docs.python.org/3/library/hashlib.html#file-hashing', 'المثال القصير لـ `file_digest`.', 'The short example of `file_digest`.'),
    R('zipfile', 'https://docs.python.org/3/library/zipfile.html', 'اقرأ `ZipFile` والتحذير عن الأرشيفات غير الموثوقة.', 'Read `ZipFile` and the warning about archives you do not trust.')
  ],
  challenge: B('اكتب `verify_backup.py`: يأخذ مجلداً وملف zip له، ويقارن بصمة كل ملف دون فك الضغط على القرص (`z.open(name)`)، ويطبع الناقص والمختلف، ويخرج بالرقم 1 إذا وجد فرقاً.',
    'Write `verify_backup.py`: it takes a folder and its zip file, compares the hash of each file without unpacking to the disk (`z.open(name)`), prints what is missing or different, and exits with 1 if there is a difference.'),
  quiz: [
    Q(B('كيف تمنع `os.walk` من دخول `.venv`؟', 'How do you stop `os.walk` from entering `.venv`?'), ['dirs[:] = [d for d in dirs if d != ".venv"]', 'dirs = [d for d in dirs if d != ".venv"]', 'files = [f for f in files if f != ".venv"]', 'os.walk(folder, skip=[".venv", ".git"])'], B('التغيير يجب أن يكون في القائمة نفسها التي يقرؤها `os.walk`، وليس في قائمة جديدة.', 'The change must be in the very list that `os.walk` reads, not in a new one.')),
    Q(B('ملفان لهما الحجم نفسه بالضبط. ماذا تعرف؟', 'Two files have exactly the same size. What do you know?'), [B('ربما يتطابقان', 'They may be the same'), B('هما متطابقان بالتأكيد', 'They are surely the same'), B('هما مختلفان بالتأكيد', 'They are surely different'), B('لهما التاريخ نفسه', 'They have the same date')], B('الحجم المختلف ينفي، والحجم المتساوي يحتاج إلى البصمة.', 'A different size rules it out; an equal size needs the hash.')),
    T(B('مجلد فيه 5 ملفات بأحجام: 10 و10 و7 و3 و3. كم بصمة تحسب بالطريقة الذكية؟', 'A folder has 5 files of sizes 10, 10, 7, 3 and 3. How many hashes does the clever way work out?'), '4', B('الملف الذي حجمه 7 وحيد، فلا يحتاج إلى بصمة.', 'The file of size 7 is alone, so it needs no hash.'), null, 'from collections import Counter\nprint(sum(n for n in Counter([10, 10, 7, 3, 3]).values() if n > 1))'),
    Q(B('كم حرفاً في بصمة `sha256` لملف حجمه 4 غيغابايت؟', 'How many characters are in the `sha256` of a 4 GB file?'), ['64', '256', '4096', '1024'], B('الطول ثابت دائماً: 256 بت، أي 64 حرفاً، مهما كان حجم الملف.', 'The length is always the same: 256 bits, that is 64 characters, whatever the size.'), 'import hashlib\nprint(len(hashlib.sha256(b"x").hexdigest()))'),
    Q(B('ضغطت مجلداً نصياً ولم يصغر أبداً. ما السبب الغالب؟', 'You zipped a folder of text and it did not shrink at all. What is the likely cause?'), [B('نسيت `ZIP_DEFLATED`', 'You left out `ZIP_DEFLATED`'), B('الملفات نصية', 'The files are plain text'), B('الأسماء طويلة جداً', 'The names are too long'), B('المجلد فيه مجلدات', 'It has folders inside it')], B('المبدئي `ZIP_STORED`: يجمع الملفات في واحد دون أي ضغط.', 'The default is `ZIP_STORED`: it gathers without compressing.')),
    Q(B('فتحت الأرشيف فوجدت داخله `C/Users/Sara/work/a.txt`. ما الذي نقص؟', 'You opened the archive and found `C/Users/Sara/work/a.txt` in it. What was missing?'), [B('الاسم الثاني في `z.write`', 'The second name in `z.write`'), B('استدعاء `z.close()`', 'A call to `z.close()`'), B('الوضع `"a"` عند الفتح', 'The mode `"a"` on opening'), B('استدعاء `z.testzip()`', 'A call to `z.testzip()`')], B('`z.write(p, p.relative_to(base))` تعطي اسماً قصيراً داخل الأرشيف.', '`z.write(p, p.relative_to(base))` gives a short name inside the archive.')),
    T(B('ماذا تعيد `z.testzip()` إذا كان الأرشيف سليماً؟', 'What does `z.testzip()` return if the archive is sound?'), 'None', B('وإذا وجدت ملفاً تالفاً أعادت اسمه، فلا تكتب `if z.testzip():` وتظنها نجاحاً.', 'If it finds a damaged file, it returns its name; so do not take `if z.testzip():` for success.')),
    Q(B('متى تثق في نسختك الاحتياطية؟', 'When do you trust your backup?'), [B('بعد أن تسترجعها وتقارن', 'After you restore and compare it'), B('عندما ينتهي الضغط دون خطأ', 'When zipping ends with no error'), B('عندما يكون حجمها كبيراً', 'When it is large in size'), B('إذا كان تاريخها اليوم', 'If it has the date of today')], B('كثيرون اكتشفوا أن النسخة فارغة يوم احتاجوا إليها.', 'Many found out that the backup was empty on the day they needed it.')),
    O(B('رتّب خطوات البحث عن المكرر.', 'Put the steps of finding duplicates in order.'), [B('اجمع الملفات حسب الحجم', 'Group the files by size'), B('اترك الأحجام التي فيها ملف واحد', 'Drop the sizes with one file'), B('احسب بصمة الباقي', 'Work out the hash of the rest'), B('اجمع حسب البصمة', 'Group by hash'), B('اعرض المجموعات على المستخدم', 'Show the groups to the user')], B('الفحص الرخيص أولاً، والحذف قرار الإنسان.', 'The cheap check comes first, and deleting is a decision for a person.'))
  ]
};
