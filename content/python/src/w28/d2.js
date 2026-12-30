// Python week 28, day 2 — what is inside of a wheel, the tags in its name, data files (importlib.resources), one source for the version, and what a version number promises.
// Checked 2026-12-30: uv 0.12.1 and Python 3.14.10 here, 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ماذا في الصندوق؟ وماذا يعني رقمه؟', 'What is in the box, and what does its number mean?'),
  goal: B('تبني الحزمة وتفتحها وتفحص ما فيها، وتجرّبها في مكان نظيف، وتعطيها رقماً يفهمه من يعتمد عليها.',
    'You build the package, open it and check what is in it, try it in a clean place, and give it a number that those who depend on it can understand.'),
  learn: [
    L(B('افتح الصندوق: إنه ملف zip', 'Open the box: it is a zip file'),
      B('```\nuv build\n```\n\nفيظهر في `dist/` ملفان:\n\n- **wheel** ‏(`.whl`): جاهز. يُفك في `site-packages`، وانتهى التثبيت.\n- **sdist** ‏(`.tar.gz`): المصدر. منه يُبنى الـ wheel عند من لا يجد واحداً يناسبه. و`uv build` تبني الـ wheel **من الـ sdist**، فتعرف بذلك أن المصدر كامل.\n\nوالـ wheel ليس سراً: ملف zip باسم آخر. فيه مجلد حزمتك، ومعه مجلد `dist-info`:\n\n| الملف | ما فيه |\n|---|---|\n| `METADATA` | الاسم والنسخة والرخصة وما تحتاج إليه |\n| `entry_points.txt` | الأوامر |\n| `RECORD` | كل ملف وبصمته |\n| `WHEEL` | من بناه، ولمن |\n\n**افتحه قبل أن ترسله. كل مرة:**\n\n```\npython -m zipfile -l dist/saudi_phone-0.1.0-py3-none-any.whl\n```\n\nوضعت ملف `.env` في مجلد الحزمة، وبنيت. دخل في الملفين معاً، بلا أي تحذير. ومن يفتح الصندوق يقرأ مفاتيحك.\n\n**ثم جرّبه في مكان نظيف**، بعيداً عن مجلدك:\n\n```\nuv run --isolated --no-project --with dist/saudi_phone-0.1.0-py3-none-any.whl python -c "import saudi_phone"\n```\n\nهذا هو الاختبار الذي يرى ما سيراه الناس.',
        '```\nuv build\n```\n\nTwo files appear in `dist/`:\n\n- **A wheel** (`.whl`): ready. It is unpacked into `site-packages`, and the install is done.\n- **An sdist** (`.tar.gz`): the source. A wheel is built from it for those who find none that fits. And `uv build` makes the wheel **from the sdist**, so you know that the source is complete.\n\nA wheel is no secret: it is a zip file with another name. It holds the folder of your package, and next to it a folder `dist-info`:\n\n| File | What is in it |\n|---|---|\n| `METADATA` | name, version, licence, and what it needs |\n| `entry_points.txt` | the commands |\n| `RECORD` | each file, with its fingerprint |\n| `WHEEL` | who built it, and for whom |\n\n**Open it before you send it. Each time:**\n\n```\npython -m zipfile -l dist/saudi_phone-0.1.0-py3-none-any.whl\n```\n\nI put a file `.env` into the folder of the package, and built it. It went into both files, without any warning. Whoever opens the box reads your keys.\n\n**Then try it in a clean place**, far from your folder:\n\n```\nuv run --isolated --no-project --with dist/saudi_phone-0.1.0-py3-none-any.whl python -c "import saudi_phone"\n```\n\nThis is the test that sees what people will see.'),
      `import sys
import tempfile
import zipfile
from importlib.metadata import distribution
from pathlib import Path

for old in [name for name in sys.modules if name.split(".")[0] == "saudi_phone"]:
    del sys.modules[old]

# A wheel made by hand: nothing but a zip file with the right names in it
path = Path(tempfile.mkdtemp(), "saudi_phone-0.1.0-py3-none-any.whl")
info = "saudi_phone-0.1.0.dist-info/"
with zipfile.ZipFile(path, "w") as wheel:
    wheel.writestr("saudi_phone/__init__.py", "def to_e164(raw):\\n    return '+966' + raw[1:]\\n")
    wheel.writestr("saudi_phone/.env", "API_KEY=do-not-send-me")
    wheel.writestr(info + "METADATA", "Metadata-Version: 2.4\\nName: saudi-phone\\nVersion: 0.1.0\\nLicense-Expression: MIT\\n")
    wheel.writestr(info + "WHEEL", "Wheel-Version: 1.0\\nRoot-Is-Purelib: true\\nTag: py3-none-any\\n")

print("what is in it:")
for name in zipfile.ZipFile(path).namelist():
    print("  ", name, "   <-- !" if name.endswith(".env") else "")

sys.path.insert(0, str(path))                  # Python can even import from it, without unpacking
import saudi_phone
card = distribution("saudi-phone").metadata
print(saudi_phone.to_e164("0551234567"), "from", card["Name"], card["Version"], card["License-Expression"])`,
      B('جرّبت الـ wheel من داخل مجلد المشروع، فنجح. وعند الناس ينقصه ملف: بايثون وجدت الملف الناقص في مجلدك. جرّب دائماً بـ `--isolated --no-project`، ومن مجلد آخر.', 'You tried the wheel from inside of the project folder, and it worked. For other people a file is missing: Python found it in your folder. Always try with `--isolated --no-project`, and from another folder.'), { run: 1 }),
    L(B('اسم الملف يقول لمن هو', 'The name of the file says whom it is for'),
      B('```\nsaudi_phone-0.1.0-py3-none-any.whl\nnumpy-2.4.6-cp314-cp314-win_amd64.whl\n```\n\nبعد الاسم والنسخة ثلاث علامات:\n\n1. **أي بايثون:** `py3` أي بايثون 3، و`cp314` بايثون 3.14 وحدها.\n2. **أي واجهة داخلية:** `none` لا يحتاج إلى شيء، و`cp314` مربوط بهذه النسخة. و`abi3` يعمل مع التي بعدها أيضاً.\n3. **أي جهاز:** `any` كل جهاز، و`win_amd64` ويندوز، و`manylinux_…_x86_64` لينكس، و`macosx_…_arm64` ماك.\n\nحزمة من بايثون فقط: `py3-none-any`، ملف واحد للعالم كله. وهذا حال حزمتك. أما حزمة فيها كود C أو Rust فلها عشرات الملفات.\n\n**ومتى يهمك هذا وأنت لا تكتب C؟** حين يفشل التثبيت. تطلب حزمة في أسبوع صدور بايثون جديدة، فلا يجد pip لها wheel يناسبك. فيأخذ الـ sdist ويحاول أن **يبنيه عندك**، ويظهر جدار أحمر عن مترجم C غير موجود. الحل ليس تثبيت المترجم: افتح صفحة الحزمة، قسم **Download files**، وانظر هل لنسختك ملف. إن لم يكن، فاستعمل بايثون أقدم بنسخة، أو انتظر.\n\nو`--only-binary :all:` مع pip، أو `--no-build` مع uv، يقولان: «لا تبنِ شيئاً عندي». فتفهم الرسالة من أول سطر.',
        '```\nsaudi_phone-0.1.0-py3-none-any.whl\nnumpy-2.4.6-cp314-cp314-win_amd64.whl\n```\n\nAfter the name and the version come three tags:\n\n1. **Which Python:** `py3` is any Python 3, `cp314` is Python 3.14 alone.\n2. **Which inner interface:** `none` needs nothing, `cp314` is tied to that version. An `abi3` works with the later ones too.\n3. **Which machine:** `any` is every machine, `win_amd64` is Windows, `manylinux_…_x86_64` is Linux, `macosx_…_arm64` is a Mac.\n\nA package of Python alone is `py3-none-any`: one file for the whole world. That is your case. A package with C or Rust in it has dozens of files.\n\n**Why does this matter if you do not write C?** Because of the day when an install fails. You ask for a package in the week when a new Python came out, and pip finds no wheel that fits. So it takes the sdist and tries to **build it on your computer**, and you get a red wall about a missing C compiler. The answer is not to install the compiler: open the page of the package, the section **Download files**, and see whether there is a file for your version. If not, use a Python that is one version older, or wait.\n\nAn `--only-binary :all:` with pip, or a `--no-build` with uv, says: “build nothing here”. Then you understand the message from its first line.'),
      `files = [
    "saudi_phone-0.1.0-py3-none-any.whl",
    "numpy-2.4.6-cp314-cp314-win_amd64.whl",
    "numpy-2.4.6-cp313-cp313-manylinux_2_27_x86_64.whl",
    "cryptography-46.0.3-cp311-abi3-win_amd64.whl",
]
mine = {"python": (3, 14), "platform": "win_amd64"}

for file in files:
    name, version, python, abi, platform = file.removesuffix(".whl").split("-")
    wanted = (3, int(python[3:])) if python.startswith("cp") else None      # cp314 -> (3, 14)
    right_python = wanted is None or wanted == mine["python"] or (abi == "abi3" and wanted <= mine["python"])
    right_machine = platform in ("any", mine["platform"])
    print(f"{name:13} {python:6}{abi:6}{platform:24}", "fits" if right_python and right_machine else "does not fit")`,
      B('زميلك أرسل إليك مجلداً من ملفات `.whl` نزّلها على ماك، لخادم Linux بلا إنترنت. نصفها `any` وثُبّت، ونصفها `macosx` ورُفض. نزّل للجهاز الذي ستثبّت عليه: `pip download --platform`.', 'A colleague sent you a folder of `.whl` files that they downloaded on a Mac, for a Linux server without internet. Half of them were `any` and were installed, the other half were `macosx` and were refused. Download for the machine where you will install: `pip download --platform`.'), { run: 1 }),
    L(B('ملفات البيانات تسافر مع الكود', 'Data files travel with the code'),
      B('حزمتك تحتاج إلى قائمة المدن ومفاتيحها: `cities.csv`. وضعته بجانب الكود، وكتبت:\n\n```\nopen("cities.csv")                    # يعمل عندك، ثم لا يعمل أبداً\n```\n\nهذا يبحث في **المجلد الذي يقف فيه من يشغّل البرنامج**، لا بجانب الكود. والصحيح أن تسأل الحزمة عن ملفها:\n\n```\nfrom importlib.resources import files\n\ntext = files("saudi_phone").joinpath("cities.csv").read_text(encoding="utf-8")\n```\n\nيعمل أينما ثُبّتت الحزمة، حتى لو بقيت داخل zip.\n\n**أين تضع الملف؟** داخل `src/saudi_phone/`. مع `uv_build` كل ما في هذا المجلد يدخل في الـ wheel. ومع أدوات أخرى قد تدخل ملفات `.py` وحدها ما لم تطلب غيرها. ولهذا تفتح الصندوق وتنظر.\n\n**وثلاث قواعد:**\n\n- **للقراءة فقط.** لا تكتب داخل حزمة مثبّتة: قد لا تملك الإذن، والتحديث التالي يمحو ما كتبت. ما يكتبه البرنامج مكانه مجلد المستخدم.\n- **صغيرة.** ملف من مئتي ميغابايت لا يوضع في حزمة. نزّله عند أول حاجة، واحفظه.\n- **ليست إعدادات.** ما يختلف من مستخدم إلى آخر يأتي من الخارج.',
        'Your package needs the list of cities with their codes: `cities.csv`. You put it next to the code, and wrote:\n\n```\nopen("cities.csv")                    # works on your computer, and then never again\n```\n\nThis looks in **the folder where the person who runs the program stands**, and not next to the code. The right way is to ask the package for its file:\n\n```\nfrom importlib.resources import files\n\ntext = files("saudi_phone").joinpath("cities.csv").read_text(encoding="utf-8")\n```\n\nIt works wherever the package is installed, even if it stays inside of a zip.\n\n**Where do you put the file?** Inside of `src/saudi_phone/`. With `uv_build`, all that is in this folder goes into the wheel. With other tools it may be only the `.py` files, unless you ask for more. That is why you open the box and look.\n\n**And three rules:**\n\n- **For reading only.** Do not write inside of an installed package: you may not have the right to, and the next update wipes out what you wrote. What the program writes belongs in a folder of the user.\n- **Small.** A file of two hundred megabytes does not go into a package. Download it when it is first needed, and keep it.\n- **No settings.** What differs from one user to the next comes from outside.'),
      `import csv
import os
import sys
import tempfile
from importlib.resources import files
from pathlib import Path

for old in [name for name in sys.modules if name.split(".")[0] == "saudi_phone"]:
    del sys.modules[old]

folder = Path(tempfile.mkdtemp())
(folder / "saudi_phone").mkdir()
(folder / "saudi_phone" / "__init__.py").write_text("")
(folder / "saudi_phone" / "cities.csv").write_text("code,city\\n011,Riyadh\\n012,Jeddah\\n013,Dammam\\n", encoding="utf-8")
sys.path.insert(0, str(folder))

start = os.getcwd()
for place in (folder / "saudi_phone", Path(tempfile.mkdtemp())):
    os.chdir(place)                               # somebody runs the program from here
    print("standing in", "the package folder" if place.name == "saudi_phone" else "another folder")
    try:
        print("   open():             ", len(open("cities.csv", encoding="utf-8").readlines()), "lines")
    except FileNotFoundError as error:
        print("   open():             ", type(error).__name__)
    text = files("saudi_phone").joinpath("cities.csv").read_text(encoding="utf-8")
    print("   importlib.resources:", {row["code"]: row["city"] for row in csv.DictReader(text.splitlines())}["013"])
os.chdir(start)`,
      B('كتبت `Path(__file__).parent / "cities.csv"`. يعمل في أغلب الأحوال، وستراه كثيراً. لكنه يفشل حين تعمل الحزمة من ملف zip، و`files()` تعمل في الحالتين.', 'You wrote `Path(__file__).parent / "cities.csv"`. It works most of the time, and you will see it a lot. But it fails when the package runs from a zip file, and `files()` works in both cases.'), { run: 1 }),
    L(B('رقم النسخة في مكان واحد', 'The version number, in one place'),
      B('رقم النسخة مكتوب في `pyproject.toml`، وفي `__init__.py`، وفي README. سترفعه يوماً في اثنين منها.\n\nاكتبه في `pyproject.toml` وحده، واقرأه من البطاقة المثبّتة:\n\n```\nfrom importlib.metadata import version\n\n__version__ = version("saudi-phone")       # اسم التوزيع، بالشرطة\n```\n\nأو لا تكتب `__version__` أصلاً: من أراد الرقم سأل `version("saudi-phone")` بنفسه، وهذه تعمل مع كل حزمة.\n\n**ولرفعه** لا تفتح الملف:\n\n```\nuv version                          # saudi-phone 0.1.0\nuv version --bump patch             # 0.1.1\nuv version --bump minor             # 0.2.0\nuv version --bump minor --dry-run   # أرني فقط\n```\n\n**`PackageNotFoundError`؟** الحزمة غير مثبّتة: شغّلت الملف من مجلده مباشرة. `uv sync` ثم `uv run`.\n\n**والبطاقة مفيدة خارج حزمتك أيضاً.** برنامج على خادم يكتب عند بدئه نسخته، ونسخ أهم ما يعتمد عليه. فإذا جاءك «لا يعمل»، فأول سطر في السجل يجيب عن أول سؤال ستسأله.',
        'The version number stands in `pyproject.toml`, in `__init__.py`, and in the README. One day you will raise it in two of them.\n\nWrite it only in `pyproject.toml`, and read it from the card that was installed:\n\n```\nfrom importlib.metadata import version\n\n__version__ = version("saudi-phone")       # the distribution name, with the hyphen\n```\n\nOr write no `__version__` at all: whoever wants the number can ask `version("saudi-phone")`, which works with every package.\n\n**To raise it**, do not open the file:\n\n```\nuv version                          # saudi-phone 0.1.0\nuv version --bump patch             # 0.1.1\nuv version --bump minor             # 0.2.0\nuv version --bump minor --dry-run   # only show me\n```\n\n**A `PackageNotFoundError`?** The package is not installed: you ran the file straight from its folder. Do an `uv sync`, and then an `uv run`.\n\n**The card is useful outside of your package too.** A program on a server writes its version when it starts, with the versions of the most important things that it depends on. When somebody says “it does not work”, the first line of the log answers the first question that you would ask.'),
      `import platform
from importlib.metadata import PackageNotFoundError, version

def version_line(*names):
    """The first line of a log: what is running here?"""
    parts = [f"Python {platform.python_version()}"]
    for name in names:
        try:
            parts.append(f"{name} {version(name)}")
        except PackageNotFoundError:
            parts.append(f"{name}: not installed")
    return ", ".join(parts)

line = version_line("saudi-phone-of-nobody")
print(line.split(",")[1].strip())
print(line.startswith("Python 3."))`,
      B('كتبت `version("saudi_phone_tools")` والتوزيع اسمه `saudi-phone`. الخطأ `PackageNotFoundError`، والحزمة أمامك مثبّتة. تُسأل البطاقة باسم التوزيع، لا باسم المجلد الذي تستورده.', 'You wrote `version("saudi_phone_tools")`, and the distribution is called `saudi-phone`. You get a `PackageNotFoundError`, with the package installed in front of you. The card is asked for by the distribution name, and not by the name of the folder that you import.'), { run: 1 }),
    L(B('الرقم وعد: كبير، صغير، إصلاح', 'The number is a promise: major, minor, patch'),
      B('من يستعمل حزمتك يرى نسخة جديدة ويسأل سؤالاً واحداً: **هل أحدّث وأنا مطمئن؟** الرقم يجيبه:\n\n| `2.4.1` | يزيد حين | ومن يستعملك |\n|---|---|---|\n| `1` الإصلاح (patch) | أصلحت خطأ | يحدّث الآن |\n| `4` الصغير (minor) | أضفت شيئاً، والقديم كما هو | يحدّث هذا الأسبوع |\n| `2` الكبير (major) | كسرت شيئاً كان يعمل | يقرأ أولاً |\n\nهذا هو **Semantic Versioning**. وحين تزيد خانة يعود ما بعدها إلى الصفر.\n\n**و`0.x`؟** تعني «ما زلت أغيّر رأيي». وفيها يُفهم أن الرقم الأوسط قد يكسر. ولا تبق فيها أعواماً: إن كان الناس يعتمدون عليك فهي `1.0`.\n\n**أرقام، لا كسور ولا نصوص.** `1.10` بعد `1.9`. ومقارنتها نصوصاً تعطي العكس.\n\n**ونسخ التجربة:** `1.10.0rc1` تأتي **قبل** `1.10.0`. ولا يثبّتها pip ولا uv لمن لم يطلبها، فهي مكان آمن لتقول «جرّبوا قبل الإصدار».\n\n**ومن الجهة الأخرى**، حين تعتمد أنت على غيرك: `httpx>=0.28,<1` تعني: «ثق بهم حتى الرقم الكبير التالي». ومن لا يلتزم بالنظام لا يحميك منه حد: ولهذا عندك `uv.lock` واختبارات.',
        'Those who use your package see a new version, and ask one question: **can I update with an easy mind?** The number answers:\n\n| `2.4.1` | It goes up when | Those who use you |\n|---|---|---|\n| `1`, the patch | you corrected a mistake | update now |\n| `4`, the minor | you added something, and the old is as it was | update this week |\n| `2`, the major | you broke something that worked | read first |\n\nThis is **Semantic Versioning**. When one place goes up, those after it return to zero.\n\n**And `0.x`?** It means “I am still changing my mind”. There, people understand that the middle number may break things. Do not stay in it for years: if people depend on you, it is a `1.0`.\n\n**Numbers, and no fractions or texts.** `1.10` comes after `1.9`. Compared as texts, it is the other way round.\n\n**Versions to try:** `1.10.0rc1` comes **before** `1.10.0`. Neither pip nor uv installs it for those who did not ask for it, so it is a safe place to say “please try this before the release”.\n\n**And from the other side**, when you depend on somebody: `httpx>=0.28,<1` says “trust them until the next major number”. No limit protects you from those who do not keep to the system: for that you have the `uv.lock`, and tests.'),
      `import re

def key(version):
    """Enough for 1.2.3 and 1.2.3rc1. For all of the rules: packaging.version.Version"""
    major, minor, patch, kind, number = re.fullmatch(r"(\\d+)\\.(\\d+)\\.(\\d+)(?:(a|b|rc)(\\d+))?", version).groups()
    return int(major), int(minor), int(patch), kind or "z", int(number or 0)

versions = ["1.9.3", "1.10.0", "1.10.0rc1", "1.2.0", "1.10.0b2"]
print("as texts:   ", sorted(versions))
print("as versions:", sorted(versions, key=key))

changes = {
    "1.4.3": "to_e164 no longer fails for a number with a space at the end",
    "1.5.0": "new: is_mobile()",
    "2.0.0": "to_e164 raises InvalidNumber, where it returned None before",
}
now = (1, 4, 2)
for version, what in changes.items():
    major, minor, _ = key(version)[:3]
    kind = "major" if major > now[0] else "minor" if minor > now[1] else "patch"
    print(f"{version} {kind}: {what}")`,
      B('«إصلاح صغير»: صارت الدالة ترفع خطأ حيث كانت تعيد `None`. نشرته `1.4.3`. في الليلة نفسها توقفت برامج كل من كتب `if number is None`. السلوك وعد أيضاً، لا الأسماء وحدها.', 'A “small correction”: the function now raises an error where it returned `None`. You published it as `1.4.3`. That same night the programs of all those who wrote `if number is None` stopped. Behaviour is a promise too, and not only the names.'), { run: 1 })
  ],
  practice: [
    P('شغّل `uv build` على حزمتك، ثم `python -m zipfile -l` على الـ wheel. هل فيه شيء لم تتوقعه؟ وهل ينقصه شيء؟', 'Run `uv build` for your package, and then `python -m zipfile -l` for the wheel. Is there something in it that you did not expect? Is something missing?', 'مجلدان: حزمتك، و`dist-info`. ولا `tests` ولا `.env`.', 'Two folders: your package, and the `dist-info`. No `tests` and no `.env`.'),
    P('غيّر اسم نسخة من الـ wheel إلى `.zip`، وافتحها بالضغط مرتين. اقرأ `METADATA`.', 'Rename a copy of the wheel to `.zip`, and open it with a double click. Read the `METADATA`.', 'كل ما كتبته في `[project]`، ثم README كاملاً بعده.', 'All that you wrote in `[project]`, and then the whole README after it.'),
    P('افتح صفحة numpy على PyPI، ثم **Download files**. كم ملفاً لنسخة واحدة؟ أيها لجهازك؟', 'Open the page of numpy on PyPI, and then **Download files**. How many files are there for one version? Which one is for your machine?', 'عشرات. ولك واحد: نسخة بايثون عندك مع نظامك.', 'Dozens. Yours is one: your version of Python, with your system.'),
    P('شغّل `uv version --bump minor --bump beta --dry-run`. ماذا تصير `0.1.0`؟', 'Run `uv version --bump minor --bump beta --dry-run`. What does `0.1.0` become?', '`0.2.0b1`: أول نسخة تجربة من التالية.', '`0.2.0b1`: the first version to try of the next one.'),
    P('ضع ملفاً صغيراً في مجلد الحزمة، واقرأه بـ `files()`، ثم ابنِ وجرّب من مجلد آخر بـ `uv run --isolated --no-project --with`.', 'Put a small file into the folder of the package, read it with `files()`, then build it and try it from another folder with `uv run --isolated --no-project --with`.', 'يُقرأ من هناك أيضاً. ومع `open()` تحصل على `FileNotFoundError`.', 'It is read there as well. With an `open()` you get a `FileNotFoundError`.'),
    P('اختر مكتبة تستعملها كل يوم، وافتح سجل تغييراتها. ابحث عن رقم كبير تغيّر: ما الذي كُسر؟', 'Choose a library that you use each day, and open its changelog. Look for a change of the major number: what was broken?', 'غالباً أسماء حُذفت بعد أن حُذّر منها قبل عام.', 'Mostly names that were removed, after a warning a year before.')
  ],
  drills: [
    D(B('اكتب `wheel_info(file)`: من اسم ملف wheel تعيد `{"name", "version", "python", "abi", "platform"}`. قد يأتي بعد النسخة رقم بناء (`-1-`) فتجاهله. وغير ذلك (ليس `.whl`، أو عدد أجزاء خاطئ) يرفع `ValueError`.', 'Write `wheel_info(file)`: from the name of a wheel file it returns `{"name", "version", "python", "abi", "platform"}`. After the version there may be a build number (`-1-`), which you leave out. Anything else (not a `.whl`, or a wrong number of parts) raises a `ValueError`.'),
      `def wheel_info(file):
    parts = file.split("-")
    return dict(zip(("name", "version", "python", "abi", "platform"), parts))
`,
      { test: `assert wheel_info("saudi_phone-0.1.0-py3-none-any.whl") == {"name": "saudi_phone", "version": "0.1.0", "python": "py3", "abi": "none", "platform": "any"}
assert wheel_info("numpy-2.4.6-1-cp314-cp314-win_amd64.whl") == {"name": "numpy", "version": "2.4.6", "python": "cp314", "abi": "cp314", "platform": "win_amd64"}
for bad in ("saudi_phone-0.1.0.tar.gz", "saudi-phone-0.1.0-extra-py3-none-any.whl", "a-1.0-py3-none.whl", "py3-none-any.whl"):
    try:
        wheel_info(bad)
    except ValueError:
        pass
    else:
        assert False, bad` },
      [B('الأجزاء خمسة أو ستة. والثلاثة الأخيرة من النهاية: `parts[-3:]`.', 'There are five parts, or six. The last three come from the end: `parts[-3:]`.'), B('`saudi-phone` بشرطة تجعل الأجزاء سبعة: لهذا يُكتب الاسم بشرطة سفلية.', 'A `saudi-phone` with a hyphen makes seven parts: that is why the name is written with an underscore.')],
      `def wheel_info(file):
    parts = file.removesuffix(".whl").split("-")
    if not file.endswith(".whl") or len(parts) not in (5, 6):
        raise ValueError(f"not the name of a wheel: {file}")
    python, abi, platform = parts[-3:]
    return {"name": parts[0], "version": parts[1], "python": python, "abi": abi, "platform": platform}
`),
    D(B('اكتب `fits(tags, python, platform)`: ‏`tags` مثل `"cp311-abi3-win_amd64"`، و`python` مثل `(3, 14)`. صحيح إن كان الجهاز مناسباً (`any` أو هو نفسه) وبايثون مناسبة: `py3` كلها، و`cp314` هي وحدها، ومع `abi3` هي وما بعدها. وقد تحمل العلامة أكثر من قيمة بنقطة بينها: `py2.py3`، و`manylinux_2_17_x86_64.manylinux2014_x86_64`.', 'Write `fits(tags, python, platform)`: `tags` is like `"cp311-abi3-win_amd64"`, and `python` like `(3, 14)`. It is true if the machine fits (`any`, or the same one) and Python fits: `py3` is all of them, `cp314` is that one alone, and with `abi3` it is that one and the later ones. A tag may hold more than one value, with a dot between them: `py2.py3`, or `manylinux_2_17_x86_64.manylinux2014_x86_64`.'),
      `def fits(tags, python, platform):
    wanted, abi, machine = tags.split("-")
    return machine in ("any", platform) and wanted == f"cp3{python[1]}"
`,
      { test: `win, linux = "win_amd64", "manylinux2014_x86_64"
assert fits("py3-none-any", (3, 14), win)
assert fits("py2.py3-none-any", (3, 9), linux)
assert not fits("py2-none-any", (3, 9), linux)
assert fits("cp314-cp314-win_amd64", (3, 14), win) and not fits("cp314-cp314-win_amd64", (3, 13), win)
assert not fits("cp314-cp314-win_amd64", (3, 14), linux)
assert fits("cp311-abi3-win_amd64", (3, 14), win) and fits("cp311-abi3-win_amd64", (3, 11), win)
assert not fits("cp311-abi3-win_amd64", (3, 10), win)
assert not fits("cp39-cp39-win_amd64", (3, 10), win) and fits("cp39-abi3-win_amd64", (3, 10), win), "3.10 comes after 3.9"
assert fits("cp312-cp312-manylinux_2_17_x86_64.manylinux2014_x86_64", (3, 12), linux)
assert fits("py3-none-win_amd64", (3, 12), win) and not fits("py3-none-win_amd64", (3, 12), linux)` },
      [B('`"cp310"[3:]` هو `"10"`: حوّله إلى عدد قبل المقارنة.', '`"cp310"[3:]` is `"10"`: turn it into a number before you compare.'), B('`any(... for tag in wanted.split("."))`', '`any(... for tag in wanted.split("."))`')],
      `def fits(tags, python, platform):
    wanted, abi, machine = tags.split("-")
    if not {"any", platform} & set(machine.split(".")):
        return False

    def good(tag):
        if tag == "py3":
            return True
        if not tag.startswith("cp3"):
            return False
        minor = int(tag[3:])
        return minor == python[1] or (abi == "abi3" and minor <= python[1])

    return any(good(tag) for tag in wanted.split("."))
`),
    D(B('اكتب `suspects(path)`: تفتح wheel وتعيد، مرتبةً، أسماء ما لا يجب أن يكون فيه: ملف اسمه `.env` أو يبدأ بـ `.env.`، أو ينتهي بـ `.pem` أو `.key` أو `.pyc` أو `.log`، أو أي شيء داخل مجلد اسمه `tests` أو `__pycache__` في أي مستوى.', 'Write `suspects(path)`: it opens a wheel, and returns, sorted, the names of what should not be in it: a file called `.env`, or that begins with `.env.`, or ends in `.pem`, `.key`, `.pyc` or `.log`, or anything inside of a folder called `tests` or `__pycache__`, at any level.'),
      `import zipfile

def suspects(path):
    with zipfile.ZipFile(path) as wheel:
        return [name for name in wheel.namelist() if ".env" in name]
`,
      { test: `import io
def wheel(*names):
    box = io.BytesIO()
    with zipfile.ZipFile(box, "w") as file:
        for name in names:
            file.writestr(name, "x")
    return box
good = ["a/__init__.py", "a/environment.py", "a/keyboard.key.py", "a/latest.py", "a/tests.py", "a/.environment", "a-1.dist-info/METADATA"]
assert suspects(wheel(*good)) == [], suspects(wheel(*good))
bad = ["tests/__init__.py", "a/tests/test_x.py", "a/.env", "a/.env.local", "a/server.pem", "a/id.key", "a/__pycache__/b.cpython-314.pyc", "a/run.log"]
assert suspects(wheel(*good, *bad)) == sorted(bad), suspects(wheel(*good, *bad))` },
      [B('`*folders, file = name.split("/")`', '`*folders, file = name.split("/")`'), B('`file.endswith((".pem", ".key"))` تقبل أكثر من نهاية.', '`file.endswith((".pem", ".key"))` takes more than one ending.')],
      `import zipfile

def suspects(path):
    found = []
    with zipfile.ZipFile(path) as wheel:
        for name in wheel.namelist():
            *folders, file = name.split("/")
            if (file == ".env" or file.startswith(".env.") or file.endswith((".pem", ".key", ".pyc", ".log"))
                    or {"tests", "__pycache__"} & set(folders)):
                found.append(name)
    return sorted(found)
`),
    D(B('اكتب `next_version(version, changes)`: ‏`changes` قائمة من `"fix"` و`"feature"` و`"breaking"`. أعد النسخة التالية بحسب أكبر تغيير. وفي `0.x` ترفع `"breaking"` الرقم الأوسط فقط. وقائمة فارغة ترفع `ValueError`: لا إصدار بلا تغيير.', 'Write `next_version(version, changes)`: `changes` is a list of `"fix"`, `"feature"` and `"breaking"`. Return the next version, by the largest change. In a `0.x`, a `"breaking"` raises only the middle number. An empty list raises a `ValueError`: no release without a change.'),
      `def next_version(version, changes):
    major, minor, patch = map(int, version.split("."))
    return f"{major}.{minor}.{patch + 1}"
`,
      { test: `for version, changes, right in [("1.4.2", ["fix"], "1.4.3"), ("1.4.2", ["fix", "feature", "fix"], "1.5.0"), ("1.4.2", ["breaking", "fix"], "2.0.0"),
                                ("0.3.1", ["breaking"], "0.4.0"), ("0.3.1", ["feature"], "0.4.0"), ("0.3.9", ["fix"], "0.3.10"), ("9.9.9", ["breaking"], "10.0.0")]:
    assert next_version(version, changes) == right, f"{version} {changes}: {next_version(version, changes)}"
for bad in ([], ["typo"], ["fix", "typo"]):
    try:
        next_version("1.0.0", bad)
    except ValueError:
        pass
    else:
        assert False, bad` },
      [B('كلمة لا تعرفها خطأ أيضاً: `set(changes) - {...}`.', 'A word that you do not know is an error too: `set(changes) - {...}`.'), B('ابدأ بالأكبر: `if "breaking" in changes`.', 'Begin with the largest: `if "breaking" in changes`.')],
      `def next_version(version, changes):
    if not changes or set(changes) - {"fix", "feature", "breaking"}:
        raise ValueError(f"cannot decide: {changes}")
    major, minor, patch = map(int, version.split("."))
    if "breaking" in changes and major > 0:
        return f"{major + 1}.0.0"
    if "breaking" in changes or "feature" in changes:
        return f"{major}.{minor + 1}.0"
    return f"{major}.{minor}.{patch + 1}"
`),
    D(B('اكتب `best(versions, below=None, pre=False)`: أي نسخة يختارها المثبّت؟ أحدثها، كأرقام. ‏`below="2.0.0"` يستثني 2.0.0 وما بعدها. ونسخ التجربة (`a` و`b` و`rc` مع رقم) لا تُختار إلا إن كان `pre` صحيحاً، أو لم يكن غيرها. ولا شيء مناسب؟ `None`.', 'Write `best(versions, below=None, pre=False)`: which version does the installer choose? The newest, as numbers. A `below="2.0.0"` leaves out 2.0.0 and all after it. Versions to try (`a`, `b` or `rc` with a number) are chosen only if `pre` is true, or if there is nothing else. Nothing fits? `None`.'),
      `def best(versions, below=None, pre=False):
    return max(versions)
`,
      { test: `all_of_them = ["1.9.0", "1.10.0", "2.0.0rc1", "1.10.1b2", "2.0.0", "2.1.0a1"]
assert best(all_of_them) == "2.0.0"
assert best(all_of_them, below="2.0.0") == "1.10.0"
assert best(all_of_them, pre=True) == "2.1.0a1"
assert best(all_of_them, below="1.10.0") == "1.9.0"
assert best(["1.0.0a9", "1.0.0rc1", "1.0.0b10"]) == "1.0.0rc1", "nothing but versions to try"
assert best(["1.0.0b9", "1.0.0b10"]) == "1.0.0b10"
assert best(["2.0.0"], below="2.0.0") is None and best([]) is None` },
      [B('مفتاح للترتيب: ثلاثة أعداد، ثم النوع، ثم رقمه. والنسخة النهائية نوعها «أكبر» من `rc`.', 'A key for the order: three numbers, then the kind, then its number. The kind of a final version is “greater” than `rc`.'), B('`finals = [...] ; candidates = finals or versions`', '`finals = [...] ; candidates = finals or versions`')],
      `import re

def _key(version):
    *numbers, kind, count = re.fullmatch(r"(\\d+)\\.(\\d+)\\.(\\d+)(?:(a|b|rc)(\\d+))?", version).groups()
    return *map(int, numbers), kind or "z", int(count or 0)

def best(versions, below=None, pre=False):
    fitting = [version for version in versions if below is None or _key(version)[:3] < _key(below)[:3]]
    finals = [version for version in fitting if _key(version)[3] == "z"]
    candidates = fitting if pre else finals or fitting
    return max(candidates, key=_key, default=None)
`)
  ],
  code: [
    C(B('قالب جاهز: افحص الصندوق قبل أن ترسله', 'A ready template: check the box before you send it'), `"""python check_wheel.py dist/*.whl"""
import sys
import zipfile
from pathlib import Path

BAD_ENDINGS = (".pem", ".key", ".pyc", ".log", ".db")

def problems(path):
    with zipfile.ZipFile(path) as wheel:
        names = wheel.namelist()
        for item in wheel.infolist():
            *folders, file = item.filename.split("/")
            if file.startswith(".env") or file.endswith(BAD_ENDINGS) or "tests" in folders:
                yield f"should not be here: {item.filename}"
            if item.file_size > 1_000_000:
                yield f"large: {item.filename}, {item.file_size / 1e6:.1f} MB"
    if not any(name.endswith("/py.typed") for name in names):
        yield "no py.typed: the types are not used by others"
    if not any("/licenses/" in name for name in names):
        yield "no licence file"

def main(paths):
    found = [(Path(path).name, problem) for path in paths for problem in problems(path)]
    for name, problem in found:
        print(f"{name}: {problem}")
    return 1 if found else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))`, { show: 1 }),
    C(B('قالب جاهز: قراءة ملف من داخل الحزمة، مرة واحدة', 'A ready template: read a file from inside of the package, once'), `import csv
from functools import cache
from importlib.resources import files

@cache
def cities() -> dict[str, str]:
    """011 -> Riyadh, from cities.csv next to this file"""
    text = files(__package__).joinpath("cities.csv").read_text(encoding="utf-8")
    return {row["code"]: row["city"] for row in csv.DictReader(text.splitlines())}`, { show: 1 })
  ],
  words: [
    W('wheel', 'حزمة جاهزة للتثبيت، وهي ملف zip', 'A package that is ready to install; it is a zip file', 'Open the wheel before you send it.'),
    W('sdist', 'مصدر الحزمة، يُبنى منه الـ wheel', 'The source of a package, from which a wheel is built', 'Without a fitting wheel, pip takes the sdist.'),
    W('package data', 'ملفات غير بايثون تسافر مع الحزمة', 'Files other than Python that travel with a package', 'The list of cities is package data.'),
    W('minor release', 'نسخة تضيف شيئاً ولا تكسر القديم', 'A version that adds something and breaks nothing', 'A new function goes into a minor release.'),
    W('pre-release', 'نسخة للتجربة قبل الإصدار', 'A version to try, before the release', 'A pre-release is only installed if you ask for it.'),
    W('to unpack', 'أخرج ما في الملف المضغوط', 'To take out what is in a compressed file', 'To install a wheel is to unpack it.')
  ],
  read: [
    R('importlib.resources', 'https://docs.python.org/3/library/importlib.resources.html', '`files()` و`as_file()`: كيف تقرأ ملفاً يسافر مع كودك', '`files()` and `as_file()`: how to read a file that travels with your code'),
    R('Semantic Versioning', 'https://semver.org/', 'القواعد نفسها، قصيرة، مع أسئلة وأجوبة في آخرها. متاحة بالعربية أيضاً', 'The rules themselves, short, with questions and answers at the end')
  ],
  challenge: B('ابنِ حزمتك مرتين متتاليتين دون تغيير، وقارن بصمة الملفين (`sha256sum` أو `Get-FileHash`). متطابقتان؟ غيّر الآن مسافة واحدة في تعليق، وابنِ ثانية. ثم قل: كيف يعرف من ينزّل حزمة أنها هي التي نُشرت، ولم يبدلها أحد في الطريق؟',
    'Build your package twice in a row without a change, and compare the fingerprints of the two files (`sha256sum`, or `Get-FileHash`). Are they the same? Now change a single space in a comment, and build it again. Then say: how does somebody who downloads a package know that it is the one that was published, and that nobody changed it on the way?'),
  quiz: [
    Q(B('ما الـ wheel في حقيقته؟', 'What is a wheel, really?'), [B('ملف zip باسم آخر', 'A zip file with another name'), B('برنامج تثبيت ينفذ خطوات', 'An installer that carries out steps'), B('كود بايثون بعد ترجمته', 'Python code after it was compiled'), B('مجلد مضغوط فيه المصدر والاختبارات', 'The source and tests, compressed')], B('يُفك في site-packages. ولهذا التثبيت سريع، ولا يشغّل كود الحزمة.', 'It is unpacked into site-packages. That is why the install is fast, and runs no code of the package.')),
    Q(B('وضعت `.env` داخل `src/saudi_phone/` ثم بنيت. ماذا يحدث؟', 'You put a `.env` into `src/saudi_phone/`, and built it. What happens?'), [B('يدخل في الحزمة بلا تحذير', 'It goes into the package, without a warning'), B('يرفض البناء ويذكر اسم الملف', 'The build refuses, and names the file'), B('يُتجاهل، لأن اسمه يبدأ بنقطة', 'It is left out, as its name begins with a dot'), B('يدخل في المصدر دون الـ wheel', 'It goes into the source, and not into the wheel')], B('جرّبتها مع uv_build. افتح الصندوق كل مرة، واجعل الفحص يفعل ذلك عنك.', 'I tried it with uv_build. Open the box each time, and let a check do it for you.')),
    Q(B('أي ملف يناسب بايثون 3.14 على ويندوز؟', 'Which file fits Python 3.14 on Windows?'), ['`x-1.0-cp311-abi3-win_amd64.whl`', '`x-1.0-cp313-cp313-win_amd64.whl`', '`x-1.0-cp314-cp314-macosx_11_0_arm64.whl`', '`x-1.0-py2-none-any.whl`'], B('abi3 يعمل مع النسخة المكتوبة وما بعدها. والباقي لبايثون أخرى أو لجهاز آخر.', 'An abi3 works with the version that is written and all later ones. The others are for another Python, or another machine.')),
    Q(B('`open("cities.csv")` داخل حزمتك. أين تبحث بايثون عن الملف؟', 'There is an `open("cities.csv")` in your package. Where does Python look for the file?'), [B('في مجلد من يشغّل البرنامج', 'In the folder of whoever runs it'), B('بجانب ملف الكود الذي فيه السطر', 'Next to the code file with that line'), B('في `site-packages` ثم في غيرها', 'In `site-packages`, and then elsewhere'), B('في كل مكان من `sys.path`', 'In each of the places in `sys.path`')], B('المسار النسبي يبدأ من المجلد الحالي. لملفات الحزمة: importlib.resources.files.', 'A relative path starts from the current folder. For the files of a package: importlib.resources.files.')),
    Q(B('كانت `to_e164` تعيد `None` لرقم خاطئ، وصارت ترفع خطأ. النسخة `1.4.2`. ما التالية؟', '`to_e164` returned `None` for a wrong number, and now it raises an error. The version is `1.4.2`. What is the next?'), ['`2.0.0`', '`1.4.3`', '`1.5.0`', '`1.4.2.1`'], B('من كتب if number is None سيتوقف برنامجه. هذا كسر، ولو كان السلوك الجديد أفضل.', 'The program of whoever wrote if number is None will stop. That is a break, even if the new behaviour is better.')),
    Q(B('على PyPI: `1.9.0` و`1.10.0` و`2.0.0rc1`. ماذا تعطي `pip install x`؟', 'PyPI has `1.9.0`, `1.10.0` and `2.0.0rc1`. What does `pip install x` give?'), ['`1.10.0`', '`2.0.0rc1`', '`1.9.0`', B('الثلاثة، وتسأل', 'All three, and it asks')], B('10 أكبر من 9، ونسخة التجربة لا تُثبَّت لمن لم يطلبها.', '10 is greater than 9, and a version to try is not installed for those who did not ask for it.'), 'v = ["1.9.0", "1.10.0", "2.0.0rc1"]\nprint(max((x for x in v if "rc" not in x), key=lambda x: tuple(map(int, x.split(".")))))'),
    T(B('أي وحدة في بايثون تقرأ منها نسخة حزمة مثبّتة؟ ‏`from ____ import version`', 'From which module do you read the version of an installed package? `from ____ import version`'), ['importlib.metadata'], B('تُسأل باسم التوزيع: version("saudi-phone").', 'It is asked by the distribution name: version("saudi-phone").')),
    T(B('النسخة الآن `0.9.4`، وأضفت ميزة ولم تكسر شيئاً. اكتب النسخة التالية.', 'The version is `0.9.4`, and you added a feature without breaking anything. Write the next version.'), ['0.10.0'], B('كل خانة عدد مستقل: بعد 9 تأتي 10. والإصلاح يعود إلى الصفر.', 'Each place is a number of its own: after 9 comes 10. The patch returns to zero.')),
    O(B('رتّب ما تفعله بين آخر تعديل وإرسال الملف إلى زميل.', 'Put in order what you do between the last edit and sending the file to a colleague.'), [B('`uv run pytest`', '`uv run pytest`'), B('`uv version --bump minor`', '`uv version --bump minor`'), B('`uv build`', '`uv build`'), B('افتح الـ wheel واقرأ ما فيه', 'Open the wheel, and read what is in it'), B('جرّبه في بيئة نظيفة', 'Try it in a clean environment')], B('رفع الرقم قبل البناء، وإلا حمل الصندوق رقماً قديماً. والتجربة على الملف نفسه الذي سترسله.', 'Raise the number before the build, or the box carries an old one. And try the very file that you will send.'))
  ]
};
