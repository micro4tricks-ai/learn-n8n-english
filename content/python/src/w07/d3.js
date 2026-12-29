// Python week 7, day 3 — PyPI, pip, versions and ranges, requirements.txt, trust before installing. Checked 2026-12-29: pip 26.3.1,
// requests 2.34.2, rich 15.0.0, openpyxl 3.1.5, python-dotenv 1.2.5 (pypi.org), packaging.python.org.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`pip` وPyPI: مكتبات الآخرين', '`pip` and PyPI: other people\'s libraries'),
  goal: B('تثبّت حزمة وتحدّثها وتحذفها، وتفهم أرقام الإصدارات، وتكتب `requirements.txt` يعيد المشروع كما هو، وتفحص الحزمة قبل أن تثق بها.',
    'Install, update and remove a package, understand version numbers, write a `requirements.txt` that rebuilds the project as it was, and check a package before you trust it.'),
  learn: [
    L(B('التثبيت من PyPI', 'Installing from PyPI'),
      B('**PyPI** هو المخزن العام لحزم بايثون: `pypi.org`. و`pip` هو البرنامج الذي ينزّل منه ويثبّت.\n\nاكتب دائماً `python -m pip` وليس `pip` وحدها. السبب أن الجهاز قد يكون فيه أكثر من بايثون، وهذا الشكل يثبّت الحزمة للبايثون نفسها التي ستشغّل برنامجك.\n\nهذه الأوامر تُكتب في الطرفية وليس داخل ملف بايثون. والتثبيت في هذا اليوم للفهم؛ وغداً تتعلم أين يجب أن تثبّت.',
        '**PyPI** is the public store of Python packages: `pypi.org`. `pip` is the program that downloads from it and installs.\n\nAlways write `python -m pip` and not `pip` alone. The machine may have more than one Python, and this form installs the package for the same Python that will run your program.\n\nThese commands are typed in the terminal and not inside a Python file. Today is for understanding; tomorrow you learn where you should install.'),
      `python -m pip install rich              # the latest version
python -m pip list                      # everything installed
python -m pip show rich                 # version, licence, what it needs
python -m pip install --upgrade rich    # move to the latest
python -m pip uninstall rich            # remove it`,
      B('إذا ظهر `ModuleNotFoundError` بعد تثبيت ناجح، فالأرجح أن الحزمة ثُبّتت لبايثون أخرى. قارن `python -m pip --version` مع البايثون المختارة في VS Code.', 'If you see `ModuleNotFoundError` after a successful install, the package probably went to another Python. Compare `python -m pip --version` with the Python chosen in VS Code.')),
    L(B('اسم التثبيت واسم الاستيراد', 'The install name and the import name'),
      B('قد يختلف الاسمان:\n\n| التثبيت | الاستيراد |\n|---|---|\n| `python-dotenv` | `dotenv` |\n| `beautifulsoup4` | `bs4` |\n| `pillow` | `PIL` |\n| `pyyaml` | `yaml` |\n\nالاسم الصحيح للتثبيت مكتوب في أول توثيق الحزمة. لا تخمّنه من سطر `import`، فقد تكون هناك حزمة أخرى بهذا الاسم.\n\nوتستطيع أن تفحص من داخل بايثون هل الحزمة مثبتة وما إصدارها، دون أن تستوردها.',
        'The two names may differ:\n\n| Install | Import |\n|---|---|\n| `python-dotenv` | `dotenv` |\n| `beautifulsoup4` | `bs4` |\n| `pillow` | `PIL` |\n| `pyyaml` | `yaml` |\n\nThe right install name is at the top of the package\'s documentation. Do not guess it from the `import` line, as there may be another package with that name.\n\nFrom inside Python you can check whether a package is installed, and its version, without importing it.'),
      `from importlib.metadata import version, PackageNotFoundError

def installed(name: str) -> str:
    """Return the version of a package, or a short note."""
    try:
        return version(name)
    except PackageNotFoundError:
        return "not installed"

print(installed("no-such-package-here"))`, 
      B('سترى `try` و`except` بالتفصيل في الأسبوع القادم. معناهما هنا: جرّب، وإذا لم توجد الحزمة فأعد الملاحظة.', '`try` and `except` come in detail next week. Here they mean: try, and if the package is not there, return the note.'), { run: 1 }),
    L(B('ماذا تقول أرقام الإصدار؟', 'What do version numbers say?'),
      B('`2.34.2` ثلاثة أجزاء: **الكبير** 2، و**الصغير** 34، و**الإصلاح** 2. الاتفاق الشائع:\n\n- زيادة الإصلاح: تصليح أخطاء فقط.\n- زيادة الصغير: ميزات جديدة، والقديم يعمل.\n- زيادة الكبير: قد يتوقف كودك القديم، فاقرأ ملاحظات الإصدار قبل التحديث.\n\nهو اتفاق وليس ضماناً، وبعض المشاريع لا تتبعه.\n\nوعند المقارنة تذكر أن الإصدار ليس نصاً: `"2.9"` بعد `"2.10"` في ترتيب النصوص، والصحيح العكس. حوّل الأجزاء إلى أعداد.',
        '`2.34.2` has three parts: **major** 2, **minor** 34 and **patch** 2. The common agreement is:\n\n- The patch goes up: only repairs.\n- The minor goes up: new features, and the old ones still work.\n- The major goes up: your old code may stop working, so read the release notes before updating.\n\nIt is an agreement and not a promise, and some projects do not follow it.\n\nWhen you compare, remember that a version is not a text: `"2.9"` comes after `"2.10"` in text order, while the opposite is right. Turn the parts into numbers.'),
      `def parts(text: str) -> tuple[int, ...]:
    """'2.10.1' -> (2, 10, 1)"""
    return tuple(int(piece) for piece in text.split("."))

print("2.9" > "2.10")                      # as text: wrong
print(parts("2.9") > parts("2.10"))        # as numbers: right
print(sorted(["2.10.0", "2.9.4", "3.0.0"], key=parts))`, null, { run: 1 }),
    L(B('`requirements.txt`: المشروع يعمل عند غيرك', '`requirements.txt`: the project runs elsewhere'),
      B('ملف نصي فيه حزمة في كل سطر، يضعه كل مشروع في مجلده:\n\n| الكتابة | المعنى |\n|---|---|\n| `requests==2.34.2` | هذا الإصدار بالضبط (**تثبيت الإصدار**) |\n| `requests>=2.31,<3` | أي إصدار من 2.31 وقبل 3 |\n| `requests~=2.34` | من 2.34 وقبل 3 |\n| `requests` | الأحدث يوم التثبيت |\n\nللبرنامج الذي يعمل عند عميل استعمل `==`، فيعمل بعد سنة كما عمل اليوم. وللمكتبة التي يستعملها غيرك استعمل مجالاً.\n\nو`pip freeze` يكتب كل ما هو مثبت بإصداره، ومعه الحزم التي جاءت **تابعة** لغيرها.',
        'A text file with one package per line, which every project keeps in its folder:\n\n| Written | Meaning |\n|---|---|\n| `requests==2.34.2` | exactly this version (**pinning**) |\n| `requests>=2.31,<3` | any version from 2.31 and below 3 |\n| `requests~=2.34` | from 2.34 and below 3 |\n| `requests` | the latest on the day of installing |\n\nFor a program that runs at a client, use `==`, so that a year from now it works as it does today. For a library that others use, give a range.\n\n`pip freeze` writes everything installed with its version, including the packages that came because others **depend** on them.'),
      `# requirements.txt
requests==2.34.2
openpyxl==3.1.5          # Excel files
python-dotenv==1.2.5

# on another machine: install all of it
python -m pip install -r requirements.txt

# write down what is installed now
python -m pip freeze > requirements.txt

# is anything old?
python -m pip list --outdated`, null, { lang: 'text' }),
    L(B('قبل أن تثبّت: دقيقة فحص', 'Before you install: a minute of checking'),
      B('الحزمة كود يعمل على جهازك بصلاحياتك، ويستطيع أن يقرأ ملفاتك. وPyPI لا يراجع كل ما يُرفع.\n\nأشهر خدعة **تشابه الأسماء**: حزمة ضارة اسمها `reqeusts` تنتظر من يخطئ في الكتابة. لذلك انسخ الاسم من التوثيق الرسمي.\n\nافحص في صفحة الحزمة:\n\n1. رابط الكود المصدري، وهل المشروع حي؟\n2. تاريخ أول إصدار وآخر إصدار. حزمة عمرها أيام باسم قريب من اسم مشهور علامة خطر.\n3. الرخصة، إذا كان البرنامج لعميل.\n4. هل تحتاج إليها فعلاً؟ عشرة أسطر من عندك أخف من حزمة تجلب معها عشرين.\n\nولا تنسخ أمر تثبيت من إجابة ذكاء اصطناعي دون فحص، فقد يخترع اسماً غير موجود، فيسجله شخص آخر.',
        'A package is code that runs on your machine with your rights, and it can read your files. PyPI does not review everything that is uploaded.\n\nThe best-known trick is **similar names**: a harmful package called `reqeusts` waits for someone to mistype. So copy the name from the official documentation.\n\nOn the page of the package check:\n\n1. The link to the source code; is the project alive?\n2. The dates of the first and the last release. A package a few days old with a name close to a famous one is a warning.\n3. The licence, if the program is for a client.\n4. Do you really need it? Ten lines of your own are lighter than a package that brings twenty others.\n\nAnd never copy an install command from an AI answer without checking it: it may invent a name that does not exist, and someone else then registers it.'),
      `from difflib import get_close_matches

KNOWN = ["requests", "pandas", "openpyxl", "python-dotenv", "beautifulsoup4", "rich"]

for name in ["requests", "reqeusts", "pandsa", "my-own-tool"]:
    close = get_close_matches(name, KNOWN, n=1, cutoff=0.8)
    if name in KNOWN:
        print(f"{name:<12} known")
    elif close:
        print(f"{name:<12} STOP: did you mean {close[0]}?")
    else:
        print(f"{name:<12} unknown: read its page first")`, null, { run: 1 })
  ],
  practice: [
    P('اكتب `python -m pip --version` في الطرفية. أي بايثون ستستقبل الحزم؟', 'Type `python -m pip --version` in the terminal. Which Python will receive the packages?', 'المسار بعد كلمة `from` يخبرك.', 'The path after the word `from` tells you.'),
    P('افتح صفحة `requests` على `pypi.org` وسجّل: آخر إصدار وتاريخه، والرخصة، ورابط الكود.', 'Open the page of `requests` on `pypi.org` and write down: the last version and its date, the licence and the link to the code.', 'التاريخ في `Release history`، والروابط في العمود الجانبي.', 'The date is in `Release history`, and the links are in the side column.'),
    P('ابحث في PyPI عن اسم التثبيت الصحيح للحزم التي تُستورد بالأسماء `cv2` و`sklearn` و`docx`.', 'Find on PyPI the right install names of the packages imported as `cv2`, `sklearn` and `docx`.', '`opencv-python` و`scikit-learn` و`python-docx`.', '`opencv-python`, `scikit-learn` and `python-docx`.'),
    P('اكتب `requirements.txt` لبرنامج يستعمل `requests` و`openpyxl`، واشرح لماذا اخترت `==` أو المجال.', 'Write a `requirements.txt` for a program that uses `requests` and `openpyxl`, and explain why you chose `==` or a range.', 'لبرنامج يعمل عند عميل: `==`. وتحدّثه أنت متى جرّبت الجديد.', 'For a program at a client: `==`. You update it yourself once you have tried the new version.'),
    P('اقرأ ناتج `python -m pip show requests` وابحث عن السطر `Requires`.', 'Read the output of `python -m pip show requests` and look for the `Requires` line.', 'أربع حزم أخرى جاءت معها، وهي توابعها.', 'Four other packages came with it: its dependencies.'),
    P('خذ آخر حزمة سمعت بها وافحصها بالنقاط الأربع، واكتب قرارك في سطر.', 'Take the last package you heard of, check it on the four points, and write your decision in one line.', '«لا أحتاج إليها» قرار جيد جداً.', '“I do not need it” is a very good decision.')
  ],
  drills: [
    M(B('ثبّت الحزمة `openpyxl` بالإصدار `3.1.5` بالضبط، للبايثون التي تشغّلها بالأمر `python`.', 'Install the package `openpyxl` at exactly version `3.1.5`, for the Python you start with `python`.'),
      ['python -m pip install openpyxl==3.1.5', 'py -m pip install openpyxl==3.1.5', 'python3 -m pip install openpyxl==3.1.5', 'python -m pip install "openpyxl==3.1.5"', 'py -m pip install "openpyxl==3.1.5"'], [B('ابدأ بـ `python -m pip install`.', 'Start with `python -m pip install`.'), B('الإصدار الدقيق بعلامتي `==` دون مسافات.', 'An exact version uses `==` with no spaces.')],
      'Successfully installed et-xmlfile-2.0.0 openpyxl-3.1.5'),
    M(B('وصلك مشروع فيه `requirements.txt`. اكتب الأمر الذي يثبّت كل ما فيه.', 'You received a project with a `requirements.txt`. Type the command that installs everything in it.'),
      ['python -m pip install -r requirements.txt', 'py -m pip install -r requirements.txt', 'python3 -m pip install -r requirements.txt', 'python -m pip install --requirement requirements.txt'], [B('الخيار `-r` يعني: اقرأ الأسماء من ملف.', 'The option `-r` means: read the names from a file.'), B('`python -m pip install -r` ثم اسم الملف.', '`python -m pip install -r`, then the name of the file.')],
      'Successfully installed openpyxl-3.1.5 python-dotenv-1.2.5 requests-2.34.2 ...'),
    D(B('اكتب `is_newer(a, b)` تعيد `True` إذا كان الإصدار `a` أحدث من `b`.', 'Write `is_newer(a, b)` that returns `True` when version `a` is newer than `b`.'),
      'def is_newer(a, b):\n    return a > b\n', { test: 'assert is_newer("2.10.0", "2.9.4") is True, "2.10 is newer than 2.9"\nassert is_newer("3.0.0", "2.99.9") is True\nassert is_newer("1.2.3", "1.2.3") is False\nassert is_newer("1.2.3", "1.10") is False' },
      [B('قارن أعداداً وليس نصوصاً.', 'Compare numbers and not texts.'), B('حوّل كل إصدار إلى tuple أعداد بـ `split(".")`.', 'Turn each version into a tuple of numbers with `split(".")`.')],
      'def is_newer(a, b):\n    def parts(text):\n        return tuple(int(p) for p in text.split("."))\n    return parts(a) > parts(b)\n'),
    D(B('اكتب `read_requirements(text)` تعيد قاموساً: الحزمة وإصدارها المثبت، أو `None` إذا لم يُكتب `==`. تجاهل السطور الفارغة والتعليقات.', 'Write `read_requirements(text)` that returns a dictionary: each package and its pinned version, or `None` when there is no `==`. Skip empty lines and comments.'),
      'def read_requirements(text):\n    return {}\n', { test: 'sample = "# tools\\nrequests==2.34.2\\n\\nopenpyxl==3.1.5  # Excel\\nrich\\n"\ngot = read_requirements(sample)\nassert got == {"requests": "2.34.2", "openpyxl": "3.1.5", "rich": None}, str(got)\nassert read_requirements("") == {}' },
      [B('احذف ما بعد `#` أولاً: `line.split("#")[0].strip()`.', 'First drop what follows `#`: `line.split("#")[0].strip()`.'), B('`name, _, version = line.partition("==")` ثم `version or None`.', '`name, _, version = line.partition("==")`, then `version or None`.')],
      'def read_requirements(text):\n    result = {}\n    for raw in text.splitlines():\n        line = raw.split("#")[0].strip()\n        if not line:\n            continue\n        name, _, version = line.partition("==")\n        result[name] = version or None\n    return result\n'),
    D(B('اكتب `risk(name, known)` تعيد `"known"` إذا كان الاسم في القائمة، و`"typo?"` إذا كان له نفس الحروف بترتيب آخر، وإلا `"check"`.', 'Write `risk(name, known)` that returns `"known"` when the name is in the list, `"typo?"` when it has the same letters in another order, and `"check"` otherwise.'),
      'def risk(name, known):\n    pass\n', { test: 'k = ["requests", "pandas"]\nassert risk("requests", k) == "known"\nassert risk("reqeusts", k) == "typo?"\nassert risk("pandsa", k) == "typo?"\nassert risk("rich", k) == "check"' },
      [B('حروف متماثلة بترتيب آخر: قارن `sorted` للاسمين.', 'The same letters in another order: compare `sorted` of the two names.'), B('`any(sorted(name) == sorted(k) for k in known)`', '`any(sorted(name) == sorted(k) for k in known)`')],
      'def risk(name, known):\n    if name in known:\n        return "known"\n    if any(sorted(name) == sorted(k) for k in known):\n        return "typo?"\n    return "check"\n')
  ],
  code: [
    C(B('جدول ملون بحزمة `rich`', 'A coloured table with the package `rich`'),
      `# in the terminal first: python -m pip install rich
from rich.console import Console
from rich.table import Table

table = Table(title="Sales, January")
table.add_column("City")
table.add_column("SAR", justify="right")
for city, total in [("Riyadh", 12500), ("Jeddah", 9800.5)]:
    table.add_row(city, f"{total:,.2f}")

Console().print(table)`, { show: 1 }),
    C(B('ما الذي تغير بين ملفي متطلبات؟', 'What changed between two requirements files?'),
      `old = {"requests": "2.33.0", "rich": "15.0.0", "tabulate": "0.9.0"}
new = {"requests": "2.34.2", "rich": "15.0.0", "openpyxl": "3.1.5"}

for name in sorted(old.keys() | new.keys()):
    before, after = old.get(name), new.get(name)
    if before is None:
        print(f"+ {name} {after}")
    elif after is None:
        print(f"- {name} {before}")
    elif before != after:
        major = before.split(".")[0] != after.split(".")[0]
        print(f"~ {name} {before} -> {after}" + ("  READ THE NOTES" if major else ""))`)
  ],
  words: [
    W('package', 'مجموعة وحدات تُثبَّت باسم واحد', 'a set of modules installed under one name', 'openpyxl'),
    W('PyPI', 'المخزن العام لحزم بايثون', 'the public store of Python packages', 'pypi.org'),
    W('pip', 'البرنامج الذي يثبّت الحزم', 'the program that installs packages', 'python -m pip install rich'),
    W('requirements.txt', 'ملف فيه حزم المشروع وإصداراتها', 'a file with the packages of a project and their versions', 'requests==2.34.2'),
    W('version pinning', 'كتابة إصدار واحد محدد', 'writing one exact version', 'openpyxl==3.1.5'),
    W('dependency', 'حزمة يحتاج إليها مشروعك أو حزمة أخرى', 'a package that your project or another package needs', 'urllib3 comes with requests'),
    W('typosquatting', 'حزمة ضارة باسم قريب من اسم مشهور', 'a harmful package with a name close to a famous one', 'reqeusts')
  ],
  read: [
    R('Installing Packages (PyPA)', 'https://packaging.python.org/en/latest/tutorials/installing-packages/', 'المرجع الرسمي. اقرأ أمثلة التثبيت فقط.', 'The official reference. Read only the install examples.'),
    R('PyPI', 'https://pypi.org/', 'افتح صفحة أي حزمة وطبّق عليها فحص الدقيقة.', 'Open the page of any package and do the one-minute check.')
  ],
  challenge: B('اكتب `outdated.py`: يأخذ نص `requirements.txt` وقاموساً لأحدث الإصدارات، ويطبع لكل حزمة: حديثة، أو تحديث آمن، أو تحديث كبير يحتاج إلى قراءة. اختبره بخمس حالات.',
    'Write `outdated.py`: it takes the text of a `requirements.txt` and a dictionary of the latest versions, and prints for each package: up to date, a safe update, or a major update that needs reading. Test it with five cases.'),
  quiz: [
    Q(B('لماذا نكتب `python -m pip` بدلاً من `pip`؟', 'Why do we write `python -m pip` in place of `pip`?'), [B('ليثبّت للبايثون نفسها التي تعمل', 'To install for the same Python that runs'), B('لأنه يثبّت أسرع من `pip` وحدها', 'Because it installs faster than `pip`'), B('لأن `pip` وحدها ممنوعة الآن', 'Because `pip` alone is no longer allowed'), B('ليثبّت دون اتصال بالإنترنت', 'To install without an internet connection')], B('إذا كان على الجهاز أكثر من بايثون فقد تتبع `pip` واحدة أخرى.', 'If the machine has more than one Python, `pip` may belong to another one.')),
    T(B('الحزمة `python-dotenv` تُستورد باسم:', 'The package `python-dotenv` is imported as:'), 'dotenv', B('اسم التثبيت غير اسم الاستيراد أحياناً، والتوثيق يذكر الاثنين.', 'The install name sometimes differs from the import name, and the documentation gives both.')),
    Q(B('أي سطر يقبل `2.34.2` و`2.40.0` ولا يقبل `3.0.0`؟', 'Which line accepts `2.34.2` and `2.40.0` but not `3.0.0`?'), ['requests>=2.31,<3', 'requests==2.34.2', 'requests>=2.31', 'requests<=2.34.2'], B('الحد الأعلى `<3` يمنع الإصدار الكبير التالي.', 'The upper limit `<3` keeps the next major version out.')),
    Q(B('برنامج يعمل عند عميل منذ شهر. كيف تكتب المتطلبات؟', 'A program has run at a client for a month. How do you write its requirements?'), [B('إصدار محدد لكل حزمة', 'An exact version for each package'), B('أسماء الحزم دون إصدارات', 'Names of packages without versions'), B('أحدث إصدار من كل حزمة', 'The latest version of everything'), B('لا يحتاج إلى ملف متطلبات', 'It does not need such a file')], B('يعيد التثبيت على جهاز جديد الإصدارات التي جرّبتها أنت.', 'Installing on a new machine then brings back the versions that you tried.')),
    Q(B('تغير الإصدار من `4.8.1` إلى `5.0.0`. ماذا تفعل أولاً؟', 'The version went from `4.8.1` to `5.0.0`. What do you do first?'), [B('أقرأ ملاحظات الإصدار', 'Read the release notes'), B('أحدّث عند العميل فوراً', 'Update at the client at once'), B('أحذف الحزمة من المشروع', 'Remove it from the project'), B('أنتظر سنة قبل التحديث', 'Wait a year before updating')], B('الرقم الكبير تغير، فقد يتوقف شيء تستعمله. اقرأ ثم جرّب عندك.', 'The major number changed, so something you use may stop. Read, then try it on your side.')),
    T(B('الأمر الفرعي في `pip` الذي يطبع كل المثبت بصيغة `name==version`:', 'The `pip` subcommand that prints everything installed as `name==version`:'), ['freeze', 'pip freeze', 'python -m pip freeze'], B('احفظ ناتجه: `python -m pip freeze > requirements.txt`.', 'Keep its output: `python -m pip freeze > requirements.txt`.')),
    Q(B('اقترح عليك مساعد ذكي حزمة لم تسمع بها. ما الخطوة الأولى؟', 'An AI assistant suggests a package you never heard of. What comes first?'), [B('أفتح صفحتها وأفحصها', 'Open its page and check it'), B('أثبّتها وأجربها بسرعة', 'Install it and try it quickly'), B('أثبّتها بصلاحيات المدير', 'Install it as administrator'), B('أطلب منه أن يؤكد وجودها', 'Ask it to confirm the package')], B('قد يكون الاسم مخترعاً، وقد يكون شخص آخر سجّله ليصطاد من يثبّته.', 'The name may be invented, and somebody may have registered it to catch whoever installs it.')),
    Q(B('ما ناتج `"2.9" > "2.10"`؟', 'What does `"2.9" > "2.10"` give?'), ['True', 'False', 'TypeError', 'None'], B('مقارنة نصوص: الحرف `9` أكبر من `1`. حوّل الأجزاء إلى أعداد.', 'It compares texts: the character `9` is larger than `1`. Turn the parts into numbers.'), 'print("2.9" > "2.10")'),
    O(B('رتّب إضافة حزمة إلى مشروع.', 'Put the steps of adding a package to a project in order.'), [B('افحص صفحتها على PyPI', 'Check its page on PyPI'), B('ثبّتها بـ `python -m pip install`', 'Install it with `python -m pip install`'), B('جرّبها في برنامجك', 'Try it in your program'), B('اكتب إصدارها في `requirements.txt`', 'Write its version in `requirements.txt`')], B('الفحص قبل التثبيت، والتسجيل بعد أن تتأكد أنك ستبقيها.', 'Check before installing, and record it once you are sure that you will keep it.'))
  ]
};
