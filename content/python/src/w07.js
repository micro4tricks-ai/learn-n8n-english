// Python week 7 — Modules, packages and environments.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ', 'Beginner'),
  title: B('الموديولات والحزم والبيئات', 'Modules, packages and environments'),
  goal: B('تقسّم مشروعك إلى ملفات تستوردها، وتستخدم أهم موديولات المكتبة القياسية، وتثبّت حزماً من PyPI بـ pip، وتعزل كل مشروع في بيئة افتراضية (venv أو uv)، وتنظّم المشروع مثل المحترفين.',
          'Split your project into files you import, use the key standard-library modules, install packages from PyPI with pip, isolate each project in a virtual environment (venv or uv), and lay out a project like a professional.'),
  days: [
    { title: B('import وموديولاتك أنت', 'import and your own modules'),
      goal: B('تعرف كل أشكال import، وتنشئ موديولاً من ملف خاص بك وتستورده.', 'Know every form of import, and make a module from your own file and import it.'),
      learn: [
        { h: B('أشكال import', 'The forms of import'),
          p: B('`import math` ثم `math.sqrt` (واضح من أين جاء الاسم)، `from math import sqrt` تستخدم `sqrt` مباشرة، `import datetime as dt` اسم مختصر. تجنّب `from x import *`: فهو يأتي بأسماء كثيرة لا يُعرف مصدرها.', '`import math` then `math.sqrt` (clear where the name comes from), `from math import sqrt` lets you use `sqrt` directly, `import datetime as dt` gives a short name. Avoid `from x import *`: it dumps many names of unknown origin.'),
          ex: 'import math\nfrom statistics import mean, median\nimport datetime as dt\nprint(math.sqrt(81), mean([3, 4, 8]), median([3, 4, 8]))\nprint(dt.date(2026, 10, 1).isoformat())', run: 1 },
        { h: B('ملفك = موديول', 'Your file is a module'),
          p: B('أي ملف `.py` هو موديول. إذا كان لديك `text_tools.py` بجانب `main.py`، تكتب في main: `from text_tools import clean_phone`. تبحث Python في مجلد الملف الذي تشغّله أولاً، ثم في المكتبة القياسية والحزم المثبتة (`sys.path`).', 'Any `.py` file is a module. With `text_tools.py` next to `main.py`, write in main: `from text_tools import clean_phone`. Python searches the folder of the file you run first, then the standard library and installed packages (`sys.path`).'),
          ex: '# project/\n#   text_tools.py   ->  def clean_phone(p): ...\n#   main.py\n\n# main.py\nfrom text_tools import clean_phone\n\nprint(clean_phone("010-1234 5678"))', show: 1 },
        { h: B('الموديول يُحمَّل مرة واحدة', 'A module loads once'),
          p: B('أول import يشغّل الملف كله مرة، وأي import بعده يأخذ النسخة نفسها. لذلك يجب أن يكون الكود الذي في أعلى الموديول تعريفات فقط، والعمل الفعلي داخل `if __name__ == "__main__":` (الذي تعلمناه الأسبوع الماضي).', 'The first import runs the whole file once; later imports reuse that copy. So the top level of a module should hold definitions only, with the real work inside `if __name__ == "__main__":` (from last week).'),
          ex: 'import sys\nimport json\nprint("json" in sys.modules)\nprint(sys.version.split()[0])\nprint(len(sys.modules), "modules loaded so far")', run: 1 }
      ],
      practice: [
        B('استورد 3 دوال من 3 موديولات مختلفة بالأشكال الثلاثة.', 'Import 3 functions from 3 different modules using the three forms.'),
        B('انقل دوال `text_tools.py` (مشروع أسبوع 6) إلى ملف مستقل واستوردها من `main.py`.', 'Move the `text_tools.py` functions (week 6 challenge) to their own file and import them from `main.py`.'),
        B('ضع `print("loading")` في أعلى الموديول الخاص بك واستورده مرتين وانظر كم مرة يُطبع.', 'Put `print("loading")` at the top of your module, import it twice and see how many times it prints.'),
        B('سمِّ ملفاً عندك `random.py` ونفّذ `import random` في ملف بجانبه، ولاحظ المشكلة، ثم غيّر الاسم.', 'Name a file of yours `random.py`, `import random` from a file next to it, see the problem, then rename it.')
      ],
      code: [
        { u: B('شكل مشروع بموديولين', 'A two-module project'), p: '# prices.py\nVAT = 0.14\n\ndef with_vat(amount: float) -> float:\n    return round(amount * (1 + VAT), 2)\n\n# app.py\nimport prices\nfrom prices import with_vat\n\nprint(prices.VAT, with_vat(100))', show: 1 }
      ],
      words: [
        { t: 'from ... import', m: B('تُحضر اسماً معيّناً من موديول لتستخدمه مباشرة', 'brings one name from a module to use directly'), ex: 'from math import sqrt' },
        { t: 'alias', m: B('اسم مختصر لموديول بـ as', 'a short name for a module with as'), ex: 'import pandas as pd' },
        { t: 'sys.path', m: B('قائمة الفولدرات التي تبحث فيها Python عن الموديولات', 'the list of folders Python searches for modules'), ex: 'import sys; print(sys.path)' },
        { t: 'namespace', m: B('مكان فيه أسماء؛ لكل موديول أسماؤه', 'a space of names; each module has its own'), ex: 'math.pi vs your own pi' },
        { t: 'shadowing', m: B('ملف أو متغير باسم يغطي على شيء جاهز', 'a file or variable whose name hides a built-in one'), ex: 'a file called random.py' },
        { t: 'ModuleNotFoundError', m: B('خطأ عندما يكون الموديول غير مثبت أو ليس في المسار', 'an error when a module is not installed or not on the path'), ex: 'No module named \'requests\'' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 6. Modules حتى 6.1.3.', 'Read 6. Modules up to 6.1.3.') }, { lib: 'Real Python Tutorials', what: B('ابحث عن «Python import» واقرأ الجزء الأساسي.', 'Search for «Python import» and read the basic part.') }],
      challenge: B('أنشئ مشروعاً صغيراً من 3 ملفات: `config.py` (ثوابت)، و`tools.py` (دوال تستخدم الثوابت)، و`main.py` يستخدم الاثنين، ولا يوجد أي سطر عمل خارج `main()`.', 'Make a small 3-file project: `config.py` (constants), `tools.py` (functions that use the constants) and `main.py` that uses both, with no working line outside `main()`.'),
      quiz: [
        { q: B('`from math import sqrt` بعدها تكتب:', 'After `from math import sqrt` you write:'), o: ['sqrt(9)', 'math.sqrt(9)', 'import.sqrt(9)'], a: 0, why: B('أصبح الاسم متاحاً مباشرة.', 'The name is available directly.') },
        { q: B('ملف عندك اسمه `json.py` يمكن أن:', 'A file of yours named `json.py` can:'), o: [B('يغطي على موديول json الحقيقي', 'hide the real json module'), B('يسرّع json', 'speed json up'), B('لا توجد مشكلة', 'cause no problem')], a: 0, why: B('تجد Python ملفك أولاً.', 'Python finds your file first.') },
        { q: B('`import pandas as pd` الـ pd اسمها:', 'In `import pandas as pd`, pd is an:'), o: ['alias', 'package', 'function'], a: 0, why: B('اسم مختصر.', 'A short name.') }
      ] },

    { title: B('جولة في المكتبة القياسية', 'A tour of the standard library'),
      goal: B('تعرف موديولات تأتي مع Python وتغنيك عن مكتبات خارجية: os وsys وtime وitertools وfunctools وstatistics وtextwrap.', 'Know the modules that ship with Python and save you outside libraries: os, sys, time, itertools, functools, statistics and textwrap.'),
      learn: [
        { h: B('os وsys وtime', 'os, sys and time'),
          p: B('`os.environ.get("API_KEY")` تقرأ متغير بيئة (مكان الأسرار، لا الكود)، و`os.getcwd()` الفولدر الحالي. `sys.argv` المعاملات التي كُتبت بعد اسم السكربت، و`sys.exit(1)` تخرج بكود خطأ. `time.sleep(2)` تنتظر، و`time.perf_counter()` تقيس.', '`os.environ.get("API_KEY")` reads an environment variable (where secrets live, not in code), and `os.getcwd()` is the current folder. `sys.argv` holds the words typed after the script name, and `sys.exit(1)` exits with an error code. `time.sleep(2)` waits and `time.perf_counter()` measures.'),
          ex: 'import os, sys, time\nprint(os.environ.get("API_KEY", "not set"))\nprint(sys.argv[:1], sys.platform)\nstart = time.perf_counter()\ntime.sleep(0.2)\nprint(f"waited {time.perf_counter() - start:.2f} s")', run: 1 },
        { h: B('itertools', 'itertools'),
          p: B('`chain` تلصق عدة قوائم، `islice` تأخذ أول n من أي iterable، `groupby` تجمّع العناصر المتتالية (رتّب أولاً!)، `combinations` و`product` كل الاحتمالات، و`batched` (3.12+) تقسّم إلى دفعات — ممتازة للـ APIs التي تقبل 100 سجل في المرة.', '`chain` joins several lists, `islice` takes the first n of any iterable, `groupby` groups consecutive items (sort first!), `combinations` and `product` give every possibility, and `batched` (3.12+) splits into batches — perfect for APIs that accept 100 records at a time.'),
          ex: 'from itertools import chain, islice, groupby, product, batched\nprint(list(chain([1, 2], [3], [4, 5])))\nprint(list(islice(range(1000), 3)))\nrows = sorted([("Cairo", 5), ("Giza", 2), ("Cairo", 1)])\nfor city, group in groupby(rows, key=lambda r: r[0]):\n    print(city, sum(n for _, n in group))\nprint(list(product(["S", "M"], ["red", "blue"])))\nprint(list(batched(range(7), 3)))', run: 1 },
        { h: B('functools وstatistics وtextwrap', 'functools, statistics and textwrap'),
          p: B('`@lru_cache` يتذكر نتائج الدالة حتى لا تُحسب مرة أخرى (يُحدث فرقاً كبيراً مع دالة بطيئة تُستدعى بالقيم نفسها)، و`partial` تثبّت معاملاً. `statistics` فيها mean وmedian وstdev. `textwrap.shorten` و`wrap` تقصّران النص وتلفّانه للتقارير.', '`@lru_cache` remembers a function’s results so they are not recomputed (a big win for a slow function called with the same values), and `partial` fixes an argument. `statistics` has mean, median and stdev. `textwrap.shorten` and `wrap` shorten and wrap text for reports.'),
          ex: 'from functools import lru_cache, partial\nimport statistics, textwrap\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(80))\nround2 = partial(round, ndigits=2)\nprint(round2(3.14159))\nprint(statistics.median([120, 85, 300, 42]), round(statistics.stdev([120, 85, 300, 42]), 1))\nprint(textwrap.shorten("A very long product description that will not fit in the table", width=30))', run: 1 }
      ],
      practice: [
        B('اكتب سكربت يطبع كل المعاملات التي كُتبت بعد اسمه (`sys.argv`) وشغّله من الطرفية بـ 3 كلمات.', 'Write a script that prints every word typed after its name (`sys.argv`) and run it from the terminal with 3 words.'),
        B('اقرأ من Python متغير بيئة أنشأته بنفسك في الطرفية (`set` أو `export` أو `$env:`).', 'Read an environment variable you set yourself in the terminal (`set`, `export` or `$env:`) from Python.'),
        B('قسّم قائمة 250 إيميل إلى دفعات 100 بـ `batched` واطبع حجم كل دفعة.', 'Split a list of 250 emails into batches of 100 with `batched` and print each batch size.'),
        B('قِس وقت `fib(32)` بدون cache ومعه.', 'Time `fib(32)` without and with the cache.')
      ],
      code: [
        { u: B('دفعات لـ API', 'Batches for an API'), p: 'from itertools import batched\nemails = [f"user{i}@example.com" for i in range(1, 251)]\nfor n, batch in enumerate(batched(emails, 100), 1):\n    print(f"batch {n}: {len(batch)} emails, first {batch[0]}")', run: 1 }
      ],
      words: [
        { t: 'standard library', m: B('الموديولات التي تأتي مع Python بدون تثبيت', 'the modules that come with Python, nothing to install'), ex: 'json, csv, pathlib, datetime' },
        { t: 'environment variable', m: B('قيمة مخزنة في نظام التشغيل يقرأها البرنامج، مكان الأسرار', 'a value stored by the operating system that programs read; where secrets go'), ex: 'os.environ.get("API_KEY")' },
        { t: 'sys.argv', m: B('قائمة الكلام المكتوب بعد اسم السكربت', 'the list of words typed after the script name'), ex: 'python tool.py report.csv' },
        { t: 'itertools', m: B('موديول أدوات للتكرار والتجميع والدفعات', 'a module of tools for looping, grouping and batching'), ex: 'from itertools import batched' },
        { t: 'lru_cache', m: B('decorator يتذكر نتائج الدالة', 'a decorator that remembers a function’s results'), ex: '@lru_cache(maxsize=None)' },
        { t: 'batch', m: B('دفعة: مجموعة عناصر تُعالج معاً', 'a group of items processed together'), ex: '100 records per request' }
      ],
      read: [{ lib: 'The Python Standard Library', what: B('اقرأ صفحة itertools حتى الجدول الأول، وصفحة os.environ.', 'Read the itertools page up to the first table, and os.environ.') }, { lib: 'Python Tutorial (python.org)', what: B('اقرأ 10. Brief Tour of the Standard Library.', 'Read 10. Brief Tour of the Standard Library.') }],
      challenge: B('اكتب `word_stats.py` يأخذ اسم ملف من `sys.argv` (إذا لم يوجد يطبع طريقة الاستخدام ويخرج بـ `sys.exit(1)`)، ويطبع عدد السطور والكلمات وأكثر 5 كلمات (الملفات بالتفصيل في أسبوع 9؛ هنا يكفي `open(name, encoding="utf-8").read()`).', 'Write `word_stats.py` that takes a file name from `sys.argv` (printing usage and `sys.exit(1)` when missing) and prints the number of lines and words and the top 5 words (files in depth come in week 9; `open(name, encoding="utf-8").read()` is enough here).'),
      quiz: [
        { q: B('مكان مفتاح API الصحيح:', 'The right place for an API key:'), o: [B('متغير بيئة', 'an environment variable'), B('داخل الكود', 'inside the code'), B('في اسم الملف', 'in the file name')], a: 0, why: B('حتى لا يُرفع على GitHub.', 'So it never reaches GitHub.') },
        { q: B('`groupby` يجب قبلها:', '`groupby` needs, before it:'), o: [B('ترتيب بالمفتاح نفسه', 'sorting by the same key'), B('set', 'a set'), B('JSON', 'JSON')], a: 0, why: B('تجمّع المتتالي فقط.', 'It groups consecutive items only.') },
        { q: B('`list(islice("abcdef", 2))`:', '`list(islice("abcdef", 2))`:'), o: ['["a", "b"]', '"ab"', '["c", "d", "e", "f"]'], a: 0, why: B('أول اثنين.', 'The first two.') }
      ] },

    { title: B('pip وPyPI', 'pip and PyPI'),
      goal: B('تثبّت حزماً من PyPI بـ pip، وتحدد الإصدارات في requirements.txt، وتتأكد أن الحزمة موثوقة قبل أن تثبّتها.', 'Install packages from PyPI with pip, pin versions in requirements.txt, and check a package is trustworthy before installing it.'),
      learn: [
        { h: B('التثبيت', 'Installing'),
          p: B('PyPI مخزن حزم Python (أكثر من نصف مليون حزمة). `python -m pip install requests` يثبّت (استخدم `python -m pip` حتى يثبّت لنفس الـ Python الذي تشغّله). `pip list` المثبّت، `pip show requests` تفاصيل، `pip install -U requests` تحديث، `pip uninstall` حذف.', 'PyPI is the Python package store (over half a million packages). `python -m pip install requests` installs one (use `python -m pip` so it installs for the same Python you run). `pip list` shows what is installed, `pip show requests` the details, `pip install -U requests` updates, `pip uninstall` removes.'),
          ex: 'python -m pip install requests\npython -m pip install "openpyxl>=3.1"\npython -m pip list\npython -m pip show requests\npython -m pip install -U requests' },
        { h: B('requirements.txt', 'requirements.txt'),
          p: B('ملف فيه الحزم التي يحتاجها مشروعك، سطر لكل حزمة: `requests==2.32.3` (إصدار مثبّت بالضبط) أو `requests>=2.31` (من إصدار فما فوق). أي شخص (أو سيرفر) يثبّت البيئة نفسها بـ `pip install -r requirements.txt`. `pip freeze` يطبع كل المثبّت بإصداراته.', 'A file listing what your project needs, one package per line: `requests==2.32.3` (an exact pinned version) or `requests>=2.31` (that version or newer). Anyone (or any server) installs the same setup with `pip install -r requirements.txt`. `pip freeze` prints everything installed with versions.'),
          ex: '# requirements.txt\nrequests==2.32.3\nopenpyxl==3.1.5\npython-dotenv>=1.0\n\n# install it all\npython -m pip install -r requirements.txt\n\n# save what you have now\npython -m pip freeze > requirements.txt', show: 1 },
        { h: B('ثبّت بحذر', 'Install with care'),
          p: B('الحزمة كود يعمل على جهازك بصلاحياتك. قبل أن تثبّت: هل الاسم مكتوب صحيحاً؟ (توجد حزم خبيثة بأسماء تشبه المشهورة مثل `reqeusts`)، هل صفحتها على pypi.org فيها رابط الكود وتحديثات حديثة وتحميلات كثيرة؟ وماذا يقول التوثيق الرسمي أن تثبّت بالضبط.', 'A package is code that runs on your machine with your permissions. Before installing: is the name spelt right? (malicious packages copy famous names, like `reqeusts`). Does its pypi.org page link to the source, show recent releases and many downloads? And what exactly do the official docs tell you to install?'),
          ex: 'python -m pip install reqeusts    # typo: never install a misspelt name\npython -m pip index versions requests   # list the published versions\npython -m pip install requests==2.32.3   # pin what you tested' }
      ],
      practice: [
        B('ثبّت `requests` و`rich` وشغّل `pip show` على الاثنين.', 'Install `requests` and `rich` and run `pip show` on both.'),
        B('أنشئ `requirements.txt` لمشروعك بإصدارات مثبّتة.', 'Write a `requirements.txt` for your project with pinned versions.'),
        B('افتح صفحة `requests` على pypi.org وجِد: آخر إصدار، ورابط الكود، والرخصة.', 'Open the `requests` page on pypi.org and find the latest version, the source link and the licence.'),
        B('استخدم `rich` لطباعة جدول ملوّن صغير (من توثيقه).', 'Use `rich` to print a small coloured table (from its docs).')
      ],
      code: [
        { u: B('جدول بـ rich (بعد التثبيت)', 'A table with rich (after installing)'), p: '# python -m pip install rich\nfrom rich.console import Console\nfrom rich.table import Table\n\ntable = Table(title="Orders")\ntable.add_column("ID")\ntable.add_column("Customer")\ntable.add_column("Total", justify="right")\ntable.add_row("1042", "Sara", "1,200.00")\ntable.add_row("1043", "Omar", "450.50")\nConsole().print(table)' }
      ],
      words: [
        { t: 'package', m: B('حزمة: مكتبة جاهزة تثبّتها (فولدر موديولات)', 'a ready library you install (a folder of modules)'), ex: 'requests, openpyxl' },
        { t: 'PyPI', m: B('المخزن الرسمي لحزم Python', 'the official store of Python packages'), ex: 'pypi.org/project/requests' },
        { t: 'pip', m: B('أداة تثبيت الحزم من PyPI', 'the tool that installs packages from PyPI'), ex: 'python -m pip install requests' },
        { t: 'requirements.txt', m: B('ملف بقائمة الحزم وإصداراتها للمشروع', 'a file listing a project’s packages and versions'), ex: 'requests==2.32.3' },
        { t: 'version pinning', m: B('تحديد إصدار بالضبط حتى تتكرر النتيجة', 'fixing an exact version so results are repeatable'), ex: 'openpyxl==3.1.5' },
        { t: 'dependency', m: B('حزمة يحتاجها مشروعك (أو حزمة أخرى) حتى يعمل', 'a package your project (or another package) needs to run'), ex: 'requests depends on urllib3' },
        { t: 'typosquatting', m: B('حزمة خبيثة باسم يشبه حزمة مشهورة', 'a malicious package named like a famous one'), ex: 'reqeusts instead of requests' }
      ],
      read: [{ lib: 'Python Packaging User Guide', what: B('اقرأ Installing Packages حتى Requirements files.', 'Read Installing Packages up to Requirements files.') }, { lib: 'Automate the Boring Stuff with Python', what: B('الملحق A: Installing Third-Party Packages.', 'Appendix A: Installing Third-Party Packages.') }],
      challenge: B('اختر 3 حزم ستحتاجها في الرحلة (requests وopenpyxl وbeautifulsoup4)، وثبّتها، واكتب لكل واحدة سطرين: ماذا تفعل، وآخر إصدار، ورابط توثيقها الرسمي.', 'Choose 3 packages you will need on the journey (requests, openpyxl and beautifulsoup4), install them, and write two lines for each: what it does, its latest version and its official docs link.'),
      quiz: [
        { q: B('لماذا `python -m pip` بدل `pip` وحدها؟', 'Why `python -m pip` rather than plain `pip`?'), o: [B('يثبّت لنفس الـ Python الذي تشغّله', 'it installs for the same Python you run'), B('أسرع', 'it is faster'), B('لا يوجد فرق أبداً', 'there is no difference at all')], a: 0, why: B('يمكن أن يكون عندك أكثر من Python.', 'You may have more than one Python.') },
        { q: B('`pip install -r requirements.txt`:', '`pip install -r requirements.txt`:'), o: [B('يثبّت كل ما في الملف', 'installs everything in the file'), B('يحذف الحزم', 'removes packages'), B('ينشئ الملف', 'creates the file')], a: 0, why: B('-r = اقرأ من ملف.', '-r = read from a file.') },
        { q: B('`requests==2.32.3` معناها:', '`requests==2.32.3` means:'), o: [B('هذا الإصدار بالضبط', 'exactly this version'), B('هذا الإصدار أو أحدث', 'this version or newer'), B('أي إصدار', 'any version')], a: 0, why: B('== تثبيت.', '== pins it.') }
      ] },

    { title: B('البيئات الافتراضية: venv وuv', 'Virtual environments: venv and uv'),
      goal: B('تنشئ بيئة مستقلة لكل مشروع بـ venv وتفعّلها، وتختارها في VS Code، وتجرّب uv الأسرع وpyproject.toml.', 'Create an isolated environment per project with venv and activate it, select it in VS Code, and try the faster uv and pyproject.toml.'),
      learn: [
        { h: B('لماذا بيئة لكل مشروع؟', 'Why an environment per project?'),
          p: B('مشروع A يحتاج إصداراً قديماً من مكتبة ومشروع B يحتاج الجديد. لو ثُبّت كل شيء في Python الأساسي فسيتعارضان. البيئة الافتراضية فولدر (عادة `.venv`) فيه Python وحزم خاصة بهذا المشروع فقط، ولا يُرفع على Git.', 'Project A needs an old version of a library and project B the new one. Installed into the main Python they clash. A virtual environment is a folder (usually `.venv`) with a Python and packages for that project only, and it is never committed to Git.'),
          ex: 'cd my-project\npython -m venv .venv\n\n# activate it\n.venv\\Scripts\\Activate.ps1      # Windows PowerShell\nsource .venv/bin/activate        # macOS / Linux\n\n(.venv) python -m pip install requests\ndeactivate' },
        { h: B('VS Code والبيئة', 'VS Code and the environment'),
          p: B('بعد أن تنشئ `.venv` افتح الفولدر في VS Code، وCtrl+Shift+P → «Python: Select Interpreter» واختر الذي داخل `.venv`. الطرفية الجديدة ستفعّلها تلقائياً، وسيستخدمها زر ▶. إذا رفض PowerShell التفعيل: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` مرة واحدة.', 'After creating `.venv`, open the folder in VS Code, then Ctrl+Shift+P → «Python: Select Interpreter» and pick the one inside `.venv`. New terminals activate it by themselves and the ▶ button uses it. If PowerShell refuses to activate: run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.'),
          ex: 'import sys\nprint(sys.prefix)        # the .venv folder when active\nprint(sys.executable)    # which python.exe runs this', run: 1 },
        { h: B('uv: كل هذا في أداة واحدة سريعة', 'uv: all of it in one fast tool'),
          p: B('`uv` ينشئ البيئة ويثبّت الحزم ويُحضر إصدار Python نفسه، وأسرع من pip بكثير. `uv init` ينشئ مشروعاً بملف `pyproject.toml`، `uv add requests` يثبّت ويسجّل، `uv run main.py` يشغّل داخل البيئة بدون تفعيل، و`uv.lock` يثبّت الإصدارات بالضبط.', '`uv` creates the environment, installs packages and even fetches Python itself, much faster than pip. `uv init` creates a project with a `pyproject.toml`, `uv add requests` installs and records it, `uv run main.py` runs inside the environment with no activation, and `uv.lock` pins the exact versions.'),
          ex: 'uv init sales-report\ncd sales-report\nuv add requests openpyxl\nuv run main.py\n\n# pyproject.toml (made by uv)\n[project]\nname = "sales-report"\nrequires-python = ">=3.12"\ndependencies = ["openpyxl>=3.1.5", "requests>=2.32.3"]' }
      ],
      practice: [
        B('أنشئ فولدر مشروع جديد وداخله `.venv`، وفعّلها، وثبّت `requests` داخلها فقط.', 'Create a new project folder with a `.venv`, activate it and install `requests` inside it only.'),
        B('تأكّد أن `requests` غير موجودة خارج البيئة (`deactivate` ثم `import requests`).', 'Check that `requests` is not available outside it (`deactivate`, then `import requests`).'),
        B('اختر البيئة في VS Code وشغّل المثال الذي يطبع `sys.prefix` داخلها وخارجها.', 'Select the environment in VS Code and run the `sys.prefix` example inside and outside it.'),
        B('ثبّت uv من موقعه الرسمي وأنشئ مشروعاً بـ `uv init` وأضف حزمة بـ `uv add`.', 'Install uv from its official site, create a project with `uv init` and add a package with `uv add`.')
      ],
      code: [
        { u: B('خطوات أي مشروع جديد (venv)', 'Steps for any new project (venv)'), p: 'mkdir invoice-bot && cd invoice-bot\npython -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install -U pip\npython -m pip install requests python-dotenv\npython -m pip freeze > requirements.txt\necho .venv/ >> .gitignore' }
      ],
      words: [
        { t: 'virtual environment', m: B('فولدر فيه Python وحزم خاصة بمشروع واحد', 'a folder with a Python and packages for one project'), ex: '.venv' },
        { t: 'venv', m: B('موديول Python الذي ينشئ البيئات الافتراضية', 'the Python module that creates virtual environments'), ex: 'python -m venv .venv' },
        { t: 'activate', m: B('تفعيل البيئة حتى تشير python وpip إليها', 'switching on an environment so python and pip point to it'), ex: 'source .venv/bin/activate' },
        { t: 'interpreter path', m: B('مكان ملف python الذي يشغّل الكود', 'the location of the python program that runs the code'), ex: 'sys.executable' },
        { t: 'uv', m: B('أداة سريعة للبيئات والحزم وإصدارات Python', 'a fast tool for environments, packages and Python versions'), ex: 'uv add requests' },
        { t: 'pyproject.toml', m: B('ملف إعدادات المشروع الحديث: الاسم والحزم والأدوات', 'the modern project settings file: name, packages and tools'), ex: 'dependencies = ["requests"]' },
        { t: 'lock file', m: B('ملف يسجّل الإصدارات بالضبط حتى يتكرر التثبيت', 'a file recording exact versions so installs repeat'), ex: 'uv.lock' }
      ],
      read: ['lib:venv — Virtual environments', { lib: 'uv documentation', what: B('اقرأ Getting started وWorking on projects.', 'Read Getting started and Working on projects.') }],
      challenge: B('أنشئ المشروع نفسه مرتين: مرة بـ venv + requirements.txt ومرة بـ uv + pyproject.toml، وقِس وقت تثبيت `pandas` في الاثنين، واكتب رأيك في سطرين.', 'Set up the same project twice: once with venv + requirements.txt and once with uv + pyproject.toml, time installing `pandas` in both, and write your view in two lines.'),
      quiz: [
        { q: B('فولدر `.venv` المفروض أن:', 'The `.venv` folder should be:'), o: [B('يوضع في .gitignore', 'listed in .gitignore'), B('يُرفع على GitHub', 'pushed to GitHub'), B('يُنسخ لكل مشروع', 'copied to every project')], a: 0, why: B('يُنشأ من جديد من requirements أو pyproject.', 'It is rebuilt from requirements or pyproject.') },
        { q: B('`uv run main.py`:', '`uv run main.py`:'), o: [B('يشغّل داخل بيئة المشروع بدون تفعيل', 'runs inside the project environment without activation'), B('يثبّت uv', 'installs uv'), B('ينشئ ملف main.py', 'creates main.py')], a: 0, why: B('uv يدير البيئة بنفسه.', 'uv manages the environment itself.') },
        { q: B('كيف تعرف أيّ Python يشغّل الكود؟', 'How do you see which Python runs your code?'), o: ['sys.executable', 'pip list', 'python --help'], a: 0, why: B('يطبع المسار.', 'It prints the path.') }
      ] },

    { title: B('هيكل المشروع والأسرار وGit', 'Project layout, secrets and Git'),
      goal: B('تنظّم المشروع في package بـ `__init__.py`، وتضع الأسرار في `.env` وتقرأها بـ python-dotenv، وتجهّز `.gitignore` وREADME.', 'Organise a project as a package with `__init__.py`, keep secrets in `.env` read with python-dotenv, and prepare `.gitignore` and a README.'),
      learn: [
        { h: B('package = فولدر موديولات', 'A package is a folder of modules'),
          p: B('فولدر فيه `__init__.py` (يمكن أن يكون فارغاً) يصبح package تستورد منه: `from mytools.text import clean_phone`. داخل الـ package يمكنك استخدام import نسبي: `from .text import clean_phone`. هذا هو الشكل الذي ستجده في أي مشروع حقيقي.', 'A folder with an `__init__.py` (it may be empty) becomes a package you import from: `from mytools.text import clean_phone`. Inside the package you can use relative imports: `from .text import clean_phone`. Every real project looks like this.'),
          ex: 'invoice-bot/\n├── .venv/              (not in Git)\n├── .env               (secrets, not in Git)\n├── .gitignore\n├── README.md\n├── requirements.txt\n├── main.py\n└── mytools/\n    ├── __init__.py\n    ├── text.py\n    └── money.py' },
        { h: B('الأسرار في .env', 'Secrets in .env'),
          p: B('لا تكتب أبداً API key أو كلمة مرور في الكود: ستصل إلى GitHub وسيراها كل من يرى الكود. ضعها في ملف `.env` (`API_KEY=...`)، وأضف `.env` إلى `.gitignore`، واقرأه بـ `load_dotenv()` ثم `os.environ`. أنشئ `.env.example` بالأسماء بدون القيم حتى يعرف الناس كيف يملؤونه.', 'Never write an API key or password in code: it will reach GitHub and anyone who sees the code sees it. Put it in a `.env` file (`API_KEY=...`), add `.env` to `.gitignore`, and read it with `load_dotenv()` then `os.environ`. Ship a `.env.example` with the names but no values so others know what to fill in.'),
          ex: '# .env  (never committed)\nSHOP_API_KEY=demo-key-not-real-123\nSMTP_PASSWORD=change-me\n\n# main.py\nimport os\nfrom dotenv import load_dotenv\n\nload_dotenv()\napi_key = os.environ["SHOP_API_KEY"]\nprint("key loaded:", api_key[:4] + "…")', show: 1 },
        { h: B('.gitignore وREADME', '.gitignore and README'),
          p: B('`.gitignore` يخبر Git بما يتجاهله: `.venv/` و`.env` و`__pycache__/` وملفات الناتج. وREADME.md أول ما يقرؤه أي شخص: ماذا يفعل المشروع، وكيف تثبّته، وكيف تشغّله، وأمثلة. Git بالتفصيل في رحلة n8n أسبوع 2.', '`.gitignore` tells Git what to ignore: `.venv/`, `.env`, `__pycache__/` and output files. README.md is the first thing anyone reads: what the project does, how to install it, how to run it, and examples. Git in depth is in week 2 of the n8n journey.'),
          ex: '# .gitignore\n.venv/\n.env\n__pycache__/\n*.pyc\noutput/\n\n# README.md\n# Invoice bot\nSends the monthly invoices by email.\n## Setup\npython -m venv .venv\npip install -r requirements.txt\ncp .env.example .env   # then fill it in\n## Run\npython main.py --month 2026-09' }
      ],
      practice: [
        B('حوّل `text_tools.py` إلى package اسمه `mytools` فيه موديولان واستورد منه.', 'Turn `text_tools.py` into a package called `mytools` with two modules and import from it.'),
        B('ثبّت `python-dotenv` واقرأ قيمة تجريبية من `.env` (ليست مفتاحاً حقيقياً).', 'Install `python-dotenv` and read a test value from `.env` (not a real key).'),
        B('اكتب `.gitignore` و`.env.example` وREADME لمشروعك.', 'Write a `.gitignore`, a `.env.example` and a README for your project.'),
        B('نفّذ `git init` و`git status` وتأكّد أن `.env` و`.venv` لا يظهران.', 'Run `git init` and `git status` and confirm `.env` and `.venv` do not show up.')
      ],
      code: [
        { u: B('إعدادات من البيئة بقيم افتراضية', 'Settings from the environment with defaults'), p: 'import os\n\nclass Settings:\n    api_url = os.environ.get("SHOP_API_URL", "https://jsonplaceholder.typicode.com")\n    timeout = float(os.environ.get("TIMEOUT", "10"))\n    debug = os.environ.get("DEBUG", "0") == "1"\n\nprint(Settings.api_url, Settings.timeout, Settings.debug)', run: 1 }
      ],
      words: [
        { t: '__init__.py', m: B('الملف الذي يجعل الفولدر package', 'the file that makes a folder a package'), ex: 'mytools/__init__.py' },
        { t: 'relative import', m: B('استيراد من الـ package نفسه بنقطة', 'importing from the same package with a dot'), ex: 'from .text import clean_phone' },
        { t: '.env file', m: B('ملف أسرار وإعدادات يُقرأ في البيئة ولا يُرفع', 'a file of secrets and settings loaded into the environment, never committed'), ex: 'API_KEY=...' },
        { t: 'python-dotenv', m: B('حزمة تقرأ .env وتضعه في os.environ', 'a package that loads .env into os.environ'), ex: 'load_dotenv()' },
        { t: '.gitignore', m: B('ملف يخبر Git بتجاهل ملفات معيّنة', 'a file telling Git which files to ignore'), ex: '.venv/\n.env' },
        { t: 'README', m: B('ملف الشرح الأساسي للمشروع', 'the main explanation file of a project'), ex: 'README.md' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 6.4 Packages.', 'Read 6.4 Packages.') }, { lib: 'The Twelve-Factor App', what: B('اقرأ III. Config فقط.', 'Read only III. Config.') }, { t: B('وحدة مشتركة: Git', 'Shared module: Git'), url: 'modules.html#git', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('جهّز «قالب مشروع» خاصاً بك (فولدر فيه .gitignore و.env.example وREADME وrequirements.txt وpackage فارغ وmain.py بـ main()) وارفعه على GitHub كـ template repository.', 'Prepare your own «project template» (a folder with .gitignore, .env.example, README, requirements.txt, an empty package and a main.py with main()) and push it to GitHub as a template repository.'),
      quiz: [
        { q: B('API key المفروض أن يكون في:', 'An API key belongs in:'), o: [B('.env ويتجاهله Git', '.env, ignored by Git'), B('main.py', 'main.py'), B('README', 'the README')], a: 0, why: B('حتى لا يتسرب.', 'So it never leaks.') },
        { q: B('يصبح الفولدر package عندما يكون فيه:', 'A folder is a package when it has:'), o: ['__init__.py', 'main.py', 'README.md'], a: 0, why: B('هذا هو التعريف التقليدي.', 'That is the classic definition.') },
        { q: B('`.env.example` فائدته:', 'What `.env.example` is for:'), o: [B('يوضح أسماء المتغيرات المطلوبة بدون قيم', 'shows the needed variable names without values'), B('نسخة احتياطية من الأسرار', 'a backup of the secrets'), B('يُقرأ بدل .env', 'it is read instead of .env')], a: 0, why: B('دليل لمن سيشغّل المشروع.', 'A guide for whoever runs the project.') }
      ] },

    { title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
      goal: B('تحوّل أدواتك إلى مشروع مرتب ببيئة وحزم وأسرار مضبوطة، وتجتاز اختبار الأسبوع.', 'Turn your tools into a tidy project with a proper environment, packages and secrets, and pass the weekly test.'),
      review: [
        B('أشكال import، وموديولاتك، والـ shadowing، و`__name__`.', 'The forms of import, your own modules, shadowing and `__name__`.'),
        B('os.environ وsys.argv وitertools وfunctools وstatistics.', 'os.environ, sys.argv, itertools, functools and statistics.'),
        B('pip وPyPI وrequirements.txt والتثبيت بحذر.', 'pip, PyPI, requirements.txt and careful installs.'),
        B('venv والتفعيل وVS Code، وuv وpyproject.toml.', 'venv, activation and VS Code, and uv and pyproject.toml.'),
        B('الـ package و`__init__.py` و.env و.gitignore وREADME.', 'Packages, `__init__.py`, .env, .gitignore and the README.')
      ],
      project: B('**مكتبة أدواتك** (`mytools`): مشروع بـ uv (أو venv) فيه package `mytools` بموديولات `text` (دوال التنظيف) و`money` (format_money وVAT بـ Decimal) و`dates` (parse_date تُرجع None إذا كان خطأ). `cli.py` يأخذ أمراً من `sys.argv` (`clean-phone 010-123` أو `vat 100`) ويطبع النتيجة، وإذا كان الأمر خطأ يطبع المساعدة ويخرج بـ `sys.exit(1)`. ملف `tests.py` فيه 15 assert. وفي المشروع `.gitignore` و`.env.example` (`DEFAULT_VAT=0.14` يُقرأ بـ dotenv) وREADME بأمثلة، وهو مرفوع على GitHub بدون أي سر.', '**Your tools library** (`mytools`): a uv (or venv) project with a `mytools` package containing `text` (the cleaning functions), `money` (format_money and VAT with Decimal) and `dates` (parse_date returning None when invalid). `cli.py` takes a command from `sys.argv` (`clean-phone 010-123` or `vat 100`) and prints the result, printing help and exiting with `sys.exit(1)` on a wrong command. `tests.py` has 15 asserts. The project has `.gitignore`, `.env.example` (`DEFAULT_VAT=0.14`, read with dotenv) and a README with examples, and is pushed to GitHub with no secret in it.'),
      test: [
        { q: B('`import collections as c` بعدها:', 'After `import collections as c`:'), o: ['c.Counter', 'collections.Counter', 'Counter'], a: 0, why: B('الاسم المختصر فقط متاح.', 'Only the alias is available.') },
        { q: B('`ModuleNotFoundError: No module named \'requests\'` الحل في الغالب:', 'The usual fix for `ModuleNotFoundError: No module named \'requests\'`:'), o: [B('ثبّتها في البيئة العاملة', 'install it in the active environment'), B('غيّر اسم الملف', 'rename the file'), B('أعد تشغيل الجهاز', 'restart the computer')], a: 0, why: B('غالباً ليست مثبتة في هذه البيئة.', 'It is usually not installed in that environment.') },
        { q: B('`sys.argv[0]` يكون:', '`sys.argv[0]` is:'), o: [B('اسم السكربت', 'the script name'), B('أول معامل', 'the first argument'), B('إصدار Python', 'the Python version')], a: 0, why: B('المعاملات من [1].', 'Arguments start at [1].') },
        { q: B('`list(batched("abcde", 2))`:', '`list(batched("abcde", 2))`:'), o: ['[("a", "b"), ("c", "d"), ("e",)]', '["ab", "cd", "e"]', '[("a", "b"), ("c", "d")]'], a: 0, why: B('آخر دفعة أقل.', 'The last batch is shorter.') },
        { q: B('`pip freeze`:', '`pip freeze`:'), o: [B('يطبع الحزم المثبتة بإصداراتها', 'prints installed packages with versions'), B('يوقف pip', 'stops pip'), B('يحذف الحزم', 'removes packages')], a: 0, why: B('يُحفظ في requirements.txt.', 'Usually saved to requirements.txt.') },
        { q: B('على Windows PowerShell التفعيل:', 'Activation on Windows PowerShell:'), o: ['.venv\\Scripts\\Activate.ps1', 'source .venv/bin/activate', 'venv on'], a: 0, why: B('source للـ Mac/Linux.', 'source is for Mac/Linux.') },
        { q: B('`uv add requests` ينفّذ:', '`uv add requests`:'), o: [B('يثبّت ويسجّل في pyproject.toml', 'installs and records it in pyproject.toml'), B('يثبّت فقط', 'only installs'), B('ينشئ venv فقط', 'only makes a venv')], a: 0, why: B('التثبيت والتسجيل معاً.', 'Install and record together.') },
        { q: B('`from .money import vat` النقطة معناها:', 'In `from .money import vat` the dot means:'), o: [B('من الـ package نفسه', 'from the same package'), B('من الفولدر الأب', 'from the parent folder'), B('ملف مخفي', 'a hidden file')], a: 0, why: B('import نسبي.', 'A relative import.') },
        { q: B('أيّ ملف لا يُرفع على GitHub؟', 'Which file must not go to GitHub?'), o: ['.env', '.env.example', 'requirements.txt'], a: 0, why: B('فيه الأسرار.', 'It holds the secrets.') },
        { q: B('`@lru_cache` مفيد عندما:', '`@lru_cache` helps when:'), o: [B('دالة بطيئة تُستدعى بالقيم نفسها كثيراً', 'a slow function is called with the same values a lot'), B('الدالة تطبع', 'the function prints'), B('الدالة تكتب ملفات', 'the function writes files')], a: 0, why: B('يُرجع النتيجة المحفوظة.', 'It returns the saved result.') },
        { q: B('حزمة اسمها يشبه حزمة مشهورة بحرف:', 'A package named like a famous one but one letter off:'), o: [B('خطر محتمل؛ لا تثبّتها', 'a likely danger; do not install it'), B('نسخة أسرع', 'a faster copy'), B('الحزمة نفسها', 'the same package')], a: 0, why: B('typosquatting.', 'Typosquatting.') },
        { q: B('أول شيء في README:', 'The first thing in a README:'), o: [B('ماذا يفعل المشروع', 'what the project does'), B('رخصة الخط', 'the font licence'), B('كل الكود', 'all of the code')], a: 0, why: B('القارئ يريد أن يعرف أين هو.', 'Readers want to know where they are.') }
      ] }
  ]
};
