// Python week 41, day 4 — the narrow place outside of the code: what a row weighs, a dictionary that never forgets, a large file in parts and its edges, processor or disk or neighbour, and the second run that lies.
// Checked 2027-01-01 with Python 3.14.10 here and in the page (there every pointer has 4 bytes and not 8, so the weights are about half). The disk was measured on a desktop computer with an SSD and a file of 300 MB: 103 µs for 4 kB from a random place, 9 µs out of memory.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المكان الضيق: الذاكرة والقرص والجار', 'The narrow place: memory, disk and neighbour'),
  goal: B('تحسب وزن الصف قبل أن يمتلئ الجهاز، وتجد من يمسك ذاكرة تكبر، وتقسم ملفاً كبيراً بلا سطر مكسور. وتعرف من ينتظر من، المعالج أم القرص أم الجار، قبل أن يدفع أحد ثمن خادم. ولا يخدعك التشغيل الثاني.',
        'You work out the weight of a row before the computer is full, find who holds a memory that grows, and cut a large file without breaking a line. You know who waits for whom, the processor, the disk or a neighbour, before somebody pays for a server. And the second run does not deceive you.'),
  learn: [
    L(B('كم يزن صف واحد؟', 'What does one row weigh?'),
      B('طلبت هدى تقريراً عن خمس سنوات، لا عن شهر. البرنامج نفسه، والكود صحيح. يعمل دقيقتين، ثم يبطئ الجهاز كله، ثم يختفي البرنامج بكلمة واحدة: `Killed`.\n\nلم تكن المشكلة في الوقت، بل في **المكان**. إذا امتلأت الذاكرة، نقل النظام بعضها إلى القرص، وصار كل شيء أبطأ مئات المرات. وفي حاوية لها حدّ لا يحدث حتى هذا: يوقفها النظام في الحال.\n\n**احسب قبل أن تبدأ.** وزن صف واحد × عدد الصفوف. المثال يقيس الطلب نفسه، بثلاثة أرقام، بخمس طرق:\n\n| الطريقة | طلب واحد | خمسة ملايين |\n|---|---|---|\n| قاموس لكل طلب | 266 بايت | 1.33 GB |\n| dataclass | 178 | 0.89 GB |\n| dataclass مع `slots=True` | 138 | 0.69 GB |\n| tuple | 154 | 0.77 GB |\n| ثلاثة أعمدة في `array` | 19 | 0.09 GB |\n\nهذه أرقام جهازنا. في الصفحة ترى نصفها تقريباً، فبايثون المتصفح يستعمل عناوين أقصر.\n\n**من أين يأتي الفرق؟** الأرقام الثلاثة نفسها تحتاج إلى 18 بايت. والباقي غلاف: كل رقم في بايثون كائن وحده (نحو 32 بايت)، وكل قاموس له جدول. والعمود في `array` أو numpy أو polars يضع الأرقام جنباً إلى جنب، بلا غلاف. لهذا كانت أسرع أيضاً.\n\n**إذن، بهذا الترتيب:**\n\n1. هل أحتاج إلى كل الصفوف في وقت واحد؟ غالباً لا. مرّ عليها واحداً واحداً (الأسبوع 25).\n2. هل أحتاج إلى كل الأعمدة؟ اقرأ ما تحتاج إليه فقط.\n3. إذا احتجت إليها كلها، فأعمدة لا قواميس.\n\n**و`sys.getsizeof` تخدع.** تعطي وزن الغلاف وحده، بلا ما في داخله. قِس المجموع بـ `tracemalloc`، واقسم على العدد، كما في المثال.',
        'Huda asked for a report about five years, and not about a month. It is the same program, and the code is right. It works for two minutes, then the whole computer gets slow, and then the program is gone with a single word: `Killed`.\n\nThe problem was not the time, but the **room**. When the memory is full, the system moves some of it to the disk, and everything gets hundreds of times slower. In a container with a limit not even this happens: the system stops it at once.\n\n**Calculate before you begin.** The weight of one row × the number of rows. The example weighs the same order, with its three numbers, in five ways:\n\n| The way | One order | Five million |\n|---|---|---|\n| a dictionary for each order | 266 bytes | 1.33 GB |\n| a dataclass | 178 | 0.89 GB |\n| a dataclass with `slots=True` | 138 | 0.69 GB |\n| a tuple | 154 | 0.77 GB |\n| three columns in an `array` | 19 | 0.09 GB |\n\nThese are the numbers of our computer. In the page you see about half of them, as the Python of the browser uses shorter addresses.\n\n**Where does the difference come from?** The three numbers themselves need 18 bytes. The rest is wrapping: in Python each number is a thing of its own (about 32 bytes), and each dictionary has its table. A column in an `array`, in numpy or in polars puts the numbers side by side, without any wrapping. This is also why they were faster.\n\n**So, in this order:**\n\n1. Do I need all rows at the same time? Mostly not. Walk through them one by one (week 25).\n2. Do I need all columns? Read only what you need.\n3. If you do need them all, take columns and not dictionaries.\n\n**And `sys.getsizeof` deceives you.** It gives the weight of the wrapping alone, without what is inside. Measure the total with `tracemalloc`, and divide by the number, as in the example.'),
      `import tracemalloc
from array import array
from dataclasses import dataclass

N = 20_000


@dataclass
class Order:
    number: int
    day: int
    halalas: int


@dataclass(slots=True)
class Light:
    number: int
    day: int
    halalas: int


def columns():
    return array("q", (i + 100_000 for i in range(N))), array("h", (i % 365 for i in range(N))), array("q", (i * 7 + 1000 for i in range(N)))


ways = {
    "a dictionary for each": lambda: [{"number": i + 100_000, "day": i % 365, "halalas": i * 7 + 1000} for i in range(N)],
    "a dataclass": lambda: [Order(i + 100_000, i % 365, i * 7 + 1000) for i in range(N)],
    "a dataclass with slots": lambda: [Light(i + 100_000, i % 365, i * 7 + 1000) for i in range(N)],
    "a tuple": lambda: [(i + 100_000, i % 365, i * 7 + 1000) for i in range(N)],
    "three columns (array)": columns,
}
print(f"{'':<24}{'one order':>10}{'five million':>15}")
for name, build in ways.items():
    tracemalloc.start()
    kept = build()
    weight = tracemalloc.get_traced_memory()[0] / N
    tracemalloc.stop()
    print(f"{name:<24}{weight:>4.0f} bytes{weight * 5_000_000 / 1e9:>12.2f} GB")`,
      B('قال عمر: «الملف 400 ميجابايت، والذاكرة 8 جيجابايت، فلا مشكلة». صار الملف بعد `csv.DictReader` في قائمة أكبر من الذاكرة كلها. حجم الملف على القرص ليس حجمه في بايثون.', 'Omar said: “The file has 400 megabytes, and the memory 8 gigabytes, so there is no problem.” After `csv.DictReader` and a list it was larger than the whole memory. The size of a file on the disk is not its size in Python.'), { run: 1 }),
    L(B('القاموس الذي لا ينسى', 'The dictionary that never forgets'),
      B('خادم المتجر يعمل جيداً يوم الأحد. يوم الأربعاء صار ثقيلاً، ويوم الجمعة توقف وحده وبدأ من جديد. ثم يعود كل شيء جيداً، حتى الأربعاء القادم.\n\nهذا **تسرّب ذاكرة** (memory leak). في بايثون لا أحد ينسى أن يرمي: ما لا يمسكه أحد يُرمى وحده. فالتسرب عندنا يعني دائماً: **هناك من ما زال يمسك**. والأماكن قليلة:\n\n| من يمسك | كيف حدث |\n|---|---|\n| قاموس أو قائمة على مستوى الملف | «نحفظها، فقد نحتاج إليها» |\n| `@lru_cache(maxsize=None)` أو `@cache` | مفتاح جديد مع كل طلب |\n| `@lru_cache` على method | تمسك `self` أيضاً، أي الكائن كله |\n| قائمة من ينتظر خبراً | من ذهب لم يُمسح اسمه منها |\n\n**كيف تجده؟** لا تنظر إلى الحجم، بل إلى **الفرق** بين وقتين:\n\n1. شغّله قليلاً حتى يسخن. أول مرة يكبر دائماً: استيراد، واتصالات.\n2. خذ صورة للذاكرة: `tracemalloc.take_snapshot()`.\n3. شغّل العمل نفسه ألف مرة.\n4. خذ صورة ثانية، ثم `after.compare_to(before, "lineno")`.\n\nالمثال يفعل هذا. الذاكرة تكبر بالقدر نفسه كل ساعة، وهذه هي العلامة. والسطر الأول في الجواب هو السطر الذي **صنع** ما بقي. وهو ليس دائماً من يمسكه، لكنه يقودك إليه.\n\n**كيف تصلحه؟** لكل ما يحفظ يجب أن تجيب عن سؤال واحد: **متى يُرمى؟** حدّ للعدد (`maxsize=1000`)، أو عمر، أو كلاهما. غداً نفعل هذا بالتفصيل. وهنا كان الجواب أبسط: لم يسأل أحد قط عن الرقم نفسه مرتين، فلا فائدة من الحفظ أصلاً.\n\n`tracemalloc` يبطئ البرنامج، فلا تتركه يعمل دائماً. وهو لا يرى ما تأخذه المكتبات بلغة C من خلفه إلا إذا أخبرته، وnumpy تخبره.',
        'The server of the shop runs well on Sunday. On Wednesday it has become heavy, and on Friday it stops by itself and starts anew. Then all is well again, until next Wednesday.\n\nThis is a **memory leak**. In Python nobody forgets to throw away: what nobody holds is thrown away by itself. So with us a leak always means: **somebody is still holding it**. There are only a few places:\n\n| Who holds it | How it happened |\n|---|---|\n| a dictionary or a list at the level of the file | “let us keep it, we may need it” |\n| `@lru_cache(maxsize=None)` or `@cache` | a new key with each request |\n| `@lru_cache` on a method | it also holds `self`, and so the whole object |\n| a list of those who wait for news | whoever has gone was never taken off it |\n\n**How do you find it?** Do not look at the size, but at the **difference** between two moments:\n\n1. Let it run a little to get warm. The first time it always grows: imports, connections.\n2. Take a photo of the memory: `tracemalloc.take_snapshot()`.\n3. Do the same work a thousand times.\n4. Take a second photo, and then `after.compare_to(before, "lineno")`.\n\nThe example does this. The memory grows by the same amount each hour, and this is the sign. The first line of the answer is the line that has **made** what is left. It is not always the one who holds it, but it leads you there.\n\n**How do you repair it?** For everything that is kept you have to answer one question: **when is it thrown away?** A limit for the number (`maxsize=1000`), or an age, or both. Tomorrow we do this in detail. Here the answer was simpler: nobody has ever asked for the same number twice, so there was no use in keeping it at all.\n\n`tracemalloc` makes the program slower, so do not leave it on all the time. And it does not see what libraries in C take behind its back unless they tell it, which numpy does.'),
      `import tracemalloc
from pathlib import Path

PRICES = {"coffee": 6900, "grinder": 31_000}
seen = {}                                                                      # somebody wanted to be fast


def answer(number, product):
    key = (number, product)                                                    # each order has another number: nobody asks for it again
    if key not in seen:
        seen[key] = {"order": number, "product": product, "halalas": PRICES[product], "page": f"<p>{product} for order {number}</p>" * 5}
    return seen[key]["halalas"]


def one_hour(first):
    return sum(answer(first + i, "coffee" if i % 3 else "grinder") for i in range(1000))


one_hour(0)                                                                    # to get warm: imports, first entries
tracemalloc.start()
before = tracemalloc.take_snapshot()
for hour in range(1, 5):
    one_hour(hour * 1000)
    print(f"after hour {hour}: {tracemalloc.get_traced_memory()[0] / 1e6:5.2f} MB more than at the start, {len(seen):,} entries")
after = tracemalloc.take_snapshot()
tracemalloc.stop()

print("\\nwhich line has made what is still there?")
for row in after.compare_to(before, "lineno")[:3]:
    place = row.traceback[0]
    print(f"  line {place.lineno:>2}   {row.size_diff / 1e6:+.2f} MB   {row.count_diff:+,} things")`,
      B('أعاد سامي تشغيل الخادم كل ليلة «كي تفرغ الذاكرة». نجح هذا سنة. ثم جاءت الجمعة البيضاء، وصار ما كان يملأ الذاكرة في أسبوع يملؤها في خمس ساعات، في وسط النهار.', 'Sami started the server anew each night, “to empty the memory”. It worked for a year. Then the week of the large sale came, and what had filled the memory in a week filled it in five hours, in the middle of the day.'), { run: 1 }),
    L(B('ملف كبير على أجزاء، والحدود', 'A large file in parts, and its edges'),
      B('ملف الطلبات عشرون جيجابايت. والمعالج فيه ستة أنوية، وخمسة منها تنتظر. فالفكرة طبيعية: اقسم الملف إلى ستة أجزاء، ولكل عملية (process) جزء، واجمع النتائج (الأسبوع 27).\n\nالفكرة صحيحة، والخطأ يسكن دائماً في مكان واحد: **الحدود**. الملف بايتات، وأنت تريد أسطراً. اقطعه في الوسط، فتقع القطعة غالباً في وسط سطر:\n\n```\n…A-1125,125.00\\nA-11|26,162.00\\nA-1127,199.00…\n```\n\nالجزء الأول يرى طلباً اسمه `A-11`، والثاني يرى `26`. في المثال ثمانية أجزاء أعطت 11 سطراً مكسوراً، **وبلا أي خطأ**. ولو كان الكود يتخطى ما لا يفهمه «بأدب»، لنقص المجموع قليلاً ولم يعرف أحد.\n\n**القاعدة التي تكفي: السطر لمن بدأ عنده.**\n\n- كل جزء، إلا الأول، يتخطى أولاً ما بقي من سطر بدأ قبله.\n- كل جزء يكمل آخر سطر بدأ عنده، حتى لو انتهى خارج حدّه.\n\n**وبايت واحد إلى الوراء.** ماذا لو وقع الحد على بداية سطر بالضبط؟ من يتخطى «حتى السطر التالي» يرمي سطراً كاملاً، ومن قبله لا يأخذه، فهو لم يبدأ عنده. لهذا يرجع `careful` بايتاً واحداً قبل أن يتخطى: إن كان هناك `\\n`، تخطى ذلك البايت وحده.\n\nهذا الخطأ لا تجده بملف كبير واحد. فالحد يقع على بداية سطر مرة من كل عشرين أو ثلاثين. ابحث عنه بالعكس: **ملف صغير، وكل الحدود الممكنة**. في المثال 903 أزواج من الحدود، في جزء من الثانية.\n\n**والقاعدة أوسع من الملفات.** أيام بين تاريخين، وصفوف بين رقمين، وصفحات من API: لكل تقسيم اسأل لمن الحد نفسه. والجواب الأسلم دائماً: **من البداية، إلى ما قبل النهاية**.\n\n**تحذير:** إذا كان داخل علامات الاقتباس سطر جديد (ملاحظة من عميل مثلاً)، فالسطر ليس صفاً، ولا يجوز هذا التقسيم. عندها حوّل الملف مرة واحدة إلى parquet، وهو مقسوم من الأصل.',
        'The file with the orders has twenty gigabytes. The processor has six cores, and five of them are waiting. So the idea is natural: cut the file into six parts, give one to each process, and put the results together (week 27).\n\nThe idea is right, and the mistake always lives in one place: **the edges**. A file is bytes, and you want lines. Cut it in the middle, and the cut will mostly be in the middle of a line:\n\n```\n…A-1125,125.00\\nA-11|26,162.00\\nA-1127,199.00…\n```\n\nThe first part sees an order with the name `A-11`, and the second one sees `26`. In the example eight parts gave 11 broken lines, **and no error at all**. If the code had “politely” skipped what it does not understand, the total would have been a little too small, and nobody would know.\n\n**The rule that is enough: a line belongs to the part in which it begins.**\n\n- Each part but the first one skips the rest of a line that began before it.\n- Each part finishes the last line that began in it, even if it ends behind its edge.\n\n**And one byte back.** What if the edge is exactly at the beginning of a line? Whoever skips “to the next line” throws a whole line away, and the part before does not take it, as it did not begin there. So `careful` goes one byte back before it skips: if there is a `\\n`, it skips this one byte only.\n\nYou do not find this mistake with one large file. The edge meets the beginning of a line once in twenty or thirty times. Look for it the other way round: **a small file, and all the edges that are possible**. In the example they are 903 pairs of edges, in a part of a second.\n\n**And the rule is wider than files.** Days between two dates, rows between two numbers, pages of an API: for each division ask to whom the edge itself belongs. The safest answer is always the same: **from the start, up to just before the end**.\n\n**A warning:** if there can be a new line inside of quotation marks (in a note of a customer, for example), a line is not a row, and you must not cut like this. Then change the file to parquet once, which has parts from the beginning.'),
      `import io

text = "".join(f"A-{1000 + i},{(i * 37) % 900}.00\\n" for i in range(1000)).encode()
file = io.BytesIO(text)                                                        # in real life: open("orders.csv", "rb")


def careless(file, first, last):
    """Takes the bytes from first to last. Where do they begin, and where do they end?"""
    file.seek(first)
    return file.read(last - first).splitlines()


def careful(file, first, last):
    """A line belongs to the part in which it begins."""
    file.seek(max(first - 1, 0))
    if first:
        file.readline()                                                        # to the end of a line that began before this part
    lines = []
    while file.tell() < last and (line := file.readline()):
        lines.append(line.rstrip(b"\\n"))
    return lines


def ranges(size, parts):
    edges = [size * i // parts for i in range(parts + 1)]
    return list(zip(edges, edges[1:]))


whole = text.splitlines()
print(f"the whole file: {len(whole):,} lines, {len(text):,} bytes")
for split in (careless, careful):
    lines = [line for first, last in ranges(len(text), 8) for line in split(file, first, last)]
    broken = [line.decode() for line in lines if line not in whole]
    print(f"{split.__name__:<9} 8 parts: {len(lines):,} lines, {len(broken)} of them broken {broken[:4]}")

small = b"A,1\\nBB,22\\n\\nCCC,333\\nno new line at the end"
right = small.splitlines()
tried = wrong = 0
for split in (careless, careful):
    wrong = 0
    for a in range(len(small) + 1):
        for b in range(a, len(small) + 1):
            got = [line for first, last in ((0, a), (a, b), (b, len(small))) for line in split(io.BytesIO(small), first, last)]
            wrong += got != right
    print(f"{split.__name__:<9} three parts, every pair of edges in a small file: {wrong} of {(len(small) + 1) * (len(small) + 2) // 2} wrong")`,
      B('قسّم عمر سنة إلى أشهر بـ `BETWEEN` من أول الشهر إلى أول الشهر التالي. طلبات أول كل شهر حُسبت مرتين. زادت المبيعات 3 في المئة، وفرح الجميع، حتى جاء المحاسب.', 'Omar cut a year into months with `BETWEEN`, from the first of a month to the first of the next one. The orders of each first day were counted twice. The sales were 3 percent higher, and everybody was happy, until the accountant came.'), { run: 1 }),
    L(B('المعالج، أم القرص، أم الجار؟', 'Processor, disk or neighbour?'),
      B('قال سامي: «الاستيراد بطيء، نحتاج إلى خادم أقوى». اشتروا خادماً معالجه أسرع مرتين. كان الاستيراد 62 ثانية، وصار 61.\n\nقبل أي إصلاح، اعرف **من المكان الضيق**. ولبرنامج واحد يكفي ما تعرفه من الأسبوع 27: ساعة الحائط `perf_counter`، وساعة المعالج `process_time`. اقسم الثانية على الأولى:\n\n| النسبة | يعني | وماذا يساعد |\n|---|---|---|\n| قريب من 100% | المعالج يعمل طول الوقت | profiler، وبنية أخرى، وعمليات (processes) |\n| قريب من 0% | **ينتظر** أحداً | اعرف من: القرص، أم جار؟ |\n| بينهما | عمل وانتظار بالدور | أصلح الأكبر أولاً، ثم قِس من جديد |\n\nوإذا كان ينتظر، فاحسب: كم سؤالاً إلى قاعدة البيانات أو الـ API، وكم يأخذ السؤال الواحد؟ 400 سؤال × 0.15 ثانية = 60 ثانية. وجدته، بلا أي أداة. وإذا لم يكن الجار، فاقسم ما قُرئ على سرعة القرص.\n\n**وإذا لم يكن أحداً من الثلاثة؟** السطر الأخير في المثال: 30 ثانية، ولا أحد مشغول. ينتظر إذن شيئاً لم تقسه: قفلاً، أو `sleep` في إعادة محاولة، أو دوراً في طابور. `py-spy dump` من اليوم الثاني يقول أين.\n\n**وانظر إلى الجهاز كله أيضاً.** ربما برنامجك بريء، وغيره يأخذ كل شيء: Task Manager في Windows، و`top` في Linux، و`docker stats` للحاويات. المورد الذي يعمل طول الوقت نقول عنه **مشبع** (saturated). وعندها يقف الجميع أمامه في طابور، ويكبر الطابور أسرع مما تتوقع: عند 90% ينتظر الطلب نحو تسعة أضعاف زمن العمل نفسه، في أبسط نموذج.\n\n**والمثال يجيب عن سؤال هدى قبل أن تدفع:** ماذا لو كان المعالج أسرع مرتين؟ في واحد من أربعة برامج فقط كان المال سيفيد.',
        'Sami said: “The import is slow, we need a stronger server.” They bought one with a processor that is twice as fast. The import had taken 62 seconds, and now it took 61.\n\nBefore you repair anything, find out **who is the narrow place**. For a single program the two clocks of week 27 are enough: the clock on the wall, `perf_counter`, and the clock of the processor, `process_time`. Divide the second by the first:\n\n| The share | It means | What helps |\n|---|---|---|\n| close to 100% | the processor works all the time | a profiler, another structure, processes |\n| close to 0% | it **waits** for somebody | find out for whom: the disk, or a neighbour? |\n| in between | work and waiting take turns | repair the larger one first, and then measure anew |\n\nIf it waits, calculate: how many questions go to the database or the API, and how long does one take? 400 questions × 0.15 seconds = 60 seconds. You have found it, without any tool. If it is not the neighbour, divide what was read by the speed of the disk.\n\n**And if it is none of the three?** The last line of the example: 30 seconds, and nobody is busy. So it waits for something that you have not measured: a lock, a `sleep` in a new try, or its turn in a queue. `py-spy dump` from day 2 says where.\n\n**Look at the whole computer, too.** Perhaps your program is innocent, and another one takes everything: the Task Manager on Windows, `top` on Linux, and `docker stats` for containers. A resource that works all the time is called **saturated**. Then everybody stands in a queue before it, and the queue grows faster than you expect: at 90% a request waits for about nine times as long as the work itself takes, in the simplest model.\n\n**And the example answers the question of Huda before the money is paid:** what if the processor were twice as fast? Only in one of four programs would the money have helped.'),
      `# What we wrote down on a computer with six cores: seconds by the clock, seconds of the processor, and the time of one look at the neighbour.
RUNS = {
    "invoices.py": {"wall": 41.0, "cpu": 40.2, "read_mb": 12, "calls": 0, "a_call": 0.0},
    "prices.py": {"wall": 62.0, "cpu": 1.9, "read_mb": 1, "calls": 400, "a_call": 0.15},
    "archive.py": {"wall": 55.0, "cpu": 6.1, "read_mb": 7_800, "calls": 0, "a_call": 0.0},
    "report.py": {"wall": 30.0, "cpu": 2.0, "read_mb": 3, "calls": 2, "a_call": 0.04},
}
DISK = 150                                                                     # MB a second: what this disk gives when nobody else uses it


def narrow(run):
    shares = {"processor": run["cpu"] / run["wall"], "neighbour": run["calls"] * run["a_call"] / run["wall"], "disk": run["read_mb"] / DISK / run["wall"]}
    name = max(shares, key=shares.get)
    return (name if shares[name] >= 0.5 else "nobody of the three"), shares


ADVICE = {"processor": "profile it. More threads do not help here", "neighbour": "ask less often, or many at once", "disk": "read less: fewer columns, an index, parquet",
          "nobody of the three": "it waits for something you have not measured: a lock, a sleep, a queue"}
print(f"{'':<13}{'clock':>6}{'processor':>11}{'neighbour':>11}{'disk':>6}   so it is")
for file, run in RUNS.items():
    name, shares = narrow(run)
    print(f"{file:<13}{run['wall']:>4.0f} s{shares['processor']:>11.0%}{shares['neighbour']:>11.0%}{shares['disk']:>6.0%}   {name}: {ADVICE[name]}")

print("\\nand if the processor were twice as fast?")
for file, run in RUNS.items():
    print(f"{file:<13}{run['wall']:>4.0f} s -> {run['wall'] - run['cpu'] / 2:>4.0f} s")`,
      B('جعل عمر الأسئلة الأربعمئة تسير معاً، بخمسين خيطاً. صار الاستيراد 4 ثوانٍ على جهازه. وفي العمل صار أبطأ من قبل: قاعدة البيانات كانت مشبعة أصلاً، والآن يقف خمسون في الطابور ومعهم كل الموظفين.', 'Omar let the four hundred questions run together, with fifty threads. On his computer the import took 4 seconds. At work it was slower than before: the database had already been saturated, and now fifty more stood in the queue, together with all the people of the shop.'), { run: 1 }),
    L(B('التشغيل الثاني يكذب', 'The second run lies'),
      B('قال عمر: «أصلحته! كان أربع ثوانٍ، والآن ثلث ثانية». لم يكن قد غيّر شيئاً مهماً. لقد **شغّله مرة ثانية**.\n\nالنظام يحتفظ بما قرأه من القرص في الذاكرة الفارغة. فالقراءة الثانية لا تصل إلى القرص أبداً. قسنا على جهازنا: 4 كيلوبايت من مكان عشوائي في ملف تأخذ 103 ميكروثانية من القرص، و9 من الذاكرة. وقواعد البيانات تفعل الشيء نفسه في ذاكرتها أيضاً.\n\n| | أول مرة (cold) | بعدها (warm) |\n|---|---|---|\n| متى يحدث عندك | مرة واحدة، صباحاً | كلما جرّبت |\n| متى يحدث عند هدى | **كل صباح**، بعد النسخ الاحتياطي | نادراً |\n\nفاكتب مع كل رقم أي الاثنين هو. وإذا قارنت القديم بالجديد، فشغّل كلاً منهما مرتين، بالدور: قديم، جديد، قديم، جديد. وإلا ربح من جاء ثانياً.\n\nوبصدق: لم نجد هذا الفرق في كل قراءة. الملف نفسه من أوله إلى آخره أخذ 0.17 ثانية في الحالتين، فقرص SSD سريع في القراءة بالترتيب. الثمن في القفز من مكان إلى مكان، وهذا ما يفعله الفهرس.\n\n**والحافة.** انظر إلى المثال: حتى 50,000 صفحة كان التشغيل الثاني كله من الذاكرة. وعند 51,000، أي 2 في المئة أكثر، **لا شيء** منها. لماذا؟ لأن الذاكرة ترمي الأقدم استعمالاً (eviction). وحين تمر بالترتيب، يكون الأقدم هو بالضبط ما ستطلبه بعد قليل.\n\nالأنظمة الحقيقية أذكى قليلاً، فالحافة عندها منحدر. لكنها هناك. لهذا نسمع: «كان سريعاً حتى يوم الخميس، ولم يغيّر أحد شيئاً». تغيرت البيانات: كبرت حتى لم تعد تدخل.\n\n**والسؤال الذي يبقى صحيحاً في الحالتين:** كم صفحة يحتاج إليها هذا العمل؟ ليس كم ثانية. فهرس يجعل 40,000 صفحة 40 يفيد بارداً ودافئاً. لهذا نعدّ غداً، ولا نقيس فقط.',
        'Omar said: “I have repaired it! It took four seconds, and now a third of a second.” Nothing that matters had been changed. It had been **run a second time**.\n\nThe system keeps what it has read from the disk in the memory that is free. So the second reading never gets to the disk. We have measured it on our computer: 4 kilobytes from a random place in a file take 103 microseconds from the disk, and 9 from the memory. Databases do the same once more in a memory of their own.\n\n| | The first time (cold) | After that (warm) |\n|---|---|---|\n| when you have it | once, in the morning | whenever you try something |\n| when Huda has it | **each morning**, after the backup | seldom |\n\nSo write next to each number which of the two it is. And when you compare the old one with the new one, run both of them twice, in turns: old, new, old, new. Otherwise the winner is the one that came second.\n\nAnd to be honest: we did not find this difference in each kind of reading. The same file from its beginning to its end took 0.17 seconds both times, as an SSD is fast when it reads in order. What costs is the jump from place to place, and this is what an index does.\n\n**And there is a cliff.** Look at the example: up to 50,000 pages the second run came from the memory completely. With 51,000, which is 2 percent more, **nothing** of it did. Why? The memory throws out what was not used for the longest time (eviction). And when you walk in order, this is exactly what you will ask for next.\n\nReal systems are a little smarter, so with them the cliff is a slope. But it is there. This is why we hear: “It was fast until Thursday, and nobody has changed anything.” The data has changed: it grew until it did not fit any more.\n\n**And the question that stays right both times:** how many pages does this work need? Not how many seconds. An index that makes 40 out of 40,000 pages helps when it is cold and when it is warm. So tomorrow we count, and do not only measure.'),
      `from collections import OrderedDict


class Memory:
    """What the system keeps of the disk: so many pages, and the one that was not used for the longest time has to go."""

    def __init__(self, places):
        self.places, self.pages, self.from_disk, self.from_memory = places, OrderedDict(), 0, 0

    def read(self, page):
        if page in self.pages:
            self.pages.move_to_end(page)
            self.from_memory += 1
            return
        self.from_disk += 1
        self.pages[page] = True
        if len(self.pages) > self.places:
            self.pages.popitem(last=False)


DISK, MEMORY = 103, 9                                                          # microseconds for 4 kB from anywhere in a file: measured on our computer


def report(memory, pages):
    memory.from_disk = memory.from_memory = 0
    for page in range(pages):
        memory.read(page)
    return (memory.from_disk * DISK + memory.from_memory * MEMORY) / 1e6


print("places for 50,000 pages in the memory\\n")
print(f"{'pages of the report':>20}{'first run':>11}{'second run':>12}{'out of memory':>15}")
for pages in (10_000, 40_000, 50_000, 51_000, 60_000):
    memory = Memory(50_000)
    first, second = report(memory, pages), report(memory, pages)
    print(f"{pages:>20,}{first:>9.2f} s{second:>10.2f} s{memory.from_memory / pages:>15.0%}")

memory = Memory(50_000)
report(memory, 40_000)
report(memory, 40_000)
fast = report(memory, 40_000)
for page in range(1_000_000, 1_045_000):                                       # at night the backup reads everything
    memory.read(page)
print(f"\\non your desk, the third run: {fast:.2f} s. In the morning, after the backup: {report(memory, 40_000):.2f} s")`,
      B('قارن سامي استعلامين: القديم أولاً ثم الجديد. ربح الجديد بعشرة أضعاف، ونُشر. وفي الصباح كان أبطأ من القديم: كان قد قرأ في التجربة ما جاء به القديم إلى الذاكرة.', 'Sami compared two queries: first the old one and then the new one. The new one won by ten times, and went live. In the morning it was slower than the old one: in the trial it had read what the old one had brought into the memory.'), { run: 1 })
  ],
  practice: [
    P('احسب على ورقة: كم يزن أكبر جدول عندك في بايثون، كقواميس وكأعمدة؟', 'Work out on paper: what does your largest table weigh in Python, as dictionaries and as columns?', 'عدد الصفوف × (نحو 100 بايت لكل رقم في قاموس، أو 8 لكل رقم في عمود). ثم قِس ألف صف بطريقة `d1.py`، وقارن.', 'The number of rows × (about 100 bytes for each number in a dictionary, or 8 for each number in a column). Then weigh a thousand rows in the way of `d1.py`, and compare.'),
    P('في المثال الثاني ضع `@lru_cache(maxsize=500)` بدل القاموس، وشغّله.', 'In the second example put `@lru_cache(maxsize=500)` in place of the dictionary, and run it.', 'بعد الساعة الأولى لا تكبر الذاكرة. ثم اسأل `answer.cache_info()`: كم `hits`؟ صفر. فاحذفه كله.', 'After the first hour the memory does not grow. Then ask `answer.cache_info()`: how many `hits`? None. So delete all of it.'),
    P('ابحث في مشروعك عن كل قاموس أو قائمة على مستوى الملف، وعن كل `cache` بلا حدّ.', 'Search your project for each dictionary or list at the level of a file, and for each `cache` without a limit.', 'اكتب بجانب كل واحد: متى يُرمى ما فيه؟ إذا لم تجد جواباً، فقد وجدت الجمعة القادمة.', 'Write next to each one: when is its content thrown away? If you have no answer, you have found your next Friday.'),
    P('في المثال الثالث احذف `- 1` من `careful`، وشغّله.', 'Take the `- 1` out of `careful` in the third example, and run it.', 'الأجزاء الثمانية قد تبدو سليمة. والملف الصغير مع كل الحدود يكشف الخطأ فوراً. لهذا نختبر الحدود، لا الحجم.', 'The eight parts may look fine. The small file with all the edges shows the mistake at once. This is why we test the edges, and not the size.'),
    P('ضع `with busy("…"):` من القوالب حول أبطأ برنامج عندك.', 'Put `with busy("…"):` from the templates around your slowest program.', 'نسبة واحدة تقول إن كنت تحتاج إلى profiler أم إلى عدّ الأسئلة. هل كنت ستشتري معالجاً؟', 'One share says whether you need a profiler, or have to count the questions. Would you have bought a processor?'),
    P('أعد تشغيل الجهاز، وقِس تقريرك مرتين متتاليتين.', 'Start the computer anew, and measure your report twice in a row.', 'اكتب الرقمين: cold وwarm. الأول هو ما تراه هدى كل صباح.', 'Write both numbers down: cold and warm. The first one is what Huda sees each morning.')
  ],
  drills: [
    D(B('اكتب `part(text, first, last)`. `text` بايتات. أعطِ قائمة الأسطر (بلا `\\n`) التي **تبدأ** من `first` إلى ما قبل `last`، كل منها كاملاً حتى لو انتهى بعد `last`. الأسطر الفارغة تُعد، ولا سطر بعد آخر `\\n` إذا انتهى النص به.', 'Write `part(text, first, last)`. `text` is bytes. Give the list of the lines (without `\\n`) that **begin** from `first` up to just before `last`, each of them complete, even if it ends after `last`. Empty lines count, and there is no line after the last `\\n` if the text ends with it.'),
      `def part(text, first, last):
    ...`,
      { test: `text = b"A,1\\nBB,22\\n\\nCCC,333"
assert part(text, 0, len(text)) == [b"A,1", b"BB,22", b"", b"CCC,333"]
assert part(text, 0, 4) == [b"A,1"] and part(text, 0, 5) == [b"A,1", b"BB,22"], "BB begins at 4"
assert part(text, 4, 5) == [b"BB,22"] and part(text, 5, 10) == [] and part(text, 2, 2) == []
for text in (text, text + b"\\n", b"", b"\\n\\n", b"abc"):
    for a in range(len(text) + 1):
        for b in range(a, len(text) + 1):
            assert part(text, 0, a) + part(text, a, b) + part(text, b, len(text)) == text.splitlines(), (text, a, b)` },
      [B('يبدأ سطر عند `at` إذا كان `at == 0` أو `text[at - 1] == 10` (رقم `\\n`). بعد آخر البايتات لا يبدأ شيء.', 'A line begins at `at` if `at == 0`, or if `text[at - 1] == 10` (the number of `\\n`). Nothing begins behind the last byte.'), B('`text.find(b"\\n", at)` تعطي نهايته، أو `-1` إذا لم توجد: عندها خذ حتى آخر النص.', '`text.find(b"\\n", at)` gives its end, or `-1` if there is none: then take all up to the end of the text.')],
      `def part(text, first, last):
    lines = []
    for at in range(first, min(last, len(text))):
        if at == 0 or text[at - 1] == 10:
            end = text.find(b"\\n", at)
            lines.append(text[at:] if end == -1 else text[at:end])
    return lines`),
    D(B('اكتب المولّد `day_totals(rows)`. `rows` تيار من `(day, amount)` مرتب باليوم، وقد لا ينتهي أبداً. أعطِ `(day, total)` **حالما ينتهي** اليوم، أي عند أول صف من يوم آخر. واليوم الأخير عند نهاية التيار. لا تحتفظ بالصفوف.', 'Write the generator `day_totals(rows)`. `rows` is a stream of `(day, amount)` in the order of the days, and it may never end. Give `(day, total)` **as soon as** a day is over, which is at the first row of another day. The last day comes at the end of the stream. Do not keep the rows.'),
      `def day_totals(rows):
    ...`,
      { test: `from itertools import count, islice
assert list(day_totals([(1, 5), (1, 7), (2, 1), (4, 3), (4, 3)])) == [(1, 12), (2, 1), (4, 6)]
assert list(day_totals([])) == [] and list(day_totals([(9, 0)])) == [(9, 0)]
read = []
def endless():
    for i in count():
        read.append(i)
        yield i // 100, 1
days = day_totals(endless())
assert next(days) == (0, 100) and len(read) == 101, "read only as far as you need"
assert list(islice(days, 3)) == [(1, 100), (2, 100), (3, 100)] and len(read) == 401
class Amount(int):
    alive = most = 0
    def __init__(self, *_):
        Amount.alive += 1
        Amount.most = max(Amount.most, Amount.alive)
    def __del__(self):
        Amount.alive -= 1
assert list(day_totals((0, Amount(1)) for _ in range(500))) == [(0, 500)] and Amount.most < 6, "the rows are kept"` },
      [B('متغيران يكفيان: اليوم الحالي ومجموعه. `yield` عند تغير اليوم.', 'Two variables are enough: the day that we are in, and its total. `yield` when the day changes.'), B('قد يكون اليوم 0، فلا تسأل `if day:`. استعمل `None` للبداية، و`is not None`.', 'A day may be 0, so do not ask `if day:`. Use `None` for the beginning, and `is not None`.')],
      `def day_totals(rows):
    current, total = None, 0
    for day, amount in rows:
        if day != current and current is not None:
            yield current, total
            total = 0
        current = day
        total += amount
    if current is not None:
        yield current, total`),
    D(B('اكتب `leaks(rounds, least=1000)`. `rounds` قائمة قواميس من مكان في الكود إلى البايتات التي ما زالت محفوظة بعد كل جولة. المكان الذي ليس في القاموس له صفر. أعطِ قائمة `(place, a_round)` للأماكن التي كبرت في **كل** خطوة بعد الجولة الأولى بـ `least` بايت على الأقل، و`a_round` متوسط الزيادة في الجولة (`//`). الأكبر أولاً، ثم بالاسم. الخطوة الأولى، من الجولة 1 إلى 2، لا تُحسب: هي التسخين. أقل من ثلاث جولات: قائمة فارغة.', 'Write `leaks(rounds, least=1000)`. `rounds` is a list of dictionaries from a place in the code to the bytes that are still kept after each round. A place that is not in a dictionary has zero. Give a list of `(place, a_round)` for the places that grew by at least `least` bytes in **each** step after the first one, where `a_round` is the average growth for a round (`//`). The largest first, and then by name. The first step, from round 1 to round 2, does not count: it is the warming up. Fewer than three rounds: an empty list.'),
      `def leaks(rounds, least=1000):
    ...`,
      { test: `rounds = [{"cache": 10, "imports": 0, "page": 500}, {"cache": 5_000, "imports": 90_000, "page": 9_000}, {"cache": 10_000, "imports": 90_000, "page": 400}, {"cache": 16_001, "imports": 90_200, "page": 9_000}]
assert leaks(rounds) == [("cache", 5_500)]
assert leaks(rounds[:3]) == [("cache", 5_000)] and leaks(rounds[:2]) == [] and leaks([]) == []
assert leaks([{}, {}, {"b": 2000, "a": 2000, "c": 999}]) == [("a", 2000), ("b", 2000)]
assert leaks([{}, {}, {"c": 999}], least=999) == [("c", 999)]
assert leaks([{}, {"x": 9000}, {"x": 10_500}, {}]) == [], "it was thrown away in the end" ` },
      [B('`warm = rounds[1:]`، ثم أزواج متتالية: `zip(warm, warm[1:])`.', '`warm = rounds[1:]`, and then pairs of neighbours: `zip(warm, warm[1:])`.'), B('الأماكن كلها: `set().union(*rounds)`. والمتوسط: الأخير ناقص الأول، مقسوماً على `len(warm) - 1`.', 'All places: `set().union(*rounds)`. The average: the last one minus the first one, divided by `len(warm) - 1`.')],
      `def leaks(rounds, least=1000):
    warm = rounds[1:]
    if len(warm) < 2:
        return []
    found = []
    for place in set().union(*warm):
        sizes = [round_.get(place, 0) for round_ in warm]
        if all(b - a >= least for a, b in zip(sizes, sizes[1:])):
            found.append((place, (sizes[-1] - sizes[0]) // (len(warm) - 1)))
    return sorted(found, key=lambda row: (-row[1], row[0]))`),
    D(B('اكتب `worth(parts, offers)`. `parts` قاموس بالثواني، مثل `{"processor": 2, "neighbour": 58}`، والمجموع هو زمن البرنامج كله. و`offers` قاموس من اسم العرض إلى `(part, times_as_fast)`. أعطِ قائمة `(offer, seconds_after)` من الأسرع إلى الأبطأ ثم بالاسم، والثواني بمنزلة واحدة. احذف العروض التي توفر أقل من عُشر الزمن كله، والعرض الذي جزؤه ليس في `parts`.', 'Write `worth(parts, offers)`. `parts` is a dictionary with seconds, such as `{"processor": 2, "neighbour": 58}`, and their sum is the time of the whole program. `offers` is a dictionary from the name of an offer to `(part, times_as_fast)`. Give a list of `(offer, seconds_after)`, from the fastest to the slowest and then by name, with the seconds rounded to one place. Leave out offers that save less than a tenth of the whole time, and an offer whose part is not in `parts`.'),
      `def worth(parts, offers):
    ...`,
      { test: `parts = {"processor": 2, "neighbour": 58, "disk": 0}
offers = {"new computer": ("processor", 2), "ask in batches": ("neighbour", 20), "faster line": ("neighbour", 1.5), "new disk": ("disk", 100), "more memory": ("swap", 9)}
assert worth(parts, offers) == [("ask in batches", 4.9), ("faster line", 40.7)]
assert worth({"processor": 40, "disk": 10}, offers) == [("new computer", 30.0), ("new disk", 40.1)]
assert worth({"processor": 20, "disk": 80}, {"b": ("processor", 2), "a": ("processor", 2)}) == [("a", 90.0), ("b", 90.0)], "exactly a tenth is enough"
assert worth({}, offers) == []` },
      [B('ما يوفره العرض: `parts[part] - parts[part] / times`.', 'What an offer saves: `parts[part] - parts[part] / times`.'), B('رتّب بالثواني قبل التقريب، ثم بالاسم. والمجموع `sum(parts.values())` لا يتغير بين العروض.', 'Sort by the seconds before you round them, and then by name. The total `sum(parts.values())` is the same for all offers.')],
      `def worth(parts, offers):
    whole, found = sum(parts.values()), []
    for offer, (part, times) in offers.items():
        if part not in parts:
            continue
        saved = parts[part] - parts[part] / times
        if saved * 10 >= whole:
            found.append((whole - saved, offer))
    return [(offer, round(after, 1)) for after, offer in sorted(found)]`),
    D(B('اكتب `runs(places, pages, times)`. ذاكرة فيها مكان لـ `places` صفحات، وترمي ما لم يُستعمل منذ أطول وقت. اقرأ الصفحات في القائمة `pages` بالترتيب، و`times` مرات متتالية. أعطِ قائمة بعدد الصفحات التي جاءت من القرص في كل مرة.', 'Write `runs(places, pages, times)`. A memory has room for `places` pages, and throws out what was not used for the longest time. Read the pages in the list `pages` in order, `times` times in a row. Give a list with the number of pages that came from the disk each time.'),
      `def runs(places, pages, times):
    ...`,
      { test: `assert runs(5, [1, 2, 3, 4, 5], 3) == [5, 0, 0]
assert runs(5, [1, 2, 3, 4, 5, 6], 3) == [6, 6, 6], "one page too many, and nothing is left"
assert runs(2, [1, 2, 1, 3, 1], 2) == [3, 2], "1 is used again and again, so it stays"
assert runs(0, [7, 7], 2) == [2, 2] and runs(3, [], 2) == [0, 0]
assert runs(50, [n % 10 for n in range(1000)], 2) == [10, 0]` },
      [B('القاموس يحفظ الترتيب: عند الاستعمال احذف الصفحة وأضفها من جديد، فتصير الأخيرة.', 'A dictionary keeps the order: at each use take the page out and put it in again, and it is the last one.'), B('الأقدم هو `next(iter(memory))`. ارمِ بعد الإضافة إذا كان `len(memory) > places`.', 'The oldest one is `next(iter(memory))`. Throw out after you have put in, if `len(memory) > places`.')],
      `def runs(places, pages, times):
    memory, found = {}, []
    for _ in range(times):
        disk = 0
        for page in pages:
            if page in memory:
                del memory[page]
            else:
                disk += 1
            memory[page] = True
            if len(memory) > places:
                del memory[next(iter(memory))]
        found.append(disk)
    return found`)
  ],
  code: [
    C(B('`busy.py`: من كان المكان الضيق؟', '`busy.py`: who was the narrow place?'), `# busy.py: with busy("prices"): ...   Who was the narrow place, the processor or somebody we wait for?
import sys
import time
import tracemalloc
from contextlib import contextmanager


@contextmanager
def busy(name, memory=False, out=sys.stderr):
    """Counts this program only, with all its threads. Other processes that it starts are not in it."""
    if memory:                                                                 # makes the program slower: do not trust the seconds then
        tracemalloc.start()
    wall, cpu = time.perf_counter(), time.process_time()
    try:
        yield
    finally:
        wall, cpu = time.perf_counter() - wall, time.process_time() - cpu
        said = f"{name}: {wall:.2f} s by the clock, {cpu:.2f} s of the processor ({cpu / max(wall, 1e-9):.0%})"
        if memory:
            said += f", peak {tracemalloc.get_traced_memory()[1] / 1e6:.1f} MB"
            tracemalloc.stop()
        print(said, file=out)


if __name__ == "__main__":
    with busy("waiting"):
        time.sleep(0.5)
    with busy("counting"):
        sum(i * i for i in range(5_000_000))
    with busy("a big list", memory=True):
        [str(i) for i in range(200_000)]`, { show: 1 }),
    C(B('`parts.py`: ملف كبير، وعمليات كثيرة، ولا سطر مكسور', '`parts.py`: a large file, several processes, and no broken line'), `# parts.py: one large file, several processes, and no line lost or cut.   python parts.py orders.csv
import os
import sys
from collections import Counter
from concurrent.futures import ProcessPoolExecutor


def ranges(size, parts):
    edges = [size * i // parts for i in range(parts + 1)]
    return list(zip(edges, edges[1:]))


def lines(file, first, last):
    """The lines that begin in this part. Only for files in which a line is a row: no line breaks inside of quotes."""
    file.seek(max(first - 1, 0))
    if first:
        file.readline()
    while file.tell() < last and (line := file.readline()):
        yield line


def count(path, first, last):
    found = Counter()
    with open(path, "rb") as file:
        for line in lines(file, first, last):
            number, comma, amount = line.partition(b",")
            if comma:
                found[number[:1].decode()] += 1                                # your own work stands here
    return found


def whole(path, workers=None):
    workers = workers or os.process_cpu_count() or 1
    parts = [(path, *part) for part in ranges(os.path.getsize(path), workers)]
    with ProcessPoolExecutor(workers) as pool:
        return sum(pool.map(count, *zip(*parts)), Counter())


if __name__ == "__main__":
    print(whole(sys.argv[1]))`, { show: 1 }),
    C(B('`test_parts.py`: كل الحدود، وبرنامج لا يكبر (`uv add --dev pytest`)', '`test_parts.py`: every edge, and a program that does not grow (`uv add --dev pytest`)'), `# test_parts.py: the edges, and a program that must not grow
import gc
import io
import tracemalloc
from collections import Counter

import pytest
from parts import count, lines, ranges, whole

FILES = [b"", b"\\n", b"A,1", b"A,1\\n", b"A,1\\nBB,22\\n\\nCCC,333\\nno new line at the end", b"A,1\\r\\nB,2\\r\\n", "قهوة,1\\nهيل,2\\n".encode()]


@pytest.mark.parametrize("text", FILES)
def test_every_edge_in_a_small_file(text):
    for a in range(len(text) + 1):
        for b in range(a, len(text) + 1):
            got = [line for first, last in ((0, a), (a, b), (b, len(text))) for line in lines(io.BytesIO(text), first, last)]
            assert got == text.splitlines(keepends=True), (a, b)


@pytest.mark.parametrize("size, parts", [(0, 4), (3, 4), (10, 3), (1_000_003, 7)])
def test_ranges_leave_no_hole(size, parts):
    found = ranges(size, parts)
    assert found[0][0] == 0 and found[-1][1] == size and all(one[1] == two[0] for one, two in zip(found, found[1:]))


def test_many_processes_find_the_same_as_one(tmp_path):
    path = tmp_path / "orders.csv"
    path.write_text("".join(f"{'ABC'[i % 3]}-{i},{i}\\n" for i in range(5000)), "utf-8", newline="\\n")
    assert whole(path, 3) == count(path, 0, path.stat().st_size) == Counter(A=1667, B=1667, C=1666)


def grows(work, times=200):
    """How many bytes stay behind for each call, once everything is warm."""
    for _ in range(times):
        work()
    tracemalloc.start()
    try:
        gc.collect()
        start = tracemalloc.get_traced_memory()[0]
        for _ in range(times):
            work()
        gc.collect()
        return (tracemalloc.get_traced_memory()[0] - start) / times
    finally:
        tracemalloc.stop()


def test_it_does_not_grow(tmp_path):
    path = tmp_path / "orders.csv"
    path.write_text("A-1,5\\n" * 50, "utf-8")
    assert grows(lambda: count(path, 0, 300)) < 50
    kept = []
    assert grows(lambda: kept.append(bytes(1000))) > 900                       # and the test itself can see a leak`, { show: 1 })
  ],
  words: [
    W('footprint', 'كم يأخذ البرنامج من الذاكرة', 'how much memory a program takes', 'Columns have a small memory footprint.'),
    W('memory leak', 'ذاكرة تكبر لأن أحداً ما زال يمسك ما فيها', 'memory that grows because somebody still holds what is in it', 'The server had a memory leak in the cache.'),
    W('boundary', 'الحد بين جزأين', 'the edge between two parts', 'Test what happens at the boundary.'),
    W('saturated', 'مشغول طول الوقت، فيقف الباقون في طابور', 'busy all the time, so that the others stand in a queue', 'The database is saturated at noon.'),
    W('warm-up', 'تشغيل أول لا نحسب وقته', 'a first run whose time we do not count', 'After the warm-up we measured five runs.'),
    W('eviction', 'إخراج شيء من الذاكرة ليدخل غيره', 'putting something out of the memory to make room', 'Eviction began when the table grew.')
  ],
  read: [
    R('tracemalloc: Trace memory allocations', 'https://docs.python.org/3/library/tracemalloc.html', 'اقرأ الأمثلة في الأول: «Display the top 10»، ثم «Compute differences».', 'Read the examples at the beginning: “Display the top 10”, and then “Compute differences”.'),
    R('The USE Method (Brendan Gregg)', 'https://www.brendangregg.com/usemethod.html', 'ثلاثة أسئلة لكل مورد في الجهاز: كم هو مشغول، وهل أمامه طابور، وهل فيه أخطاء.', 'Three questions for each resource of a computer: how busy is it, is there a queue before it, and does it have errors?')
  ],
  challenge: B('اكتب لأبطأ برنامج عندك «بطاقة» من ستة أسطر: ساعة الحائط بارداً ودافئاً، ونسبة المعالج، وعدد الأسئلة إلى الجار وزمن السؤال الواحد، وما قُرئ من القرص، وأعلى ذاكرة، ووزن صف واحد. ثم اكتب تحتها جملة واحدة: «المكان الضيق هو …، وأول إصلاح هو …». والآن الجزء الصعب: اكتب أيضاً ما **لن** تفعله، ولماذا لن يفيد، بالأرقام. احتفظ بالبطاقة بجانب البرنامج، وأعدها كل ثلاثة أشهر: البيانات تكبر، والمكان الضيق ينتقل.',
        'Write a “card” of six lines for your slowest program: the clock on the wall, cold and warm, the share of the processor, the number of questions to the neighbour and the time of a single one, what was read from the disk, the highest memory, and the weight of one row. Then write one sentence below it: “The narrow place is …, and the first repair is …”. And now the hard part: also write down what you will **not** do, and why it would not help, with numbers. Keep the card next to the program, and make it anew every three months: data grows, and the narrow place moves.'),
  quiz: [
    T(B('قُطع الملف بعد 11 بايتاً. اكتب ما يراه الجزء الأول في آخر سطر له.\n\n```python\ntext = b"A-1,10\\nA-2,25\\nA-3,7\\n"\nfirst = text[:11]\nprint(first.splitlines()[-1].decode())\n```', 'The file was cut after 11 bytes. Write what the first part sees in its last line.\n\n```python\ntext = b"A-1,10\\nA-2,25\\nA-3,7\\n"\nfirst = text[:11]\nprint(first.splitlines()[-1].decode())\n```'), ['A-2,'], B('الرقم بقي عند الجزء التالي، ولا خطأ في أي مكان. القاعدة: السطر لمن بدأ عنده، وهو يكمله.', 'The amount stayed with the next part, and there is no error anywhere. The rule: a line belongs to the part in which it begins, and this part finishes it.'), {}, `text = b"A-1,10\\nA-2,25\\nA-3,7\\n"
first = text[:11]
print(first.splitlines()[-1].decode())`),
    Q(B('في `careful` نرجع بايتاً واحداً قبل أن نتخطى. ماذا يحدث بدونه؟', '`careful` goes one byte back before it skips. What happens without that?'), [
      B('يضيع سطر إذا وقع الحد على بدايته بالضبط', 'a line is lost if the edge is exactly at its beginning'),
      B('تُقرأ كل الأسطر التي عند الحدود مرتين', 'all lines at the edges are read twice'),
      B('يقف الجزء الأول قبل أن يكمل سطره الأخير', 'the first part stops before it has finished its last line'),
      B('تفشل القراءة بخطأ عند أول حرف عربي', 'the reading fails with an error at the first Arabic letter')
    ], B('الجزء يتخطى سطراً سليماً، والذي قبله لا يأخذه لأنه لم يبدأ عنده. يحدث هذا نادراً، لهذا نجرب كل الحدود في ملف صغير.', 'The part skips a good line, and the one before does not take it, as it did not begin there. This is rare, so we try all the edges in a small file.')),
    Q(B('ماذا يعني تسرّب الذاكرة في بايثون؟', 'What does a memory leak mean in Python?'), [
      B('هناك من ما زال يمسك ما لا نحتاج إليه', 'somebody still holds what we do not need'),
      B('نسي أحد أن يكتب `del` بعد كل دالة', 'somebody forgot to write `del` after each function'),
      B('في الجهاز ذاكرة قديمة يجب تبديلها', 'the computer has old memory that has to be changed'),
      B('القرص امتلأ بملفات السجل', 'the disk is full of log files')
    ], B('ما لا يمسكه أحد يُرمى وحده. فابحث عن القاموس أو القائمة أو الـ cache التي بلا حدّ.', 'What nobody holds is thrown away by itself. So look for the dictionary, the list or the cache without a limit.')),
    T(B('ثلاثة أسئلة مختلفة فقط. اكتب ما يطبعه الكود.\n\n```python\nkept = []\ndef answer(n):\n    kept.append(n)\n    return n * 2\nfor n in range(300):\n    answer(n % 3)\nprint(len(kept))\n```', 'There are only three different questions. Write what the code prints.\n\n```python\nkept = []\ndef answer(n):\n    kept.append(n)\n    return n * 2\nfor n in range(300):\n    answer(n % 3)\nprint(len(kept))\n```'), ['300'], B('القائمة تحفظ كل سؤال، لا كل سؤال **مختلف**. بعد شهر تصير ملايين. ومن يحفظ يجب أن يعرف متى يرمي.', 'The list keeps each question, and not each **different** one. After a month there are millions. Whoever keeps has to know when to throw away.'), {}, `kept = []
def answer(n):
    kept.append(n)
    return n * 2
for n in range(300):
    answer(n % 3)
print(len(kept))`),
    T(B('عمود من ألف رقم. اكتب ما يطبعه الكود، أي كم بايتاً تأخذ الأرقام.\n\n```python\nfrom array import array\ncolumn = array("q", range(1000))\nprint(len(column.tobytes()))\n```', 'A column of a thousand numbers. Write what the code prints, which is how many bytes the numbers take.\n\n```python\nfrom array import array\ncolumn = array("q", range(1000))\nprint(len(column.tobytes()))\n```'), ['8000', '8,000'], B('8 بايتات لكل رقم، بلا غلاف. والأرقام نفسها في قواميس تأخذ نحو عشرة أضعاف.', '8 bytes for each number, without any wrapping. In dictionaries the same numbers take about ten times as much.'), {}, `from array import array
column = array("q", range(1000))
print(len(column.tobytes()))`),
    Q(B('62 ثانية على الحائط، و1.9 ثانية من المعالج. ماذا تفعل أولاً؟', '62 seconds on the wall, and 1.9 seconds of the processor. What do you do first?'), [
      B('أعدّ الأسئلة إلى الجار، وزمن كل منها', 'count the questions to the neighbour, and the time of each'),
      B('أشغّل `cProfile` وأصلح أول دالة حسابية', 'run `cProfile` and repair the first function that calculates'),
      B('أشتري معالجاً أسرع، فالعمل ثقيل', 'buy a faster processor, as the work is heavy'),
      B('أقسم العمل على ست عمليات', 'divide the work between six processes')
    ], B('البرنامج ينتظر 97 في المئة من الوقت. فاسأل من ينتظر، وكم مرة.', 'The program waits for 97 percent of the time. So ask for whom it waits, and how often.')),
    Q(B('تقارن استعلاماً قديماً بجديد. كيف تشغّلهما؟', 'You compare an old query with a new one. How do you run them?'), [
      B('بالدور، مرتين لكل منهما، وأكتب cold وwarm', 'in turns, two times each, and I write down cold and warm'),
      B('القديم أولاً، ثم الجديد، مرة واحدة لكل منهما', 'the old one first, and then the new one, a single time each'),
      B('الجديد وحده، وأقارنه برقم من الشهر الماضي', 'only the new one, and I compare it with a number of last month'),
      B('الاثنين في اللحظة نفسها، في نافذتين', 'both of them at the same moment, in two windows')
    ], B('من يأتي ثانياً يجد ما قرأه الأول في الذاكرة. بالدور يرى كل منهما الحالتين.', 'The one that comes second finds in the memory what the first one has read. In turns each of them sees both.')),
    Q(B('كبر الجدول 2 في المئة، وصار التقرير أبطأ عشر مرات. ما التفسير الأقرب؟', 'The table grew by 2 percent, and the report became ten times slower. What is the most likely reason?'), [
      B('لم يعد كله يدخل في الذاكرة', 'it does not fit into the memory any more'),
      B('صار في الكود مربع جديد', 'there is a new square in the code'),
      B('القرص أقدم من الجدول', 'the disk is older than the table'),
      B('الفهرس يعمل بالعكس بعد حدّ معين', 'an index works the other way round after some limit')
    ], B('هذه هي الحافة: ما دام يدخل، فكل شيء من الذاكرة. ثم يُرمى كل شيء قبل أن يُطلب.', 'This is the cliff: as long as it fits, all comes from the memory. After that everything is thrown out before it is asked for.')),
    O(B('رتّب البحث عن ذاكرة تكبر.', 'Put the search for a memory that grows in order.'), [
      B('شغّل العمل قليلاً حتى يسخن', 'Let the work run a little, until it is warm'),
      B('خذ الصورة الأولى', 'Take the first photo'),
      B('كرر العمل نفسه ألف مرة', 'Do the same work a thousand times'),
      B('خذ الصورة الثانية وقارن بالسطر', 'Take the second photo, and compare by line'),
      B('اسأل: من ما زال يمسك هذا؟', 'Ask: who is still holding this?'),
      B('ضع له حداً، وأعد القياس', 'Give it a limit, and measure again')
    ], B('بدون التسخين تجد الاستيراد والاتصالات، وهي لا تكبر مرة ثانية.', 'Without the warming up you find imports and connections, which do not grow a second time.'))
  ]
};
