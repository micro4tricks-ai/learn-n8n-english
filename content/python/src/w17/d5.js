// Python week 17, day 5 — when a class and when a function: classmethod constructors and staticmethod, an API client class around a session, with and __enter__/__exit__, signs of a class that is too big.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('متى صنف ومتى دالة؟', 'When a class, and when a function?'),
  goal: B('تختار بين الدالة والصنف لسبب واضح، وتكتب عميل API في صنف نظيف يُغلق وحده، وتعرف علامات الصنف الذي كبر أكثر مما يجب.',
    'You choose between a function and a class for a clear reason, write an API client in a clean class that closes itself, and know the signs of a class that has grown too big.'),
  learn: [
    L(B('ابدأ بدالة', 'Start with a function'),
      B('الصنف أداة، لا هدف. قبل أن تكتبه اسأل: **ما الحالة التي تعيش بين نداء ونداء؟**\n\n- **لا حالة**: دالة. `parse_price(text)` تأخذ وتعيد. لا تحتاج إلى صنف.\n- **بيانات فقط**: `@dataclass`. `Order` يحمل خمس قيم تنتقل معاً.\n- **حالة وعمل عليها**: صنف. الحساب له رصيد يحرسه، والعميل له جلسة ومفتاح.\n- **ثلاث دوال أو أكثر تأخذ المعاملات الأربعة نفسها**: علامة قوية على صنف مختبئ. `get(session, base, token, path)` و`post(session, base, token, path, data)`...\n\n**وعلامات صنف لا داعي له:**\n\n- فيه `__init__` ودالة واحدة أخرى. هو دالة تلبس ثياب صنف.\n- اسمه `Manager` أو `Helper` أو `Utils`، ولا تعرف ما الشيء الذي يمثله.\n- كل دواله لا تستعمل `self`. هذا ملف `.py`، والملف يجمع الدوال جيداً.\n\nوالانتقال سهل في الاتجاهين. فاكتب الأبسط، وغيّر حين ترى السبب، لا قبله.',
        'A class is a tool, and not a goal. Before you write one ask: **what state lives between one call and the next?**\n\n- **No state**: a function. `parse_price(text)` takes and returns. It needs no class.\n- **Only data**: a `@dataclass`. An `Order` holds five values that travel together.\n- **State, and work on it**: a class. An account has a balance that it guards, and a client has a session and a key.\n- **Three functions or more that take the same four parameters**: a strong sign of a hidden class. `get(session, base, token, path)`, `post(session, base, token, path, data)` and so on.\n\n**Signs of a class that is not needed:**\n\n- It has an `__init__` and one other method. It is a function dressed as a class.\n- Its name is `Manager`, `Helper` or `Utils`, and you do not know which thing it stands for.\n- None of its methods uses `self`. That is a `.py` file, and a file is good at holding functions together.\n\nThe change is easy both ways. So write the simpler one, and change when you see the reason, not before.'),
      `# too much: a class with one method and nothing to remember
class PriceParser:
    def __init__(self, text):
        self.text = text
    def parse(self):
        return float(self.text.replace("SAR", "").replace(",", ""))

# enough
def parse_price(text):
    return float(text.replace("SAR", "").replace(",", ""))

print(PriceParser("1,250 SAR").parse() == parse_price("1,250 SAR"))

# something lives between the calls: a class is right
class RunningMean:
    def __init__(self):
        self.count = self.total = 0
    def add(self, value):
        self.count += 1
        self.total += value
        return self.total / self.count

mean = RunningMean()
print([mean.add(v) for v in (10, 20, 60)])`,
      B('تحويل كل شيء إلى أصناف «لأن هذا أكثر احترافاً». الكود الجيد هو ما يفهمه من يقرؤه أسرع. وكثير من مكتبة بايثون نفسها دوال.', 'Turning everything into classes “because it is more professional”. Good code is what the reader understands faster. Much of the library of Python itself is functions.'), { run: 1 }),
    L(B('`classmethod`: طريقة أخرى للصنع', '`classmethod`: another way to make one'),
      B('`__init__` واحدة، والبيانات تأتي من أماكن كثيرة: JSON، وسطر CSV، والبيئة. لا تملأ `__init__` بأسئلة عن نوع ما وصل. اجعلها بسيطة، واكتب لكل مصدر **صانعاً** له اسم:\n\n```\nOrder.from_json(text)\nOrder.from_row(row)\nClient.from_env()\n```\n\n`@classmethod` فوق الدالة يجعلها تأخذ **الصنف** `cls` بدل الكائن. ولهذا تكتب `cls(...)` لا اسم الصنف: فإذا ناداها فرع، صنعت كائناً من الفرع.\n\nوتعرفها من قبل: `date.fromisoformat("2027-01-04")` و`datetime.now()` و`dict.fromkeys(...)`.\n\n**و`@staticmethod`** لا تأخذ `self` ولا `cls`. دالة عادية تسكن داخل الصنف لأن معناها له وحده. استعملها قليلاً: دالة خارج الصنف تكفي في الغالب.\n\n**والقاعدة:** `__init__` تأخذ قيماً جاهزة ولا تقرأ ملفاً ولا تتصل بشبكة. الصانع يقرأ ويحوّل، ثم يناديها.',
        'There is one `__init__`, and the data comes from many places: JSON, a CSV line, the environment. Do not fill `__init__` with questions about what came in. Keep it simple, and write for each source a **maker** that has a name:\n\n```\nOrder.from_json(text)\nOrder.from_row(row)\nClient.from_env()\n```\n\nThe `@classmethod` above the method makes it take the **class**, `cls`, and not the object. This is why you write `cls(...)` and not the name of the class: if a child calls it, it makes an object of the child.\n\nYou know it from before: `date.fromisoformat("2027-01-04")`, `datetime.now()` and `dict.fromkeys(...)`.\n\n**`@staticmethod`** takes neither `self` nor `cls`. It is a plain function that lives inside the class, as its meaning belongs to it alone. Use it rarely: a function outside the class is mostly enough.\n\n**The rule:** `__init__` takes values that are ready, and does not read a file or go to the network. The maker reads and converts, and then calls it.'),
      `import json
from dataclasses import dataclass

@dataclass(frozen=True)
class Product:
    name: str
    price: float

    @classmethod
    def from_row(cls, line):
        name, price = line.split(";")
        return cls(name.strip(), cls.clean(price))

    @classmethod
    def from_json(cls, text):
        data = json.loads(text)
        return cls(data["name"], cls.clean(data["price"]))      # extra keys are left out

    @staticmethod
    def clean(price):
        return float(str(price).replace("SAR", "").replace(",", ""))

class Used(Product):
    pass

print(Product.from_row("Bag ; 1,250 SAR"))
print(Product.from_json('{"name": "Pen", "price": "5", "color": "blue"}'))
print(Used.from_row("Desk;300"))                                # cls is Used here
print(Product("Bag", 1250.0) == Product.from_row("Bag;1250"))`,
      B('`def __init__(self, data): if isinstance(data, str): ... elif isinstance(data, dict): ...`. لا يعرف أحد ما الذي يقبله إلا بقراءته كله. ثلاثة صناع بأسمائهم أوضح.', '`def __init__(self, data): if isinstance(data, str): ... elif isinstance(data, dict): ...`. Nobody knows what it takes without reading all of it. Three makers with names are clearer.'), { run: 1 }),
    L(B('عميل API في صنف', 'An API client in a class'),
      B('في الأسبوع 13 كتبت دوال تأخذ كل مرة الجلسة والعنوان والمهلة. هذه حالة مشتركة، فهي صنف:\n\n- **`__init__`** تحفظ العنوان والجلسة والمهلة، والرمز في ترويسات الجلسة. ولا تتصل بأحد.\n- **`_request`** مكان واحد للشبكة: المهلة، و`raise_for_status`، ومعنى الأخطاء. الشرطة السفلية في أول الاسم تقول: للداخل فقط.\n- **دوال بلغة العمل**: `order(7)` و`paid_orders()`. من يستعمل الصنف لا يرى روابط ولا أرقام صفحات.\n\n**والجلسة تأتي من الخارج** ولها قيمة بديلة. فالفحص يعطي `FakeSession` لا شبكة فيها، كما في الأسبوع 13.\n\n**والأخطاء بلغتك أيضاً.** `NotFound("order 7")` أوضح من `HTTPError: 404 Client Error`. وتكتب `from None` أو `from e` بحسب حاجة من يقرأ السجل إلى السبب.\n\n**و`repr`**: لا تطبع الرمز فيه أبداً. من هنا تتسرب المفاتيح إلى السجلات. الأصل الذي تكتبه بايثون لا يظهر شيئاً، لكن `@dataclass` يطبع كل الحقول. فاكتب `field(repr=False)` للسر.',
        'In week 13 you wrote functions that take the session, the address and the timeout each time. That is shared state, so it is a class:\n\n- **`__init__`** keeps the address, the session and the timeout, and puts the token in the headers of the session. It calls nobody.\n- **`_request`** is one place for the network: the timeout, `raise_for_status` and the meaning of errors. The underscore at the start of the name says: for the inside only.\n- **Methods in the language of the work**: `order(7)` and `paid_orders()`. Whoever uses the class sees no addresses and no page numbers.\n\n**The session comes from outside**, and has a default. So a test gives a `FakeSession` with no network in it, as in week 13.\n\n**The errors are in your language too.** `NotFound("order 7")` is clearer than `HTTPError: 404 Client Error`. You write `from None` or `from e`, depending on whether the reader of the log needs the cause.\n\n**And `repr`**: never print the token in it. This is a way for keys to leak into logs. The one that Python writes shows nothing, but a `@dataclass` prints all of its fields. So write `field(repr=False)` for the secret.'),
      `class NotFound(Exception):
    """The API has no such thing."""

class ShopClient:
    def __init__(self, base_url, token, session, timeout=10):
        self.base_url, self.session, self.timeout = base_url.rstrip("/"), session, timeout
        self.session.headers["Authorization"] = f"Bearer {token}"

    def _request(self, method, path, **options):
        reply = self.session.request(method, self.base_url + path, timeout=self.timeout, **options)
        if reply.status_code == 404:
            raise NotFound(path)
        reply.raise_for_status()
        return reply.json()

    def order(self, number):
        return self._request("GET", f"/orders/{number}")

    def orders(self, status):
        page = 1
        while page:                                       # the pages stay a secret of the class
            data = self._request("GET", "/orders", params={"status": status, "page": page})
            yield from data["items"]
            page = data["next"]

    def __repr__(self):
        return f"ShopClient({self.base_url!r})"           # no token here

# --- a fake session: the same shape, and no network
class Reply:
    def __init__(self, status_code, data=None):
        self.status_code, self.data = status_code, data
    def raise_for_status(self):
        if self.status_code >= 400:
            raise OSError(f"status {self.status_code}")
    def json(self):
        return self.data

class FakeSession:
    def __init__(self):
        self.headers, self.calls = {}, []
    def request(self, method, url, timeout, params=None):
        self.calls.append((method, url, params))
        if params:
            return Reply(200, {"items": [params["page"] * 10], "next": 2 if params["page"] == 1 else None})
        return Reply(200, {"id": 7}) if url.endswith("/7") else Reply(404)

session = FakeSession()
shop = ShopClient("https://shop.example/api/", "not-a-real-token", session)
print(shop, shop.order(7), list(shop.orders("paid")))
print(session.calls[-1])
try:
    shop.order(99)
except NotFound as e:
    print("no such order:", e)`,
      B('`requests.get` في كل دالة من دوال الصنف. نُسيت المهلة في واحدة، والرمز في أخرى. باب واحد إلى الشبكة: `_request`.', '`requests.get` in each method of the class. The timeout is forgotten in one, and the token in another. One door to the network: `_request`.'), { run: 1 }),
    L(B('`with` مع صنفك', '`with` and your own class'),
      B('`with open(...)` تغلق الملف ولو وقع خطأ. ويفعلها أي صنف فيه دالتان:\n\n- `__enter__` تعمل عند الدخول، وما تعيده يأخذه الاسم بعد `as`. في الغالب `return self`.\n- `__exit__(self, kind, error, trace)` تعمل عند الخروج **دائماً**. ثلاثة معاملات عن الخطأ، أو ثلاثة `None` إذا لم يقع شيء.\n\nوما تعيده `__exit__` له معنى: `True` تعني «ابتلع الخطأ». و`None` أو `False` تتركه يخرج، وهو ما تريده في الغالب. فلا تكتب فيها `return`.\n\nأين تفيدك؟ جلسة تُغلق، وملف قفل يُحذف، ومجلد مؤقت، وقياس الوقت، وقاعدة بيانات في الأسبوع القادم: نجاح يحفظ، وخطأ يتراجع.\n\n**والأقصر** حين لا يكون لك صنف: `contextlib.closing(x)` تنادي `x.close()` في النهاية. وفي الأسبوع 26 تكتبها بدالة واحدة و`yield`.',
        '`with open(...)` closes the file even if there is an error. Any class with two methods can do that:\n\n- `__enter__` runs at the start, and the name after `as` gets what it returns. That is mostly `return self`.\n- `__exit__(self, kind, error, trace)` **always** runs at the end. It gets three parameters about the error, or three times `None` if nothing happened.\n\nWhat `__exit__` returns has a meaning: `True` says “swallow the error”. `None` or `False` lets it out, which is mostly what you want. So write no `return` in it.\n\nWhere does it help you? A session that is closed, a lock file that is deleted, a temporary folder, taking the time, and the database of next week: success saves, and an error goes back.\n\n**The shorter way**, when you have no class: `contextlib.closing(x)` calls `x.close()` at the end. In week 26 you write one with a single function and a `yield`.'),
      `class Batch:
    """Gathers rows, and writes them all at the end, or none of them if there was an error."""
    def __init__(self, store):
        self.store, self.rows = store, []

    def add(self, row):
        self.rows.append(row)

    def __enter__(self):
        return self

    def __exit__(self, kind, error, trace):
        if kind is None:
            self.store.extend(self.rows)
        else:
            print(f"left out {len(self.rows)} rows because of {kind.__name__}")

store = []
with Batch(store) as batch:
    batch.add("order 1")
    batch.add("order 2")
print(store)

try:
    with Batch(store) as batch:
        batch.add("order 3")
        batch.add("order " + 4)
except TypeError as e:
    print("still came out:", type(e).__name__)
print(store)`,
      B('`return True` في `__exit__`. كل خطأ داخل `with` يختفي بصمت، حتى خطأ في اسم متغير. لا تبتلع إلا نوعاً تسميه.', 'A `return True` in `__exit__`. Every error inside the `with` vanishes with no sound, even a wrong name of a variable. Swallow only a kind that you name.'), { run: 1 }),
    L(B('صنف كبر أكثر مما يجب', 'A class that has grown too big'),
      B('`class Shop` يقرأ الإعدادات، ويتصل بالشبكة، ويحسب الضريبة، ويرسم HTML، ويرسل البريد. 900 سطر، وكل تغيير يخيفك. اسمه **god object**.\n\n**العلامات:**\n\n- لا تستطيع أن تصف عمله دون «و»: «يقرأ الطلبات **و**يرسل البريد».\n- لتفحص حساب الضريبة تحتاج إلى مفتاح بريد.\n- صفات يستعملها نصف الدوال فقط، ونصف آخر يستعمل صفات أخرى. هذان صنفان في ثوب واحد.\n\n**والتقسيم خطوة خطوة، والفحوص خضراء بعد كل خطوة:**\n\n1. أخرج ما لا يستعمل `self`: يصير دوال.\n2. أخرج البيانات: تصير `dataclass`.\n3. أخرج كل باب إلى الخارج (شبكة، ملفات، بريد) في صنف له، ومرره معاملاً.\n4. ما يبقى صنف قصير يقود القطع. وهذا هو شكل مشروعك غداً.\n\nولا تعد كتابة كل شيء من الصفر. برنامج يعمل فيه إجابات عن حالات نسيتها.',
        '`class Shop` reads the settings, goes to the network, counts the tax, draws HTML and sends email. It has 900 lines, and every change scares you. It is called a **god object**.\n\n**The signs:**\n\n- You cannot say what it does with no “and”: “it reads the orders **and** sends the email”.\n- To test the tax you need the key of an email account.\n- Some attributes are used by half of the methods only, and the other half uses others. These are two classes in one dress.\n\n**Split it step by step, with the tests green after each step:**\n\n1. Take out what does not use `self`: it becomes functions.\n2. Take out the data: it becomes a `dataclass`.\n3. Take out each door to the outside (network, files, email) into a class of its own, and hand it in as a parameter.\n4. What stays is a short class that leads the parts. That is the shape of your project tomorrow.\n\nDo not write everything again from zero. A program that works holds answers to cases that you have forgotten.'),
      `from dataclasses import dataclass

# 2. the data
@dataclass(frozen=True)
class Order:
    number: int
    amount: float

# 1. what needs no self
def with_vat(amount, rate=0.15):
    return round(amount * (1 + rate), 2)

# 3. a door to the outside, in its own class
class Outbox:
    def __init__(self):
        self.messages = []
    def send(self, text):
        self.messages.append(text)

# 4. what stays: short, and leads the parts
class Billing:
    def __init__(self, notifier):
        self.notifier = notifier
    def bill(self, orders):
        total = sum(with_vat(o.amount) for o in orders)
        self.notifier.send(f"{len(orders)} orders, {total:,.2f} SAR with VAT")
        return total

outbox = Outbox()
print(Billing(outbox).bill([Order(7, 100), Order(8, 250.5)]))
print(outbox.messages)
print(with_vat(10))                          # tested alone: no email and no shop`,
      B('تقسيم إلى عشرين صنفاً كل واحد خمسة أسطر، تقفز بينها لتفهم عملاً واحداً. قسّم عند حد طبيعي: بيانات، وحساب، وأبواب إلى الخارج.', 'Splitting into twenty classes of five lines, where you jump between them to understand one job. Split at a natural border: data, counting, and doors to the outside.'), { run: 1 })
  ],
  practice: [
    P('افتح آخر ثلاثة برامج كتبتها. اكتب لكل صنف أو مجموعة دوال: ما الحالة التي تعيش بين النداءات؟', 'Open the last three programs that you wrote. For each class or group of functions write: what state lives between the calls?', 'إذا كان الجواب «لا شيء»، فهي دوال. وإذا تكررت أربعة معاملات، فهو صنف.', 'If the answer is “none”, they are functions. If four parameters repeat, it is a class.'),
    P('استبدل `cls(...)` في `from_row` بـ `Product(...)` وشغّل مثال `Used`.', 'Replace `cls(...)` in `from_row` with `Product(...)`, and run the example of `Used`.', 'يعود `Product` لا `Used`. ضاع الفرع بصمت.', 'You get a `Product` and not a `Used`. The child was lost with no sound.'),
    P('حوّل `ShopClient` إلى `dataclass` فيه حقل `token` واطبعه.', 'Turn `ShopClient` into a `dataclass` with a `token` field, and print it.', 'الرمز ظاهر على الشاشة. ثم اكتب `token: str = field(repr=False)`.', 'The token is on the screen. Then write `token: str = field(repr=False)`.'),
    P('أضف `return True` إلى `Batch.__exit__` وأعد التشغيل.', 'Add a `return True` to `Batch.__exit__` and run it again.', 'لا تظهر `still came out`. اختفى الخطأ ولم يعرف به أحد.', 'There is no `still came out`. The error vanished and nobody knew.'),
    P('أضف إلى `ShopClient` الدالتين `__enter__` و`__exit__`، ودالة `close` تغلق الجلسة.', 'Give `ShopClient` an `__enter__`, an `__exit__` and a `close` that closes the session.', 'تكتب `with ShopClient(...) as shop:`. وأضف `close` إلى `FakeSession` لتتأكد أنها نوديت.', 'You write `with ShopClient(...) as shop:`. Add a `close` to the `FakeSession` to make sure that it was called.'),
    P('صف كل صنف كتبته هذا الأسبوع بجملة واحدة بلا «و».', 'Say what each class of yours of this week does, in one sentence with no “and”.', 'ما تعثرت فيه مرشح للتقسيم.', 'The one that you got stuck at is a good one to split.')
  ],
  drills: [
    D(B('الأصناف التي تعرف وقتها: أكمل `Period` (حقلان `start` و`end` من `date`). `from_text("2027-01-04..2027-01-10")` و`month(2027, 2)` صانعان. و`days` خاصية تعد اليومين معاً. و`end` قبل `start` ترفع `ValueError`. والصانعان يعملان مع فرع أيضاً.', 'Complete `Period` (two `date` fields, `start` and `end`). `from_text("2027-01-04..2027-01-10")` and `month(2027, 2)` are makers. `days` is a property that counts both ends. An `end` before the `start` raises a `ValueError`. The makers work with a child class too.'),
      'from dataclasses import dataclass\nfrom datetime import date, timedelta\n\n\n@dataclass(frozen=True)\nclass Period:\n    start: date\n    end: date\n',
      { test: 'p = Period.from_text("2027-01-04..2027-01-10")\nassert p == Period(date(2027, 1, 4), date(2027, 1, 10)) and p.days == 7\nassert Period.month(2027, 2).days == 28 and Period.month(2028, 2).days == 29\nassert Period.month(2027, 12) == Period(date(2027, 12, 1), date(2027, 12, 31))\nassert Period.from_text(" 2027-01-04 .. 2027-01-04 ").days == 1\ntry:\n    Period.from_text("2027-01-10..2027-01-04")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("the end is before the start")\nclass Holiday(Period):\n    pass\nassert type(Holiday.month(2027, 3)) is Holiday and type(Holiday.from_text("2027-01-01..2027-01-02")) is Holiday' },
      [B('آخر يوم في الشهر: أول الشهر التالي ناقص يوم. وديسمبر يحتاج إلى سنة جديدة.', 'The last day of a month is the first of the next one minus a day. December needs a new year.'), B('`__post_init__` للفحص، و`cls(...)` في الصانعين.', '`__post_init__` for the check, and `cls(...)` in the makers.')],
      'from dataclasses import dataclass\nfrom datetime import date, timedelta\n\n\n@dataclass(frozen=True)\nclass Period:\n    start: date\n    end: date\n\n    def __post_init__(self):\n        if self.end < self.start:\n            raise ValueError("the end is before the start")\n\n    @property\n    def days(self):\n        return (self.end - self.start).days + 1\n\n    @classmethod\n    def from_text(cls, text):\n        start, end = text.split("..")\n        return cls(date.fromisoformat(start.strip()), date.fromisoformat(end.strip()))\n\n    @classmethod\n    def month(cls, year, month):\n        following = date(year + month // 12, month % 12 + 1, 1)\n        return cls(date(year, month, 1), following - timedelta(days=1))\n'),
    D(B('ثلاث دوال تحمل المعاملات نفسها. اجمعها في الصنف `Wallet(currency, rates)`: `add(amount, currency)` تحوّل إلى عملة المحفظة وتجمع، و`total` خاصية مقربة إلى رقمين، و`rates` فيها سعر كل عملة بالريال. وعملة غير معروفة ترفع `KeyError` ولا تغير المجموع.', 'Three functions carry the same parameters. Put them into the class `Wallet(currency, rates)`: `add(amount, currency)` converts to the currency of the wallet and adds, `total` is a property rounded to two digits, and `rates` has the price of each currency in SAR. An unknown currency raises a `KeyError` and does not change the total.'),
      'def convert(amount, source, target, rates):\n    return amount * rates[source] / rates[target]\n\n\ndef add(total, amount, source, target, rates):\n    return total + convert(amount, source, target, rates)\n\n\ndef show(total, target, rates):\n    return f"{total:.2f} {target}"\n',
      { test: 'rates = {"SAR": 1, "USD": 3.75, "EUR": 4.0}\nw = Wallet("USD", rates)\nw.add(10, "USD"); w.add(75, "SAR")\nassert w.total == 30.0, w.total\nassert str(w) == "30.00 USD", str(w)\ntry:\n    w.add(5, "XYZ")\nexcept KeyError:\n    assert w.total == 30.0\nelse:\n    raise AssertionError("unknown currency")\nother = Wallet("SAR", rates); other.add(1, "EUR")\nassert other.total == 4.0 and w.total == 30.0\nw.add(0.001, "USD"); w.add(0.004, "USD")\nassert w.total in (30.0, 30.01), "round only when you show"\ntry:\n    w.total = 0\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("total is read only")' },
      [B('`self._total` في الداخل، و`@property` تعيد `round(self._total, 2)`.', '`self._total` inside, and a `@property` that returns `round(self._total, 2)`.'), B('`__str__` مكان `show`.', '`__str__` in place of `show`.')],
      'class Wallet:\n    def __init__(self, currency, rates):\n        self.currency, self.rates = currency, rates\n        self._total = 0\n\n    def add(self, amount, currency):\n        self._total += amount * self.rates[currency] / self.rates[self.currency]\n\n    @property\n    def total(self):\n        return round(self._total, 2)\n\n    def __str__(self):\n        return f"{self.total:.2f} {self.currency}"\n'),
    D(B('أكمل `Client(base_url, session)`: `get(path)` تنادي `session.get(رابط, timeout=10)` وتعيد `json()`. الحالة 404 ترفع `NotFound`، و429 و5xx ترفع `TryLater`، وما فوق 400 غيرها يرفع `BadRequest`. والثلاثة فروع من `ClientError`. ولا شرطتان مائلتان في وسط الرابط.', 'Complete `Client(base_url, session)`: `get(path)` calls `session.get(url, timeout=10)` and returns the `json()`. Status 404 raises `NotFound`, 429 and 5xx raise `TryLater`, and any other from 400 up raises `BadRequest`. All three are children of `ClientError`. There are no two slashes in the middle of the URL.'),
      'class ClientError(Exception):\n    pass\n\n\nclass Client:\n    def __init__(self, base_url, session):\n        self.base_url, self.session = base_url, session\n\n    def get(self, path):\n        return self.session.get(self.base_url + path).json()\n',
      { test: 'class Reply:\n    def __init__(self, code):\n        self.status_code = code\n    def json(self):\n        return {"code": self.status_code}\nclass Fake:\n    def __init__(self):\n        self.code, self.calls = 200, []\n    def get(self, url, timeout):\n        self.calls.append((url, timeout))\n        return Reply(self.code)\nfake = Fake()\nfor base, path in (("https://a.example/api/", "/orders"), ("https://a.example/api", "orders")):\n    assert Client(base, fake).get(path) == {"code": 200}\n    assert fake.calls[-1] == ("https://a.example/api/orders", 10), fake.calls[-1]\nfor code, kind in ((404, NotFound), (429, TryLater), (500, TryLater), (503, TryLater), (400, BadRequest), (401, BadRequest)):\n    fake.code = code\n    try:\n        Client("https://a.example", fake).get("/x")\n    except ClientError as e:\n        assert type(e) is kind, (code, type(e))\n    else:\n        raise AssertionError(f"{code} must raise")' },
      [B('`base_url.rstrip("/")` و`path.lstrip("/")`', '`base_url.rstrip("/")` and `path.lstrip("/")`'), B('افحص 404 ثم 429 و5xx ثم الباقي.', 'Check 404, then 429 and 5xx, then the others.')],
      'class ClientError(Exception):\n    pass\n\n\nclass NotFound(ClientError):\n    pass\n\n\nclass TryLater(ClientError):\n    pass\n\n\nclass BadRequest(ClientError):\n    pass\n\n\nclass Client:\n    def __init__(self, base_url, session):\n        self.base_url, self.session = base_url.rstrip("/"), session\n\n    def get(self, path):\n        url = f"{self.base_url}/{path.lstrip(\'/\')}"\n        reply = self.session.get(url, timeout=10)\n        code = reply.status_code\n        if code == 404:\n            raise NotFound(url)\n        if code == 429 or code >= 500:\n            raise TryLater(f"{code}: {url}")\n        if code >= 400:\n            raise BadRequest(f"{code}: {url}")\n        return reply.json()\n'),
    D(B('اكتب `Changes(target)` يعمل مع `with`: داخله تغير القاموس `target` كما تريد. إذا خرجت بلا خطأ يبقى التغيير، وإذا وقع خطأ يعود القاموس **نفسه** كما كان، والخطأ يخرج. و`as` تعطي القاموس.', 'Write `Changes(target)` that works with `with`: inside it you change the dictionary `target` as you like. If you leave with no error the change stays, and if there is an error the **same** dictionary goes back to what it was, and the error comes out. `as` gives the dictionary.'),
      'class Changes:\n    def __init__(self, target):\n        self.target = target\n\n    def __enter__(self):\n        return self\n\n    def __exit__(self, kind, error, trace):\n        return True\n',
      { test: 'stock = {"pen": 5, "tags": ["a"]}\nsame = stock\nwith Changes(stock) as s:\n    s["pen"] = 4\n    s["bag"] = 1\nassert stock == {"pen": 4, "tags": ["a"], "bag": 1} and s is stock\ntry:\n    with Changes(stock) as s:\n        s["pen"] = 0\n        del s["bag"]\n        s["tags"].append("b")\n        s["new"] = 1 / 0\nexcept ZeroDivisionError:\n    pass\nelse:\n    raise AssertionError("the error must come out")\nassert same is stock and stock == {"pen": 4, "tags": ["a"], "bag": 1}, stock' },
      [B('احفظ نسخة عميقة في `__enter__`، ففي القاموس قوائم.', 'Keep a deep copy in `__enter__`, as there are lists in the dictionary.'), B('للرجوع: `self.target.clear()` ثم `self.target.update(self.before)`.', 'To go back: `self.target.clear()`, then `self.target.update(self.before)`.')],
      'import copy\n\n\nclass Changes:\n    def __init__(self, target):\n        self.target = target\n\n    def __enter__(self):\n        self.before = copy.deepcopy(self.target)\n        return self.target\n\n    def __exit__(self, kind, error, trace):\n        if kind is not None:\n            self.target.clear()\n            self.target.update(self.before)\n'),
    D(B('قسّم `Shop` الذي يعمل كل شيء. المطلوب: الدالة `total(orders)` بلا صنف، والدالة `render(orders)` تعيد النص، والصنف `Report(source, notifier)` فيه `run()`: يقرأ من `source()`، ويرسل النص بـ `notifier.send`، ويعيد المجموع. وبلا طلبات لا يرسل ويعيد 0.', 'Split the `Shop` that does everything. Wanted: a function `total(orders)` with no class, a function `render(orders)` that returns the text, and a class `Report(source, notifier)` with a `run()`: it reads from `source()`, sends the text with `notifier.send`, and returns the total. With no orders it sends nothing and returns 0.'),
      'class Shop:\n    def __init__(self):\n        self.orders = [{"name": "Pen", "amount": 5}, {"name": "Bag", "amount": 130}]\n\n    def do_everything(self):\n        total = 0\n        text = ""\n        for order in self.orders:\n            total += order["amount"]\n            text += f"{order[\'name\']}: {order[\'amount\']}\\n"\n        text += f"total: {total}"\n        print("SENDING", text)\n',
      { test: 'orders = [{"name": "Pen", "amount": 5}, {"name": "Bag", "amount": 130}]\nassert total(orders) == 135 and total([]) == 0\nassert render(orders) == "Pen: 5\\nBag: 130\\ntotal: 135", render(orders)\nclass Box:\n    def __init__(self):\n        self.messages = []\n    def send(self, text):\n        self.messages.append(text)\nbox = Box()\nassert Report(lambda: orders, box).run() == 135\nassert box.messages == [render(orders)]\nassert Report(lambda: [], box).run() == 0 and len(box.messages) == 1\nassert Report(lambda: (o for o in orders), box).run() == 135 and box.messages[-1] == render(orders), "a generator can be read once"' },
      [B('`render` تنادي `total`.', '`render` calls `total`.'), B('`orders = list(self.source())` فالمولد يُقرأ مرة واحدة.', '`orders = list(self.source())`, as a generator can be read only once.')],
      'def total(orders):\n    return sum(order["amount"] for order in orders)\n\n\ndef render(orders):\n    lines = [f"{order[\'name\']}: {order[\'amount\']}" for order in orders]\n    return "\\n".join([*lines, f"total: {total(orders)}"])\n\n\nclass Report:\n    def __init__(self, source, notifier):\n        self.source, self.notifier = source, notifier\n\n    def run(self):\n        orders = list(self.source())\n        if not orders:\n            return 0\n        self.notifier.send(render(orders))\n        return total(orders)\n')
  ],
  code: [
    C(B('هيكل عميل API', 'The frame of an API client'), `import os

import requests


class ApiError(Exception):
    """The service refused or did not answer."""


class ApiClient:
    """with ApiClient.from_env() as api: api.get("/orders", page=1)"""

    def __init__(self, base_url, token, session=None, timeout=15):
        self.base_url, self.timeout = base_url.rstrip("/"), timeout
        self.session = session or requests.Session()
        self.session.headers["Authorization"] = f"Bearer {token}"

    @classmethod
    def from_env(cls):
        try:
            return cls(os.environ["SHOP_URL"], os.environ["SHOP_TOKEN"])
        except KeyError as e:
            raise ApiError(f"the setting {e} is missing") from None

    def get(self, path, **params):
        return self._request("GET", path, params=params)

    def post(self, path, data):
        return self._request("POST", path, json=data)

    def _request(self, method, path, **options):
        url = f"{self.base_url}/{path.lstrip('/')}"
        try:
            reply = self.session.request(method, url, timeout=self.timeout, **options)
            reply.raise_for_status()
            return reply.json()
        except requests.RequestException as e:
            raise ApiError(f"{method} {path}: {type(e).__name__}") from e

    def close(self):
        self.session.close()

    def __enter__(self):
        return self

    def __exit__(self, kind, error, trace):
        self.close()

    def __repr__(self):
        return f"{type(self).__name__}({self.base_url!r})"


if __name__ == "__main__":
    try:
        with ApiClient.from_env() as api:
            print(api, api.get("/orders", page=1))
    except ApiError as e:
        print(e)`, {}),
    C(B('قياس وقت خطوة بـ `with`', 'Taking the time of a step with `with`'), `from time import perf_counter

class Timed:
    """with Timed("reading", log): ...  -> log gets one line, also when the step failed."""
    def __init__(self, name, log=print, clock=perf_counter):
        self.name, self.log, self.clock = name, log, clock

    def __enter__(self):
        self.started = self.clock()
        return self

    def __exit__(self, kind, error, trace):
        self.seconds = self.clock() - self.started
        end = "done" if kind is None else f"failed with {kind.__name__}"
        self.log(f"{self.name}: {end} in {self.seconds:.1f}s")

ticks = iter([0, 1.5, 10, 10.2])                    # a clock for the trial
with Timed("reading", clock=lambda: next(ticks)) as step:
    pass
print(step.seconds)
try:
    with Timed("sending", clock=lambda: next(ticks)):
        raise ConnectionError("no network")
except ConnectionError:
    print("the error came out")`)
  ],
  words: [
    W('class method', 'دالة تأخذ الصنف نفسه، وتصلح صانعاً له اسم', 'a method that takes the class itself; good as a maker with a name', 'The class method `from_json` makes an order.'),
    W('static method', 'دالة عادية تسكن داخل صنف', 'a plain function that lives inside a class', 'A static method has no `self`.'),
    W('API client', 'صنف يجمع كل كلامك مع خدمة واحدة', 'a class that holds all of your talk with one service', 'The API client knows the pages and the token.'),
    W('to swallow an error', 'أن تمسك الخطأ ولا تخبر به أحداً', 'to catch an error and tell nobody about it', 'Never swallow an error that you did not expect.'),
    W('responsibility', 'العمل الواحد الذي يُسأل عنه الصنف', 'the one job that a class answers for', 'This class has only one responsibility.'),
    W('to refactor', 'أن تحسن شكل الكود دون أن تغير ما يعمله', 'to make the shape of code better with no change to what it does', 'Refactor in small steps, with the tests green.')
  ],
  read: [
    R('Python Tutorial: Classes', 'https://docs.python.org/3/tutorial/classes.html#a-first-look-at-classes', 'راجع الأجزاء 9.3 إلى 9.4 بعد أن كتبت أصنافك.', 'Go back to parts 9.3 to 9.4, now that you have written your own.'),
    R('Python: With Statement Context Managers', 'https://docs.python.org/3/reference/datamodel.html#with-statement-context-managers', 'تعريف `__enter__` و`__exit__` القصير.', 'The short definition of `__enter__` and `__exit__`.')
  ],
  challenge: B('خذ عميل API الذي كتبته في مشروع الأسبوع 13، واجعله صنفاً له `with` وصانع `from_env` وأخطاء بأسمائها، وفحوصه كلها بجلسة وهمية. ثم اكتب للناس سطر استعمال واحداً في أول الملف. هل يكفي وحده ليستعمله زميل لم ير الكود؟',
    'Take the API client that you wrote in the project of week 13, and make it a class with `with`, a maker `from_env` and errors that have names, with all of its tests on a fake session. Then write one line of use at the top of the file. Is that enough for a colleague who has never seen the code?'),
  quiz: [
    Q(B('أي حالة تحتاج إلى صنف؟', 'Which case needs a class?'), [B('جلسة ورمز تستعملهما خمس دوال', 'A session and a token used by five functions'), B('تحويل نص السعر إلى رقم عشري', 'Turning the text of a price into a number'), B('جمع قائمة من المبالغ مع الضريبة', 'Adding up a list of amounts with the tax'), B('قراءة ملف إعدادات عند البداية', 'Reading a settings file once when the program starts')], B('حالة تعيش بين النداءات. والبقية تأخذ وتعيد، فهي دوال.', 'State that lives between the calls. The others take and return, so they are functions.')),
    Q(B('لماذا `cls(...)` لا `Order(...)` داخل `from_json`؟', 'Why `cls(...)` and not `Order(...)` inside `from_json`?'), [B('ليصنع الفرع كائناً من نوعه', 'So that a child makes its own kind'), B('لأن اسم الصنف غير معروف هناك', 'As the class name is not known there'), B('ليعمل قبل أن تعمل `__init__`', 'So that it runs before `__init__`'), B('لأنه يمنع تعديل الكائن بعد صنعه', 'As it stops changes to the object')], B('`Used.from_json(...)` تعيد `Used`. واسم مكتوب بيدك كان سيعيد الأصل.', '`Used.from_json(...)` returns a `Used`. A name written by hand would return the parent.')),
    Q(B('ما الذي يجب ألا تفعله `__init__`؟', 'What should `__init__` not do?'), [B('الاتصال بالشبكة', 'Go to the network'), B('حفظ القيم في `self`', 'Keep values in `self`'), B('فحص القيم الخاطئة', 'Check for wrong values'), B('وضع قيم بديلة', 'Set default values')], B('صنع الكائن يجب أن يكون سريعاً ولا يفشل لسبب بعيد. اترك القراءة لصانع له اسم.', 'Making an object should be quick, and not fail for a far reason. Leave the reading to a maker with a name.')),
    Q(B('`__exit__` تعيد `True`. ما الذي يحدث لخطأ وقع داخل `with`؟', '`__exit__` returns `True`. What happens to an error inside the `with`?'), [B('يختفي ولا يعرف به أحد', 'It vanishes and nobody knows'), B('يخرج بعد إغلاق الملف', 'It comes out after the closing'), B('يُكتب في السجل تلقائياً', 'It is written to the log'), B('يعاد تشغيل ما في الداخل', 'The inside runs once more')], B('ولهذا لا تكتب `return` فيها إلا إذا قصدت ابتلاع نوع بعينه.', 'This is why you write no `return` in it, unless you mean to swallow one certain kind.')),
    Q(B('ما أخطر ما في `@dataclass` فيه حقل `token`؟', 'What is the danger of a `@dataclass` with a `token` field?'), [B('طباعته تكشف الرمز', 'Printing it shows the token'), B('الرمز يصبح قابلاً للتعديل', 'The token can be changed'), B('المقارنة تصبح بطيئة جداً', 'Comparing becomes very slow'), B('لا يقبل نصاً أطول من 64 حرفاً', 'It takes at most 64 letters')], B('سطر سجل واحد فيه الكائن يكفي ليتسرب. `field(repr=False)` يخفيه.', 'One log line with the object in it is enough for a leak. `field(repr=False)` hides it.')),
    Q(B('أول خطوة في تقسيم صنف من 900 سطر؟', 'What is the first step in splitting a class of 900 lines?'), [B('إخراج الدوال التي بلا `self`', 'Take out the methods with no `self`'), B('إعادة كتابته من الصفر في ملف جديد', 'Write it again from zero in a new file'), B('جعله أصلاً ترث منه أصناف كثيرة', 'Make it a parent that many classes inherit'), B('تحويل كل دالة فيه إلى صنف مستقل', 'Turn each of its methods into a class')], B('أسهل خطوة وأقلها خطراً، والفحوص تبقى خضراء بعدها.', 'It is the easiest step with the least danger, and the tests stay green after it.')),
    T(B('أي مزخرف تكتبه فوق `def from_json(cls, text)`؟', 'Which decorator do you write above `def from_json(cls, text)`?'), ['@classmethod', 'classmethod'], B('بها يصل الصنف نفسه في المعامل الأول، لا كائن منه.', 'With it the class itself comes in the first parameter, and not an object of it.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nclass Box:\n    def __enter__(self):\n        print("in", end=" ")\n        return 5\n    def __exit__(self, *error):\n        print("out", end=" ")\nwith Box() as b:\n    print(b, end=" ")\n```', 'What does this code print?\n\n```\nclass Box:\n    def __enter__(self):\n        print("in", end=" ")\n        return 5\n    def __exit__(self, *error):\n        print("out", end=" ")\nwith Box() as b:\n    print(b, end=" ")\n```'), ['in 5 out'], B('الاسم بعد `as` يأخذ ما تعيده `__enter__`، لا الكائن نفسه.', 'The name after `as` gets what `__enter__` returns, and not the object itself.'), {}, 'class Box:\n    def __enter__(self):\n        print("in", end=" ")\n        return 5\n    def __exit__(self, *error):\n        print("out", end=" ")\nwith Box() as b:\n    print(b, end=" ")'),
    O(B('رتّب تقسيم صنف كبير.', 'Put the splitting of a big class in order.'), [B('فحوص لما يعمله اليوم', 'Tests for what it does today'), B('إخراج الدوال بلا `self`', 'Take out what has no `self`'), B('إخراج البيانات إلى `dataclass`', 'Take out the data to a `dataclass`'), B('إخراج الشبكة والبريد', 'Take out the network and the email'), B('قراءة ما بقي: صنف قصير يقود', 'Read what stays: a short class that leads')], B('بلا فحوص في البداية لا تعرف هل كسرت شيئاً.', 'With no tests at the start you do not know whether you broke something.'))
  ]
};
