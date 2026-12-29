// Python week 7, day 4 — virtual environments with venv, VS Code interpreter, uv projects, lock file, single-file scripts.
// Checked 2026-12-29: docs.python.org/3/library/venv.html, docs.astral.sh/uv (0.14.0). venv and "uv init / run / sync / tree" were run on Windows 11.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('لكل مشروع بيئته: `venv` و`uv`', 'Each project has its own environment: `venv` and `uv`'),
  goal: B('تنشئ بيئة معزولة لكل مشروع وتفعّلها وتختارها في VS Code، وتعيد بناءها على جهاز آخر، ثم تفعل ذلك كله أسرع بـ `uv`.',
    'Make an isolated environment for each project, activate it, choose it in VS Code and rebuild it on another machine, then do all of it faster with `uv`.'),
  learn: [
    L(B('المشكلة: مشروعان وإصداران', 'The problem: two projects, two versions'),
      B('مشروع العميل الأول جُرّب على `openpyxl 3.0`، ومشروع الثاني يحتاج إلى `3.1`. بايثون الواحدة لا تحمل إلا إصداراً واحداً من كل حزمة، فتحديث الثاني قد يكسر الأول.\n\n**البيئة الافتراضية** مجلد صغير داخل المشروع، اسمه المعتاد `.venv`، فيه بايثون خاصة به وحزمه وحده. تحذفه وتعيد بناءه في دقيقة من `requirements.txt`، لذلك لا يُنسخ ولا يُرفع إلى Git.\n\nقاعدة بسيطة: لا تثبّت شيئاً في بايثون الجهاز. كل مشروع يبدأ ببيئته.',
        'The project of the first client was tried on `openpyxl 3.0`, and the second one needs `3.1`. One Python holds only one version of each package, so updating for the second may break the first.\n\nA **virtual environment** is a small folder inside the project, usually called `.venv`, with a Python of its own and only its own packages. You can delete it and rebuild it in a minute from `requirements.txt`, so it is never copied or put in Git.\n\nA simple rule: install nothing in the Python of the machine. Every project starts with its environment.'),
      `import sys

def inside_venv() -> bool:
    """True when this Python belongs to a virtual environment."""
    return sys.prefix != sys.base_prefix

print("inside a venv:", inside_venv())
print("this Python:", sys.version.split()[0])
# print(sys.executable)      # on your machine: which python.exe is running?`, null, { run: 1 }),
    L(B('أنشئ، فعّل، ثبّت', 'Create, activate, install'),
      B('ثلاثة أوامر في مجلد المشروع. بعد التفعيل يظهر `(.venv)` في أول السطر، وتصبح `python` هي بايثون هذا المشروع **في هذه النافذة فقط**.\n\nإذا رفضت PowerShell التفعيل برسالة عن `running scripts is disabled` فاكتب هذا الأمر مرة واحدة لحسابك: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`. يسمح للملفات المكتوبة على جهازك أن تعمل.\n\nوالتفعيل للراحة فقط: تستطيع دائماً أن تشغّل بايثون البيئة بمسارها `.venv\\Scripts\\python.exe`. وهذا ما تستعمله في المهام المجدولة.',
        'Three commands in the folder of the project. After activation, `(.venv)` shows at the start of the line, and `python` becomes the Python of this project **in this window only**.\n\nIf PowerShell refuses with a message about `running scripts is disabled`, type this once for your account: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`. It lets files written on your machine run.\n\nActivation is only for comfort: you can always run the Python of the environment by its path, `.venv\\Scripts\\python.exe`. That is what you use in scheduled tasks.'),
      `cd sales-report
python -m venv .venv

.venv\\Scripts\\Activate.ps1            # Windows PowerShell
source .venv/bin/activate             # macOS and Linux

(.venv) python -m pip install -r requirements.txt
(.venv) python main.py
(.venv) deactivate                    # leave the environment`,
      B('إذا نقلت مجلد المشروع إلى مكان آخر فاحذف `.venv` وأنشئها من جديد، لأن فيها مسارات كاملة للمكان القديم.', 'If you move the project folder, delete `.venv` and make it again, because it holds full paths to the old place.')),
    L(B('VS Code يجب أن يختار البيئة نفسها', 'VS Code must choose the same environment'),
      B('افتح **مجلد** المشروع وليس الملف وحده. يجد VS Code عادة `.venv` ويختارها من نفسه. وإذا لم يفعل: `Ctrl+Shift+P` ثم `Python: Select Interpreter` واختر التي فيها `.venv`. تجد البايثون المختارة في الشريط الأسفل.\n\nأشهر علامة على أن الاختيار خطأ: ثبّتّ الحزمة، والبرنامج يعمل من الطرفية، ولكن زر التشغيل يعطي `ModuleNotFoundError`، أو يظهر خط تحت `import`.\n\nوتستطيع أن تنشئ البيئة من داخله أيضاً: `Python: Create Environment`.',
        'Open the project **folder** and not the file alone. VS Code usually finds `.venv` and chooses it by itself. If not: `Ctrl+Shift+P`, then `Python: Select Interpreter`, and pick the one with `.venv`. The chosen Python shows in the bar at the bottom.\n\nThe best-known sign of a wrong choice: you installed the package and the program works from the terminal, but the run button gives a `ModuleNotFoundError`, or a line shows under the `import`.\n\nYou can make the environment from inside it too: `Python: Create Environment`.'),
      `# who_runs.py - run it with the button, then from the terminal, and compare
import sys
from pathlib import Path

print("python :", sys.executable)
print("venv   :", sys.prefix != sys.base_prefix)
print("folder :", Path.cwd())`),
    L(B('`uv`: الأدوات كلها في برنامج واحد', '`uv`: all the tools in one program'),
      B('`uv` برنامج حديث وسريع جداً يقوم بعمل `venv` و`pip` معاً، ويجلب بايثون نفسها إذا لم تكن موجودة. يستعمله كثير من المشاريع الجديدة.\n\n- `uv init --no-package` ينشئ مشروعاً بسيطاً: `main.py` و`pyproject.toml`.\n- `uv add requests` يثبّت الحزمة **ويكتبها** في `pyproject.toml` و`uv.lock`.\n- `uv run main.py` يشغّل داخل البيئة، وينشئها إذا غابت. لا تحتاج إلى تفعيل.\n\nدون `--no-package` ينشئ شكلاً للحزم، ويضع الملفات في `src`، ويكتب اسمك وبريدك من إعدادات Git في `pyproject.toml`. انتبه لذلك قبل أن تنشر المشروع.\n\nوتعلم `venv` و`pip` لا يضيع: ستجدهما في كل شرح وكل خادم.',
        '`uv` is a modern and very fast program that does the work of `venv` and `pip` together, and even fetches Python itself if it is missing. Many new projects use it.\n\n- `uv init --no-package` makes a simple project: `main.py` and `pyproject.toml`.\n- `uv add requests` installs the package **and records it** in `pyproject.toml` and `uv.lock`.\n- `uv run main.py` runs inside the environment, and makes it if it is missing. You need no activation.\n\nWithout `--no-package` it makes the shape of a package with the files in `src`, and writes your name and email from the Git settings into `pyproject.toml`. Watch for that before you publish the project.\n\nLearning `venv` and `pip` is not wasted: you will find them in every tutorial and on every server.'),
      `winget install --id=astral-sh.uv -e       # Windows, once

uv init --no-package sales-report
cd sales-report
uv add requests openpyxl
uv run main.py
uv tree                                   # what came with what?

# pyproject.toml after this:
[project]
name = "sales-report"
version = "0.1.0"
requires-python = ">=3.14"
dependencies = [
    "openpyxl>=3.1.5",
    "requests>=2.34.2",
]`, null, { lang: 'text' }),
    L(B('ملف القفل: البيئة نفسها في كل مكان', 'The lock file: the same environment everywhere'),
      B('في `pyproject.toml` تكتب ما **تطلبه** بمجال واسع. وفي `uv.lock` يكتب البرنامج ما **ثُبّت فعلاً**: كل حزمة وكل تابع، بالإصدار الدقيق والبصمة.\n\n- يُرفع `uv.lock` إلى Git ولا يُعدَّل باليد.\n- على جهاز آخر يكفي `uv sync`.\n- `uv lock --upgrade-package requests` يحدّث حزمة واحدة ويترك الباقي.\n\nوللأداة التي هي ملف واحد يكتب `uv add --script tool.py rich` الحزم في تعليق في أول الملف نفسه. ثم يشغّلها أي شخص عنده `uv` بالأمر `uv run tool.py` دون أي تجهيز.',
        'In `pyproject.toml` you write what you **ask for**, as a wide range. In `uv.lock` the program writes what was **really installed**: every package and every dependency, with the exact version and fingerprint.\n\n- `uv.lock` goes into Git and is not edited by hand.\n- On another machine, `uv sync` is enough.\n- `uv lock --upgrade-package requests` updates one package and leaves the rest.\n\nFor a tool that is one file, `uv add --script tool.py rich` writes the packages in a comment at the top of the file itself. Then anyone who has `uv` runs it with `uv run tool.py` and prepares nothing.'),
      `# tool.py - one file that carries its own list of packages
# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "rich",
# ]
# ///
from rich import print

print("[bold green]Ready[/bold green]")

# in the terminal:  uv run tool.py`, null, { show: 1 })
  ],
  practice: [
    P('أنشئ مجلداً جديداً وبيئة فيه وفعّلها، ثم شغّل `python -c "import sys; print(sys.prefix)"`.', 'Make a new folder with an environment in it, activate it, then run `python -c "import sys; print(sys.prefix)"`.', 'ترى مسار `.venv` في مجلدك.', 'You see the path of `.venv` in your folder.'),
    P('ثبّت `rich` داخل البيئة، ثم افتح نافذة جديدة دون تفعيل وجرّب `import rich`.', 'Install `rich` inside the environment, then open a new window with no activation and try `import rich`.', 'في النافذة الجديدة يظهر `ModuleNotFoundError`. هذا هو العزل.', 'In the new window you get a `ModuleNotFoundError`. That is the isolation.'),
    P('احذف مجلد `.venv` كله، ثم أعد بناءه من `requirements.txt` وشغّل البرنامج.', 'Delete the whole `.venv` folder, then rebuild it from `requirements.txt` and run the program.', 'إذا نقصت حزمة فهي غير مكتوبة في الملف. أضفها.', 'If a package is missing, it was not written in the file. Add it.'),
    P('شغّل `who_runs.py` بزر VS Code ثم من الطرفية وقارن السطر الأول.', 'Run `who_runs.py` with the VS Code button, then from the terminal, and compare the first line.', 'يجب أن يكون المسار نفسه. وإن اختلف فاختر البايثون الصحيحة.', 'The path should be the same. If not, choose the right Python.'),
    P('إذا كان `uv` عندك: أنشئ مشروعاً بـ `uv init --no-package`، وافتح كل ملف أنشأه.', 'If you have `uv`: make a project with `uv init --no-package` and open every file it made.', 'منها `.gitignore` فيه `.venv`، و`.python-version` فيه رقم بايثون.', 'Among them are `.gitignore`, which holds `.venv`, and `.python-version` with the Python number.'),
    P('اكتب في ملف `SETUP.md` الخطوات الأربع التي يحتاج إليها زميل ليشغّل مشروعك من الصفر.', 'Write in a file `SETUP.md` the four steps a colleague needs to run your project from nothing.', 'أنشئ البيئة، فعّلها، ثبّت من الملف، شغّل.', 'Create the environment, activate it, install from the file, run.')
  ],
  drills: [
    M(B('أنت في مجلد المشروع. أنشئ بيئة افتراضية اسمها `.venv`.', 'You are in the project folder. Make a virtual environment called `.venv`.'),
      ['python -m venv .venv', 'py -m venv .venv', 'python3 -m venv .venv'], [B('الخيار `-m` يشغّل وحدة، واسم الوحدة هنا `venv`.', 'The option `-m` runs a module, and the module here is `venv`.'), B('اسم الوحدة أولاً ثم اسم المجلد.', 'The name of the module first, then the name of the folder.')]),
    M(B('فعّل البيئة `.venv` في PowerShell على Windows.', 'Activate the environment `.venv` in PowerShell on Windows.'),
      ['.venv\\Scripts\\Activate.ps1', '.\\.venv\\Scripts\\Activate.ps1', '.venv\\Scripts\\activate', '.\\.venv\\Scripts\\activate', '.venv\\Scripts\\activate.ps1', '.\\.venv\\Scripts\\activate.ps1', '& .\\.venv\\Scripts\\Activate.ps1', '.venv/Scripts/Activate.ps1', './.venv/Scripts/Activate.ps1'], [B('الملف داخل `.venv` في مجلد `Scripts`.', 'The file is inside `.venv`, in the folder `Scripts`.'), B('اسم الملف `Activate.ps1`.', 'The file is called `Activate.ps1`.')], '(.venv) PS C:\\projects\\sales-report>'),
    M(B('مشروعك يعمل بـ `uv`. أضف إليه الحزمة `requests` بحيث تُكتب في ملفاته.', 'Your project uses `uv`. Add the package `requests` to it so that it is recorded in its files.'),
      ['uv add requests'], [B('الأمر `uv pip install` يثبّت دون أن يسجل. نريد الآخر.', '`uv pip install` installs without recording. We want the other one.'), B('الكلمة الإنجليزية لـ «أضف».', 'The word is “add”.')], 'Resolved 6 packages in 212ms\nInstalled 5 packages in 38ms\n + requests==2.34.2\n ...'),
    D(B('اكتب `activate_command(system)` تعيد أمر التفعيل: لـ `"windows"` و`"linux"` و`"mac"`، و`None` لغيرها.', 'Write `activate_command(system)` that returns the activation command for `"windows"`, `"linux"` and `"mac"`, and `None` for anything else.'),
      'def activate_command(system):\n    pass\n', { test: 'w = activate_command("windows")\nassert w == ".venv\\\\Scripts\\\\Activate.ps1", str(w)\nassert activate_command("linux") == "source .venv/bin/activate"\nassert activate_command("mac") == activate_command("linux")\nassert activate_command("tv") is None' },
      [B('الشرطة المائلة في نص بايثون تُكتب مرتين، أو ضع `r` قبل النص.', 'A backslash in a Python text is written twice, or put `r` before the text.'), B('قاموس مع `get` يكفي.', 'A dictionary with `get` is enough.')],
      'def activate_command(system):\n    unix = "source .venv/bin/activate"\n    return {"windows": r".venv\\Scripts\\Activate.ps1", "linux": unix, "mac": unix}.get(system)\n'),
    D(B('اكتب `missing(needed, installed)` تعيد قائمة مرتبة بالحزم الناقصة. الحروف الكبيرة لا تهم، والشرطة السفلية تساوي العادية.', 'Write `missing(needed, installed)` that returns a sorted list of the missing packages. Capitals do not matter, and an underscore equals a dash.'),
      'def missing(needed, installed):\n    return sorted(set(needed) - set(installed))\n', { test: 'assert missing(["requests", "rich"], ["rich"]) == ["requests"]\nassert missing(["Python_Dotenv"], ["python-dotenv"]) == [], "these are the same package"\nassert missing(["Rich", "openpyxl"], ["requests"]) == ["openpyxl", "rich"]' },
      [B('وحّد شكل كل اسم قبل المقارنة.', 'Bring every name to one form before comparing.'), B('`name.lower().replace("_", "-")`', '`name.lower().replace("_", "-")`')],
      'def missing(needed, installed):\n    def clean(names):\n        return {name.lower().replace("_", "-") for name in names}\n    return sorted(clean(needed) - clean(installed))\n')
  ],
  code: [
    C(B('خطوات كل مشروع جديد', 'The steps of every new project'),
      `mkdir invoice-tool
cd invoice-tool
python -m venv .venv
.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip
python -m pip install openpyxl==3.1.5
python -m pip freeze > requirements.txt
code .`, {}),
    C(B('هل البيئة جاهزة لهذا المشروع؟', 'Is this environment ready for the project?'),
      `import sys
from importlib.metadata import distributions

NEEDED = {"requests": "2.34.2", "openpyxl": "3.1.5"}
have = {dist.metadata["Name"].lower(): dist.version for dist in distributions()}

print("venv:", "yes" if sys.prefix != sys.base_prefix else "NO - activate it first")
for name, want in NEEDED.items():
    got = have.get(name)
    if got is None:
        print(f"{name}: missing")
    elif got != want:
        print(f"{name}: {got}, the project was tried on {want}")
    else:
        print(f"{name}: ok")`)
  ],
  words: [
    W('virtual environment', 'مجلد فيه بايثون وحزم لمشروع واحد', 'a folder with a Python and packages for one project', '.venv'),
    W('venv', 'الوحدة التي تنشئ البيئة الافتراضية', 'the module that makes a virtual environment', 'python -m venv .venv'),
    W('activate', 'جعل النافذة تستعمل بايثون المشروع', 'to make the window use the project\'s Python', '.venv\\Scripts\\Activate.ps1'),
    W('interpreter path', 'مكان بايثون التي تعمل الآن', 'the place of the Python that is running', 'print(sys.executable)'),
    W('uv', 'أداة سريعة للبيئات والحزم معاً', 'a fast tool for environments and packages', 'uv run main.py'),
    W('pyproject.toml', 'ملف يصف المشروع وما يحتاج إليه', 'a file that describes a project and its needs', 'dependencies = ["requests>=2.34.2"]'),
    W('lock file', 'ملف بكل ما ثُبّت بإصداره الدقيق', 'a file with everything installed, at exact versions', 'uv.lock')
  ],
  read: [
    R('Python docs: venv', 'https://docs.python.org/3/library/venv.html', 'اقرأ «Creating virtual environments» وجدول التفعيل.', 'Read “Creating virtual environments” and the activation table.'),
    R('uv: Working on projects', 'https://docs.astral.sh/uv/guides/projects/', 'الدليل القصير الرسمي لكل ما في الدرس الرابع.', 'The short official guide to everything in lesson four.')
  ],
  challenge: B('خذ مشروع المصروفات، وأنشئ له بيئة، وثبّت `rich`، واجعل `list` تعرض جدولاً ملوناً. ثم اجعل البرنامج يعمل أيضاً إذا لم تكن `rich` مثبتة، بالجدول القديم. استعمل `importlib.util.find_spec`.',
    'Take the expense project, make an environment for it, install `rich`, and have `list` show a coloured table. Then make the program work without `rich` too, with the old table. Use `importlib.util.find_spec`.'),
  quiz: [
    Q(B('لماذا بيئة لكل مشروع؟', 'Why one environment per project?'), [B('كي لا تتعارض إصدارات الحزم', 'So that package versions do not clash'), B('كي يعمل البرنامج أسرع', 'So that the program runs faster'), B('كي لا يحتاج إلى بايثون', 'So that it does not need Python'), B('كي يعمل دون إنترنت', 'So that it works with no internet')], B('بايثون الواحدة تحمل إصداراً واحداً من كل حزمة.', 'One Python holds one version of each package.')),
    Q(B('هل ترفع `.venv` إلى Git؟', 'Do you put `.venv` in Git?'), [B('لا، يُعاد بناؤها من الملف', 'No, it is rebuilt from the file'), B('نعم، حتى تعمل عند غيري', 'Yes, so that it works for others'), B('نعم، ولكن مضغوطة', 'Yes, but as a compressed file'), B('لا، لأنها ملف سري', 'No, because it is a secret file')], B('كبيرة وخاصة بجهازك ومساراته. ترفع `requirements.txt` أو `uv.lock` بدلاً منها.', 'It is large and tied to your machine and its paths. Put `requirements.txt` or `uv.lock` there.')),
    T(B('الكلمة التي تظهر بين قوسين في أول سطر الطرفية بعد التفعيل:', 'The word shown in brackets at the start of the terminal line after activation:'), ['.venv', '(.venv)', 'venv', '(venv)'], B('هو اسم مجلد البيئة. وإذا لم يظهر فأنت خارجها.', 'It is the name of the environment folder. If it does not show, you are outside it.')),
    Q(B('ثبّتّ `rich` والبرنامج يعمل من الطرفية، وزر VS Code يعطي `ModuleNotFoundError`. ما السبب؟', 'You installed `rich` and the program works from the terminal, but the VS Code button gives a `ModuleNotFoundError`. Why?'), [B('VS Code يستعمل بايثون أخرى', 'VS Code uses another Python'), B('زر التشغيل لا يدعم الحزم', 'The run button has no packages'), B('الحزمة ثُبّتت ناقصة', 'The package is half installed'), B('الملف لم يُحفظ بعد', 'The file has not been saved yet')], B('اختر التي فيها `.venv` من `Python: Select Interpreter`.', 'Choose the one with `.venv` in `Python: Select Interpreter`.')),
    Q(B('كيف تعرف من داخل بايثون أنك في بيئة افتراضية؟', 'How do you know from inside Python that you are in a virtual environment?'), ['sys.prefix != sys.base_prefix', 'sys.version == "venv"', 'sys.argv[0] == ".venv"', 'len(sys.path) > len(sys.argv)'], B('داخل البيئة يشير `prefix` إلى مجلدها، و`base_prefix` إلى بايثون الأصلية.', 'Inside one, `prefix` points to its folder and `base_prefix` to the original Python.')),
    Q(B('ما الفرق بين `pyproject.toml` و`uv.lock`؟', 'What is the difference between `pyproject.toml` and `uv.lock`?'), [B('الأول ما تطلبه، والثاني ما ثُبّت', 'What you ask for, and what was installed'), B('الأول للأسرار، والثاني للحزم', 'One is for secrets, the other for packages'), B('الأول لـ Windows، والثاني لـ Linux', 'One is for Windows, the other for Linux'), B('لا فرق، والثاني نسخة احتياطية', 'None; the second is a backup copy')], B('تكتب الأول بمجالات، ويكتب البرنامج الثاني بإصدارات دقيقة وبصمات.', 'You write the first with ranges, and the program writes the second with exact versions and fingerprints.')),
    T(B('الأمر في `uv` الذي يشغّل `main.py` داخل بيئة المشروع دون تفعيل:', 'The `uv` command that runs `main.py` in the project environment with no activation:'), ['uv run main.py', 'uv run python main.py'], B('ينشئ البيئة إذا غابت، ويتأكد أنها تطابق ملف القفل، ثم يشغّل.', 'It makes the environment if it is missing, checks that it matches the lock file, then runs.')),
    Q(B('مهمة مجدولة في Windows تشغّل برنامجك. أي بايثون تكتب فيها؟', 'A scheduled task in Windows runs your program. Which Python do you put in it?'), [B('مسار `python.exe` داخل `.venv`', 'The path of `python.exe` in `.venv`'), B('كلمة `python` وحدها دون مسار', 'The word `python` with no path'), B('مسار ملف `Activate.ps1`', 'The path of `Activate.ps1`'), B('مسار برنامج VS Code', 'The path of VS Code')], B('المهمة تعمل في نافذة جديدة لا تفعيل فيها، والمسار الكامل يكفي.', 'The task runs in a new window with no activation, and the full path is enough.')),
    O(B('رتّب تشغيل مشروع وصلك من زميل.', 'Put the steps of running a project from a colleague in order.'), [B('افتح مجلد المشروع في الطرفية', 'Open the project folder in the terminal'), B('أنشئ `.venv`', 'Make `.venv`'), B('فعّلها', 'Activate it'), B('ثبّت من `requirements.txt`', 'Install from `requirements.txt`'), B('شغّل `main.py`', 'Run `main.py`')], B('إذا ثبّتّ قبل التفعيل ذهبت الحزم إلى بايثون الجهاز.', 'If you install before activating, the packages go to the Python of the machine.'))
  ]
};
