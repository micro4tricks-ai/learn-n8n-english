// Python week 26, day 2 — values that cannot be wrong: Money and other value objects, checking in a frozen dataclass, frozen is not deep, one class for each state, value or entity.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كائنات لا يمكن أن تكون خاطئة', 'Objects that cannot be wrong'),
  goal: B('تصنع أنواعاً صغيرة لعملك، مثل المبلغ والمدة، لا يُصنع منها شيء خاطئ. وتجعل الحالات المستحيلة مستحيلة في الكود أيضاً.',
    'You make small types for your own work, such as an amount or a period, of which no wrong one can be made. And what is impossible in real life becomes impossible in the code.'),
  learn: [
    L(B('قيمة لها اسم: `Money`', 'A value with a name: `Money`'),
      B('`total = 115` ماذا يعني؟ ريال أم هللة؟ ريال أم دولار؟ الرقم لا يقول. وكل دالة تأخذه تخمن.\n\nالحل نوع صغير يجمع ما لا ينفصل، ومعه عملياته:\n\n```\n@dataclass(frozen=True, slots=True)\nclass Money:\n    halalas: int\n    currency: str = "SAR"\n```\n\nيُسمى **value object**: يُعرف بقيمته لا بهويته. مبلغان من 5 ريالات شيء واحد، كما أن 5 تساوي 5.\n\n**ماذا تكسب؟**\n\n- جمع ريال مع دولار **يرفع خطأ**، ولا يعطي رقماً بلا معنى.\n- التقريب والعرض في مكان واحد.\n- `def charge(amount: Money)` تقول ما تريده، ولا يصلها رقم بالخطأ.\n\n**متى تصنع نوعاً كهذا؟** حين يتكرر واحد من هذه:\n\n- قيمتان تسافران معاً دائماً: مبلغ وعملة، بداية ونهاية، خط طول وعرض.\n- فحص واحد مكتوب في ثلاثة أماكن: هل الجوال صحيح؟\n- وحدة قد تُنسى: كيلو أم غرام، ثانية أم دقيقة.\n\nو`__add__` ترفع خطأ واضحاً للعملة المختلفة، وتعيد `NotImplemented` لما ليس مبلغاً أصلاً. فيقول بايثون `TypeError` بنفسه.',
        'What does `total = 115` mean? Riyals or halalas? Riyals or dollars? The number does not say, and each function that takes it has to guess.\n\nThe cure is a small type that keeps together what belongs together, with its own actions:\n\n```\n@dataclass(frozen=True, slots=True)\nclass Money:\n    halalas: int\n    currency: str = "SAR"\n```\n\nIt is called a **value object**: it is known by its value, and not by who it is. Two amounts of 5 riyals are the same thing, just as 5 equals 5.\n\n**What do you gain?**\n\n- Adding riyals to dollars **raises an error**, and does not give a number without a meaning.\n- Rounding and showing are in one place.\n- `def charge(amount: Money)` says what it wants, and no bare number gets in by mistake.\n\n**When do you make such a type?** When one of these comes back:\n\n- Two values that always travel together: an amount and its currency, a start and an end, two parts of a place on the map.\n- The same check in three places: is this phone number right?\n- A unit that may be forgotten: kilos or grams, seconds or minutes.\n\nThe `__add__` raises a clear error for another currency, and returns `NotImplemented` for what is no amount at all. Python then says `TypeError` by itself.'),
      `from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Money:
    halalas: int
    currency: str = "SAR"

    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        if other.currency != self.currency:
            raise ValueError(f"cannot add {other.currency} to {self.currency}")
        return Money(self.halalas + other.halalas, self.currency)

    def __mul__(self, times: int):
        return Money(self.halalas * times, self.currency)

    def __str__(self):
        return f"{self.halalas / 100:,.2f} {self.currency}"

coffee, cake = Money(1250), Money(2200)
print(coffee * 2 + cake)
print(sum([coffee, cake], start=Money(0)))       # sum begins with 0, so give it a Money
print(Money(500) == Money(500), len({Money(500), Money(500), Money(500, "USD")}))

for wrong in (Money(1000, "USD"), 5):
    try:
        print(coffee + wrong)
    except (ValueError, TypeError) as error:
        print(type(error).__name__ + ":", error)`,
      B('دالة ترجع السعر بالريال، وأخرى تنتظر الهللات. الاثنتان `int`، فلم يشتكِ أحد، وحُصّل من العميل ريال وربع بدل 125.', 'One function returned the price in riyals, and the other one waited for halalas. Both were an `int`, so nobody complained, and the customer paid one riyal and a quarter in the place of 125.'), { run: 1 }),
    L(B('الفحص في `__post_init__`، والتحويل في صانع', 'The check in `__post_init__`, the conversion in a maker'),
      B('الفحص عند الصنع يعني: **إن وُجد الكائن فهو صحيح**. ولا دالة بعده تحتاج إلى أن تسأل.\n\nلكن في صنف `frozen` لا تستطيع أن تكتب `self.phone = ...` في `__post_init__`: يرفع `FrozenInstanceError`. فأين تحوّل `"055 123 4567"` إلى شكل واحد؟\n\n**اقسم العمل على اثنين:**\n\n- **`__post_init__` صارم**: يفحص ولا يصلح. ما لا يطابق يُرفض.\n- **صانع `@classmethod`** متسامح: يأخذ ما كتبه الناس، وينظفه، ثم ينادي `cls(...)`.\n\n```\nPhone.parse("055-123 4567")   # من الخارج\nPhone("+966551234567")        # في الداخل، والشكل معروف\n```\n\nفتقرأ في الكود من أين جاءت القيمة. والاختبارات أوضح: تختبر التنظيف وحده، والفحص وحده.\n\nوقد ترى في بعض المشاريع `object.__setattr__(self, "phone", clean)` داخل `__post_init__`. تعمل، وهي الطريق المعروف حين تصرّ على التحويل هناك. لكنها تلتف على `frozen`، فاجعلها آخر حل.\n\n**ورسالة الخطأ لمن يقرؤها:** `not a Saudi mobile: \'0123\'` فيها القيمة نفسها. لكن لا تضع في الرسالة ما هو سري.\n\nو`replace(x, ...)` تنادي `__post_init__` أيضاً: النسخة المعدلة تُفحص مثل الأولى.',
        'A check when the object is made means: **if the object exists, it is right**. No function after that has to ask.\n\nBut in a `frozen` class you cannot write `self.phone = ...` in the `__post_init__`: it raises a `FrozenInstanceError`. So where do you turn `"055 123 4567"` into one form?\n\n**Divide the work in two:**\n\n- **A strict `__post_init__`**: it checks, and repairs nothing. What does not fit is refused.\n- **A gentle maker, a `@classmethod`**: it takes what people type, cleans it, and calls `cls(...)`.\n\n```\nPhone.parse("055-123 4567")   # from outside\nPhone("+966551234567")        # inside, where the form is known\n```\n\nSo the code shows where a value came from. And the tests are clearer: one for the cleaning, and one for the check.\n\nIn some projects you will see `object.__setattr__(self, "phone", clean)` inside a `__post_init__`. It works, and it is the known way if you want to convert there. But it goes around `frozen`, so make it your last choice.\n\n**The message is for whoever reads it:** `not a Saudi mobile: \'0123\'` has the value in it. But never put anything secret in a message.\n\nAnd `replace(x, ...)` calls the `__post_init__` too: a changed copy is checked like the first one.'),
      `import re
from dataclasses import FrozenInstanceError, dataclass, replace

@dataclass(frozen=True, slots=True)
class Phone:
    number: str

    def __post_init__(self):
        if not re.fullmatch(r"\\+9665\\d{8}", self.number):
            raise ValueError(f"not a Saudi mobile: {self.number!r}")

    @classmethod
    def parse(cls, text):
        digits = re.sub(r"[\\s()-]", "", text)
        digits = re.sub(r"^(\\+966|00966|966|0)", "", digits)
        return cls("+966" + digits)

for typed in ("055-123 4567", "00966 55 123 4567", "+966551234567", "0123", ""):
    try:
        print(f"{typed!r:22}", Phone.parse(typed))
    except ValueError as error:
        print(f"{typed!r:22}", "refused:", error)

phone = Phone.parse("0551234567")
print(phone == Phone("+966551234567"))          # one form, so equal means the same phone
try:
    phone.number = "x"
except FrozenInstanceError as error:
    print("FrozenInstanceError:", error)
try:
    replace(phone, number="x")
except ValueError as error:
    print("replace is checked too:", error)`,
      B('جعلت `__post_init__` يصلح كل شيء في صمت. وصل إليه جوال ناقص رقماً، فأضاف مفتاح الدولة وحفظه. الصارم كان سيرفضه أمام من كتبه.', 'You let the `__post_init__` repair everything in silence. A phone number with a digit missing came in, got its country code, and was stored. A strict one would have refused it, in front of the person who typed it.'), { run: 1 }),
    L(B('`frozen` لا يصل إلى الداخل', '`frozen` does not reach inside'),
      B('`frozen=True` يمنع أن تضع شيئاً آخر **مكان** الحقل. ولا يمنع أن يتغير ما **في** الحقل:\n\n```\norder.lines = []          # FrozenInstanceError\norder.lines.append(...)   # يعمل بصمت!\n```\n\nوالقائمة قد تكون في يد غيرك أيضاً: من أعطاك إياها يضيف إليها بعد ساعة، فيتغير طلبك.\n\n**العلاج: ما في كائن ثابت يكون ثابتاً هو أيضاً.**\n\n| بدلاً من | استعمل |\n|---|---|\n| `list` | `tuple` |\n| `set` | `frozenset` |\n| `dict` | `tuple` من أزواج، أو `MappingProxyType` لنسخة |\n\nويأتيك مكسب ثانٍ: كائن كل ما فيه ثابت له `hash`، فيصلح مفتاحاً في قاموس و`lru_cache`. ومع قائمة في داخله يرفع `hash` خطأ `unhashable type: \'list\'`.\n\n**وكيف تضيف سطراً؟** تصنع كائناً جديداً:\n\n```\ndef with_line(self, line):\n    return replace(self, lines=(*self.lines, line))\n```\n\nالقديم باقٍ، فتستطيع أن تقارن وأن تتراجع. وهذا مكلف مع آلاف الإضافات في حلقة: اجمع في قائمة عادية، ثم اصنع الكائن مرة واحدة في النهاية.',
        '`frozen=True` stops you from putting something else **in the place of** a field. It does not stop a change of what is **in** the field:\n\n```\norder.lines = []          # FrozenInstanceError\norder.lines.append(...)   # works, in silence!\n```\n\nAnd the list may be in somebody else’s hands too: whoever gave it to you adds to it an hour later, and your order changes.\n\n**The cure: what is in a frozen object is frozen too.**\n\n| In the place of | Use |\n|---|---|\n| `list` | `tuple` |\n| `set` | `frozenset` |\n| `dict` | a `tuple` of pairs, or a `MappingProxyType` of a copy |\n\nThere is a second gain: an object with only frozen things in it has a `hash`, so it can be a key of a dictionary and of an `lru_cache`. With a list in it, `hash` raises `unhashable type: \'list\'`.\n\n**And how do you add a line?** You make a new object:\n\n```\ndef with_line(self, line):\n    return replace(self, lines=(*self.lines, line))\n```\n\nThe old one is still there, so you can compare and go back. This costs a lot with thousands of additions in a loop: collect in an ordinary list, and make the object once, at the end.'),
      `from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Loose:
    number: str
    lines: list

@dataclass(frozen=True)
class Order:
    number: str
    lines: tuple = ()

    def with_line(self, name, quantity):
        return replace(self, lines=(*self.lines, (name, quantity)))

mine = [("tea", 1)]
loose = Loose("A-1", mine)
mine.append(("gold ring", 1))                  # somebody else changes the list
print(loose)
try:
    hash(loose)
except TypeError as error:
    print("TypeError:", error)

first = Order("A-1", (("tea", 1),))
second = first.with_line("rice", 2)
print(first)
print(second)
print({first: "paid", second: "open"}[Order("A-1", (("tea", 1),))])`,
      B('إعدادات `frozen` فيها `hosts: list`. اختبار واحد أضاف إليها عنواناً، ففشلت عشرة اختبارات بعده، وكل منها ينجح وحده.', 'Settings that are `frozen` had a `hosts: list`. One test added an address to it, and ten tests after it failed, each of which passes when it runs alone.'), { run: 1 }),
    L(B('صنف لكل حالة', 'One class for each state'),
      B('انظر إلى هذا الطلب:\n\n```\n@dataclass\nclass Order:\n    status: str\n    tracking: str | None = None\n    delivered_on: date | None = None\n    reason: str | None = None\n```\n\nكم شكلاً مستحيلاً يقبل؟ طلب جديد له رقم شحنة. وطلب وصل بلا تاريخ. وملغى بلا سبب. وكل دالة تكتب `if order.tracking is None` خوفاً، ولا يعرف أحد متى يكون ذلك طبيعياً.\n\n**اكتب صنفاً لكل حالة، وفيه ما يخصها فقط:**\n\n```\nclass Waiting:   number\nclass Sent:      number, tracking\nclass Delivered: number, tracking, day\n\ntype Order = Waiting | Sent | Delivered\n```\n\nصار الطلب المرسل بلا رقم شحنة **مستحيلاً**: لا يُصنع أصلاً. ولا `None` في أي مكان.\n\n**والانتقال دالة** تأخذ حالة وتعطي التي بعدها:\n\n```\ndef send(order: Waiting, tracking: str) -> Sent:\n```\n\nمن يقرأ السطر يعرف القاعدة: لا يُرسل إلا ما ينتظر. وغداً سترى أن فاحص الأنواع يمنع غير ذلك قبل التشغيل.\n\nو`match` تقرأ الحالات، وتأخذ حقول كل واحدة.\n\n**متى لا تفعل هذا؟** حين لا تختلف الحقول بين الحالات. عندها `StrEnum` من الأسبوع 17 أبسط، وهي الصحيحة.',
        'Look at this order:\n\n```\n@dataclass\nclass Order:\n    status: str\n    tracking: str | None = None\n    delivered_on: date | None = None\n    reason: str | None = None\n```\n\nHow many impossible shapes does it take? A new order with a tracking number. One that has arrived, without a date. A cancelled one without a reason. Each function writes `if order.tracking is None` to be on the safe side, and nobody knows when that is normal.\n\n**Write one class for each state, with only what belongs to it:**\n\n```\nclass Waiting:   number\nclass Sent:      number, tracking\nclass Delivered: number, tracking, day\n\ntype Order = Waiting | Sent | Delivered\n```\n\nNow a sent order without a tracking number is **impossible**: it cannot be made. And there is no `None` anywhere.\n\n**A change of state is a function** that takes one state and gives the next:\n\n```\ndef send(order: Waiting, tracking: str) -> Sent:\n```\n\nWhoever reads this line knows the rule: only what is waiting can be sent. Tomorrow you will see how a type checker stops everything else, before the program runs.\n\nA `match` reads the states, and takes the fields of each.\n\n**When do you not do this?** When the fields do not differ between the states. Then the `StrEnum` of week 17 is simpler, and right.'),
      `from dataclasses import dataclass
from datetime import date

@dataclass(frozen=True, slots=True)
class Waiting:
    number: str

@dataclass(frozen=True, slots=True)
class Sent:
    number: str
    tracking: str

@dataclass(frozen=True, slots=True)
class Delivered:
    number: str
    tracking: str
    day: date

type Order = Waiting | Sent | Delivered

def send(order: Waiting, tracking: str) -> Sent:
    return Sent(order.number, tracking)

def arrive(order: Sent, day: date) -> Delivered:
    return Delivered(order.number, order.tracking, day)

def message(order: Order) -> str:
    match order:
        case Waiting(number):
            return f"{number}: we are packing it"
        case Sent(number, tracking):
            return f"{number}: on its way, {tracking}"
        case Delivered(number, day=day):
            return f"{number}: with you since {day:%d %B}"

order = Waiting("A-7")
print(message(order))
order = send(order, "SM-4410")
print(message(order))
order = arrive(order, date(2027, 3, 4))
print(message(order))
try:
    Sent("A-8")
except TypeError as error:
    print("TypeError:", error)`,
      B('أضفت حقل `refund_id: str | None` إلى صنف فيه تسعة حقول قد تكون فارغة. صار في الكود أربعون سطراً فيها `is None`، ولا يعرف أحد أيها يمكن أن يحدث.', 'You added a field `refund_id: str | None` to a class with nine fields that may be empty. Now forty lines of the code say `is None`, and nobody knows which of them can really happen.'), { run: 1 }),
    L(B('قيمة أم شيء له هوية؟', 'A value, or a thing with an identity?'),
      B('**مبلغان من 5 ريالات واحد. عميلان اسمهما محمد اثنان.** هذا هو الفرق:\n\n| | قيمة | شيء له هوية |\n|---|---|---|\n| أمثلة | مبلغ، مدة، عنوان، جوال | عميل، طلب، حساب |\n| متى يتساويان؟ | حين تتساوى كل الحقول | حين يتساوى الرقم `id` |\n| يتغير؟ | لا، تصنع غيره | نعم، ويبقى هو |\n| في بايثون | `frozen=True` | `eq=False`، أو تساوٍ بالرقم وحده |\n\n`@dataclass` العادي يقارن **كل** الحقول. فإن غيّر العميل جواله لم يعد يساوي نفسه القديم، ولن تجده في مجموعة. وصنف يتغير وفيه `__eq__` لا `hash` له أصلاً.\n\nالعلاج لما له هوية:\n\n```\n@dataclass\nclass Customer:\n    id: int\n    name: str = field(compare=False)\n    phone: str = field(compare=False)\n```\n\nأو قارن `a.id == b.id` بوضوح في كودك، وهذا أبسط ما يكون.\n\n**و`slots=True`؟** تمنع حقلاً مكتوباً بخطأ إملائي، وتوفر الذاكرة. قسنا مئة ألف كائن بحقلين: نحو 128 بايت للواحد بدونها، و88 معها. الأولى هي السبب المهم كل يوم، والثانية تظهر مع الملايين.\n\n**و`kw_only=True`** لصنف فيه حقول متشابهة: `Period(start=..., end=...)` لا يُقلب بالخطأ.',
        '**Two amounts of 5 riyals are one. Two customers named Mohammed are two.** That is the difference:\n\n| | A value | A thing with an identity |\n|---|---|---|\n| Examples | an amount, a period, an address, a phone number | a customer, an order, an account |\n| When are two equal? | when all of the fields are | when the `id` is |\n| Does it change? | no, you make another | yes, and it stays itself |\n| In Python | `frozen=True` | `eq=False`, or equal by the id alone |\n\nAn ordinary `@dataclass` compares **all** of the fields. So a customer who changes their phone number no longer equals their old self, and you do not find them in a list. And a class that changes and has an `__eq__` has no `hash` at all.\n\nThe cure for what has an identity:\n\n```\n@dataclass\nclass Customer:\n    id: int\n    name: str = field(compare=False)\n    phone: str = field(compare=False)\n```\n\nOr compare `a.id == b.id` plainly in your code, which is as simple as it gets.\n\n**And `slots=True`?** It keeps out a field with a spelling mistake, and saves memory. We measured a hundred thousand objects with two fields: about 128 bytes each without it, and 88 with it. The first is what matters daily, and the second shows with millions.\n\n**`kw_only=True`** is for a class with fields that look alike: nobody can turn `Period(start=..., end=...)` round by mistake.'),
      `from dataclasses import dataclass, field
from datetime import date

@dataclass
class Plain:
    id: int
    phone: str

@dataclass
class Customer:
    id: int
    phone: str = field(compare=False)

for kind in (Plain, Customer):
    before, after = kind(7, "+966551111111"), kind(7, "+966552222222")
    print(kind.__name__, "| the same customer after a new phone:", before == after, "| found:", after in [before])

@dataclass(frozen=True, slots=True, kw_only=True)
class Period:
    start: date
    end: date                                  # the first day that is not in it

    def __post_init__(self):
        if self.end <= self.start:
            raise ValueError(f"the end {self.end} is not after the start {self.start}")

    @property
    def nights(self):
        return (self.end - self.start).days

    def overlaps(self, other):
        return self.start < other.end and other.start < self.end

stay = Period(start=date(2027, 3, 4), end=date(2027, 3, 7))
next_one = Period(start=date(2027, 3, 7), end=date(2027, 3, 9))
print(stay.nights, "nights | overlaps the next one:", stay.overlaps(next_one))
for wrong in (lambda: Period(date(2027, 3, 4), date(2027, 3, 7)), lambda: Period(start=date(2027, 3, 7), end=date(2027, 3, 4))):
    try:
        wrong()
    except (TypeError, ValueError) as error:
        print(type(error).__name__ + ":", error)`,
      B('حذفت التكرار من قائمة عملاء بـ `set` على صنف `frozen` فيه الاسم والجوال فقط. اختفى عميلان: أب وابنه بالاسم نفسه وجوال واحد.', 'You removed repeats from a list of customers with a `set`, on a `frozen` class that had only the name and the phone number. Two customers became one: a father and a son with the same name, and one phone.'), { run: 1 })
  ],
  practice: [
    P('اكتب على ورقة ثلاث قيم في عملك تسافر معاً دائماً أو تحتاج إلى وحدة. اختر واحدة، واكتبها صنفاً `frozen` بفحص واحد.', 'Write down three values of your work that always travel together, or that need a unit. Choose one, and write it as a `frozen` class with one check.', 'صنف من 6 إلى 12 سطراً، ومحاولة خاطئة ترفع `ValueError` برسالة واضحة.', 'A class of 6 to 12 lines, and a wrong attempt that raises a `ValueError` with a clear message.'),
    P('أضف إلى `Money` دالة `share(parts)` تقسم المبلغ أجزاء صحيحة، وتوزع الهللات الباقية. اختبر 100 ريال على 3.', 'Give `Money` a method `share(parts)` that divides the amount into whole parts and spreads the halalas that are left. Test 100 riyals in 3 parts.', '`33.34`، `33.33`، `33.33`، ومجموعها 100.00 بالضبط.', '`33.34`, `33.33`, `33.33`, and together exactly 100.00.'),
    P('ابحث في مشاريعك عن صنف فيه ثلاثة حقول `| None` أو أكثر. اكتب جدولاً: أي حقل يوجد في أي حالة؟', 'Look in your projects for a class with three or more fields that are `| None`. Write a table: which field is there in which state?', 'إن كان لكل حالة صف مختلف، فهذه أصناف متفرقة تنتظر أن تُكتب.', 'If each state has a row of its own, these are separate classes that wait to be written.'),
    P('ضع `list` في صنف `frozen` ثم نادِ `hash` عليه، ثم غيّرها إلى `tuple` وأعد.', 'Put a `list` into a `frozen` class and call `hash` on it. Then turn it into a `tuple`, and do it again.', '`TypeError: unhashable type: \'list\'`، ثم رقم.', '`TypeError: unhashable type: \'list\'`, and then a number.'),
    P('اكتب ثلاثة أصناف لحالات موعد في عيادة: محجوز، وتم، وملغى. ماذا في كل واحد، ولا معنى له في غيره؟', 'Write three classes for the states of an appointment at a clinic: booked, done, cancelled. What is in each that has no meaning in the others?', 'مثل: `reason` في الملغى وحده، و`arrived_at` في الذي تم وحده.', 'For example: `reason` only in the cancelled one, and `arrived_at` only in the one that is done.'),
    P('قس ذاكرة 100,000 كائن من صنف لك بـ `tracemalloc`، مرة مع `slots=True` ومرة بدونها.', 'Measure the memory of 100,000 objects of a class of yours with `tracemalloc`, once with `slots=True`, and once without.', 'فرق نحو الثلث مع حقلين. والأرقام تتغير حسب نسخة بايثون.', 'About a third less, with two fields. The numbers depend on the version of Python.')
  ],
  drills: [
    D(B('أكمل `Weight`: غرامات صحيحة، لا سالبة. `Weight.kg("1.5")` تصنع 1500 غرام (نص عشري)، والجمع يعمل، و`str` تعطي `"1.500 kg"`. وجمعه مع رقم عادي يرفع `TypeError`.', 'Complete `Weight`: whole grams, never below zero. `Weight.kg("1.5")` makes 1500 grams (from a decimal text), adding works, and `str` gives `"1.500 kg"`. Adding a bare number raises a `TypeError`.'),
      `from dataclasses import dataclass
from decimal import Decimal

@dataclass
class Weight:
    grams: int

    def __add__(self, other):
        return self.grams + other.grams
`,
      { test: `assert Weight.kg("1.5") == Weight(1500)
assert Weight.kg("0.1") + Weight.kg("0.2") == Weight(300), "exact, so go through Decimal"
assert isinstance(Weight(1) + Weight(2), Weight), "a weight and a weight make a weight"
assert str(Weight(1500)) == "1.500 kg" and str(Weight(5)) == "0.005 kg"
assert sum([Weight(1), Weight(2)], start=Weight(0)) == Weight(3)
for wrong in (lambda: Weight(-1), lambda: Weight.kg("-2")):
    try:
        wrong()
    except ValueError:
        pass
    else:
        assert False, "a weight below zero must be refused"
for other in (5, "5"):
    try:
        Weight(1) + other
    except TypeError:
        pass
    else:
        assert False, "a bare number has no unit"
assert len({Weight(5), Weight(5)}) == 1, "frozen, so it can be in a set"
try:
    Weight(5).grams = 6
except AttributeError:
    pass
else:
    assert False, "it must not change"` },
      [B('`@dataclass(frozen=True)` و`__post_init__` فيه الفحص.', '`@dataclass(frozen=True)`, with the check in the `__post_init__`.'), B('`__add__` تعيد `NotImplemented` لغير `Weight`. و`kg` هي `@classmethod`: ‏`cls(int(Decimal(text) * 1000))`.', '`__add__` returns `NotImplemented` for what is no `Weight`. `kg` is a `@classmethod`: `cls(int(Decimal(text) * 1000))`.')],
      `from dataclasses import dataclass
from decimal import Decimal

@dataclass(frozen=True)
class Weight:
    grams: int

    def __post_init__(self):
        if self.grams < 0:
            raise ValueError(f"a weight cannot be below zero: {self.grams}")

    @classmethod
    def kg(cls, text):
        return cls(int(Decimal(text) * 1000))

    def __add__(self, other):
        if not isinstance(other, Weight):
            return NotImplemented
        return Weight(self.grams + other.grams)

    def __str__(self):
        return f"{Decimal(self.grams) / 1000:.3f} kg"
`),
    D(B('اكتب `Email`: ‏`Email(value)` صارم (حروف صغيرة، بلا مسافات، فيه `@` واحدة وشيء قبلها وبعدها)، وإلا `ValueError`. و`Email.parse(text)` متسامح: يزيل المسافات ويصغّر الحروف. ثم `unique(texts)`: قائمة العناوين دون تكرار، بترتيب أول ظهور، وتتخطى الخاطئ.', 'Write `Email`: `Email(value)` is strict (small letters, no spaces, one `@` with something before and after it), or else a `ValueError`. `Email.parse(text)` is gentle: it takes away spaces around it and makes the letters small. Then `unique(texts)`: the addresses without repeats, in the order in which they first came, leaving out the wrong ones.'),
      `from dataclasses import dataclass

@dataclass(frozen=True)
class Email:
    value: str

def unique(texts):
    return list(set(texts))
`,
      { test: `assert Email.parse("  Sara@Example.com ") == Email("sara@example.com")
for wrong in ("Sara@Example.com", " a@b.c", "a b@c.d", "no-at", "@b.c", "a@", "a@b@c", ""):
    try:
        Email(wrong)
    except ValueError:
        pass
    else:
        assert False, f"the strict one takes {wrong!r}"
found = unique(["b@x.sa", "A@x.sa", "wrong", "a@x.sa ", "B@X.sa", "c@x.sa"])
assert [e.value for e in found] == ["b@x.sa", "a@x.sa", "c@x.sa"], found
assert all(isinstance(e, Email) for e in found)
assert unique([]) == []` },
      [B('التعبير `[^@\\s]+@[^@\\s]+` مع `re.fullmatch`، ومعه `value == value.lower()`.', 'The pattern `[^@\\s]+@[^@\\s]+` with `re.fullmatch`, and also `value == value.lower()`.'), B('`dict.fromkeys(...)` يحذف التكرار ويحفظ الترتيب.', '`dict.fromkeys(...)` removes repeats and keeps the order.')],
      `import re
from dataclasses import dataclass

@dataclass(frozen=True)
class Email:
    value: str

    def __post_init__(self):
        if self.value != self.value.lower() or not re.fullmatch(r"[^@\\s]+@[^@\\s]+", self.value):
            raise ValueError(f"not an address: {self.value!r}")

    @classmethod
    def parse(cls, text):
        return cls(text.strip().lower())

def unique(texts):
    found = {}
    for text in texts:
        try:
            found[Email.parse(text)] = None
        except ValueError:
            continue
    return list(found)
`),
    D(B('السلة `frozen` لكنها تتغير من الداخل. أصلح `Basket`: لا يؤثر فيها تغيير القائمة التي صُنعت منها، و`add(name, price)` و`remove(name)` تعيدان سلة **جديدة**، وتصلح مفتاحاً في قاموس. `remove` لاسم غير موجود ترفع `KeyError`.', 'The basket is `frozen`, and yet it changes inside. Repair `Basket`: a change of the list it was made from does not touch it, `add(name, price)` and `remove(name)` return a **new** basket, and it can be the key of a dictionary. A `remove` of a name that is not there raises a `KeyError`.'),
      `from dataclasses import dataclass, field

@dataclass(frozen=True)
class Basket:
    lines: list = field(default_factory=list)

    @classmethod
    def of(cls, lines):
        return cls(lines)

    def add(self, name, price):
        self.lines.append((name, price))
        return self

    def remove(self, name):
        self.lines[:] = [line for line in self.lines if line[0] != name]
        return self

    @property
    def total(self):
        return sum(price for _, price in self.lines)
`,
      { test: `source = [("tea", 5)]
basket = Basket.of(source)
source.append(("ring", 900))
assert basket.total == 5, "the list of somebody else must not reach inside"
bigger = basket.add("rice", 20)
assert (basket.total, bigger.total) == (5, 25), "add gives a new one, and the old one stays"
smaller = bigger.remove("tea")
assert (bigger.total, smaller.total) == (25, 20)
try:
    basket.remove("gold")
except KeyError:
    pass
else:
    assert False, "remove of a name that is not there"
assert {basket: "yes"}[Basket.of([("tea", 5)])] == "yes"
assert Basket().total == 0 and Basket() == Basket.of([])
assert Basket.of(n for n in [("a", 1)]).total == 1` },
      [B('الحقل `lines: tuple = ()`، و`of` تصنع `cls(tuple(lines))`.', 'The field is `lines: tuple = ()`, and `of` makes `cls(tuple(lines))`.'), B('`replace(self, lines=(*self.lines, (name, price)))`.', '`replace(self, lines=(*self.lines, (name, price)))`.')],
      `from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Basket:
    lines: tuple = ()

    @classmethod
    def of(cls, lines):
        return cls(tuple(lines))

    def add(self, name, price):
        return replace(self, lines=(*self.lines, (name, price)))

    def remove(self, name):
        kept = tuple(line for line in self.lines if line[0] != name)
        if len(kept) == len(self.lines):
            raise KeyError(name)
        return replace(self, lines=kept)

    @property
    def total(self):
        return sum(price for _, price in self.lines)
`),
    D(B('حوّل الصنف الواحد إلى ثلاث حالات `frozen`: ‏`Open(number, total)` و`Paid(number, total, receipt)` و`Cancelled(number, reason)`. ثم `pay(order, receipt)` من المفتوح فقط، و`cancel(order, reason)` من المفتوح فقط (غيرهما `ValueError`)، و`owed(orders)`: مجموع ما لم يُدفع.', 'Turn the one class into three `frozen` states: `Open(number, total)`, `Paid(number, total, receipt)` and `Cancelled(number, reason)`. Then `pay(order, receipt)` works only from an open one, and so does `cancel(order, reason)` (anything else is a `ValueError`), and `owed(orders)` is the sum of what is not paid yet.'),
      `from dataclasses import dataclass

@dataclass
class Order:
    number: str
    total: int
    status: str = "open"
    receipt: str | None = None
    reason: str | None = None

def pay(order, receipt):
    order.status, order.receipt = "paid", receipt
    return order

def cancel(order, reason):
    order.status, order.reason = "cancelled", reason
    return order

def owed(orders):
    return sum(o.total for o in orders if not o.receipt)
`,
      { test: `first = Open("A-1", 90)
paid = pay(first, "R-5")
assert paid == Paid("A-1", 90, "R-5") and first == Open("A-1", 90), "a new object; the old one stays"
gone = cancel(Open("A-2", 40), "too late")
assert gone == Cancelled("A-2", "too late")
assert not hasattr(gone, "receipt") and not hasattr(first, "receipt"), "each state has only what belongs to it"
for wrong in (lambda: pay(paid, "R-6"), lambda: pay(gone, "R-7"), lambda: cancel(paid, "x"), lambda: cancel(gone, "x")):
    try:
        wrong()
    except ValueError:
        pass
    else:
        assert False, "only an open order can be paid or cancelled"
assert owed([first, paid, gone, Open("A-3", 10)]) == 100, "a cancelled order is not owed"
assert owed([]) == 0` },
      [B('`if not isinstance(order, Open): raise ValueError(...)`.', '`if not isinstance(order, Open): raise ValueError(...)`.'), B('`owed`: ‏`sum(o.total for o in orders if isinstance(o, Open))`.', '`owed`: `sum(o.total for o in orders if isinstance(o, Open))`.')],
      `from dataclasses import dataclass

@dataclass(frozen=True)
class Open:
    number: str
    total: int

@dataclass(frozen=True)
class Paid:
    number: str
    total: int
    receipt: str

@dataclass(frozen=True)
class Cancelled:
    number: str
    reason: str

def pay(order, receipt):
    if not isinstance(order, Open):
        raise ValueError(f"cannot pay {order}")
    return Paid(order.number, order.total, receipt)

def cancel(order, reason):
    if not isinstance(order, Open):
        raise ValueError(f"cannot cancel {order}")
    return Cancelled(order.number, reason)

def owed(orders):
    return sum(o.total for o in orders if isinstance(o, Open))
`),
    D(B('اكتب `Hours(start, end)` بالدقائق من منتصف الليل (النهاية غير داخلة). ارفض ما ليس بين 0 و1440، والنهاية التي ليست بعد البداية. ثم `overlaps(other)`، و`Hours.parse("09:00-10:30")`، و`free(day, taken)`: الفترات الفارغة داخل `day` بعد حجز `taken`، بالترتيب.', 'Write `Hours(start, end)`, in minutes from midnight (the end is not in it). Refuse what is not between 0 and 1440, and an end that is not after the start. Then `overlaps(other)`, `Hours.parse("09:00-10:30")`, and `free(day, taken)`: the empty parts of `day` once `taken` is booked, in order.'),
      `from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Hours:
    start: int
    end: int

def free(day, taken):
    return [day]
`,
      { test: `assert Hours.parse("09:00-10:30") == Hours(540, 630)
for wrong in ((600, 600), (700, 600), (-1, 5), (0, 1441)):
    try:
        Hours(*wrong)
    except ValueError:
        pass
    else:
        assert False, f"must be refused: {wrong}"
a, b, c = Hours(540, 600), Hours(600, 660), Hours(590, 610)
assert not a.overlaps(b) and not b.overlaps(a), "the end is not in it"
assert a.overlaps(c) and c.overlaps(b) and a.overlaps(a)
day = Hours.parse("09:00-17:00")
assert free(day, []) == [day]
assert free(day, [Hours.parse("12:00-13:00"), Hours.parse("09:00-10:00")]) == [Hours.parse("10:00-12:00"), Hours.parse("13:00-17:00")], "taken comes in any order"
assert free(day, [Hours.parse("08:00-10:00"), Hours.parse("09:30-11:00"), Hours.parse("16:00-18:00")]) == [Hours.parse("11:00-16:00")], "bookings that overlap or stick out"
assert free(day, [day]) == []
assert free(day, [Hours.parse("10:00-12:00"), Hours.parse("10:30-11:00")]) == [Hours.parse("09:00-10:00"), Hours.parse("12:00-17:00")], "one inside another"` },
      [B('`free`: ابدأ بـ `place = day.start`، ومر على `sorted(taken)`. إن كانت البداية بعد `place` فهناك فراغ.', '`free`: begin with `place = day.start`, and go through `sorted(taken)`. If a start is after `place`, there is an empty part.'), B('ثم `place = max(place, t.end)`. وانتبه لما هو خارج اليوم: `min(t.start, day.end)`.', 'Then `place = max(place, t.end)`. Mind what is outside of the day: `min(t.start, day.end)`.')],
      `from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Hours:
    start: int
    end: int

    def __post_init__(self):
        if not 0 <= self.start < self.end <= 1440:
            raise ValueError(f"not a part of a day: {self.start} to {self.end}")

    @classmethod
    def parse(cls, text):
        def minutes(clock):
            hour, minute = clock.split(":")
            return int(hour) * 60 + int(minute)
        start, end = text.split("-")
        return cls(minutes(start), minutes(end))

    def overlaps(self, other):
        return self.start < other.end and other.start < self.end

def free(day, taken):
    parts, place = [], day.start
    for t in sorted(taken):
        until = min(t.start, day.end)
        if until > place:
            parts.append(Hours(place, until))
        place = max(place, t.end)
    if place < day.end:
        parts.append(Hours(place, day.end))
    return parts
`)
  ],
  code: [
    C(B('قالب جاهز: مبلغ بالهللات', 'A ready template: an amount in halalas'), `from dataclasses import dataclass
from decimal import ROUND_HALF_UP, Decimal

@dataclass(frozen=True, slots=True, order=True)
class Riyals:
    halalas: int

    @classmethod
    def parse(cls, text):
        return cls(int((Decimal(text.replace(",", "")) * 100).quantize(Decimal(1), ROUND_HALF_UP)))

    def __add__(self, other):
        return Riyals(self.halalas + other.halalas) if isinstance(other, Riyals) else NotImplemented

    def vat(self, rate="0.15"):
        return Riyals(int((self.halalas * Decimal(rate)).quantize(Decimal(1), ROUND_HALF_UP)))

    def __str__(self):
        return f"{Decimal(self.halalas) / 100:,.2f}"

price = Riyals.parse("1,250.50")
print(price, price.vat(), price + price.vat())`),
    C(B('قالب جاهز: صنف لكل حالة، ومعه اسم للحفظ', 'A ready template: a class for each state, with a name to store it'), `from dataclasses import asdict, dataclass

@dataclass(frozen=True)
class Waiting:
    number: str

@dataclass(frozen=True)
class Sent:
    number: str
    tracking: str

STATES = {"waiting": Waiting, "sent": Sent}
NAMES = {state: name for name, state in STATES.items()}

def to_row(order):
    return {"state": NAMES[type(order)], **asdict(order)}

def from_row(row):
    row = dict(row)
    return STATES[row.pop("state")](**row)

row = to_row(Sent("A-7", "SM-1"))
print(row, from_row(row) == Sent("A-7", "SM-1"))`)
  ],
  words: [
    W('value object', 'كائن يُعرف بقيمته، لا هوية له', 'An object that is known by its value, and has no identity', 'Money is a value object: any five riyals will do.'),
    W('__post_init__', 'دالة تعمل بعد صنع الكائن مباشرة', 'The method that runs right after the object is made', 'The check is in __post_init__.'),
    W('entity', 'شيء له هوية تبقى وإن تغيرت صفاته', 'A thing whose identity stays, even when its data change', 'A customer is an entity; a phone number is not.'),
    W('slots', 'قائمة حقول ثابتة لا يضاف إليها', 'A fixed list of fields, to which nothing is added', 'With slots, a misspelled field is an error.'),
    W('impossible state', 'حالة لا يجوز أن توجد', 'A state that must never exist', 'A sent order without a number is an impossible state.'),
    W('unit', 'وحدة القياس', 'What a number is counted in', 'The unit is halalas, and not riyals.')
  ],
  read: [
    R('dataclasses', 'https://docs.python.org/3/library/dataclasses.html', 'كل الخيارات، وفيها فصل عن frozen وعن الوراثة', 'All of the options, with a part on frozen and one on inheritance'),
    R('PEP 636: match with classes', 'https://peps.python.org/pep-0636/#adding-a-ui-matching-objects', 'كيف تقرأ match حقول الكائن، بمثال متدرج', 'How a match reads the fields of an object, with an example that grows')
  ],
  challenge: B('اختر أكثر رقم خطراً في برنامجك (مبلغ، أو كمية، أو وزن)، واجعله نوعاً خاصاً في كل الكود، من القراءة إلى الطباعة. كم مكاناً كان يخمن الوحدة؟',
    'Choose the most dangerous number in your program (an amount, a quantity, a weight), and give it a type of its own through all of the code, from reading to printing. In how many places was the unit a guess?'),
  quiz: [
    Q(B('أي هذه يصلح `value object`؟', 'Which of these is a good value object?'), [B('مدة لها بداية ونهاية', 'A period with a start and an end'), B('عميل له حساب ورصيد', 'A customer with an account'), B('طلب يتغير كل ساعة', 'An order that changes hourly'), B('اتصال بقاعدة البيانات', 'A connection to a database')], B('المدة تُعرف بقيمتها، ولا تتغير. والعميل والطلب لهما هوية تبقى.', 'A period is known by its value, and does not change. A customer and an order have an identity that stays.')),
    Q(B('أين تنظف جوالاً كتبه إنسان، في صنف `frozen`؟', 'In a `frozen` class, where do you clean a phone number that a person typed?'), [B('في صانع `@classmethod`', 'In a maker, a `@classmethod`'), B('في `__post_init__` بـ `self.x =`', 'In `__post_init__`, with `self.x =`'), B('في كل دالة تستعمله', 'In each function that uses it'), B('في `__repr__` عند العرض', 'In the `__repr__`, when it shows')], B('الصانع متسامح وينظف، و`__post_init__` صارم ويفحص. والكتابة على الحقل ترفع FrozenInstanceError.', 'The maker is gentle and cleans; the `__post_init__` is strict and checks. Writing to the field raises a FrozenInstanceError.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Team:\n    names: list\n\nteam = Team(["Sara"])\nteam.names.append("Omar")\nprint(len(team.names))\n```', 'What does this print?\n\n```\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Team:\n    names: list\n\nteam = Team(["Sara"])\nteam.names.append("Omar")\nprint(len(team.names))\n```'), ['`2`', '`1`', '`FrozenInstanceError`', '`TypeError`'], B('frozen يمنع تبديل الحقل، لا تغيير القائمة التي فيه. استعمل tuple.', 'The frozen stops a new value in the field, and not a change of the list in it. Use a tuple.'), 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Team:\n    names: list\nteam = Team(["Sara"])\nteam.names.append("Omar")\nprint(len(team.names))'),
    Q(B('صنف فيه `status` وستة حقول `| None`. ما أكبر مشكلة فيه؟', 'A class has a `status` and six fields that are `| None`. What is its biggest problem?'), [B('يقبل أشكالاً لا تحدث أبداً', 'It takes shapes that never happen'), B('يأخذ ذاكرة أكثر من غيره', 'It takes more memory than others'), B('لا يعمل مع `match`', 'It does not work with `match`'), B('لا يُحفظ في قاعدة بيانات', 'It cannot be stored in a database')], B('مثل طلب وصل بلا تاريخ. فيكتب الجميع is None خوفاً. صنف لكل حالة يزيلها.', 'Such as an order that arrived without a date. So everybody writes is None to be safe. One class for each state removes them.')),
    Q(B('`Money(500) + 5` في الدرس ترفع `TypeError`، والدالة تعيد `NotImplemented`. من رفعه؟', 'In the lesson `Money(500) + 5` raises a `TypeError`, though the method returns `NotImplemented`. Who raised it?'), [B('بايثون، بعد أن جرب الطرفين', 'Python, after asking both sides'), B('`@dataclass` عند قراءة الملف', '`@dataclass`, when reading the file'), B('`int` لأنه لا يعرف الجمع', '`int`, because it cannot add'), B('`frozen` لأنه يمنع التغيير', '`frozen`, because it stops changes')], B('القيمة NotImplemented تعني «لا أعرف، اسأل الآخر». وحين لا يعرف أحد يرفع بايثون الخطأ برسالته المعروفة.', 'The value NotImplemented means “I do not know, ask the other one”. When neither knows, Python raises the error with its well-known message.')),
    Q(B('متى تكتفي بـ `StrEnum` للحالة بدلاً من صنف لكل حالة؟', 'When is a `StrEnum` enough for the state, without a class for each?'), [B('حين لا تختلف الحقول بينها', 'When the fields do not differ'), B('حين تزيد الحالات على ثلاث', 'With more than three states'), B('حين يكون الصنف `frozen`', 'When the class is `frozen`'), B('حين تُحفظ في JSON', 'When it is stored as JSON')], B('الأصناف تنفع حين يكون لكل حالة بيانات خاصة. وإلا فهي كود زائد.', 'The classes help when each state has data of its own. If not, they are only more code.')),
    T(B('أكمل اسم الدالة التي تصنع نسخة معدلة من كائن `frozen`: ‏`____(order, city="Jeddah")`', 'Complete the name of the function that makes a changed copy of a `frozen` object: `____(order, city="Jeddah")`'), ['replace', 'dataclasses.replace'], B('وتعمل معها `__post_init__` من جديد، فالنسخة مفحوصة. وفي بايثون 3.13 وما بعده: `copy.replace` لأنواع أكثر.', 'The `__post_init__` runs again with it, so the copy is checked. From Python 3.13 on there is `copy.replace`, for more types.')),
    T(B('ما الرقم المطبوع؟\n\n```\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Money:\n    halalas: int\n    currency: str = "SAR"\n\nprint(len({Money(5), Money(5), Money(5, "USD"), Money(7)}))\n```', 'Which number is printed?\n\n```\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Money:\n    halalas: int\n    currency: str = "SAR"\n\nprint(len({Money(5), Money(5), Money(5, "USD"), Money(7)}))\n```'), ['3'], B('الأولان متساويان في كل الحقول، فهما واحد في المجموعة.', 'The first two are equal in all of the fields, so they are one in the set.'), null, 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Money:\n    halalas: int\n    currency: str = "SAR"\nprint(len({Money(5), Money(5), Money(5, "USD"), Money(7)}))'),
    O(B('رتّب ما يحدث عند `Phone.parse("055 123 4567")`.', 'Put in order what happens at `Phone.parse("055 123 4567")`.'), [B('تُحذف المسافات', 'The spaces are taken away'), B('يضاف مفتاح الدولة', 'The country code is added'), B('`cls(...)`', '`cls(...)`'), B('يفحص `__post_init__`', 'The `__post_init__` checks'), B('يعود كائن صحيح', 'A right object comes back')], B('من ينادي `Phone(...)` مباشرة يبدأ من الخطوة الثالثة، فلا يفلت من الفحص أحد.', 'Whoever calls `Phone(...)` directly begins at the third step, and so nobody gets around the check.'))
  ]
};
