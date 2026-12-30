// Python week 20, day 4 — a script becomes a command: argparse, types and choices, subcommands, where settings come from, and a command that a scheduler can trust.
// Checked 2026-12-30 on Python 3.14.10.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من سكربت إلى أمر', 'From a script to a command'),
  goal: B('تعطي برنامجك خيارات ومساعدة ورسائل خطأ بـ `argparse`، وتقسمه إلى أوامر فرعية، وتجعله صالحاً لأن يشغله إنسان أو جدول.',
    'You give your program options, help and error messages with `argparse`, split it into subcommands, and make it fit to be run by a person or by a schedule.'),
  learn: [
    L(B('لا تفتح الكود لتغير الشهر', 'Do not open the code to change the month'),
      B('السكربت فيه `MONTH = "2026-12"` في أوله. كل شهر تفتحه وتغيره، وزميلك لا يجرؤ. و`sys.argv` من الأسابيع الأولى تعطيك نصوصاً عليك أن تفحصها كلها. و**`argparse`** من المكتبة القياسية تفعل ذلك:\n\n```\nparser = argparse.ArgumentParser(prog="report", description="...")\nparser.add_argument("month", help="...")                 # لازم، بمكانه\nparser.add_argument("--out", default="out", help="...")  # اختياري، باسمه\nparser.add_argument("-v", "--verbose", action="store_true")\nargs = parser.parse_args()\n```\n\n- **بلا شرطتين**: لازم، ويُعرف بترتيبه. واحد أو اثنان على الأكثر.\n- **بشرطتين**: اختياري، ويُعرف باسمه، وله `default`. وللأكثر استعمالاً حرف قصير `-v`.\n- **`action="store_true"`**: علامة بلا قيمة. موجودة أو لا.\n- `args.month` و`args.out` و`args.verbose`. والاسم `--dry-run` يصير `args.dry_run`.\n\n**و`--help` هدية:** تُكتب وحدها من نصوص `help`. اكتبها لمن لم ير الكود.\n\nوأعط `parse_args` قائمة لتجربها بلا طرفية: `parser.parse_args(["2026-12", "-v"])`.',
        'The script has a `MONTH = "2026-12"` at its top. You open it and change it each month, and your colleague does not dare to. `sys.argv` from the first weeks gives you texts that you have to check yourself. **`argparse`** in the standard library does that:\n\n```\nparser = argparse.ArgumentParser(prog="report", description="...")\nparser.add_argument("month", help="...")                 # needed, by its place\nparser.add_argument("--out", default="out", help="...")  # optional, by its name\nparser.add_argument("-v", "--verbose", action="store_true")\nargs = parser.parse_args()\n```\n\n- **With no dashes**: it is needed, and known by its order. One or two at most.\n- **With two dashes**: it is optional, known by its name, and has a `default`. What is used most gets a short letter, `-v`.\n- **`action="store_true"`**: a flag with no value. It is there, or it is not.\n- `args.month`, `args.out` and `args.verbose`. The name `--dry-run` becomes `args.dry_run`.\n\n**`--help` is a gift:** it is written by itself from the `help` texts. Write them for someone who has not seen the code.\n\nGive `parse_args` a list to try it with no terminal: `parser.parse_args(["2026-12", "-v"])`.'),
      `import argparse

parser = argparse.ArgumentParser(prog="report", description="Makes the sales report of one month.")
parser.add_argument("month", help="the month, like 2026-12")
parser.add_argument("--out", default="out", help="the folder for the files (default: %(default)s)")
parser.add_argument("--to", action="append", default=[], metavar="EMAIL", help="who gets it; write it again for each person")
parser.add_argument("-n", "--dry-run", action="store_true", help="make the files, and send nothing")

args = parser.parse_args(["2026-12", "--to", "sara@example.com", "--to", "omar@example.com", "-n"])
print(args.month, args.out, args.to, args.dry_run)
print()
print(parser.format_help())`,
      B('خيار اسمه `--no-send` قيمته الافتراضية `True`. لا يعرف أحد ماذا يحدث بدونه. سمِّ الخيار بما يفعله حين يُكتب.', 'An option named `--no-send` whose default is `True`. Nobody knows what happens without it. Name an option by what it does when it is written.'), { run: 1 }),
    L(B('ارفض الخطأ عند الباب', 'Refuse a mistake at the door'),
      B('**`type=`** دالة تأخذ النص وتعيد القيمة: `type=int` و`type=Path` و`type=float`. وإن رفعت `ValueError` كتبت `argparse` رسالة واضحة وتوقف البرنامج **قبل أن يبدأ**.\n\n**ودالتك أنت** للأشكال الخاصة:\n\n```\ndef month(text):\n    try:\n        return datetime.strptime(text, "%Y-%m").date()\n    except ValueError:\n        raise argparse.ArgumentTypeError(f"{text!r} is not a month like 2026-12")\n```\n\n- **`choices=["html", "xlsx"]`** قائمة مغلقة. والمساعدة تعرضها.\n- **`nargs="+"`** قيمة أو أكثر، و`nargs="?"` قيمة أو لا شيء.\n- **`required=True`** لخيار لا بد منه. واسأل أولاً: أليس له قيمة افتراضية معقولة؟\n- خياران لا يجتمعان: `add_mutually_exclusive_group()`.\n- فحص يجمع خيارين (`--from` بعد `--to`) تكتبه بعد `parse_args`، وتستعمل **`parser.error("...")`**.\n\n**ورمز الخروج 2** يعني: كُتب الأمر خطأً. وتفرق به بين خطأ في الكتابة وعطل في العمل (1).\n\nوالقيمة الافتراضية المعقولة أفضل ما تعطيه: «الشهر الماضي» إن لم يُكتب شهر.',
        '**`type=`** is a function that takes the text and returns the value: `type=int`, `type=Path` and `type=float`. If it raises a `ValueError`, `argparse` writes a clear message, and the program stops **before it starts**.\n\n**Your own function** is for shapes of your own:\n\n```\ndef month(text):\n    try:\n        return datetime.strptime(text, "%Y-%m").date()\n    except ValueError:\n        raise argparse.ArgumentTypeError(f"{text!r} is not a month like 2026-12")\n```\n\n- **`choices=["html", "xlsx"]`** is a closed list. The help shows it.\n- **`nargs="+"`** is one value or more, and `nargs="?"` one value or none.\n- **`required=True`** is for an option that has to be there. Ask first: does it not have a fair default?\n- Two options that do not go together: `add_mutually_exclusive_group()`.\n- A check on two options together (a `--from` after the `--to`) you write after `parse_args`, with **`parser.error("...")`**.\n\n**The exit code 2** means: the command was written wrongly. It tells a mistake in typing from a breakdown in the work (1).\n\nA fair default is the best thing you can give: “last month” if no month is written.'),
      `import argparse
from datetime import date, datetime, timedelta

def month(text):
    try:
        return datetime.strptime(text, "%Y-%m").date()
    except ValueError:
        raise argparse.ArgumentTypeError(f"{text!r} is not a month like 2026-12")

def build_parser(today):
    last = (today.replace(day=1) - timedelta(days=1)).replace(day=1)
    parser = argparse.ArgumentParser(prog="report")
    parser.add_argument("month", nargs="?", type=month, default=last)
    parser.add_argument("--format", choices=["html", "xlsx"], default="html")
    parser.add_argument("--top", type=int, default=5)
    return parser

parser = build_parser(date(2027, 1, 4))
print(parser.parse_args([]).month, "| nothing was written: last month")
print(parser.parse_args(["2026-11", "--top", "3", "--format", "xlsx"]))
for wrong in (["2026-13"], ["--top", "many"], ["--format", "pdf"], ["--tpo", "3"]):
    try:
        parser.parse_args(wrong)
    except SystemExit as stop:
        print(wrong, "-> exit code", stop.code)`,
      B('`type=bool`. النص `"False"` غير فارغ فيصير `True`. للعلامات `store_true`، ولاثنين `--send` و`--no-send` استعمل `argparse.BooleanOptionalAction`.', '`type=bool`. The text `"False"` is not empty, so it becomes `True`. For flags use `store_true`, and for the pair `--send` and `--no-send` use `argparse.BooleanOptionalAction`.'), { run: 1 }),
    L(B('أوامر فرعية', 'Subcommands'),
      B('`git commit` و`git push` برنامج واحد بأوامر. وبرنامجك صار فيه: اصنع، وأرسل، واعرض ما أُرسل.\n\n```\ncommands = parser.add_subparsers(dest="command", required=True)\n\nmake = commands.add_parser("make", help="make the files")\nmake.add_argument("month")\nmake.set_defaults(run=do_make)\n```\n\nولكل أمر خياراته ومساعدته: `report make --help`. و**`set_defaults(run=...)`** يربط الأمر بدالته، فيصير التشغيل سطراً: `args.run(args)`، بلا سلسلة `if`.\n\n- **`required=True`**، وإلا مر `report` وحده بلا أمر ثم انكسر عند `args.run`.\n- خيار مشترك بين الأوامر (`--folder`): اصنع parser أباً بـ `add_help=False`، ومرره في `parents=[common]`.\n- الأوامر أفعال: `make` و`send` و`list`.\n\n**متى؟** حين تفعل أشياء مختلفة على البيانات نفسها. وإن كان برنامجك يفعل شيئاً واحداً فالخيارات تكفي.\n\nوتسمع بمكتبتي **click** و**typer**: كود أقصر وألوان. و`argparse` موجودة في كل بايثون، بلا تثبيت على الخادم.',
        '`git commit` and `git push` are one program with commands. Yours now does several things too: make, send, and list what was sent.\n\n```\ncommands = parser.add_subparsers(dest="command", required=True)\n\nmake = commands.add_parser("make", help="make the files")\nmake.add_argument("month")\nmake.set_defaults(run=do_make)\n```\n\nEach command has its own options and help: `report make --help`. **`set_defaults(run=...)`** ties a command to its function, so running it is one line: `args.run(args)`, with no chain of `if`.\n\n- **`required=True`**, or a plain `report` with no command gets through, and breaks at `args.run`.\n- An option that the commands share (`--folder`): make a parent parser with `add_help=False`, and hand it over in `parents=[common]`.\n- Commands are verbs: `make`, `send` and `list`.\n\n**When?** When it does different things with the same data. If your program does one thing, options are enough.\n\nYou may hear of the libraries **click** and **typer**: shorter code, and colours. `argparse` is in every Python, with nothing to install on the server.'),
      `import argparse

def do_make(args):
    return f"making {args.month} in {args.folder}"

def do_send(args):
    return f"sending {args.month} from {args.folder} to {', '.join(args.to)}"

def build_parser():
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--folder", default="out")

    parser = argparse.ArgumentParser(prog="report", description="The monthly report.")
    commands = parser.add_subparsers(dest="command", required=True, metavar="COMMAND")

    make = commands.add_parser("make", parents=[common], help="make the files of a month")
    make.add_argument("month")
    make.set_defaults(run=do_make)

    send = commands.add_parser("send", parents=[common], help="send a report that is ready")
    send.add_argument("month")
    send.add_argument("--to", nargs="+", required=True, metavar="EMAIL")
    send.set_defaults(run=do_send)
    return parser

parser = build_parser()
for line in ("make 2026-12", "send 2026-12 --folder archive --to sara@example.com omar@example.com"):
    args = parser.parse_args(line.split())
    print(args.run(args))
print()
print(parser.format_help())`,
      B('أمر اسمه `run` فيه عشرون خياراً، نصفها لا يعمل إلا مع النصف الآخر. هذه أوامر فرعية لم تُكتب بعد.', 'A command named `run` with twenty options, half of which only work with the other half. Those are subcommands that nobody has written yet.'), { run: 1 }),
    L(B('من أين تأتي القيمة؟', 'Where does a value come from?'),
      B('المجلد والمستلمون لا يتغيرون كل يوم، فلا تكتبهم في كل أمر. والترتيب الذي يتوقعه الناس، من الأضعف إلى الأقوى:\n\n1. **القيمة الافتراضية** في الكود.\n2. **ملف الإعدادات** `config.toml` (الأسبوع التاسع): ما يخص هذا المكان.\n3. **متغير البيئة**: ما يخص هذا الجهاز، والأسرار.\n4. **الخيار في الأمر**: ما يخص هذه المرة.\n\nوالأقرب إلى المستخدم يفوز. ولتعرف هل كُتب الخيار اجعل `default=None`، ثم خذ أول قيمة موجودة.\n\n**ولا تضع كلمة سر في خيار أبداً.** `--password 1234` تبقى في سجل الطرفية، ويراها كل من يعرض العمليات على الخادم. الأسرار في متغيرات البيئة أو في ملف `.env` لا يدخل Git.\n\n**ومسارات الجدول:** البرنامج المجدول لا يبدأ من مجلدك. فاحسب مكان الإعدادات من مكان الملف: `Path(__file__).parent / "config.toml"`، لا من المجلد الحالي.\n\nوأمر صغير `report config` يطبع القيم النهائية **ومن أين جاءت** يوفر ساعة من الحيرة. واطبع مكان السر `set` أو `missing`، لا قيمته.',
        'The folder and the people who get the report do not change each day, so do not write them in each command. This is the order that people expect, from the weakest to the strongest:\n\n1. **The default** in the code.\n2. **The settings file** `config.toml` (week 9): what belongs to this place.\n3. **An environment variable**: what belongs to this computer, and secrets.\n4. **The option in the command**: what belongs to this one time.\n\nWhat is closest to the user wins. To know if an option was written, make it `default=None`, and then take the first value that is there.\n\n**Never put a password in an option.** `--password 1234` stays in the history of the terminal, and everybody who lists the processes on the server sees it. Secrets go into environment variables, or into a `.env` file that does not go into Git.\n\n**Paths and schedules:** a scheduled program does not start in your folder. So work out the place of the settings from the place of the file: `Path(__file__).parent / "config.toml"`, and not from the current folder.\n\nA small command `report config` that prints the final values **and where they came from** saves an hour of wondering. For a secret print `set` or `missing`, and not its value.'),
      `import argparse
import tomllib

DEFAULTS = {"folder": "out", "top": 5, "currency": "SAR"}
FILE = tomllib.loads('folder = "//office/reports"\\ntop = 10')
ENV = {"REPORT_TOP": "7", "SMTP_PASSWORD": "not-a-real-one"}             # in a real program: os.environ

parser = argparse.ArgumentParser(prog="report")
parser.add_argument("--folder")                                          # no default here: None means “not written”
parser.add_argument("--top", type=int)
args = vars(parser.parse_args(["--folder", "try"]))

def setting(name):
    kind = type(DEFAULTS[name])
    for place, values, key in (("option", args, name), ("environment", ENV, f"REPORT_{name.upper()}"), ("config.toml", FILE, name), ("default", DEFAULTS, name)):
        if values.get(key) is not None:
            return kind(values[key]), place

for name in DEFAULTS:
    value, place = setting(name)
    print(f"{name:<10}{value!r:<12} from {place}")
print(f"{'password':<10}{'set' if ENV.get('SMTP_PASSWORD') else 'missing'}")`,
      B('`args.top or FILE["top"]`. من كتب `--top 0` يقصد الصفر، و`or` تعده غير مكتوب. افحص `is not None`.', '`args.top or FILE["top"]`. Someone who wrote `--top 0` means zero, and `or` takes it as not written. Check `is not None`.'), { run: 1 }),
    L(B('أمر يثق به الجدول', 'A command that a schedule can trust'),
      B('الجدول لا يقرأ الشاشة. يقرأ **رمز الخروج**:\n\n- `0` نجح. و`1` فشل العمل. و`2` كُتب الأمر خطأً.\n- واستثناء لم يُمسك يعطي 1 ومعه رسالة طويلة. فأمسك الأخطاء المتوقعة وحدها، واطبع سطراً.\n\n**والمخرجان مختلفان:**\n\n- **`stdout`** للنتيجة: ما يأخذه برنامج آخر، أو `> file.csv`.\n- **`stderr`** للكلام: التقدم والتحذيرات والأخطاء. `print("...", file=sys.stderr)`، أو `logging` التي تكتب فيه وحدها.\n\n**والشكل الذي يُختبر:**\n\n```\ndef main(argv=None):\n    args = build_parser().parse_args(argv)\n    ...\n    return 0\n\nif __name__ == "__main__":\n    sys.exit(main())\n```\n\nبـ `argv=None` يأخذ من الطرفية، ومن الاختبار تعطيه قائمة وتفحص ما أعاد.\n\n**و`--dry-run`** لكل أمر يرسل أو يحذف: يقول ماذا سيفعل ولا يفعله. ورسالته هي قائمة الأفعال نفسها التي ستُنفذ، لا وصف كتبته بيدك.\n\nوالتشغيل مرتين لا يضر: تقرير أُرسل لا يُرسل ثانية إلا بـ `--again`.',
        'A schedule does not read the screen. It reads **the exit code**:\n\n- `0` is success. `1` means that the work failed. `2` means that the command was written wrongly.\n- An exception that nobody caught gives 1, with a long message. So catch only the errors that you expect, and print one line.\n\n**The two outputs differ:**\n\n- **`stdout`** is for the result: what another program takes, or a `> file.csv`.\n- **`stderr`** is for talking: progress, warnings and errors. `print("...", file=sys.stderr)`, or `logging`, which writes there by itself.\n\n**The shape that can be tested:**\n\n```\ndef main(argv=None):\n    args = build_parser().parse_args(argv)\n    ...\n    return 0\n\nif __name__ == "__main__":\n    sys.exit(main())\n```\n\nWith `argv=None` it takes them from the terminal, and in a test you give it a list and check what it returned.\n\n**`--dry-run`** is for every command that sends or deletes: it says what it would do, and does not do it. Its message is the same list of actions that would be carried out, and not a description that you wrote by hand.\n\nRunning it twice does no harm: a report that was sent is not sent again without an `--again`.'),
      `import argparse
import sys

SENT = {"2026-11"}                                   # in a real program: a file or a table

def main(argv=None):
    parser = argparse.ArgumentParser(prog="send")
    parser.add_argument("month")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--again", action="store_true")
    args = parser.parse_args(argv)
    try:
        if args.month in SENT and not args.again:
            print(f"{args.month} was sent before; write --again to repeat it", file=sys.stderr)
            return 0                                 # nothing is wrong: there is just nothing to do
        if args.month > "2026-12":
            raise FileNotFoundError(f"no report for {args.month}: run “make” first")
        if args.dry_run:
            print(f"would send {args.month}")
        else:
            SENT.add(args.month)
            print(f"sent {args.month}")
        return 0
    except OSError as error:                         # what we expect; the rest should be loud
        print(f"send: {error}", file=sys.stderr)
        return 1

for line in ("2026-12 --dry-run", "2026-12", "2026-12", "2027-01"):
    print(f"[{line}] -> exit code {main(line.split())}")`,
      B('`except Exception: print("error")` ثم نهاية البرنامج. الرمز 0، والجدول يظن أن كل شيء بخير منذ ثلاثة أشهر.', '`except Exception: print("error")`, and then the end of the program. The code is 0, and the schedule has believed for three months that all is well.'), { run: 1 })
  ],
  practice: [
    P('اكتب `python -m json.tool --help` و`python -m http.server --help` واقرأ المساعدة.', 'Write `python -m json.tool --help` and `python -m http.server --help`, and read the help.', 'كلاهما مكتوب بـ `argparse`. لاحظ النصوص القصيرة.', 'Both are written with `argparse`. Note how short the texts are.'),
    P('أضف `argparse` إلى سكربت عندك فيه قيمة تغيرها بيدك كل مرة.', 'Add `argparse` to a script of yours that has a value you change by hand each time.', 'ثم شغله من مجلد آخر. هل وجد ملفاته؟', 'Then run it from another folder. Did it find its files?'),
    P('شغّل برنامجاً بخيار خاطئ، ثم اطبع رمز الخروج: `echo $LASTEXITCODE` في PowerShell، و`echo $?` في Linux.', 'Run a program with a wrong option, and then print the exit code: `echo $LASTEXITCODE` in PowerShell, or `echo $?` on Linux.', '2.', '2.'),
    P('اكتب `python script.py > out.txt` ببرنامج فيه تقدم على `stderr`.', 'Write `python script.py > out.txt` with a program that shows its progress on `stderr`.', 'التقدم على الشاشة، والنتيجة وحدها في الملف.', 'The progress is on the screen, and only the result in the file.'),
    P('جرّب `type=bool` مع `--send False` واطبع القيمة.', 'Try `type=bool` with `--send False`, and print the value.', '`True`. ثم جرّب `BooleanOptionalAction`.', '`True`. Then try `BooleanOptionalAction`.'),
    P('أعط مساعدة برنامجك لشخص لم يره، واطلب منه أن يصنع تقرير نوفمبر.', 'Give the help of your program to someone who has not seen it, and ask them to make the November report.', 'كل سؤال يسأله سطر ناقص في `help`.', 'Each question they ask is a line missing in the `help`.')
  ],
  drills: [
    D(B('اكتب `build_parser()` لأمر `backup`: مجلد لازم `folder` من نوع `Path`، و`--keep` عدد صحيح افتراضيه 7، و`--zip` علامة، و`--skip` يُكتب أكثر من مرة وتُجمع قيمه في قائمة (فارغة إن لم يُكتب).', 'Write `build_parser()` for a command `backup`: a needed `folder` of the type `Path`, a `--keep` that is a whole number with the default 7, a `--zip` flag, and a `--skip` that may be written more than once, with its values collected in a list (empty if it is not written).'),
      'import argparse\nfrom pathlib import Path\n\n\ndef build_parser():\n    parser = argparse.ArgumentParser(prog="backup")\n    parser.add_argument("--folder")\n    parser.add_argument("--keep", default="7")\n    return parser\n',
      { test: 'p = build_parser()\na = p.parse_args(["docs"])\nassert (a.folder, a.keep, a.zip, a.skip) == (Path("docs"), 7, False, []), a\na = p.parse_args(["docs", "--keep", "3", "--zip", "--skip", "a", "--skip", "b"])\nassert (a.keep, a.zip, a.skip) == (3, True, ["a", "b"]), a\nassert p.parse_args(["docs"]).skip == [], "a list that remembers"\nimport contextlib, io\nfor wrong in ([], ["docs", "--keep", "x"]):\n    try:\n        with contextlib.redirect_stderr(io.StringIO()):\n            p.parse_args(wrong)\n        ok = False\n    except SystemExit as stop:\n        ok = stop.code == 2\n    assert ok, wrong' },
      [B('اللازم بلا شرطتين: `add_argument("folder", type=Path)`.', 'What is needed has no dashes: `add_argument("folder", type=Path)`.'), B('`action="append", default=[]`', '`action="append", default=[]`')],
      'import argparse\nfrom pathlib import Path\n\n\ndef build_parser():\n    parser = argparse.ArgumentParser(prog="backup", description="Copies a folder.")\n    parser.add_argument("folder", type=Path, help="what to copy")\n    parser.add_argument("--keep", type=int, default=7, help="how many copies to keep (default: %(default)s)")\n    parser.add_argument("--zip", action="store_true", help="make a zip file")\n    parser.add_argument("--skip", action="append", default=[], help="a name to leave out; write it again for more")\n    return parser\n'),
    D(B('اكتب `day(text)` لتكون `type=` لخيار تاريخ: تقبل `2027-01-04` و`today` و`yesterday` و`-3` (قبل ثلاثة أيام)، وتعيد `date`. وغيرها يرفع `argparse.ArgumentTypeError` فيها النص الذي كُتب. واليوم الحالي في المتغير `TODAY`.', 'Write `day(text)` to be the `type=` of a date option: it takes `2027-01-04`, `today`, `yesterday` and `-3` (three days ago), and returns a `date`. Anything else raises an `argparse.ArgumentTypeError` with the text that was written in it. The current day is in the variable `TODAY`.'),
      'import argparse\nfrom datetime import date, timedelta\n\nTODAY = date(2027, 1, 2)\n\n\ndef day(text):\n    return date.fromisoformat(text)\n',
      { test: 'assert day("2027-01-04") == date(2027, 1, 4) and day("today") == TODAY and day("Yesterday") == date(2027, 1, 1)\nassert day("-3") == date(2026, 12, 30) and day("-0") == TODAY\nfor wrong in ("soon", "2027-02-30", "3", "", "--3"):\n    try:\n        day(wrong)\n        ok = False\n    except argparse.ArgumentTypeError as error:\n        ok = repr(wrong) in str(error)\n    assert ok, wrong' },
      [B('`text.startswith("-") and text[1:].isdigit()`', '`text.startswith("-") and text[1:].isdigit()`'), B('أمسك `ValueError` من `fromisoformat` وارفع مكانها `ArgumentTypeError`.', 'Catch the `ValueError` of `fromisoformat`, and raise an `ArgumentTypeError` in its place.')],
      'import argparse\nfrom datetime import date, timedelta\n\nTODAY = date(2027, 1, 2)\n\n\ndef day(text):\n    names = {"today": 0, "yesterday": 1}\n    if text.lower() in names:\n        return TODAY - timedelta(days=names[text.lower()])\n    if text.startswith("-") and text[1:].isdigit():\n        return TODAY - timedelta(days=int(text[1:]))\n    try:\n        return date.fromisoformat(text)\n    except ValueError:\n        raise argparse.ArgumentTypeError(f"{text!r} is not a day: write 2027-01-04, today, yesterday or -3") from None\n'),
    D(B('اكتب `main(argv)` لبرنامج `notes` بثلاثة أوامر على القائمة `NOTES`: `add نص...` (كلمة أو أكثر تُضم بمسافة)، و`list` ومعها `--find كلمة` اختيارية بلا حساسية لحالة الحروف، و`done رقم` تحذف (الأول رقمه 1). تعيد 0 عند النجاح، و1 مع سطر على `stderr` إن لم يوجد الرقم. وبلا أمر: رمز 2.', 'Write `main(argv)` for a program `notes` with three commands on the list `NOTES`: `add text...` (one word or more, joined with spaces), `list` with an optional `--find word` that does not care about letter case, and `done number`, which removes (the first has the number 1). It returns 0 when all went well, and 1 with a line on `stderr` if there is no such number. With no command: the code 2.'),
      'import argparse\nimport sys\n\nNOTES = []\n\n\ndef main(argv):\n    if argv[0] == "add":\n        NOTES.append(argv[1])\n    if argv[0] == "list":\n        print(NOTES)\n',
      { test: 'import contextlib, io\ndef call(line):\n    out, err = io.StringIO(), io.StringIO()\n    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):\n        try:\n            code = main(line.split())\n        except SystemExit as stop:\n            code = stop.code\n    return code, out.getvalue(), err.getvalue()\nassert call("add buy more Paper")[0] == 0 and call("add call Sara")[0] == 0 and NOTES == ["buy more Paper", "call Sara"], NOTES\ncode, out, err = call("list")\nassert code == 0 and "buy more Paper" in out and "call Sara" in out\ncode, out, err = call("list --find paper")\nassert "Paper" in out and "Sara" not in out, out\ncode, out, err = call("done 3")\nassert code == 1 and err.strip() and not out and len(NOTES) == 2, (code, out, err)\nassert call("done 0")[0] == 1 and len(NOTES) == 2\nassert call("done 1")[0] == 0 and NOTES == ["call Sara"]\nassert call("")[0] == 2 and call("done x")[0] == 2' },
      [B('`add.add_argument("words", nargs="+")` ثم `" ".join(args.words)`.', '`add.add_argument("words", nargs="+")`, and then `" ".join(args.words)`.'), B('`if not 1 <= args.number <= len(NOTES):` قبل الحذف. و`done 0` لا تحذف الأخير.', '`if not 1 <= args.number <= len(NOTES):` before you remove. `done 0` must not remove the last one.')],
      'import argparse\nimport sys\n\nNOTES = []\n\n\ndef main(argv):\n    parser = argparse.ArgumentParser(prog="notes")\n    commands = parser.add_subparsers(dest="command", required=True)\n    commands.add_parser("add").add_argument("words", nargs="+")\n    commands.add_parser("list").add_argument("--find", default="")\n    commands.add_parser("done").add_argument("number", type=int)\n    args = parser.parse_args(argv)\n\n    if args.command == "add":\n        NOTES.append(" ".join(args.words))\n    elif args.command == "list":\n        for number, note in enumerate(NOTES, start=1):\n            if args.find.lower() in note.lower():\n                print(number, note)\n    else:\n        if not 1 <= args.number <= len(NOTES):\n            print(f"notes: there is no note {args.number}", file=sys.stderr)\n            return 1\n        NOTES.pop(args.number - 1)\n    return 0\n'),
    D(B('اكتب `resolve(name, option, env, config, defaults)` تعيد زوج `(القيمة, المصدر)` بالترتيب: `option` إن لم يكن `None`، ثم `env["APP_" + الاسم بحروف كبيرة]`، ثم `config[name]`، ثم `defaults[name]`. والمصادر `option` و`env` و`config` و`default`. ونوع القيمة من البيئة يتبع نوع الافتراضي، و`bool` فيها: `1` و`true` و`yes` صحيح، وغيرها خطأ. والصفر و`False` المكتوبان قيمتان حقيقيتان.', 'Write `resolve(name, option, env, config, defaults)` that returns a pair `(value, source)` in this order: `option` if it is not `None`, then `env["APP_" + the name in capitals]`, then `config[name]`, and then `defaults[name]`. The sources are `option`, `env`, `config` and `default`. The type of a value from the environment follows that of the default, and for a `bool`: `1`, `true` and `yes` are true, and anything else is false. A written zero or `False` is a real value.'),
      'def resolve(name, option, env, config, defaults):\n    return option or env.get(name) or config.get(name) or defaults[name]\n',
      { test: 'D = {"top": 5, "folder": "out", "send": False}\nassert resolve("top", 0, {"APP_TOP": "9"}, {"top": 8}, D) == (0, "option")\nassert resolve("top", None, {"APP_TOP": "9"}, {"top": 8}, D) == (9, "env")\nassert resolve("top", None, {}, {"top": 0}, D) == (0, "config")\nassert resolve("folder", None, {"TOP": "1"}, {}, D) == ("out", "default")\nfor text, want in (("true", True), ("YES", True), ("1", True), ("false", False), ("0", False)):\n    got = resolve("send", None, {"APP_SEND": text}, {"send": True}, D)\n    assert got == (want, "env") and type(got[0]) is bool, (text, got)\nassert resolve("send", False, {"APP_SEND": "1"}, {}, D) == (False, "option")' },
      [B('أربع أسئلة بالترتيب: `if option is not None`، ثم `if key in env`، ثم `if name in config`.', 'Four questions in order: `if option is not None`, then `if key in env`, and then `if name in config`.'), B('`bool("false")` هي `True`، فعالج `bool` وحدها.', '`bool("false")` is `True`, so treat `bool` on its own.')],
      'def resolve(name, option, env, config, defaults):\n    if option is not None:\n        return option, "option"\n    key = "APP_" + name.upper()\n    if key in env:\n        kind = type(defaults[name])\n        if kind is bool:\n            return env[key].lower() in {"1", "true", "yes"}, "env"\n        return kind(env[key]), "env"\n    if name in config:\n        return config[name], "config"\n    return defaults[name], "default"\n'),
    D(B('اكتب `clean(argv, files, delete)` لبرنامج يحذف الملفات الأقدم من عدد أيام. `files` قاموس من الاسم إلى عمره بالأيام، و`delete` دالة تحذف اسماً وقد ترفع `OSError`. الخيارات: `--days` (افتراضيه 30) و`--dry-run`. يطبع على `stdout` سطراً لكل ملف: `deleted الاسم` أو `would delete الاسم`، بترتيب أبجدي. وإن فشل ملف يكتب سطراً على `stderr` ويكمل، ويعيد 1 في النهاية. و`--days` السالبة: رمز 2.', 'Write `clean(argv, files, delete)` for a program that deletes files older than a number of days. `files` is a dictionary from the name to its age in days, and `delete` is a function that deletes a name and may raise an `OSError`. The options are `--days` (default 30) and `--dry-run`. It prints one line on `stdout` for each file: `deleted name` or `would delete name`, in ABC order. If one file fails, it writes a line on `stderr`, goes on, and returns 1 at the end. A negative `--days` gives the code 2.'),
      'import argparse\nimport sys\n\n\ndef clean(argv, files, delete):\n    for name, age in files.items():\n        if age > 30:\n            delete(name)\n            print("deleted", name)\n',
      { test: 'import contextlib, io\nfiles = {"c.log": 90, "a.log": 31, "b.log": 30, "z.log": 5}\ngone = []\ndef delete(name):\n    if name == "a.log" and gone != ["x"]:\n        raise PermissionError("in use")\n    gone.append(name)\ndef call(line):\n    out, err = io.StringIO(), io.StringIO()\n    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):\n        try:\n            code = clean(line.split(), files, delete)\n        except SystemExit as stop:\n            code = stop.code\n    return code, out.getvalue().splitlines(), err.getvalue()\nassert call("--dry-run") == (0, ["would delete a.log", "would delete c.log"], "") and gone == [], (call("--dry-run"), gone)\ncode, out, err = call("")\nassert code == 1 and out == ["deleted c.log"] and "a.log" in err and gone == ["c.log"], (code, out, err)\nassert call("--days 80 --dry-run") == (0, ["would delete c.log"], "")\nassert call("--days -1 --dry-run")[0] == 2 and call("--days 365") == (0, [], "")' },
      [B('`if args.days < 0: parser.error("...")` تعطي الرمز 2.', '`if args.days < 0: parser.error("...")` gives the code 2.'), B('`try` داخل الحلقة حول `delete` وحدها، ومتغير `failed`.', 'A `try` inside the loop around `delete` alone, and a variable `failed`.')],
      'import argparse\nimport sys\n\n\ndef clean(argv, files, delete):\n    parser = argparse.ArgumentParser(prog="clean")\n    parser.add_argument("--days", type=int, default=30)\n    parser.add_argument("--dry-run", action="store_true")\n    args = parser.parse_args(argv)\n    if args.days < 0:\n        parser.error("--days cannot be negative")\n\n    failed = 0\n    for name in sorted(name for name, age in files.items() if age > args.days):\n        if args.dry_run:\n            print("would delete", name)\n            continue\n        try:\n            delete(name)\n            print("deleted", name)\n        except OSError as error:\n            print(f"clean: {name}: {error}", file=sys.stderr)\n            failed += 1\n    return 1 if failed else 0\n')
  ],
  code: [
    C(B('هيكل أمر جاهز', 'The frame of a command, ready to use'), `import argparse
import logging
import sys

log = logging.getLogger("report")

class CannotWork(Exception):
    """A problem that the user can understand. One line, and the exit code 1."""

def work(args):
    log.info("reading %s", args.source)
    if args.source == "gone.csv":
        raise CannotWork(f"{args.source} is not there")
    print("42 orders")                                    # the result, on stdout

def main(argv=None):
    parser = argparse.ArgumentParser(prog="report", description="Counts the orders of a file.")
    parser.add_argument("source", help="the CSV file")
    parser.add_argument("-v", "--verbose", action="store_true", help="say what happens on the way")
    args = parser.parse_args(argv)
    logging.basicConfig(level=logging.INFO if args.verbose else logging.WARNING, format="%(levelname)s %(message)s", force=True)
    try:
        work(args)
    except CannotWork as error:
        print(f"report: {error}", file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        return 130                                        # the usual code after Ctrl+C
    return 0

if __name__ == "__main__":
    print("exit code:", main(["orders.csv", "-v"]))       # in your file: sys.exit(main())
    print("exit code:", main(["gone.csv"]))`),
    C(B('اختبار أمر بلا طرفية', 'Testing a command with no terminal'), `import argparse
import contextlib
import io

def main(argv=None):
    parser = argparse.ArgumentParser(prog="vat")
    parser.add_argument("amount", type=float)
    parser.add_argument("--rate", type=float, default=15)
    args = parser.parse_args(argv)
    print(f"{args.amount * (1 + args.rate / 100):.2f}")
    return 0

def call(*argv):
    """(exit code, stdout, stderr) of one run."""
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        try:
            code = main(argv)
        except SystemExit as stop:
            code = stop.code
    return code, out.getvalue(), err.getvalue()

assert call("100") == (0, "115.00\\n", "")
assert call("100", "--rate", "5")[1] == "105.00\\n"
code, out, err = call("a hundred")
assert code == 2 and out == "" and "invalid float value" in err
print("three tests, no terminal")`)
  ],
  words: [
    W('command line', 'سطر الأوامر', 'where you write commands as text', 'Run the report from the command line.'),
    W('option', 'خيار يُكتب بشرطتين', 'a part of a command that you may leave out', 'The option `--out` chooses the folder.'),
    W('subcommand', 'أمر داخل برنامج، مثل git push', 'a command inside a program', '`send` is a subcommand of `report`.'),
    W('to take priority', 'يغلب غيره حين يختلفان', 'to win when two things differ', 'The option takes priority over the settings file.'),
    W('standard error', 'مخرج الرسائل والأخطاء', 'the output for messages and errors', 'Write the progress to standard error.'),
    W('to repeat safely', 'يعيد العمل بلا ضرر', 'to do again with no harm', 'A good job can be repeated safely.')
  ],
  read: [
    R('Python docs: argparse tutorial', 'https://docs.python.org/3/howto/argparse.html', 'اعمل الأمثلة بيدك في الطرفية.', 'Do the examples by hand in the terminal.'),
    R('Command Line Interface Guidelines', 'https://clig.dev/', 'كيف يكون الأمر لطيفاً على من يستعمله. اقرأ The Basics وHelp.', 'How a command is kind to the people who use it. Read The Basics and Help.')
  ],
  challenge: B('حوّل مشروع الأسبوع الماضي إلى أمر واحد `sales` فيه `clean` و`report` و`check`. شرطان: من لم ير الكود يعمل به من `--help` وحدها، وتشغيله مرتين لا يفسد شيئاً.',
    'Turn last week’s project into one command `sales` with `clean`, `report` and `check`. There are two conditions: someone who has not seen the code can work with it from the `--help` alone, and running it twice spoils nothing.'),
  quiz: [
    Q(B('`add_argument("--limit", type=bool)` والمستخدم كتب `--limit False`. ما القيمة؟', '`add_argument("--limit", type=bool)`, and the user wrote `--limit False`. What is the value?'), [B('`True`', '`True`'), B('`False`', '`False`'), B('`None`', '`None`'), B('خطأ برمز 2', 'An error with the code 2')], B('`bool("False")` نص غير فارغ. للعلامات `store_true` أو `BooleanOptionalAction`.', '`bool("False")` is a text that is not empty. For flags use `store_true` or `BooleanOptionalAction`.'), 'print(bool("False"))'),
    Q(B('أين تكتب «يُقرأ الملف 3 من 12» في برنامج ناتجه CSV على الشاشة؟', 'Where do you write “reading file 3 of 12” in a program whose result is a CSV on the screen?'), [B('على `stderr`', 'On `stderr`'), B('على `stdout`', 'On `stdout`'), B('في أول سطر من CSV', 'In the first line of the CSV'), B('في رمز الخروج', 'In the exit code')], B('وإلا دخل الكلام في الملف حين يكتب أحدهم `> orders.csv`.', 'Or the words get into the file when somebody writes `> orders.csv`.')),
    Q(B('الجدول يشغل برنامجك كل ليلة، والملف ناقص الليلة. ما الأصح؟', 'A schedule runs your program each night, and tonight the file is missing. What is right?'), [B('سطر على `stderr` ورمز 1', 'A line on `stderr`, and the code 1'), B('سطر على `stdout` ورمز 0', 'A line on `stdout`, and the code 0'), B('رمز 2 بلا أي رسالة', 'The code 2, and no message'), B('انتظار الملف حتى الصباح', 'Waiting for the file until the morning')], B('الرمز يوقظ الجدول، والسطر يقول لك ما الذي حدث. و2 لخطأ في كتابة الأمر.', 'The code wakes the schedule up, and the line tells you what happened. 2 is for a command that is written wrongly.')),
    Q(B('`config.toml` فيه `top = 10`، والمستخدم كتب `--top 3`. أيهما يفوز؟', '`config.toml` has `top = 10`, and the user wrote `--top 3`. Which one wins?'), [B('3، فالخيار أقرب إلى المستخدم', '3, as the option is closer to the user'), B('10، فالملف مكتوب من قبل', '10, as the file was written before'), B('10، فالملف أقوى من الأمر', '10, as a file is stronger'), B('خطأ، لأن القيمة مكررة', 'An error, as it is there twice')], B('الافتراضي، ثم الملف، ثم البيئة، ثم الخيار. وكل واحد يغلب ما قبله.', 'The default, the file, the environment, and then the option. Each one wins over those before it.')),
    Q(B('لماذا لا تجعل كلمة سر البريد خياراً `--password`؟', 'Why is the email password not an option `--password`?'), [B('تبقى في سجل الطرفية وقائمة العمليات', 'It stays in the history and the process list'), B('`argparse` لا تقبل الرموز الخاصة', '`argparse` does not take special signs'), B('الخيارات طولها محدود بعشرين حرفاً', 'Options are at most twenty letters long'), B('الجدول لا يستطيع تمرير الخيارات', 'A schedule cannot hand over options')], B('ضعها في متغير بيئة، أو في مخزن أسرار على الخادم.', 'Put it in an environment variable, or in a store for secrets on the server.')),
    Q(B('لماذا تكتب `def main(argv=None)` بدل قراءة `sys.argv` مباشرة؟', 'Why do you write `def main(argv=None)`, and do not read `sys.argv` directly?'), [B('ليعطيها الاختبار قائمة خيارات', 'So that a test can hand it a list'), B('لأن `sys.argv` لا تعمل في الجدول', 'As `sys.argv` fails in a schedule'), B('لأن `argparse` تطلب هذا الاسم', 'As `argparse` wants that very name'), B('ليعمل البرنامج أسرع', 'So that the program runs faster')], B('ومع `None` تأخذ `parse_args` من الطرفية كالعادة.', 'With `None`, `parse_args` takes them from the terminal as usual.')),
    T(B('ما رمز الخروج الذي تعطيه `argparse` لأمر كُتب خطأً؟', 'Which exit code does `argparse` give for a command that is written wrongly?'), ['2', 'two'], B('2 لأمر كُتب خطأً، و1 لعمل بدأ ثم فشل، و0 للنجاح.', '2 is for a command written wrongly, 1 for work that began and failed, and 0 for success.')),
    T(B('الخيار `--dry-run`. كيف تصل إلى قيمته في `args`؟', 'The option is `--dry-run`. How do you get to its value in `args`?'), ['args.dry_run', 'dry_run', '.dry_run'], B('الشرطة لا تصلح في اسم، فتصير شرطة سفلية.', 'A dash does not work in a name, so it becomes an underscore.')),
    O(B('رتّب ما يحدث في `main`.', 'Put in order what happens in `main`.'), [B('بناء الـ parser', 'Build the parser'), B('قراءة الخيارات وفحصها', 'Read the options and check them'), B('ضبط السجل حسب `--verbose`', 'Set up the log by `--verbose`'), B('العمل داخل `try`', 'The work, inside a `try`'), B('إعادة رمز الخروج', 'Return the exit code')], B('الخيارات قبل كل شيء: خطأ في الكتابة يجب أن يظهر قبل أن يُقرأ أي ملف.', 'The options come before everything: a mistake in typing has to show before any file is read.'))
  ]
};
