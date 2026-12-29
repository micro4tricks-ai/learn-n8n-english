// Python week 6, day 5 — one job per function, naming, type hints, assert tests, edge cases, doctest, __name__, refactoring. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('دوال تُقرأ وتُختبر', 'Functions you can read and test'),
  goal: B('تقسّم برنامجاً طويلاً إلى دوال لكل منها عمل واحد، وتكتب أنواع المدخلات، وتختبر كل دالة بـ `assert`، وتعيد الترتيب دون أن تكسر شيئاً.',
    'Split a long program into functions with one job each, write the types of the inputs, test each function with `assert`, and rearrange code without breaking it.'),
  learn: [
    L(B('عمل واحد لكل دالة', 'One job per function'),
      B('اختبار بسيط: صف الدالة في جملة. إذا احتجت إلى «و» فهي دالتان على الأرجح. «تقرأ السطر **و**تحسب الضريبة **و**تطبع» ثلاث دوال.\n\nالاسم فعل يقول ما يحدث: `parse_line`، `total_with_vat`، `is_late`. والأسماء مثل `process` أو `do_stuff` علامة على أنك لم تحدد عملها بعد.\n\nلا يوجد حد لعدد الأسطر، ولكن إذا لم تر الدالة كاملة على الشاشة فابحث عن جزء يستحق اسماً.',
        'A simple test: describe the function in one sentence. If you need the word “and”, it is probably two functions. “It reads the line **and** works out the VAT **and** prints” is three.\n\nThe name is a verb that says what happens: `parse_line`, `total_with_vat`, `is_late`. Names such as `process` or `do_stuff` are a sign that you have not decided its job yet.\n\nThere is no limit on the number of lines, but if you cannot see the whole function on the screen, look for a part that deserves a name.'),
      `def parse_line(line):
    """'pen, 3, 2.5' -> {'name': 'pen', 'qty': 3, 'price': 2.5}"""
    name, qty, price = [part.strip() for part in line.split(",")]
    return {"name": name, "qty": int(qty), "price": float(price)}

def line_total(item):
    return item["qty"] * item["price"]

def format_line(item):
    return f"{item['name']:<8}{line_total(item):>8.2f}"

for line in ["pen, 3, 2.5", "bag, 1, 120"]:
    print(format_line(parse_line(line)))`, null, { run: 1 }),
    L(B('أنواع المدخلات مكتوبة في السطر الأول', 'The types, written on the first line'),
      B('`def tax(price: float, rate: float = 0.15) -> float:` تقول: السعر عدد، والنسبة عدد، والناتج عدد. هذه **تلميحات أنواع**.\n\nبايثون **لا تفحصها** وقت التشغيل: `tax("5")` سيبدأ العمل ثم يفشل في الداخل. فائدتها للقارئ وللمحرر: VS Code يقترح عليك الإكمال الصحيح وينبهك إلى الخطأ قبل التشغيل.\n\nأكثر ما ستكتبه: `str`، `int`، `float`، `bool`، `list[str]`، `dict[str, float]`، و`str | None` لقيمة قد تغيب. والتفاصيل في الأسبوع 22.',
        '`def tax(price: float, rate: float = 0.15) -> float:` says: the price is a number, the rate is a number, and so is the result. These are **type hints**.\n\nPython **does not check them** while running: `tax("5")` will start and then fail inside. They help the reader and the editor: VS Code offers the right completion and warns you of a mistake before you run.\n\nThe ones you will write most: `str`, `int`, `float`, `bool`, `list[str]`, `dict[str, float]`, and `str | None` for a value that may be missing. The details come in week 22.'),
      `def find_phone(contacts: dict[str, str], name: str) -> str | None:
    """Return the phone of name, or None when it is not there."""
    return contacts.get(name.strip().title())

def average(values: list[float]) -> float:
    return sum(values) / len(values) if values else 0.0

book = {"Sara": "0500000001"}
print(find_phone(book, " sara "), find_phone(book, "Omar"))
print(average([10, 20, 60]), average([]))
print(average.__annotations__)`, null, { run: 1 }),
    L(B('اختبار من سطر واحد', 'A test in one line'),
      B('`assert condition, "message"` لا يفعل شيئاً إذا كان الشرط صحيحاً، ويوقف البرنامج بـ `AssertionError` إذا كان خاطئاً. ضع مجموعة منها في دالة `test()` وشغّلها بعد كل تعديل.\n\nاختبر ثلاثة أنواع من الحالات:\n\n1. الحالة العادية.\n2. **الحالات الحدية**: قائمة فارغة، صفر، عنصر واحد، أول قيمة يتغير عندها الشرط.\n3. كل خطأ وجدته من قبل، كي لا يعود.\n\nلا تستعمل `assert` لفحص ما يكتبه المستخدم، لأن تشغيل بايثون بالخيار `-O` يلغيها كلها.',
        '`assert condition, "message"` does nothing when the condition is true, and stops the program with an `AssertionError` when it is false. Put a group of them in a function `test()` and run it after every change.\n\nTest three kinds of case:\n\n1. The normal case.\n2. **Edge cases**: an empty list, zero, one item, the first value where the condition changes.\n3. Every mistake you have found before, so that it does not come back.\n\nDo not use `assert` to check what a user types, because running Python with the `-O` option removes them all.'),
      `def shipping(total: float) -> int:
    """Free from 200 SAR, otherwise 25."""
    return 0 if total >= 200 else 25

def test():
    assert shipping(50) == 25
    assert shipping(500) == 0
    assert shipping(200) == 0, "200 exactly must be free"
    assert shipping(199.99) == 25
    assert shipping(0) == 25
    print("all tests passed")

test()
assert shipping(200) == 25, "this one is wrong on purpose"`, null, { run: 1, err: 1 }),
    L(B('ملف يعمل وحده ويُستورد أيضاً', 'A file that runs alone and can be imported too'),
      B('حين تشغّل الملف مباشرة تكون قيمة `__name__` هي `"__main__"`، وحين يستورده ملف آخر تكون اسم الملف. لذلك ينتهي أكثر البرامج بـ:\n\n`if __name__ == "__main__":` ثم `main()`.\n\nهكذا يستطيع ملف آخر استعمال دوالك دون أن يبدأ برنامجك بسؤال المستخدم. ستحتاج إلى هذا الأسبوع القادم.\n\nوترتيب الملف المعتاد: الاستيراد، ثم الثوابت، ثم الدوال، ثم `main`، ثم هذا السطر.',
        'When you run a file directly, `__name__` is `"__main__"`; when another file imports it, `__name__` is the name of the file. So most programs end with:\n\n`if __name__ == "__main__":` and then `main()`.\n\nThen another file can use your functions without your program starting to ask the user questions. You will need this next week.\n\nThe usual order of a file: imports, constants, functions, `main`, then this line.'),
      `import math

TILE_M2 = 0.36

def tiles_needed(width: float, length: float) -> int:
    """Return how many tiles cover the floor, with 10% extra."""
    return math.ceil(width * length * 1.10 / TILE_M2)

def main() -> None:
    print("Tiles:", tiles_needed(4, 5))

if __name__ == "__main__":
    main()`, null, { run: 1 }),
    L(B('إعادة الترتيب بأمان', 'Rearranging code safely'),
      B('**إعادة البناء** تعني تحسين شكل الكود دون تغيير ما يفعله. طريقتها خطوات صغيرة:\n\n1. احفظ ناتج البرنامج الحالي على أمثلة معروفة.\n2. استخرج جزءاً واحداً إلى دالة.\n3. شغّل وقارن.\n4. كرر.\n\nلا تجمع بين إعادة البناء وإضافة ميزة في خطوة واحدة: إذا تغير الناتج فلن تعرف السبب.\n\nو`doctest` يجعل الأمثلة في شرح الدالة اختبارات: تكتب `>>> f(2)` والناتج تحتها، فتفحصها بايثون لك.',
        '**Refactoring** means improving the shape of the code without changing what it does. It goes in small steps:\n\n1. Keep the output of the present program on known examples.\n2. Take one part out into a function.\n3. Run and compare.\n4. Repeat.\n\nDo not rearrange and add a feature in the same step: if the output changes you will not know why.\n\nAnd `doctest` turns the examples in a docstring into tests: you write `>>> f(2)` with the result below it, and Python checks them for you.'),
      `import doctest

def initials(name: str) -> str:
    """Return the first letters in capitals.

    >>> initials("sara al harbi")
    'SAH'
    >>> initials("  omar  ")
    'O'
    >>> initials("")
    ''
    """
    return "".join(word[0] for word in name.split()).upper()

result = doctest.testmod()
print(result.attempted, "tried,", result.failed, "failed")`,
      B('في `doctest` يُقارن الناتج حرفاً بحرف، فالنص يُكتب بعلامتي `\'` كما تعرضه بايثون.', '`doctest` compares the result character by character, so a text is written in `\'` quotes, the way Python shows it.'), { run: 1 })
  ],
  practice: [
    P('صف كل دالة في برنامج قديم بجملة واحدة، وضع علامة على كل جملة فيها «و».', 'Describe every function in an old program in one sentence, and mark each sentence that has “and”.', 'كل علامة مكان مناسب للتقسيم.', 'Every mark is a good place to split.'),
    P('أضف تلميحات الأنواع إلى ثلاث دوال كتبتها، ثم مرر نوعاً خاطئاً وانظر ما يقوله المحرر وما تقوله بايثون.', 'Add type hints to three functions of yours, then pass a wrong type and see what the editor says and what Python says.', 'بايثون لا تعترض على النوع. الخطأ يظهر داخل الدالة إن ظهر.', 'Python does not object to the type. The error shows inside the function, if at all.'),
    P('اكتب خمسة سطور `assert` لدالة `is_leap(year)` قبل أن تكتب الدالة.', 'Write five `assert` lines for a function `is_leap(year)` before you write the function.', 'استعمل 2024 و2023 و1900 و2000 و2100. أكثر الأخطاء في 1900.', 'Use 2024, 2023, 1900, 2000 and 2100. Most mistakes are in 1900.'),
    P('اكسر دالة عمداً (`>` بدلاً من `>=`) وانظر أي اختبار يكشفها.', 'Break a function on purpose (`>` in place of `>=`) and see which test catches it.', 'اختبار القيمة الحدية وحده يكشفها. وإن لم يكشفها اختبار فأنت تحتاج إلى واحد جديد.', 'Only the edge-value test catches it. If no test does, you need a new one.'),
    P('ضع `if __name__ == "__main__":` في برنامج قديم، ثم افتح بايثون في المجلد نفسه واستورد الملف.', 'Put `if __name__ == "__main__":` in an old program, then open Python in the same folder and import the file.', 'لا يبدأ البرنامج، وتستطيع تجربة دواله واحدة واحدة.', 'The program does not start, and you can try its functions one by one.'),
    P('حوّل مثالين في شرح دالة إلى `doctest`، ثم شغّل `python -m doctest -v file.py`.', 'Turn two examples in a docstring into `doctest`, then run `python -m doctest -v file.py`.', 'يعرض كل مثال مع كلمة `ok`، وبدون `-v` لا يطبع شيئاً عند النجاح.', 'It shows each example with `ok`; without `-v` it prints nothing when all is well.')
  ],
  drills: [
    D(B('الدالة تعمل ثلاثة أشياء. قسّمها إلى `parse(line)` و`total(item)`، واجعل `report(line)` تستعملهما وتعيد النص نفسه.', 'This function does three things. Split it into `parse(line)` and `total(item)`, and make `report(line)` use both and return the same text.'),
      'def report(line):\n    name, qty, price = line.split(",")\n    t = int(qty) * float(price)\n    return f"{name.strip()}: {t:.2f}"\n', { test: 'assert parse("pen, 3, 2.5") == {"name": "pen", "qty": 3, "price": 2.5}, str(parse("pen, 3, 2.5"))\nassert total({"name": "x", "qty": 2, "price": 1.5}) == 3\nassert report("pen, 3, 2.5") == "pen: 7.50"' },
      [B('`parse` تعيد قاموساً، و`total` تأخذه.', '`parse` returns a dictionary, and `total` takes it.'), B('`int(" 3")` يعمل مع المسافة، والاسم يحتاج إلى `strip`.', '`int(" 3")` works with the space; the name needs `strip`.')],
      'def parse(line):\n    name, qty, price = line.split(",")\n    return {"name": name.strip(), "qty": int(qty), "price": float(price)}\n\ndef total(item):\n    return item["qty"] * item["price"]\n\ndef report(line):\n    item = parse(line)\n    return f"{item[\'name\']}: {total(item):.2f}"\n'),
    D(B('الخصم 10% يبدأ من 100 ريال تماماً. أحد الاختبارات يفشل، فأصلح الدالة.', 'The 10% discount starts at exactly 100 SAR. One of the tests fails, so repair the function.'),
      'def after_discount(total: float) -> float:\n    return total * 0.9 if total > 100 else total\n', { test: 'assert after_discount(50) == 50\nassert after_discount(200) == 180\nassert after_discount(100) == 90, "the edge value 100 should be 90"\nassert after_discount(0) == 0' },
      [B('أي اختبار يستعمل القيمة الحدية؟', 'Which test uses the edge value?'), B('`>=` بدلاً من `>`.', '`>=` in place of `>`.')],
      'def after_discount(total: float) -> float:\n    return total * 0.9 if total >= 100 else total\n'),
    D(B('اكتب `is_leap(year: int) -> bool`: تقبل القسمة على 4، إلا المئات، إلا ما يقبل القسمة على 400.', 'Write `is_leap(year: int) -> bool`: divisible by 4, except the hundreds, except those divisible by 400.'),
      'def is_leap(year: int) -> bool:\n    return year % 4 == 0\n', { test: 'for y, want in [(2024, True), (2023, False), (1900, False), (2000, True), (2100, False)]:\n    assert is_leap(y) is want, str(y) + " should be " + str(want)' },
      [B('اربط الشروط بـ `and` و`or` مع أقواس.', 'Join the conditions with `and` and `or`, with brackets.'), B('`year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`', '`year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`')],
      'def is_leap(year: int) -> bool:\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n'),
    D(B('أضف تلميحات الأنواع: `names` قائمة نصوص، و`limit` عدد صحيح قيمته المبدئية 3، والناتج قائمة نصوص.', 'Add type hints: `names` is a list of texts, `limit` is a whole number with the default 3, and the result is a list of texts.'),
      'def first_names(names, limit):\n    return names[:limit]\n', { test: 'a = first_names.__annotations__\nassert a.get("names") == list[str], str(a)\nassert a.get("limit") is int, str(a)\nassert a.get("return") == list[str], str(a)\nassert first_names(["a", "b", "c", "d"]) == ["a", "b", "c"]' },
      [B('القيمة المبدئية تأتي بعد النوع.', 'The default comes after the type.'), B('`limit: int = 3`، والناتج بعد السهم `-> list[str]`.', '`limit: int = 3`, and the result after the arrow `-> list[str]`.')],
      'def first_names(names: list[str], limit: int = 3) -> list[str]:\n    return names[:limit]\n'),
    D(B('أصلح `average` كي تجتاز الاختبارات كلها، ومنها القائمة الفارغة التي ناتجها 0.', 'Repair `average` so that it passes every test, including the empty list, whose result is 0.'),
      'def average(values):\n    total = 0\n    for v in values:\n        total = v\n    return total / len(values)\n', { test: 'assert average([10, 20]) == 15, "got " + str(average([10, 20]))\nassert average([7]) == 7\nassert average([]) == 0, "an empty list should give 0"' },
      [B('هناك خطآن: في الجمع، وفي القائمة الفارغة.', 'There are two mistakes: one in the adding, one with the empty list.'), B('`if not values: return 0` في أول الدالة.', '`if not values: return 0` at the start of the function.')],
      'def average(values):\n    if not values:\n        return 0\n    return sum(values) / len(values)\n')
  ],
  code: [
    C(B('ملف كامل بالترتيب المعتاد', 'A whole file in the usual order'),
      `"""Work out the bill of a small cafe."""

VAT_RATE = 0.15
MENU = {"tea": 3.0, "coffee": 9.0, "cake": 14.5}


def parse_order(text: str) -> dict[str, int]:
    """'tea 2, cake 1' -> {'tea': 2, 'cake': 1}"""
    order: dict[str, int] = {}
    for part in text.split(","):
        name, _, qty = part.strip().partition(" ")
        order[name] = order.get(name, 0) + int(qty or 1)
    return order


def bill(order: dict[str, int], rate: float = VAT_RATE) -> float:
    """Return the total with VAT."""
    return round(sum(MENU[name] * qty for name, qty in order.items()) * (1 + rate), 2)


def test() -> None:
    assert parse_order("tea 2, cake") == {"tea": 2, "cake": 1}
    assert parse_order("tea, tea 2") == {"tea": 3}
    assert bill({"tea": 2}, rate=0) == 6.0
    assert bill({}) == 0


def main() -> None:
    order = parse_order("coffee 2, cake 1, tea")
    print(order, bill(order))


if __name__ == "__main__":
    test()
    main()`),
    C(B('جدول حالات بدلاً من اختبارات مكررة', 'A table of cases in place of repeated tests'),
      `def grade(score: float) -> str:
    if score >= 90:
        return "A"
    if score >= 75:
        return "B"
    return "C" if score >= 60 else "F"

CASES = [
    (100, "A"), (90, "A"), (89.9, "B"), (75, "B"),
    (74, "C"), (60, "C"), (59, "F"), (0, "F"),
]

failed = [(score, want, grade(score)) for score, want in CASES if grade(score) != want]
for score, want, got in failed:
    print(f"grade({score}) gave {got}, expected {want}")
print(f"{len(CASES) - len(failed)} of {len(CASES)} passed")`)
  ],
  words: [
    W('type hint', 'النوع المتوقع مكتوباً في سطر التعريف', 'the expected type, written on the def line', 'price: float'),
    W('assert', 'يوقف البرنامج إذا كان الشرط خاطئاً', 'stops the program when a condition is false', 'assert shipping(200) == 0'),
    W('AssertionError', 'الخطأ الذي يظهر حين يفشل assert', 'the error shown when an assert fails', 'AssertionError: 200 exactly must be free'),
    W('edge case', 'حالة على الحد يكثر عندها الخطأ', 'a case at the limit, where mistakes hide', 'an empty list, zero, exactly 200'),
    W('refactor', 'تحسين شكل الكود دون تغيير عمله', 'to improve the shape of code without changing what it does', 'extract line_total()'),
    W('doctest', 'أمثلة في الشرح تفحصها بايثون', 'examples in a docstring that Python checks', '>>> initials("sara ali")'),
    W('__name__', 'يخبرك هل الملف يعمل مباشرة أم استُورد', 'tells whether the file runs directly or was imported', 'if __name__ == "__main__":')
  ],
  read: [
    R('Python docs: doctest', 'https://docs.python.org/3/library/doctest.html', 'اقرأ المثال الأول فقط، ثم جرّب `-v`.', 'Read only the first example, then try `-v`.'),
    R('Python docs: __main__', 'https://docs.python.org/3/library/__main__.html', 'اقرأ الجزء الأول عن `if __name__ == "__main__"`.', 'Read the first part, about `if __name__ == "__main__"`.')
  ],
  challenge: B('خذ أطول برنامج كتبته حتى الآن. احفظ ناتجه على ثلاثة مدخلات، ثم أعد بناءه حتى لا تزيد دالة على 15 سطراً، والناتج مطابق حرفاً بحرف.',
    'Take the longest program you have written so far. Keep its output for three inputs, then refactor it until no function is longer than 15 lines and the output matches character for character.'),
  quiz: [
    Q(B('أي اسم يدل على أن الدالة تعمل أكثر من شيء؟', 'Which name suggests the function does more than one thing?'), ['read_and_print', 'parse_line', 'is_late', 'total_with_vat'], B('كلمة `and` في الاسم تعني عملين، فاجعلهما دالتين.', 'The word `and` in the name means two jobs, so make them two functions.')),
    Q(B('`def f(n: int): return n * 2`. ماذا يعطي `f("ab")`؟', '`def f(n: int): return n * 2`. What does `f("ab")` give?'), ['abab', 'TypeError', 'ValueError', 'None'], B('بايثون لا تفحص التلميحات عند التشغيل، وضرب النص في 2 مسموح.', 'Python does not check hints while running, and a text times 2 is allowed.'), 'def f(n: int): return n * 2\nprint(f("ab"))'),
    T(B('ما الخطأ الذي يظهر عند `assert 1 == 2`؟ اكتب اسمه.', 'Which error does `assert 1 == 2` raise? Type its name.'), 'AssertionError', B('هو نفسه الخطأ الذي يظهر في المتصفح هنا حين لا يجتاز كودك الفحص.', 'It is the same error behind the check here in the browser when your code does not pass.')),
    Q(B('الشحن مجاني من 200. أي قيمة أهم في الاختبار؟', 'Shipping is free from 200. Which value matters most in a test?'), ['200', '500', '50', '1000'], B('الخطأ بين `>` و`>=` لا يظهر إلا عند 200 نفسها.', 'Mixing up `>` and `>=` shows only at 200 itself.')),
    T(B('ما قيمة `__name__` في الملف الذي شغّلته مباشرة؟', 'What is the value of `__name__` in the file you ran directly?'), '__main__', B('وفي الملف المستورد تكون اسم الملف دون `.py`.', 'In an imported file it is the name of the file without `.py`.'), { accept: ['"__main__"', "'__main__'"] }, 'print(__name__)'),
    Q(B('لماذا لا نفحص إدخال المستخدم بـ `assert`؟', 'Why do we not check user input with `assert`?'), [B('الخيار `-O` يلغي كل سطور `assert`', 'The option `-O` removes every `assert`'), B('`assert` لا يعمل مع النصوص', '`assert` does not work with texts'), B('`assert` أبطأ من `if` بكثير', '`assert` is much slower than `if`'), B('`assert` تسمح بشرط واحد في الملف', '`assert` allows one condition per file')], B('استعمل `if` للمستخدم. و`assert` لأخطائك أنت كمبرمج.', 'Use `if` for the user. `assert` is for your own mistakes as a programmer.')),
    Q(B('ما الذي يعنيه `-> str | None`؟', 'What does `-> str | None` mean?'), [B('قد تعيد نصاً أو لا شيء', 'It may return a text or nothing'), B('تعيد نصاً ثم `None` بعده', 'It returns a text and then `None`'), B('تأخذ نصاً ولا تعيد شيئاً', 'It takes a text and returns nothing'), B('تعيد النص `None` دائماً', 'It always returns the text `None`')], B('يذكّر من يستعملها بفحص `None` قبل استعمال الناتج.', 'It reminds whoever uses it to check for `None` before using the result.')),
    Q(B('أي تغيير هو إعادة بناء؟', 'Which change is refactoring?'), [B('استخراج دالة والناتج كما هو', 'Taking out a function, same output'), B('إضافة عمود جديد إلى التقرير', 'Adding a new column to the report'), B('إصلاح خطأ في حساب الضريبة', 'Fixing a mistake in the VAT sum'), B('تغيير نسبة الخصم إلى 20%', 'Changing the discount to 20%')], B('الثلاثة الأخرى تغيّر ما يراه المستخدم، فهي عمل آخر في خطوة أخرى.', 'The other three change what the user sees, so they are other work for another step.')),
    O(B('رتّب ملف بايثون بالترتيب المعتاد.', 'Put a Python file in the usual order.'), ['import math', 'VAT_RATE = 0.15', 'def bill(order): ...', 'def main(): ...', 'if __name__ == "__main__": main()'], B('القارئ يعرف أين يجد كل شيء، والتشغيل يبدأ بعد تعريف كل الدوال.', 'The reader knows where to find everything, and running starts after all functions are defined.'))
  ]
};
