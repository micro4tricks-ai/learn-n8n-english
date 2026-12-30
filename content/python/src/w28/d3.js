// Python week 28, day 3 — a command with a name ([project.scripts], __main__, uvx), a good member of a pipe (stdin, stdout, stderr), streaming and a closed pipe, UTF-8 on Windows, testing a command.
// Checked 2026-12-30: uv 0.12.1 and Python 3.14.10 on Windows 11 here, 3.14.2 in the page. argparse itself is week 20, day 4.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أمر له اسم، ويعمل مع غيره', 'A command with a name, that works with others'),
  goal: B('تجعل الحزمة أمراً في الطرفية، يقرأ من أمر قبله ويكتب لأمر بعده، ولا ينكسر مع العربية على ويندوز، وتختبره كله.',
    'You make the package a command in the terminal that reads from the one before it and writes for the one after it, does not break on Arabic text under Windows, and is tested as a whole.'),
  learn: [
    L(B('من `python file.py` إلى `saudi-phone`', 'From `python file.py` to `saudi-phone`'),
      B('في الأسبوع 20 كتبت أمراً بـ `argparse`. وتشغله هكذا: `python C:\\work\\tools\\phones.py`. أما أوامر غيرك فلها اسم تكتبه من أي مجلد. الفرق سطران في `pyproject.toml`:\n\n```\n[project.scripts]\nsaudi-phone = "saudi_phone.cli:main"\n```\n\nالاسم، ثم الملف، ثم الدالة. وعند التثبيت يُصنع ملف صغير (`saudi-phone.exe` على ويندوز) لا يفعل إلا هذا:\n\n```\nfrom saudi_phone.cli import main\nsys.exit(main())\n```\n\nولاحظ ما يعنيه السطر الأخير: **ما تعيده `main` هو رمز الخروج**. `None` و`0` نجاح، وأي عدد آخر فشل. ونص؟ يُطبع في stderr، والرمز 1.\n\n**اجعل توقيعها هكذا:** `def main(argv: list[str] | None = None) -> int`. لا يمرر الملف الصغير شيئاً، فتأخذ `argparse` ما كُتب في الطرفية. وفي الاختبار تمرر أنت قائمة.\n\n**ويشغّلها الناس بثلاث طرق:**\n\n```\nuv run saudi-phone 0551234567          # داخل مشروع\nuv tool install saudi-phone            # أمر دائم، في بيئة وحده\nuvx saudi-phone 0551234567             # مرة واحدة، بلا تثبيت\n```\n\nوأضف ملف `__main__.py` بسطرين، فيعمل `python -m saudi_phone` أيضاً، وهو ما ينقذك حين لا يكون مجلد الأوامر في `PATH`.\n\nوبعد أي تغيير في `[project.scripts]` شغّل `uv sync`: الملف الصغير يُصنع عند التثبيت.',
        'In week 20 you wrote a command with `argparse`. You run it with `python C:\\work\\tools\\phones.py`. The commands of others have a name that you can write from any folder. The difference is two lines in `pyproject.toml`:\n\n```\n[project.scripts]\nsaudi-phone = "saudi_phone.cli:main"\n```\n\nThe name, then the file, then the function. During the install a small file is made (`saudi-phone.exe` on Windows), which does nothing but this:\n\n```\nfrom saudi_phone.cli import main\nsys.exit(main())\n```\n\nNotice what the last line means: **what `main` returns is the exit code**. `None` and `0` are a success, any other number is a failure. And a text? It is printed to stderr, and the code is 1.\n\n**Give it this signature:** `def main(argv: list[str] | None = None) -> int`. The small file hands in nothing, so `argparse` takes what was written in the terminal. In a test, you hand in a list.\n\n**People run it in three ways:**\n\n```\nuv run saudi-phone 0551234567          # inside of a project\nuv tool install saudi-phone            # a lasting command, in an environment of its own\nuvx saudi-phone 0551234567             # once, without installing\n```\n\nAdd a file `__main__.py` of two lines, and `python -m saudi_phone` works too. That saves you when the folder of commands is not in the `PATH`.\n\nAfter each change in `[project.scripts]`, run `uv sync`: the small file is made at the install.'),
      `import importlib
import sys
import types

# A package with one command, made here so that you can run it
cli = types.ModuleType("saudi_phone_cli")
exec('''
import argparse

def main(argv=None):
    parser = argparse.ArgumentParser(prog="saudi-phone", description="Clean mobile numbers")
    parser.add_argument("numbers", nargs="+")
    args = parser.parse_args(argv)
    good = [number for number in args.numbers if number.startswith("05") and len(number) == 10]
    for number in good:
        print("+966" + number[1:])
    return 0 if len(good) == len(args.numbers) else 1
''', cli.__dict__)
sys.modules["saudi_phone_cli"] = cli

def small_file(entry):
    """What the installer writes for:  saudi-phone = "saudi_phone_cli:main" """
    module, function = entry.split(":")
    return getattr(importlib.import_module(module), function)

for typed in (["0551234567"], ["0551234567", "123"], []):
    sys.argv = ["saudi-phone", *typed]
    try:
        sys.exit(small_file("saudi_phone_cli:main")())
    except SystemExit as end:
        print("saudi-phone", *typed, " -> exit code", end.code)`,
      B('كتبت `return True` في آخر `main` لتقول «نجحت». `True` تساوي 1، و1 رمز فشل. فالمجدول أرسل إليك رسالة خطأ كل صباح عن عمل نجح.', 'You wrote a `return True` at the end of `main` to say “it worked”. `True` equals 1, and 1 is a failure. So the scheduler sent you an error message each morning, about work that had succeeded.'), { run: 1 }),
    L(B('حلقة في سلسلة', 'One link in a chain'),
      B('في الطرفية تصل الأوامر بعضها ببعض بخط عمودي: ناتج الأول يدخل في الثاني. هذا **الأنبوب** (pipe):\n\n```\ntype customers.txt | saudi-phone | sort > clean.txt\n```\n\nأمرك حلقة جيدة إن التزم بأربعة أمور:\n\n1. **يقرأ من stdin** إن لم تُكتب له أسماء ملفات. والعلامة `-` تعني «من stdin» بالاتفاق.\n2. **stdout للنتائج وحدها**، سطر لكل عنصر. لا «أهلاً» ولا «تم بنجاح».\n3. **stderr لكل كلام آخر**: التقدم والتحذير والخطأ. يظهر على الشاشة، ولا يدخل في `clean.txt`.\n4. **رمز الخروج** يقول كيف انتهى، كما في الأسبوع 20.\n\nوكيف تعرف أن أحداً لم يصل شيئاً بأمرك، فهو سينتظر إلى الأبد؟ `sys.stdin.isatty()` صحيحة حين تكون لوحة المفاتيح هي المصدر. عندها اطبع المساعدة بدلاً من الصمت.\n\n**وللبرامج لا للناس: `--json`.** سطر JSON لكل نتيجة. السطر الواحد يُقرأ وحده، ولا ينتظر القارئ نهاية القائمة. ومن يقرأ `Riyadh     3` بتقطيع المسافات سينكسر برنامجه يوم تغير عرض العمود. أما JSON فوعد.',
        'In a terminal, commands are joined with a vertical bar: the output of the first goes into the second. This is a **pipe**:\n\n```\ntype customers.txt | saudi-phone | sort > clean.txt\n```\n\nYour command is a good link if it keeps to four things:\n\n1. **It reads from stdin** if no files were named. By agreement, a `-` means “from stdin”.\n2. **stdout is for the results alone**, one line for each item. No “hello”, and no “done”.\n3. **stderr is for all other talk**: progress, warnings, errors. It shows on the screen, and does not go into `clean.txt`.\n4. **The exit code** says how it ended, as in week 20.\n\nHow do you know that nobody joined anything to your command, so that it would wait for ever? `sys.stdin.isatty()` is true when the source is the keyboard. Then print the help, in place of a silence.\n\n**For programs, and not for people: `--json`.** One line of JSON for each result. A line can be read on its own, and the reader does not wait for the end of the list. Whoever reads `Riyadh     3` by cutting at the spaces has a program that breaks on the day when you change the width of the column. JSON is a promise.'),
      `import argparse
import io
import json
import sys

def main(argv=None):
    parser = argparse.ArgumentParser(prog="saudi-phone")
    parser.add_argument("numbers", nargs="*")
    parser.add_argument("--json", action="store_true", help="one line of JSON for each number")
    args = parser.parse_args(argv)
    if not args.numbers and sys.stdin.isatty():
        parser.print_help(sys.stderr)
        return 2
    wrong = 0
    for raw in args.numbers or map(str.strip, sys.stdin):
        ok = len(raw) == 10 and raw.startswith("05")
        clean = "+966" + raw[1:] if ok else None
        if args.json:
            print(json.dumps({"raw": raw, "clean": clean}, ensure_ascii=False))
        elif ok:
            print(clean)
        if not ok:
            wrong += 1
            print(f"saudi-phone: not a mobile number: {raw}", file=sys.stderr)
    return 1 if wrong else 0

def pipe(text, argv):
    """text | saudi-phone ..."""
    keep = sys.stdin, sys.stdout, sys.stderr
    sys.stdin, sys.stdout, sys.stderr = io.StringIO(text), io.StringIO(), io.StringIO()
    try:
        code = main(argv)
        return code, sys.stdout.getvalue(), sys.stderr.getvalue()
    finally:
        sys.stdin, sys.stdout, sys.stderr = keep

for argv in ([], ["--json"]):
    code, out, err = pipe("0551234567\\n12345\\n0509876543\\n", argv)
    print("exit code", code)
    print("  to the next command:", out.splitlines())
    print("  to the screen:      ", err.splitlines())`,
      B('طبعت «Loading…» بـ `print` عادية. على الشاشة جميلة. ومن كتب `report --json > data.json` صار أول سطر في ملفه ليس JSON، ولم يُفتح.', 'You printed a “Loading…” with an ordinary `print`. It looks fine on the screen. Whoever wrote `report --json > data.json` got a file whose first line is not JSON, and which does not open.'), { run: 1 }),
    L(B('اعمل والسطور تصل، وتوقف حين يكفي', 'Work while the lines arrive, and stop when it is enough'),
      B('```\nlines = sys.stdin.read().splitlines()     # ينتظر النهاية\nfor line in sys.stdin:                    # يعمل الآن\n```\n\nالأول يجمع كل شيء في الذاكرة، ولا يعمل أبداً مع ما لا نهاية له، مثل سجل يكبر. والثاني مولّد (الأسبوع 25): سطر يدخل وسطر يخرج.\n\nواكتب بالطريقة نفسها: اطبع كل نتيجة فور وصولها، لا كلها في النهاية. وحين يذهب الناتج إلى أنبوب تجمعه بايثون في دفعات من بضعة كيلوبايت. إن كان القارئ ينتظر سطراً سطراً فاكتب `print(line, flush=True)`.\n\n**ومن بعدك قد يكتفي قبل أن تنتهي:**\n\n```\nsaudi-phone < million.txt | head -5\n```\n\n`head` أخذ خمسة أسطر وأغلق الباب. والكتابة في باب مغلق ترفع **`BrokenPipeError`**. جرّبتها: أكثر من عشرة أسطر حمراء، ورمز 120. وليس هذا خطأ منك ولا من المستخدم، فلا تخفه به. اخرج بهدوء:\n\n```\nexcept BrokenPipeError:\n    os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())\n    return 1\n```\n\nالسطر الأوسط يوجّه ما بقي في المخزن إلى لا مكان، كي لا تحاول بايثون كتابته ثانية وهي تُغلق.\n\nو**`Ctrl+C`**: أمسك `KeyboardInterrupt` في المكان نفسه، وأعد `130`. هذا هو الرمز المتفق عليه لمن أوقفه المستخدم.',
        '```\nlines = sys.stdin.read().splitlines()     # waits for the end\nfor line in sys.stdin:                    # works now\n```\n\nThe first one collects everything in memory, and never works with something that has no end, such as a log that grows. The second is a generator (week 25): a line goes in, and a line comes out.\n\nWrite in the same way: print each result as soon as it comes, and not all of them at the end. When the output goes into a pipe, Python collects it into parts of a few kilobytes. If the reader waits for line after line, write `print(line, flush=True)`.\n\n**The one after you may have had enough before you are done:**\n\n```\nsaudi-phone < million.txt | head -5\n```\n\n`head` took five lines and closed the door. Writing to a closed door raises a **`BrokenPipeError`**. I tried it: more than ten red lines, and the code 120. This is no mistake of yours, nor of the user, so do not frighten them with it. Leave quietly:\n\n```\nexcept BrokenPipeError:\n    os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())\n    return 1\n```\n\nThe middle line sends what is still in the buffer to nowhere, so that Python does not try to write it once more while it closes.\n\nAnd **`Ctrl+C`**: catch the `KeyboardInterrupt` in the same place, and return `130`. That is the agreed code for “the user stopped it”.'),
      `import itertools

def log_that_never_ends():
    for number in itertools.count(1):
        yield f"055{number:07}"

def clean(lines):                                 # a generator: a line in, a line out
    for line in lines:
        clean.seen += 1
        yield "+966" + line[1:]

clean.seen = 0
class Head:
    """Like head -3: takes three lines, and closes the door"""
    lines = 0
    def write(self, text):
        if self.lines == 3:
            raise BrokenPipeError(32, "Broken pipe")
        self.lines += 1
        print("   head got:", text)

def run(out):
    try:
        for number in clean(log_that_never_ends()):
            out.write(number)
        return 0
    except BrokenPipeError:
        return 1                                  # nothing to say: the reader had enough

print("exit code", run(Head()), "after", clean.seen, "lines of a list without an end")`,
      B('كتبت `except Exception: pass` حول كل شيء كي يختفي `BrokenPipeError`. اختفى، واختفى معه كل خطأ آخر: ملف غير موجود، وبيانات مكسورة. والرمز 0.', 'You wrapped everything in an `except Exception: pass` so that the `BrokenPipeError` would go away. It did, and with it all other errors: a missing file, broken data. And the code was 0.'), { run: 1 }),
    L(B('العربية في الأنبوب على ويندوز', 'Arabic text in a pipe, on Windows'),
      B('برنامجك يطبع «الرياض» على الشاشة بلا مشكلة. ثم كتب زميلك:\n\n```\ncities | sort\n```\n\nوهذا ما حدث عندي على ويندوز 11 مع بايثون 3.14:\n\n```\nUnicodeEncodeError: \'charmap\' codec can\'t encode characters\n```\n\nالسبب: بايثون تكتب إلى **الشاشة** بـ UTF-8. أما إلى **أنبوب أو ملف** فتستعمل ترميز النظام القديم، مثل cp1252، ولا عربية فيه. وعند القراءة أسوأ: لا خطأ، بل حروف مثل `Ø§Ù„` تدخل في بياناتك بصمت.\n\nوالحل في أول `main`، قبل أن تقرأ شيئاً:\n\n```\nfor stream in (sys.stdin, sys.stdout, sys.stderr):\n    stream.reconfigure(encoding="utf-8")\n```\n\nجرّبت البرنامج نفسه بعدها، فمرت العربية في الاتجاهين.\n\nمن بايثون **3.15** صار UTF-8 هو الافتراضي في كل مكان. لكن حزمتك تعمل على ما قبلها أيضاً، فاترك السطرين.\n\n**والملفات مثلها:** اكتب `encoding="utf-8"` في كل `open`. وملف CSV سيُفتح في Excel؟ `utf-8-sig`.\n\nوفي الاختبارات تكون `sys.stdout` شيئاً آخر ليس فيه `reconfigure`، مثل `StringIO`. لهذا يسأل القالب في الأسفل قبل أن ينادي.',
        'Your program prints `الرياض` (Riyadh) on the screen without a problem. Then a colleague wrote:\n\n```\ncities | sort\n```\n\nThis is what happened on my Windows 11 with Python 3.14:\n\n```\nUnicodeEncodeError: \'charmap\' codec can\'t encode characters\n```\n\nThe reason: Python writes to the **screen** in UTF-8. But to a **pipe or a file** it uses the old encoding of the system, such as cp1252, which has no Arabic. When reading it is worse: there is no error, and letters like `Ø§Ù„` go silently into your data.\n\nThe cure stands at the beginning of `main`, before you read anything:\n\n```\nfor stream in (sys.stdin, sys.stdout, sys.stderr):\n    stream.reconfigure(encoding="utf-8")\n```\n\nI tried the same program after that, and the Arabic text went through in both directions.\n\nSince Python **3.15**, UTF-8 is the default everywhere. But your package also runs on the ones before it, so leave the two lines in.\n\n**It is the same with files:** write `encoding="utf-8"` in each `open`. A CSV that will be opened in Excel? `utf-8-sig`.\n\nIn the tests, `sys.stdout` is something else that has no `reconfigure`, such as a `StringIO`. That is why the template below asks before it calls.'),
      `import io

city = "\\u0627\\u0644\\u0631\\u064a\\u0627\\u0636"            # Riyadh, in Arabic letters

def through_a_pipe(text, writes, reads):
    pipe = io.BytesIO()
    out = io.TextIOWrapper(pipe, encoding=writes)
    try:
        out.write(text)
        out.flush()
    except UnicodeEncodeError as error:
        return type(error).__name__
    got = pipe.getvalue().decode(reads, errors="replace")
    return "the same text" if got == text else f"silently wrong: {len(got)} letters in place of {len(text)}"

print("writes cp1252:             ", through_a_pipe(city, "cp1252", "utf-8"))
print("writes utf-8, reads cp1252:", through_a_pipe(city, "utf-8", "cp1252"))
print("both utf-8:                ", through_a_pipe(city, "utf-8", "utf-8"))

old = io.TextIOWrapper(io.BytesIO(), encoding="cp1252")
old.reconfigure(encoding="utf-8")
print("after reconfigure:         ", old.encoding, old.write(city), "letters written")`,
      B('حذفت الخطأ بـ `errors="ignore"`. لا خطأ بعد اليوم، وأسماء العملاء صارت أسطراً فارغة في الملف. الخطأ كان يحميك.', 'You removed the error with an `errors="ignore"`. No errors any more, and the names of the customers became empty lines in the file. The error was protecting you.'), { run: 1 }),
    L(B('اختبر الأمر كله، بلا طرفية', 'Test the whole command, without a terminal'),
      B('أمر سطر فيه `main(argv)` تعيد عدداً: يُختبر كأي دالة. وpytest تعطيك الباقي:\n\n- **`capsys.readouterr()`**: ما طُبع، في `.out` و`.err` كل على حدة.\n- **`monkeypatch.setattr("sys.stdin", io.StringIO("..."))`**: ما يأتي من الأنبوب.\n- **`pytest.raises(SystemExit)`**: حين ترفض `argparse` خياراً. والرمز في `.value.code`، وهو 2.\n\n**ماذا تختبر؟**\n\n1. الطريق السعيد: الناتج والرمز 0.\n2. مدخل خاطئ: **stdout لا يزال نظيفاً**، والكلام في stderr، والرمز 1.\n3. القراءة من الأنبوب.\n4. `--json`: كل سطر يُقرأ وحده بـ `json.loads`.\n\n**واختبار واحد للأمر الحقيقي**، كما يشغله الناس:\n\n```\ndef test_the_real_command():\n    done = subprocess.run([sys.executable, "-m", "saudi_phone"], input="0551234567\\n",\n                          capture_output=True, text=True, encoding="utf-8")\n    assert (done.returncode, done.stdout) == (0, "+966551234567\\n")\n```\n\nهذا يجد ما لا تجده البقية: ملف `__main__.py` ناقص، واستيراد مكسور، وترميز خاطئ. وهو أبطأ مئة مرة، فواحد أو اثنان يكفيان.\n\nولا تختبر نص المساعدة حرفاً بحرف: شكله يتغير مع نسخة بايثون.',
        'A command whose `main(argv)` returns a number is tested like any function. pytest gives you the rest:\n\n- **`capsys.readouterr()`**: what was printed, with `.out` and `.err` apart.\n- **`monkeypatch.setattr("sys.stdin", io.StringIO("..."))`**: what comes from the pipe.\n- **`pytest.raises(SystemExit)`**: when `argparse` refuses an option. The code is in `.value.code`, and it is 2.\n\n**What do you test?**\n\n1. The happy way: the output, and the code 0.\n2. A wrong input: **stdout is still clean**, the talk is in stderr, and the code is 1.\n3. Reading from the pipe.\n4. `--json`: each line can be read on its own by `json.loads`.\n\n**And one test of the real command**, as people run it:\n\n```\ndef test_the_real_command():\n    done = subprocess.run([sys.executable, "-m", "saudi_phone"], input="0551234567\\n",\n                          capture_output=True, text=True, encoding="utf-8")\n    assert (done.returncode, done.stdout) == (0, "+966551234567\\n")\n```\n\nIt finds what the others do not: a missing `__main__.py`, a broken import, a wrong encoding. It is a hundred times slower, so one or two of them are enough.\n\nDo not test the text of the help letter by letter: its shape changes with the version of Python.'),
      `import io
import sys

import pytest

def main(argv=None):
    import argparse
    parser = argparse.ArgumentParser(prog="saudi-phone")
    parser.add_argument("numbers", nargs="*")
    parser.add_argument("--strict", action="store_true")
    args = parser.parse_args(argv)
    code = 0
    for raw in args.numbers or map(str.strip, sys.stdin):
        if raw.startswith("05") and len(raw) == 10:
            print("+966" + raw[1:])
        else:
            print("wrong:", raw, file=sys.stderr)
            code = 1 if args.strict else 0
    return code

def test_a_good_number(capsys):
    assert main(["0551234567"]) == 0
    assert capsys.readouterr().out == "+966551234567\\n"

def test_the_talk_stays_out_of_the_results(capsys):
    assert main(["--strict", "123", "0551234567"]) == 1
    screen = capsys.readouterr()
    assert screen.out == "+966551234567\\n"
    assert "123" in screen.err

def test_from_a_pipe(capsys, monkeypatch):
    monkeypatch.setattr("sys.stdin", io.StringIO("0551234567\\n0509876543\\n"))
    assert main([]) == 0
    assert len(capsys.readouterr().out.splitlines()) == 2

def test_an_unknown_option():
    with pytest.raises(SystemExit) as end:
        main(["--strct"])
    assert end.value.code == 2

pytest.main(["-v", "--no-header", "-p", "no:cacheprovider", __file__])`,
      B('كل اختباراتك تنادي `main([...])` وتنجح. والأمر عند الناس يقول `ModuleNotFoundError`: السطر في `[project.scripts]` فيه خطأ إملائي، ولا اختبار يمر منه.', 'All of your tests call `main([...])`, and pass. For other people the command says `ModuleNotFoundError`: there is a spelling mistake in `[project.scripts]`, and no test goes that way.'), { run: 1 })
  ],
  practice: [
    P('أضف `[project.scripts]` إلى حزمتك، ثم `uv run` مع اسم الأمر. ثم اكتب اسم الدالة خطأً، وشغّل ثانية.', 'Add a `[project.scripts]` to your package, and then `uv run` with the name of the command. Then misspell the name of the function, and run it again.', '`ImportError: cannot import name ...`، ومعه مسار الملف الصغير.', '`ImportError: cannot import name ...`, with the path of the small file.'),
    P('في المثال الأول أضف `return True` في آخر `main`. ما رمز الخروج؟ ومع `return "no numbers"`؟', 'In the first example, put a `return True` at the end of `main`. What is the exit code? And with a `return "no numbers"`?', '`True`، أي 1. ومع النص يصير النص هو `end.code`: يُطبع في stderr، والرمز 1.', '`True`, which is 1. With the text, `end.code` is the text: it is printed to stderr, and the code is 1.'),
    P('شغّل أمراً لك مع `> out.txt`، وافتح الملف. هل فيه سطر ليس نتيجة؟', 'Run a command of yours with `> out.txt`, and open the file. Is there a line in it that is not a result?', 'كل سطر كهذا مكانه stderr.', 'Each line of that kind belongs in stderr.'),
    P('على ويندوز: `python -c "print(\'✓\')" > x.txt`. ماذا حدث؟ وعلى الشاشة بلا `>`؟', 'On Windows: `python -c "print(\'✓\')" > x.txt`. What happened? And on the screen, without the `>`?', 'مع بايثون 3.14: `UnicodeEncodeError` في الملف، ولا مشكلة على الشاشة.', 'With Python 3.14: a `UnicodeEncodeError` for the file, and no problem on the screen.'),
    P('في مثال الاختبارات احذف `file=sys.stderr`. أي اختبار يفشل؟', 'In the example with the tests, take out the `file=sys.stderr`. Which test fails?', '`test_the_talk_stays_out_of_the_results`: الكلام اختلط بالنتائج.', '`test_the_talk_stays_out_of_the_results`: the talk is mixed with the results.'),
    P('شغّل `uv tool install .` في مجلد حزمتك، وافتح طرفية جديدة في مجلد آخر، واكتب اسم الأمر. ثم `uv tool uninstall`.', 'Run `uv tool install .` in the folder of your package, open a new terminal in another folder, and write the name of the command. Then do an `uv tool uninstall`.', 'يعمل من أي مكان. وإن لم يُعرف الاسم فشغّل `uv tool update-shell`.', 'It works from anywhere. If the name is not known, run `uv tool update-shell`.')
  ],
  drills: [
    D(B('اكتب `run_entry(entry, argv)`: ‏`entry` مثل `"package.cli:main"`. استورد الملف، ونادِ الدالة مع `argv`، وأعد رمز الخروج عدداً: `None` هو 0، و`SystemExit` رمزها هو الناتج (و`None` فيها 0، ونص فيها 1). وشكل خاطئ لـ `entry` (بلا نقطتين، أو جزء فارغ) يرفع `ValueError`.', 'Write `run_entry(entry, argv)`: `entry` is like `"package.cli:main"`. Import the file, call the function with `argv`, and return the exit code as a number: a `None` is 0, and for a `SystemExit` its code is the result (a `None` in it is 0, and a text in it is 1). A wrong shape of `entry` (no colon, or an empty part) raises a `ValueError`.'),
      `import importlib

def run_entry(entry, argv):
    module, function = entry.split(":")
    return getattr(importlib.import_module(module), function)(argv)
`,
      { test: `import sys, types
tool = types.ModuleType("tool_for_test")
seen = []
def quits(code):
    def main(argv):
        raise SystemExit(code)
    return main
tool.good = lambda argv: seen.append(argv)
tool.three = lambda argv: 3
tool.yes = lambda argv: True
tool.none, tool.text, tool.two = quits(None), quits("no such file"), quits(2)
sys.modules["tool_for_test"] = tool
for name, right in {"good": 0, "three": 3, "yes": 1, "none": 0, "text": 1, "two": 2}.items():
    code = run_entry(f"tool_for_test:{name}", ["a"])
    assert code == right and type(code) is int, f"{name}: {code!r}"
assert seen == [["a"]]
for bad in ("tool_for_test", ":main", "tool_for_test:", "a:b:c"):
    try:
        run_entry(bad, [])
    except ValueError:
        pass
    else:
        assert False, bad` },
      [B('`parts = entry.split(":")`، ثم `len(parts) != 2 or not all(parts)`.', '`parts = entry.split(":")`, and then `len(parts) != 2 or not all(parts)`.'), B('ضع نتيجة الدالة ورمز `SystemExit` في متغير واحد، وحوّله في النهاية.', 'Put the result of the function and the code of the `SystemExit` into one variable, and convert it at the end.')],
      `import importlib

def run_entry(entry, argv):
    parts = entry.split(":")
    if len(parts) != 2 or not all(parts):
        raise ValueError(f"not like package.module:function: {entry!r}")
    function = getattr(importlib.import_module(parts[0]), parts[1])
    try:
        code = function(argv)
    except SystemExit as end:
        code = end.code
    if code is None:
        return 0
    return int(code) if isinstance(code, int) else 1
`),
    D(B('اكتب المولّد `items(lines)`: يعطي كل سطر بلا مسافات في طرفيه، ويتخطى الفارغ وما يبدأ بـ `#`، ويزيل `\\ufeff` من أول سطر (يضعها ويندوز في أول الملف). لا يقرأ سطراً قبل أن يُطلب منه.', 'Write the generator `items(lines)`: it gives each line without spaces at its ends, passes over empty lines and those that begin with a `#`, and takes a `\\ufeff` away from the first line (Windows puts it at the beginning of a file). It reads no line before it is asked for one.'),
      `def items(lines):
    return [line.strip() for line in list(lines)]
`,
      { test: `taken = []
def endless():
    n = 0
    while True:
        n += 1
        taken.append(n)
        if n > 100:
            raise AssertionError("it reads everything before it gives anything")
        yield f"  line {n} \\n"
flow = items(endless())
assert taken == [], "nothing was asked for yet"
assert next(flow) == "line 1" and next(flow) == "line 2" and taken == [1, 2]
assert list(items(["\\ufeff0551234567\\r\\n", "\\n", "# old\\n", "   \\n", "  # x\\n", "a # b\\n", "0509876543"])) == ["0551234567", "a # b", "0509876543"]
assert list(items(["\\ufeff# title\\n", "x"])) == ["x"] and list(items([])) == []` },
      [B('`for number, line in enumerate(lines)`، والعلامة في الأول فقط.', '`for number, line in enumerate(lines)`, with the mark only in the first one.'), B('`yield` لا `return`: لهذا يتوقف بين سطر وآخر.', '`yield`, and not `return`: that is what makes it stop between lines.')],
      `def items(lines):
    for number, line in enumerate(lines):
        if number == 0:
            line = line.removeprefix("\\ufeff")
        line = line.strip()
        if line and not line.startswith("#"):
            yield line
`),
    D(B('اكتب `main(argv, stdin, stdout, stderr)`: تنظف أرقام الجوال. من `argv` إن كان فيها شيء، وإلا من `stdin` سطراً سطراً. الصحيح `05` وثمانية أرقام: اكتب `+966…` في stdout **فور قراءته**. والخطأ في stderr: `line 3: 12345`، والعدّ من 1. أعد 0 إن صح الكل، و1 إن كان فيها خطأ، و2 إن لم يصل شيء مع سطر `nothing to do` في stderr. الأسطر الفارغة تُعد ولا تُعالج.', 'Write `main(argv, stdin, stdout, stderr)`: it cleans mobile numbers. From `argv` if there is something in it, otherwise from `stdin`, line by line. A right one is `05` with eight more digits: write the `+966…` to stdout **as soon as it is read**. A wrong one goes to stderr: `line 3: 12345`, counting from 1. Return 0 if all were right, 1 if one was wrong, and 2 if nothing came, with a line `nothing to do` in stderr. Empty lines are counted, but not handled.'),
      `import re

def main(argv, stdin, stdout, stderr):
    for raw in argv or stdin.read().split():
        print("+966" + raw[1:], file=stdout)
    return 0
`,
      { test: `import io
def run(argv, text=""):
    out, err = io.StringIO(), io.StringIO()
    return main(argv, io.StringIO(text), out, err), out.getvalue(), err.getvalue()
assert run(["0551234567"]) == (0, "+966551234567\\n", "")
assert run([], "0551234567\\n\\n12345\\n0509876543\\n") == (1, "+966551234567\\n+966509876543\\n", "line 3: 12345\\n"), run([], "0551234567\\n\\n12345\\n0509876543\\n")
assert run([], "") == (2, "", "nothing to do\\n") and run([], "\\n  \\n") == (2, "", "nothing to do\\n")
assert run(["05512345678", "x0551234567", "055 123 4567"])[0] == 1 and run(["05512345678"])[1] == ""
out = io.StringIO()
def slowly():
    yield "0551234567\\n"
    assert out.getvalue() == "+966551234567\\n", "write each result as soon as it is read"
    yield "0509876543\\n"
assert main([], slowly(), out, io.StringIO()) == 0` },
      [B('`for number, raw in enumerate(argv or stdin, 1)`: كلاهما يُدار عليه سطراً سطراً.', '`for number, raw in enumerate(argv or stdin, 1)`: you can walk over both, item by item.'), B('`re.fullmatch(r"05\\\\d{8}", raw)`، وعدّادان: كم عولج، وكم أخطأ.', '`re.fullmatch(r"05\\\\d{8}", raw)`, and two counters: how many were handled, and how many were wrong.')],
      `import re

def main(argv, stdin, stdout, stderr):
    handled = wrong = 0
    for number, raw in enumerate(argv or stdin, 1):
        raw = raw.strip()
        if not raw:
            continue
        handled += 1
        if re.fullmatch(r"05\\d{8}", raw):
            print("+966" + raw[1:], file=stdout)
        else:
            wrong += 1
            print(f"line {number}: {raw}", file=stderr)
    if not handled:
        print("nothing to do", file=stderr)
        return 2
    return 1 if wrong else 0
`),
    D(B('اكتب `show(rows, out, form="text")`: ‏`rows` قائمة قواميس بالمفاتيح نفسها. مع `"json"`: سطر JSON لكل صف، والعربية تبقى حروفاً. ومع `"csv"`: عناوين ثم صفوف. ومع `"text"`: أعمدة متساوية العرض بينها مسافتان، ولا مسافات في آخر السطر. قائمة فارغة لا تكتب شيئاً، وشكل آخر يرفع `ValueError`.', 'Write `show(rows, out, form="text")`: `rows` is a list of dictionaries with the same keys. With `"json"`: a line of JSON for each row, and Arabic stays as letters. With `"csv"`: headings, and then rows. With `"text"`: columns of equal width with two spaces between them, and no spaces at the end of a line. An empty list writes nothing, and any other form raises a `ValueError`.'),
      `import csv
import json

def show(rows, out, form="text"):
    for row in rows:
        print(row, file=out)
`,
      { test: `import io
def text(rows, *form):
    out = io.StringIO()
    show(rows, out, *form)
    return out.getvalue()
city = "\\u062c\\u062f\\u0629"
rows = [{"city": "Riyadh", "orders": 12}, {"city": city, "orders": 3}]
lines = text(rows, "json").splitlines()
assert [json.loads(line) for line in lines] == rows and city in lines[1], lines
assert text(rows, "csv").replace("\\r", "") == f"city,orders\\nRiyadh,12\\n{city},3\\n"
assert text(rows) == f"city    orders\\nRiyadh  12\\n{city}     3\\n", text(rows)
assert text([{"a": "x, y", "b": None}], "csv").replace("\\r", "") == 'a,b\\n"x, y",\\n'
assert text([], "json") == text([], "csv") == text([]) == ""
try:
    text(rows, "xml")
except ValueError:
    pass
else:
    assert False` },
      [B('`json.dumps(row, ensure_ascii=False)`', '`json.dumps(row, ensure_ascii=False)`'), B('اعرض كل عمود: `max(len(str(row[key])) for row in [عناوين, *rows])`.', 'The width of a column: `max(len(str(row[key])) for row in [headings, *rows])`.')],
      `import csv
import json

def show(rows, out, form="text"):
    if form not in ("text", "json", "csv"):
        raise ValueError(f"unknown form: {form}")
    if not rows:
        return
    if form == "json":
        for row in rows:
            print(json.dumps(row, ensure_ascii=False), file=out)
    elif form == "csv":
        writer = csv.DictWriter(out, rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    else:
        table = [list(rows[0])] + [[str(value) for value in row.values()] for row in rows]
        widths = [max(map(len, column)) for column in zip(*table)]
        for line in table:
            print("  ".join(cell.ljust(width) for cell, width in zip(line, widths)).rstrip(), file=out)
`),
    D(B('اكتب `run_cli(main, argv, stdin="")` لاختباراتك: تنادي `main(argv)` بعد أن تضع نص `stdin` مكان `sys.stdin` وتلتقط ما يُطبع، وتعيد `(code, out, err)`. ‏`SystemExit` تُمسك: عدد فهو الرمز، و`None` صفر، ونص يضاف إلى `err` مع سطر جديد والرمز 1. وأي خطأ آخر يُرفع، **و`sys.stdin` و`sys.stdout` و`sys.stderr` تعود كما كانت في كل حال**.', 'Write `run_cli(main, argv, stdin="")` for your tests: it calls `main(argv)` after putting the text `stdin` in the place of `sys.stdin` and catching what is printed, and returns `(code, out, err)`. A `SystemExit` is caught: a number is the code, a `None` is zero, and a text is added to `err` with a new line, with the code 1. Any other error is raised, **and `sys.stdin`, `sys.stdout` and `sys.stderr` are put back in every case**.'),
      `import io
import sys

def run_cli(main, argv, stdin=""):
    sys.stdin, sys.stdout, sys.stderr = io.StringIO(stdin), io.StringIO(), io.StringIO()
    return main(argv), sys.stdout.getvalue(), sys.stderr.getvalue()
`,
      { test: `before = sys.stdin, sys.stdout, sys.stderr
def echo(argv):
    print(*argv, sys.stdin.read(), sep="|", end="")
    print("talk", file=sys.stderr)
def quits(code):
    def main(argv):
        print("first")
        sys.exit(code)
    return main
def broken(argv):
    raise KeyError("a mistake")
results = [run_cli(echo, ["a", "b"], "from the pipe"), run_cli(quits(2), []), run_cli(quits(None), []), run_cli(quits("no such file"), [])]
now = sys.stdin, sys.stdout, sys.stderr
error = None
try:
    run_cli(broken, [])
except KeyError as caught:
    error = caught
after = sys.stdin, sys.stdout, sys.stderr
sys.stdin, sys.stdout, sys.stderr = before
assert now == before, "the streams were not put back"
assert error is not None, "a mistake in the code must be seen"
assert after == before, "the streams were not put back after an error"
assert results == [(0, "a|b|from the pipe", "talk\\n"), (2, "first\\n", ""), (0, "first\\n", ""), (1, "first\\n", "no such file\\n")], results` },
      [B('`try / except SystemExit / finally`، والإعادة في `finally`.', '`try / except SystemExit / finally`, and put them back in the `finally`.'), B('احفظ الثلاثة في متغير قبل أن تغيّرها. ونتيجة `main` قد تكون `None`.', 'Keep the three in a variable before you change them. The result of `main` may be a `None`.')],
      `import io
import sys

def run_cli(main, argv, stdin=""):
    before = sys.stdin, sys.stdout, sys.stderr
    out, err = io.StringIO(), io.StringIO()
    sys.stdin, sys.stdout, sys.stderr = io.StringIO(stdin), out, err
    try:
        code = main(argv)
    except SystemExit as end:
        code = end.code
    finally:
        sys.stdin, sys.stdout, sys.stderr = before
    if isinstance(code, str):
        err.write(code + "\\n")
        code = 1
    return code or 0, out.getvalue(), err.getvalue()
`)
  ],
  code: [
    C(B('قالب جاهز: `cli.py` كامل لحزمة', 'A ready template: a whole `cli.py` for a package'), `"""The command. All of the work is in other files; this one only talks."""
import argparse
import os
import sys
from importlib.metadata import version

from .core import InvalidNumber, to_e164

def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="saudi-phone", description="Clean Saudi mobile numbers",
                                     epilog="example:  saudi-phone < customers.txt > clean.txt")
    parser.add_argument("numbers", nargs="*", help="without any, they are read from stdin, one on each line")
    parser.add_argument("--version", action="version", version=f"%(prog)s {version('saudi-phone')}")
    return parser

def work(argv: list[str] | None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    if not args.numbers and sys.stdin.isatty():
        parser.print_help(sys.stderr)
        return 2
    wrong = 0
    for raw in args.numbers or sys.stdin:
        try:
            print(to_e164(raw))
        except InvalidNumber:
            wrong += 1
            print(f"saudi-phone: not a mobile number: {raw.strip()}", file=sys.stderr)
    return 1 if wrong else 0

def main(argv: list[str] | None = None) -> int:
    for stream in (sys.stdin, sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):                  # not in the tests
            stream.reconfigure(encoding="utf-8")
    try:
        code = work(argv)
        sys.stdout.flush()
        return code
    except KeyboardInterrupt:
        return 130
    except BrokenPipeError:                                 # the next command had enough
        os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())
        return 1`, { show: 1 }),
    C(B('قالب جاهز: `__main__.py`، كي يعمل `python -m`', 'A ready template: `__main__.py`, for `python -m`'), `import sys

from .cli import main

if __name__ == "__main__":
    sys.exit(main())`, { show: 1 })
  ],
  words: [
    W('console script', 'أمر يُصنع عند تثبيت الحزمة', 'A command that is made when a package is installed', 'The console script calls main and exits with its result.'),
    W('pipe', 'وصل ناتج أمر بمدخل الذي بعده', 'Joining the output of one command to the input of the next', 'Put sort after it, with a pipe.'),
    W('stdin', 'المدخل القياسي: لوحة المفاتيح أو الأمر السابق', 'The standard input: the keyboard, or the command before', 'Without files, it reads from stdin.'),
    W('to redirect', 'وجّه الناتج إلى ملف أو مكان آخر', 'To send the output to a file or another place', 'With > you redirect the results to a file.'),
    W('broken pipe', 'من يقرأ ناتجك أغلق الباب', 'The one who reads your output has closed the door', 'After head, a broken pipe is normal.'),
    W('capsys', 'أداة pytest تلتقط ما طُبع', 'The pytest tool that catches what was printed', 'capsys keeps out and err apart.')
  ],
  read: [
    R('Python Packaging User Guide: creating command-line tools', 'https://packaging.python.org/en/latest/guides/creating-command-line-tools/', 'من دالة إلى أمر مثبّت، خطوة خطوة', 'From a function to an installed command, step by step'),
    R('Command Line Interface Guidelines', 'https://clig.dev/', 'دليل مفتوح: كيف يكون الأمر لطيفاً مع الناس والبرامج. ابدأ بقسم The Basics', 'An open guide to commands that are kind to people and to programs. Begin with The Basics')
  ],
  challenge: B('خذ أمراً كتبته في الأسبوع 20، واجعله يعمل في هذه السلسلة: أمر يعطيه أسماء ملفات من stdin، وهو يعطي سطر JSON لكل ملف، وأمر بعده يأخذ ما يهمه. ثم أوقفه بـ `head -1`، وبـ `Ctrl+C`، وأعطه اسماً عربياً. ماذا انكسر أولاً؟',
    'Take a command that you wrote in week 20, and make it work in this chain: one command gives it file names through stdin, it gives a line of JSON for each file, and a command after it takes what it needs. Then stop it with `head -1`, stop it with `Ctrl+C`, and give it an Arabic name. What broke first?'),
  quiz: [
    Q(B('`main` تنتهي بـ `return True`. ما رمز خروج الأمر المثبّت؟', '`main` ends with a `return True`. What is the exit code of the installed command?'), ['`1`', '`0`', '`True`', '`2`'], B('sys.exit(True) مثل sys.exit(1): فشل. أعد 0 عند النجاح.', 'sys.exit(True) is like sys.exit(1): a failure. Return 0 for a success.'), 'import subprocess, sys\nprint(subprocess.run([sys.executable, "-c", "import sys; sys.exit(True)"]).returncode)'),
    Q(B('أين تكتب «عولج 500 من 2000» في أمر ناتجه يذهب إلى ملف؟', 'Where do you write “500 of 2000 done”, in a command whose output goes to a file?'), ['stderr', 'stdout', B('في الملف نفسه، كتعليق', 'In the file itself, as a comment'), B('في رمز الخروج', 'In the exit code')], B('stdout للنتائج وحدها. وstderr تظهر على الشاشة ولا تدخل في الملف.', 'stdout is for the results alone. What goes to stderr shows on the screen, and not in the file.')),
    Q(B('`tool | head -5` يطبع خمسة أسطر، ثم جداراً أحمر فيه `BrokenPipeError`. ما الصحيح؟', '`tool | head -5` prints five lines, and then a red wall with a `BrokenPipeError`. What is right?'), [B('أمسكه في `main` واخرج بهدوء', 'Catch it in `main`, and leave quietly'), B('اجمع الناتج كله ثم اطبعه مرة واحدة', 'Collect all of the output, then print it'), B('أمسك كل `Exception` وأعد صفراً', 'Catch every `Exception`, and return 0'), B('امنع المستخدم من استعمال `head`', 'Forbid the user to use `head`')], B('القارئ اكتفى، وهذا طبيعي. وجمع الناتج يحبس كل شيء في الذاكرة، ولا يمنع الخطأ.', 'The reader had enough, which is normal. Collecting the output keeps all of it in memory, and does not prevent the error.')),
    Q(B('برنامج يطبع نصاً عربياً على شاشة ويندوز، ويفشل مع `| sort` (بايثون 3.14). لماذا؟', 'A program prints Arabic text on the Windows screen, and fails with `| sort` (Python 3.14). Why?'), [B('الأنبوب يستعمل ترميزاً آخر', 'A pipe uses another encoding'), B('`sort` لا يعرف ترتيب العربية', '`sort` cannot put Arabic in order'), B('الطرفية تترجم الحروف قبل العرض', 'The terminal translates the letters'), B('الأنبوب لا ينقل إلا الأرقام والحروف اللاتينية', 'A pipe carries only digits and Latin letters')], B('إلى الشاشة UTF-8، وإلى الأنبوب ترميز النظام القديم. و`reconfigure(encoding="utf-8")` تحل الاثنين.', 'To the screen it is UTF-8, and to a pipe the old encoding of the system. A `reconfigure(encoding="utf-8")` cures both.')),
    Q(B('السجل يكبر طوال اليوم، وأمرك يقرؤه من أنبوب بـ `sys.stdin.read()`. متى يطبع أول نتيجة؟', 'A log grows all day, and your command reads it from a pipe with `sys.stdin.read()`. When does it print the first result?'), [B('حين يُغلق المصدر', 'When the log ends'), B('عند أول سطر جديد', 'At the first new line'), B('كل بضعة كيلوبايت', 'Every few kilobytes'), B('بعد ثانية تقريباً', 'After about a second')], B('read تنتظر النهاية. و`for line in sys.stdin` تعمل مع كل سطر حين يصل.', 'A read waits for the end. A `for line in sys.stdin` works with each line as it arrives.')),
    Q(B('كل الاختبارات تنادي `main([...])` وتنجح، والأمر المثبّت يرفع `ImportError`. أي اختبار كان سيجده؟', 'All tests call `main([...])` and pass, and the installed command raises an `ImportError`. Which test would have found it?'), [B('واحد يشغّل الأمر نفسه', 'One that runs the command'), B('اختبارات أكثر لـ `main`', 'More tests for `main`'), B('فحص الأنواع في وضع صارم', 'A strict check of the types'), B('واحد يقارن نص المساعدة', 'One that compares the help text')], B('الخطأ في السطر الذي يربط الاسم بالدالة. ولا يمر منه إلا من يشغّل الأمر كما يشغله الناس.', 'The mistake is in the line that joins the name to the function. Only a test that runs the command as people do goes through it.')),
    T(B('اكتب القيمة بعد علامة المساواة: الأمر `tidy` ينادي الدالة `main` في الملف `tidy/cli.py`: ‏`tidy = "____"`', 'Write the value after the equals sign: the command `tidy` calls the function `main` in the file `tidy/cli.py`: `tidy = "____"`'), ['tidy.cli:main', '"tidy.cli:main"'], B('مسار الاستيراد بالنقاط، ثم نقطتان، ثم الدالة بلا أقواس.', 'The import path with dots, then a colon, then the function without brackets.')),
    T(B('أي رمز خروج تعطيه `argparse` حين يُكتب لها خيار لا تعرفه؟', 'Which exit code does `argparse` give for an option that it does not know?'), ['2'], B('والمتفق عليه: 2 استعمال خاطئ، و1 فشل في العمل نفسه، و130 أوقفه المستخدم.', 'By agreement: 2 is a wrong use, 1 a failure in the work itself, and 130 means stopped by the user.')),
    O(B('رتّب ما يحدث حين يكتب مستخدم `saudi-phone 0551234567`.', 'Put in order what happens when a user writes `saudi-phone 0551234567`.'), [B('تجد الطرفية الملف الصغير في `PATH`', 'The terminal finds the small file in the `PATH`'), B('يستورد الملف الصغير `saudi_phone.cli`', 'The small file imports `saudi_phone.cli`'), B('ينادي `main()`', 'It calls `main()`'), B('تقرأ `argparse` ما كُتب', '`argparse` reads what was written'), B('يخرج بما أعادته `main`', 'It exits with what `main` returned')], B('ولهذا يفشل خطأ إملائي في `[project.scripts]` عند الخطوة الثانية أو الثالثة، قبل أي سطر من كودك.', 'That is why a spelling mistake in `[project.scripts]` fails at the second or third step, before any line of your code.'))
  ]
};
