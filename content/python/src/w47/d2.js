// Python week 47, day 2 — numbers that never stop: counters that survive a restart, buckets in place of means, labels with few values, when a job ended well for the last time, and numbers about customers who have had the time to come back.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. metrics.py ran here with FastAPI 0.170.9 and prometheus-client 0.27.0 (errors, unknown pages, routers inside routers, odd methods), and two_looks.py read it from a running server; its reader was compared with the parser of prometheus-client. Prometheus itself did NOT run here. The advice about names, labels, jobs and the four signals was read in the documents of Prometheus and in Google's SRE book on the same day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أرقام لا تتوقف', 'Numbers that never stop'),
  goal: B('تعدّ دون أن تضيع شيئاً عند إعادة التشغيل، وتجمع أوقات عدة خوادم في جواب واحد صحيح، وتختار أسماء لا تملأ الذاكرة، وتعرف أن مهمة ليلية لم تأتِ، وتقيس هل عاد العميل.',
        'You count without losing anything when the program starts again, put the times of several servers into one right answer, choose labels that do not fill the memory, know that a job of the night did not come, and measure whether the customer came back.'),
  learn: [
    L(B('المتوسط لا يشتكي', 'A mean does not complain'),
      B('أضاف سامي خادماً ثانياً، وقرصه بطيء. متوسط الموقع 138 جزءاً من ألف من الثانية، والجميع سعيد. لكن سبعة من كل مئة عميل ينتظرون أكثر من نصف ثانية، وبعضهم ثانية ونصفاً، ثم يغلقون الصفحة.\n\nلذلك نسأل عن **p95**: الوقت الذي انتهى فيه 95 من كل مئة طلب. رأيته في الأسبوع 31. والآن عندك خادمان، فماذا تفعل بالرقمين؟\n\n```\nmean of all requests         138 ms   nobody complains about a mean\nquick: p95 128, slow: p95 1457\nmean of the two p95          792 ms   wrong: this is the p95 of nobody\np95 from all the times       654 ms   right, but you have to keep 10,000 numbers\np95 from added buckets       703 ms   nearly right, from 8 numbers: [2171, 7674, 8980, 9071, 9298, 9796, 9989, 10000]\n```\n\n**لا تأخذ متوسط رقمين من نوع p95. أبداً.** الخادم السريع خدم تسعة آلاف والبطيء ألفاً، والمتوسط يعاملهما كأنهما سواء.\n\n**والحل: سلال (buckets).** لا نحفظ كل وقت، بل نعدّ: كم طلباً انتهى في 50 أو أقل؟ وفي 100 أو أقل؟ وهكذا. ثمانية أعداد تكفي لعشرة آلاف طلب أو لعشرة ملايين. واسم هذا كله **histogram**.\n\n- **السلال تُجمع.** خادمان، أو عشرة، أو أربع وعشرون ساعة: اجمع الأعداد، ثم احسب p95 مرة واحدة.\n- **والجواب تقريبي.** نعرف السلة، ونخمّن المكان داخلها. 703 بدل 654.\n- **ضع حداً عند الرقم الذي وعدت به.** إن كان الوعد «أقل من 300» فضع سلة عند 300، فتعرف العدد بلا تخمين.\n\nوانتبه: وقت الطلب الذي **فشل** منفصل. الخطأ السريع يجعل الأرقام أجمل وهي أسوأ.',
        'Sami added a second server, and its disk is slow. The mean of the site is 138 milliseconds, and everybody is happy. But seven customers of a hundred wait for more than half a second, some of them for a second and a half, and then they close the page.\n\nSo we ask for the **p95**: the time in which 95 of a hundred requests were done. You saw it in week 31. And now you have two servers, so what do you do with the two numbers?\n\n```\nmean of all requests         138 ms   nobody complains about a mean\nquick: p95 128, slow: p95 1457\nmean of the two p95          792 ms   wrong: this is the p95 of nobody\np95 from all the times       654 ms   right, but you have to keep 10,000 numbers\np95 from added buckets       703 ms   nearly right, from 8 numbers: [2171, 7674, 8980, 9071, 9298, 9796, 9989, 10000]\n```\n\n**Never take the mean of two p95.** The quick server answered nine thousand and the slow one a thousand, and the mean treats them as equal.\n\n**The way out: buckets.** We do not keep each time, we count: how many requests were done in 50 or less? In 100 or less? And so on. Eight numbers are enough for ten thousand requests, or for ten million. All of this together is called a **histogram**.\n\n- **Buckets can be added.** Two servers, ten, or twenty-four hours: add the counts, and then work out p95 once.\n- **And the answer is not exact.** We know the bucket, and guess the place inside of it. 703 in place of 654.\n- **Put an edge at the number that you have promised.** If the promise is “under 300”, have a bucket at 300, and you know the count without a guess.\n\nAnd take care: the time of a request that **failed** is a thing of its own. An error that comes fast makes the numbers prettier while they are worse.'),
      `import random
from statistics import mean

EDGES = [50, 100, 200, 300, 500, 1000, 2000, float("inf")]          # up to and including this many ms

def buckets(times):
    return [sum(t <= edge for t in times) for edge in EDGES]         # each one counts all that are below, too

def p(share, counts):
    """The time in which this share of the requests was done, guessed from the buckets."""
    wanted, below, low = share * counts[-1], 0, 0
    for edge, count in zip(EDGES, counts):
        if count >= wanted:
            return low if edge == float("inf") else low + (edge - low) * (wanted - below) / (count - below)
        below, low = count, edge

def exact(share, times):
    return sorted(times)[int(share * len(times))]

rng = random.Random(1)
quick = [rng.lognormvariate(4.2, 0.4) for _ in range(9000)]          # the server with nearly all visitors
slow = [rng.lognormvariate(6.5, 0.5) for _ in range(1000)]           # a new one, and its disk is ill
both = quick + slow
print(f"mean of all requests      {mean(both):6.0f} ms   nobody complains about a mean")
print(f"quick: p95 {exact(0.95, quick):.0f}, slow: p95 {exact(0.95, slow):.0f}")
print(f"mean of the two p95       {mean([exact(0.95, quick), exact(0.95, slow)]):6.0f} ms   wrong: this is the p95 of nobody")
print(f"p95 from all the times    {exact(0.95, both):6.0f} ms   right, but you have to keep {len(both):,} numbers")
added = [a + b for a, b in zip(buckets(quick), buckets(slow))]
print(f"p95 from added buckets    {p(0.95, added):6.0f} ms   nearly right, from {len(added)} numbers: {added}")`,
      B('كتبت في اللوحة «متوسط p95 لكل ساعة» لليوم كله. ساعة الليل الهادئة أخفت ساعة الذروة. اجمع سلال اليوم، ثم احسب.', 'On the board you wrote “the mean of the p95 of each hour” for the whole day. The calm hours of the night hid the busiest hour. Add the buckets of the day, and then work it out.'), { run: 1 }),
    L(B('عدّاد لا ينقص', 'A counter that never goes down'),
      B('كيف تعرف كم طلباً جاء في الدقيقة؟ الجواب الأول: يكتب البرنامج «في هذه الدقيقة: 11». والجواب الذي اختاره الناس بعد تجربة: يعدّ البرنامج **من يوم بدأ**، ومن يريد يقرأ مرتين ويطرح.\n\n```\nlast minus first: -1130 orders\nwith the restart: 92 orders in 9 minutes\na minute: 10.2\nadded up from a number for each minute: 70 - two minutes are missing, and nobody notices\n```\n\n**السطر الأخير هو السبب.** القراءة فشلت مرتين (الشبكة). مع «رقم لكل دقيقة» ضاع ما فيهما، ولا يعرف أحد. ومع العدّاد لا يضيع شيء: القراءة القادمة تحمل الكل.\n\n**والسطر الأول هو الثمن.** عند الدقيقة الثالثة نشرنا نسخة جديدة، فعاد العدّاد من 1222 إلى 4. القاعدة بسيطة: **إن نقص الرقم فقد بدأ من صفر**، فالزيادة هي الرقم الجديد كله. (ما حدث بين آخر قراءة والإغلاق يضيع. قليل، ويكفي.)\n\n| النوع | مثال | كيف تسأله |\n|---|---|---|\n| **counter**: يزيد فقط | طلبات، أخطاء، رسائل أُرسلت | كم زاد في ربع ساعة؟ |\n| **gauge**: يصعد وينزل | طول الطابور، الذاكرة، المفتوح الآن | كم هو الآن؟ وأعلى ما كان؟ |\n| **histogram**: سلال | وقت الطلب، حجم الملف | ما p95؟ وكم فوق 300؟ |\n\n**ومن يقرأ؟** أشهر برنامج هو Prometheus: يزور صفحة `/metrics` في برنامجك كل 15 ثانية مثلاً، ويحفظ الأرقام مع وقتها. وإن كان عندك خادم واحد فقالب `two_looks.py` يقرأ الصفحة مرتين ويحسب، بلا أي برنامج آخر.',
        'How do you know how many orders came in a minute? The first answer: the program writes “in this minute: 11”. The answer that people chose after trying: the program counts **from the day when it started**, and whoever wants to know reads twice and subtracts.\n\n```\nlast minus first: -1130 orders\nwith the restart: 92 orders in 9 minutes\na minute: 10.2\nadded up from a number for each minute: 70 - two minutes are missing, and nobody notices\n```\n\n**The last line is the reason.** Reading failed twice (the network). With “a number for each minute” what was in them is lost, and nobody knows. With a counter nothing is lost: the next look carries it all.\n\n**The first line is the price.** At minute three we published a new version, and the counter went from 1222 back to 4. The rule is simple: **if the number is smaller, it began again at zero**, and what was added is the whole new number. (What happened between the last look and the closing is lost. It is little, and this is good enough.)\n\n| The kind | For example | What you ask it |\n|---|---|---|\n| **counter**: it only grows | requests, errors, messages that were sent | how much did it grow in a quarter of an hour? |\n| **gauge**: it goes up and down | the length of the queue, memory, what is open now | how much is it now? What was the highest? |\n| **histogram**: buckets | the time of a request, the size of a file | what is p95? How many were over 300? |\n\n**And who reads it?** The best known program is Prometheus: it visits the page `/metrics` of your program, for example every 15 seconds, and stores the numbers with their time. If you have one server, the template `two_looks.py` reads the page twice and works it out, without any other program.'),
      `# every minute we read one number of the program: how many orders since it started
READ = [(0, 1200), (1, 1210), (2, 1222), (3, 4), (4, 15), (5, 27), (8, 60), (9, 70)]
#                                        ^ a new version at minute 3      ^ two looks were lost

def grown(samples):
    """How much was added. A smaller number means: it began again at zero."""
    total = 0
    for (_, before), (_, after) in zip(samples, samples[1:]):
        total += after - before if after >= before else after
    return total

print("last minus first:", READ[-1][1] - READ[0][1], "orders")
print("with the restart:", grown(READ), "orders in", READ[-1][0] - READ[0][0], "minutes")
print("a minute:", round(grown(READ) / 9, 1))

# the same evening with a number that says only “orders in this minute”: what you did not read is lost
gauge = {1: 10, 2: 12, 3: 4, 4: 11, 5: 12, 6: 11, 7: 11, 8: 11, 9: 10}
seen = [minute for minute, _ in READ[1:]]
print("added up from a number for each minute:", sum(gauge[m] for m in seen), "- two minutes are missing, and nobody notices")`,
      B('شغّلت الموقع بأربع عمليات (`--workers 4`). كل عملية لها عدّاداتها، وكل زيارة إلى `/metrics` تصل إلى واحدة منها، فتقفز الأرقام إلى أعلى وأسفل. للمكتبة وضع خاص بذلك (multiprocess): اقرأ صفحته قبل أن تزيد العمليات.', 'You ran the site with four processes (`--workers 4`). Each process has its own counters, and each visit to `/metrics` gets to one of them, so the numbers jump up and down. The library has a special mode for this (multiprocess): read its page before you add processes.'), { run: 1 }),
    L(B('أسماء قليلة لكل رقم', 'Few names for each number'),
      B('«كم طلباً فشل؟» لا تكفي. نريد: كم فشل **مع Camel**؟ لذلك يأخذ كل رقم أسماء صغيرة بجانبه، labels:\n\n```\n# TYPE shop_orders_total counter\nshop_orders_total{courier="Camel",result="error"} 12\nshop_orders_total{courier="Camel",result="ok"} 321\nshop_orders_total{courier="Falcon",result="ok"} 333\nshop_orders_total{courier="Swift",result="ok"} 334\n\nwith the address as it is: 20,000 numbers, and each day more\nwith the path of the route: 1\n```\n\nهذه هي صفحة `/metrics` نفسها: نص بسيط، سطر لكل رقم.\n\n**وكل اجتماع جديد بين الأسماء رقم جديد يعيش حتى يقف البرنامج.** ثلاث شركات في نتيجتين: ستة أرقام. أضف خمسين مدينة: ثلاثمئة. أضف رقم العميل: ملايين، ثم تنفد الذاكرة. اسم هذا **cardinality**، وهو أشهر خطأ في هذا الباب.\n\n| اسم جيد (قيمه معدودة) | ليس اسماً (ضعه في سطر الأمس) |\n|---|---|\n| شركة الشحن، طريقة الدفع | رقم العميل، البريد |\n| الدالة التي أجابت | العنوان كما جاء |\n| رقم الحالة | نص الخطأ |\n\n**والعنوان هو الفخ.** من يزور `/wp-1.php` و`/wp-2.php` يصنع لك رقماً جديداً كل مرة. يكفي إنسان واحد يجرّب ليملأ الذاكرة. لذلك يكتب القالب اسم **دالتك** (`orders.read_order`)، وما لا دالة له اسمه `none`.\n\n**متى الرقم ومتى السطر؟** الرقم رخيص ويعيش سنتين، ويقول لك **أن** شيئاً حدث ومتى. وسطر الأمس يقول **لمن ولماذا**. تحتاج إلى الاثنين: الأول يوقظك، والثاني يشرح.\n\n**وعادات في الأسماء:** الوحدة في الاسم وهي الأساسية (`_seconds` لا `_ms`)، و`_total` في آخر كل عدّاد.',
        '“How many orders failed?” is not enough. We want: how many failed **with Camel**? So each number gets small names next to it, labels:\n\n```\n# TYPE shop_orders_total counter\nshop_orders_total{courier="Camel",result="error"} 12\nshop_orders_total{courier="Camel",result="ok"} 321\nshop_orders_total{courier="Falcon",result="ok"} 333\nshop_orders_total{courier="Swift",result="ok"} 334\n\nwith the address as it is: 20,000 numbers, and each day more\nwith the path of the route: 1\n```\n\nThis is the page `/metrics` itself: simple text, one line for each number.\n\n**And each new pair of names is a new number that lives until the program stops.** Three couriers with two results: six numbers. Add fifty cities: three hundred. Add the number of the customer: millions, and then the memory is full. This is called **cardinality**, and it is the best known mistake in this field.\n\n| A good label (its values can be counted) | No label (put it into yesterday\'s line) |\n|---|---|\n| the courier, how it was paid | the number of the customer, the mail address |\n| the function that answered | the address as it came |\n| the status | the text of the error |\n\n**And the address is the trap.** Whoever visits `/wp-1.php` and `/wp-2.php` makes a new number for you each time. One person who tries things out is enough to fill the memory. So the template writes the name of **your function** (`orders.read_order`), and what has no function is called `none`.\n\n**When a number, and when a line?** A number is cheap and lives for two years, and it tells you **that** something happened and when. Yesterday\'s line says **to whom and why**. You need both: the first wakes you up, and the second explains.\n\n**And habits for names:** the unit is in the name, and it is the base unit (`_seconds` and not `_ms`), and each counter ends in `_total`.'),
      `from collections import Counter

class Counters:
    """A counter with labels. Each pair of labels is a number that lives until the program stops."""
    def __init__(self, name, most=50):
        self.name, self.most, self.values = name, most, Counter()

    def add(self, **labels):
        key = tuple(sorted(labels.items()))
        if key not in self.values and len(self.values) >= self.most:
            key = tuple((name, "other") for name, _ in key)          # never grow without end
        self.values[key] += 1

    def text(self):
        lines = [f"# TYPE {self.name} counter"]
        for key, value in sorted(self.values.items()):
            lines.append(f"{self.name}{{{','.join(f'{name}="{text}"' for name, text in key)}}} {value}")
        return "\\n".join(lines)

orders = Counters("shop_orders_total")
for n in range(1000):
    orders.add(courier=["Swift", "Camel", "Falcon"][n % 3], result="error" if n % 90 == 1 else "ok")
print(orders.text())

paths = Counters("shop_requests_total", most=10**9)
for customer in range(20_000):
    paths.add(path=f"/customers/{customer}", status="200")
print(f"\\nwith the address as it is: {len(paths.values):,} numbers, and each day more")
paths = Counters("shop_requests_total")
for customer in range(20_000):
    paths.add(path="/customers/{id}", status="200")
print(f"with the path of the route: {len(paths.values)}")`,
      B('صفحة `/metrics` مفتوحة للجميع. فيها عدد طلباتك كل ساعة، ومع أي شركة، وكم يفشل منها: هدية لمنافس. أغلقها بمفتاح، أو اجعلها تُسمع من داخل الشبكة فقط.', 'The page `/metrics` is open to everybody. It has the number of your orders each hour, with which courier, and how many fail: a gift to a competitor. Close it with a key, or let it be heard only inside of your network.'), { run: 1 }),
    L(B('أربع إشارات، ومتى نجحت آخر مرة', 'Four signals, and when it last went well'),
      B('ماذا تقيس أولاً؟ في كتاب Google عن تشغيل المواقع جواب قصير، أربع إشارات:\n\n1. **الوقت**: p95، للناجح وحده.\n2. **العدد**: كم طلباً في الدقيقة؟ الهبوط إلى النصف خبر مثل الأخطاء.\n3. **الأخطاء**: أي نسبة؟\n4. **الامتلاء** (saturation): ما الشيء الذي ينفد أولاً؟ القرص، أو اتصالات القاعدة، أو الطابور. هذه وحدها تقول لك **قبل** أن يحدث.\n\n**لكن المهام الليلية لا يزورها أحد.** لا عدد ولا وقت ولا خطأ: حين لا تعمل لا يحدث شيء. فلكل مهمة رقم واحد: **متى انتهت بخير آخر مرة؟**\n\n```\nbackup    well\nprices    LATE: the last good end was 5:00:00 ago, and it should come every 1:00:00\ninvoices  STRANGE: it ended well, with 0 rows in place of about 130\npoints    well\nstock     NEVER came. Is it in the plan at all?\n```\n\nأربع ملاحظات من هذه الأسطر الخمسة:\n\n- **اكتب الوقت، لا العمر.** ‏«انتهت الساعة 06:00»، لا «منذ خمس دقائق». إن مات البرنامج يبقى العمر خمس دقائق إلى الأبد!\n- **بعد النجاح فقط.** من كتب الوقت في أول المهمة يقول «بخير» كل ليلة، وهي تفشل كل ليلة.\n- **ونجاح بلا عمل ليس نجاحاً.** المهمة `invoices` انتهت بلا خطأ، وفيها صفر فواتير. اكتب معها عدد الأسطر.\n- **وقائمة ما يجب أن يأتي** مكتوبة في مكان آخر. المهمة `stock` لم تُضف إلى الجدول أصلاً.\n\n**كم صبراً؟** مرة ونصف من الدورة. مهمة كل ساعة تأخرت ساعة وربعاً: عادي. ساعة ونصف: انظر.\n\nواسم هذا النوع من الإشارات **heartbeat**: نبض. والذي يقرأ النبض يجب أن يكون **في مكان آخر**: خادم مات لا يرسل إليك أنه مات.',
        'What do you measure first? In Google\'s book about running sites there is a short answer, four signals:\n\n1. **Time**: p95, for what went well only.\n2. **Traffic**: how many requests a minute? A fall to one half is news, just like errors.\n3. **Errors**: which share?\n4. **How full it is** (saturation): what will be used up first? The disk, the connections of the database, or the queue. This is the only one that tells you **before** it happens.\n\n**But nobody visits the jobs of the night.** No traffic, no time and no error: when they do not run, nothing happens. So each job has one number: **when did it end well for the last time?**\n\n```\nbackup    well\nprices    LATE: the last good end was 5:00:00 ago, and it should come every 1:00:00\ninvoices  STRANGE: it ended well, with 0 rows in place of about 130\npoints    well\nstock     NEVER came. Is it in the plan at all?\n```\n\nFour things to learn from these five lines:\n\n- **Write the time, and not the age.** “It ended at 06:00”, and not “five minutes ago”. If the program dies, the age stays five minutes for ever!\n- **Only after success.** Whoever writes the time at the start of the job says “well” each night, and it fails each night.\n- **And success without work is no success.** The job `invoices` ended without an error, and made zero invoices. Write the number of rows with it.\n- **And the list of what has to come** is written somewhere else. The job `stock` was never put into the plan at all.\n\n**How much patience?** One and a half times the period. A job for each hour is an hour and a quarter old: that is usual. An hour and a half: have a look.\n\nA signal of this kind is called a **heartbeat**. And whoever reads the heartbeat has to be **in another place**: a server that is dead does not send you that it is dead.'),
      `from datetime import datetime, timedelta

def at(text): return datetime.fromisoformat("2027-01-05T" + text)

# what each job wrote when it ENDED WELL, and how often it has to come
JOBS = {
    "backup":     {"every": timedelta(hours=24),   "last_ok": at("02:10"), "rows": 41_210, "usually": 41_000},
    "prices":     {"every": timedelta(hours=1),    "last_ok": at("06:00"), "rows": 320,    "usually": 318},
    "invoices":   {"every": timedelta(hours=24),   "last_ok": at("03:00"), "rows": 0,      "usually": 130},
    "points":     {"every": timedelta(minutes=5),  "last_ok": at("10:58"), "rows": 4,      "usually": 5},
}
EXPECTED = ["backup", "prices", "invoices", "points", "stock"]

def state(name, now):
    job = JOBS.get(name)
    if job is None:
        return "NEVER came. Is it in the plan at all?"
    age = now - job["last_ok"]
    if age > job["every"] * 1.5:                     # half a period of patience
        return f"LATE: the last good end was {age} ago, and it should come every {job['every']}"
    if job["rows"] < job["usually"] / 2:
        return f"STRANGE: it ended well, with {job['rows']} rows in place of about {job['usually']}"
    return "well"

for name in EXPECTED:
    print(f"{name:9} {state(name, at('11:00'))}")`,
      B('وضعت عشرين رسماً في لوحة جميلة، ولا أحد ينظر إليها. اللوحة تُفتح **بعد** أن يقول لك شيء ما. ابدأ بأربعة أرقام لكل برنامج، وأضف حين تسأل سؤالاً ولا تجد جوابه.', 'You put twenty charts on a beautiful board, and nobody looks at it. A board is opened **after** something has told you. Begin with four numbers for each program, and add one when you ask a question and do not find the answer.'), { run: 1 }),
    L(B('هل عاد العميل؟', 'Did the customer come back?'),
      B('كل الأرقام خضراء: الوقت جيد، ولا أخطاء. وفي صفحة التسجيل زر جديد لا يعمل على الهاتف، فلا يصل أحد إلى الطلب. لا خطأ، لأن أحداً لم يطلب شيئاً!\n\nلذلك تحتاج إلى رقمين أو ثلاثة عن **الناس**، لا عن الخادم. وأسوأ رقم هو الأشهر: «عدد المسجلين». إنه يزيد دائماً، حتى لو لم يعد أحد.\n\n```\nsigned up:                      10   this number only grows\nan order came in the first week: 4 of 7 = 57%\nback in week two, all of them:   2 of 10 = 20%   wrong: four have had no second week yet\nback in week two, who could:     2 of 6 = 33%\n```\n\n1. **هل وصل إلى ما جاء من أجله؟** ليس «ضغط الزر»، بل «وصله الطلب في الأسبوع الأول».\n2. **هل عاد؟** طلب في الأسبوع الثاني. من يعود وجد شيئاً نافعاً.\n\n**وفي السطر الثالث فخ جميل.** من سجّل أول أمس لم يعد في الأسبوع الثاني، لأن أسبوعه الثاني **لم يأتِ**. إن حسبته نزلت النسبة كلما نجح الإعلان وجاء ناس جدد! فاحسب فقط من مرّ عليه الوقت كله.\n\n**والأعداد صغيرة.** ‏33% من ستة أشخاص: شخص واحد يغيّرها 17 نقطة. اكتب العدد بجانب النسبة دائماً، ولا تحتفل بأسبوع واحد.\n\n**وكيف تستعملها في المراقبة؟** رقم واحد كل ساعة: كم طلباً **وصل إلى آخره**؟ في الثلاثاء الماضي في هذه الساعة كانت 40، والآن 6، وبلا أي خطأ. هذا هو التنبيه الذي كان سيكشف زر الهاتف. غداً وبعد غد نبنيه.',
        'All numbers are green: the time is good, and there are no errors. And on the page for signing up there is a new button that does not work on a phone, so nobody gets to an order. There is no error, as nobody has ordered anything!\n\nSo you need two or three numbers about **people**, and not about the server. And the worst number is the best known one: “how many signed up”. It always grows, even if nobody comes back.\n\n```\nsigned up:                      10   this number only grows\nan order came in the first week: 4 of 7 = 57%\nback in week two, all of them:   2 of 10 = 20%   wrong: four have had no second week yet\nback in week two, who could:     2 of 6 = 33%\n```\n\n1. **Did they get what they came for?** Not “pressed the button”, but “the order arrived in the first week”.\n2. **Did they come back?** An order in the second week. Whoever comes back has found something useful.\n\n**In the third line there is a pretty trap.** Whoever signed up two days ago was not back in the second week, because the second week **has not come yet**. If you count them, the share goes down whenever an advertisement works and new people come! So count only those who have had the whole time.\n\n**And the numbers are small.** 33% of six people: one person changes it by 17 points. Always write the count next to the share, and do not celebrate a single week.\n\n**And how do you use them for monitoring?** One number each hour: how many orders **got to their end**? Last Tuesday at this hour there were 40, and now there are 6, without a single error. This is the alert that would have found the button on the phone. Tomorrow and the day after we build it.'),
      `from datetime import date, timedelta

TODAY = date(2027, 1, 31)
# a customer: the day of signing up, and the days on which an order ARRIVED
PEOPLE = {
    "a": (date(2027, 1, 1), [date(2027, 1, 3), date(2027, 1, 12)]), "b": (date(2027, 1, 2), [date(2027, 1, 2)]),
    "c": (date(2027, 1, 2), []),                                     "d": (date(2027, 1, 4), [date(2027, 1, 9), date(2027, 1, 13)]),
    "e": (date(2027, 1, 5), []),                                     "f": (date(2027, 1, 5), [date(2027, 1, 20)]),
    "g": (date(2027, 1, 24), [date(2027, 1, 25)]),                   "h": (date(2027, 1, 28), [date(2027, 1, 29)]),
    "i": (date(2027, 1, 29), []),                                    "j": (date(2027, 1, 30), []),
}

def share(people, good):
    return f"{sum(map(good, people))} of {len(people)} = {sum(map(good, people)) / len(people):.0%}"

def first_week(person):
    joined, orders = person
    return any(day < joined + timedelta(7) for day in orders)

def second_week(person):
    joined, orders = person
    return any(joined + timedelta(7) <= day < joined + timedelta(14) for day in orders)

people = list(PEOPLE.values())
print("signed up:                     ", len(people), "  this number only grows")
ready = [p for p in people if p[0] + timedelta(7) <= TODAY]
print("an order came in the first week:", share(ready, first_week))
print("back in week two, all of them:  ", share(people, second_week), "  wrong: four have had no second week yet")
ready = [p for p in people if p[0] + timedelta(14) <= TODAY]
print("back in week two, who could:    ", share(ready, second_week))`,
      B('كتبت «النجاح: وصل العميل إلى صفحة الدفع». ثم تعطل الدفع نفسه يومين، والرقم ممتاز. قِس الخطوة الأخيرة، تلك التي يدفع العميل من أجلها.', 'You wrote “success: the customer got to the page for paying”. Then the payment itself was broken for two days, and the number was excellent. Measure the last step, the one for which the customer pays.'), { run: 1 })
  ],
  practice: [
    P('في `b1.py` اكتب `EDGES = [100, 1000, float("inf")]`. كم صار p95 من السلال؟', 'In `b1.py` write `EDGES = [100, 1000, float("inf")]`. What is p95 from the buckets now?', '‏874 بدل 654. سلال أقل، وتخمين أبعد.', '874 in place of 654. Fewer buckets, and a guess that is further off.'),
    P('في `b1.py` اجعل الخادم البطيء يخدم 400 طلب بدل 1000. ماذا يحدث للمتوسط، ولـp95 من كل الأوقات؟', 'In `b1.py` let the slow server answer 400 requests in place of 1000. What happens to the mean, and to the p95 from all the times?', 'ينزل p95 بشدة إلى نحو 170، لأن البطيء صار أقل من خمسة في المئة: اختفى منه. اسأل عن p99 أيضاً.', 'p95 falls far down, to about 170, as the slow ones are now fewer than five in a hundred: they have vanished from it. Ask for p99, too.'),
    P('في `b2.py` احذف القراءة `(3, 4)`. هل يعرف `grown` أن البرنامج بدأ من جديد؟ وكم نقص المجموع؟', 'In `b2.py` take out the look `(3, 4)`. Does `grown` know that the program began again? How much is missing?', 'نعم، لأن 15 أقل من 1222. ولا ينقص شيء: المجموع 92.', 'Yes, as 15 is less than 1222. And nothing is missing: the sum is 92.'),
    P('في `b3.py` اجعل `most=10` لعدّاد العناوين، وأرسل إليه العناوين كما هي. ماذا ترى في `text()`؟', 'In `b3.py` set `most=10` for the counter of addresses, and send it the addresses as they are. What do you see in `text()`?', 'عشرة عناوين، وسطر `other` فيه 19,990. الذاكرة بخير، والرقم بلا فائدة: السقف حماية، وليس حلاً.', 'Ten addresses, and a line `other` with 19,990. The memory is fine and the number is useless: the limit protects you, and is not the solution.'),
    P('في `b4.py` غيّر الصبر من `1.5` إلى `1`، واسأل `state("backup", datetime(2027, 1, 6, 2, 15))`. ماذا يقول عن `backup`؟', 'In `b4.py` change the patience from `1.5` to `1`, and ask `state("backup", datetime(2027, 1, 6, 2, 15))`. What does it say about `backup`?', 'متأخرة بخمس دقائق، فيوقظك كل ليلة تطول فيها النسخة قليلاً.', 'It is late by five minutes, so it wakes you up each night when the backup takes a little longer.'),
    P('اكتب لمشروعك: الأرقام الأربعة، وكل مهمة ليلية ومتى يجب أن تأتي، ورقماً واحداً عن الناس.', 'Write down for your own project: the four numbers, each job of the night and when it has to come, and one number about people.', 'إن لم تعرف «ما الذي ينفد أولاً» فابحث اليوم: القرص غالباً.', 'If you do not know “what will be used up first”, find out today: mostly it is the disk.')
  ],
  drills: [
    D(B('اكتب `grown(samples, start, end)`. ‏`samples` أزواج `(second, value)` مرتبة لعدّاد. أعط مجموع ما زاد بين القراءات التي وقتها من `start` إلى `end` والاثنان داخلان. إن نقص الرقم فقد بدأ من صفر. وإن كان في المدة أقل من قراءتين فأعط `None`، لأنك لا تعرف.', 'Write `grown(samples, start, end)`. `samples` has pairs `(second, value)` in order, for a counter. Give the sum of what was added between the looks from `start` to `end`, both included. A smaller number means that it began again at zero. If there are fewer than two looks in this time, give `None`, as you do not know.'),
      `def grown(samples, start, end):
    inside = [value for second, value in samples if start <= second <= end]
    return inside[-1] - inside[0]`,
      { test: `s = [(0, 100), (60, 110), (120, 4), (180, 9), (240, 9), (300, 2)]
assert grown(s, 0, 60) == 10 and grown(s, 60, 180) == 9, grown(s, 60, 180)
assert grown(s, 0, 300) == 10 + 4 + 5 + 0 + 2, "it began again twice"
assert grown(s, 180, 240) == 0, "nothing was added: this is known"
assert grown(s, 61, 119) is None and grown(s, 50, 70) is None, "one look says nothing about growth"
assert grown([], 0, 10) is None` },
      [B('امش على أزواج متجاورة: `zip(inside, inside[1:])`.', 'Walk over neighbours: `zip(inside, inside[1:])`.'), B('‏`after - before if after >= before else after`.', '`after - before if after >= before else after`.')],
      `def grown(samples, start, end):
    inside = [value for second, value in samples if start <= second <= end]
    if len(inside) < 2:
        return None
    return sum(after - before if after >= before else after for before, after in zip(inside, inside[1:]))`),
    D(B('اكتب `slow_share(servers, edge)`. كل خادم قاموس من حد السلة إلى العدد **التراكمي** (كم طلباً انتهى في هذا الحد أو أقل)، وآخرها `float("inf")`. أعط نسبة الطلبات التي زادت على `edge` في كل الخوادم معاً، بأربع منازل. وارمِ `ValueError` إن لم يكن لأحد الخوادم سلة عند `edge`. وإن لم يأتِ أي طلب فأعط 0.', 'Write `slow_share(servers, edge)`. Each server is a dictionary from the edge of a bucket to the count **up to there** (how many requests were done in this time or less), and the last one is `float("inf")`. Give the share of requests that took longer than `edge`, over all servers together, with four places. Raise `ValueError` if one of the servers has no bucket at `edge`. If no request came at all, give 0.'),
      `def slow_share(servers, edge):
    shares = [1 - counts[edge] / counts[float("inf")] for counts in servers]
    return round(sum(shares) / len(shares), 4)`,
      { test: `inf = float("inf")
quick = {100: 8000, 300: 8900, inf: 9000}
slow = {100: 10, 300: 400, inf: 1000}
assert slow_share([quick, slow], 300) == 0.07, slow_share([quick, slow], 300)
assert slow_share([quick], 100) == 0.1111 and slow_share([slow], 300) == 0.6
assert slow_share([slow, {100: 0, 300: 0, inf: 0}], 300) == 0.6, "a server that nobody has visited"
assert slow_share([], 300) == 0 and slow_share([{300: 0, inf: 0}], 300) == 0
for bad in ([quick], [quick, {100: 1, inf: 2}]):
    try:
        slow_share(bad, 200 if len(bad) == 1 else 300)
        assert False, "no bucket there, so do not guess"
    except ValueError:
        pass` },
      [B('اجمع الأعداد أولاً، ثم اقسم مرة واحدة.', 'First add the counts, and then divide once.'), B('البطيء = الكل ناقص ما في السلة.', 'The slow ones = all, minus what is in the bucket.')],
      `def slow_share(servers, edge):
    if any(edge not in counts for counts in servers):
        raise ValueError(f"no bucket at {edge}")
    everything = sum(counts[float("inf")] for counts in servers)
    if not everything:
        return 0
    return round((everything - sum(counts[edge] for counts in servers)) / everything, 4)`),
    D(B('اكتب `expose(name, kind, values)` الذي يعطي نص `/metrics` لرقم واحد. ‏`values` قاموس من `tuple` أزواج `(label, value)` إلى عدد. السطر الأول `# TYPE name kind`، ثم سطر لكل رقم بترتيب المفاتيح: `name{a="x",b="y"} 3`، وبلا أقواس إن لم تكن أسماء. داخل القيم اكتب الشرطة المائلة العكسية مرتين، واكتب واحدة قبل علامة التنصيص، واجعل نهاية السطر شرطة بعدها الحرف n. والنص ينتهي بنهاية سطر.', 'Write `expose(name, kind, values)` that gives the text of `/metrics` for one number. `values` is a dictionary from a `tuple` of pairs `(label, value)` to a number. The first line is `# TYPE name kind`, then one line for each number, in the order of the keys: `name{a="x",b="y"} 3`, without brackets if there are no labels. Inside of the values, write a backslash twice, put one before a quotation mark, and turn the end of a line into a backslash and the letter n. The text ends with the end of a line.'),
      `def expose(name, kind, values):
    lines = [f"# TYPE {name} {kind}"]
    for labels, value in values.items():
        inside = ",".join(f'{label}="{text}"' for label, text in labels)
        lines.append(f"{name}{{{inside}}} {value}")
    return "\\n".join(lines)`,
      { test: `got = expose("orders_total", "counter", {(("courier", "Swift"), ("result", "ok")): 5, (("courier", "Camel"), ("result", "ok")): 3})
assert got == '# TYPE orders_total counter\\norders_total{courier="Camel",result="ok"} 3\\norders_total{courier="Swift",result="ok"} 5\\n', got
assert expose("open", "gauge", {(): 7}) == "# TYPE open gauge\\nopen 7\\n"
assert expose("x", "counter", {}) == "# TYPE x counter\\n"
odd = expose("x", "counter", {(("who", 'a"b'),): 1})
assert odd.splitlines()[1] == 'x{who="a' + chr(92) + '"b"} 1', odd
odd = expose("x", "counter", {(("who", "a" + chr(10) + "b" + chr(92)),): 1})
assert odd.splitlines()[1] == 'x{who="a' + chr(92) + "nb" + chr(92) * 2 + '"} 1', "one number stays one line"` },
      [B('ابدأ بالشرطة المائلة، وإلا ضاعفت ما أضفته أنت.', 'Begin with the backslash, or else you double the ones that you have added.'), B('‏`sorted(values.items())`، و`if labels` قبل الأقواس.', '`sorted(values.items())`, and `if labels` before the brackets.')],
      `def expose(name, kind, values):
    def safe(text):
        return text.replace("\\\\", "\\\\\\\\").replace('"', '\\\\"').replace("\\n", "\\\\n")
    lines = [f"# TYPE {name} {kind}"]
    for labels, value in sorted(values.items()):
        inside = ",".join(f'{label}="{safe(text)}"' for label, text in labels)
        lines.append(f"{name}{{{inside}}} {value}" if labels else f"{name} {value}")
    return "\\n".join(lines) + "\\n"`),
    D(B('اكتب `late_jobs(plan, seen, now)`. ‏`plan` قاموس من اسم المهمة إلى كم ثانية بين مرة وأخرى. و`seen` قاموس من الاسم إلى قائمة `(second, ok, rows)` غير مرتبة. أعط قاموساً فيه ما ليس بخير فقط: `"never"` إن لم تنجح مرة، أو `"late"` إن مضى على آخر نجاح أكثر من مرة ونصف من الدورة، أو `"empty"` إن كان في آخر نجاح صفر أسطر وفي نجاح قبله غير ذلك.', 'Write `late_jobs(plan, seen, now)`. `plan` is a dictionary from the name of a job to the seconds between two runs. `seen` is a dictionary from the name to a list of `(second, ok, rows)`, in no order. Give a dictionary with only what is not well: `"never"` if it never went well, `"late"` if the last success is older than one and a half periods, or `"empty"` if the last success had zero rows and a success before it did not.'),
      `def late_jobs(plan, seen, now):
    answer = {}
    for name, runs in seen.items():
        if now - runs[-1][0] > plan[name]:
            answer[name] = "late"
    return answer`,
      { test: `plan = {"backup": 86400, "prices": 3600, "points": 300, "stock": 3600, "mail": 3600, "zero": 3600}
now = 100_000
seen = {"backup": [(90_000, True, 50), (3_000, True, 48)],
        "prices": [(94_000, True, 300), (99_000, False, 0), (98_000, False, 0)],
        "points": [(99_900, True, 0), (99_600, True, 5)],
        "mail": [(99_000, False, 9)], "zero": [(99_500, True, 0), (96_000, True, 0)], "old": [(1, True, 1)]}
got = late_jobs(plan, seen, now)
assert got == {"prices": "late", "points": "empty", "stock": "never", "mail": "never"}, got
assert late_jobs({"a": 100}, {"a": [(0, True, 1)]}, 150) == {}, "exactly one and a half is still fine"
assert late_jobs({"a": 100}, {"a": [(0, True, 1)]}, 151) == {"a": "late"}
assert late_jobs({"a": 100}, {"a": [(0, True, 5), (10, True, 0)]}, 500) == {"a": "late"}, "late comes first"
assert late_jobs({}, seen, now) == {}` },
      [B('امش على `plan`. و`good = sorted((s, rows) for s, ok, rows in seen.get(name, []) if ok)`.', 'Walk over `plan`. And `good = sorted((s, rows) for s, ok, rows in seen.get(name, []) if ok)`.'), B('محاولة فاشلة قبل دقيقة لا تجعل المهمة بخير.', 'A try that failed a minute ago does not make the job well.')],
      `def late_jobs(plan, seen, now):
    answer = {}
    for name, every in plan.items():
        good = sorted((second, rows) for second, ok, rows in seen.get(name, []) if ok)
        if not good:
            answer[name] = "never"
        elif now - good[-1][0] > every * 1.5:
            answer[name] = "late"
        elif good[-1][1] == 0 and any(rows for _, rows in good[:-1]):
            answer[name] = "empty"
    return answer`),
    D(B('اكتب `came_back(people, today, first, last)`. ‏`people` أزواج `(joined, days)`: يوم التسجيل رقماً، وأيام الطلبات. «عاد» تعني طلباً في يوم من `joined + first` إلى `joined + last` والاثنان داخلان. احسب فقط من **انتهت** مدته قبل `today` (اليوم نفسه لم ينتهِ بعد). أعط `(back, could)`.', 'Write `came_back(people, today, first, last)`. `people` has pairs `(joined, days)`: the day of signing up as a number, and the days of the orders. “Came back” means an order on a day from `joined + first` to `joined + last`, both included. Count only those whose time was **over** before `today` (today itself is not over yet). Give `(back, could)`.'),
      `def came_back(people, today, first, last):
    back = sum(len(days) > 1 for joined, days in people)
    return back, len(people)`,
      { test: `people = [(1, [2, 9]), (1, [3, 4, 5]), (2, [9]), (2, [15]), (3, [16]), (10, [12]), (16, []), (3, [])]
assert came_back(people, 17, 7, 13) == (4, 6), came_back(people, 17, 7, 13)
assert came_back(people, 16, 7, 13) == (3, 4), "for those of day 3 the time ends today, and today is not over"
assert came_back([(0, [7])], 14, 7, 13) == (1, 1) and came_back([(0, [6, 14])], 20, 7, 13) == (0, 1)
assert came_back([(0, [7])], 13, 7, 13) == (0, 0), "came back, but not everybody like this one could"
assert came_back([], 5, 7, 13) == (0, 0)` },
      [B('‏`could = [p for p in people if p[0] + last < today]`.', '`could = [p for p in people if p[0] + last < today]`.'), B('من عاد مبكراً ولم تنتهِ مدته لا يُحسب أيضاً، وإلا صارت النسبة أجمل من الحقيقة.', 'Whoever came back early and whose time is not over is not counted either, or else the share is prettier than the truth.')],
      `def came_back(people, today, first, last):
    could = [(joined, days) for joined, days in people if joined + last < today]
    back = sum(any(joined + first <= day <= joined + last for day in days) for joined, days in could)
    return back, len(could)`)
  ],
  code: [
    C(B('`metrics.py`: أرقام موقع FastAPI، بأسماء قليلة وبمفتاح. يحتاج إلى `uv add prometheus-client`', '`metrics.py`: the numbers of a FastAPI site, with few labels and a key. It needs `uv add prometheus-client`'), `"""metrics.py: the numbers of a FastAPI program, for Prometheus or for two_looks.py. Needs: uv add prometheus-client
In main.py:  from metrics import watch;  watch(app)"""
import hmac, os, time
from fastapi import FastAPI, HTTPException, Request, Response
from prometheus_client import CONTENT_TYPE_LATEST, Counter, Gauge, Histogram, generate_latest

REQUESTS = Counter("shop_requests_total", "Requests that were answered", ["method", "route", "status"])
SECONDS = Histogram("shop_request_seconds", "How long an answer took", ["route"], buckets=[0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 5])
AT_WORK = Gauge("shop_requests_at_work", "Requests that are open at this moment")
LAST_OK = Gauge("shop_job_last_ok_timestamp_seconds", "When a job ended well for the last time", ["job"])
ORDERS = Counter("shop_orders_total", "Orders that reached their end", ["courier", "result"])        # ORDERS.labels("Swift", "ok").inc()

METHODS = {"GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"}

def route_of(request: Request):
    """The name of your function, orders.read_order, and never the address that was asked for.
    (scope["route"].path leaves out the prefix of include_router: FastAPI 0.170.9.)"""
    function = request.scope.get("endpoint")
    return f"{function.__module__}.{function.__qualname__}" if hasattr(function, "__qualname__") else "none"

def watch(app: FastAPI):
    @app.middleware("http")
    async def measure(request: Request, call_next):
        started, status = time.perf_counter(), 500
        with AT_WORK.track_inprogress():
            try:
                response = await call_next(request)
                status = response.status_code
                return response
            finally:
                route = route_of(request)
                method = request.method if request.method in METHODS else "other"
                REQUESTS.labels(method, route, str(status)).inc()
                SECONDS.labels(route).observe(time.perf_counter() - started)

    @app.get("/metrics", include_in_schema=False)
    def metrics(request: Request):
        key = os.environ.get("METRICS_KEY", "")
        given = request.headers.get("authorization", "").removeprefix("Bearer ")
        if not key or not hmac.compare_digest(given.encode(), key.encode()):       # no key set: closed, and not open
            raise HTTPException(404)
        return Response(generate_latest(), media_type=CONTENT_TYPE_LATEST)`, { show: 1 }),
    C(B('`two_looks.py`: يقرأ الصفحة مرتين ويحسب العدد والأخطاء وp95', '`two_looks.py`: reads the page twice, and works out traffic, errors and p95'), `"""two_looks.py: rate, errors and p95 from two looks at /metrics. It needs nothing but Python.
Use: METRICS_KEY=... python two_looks.py http://localhost:8000/metrics 60"""
import math, os, re, sys, time, urllib.request

LINE = re.compile(r'^([A-Za-z_:][\\w:]*)(?:\\{(.*)\\})? (\\S+)')
LABEL = re.compile(r'(\\w+)="((?:[^"\\\\]|\\\\.)*)"')

def read(text):
    """{(name, labels): number} from the text of /metrics."""
    numbers = {}
    for line in text.splitlines():
        if (found := LINE.match(line)) and not line.startswith("#"):
            numbers[found[1], tuple(sorted(LABEL.findall(found[2] or "")))] = float(found[3])
    return numbers

def grown(before, after):
    """What was added to each counter. Smaller than before: the program began again at zero."""
    return {key: value - before.get(key, 0) if value >= before.get(key, 0) else value for key, value in after.items()}

def added(grew, name, **labels):
    return sum(v for (n, pairs), v in grew.items() if n == name and labels.items() <= dict(pairs).items())

def quantile(share, grew, name, **labels):
    counts = {}
    for (n, pairs), value in grew.items():
        pairs = dict(pairs)
        if n == name + "_bucket" and labels.items() <= pairs.items():
            edge = float(pairs["le"])
            counts[edge] = counts.get(edge, 0) + value            # the buckets of all servers and routes are added first
    wanted, below, low = share * counts.get(math.inf, 0), 0, 0
    for edge, count in sorted(counts.items()):
        if count and count >= wanted:
            return low if edge == math.inf else low + (edge - low) * (wanted - below) / (count - below)
        below, low = count, edge
    return math.nan

def report(before, after, seconds):
    grew = grown(read(before), read(after))
    for route in sorted({dict(pairs)["route"] for (name, pairs) in grew if name == "shop_requests_total"}):
        count = added(grew, "shop_requests_total", route=route)
        if count:
            bad = sum(added(grew, "shop_requests_total", route=route, status=str(s)) for s in range(500, 600))
            yield f"{route:26} {count / seconds:7.2f} a second   errors {bad / count:6.1%}   p95 {quantile(0.95, grew, 'shop_request_seconds', route=route) * 1000:6.0f} ms"

def look(url):
    request = urllib.request.Request(url, headers={"Authorization": f"Bearer {os.environ.get('METRICS_KEY', '')}"})
    with urllib.request.urlopen(request, timeout=10) as answer:
        return answer.read().decode()

if __name__ == "__main__":
    url, seconds = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 60
    first = look(url)
    time.sleep(seconds)
    print("\\n".join(report(first, look(url), seconds)) or "no requests in this time")`, { show: 1 })
  ],
  words: [
    W('metric', 'رقم يقيسه البرنامج عن نفسه مع الوقت', 'a number that a program measures about itself over time', 'One metric for each question is enough.'),
    W('gauge', 'رقم يصعد وينزل، مثل طول الطابور', 'a number that goes up and down, such as the length of a queue', 'The gauge shows forty open orders.'),
    W('histogram', 'أعداد في سلال حسب الوقت أو الحجم', 'counts in buckets by time or by size', 'Add the histograms of both servers first.'),
    W('percentile', 'القيمة التي تحتها نسبة معينة من الكل', 'the value below which a given share of all lies', 'The 95th percentile is 300 milliseconds.'),
    W('cardinality', 'عدد القيم المختلفة التي يأخذها اسم', 'how many different values a label can have', 'A customer number has a very high cardinality.'),
    W('saturation', 'كم امتلأ الشيء الذي ينفد أولاً', 'how full the thing is that will be used up first', 'Saturation warns you before the errors begin.'),
    W('heartbeat', 'إشارة منتظمة معناها: ما زلت أعمل', 'a regular signal that says: I am still working', 'The backup sends a heartbeat after each good night.')
  ],
  read: [
    R('Google SRE book: monitoring distributed systems', 'https://sre.google/sre-book/monitoring-distributed-systems/', 'الإشارات الأربع في أصلها. اقرأ أيضاً الجزء عن المتوسط والذيل.', 'The four signals, where they come from. Read the part about the mean and the tail, too.'),
    R('Prometheus: metric and label naming', 'https://prometheus.io/docs/practices/naming/', 'صفحة واحدة عن الأسماء والوحدات، وتحذير من القيم الكثيرة.', 'One page about names and units, with a warning about too many values.')
  ],
  challenge: B('أضف `metrics.py` إلى موقع FastAPI من أسابيعك السابقة، وعدّاداً للطلبات التي وصلت إلى آخرها. ثم اكتب برنامجاً صغيراً يزور الموقع مئتي مرة، وفيها أخطاء وعناوين غير موجودة. شغّل `two_looks.py` في الأثناء: هل الأعداد مثل ما أرسلت؟ ثم أعد تشغيل الموقع **بين** القراءتين. هل بقي الجواب معقولاً؟ وفي النهاية عدّ أسطر `/metrics`، وزر ألف عنوان عشوائي، وعدّها مرة أخرى: يجب ألا تزيد.',
        'Add `metrics.py` to a FastAPI site from your earlier weeks, and a counter for orders that got to their end. Then write a small program that visits the site two hundred times, with errors and addresses that do not exist among them. Run `two_looks.py` meanwhile: are the numbers what you have sent? Then start the site again **between** the two looks. Does the answer still make sense? At the end count the lines of `/metrics`, visit a thousand random addresses, and count them again: there must not be more.'),
  quiz: [
    Q(B('خادمان، لكل منهما p95. كيف تعرف p95 للموقع كله؟', 'Two servers, and each has a p95. How do you get the p95 of the whole site?'), [
      B('تجمع سلالهما، ثم تحسب', 'add the buckets, then work it out'),
      B('تأخذ متوسط الرقمين', 'take the mean of the two numbers'),
      B('تأخذ أكبر الرقمين دائماً', 'always take the larger of the two'),
      B('تأخذ رقم الخادم الأقدم', 'take the number of the older server')
    ], B('لا يعرف الرقمان كم طلباً خدم كل خادم. والأعداد في السلال تعرف، لذلك تُجمع.', 'The two numbers do not know how many requests each server had. The counts in the buckets do, and so they can be added.')),
    T(B('عدّاد نقص بعد نشر نسخة جديدة. اكتب ما يطبعه الكود.\n\n```python\nbefore, after = 1222, 4          # a counter, read twice\nprint(after - before if after >= before else after)\n```', 'A counter went down after a new version was published. Write what the code prints.\n\n```python\nbefore, after = 1222, 4          # a counter, read twice\nprint(after - before if after >= before else after)\n```'), ['4'], B('عدّاد لا ينقص. إن نقص فقد بدأ من صفر، وكل ما فيه الآن جديد.', 'A counter does not go down. If it did, it began again at zero, and all that is in it now is new.'), {}, `before, after = 1222, 4          # a counter, read twice
print(after - before if after >= before else after)`),
    Q(B('لماذا العدّاد أفضل من «كم جاء في هذه الدقيقة»؟', 'Why is a counter better than “how many came in this minute”?'), [
      B('قراءة فاشلة لا تضيّع العدد', 'a failed look loses no count'),
      B('يأخذ ذاكرة أقل في البرنامج', 'it takes less memory in the program'),
      B('لا يعود إلى الصفر أبداً', 'it never goes back to zero'),
      B('يقول لك من هو العميل', 'it tells you who the customer is')
    ], B('القراءة القادمة تحمل كل ما جاء منذ السابقة. ومع رقم الدقيقة يختفي ما لم يُقرأ، ولا يلاحظ أحد.', 'The next look carries all that came since the last one. With a number for the minute, what was not read is gone, and nobody notices.')),
    T(B('ثلاثة أسماء على رقم واحد. اكتب ما يطبعه الكود.\n\n```python\ncouriers, results, cities = 3, 2, 50\nprint(couriers * results * cities)\n```', 'There are three labels on one number. Write what the code prints.\n\n```python\ncouriers, results, cities = 3, 2, 50\nprint(couriers * results * cities)\n```'), ['300'], B('كل اجتماع رقم محفوظ في الذاكرة. والآن تخيّل مكان المدن عشرين ألف عميل.', 'Each combination is a number that is kept in memory. Now imagine twenty thousand customers in place of the cities.'), {}, `couriers, results, cities = 3, 2, 50
print(couriers * results * cities)`),
    Q(B('أي هذه لا يصلح أن يكون label؟', 'Which of these is not fit to be a label?'), [
      B('بريد العميل', 'the mail address'),
      B('اسم شركة الشحن', 'the name of the courier'),
      B('رقم الحالة مثل 200 و503', 'the status, such as 200 or 503'),
      B('طريقة الدفع', 'how the order was paid')
    ], B('قيمه بلا نهاية، وهو بيانات شخصية أيضاً. مكانه علامة في السطر العريض، لا في الأرقام.', 'It has no end of values, and it is personal data, too. Its place is a mark in the wide line, and not among the numbers.')),
    T(B('مئة طلب في سلال تراكمية. كم طلباً زاد على 300؟ اكتب ما يطبعه الكود.\n\n```python\nbuckets = {100: 80, 300: 95, float("inf"): 100}      # up to this many ms\nprint(buckets[float("inf")] - buckets[300])\n```', 'A hundred requests in buckets that count up to an edge. How many took longer than 300? Write what the code prints.\n\n```python\nbuckets = {100: 80, 300: 95, float("inf"): 100}      # up to this many ms\nprint(buckets[float("inf")] - buckets[300])\n```'), ['5'], B('الكل ناقص ما انتهى في 300 أو أقل. وضعنا حداً عند الوعد، فلا تخمين.', 'All, minus those that were done in 300 or less. There is an edge at the promise, so there is no guess.'), {}, `buckets = {100: 80, 300: 95, float("inf"): 100}      # up to this many ms
print(buckets[float("inf")] - buckets[300])`),
    Q(B('مهمة النسخ الاحتياطي توقفت قبل أسبوع، ولم يصل أي خطأ. أي رقم كان يكشفها؟', 'The backup job stopped a week ago, and no error came. Which number would have shown it?'), [
      B('وقت آخر نهاية ناجحة', 'the time of the last good end'),
      B('عدد أخطاء المهمة اليوم', 'the number of errors of the job today'),
      B('متوسط الوقت الذي تأخذه', 'the mean time that it takes'),
      B('عدد المهام في الخادم', 'the number of jobs on the server')
    ], B('ما لا يعمل لا يخطئ. لكن وقت آخر نجاح يبقى في مكانه ويكبر عمره كل ساعة.', 'What does not run makes no errors. But the time of the last success stays where it is, and gets older each hour.')),
    Q(B('من سجّل أول أمس، هل تحسبه في «من عاد في الأسبوع الثاني»؟', 'Somebody signed up two days ago. Do you count this person in “who came back in week two”?'), [
      B('لا، فأسبوعه الثاني لم يأتِ', 'no, as week two has not come yet'),
      B('نعم، وتكتب أنه لم يعد', 'yes, as somebody who did not come back'),
      B('نعم، إن طلب مرتين في يومين', 'yes, if there were two orders in two days'),
      B('لا، لأنه ليس عميلاً بعد', 'no, as this is not a customer yet')
    ], B('لو حسبته لنزلت النسبة كلما جاء ناس جدد. يُحسب حين تمر عليه المدة كلها، سواء عاد أم لا.', 'If you did, the share would go down whenever new people come. Somebody is counted when the whole time is over, back or not.')),
    O(B('تبني مراقبة لموقع جديد. رتّب:', 'You build monitoring for a new site. Put in order what you do.'), [
      B('تسأل: ماذا يريد العميل من الموقع؟', 'ask what the customer wants from the site'),
      B('تقيس الخطوة الأخيرة التي توصله إليه', 'measure the last step that gives it to them'),
      B('تضيف الوقت والأخطاء وما ينفد', 'add time, errors and what is used up'),
      B('تضيف نبضاً لكل مهمة ليلية', 'add a heartbeat for each job of the night'),
      B('ترسم لوحة صغيرة لما بقي من أسئلة', 'draw a small board for the questions that are left')
    ], B('من يبدأ باللوحة يرسم ما هو سهل القياس. ومن يبدأ بالعميل يعرف أي رقم يهم.', 'Whoever begins with the board draws what is easy to measure. Whoever begins with the customer knows which number counts.'))
  ]
};
