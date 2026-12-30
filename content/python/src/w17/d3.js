// Python week 17, day 3 — dataclasses and Enum: a class of data in three lines, defaults and checks, frozen and slots, to and from JSON, and values from a closed list.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`dataclass` و`Enum`', '`dataclass` and `Enum`'),
  goal: B('تكتب صنف بيانات في ثلاثة أسطر، وتمنع تغييره بعد صنعه، وتحوله إلى JSON وتعيده، وتجعل الحالة من قائمة مغلقة لا نصاً حراً.',
    'You write a class of data in three lines, keep it from changing after it is made, turn it into JSON and back, and make a status come from a closed list and not from any text.'),
  learn: [
    L(B('ثلاثة أسطر بدل خمسة عشر', 'Three lines in place of fifteen'),
      B('كتبت في يومين `__init__` و`__repr__` و`__eq__` مرات كثيرة، وكلها تكرر أسماء الصفات. بايثون تكتبها عنك:\n\n```\n@dataclass\nclass Product:\n    sku: str\n    price: Decimal\n    stock: int = 0\n```\n\nكل سطر **حقل**: اسم، ونوع، وقيمة افتراضية إن شئت. و`@dataclass` فوق الصنف تقرأ الحقول، وتصنع الدوال الثلاث. ثم تضيف دوالك و`@property` كالعادة.\n\n**النوع مكتوب ولا يُفحص.** `Product("P1", "abc")` تُقبل بلا خطأ، والسعر نص. النوع للقارئ وللمحرر ولأدوات الأسبوع 22. الفحص عليك، وهو الدرس التالي.\n\nوالحقول بلا قيمة افتراضية تأتي أولاً، كما في معاملات الدوال.\n\n**ومتى تستعملها؟** كلما كان الصنف أساسه بيانات: منتج، وعميل، وسطر فاتورة، ورد من خدمة. وهذا أغلب ما ستكتبه.',
        'In two days you wrote `__init__`, `__repr__` and `__eq__` many times, each repeating the names of the attributes. Python writes them for you:\n\n```\n@dataclass\nclass Product:\n    sku: str\n    price: Decimal\n    stock: int = 0\n```\n\nEach line is a **field**: a name, a type, and a default value if you like. The `@dataclass` above the class reads the fields and makes the three methods. Then you add your own methods and `@property` as usual.\n\n**The type is written and not checked.** `Product("P1", "abc")` is accepted with no error, and the price is a text. The type is for the reader, for the editor, and for the tools of week 22. The check is up to you, and is the next lesson.\n\nFields with no default come first, as with the parameters of a function.\n\n**When do you use it?** Whenever the class is mostly data: a product, a customer, a line of an invoice, a response of a service. That is most of what you will write.'),
      `from dataclasses import dataclass
from decimal import Decimal

@dataclass
class Product:
    sku: str
    price: Decimal
    stock: int = 0

    @property
    def value(self):
        return self.price * self.stock

pen = Product("P1", Decimal("12.50"), 40)
print(pen)
print(pen == Product("P1", Decimal("12.50"), 40), pen.value)
print(Product(sku="B7", price=Decimal(130)))
print(Product("X", "abc"))                    # the type is not checked
try:
    Product("P1")
except TypeError as e:
    print(e)`,
      B('نسيان النوع: `stock = 0` بلا `: int` صفة للصنف لا حقل. لا تظهر في `__init__` ولا في الطباعة.', 'Forgetting the type: `stock = 0` with no `: int` is an attribute of the class and not a field. It shows neither in `__init__` nor when you print.'), { run: 1 }),
    L(B('القيم الافتراضية، والفحص', 'Default values, and the check'),
      B('**قائمة افتراضية.** `tags: list = []` ترفع `ValueError` فوراً. منعتك بايثون من فخ أمس. اكتب `field(default_factory=list)`: تُنادى `list` لكل كائن جديد، فلكل واحد قائمته. وتصلح لأي دالة: `field(default_factory=datetime.now)`.\n\n**`__post_init__`** تُنادى بعد `__init__` التي كتبتها بايثون. وفيها ثلاثة أعمال:\n\n1. التحويل: `self.price = Decimal(self.price)`.\n2. الفحص: `raise ValueError`.\n3. قيمة تُحسب مرة عند الصنع.\n\n**`field` لها خيارات أخرى نافعة:**\n\n- `repr=False`: لا تظهر في الطباعة. لكلمات المرور والرموز.\n- `compare=False`: لا تدخل في المقارنة، مثل وقت القراءة.\n- `kw_only=True`: تُعطى باسمها فقط. وللصنف كله `@dataclass(kw_only=True)`، وتستحق حين تكثر الحقول المتشابهة: `Order(5, 3, 2)` لا يقرؤها أحد.',
        '**A list as a default.** `tags: list = []` raises a `ValueError` at once. Python has kept you from yesterday’s trap. Write `field(default_factory=list)`: `list` is called for each new object, so each has its own list. It works with any function: `field(default_factory=datetime.now)`.\n\n**`__post_init__`** is called after the `__init__` that Python wrote. It has three jobs:\n\n1. Turning values: `self.price = Decimal(self.price)`.\n2. The check: `raise ValueError`.\n3. A value that is worked out once, at the start.\n\n**`field` has other useful options:**\n\n- `repr=False`: it does not show when you print. It is for passwords and tokens.\n- `compare=False`: it does not take part in the comparison, such as the time of reading.\n- `kw_only=True`: it is given only by its name. For the whole class it is `@dataclass(kw_only=True)`, which is worth it when there are many fields that look alike: nobody can read `Order(5, 3, 2)`.'),
      `from dataclasses import dataclass, field
from decimal import Decimal

@dataclass
class Order:
    number: int
    customer: str
    total: Decimal
    tags: list[str] = field(default_factory=list)
    token: str = field(default="", repr=False)
    seen_at: str = field(default="", compare=False)

    def __post_init__(self):
        self.customer = self.customer.strip()
        self.total = Decimal(self.total)
        if not self.customer or self.total < 0:
            raise ValueError(f"order {self.number}: needs a customer and a total of zero or more")

a = Order(1, " Sara ", "130.00", token="secret-7", seen_at="10:00")
b = Order(1, "Sara", Decimal(130), token="secret-7", seen_at="11:30")
print(a, a == b)
a.tags.append("urgent")
print(b.tags)
try:
    Order(2, "Omar", "-5")
except ValueError as e:
    print(e)
try:
    @dataclass
    class Bad:
        tags: list = []
except ValueError as e:
    print(e)`,
      B('الفحص في `__post_init__` يحدث مرة عند الصنع. و`order.total = -5` بعدها لا يعترضها أحد. الدرس التالي يغلق هذا الباب.', 'The check in `__post_init__` happens once, when it is made. Nobody objects to `order.total = -5` after that. The next lesson closes this door.'), { run: 1 }),
    L(B('كائن لا يتغير', 'An object that does not change'),
      B('`@dataclass(frozen=True)`: كل كتابة في صفة بعد الصنع ترفع `FrozenInstanceError`. فإذا صح الكائن مرة، بقي صحيحاً.\n\nوتكسب معها `__hash__`: يصلح مفتاحاً في قاموس، وعضواً في `set`. وتمرره إلى أي دالة وأنت مطمئن أنها لن تغيره.\n\n**وكيف تغير السعر إذن؟** تصنع نسخة جديدة: `replace(product, price=Decimal(15))`. والقديمة باقية، فتستطيع أن تقارن قبل وبعد.\n\n**ومتى؟** للقيم: مال، وعنوان، وسطر فاتورة، وإعدادات. أما ما يعيش ويتغير، كسلة مشتريات، فاتركه عادياً.\n\n**و`slots=True`** تمنع الصفات الجديدة: `p.pirce = 5` ترفع `AttributeError` بدل أن تمر بصمت. وتوفر ذاكرة مع آلاف الكائنات. اكتبهما معاً كلما أمكن: `@dataclass(frozen=True, slots=True)`.\n\n**و`order=True`** تكتب المقارنة بترتيب الحقول: الأول ثم الثاني. انتبه: الحقل الأول هو الذي يقرر.\n\n**وحد التجميد:** القائمة داخل كائن مجمد ما زالت قابلة للإضافة. ضع `tuple` مكانها.',
        '`@dataclass(frozen=True)`: any writing to an attribute after it is made raises a `FrozenInstanceError`. If the object was right once, it stays right.\n\nYou get a `__hash__` with it: it can be a key in a dictionary and a member of a `set`. And you can pass it to any function, sure that it will not be changed.\n\n**So how do you change the price?** You make a new copy: `replace(product, price=Decimal(15))`. The old one is still there, so you can compare before and after.\n\n**When?** For values: money, an address, a line of an invoice, settings. What lives and changes, such as a shopping basket, stays a plain one.\n\n**`slots=True`** keeps out new attributes: `p.pirce = 5` raises an `AttributeError` and does not pass in silence. It also saves memory with thousands of objects. Write both together whenever you can: `@dataclass(frozen=True, slots=True)`.\n\n**`order=True`** writes the comparisons by the order of the fields: the first, then the second. Take care: the first field decides.\n\n**The limit of freezing:** a list inside a frozen object can still be added to. Put a `tuple` in its place.'),
      `from dataclasses import FrozenInstanceError, dataclass, replace

@dataclass(frozen=True, slots=True, order=True)
class Address:
    city: str
    street: str
    tags: tuple[str, ...] = ()

home = Address("Riyadh", "Olaya 12", ("home",))
try:
    home.city = "Jeddah"
except FrozenInstanceError as e:
    print(type(e).__name__, "|", e)

moved = replace(home, city="Jeddah")
print(moved)
print(home.city, moved > home, sorted([home, moved])[0].city)
print({home: "Sara", moved: "Omar"}[Address("Jeddah", "Olaya 12", ("home",))])

@dataclass(slots=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
p.x = 10                                    # not frozen: fine
try:
    p.z = 5                                 # not a field
except AttributeError as e:
    print(e)`,
      B('`__post_init__` في صنف مجمد لا تستطيع أن تكتب `self.price = ...`. حوّل القيم قبل الصنع، في دالة `from_dict` مثلاً، ودع `__post_init__` تفحص فقط.', 'In a frozen class `__post_init__` cannot write `self.price = ...`. Turn the values before making it, in a `from_dict` method for example, and let `__post_init__` only check.'), { run: 1 }),
    L(B('من JSON وإليه', 'From JSON and back'),
      B('**إلى JSON:** `asdict(order)` تعيد قاموساً، وتدخل في الكائنات المتداخلة والقوائم. ثم `json.dumps`. وما لا تعرفه `json`، مثل `Decimal` و`date`، تعطيه `default=str`.\n\n**ومن JSON:** لا توجد دالة جاهزة، وهذا جيد: هنا **حدود برنامجك**، وما يأتي من الخارج لا يُوثق به. اكتب `from_dict` بـ `@classmethod`: تأخذ القاموس، وتختار ما تعرفه، وتحول الأنواع، وترفع خطأ واضحاً عند النقص.\n\n**ولا تكتب `Order(**data)`** مع بيانات من الخارج. مفتاح زائد يضيفونه غداً يوقف برنامجك بـ `TypeError`، والأنواع تبقى نصوصاً.\n\n**والفكرة أكبر من الدالة:** في الداخل كائنات صحيحة فقط. وعند الباب تحويل وفحص، مرة واحدة. فلا تحتاج أي دالة في الداخل أن تسأل «هل السعر نص؟».',
        '**To JSON:** `asdict(order)` returns a dictionary, and goes into nested objects and lists. Then comes `json.dumps`. What `json` does not know, such as a `Decimal` and a `date`, gets a `default=str`.\n\n**From JSON:** there is no ready function, which is good: here is the **border of your program**, and what comes from outside is not to be trusted. Write a `from_dict` with `@classmethod`: it takes the dictionary, chooses what it knows, turns the types, and raises a clear error when something is missing.\n\n**Do not write `Order(**data)`** with data from outside. One more key that they add tomorrow stops your program with a `TypeError`, and the types stay texts.\n\n**The idea is bigger than the method:** inside there are only right objects. At the door there is turning and checking, once. Then no function inside has to ask “is the price a text?”.'),
      `import json
from dataclasses import asdict, dataclass
from datetime import date
from decimal import Decimal, InvalidOperation

@dataclass(frozen=True, slots=True)
class Line:
    sku: str
    price: Decimal
    qty: int

@dataclass(frozen=True, slots=True)
class Order:
    number: int
    day: date
    lines: tuple[Line, ...]

    @classmethod
    def from_dict(cls, data):
        try:
            lines = tuple(Line(str(x["sku"]), Decimal(str(x["price"])), int(x["qty"])) for x in data["lines"])
            return cls(int(data["number"]), date.fromisoformat(data["day"]), lines)
        except KeyError as e:
            raise ValueError(f"order {data.get('number', '?')}: {e} is missing") from e
        except (TypeError, ValueError, InvalidOperation) as e:
            raise ValueError(f"order {data.get('number', '?')}: a value of the wrong kind") from e

text = '{"number": "7", "day": "2027-01-04", "new_key": 1, "lines": [{"sku": "P1", "price": 12.5, "qty": "3"}]}'
order = Order.from_dict(json.loads(text))
print(order)
back = json.dumps(asdict(order), default=str)
print(back)
print(Order.from_dict(json.loads(back)) == order)
for bad in ({"number": 8, "lines": []}, {"number": 9, "day": "4/1/2027", "lines": []}):
    try:
        Order.from_dict(bad)
    except ValueError as e:
        print(e)`,
      B('`Decimal(12.1)` من رقم JSON تعطي خمسين خانة. مر دائماً بـ `str` أولاً.', '`Decimal(12.1)` from a JSON number gives fifty digits. Always go through `str` first.'), { run: 1 }),
    L(B('`Enum`: قائمة مغلقة', '`Enum`: a closed list'),
      B('حالة الطلب ليست أي نص. هي واحدة من أربع: جديد، مدفوع، مشحون، ملغى. ولو كتبتها نصوصاً، فإن `if order.status == "payed"` لا تعطي خطأ، بل تعطي `False` إلى الأبد.\n\n`class Status(StrEnum)` تكتب القيم مرة واحدة. ثم:\n\n- `Status.PAID`: خطأ إملائي فيها يرفع `AttributeError` في الحال، والمحرر يكملها عنك.\n- `Status("paid")`: من نص خارجي إلى القيمة. وما ليس في القائمة يرفع `ValueError`.\n- `for s in Status`: كل القيم، لقائمة اختيار أو لتقرير.\n- `Status.PAID == "paid"` صحيحة، وتُكتب في JSON نصاً، لأنها `StrEnum`. أما `Enum` العادية فلا.\n\n**والانتقال بين الحالات قاعدة أيضاً:** المشحون لا يعود جديداً. اكتب الانتقالات المسموحة في قاموس واحد، ودالة `move_to` تسأله. القاعدة كلها في مكان واحد، وتُقرأ كجدول.\n\nومع `match` من الأسبوع الثالث اكتب `case Status.PAID:`.',
        'The status of an order is not any text. It is one of four: new, paid, shipped or cancelled. If you write them as texts, `if order.status == "payed"` gives no error: it gives `False` for ever.\n\n`class Status(StrEnum)` writes the values once. Then:\n\n- `Status.PAID`: a misspelling of it raises an `AttributeError` at once, and the editor completes it for you.\n- `Status("paid")`: from a text outside to the value. What is not on the list raises a `ValueError`.\n- `for s in Status`: all of the values, for a menu or a report.\n- `Status.PAID == "paid"` is true, and it is written to JSON as a text, because it is a `StrEnum`. A plain `Enum` does not do that.\n\n**Moving from one status to another is a rule too:** a shipped order does not become new again. Write the allowed moves in one dictionary, and a method `move_to` asks it. The whole rule is in one place, and reads like a table.\n\nWith the `match` of week 3, write `case Status.PAID:`.'),
      `import json
from enum import StrEnum

class Status(StrEnum):
    NEW = "new"
    PAID = "paid"
    SHIPPED = "shipped"
    CANCELLED = "cancelled"

MOVES = {
    Status.NEW: {Status.PAID, Status.CANCELLED},
    Status.PAID: {Status.SHIPPED, Status.CANCELLED},
    Status.SHIPPED: set(),
    Status.CANCELLED: set(),
}

class Order:
    def __init__(self, number):
        self.number, self.status = number, Status.NEW

    def move_to(self, status):
        status = Status(status)                          # a text is fine, if it is on the list
        if status not in MOVES[self.status]:
            raise ValueError(f"order {self.number}: from {self.status} to {status} is not allowed")
        self.status = status

o = Order(7)
o.move_to("paid")
print(o.status, repr(o.status), o.status == "paid", json.dumps({"status": o.status}))
for wrong in ("new", "payed"):
    try:
        o.move_to(wrong)
    except ValueError as e:
        print(e)
print([s.value for s in Status], len(Status))
print("every status has its moves:", MOVES.keys() == set(Status))`,
      B('`status: Status` في `dataclass` لا تحول النص وحدها. `Order(1, "payed")` تمر. حوّل بـ `Status(...)` عند الباب.', '`status: Status` in a `dataclass` does not turn a text by itself. `Order(1, "payed")` goes through. Turn it with `Status(...)` at the door.'), { run: 1 })
  ],
  practice: [
    P('أعد كتابة `Product` من اليوم الأول بـ `@dataclass`، وعُدّ الأسطر.', 'Write `Product` of day 1 again with `@dataclass`, and count the lines.', 'نصف الأسطر أو أقل، ومعها طباعة ومقارنة لم تكتبهما.', 'Half of the lines or fewer, with a print and a comparison that you did not write.'),
    P('ضع `stock: int = 0` قبل `price: Decimal`.', 'Put `stock: int = 0` before `price: Decimal`.', '`TypeError: non-default argument ... follows default argument`. الافتراضي في الآخر.', '`TypeError: non-default argument ... follows default argument`. Defaults go last.'),
    P('غيّر سعر منتج مجمد بـ `replace`، واطبع القديم والجديد.', 'Change the price of a frozen product with `replace`, and print the old one and the new one.', 'كائنان. والفرق بينهما السعر فقط.', 'Two objects that differ only in the price.'),
    P('أضف مفتاحاً جديداً إلى JSON، واقرأه بـ `Order(**data)` ثم بـ `from_dict`.', 'Add a new key to the JSON, and read it with `Order(**data)` and then with `from_dict`.', 'الأولى تتوقف، والثانية تكمل.', 'The first stops, and the second goes on.'),
    P('أضف الحالة `RETURNED` إلى `Status` دون أن تضيفها إلى `MOVES`.', 'Add the status `RETURNED` to `Status` without adding it to `MOVES`.', 'السطر الأخير يطبع `False`. هذا الفحص يذكرك بما نسيته.', 'The last line prints `False`. This check reminds you of what you forgot.'),
    P('اجعل حقلاً اسمه `password` بـ `repr=False`، واطبع الكائن.', 'Make a field called `password` with `repr=False`, and print the object.', 'لا يظهر في الطباعة. لكنه يظهر في `asdict`، فانتبه قبل أن تحفظ.', 'It does not show when you print. But it does show in `asdict`, so take care before you save.')
  ],
  drills: [
    D(B('اكتب `Product` بـ `@dataclass`: `sku` نص، و`price` عدد، و`stock` صفر افتراضياً، و`tags` قائمة فارغة لكل منتج. و`value` صفة محسوبة. ويُرفض السعر السالب بـ `ValueError`.', 'Write `Product` with `@dataclass`: `sku` is a text, `price` a number, `stock` zero by default, and `tags` an empty list for each product. `value` is an attribute that is worked out. A negative price is refused with a `ValueError`.'),
      'from dataclasses import dataclass\n\n\n@dataclass\nclass Product:\n    sku: str\n    price: float\n    stock = 0\n',
      { test: 'a, b = Product("P1", 5, 10), Product("B7", 130)\nassert (a.value, b.value, b.stock) == (50, 0, 0)\na.tags.append("new")\nassert b.tags == []\nassert Product("P1", 5) == Product("P1", 5) and "sku=\'P1\'" in repr(a), repr(a)\ntry:\n    Product("X", -1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("a negative price was accepted")' },
      [B('`tags: list = field(default_factory=list)`', '`tags: list = field(default_factory=list)`'), B('الفحص في `def __post_init__(self):`', 'The check goes in `def __post_init__(self):`')],
      'from dataclasses import dataclass, field\n\n\n@dataclass\nclass Product:\n    sku: str\n    price: float\n    stock: int = 0\n    tags: list = field(default_factory=list)\n\n    def __post_init__(self):\n        if self.price < 0:\n            raise ValueError(f"{self.sku}: the price is negative")\n\n    @property\n    def value(self):\n        return self.price * self.stock\n'),
    D(B('اكتب `Setting` مجمداً بالحقول `name` و`value` و`secret=False`. إذا كان `secret` فلا تظهر القيمة في `repr`: يظهر `***`. ويصلح في `set`.', 'Write a frozen `Setting` with the fields `name`, `value` and `secret=False`. If it is `secret`, the value does not show in the `repr`: `***` shows in its place. It works in a `set`.'),
      'from dataclasses import dataclass\n\n\n@dataclass\nclass Setting:\n    name: str\n    value: str\n    secret: bool = False\n',
      { test: 'from dataclasses import FrozenInstanceError\na, b = Setting("city", "Riyadh"), Setting("key", "abc123", secret=True)\nassert "Riyadh" in repr(a) and "abc123" not in repr(b) and "***" in repr(b) and "key" in repr(b), repr(b)\nassert b.value == "abc123"\nassert len({a, Setting("city", "Riyadh"), b}) == 2\ntry:\n    a.value = "x"\nexcept FrozenInstanceError:\n    pass\nelse:\n    raise AssertionError("it must be frozen")' },
      [B('إذا كتبت `__repr__` في الصنف، فلن تكتبها `@dataclass` فوقها.', 'If you write a `__repr__` in the class, `@dataclass` does not write over it.'), B('`@dataclass(frozen=True)` تعطيك `__hash__`.', '`@dataclass(frozen=True)` gives you a `__hash__`.')],
      'from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Setting:\n    name: str\n    value: str\n    secret: bool = False\n\n    def __repr__(self):\n        shown = "***" if self.secret else self.value\n        return f"Setting({self.name!r}, {shown!r})"\n'),
    D(B('اكتب `Customer.from_dict(data)`: `name` نص مطلوب، و`phone` نص أو `None`، و`limit` يصير `Decimal` وصفر إذا غاب. المفاتيح الزائدة تُترك. وما ينقص أو لا يتحول يرفع `ValueError` فيها اسم المفتاح.', 'Write `Customer.from_dict(data)`: `name` is a text that has to be there, `phone` a text or `None`, and `limit` becomes a `Decimal`, zero if it is missing. Other keys are left out. What is missing or cannot be turned raises a `ValueError` with the name of the key.'),
      'from dataclasses import dataclass\nfrom decimal import Decimal\n\n\n@dataclass\nclass Customer:\n    name: str\n    phone: str | None\n    limit: Decimal\n\n    @classmethod\n    def from_dict(cls, data):\n        return cls(**data)\n',
      { test: 'from decimal import Decimal as Dec\nc = Customer.from_dict({"name": " Sara ", "phone": "0500000001", "limit": 12.1, "extra": 5})\nassert c == Customer("Sara", "0500000001", Dec("12.1")), c\nassert Customer.from_dict({"name": "Omar"}) == Customer("Omar", None, Dec(0))\nfor data, word in (({}, "name"), ({"name": "  "}, "name"), ({"name": "Ali", "limit": "much"}, "limit")):\n    try:\n        Customer.from_dict(data)\n    except ValueError as e:\n        assert word in str(e), e\n    else:\n        raise AssertionError(f"{data} was accepted")' },
      [B('`data.get("name")` ثم فحص أنها نص غير فارغ.', '`data.get("name")`, and then a check that it is a text with something in it.'), B('`except InvalidOperation:` من `decimal`، ثم `raise ValueError("limit: ...")`.', '`except InvalidOperation:` of `decimal`, and then `raise ValueError("limit: ...")`.')],
      'from dataclasses import dataclass\nfrom decimal import Decimal, InvalidOperation\n\n\n@dataclass\nclass Customer:\n    name: str\n    phone: str | None\n    limit: Decimal\n\n    @classmethod\n    def from_dict(cls, data):\n        name = data.get("name")\n        if not isinstance(name, str) or not name.strip():\n            raise ValueError("name: a text is needed")\n        try:\n            limit = Decimal(str(data.get("limit", 0)))\n        except InvalidOperation:\n            raise ValueError(f"limit: not a number: {data[\'limit\']!r}") from None\n        return cls(name.strip(), data.get("phone"), limit)\n'),
    D(B('إشارة مرور: اكتب `Light` بـ `StrEnum` وقيمها `red` و`green` و`yellow`، ودالة `next()`: الأحمر ثم الأخضر ثم الأصفر ثم الأحمر. ودالة `read(text)` خارج الصنف تعيد `Light` من نص بأي حالة أحرف ومسافات، أو `None`.', 'A traffic light: write `Light` as a `StrEnum` with the values `red`, `green` and `yellow`, and a method `next()`: red, then green, then yellow, then red. A function `read(text)` outside of the class returns a `Light` from a text with any letter case and spaces, or `None`.'),
      'from enum import StrEnum\n\n\nclass Light(StrEnum):\n    RED = "red"\n\n\ndef read(text):\n    return Light(text)\n',
      { test: 'assert [s.value for s in Light] == ["red", "green", "yellow"]\nassert Light.RED.next() is Light.GREEN and Light.GREEN.next() is Light.YELLOW and Light.YELLOW.next() is Light.RED\nassert read(" Green ") is Light.GREEN and read("RED") == "red"\nassert read("blue") is None and read("") is None' },
      [B('`order = list(Light)` بترتيب الكتابة، ثم `order[(order.index(self) + 1) % len(order)]`.', '`order = list(Light)` is in the order of writing, and then `order[(order.index(self) + 1) % len(order)]`.'), B('`try: return Light(text.strip().lower())`', '`try: return Light(text.strip().lower())`')],
      'from enum import StrEnum\n\n\nclass Light(StrEnum):\n    RED = "red"\n    GREEN = "green"\n    YELLOW = "yellow"\n\n    def next(self):\n        order = list(Light)\n        return order[(order.index(self) + 1) % len(order)]\n\n\ndef read(text):\n    try:\n        return Light(text.strip().lower())\n    except ValueError:\n        return None\n'),
    D(B('اكتب `Task` بـ `@dataclass(order=True)` حتى ترتب `sorted` المهام بالأولوية (1 أولاً)، ثم بأقرب موعد. والعنوان لا يدخل في الترتيب ولا في التساوي، ويُعطى أولاً: `Task("Call", 2, "2027-01-05")`.', 'Write `Task` with `@dataclass(order=True)` so that `sorted` puts tasks by priority (1 first), and then by the nearest due day. The title takes no part in the order nor in the equality, and is given first: `Task("Call", 2, "2027-01-05")`.'),
      'from dataclasses import dataclass\n\n\n@dataclass(order=True)\nclass Task:\n    title: str\n    priority: int\n    due: str\n',
      { test: 'tasks = [Task("A", 2, "2027-01-05"), Task("B", 1, "2027-02-01"), Task("C", 2, "2027-01-03"), Task("D", 1, "2027-01-20")]\nassert [t.title for t in sorted(tasks)] == ["D", "B", "C", "A"], [t.title for t in sorted(tasks)]\nassert Task("X", 1, "2027-01-01") == Task("Y", 1, "2027-01-01")' },
      [B('`title: str = field(compare=False)` تبقى أول حقل، ولا تدخل في المقارنة.', '`title: str = field(compare=False)` stays the first field, and takes no part in the comparison.')],
      'from dataclasses import dataclass, field\n\n\n@dataclass(order=True)\nclass Task:\n    title: str = field(compare=False)\n    priority: int\n    due: str\n')
  ],
  code: [
    C(B('من ملف CSV إلى كائنات، مع قائمة المشاكل', 'From a CSV file to objects, with a list of the problems'), `import csv
import io
from dataclasses import dataclass
from datetime import date
from decimal import Decimal, InvalidOperation
from enum import StrEnum

class Status(StrEnum):
    NEW = "new"
    PAID = "paid"

@dataclass(frozen=True, slots=True)
class Order:
    number: int
    day: date
    customer: str
    total: Decimal
    status: Status = Status.NEW

    def __post_init__(self):
        if not self.customer or self.total < 0:
            raise ValueError("needs a customer and a total of zero or more")

    @classmethod
    def from_row(cls, row):
        return cls(int(row["number"]), date.fromisoformat(row["day"]), row["customer"].strip(),
                   Decimal(row["total"].replace(",", "")), Status(row["status"].strip().lower()))

def read_orders(file):
    good, bad = [], []
    for line, row in enumerate(csv.DictReader(file), start=2):       # line 1 is the header
        try:
            good.append(Order.from_row(row))
        except (KeyError, ValueError, InvalidOperation) as e:
            bad.append(f"line {line}: {type(e).__name__}: {e}")
    return good, bad

text = """number,day,customer,total,status
7,2027-01-04,Sara,"1,250.00",Paid
8,2027-01-05,,40,new
9,5/1/2027,Omar,40,new
10,2027-01-06,Omar,40,payed
"""
good, bad = read_orders(io.StringIO(text))
print(good)
print("\\n".join(bad))`),
    C(B('إعدادات برنامج في كائن مجمد', 'The settings of a program in a frozen object'), `import tomllib
from dataclasses import dataclass, field, fields

@dataclass(frozen=True, slots=True, kw_only=True)
class Settings:
    folder: str
    wait: float = 1.0
    emails: tuple[str, ...] = ()
    token: str = field(default="", repr=False)

    def __post_init__(self):
        if self.wait < 0.5:
            raise ValueError(f"wait: at least 0.5 seconds, not {self.wait}")

    @classmethod
    def from_toml(cls, text):
        data = tomllib.loads(text)
        unknown = data.keys() - {f.name for f in fields(cls)}
        if unknown:                                      # here a strange key is most likely a misspelling
            raise ValueError(f"unknown settings: {', '.join(sorted(unknown))}")
        return cls(**data | {"emails": tuple(data.get("emails", ()))})

print(Settings.from_toml('folder = "reports"\\nemails = ["a@x.example"]\\ntoken = "secret"'))
for text in ('folder = "x"\\nwiat = 3', 'folder = "x"\\nwait = 0.1'):
    try:
        Settings.from_toml(text)
    except ValueError as e:
        print(e)`)
  ],
  words: [
    W('dataclass', 'صنف بيانات تكتب بايثون دواله الأساسية عنك', 'a class of data whose basic methods Python writes for you', 'The product is a dataclass.'),
    W('dataclass field', 'سطر في `dataclass` فيه اسم ونوع', 'a line in a dataclass with a name and a type', 'The class has three fields.'),
    W('immutable object', 'كائن لا يتغير بعد صنعه', 'an object that cannot change after it is made', 'An immutable object can be a key.'),
    W('default factory', 'دالة تصنع القيمة الافتراضية لكل كائن', 'a function that makes the default value for each object', 'Use `list` as the default factory.'),
    W('Enum', 'قائمة مغلقة من القيم لها أسماء', 'a closed list of values with names', 'The status is an Enum.'),
    W('transition', 'انتقال من حالة إلى أخرى', 'a move from one status to another', 'This transition is not allowed.')
  ],
  read: [
    R('Python: dataclasses', 'https://docs.python.org/3/library/dataclasses.html', 'اقرأ أول الصفحة و`field` و`replace`. اترك الباقي.', 'Read the start of the page, `field` and `replace`. Leave the rest.'),
    R('Python: Enum HOWTO', 'https://docs.python.org/3/howto/enum.html', 'الجزء الأول يكفي.', 'The first part is enough.')
  ],
  challenge: B('خذ رداً حقيقياً من خدمة تعرفها (أو من خدمة التدريب في الأسبوع 13)، واكتب له `dataclass` مجمداً مع `from_dict`. ثم احذف مفتاحاً من الرد، وغيّر نوع آخر، وأضف ثالثاً. أي الثلاثة يجب أن يوقفك، وأيها لا؟ وهل رسائلك تقول أين المشكلة؟',
    'Take a real response of a service that you know (or of the practice service of week 13), and write a frozen `dataclass` for it with a `from_dict`. Then delete a key from the response, change the type of another, and add a third. Which of the three should stop you, and which not? Do your messages say where the problem is?'),
  quiz: [
    Q(B('ماذا تكتب `@dataclass` عنك؟', 'What does `@dataclass` write for you?'), [B('`__init__` و`__repr__` و`__eq__`', '`__init__`, `__repr__` and `__eq__`'), B('فحص أنواع القيم عند كل كتابة', 'A check of the types at every writing'), B('الحفظ في ملف JSON والقراءة منه', 'Saving to a JSON file and reading it'), B('`__add__` و`__len__` و`__iter__`', '`__add__`, `__len__` and `__iter__`')], B('من الحقول التي كتبتها. والأنواع لا تُفحص، فالفحص في `__post_init__`.', 'From the fields that you wrote. Types are not checked, so the check goes in `__post_init__`.')),
    Q(B('`Product("X", "abc")` والحقل `price: Decimal`. ماذا يحدث؟', '`Product("X", "abc")`, where the field is `price: Decimal`. What happens?'), [B('يُصنع، والسعر نص', 'It is made, with a text as its price'), B('خطأ `TypeError` في الحال', 'A `TypeError` comes up at that moment'), B('يتحول النص إلى صفر', 'The text is turned into a zero'), B('يصير السعر `None`', 'The price is turned into `None`')], B('النوع للقارئ وللأدوات. بايثون لا تفحصه وهي تعمل.', 'The type is for the reader and for tools. Python does not check it while it runs.')),
    Q(B('كيف تكتب حقلاً افتراضيه قائمة فارغة؟', 'How do you write a field whose default is an empty list?'), ['`= field(default_factory=list)`', '`= [] if tags is None else tags`', '`= list`', '`= field(default=[])`'], B('تُنادى `list` لكل كائن. والرابعة ترفع `ValueError` عند تعريف الصنف.', '`list` is called for each object. The fourth raises a `ValueError` when the class is defined.')),
    Q(B('كيف تغير سعر منتج مجمد؟', 'How do you change the price of a frozen product?'), [B('`replace(p, price=15)` تعيد نسخة', '`replace(p, price=15)` returns a new copy'), B('`p.price = 15` بعد فك التجميد', '`p.price = 15` after you unfreeze the object'), B('`p["price"] = 15` كما في القاموس', '`p["price"] = 15` as you do in a dictionary'), B('لا طريقة، فتصنع الصنف من جديد', 'There is no way, so you write the class again')], B('والقديم باقٍ كما هو. فتستطيع أن تقارن قبل وبعد.', 'The old one stays as it is, so you can compare before and after.')),
    Q(B('لماذا لا نكتب `Order(**data)` مع JSON من خدمة خارجية؟', 'Why do we not write `Order(**data)` with JSON from an outside service?'), [B('مفتاح جديد يوقف البرنامج', 'One new key stops the program'), B('القواميس لا تُمرر إلى الأصناف', 'Dictionaries cannot go to a class'), B('تحذف المفاتيح التي فيها `None`', 'It deletes the keys that hold `None`'), B('تعمل مع القوائم وليس مع القواميس', 'It works with lists and not with dictionaries')], B('والأنواع تبقى كما جاءت. `from_dict` تختار وتحول وتفحص.', 'And the types stay as they came. A `from_dict` chooses, turns and checks.')),
    Q(B('ما فائدة `Status.PAID` بدل النص `"paid"`؟', 'What is the use of `Status.PAID` in place of the text `"paid"`?'), [B('الخطأ الإملائي يظهر في الحال', 'A misspelling shows at once'), B('القيمة تُحفظ في مساحة أصغر', 'The value is kept in less space'), B('المقارنة به لا تحتاج إلى `==`', 'Comparing it needs no `==` sign'), B('يُترجم وحده إلى لغة المستخدم', 'It is translated for each user')], B('`"payed"` نص صحيح لا يساوي شيئاً، و`Status.PAYED` ترفع `AttributeError`.', '`"payed"` is a good text that is equal to nothing, while `Status.PAYED` raises an `AttributeError`.')),
    T(B('ما اسم الدالة التي تُنادى بعد `__init__` في `dataclass`، وتضع فيها الفحص؟', 'What is the name of the method that is called after `__init__` in a `dataclass`, where you put the check?'), ['__post_init__', '__post_init__()', 'post_init'], B('حينها تكون الحقول كلها مليئة، فتفحصها معاً.', 'All of the fields are filled by then, so you can check them together.')),
    T(B('ما الدالة في `dataclasses` التي تحول الكائن إلى قاموس؟', 'Which function in `dataclasses` turns an object into a dictionary?'), ['asdict', 'asdict()', 'dataclasses.asdict'], B('وتدخل في الكائنات المتداخلة أيضاً، فتصير جاهزة لـ `json.dumps`.', 'It goes into nested objects too, so the result is ready for `json.dumps`.')),
    O(B('رتّب رحلة طلب من ملف JSON إلى داخل برنامجك.', 'Put in order the way of an order from a JSON file into your program.'), [B('`json.loads` تعطي قاموساً', '`json.loads` gives a dictionary'), B('`from_dict` تختار المفاتيح', '`from_dict` chooses the keys'), B('تحول الأنواع', 'It turns the types'), B('`__post_init__` تفحص القواعد', '`__post_init__` checks the rules'), B('كائن صحيح يعمل به الباقي', 'A right object that the rest works with')], B('كل الشك عند الباب. وما بعده لا يسأل «هل هذا نص؟».', 'All of the doubt is at the door. What comes after does not ask “is this a text?”.'))
  ]
};
