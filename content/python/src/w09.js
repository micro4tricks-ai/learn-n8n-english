// Python week 9 — Files and folders.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('الملفات والفولدرات', 'Files and folders'),
  goal: B('تقرأ وتكتب ملفات نصية وJSON بشكل صحيح (والعربي سليم)، وتتعامل مع المسارات بـ pathlib، وتنظّم وتنسخ وتنقل فولدرات كاملة بأمان، وتبحث عن ملفات وتكشف المكرر، وتضغط وتفك zip — أول أتمتة حقيقية لعملك اليومي.',
          'Read and write text and JSON files correctly (with Arabic intact), handle paths with pathlib, organise, copy and move whole folders safely, search files and find duplicates, and zip and unzip — your first real automation of daily work.'),
  days: [
    { title: B('قراءة وكتابة الملفات', 'Reading and writing files'),
      goal: B('تفتح ملفاً بالوضع الصحيح والـ encoding الصحيح داخل with، وتقرأ كله أو سطراً سطراً، وتكتب وتضيف.', 'Open a file with the right mode and encoding inside with, read it whole or line by line, and write or append.'),
      learn: [
        { h: B('open داخل with، ودائماً utf-8', 'open inside with, always utf-8'),
          p: B('`with open("notes.txt", "w", encoding="utf-8") as f:` الوضع `"w"` يكتب من البداية (يحذف القديم!)، و`"a"` يضيف في النهاية، و`"r"` يقرأ (الافتراضي). اكتب `encoding="utf-8"` دائماً: بدونها يمكن أن يستخدم Windows ترميزاً آخر ويُفسد العربي. الأمثلة هنا تنشئ الملفات في ذاكرة المتصفح فقط.', '`with open("notes.txt", "w", encoding="utf-8") as f:` — mode `"w"` writes from scratch (it erases the old content!), `"a"` appends, and `"r"` reads (the default). Always write `encoding="utf-8"`: without it Windows may use another encoding and break Arabic. The examples here create files in the browser’s memory only.'),
          ex: 'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("first line\\n")\n    f.write("سطر بالعربي\\n")\nwith open("notes.txt", "a", encoding="utf-8") as f:\n    f.write("added later\\n")\nwith open("notes.txt", encoding="utf-8") as f:\n    print(f.read())', run: 1 },
        { h: B('سطراً سطراً', 'Line by line'),
          p: B('`for line in f:` يقرأ الملف سطراً سطراً بدون أن يحمّله كله في الذاكرة — مهم لملفات اللوج الكبيرة. كل سطر ينتهي بـ `\\n`، فاستخدم `line.rstrip("\\n")` أو `strip()`. و`f.read().splitlines()` تُرجع قائمة سطور بدون `\\n`.', '`for line in f:` reads the file line by line without loading it all into memory — important for big log files. Each line ends with `\\n`, so use `line.rstrip("\\n")` or `strip()`. `f.read().splitlines()` returns a list of lines without `\\n`.'),
          ex: 'with open("app.log", "w", encoding="utf-8") as f:\n    f.write("INFO start\\nERROR db timeout\\nINFO sent 40\\nERROR smtp refused\\n")\nerrors = 0\nwith open("app.log", encoding="utf-8") as f:\n    for n, line in enumerate(f, 1):\n        if line.startswith("ERROR"):\n            errors += 1\n            print(n, line.rstrip())\nprint("errors:", errors)', run: 1 },
        { h: B('كتابة قائمة، وprint إلى ملف', 'Writing a list, and print to a file'),
          p: B('`f.writelines(lines)` تكتب قائمة نصوص (ضع `\\n` بنفسك)، والأسهل `"\\n".join(lines)`. و`print(..., file=f)` تطبع داخل الملف بشكل print نفسه. الملفات غير الموجودة في وضع `"r"` تُطلق `FileNotFoundError`.', '`f.writelines(lines)` writes a list of strings (add `\\n` yourself); easier is `"\\n".join(lines)`. `print(..., file=f)` prints into the file just like print. Opening a missing file in `"r"` mode raises `FileNotFoundError`.'),
          ex: 'customers = ["Sara", "Omar", "Mona"]\nwith open("customers.txt", "w", encoding="utf-8") as f:\n    f.write("\\n".join(customers) + "\\n")\n    print("total:", len(customers), file=f)\nprint(open("customers.txt", encoding="utf-8").read())\ntry:\n    open("missing.txt", encoding="utf-8")\nexcept FileNotFoundError as e:\n    print("FileNotFoundError:", e.filename)', run: 1 }
      ],
      practice: [
        B('اكتب ملف `todo.txt` فيه 5 مهام، ثم أضف مهمتين بوضع `"a"`، واطبعه مرقّماً.', 'Write a `todo.txt` with 5 tasks, append 2 more with mode `"a"`, and print it numbered.'),
        B('أنشئ ملف لوج فيه 20 سطراً بمستويات مختلفة، وعُدّ كل مستوى بـ Counter.', 'Create a log file with 20 lines of different levels and count each level with Counter.'),
        B('افتح بوضع `"w"` ملفاً فيه كلام ولاحظ أنه حُذف، حتى لا تنسى.', 'Open a file that has text in it with mode `"w"` and see it get wiped — so you never forget.'),
        B('اكتب ملفاً بالعربي بدون encoding على Windows وافتحه، ثم بـ utf-8، وقارن.', 'Write an Arabic file without encoding on Windows and open it, then with utf-8, and compare.')
      ],
      code: [
        { u: B('تلخيص ملف لوج', 'Summarising a log file'), p: 'from collections import Counter\nwith open("server.log", "w", encoding="utf-8") as f:\n    f.write("2026-10-01 INFO login\\n2026-10-01 ERROR timeout\\n2026-10-02 WARNING slow\\n2026-10-02 ERROR timeout\\n")\nlevels = Counter()\nwith open("server.log", encoding="utf-8") as f:\n    for line in f:\n        date, level, msg = line.split(maxsplit=2)\n        levels[level] += 1\nprint(dict(levels))', run: 1 }
      ],
      words: [
        { t: 'file mode', m: B('طريقة فتح الملف: r قراءة، w كتابة من جديد، a إضافة', 'how a file is opened: r read, w write fresh, a append'), ex: 'open(p, "a")' },
        { t: 'encoding', m: B('طريقة تحويل الحروف إلى بايتات في الملف', 'how characters are turned into bytes in a file'), ex: 'encoding="utf-8"' },
        { t: 'UTF-8', m: B('الترميز الذي يدعم كل اللغات ومنها العربي', 'the encoding that supports every language, including Arabic'), ex: 'open(p, encoding="utf-8")' },
        { t: 'append mode', m: B('فتح الملف للإضافة في نهايته بدون حذف', 'opening a file to add at its end without erasing'), ex: 'open("log.txt", "a")' },
        { t: 'FileNotFoundError', m: B('خطأ عندما يكون الملف أو الفولدر غير موجود', 'the error when a file or folder does not exist'), ex: 'open("nope.txt")' },
        { t: 'newline character', m: B('\\n التي في نهاية كل سطر في الملف', 'the \\n at the end of each line in a file'), ex: 'line.rstrip("\\n")' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 7.2 Reading and Writing Files.', 'Read 7.2 Reading and Writing Files.') }, { lib: 'Automate the Boring Stuff with Python', what: B('فصل Reading and Writing Files حتى Saving Variables.', 'The Reading and Writing Files chapter up to saving variables.') }],
      challenge: B('اكتب `grep.py` بسيطاً: يأخذ كلمة واسم ملف من `sys.argv`، ويطبع كل سطر فيه الكلمة (بدون تمييز حالة الأحرف) مع رقمه، وفي النهاية عدد السطور، ويطبع رسالة واضحة إذا كان الملف غير موجود ويخرج بكود 1.', 'Write a simple `grep.py`: take a word and a file name from `sys.argv`, print every line containing the word (ignoring case) with its number, then the count, printing a clear message and exiting with code 1 when the file is missing.'),
      quiz: [
        { q: B('`open("data.txt", "w")` على ملف فيه كلام:', '`open("data.txt", "w")` on a file with content:'), o: [B('يحذف المحتوى', 'erases the content'), B('يضيف في النهاية', 'appends at the end'), B('يُظهر خطأً', 'raises an error')], a: 0, why: B('w = كتابة من جديد.', 'w writes from scratch.') },
        { q: B('لماذا `encoding="utf-8"`؟', 'Why `encoding="utf-8"`?'), o: [B('حتى لا يفسد العربي على أي نظام', 'so Arabic stays intact on any system'), B('حتى يصبح الملف أصغر', 'to make the file smaller'), B('Python تطلبها', 'Python requires it')], a: 0, why: B('الافتراضي يختلف من نظام لآخر.', 'The default differs between systems.') },
        { q: B('أنسب طريقة لملف لوج 2 جيجا:', 'The best way to read a 2 GB log file:'), o: ['for line in f:', 'f.read()', 'f.readlines()'], a: 0, why: B('سطراً سطراً بدون أن يُحمَّل كله.', 'Line by line, never loading it all.') }
      ] },

    { title: B('المسارات بـ pathlib', 'Paths with pathlib'),
      goal: B('تبني مسارات صحيحة على أي نظام بـ Path و`/`، وتأخذ الاسم والامتداد والفولدر، وتنشئ فولدرات، وتبحث بـ glob.', 'Build correct paths on any system with Path and `/`, get the name, extension and folder, create folders, and search with glob.'),
      learn: [
        { h: B('Path و/', 'Path and /'),
          p: B('`from pathlib import Path` ثم `Path("reports") / "2026" / "sales.xlsx"` يبني المسار بالشرطة الصحيحة لنظامك (\\ على Windows و/ على Linux). `Path.cwd()` الفولدر الحالي، و`Path.home()` فولدر المستخدم، و`p.resolve()` المسار الكامل.', '`from pathlib import Path`, then `Path("reports") / "2026" / "sales.xlsx"` builds the path with the right slash for your system (\\ on Windows and / on Linux). `Path.cwd()` is the current folder, `Path.home()` the user folder, and `p.resolve()` the full path.'),
          ex: 'from pathlib import Path\np = Path("reports") / "2026" / "sales_2026-09.xlsx"\nprint(p)\nprint(p.name, "|", p.stem, "|", p.suffix)\nprint(p.parent, "|", p.parent.name)\nprint(p.with_suffix(".csv"), "|", p.with_name("old.xlsx"))', run: 1 },
        { h: B('فولدرات وملفات', 'Folders and files'),
          p: B('`p.mkdir(parents=True, exist_ok=True)` ينشئ الفولدر وما قبله وبدون خطأ إذا كان موجوداً. `p.exists()` و`p.is_file()` و`p.is_dir()` للسؤال. `p.write_text(...)` و`p.read_text()` يكتبان ويقرآن ملفاً في سطر (ضع encoding أيضاً). `p.iterdir()` محتويات الفولدر.', '`p.mkdir(parents=True, exist_ok=True)` creates the folder and its parents with no error if it exists. `p.exists()`, `p.is_file()` and `p.is_dir()` ask questions. `p.write_text(...)` and `p.read_text()` write and read a file in one line (pass encoding here too). `p.iterdir()` lists a folder.'),
          ex: 'from pathlib import Path\nout = Path("output") / "daily"\nout.mkdir(parents=True, exist_ok=True)\nfor day in ["2026-10-01", "2026-10-02"]:\n    (out / f"report_{day}.txt").write_text(f"report for {day}\\n", encoding="utf-8")\nprint(sorted(p.name for p in out.iterdir()))\nprint((out / "report_2026-10-01.txt").read_text(encoding="utf-8"))\nprint(out.exists(), out.is_dir(), (out / "x.txt").exists())', run: 1 },
        { h: B('glob وrglob', 'glob and rglob'),
          p: B('`folder.glob("*.pdf")` كل ملفات PDF في هذا الفولدر، و`folder.rglob("*.pdf")` في الفولدر وكل ما داخله. `*` أي حروف، `?` حرف واحد، `[0-9]` رقم. الـ glob حساس لحالة الأحرف على Linux، فإذا لم تكن متأكداً فرشّح بـ `p.suffix.lower()`.', '`folder.glob("*.pdf")` finds every PDF in that folder, and `folder.rglob("*.pdf")` in it and everything inside. `*` is any characters, `?` one character, `[0-9]` a digit. glob is case-sensitive on Linux, so when unsure filter with `p.suffix.lower()`.'),
          ex: 'from pathlib import Path\nbase = Path("inbox")\nfor name in ["a.pdf", "b.PDF", "notes.txt", "2026/c.pdf", "2026/09/d.pdf"]:\n    f = base / name\n    f.parent.mkdir(parents=True, exist_ok=True)\n    f.write_text("x", encoding="utf-8")\nprint([p.name for p in base.glob("*.pdf")])\nprint(sorted(str(p.relative_to(base)) for p in base.rglob("*") if p.suffix.lower() == ".pdf"))', run: 1 }
      ],
      practice: [
        B('اطبع لـ 5 مسارات: الاسم والامتداد والفولدر الأب، وغيّر امتداد واحد.', 'For 5 paths print the name, extension and parent folder, and change one extension.'),
        B('أنشئ هيكل فولدرات `projects/2026/{01..12}` بـ لوب وmkdir.', 'Create the folder tree `projects/2026/{01..12}` with a loop and mkdir.'),
        B('اطبع كل ملفات `.py` في فولدر الرحلة الخاص بك وكل ما داخله بـ rglob.', 'Print every `.py` file in your journey folder and its subfolders with rglob.'),
        B('اكتب واقرأ ملفاً بـ `write_text` و`read_text` بدل open.', 'Write and read a file with `write_text` and `read_text` instead of open.')
      ],
      code: [
        { u: B('فولدر اليوم للتقارير', 'Today’s report folder'), p: 'from pathlib import Path\nfrom datetime import date\ntoday = date.today()\nfolder = Path("reports") / f"{today:%Y}" / f"{today:%m}"\nfolder.mkdir(parents=True, exist_ok=True)\nreport = folder / f"sales_{today:%Y-%m-%d}.txt"\nreport.write_text("total: 0\\n", encoding="utf-8")\nprint(report, report.exists())', run: 1 }
      ],
      words: [
        { t: 'pathlib', m: B('موديول المسارات الحديث في Python', 'Python’s modern path module'), ex: 'from pathlib import Path' },
        { t: 'absolute path', m: B('مسار كامل من بداية الجهاز', 'a full path from the root of the drive'), ex: 'C:\\Users\\me\\report.xlsx' },
        { t: 'relative path', m: B('مسار بالنسبة للفولدر الحالي', 'a path relative to the current folder'), ex: 'reports/2026/sales.xlsx' },
        { t: 'suffix', m: B('امتداد الملف بالنقطة', 'a file’s extension, with the dot'), ex: 'Path("a.pdf").suffix  →  ".pdf"' },
        { t: 'stem', m: B('اسم الملف بدون الامتداد', 'a file name without its extension'), ex: 'Path("a.pdf").stem  →  "a"' },
        { t: 'glob pattern', m: B('نمط بـ * و? لاختيار ملفات', 'a pattern with * and ? to pick files'), ex: '*.pdf' },
        { t: 'rglob', m: B('glob في الفولدر وكل الفولدرات التي داخله', 'glob in a folder and every folder inside it'), ex: 'Path(".").rglob("*.csv")' }
      ],
      read: ['lib:pathlib', { lib: 'Automate the Boring Stuff with Python', what: B('فصل Reading and Writing Files: جزء Files and File Paths.', 'The Reading and Writing Files chapter: the Files and File Paths part.') }],
      challenge: B('اكتب `tree.py` يطبع شجرة فولدر (الفولدرات والملفات بمسافات حسب العمق) وبجانب كل فولدر عدد الملفات التي داخله.', 'Write `tree.py` that prints a folder tree (folders and files indented by depth) with the number of files next to each folder.'),
      quiz: [
        { q: B('`Path("a/b/report.xlsx").stem`:', '`Path("a/b/report.xlsx").stem`:'), o: ['"report"', '"report.xlsx"', '".xlsx"'], a: 0, why: B('الاسم بدون امتداد.', 'The name without the extension.') },
        { q: B('`mkdir(parents=True, exist_ok=True)` يفعل:', '`mkdir(parents=True, exist_ok=True)`:'), o: [B('ينشئ الفولدر وما فوقه وبدون خطأ إذا كان موجوداً', 'creates the folder and its parents, no error if it exists'), B('يحذف المجلد', 'deletes the folder'), B('ينسخ الفولدر', 'copies the folder')], a: 0, why: B('الخياران يمنعان الأخطاء المعتادة.', 'Both prevent the usual errors.') },
        { q: B('لكي تجد كل ملفات CSV في الفولدرات الداخلية أيضاً:', 'To find every CSV, including in subfolders:'), o: ['rglob("*.csv")', 'glob("*.csv")', 'iterdir()'], a: 0, why: B('r = recursive.', 'r = recursive.') }
      ] },

    { title: B('تنظيم الفولدرات بأمان', 'Organising folders safely'),
      goal: B('تنسخ وتنقل وتغيّر الأسماء وتحذف بـ shutil وpathlib، ودائماً تجرّب بـ dry run أولاً، وتعرف حجم أي ملف وتاريخه.', 'Copy, move, rename and delete with shutil and pathlib, always trying a dry run first, and get any file’s size and date.'),
      learn: [
        { h: B('نسخ ونقل وإعادة تسمية', 'Copy, move and rename'),
          p: B('`shutil.copy2(src, dst)` ينسخ الملف ومعه تاريخه، `shutil.copytree` فولدر كامل، `shutil.move` ينقل (أو يغيّر الاسم)، و`p.rename(new)` يغيّر الاسم. انتبه: إذا كان هناك ملف بالاسم نفسه في المكان الجديد يمكن أن يُكتب فوقه — اسأل بـ `exists()` أولاً.', '`shutil.copy2(src, dst)` copies a file with its dates, `shutil.copytree` a whole folder, `shutil.move` moves (or renames), and `p.rename(new)` renames. Careful: a file with the same name at the destination may be overwritten — check with `exists()` first.'),
          ex: 'import shutil\nfrom pathlib import Path\nsrc = Path("invoice.pdf"); src.write_text("pdf", encoding="utf-8")\nPath("archive").mkdir(exist_ok=True)\nshutil.copy2(src, Path("archive") / src.name)\nshutil.move(str(src), "archive/invoice_2026-09.pdf")\nprint(sorted(p.name for p in Path("archive").iterdir()), src.exists())', run: 1 },
        { h: B('dry run قبل أي شيء خطير', 'A dry run before anything risky'),
          p: B('السكربت الذي ينقل أو يحذف 500 ملف يجب أن يعمل أولاً بوضع «تجربة»: يطبع ما **سيفعله** بدون أن يفعله. عندما تتأكد، شغّله فعلياً. واجعل الحذف آخر شيء: انقل إلى فولدر «سلة» بدل `unlink()` أو `rmtree` المباشر.', 'A script that moves or deletes 500 files must first run in «trial» mode: print what it **would** do without doing it. When you are sure, run it for real. Keep deleting for last: move to a «trash» folder instead of a direct `unlink()` or `rmtree`.'),
          ex: 'from pathlib import Path\nimport shutil\nfor n in ["a.jpg", "b.png", "c.pdf", "d.docx", "e.zip"]:\n    Path(n).write_text("x", encoding="utf-8")\nGROUPS = {"images": {".jpg", ".png"}, "docs": {".pdf", ".docx"}}\n\ndef organise(folder: Path, dry_run: bool = True):\n    for f in sorted(folder.iterdir()):\n        if not f.is_file():\n            continue\n        group = next((g for g, exts in GROUPS.items() if f.suffix.lower() in exts), "other")\n        target = folder / group / f.name\n        print(("WOULD MOVE " if dry_run else "MOVE ") + f"{f.name} -> {group}/")\n        if not dry_run:\n            target.parent.mkdir(exist_ok=True)\n            shutil.move(str(f), target)\n\norganise(Path("."), dry_run=True)', run: 1 },
        { h: B('الحجم والتاريخ', 'Size and dates'),
          p: B('`p.stat().st_size` الحجم بالبايت، و`st_mtime` آخر تعديل (رقم ثوانٍ تحوّله بـ `datetime.fromtimestamp`). هكذا تنفّذ أشياء مثل: احذف ملفات اللوج الأقدم من 30 يوماً، أو اعرض أكبر 10 ملفات.', '`p.stat().st_size` is the size in bytes and `st_mtime` the last modification (seconds you convert with `datetime.fromtimestamp`). With them you can do things like: delete logs older than 30 days, or list the 10 largest files.'),
          ex: 'from pathlib import Path\nfrom datetime import datetime\nfor name, size in [("small.txt", 10), ("big.bin", 50_000), ("mid.csv", 2_000)]:\n    Path(name).write_bytes(b"x" * size)\n\ndef human(n):\n    for unit in ["B", "KB", "MB", "GB"]:\n        if n < 1024:\n            return f"{n:.0f} {unit}"\n        n /= 1024\n    return f"{n:.1f} TB"\n\nfiles = sorted(Path(".").glob("*.*"), key=lambda p: p.stat().st_size, reverse=True)\nfor p in files:\n    st = p.stat()\n    print(f"{p.name:<10}{human(st.st_size):>8}  {datetime.fromtimestamp(st.st_mtime):%Y-%m-%d %H:%M}")', run: 1 }
      ],
      practice: [
        B('شغّل `organise` على فولدر تجربة فيه 20 ملفاً بـ dry_run=True، ثم False.', 'Run `organise` on a test folder of 20 files with dry_run=True, then False.'),
        B('أنشئ نسخة احتياطية من فولدر مشروعك بـ `copytree` إلى فولدر اسمه التاريخ.', 'Back up your project folder with `copytree` into a folder named with the date.'),
        B('اطبع أكبر 10 ملفات في فولدر Downloads بأحجام مقروءة.', 'Print the 10 largest files in your Downloads folder with readable sizes.'),
        B('اكتب كوداً يجد الملفات الأقدم من 30 يوماً في فولدر (بدون أن يحذفها — اطبعها فقط).', 'Write code that finds files older than 30 days in a folder (do not delete them — just print).')
      ],
      code: [
        { u: B('إعادة تسمية بالجملة', 'Bulk renaming'), p: 'from pathlib import Path\nfolder = Path("photos"); folder.mkdir(exist_ok=True)\nfor n in ["IMG_0412.JPG", "IMG_0409.jpg", "IMG_0415.jpeg"]:\n    (folder / n).write_text("x", encoding="utf-8")\nfor i, f in enumerate(sorted(folder.iterdir()), 1):\n    new = f.with_name(f"trip-{i:03}{f.suffix.lower().replace(\'.jpeg\', \'.jpg\')}")\n    print(f.name, "->", new.name)\n    f.rename(new)', run: 1 }
      ],
      words: [
        { t: 'shutil', m: B('موديول نسخ ونقل وحذف الفولدرات والملفات', 'the module for copying, moving and deleting files and folders'), ex: 'shutil.copytree(src, dst)' },
        { t: 'dry run', m: B('تشغيل تجريبي يطبع ما سيحدث بدون أن ينفّذه', 'a trial run that prints what would happen without doing it'), ex: 'organise(folder, dry_run=True)' },
        { t: 'overwrite', m: B('الكتابة فوق ملف موجود وضياع القديم', 'writing over an existing file and losing the old one'), ex: 'check exists() before moving' },
        { t: 'file size', m: B('حجم الملف بالبايت', 'a file’s size in bytes'), ex: 'p.stat().st_size' },
        { t: 'modification time', m: B('آخر وقت عُدّل فيه الملف', 'the last time a file was changed'), ex: 'p.stat().st_mtime' },
        { t: 'backup', m: B('نسخة احتياطية ترجع إليها إذا حدثت مشكلة', 'a spare copy to go back to if something goes wrong'), ex: 'shutil.copytree("project", "backup_2026-10-01")' }
      ],
      read: ['lib:shutil', { lib: 'Automate the Boring Stuff with Python', what: B('فصل Organizing Files.', 'The Organizing Files chapter.') }],
      challenge: B('اكتب `clean_downloads.py` يرتّب فولدر Downloads في فولدرات حسب النوع والسنة (`images/2026`)، ويبدأ دائماً بـ dry run، ويحتاج `--apply` لكي ينفّذ، ويكتب لوج بكل عملية نقل، وإذا كان هناك ملف بالاسم نفسه يضيف رقماً (`file (2).pdf`) بدل أن يكتب فوقه.', 'Write `clean_downloads.py` that sorts the Downloads folder into folders by type and year (`images/2026`), always starts as a dry run, needs `--apply` to act, logs every move, and adds a number (`file (2).pdf`) instead of overwriting when a name already exists.'),
      quiz: [
        { q: B('أول تشغيل لسكربت ينقل 500 ملف المفروض أن يكون:', 'The first run of a script that moves 500 files should be:'), o: ['dry run', B('تنفيذاً فعلياً مباشرة', 'straight for real'), B('بصلاحيات أدمن', 'as administrator')], a: 0, why: B('ترى ما سيحدث أولاً.', 'See what would happen first.') },
        { q: B('`shutil.copy2` يختلف عن copy في أنه:', '`shutil.copy2` differs from copy in that it:'), o: [B('ينسخ التواريخ أيضاً', 'also copies the dates'), B('ينسخ فولدرات', 'copies folders'), B('أسرع', 'is faster')], a: 0, why: B('metadata مثل وقت التعديل.', 'Metadata such as the modification time.') },
        { q: B('`st_size` يُرجع الحجم بـ:', '`st_size` returns the size in:'), o: [B('بايت', 'bytes'), B('كيلوبايت', 'kilobytes'), B('ميجابايت', 'megabytes')], a: 0, why: B('حوّله بنفسك إلى الوحدات.', 'Convert it to units yourself.') }
      ] },

    { title: B('البحث في الملفات وكشف المكرر', 'Searching files and finding duplicates'),
      goal: B('تمر على شجرة فولدرات كاملة، وتبحث عن كلام داخل الملفات، وتكشف الملفات المكررة بالـ hash حتى لو كانت أسماؤها مختلفة.', 'Walk a whole folder tree, search for text inside files, and detect duplicate files by hash even when their names differ.'),
      learn: [
        { h: B('os.walk وrglob', 'os.walk and rglob'),
          p: B('`os.walk(folder)` يمر على كل فولدر ويعطيك (المسار، الفولدرات، الملفات). `Path.rglob("*")` أسهل لأغلب الحالات. لكي تتخطى فولدرات مثل `.git` و`.venv` في os.walk، احذفها من قائمة الفولدرات داخل الـ لوب.', '`os.walk(folder)` visits every folder and gives you (path, folders, files). `Path.rglob("*")` is simpler for most cases. To skip folders such as `.git` and `.venv` in os.walk, remove them from the folder list inside the loop.'),
          ex: 'import os\nfrom pathlib import Path\nfor p in ["proj/a.py", "proj/lib/b.py", "proj/.venv/c.py", "proj/docs/readme.md"]:\n    Path(p).parent.mkdir(parents=True, exist_ok=True); Path(p).write_text("x", encoding="utf-8")\nSKIP = {".venv", ".git", "__pycache__"}\nfor root, dirs, files in os.walk("proj"):\n    dirs[:] = [d for d in dirs if d not in SKIP]\n    for f in files:\n        print(os.path.join(root, f))', run: 1 },
        { h: B('البحث داخل الملفات', 'Searching inside files'),
          p: B('مرّ على الملفات النصية فقط (رشّح بالامتداد)، واقرأ كل واحد بـ `errors="ignore"` حتى لا يوقف ملف واحد بترميز غريب البحث كله. اطبع المسار ورقم السطر والسطر نفسه — مثل ما يفعله Ctrl+Shift+F في VS Code.', 'Loop over text files only (filter by extension), and read each with `errors="ignore"` so one oddly encoded file does not stop the whole search. Print the path, the line number and the line — just like Ctrl+Shift+F in VS Code.'),
          ex: 'from pathlib import Path\nPath("src").mkdir(exist_ok=True)\nPath("src/a.py").write_text("API_KEY = \'x\'\\nprint(1)\\n", encoding="utf-8")\nPath("src/b.py").write_text("import os\\nkey = os.environ[\'API_KEY\']\\n", encoding="utf-8")\n\ndef search(folder, word, exts=(".py", ".txt", ".md")):\n    for f in sorted(Path(folder).rglob("*")):\n        if f.suffix not in exts:\n            continue\n        for n, line in enumerate(f.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):\n            if word.lower() in line.lower():\n                yield f, n, line.strip()\n\nfor f, n, line in search("src", "api_key"):\n    print(f"{f}:{n}: {line}")', run: 1 },
        { h: B('الملفات المكررة بالـ hash', 'Duplicate files by hash'),
          p: B('الملفان اللذان محتواهما واحد لهما الـ hash (البصمة) نفسه حتى لو اختلف الاسم. `hashlib.sha256(data).hexdigest()` يحسبها. ولكي يكون سريعاً: جمّع بالحجم أولاً (الملفات المختلفة في الحجم مختلفة بالتأكيد)، واحسب الـ hash للملفات ذات الحجم نفسه فقط، واقرأ الملفات الكبيرة على أجزاء.', 'Two files with the same content share a hash (a fingerprint) even with different names. `hashlib.sha256(data).hexdigest()` computes it. To be fast: group by size first (files of different sizes are surely different), hash only the files sharing a size, and read big files in chunks.'),
          ex: 'import hashlib\nfrom collections import defaultdict\nfrom pathlib import Path\nfor name, body in [("a.txt", "hello"), ("copy of a.txt", "hello"), ("b.txt", "world"), ("c.txt", "hello")]:\n    Path(name).write_text(body, encoding="utf-8")\n\ndef file_hash(p, chunk=65536):\n    h = hashlib.sha256()\n    with open(p, "rb") as f:\n        while block := f.read(chunk):\n            h.update(block)\n    return h.hexdigest()\n\nby_size = defaultdict(list)\nfor p in Path(".").glob("*.txt"):\n    by_size[p.stat().st_size].append(p)\nby_hash = defaultdict(list)\nfor group in by_size.values():\n    if len(group) > 1:\n        for p in group:\n            by_hash[file_hash(p)].append(p.name)\nfor h, names in by_hash.items():\n    if len(names) > 1:\n        print(h[:10], sorted(names))', run: 1 }
      ],
      practice: [
        B('اطبع عدد الملفات وحجمها الكلي لكل امتداد في فولدر Documents.', 'Print the number of files and total size per extension in your Documents folder.'),
        B('ابحث عن كلمة «TODO» في كل ملفات .py عندك واطبع المكان.', 'Search for «TODO» in all your .py files and print where it appears.'),
        B('أنشئ 3 نسخ من ملف بأسماء مختلفة واكشفها بالـ hash.', 'Make 3 copies of a file with different names and detect them by hash.'),
        B('تخطَّ `.git` و`.venv` في os.walk وتأكّد أنها لا تظهر.', 'Skip `.git` and `.venv` in os.walk and confirm they do not appear.')
      ],
      code: [
        { u: B('ابحث عن أسرار نسيتها في الكود', 'Look for secrets left in code'), p: 'import re\nfrom pathlib import Path\nPath("app.py").write_text("token = \'demo-token-not-real-1234\'\\nurl = \'https://x.com\'\\n", encoding="utf-8")\nPATTERN = re.compile(r"(token|secret|password|api_key)\\s*=\\s*[\'\\"][^\'\\"]+", re.I)\nfor f in Path(".").rglob("*.py"):\n    for n, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):\n        if PATTERN.search(line):\n            print(f"possible secret: {f}:{n}")', run: 1 }
      ],
      words: [
        { t: 'os.walk', m: B('تمر على كل الفولدرات التي داخل فولدر', 'walks every folder inside a folder'), ex: 'for root, dirs, files in os.walk(p):' },
        { t: 'recursive', m: B('يدخل إلى الفولدرات التي داخل الفولدرات', 'going into the folders inside folders'), ex: 'rglob is recursive' },
        { t: 'hash', m: B('بصمة ثابتة للمحتوى: المحتوى نفسه = البصمة نفسها', 'a fixed fingerprint of content: same content, same hash'), ex: 'sha256' },
        { t: 'hashlib', m: B('موديول حساب الـ hash', 'the module that computes hashes'), ex: 'hashlib.sha256(data).hexdigest()' },
        { t: 'duplicate file', m: B('ملف محتواه مثل محتوى ملف آخر', 'a file with exactly the same content as another'), ex: 'photo.jpg and photo (1).jpg' },
        { t: 'generator function', m: B('دالة بـ yield تُرجع النتائج واحدة واحدة', 'a function with yield that returns results one at a time'), ex: 'def search(...): yield f, n, line' },
        { t: 'chunk', m: B('جزء من ملف تقرؤه في كل مرة بدل الملف كله', 'a piece of a file read at a time instead of the whole file'), ex: 'f.read(65536)' }
      ],
      read: [{ lib: 'The Python Standard Library', what: B('افتح os.walk وhashlib (أول جزء).', 'Open os.walk and hashlib (the first part).') }, { lib: 'Real Python Tutorials', what: B('ابحث عن «python generators» واقرأ المقدمة.', 'Search for «python generators» and read the introduction.') }],
      challenge: B('اكتب `find_dupes.py` يأخذ فولدر، ويطبع كل مجموعة ملفات مكررة بحجمها، والمساحة التي يمكن أن توفّرها لو تركت نسخة واحدة من كل مجموعة — بدون أن يحذف شيئاً.', 'Write `find_dupes.py` that takes a folder and prints each group of duplicate files with its size, plus the space you could save by keeping one copy per group — without deleting anything.'),
      quiz: [
        { q: B('ملفان لهما الـ sha256 نفسه:', 'Two files with the same sha256:'), o: [B('محتواهما واحد', 'have the same content'), B('اسماهما واحد', 'have the same name'), B('في الفولدر نفسه', 'are in the same folder')], a: 0, why: B('الـ hash بصمة المحتوى.', 'The hash fingerprints the content.') },
        { q: B('لماذا نجمّع بالحجم قبل الـ hash؟', 'Why group by size before hashing?'), o: [B('أسرع: الأحجام المختلفة مختلفة بالتأكيد', 'it is faster: different sizes are surely different'), B('الـ hash لا يعمل بدونه', 'hashing does not work without it'), B('من أجل الترتيب', 'for ordering')], a: 0, why: B('تحسب hash لأقل عدد من الملفات.', 'You hash as few files as possible.') },
        { q: B('`errors="ignore"` وقت القراءة:', '`errors="ignore"` when reading:'), o: [B('يتخطى البايتات غير المفهومة بدل أن يفشل', 'skips unreadable bytes instead of crashing'), B('يتجاهل الملف', 'skips the file'), B('يحذف الأخطاء', 'deletes errors')], a: 0, why: B('مفيد في البحث في ملفات كثيرة.', 'Useful when searching many files.') }
      ] },

    { title: B('JSON في ملفات، وzip، والترميزات', 'JSON in files, zip and encodings'),
      goal: B('تحفظ بياناتك في ملف JSON وتسترجعها، وتقرأ إعدادات TOML، وتضغط وتفك zip، وتتعامل مع ملفات عربية قديمة بترميز Windows.', 'Save your data to a JSON file and load it back, read TOML settings, zip and unzip, and handle old Arabic files in the Windows encoding.'),
      learn: [
        { h: B('json.dump وjson.load', 'json.dump and json.load'),
          p: B('`json.dump(data, f, ensure_ascii=False, indent=2)` يكتب في ملف مفتوح، و`json.load(f)` يقرأ منه (بدون s: ملف؛ مع s: نص). هكذا يتذكر برنامجك بياناته بين مرات التشغيل: اقرأ إذا كان الملف موجوداً، وابدأ فارغاً إذا لم يكن موجوداً.', '`json.dump(data, f, ensure_ascii=False, indent=2)` writes to an open file, and `json.load(f)` reads from one (no s: a file; with s: a string). Your program now remembers its data between runs: load when the file exists, start empty when it does not.'),
          ex: 'import json\nfrom pathlib import Path\nDB = Path("expenses.json")\n\ndef load():\n    if not DB.exists():\n        return []\n    with DB.open(encoding="utf-8") as f:\n        return json.load(f)\n\ndef save(items):\n    with DB.open("w", encoding="utf-8") as f:\n        json.dump(items, f, ensure_ascii=False, indent=2)\n\nitems = load()\nitems.append({"date": "2026-10-01", "category": "مواصلات", "amount": 45})\nsave(items)\nprint(DB.read_text(encoding="utf-8"))', run: 1 },
        { h: B('إعدادات TOML', 'TOML settings'),
          p: B('ملف إعدادات للبشر أوضح من JSON (فيه تعليقات وأقسام). `tomllib` تأتي مع Python من 3.11 للقراءة (افتح الملف بـ `"rb"`). سترى TOML في `pyproject.toml` وفي أدوات كثيرة.', 'A human-friendly settings file, clearer than JSON (it has comments and sections). `tomllib`, included since Python 3.11, reads it (open the file with `"rb"`). You will see TOML in `pyproject.toml` and many tools.'),
          ex: 'import tomllib\nfrom pathlib import Path\nPath("config.toml").write_text("""\n# settings for the report bot\ncurrency = "EGP"\nvat = 0.14\n\n[email]\nto = ["boss@example.com", "me@example.com"]\nsend_at = "08:00"\n""", encoding="utf-8")\nwith open("config.toml", "rb") as f:\n    cfg = tomllib.load(f)\nprint(cfg["vat"], cfg["email"]["to"][0], cfg["email"]["send_at"])', run: 1 },
        { h: B('zip والترميز العربي القديم', 'zip and the old Arabic encoding'),
          p: B('`zipfile.ZipFile("out.zip", "w", zipfile.ZIP_DEFLATED)` و`.write(path, arcname)` للضغط، و`.extractall(folder)` للفك. و`shutil.make_archive` تضغط فولدر كاملاً في سطر. ملفات CSV وTXT العربية القديمة من Windows غالباً بترميز `cp1256`؛ إذا ظهر لك كلام غريب أو `UnicodeDecodeError` فجرّب `encoding="cp1256"`.', '`zipfile.ZipFile("out.zip", "w", zipfile.ZIP_DEFLATED)` with `.write(path, arcname)` compresses, and `.extractall(folder)` extracts. `shutil.make_archive` zips a whole folder in one line. Old Arabic CSV and TXT files from Windows are often in `cp1256`; if you see gibberish or `UnicodeDecodeError`, try `encoding="cp1256"`.'),
          ex: 'import zipfile, shutil\nfrom pathlib import Path\nPath("report").mkdir(exist_ok=True)\nPath("report/sales.csv").write_text("city,total\\nCairo,1200\\n", encoding="utf-8")\nPath("old_arabic.txt").write_bytes("القاهرة".encode("cp1256"))\nwith zipfile.ZipFile("report.zip", "w", zipfile.ZIP_DEFLATED) as z:\n    z.write("report/sales.csv", arcname="sales.csv")\nprint(zipfile.ZipFile("report.zip").namelist())\nshutil.make_archive("report_backup", "zip", "report")\nprint(Path("report_backup.zip").exists())\ntry:\n    Path("old_arabic.txt").read_text(encoding="utf-8")\nexcept UnicodeDecodeError:\n    print("not utf-8 ->", Path("old_arabic.txt").read_text(encoding="cp1256"))', run: 1 }
      ],
      practice: [
        B('اجعل مشروع المصاريف يحفظ في `expenses.json` ويقرأ منه عند تشغيله.', 'Make the expense project save to `expenses.json` and load from it on start.'),
        B('أنشئ `config.toml` لمشروع واقرأه بـ tomllib بدل الثوابت التي في الكود.', 'Create a `config.toml` for a project and read it with tomllib instead of constants in the code.'),
        B('اضغط فولدر مشروعك (بدون `.venv`) في zip اسمه التاريخ.', 'Zip your project folder (without `.venv`) into a file named with the date.'),
        B('احفظ نصاً عربياً بـ cp1256 واقرأه بـ utf-8 (شاهد الخطأ) ثم بـ cp1256.', 'Save Arabic text as cp1256, read it as utf-8 (see the error), then as cp1256.')
      ],
      code: [
        { u: B('تحويل ملف من cp1256 لـ UTF-8', 'Converting a file from cp1256 to UTF-8'), p: 'from pathlib import Path\nsrc = Path("customers_old.csv")\nsrc.write_bytes("الاسم,المدينة\\nسارة,القاهرة\\n".encode("cp1256"))\ntext = src.read_text(encoding="cp1256")\nPath("customers_utf8.csv").write_text(text, encoding="utf-8-sig")   # -sig helps Excel open it\nprint(Path("customers_utf8.csv").read_text(encoding="utf-8-sig"))', run: 1 }
      ],
      words: [
        { t: 'json.dump()', m: B('تكتب بيانات JSON في ملف مفتوح', 'writes JSON data to an open file'), ex: 'json.dump(items, f, indent=2)' },
        { t: 'json.load()', m: B('تقرأ JSON من ملف مفتوح', 'reads JSON from an open file'), ex: 'items = json.load(f)' },
        { t: 'persistence', m: B('أن تبقى البيانات موجودة بعد إغلاق البرنامج', 'data surviving after the program closes'), ex: 'save to expenses.json' },
        { t: 'TOML', m: B('صيغة ملفات إعدادات سهلة القراءة بأقسام وتعليقات', 'an easy-to-read settings format with sections and comments'), ex: 'pyproject.toml' },
        { t: 'zipfile', m: B('موديول إنشاء وفك ملفات zip', 'the module for creating and extracting zip files'), ex: 'zipfile.ZipFile("a.zip")' },
        { t: 'cp1256', m: B('ترميز Windows القديم للعربي', 'the old Windows encoding for Arabic'), ex: 'open(p, encoding="cp1256")' },
        { t: 'UnicodeDecodeError', m: B('خطأ عندما لا يكون الملف بالترميز الذي فتحته به', 'the error when a file is not in the encoding you opened it with'), ex: 'reading cp1256 as utf-8' },
        { t: 'BOM', m: B('علامة في أول الملف تساعد Excel على معرفة أنه UTF-8', 'a mark at the start of a file that helps Excel detect UTF-8'), ex: 'encoding="utf-8-sig"' }
      ],
      read: [{ lib: 'json', what: B('اقرأ json.dump وjson.load ومعاملاتهما.', 'Read json.dump, json.load and their parameters.') }, 'lib:zipfile'],
      challenge: B('اكتب `backup.py`: يأخذ فولدر من `config.toml`، ويضغطه في `backups/backup_YYYY-MM-DD_HHMM.zip` (بدون `.venv` و`__pycache__`)، ويحذف النسخ الأقدم ويترك آخر 7 فقط، ويسجّل كل هذا في لوج. (سنجدوله ليعمل وحده في أسبوع 20.)', 'Write `backup.py`: take a folder from `config.toml`, zip it into `backups/backup_YYYY-MM-DD_HHMM.zip` (without `.venv` and `__pycache__`), delete older copies keeping the last 7 only, and log all of it. (We schedule it to run by itself in week 20.)'),
      quiz: [
        { q: B('الفرق بين `json.load` و`json.loads`:', 'The difference between `json.load` and `json.loads`:'), o: [B('load من ملف، loads من نص', 'load reads a file, loads a string'), B('لا يوجد فرق', 'none'), B('loads أسرع', 'loads is faster')], a: 0, why: B('s = string.', 's = string.') },
        { q: B('ملف عربي قديم ظهر فيه كلام غريب. جرّب:', 'An old Arabic file shows gibberish. Try:'), o: ['encoding="cp1256"', 'encoding="ascii"', B('mode="rb" فقط', 'just mode="rb"')], a: 0, why: B('ترميز Windows العربي.', 'The Windows Arabic encoding.') },
        { q: B('`tomllib.load` تحتاج الملف مفتوحاً بـ:', '`tomllib.load` needs the file opened with:'), o: ['"rb"', '"r"', '"w"'], a: 0, why: B('تقرأ بايتات.', 'It reads bytes.') }
      ] },

    { title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
      goal: B('تبني أداة تنظيم ملفات حقيقية آمنة، وتجتاز اختبار الأسبوع.', 'Build a real, safe file-organising tool and pass the weekly test.'),
      review: [
        B('open داخل with، والأوضاع r وw وa، وencoding="utf-8" دائماً.', 'open inside with, modes r, w and a, and always encoding="utf-8".'),
        B('Path و/ وname وstem وsuffix وparent وmkdir وglob وrglob.', 'Path and /, name, stem, suffix, parent, mkdir, glob and rglob.'),
        B('shutil وdry run والحجم والتاريخ.', 'shutil, dry runs, sizes and dates.'),
        B('os.walk والبحث داخل الملفات والـ hash للمكرر وyield.', 'os.walk, searching inside files, hashing duplicates and yield.'),
        B('json.dump/load وTOML وzip وcp1256.', 'json.dump/load, TOML, zip and cp1256.')
      ],
      project: B('**منظّم الفولدرات** (`organizer/`): أداة تأخذ فولدر من `sys.argv` وإعداداتها من `rules.toml` (امتداد → فولدر، وفولدرات تتجاهلها). تعمل dry run افتراضياً وتنفّذ بـ `--apply`: ترتّب الملفات في فولدرات حسب القواعد والسنة، وإذا كان الاسم موجوداً تضيف رقماً، وتكشف المكرر بالـ hash وتنقله إلى فولدر `_duplicates` بدل أن تحذفه، وتكتب `report.json` بملخص (كم ملفاً نُقل إلى كل فولدر، والمساحة التي وُفّرت) ولوج كامل. اختبرها على فولدر تجربة فيه 40 ملفاً أنشأتها بسكربت.', '**The folder organiser** (`organizer/`): a tool that takes a folder from `sys.argv` and its settings from `rules.toml` (extension → folder, and folders to ignore). It runs as a dry run by default and acts with `--apply`: it sorts files into folders by rule and year, adds a number when a name exists, detects duplicates by hash and moves them to a `_duplicates` folder instead of deleting, and writes a `report.json` summary (files moved per folder, space saved) and a full log. Test it on a trial folder of 40 files you create with a script.'),
      test: [
        { q: B('لكي تضيف إلى نهاية ملف بدون أن تحذفه:', 'To add to the end of a file without erasing it:'), o: ['"a"', '"w"', '"r"'], a: 0, why: B('append.', 'append.') },
        { q: B('`Path("a") / "b" / "c.txt"`:', '`Path("a") / "b" / "c.txt"`:'), o: [B('مسار a/b/c.txt حسب النظام', 'the path a/b/c.txt for your system'), B('قسمة', 'a division'), B('خطأ', 'an error')], a: 0, why: B('/ تبني المسارات.', '/ builds paths.') },
        { q: B('`Path("x.tar.gz").suffix`:', '`Path("x.tar.gz").suffix`:'), o: ['".gz"', '".tar.gz"', '"x"'], a: 0, why: B('آخر امتداد فقط (suffixes تُرجعها كلها).', 'Only the last one (suffixes returns them all).') },
        { q: B('`for line in f:` كل line تنتهي غالباً بـ:', 'With `for line in f:` each line usually ends with:'), o: ['"\\n"', '" "', B('لا شيء', 'nothing')], a: 0, why: B('احذفها بـ rstrip.', 'Remove it with rstrip.') },
        { q: B('آمن طريقة تحذف بها ملفات كثيرة:', 'The safest way to delete many files:'), o: [B('dry run ثم نقل إلى سلة', 'a dry run, then move to a trash folder'), B('rmtree مباشرة', 'rmtree straight away'), B('دون لوج', 'without a log')], a: 0, why: B('ترى وترجع إذا أخطأت.', 'You can see and undo mistakes.') },
        { q: B('`dirs[:] = [...]` داخل os.walk:', '`dirs[:] = [...]` inside os.walk:'), o: [B('يمنع الدخول في الفولدرات التي حذفتها', 'stops it entering the folders you removed'), B('يحذف الفولدرات', 'deletes the folders'), B('ليس له أثر', 'has no effect')], a: 0, why: B('تعدّل القائمة التي سيكمل بها os.walk.', 'You edit the list os.walk continues with.') },
        { q: B('الدالة التي فيها `yield`:', 'A function containing `yield`:'), o: [B('generator يُرجع قيماً واحدة واحدة', 'is a generator returning values one by one'), B('تُرجع None', 'returns None'), B('تطبع', 'prints')], a: 0, why: B('مفيدة للنتائج الكثيرة.', 'Useful for many results.') },
        { q: B('ملفان باسمين مختلفين ولهما الـ hash نفسه:', 'Two files with different names and the same hash:'), o: [B('مكرران', 'are duplicates'), B('مختلفان', 'are different'), B('تالفان', 'are corrupted')], a: 0, why: B('المحتوى نفسه.', 'Same content.') },
        { q: B('`json.dump(d, f)` الـ f يجب أن تكون:', 'In `json.dump(d, f)`, f must be:'), o: [B('ملف مفتوح للكتابة', 'a file open for writing'), B('اسم الملف كنص', 'the file name as text'), B('dict', 'a dict')], a: 0, why: B('dump تكتب في ملف مفتوح.', 'dump writes to an open file.') },
        { q: B('Excel يفتح CSV عربي بشكل صحيح عندما تكتبه بـ:', 'Excel opens an Arabic CSV correctly when written with:'), o: ['utf-8-sig', 'ascii', 'latin-1'], a: 0, why: B('الـ BOM.', 'The BOM.') },
        { q: B('`shutil.make_archive("b", "zip", "folder")` يفعل:', '`shutil.make_archive("b", "zip", "folder")` creates:'), o: ['b.zip', 'folder.zip', 'b/folder'], a: 0, why: B('اسم الأرشيف أولاً.', 'The first argument names the archive.') },
        { q: B('فتح ملف غير موجود للقراءة يُطلق:', 'Opening a missing file for reading raises:'), o: ['FileNotFoundError', 'KeyError', 'OSError: disk full'], a: 0, why: B('الملف غير موجود.', 'The file does not exist.') }
      ] }
  ]
};
