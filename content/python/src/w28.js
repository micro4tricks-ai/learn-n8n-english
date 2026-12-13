// Python week 28 — Packaging, publishing on PyPI and the month project.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const R = { run: 1 };
const T = { lang: 'text' };
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('التغليف والنشر على PyPI ومشروع الشهر', 'Packaging, publishing on PyPI and the month project'),
  goal: B('تحوّل كودك إلى حزمة حقيقية: هيكل src، وpyproject كامل، وأمر في الطرفية، وبناء wheel، ونشر على TestPyPI ثم PyPI من GitHub Actions، وصيانة بإصدارات وتحذيرات.',
          'Turn your code into a real package: an src layout, a complete pyproject, a terminal command, building a wheel, publishing to TestPyPI then PyPI from GitHub Actions, and maintaining it with versions and warnings.'),
  days: [
    { title: B('هيكل الحزمة', 'The package layout'),
      goal: B('تنظّم مشروع بايثون كحزمة قابلة للتثبيت.', 'Organise a Python project as an installable package.'),
      learn: [
        L(B('src layout', 'The src layout'),
          B('**src layout**: الكود داخل `src/اسم_الحزمة/`، والاختبارات في `tests/`. الميزة: تعمل الاختبارات على الحزمة **المثبتة** لا على الملفات المجاورة لها، فتكتشف مبكراً الملفات الناقصة من التغليف.', 'The **src layout**: the code lives in `src/package_name/`, the tests in `tests/`. The benefit: tests run against the **installed** package, not the files next to them, so you catch files missing from the package early.'),
          'egypt-phone/\n├── pyproject.toml\n├── README.md\n├── LICENSE\n├── src/\n│   └── egypt_phone/\n│       ├── __init__.py\n│       ├── core.py\n│       └── cli.py\n└── tests/\n    └── test_core.py', T),
        L(B('pyproject.toml كامل', 'A complete pyproject.toml'),
          B('ملف واحد فيه كل شيء (PEP 621): الاسم، والإصدار، والوصف، والـ README، والرخصة، وإصدار بايثون المطلوب، والاعتماديات، و**build backend** (مثلاً hatchling). ومنه تُبنى الحزمة وتُنشر.', 'One file holds everything (PEP 621): the name, version, description, README, licence, required Python version, dependencies, and the **build backend** (e.g. hatchling). The package is built and published from it.'),
          '[build-system]\nrequires = ["hatchling"]\nbuild-backend = "hatchling.build"\n\n[project]\nname = "egypt-phone"\nversion = "0.1.0"\ndescription = "Clean and validate Egyptian mobile numbers"\nreadme = "README.md"\nlicense = "MIT"\nrequires-python = ">=3.10"\ndependencies = []\n\n[project.scripts]\negypt-phone = "egypt_phone.cli:main"', T),
        L(B('التثبيت للتطوير', 'Installing for development'),
          B('`pip install -e .` (**editable install**) يثبّت الحزمة بحيث يظهر أي تعديل في `src/` فوراً دون إعادة تثبيت. وفي `__init__.py` حدّد الواجهة العامة: ما يعمل له الناس import.', '`pip install -e .` (an **editable install**) installs the package so that any change in `src/` shows up immediately, without reinstalling. In `__init__.py`, define the public interface: what people import.'),
          '# src/egypt_phone/__init__.py\nfrom .core import to_e164, is_valid\n__all__ = ["to_e164", "is_valid"]\n__version__ = "0.1.0"\n\n$ pip install -e .\n$ python -c "import egypt_phone; print(egypt_phone.to_e164(\'010 1234 5678\'))"', T)
      ],
      practice: [
        B('حوّل سكربتاً مفيداً لديك إلى حزمة بـ src layout.', 'Turn a useful script of yours into a package with the src layout.'),
        B('اكتب pyproject.toml كامل.', 'Write a complete pyproject.toml.'),
        B('ثبّته بـ pip install -e واستورده من مجلد آخر.', 'Install it with pip install -e and import it from another folder.'),
        B('حدد الواجهة العامة في __init__.py.', 'Define the public interface in __init__.py.')
      ],
      words: [
        W('src layout', 'هيكل الكود داخل مجلد src', 'a layout with the code inside an src folder', 'The src layout catches packaging mistakes.'),
        W('build backend', 'الأداة التي تبني الحزمة', 'the tool that builds the package', 'We use hatchling as the build backend.'),
        W('editable install', 'تثبيت تظهر فيه التعديلات فوراً', 'an install where code changes show immediately', 'Use an editable install while developing.'),
        W('public interface', 'ما ينبغي أن يستخدمه المستخدم من الحزمة', 'what users are meant to use from a package', 'Keep the public interface small.'),
        W('__all__', 'قائمة الأسماء العامة في الموديول', 'the list of public names in a module', '__all__ lists to_e164 and is_valid.')
      ],
      read: ['lib:Python Packaging User Guide', { lib: 'uv documentation', what: B('اقرأ «Building and publishing a package».', 'Read «Building and publishing a package».') }],
      challenge: B('أنشئ حزمة `egypt-phone` (أو شيئاً مفيداً لك) بـ src layout، وpyproject كامل، وواجهة عامة، واختبارات pytest، وتأكد أنها تعمل بعد pip install -e.', 'Create an `egypt-phone` package (or something useful to you) with the src layout, a complete pyproject, a public interface and pytest tests, and check it works after pip install -e.'),
      quiz: [
        Q(B('ميزة src layout:', 'The benefit of the src layout:'), [['الاختبارات تختبر الحزمة المثبتة', 'tests test the installed package'], ['أسرع', 'faster'], ['أقل ملفات', 'fewer files']], 0, B('تكتشف النواقص.', 'Catches missing files.')),
        Q(B('pip install -e .:', 'pip install -e .:'), [['تظهر تعديلاتك دون إعادة تثبيت', 'your edits show without reinstalling'], ['يمسح الحزمة', 'removes the package'], ['ينشر على PyPI', 'publishes to PyPI']], 0, B('editable.', 'Editable.')),
        Q(B('[project.scripts] يفعل:', '[project.scripts] creates:'), [['أمر في الطرفية', 'a terminal command'], ['اختبار', 'a test'], ['رخصة', 'a licence']], 0, B('console script.', 'A console script.'))
      ] },

    { title: B('البناء والإصدارات', 'Building and versions'),
      goal: B('تبني ملفات التوزيع وتدير رقم الإصدار بشكل صحيح.', 'Build the distribution files and manage the version number correctly.'),
      learn: [
        L(B('sdist وwheel', 'sdist and wheel'),
          B('`python -m build` (أو `uv build`) يُنتج ملفين في `dist/`: **sdist** (الكود المصدري .tar.gz) و**wheel** (.whl جاهز للتثبيت السريع). ويفضّل pip الـ wheel. افتح الـ wheel (فهو zip) وتأكد أن كل الملفات بداخله.', '`python -m build` (or `uv build`) produces two files in `dist/`: an **sdist** (the source, .tar.gz) and a **wheel** (.whl, ready for fast installation). pip prefers the wheel. Open the wheel (it is a zip) and check every file is inside.'),
          '$ python -m build\nSuccessfully built egypt_phone-0.1.0.tar.gz and egypt_phone-0.1.0-py3-none-any.whl\n$ python -m zipfile -l dist/egypt_phone-0.1.0-py3-none-any.whl', T),
        L(B('مصدر واحد للإصدار', 'One source for the version'),
          B('لا تكتب الإصدار في 3 أماكن. اجعله في pyproject، واقرأه في الكود بـ `importlib.metadata.version("egypt-phone")`. هكذا يكون `__version__` دائماً مطابقاً للحزمة المثبتة.', 'Do not write the version in 3 places. Keep it in pyproject and read it in code with `importlib.metadata.version("egypt-phone")`. Then `__version__` always matches the installed package.'),
          'from importlib.metadata import version, PackageNotFoundError\n\ntry:\n    __version__ = version("egypt-phone")\nexcept PackageNotFoundError:\n    __version__ = "0.0.0+local"   # running from source without installing\nprint(__version__)', R),
        L(B('أرقام الإصدارات', 'Version numbers'),
          B('semver: `1.4.2` = major.minor.patch. إصلاح ← patch. ميزة دون كسر التوافق ← minor. تغيير يكسر التوافق ← major. قبل 1.0 (`0.x`) يتوقع المستخدمون تغييرات. ولا يسمح PyPI بنشر الرقم نفسه مرتين.', 'Semver: `1.4.2` = major.minor.patch. A fix → patch. A non-breaking feature → minor. A breaking change → major. Before 1.0 (`0.x`), users expect changes. PyPI does not allow publishing the same number twice.'),
          'from packaging.version import Version  # pip install packaging\nVersion("1.10.0") > Version("1.9.3")  # True — not string comparison!', T)
      ],
      practice: [
        B('ابنِ الحزمة وافتح الـ wheel وانظر محتواه.', 'Build the package, open the wheel and look at its contents.'),
        B('اجعل __version__ يُقرأ من metadata.', 'Make __version__ read from metadata.'),
        B('حدّد رقم الإصدار التالي لـ 3 تغييرات مختلفة.', 'Decide the next version number for 3 different changes.'),
        B('ثبّت الـ wheel في venv نظيف وجرّبه.', 'Install the wheel in a clean venv and try it.')
      ],
      words: [
        W('sdist', 'توزيع الكود المصدري', 'a source distribution', 'The sdist contains the source files.'),
        W('wheel', 'ملف حزمة جاهز للتثبيت السريع', 'a ready-to-install package file', 'pip installs the wheel quickly.'),
        W('importlib.metadata', 'قراءة معلومات الحزم المثبتة', 'reading information about installed packages', 'Read the version with importlib.metadata.'),
        W('patch release', 'إصدار إصلاحات فقط', 'a release with fixes only', '0.1.1 is a patch release.'),
        W('dist folder', 'مجلد الملفات المبنية للنشر', 'the folder holding built files for publishing', 'Upload everything in the dist folder.')
      ],
      read: ['lib:Python Packaging User Guide', { lib: 'The Python Standard Library', what: B('اقرأ importlib.metadata.', 'Read importlib.metadata.') }],
      challenge: B('ابنِ الحزمة، وتأكد من محتوى الـ wheel، وثبّتها في venv نظيف، وطبّق semver على 3 إصدارات تجريبية (0.1.1، 0.2.0، 1.0.0) بـ CHANGELOG.', 'Build the package, check the wheel’s contents, install it in a clean venv, and apply semver to 3 practice releases (0.1.1, 0.2.0, 1.0.0) with a CHANGELOG.'),
      quiz: [
        Q(B('wheel هو:', 'A wheel is:'), [['ملف جاهز للتثبيت (.whl)', 'a ready-to-install file (.whl)'], ['الكود المصدري', 'the source code'], ['رخصة', 'a licence']], 0, B('أسرع.', 'Faster.')),
        Q(B('ميزة جديدة دون كسر التوافق من 1.4.2:', 'A non-breaking feature after 1.4.2:'), [['1.5.0', '1.5.0'], ['2.0.0', '2.0.0'], ['1.4.3', '1.4.3']], 0, B('minor.', 'Minor.')),
        Q(B('يُكتب الإصدار:', 'The version is written:'), [['في مكان واحد (pyproject)', 'in one place (pyproject)'], ['في كل ملف', 'in every file'], ['غير مهم', 'nowhere']], 0, B('مصدر واحد.', 'One source.'))
      ] },

    { title: B('أدوات سطر الأوامر', 'Command-line tools'),
      goal: B('تحوّل حزمتك إلى أداة طرفية محترمة.', 'Turn your package into a proper terminal tool.'),
      learn: [
        L(B('console script', 'The console script'),
          B('`[project.scripts]` يجعل pip ينشئ أمراً في الطرفية يشغّل دالة: `egypt-phone = "egypt_phone.cli:main"`. الدالة `main()` تقرأ المدخلات وتُرجع رمز خروج (0 نجاح).', '`[project.scripts]` makes pip create a terminal command that runs a function: `egypt-phone = "egypt_phone.cli:main"`. The `main()` function reads the inputs and returns an exit code (0 = success).'),
          'import argparse, sys\n\ndef to_e164(raw):\n    digits = "".join(c for c in raw if c.isdigit())\n    return "+20" + digits[1:] if digits.startswith("0") and len(digits) == 11 else None\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(prog="egypt-phone", description="Clean Egyptian mobile numbers")\n    parser.add_argument("numbers", nargs="+")\n    parser.add_argument("--strict", action="store_true", help="fail on any invalid number")\n    args = parser.parse_args(argv)\n    bad = 0\n    for n in args.numbers:\n        result = to_e164(n)\n        print(f"{n} -> {result or \'invalid\'}")\n        bad += result is None\n    return 1 if args.strict and bad else 0\n\nprint("exit code:", main(["010 1234 5678", "123", "--strict"]))', R),
        L(B('مدخلات من الـ pipe', 'Input from a pipe'),
          B('الأداة الطرفية المحترمة تقرأ من **stdin** إذا لم توجد مدخلات: `cat numbers.txt | egypt-phone -`. وتكتب النتائج إلى stdout والأخطاء إلى stderr، لكي تُربط بأدوات أخرى (وn8n Execute Command).', 'A proper terminal tool reads from **stdin** when no inputs are given: `cat numbers.txt | egypt-phone -`. It writes results to stdout and errors to stderr, so it chains with other tools (and n8n’s Execute Command).'),
          'import sys\nnumbers = args.numbers if args.numbers != ["-"] else [l.strip() for l in sys.stdin if l.strip()]\nprint("invalid:", n, file=sys.stderr)', T),
        L(B('اختبار الأداة', 'Testing the tool'),
          B('اجعل `main(argv)` تأخذ list لكي تختبرها دون طرفية: `assert main(["010…"]) == 0`. ولدى pytest الأداة `capsys` التي تلتقط ما طُبع. هكذا تكون الأداة كلها مغطاة باختبارات.', 'Make `main(argv)` accept a list so you can test it without a terminal: `assert main(["010…"]) == 0`. pytest’s `capsys` captures what was printed. The whole tool is then covered by tests.'),
          'def test_strict_fails(capsys):\n    assert main(["123", "--strict"]) == 1\n    assert "invalid" in capsys.readouterr().out', T)
      ],
      practice: [
        B('أنشئ console script لحزمتك.', 'Create a console script for your package.'),
        B('أضف القراءة من stdin بـ «-».', 'Add reading from stdin with «-».'),
        B('اكتب 4 اختبارات لـ main(argv) بـ capsys.', 'Write 4 tests for main(argv) with capsys.'),
        B('استدعِ الأداة من n8n Execute Command.', 'Call the tool from n8n’s Execute Command.')
      ],
      words: [
        W('console script', 'أمر طرفية يُنشأ من الحزمة', 'a terminal command created by a package', 'pip creates the console script.'),
        W('argv', 'قائمة مدخلات سطر الأوامر', 'the list of command-line arguments', 'Pass argv to main for testing.'),
        W('stdin', 'المدخل القياسي (من pipe مثلًا)', 'standard input (from a pipe, for example)', 'Read numbers from stdin.'),
        W('capsys', 'fixture في pytest يلتقط المطبوع', 'a pytest fixture capturing printed output', 'Check the output with capsys.'),
        W('pipe', 'توصيل مخرجات أمر إلى مدخلات أمر آخر', 'connecting one command’s output to another’s input', 'cat file | egypt-phone - uses a pipe.')
      ],
      read: ['lib:argparse Tutorial', 'lib:pytest documentation'],
      challenge: B('اجعل حزمتك أداة طرفية كاملة: أوامر ومساعدة واضحة، وstdin، ورمز خروج صحيح، وstderr للأخطاء، و6 اختبارات — وشغّلها من n8n على ملف أرقام.', 'Make your package a complete terminal tool: commands and clear help, stdin, correct exit codes, stderr for errors, and 6 tests — run it from n8n on a file of numbers.'),
      quiz: [
        Q(B('main(argv=None) تساعد في:', 'main(argv=None) helps with:'), [['الاختبار دون طرفية', 'testing without a terminal'], ['السرعة', 'speed'], ['الأمان', 'security']], 0, B('أعطها list.', 'Pass a list.')),
        Q(B('تُكتب الأخطاء إلى:', 'Errors are written to:'), [['stderr', 'stderr'], ['stdout', 'stdout'], ['ملف عشوائي', 'a random file']], 0, B('من أجل الـ pipes.', 'For pipes.')),
        Q(B('رمز خروج 1:', 'Exit code 1 means:'), [['فشل', 'failure'], ['نجاح', 'success'], ['غير مهم', 'nothing']], 0, B('0 = نجاح.', '0 = success.'))
      ] },

    { title: B('النشر على PyPI', 'Publishing on PyPI'),
      goal: B('تنشر الحزمة بأمان، والأفضل من GitHub Actions.', 'Publish the package safely, ideally from GitHub Actions.'),
      learn: [
        L(B('TestPyPI أولاً', 'TestPyPI first'),
          B('**TestPyPI** نسخة تجريبية من PyPI: انشر عليها أولاً، وثبّت منها في venv نظيف، وتأكد أن الـ README يظهر بشكل صحيح. ثم PyPI الحقيقي. فكّر في اسم غير مستخدم وتأكد منه على الموقع.', '**TestPyPI** is a practice copy of PyPI: publish there first, install from it in a clean venv, and check the README renders properly. Then the real PyPI. Choose an unused name and check it on the site.'),
          '$ uv publish --publish-url https://test.pypi.org/legacy/\n$ pip install --index-url https://test.pypi.org/simple/ egypt-phone', T),
        L(B('النشر الموثوق', 'Trusted publishing'),
          B('بدلاً من حفظ API token في GitHub، **trusted publishing**: تربط مشروع PyPI بـ workflow معيّن في الـ repo، ويثبت GitHub هويته دون أسرار. كلما أنشأت release (tag)، يبني الـ workflow وينشر وحده.', 'Instead of storing an API token in GitHub, use **trusted publishing**: link the PyPI project to a specific workflow in the repo, and GitHub proves its identity with no secrets. Each time you create a release (a tag), the workflow builds and publishes by itself.'),
          'on: { release: { types: [published] } }\njobs:\n  publish:\n    runs-on: ubuntu-latest\n    environment: pypi\n    permissions: { id-token: write }\n    steps:\n      - uses: actions/checkout@v4\n      - uses: astral-sh/setup-uv@v6\n      - run: uv build\n      - uses: pypa/gh-action-pypi-publish@release/v1', T),
        L(B('صفحة الحزمة', 'The package page'),
          B('يصبح الـ README صفحة الحزمة على PyPI (**long description**): وصف في سطر، وتثبيت، ومثال سريع، ورابط للتوثيق. و**classifiers** في pyproject (إصدارات بايثون، الرخصة، الحالة) تساعد الناس على إيجادها.', 'The README becomes the package page on PyPI (the **long description**): a one-line description, installation, a quick example and a docs link. **Classifiers** in pyproject (Python versions, licence, status) help people find it.'),
          'classifiers = [\n  "Programming Language :: Python :: 3.12",\n  "License :: OSI Approved :: MIT License",\n  "Development Status :: 4 - Beta",\n]', T)
      ],
      practice: [
        B('أنشئ حساب TestPyPI وانشر الحزمة عليه.', 'Create a TestPyPI account and publish the package there.'),
        B('ثبّتها من TestPyPI في venv نظيف.', 'Install it from TestPyPI in a clean venv.'),
        B('اكتب workflow نشر بـ trusted publishing (حتى لو لم تكن ستنشر نشراً حقيقياً بعد).', 'Write a publish workflow with trusted publishing (even if not publishing for real yet).'),
        B('حسّن الـ README كصفحة حزمة.', 'Improve the README as a package page.')
      ],
      words: [
        W('testpypi', 'نسخة تجريبية من PyPI', 'a practice copy of PyPI', 'Publish to TestPyPI first.'),
        W('trusted publishing', 'النشر من CI دون tokens محفوظة', 'publishing from CI without stored tokens', 'Trusted publishing removes the API token.'),
        W('long description', 'الوصف الطويل الذي يظهر في صفحة الحزمة', 'the long text shown on the package page', 'The README is the long description.'),
        W('classifier', 'وسم يصنّف الحزمة على PyPI', 'a tag classifying a package on PyPI', 'Add a classifier for Python 3.12.'),
        W('twine', 'أداة رفع الحزم على PyPI', 'a tool that uploads packages to PyPI', 'twine upload dist/* publishes it.')
      ],
      read: [{ t: 'PyPI: Trusted publishers', url: 'https://docs.pypi.org/trusted-publishers/', what: B('اقرأ الإعداد مع GitHub Actions.', 'Read the setup with GitHub Actions.') }, 'lib:Python Packaging User Guide'],
      challenge: B('انشر حزمتك على TestPyPI، وجهّز workflow نشر موثوق يعمل مع كل release، وREADME مناسباً لصفحة الحزمة — وإذا كنت مستعداً، فانشر 0.1.0 على PyPI الحقيقي.', 'Publish your package to TestPyPI, set up a trusted-publishing workflow that runs on each release, and a README fit for the package page — and if ready, publish 0.1.0 to the real PyPI.'),
      quiz: [
        Q(B('قبل PyPI الحقيقي:', 'Before the real PyPI:'), [['TestPyPI', 'TestPyPI'], ['لا يوجد', 'nothing'], ['GitHub Pages', 'GitHub Pages']], 0, B('تجربة.', 'Practice.')),
        Q(B('trusted publishing يوفّر:', 'Trusted publishing removes:'), [['حفظ tokens كأسرار', 'storing tokens as secrets'], ['الاختبارات', 'tests'], ['الـ README', 'the README']], 0, B('هوية من GitHub.', 'Identity from GitHub.')),
        Q(B('صفحة الحزمة على PyPI من:', 'The PyPI package page comes from:'), [['الـ README', 'the README'], ['الكود', 'the code'], ['الرخصة', 'the licence']], 0, B('long description.', 'The long description.'))
      ] },

    { title: B('صيانة الحزمة', 'Maintaining the package'),
      goal: B('تطوّر الحزمة دون أن تكسر المستخدمين.', 'Evolve the package without breaking its users.'),
      learn: [
        L(B('تحذير قبل الحذف', 'Warn before removing'),
          B('لا تحذف دالة فجأة. في إصدار minor، اجعلها تطلق **DeprecationWarning** بـ `warnings.warn` وتذكر البديل، واحذفها في الإصدار الـ major التالي. يرى المستخدمون التحذير في اختباراتهم فيستعدون.', 'Do not remove a function suddenly. In a minor release, make it emit a **DeprecationWarning** with `warnings.warn` naming the replacement, and remove it in the next major release. Users see the warning in their tests and prepare.'),
          'import warnings\n\ndef clean(number):\n    warnings.warn("clean() is deprecated; use to_e164() instead", DeprecationWarning, stacklevel=2)\n    return number.strip()\n\nwith warnings.catch_warnings(record=True) as caught:\n    warnings.simplefilter("always")\n    clean(" 010 ")\nprint(caught[0].category.__name__, "-", caught[0].message)', R),
        L(B('مصفوفة CI', 'A CI matrix'),
          B('اختبر على كل إصدارات بايثون التي تدعمها (**CI matrix**): من 3.10 إلى 3.13، وكذلك ويندوز ولينكس إذا كانت الحزمة تتعامل مع الملفات. غير المختبَر غير مدعوم.', 'Test on every Python version you support (a **CI matrix**): 3.10 to 3.13, plus Windows and Linux if the package deals with files. What is not tested is not supported.'),
          'strategy:\n  matrix:\n    python: ["3.10", "3.11", "3.12", "3.13"]\n    os: [ubuntu-latest, windows-latest]\nsteps:\n  - uses: actions/setup-python@v5\n    with: { python-version: "${{ matrix.python }}" }\n  - run: pip install -e .[test] && pytest', T),
        L(B('المساهمات والإصدارات', 'Contributions and releases'),
          B('ملفات تسهّل الصيانة: CHANGELOG (Keep a Changelog)، وCONTRIBUTING (كيف تشارك)، وقوالب issues، وdependabot للاعتماديات. ومع كل release: حدّث CHANGELOG، ورقم الإصدار، وtag، ثم ينشر الـ workflow.', 'Files that ease maintenance: a CHANGELOG (Keep a Changelog), CONTRIBUTING (how to contribute), issue templates, and dependabot for dependencies. Each release: update the CHANGELOG, bump the version, tag, and the workflow publishes.'),
          'release checklist: tests green on the matrix → CHANGELOG → version bump → tag v0.2.0 → GitHub release → auto-publish', T)
      ],
      practice: [
        B('أضف DeprecationWarning لدالة ستُحذف.', 'Add a DeprecationWarning to a function you will remove.'),
        B('أنشئ CI matrix لـ 3 إصدارات بايثون.', 'Set up a CI matrix for 3 Python versions.'),
        B('اكتب CONTRIBUTING قصيراً.', 'Write a short CONTRIBUTING file.'),
        B('أنشئ release تجريبياً بالـ checklist.', 'Do a practice release with the checklist.')
      ],
      words: [
        W('deprecationwarning', 'تحذير من أن شيئاً سيُحذف', 'a warning that something will be removed', 'Raise a DeprecationWarning for one minor release.'),
        W('warnings.warn', 'دالة إطلاق تحذير', 'the function that issues a warning', 'warnings.warn names the replacement.'),
        W('ci matrix', 'تشغيل الاختبارات على تركيبات من الإصدارات والأنظمة', 'running tests across combinations of versions and systems', 'The CI matrix covers Python 3.10–3.13.'),
        W('supported versions', 'إصدارات بايثون التي تدعمها الحزمة', 'the Python versions a package supports', 'List the supported versions in the README.'),
        W('stacklevel', 'يجعل التحذير يشير إلى سطر المستخدم', 'makes a warning point at the caller’s line', 'Use stacklevel=2 in deprecation warnings.')
      ],
      read: ['lib:GitHub Actions: Building and testing Python', { lib: 'The Python Standard Library', what: B('اقرأ صفحة warnings.', 'Read the warnings page.') }],
      challenge: B('جهّز حزمتك للصيانة: CI matrix (3 إصدارات × نظامين)، وCHANGELOG وCONTRIBUTING، ودالة deprecated بتحذير، وrelease 0.2.0 بالـ checklist.', 'Prepare your package for maintenance: a CI matrix (3 versions × two systems), a CHANGELOG and CONTRIBUTING, a deprecated function with a warning, and a 0.2.0 release following the checklist.'),
      quiz: [
        Q(B('تريد حذف دالة:', 'You want to remove a function:'), [['تحذير في minor ثم حذف في major', 'warn in a minor, remove in a major'], ['احذفها فوراً', 'delete it at once'], ['اتركها للأبد', 'keep it forever']], 0, B('مهلة.', 'A grace period.')),
        Q(B('CI matrix يختبر:', 'A CI matrix tests:'), [['كل الإصدارات والأنظمة المدعومة', 'every supported version and system'], ['إصدار واحد', 'one version'], ['التوثيق فقط', 'only docs']], 0, B('المدعوم = مختبَر.', 'Supported = tested.')),
        Q(B('stacklevel=2:', 'stacklevel=2:'), [['يشير التحذير إلى سطر المستخدم', 'the warning points to the user’s line'], ['يكرر التحذير', 'repeats the warning'], ['يخفيه', 'hides it']], 0, B('أوضح.', 'Clearer.'))
      ] },

    { title: B('مراجعة الشهر السابع ومشروعه', 'Month 7 review and project'),
      goal: B('بايثون متقدم في حزمة منشورة.', 'Advanced Python in a published package.'),
      review: [
        B('closures وdecorators وgenerators وiterators وfunctools (أسبوع 25).', 'Closures, decorators, generators, iterators and functools (week 25).'),
        B('context managers وdataclasses متقدمة وtyping وmypy (أسبوع 26).', 'Context managers, advanced dataclasses, typing and mypy (week 26).'),
        B('threads وprocesses وasyncio والطوابير (أسبوع 27).', 'Threads, processes, asyncio and queues (week 27).'),
        B('src layout وpyproject والبناء والإصدارات وأداة الطرفية.', 'The src layout, pyproject, building, versions and the terminal tool.'),
        B('النشر الموثوق والصيانة والتحذيرات وCI matrix.', 'Trusted publishing, maintenance, warnings and the CI matrix.')
      ],
      project: B('مشروع الشهر السابع: حزمة أتمتة مفيدة (مثلاً `egypt-phone` أو `n8n-helpers` أو `invoice-tools`) فيها: decorators retry/timed، وdataclasses typed بـ mypy strict، وجزء async بطابور وعمّال، وأداة طرفية بـ stdin، واختبارات pytest، وCI matrix، وCHANGELOG، ومنشورة على TestPyPI (أو PyPI) بـ trusted publishing.', 'Month 7 project: a useful automation package (e.g. `egypt-phone`, `n8n-helpers` or `invoice-tools`) with: retry/timed decorators, typed dataclasses under mypy strict, an async part with a queue and workers, a terminal tool with stdin, pytest tests, a CI matrix, a CHANGELOG, published to TestPyPI (or PyPI) with trusted publishing.'),
      test: [
        Q(B('nonlocal لـ:', 'nonlocal is for:'), [['تعديل متغير من الدالة الخارجية', 'modifying an outer function’s variable'], ['متغير عام', 'a global variable'], ['import', 'importing']], 0, B('closures.', 'Closures.')),
        Q(B('decorator بمعاملات يحتاج:', 'A decorator with arguments needs:'), [['factory', 'a factory'], ['class', 'a class'], ['lambda', 'a lambda']], 0, B('3 طبقات.', '3 layers.')),
        Q(B('@contextmanager: الكود بعد yield:', '@contextmanager: code after yield:'), [['تنظيف', 'clean-up'], ['لا يُنفَّذ', 'never runs'], ['قبل with', 'runs before with']], 0, B('finally.', 'Finally.')),
        Q(B('dataclass frozen:', 'A frozen dataclass:'), [['لا يمكن تعديله', 'cannot be changed'], ['أبطأ', 'is slower'], ['بدون حقول', 'has no fields']], 0, B('immutable.', 'Immutable.')),
        Q(B('Protocol:', 'Protocol:'), [['توافق بالشكل', 'compatibility by shape'], ['وراثة إجبارية', 'forced inheritance'], ['اختبار', 'a test']], 0, B('structural.', 'Structural.')),
        Q(B('حساب ثقيل متوازٍ:', 'Heavy parallel computation:'), [['ProcessPoolExecutor', 'ProcessPoolExecutor'], ['ThreadPoolExecutor', 'ThreadPoolExecutor'], ['asyncio.sleep', 'asyncio.sleep']], 0, B('GIL.', 'The GIL.')),
        Q(B('asyncio.Semaphore:', 'asyncio.Semaphore:'), [['يحدد المهام المتزامنة', 'limits concurrent tasks'], ['يوقف البرنامج', 'stops the program'], ['يسرّع الحساب', 'speeds up maths']], 0, B('حد.', 'A limit.')),
        Q(B('src layout يحمي من:', 'The src layout protects against:'), [['ملفات ناقصة من الحزمة', 'files missing from the package'], ['الفيروسات', 'viruses'], ['البطء', 'slowness']], 0, B('اختبار المثبَّت.', 'Testing the installed copy.')),
        Q(B('wheel:', 'A wheel is:'), [['ملف تثبيت جاهز', 'a ready install file'], ['الكود المصدري', 'the source'], ['CI', 'CI']], 0, B('.whl.', '.whl.')),
        Q(B('console script يُعرَّف في:', 'A console script is defined in:'), [['[project.scripts]', '[project.scripts]'], ['README', 'README'], ['LICENSE', 'LICENSE']], 0, B('pyproject.', 'pyproject.')),
        Q(B('trusted publishing:', 'Trusted publishing:'), [['نشر من CI دون tokens', 'publishing from CI without tokens'], ['نشر يدوي', 'manual publishing'], ['نشر على GitHub Pages', 'publishing to GitHub Pages']], 0, B('أمان.', 'Security.')),
        Q(B('دالة ستُحذف:', 'A function to be removed:'), [['DeprecationWarning أولاً', 'a DeprecationWarning first'], ['حذف فوري', 'immediate deletion'], ['تغيير اسمها سراً', 'secret renaming']], 0, B('مهلة.', 'A grace period.'))
      ] }
  ]
};
