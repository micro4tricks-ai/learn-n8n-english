// Python week 22, day 3 — types that a tool checks before the program runs: mypy, None, shapes, an older project.
// Checked 2026-12-30 with mypy 2.5.0 on Python 3.14.10 (mypy does not run in the page: its output below was copied from a real run).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الأنواع و`mypy`', 'Types and `mypy`'),
  goal: B('تكتب أنواع دوالك، وتشغّل أداة تقرأ الكود كله وتجد أخطاء لم تقع بعد، دون أن تشغّل البرنامج.',
    'You write the types of your functions, and run a tool that reads all of the code and finds mistakes that have not happened yet, without running the program.'),
  learn: [
    L(B('ما تقوله الأنواع', 'What types say'),
      B('كتبت في الأسبوع السادس `price: float`. واليوم نجعلها أدق، لأن أداة ستقرؤها:\n\n| تكتب | المعنى |\n|---|---|\n| `list[str]` | قائمة نصوص |\n| `dict[str, float]` | من نص إلى رقم |\n| `tuple[str, int]` | اثنان بالضبط: نص ثم عدد |\n| `tuple[int, ...]` | أعداد، بأي طول |\n| `Callable[[int], bool]` | دالة تأخذ عدداً وتعيد صواباً أو خطأ |\n\nوما قد لا يوجد يُكتب بخط عمودي قبل `None`:\n\n```\ndef find_phone(name: str) -> str | None:\n```\n\n**النوع وعد.** من يقرأ هذا السطر يعرف أن عليه أن يسأل: وماذا إن لم يوجد؟\n\nواطلب في المتغيرات أقل ما يكفيك، وأعد شيئاً محدداً:\n\n- تمر عليها فقط؟ `Iterable[str]`، فتقبل قائمة ومجموعة وملفاً.\n- تحتاج إلى الطول أو الترتيب؟ `Sequence[float]`.\n- الناتج: `list[str]` كما هو.\n\nوإن تكرر نوع طويل فأعطه اسماً: `type Prices = dict[str, float]`.\n\nوتذكر: **بايثون لا تفحص الأنواع عند التشغيل**. هي لك، وللمحرر، وللأداة في الدرس التالي.',
        'In week 6 you wrote `price: float`. Today we make types sharper, because a tool is going to read them:\n\n| You write | Meaning |\n|---|---|\n| `list[str]` | a list of texts |\n| `dict[str, float]` | from a text to a number |\n| `tuple[str, int]` | exactly two: a text and then a whole number |\n| `tuple[int, ...]` | whole numbers, any length |\n| `Callable[[int], bool]` | a function that takes a whole number and says true or false |\n\nWhat may be missing is written with a bar before `None`:\n\n```\ndef find_phone(name: str) -> str | None:\n```\n\n**A type is a promise.** Whoever reads this line knows that they have to ask: and what if there is none?\n\nFor parameters, ask for as little as you need, and return something definite:\n\n- You only go through it? `Iterable[str]`, so a list, a set and a file will do.\n- You need the length, or the order? `Sequence[float]`.\n- The result is a `list[str]`, as it is.\n\nIf a long type comes back again and again, give it a name: `type Prices = dict[str, float]`.\n\nRemember: **Python does not check types while it runs**. They are for you, for the editor, and for the tool in the next lesson.'),
      `from collections.abc import Callable, Iterable, Sequence

type Prices = dict[str, float]

def find_price(prices: Prices, name: str) -> float | None:
    return prices.get(name.strip().lower())

def average(values: Sequence[float]) -> float:              # needs len(): a Sequence
    return sum(values) / len(values)

def pick(names: Iterable[str], wanted: Callable[[str], bool]) -> list[str]:
    return [name for name in names if wanted(name)]         # only goes through them: an Iterable

def cheapest(prices: Prices) -> tuple[str, float]:
    return min(prices.items(), key=lambda pair: pair[1])

prices: Prices = {"tea": 9.0, "coffee": 12.5, "mint": 3.0}
print(find_price(prices, " Tea "), find_price(prices, "milk"))
print(average([3, 4, 5]), average((10, 20)))
print(pick(prices, lambda name: name.startswith("m")))
print(cheapest(prices))
print(average.__annotations__)                              # Python keeps the types, and does not check them`,
      B('كتبت `-> str` والدالة تعيد `None` أحياناً. صدّقك زميلك، وكتب `find_phone(name).strip()`، وتوقف البرنامج عند أول اسم غير موجود.', 'You wrote `-> str`, but the function sometimes returns `None`. A colleague believed you, wrote `find_phone(name).strip()`, and the program stopped at the first name that is not there.'), { run: 1 }),
    L(B('`mypy` تقرأ الكود كله', '`mypy` reads all of the code'),
      B('ثبّتها في بيئة المشروع، وشغّلها على الملف:\n\n```\npython -m pip install mypy\npython -m mypy shop.py\n```\n\nوهذا ما قالته عن الملف في المثال، ولم يعمل منه سطر واحد:\n\n```\nshop.py:5: error: Unsupported operand types for * ("None" and "int")  [operator]\nshop.py:5: note: Left operand is of type "float | None"\nshop.py:8: error: Argument 3 to "line_total" has incompatible type "str"; expected "int"  [arg-type]\nshop.py:9: error: Incompatible types in assignment (expression has type "str", variable has type "int")  [assignment]\nFound 3 errors in 1 file (checked 1 source file)\n```\n\nاقرأ كل سطر من اليسار: الملف والسطر، ثم ما وجدته، ثم **اسم القاعدة** بين قوسين.\n\n- الأول خطأ كامن: يعمل البرنامج شهراً، ثم يطلب أحدهم صنفاً غير موجود.\n- الثاني خطأ في النداء: `"2"` نص.\n- الثالث يقع فيه الجميع: `input` تعيد نصاً دائماً.\n\nولا تفحص `mypy` جسم دالة بلا أنواع. فإن قالت `Success` عن ملف لم تكتب فيه نوعاً، فهي لم تنظر داخله.\n\nولتعرف ما تظنه عن متغير اكتب `reveal_type(x)`، وشغّلها، ثم احذف السطر.\n\nوفي VS Code يعرض لك المحرر معظم هذا وأنت تكتب، إن شغّلت `python.analysis.typeCheckingMode` على `basic` في الإعدادات. والأداة في سطر الأوامر هي التي يتفق عليها الفريق كله.',
        'Install it in the environment of the project, and run it on the file:\n\n```\npython -m pip install mypy\npython -m mypy shop.py\n```\n\nThis is what it said about the file in the example, and not one line of it ran:\n\n```\nshop.py:5: error: Unsupported operand types for * ("None" and "int")  [operator]\nshop.py:5: note: Left operand is of type "float | None"\nshop.py:8: error: Argument 3 to "line_total" has incompatible type "str"; expected "int"  [arg-type]\nshop.py:9: error: Incompatible types in assignment (expression has type "str", variable has type "int")  [assignment]\nFound 3 errors in 1 file (checked 1 source file)\n```\n\nRead each line from the left: the file and the line, then what it found, and then the **name of the rule** in brackets.\n\n- The first is a mistake that waits: the program works for a month, and then somebody orders something that is not there.\n- The second is in the call: `"2"` is a text.\n- The third happens to everybody: `input` always gives a text.\n\n`mypy` does not check the body of a function that has no types. If it says `Success` about a file in which you wrote no type, it did not look inside.\n\nTo see what it thinks about a variable, write `reveal_type(x)`, run it, and then delete the line.\n\nIn VS Code the editor shows you most of this while you type, if you set `python.analysis.typeCheckingMode` to `basic` in the settings. The tool on the command line is the one that the whole team agrees on.'),
      `def find_price(prices: dict[str, float], name: str) -> float | None:
    return prices.get(name.strip().lower())

def line_total(prices: dict[str, float], name: str, quantity: int) -> float:
    return find_price(prices, name) * quantity

prices = {"tea": 9.0, "coffee": 12.5}
print(line_total(prices, "tea", "2"))
count: int = input("how many? ")`,
      B('قالت الأداة `[operator]`، فأضفت `# type: ignore` وصمتت. وبعد شهر وقع الخطأ نفسه عند عميل.', 'The tool said `[operator]`, you added `# type: ignore`, and it was quiet. A month later the same mistake happened to a customer.')),
    L(B('`None`: أكثر ما تجده', '`None`: what it finds most'),
      B('حين يكون النوع `float | None` لا تتركك الأداة تستعمله كرقم حتى **تفصل الحالتين**. وبعد السطر الذي يفصل، تعرف وحدها أن ما بقي رقم:\n\n**1. ليس له معنى بدون قيمة؟ ارفع خطأً واضحاً:**\n\n```\nprice = find_price(prices, name)\nif price is None:\n    raise ValueError(f"we do not sell {name!r}")\nreturn price * quantity\n```\n\n**2. لغيابه معنى؟ عالجه وأكمل:** `return 0.0`، أو `continue` في حلقة.\n\n**3. الغياب خبر لمن ناداك؟** اجعل ناتجك `| None` أيضاً، وليسأل هو.\n\nواختر بنفسك. الأداة تقول: هنا سؤال لم تجب عنه. ولا تعرف الجواب.\n\nوانتبه إلى فرقين:\n\n- `if price is None` ليست `if not price`. الثانية ترفض السعر `0.0` أيضاً، وهو سعر صحيح لهدية.\n- `price or 9.0` فيها الخطأ نفسه: صفر يصير تسعة.\n\nأما `assert price is not None` فتُسكت الأداة، وتوقف البرنامج إن أخطأت. اكتبها حين تعرف السبب، وبجانبها السبب. ولا تستعملها لفحص ما كتبه العميل.',
        'When the type is `float | None`, the tool does not let you use it as a number until you **separate the two cases**. After the line that does so, it knows by itself that what is left is a number:\n\n**1. It makes no sense without a value? Raise a clear error:**\n\n```\nprice = find_price(prices, name)\nif price is None:\n    raise ValueError(f"we do not sell {name!r}")\nreturn price * quantity\n```\n\n**2. A missing value means something? Deal with it and go on:** `return 0.0`, or `continue` in a loop.\n\n**3. It is news for whoever called you?** Make your own result `| None` too, and let them ask.\n\nYou choose. The tool says: here is a question that you did not answer. It does not know the answer.\n\nTake care of two differences:\n\n- `if price is None` is not `if not price`. The second one refuses a price of `0.0` too, and that is a right price for a gift.\n- `price or 9.0` has the same mistake: zero turns into nine.\n\nAs for `assert price is not None`: it makes the tool quiet, and stops the program if you were wrong. Write it when you know the reason, with the reason next to it. Do not use it to check what a customer wrote.'),
      `type Prices = dict[str, float]

def find_price(prices: Prices, name: str) -> float | None:
    return prices.get(name.strip().lower())

def line_total(prices: Prices, name: str, quantity: int) -> float:
    price = find_price(prices, name)
    if price is None:
        raise ValueError(f"we do not sell {name!r}")
    return price * quantity                       # from here on it is a float, and mypy knows it

def basket_total(prices: Prices, names: list[str]) -> tuple[float, list[str]]:
    total, unknown = 0.0, []
    for name in names:
        price = find_price(prices, name)
        if price is None:
            unknown.append(name)
            continue
        total += price
    return total, unknown

prices = {"tea": 9.0, "coffee": 12.5, "gift bag": 0.0}
print(line_total(prices, "tea", 2))
print(basket_total(prices, ["Tea", "milk", "gift bag"]))
wrong = find_price(prices, "gift bag") or 9.0
print("a gift for", wrong, "riyals: that is what 'or' does with a zero")
try:
    line_total(prices, "milk", 1)
except ValueError as error:
    print(error)`,
      B('أسكتَّ الأداة بـ `(find_price(...) or 0) * quantity`. سكتت، وصار كل صنف غير موجود مجانياً.', 'You made the tool quiet with `(find_price(...) or 0) * quantity`. It is quiet, and each item that you do not sell is now free.'), { run: 1 }),
    L(B('شكل القاموس، وشكل الكائن', 'The shape of a dictionary, and of an object'),
      B('`dict[str, object]` لا يقول شيئاً عن المفاتيح. ولقاموس معروف المفاتيح:\n\n```\nclass Order(TypedDict):\n    number: str\n    total: float\n    note: NotRequired[str]\n```\n\nيبقى قاموساً عادياً عند التشغيل. لكن `mypy` تعرف مفاتيحه، فتمسك الخطأ الإملائي:\n\n```\nerror: Missing key "total" for TypedDict "Order"  [typeddict-item]\nerror: Extra key "totl" for TypedDict "Order"  [typeddict-unknown-key]\n```\n\nمتى أيها؟\n\n| عندك | استعمل |\n|---|---|\n| قاموس يأتي من JSON ويخرج JSON | `TypedDict` |\n| شيء في برنامجك له حقول | `@dataclass` |\n| بيانات من الخارج لا تثق بها | نموذج Pydantic |\n| «أي شيء له هذه الدالة» | `Protocol` |\n\nو`Protocol` رأيتها في الأسبوع 17: تصف الشكل، ولا يرث منها أحد. وهي أنسب نوع لما يُستبدل في الاختبار: خادم البريد الحقيقي له `send`، وبديلك في الاختبار له `send`، وكلاهما مقبول.\n\nوإن اختلف الشكل شرحت الأداة الفرق:\n\n```\nerror: Argument 1 to "remind" has incompatible type "Sms"; expected "Sender"  [arg-type]\nnote:         def send(self, to: str, text: str) -> None\nnote:     Got:\nnote:         def send(self, to: str) -> None\n```\n\nو`order["note"]` لمفتاح `NotRequired` تمر دون تحذير، وقد ترفع `KeyError`. فاكتب `order.get("note", "")`.',
        '`dict[str, object]` says nothing about the keys. For a dictionary with known keys:\n\n```\nclass Order(TypedDict):\n    number: str\n    total: float\n    note: NotRequired[str]\n```\n\nIt stays a normal dictionary while the program runs. But `mypy` knows its keys, so it catches a spelling mistake:\n\n```\nerror: Missing key "total" for TypedDict "Order"  [typeddict-item]\nerror: Extra key "totl" for TypedDict "Order"  [typeddict-unknown-key]\n```\n\nWhich one, and when?\n\n| You have | Use |\n|---|---|\n| a dictionary that comes from JSON and goes out as JSON | `TypedDict` |\n| a thing in your program that has fields | `@dataclass` |\n| data from outside that you do not trust | a Pydantic model |\n| “anything that has this method” | `Protocol` |\n\nYou met `Protocol` in week 17: it describes a shape, and nobody inherits from it. It is the best type for what is replaced in a test: the real mail server has a `send`, your stand-in has a `send`, and both are welcome.\n\nIf the shape differs, the tool explains how:\n\n```\nerror: Argument 1 to "remind" has incompatible type "Sms"; expected "Sender"  [arg-type]\nnote:         def send(self, to: str, text: str) -> None\nnote:     Got:\nnote:         def send(self, to: str) -> None\n```\n\nFor a key that is `NotRequired`, `order["note"]` passes without a warning, and may raise a `KeyError`. So write `order.get("note", "")`.'),
      `from collections.abc import Iterable
from typing import NotRequired, Protocol, TypedDict

class Order(TypedDict):
    number: str
    email: str
    total: float
    note: NotRequired[str]

class Sender(Protocol):
    def send(self, to: str, text: str) -> None: ...

def remind(orders: Iterable[Order], sender: Sender) -> int:
    count = 0
    for order in orders:
        text = f"{order['number']}: {order['total']:.2f} riyals {order.get('note', '')}"
        sender.send(order["email"], text.strip())
        count += 1
    return count

class Screen:                                    # it does not name Sender anywhere
    def send(self, to: str, text: str) -> None:
        print("to", to, "|", text)

class Notebook:                                  # the stand-in for a test
    def __init__(self) -> None:
        self.sent: list[str] = []

    def send(self, to: str, text: str) -> None:
        self.sent.append(to)

orders: list[Order] = [
    {"number": "A-1", "email": "sara@example.com", "total": 115.0, "note": "(gift)"},
    {"number": "A-2", "email": "omar@example.com", "total": 57.5},
]
print(remind(orders, Screen()))
book = Notebook()
remind(orders, book)
print(book.sent, type(orders[0]))`,
      B('ظننت أن `TypedDict` ترفض قاموساً ناقصاً وصل من الشبكة. لا ترفض شيئاً عند التشغيل: هي وصف فقط.', 'You thought that a `TypedDict` refuses an incomplete dictionary from the network. It refuses nothing while the program runs: it is only a description.'), { run: 1 }),
    L(B('مشروع قديم، وما لا تراه الأداة', 'An older project, and what the tool cannot see'),
      B('شغّلتها على مشروع الشهر الماضي فقالت 140 خطأً. لا تصلحها كلها اليوم، ولا تترك الأداة:\n\n1. اكتب الإعداد في `pyproject.toml` مرة، ثم `python -m mypy` بلا أسماء.\n2. ابدأ بالملفات التي فيها الحساب والمال.\n3. `strict = true` لها ولكل ملف جديد، واستثن القديم باسمه، ثم انقص الاستثناءات ملفاً ملفاً.\n\nومكتبة بلا أنواع تقول عنها `Library stubs not installed for "requests"`، وتعطيك سطر التثبيت: `types-requests`. وبعض المكتبات ليس لها أنواع أبداً، فاستثنها هي وحدها.\n\nو**`Any`** هو الثقب: `json.loads` تعيده، وكل ما بعده يمر بلا فحص. `data.anything.goes + 5` صحيحة عندها! فأوقفه عند الباب: دالة تأخذ البيانات، وتفحصها حقاً، وتعيد نوعاً معروفاً. أو نموذج Pydantic، وقد كتبته في الأسبوع 21.\n\nو`# type: ignore[arg-type]` بين القوسين اسم القاعدة، وبعدها السبب. بلا اسم تخفي كل خطأ يأتي في السطر غداً. وفي `strict` تخبرك إن لم تعد لازمة.\n\n**وما لا تجده أبداً:** ضريبة تُحسب على المبلغ الخطأ، وشرط مقلوب، وملف غير موجود. النوع صحيح والجواب خاطئ. فالأنواع والاختبارات معاً، ولا تغني واحدة عن الأخرى.',
        'You ran it on last month’s project, and it said 140 errors. Do not repair all of them today, and do not give up the tool:\n\n1. Write the settings into `pyproject.toml` once; then it is `python -m mypy`, with no names.\n2. Begin with the files that hold calculations and money.\n3. Set `strict = true` for those and for each new file, make an exception for the old ones by name, and take the exceptions away one file at a time.\n\nFor a library without types it says `Library stubs not installed for "requests"`, and gives you the line to install them: `types-requests`. Some libraries have no types at all; make an exception for those alone.\n\n**`Any`** is the hole: `json.loads` returns it, and all that follows passes without a check. `data.anything.goes + 5` is fine with it! So stop it at the door: a function takes the data, really checks it, and returns a known type. Or a Pydantic model, as you wrote in week 21.\n\nIn `# type: ignore[arg-type]` the name of the rule is in the brackets, and after it comes the reason. Without a name it hides each mistake that comes into this line tomorrow. In `strict` it tells you when it is no longer needed.\n\n**What it never finds:** a tax on the wrong amount, a condition the wrong way round, a file that is not there. The type is right and the answer is wrong. So use types and tests together; neither one replaces the other.'),
      `import json
from typing import TypedDict

class Order(TypedDict):
    number: str
    total: float

def as_order(data: object) -> Order:
    """The door: whatever came from outside goes in, and a known type comes out."""
    if not isinstance(data, dict):
        raise ValueError("an order must be an object")
    number, total = data.get("number"), data.get("total")
    if not isinstance(number, str) or not number:
        raise ValueError("number must be a text")
    if isinstance(total, bool) or not isinstance(total, int | float):
        raise ValueError(f"total must be a number, and it is {total!r}")
    return {"number": number, "total": float(total)}

def with_vat(order: Order) -> float:
    return round(order["total"] * 1.15, 2)

for text in ('{"number": "A-1", "total": 100}', '{"number": "A-2", "total": "100"}', '["A-3"]'):
    try:
        print(with_vat(as_order(json.loads(text))))
    except ValueError as error:
        print("refused:", error)`,
      B('`order: Order = json.loads(text)` والأداة راضية. كتبت اسم النوع، ولم يفحص أحد البيانات.', '`order: Order = json.loads(text)`, and the tool is happy. You wrote the name of the type, and nobody checked the data.'), { run: 1 })
  ],
  practice: [
    P('ثبّت `mypy` في بيئة أحد مشاريعك، وشغّلها على ملف واحد.', 'Install `mypy` in the environment of one of your projects, and run it on one file.', 'أسطر فيها رقم السطر واسم القاعدة، أو `Success`.', 'Lines with a line number and the name of a rule, or `Success`.', 'Success: no issues found in 1 source file'),
    P('إن قالت `Success` فاسأل: هل في الملف أنواع؟ شغّلها مع `--disallow-untyped-defs`.', 'If it says `Success`, ask: are there types in the file? Run it with `--disallow-untyped-defs`.', 'سطر `[no-untyped-def]` لكل دالة لم تكتب أنواعها.', 'A `[no-untyped-def]` line for each function without types.'),
    P('اكتب أنواع ثلاث دوال، وابدأ بأهمها.', 'Write the types of three functions, beginning with the most important.', 'ظهر خطأ حقيقي واحد على الأقل، أو صار الملف نظيفاً.', 'At least one real mistake shows up, or the file is clean.'),
    P('ابحث في مشروعك عن دالة قد تعيد `None`، واكتب ذلك في نوعها.', 'Look for a function in your project that may return `None`, and say so in its type.', 'أشارت الأداة إلى كل مكان نسي السؤال.', 'The tool points at each place that forgot to ask.'),
    P('ضع `reveal_type(...)` حول متغير لا تعرف نوعه، وشغّلها، ثم احذف السطر.', 'Put `reveal_type(...)` around a variable whose type you do not know, run it, and delete the line.', '`note: Revealed type is` وبعدها النوع.', '`note: Revealed type is`, and then the type.', 'note: Revealed type is "list[int]"'),
    P('أضف قسم `[tool.mypy]` من القالب إلى `pyproject.toml`، وشغّل `python -m mypy` وحدها.', 'Add the `[tool.mypy]` part of the template to `pyproject.toml`, and run `python -m mypy` alone.', 'فحصت كل الملفات التي سميتها دون أن تكتب أسماءها.', 'It checked all of the files that you named, without you typing the names.')
  ],
  drills: [
    D(B('اكتب أنواع هذه الدالة كاملة، ولا تغير جسمها. `orders` قائمة، في كل عنصر منها ثلاثة: الاسم والمدينة نصان، والمبلغ رقم عشري. و`city` نص أو لا شيء. والناتج قائمة أزواج: اسم ومبلغ.', 'Write all of the types of this function, and do not change its body. `orders` is a list, and each item has three parts: the name and the city are texts, and the amount is a decimal number. `city` is a text or nothing. The result is a list of pairs: a name and an amount.'),
      'def best_customers(orders, limit=3, city=None):\n    totals = {}\n    for name, place, net in orders:\n        if city is None or place == city:\n            totals[name] = totals.get(name, 0.0) + net\n    return sorted(totals.items(), key=lambda pair: -pair[1])[:limit]\n',
      { test: 'from typing import get_type_hints\nrows = [("Sara", "Jeddah", 100.0), ("Omar", "Riyadh", 300.0), ("Sara", "Jeddah", 50.0), ("Huda", "Jeddah", 20.0)]\nassert best_customers(rows) == [("Omar", 300.0), ("Sara", 150.0), ("Huda", 20.0)]\nassert best_customers(rows, 1, "Jeddah") == [("Sara", 150.0)]\nhints = get_type_hints(best_customers)\nfor name, right in (("orders", list[tuple[str, str, float]]), ("limit", int), ("city", str | None), ("return", list[tuple[str, float]])):\n    assert name in hints, name + " has no type"\n    assert hints[name] == right, f"{name} is written as {hints[name]}"' },
      [B('ثلاثة في كل عنصر: `tuple[str, str, float]`، وحولها `list[...]`.', 'Three in each item: `tuple[str, str, float]`, with `list[...]` around it.'), B('القيمة الافتراضية بعد النوع: `city: str | None = None`.', 'The default comes after the type: `city: str | None = None`.')],
      'def best_customers(\n    orders: list[tuple[str, str, float]], limit: int = 3, city: str | None = None\n) -> list[tuple[str, float]]:\n    totals: dict[str, float] = {}\n    for name, place, net in orders:\n        if city is None or place == city:\n            totals[name] = totals.get(name, 0.0) + net\n    return sorted(totals.items(), key=lambda pair: -pair[1])[:limit]\n'),
    D(B('قالت `mypy` عن هذا الملف:\n\n```\nItem "None" of "str | None" has no attribute "replace"  [union-attr]\nList comprehension has incompatible type List[str | None]; expected List[str]  [misc]\n```\n\nأصلح الدالتين: `whatsapp_link` تعيد `None` لمن لا رقم له، و`call_list` تتركه. ومن رقمه نص فارغ كمن لا رقم له.', '`mypy` said this about the file:\n\n```\nItem "None" of "str | None" has no attribute "replace"  [union-attr]\nList comprehension has incompatible type List[str | None]; expected List[str]  [misc]\n```\n\nRepair both functions: `whatsapp_link` returns `None` for somebody without a number, and `call_list` leaves them out. A number that is an empty text counts as no number.'),
      'def find_phone(phones: dict[str, str], name: str) -> str | None:\n    return phones.get(name)\n\n\ndef whatsapp_link(phones: dict[str, str], name: str) -> str | None:\n    return "https://wa.me/" + find_phone(phones, name).replace("05", "9665", 1)\n\n\ndef call_list(phones: dict[str, str], names: list[str]) -> list[str]:\n    return [find_phone(phones, name) for name in names]\n',
      { test: 'phones = {"Sara": "0551112222", "Omar": "", "Huda": "0560505050"}\nassert whatsapp_link(phones, "Sara") == "https://wa.me/966551112222", whatsapp_link(phones, "Sara")\nassert whatsapp_link(phones, "Huda") == "https://wa.me/966560505050", whatsapp_link(phones, "Huda")\nassert whatsapp_link(phones, "Ali") is None and whatsapp_link(phones, "Omar") is None\nassert call_list(phones, ["Sara", "Ali", "Omar", "Huda"]) == ["0551112222", "0560505050"], call_list(phones, ["Sara", "Ali", "Omar", "Huda"])\nassert call_list(phones, []) == []' },
      [B('ضع الناتج في متغير أولاً، ثم `if not phone: return None`.', 'Put the result into a variable first, and then `if not phone: return None`.'), B('في القائمة: `if (phone := find_phone(phones, name))` تسمي وتفحص معاً. أو حلقة عادية.', 'In the list: `if (phone := find_phone(phones, name))` names it and checks it at once. Or use a normal loop.')],
      'def find_phone(phones: dict[str, str], name: str) -> str | None:\n    return phones.get(name)\n\n\ndef whatsapp_link(phones: dict[str, str], name: str) -> str | None:\n    phone = find_phone(phones, name)\n    if not phone:\n        return None\n    return "https://wa.me/" + phone.replace("05", "9665", 1)\n\n\ndef call_list(phones: dict[str, str], names: list[str]) -> list[str]:\n    return [phone for name in names if (phone := find_phone(phones, name))]\n'),
    D(B('صف هذا القاموس بنوعين `TypedDict`: `Line` فيه `name` نص و`quantity` عدد و`price` رقم عشري، و`Invoice` فيه `number` نص و`lines` قائمة `Line` و`paid` صواب أو خطأ، و`note` نص **قد لا يوجد**. واكتب `invoice_text(invoice)` بأنواعها: `F-7: 28.50 riyals`، وإن وُجدت ملاحظة أضف بعدها ` (gift)`.', 'Describe this dictionary with two `TypedDict` types: a `Line` has `name`, a text, `quantity`, a whole number, and `price`, a decimal number; an `Invoice` has `number`, a text, `lines`, a list of `Line`, `paid`, true or false, and `note`, a text that **may be missing**. Write `invoice_text(invoice)`, with its types: `F-7: 28.50 riyals`, and with a note, ` (gift)` after it.'),
      'from typing import TypedDict\n\n\nclass Invoice(TypedDict):\n    number: str\n\n\ndef invoice_text(invoice):\n    return invoice["number"] + invoice["note"]\n',
      { test: 'from typing import get_type_hints, is_typeddict\nassert is_typeddict(Line) and is_typeddict(Invoice)\nassert get_type_hints(Line) == {"name": str, "quantity": int, "price": float}, get_type_hints(Line)\nassert get_type_hints(Invoice) == {"number": str, "lines": list[Line], "paid": bool, "note": str}, get_type_hints(Invoice)\nassert Invoice.__optional_keys__ == frozenset({"note"}), "only the note may be missing"\nassert get_type_hints(invoice_text) == {"invoice": Invoice, "return": str}, "the types of invoice_text"\nlines = [{"name": "tea", "quantity": 2, "price": 9.0}, {"name": "mint", "quantity": 3, "price": 3.5}]\nassert invoice_text({"number": "F-7", "lines": lines, "paid": False}) == "F-7: 28.50 riyals"\nassert invoice_text({"number": "F-8", "lines": [], "paid": True, "note": "gift"}) == "F-8: 0.00 riyals (gift)"' },
      [B('اكتب `Line` أولاً، لأن `Invoice` تذكرها. و`NotRequired` من `typing`.', 'Write `Line` first, because `Invoice` names it. `NotRequired` comes from `typing`.'), B('`invoice.get("note")` لما قد لا يوجد، و`sum(...)` للمجموع.', '`invoice.get("note")` for what may be missing, and `sum(...)` for the total.')],
      'from typing import NotRequired, TypedDict\n\n\nclass Line(TypedDict):\n    name: str\n    quantity: int\n    price: float\n\n\nclass Invoice(TypedDict):\n    number: str\n    lines: list[Line]\n    paid: bool\n    note: NotRequired[str]\n\n\ndef invoice_text(invoice: Invoice) -> str:\n    total = sum(line["quantity"] * line["price"] for line in invoice["lines"])\n    text = f"{invoice[\'number\']}: {total:.2f} riyals"\n    note = invoice.get("note")\n    return f"{text} ({note})" if note else text\n'),
    D(B('`send_all` تعمل مع `Mail` فقط. اكتب `Protocol` اسمه `Sender` فيه `send(self, to: str, text: str) -> bool`، واجعل `send_all(sender, messages)` تأخذ أي `Sender` وقاموساً من العنوان إلى النص، وتعيد قائمة العناوين التي لم تصل: أعادت `False` أو رفعت `ConnectionError`. واكتب الأنواع.', '`send_all` works only with `Mail`. Write a `Protocol` named `Sender` with `send(self, to: str, text: str) -> bool`, and let `send_all(sender, messages)` take any `Sender` and a dictionary from address to text, and return a list of the addresses that were not reached: it gave `False`, or raised a `ConnectionError`. Write the types.'),
      'class Mail:\n    def send(self, to: str, text: str) -> bool:\n        return True\n\n\ndef send_all(mail: Mail, messages):\n    if not isinstance(mail, Mail):\n        raise TypeError("only Mail")\n    for to, text in messages.items():\n        mail.send(to, text)\n',
      { test: 'from typing import get_type_hints, is_protocol, get_protocol_members\nassert is_protocol(Sender), "Sender is a Protocol"\nassert get_protocol_members(Sender) == frozenset({"send"})\nassert get_type_hints(Sender.send) == {"to": str, "text": str, "return": bool}, get_type_hints(Sender.send)\nhints = get_type_hints(send_all)\nassert hints.get("sender") is Sender and hints.get("messages") == dict[str, str] and hints.get("return") == list[str], hints\nclass Phone:\n    def __init__(self):\n        self.sent = []\n    def send(self, to, text):\n        if to == "down":\n            raise ConnectionError("no line")\n        self.sent.append((to, text))\n        return to != "blocked"\nphone = Phone()\nassert send_all(phone, {"a": "hello", "blocked": "x", "down": "y", "b": "bye"}) == ["blocked", "down"]\nassert [to for to, _ in phone.sent] == ["a", "blocked", "b"], "one failure must not stop the rest"\nassert send_all(phone, {}) == []' },
      [B('`class Sender(Protocol):` وفيها سطر `def send(self, to: str, text: str) -> bool: ...` بثلاث نقاط.', '`class Sender(Protocol):`, with the line `def send(self, to: str, text: str) -> bool: ...` and its three dots.'), B('`try` حول النداء وحده، وفي `except ConnectionError` ضع `reached = False`.', 'A `try` around the call alone, with `reached = False` in the `except ConnectionError`.')],
      'from typing import Protocol\n\n\nclass Sender(Protocol):\n    def send(self, to: str, text: str) -> bool: ...\n\n\nclass Mail:\n    def send(self, to: str, text: str) -> bool:\n        return True\n\n\ndef send_all(sender: Sender, messages: dict[str, str]) -> list[str]:\n    failed: list[str] = []\n    for to, text in messages.items():\n        try:\n            reached = sender.send(to, text)\n        except ConnectionError:\n            reached = False\n        if not reached:\n            failed.append(to)\n    return failed\n'),
    D(B('هذه الدالة ترضي `mypy`، ولا تفحص شيئاً. اجعلها باباً حقيقياً: ترفع `ValueError` وفيه اسم الحقل إن كان `sku` ليس نصاً غير فارغ، أو `quantity` ليس عدداً صحيحاً من 1 فأكثر (و`True` ليس عدداً)، أو `gift` موجود وليس `bool`. و`gift` الغائب `False`. وما ليس قاموساً يُرفض أيضاً. ولا تأخذ مفاتيح أخرى.', 'This function makes `mypy` happy, and checks nothing. Make it a real door: it raises a `ValueError` with the name of the field in it if `sku` is not a text or is empty, if `quantity` is not a whole number of 1 or more (`True` is not a number), or if `gift` is there and is not a `bool`. A missing `gift` is `False`. What is not a dictionary is refused too. Do not take any other keys.'),
      'from typing import TypedDict, cast\n\n\nclass Line(TypedDict):\n    sku: str\n    quantity: int\n    gift: bool\n\n\ndef as_line(data: object) -> Line:\n    return cast(Line, data)\n',
      { test: 'assert as_line({"sku": "T-1", "quantity": 2, "gift": True, "price": 0}) == {"sku": "T-1", "quantity": 2, "gift": True}, "only the three keys"\nassert as_line({"sku": "T-1", "quantity": 1}) == {"sku": "T-1", "quantity": 1, "gift": False}\nfor field, data in (("sku", {"quantity": 1}), ("sku", {"sku": "", "quantity": 1}), ("sku", {"sku": 7, "quantity": 1}), ("quantity", {"sku": "T"}), ("quantity", {"sku": "T", "quantity": "2"}), ("quantity", {"sku": "T", "quantity": 0}), ("quantity", {"sku": "T", "quantity": 1.5}), ("quantity", {"sku": "T", "quantity": True}), ("gift", {"sku": "T", "quantity": 1, "gift": "no"}), ("", ["T", 1]), ("", None)):\n    try:\n        got = as_line(data)\n    except ValueError as error:\n        assert field in str(error), f"{data}: name the field, not {error}"\n    else:\n        raise AssertionError(f"{data} was taken as {got}")' },
      [B('`isinstance(data, dict)` أولاً، ثم `data.get("sku")` في متغير وتفحصه.', 'First `isinstance(data, dict)`, and then put `data.get("sku")` into a variable and check it.'), B('`isinstance(True, int)` صحيحة، فاسأل عن `bool` قبلها. والناتج قاموس جديد من المتغيرات المفحوصة.', '`isinstance(True, int)` is true, so ask about `bool` before it. The result is a new dictionary, made of the checked variables.')],
      'from typing import TypedDict\n\n\nclass Line(TypedDict):\n    sku: str\n    quantity: int\n    gift: bool\n\n\ndef as_line(data: object) -> Line:\n    if not isinstance(data, dict):\n        raise ValueError("a line must be an object")\n    sku, quantity, gift = data.get("sku"), data.get("quantity"), data.get("gift", False)\n    if not isinstance(sku, str) or not sku:\n        raise ValueError(f"sku must be a text, and it is {sku!r}")\n    if isinstance(quantity, bool) or not isinstance(quantity, int) or quantity < 1:\n        raise ValueError(f"quantity must be 1 or more, and it is {quantity!r}")\n    if not isinstance(gift, bool):\n        raise ValueError(f"gift must be true or false, and it is {gift!r}")\n    return {"sku": sku, "quantity": quantity, "gift": gift}\n')
  ],
  code: [
    C(B('إعداد `mypy` لمشروع فيه جديد وقديم', 'Settings of `mypy` for a project with new and old files'), `# in pyproject.toml, then: python -m mypy
[tool.mypy]
files = ["app", "tests"]
python_version = "3.12"
strict = true                       # for all that is new

[[tool.mypy.overrides]]             # the old files, by name: make this list shorter each week
module = ["app.old_report", "app.importer"]
disallow_untyped_defs = false
disallow_untyped_calls = false
check_untyped_defs = false

[[tool.mypy.overrides]]             # a library that has no types: only this one, and not all of them
module = ["some_library.*"]
ignore_missing_imports = true`, { show: 1 }),
    C(B('دالة تجميع تحفظ النوع: ما يدخل هو ما يخرج', 'A grouping function that keeps the type: what goes in is what comes out'), `from collections.abc import Callable, Iterable
from dataclasses import dataclass

def group_by[Item, Key](items: Iterable[Item], key: Callable[[Item], Key]) -> dict[Key, list[Item]]:
    """Works for orders, names or numbers, and mypy knows which ones came out."""
    groups: dict[Key, list[Item]] = {}
    for item in items:
        groups.setdefault(key(item), []).append(item)
    return groups

@dataclass(frozen=True)
class Order:
    number: str
    city: str
    net: float

orders = [Order("A-1", "Jeddah", 100.0), Order("A-2", "Riyadh", 40.0), Order("A-3", "Jeddah", 60.0)]
by_city = group_by(orders, lambda order: order.city)      # dict[str, list[Order]]
for city, some in by_city.items():
    print(city, len(some), sum(order.net for order in some))
print(group_by([5, 12, 7, 30], lambda number: number > 10))   # dict[bool, list[int]]`)
  ],
  words: [
    W('annotation', 'نوع مكتوب بجانب الاسم', 'a type that is written next to a name', 'The annotation says that the price may be missing.'),
    W('to narrow', 'يضيّق (الأنواع الممكنة)', 'to leave fewer possible types', 'The if line narrows the type to a number.'),
    W('sharper', 'أدق وأوضح', 'more exact', 'A sharper type says which keys there are.'),
    W('invariant', 'ثابت لا يقبل بديلاً قريباً', 'that cannot be replaced by something similar', 'A list is invariant, so use a sequence.'),
    W('strictness', 'صرامة', 'how much a tool lets you do', 'We raise the strictness file by file.'),
    W('mismatch', 'عدم تطابق', 'two things that do not fit together', 'There is a mismatch between the two types.')
  ],
  read: [
    R('mypy: Type hints cheat sheet', 'https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html', 'صفحة واحدة فيها كل ما تحتاج إلى كتابته. احفظها بين علاماتك.', 'One page with all that you need to write. Keep it in your bookmarks.'),
    R('mypy: Using mypy with an existing codebase', 'https://mypy.readthedocs.io/en/stable/existing_code.html', 'للجزء الأول من درس المشروع القديم: من أين تبدأ.', 'For the lesson on an older project: where to begin.')
  ],
  challenge: B('خذ أداتك من الأسبوع 21، واجعل مجلد الحساب فيها نظيفاً مع `strict`. اكتب قائمة بما وجدته: كم منها خطأ حقيقي كان سيقع عند عميل؟',
    'Take your tool from week 21, and make its folder of calculations clean under `strict`. Write a list of what it found: how many were real mistakes that would have happened to a customer?'),
  quiz: [
    Q(B('`def tax(price: float) -> float`، ثم `tax("5")`. ماذا تفعل بايثون نفسها؟', '`def tax(price: float) -> float`, and then `tax("5")`. What does Python itself do?'), [B('تنادي الدالة ولا تفحص النوع', 'It calls the function and does not check the type'), B('ترفع `TypeError` قبل أن تدخل الدالة', 'It raises a `TypeError` before the function starts'), B('تحوّل النص إلى الرقم 5.0 وحدها', 'It turns the text into the number 5.0 by itself'), B('تطبع تحذيراً ثم تكمل', 'It prints a warning and goes on')], B('الأنواع للقارئ والأداة. وما يحدث في الداخل يعتمد على ما تفعله الدالة بالنص.', 'Types are for the reader and the tool. What happens inside depends on what the function does with the text.')),
    Q(B('قالت `mypy` عن ملف كامل: `Success`، وليس فيه نوع واحد. ماذا يعني ذلك؟', '`mypy` said `Success` about a whole file that has not one type in it. What does it mean?'), [B('لم تفحص ما داخل دواله', 'It did not check inside its functions'), B('الملف خال من الأخطاء', 'The file has no mistakes'), B('استنتجت كل الأنواع وحدها', 'It worked out all of the types by itself'), B('الملف ليس في المشروع', 'The file is not part of the project')], B('دالة بلا أنواع تُترك كما هي. و`--disallow-untyped-defs` تكشفها لك بأسمائها.', 'A function without types is left as it is. `--disallow-untyped-defs` shows you which ones, by name.')),
    Q(B('`price: float | None`، والهدية سعرها `0.0`. أي شرط يفصل الغائب وحده؟', '`price: float | None`, and a gift has the price `0.0`. Which condition separates only the missing one?'), ['`if price is None:`', '`if not price:`', '`if price == 0:`', '`if price or None:`'], B('الصفر قيمة صحيحة، و`not price` تجمعه مع الغائب، فتصير الهدية خطأً.', 'Zero is a right value, and `not price` puts it together with the missing one, so the gift becomes an error.')),
    Q(B('`days: list[int]`، والدالة `average(values: list[float])` لا تقبلها. ما أفضل إصلاح؟', '`days` is a `list[int]`, and the function `average(values: list[float])` does not take it. What is the best repair?'), [B('اجعل المتغير `Sequence[float]`', 'Make the parameter a `Sequence[float]`'), B('أضف `# type: ignore` عند النداء', 'Add a `# type: ignore` to the call'), B('احذف النوع من الدالة', 'Delete the type from the function'), B('حوّل الأيام إلى نصوص', 'Turn the days into texts')], B('الدالة تقرأ فقط، فلا تحتاج إلى قائمة بعينها. و`Sequence` تقبل القائمة والصف معاً.', 'The function only reads, so it does not need a list. A `Sequence` takes a list and a tuple.')),
    Q(B('`order: Order = json.loads(text)`، و`Order` من نوع `TypedDict`، والنص ناقص المفتاح `total`. متى يظهر الخطأ؟', '`order: Order = json.loads(text)`, where `Order` is a `TypedDict`, and the text has no `total`. When does the mistake show?'), [B('عند قراءة المفتاح والبرنامج يعمل', 'When the key is read in the running program'), B('حين تشغّل `mypy` على الملف', 'When you run `mypy` on the file'), B('في سطر `json.loads` نفسه، قبل أي قراءة', 'In the `json.loads` line itself, before any reading'), B('لا يظهر، والقيمة صفر', 'It never shows, and the value is zero')], B('`json.loads` تعيد `Any`، فتسكت الأداة. و`TypedDict` لا تفحص شيئاً عند التشغيل. فافحص عند الباب.', '`json.loads` returns `Any`, so the tool is quiet, and a `TypedDict` checks nothing at run time. So check at the door.')),
    Q(B('أي خطأ من هذه تجده `mypy`؟', 'Which of these mistakes does `mypy` find?'), [B('تمرير نص إلى متغير نوعه `int`', 'A text given to a parameter of type `int`'), B('ضريبة حُسبت مرتين على المبلغ', 'A tax that was added twice to the amount'), B('ملف اسمه مكتوب خطأً', 'A file whose name is spelled wrong'), B('شرط مكتوب بالعكس', 'A condition that is the wrong way round')], B('الثلاثة الأخرى أنواعها صحيحة وجوابها خاطئ. هذه للاختبارات.', 'In the other three the types are right and the answer is wrong. Those are for tests.')),
    T(B('أي سطر تكتبه حول `x` لترى النوع الذي تظنه `mypy`؟ اكتب اسم الدالة.', 'What do you write around `x` to see which type `mypy` thinks it has? Write the name of the function.'), ['reveal_type', 'reveal_type(x)', 'reveal_type()'], B('تطبع الأداة `Revealed type is` وبعدها النوع. واحذف السطر بعد ذلك.', 'The tool prints `Revealed type is` and the type after it. Delete the line afterwards.')),
    T(B('أكمل نوع مفتاح قد لا يوجد في `TypedDict`: `note: ____[str]`.', 'Complete the type of a key that may be missing in a `TypedDict`: `note: ____[str]`.'), ['NotRequired', 'typing.NotRequired'], B('وتقرؤه بـ `order.get("note", "")`، لأن `mypy` لا تحذرك من القراءة المباشرة.', 'Read it with `order.get("note", "")`, because `mypy` does not warn you about reading it directly.')),
    O(B('رتّب إدخال `mypy` إلى مشروع قديم.', 'Put in order: bringing `mypy` into an older project.'), [B('ثبّتها في بيئة المشروع', 'Install it in the environment of the project'), B('اكتب الإعداد في `pyproject.toml`', 'Write the settings into `pyproject.toml`'), B('استثن الملفات القديمة بأسمائها', 'Make exceptions for the old files, by name'), B('اكتب أنواع ملف الحساب والمال', 'Write the types of the file with calculations and money'), B('احذف استثناءً كل أسبوع', 'Take one exception away each week')], B('هكذا تبقى الأداة خضراء من اليوم الأول، وكل ملف جديد نظيف.', 'So the tool is green from the first day, and each new file is clean.'))
  ]
};
