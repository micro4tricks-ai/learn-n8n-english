// Python week 28, day 1 — from a folder to a package: distribution and import names, the src layout, pyproject.toml, the editable install, the front door (__init__, __all__, py.typed).
// Checked 2026-12-30: every uv command was run with uv 0.12.1 and Python 3.14.10; the examples also in the page (3.14.2).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من مجلد إلى حزمة', 'From a folder to a package'),
  goal: B('تحوّل ملفاتك إلى حزمة تُثبَّت بسطر واحد، وتعرف لماذا يعمل الكود عندك ولا يعمل عند غيرك.',
    'You turn your files into a package that is installed with a single line, and you know why code works on your computer and not on somebody else’s.'),
  learn: [
    L(B('ثلاث نسخ من الملف نفسه', 'Three copies of the same file'),
      B('كتبت دالة تنظف أرقام الجوال. نسختها إلى مشروع ثان، ثم ثالث. ثم وجدت فيها خطأ وأصلحته… في واحد منها.\n\nالحل أن يكون للكود **بيت واحد**، ومنه يُثبَّت في كل مشروع، كما تثبّت `requests`. هذا البيت اسمه **حزمة**. ولا تحتاج إلى نشرها للناس: حزمة خاصة بك وبزملائك تفيد بالقدر نفسه.\n\n**للحزمة اسمان، وكثيرون يخلطون بينهما:**\n\n- **اسم التوزيع**: ما تكتبه بعد `uv add`. فيه شرطة عادة: `saudi-phone`.\n- **اسم الاستيراد**: ما تكتبه بعد `import`. اسم مجلد، ولا يقبل الشرطة: `saudi_phone`.\n\nوقد يختلفان تماماً: تثبّت `beautifulsoup4` وتستورد `bs4`. لا تفعل هذا بمن يستعمل حزمتك: اجعلهما الاسم نفسه.\n\nوعند المقارنة لا فرق بين الحروف الكبيرة والصغيرة، ولا بين `-` و`_` و`.`: فهذه كلها توزيع واحد: `Saudi_Phone`، و`saudi.phone`، و`saudi-phone`.\n\n**ومتى لا تحتاج إلى حزمة؟** كود يستعمله برنامج واحد يبقى فيه. الحزمة التزام: رقم نسخة، واختبارات، ومن يعتمد عليك.',
        'You wrote a function that cleans mobile numbers. You copied it to a second project, and to a third. Then you found a mistake in it and corrected it… in one of them.\n\nThe answer is to give the code **one home**, from which it is installed in each project, just as you install `requests`. This home is called a **package**. You do not have to publish it: a package for you and your colleagues is just as useful.\n\n**A package has two names, and many people mix them up:**\n\n- **The distribution name**: what you write after `uv add`. It usually has a hyphen: `saudi-phone`.\n- **The import name**: what you write after `import`. It is the name of a folder, and takes no hyphen: `saudi_phone`.\n\nThey can be quite different: you install `beautifulsoup4`, and you import `bs4`. Do not do this to those who use your package: give both the same name.\n\nCapital letters make no difference when distribution names are compared, and neither do `-`, `_` and `.`: `Saudi_Phone`, `saudi.phone` and `saudi-phone` are all one distribution.\n\n**When do you not need a package?** Code that a single program uses stays in it. A package is a promise: a version number, tests, and people who depend on you.'),
      `import re

def same_name(name):
    """How PyPI and uv compare the names of distributions"""
    return re.sub(r"[-_.]+", "-", name).lower()

for name in ("Saudi_Phone", "saudi.phone", "saudi--phone", "SaudiPhone"):
    print(f"{name:14} -> {same_name(name)}")

print()
for name in ("saudi_phone", "saudi-phone", "2phones"):
    print(f"import {name:12}", "works" if name.isidentifier() else "SyntaxError")`,
      B('سميت المجلد `saudi-phone` والملف `saudi-phone.py`. كل شيء جميل حتى كتبت `import saudi-phone`، ففهمته بايثون طرحاً: `saudi` ناقص `phone`.', 'You called the folder `saudi-phone`, and the file `saudi-phone.py`. All was fine until you wrote `import saudi-phone`, which Python reads as a sum: `saudi` minus `phone`.'), { run: 1 }),
    L(B('مجلد `src`: كي لا تخدعك اختباراتك', 'The `src` folder: so that your tests do not deceive you'),
      B('هذا ما يصنعه `uv init --lib saudi-phone`:\n\n```\nsaudi-phone/\n├── pyproject.toml\n├── README.md\n└── src/\n    └── saudi_phone/\n        ├── __init__.py\n        └── py.typed\n```\n\nولماذا `src/`؟ لماذا لا يكون `saudi_phone/` في الأعلى؟ جرّبت الاثنين مع خطأ مقصود: الحزمة تستورد `helpers.py`، وهو ملف خارجها، بجانب `pyproject.toml`.\n\n- **بلا `src`:** الاختبارات نجحت. بُنيت الحزمة بلا شكوى. ثم ثبّتُّها في مكان نظيف، فكان `ModuleNotFoundError: No module named \'helpers\'`.\n- **مع `src`، والاختبارات تعمل بـ `uv run pytest`:** فشلت فوراً، عندي، قبل أن يراها أحد.\n\nالسبب مكان البحث عن الملفات. بلا `src` يجد `import saudi_phone` المجلد الذي أمامه، سواء كانت الحزمة مثبّتة أم لا. ومع `src` لا يجد إلا **ما ثُبّت**.\n\n**وانتبه لفرق صغير:** `python -m pytest` يضيف المجلد الحالي إلى أماكن البحث، و`pytest` وحده لا يضيفه. جرّبت الأول مع `src` فنجحت الاختبارات، واختفى الخطأ من جديد. استعمل `uv run pytest`.\n\nوالاختبارات في `tests/` في الأعلى، لا داخل الحزمة: من يثبّت حزمتك لا يحتاج إليها.',
        'This is what `uv init --lib saudi-phone` makes:\n\n```\nsaudi-phone/\n├── pyproject.toml\n├── README.md\n└── src/\n    └── saudi_phone/\n        ├── __init__.py\n        └── py.typed\n```\n\nWhy `src/`? Why does `saudi_phone/` not stand at the top? I tried both, with a mistake on purpose: the package imports `helpers.py`, a file outside of it, next to `pyproject.toml`.\n\n- **Without `src`:** the tests passed. The package was built without a complaint. Then I installed it in a clean place, and got `ModuleNotFoundError: No module named \'helpers\'`.\n- **With `src`, and the tests run by `uv run pytest`:** they failed at once, on my own computer, before anybody saw it.\n\nThe reason is where Python looks for files. Without `src`, an `import saudi_phone` finds the folder in front of it, whether the package is installed or not. With `src` it finds only **what was installed**.\n\n**Mind one small difference:** `python -m pytest` adds the current folder to the places to look in, and `pytest` alone does not. I tried the first one with `src`: the tests passed, and the mistake was hidden again. Use `uv run pytest`.\n\nThe tests are in `tests/` at the top, and not inside of the package: those who install it do not need them.'),
      `import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

def try_it(package_folder):
    root = Path(tempfile.mkdtemp())
    inside = root / package_folder
    inside.mkdir(parents=True)
    (inside / "__init__.py").write_text("import helpers\\nLIMIT = helpers.LIMIT\\n")
    (root / "helpers.py").write_text("LIMIT = 10\\n")          # outside of the package!
    code = "import saudi_phone; print('   works, LIMIT =', saudi_phone.LIMIT)"

    print(package_folder)
    here = subprocess.run([sys.executable, "-c", code], cwd=root, capture_output=True, text=True)
    print("   in the project folder:", (here.stdout or here.stderr).strip().splitlines()[-1].strip())

    installed = Path(tempfile.mkdtemp())                       # what another computer gets
    shutil.copytree(inside, installed / "saudi_phone")
    there = subprocess.run([sys.executable, "-c", code], cwd=installed, capture_output=True, text=True)
    print("   on another computer:  ", (there.stdout or there.stderr).strip().splitlines()[-1].strip())

try_it("saudi_phone")
try_it("src/saudi_phone")        # here it fails at once, because nothing is installed yet

# saudi_phone
#    in the project folder: works, LIMIT = 10
#    on another computer:   ModuleNotFoundError: No module named 'helpers'
# src/saudi_phone
#    in the project folder: ModuleNotFoundError: No module named 'saudi_phone'
#    on another computer:   ModuleNotFoundError: No module named 'helpers'`,
      B('أضفت `sys.path.append("src")` في أول ملف الاختبارات كي «يعمل». عمل، وعادت المشكلة التي جاء `src` ليحلها: الاختبارات لا تعرف هل الحزمة مثبّتة أصلاً.', 'You added a `sys.path.append("src")` at the top of the tests “to make it work”. It did, and back came the problem that `src` was there to solve: the tests do not know whether the package is installed at all.'), { show: 1 }),
    L(B('`pyproject.toml` من أعلى إلى أسفل', '`pyproject.toml` from top to bottom'),
      B('ملف واحد يصف الحزمة كلها. وهذا كل ما تحتاج إليه حزمة صغيرة:\n\n```\n[project]\nname = "saudi-phone"\nversion = "0.1.0"\ndescription = "Clean and check Saudi mobile numbers"\nreadme = "README.md"\nrequires-python = ">=3.12"\nlicense = "MIT"\nlicense-files = ["LICENSE"]\ndependencies = ["httpx>=0.28"]\n\n[build-system]\nrequires = ["uv_build>=0.14.0,<0.15"]\nbuild-backend = "uv_build"\n\n[dependency-groups]\ndev = ["pytest>=9"]\n```\n\n- **`requires-python`**: أقل نسخة **جرّبت عليها**، لا التي تتمناها. إن كتبت `>=3.12` واستعملت ميزة من 3.14 فالتثبيت ينجح، ثم يفشل البرنامج.\n- **`dependencies`**: ما تحتاج إليه الحزمة لتعمل، بحدود **واسعة**. أما `httpx==0.28.1` في حزمة فتتشاجر مع كل حزمة أخرى تريد نسخة ثانية. الأرقام الدقيقة مكانها `uv.lock`، وهو لمشروعك أنت، ولا يصل إلى من يثبّت.\n- **`[dependency-groups]`**: أدوات من يطوّر. لا تُثبَّت عند المستخدم.\n- **`license`**: اسم قياسي قصير: `MIT` أو `Apache-2.0`. كتبت `"MIT License"` فرفض البناء: `unknown term`. وبلا رخصة لا يحق لأحد استعمال كودك، ولو كان منشوراً.\n- **`[build-system]`**: من يبني الحزمة (**build backend**). يكتبه `uv init` لك، فاتركه كما كتبه. وسترى غيره: `hatchling` و`setuptools`، والباقي من الملف لا يتغير معهما.',
        'A single file describes the whole package. This is all that a small one needs:\n\n```\n[project]\nname = "saudi-phone"\nversion = "0.1.0"\ndescription = "Clean and check Saudi mobile numbers"\nreadme = "README.md"\nrequires-python = ">=3.12"\nlicense = "MIT"\nlicense-files = ["LICENSE"]\ndependencies = ["httpx>=0.28"]\n\n[build-system]\nrequires = ["uv_build>=0.14.0,<0.15"]\nbuild-backend = "uv_build"\n\n[dependency-groups]\ndev = ["pytest>=9"]\n```\n\n- **`requires-python`**: the oldest version that you **have tried**, and not the one that you hope for. If you write `>=3.12` and use something from 3.14, the install works, and then the program fails.\n- **`dependencies`**: what the package needs to work, with **wide** limits. An `httpx==0.28.1` in a package quarrels with each other package that wants another version. The exact numbers belong in `uv.lock`, which is for your own project, and never reaches those who install it.\n- **`[dependency-groups]`**: the tools of those who develop it. They are not installed for the user.\n- **`license`**: a short standard name: `MIT` or `Apache-2.0`. I wrote `"MIT License"`, and the build refused it: `unknown term`. Without a licence nobody has the right to use your code, even if it is public.\n- **`[build-system]`**: who builds the package (the **build backend**). `uv init` writes it for you, so leave it as it is. You will see others, `hatchling` and `setuptools`, and the rest of the file does not change with them.'),
      `import tomllib

text = '''
[project]
name = "saudi-phone"
version = "0.1.0"
requires-python = ">=3.12"
license = "MIT"
dependencies = ["httpx==0.28.1", "rich"]

[dependency-groups]
dev = ["pytest>=9"]
'''
data = tomllib.loads(text)
project = data["project"]

for key in ("description", "readme"):
    if key not in project:
        print("missing:", key)
if "build-system" not in data:
    print("missing: [build-system]")
for need in project["dependencies"]:
    if "==" in need:
        print("too narrow for a package:", need)
    elif not any(sign in need for sign in "<>~"):
        print("no lower limit:", need)`,
      B('كتبت `pytest` و`ruff` في `dependencies`. من أراد دالة من عشرة أسطر حصل معها على اختباراتك وأدواتك، ونسخة pytest تتعارض مع نسخته.', 'You wrote `pytest` and `ruff` into the `dependencies`. Whoever wanted a function of ten lines got your testing tools with it, and a version of pytest that quarrels with theirs.'), { run: 1 }),
    L(B('التثبيت القابل للتعديل', 'The install that follows your edits'),
      B('الحزمة تُختبر وهي **مثبّتة**. فهل تعيد التثبيت بعد كل سطر تغيّره؟ لا:\n\n```\nuv sync                     # تثبّت المشروع نفسه، قابلاً للتعديل\nuv run pytest               # تفعل ذلك أولاً إن لزم\n```\n\nومع pip: `pip install -e .`. الحرف `e` من **editable**.\n\nوما الذي يحدث؟ لا يُنسخ كودك. يوضع في `site-packages` ملف صغير اسمه `saudi_phone.pth`، فيه سطر واحد: مسار مجلد `src` عندك. فتقرأ بايثون ملفاتك أنت، وكل تعديل يظهر في التشغيل التالي.\n\nويوضع معه مجلد `saudi_phone-0.1.0.dist-info`، وفيه بطاقة الحزمة: الاسم والنسخة والأوامر. ولهذا **ما تكتبه في `pyproject.toml` لا يظهر وحده**: غيّرت رقم النسخة بيدك، أو أضفت أمراً؟ شغّل `uv sync`. و`uv run` تلاحظ التغيير وتفعل ذلك بنفسها.\n\n**ولاستعمالها في مشروع آخر عندك:**\n\n```\nuv add --editable ../saudi-phone\n```\n\nتعدّل هنا، ويظهر هناك. وهكذا تعمل على حزمة وعلى البرنامج الذي يستعملها معاً. وقبل أن تسلّم المشروع الآخر ضع مكان المسار نسخة مرقّمة، فمسار على حاسوبك لا معنى له عند غيرك.',
        'A package is tested while it is **installed**. Do you install it again after each line that you change? No:\n\n```\nuv sync                     # installs the project itself, open to edits\nuv run pytest               # does that first, if it is needed\n```\n\nWith pip it is `pip install -e .`. The letter `e` stands for **editable**.\n\nWhat happens? Your code is not copied. A small file called `saudi_phone.pth` is put into `site-packages`, and it holds one line: the path of your `src` folder. So Python reads your own files, and each edit shows at the next run.\n\nWith it comes a folder `saudi_phone-0.1.0.dist-info`, with the card of the package: name, version, commands. That is why **what you write in `pyproject.toml` does not show by itself**: did you change the version by hand, or add a command? Run `uv sync`. An `uv run` notices the change, and does it for you.\n\n**To use it in another project of yours:**\n\n```\nuv add --editable ../saudi-phone\n```\n\nYou edit here, and it shows there. This is how you work on a package and on the program that uses it, together. Before you hand over that other project, put a numbered version in place of the path: a path on your computer means nothing on another one.'),
      `import importlib
import site
import sys
import tempfile
from pathlib import Path

for old in ("saudi_phone",):
    sys.modules.pop(old, None)

# What an editable install does, by hand
project, packages = Path(tempfile.mkdtemp()), Path(tempfile.mkdtemp())
code = project / "src" / "saudi_phone" / "__init__.py"
code.parent.mkdir(parents=True)
code.write_text("def clean(raw):\\n    return raw\\n")

(packages / "saudi_phone.pth").write_text(str(project / "src"))
site.addsitedir(str(packages))                    # Python does this for site-packages at each start

import saudi_phone
print("before the edit:", saudi_phone.clean("055 123"))

code.write_text("def clean(raw):\\n    return raw.replace(' ', '')\\n# edited\\n")
importlib.reload(saudi_phone)                     # a new run would do the same
print("after the edit: ", saudi_phone.clean("055 123"))
print("copied to site-packages:", [path.name for path in packages.iterdir()])`,
      B('أعدت تسمية ملف في الحزمة، والاختبارات ما زالت تنجح مع الاسم القديم. السبب: `pip install .` بلا `-e` في الأسبوع الماضي، فأنت تختبر نسخة قديمة.', 'You renamed a file in the package, and the tests still pass with the old name. The reason: a `pip install .` without the `-e`, last week. You are testing an old copy.'), { run: 1 }),
    L(B('الباب الأمامي: ماذا يرى الناس؟', 'The front door: what do people see?'),
      B('داخل الحزمة ملفات كثيرة. ومن يستعملها لا يريد أن يعرف أين وضعت ماذا. فاجعل لها باباً واحداً، هو `__init__.py`:\n\n```\n"""Clean and check Saudi mobile numbers."""\nfrom .core import InvalidNumber, to_e164\n\n__all__ = ["InvalidNumber", "to_e164"]\n```\n\nفيكتب الناس `from saudi_phone import to_e164`. وغداً تنقل الدالة من `core.py` إلى ملف آخر، ولا يتغير شيء عندهم.\n\n**القاعدة:** ما يمر من هذا الباب **وعد**. وما سواه لك، تغيّره متى شئت. وهناك ثلاث علامات تقول ذلك:\n\n- **`__all__`**: قائمة الوعد. تحدد ما تأخذه `import *`، وتقرؤها المحررات وأدوات التوثيق.\n- **شرطة سفلية في الأول** (`_parse`، أو ملف `_table.py`): «داخلي، لا تعتمد عليه».\n- **`py.typed`**: ملف فارغ يقول للأدوات مثل mypy: «في كودي أنواع، فاستعملها». من دونه تتجاهل mypy أنواعك حين تُثبَّت الحزمة عند غيرك.\n\nالنقطة في `from .core` تعني «من هذه الحزمة نفسها».\n\n**ولا تعمل شيئاً عند الاستيراد:** لا قراءة ملفات، ولا اتصال، ولا `print`، ولا إعداد للسجل. من يكتب `import` يطلب أدوات، لا أفعالاً.',
        'There are many files in a package. Those who use it do not want to know where you put what. So give it one door, which is `__init__.py`:\n\n```\n"""Clean and check Saudi mobile numbers."""\nfrom .core import InvalidNumber, to_e164\n\n__all__ = ["InvalidNumber", "to_e164"]\n```\n\nPeople write `from saudi_phone import to_e164`. Tomorrow you move the function from `core.py` to another file, and nothing changes for them.\n\n**The rule:** what passes through this door is a **promise**. The rest is yours, to change whenever you like. Three signs say so:\n\n- **`__all__`**: the list of the promise. It decides what an `import *` takes, and editors and documentation tools read it.\n- **An underscore at the front** (`_parse`, or a file `_table.py`): “inner, do not count on it”.\n- **`py.typed`**: an empty file that says to tools like mypy: “there are types in my code, use them”. Without it, mypy ignores your types when the package is installed somewhere else.\n\nThe dot in `from .core` means “from this same package”.\n\n**And do nothing while being imported:** no reading of files, no connection, no `print`, no setting up of the log. Whoever writes `import` asks for tools, and not for deeds.'),
      `import sys
import tempfile
from pathlib import Path

for old in [name for name in sys.modules if name.split(".")[0] == "saudi_phone"]:
    del sys.modules[old]

folder = Path(tempfile.mkdtemp())
(folder / "saudi_phone").mkdir()
(folder / "saudi_phone" / "core.py").write_text('''
import re

class InvalidNumber(ValueError):
    pass

def _digits(raw):
    return re.sub(r"\\\\D", "", raw)

def to_e164(raw):
    digits = _digits(raw).removeprefix("00").removeprefix("966").removeprefix("0")
    if len(digits) != 9 or digits[0] != "5":
        raise InvalidNumber(raw)
    return "+966" + digits
''')
(folder / "saudi_phone" / "__init__.py").write_text('''
from .core import InvalidNumber, to_e164

__all__ = ["InvalidNumber", "to_e164"]
''')
sys.path.insert(0, str(folder))

inside, outside = {}, {}
exec("from saudi_phone.core import *", inside)     # no __all__ here
exec("from saudi_phone import *", outside)
print("core.py gives:    ", sorted(name for name in inside if name[0] != "_"))
print("the package gives:", sorted(name for name in outside if name[0] != "_"))

import saudi_phone
print([saudi_phone.to_e164(raw) for raw in ("055 123 4567", "+966551234567", "00966-55-1234567")])`,
      B('كتبت `logging.basicConfig(level="DEBUG")` في `__init__.py` لتتابع عملك. كل برنامج استورد حزمتك امتلأ سجله بآلاف الأسطر من مكتبات أخرى.', 'You wrote a `logging.basicConfig(level="DEBUG")` into `__init__.py` to follow your own work. Each program that imported your package got a log with thousands of lines from other libraries.'), { run: 1 })
  ],
  practice: [
    P('نفّذ `uv init --lib` باسم حزمة من عندك، وافتح `pyproject.toml`. ما الذي كتبه عنك دون أن تسأله؟', 'Run `uv init --lib` with a name of your own, and open `pyproject.toml`. What did it write about you without being asked?', 'اسمك وبريدك من إعدادات Git في `authors`. احذف البريد إن لم ترد نشره.', 'Your name and e-mail from the settings of Git, in `authors`. Take the e-mail out if you do not want it to be public.'),
    P('أنشئ ملف `helpers.py` بجانب `pyproject.toml`، واستورده من داخل الحزمة. ثم شغّل `uv run pytest`، ثم `uv run python -m pytest`.', 'Make a file `helpers.py` next to `pyproject.toml`, and import it from inside of the package. Then run `uv run pytest`, and then `uv run python -m pytest`.', 'الأول يفشل، والثاني ينجح. والأول هو الصادق.', 'The first fails and the second passes. The first is the honest one.'),
    P('افتح `.venv`، وابحث في `site-packages` عن الملف الذي ينتهي بـ `.pth` ويحمل اسم حزمتك. اقرأه.', 'Open `.venv`, and look in `site-packages` for the file that ends in `.pth` and has the name of your package. Read it.', 'سطر واحد: مسار مجلد `src` عندك.', 'A single line: the path of your `src` folder.'),
    P('في مثال الباب لا يوجد `__all__` في `core.py`. أضف إليه `__all__ = ["to_e164"]`. ماذا تعطي `core.py` الآن؟', 'In the example of the door, `core.py` has no `__all__`. Give it an `__all__ = ["to_e164"]`. What does `core.py` give now?', '`to_e164` فقط. وقبلها كانت تعطي `re` أيضاً!', 'Only `to_e164`. Before that, it even gave away `re`!'),
    P('غيّر `license` إلى `"MIT License"` ثم شغّل `uv build`. اقرأ الرسالة.', 'Change the `license` to `"MIT License"`, and run `uv build`. Read the message.', '`unknown term`، ويشير السهم إلى الكلمة الزائدة.', '`unknown term`, with an arrow to the word that is too much.'),
    P('اختر من مشاريعك دالة نسختها أكثر من مرة. اكتب على ورقة: اسم الحزمة، وما يمر من بابها، وما يبقى داخلها.', 'Choose from your projects a function that you have copied more than once. Write on paper: the name of the package, what passes through its door, and what stays inside.', 'إن كان الباب أكثر من عشرة أسماء فهي حزمتان.', 'If the door has more than ten names, they are two packages.')
  ],
  drills: [
    D(B('اكتب `import_name(name)`: من اسم التوزيع إلى اسم المجلد: حروف صغيرة، وكل `-` أو `.` (ولو تكررت) تصير `_` واحدة. وإن لم يكن الناتج صالحاً بعد `import`، أو كان كلمة محجوزة، فارفع `ValueError`.', 'Write `import_name(name)`: from the distribution name to the name of the folder: small letters, and each `-` or `.` (even if repeated) becomes one `_`. If the result cannot stand after `import`, or is a reserved word, raise a `ValueError`.'),
      `def import_name(name):
    return name.replace("-", "_")
`,
      { test: `for name, right in {"saudi-phone": "saudi_phone", "Saudi.Phone": "saudi_phone", "A--b": "a_b", "tidy": "tidy", "my_tool-2": "my_tool_2"}.items():
    assert import_name(name) == right, f"{name} -> {import_name(name)}"
for bad in ("2phones", "class", "my tool", "", "for"):
    try:
        import_name(bad)
    except ValueError:
        pass
    else:
        assert False, f"{bad!r} cannot be imported"` },
      [B('`re.sub(r"[-_.]+", "_", name).lower()`', '`re.sub(r"[-_.]+", "_", name).lower()`'), B('`str.isidentifier()` و`keyword.iskeyword()`.', '`str.isidentifier()` and `keyword.iskeyword()`.')],
      `import keyword
import re

def import_name(name):
    result = re.sub(r"[-_.]+", "_", name).lower()
    if not result.isidentifier() or keyword.iskeyword(result):
        raise ValueError(f"cannot be imported: {name!r}")
    return result
`),
    D(B('اكتب `review(text)`: تقرأ نص `pyproject.toml` وتعيد قائمة ملاحظات بهذا الترتيب: `"missing: X"` لكل ناقص من `name` و`version` و`description` و`requires-python` و`license` في `[project]`، ثم `"missing: build-system"`، ثم `"too narrow: ..."` لكل اعتماد فيه `==`، ثم `"a tool: ..."` لكل اعتماد اسمه `pytest` أو `ruff` أو `mypy`.', 'Write `review(text)`: it reads the text of a `pyproject.toml`, and returns a list of remarks in this order: `"missing: X"` for each of `name`, `version`, `description`, `requires-python` and `license` that `[project]` does not have, then `"missing: build-system"`, then `"too narrow: ..."` for each dependency with a `==`, then `"a tool: ..."` for each dependency called `pytest`, `ruff` or `mypy`.'),
      `import tomllib

def review(text):
    data = tomllib.loads(text)
    return [f"missing: {key}" for key in ("name", "version") if key not in data["project"]]
`,
      { test: `good = '''
[project]
name = "a"
version = "1.0"
description = "x"
requires-python = ">=3.12"
license = "MIT"
dependencies = ["httpx>=0.28", "pytest-helper>=1"]
[build-system]
requires = ["uv_build"]
[dependency-groups]
dev = ["pytest==9.0.2"]
'''
assert review(good) == [], review(good)
bad = '''
[project]
name = "a"
version = "1.0"
dependencies = ["ruff>=0.14", "httpx==0.28.1", "pytest==9.0.2", "mypy"]
'''
assert review(bad) == ["missing: description", "missing: requires-python", "missing: license", "missing: build-system",
    "too narrow: httpx==0.28.1", "too narrow: pytest==9.0.2", "a tool: ruff>=0.14", "a tool: pytest==9.0.2", "a tool: mypy"], review(bad)
assert review("") == ["missing: name", "missing: version", "missing: description", "missing: requires-python", "missing: license", "missing: build-system"]` },
      [B('`data.get("project", {})`: قد لا يوجد القسم أصلاً.', '`data.get("project", {})`: the section may not be there at all.'), B('الاسم وحده: `re.match(r"[\\\\w.-]+", need).group()`.', 'The name alone: `re.match(r"[\\\\w.-]+", need).group()`.')],
      `import re
import tomllib

def review(text):
    data = tomllib.loads(text)
    project = data.get("project", {})
    needs = project.get("dependencies", [])
    remarks = [f"missing: {key}" for key in ("name", "version", "description", "requires-python", "license") if key not in project]
    if "build-system" not in data:
        remarks.append("missing: build-system")
    remarks += [f"too narrow: {need}" for need in needs if "==" in need]
    remarks += [f"a tool: {need}" for need in needs if re.match(r"[\\w.-]+", need).group() in ("pytest", "ruff", "mypy")]
    return remarks
`),
    D(B('اكتب `left_behind(files, package)`: `files` قاموس `{مسار: كود}`. أعد، مرتبةً، الملفات التي في أعلى المشروع (`helpers.py`) ويستوردها كود داخل `src/<package>/`، بأي صورة (`import helpers` أو `from helpers import x`). هذه لن تصل إلى المستخدم. الاستيراد النسبي `from .helpers` ليس منها.', 'Write `left_behind(files, package)`: `files` is a dictionary `{path: code}`. Return, sorted, those files at the top of the project (`helpers.py`) that code inside of `src/<package>/` imports, in either form (`import helpers` or `from helpers import x`). They will not reach the user. A relative import, `from .helpers`, is not one of them.'),
      `def left_behind(files, package):
    return sorted(path for path in files if "/" not in path)
`,
      { test: `files = {
    "helpers.py": "", "settings.py": "", "build.py": "", "tests/test_a.py": "import build",
    "src/tidy/__init__.py": "from .core import f\\nfrom .build import g",
    "src/tidy/core.py": "import re, helpers\\n# import build\\ntext = 'import build'",
    "src/tidy/deep/more.py": "def late():\\n    from settings import LIMIT\\n    return LIMIT",
    "src/other/x.py": "import build"}
assert left_behind(files, "tidy") == ["helpers.py", "settings.py"], left_behind(files, "tidy")
assert left_behind(files, "other") == ["build.py"]
assert left_behind({"src/tidy/__init__.py": "import re"}, "tidy") == []
assert left_behind({"a.py": "", "src/tidy/__init__.py": "import a.b as c"}, "tidy") == ["a.py"]` },
      [B('`ast.walk(ast.parse(code))`: يفرق بين الاستيراد والتعليق والنص.', '`ast.walk(ast.parse(code))`: it can tell an import from a comment or a text.'), B('`ast.Import` فيها `names`. و`ast.ImportFrom` فيها `module` و`level`، والمستوى 0 يعني غير نسبي.', 'An `ast.Import` has `names`. An `ast.ImportFrom` has a `module` and a `level`, and level 0 means that it is not relative.')],
      `import ast

def left_behind(files, package):
    wanted = set()
    for path, code in files.items():
        if not path.startswith(f"src/{package}/"):
            continue
        for node in ast.walk(ast.parse(code)):
            if isinstance(node, ast.Import):
                wanted |= {alias.name.split(".")[0] for alias in node.names}
            elif isinstance(node, ast.ImportFrom) and node.level == 0:
                wanted.add(node.module.split(".")[0])
    return sorted(path for path in files if "/" not in path and path.removesuffix(".py") in wanted)
`),
    D(B('اكتب `star_names(code)`: ما الأسماء التي تأخذها `from module import *` من ملف هذا كوده؟ مرتبة. إن وُجد `__all__` فهو القول الأخير، وإلا فكل اسم لا يبدأ بشرطة سفلية، **ومنها ما استورده الملف**.', 'Write `star_names(code)`: which names does a `from module import *` take from a file with this code? Sorted. If there is an `__all__`, it has the last word; if not, each name that does not begin with an underscore, **with those that the file imported**.'),
      `def star_names(code):
    space = {}
    exec(code, space)
    return sorted(space)
`,
      { test: `assert star_names("import re\\ndef f(): pass\\ndef _g(): pass\\nLIMIT = 3") == ["LIMIT", "f", "re"], star_names("import re\\ndef f(): pass\\ndef _g(): pass\\nLIMIT = 3")
assert star_names("import re\\n__all__ = ['f', '_g']\\ndef f(): pass\\ndef _g(): pass") == ["_g", "f"]
assert star_names("__all__ = []\\nx = 1") == []
assert star_names("") == []` },
      [B('`exec` تضيف `__builtins__` إلى القاموس، وهو يبدأ بشرطة.', '`exec` adds a `__builtins__` to the dictionary, and that begins with an underscore.'), B('`__all__` الفارغة تعني «لا شيء»، فاسأل `in` ولا تسأل عن الصدق.', 'An empty `__all__` means “nothing”, so ask with `in`, and not whether it is true.')],
      `def star_names(code):
    space = {}
    exec(code, space)
    if "__all__" in space:
        return sorted(space["__all__"])
    return sorted(name for name in space if not name.startswith("_"))
`),
    D(B('اكتب `new_package(folder, name, python="3.12")`: تصنع في `folder` هيكل حزمة: `pyproject.toml` (فيه الاسم، و`0.1.0`، و`requires-python`، و`build-system`)، و`README.md` يبدأ بـ `# الاسم`، و`src/<اسم الاستيراد>/__init__.py` فيه `__all__ = []`، و`py.typed` فارغ، و`tests/`. وإن كان في `folder` ملف `pyproject.toml` فارفع `FileExistsError` ولا تلمس شيئاً.', 'Write `new_package(folder, name, python="3.12")`: in `folder` it makes the skeleton of a package: a `pyproject.toml` (with the name, `0.1.0`, `requires-python` and `build-system`), a `README.md` that begins with `# name`, a `src/<import name>/__init__.py` with `__all__ = []`, an empty `py.typed`, and `tests/`. If `folder` already has a `pyproject.toml`, raise a `FileExistsError` and touch nothing.'),
      `from pathlib import Path

def new_package(folder, name, python="3.12"):
    Path(folder, "pyproject.toml").write_text(f'[project]\\nname = "{name}"\\n')
`,
      { test: `import tempfile, tomllib
folder = Path(tempfile.mkdtemp())
new_package(folder, "saudi-phone", python="3.13")
data = tomllib.loads((folder / "pyproject.toml").read_text(encoding="utf-8"))
assert (data["project"]["name"], data["project"]["version"], data["project"]["requires-python"]) == ("saudi-phone", "0.1.0", ">=3.13"), data
assert data["build-system"]["build-backend"] and data["build-system"]["requires"]
assert (folder / "README.md").read_text(encoding="utf-8").startswith("# saudi-phone")
inside = folder / "src" / "saudi_phone"
assert (inside / "py.typed").read_bytes() == b"" and (folder / "tests").is_dir()
space = {}
exec((inside / "__init__.py").read_text(encoding="utf-8"), space)
assert space["__all__"] == []
(folder / "README.md").write_text("mine")
try:
    new_package(folder, "other")
except FileExistsError:
    assert (folder / "README.md").read_text() == "mine" and not (folder / "src" / "other").exists()
else:
    assert False, "it wrote over a project"` },
      [B('افحص وجود الملف أولاً، قبل أي كتابة.', 'Look for the file first, before you write anything.'), B('`mkdir(parents=True)`، و`Path.touch()` للملف الفارغ.', '`mkdir(parents=True)`, and a `Path.touch()` for the empty file.')],
      `from pathlib import Path

def new_package(folder, name, python="3.12"):
    folder = Path(folder)
    settings = folder / "pyproject.toml"
    if settings.exists():
        raise FileExistsError(settings)
    inside = folder / "src" / name.replace("-", "_").lower()
    inside.mkdir(parents=True)
    (folder / "tests").mkdir()
    (inside / "__init__.py").write_text("__all__ = []\\n", encoding="utf-8")
    (inside / "py.typed").touch()
    (folder / "README.md").write_text(f"# {name}\\n", encoding="utf-8")
    settings.write_text(f'''[project]
name = "{name}"
version = "0.1.0"
readme = "README.md"
requires-python = ">={python}"

[build-system]
requires = ["uv_build>=0.14.0,<0.15"]
build-backend = "uv_build"
''', encoding="utf-8")
`)
  ],
  code: [
    C(B('قالب جاهز: `pyproject.toml` لحزمة صغيرة', 'A ready template: `pyproject.toml` for a small package'), `[project]
name = "saudi-phone"
version = "0.1.0"
description = "Clean and check Saudi mobile numbers"
readme = "README.md"
requires-python = ">=3.12"
license = "MIT"
license-files = ["LICENSE"]
authors = [{ name = "Your Name" }]
dependencies = []

[project.scripts]
saudi-phone = "saudi_phone.cli:main"

[project.urls]
Source = "https://github.com/your-name/saudi-phone"

[build-system]
requires = ["uv_build>=0.14.0,<0.15"]
build-backend = "uv_build"

[dependency-groups]
dev = ["pytest>=9", "ruff", "mypy"]

[tool.pytest.ini_options]
testpaths = ["tests"]
filterwarnings = ["error"]`, { show: 1 }),
    C(B('قالب جاهز: أوامر كل يوم', 'A ready template: the commands of each day'), `uv init --lib saudi-phone          # a new package, with the src layout
cd saudi-phone
uv add httpx                       # the package needs it
uv add --dev pytest ruff mypy      # only you need them
uv run pytest                      # not: python -m pytest
uv build                           # makes dist/

# in another project of yours
uv add --editable ../saudi-phone`, { show: 1 })
  ],
  words: [
    W('distribution', 'ما يُثبَّت باسمه من PyPI أو من ملف', 'What is installed by its name, from PyPI or from a file', 'The distribution is saudi-phone, and the import is saudi_phone.'),
    W('src layout', 'أن يكون كود الحزمة داخل مجلد src', 'Keeping the code of the package inside a folder called src', 'With the src layout the tests see only what is installed.'),
    W('build backend', 'الأداة التي تبني الحزمة من مجلدك', 'The tool that builds the package from your folder', 'The build backend is uv_build.'),
    W('editable install', 'تثبيت يقرأ من ملفاتك فتظهر تعديلاتك فوراً', 'An install that reads your own files, so that edits show at once', 'An editable install is one line in a pth file.'),
    W('public interface', 'ما تعد الناس أن يبقى كما هو', 'What you promise people will stay as it is', 'Only two names belong to the public interface.'),
    W('licence', 'ما تسمح للناس أن يفعلوه بكودك', 'What you allow people to do with your code', 'Without a licence nobody may use it.')
  ],
  read: [
    R('uv: building and publishing a package', 'https://docs.astral.sh/uv/guides/package/', 'الدليل الرسمي من المجلد إلى النشر، بأوامر قليلة', 'The official guide from the folder to publishing, in few commands'),
    R('Python Packaging User Guide: writing your pyproject.toml', 'https://packaging.python.org/en/latest/guides/writing-pyproject-toml/', 'كل حقل في `[project]`: معناه، ومتى تحتاج إليه', 'Each field of `[project]`: what it means, and when you need it')
  ],
  challenge: B('خذ دالة نسختها في مشروعين أو أكثر، واجعلها حزمة بـ `uv init --lib`. انقل اختباراتها معها، ثم احذف النسخ من المشروعين، وضع مكانها `uv add --editable`. كم سطراً حذفت؟ وهل كانت النسخ متطابقة فعلاً؟',
    'Take a function that you copied into two projects or more, and make it a package with `uv init --lib`. Move its tests with it, then delete the copies from the projects, and put a `uv add --editable` in their place. How many lines did you delete? And were the copies really the same?'),
  quiz: [
    Q(B('تثبّت حزمة بـ `uv add saudi-phone`. ماذا تكتب لاستعمالها، إن اتبع صاحبها العادة؟', 'You install a package with `uv add saudi-phone`. What do you write to use it, if its owner followed the custom?'), ['`import saudi_phone`', '`import saudi-phone`', '`import "saudi-phone"`', '`import saudi.phone`'], B('الشرطة طرح في بايثون، والنقطة تعني ملفاً داخل حزمة.', 'A hyphen is a minus in Python, and a dot means a file inside of a package.'), 'for text in ("import saudi_phone", "import saudi-phone", "import \\"saudi-phone\\""):\n    try: compile(text, "x", "exec"); print(text); break\n    except SyntaxError: pass'),
    Q(B('الاختبارات تنجح، والحزمة المثبّتة عند زميلك ترفع `ModuleNotFoundError: helpers`. ما أول سؤال؟', 'The tests pass, and the package on your colleague’s computer raises `ModuleNotFoundError: helpers`. What is the first question?'), [B('أين يقع `helpers.py` في المشروع؟', 'Where in the project is `helpers.py`?'), B('أي نسخة من بايثون عند زميلك؟', 'Which Python does your colleague have?'), B('هل رقم نسخة الحزمة قديم؟', 'Is the version number of the package old?'), B('هل ثُبّتت الحزمة بـ pip أم بـ uv؟', 'Was it installed with pip or with uv?')], B('ملف خارج مجلد الحزمة لا يدخل فيها. واختباراتك وجدته لأنها تعمل من مجلد المشروع.', 'A file outside of the package folder does not go into it. Your tests found it because they run from the project folder.')),
    Q(B('حزمتك تحتاج إلى `httpx`. ماذا تكتب في `dependencies`؟', 'Your package needs `httpx`. What do you write into the `dependencies`?'), ['`httpx>=0.28`', '`httpx==0.28.1`', '`httpx`', '`httpx<0.28`'], B('حد أدنى جرّبته. والرقم الدقيق يتعارض مع حزم غيرك، وبلا حد قد تُثبَّت نسخة قديمة لا تعمل.', 'A lower limit that you have tried. The exact number quarrels with other packages, and without a limit somebody may get an old version that does not work.')),
    Q(B('لماذا تنجح الاختبارات بـ `python -m pytest`، وتفشل بـ `pytest`؟', 'Why do the tests pass with `python -m pytest`, and fail with `pytest`?'), [B('الأول يبحث في المجلد الحالي أيضاً', 'The first also looks in the current folder'), B('الثاني لا يقرأ `pyproject.toml` أبداً', 'The second never reads `pyproject.toml`'), B('الأول يثبّت الحزمة قبل أن يبدأ', 'The first installs the package before it starts'), B('الثاني يعمل بنسخة بايثون أخرى دائماً', 'The second always runs another Python version')], B('`-m` تضع المجلد الحالي في أول أماكن البحث، فيُرى ما ليس في الحزمة.', 'The `-m` puts the current folder first in the places to look in, so that files outside of the package are seen.')),
    Q(B('عدّلت دالة في حزمة مثبّتة تثبيتاً قابلاً للتعديل. متى يظهر التعديل؟', 'You edited a function in a package that has an editable install. When does the change show?'), [B('في التشغيل التالي', 'At the next run'), B('بعد `uv build`', 'After an `uv build`'), B('بعد رفع رقم النسخة', 'After a new version number'), B('بعد حذف `.venv`', 'After deleting `.venv`')], B('لا نسخة هناك: بايثون تقرأ ملفاتك أنت. أما ما في pyproject.toml فيحتاج إلى uv sync.', 'There is no copy: Python reads your own files. What is in pyproject.toml, though, needs an uv sync.')),
    Q(B('لا `__all__` في الملف، وفيه `import re` و`def clean()` و`def _parse()`. ماذا تأخذ `import *`؟', 'A file without an `__all__` has `import re`, `def clean()` and `def _parse()`. What does an `import *` take?'), [B('`clean` و`re`', '`clean` and `re`'), B('`clean` فقط', 'Only `clean`'), B('الثلاثة كلها', 'All three of them'), B('`clean` و`_parse`', '`clean` and `_parse`')], B('كل اسم بلا شرطة في أوله، ومنها ما استورده الملف. ولهذا تكتب __all__.', 'Each name without an underscore at the front, with what the file imported. That is why you write an __all__.'), 'space = {}\nexec("import re\\ndef clean(): pass\\ndef _parse(): pass", space)\nprint(" and ".join(sorted(n for n in space if n[0] != "_")))'),
    T(B('أكمل أمر pip الذي يثبّت المشروع الحالي قابلاً للتعديل: `pip install ____ .`', 'Complete the pip command that makes an editable install of this project: `pip install ____ .`'), ['-e', '--editable'], B('والنقطة هي المجلد الحالي. و`uv sync` تفعل ذلك وحدها.', 'The dot is the current folder. An `uv sync` does it by itself.')),
    T(B('ما اسم الملف الفارغ الذي يقول لـ mypy إن في حزمتك أنواعاً؟', 'What is the name of the empty file that tells mypy that your package has types?'), ['py.typed'], B('بجانب `__init__.py`، وتصنعه `uv init --lib` لك.', 'It stands next to `__init__.py`, and `uv init --lib` makes it for you.')),
    O(B('رتّب رحلة دالة من ملف إلى حزمة يستعملها مشروع آخر.', 'Put in order the way of a function from a file to a package that another project uses.'), [B('`uv init --lib`', '`uv init --lib`'), B('انقل الدالة إلى ملف داخل `src`', 'Move the function into a file inside of `src`'), B('افتح لها الباب في `__init__.py`', 'Open the door for it in `__init__.py`'), B('`uv run pytest`', '`uv run pytest`'), B('`uv add --editable` في المشروع الآخر', '`uv add --editable` in the other project')], B('الاختبار قبل أن يعتمد عليها أحد. والنسخ القديمة تُحذف في النهاية.', 'The tests come before anybody depends on it. The old copies are deleted at the end.'))
  ]
};
