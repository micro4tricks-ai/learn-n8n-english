// Python week 26, day 3 — types that follow the value: generic functions and classes, bounds, list or Sequence, Literal and NewType, narrowing and assert_never, Self, and where to stop.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page; what the checker says is copied from pyright 1.1.414.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أنواع تتبع القيمة', 'Types that follow the value'),
  goal: B('تكتب دوال وأصنافاً تعمل مع أي نوع ولا تنساه، وتجعل فاحص الأنواع يخبرك بكل مكان نسيت فيه حالة جديدة.',
    'You write functions and classes that work with any type and do not forget it, and let the type checker tell you each place where you forgot a new state.'),
  learn: [
    L(B('نوع لا يُنسى: `[T]`', 'A type that is not forgotten: `[T]`'),
      B('دالة تعيد أول عنصر من أي قائمة. ما نوع ما تعيده؟ جرّب ثلاث كتابات، واسأل الفاحص بـ `reveal_type`:\n\n| الكتابة | ما يعرفه عن `first(["tea"])` | النتيجة |\n|---|---|---|\n| `list[Any]` ← `Any` | لا شيء | `.uper()` تمر بلا تحذير |\n| `Sequence[object]` ← `object` | إنه شيء ما | لا يسمح حتى بـ `.upper()` |\n| `Sequence[T]` ← `T` | `str` | يمسك `.uper()` |\n\nالثالثة تقول: **ما يدخل يخرج**. و`T` اسم لنوع لا تعرفه أنت، ويعرفه من ينادي:\n\n```\ndef first[T](items: Sequence[T]) -> T:\n    return items[0]\n```\n\nوهذا ما قاله الفاحص عن الخطأ الإملائي:\n\n```\nerror: Cannot access attribute "uper" for class "str"\n```\n\n**وإن كنت تحتاج إلى شيء من النوع؟** `longest` تنادي `len`، فليس كل نوع يصلح. اكتب الشرط بعد نقطتين: `[T: Sized]`. ومعه يرفض الفاحص `longest([3, 5])`، لأن العدد لا طول له.\n\n**متى تحتاج إلى `T`؟** حين يظهر النوع نفسه **في مكانين على الأقل**: في الداخل والخارج، أو في متغيرين. فإن ظهر مرة واحدة فلا حاجة إليه: `object` تكفي.\n\nهذه الكتابة من بايثون 3.12. وفي الكود الأقدم تراها هكذا: `T = TypeVar("T")` في أعلى الملف.\n\n**أي فاحص؟** كتبنا رسائل هذا اليوم من `pyright`، وهو الذي في داخل VS Code (إضافة Pylance مبنية عليه). وفي الأسبوع 22 استعملت `mypy`. الاثنان يفهمان الكتابة نفسها، والكلمات في الرسائل تختلف. فريق واحد يتفق على واحد.',
        'A function returns the first item of any list. What is the type of what it returns? Try three ways to write it, and ask the checker with `reveal_type`:\n\n| Written as | What it knows about `first(["tea"])` | So |\n|---|---|---|\n| `list[Any]` to `Any` | nothing | `.uper()` passes without a warning |\n| `Sequence[object]` to `object` | that it is something | it does not even allow `.upper()` |\n| `Sequence[T]` to `T` | `str` | it catches `.uper()` |\n\nThe third one says: **what goes in comes out**. The `T` is a name for a type that you do not know, and that the caller knows:\n\n```\ndef first[T](items: Sequence[T]) -> T:\n    return items[0]\n```\n\nThis is what the checker said about the spelling mistake:\n\n```\nerror: Cannot access attribute "uper" for class "str"\n```\n\n**And if you need something from the type?** `longest` calls `len`, so not every type will do. Write the condition after a colon: `[T: Sized]`. With it the checker refuses `longest([3, 5])`, since a number has no length.\n\n**When do you need a `T`?** When the same type shows **in at least two places**: on the way in and on the way out, or in two parameters. If it shows only once you do not need it, and `object` is enough.\n\nThis form is there from Python 3.12 on. In older code you see it as `T = TypeVar("T")` at the top of the file.\n\n**Which checker?** The messages of today are from `pyright`, which is the one inside VS Code (its extension Pylance is built on it). In week 22 you used `mypy`. Both understand the same way of writing, and the words of their messages differ. A team agrees on one.'),
      `from collections.abc import Callable, Iterable, Sequence, Sized

def first[T](items: Sequence[T]) -> T:
    return items[0]

def longest[T: Sized](items: Iterable[T]) -> T:
    return max(items, key=len)

def group_by[T, K](rows: Iterable[T], key: Callable[[T], K]) -> dict[K, list[T]]:
    groups: dict[K, list[T]] = {}
    for row in rows:
        groups.setdefault(key(row), []).append(row)
    return groups

print(first(["tea", "rice"]).upper(), first([3, 5]) + 1)
print(longest(["tea", "basmati rice"]), longest([(1, 2), (1, 2, 3)]))
print(group_by(["tea", "rice", "tuna", "oil"], len))

try:
    longest([3, 5])                            # the checker says so before you run it
except TypeError as error:
    print("TypeError:", error)`,
      B('كتبت `Any` لأن النوع «معقد». توقف الفاحص عند هذه الدالة، ولم يعد يرى شيئاً في الملفات الستة التي تستعمل ناتجها.', 'You wrote `Any`, because the type was “complicated”. The checker stopped at this function, and saw nothing any more in the six files that use what it returns.'), { run: 1 }),
    L(B('صنف يحمل نوعاً', 'A class that carries a type'),
      B('صفحة من طلبات، وصفحة من عملاء. الشكل واحد، والمحتوى مختلف:\n\n```\n@dataclass(frozen=True)\nclass Page[T]:\n    items: tuple[T, ...]\n    next: str | None = None\n```\n\nفتكتب `Page[Order]` في متغير أو ناتج، ويعرف الفاحص أن `page.items[0]` طلب. وعند الصنع يستنتج وحده: `Page(("a", "b"))` نوعها `Page[str]`.\n\nوتستعمله منذ زمن: `list[str]` و`dict[str, int]` أصناف من هذا الشكل.\n\n**سؤال يحيّر الجميع: لماذا لا تصلح `list[int]` مكان `list[float]`؟**\n\n```\ndef add_vat(prices: list[float]) -> list[float]: ...\nwhole: list[int] = [10, 20]\nadd_vat(whole)\n\nerror: "list[int]" is not assignable to "list[float]"\n  Consider switching from "list" to "Sequence" which is covariant\n```\n\nلأن الدالة قد **تضيف** 2.5 إلى قائمتك التي تقول إنها أعداد صحيحة. أما `Sequence` فلا إضافة فيها، فلا خطر، ويقبلها الفاحص.\n\nفالعلاج ليس في من ينادي، بل في الدالة: **اطلب `Sequence` أو `Iterable` ما دمت لا تغيّر القائمة.** قاعدة الأسبوع 22 نفسها، وهذا سببها.\n\n**ولا يفحص بايثون هذا عند التشغيل**: `Page[int](("a",))` تعمل بلا خطأ. الأنواع لمن يقرأ وللفاحص.',
        'A page of orders, and a page of customers. The shape is the same, and what is in it differs:\n\n```\n@dataclass(frozen=True)\nclass Page[T]:\n    items: tuple[T, ...]\n    next: str | None = None\n```\n\nSo you write `Page[Order]` for a parameter or a result, and the checker knows that `page.items[0]` is an order. When you make one, it works that out by itself: `Page(("a", "b"))` is a `Page[str]`.\n\nYou have used such classes for a long time: `list[str]` and `dict[str, int]` have this shape.\n\n**A question that puzzles everybody: why is a `list[int]` not good enough for a `list[float]`?**\n\n```\ndef add_vat(prices: list[float]) -> list[float]: ...\nwhole: list[int] = [10, 20]\nadd_vat(whole)\n\nerror: "list[int]" is not assignable to "list[float]"\n  Consider switching from "list" to "Sequence" which is covariant\n```\n\nBecause the function might **add** a 2.5 to your list, which says that it holds whole numbers. A `Sequence` has no way to add, so there is no danger, and the checker takes it.\n\nSo the cure is not with the caller, but in the function: **ask for a `Sequence` or an `Iterable` as long as you do not change the list.** It is the rule of week 22, and this is the reason for it.\n\n**Python does not check this while it runs**: `Page[int](("a",))` works without an error. Types are for the reader and for the checker.'),
      `from collections.abc import Callable
from dataclasses import dataclass

@dataclass(frozen=True)
class Page[T]:
    items: tuple[T, ...]
    next: str | None = None

    def map[U](self, change: Callable[[T], U]) -> "Page[U]":
        return Page(tuple(change(item) for item in self.items), self.next)

class Cache[K, V]:
    def __init__(self, size: int) -> None:
        self.size = size
        self.kept: dict[K, V] = {}

    def get(self, key: K, make: Callable[[K], V]) -> V:
        if key not in self.kept:
            if len(self.kept) == self.size:
                del self.kept[next(iter(self.kept))]       # the oldest one goes
            self.kept[key] = make(key)
        return self.kept[key]

names = Page(("Sara", "Omar"), next="p2")      # Page[str]
lengths = names.map(len)                       # Page[int]
print(names)
print(lengths, sum(lengths.items))

squares: Cache[int, int] = Cache(size=2)
print([squares.get(n, lambda n: n * n) for n in (2, 3, 4)], squares.kept)
print(Page[int](("not a number",)))            # nobody checks this while it runs`,
      B('الفاحص رفض `list[int]`، فكتبت `list[Any]` «ليسكت». الحل كان كلمة واحدة: `Sequence[float]`.', 'The checker refused a `list[int]`, and you wrote `list[Any]` “to keep it quiet”. One word was the answer: `Sequence[float]`.'), { run: 1 }),
    L(B('أشياء متشابهة ليست شيئاً واحداً: `Literal` و`NewType`', 'Things that look alike and are not the same: `Literal` and `NewType`'),
      B('**`Literal`: نص، لكن من قائمة مغلقة.**\n\n```\ntype Method = Literal["cash", "card"]\ndef fee(method: Method) -> int: ...\n```\n\n`fee("crad")` خطأ قبل التشغيل، والمحرر يكمل لك القيمتين. والفرق عن `StrEnum`: القيم نصوص عادية، فلا تحتاج إلى استيراد شيء. اختر `StrEnum` حين تدور على القيم أو تكون لها دوال، و`Literal` لخيار صغير في دالة.\n\nونص قادم من الخارج **ليس** `Method`، ولو كان صحيحاً:\n\n```\nfee(input())\nerror: Type "str" is not assignable to type "Method"\n```\n\nوالفاحص على حق: لا أحد فحصه بعد.\n\n**`NewType`: رقمان لا يتبادلان المكان.**\n\n```\nCustomerId = NewType("CustomerId", int)\nOrderId = NewType("OrderId", int)\ndef cancel(order: OrderId) -> None: ...\n\ncancel(customer)\nerror: "CustomerId" is not assignable to "OrderId"\n```\n\nعند التشغيل هو `int` عادي بلا أي كلفة. ولا يفحص شيئاً: `OrderId(-5)` تمر.\n\n| تريد | استعمل |\n|---|---|\n| قيمة من قائمة قصيرة | `Literal` |\n| ألا يختلط رقمان | `NewType` |\n| فحصاً وعمليات | `dataclass` من أمس |\n\nوأكثر مكان ينفع فيه `NewType`: دالة تأخذ رقمين أو ثلاثة من النوع نفسه، مثل `move(order, customer, branch)`.',
        '**`Literal`: a text, but one from a closed list.**\n\n```\ntype Method = Literal["cash", "card"]\ndef fee(method: Method) -> int: ...\n```\n\n`fee("crad")` is an error before you run it, and the editor offers you the two values. The difference from a `StrEnum`: the values are ordinary texts, so nothing has to be imported. Take a `StrEnum` when you loop over the values or they have methods, and a `Literal` for a small choice in one function.\n\nA text from outside is **not** a `Method`, even if it is right:\n\n```\nfee(input())\nerror: Type "str" is not assignable to type "Method"\n```\n\nThe checker is right: nobody has checked it yet.\n\n**`NewType`: two numbers that cannot change places.**\n\n```\nCustomerId = NewType("CustomerId", int)\nOrderId = NewType("OrderId", int)\ndef cancel(order: OrderId) -> None: ...\n\ncancel(customer)\nerror: "CustomerId" is not assignable to "OrderId"\n```\n\nWhile the program runs it is an ordinary `int`, and costs nothing. It checks nothing either: `OrderId(-5)` passes.\n\n| You want | Use |\n|---|---|\n| a value from a short list | `Literal` |\n| two numbers that do not get mixed up | `NewType` |\n| a check, and actions | the `dataclass` of yesterday |\n\n`NewType` helps most where a function takes two or three numbers of the same type, such as `move(order, customer, branch)`.'),
      `from typing import Literal, NewType, get_args

type Method = Literal["cash", "card"]
METHODS: tuple[Method, ...] = get_args(Method.__value__)

def fee(method: Method) -> int:
    return 0 if method == "cash" else 1

def read_method(text: str) -> Method:
    """The door: from any text to one that is known."""
    for method in METHODS:
        if text.strip().lower() == method:
            return method
    raise ValueError(f"{text!r} is not one of {', '.join(METHODS)}")

for typed in (" Card ", "crad"):
    try:
        print(repr(typed), "->", fee(read_method(typed)))
    except ValueError as error:
        print("refused:", error)

CustomerId = NewType("CustomerId", int)
OrderId = NewType("OrderId", int)

def cancel(order: OrderId) -> str:
    return f"order {order} is cancelled"

customer = CustomerId(7)
print(cancel(OrderId(41)), "|", type(customer).__name__)
print(cancel(customer), "<- it runs; only the checker sees the mistake")`,
      B('دالة `refund(12, 7)` أخذت رقم العميل مكان رقم الطلب. الرقمان موجودان في القاعدة، فلا خطأ: رُدّ مال طلب لشخص آخر.', 'A `refund(12, 7)` got the number of the customer in the place of the number of the order. Both numbers exist in the database, so there was no error: the money of somebody else’s order was given back.'), { run: 1 }),
    L(B('تضييق النوع، و`assert_never`', 'Narrowing the type, and `assert_never`'),
      B('أمس كتبت `type Order = Waiting | Sent | Lost`. الفاحص لا يسمح بـ `order.tracking` حتى تعرف أيها هو. وبعد `isinstance` أو `case Sent()` يعرف، في ذلك الفرع وحده.\n\n**والآن أهم ما في هذا اليوم.** أضفت حالة جديدة، `Lost`. أين يجب أن يتغير الكود؟ في كل `match` على الطلب، في عشرة ملفات. من يخبرك؟\n\n```\ndef message(order: Order) -> str:\n    match order:\n        case Waiting(): return ...\n        case Sent(): return ...\n        case _: assert_never(order)\n```\n\n```\nerror: Argument of type "Lost" cannot be assigned to parameter "arg" of type "Never"\n```\n\nالمعنى: «المفروض ألا يصل إلى هنا شيء، و`Lost` يصل». فيظهر خطأ **في كل مكان نسيت فيه الحالة الجديدة**، قبل أن تشغّل سطراً. وإن وصل شيء عند التشغيل رفعت `AssertionError`.\n\nوإن كتبت `case _: return ""` بدلاً منها، سكت الفاحص، ووصلت رسالة فارغة إلى العميل.\n\n**وفحص خاص بك:** دالة تعيد `bool` لا يفهمها الفاحص. اكتب `TypeIs`:\n\n```\ndef is_method(text: str) -> TypeIs[Method]:\n    return text in ("cash", "card")\n\nif is_method(typed):\n    fee(typed)        # صار Method\n```\n\nوهو **وعد منك**: الفاحص يصدقك ولا يراجع ما في الداخل. و`TypeIs` في بايثون من 3.13.',
        'Yesterday you wrote `type Order = Waiting | Sent | Lost`. The checker does not allow `order.tracking` until you know which one it is. After an `isinstance` or a `case Sent()` it knows, in that branch alone.\n\n**And now the most important thing of today.** You added a new state, `Lost`. Where does the code have to change? In each `match` on an order, in ten files. Who tells you?\n\n```\ndef message(order: Order) -> str:\n    match order:\n        case Waiting(): return ...\n        case Sent(): return ...\n        case _: assert_never(order)\n```\n\n```\nerror: Argument of type "Lost" cannot be assigned to parameter "arg" of type "Never"\n```\n\nThat means: “nothing should get here, and a `Lost` does”. So an error shows **in each place where you forgot the new state**, before you run a line. If something gets there while the program runs, it raises an `AssertionError`.\n\nIf you write `case _: return ""` in its place, the checker is quiet, and an empty message goes to the customer.\n\n**A check of your own:** the checker does not understand a function that returns a `bool`. Write a `TypeIs`:\n\n```\ndef is_method(text: str) -> TypeIs[Method]:\n    return text in ("cash", "card")\n\nif is_method(typed):\n    fee(typed)        # now it is a Method\n```\n\nIt is **a promise of yours**: the checker believes you, and does not look at what is inside. `TypeIs` is in Python from 3.13 on.'),
      `from dataclasses import dataclass
from typing import Literal, TypeIs, assert_never

@dataclass(frozen=True)
class Waiting:
    number: str

@dataclass(frozen=True)
class Sent:
    number: str
    tracking: str

@dataclass(frozen=True)
class Lost:                                    # the new state
    number: str

type Order = Waiting | Sent | Lost

def quiet(order: Order) -> str:
    match order:
        case Waiting():
            return "we are packing it"
        case Sent():
            return f"on its way, {order.tracking}"
        case _:
            return ""

def loud(order: Order) -> str:
    match order:
        case Waiting():
            return "we are packing it"
        case Sent():
            return f"on its way, {order.tracking}"
        case _:
            assert_never(order)                # the checker reports this line

print(loud(Sent("A-1", "SM-9")))
print("quiet:", repr(quiet(Lost("A-2"))))
try:
    loud(Lost("A-2"))
except AssertionError as error:
    print("loud: AssertionError:", str(error)[:40])

type Method = Literal["cash", "card"]

def is_method(text: str) -> TypeIs[Method]:
    return text in ("cash", "card")

print([text for text in ("cash", "crad", "card") if is_method(text)])`,
      B('أضفت الحالة `Lost` وعدّلت المكان الذي تعرفه. وفي ثلاثة أماكن أخرى كان `else: "delivered"`، فأُخبر عميل أن طلبه الضائع وصل.', 'You added the state `Lost`, and changed the place that you knew. Three other places had an `else: "delivered"`, and so a customer was told that their lost order had arrived.'), { run: 1 }),
    L(B('`Self`، واسم للنوع الطويل، ومتى تتوقف', '`Self`, a name for a long type, and when to stop'),
      B('**`Self`: «من نوعي أنا».** دالة تعيد `self` أو `cls(...)`. اكتبها `-> Self`، وإلا أعاد صنف ابن نوع أبيه:\n\n```\nclass Query:\n    def where(self, text: str) -> Self: ...\nclass Orders(Query):\n    def paid(self) -> Self: ...\n\nOrders().where("x").paid()     # الفاحص: Orders\n```\n\nلو كانت `-> "Query"` لقال إن `Query` لا `paid` فيها.\n\n**اسم للنوع الطويل:** `type Rows = list[dict[str, str | int]]`. وإن احتجت إلى الاسم فاسأل: هل يستحق هذا `dataclass`؟ غالباً نعم.\n\n**متى تتوقف؟** الأنواع أداة، وليست سباقاً. هذه علامات أنك زدت:\n\n- قضيت ساعة لترضي الفاحص في سطر يعمل. اكتب `# pyright: ignore[reportArgumentType]` (أو `# type: ignore[arg-type]` في mypy) مع السبب، وأكمل.\n- سطر التعريف أطول من الدالة.\n- `[T, K, V, P]` في دالة تُستعمل مرة.\n- سكربت من ثلاثين سطراً تشغله مرة.\n\n**وأين لا تبخل؟** المال، وما يستعمله غيرك، والحدود التي تدخل منها البيانات، والحالات.\n\nوما قاله الفاحص عن كود يعمل صحيح في أغلب الأحيان: هو حالة لم تفكر فيها. اقرأ قبل أن تُسكت.',
        '**`Self`: “of my own type”.** It is for a method that returns `self` or `cls(...)`. Write `-> Self`, or a child class gives back the type of its parent:\n\n```\nclass Query:\n    def where(self, text: str) -> Self: ...\nclass Orders(Query):\n    def paid(self) -> Self: ...\n\nOrders().where("x").paid()     # the checker: Orders\n```\n\nWith `-> "Query"` it would say that a `Query` has no `paid`.\n\n**A name for a long type:** `type Rows = list[dict[str, str | int]]`. And if you need the name, ask: does this deserve a `dataclass`? Mostly, yes.\n\n**When do you stop?** Types are a tool, and not a race. These are signs that you went too far:\n\n- You spent an hour on pleasing the checker about a line that works. Write `# pyright: ignore[reportArgumentType]` (or `# type: ignore[arg-type]` for mypy) with the reason, and go on.\n- The line of the definition is longer than the function.\n- `[T, K, V, P]` on a function that is used once.\n- A script of thirty lines that you run once.\n\n**And where do you not save on them?** Money, what others use, the borders where data come in, and states.\n\nWhat the checker says about code that works is mostly right: it is a case that you did not think of. Read before you silence it.'),
      `from typing import Self

class Query:
    def __init__(self) -> None:
        self.parts: list[str] = []

    def where(self, text: str) -> Self:
        self.parts.append(text)
        return self

    def __str__(self) -> str:
        return " AND ".join(self.parts) or "everything"

class Orders(Query):
    def paid(self) -> Self:
        return self.where("paid = 1")

print(Orders().where("total > 100").paid())    # where() gives back an Orders, so paid() is there
print(Query())

type Rows = list[dict[str, str | int]]

def total(rows: Rows) -> int:
    return sum(int(row["total"]) for row in rows)

print(total([{"name": "Sara", "total": 40}, {"name": "Omar", "total": "25"}]))
print(Rows, "=", Rows.__value__)`,
      B('أسكتَّ 60 تحذيراً بـ `# type: ignore` بلا قراءة، لتصل إلى «صفر أخطاء». ثلاثة منها كانت `None` حقيقية توقف البرنامج كل شهر.', 'You silenced 60 warnings with a `# type: ignore`, without reading, to get to “zero errors”. Three of them were a real `None` that stops the program each month.'), { run: 1 })
  ],
  practice: [
    P('افتح ملفاً في VS Code، وضع `reveal_type(x)` بعد ثلاثة أسطر مختلفة. (أو `python -m pip install pyright` ثم `pyright file.py`.) هل يعرف ما تعرفه أنت؟', 'Open a file in VS Code, and put `reveal_type(x)` after three different lines. (Or `python -m pip install pyright`, and then `pyright file.py`.) Does it know what you know?', 'النوع مكتوب تحت السطر. وإن رأيت `Any` أو `Unknown` فهنا يتوقف الفحص.', 'The type is written at that line. Where you see `Any` or `Unknown`, the checking ends.'),
    P('اكتب `last[T](items, default)` بأنواعها، ثم نادِها بقائمة نصوص وبديل `None`. ما النوع الذي يعرفه الفاحص؟', 'Write `last[T](items, default)` with its types, and call it with a list of texts and the default `None`. Which type does the checker know?', '`str | None`، فيطلب منك أن تفحص قبل الاستعمال.', '`str | None`, and so it asks you to check before you use it.'),
    P('ابحث في مشاريعك عن دالة لها متغيران `int` متتاليان أو أكثر، وأعطها `NewType` أو أسماء إلزامية بنجمة.', 'Look in your projects for a function with two or more `int` parameters in a row. Give it a `NewType`, or names that must be written, with a star.', 'نداء مقلوب صار خطأ يُرى، لا نتيجة خاطئة.', 'A call the wrong way round is now an error that you see, and not a wrong result.'),
    P('ضع `assert_never` في كل `match` على حالاتك، ثم أضف حالة وهمية وشغّل الفاحص.', 'Put an `assert_never` into each `match` on your states. Then add a made-up state, and run the checker.', 'سطر خطأ لكل مكان يحتاج إلى قرار. هذه قائمة عملك.', 'One line of error for each place that needs a decision. This is your list of work.'),
    P('غيّر `list[...]` إلى `Sequence[...]` في متغيرات دوالك التي لا تغير القائمة. أي دالة اشتكى منها الفاحص؟', 'Turn `list[...]` into `Sequence[...]` in the parameters of your functions that do not change the list. About which one does the checker complain?', 'التي فيها `append` أو `sort`: كانت تغير قائمة غيرها، وأنت لا تعلم.', 'The one with an `append` or a `sort` in it: it was changing somebody else’s list, and you did not know.'),
    P('اكتب `Page[T]` من الدرس في مشروع الأسبوع 25 مكان القاموس `{"items", "next"}`.', 'In your project of week 25, put the `Page[T]` of the lesson in the place of the dictionary `{"items", "next"}`.', '`page.items` بدل `page["items"]`، والخطأ الإملائي يُمسك في المحرر.', '`page.items` in the place of `page["items"]`, and the editor catches a spelling mistake.')
  ],
  drills: [
    D(B('اكتب `index_by[T, K](rows, key)` بأنواعها: قاموس من المفتاح إلى الصف. مفتاح مكرر يرفع `ValueError` فيه المفتاح. الاختبار يفحص أيضاً أن الدالة لها نوعان عامان، وأن الناتج مكتوب.', 'Write `index_by[T, K](rows, key)` with its types: a dictionary from the key to the row. A key that comes twice raises a `ValueError` with the key in it. The test also checks that the function has two type parameters, and that the type of the result is written.'),
      `def index_by(rows, key):
    return {key(row): row for row in rows}
`,
      { test: `rows = [{"id": 1, "name": "Sara"}, {"id": 2, "name": "Omar"}]
assert index_by(rows, lambda r: r["id"]) == {1: rows[0], 2: rows[1]}
assert index_by(("tea", "rice"), len) == {3: "tea", 4: "rice"}
assert index_by([], len) == {}
try:
    index_by(["tea", "oil"], len)
except ValueError as error:
    assert "3" in str(error), "say which key"
else:
    assert False, "a repeat must not disappear in silence"
assert len(index_by.__type_params__) == 2, "def index_by[T, K](...)"
assert {"rows", "key", "return"} <= set(index_by.__annotations__), "write the types of both parameters and of the result"` },
      [B('`def index_by[T, K](rows: Iterable[T], key: Callable[[T], K]) -> dict[K, T]:`', '`def index_by[T, K](rows: Iterable[T], key: Callable[[T], K]) -> dict[K, T]:`'), B('حلقة عادية: احسب المفتاح، وافحص هل هو في القاموس، ثم ضع الصف.', 'An ordinary loop: work out the key, check whether it is in the dictionary, and then put the row in.')],
      `from collections.abc import Callable, Iterable

def index_by[T, K](rows: Iterable[T], key: Callable[[T], K]) -> dict[K, T]:
    found: dict[K, T] = {}
    for row in rows:
        name = key(row)
        if name in found:
            raise ValueError(f"the key {name!r} comes twice")
        found[name] = row
    return found
`),
    D(B('اكتب نتيجة تقول «نجح» أو «فشل» بلا أخطاء مرفوعة: ‏`Ok[T](value)` و`Failed(reason)`، كلاهما `frozen`. ثم `attempt(work)`: تنادي الدالة، وتعيد `Ok` بالناتج، أو `Failed` برسالة `ValueError` فقط. ثم `split(results)`: قائمتان، القيم والأسباب.', 'Write a result that says “it worked” or “it failed” without raising: `Ok[T](value)` and `Failed(reason)`, both `frozen`. Then `attempt(work)`: it calls the function, and returns an `Ok` with the result, or a `Failed` with the message, for a `ValueError` only. Then `split(results)`: two lists, the values and the reasons.'),
      `from dataclasses import dataclass

@dataclass
class Ok:
    value: object

def attempt(work):
    return Ok(work())

def split(results):
    return [r.value for r in results], []
`,
      { test: `assert attempt(lambda: 5) == Ok(5)
bad = attempt(lambda: int("x"))
assert isinstance(bad, Failed) and "invalid literal" in bad.reason
assert attempt(lambda: None) == Ok(None), "None is a result too"
try:
    attempt(lambda: {}["price"])
except KeyError:
    pass
else:
    assert False, "a KeyError is a mistake in the code: let it out"
values, reasons = split([Ok(1), Failed("no"), Ok(0), Ok(None), Failed("late")])
assert values == [1, 0, None] and reasons == ["no", "late"]
assert len(Ok.__type_params__) == 1, "class Ok[T]"
assert hash(Ok(1)) == hash(Ok(1)), "frozen"` },
      [B('`class Ok[T]:` مع `value: T`. و`class Failed:` مع `reason: str`.', '`class Ok[T]:` with `value: T`. And `class Failed:` with `reason: str`.'), B('في `split` اسأل بـ `isinstance(r, Ok)`، لا بـ `if r.value`.', 'In `split` ask with `isinstance(r, Ok)`, and not with `if r.value`.')],
      `from collections.abc import Callable, Iterable
from dataclasses import dataclass

@dataclass(frozen=True)
class Ok[T]:
    value: T

@dataclass(frozen=True)
class Failed:
    reason: str

def attempt[T](work: Callable[[], T]) -> Ok[T] | Failed:
    try:
        return Ok(work())
    except ValueError as error:
        return Failed(str(error))

def split[T](results: Iterable[Ok[T] | Failed]) -> tuple[list[T], list[str]]:
    values: list[T] = []
    reasons: list[str] = []
    for result in results:
        if isinstance(result, Ok):
            values.append(result.value)
        else:
            reasons.append(result.reason)
    return values, reasons
`),
    D(B('`Size` نص من `"S"` أو `"M"` أو `"L"`. اكتب `read_size(text)`: تقبل حروفاً صغيرة ومسافات، وتعيد القيمة، وترفع `ValueError` فيه الخيارات الثلاثة. خذ الخيارات من النوع نفسه، ولا تكتبها مرة ثانية.', 'A `Size` is a text: `"S"`, `"M"` or `"L"`. Write `read_size(text)`: it takes small letters and spaces, returns the value, and raises a `ValueError` that names the three choices. Take the choices from the type itself, and do not write them a second time.'),
      `from typing import Literal, get_args

type Size = Literal["S", "M", "L"]

def read_size(text):
    return text.upper()
`,
      { test: `assert [read_size(t) for t in ("S", " m", "l ")] == ["S", "M", "L"]
for wrong in ("XL", "", "SM", "small"):
    try:
        read_size(wrong)
    except ValueError as error:
        assert all(size in str(error).replace(repr(wrong), "") for size in ("S", "M", "L")), f"name the choices: {error}"
    else:
        assert False, f"must be refused: {wrong!r}"
assert "return" in read_size.__annotations__, "write what it returns: -> Size"` },
      [B('`get_args(Size.__value__)` تعطي `("S", "M", "L")`. `__value__` لأن `Size` اسم صُنع بـ `type`.', '`get_args(Size.__value__)` gives `("S", "M", "L")`. The `__value__` is there because `Size` is a name made with `type`.')],
      `from typing import Literal, get_args

type Size = Literal["S", "M", "L"]

SIZES: tuple[Size, ...] = get_args(Size.__value__)

def read_size(text: str) -> Size:
    for size in SIZES:
        if text.strip().upper() == size:
            return size
    raise ValueError(f"{text!r} is not one of {', '.join(SIZES)}")
`),
    D(B('ظهرت حالة `Returned`، ونسيها الكود. أضف `Returned(number, reason)` واجعل `label(order)` تعطي `"A-3: came back (broken)"`، و`is_open(order)` صحيحة لـ `Waiting` و`Sent` فقط. وشيء غير معروف يرفع `AssertionError` في الاثنتين، ولا يمر بصمت.', 'There is a new state `Returned`, and the code forgot it. Add `Returned(number, reason)`, let `label(order)` give `"A-3: came back (broken)"`, and let `is_open(order)` be true only for `Waiting` and `Sent`. In both of them, something unknown raises an `AssertionError` and does not pass in silence.'),
      `from dataclasses import dataclass

@dataclass(frozen=True)
class Waiting:
    number: str

@dataclass(frozen=True)
class Sent:
    number: str
    tracking: str

@dataclass(frozen=True)
class Delivered:
    number: str

def label(order):
    match order:
        case Waiting():
            return f"{order.number}: waiting"
        case Sent():
            return f"{order.number}: sent ({order.tracking})"
        case _:
            return f"{order.number}: delivered"

def is_open(order):
    return not isinstance(order, Delivered)
`,
      { test: `assert label(Waiting("A-1")) == "A-1: waiting"
assert label(Sent("A-2", "SM-1")) == "A-2: sent (SM-1)"
assert label(Delivered("A-4")) == "A-4: delivered"
assert label(Returned("A-3", "broken")) == "A-3: came back (broken)"
assert [is_open(o) for o in (Waiting("1"), Sent("2", "x"), Delivered("3"), Returned("4", "x"))] == [True, True, False, False]
class Stolen:
    number = "A-9"
for ask in (label, is_open):
    try:
        ask(Stolen())
    except AssertionError:
        pass
    else:
        assert False, f"{ask.__name__} lets an unknown state pass"` },
      [B('`from typing import assert_never`، وفي آخر كل `match`: ‏`case _: assert_never(order)`.', '`from typing import assert_never`, and at the end of each `match`: `case _: assert_never(order)`.'), B('حالتان في سطر واحد: `case Waiting() | Sent(): return True`.', 'Two states on one line: `case Waiting() | Sent(): return True`.')],
      `from dataclasses import dataclass
from typing import assert_never

@dataclass(frozen=True)
class Waiting:
    number: str

@dataclass(frozen=True)
class Sent:
    number: str
    tracking: str

@dataclass(frozen=True)
class Delivered:
    number: str

@dataclass(frozen=True)
class Returned:
    number: str
    reason: str

type Order = Waiting | Sent | Delivered | Returned

def label(order: Order) -> str:
    match order:
        case Waiting():
            return f"{order.number}: waiting"
        case Sent():
            return f"{order.number}: sent ({order.tracking})"
        case Delivered():
            return f"{order.number}: delivered"
        case Returned():
            return f"{order.number}: came back ({order.reason})"
        case _:
            assert_never(order)

def is_open(order: Order) -> bool:
    match order:
        case Waiting() | Sent():
            return True
        case Delivered() | Returned():
            return False
        case _:
            assert_never(order)
`),
    D(B('اكتب `Stack[T]` عامة: `push(item)` تعيد الكومة نفسها فتتسلسل، و`pop()` للأخير، و`peek(default)` تنظر ولا تأخذ، و`len` تعمل. `pop` من كومة فارغة ترفع `IndexError("empty")`. ويعمل التسلسل مع صنف ابن أيضاً.', 'Write a generic `Stack[T]`: `push(item)` returns the stack itself, so calls can follow one another, `pop()` takes the last one, `peek(default)` looks and does not take, and `len` works. A `pop` from an empty stack raises `IndexError("empty")`. Calls in a row must work with a child class too.'),
      `class Stack:
    items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        return self.items.pop()
`,
      { test: `stack = Stack()
assert stack.push("a").push("b") is stack and len(stack) == 2
assert stack.peek(None) == "b" and len(stack) == 2
assert (stack.pop(), stack.pop()) == ("b", "a")
assert stack.peek("none") == "none"
try:
    stack.pop()
except IndexError as error:
    assert str(error) == "empty"
else:
    assert False, "a pop from an empty stack"
assert len(Stack()) == 0 and len(Stack().push(None)) == 1
one, two = Stack(), Stack()
one.push(1)
assert len(two) == 0, "each stack has a list of its own"
assert Stack().push(None).peek("x") is None, "None is an item too"
class Undo(Stack):
    def undo_all(self):
        while len(self):
            self.pop()
        return self
assert len(Undo().push(1).push(2).undo_all()) == 0
assert len(Stack.__type_params__) == 1, "class Stack[T]"` },
      [B('القائمة تُصنع في `__init__`: ‏`self.items: list[T] = []`.', 'The list is made in `__init__`: `self.items: list[T] = []`.'), B('`def push(self, item: T) -> Self:` وفي آخرها `return self`.', '`def push(self, item: T) -> Self:`, with a `return self` at the end.')],
      `from typing import Self

class Stack[T]:
    def __init__(self) -> None:
        self.items: list[T] = []

    def push(self, item: T) -> Self:
        self.items.append(item)
        return self

    def pop(self) -> T:
        if not self.items:
            raise IndexError("empty")
        return self.items.pop()

    def peek(self, default: T) -> T:
        return self.items[-1] if self.items else default

    def __len__(self) -> int:
        return len(self.items)
`)
  ],
  code: [
    C(B('قالب جاهز: نجاح أو فشل، دون رفع خطأ', 'A ready template: it worked or it failed, without raising'), `from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Ok[T]:
    value: T

@dataclass(frozen=True, slots=True)
class Failed:
    reason: str

type Result[T] = Ok[T] | Failed

def read_total(text: str) -> Result[int]:
    return Ok(int(text)) if text.strip().isdecimal() else Failed(f"not a number: {text!r}")

for text in ("40", "forty"):
    match read_total(text):
        case Ok(value):
            print("total", value)
        case Failed(reason):
            print("problem:", reason)`),
    C(B('قالب جاهز: إعدادات `pyright` لمشروع (`pyproject.toml`)', 'A ready template: the settings of `pyright` for a project (`pyproject.toml`)'), `[tool.pyright]
include = ["app", "tests"]
pythonVersion = "3.14"
typeCheckingMode = "standard"
strict = ["app/money.py", "app/orders.py"]     # the important files first
reportUnnecessaryTypeIgnoreComment = true`, { show: 1 })
  ],
  words: [
    W('generic', 'عام: يعمل مع أي نوع ويحفظه', 'Working with any type, and keeping it', 'Page is generic: Page[Order], Page[Customer].'),
    W('type parameter', 'اسم لنوع يحدده من ينادي', 'A name for a type that the caller decides', 'In def first[T], the T is a type parameter.'),
    W('upper bound', 'شرط على النوع العام', 'A condition on a type parameter', 'The upper bound Sized means: it must have a length.'),
    W('exhaustive', 'شامل لكل الحالات', 'Covering every case', 'With assert_never the match is exhaustive.'),
    W('NewType', 'اسم جديد لنوع قديم كي لا يختلطا', 'A new name for an old type, so that the two do not mix', 'OrderId is a NewType of int.'),
    W('interchangeable', 'يصلح أحدهما مكان الآخر', 'One can take the place of the other', 'Two ids are not interchangeable.')
  ],
  read: [
    R('typing: generics', 'https://docs.python.org/3/library/typing.html#generics', 'مرجع الأنواع العامة وشروطها', 'The reference for generic types and their conditions'),
    R('Typing docs: unreachable code and exhaustiveness', 'https://typing.python.org/en/latest/guides/unreachable.html', 'شرح assert_never بأمثلة، من صفحة أنواع بايثون الرسمية', 'The assert_never explained with examples, on the official pages about Python types')
  ],
  challenge: B('خذ أكثر ملف تخاف منه، وضعه في قائمة `strict` وحده. أصلح ما يقوله الفاحص دون `Any` ودون إسكات. كم خطأ حقيقياً وجدت؟',
    'Take the file that you fear most, and put it alone into the list `strict`. Repair what the checker says without an `Any`, and without silencing it. How many real mistakes did you find?'),
  quiz: [
    Q(B('`def pick[T](a: T, b: T) -> T`. ماذا تقول هذه الكتابة؟', '`def pick[T](a: T, b: T) -> T`. What does this say?'), [B('الناتج من نوع ما أدخلته', 'The result has the type of what went in'), B('الدالة تقبل النصوص فقط', 'The function takes nothing but texts'), B('النوع يُفحص عند التشغيل', 'The type is checked while it runs'), B('الناتج غير معروف دائماً', 'The type of the result is never known')], B('الفاحص يعرف T من النداء، ويحملها إلى الناتج. وعند التشغيل لا يفحص بايثون شيئاً.', 'The checker learns T from the call, and carries it to the result. Python checks nothing while it runs.')),
    Q(B('متى **لا** تحتاج الدالة إلى `[T]`؟', 'When does a function **not** need a `[T]`?'), [B('حين يظهر النوع مرة واحدة', 'When the type shows only once'), B('حين تعيد ما أخذته', 'When it returns what it took'), B('حين تأخذ متغيرين من النوع نفسه', 'When two parameters have the same type'), B('حين تعيد قائمة مما أخذته', 'When it returns a list of what it took')], B('T تربط مكانين. ومن دون مكان ثانٍ تكفي object أو نوع محدد.', 'A T ties two places together. Without a second place, object or a fixed type is enough.')),
    Q(B('الفاحص يرفض `list[int]` لدالة تطلب `list[float]`. ما العلاج الصحيح؟', 'The checker refuses a `list[int]` for a function that asks for a `list[float]`. What is the right cure?'), [B('تطلب الدالة `Sequence[float]`', 'The function asks for a `Sequence[float]`'), B('تكتب الدالة `list[Any]` مكانها', 'The function asks for a `list[Any]`'), B('تحوّل كل رقم قبل النداء', 'Convert each number before the call'), B('تضيف `# type: ignore`', 'Add a `# type: ignore`')], B('القائمة قابلة للإضافة، فقد تدخلها كسور. وSequence للقراءة فقط، فلا خطر.', 'A list can be added to, so fractions might get into it. A Sequence is only read, and so there is no danger.')),
    Q(B('أضفت حالة إلى `type Order = ...`. ماذا يحدث في `match` آخره `case _: assert_never(order)`؟', 'You add a state to `type Order = ...`. What happens in a `match` that ends with `case _: assert_never(order)`?'), [B('يبلغ الفاحص عن هذا السطر', 'The checker reports this line'), B('يبلغ عند أول تشغيل للبرنامج', 'It is reported at the first run'), B('تمر الحالة، وتعيد `None`', 'The state passes, and gives `None`'), B('لا شيء حتى تكتب اختباراً', 'Nothing, until you write a test')], B('تعرف قبل التشغيل كل مكان يحتاج إلى قرار. ولهذا هي أفضل من case _ تعيد شيئاً عاماً.', 'Before you run anything you know each place that needs a decision. This is why it is better than a case _ that returns something general.')),
    Q(B('`OrderId = NewType("OrderId", int)`. ماذا يطبع `print(type(OrderId(5)).__name__)`؟', '`OrderId = NewType("OrderId", int)`. What does `print(type(OrderId(5)).__name__)` print?'), ['`int`', '`OrderId`', '`NewType`', '`type`'], B('هو int عادي عند التشغيل. الفرق يراه الفاحص وحده.', 'It is an ordinary int while the program runs. Only the checker sees the difference.'), 'from typing import NewType\nOrderId = NewType("OrderId", int)\nprint(type(OrderId(5)).__name__)'),
    Q(B('دالة `is_paid(x) -> TypeIs[Paid]` فيها خطأ وتعيد `True` دائماً. ماذا يفعل الفاحص؟', 'A function `is_paid(x) -> TypeIs[Paid]` has a mistake, and always returns `True`. What does the checker do?'), [B('يصدقها، فالمسؤولية عليك', 'It believes it; the duty is yours'), B('يكتشف الخطأ من الجسم', 'It finds the mistake in the body of it'), B('يعاملها مثل أي `bool` عادية', 'It treats it like a `bool`'), B('يطلب اختباراً لها', 'It asks for a test of it')], B('TypeIs وعد لا فحص. لذلك اجعلها قصيرة، واختبرها.', 'A TypeIs is a promise, and not a check. So keep it short, and test it.')),
    T(B('أي نوع تكتبه لناتج دالة تعيد `self`، ليبقى صحيحاً في الأصناف التي ترثها؟', 'Which type do you write for a method that returns `self`, so that it stays right in the classes that inherit it?'), ['Self', 'typing.Self', '-> Self'], B('وتنفع أيضاً مع صانع `@classmethod` يعيد `cls(...)`.', 'It is also right for a maker, a `@classmethod` that returns `cls(...)`.')),
    T(B('أي دالة تكتبها في الملف مؤقتاً ليقول لك الفاحص ما يظنه عن `x`؟', 'Which function do you write into the file for a moment, so that the checker tells you what it thinks of `x`?'), ['reveal_type', 'reveal_type(x)', 'reveal_type()'], B('احذف السطر بعد القراءة. ومن بايثون 3.11 توجد في typing أيضاً، فتطبع النوع عند التشغيل.', 'Take the line out once you have read it. From Python 3.11 on there is one in typing too, which prints the type while the program runs.')),
    O(B('أضفت حالة `Lost`. رتّب عملك.', 'You add the state `Lost`. Put your work in order.'), [B('اكتب الصنف `Lost`', 'Write the class `Lost`'), B('أضفه إلى `type Order`', 'Add it to `type Order`'), B('شغّل الفاحص', 'Run the checker'), B('قرر في كل سطر يبلغ عنه', 'Decide at each line that it reports'), B('اكتب اختباراً للحالة', 'Write a test for the state')], B('الخطوة الثالثة تعطيك قائمة الأماكن كاملة، إن كان في كل match سطر assert_never.', 'The third step gives you the whole list of places, if each match has its assert_never.'))
  ]
};
