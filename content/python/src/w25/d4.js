// Python week 25, day 4 — objects that a for loop understands: iter and next, classes with __iter__, one pass or many, next with a default and iter with a stop value, pages of an API.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كائنات تفهمها حلقة `for`', 'Objects that a `for` loop understands'),
  goal: B('تعرف ما تفعله `for` في الداخل، وتكتب أصنافاً تدور عليها كالقوائم، ومنها صفحات API كاملة خلف حلقة واحدة.',
    'You know what a `for` does inside, and you write classes that can be looped over like lists. One of them puts all the pages of an API behind a single loop.'),
  learn: [
    L(B('ماذا تفعل `for` في الداخل؟', 'What does `for` do inside?'),
      B('حلقة `for` ليست سحراً. إنها ثلاث خطوات تستطيع كتابتها بيدك:\n\n```\nit = iter(orders)          # 1. أعطني من يعدّ\nwhile True:\n    try:\n        order = next(it)   # 2. القادم\n    except StopIteration:  # 3. انتهى\n        break\n    print(order)\n```\n\nوهنا كلمتان متشابهتان، والفرق بينهما يفسر نصف مفاجآت بايثون:\n\n- **iterable**: شيء **يمكن** أن تدور عليه: قائمة، أو قاموس، أو نص، أو ملف. تعطيه لـ `iter()`.\n- **iterator**: **من يدور فعلاً**، ويتذكر أين وصل. تعطيه لـ `next()`.\n\nالقائمة كتاب، والـ iterator إصبعك على السطر. للكتاب الواحد أصابع كثيرة، وكل حلقة `for` تضع إصبعاً جديداً في أول صفحة.\n\nأما المولد والملف و`map` و`zip` فهي **أصابع بلا كتاب**: `iter()` عليها تعيدها هي نفسها. فحين تصل إلى الآخر لا رجوع.\n\nوبهذا الفحص تعرف أي نوع بين يديك: `iter(x) is x`. إن كانت `True` فأنت أمام مرور واحد فقط.',
        'A `for` loop is no magic. It is three steps that you can write by hand:\n\n```\nit = iter(orders)          # 1. give me something that counts\nwhile True:\n    try:\n        order = next(it)   # 2. the next one\n    except StopIteration:  # 3. it is over\n        break\n    print(order)\n```\n\nThere are two words here that look alike, and the difference explains half of the surprises in Python:\n\n- An **iterable** is something that **can** be looped over: a list, a dictionary, a text, a file. You give it to `iter()`.\n- An **iterator** is what **does** the looping, and remembers where it is. You give it to `next()`.\n\nA list is a book, and the iterator is your finger on the line. One book can have many fingers, and each `for` puts a new finger on the first page.\n\nA generator, a file, a `map` and a `zip` are **fingers without a book**: `iter()` gives them back themselves. When they reach the end, there is no way back.\n\nOne check tells you which kind you have in your hands: `iter(x) is x`. If it is `True`, there is only one pass.'),
      `orders = ["A-1", "A-2"]
it = iter(orders)
print(next(it), next(it))
try:
    next(it)
except StopIteration:
    print("over")

print([order for order in orders])             # the list is as it was: a new finger

one, two = iter(orders), iter(orders)
next(one)
print(next(one), next(two))                    # two fingers on one book

squares = (n * n for n in range(4))
things = {"list": orders, "dict": {"a": 1}, "range": range(3), "generator": squares, "map": map(str, orders), "zip": zip(orders, orders)}
for name, thing in things.items():
    print(f"{name:<10}", "one pass only" if iter(thing) is thing else "as often as you like")`,
      B('`rows = csv.reader(file)`، ثم حلقة للعد، ثم حلقة للجمع. المجموع صفر، ولا رسالة خطأ.', '`rows = csv.reader(file)`, then a loop that counts, and then a loop that adds up. The sum is zero, and there is no error.'), { run: 1 }),
    L(B('صنف تدور عليه', 'A class that you can loop over'),
      B('عندك صنف `Cart` فيه أصناف. تريد أن تكتب `for line in cart`، لا `for line in cart.lines`.\n\nأضف دالة واحدة، `__iter__`. وأسهل كتابة لها مولد:\n\n```\nclass Cart:\n    def __iter__(self):\n        for line in self.lines:\n            yield line\n```\n\nأو سطر واحد: `return iter(self.lines)`.\n\nكل حلقة تنادي `__iter__` من جديد، فتبدأ من الأول. فهذا **كتاب لا إصبع**، وتدور عليه متى شئت. ولا تحتاج إلى `__next__` أبداً في مثل هذا الصنف.\n\nوبهذه الدالة وحدها يعمل معك كل ما يدور: `list(cart)` و`sum(...)` و`sorted(cart)` و`max(cart)` و`x in cart` و`a, b = cart`.\n\nودالتان تكملان الصورة إن كان لهما معنى:\n\n- `__len__`: ‏`len(cart)`. وانتبه: صنف طوله صفر يصير خاطئاً في `if cart:`.\n- `__contains__`: ‏`"P1" in cart`. من دونها تبحث `in` بالدوران، وهو بطيء إن كان عندك قاموس.\n\nولا تضف `__iter__` لكل صنف. اسأل: هل هو **مجموعة** من شيء واحد واضح؟ السلة نعم، والعميل لا.',
        'You have a class `Cart` with lines in it. You want to write `for line in cart`, and not `for line in cart.lines`.\n\nAdd one method, `__iter__`. The easiest way to write it is a generator:\n\n```\nclass Cart:\n    def __iter__(self):\n        for line in self.lines:\n            yield line\n```\n\nor one line: `return iter(self.lines)`.\n\nEach loop calls `__iter__` again, so it begins at the start. This is **a book, and not a finger**, and you loop over it as often as you like. Such a class never needs a `__next__`.\n\nWith this one method, all that loops will work: `list(cart)`, `sum(...)`, `sorted(cart)`, `max(cart)`, `x in cart` and `a, b = cart`.\n\nTwo more methods complete the picture, if they make sense:\n\n- `__len__`: `len(cart)`. Mind that an object with the length zero counts as false in `if cart:`.\n- `__contains__`: `"P1" in cart`. Without it, `in` searches by looping, which is slow if you have a dictionary.\n\nDo not add `__iter__` to every class. Ask: is it a **collection** of one clear thing? A cart is; a customer is not.'),
      `from datetime import date, timedelta

class WorkDays:
    """The days from start to end, without Friday and Saturday."""
    def __init__(self, start, end, closed=(4, 5)):
        self.start, self.end, self.closed = start, end, closed

    def __iter__(self):
        day = self.start
        while day <= self.end:
            if day.weekday() not in self.closed:
                yield day
            day += timedelta(days=1)

    def __contains__(self, day):               # no loop is needed for this question
        return self.start <= day <= self.end and day.weekday() not in self.closed

    def __len__(self):
        return sum(1 for _ in self)

march = WorkDays(date(2027, 3, 1), date(2027, 3, 14))
print(len(march), "days of work")
print([f"{day:%a %d}" for day in march][:5])
print([f"{day:%a %d}" for day in march][-1])   # a second loop starts at the beginning
print(date(2027, 3, 5) in march, date(2027, 3, 7) in march)
first, second, *rest = march
print(first, second, len(rest))`,
      B('كتبت `__iter__` تعيد `self`، ومعها `__next__` وعداداً في الكائن. الحلقة الأولى تعمل، والثانية فارغة، وحلقتان متداخلتان تفسد إحداهما الأخرى.', 'You wrote an `__iter__` that returns `self`, with a `__next__` and a counter in the object. The first loop works, the second is empty, and two loops inside each other spoil one another.'), { run: 1 }),
    L(B('مرور واحد: ماذا تفعل إن احتجت إلى أكثر؟', 'One pass: what if you need more?'),
      B('دالتك تأخذ `rows` من غيرك، وقد تكون قائمة أو مولداً. كيف تكتبها فتعمل مع الاثنين؟\n\n**1. اجعلها مروراً واحداً.** المتوسط يحتاج إلى المجموع والعدد، وكلاهما يُحسب في حلقة واحدة. وهذا أفضل حل حين تستطيعه.\n\n**2. إن احتجت إلى مرورين فخذ قائمة في أول سطر:** `rows = list(rows)`. واضح وآمن، ما دامت البيانات تتسع لها الذاكرة.\n\n**3. لا تسأل «هل هو فارغ؟» بـ `if not rows`.** المولد صحيح دائماً في `if`، ولو كان فارغاً. والحل أن تطلب الأول وتعيده إلى مكانه:\n\n```\nit = iter(rows)\nfirst = next(it, None)\nif first is None:\n    return "no data"\nrows = chain([first], it)\n```\n\n**ومتى يكون المرور الواحد ميزة؟** حين تأخذ من الإصبع نفسه في مكانين. السطر الأول من ملف CSV عناوين، وما بعده بيانات:\n\n```\nit = iter(lines)\nnames = next(it).split(",")\nfor line in it: ...       # من السطر الثاني\n```\n\nو`zip(it, it)` تأخذ اثنين اثنين، لأن الإصبع واحد في المكانين. وللأحجام الأخرى `batched` أوضح.',
        'Your function gets `rows` from somebody else, and they may be a list or a generator. How do you write it so that both work?\n\n**1. Make it a single pass.** An average needs the sum and the count, and one loop can work out both. This is the best answer, when you can do it.\n\n**2. If you need two passes, take a list on the first line:** `rows = list(rows)`. It is clear and safe, as long as the data fit into the memory.\n\n**3. Do not ask “is it empty?” with `if not rows`.** A generator is always true in an `if`, even an empty one. Ask for the first item, and put it back in its place:\n\n```\nit = iter(rows)\nfirst = next(it, None)\nif first is None:\n    return "no data"\nrows = chain([first], it)\n```\n\n**And when is the single pass a gift?** When you take from the same finger in two places. The first line of a CSV file is names, and the rest is data:\n\n```\nit = iter(lines)\nnames = next(it).split(",")\nfor line in it: ...       # from the second line on\n```\n\nAnd `zip(it, it)` takes them two by two, since it is one finger in both places. For other sizes, `batched` is clearer.'),
      `from itertools import chain

def careless_average(numbers):
    return sum(numbers) / len(list(numbers)) if numbers else None

def average(numbers):
    total = count = 0
    for number in numbers:                     # one pass for both
        total += number
        count += 1
    return total / count if count else None

print(careless_average([10, 20]), average([10, 20]))
try:
    print(careless_average(n for n in (10, 20)))
except ZeroDivisionError:
    print("careless: the sum had used the generator up")
print(average(n for n in (10, 20)), average(n for n in ()))

empty = (n for n in ())
print("an empty generator in an if:", bool(empty))

def report(rows):
    it = iter(rows)
    first = next(it, None)
    if first is None:
        return "no data"
    return f"first {first}, sum {sum(chain([first], it))}"

print(report(n for n in ()), "|", report(n for n in (3, 4, 5)))

lines = iter(["name,total", "Sara,40", "Omar,25"])
names = next(lines).split(",")
print([dict(zip(names, line.split(","))) for line in lines])`,
      B('كتبت `assert any(rows)` لتتأكد أن هناك صفوفاً. نجحت، وأكلت الصف الأول، فنقص التقرير صفاً كل يوم.', 'You wrote `assert any(rows)` to make sure that there are rows. It passed, and ate the first one, so the report was short of one row each day.'), { run: 1 }),
    L(B('`next` بقيمة بديلة، و`iter` بقيمة توقف', '`next` with a fallback, and `iter` with a stop value'),
      B('**`next(it, default)`: أول ما يناسب.** سؤال يتكرر كل يوم: أعطني أول طلب متأخر، أو لا شيء. لا تكتب حلقة و`break`:\n\n```\nlate = next((o for o in orders if o["days"] > 3), None)\n```\n\nيقف عند أول واحد ولا يقرأ الباقي. ومن دون القيمة البديلة يرفع `StopIteration` إن لم يجد، وهو خطأ مربك لمن يقرؤه. فضعها دائماً.\n\n**`iter(function, stop)`: كرر النداء حتى يأتي هذا الجواب.** شكل نادر، لكنه نظيف حين تقرأ قطعة بعد قطعة:\n\n```\nfor block in iter(partial(file.read, 65536), b""):\n    fingerprint.update(block)\n```\n\nتنادي `file.read(65536)` مرة بعد مرة، وتقف حين تعطي نصاً فارغاً. ومثلها: خذ من الطابور حتى يأتي `None`، واسأل المستخدم حتى يكتب `stop`.\n\n**تحذير واحد.** لا تكتب `next(it)` بلا بديل **داخل مولد**. إن انتهى المصدر تحول الخطأ إلى `RuntimeError: generator raised StopIteration`. اكتب البديل، أو أمسك الخطأ واكتب `return`.',
        '**`next(it, default)`: the first one that fits.** A question that comes up daily: give me the first late order, or nothing. Do not write a loop with a `break`:\n\n```\nlate = next((o for o in orders if o["days"] > 3), None)\n```\n\nIt stops at the first, and does not read the rest. Without the default it raises a `StopIteration` when it finds nothing, which puzzles whoever reads it. So always give one.\n\n**`iter(function, stop)`: call again and again until this answer comes.** It is a rare form, but a clean one when you read block after block:\n\n```\nfor block in iter(partial(file.read, 65536), b""):\n    fingerprint.update(block)\n```\n\nIt calls `file.read(65536)` time after time, and stops when that gives nothing. In the same way: take from a queue until a `None` comes, or ask the user until they type `stop`.\n\n**One warning.** Do not write a `next(it)` without a default **inside a generator**. If the source is over, the error turns into `RuntimeError: generator raised StopIteration`. Give a default, or catch it and write `return`.'),
      `import hashlib
import io
from functools import partial

orders = [{"number": "A-1", "days": 1}, {"number": "A-2", "days": 5}, {"number": "A-3", "days": 9}]
print(next((o["number"] for o in orders if o["days"] > 3), None))
print(next((o["number"] for o in orders if o["days"] > 30), "none is late"))

file = io.BytesIO(b"order " * 50_000)          # stands in for a large file
fingerprint, blocks = hashlib.sha256(), 0
for block in iter(partial(file.read, 65536), b""):
    fingerprint.update(block)
    blocks += 1
print(blocks, "blocks,", fingerprint.hexdigest()[:12])
print(fingerprint.hexdigest() == hashlib.sha256(b"order " * 50_000).hexdigest())

typed = iter(["2 coffee", "1 tea", "stop", "never read"])
print(list(iter(lambda: next(typed), "stop")))

def pairs(rows):                               # wrong: a next without a default in a generator
    it = iter(rows)
    while True:
        yield next(it), next(it)

try:
    print(list(pairs([1, 2, 3])))
except RuntimeError as error:
    print("RuntimeError:", error)`,
      B('`next(o for o in orders if o["late"])` في مهمة ليلية. عملت شهراً، ثم جاء يوم بلا طلب متأخر فتوقفت المهمة.', '`next(o for o in orders if o["late"])` in a task that runs at night. It worked for a month. Then came a day with no late order, and the task stopped.'), { run: 1 }),
    L(B('كل صفحات الـ API خلف حلقة واحدة', 'All the pages of an API behind one loop'),
      B('في الأسبوع 13 كتبت حلقة `while` تطلب صفحة بعد صفحة. وهي تتكرر في كل مشروع، ومعها أخطاؤها. ضعها مرة واحدة في صنف، ويصير الاستعمال:\n\n```\nfor order in Pages(client, "/orders", status="paid"):\n    ...\n```\n\nمن يستعمله لا يعرف أن هناك صفحات. وتحصل على كل فوائد هذا الأسبوع معاً:\n\n- **كسول**: من أخذ أول 10 لم يطلب إلا صفحة واحدة.\n- **يعاد**: كل حلقة تبدأ من الصفحة الأولى، وترى البيانات الجديدة.\n- **يُختبر**: الجالب يصل من الخارج، فتعطيه في الاختبار دالة تقرأ من قاموس.\n\n**ثلاث حراسات** يجب أن تكون في كل صنف كهذا:\n\n1. **حد أعلى للصفحات.** خادم فيه خطأ يعيد المؤشر نفسه إلى الأبد، وبرنامجك يدور معه.\n2. **المؤشر نفسه مرتين خطأ**، فارفعه بوضوح ولا تسكت عنه.\n3. **لا `__len__`.** ‏`len()` يجب أن تكون سريعة، وهذه ستجلب كل شيء. وإن أعطى الخادم العدد فاجعله خاصية باسم آخر.\n\nوانتبه إلى المتداول بين الصفحات: إن أُضيف طلب وأنت في الوسط قد يتكرر واحد أو يضيع مع الترقيم بالأرقام. والترقيم بالمؤشر (`cursor`) أسلم.',
        'In week 13 you wrote a `while` loop that asks for page after page. It comes back in each project, together with its mistakes. Put it into a class once, and using it becomes:\n\n```\nfor order in Pages(client, "/orders", status="paid"):\n    ...\n```\n\nWhoever uses it does not know that there are pages. You get all the gifts of this week together:\n\n- It is **lazy**: whoever takes the first 10 has asked for only one page.\n- It can be **repeated**: each loop begins at the first page, and sees the new data.\n- It can be **tested**: what fetches comes from outside, so in a test you give it a function that reads from a dictionary.\n\n**Three guards** belong in each class of this kind:\n\n1. **A highest number of pages.** A server with a mistake returns the same cursor for ever, and your program goes round with it.\n2. **The same cursor twice is an error**, so raise it clearly, and do not keep quiet.\n3. **No `__len__`.** A `len()` should be quick, and this one would fetch everything. If the server gives the count, make it a property with another name.\n\nMind what moves between two pages: if an order is added while you are in the middle, one may come twice or be lost when the pages are numbered. Pages with a `cursor` are safer.'),
      `from itertools import islice

class Pages:
    """Every item of a list that an API gives page by page. fetch(cursor) -> {"items": [...], "next": cursor or None}"""
    def __init__(self, fetch, max_pages=1000):
        self.fetch, self.max_pages = fetch, max_pages

    def __iter__(self):
        cursor, seen = None, set()
        for _ in range(self.max_pages):
            page = self.fetch(cursor)
            yield from page["items"]
            cursor = page["next"]
            if cursor is None:
                return
            if cursor in seen:
                raise RuntimeError(f"the server gave the cursor {cursor!r} twice")
            seen.add(cursor)
        raise RuntimeError(f"more than {self.max_pages} pages: is that right?")

SERVER = {None: {"items": [1, 2, 3], "next": "b"}, "b": {"items": [4, 5, 6], "next": "c"}, "c": {"items": [7], "next": None}}
asked = []

def fetch(cursor):
    asked.append(cursor)
    return SERVER[cursor]

orders = Pages(fetch)
print(list(islice(orders, 2)), "after", len(asked), "request")
print(sum(orders), "after", len(asked), "requests")      # a new loop starts again
print(next((n for n in orders if n > 3), None), "after", len(asked), "requests")

broken = Pages(lambda cursor: {"items": ["x"], "next": "same"})
try:
    list(broken)
except RuntimeError as error:
    print(error)`,
      B('كتبت `orders = list(Pages(...))` في أول سطر «للراحة». صار كل تقرير صغير يجلب أربعين صفحة قبل أن يبدأ.', 'You wrote `orders = list(Pages(...))` on the first line, “to make it easy”. Now each little report fetches forty pages before it begins.'), { run: 1 })
  ],
  practice: [
    P('افتح ملف نص بـ `open` واطبع `iter(file) is file`، ثم `next(file)` مرتين، ثم `list(file)`.', 'Open a text file with `open` and print `iter(file) is file`, then `next(file)` twice, and then `list(file)`.', '`True`، ثم أول سطرين، ثم الباقي بدءاً من الثالث.', '`True`, then the first two lines, and then the rest from the third on.'),
    P('خذ صنفاً لك فيه قائمة، وأضف `__iter__` بسطر واحد. أين يقصر كودك؟', 'Take a class of yours that has a list in it, and add `__iter__` in one line. Where does your code get shorter?', 'كل `for x in thing.items` صار `for x in thing`.', 'Each `for x in thing.items` is now `for x in thing`.'),
    P('ابحث في مشاريعك عن حلقة فيها `if` ثم `break` تبحث عن أول عنصر، واكتبها بـ `next(..., None)`.', 'Look in your projects for a loop with an `if` and a `break` that searches for the first item, and write it with `next(..., None)`.', 'أربعة أسطر صارت سطراً، والبديل مكتوب بوضوح.', 'Four lines became one, and what happens without a match is written plainly.'),
    P('نادِ كل دالة لك تأخذ `rows` مرتين: بقائمة، ثم بـ `iter(rows)`، وقارن الناتجين.', 'Call each function of yours that takes `rows` twice: with a list, and then with `iter(rows)`, and compare the results.', 'ناتج واحد. وإن اختلفا فالدالة تمر مرتين.', 'One and the same. If they differ, the function goes through twice.'),
    P('اكتب `Pages` لخدمة حقيقية بلا مفتاح: مثل صفحات `https://api.github.com/repos/python/cpython/issues?page=1`، وخذ أول خمسة عناصر بـ `islice`.', 'Write `Pages` for a real service that needs no key, such as `https://api.github.com/repos/python/cpython/issues?page=1`, and take the first five items with `islice`.', 'خمسة عناوين بعد طلب واحد. اطبع العداد لتتأكد.', 'Five titles after a single request. Print the counter to make sure.'),
    P('أضف إلى `WorkDays` متغيراً `holidays`، واختبر أن يوم العيد ليس فيها.', 'Give `WorkDays` a parameter `holidays`, and test that a feast day is not in it.', 'يتغير سطر في `__iter__` وسطر في `__contains__`. أو اجعل الأولى تنادي فحصاً مشتركاً.', 'One line changes in `__iter__` and one in `__contains__`. Or let both of them use the same check.')
  ],
  drills: [
    D(B('اكتب `first_free(tables, people)`: رقم أول طاولة `free` صحيحة ومقاعدها `seats` تكفي، أو `None`. لا تقرأ ما بعد أول مناسب: القائمة قد تكون مولداً طويلاً.', 'Write `first_free(tables, people)`: the number of the first table where `free` is true and there are enough `seats`, or `None`. Do not read past the first that fits: the input may be a long generator.'),
      `def first_free(tables, people):
    return [t["number"] for t in tables if t["free"] and t["seats"] >= people][0]
`,
      { test: `tables = [{"number": 1, "seats": 2, "free": True}, {"number": 2, "seats": 6, "free": False}, {"number": 3, "seats": 4, "free": True}, {"number": 4, "seats": 8, "free": True}]
assert first_free(tables, 3) == 3
assert first_free(tables, 9) is None, "no table: None, and no error"
assert first_free([], 1) is None
read = []
def source():
    for table in tables:
        read.append(table["number"])
        yield table
assert first_free(source(), 3) == 3 and read == [1, 2, 3], f"read only up to the first that fits: {read}"` },
      [B('`next(...)` بمولد وقيمة بديلة.', '`next(...)`, with a generator and a default.')],
      `def first_free(tables, people):
    return next((t["number"] for t in tables if t["free"] and t["seats"] >= people), None)
`),
    D(B('هذا الصنف يعمل لمرة واحدة فقط. أصلح `Invoice` بحيث تدور عليه كل مرة من الأول، ولو في حلقتين متداخلتين، وتعمل `len(invoice)` و`"P1" in invoice` (برمز الصنف).', 'This class works only once. Cure `Invoice` so that each loop begins at the start, even with two loops inside each other. `len(invoice)` and `"P1" in invoice` (by the code of a line) must work too.'),
      `class Invoice:
    def __init__(self, lines):
        self.lines = lines
        self.place = 0

    def __iter__(self):
        return self

    def __next__(self):
        if self.place == len(self.lines):
            raise StopIteration
        self.place += 1
        return self.lines[self.place - 1]
`,
      { test: `invoice = Invoice([("P1", 10), ("P2", 5)])
assert list(invoice) == list(invoice) == [("P1", 10), ("P2", 5)], "the second loop must begin again"
assert [(a[0], b[0]) for a in invoice for b in invoice] == [("P1", "P1"), ("P1", "P2"), ("P2", "P1"), ("P2", "P2")], "two loops at the same time"
assert len(invoice) == 2 and len(Invoice([])) == 0
assert "P1" in invoice and "P9" not in invoice, "in asks for the code"
assert max(invoice, key=lambda line: line[1]) == ("P1", 10)` },
      [B('احذف `__next__` والعداد. و`__iter__` تعيد إصبعاً جديداً: `iter(self.lines)`.', 'Take out `__next__` and the counter. `__iter__` returns a new finger: `iter(self.lines)`.'), B('`__contains__(self, code)`: ‏`any(line[0] == code for line in self.lines)`.', '`__contains__(self, code)`: `any(line[0] == code for line in self.lines)`.')],
      `class Invoice:
    def __init__(self, lines):
        self.lines = lines

    def __iter__(self):
        return iter(self.lines)

    def __len__(self):
        return len(self.lines)

    def __contains__(self, code):
        return any(line[0] == code for line in self.lines)
`),
    D(B('`summary(totals)` تعطي أصفاراً أو خطأ حين يصلها مولد. اكتبها بمرور واحد: `{"count", "sum", "lowest", "highest"}`، وللفارغ عدد 0 ومجموع 0 و`None` للاثنين الآخرين. لا تصنع قائمة.', '`summary(totals)` gives zeros or an error when it gets a generator. Write it with a single pass: `{"count", "sum", "lowest", "highest"}`; for no data, a count and a sum of 0, and `None` for the other two. Do not make a list.'),
      `def summary(totals):
    return {"count": sum(1 for _ in totals), "sum": sum(totals), "lowest": min(totals), "highest": max(totals)}
`,
      { test: `want = {"count": 3, "sum": 90, "lowest": 20, "highest": 40}
assert summary([30, 20, 40]) == want
assert summary(n for n in (30, 20, 40)) == want, "a generator gives the same"
assert summary(iter([])) == {"count": 0, "sum": 0, "lowest": None, "highest": None}
assert summary([-5]) == {"count": 1, "sum": -5, "lowest": -5, "highest": -5}, "a number below zero"
assert summary([0, 7])["lowest"] == 0, "a zero is a number"
import tracemalloc
tracemalloc.start()
assert summary(n + 1000 for n in range(100_000))["count"] == 100_000
assert tracemalloc.get_traced_memory()[1] < 200_000, "do not keep all of the numbers"
tracemalloc.stop()` },
      [B('حلقة واحدة تحدّث أربع قيم. والبداية لأصغر وأكبر هي `None`.', 'One loop that updates four values. The lowest and the highest start as `None`.'), B('`if lowest is None or total < lowest`. ولا تكتب `if not lowest`، فالصفر رقم.', '`if lowest is None or total < lowest`. Do not write `if not lowest`, since a zero is a number.')],
      `def summary(totals):
    count = added = 0
    lowest = highest = None
    for total in totals:
        count += 1
        added += total
        if lowest is None or total < lowest:
            lowest = total
        if highest is None or total > highest:
            highest = total
    return {"count": count, "sum": added, "lowest": lowest, "highest": highest}
`),
    D(B('أكمل `Pages`: ‏`fetch(number)` تعطي قائمة، والصفحات من 1، وصفحة فارغة تعني النهاية. كسول، وكل حلقة تبدأ من 1. وبعد `max_pages` صفحة غير فارغة يرفع `RuntimeError`، لكن بعد أن يعطي ما فيها.', 'Complete `Pages`: `fetch(number)` gives a list, the pages start at 1, and an empty page means the end. It is lazy, and each loop starts at 1. After `max_pages` pages that are not empty it raises a `RuntimeError`, but only once it has given what was in them.'),
      `class Pages:
    def __init__(self, fetch, max_pages=100):
        self.items = []
        number = 1
        while page := fetch(number):
            self.items += page
            number += 1

    def __iter__(self):
        return iter(self.items)
`,
      { test: `asked = []
def fetch(number):
    asked.append(number)
    return {1: ["a", "b"], 2: ["c", "d"], 3: ["e"]}.get(number, [])
pages = Pages(fetch)
assert asked == [], "nothing is asked for before the loop"
it = iter(pages)
assert [next(it), next(it)] == ["a", "b"] and asked == [1], "the second page is not needed yet"
assert next(it) == "c" and asked == [1, 2]
asked.clear()
assert list(pages) == list("abcde") and asked == [1, 2, 3, 4], "a new loop starts at page 1"
endless, got = Pages(lambda number: [number], max_pages=3), []
try:
    for item in endless:
        got.append(item)
except RuntimeError:
    pass
else:
    raise AssertionError("a server without an end must raise a RuntimeError")
assert got == [1, 2, 3], got
assert list(Pages(lambda n: ["x"] if n <= 3 else [], max_pages=4)) == ["x"] * 3` },
      [B('`__init__` تحفظ فقط. والعمل كله في `__iter__` وفيها `yield from`.', '`__init__` only keeps things. All of the work is in `__iter__`, with a `yield from`.'), B('`for number in range(1, self.max_pages + 1)`، وبعد الحلقة `raise RuntimeError(...)`، و`return` عند صفحة فارغة.', '`for number in range(1, self.max_pages + 1)`, with the `raise RuntimeError(...)` after the loop, and a `return` at an empty page.')],
      `class Pages:
    def __init__(self, fetch, max_pages=100):
        self.fetch = fetch
        self.max_pages = max_pages

    def __iter__(self):
        for number in range(1, self.max_pages + 1):
            page = self.fetch(number)
            if not page:
                return
            yield from page
        raise RuntimeError(f"no end after {self.max_pages} pages")
`),
    D(B('اكتب الصنف `Peek(rows)`: تدور عليه بـ `for` وبـ `next`، ومعه `peek(default=None)` تعطي العنصر القادم **دون أن تستهلكه**، أو البديل إن انتهى. ثم `merge_same(rows)` تستعمله: تعطي `(value, count)` لكل قيم متساوية متتالية.', 'Write the class `Peek(rows)`: it works with `for` and with `next`, and its `peek(default=None)` gives the next item **without using it up**, or the default at the end. Then `merge_same(rows)` uses it, and gives `(value, count)` for each row of equal values.'),
      `class Peek:
    def __init__(self, rows):
        self.rows = list(rows)

    def __iter__(self):
        return iter(self.rows)

    def __next__(self):
        return self.rows.pop(0)

    def peek(self, default=None):
        return self.rows[0]


def merge_same(rows):
    return []
`,
      { test: `p = Peek(iter([1, 2, None, 4]))
assert p.peek() == 1 and p.peek() == 1 and next(p) == 1, "looking twice uses nothing up"
assert next(p) == 2 and p.peek("end") is None, "a None in the data is an item too"
assert list(p) == [None, 4], "the loop goes on from here"
assert p.peek("end") == "end" and p.peek() is None
try:
    next(p)
except StopIteration:
    pass
else:
    raise AssertionError("next at the end raises StopIteration")
from itertools import count
assert Peek(count(5)).peek() == 5, "a source without an end must work"
assert list(merge_same("aabccc")) == [("a", 2), ("b", 1), ("c", 3)], list(merge_same("aabccc"))
assert list(merge_same([])) == []` },
      [B('احفظ `iter(rows)` وقائمة قصيرة فيها ما نظرت إليه ولم تعطه بعد. فلا يلتبس `None` في البيانات.', 'Keep `iter(rows)`, and a short list with what you looked at and have not given yet. Then a `None` in the data confuses nobody.'), B('`__iter__` هنا تعيد `self`، لأنه إصبع لا كتاب. و`merge_same`: ما دام القادم مساوياً فخذه وعدّ.', 'Here `__iter__` returns `self`, because it is a finger and not a book. For `merge_same`: while the next one is equal, take it and count.')],
      `class Peek:
    def __init__(self, rows):
        self.rows = iter(rows)
        self.ahead = []

    def __iter__(self):
        return self

    def __next__(self):
        return self.ahead.pop() if self.ahead else next(self.rows)

    def peek(self, default=None):
        if not self.ahead:
            for item in self.rows:
                self.ahead.append(item)
                break
        return self.ahead[0] if self.ahead else default


def merge_same(rows):
    rows, end = Peek(rows), object()
    for value in rows:
        count = 1
        while rows.peek(end) == value:
            next(rows)
            count += 1
        yield value, count
`)
  ],
  code: [
    C(B('سجلان مرتبان يصيران واحداً مرتباً، دون تحميل أي منهما', 'Two sorted logs become one, with neither of them loaded'), `from heapq import merge

def tagged(name, lines):
    return ((line[:5], name, line[6:]) for line in lines)

shop = ["09:01 order A-1", "09:30 order A-2", "11:15 order A-3"]
bank = ["09:02 paid A-1", "11:14 refused A-3", "11:16 paid A-3"]

# merge asks each source for one line at a time, so files of any size will do
for time, name, text in merge(tagged("shop", shop), tagged("bank", bank)):
    print(time, f"{name:<5}", text)`),
    C(B('دفعات من أي مصدر، مع مكان التوقف لتكمل منه غداً', 'Batches from any source, with the place to go on from tomorrow'), `from itertools import batched, islice

def resume(rows, done, size):
    """Skips the first \`done\` rows; gives (how many are done after this batch, the batch)."""
    for batch in batched(islice(rows, done, None), size):
        done += len(batch)
        yield done, batch

customers = [f"C-{n}" for n in range(1, 8)]
saved = 0
for saved, batch in resume(customers, saved, 3):
    print("send", *batch, "-> save", saved)
    if saved == 3:
        print("the power goes out")
        break

for saved, batch in resume(customers, saved, 3):
    print("send", *batch, "-> save", saved)`)
  ],
  words: [
    W('iterator', 'من يدور على العناصر ويتذكر أين وصل', 'what does the looping, and remembers its place', 'A generator is an iterator.'),
    W('StopIteration', 'إشارة بايثون إلى أن العناصر انتهت', 'the sign that there are no more items', 'The for loop catches StopIteration for you.'),
    W('exhausted', 'مستنفَد: لم يبق فيه شيء', 'with nothing left in it', 'The generator is exhausted after one loop.'),
    W('to peek', 'ينظر إلى القادم دون أن يأخذه', 'to look at the next one without taking it', 'We peek at the first row to see if there is any.'),
    W('single pass', 'مرور واحد على البيانات', 'going through the data only once', 'The average is worked out in a single pass.'),
    W('collection', 'مجموعة من أشياء من نوع واحد', 'a group of things of one kind', 'A cart is a collection of lines.')
  ],
  read: [
    R('Python tutorial: Iterators', 'https://docs.python.org/3/tutorial/classes.html#iterators', 'القسمان Iterators وGenerators. صفحة واحدة تؤكد ما قرأته هنا.', 'The sections Iterators and Generators. One page that confirms what you read here.'),
    R('collections.abc', 'https://docs.python.org/3/library/collections.abc.html', 'الجدول الأول فقط: أي دوال تلزم ليكون الصنف Iterable أو Sized أو Container.', 'Only the first table: which methods make a class an Iterable, a Sized or a Container.')
  ],
  challenge: B('اكتب صنفاً لخدمة تستعملها فعلاً، تدور عليه فيعطيك كل السجلات. ثم أعطه لزميل دون شرح، واطلب منه أول 20 سجلاً. هل فهم وحده؟ وكم طلباً أرسل برنامجه؟',
    'Write a class for a service that you really use, which gives you all of the records when you loop over it. Then give it to a colleague without explaining, and ask for the first 20 records. Did they manage alone? How many requests did their program send?'),
  quiz: [
    Q(B('`iter(x) is x` أعطت `True`. ماذا تعرف عن `x`؟', '`iter(x) is x` gave `True`. What do you know about `x`?'), [B('تدور عليه مرة واحدة', 'It gives you only one pass'), B('قائمة أو قاموس', 'It is a list or a dictionary'), B('فارغ من البداية', 'It has been empty from the start'), B('لا يصلح لحلقة `for`', 'It does not work in a `for` loop')], B('هو الإصبع نفسه: مولد أو ملف أو map. وحين يصل إلى الآخر لا يعود.', 'It is the finger itself: a generator, a file or a map. When it is at the end, it does not go back.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nrows = (n for n in (1, 2, 3))\nprint(sum(rows), len(list(rows)))\n```', 'What does this print?\n\n```\nrows = (n for n in (1, 2, 3))\nprint(sum(rows), len(list(rows)))\n```'), ['`6 0`', '`6 3`', '`0 3`', '`6 1`'], B('المجموع استهلك المولد، فلم يبق شيء للقائمة. ولا خطأ يخبرك بذلك.', 'The sum used the generator up, so nothing was left for the list. No error tells you so.'), 'rows = (n for n in (1, 2, 3))\nprint(sum(rows), len(list(rows)))'),
    Q(B('ما أبسط دالة تجعل `for line in cart` تعمل كل مرة؟', 'What is the simplest method that makes `for line in cart` work each time?'), [B('`__iter__` فيها `yield`', '`__iter__` with a `yield`'), B('`__next__` مع عداد', '`__next__` with a counter'), B('`__len__` مع `__contains__`', '`__len__` with `__contains__`'), B('`__iter__` تعيد `self`', '`__iter__` that returns `self`')], B('كل حلقة تنادي __iter__ فتأخذ مولداً جديداً يبدأ من الأول. وإعادة self تعطي مروراً واحداً.', 'Each loop calls __iter__ and gets a new generator that starts at the beginning. Returning self gives a single pass.')),
    Q(B('مولد فارغ في `if rows:`. ماذا يحدث؟', 'An empty generator in `if rows:`. What happens?'), [B('يدخل، فهو صحيح دائماً', 'It goes in: always true'), B('لا يدخل، فهو فارغ', 'It stays out: it is empty'), B('يرفع `StopIteration`', 'It raises a `StopIteration`'), B('يستهلك العنصر الأول', 'It uses up the first item')], B('المولد لا يعرف طوله قبل أن يعمل، فيُعد صحيحاً. اطلب الأول بـ next(it, None) ثم أعده بـ chain.', 'A generator does not know its length before it runs, so it counts as true. Ask for the first with next(it, None), and put it back with chain.')),
    Q(B('لماذا لا تضع `__len__` في صنف صفحات الـ API؟', 'Why is there no `__len__` in the class for the pages of an API?'), [B('سيجلب كل الصفحات', 'It would fetch all of the pages'), B('`len` لا تعمل مع المولد', '`len` does not work with `yield`'), B('العدد يتغير كل دقيقة', 'The number changes each minute'), B('بايثون يمنعه مع `__iter__`', 'Python forbids it next to `__iter__`')], B('من يكتب len يتوقع جواباً فورياً. بل إن list(x) تنادي len أحياناً لتجهز المكان، فتجلب كل شيء مرتين.', 'Whoever writes len expects an answer at once. Even list(x) may call len to prepare the room, and then everything is fetched twice.')),
    Q(B('كيف تحمي حلقة الصفحات من خادم يعيد المؤشر نفسه؟', 'How do you protect the loop over pages from a server that returns the same cursor?'), [B('تتذكر المؤشرات وترفع خطأ', 'Remember the cursors, and raise an error'), B('تنتظر ثانية بين الطلبات', 'Wait for a second between the requests'), B('تجلب الصفحات من الآخر إلى الأول', 'Fetch the pages from the last to the first'), B('تحول الناتج إلى `set`', 'Turn the result into a `set`')], B('ومعها حد أعلى لعدد الصفحات. والخطأ الواضح أفضل من برنامج يدور حتى الصباح.', 'Add a highest number of pages as well. A clear error is better than a program that goes round until morning.')),
    T(B('أي خطأ ترفعه `next(it)` حين تنتهي العناصر؟', 'Which error does `next(it)` raise when there are no more items?'), ['StopIteration'], B('حلقة for تمسكه وتخرج بهدوء. وأنت تتجنبه بقيمة بديلة: next(it, None).', 'A for loop catches it and leaves quietly. You avoid it with a default: next(it, None).')),
    T(B('ما المطبوع؟ اكتب الرقمين وبينهما مسافة.\n\n```\nit = iter([4, 8, 15, 16])\nnext(it)\nprint(next(n for n in it if n > 9))\nprint(next(it))\n```', 'What is printed? Type both numbers, with a space between them.\n\n```\nit = iter([4, 8, 15, 16])\nnext(it)\nprint(next(n for n in it if n > 9))\nprint(next(it))\n```'), ['15 16'], B('الإصبع واحد: أخذنا 4، ثم مر البحث على 8 ووقف عند 15، فالباقي 16.', 'It is one finger: we took 4, then the search went past 8 and stopped at 15, so 16 is left.')),
    O(B('رتّب ما تفعله `for order in orders` في الداخل.', 'Put in order what `for order in orders` does inside.'), [B('تنادي `iter(orders)`', 'It calls `iter(orders)`'), B('تنادي `next(it)`', 'It calls `next(it)`'), B('تعمل أسطر الحلقة', 'The lines of the loop run'), B('تعود إلى `next(it)`', 'It goes back to `next(it)`'), B('تمسك `StopIteration` وتخرج', 'It catches the `StopIteration`, and leaves')], B('iter مرة واحدة، وnext لكل عنصر. لذلك يكفي أن يكون في صنفك __iter__ لتدور عليه.', 'It calls iter once, and next for each item. That is why your class only needs an __iter__.'))
  ]
};
