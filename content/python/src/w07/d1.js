// Python week 7, day 1 — import forms, your own module, one load only, __name__, shadowing, ModuleNotFoundError. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`import` ووحداتك أنت', '`import` and your own modules'),
  goal: B('تعرف أشكال `import` ومتى تستعمل كلاً منها، وتقسّم برنامجك إلى ملفين، وتفهم أين تبحث بايثون عن الوحدة، ولماذا لا تجدها أحياناً.',
    'Know the forms of `import` and when to use each, split your program into two files, and understand where Python looks for a module and why it sometimes cannot find it.'),
  learn: [
    L(B('أشكال الاستيراد', 'The forms of import'),
      B('**الوحدة** ملف بايثون فيه أشياء جاهزة للاستعمال. تستوردها بثلاثة أشكال:\n\n| الشكل | الاستعمال | متى |\n|---|---|---|\n| `import math` | `math.sqrt(9)` | الأصل، لأن مصدر الاسم واضح |\n| `from math import sqrt` | `sqrt(9)` | اسم واحد أو اثنان يتكرران كثيراً |\n| `import statistics as st` | `st.mean(a)` | اسم طويل، أو اختصار معروف مثل `pd` |\n\nالاستيراد يُكتب في أول الملف. وتجنب `from math import *`: يسكب عشرات الأسماء في ملفك، وقد يغطي واحد منها على اسم من عندك.',
        'A **module** is a Python file with things ready to use. You import it in three forms:\n\n| Form | Use | When |\n|---|---|---|\n| `import math` | `math.sqrt(9)` | the usual one, as the source of the name is clear |\n| `from math import sqrt` | `sqrt(9)` | one or two names that you repeat a lot |\n| `import statistics as st` | `st.mean(a)` | a long name, or a known short one such as `pd` |\n\nImports go at the top of the file. Avoid `from math import *`: it pours dozens of names into your file, and one of them may cover a name of yours.'),
      `import math
from random import Random
import statistics as st

print(math.sqrt(81), math.ceil(4.1))
print(st.mean([3, 4, 8]), st.median([3, 4, 8]))
print(Random(5).randint(1, 6) in range(1, 7))

e = 100                       # my own number
from math import *            # it also brings a name called e
print(e)                      # my number is gone`, null, { run: 1 }),
    L(B('ملفك وحدة', 'Your file is a module'),
      B('كل ملف `.py` وحدة. إذا وضعت `text_tools.py` بجانب `main.py` كتبت في الثاني `from text_tools import clean_phone`. الاسم دون `.py`، وبحروف صغيرة وشرطة سفلية، لأن `text-tools` بشرطة عادية لا تصلح اسماً في بايثون.\n\nمتى تقسّم؟ حين يكون في الملف موضوعان: التعامل مع النصوص شيء، والحسابات شيء آخر. وحين يحتاج برنامج ثانٍ إلى الدوال نفسها، فتستوردها بدلاً من نسخها.',
        'Every `.py` file is a module. If you put `text_tools.py` next to `main.py`, you write in the second `from text_tools import clean_phone`. The name has no `.py`; use small letters and underscores, because `text-tools` with a dash cannot be a name in Python.\n\nWhen should you split? When a file has two subjects: handling text is one thing and doing sums is another. And when a second program needs the same functions, so you import them in place of copying.'),
      `# ----- text_tools.py -----
def clean_phone(phone: str) -> str:
    """Keep only the digits."""
    return "".join(ch for ch in phone if ch.isdigit())


# ----- main.py (same folder) -----
from text_tools import clean_phone

print(clean_phone("050-123 4567"))      # 0501234567`, null, { show: 1 }),
    L(B('الاستيراد يشغّل الملف مرة واحدة', 'Importing runs the file once'),
      B('عند أول `import` تشغّل بايثون الملف كله من أوله إلى آخره، وتحفظ الوحدة في `sys.modules`. وكل `import` بعده يأخذ النسخة المحفوظة.\n\nلهذا نتيجتان:\n\n1. إذا كان في الملف `print` أو `input` خارج الدوال فسيعمل عند الاستيراد. لذلك تضع العمل في `main()` تحت `if __name__ == "__main__":` كما تعلمت في الأسبوع الماضي.\n2. إذا عدّلت الوحدة وأنت في نافذة بايثون مفتوحة فلن ترى التعديل. أغلق النافذة وافتحها من جديد.',
        'On the first `import`, Python runs the whole file from top to bottom and keeps the module in `sys.modules`. Every later `import` takes the kept copy.\n\nThis has two results:\n\n1. If the file has a `print` or an `input` outside the functions, it runs on import. So the work goes in `main()` under `if __name__ == "__main__":`, as you learned last week.\n2. If you edit the module while a Python window is open, you will not see the edit. Close the window and open it again.'),
      `import sys
import json
import json                       # no second run, the same copy

print("json" in sys.modules)
print(json is sys.modules["json"])
print(__name__)                   # the file you run directly
print(json.__name__)              # an imported one`, null, { run: 1 }),
    L(B('أين تبحث بايثون؟', 'Where does Python look?'),
      B('تبحث في الأماكن الموجودة في `sys.path` بالترتيب: مجلد الملف الذي شغّلته، ثم المكتبة القياسية، ثم الحزم التي ثبّتّها. وتتوقف عند أول ملف بهذا الاسم.\n\nإذا لم تجده ظهر `ModuleNotFoundError: No module named ...`. الأسباب بالترتيب من الأكثر شيوعاً:\n\n1. خطأ في كتابة الاسم.\n2. الحزمة غير مثبتة، أو ثُبّتت لبايثون أخرى على الجهاز.\n3. الملف في مجلد آخر.',
        'It looks through the places in `sys.path`, in order: the folder of the file you ran, then the standard library, then the packages you installed. It stops at the first file with that name.\n\nIf it finds none, you see `ModuleNotFoundError: No module named ...`. The causes, from the most common:\n\n1. The name is spelled wrong.\n2. The package is not installed, or was installed for another Python on the machine.\n3. The file is in another folder.'),
      `import sys

print(type(sys.path).__name__, len(sys.path) > 1)
import statistic                  # spelled wrong on purpose`, null, { run: 1, err: 1 }),
    L(B('ملف يحمل اسم وحدة مشهورة', 'A file named like a known module'),
      B('سمّيت ملفك `random.py` وكتبت فيه `import random`. مجلدك أول مكان في البحث، فيستورد الملف **نفسه**، ثم يظهر `AttributeError` غريب: لا يوجد `randint`. هذا اسمه **التغطية**.\n\nالحل: غيّر اسم الملف. ولا تستعمل أسماء مثل `random.py` و`json.py` و`email.py` و`test.py` و`calendar.py`.\n\nوللتأكد من الملف الذي استُورد فعلاً اطبع `module.__file__`. والتغطية تحدث أيضاً مع المتغيرات: إذا كتبت `math = 90` ضاعت الوحدة في هذا الملف.',
        'You named your file `random.py` and wrote `import random` in it. Your folder is the first place searched, so the file imports **itself**, and then a strange `AttributeError` shows: there is no `randint`. This is called **shadowing**.\n\nThe cure is to rename the file. Do not use names such as `random.py`, `json.py`, `email.py`, `test.py` or `calendar.py`.\n\nTo see which file was really imported, print `module.__file__`. Shadowing happens with variables too: if you write `math = 90`, the module is lost in that file.'),
      `import calendar
print(calendar.__file__.endswith("calendar.py"))     # from the standard library?

import math
math = 90                         # a mark in maths, but it covers the module
print(math + 5)
print(math.sqrt(81))`, null, { run: 1, err: 1 })
  ],
  practice: [
    P('أنشئ مجلداً فيه `money.py` به دالة `add_vat`، و`main.py` يستوردها ويستعملها.', 'Make a folder with `money.py` holding a function `add_vat`, and a `main.py` that imports and uses it.', 'شغّل `main.py` وليس `money.py`. إذا ظهر `ModuleNotFoundError` فالملفان ليسا في المجلد نفسه.', 'Run `main.py`, not `money.py`. If you get `ModuleNotFoundError`, the two files are not in the same folder.'),
    P('ضع `print("loading money")` في أول `money.py` واستورده مرتين في `main.py`. كم مرة ظهر السطر؟', 'Put `print("loading money")` at the top of `money.py` and import it twice in `main.py`. How many times does the line show?', 'مرة واحدة فقط.', 'Only once.'),
    P('ابحث عن مجلد `__pycache__` الذي ظهر بجانب ملفاتك. ماذا فيه؟', 'Find the folder `__pycache__` that appeared next to your files. What is in it?', 'نسخة مجهزة من الوحدة ليبدأ البرنامج أسرع. تستطيع حذفها، وبايثون تصنعها من جديد.', 'A prepared copy of the module so that the program starts faster. You may delete it, and Python makes it again.'),
    P('سمّ ملفاً `random.py` واكتب فيه `import random` ثم `print(random.randint(1, 6))`. اقرأ الخطأ ثم غيّر الاسم.', 'Name a file `random.py`, write `import random` in it, then `print(random.randint(1, 6))`. Read the error, then rename the file.', 'رسالة بايثون نفسها تقترح أن اسم ملفك هو السبب.', 'The message of Python itself suggests that the name of your file is the cause.'),
    P('في نافذة بايثون اكتب `import math` ثم `help(math.floor)` ثم `dir(math)`.', 'In the Python window type `import math`, then `help(math.floor)`, then `dir(math)`.', '`dir` تعرض كل الأسماء، و`help` تشرح واحداً. اضغط `q` للخروج من الشرح.', '`dir` lists all the names, and `help` explains one. Press `q` to leave the help.'),
    P('خذ مشروع المصروفات وانقل الدوال النقية إلى `core.py`، وأبق الأوامر و`main` في `app.py`.', 'Take the expense project and move the pure functions to `core.py`, keeping the commands and `main` in `app.py`.', 'في `app.py` سطر واحد: `from core import parse_date, parse_amount, ...`.', 'In `app.py` there is one line: `from core import parse_date, parse_amount, ...`.')
  ],
  drills: [
    D(B('الكود يعطي `NameError`. أصلح سطر الاستعمال دون تغيير سطر الاستيراد.', 'The code gives a `NameError`. Repair the line that uses the function without changing the import line.'),
      'import math\nside = sqrt(144)\nprint(side)\n', { test: 'assert side == 12\nassert "sqrt" not in globals(), "keep: import math"' },
      [B('الاسم يأتي من الوحدة، فاكتب مصدره.', 'The name comes from the module, so write its source.'), B('`math.sqrt(144)`', '`math.sqrt(144)`')],
      'import math\nside = math.sqrt(144)\nprint(side)\n'),
    D(B('استبدل النجمة باستيراد الاسمين المستعملين فقط.', 'Replace the star with an import of only the two names in use.'),
      'from math import *\n\narea = pi * 5 ** 2\nboxes = ceil(area / 10)\n', { test: 'assert boxes == 8\nassert round(area, 2) == 78.54\nassert "sin" not in globals(), "the star is still there"' },
      [B('أي اسمين في الكود يأتيان من `math`؟', 'Which two names in the code come from `math`?'), B('`from math import ceil, pi`', '`from math import ceil, pi`')],
      'from math import ceil, pi\n\narea = pi * 5 ** 2\nboxes = ceil(area / 10)\n'),
    D(B('متغير غطى على الوحدة. غيّر اسمه حتى يعمل السطر الأخير، والنتيجة في `low`.', 'A variable has covered the module. Rename it so that the last line works, with the result in `low`.'),
      'import statistics\nstatistics = [70, 90, 80]\nlow = min(statistics)\nmiddle = statistics.median(statistics)\n', { test: 'assert low == 70\nassert middle == 80\nassert hasattr(statistics, "median"), "statistics must stay the module"' },
      [B('أي سطر أعطى الاسم معنى جديداً؟', 'Which line gave the name a new meaning?'), B('سمّ القائمة `scores`.', 'Call the list `scores`.')],
      'import statistics\nscores = [70, 90, 80]\nlow = min(scores)\nmiddle = statistics.median(scores)\n'),
    D(B('اكتب `public_names(module)` تعيد قائمة مرتبة بأسماء الوحدة التي لا تبدأ بشرطة سفلية.', 'Write `public_names(module)` that returns a sorted list of the names in a module that do not start with an underscore.'),
      'def public_names(module):\n    pass\n', { test: 'import math, colorsys\nnames = public_names(math)\nassert "sqrt" in names and "pi" in names\nassert not [n for n in names if n.startswith("_")], "a name with _ is still there"\nassert names == sorted(names)\nassert "rgb_to_hsv" in public_names(colorsys)' },
      [B('`dir(module)` تعطي كل الأسماء.', '`dir(module)` gives all the names.'), B('`[n for n in dir(module) if not n.startswith("_")]`', '`[n for n in dir(module) if not n.startswith("_")]`')],
      'def public_names(module):\n    return sorted(n for n in dir(module) if not n.startswith("_"))\n'),
    M(B('شغّل وحدة `calendar` من الطرفية لتعرض تقويم سنة 2027. الخيار `-m` يشغّل وحدة باسمها.', 'Run the module `calendar` from the terminal to show the calendar of 2027. The option `-m` runs a module by its name.'),
      ['python -m calendar 2027', 'py -m calendar 2027', 'python3 -m calendar 2027'], [B('الشكل: `python -m` ثم اسم الوحدة ثم المدخل.', 'The form is `python -m`, the name of the module, then the input.'), B('لا تكتب `.py` بعد اسم الوحدة.', 'Do not write `.py` after the name of the module.')],
      '                                  2027\n\n      January                   February                   March\nMo Tu We Th Fr Sa Su      Mo Tu We Th Fr Sa Su      Mo Tu We Th Fr Sa Su\n             1  2  3       1  2  3  4  5  6  7       1  2  3  4  5  6  7\n...')
  ],
  code: [
    C(B('مشروع من ملفين', 'A project of two files'),
      `# ----- prices.py -----
"""Work with prices. Import it, or run it to check itself."""
VAT_RATE = 0.15


def add_vat(price: float, rate: float = VAT_RATE) -> float:
    """Return the price with VAT."""
    return round(price * (1 + rate), 2)


def test() -> None:
    assert add_vat(100) == 115.0
    assert add_vat(0) == 0
    print("prices.py: tests passed")


if __name__ == "__main__":
    test()


# ----- main.py -----
import prices

for price in (10, 99.5):
    print(price, "->", prices.add_vat(price))
print("rate used:", prices.VAT_RATE)`, { show: 1 }),
    C(B('من أين جاءت كل وحدة؟', 'Where did each module come from?'),
      `import importlib.util

for name in ["json", "sys", "requestz"]:
    spec = importlib.util.find_spec(name)
    if spec is None:
        print(f"{name:<9} not found: check the spelling, or install it")
    elif spec.origin == "built-in":
        print(f"{name:<9} built into Python itself")
    else:
        print(f"{name:<9} a file ending in {spec.origin[-16:]!r}")`)
  ],
  words: [
    W('from ... import', 'استيراد أسماء محددة من وحدة', 'imports chosen names from a module', 'from math import ceil'),
    W('alias', 'اسم آخر أقصر للشيء نفسه', 'another, shorter name for the same thing', 'import statistics as st'),
    W('sys.path', 'قائمة الأماكن التي تبحث فيها بايثون', 'the list of places where Python looks', 'print(sys.path)'),
    W('namespace', 'مجموعة أسماء منفصلة عن غيرها', 'a set of names kept apart from others', 'math.pi and shop.pi can both exist'),
    W('shadowing', 'اسم جديد يغطي اسماً قديماً', 'a new name that covers an older one', 'a file called random.py'),
    W('ModuleNotFoundError', 'لم تجد بايثون الوحدة المطلوبة', 'Python did not find the module', 'No module named \'statistic\'')
  ],
  read: [
    R('Python Tutorial: Modules', 'https://docs.python.org/3/tutorial/modules.html', 'اقرأ حتى نهاية 6.1.2 عن مسار البحث.', 'Read to the end of 6.1.2, on the search path.'),
    R('Real Python: Python import', 'https://realpython.com/python-import/', 'القسم الأول فقط، والباقي متقدم.', 'Only the first part; the rest is advanced.')
  ],
  challenge: B('اصنع وحدة `checks.py` فيها دالة `check(got, want, label)` تطبع `ok` أو `FAIL` وتعدّ الحالات، ودالة `summary()`. ثم استعملها في ملفين مختلفين لاختبار دوال الأسبوع الماضي.',
    'Make a module `checks.py` with a function `check(got, want, label)` that prints `ok` or `FAIL` and counts the cases, and a function `summary()`. Then use it in two different files to test last week\'s functions.'),
  quiz: [
    T(B('كتبت `import statistics as st`. كيف تكتب حساب المتوسط للقائمة `a`؟', 'You wrote `import statistics as st`. How do you write the mean of the list `a`?'), ['st.mean(a)', 'st.fmean(a)'], B('بعد `as` يصبح الاسم المختصر وحده هو المعروف في ملفك.', 'After `as`, only the short name is known in your file.')),
    Q(B('ما عيب `from math import *`؟', 'What is wrong with `from math import *`?'), [B('لا تعرف مصدر كل اسم', 'You cannot tell where a name came from'), B('لا يعمل إلا مرة في الملف', 'It works only once in a file'), B('يستورد نصف الأسماء فقط', 'It imports only half of the names'), B('يحتاج إلى تثبيت `math`', 'It needs `math` to be installed')], B('وقد يغطي اسماً من عندك دون أي رسالة، مثل `e` أو `pow`.', 'It may also cover a name of yours with no message, such as `e` or `pow`.')),
    Q(B('ملفك اسمه `text_tools.py`. أي سطر صحيح؟', 'Your file is `text_tools.py`. Which line is right?'), ['import text_tools', 'import text_tools.py', 'import "text_tools"', 'import text-tools'], B('الاسم وحده، دون الامتداد `.py` ودون علامتي اقتباس.', 'The name without the ending and without quotes.')),
    Q(B('عدّلت وحدة ونافذة بايثون مفتوحة، والتعديل لا يظهر. لماذا؟', 'You edited a module while a Python window was open, and the edit does not show. Why?'), [B('النافذة تحفظ النسخة الأولى', 'The window keeps the first copy'), B('الملف لم يُحفظ بترميز UTF-8', 'The file is not saved as UTF-8'), B('يجب حذف `sys.path` أولاً', 'You must clear `sys.path` first'), B('الوحدات لا يمكن تعديلها', 'Modules cannot be edited')], B('أمر `import` الثاني يأخذ النسخة المحفوظة في `sys.modules`. افتح نافذة جديدة.', 'The second `import` takes the copy from `sys.modules`. Open a new window.')),
    Q(B('ظهر `module \'random\' has no attribute \'randint\'`. ما أول شيء تفحصه؟', 'You see `module \'random\' has no attribute \'randint\'`. What do you check first?'), [B('هل عندي ملف اسمه `random.py`؟', 'Do I have a file called `random.py`?'), B('هل بايثون مثبتة على الجهاز؟', 'Is Python installed on the machine?'), B('هل الرقم أكبر من المسموح؟', 'Is the number larger than allowed?'), B('هل نسيت `import random`؟', 'Did I forget `import random`?')], B('مجلدك يأتي أولاً في البحث، فيغطي ملفك على الوحدة الأصلية.', 'Your folder comes first in the search, so your file covers the real module.')),
    T(B('ما اسم الخطأ عند `import statistic`؟', 'What is the name of the error for `import statistic`?'), ['ModuleNotFoundError', 'ImportError'], B('الاسم الصحيح `statistics` بحرف s في آخره.', 'The right name is `statistics`, with an s at the end.')),
    Q(B('أين تبحث بايثون أولاً عند `import tools`؟', 'Where does Python look first for `import tools`?'), [B('مجلد الملف الذي شغّلته', 'The folder of the file you ran'), B('مجلد الحزم المثبتة', 'The folder of installed packages'), B('موقع PyPI على الإنترنت', 'The PyPI site on the internet'), B('سطح المكتب ثم المستندات', 'The desktop, then the documents')], B('وبعده المكتبة القياسية ثم الحزم. ولا تبحث في الإنترنت أبداً.', 'After it come the standard library and the packages. It never looks on the internet.')),
    Q(B('استوردت وحدة فسألك البرنامج عن اسمك. ما السبب؟', 'You imported a module and the program asked for your name. Why?'), [B('فيها `input` خارج الدوال', 'It has an `input` outside the functions'), B('فيها دالة اسمها `main`', 'It has a function called `main`'), B('الوحدات تسأل دائماً', 'Modules always ask first'), B('كتبت `import` مرتين', 'You wrote `import` twice')], B('ضع هذا العمل في `main()` تحت `if __name__ == "__main__":`.', 'Put that work in `main()` under `if __name__ == "__main__":`.')),
    O(B('رتّب ما تفعله بايثون عند أول `import tools`.', 'Put in order what Python does on the first `import tools`.'), [B('تبحث في أماكن `sys.path`', 'Looks through the places in `sys.path`'), B('تسجّل وحدة جديدة في `sys.modules`', 'Records a new module in `sys.modules`'), B('تشغّل الملف من أوله', 'Runs the file from the top'), B('تعطي الاسم `tools` لملفك', 'Gives the name `tools` to your file')], B('التسجيل يسبق التشغيل، فإذا طلبت وحدة أخرى `tools` في الأثناء وجدتها.', 'Recording comes before running, so if another module asks for `tools` meanwhile, it is there.'))
  ]
};
