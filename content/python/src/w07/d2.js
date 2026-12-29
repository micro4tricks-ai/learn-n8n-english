// Python week 7, day 2 — a tour of the standard library: os/sys/time, random/secrets, itertools, functools, textwrap/string, fingerprints.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('جولة في المكتبة القياسية', 'A tour of the standard library'),
  goal: B('تعرف ما يأتي مع بايثون دون تثبيت، فتبحث فيه قبل أن تكتب الحل بنفسك: بيئة التشغيل، والعشوائية، والدفعات، والحفظ المؤقت، والنصوص.',
    'Know what comes with Python with nothing to install, so you look there before writing it yourself: the running environment, randomness, batches, caching and text.'),
  learn: [
    L(B('`os` و`sys`: ما حول برنامجك', '`os` and `sys`: what is around your program'),
      B('**المكتبة القياسية** نحو 200 وحدة تأتي مع بايثون. نبدأ بالتي تربط برنامجك بالجهاز:\n\n- `sys.argv`: الكلمات المكتوبة بعد اسم الملف في الطرفية. الأولى اسم الملف نفسه، وكلها نصوص.\n- `sys.exit(1)`: ينهي البرنامج ويخبر من شغّله أنه فشل. و`0` تعني النجاح.\n- `os.environ.get("NAME", "default")`: يقرأ **متغير بيئة**، وهو إعداد يعيش خارج الكود. هنا توضع المفاتيح السرية.\n- `os.getcwd()`: المجلد الحالي.',
        'The **standard library** is about 200 modules that come with Python. We start with those that join your program to the machine:\n\n- `sys.argv`: the words typed after the file name in the terminal. The first is the file name itself, and all of them are texts.\n- `sys.exit(1)`: ends the program and tells whoever ran it that it failed. `0` means success.\n- `os.environ.get("NAME", "default")`: reads an **environment variable**, a setting that lives outside the code. Secret keys go here.\n- `os.getcwd()`: the current folder.'),
      `import os
import sys

def main(argv: list[str]) -> int:
    """python greet.py Sara 2 -> prints the greeting twice."""
    if len(argv) != 3 or not argv[2].isdecimal():
        print("Usage: python greet.py <name> <times>")
        return 1
    for _ in range(int(argv[2])):
        print(f"Hello {argv[1]}")
    return 0

print("result:", main(["greet.py", "Sara", "2"]))     # in a real file: sys.exit(main(sys.argv))
print("result:", main(["greet.py"]))
print(os.environ.get("SHOP_CITY", "not set"))`,
      B('`os.environ["NAME"]` دون `get` يعطي `KeyError` إذا غاب المتغير. وهذا مفيد إذا كان البرنامج لا يعمل بدونه.', '`os.environ["NAME"]` without `get` gives a `KeyError` when the variable is missing. That is useful when the program cannot work without it.'), { run: 1 }),
    L(B('`random` للألعاب و`secrets` للأمان', '`random` for games and `secrets` for safety'),
      B('`random.choice(items)` تختار عنصراً، و`random.sample(items, 3)` تختار ثلاثة دون تكرار، و`random.shuffle(a)` تخلط القائمة في مكانها وتعيد `None`.\n\nإذا كتبت `random.seed(7)` في البداية ظهرت الأرقام نفسها في كل تشغيل، وهذا مفيد في الاختبار.\n\nولهذا السبب نفسه لا تصلح `random` لكلمات المرور والرموز: يمكن توقعها. استعمل `secrets.token_urlsafe(16)` أو `secrets.choice`.',
        '`random.choice(items)` picks an item, `random.sample(items, 3)` picks three with no repeats, and `random.shuffle(a)` mixes the list in place and returns `None`.\n\nWith `random.seed(7)` at the start you get the same numbers on every run, which helps in testing.\n\nFor that same reason `random` does not fit passwords and codes: it can be predicted. Use `secrets.token_urlsafe(16)` or `secrets.choice`.'),
      `import random
import secrets

names = ["Sara", "Omar", "Huda", "Ali"]
random.seed(7)
first = random.sample(names, 2)
random.seed(7)
print(first == random.sample(names, 2))        # same seed, same pick
print(len(set(random.sample(names, 3))))       # never a repeat

code = "".join(secrets.choice("0123456789") for _ in range(6))
print(len(code), code.isdecimal())
print(len(secrets.token_urlsafe(16)))`, null, { run: 1 }),
    L(B('`itertools`: المرور بطرق جاهزة', '`itertools`: ready ways to loop'),
      B('| الأداة | ما تعطيه |\n|---|---|\n| `batched(a, 100)` | دفعات من 100، والأخيرة قد تكون أقصر |\n| `chain(a, b)` | القائمتان واحدة بعد أخرى |\n| `islice(gen, 5)` | أول خمسة من أي مولّد |\n| `combinations(a, 2)` | كل زوج مختلف مرة واحدة |\n| `product(a, b)` | كل عنصر من الأولى مع كل عنصر من الثانية |\n\n`batched` هي الأنفع مع الـ APIs، فكثير منها يقبل 100 سجل في الطلب الواحد. كلها مولّدات: تعمل عند الطلب وتُستهلك مرة واحدة.',
        '| Tool | What it gives |\n|---|---|\n| `batched(a, 100)` | groups of 100; the last may be shorter |\n| `chain(a, b)` | the two lists one after the other |\n| `islice(gen, 5)` | the first five of any generator |\n| `combinations(a, 2)` | every different pair once |\n| `product(a, b)` | every item of the first with every item of the second |\n\n`batched` is the most useful one with APIs, as many of them accept 100 records per request. All of them are generators: they work on demand and are used up after one pass.'),
      `from itertools import batched, chain, combinations, islice, product

orders = list(range(1, 8))
for group in batched(orders, 3):
    print("send", group)

print(list(chain(["a"], ["b", "c"])))
print(list(islice((n * n for n in orders), 3)))
print(list(combinations(["Sara", "Omar", "Huda"], 2)))
print([size + "-" + color for size, color in product("SM", ["red", "blue"])])`, null, { run: 1 }),
    L(B('`functools`: لا تحسب الشيء مرتين', '`functools`: never work it out twice'),
      B('`@lru_cache` مزخرف جاهز يحفظ ناتج كل مدخلات. الاستدعاء الثاني بالمدخلات نفسها يعود فوراً من الحفظ.\n\nشروط استعماله:\n\n1. الدالة نقية: لا وقت ولا عشوائية ولا بيانات تتغير في الخارج.\n2. المدخلات لا تتغير: نص أو رقم أو tuple. والقائمة تعطي `TypeError: unhashable`.\n3. ضع حداً: `maxsize=1000`. القيمة `None` تعني بلا حد، فتكبر الذاكرة في برنامج يعمل أياماً.\n\nو`cache_info()` تخبرك كم مرة أفادك الحفظ.',
        '`@lru_cache` is a ready decorator that keeps the result of each set of inputs. A second call with the same inputs comes back at once from the store.\n\nConditions for using it:\n\n1. The function is pure: no time, no randomness, no outside data that changes.\n2. The inputs cannot change: a text, a number or a tuple. A list gives `TypeError: unhashable`.\n3. Set a limit, `maxsize=1000`. The value `None` means no limit, so memory grows in a program that runs for days.\n\n`cache_info()` tells you how many times the store helped.'),
      `from functools import lru_cache

calls = 0

@lru_cache(maxsize=1000)
def shipping_cost(city: str, weight: int) -> int:
    global calls
    calls += 1                     # only to show how often it really runs
    return 20 + weight * 3 + (15 if city != "Riyadh" else 0)

orders = [("Riyadh", 2), ("Jeddah", 1), ("Riyadh", 2), ("Riyadh", 2)]
print([shipping_cost(city, weight) for city, weight in orders])
print("really worked out:", calls)
print(shipping_cost.cache_info())`, null, { run: 1 }),
    L(B('نصوص وبصمات', 'Texts and fingerprints'),
      B('- `textwrap.shorten(text, 30)` تختصر النص عند حد كلمة، و`textwrap.dedent` تزيل المسافة المشتركة من نص متعدد الأسطر.\n- `string.ascii_letters` و`string.digits` و`string.punctuation` نصوص جاهزة للفحص.\n- `hashlib.sha256(data).hexdigest()` **بصمة** ثابتة: البيانات نفسها تعطي البصمة نفسها، وتغيير حرف يغيرها كلها. تعرف بها هل وصلك هذا الطلب من قبل.\n- `base64` يحوّل البيانات إلى حروف آمنة للإرسال. وهو **ليس تشفيراً**، فأي شخص يستطيع إرجاعه.\n\nقبل أن تكتب دالة عامة ابحث في فهرس المكتبة: الأرجح أنها موجودة.',
        '- `textwrap.shorten(text, 30)` cuts a text at a word, and `textwrap.dedent` takes off the shared spaces of a text with many lines.\n- `string.ascii_letters`, `string.digits` and `string.punctuation` are ready texts for checks.\n- `hashlib.sha256(data).hexdigest()` is a fixed **fingerprint**: the same data give the same one, and changing a letter changes all of it. With it you know whether this order reached you before.\n- `base64` turns data into letters that are safe to send. It is **not encryption**: anyone can turn it back.\n\nBefore you write a general function, look in the index of the library: it is probably there.'),
      `import base64
import hashlib
import string
import textwrap

print(textwrap.shorten("The invoice was sent to the client on Sunday morning", 30))
print(hashlib.sha256("order 1001".encode()).hexdigest()[:12])
print(hashlib.sha256("order 1002".encode()).hexdigest()[:12])

packed = base64.b64encode("user:pass".encode()).decode()
print(packed, "->", base64.b64decode(packed).decode())
print([ch for ch in "a1-b2!" if ch in string.punctuation])`,
      B('هذه الأدوات تعمل على bytes وليس على نص، لذلك `.encode()` قبلها و`.decode()` بعدها. التفصيل في الأسبوع 9.', 'These tools work on bytes and not on text, hence `.encode()` before and `.decode()` after. The details come in week 9.'), { run: 1 })
  ],
  practice: [
    P('اكتب `greet.py` يقرأ `sys.argv` حقيقياً، وشغّله بمدخلات صحيحة وناقصة.', 'Write a `greet.py` that reads the real `sys.argv`, and run it with right and missing inputs.', 'بعد كل تشغيل في PowerShell اكتب `$LASTEXITCODE`: ترى 0 أو 1.', 'After each run in PowerShell type `$LASTEXITCODE`: you see 0 or 1.'),
    P('اجعل برنامجاً يقرأ `LANG_CODE` من البيئة، وقيمته المبدئية `ar`. شغّله بعد `$env:LANG_CODE = "en"`.', 'Make a program read `LANG_CODE` from the environment, with `ar` as the default. Run it after `$env:LANG_CODE = "en"`.', 'تبقى القيمة في هذه النافذة فقط، وتختفي عند إغلاقها.', 'The value stays in this window only and disappears when you close it.'),
    P('قسّم 250 رقماً إلى دفعات من 100 بـ `batched` واطبع طول كل دفعة.', 'Split 250 numbers into groups of 100 with `batched` and print the length of each.', '100 ثم 100 ثم 50.', '100, then 100, then 50.'),
    P('ضع `@lru_cache` فوق دالة تعيد رقماً عشوائياً واستدعها ثلاث مرات. ماذا ترى؟', 'Put `@lru_cache` above a function that returns a random number and call it three times. What do you see?', 'الرقم نفسه ثلاث مرات، لأن الدالة ليست نقية. الحفظ هنا خطأ.', 'The same number three times, because the function is not pure. Caching is wrong here.'),
    P('احسب بصمة نصين يختلفان في مسافة واحدة.', 'Work out the fingerprint of two texts that differ by one space.', 'البصمتان مختلفتان تماماً. نظّف النص بـ `strip` قبل البصمة إذا كانت المسافة لا تهمك.', 'The two are completely different. Clean the text with `strip` first if the space does not matter to you.'),
    P('افتح فهرس المكتبة القياسية واختر ثلاث وحدات لم تسمع بها، واكتب جملة عن كل منها.', 'Open the index of the standard library, choose three modules you never heard of, and write one sentence on each.', 'اقتراحات: `difflib` و`zipfile` و`webbrowser`.', 'Suggestions: `difflib`, `zipfile` and `webbrowser`.')
  ],
  drills: [
    D(B('اكتب `send_all(items, size)` تعيد قائمة بأطوال الدفعات. استعمل `batched`.', 'Write `send_all(items, size)` that returns a list of the lengths of the groups. Use `batched`.'),
      'from itertools import batched\n\ndef send_all(items, size):\n    pass\n', { test: 'assert send_all(range(250), 100) == [100, 100, 50]\nassert send_all([], 10) == []\nassert send_all("abcd", 2) == [2, 2]' },
      [B('كل دفعة tuple لها طول.', 'Each group is a tuple with a length.'), B('`[len(group) for group in batched(items, size)]`', '`[len(group) for group in batched(items, size)]`')],
      'from itertools import batched\n\ndef send_all(items, size):\n    return [len(group) for group in batched(items, size)]\n'),
    D(B('اكتب `parse_args(argv)` تعيد `(name, times)`. إذا غاب العدد فهو 1، وإذا غاب الاسم تعيد `None`.', 'Write `parse_args(argv)` that returns `(name, times)`. If the number is missing it is 1, and if the name is missing return `None`.'),
      'def parse_args(argv):\n    return argv[1], argv[2]\n', { test: 'assert parse_args(["greet.py", "Sara", "3"]) == ("Sara", 3), str(parse_args(["greet.py", "Sara", "3"]))\nassert parse_args(["greet.py", "Sara"]) == ("Sara", 1)\nassert parse_args(["greet.py"]) is None' },
      [B('كل ما في `argv` نصوص، فحوّل العدد.', 'Everything in `argv` is text, so convert the number.'), B('افحص `len(argv)` أولاً.', 'Check `len(argv)` first.')],
      'def parse_args(argv):\n    if len(argv) < 2:\n        return None\n    times = int(argv[2]) if len(argv) > 2 else 1\n    return argv[1], times\n'),
    D(B('أضف الحفظ إلى الدالة حتى لا تعمل أكثر من مرة للمدينة نفسها.', 'Add caching to the function so that it never runs more than once for the same city.'),
      'runs = []\n\ndef distance(city):\n    runs.append(city)\n    return len(city) * 100\n', { test: 'for c in ["Abha", "Jeddah", "Abha", "Abha"]:\n    distance(c)\nassert runs == ["Abha", "Jeddah"], "it ran for " + str(runs)\nassert distance("Abha") == 400' },
      [B('مزخرف جاهز من `functools`.', 'A ready decorator from `functools`.'), B('`@lru_cache(maxsize=100)` فوق `def`.', '`@lru_cache(maxsize=100)` above `def`.')],
      'from functools import lru_cache\n\nruns = []\n\n@lru_cache(maxsize=100)\ndef distance(city):\n    runs.append(city)\n    return len(city) * 100\n'),
    D(B('اكتب `fingerprint(order)` تعيد أول 12 حرفاً من بصمة `sha256` للنص بعد حذف مسافات الأطراف وتصغير الحروف.', 'Write `fingerprint(order)` that returns the first 12 characters of the `sha256` of the text, after stripping the ends and using small letters.'),
      'import hashlib\n\ndef fingerprint(order):\n    return order\n', { test: 'a = fingerprint("Order 1001")\nassert len(a) == 12, "length " + str(len(a))\nassert a == fingerprint("  order 1001 "), "clean the text first"\nassert a != fingerprint("order 1002")\nassert a == __import__("hashlib").sha256(b"order 1001").hexdigest()[:12]' },
      [B('نظّف، ثم `.encode()`، ثم البصمة.', 'Clean, then `.encode()`, then the fingerprint.'), B('`hashlib.sha256(text.encode()).hexdigest()[:12]`', '`hashlib.sha256(text.encode()).hexdigest()[:12]`')],
      'import hashlib\n\ndef fingerprint(order):\n    text = order.strip().lower()\n    return hashlib.sha256(text.encode()).hexdigest()[:12]\n'),
    D(B('اكتب `fixtures(teams)` تعيد كل مباراة بين فريقين مختلفين مرة واحدة، نصاً مثل `A v B`.', 'Write `fixtures(teams)` that returns every match between two different teams once, as a text such as `A v B`.'),
      'def fixtures(teams):\n    pass\n', { test: 'assert fixtures(["A", "B", "C"]) == ["A v B", "A v C", "B v C"], str(fixtures(["A", "B", "C"]))\nassert fixtures(["A"]) == []\nassert len(fixtures(list("ABCDEF"))) == 15' },
      [B('أداة من `itertools` تعطي الأزواج.', 'A tool in `itertools` gives the pairs.'), B('`for a, b in combinations(teams, 2)`', '`for a, b in combinations(teams, 2)`')],
      'from itertools import combinations\n\ndef fixtures(teams):\n    return [f"{a} v {b}" for a, b in combinations(teams, 2)]\n')
  ],
  code: [
    C(B('لا ترسل الطلب نفسه مرتين', 'Never send the same order twice'),
      `import hashlib

seen: set[str] = set()

def key_of(order: dict) -> str:
    """The same order always gives the same short key."""
    text = "|".join(str(order[name]).strip().lower() for name in ("customer", "item", "qty"))
    return hashlib.sha256(text.encode()).hexdigest()[:16]

orders = [
    {"customer": "Sara", "item": "Pen", "qty": 3},
    {"customer": " sara ", "item": "pen", "qty": 3},      # typed again by mistake
    {"customer": "Sara", "item": "Pen", "qty": 4},
]
for order in orders:
    key = key_of(order)
    print("skip" if key in seen else "send", order)
    seen.add(key)`),
    C(B('كلمة مرور قوية بشروط', 'A strong password with rules'),
      `import secrets
import string

def make_password(length: int = 14) -> str:
    """At least one small letter, one capital and one digit."""
    letters = string.ascii_letters + string.digits
    while True:
        word = "".join(secrets.choice(letters) for _ in range(length))
        if any(c.islower() for c in word) and any(c.isupper() for c in word) and any(c.isdigit() for c in word):
            return word

word = make_password()
print(len(word), word.isalnum())        # do not print a real password`)
  ],
  words: [
    W('standard library', 'الوحدات التي تأتي مع بايثون', 'the modules that come with Python', 'math, json, csv, datetime'),
    W('environment variable', 'إعداد يعيش خارج الكود', 'a setting that lives outside the code', 'os.environ.get("API_KEY")'),
    W('sys.argv', 'الكلمات المكتوبة بعد اسم الملف', 'the words typed after the file name', '["greet.py", "Sara", "2"]'),
    W('itertools', 'وحدة فيها طرق جاهزة للمرور', 'a module with ready ways to loop', 'from itertools import batched'),
    W('lru_cache', 'مزخرف يحفظ نواتج الدالة', 'a decorator that keeps a function\'s results', '@lru_cache(maxsize=1000)'),
    W('batch', 'مجموعة تُرسل أو تُعالج معاً', 'a group sent or handled together', '100 records per request'),
    W('functools', 'وحدة فيها أدوات تعمل على الدوال', 'a module of tools that work on functions', 'from functools import lru_cache')
  ],
  read: [
    R('The Python Standard Library', 'https://docs.python.org/3/library/index.html', 'مرّ على العناوين فقط، واعرف ما هو موجود.', 'Only go through the titles, to know what exists.'),
    R('Python docs: itertools', 'https://docs.python.org/3/library/itertools.html', 'الجداول الثلاثة في أول الصفحة تكفي.', 'The three tables at the top are enough.')
  ],
  challenge: B('اكتب `pick.py`: يأخذ من الطرفية عدداً وأسماء، مثل `python pick.py 2 Sara Omar Huda`، ويختار هذا العدد عشوائياً. إذا كان العدد أكبر من الأسماء أو ليس عدداً اطبع طريقة الاستعمال واخرج بالرقم 1.',
    'Write `pick.py`: it takes a number and names from the terminal, such as `python pick.py 2 Sara Omar Huda`, and picks that many at random. If the number is larger than the names, or is not a number, print the usage and exit with 1.'),
  quiz: [
    T(B('شغّلت `python pay.py Ali 50`. ما قيمة `sys.argv[2]`؟ اكتبها كما تطبعها `print`.', 'You ran `python pay.py Ali 50`. What is `sys.argv[2]`? Type it as `print` shows it.'), ['50', '"50"', "'50'"], B('المكان 0 هو اسم الملف و1 هو `Ali`. والقيمة نص، فحوّلها بـ `int`.', 'Position 0 is the file name and 1 is `Ali`. The value is a text, so convert it with `int`.')),
    Q(B('ماذا يعني خروج البرنامج بالرقم 0؟', 'What does it mean when a program exits with 0?'), [B('انتهى بنجاح', 'It ended well'), B('فشل من البداية', 'It failed at the start'), B('لم يطبع شيئاً', 'It printed nothing'), B('لم يأخذ مدخلات', 'It took no inputs')], B('أي رقم غير الصفر يعني الفشل، وتعتمد عليه الأدوات التي تشغّل برنامجك.', 'Any other number means failure, and the tools that run your program rely on it.')),
    Q(B('تحتاج إلى رمز تحقق من 6 أرقام ترسله إلى عميل. أي وحدة؟', 'You need a 6-digit code to send to a customer. Which module?'), ['secrets', 'random', 'math', 'time'], B('أرقام `random` يمكن توقعها، و`secrets` مصنوعة لهذا الغرض.', 'The numbers of `random` can be predicted, and `secrets` was made for this.')),
    Q(B('كم دفعة يعطي `batched(range(10), 4)`؟', 'How many groups does `batched(range(10), 4)` give?'), ['3', '2', '4', '10'], B('أربعة ثم أربعة ثم اثنان. الدفعة الأخيرة قد تكون أقصر.', 'Four, then four, then two. The last group may be shorter.'), 'from itertools import batched\nprint(len(list(batched(range(10), 4))))'),
    Q(B('أي دالة تصلح لـ `@lru_cache`؟', 'Which function fits `@lru_cache`?'), [B('تحسب الضريبة من السعر', 'Works out the VAT of a price'), B('تعيد الوقت الحالي', 'Returns the present time'), B('ترسل رسالة إلى عميل', 'Sends a message to a customer'), B('تقرأ رصيداً يتغير', 'Reads a balance that changes')], B('ناتجها يعتمد على مدخلاتها فقط. والأخريات ستعيد قيمة قديمة أو لا تعمل.', 'Its result depends only on its input. The others would give an old value, or not run at all.')),
    Q(B('مررت قائمة إلى دالة عليها `@lru_cache`. ماذا يحدث؟', 'You passed a list to a function with `@lru_cache`. What happens?'), ['TypeError', B('تعمل وتُحفظ', 'It runs and is kept'), B('تعمل ولا تُحفظ', 'It runs and is not kept'), 'ValueError'], B('الحفظ يحتاج إلى مدخلات لا تتغير. حوّل القائمة إلى tuple.', 'The store needs inputs that cannot change. Turn the list into a tuple.')),
    Q(B('هل يحمي `base64` كلمة المرور؟', 'Does `base64` protect a password?'), [B('لا، يستطيع أي شخص إرجاعها', 'No, anyone can turn it back'), B('نعم، لأنها لا تُقرأ بالعين', 'Yes, because nobody can read it'), B('نعم، إذا كانت طويلة', 'Yes, if the password is long'), B('لا، لأنه يعمل مع الصور فقط', 'No, because it only suits images')], B('هو تغيير في شكل الكتابة فقط، بلا مفتاح ولا سر.', 'It only changes the way the data are written, with no key and no secret.')),
    T(B('الوحدة التي فيها `batched` و`chain` و`combinations`:', 'The module that holds `batched`, `chain` and `combinations`:'), 'itertools', B('كل أدواتها تعطي قيماً عند الطلب مثل المولّدات.', 'All its tools give values on demand, like generators.')),
    O(B('رتّب منع تكرار الطلب بالبصمة.', 'Put the steps of blocking a repeated order with a fingerprint in order.'), [B('نظّف نص الطلب', 'Clean the text of the order'), B('احسب بصمته', 'Work out its fingerprint'), B('ابحث عنها في المجموعة المحفوظة', 'Look for it in the kept set'), B('أرسل إذا كانت جديدة واحفظها', 'If it is new, send and keep it')], B('التنظيف أولاً، لأن مسافة واحدة تغيّر البصمة كلها.', 'Cleaning comes first, because one space changes the whole fingerprint.'))
  ]
};
