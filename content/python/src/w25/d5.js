// Python week 25, day 5 — the functools toolbox: results kept for a while, cached_property, singledispatch, sorting with several rules, reduce or a loop.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صندوق أدوات `functools`', 'The `functools` toolbox'),
  goal: B('تحفظ ناتجاً مدة معلومة، وتحسب خاصية مرة واحدة، وتختار السلوك حسب النوع، وترتب بأكثر من قاعدة، وتعرف متى تكفي حلقة عادية.',
    'You keep a result for a set time, work a property out only once, choose what happens by the type, and sort by several rules. And you know when an ordinary loop is enough.'),
  learn: [
    L(B('ناتج محفوظ له عمر', 'A kept result with an age'),
      B('في الأسبوع السابع حفظت النتائج بـ `lru_cache`. وشرطها أن الناتج لا يتغير أبداً. لكن سعر الدولار يتغير كل ساعة، وقائمة المدن كل أسبوع. تريد: **احفظه عشر دقائق ثم اسأل من جديد**.\n\nلا توجد أداة جاهزة لهذا في المكتبة القياسية، وأنت الآن تكتبها في خمسة عشر سطراً: مزخرف له إعداد (أمس الأول)، وذاكرة في قاموس (اليوم الأول)، وساعة تدخل من الباب (الأسبوع 22).\n\n**أربعة قرارات في كل ذاكرة مؤقتة:**\n\n1. **المفتاح.** كل ما يغير الناتج يجب أن يكون فيه. ناتج يخص المستخدم ومفتاحه لا يذكر المستخدم = تسريب.\n2. **العمر.** اسأل: ما أسوأ ما يحدث إن كان الرقم قديماً عشر دقائق؟\n3. **الخطأ لا يُحفظ.** وإلا بقي انقطاع ثانية واحدة عشر دقائق.\n4. **الحجم.** قاموس يكبر كل يوم يملأ الذاكرة. احذف القديم، أو ضع حداً.\n\n**وفخ خامس**: إن كان الناتج قائمة أو قاموساً، فكل من يناديك يأخذ **الكائن نفسه**. واحد يضيف إليه، فيراه الجميع. أعد `tuple`، أو كائناً لا يتغير.\n\nوكل ما فيه `lru_cache` يعطيك `cache_info()` لترى كم مرة نفعت، و`cache_clear()` لتبدأ من جديد في الاختبارات.',
        'In week seven you kept results with `lru_cache`. Its condition is that the result never changes. But the price of the dollar changes each hour, and the list of cities each week. What you want is: **keep it for ten minutes, and then ask again**.\n\nThe standard library has no ready tool for this, and you can now write one in fifteen lines: a decorator with a setting (day two), a memory in a dictionary (day one), and a clock that comes in by the door (week 22).\n\n**Four decisions in every cache:**\n\n1. **The key.** All that changes the result must be in it. A result that belongs to one user, with a key that does not name the user, is a leak.\n2. **The age.** Ask: what is the worst that can happen if the number is ten minutes old?\n3. **An error is not kept.** If it were, a break of one second would last for ten minutes.\n4. **The size.** A dictionary that grows each day fills the memory. Take the old ones out, or set a limit.\n\n**And a fifth trap**: if the result is a list or a dictionary, everyone who calls gets **the same object**. One adds something to it, and all of them see it. Return a `tuple`, or an object that cannot change.\n\nEverything under `lru_cache` gives you `cache_info()`, to see how often it helped, and `cache_clear()`, to start again in tests.'),
      `import time
from functools import lru_cache, wraps

def cached_for(seconds, clock=time.monotonic):
    def decorate(function):
        kept = {}                              # arguments -> (when, result)
        @wraps(function)
        def wrapper(*args):
            now = clock()
            if args in kept and now - kept[args][0] < seconds:
                return kept[args][1]
            result = function(*args)           # an error goes up from here, and is not kept
            for old in [key for key, (when, _) in kept.items() if now - when >= seconds]:
                del kept[old]
            kept[args] = (now, result)
            return result
        wrapper.clear = kept.clear
        return wrapper
    return decorate

now, asked = [0], []

@cached_for(600, clock=lambda: now[0])
def rate(currency):
    asked.append(currency)
    return {"USD": 3.75, "EUR": 4.1}[currency]

print(rate("USD"), rate("USD"), rate("EUR"), asked)
now[0] = 599
rate("USD"); print("after 599 s:", len(asked), "questions")
now[0] = 600
rate("USD"); print("after 600 s:", len(asked), "questions")

@lru_cache
def cities():
    return ["Riyadh", "Jeddah"]                # a list: everyone gets the same one

cities().append("Atlantis")
print(cities(), cities.cache_info())`,
      B('حفظت `my_orders()` بلا متغيرات، والدالة تقرأ المستخدم الحالي من متغير عام. أول من دخل صباحاً رأى الجميع طلباته.', 'You kept `my_orders()`, which has no arguments and reads the current user from a global variable. Everybody saw the orders of the first person who came in that morning.'), { run: 1 }),
    L(B('`cached_property`: خاصية تُحسب مرة', '`cached_property`: a property that is worked out once'),
      B('`@property` تعيد الحساب في كل قراءة. لمجموع ثلاثة أرقام لا بأس. أما قراءة ملف أو جمع مئة ألف صف فلا.\n\n```\nclass Report:\n    @cached_property\n    def total(self):\n        return sum(row["total"] for row in self.rows)\n```\n\nأول `report.total` يحسب ويحفظ الناتج **في الكائن نفسه**، والبقية تقرأ المحفوظ. وحين يذهب الكائن يذهب ناتجه معه.\n\n**لماذا لا `@lru_cache` على دالة الصنف؟** لأن `self` يصير جزءاً من المفتاح، فتبقى الذاكرة ممسكة بكل كائن مر عليها، حتى بعد أن انتهيت منه. في خدمة تعمل شهراً هذا تسرب للذاكرة.\n\n**شرطان:**\n\n- البيانات لا تتغير بعد أول قراءة. وإن تغيرت فامسح المحفوظ بيدك: `del report.total`، ويُحسب من جديد. والأسلم أن يكون ذلك داخل الدالة التي تغير البيانات.\n- الصنف له `__dict__`. فلا تعمل مع `@dataclass(slots=True)`. وتعمل مع `frozen=True`، لأنها تكتب في القاموس مباشرة.\n\nوالاسم مهم: من يقرأ `report.total` يظن أنها فورية. إن كانت تتصل بالشبكة فاجعلها دالة: `report.fetch_total()`. الأقواس تحذير.',
        'A `@property` works its value out again each time it is read. For the sum of three numbers that is fine. For reading a file, or for adding up a hundred thousand rows, it is not.\n\n```\nclass Report:\n    @cached_property\n    def total(self):\n        return sum(row["total"] for row in self.rows)\n```\n\nThe first `report.total` works it out and keeps the result **in the object itself**, and the rest read what is kept. When the object goes, its result goes with it.\n\n**Why not `@lru_cache` on the method?** Because `self` becomes part of the key. Then the cache holds on to each object that ever came by, even when you are done with it. In a service that runs for a month, that is a memory leak.\n\n**Two conditions:**\n\n- The data do not change after the first reading. If they do, take out what is kept yourself: `del report.total`, and it is worked out again. It is safest to do this inside the method that changes the data.\n- The class has a `__dict__`. So it does not work with `@dataclass(slots=True)`. It does work with `frozen=True`, because it writes straight into the dictionary.\n\nThe name matters: whoever reads `report.total` believes that it is instant. If it goes over the network, make it a method: `report.fetch_total()`. The brackets are a warning.'),
      `import gc
import weakref
from functools import cached_property, lru_cache

class Report:
    def __init__(self, rows):
        self.rows = list(rows)

    @cached_property
    def total(self):
        print("  adding up", len(self.rows), "rows")
        return sum(self.rows)

    def add(self, amount):
        self.rows.append(amount)
        self.__dict__.pop("total", None)       # like del self.total, and fine if it was never read

report = Report([100, 50])
print(report.total, report.total)
report.add(25)
print(report.total)

class Leaky:
    @lru_cache
    def total(self):
        return 1

def is_gone(make):
    thing = make()
    thing.total() if callable(thing.total) else thing.total
    watch = weakref.ref(thing)                 # looks at the object without holding it
    del thing
    gc.collect()
    return watch() is None

print("Report is gone from the memory:", is_gone(lambda: Report([1])))
print("Leaky is gone from the memory:", is_gone(Leaky))`,
      B('عدّلت صفاً في التقرير، وبقي المجموع القديم في الصفحة الأخيرة. لم يخطئ أحد في الجمع: كان محفوظاً من قبل.', 'You changed a row of the report, and the last page still had the old total. Nobody added up wrongly: it had been kept from before.'), { run: 1 }),
    L(B('`singledispatch`: السلوك حسب النوع', '`singledispatch`: what happens depends on the type'),
      B('دالة تكتب أي قيمة في خلية تقرير: المبلغ بفاصلة، والتاريخ بشكل معين، و`None` شرطة. الطريق المعتاد سلسلة `isinstance` تطول مع كل نوع جديد، والملف نفسه يتغير كل مرة.\n\n`@singledispatch` تجعلها دالة لكل نوع، ويختار بايثون بينها حسب **نوع المتغير الأول**:\n\n```\n@singledispatch\ndef cell(value):\n    return str(value)            # لكل ما لا نعرفه\n\n@cell.register\ndef _(value: date):\n    return f"{value:%d/%m/%Y}"\n```\n\nوتكتب النوع في التلميح فقط، ويمكن أن تجمع: `value: int | float`.\n\n**كيف يختار؟** يأخذ أقرب نوع في سلسلة الوراثة. و`bool` نوع من `int`، فلو نسيته لظهر `True` في التقرير رقماً. فسجّله وحده. ويخبرك `cell.dispatch(bool)` أي دالة ستعمل.\n\n**متى تستعملها؟** حين تكون الأنواع كثيرة، أو حين يضيف كل ملف نوعه دون لمس الأصل. ولنوعين أو ثلاثة لا تتغير، `match` أو `if` أوضح: تراها كلها أمامك.\n\n**واجعل المجهول خطأ** إن كان الصمت خطراً. في التقرير `str(value)` مقبولة. وفي الفواتير ارفع `TypeError`.',
        'A function writes any value into a cell of a report: an amount with a comma, a date in a certain form, and `None` as a dash. The usual way is a chain of `isinstance`, which grows with each new type, and the same file changes each time.\n\n`@singledispatch` makes it one function for each type, and Python chooses between them by **the type of the first argument**:\n\n```\n@singledispatch\ndef cell(value):\n    return str(value)            # for all that we do not know\n\n@cell.register\ndef _(value: date):\n    return f"{value:%d/%m/%Y}"\n```\n\nYou only write the type in the hint, and you can join some: `value: int | float`.\n\n**How does it choose?** It takes the nearest type in the line of inheritance. A `bool` is a kind of `int`, so if you forget it, a `True` shows up in the report as a number. Register it by itself. And `cell.dispatch(bool)` tells you which function will run.\n\n**When do you use it?** When there are many types, or when each file adds its own type without touching the original. For two or three types that do not change, a `match` or an `if` is clearer: you see them all in front of you.\n\n**Make the unknown an error** if silence is dangerous. In a report, `str(value)` will do. In invoices, raise a `TypeError`.'),
      `from datetime import date, datetime
from decimal import Decimal
from functools import singledispatch

@singledispatch
def cell(value):
    raise TypeError(f"no form for a {type(value).__name__}: {value!r}")

@cell.register
def _(value: str):
    return value.strip()

@cell.register
def _(value: int | float | Decimal):
    return f"{value:,.2f}"

@cell.register
def _(value: bool):                            # a bool is an int too: it needs its own
    return "yes" if value else "no"

@cell.register
def _(value: date):
    return f"{value:%d/%m/%Y}"

@cell.register
def _(value: None):
    return "-"

@cell.register(list)
@cell.register(tuple)
def _(value):
    return " | ".join(cell(item) for item in value)

print(cell(["  Sara ", 1234.5, True, date(2027, 3, 1), None]))
print(cell(datetime(2027, 3, 1, 14, 30)))      # a datetime is a kind of date
print(cell.dispatch(bool) is cell.dispatch(int))
try:
    cell({"a": 1})
except TypeError as error:
    print(error)`,
      B('سجلت `date` ثم أعطيتها `datetime`، فاختفى الوقت من التقرير. الأقرب في الوراثة هو `date`، ولم يكن هناك خطأ يراه أحد.', 'You registered `date` and gave it a `datetime`, so the time was gone from the report. The nearest type in the line is `date`, and there was no error for anyone to see.'), { run: 1 }),
    L(B('ترتيب بأكثر من قاعدة', 'Sorting by more than one rule'),
      B('أكثر طلبات العمل ترتيب مركب: العاجل أولاً، ثم الأقدم، ثم الأكبر مبلغاً.\n\n**1. مفتاح من عدة قيم.** بايثون يقارن الأول، وعند التساوي الثاني:\n\n```\nkey=lambda t: (RANK[t["level"]], t["day"], -t["total"])\n```\n\nالسالب يقلب اتجاه رقم واحد. والنص والتاريخ لا سالب لهما، فإن أردت عكس أحدهما فرتّب مرتين، **من الأقل أهمية إلى الأهم**. فترتيب بايثون مستقر: المتساويان يبقيان كما كانا.\n\n**2. مفتاح جاهز وأسرع:** `itemgetter("day", "total")` للقواميس والقوائم، و`attrgetter("due")` للكائنات، وكلاهما من `operator`.\n\n**3. `None` تكسر الترتيب**، فهي لا تُقارن بتاريخ. اجعل المفتاح يقول أولاً هل هي ناقصة: `(t["due"] is None, t["due"] or date.max)`. فيأتي الناقص في الآخر.\n\n**4. قاعدة لا تُكتب مفتاحاً**، مثل: قارن الاثنين معاً وقرر. اكتب دالة تعيد رقماً سالباً أو صفراً أو موجباً، ومررها في `cmp_to_key`.\n\n**5. كائنات تقارن نفسها.** اكتب `__eq__` و`__lt__`، وتكمل `@total_ordering` الباقي. ولصنف بيانات، `order=True` من الأسبوع 17 أبسط.',
        'What work asks for is usually a mixed order: the urgent first, then the oldest, then the largest amount.\n\n**1. A key with several values.** Python compares the first, and the second when those are equal:\n\n```\nkey=lambda t: (RANK[t["level"]], t["day"], -t["total"])\n```\n\nThe minus turns the direction of one number round. A text or a date has no minus, so to turn one of those round, sort twice, **from what matters least to what matters most**. The sorting of Python is stable: two equal ones stay as they were.\n\n**2. A ready and quicker key:** `itemgetter("day", "total")` for dictionaries and lists, and `attrgetter("due")` for objects, both from `operator`.\n\n**3. A `None` breaks the sorting**, since it cannot be compared with a date. Let the key say first whether it is missing: `(t["due"] is None, t["due"] or date.max)`. Then the missing ones come last.\n\n**4. A rule that cannot be written as a key**, such as: look at the two together and decide. Write a function that returns a number below zero, a zero, or one above it, and pass it through `cmp_to_key`.\n\n**5. Objects that compare themselves.** Write `__eq__` and `__lt__`, and `@total_ordering` completes the rest. For a data class, the `order=True` of week 17 is simpler.'),
      `from datetime import date
from functools import cmp_to_key
from operator import itemgetter

tickets = [
    {"id": 1, "level": "normal", "due": date(2027, 3, 5), "total": 90},
    {"id": 2, "level": "urgent", "due": None, "total": 10},
    {"id": 3, "level": "urgent", "due": date(2027, 3, 9), "total": 40},
    {"id": 4, "level": "urgent", "due": date(2027, 3, 9), "total": 70},
    {"id": 5, "level": "normal", "due": date(2027, 3, 2), "total": 20},
]
RANK = {"urgent": 0, "normal": 1}

def order(ticket):
    due = ticket["due"]
    return RANK[ticket["level"]], due is None, due or date.max, -ticket["total"]

print([t["id"] for t in sorted(tickets, key=order)])

try:
    sorted(tickets, key=itemgetter("due"))
except TypeError as error:
    print("TypeError:", error)

names = [("Omar", "Jeddah"), ("Sara", "Abha"), ("Huda", "Jeddah")]
names.sort(key=itemgetter(0), reverse=True)    # what matters least: the name, from Z to A
names.sort(key=itemgetter(1))                  # what matters most: the city, from A to Z
print(names)

def larger_together(a, b):                     # which way round makes the larger number?
    return int(b + a) - int(a + b)

print("".join(sorted(["9", "34", "3", "5"], key=cmp_to_key(larger_together))))`,
      B('كتبت `"high" < "low" < "medium"` دون أن تدري: رتبت بالنص نفسه، فجاء الترتيب أبجدياً. المستويات تحتاج إلى قاموس أرقام.', 'You wrote `"high" < "low" < "medium"` without knowing: you sorted by the text itself, so the order was that of the alphabet. Levels need a dictionary of numbers.'), { run: 1 }),
    L(B('`reduce`، أم حلقة عادية؟', '`reduce`, or an ordinary loop?'),
      B('`reduce(f, items, start)` تأخذ قيمة، وتدمج فيها العناصر واحداً بعد واحد: `f(f(f(start, a), b), c)`.\n\nوأغلب استعمالاتها لها اسم أوضح:\n\n| بدل `reduce` | اكتب |\n|---|---|\n| جمع | `sum` |\n| ضرب | `math.prod` |\n| أكبر أو أصغر | `max` و`min` |\n| كلها صحيحة | `all` |\n| لصق نصوص | `"".join` |\n| المراحل كلها لا الأخيرة فقط | `accumulate` |\n\nفمتى تنفع؟ حين يكون الدمج **دالة لها اسم**، والناتج من نوع العناصر نفسه: دمج إعدادات من ثلاث طبقات، أو اتحاد مجموعات، أو تمرير نص في قائمة خطوات (كتبتها أول يوم بحلقة).\n\n```\nsettings = reduce(merge, [defaults, from_file, from_env], {})\n```\n\nوضع قيمة البداية دائماً، وإلا رفعت خطأ مع القائمة الفارغة.\n\n**والسؤال الأخير لهذا الأسبوع كله.** عندك الآن إغلاق ومزخرف ومولد وصنف يدور و`functools`. فمتى تترك كل ذلك؟\n\n- إن قرأ زميلك السطر مرتين ليفهمه، فاكتب حلقة.\n- إن استُعملت الأداة مرة واحدة، فالأغلب أنك لا تحتاج إلى أداة.\n- إن وفرت تكراراً في ثلاثة أماكن، فهي تستحق.\n\nالأدوات ليست علامة على المهارة. الكود الذي يقرؤه غيرك بسهولة هو العلامة.',
        '`reduce(f, items, start)` takes a value and works the items into it, one after another: `f(f(f(start, a), b), c)`.\n\nMost of its uses have a clearer name:\n\n| In place of `reduce` | Write |\n|---|---|\n| adding | `sum` |\n| multiplying | `math.prod` |\n| the largest or smallest | `max` and `min` |\n| all of them are true | `all` |\n| joining texts | `"".join` |\n| every step, and not only the last | `accumulate` |\n\nSo when does it help? When the merging is **a function with a name**, and the result is of the same kind as the items: settings from three layers, the union of several sets, a text that goes through a list of steps (you wrote that on day one, with a loop).\n\n```\nsettings = reduce(merge, [defaults, from_file, from_env], {})\n```\n\nAlways give the start value. Without it, an empty list raises an error.\n\n**And the last question for this whole week.** You now have closures, decorators, generators, classes that loop, and `functools`. When do you leave all of that alone?\n\n- If a colleague has to read the line twice to understand it, write a loop.\n- If the tool is used once, you probably need no tool.\n- If it saves you from the same lines in three places, it is worth it.\n\nTools are not the sign of skill. Code that others can read with ease is the sign.'),
      `import math
from functools import reduce

def merge(low, high):
    """high wins; dictionaries inside are merged and not replaced."""
    result = dict(low)
    for key, value in high.items():
        both = isinstance(value, dict) and isinstance(result.get(key), dict)
        result[key] = merge(result[key], value) if both else value
    return result

defaults = {"vat": 15, "mail": {"host": "localhost", "port": 25}, "debug": False}
from_file = {"mail": {"host": "mail.example.com"}}
from_env = {"mail": {"port": 587}, "debug": True}

print(reduce(merge, [defaults, from_file, from_env], {}))
print(defaults["mail"])                        # the originals did not change
print(defaults | from_file)                    # | goes only one level deep: the port is lost

print(reduce(set.union, [{"Riyadh"}, {"Jeddah", "Abha"}, {"Abha"}], set()) == {"Riyadh", "Jeddah", "Abha"})
print(math.prod([2, 3, 7]), "is clearer than", reduce(lambda a, b: a * b, [2, 3, 7], 1))

print(reduce(merge, [], {}))
try:
    reduce(merge, [])
except TypeError as error:
    print("TypeError:", error)`,
      B('كتبت سطر `reduce` فيه `lambda` وشرط وقاموس، وكنت فخوراً به. بعد شهر أصلحت فيه خطأ، فكتبته حلقة من أربعة أسطر.', 'You wrote one line of `reduce` with a `lambda`, a condition and a dictionary, and were proud of it. A month later you had to cure a mistake in it, and wrote a loop of four lines.'), { run: 1 })
  ],
  practice: [
    P('ضع `@cached_for(600)` على دالة لك تسأل خدمة عن سعر أو قائمة، واطبع سطراً عند كل سؤال حقيقي.', 'Put `@cached_for(600)` on a function of yours that asks a service for a price or a list, and print a line for each real question.', 'سطر واحد كل عشر دقائق، مهما كثر النداء.', 'One line in ten minutes, however often you call.'),
    P('اجعل `cities()` في المثال الأول تعيد `tuple`، وحاول `append` مرة أخرى.', 'Let `cities()` in the first example return a `tuple`, and try the `append` again.', '`AttributeError`: الخطأ ظهر عند من أخطأ، ولم يصل إلى غيره.', 'An `AttributeError`: it shows where the mistake was made, and reaches nobody else.'),
    P('ابحث في أصنافك عن `@property` فيها حلقة أو قراءة ملف. هل تُقرأ أكثر من مرة؟', 'Look in your classes for a `@property` with a loop in it, or one that reads a file. Is it read more than once?', 'حولها إلى `@cached_property`، واكتب متى تُمسح.', 'Turn it into a `@cached_property`, and write down when it is cleared.'),
    P('أضف إلى `cell` نوعاً جديداً: `timedelta` تظهر ساعات ودقائق، في ملف آخر، دون لمس الأصل.', 'Add a new type to `cell`: a `timedelta` that shows as hours and minutes. Do it in another file, without touching the original.', '`cell(timedelta(minutes=95))` تعطي `1:35`.', '`cell(timedelta(minutes=95))` gives `1:35`.'),
    P('رتب قائمة عملائك: من عليه مبلغ أولاً، ثم الأكبر مبلغاً، ثم الاسم.', 'Sort your list of customers: first those who owe money, then the largest amount, and then the name.', 'مفتاح من ثلاث قيم، أولها `c["owes"] == 0`.', 'A key with three values, the first of which is `c["owes"] == 0`.'),
    P('ابحث عن `reduce` في كودك أو كود غيرك، واسأل: هل لها اسم أوضح في الجدول؟', 'Look for a `reduce` in your code or in somebody else’s, and ask: does the table have a clearer name for it?', 'أغلبها يصير `sum` أو `math.prod` أو حلقة.', 'Most of them become a `sum`, a `math.prod` or a loop.')
  ],
  drills: [
    D(B('اكتب `cached_for(seconds, clock)`: يحفظ الناتج لكل متغيرات، **والمسماة منها أيضاً**، أقل من `seconds` ثانية. الخطأ لا يُحفظ، والناتج `None` يُحفظ. و`function.clear()` تمسح الكل.', 'Write `cached_for(seconds, clock)`: it keeps the result for each set of arguments, **the named ones too**, for less than `seconds` seconds. An error is not kept, and a result of `None` is. `function.clear()` takes everything out.'),
      `import time
from functools import wraps


def cached_for(seconds, clock=time.monotonic):
    def decorate(function):
        kept = {}
        @wraps(function)
        def wrapper(*args):
            if not kept.get(args):
                kept[args] = function(*args)
            return kept[args]
        return wrapper
    return decorate
`,
      { test: `now, asked, answers = [50.0], [], {}
@cached_for(10, clock=lambda: now[0])
def ask(name, city="Riyadh"):
    asked.append((name, city))
    if name == "broken" and len(asked) % 2:
        raise ConnectionError("down")
    return answers.get(name)
answers["a"] = 1
assert [ask("a"), ask("a")] == [1, 1] and len(asked) == 1, "the second call asks nobody"
answers["a"] = 2
assert ask("a", city="Jeddah") == 2 and len(asked) == 2, "another city is another result"
now[0] = 59.9
assert ask("a") == 1, "still fresh"
now[0] = 60.0
assert ask("a") == 2 and len(asked) == 3, "ten seconds are over"
assert ask("none") is None and ask("none") is None and len(asked) == 4, "a None is a result too"
try:
    ask("broken")
except ConnectionError:
    pass
ask("broken")
assert len(asked) == 6, "an error must not be kept"
ask.clear()
ask("a")
assert len(asked) == 7, "clear takes everything out"` },
      [B('المفتاح: `(args, tuple(sorted(kwargs.items())))`. والقيمة: `(now, result)`.', 'The key: `(args, tuple(sorted(kwargs.items())))`. The value: `(now, result)`.'), B('اسأل `if key in kept`، لا هل القيمة صحيحة، ثم قارن العمر. و`wrapper.clear = kept.clear`.', 'Ask `if key in kept`, and not whether the value is true. Then compare the age. And `wrapper.clear = kept.clear`.')],
      `import time
from functools import wraps


def cached_for(seconds, clock=time.monotonic):
    def decorate(function):
        kept = {}

        @wraps(function)
        def wrapper(*args, **kwargs):
            key = args, tuple(sorted(kwargs.items()))
            now = clock()
            if key in kept and now - kept[key][0] < seconds:
                return kept[key][1]
            result = function(*args, **kwargs)
            kept[key] = now, result
            return result

        wrapper.clear = kept.clear
        return wrapper
    return decorate
`),
    D(B('`Basket` يعيد حساب المجموع في كل قراءة. اجعله يُحسب مرة واحدة ثم يُحفظ، ويُحسب من جديد بعد `add` أو `remove` فقط. `remove` لما ليس موجوداً يرفع `KeyError` ولا يمسح شيئاً.', '`Basket` works the total out at each reading. Let it be worked out once and kept, and again only after an `add` or a `remove`. A `remove` of what is not there raises a `KeyError`, and clears nothing.'),
      `class Basket:
    def __init__(self, price_of):
        self.price_of = price_of
        self.items = {}

    @property
    def total(self):
        return sum(self.price_of(code) * n for code, n in self.items.items())

    def add(self, code, n=1):
        self.items[code] = self.items.get(code, 0) + n

    def remove(self, code):
        del self.items[code]
`,
      { test: `asked = []
def price_of(code):
    asked.append(code)
    return {"tea": 6, "cup": 20}[code]
basket = Basket(price_of)
assert basket.total == 0
basket.add("tea", 2)
basket.add("cup")
assert asked == [], "nothing is worked out before somebody reads the total"
assert (basket.total, basket.total, basket.total) == (32, 32, 32)
assert asked == ["tea", "cup"], f"three readings, one calculation: {asked}"
basket.remove("cup")
assert basket.total == 12, "after a remove it is worked out again"
asked.clear()
try:
    basket.remove("spoon")
except KeyError:
    pass
else:
    raise AssertionError("removing what is not there is an error")
assert basket.total == 12 and asked == [], "a failed remove changed nothing, so nothing is worked out"
other = Basket(price_of)
other.add("cup")
assert other.total == 20 and basket.total == 12, "each basket has its own"` },
      [B('`@cached_property` على `total`، ثم `self.__dict__.pop("total", None)` بعد كل تغيير نجح.', '`@cached_property` on `total`, and then `self.__dict__.pop("total", None)` after each change that worked.'), B('في `remove` يأتي المسح **بعد** سطر `del`، فلا يصل إليه إن وقع خطأ.', 'In `remove`, the clearing comes **after** the `del` line, so an error never reaches it.')],
      `from functools import cached_property


class Basket:
    def __init__(self, price_of):
        self.price_of = price_of
        self.items = {}

    @cached_property
    def total(self):
        return sum(self.price_of(code) * n for code, n in self.items.items())

    def _changed(self):
        self.__dict__.pop("total", None)

    def add(self, code, n=1):
        self.items[code] = self.items.get(code, 0) + n
        self._changed()

    def remove(self, code):
        del self.items[code]
        self._changed()
`),
    D(B('اكتب `plain(value)` بـ `singledispatch` لتعطيها لـ `json.dumps(..., default=plain)`: ‏`Decimal` نصاً، والتاريخ والوقت بـ `isoformat()`، و`set` و`frozenset` قائمة مرتبة، والصنف الذي له `to_dict()` ناتجها، وغير ذلك `TypeError` فيه اسم النوع.', 'Write `plain(value)` with `singledispatch`, to be given to `json.dumps(..., default=plain)`: a `Decimal` as a text, a date or a time with `isoformat()`, a `set` or `frozenset` as a sorted list, an object that has a `to_dict()` as the result of it, and for anything else a `TypeError` with the name of the type.'),
      `from datetime import date
from decimal import Decimal
from functools import singledispatch


@singledispatch
def plain(value):
    return str(value)


@plain.register
def _(value: Decimal):
    return float(value)
`,
      { test: `import json
from datetime import date as _d, datetime as _dt
from decimal import Decimal as _D
class Order:
    def to_dict(self):
        return {"number": 7, "total": _D("9.50")}
data = {"price": _D("10.10"), "day": _d(2027, 3, 1), "at": _dt(2027, 3, 1, 9, 5), "tags": {"b", "a"}, "cities": frozenset(["Riyadh", "Abha"]), "order": Order()}
got = json.loads(json.dumps(data, default=plain))
assert got == {"price": "10.10", "day": "2027-03-01", "at": "2027-03-01T09:05:00", "tags": ["a", "b"], "cities": ["Abha", "Riyadh"], "order": {"number": 7, "total": "9.50"}}, got
try:
    json.dumps({"x": object()}, default=plain)
except TypeError as error:
    assert "object" in str(error), "name the type in the message"
else:
    raise AssertionError("an unknown type must be an error")
class Special(Order):
    pass
@plain.register
def _(value: Special):
    return "special"
assert json.dumps(Special(), default=plain) == '"special"', "others must be able to add a type"` },
      [B('الدالة الأولى هي لما لا نعرفه: إن كان له `to_dict` فأعد ناتجها، وإلا فارفع `TypeError`.', 'The first function is for what we do not know: if it has a `to_dict`, return its result, and if not, raise a `TypeError`.'), B('التلميح يقبل الجمع: `value: set | frozenset`. و`datetime` نوع من `date`، فواحدة تكفي.', 'A hint can join types: `value: set | frozenset`. And a `datetime` is a kind of `date`, so one is enough.')],
      `from datetime import date
from decimal import Decimal
from functools import singledispatch


@singledispatch
def plain(value):
    if hasattr(value, "to_dict"):
        return value.to_dict()
    raise TypeError(f"{type(value).__name__} has no JSON form")


@plain.register
def _(value: Decimal):
    return str(value)


@plain.register
def _(value: date):
    return value.isoformat()


@plain.register
def _(value: set | frozenset):
    return sorted(value)
`),
    D(B('اكتب `work_order(tasks)`: قائمة جديدة مرتبة: `high` ثم `normal` ثم `low`، وداخل كل مستوى الأقرب موعداً، ومن لا موعد له في الآخر، ثم الاسم من Z إلى A. مستوى مجهول يأتي بعد `low`.', 'Write `work_order(tasks)`: a new list, sorted by `high`, then `normal`, then `low`. Inside a level, the nearest date comes first and those without a date last, and then the name from Z to A. A level that is not known comes after `low`.'),
      `def work_order(tasks):
    return sorted(tasks, key=lambda task: (task["level"], task["due"], task["name"]))
`,
      { test: `from datetime import date as _d
def t(name, level, day=None):
    return {"name": name, "level": level, "due": day and _d(2027, 3, day)}
tasks = [t("call", "normal", 4), t("pay", "high"), t("print", "low", 1), t("ship", "high", 9), t("scan", "high", 9), t("clean", "someday", 1), t("mail", "high", 2), t("pack", "normal"), t("post", "normal")]
before = list(tasks)
got = [task["name"] for task in work_order(tasks)]
assert got == ["mail", "ship", "scan", "pay", "call", "post", "pack", "print", "clean"], got
assert tasks == before, "return a new list, and leave the old one"
assert work_order([]) == []` },
      [B('الاسم معكوس ولا سالب للنص: رتب به أولاً مع `reverse=True`، ثم رتب بالباقي.', 'The name goes the other way, and a text has no minus: sort by it first with `reverse=True`, and then by the rest.'), B('المفتاح الثاني: `(RANK.get(level, len(RANK)), due is None, due or date.max)`.', 'The second key: `(RANK.get(level, len(RANK)), due is None, due or date.max)`.')],
      `from datetime import date
from operator import itemgetter

RANK = {"high": 0, "normal": 1, "low": 2}


def work_order(tasks):
    def place(task):
        due = task["due"]
        return RANK.get(task["level"], len(RANK)), due is None, due or date.max

    by_name = sorted(tasks, key=itemgetter("name"), reverse=True)
    return sorted(by_name, key=place)
`),
    D(B('اكتب `settings(*layers)`: تدمج طبقات الإعدادات، واللاحقة تغلب. القواميس الداخلية تُدمج بأي عمق، والقائمة تُستبدل، والقيمة `None` في طبقة لاحقة **تحذف** المفتاح. لا تغير الطبقات، ولا يشارك الناتج قواميسها.', 'Write `settings(*layers)`: it merges layers of settings, and the later one wins. Dictionaries inside are merged to any depth, a list is replaced, and a `None` in a later layer **removes** the key. Do not change the layers, and let the result share no dictionary with them.'),
      `from functools import reduce


def settings(*layers):
    return reduce(lambda low, high: low | high, layers)
`,
      { test: `base = {"vat": 15, "mail": {"host": "a", "port": 25, "tls": {"on": False, "ca": "x"}}, "tags": [1, 2], "debug": True}
file = {"mail": {"port": 587, "tls": {"on": True}}, "tags": [3]}
import copy
kept = copy.deepcopy([base, file])
got = settings(base, file, {"debug": None, "mail": {"tls": {"ca": None}}, "new": {"x": 1}})
assert got == {"vat": 15, "mail": {"host": "a", "port": 587, "tls": {"on": True}}, "tags": [3], "new": {"x": 1}}, got
assert [base, file] == kept, "the layers must stay as they were"
one = settings(base)
one["mail"]["host"] = "changed"
assert base["mail"]["host"] == "a", "the result shares a dictionary with the first layer"
assert settings() == {}, "no layers: no settings"
assert settings({"a": {"b": 1}}, {"a": 5}) == {"a": 5}, "a number replaces a dictionary"
assert settings({"a": 5}, {"a": {"b": 1}}) == {"a": {"b": 1}}
assert settings({"x": 1}, {"gone": None}) == {"x": 1}, "removing what is not there is fine"` },
      [B('دالة `merge(low, high)` تنادي نفسها، ثم `reduce(merge, layers, {})`.', 'A function `merge(low, high)` that calls itself, and then `reduce(merge, layers, {})`.'), B('لكل قاموس داخلي في `high`: ‏`merge(low.get(key) إن كان قاموساً وإلا {}, value)`. فيخرج قاموس جديد دائماً.', 'For each inner dictionary of `high`, merge it into what `low` has there if that is a dictionary, and into `{}` if not. Then a new one comes out each time.')],
      `from functools import reduce


def merge(low, high):
    result = dict(low)
    for key, value in high.items():
        if value is None:
            result.pop(key, None)
        elif isinstance(value, dict):
            under = result.get(key)
            result[key] = merge(under if isinstance(under, dict) else {}, value)
        else:
            result[key] = value
    return result


def settings(*layers):
    return reduce(merge, layers, {})
`)
  ],
  code: [
    C(B('خمس دقائق من عمر الناتج بلا مزخرف خاص: الوقت جزء من المفتاح', 'Five minutes of age without a decorator of your own: the time is part of the key'), `import time
from functools import lru_cache

@lru_cache(maxsize=256)
def _rate(currency, period):                   # period is not used inside: it only makes the key new
    print("asking for", currency)
    return {"USD": 3.75, "EUR": 4.1}[currency]

def rate(currency, minutes=5, clock=time.time):
    return _rate(currency, int(clock() // (minutes * 60)))

print(rate("USD", clock=lambda: 0), rate("USD", clock=lambda: 299))
print(rate("USD", clock=lambda: 300))          # a new period
print(_rate.cache_info())`),
    C(B('أكثر من ترتيب لصفحة واحدة، والاسم يأتي من الرابط', 'Several orders for one page, with the name coming from the address'), `from operator import itemgetter

SORTS = {
    "newest": (itemgetter("day"), True),
    "largest": (itemgetter("total"), True),
    "name": (lambda order: order["name"].casefold(), False),
}

def sort_orders(orders, by="newest"):
    key, reverse = SORTS.get(by, SORTS["newest"])          # an unknown name gets the usual order
    return sorted(orders, key=key, reverse=reverse)

orders = [{"name": "sara", "day": "2027-03-01", "total": 40}, {"name": "Omar", "day": "2027-03-04", "total": 25},
          {"name": "Huda", "day": "2027-03-02", "total": 90}]
for by in ("newest", "largest", "name", "'; DROP TABLE"):
    print(f"{by:<14}", [order["name"] for order in sort_orders(orders, by)])`)
  ],
  words: [
    W('memoization', 'حفظ ناتج الدالة لكل متغيرات', 'keeping the result of a function for each set of arguments', 'Memoization turns ten questions into one.'),
    W('cache hit', 'نداء وجد ناتجه محفوظاً', 'a call that finds its result already kept', 'The second call is a cache hit.'),
    W('to expire', 'تنتهي صلاحيته', 'to become too old to use', 'The kept rate expires after ten minutes.'),
    W('to invalidate', 'يبطل المحفوظ ليُحسب من جديد', 'to mark a kept result as no longer good', 'Adding a row invalidates the total.'),
    W('to dispatch', 'يوجّه إلى الدالة المناسبة', 'to send to the right place', 'It dispatches by the type of the first argument.'),
    W('tie', 'تساوٍ بين اثنين', 'when two of them are equal', 'In a tie, the older task comes first.')
  ],
  read: [
    R('functools', 'https://docs.python.org/3/library/functools.html', 'اقرأ `cached_property` و`singledispatch` و`cmp_to_key`. لكل منها مثال قصير.', 'Read `cached_property`, `singledispatch` and `cmp_to_key`. Each has a short example.'),
    R('Python HOWTO: Sorting', 'https://docs.python.org/3/howto/sorting.html', 'الصفحة كلها، عشر دقائق. وفيها الترتيب مرتين، والمفاتيح المركبة.', 'The whole page, ten minutes. It has sorting in two steps, and keys with several values.')
  ],
  challenge: B('اختر أبطأ صفحة أو تقرير عندك، وقس زمنه. ثم ضع ذاكرة مؤقتة في **مكان واحد** فقط، واكتب بجانبها جواب الأسئلة الأربعة: المفتاح، والعمر، والخطأ، والحجم. كم صار الزمن؟ وما أسوأ ما قد يراه المستخدم؟',
    'Choose your slowest page or report, and measure its time. Then put a cache in only **one place**, and write next to it the answers to the four questions: the key, the age, the error and the size. What is the time now? And what is the worst that a user may see?'),
  quiz: [
    Q(B('ناتج يختلف من مستخدم إلى آخر، ومفتاح الذاكرة هو الشهر فقط. ماذا يحدث؟', 'A result differs from user to user, and the key of the cache is only the month. What happens?'), [B('يرى مستخدم بيانات غيره', 'One user sees the data of another'), B('يُحسب الناتج في كل نداء', 'The result is worked out at each call'), B('تكبر الذاكرة بلا حد', 'The memory grows without a limit'), B('يقع خطأ عند المستخدم الثاني', 'There is an error for the second user')], B('كل ما يغير الناتج يجب أن يكون في المفتاح. وهذا خطأ خصوصية لا خطأ سرعة.', 'All that changes the result must be in the key. This is a mistake of privacy, and not of speed.')),
    Q(B('لماذا لا يُحفظ الخطأ في ذاكرة عمرها عشر دقائق؟', 'Why is an error not kept in a cache of ten minutes?'), [B('يصير انقطاع لحظة عشر دقائق', 'A short break would last ten minutes'), B('الأخطاء لا تُحفظ في قاموس', 'Errors cannot be kept in a dictionary'), B('الخطأ أكبر من الناتج', 'An error is larger than a result'), B('سيُرفع مرتين في السجل', 'It would be raised twice in the log')], B('تعود الخدمة بعد ثانية، وبرنامجك ما زال يعطي الخطأ القديم. فاحفظ ما نجح فقط.', 'The service is back after a second, and your program still gives the old error. Keep only what succeeded.')),
    Q(B('ما الفرق بين `@cached_property` و`@lru_cache` على دالة في صنف؟', 'On a method, how does `@cached_property` differ from `@lru_cache`?'), [B('تحفظ الناتج في الكائن نفسه', 'It keeps the result in the object itself'), B('أسرع، لأنها مكتوبة بلغة C', 'It is quicker, because it is written in C'), B('تحفظ لكل الكائنات ناتجاً واحداً يتشاركونه', 'It keeps one result that all of the objects share'), B('تنتهي صلاحيتها وحدها بعد مدة', 'It expires by itself after some time')], B('أما lru_cache فتضع self في المفتاح، فتمسك بكل كائن مر عليها ولا يذهب من الذاكرة.', 'An lru_cache puts self into the key, so it holds on to each object that came by, and it never leaves the memory.')),
    Q(B('سجلت في `singledispatch` نوع `int` فقط، ثم ناديت بـ `True`. ماذا يعمل؟', 'You registered only `int` in a `singledispatch`, and then called it with `True`. What runs?'), [B('دالة `int`', 'The one for `int`'), B('الدالة العامة', 'The general one'), B('خطأ `TypeError`', 'A `TypeError`'), B('الاثنتان بالترتيب', 'Both, in order')], B('bool نوع من int، فيأخذ أقرب نوع مسجل. وإن أردت غير ذلك فسجّل bool وحده.', 'A bool is a kind of int, so it takes the nearest type that is registered. If you want something else, register bool by itself.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nrows = [("b", 2), ("a", 2), ("c", 5)]\nprint([name for name, n in sorted(rows, key=lambda r: (-r[1], r[0]))])\n```', 'What does this print?\n\n```\nrows = [("b", 2), ("a", 2), ("c", 5)]\nprint([name for name, n in sorted(rows, key=lambda r: (-r[1], r[0]))])\n```'), ["`['c', 'a', 'b']`", "`['a', 'b', 'c']`", "`['c', 'b', 'a']`", "`['b', 'a', 'c']`"], B('الأكبر أولاً بسبب السالب، وعند التساوي في 2 يأتي الاسم الأسبق أبجدياً.', 'The largest first, because of the minus. The two with a 2 are equal, so the name that is first in the alphabet comes first.'), 'rows = [("b", 2), ("a", 2), ("c", 5)]\nprint([name for name, n in sorted(rows, key=lambda r: (-r[1], r[0]))])'),
    Q(B('`defaults | from_file`، وفي كليهما قاموس `mail`. ماذا يحدث له؟', '`defaults | from_file`, and both have a dictionary `mail`. What happens to it?'), [B('يحل الثاني محل الأول كاملاً', 'The second one replaces the first'), B('يُدمج الاثنان مفتاحاً بمفتاح', 'The two are merged, key by key'), B('يبقى الأول كما هو', 'The first one stays as it is'), B('يصير قائمة فيها الاثنان', 'It becomes a list with both')], B('العلامة | تعمل في المستوى الأول فقط، فتضيع المفاتيح التي لم تُكتب في الملف. وللعمق دالة merge.', 'The | works only on the first level, so the keys that are not in the file are lost. To go deeper you need a merge function.')),
    T(B('أي دالة في `functools` تحول دالة مقارنة تعيد سالباً أو صفراً أو موجباً إلى مفتاح لـ `sorted`؟', 'Which function in `functools` turns a comparing function (below zero, zero, above zero) into a key for `sorted`?'), ['cmp_to_key'], B('تستعملها حين لا تستطيع كتابة القاعدة مفتاحاً لكل عنصر وحده.', 'You use it when the rule cannot be written as a key for each item by itself.')),
    T(B('ما الرقم المطبوع؟\n\n```\nfrom functools import reduce\nprint(reduce(lambda a, b: a * 10 + b, [4, 0, 7], 1))\n```', 'Which number is printed?\n\n```\nfrom functools import reduce\nprint(reduce(lambda a, b: a * 10 + b, [4, 0, 7], 1))\n```'), ['1407'], B('البداية 1، ثم 14، ثم 140، ثم 1407. كل خطوة تأخذ ناتج التي قبلها.', 'It starts at 1, and becomes 14, then 140, then 1407. Each step takes the result of the one before it.'), null, 'from functools import reduce\nprint(reduce(lambda a, b: a * 10 + b, [4, 0, 7], 1))'),
    O(B('رتّب ما تفعله الذاكرة المؤقتة عند نداء انتهت صلاحية ناتجه.', 'Put in order what the cache does at a call whose kept result is too old.'), [B('تصنع المفتاح من المتغيرات', 'It makes the key from the arguments'), B('تجد الناتج، وعمره أكبر من الحد', 'It finds the result, which is over the age'), B('تنادي الدالة الأصلية', 'It calls the original function'), B('تحفظ الناتج مع الوقت', 'It keeps the result with the time'), B('تعيد الناتج الجديد', 'It returns the new result')], B('الحفظ بعد نجاح النداء. فإن وقع خطأ في الخطوة الثالثة لم يُحفظ شيء.', 'The keeping comes after the call succeeded. If there is an error in the third step, nothing is kept.'))
  ]
};
