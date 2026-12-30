// Python week 27, day 5 — asyncio at work: a limit (Semaphore) and a rate, timeouts and retries, cancelling, queue with workers and backpressure, stopping well.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حدود ومهل وطوابير', 'Limits, timeouts and queues'),
  goal: B('تحترم حد الخدمة، ولا يعلّق برنامجك طلب واحد، وتعمل على مئة ألف عنصر بذاكرة ثابتة، وتتوقف دون أن تضيع عملاً.',
    'You respect the limit of a service, let no single request hang your program, work through a hundred thousand items with steady memory, and stop without losing work.'),
  learn: [
    L(B('كم معاً؟ وكم في الثانية؟', 'How many at once? And how many a second?'),
      B('`gather` على ألف منتج تفتح ألف طلب في لحظة. والخدمة ترد 429، أو تحظرك. والحد نوعان مختلفان:\n\n**كم معاً:** `Semaphore(10)` باب فيه عشر بطاقات. من يدخل يأخذ بطاقة، ومن يخرج يعيدها، والباقي ينتظرون.\n\n```\nlimit = asyncio.Semaphore(10)\n\nasync def ask(sku):\n    async with limit:\n        return await client.get(f"/products/{sku}")\n```\n\n**اصنعه مرة واحدة خارج الدالة.** `Semaphore` جديد في كل نداء لا يحد شيئاً.\n\n**كم في الثانية:** عشرة معاً وكل منها عُشر ثانية = مئة في الثانية. إن كان المسموح خمسة في الثانية فالباب لا يكفي، وتحتاج إلى **إيقاع**: كل طلب يحجز موعداً بعد السابق بخُمس ثانية.\n\n```\nasync def turn(self):\n    now = loop.time()\n    self.next = max(self.next, now)\n    wait = self.next - now\n    self.next += self.gap          # احجز قبل أن تنام\n    await asyncio.sleep(wait)\n```\n\nلا قفل هنا: لا `await` بين القراءة والكتابة.\n\nاقرأ في التوثيق أي الحدين عندهم. وكثير منهم عنده الاثنان.',
        'A `gather` over a thousand products opens a thousand requests in one moment. The service answers with a 429, or bans you. There are two different kinds of limit:\n\n**How many at once:** a `Semaphore(10)` is a door with ten cards. Whoever goes in takes a card, whoever leaves gives it back, and the others wait.\n\n```\nlimit = asyncio.Semaphore(10)\n\nasync def ask(sku):\n    async with limit:\n        return await client.get(f"/products/{sku}")\n```\n\n**Make it once, outside of the function.** A new `Semaphore` in each call limits nothing.\n\n**How many a second:** ten at once, each of a tenth of a second, are a hundred a second. If five a second are allowed, the door is not enough and you need a **pace**: each request books a time that is a fifth of a second after the last one.\n\n```\nasync def turn(self):\n    now = loop.time()\n    self.next = max(self.next, now)\n    wait = self.next - now\n    self.next += self.gap          # book before you sleep\n    await asyncio.sleep(wait)\n```\n\nThere is no lock here: no `await` stands between the reading and the writing.\n\nRead in the documentation which of the two they have. Many have both.'),
      `import asyncio

class Service:
    """Counts how many requests are open at the same time."""
    open = most = 0

    async def get(self, sku):
        self.open += 1
        self.most = max(self.most, self.open)
        await asyncio.sleep(0.02)
        self.open -= 1
        return sku

class Pace:
    def __init__(self, per_second):
        self.gap, self.next = 1 / per_second, 0

    async def turn(self):
        now = asyncio.get_running_loop().time()
        self.next = max(self.next, now)
        wait = self.next - now
        self.next += self.gap
        await asyncio.sleep(wait)

async def main():
    skus = [f"P{n}" for n in range(30)]

    service = Service()
    await asyncio.gather(*(service.get(sku) for sku in skus))
    print("no limit:", service.most, "at once")

    service, limit = Service(), asyncio.Semaphore(5)
    async def ask(sku):
        async with limit:
            return await service.get(sku)
    await asyncio.gather(*(ask(sku) for sku in skus))
    print("Semaphore(5):", service.most, "at once")

    loop, pace, times = asyncio.get_running_loop(), Pace(per_second=20), []
    async def in_turn():
        await pace.turn()
        times.append(loop.time())
    await asyncio.gather(*(in_turn() for _ in range(6)))
    print("a pace of 20 a second:", [round(t - times[0], 2) for t in times])

asyncio.run(main())`,
      B('كتبت `async with asyncio.Semaphore(5):` داخل الدالة. الكود يبدو صحيحاً، والخدمة رأت ألف طلب معاً: كل نداء صنع باباً جديداً له وحده.', 'You wrote `async with asyncio.Semaphore(5):` inside of the function. The code looks right, and the service saw a thousand requests at once: each call made a new door, for itself alone.'), { run: 1 }),
    L(B('مهلة لكل انتظار، ثم محاولة أخرى', 'A timeout for each wait, and then another try'),
      B('هنا، بخلاف الخيوط، **تستطيع أن توقف من يتأخر حقاً**:\n\n```\nasync with asyncio.timeout(5):\n    data = await ask(sku)\n```\n\nبعد خمس ثوان يُلغى ما بالداخل، ويُرفع `TimeoutError` خارج `with`.\n\nضع **مهلتين**: واحدة لكل طلب، وواحدة للعمل كله. ألف طلب، كل منها أسرع من مهلته، قد تأخذ ليلة.\n\n**والإعادة؟** كما في الأسبوع 25، مع سؤال جديد: أين تنام؟\n\n```\nfor attempt in range(tries):\n    try:\n        async with limit, asyncio.timeout(5):\n            return await ask(sku)\n    except (ConnectionError, TimeoutError):\n        if attempt == tries - 1:\n            raise\n    await asyncio.sleep(wait * 2 ** attempt)     # خارج limit\n```\n\nالنوم **خارج الباب**. لو نمت في الداخل لحجزت بطاقة وأنت لا تطلب شيئاً، وخدمة بطيئة قليلاً توقف الجميع.\n\nوترتيب السطر `async with limit, asyncio.timeout(5)` مهم: خذ البطاقة أولاً، ثم ابدأ العد. لو عكست لحُسب وقت الانتظار عند الباب من مهلة الطلب.\n\nوأضف قليلاً من العشوائية إلى الانتظار، كي لا يعود مئة طلب فشلت معاً في اللحظة نفسها.',
        'Here, unlike with threads, **you can really stop whoever is late**:\n\n```\nasync with asyncio.timeout(5):\n    data = await ask(sku)\n```\n\nAfter five seconds what is inside is cancelled, and a `TimeoutError` is raised outside of the `with`.\n\nPut in **two timeouts**: one for each request, and one for the whole work. A thousand requests, each faster than its timeout, may still take all night.\n\n**And trying again?** As in week 25, with a new question: where do you sleep?\n\n```\nfor attempt in range(tries):\n    try:\n        async with limit, asyncio.timeout(5):\n            return await ask(sku)\n    except (ConnectionError, TimeoutError):\n        if attempt == tries - 1:\n            raise\n    await asyncio.sleep(wait * 2 ** attempt)     # outside of the limit\n```\n\nThe sleep is **outside of the door**. If you slept inside, you would hold a card while asking for nothing, and a service that is a little slow stops everybody.\n\nThe order in `async with limit, asyncio.timeout(5)` matters: first take the card, and then start counting. The other way round, the time that you wait at the door is taken from the time of the request.\n\nAnd add a little chance to the wait, so that a hundred requests that failed together do not all return at the same moment.'),
      `import asyncio

calls = []

async def ask(sku):
    calls.append(sku)
    turn = calls.count(sku)
    if sku == "P2" and turn < 3:
        raise ConnectionError("no answer")
    if sku == "P3":
        await asyncio.sleep(60)                  # hangs
    return f"{sku} at try {turn}"

async def with_retry(work, *args, limit, tries=3, seconds=0.05, wait=0.01):
    for attempt in range(tries):
        try:
            async with limit, asyncio.timeout(seconds):
                return await work(*args)
        except (ConnectionError, TimeoutError):
            if attempt == tries - 1:
                raise
        await asyncio.sleep(wait * 2 ** attempt)

async def main():
    limit = asyncio.Semaphore(2)
    for result in await asyncio.gather(*(with_retry(ask, sku, limit=limit) for sku in ("P1", "P2", "P3")), return_exceptions=True):
        print(repr(result))
    print("calls:", len(calls))

asyncio.run(main())`,
      B('وضعت مهلة عشر ثوان **حول** الباب والطلب معاً، ولخمسمئة طلب. الأوائل نجحوا، والباقون فشلوا كلهم بـ `TimeoutError` ولم يُرسل منهم طلب واحد: كانوا ينتظرون دورهم.', 'You put a timeout of ten seconds **around** the door and the request together, for five hundred requests. The first ones worked, and all of the others failed with a `TimeoutError`, without having sent anything: they were waiting for their turn.'), { run: 1 }),
    L(B('الإلغاء: كن مؤدباً حين تُوقف', 'Cancelling: be polite when you are stopped'),
      B('المهلة و`TaskGroup` و`Ctrl+C` كلها تفعل الشيء نفسه: ترفع **`CancelledError`** داخل المهمة، عند `await` التي تقف عندها. وعليك أنت ثلاثة أشياء:\n\n**1. نظّف في `finally`**: أغلق، وأعد، واحذف الملف المؤقت.\n\n**2. لا تبتلعه.** هو من `BaseException` لا `Exception`، لذلك `except Exception` لا تمسكه، وهذا مقصود. لكن هذه تمسكه:\n\n```\ntry:\n    await ask(sku)\nexcept:                      # أو BaseException\n    log("failed")            # بلا raise: المهمة لا تتوقف\n```\n\nفتضيع المهلة نفسها: في تجربتي، مهمة ابتلعته داخل `timeout(0.02)`، فأكملت حتى 0.14 ثانية ولم يُرفع `TimeoutError` أصلاً. إن أمسكته لتكتب في السجل فاكتب `raise` بعده.\n\n**3. لا تبدأ عملاً طويلاً في `finally`.** من يوقفك ينتظرك.\n\nوتلغي مهمة بيدك هكذا:\n\n```\ntask.cancel()                # طلب، لا أمر فوري\ntry:\n    await task               # انتظر حتى تنظف\nexcept asyncio.CancelledError:\n    pass\n```\n\n**ومتى تُلغى المهمة الحقيقية؟** عند `await` فقط. حلقة حساب بلا `await` لا يوقفها شيء من هذا.\n\nوتذكر الطرف الآخر: ألغيت **انتظارك**. الطلب الذي وصل إلى الخدمة ربما نُفّذ. فلا تُعد «ادفع» بعد مهلة بلا مفتاح يمنع التكرار (الأسبوع 21).',
        'A timeout, a `TaskGroup` and a `Ctrl+C` all do the same: they raise a **`CancelledError`** inside of the task, at the `await` where it stands. Your part is three things:\n\n**1. Clean up in a `finally`**: close, give back, remove the temporary file.\n\n**2. Do not swallow it.** It comes from `BaseException` and not from `Exception`, so an `except Exception` does not catch it, and that is on purpose. But this one does:\n\n```\ntry:\n    await ask(sku)\nexcept:                      # or BaseException\n    log("failed")            # no raise: the task does not stop\n```\n\nThen the timeout itself is lost: in my trial, a task swallowed it inside of a `timeout(0.02)`, went on until 0.14 seconds, and no `TimeoutError` was raised at all. If you catch it to write to the log, write a `raise` after it.\n\n**3. Do not begin long work in the `finally`.** Whoever stops you is waiting for you.\n\nTo cancel a task by hand:\n\n```\ntask.cancel()                # a request, and nothing immediate\ntry:\n    await task               # wait until it has cleaned up\nexcept asyncio.CancelledError:\n    pass\n```\n\n**When is the task really cancelled?** Only at an `await`. A loop of sums without one is stopped by none of this.\n\nAnd think of the other side: you cancelled **your waiting**. The request that reached the service may have been carried out. So do not repeat a “pay” after a timeout without a key that stops doubles (week 21).'),
      `import asyncio

async def polite():
    try:
        await asyncio.sleep(60)
    finally:
        print("   polite: cleaned up")

async def deaf():
    try:
        await asyncio.sleep(60)
    except BaseException:                        # and no raise
        print("   deaf: something happened, I go on")
    await asyncio.sleep(0.05)
    return "deaf: done, far too late"

async def main():
    for work in (polite, deaf):
        try:
            async with asyncio.timeout(0.02):
                print("  ", await work())
        except TimeoutError:
            print("   the timeout was raised")

asyncio.run(main())`,
      B('كتبت `except:` عارية في العامل «كي لا يموت أبداً». ضغطت `Ctrl+C` ثلاث مرات، والبرنامج يكتب «failed» ويكمل. أغلقت النافذة، فبقي ملف نصفه مكتوب.', 'You wrote a bare `except:` in the worker, “so that it never dies”. You pressed `Ctrl+C` three times, and the program wrote “failed” and went on. You closed the window, and a half-written file was left.'), { run: 1 }),
    L(B('طابور وعمّال وضغط عكسي', 'A queue, workers, and pressure backwards'),
      B('مئة ألف طلب في ملف. `gather` تصنع مئة ألف مهمة قبل أن تبدأ الأولى. والحل قديم قدم المصانع: **منتج** يضع على الحزام، وعدد ثابت من **العمّال** يأخذون منه.\n\n```\nqueue = asyncio.Queue(maxsize=100)\n\nasync def producer():\n    for row in read_rows():\n        await queue.put(row)       # ينتظر إن امتلأ\n    queue.shutdown()               # لا مزيد\n\nasync def worker():\n    while True:\n        try:\n            row = await queue.get()\n        except asyncio.QueueShutDown:\n            return                 # أُغلق وفرغ\n        await handle(row)\n```\n\n**`maxsize` هي القلب.** حين يمتلئ الطابور ينتظر المنتج. فالبطيء يبطئ السريع، ولا تكبر الذاكرة أبداً. هذا هو **الضغط العكسي** (backpressure). بلا رقم، يقرأ المنتج الملف كله إلى الذاكرة، وتعود إلى المشكلة الأولى.\n\n**`shutdown()`** (من 3.13) تقول «لا مزيد»: العمّال يفرغون ما بقي، ثم تُرفع `QueueShutDown` لكل منهم. وفي كود أقدم سترى `None` توضع مرة لكل عامل، أو `queue.join()` مع `task_done()`.\n\n**خطأ في عنصر لا يقتل العامل:** أمسك الخطأ المتوقع داخل الحلقة وسجّله. لو مات العمّال كلهم لوقف المنتج عند طابور ممتلئ إلى الأبد. و`TaskGroup` تحميك من ذلك: خطأ غير متوقع يوقف الجميع بوضوح.\n\nوهذا نفسه ما تفعله n8n في وضع queue، وما في مشروع الأسبوع 24: هناك الطابور جدول، وهنا في الذاكرة. وما في الذاكرة يضيع عند الانقطاع.',
        'A hundred thousand orders in a file. A `gather` makes a hundred thousand tasks before the first one begins. The answer is as old as factories: a **producer** puts things on the belt, and a fixed number of **workers** take from it.\n\n```\nqueue = asyncio.Queue(maxsize=100)\n\nasync def producer():\n    for row in read_rows():\n        await queue.put(row)       # waits if it is full\n    queue.shutdown()               # no more\n\nasync def worker():\n    while True:\n        try:\n            row = await queue.get()\n        except asyncio.QueueShutDown:\n            return                 # closed, and empty\n        await handle(row)\n```\n\n**The `maxsize` is the heart of it.** When the queue is full, the producer waits. So the slow one slows down the fast one, and the memory never grows. This is **backpressure**. Without a number the producer reads the whole file into memory, and you are back at the first problem.\n\n**`shutdown()`** (since 3.13) says “no more”: the workers empty what is left, and then each of them gets a `QueueShutDown`. In older code you will see a `None` that is put in once for each worker, or a `queue.join()` with `task_done()`.\n\n**An error in one item does not kill the worker:** catch the error that you expect inside of the loop, and write it down. If all of the workers died, the producer would stand before a full queue for ever. A `TaskGroup` protects you from that: an error that nobody expected stops all of them, for everybody to see.\n\nThis is just what n8n does in its queue mode, and what your project of week 24 has: there the queue is a table, here it is in memory. What is in memory is lost when the power goes.'),
      `import asyncio

log = []

async def producer(queue):
    for order in range(1, 9):
        await queue.put(order)
        log.append(f"+{order}")
    queue.shutdown()

async def worker(name, queue, done):
    while True:
        try:
            order = await queue.get()
        except asyncio.QueueShutDown:
            return
        await asyncio.sleep(0.02)                # the slow part
        log.append(f"{name}{order}")
        done.append(order)

async def main():
    for size in (2, 0):
        log.clear()
        done, queue = [], asyncio.Queue(maxsize=size)
        async with asyncio.TaskGroup() as group:
            group.create_task(producer(queue))
            for name in "ab":
                group.create_task(worker(name, queue, done))
        print(f"maxsize={size}:", *log)
        print("   all of them done:", sorted(done) == list(range(1, 9)))

asyncio.run(main())`,
      B('طابور بلا `maxsize`، والمنتج يقرأ من قاعدة البيانات عشر مرات أسرع مما يكتب العمّال. بعد ساعة: 6 غيغابايت من الذاكرة، ثم قتل النظام البرنامج، ومعه أربعمئة ألف طلب لم يُعالج.', 'A queue without a `maxsize`, and a producer that reads from the database ten times as fast as the workers write. After an hour it had 6 gigabytes of memory; then the system killed the program, and with it four hundred thousand orders that were not handled.'), { run: 1 }),
    L(B('قف جيداً، وأكمل من حيث وقفت', 'Stop well, and go on from there'),
      B('البرنامج الطويل سيُوقف يوماً: `Ctrl+C`، أو نسخة جديدة، أو انقطاع. والسؤال: ماذا يضيع؟\n\n**الترتيب الذي لا يضيع معه شيء:**\n\n1. احفظ كل نتيجة **فور وصولها**، سطراً في ملف أو صفاً في جدول.\n2. عند البداية اقرأ ما حُفظ، وتخطَّه.\n3. عند الإيقاف: لا تأخذ جديداً، وأكمل ما بيدك، ثم اخرج.\n\nوللثالث يكفي `asyncio.Event`: علم يراه الجميع.\n\n```\nwhile not stop.is_set():\n    row = await queue.get()\n    ...\n```\n\n**من يرفع العلم؟** على Linux وفي Docker: `loop.add_signal_handler(signal.SIGTERM, stop.set)`. وعلى ويندوز ترفع هذه الدالة `NotImplementedError`، فاعتمد على `Ctrl+C`: تلغي `asyncio.run` المهمة الرئيسية، فتعمل كل `finally`، ثم يُرفع `KeyboardInterrupt`.\n\n**ومتى يُحفظ؟** بعد أن ينجح العمل، لا قبله. ولو انقطع بينهما أُعيد عنصر واحد. فاجعل العمل يحتمل الإعادة، وهذا ما تكرر معك منذ الأسبوع 8.\n\n**والكتابة نفسها؟** سطر صغير في ملف: اكتبه عادياً، فهو أسرع من أن تنتبه الحلقة. كتابة كبيرة أو قاعدة بيانات بعيدة: `to_thread` أو مكتبة `async`.',
        'A long program will be stopped one day: by a `Ctrl+C`, a new release, a power cut. The question is: what is lost?\n\n**The order in which nothing is lost:**\n\n1. Save each result **as soon as it comes**, a line in a file or a row in a table.\n2. At the start, read what was saved, and pass over it.\n3. When stopped: take nothing new, finish what is in your hands, and then leave.\n\nFor the third, an `asyncio.Event` is enough: a flag that everybody sees.\n\n```\nwhile not stop.is_set():\n    row = await queue.get()\n    ...\n```\n\n**Who raises the flag?** On Linux and in Docker: `loop.add_signal_handler(signal.SIGTERM, stop.set)`. On Windows this method raises a `NotImplementedError`, so count on `Ctrl+C`: `asyncio.run` cancels the main task, each `finally` runs, and then a `KeyboardInterrupt` is raised.\n\n**When do you save?** After the work succeeded, and not before. If the power goes between the two, one item is done again. So make the work one that can be repeated, as you have been told since week 8.\n\n**And the writing itself?** A small line in a file: write it the ordinary way, it is over before the loop could notice. A large one, or a database far away: `to_thread`, or an `async` library.'),
      `import asyncio
import json
import tempfile
from pathlib import Path

def saved(path):
    if not path.exists():
        return {}
    return dict(json.loads(line) for line in path.read_text(encoding="utf-8").splitlines())

async def run(items, work, path, stop, workers=2):
    todo = iter([item for item in items if item not in saved(path)])

    async def worker():
        for item in todo:                        # the workers share one iterator
            if stop.is_set():
                return
            result = await work(item)
            with open(path, "a", encoding="utf-8") as file:
                file.write(json.dumps([item, result]) + "\\n")

    async with asyncio.TaskGroup() as group:
        for _ in range(workers):
            group.create_task(worker())

async def main():
    path = Path(tempfile.mkdtemp(), "done.jsonl")
    items = [f"P{n}" for n in range(1, 8)]
    for day in ("today", "tomorrow"):
        stop, asked = asyncio.Event(), []
        async def price(sku):
            asked.append(sku)
            await asyncio.sleep(0.01)
            if day == "today" and sku == "P3":
                stop.set()                       # somebody stops the program
            return int(sku[1:]) * 10
        await run(items, price, path, stop)
        print(f"{day}: asked for {asked}, saved {len(saved(path))} of {len(items)}")

asyncio.run(main())`,
      B('جمعت عشرة آلاف نتيجة في قائمة، وكتبتها كلها في السطر الأخير. وفي الدقيقة التاسعة والخمسين انقطع الإنترنت، ورُفع خطأ. لا سطر واحد في الملف.', 'You collected ten thousand results in a list, and wrote them all in the last line. In minute fifty-nine the internet went down, and there was an error. Not a single line in the file.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول انقل `asyncio.Semaphore(5)` إلى داخل `ask`. كم معاً الآن؟', 'In the first example, move the `asyncio.Semaphore(5)` inside of `ask`. How many at once now?', '30: لكل نداء بابه الخاص.', '30: each call has a door of its own.'),
    P('في مثال الإعادة اعكس الترتيب: `async with asyncio.timeout(seconds), limit:` واجعل الأسئلة ستة معلّقة. من يفشل دون أن يُسأل؟', 'In the example with the retries, turn the order around: `async with asyncio.timeout(seconds), limit:`, and have six questions that hang. Who fails without being asked?', 'من ينتظر عند الباب أطول من المهلة.', 'Those who wait at the door for longer than the timeout.'),
    P('أضف `raise` في `deaf` بعد `print`. ماذا تغير؟', 'Add a `raise` to `deaf`, after the `print`. What changed?', 'رُفعت المهلة، ولم يعد أحد يكمل متأخراً.', 'The timeout is raised, and nobody goes on too late.'),
    P('في مثال الطابور ارسم على ورقة ما في الطابور بعد كل علامة، مع `maxsize=2`.', 'In the example of the queue, draw on paper what is in the queue after each mark, with `maxsize=2`.', 'لا يزيد على اثنين أبداً، والمنتج ينتظر عاملاً كل مرة.', 'Never more than two, and the producer waits for a worker each time.'),
    P('شغّل المثال الأخير على حاسوبك مع مسار ثابت، وأوقفه بـ `Ctrl+C` في منتصفه، ثم شغّله ثانية.', 'Run the last example on your computer with a fixed path, stop it with `Ctrl+C` halfway, and run it again.', 'يكمل من حيث توقف. إن أعاد كل شيء فأنت تحفظ في مكان خاطئ.', 'It goes on from where it stopped. If it does all of it again, you save at the wrong place.'),
    P('افتح توثيق خدمة تستعملها، واكتب الحدين: كم معاً، وكم في الثانية أو الدقيقة.', 'Open the documentation of a service that you use, and write down both limits: how many at once, and how many a second or a minute.', 'إن لم تجد إلا واحداً فابدأ بخمسة معاً، وراقب 429.', 'If you find only one of them, start with five at once, and watch for a 429.')
  ],
  drills: [
    D(B('اكتب `async def limited(work, items, at_once)`: تعيد النتائج بترتيب `items`، ولا يعمل أكثر من `at_once` معاً. `at_once` أقل من 1 يرفع `ValueError` **قبل** أن يبدأ شيء. وعند خطأ في عنصر يُلغى الباقي ويُرفع **الخطأ نفسه**، لا مجموعة.', 'Write `async def limited(work, items, at_once)`: it returns the results in the order of `items`, and never more than `at_once` run together. An `at_once` below 1 raises a `ValueError` **before** anything begins. At an error in one item the others are cancelled, and **that error itself** is raised, not a group.'),
      `import asyncio

async def limited(work, items, at_once):
    async def one(item):
        async with asyncio.Semaphore(at_once):
            return await work(item)
    return await asyncio.gather(*(one(item) for item in items))
`,
      { test: `open_now = most = 0
finished, started = [], []
async def work(n):
    global open_now, most
    started.append(n)
    open_now += 1
    most = max(most, open_now)
    try:
        await asyncio.sleep(0.01)
        if n == 13:
            raise ConnectionError("thirteen")
        finished.append(n)
        return n * n
    finally:
        open_now -= 1
assert asyncio.run(limited(work, range(10), 3)) == [n * n for n in range(10)]
assert most == 3, f"{most} at once"
assert asyncio.run(limited(work, [], 3)) == []
async def broken():
    finished.clear()
    started.clear()
    try:
        await limited(work, [13, 1, 2, 3, 4, 5], 2)
    except ConnectionError as error:
        assert str(error) == "thirteen"
    else:
        assert False, "the error is lost"
    await asyncio.sleep(0.05)
    assert len(finished) <= 1 and len(started) <= 3, f"went on after the error: {finished}"
asyncio.run(broken())
started.clear()
try:
    asyncio.run(limited(work, [1], 0))
except ValueError:
    assert started == []
else:
    assert False, "with zero cards nobody ever gets in"` },
      [B('`Semaphore` واحد خارج `one`.', 'A single `Semaphore`, outside of `one`.'), B('`try` حول `TaskGroup`، و`except ExceptionGroup as errors: raise errors.exceptions[0]`.', '`try` around the `TaskGroup`, with `except ExceptionGroup as errors: raise errors.exceptions[0]`.')],
      `import asyncio

async def limited(work, items, at_once):
    if at_once < 1:
        raise ValueError(f"at least one, and not {at_once}")
    limit = asyncio.Semaphore(at_once)

    async def one(item):
        async with limit:
            return await work(item)

    try:
        async with asyncio.TaskGroup() as group:
            tasks = [group.create_task(one(item)) for item in items]
    except ExceptionGroup as errors:
        raise errors.exceptions[0]
    return [task.result() for task in tasks]
`),
    D(B('اكتب `Pace(per_second, clock, sleep)` مع `async def turn()`: أول من يأتي يمر فوراً، وبعده واحد كل `1/per_second` ثانية. ومن يأتي بعد هدوء طويل لا ينتظر، ولا يُسمح لمن بعده بدفعة. `clock()` تعطي الوقت و`sleep` هي `async`: تأتيان من الخارج، ولا تستعمل وقتاً حقيقياً.', 'Write `Pace(per_second, clock, sleep)` with an `async def turn()`: the first to come passes at once, and after that one each `1/per_second` seconds. Whoever comes after a long quiet time does not wait, and the ones after do not get a burst. `clock()` gives the time and `sleep` is `async`: both come from outside, so use no real time.'),
      `import asyncio

class Pace:
    def __init__(self, per_second, clock, sleep):
        self.gap, self.clock, self.sleep = 1 / per_second, clock, sleep
        self.next = 0

    async def turn(self):
        await self.sleep(self.gap)
`,
      { test: `now, waits = [100.0], []
async def sleep(seconds):
    waits.append(round(seconds, 3))
pace = Pace(4, lambda: now[0], sleep)
async def three():
    await asyncio.gather(pace.turn(), pace.turn(), pace.turn())
asyncio.run(three())
assert [w for w in waits if w > 0] == [0.25, 0.5], f"waits: {waits}"
waits.clear()
now[0] = 100.6
asyncio.run(pace.turn())
assert waits in ([0.15], [0.15, 0]), f"the fourth is due at 100.75: {waits}"
waits.clear()
now[0] = 500.0
asyncio.run(three())
assert [w for w in waits if w > 0] == [0.25, 0.5], f"no burst after a quiet time: {waits}"` },
      [B('`self.next = max(self.next, now)`، ثم احسب الانتظار.', '`self.next = max(self.next, now)`, and then work out the wait.'), B('زد `self.next` **قبل** `await`، وإلا قرأ الثلاثة الموعد نفسه.', 'Add to `self.next` **before** the `await`, or all three read the same time.')],
      `import asyncio

class Pace:
    def __init__(self, per_second, clock, sleep):
        self.gap, self.clock, self.sleep = 1 / per_second, clock, sleep
        self.next = float("-inf")

    async def turn(self):
        now = self.clock()
        self.next = max(self.next, now)
        wait = self.next - now
        self.next += self.gap
        if wait > 0:
            await self.sleep(wait)
`),
    D(B('اكتب `async def with_retry(work, limit, tries=3, seconds=0.05, sleep=asyncio.sleep)`: محاولة داخل `limit` ومعها مهلة `seconds`، و`ConnectionError` و`TimeoutError` تُعادان بعد 1 ثم 2 ثم 4 (عبر `sleep`)، **والباب مفتوح أثناء النوم**. بعد آخر محاولة يُرفع الخطأ بلا نوم. ومن ينتظر عند الباب لا تُحسب عليه المهلة.', 'Write `async def with_retry(work, limit, tries=3, seconds=0.05, sleep=asyncio.sleep)`: each try is inside of `limit` and has a timeout of `seconds`; a `ConnectionError` and a `TimeoutError` are tried again after 1, 2, 4 (through `sleep`), **with the card given back while it sleeps**. After the last try the error is raised without a sleep. The time spent at the door does not count for the timeout.'),
      `import asyncio

async def with_retry(work, limit, tries=3, seconds=0.05, sleep=asyncio.sleep):
    async with limit:
        for attempt in range(tries):
            try:
                return await work()
            except ConnectionError:
                await sleep(2 ** attempt)
`,
      { test: `waits = []
def answers(*results):
    left = list(results)
    async def work():
        result = left.pop(0)
        if result == "hang":
            await asyncio.sleep(5)
        if isinstance(result, Exception):
            raise result
        return result
    work.left = left
    return work
async def main():
    limit = asyncio.Semaphore(1)
    async def sleep(seconds):
        waits.append(seconds)
        assert not limit.locked(), "the card is held while it sleeps"
    assert await with_retry(answers(ConnectionError("a"), "hang", "good"), limit, seconds=0.02, sleep=sleep) == "good"
    assert waits == [1, 2]
    waits.clear()
    try:
        await with_retry(answers(ConnectionError("a"), ConnectionError("b"), ConnectionError("c")), limit, sleep=sleep)
    except ConnectionError as error:
        assert str(error) == "c", "the last error"
    else:
        assert False, "it must be raised"
    assert waits == [1, 2], f"no sleep after the last try: {waits}"
    work = answers(ValueError("bad"), "good")
    try:
        await with_retry(work, limit, sleep=sleep)
    except ValueError:
        assert work.left == ["good"], "a ValueError is not tried again"
    else:
        assert False
    async def hold():
        async with limit:
            await asyncio.sleep(0.08)
    holder = asyncio.create_task(hold())
    await asyncio.sleep(0)
    waits.clear()
    assert await with_retry(answers("good"), limit, seconds=0.03, sleep=sleep) == "good" and waits == [], "waiting at the door is not the fault of the request"
    await holder
asyncio.run(main())` },
      [B('`async with limit, asyncio.timeout(seconds):` داخل `try`، داخل `for`.', '`async with limit, asyncio.timeout(seconds):`, inside of the `try`, inside of the `for`.'), B('النوم بعد `except`، خارج `with`.', 'The sleep comes after the `except`, outside of the `with`.')],
      `import asyncio

async def with_retry(work, limit, tries=3, seconds=0.05, sleep=asyncio.sleep):
    for attempt in range(tries):
        try:
            async with limit, asyncio.timeout(seconds):
                return await work()
        except (ConnectionError, TimeoutError):
            if attempt == tries - 1:
                raise
        await sleep(2 ** attempt)
`),
    D(B('اكتب `async def pipeline(rows, handle, workers=3, size=5)`: منتج يقرأ من `rows` (قد يكون مولداً بلا نهاية قريبة) إلى طابور حجمه `size`، وعمّال. تعيد `(done, failed)`: عدد ما نجح، وقائمة `(row, نص الخطأ)` لكل `ValueError`. خطأ آخر يوقف كل شيء ويُرفع. ولا يُقرأ من `rows` أكثر من `size + workers + 1` قبل أن يُعالج.', 'Write `async def pipeline(rows, handle, workers=3, size=5)`: a producer reads from `rows` (perhaps a very long generator) into a queue of `size`, and there are workers. It returns `(done, failed)`: how many worked, and a list of `(row, text of the error)` for each `ValueError`. Any other error stops everything, and is raised. No more than `size + workers + 1` are read from `rows` ahead of the handling.'),
      `import asyncio

async def pipeline(rows, handle, workers=3, size=5):
    results = await asyncio.gather(*(handle(row) for row in rows), return_exceptions=True)
    return len(results), []
`,
      { test: `read = handled = ahead = 0
def rows(count):
    global read, ahead
    for n in range(count):
        read += 1
        ahead = max(ahead, read - handled)
        yield n
async def handle(n):
    global handled
    await asyncio.sleep(0.001)
    handled += 1
    if n % 10 == 7:
        raise ValueError(f"bad {n}")
    if n == 500:
        raise KeyError("a mistake in the code")
done, failed = asyncio.run(pipeline(rows(40), handle))
assert done == 36
assert sorted(failed) == [(7, "bad 7"), (17, "bad 17"), (27, "bad 27"), (37, "bad 37")]
assert ahead <= 9, f"{ahead} rows were read ahead"
assert asyncio.run(pipeline([], handle)) == (0, [])
async def forever():
    n = 499
    def endless():
        nonlocal n
        while True:
            n += 1
            yield n
    async with asyncio.timeout(2):
        await pipeline(endless(), handle)
try:
    asyncio.run(forever())
except* KeyError:
    pass
except* TimeoutError:
    assert False, "it hangs after an unexpected error"` },
      [B('`queue.shutdown()` بعد آخر `put`، و`except asyncio.QueueShutDown: return` في العامل.', '`queue.shutdown()` after the last `put`, and `except asyncio.QueueShutDown: return` in the worker.'), B('المنتج والعمّال في `TaskGroup` واحدة.', 'The producer and the workers are in one `TaskGroup`.')],
      `import asyncio

async def pipeline(rows, handle, workers=3, size=5):
    queue, done, failed = asyncio.Queue(maxsize=size), 0, []

    async def producer():
        for row in rows:
            await queue.put(row)
        queue.shutdown()

    async def worker():
        nonlocal done
        while True:
            try:
                row = await queue.get()
            except asyncio.QueueShutDown:
                return
            try:
                await handle(row)
                done += 1
            except ValueError as error:
                failed.append((row, str(error)))

    async with asyncio.TaskGroup() as group:
        group.create_task(producer())
        for _ in range(workers):
            group.create_task(worker())
    return done, failed
`),
    D(B('أصلح `Uploader`: مهمة في الخلفية ترفع ملفات من طابور. `await start()`، و`await add(name)`، و`await stop()`: تكمل كل ما في الطابور ثم تنتهي. و`await abort()`: تتوقف فوراً، وتعيد أسماء ما لم يُرفع (ومنها ما كان يُرفع الآن)، **ولا تترك مهمة تعمل**. وخطأ `OSError` في ملف يُسجل في `failed` ولا يوقف الباقي.', 'Repair the `Uploader`: a task in the background uploads files from a queue. `await start()`, `await add(name)`, and `await stop()`: it finishes all that is in the queue, and ends. `await abort()`: it stops at once, returns the names that were not uploaded (with the one that was on its way), **and leaves no task running**. An `OSError` for one file goes into `failed`, and does not stop the others.'),
      `import asyncio

class Uploader:
    def __init__(self, upload):
        self.upload, self.queue, self.failed, self.current = upload, asyncio.Queue(), [], None

    async def start(self):
        self.task = asyncio.create_task(self._work())

    async def add(self, name):
        await self.queue.put(name)

    async def _work(self):
        while True:
            try:
                await self.upload(await self.queue.get())
            except:
                self.failed.append("?")

    async def stop(self):
        self.task.cancel()

    async def abort(self):
        self.task.cancel()
        return []
`,
      { test: `sent = []
async def upload(name):
    await asyncio.sleep(0.4 if name == "b" else 0.01)
    if name == "bad":
        raise OSError("disk")
    sent.append(name)
async def normal():
    uploader = Uploader(upload)
    await uploader.start()
    for name in ("a", "bad", "b"):
        await uploader.add(name)
    await uploader.stop()
    assert sent == ["a", "b"], f"stop must finish the queue: {sent}"
    assert uploader.failed == ["bad"]
    assert uploader.task.done()
async def in_a_hurry():
    sent.clear()
    uploader = Uploader(upload)
    await uploader.start()
    for name in ("a", "b", "c"):
        await uploader.add(name)
    await asyncio.sleep(0.2)
    left = await uploader.abort()
    assert left == ["b", "c"], f"left: {left}"
    assert uploader.task.done(), "the task still runs"
    await asyncio.sleep(0.5)
    assert sent == ["a"] and uploader.failed == []
async def empty():
    uploader = Uploader(upload)
    await uploader.start()
    await asyncio.sleep(0)
    assert await uploader.abort() == []
    uploader = Uploader(upload)
    await uploader.start()
    await uploader.stop()
for test in (normal, in_a_hurry, empty):
    asyncio.run(asyncio.wait_for(test(), 5))` },
      [B('`stop`: ‏`queue.shutdown()` ثم `await self.task`. والعامل يخرج عند `QueueShutDown`.', '`stop`: a `queue.shutdown()`, and then `await self.task`. The worker leaves at a `QueueShutDown`.'), B('`abort`: ألغِ، وانتظر المهمة، ثم `self.current` وما بقي عبر `get_nowait`.', '`abort`: cancel, await the task, and then `self.current` and the rest through `get_nowait`.')],
      `import asyncio

class Uploader:
    def __init__(self, upload):
        self.upload, self.queue, self.failed, self.current = upload, asyncio.Queue(), [], None

    async def start(self):
        self.task = asyncio.create_task(self._work())

    async def add(self, name):
        await self.queue.put(name)

    async def _work(self):
        while True:
            try:
                self.current = await self.queue.get()
            except asyncio.QueueShutDown:
                return
            try:
                await self.upload(self.current)
            except OSError:
                self.failed.append(self.current)
            self.current = None

    async def stop(self):
        self.queue.shutdown()
        await self.task

    async def abort(self):
        self.task.cancel()
        try:
            await self.task
        except asyncio.CancelledError:
            pass
        left = [] if self.current is None else [self.current]
        while not self.queue.empty():
            left.append(self.queue.get_nowait())
        return left
`)
  ],
  code: [
    C(B('قالب جاهز: خط عمل بطابور وعمّال', 'A ready template: a work line with a queue and workers'), `import asyncio

async def work_line(rows, handle, workers=5, size=100, expected=(OSError, TimeoutError)):
    queue, done, failed = asyncio.Queue(maxsize=size), 0, []

    async def producer():
        for row in rows:
            await queue.put(row)                 # waits while the queue is full
        queue.shutdown()

    async def worker():
        nonlocal done
        while True:
            try:
                row = await queue.get()
            except asyncio.QueueShutDown:
                return
            try:
                await handle(row)
                done += 1
            except expected as error:
                failed.append((row, repr(error)))

    async with asyncio.TaskGroup() as group:
        group.create_task(producer())
        for _ in range(workers):
            group.create_task(worker())
    return done, failed

async def handle(row):
    await asyncio.sleep(0.001)
    if row == 13:
        raise ConnectionError("no answer")

print(asyncio.run(work_line(range(200), handle)))`),
    C(B('قالب جاهز: محاولة بمهلة داخل الحد', 'A ready template: tries with a timeout, inside of the limit'), `import asyncio
import random

async def with_retry(work, *args, limit, tries=4, seconds=20, wait=1, expected=(OSError, TimeoutError)):
    """For httpx, use expected=(httpx.TransportError, TimeoutError)"""
    for attempt in range(tries):
        try:
            async with limit, asyncio.timeout(seconds):
                return await work(*args)
        except expected:
            if attempt == tries - 1:
                raise
        await asyncio.sleep(wait * 2 ** attempt * random.uniform(0.5, 1.5))

async def main():
    turns = iter([ConnectionError("no answer"), "good"])
    async def ask():
        turn = next(turns)
        if isinstance(turn, Exception):
            raise turn
        return turn
    print(await with_retry(ask, limit=asyncio.Semaphore(5), wait=0.01))

asyncio.run(main())`)
  ],
  words: [
    W('Semaphore', 'باب فيه عدد محدود من البطاقات', 'A door with a fixed number of cards', 'A Semaphore of ten: no more than ten at once.'),
    W('CancelledError', 'ما يُرفع داخل مهمة طُلب منها التوقف', 'What is raised inside a task that was told to stop', 'Clean up, and let the CancelledError go on.'),
    W('maxsize', 'أكبر عدد ينتظر في الطابور', 'The most that may wait in a queue', 'Without a maxsize the queue eats the memory.'),
    W('backpressure', 'البطيء يبطئ السريع كي لا يتراكم العمل', 'The slow one slows down the fast one, so that work does not pile up', 'A maxsize of 100 gives you backpressure.'),
    W('burst', 'دفعة كثيرة في لحظة', 'Many at one moment', 'The service allows a burst of twenty.'),
    W('to drain', 'أفرغ ما بقي قبل التوقف', 'To empty what is left before stopping', 'On stop, the workers drain the queue.')
  ],
  read: [
    R('asyncio: queues', 'https://docs.python.org/3/library/asyncio-queue.html', 'maxsize وshutdown ومثال كامل لعمّال يأخذون من طابور', 'maxsize and shutdown, with a whole example of workers that take from a queue'),
    R('asyncio: timeouts', 'https://docs.python.org/3/library/asyncio-task.html#timeouts', 'timeout وwait_for، وكيف تغيّر المهلة وأنت في الداخل', 'timeout and wait_for, and how to change the timeout while you are inside')
  ],
  challenge: B('خذ خط العمل من القالب، وأضف إليه سطراً كل خمس ثوان: كم انتهى، وكم في الطابور، وكم في الثانية. ثم جرّبه على خدمة تجربة عندك (الأسبوع 13) بعدد عمّال 1 ثم 5 ثم 20. متى يبدأ الطابور يفرغ؟ وماذا يقول لك ذلك عن مكان البطء؟',
    'Take the work line from the template, and add a line every five seconds: how many are done, how many are in the queue, and how many a second. Then try it on a practice service of yours (week 13), with 1, 5 and then 20 workers. When does the queue begin to be empty? And what does that tell you about where the slowness is?'),
  quiz: [
    Q(B('كتبت `async with asyncio.Semaphore(5):` داخل دالة الطلب نفسها، وناديتها 200 مرة بـ `gather`. كم طلباً يفتح معاً؟', 'You wrote `async with asyncio.Semaphore(5):` inside of the function that asks, and called it 200 times with a `gather`. How many requests are open at once?'), ['`200`', '`5`', '`40`', '`1`'], B('كل نداء يصنع باباً جديداً ولا يشاركه أحد. اصنعه مرة واحدة في الخارج.', 'Each call makes a new door that nobody else uses. Make it once, outside.'), 'import asyncio\nn = most = 0\nasync def ask():\n    global n, most\n    async with asyncio.Semaphore(5):\n        n += 1; most = max(most, n)\n        await asyncio.sleep(0.01); n -= 1\nasync def main(): await asyncio.gather(*(ask() for _ in range(200)))\nasyncio.run(main()); print(most)'),
    Q(B('لماذا ينام من يعيد المحاولة خارج `async with limit`؟', 'Why does a retry sleep outside of the `async with limit`?'), [B('كي يأخذ غيره البطاقة', 'So that another one gets the card'), B('لأن `sleep` لا تعمل في الداخل', 'Because `sleep` does not work inside'), B('كي تكون المهلة أطول', 'So that the timeout is longer'), B('ليُرفع الخطأ أسرع', 'So that the error is raised sooner')], B('من ينام في الداخل يحجز مكاناً ولا يطلب شيئاً. وعشرة نائمين يوقفون العمل كله.', 'One who sleeps inside holds a place and asks for nothing. Ten sleepers stop all of the work.')),
    Q(B('أي سطر يبتلع الإلغاء؟', 'Which line swallows a cancellation?'), [B('`except BaseException: pass`', '`except BaseException: pass`'), B('`except Exception: pass`', '`except Exception: pass`'), B('`finally: close()`', '`finally: close()`'), B('`except (OSError, ValueError): raise`', '`except (OSError, ValueError): raise`')], B('CancelledError من BaseException مباشرة، كي لا تمسكه except Exception العادية. ومثلها except العارية.', 'A CancelledError comes straight from BaseException, so that an ordinary except Exception does not catch it. A bare except does the same.'), 'import asyncio\nasync def a():\n    try: await asyncio.sleep(1)\n    except BaseException: pass\nasync def b():\n    try: await asyncio.sleep(1)\n    except Exception: pass\nasync def main():\n    r = []\n    for f in (a, b):\n        t = asyncio.create_task(f()); await asyncio.sleep(0); t.cancel()\n        await asyncio.wait([t]); r.append(t.cancelled())\n    print("except BaseException: pass" if r == [False, True] else r)\nasyncio.run(main())'),
    Q(B('المنتج أسرع من العمّال عشر مرات، والطابور `Queue(maxsize=100)`. ماذا يحدث؟', 'The producer is ten times as fast as the workers, with a `Queue(maxsize=100)`. What happens?'), [B('المنتج ينتظر عند `put`', 'The producer waits at the `put`'), B('تُحذف أقدم العناصر', 'The oldest items are dropped'), B('يُرفع `QueueFull`', 'A `QueueFull` is raised'), B('يكبر الطابور إلى 1000', 'The queue grows to 1000')], B('هذا هو الضغط العكسي، والذاكرة ثابتة. أما QueueFull فترفعها put_nowait التي لا تنتظر.', 'This is backpressure, and the memory is steady. A QueueFull is raised by put_nowait, which does not wait.')),
    Q(B('طلب «ادفع 500» أخذ أطول من مهلته، فأُلغي. هل دُفع المبلغ؟', 'The request “pay 500” took longer than its timeout, and was cancelled. Was the money paid?'), [B('لا تعرف', 'You do not know'), B('لا، فقد أُلغي', 'No, it was cancelled'), B('نعم، فقد أُرسل', 'Yes, it was sent'), B('نصفه فقط', 'Only half of it')], B('ألغيت انتظارك، لا عمل الخادم. فأعد بمفتاح يمنع التكرار، أو اسأل عن حالة الدفعة أولاً.', 'You cancelled your waiting, and not the work of the server. Try again with a key that stops doubles, or ask first what became of the payment.')),
    Q(B('متى تكتب أن العنصر `P7` انتهى، في ملف التقدم؟', 'When do you write into the progress file that the item `P7` is done?'), [B('بعد نجاح العمل مباشرة', 'Right after the work succeeded'), B('قبل العمل، كي لا يتكرر', 'Before the work, so that it is not repeated'), B('مرة واحدة في نهاية البرنامج', 'Once, at the end of the program'), B('عند أخذه من الطابور', 'When it is taken from the queue')], B('لو كتبت قبله وانقطع الكهرباء ضاع العنصر إلى الأبد. وبعده: أسوأ ما يحدث أن يُعاد مرة.', 'If you write it before and the power goes, the item is lost for ever. After it, the worst is that it is done once more.')),
    T(B('الطلب يأخذ نصف ثانية، والباب `Semaphore(10)`. كم طلباً في الثانية تقريباً؟', 'A request takes half a second, and the door is a `Semaphore(10)`. About how many requests a second is that?'), ['20'], B('عشرة ÷ 0.5. فإن كان المسموح خمسة في الثانية، فالباب وحده لا يكفي: تحتاج إلى إيقاع.', 'Ten ÷ 0.5. If five a second are allowed, the door alone is not enough: you need a pace.'), null, 'print(int(10 / 0.5))'),
    T(B('أي دالة في `asyncio.Queue` تقول للعمّال: لا مزيد؟ (من 3.13)', 'Which method of `asyncio.Queue` tells the workers that there is no more? (since 3.13)'), ['shutdown', 'shutdown()', 'queue.shutdown()', 'queue.shutdown'], B('يفرغون ما بقي، ثم يُرفع QueueShutDown عند get لكل منهم.', 'They empty what is left, and then the get of each of them raises a QueueShutDown.')),
    O(B('رتّب محاولة واحدة لطلب في برنامج مؤدب.', 'Put in order one try of a request in a polite program.'), [B('خذ بطاقة من الباب', 'Take a card at the door'), B('ابدأ المهلة', 'Start the timeout'), B('أرسل وانتظر', 'Send, and wait'), B('أعد البطاقة', 'Give the card back'), B('نَم إن فشل', 'Sleep, if it failed')], B('المهلة بعد البطاقة، كي لا يُحسب وقت الطابور. والنوم بعد إعادتها، كي يعمل غيرك.', 'The timeout comes after the card, so that the time in the line does not count. The sleep comes after you gave it back, so that others can work.'))
  ]
};
