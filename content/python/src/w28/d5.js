// Python week 28, day 5 — living with users: what breaks them, warnings.deprecated and stacklevel, moved names (__getattr__), a CI matrix, a changelog, and the first report of a mistake.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page; the supported versions are those of devguide.python.org on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بعد النشر: ناس يعتمدون عليك', 'After the release: people depend on you'),
  goal: B('تطوّر حزمتك دون أن تكسر عمل أحد: تعرف ما يكسر، وتحذّر قبل أن تحذف، وتختبر على ما تعد به، وتكتب ما تغيّر.',
    'You develop your package without breaking anybody’s work: you know what breaks things, warn before you remove, test on what you promise, and write down what changed.'),
  learn: [
    L(B('ما الذي يكسر عمل غيرك؟', 'What breaks the work of others?'),
      B('أصلحت دالة وأنت مرتاح: اختباراتك كلها خضراء. لكن اختباراتك تقول ما تفعله **أنت** بالحزمة. وهذا ما يكسر الناس، من الواضح إلى الخفي:\n\n| التغيير | يكسر؟ |\n|---|---|\n| حذف اسم أو تغييره | نعم |\n| متغير جديد **بلا** قيمة افتراضية | نعم |\n| متغير جديد بقيمة افتراضية، في الآخر | لا |\n| تغيير اسم متغير | نعم، لمن كتبه بالاسم |\n| تغيير ترتيب المتغيرات | نعم، وبلا خطأ أحياناً |\n| قيمة افتراضية أخرى | نعم، بصمت |\n| خطأ مكان `None` | نعم |\n| نوع خطأ آخر | نعم، لمن يمسك القديم |\n| أسرع، والناتج نفسه | لا |\n\nوالصامت أخطرها: من ترتيبه `transfer(source, target)` صار `transfer(target, source)` لن يرى خطأً. سيرى المال في الحساب الخطأ.\n\n**وتستطيع أن تجعل الكسر أصعب من البداية:**\n\n```\ndef report(rows, *, title="", limit=100):\n```\n\nما بعد النجمة لا يُكتب إلا **بالاسم**. فتضيف وتعيد الترتيب متى شئت. وما قبل `/` لا يُكتب إلا **بمكانه**، فتغيّر اسمه متى شئت.\n\nوهناك قاعدة يتعلمها كل من نشر شيئاً: **كل سلوك يراه الناس سيعتمد عليه أحدهم**، حتى الخطأ. لذلك اسأل قبل كل تغيير: من سيُفاجأ؟',
        'You corrected a function with an easy mind: all of your tests are green. But your tests say what **you** do with the package. This is what breaks people, from the plain to the hidden:\n\n| The change | Does it break? |\n|---|---|\n| a name removed, or changed | yes |\n| a new parameter **without** a default | yes |\n| a new parameter with a default, at the end | no |\n| another name for a parameter | yes, for those who wrote it by name |\n| another order of the parameters | yes, sometimes without an error |\n| another default | yes, in silence |\n| an error in place of a `None` | yes |\n| another kind of error | yes, for those who catch the old one |\n| faster, with the same result | no |\n\nThe silent ones are the most dangerous: when `transfer(source, target)` becomes `transfer(target, source)`, nobody sees an error. They see the money in the wrong account.\n\n**You can make it harder to break things from the beginning:**\n\n```\ndef report(rows, *, title="", limit=100):\n```\n\nWhat comes after the star can only be written **by name**. So you add and reorder whenever you like. What comes before a `/` can only be written **by its place**, so you can change its name whenever you like.\n\nThere is a rule that all who publish something learn: **whatever people can see, somebody will depend on**, even a mistake. So ask before each change: who will be surprised?'),
      `import inspect

def try_calls(function, calls):
    signature = inspect.signature(function)
    for text, args, kwargs in calls:
        try:
            print(f"   {text:34}", dict(signature.bind(*args, **kwargs).arguments))
        except TypeError as error:
            print(f"   {text:34} TypeError: {error}")

calls = [("transfer('A', 'B', 50)", ("A", "B", 50), {}),
         ("transfer('A', 'B', amount=50)", ("A", "B"), {"amount": 50}),
         ("transfer(source='A', ...)", (), {"source": "A", "target": "B", "amount": 50})]

def transfer(source, target, amount): ...
print("1.0"); try_calls(transfer, calls)

def transfer(target, source, amount): ...
print("another order"); try_calls(transfer, calls)

def transfer(source, target, halalas): ...
print("another name"); try_calls(transfer, calls)

def transfer(source, target, amount, *, note=""): ...
print("a new one, by name, with a default"); try_calls(transfer, calls)`,
      B('أضفت متغيراً جديداً في **وسط** القائمة لأنه «أوضح هناك». من نادى الدالة بالترتيب مرّر المبلغ مكان الملاحظة، ولم تشتك بايثون.', 'You put a new parameter into the **middle** of the list, because it “is clearer there”. Those who called the function by order handed in the amount in the place of the note, and Python did not complain.'), { run: 1 }),
    L(B('حذّر أولاً، ثم احذف', 'Warn first, and then remove'),
      B('تريد أن تحذف `clean()` لأن `to_e164()` أفضل. لا تحذفها اليوم. اتركها تعمل، واجعلها **تقول**:\n\n```\nimport warnings\n\n@warnings.deprecated("clean() goes away in 2.0. Use to_e164().")\ndef clean(raw):\n    return to_e164(raw)\n```\n\nهذا المزخرف في بايثون **3.13** وما بعدها. والمحررات وأدوات الأنواع تفهمه، فتشطب الاسم في الشاشة. ولما قبلها، أو حين يكون القديم متغيراً لا دالة كاملة:\n\n```\nwarnings.warn("limit= is now called top=", DeprecationWarning, stacklevel=2)\n```\n\n**`stacklevel=2` هو أهم رقم هنا.** بدونه يشير التحذير إلى السطر الذي في **حزمتك**. ومع 2 يشير إلى السطر الذي **ناداها**، وهو السطر الذي يجب أن يصلحه صاحبه.\n\n**من يرى التحذير؟** ليس الجميع. تعرضه بايثون إن كان النداء من الملف الذي شُغّل مباشرة، وتخفيه إن كان من مكتبة أخرى. وpytest تعرضه دائماً في آخر الناتج. فمن يختبر يعرف، ومن يستعمل برنامجاً جاهزاً لا يُزعج.\n\n**وثلاثة أشياء في كل تحذير:** ما الذي سيذهب، ومتى، **وماذا أستعمل بدلاً منه**.\n\n**ومتى تحذف؟** في الرقم الكبير التالي، وبعد أشهر لا أيام.\n\nواسم نقلته أو غيّرته في الحزمة؟ دالة `__getattr__` في آخر `__init__.py` تُنادى حين يُطلب اسم غير موجود، فتحذّر وتعيد الجديد.',
        'You want to remove `clean()`, because `to_e164()` is better. Do not remove it today. Let it work, and let it **say so**:\n\n```\nimport warnings\n\n@warnings.deprecated("clean() goes away in 2.0. Use to_e164().")\ndef clean(raw):\n    return to_e164(raw)\n```\n\nThis decorator is in Python **3.13** and later. Editors and type checkers understand it, and strike the name through on the screen. For earlier ones, or when the old thing is a parameter and not a whole function:\n\n```\nwarnings.warn("limit= is now called top=", DeprecationWarning, stacklevel=2)\n```\n\n**The `stacklevel=2` is the most important number here.** Without it, the warning points at a line in **your** package. With a 2 it points at the line that **called** it, which is the line that somebody has to change.\n\n**Who sees the warning?** Not everybody. Python shows it if the call is in the file that was run directly, and hides it if the call is in another library. pytest always shows it, at the end of its output. So those who test know about it, and those who use a finished program are left in peace.\n\n**Three things belong in each warning:** what goes away, when, **and what to use in its place**.\n\n**When do you remove it?** In the next major number, and after months, not days.\n\nDid you move or rename a name in the package? A function `__getattr__` at the end of `__init__.py` is called when somebody asks for a name that is not there: it warns, and returns the new one.'),
      `import types
import warnings

package = types.ModuleType("saudi_phone")
exec('''
import warnings

def to_e164(raw, *, country="966", **old):
    if "code" in old:
        warnings.warn("code= is now called country=, and goes away in 2.0", DeprecationWarning, stacklevel=2)
        country = old.pop("code")
    if old:
        raise TypeError(f"unknown: {sorted(old)}")
    return f"+{country}{raw[1:]}"

@warnings.deprecated("clean() goes away in 2.0. Use to_e164().")
def clean(raw):
    return to_e164(raw)

def __getattr__(name):
    if name == "PhoneError":
        warnings.warn("PhoneError is now called InvalidNumber", DeprecationWarning, stacklevel=2)
        return ValueError
    raise AttributeError(f"module has no attribute {name!r}")
''', package.__dict__)

with warnings.catch_warnings(record=True) as seen:
    warnings.simplefilter("always")
    print(package.clean("0551234567"))
    print(package.to_e164("0551234567", code="971"))
    print(package.PhoneError.__name__)

for warning in seen:
    print(f"line {warning.lineno}: {warning.message}")`,
      B('كتبت التحذير بـ `print`. دخل في ناتج برامج الناس، وانكسرت ملفات CSV عندهم. وحين اشتكوا لم يعرف أحد من أي حزمة جاء السطر.', 'You wrote the warning with a `print`. It went into the output of other people’s programs, and broke their CSV files. When they complained, nobody knew which package the line came from.'), { run: 1 }),
    L(B('اختبر على كل ما تعد به', 'Test on all that you promise'),
      B('كتبت `requires-python = ">=3.12"`، وعندك 3.14 وحدها. هذا **ظن**، لا وعد. مصفوفة الاختبار (**CI matrix**) تشغّل الاختبارات نفسها على كل تركيبة:\n\n```\nstrategy:\n  fail-fast: false\n  matrix:\n    os: [ubuntu-latest, windows-latest]\n    python: ["3.12", "3.13", "3.14", "3.15"]\nruns-on: ${{ matrix.os }}\nsteps:\n  - uses: actions/checkout@v7\n  - uses: astral-sh/setup-uv@v10\n  - run: uv run --python ${{ matrix.python }} pytest\n```\n\nنظامان في أربع نسخ: ثمانية أعمال تجري معاً. و`fail-fast: false` تكمل الباقي حين يفشل واحد: تريد أن تعرف هل المشكلة في ويندوز كله أم في 3.12 وحدها.\n\n**أي نسخ؟** ما زال مدعوماً من بايثون نفسها. اليوم (آخر 2026): من **3.11 إلى 3.15**. وانتهى دعم 3.10 في أكتوبر. كل نسخة تعيش خمس سنوات، وتأتي واحدة كل أكتوبر.\n\n**وهل تحتاج إلى ويندوز؟** إن كانت حزمتك تلمس الملفات أو المسارات أو الطرفية فنعم. وإن كانت حساباً فقط، فنسخة واحدة عليه تكفي.\n\n**والحد الأدنى للاعتمادات:** كتبت `httpx>=0.28`، والاختبارات تعمل دائماً بأحدث نسخة. هل تعمل مع 0.28 فعلاً؟\n\n```\nuv run --isolated --resolution lowest-direct pytest\n```\n\nهذا يثبّت **أقدم** ما سمحت به، ويختبر عليه.\n\nوقبل أن تحذف نسخة بايثون من القائمة: هذا رقم أوسط على الأقل، لا إصلاح. ومن بقي عليها سيحصل من المثبّت على آخر حزمة تناسبه، فلا ينكسر.',
        'You wrote `requires-python = ">=3.12"`, and you have only 3.14. That is a **guess**, and no promise. A **CI matrix** runs the same tests on every combination:\n\n```\nstrategy:\n  fail-fast: false\n  matrix:\n    os: [ubuntu-latest, windows-latest]\n    python: ["3.12", "3.13", "3.14", "3.15"]\nruns-on: ${{ matrix.os }}\nsteps:\n  - uses: actions/checkout@v7\n  - uses: astral-sh/setup-uv@v10\n  - run: uv run --python ${{ matrix.python }} pytest\n```\n\nTwo systems in four versions: eight jobs that run together. A `fail-fast: false` lets the others go on when one fails: you want to know whether the problem is all of Windows, or 3.12 alone.\n\n**Which versions?** Those that Python itself still supports. Today (the end of 2026) that is **3.11 to 3.15**. The support of 3.10 ended in October. Each version lives for five years, and a new one comes each October.\n\n**Do you need Windows?** If your package touches files, paths or the terminal, yes. If it only computes, a single version on it is enough.\n\n**And the lower limit of what you depend on:** you wrote `httpx>=0.28`, and the tests always run with the newest one. Does it really work with 0.28?\n\n```\nuv run --isolated --resolution lowest-direct pytest\n```\n\nThis installs the **oldest** that you allowed, and tests with it.\n\nBefore you take a Python version off the list: that is a minor number at least, and no patch. Those who still have it get the last package that fits them from the installer, so they do not break.'),
      `from datetime import date
from itertools import product

END_OF_LIFE = {"3.10": date(2026, 10, 1), "3.11": date(2027, 10, 31), "3.12": date(2028, 10, 31),
               "3.13": date(2029, 10, 31), "3.14": date(2030, 10, 31), "3.15": date(2031, 10, 31)}
number = lambda version: tuple(map(int, version.split(".")))

def plan(oldest, systems, today, all_systems=True):
    alive = [version for version, end in END_OF_LIFE.items() if number(version) >= number(oldest) and end > today]
    jobs = list(product(systems, alive))
    if not all_systems:                          # everything on the first, only the newest on the others
        jobs = [(system, version) for system, version in jobs if system == systems[0] or version == alive[-1]]
    return jobs

today = date(2026, 12, 30)
print("all:  ", len(plan("3.10", ["ubuntu", "windows", "macos"], today)), "jobs")
for job in plan("3.10", ["ubuntu", "windows", "macos"], today, all_systems=False):
    print("  ", *job)`,
      B('كتبت في المصفوفة `python: [3.9, 3.10, 3.11]` بلا علامات تنصيص. YAML قرأ `3.10` عدداً، فصار `3.1`، وفشل العمل برسالة عن بايثون لا وجود لها.', 'You wrote `python: [3.9, 3.10, 3.11]` into the matrix, without quotes. YAML read `3.10` as a number, which is `3.1`, and the job failed with a message about a Python that does not exist.'), { run: 1 }),
    L(B('سجل التغييرات: للناس لا للآلة', 'The changelog: for people, and not for the machine'),
      B('تاريخ Git يقول ما فعلته أنت: «إصلاح»، «إصلاح ثان»، «نسيت ملفاً». ومن يحدّث يسأل سؤالاً آخر: **ماذا يعني هذا لي؟** ومكان الجواب ملف `CHANGELOG.md`:\n\n```\n# Changelog\n\n## [Unreleased]\n\n## [1.5.0] - 2026-12-30\n### Added\n- `is_mobile()`: asks without raising an error.\n### Deprecated\n- `clean()`: use `to_e164()`. It goes away in 2.0.\n### Fixed\n- Numbers with Arabic digits are read. They raised `InvalidNumber`.\n```\n\nستة عناوين لا غير: **Added** و**Changed** و**Deprecated** و**Removed** و**Fixed** و**Security**. والأحدث في الأعلى، والتاريخ بالسنة أولاً.\n\n**اكتب السطر مع التغيير نفسه**، تحت `Unreleased`، لا ليلة الإصدار. ليلة الإصدار لن تتذكر.\n\n**وسطر جيد يقول ما يراه المستخدم:** لا «أعدت كتابة `_parse`»، بل «الأرقام التي فيها مسافة في آخرها تُقبل الآن».\n\nوهو يقرر الرقم عنك: فيه **Removed** أو تغيير يكسر؟ رقم كبير. فيه **Added**؟ أوسط. وإلا فإصلاح.\n\n**ويوم الإصدار سبع خطوات:**\n\n1. المصفوفة كلها خضراء.\n2. `uv version --bump minor`\n3. انقل ما تحت `Unreleased` إلى الرقم الجديد مع التاريخ.\n4. طلب دمج، ومراجعة، ودمج.\n5. الوسم: `git tag v1.5.0`، ثم `git push --tags`.\n6. وافق على النشر.\n7. ثبّتها من PyPI في مكان نظيف، ونادِ دالة واحدة.',
        'The history of Git says what you did: “fix”, “fix again”, “forgot a file”. Those who update ask another question: **what does this mean for me?** The answer belongs in a file `CHANGELOG.md`:\n\n```\n# Changelog\n\n## [Unreleased]\n\n## [1.5.0] - 2026-12-30\n### Added\n- `is_mobile()`: asks without raising an error.\n### Deprecated\n- `clean()`: use `to_e164()`. It goes away in 2.0.\n### Fixed\n- Numbers with Arabic digits are read. They raised `InvalidNumber`.\n```\n\nSix headings, and no more: **Added**, **Changed**, **Deprecated**, **Removed**, **Fixed** and **Security**. The newest is at the top, and the date begins with the year.\n\n**Write the line together with the change**, under `Unreleased`, and not on the night of the release. On that night you will not remember.\n\n**A good line says what the user sees:** not “rewrote `_parse`”, but “numbers with a space at the end are now accepted”.\n\nIt also decides the number for you: is there a **Removed**, or a change that breaks things? A major. Is there an **Added**? A minor. If not, a patch.\n\n**The day of a release has seven steps:**\n\n1. The whole matrix is green.\n2. `uv version --bump minor`\n3. Move what is under `Unreleased` to the new number, with the date.\n4. A pull request, a review, a merge.\n5. The tag: `git tag v1.5.0`, and then `git push --tags`.\n6. Approve the publishing.\n7. Install it from PyPI in a clean place, and call one function.'),
      `import re

changelog = """# Changelog

## [Unreleased]
### Added
- is_mobile(): asks without raising an error
### Fixed
- numbers with a space at the end are accepted

## [1.4.2] - 2026-11-02
### Fixed
- the empty text no longer passes
"""

def waiting(text):
    """What is under Unreleased:  heading -> lines"""
    part = re.search(r"## \\[Unreleased\\]\\n(.*?)(?=^## |\\Z)", text, flags=re.S | re.M).group(1)
    found = {}
    for line in part.splitlines():
        if line.startswith("### "):
            heading = found.setdefault(line[4:], [])
        elif line.startswith("- "):
            heading.append(line[2:])
    return found

changes = waiting(changelog)
kind = "major" if "Removed" in changes else "minor" if {"Added", "Deprecated"} & set(changes) else "patch"
for heading, lines in changes.items():
    print(heading, lines)
print("the next release is a", kind)`,
      B('جعلت الآلة تكتب السجل من رسائل Git. خرج مئة وأربعون سطراً، منها: «wip»، و«typo»، و«update deps». لم يقرأه أحد، ولم ير أحد أن دالة حُذفت.', 'You let a machine write the changelog from the messages of Git. Out came a hundred and forty lines, among them “wip”, “typo” and “update deps”. Nobody read it, and nobody saw that a function had been removed.'), { run: 1 }),
    L(B('أول رسالة: «لا يعمل»', 'The first message: “it does not work”'),
      B('كتب لك غريب: «الحزمة لا تعمل». لا نسخة، ولا مثال. لا تغضب، ولا تخمّن. اطلب ثلاثة أشياء، وضعها في قالب الرسائل كي لا تطلبها كل مرة:\n\n1. النسخة: `python -c "from importlib.metadata import version; print(version(\'saudi-phone\'))"`، ونسخة بايثون والنظام.\n2. أقصر كود يُظهر المشكلة.\n3. ماذا توقعت؟ وماذا حدث؟\n\n**ثم بهذا الترتيب:**\n\n1. أعد المشكلة عندك. ما لم ترها فأنت تصلح خيالاً.\n2. اكتب **اختباراً يفشل** بسببها.\n3. أصلح حتى ينجح، وبقية الاختبارات معه.\n4. سطر في السجل تحت **Fixed**، وانشر الإصلاح **وحده**. لا تضع معه ميزة لم تكتمل.\n5. اكتب له رقم النسخة التي فيها الإصلاح، واشكره.\n\n**وتقول «لا» أيضاً.** ميزة لا تناسب الحزمة ستعيش معك أعواماً، وصاحبها يذهب غداً. «هذا خارج هدف الحزمة، ويمكنك فعله هكذا: …» جواب مهذب وكامل.\n\n**والثغرات لا تُكتب علناً.** ضع ملف `SECURITY.md` فيه طريق خاص للإبلاغ. على GitHub تفعّل **Private vulnerability reporting** من إعدادات المستودع.\n\n**وإن تعبت؟** قل ذلك في أول سطر من README: «لا أضيف ميزات، وأصلح الأخطاء الخطيرة فقط». أو سلّمها إلى من تثق به وتعرفه. حزمة متروكة بصراحة خير من حزمة تَعِد وتصمت.',
        'A stranger writes to you: “the package does not work”. No version, and no example. Do not be angry, and do not guess. Ask for three things, and put them into a template for reports, so that you do not have to ask each time:\n\n1. The version: `python -c "from importlib.metadata import version; print(version(\'saudi-phone\'))"`, with the version of Python and the system.\n2. The shortest code that shows the problem.\n3. What did you expect, and what happened?\n\n**Then, in this order:**\n\n1. See the problem on your own computer. As long as you have not seen it, you are repairing a dream.\n2. Write a **test that fails** because of it.\n3. Correct it until that test passes, with all the others.\n4. A line in the changelog under **Fixed**, and release the correction **alone**. Do not send a half-finished feature along with it.\n5. Write to them which version has the correction, and say thank you.\n\n**You also say “no”.** A feature that does not fit the package will live with you for years, and the one who asked for it is gone tomorrow. “This is outside of what the package is for, and you can do it like this: …” is a polite and complete answer.\n\n**Security holes are not written in public.** Add a file `SECURITY.md` with a private way to report them. On GitHub, switch on **Private vulnerability reporting** in the settings of the repository.\n\n**And if you are tired of it?** Say so in the first line of the README: “I add no features, and I correct only serious mistakes”. Or hand it over to somebody whom you know and trust. A package that is openly left alone is better than one that promises, and is silent.'),
      `import re

import pytest

# The report:  to_e164("٠٥٥١٢٣٤٥٦٧") raises InvalidNumber. Expected: +966551234567
arabic = "".join(chr(0x660 + int(digit)) for digit in "0551234567")

def to_e164(raw):                                     # version 1.4.2
    if not re.fullmatch(r"05[0-9]{8}", raw.strip()):
        raise ValueError(raw)
    return "+966" + raw.strip()[1:]

def to_e164_fixed(raw):                               # version 1.4.3
    text = raw.strip()
    if not re.fullmatch(r"\\d{10}", text):
        raise ValueError(raw)
    text = "".join(str(int(digit)) for digit in text)  # int() knows the digits of every script
    if not text.startswith("05"):
        raise ValueError(raw)
    return "+966" + text[1:]

@pytest.mark.parametrize("function", [to_e164, to_e164_fixed])
def test_arabic_digits(function):                     # written before the correction: it has to fail once
    assert function(arabic) == "+966551234567"

@pytest.mark.parametrize("function", [to_e164, to_e164_fixed])
@pytest.mark.parametrize("wrong", ["", "123", "0451234567", "05512345678", "05x1234567"])
def test_still_refused(function, wrong):
    with pytest.raises(ValueError):
        function(wrong)

pytest.main(["-q", "--no-header", "--tb=no", "-p", "no:cacheprovider", __file__])`,
      B('أصلحت الخطأ في دقيقتين ونشرت بلا اختبار. بعد ستة أشهر رتّبت الكود، فعاد الخطأ نفسه، ومن الشخص نفسه جاءت الرسالة الثانية.', 'You corrected the mistake in two minutes, and released it without a test. Six months later you tidied the code, the same mistake came back, and the second message came from the same person.'), { run: 1 })
  ],
  practice: [
    P('خذ دالة عامة عندك لها أربعة متغيرات أو أكثر، وضع `*` بعد الأول أو الثاني. أي نداء في مشاريعك انكسر؟', 'Take a public function of yours with four parameters or more, and put a `*` after the first or the second. Which calls in your projects broke?', 'كل نداء انكسر كان لا يُقرأ أصلاً: `report(rows, 5, True, "")`.', 'Each call that broke could not be read anyway: `report(rows, 5, True, "")`.'),
    P('في مثال التحذير غيّر `stacklevel=2` إلى 1 في `to_e164`. إلى أي سطر يشير الآن؟', 'In the example with the warnings, change the `stacklevel=2` in `to_e164` to 1. Which line does it point at now?', 'إلى سطر داخل الحزمة، لا يستطيع المستخدم أن يغيّره.', 'At a line inside of the package, which the user cannot change.'),
    P('شغّل اختبارات مشروع لك بـ `-W error::DeprecationWarning`. كم مكتبة تحذّرك وأنت لا تعلم؟', 'Run the tests of a project of yours with `-W error::DeprecationWarning`. How many libraries are warning you without your knowing it?', 'كل واحد منها موعد مع خطأ حقيقي في نسخة قادمة.', 'Each of them is an appointment with a real error in a coming version.'),
    P('شغّل `uv run --python 3.12 pytest` على حزمتك. ثم مع أقدم نسخة كتبتها في `requires-python`.', 'Run `uv run --python 3.12 pytest` for your package. Then run it with the oldest version that you wrote in `requires-python`.', 'ينزّل uv نسخة بايثون إن لم تكن عندك. وإن فشل فارفع الحد، أو أصلح.', 'uv downloads the Python if you do not have it. If it fails, raise the limit, or correct the code.'),
    P('اكتب `CHANGELOG.md` لحزمتك من تاريخ Git. كم سطراً من التاريخ يهم من يستعملها؟', 'Write a `CHANGELOG.md` for your package from the history of Git. How many lines of that history matter to those who use it?', 'واحد من كل خمسة، أو أقل.', 'One in five, or fewer.'),
    P('افتح مستودع حزمة صغيرة تحبها، واقرأ ثلاث رسائل مغلقة فيها. كيف يجيب صاحبها؟ وكيف يقول «لا»؟', 'Open the repository of a small package that you like, and read three closed reports. How does the owner answer? And how do they say “no”?', 'لاحظ كم مرة يطلب مثالاً قصيراً قبل أن يقول شيئاً.', 'Notice how often they ask for a short example before they say anything.')
  ],
  drills: [
    D(B('اكتب `breaks(old, new)`: تقارن دالتين وتعيد قائمة مرتبة: `"removed: x"` لمتغير ذهب، و`"required: x"` لمتغير جديد بلا قيمة افتراضية، أو كان له قيمة ولم يعد، و`"default: x"` لقيمة افتراضية تغيّرت، و`"by name: x"` لمتغير كان يُكتب بمكانه وصار بعد `*`، و`"order"` إن تغيّر ترتيب ما يُكتب بمكانه من المتغيرات المشتركة أو دخل جديد قبلها. استعمل `inspect.signature`.', 'Write `breaks(old, new)`: it compares two functions, and returns a sorted list: `"removed: x"` for a parameter that is gone, `"required: x"` for a new one without a default, or one that had a default and has none now, `"default: x"` for a default that changed, `"by name: x"` for one that could be written by its place and now stands after a `*`, and `"order"` if the order of the common parameters that are written by place has changed, or a new one came before them. Use `inspect.signature`.'),
      `import inspect

def breaks(old, new):
    before, after = (inspect.signature(function).parameters for function in (old, new))
    return [f"removed: {name}" for name in before if name not in after]
`,
      { test: `def f(a, b, limit=10): ...
def same(a, b, limit=10, *, note=""): ...
def last(a, b, limit=10, note=""): ...
assert breaks(f, f) == [] and breaks(f, same) == [] and breaks(f, last) == [], breaks(f, last)
def g(a, limit=10): ...
assert breaks(f, g) == ["removed: b"], breaks(f, g)
def h(b, a, limit=10): ...
assert breaks(f, h) == ["order"], breaks(f, h)
def i(a, b, limit): ...
assert breaks(f, i) == ["required: limit"]
def j(a, b, limit=20): ...
assert breaks(f, j) == ["default: limit"]
def k(a, b, *, limit=10, who): ...
assert breaks(f, k) == ["by name: limit", "required: who"], breaks(f, k)
def m(a, note="", b=None, limit=10): ...
assert breaks(f, m) == ["order"], breaks(f, m)
def n(first, b, limit=10): ...
assert breaks(f, n) == ["order", "removed: a", "required: first"], breaks(f, n)
assert breaks(lambda *, x, y: 0, lambda *, y, x: 0) == [], "the order of names does not matter"` },
      [B('بمكانه: `kind` هو `POSITIONAL_ONLY` أو `POSITIONAL_OR_KEYWORD`. وبلا قيمة: `default is Parameter.empty`.', 'By place: the `kind` is `POSITIONAL_ONLY` or `POSITIONAL_OR_KEYWORD`. Without a default: `default is Parameter.empty`.'), B('الترتيب: خذ القديمة التي بقيت بمكانها، وقارنها بأول أسماء الجديدة بالعدد نفسه.', 'The order: take the old ones that are still written by place, and compare them with as many names from the beginning of the new list.')],
      `import inspect

def breaks(old, new):
    before, after = (inspect.signature(function).parameters for function in (old, new))
    empty = inspect.Parameter.empty
    placed = lambda parameters: [name for name, item in parameters.items() if item.kind in (item.POSITIONAL_ONLY, item.POSITIONAL_OR_KEYWORD)]
    found = [f"removed: {name}" for name in before if name not in after]
    for name, item in after.items():
        if name not in before:
            if item.default is empty:
                found.append(f"required: {name}")
        elif item.default is empty and before[name].default is not empty:
            found.append(f"required: {name}")
        elif before[name].default is not empty and item.default != before[name].default:
            found.append(f"default: {name}")
    old_order, new_order = placed(before), placed(after)
    found += [f"by name: {name}" for name in old_order if name in after and name not in new_order]
    kept = [name for name in old_order if name in new_order]
    if kept != new_order[:len(kept)]:
        found.append("order")
    return sorted(found)
`),
    D(B('اكتب المزخرف `renamed(old, new)`: دالة تغيّر اسم متغير فيها من `old` إلى `new`. من يكتب القديم بالاسم يعمل نداؤه، ومعه `DeprecationWarning` فيه الاسمان، **يشير إلى سطر من نادى**. ومن كتب الاثنين معاً يحصل على `TypeError`. واسم الدالة ووصفها يبقيان.', 'Write the decorator `renamed(old, new)`: for a function whose parameter `old` is now called `new`. Those who write the old one by name have a call that works, with a `DeprecationWarning` that holds both names and **points at the line of the caller**. Whoever writes both gets a `TypeError`. The name and the description of the function stay.'),
      `import functools
import warnings

def renamed(old, new):
    def decorate(function):
        def wrapper(*args, **kwargs):
            if old in kwargs:
                kwargs[new] = kwargs.pop(old)
            return function(*args, **kwargs)
        return wrapper
    return decorate
`,
      { test: `import inspect
@renamed("limit", "top")
def report(rows, top=3):
    """The first rows."""
    return rows[:top]
assert report.__name__ == "report" and report.__doc__ == "The first rows."
with warnings.catch_warnings(record=True) as seen:
    warnings.simplefilter("always")
    assert report([1, 2, 3, 4]) == [1, 2, 3] and report([1, 2, 3, 4], top=1) == [1] and report([1, 2], 1) == [1]
    assert seen == [], "the new name does not warn"
    line = inspect.currentframe().f_lineno + 1
    assert report([1, 2, 3, 4], limit=2) == [1, 2]
assert len(seen) == 1 and seen[0].category is DeprecationWarning
assert "limit" in str(seen[0].message) and "top" in str(seen[0].message), str(seen[0].message)
assert seen[0].lineno == line, "it has to point at the line that called"
with warnings.catch_warnings():
    warnings.simplefilter("ignore")
    try:
        report([1], limit=1, top=2)
    except TypeError:
        pass
    else:
        assert False, "both names at once"` },
      [B('`functools.wraps(function)` يحفظ الاسم والوصف.', '`functools.wraps(function)` keeps the name and the description.'), B('التحذير داخل `wrapper` مباشرة: `stacklevel=2` هو من ناداها.', 'The warning stands directly in the `wrapper`: `stacklevel=2` is its caller.')],
      `import functools
import warnings

def renamed(old, new):
    def decorate(function):
        @functools.wraps(function)
        def wrapper(*args, **kwargs):
            if old in kwargs:
                if new in kwargs:
                    raise TypeError(f"{function.__name__}() got both {old}= and {new}=")
                warnings.warn(f"{old}= is now called {new}=", DeprecationWarning, stacklevel=2)
                kwargs[new] = kwargs.pop(old)
            return function(*args, **kwargs)
        return wrapper
    return decorate
`),
    D(B('اكتب `moved(names, module)` التي تعيد دالة `__getattr__` لحزمة: ‏`names` مثل `{"PhoneError": "InvalidNumber"}`. من يطلب القديم يحصل على الجديد من `module` مع `DeprecationWarning` فيه الاسمان. واسم آخر غير موجود يرفع `AttributeError` فيه الاسم.', 'Write `moved(names, module)`, which returns a function `__getattr__` for a package: `names` is like `{"PhoneError": "InvalidNumber"}`. Whoever asks for the old one gets the new one from `module`, with a `DeprecationWarning` that holds both names. Any other name that is not there raises an `AttributeError` with the name in it.'),
      `import warnings

def moved(names, module):
    def __getattr__(name):
        return getattr(module, names[name])
    return __getattr__
`,
      { test: `import types
package = types.ModuleType("package")
class InvalidNumber(ValueError): pass
package.InvalidNumber = InvalidNumber
package.__getattr__ = moved({"PhoneError": "InvalidNumber"}, package)
with warnings.catch_warnings(record=True) as seen:
    warnings.simplefilter("always")
    assert package.InvalidNumber is InvalidNumber and seen == [], "the new name does not warn"
    assert package.PhoneError is InvalidNumber
    assert len(seen) == 1 and seen[0].category is DeprecationWarning and "PhoneError" in str(seen[0].message) and "InvalidNumber" in str(seen[0].message)
    assert not hasattr(package, "nothing"), "hasattr needs an AttributeError"
    try:
        package.nothing
    except AttributeError as error:
        assert "nothing" in str(error)
assert len(seen) == 1` },
      [B('اسم غير موجود: `raise AttributeError(...)`، وإلا رفعت `KeyError` وانكسرت `hasattr`.', 'A name that is not there: `raise AttributeError(...)`. If not, you raise a `KeyError`, and `hasattr` breaks.'), B('لا تنادى `__getattr__` إلا حين لا يوجد الاسم.', '`__getattr__` is only called when the name is not there.')],
      `import warnings

def moved(names, module):
    def __getattr__(name):
        if name in names:
            warnings.warn(f"{name} is now called {names[name]}", DeprecationWarning, stacklevel=2)
            return getattr(module, names[name])
        raise AttributeError(f"module {module.__name__!r} has no attribute {name!r}")
    return __getattr__
`),
    D(B('اكتب `release(changelog, version, day)`: تنقل ما تحت `## [Unreleased]` إلى قسم جديد `## [version] - day` تحته مباشرة، وتترك `Unreleased` فارغاً بسطر فارغ بعده. وإن لم يكن تحته أي سطر يبدأ بـ `- `، أو كان الرقم موجوداً من قبل، فارفع `ValueError`. الباقي لا يتغير فيه حرف.', 'Write `release(changelog, version, day)`: it moves what is under `## [Unreleased]` to a new section `## [version] - day` right below it, and leaves `Unreleased` empty, with an empty line after it. If there is no line under it that begins with `- `, or the number is there already, raise a `ValueError`. Not a letter of the rest changes.'),
      `def release(changelog, version, day):
    return changelog.replace("## [Unreleased]", f"## [{version}] - {day}")
`,
      { test: `text = "# Changelog\\n\\n## [Unreleased]\\n### Added\\n- is_mobile()\\n\\n## [1.4.2] - 2026-11-02\\n### Fixed\\n- a\\n"
right = "# Changelog\\n\\n## [Unreleased]\\n\\n## [1.5.0] - 2026-12-30\\n### Added\\n- is_mobile()\\n\\n## [1.4.2] - 2026-11-02\\n### Fixed\\n- a\\n"
assert release(text, "1.5.0", "2026-12-30") == right, release(text, "1.5.0", "2026-12-30")
first = "# Changelog\\n\\n## [Unreleased]\\n### Added\\n- all of it\\n"
assert release(first, "0.1.0", "2026-12-30") == "# Changelog\\n\\n## [Unreleased]\\n\\n## [0.1.0] - 2026-12-30\\n### Added\\n- all of it\\n"
for bad in [(right, "1.6.0"), (text, "1.4.2"), ("# Changelog\\n", "1.0.0"), ("## [Unreleased]\\n### Added\\n\\n## [1.0.0] - x\\n- a\\n", "1.1.0")]:
    try:
        release(*bad, "2026-12-30")
    except ValueError:
        pass
    else:
        assert False, bad` },
      [B('`before, mark, after = text.partition("## [Unreleased]\\\\n")`', '`before, mark, after = text.partition("## [Unreleased]\\\\n")`'), B('ما ينتظر: `after` حتى أول `\\\\n## [`.', 'What is waiting: `after`, up to the first `\\\\n## [`.')],
      `def release(changelog, version, day):
    before, mark, after = changelog.partition("## [Unreleased]\\n")
    waiting = ("\\n" + after).split("\\n## [")[0]
    if not mark or "\\n- " not in waiting:
        raise ValueError("nothing is waiting for a release")
    if f"## [{version}]" in changelog:
        raise ValueError(f"{version} is there already")
    return f"{before}{mark}\\n## [{version}] - {day}\\n{after}"
`),
    D(B('اكتب `should_update(now, new, changes)`: ‏`changes` قاموس `{عنوان: [أسطر]}` لكل ما بين النسختين، و`now` و`new` مثل `1.4.2`. أعد `"now"` إن كان فيها `Security`، و`"read first"` إن تغيّر الرقم الكبير، أو كان الكبير صفراً وتغيّر الأوسط، أو فيها `Removed`. وإلا `"this week"`. ولا شيء جديد (`new` ليست أكبر): `"no"`. و`Security` تغلب الجميع إلا `"no"`.', 'Write `should_update(now, new, changes)`: `changes` is a dictionary `{heading: [lines]}` of all between the two versions, with `now` and `new` like `1.4.2`. Return `"now"` if there is a `Security`, and `"read first"` if the major number changed, or the major is zero and the minor changed, or there is a `Removed`. Otherwise `"this week"`. If there is nothing new (`new` is not greater): `"no"`. A `Security` wins over all but the `"no"`.'),
      `def should_update(now, new, changes):
    return "now" if new > now else "no"
`,
      { test: `for case, right in [(("1.4.2", "1.4.3", {"Fixed": ["a"]}), "this week"), (("1.9.0", "1.10.0", {"Added": ["a"]}), "this week"), (("1.4.2", "2.0.0", {"Changed": ["a"]}), "read first"),
                   (("0.4.2", "0.5.0", {"Added": ["a"]}), "read first"), (("0.4.2", "0.4.3", {"Fixed": ["a"]}), "this week"), (("1.4.2", "1.5.0", {"Removed": ["a"]}), "read first"),
                   (("1.4.2", "2.0.0", {"Security": ["a"], "Removed": ["b"]}), "now"), (("1.10.0", "1.9.0", {"Security": ["a"]}), "no"), (("1.0.0", "1.0.0", {}), "no"),
                   (("1.4.2", "1.4.3", {"Security": [], "Fixed": ["a"]}), "this week")]:
    assert should_update(*case) == right, f"{case}: {should_update(*case)}"` },
      [B('عنوان بلا أسطر كأنه غير موجود: `changes.get("Security")`.', 'A heading without lines is as if it were not there: `changes.get("Security")`.'), B('حوّل النسختين إلى أعداد أولاً، وابدأ بـ `"no"`.', 'Turn both versions into numbers first, and begin with the `"no"`.')],
      `def should_update(now, new, changes):
    old, fresh = (tuple(map(int, version.split("."))) for version in (now, new))
    if fresh <= old:
        return "no"
    if changes.get("Security"):
        return "now"
    if fresh[0] != old[0] or (old[0] == 0 and fresh[1] != old[1]) or changes.get("Removed"):
        return "read first"
    return "this week"
`)
  ],
  code: [
    C(B('قالب جاهز: `.github/workflows/tests.yml` بمصفوفة', 'A ready template: `.github/workflows/tests.yml` with a matrix'), `name: tests
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  tests:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest]
        python: ["3.12", "3.13", "3.14", "3.15"]
        include:
          - { os: windows-latest, python: "3.15" }
    runs-on: \${{ matrix.os }}
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - uses: astral-sh/setup-uv@1db35dd8eee11c5894872e0b383ae6c406cf738d # v10.4.0
      - run: uv run --python \${{ matrix.python }} pytest

  oldest:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - uses: astral-sh/setup-uv@1db35dd8eee11c5894872e0b383ae6c406cf738d # v10.4.0
      - name: The oldest of all that we allow
        run: uv run --isolated --resolution lowest-direct --python 3.12 pytest`, { show: 1 }),
    C(B('قالب جاهز: دالة قديمة ترحل بأدب', 'A ready template: an old function that leaves politely'), `import sys
import warnings

if sys.version_info >= (3, 13):
    from warnings import deprecated
else:                                                # needs: typing-extensions; python_version < "3.13"
    from typing_extensions import deprecated

def to_e164(raw: str) -> str:
    return "+966" + raw.strip()[1:]

@deprecated("clean() goes away in 2.0. Use to_e164().")
def clean(raw: str) -> str:
    return to_e164(raw)

def test_the_old_name_still_works():
    with warnings.catch_warnings(record=True) as seen:
        warnings.simplefilter("always")
        assert clean("0551234567") == to_e164("0551234567")
    assert "to_e164" in str(seen[0].message)

test_the_old_name_still_works()
print("works, and warns")`)
  ],
  words: [
    W('to depend on', 'اعتمد على شيء فلا يعمل بدونه', 'To need something, and not work without it', 'Somebody will depend on every behaviour.'),
    W('deprecated', 'يعمل اليوم وسيُحذف يوماً، ومعه بديل', 'Works today and will be removed one day, with something in its place', 'clean() is deprecated since 1.5.'),
    W('stacklevel', 'إلى أي نداء يشير التحذير', 'Which call a warning points at', 'With stacklevel=2 it points at the caller.'),
    W('CI matrix', 'الاختبارات نفسها على كل نسخة ونظام', 'The same tests on each version and system', 'The CI matrix has eight jobs.'),
    W('to drop support', 'توقف عن دعم نسخة قديمة', 'To stop supporting an old version', 'We drop support for 3.11 in October 2027.'),
    W('release notes', 'ما تغيّر، بلغة من يستعمل', 'What changed, in the words of those who use it', 'Write the release notes with the change itself.')
  ],
  read: [
    R('Keep a Changelog', 'https://keepachangelog.com/en/1.1.0/', 'العناوين الستة، وأمثلة على سجل سيئ. صفحة واحدة', 'The six headings, and examples of a bad changelog. A single page'),
    R('warnings: warning control', 'https://docs.python.org/3/library/warnings.html', '`deprecated` و`warn`، ومن يرى أي تحذير، وكيف تختبره', '`deprecated` and `warn`, who sees which warning, and how to test it')
  ],
  challenge: B('خذ حزمتك، وغيّر فيها اسم دالة عامة ومتغيراً، دون أن تكسر أحداً: القديم يعمل ويحذّر، والجديد في README والسجل، واختبار لكل منهما. ثم اكتب في السجل، بتاريخ، متى يُحذف القديم. واطلب من زميل يستعملها أن يحدّث، ولا تقل له شيئاً: هل وجد طريقه وحده؟',
    'Take your package, and change the name of a public function and of a parameter in it without breaking anybody: the old ones work and warn, the new ones are in the README and the changelog, and there is a test for each. Then write into the changelog, with a date, when the old ones will be removed. Ask a colleague who uses it to update, and tell them nothing: did they find the way alone?'),
  quiz: [
    Q(B('أي تغيير لا يكسر أحداً؟', 'Which change breaks nobody?'), [B('متغير جديد `*, note=""`', 'A new parameter `*, note=""`'), B('متغير جديد `note` في الآخر', 'A new parameter `note` at the end'), B('`limit=100` بعد أن كانت 10', '`limit=100`, where it was 10'), B('ترتيب آخر للمتغيرات نفسها', 'Another order of the same parameters')], B('له قيمة افتراضية، ولا يُكتب إلا بالاسم. أما note بلا قيمة فيكسر كل نداء قديم.', 'It has a default, and can only be written by name. A note without a default breaks each old call.')),
    Q(B('تحذير بـ `warnings.warn(..., DeprecationWarning)` بلا `stacklevel`. ماذا يرى المستخدم؟', 'A `warnings.warn(..., DeprecationWarning)` without a `stacklevel`. What does the user see?'), [B('سطراً من داخل حزمتك', 'A line from inside of your package'), B('السطر الذي نادى الدالة القديمة', 'The line that called the old function'), B('لا شيء، فالتحذير يُلغى', 'Nothing, the warning is dropped'), B('خطأ يوقف البرنامج', 'An error that stops the program')], B('القيمة الافتراضية 1: مكان warn نفسها. ومع 2 يُشار إلى من ناداها.', 'The default is 1, the place of the warn itself. With a 2 it points at the caller.')),
    Q(B('في YAML: `python: [3.9, 3.10]`. على أي نسخ يعمل الاختبار؟', 'In YAML: `python: [3.9, 3.10]`. On which versions does the test run?'), [B('3.9 و3.1', '3.9 and 3.1'), B('3.9 و3.10', '3.9 and 3.10'), B('كل ما بين 3.9 و3.10', 'All from 3.9 to 3.10'), B('3.10 فقط، لأنها الأحدث', 'Only 3.10, the newest')], B('بلا علامات تنصيص يصير 3.10 عدداً، والعدد لا يحفظ الصفر الأخير.', 'Without quotes, 3.10 becomes a number, and a number does not keep the last zero.'), 'print(f"{3.9} and {3.10}")'),
    Q(B('`dependencies = ["httpx>=0.28"]`، والاختبارات خضراء دائماً. ما الذي لم يُختبر؟', '`dependencies = ["httpx>=0.28"]`, and the tests are always green. What was not tested?'), [B('أن 0.28 نفسها تكفي', 'That 0.28 itself is enough'), B('أن أحدث نسخة تعمل', 'That the newest version works'), B('أن httpx مثبّتة أصلاً', 'That httpx is installed at all'), B('أن الاسم مكتوب صحيحاً', 'That the name is spelled right')], B('المثبّت يختار الأحدث دائماً. و`--resolution lowest-direct` تختبر على أقدم ما سمحت به.', 'The installer always takes the newest. A `--resolution lowest-direct` tests with the oldest that you allowed.')),
    Q(B('أي سطر أنفع في سجل التغييرات؟', 'Which line is the most useful in a changelog?'), [B('«الأرقام التي في آخرها مسافة تُقبل الآن»', '“Numbers with a space at the end are accepted”'), B('«أعدت كتابة `_parse` من البداية بشكل أنظف بكثير»', '“Rewrote `_parse` from the ground up, much cleaner now”'), B('«تحسينات متنوعة وإصلاح أخطاء كثيرة»', '“Various improvements and many corrections”'), B('«دمج الفرع fix-2 بعد المراجعة الثانية»', '“Merged the branch fix-2 after a second review”')], B('يقول ما يراه من يستعمل الحزمة. والباقي عنك أنت، أو لا يقول شيئاً.', 'It says what the user of the package sees. The others are about you, or say nothing.')),
    Q(B('وصلتك رسالة عن خطأ، ورأيته عندك. ما الخطوة التالية؟', 'A report of a mistake came, and you have seen it on your own computer. What is the next step?'), [B('اختبار يفشل بسببه', 'A test that fails because of it'), B('إصلاحه في الكود مباشرة', 'Correct it in the code straight away'), B('سحب النسخة الحالية', 'Yank the present version'), B('سؤال صاحبها عن نسخته', 'Ask which version they have')], B('الاختبار يثبت أنك فهمت، ويمنع عودته. والسؤال عن النسخة كان قبل أن تراه.', 'The test proves that you understood, and stops it from coming back. The question about the version came before you had seen it.')),
    T(B('أي مزخرف في وحدة `warnings` (من 3.13) يعلن أن دالة ستُحذف؟ ‏`@warnings.____("...")`', 'Which decorator of the module `warnings` (since 3.13) says that a function will be removed? `@warnings.____("...")`'), ['deprecated'], B('يحذّر عند النداء، وتشطبه المحررات. ولما قبلها: من typing_extensions.', 'It warns at the call, and editors strike the name through. For earlier versions: from typing_extensions.')),
    T(B('مصفوفة فيها 3 أنظمة و4 نسخ من بايثون. كم عملاً تشغّل؟', 'A matrix has 3 systems and 4 versions of Python. How many jobs does it run?'), ['12'], B('كل تركيبة عمل. وإن كثرت: كل النسخ على نظام واحد، والأحدث وحدها على الباقي.', 'Each combination is a job. If they are too many: all versions on one system, and only the newest on the others.'), null, 'print(3 * 4)'),
    O(B('رتّب حياة دالة قديمة حتى تُحذف.', 'Put in order the life of an old function until it is removed.'), [B('أضف الدالة الجديدة', 'Add the new function'), B('اجعل القديمة تنادي الجديدة وتحذّر', 'Let the old one call the new one, and warn'), B('انشر رقماً أوسط، وفي السجل Deprecated', 'Release a minor, with Deprecated in the changelog'), B('انتظر أشهراً', 'Wait for months'), B('احذفها في رقم كبير، وفي السجل Removed', 'Remove it in a major, with Removed in the changelog')], B('لا يُفاجأ أحد: البديل موجود قبل التحذير، والتحذير قبل الحذف.', 'Nobody is surprised: what replaces it is there before the warning, and the warning before the removal.'))
  ]
};
