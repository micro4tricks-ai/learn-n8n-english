// Python week 27, day 1 — waiting or computing: two clocks, workers and a plan, the GIL, what you can win at most, and doing less first.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('انتظار أم حساب؟', 'Waiting, or computing?'),
  goal: B('تعرف لماذا برنامجك بطيء قبل أن تسرّعه، وتحسب ما تكسبه من العمل على أشياء كثيرة معاً، وتختار الأداة من سؤال واحد.',
    'You know why your program is slow before you make it faster, work out what you win from doing many things at once, and choose the tool with a single question.'),
  learn: [
    L(B('ساعتان، لا واحدة', 'Two clocks, and not one'),
      B('برنامج يأخذ دقيقة. ماذا يفعل فيها؟ أحد أمرين:\n\n| | ينتظر | يحسب |\n|---|---|---|\n| مثال | رد من الشبكة، قاعدة بيانات، قرص | صور، ضغط، مقارنة نصوص، حلقات أرقام |\n| المعالج | شبه نائم | يعمل بأقصاه |\n| الاسم | **I/O-bound** | **CPU-bound** |\n\nوالفرق يحدد كل ما بعده: من ينتظر يستطيع أن ينتظر مئة شيء معاً. ومن يحسب لا يستطيع أن يحسب شيئين بيد واحدة.\n\n**لا تخمّن، قِس بساعتين:**\n\n- `time.perf_counter()`: الوقت كما تراه على الحائط.\n- `time.process_time()`: الوقت الذي عمل فيه المعالج لبرنامجك.\n\n```\nwall, cpu = time.perf_counter(), time.process_time()\nwork()\nwall, cpu = time.perf_counter() - wall, time.process_time() - cpu\n```\n\nإن كان المعالج 3 ثوان من 60، فالباقي انتظار. وإن تساويا، فهو حساب. المثال جُرّب على حاسوبي. وفي المتصفح الساعتان واحدة، فشغّله عندك.',
        'A program takes a minute. What does it do in that minute? One of two things:\n\n| | It waits | It computes |\n|---|---|---|\n| Example | an answer from the network, a database, a disk | pictures, zipping, comparing texts, loops of numbers |\n| The processor | nearly asleep | works as hard as it can |\n| The name | **I/O-bound** | **CPU-bound** |\n\nThe difference decides all that follows: who waits can wait for a hundred things at once. Who computes cannot compute two things with one hand.\n\n**Do not guess, measure with two clocks:**\n\n- `time.perf_counter()`: the time as you see it on the wall.\n- `time.process_time()`: the time that the processor worked for your program.\n\n```\nwall, cpu = time.perf_counter(), time.process_time()\nwork()\nwall, cpu = time.perf_counter() - wall, time.process_time() - cpu\n```\n\nIf the processor has 3 seconds of the 60, the rest is waiting. If the two are equal, it is computing. The example ran on my computer. In the browser the two clocks are one, so run it on yours.'),
      `import time

def ask_the_network():
    time.sleep(0.8)                              # stands in for a slow answer

def add_up():
    sum(i * i for i in range(12_000_000))

for work in (ask_the_network, add_up):
    wall, cpu = time.perf_counter(), time.process_time()
    work()
    wall, cpu = time.perf_counter() - wall, time.process_time() - cpu
    print(f"{work.__name__:16} wall {wall:.1f}  processor {cpu:.1f}  ->", "waiting" if cpu < wall / 2 else "computing")

# ask_the_network  wall 0.8  processor 0.0  -> waiting
# add_up           wall 1.5  processor 1.3  -> computing`,
      B('سمعت أن «بايثون بطيئة» فأعدت كتابة حلقة التقرير بمكتبة سريعة. عمل أسبوع، والتقرير ما زال يأخذ أربع دقائق: كانت ثلاث دقائق ونصف منها انتظاراً لردود الواجهة.', 'You heard that “Python is slow”, and wrote the loop of the report again with a fast library. A week of work, and the report still takes four minutes: three and a half of them were waiting for the API.'), { show: 1 }),
    L(B('عمّال على قائمة أعمال', 'Workers on a list of jobs'),
      B('كلمتان تختلطان كثيراً:\n\n- **التزامن** (concurrency): أكثر من عمل **مفتوح** في الوقت نفسه. طباخ واحد وضع الأرز على النار، ويقطع السلطة وهو ينتظر.\n- **التوازي** (parallelism): أكثر من عمل **يُنفّذ** في اللحظة نفسها. طباخان يقطعان معاً.\n\nلمن ينتظر يكفي التزامن. ولمن يحسب لا ينفع إلا التوازي.\n\nوفي الحالتين الصورة واحدة: قائمة أعمال، وعدد من العمّال، ومن فرغ أخذ التالي. فتستطيع أن **تحسب الوقت قبل أن تكتب شيئاً**، كما في المثال.\n\nوترى فيه ثلاثة أشياء:\n\n1. من عامل إلى خمسة: خمس مرات أسرع تقريباً.\n2. بعد عدد معين لا فائدة: **لا ينتهي العمل قبل أطول مهمة فيه**.\n3. ترتيب المهام مهم: إن جاءت الطويلة أخيراً، وقف الجميع ينتظرونها. ابدأ بالطويلة إن عرفتها.',
        'Two words that are often mixed up:\n\n- **Concurrency**: more than one job is **open** at the same time. One cook has the rice on the fire, and cuts the salad while waiting.\n- **Parallelism**: more than one job is **being done** at the same moment. Two cooks, both cutting.\n\nFor waiting, concurrency is enough. For computing, only parallelism helps.\n\nIn both cases the picture is the same: a list of jobs, a number of workers, and whoever is free takes the next. So you can **work out the time before you write anything**, as in the example.\n\nYou see three things in it:\n\n1. From one worker to five: about five times as fast.\n2. After a certain number nothing is won: **the work does not end before its longest job**.\n3. The order matters: if the long one comes last, everybody stands and waits for it. Start with the long ones, if you know them.'),
      `import heapq

def finish(seconds, workers):
    """When is all of it done, if whoever is free takes the next job?"""
    free_at = [0] * workers                      # when each worker is free
    for job in seconds:
        start = heapq.heappop(free_at)           # the one who is free first
        heapq.heappush(free_at, start + job)
    return max(free_at)

pages = [2] * 60 + [30]                          # sixty quick pages, and a slow one at the end
for workers in (1, 5, 10, 20, 60):
    print(f"{workers:3} workers: {finish(pages, workers):4} s,",
          f"with the long one first: {finish(sorted(pages, reverse=True), workers):4} s")`,
      B('رفعت عدد العمّال من عشرة إلى مئة فلم يتغير شيء، فرفعته إلى ألف. كانت صفحة واحدة تأخذ ثلاثين ثانية. ولم تكسب إلا أن الخدمة حظرتك.', 'You raised the number of workers from ten to a hundred, and nothing changed, so you raised it to a thousand. One page took thirty seconds. All that you won was a ban from the service.'), { run: 1 }),
    L(B('قفل بايثون: الـ GIL', 'The lock of Python: the GIL'),
      B('في بايثون العادية قفل واحد كبير اسمه **GIL**: خيط واحد فقط ينفذ كود بايثون في اللحظة الواحدة، ولو كان عندك ستة عشر معالجاً.\n\nلكن من ينتظر الشبكة أو القرص **يترك القفل** حتى يأتي الرد. لذلك هذه الأرقام من حاسوبي، والعمل نفسه ثماني مرات:\n\n| ثمانية أعمال | واحد بعد الآخر | 4 خيوط | 4 عمليات |\n|---|---|---|---|\n| انتظار نصف ثانية | 4.0 ث | 1.0 | 1.6 |\n| حساب | 6.1 ث | 5.4 | 2.1 |\n\nالخيوط قسمت الانتظار على أربعة، ولم تنفع الحساب. و**العملية** (process) برنامج بايثون كامل، له قفله وذاكرته، فتعمل حقاً مع غيرها. وثمنها أن تبدأ وأن تُنقل إليها البيانات.\n\n**هل انتهى زمن القفل؟** لبايثون نسخة ثانية بلا قفل (free-threaded)، صارت مدعومة رسمياً من 3.14. لكنها تُثبَّت وحدها، وليست ما عندك حين تكتب `python`، وبعض المكتبات لم تستعد لها. اسأل بايثون نفسها، كما في المثال.\n\nوانتبه: القفل يحمي بايثون من الداخل، **لا بياناتك**. سترى ذلك غداً.',
        'Ordinary Python has one big lock, named the **GIL**: only one thread runs Python code at any moment, even if you have sixteen processors.\n\nBut whoever waits for the network or the disk **lets go of the lock** until the answer comes. Hence these numbers from my computer, for the same work eight times:\n\n| Eight jobs | One after another | 4 threads | 4 processes |\n|---|---|---|---|\n| waiting half a second | 4.0 s | 1.0 | 1.6 |\n| computing | 6.1 s | 5.4 | 2.1 |\n\nThe threads divided the waiting by four, and did nothing for the computing. A **process** is a whole Python program with its own lock and its own memory, and so it really works at the same time as others. The price: it has to start, and the data have to be carried to it.\n\n**Is the time of the lock over?** Python has a second build without the lock (free-threaded), and since 3.14 it is officially supported. But it is installed by itself, it is not what you get when you type `python`, and some libraries are not ready for it. Ask Python itself, as in the example.\n\nAnd take care: the lock protects the inside of Python, and **not your data**. You will see that tomorrow.'),
      `import sys
import sysconfig

print("Python", sys.version.split()[0])
print("the lock is on:", sys._is_gil_enabled())
print("a build that can do without it:", bool(sysconfig.get_config_var("Py_GIL_DISABLED")))`,
      B('قرأت أن «الخيوط لا تنفع في بايثون»، فكتبت برنامج تنزيل الفواتير بعمليات. أخذ كل منها أربعين ميغابايت من الذاكرة، ولم يصبح أسرع من الخيوط بثانية. القفل لا يمس من ينتظر.', 'You read that “threads are no use in Python”, and wrote the program that downloads the invoices with processes. Each took forty megabytes of memory, and it was not a second faster than threads. The lock does not touch whoever waits.'), { run: 1 }),
    L(B('كم تكسب على الأكثر؟', 'How much can you win at most?'),
      B('تقرير يأخذ 100 ثانية: 80 منها طلبات تستطيع أن تعملها معاً، و20 عمل لا يُقسم (قراءة الملف، ثم الجمع، ثم الكتابة).\n\nمع عدد لا نهائي من العمّال تصير الثمانون صفراً، وتبقى **العشرون**. أي خمس مرات أسرع، لا أكثر، مهما دفعت.\n\n```\nأسرع بـ  =  1 ÷ (ما لا يُقسم + ما يُقسم ÷ العمّال)\n```\n\nتسمى هذه **قاعدة أمدال**. وفيها درسان:\n\n1. قبل أن تبدأ، اعرف الجزء الذي يُقسم. إن كان نصف الوقت، فالحد هو الضعف.\n2. بعد أول تسريع، الجزء الباقي هو البطيء. قِس **ثانية** قبل أن تزيد العمّال.\n\nولا تنس أن الطرف الآخر له حد أيضاً: خدمة تعطيك عشرة طلبات في الثانية تعطي الألف في مئة ثانية، ولو كان عندك خمسون عاملاً.',
        'A report takes 100 seconds: 80 of them are requests that you can do together, and 20 are work that cannot be divided (reading the file, then the sums, then the writing).\n\nWith endless workers the eighty become zero, and the **twenty** stay. So: five times as fast and no more, whatever you pay.\n\n```\nfaster by  =  1 ÷ (what cannot be divided + what can ÷ workers)\n```\n\nThis is called **Amdahl’s law**. It has two lessons:\n\n1. Before you begin, know which part can be divided. If it is half of the time, the limit is twice as fast.\n2. After the first gain, the other part is the slow one. Measure **again** before you add workers.\n\nAnd do not forget that the other side has a limit too: a service that gives you ten requests a second gives a thousand in a hundred seconds, even if you have fifty workers.'),
      `def faster(can_share, workers):
    """can_share: the part of the time that can be divided, from 0 to 1"""
    return 1 / ((1 - can_share) + can_share / workers)

print("workers " + "".join(f"{f'{part:.0%} shared':>13}" for part in (0.5, 0.8, 0.95)))
for workers in (2, 5, 10, 50, 1000):
    print(f"{workers:7} " + "".join(f"{faster(part, workers):12.1f}x" for part in (0.5, 0.8, 0.95)))

def seconds(requests, each, workers, per_second):
    return max(requests * each / workers, requests / per_second)

for workers in (1, 5, 50):
    print(workers, "workers, ten a second allowed:", seconds(1000, 0.5, workers, 10), "s")`,
      B('سرّعت الطلبات من ثمانين ثانية إلى ثمان، وأمضيت يومين تنزل بها إلى أربع. والتقرير من 28 إلى 24. كانت العشرون الباقية قراءة ملف إكسل يمكن أن تُقرأ مرة واحدة.', 'You brought the requests down from eighty seconds to eight, and spent two days to get them to four. The report went from 28 to 24. The other twenty were an Excel file that was read again and again, where once was enough.'), { run: 1 }),
    L(B('الأسرع ألا تعمل: ثم اختر', 'The fastest is not to do it: and then choose'),
      B('قبل أي خيط أو عملية، خمسة أسئلة أرخص منها كلها:\n\n1. **هل أطلب ما عندي؟** ذاكرة مؤقتة (الأسبوع 25).\n2. **هل أطلب واحداً واحداً؟** واجهات كثيرة تعطي مئة سجل في طلب واحد.\n3. **هل أفتح اتصالاً جديداً كل مرة؟** `Session` واحدة توفر كثيراً.\n4. **هل البحث في `list`؟** اجعلها `set` أو قاموساً، وفي SQL فهرساً.\n5. **هل أطلب ما تغير فقط؟** علامة المزامنة (الأسبوع 13).\n\nوإن بقي بطيئاً، فالاختيار سؤال واحد:\n\n| العمل | الأداة | اليوم |\n|---|---|---|\n| ينتظر، والمكتبة عادية (`requests`، Excel) | خيوط | 2 |\n| يحسب بكود بايثون | عمليات | 3 |\n| ينتظر مئات الأشياء، والمكتبة `async` | asyncio | 4 و5 |\n| أرقام في جداول | pandas أو numpy، بلا شيء من هذا | |\n\nوإن كان العمل يأخذ عشر ثوان مرة في الليل، فاتركه. **برنامج بسيط ينتهي أفضل من برنامج سريع لا يفهمه أحد.**',
        'Before any thread or process, five questions that are cheaper than all of them:\n\n1. **Am I asking for what I have?** A cache (week 25).\n2. **Am I asking one by one?** Many APIs give a hundred records in one request.\n3. **Do I open a new connection each time?** A single `Session` saves a lot.\n4. **Do I search in a `list`?** Make it a `set` or a dictionary, and in SQL an index.\n5. **Do I ask only for what changed?** The sync mark (week 13).\n\nIf it is still slow, choosing is one question:\n\n| The work | The tool | Day |\n|---|---|---|\n| waits, with an ordinary library (`requests`, Excel) | threads | 2 |\n| computes in Python code | processes | 3 |\n| waits for hundreds of things, with an `async` library | asyncio | 4 and 5 |\n| numbers in tables | pandas or numpy, and none of these | |\n\nAnd if the work takes ten seconds once a night, leave it. **A simple program that ends is better than a fast one that nobody understands.**'),
      `from math import ceil

ids = [f"P{n % 400}" for n in range(1000)]        # what the report asks for, one line after another
one = 0.4                                         # seconds for one request

plans = {
    "one by one": len(ids) * one,
    "each product once": len(set(ids)) * one,
    "fifty in a request": ceil(len(set(ids)) / 50) * one,
    "one by one, 10 workers": len(ids) * one / 10,
}
for name, seconds in plans.items():
    print(f"{name:24}{seconds:7.1f} s")`,
      B('كتبت برنامجاً بخمسين خيطاً يسأل عن كل منتج وحده. وفي صفحة التوثيق، بعد سطرين: `GET /products?ids=...` حتى مئتي منتج. طلبان كانا يكفيان.', 'You wrote a program with fifty threads that asks for each product by itself. Two lines further down in the documentation: `GET /products?ids=...`, up to two hundred products. Two requests would have done.'), { run: 1 })
  ],
  practice: [
    P('ضع الساعتين حول أبطأ برنامج عندك. كم في المئة منه انتظار؟', 'Put the two clocks around the slowest program that you have. How much of it is waiting?', 'الانتظار = 1 − وقت المعالج ÷ وقت الحائط. وفي برامج الأتمتة غالباً فوق 90٪.', 'The waiting is 1 − processor ÷ wall. For automation it is mostly more than 90%.'),
    P('شغّل المثال الثاني بقائمتك أنت: ثوانٍ تقريبية لعشر مهام من عملك. عند أي عدد من العمّال تقف الفائدة؟', 'Run the second example with a list of your own: rough seconds for ten jobs of your work. At which number of workers is there nothing more to win?', 'عند مجموع الثواني ÷ أطول مهمة، تقريباً.', 'At the sum of the seconds ÷ the longest job, more or less.'),
    P('افتح مدير المهام في ويندوز وشغّل حلقة حساب طويلة. كم في المئة من المعالج تأخذ؟', 'Open the Task Manager of Windows, and run a long loop of sums. How much of the processor does it take?', 'نحو 100 ÷ عدد المعالجات: معالج واحد مشغول والباقي ينتظر.', 'About 100 ÷ the number of processors: one is busy, and the others wait.'),
    P('اكتب أجزاء تقريرك وثوانيها، وضع علامة عند ما لا يُقسم. ثم احسب أقصى تسريع ممكن.', 'Write down the parts of a report of yours with their seconds, and mark what cannot be divided. Then work out the most that you can win.', 'المجموع ÷ ما لا يُقسم. إن خرج أقل من 2 فابحث عن طريق آخر.', 'The sum ÷ what cannot be divided. If that is less than 2, look for another way.'),
    P('ابحث في توثيق أكثر واجهة تستعملها عن كلمتي `batch` و`limit`.', 'In the documentation of the API that you use most, search for the words `batch` and `limit`.', 'الأولى توفر طلبات، والثانية تقول كم عاملاً مسموحاً لك.', 'The first saves requests, and the second says how many workers you may have.'),
    P('اسأل بايثون عندك: `python -c "import os; print(os.process_cpu_count())"`.', 'Ask your Python: `python -c "import os; print(os.process_cpu_count())"`.', 'هذا هو الحد المعقول لعدد العمليات غداً وبعده، لا لعدد الخيوط.', 'This is the sensible limit for processes in the coming days, and not for threads.')
  ],
  drills: [
    D(B('اكتب `kind(wall, cpu)`: يعيد `"waiting"` إن كان المعالج أقل من 20٪ من وقت الحائط، و`"computing"` إن كان 80٪ أو أكثر، وإلا `"both"`. وعمل أقل من 0.01 ثانية يعيد `"too short"`.', 'Write `kind(wall, cpu)`: it returns `"waiting"` if the processor has less than 20% of the wall time, `"computing"` from 80% on, and otherwise `"both"`. Work of less than 0.01 seconds returns `"too short"`.'),
      `def kind(wall, cpu):
    return "waiting" if cpu < wall else "computing"
`,
      { test: `assert kind(60, 3) == "waiting"
assert kind(10, 9.9) == "computing"
assert kind(10, 5) == "both"
assert kind(10, 2) == "both", "20% is not less than 20%"
assert kind(10, 8) == "computing", "80% counts as computing"
assert kind(0.005, 0) == "too short"
assert kind(0, 0) == "too short", "no division by zero"
assert kind(4, 15) == "computing", "more than one processor worked"` },
      [B('اسأل عن القصير أولاً، قبل القسمة.', 'Ask about the short one first, before you divide.'), '`part = cpu / wall`'],
      `def kind(wall, cpu):
    if wall < 0.01:
        return "too short"
    part = cpu / wall
    if part < 0.2:
        return "waiting"
    return "computing" if part >= 0.8 else "both"
`),
    D(B('اكتب `fewest_workers(seconds, limit)`: أقل عدد من العمّال تنتهي به القائمة (بترتيبها، ومن فرغ أخذ التالي) في `limit` ثانية أو أقل، أو `None` إن كان ذلك مستحيلاً.', 'Write `fewest_workers(seconds, limit)`: the smallest number of workers with which the list (in its order, whoever is free takes the next) is done in `limit` seconds or less, or `None` if that cannot be.'),
      `import heapq

def finish(seconds, workers):
    free_at = [0] * workers
    for job in seconds:
        heapq.heappush(free_at, heapq.heappop(free_at) + job)
    return max(free_at)

def fewest_workers(seconds, limit):
    return round(sum(seconds) / limit)
`,
      { test: `assert fewest_workers([2] * 60, 24) == 5
assert fewest_workers([2] * 60, 120) == 1
assert fewest_workers([2] * 60, 23) == 6, "five workers need 24 seconds"
assert fewest_workers([2, 2, 2, 30], 30) == 4, "the long one comes last, so it must start at once"
assert fewest_workers([5, 40, 5], 39) is None, "one job alone is longer"
assert fewest_workers([], 10) == 1` },
      [B('أطول مهمة وحدها تقرر هل هو ممكن.', 'The longest job alone decides whether it can be done.'), B('جرّب من 1 حتى عدد المهام، وتوقف عند أول عدد يكفي.', 'Try from 1 up to the number of jobs, and stop at the first that is enough.')],
      `import heapq

def finish(seconds, workers):
    free_at = [0] * workers
    for job in seconds:
        heapq.heappush(free_at, heapq.heappop(free_at) + job)
    return max(free_at)

def fewest_workers(seconds, limit):
    if seconds and max(seconds) > limit:
        return None
    for workers in range(1, len(seconds) + 1):
        if finish(seconds, workers) <= limit:
            return workers
    return 1
`),
    D(B('اكتب `best_gain(parts)`: قاموس فيه لكل جزء `(ثوانٍ, هل يُقسم)`. يعيد أقصى تسريع ممكن بعمّال لا نهاية لهم، برقم عشري واحد. و`inf` إن كان كل شيء يُقسم، و`1.0` إن كانت القائمة فارغة.', 'Write `best_gain(parts)`: a dictionary with `(seconds, can it be divided)` for each part. It returns the most that you can win with endless workers, with one decimal. `inf` if all of it can be divided, and `1.0` for an empty dictionary.'),
      `def best_gain(parts):
    return sum(parts)
`,
      { test: `assert best_gain({"requests": (80, True), "read": (15, False), "write": (5, False)}) == 5.0
assert best_gain({"a": (30, True), "b": (60, False)}) == 1.5
assert best_gain({"a": (10, False)}) == 1.0
assert best_gain({"a": (10, True)}) == float("inf")
assert best_gain({}) == 1.0
assert best_gain({"a": (100, True), "b": (3, False)}) == 34.3` },
      [B('الكل ÷ ما لا يُقسم.', 'The whole ÷ what cannot be divided.'), B('افحص الصفر قبل القسمة: مرتان.', 'Look for a zero before you divide: there are two cases.')],
      `def best_gain(parts):
    whole = sum(seconds for seconds, _ in parts.values())
    alone = sum(seconds for seconds, shared in parts.values() if not shared)
    if whole == 0:
        return 1.0
    return round(whole / alone, 1) if alone else float("inf")
`),
    D(B('السجل فيه سطر لكل خطوة: `"12.40 0.31 load orders"` (الحائط، ثم المعالج، ثم الاسم). اكتب `advice(lines)`: يعيد أبطأ خطوة مع النصيحة: ‏`"load orders: threads or asyncio"` إن كان المعالج أقل من نصف الحائط، وإلا `"...: processes, or a better algorithm"`. وإن كانت أبطأ خطوة أقل من ثانية: `"leave it"`.', 'The log has a line for each step: `"12.40 0.31 load orders"` (wall, then processor, then the name). Write `advice(lines)`: it returns the slowest step with advice: `"load orders: threads or asyncio"` if the processor has less than half of the wall time, otherwise `"...: processes, or a better algorithm"`. If the slowest step is below a second: `"leave it"`.'),
      `def advice(lines):
    return lines[0]
`,
      { test: `log = ["0.20 0.19 read settings", "12.40 0.31 load orders", "3.10 3.05 compare names"]
assert advice(log) == "load orders: threads or asyncio"
assert advice(log[::2]) == "compare names: processes, or a better algorithm"
assert advice(log[:1]) == "leave it"
assert advice(["9.5 1.0 a", "10.5 1.0 b"]) == "b: threads or asyncio", "numbers, and not texts"
assert advice([]) == "leave it"` },
      [B('`line.split(maxsplit=2)` تترك الاسم قطعة واحدة.', '`line.split(maxsplit=2)` leaves the name in one piece.'), B('قارن أرقاماً: النص `"9.5"` أكبر من `"10.5"`.', 'Compare numbers: as a text, `"9.5"` is greater than `"10.5"`.')],
      `def advice(lines):
    steps = []
    for line in lines:
        wall, cpu, name = line.split(maxsplit=2)
        steps.append((float(wall), float(cpu), name))
    if not steps or max(steps)[0] < 1:
        return "leave it"
    wall, cpu, name = max(steps)
    return f"{name}: " + ("threads or asyncio" if cpu < wall / 2 else "processes, or a better algorithm")
`),
    D(B('`names` ألف اسم و`blocked` خمسة آلاف، والدالة تقارن كل اسم بكل محظور. اكتبها بحيث لا تقارن أكثر من مرة لكل اسم، والناتج نفسه: الأسماء المحظورة بترتيبها، وبلا تكرار، مع إهمال حالة الحروف والمسافات في الطرفين.', 'There are a thousand `names` and five thousand `blocked`, and the function compares each name with each blocked one. Write it so that it looks only once for each name, with the same result: the blocked names in their order, without repeats, and without regard to capitals and to spaces at the ends.'),
      `def find_blocked(names, blocked):
    found = []
    for name in names:
        for bad in blocked:
            if name.strip().lower() == bad.strip().lower() and name.strip().lower() not in [f.strip().lower() for f in found]:
                found.append(name)
    return found
`,
      { test: `class Counted(str):
    looks = 0
    def strip(self, *a):
        Counted.looks += 1
        return str.strip(self, *a)
names = [Counted(f"user{n}") for n in range(1000)]
blocked = [Counted(f" USER{n} ") for n in range(990, 5990)]
assert find_blocked(names, blocked) == [f"user{n}" for n in range(990, 1000)]
assert Counted.looks <= 13_000, f"{Counted.looks:,} times: still a loop inside a loop"
assert find_blocked(["Sara", " sara", "Omar", "Huda "], ["SARA", "huda"]) == ["Sara", "Huda "]
assert find_blocked([], ["a"]) == [] and find_blocked(["a"], []) == []` },
      [B('نظّف المحظورين مرة واحدة في `set`.', 'Clean the blocked ones a single time, into a `set`.'), B('و`set` ثانية لما وجدته، كي لا يتكرر.', 'And a second `set` for those already found, so that none comes twice.')],
      `def find_blocked(names, blocked):
    bad = {name.strip().lower() for name in blocked}
    found, seen = [], set()
    for name in names:
        key = name.strip().lower()
        if key in bad and key not in seen:
            seen.add(key)
            found.append(name)
    return found
`)
  ],
  code: [
    C(B('قالب جاهز: الساعتان حول أي جزء', 'A ready template: the two clocks around any part'), `import time
from contextlib import contextmanager

@contextmanager
def measured(name, log=print):
    wall, cpu = time.perf_counter(), time.process_time()
    try:
        yield
    finally:
        wall, cpu = time.perf_counter() - wall, time.process_time() - cpu
        log(f"{wall:.2f} {cpu:.2f} {name}")

with measured("load orders"):
    time.sleep(0.05)
with measured("compare names"):
    sum(n * n for n in range(300_000))`),
    C(B('قالب جاهز: ماذا يحدث لو كان عندي أكثر؟', 'A ready template: what if I had more workers?'), `import heapq

def finish(seconds, workers):
    free_at = [0] * workers
    for job in sorted(seconds, reverse=True):     # the long ones first
        heapq.heappush(free_at, heapq.heappop(free_at) + job)
    return max(free_at)

mine = [4, 4, 9, 1, 1, 2, 12, 3, 3, 5]            # your jobs, in seconds
before = None
for workers in range(1, len(mine) + 1):
    now = finish(mine, workers)
    print(workers, "workers:", now, "s", "(nothing more to win)" if now == before else "")
    if now == before:
        break
    before = now`)
  ],
  words: [
    W('I/O-bound', 'بطيء لأنه ينتظر', 'Slow because it waits', 'The report is I/O-bound: the processor sleeps.'),
    W('CPU-bound', 'بطيء لأنه يحسب', 'Slow because it computes', 'Resizing pictures is CPU-bound.'),
    W('concurrency', 'أعمال مفتوحة في الوقت نفسه', 'Several jobs open at the same time', 'Concurrency is enough when you wait.'),
    W('parallelism', 'أعمال تنفذ في اللحظة نفسها', 'Several jobs done at the same moment', 'Parallelism needs more than one processor.'),
    W('GIL', 'قفل يسمح لخيط واحد بتنفيذ كود بايثون', 'The lock that lets one thread run Python code', 'The GIL is released while a thread waits.'),
    W('wall time', 'الوقت كما تراه على ساعة الحائط', 'The time that you see on the clock on the wall', 'The wall time is a minute, the processor worked for a second.')
  ],
  read: [
    R('Python glossary: global interpreter lock', 'https://docs.python.org/3/glossary.html#term-global-interpreter-lock', 'التعريف الرسمي للقفل، وما تقوله بايثون عن النسخة التي بلا قفل', 'The official words about the lock, and about the build without it'),
    R('Python HOWTO: free threading', 'https://docs.python.org/3/howto/free-threading-python.html', 'للاطلاع: كيف تعرف أي نسخة عندك، وما حدودها', 'For your interest: how to know which build you have, and its limits')
  ],
  challenge: B('خذ برنامجاً يعمل عندك كل يوم ويأخذ أكثر من دقيقة. قِس كل خطوة بالقالب الأول، واكتب جدولاً: الحائط، والمعالج، وهل تُقسم. ثم اكتب **رقماً واحداً** قبل أن تغير شيئاً: كم ثانية تتوقع بعد التسريع؟ ستقارنه في اليوم السادس.',
    'Take a program that you run every day and that takes more than a minute. Measure each step with the first template, and make a table: wall, processor, and can it be divided? Then write down **one number** before you change anything: how many seconds do you expect after the change? You will compare it on day six.'),
  quiz: [
    Q(B('وقت الحائط 60 ثانية، ووقت المعالج 3. ماذا تفعل بقية الوقت؟', 'The wall time is 60 seconds, and the processor time is 3. What is the rest?'), [B('انتظار لشيء خارج البرنامج', 'Waiting for something outside'), B('حساب داخل مكتبة سريعة', 'Computing inside of a fast library'), B('تنظيف الذاكرة بعد كل سطر', 'Clearing the memory after each line'), B('عمل خيوط أخرى في البرنامج', 'The work of other threads in it')], B('عمل المعالج لبرنامجك، بكل خيوطه، يُحسب في process_time. ما ليس فيه هو نوم أو انتظار.', 'All work of the processor for your program, in every thread, is in process_time. What is not in it is sleep or waiting.')),
    Q(B('ضغط ألف صورة يأخذ عشر دقائق والمعالج في أقصاه. ماذا تفعل أربعة خيوط لكود مكتوب ببايثون؟', 'Shrinking a thousand pictures takes ten minutes, with the processor at its limit. What do four threads do for code written in Python?'), [B('لا شيء يُذكر', 'Next to nothing'), B('أربع مرات أسرع', 'Four times as fast'), B('مرتين أسرع', 'Twice as fast'), B('ترفع خطأ من الـ GIL', 'They raise an error of the GIL')], B('خيط واحد يحسب في كل لحظة. والحل عمليات. وبعض المكتبات تترك القفل أثناء عملها، فقِس قبل أن تحكم.', 'One thread computes at a time. The cure is processes. Some libraries let go of the lock while they work, so measure before you judge.')),
    Q(B('عشر مهام، واحدة منها 40 ثانية والباقي ثانية لكل منها. ما أقل وقت ممكن بمئة عامل؟', 'Ten jobs: one takes 40 seconds and the others one second each. What is the shortest possible time with a hundred workers?'), [B('40 ثانية', '40 seconds'), B('49 ثانية', '49 seconds'), B('4.9 ثانية', '4.9 seconds'), B('ثانية واحدة', 'one second')], B('لا ينتهي العمل قبل أطول مهمة فيه. فقسّم الطويلة إن استطعت، أو ابدأ بها.', 'The work does not end before its longest job. Divide the long one if you can, or start with it.'), 'import heapq\nf = [0] * 100\nfor j in [40] + [1] * 9: heapq.heappush(f, heapq.heappop(f) + j)\nprint(max(f), "seconds")'),
    Q(B('90٪ من الوقت يُقسم. ما أقصى تسريع مهما زاد العمّال؟', '90% of the time can be divided. What is the most that you can win, with any number of workers?'), [B('10 مرات', '10 times'), B('90 مرة', '90 times'), B('9 مرات', '9 times'), B('بلا حد', 'no limit')], B('يبقى العُشر كما هو. الكل ÷ الباقي = 1 ÷ 0.1.', 'A tenth stays as it is. The whole ÷ the rest = 1 ÷ 0.1.'), 'print(round(1 / (1 - 0.9)), "times")'),
    Q(B('لماذا يترك الخيط الـ GIL حين يطلب صفحة من الشبكة؟', 'Why does a thread let go of the GIL when it asks the network for a page?'), [B('لا ينفذ كود بايثون وهو ينتظر', 'It runs no Python code while it waits'), B('لأن الشبكة لها قفل خاص بها', 'Because the network has a lock of its own'), B('كي يحفظ ما وصل على القرص', 'So that it can save to the disk'), B('لأن `requests` مكتوبة بلا قفل', 'Because `requests` is written without a lock')], B('القفل لمن ينفذ. والمنتظر نائم عند نظام التشغيل، فيعمل غيره.', 'The lock is for whoever runs. The one who waits is asleep in the operating system, and another one can work.')),
    Q(B('التقرير يسأل عن 1000 سطر فيها 200 منتج مختلف. ما أول شيء تفعله؟', 'A report asks about 1000 lines that have 200 different products. What do you do first?'), [B('تسأل عن كل منتج مرة', 'Ask once for each product'), B('عشرة خيوط على الألف', 'Ten threads for the thousand'), B('عملية لكل مئة سطر', 'A process for each hundred lines'), B('خادماً أسرع', 'A faster server')], B('خمس مرات أقل، بسطر واحد: set. ثم ابحث عن طلب يعطي مجموعة منتجات معاً. وبعدها فكر في الخيوط.', 'Five times less, with one line: a set. Then look for a request that gives a group of products. After that, think of threads.'), 'print("Ask once for each product" if len(set(n % 200 for n in range(1000))) == 200 else "no")'),
    T(B('أي دالة في `time` تعطي الوقت الذي عمل فيه المعالج لبرنامجك؟', 'Which function of `time` gives the time that the processor worked for your program?'), ['process_time', 'process_time()', 'time.process_time', 'time.process_time()'], B('والنوم لا يُحسب فيها. قارنها بـ perf_counter، فتعرف أينتظر برنامجك أم يحسب.', 'Sleep does not count in it. Compare it with perf_counter, and you know whether your program waits or computes.')),
    T(B('تقرير من 100 ثانية، 75 منها تُقسم. كم ثانية يأخذ بخمسة عمّال؟', 'A report of 100 seconds, of which 75 can be divided. How many seconds does it take with five workers?'), ['40', '40 s', '40 seconds'], B('25 لا تُقسم، و75 ÷ 5 = 15. فالمجموع أربعون، أي مرتين ونصف أسرع.', '25 cannot be divided, and 75 ÷ 5 = 15. That makes forty, two and a half times as fast.'), null, 'print(25 + 75 // 5)'),
    O(B('رتّب عملك مع برنامج بطيء.', 'Put in order what you do with a slow program.'), [B('قِس كل خطوة', 'Measure each step'), B('اسأل هل العمل لازم', 'Ask whether the work is needed'), B('اختر الأداة من نوع البطء', 'Choose the tool by the kind of slowness'), B('غيّر خطوة واحدة', 'Change one step'), B('قِس ثانية', 'Measure again')], B('من يبدأ بالأداة يسرّع شيئاً لا يلزم. ومن لا يقيس في النهاية لا يعرف هل كسب.', 'Who starts with the tool makes something faster that is not needed. Who does not measure at the end does not know what was won.'))
  ]
};
