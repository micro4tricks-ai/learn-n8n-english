// Python week 17, day 1 — classes and objects: why a class, __init__ and self, each object with its own data, rules that hold from the first moment, the underscore.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الأصناف والكائنات', 'Classes and objects'),
  goal: B('تكتب صنفاً فيه بيانات وأفعال، وتصنع منه كائنات مستقلة، ولا يوجد منها كائن خاطئ في أي لحظة.',
    'You write a class with data and actions, make separate objects from it, and at no moment is there a wrong one.'),
  learn: [
    L(B('لماذا صنف؟', 'Why a class?'),
      B('حتى الآن العميل قاموس، والدوال التي تعمل عليه متفرقة: `charge(customer, 50)`، و`pay(customer, 20)`. وهذا يكفي في برنامج صغير. ثم يكبر البرنامج، فتظهر ثلاث مشاكل:\n\n1. **لا أحد يعرف ما في القاموس.** هل المفتاح `balance` أم `total`؟ تبحث في الكود كله.\n2. **الخطأ الإملائي صامت.** `customer["balnce"] = 0` تضيف مفتاحاً جديداً ولا تشتكي.\n3. **القواعد لا يحرسها أحد.** أي سطر يستطيع أن يجعل الرصيد سالباً.\n\n**الصنف** (`class`) وصف لنوع من الأشياء: ما بياناته، وماذا يستطيع. ومنه تصنع **كائنات** (objects)، كل واحد منها عميل بعينه.\n\nوأنت تستعمل الكائنات منذ الأسبوع الأول: `"abc"` كائن من الصنف `str`، و`.upper()` فعل من أفعاله، و`Decimal("5")` تصنع كائناً. والجديد اليوم أنك تكتب الصنف بنفسك.\n\nبيانات الكائن اسمها **صفات** (attributes)، وأفعاله اسمها **دوال الكائن** (methods). واسم الصنف يبدأ بحرف كبير.',
        'So far a customer is a dictionary, and the functions that work on it are spread around: `charge(customer, 50)` and `pay(customer, 20)`. It is enough for a small program. Then the program grows, and three problems show:\n\n1. **Nobody knows what is in the dictionary.** Is the key `balance` or `total`? You search all of the code.\n2. **A misspelling is silent.** `customer["balnce"] = 0` adds a new key and does not complain.\n3. **Nobody guards the rules.** Any line can make the balance negative.\n\nA **class** describes a kind of thing: what data it has, and what it can do. From it you make **objects**, each of them one particular customer.\n\nYou have used objects since week 1: `"abc"` is an object of the class `str`, `.upper()` is one of its actions, and `Decimal("5")` makes an object. What is new today is that you write the class yourself.\n\nThe data of an object is called its **attributes**, and its actions are its **methods**. The name of a class starts with a capital letter.'),
      `class Customer:
    def __init__(self, name, limit):
        self.name = name
        self.limit = limit
        self.balance = 0

    def charge(self, amount):
        if self.balance + amount > self.limit:
            raise ValueError(f"{self.name}: {amount} is over the limit")
        self.balance += amount

    def pay(self, amount):
        self.balance -= amount

sara = Customer("Sara", 500)
omar = Customer("Omar", 100)
sara.charge(300)
sara.pay(120)
print(sara.name, sara.balance, "|", omar.name, omar.balance)
try:
    omar.charge(150)
except ValueError as e:
    print(e)
print(type(sara), isinstance(sara, Customer), isinstance("Sara", Customer))
try:
    print(sara.balnce)
except AttributeError as e:
    print(e)`,
      B('صنف لكل شيء. إذا كان لديك دالة تأخذ شيئاً وتعيد شيئاً، فهي دالة. واليوم الخامس يشرح متى تختار.', 'A class for everything. If you have a function that takes something and returns something, it is a function. Day 5 explains how to choose.'), { run: 1 }),
    L(B('`__init__` و`self`', '`__init__` and `self`'),
      B('حين تكتب `Customer("Sara", 500)` يحدث شيئان: بايثون يصنع كائناً فارغاً، ثم ينادي `__init__` ليملأه. فهي **دالة التجهيز**، ولا تناديها أنت، ولا تعيد شيئاً.\n\n**و`self` هو الكائن نفسه.** هذان السطران متساويان تماماً:\n\n```\nsara.charge(300)\nCustomer.charge(sara, 300)\n```\n\nما قبل النقطة يصير أول معامل. ولهذا تكتب `self` في تعريف كل دالة، ولا تكتبها عند النداء.\n\nومن هنا يأتي أشهر خطأين في هذا الأسبوع:\n\n- نسيت `self` في التعريف: `takes 1 positional argument but 2 were given`. أنت أعطيت واحداً، وبايثون أضاف الكائن.\n- نسيت `self.` داخل الدالة: `balance += amount` تتكلم عن متغير محلي لا وجود له، لا عن صفة الكائن.\n\nواكتب **كل** الصفات في `__init__`، ولو كانت `None`. من يفتح الصنف يرى بياناته كلها في مكان واحد.',
        'When you write `Customer("Sara", 500)` two things happen: Python makes an empty object, and then calls `__init__` to fill it. So it is the **method that sets things up**. You do not call it yourself, and it returns nothing.\n\n**And `self` is the object itself.** These two lines are exactly equal:\n\n```\nsara.charge(300)\nCustomer.charge(sara, 300)\n```\n\nWhat is before the dot becomes the first parameter. This is why you write `self` in the definition of every method, and do not write it in the call.\n\nThe two most common mistakes of this week come from here:\n\n- You forgot `self` in the definition: `takes 1 positional argument but 2 were given`. You gave one, and Python added the object.\n- You forgot `self.` inside the method: `balance += amount` speaks of a local variable that is not there, and not of the attribute of the object.\n\nWrite **all** of the attributes in `__init__`, even if they are `None`. Whoever opens the class sees all of its data in one place.'),
      `class Counter:
    def __init__(self, start=0):
        print("setting up at", start)
        self.value = start

    def add(self, n=1):
        self.value += n
        return self.value

c = Counter(10)
print(c.add(), c.add(5), Counter.add(c, 100))

class Broken:
    def __init__(self):
        self.value = 0
    def add(n):                       # self is missing
        pass
    def bump(self):
        value += 1                    # self. is missing

for name, call in (("add", lambda: Broken().add(5)), ("bump", lambda: Broken().bump())):
    try:
        call()
    except (TypeError, UnboundLocalError) as e:
        print(name, "->", type(e).__name__, "|", e)`,
      B('`return` لقيمة في `__init__`. ترفع `TypeError`. الكائن نفسه هو ما يعود.', 'A `return` with a value in `__init__`. It raises a `TypeError`. What comes back is the object itself.'), { run: 1 }),
    L(B('لكل كائن بياناته', 'Each object has its own data'),
      B('`sara` و`omar` من صنف واحد، وكل منهما مستقل. تغيير رصيد سارة لا يمس عمر.\n\nلكن تذكر درس الأسبوع الرابع: الاسم **إشارة** إلى الكائن. `same = sara` لا تصنع عميلاً ثانياً، بل اسماً ثانياً للعميل نفسه. وكذلك حين تمرر كائناً إلى دالة: إذا غيرته الدالة، تغير عندك.\n\n**وأدوات تنظر بها إلى الكائن:**\n\n- `vars(sara)`: صفاته في قاموس. أسرع نظرة عند البحث عن خطأ.\n- `isinstance(x, Customer)`: هل هو من هذا الصنف؟\n- `hasattr(x, "limit")` و`getattr(x, "limit", 0)`: حين يكون اسم الصفة نصاً عندك.\n\n**وانتبه:** القراءة بخطأ إملائي ترفع `AttributeError`، وهذا جيد. لكن **الكتابة** لا تعترض: `sara.balnce = 0` تضيف صفة جديدة بصمت، كالقاموس تماماً. ولهذا الأفضل أن يغير الكائن نفسه بدوال، لا أن تكتب في صفاته من الخارج. وفي اليوم الثالث `slots` تمنع ذلك.',
        '`sara` and `omar` are of one class, and each stands alone. A change to the balance of Sara does not touch Omar.\n\nBut remember the lesson of week 4: a name **points** to an object. `same = sara` does not make a second customer, but a second name for the same one. It is so too when you pass an object to a function: if the function changes it, it has changed for you.\n\n**Tools to look at an object:**\n\n- `vars(sara)`: its attributes in a dictionary. It is the quickest look when you search for a mistake.\n- `isinstance(x, Customer)`: is it of this class?\n- `hasattr(x, "limit")` and `getattr(x, "limit", 0)`: when you have the name of the attribute as a text.\n\n**Take care:** reading with a misspelling raises an `AttributeError`, which is good. But **writing** does not object: `sara.balnce = 0` adds a new attribute in silence, just like a dictionary. This is why it is better for an object to change itself with methods than for you to write in its attributes from outside. On day 3, `slots` keeps you from it.'),
      `class Product:
    def __init__(self, sku, name, stock=0):
        self.sku, self.name, self.stock = sku, name, stock

    def sell(self, qty):
        self.stock -= qty

pen = Product("P1", "Pen", 40)
bag = Product("B7", "Bag", 6)
pen.sell(3)
print(pen.stock, bag.stock)

same = pen                               # a second name, not a second pen
same.sell(7)
print(pen.stock, same is pen)

print(vars(pen))
print(isinstance(pen, Product), getattr(pen, "colour", "no colour"))
pen.stok = 0                             # misspelt: no error
print(pen.stock, sorted(vars(pen)))

shelf = {p.sku: p for p in (pen, bag)}   # objects live in lists and dictionaries like any value
print(shelf["B7"].name, sum(p.stock for p in shelf.values()))
print([p.name for p in sorted(shelf.values(), key=lambda p: p.stock)])`,
      B('المقارنة `Product("P1", "Pen") == Product("P1", "Pen")` تعطي `False`: كائنان مختلفان، ولم تقل لبايثون متى يتساويان. ذلك في الغد.', 'Comparing `Product("P1", "Pen") == Product("P1", "Pen")` gives `False`: two different objects, and you have not told Python when they are equal. That is tomorrow.'), { run: 1 }),
    L(B('القاعدة تُحرس من أول لحظة', 'The rule is guarded from the first moment'),
      B('أكبر فائدة للصنف: **لا يوجد كائن خاطئ**. افحص في `__init__` وارفع `ValueError`، فلا يولد أصلاً. وكل دالة تغير الكائن تفحص قبل أن تغير.\n\nقارن بالقاموس: تفحص الكمية في مكان، وتنسى الفحص في ثلاثة. ثم يظهر في التقرير طلب كميته سالب، ولا تعرف من أين دخل. مع الصنف، الخطأ يظهر في السطر الذي صنعه.\n\n**وترتيب مهم داخل الدالة: افحص كل شيء، ثم غيّر.** إذا نقصت الكمية من المخزن ثم اكتشفت أن السعر خاطئ، بقي الكائن نصف متغير.\n\n**ودالة واحدة تفعل أحد أمرين:** تغير الكائن، أو تجيب عن سؤال. `total()` تحسب ولا تغير شيئاً، و`add()` تغير. فإذا كانت `total()` تغير شيئاً في الخفاء، فمن طبعها للتأكد أفسد البيانات.\n\nوالقيمة التي تُحسب من غيرها، كالمجموع، **لا تخزنها**. احسبها حين تُطلب، فلا تصير قديمة.',
        'The greatest use of a class: **there is no wrong object**. Check in `__init__` and raise a `ValueError`, and it is not born at all. Every method that changes the object checks before it changes.\n\nCompare that with a dictionary: you check the quantity in one place, and forget it in three. Then the report shows an order with a negative quantity, and you do not know where it came in. With a class, the error shows on the line that made it.\n\n**The order matters inside a method: check everything, and then change.** If you take the quantity from the stock and then find that the price is wrong, the object is left half changed.\n\n**One method does one of two things:** it changes the object, or it answers a question. `total()` works something out and changes nothing, while `add()` changes. If `total()` changes something in secret, whoever printed it to make sure has spoiled the data.\n\nA value that is worked out from others, such as a total, **is not stored**. Work it out when it is asked for, and it is never old.'),
      `from decimal import Decimal

class Basket:
    MAX_QTY = 99

    def __init__(self, customer):
        if not customer.strip():
            raise ValueError("a basket needs a customer")
        self.customer = customer.strip()
        self.lines = {}                                  # sku -> [price, qty]

    def add(self, sku, price, qty=1):
        price = Decimal(price)
        before = self.lines[sku][1] if sku in self.lines else 0
        if qty < 1 or before + qty > self.MAX_QTY:       # check everything first
            raise ValueError(f"{sku}: the quantity must be from 1 to {self.MAX_QTY}")
        if price < 0:
            raise ValueError(f"{sku}: the price is negative")
        self.lines[sku] = [price, before + qty]          # and then change

    def total(self):
        return sum((price * qty for price, qty in self.lines.values()), Decimal(0))

basket = Basket("  Sara ")
basket.add("P1", "12.50", 2)
basket.add("P1", "12.50")
basket.add("B7", "130")
print(basket.customer, basket.lines, basket.total())
for wrong in (("P1", "12.50", 98), ("X", "-1"), ("X", "5", 0)):
    try:
        basket.add(*wrong)
    except ValueError as e:
        print(e)
print("nothing changed:", basket.total())
try:
    Basket("  ")
except ValueError as e:
    print(e)`,
      B('فحص يطبع رسالة ثم يكمل: `print("bad price")`. الكائن الخاطئ دخل، والرسالة ضاعت بين مئة سطر.', 'A check that prints a message and goes on: `print("bad price")`. The wrong object is in, and the message is lost among a hundred lines.'), { run: 1 }),
    L(B('الشرطة السفلية: «لا تلمس من الخارج»', 'The underscore: “do not touch from outside”'),
      B('كتبت `basket.add` لتحرس القواعد. فماذا لو كتب أحد `basket.lines["X"] = [-5, 1]` مباشرة؟ لا فحص ولا خطأ.\n\nبايثون لا تمنع ذلك، بل تتفق مع القارئ: اسم يبدأ بشرطة سفلية، مثل `_lines`، يعني **تفصيل داخلي**. لا تستعمله من خارج الصنف، وقد يتغير غداً. والمحرر لا يقترحه عليك، ومن يراجع الكود يلاحظه.\n\n**وماذا تعطي للخارج إذن؟** دوال تجيب عما يحتاجون: `count()` و`total()`. وإذا احتاجوا إلى القائمة، فأعط **نسخة**: `list(self._lines)`. لأن إعادة القائمة نفسها تعطيهم الباب الخلفي.\n\nوالفائدة تظهر بعد شهر: تغير القاموس الداخلي إلى قاعدة بيانات (الأسبوع القادم)، ولا يتغير سطر واحد عند من يستعمل الصنف. ما تراه من الخارج اسمه **الواجهة**، وكلما صغرت سهل تغيير ما خلفها.\n\nوشرطتان في أول الاسم، `__lines`، شيء آخر يغير الاسم نفسه. لا تحتاج إليه.',
        'You wrote `basket.add` to guard the rules. What if someone writes `basket.lines["X"] = [-5, 1]` directly? There is no check and no error.\n\nPython does not forbid it. It has an agreement with the reader: a name that starts with an underscore, such as `_lines`, means an **inside detail**. Do not use it from outside the class, and it may change tomorrow. The editor does not offer it to you, and whoever reviews the code notices it.\n\n**So what do you give to the outside?** Methods that answer what they need: `count()` and `total()`. If they need the list, give them **a copy**: `list(self._lines)`. Returning the list itself gives them the back door.\n\nThe use of it shows after a month: you change the inside dictionary to a database (next week), and not one line changes for whoever uses the class. What is seen from outside is called the **interface**, and the smaller it is, the easier it is to change what is behind it.\n\nTwo underscores at the start of a name, `__lines`, are another thing that changes the name itself. You do not need it.'),
      `class Playlist:
    """The interface: add, names, minutes. The rest may change."""
    def __init__(self):
        self._songs = []                       # inside

    def add(self, name, seconds):
        if seconds <= 0:
            raise ValueError("a song has a length")
        self._songs.append((name, seconds))

    def names(self):
        return [name for name, _ in self._songs]      # a new list each time

    def minutes(self):
        return round(sum(seconds for _, seconds in self._songs) / 60, 1)

p = Playlist()
p.add("Morning", 190)
p.add("Road", 245)
names = p.names()
names.clear()                                  # only their copy
print(names, p.names(), p.minutes())

class Open(Playlist):
    def songs(self):
        return self._songs                     # the list itself: a back door

o = Open()
o.add("Morning", 190)
o.songs().append(("bad", -500))
print(o.minutes())`,
      B('دالة لقراءة كل صفة ودالة لكتابتها: `get_name()` و`set_name()`. في بايثون اقرأ `c.name` مباشرة. وإذا احتجت إلى فحص يوماً، فعندك `@property` في الغد.', 'A method to read each attribute and another to write it: `get_name()` and `set_name()`. In Python read `c.name` directly. If you need a check one day, there is `@property` tomorrow.'), { run: 1 })
  ],
  practice: [
    P('في مثال `Customer` اجعل `pay` ترفض مبلغاً أكبر من الرصيد.', 'In the `Customer` example make `pay` refuse an amount bigger than the balance.', '`sara.pay(999)` ترفع `ValueError`، والرصيد كما كان.', '`sara.pay(999)` raises a `ValueError`, and the balance is as it was.'),
    P('احذف `self` من تعريف `charge` وشغّل. اقرأ الرسالة ببطء.', 'Delete `self` from the definition of `charge` and run it. Read the message slowly.', '`takes 1 positional argument but 2 were given`. من أين جاء الثاني؟', '`takes 1 positional argument but 2 were given`. Where did the second come from?'),
    P('اطبع `vars(basket)` بعد كل `add`.', 'Print `vars(basket)` after each `add`.', 'ترى الكائن يتغير خطوة خطوة، كأنك تنظر داخله.', 'You see the object change step by step, as if you were looking inside.'),
    P('اكتب `print(sara)` كما هي.', 'Write `print(sara)` as it is.', '`<__main__.Customer object at 0x...>`. لا يفيد، والغد يصلحه.', '`<__main__.Customer object at 0x...>`. It is of no use, and tomorrow repairs it.'),
    P('خذ قاموساً من برنامج كتبته في الأسابيع الماضية، وعُدّ الدوال التي تأخذه معاملاً أول.', 'Take a dictionary from a program you wrote in the past weeks, and count the functions that take it as their first parameter.', 'ثلاث دوال أو أكثر تغيره؟ فهو مرشح جيد لأن يصير صنفاً.', 'Three functions or more that change it? Then it is a good one to turn into a class.'),
    P('غيّر `self.lines` إلى `self._lines` في `Basket`، وأضف `count()` لعدد القطع.', 'Change `self.lines` to `self._lines` in `Basket`, and add `count()` for the number of pieces.', '`basket.count()` تعطي 4 دون أن يعرف أحد ما الذي في الداخل.', '`basket.count()` gives 4, and nobody has to know what is inside.')
  ],
  drills: [
    D(B('اكتب الصنف `Product`: يأخذ `name` و`price` و`stock` (صفر إذا لم يُعط). و`value()` تعيد السعر في المخزون. و`sell(qty)` تنقص المخزون وتعيد الباقي، وترفع `ValueError` إذا كانت الكمية أقل من 1 أو أكبر من المخزون، دون أن تغير شيئاً.', 'Write the class `Product`: it takes a `name`, a `price` and a `stock` (zero if not given). `value()` returns the price times the stock. `sell(qty)` takes from the stock and returns what is left, and raises a `ValueError` if the quantity is under 1 or more than the stock, with nothing changed.'),
      'class Product:\n    def __init__(self, name, price):\n        self.name = name\n',
      { test: 'pen, bag = Product("Pen", 5, 10), Product("Bag", 130)\nassert (pen.value(), bag.value(), bag.stock) == (50, 0, 0)\nassert pen.sell(4) == 6 and pen.stock == 6 and pen.value() == 30\nfor qty in (0, -2, 7):\n    try:\n        pen.sell(qty)\n    except ValueError:\n        assert pen.stock == 6, "check first, then change"\n    else:\n        raise AssertionError(f"sell({qty}) was accepted")\nassert pen.sell(6) == 0' },
      [B('`def __init__(self, name, price, stock=0):`', '`def __init__(self, name, price, stock=0):`'), B('`if not 1 <= qty <= self.stock: raise ValueError(...)`', '`if not 1 <= qty <= self.stock: raise ValueError(...)`')],
      'class Product:\n    def __init__(self, name, price, stock=0):\n        self.name, self.price, self.stock = name, price, stock\n\n    def value(self):\n        return self.price * self.stock\n\n    def sell(self, qty):\n        if not 1 <= qty <= self.stock:\n            raise ValueError(f"{qty} of {self.name}: there are {self.stock}")\n        self.stock -= qty\n        return self.stock\n'),
    D(B('أصلح الصنف `Stopwatch`. يأخذ `clock`، وهي دالة تعيد الثواني. `start()` تبدأ، و`stop()` توقف، و`seconds` مجموع ما مضى في كل المرات. وفيه خطأان: `self` ناقصة، والمرة الثانية تمحو الأولى.', 'Repair the class `Stopwatch`. It takes a `clock`, a function that returns seconds. `start()` starts it, `stop()` stops it, and `seconds` is the sum of all the times. It has two mistakes: a missing `self`, and the second time wipes out the first.'),
      'class Stopwatch:\n    def __init__(self, clock):\n        self.clock = clock\n        self.seconds = 0\n\n    def start(self):\n        started = self.clock()\n\n    def stop(self):\n        self.seconds = self.clock() - started\n',
      { test: 'times = iter([10, 13, 100, 104.5])\nw = Stopwatch(lambda: next(times))\nassert w.seconds == 0\nw.start(); w.stop()\nassert w.seconds == 3\nw.start(); w.stop()\nassert w.seconds == 7.5, w.seconds' },
      [B('`started` متغير محلي يموت مع نهاية `start`. اجعله `self.started`.', '`started` is a local variable that is gone when `start` ends. Make it `self.started`.'), B('`+=` تجمع.', '`+=` adds up.')],
      'class Stopwatch:\n    def __init__(self, clock):\n        self.clock = clock\n        self.seconds = 0\n        self.started = None\n\n    def start(self):\n        self.started = self.clock()\n\n    def stop(self):\n        self.seconds += self.clock() - self.started\n'),
    D(B('اكتب الصنف `Basket`: `add(sku, price, qty=1)` تجمع الكمية إذا تكرر الصنف وتأخذ آخر سعر. و`remove(sku)` تحذفه، وترفع `KeyError` إذا لم يكن موجوداً. و`total()` المجموع، و`count()` عدد القطع. وسلتان لا تختلطان.', 'Write the class `Basket`: `add(sku, price, qty=1)` adds up the quantity if the item is there already, and takes the last price. `remove(sku)` takes it out, and raises a `KeyError` if it is not there. `total()` is the sum, and `count()` the number of pieces. Two baskets do not mix.'),
      'class Basket:\n    def add(self, sku, price, qty=1):\n        self.lines = {sku: (price, qty)}\n',
      { test: 'a, b = Basket(), Basket()\nassert (a.total(), a.count()) == (0, 0)\na.add("P1", 5, 2); a.add("B7", 100); a.add("P1", 6)\nassert (a.total(), a.count()) == (118, 4), (a.total(), a.count())\nassert b.count() == 0, "two baskets must not share their lines"\na.remove("P1")\nassert (a.total(), a.count()) == (100, 1)\ntry:\n    a.remove("P1")\nexcept KeyError:\n    pass\nelse:\n    raise AssertionError("it is not there any more")' },
      [B('القاموس الفارغ في `__init__`، لكل سلة قاموسها.', 'The empty dictionary goes in `__init__`, so each basket has its own.'), B('`old = self._lines.get(sku, (0, 0))[1]`', '`old = self._lines.get(sku, (0, 0))[1]`')],
      'class Basket:\n    def __init__(self):\n        self._lines = {}\n\n    def add(self, sku, price, qty=1):\n        old = self._lines.get(sku, (0, 0))[1]\n        self._lines[sku] = (price, old + qty)\n\n    def remove(self, sku):\n        del self._lines[sku]\n\n    def total(self):\n        return sum(price * qty for price, qty in self._lines.values())\n\n    def count(self):\n        return sum(qty for _, qty in self._lines.values())\n'),
    D(B('اكتب الصنف `Customer(name, email)`: ينظف المسافات، ويجعل البريد بأحرف صغيرة، ويرفع `ValueError` إذا كان الاسم فارغاً أو البريد بلا `@`. ثم `load(rows)`: من قائمة قواميس تعيد `(العملاء, المشاكل)`، والمشكلة `(رقم الصف من 1, نص الخطأ)`. ومفتاح ناقص مشكلة أيضاً.', 'Write the class `Customer(name, email)`: it takes away spaces, turns the email to small letters, and raises a `ValueError` if the name is empty or the email has no `@`. Then `load(rows)`: from a list of dictionaries it returns `(customers, problems)`, where a problem is `(the row number from 1, the text of the error)`. A missing key is a problem too.'),
      'class Customer:\n    def __init__(self, name, email):\n        self.name, self.email = name, email\n\n\ndef load(rows):\n    return [Customer(r["name"], r["email"]) for r in rows], []\n',
      { test: 'rows = [{"name": " Sara ", "email": " Sara@X.example"}, {"name": " ", "email": "a@b.example"}, {"name": "Omar", "email": "omar"}, {"name": "Mona"}, {"name": "Ali", "email": "ali@x.example"}]\ngood, bad = load(rows)\nassert [(c.name, c.email) for c in good] == [("Sara", "sara@x.example"), ("Ali", "ali@x.example")]\nassert [n for n, _ in bad] == [2, 3, 4], bad\nassert all(isinstance(text, str) and text for _, text in bad)\ntry:\n    Customer("", "a@b.example")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("a customer with no name was made")' },
      [B('الفحص داخل `__init__`، والإمساك داخل `load`.', 'The check is inside `__init__`, and the catching inside `load`.'), B('`except (ValueError, KeyError) as e`', '`except (ValueError, KeyError) as e`')],
      'class Customer:\n    def __init__(self, name, email):\n        self.name, self.email = name.strip(), email.strip().lower()\n        if not self.name:\n            raise ValueError("no name")\n        if "@" not in self.email:\n            raise ValueError(f"not an email: {self.email!r}")\n\n\ndef load(rows):\n    good, bad = [], []\n    for number, row in enumerate(rows, start=1):\n        try:\n            good.append(Customer(row["name"], row["email"]))\n        except (ValueError, KeyError) as e:\n            bad.append((number, f"{type(e).__name__}: {e}"))\n    return good, bad\n'),
    D(B('الصنف `Team` يعطي قائمته الداخلية للخارج، ويخزن العدد فيصير قديماً. أصلحه: `members()` تعيد أسماء مرتبة في قائمة جديدة، و`size()` صحيحة دائماً، و`join(name)` تتجاهل من هو موجود.', 'The class `Team` gives its inside list to the outside, and stores the count, which gets old. Repair it: `members()` returns the names in order in a new list, `size()` is always right, and `join(name)` passes over someone who is there already.'),
      'class Team:\n    def __init__(self, names):\n        self.names = names\n        self.count = len(names)\n\n    def join(self, name):\n        self.names.append(name)\n\n    def members(self):\n        return self.names\n\n    def size(self):\n        return self.count\n',
      { test: 'given = ["Sara", "Omar"]\nt = Team(given)\nt.join("Ali"); t.join("Omar")\nassert t.members() == ["Ali", "Omar", "Sara"] and t.size() == 3\nt.members().clear()\nassert t.size() == 3, "the outside must not get the inside list"\nassert given == ["Sara", "Omar"], "the list that you were given is not yours to change"\ngiven.append("X")\nassert t.size() == 3' },
      [B('`self._names = set(names)` نسخة، وبلا تكرار.', '`self._names = set(names)` is a copy, with no repeats.'), B('`sorted(...)` تعيد قائمة جديدة دائماً.', '`sorted(...)` always returns a new list.')],
      'class Team:\n    def __init__(self, names):\n        self._names = set(names)\n\n    def join(self, name):\n        self._names.add(name)\n\n    def members(self):\n        return sorted(self._names)\n\n    def size(self):\n        return len(self._names)\n')
  ],
  code: [
    C(B('حساب عميل يحرس قواعده', 'A customer account that guards its rules'), `from decimal import Decimal

class Account:
    """What a customer owes. The balance is never under zero and never over the limit."""
    def __init__(self, name, limit):
        self.name = name.strip()
        self.limit = Decimal(limit)
        self._moves = []                                  # (kind, amount), in order
        if not self.name or self.limit < 0:
            raise ValueError("an account needs a name and a limit of zero or more")

    def balance(self):
        return sum((amount if kind == "charge" else -amount for kind, amount in self._moves), Decimal(0))

    def charge(self, amount):
        self._move("charge", amount, room=self.limit - self.balance())

    def pay(self, amount):
        self._move("pay", amount, room=self.balance())

    def _move(self, kind, amount, room):
        amount = Decimal(amount)
        if not 0 < amount <= room:
            raise ValueError(f"{self.name}: cannot {kind} {amount}, there is room for {room}")
        self._moves.append((kind, amount))

    def statement(self):
        return [f"{kind:<7}{amount:>9.2f}" for kind, amount in self._moves]

a = Account("Sara", "500")
a.charge("300.50"); a.pay("100"); a.charge("299.50")
print("\\n".join(a.statement()), "\\nbalance", a.balance())
try:
    a.charge("0.01")
except ValueError as e:
    print(e)`),
    C(B('نظرة سريعة داخل أي كائن', 'A quick look inside any object'), `def peek(obj):
    """The class, the attributes and the methods of an object: for looking, not for work."""
    print(type(obj).__name__)
    for name, value in vars(obj).items():
        print(f"  .{name} = {value!r}")
    methods = [n for n in dir(obj) if not n.startswith("_") and callable(getattr(obj, n)) and n not in vars(obj)]
    print("  methods:", ", ".join(methods) or "none")

class Ticket:
    def __init__(self, title):
        self.title, self.open = title, True

    def close(self):
        self.open = False

t = Ticket("Printer")
t.close()
peek(t)`)
  ],
  words: [
    W('class', 'وصف لنوع من الأشياء: بياناته وما يستطيع', 'a description of a kind of thing: its data and what it can do', 'Write a class for the order.'),
    W('instance', 'كائن واحد صُنع من صنف معين', 'one object made from a certain class', 'Each order is an instance of `Order`.'),
    W('instance attribute', 'قيمة يحملها كائن بعينه باسم', 'a value that one object holds under a name', 'The balance is an instance attribute.'),
    W('initializer', 'الدالة `__init__` التي تملأ الكائن الجديد', 'the method `__init__`, which fills the new object', 'The initializer takes a name and a limit.'),
    W('self', 'الكائن نفسه داخل دواله', 'the object itself, inside its methods', 'The balance is kept in `self`.'),
    W('interface', 'ما يستعمله الآخرون من الصنف دون معرفة داخله', 'what others use of a class with no need to know its inside', 'Keep the interface small.')
  ],
  read: [
    R('Python Tutorial: Classes', 'https://docs.python.org/3/tutorial/classes.html', 'من 9.3 إلى 9.4. اترك الجزأين 9.1 و9.2 إلى مرة أخرى.', 'From 9.3 to 9.4. Leave parts 9.1 and 9.2 for another time.'),
    R('Python: vars()', 'https://docs.python.org/3/builtins/functions.html#vars', 'سطران يشرحان ما تعيده.', 'Two lines that explain what it returns.')
  ],
  challenge: B('خذ مشروعاً من مشاريعك السابقة فيه قاموس تغيره دوال كثيرة، مثل حالة لعبة أو ملف مصروفات. اكتب له صنفاً، وانقل الدوال إليه واحدة بعد الأخرى، والفحوص تنجح بعد كل نقلة. كم مرة كتبت الفحص نفسه من قبل، وكم مرة الآن؟',
    'Take one of your earlier projects with a dictionary that many functions change, such as the state of a game or a file of expenses. Write a class for it, and move the functions in one after another, with the tests passing after each move. How many times did you write the same check before, and how many now?'),
  quiz: [
    Q(B('ما الفرق بين الصنف والكائن؟', 'What is the difference between a class and an object?'), [B('الصنف وصف، والكائن واحد منه', 'A class describes, and an object is one of it'), B('الصنف للنصوص، والكائن للأعداد فقط', 'A class is for texts, and an object for numbers'), B('الكائن وصف، والصنف نسخة محفوظة منه', 'An object describes, and a class is a copy of it'), B('لا فرق، وهما اسمان لشيء واحد', 'There is none, they are two names of one thing')], B('من صنف `Customer` واحد تصنع ألف عميل، لكل منهم اسمه ورصيده.', 'From one class `Customer` you make a thousand customers, each with a name and a balance.')),
    Q(B('كتبت `sara.charge(300)`. ما قيمة `self` داخل `charge`؟', 'You wrote `sara.charge(300)`. What is `self` inside `charge`?'), [B('الكائن `sara`', 'The object `sara`'), B('الصنف `Customer`', 'The class `Customer`'), B('العدد 300', 'The number 300'), B('النص `"sara"`', 'The text `"sara"`')], B('ما قبل النقطة يصير أول معامل. ولهذا لا تكتبه بنفسك عند النداء.', 'What is before the dot becomes the first parameter. This is why you do not write it in the call.')),
    Q(B('`Counter().add(5)` ترفع `takes 1 positional argument but 2 were given`. ما السبب؟', '`Counter().add(5)` raises `takes 1 positional argument but 2 were given`. Why?'), [B('`self` ناقصة في تعريف `add`', '`self` is missing in `def add`'), B('القيمة 5 يجب أن تكون نصاً', 'The value 5 has to be given as a text'), B('الصنف بلا `__init__` خاصة به', 'The class has no `__init__` of its own'), B('ناديت الدالة مرتين في السطر', 'You called the method twice on the line')], B('أعطيت معاملاً واحداً، وبايثون أضاف الكائن قبله.', 'You gave one argument, and Python put the object before it.')),
    Q(B('ماذا يحدث مع `pen.stok = 0` والصفة اسمها `stock`؟', 'What happens with `pen.stok = 0` when the attribute is `stock`?'), [B('تُضاف صفة جديدة بلا خطأ', 'A new attribute is added in silence'), B('خطأ `AttributeError` في الحال', 'An `AttributeError` on that very line'), B('تُصحح إلى `stock` من نفسها', 'It is corrected to `stock` by itself'), B('خطأ `NameError` عند القراءة', 'A `NameError` when you read it')], B('الكتابة تنشئ الصفة. والقراءة بخطأ إملائي هي التي ترفع `AttributeError`.', 'Writing makes the attribute. It is reading with a misspelling that raises an `AttributeError`.')),
    Q(B('أين تفحص أن الكمية ليست سالبة؟', 'Where do you check that the quantity is not negative?'), [B('داخل الصنف، قبل أي تغيير', 'Inside the class, before any change'), B('في كل مكان يُستعمل فيه الصنف', 'In every place that uses the class'), B('في التقرير، قبل طباعة الأرقام', 'In the report, before the numbers print'), B('لا تفحص، وتثق بمن يستعمله', 'Nowhere, and you trust whoever uses it')], B('مكان واحد لا يُنسى، والخطأ يظهر في السطر الذي صنعه.', 'It is one place that is not forgotten, and the error shows on the line that made it.')),
    Q(B('ماذا تعني الشرطة في `self._lines`؟', 'What does the underscore in `self._lines` mean?'), [B('تفصيل داخلي، لا يُستعمل من الخارج', 'An inside detail, not to be used from outside'), B('صفة ثابتة ترفع خطأ عند تغييرها', 'A fixed attribute that raises an error on change'), B('صفة مشتركة بين كل كائنات الصنف', 'An attribute shared by all the objects of a class'), B('صفة تُحذف تلقائياً في آخر البرنامج', 'An attribute that is deleted when the program ends')], B('اتفاق بين المبرمجين. بايثون لا تمنعك، لكنها إشارة: قد يتغير غداً.', 'It is an agreement among programmers. Python does not stop you, but it is a sign: it may change tomorrow.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass Box:\n    def __init__(self):\n        self.n = 1\na = Box()\nb = a\nb.n = 5\nprint(a.n)\n```', 'What does this code print?\n\n```\nclass Box:\n    def __init__(self):\n        self.n = 1\na = Box()\nb = a\nb.n = 5\nprint(a.n)\n```'), ['5'], B('اسمان لكائن واحد. و`Box()` ثانية هي التي تصنع كائناً آخر.', 'They are two names for one object. A second `Box()` is what makes another.'), {}, 'class Box:\n    def __init__(self):\n        self.n = 1\na = Box()\nb = a\nb.n = 5\nprint(a.n)'),
    T(B('ما الدالة الجاهزة التي تعيد صفات الكائن في قاموس؟', 'Which built-in function returns the attributes of an object in a dictionary?'), ['vars', 'vars()', 'vars(x)'], B('هي أسرع نظرة داخل أي كائن حين تبحث عن خطأ.', 'It is the quickest look inside an object when you search for a mistake.')),
    O(B('رتّب ما يحدث في دالة تغير الكائن وتحرس قواعده.', 'Put in order what happens in a method that changes an object and guards its rules.'), [B('تحويل القيم إلى النوع الصحيح', 'Turn the values into the right type'), B('فحص كل القواعد', 'Check all of the rules'), B('رفع الخطأ إن وُجد', 'Raise the error if there is one'), B('تغيير الصفات', 'Change the attributes')], B('لا تغيير قبل آخر فحص، وإلا بقي الكائن نصف متغير عند الخطأ.', 'There is no change before the last check, or the object is left half changed when there is an error.'))
  ]
};
