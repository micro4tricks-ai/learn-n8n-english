// Python week 27, day 2 — threads: map, one failure among many, the lost update and the lock, share nothing, how many and how to stop.
// Checked 2026-12-30 with Python 3.14.10 here. Threads do not start in the page, so the examples that need them are shown with their real output.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الخيوط: انتظر عشرة أشياء معاً', 'Threads: wait for ten things at once'),
  goal: B('تسرّع برنامجاً ينتظر بثلاثة أسطر، ولا تضيع نتيجة بسبب خطأ واحد، وتعرف متى يفسد خيطان البيانات وكيف تمنع ذلك.',
    'You make a waiting program faster with three lines, lose no result to a single error, and know when two threads spoil the data and how to prevent it.'),
  learn: [
    L(B('ثلاثة أسطر: `ThreadPoolExecutor`', 'Three lines: `ThreadPoolExecutor`'),
      B('عندك دالة تسأل عن منتج واحد، وقائمة. البرنامج العادي:\n\n```\nresults = [ask(sku) for sku in skus]\n```\n\nوبعشرة خيوط:\n\n```\nwith ThreadPoolExecutor(max_workers=10) as pool:\n    results = list(pool.map(ask, skus))\n```\n\nالدالة **لم تتغير**، والقائمة لم تتغير، والنتائج **بترتيب الأسئلة** لا بترتيب الوصول. هذا هو سبب أن الخيوط أول أداة تجربها: المكتبات العادية مثل `requests` و`openpyxl` تعمل معها كما هي.\n\n- **`max_workers`**: عدد الخيوط. من ينتهي يأخذ التالي.\n- **نهاية `with`**: ينتظر البرنامج حتى تنتهي كلها.\n- **`list(...)`** مهمة: `map` تعطي مولداً، والخطأ يظهر حين تقرأ نتيجته، لا قبل ذلك.\n- قائمة من مليون عنصر؟ `map(ask, rows, buffersize=50)` (من 3.14) لا تقرأ منها إلا خمسين مقدماً.\n\nالخيوط لا تبدأ داخل المتصفح. انسخ المثال وشغّله على حاسوبك.',
        'You have a function that asks about one product, and a list. The ordinary program:\n\n```\nresults = [ask(sku) for sku in skus]\n```\n\nWith ten threads:\n\n```\nwith ThreadPoolExecutor(max_workers=10) as pool:\n    results = list(pool.map(ask, skus))\n```\n\nThe function **has not changed**, the list has not changed, and the results come **in the order of the questions**, not of the answers. This is why threads are the first tool to try: ordinary libraries such as `requests` and `openpyxl` work with them as they are.\n\n- **`max_workers`**: the number of threads. Whoever is done takes the next one.\n- **The end of the `with`**: the program waits until all of them are done.\n- **The `list(...)`** matters: `map` gives a generator, and an error shows when you read its result, not before.\n- A list of a million items? `map(ask, rows, buffersize=50)` (since 3.14) reads only fifty of them ahead.\n\nThreads do not start inside the browser. Copy the example, and run it on your computer.'),
      `import time
from concurrent.futures import ThreadPoolExecutor

def ask(sku):
    time.sleep(0.2)                              # stands in for requests.get(...)
    return sku, len(sku) * 10

skus = [f"P{n}" for n in range(40)]

start = time.perf_counter()
slow = [ask(sku) for sku in skus]
print(f"one by one: {time.perf_counter() - start:.1f} s")

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=10) as pool:
    fast = list(pool.map(ask, skus))
print(f"ten threads: {time.perf_counter() - start:.1f} s, the same result: {fast == slow}")

# one by one: 8.0 s
# ten threads: 0.8 s, the same result: True`,
      B('كتبت `pool.map(send, customers)` بلا `list` ولم تقرأ الناتج. فشلت كل الرسائل بسبب مفتاح قديم، وانتهى البرنامج بهدوء ورمز خروج صفر.', 'You wrote `pool.map(send, customers)` without a `list`, and never read the result. Every message failed because of an old key, and the program ended quietly, with exit code zero.'), { show: 1 }),
    L(B('خطأ واحد لا يأخذ معه الباقي', 'One error does not take the others with it'),
      B('عيب `map`: عند أول خطأ تتوقف **القراءة**، وتضيع نتائج نجحت. لمئة طلب تريد شيئاً آخر: كل ما نجح، وقائمة بما فشل.\n\n```\njobs = {pool.submit(ask, sku): sku for sku in skus}\nfor job in as_completed(jobs):\n    sku = jobs[job]\n    try:\n        done[sku] = job.result()\n    except ConnectionError as error:\n        failed[sku] = str(error)\n```\n\n- **`submit`** تبدأ عملاً واحداً وتعيد **`Future`**: وعداً بناتج لم يأت بعد. (مثل `promise` في الأسبوع 15.)\n- **`as_completed`** تعطي كل وعد **حين ينتهي**، الأسرع أولاً. فتستطيع أن تعرض التقدم.\n- **`job.result()`** تعيد الناتج، أو **ترفع الخطأ الذي وقع في الخيط**. إن لم تنادها فلن تعرف أبداً أنه فشل.\n- القاموس `jobs` يربط الوعد بسؤاله، لأن الترتيب ضاع.\n\nأمسك الأخطاء المتوقعة بأسمائها فقط. خطأ إملائي في كودك يجب أن يوقف البرنامج، لا أن يظهر مئة مرة في `failed`.',
        'The weak side of `map`: at the first error the **reading** stops, and results that worked are lost. With a hundred requests you want something else: all that worked, and a list of what did not.\n\n```\njobs = {pool.submit(ask, sku): sku for sku in skus}\nfor job in as_completed(jobs):\n    sku = jobs[job]\n    try:\n        done[sku] = job.result()\n    except ConnectionError as error:\n        failed[sku] = str(error)\n```\n\n- **`submit`** starts a single job and returns a **`Future`**: a promise of a result that is not there yet. (Like the `promise` of week 15.)\n- **`as_completed`** gives each of them **when it is done**, the fastest first. So you can show the progress.\n- **`job.result()`** returns the result, or **raises the error that happened in the thread**. If you never call it, you never learn that it failed.\n- The dictionary `jobs` ties the promise to its question, since the order is gone.\n\nCatch only the errors that you expect, by name. A wrong letter in your code should stop the program, and not show up a hundred times in `failed`.'),
      `import time
from concurrent.futures import ThreadPoolExecutor, as_completed

def ask(sku):
    time.sleep(0.05 * int(sku[1:]))
    if sku == "P3":
        raise ConnectionError("no answer")
    return 10 * int(sku[1:])

skus = ["P4", "P1", "P3", "P2"]
with ThreadPoolExecutor(4) as pool:
    try:
        print(list(pool.map(ask, skus)))
    except ConnectionError as error:
        print("with map, nothing is left:", error)

done, failed = {}, {}
with ThreadPoolExecutor(4) as pool:
    jobs = {pool.submit(ask, sku): sku for sku in skus}
    for number, job in enumerate(as_completed(jobs), 1):
        sku = jobs[job]
        try:
            done[sku] = job.result()
        except ConnectionError as error:
            failed[sku] = str(error)
        print(f"{number} of {len(jobs)}: {sku}")
print(done, failed)

# with map, nothing is left: no answer
# 1 of 4: P1
# 2 of 4: P2
# 3 of 4: P3
# 4 of 4: P4
# {'P1': 10, 'P2': 20, 'P4': 40} {'P3': 'no answer'}`,
      B('استعملت `map` لخمسمئة فاتورة، وفشلت الفاتورة 498. ضاعت النتائج كلها، وأعدت التشغيل، فأُنشئت 497 فاتورة مرتين.', 'You used `map` for five hundred invoices, and number 498 failed. All of the results were lost, you ran it again, and 497 invoices were made twice.'), { show: 1 }),
    L(B('خيطان وقيمة واحدة: التحديث الضائع', 'Two threads and one value: the lost update'),
      B('الخيوط تشترك في الذاكرة. وهذا السطر ثلاث خطوات لا واحدة:\n\n```\nstock["P1"] = stock["P1"] - 1     # اقرأ، اطرح، اكتب\n```\n\nخيط يقرأ 10. وقبل أن يكتب، يقرأ آخر: 10 أيضاً. يكتب الاثنان 9. **بيعتان، ونقص واحد.** اسم هذا **حالة سباق** (race condition)، وأسوأ ما فيها أنها لا تحدث كل مرة: بعشرة خيوط بقي عندي 8 مرة، و4 في الثانية، والصحيح صفر.\n\nالمثال يعيدها ببطء، بالترتيب الذي تختاره أنت: كل `yield` مكان قد ينتقل فيه المعالج إلى الخيط الآخر.\n\n**العلاج قفل**: من يدخل يقفل، والباقي ينتظرون.\n\n```\nlock = threading.Lock()\n\nwith lock:\n    stock["P1"] = stock["P1"] - 1\n```\n\n- **القراءة والكتابة داخل القفل معاً.** قفل حول الكتابة وحدها لا يفيد شيئاً.\n- **لا تنتظر شبكة وأنت تمسك القفل**، وإلا عاد برنامجك واحداً بعد الآخر.\n- قفل واحد يكفي في أغلب البرامج. ومن يأخذ قفلين بترتيبين مختلفين قد يقف إلى الأبد، كلٌّ ينتظر الآخر (deadlock).\n\n**«جربت `count += 1` ولم يضع شيء!»** صحيح غالباً في بايثون اليوم، وهو حظ لا وعد. ولن يبقى مع النسخة التي بلا GIL.',
        'Threads share the memory. And this line is three steps, not one:\n\n```\nstock["P1"] = stock["P1"] - 1     # read, subtract, write\n```\n\nA thread reads 10. Before it writes, another one reads: 10 again. Both of them write 9. **Two sales, and one less.** This is called a **race condition**, and the worst of it is that it does not happen every time: with ten threads I had 8 left once, and 4 the second time, and right would be zero.\n\nThe example plays it slowly, in an order that you choose: each `yield` is a place where the processor may go over to the other thread.\n\n**The cure is a lock**: whoever goes in locks the door, and the others wait.\n\n```\nlock = threading.Lock()\n\nwith lock:\n    stock["P1"] = stock["P1"] - 1\n```\n\n- **The reading and the writing are inside the lock together.** A lock around the writing alone is of no use.\n- **Do not wait for a network while you hold the lock**, or your program is one after another again.\n- One lock is enough for most programs. Those who take two locks in two different orders may stand still for ever, each waiting for the other (a deadlock).\n\n**“I tried `count += 1`, and nothing was lost!”** Mostly true in the Python of today. That is luck, and not a promise, and it will not last with the build that has no GIL.'),
      `def sell(name, stock):
    """The three steps of  stock["P1"] -= 1 , with a pause where another thread may come in"""
    left = stock["P1"]
    print(f"   {name} reads {left}")
    yield
    stock["P1"] = left - 1
    print(f"   {name} writes {left - 1}")

def play(order):
    stock = {"P1": 10}
    threads = {name: sell(name, stock) for name in "AB"}
    for name in order:
        next(threads[name], None)
    print(f"{order}: {stock['P1']} left\\n")

play("AABB")                                     # A is done before B begins
play("ABAB")                                     # B comes in between`,
      B('كان كل خيط يقرأ «آخر رقم فاتورة» من ملف ويزيده واحداً. شهر بلا مشكلة، ثم يوم مزدحم: فاتورتان برقم واحد. والمحاسب هو من وجدها.', 'Each thread read “the last invoice number” from a file, and added one. A month without a problem, and then a busy day: two invoices with one number. It was the accountant who found it.'), { run: 1 }),
    L(B('أفضل قفل: ألا تشترك', 'The best lock: share nothing'),
      B('قفل تنساه مرة واحدة يفسد كل شيء. فاكتب بحيث لا تحتاج إليه:\n\n```\n# لا: كل الخيوط تكتب في مكان واحد\ndef ask(sku):\n    totals[store] += price(sku)\n\n# نعم: كل خيط يعيد ما عنده، والبرنامج الرئيسي يجمع\ndef ask(sku):\n    return store, price(sku)\n\nfor store, amount in pool.map(ask, skus):\n    totals[store] += amount        # خيط واحد فقط هنا\n```\n\n**القاعدة:** ادخل بالمتغيرات، واخرج بـ `return`، ولا تلمس شيئاً في الخارج.\n\nوأشياء لا يصح أن يشترك فيها الخيوط أصلاً:\n\n| الشيء | لماذا | العلاج |\n|---|---|---|\n| اتصال `sqlite3` | يرفع `ProgrammingError` من خيط آخر | اكتب من الخيط الرئيسي وحده |\n| `requests.Session` | لا يَعِد أصحابها بأنها آمنة | واحدة لكل خيط (القالب أدناه) |\n| ملف مفتوح للكتابة | تختلط الأسطر | اكتب من الخيط الرئيسي وحده |\n| متصفح Playwright | لا يعمل إلا في خيطه | asyncio |\n\nو`print` من خيوط كثيرة قد تختلط أيضاً. أما `logging` فآمنة، وتستطيع أن تكتب اسم الخيط.\n\nوإن احتاج خيط أن يعطي آخر عملاً، فالطريق `queue.Queue`: هي آمنة بلا قفل منك.',
        'A lock that you forget once spoils everything. So write in a way that needs none:\n\n```\n# no: all threads write to one place\ndef ask(sku):\n    totals[store] += price(sku)\n\n# yes: each thread returns what it has, and the main program adds up\ndef ask(sku):\n    return store, price(sku)\n\nfor store, amount in pool.map(ask, skus):\n    totals[store] += amount        # there is only one thread here\n```\n\n**The rule:** go in with parameters, come out with `return`, and touch nothing outside.\n\nAnd some things must not be shared by threads at all:\n\n| The thing | Why | The cure |\n|---|---|---|\n| a `sqlite3` connection | raises a `ProgrammingError` from another thread | write from the main thread alone |\n| a `requests.Session` | its makers do not promise that it is safe | one for each thread (template below) |\n| a file open for writing | the lines get mixed | write from the main thread alone |\n| a Playwright browser | works only in its own thread | asyncio |\n\nA `print` from many threads can get mixed as well. But `logging` is safe, and can write the name of the thread.\n\nIf one thread has to hand work to another, the way is a `queue.Queue`: it is safe without a lock of yours.'),
      `from collections import Counter

ORDERS = [("Riyadh", 120), ("Jeddah", 80), ("Riyadh", 45), ("Dammam", 60), ("Jeddah", 15)]

def handle(order):
    """Goes in with an order and comes out with a result. It touches nothing outside: ready for threads."""
    city, amount = order
    return city, amount, amount * 15 // 100

totals = Counter()
for city, amount, vat in map(handle, ORDERS):    # with threads: pool.map(handle, ORDERS)
    totals[city] += amount + vat                 # only the main program writes
print(dict(totals))`,
      B('فتحت اتصال قاعدة البيانات في أول الملف، واستعملته كل الخيوط. ظهر `ProgrammingError`، فأضفت `check_same_thread=False` من الإنترنت. سكت الخطأ، وبعد أسبوع اختلطت معاملتان.', 'You opened the connection to the database at the top of the file, and all of the threads used it. There was a `ProgrammingError`, and you added a `check_same_thread=False` from the internet. The error was silent, and a week later two transactions got mixed.'), { run: 1 }),
    L(B('كم خيطاً؟ وكيف يتوقف؟', 'How many threads? And how do they stop?'),
      B('**العدد تحدده الخدمة، لا حاسوبك.** ابدأ بخمسة أو عشرة. إن جاء رد 429 فأنت كثير. وإن لم يصبح أسرع حين ضاعفت، فارجع.\n\n**لا أحد يستطيع أن يقتل خيطاً.** هذا أهم ما في الدرس:\n\n```\njob.result(timeout=5)\n```\n\nبعد خمس ثوان تتوقف **أنت** عن الانتظار. والخيط يكمل، ونهاية `with` تنتظره. طلب معلّق إلى الأبد = برنامج لا ينتهي أبداً. لذلك **المهلة توضع في الداخل**، عند من ينتظر حقاً:\n\n```\nrequests.get(url, timeout=(5, 20))\n```\n\n**الخروج المبكر:** بعد `Ctrl+C` أو خطأ كبير لا تريد أن تبدأ الأعمال المنتظرة:\n\n```\npool.shutdown(cancel_futures=True)\n```\n\nتلغي ما لم يبدأ، وتنتظر ما بدأ. في تجربتي: عشرون عملاً وخيطان، أُلغي منها 18.\n\n**والباقي كما تعلمت:** إعادة المحاولة داخل الدالة نفسها (الأسبوع 25)، والحفظ أولاً بأول، كي يكمل البرنامج من حيث توقف.',
        '**The number is up to the service, and not to your computer.** Start with five or ten. If a 429 comes, you are too many. If doubling makes nothing faster, go back.\n\n**Nobody can kill a thread.** This is the most important point of the lesson:\n\n```\njob.result(timeout=5)\n```\n\nAfter five seconds **you** stop waiting. The thread goes on, and the end of the `with` waits for it. A request that hangs for ever is a program that never ends. So **the timeout belongs inside**, with the one who really waits:\n\n```\nrequests.get(url, timeout=(5, 20))\n```\n\n**Leaving early:** after a `Ctrl+C` or a serious error, you do not want the waiting jobs to start:\n\n```\npool.shutdown(cancel_futures=True)\n```\n\nIt cancels what has not begun, and waits for what has. In my trial with twenty jobs and two threads, 18 were cancelled.\n\n**The rest is as you learned it:** trying again is inside the function itself (week 25), and you save as you go, so that the program can go on from where it stopped.'),
      `import time
from concurrent.futures import ThreadPoolExecutor

start = time.perf_counter()
with ThreadPoolExecutor(1) as pool:
    job = pool.submit(time.sleep, 0.5)
    try:
        job.result(timeout=0.1)
    except TimeoutError:
        print(f"I gave up after {time.perf_counter() - start:.1f} s. Is it still running? {job.running()}")
        print("can I cancel it?", job.cancel())
print(f"the program went on after {time.perf_counter() - start:.1f} s")

# I gave up after 0.1 s. Is it still running? True
# can I cancel it? False
# the program went on after 0.5 s`,
      B('طلب واحد بلا `timeout` من ألفين. علّق ليلاً، وكان كل شيء قد انتهى إلا هو. في الصباح: البرنامج «يعمل» منذ ثماني ساعات، والتقرير لم يُرسل.', 'One request in two thousand had no `timeout`. It hung in the night, when all the others were done. In the morning the program had been “running” for eight hours, and the report was never sent.'), { show: 1 })
  ],
  practice: [
    P('شغّل المثال الأول على حاسوبك بـ 5 ثم 10 ثم 40 خيطاً. متى يتوقف التحسن؟', 'Run the first example on your computer with 5, 10 and then 40 threads. When does it stop getting better?', 'عند 40: كل عمل له خيط، والوقت وقت عمل واحد.', 'At 40: each job has a thread, and the time is that of a single job.'),
    P('احذف `list(` من المثال الأول واجعل `ask` ترفع خطأ دائماً. ماذا ترى؟', 'Take the `list(` out of the first example, and let `ask` always raise an error. What do you see?', 'لا شيء! الخطأ محفوظ في نتيجة لم يقرأها أحد.', 'Nothing! The error is kept in a result that nobody read.'),
    P('في مثال البيع جرّب الترتيب `"ABBA"` و`"BAAB"`. أيهما صحيح؟', 'In the example of the sale, try the orders `"ABBA"` and `"BAAB"`. Which one is right?', 'كلاهما يعطي 9، أي خطأ: الاثنان قرآ قبل أن يكتب أحد.', 'Both give 9, which is wrong: the two of them read before anyone wrote.'),
    P('خذ دالة عندك تعمل على عنصر واحد. ضع خطاً تحت كل ما تلمسه في الخارج.', 'Take a function of yours that works on one item. Underline all that it touches outside.', 'كل خط يحتاج إلى قفل، أو إلى `return` بدلاً منه.', 'Each line under it needs a lock, or a `return` in its place.'),
    P('سرّع برنامجاً عندك يطلب صفحات بـ `requests`، بخمسة خيوط، واكتب الوقت قبل وبعد.', 'Make a program of yours faster that asks for pages with `requests`. Use five threads, and write down the time before and after.', 'إن كان الانتظار 90٪ من وقته، فتوقع نحو ربع الوقت.', 'If 90% of its time is waiting, expect about a quarter of the time.'),
    P('ابحث في برامجك عن `requests.get(` بلا `timeout`.', 'Search your programs for a `requests.get(` without a `timeout`.', 'كل واحد منها خيط قد لا ينتهي أبداً.', 'Each one of them is a thread that may never end.')
  ],
  drills: [
    D(B('اكتب `play(steps, order)`: ‏`steps` قاموس فيه لكل خيط مولد (دالة بلا متغيرات)، و`order` نص مثل `"ABAB"`. ينفذ خطوة واحدة من الخيط المذكور في كل مرة، ثم يكمل ما بقي من كل خيط بترتيب القاموس. ثم `orders(a, b)`: كل الترتيبات الممكنة لـ `a` خطوات من A و`b` من B، مرتبة وبلا تكرار.', 'Write `play(steps, order)`: `steps` is a dictionary with a generator function (without parameters) for each thread, and `order` is a text such as `"ABAB"`. It runs one step of the named thread at a time, and then finishes what is left of each thread, in the order of the dictionary. Then `orders(a, b)`: all possible orders of `a` steps of A and `b` steps of B, sorted, without repeats.'),
      `def play(steps, order):
    for name in order:
        next(steps[name]())

def orders(a, b):
    return ["A" * a + "B" * b]
`,
      { test: `def world(order):
    stock = {"n": 10}
    def sell():
        left = stock["n"]
        yield
        stock["n"] = left - 1
    play({"A": sell, "B": sell}, order)
    return stock["n"]
assert world("AABB") == 8
assert world("ABAB") == 9
assert world("") == 8, "nothing named: each one runs to its end"
assert world("AB") == 9, "both have read, and then both finish"
assert orders(1, 1) == ["AB", "BA"]
assert orders(2, 2) == ["AABB", "ABAB", "ABBA", "BAAB", "BABA", "BBAA"]
wrong = [o for o in orders(2, 2) if world(o) != 8]
assert wrong == ["ABAB", "ABBA", "BAAB", "BABA"], "four orders of six lose a sale"` },
      [B('اصنع المولدات مرة واحدة في أول الدالة، ثم `next(g, None)`.', 'Make the generators a single time, at the top, and then use `next(g, None)`.'), B('`sorted(set(permutations(...)))` ثم `"".join`.', '`sorted(set(permutations(...)))`, and then `"".join`.')],
      `from itertools import permutations

def play(steps, order):
    threads = {name: step() for name, step in steps.items()}
    for name in order:
        next(threads[name], None)
    for thread in threads.values():
        for _ in thread:
            pass

def orders(a, b):
    return sorted({"".join(one) for one in permutations("A" * a + "B" * b)})
`),
    D(B('اجعل `Stock` آمناً: `sell(sku, count)` تعيد `True` وتنقص، أو `False` إن لم يكف، و`add(sku, count)`. **القراءة والكتابة داخل قفل واحد**، والقفل يُطلق حتى مع الخطأ. `count` أقل من 1 يرفع `ValueError`، ومنتج غير موجود `KeyError`.', 'Make `Stock` safe: `sell(sku, count)` returns `True` and takes it away, or `False` if there is not enough, and `add(sku, count)`. **The reading and the writing are inside one lock**, and the lock is released even after an error. A `count` below 1 raises a `ValueError`, and a product that is not there a `KeyError`.'),
      `from threading import Lock

class Stock:
    def __init__(self, items):
        self.items = dict(items)
        self.lock = Lock()

    def sell(self, sku, count):
        left = self.items[sku]
        with self.lock:
            self.items[sku] = left - count
        return True

    def add(self, sku, count):
        self.items[sku] += count
`,
      { test: `class Watched(dict):
    stock = None
    def __getitem__(self, key):
        assert self.stock is None or self.stock.lock.locked(), "read without the lock"
        return dict.__getitem__(self, key)
    def __setitem__(self, key, value):
        assert self.stock is None or self.stock.lock.locked(), "written without the lock"
        dict.__setitem__(self, key, value)
stock = Stock({"P1": 5})
stock.items = Watched(stock.items)
Watched.stock = stock
assert stock.sell("P1", 3) is True
assert stock.sell("P1", 3) is False
stock.add("P1", 1)
assert stock.sell("P1", 3) is True
for bad, error in ((("P1", 0), ValueError), (("P1", -2), ValueError), (("P9", 1), KeyError)):
    for method in (stock.sell, stock.add):
        try:
            method(*bad)
        except error:
            pass
        else:
            assert False, f"{method.__name__}{bad}"
        assert not stock.lock.locked(), "the lock is still held after an error"
Watched.stock = None
assert dict(stock.items) == {"P1": 0}` },
      [B('كل شيء بعد فحص `count` يدخل في `with self.lock:`.', 'All that comes after the check of `count` goes into the `with self.lock:`.'), B('`return` داخل `with` يطلق القفل أيضاً.', 'A `return` inside the `with` releases the lock too.')],
      `from threading import Lock

class Stock:
    def __init__(self, items):
        self.items = dict(items)
        self.lock = Lock()

    def sell(self, sku, count):
        if count < 1:
            raise ValueError(f"at least one, and not {count}")
        with self.lock:
            left = self.items[sku]
            if left < count:
                return False
            self.items[sku] = left - count
            return True

    def add(self, sku, count):
        if count < 1:
            raise ValueError(f"at least one, and not {count}")
        with self.lock:
            self.items[sku] = self.items[sku] + count
`),
    D(B('اكتب `gather(ask, keys, expected, start)`: ‏`start(ask, key)` تبدأ عملاً وتعيد وعداً له `.result()` (كما يفعل `pool.submit`). ابدأ **كل** الأعمال أولاً، ثم اجمع. تعيد `(done, failed)`: قاموسان بترتيب `keys`. خطأ من أنواع `expected` يذهب إلى `failed` كنص `"ConnectionError: no answer"`، وغيره يُرفع.', 'Write `gather(ask, keys, expected, start)`: `start(ask, key)` begins a job, and returns a promise with a `.result()` (as `pool.submit` does). Begin **all** of the jobs first, and then collect. It returns `(done, failed)`: two dictionaries in the order of `keys`. An error of the `expected` kinds goes into `failed` as a text, `"ConnectionError: no answer"`; any other one is raised.'),
      `def gather(ask, keys, expected, start):
    done, failed = {}, {}
    for key in keys:
        done[key] = start(ask, key).result()
    return done, failed
`,
      { test: `log = []
class Promise:
    def __init__(self, ask, key):
        self.ask, self.key = ask, key
        log.append(f"start {key}")
    def result(self):
        log.append(f"read {self.key}")
        return self.ask(self.key)
def ask(n):
    if n == 2:
        raise ConnectionError("no answer")
    if n == 9:
        raise NameError("prise")
    return n * 10
assert gather(ask, [3, 2, 1], (ConnectionError, TimeoutError), Promise) == ({3: 30, 1: 10}, {2: "ConnectionError: no answer"})
assert log[:3] == ["start 3", "start 2", "start 1"], f"begin all of them first: {log}"
try:
    gather(ask, [1, 9], (ConnectionError,), Promise)
except NameError:
    pass
else:
    assert False, "a mistake in the code must not hide in failed"
assert gather(ask, [], (ConnectionError,), Promise) == ({}, {})` },
      [B('قاموس أول: `{key: start(ask, key) for key in keys}`.', 'A first dictionary: `{key: start(ask, key) for key in keys}`.'), B('`type(error).__name__` هو اسم النوع.', '`type(error).__name__` is the name of the kind.')],
      `def gather(ask, keys, expected, start):
    jobs = {key: start(ask, key) for key in keys}
    done, failed = {}, {}
    for key, job in jobs.items():
        try:
            done[key] = job.result()
        except expected as error:
            failed[key] = f"{type(error).__name__}: {error}"
    return done, failed
`),
    D(B('الدالة `count_words(text)` تكتب في `totals` العام، فلا تصلح لخيوط. اكتبها بحيث لا تلمس شيئاً في الخارج، ثم `total(texts, run=map)`: ‏`run` هي `map` أو `pool.map`، وتعيد `Counter` لكل النصوص (بحروف صغيرة).', 'The function `count_words(text)` writes to the global `totals`, and is not fit for threads. Write it so that it touches nothing outside, and then `total(texts, run=map)`: `run` is `map` or `pool.map`, and it returns a `Counter` of all the texts (in small letters).'),
      `from collections import Counter

totals = Counter()

def count_words(text):
    for word in text.split():
        totals[word] += 1

def total(texts, run=map):
    run(count_words, texts)
    return totals
`,
      { test: `texts = ["Late delivery", "late again", "Delivery ok"]
first = total(texts)
assert first == {"late": 2, "delivery": 2, "again": 1, "ok": 1}
assert total(texts) == first, "the second call must not add to the first"
assert count_words("a A b") == {"a": 2, "b": 1}, "it returns what it found"
seen = []
def backwards(function, items):
    seen.append(function.__name__)
    return [function(item) for item in reversed(list(items))]
assert total(texts, run=backwards) == first and seen == ["count_words"]
assert total([]) == {}` },
      [B('`return Counter(text.lower().split())`', '`return Counter(text.lower().split())`'), B('في `total` عدّاد محلي و`update` لكل ناتج.', 'In `total` a local counter, and an `update` for each result.')],
      `from collections import Counter

def count_words(text):
    return Counter(text.lower().split())

def total(texts, run=map):
    totals = Counter()
    for counted in run(count_words, texts):
        totals.update(counted)
    return totals
`),
    D(B('اكتب `pick_workers(times, limit=None)`: ‏`times` قاموس قياساتك `{عدد الخيوط: ثوانٍ}`. تعيد **أقل** عدد لا يزيد وقته على أفضل وقت بأكثر من 10٪، ولا يتجاوز `limit` إن وُجد. وترفع `ValueError` إن لم يبق شيء.', 'Write `pick_workers(times, limit=None)`: `times` has your measurements, `{threads: seconds}`. It returns the **smallest** number whose time is no more than 10% above the best time, and that is not above `limit`, if there is one. It raises a `ValueError` if nothing is left.'),
      `def pick_workers(times, limit=None):
    return min(times, key=times.get)
`,
      { test: `assert pick_workers({1: 80.0, 5: 16.4, 10: 8.3, 20: 8.0, 40: 7.9}) == 10
assert pick_workers({40: 7.9, 10: 8.3, 1: 80.0}) == 10, "in any order"
assert pick_workers({1: 80.0, 5: 16.4, 10: 8.3}, limit=8) == 5
assert pick_workers({1: 10.0, 2: 11.0}) == 1
assert pick_workers({5: 10.0, 2: 11.0}) == 2, "exactly 10% more is allowed"
for times, limit in (({}, None), ({10: 3.0}, 5)):
    try:
        pick_workers(times, limit)
    except ValueError:
        pass
    else:
        assert False, "nothing to choose from"` },
      [B('صفِّ بالحد أولاً، ثم احسب أفضل وقت مما بقي.', 'Filter by the limit first, and then find the best time in what is left.'), B('قارن بـ `best * 1.1` مع هامش صغير جداً، لأن الأعداد العشرية تقريبية.', 'Compare with `best * 1.1` and a tiny margin, because decimals are approximate.')],
      `def pick_workers(times, limit=None):
    allowed = {n: seconds for n, seconds in times.items() if limit is None or n <= limit}
    if not allowed:
        raise ValueError("no measurement within the limit")
    best = min(allowed.values())
    return min(n for n, seconds in allowed.items() if seconds <= best * 1.1 + 1e-9)
`)
  ],
  code: [
    C(B('قالب جاهز: كل ما نجح، وكل ما فشل، والتقدم', 'A ready template: all that worked, all that failed, and the progress'), `from concurrent.futures import ThreadPoolExecutor, as_completed

def run_all(work, items, workers=8, expected=(OSError, TimeoutError), on_step=print):
    """requests.RequestException is an OSError too, so it is expected here"""
    done, failed = {}, {}
    with ThreadPoolExecutor(workers) as pool:
        jobs = {pool.submit(work, item): item for item in items}
        try:
            for number, job in enumerate(as_completed(jobs), 1):
                item = jobs[job]
                try:
                    done[item] = job.result()
                except expected as error:
                    failed[item] = f"{type(error).__name__}: {error}"
                on_step(f"{number} of {len(jobs)}")
        except BaseException:                    # Ctrl+C, or a mistake in the code
            pool.shutdown(wait=False, cancel_futures=True)
            raise
    return done, failed`, { show: 1 }),
    C(B('قالب جاهز: `Session` واحدة لكل خيط', 'A ready template: one `Session` for each thread'), `import threading
import requests

own = threading.local()                          # each thread sees its own values in it

def session():
    if not hasattr(own, "session"):
        own.session = requests.Session()
        own.session.headers["Accept"] = "application/json"
    return own.session

def ask(url):
    answer = session().get(url, timeout=(5, 20))
    answer.raise_for_status()
    return answer.json()`, { show: 1 })
  ],
  words: [
    W('thread', 'خيط: طريق تنفيذ داخل البرنامج نفسه', 'One line of work inside of a program', 'Ten threads wait for ten answers.'),
    W('Future', 'وعد بناتج لم يأت بعد', 'A promise of a result that is not there yet', 'The Future raises the error when you read it.'),
    W('race condition', 'خطأ يعتمد على من يصل أولاً', 'A mistake that depends on who comes first', 'The race condition showed on a busy day.'),
    W('lock', 'قفل يدخل منه خيط واحد', 'A door that lets in one thread at a time', 'Read and write inside the lock.'),
    W('deadlock', 'كلٌّ ينتظر الآخر إلى الأبد', 'Each waits for the other, for ever', 'Two locks in two orders: a deadlock.'),
    W('thread-safe', 'آمن مع خيوط كثيرة', 'Safe to use from many threads', 'A queue.Queue is thread-safe.')
  ],
  read: [
    R('concurrent.futures', 'https://docs.python.org/3/library/concurrent.futures.html', 'ThreadPoolExecutor وFuture وas_completed، مع أمثلة الصفحات', 'ThreadPoolExecutor, Future and as_completed, with an example that reads pages'),
    R('threading: Lock objects', 'https://docs.python.org/3/library/threading.html#lock-objects', 'القفل، ولماذا نكتبه مع with', 'The lock, and why we write it with a with')
  ],
  challenge: B('اكتب مثال البيع بخيوط حقيقية على حاسوبك: عشرة خيوط، وفي كل منها `time.sleep(0.01)` بين القراءة والكتابة. شغّله خمس مرات، واكتب ما بقي في كل مرة. ثم ضع القفل حول الكتابة فقط، ثم حول الاثنتين. أيها أعطى صفراً، وكم أصبح الوقت؟',
    'Write the example of the sale with real threads on your computer: ten threads, each with a `time.sleep(0.01)` between the reading and the writing. Run it five times, and write down what is left each time. Then put the lock around the writing alone, and then around both. Which one gave zero, and how long does it take now?'),
  quiz: [
    Q(B('`pool.map(ask, skus)` بعشرة خيوط، والمنتج الأخير أجاب أولاً. أين هو في القائمة؟', '`pool.map(ask, skus)` with ten threads, and the last product answered first. Where is it in the list?'), [B('في آخرها', 'At the end'), B('في أولها', 'At the start'), B('في مكان عشوائي', 'Anywhere'), B('ليس فيها', 'It is not in it')], B('النتائج بترتيب المدخلات دائماً. ومن يريد الأسرع أولاً يستعمل as_completed.', 'The results are always in the order of what went in. For the fastest first, use as_completed.'), 'import time\nfrom concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(3) as p: r = list(p.map(lambda n: (time.sleep(n), n)[1], [.05, .03, 0]))\nprint("At the end" if r[-1] == 0 else "no")'),
    Q(B('`pool.submit(save, row)` فشلت، ولم تناد `result()`. ماذا ترى؟', '`pool.submit(save, row)` failed, and you never called `result()`. What do you see?'), [B('لا شيء', 'Nothing'), B('الخطأ عند نهاية `with`', 'The error at the end of the `with`'), B('تحذيراً على الشاشة', 'A warning on the screen'), B('رمز خروج 1', 'Exit code 1')], B('الخطأ محفوظ في الـ Future ينتظر من يقرؤه. فاقرأ كل نتيجة، ولو كانت None.', 'The error is kept in the Future, and waits for someone to read it. So read each result, even if it is a None.'), 'from concurrent.futures import ThreadPoolExecutor\ndef save(x): raise ValueError(x)\nwith ThreadPoolExecutor(1) as p: p.submit(save, 1)\nprint("Nothing")'),
    Q(B('عشرة خيوط، كل منها يقرأ المخزون وينقص واحداً ويكتبه، بلا قفل. كم يبقى من 10؟', 'Ten threads each read the stock, take one away and write it, without a lock. How much is left of 10?'), [B('لا أحد يعرف: من 0 إلى 9', 'Nobody knows: from 0 to 9'), B('صفر دائماً، بفضل الـ GIL', 'Always zero, thanks to the GIL'), B('عشرة: لا يكتب أحد', 'Ten: nobody writes'), B('ترفع بايثون خطأ', 'Python raises an error')], B('يعتمد على من يقرأ قبل أن يكتب غيره. والـ GIL يحمي بايثون، لا خطوات عملك الثلاث.', 'It depends on who reads before another one writes. The GIL protects Python, and not the three steps of your work.')),
    Q(B('أين يوضع القفل في `left = stock[k]` ثم `stock[k] = left - 1`؟', 'Where does the lock go in `left = stock[k]`, and then `stock[k] = left - 1`?'), [B('حول السطرين معاً', 'Around both lines together'), B('حول الكتابة وحدها', 'Around the writing alone'), B('قفل لكل سطر', 'One lock for each line'), B('حول القراءة وحدها', 'Around the reading alone')], B('الخطر أن يدخل آخر **بين** السطرين. وأي قفل يُطلق بينهما يترك الباب مفتوحاً.', 'The danger is that another one comes in **between** the two. Any lock that is released between them leaves the door open.')),
    Q(B('طلب بلا مهلة علّق في خيط. كتبت `job.result(timeout=5)`. متى ينتهي `with`؟', 'A request without a timeout hangs in a thread. You wrote `job.result(timeout=5)`. When does the `with` end?'), [B('حين يعود الطلب', 'When the request returns'), B('بعد خمس ثوان', 'After five seconds'), B('فوراً، مع `TimeoutError`', 'At once, with a `TimeoutError`'), B('حين تنادي `job.cancel()`', 'When you call `job.cancel()`')], B('توقفت أنت عن الانتظار، لا الخيط. المهلة الحقيقية داخل الطلب: requests.get(url, timeout=...).', 'You stopped waiting, and not the thread. The real timeout is inside the request: requests.get(url, timeout=...).')),
    Q(B('كيف يكتب عشرون خيطاً نتائجها في SQLite بأمان وبساطة؟', 'How do twenty threads get their results into SQLite, safely and simply?'), [B('تعيدها، والخيط الرئيسي يكتب', 'They return them, and the main thread writes'), B('اتصال واحد مع `check_same_thread=False`', 'One connection, with `check_same_thread=False`'), B('كل خيط يكتب في اللحظة نفسها', 'Each thread writes at the same moment'), B('ملف لكل نتيجة ثم حذفه', 'A file for each result, deleted later')], B('كاتب واحد لا يحتاج إلى قفل. والانتظار الطويل كان في الشبكة، لا في الكتابة.', 'A single writer needs no lock. And the long wait was in the network, not in the writing.')),
    T(B('أي دالة في `concurrent.futures` تعطيك كل عمل حين ينتهي، الأسرع أولاً؟', 'Which function of `concurrent.futures` gives you each job when it is done, the fastest first?'), ['as_completed', 'as_completed()', 'as_completed(jobs)'], B('ومعها قاموس يربط كل Future بسؤاله، لأن الترتيب يضيع.', 'With it goes a dictionary that ties each Future to its question, since the order is lost.')),
    T(B('ثلاثون طلباً، كل منها ثانية واحدة، بستة خيوط. كم ثانية تقريباً؟', 'Thirty requests of one second each, with six threads. About how many seconds?'), ['5', '5 s', '5 seconds'], B('ثلاثون ÷ ستة = خمس دورات من ثانية. ما دامت الخدمة تقبل ستة معاً.', 'Thirty ÷ six = five rounds of a second. As long as the service takes six at a time.'), null, 'print(30 // 6)'),
    O(B('رتّب ما يحدث حين يضيع بيع.', 'Put in order how a sale gets lost.'), [B('A يقرأ 10', 'A reads 10'), B('B يقرأ 10 أيضاً', 'B reads 10 as well'), B('A يكتب 9', 'A writes 9'), B('B يكتب 9 فوقها', 'B writes 9 over it')], B('القراءة الثانية جاءت قبل الكتابة الأولى. ومع القفل ينتظر B خارج الباب حتى يكتب A.', 'The second reading came before the first writing. With the lock, B waits outside of the door until A has written.'))
  ]
};
