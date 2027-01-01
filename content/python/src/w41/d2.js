// Python week 41, day 2 — the profiler: three numbers for each function, who has called it, what the profiler itself costs, photos in place of a diary, and a live program that stands still.
// Checked 2027-01-01 with Python 3.14.10 (here and in the page) and py-spy 0.4.4 on Windows: the numbers of lessons 1 to 5 are our own. Python 3.15 with profiling.sampling was read about in its documentation on that day, and not tried.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المراقب: من يأخذ الوقت؟', 'The watcher: who takes the time?'),
  goal: B('تجد الدالة التي تأخذ الوقت بأداة لا بتخمين، وتعرف من يستدعيها ولماذا، ومتى يكذب المراقب، وكيف تنظر إلى برنامج يعمل أو يقف على خادم بلا أن توقفه. ثم تصلح شيئاً واحداً، وتثبت ذلك.',
        'You find the function that takes the time with a tool and not by guessing, know who calls it and why, when the watcher does not tell the truth, and how to look at a program that runs or stands still on a server without stopping it. Then you repair one thing, and prove it.'),
  learn: [
    L(B('ثلاثة أرقام لكل دالة', 'Three numbers for each function'),
      B('أمس قلت أي **خطوة** تأخذ الوقت. اليوم: أي **دالة** داخل الخطوة؟ لا تضع ساعة حول كل واحدة منها. في بايثون مراقب جاهز اسمه `cProfile`، يكتب كل استدعاء في البرنامج كله. هذا هو الـ **profiler**.\n\nلا يحتاج كودك إلى أي تغيير:\n\n```\nuv run python -m cProfile -s tottime report.py\n```\n\nولكل دالة ثلاثة أرقام:\n\n| الرقم | اسمه | السؤال |\n|---|---|---|\n| كم مرة استُدعيت | `ncalls` | هل هذا العدد معقول؟ |\n| وقتها **وحدها** | `tottime` | من الذي يعمل؟ |\n| وقتها ومعها كل ما استدعته | `cumtime` | تحت من يضيع الوقت؟ |\n\n**اقرأ بهذا الترتيب:**\n\n1. رتّب بـ `tottime`. أول ثلاثة أسطر هي من يعمل حقاً.\n2. اسأل عند كل سطر عن `ncalls`. عندنا 1,500 طلب، و`strptime` استُدعيت 3,000 مرة. لماذا مرتين لكل طلب؟ لأن الترتيب يقرأ اليوم أيضاً.\n3. ثم `cumtime`، لترى الطريق إليها من فوق.\n\nفي المثال تأخذ `find` وحدها أكثر من غيرها. وهي الحلقة التي تعرفها منذ أمس: كل طلب أمام كل العملاء. و`strptime` مفاجأة: قراءة تاريخ واحد سريعة، وقراءة 3,000 تاريخ تأخذ نصف الوقت تقريباً. `date.fromisoformat` تقرأ الشكل نفسه أسرع بكثير.\n\n**والمفاجأة هي الفائدة.** لو عرفت الجواب قبل أن تقيس، لما احتجت إلى القياس. ومعظم الناس يخمنون خطأً.',
        'Yesterday you said which **step** takes the time. Today: which **function** inside of it? Do not put a clock around each of them. Python comes with a watcher named `cProfile`, which writes down each call in the whole program. This is a **profiler**.\n\nYour code does not have to change at all:\n\n```\nuv run python -m cProfile -s tottime report.py\n```\n\nAnd there are three numbers for each function:\n\n| The number | Its name | The question |\n|---|---|---|\n| how often it was called | `ncalls` | is this number reasonable? |\n| its time **by itself** | `tottime` | who is working? |\n| its time with all that it has called | `cumtime` | below whom does the time go? |\n\n**Read it in this order:**\n\n1. Sort by `tottime`. The first three lines are those who really work.\n2. Ask about `ncalls` at each line. We have 1,500 orders, and `strptime` was called 3,000 times. Why twice for each order? Because the sorting reads the day, too.\n3. Then `cumtime`, to see the way to it from above.\n\nIn the example `find` takes more by itself than any other. It is the loop that you have known since yesterday: each order against all customers. And `strptime` is a surprise: to read one date is fast, and to read 3,000 dates takes about half of the time. `date.fromisoformat` reads the same form much faster.\n\n**And the surprise is the use of it.** If you knew the answer before you measured, you would not have to measure. Most people guess wrong.'),
      `import cProfile
import pstats
from datetime import datetime


def find(customers, number):
    for customer in customers:
        if customer["number"] == number:
            return customer


def day(text):
    return datetime.strptime(text, "%Y-%m-%d")


def line(order, customers):
    return f"{day(order['day']):%d.%m.} {find(customers, order['customer'])['name']}: {order['riyals']}"


def report(orders, customers):
    lines = [line(order, customers) for order in sorted(orders, key=lambda order: day(order["day"]))]
    return "\\n".join(lines)


customers = [{"number": i, "name": f"customer {i}"} for i in range(1500)]
orders = [{"customer": i * 7 % 1500, "day": f"2026-12-{i % 28 + 1:02}", "riyals": i % 90} for i in range(1500)]

watch = cProfile.Profile()
watch.enable()
report(orders, customers)
watch.disable()

print(f"{'calls':>8}{'by itself':>11}{'with all below':>16}   function")
found = pstats.Stats(watch).get_stats_profile()
rows = sorted(found.func_profiles.items(), key=lambda row: -row[1].tottime)
for name, row in rows[:9]:
    print(f"{row.ncalls:>8}{row.tottime * 1000:>8.0f} ms{row.cumtime * 1000:>13.0f} ms   {name}")`,
      B('رتّب سامي الجدول بـ `cumtime`، وفي أوله `main`: مئة في المئة. قال: «`main` بطيئة». كل شيء تحت `main`. هذا الرقم يقول أين تنزل، و`tottime` يقول أين تتوقف.', 'Sami sorted the table by `cumtime`, and at its top stood `main`, with a hundred percent. “`main` is slow”, was the finding. Everything is below `main`. This number tells you where to go down, and `tottime` tells you where to stop.'), { run: 1 }),
    L(B('من يعمل ليس دائماً المذنب', 'Who works is not always to blame'),
      B('في أول الجدول `clean`: سطر واحد ينظف اسماً. هل نجعلها أسرع؟ ربما تكسب الثلث، بكود أصعب.\n\nاسأل أولاً: **من يستدعيها، وكم مرة؟**\n\n```\nFunction        was called by...\nclean      <-   25200    same\n                  200    label\n```\n\nمئتا اسم في الفاتورة، و25,200 تنظيف! `price_of` تمر على قائمة الأسعار كلها، و`same` تنظف **الاسمين** في كل مقارنة. الاسم نفسه يُنظف مئة وخمسين مرة، والنتيجة نفسها كل مرة.\n\n`clean` بريئة. المذنب فوقها بطابقين.\n\n| ما يقوله `ncalls` | ماذا تفعل |\n|---|---|\n| العدد معقول، والدالة بطيئة | اجعلها أسرع، أو وزّعها |\n| العدد أكبر بكثير من عدد الأشياء | اصعد إلى من يستدعيها، واستدعها أقل |\n\nوالثاني هو الحال في معظم الأحيان، والمكسب فيه أكبر بكثير. بعد الإصلاح: 350 استدعاءً، والمجموع نفسه بالضبط.\n\n**وهذا رقم تستطيع أن تختبره.** الوقت يتحرك من يوم إلى يوم، وعدد الاستدعاءات لا يتحرك. اختبار يقول «لا أكثر من 400 استدعاء لـ `clean` مع 200 اسم» يعمل على كل حاسوب، ويصير أحمر في اليوم الذي تعود فيه الحلقة.\n\n**والآن قِس مرة أخرى.** بعد كل إصلاح يصير غيره في الأول. وأحياناً يكفيك ما وصلت إليه.',
        'At the top of the table stands `clean`: one line that tidies up a name. Shall we make it faster? You might win a third, with code that is harder to read.\n\nAsk first: **who calls it, and how often?**\n\n```\nFunction        was called by...\nclean      <-   25200    same\n                  200    label\n```\n\nTwo hundred names on the invoice, and 25,200 cleanings! `price_of` walks through the whole list of prices, and `same` cleans **both** names at each comparison. The same name is cleaned a hundred and fifty times, with the same result each time.\n\n`clean` is innocent. The one to blame is two floors above it.\n\n| What `ncalls` says | What you do |\n|---|---|\n| the number is reasonable, and the function is slow | make it faster, or share out its work |\n| the number is far larger than the number of things | go up to those who call it, and call it less often |\n\nIt is the second one most of the time, and there is much more to win. After the repair: 350 calls, and exactly the same sum.\n\n**And this is a number that you can test.** The time moves from day to day, and the number of calls does not. A test that says “no more than 400 calls of `clean` for 200 names” works on every computer, and goes red on the day on which the loop comes back.\n\n**And now measure once more.** After each repair another one stands at the top. And sometimes what you have got is enough.'),
      `import cProfile
import io
import pstats
import re


def clean(text):
    return re.sub(r"\\s+", " ", text).strip().casefold()


def same(a, b):
    return clean(a) == clean(b)


def price_of(name, prices):
    for known, price in prices:
        if same(known, name):
            return price
    return None


def invoice(names, prices):
    return sum(price_of(name, prices) or 0 for name in names)


def label(name):
    return clean(name).upper()


def morning(names, prices):
    labels = [label(name) for name in names]
    return len(labels), invoice(names, prices)


prices = [(f"  Coffee   No {i} ", i) for i in range(150)]
names = [f"coffee no {i % 150}" for i in range(200)]
watch = cProfile.Profile()
before = watch.runcall(morning, names, prices)

out = io.StringIO()
stats = pstats.Stats(watch, stream=out).strip_dirs()
stats.sort_stats("tottime").print_stats(4)
stats.print_callers("clean")
print("\\n".join(text.rstrip() for text in out.getvalue().splitlines() if "(" in text or "was called by" in text))


def invoice_better(names, prices):
    known = {clean(name): price for name, price in reversed(prices)}      # reversed: the first one wins, as before
    return sum(known.get(clean(name), 0) for name in names)


def count(work, *values):
    watch = cProfile.Profile()
    answer = watch.runcall(work, *values)
    return answer, pstats.Stats(watch).get_stats_profile().func_profiles["clean"].ncalls


print("\\nbefore:", *count(invoice, names, prices), " after:", *count(invoice_better, names, prices), " (the sum, and the calls of clean)")`,
      B('أعاد عمر كتابة `clean` بلا تعبير نمطي، وصارت أسرع بالثلث، ونسيت المسافات الخاصة بين الكلمات. فلم تجد فاتورتان سعرهما. وكان يكفي أن ينظف كل اسم مرة واحدة، بلا لمس `clean`.', 'Omar wrote `clean` anew without the regular expression. It was faster by a third, and forgot the special spaces between words, so two invoices did not find their price. It would have been enough to clean each name once, and not to touch `clean` at all.'), { run: 1 }),
    L(B('المراقب نفسه يكلف', 'The watcher itself costs something'),
      B('`cProfile` تكتب سطراً عند دخول كل دالة وعند خروجها. الدالة الكبيرة لا تلاحظ ذلك. أما الدالة التي تعمل جزءاً من عشرة ملايين من الثانية، فالكتابة عنها أطول منها.\n\nفي المثال نصفان: ستون ألف استدعاء صغير، وعمل واحد كبير. قِسناهما بالساعة وبالمراقب:\n\n| | الاستدعاءات الصغيرة | من المجموع |\n|---|---|---|\n| الساعة | 5 ميلي ثانية | 6% |\n| المراقب | 21 ميلي ثانية | 19% |\n\nفي الصفحة يكون الفرق أكبر. فالمراقب **يبالغ في ذنب الدوال الصغيرة** التي تُستدعى كثيراً. وهو على عكس ذلك لا يرى ما في داخل `sorted` أو pandas: هذه عنده استدعاء واحد مدمج.\n\n**ثلاث قواعد:**\n\n1. **استعمل المراقب لتعرف أين، والساعة لتعرف كم.** رقم «قبل وبعد» يأتي دائماً من الساعة، بلا مراقب.\n2. لا تجعل دالة صغيرة «تختفي» لأنها في أول الجدول. اسأل الساعة أولاً: كم يأخذ كل هذا بدونها؟\n3. لا تشغّله طوال الوقت على خادم يستعمله الناس. برنامجنا عن التقرير أخذ 3.5 ثانية وحده، و4.7 مع `cProfile`.\n\n**وفي برنامج ينتظر؟** الوقت هنا وقت الحائط. الدالة التي تنتظر قاعدة البيانات تظهر بوقتها كله، وهذا ما تريد. لكن في `asyncio` ينتقل البرنامج بين المهام، والانتظار لا يظهر عند من ينتظر. هناك ضع ساعة حول الخطوات كما في الأمس.',
        '`cProfile` writes a line when each function is entered, and another when it is left. A large function does not notice this. But for a function that works for a ten-millionth of a second, the writing takes longer than the work.\n\nThe example has two halves: sixty thousand small calls, and one large piece of work. We measured them with the clock and with the watcher:\n\n| | The small calls | Part of the whole |\n|---|---|---|\n| the clock | 5 milliseconds | 6% |\n| the watcher | 21 milliseconds | 19% |\n\nIn the page the difference is larger still. So the watcher **makes small functions look worse than they are** if they are called often. On the other hand it does not see what goes on inside of `sorted` or pandas: to it this is a single built-in call.\n\n**Three rules:**\n\n1. **Use the watcher to learn where, and the clock to learn how much.** A number “before and after” always comes from the clock, without a watcher.\n2. Do not make a small function “disappear” because it stands at the top of the table. Ask the clock first: how long does all of this take without it?\n3. Do not let it run all the time on a server that people use. Our program with the report took 3.5 seconds by itself, and 4.7 with `cProfile`.\n\n**And in a program that waits?** The time here is that of the wall. A function that waits for the database shows up with all of its time, and this is what you want. But with `asyncio` the program moves between tasks, and the waiting does not show up with the one who waits. There, put a clock around the steps as you did yesterday.'),
      `import cProfile
import pstats
import time


def vat(price):
    return price * 115 // 100


def many_small(prices):
    total = 0
    for price in prices:
        total += vat(price)
    return total


def one_large(prices):
    return sum(sorted(prices * 12)[::2])


def part_by_clock(prices):
    best = []
    for work in (many_small, one_large):
        times = []
        for _ in range(5):
            start = time.perf_counter()
            work(prices)
            times.append(time.perf_counter() - start)
        best.append(min(times))
    return best


def part_by_profiler(prices):
    found = []
    for work in (many_small, one_large):
        watch = cProfile.Profile()
        watch.runcall(work, prices)
        found.append(pstats.Stats(watch).get_stats_profile().func_profiles[work.__name__].cumtime)
    return found


prices = [i * 7919 % 10_007 for i in range(60_000)]
for name, (small, large) in (("the clock", part_by_clock(prices)), ("the profiler", part_by_profiler(prices))):
    print(f"{name:<13} many small calls {small * 1000:6.1f} ms   one large {large * 1000:6.1f} ms   the small ones are {small / (small + large):.0%} of it")`,
      B('كتبت سارة حساب الضريبة في أربعة أماكن بدل دالة واحدة، لأن `vat` كانت في أول الجدول. كسبت ثلاثة أجزاء من ألف من الثانية. وحين تتغير النسبة يوماً ما، سيتذكر أحدهم ثلاثة أماكن.', 'Sara wrote the VAT in four places in place of one function, as `vat` stood at the top of the table. It saved three thousandths of a second. When the rate changes one day, somebody will remember three of the places.'), { run: 1 }),
    L(B('صور بدل اليوميات', 'Photos in place of a diary'),
      B('هناك طريقة ثانية. بدل أن نكتب كل دخول وخروج، ننظر من الخارج مئة مرة في الثانية ونلتقط صورة: من يعمل الآن، ومن استدعاه؟ هذا **sampling**.\n\nإذا ظهرت `find` في 55 صورة من كل مئة، فهي تأخذ نحو 55% من الوقت. لا أحد قاسها، بل رأيناها كثيراً.\n\n| | اليوميات (`cProfile`) | الصور (`py-spy`) |\n|---|---|---|\n| ماذا تعرف | كل استدعاء بعدده | نسبة الوقت، تقريباً |\n| ماذا تكلف البرنامج | كثيراً مع الدوال الصغيرة | لا شيء تقريباً |\n| برنامج يعمل الآن | لا | نعم، من رقمه |\n| ما لا تراه | داخل المكتبات المدمجة | ما هو أقصر من المسافة بين صورتين |\n\n**والرسم** اسمه **flame graph**. كل اسم شريط، وعرضه عدد الصور التي ظهر فيها، وتحته من استدعاهم. في المثال ترسمه بالحروف. اقرأ العرض فقط: العريض الذي لا أحد تحته هو من يعمل.\n\n**كم هو دقيق؟** كأي عينة (الأسبوع 39): في نصف المثال الثاني نعرف الحقيقة، وهي 17.4%. بخمسين صورة جاءت النتيجة بين 4% و28%، وبألف صورة بين 14% و18%. فلا تبنِ على برنامج يعمل نصف ثانية، واتركه يعمل نصف دقيقة.\n\n**جربنا `py-spy` مع برنامجنا:** 3.5 ثانية وحده، ومعه الوقت نفسه. وقال: `find` في 61% من الصور، وقراءة اليوم في 26%.\n\n**في Windows مع venv** كان أول جواب `Failed to find python version`. السبب: `python.exe` في البيئة يبدأ بايثون الحقيقي كبرنامج ثانٍ. مع `--subprocesses` نجح.\n\n**ومن بايثون 3.15** توجد الصور في بايثون نفسها، في `profiling.sampling`. وصار اسم اليوميات `profiling.tracing`، و`cProfile` ما زال يعمل. لم نجربه هنا، والأوامر في القوالب من توثيقه.',
        'There is a second way. In place of writing down each entry and each exit, we look from outside a hundred times a second and take a photo: who is working now, and who has called it? This is **sampling**.\n\nIf `find` is in 55 of a hundred photos, it takes about 55% of the time. Nobody has measured it. We only saw it often.\n\n| | The diary (`cProfile`) | The photos (`py-spy`) |\n|---|---|---|\n| What you learn | each call, with its number | the share of the time, roughly |\n| What it costs the program | a lot with small functions | nearly nothing |\n| A program that is running now | no | yes, by its number |\n| What it does not see | the inside of built-in libraries | what is shorter than the time between two photos |\n\n**The picture** is named **flame graph**. Each name is a bar, as wide as the number of photos in which it was seen, and below it stand those that it has called. In the example you draw it with letters. Only read the width: a wide one with nobody below it is the one that works.\n\n**How exact is it?** Like any sample (week 39): in the second half of the example we know the truth, and it is 17.4%. With fifty photos the result was between 4% and 28%, and with a thousand between 14% and 18%. So do not build on a program that runs for half a second, and let it run for half a minute.\n\n**We tried `py-spy` with our program:** 3.5 seconds by itself, and the same with it. It said: `find` is in 61% of the photos, and the reading of the day in 26%.\n\n**On Windows with a venv** the first answer was `Failed to find python version`. The reason: the `python.exe` of the environment starts the real Python as a second program. With `--subprocesses` it worked.\n\n**From Python 3.15 on** the photos are a part of Python itself, in `profiling.sampling`. The diary is now named `profiling.tracing`, and `cProfile` still works. We have not tried it here, and the commands in the templates are from its documentation.'),
      `import random
from collections import Counter

# A morning, as it really was: (milliseconds, who was running, from the outside to the inside)
ONE_ORDER = [(1.9, "report > line > find"), (0.6, "report > line > day > strptime"), (0.04, "report > line > riyals"), (0.5, "report > line")]
morning = ONE_ORDER * 3000 + [(900, "report > chart > draw"), (350, "report > chart > save")]
whole = sum(ms for ms, _ in morning)


def photos(life, every, rng):
    """Looks at the program from time to time. It sees who is running, and never how often somebody was called."""
    seen, now, look = Counter(), 0.0, rng.random() * every
    for ms, stack in life:
        now += ms
        while look < now:
            seen[stack] += 1
            look += every * rng.uniform(0.5, 1.5)
    return seen


def flames(seen):
    """Each name gets all the photos in which it stands, and below it stand those that it has called."""
    wide = Counter()
    for stack, many in seen.items():
        names = stack.split(" > ")
        for deep in range(len(names)):
            wide[tuple(names[:deep + 1])] += many
    every = sum(seen.values())
    for names, many in sorted(wide.items()):
        print(f"{many / every:>6.1%}  {'  ' * (len(names) - 1)}{names[-1]:<{24 - 2 * len(names)}} {'█' * round(40 * many / every)}")


rng = random.Random(41)
seen = photos(morning, every=10, rng=rng)
print(f"{whole / 1000:.1f} seconds, and {seen.total():,} photos\\n")
flames(seen)

print("\\nHow sure is the share of \`day\`? Ten mornings each:")
truth = sum(ms for ms, stack in morning if "day" in stack) / whole
for every in (200, 50, 10, 2):
    shares = []
    for _ in range(10):
        seen = photos(morning, every, rng)
        shares.append(sum(many for stack, many in seen.items() if "day" in stack) / seen.total())
    print(f"  a photo each {every:>3} ms   from {min(shares):.1%} to {max(shares):.1%}   (the truth is {truth:.1%})")`,
      B('أخذ سامي صوراً من اختبار يعمل ثلث ثانية، بثلاث وثلاثين صورة. في المرة الأولى كانت `day` هي المذنبة، وفي الثانية `chart`. ليس البرنامج متقلباً، بل العينة صغيرة.', 'Sami took photos of a test that runs for a third of a second: thirty-three of them. At the first go `day` was to blame, and at the second it was `chart`. The program is not moody. The sample is small.'), { run: 1 }),
    L(B('برنامج حي واقف', 'A live program that stands still'),
      B('الساعة الثالثة ليلاً. مشغّل الطرود لم يرسل شيئاً منذ ساعة. لا خطأ في السجل، ولا معالج يعمل. أعد تشغيله، وسيعمل، ولن تعرف السبب أبداً.\n\n**قبل أن تعيد التشغيل، خذ صورة.** لا يحتاج البرنامج إلى أي استعداد لذلك:\n\n```\nuv run py-spy dump --pid 37948\n\nThread 36596 (idle): "MainThread"\n    ask_the_courier (stuck.py:7)\n    night (stuck.py:12)\n    <module> (stuck.py:22)\n```\n\nهذا ما رأيناه في تجربتنا. السطر الأول هو المكان الذي يقف فيه: السطر 7، وهو ينتظر جواباً من شركة الشحن. لم يكتب أحد مهلة لهذا الطلب، والشركة لم تجب ولم تقطع الاتصال.\n\n**صورة واحدة لا تكفي.** ربما مرّ هناك في تلك اللحظة فقط. خذ خمساً، بينها ثوانٍ:\n\n| خمس صور | يعني |\n|---|---|\n| السطر نفسه، و`idle` | ينتظر أحداً. من؟ وأين المهلة؟ |\n| أسطر مختلفة، و`active` | يعمل. إذن هو بطيء لا واقف |\n| السطر نفسه، و`active` | حلقة لا تنتهي، أو استدعاء واحد كبير |\n| خيطان، كل منهما عند `acquire` | كل منهما ينتظر قفل الآخر |\n\nالمثال يقرأ الصور ويعدّها. وهو يأخذ أعمق سطر **من ملفاتك**، فما فوقه من بايثون ينتظر من أجلك فقط.\n\n**احذر `--locals`.** تظهر معها قيم المتغيرات، وهذا مفيد جداً: رأينا رقم الطلب الذي يقف عنده. لكن بينها أسماء عملاء ومفاتيح أيضاً. لا ترسل هذه الصورة إلى أحد كما هي.\n\n**وفي Linux** قد تحتاج إلى `sudo`. لا يحق لأي برنامج أن ينظر في ذاكرة غيره، وهذا جيد.',
        'Three o\'clock at night. The worker for the parcels has not sent anything for an hour. There is no error in the log, and the processor is quiet. Start it again, and it will work, and you will never know why.\n\n**Before you start it again, take a photo.** The program does not have to be prepared for it:\n\n```\nuv run py-spy dump --pid 37948\n\nThread 36596 (idle): "MainThread"\n    ask_the_courier (stuck.py:7)\n    night (stuck.py:12)\n    <module> (stuck.py:22)\n```\n\nThis is what we saw in our trial. The first line is the place at which it stands: line 7, where it waits for an answer of the parcel company. Nobody had written a timeout for this request, and the company neither answered nor hung up.\n\n**One photo is not enough.** Perhaps it only came by there at this moment. Take five, with some seconds in between:\n\n| Five photos | It means |\n|---|---|\n| the same line, and `idle` | it waits for somebody. For whom? And where is the timeout? |\n| different lines, and `active` | it works. So it is slow, and does not stand still |\n| the same line, and `active` | a loop without an end, or one large call |\n| two threads, each of them at `acquire` | each waits for the lock of the other |\n\nThe example reads the photos and counts them. It takes the deepest line **of your own files**, as what stands above it belongs to Python, and only waits for you.\n\n**Be careful with `--locals`.** It also shows the values of the variables, and this is very useful: we saw the number of the order at which it stood. But names of customers and keys are among them, too. Do not send such a photo to anybody as it is.\n\n**On Linux** you may need `sudo`. Not every program may look into the memory of another one, and this is good.'),
      `import re
from collections import Counter

# five looks at a worker that has been quiet since three o'clock, as \`py-spy dump --pid 37948\` prints them
WAITS = """Thread 36596 (idle): "MainThread"
    readinto (socket.py:719)
    ask_the_courier (night.py:{line})
    send_all (night.py:31)
    <module> (night.py:58)
Thread 9360 (idle): "sign_of_life"
    sign_of_life (night.py:12)
    Thread.run (threading.py:1025)
"""
WORKS = """Thread 36596 (active): "MainThread"
    {name} (report.py:{line})
    <module> (report.py:90)
"""
OURS = ("night.py", "report.py")


def where(dump):
    """For each thread the deepest line that is ours. What is above it belongs to Python, and it only waits there."""
    places = {}
    for block in re.split(r"(?=^Thread )", dump, flags=re.M)[1:]:
        name = re.search(r'"(.+?)"', block)[1]
        for function, file, line in re.findall(r"^ +(.+?) \\((.+?):(\\d+)\\)", block, flags=re.M):
            if file in OURS:
                places[name] = f"{function}, {file} line {line}"
                break
    return places


def reading(dumps):
    looks = Counter(place for dump in dumps for place in where(dump).items())
    for (thread, place), many in looks.most_common():
        print(f"  {many} of {len(dumps)}   {thread:<13} {place}")


print("the quiet worker:")
reading([WAITS.format(line=17)] * 5)
print("a busy one:")
reading([WORKS.format(name=name, line=line) for name, line in (("price", 41), ("price", 44), ("round_up", 12), ("price", 41), ("total", 70))])`,
      B('أعاد عمر تشغيل المشغّل كل ليلة، أربعة أشهر، بجدول عند الثالثة والنصف. كان السبب سطراً واحداً بلا `timeout`. صورة واحدة قبل أول تشغيل كانت ستقول أي سطر.', 'For four months Omar started the worker again each night, with a schedule at half past three. The reason was one line without a `timeout`. One photo before the first new start would have said which line.'), { run: 1 })
  ],
  practice: [
    P('شغّل `python -m cProfile -s tottime` على البرنامج الذي كتبت عنه صفحة أمس.', 'Run `python -m cProfile -s tottime` on the program about which you wrote your page yesterday.', 'اقرأ عشرة أسطر فقط. هل في أولها ما توقعته؟ اكتب نعم أو لا بجانب سطر الأمس. «لا» هي الجواب المعتاد.', 'Read ten lines only. Is what you expected at the top? Write yes or no next to the line of yesterday. “No” is the usual answer.'),
    P('في `b1.py` استعمل قاموساً بدل `find`، وقِس مرة أخرى. ثم `date.fromisoformat` بدل `strptime`.', 'Use a dictionary in place of `find` in `b1.py`, and measure once more. Then `date.fromisoformat` in place of `strptime`.', 'بعد كل تغيير يصير غيره في أول الجدول. والنص الذي يخرج من `report` يجب أن يبقى نفسه حرفاً بحرف: قارنه.', 'After each change another one stands at the top. And the text that `report` gives has to stay the same to the letter: compare it.'),
    P('اختر من جدولك دالة عدد استدعاءاتها أكبر من عدد الأشياء عندك، واسأل `print_callers` عنها.', 'Pick a function of your table that was called more often than you have things, and ask `print_callers` about it.', 'اصعد حتى تجد الحلقة. غالباً طابق أو طابقان.', 'Go up until you find the loop. Mostly it is one floor or two.'),
    P('ثبّت `py-spy`، وخذ flame graph لبرنامج يعمل عشر ثوانٍ على الأقل.', 'Install `py-spy`, and take a flame graph of a program that runs for ten seconds at least.', 'افتح `flame.svg` في المتصفح واضغط على شريط عريض: يكبر ما تحته. إذا رأيت `Failed to find python version`، فأضف `--subprocesses`.', 'Open `flame.svg` in the browser and click on a wide bar: what is below it grows. If you see `Failed to find python version`, add `--subprocesses`.'),
    P('اكتب برنامجاً فيه `input()`، وشغّله، واسأله من نافذة ثانية بـ `py-spy dump`.', 'Write a program with an `input()` in it, run it, and ask it with `py-spy dump` from a second window.', 'السطر الذي فيه `input`، وحالته `idle`. الآن تعرف كيف يبدو الانتظار، قبل أن تحتاج إليه ليلاً.', 'The line with the `input`, and it is `idle`. Now you know what waiting looks like, before you need it at night.'),
    P('اكتب اختباراً يعدّ استدعاءات دالة واحدة بـ `runcall` و`get_stats_profile`، بحدّ أعلى.', 'Write a test that counts the calls of one function with `runcall` and `get_stats_profile`, with an upper limit.', 'أعد الحلقة القديمة لحظة: يصير الاختبار أحمر. والآن لن تعود في صمت.', 'Put the old loop back for a moment: the test goes red. Now it will not come back in silence.')
  ],
  drills: [
    D(B('اكتب `table(diary)`. `diary` قائمة أحداث بالترتيب: `("in", name, time)` و`("out", name, time)`، كما تكتبها `cProfile`. أعطِ قاموساً من الاسم إلى `(calls, own, all)`: كم مرة، ووقتها وحدها، ووقتها مع كل ما استدعته. لا توجد دالة تستدعي نفسها.', 'Write `table(diary)`. `diary` is a list of events in order: `("in", name, time)` and `("out", name, time)`, as `cProfile` writes them. Give a dictionary from a name to `(calls, own, all)`: how often, its time by itself, and its time with all that it has called. No function calls itself.'),
      `def table(diary):
    ...`,
      { test: `diary = [("in", "main", 0), ("in", "find", 2), ("out", "find", 5), ("in", "find", 6), ("in", "clean", 7), ("out", "clean", 9), ("out", "find", 10), ("out", "main", 12)]
assert table(diary) == {"main": (1, 5, 12), "find": (2, 5, 7), "clean": (1, 2, 2)}
assert table([]) == {} and table([("in", "a", 3), ("out", "a", 3)]) == {"a": (1, 0, 0)}
two = table([("in", "a", 0), ("in", "b", 1), ("out", "b", 2), ("out", "a", 3), ("in", "b", 3), ("out", "b", 7)])
assert two == {"a": (1, 2, 3), "b": (2, 5, 5)}` },
      [B('احتفظ بقائمة ممن في الداخل الآن: `[name, entered, below]`، و`below` مجموع أوقات من استدعتهم.', 'Keep a list of those who are inside now: `[name, entered, below]`, where `below` is the sum of the times of those that it has called.'), B('عند الخروج: `took = time - entered`، ووقتها وحدها `took - below`. ثم أضف `took` إلى `below` عند من فوقها، إن وُجد.', 'At the exit: `took = time - entered`, and its own time is `took - below`. Then add `took` to the `below` of the one above it, if there is one.')],
      `def table(diary):
    inside, rows = [], {}
    for what, name, time in diary:
        if what == "in":
            inside.append([name, time, 0])
            continue
        _, entered, below = inside.pop()
        took = time - entered
        calls, own, all_ = rows.get(name, (0, 0, 0))
        rows[name] = (calls + 1, own + took - below, all_ + took)
        if inside:
            inside[-1][2] += took
    return rows`),
    D(B('اكتب `to_blame(calls, things)`. `calls` قاموس من اسم الدالة إلى قاموس `{caller: times}`. و`things` عدد الأشياء (مثل الطلبات). أعطِ قائمة من `(name, caller, a_thing)` لكل دالة استُدعيت **أكثر من مرتين** لكل شيء في المجموع، مع أكثر من استدعاها، وكم مرة لكل شيء (المجموع مقسوماً على `things`، مقرباً إلى منزلة). الأكثر أولاً، والمتساويان بالاسم.', 'Write `to_blame(calls, things)`. `calls` is a dictionary from the name of a function to a dictionary `{caller: times}`. `things` is how many things there are (such as orders). Give a list of `(name, caller, a_thing)` for each function that was called **more than twice** for each thing in total, with the one who has called it most, and how often for each thing (the total divided by `things`, rounded to one place). The most first, and equal ones by name.'),
      `def to_blame(calls, things):
    ...`,
      { test: `calls = {"clean": {"same": 25_200, "label": 200}, "same": {"price_of": 12_600}, "label": {"morning": 200}, "price_of": {"invoice": 200}, "day": {"sort": 200, "line": 200}}
assert to_blame(calls, 200) == [("clean", "same", 127.0), ("same", "price_of", 63.0)]
assert to_blame(calls, 100) == [("clean", "same", 254.0), ("same", "price_of", 126.0), ("day", "sort", 4.0)]
assert to_blame({"b": {"x": 9}, "a": {"y": 4, "z": 5}}, 3) == [("a", "z", 3.0), ("b", "x", 3.0)]
assert to_blame({}, 5) == []` },
      [B('المجموع: `sum(callers.values())`. والأكثر استدعاءً: `max(callers, key=callers.get)`.', 'The total is `sum(callers.values())`. The one who calls most is `max(callers, key=callers.get)`.'), B('عند التساوي تعطي `max` الأول، وهذا ما يريده الاختبار.', 'With equal ones `max` gives the first one, which is what the test wants.')],
      `def to_blame(calls, things):
    found = []
    for name, callers in calls.items():
        total = sum(callers.values())
        if total > 2 * things:
            found.append((name, max(callers, key=callers.get), round(total / things, 1)))
    return sorted(found, key=lambda row: (-row[2], row[0]))`),
    D(B('اكتب `flame(photos)`. `photos` قائمة نصوص مثل `"report;line;find"`، واحدة لكل صورة. أعطِ قاموسين: `wide` من الاسم إلى نسبة الصور التي ظهر فيها (مرة واحدة في الصورة حتى لو تكرر)، و`works` من الاسم إلى نسبة الصور التي كان فيها الأخير. نسب مئوية صحيحة مقربة بـ `round`.', 'Write `flame(photos)`. `photos` is a list of texts such as `"report;line;find"`, one for each photo. Give two dictionaries: `wide` from a name to the percentage of the photos in which it was seen (once for a photo, also if it is in it twice), and `works` from a name to the percentage of the photos in which it was the last one. Whole percentages, rounded with `round`.'),
      `def flame(photos):
    ...`,
      { test: `photos = ["report;line;find"] * 6 + ["report;line"] * 1 + ["report;chart"] * 3
wide, works = flame(photos)
assert wide == {"report": 100, "line": 70, "find": 60, "chart": 30} and works == {"find": 60, "line": 10, "chart": 30}
wide, works = flame(["walk;walk;walk", "walk;read"])
assert wide == {"walk": 100, "read": 50}, "a function that calls itself counts once for a photo"
assert works == {"walk": 50, "read": 50} and flame([]) == ({}, {})` },
      [B('`set(photo.split(";"))` تعدّ كل اسم مرة واحدة.', '`set(photo.split(";"))` counts each name once.'), B('`Counter` مرتين، ثم اقسم على `len(photos)`.', 'Two times a `Counter`, and then divide by `len(photos)`.')],
      `from collections import Counter

def flame(photos):
    wide, works = Counter(), Counter()
    for photo in photos:
        names = photo.split(";")
        wide.update(set(names))
        works[names[-1]] += 1
    share = lambda seen: {name: round(100 * many / len(photos)) for name, many in seen.items()}
    return share(wide), share(works)`),
    D(B('اكتب `state(looks)`. `looks` قائمة صور لخيط واحد، كل منها `(line, busy)`: رقم السطر، وهل كان يعمل. أقل من ثلاث صور: `"look again"`. السطر نفسه في كلها وكلها لا تعمل: `"waits at line N"`. السطر نفسه وكلها تعمل: `"a loop at line N"`. والباقي: `"works"` إذا كان يعمل في نصف الصور على الأقل، وإلا `"mostly waits"`.', 'Write `state(looks)`. `looks` is a list of photos of one thread, each of them `(line, busy)`: the number of the line, and whether it was working. Fewer than three photos: `"look again"`. The same line in all of them and none is working: `"waits at line N"`. The same line and all are working: `"a loop at line N"`. Otherwise `"works"` if it works in at least half of the photos, and else `"mostly waits"`.'),
      `def state(looks):
    ...`,
      { test: `assert state([(7, False)] * 5) == "waits at line 7" and state([(41, True)] * 3) == "a loop at line 41"
assert state([(7, False)] * 2) == "look again" and state([]) == "look again"
assert state([(1, True), (2, True), (9, False)]) == "works" and state([(1, True), (2, False), (9, True), (4, False)]) == "works"
assert state([(1, True), (2, False), (2, False)]) == "mostly waits"
assert state([(7, False), (7, True), (7, False)]) == "mostly waits", "the same line, but it works from time to time"` },
      [B('`lines = {line for line, _ in looks}` و`busy = sum(b for _, b in looks)`.', '`lines = {line for line, _ in looks}` and `busy = sum(b for _, b in looks)`.'), B('`busy in (0, len(looks))` مع سطر واحد يجمع الحالتين الأوليين.', '`busy in (0, len(looks))` with a single line covers the first two cases.')],
      `def state(looks):
    if len(looks) < 3:
        return "look again"
    lines = {line for line, _ in looks}
    busy = sum(works for _, works in looks)
    if len(lines) == 1 and busy in (0, len(looks)):
        return f"{'a loop' if busy else 'waits'} at line {looks[0][0]}"
    return "works" if busy >= len(looks) / 2 else "mostly waits"`),
    D(B('الدالة `totals` صحيحة وبطيئة: تستدعي `clean` لكل طلب مع كل سعر. اكتبها لتعطي الجواب نفسه، وتستدعي `clean` مرة واحدة على الأكثر لكل طلب ولكل سعر. إذا تكرر اسم في `prices`، فالأول يفوز. واسم بلا سعر يُحسب 0.', 'The function `totals` is right and slow: it calls `clean` for each order with each price. Write it so that it gives the same answer, and calls `clean` once at most for each order and for each price. If a name is in `prices` twice, the first one wins. A name without a price counts as 0.'),
      `def totals(orders, prices, clean):
    result = {}
    for customer, product, pieces in orders:
        for name, price in prices:
            if clean(name) == clean(product):
                result[customer] = result.get(customer, 0) + price * pieces
                break
        else:
            result.setdefault(customer, 0)
    return result`,
      { test: `calls = []
def clean(text):
    calls.append(text)
    return " ".join(text.split()).casefold()
prices = [(f"Coffee {i}", i) for i in range(50)] + [("coffee  7", 999), ("Filter", 10)]
orders = [("Reem", "COFFEE 7", 2), ("Fahad", "tea", 3), ("Reem", " filter ", 1), ("Maha", "coffee 49", 1), ("Reem", "coffee 7", 1)]
assert totals(orders, prices, clean) == {"Reem": 31, "Fahad": 0, "Maha": 49}
assert len(calls) <= len(orders) + len(prices), f"clean was called {len(calls)} times"
assert totals([], prices, clean) == {} and totals([("Reem", "x", 1)], [], clean) == {"Reem": 0}` },
      [B('ابنِ القاموس مرة واحدة قبل الحلقة: `known.setdefault(clean(name), price)` تترك الأول.', 'Build the dictionary once before the loop: `known.setdefault(clean(name), price)` leaves the first one in.'), B('ثم `known.get(clean(product), 0)` لكل طلب.', 'Then `known.get(clean(product), 0)` for each order.')],
      `def totals(orders, prices, clean):
    known = {}
    for name, price in prices:
        known.setdefault(clean(name), price)
    result = {}
    for customer, product, pieces in orders:
        result[customer] = result.get(customer, 0) + known.get(clean(product), 0) * pieces
    return result`)
  ],
  code: [
    C(B('اليوميات: cProfile من الطرفية', 'The diary: cProfile from the terminal'), `# with your own program, from the terminal
#   uv run python -m cProfile -s tottime report.py            the table, sorted by the time of the function itself
#   uv run python -m cProfile -o morning.prof report.py       keep it, and ask later:
import pstats

stats = pstats.Stats("morning.prof").strip_dirs()
stats.sort_stats("tottime").print_stats(10)                # who works?
stats.print_callers("clean")                               # who has called it, and how often?
stats.sort_stats("cumulative").print_stats("report")       # only names with “report” in them`, { show: 1 }),
    C(B('الصور: py-spy، وما في بايثون 3.15', 'The photos: py-spy, and what Python 3.15 has'), `# uv add --dev py-spy
#
# photos of a whole run, as a picture that you open in the browser
#   uv run py-spy record --subprocesses -o flame.svg -- python report.py
#
# photos of a program that is running now. 37948 is its number: Task Manager, tab Details, or \`ps aux\` on Linux
#   uv run py-spy record --pid 37948 --duration 30 -o flame.svg
#   uv run py-spy top --pid 37948
#
# one look: in which line does it stand, in each thread?
#   uv run py-spy dump --pid 37948
#
# from Python 3.15 on the same is built in, with nothing to install. Both programs need the same Python, such as 3.15
#   python -m profiling.sampling run --flamegraph -o flame.html report.py
#   python -m profiling.sampling attach --flamegraph -d 30 -o flame.html 37948
#   python -m profiling.sampling dump 37948`, { show: 1 }),
    C(B('مراقبة دالة واحدة', 'Watch a single function'), `import cProfile
import functools
import pstats


def watched(work, most=10):
    """For one function in the middle of a large program: @watched above it, one run, and take it out again."""
    @functools.wraps(work)
    def around(*args, **more):
        watch = cProfile.Profile()
        try:
            return watch.runcall(work, *args, **more)
        finally:
            pstats.Stats(watch).strip_dirs().sort_stats("tottime").print_stats(most)
    return around`, { show: 1 })
  ],
  words: [
    W('profiler', 'برنامج يراقب أين يذهب الوقت', 'a program that watches where the time goes', 'The profiler shows that the sorting is not the problem.'),
    W('call stack', 'من استدعى من، حتى هذا السطر', 'who has called whom, down to this line', 'The call stack shows how we got here.'),
    W('caller', 'الدالة التي استدعت غيرها', 'the function that has called another one', 'Ask who the caller is before you change anything.'),
    W('to sample', 'يأخذ عينات على فترات', 'to take a look from time to time', 'It samples the program a hundred times a second.'),
    W('to attach', 'يتصل ببرنامج يعمل', 'to connect to a program that is running', 'You can attach to the worker without a new start.'),
    W('idle', 'لا يعمل الآن، بل ينتظر', 'not working at the moment, but waiting', 'All threads are idle, so who are they waiting for?')
  ],
  read: [
    R('profiling: Python profilers', 'https://docs.python.org/3/library/profiling.html', 'اقرأ الجدول الذي يقارن الطريقتين. هذه صفحة بايثون 3.15، وفيها متى تأخذ الصور ومتى اليوميات.', 'Read the table that compares the two ways. This is the page of Python 3.15, and it says when to take photos and when to keep a diary.'),
    R('py-spy', 'https://github.com/benfred/py-spy', 'اقرأ `record` و`top` و`dump`، ثم السؤال عن الصلاحيات في Linux وDocker.', 'Read `record`, `top` and `dump`, and then the question about the rights on Linux and in Docker.')
  ],
  challenge: B('عد إلى برنامج الأمس، وإلى السطر «أبدأ بـ …، لأن …». شغّل المراقب، واكتب تحته ما وجدت. ثم أصلح شيئاً واحداً فقط: الأول في الجدول، أو من يستدعيه كثيراً. قارن الجواب القديم والجديد حرفاً بحرف، ثم قِس بالساعة قبل وبعد. واكتب اختباراً يعدّ الاستدعاءات، فلا تعود الحلقة. توقف إذا وصلت إلى الهدف الذي كتبته أمس، حتى لو كان في الجدول ما يغريك.',
        'Go back to the program of yesterday, and to the line “I begin with …, because …”. Run the watcher, and write below it what you have found. Then repair one thing only: the first one of the table, or the one that calls it so often. Compare the old answer and the new one to the letter, and then measure before and after with the clock. Write a test that counts the calls, so that the loop does not come back. Stop if you have reached the goal that you wrote down yesterday, even if there is something in the table that tempts you.'),
  quiz: [
    Q(B('300 اسم في الفواتير. أين تبدأ؟\n\n```text\nncalls  tottime  cumtime  function\n     1     0.01     9.80  main\n   300     0.20     9.60  invoice\n 90000     8.90     9.10  clean\n```', 'There are 300 names on the invoices. Where do you begin?\n\n```text\nncalls  tottime  cumtime  function\n     1     0.01     9.80  main\n   300     0.20     9.60  invoice\n 90000     8.90     9.10  clean\n```'), [
      B('عند من يستدعي `clean` 300 مرة لكل اسم', 'with who calls `clean` 300 times for a name'),
      B('في `main`، فوقتها الكلي هو الأكبر', 'in `main`, as it has the largest time in total'),
      B('في `clean`، نكتبها من جديد لتصير أسرع', 'in `clean`, which we write anew to be faster'),
      B('في `invoice`، فهي أبطأ في كل استدعاء', 'in `invoice`, as each call of it is slower')
    ], B('90,000 استدعاء لـ 300 اسم. كل اسم يُنظف من جديد مع كل سعر. استدعها أقل قبل أن تجعلها أسرع.', '90,000 calls for 300 names. Each name is cleaned anew with each price. Call it less often before you make it faster.')),
    T(B('`own` وقت كل دالة وحدها. اكتب ما يطبعه الكود: `cumtime` لـ `find`.\n\n```python\nown = {"main": 1, "find": 7, "clean": 4}\nbelow = {"main": ["find"], "find": ["clean"], "clean": []}\nwhole = lambda name: own[name] + sum(whole(other) for other in below[name])\nprint(whole("find"))\n```', '`own` is the time of each function by itself. Write what the code prints: the `cumtime` of `find`.\n\n```python\nown = {"main": 1, "find": 7, "clean": 4}\nbelow = {"main": ["find"], "find": ["clean"], "clean": []}\nwhole = lambda name: own[name] + sum(whole(other) for other in below[name])\nprint(whole("find"))\n```'), ['11'], B('7 لها وحدها، و4 لـ `clean` التي تستدعيها، فالمجموع 11.', '7 by itself, and 4 for the `clean` that it calls. So it is 11 in total.'), {}, `own = {"main": 1, "find": 7, "clean": 4}
below = {"main": ["find"], "find": ["clean"], "clean": []}
whole = lambda name: own[name] + sum(whole(other) for other in below[name])
print(whole("find"))`),
    Q(B('من أين يأتي رقم «قبل وبعد» الذي تكتبه في التقرير؟', 'Where does the number “before and after” in your report come from?'), [
      B('من الساعة، بلا مراقب', 'from the clock, without a watcher'),
      B('من `cumtime` في `cProfile`', 'from `cumtime` in `cProfile`'),
      B('من عرض الشريط في الرسم', 'from the width of a bar in the picture'),
      B('من مجموع عمود `tottime`', 'from the sum of the column `tottime`')
    ], B('المراقب يكلف، وأكثر مع الدوال الصغيرة. يقول لك أين، ولا يقول كم.', 'The watcher costs something, and more with small functions. It tells you where, and not how much.')),
    T(B('مئة صورة. في كم منها `count`؟ اكتب ما يطبعه الكود.\n\n```python\nphotos = ["main;read"] * 30 + ["main;count;add"] * 50 + ["main;count"] * 20\nprint(sum("count" in photo.split(";") for photo in photos))\n```', 'A hundred photos. In how many of them is `count`? Write what the code prints.\n\n```python\nphotos = ["main;read"] * 30 + ["main;count;add"] * 50 + ["main;count"] * 20\nprint(sum("count" in photo.split(";") for photo in photos))\n```'), ['70'], B('50 مع `add` تحتها، و20 وهي تعمل بنفسها. فعرض شريطها 70%.', '50 with `add` below it, and 20 in which it works by itself. So its bar is 70% wide.'), {}, `photos = ["main;read"] * 30 + ["main;count;add"] * 50 + ["main;count"] * 20
print(sum("count" in photo.split(";") for photo in photos))`),
    Q(B('في flame graph شريط عريض جداً، وتحته شريط آخر بالعرض نفسه. من الذي يعمل؟', 'In a flame graph there is a very wide bar, and below it another one of the same width. Who is working?'), [
      B('الذي تحته، أو من تحته أيضاً', 'the one below it, or one below that'),
      B('الأعلى، فهو الأكبر في الرسم', 'the upper one, as it is the largest in the picture'),
      B('كلاهما، نصف الوقت لكل منهما', 'both, for half of the time each'),
      B('لا أحد، فالبرنامج كان ينتظر', 'nobody, as the program was waiting')
    ], B('العلوي في كل الصور لأنه استدعى الآخر. انزل حتى تجد عريضاً لا أحد تحته.', 'The upper one is in all photos as it has called the other. Go down until you find a wide one with nobody below it.')),
    Q(B('مشغّل واقف منذ ساعة. ما أول ما تفعله؟', 'A worker has been standing still for an hour. What do you do first?'), [
      B('خمس صور بـ `py-spy dump`', 'five photos with `py-spy dump`'),
      B('أعيد تشغيله، ثم أقرأ السجل', 'start it anew, and then read the log'),
      B('أشغّله من جديد تحت `cProfile`', 'run it anew under `cProfile`'),
      B('أزيد ذاكرة الخادم، ثم أنتظر', 'give the server more memory, and wait')
    ], B('بعد التشغيل الجديد يختفي الدليل. والصورة تأخذ ثانية، ولا توقف البرنامج إلا لحظة.', 'After a new start the evidence is gone. A photo takes a second, and holds up the program for a moment only.')),
    Q(B('خمس صور: السطر نفسه، والحالة `idle`. ماذا تبحث عنه في الكود؟', 'Five photos: the same line, and it is `idle`. What do you look for in the code?'), [
      B('انتظار بلا مهلة', 'a wait without a timeout'),
      B('حلقة بلا نهاية', 'a loop without an end'),
      B('قائمة تكبر بلا حد', 'a list that grows and grows'),
      B('دالة تستدعي نفسها', 'a function that calls itself')
    ], B('الحلقة تظهر `active`. و`idle` في السطر نفسه تعني أنه ينتظر أحداً لا يجيب.', 'A loop would show up as `active`. `idle` at the same line means that it waits for somebody who does not answer.')),
    O(B('رتّب إصلاح دالة بطيئة.', 'Put the repair of a slow function in order.'), [
      B('شغّل المراقب، ورتّب بـ `tottime`', 'Run the watcher, and sort by `tottime`'),
      B('اسأل `ncalls`: هل العدد معقول؟', 'Ask `ncalls`: is the number reasonable?'),
      B('اصعد إلى من يستدعيها', 'Go up to the one who calls it'),
      B('غيّر شيئاً واحداً، وقارن الجواب', 'Change one thing, and compare the answer'),
      B('قِس بالساعة بلا مراقب', 'Measure with the clock, without the watcher'),
      B('اكتب اختباراً يعدّ الاستدعاءات', 'Write a test that counts the calls')
    ], B('الاختبار في النهاية يحفظ ما كسبته. بدونه تعود الحلقة بعد شهرين، ولا يلاحظ أحد.', 'The test at the end keeps what you have won. Without it the loop comes back in two months, and nobody notices.')),
    Q(B('متى تختار `cProfile`، لا الصور؟', 'When do you take `cProfile`, and not the photos?'), [
      B('حين أريد عدد الاستدعاءات بالضبط', 'when I need the exact number of calls'),
      B('حين يعمل البرنامج على خادم الآن', 'when the program is running on a server now'),
      B('حين تكون الدوال صغيرة وكثيرة جداً', 'when there are very many small functions'),
      B('حين يكون البرنامج واقفاً لا يتحرك', 'when the program stands still')
    ], B('الصور تعطي نسباً فقط. والعدد الصحيح هو ما تكتب به اختباراً يعمل على كل حاسوب.', 'Photos only give shares. The exact number is what you can build a test on that works on every computer.'))
  ]
};
