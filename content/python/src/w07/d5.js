// Python week 7, day 5 — packages, project layout, settings and secrets (.env, python-dotenv 1.2.5), .gitignore, README.
// Checked 2026-12-29: docs.python.org/3/tutorial/modules.html, pypi.org/project/python-dotenv, 12factor.net/config.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ترتيب المشروع وحماية الأسرار', 'Project layout and keeping secrets'),
  goal: B('ترتب مشروعك في حزمة، وتفصل الإعدادات عن الكود، وتحفظ المفاتيح في `.env` فلا تصل إلى أحد، وتكتب `README` يشغّل به غيرك المشروع.',
    'Lay your project out as a package, separate settings from code, keep keys in `.env` where they reach nobody, and write a `README` from which others can run the project.'),
  learn: [
    L(B('الحزمة مجلد من الوحدات', 'A package is a folder of modules'),
      B('حين يصبح المشروع خمسة ملفات ضع ملفات العمل في مجلد فيه `__init__.py`. هذا الملف قد يكون فارغاً، ووجوده يقول إن المجلد **حزمة**. ثم تستورد بالنقطة: `from invoice.money import add_vat`.\n\nوداخل الحزمة نفسها يكتب الملف `from .money import add_vat`. النقطة تعني «من هذا المجلد»، وهذا **استيراد نسبي**.\n\nانتبه: ملف فيه استيراد نسبي لا يعمل إذا شغّلته مباشرة، ويظهر `attempted relative import with no known parent package`. شغّله من مجلد المشروع بالشكل `python -m invoice.report`، أو ابدأ من `main.py`.',
        'When a project becomes five files, put the working files in a folder with an `__init__.py`. That file may be empty; its presence says the folder is a **package**. Then you import with a dot: `from invoice.money import add_vat`.\n\nInside the package itself, a file writes `from .money import add_vat`. The dot means “from this folder”, and this is a **relative import**.\n\nTake care: a file with a relative import does not work when you run it directly, and you see `attempted relative import with no known parent package`. Run it from the project folder as `python -m invoice.report`, or start from `main.py`.'),
      `invoice-tool/
    main.py               # starts the program, very short
    invoice/
        __init__.py       # may be empty
        money.py          # add_vat(), format_money()
        report.py         # from .money import add_vat
        settings.py       # reads the settings
    tests.py
    requirements.txt
    README.md
    .env                  # secrets, never shared
    .env.example          # the names only, shared
    .gitignore
    .venv/                # never shared`),
    L(B('الإعدادات خارج الكود', 'Settings outside the code'),
      B('كل ما يختلف بين جهازك وجهاز العميل إعداد: المجلد، والمدينة، والمفتاح السري. إذا كان في الكود فستعدّل الكود لكل عميل.\n\nاقرأه من متغيرات البيئة في مكان **واحد**، وفي أول التشغيل. وثلاث قواعد:\n\n1. كل ما في البيئة نص. حوّله: `int(...)`، و`"false"` نص غير فارغ، فـ `bool("false")` تعطي `True`.\n2. القيمة التي لها بديل معقول تأخذ بديلاً. والقيمة الإلزامية توقف البرنامج برسالة واضحة في البداية، وليس بعد ساعة.\n3. الرسالة تذكر **اسم** المتغير ولا تطبع قيمته أبداً.',
        'Anything that differs between your machine and the client\'s is a setting: the folder, the city, the secret key. If it is in the code, you will edit the code for every client.\n\nRead it from the environment variables in **one** place, at the start. Three rules:\n\n1. Everything in the environment is text. Convert it: `int(...)`; and `"false"` is a text that is not empty, so `bool("false")` gives `True`.\n2. A value with a sensible replacement gets one. A required value stops the program with a clear message at the start, and not an hour later.\n3. The message names the **variable** and never prints its value.'),
      `def load_settings(env: dict[str, str]) -> dict:
    """Turn environment texts into checked settings."""
    missing = [name for name in ("SHOP_API_KEY",) if not env.get(name)]
    if missing:
        raise SystemExit("Missing settings: " + ", ".join(missing))
    return {
        "api_key": env["SHOP_API_KEY"],
        "vat": float(env.get("SHOP_VAT", "0.15")),
        "debug": env.get("SHOP_DEBUG", "").strip().lower() in {"1", "true", "yes"},
    }

print(bool("false"))                                    # the trap
good = load_settings({"SHOP_API_KEY": "test-value", "SHOP_DEBUG": "false"})
print(good["vat"], good["debug"])
load_settings({"SHOP_VAT": "0.05"})                     # in a real file: load_settings(os.environ)`, null, { run: 1, err: 1 }),
    L(B('ملف `.env`', 'The `.env` file'),
      B('كتابة المتغيرات في الطرفية كل مرة متعبة. لذلك تضعها في ملف اسمه `.env` بجانب `main.py`، سطراً لكل متغير `NAME=value`. وحزمة `python-dotenv` تقرؤه في أول البرنامج بـ `load_dotenv()`، ثم تستعمل `os.environ` كالمعتاد.\n\n- إذا كان المتغير موجوداً في الجهاز فقيمته تبقى، والملف لا يغيّرها. هذا مقصود: على الخادم تأتي القيم من إعدادات الخادم.\n- ضع القيمة بين علامتي اقتباس إذا كان فيها مسافة أو `#`.\n- `.env` لا يُرسل إلى أحد ولا يُرفع. شارك `.env.example` وفيه الأسماء دون قيم.',
        'Typing the variables in the terminal each time is tiring. So you put them in a file called `.env` next to `main.py`, one `NAME=value` per line. The package `python-dotenv` reads it at the start of the program with `load_dotenv()`, and then you use `os.environ` as usual.\n\n- If the variable already exists on the machine, its value stays and the file does not change it. This is on purpose: on a server the values come from the settings of the server.\n- Put the value in quotes if it has a space or a `#`.\n- `.env` is not sent to anyone and not uploaded. Share `.env.example`, with the names and no values.'),
      `# ----- .env (yours only) -----
SHOP_API_KEY=write-your-own-key-here
SHOP_NAME="Al Noor Shop"
SHOP_VAT=0.15

# ----- .env.example (shared) -----
SHOP_API_KEY=
SHOP_NAME=
SHOP_VAT=0.15

# ----- settings.py -----
# python -m pip install python-dotenv
import os
from dotenv import load_dotenv

load_dotenv()                              # .env -> os.environ
API_KEY = os.environ["SHOP_API_KEY"]       # KeyError when it is missing
SHOP_NAME = os.environ.get("SHOP_NAME", "My shop")`, null, { lang: 'text' }),
    L(B('`.gitignore`: ما لا يُرفع أبداً', '`.gitignore`: what is never uploaded'),
      B('إذا كنت تحفظ مشروعك بـ Git فأنشئ `.gitignore` **قبل** أول حفظ. فيه أنماط الملفات التي يتجاهلها Git: الأسرار، والبيئة، والملفات المؤقتة، وبيانات العملاء.\n\nهو لا يحذف ما حُفظ من قبل. إذا وصل مفتاح إلى GitHub فاعتبره مكشوفاً حتى لو حذفته بعد دقيقة، لأنه باقٍ في التاريخ، وهناك برامج تبحث عن المفاتيح طوال الوقت. الترتيب الصحيح:\n\n1. **ألغِ المفتاح** من موقع الخدمة وأنشئ غيره.\n2. ضع الجديد في `.env`.\n3. ثم نظّف المستودع.',
        'If you keep your project in Git, make a `.gitignore` **before** the first commit. It holds the patterns of the files that Git ignores: secrets, the environment, temporary files and client data.\n\nIt does not remove what was committed before. If a key reached GitHub, treat it as exposed even if you deleted it a minute later: it stays in the history, and there are programs that look for keys all the time. The right order is:\n\n1. **Cancel the key** on the site of the service and make another.\n2. Put the new one in `.env`.\n3. Then clean the repository.'),
      `# .gitignore
.env
.venv/
__pycache__/
*.pyc
output/
*.xlsx

# in the terminal: is it really ignored?
git check-ignore .env          # prints .env when it is
git status --short             # .env must not be in the list`, null, { lang: 'text' }),
    L(B('`README.md`: أول ما يقرؤه الناس', '`README.md`: the first thing people read'),
      B('أنت بعد ستة أشهر شخص آخر لا يتذكر شيئاً، فاكتب له. ستة أجزاء قصيرة:\n\n1. ماذا يفعل البرنامج، في جملة أو جملتين.\n2. ما يحتاج إليه: إصدار بايثون.\n3. التثبيت: أوامر تُنسخ كما هي.\n4. الإعدادات: اسم كل متغير ومعناه.\n5. مثال تشغيل **مع ناتجه**.\n6. ما لا يفعله البرنامج.\n\nاختبار جودته: أعط المجلد لشخص ولا تقل له كلمة. كل سؤال يسأله سطر ناقص.',
        'In six months you are another person who remembers nothing, so write for them. Six short parts:\n\n1. What the program does, in one or two sentences.\n2. What it needs: the Python version.\n3. Installing: commands that can be copied as they are.\n4. Settings: the name of each variable and its meaning.\n5. An example run **with its output**.\n6. What the program does not do.\n\nTo test it, give the folder to someone and say not a word. Each question they ask is a missing line.'),
      `# Invoice tool

Adds VAT to a list of prices and prints a table. Needs Python 3.12 or newer.

## Install
    python -m venv .venv
    .venv\\Scripts\\Activate.ps1
    python -m pip install -r requirements.txt
    copy .env.example .env

## Settings (.env)
    SHOP_VAT       the VAT rate, 0.15 when empty
    SHOP_API_KEY   from the settings page of the shop

## Run
    python main.py 100 59.5

    100.00 -> 115.00
    59.50 -> 68.42

It does not send or store anything.`, null, { lang: 'text' })
  ],
  practice: [
    P('حوّل مشروعاً من ملفين إلى حزمة فيها `__init__.py`، وشغّله من `main.py`.', 'Turn a project of two files into a package with an `__init__.py`, and run it from `main.py`.', 'الاستيراد في `main.py` يبدأ باسم المجلد.', 'The import in `main.py` starts with the name of the folder.'),
    P('شغّل ملفاً فيه `from .money import ...` مباشرة، ثم بـ `python -m`.', 'Run a file that has `from .money import ...` directly, then with `python -m`.', 'الأول يعطي `ImportError`، والثاني يعمل إذا كنت في مجلد المشروع.', 'The first gives an `ImportError`, and the second works if you are in the project folder.'),
    P('ابحث في برامجك عن كل قيمة تختلف من جهاز إلى آخر، وانقلها إلى `load_settings`.', 'Look in your programs for each value that differs from machine to machine, and move it to `load_settings`.', 'المسارات أكثرها: `C:\\Users\\...` لا تعمل عند أحد غيرك.', 'Paths are the most common: `C:\\Users\\...` works for nobody but you.'),
    P('أنشئ `.env` فيه قيمة تجريبية، ثم ضع المتغير نفسه في الطرفية بقيمة أخرى. أيهما يفوز؟', 'Make a `.env` with a trial value, then set the same variable in the terminal to another value. Which one wins?', 'قيمة الطرفية، لأن `load_dotenv` لا تغيّر الموجود.', 'The value from the terminal, because `load_dotenv` does not change what exists.'),
    P('اكتب خطة من ثلاثة أسطر لما ستفعله إذا نشرت مفتاحاً بالخطأ.', 'Write a three-line plan of what you will do if you publish a key by mistake.', 'السطر الأول: إلغاء المفتاح من الخدمة، وليس حذف الملف.', 'The first line is to cancel the key at the service, not to delete the file.'),
    P('أعط `README.md` لشخص واكتب كل سؤال يسأله.', 'Give your `README.md` to someone and write down every question they ask.', 'أضف جواب كل سؤال، ثم جرّب مع شخص آخر.', 'Add the answer to each question, then try with another person.')
  ],
  drills: [
    D(B('اكتب `read_env(text)` تحوّل نص `.env` إلى قاموس. تجاهل الفارغ والتعليقات، واحذف علامتي الاقتباس حول القيمة.', 'Write `read_env(text)` that turns the text of a `.env` into a dictionary. Skip empty lines and comments, and take off the quotes around a value.'),
      'def read_env(text):\n    return {}\n', { test: 'sample = "# shop\\nNAME=\\"Al Noor Shop\\"\\n\\nVAT=0.15\\nEMPTY=\\nURL=http://localhost:8000/?a=1\\n"\ngot = read_env(sample)\nassert got == {"NAME": "Al Noor Shop", "VAT": "0.15", "EMPTY": "", "URL": "http://localhost:8000/?a=1"}, str(got)' },
      [B('القيمة نفسها قد تحتوي على `=`، فاقسم عند الأول فقط.', 'The value itself may hold an `=`, so split at the first one only.'), B('`line.partition("=")` ثم `value.strip().strip(\'"\')`.', '`line.partition("=")`, then `value.strip().strip(\'"\')`.')],
      'def read_env(text):\n    result = {}\n    for raw in text.splitlines():\n        line = raw.strip()\n        if not line or line.startswith("#"):\n            continue\n        name, _, value = line.partition("=")\n        result[name.strip()] = value.strip().strip(\'"\')\n    return result\n'),
    D(B('أصلح `is_on` كي تعيد `False` للقيم `"false"` و`"0"` و`""` و`None`، و`True` للقيم `"1"` و`"true"` و`"Yes"`.', 'Repair `is_on` so that it returns `False` for `"false"`, `"0"`, `""` and `None`, and `True` for `"1"`, `"true"` and `"Yes"`.'),
      'def is_on(value):\n    return bool(value)\n', { test: 'for v in ["false", "0", "", None, "no", " False "]:\n    assert is_on(v) is False, repr(v) + " should be off"\nfor v in ["1", "true", "Yes", " TRUE "]:\n    assert is_on(v) is True, repr(v) + " should be on"' },
      [B('كل نص غير فارغ `True`، فقارن بالكلمات المقبولة.', 'Any text that is not empty is `True`, so compare with the accepted words.'), B('`(value or "").strip().lower() in {"1", "true", "yes"}`', '`(value or "").strip().lower() in {"1", "true", "yes"}`')],
      'def is_on(value):\n    return (value or "").strip().lower() in {"1", "true", "yes", "on"}\n'),
    D(B('اكتب `check_settings(env, required)` تعيد قائمة بأسماء المتغيرات الغائبة أو الفارغة، بترتيب `required`.', 'Write `check_settings(env, required)` that returns the names of the missing or empty variables, in the order of `required`.'),
      'def check_settings(env, required):\n    return []\n', { test: 'env = {"API_KEY": "", "CITY": "Riyadh", "PORT": "  "}\nassert check_settings(env, ["API_KEY", "CITY", "PORT", "TOKEN"]) == ["API_KEY", "PORT", "TOKEN"]\nassert check_settings(env, ["CITY"]) == []' },
      [B('مسافات فقط تعني فارغاً.', 'Only spaces means empty.'), B('`if not env.get(name, "").strip()`', '`if not env.get(name, "").strip()`')],
      'def check_settings(env, required):\n    return [name for name in required if not env.get(name, "").strip()]\n'),
    D(B('اكتب `hide(secret)` لعرض مفتاح في السجل: أول 3 حروف ثم `***`. والمفتاح الأقصر من 8 حروف يظهر `***` فقط.', 'Write `hide(secret)` to show a key in a log: the first 3 characters, then `***`. A key shorter than 8 characters shows only `***`.'),
      'def hide(secret):\n    return secret\n', { test: 'assert hide("abcdefghij") == "abc***"\nassert hide("abc") == "***", "a short key must not show"\nassert hide("") == "***"' },
      [B('الطول أولاً ثم التقطيع.', 'The length first, then the slice.'), B('`secret[:3] + "***" if len(secret) >= 8 else "***"`', '`secret[:3] + "***" if len(secret) >= 8 else "***"`')],
      'def hide(secret):\n    return secret[:3] + "***" if len(secret) >= 8 else "***"\n'),
    M(B('أنت في مجلد `invoice-tool`. شغّل الوحدة `report` التي داخل الحزمة `invoice`.', 'You are in the folder `invoice-tool`. Run the module `report` that is inside the package `invoice`.'),
      ['python -m invoice.report', 'py -m invoice.report', 'python3 -m invoice.report'], [B('استعمل `-m` والاسم بالنقطة.', 'Use `-m` and the dotted name.'), B('لا شرطة مائلة ولا `.py`.', 'No slash and no `.py`.')])
  ],
  code: [
    C(B('إعدادات في مكان واحد', 'Settings in one place'),
      `import os

DEFAULTS = {"SHOP_CITY": "Riyadh", "SHOP_VAT": "0.15", "SHOP_DEBUG": "no"}

def setting(name: str) -> str:
    """Environment first, then the default, else stop with a clear message."""
    value = os.environ.get(name, DEFAULTS.get(name, "")).strip()
    if not value:
        raise SystemExit(f"Set {name} in .env (see .env.example)")
    return value

os.environ["SHOP_CITY"] = "Jeddah"            # as if it came from .env
CITY = setting("SHOP_CITY")
VAT = float(setting("SHOP_VAT"))
DEBUG = setting("SHOP_DEBUG").lower() in {"1", "true", "yes"}
print(CITY, VAT, DEBUG)`),
    C(B('هل نسيت مفتاحاً في الكود؟', 'Did you leave a key in the code?'),
      `WORDS = ("key", "token", "password", "secret")

def suspicious(source: str) -> list[int]:
    """Line numbers that look like NAME = 'a secret'."""
    found = []
    for number, line in enumerate(source.splitlines(), 1):
        name, sign, value = line.partition("=")
        value = value.strip()
        if sign and value[:1] in {'"', "'"} and len(value) > 10 and any(w in name.lower() for w in WORDS):
            found.append(number)
    return found

source = '''city = "Riyadh and Jeddah"
API_KEY = "write-your-own-key-here"
token = os.environ["SHOP_TOKEN"]
password = ""'''
for number in suspicious(source):
    print(f"line {number}: move this value to .env")`)
  ],
  words: [
    W('__init__.py', 'ملف يجعل المجلد حزمة', 'a file that makes a folder a package', 'invoice/__init__.py'),
    W('relative import', 'استيراد من المجلد نفسه بنقطة', 'an import from the same folder, with a dot', 'from .money import add_vat'),
    W('.env file', 'ملف محلي للإعدادات والأسرار', 'a local file for settings and secrets', 'SHOP_VAT=0.15'),
    W('python-dotenv', 'حزمة تقرأ ملف .env', 'a package that reads the .env file', 'load_dotenv()'),
    W('.gitignore', 'ملف بما يتجاهله Git', 'a file with what Git ignores', '.venv/'),
    W('README', 'صفحة التعريف بالمشروع وتشغيله', 'the page that introduces a project and how to run it', 'README.md')
  ],
  read: [
    R('Python Tutorial: Packages', 'https://docs.python.org/3/tutorial/modules.html#packages', 'القسم 6.4 عن الحزم والاستيراد النسبي.', 'Section 6.4, on packages and relative imports.'),
    R('The Twelve-Factor App: Config', 'https://12factor.net/config', 'صفحة قصيرة عن سبب فصل الإعدادات عن الكود.', 'A short page on why settings are kept out of the code.')
  ],
  challenge: B('اكتب `check_project.py`: يفحص مجلداً ويقول هل فيه `README.md` و`requirements.txt` و`.gitignore`، وهل `.gitignore` فيه السطر `.env`، وهل أسماء `.env.example` هي أسماء `.env` نفسها. استعمل `Path(...).exists()` و`read_text(encoding="utf-8")`.',
    'Write `check_project.py`: it checks a folder and says whether it has a `README.md`, a `requirements.txt` and a `.gitignore`, whether `.gitignore` has the line `.env`, and whether `.env.example` has the same names as `.env`. Use `Path(...).exists()` and `read_text(encoding="utf-8")`.'),
  quiz: [
    Q(B('ما الذي يقول لبايثون إن المجلد حزمة عادية؟', 'What tells Python that a folder is a regular package?'), ['__init__.py', 'package.txt', 'README.md', 'main.py'], B('قد يكون فارغاً. ويعمل أول ما تُستورد الحزمة.', 'It may be empty. It runs when the package is first imported.')),
    T(B('داخل الحزمة، كيف تستورد `add_vat` من الملف `money.py` المجاور استيراداً نسبياً؟', 'Inside the package, how do you import `add_vat` from the neighbouring file `money.py` with a relative import?'), 'from .money import add_vat', B('النقطة تعني المجلد الحالي داخل الحزمة نفسها.', 'The dot means the present folder inside the package.')),
    Q(B('شغّلت `python invoice/report.py` فظهر `attempted relative import with no known parent package`. ما الصحيح؟', 'You ran `python invoice/report.py` and saw `attempted relative import with no known parent package`. What is right?'), ['python -m invoice.report', 'python invoice.report', 'python -r invoice/report.py', 'python invoice/__init__.py'], B('مع `-m` تعرف بايثون أن الملف جزء من الحزمة.', 'With `-m`, Python knows that the file is part of the package.')),
    Q(B('`DEBUG=false` في `.env`، والكود `if os.environ["DEBUG"]:`. ماذا يحدث؟', '`DEBUG=false` in `.env`, and the code is `if os.environ["DEBUG"]:`. What happens?'), [B('يعمل الفرع، لأن النص غير فارغ', 'The branch runs, as the text is not empty'), B('لا يعمل الفرع، فالقيمة `False`', 'The branch is skipped: the value is `False`'), B('يظهر `TypeError` عند الفحص', 'A `TypeError` shows on the check'), B('تحذف `dotenv` هذا المتغير', '`dotenv` drops this variable')], B('كل ما في البيئة نص. قارن بـ `"true"` بدلاً من فحصه وحده.', 'Everything in the environment is text. Compare it with `"true"`.')),
    Q(B('ما الذي تضعه في `.env.example`؟', 'What do you put in `.env.example`?'), [B('أسماء المتغيرات دون الأسرار', 'The names, without the secrets'), B('نسخة كاملة من `.env`', 'A complete copy of `.env`'), B('المفاتيح القديمة الملغاة', 'The old, cancelled keys'), B('أوامر تشغيل المشروع', 'The commands to run the project')], B('من يأخذ المشروع يعرف ما عليه أن يملأه، ولا يرى شيئاً سرياً.', 'Whoever takes the project knows what to fill in and sees nothing secret.')),
    Q(B('رفعت مفتاحاً إلى GitHub وحذفته بعد دقيقة. ما أول خطوة؟', 'You pushed a key to GitHub and deleted it a minute later. What is the first step?'), [B('ألغي المفتاح من الخدمة', 'Cancel the key at the service'), B('أضيف `.env` إلى `.gitignore`', 'Add `.env` to `.gitignore`'), B('أجعل المستودع خاصاً', 'Make the repository private'), B('لا شيء، فقد حذفته', 'Nothing, as it is deleted')], B('المفتاح باقٍ في التاريخ وربما نُسخ. الإلغاء وحده يوقف استعماله.', 'The key stays in the history and may have been copied. Only cancelling stops its use.')),
    Q(B('المتغير موجود في الجهاز وفي `.env` بقيمتين. أيهما يأخذ `load_dotenv()`؟', 'The variable exists on the machine and in `.env` with two values. Which one stays after `load_dotenv()`?'), [B('قيمة الجهاز', 'The one on the machine'), B('قيمة `.env`', 'The one in `.env`'), B('القيمة الأطول', 'The longer value'), B('لا شيء منهما', 'Neither of them')], B('لا تغيّر `load_dotenv` ما هو موجود، إلا إذا كتبت `override=True`.', '`load_dotenv` does not change what exists, unless you write `override=True`.')),
    T(B('اسم الملف الذي يقول لـ Git ما يتجاهله:', 'The name of the file that tells Git what to ignore:'), ['.gitignore'], B('يبدأ بنقطة، ويوضع في مجلد المشروع قبل أول حفظ.', 'It starts with a dot and goes in the project folder before the first commit.')),
    O(B('رتّب بداية برنامج يعتمد على إعدادات.', 'Put the start of a program that relies on settings in order.'), [B('اقرأ `.env` إلى البيئة', 'Read `.env` into the environment'), B('توقف برسالة إذا نقصت قيمة إلزامية', 'Stop with a message if a required value is missing'), B('حوّل أنواع القيم الموجودة', 'Convert the types of the values'), B('ابدأ العمل', 'Start the work')], B('خطأ في أول ثانية أفضل من خطأ في منتصف إرسال الفواتير.', 'A mistake in the first second is better than one halfway through sending invoices.'))
  ]
};
