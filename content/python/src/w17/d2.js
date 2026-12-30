// Python week 17, day 2 — special methods: how an object prints, when two are equal, order and operators, @property, and what belongs to the class and not to the object.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كائنات تتصرف كأنها من بايثون', 'Objects that behave like Python’s own'),
  goal: B('تجعل كائنك يُطبع بوضوح، ويُقارن، ويُرتب، ويُجمع، وتعرف ما يخص الكائن وما يخص الصنف كله.',
    'You make your object print clearly, compare, sort and add up, and know what belongs to one object and what to the whole class.'),
  learn: [
    L(B('`__repr__` أولاً', '`__repr__` first'),
      B('`print(sara)` تطبع `<__main__.Customer object at 0x7f...>`. لا تقول شيئاً. وحين يكون عندك قائمة فيها خمسون كائناً وخطأ في واحد منها، تتمنى أن تراها.\n\nالدوال التي اسمها بين شرطتين وشرطتين، مثل `__init__`، يناديها **بايثون** في مواقف معينة، لا أنت. واسمها **الدوال الخاصة**.\n\n- `__repr__`: نص **للمبرمج**. يظهر في القوائم، ورسائل الخطأ، و`print(f"{x!r}")`. والأفضل أن يشبه السطر الذي يصنع الكائن: `Money(\'12.50\', \'SAR\')`.\n- `__str__`: نص **للمستخدم**. يظهر مع `print(x)` و`f"{x}"`. إذا لم تكتبها، استعملت بايثون `__repr__`.\n\n**ابدأ بـ `__repr__` في كل صنف.** سطر واحد يوفر عليك ساعات. واستعمل `!r` داخلها، فتظهر علامات التنصيص حول النص، وتفرق بين `5` و`\'5\'`.\n\nولا تضع فيها سراً: كلمة مرور في `__repr__` تصل إلى السجل عند أول خطأ.',
        '`print(sara)` prints `<__main__.Customer object at 0x7f...>`. It says nothing. When you have a list of fifty objects with a mistake in one of them, you wish you could see them.\n\nMethods with two underscores on each side of their name, such as `__init__`, are called by **Python** in certain situations, and not by you. They are the **special methods**.\n\n- `__repr__`: a text **for the programmer**. It shows in lists, in error messages, and in `print(f"{x!r}")`. It is best when it looks like the line that makes the object: `Money(\'12.50\', \'SAR\')`.\n- `__str__`: a text **for the user**. It shows with `print(x)` and `f"{x}"`. If you do not write it, Python uses `__repr__`.\n\n**Start with a `__repr__` in every class.** One line saves you hours. Use `!r` inside it, so that a text has its quotes, and you can tell `5` from `\'5\'`.\n\nDo not put a secret in it: a password in a `__repr__` gets into the log with the first error.'),
      `from decimal import Decimal

class Plain:
    def __init__(self, amount):
        self.amount = amount

class Money:
    def __init__(self, amount, currency="SAR"):
        self.amount, self.currency = Decimal(amount), currency

    def __repr__(self):
        return f"Money({str(self.amount)!r}, {self.currency!r})"

    def __str__(self):
        return f"{self.amount:,.2f} {self.currency}"

print(repr(Plain(5)).split(" at ")[0], "...")
price = Money("1249.5")
print(price)
print(f"to pay: {price}")
print(f"for the log: {price!r}")
print([Money(5), Money(7, "USD")])          # a list shows the repr of each one
print(eval(repr(price)).amount == price.amount)`,
      B('`__repr__` تطبع بدل أن تعيد نصاً: `print(...)` داخلها تعطي `TypeError: __repr__ returned non-string`.', 'A `__repr__` that prints and does not return a text: a `print(...)` in it gives `TypeError: __repr__ returned non-string`.'), { run: 1 }),
    L(B('متى يتساوى كائنان؟', 'When are two objects equal?'),
      B('دون أن تقول شيئاً، `Money(5) == Money(5)` تعطي `False`: كائنان مختلفان في الذاكرة. اكتب `__eq__` لتقول ما معنى التساوي عندك.\n\nوللسؤال نوعان من الأشياء:\n\n- **قيمة**: المال، والتاريخ، والعنوان. خمسة ريالات تساوي خمسة ريالات. التساوي بالمحتوى كله.\n- **شيء له هوية**: عميل، وطلب. يغير اسمه ويبقى هو. التساوي برقمه، أو لا تكتب `__eq__` أصلاً.\n\n**وإذا كان الطرف الآخر من نوع لا تعرفه**، فأعد `NotImplemented` ولا ترفع خطأ. فتسأل بايثون الطرف الآخر، ثم تقول `False`.\n\n**والأثر الجانبي المهم:** حين تكتب `__eq__`، لا يصلح الكائن مفتاحاً في قاموس ولا عضواً في `set`: `unhashable type`. والسبب أن المفتاح يجب ألا يتغير. إذا كان كائنك لا يتغير بعد صنعه، فأضف `__hash__` من القيم نفسها. وغداً `@dataclass(frozen=True)` تكتب الاثنين عنك.',
        'With nothing said, `Money(5) == Money(5)` gives `False`: they are two different objects in memory. Write `__eq__` to say what equal means for you.\n\nThere are two kinds of things here:\n\n- **A value**: money, a date, an address. Five riyals are equal to five riyals. All of the content decides.\n- **A thing with an identity**: a customer, an order. It changes its name and is still the same. Its number decides, or you do not write `__eq__` at all.\n\n**If the other side is of a kind that you do not know**, return `NotImplemented` and do not raise an error. Python then asks the other side, and after that says `False`.\n\n**The side effect that matters:** when you write `__eq__`, the object cannot be a key in a dictionary nor a member of a `set`: `unhashable type`. The reason is that a key must not change. If your object does not change after it is made, add a `__hash__` from the same values. Tomorrow `@dataclass(frozen=True)` writes both for you.'),
      `class Money:
    def __init__(self, amount, currency="SAR"):
        self.amount, self.currency = amount, currency

    def __repr__(self):
        return f"Money({self.amount}, {self.currency!r})"

    def __eq__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return (self.amount, self.currency) == (other.amount, other.currency)

print(Money(5) == Money(5), Money(5) is Money(5), Money(5) != Money(5, "USD"))
print(Money(5) == 5, Money(5) == "5")
print(Money(5) in [Money(3), Money(5)], [Money(3), Money(5)].index(Money(5)))
try:
    {Money(5): "a coin"}
except TypeError as e:
    print(e)

class Coin(Money):
    __eq__ = Money.__eq__
    def __hash__(self):
        return hash((self.amount, self.currency))       # the same values as __eq__

print(len({Coin(5), Coin(5), Coin(10)}))`,
      B('`__hash__` لكائن تتغير قيمه. تضعه في `set`، ثم تغيره، فلا تجده فيها ولا تستطيع حذفه.', 'A `__hash__` for an object whose values change. You put it in a `set`, then change it, and can neither find it there nor remove it.'), { run: 1 }),
    L(B('الترتيب والعمليات', 'Order and operators'),
      B('الرموز نفسها دوال خاصة، تكتبها فيعمل الرمز مع كائنك:\n\n| تكتب | يعمل |\n|---|---|\n| `__lt__` | `a < b` و`sorted()` و`min()` |\n| `__add__` | `a + b` |\n| `__len__` | `len(x)` و`if x:` |\n| `__contains__` | `item in x` |\n| `__iter__` | `for item in x` و`list(x)` |\n\n`sorted` تكفيها `__lt__` وحدها. وإذا أردت `<=` و`>` أيضاً، فضع `@total_ordering` من `functools` فوق الصنف، وتكمل الباقي من `__lt__` و`__eq__`.\n\n**و`__add__` تعيد كائناً جديداً** ولا تغير أياً من الطرفين، كما أن `2 + 3` لا تغير 2. وهي مكان جيد لقاعدة: ريال زائد دولار خطأ، لا رقم.\n\n**و`sum()` تبدأ من 0**، فتحسب `0 + Money(5)` أولاً. أعطها بداية من نوعك: `sum(prices, Money(0))`.\n\n**ولا تتجاوز المعنى.** `basket + item` مفهومة. أما `customer + 5` بمعنى «زد رصيده» فلغز. إذا احتاج الرمز إلى شرح، فاكتب دالة لها اسم.',
        'The signs are special methods too. You write them, and the sign works with your object:\n\n| You write | It works |\n|---|---|\n| `__lt__` | `a < b`, `sorted()` and `min()` |\n| `__add__` | `a + b` |\n| `__len__` | `len(x)` and `if x:` |\n| `__contains__` | `item in x` |\n| `__iter__` | `for item in x` and `list(x)` |\n\nFor `sorted` the `__lt__` is enough. If you want `<=` and `>` as well, put `@total_ordering` of `functools` above the class, and it works out the rest from `__lt__` and `__eq__`.\n\n**`__add__` returns a new object** and changes neither side, just as `2 + 3` does not change 2. It is a good place for a rule: a riyal plus a dollar is an error, not a number.\n\n**`sum()` starts from 0**, so it works out `0 + Money(5)` first. Give it a start of your own kind: `sum(prices, Money(0))`.\n\n**Do not go past the meaning.** `basket + item` is clear. But `customer + 5` for “add to the balance” is a riddle. If the sign needs an explanation, write a method with a name.'),
      `from functools import total_ordering

@total_ordering
class Money:
    def __init__(self, amount, currency="SAR"):
        self.amount, self.currency = amount, currency

    def __repr__(self):
        return f"{self.amount} {self.currency}"

    def _same(self, other):
        if not isinstance(other, Money):
            return False
        if other.currency != self.currency:
            raise ValueError(f"{self.currency} with {other.currency}")
        return True

    def __eq__(self, other):
        return isinstance(other, Money) and (self.amount, self.currency) == (other.amount, other.currency)

    def __lt__(self, other):
        return self.amount < other.amount if self._same(other) else NotImplemented

    def __add__(self, other):
        return Money(self.amount + other.amount, self.currency) if self._same(other) else NotImplemented

prices = [Money(30), Money(5), Money(12)]
print(sorted(prices), min(prices), Money(5) >= Money(4))
print(sum(prices, Money(0)), prices)
for wrong in (lambda: Money(5) + Money(5, "USD"), lambda: Money(5) + 5, lambda: sum(prices)):
    try:
        wrong()
    except (ValueError, TypeError) as e:
        print(type(e).__name__, "|", e)

class Shelf:
    def __init__(self, *names):
        self._names = list(names)
    def __len__(self):
        return len(self._names)
    def __contains__(self, name):
        return name.lower() in (n.lower() for n in self._names)
    def __iter__(self):
        return iter(self._names)

shelf = Shelf("Pen", "Bag")
print(len(shelf), "pen" in shelf, [n.upper() for n in shelf], bool(Shelf()))`,
      B('`__len__` تعيد صفراً فيصير الكائن «خطأ» في `if`. اكتب `if basket is not None` إذا كان هذا ما تعنيه.', 'A `__len__` that returns zero makes the object false in an `if`. Write `if basket is not None` if that is what you mean.'), { run: 1 }),
    L(B('`@property`: قيمة تُحسب وتُحرس', '`@property`: a value worked out and guarded'),
      B('`order.total()` أم `order.total`؟ المجموع في نظر من يستعمله **صفة** من صفات الطلب. ضع `@property` فوق الدالة، فتُقرأ بلا أقواس، وتُحسب في كل مرة، فلا تصير قديمة.\n\nوما لم تكتب له `setter`، لا يُكتب: `order.total = 5` ترفع `AttributeError`. وهذا ما تريده لقيمة محسوبة.\n\n**و`@qty.setter`** تحرس الكتابة: تُنادى كلما كتب أحد `order.qty = -1`. والقيمة الحقيقية في `_qty`.\n\n**والفائدة الكبرى:** تبدأ بصفة عادية `self.qty = qty`. وبعد شهر تحتاج إلى فحص، فتحولها إلى `property`، ولا يتغير سطر واحد عند من يستعمل الصنف. ولهذا لا نكتب `get_qty()` و`set_qty()` في بايثون «احتياطاً».\n\n**ومتى لا تستعملها؟** إذا كان الحساب بطيئاً، أو يطلب من الشبكة، أو قد يفشل كثيراً. من يكتب `x.report` لا يتوقع أن ينتظر عشر ثوان. اكتب دالة باسم فعل: `x.load_report()`.',
        'Is it `order.total()` or `order.total`? For whoever uses it, the total is an **attribute** of the order. Put `@property` above the method, and it is read with no brackets and worked out each time, so it never gets old.\n\nAs long as you write no `setter` for it, it cannot be written: `order.total = 5` raises an `AttributeError`. This is what you want for a value that is worked out.\n\n**And `@qty.setter`** guards the writing: it is called whenever someone writes `order.qty = -1`. The real value is in `_qty`.\n\n**The great use of it:** you start with a plain attribute, `self.qty = qty`. A month later you need a check, so you turn it into a `property`, and not one line changes for whoever uses the class. This is why in Python we do not write `get_qty()` and `set_qty()` “just in case”.\n\n**When do you not use it?** If the work is slow, asks the network, or often fails. Whoever writes `x.report` does not expect to wait ten seconds. Write a method named with a verb: `x.load_report()`.'),
      `class Line:
    def __init__(self, name, price, qty):
        self.name, self.price = name, price
        self.qty = qty                       # goes through the setter below

    @property
    def qty(self):
        return self._qty

    @qty.setter
    def qty(self, value):
        if not isinstance(value, int) or value < 1:
            raise ValueError(f"{self.name}: a quantity is a whole number from 1 up, not {value!r}")
        self._qty = value

    @property
    def total(self):
        return self.price * self.qty

line = Line("Pen", 5, 3)
print(line.total)
line.qty = 10                                # total is never old
print(line.total)
for wrong in (0, "4"):
    try:
        line.qty = wrong
    except ValueError as e:
        print(e)
try:
    line.total = 1
except AttributeError as e:
    print(e)
try:
    Line("Bag", 130, -1)
except ValueError as e:
    print(e)`,
      B('`self.qty = value` داخل `setter` نفسها تناديها من جديد بلا نهاية: `RecursionError`. الشرطة في `self._qty` هي الفرق.', '`self.qty = value` inside the `setter` itself calls it again for ever: a `RecursionError`. The underscore in `self._qty` is the difference.'), { run: 1 }),
    L(B('ما يخص الصنف كله', 'What belongs to the whole class'),
      B('سطر داخل الصنف وخارج الدوال، مثل `VAT = Decimal("0.15")`، صفة **للصنف**: نسخة واحدة يراها كل الكائنات. مناسبة للثوابت: نسبة، وحد أعلى، واسم.\n\nحين تقرأ `line.VAT` تبحث بايثون في الكائن أولاً، ثم في صنفه. وحين **تكتب** `line.VAT = 0` لا يتغير الصنف، بل تصنع صفة جديدة لهذا الكائن وحده، تغطي صفة الصنف.\n\n**والفخ الشهير: قائمة في جسم الصنف.**\n\n```\nclass Basket:\n    items = []\n```\n\nكل السلال تشترك في قائمة واحدة. تضيف سارة قلماً، فيظهر في سلة عمر. وهو قريب من فخ القيمة الافتراضية في الأسبوع السادس. ما يتغير مكانه `__init__`.\n\n**و`@classmethod`** دالة للصنف: أول معاملاتها الصنف نفسه، واسمه `cls`. وأشهر استعمال لها **طريق ثان لصنع الكائن**: `Line.from_text("Pen;5;3")`، و`date.today()`، و`dict.fromkeys()`. ونتوسع فيها في اليوم الخامس.',
        'A line inside the class and outside of its methods, such as `VAT = Decimal("0.15")`, is an attribute **of the class**: one copy that all the objects see. It fits constants: a rate, an upper limit, a name.\n\nWhen you read `line.VAT`, Python looks in the object first and then in its class. When you **write** `line.VAT = 0`, the class does not change: you make a new attribute for this object alone, which covers that of the class.\n\n**The famous trap: a list in the body of the class.**\n\n```\nclass Basket:\n    items = []\n```\n\nAll the baskets share one list. Sara adds a pen, and it shows in the basket of Omar. It is near to the trap of the default value in week 6. What changes belongs in `__init__`.\n\n**A `@classmethod`** is a method of the class: its first parameter is the class itself, called `cls`. Its best known use is **a second way to make an object**: `Line.from_text("Pen;5;3")`, `date.today()` and `dict.fromkeys()`. There is more of it on day 5.'),
      `from decimal import Decimal

class Line:
    VAT = Decimal("0.15")                          # one for all

    def __init__(self, name, price, qty=1):
        self.name, self.price, self.qty = name, Decimal(price), qty

    @classmethod
    def from_text(cls, text):
        name, price, qty = text.split(";")
        return cls(name.strip(), price, int(qty))

    def with_vat(self):
        return self.price * self.qty * (1 + self.VAT)

pen, bag = Line.from_text("Pen; 5; 3"), Line("Bag", "130")
print(pen.with_vat(), bag.with_vat())
bag.VAT = Decimal(0)                               # covers it for this object only
print(pen.with_vat(), bag.with_vat(), Line.VAT, "VAT" in vars(pen), "VAT" in vars(bag))

class Shared:
    items = []                                     # the trap
    def add(self, x):
        self.items.append(x)

a, b = Shared(), Shared()
a.add("pen")
print("basket b:", b.items, a.items is b.items)`,
      B('عداد مشترك بـ `self.made += 1`. تقرأ من الصنف وتكتب في الكائن، فيبقى العداد كما هو. اكتب `Line.made += 1`.', 'A shared counter with `self.made += 1`. It reads from the class and writes in the object, so the counter stays as it is. Write `Line.made += 1`.'), { run: 1 })
  ],
  practice: [
    P('أضف `__repr__` إلى صنف `Customer` من أمس، واطبع قائمة فيها ثلاثة عملاء.', 'Add a `__repr__` to yesterday’s class `Customer`, and print a list of three customers.', 'ترى الثلاثة في سطر واحد. قارن بما كان أمس.', 'You see all three on one line. Compare it with yesterday.'),
    P('احذف `!r` من `__repr__` في `Money` واطبع `Money("5")`.', 'Take the `!r` out of the `__repr__` of `Money` and print `Money("5")`.', '`Money(5, SAR)`: لا تعرف هل كانت 5 نصاً أم عدداً.', '`Money(5, SAR)`: you cannot tell whether the 5 was a text or a number.'),
    P('اكتب `Money(5) == Money(5)` قبل `__eq__` وبعدها.', 'Write `Money(5) == Money(5)` before `__eq__` and after it.', '`False` ثم `True`.', '`False` and then `True`.'),
    P('جرّب `sorted([Money(5), Money(3, "USD")])`.', 'Try `sorted([Money(5), Money(3, "USD")])`.', '`ValueError` فيها العملتان. خير من ترتيب بلا معنى.', 'A `ValueError` with both currencies. It is better than an order with no meaning.'),
    P('حوّل `total()` في سلة أمس إلى `@property`، وانظر ما ينكسر.', 'Turn `total()` in yesterday’s basket into a `@property`, and look at what breaks.', '`basket.total()` صارت `TypeError: ... is not callable`. احذف الأقواس عند من يستعملها.', '`basket.total()` is now a `TypeError: ... is not callable`. Take the brackets away where it is used.'),
    P('اكتب `items = []` في جسم الصنف عمداً، واصنع سلتين.', 'Write `items = []` in the body of the class on purpose, and make two baskets.', 'ما تضيفه إلى الأولى يظهر في الثانية. انقلها إلى `__init__` وأعد.', 'What you add to the first shows in the second. Move it to `__init__` and try again.')
  ],
  drills: [
    D(B('اكتب الصنف `Temp(celsius)`: `repr` تعطي `Temp(21.5)`، و`str` تعطي `21.5°C` برقم عشري واحد دائماً. و`fahrenheit` صفة محسوبة لا تُكتب.', 'Write the class `Temp(celsius)`: its `repr` gives `Temp(21.5)`, and its `str` gives `21.5°C`, always with one decimal place. `fahrenheit` is an attribute that is worked out and cannot be written.'),
      'class Temp:\n    def __init__(self, celsius):\n        self.celsius = celsius\n',
      { test: 't = Temp(21.5)\nassert repr(t) == "Temp(21.5)" and str(Temp(20)) == "20.0°C", (repr(t), str(Temp(20)))\nassert f"{[t]}" == "[Temp(21.5)]"\nassert Temp(100).fahrenheit == 212 and Temp(-40).fahrenheit == -40\nt.celsius = 0\nassert t.fahrenheit == 32, "worked out each time"\ntry:\n    t.fahrenheit = 5\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("it must not be written")' },
      [B('`f"Temp({self.celsius!r})"` و`f"{self.celsius:.1f}°C"`', '`f"Temp({self.celsius!r})"` and `f"{self.celsius:.1f}°C"`'), B('`@property` فوق `def fahrenheit(self):`', '`@property` above `def fahrenheit(self):`')],
      'class Temp:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    def __repr__(self):\n        return f"Temp({self.celsius!r})"\n\n    def __str__(self):\n        return f"{self.celsius:.1f}°C"\n\n    @property\n    def fahrenheit(self):\n        return self.celsius * 9 / 5 + 32\n'),
    D(B('اكتب الصنف `Money(amount, currency="SAR")`: التساوي بالمبلغ والعملة معاً، والجمع يعيد كائناً جديداً ويرفع `ValueError` مع عملة أخرى. والمقارنة بغير `Money` تعطي `False`، والجمع معه يعطي `TypeError`.', 'Write the class `Money(amount, currency="SAR")`: two are equal by amount and currency together. Adding returns a new object, and raises a `ValueError` with another currency. Comparing with something that is not `Money` gives `False`, and adding it gives a `TypeError`.'),
      'class Money:\n    def __init__(self, amount, currency="SAR"):\n        self.amount, self.currency = amount, currency\n\n    def __add__(self, other):\n        self.amount += other.amount\n        return self\n',
      { test: 'a, b = Money(5), Money(7)\nc = a + b\nassert c == Money(12) and a == Money(5) and b == Money(7), "a and b must not change"\nassert Money(5) != Money(5, "USD") and not (Money(5) == 5)\nassert sum([a, b, c], Money(0)) == Money(24)\nfor other, kind in ((Money(1, "USD"), ValueError), (1, TypeError)):\n    try:\n        a + other\n    except kind:\n        pass\n    else:\n        raise AssertionError(f"{kind.__name__} expected")' },
      [B('`return NotImplemented` إذا لم يكن الطرف الآخر `Money`.', '`return NotImplemented` if the other side is not `Money`.'), B('`return Money(self.amount + other.amount, self.currency)`', '`return Money(self.amount + other.amount, self.currency)`')],
      'class Money:\n    def __init__(self, amount, currency="SAR"):\n        self.amount, self.currency = amount, currency\n\n    def __eq__(self, other):\n        if not isinstance(other, Money):\n            return NotImplemented\n        return (self.amount, self.currency) == (other.amount, other.currency)\n\n    def __add__(self, other):\n        if not isinstance(other, Money):\n            return NotImplemented\n        if other.currency != self.currency:\n            raise ValueError(f"{self.currency} with {other.currency}")\n        return Money(self.amount + other.amount, self.currency)\n'),
    D(B('إصدارات البرامج: `Version("1.10.0")` أحدث من `Version("1.9.2")`. اكتب الصنف حتى تعمل `sorted` و`max` و`==`، و`str` تعيد النص الأصلي. و`"1.2"` تساوي `"1.2.0"`.', 'Program versions: `Version("1.10.0")` is newer than `Version("1.9.2")`. Write the class so that `sorted`, `max` and `==` work, and `str` returns the original text. `"1.2"` is equal to `"1.2.0"`.'),
      'class Version:\n    def __init__(self, text):\n        self.text = text\n\n    def __lt__(self, other):\n        return self.text < other.text\n',
      { test: 'v = [Version(t) for t in ("1.10.0", "1.9.2", "2.0", "1.9")]\nassert [str(x) for x in sorted(v)] == ["1.9", "1.9.2", "1.10.0", "2.0"], [str(x) for x in sorted(v)]\nassert str(max(v)) == "2.0"\nassert Version("1.2") == Version("1.2.0") and Version("1.2") != Version("1.2.1")\nassert not Version("1.2") < Version("1.2.0")' },
      [B('حوّل النص إلى ثلاثة أعداد: `[int(p) for p in text.split(".")]`، وأكمل بأصفار.', 'Turn the text into three numbers, `[int(p) for p in text.split(".")]`, and fill up with zeros.'), B('الصفوف (`tuple`) تُقارن عنصراً بعد عنصر.', 'A `tuple` is compared item after item.')],
      'class Version:\n    def __init__(self, text):\n        self.text = text\n        parts = [int(p) for p in text.split(".")]\n        self.key = tuple(parts + [0] * (3 - len(parts)))\n\n    def __str__(self):\n        return self.text\n\n    def __eq__(self, other):\n        return self.key == other.key if isinstance(other, Version) else NotImplemented\n\n    def __lt__(self, other):\n        return self.key < other.key if isinstance(other, Version) else NotImplemented\n'),
    D(B('اكتب الصنف `Percent(value)`: `value` عدد من 0 إلى 100، ويُفحص عند الصنع وعند كل تغيير، ويرفع `ValueError`. و`of(amount)` تعيد النسبة من المبلغ. وتغيير مرفوض لا يمس القيمة القديمة.', 'Write the class `Percent(value)`: `value` is a number from 0 to 100, checked when it is made and at every change, and it raises a `ValueError`. `of(amount)` returns that part of an amount. A change that is refused does not touch the old value.'),
      'class Percent:\n    def __init__(self, value):\n        if not 0 <= value <= 100:\n            raise ValueError(value)\n        self.value = value\n\n    def of(self, amount):\n        return amount * self.value / 100\n',
      { test: 'p = Percent(15)\nassert p.of(200) == 30 and p.value == 15\np.value = 100\nassert p.of(8) == 8\nfor wrong in (-1, 100.5):\n    try:\n        p.value = wrong\n    except ValueError:\n        assert p.value == 100\n    else:\n        raise AssertionError(f"{wrong} was accepted")\ntry:\n    Percent(101)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("checked when it is made too")' },
      [B('`@property` للقراءة، و`@value.setter` للكتابة، والقيمة في `_value`.', '`@property` for reading, `@value.setter` for writing, and the value itself in `_value`.'), B('`self.value = value` في `__init__` تمر بالفحص نفسه.', '`self.value = value` in `__init__` goes through the same check.')],
      'class Percent:\n    def __init__(self, value):\n        self.value = value\n\n    @property\n    def value(self):\n        return self._value\n\n    @value.setter\n    def value(self, value):\n        if not 0 <= value <= 100:\n            raise ValueError(f"not from 0 to 100: {value}")\n        self._value = value\n\n    def of(self, amount):\n        return amount * self.value / 100\n'),
    D(B('أصلح `Ticket`: لكل تذكرة رقم متتال يبدأ من 1، والوسوم `tags` تختلط بين التذاكر. و`len(ticket)` عدد وسومها، و`"urgent" in ticket` تسأل عن وسم.', 'Repair `Ticket`: each ticket has a running number from 1 on, and the `tags` get mixed between tickets. `len(ticket)` is the number of its tags, and `"urgent" in ticket` asks about a tag.'),
      'class Ticket:\n    last = 0\n    tags = []\n\n    def __init__(self, title):\n        self.title = title\n        self.last += 1\n        self.number = self.last\n\n    def tag(self, name):\n        self.tags.append(name)\n',
      { test: 'a, b, c = Ticket("A"), Ticket("B"), Ticket("C")\nassert [t.number for t in (a, b, c)] == [1, 2, 3], [t.number for t in (a, b, c)]\na.tag("urgent"); a.tag("urgent"); a.tag("printer")\nassert len(a) == 2 and len(b) == 0, "a tag counts once, and belongs to one ticket"\nassert "urgent" in a and "urgent" not in b' },
      [B('`Ticket.last += 1` تكتب في الصنف.', '`Ticket.last += 1` writes in the class.'), B('`self.tags = set()` في `__init__`.', '`self.tags = set()` in `__init__`.')],
      'class Ticket:\n    last = 0\n\n    def __init__(self, title):\n        Ticket.last += 1\n        self.title, self.number, self.tags = title, Ticket.last, set()\n\n    def tag(self, name):\n        self.tags.add(name)\n\n    def __len__(self):\n        return len(self.tags)\n\n    def __contains__(self, name):\n        return name in self.tags\n')
  ],
  code: [
    C(B('المال صنفاً: لا كسور ضائعة ولا عملات مختلطة', 'Money as a class: no lost fractions and no mixed currencies'), `from decimal import ROUND_HALF_UP, Decimal
from functools import total_ordering

@total_ordering
class Money:
    """An amount in one currency, always to two places. It does not change: every sum gives a new one."""
    def __init__(self, amount, currency="SAR"):
        if isinstance(amount, float):
            raise TypeError(f"give a text or a Decimal, not the float {amount}")
        self._amount = Decimal(amount).quantize(Decimal("0.01"), ROUND_HALF_UP)
        self._currency = currency

    amount = property(lambda self: self._amount)          # to read, and not to write
    currency = property(lambda self: self._currency)

    def __repr__(self):
        return f"Money('{self.amount}', {self.currency!r})"

    def __str__(self):
        return f"{self.amount:,.2f} {self.currency}"

    def _other(self, other):
        if other.currency != self.currency:
            raise ValueError(f"{self.currency} with {other.currency}")
        return other.amount

    def __eq__(self, other):
        return (self.amount, self.currency) == (other.amount, other.currency) if isinstance(other, Money) else NotImplemented

    def __hash__(self):
        return hash((self.amount, self.currency))

    def __lt__(self, other):
        return self.amount < self._other(other) if isinstance(other, Money) else NotImplemented

    def __add__(self, other):
        return Money(self.amount + self._other(other), self.currency) if isinstance(other, Money) else NotImplemented

    def __sub__(self, other):
        return Money(self.amount - self._other(other), self.currency) if isinstance(other, Money) else NotImplemented

    def __mul__(self, number):
        return Money(self.amount * number, self.currency) if isinstance(number, (int, Decimal)) else NotImplemented

lines = [Money("12.50") * 3, Money("130")]
net = sum(lines, Money(0))
vat = net * Decimal("0.15")
print(net, "+", vat, "=", net + vat)
print(max(lines), repr(net), len({Money("5"), Money("5.00")}))
for wrong in (lambda: Money(0.1), lambda: net + Money(1, "USD"), lambda: net * net):
    try:
        wrong()
    except (TypeError, ValueError) as e:
        print(type(e).__name__, "|", e)`),
    C(B('سلة تعمل مع `len` و`in` و`for`', 'A basket that works with `len`, `in` and `for`'), `class Basket:
    MAX_LINES = 50

    def __init__(self):
        self._lines = {}

    def __setitem__(self, sku, qty):                      # basket["P1"] = 3
        if qty < 0 or (sku not in self and len(self) == self.MAX_LINES):
            raise ValueError(f"cannot set {sku} to {qty}")
        if qty:
            self._lines[sku] = qty
        else:
            self._lines.pop(sku, None)                    # zero takes it out

    def __getitem__(self, sku):
        return self._lines.get(sku, 0)

    def __contains__(self, sku):
        return sku in self._lines

    def __len__(self):
        return len(self._lines)

    def __iter__(self):
        return iter(sorted(self._lines))

    def __repr__(self):
        return f"Basket({self._lines})"

b = Basket()
b["P1"] = 3
b["P1"] += 2
b["B7"] = 1
print(b, len(b), "P1" in b, b["none"], list(b))
b["P1"] = 0
print(b, "empty" if not Basket() else "")`)
  ],
  words: [
    W('special method', 'دالة بين شرطتين وشرطتين تناديها بايثون في موقف معين', 'a method with two underscores on each side, which Python calls in a certain situation', 'The special method `__len__` makes `len` work.'),
    W('repr', 'نص يصف الكائن للمبرمج', 'a text that describes an object for the programmer', 'The repr shows in the log.'),
    W('operator overloading', 'أن تقول ماذا يفعل رمز مثل + مع كائناتك', 'saying what a sign such as + does with your objects', 'Operator overloading makes `price + price` work.'),
    W('property', 'دالة تُقرأ كأنها صفة', 'a method that is read as if it were an attribute', 'The total is a property.'),
    W('setter', 'دالة تعمل كلما كُتبت قيمة للصفة', 'a method that runs whenever a value is written to the attribute', 'The setter refuses a negative number.'),
    W('class attribute', 'صفة واحدة يشترك فيها كل كائنات الصنف', 'one attribute shared by all the objects of the class', 'The VAT rate is a class attribute.')
  ],
  read: [
    R('Python: Special method names', 'https://docs.python.org/3/reference/datamodel.html#special-method-names', 'مرجع طويل. ابحث فيه عن الدالة التي تحتاجها، ولا تقرأه كله.', 'A long reference. Look up the method that you need, and do not read all of it.'),
    R('Python: property', 'https://docs.python.org/3/builtins/functions.html#property', 'مثال قصير فيه القراءة والكتابة والحذف.', 'A short example with reading, writing and deleting.')
  ],
  challenge: B('اكتب الصنف `Duration` لمدة زمنية: `Duration("1:30")` ساعة ونصف. تُطبع `1:30`، وتُجمع، وتُقارن، وتُضرب في عدد، و`minutes` صفة. واجمع بها أوقات عملك في أسبوع بـ `sum`. كم ساعة؟ وماذا يحدث مع `Duration("1:75")`؟',
    'Write the class `Duration` for a length of time: `Duration("1:30")` is an hour and a half. It prints as `1:30`, adds up, compares, can be multiplied by a number, and `minutes` is an attribute. Use it with `sum` to add up your working times of a week. How many hours? And what happens with `Duration("1:75")`?'),
  quiz: [
    Q(B('أي دالة خاصة تكتبها أولاً في كل صنف جديد، بعد `__init__`؟', 'Which special method do you write first in every new class, after `__init__`?'), ['`__repr__`', '`__hash__`', '`__add__`', '`__len__`'], B('فترى الكائن في القوائم ورسائل الخطأ. وهي التي تظهر أيضاً مع `print` إذا لم توجد `__str__`.', 'You then see the object in lists and in error messages. It is also what `print` shows when there is no `__str__`.')),
    Q(B('كتبت `__str__` فقط، ثم طبعت قائمة فيها الكائن. ماذا ترى؟', 'You wrote only `__str__`, and then printed a list with the object in it. What do you see?'), [B('`<... object at 0x...>`', '`<... object at 0x...>`'), B('النص الذي تعيده `__str__`', 'The text that `__str__` returns'), B('خطأ `TypeError` عند الطباعة', 'A `TypeError` while printing'), B('قائمة فارغة بين قوسين', 'An empty list in brackets')], B('القائمة تعرض `repr` كل عنصر. و`__repr__` تنوب عن `__str__`، ولا يصح العكس.', 'A list shows the `repr` of each item. A `__repr__` stands in for `__str__`, but not the other way round.')),
    Q(B('كتبت `__eq__`، فصار `set([x])` يرفع `unhashable type`. لماذا؟', 'You wrote `__eq__`, and now `set([x])` raises `unhashable type`. Why?'), [B('بايثون تلغي `__hash__` حينها', 'Python then drops `__hash__`'), B('المجموعات لا تقبل إلا الأعداد', 'A set takes only numbers'), B('`__eq__` يجب أن تعيد نصاً', '`__eq__` has to return a text'), B('نسيت أن تكتب `__repr__`', 'You forgot to write `__repr__`')], B('كائنان متساويان يجب أن يكون لهما الـ hash نفسه، وبايثون لا تعرف كيف تحسبه من قاعدتك.', 'Two equal objects must have the same hash, and Python does not know how to work it out from your rule.')),
    Q(B('ماذا تعيد `__add__` الصحيحة؟', 'What does a right `__add__` return?'), [B('كائناً جديداً، والطرفان كما هما', 'A new object, and changes neither side'), B('الكائن الأول بعد أن تغير', 'The first object, after it has been changed'), B('`None`، والمجموع يُحفظ في الصنف', '`None`, with the sum kept in the class'), B('عدداً عادياً دائماً بلا وحدة', 'Always a plain number with no unit')], B('`a + b` لا تغير `a` في الأعداد ولا النصوص، فلا تفاجئ أحداً في صنفك.', '`a + b` does not change `a` for numbers or texts, so do not surprise anyone in your class.')),
    Q(B('متى لا تكون `@property` مناسبة؟', 'When does a `@property` not fit?'), [B('حين تطلب القيمة من الشبكة', 'When the value is asked from the network'), B('حين تُحسب القيمة من صفتين', 'When the value comes from two attributes'), B('حين لا يجوز أن يكتبها أحد', 'When nobody may write the value'), B('حين تحتاج إلى فحص عند الكتابة', 'When you need a check on writing')], B('من يقرأ صفة يتوقعها فورية ولا تفشل. اكتب دالة باسم فعل، مثل `load()`.', 'Whoever reads an attribute expects it at once, with no failure. Write a method named with a verb, such as `load()`.')),
    Q(B('أضافت سارة قلماً إلى سلتها، فظهر في سلة عمر. ما السبب؟', 'Sara added a pen to her basket, and it showed in the basket of Omar. Why?'), [B('القائمة في جسم الصنف', 'The list is in the class body'), B('السلتان لهما الاسم نفسه', 'The two baskets have the same name'), B('الصنف بلا دالة `__eq__`', 'The class has no `__eq__` method'), B('القائمة تبدأ بشرطة سفلية', 'The list starts with an underscore')], B('نسخة واحدة للصنف كله. انقلها إلى `__init__` بـ `self.items = []`.', 'It is one copy for the whole class. Move it to `__init__` with `self.items = []`.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass Shelf:\n    def __len__(self):\n        return 0\nprint("full" if Shelf() else "empty")\n```', 'What does this code print?\n\n```\nclass Shelf:\n    def __len__(self):\n        return 0\nprint("full" if Shelf() else "empty")\n```'), ['empty', '"empty"'], B('بلا `__bool__` تسأل بايثون `__len__`: الصفر يعني خطأ، كالقائمة الفارغة.', 'With no `__bool__`, Python asks `__len__`: zero means false, as with an empty list.'), {}, 'class Shelf:\n    def __len__(self):\n        return 0\nprint("full" if Shelf() else "empty")'),
    T(B('ما الدالة الخاصة التي تجعل `sorted` تعمل على كائناتك؟', 'Which special method makes `sorted` work on your objects?'), ['__lt__', '__lt__()', 'lt'], B('اسمها من less than. و`@total_ordering` تكمل بقية المقارنات.', 'Its name comes from less than. `@total_ordering` works out the other comparisons.')),
    O(B('كتبت `order.qty = 0` وللصفة `setter`. رتّب ما يحدث.', 'You wrote `order.qty = 0`, and the attribute has a `setter`. Put in order what happens.'), [B('تنادي بايثون الـ setter', 'Python calls the setter'), B('تفحص الدالة القيمة', 'The method checks the value'), B('ترفع `ValueError`', 'It raises a `ValueError`'), B('تبقى `_qty` كما كانت', '`_qty` stays as it was')], B('الفحص قبل الكتابة، فالقيمة القديمة سليمة والسطر الخاطئ معروف.', 'The check comes before the writing, so the old value is safe, and you know the wrong line.'))
  ]
};
