// Python week 26, day 4 — agreements that a program checks: Protocol in depth, attributes and runtime_checkable, typed decorators with ParamSpec, Any against object, overload and Protocol with __call__.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page; what the checker says is copied from pyright 1.1.414.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اتفاق يفحصه برنامج', 'An agreement that a program checks'),
  goal: B('تصف ما تحتاج إليه بـ `Protocol`، وتكتب مزخرفات لا تُضيع الأنواع، وتسد الثقوب التي يمر منها `Any`.',
    'You describe what you need with a `Protocol`, write decorators that do not lose the types, and close the holes through which an `Any` gets in.'),
  learn: [
    L(B('`Protocol`: اكتبه حيث تحتاج إليه', '`Protocol`: write it where you need it'),
      B('عرفت `Protocol` في الأسبوع 17: يصف شكلاً، ولا يرث منه أحد. واليوم كيف تستعمله في مشروع حقيقي.\n\n**1. يكتبه من يستعمل، لا من يقدم.** دالة التذكير تحتاج إلى `send` واحدة. مكتبة البريد فيها أربعون دالة. اكتب بجانب **دالتك** ما تحتاج إليه أنت:\n\n```\nclass Sender(Protocol):\n    def send(self, to: str, text: str) -> bool: ...\n```\n\nفلا يستورد القلب مكتبة البريد، والبديل في الاختبار سطران.\n\n**2. صغير.** دالة أو اثنتان. إن صارت خمساً، فغالباً هما اتفاقان.\n\n**3. الأسماء جزء من الاتفاق.** هذا مرفوض مع أن العدد والأنواع صحيحة:\n\n```\nclass WhatsApp:\n    def send(self, phone: str, text: str) -> bool: ...\n\nerror: Parameter name mismatch: "to" versus "phone"\n```\n\nلأن أحداً قد يكتب `sender.send(to="...", text="...")`. وإن لم يهمك الاسم، فاجعله بالمكان فقط: `def send(self, to: str, text: str, /)`.\n\n**4. الأخطاء ليست في الاتفاق.** لا يقول النوع أي خطأ ترفعه `send`. اكتبه في الـ docstring، واختبره: **اختبار واحد يعمل على كل من يدّعي أنه `Sender`**، الحقيقي والبديل.\n\nوالنقطة الأخيرة تمنع أكثر عيب في البدائل: بديل يعيد `True` دائماً، والحقيقي يرفع خطأ.',
        'You met `Protocol` in week 17: it describes a shape, and nobody inherits from it. Today: how to use it in a real project.\n\n**1. It is written by the one who uses it, and not by the one who offers.** A function for reminders needs one `send`. The mail library has forty methods. Next to **your function**, write what you need:\n\n```\nclass Sender(Protocol):\n    def send(self, to: str, text: str) -> bool: ...\n```\n\nSo the heart of the program does not import the mail library, and the stand-in for a test takes two lines.\n\n**2. Small.** One method, or two. If there are five, these are mostly two agreements.\n\n**3. The names are part of the agreement.** This is refused, though the number and the types are right:\n\n```\nclass WhatsApp:\n    def send(self, phone: str, text: str) -> bool: ...\n\nerror: Parameter name mismatch: "to" versus "phone"\n```\n\nBecause somebody may write `sender.send(to="...", text="...")`. If the name does not matter to you, allow it by place only: `def send(self, to: str, text: str, /)`.\n\n**4. Errors are not in the agreement.** The type does not say which error `send` raises. Write it into the docstring, and test it: **one test that runs on everything that claims to be a `Sender`**, the real one and the stand-in.\n\nThis last point prevents the most common fault of a stand-in: it always returns `True`, and the real one raises an error.'),
      `from typing import Protocol

class Sender(Protocol):
    def send(self, to: str, text: str) -> bool:
        """True: accepted. False: this address will never work. ConnectionError: try again later."""
        ...

def remind(sender: Sender, people: dict[str, str]) -> list[str]:
    """The names of those who could not be reached."""
    return [name for name, to in people.items() if not sender.send(to, f"Hello {name}")]

class ToList:                                  # nobody inherits from Sender
    def __init__(self) -> None:
        self.sent: list[tuple[str, str]] = []

    def send(self, to: str, text: str) -> bool:
        if "@" not in to:
            return False
        self.sent.append((to, text))
        return True

box = ToList()
print("not reached:", remind(box, {"Sara": "sara@example.com", "Omar": "none"}))
print(box.sent)

def check_sender(make):
    """The same questions for each kind of Sender."""
    sender = make()
    assert sender.send("a@example.com", "x") is True
    assert sender.send("nobody", "x") is False
    return "keeps the agreement"

print(ToList.__name__, check_sender(ToList))`,
      B('كتبت `Protocol` فيه كل دوال مكتبة البريد الأربعين «ليكون كاملاً». صار البديل في الاختبار أربعين دالة فارغة، ولم يكتبه أحد.', 'You wrote a `Protocol` with all forty methods of the mail library, “to be complete”. The stand-in for a test then needed forty empty methods, and nobody wrote it.'), { run: 1 }),
    L(B('حقول في الاتفاق، وسؤال عند التشغيل', 'Fields in the agreement, and a question while it runs'),
      B('قد تحتاج إلى حقل لا إلى دالة. وهنا مفاجأة:\n\n```\nclass Named(Protocol):\n    name: str\n\n@dataclass(frozen=True)\nclass Shop:\n    name: str\n\nhello(Shop("Souq"))\nerror: "name" is writable in protocol\n```\n\n`name: str` تعني: **أقرؤه وأكتب فيه**. و`Shop` ثابت لا يُكتب فيه. إن كنت تقرأ فقط فقل ذلك:\n\n```\nclass Named(Protocol):\n    @property\n    def name(self) -> str: ...\n```\n\nفيقبل الثابت والعادي والذي يحسب الاسم.\n\n**وهل تستطيع أن تسأل `isinstance(x, Sender)`؟** لا، إلا إن وضعت `@runtime_checkable` فوقه. واحذر: يسأل هل **اسم** الدالة موجود فقط. لا يفحص المتغيرات ولا الأنواع:\n\n```\nclass Broken:\n    send = "later"       # isinstance: True!\n```\n\nفمتى ينفع؟ حين تقبل شكلين: «إن كان فيه `read` فهو ملف مفتوح، وإلا فهو مسار». وحتى هنا يكفي غالباً `hasattr`.\n\n**اتفاقات جاهزة** في `collections.abc`: ‏`Iterable` و`Sized` و`Callable` و`Mapping`. ومن 3.14 في `io`: ‏`io.Reader` و`io.Writer` لأي شيء فيه `read` أو `write`. استعملها قبل أن تكتب مثلها.',
        'You may need a field, and not a method. There is a surprise here:\n\n```\nclass Named(Protocol):\n    name: str\n\n@dataclass(frozen=True)\nclass Shop:\n    name: str\n\nhello(Shop("Souq"))\nerror: "name" is writable in protocol\n```\n\n`name: str` means: **I read it, and I write to it**. A `Shop` is frozen, so it cannot be written to. If you only read, say so:\n\n```\nclass Named(Protocol):\n    @property\n    def name(self) -> str: ...\n```\n\nThat takes a frozen one, an ordinary one, and one that works the name out.\n\n**And can you ask `isinstance(x, Sender)`?** No, unless you put `@runtime_checkable` above it. Take care: it only asks whether the **name** of the method is there. It checks neither parameters nor types:\n\n```\nclass Broken:\n    send = "later"       # isinstance: True!\n```\n\nSo when does it help? When you take two shapes: “if it has a `read` it is an open file, and otherwise a path”. Even then a `hasattr` is mostly enough.\n\n**Ready agreements** are in `collections.abc`: `Iterable`, `Sized`, `Callable` and `Mapping`. From 3.14 on `io` has `io.Reader` and `io.Writer`, for anything with a `read` or a `write`. Use them before you write your own.'),
      `import io
from dataclasses import dataclass
from typing import Protocol, runtime_checkable

class Named(Protocol):
    @property
    def name(self) -> str: ...

@dataclass(frozen=True)
class Shop:
    name: str

class Person:
    def __init__(self, first: str, last: str) -> None:
        self.first, self.last = first, last

    @property
    def name(self) -> str:
        return f"{self.first} {self.last}"

def hello(someone: Named) -> str:
    return f"Hello {someone.name}"

print(hello(Shop("Souq")), "|", hello(Person("Sara", "Ali")))

@runtime_checkable
class Readable(Protocol):
    def read(self) -> str: ...

class Broken:
    read = "later"                             # a name, and no method

for thing in (io.StringIO("tea"), "path.txt", Broken()):
    print(type(thing).__name__, isinstance(thing, Readable))

try:
    isinstance(Shop("Souq"), Named)
except TypeError as error:
    print("TypeError:", str(error)[:60])`,
      B('استعملت `isinstance(x, Sender)` لتفحص إضافات يكتبها غيرك. نجحت إضافة فيها `send(self)` بلا متغيرات، وتوقف البرنامج عند أول رسالة.', 'You used `isinstance(x, Sender)` to check add-ons that others write. One with a `send(self)` that takes nothing passed, and the program stopped at the first message.'), { run: 1 }),
    L(B('مزخرف لا يُضيع الأنواع', 'A decorator that does not lose the types'),
      B('كتبت أمس الأول `@retry`، وهي تعمل. لكن اسأل الفاحص عن دالة تحتها:\n\n```\ndef retry(function: Callable) -> Callable: ...\n\n@retry\ndef pay(order: str, halalas: int) -> bool: ...\n\npay("A-1", "90", 5)      # لا تحذير!\n```\n\nكل دالة مزخرفة صارت `Callable`، أي «شيء يُنادى». فضاعت أنواعها في المشروع كله، بسطر واحد في ملف واحد.\n\n**العلاج: احمل المتغيرات كلها كما هي**، بنوعين: `**P` للمتغيرات و`R` للناتج.\n\n```\ndef retry[**P, R](function: Callable[P, R]) -> Callable[P, R]:\n    @wraps(function)\n    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:\n        return function(*args, **kwargs)\n    return wrapper\n```\n\nالآن يرى الفاحص `pay` كما كتبتها، ويرفض:\n\n```\nerror: "Literal[\'90\']" is not assignable to "int"\n```\n\n`P` اسمها `ParamSpec`: تعني «قائمة متغيرات، مهما كانت». و`P.args` و`P.kwargs` تأتيان معاً دائماً.\n\nو`wraps` تحفظ الاسم والشرح **عند التشغيل**، و`P` و`R` تحفظان الأنواع **للفاحص**. تحتاج إلى الاثنين.\n\n**ومع الإعدادات** يعيد الأول مزخرفاً، والقالب في آخر اليوم جاهز للنسخ. لا تحفظه: افهم معناه، وانسخه.',
        'You wrote a `@retry` this month, and it works. But ask the checker about a function under it:\n\n```\ndef retry(function: Callable) -> Callable: ...\n\n@retry\ndef pay(order: str, halalas: int) -> bool: ...\n\npay("A-1", "90", 5)      # no warning!\n```\n\nEach decorated function became a `Callable`, which is “something to call”. So its types are lost in the whole project, through one line in one file.\n\n**The cure: carry all of the parameters as they are**, with two types: `**P` for the parameters, and `R` for the result.\n\n```\ndef retry[**P, R](function: Callable[P, R]) -> Callable[P, R]:\n    @wraps(function)\n    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:\n        return function(*args, **kwargs)\n    return wrapper\n```\n\nNow the checker sees `pay` as you wrote it, and refuses:\n\n```\nerror: "Literal[\'90\']" is not assignable to "int"\n```\n\nThe `P` is called a `ParamSpec`: it means “a list of parameters, whatever they are”. `P.args` and `P.kwargs` always come together.\n\n`wraps` keeps the name and the text **while the program runs**, and `P` and `R` keep the types **for the checker**. You need both.\n\n**With settings**, the first one returns a decorator; the template at the end of this day is ready to copy. Do not learn it by heart: understand what it means, and copy it.'),
      `import inspect
from collections.abc import Callable
from functools import wraps

def counted[**P, R](function: Callable[P, R]) -> Callable[P, R]:
    @wraps(function)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        calls[function.__name__] = calls.get(function.__name__, 0) + 1
        return function(*args, **kwargs)
    return wrapper

def tries[**P, R](times: int) -> Callable[[Callable[P, R]], Callable[P, R]]:
    def decorate(function: Callable[P, R]) -> Callable[P, R]:
        @wraps(function)
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
            for _ in range(times - 1):
                try:
                    return function(*args, **kwargs)
                except ConnectionError:
                    pass
            return function(*args, **kwargs)
        return wrapper
    return decorate

calls: dict[str, int] = {}
answers = [ConnectionError(), True]

@tries(3)
@counted
def pay(order: str, halalas: int) -> bool:
    answer = answers.pop(0)
    if isinstance(answer, Exception):
        raise answer
    return answer

print(pay("A-1", 90), calls)
print(inspect.signature(pay))                  # wraps keeps this; P and R keep it for the checker`,
      B('أضفت `@log_calls` بنوع `Callable` إلى كل دوال الخدمات. لم يظهر خطأ نوع واحد منذ ذلك اليوم، فظننت أن الكود تحسن.', 'You put a `@log_calls` of type `Callable` on all functions of your services. Not one type error has shown since that day, and you thought that the code had become better.'), { run: 1 }),
    L(B('`Any` ثقب، و`object` باب', '`Any` is a hole, and `object` is a door'),
      B('الاثنان يقبلان كل شيء. والفرق فيما بعد ذلك:\n\n| | يقبل كل شيء | تستعمله بعدها |\n|---|---|---|\n| `Any` | نعم | **بلا أي فحص**، وينتشر إلى ما بعده |\n| `object` | نعم | لا شيء، حتى تفحص نوعه |\n\n```\nraw = json.loads(text)     # Any\nraw["total"].amout + 1     # لا تحذير، وفيها خطآن\n```\n\n```\nraw: object = json.loads(text)\nraw["total"]\nerror: "__getitem__" method not defined on type "object"\n```\n\nفكلمة واحدة، `: object`، تجبرك على أن تفحص. و`match` تفحص وتأخذ في سطر:\n\n```\nmatch raw:\n    case {"total": int(total)}:\n        return total\n```\n\n**من أين يأتي `Any`؟** من `json.loads`، ومن مكتبة بلا أنواع، ومن `def f(x)` بلا نوع، ومن `dict` و`list` و`Callable` بلا أقواس. والوضع `strict` يبلغ عن كل واحد منها.\n\n**و`cast(int, x)`؟** لا تحوّل ولا تفحص. تقول للفاحص «صدقني»:\n\n```\ndata = cast(dict[str, int], json.loads(\'{"total": "5"}\'))\n# الفاحص: int، والحقيقة: نص "5"\n```\n\nاستعملها حين تعرف ما لا يستطيع أن يعرفه، ومع سبب مكتوب. وعلى بيانات من الخارج: أبداً.',
        'Both take everything. The difference is in what comes after:\n\n| | Takes everything | You use it afterwards |\n|---|---|---|\n| `Any` | yes | **without any check**, and it spreads to what follows |\n| `object` | yes | not at all, until you have checked its type |\n\n```\nraw = json.loads(text)     # Any\nraw["total"].amout + 1     # no warning, and two mistakes\n```\n\n```\nraw: object = json.loads(text)\nraw["total"]\nerror: "__getitem__" method not defined on type "object"\n```\n\nSo one word, `: object`, makes you check. A `match` checks and takes in one line:\n\n```\nmatch raw:\n    case {"total": int(total)}:\n        return total\n```\n\n**Where does an `Any` come from?** From `json.loads`, from a library without types, from a `def f(x)` without a type, and from a `dict`, a `list` or a `Callable` without brackets. The mode `strict` reports each of them.\n\n**And `cast(int, x)`?** It neither converts nor checks. It tells the checker “believe me”:\n\n```\ndata = cast(dict[str, int], json.loads(\'{"total": "5"}\'))\n# the checker: int; the truth: the text "5"\n```\n\nUse it when you know something that it cannot know, with the reason next to it. On data from outside: never.'),
      `import json
from typing import cast

def careless(text: str) -> int:
    raw = json.loads(text)                     # Any: from here on nobody checks
    return raw["total"] * 2

def careful(text: str) -> int:
    raw: object = json.loads(text)             # object: you have to ask
    match raw:
        case {"total": int(total)}:
            return total * 2
        case {"total": other}:
            raise ValueError(f"total is a {type(other).__name__}: {other!r}")
        case _:
            raise ValueError("no total")

for text in ('{"total": 45}', '{"total": "45"}', '{"sum": 45}', '[45]'):
    try:
        answer = repr(careless(text))
    except (KeyError, TypeError) as error:
        answer = f"{type(error).__name__}: {error}"
    try:
        print(f"{text:16} careless: {answer:52} careful: {careful(text)}")
    except ValueError as error:
        print(f"{text:16} careless: {answer:52} careful: {error}")

data = cast(dict[str, int], json.loads('{"total": "5"}'))
print("after a cast to int:", repr(data["total"] * 3))
print("True is an int too:", careful('{"total": true}'))`,
      B('رد الخدمة فيه `"total": "45"` نصاً. ضربته في 2 فصار `"4545"`، ودخل التقرير. لا خطأ، ولا تحذير: كان `Any`.', 'The answer of a service had `"total": "45"`, as a text. You took it times 2, it became `"4545"`, and got into the report. No error and no warning: it was an `Any`.'), { run: 1 }),
    L(B('ناتج يعتمد على ما أدخلت: `overload`', 'A result that depends on what went in: `overload`'),
      B('```\ndef find(numbers: str | list[str]) -> Order | list[Order]: ...\nfind("A-1").total\nerror: Cannot access attribute "total" for class "list[Order]"\n```\n\nأنت تعرف أن رقماً واحداً يعيد طلباً واحداً. والفاحص لا يعرف. قلها له بـ `@overload`: سطر لكل حالة، ثم الدالة الحقيقية:\n\n```\n@overload\ndef find(numbers: str) -> Order: ...\n@overload\ndef find(numbers: list[str]) -> list[Order]: ...\ndef find(numbers: str | list[str]) -> Order | list[Order]:\n    ...          # الكود هنا فقط\n```\n\nعند التشغيل تعمل الأخيرة وحدها، والأولى للفاحص وللمحرر.\n\n**لكن اسأل أولاً: هل هذه دالتان؟** `find_one` و`find_many` أوضح، ولا تحتاج إلى شيء من هذا. استعمل `overload` لدالة ينادها كثيرون ولا تستطيع أن تقسمها.\n\n**دالة تأخذ دالة:** `Callable[[int], str]` تكفي حين تنادى بالمكان. فإن كنت تناديها بأسماء، فلا يستطيع `Callable` أن يقول ذلك. اكتب اتفاقاً فيه `__call__`:\n\n```\nclass Formatter(Protocol):\n    def __call__(self, amount: int, *, currency: str = "SAR") -> str: ...\n```\n\n```\nshow(amounts, short)\nerror: Missing keyword parameter "currency"\n```\n\n**وضع الفاحص في الطريق.** `pyright` في خطوة من خطوات GitHub Actions بجانب الاختبارات. ما لا يُشغَّل وحده يُنسى خلال أسبوعين.',
        '```\ndef find(numbers: str | list[str]) -> Order | list[Order]: ...\nfind("A-1").total\nerror: Cannot access attribute "total" for class "list[Order]"\n```\n\nYou know that one number gives one order. The checker does not. Tell it with `@overload`: a line for each case, and then the real function:\n\n```\n@overload\ndef find(numbers: str) -> Order: ...\n@overload\ndef find(numbers: list[str]) -> list[Order]: ...\ndef find(numbers: str | list[str]) -> Order | list[Order]:\n    ...          # the code is only here\n```\n\nWhile the program runs only the last one works; the others are for the checker and the editor.\n\n**But ask first: are these two functions?** `find_one` and `find_many` are clearer, and need nothing of this. Use `overload` for a function that many call, and that you cannot divide.\n\n**A function that takes a function:** `Callable[[int], str]` is enough when it is called by place. If you call it with names, a `Callable` cannot say that. Write an agreement with a `__call__`:\n\n```\nclass Formatter(Protocol):\n    def __call__(self, amount: int, *, currency: str = "SAR") -> str: ...\n```\n\n```\nshow(amounts, short)\nerror: Missing keyword parameter "currency"\n```\n\n**Put the checker on the way.** Let `pyright` be a step in GitHub Actions, next to the tests. What does not run by itself is forgotten within two weeks.'),
      `from typing import Protocol, overload

ORDERS = {"A-1": 90, "A-2": 40}

@overload
def total(numbers: str) -> int: ...
@overload
def total(numbers: list[str]) -> list[int]: ...
def total(numbers: str | list[str]) -> int | list[int]:
    if isinstance(numbers, str):
        return ORDERS[numbers]
    return [ORDERS[number] for number in numbers]

print(total("A-1") + 1, total(["A-1", "A-2"]))

class Formatter(Protocol):
    def __call__(self, amount: int, *, currency: str = "SAR") -> str: ...

def plain(amount: int, *, currency: str = "SAR") -> str:
    return f"{amount} {currency}"

class Padded:                                  # an object that can be called will do too
    def __init__(self, width: int) -> None:
        self.width = width

    def __call__(self, amount: int, *, currency: str = "SAR") -> str:
        return f"{amount:>{self.width},} {currency}"

def show(amounts: list[int], form: Formatter) -> list[str]:
    return [form(amount, currency="USD") for amount in amounts]

print(show([90, 1200], plain), show([90, 1200], Padded(6)))
try:
    show([90], lambda amount: str(amount))
except TypeError as error:
    print("TypeError:", error)`,
      B('كتبت أربع نسخ `overload` لدالة لها ثلاثة خيارات `True/False`. لم يفهمها أحد، ولا أنت بعد شهر. كانت أربع دوال بأربعة أسماء.', 'You wrote four versions with `overload` for a function that had three `True/False` settings. Nobody understood it, and a month later neither did you. It was four functions with four names.'), { run: 1 })
  ],
  practice: [
    P('خذ دالة لك تأخذ عميل خدمة كاملاً (بريد، تخزين)، واكتب `Protocol` فيه ما تستعمله الدالة فقط. كم دالة فيه؟', 'Take a function of yours that gets a whole client (mail, storage), and write a `Protocol` with only what the function uses. How many methods does it have?', 'واحدة أو اثنتان، والبديل في الاختبار أقصر من عشرة أسطر.', 'One or two, and the stand-in for a test is shorter than ten lines.'),
    P('ابحث عن مزخرفاتك، واكتب أنواعها بـ `[**P, R]`. ثم ضع `reveal_type(f)` على دالة تحتها، قبل وبعد.', 'Look for your decorators, and write their types with `[**P, R]`. Then put a `reveal_type(f)` on a function under one, before and after.', 'قبل: `(...) -> Unknown`. وبعد: المتغيرات والناتج كما كتبتها.', 'Before: `(...) -> Unknown`. After: the parameters and the result as you wrote them.'),
    P('ابحث في مشروعك عن `json.loads` و`.json()`، وضع `: object` بعد اسم المتغير. ماذا قال الفاحص؟', 'Search your project for `json.loads` and `.json()`, and put `: object` after the name of the variable. What did the checker say?', 'خطأ عند كل استعمال بلا فحص. هذه أماكن يدخل منها الخطأ غداً.', 'An error at each use without a check. These are the places where a mistake gets in tomorrow.'),
    P('اكتب اختباراً واحداً يعمل على بديلك وعلى الحقيقي: `parametrize` على الصنفين، والحقيقي يُتخطى إن لم يوجد مفتاح.', 'Write one test that runs on your stand-in and on the real one: a `parametrize` over both classes, where the real one is skipped if there is no key.', 'بديل لا يتصرف مثل الحقيقي يفشل فوراً.', 'A stand-in that does not behave like the real one fails at once.'),
    P('اجعل `pyright` يفحص ملفاً واحداً مهماً في وضع `strict`، وعدّ الأسطر التي قال فيها `Unknown`.', 'Let `pyright` check one important file in the mode `strict`, and count the lines where it says `Unknown`.', 'كل `Unknown` ثقب. ابدأ من أعلى الملف، فأغلبها يختفي بإصلاح الأول.', 'Each `Unknown` is a hole. Begin at the top of the file: most of them go away once the first is repaired.'),
    P('أضف الفاحص إلى `.github/workflows/checks.yml` من الأسبوع 22، قبل الاختبارات.', 'Add the checker to the `.github/workflows/checks.yml` of week 22, before the tests.', 'سطران، وخطأ مقصود في نوع يجعل الطلب أحمر.', 'Two lines, and a mistake in a type, made on purpose, turns the pull request red.')
  ],
  drills: [
    D(B('`backup` تعتمد على صنف القرص مباشرة. اكتب `Protocol` اسمه `Store` فيه `save(name, data)` و`names()` فقط، ثم `backup(store, files)`: تحفظ ما ليس موجوداً، وتعيد أسماء ما حُفظ مرتبة. ثم `Memory`، بديل للاختبار لا يرث من `Store`، يحفظ في قاموس `kept`.', '`backup` depends on the disk class directly. Write a `Protocol` named `Store` with only `save(name, data)` and `names()`. Then `backup(store, files)`: it saves what is not there yet, and returns the names of what was saved, sorted. Then `Memory`, a stand-in for tests that does not inherit from `Store` and keeps things in a dictionary `kept`.'),
      `class Disk:
    def save(self, name, data):
        with open(name, "wb") as file:
            file.write(data)

def backup(files):
    disk = Disk()
    for name, data in files.items():
        disk.save(name, data)
`,
      { test: `store = Memory()
assert backup(store, {"b.txt": b"2", "a.txt": b"1"}) == ["a.txt", "b.txt"]
assert store.kept == {"a.txt": b"1", "b.txt": b"2"}
assert backup(store, {"a.txt": b"changed", "c.txt": b"3"}) == ["c.txt"] and store.kept["a.txt"] == b"1", "what is there stays"
assert backup(store, {}) == []
assert getattr(Store, "_is_protocol", False), "class Store(Protocol)"
assert Store not in Memory.__mro__, "a stand-in does not inherit"
class OnlyTwo:
    def __init__(self):
        self.saved = []
    def save(self, name, data):
        self.saved.append(name)
    def names(self):
        return iter(["x"])
other = OnlyTwo()
assert backup(other, {"x": b"", "y": b""}) == ["y"] and other.saved == ["y"], "use only the two methods of the agreement"` },
      [B('`class Store(Protocol):` وفيه الدالتان بجسم `...`.', '`class Store(Protocol):`, with the two methods and `...` for a body.'), B('خذ الموجود مرة: `there = set(store.names())`.', 'Take what is there once: `there = set(store.names())`.')],
      `from collections.abc import Iterable, Mapping
from typing import Protocol

class Store(Protocol):
    def save(self, name: str, data: bytes) -> None: ...
    def names(self) -> Iterable[str]: ...

class Memory:
    def __init__(self) -> None:
        self.kept: dict[str, bytes] = {}

    def save(self, name: str, data: bytes) -> None:
        self.kept[name] = data

    def names(self) -> Iterable[str]:
        return list(self.kept)

def backup(store: Store, files: Mapping[str, bytes]) -> list[str]:
    there = set(store.names())
    new = sorted(name for name in files if name not in there)
    for name in new:
        store.save(name, files[name])
    return new
`),
    D(B('اكتب المزخرف `once` بأنواعه (`[**P, R]`): تعمل الدالة في أول نداء، وكل نداء بعده يعيد الناتج الأول، ولو كان `None`. إن رفع الأول خطأ، يُجرّب في النداء التالي. ويبقى الاسم والتوقيع.', 'Write the decorator `once` with its types (`[**P, R]`): the function runs at the first call, and each call after that returns the first result, even if it is `None`. If the first one raises, the next call tries again. The name and the signature stay.'),
      `def once(function):
    result = None
    def wrapper(*args, **kwargs):
        nonlocal result
        result = result or function(*args, **kwargs)
        return result
    return wrapper
`,
      { test: `import inspect
calls = []
@once
def connect(host: str, port: int = 5432) -> str:
    """Open the connection."""
    calls.append(host)
    return f"{host}:{port}"
assert connect("a") == "a:5432" and connect("b", port=1) == "a:5432" and calls == ["a"]
assert connect.__name__ == "connect" and connect.__doc__ == "Open the connection."
assert str(inspect.signature(connect)) == "(host: str, port: int = 5432) -> str"
@once
def nothing():
    calls.append("nothing")
nothing(); nothing()
assert calls.count("nothing") == 1, "None is a result too"
answers = [ConnectionError(), "fine"]
@once
def shaky():
    answer = answers.pop(0)
    if isinstance(answer, Exception):
        raise answer
    return answer
try:
    shaky()
except ConnectionError:
    pass
assert shaky() == "fine" == shaky(), "an error is not kept"
assert len(once.__type_params__) == 2, "def once[**P, R](...)"` },
      [B('احفظ الناتج في قائمة: `kept: list[R] = []`، واسأل `if not kept:`.', 'Keep the result in a list: `kept: list[R] = []`, and ask `if not kept:`.'), B('`kept.append(function(...))`: عند الخطأ لا يُضاف شيء.', '`kept.append(function(...))`: at an error nothing is added.')],
      `from collections.abc import Callable
from functools import wraps

def once[**P, R](function: Callable[P, R]) -> Callable[P, R]:
    kept: list[R] = []

    @wraps(function)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        if not kept:
            kept.append(function(*args, **kwargs))
        return kept[0]
    return wrapper
`),
    D(B('رد خدمة الطقس نص JSON لا تثق به. اكتب `read_weather(text) -> tuple[str, float]` بـ `match`: المدينة نص غير فارغ، والحرارة `int` أو `float` (وليست `bool`). وكل شكل آخر يرفع `ValueError` فيه كلمة `city` أو `temp` حسب ما ينقص، أو `object` إن لم يكن قاموساً.', 'The answer of a weather service is a JSON text that you do not trust. Write `read_weather(text) -> tuple[str, float]` with a `match`: the city is a text that is not empty, and the temperature is an `int` or a `float` (and not a `bool`). Every other shape raises a `ValueError` with the word `city` or `temp`, depending on what is wrong, or `object` if it is no dictionary.'),
      `import json

def read_weather(text):
    data = json.loads(text)
    return data["city"], data["temp"]
`,
      { test: `assert read_weather('{"city": "Abha", "temp": 18.5}') == ("Abha", 18.5)
city, temp = read_weather('{"city": "Riyadh", "temp": 41, "wind": 3}')
assert (city, temp) == ("Riyadh", 41) and isinstance(temp, float), "always a float"
assert read_weather('{"city": "Tabuk", "temp": 0}')[1] == 0, "zero is a temperature"
for text, word in (('{"temp": 5}', "city"), ('{"city": "", "temp": 5}', "city"), ('{"city": 5, "temp": 5}', "city"), ('{"city": "Abha"}', "temp"), ('{"city": "Abha", "temp": "5"}', "temp"), ('{"city": "Abha", "temp": true}', "temp"), ('{"city": "Abha", "temp": null}', "temp"), ("[1]", "object"), ("null", "object")):
    try:
        read_weather(text)
    except ValueError as error:
        assert word in str(error), f"{text}: the message must say {word}: {error}"
    else:
        assert False, f"must be refused: {text}"` },
      [B('`case {"city": str(city), "temp": int(temp) | float(temp)} if city and not isinstance(temp, bool):`', '`case {"city": str(city), "temp": int(temp) | float(temp)} if city and not isinstance(temp, bool):`'), B('ثم `case {"city": str(city)} if city:` للحرارة، و`case dict():` للمدينة، و`case _:` للباقي.', 'Then `case {"city": str(city)} if city:` for the temperature, `case dict():` for the city, and `case _:` for the rest.')],
      `import json

def read_weather(text: str) -> tuple[str, float]:
    data: object = json.loads(text)
    match data:
        case {"city": str(city), "temp": int(temp) | float(temp)} if city and not isinstance(temp, bool):
            return city, float(temp)
        case {"city": str(city)} if city:
            raise ValueError("temp must be a number")
        case dict():
            raise ValueError("city must be a text that is not empty")
        case _:
            raise ValueError("the answer must be a JSON object")
`),
    D(B('اكتب `notify_all(senders, to, text)` لقائمة فيها كائنات عندها `send(to, text)` **ودوال** عادية `f(to, text)` معاً. اعمل مع الاثنين، وأعد عدد من أعاد `True`. وشيء ليس هذا ولا ذاك يرفع `TypeError` **قبل** إرسال أي رسالة.', 'Write `notify_all(senders, to, text)` for a list that has objects with a `send(to, text)` **and** plain functions `f(to, text)` in it. Work with both, and return how many returned `True`. Something that is neither raises a `TypeError` **before** any message is sent.'),
      `def notify_all(senders, to, text):
    count = 0
    for sender in senders:
        if sender.send(to, text):
            count += 1
    return count
`,
      { test: `sent = []
class Mail:
    def send(self, to, text):
        sent.append(("mail", to, text))
        return True
def sms(to, text):
    sent.append(("sms", to, text))
    return len(text) < 10
class Both:
    def send(self, to, text):
        sent.append(("both", to, text))
        return True
    def __call__(self):
        raise AssertionError("it has a send: use that")
assert notify_all([Mail(), sms, Both()], "Sara", "hi") == 3
assert [s[0] for s in sent] == ["mail", "sms", "both"]
assert notify_all([sms, sms], "Sara", "a very long text") == 0
assert notify_all([], "x", "y") == 0
sent.clear()
for wrong in (5, None, "mail"):
    try:
        notify_all([Mail(), wrong], "Sara", "hi")
    except TypeError:
        pass
    else:
        assert False, f"must be refused: {wrong!r}"
assert sent == [], "check all of them first, and then send"` },
      [B('حوّل كل واحد إلى دالة أولاً: `send = getattr(sender, "send", sender)`.', 'Turn each into a function first: `send = getattr(sender, "send", sender)`.'), B('`if not callable(send): raise TypeError(...)`. وحين تكتمل القائمة، أرسل.', '`if not callable(send): raise TypeError(...)`. Send once the list is complete.')],
      `def notify_all(senders, to, text):
    calls = []
    for sender in senders:
        send = getattr(sender, "send", sender)
        if not callable(send):
            raise TypeError(f"neither a sender nor a function: {sender!r}")
        calls.append(send)
    return sum(1 for send in calls if send(to, text))
`),
    D(B('البديل في الاختبار يكذب: يقبل كل شيء. اكتب `check_store(make)` تفحص أي مخزن: `put(key, value)` ثم `get(key)` تعيد القيمة، و`get` لمفتاح غير موجود ترفع `KeyError`، و`put` ثانية تستبدل، ومخزنان مصنوعان لا يتشاركان. ترفع `AssertionError` لمن يخالف، ثم أصلح `FakeStore`.', 'The stand-in in the test does not tell the truth: it accepts everything. Write `check_store(make)`, which checks any store: a `put(key, value)` and then a `get(key)` returns the value, a `get` of a key that is not there raises a `KeyError`, a second `put` replaces, and two stores that were made share nothing. It raises an `AssertionError` for one that breaks this. Then repair `FakeStore`.'),
      `class FakeStore:
    kept = {}

    def put(self, key, value):
        self.kept[key] = value

    def get(self, key):
        return self.kept.get(key)

def check_store(make):
    store = make()
    store.put("a", 1)
    assert store.get("a") == 1
`,
      { test: `check_store(FakeStore)
class Good:
    def __init__(self): self.d = {}
    def put(self, k, v): self.d[k] = v
    def get(self, k): return self.d[k]
class Shares(Good):
    d = {}
    def __init__(self): pass
class Silent(Good):
    def get(self, k): return self.d.get(k)
class First(Good):
    def put(self, k, v): self.d.setdefault(k, v)
class Same(Good):
    def get(self, k):
        self.d[k]
        return 1
check_store(Good)
for wrong in (Shares, Silent, First, Same):
    try:
        check_store(wrong)
    except AssertionError:
        pass
    else:
        assert False, f"check_store lets {wrong.__name__} pass"` },
      [B('اصنع مخزنين: ضع في الأول، واسأل الثاني عن المفتاح نفسه: يجب أن يرفع `KeyError`.', 'Make two stores: put into the first, and ask the second for the same key. It has to raise a `KeyError`.'), B('للخطأ المنتظر: `try: store.get("none")` ثم `except KeyError: pass` ثم `else: raise AssertionError(...)`.', 'For an expected error: `try: store.get("none")`, then `except KeyError: pass`, and then `else: raise AssertionError(...)`.')],
      `class FakeStore:
    def __init__(self):
        self.kept = {}

    def put(self, key, value):
        self.kept[key] = value

    def get(self, key):
        return self.kept[key]

def must_miss(store, key):
    try:
        store.get(key)
    except KeyError:
        return
    raise AssertionError(f"get({key!r}) must raise a KeyError")

def check_store(make):
    store, other = make(), make()
    must_miss(store, "a")
    store.put("a", 10)
    store.put("b", 20)
    assert (store.get("a"), store.get("b")) == (10, 20)
    store.put("a", 30)
    assert store.get("a") == 30, "a second put replaces"
    must_miss(other, "a")
`)
  ],
  code: [
    C(B('قالب جاهز: مزخرف بإعدادات، بأنواع كاملة', 'A ready template: a decorator with settings, and full types'), `import time
from collections.abc import Callable
from functools import wraps

def slow_warning[**P, R](seconds: float, tell: Callable[[str], object] = print) -> Callable[[Callable[P, R]], Callable[P, R]]:
    def decorate(function: Callable[P, R]) -> Callable[P, R]:
        @wraps(function)
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
            start = time.perf_counter()
            try:
                return function(*args, **kwargs)
            finally:
                took = time.perf_counter() - start
                if took >= seconds:
                    tell(f"{function.__name__} took {took:.1f} s")
        return wrapper
    return decorate

@slow_warning(0)
def add(a: int, b: int) -> int:
    return a + b

print(add(2, 3))`),
    C(B('قالب جاهز: خطوة الفاحص في GitHub Actions', 'A ready template: the step of the checker in GitHub Actions'), `# .github/workflows/checks.yml, before the step of the tests
      - run: python -m pip install pyright==1.1.414
      - run: pyright`, { show: 1 })
  ],
  words: [
    W('structural typing', 'نوع بالشكل: يكفي أن تكون الدوال موجودة', 'Typing by shape: it is enough that the methods are there', 'A Protocol is structural typing: nobody inherits.'),
    W('runtime_checkable', 'علامة تسمح بسؤال isinstance عن اتفاق', 'A mark that allows isinstance for an agreement', 'With runtime_checkable only the names are checked.'),
    W('ParamSpec', 'قائمة متغيرات تُحمل كما هي', 'A list of parameters that is carried as it is', 'The ParamSpec keeps the parameters of the function.'),
    W('overload', 'أكثر من توقيع لدالة واحدة', 'More than one signature for one function', 'There is one overload for a text, and one for a list.'),
    W('Any', 'نوع يوقف الفحص', 'A type that turns the checking off', 'Do not let an Any out of this module.'),
    W('to spread', 'انتشر', 'To reach more and more places', 'One Any spreads through six files.')
  ],
  read: [
    R('typing: Protocol', 'https://docs.python.org/3/library/typing.html#typing.Protocol', 'تعريف الاتفاق، وما يفحصه runtime_checkable وما لا يفحصه', 'What an agreement is, and what runtime_checkable does and does not check'),
    R('Pyright: mypy comparison', 'https://microsoft.github.io/pyright/#/mypy-comparison', 'الفروق بين الفاحصين، مكتوبة من أصحاب pyright', 'The differences between the two checkers, as written by the makers of pyright')
  ],
  challenge: B('اجعل `pyright` في وضع `strict` يمر بلا خطأ على قلب مشروعك من الأسبوع 25 (`linekit/`)، دون `Any` ودون `ignore`. أي دالة احتاجت إلى أكبر تغيير، ولماذا؟',
    'Let `pyright` in the mode `strict` pass without an error over the heart of your project of week 25 (`linekit/`), without an `Any` and without an `ignore`. Which function needed the largest change, and why?'),
  quiz: [
    Q(B('أين تكتب `Protocol` لإرسال الرسائل؟', 'Where do you write the `Protocol` for sending messages?'), [B('بجانب الكود الذي يستعمله', 'Next to the code that uses it'), B('داخل مكتبة البريد نفسها', 'Inside the mail library itself'), B('في كل صنف يرسل', 'In each class that sends'), B('في ملف الاختبارات فقط', 'Only in the file of the tests')], B('من يستعمل يعرف ما يحتاج إليه، فيبقى الاتفاق صغيراً، ولا يستورد القلب مكتبة.', 'The one who uses it knows what is needed. So the agreement stays small, and the heart imports no library.')),
    Q(B('`isinstance(x, Sender)` أعطت `True`، و`Sender` عليه `@runtime_checkable`. ما الذي تعرفه؟', '`isinstance(x, Sender)` gave `True`, and `Sender` is `@runtime_checkable`. What do you know?'), [B('فيه شيء اسمه `send`', 'It has something named `send`'), B('أن `send` تأخذ متغيرين', 'That `send` takes two parameters'), B('أنه يرث من `Sender`', 'That it inherits from `Sender`'), B('أن `send` تعيد `bool`', 'That `send` returns a `bool`')], B('يفحص الأسماء وحدها. المتغيرات والأنواع عمل الفاحص والاختبار.', 'It checks only the names. The parameters and the types are the work of the checker and of the tests.'), 'from typing import Protocol, runtime_checkable\n@runtime_checkable\nclass S(Protocol):\n    def send(self, to, text): ...\nclass X: send = 5\nprint("It has something named send" if isinstance(X(), S) else "no")'),
    Q(B('مزخرف مكتوب `def log(f: Callable) -> Callable`. ما أثره؟', 'A decorator is written as `def log(f: Callable) -> Callable`. What does that do?'), [B('تضيع أنواع كل دالة تحته', 'Each function under it loses its types'), B('يتوقف عن العمل مع `async`', 'It no longer works with `async`'), B('يصير البرنامج أبطأ', 'The program becomes slower'), B('يضيع اسم الدالة في السجل', 'The name of the function is lost in the log')], B('يعمل كل شيء عند التشغيل، والفاحص لا يرى المتغيرات ولا الناتج. اكتب [**P, R].', 'All of it works while the program runs, but the checker sees neither the parameters nor the result. Write [**P, R].')),
    Q(B('ما الفرق بين `raw: Any` و`raw: object`؟', 'How does `raw: Any` differ from `raw: object`?'), [B('`object` تجبرك على الفحص', '`object` makes you check first'), B('`object` تقبل الكائنات فقط', '`object` takes only objects of classes'), B('`Any` أسرع عند التشغيل', '`Any` is faster while it runs'), B('لا فرق، والاسم أقدم', 'None; it is an older name')], B('كلاهما يقبل كل شيء. مع object لا تستعمله حتى تعرف نوعه، ومع Any لا فحص بعدها.', 'Both take everything. With object you cannot use it until you know the type, and with Any there is no check from there on.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nfrom typing import cast\n\nprint(cast(int, "5") * 2)\n```', 'What does this print?\n\n```\nfrom typing import cast\n\nprint(cast(int, "5") * 2)\n```'), ['`55`', '`10`', '`5`', '`TypeError`'], B('cast لا تحوّل شيئاً: تعيد النص نفسه. وللتحويل: int("5").', 'A cast converts nothing: it returns the same text. To convert, write int("5").'), 'from typing import cast\nprint(cast(int, "5") * 2)'),
    Q(B('صنف `frozen` فيه `name` يُرفض لاتفاق فيه `name: str`. لماذا؟', 'A `frozen` class with a `name` is refused for an agreement with `name: str`. Why?'), [B('الاتفاق يعني أنه يُكتب أيضاً', 'The agreement means that it can be written too'), B('لأنه لا يرث من الاتفاق', 'Because it does not inherit from it'), B('لأن `frozen` لا يعمل مع الأنواع', 'Because `frozen` does not work with types'), B('لأن الحقول ممنوعة في الاتفاق', 'Because fields are not allowed in agreements')], B('اكتبه `@property` في الاتفاق، فيعني القراءة فقط، ويُقبل الثابت.', 'Write it as a `@property` in the agreement. That means reading only, and a frozen one is accepted.')),
    T(B('أكمل نوع الغلاف في مزخرف `[**P, R]`: ‏`def wrapper(*args: P.args, **kwargs: P.____) -> R:`', 'Complete the types of the wrapper in a `[**P, R]` decorator: `def wrapper(*args: P.args, **kwargs: P.____) -> R:`'), ['kwargs', 'P.kwargs'], B('الاثنان معاً دائماً: المتغيرات بالمكان، والمتغيرات بالاسم.', 'Both, always together: the arguments by place, and those by name.')),
    T(B('أي دالة خاصة تكتبها في `Protocol` لتصف دالة تُنادى بأسماء متغيراتها؟', 'Which special method do you write in a `Protocol` to describe a function that is called with the names of its parameters?'), ['__call__', '__call__()', 'call'], B('Callable[[int], str] لا يستطيع أن يذكر الأسماء ولا القيم الافتراضية.', 'A Callable[[int], str] cannot mention names or default values.')),
    O(B('رتّب ما تفعله مع رد JSON من خدمة لا تثق بها.', 'Put in order what you do with a JSON answer from a service that you do not trust.'), [B('`raw: object = json.loads(text)`', '`raw: object = json.loads(text)`'), B('`match` على الشكل المطلوب', 'A `match` on the shape that you want'), B('خطأ واضح لغيره', 'A clear error for anything else'), B('كائن من أنواعك', 'An object of your own types'), B('بقية البرنامج', 'The rest of the program')], B('وبعد هذا الباب لا يوجد Any ولا قاموس مجهول. وغداً يوم كامل عن هذا الباب.', 'Behind this door there is no Any, and no unknown dictionary. Tomorrow is a whole day about this door.'))
  ]
};
