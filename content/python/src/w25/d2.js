// Python week 25, day 2 — decorators with settings: three layers, what wraps copies, the order of several, decorators that register, methods and async functions.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('مزخرفات لها إعدادات', 'Decorators with settings'),
  goal: B('تكتب مزخرفاً يأخذ إعدادات، ويحفظ هوية الدالة، ويعمل مع الأصناف ومع `async`، وتعرف بأي ترتيب تعمل المزخرفات المتراكمة.',
    'You write a decorator that takes settings, keeps the identity of the function, and works with classes and with `async`. And you know the order in which several of them run.'),
  learn: [
    L(B('ثلاث طبقات: الإعدادات، ثم الدالة، ثم النداء', 'Three layers: the settings, the function, the call'),
      B('كتبت في الأسبوع السادس `@log_call`، وهو بلا إعدادات. لكن `@retry(tries=4)` فيه أقواس. فماذا يحدث؟\n\nالسطر\n\n```\n@retry(tries=4)\ndef fetch(): ...\n```\n\nيعني بالضبط: `fetch = retry(tries=4)(fetch)`. نداءان: الأول يأخذ الإعدادات ويعيد مزخرفاً، والثاني يعطيه الدالة. فتصير الطبقات ثلاثاً، ولكل طبقة وقتها:\n\n| الطبقة | تأخذ | متى تعمل |\n|---|---|---|\n| `retry` | الإعدادات | مرة، عند قراءة الملف |\n| `decorate` | الدالة | مرة، بعدها مباشرة |\n| `wrapper` | متغيرات النداء | في كل نداء |\n\nوهي دوال أمس نفسها: كل طبقة داخلية تتذكر ما في التي حولها.\n\n**نصيحتان لمزخرف إعادة المحاولة:**\n\n- اطلب أنواع الأخطاء في الإعدادات. `except Exception` تعيد المحاولة حتى حين يكون الخطأ في كودك.\n- اجعل `sleep` متغيراً، كما تعلمت في الأسبوع 22، فتختبره في لحظة.\n\nلاحظ النجمة في `def retry(*, tries=3, ...)`: تجبر من يستعمله على كتابة الأسماء، فيُقرأ السطر وحده.',
        'In week six you wrote `@log_call`, which has no settings. But `@retry(tries=4)` has brackets. What happens there?\n\nThe line\n\n```\n@retry(tries=4)\ndef fetch(): ...\n```\n\nmeans exactly `fetch = retry(tries=4)(fetch)`. These are two calls: the first takes the settings and returns a decorator, and the second gives it the function. So there are three layers, and each has its time:\n\n| Layer | Takes | When it runs |\n|---|---|---|\n| `retry` | the settings | once, when the file is read |\n| `decorate` | the function | once, right after that |\n| `wrapper` | the arguments of the call | at each call |\n\nThese are the functions of yesterday: each inner layer remembers what is in the one around it.\n\n**Two pieces of advice for a decorator that tries again:**\n\n- Ask for the kinds of error in the settings. An `except Exception` tries again even when the mistake is in your own code.\n- Make `sleep` a parameter, as you learned in week 22, and you can test it in a moment.\n\nSee the star in `def retry(*, tries=3, ...)`: whoever uses it must write the names, so the line can be read by itself.'),
      `import time
from functools import wraps

def retry(*, tries=3, wait=1.0, on=(ConnectionError, TimeoutError), sleep=time.sleep):
    def decorate(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            for attempt in range(1, tries + 1):
                try:
                    return function(*args, **kwargs)
                except on as error:
                    if attempt == tries:
                        raise
                    pause = wait * 2 ** (attempt - 1)
                    print(f"{function.__name__}: {error}; try {attempt + 1} in {pause:g} s")
                    sleep(pause)
        return wrapper
    return decorate

answers = [ConnectionError("no answer"), TimeoutError("too slow"), {"rate": 3.75}]

@retry(tries=4, wait=0.5, sleep=lambda seconds: None)      # no real waiting in the example
def fetch_rate(currency):
    answer = answers.pop(0)
    if isinstance(answer, Exception):
        raise answer
    return answer["rate"]

print(fetch_rate("USD"))

@retry(sleep=lambda seconds: None)
def wrong():
    return {}["rate"]                          # a mistake of ours: it is not tried again

try:
    wrong()
except KeyError as error:
    print("KeyError", error)`,
      B('كتبت `@retry` بلا أقواس لمزخرف له إعدادات **بلا نجمة**. ذهبت دالتك مكان الإعدادات، ولم يظهر الخطأ إلا عند أول نداء، برسالة لا تذكر `retry`. مع النجمة يظهر الخطأ عند قراءة الملف.', 'You wrote `@retry` without brackets for a decorator that has settings, **but no star**. Your function went where the settings belong, and the error only showed at the first call, with a message that does not mention `retry`. With the star, the error shows when the file is read.'), { run: 1 }),
    L(B('هوية الدالة: ما الذي تحفظه `wraps`؟', 'The identity of a function: what does `wraps` keep?'),
      B('بعد الزخرفة صار اسم دالتك يشير إلى `wrapper`. ومن دون `@wraps(function)` تضيع أربعة أشياء تحتاج إليها أدوات كثيرة:\n\n- `__name__`: يظهر `wrapper` في السجلات، وفي كل سجل الاسم نفسه.\n- `__doc__`: تختفي الجملة التي كتبتها من `help()`، ومن صفحة FastAPI.\n- المتغيرات: `inspect.signature` ترى `(*args, **kwargs)`. وFastAPI وpytest وأداة تعرضها لنموذج لغوي (الأسبوع 23) **كلها تقرأ المتغيرات** لتعرف ماذا تطلب.\n- الأصل: `wraps` تضع الدالة الأصلية في `__wrapped__`.\n\nوالأخيرة مفيدة في الاختبار: `fetch_rate.__wrapped__("USD")` تنادي الأصل دون إعادة المحاولة.\n\nفالقاعدة بسيطة: **كل مزخرف فيه `wrapper` فيه `@wraps`.** ولا سبب لتركها.\n\n`wraps` نفسها مزخرف بإعدادات: تأخذ الدالة الأصلية، وتعيد مزخرفاً ينسخ هويتها إلى التي تحته.',
        'Once it is decorated, the name of your function points to `wrapper`. Without `@wraps(function)` you lose four things that many tools need:\n\n- `__name__`: the logs show `wrapper`, and the same name in each line.\n- `__doc__`: the sentence that you wrote is gone from `help()` and from the page of FastAPI.\n- The parameters: `inspect.signature` sees `(*args, **kwargs)`. FastAPI, pytest, and a tool that you offer to a language model (week 23) **all read the parameters** to know what to ask for.\n- The original: `wraps` puts the original function in `__wrapped__`.\n\nThat last one helps in tests: `fetch_rate.__wrapped__("USD")` calls the original without trying again.\n\nSo the rule is simple: **every decorator with a `wrapper` has a `@wraps`.** There is no reason to leave it out.\n\n`wraps` is itself a decorator with settings: it takes the original function, and returns a decorator that copies its identity to the one below it.'),
      `import inspect
from functools import wraps

def careless(function):
    def wrapper(*args, **kwargs):
        return function(*args, **kwargs)
    return wrapper

def careful(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        return function(*args, **kwargs)
    return wrapper

@careless
def refund(order: int, reason: str = "other") -> str:
    """Give the money of an order back."""
    return f"refund {order}: {reason}"

@careful
def cancel(order: int, reason: str = "other") -> str:
    """Cancel an order that is not shipped yet."""
    return f"cancel {order}: {reason}"

for function in (refund, cancel):
    print(function.__name__, "|", function.__doc__, "|", inspect.signature(function))

print(refund(7), "/", cancel(7))               # both work; the difference is what others see
print(cancel.__wrapped__ is cancel, cancel.__wrapped__(8, reason="late"))`,
      B('زخرفت عنواناً في FastAPI بمزخرف بلا `wraps`. صار الخادم يطلب من كل عميل حقلين اسمهما `args` و`kwargs`، ويرد بـ 422.', 'You decorated an address of FastAPI with a decorator that has no `wraps`. Now the server asks each client for two fields named `args` and `kwargs`, and answers with 422.'), { run: 1 }),
    L(B('أكثر من مزخرف: أيها أولاً؟', 'More than one decorator: which comes first?'),
      B('```\n@timed\n@retry(tries=3)\ndef fetch(): ...\n```\n\nيعني `fetch = timed(retry(tries=3)(fetch))`. تُركّب **من الأسفل إلى الأعلى**، فالأعلى هو الغلاف الخارجي، وهو أول من يستقبل النداء وآخر من يرى الناتج.\n\nوالترتيب يغير المعنى:\n\n| الأعلى | الأسفل | النتيجة |\n|---|---|---|\n| `timed` | `retry` | زمن واحد لكل المحاولات والانتظار |\n| `retry` | `timed` | زمن لكل محاولة |\n| `cache` | `retry` | الناتج المحفوظ يعود دون محاولة |\n| `needs_key` | `cache` | المفتاح يُفحص **كل مرة** |\n| `cache` | `needs_key` | **خطر**: من لا مفتاح له قد يأخذ الناتج المحفوظ لغيره |\n\nاقرأ السطور من الأعلى كأنها أبواب يمر بها النداء. وما يمنع (المفتاح والصلاحية) يكون في الأعلى دائماً.\n\nوقاعدة أخيرة: المزخرف الذي **يسجل** الدالة، مثل `@app.get("/orders")`، يوضع في أعلى الكل. لأنه يأخذ ما تحته كما هو، وما تضعه فوقه لا يصل إلى الخادم.',
        '```\n@timed\n@retry(tries=3)\ndef fetch(): ...\n```\n\nmeans `fetch = timed(retry(tries=3)(fetch))`. They are put on **from the bottom to the top**, so the top one is the outer cover: the first to receive the call, and the last to see the result.\n\nThe order changes the meaning:\n\n| Top | Bottom | What you get |\n|---|---|---|\n| `timed` | `retry` | one time for all of the tries and the waiting |\n| `retry` | `timed` | a time for each try |\n| `cache` | `retry` | a kept result comes back without a try |\n| `needs_key` | `cache` | the key is checked **each time** |\n| `cache` | `needs_key` | **danger**: somebody without a key may get the result that was kept for another |\n\nRead the lines from the top as doors that the call goes through. What keeps people out (a key, a permission) is always at the top.\n\nOne last rule: a decorator that **registers** the function, such as `@app.get("/orders")`, goes above all others. It takes what is below it as it is, and what you put above it never reaches the server.'),
      `from functools import wraps

steps = []

def door(name):
    def decorate(function):
        steps.append(f"put on {name}")
        @wraps(function)
        def wrapper(*args, **kwargs):
            steps.append(f"in {name}")
            result = function(*args, **kwargs)
            steps.append(f"out {name}")
            return result
        return wrapper
    return decorate

@door("time")
@door("retry")
def work():
    steps.append("work")

print("before any call:", steps)
steps.clear()
work()
print("one call:", steps)

def cached(function):
    kept = {}
    @wraps(function)
    def wrapper(report, key):
        if report not in kept:
            kept[report] = function(report, key)
        return kept[report]
    return wrapper

def needs_key(function):
    @wraps(function)
    def wrapper(report, key):
        return function(report, key) if key == "right" else "refused"
    return wrapper

@cached
@needs_key
def salaries(report, key):
    return f"salaries of {report}"

print(salaries("March", "right"), "|", salaries("March", "wrong"))   # the hole
salaries = needs_key(cached(salaries.__wrapped__.__wrapped__))
print(salaries("March", "right"), "|", salaries("March", "wrong"))`,
      B('وضعت فحص الصلاحية تحت التخزين المؤقت لأن «الترتيب لا يهم». أول من فتح التقرير كان المدير، ثم رآه الجميع.', 'You put the check of permissions below the cache, because “the order does not matter”. The manager was the first to open the report, and then everybody saw it.'), { run: 1 }),
    L(B('مزخرف يسجل ولا يغلّف', 'A decorator that registers, and wraps nothing'),
      B('ليس كل مزخرف غلافاً. `@app.get("/orders")` في FastAPI، و`@pytest.fixture`، و`@mcp.tool()`: كلها **تكتب الدالة في قائمة**، ثم يناديها البرنامج حين يأتي وقتها.\n\nتكتب واحداً مثلها في ستة أسطر:\n\n```\nHANDLERS = {}\n\ndef on(event):\n    def register(function):\n        HANDLERS.setdefault(event, []).append(function)\n        return function          # الدالة كما هي\n    return register\n```\n\nلا `wrapper` ولا `wraps`، لأن الدالة تعود دون تغيير.\n\n**ما الفائدة؟** جزء من البرنامج يقول `fire("order.paid", order)` ولا يعرف من يسمعه. وتضيف سلوكاً جديداً (رسالة، أو نقاط، أو صف في جدول) بدالة جديدة، دون لمس كود الدفع.\n\n**ثلاثة أشياء تنتبه إليها:**\n\n- التسجيل يحدث **عند استيراد الملف**. ملف لا يستورده أحد لا تُسجل دواله، ولا يظهر خطأ.\n- إن فشل سامع واحد فلا توقف الباقين: سجّل الخطأ وأكمل.\n- اجعل الاسم الخاطئ خطأً: `fire("order.payed")` بلا سامع يجب أن تراه.',
        'Not every decorator is a cover. `@app.get("/orders")` in FastAPI, `@pytest.fixture`, `@mcp.tool()`: all of these **write the function on a list**, and the program calls it when its time comes.\n\nYou can write one like them in six lines:\n\n```\nHANDLERS = {}\n\ndef on(event):\n    def register(function):\n        HANDLERS.setdefault(event, []).append(function)\n        return function          # the function as it is\n    return register\n```\n\nThere is no `wrapper` and no `wraps`, because the function goes back unchanged.\n\n**What is the use?** One part of the program says `fire("order.paid", order)` and does not know who listens. You add new behaviour (a message, points, a row in a sheet) with a new function, and do not touch the code of the payment.\n\n**Three things to watch:**\n\n- The registering happens **when the file is imported**. If nobody imports a file, its functions are not registered, and no error shows.\n- If one listener fails, do not stop the others: log the error, and go on.\n- Make a wrong name an error: a `fire("order.payed")` that nobody hears is something you must see.'),
      `HANDLERS = {}

def on(event):
    def register(function):
        HANDLERS.setdefault(event, []).append(function)
        return function
    return register

def fire(event, data):
    if event not in HANDLERS:
        raise LookupError(f"nobody listens to {event!r}; there is: {', '.join(sorted(HANDLERS))}")
    failed = []
    for function in HANDLERS[event]:
        try:
            function(data)
        except Exception as error:
            failed.append(f"{function.__name__}: {error!r}")
    return failed

@on("order.paid")
def thank(order):
    print("message to", order["name"])

@on("order.paid")
def add_points(order):
    print("points:", order["total"] // 10)

@on("order.paid")
@on("order.cancelled")                         # one function may listen to two
def write_row(order):
    print("row for", order["number"])

print("failed:", fire("order.paid", {"number": "A-1", "name": "Sara", "total": 230}))
print("failed:", fire("order.paid", {"number": "A-2", "total": 90}))      # no name
try:
    fire("order.payed", {})
except LookupError as error:
    print(error)`,
      B('كتبت سامعاً جديداً في `points.py`، ونسيت استيراده في `main.py`. لا خطأ ولا نقاط، ولم يلاحظ أحد شهراً كاملاً.', 'You wrote a new listener in `points.py`, and forgot to import it in `main.py`. No error, no points, and nobody noticed for a month.'), { run: 1 }),
    L(B('على الأصناف، ومع `async`', 'On methods, and with `async`'),
      B('**على دالة في صنف:** يعمل مزخرفك كما هو، لأن `self` يصل إلى `*args` مثل غيره. فإن أردت الكائن نفسه فهو `args[0]`.\n\nلكن انتبه إلى الذاكرة: المتغير الذي في المزخرف **واحد لكل الكائنات**. مزخرف يعد النداءات سيعدّها لكل المتاجر معاً. وما يخص كائناً واحداً يُحفظ في الكائن.\n\n**على دالة `async`:** نداؤها لا يعمل شيئاً، بل يعطيك عملاً ينتظر `await`. فالغلاف العادي يفشل بصمت:\n\n- `timed` يقيس صفراً تقريباً، لأنه قاس الصنع لا العمل.\n- `retry` لا يمسك الخطأ أبداً، لأن الخطأ يأتي لاحقاً عند `await`.\n\nوالعلاج غلافان، تختار بينهما مرة عند الزخرفة:\n\n```\nif inspect.iscoroutinefunction(function):\n    async def wrapper(*args, **kwargs):\n        return await function(*args, **kwargs)\n```\n\n**وأين الذاكرة الظاهرة؟** الدالة كائن، ويمكن أن تعلق عليها ما تشاء: `wrapper.calls = 0`. وبهذه الطريقة تعطيك `lru_cache` الدالة `cache_info()`.',
        '**On a method:** your decorator works as it is, because `self` arrives in `*args` like the rest. If you want the object itself, it is `args[0]`.\n\nBut mind the memory: a variable in the decorator is **one for all of the objects**. A decorator that counts calls counts them for all the shops together. What belongs to one object is kept in the object.\n\n**On an `async` function:** calling it does no work. It hands you a piece of work that waits for an `await`. So an ordinary wrapper fails without a word:\n\n- `timed` measures almost zero, because it measured the making and not the work.\n- `retry` never catches the error, because it comes later, at the `await`.\n\nThe cure is two wrappers, and you choose between them once, when the function is decorated:\n\n```\nif inspect.iscoroutinefunction(function):\n    async def wrapper(*args, **kwargs):\n        return await function(*args, **kwargs)\n```\n\n**And a memory that others can see?** A function is an object, and you can hang anything on it: `wrapper.calls = 0`. This is how `lru_cache` gives you `cache_info()`.'),
      `import asyncio
import inspect
import time
from functools import wraps

def timed(function):
    """Keeps the seconds of the last call in function.seconds; for def and for async def."""
    if inspect.iscoroutinefunction(function):
        @wraps(function)
        async def wrapper(*args, **kwargs):
            start = time.perf_counter()
            try:
                return await function(*args, **kwargs)
            finally:
                wrapper.seconds = time.perf_counter() - start
    else:
        @wraps(function)
        def wrapper(*args, **kwargs):
            start = time.perf_counter()
            try:
                return function(*args, **kwargs)
            finally:
                wrapper.seconds = time.perf_counter() - start
    wrapper.seconds = None
    return wrapper

class Shop:
    def __init__(self, name):
        self.name = name
    @timed
    def report(self):
        time.sleep(0.05)
        return f"report of {self.name}"

@timed
async def fetch(order):
    await asyncio.sleep(0.05)
    return f"order {order}"

print(Shop("Olaya").report(), Shop.report.seconds > 0.04)
print(asyncio.run(fetch(7)), fetch.seconds > 0.04)

def careless(function):                        # only for def
    def wrapper(*args):
        start = time.perf_counter()
        result = function(*args)
        wrapper.seconds = time.perf_counter() - start
        return result
    return wrapper

quick = careless(fetch.__wrapped__)
print(asyncio.run(quick(7)), quick.seconds > 0.04, "<- it measured nothing")`,
      B('وضعت `@retry` القديم على دالة `async`. ينجح كل شيء ما دامت الشبكة جيدة. وفي أول انقطاع لم تحدث محاولة ثانية واحدة.', 'You put your old `@retry` on an `async` function. All is well while the network is good. At the first break there was not a single second try.'), { run: 1 })
  ],
  practice: [
    P('أعد كتابة مثال `@retry` الأول دون علامة `@`: ‏`fetch_rate = retry(tries=4, ...)(fetch_rate)`.', 'Write the first `@retry` example again without the `@`: `fetch_rate = retry(tries=4, ...)(fetch_rate)`.', 'الناتج نفسه. الآن ترى النداءين.', 'The same result. Now you see the two calls.'),
    P('ابحث في مشاريعك عن كل `def wrapper` ليس فوقها `@wraps`، وأضفها.', 'Look in your projects for each `def wrapper` without a `@wraps` above it, and add it.', '`help(function)` يعرض اسم الدالة ووصفها الحقيقيين.', '`help(function)` shows the real name of the function, and its description.'),
    P('في مثال الأبواب بدّل مكان السطرين `@door("time")` و`@door("retry")`، وتوقع الناتج قبل التشغيل.', 'In the example with the doors, change the places of the lines `@door("time")` and `@door("retry")`, and say what will come out before you run it.', 'التركيب يبدأ بالأسفل، والدخول يبدأ بالأعلى.', 'They are put on from the bottom, and gone through from the top.'),
    P('خذ خدمة الأسبوع 21 وأضف مزخرفاً يكتب في السجل اسم كل عنوان وزمنه. أين تضعه بالنسبة إلى `@app.get`؟', 'Take the service of week 21 and add a decorator that logs the name and the time of each address. Where does it go, next to `@app.get`?', 'تحته. وإن وضعته فوقه عمل الخادم ولم يظهر سطر في السجل.', 'Below it. Above it, the server works, and no line shows in the log.'),
    P('أضف إلى مثال الأحداث حدثاً جديداً وسامعاً في ملف آخر، وشغّل البرنامج دون أن تستورد الملف.', 'Add a new event to the example, with its listener in another file, and run the program without importing that file.', '`LookupError` يذكر الأسماء المعروفة. ثم `import points` في `main.py` يحلها.', 'A `LookupError` that lists the known names. Then `import points` in `main.py` cures it.'),
    P('اختبر مزخرف إعادة المحاولة بـ `sleep=waits.append`.', 'Test the decorator that tries again with `sleep=waits.append`.', '`waits == [0.5, 1.0]` بعد فشلين، والاختبار ينتهي في لحظة.', '`waits == [0.5, 1.0]` after two failures, and the test is over in a moment.')
  ],
  drills: [
    D(B('هذا المزخرف يفقد اسم الدالة، ولا يعيد ناتجها، ولا يقبل متغيرات مسماة. أصلح `log_to(lines)`: يضيف إلى القائمة `"<name> ok"` بعد النجاح، و`"<name> failed: <type of the error>"` ثم يترك الخطأ يصعد.', 'This decorator loses the name of the function, does not return its result, and takes no named arguments. Cure `log_to(lines)`: it adds `"<name> ok"` to the list after a success, and `"<name> failed: <type of the error>"` after a failure, and lets the error go up.'),
      `def log_to(lines):
    def decorate(function):
        def wrapper(*args):
            function(*args)
            lines.append(f"{wrapper.__name__} ok")
        return wrapper
    return decorate
`,
      { test: `lines = []
@log_to(lines)
def pay(amount, currency="SAR"):
    """Take the money."""
    return f"{amount} {currency}"
@log_to(lines)
def broken():
    raise ValueError("no")
assert pay(5, currency="USD") == "5 USD", "the result goes back, and named arguments work"
assert (pay.__name__, pay.__doc__) == ("pay", "Take the money."), "keep the identity"
try:
    broken()
except ValueError:
    pass
else:
    raise AssertionError("the error must go up")
assert lines == ["pay ok", "broken failed: ValueError"], lines` },
      [B('أول ما ينقص: `@wraps(function)` فوق `def wrapper(*args, **kwargs)`.', 'The first thing that is missing: `@wraps(function)` above `def wrapper(*args, **kwargs)`.'), B('`try` ثم `except Exception as error`: تكتب السطر، ثم `raise` وحدها.', '`try`, and then `except Exception as error`: write the line, and then a `raise` by itself.')],
      `from functools import wraps


def log_to(lines):
    def decorate(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            try:
                result = function(*args, **kwargs)
            except Exception as error:
                lines.append(f"{function.__name__} failed: {type(error).__name__}")
                raise
            lines.append(f"{function.__name__} ok")
            return result
        return wrapper
    return decorate
`),
    D(B('اكتب `retry(*, tries=3, on=(ConnectionError,), sleep=time.sleep)`: ينتظر 1 ثم 2 ثم 4 ثوانٍ بين المحاولات. بعد آخر محاولة يصعد الخطأ دون انتظار. وما ليس في `on` يصعد فوراً.', 'Write `retry(*, tries=3, on=(ConnectionError,), sleep=time.sleep)`: it waits 1, then 2, then 4 seconds between the tries. After the last try the error goes up without a wait. What is not in `on` goes up at once.'),
      `import time


def retry(function):
    def wrapper(*args, **kwargs):
        for attempt in range(3):
            try:
                return function(*args, **kwargs)
            except Exception:
                time.sleep(2 ** attempt)
    return wrapper
`,
      { test: `def play(answers, **settings):
    waits, calls = [], []
    @retry(sleep=waits.append, **settings)
    def work(x, y=0):
        calls.append((x, y))
        answer = answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return answer
    try:
        return work(1, y=2), waits, calls, work.__name__
    except Exception as error:
        return type(error).__name__, waits, calls, work.__name__
down = ConnectionError
assert play(["ok"]) == ("ok", [], [(1, 2)], "work"), "no failure: no wait, and the name stays"
assert play([down(), down(), "ok"]) [:2] == ("ok", [1, 2]), "two failures: 1 and then 2 seconds"
assert play([down()] * 5, tries=4)[:2] == ("ConnectionError", [1, 2, 4]), "the last failure goes up without a wait"
result = play([ValueError(), "ok"])
assert result[:2] == ("ValueError", []) and len(result[2]) == 1, "a mistake of another kind is not tried again"
assert play([KeyError(), "ok"], on=(KeyError,))[:2] == ("ok", [1]), "the kinds come from the settings"` },
      [B('ثلاث طبقات: `retry` تأخذ الإعدادات، و`decorate` الدالة، و`wrapper` النداء.', 'Three layers: `retry` takes the settings, `decorate` the function, and `wrapper` the call.'), B('في `except on:` إن كانت المحاولة الأخيرة فـ `raise`، وإلا `sleep(2 ** attempt)`.', 'In `except on:`, if it is the last try, `raise`; if not, `sleep(2 ** attempt)`.')],
      `import time
from functools import wraps


def retry(*, tries=3, on=(ConnectionError,), sleep=time.sleep):
    def decorate(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            for attempt in range(tries):
                try:
                    return function(*args, **kwargs)
                except on:
                    if attempt == tries - 1:
                        raise
                    sleep(2 ** attempt)
        return wrapper
    return decorate
`),
    D(B('اكتب `commands`، قاموساً فارغاً، والمزخرف `command(name)` الذي يسجل الدالة فيه ويعيدها كما هي. اسم مسجل من قبل يرفع `ValueError`. و`run(line)`: أول كلمة هي الأمر والباقي متغيراته نصوصاً، وأمر مجهول يعيد `"unknown command: <name>"`.', 'Write `commands`, an empty dictionary, and the decorator `command(name)`, which registers the function in it and returns it as it is. A name that is there already raises a `ValueError`. Then `run(line)`: the first word is the command and the rest are its arguments, as texts. An unknown one returns `"unknown command: <name>"`.'),
      `commands = {}


def command(function):
    commands[function.__name__] = function


def run(line):
    return commands[line]()
`,
      { test: `@command("add")
def add_numbers(*numbers):
    return sum(int(n) for n in numbers)
@command("hello")
def greet(name="you"):
    return f"hello {name}"
assert callable(add_numbers) and add_numbers("1", "2") == 3, "the function goes back as it is"
assert add_numbers is commands["add"], "no wrapper is needed here"
assert (run("add 4 5 6"), run("hello Sara"), run("  hello ")) == (15, "hello Sara", "hello you")
assert run("stop now") == "unknown command: stop"
try:
    command("add")(lambda: 0)
except ValueError:
    pass
else:
    raise AssertionError("the same name twice must be an error")
assert commands["add"] is add_numbers, "the first one stays"` },
      [B('طبقتان تكفيان: `command(name)` ثم `register(function)`، وفي آخرها `return function`.', 'Two layers are enough: `command(name)` and then `register(function)`, which ends with `return function`.'), B('`name, *args = line.split()`.', '`name, *args = line.split()`.')],
      `commands = {}


def command(name):
    def register(function):
        if name in commands:
            raise ValueError(f"the command {name!r} is there already")
        commands[name] = function
        return function
    return register


def run(line):
    name, *args = line.split()
    if name not in commands:
        return f"unknown command: {name}"
    return commands[name](*args)
`),
    D(B('التقرير السري يصل إلى من لا صلاحية له، لأن الترتيب خطأ. رتّب المزخرفات الثلاثة فوق `salaries` فقط: الصلاحية تُفحص كل مرة، والعداد يعد الحساب الحقيقي وحده لا النداءات، والناتج يُحفظ.', 'The secret report reaches people without permission, because the order is wrong. Change only the order of the three decorators above `salaries`: the permission is checked each time, the counter counts only the real work and not the calls, and the result is kept.'),
      `from functools import wraps

worked = []


def cached(function):
    kept = {}
    @wraps(function)
    def wrapper(user, month):
        if month not in kept:
            kept[month] = function(user, month)
        return kept[month]
    return wrapper


def managers_only(function):
    @wraps(function)
    def wrapper(user, month):
        if user != "manager":
            raise PermissionError(user)
        return function(user, month)
    return wrapper


def counted(function):
    @wraps(function)
    def wrapper(user, month):
        worked.append(month)
        return function(user, month)
    return wrapper


@counted
@cached
@managers_only
def salaries(user, month):
    return f"salaries of {month}"
`,
      { test: `assert [salaries("manager", "March") for _ in range(3)] == ["salaries of March"] * 3
assert worked == ["March"], f"three calls, one piece of work; counted: {worked}"
try:
    salaries("guest", "March")
except PermissionError:
    pass
else:
    raise AssertionError("a guest got the kept report")
try:
    salaries("guest", "April")
except PermissionError:
    pass
assert worked == ["March"], "a refused call is no work"
salaries("manager", "April")
assert worked == ["March", "April"]` },
      [B('النداء يمر من الأعلى إلى الأسفل. من الباب الأول؟', 'The call goes from the top to the bottom. Which door is the first?'), B('العداد يجب ألا يراه إلا ما لم يكن محفوظاً، فهو تحت التخزين.', 'The counter must see only what was not kept, so it goes below the cache.')],
      `from functools import wraps

worked = []


def cached(function):
    kept = {}
    @wraps(function)
    def wrapper(user, month):
        if month not in kept:
            kept[month] = function(user, month)
        return kept[month]
    return wrapper


def managers_only(function):
    @wraps(function)
    def wrapper(user, month):
        if user != "manager":
            raise PermissionError(user)
        return function(user, month)
    return wrapper


def counted(function):
    @wraps(function)
    def wrapper(user, month):
        worked.append(month)
        return function(user, month)
    return wrapper


@managers_only
@cached
@counted
def salaries(user, month):
    return f"salaries of {month}"
`),
    D(B('اكتب `counted` لدالة عادية ولدالة `async`: ‏`function.calls` عدد النداءات التي **نجحت**. ولدالة `async` لا يزيد العدد إلا بعد أن ينتهي العمل، وتبقى `inspect.iscoroutinefunction` صحيحة لها.', 'Write `counted` for an ordinary function and for an `async` one: `function.calls` is the number of calls that **succeeded**. For an `async` function it goes up only when the work is done, and `inspect.iscoroutinefunction` stays true for it.'),
      `from functools import wraps


def counted(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return function(*args, **kwargs)
    wrapper.calls = 0
    return wrapper
`,
      { test: `import asyncio, inspect as _i
@counted
def plain(x):
    return 10 // x
@counted
async def later(x):
    await asyncio.sleep(0)
    return 10 // x
assert plain(5) == 2 and plain.calls == 1
try:
    plain(0)
except ZeroDivisionError:
    pass
assert plain.calls == 1, "a failed call does not count"
assert _i.iscoroutinefunction(later), "an async function must stay one"
async def main():
    work = later(5)
    assert later.calls == 0, "nothing is done before the await"
    assert await work == 2
    assert later.calls == 1
    try:
        await later(0)
    except ZeroDivisionError:
        pass
    assert later.calls == 1, "a failed call does not count"
asyncio.run(main())` },
      [B('اسأل مرة عند الزخرفة: `inspect.iscoroutinefunction(function)`، واكتب غلافاً لكل حالة.', 'Ask once, when it is decorated: `inspect.iscoroutinefunction(function)`, and write a wrapper for each case.'), B('الزيادة بعد السطر الذي ينجز العمل: `result = await function(...)` ثم `wrapper.calls += 1` ثم `return result`.', 'Add one after the line that does the work: `result = await function(...)`, then `wrapper.calls += 1`, then `return result`.')],
      `import inspect
from functools import wraps


def counted(function):
    if inspect.iscoroutinefunction(function):
        @wraps(function)
        async def wrapper(*args, **kwargs):
            result = await function(*args, **kwargs)
            wrapper.calls += 1
            return result
    else:
        @wraps(function)
        def wrapper(*args, **kwargs):
            result = function(*args, **kwargs)
            wrapper.calls += 1
            return result
    wrapper.calls = 0
    return wrapper
`)
  ],
  code: [
    C(B('مزخرف يعمل بأقواس ومن دونها: `@slow` و`@slow(limit=2)`', 'A decorator that works with brackets and without: `@slow` and `@slow(limit=2)`'), `import time
from functools import partial, wraps

def slow(function=None, *, limit=1.0, tell=print, clock=time.perf_counter):
    """Tell when a call takes longer than \`limit\` seconds."""
    if function is None:                       # used with brackets: only the settings came
        return partial(slow, limit=limit, tell=tell, clock=clock)
    @wraps(function)
    def wrapper(*args, **kwargs):
        start = clock()
        try:
            return function(*args, **kwargs)
        finally:
            seconds = clock() - start
            if seconds > limit:
                tell(f"{function.__name__} took {seconds:.2f} s")
    return wrapper

@slow
def quick():
    return "done"

@slow(limit=0.02)
def heavy():
    time.sleep(0.05)
    return "done"

print(quick(), heavy())`),
    C(B('سجل أوامر للبوت: كل دالة تعرّف نفسها، والمساعدة تُكتب وحدها', 'A register of commands for a bot: each function introduces itself, and the help writes itself'), `import inspect

COMMANDS = {}

def command(name):
    def register(function):
        if name in COMMANDS:
            raise ValueError(f"/{name} is there already: {COMMANDS[name].__name__}")
        COMMANDS[name] = function
        return function
    return register

def help_text():
    lines = []
    for name, function in sorted(COMMANDS.items()):
        needs = " ".join(f"<{p}>" for p in inspect.signature(function).parameters)
        lines.append(f"/{name} {needs}".rstrip() + f": {inspect.getdoc(function)}")
    return "\\n".join(lines)

def answer(text):
    name, *args = text.removeprefix("/").split() or ["help"]
    if name not in COMMANDS:
        return help_text()
    try:
        inspect.signature(COMMANDS[name]).bind(*args)      # the right number of words?
    except TypeError:
        return help_text()
    return COMMANDS[name](*args)

@command("order")
def order_status(number):
    """The status of an order."""
    return f"order {number} is on its way"

@command("open")
def opening_hours():
    """When the shop is open."""
    return "every day from 9 to 22"

for text in ("/order 1002", "/open", "/order"):
    print(answer(text))`)
  ],
  words: [
    W('decorator factory', 'دالة تأخذ إعدادات وتعيد مزخرفاً', 'a function that takes settings and returns a decorator', 'The retry with brackets is a decorator factory.'),
    W('to wrap', 'يغلّف', 'to put one thing around another', 'We wrap the call to measure its time.'),
    W('to register', 'يسجل في قائمة ليُستعمل لاحقاً', 'to put on a list, so that it is used later', 'The line above the function registers it as a command.'),
    W('to stack', 'يراكم فوق بعض', 'to put one on top of another', 'You can stack two decorators on one function.'),
    W('outermost', 'الأبعد إلى الخارج', 'the furthest to the outside', 'The outermost decorator sees the call first.'),
    W('coroutine', 'عمل دالة async الذي ينتظر await', 'the work of an async function, which waits for an await', 'Calling it only gives you a coroutine.')
  ],
  read: [
    R('Python glossary: decorator', 'https://docs.python.org/3/glossary.html#term-decorator', 'تعريف في عشرة أسطر، ومنه رابطان إلى القواعد الكاملة.', 'The definition in ten lines, with two links to the full rules.'),
    R('functools: wraps', 'https://docs.python.org/3/library/functools.html#functools.wraps', '`update_wrapper` ثم `wraps`: القائمة الكاملة لما يُنسخ.', '`update_wrapper` and then `wraps`: the full list of what is copied.')
  ],
  challenge: B('في مشاريعك جزء يتكرر حول دوال كثيرة: `try` مع سطر في السجل، أو قياس الزمن، أو فحص مفتاح. انقله إلى مزخرف واحد له إعدادات، مع اختباراته. كم سطراً حذفت؟',
    'In your projects there is something that repeats around many functions: a `try` with a line in the log, a time that is measured, a key that is checked. Move it into one decorator with settings, and its tests. How many lines did you delete?'),
  quiz: [
    Q(B('ما معنى `@retry(tries=4)` فوق `def fetch`؟', 'What does `@retry(tries=4)` above `def fetch` mean?'), ['`fetch = retry(tries=4)(fetch)`', '`fetch = retry(fetch, tries=4)`', '`fetch = retry(fetch)(tries=4)`', '`fetch = retry(tries=4, fetch())`'], B('نداءان: الأول يأخذ الإعدادات ويعيد مزخرفاً، والثاني يعطيه الدالة. لذلك تلزم ثلاث طبقات.', 'Two calls: the first takes the settings and returns a decorator, and the second gives it the function. That is why three layers are needed.')),
    Q(B('مزخرف بلا `wraps` على عنوان في FastAPI. ماذا يحدث؟', 'A decorator without `wraps` on an address of FastAPI. What happens?'), [B('يطلب الخادم حقلي `args` و`kwargs`', 'The server asks for `args` and `kwargs`'), B('لا يبدأ الخادم، ويذكر اسم المزخرف', 'The server does not start, and names the decorator'), B('يعمل كل شيء، ويتغير الاسم فقط', 'Everything works, and only the name changes'), B('تُنادى الدالة مرتين لكل طلب', 'The function is called twice for each request')], B('FastAPI يقرأ متغيرات الدالة ليعرف ما يطلب، والغلاف لا يعرض إلا args وkwargs. وwraps تعيد إليه المتغيرات الحقيقية.', 'FastAPI reads the parameters to know what to ask for, and the wrapper shows only args and kwargs. With wraps it finds the real ones.')),
    Q(B('`@timed` فوق `@retry`. ماذا يقيس `timed`؟', '`@timed` is above `@retry`. What does `timed` measure?'), [B('كل المحاولات مع الانتظار', 'All of the tries, with the waits'), B('المحاولة الأخيرة وحدها', 'Only the last try'), B('كل محاولة، في سطر لها', 'Each try, on a line of its own'), B('الانتظار بين المحاولات', 'The waits between the tries')], B('الأعلى هو الغلاف الخارجي، فيبدأ قبل المحاولة الأولى وينتهي بعد الأخيرة. ولزمن كل محاولة اعكسهما.', 'The top one is the outer cover, so it starts before the first try and ends after the last. For a time for each try, turn them round.')),
    Q(B('أين تضع فحص الصلاحية بين المزخرفات؟', 'Where does the check of permissions go among the decorators?'), [B('في الأعلى', 'At the top'), B('تحت التخزين المؤقت', 'Below the cache'), B('الأقرب إلى الدالة', 'Next to the function'), B('في أي مكان، فالناتج واحد', 'Anywhere, as the result is the same')], B('الأعلى يستقبل النداء أولاً. وتحت التخزين يعود الناتج المحفوظ دون أن يُسأل أحد عن صلاحيته.', 'The top one receives the call first. Below a cache, a kept result goes back and nobody is asked for permission.')),
    Q(B('لماذا لا يحتاج `@on("order.paid")` إلى `wraps`؟', 'Why does `@on("order.paid")` need no `wraps`?'), [B('يعيد الدالة نفسها', 'It returns the function itself'), B('`wraps` لا تقبل النصوص', '`wraps` does not take texts'), B('يعمل عند الاستيراد فقط', 'It runs only at the import'), B('الدالة لا تعيد ناتجاً', 'The function never has any result')], B('هو يكتبها في قائمة ثم يعيدها كما هي. ولا غلاف، فلا شيء يضيع.', 'It writes it on a list and returns it as it is. There is no wrapper, so nothing is lost.')),
    Q(B('مزخرف زمن عادي على دالة `async` تعمل ثانيتين. كم يقيس؟', 'An ordinary timing decorator on an `async` function that takes two seconds. What does it measure?'), [B('قريباً من صفر', 'Close to zero'), B('ثانيتين', 'Two seconds'), B('أربع ثوانٍ', 'Four seconds'), B('لا شيء، فهو يرفع خطأ', 'Nothing: it raises an error')], B('نداء دالة async يصنع العمل ولا ينجزه. والعمل يحدث عند await، بعد أن انتهى القياس.', 'Calling an async function makes the work, and does not do it. The work happens at the await, after the measuring is over.')),
    T(B('أكمل اسم الخاصية: `cancel.____(8)` تنادي الدالة الأصلية دون غلافها.', 'Complete the name of the attribute: `cancel.____(8)` calls the original function without its wrapper.'), ['__wrapped__'], B('تضعها wraps، وتستعملها inspect.signature لتجد المتغيرات الحقيقية. وهي مفيدة في الاختبارات.', 'It is put there by wraps, and inspect.signature uses it to find the real parameters. It helps in tests.')),
    T(B('ما المطبوع؟\n\n```\ndef add(n):\n    def decorate(f):\n        return lambda x: f(x) + n\n    return decorate\n\n@add(1)\n@add(10)\ndef double(x):\n    return x * 2\n\nprint(double(4))\n```', 'What is printed?\n\n```\ndef add(n):\n    def decorate(f):\n        return lambda x: f(x) + n\n    return decorate\n\n@add(1)\n@add(10)\ndef double(x):\n    return x * 2\n\nprint(double(4))\n```'), ['19'], B('الأصل 8، ثم يضيف الأسفل 10 فتصير 18، ثم الأعلى 1. ولاحظ أن الاثنين يعملان بعد الأصل هنا.', 'The original gives 8, the lower one adds 10 to make 18, and the upper one adds 1. Note that both work after the original here.'), null, 'def add(n):\n    def decorate(f):\n        return lambda x: f(x) + n\n    return decorate\n@add(1)\n@add(10)\ndef double(x):\n    return x * 2\nprint(double(4))'),
    O(B('رتّب ما يحدث من قراءة الملف حتى أول نداء لدالة فوقها `@retry(tries=4)`.', 'Put in order what happens, from the reading of the file to the first call of a function with `@retry(tries=4)`.'), [B('`retry` تأخذ الإعدادات', '`retry` takes the settings'), B('`decorate` تأخذ الدالة', '`decorate` takes the function'), B('الاسم يشير إلى `wrapper`', 'The name points to `wrapper`'), B('`wrapper` تأخذ متغيرات النداء', '`wrapper` takes the arguments of the call'), B('تعمل الدالة الأصلية', 'The original function runs')], B('الثلاثة الأولى مرة واحدة عند قراءة الملف، والأخيران في كل نداء.', 'The first three happen once, when the file is read, and the last two at each call.'))
  ]
};
