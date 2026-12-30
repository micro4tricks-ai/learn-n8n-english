// Python week 27, day 4 — asyncio from nothing: the coroutine and await, starting things together, TaskGroup and errors, one blocking line, async with and async for.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('asyncio: خيط واحد لا يقف', 'asyncio: a single thread that never stands still'),
  goal: B('تكتب دوال `async` وتشغّلها معاً، وتعرف ماذا يحدث حين تفشل واحدة، ولماذا قد يوقف سطر واحد كل شيء.',
    'You write `async` functions and run them together, know what happens when one fails, and why a single line can bring everything to a stop.'),
  learn: [
    L(B('`async def` و`await`', '`async def` and `await`'),
      B('الخيوط: عشرة أشخاص، كل منهم ينتظر رداً. asyncio: **شخص واحد** أرسل عشرة طلبات، ويذهب إلى من يأتي رده أولاً. لا خيوط ولا أقفال تقريباً، وألف انتظار لا يكلف ألف خيط.\n\nوالثمن: أن تقول **أنت** أين تنتظر. وهذا معنى `await`: «هنا سأنتظر، فاعمل غيري».\n\n```\nasync def ask(sku):\n    await asyncio.sleep(0.2)     # مكان الانتظار\n    return sku, 10\n```\n\n- **`ask("P1")` لا تنفذ شيئاً.** تعيد **coroutine**: دالة متوقفة عند أول سطر، كالمولد تماماً.\n- **`await ask("P1")`** تشغّلها وتعطيك الناتج. ولا تُكتب إلا داخل `async def`.\n- **`asyncio.run(main())`** تبدأ كل شيء، مرة واحدة، في آخر البرنامج. من ينظم الأدوار اسمه **حلقة الأحداث** (event loop).\n\n**أكثر خطأ:** نسيت `await`. لا يحدث شيء، ولا خطأ، ثم سطر على الشاشة:\n\n```\nRuntimeWarning: coroutine \'save\' was never awaited\n```\n\nاعتبره خطأً دائماً: شيء ظننت أنه حدث، ولم يحدث.\n\nوالدالة `async` «تعدي»: من ينادي `async` يصير `async`. لذلك ابدأ بها حين تحتاج إليها، لا لأنها أحدث.',
        'Threads: ten people, each waiting for an answer. asyncio: **one person** who has sent ten requests, and goes to whichever answer comes first. There are no threads, hardly a lock, and a thousand waits do not cost a thousand threads.\n\nThe price: **you** have to say where you wait. That is what `await` means: “I wait here, let the others work”.\n\n```\nasync def ask(sku):\n    await asyncio.sleep(0.2)     # the place of the wait\n    return sku, 10\n```\n\n- **`ask("P1")` does nothing.** It returns a **coroutine**: a function that stands before its first line, just like a generator.\n- **`await ask("P1")`** runs it, and gives you the result. You can write it only inside of an `async def`.\n- **`asyncio.run(main())`** starts it all, once, at the end of the program. The one who gives out the turns is called the **event loop**.\n\n**The most common mistake:** you forgot the `await`. Nothing happens, there is no error, and then a line on the screen:\n\n```\nRuntimeWarning: coroutine \'save\' was never awaited\n```\n\nAlways take it for an error: something that you believed had happened did not.\n\nAnd `async` is catching: whoever calls an `async` function becomes `async`. So begin with it when you need it, and not because it is newer.'),
      `import asyncio

saved = []

async def save(name):
    await asyncio.sleep(0.01)
    saved.append(name)
    return f"{name} saved"

async def main():
    forgotten = save("Sara")                     # no await: nothing runs
    print(type(forgotten).__name__, "| saved:", saved)
    print(await forgotten, "| saved:", saved)
    print(await save("Omar"), "| saved:", saved)

asyncio.run(main())`,
      B('كتبت `db.commit()` بلا `await` بعد أن انتقلت إلى مكتبة `async`. كل الاختبارات اليدوية بدت سليمة، ولم يُحفظ طلب واحد. والسطر `was never awaited` كان في السجل منذ أول دقيقة.', 'You wrote `db.commit()` without an `await` after moving to an `async` library. All looked fine when you tried it by hand, and not one order was saved. The line `was never awaited` had been in the log from the first minute.'), { run: 1 }),
    L(B('معاً: `gather`', 'Together: `gather`'),
      B('هذا الكود `async`، وبطيء كالعادي تماماً:\n\n```\nfor sku in skus:\n    prices.append(await ask(sku))    # واحد، ثم التالي\n```\n\n`await` تعني «انتظر هذا»، فتنتظر كلاً منها قبل أن تبدأ ما بعده. لكي تعمل معاً، **ابدأها كلها، ثم انتظر**:\n\n```\nprices = await asyncio.gather(*(ask(sku) for sku in skus))\n```\n\nالنتائج بترتيب الأسئلة، كما في `map`.\n\nوخلفها فكرة واحدة: **`Task`**، أي coroutine سُلّمت إلى الحلقة لتعمل بينما تعمل أنت:\n\n```\ntask = asyncio.create_task(ask("P1"))   # بدأت\n...                                      # اعمل شيئاً آخر فيه await\nprice = await task                       # الآن أريد الناتج\n```\n\n**متى ينتقل الدور؟** عند `await` فقط، وحين يوجد انتظار حقيقي. بين `await` والتالية لا يدخل أحد. لذلك لا يضيع `count += 1` هنا. لكن هذا يضيع، كالأمس تماماً:\n\n```\nleft = await read_stock()\nawait write_stock(left - 1)       # دخل غيرك بينهما\n```\n\nولهذا `asyncio.Lock` مع `async with`، أو اجعل قاعدة البيانات تطرح بنفسها.',
        'This code is `async`, and just as slow as the ordinary one:\n\n```\nfor sku in skus:\n    prices.append(await ask(sku))    # one, and then the next\n```\n\n`await` means “wait for this”, so it waits for each before it begins the next. To have them work together, **start them all, and then wait**:\n\n```\nprices = await asyncio.gather(*(ask(sku) for sku in skus))\n```\n\nThe results come in the order of the questions, as with `map`.\n\nThere is one idea behind it: the **`Task`**, a coroutine that was handed to the loop, to work while you work:\n\n```\ntask = asyncio.create_task(ask("P1"))   # it has begun\n...                                      # do something else that has an await\nprice = await task                       # now I want the result\n```\n\n**When does the turn change?** Only at an `await`, and only if there is a real wait. Between one `await` and the next, nobody comes in. That is why a `count += 1` is never lost here. But this is, just as yesterday:\n\n```\nleft = await read_stock()\nawait write_stock(left - 1)       # another one came in between\n```\n\nFor that there is `asyncio.Lock` with an `async with`, or let the database do the subtraction.'),
      `import asyncio
import time

async def ask(sku, seconds):
    await asyncio.sleep(seconds)
    print(f"   {sku} answered")
    return sku

async def main():
    questions = [("P1", 0.3), ("P2", 0.1), ("P3", 0.2)]

    start = time.perf_counter()
    for question in questions:
        await ask(*question)
    print(f"one by one: {time.perf_counter() - start:.1f} s\\n")

    start = time.perf_counter()
    answers = await asyncio.gather(*(ask(*question) for question in questions))
    print(f"together: {time.perf_counter() - start:.1f} s, in the order of the questions: {answers}")

asyncio.run(main())`,
      B('حولت البرنامج إلى `async` في يومين، والوقت لم يتغير ثانية واحدة. كان في قلبه `for` فيها `await`. كل ما نقص هو `gather`.', 'You turned the program into `async` in two days, and it was not a second faster. At its heart was a `for` with an `await` in it. All that was missing was a `gather`.'), { run: 1 }),
    L(B('واحدة فشلت: `TaskGroup`', 'One of them failed: `TaskGroup`'),
      B('عشر مهام معاً، والثالثة رفعت خطأ. ماذا تريد؟ جوابان، ولكل منهما أداة.\n\n**«إما الكل وإما لا شيء»**: صفحة تحتاج إلى العميل وطلباته ورصيده. إن نقص واحد فلا معنى للباقي.\n\n```\nasync with asyncio.TaskGroup() as group:\n    customer = group.create_task(get_customer(5))\n    orders = group.create_task(get_orders(5))\nprint(customer.result(), orders.result())\n```\n\nعند أول خطأ **تُلغى البقية**، وينتظر حتى تتوقف كلها، ثم يُرفع الخطأ. لا مهمة تبقى تعمل في الخلفية. والأخطاء تأتي في مجموعة، لأن أكثر من واحدة قد تفشل، فتُمسك بنجمة:\n\n```\nexcept* ConnectionError as group:\n    print(group.exceptions)\n```\n\n**«أعطني ما نجح»**: خمسمئة منتج، وفشل ثلاثة:\n\n```\nresults = await asyncio.gather(*jobs, return_exceptions=True)\n```\n\nلا يُرفع شيء، والخطأ يأتي **كقيمة** في مكانه من القائمة. فافحص كل عنصر بـ `isinstance(r, Exception)`، وإلا جمعت خطأً مع رقم. والأوضح غالباً أن تمسك الدالة خطأها بنفسها وتعيد `(sku, None, "no answer")`.\n\nأما `gather` بلا هذا المتغير فأسوأ الاثنين: ترفع أول خطأ، و**الباقي يكمل دون أن ينظر إليه أحد**.',
        'Ten tasks together, and the third one raised an error. What do you want? There are two answers, and a tool for each.\n\n**“All of it or nothing”**: a page needs the customer, the orders and the balance. If one is missing, the rest has no meaning.\n\n```\nasync with asyncio.TaskGroup() as group:\n    customer = group.create_task(get_customer(5))\n    orders = group.create_task(get_orders(5))\nprint(customer.result(), orders.result())\n```\n\nAt the first error **the others are cancelled**, it waits until all have stopped, and then the error is raised. No task is left running in the background. The errors come in a group, since more than one may fail, and you catch them with a star:\n\n```\nexcept* ConnectionError as group:\n    print(group.exceptions)\n```\n\n**“Give me what worked”**: five hundred products, and three failed:\n\n```\nresults = await asyncio.gather(*jobs, return_exceptions=True)\n```\n\nNothing is raised, and the error comes **as a value**, in its place in the list. So check each item with an `isinstance(r, Exception)`, or you will add an error to a number. It is often clearer if the function catches its own error, and returns `(sku, None, "no answer")`.\n\nA `gather` without this setting is the worst of both: it raises the first error, and **the others go on with nobody looking at them**.'),
      `import asyncio

async def ask(sku, seconds):
    try:
        await asyncio.sleep(seconds)
    except asyncio.CancelledError:
        print(f"   {sku} was told to stop")
        raise
    if sku == "P2":
        raise ConnectionError("P2: no answer")
    print(f"   {sku} answered")
    return 10

QUESTIONS = [("P1", 0.05), ("P2", 0.10), ("P3", 0.15)]

async def main():
    print("all or nothing:")
    try:
        async with asyncio.TaskGroup() as group:
            tasks = [group.create_task(ask(*question)) for question in QUESTIONS]
    except* ConnectionError as errors:
        print("   failed:", *errors.exceptions)

    print("what worked:")
    results = await asyncio.gather(*(ask(*question) for question in QUESTIONS), return_exceptions=True)
    print("  ", results, "sum:", sum(r for r in results if not isinstance(r, Exception)))

asyncio.run(main())`,
      B('استعملت `gather` العادية لإرسال رسائل، وفشلت الأولى. رأيت خطأ فأعدت التشغيل، ولم تعلم أن التسع والتسعين الباقية كانت قد أُرسلت، فوصلت مرتين.', 'You used an ordinary `gather` to send messages, and the first one failed. You saw an error and ran it again, and did not know that the other ninety-nine had gone out. They arrived twice.'), { run: 1 }),
    L(B('سطر واحد يوقف الجميع', 'One line that stops everybody'),
      B('شخص واحد يدير عشرة طلبات. ماذا لو نام؟\n\n```\nasync def rude():\n    time.sleep(3)          # لا await: لا يترك الدور\n```\n\nلا أحد يعمل ثلاث ثوان. لا رد يُقرأ، ولا مهلة تعمل، وفي خادم FastAPI **يتوقف كل الزوار**. ومن يوقف الحلقة:\n\n| السطر | بدلاً منه |\n|---|---|\n| `time.sleep(1)` | `await asyncio.sleep(1)` |\n| `requests.get(url)` | عميل `async` مثل httpx |\n| `sqlite3`، وExcel، وملف كبير | `await asyncio.to_thread(work, x)` |\n| حساب من ثانيتين | عمليات، من الأمس |\n\n**`asyncio.to_thread`** ترسل دالة عادية إلى خيط، وتنتظرها دون أن تقف. هي الجسر بين الكود القديم والجديد:\n\n```\nrows = await asyncio.to_thread(read_excel, path)\n```\n\nوكل ما تعلمته عن الخيوط ينطبق على ما بداخلها.\n\n**كيف تعرف أن عندك سطراً كهذا؟** شغّل بوضع الفحص، فيكتب كل ما أخذ أكثر من عُشر ثانية، ومعه كل `await` منسية:\n\n```\nasyncio.run(main(), debug=True)\n```\n\nفي المتصفح لا توجد خيوط، فيعمل `to_thread` في مكانه: شغّل المثال على حاسوبك لترى الفرق.',
        'One person looks after ten requests. What if that person falls asleep?\n\n```\nasync def rude():\n    time.sleep(3)          # no await: the turn is not given up\n```\n\nNobody works for three seconds. No answer is read, no timeout works, and in a FastAPI server **all of the visitors stand still**. These stop the loop:\n\n| The line | In its place |\n|---|---|\n| `time.sleep(1)` | `await asyncio.sleep(1)` |\n| `requests.get(url)` | an `async` client such as httpx |\n| `sqlite3`, Excel, a large file | `await asyncio.to_thread(work, x)` |\n| two seconds of computing | processes, from yesterday |\n\n**`asyncio.to_thread`** sends an ordinary function to a thread, and waits for it without standing still. It is the bridge between old code and new:\n\n```\nrows = await asyncio.to_thread(read_excel, path)\n```\n\nAnd all that you learned about threads holds for what is inside of it.\n\n**How do you know that you have such a line?** Run it in the debug mode; it writes down everything that took longer than a tenth of a second, and each forgotten `await`:\n\n```\nasyncio.run(main(), debug=True)\n```\n\nThere are no threads in the browser, so there `to_thread` works in place: run the example on your computer to see the difference.'),
      `import asyncio
import time

async def ticks(start):
    for _ in range(3):
        await asyncio.sleep(0.05)
        print(f"   tick at {time.perf_counter() - start:.2f}")

async def rude():
    time.sleep(0.3)

async def main():
    start = time.perf_counter()
    print("with time.sleep in an async function:")
    await asyncio.gather(ticks(start), rude())
    start = time.perf_counter()
    print("the same through to_thread:")
    await asyncio.gather(ticks(start), asyncio.to_thread(time.sleep, 0.3))

asyncio.run(main())

# with time.sleep in an async function:
#    tick at 0.30
#    tick at 0.37
#    tick at 0.44
# the same through to_thread:
#    tick at 0.06
#    tick at 0.13
#    tick at 0.19`,
      B('خادم FastAPI سريع في التجربة، وبطيء مع عشرة زوار. في إحدى دوال `async def` كان سطر `requests.get` إلى خدمة تأخذ ثانيتين. كل زائر كان ينتظر كل من قبله.', 'A FastAPI server was fast in the trial, and slow with ten visitors. One of its `async def` functions had a `requests.get` to a service that takes two seconds. Each visitor waited for all of those before.'), { show: 1 }),
    L(B('`async with` و`async for`', '`async with` and `async for`'),
      B('فتح اتصال انتظار، وإغلاقه انتظار، والصفحة التالية انتظار. لذلك لكل منها شكل `async`:\n\n```\nasync with httpx.AsyncClient(timeout=20) as client:\n    answer = await client.get(url)\n```\n\n**عميل واحد للبرنامج كله**، لا واحد لكل طلب: هو يحفظ الاتصالات المفتوحة، كما تفعل `Session`. افتحه في `main` ومرره.\n\n**`async for`** حلقة تنتظر بين عنصر وآخر، والمولد الذي فيه `await` و`yield` يعطيها ما تحتاج إليه. فتصير الصفحات من الأسبوع 25:\n\n```\nasync def items(client):\n    page = 1\n    while page:\n        answer = await client.get("/orders", params={"page": page})\n        data = answer.json()\n        for item in data["items"]:\n            yield item\n        page = data["next"]\n\nasync for order in items(client):\n    ...\n```\n\nانتبه: **`async for` لا تجعل شيئاً يعمل معاً**. هي تترك الدور لغيرها أثناء الانتظار، لكنها هي نفسها تمر على العناصر واحداً واحداً.\n\nولتكتب مثلها: `@asynccontextmanager` من الأسبوع 26، أو `__aenter__` و`__aexit__`.\n\n**متى asyncio ومتى الخيوط؟** عشرات الطلبات ومكتبة عادية: خيوط، وانتهيت. مئات أو آلاف، أو خادم، أو مكتبة هي `async` أصلاً: asyncio.',
        'Opening a connection is a wait, closing it is a wait, and the next page is a wait. So each of them has an `async` form:\n\n```\nasync with httpx.AsyncClient(timeout=20) as client:\n    answer = await client.get(url)\n```\n\n**One client for the whole program**, and not one for each request: it keeps the open connections, as a `Session` does. Open it in `main`, and hand it on.\n\n**`async for`** is a loop that waits between one item and the next, and a generator with both an `await` and a `yield` gives it what it needs. So the pages of week 25 become:\n\n```\nasync def items(client):\n    page = 1\n    while page:\n        answer = await client.get("/orders", params={"page": page})\n        data = answer.json()\n        for item in data["items"]:\n            yield item\n        page = data["next"]\n\nasync for order in items(client):\n    ...\n```\n\nTake care: **an `async for` does not make anything work together**. It gives the turn to others while it waits, but it goes through its own items one by one.\n\nTo write such things yourself: `@asynccontextmanager` from week 26, or `__aenter__` and `__aexit__`.\n\n**When asyncio, and when threads?** Dozens of requests with an ordinary library: threads, and you are done. Hundreds or thousands, a server, or a library that is `async` anyway: asyncio.'),
      `import asyncio

class Client:
    """Stands in for httpx.AsyncClient: three pages of orders."""
    async def __aenter__(self):
        print("connected")
        return self

    async def __aexit__(self, kind, error, trace):
        print("closed")

    async def get(self, page):
        await asyncio.sleep(0.02)
        return {"items": [page * 10, page * 10 + 1], "next": page + 1 if page < 3 else None}

async def items(client):
    page = 1
    while page:
        data = await client.get(page)
        for item in data["items"]:
            yield item
        page = data["next"]

async def main():
    async with Client() as client:
        async for order in items(client):
            print("order", order)
        print("large:", [order async for order in items(client) if order > 20])

asyncio.run(main())`,
      B('فتحت `AsyncClient` جديداً داخل دالة الطلب نفسها. ألف طلب، وألف اتصال، وألف مصافحة مشفرة. كان أبطأ من عشرة خيوط، ثم رفض النظام فتح المزيد.', 'You opened a new `AsyncClient` inside of the function that asks. A thousand requests, a thousand connections, a thousand encrypted handshakes. It was slower than ten threads, and then the system refused to open more.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول احذف `await` من السطر الأخير في `main` وشغّل على حاسوبك. ماذا يظهر؟', 'In the first example, take the `await` out of the last line of `main`, and run it on your computer. What shows?', 'كائن coroutine بدلاً من النص، ثم `was never awaited`.', 'A coroutine object in place of the text, and then `was never awaited`.'),
    P('توقع وقت المثال الثاني لو كانت الأسئلة عشرة، وكلها 0.3. ثم جرّب.', 'Say how long the second example takes with ten questions of 0.3 each. Then try it.', 'واحداً واحداً: 3 ثوان. معاً: 0.3.', 'One by one: 3 seconds. Together: 0.3.'),
    P('في مثال `TaskGroup` اجعل P1 هي التي تفشل بدلاً من P2. ماذا يُطبع؟', 'In the example of the `TaskGroup`, let P1 fail in place of P2. What is printed?', 'لا أحد أجاب: P2 وP3 أُمرا بالتوقف.', 'Nobody answered: P2 and P3 were told to stop.'),
    P('شغّل مثال `rude` على حاسوبك مع `debug=True`. اقرأ ما يكتبه.', 'Run the example with `rude` on your computer, with `debug=True`. Read what it writes.', '`Executing <Task ...> took 0.3xx seconds`، ومعه اسم الدالة.', '`Executing <Task ...> took 0.3xx seconds`, with the name of the function.'),
    P('ابحث في مشروع FastAPI عندك عن `async def` فيها `requests` أو `sqlite3` أو `time.sleep`.', 'Search your FastAPI project for an `async def` that has `requests`, `sqlite3` or `time.sleep` in it.', 'أسهل علاج: احذف كلمة `async`، فتشغّلها FastAPI في خيط (الأسبوع 21).', 'The easiest cure: take away the word `async`, and FastAPI runs it in a thread (week 21).'),
    P('اكتب جملة واحدة: لماذا لا يضيع `count += 1` في asyncio، ويضيع في الخيوط؟', 'Write a single sentence: why is a `count += 1` never lost in asyncio, and can be in threads?', 'لأن الدور ينتقل عند `await` فقط، ولا `await` في منتصف السطر.', 'Because the turn changes only at an `await`, and there is none in the middle of the line.')
  ],
  drills: [
    D(B('اكتب `async def prices(ask, skus)`: تسأل عن كل المنتجات **معاً** وتعيد قاموساً `{sku: price}` بترتيب `skus`. المنتج المكرر يُسأل عنه مرة واحدة.', 'Write `async def prices(ask, skus)`: it asks about all of the products **together**, and returns a dictionary `{sku: price}` in the order of `skus`. A product that comes twice is asked about only once.'),
      `import asyncio

async def prices(ask, skus):
    found = {}
    for sku in skus:
        found[sku] = await ask(sku)
    return found
`,
      { test: `asked, open_now, most = [], 0, 0
async def ask(sku):
    global open_now, most
    asked.append(sku)
    open_now += 1
    most = max(most, open_now)
    await asyncio.sleep(0.01 if sku == "P2" else 0.02)
    open_now -= 1
    return int(sku[1:]) * 10
result = asyncio.run(prices(ask, ["P3", "P2", "P3", "P1"]))
assert result == {"P3": 30, "P2": 20, "P1": 10}
assert list(result) == ["P3", "P2", "P1"]
assert sorted(asked) == ["P1", "P2", "P3"], f"asked: {asked}"
assert most == 3, f"only {most} at the same time"
assert asyncio.run(prices(ask, [])) == {}` },
      [B('`dict.fromkeys(skus)` تحذف المكرر وتحفظ الترتيب.', '`dict.fromkeys(skus)` drops the repeats, and keeps the order.'), B('`await asyncio.gather(*(ask(s) for s in unique))` ثم `zip`.', '`await asyncio.gather(*(ask(s) for s in unique))`, and then a `zip`.')],
      `import asyncio

async def prices(ask, skus):
    unique = list(dict.fromkeys(skus))
    found = await asyncio.gather(*(ask(sku) for sku in unique))
    return dict(zip(unique, found))
`),
    D(B('اكتب `async def ask_all(ask, skus)`: كلها معاً، وتعيد `(done, failed)`: ما نجح `{sku: ناتج}`، وما فشل `{sku: نص الخطأ}`، وكلاهما بترتيب `skus`. أمسك `ConnectionError` و`TimeoutError` فقط. أي خطأ آخر يُرفع، و**لا تبقى مهمة تعمل بعده**.', 'Write `async def ask_all(ask, skus)`: all together, and it returns `(done, failed)`: what worked, `{sku: result}`, and what failed, `{sku: text of the error}`, both in the order of `skus`. Catch only `ConnectionError` and `TimeoutError`. Any other error is raised, and **no task is left running after it**.'),
      `import asyncio

async def ask_all(ask, skus):
    results = await asyncio.gather(*(ask(sku) for sku in skus), return_exceptions=True)
    return dict(zip(skus, results)), {}
`,
      { test: `finished = []
async def ask(sku):
    await asyncio.sleep({"P1": 0.4, "P2": 0.01, "P3": 0.02, "BUG": 0.005}[sku])
    if sku == "P2":
        raise ConnectionError("no answer")
    if sku == "P3":
        raise TimeoutError("too slow")
    if sku == "BUG":
        raise KeyError("prise")
    finished.append(sku)
    return 10
assert asyncio.run(ask_all(ask, ["P3", "P1", "P2"])) == ({"P1": 10}, {"P3": "too slow", "P2": "no answer"})
async def with_a_bug():
    finished.clear()
    try:
        await ask_all(ask, ["P1", "BUG"])
    except* KeyError:
        pass
    else:
        assert False, "a mistake in the code must be raised"
    await asyncio.sleep(0.5)
    assert finished == [], "P1 went on after the error"
asyncio.run(with_a_bug())
assert asyncio.run(ask_all(ask, [])) == ({}, {})` },
      [B('دالة داخلية `one(sku)` تمسك خطأها وتعيد `(sku, ناتج, خطأ)`.', 'An inner function `one(sku)` catches its own error, and returns `(sku, result, error)`.'), B('شغّلها في `TaskGroup`: يلغي الباقي عند خطأ لم تمسكه.', 'Run them in a `TaskGroup`: it cancels the others at an error that you did not catch.')],
      `import asyncio

async def ask_all(ask, skus):
    done, failed = {}, {}

    async def one(sku):
        try:
            return await ask(sku), None
        except (ConnectionError, TimeoutError) as error:
            return None, str(error)

    async with asyncio.TaskGroup() as group:
        tasks = {sku: group.create_task(one(sku)) for sku in skus}
    for sku, task in tasks.items():
        result, error = task.result()
        if error is None:
            done[sku] = result
        else:
            failed[sku] = error
    return done, failed
`),
    D(B('`page_data(api, customer)` تطلب أربعة أشياء واحداً بعد الآخر. العميل يُطلب أولاً (رقمه الداخلي `id` لازم للباقي)، ثم الثلاثة معاً. وإن فشل `api.offers` وحده بأي `Exception` فالعروض `[]`، وغيره يُرفع. النتيجة: `{"customer", "orders", "balance", "offers"}`.', '`page_data(api, customer)` asks for four things, one after another. The customer comes first (the others need the inner `id`), and then the three together. If only `api.offers` fails, with any `Exception`, the offers are `[]`; any other error is raised. The result: `{"customer", "orders", "balance", "offers"}`.'),
      `import asyncio

async def page_data(api, customer):
    who = await api.customer(customer)
    orders = await api.orders(who["id"])
    balance = await api.balance(who["id"])
    offers = await api.offers(who["id"])
    return {"customer": who, "orders": orders, "balance": balance, "offers": offers}
`,
      { test: `import time
class Api:
    def __init__(self, broken=()):
        self.broken, self.open, self.most, self.cancelled = broken, 0, 0, []
    async def call(self, name, value):
        self.open += 1
        self.most = max(self.most, self.open)
        try:
            await asyncio.sleep(0.01 if name in self.broken else 0.4)
        except asyncio.CancelledError:
            self.cancelled.append(name)
            raise
        finally:
            self.open -= 1
        if name in self.broken:
            raise ConnectionError(name)
        return value
    async def customer(self, name): return await self.call("customer", {"id": 7, "name": name})
    async def orders(self, id): return await self.call("orders", [f"order of {id}"])
    async def balance(self, id): return await self.call("balance", id * 100)
    async def offers(self, id): return await self.call("offers", ["10% off"])
api = Api()
assert asyncio.run(page_data(api, "Sara")) == {"customer": {"id": 7, "name": "Sara"}, "orders": ["order of 7"], "balance": 700, "offers": ["10% off"]}
assert api.most == 3, f"{api.most} at the same time"
assert asyncio.run(page_data(Api({"offers"}), "Sara"))["offers"] == []
api = Api({"balance"})
try:
    asyncio.run(page_data(api, "Sara"))
except* ConnectionError:
    pass
else:
    assert False, "no page without a balance"
assert sorted(api.cancelled) == ["offers", "orders"], f"cancelled: {api.cancelled}"` },
      [B('دالة صغيرة حول `api.offers` تمسك `Exception` وتعيد `[]`.', 'A small function around `api.offers` that catches an `Exception`, and returns `[]`.'), B('`CancelledError` ليس `Exception`، فلا تبتلعه تلك الدالة.', 'A `CancelledError` is not an `Exception`, so that function does not swallow it.')],
      `import asyncio

async def page_data(api, customer):
    who = await api.customer(customer)

    async def offers():
        try:
            return await api.offers(who["id"])
        except Exception:
            return []

    async with asyncio.TaskGroup() as group:
        orders = group.create_task(api.orders(who["id"]))
        balance = group.create_task(api.balance(who["id"]))
        extra = group.create_task(offers())
    return {"customer": who, "orders": orders.result(), "balance": balance.result(), "offers": extra.result()}
`),
    D(B('اكتب المولد `async def items(fetch, start=1)`: ‏`await fetch(page)` تعيد `(عناصر, الصفحة التالية أو None)`. يعطي العناصر، ويطلب الصفحة التالية **قبل** أن يحتاج إليها، بينما يعمل من يقرأ. وإن توقف القارئ مبكراً تُلغى الصفحة التي كانت في الطريق.', 'Write the generator `async def items(fetch, start=1)`: `await fetch(page)` returns `(items, the next page or None)`. It gives the items, and asks for the next page **before** it is needed, while the reader works. If the reader stops early, the page that was on its way is cancelled.'),
      `import asyncio

async def items(fetch, start=1):
    page = start
    while page:
        found, page = await fetch(page)
        for item in found:
            yield item
`,
      { test: `log = []
async def fetch(page):
    log.append(f"ask {page}")
    try:
        await asyncio.sleep(0.02)
    except asyncio.CancelledError:
        log.append(f"cancel {page}")
        raise
    log.append(f"got {page}")
    return [page * 10, page * 10 + 1], (page + 1 if page < 3 else None)
async def read():
    found = []
    async for item in items(fetch):
        log.append(f"use {item}")
        await asyncio.sleep(0.015)
        found.append(item)
    return found
assert asyncio.run(read()) == [10, 11, 20, 21, 30, 31]
assert log.index("ask 2") < log.index("use 11"), f"page 2 was asked for too late: {log}"
assert log.count("ask 3") == 1
log.clear()
async def stop_early():
    reader = items(fetch)
    async for item in reader:
        await asyncio.sleep(0.001)
        break
    await reader.aclose()
    await asyncio.sleep(0)
asyncio.run(stop_early())
assert log == ["ask 1", "got 1", "ask 2", "cancel 2"], log
async def one_page(page):
    return ["only"], None
async def all_of(reader):
    return [item async for item in reader]
assert asyncio.run(all_of(items(one_page))) == ["only"]` },
      [B('`task = asyncio.create_task(fetch(page))` بعد وصول الصفحة وقبل أول `yield`.', '`task = asyncio.create_task(fetch(page))`, after a page has come and before the first `yield`.'), B('`try/finally` حول كل شيء، وفيها `task.cancel()` إن وُجدت مهمة.', 'A `try/finally` around it all, with a `task.cancel()` if there is a task.')],
      `import asyncio

async def items(fetch, start=1):
    task = asyncio.create_task(fetch(start))
    try:
        while task:
            found, following = await task
            task = asyncio.create_task(fetch(following)) if following else None
            for item in found:
                yield item
    finally:
        if task:
            task.cancel()
`),
    D(B('مكتبتك القديمة `read(path)` عادية وبطيئة، والبرنامج `async`. اكتب `async def read_all(read, paths, to_thread=asyncio.to_thread)`: كل الملفات معاً عبر `to_thread`، والناتج قاموس بترتيب `paths`. ملف غير موجود (`FileNotFoundError`) قيمته `None`.', 'Your old library `read(path)` is ordinary and slow, and the program is `async`. Write `async def read_all(read, paths, to_thread=asyncio.to_thread)`: all of the files together through `to_thread`, with a dictionary as the result, in the order of `paths`. A file that is not there (`FileNotFoundError`) has the value `None`.'),
      `import asyncio

async def read_all(read, paths, to_thread=asyncio.to_thread):
    return {path: read(path) for path in paths}
`,
      { test: `through, open_now, most = [], 0, 0
async def pretend(function, *args):
    global open_now, most
    through.append(args)
    open_now += 1
    most = max(most, open_now)
    await asyncio.sleep(0.01)
    open_now -= 1
    return function(*args)
def read(path):
    if path == "gone.txt":
        raise FileNotFoundError(path)
    if path == "locked.txt":
        raise PermissionError(path)
    return path.upper()
assert asyncio.run(read_all(read, ["b.txt", "gone.txt", "a.txt"], pretend)) == {"b.txt": "B.TXT", "gone.txt": None, "a.txt": "A.TXT"}
assert through == [("b.txt",), ("gone.txt",), ("a.txt",)], f"what went to a thread: {through}"
assert most == 3, "one after another"
try:
    asyncio.run(read_all(read, ["locked.txt"], pretend))
except* PermissionError:
    pass
else:
    assert False, "a locked file is a real problem"
assert asyncio.run(read_all(str.lower, ["A"])) == {"A": "a"}` },
      [B('`await to_thread(read, path)`: الدالة ومتغيرها، بلا أقواس نداء.', '`await to_thread(read, path)`: the function and its parameter, without calling it.'), B('أمسك الخطأ حول `await`، في دالة لكل ملف.', 'Catch the error around the `await`, in a function for each file.')],
      `import asyncio

async def read_all(read, paths, to_thread=asyncio.to_thread):
    async def one(path):
        try:
            return await to_thread(read, path)
        except FileNotFoundError:
            return None

    async with asyncio.TaskGroup() as group:
        tasks = {path: group.create_task(one(path)) for path in paths}
    return {path: task.result() for path, task in tasks.items()}
`)
  ],
  code: [
    C(B('قالب جاهز: برنامج `async` كامل مع httpx', 'A ready template: a whole `async` program with httpx'), `import asyncio
import httpx

async def ask(client, sku):
    try:
        answer = await client.get(f"/products/{sku}")
        answer.raise_for_status()
        return sku, answer.json(), None
    except httpx.HTTPError as error:
        return sku, None, f"{type(error).__name__}: {error}"

async def main(skus):
    limits = httpx.Limits(max_connections=10)    # no more than ten at a time
    async with httpx.AsyncClient(base_url="https://api.example.com", timeout=20, limits=limits) as client:
        async with asyncio.TaskGroup() as group:
            tasks = [group.create_task(ask(client, sku)) for sku in skus]
    for sku, product, error in (task.result() for task in tasks):
        print(sku, error or product)

asyncio.run(main(["P1", "P2", "P3"]))`, { show: 1 }),
    C(B('قالب جاهز: أشياء مختلفة معاً، إما الكل وإما لا شيء', 'A ready template: different things together, all or nothing'), `import asyncio

async def get(name, seconds):
    await asyncio.sleep(seconds)                 # your request
    return f"{name} of the customer"

async def main():
    async with asyncio.TaskGroup() as group:
        profile = group.create_task(get("profile", 0.02))
        orders = group.create_task(get("orders", 0.03))
    print(profile.result(), "|", orders.result())   # all of them are done here

asyncio.run(main())`)
  ],
  words: [
    W('await', 'انتظر هنا، ودع غيرك يعمل', 'Wait here, and let the others work', 'The turn changes only at an await.'),
    W('event loop', 'من يعطي الأدوار في asyncio', 'The one that gives out the turns in asyncio', 'A time.sleep stops the whole event loop.'),
    W('Task', 'عمل بدأ وتستطيع أن تنتظره لاحقاً', 'Work that has begun, for which you can wait later', 'Create the Task now, and await it later.'),
    W('TaskGroup', 'مجموعة أعمال تنجح معاً أو تتوقف معاً', 'Tasks that succeed together, or stop together', 'The TaskGroup cancelled the other two.'),
    W('to_thread', 'جسر من async إلى دالة عادية', 'The bridge from async to an ordinary function', 'Read the Excel file with to_thread.'),
    W('to block', 'أوقف كل شيء وهو ينتظر', 'To keep everything standing while you wait', 'One requests.get blocks all visitors.')
  ],
  read: [
    R('asyncio: coroutines and tasks', 'https://docs.python.org/3/library/asyncio-task.html', 'أهم صفحة في asyncio: await وcreate_task وTaskGroup وto_thread، ولكل منها مثال', 'The most important page of asyncio: await, create_task, TaskGroup and to_thread, each with an example'),
    R('A conceptual overview of asyncio', 'https://docs.python.org/3/howto/a-conceptual-overview-of-asyncio.html', 'كيف تعمل الحلقة من الداخل. نصف ساعة تزيل الغموض', 'How the loop works inside. Half an hour that takes away the mystery')
  ],
  challenge: B('خذ برنامج الخيوط الذي كتبته في اليوم الثاني، واكتبه بـ asyncio. قارن الثلاثة في جدول: الوقت، وعدد الأسطر، وكم دقيقة أخذت لتصلح خطأ. ثم اكتب جملة: أيهما تختار للمشروع القادم، ولماذا؟',
    'Take the program with threads that you wrote on day two, and write it with asyncio. Compare the two in a table: the time, the number of lines, and how many minutes it took you to repair a mistake. Then write one sentence: which one do you choose for the next project, and why?'),
  quiz: [
    Q(B('ماذا يطبع هذا؟\n\n```\nimport asyncio\n\nasync def price():\n    return 5\n\nasync def main():\n    print(type(price()).__name__)\n\nasyncio.run(main())\n```', 'What does this print?\n\n```\nimport asyncio\n\nasync def price():\n    return 5\n\nasync def main():\n    print(type(price()).__name__)\n\nasyncio.run(main())\n```'), ['`coroutine`', '`int`', '`Task`', '`function`'], B('النداء وحده يصنع coroutine ولا يشغلها. وبعدها يظهر التحذير: was never awaited.', 'The call alone makes a coroutine, and does not run it. Afterwards there is a warning: was never awaited.'), 'import asyncio, warnings\nwarnings.simplefilter("ignore")\nasync def price(): return 5\nasync def main(): print(type(price()).__name__)\nasyncio.run(main())'),
    Q(B('عشرون طلباً، كل منها ثانية: `for u in urls: await get(u)`. كم الوقت؟', 'Twenty requests of a second each: `for u in urls: await get(u)`. How long does it take?'), [B('20 ثانية', '20 seconds'), B('ثانية واحدة', 'one second'), B('ثانيتان', 'two seconds'), B('10 ثوان', '10 seconds')], B('كل await تنتظر نهاية طلبها قبل أن تبدأ الدورة التالية. ابدأها معاً بـ gather أو TaskGroup.', 'Each await waits for the end of its request before the next round begins. Start them together, with gather or a TaskGroup.')),
    Q(B('ثلاث مهام في `TaskGroup`، والثانية رفعت خطأ. ماذا يحدث للثالثة التي لم تنته؟', 'There are three tasks in a `TaskGroup`, and the second raised an error. What about the third, which is not done?'), [B('تُلغى', 'It is cancelled'), B('تكمل وحدها في الخلفية', 'It goes on in the background'), B('تُعاد من أولها', 'It starts once more'), B('ناتجها يصير `None`', 'Its result becomes `None`')], B('ثم ينتظر حتى تتوقف كلها، ويرفع الأخطاء في مجموعة. لا شيء يبقى بعد نهاية with.', 'Then it waits until all have stopped, and raises the errors in a group. Nothing is left after the end of the with.'), 'import asyncio\nasync def f(i):\n    await asyncio.sleep(i / 100)\n    if i == 2: raise ValueError\nasync def main():\n    try:\n        async with asyncio.TaskGroup() as g: ts = [g.create_task(f(i)) for i in (1, 2, 5)]\n    except* ValueError: pass\n    print("It is cancelled" if ts[2].cancelled() else "no")\nasyncio.run(main())'),
    Q(B('`await gather(*jobs, return_exceptions=True)` أعادت قائمة. ماذا تفعل قبل أن تجمعها؟', '`await gather(*jobs, return_exceptions=True)` gave a list. What do you do before you add it up?'), [B('تفصل الأخطاء عن القيم', 'Separate the errors from the values'), B('ترتبها حسب الأسئلة', 'Sort them by the questions'), B('تكتب `await` لكل عنصر', 'Write an `await` for each item'), B('تفتح `try` حول `sum`', 'Put a `try` around the `sum`')], B('الخطأ صار عنصراً في القائمة، في مكان سؤاله. وإن نسيته رفعت sum خطأً لا علاقة له بالسبب.', 'The error became an item of the list, in the place of its question. If you forget it, the sum raises an error that has nothing to do with the cause.')),
    Q(B('دالة `async` في خادمك فيها `requests.get(...)` من ثانيتين. ماذا يرى زائر آخر أثناءها؟', 'An `async` function of your server has a `requests.get(...)` of two seconds. What does another visitor see meanwhile?'), [B('ينتظر حتى تنتهي', 'A wait until it is over'), B('رداً عادياً بلا تأخير', 'An ordinary answer, no delay'), B('خطأ 503 من الخادم', 'A 503 error from the server'), B('رداً من خيط آخر', 'An answer from another thread')], B('حلقة واحدة وخيط واحد. ما ليس فيه await لا يترك الدور. فإما عميل async، وإما دالة def عادية.', 'One loop, and one thread. What has no await does not give up its turn. Take an async client, or an ordinary def.')),
    Q(B('`async for order in items(client)` تمر على ألف طلب، وفي داخلها `await save(order)`. كم حفظاً يعمل في اللحظة نفسها؟', '`async for order in items(client)` goes through a thousand orders, with an `await save(order)` inside. How many are being saved at any moment?'), [B('واحد', 'One'), B('ألف', 'A thousand'), B('بعدد المعالجات', 'As many as there are processors'), B('مئة، وهو الحد الافتراضي', 'A hundred, which is the default')], B('الحلقة تنتظر الحفظ قبل العنصر التالي. ولعمل أكثر من واحد تحتاج إلى مهام، وغداً تتعلم كيف تحدد عددها.', 'The loop waits for the saving before the next item. To do more than one you need tasks, and tomorrow you learn how to limit their number.')),
    T(B('أي دالة ترسل دالة عادية بطيئة إلى خيط من داخل `async`؟', 'Which function sends a slow ordinary function to a thread, from inside of `async`?'), ['asyncio.to_thread', 'to_thread', 'asyncio.to_thread()', 'to_thread()'], B('مثل: await asyncio.to_thread(read_excel, path). فتبقى الحلقة تعمل.', 'As in: await asyncio.to_thread(read_excel, path). The loop goes on working.')),
    T(B('أكمل السطر الذي يمسك خطأ من `TaskGroup`: ‏`except____ ConnectionError as errors:`', 'Complete the line that catches an error from a `TaskGroup`: `except____ ConnectionError as errors:`'), ['*'], B('لأن الأخطاء تأتي في مجموعة. وفي errors.exceptions قائمة بها كلها.', 'Because the errors come in a group. In errors.exceptions there is a list of them all.')),
    O(B('رتّب ما يحدث في `asyncio.run(main())`، وفي `main` سطر `await gather(a(), b())`، و`b` أسرع.', 'Put in order what happens in `asyncio.run(main())`, where `main` has the line `await gather(a(), b())`, and `b` is faster.'), [B('تبدأ `main`', '`main` begins'), B('تبدأ `a` وتقف عند `await`', '`a` begins, and stops at its `await`'), B('تبدأ `b` وتقف عند `await`', '`b` begins, and stops at its `await`'), B('تنتهي `b`', '`b` is done'), B('تنتهي `a`', '`a` is done'), B('تكمل `main` بالنتيجتين', '`main` goes on, with both results')], B('خيط واحد طوال الوقت. الدور ينتقل عند await، والأسرع يعود أولاً، والنتائج بترتيب الأسئلة.', 'A single thread all the time. The turn changes at an await, the faster one is back first, and the results are in the order of the questions.'))
  ]
};
