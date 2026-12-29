// Python week 9, day 6 — review, project (a folder organiser with a plan, a dry run, an undo log, duplicates and rules in TOML), test bank.
// Checked 2026-12-29 on Python 3.14; the solution was run with all the commands of the data and with --test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تبني أداة ترتب مجلداً مزدحماً بأمان: خطة، ثم تنفيذ، ثم تراجع، ثم تختبر نفسك.', 'Build a tool that sorts a crowded folder safely: a plan, then the run, then an undo, and then test yourself.'),
  review: [
    B('افتح داخل `with`، واكتب `encoding="utf-8"` في كل مرة. و`"w"` تمسح لحظة الفتح.', 'Open inside a `with`, and write `encoding="utf-8"` every time. `"w"` wipes at the moment of opening.'),
    B('ابنِ المسارات بـ `Path` و`/`، وابدأ من `Path(__file__).resolve().parent`.', 'Build paths with `Path` and `/`, starting from `Path(__file__).resolve().parent`.'),
    B('احفظ البيانات بكتابة ذرية: ملف مؤقت ثم `os.replace`. والملف التالف لا يُستبدل بفارغ.', 'Save data with an atomic write: a temporary file, then `os.replace`. Never replace a damaged file with an empty one.'),
    B('افصل الخطة عن التنفيذ. التجربة الجافة هي المبدئية، وملف التراجع يُكتب قبل النقل.', 'Keep the plan apart from the action. The dry run is the default, and the undo log is written before the move.'),
    B('النقل والنسخ يستبدلان بصمت. اسأل `exists()` أولاً وأضف رقماً.', 'Moving and copying replace in silence. Ask `exists()` first, and add a number.'),
    B('للمكرر: الحجم أولاً ثم `sha256`. وللنسخة الاحتياطية: استرجعها وقارن.', 'For duplicates: size first, then `sha256`. For a backup: restore it and compare.')
  ],
  project: B('**منظم المجلدات** (`organizer.py` ومعه `rules.toml`). مجلد التنزيلات فيه كل شيء مختلطاً. أداتك ترتبه حسب النوع والسنة، ولا تفقد ملفاً واحداً.\n\nالمطلوب:\n\n1. القواعد في `rules.toml`: أي امتداد إلى أي مجلد، وما يُتجاهل، وهل تُضاف السنة. وإذا لم يوجد الملف تعمل القيم المبدئية.\n2. `make_plan(folder, rules)` تعيد قائمة `(من، إلى)` **ولا تلمس شيئاً**.\n3. دون خيارات: تعرض الخطة فقط. ومع `--apply` تنقل.\n4. إذا كان الاسم موجوداً في الهدف تضيف ` (2)`.\n5. المكرر (محتوى متطابق) يذهب إلى `_duplicates` ولا يُحذف. ويبقى صاحب أقصر اسم.\n6. قبل النقل يُكتب ملف التراجع في `.organizer/`. و`--undo` يعيد آخر تشغيل، ويحذف المجلدات التي أصبحت فارغة.\n7. ملف لا يمكن نقله (مفتوح في برنامج آخر) لا يوقف الباقي، ويظهر في الآخر، ورقم الخروج 1.\n8. `--sample NAME` يصنع مجلد تجربة، ويرفض إذا كان المجلد موجوداً. و`--test` فيه عشرة اختبارات على الأقل في مجلد مؤقت.\n\n**لا تشغّلها على ملفاتك الحقيقية حتى تنجح كل الأوامر في البيانات.**',
    '**The folder organiser** (`organizer.py`, with `rules.toml`). A downloads folder has everything mixed together. Your tool sorts it by kind and year, and does not lose one file.\n\nWhat is needed:\n\n1. The rules are in `rules.toml`: which extension goes to which folder, what is ignored, and whether the year is added. With no file, the defaults work.\n2. `make_plan(folder, rules)` returns a list of `(from, to)` **and touches nothing**.\n3. With no options it only shows the plan. With `--apply` it moves.\n4. If the name is taken in the target, it adds ` (2)`.\n5. A duplicate (the same content) goes to `_duplicates` and is not deleted. The one with the shortest name stays.\n6. The undo log is written to `.organizer/` before the move. `--undo` takes back the last run and removes the folders that are now empty.\n7. A file that cannot be moved (open in another program) does not stop the rest; it shows at the end, and the exit code is 1.\n8. `--sample NAME` makes a trial folder, and refuses if the folder exists. `--test` has at least ten tests in a temporary folder.\n\n**Do not run it on your real files until all the commands in the data work.**'),
  data: `# commands, in this order
python organizer.py --sample inbox
python organizer.py inbox
python organizer.py inbox --apply
python organizer.py inbox
python organizer.py inbox --undo
python organizer.py inbox --undo
python organizer.py --test

# expected answers
Made 8 files in inbox
Plan (nothing was moved, add --apply to do it):
  cat.JPG           -> images/2025/cat.JPG
  cv (1).pdf        -> _duplicates/cv (1).pdf
  cv.pdf            -> documents/2025/cv.pdf
  logo.png          -> images/2026/logo.png
  notes             -> other/2026/notes
  offer.docx        -> documents/2026/offer.docx
  song.mp3          -> audio/2025/song.mp3
Moved: 7, failed: 0, duplicates hold 5 bytes
  _duplicates   1
  audio         1
  documents     2
  images        2
  other         1
Nothing to sort.
Put back: 7
Nothing to undo.
13 tests passed`,
  doneIf: [
    B('كل أمر في البيانات يعطي الجواب المتوقع بالترتيب.', 'Every command in the data gives the expected answer, in order.'),
    B('بعد `--undo` يعود المجلد كما كان: الأسماء نفسها ولا مجلدات فارغة.', 'After `--undo` the folder is as it was: the same names and no empty folders.'),
    B('تغيير `by_year = false` في `rules.toml` يغير الخطة دون لمس الكود.', 'Changing to `by_year = false` in `rules.toml` changes the plan without touching the code.'),
    B('ملف باسم موجود في الهدف لا يستبدل القديم.', 'A file whose name is taken in the target does not replace the old one.'),
    B('ملف مفتوح في Excel يظهر في قائمة ما لم يُنقل، والباقي يُنقل.', 'A file open in Excel shows in the list of what was not moved, and the rest is moved.'),
    B('الأداة تعمل من أي مجلد في الطرفية، وتجد `rules.toml` بجوارها.', 'The tool works from any folder of the terminal and finds the `rules.toml` next to it.')
  ],
  solution: B('1. الملف أربعة أجزاء: إعدادات، ثم **نظر**، ثم **تنفيذ**، ثم البرنامج. لا توجد دالة تنظر وتنقل معاً.\n2. `folder_for` نقية: اسم ووقت وقواعد، والناتج نص. لذلك تختبرها دون أي ملف.\n3. مجموعة `taken` في `make_plan` مهمة: ملفان في الخطة نفسها قد يطلبان الاسم نفسه، والقرص لا يعرف ذلك بعد.\n4. ملف التراجع يُكتب **قبل** أول نقل، وبكتابة ذرية. إذا انقطع البرنامج في المنتصف يعيد `--undo` ما نُقل، لأنه يتجاوز ما لم يتحرك.\n5. لكل تشغيل ملف تراجع برقم، فتستطيع أن تعود خطوة ثم خطوة.\n6. `rmdir` لا تحذف إلا مجلداً فارغاً، فهي آمنة. و`rmtree` غير موجودة في البرنامج كله، وهذا مقصود.\n7. `os.utime` في `--sample` تضع تاريخاً معروفاً، فيكون الناتج نفسه في كل يوم وعلى كل جهاز.\n8. الاختبارات في `tempfile.TemporaryDirectory()`: مجلد يُحذف وحده، فلا تلمس ملفاتك أبداً.',
    '1. The file has four parts: settings, then **looking**, then **acting**, then the program. No function both looks and moves.\n2. `folder_for` is pure: a name, a time and the rules go in, and a text comes out. So you test it without any file.\n3. The set `taken` in `make_plan` matters: two files of the same plan may want the same name, and the disk does not know it yet.\n4. The undo log is written **before** the first move, with an atomic write. If the program is cut halfway, `--undo` puts back what was moved, as it skips what did not move.\n5. Each run has its own numbered undo log, so you can go back one step and then another.\n6. `rmdir` deletes only an empty folder, so it is safe. `rmtree` appears nowhere in the program, on purpose.\n7. `os.utime` in `--sample` sets a known date, so the output is the same on every day and every machine.\n8. The tests run in a `tempfile.TemporaryDirectory()`: a folder that is deleted by itself, so they never touch your files.'),
  solutionCode: `# ----- organizer.py -----
"""organizer.py - sort a messy folder, safely.

    python organizer.py --sample inbox      make a trial folder
    python organizer.py inbox               show the plan, move nothing
    python organizer.py inbox --apply       move the files
    python organizer.py inbox --undo        put them back
    python organizer.py --test
"""
import hashlib
import json
import os
import shutil
import sys
import tempfile
import time
import tomllib
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATE = ".organizer"                     # the undo logs live here, inside the sorted folder
DUPLICATES = "_duplicates"
DEFAULTS = {
    "other": "other",
    "by_year": True,
    "ignore": [".part", ".crdownload", ".tmp"],
    "folders": {"documents": [".pdf", ".docx", ".txt"], "images": [".jpg", ".png"]},
}


# ---------- settings ----------

def read_rules(path):
    """The defaults, changed by rules.toml when there is one."""
    rules = dict(DEFAULTS)
    if Path(path).is_file():
        with open(path, "rb") as f:
            rules |= tomllib.load(f)
    unknown = rules.keys() - DEFAULTS.keys()
    if unknown:
        raise ValueError(f"unknown setting: {', '.join(sorted(unknown))}")
    return rules


def folder_for(name, mtime, rules):
    """Pure: 'cv.PDF' changed in 2025 -> 'documents/2025'."""
    ext = Path(name).suffix.lower()
    group = next((g for g, endings in rules["folders"].items() if ext in endings), rules["other"])
    return f"{group}/{time.localtime(mtime).tm_year}" if rules["by_year"] else group


# ---------- looking (touches nothing) ----------

def file_hash(path):
    with open(path, "rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def find_extra(files):
    """The duplicates only: of each group, the shortest name is kept."""
    by_size = defaultdict(list)
    for p in files:
        if p.stat().st_size > 0:
            by_size[p.stat().st_size].append(p)
    by_hash = defaultdict(list)
    for group in by_size.values():
        if len(group) > 1:
            for p in group:
                by_hash[file_hash(p)].append(p)
    extra = set()
    for group in by_hash.values():
        extra.update(sorted(group, key=lambda p: (len(p.name), p.name))[1:])
    return extra


def make_plan(folder, rules):
    """A list of (from, to), as paths relative to the folder."""
    files = sorted(p for p in folder.iterdir()
                   if p.is_file() and not p.name.startswith(".")
                   and p.suffix.lower() not in rules["ignore"])
    extra, taken, plan = find_extra(files), set(), []
    for p in files:
        target = DUPLICATES if p in extra else folder_for(p.name, p.stat().st_mtime, rules)
        new, n = Path(target) / p.name, 2
        while (folder / new).exists() or new in taken:
            new = Path(target) / f"{p.stem} ({n}){p.suffix}"
            n += 1
        taken.add(new)
        plan.append((p.name, new.as_posix()))
    return plan


# ---------- acting ----------

def write_json(path, data):
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8")
    os.replace(tmp, path)


def undo_logs(folder):
    """One log for each run, the newest last."""
    return sorted((folder / STATE).glob("undo-*.json"))


def apply_plan(folder, plan):
    """Write the undo log first, then move. Returns what could not be moved."""
    logs = undo_logs(folder)
    number = int(logs[-1].stem.split("-")[1]) + 1 if logs else 1
    (folder / STATE).mkdir(exist_ok=True)
    write_json(folder / STATE / f"undo-{number:04d}.json", plan)
    failed = []
    for src, dst in plan:
        try:
            (folder / dst).parent.mkdir(parents=True, exist_ok=True)
            shutil.move(folder / src, folder / dst)
        except OSError as e:                       # open in another program, no permission...
            failed.append(f"{src}: {type(e).__name__}")
    return failed


def undo(folder):
    """Take back the last run. Call it again for the one before."""
    logs = undo_logs(folder)
    if not logs:
        return None
    log, back = logs[-1], 0
    for src, dst in reversed(json.loads(log.read_text(encoding="utf-8"))):
        old, new = folder / src, folder / dst
        if new.exists() and not old.exists():
            shutil.move(new, old)
            back += 1
            for parent in new.parents:             # remove the folders that are now empty
                if parent == folder or any(parent.iterdir()):
                    break
                parent.rmdir()
    log.unlink()
    return back


# ---------- the program ----------

def summary(plan):
    counts = Counter(dst.split("/")[0] for _, dst in plan)
    return "\\n".join(f"  {name:<12}{n:>3}" for name, n in sorted(counts.items()))


def run(folder, action):
    if not folder.is_dir():
        print(f"Not a folder: {folder}")
        return 2
    if action == "--undo":
        back = undo(folder)
        print("Nothing to undo." if back is None else f"Put back: {back}")
        return 0
    plan = make_plan(folder, read_rules(HERE / "rules.toml"))
    if not plan:
        print("Nothing to sort.")
        return 0
    if action != "--apply":
        print("Plan (nothing was moved, add --apply to do it):")
        for src, dst in plan:
            print(f"  {src:<18}-> {dst}")
        return 0
    size = sum((folder / src).stat().st_size for src, dst in plan if dst.startswith(DUPLICATES))
    failed = apply_plan(folder, plan)
    write_json(folder / STATE / "report.json",
               {"moved": len(plan) - len(failed), "failed": failed, "duplicate_bytes": size})
    print(f"Moved: {len(plan) - len(failed)}, failed: {len(failed)}, duplicates hold {size} bytes")
    print(summary(plan))
    for line in failed:
        print("  not moved:", line)
    return 1 if failed else 0


def make_sample(folder):
    files = [("cv.pdf", "my cv", 2025), ("cv (1).pdf", "my cv", 2026), ("offer.docx", "offer", 2026),
             ("cat.JPG", "cat", 2025), ("logo.png", "logo", 2026), ("notes", "notes", 2026),
             ("song.mp3", "la la", 2025), ("film.part", "half", 2026)]
    folder.mkdir(parents=True)                     # stops if it exists: never touch a real folder
    for name, text, year in files:
        (folder / name).write_text(text, encoding="utf-8")
        when = time.mktime((year, 6, 15, 12, 0, 0, 0, 0, -1))
        os.utime(folder / name, (when, when))
    return len(files)


def tests():
    rules = read_rules("no such file")
    june = time.mktime((2025, 6, 15, 12, 0, 0, 0, 0, -1))
    assert folder_for("cv.PDF", june, rules) == "documents/2025"
    assert folder_for("README", june, rules) == "other/2025"
    assert folder_for("a.png", june, rules | {"by_year": False}) == "images"
    with tempfile.TemporaryDirectory() as tmp:
        box = Path(tmp) / "box"
        make_sample(box)
        before = sorted(p.name for p in box.iterdir())
        plan = make_plan(box, rules)
        assert sorted(p.name for p in box.iterdir()) == before           # looking touches nothing
        assert ("cv (1).pdf", "_duplicates/cv (1).pdf") in plan
        assert not any(src == "film.part" for src, _ in plan)
        assert apply_plan(box, plan) == []
        assert make_plan(box, rules) == []                               # a second run has no work
        (box / "cv.pdf").write_text("another cv", encoding="utf-8")
        os.utime(box / "cv.pdf", (june, june))
        second = make_plan(box, rules)
        assert second == [("cv.pdf", "documents/2025/cv (2).pdf")]       # the old cv.pdf stays
        apply_plan(box, second)
        assert undo(box) == 1                                            # the last run only
        (box / "cv.pdf").unlink()
        assert undo(box) == len(plan)
        assert sorted(p.name for p in box.iterdir() if p.name != STATE) == before
        assert undo(box) is None
    print("13 tests passed")
    return 0


def main(args):
    if args == ["--test"]:
        return tests()
    if len(args) == 2 and args[0] == "--sample":
        print(f"Made {make_sample(Path(args[1]))} files in {args[1]}")
        return 0
    if len(args) in (1, 2) and not args[0].startswith("-") and args[1:] in ([], ["--apply"], ["--undo"]):
        return run(Path(args[0]), args[1] if len(args) == 2 else "")
    print("Usage: python organizer.py FOLDER [--apply | --undo]")
    return 2


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except (OSError, ValueError) as e:
        print(f"Stopped: {e}", file=sys.stderr)
        sys.exit(1)

# ----- rules.toml -----
# which extension goes where; edit this file, not the program
by_year = true
other = "other"
ignore = [".part", ".crdownload", ".tmp"]

[folders]
documents = [".pdf", ".docx", ".txt"]
images = [".jpg", ".png"]
audio = [".mp3", ".wav"]
`,
  pitfalls: [
    B('النقل أثناء المرور على `iterdir()`. القائمة تتغير تحتك. خذها كاملة بـ `sorted` أو `list` أولاً.', 'Moving while you loop over `iterdir()`. The list changes under you. Take it whole first, with `sorted` or `list`.'),
    B('حذف المكرر من البرنامج مباشرة. خطأ واحد في المقارنة يضيع ملفات. انقله إلى مجلد، ثم احذف بيدك.', 'Deleting duplicates straight from the program. One mistake in the comparison loses files. Move them to a folder, then delete by hand.'),
    B('كتابة ملف التراجع في آخر العمل. إذا توقف البرنامج في المنتصف لم تجد ما ترجع به.', 'Writing the undo log at the end. If the program stops halfway, you have nothing to go back with.'),
    B('مسار نسبي لملف القواعد مثل `open("rules.toml")`. يعمل من مجلد البرنامج فقط، ويفشل من غيره.', 'A relative path for the rules, such as `open("rules.toml")`. It works only from the folder of the program and fails from others.')
  ],
  test: [
    Q(B('أي وضع يرفض الفتح إذا كان الملف موجوداً؟', 'Which mode refuses to open if the file exists?'), ['"x"', '"w"', '"a"', '"rb"'], B('يرفع `FileExistsError`، فيحمي ملفاً لا يجوز استبداله.', 'It raises a `FileExistsError`, and so protects a file that must not be replaced.')),
    T(B('الملف غير موجود، وفتحته بـ `"a"`. اكتب نعم أو لا: هل يُنشأ؟ `yes / no`', 'The file does not exist and you opened it with `"a"`. Is it made? `yes / no`'), 'yes', B('الأوضاع `"w"` و`"a"` و`"x"` تنشئ الملف، و`"r"` وحدها ترفض.', 'The modes `"w"`, `"a"` and `"x"` make the file; only `"r"` refuses.')),
    Q(B('لماذا نفتح الملف داخل `with`؟', 'Why do we open a file inside a `with`?'), [B('يُغلق حتى لو وقع خطأ', 'It is closed even if an error occurs'), B('تصبح القراءة أسرع', 'Reading becomes faster'), B('يُنشأ الملف إذا كان ناقصاً', 'The file is made if it is missing'), B('يُختار الترميز تلقائياً', 'The encoding is chosen by itself')], B('والإغلاق هو الذي يضمن وصول آخر ما كتبته إلى القرص.', 'And closing is what makes sure that the last thing you wrote reaches the disk.')),
    T(B('كم سطراً في الملف بعد `f.write("a")` ثم `f.write("b\\n")`؟ اكتب الرقم.', 'How many lines are in the file after `f.write("a")` and then `f.write("b\\n")`? Write the number.'), '1', B('`write` لا تضيف سطراً، فالناتج `ab` في سطر واحد.', '`write` adds no new line, so the result is `ab` on one line.'), null, 'print(len(("a" + "b\\n").splitlines()))'),
    Q(B('طبعت سطور ملف بـ `print(line)` فظهر سطر فارغ بعد كل سطر. لماذا؟', 'You printed the lines of a file with `print(line)` and an empty line shows after each. Why?'), [B('السطر يحمل `\\n` و`print` تضيف أخرى', 'The line has its `\\n`, and `print` adds one'), B('الملف نفسه فيه سطر فارغ بعد كل سطر', 'The file itself has an empty line after each line'), B('الترميز غير صحيح', 'The encoding is not right'), B('الملف فُتح مرتين', 'The file was opened twice')], B('استعمل `line.rstrip("\\n")`، أو `print(line, end="")`.', 'Use `line.rstrip("\\n")`, or `print(line, end="")`.')),
    Q(B('أي سطر يفتح صورة PNG للقراءة بشكل صحيح؟', 'Which line opens a PNG image for reading in the right way?'), ['open("a.png", "rb")', 'open("a.png", encoding="utf-8")', 'open("a.png", "r")', 'open("a.png", "wb")'], B('الصورة بايتات وليست نصاً، والسطر الأخير يمسحها.', 'An image is bytes, not text, and the last one wipes it.')),
    Q(B('`PermissionError` عند الكتابة في `sales.csv` على Windows. ما أول ما تفحصه؟', 'A `PermissionError` on writing to `sales.csv` on Windows. What do you check first?'), [B('هل الملف مفتوح في Excel؟', 'Is the file open in Excel?'), B('هل الملف مكتوب بترميز آخر؟', 'Is it in another encoding?'), B('هل الملف فارغ تماماً؟', 'Is the file quite empty?'), B('هل الاسم بالعربية؟', 'Is the name in Arabic?')], B('Excel يقفل الملف ما دام مفتوحاً فيه، فأغلقه وأعد المحاولة.', 'Excel locks the file for as long as it is open there.')),
    T(B('ما ناتج `Path("a/b/report.final.pdf").suffix`؟', 'What does `Path("a/b/report.final.pdf").suffix` give?'), '.pdf', B('الامتداد الأخير فقط، والنقطة تأتي معه دائماً.', 'Only the last extension, and the dot comes with it.'), null, 'from pathlib import Path\nprint(Path("a/b/report.final.pdf").suffix)'),
    Q(B('أي سطر يعطي مجلد البرنامج نفسه، مهما كان المجلد الحالي؟', 'Which line gives the folder of the program itself, whatever the present folder?'), ['Path(__file__).resolve().parent', 'Path.cwd().resolve().absolute()', 'Path(".").resolve()', 'Path.home() / "program"'], B('`cwd` والنقطة تتبعان الطرفية، و`__file__` يتبع الملف.', '`cwd` and the dot follow the terminal; `__file__` follows the file.')),
    Q(B('`Path("uploads") / "/etc/passwd"` تعطي ماذا؟', 'What does `Path("uploads") / "/etc/passwd"` give?'), [B('`/etc/passwd` وحده', '`/etc/passwd` alone'), B('`uploads/etc/passwd`', '`uploads/etc/passwd`'), B('خطأ `ValueError`', 'A `ValueError`'), B('مجلد `uploads` وحده', 'The folder `uploads` alone')], B('الجزء المطلق يلغي ما قبله. لذلك افحص كل اسم يأتي من الخارج.', 'An absolute part throws away what came before. So check each name that comes from outside.')),
    T(B('أي مدخل في `mkdir` ينشئ المجلدات الناقصة فوق المجلد المطلوب؟', 'Which input of `mkdir` makes the missing folders above the one you want?'), ['parents', 'parents=True'], B('أما `exist_ok=True` فتمنع الخطأ إذا كان المجلد موجوداً.', 'As for `exist_ok=True`, it prevents the error when the folder is already there.')),
    Q(B('مجلد فيه `a.csv` و`old/b.csv`. كم ملفاً تجد `glob("*.csv")`؟', 'A folder has `a.csv` and `old/b.csv`. How many files does `glob("*.csv")` find?'), ['1', '2', '0', '3'], B('تبحث في المجلد نفسه فقط، أما `rglob` فتجد الاثنين.', 'Only in the folder itself. `rglob` finds both of them.')),
    Q(B('`for p in folder.glob("*.txt"): p.rename(...)` تتصرف بشكل غريب أحياناً. ما العلاج؟', '`for p in folder.glob("*.txt"): p.rename(...)` sometimes behaves oddly. What is the cure?'), ['for p in list(folder.glob("*.txt")):', 'for p in folder.glob("*.*"):', 'for p in folder.rglob("*.txt"):', 'for p in reversed(folder.glob("*.txt")):'], B('خذ القائمة كاملة قبل أن تغير المجلد الذي تقرأ منه.', 'Take the whole list before you change the folder you are reading.')),
    Q(B('أي اسم ملف يرفضه Windows؟', 'Which file name does Windows refuse?'), ['report 10:30.txt', 'report_10-30.txt', 'report (2).txt', 'report.final.txt'], B('النقطتان `:` ممنوعتان، ومعها `< > " / \\ | ? *`.', 'The colon `:` is forbidden, and so are `< > " / \\ | ? *`.')),
    T(B('أكمل: `json.____(data, f, ensure_ascii=False)` تكتب في الملف المفتوح `f`.', 'Complete: `json.____(data, f, ensure_ascii=False)` writes to the open file `f`.'), 'dump', B('دون `s`: تكتب في ملف. و`dumps` تعيد نصاً.', 'Without the `s` it writes to a file. `dumps` returns a text.')),
    Q(B('أي قيمة لا تُكتب في JSON كما هي؟', 'Which value cannot be written to JSON as it is?'), ['{"Abha", "Taif"}', '["Abha", "Taif"]', '{"city": "Abha"}', 'None'], B('المجموعة `set` ترفع `TypeError`. حوّلها بـ `sorted`.', 'A `set` raises a `TypeError`. Convert it with `sorted`.')),
    Q(B('حفظت `(1, 2)` في JSON. ماذا تعيد القراءة؟', 'You saved `(1, 2)` as JSON. What does reading give back?'), ['[1, 2]', '(1, 2)', '"(1, 2)"', '{1, 2}'], B('في JSON نوع واحد للقيم المرتبة، وهو القائمة.', 'JSON has one type for ordered values, and that is the list.'), 'import json\nprint(json.loads(json.dumps((1, 2))))'),
    Q(B('أول تشغيل، ولا يوجد `data.json`. ما التصرف الصحيح؟', 'The first run, and there is no `data.json`. What is the right thing to do?'), [B('ابدأ بقيمة فارغة', 'Begin with an empty value'), B('أوقف البرنامج بخطأ', 'Stop the program with an error'), B('اطلب الملف من المستخدم', 'Ask the user for the file'), B('أعد المحاولة ثلاث مرات', 'Try again three times')], B('هذا طبيعي مرة واحدة. أما الملف التالف فحالة أخرى، وفيها تتوقف.', 'It is normal once. A damaged file is another case, and there you stop.')),
    O(B('رتّب ما يحدث في دورة حياة برنامج يتذكر.', 'Put in order the life of a program that remembers.'), [B('اقرأ الملف أو ابدأ فارغاً', 'Read the file or begin empty'), B('غيّر البيانات في الذاكرة', 'Change the data in memory'), B('حوّلها إلى نص JSON', 'Turn it into a JSON text'), B('اكتب في ملف مؤقت', 'Write to a temporary file'), B('ضعه مكان الأصلي', 'Put it in place of the real one')], B('القديم سليم حتى آخر خطوة، فلا يوجد وقت يكون فيه الملف ناقصاً.', 'The old one is whole until the last step, so there is no time when the file is cut short.')),
    Q(B('ما الخطر الذي تمنعه الكتابة الذرية؟', 'Which danger does an atomic write prevent?'), [B('ملف نصفه مكتوب', 'A half-written file'), B('ملف بترميز خاطئ', 'A file in the wrong encoding'), B('ملف باسم مكرر', 'A file with a repeated name'), B('ملف أكبر من اللازم', 'A file that is too large')], B('انقطاع أو خطأ في المنتصف يترك القديم كاملاً.', 'A cut or an error halfway leaves the old file whole.')),
    Q(B('لماذا TOML للإعدادات وليس JSON؟', 'Why TOML for settings and not JSON?'), [B('يقبل التعليقات ويسهل على الإنسان', 'It takes comments and is easy for people'), B('تكتبه بايثون من نفسها عند كل تشغيل', 'Python writes it by itself on each run'), B('حجمه أصغر على القرص', 'It is smaller on the disk'), B('يخفي كلمات المرور', 'It hides the passwords')], B('الإعدادات يعدلها إنسان، والتعليق يشرح له معنى كل قيمة.', 'A person edits the settings, and a comment explains the meaning of each value to them.')),
    T(B('بأي وضع تفتح الملف لـ `tomllib.load`؟', 'In which mode do you open the file for `tomllib.load`?'), ['rb', '"rb"', "'rb'"], B('تريد البايتات، والوحدة تفك الترميز بنفسها.', 'As bytes; the module does the decoding by itself.')),
    Q(B('في TOML: `[mail]` ثم `retries = 3`. كيف تصل إلى الرقم؟', 'In TOML: `[mail]`, then `retries = 3`. How do you reach the number?'), ['s["mail"]["retries"]', 's["mail.retries"]', 's.mail.retries', 's["retries"]["mail"]'], B('القسم يصبح قاموساً داخل القاموس، فتدخل إليه بمفتاحين.', 'A section becomes a dictionary inside the dictionary, so you go in with two keys.')),
    Q(B('ستكتب CSV فيه عربية ليُفتح في Excel. أي ترميز؟', 'You are writing a CSV with Arabic, to be opened in Excel. Which encoding?'), ['utf-8-sig', 'ascii', 'utf-8 only', 'cp1252'], B('الـ BOM في أول الملف يخبر Excel أن الترميز UTF-8.', 'The BOM at the start of the file tells Excel that the encoding is UTF-8.')),
    Q(B('استعملت `errors="replace"` ثم حفظت الملف فوق الأصلي. ما النتيجة؟', 'You read with `errors="replace"`, then saved over the original. What is the result?'), [B('ضاعت الحروف التي لم تُقرأ', 'The letters it could not read are lost'), B('أصبح الملف سليماً بالكامل', 'The file is now fully sound in UTF-8'), B('تغير تاريخ الملف فقط', 'Only the date of the file changed'), B('رفضت بايثون الحفظ', 'Python refused to save')], B('حلت محلها علامة واحدة، ولا طريق للرجوع. هذا الخيار للعرض فقط.', 'One sign took their place, and there is no way back. This option is only for showing.')),
    Q(B('`shutil.copy2("a.txt", "box")` و`box` مجلد موجود. أين النسخة؟', '`shutil.copy2("a.txt", "box")`, and `box` is a folder that exists. Where is the copy?'), ['box/a.txt', 'box', 'box/box.txt', 'a.txt/box'], B('المجلد موجود، إذن يدخله الملف باسمه نفسه.', 'The folder exists, so the file goes into it under its own name.')),
    Q(B('أي أمر لا يمر على سلة المحذوفات؟', 'Which command does not go through the recycle bin?'), [B('كلاهما: `unlink` و`rmtree`', 'Both `unlink` and `rmtree`'), B('`unlink` وحدها', 'Only `unlink`'), B('`rmtree` وحدها', 'Only `rmtree`'), B('لا يوجد، فكلاهما يمر على السلة', 'None, as both go through the bin')], B('ما حُذف من بايثون انتهى. لذلك انقل إلى مجلد بدلاً من الحذف.', 'What Python deletes is gone. So move to a folder in place of deleting.')),
    T(B('كيف يسمى التشغيل الذي يطبع ما سيفعله ولا يفعله؟ اكتبه بالإنجليزية.', 'What do you call a run that prints what it would do and does not do it?'), ['dry run', 'a dry run', 'dry-run'], B('اجعله المبدئي، والتنفيذ بخيار صريح مثل `--apply`.', 'Make it the default, and let the action need a clear option such as `--apply`.')),
    Q(B('ما الذي يجعل التراجع ممكناً بسهولة؟', 'What makes an undo easy?'), [B('الخطة محفوظة قائمة أزواج', 'The plan is saved as a list of pairs'), B('كل ملف له اسم قصير', 'Each file has a short name'), B('كل الملفات لها الامتداد نفسه', 'All of the files have the same extension'), B('المجلد على قرص آخر', 'The folder is on another disk')], B('تقلب كل زوج، وتمشي على القائمة بالترتيب العكسي.', 'You turn each pair around and walk in reverse order.')),
    Q(B('ملفان في الخطة نفسها يريدان `other/a.txt`، والقرص خالٍ منه. هل يكفي `exists()`؟', 'Two files of one plan want `other/a.txt`, which is not on the disk. Is `exists()` enough?'), [B('لا، احفظ الأسماء المحجوزة أيضاً', 'No, keep the names taken so far as well'), B('نعم، القرص يعرف كل الأسماء دائماً', 'Yes, the disk knows all of the names at any time'), B('نعم، إذا كانت الخطة قصيرة', 'Yes, if the plan is a short one'), B('لا، احذف واحداً منهما', 'No, delete one of the two')], B('الخطة تُبنى قبل أي نقل، فالاسم الأول غير موجود على القرص بعد.', 'The plan is built before any move, so the first name is not on the disk yet.')),
    T(B('`p.stat().st_mtime` بالثواني. على كم تقسم الفرق لتحصل على الأيام؟', '`p.stat().st_mtime` is in seconds. What do you divide the difference by to get days?'), ['86400', '86,400'], B('اليوم 24 ساعة، في 60 دقيقة، في 60 ثانية.', '24 hours times 60 minutes times 60 seconds.'), null, 'print(24 * 60 * 60)'),
    Q(B('ماذا يبقى من الملف الأصلي مع `copy2` ويضيع مع `copy`؟', 'What does `copy2` keep from the original that `copy` loses?'), [B('تاريخ التعديل', 'The modification time'), B('محتوى الملف كله', 'The content of the file'), B('اسم الملف', 'The name of the file'), B('حجم الملف', 'The size of the file')], B('لهذا السبب تختار `copy2` للنسخ الاحتياطية.', 'This is why you choose `copy2` for a backup.')),
    Q(B('في `os.walk` كتبت `dirs = [...]` بلا `[:]`. ما الذي يحدث؟', 'In `os.walk` you wrote `dirs = [...]` without the `[:]`. What happens?'), [B('يدخل كل المجلدات، ودون خطأ', 'It enters every folder, with no error'), B('يتوقف بخطأ `TypeError`', 'It stops with a `TypeError`'), B('لا يدخل أي مجلد', 'It enters no folder at all'), B('يتجاوز ما أردت أن يتجاوزه فقط', 'It skips only the folders you wanted to skip')], B('صنعت قائمة جديدة، والمكتبة ما زالت تقرأ القديمة.', 'You made a new list, and the library still reads the old one.')),
    Q(B('ما أول فحص عند البحث عن ملفات متطابقة؟', 'What is the first check when looking for equal files?'), [B('الحجم', 'The size'), B('الاسم', 'The name'), B('التاريخ', 'The date'), B('البصمة', 'The hash')], B('رخيص ولا يقرأ الملف، ويستبعد أكثر الأزواج. ثم البصمة لمن بقي.', 'It is cheap, reads no file and rules most pairs out. Then the hash for the rest.')),
    T(B('غيّرت حرفاً واحداً في ملف حجمه 1 غيغابايت. هل تبقى `sha256` كما هي؟ `yes / no`', 'You changed one letter in a 1 GB file. Does its `sha256` stay the same? `yes / no`'), 'no', B('أي تغيير، مهما كان صغيراً، يغير البصمة كلها.', 'Any change, however small, changes the whole hash.')),
    Q(B('موقع يعرض `sha256` بجوار ملف التنزيل. ما فائدته؟', 'A site shows a `sha256` next to a download. What is it for?'), [B('تتأكد أن ملفك هو الأصلي', 'To make sure your file is the original'), B('تفتح به الملف المضغوط بدل كلمة المرور', 'To open the zipped file in place of a password'), B('تسرّع به التنزيل', 'To speed the download up'), B('تعرف منه حجم الملف', 'To learn the size of the file')], B('احسبها عندك وقارن. أي فرق يعني ملفاً تالفاً أو مغيراً.', 'Work it out on your side and compare. Any difference means a damaged or changed file.')),
    Q(B('`zipfile.ZipFile("a.zip", "w")` دون مدخل ثالث. ماذا تحصل؟', '`zipfile.ZipFile("a.zip", "w")` with no third input. What do you get?'), [B('أرشيف بلا ضغط', 'An archive with no compression'), B('أرشيف بأعلى ضغط', 'An archive at the top compression'), B('أرشيف بكلمة مرور', 'An archive with a password'), B('خطأ في التشغيل', 'An error when it runs')], B('أضف `zipfile.ZIP_DEFLATED` حتى تضغط الملفات فعلاً.', 'Add `zipfile.ZIP_DEFLATED` so that it really compresses.')),
    Q(B('أرشيف وصلك بالبريد حجمه 40 كيلوبايت. ماذا تفحص قبل فك الضغط؟', 'An archive of 40 KB came by email. What do you check before you unpack it?'), [B('الأسماء ومجموع الأحجام بعد الفك', 'The names and the total size unpacked'), B('تاريخ وصول الرسالة واسم المرسل فقط', 'Only the date and the sender of the message'), B('هل الاسم بالإنجليزية', 'Whether the name is in English'), B('عدد الحروف في الاسم', 'The number of letters in the name')], B('قد يصبح مئات الغيغابايت. استعمل `z.infolist()` و`file_size`.', 'It may become hundreds of gigabytes. Use `z.infolist()` and `file_size`.')),
    O(B('رتّب نسخة احتياطية يمكن الوثوق بها.', 'Put in order a backup that you can trust.'), [B('اضغط المجلد باسم فيه التاريخ', 'Zip the folder under a name with the date'), B('افحص الأرشيف بـ `testzip`', 'Check the archive with `testzip`'), B('فك الضغط في مجلد جديد', 'Unpack it into a new folder'), B('قارن الملفات بالأصل', 'Compare the files with the original'), B('احذف النسخ القديمة وأبقِ آخرها', 'Delete old backups, keeping the last few')], B('لا تحذف النسخ القديمة حتى تتأكد من الجديدة.', 'Do not delete the old ones until you are sure of the new one.')),
    Q(B('برنامج البحث تجاوز 12 ملفاً لم يستطع قراءتها. ماذا يفعل؟', 'A search program skipped 12 files it could not read. What does it do?'), [B('يذكر العدد في الآخر', 'It says the number at the end'), B('يتوقف عند أول ملف', 'It stops at the first of them'), B('يكمل ولا يقول شيئاً عنها', 'It says nothing about them'), B('يحذفها من المجلد', 'It deletes them from the folder')], B('نتيجة «لم أجد شيئاً» مضللة إذا لم يعرف القارئ ما لم يُقرأ.', '“Nothing found” misleads if the reader does not know what was not read.')),
    Q(B('كيف تختبر برنامجاً ينقل ملفات دون خطر؟', 'How do you test a program that moves files, without danger?'), [B('في مجلد مؤقت يُحذف وحده', 'In a temporary folder that deletes itself'), B('على مجلد المستندات مباشرة', 'Straight on the documents folder'), B('على نسخة العميل ليلاً', 'On the only copy of the client, at night'), B('لا يمكن اختباره أبداً', 'It cannot be tested at all')], B('`tempfile.TemporaryDirectory()` داخل `with` يعطيك مجلداً نظيفاً في كل مرة.', '`tempfile.TemporaryDirectory()` in a `with` gives you a clean folder every time.')),
    Q(B('أي دالة أسهل اختباراً؟', 'Which function is the easiest to test?'), [B('تأخذ أسماء وتعيد خطة', 'It takes names and returns a plan'), B('تقرأ المجلد وتنقل وتطبع', 'It reads the folder, moves and prints'), B('تنقل ملفاً ولا تعيد شيئاً', 'It moves a file and returns nothing'), B('تسأل المستخدم ثم تحذف', 'It asks the user, then deletes')], B('نقية: لا ملفات ولا شاشة، وسطر `assert` واحد يكفي.', 'It is pure: no files and no screen, and one `assert` line is enough.'))
  ]
};
