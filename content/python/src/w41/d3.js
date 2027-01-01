// Python week 41, day 3 — the right structure: loops that hide in a word, a dictionary before the loop, a sorted list and its edges, the best ten of a stream and the sum of the last hour, and work that belongs in front of the loop.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The times come from a desktop computer; the factors are what counts.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('البنية الصحيحة', 'The right structure'),
  goal: B('تجد الحلقات التي تختبئ في كلمة، وتضع مكانها قاموساً أو `set` أو قائمة مرتبة أو كومة، وتُخرج من الحلقة ما لا يتغير. ولا يتغير جواب واحد: الطريقة البطيئة تبقى حَكَماً في الاختبارات.',
        'You find the loops that hide in a word, put a dictionary, a `set`, a sorted list or a heap in their place, and take out of the loop what does not change. And not one answer changes: the slow way stays as a judge in the tests.'),
  learn: [
    L(B('حلقات تختبئ في كلمة', 'Loops that hide in a word'),
      B('أمس وجدت المكان. اليوم تصلحه. ومعظم الإصلاحات لا تحتاج إلى حيلة، بل إلى **بنية أخرى** للبيانات نفسها.\n\nهذه الأسطر الخمسة تبدو كل منها عملاً واحداً. وفي كل منها حلقة على القائمة كلها:\n\n| السطر | الحلقة المختبئة | بدلها |\n|---|---|---|\n| `if line in known` | يقارن مع كل عنصر | `set` أو قاموس |\n| `left.pop(0)` | يحرك كل من وراءه مكاناً | `deque` و`popleft()` |\n| `lines.count(line)` | يعدّ من الأول كل مرة | `Counter` مرة واحدة |\n| `sum(numbers[:i + 1])` | يجمع من الأول كل مرة | احمل المجموع معك |\n| `text += line` | قد ينسخ النص كله | `"\\n".join(lines)` |\n\nوحدها لا تضر. **داخل حلقة** تصير مربعاً.\n\nشغّل المثال وانظر إلى العمود الأخير: مئات المرات في ثلاثة منها، مع ثلاثة آلاف سطر فقط. ومع ثلاثين ألفاً يكبر الفرق عشر مرات أخرى.\n\n**وانظر إلى السطر الأخير.** كتب كثيرون أن `+=` مع النص كارثة. في بايثون الذي نستعمله أخذ ثلاثة آلاف سطر أقل من ميلي ثانية، لأن بايثون يمدّ النص في مكانه حين لا يمسكه أحد غيرك. `join` أجمل وأسرع، لكن لا تفتح برنامجاً يعمل من أجل هذا السطر.\n\nهذه هي الفائدة من القياس: **أربعة من خمسة نصائح مشهورة كانت صحيحة عندنا، وواحدة لم تكن تستحق.**\n\n**ومتى تكفي القائمة؟** لعشرة عناصر، أو لسؤال واحد. بناء `set` يمر على القائمة كلها مرة. ومن يبنيه داخل الحلقة أعاد الحلقة من باب آخر.',
        'Yesterday you found the place. Today you repair it. And most repairs need no trick, but **another structure** for the same data.\n\nEach of these five lines looks like a single action. And in each of them there is a loop over the whole list:\n\n| The line | The hidden loop | In its place |\n|---|---|---|\n| `if line in known` | compares with each item | a `set` or a dictionary |\n| `left.pop(0)` | moves everybody behind it by one place | `deque` and `popleft()` |\n| `lines.count(line)` | counts from the start each time | `Counter`, once |\n| `sum(numbers[:i + 1])` | adds up from the start each time | carry the sum along |\n| `text += line` | may copy the whole text | `"\\n".join(lines)` |\n\nBy themselves they do no harm. **Inside of a loop** they become a square.\n\nRun the example and look at the last column: hundreds of times for three of them, with three thousand lines only. With thirty thousand the difference grows by ten once more.\n\n**And look at the last line.** Many have written that `+=` with a text is a disaster. In the Python that we use three thousand lines took less than a millisecond, as Python makes the text longer in its place when nobody else holds it. `join` is nicer and faster, but do not open up a program that works for the sake of this line.\n\nThis is what measuring is good for: **four of five famous pieces of advice were right for us, and one was not worth it.**\n\n**And when is a list enough?** For ten items, or for a single question. To build a `set` is one walk through the whole list. Whoever builds it inside of the loop has let the loop in by another door.'),
      `import math
import time
from collections import Counter, deque


def seconds(work, times=1):
    best = math.inf
    for _ in range(3):
        start = time.perf_counter()
        for _ in range(times):                                  # too short for one look at the clock: do it many times
            answer = work()
        best = min(best, (time.perf_counter() - start) / times)
    return best, answer


def take_from_the_front(lines):
    left, done = list(lines), []
    while left:
        done.append(left.pop(0))
    return done


def take_from_a_deque(lines):
    left, done = deque(lines), []
    while left:
        done.append(left.popleft())
    return done


def count_each(lines):
    return {line: lines.count(line) for line in lines}


def running_totals(numbers):
    return [sum(numbers[:i + 1]) for i in range(len(numbers))]


def running_totals_better(numbers):
    total, totals = 0, []
    for number in numbers:
        total += number
        totals.append(total)
    return totals


def glue(lines):
    text = ""
    for line in lines:
        text += line + "\\n"
    return text


n = 3000
lines, numbers, known = [f"order {i}" for i in range(n)], [i % 97 for i in range(n)], [f"order {i}" for i in range(0, 2 * n, 2)]
pairs = {
    "line in known": (lambda: [line for line in lines if line in known], lambda: (lambda quick: [line for line in lines if line in quick])(set(known))),
    "left.pop(0)": (lambda: take_from_the_front(lines * 5), lambda: take_from_a_deque(lines * 5)),
    "lines.count(line)": (lambda: count_each(lines), lambda: dict(Counter(lines))),
    "sum(numbers[:i + 1])": (lambda: running_totals(numbers), lambda: running_totals_better(numbers)),
    "text += line": (lambda: glue(lines), lambda: "\\n".join(lines) + "\\n"),
}
print(f"{n:,} lines{'':<16}{'hidden loop':>12}{'without':>10}")
for name, (slow, fast) in pairs.items():
    (long, answer), (short, same) = seconds(slow), seconds(fast, times=20)
    assert answer == same, name
    print(f"{name:<27}{long * 1000:>9.1f} ms{short * 1000:>7.2f} ms   {long / short:>6,.0f} times as fast")`,
      B('كتب سامي `if name in set(buyers)` داخل الحلقة، وقال: «أنا أستعمل set». صار أبطأ من القائمة، فالـ set تُبنى من جديد لكل عميل. السطر الذي يبنيها مكانه فوق الحلقة.', 'Sami wrote `if name in set(buyers)` inside of the loop, and said: “I am using a set.” It became slower than the list, as the set is built anew for each customer. The line that builds it belongs above the loop.'), { run: 1 }),
    L(B('قاموس قبل الحلقة', 'A dictionary before the loop'),
      B('طلبات في قائمة، وعملاء في قائمة أخرى، وتريد الاسم بجانب كل طلب. هذه أكثر حلقة مختبئة في برامج المكاتب. والعلاج سطر واحد قبل الحلقة: **فهرس**.\n\nقاعدة البيانات تفعل ذلك بـ `CREATE INDEX` (الأسبوع 30). وفي بايثون هو قاموس:\n\n| السؤال | القاموس |\n|---|---|\n| أي عميل رقمه 7؟ | من الرقم إلى السطر: `by(customers, "number")` |\n| ما طلبات العميل 7؟ | من الرقم إلى قائمة: `groups(orders, "customer")` |\n| ما سعر هذه السلعة في هذه المدينة؟ | المفتاح زوج: `(product, city)` |\n\nمرور واحد على كل قائمة، ثم كل سؤال يذهب إلى مكانه.\n\n**لكن القاموس لا يفعل الشيء نفسه تماماً.** ثلاثة فروق، وكل منها غيّر أرقام تقرير حقيقي يوماً ما:\n\n1. **مفتاحان متساويان.** كانت الحلقة القديمة تأخذ **الأول**. والقاموس يبقي **الأخير**. الدالة `by` في المثال لا تختار، بل تقول إن الرقم موجود مرتين. فهذا خطأ في البيانات، ومن الأفضل أن تعرفه.\n2. **مفتاح غير موجود.** الحلقة كانت تعطي `None` في صمت. قرر الآن: `known.get(…)` مع جملة واضحة، أو `known[…]` ليتوقف.\n3. **`7` و`"7"` و`"7 "`.** في القاموس ثلاثة مفاتيح. نظّف المفتاح في الجهتين، مرة واحدة.\n\n**ولماذا `dict(found)` في النهاية؟** مع `defaultdict` يصنع كل سؤال عن مفتاح ناقص قائمة فارغة جديدة. تقرأ فقط، وتكبر الذاكرة.',
        'The orders are in one list, the customers in another, and you want the name next to each order. This is the most frequent hidden loop in the programs of offices. The remedy is one line before the loop: an **index**.\n\nA database does it with `CREATE INDEX` (week 30). In Python it is a dictionary:\n\n| The question | The dictionary |\n|---|---|\n| which customer has the number 7? | from the number to the row: `by(customers, "number")` |\n| which orders are of customer 7? | from the number to a list: `groups(orders, "customer")` |\n| what does this product cost in this city? | the key is a pair: `(product, city)` |\n\nOne walk through each list, and then each question goes straight to its place.\n\n**But a dictionary does not do quite the same.** There are three differences, and each of them has changed the numbers of a real report one day:\n\n1. **Two equal keys.** The old loop took the **first** one. A dictionary keeps the **last** one. The function `by` of the example does not choose, but says that the number is there twice. It is a mistake in the data, and it is better to know about it.\n2. **A key that is not there.** The loop gave `None`, in silence. Decide now: `known.get(…)` with clear words, or `known[…]` so that it stops.\n3. **`7`, `"7"` and `"7 "`.** In a dictionary these are three keys. Clean the key on both sides, once.\n\n**And why `dict(found)` at the end?** With a `defaultdict` each question about a missing key makes a new empty list. You only read, and the memory grows.'),
      `from collections import defaultdict

customers = [{"number": 1, "name": "Reem", "city": "Jeddah"}, {"number": 2, "name": "Fahad", "city": "Riyadh"}, {"number": 3, "name": "Maha", "city": "Jeddah"}, {"number": 2, "name": "Fahad (old)", "city": "Mecca"}]
orders = [{"number": "A-1", "customer": 2, "sar": 120}, {"number": "A-2", "customer": 1, "sar": 80}, {"number": "A-3", "customer": 2, "sar": 45}, {"number": "A-4", "customer": 9, "sar": 60}]


def by(rows, key):
    """One walk through the rows, and then each question goes straight to its place. Two with the same key: say so."""
    found = {}
    for row in rows:
        if row[key] in found:
            raise ValueError(f"{key} {row[key]} is there twice: {found[row[key]]} and {row}")
        found[row[key]] = row
    return found


def groups(rows, key):
    found = defaultdict(list)
    for row in rows:
        found[row[key]].append(row)
    return dict(found)                                     # a plain dict: asking for a missing key makes no new one


try:
    by(customers, "number")
except ValueError as error:
    print("before we trust it:", error)

known = by(customers[:3], "number")
for order in orders:
    customer = known.get(order["customer"])
    print(f"{order['number']}  {order['sar']:>4}  {customer['name'] if customer else '(no such customer)'}")

print("\\nby city:")
of_customer = groups(orders, "customer")
for city, people in groups(customers[:3], "city").items():
    print(f"{city:<8}", sum(order["sar"] for person in people for order in of_customer.get(person["number"], [])), "SAR")`,
      B('وضع عمر قاموساً مكان الحلقة، وصار التقرير أسرع بمئة مرة، وتغيّر المجموع بـ 340 ريالاً. كان عميل مكتوباً مرتين، بخصم قديم وبخصم جديد. الحلقة أخذت الأول سنتين، والقاموس أخذ الأخير. أيهما الصحيح؟ هذا سؤال لهدى لا للكود.', 'Omar put a dictionary in place of the loop. The report became a hundred times as fast, and its total changed by 340 riyals. One customer was written down twice, with an old discount and a new one. For two years the loop had taken the first, and the dictionary took the last. Which one is right? This is a question for Huda, and not for the code.'), { run: 1 }),
    L(B('قائمة مرتبة، وحدودها', 'A sorted list, and its edges'),
      B('القاموس يجيب عن «من هو بالضبط؟». ولا يجيب عن «كل ما **بين** هذا وهذا». لهذا ترتّب القائمة مرة واحدة، ثم يقسمها `bisect` على 2 مرة بعد مرة. في قائمة من مليون يحتاج إلى عشرين نظرة.\n\n`bisect` لا يجد العنصر، بل **المكان**:\n\n| الدالة | المكان الذي تعطيه |\n|---|---|\n| `bisect_left(rows, x)` | قبل أول `x` |\n| `bisect_right(rows, x)` | بعد آخر `x` |\n\nفكل الطلبات من أول ديسمبر إلى آخره، **واليومان داخلان**: من `left` للأول إلى `right` للأخير.\n\n**وهنا يقع الخطأ.** مع `left` في الجهتين يغيب اليوم الأخير كله: 410 طلبات بدل 424. الرقم يبدو معقولاً، ولا أحد يلاحظ.\n\n**لهذا لا تختبر الوسط، بل الحدود:**\n\n- وقت قبل كل البيانات، ووقت بعدها كلها.\n- يوم واحد فقط: الأول هو الأخير.\n- نهاية قبل البداية: يجب أن تأتي قائمة فارغة.\n- قيمة توجد مرات كثيرة عند الحد بالضبط.\n\nوالطريقة في المثال تصلح لكل تسريع: **اكتب الطريقة البطيئة الواضحة أيضاً، وقارنهما على كل الحدود.** البطيئة هي الحَكَم، ومكانها في الاختبارات.\n\n**والثمن:** القائمة يجب أن تبقى مرتبة. `bisect` لا يتأكد من ذلك، بل يعطي مكاناً خطأً في صمت. وإضافة سطر في الوسط بـ `insort` تحرك كل من وراءه. إذا كنت تضيف كثيراً وتسأل كثيراً، فهذا عمل قاعدة البيانات.\n\n**وحدود بلا ترتيب الطلبات:** جدول أسعار التوصيل حتى 1 و5 و10 و30 كيلو. `bisect_left` تعطي رقم الخانة، بلا سلسلة من `elif`.',
        'A dictionary answers “who is it exactly?”. It does not answer “all that is **between** this and that”. For this you sort the list once, and then `bisect` halves it again and again. In a list of a million it takes twenty looks.\n\n`bisect` does not find an item, but a **place**:\n\n| The function | The place that it gives |\n|---|---|\n| `bisect_left(rows, x)` | before the first `x` |\n| `bisect_right(rows, x)` | after the last `x` |\n\nSo all orders from the first to the last of December, **with both of these days**: from `left` for the first one to `right` for the last one.\n\n**And here the mistake happens.** With `left` at both ends the whole last day is missing: 410 orders in place of 424. The number looks reasonable, and nobody notices.\n\n**Therefore do not test the middle, but the edges:**\n\n- a time before all the data, and one after all of it.\n- a single day: the first one is the last one.\n- an end that is before the beginning: an empty list has to come.\n- a value that is there many times, exactly at the edge.\n\nThe way of the example is good for each thing that you make faster: **write the slow and clear way, too, and compare the two at all of the edges.** The slow one is the judge, and its place is in the tests.\n\n**And the price:** the list has to stay sorted. `bisect` does not check this, and gives a wrong place in silence. To put a line into the middle with `insort` moves everybody behind it. If you add much and ask much, it is work for a database.\n\n**And limits without any orders:** a table of delivery prices, up to 1, 5, 10 and 30 kilos. `bisect_left` gives the number of the row, without a chain of `elif`.'),
      `from bisect import bisect_left, bisect_right
from datetime import date, timedelta

start = date(2026, 1, 1)
orders = sorted((start + timedelta(days=i * 37 % 365), f"A-{i}") for i in range(5000))
day = lambda order: order[0]


def between(orders, first, last):
    """All orders from first to last, both of them included. The list has to be sorted by day."""
    return orders[bisect_left(orders, first, key=day):bisect_right(orders, last, key=day)]


def between_slow(orders, first, last):
    return [order for order in orders if first <= order[0] <= last]


december = between(orders, date(2026, 12, 1), date(2026, 12, 31))
print(len(december), "orders in December, from", december[0][0], "to", december[-1][0])
assert december == between_slow(orders, date(2026, 12, 1), date(2026, 12, 31))

# the edges are where it goes wrong, so this is where we look
wrong = lambda orders, first, last: orders[bisect_left(orders, first, key=day):bisect_left(orders, last, key=day)]
print(len(wrong(orders, date(2026, 12, 1), date(2026, 12, 31))), "with bisect_left at both ends: the last day is missing")
for first, last in [(date(2025, 1, 1), date(2025, 2, 1)), (date(2027, 1, 1), date(2028, 1, 1)), (start, start), (date(2026, 5, 2), date(2026, 5, 1)), (date(2020, 1, 1), date(2030, 1, 1))]:
    assert between(orders, first, last) == between_slow(orders, first, last), (first, last)
print("the same answer for a time before, after, a single day, an empty one, and all of it")

# delivery by weight: up to 1 kg, up to 5, up to 10, up to 30
limits, prices = [1, 5, 10, 30], [15, 22, 30, 55]
for kilos in (0.4, 1, 1.01, 30, 31):
    place = bisect_left(limits, kilos)
    print(f"{kilos:>5} kg: {f'{prices[place]} SAR' if place < len(limits) else 'not by parcel'}")`,
      B('طلبت سارة «مبيعات ديسمبر»، وكان آخر يوم ناقصاً ثلاثة أشهر متتالية. لم يصرخ البرنامج، ولم يبدُ الرقم غريباً. لاحظت ذلك المحاسبة، حين لم يطابق مجموع الشهور مجموع السنة.', 'Sara asked for “the sales of December”, and for three months in a row the last day was missing. The program did not cry out, and the number did not look strange. It was noticed in the accounts, when the months did not add up to the year.'), { run: 1 }),
    L(B('أفضل عشرة، وآخر ساعة', 'The best ten, and the last hour'),
      B('«أعطني أكبر ثلاثة طلبات» لا تحتاج إلى ترتيب مليون طلب. و«مجموع آخر ساعة» لا يحتاج إلى جمع الساعة من جديد كل ثانية. السؤالان متشابهان: **احفظ فقط ما يمكن أن يدخل في الجواب.**\n\n**أكبر k: كومة** (heap). تحتفظ بـ `k` أشياء، وأصغرها دائماً في الأمام. يأتي شيء جديد: هل هو أكبر من الأصغر عندنا؟ إذا نعم، أخذ مكانه. وإلا نسيناه. الصنف `Largest` في المثال يرى 200,000 طلب، ويحتفظ بثلاثة.\n\nلقائمة موجودة كلها يكفي سطر: `heapq.nlargest(3, orders, key=…)`.\n\n**آخر ساعة: `deque` ومجموع.** كل مبلغ يدخل مرة ويخرج مرة. لا يهم كم مرة يسأل أحد.\n\n| السؤال | احفظ |\n|---|---|\n| أكبر k | كومة بحجم k |\n| آخر ساعة، آخر مئة | `deque`، ومعها المجموع |\n| كم مرة لكل شيء | `Counter` |\n| المتوسط حتى الآن | العدد والمجموع |\n| الأوسط (median) بالضبط | كل شيء، للأسف |\n\nوهذا يجعلها تصلح لبيانات **لا تنتهي**: سجل خادم، أو ملف أكبر من الذاكرة. وهو موضوع الغد.\n\n**ثلاث مصائد صغيرة:**\n\n1. **أشياء متساوية.** `heapq` تقارن الأزواج، وعند تساوي المبلغ تقارن ما بعده، وقاموسان لا يُقارنان: `TypeError` بعد أسبوع، عند أول تساوٍ. لهذا في الوسط رقم ترتيب.\n2. **الحد.** طلب عمره ساعة بالضبط: داخل أم خارج؟ في المثال خارج. اكتب اختباراً لذلك.\n3. **الكسور.** إذا كنت تضيف وتطرح أرقاماً عشرية مليون مرة، يبتعد المجموع قليلاً عن الحقيقة. بالهللات لا يحدث ذلك.',
        '“Give me the three largest orders” does not need a million orders to be sorted. And “the sum of the last hour” does not need the hour to be added up anew each second. The two questions are alike: **only keep what can be a part of the answer.**\n\n**The k largest: a heap.** It keeps `k` things, and the smallest of them always stands in front. Something new comes: is it larger than our smallest one? If so, it takes its place. If not, we forget it. The class `Largest` of the example sees 200,000 orders, and keeps three.\n\nFor a list that is there as a whole one line is enough: `heapq.nlargest(3, orders, key=…)`.\n\n**The last hour: a `deque` and a sum.** Each amount comes in once and goes out once. It does not matter how often somebody asks.\n\n| The question | Keep |\n|---|---|\n| the k largest | a heap of the size k |\n| the last hour, the last hundred | a `deque`, and the sum next to it |\n| how often for each thing | a `Counter` |\n| the average up to now | the number and the sum |\n| the exact median | all of it, sadly |\n\nThis makes them good for data that **never ends**: the log of a server, or a file that is larger than the memory. This is the subject of tomorrow.\n\n**Three small traps:**\n\n1. **Equal things.** `heapq` compares pairs, and when the amounts are equal it compares what comes after them. Two dictionaries cannot be compared: a `TypeError` after a week, when two are equal for the first time. This is why a running number stands in the middle.\n2. **The edge.** An order that is exactly one hour old: in or out? In the example it is out. Write a test for it.\n3. **Fractions.** If you add and take away decimal numbers a million times, the sum moves away from the truth a little. In halalas this does not happen.'),
      `import heapq
from collections import deque
from itertools import count


class Largest:
    """The k largest of a stream that never ends. It keeps k things, and not a million."""

    def __init__(self, k):
        self.k, self.heap, self.order = k, [], count()

    def add(self, amount, thing):
        row = (amount, -next(self.order), thing)                  # of two equal ones the earlier one stays. Things are never compared
        if len(self.heap) < self.k:
            heapq.heappush(self.heap, row)
        elif row > self.heap[0]:                                  # the smallest of our best ones stands in front
            heapq.heapreplace(self.heap, row)

    def all(self):
        return [(amount, thing) for amount, _, thing in sorted(self.heap, reverse=True)]


class LastMinutes:
    """The sum of the last minutes. Each amount comes in once and goes out once, however often somebody asks."""

    def __init__(self, seconds):
        self.seconds, self.rows, self.sum = seconds, deque(), 0

    def add(self, now, amount):
        self.rows.append((now, amount))
        self.sum += amount

    def total(self, now):
        while self.rows and self.rows[0][0] <= now - self.seconds:
            self.sum -= self.rows.popleft()[1]
        return self.sum


best, last, steps = Largest(3), LastMinutes(3600), 0
for i in range(200_000):
    amount = i * 7919 % 100_003
    best.add(amount, {"order": i})
    last.add(i, amount)
    if i % 50_000 == 49_999:
        print(f"after {i + 1:>7,} orders: the last hour {last.total(i):>12,}   kept: {len(best.heap)} of the best, {len(last.rows):,} of the hour")
print("the best three:", best.all())
amounts = [i * 7919 % 100_003 for i in range(200_000)]
assert [amount for amount, _ in best.all()] == heapq.nlargest(3, amounts) and last.total(199_999) == sum(amounts[-3600:])`,
      B('عملت قائمة «أكبر عشرة» عند هدى شهراً، ثم توقفت ليلة الجمعة البيضاء بـ `TypeError: \'<\' not supported`. كان طلبان بالمبلغ نفسه لأول مرة. الاختبار الذي ينقص: شيئان متساويان.', 'The list of “the ten largest” worked for a month at Huda\'s shop, and stopped in the night of the great sale with `TypeError: \'<\' not supported`. For the first time two orders had the same amount. The test that was missing: two equal things.'), { run: 1 }),
    L(B('ما مكانه قبل الحلقة', 'What belongs before the loop'),
      B('انظر إلى ما داخل حلقتك، واسأل عند كل سطر: **هل يتغير جوابه من دورة إلى دورة؟** ما لا يتغير يخرج منها.\n\n| داخل الحلقة | والأفضل |\n|---|---|\n| `max(prices)` لنفس القائمة | مرة واحدة قبلها |\n| `open("rates.json")` | مرة واحدة قبلها |\n| سؤال لقاعدة البيانات لكل طلب | سؤال واحد لكلها (بعد غد) |\n| العمل نفسه لقيم **تتكرر** | احتفظ بالجواب |\n\nوالسطر الأخير هو الأجمل. عشرون ألف طلب في شهر واحد فيها 28 يوماً مختلفاً فقط. `strptime` تقرأ عشرين ألف نص، وتعطي 28 جواباً. ضع `lru_cache` فوقها، ولا تغيّر شيئاً آخر:\n\n| | الوقت عندنا |\n|---|---|\n| `strptime` لكل واحد | 234 ميلي ثانية |\n| نفسها، مع الاحتفاظ | 3 |\n| قص النص باليد | 14 |\n\nالحيلة الذكية باليد أبطأ من الاحتفاظ البسيط، **وهي أسوأ**: تقبل `01-12-2026` لأن لا أحد فحص النقاط. والاحتفاظ لم يغيّر شيئاً في ما يُقبل.\n\n**متى تحتفظ؟** حين تكون الأجوبة قليلة والأسئلة كثيرة. اسأل أولاً: `len(set(days))` مقابل `len(days)`.\n\n**ومتى لا؟** حين يتعلق الجواب بشيء ليس في المعطيات: الساعة، أو ملف، أو قاعدة البيانات. عندها يصير القديم كذباً. هذا موضوع اليوم 5.\n\n**وأخيراً، دع الأداة تدور.** `sum(list)` و`"".join` و`Counter(list)` و`sorted` وpandas وSQL تدور في الداخل بلغة أسرع من بايثون. حلقة بايثون تكون لما لا تعرفه هذه الأدوات.',
        'Look at what is inside of your loop, and ask at each line: **does its answer change from round to round?** What does not change goes out of it.\n\n| Inside of the loop | Better |\n|---|---|\n| `max(prices)` for the same list | once before it |\n| `open("rates.json")` | once before it |\n| a question to the database for each order | one question for all of them (the day after tomorrow) |\n| the same work for values that **come again** | keep the answer |\n\nThe last line is the nicest. Twenty thousand orders of one month have only 28 different days in them. `strptime` reads twenty thousand texts, and gives 28 answers. Put `lru_cache` above it, and change nothing else:\n\n| | The time with us |\n|---|---|\n| `strptime` for each | 234 milliseconds |\n| the same, kept | 3 |\n| the text cut by hand | 14 |\n\nThe clever trick by hand is slower than simply keeping the answer, **and it is worse**: it takes `01-12-2026`, as nobody has checked the dots. And keeping has changed nothing about what is accepted.\n\n**When do you keep?** When there are few answers and many questions. Ask first: `len(set(days))` against `len(days)`.\n\n**And when not?** When the answer depends on something that is not in the arguments: the clock, a file, or the database. Then the old answer becomes a lie. This is the subject of day 5.\n\n**And at last, let the tool do the walking.** `sum(list)`, `"".join`, `Counter(list)`, `sorted`, pandas and SQL walk inside, in a language that is faster than Python. A loop in Python is for what these tools do not know.'),
      `import functools
import time
from datetime import date, datetime

TIMES = 20_000
days = [f"{i % 28 + 1:02}.12.2026" for i in range(TIMES)]


def parse(text):
    return datetime.strptime(text, "%d.%m.%Y").date()


@functools.lru_cache(maxsize=10_000)
def parse_once(text):
    return parse(text)


def by_hand(text):
    return date(int(text[6:]), int(text[3:5]), int(text[:2]))


answers = {}
for name, work in (("strptime for each", parse), ("the same, kept", parse_once), ("cut by hand", by_hand)):
    start = time.perf_counter()
    answers[name] = [work(text) for text in days]
    print(f"{name:<18} {(time.perf_counter() - start) * 1000:7.1f} ms")
assert len({tuple(answer) for answer in answers.values()}) == 1
print("asked:", parse_once.cache_info().hits + parse_once.cache_info().misses, " worked out:", parse_once.cache_info().misses)

print("\\nand with a bad day, such as 7.12.26:")
for name, work in (("strptime", parse), ("by hand", by_hand)):
    try:
        print(f"  {name}: {work('7.12.26')}")
    except ValueError as error:
        print(f"  {name}: {error}")
try:
    print("  by hand, with 01-12-2026:", by_hand("01-12-2026"), "(nobody has checked the dots)")
except ValueError as error:
    print(error)`,
      B('كتب سامي قراءة التواريخ بيده، أسرع بـ 16 مرة، وفخر بها. بعد شهر أرسل مورد تواريخ بالشهر أولاً: `12.01.2026` صار الثاني عشر من يناير، كما كان سيصير مع `strptime`. لكن `1.12.2026` أعطت خطأً غريباً لم يفهمه أحد. السرعة التي تحتاجها كانت كلمة `@lru_cache`.', 'Sami wrote the reading of dates by hand, 16 times as fast, and was proud of it. A month later a supplier sent `1.12.2026`, without the zero in front, and the error was one that nobody understood: `invalid literal for int()`. The speed that was needed was one word: `@lru_cache`.'), { run: 1 })
  ],
  practice: [
    P('ابحث في برامجك عن الأسطر الخمسة من الدرس 1: `in` مع قائمة، `pop(0)`، `.count(`، `sum(…[:`، `+=` مع نص.', 'Look in your programs for the five lines of lesson 1: `in` with a list, `pop(0)`, `.count(`, `sum(…[:` and `+=` with a text.', 'ضع علامة فقط على ما هو داخل حلقة، وعلى قائمة قد تكبر. الباقي بخير كما هو.', 'Only mark what is inside of a loop, and works on a list that may grow. The rest is fine as it is.'),
    P('في `c1.py` ضاعف `n` إلى 6000، واكتب قبل التشغيل ماذا تتوقع لكل عمود.', 'Double `n` to 6000 in `c1.py`, and write down before you run it what you expect for each column.', 'العمود الأول أربعة أضعاف في أربعة أسطر، والثاني الضعف. فيتضاعف الفرق.', 'The first column becomes four times as long in four of the lines, and the second one twice as long. So the difference doubles.'),
    P('خذ قائمتين حقيقيتين تجمعهما حلقة في برنامجك، واسأل `by` عن مفتاح كل منهما.', 'Take two real lists that a loop of yours brings together, and ask `by` about the key of each.', 'إذا توقف بـ «is there twice»، فقد وجدت خطأً في بياناتك لم تكن تعرفه. لا تصلحه قبل أن تسأل أي السطرين صحيح.', 'If it stops with “is there twice”, you have found a mistake in your data that you did not know. Do not repair it before you have asked which of the rows is right.'),
    P('غيّر في `c3.py` الدالة `between` إلى `bisect_right` في الجهتين. أي اختبار يصرخ؟', 'Change `between` in `c3.py` to `bisect_right` at both ends. Which test cries out?', 'السطر الأول من الاختبارات، فاليوم الأول يغيب. ثم أعد الدالة، واخلط القائمة بـ `random.shuffle`: لا خطأ، بل جواب خطأ.', 'The first of the checks, as the first day is missing. Then put it back, and mix up the list with `random.shuffle`: there is no error, but a wrong answer.'),
    P('احذف `-next(self.order)` من `Largest`، وأضف طلبين بالمبلغ نفسه.', 'Take `-next(self.order)` out of `Largest`, and add two orders with the same amount.', '`TypeError: \'<\' not supported between instances of \'dict\' and \'dict\'`. هذا ما حدث لهدى ليلة التخفيضات.', '`TypeError: \'<\' not supported between instances of \'dict\' and \'dict\'`. This is what happened to Huda in the night of the sale.'),
    P('في أبطأ حلقة عندك، اطبع `len(values)` و`len(set(values))` لما يُحسب فيها.', 'In your slowest loop, print `len(values)` and `len(set(values))` for what is worked out in it.', 'إذا كان الثاني أصغر بعشر مرات على الأقل، فكلمة `@lru_cache` تكفي. اكتب بعدها `cache_info()` لتتأكد.', 'If the second one is smaller by ten times at least, the word `@lru_cache` is enough. Print `cache_info()` afterwards to be sure.')
  ],
  drills: [
    D(B('هذه الدالة صحيحة وبطيئة: تعطي العملاء الذين لم يشتروا، بترتيبهم، بلا تكرار. اكتبها لتعطي الجواب نفسه بأقل من 20 مقارنة لكل اسم.', 'This function is right and slow: it gives the customers that have not bought anything, in their order, each of them once. Write it so that it gives the same answer with fewer than 20 comparisons for each name.'),
      `def quiet(customers, buyers):
    found = []
    for name in customers:
        if name not in buyers and name not in found:
            found.append(name)
    return found`,
      { test: `class Name(str):
    looks = 0
    def __eq__(self, other):
        Name.looks += 1
        return str.__eq__(self, other)
    __hash__ = str.__hash__
names = lambda *numbers: [Name(f"c{i}") for i in numbers]
assert quiet(names(3, 1, 2, 3, 5, 1), names(2, 9)) == ["c3", "c1", "c5"]
assert quiet([], names(1)) == [] and quiet(names(2, 2), []) == ["c2"] and quiet(names(1), names(1)) == []
customers, buyers = names(*range(2000), *range(2000)), names(*range(0, 2000, 2))
Name.looks = 0
answer = quiet(customers, buyers)
looks = Name.looks
assert answer == [f"c{i}" for i in range(1, 2000, 2)]
assert looks < 20 * len(customers), f"{looks:,} comparisons for {len(customers):,} names"` },
      [B('`bought = set(buyers)` مرة واحدة فوق الحلقة.', '`bought = set(buyers)`, once, above the loop.'), B('و`found` أيضاً تكبر. القاموس يحفظ الترتيب ويسأل بسرعة: `dict.fromkeys(…)`.', 'And `found` grows, too. A dictionary keeps the order and is asked quickly: `dict.fromkeys(…)`.')],
      `def quiet(customers, buyers):
    bought = set(buyers)
    return list(dict.fromkeys(name for name in customers if name not in bought))`),
    D(B('اكتب `join(orders, customers)`. `orders` قواميس فيها `number` و`customer`، و`customers` فيها `number` و`name`. أعطِ زوجاً: قائمة `(order number, name)` بترتيب الطلبات، ثم قائمة مرتبة بمشاكل البيانات: `"customer N is there twice"` مرة لكل رقم مكرر، و`"order X: no customer N"`. عند التكرار يُؤخذ **الأول**. والطلب بلا عميل لا يظهر في القائمة الأولى.', 'Write `join(orders, customers)`. `orders` are dictionaries with `number` and `customer`, and `customers` with `number` and `name`. Give a pair: a list of `(order number, name)` in the order of the orders, and a sorted list of the problems in the data: `"customer N is there twice"`, once for each number that is repeated, and `"order X: no customer N"`. Of repeated ones the **first** is taken. An order without a customer is not in the first list.'),
      `def join(orders, customers):
    ...`,
      { test: `customers = [{"number": 1, "name": "Reem"}, {"number": 2, "name": "Fahad"}, {"number": 2, "name": "Fahad (old)"}, {"number": 2, "name": "F."}]
orders = [{"number": "A-3", "customer": 2}, {"number": "A-1", "customer": 9}, {"number": "A-2", "customer": 1}]
assert join(orders, customers) == ([("A-3", "Fahad"), ("A-2", "Reem")], ["customer 2 is there twice", "order A-1: no customer 9"])
assert join([], []) == ([], []) and join([], customers[:2]) == ([], [])
class Once(list):
    walks = 0
    def __iter__(self):
        Once.walks += 1
        return super().__iter__()
many = Once({"number": i, "name": f"n{i}"} for i in range(50))
answer, problems = join([{"number": f"A-{i}", "customer": i} for i in range(50)], many)
assert len(answer) == 50 and problems == [] and Once.walks <= 3, f"{Once.walks} walks through the customers"` },
      [B('قاموس واحد: إذا كان الرقم موجوداً فيه، فهو مكرر. أضفه إلى `set` من المشاكل.', 'One dictionary: if the number is in it already, it is repeated. Add it to a `set` of problems.'), B('`known.get(order["customer"])` تعطي `None` للناقص.', '`known.get(order["customer"])` gives `None` for a missing one.')],
      `def join(orders, customers):
    known, problems = {}, set()
    for customer in customers:
        if customer["number"] in known:
            problems.add(f"customer {customer['number']} is there twice")
        else:
            known[customer["number"]] = customer["name"]
    rows = []
    for order in orders:
        name = known.get(order["customer"])
        if name is None:
            problems.add(f"order {order['number']}: no customer {order['customer']}")
        else:
            rows.append((order["number"], name))
    return rows, sorted(problems)`),
    D(B('اكتب `count_between(days, questions)`. `days` قائمة نصوص مثل `"2026-12-01"` بلا ترتيب، و`questions` قائمة أزواج `(first, last)`. أعطِ لكل سؤال كم يوماً يقع بينهما، **والحدان داخلان**. إذا كان `last` قبل `first` فالجواب 0. رتّب مرة واحدة، ولا تغيّر `days`.', 'Write `count_between(days, questions)`. `days` is a list of texts such as `"2026-12-01"` in no order, and `questions` is a list of pairs `(first, last)`. Give for each question how many of the days are between the two, **with both of them included**. If `last` is before `first` the answer is 0. Sort once, and do not change `days`.'),
      `from bisect import bisect_left, bisect_right

def count_between(days, questions):
    ...`,
      { test: `days = ["2026-12-03", "2026-12-01", "2026-12-31", "2026-12-01", "2026-11-30", "2027-01-01"]
before = list(days)
asked = [("2026-12-01", "2026-12-31"), ("2026-12-01", "2026-12-01"), ("2026-12-02", "2026-12-02"), ("2020-01-01", "2030-01-01"), ("2027-01-02", "2027-02-01"), ("2026-12-31", "2026-12-01"), ("2020-01-01", "2026-11-29")]
assert count_between(days, asked) == [4, 2, 0, 6, 0, 0, 0] and days == before
class Day(str):
    looks = 0
    def __lt__(self, other):
        Day.looks += 1
        return str.__lt__(self, other)
many = [Day(f"2026-{m:02}-{d:02}") for d in range(1, 29) for m in range(1, 13)] * 5
answer = count_between(many, [(Day("2026-03-01"), Day("2026-03-28"))] * 500)
assert answer == [140] * 500 and Day.looks < 60_000, f"{Day.looks:,} comparisons"` },
      [B('`ordered = sorted(days)`، ثم لكل سؤال مكانان والفرق بينهما.', '`ordered = sorted(days)`, and then two places for each question, and the difference between them.'), B('النهاية قبل البداية تعطي فرقاً سالباً: `max(0, …)`.', 'An end before the beginning gives a difference below zero: `max(0, …)`.')],
      `from bisect import bisect_left, bisect_right

def count_between(days, questions):
    ordered = sorted(days)
    return [max(0, bisect_right(ordered, last) - bisect_left(ordered, first)) for first, last in questions]`),
    D(B('اكتب `top(k, stream)`. `stream` مولّد يعطي أزواج `(amount, thing)`، و`thing` قاموس. أعطِ أكبر `k` منها كقائمة أزواج من الأكبر إلى الأصغر، وعند التساوي الأقدم أولاً (والأقدم هو الذي يبقى). لا تحتفظ في أي لحظة بأكثر من `k + 1`.', 'Write `top(k, stream)`. `stream` is a generator of pairs `(amount, thing)`, where `thing` is a dictionary. Give the `k` largest as a list of pairs, from the largest to the smallest, and with equal amounts the earlier one first (and it is the earlier one that stays). At no moment keep more than `k + 1`.'),
      `import heapq

def top(k, stream):
    ...`,
      { test: `rows = [(5, {"n": 0}), (9, {"n": 1}), (5, {"n": 2}), (7, {"n": 3}), (9, {"n": 4}), (1, {"n": 5}), (5, {"n": 6})]
assert top(3, iter(rows)) == [(9, {"n": 1}), (9, {"n": 4}), (7, {"n": 3})]
assert top(4, iter(rows)) == [(9, {"n": 1}), (9, {"n": 4}), (7, {"n": 3}), (5, {"n": 0})], "of equal ones the earlier one stays"
assert top(5, iter(rows))[-2:] == [(5, {"n": 0}), (5, {"n": 2})] and top(99, iter(rows[:2])) == [(9, {"n": 1}), (5, {"n": 0})]
assert top(0, iter(rows)) == [] and top(3, iter([])) == []
import weakref
class Thing(dict):
    alive = most = 0
def stream():
    for i in range(3000):
        thing = Thing(n=i)
        Thing.alive += 1
        weakref.finalize(thing, lambda: setattr(Thing, "alive", Thing.alive - 1))
        yield i * 7919 % 3001, thing
        del thing
        Thing.most = max(Thing.most, Thing.alive)
assert [amount for amount, _ in top(5, stream())] == [3000, 2999, 2998, 2997, 2996] and Thing.most <= 8, f"{Thing.most} things were kept at the same time"` },
      [B('في الكومة صفوف `(amount, -number, thing)`، فلا يُقارن قاموسان أبداً.', 'The heap has rows `(amount, -number, thing)`, so two dictionaries are never compared.'), B('`heappush` حتى يصير الحجم `k`، ثم `heappushpop`. و`k = 0` حالة وحدها.', '`heappush` until there are `k`, and then `heappushpop`. And `k = 0` is a case of its own.')],
      `import heapq

def top(k, stream):
    heap = []
    if not k:
        return []
    for number, (amount, thing) in enumerate(stream):
        row = (amount, -number, thing)
        if len(heap) < k:
            heapq.heappush(heap, row)
        else:
            heapq.heappushpop(heap, row)
    return [(amount, thing) for amount, _, thing in sorted(heap, key=lambda row: row[:2], reverse=True)]`),
    D(B('اكتب `tidy(orders, rate_of, parse)`. لكل طلب (قاموس فيه `day` و`currency` و`amount`) أعطِ `(parse(day), round(amount * rate_of(currency), 2))`. الدالتان بطيئتان: استدعِ كلاً منهما مرة واحدة فقط لكل قيمة مختلفة. إذا رمت إحداهما `ValueError`، فمكان هذا الطلب `None`، ولا تُسأل عن القيمة نفسها مرة أخرى.', 'Write `tidy(orders, rate_of, parse)`. For each order (a dictionary with `day`, `currency` and `amount`) give `(parse(day), round(amount * rate_of(currency), 2))`. Both functions are slow: call each of them only once for each different value. If one of them raises a `ValueError`, this order becomes `None`, and nobody asks about the same value again.'),
      `def tidy(orders, rate_of, parse):
    ...`,
      { test: `asked = []
def rate_of(currency):
    asked.append(currency)
    if currency == "XXX":
        raise ValueError(currency)
    return {"SAR": 1, "USD": 3.75}[currency]
def parse(day):
    asked.append(day)
    if "?" in day:
        raise ValueError(day)
    return tuple(int(part) for part in day.split("-"))
row = lambda day, currency, amount: {"day": day, "currency": currency, "amount": amount}
orders = [row("2026-12-01", "USD", 10), row("2026-12-01", "SAR", 5.5), row("2026-12-02", "USD", 1), row("?", "SAR", 1), row("?", "USD", 1), row("2026-12-02", "XXX", 1), row("2026-12-01", "XXX", 9)] * 20
answer = tidy(orders, rate_of, parse)
assert answer[:7] == [((2026, 12, 1), 37.5), ((2026, 12, 1), 5.5), ((2026, 12, 2), 3.75), None, None, None, None] and len(answer) == 140
assert sorted(asked) == sorted(set(asked)), f"asked {len(asked)} times for {len(set(asked))} values"
asked.clear()
tidy(orders[:1], rate_of, parse)
assert asked, "a new call may have new rates, so nothing is kept between two calls"` },
      [B('دالة داخلية `keep(work)` فيها قاموس، تحفظ الجواب أو `None` عند الخطأ.', 'An inner function `keep(work)` with a dictionary in it, which keeps the answer, or `None` for an error.'), B('لا تضع `lru_cache` على الدالة الخارجية: هي لا تحفظ الأخطاء، وتبقى بين الاستدعاءات.', 'Do not put `lru_cache` on the outer function: it does not keep errors, and it stays between two calls.')],
      `def tidy(orders, rate_of, parse):
    def keep(work):
        known = {}
        def ask(value):
            if value not in known:
                try:
                    known[value] = work(value)
                except ValueError:
                    known[value] = None
            return known[value]
        return ask
    day_of, rate = keep(parse), keep(rate_of)
    rows = []
    for order in orders:
        day, factor = day_of(order["day"]), rate(order["currency"])
        rows.append(None if day is None or factor is None else (day, round(order["amount"] * factor, 2)))
    return rows`)
  ],
  code: [
    C(B('فهرس من قائمة: لسطر واحد، ولمجموعة', 'An index from a list: for one row, and for a group'), `from collections import defaultdict


def by(rows, key):
    """A dictionary from the key to its row. Twice the same key is a mistake in the data, and we say so."""
    found = {}
    for row in rows:
        if row[key] in found:
            raise ValueError(f"{key} {row[key]} is there twice")
        found[row[key]] = row
    return found


def groups(rows, key):
    """A dictionary from the key to all of its rows, in their order."""
    found = defaultdict(list)
    for row in rows:
        found[row[key]].append(row)
    return dict(found)


# known = by(customers, "number")
# of_day = groups(orders, "day")`, { show: 1 }),
    C(B('الأكبر، وآخر دقائق، من بيانات لا تنتهي', 'The largest ones, and the last minutes, of data that never ends'), `import heapq
from collections import deque
from itertools import count


class Largest:
    """The k largest of a stream that never ends. It keeps k things, and not a million."""

    def __init__(self, k):
        self.k, self.heap, self.order = k, [], count()

    def add(self, amount, thing):
        row = (amount, -next(self.order), thing)                  # of two equal ones the earlier one stays. Things are never compared
        if len(self.heap) < self.k:
            heapq.heappush(self.heap, row)
        elif row > self.heap[0]:                                  # the smallest of our best ones stands in front
            heapq.heapreplace(self.heap, row)

    def all(self):
        return [(amount, thing) for amount, _, thing in sorted(self.heap, reverse=True)]


class LastMinutes:
    """The sum of the last minutes. Each amount comes in once and goes out once, however often somebody asks."""

    def __init__(self, seconds):
        self.seconds, self.rows, self.sum = seconds, deque(), 0

    def add(self, now, amount):
        self.rows.append((now, amount))
        self.sum += amount

    def total(self, now):
        while self.rows and self.rows[0][0] <= now - self.seconds:
            self.sum -= self.rows.popleft()[1]
        return self.sum`, { show: 1 }),
    C(B('كل ما بين حدّين في قائمة مرتبة', 'All that is between two limits in a sorted list'), `from bisect import bisect_left, bisect_right


def between(rows, first, last, key):
    """All rows whose key is from first to last, both included. The rows have to be sorted by this key."""
    return rows[bisect_left(rows, first, key=key):bisect_right(rows, last, key=key)]


# orders.sort(key=lambda order: order["day"])              # once
# between(orders, "2026-12-01", "2026-12-31", key=lambda order: order["day"])`, { show: 1 })
  ],
  words: [
    W('membership', 'هل هذا العنصر داخل المجموعة؟', 'whether a thing is in a collection', 'A membership test with a set is fast.'),
    W('binary search', 'بحث يقسم قائمة مرتبة على 2 كل مرة', 'a search that halves a sorted list each time', 'Binary search needs a sorted list.'),
    W('heap', 'كومة أصغر ما فيها دائماً في الأمام', 'a pile whose smallest item is always in front', 'Keep the ten largest orders in a heap.'),
    W('sliding window', 'آخر ساعة أو آخر مئة، تتحرك مع الوقت', 'the last hour or the last hundred, which moves along with time', 'We add up the sales in a sliding window of one hour.'),
    W('tie-breaker', 'ما يقرر عند التساوي', 'what decides between equal ones', 'The running number is the tie-breaker.'),
    W('off by one', 'خطأ بمقدار واحد عند الحد', 'wrong by one at the edge', 'The last day was missing: an off-by-one mistake.')
  ],
  read: [
    R('bisect: Array bisection algorithm', 'https://docs.python.org/3/library/bisect.html', 'اقرأ الجزء الذي فيه `find_lt` و`find_ge`، ثم ما يقوله عن `insort`.', 'Read the part with `find_lt` and `find_ge`, and then what it says about `insort`.'),
    R('heapq: Heap queue algorithm', 'https://docs.python.org/3/library/heapq.html', 'اقرأ «Priority Queue Implementation Notes»: المشكلة مع الأشياء المتساوية، وحلها.', 'Read “Priority Queue Implementation Notes”: the problem with equal things, and its solution.')
  ],
  challenge: B('خذ حلقة حقيقية من برنامجك وجدها المراقب أمس. اترك الدالة القديمة كما هي باسم جديد ينتهي بـ `_slow`، واكتب الجديدة بجانبها بقاموس أو `set` أو قائمة مرتبة. ثم اكتب اختباراً يقارن الاثنتين على 200 مدخل عشوائي، وعلى الحدود: فارغ، وعنصر واحد، وقيم متكررة، ومفتاح ناقص. إذا اختلفتا مرة واحدة، فلا تصلح الجديدة فوراً: اسأل أيهما كان الصحيح. وفي النهاية انقل `_slow` إلى ملف الاختبارات، فهي الحَكَم من اليوم.',
        'Take a real loop of your program that the watcher found yesterday. Leave the old function as it is, with a new name that ends in `_slow`, and write the new one next to it, with a dictionary, a `set` or a sorted list. Then write a test that compares the two with 200 random inputs, and at the edges: empty, a single item, values that come again, and a key that is missing. If they differ once, do not repair the new one at once: ask which of the two was right. At the end move `_slow` to the file with the tests, as it is the judge from today on.'),
  quiz: [
    Q(B('السطر `if name in set(buyers):` داخل حلقة على العملاء. ما الخطأ؟', 'The line `if name in set(buyers):` stands inside of a loop over the customers. What is wrong?'), [
      B('تُبنى الـ `set` من جديد لكل عميل', 'the `set` is built anew for each customer'),
      B('الـ `set` تغيّر ترتيب العملاء', 'the `set` changes the order of the customers'),
      B('لا تعمل `in` مع `set` من نصوص', '`in` does not work with a `set` of texts'),
      B('لا شيء، فهذه هي الطريقة السريعة', 'nothing, as this is the fast way')
    ], B('البناء يمر على القائمة كلها. ضعه مرة واحدة فوق الحلقة.', 'To build it is a walk through the whole list. Put it above the loop, once.')),
    T(B('كان `next(row for row in rows if row[0] == "A")` يعطي 1. والآن قاموس. اكتب ما يطبعه الكود.\n\n```python\nrows = [("A", 1), ("B", 2), ("A", 9)]\nprint(dict(rows)["A"])\n```', '`next(row for row in rows if row[0] == "A")` gave the one with 1. Now it is a dictionary. Write what the code prints.\n\n```python\nrows = [("A", 1), ("B", 2), ("A", 9)]\nprint(dict(rows)["A"])\n```'), ['9'], B('القاموس يبقي الأخير، والحلقة كانت تأخذ الأول. هكذا يتغير مجموع بلا خطأ.', 'A dictionary keeps the last one, and the loop took the first. This is how a total changes without any error.'), {}, `rows = [("A", 1), ("B", 2), ("A", 9)]
print(dict(rows)["A"])`),
    T(B('كم مرة توجد 3؟ اكتب ما يطبعه الكود.\n\n```python\nfrom bisect import bisect_left, bisect_right\ndays = [1, 3, 3, 3, 7]\nprint(bisect_right(days, 3) - bisect_left(days, 3))\n```', 'How often is 3 in it? Write what the code prints.\n\n```python\nfrom bisect import bisect_left, bisect_right\ndays = [1, 3, 3, 3, 7]\nprint(bisect_right(days, 3) - bisect_left(days, 3))\n```'), ['3'], B('من قبل أول 3 إلى بعد آخر 3. ومع `bisect_left` مرتين يكون الفرق صفراً.', 'From before the first 3 to after the last one. With `bisect_left` twice the difference would be zero.'), {}, `from bisect import bisect_left, bisect_right
days = [1, 3, 3, 3, 7]
print(bisect_right(days, 3) - bisect_left(days, 3))`),
    Q(B('ماذا يحدث إذا أعطيت `bisect` قائمة غير مرتبة؟', 'What happens if you give a list to `bisect` that is not sorted?'), [
      B('تعطي مكاناً خطأً، بلا أي تحذير', 'it gives a wrong place, without any warning'),
      B('ترمي `ValueError` عند أول خلل', 'it raises a `ValueError` at the first fault'),
      B('ترتّبها أولاً، فتصير أبطأ قليلاً', 'it sorts the list first, and is a little slower'),
      B('تمر على القائمة كلها، وتجد الصحيح', 'it walks through the whole list, and finds it')
    ], B('التأكد من الترتيب يمر على القائمة كلها، وتضيع الفائدة. فالوعد منك أنت.', 'To check the order would be a walk through the whole list, and nothing would be won. So the promise is yours.')),
    T(B('نحتفظ باثنين فقط. اكتب ما يطبعه الكود.\n\n```python\nimport heapq\nheap = []\nfor amount in [5, 9, 2, 7, 8]:\n    heapq.heappush(heap, amount)\n    if len(heap) > 2:\n        heapq.heappop(heap)\nprint(sorted(heap))\n```', 'We only keep two. Write what the code prints.\n\n```python\nimport heapq\nheap = []\nfor amount in [5, 9, 2, 7, 8]:\n    heapq.heappush(heap, amount)\n    if len(heap) > 2:\n        heapq.heappop(heap)\nprint(sorted(heap))\n```'), ['[8, 9]'], B('`heappop` ترمي الأصغر دائماً، فيبقى أكبر اثنين.', '`heappop` always throws the smallest one out, so the two largest stay.'), { sp: 0 }, `import heapq
heap = []
for amount in [5, 9, 2, 7, 8]:
    heapq.heappush(heap, amount)
    if len(heap) > 2:
        heapq.heappop(heap)
print(sorted(heap))`),
    Q(B('لماذا يوجد رقم ترتيب في وسط صفوف الكومة؟', 'Why is there a running number in the middle of the rows of the heap?'), [
      B('كي لا يُقارن قاموسان عند التساوي', 'so that two dictionaries are never compared'),
      B('لتعرف الكومة كم صفاً فيها', 'so that the heap knows how many rows it has'),
      B('لأن `heapq` لا تقبل أقل من ثلاثة', 'because `heapq` takes no fewer than three'),
      B('لنعرف متى جاء الطلب بالساعة', 'to know at which time the order came')
    ], B('عند تساوي المبلغين يُقارن ما بعدهما. والأرقام المختلفة تقرر دائماً قبل الوصول إلى القاموس.', 'When two amounts are equal, what comes after them is compared. The running numbers always differ, and decide before the dictionaries are reached.')),
    Q(B('أين تفيد `@lru_cache` أكثر؟', 'Where does `@lru_cache` help most?'), [
      B('أسئلة كثيرة، وأجوبة مختلفة قليلة', 'many questions, and few different answers'),
      B('أسئلة كثيرة، وكلها مختلفة', 'many questions, and all of them different'),
      B('جواب يتغير مع الساعة', 'an answer that changes with the clock'),
      B('دالة تكتب في ملف', 'a function that writes to a file')
    ], B('20,000 طلب فيها 28 يوماً: يُعمل 28 مرة. ومع أسئلة كلها مختلفة تدفع ثمن الذاكرة فقط.', '20,000 orders with 28 days in them: the work is done 28 times. With questions that all differ you only pay for the memory.')),
    O(B('رتّب استبدال حلقة بطيئة بأمان.', 'Put the safe replacement of a slow loop in order.'), [
      B('أبقِ القديمة باسم `_slow`', 'Keep the old one, with the name `_slow`'),
      B('اكتب الجديدة بجانبها', 'Write the new one next to it'),
      B('قارنهما على مدخلات عشوائية وعلى الحدود', 'Compare the two with random inputs and at the edges'),
      B('عند أي فرق اسأل: أيهما الصحيح؟', 'At any difference ask: which one is right?'),
      B('قِس بالحجم الحقيقي', 'Measure with the real size'),
      B('انقل القديمة إلى الاختبارات', 'Move the old one to the tests')
    ], B('القديمة بطيئة وواضحة، وهذا ما يجعلها حَكَماً جيداً. ومكان الحَكَم في الاختبارات.', 'The old one is slow and clear, and this is what makes it a good judge. The place of a judge is in the tests.')),
    Q(B('قائمة فيها عشرة أسماء، وسؤال واحد في اليوم. ماذا تفعل؟', 'A list has ten names in it, and there is one question a day. What do you do?'), [
      B('أتركها قائمة', 'leave it as a list'),
      B('أجعلها `set` في كل مكان', 'make it a `set` everywhere'),
      B('أرتّبها، وأستعمل `bisect`', 'sort it, and use `bisect`'),
      B('أضعها في قاعدة بيانات', 'put it into a database')
    ], B('لا يوجد مربع هنا، ولا أحد ينتظر. الكود الأوضح هو الأفضل.', 'There is no square here, and nobody is waiting. The code that is easiest to read is the best one.'))
  ]
};
