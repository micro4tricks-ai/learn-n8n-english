// Python week 26, day 1 — context managers from one function: before and after the yield, errors at the yield, contextlib, ExitStack, single use, on a function and with async.
// Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نظّف دائماً: `with` من دالة واحدة', 'Always clean up: a `with` from one function'),
  goal: B('تكتب `with` خاصة بك من دالة فيها `yield`، وتعرف أين يظهر الخطأ داخلها، وتدير عدداً لا تعرفه من الأشياء المفتوحة.',
    'You write a `with` of your own from a function with a `yield`, know where an error shows inside it, and look after a number of open things that you do not know in advance.'),
  learn: [
    L(B('ما قبل `yield` وما بعدها', 'Before the `yield`, and after it'),
      B('كتبت في الأسبوع 17 صنفاً فيه `__enter__` و`__exit__`. وفي أغلب الأحيان تكفي دالة واحدة:\n\n```\n@contextmanager\ndef changed(config, key, value):\n    old = config[key]        # قبل: خذ أو غيّر\n    config[key] = value\n    try:\n        yield config         # هنا يعمل ما داخل with\n    finally:\n        config[key] = old    # بعد: أعد كل شيء\n```\n\nهي مولد يعطي **مرة واحدة**. ما بعد `yield` هو قيمة `as`. والمزخرف `@contextmanager` يصنع الدالتين بدلاً منك.\n\n**لماذا `try/finally`؟** إن حدث خطأ داخل `with`، يُرفع **عند سطر `yield` نفسه**. من دون `finally` يخرج الخطأ ولا يصل المولد إلى سطر الإعادة أبداً. وهذا أكثر خطأ في هذا الباب، ولا يظهر إلا يوم يقع خطأ.\n\n**شكلان يتكرران كل يوم:**\n\n| الشكل | أمثلة |\n|---|---|\n| غيّر ثم أعد | إعداد، المجلد الحالي، مستوى السجل |\n| خذ ثم أطلق | ملف، اتصال، قفل، مجلد مؤقت |\n\nوإن رأيت في كودك سطرين يجب أن يأتيا معاً دائماً (`start` و`stop`، `open` و`close`)، فهذا مكان `with`.',
        'In week 17 you wrote a class with `__enter__` and `__exit__`. Most of the time a single function is enough:\n\n```\n@contextmanager\ndef changed(config, key, value):\n    old = config[key]        # before: take or change\n    config[key] = value\n    try:\n        yield config         # the block of the with runs here\n    finally:\n        config[key] = old    # after: put all of it back\n```\n\nIt is a generator that gives **exactly once**. What comes after `yield` is the value of `as`. The decorator `@contextmanager` makes the two methods for you.\n\n**Why a `try/finally`?** If an error happens inside the `with`, it is raised **at the `yield` line itself**. Without the `finally` the error leaves, and the generator never gets to the line that puts things back. This is the most common mistake here, and it shows only on the day of an error.\n\n**Two shapes that come back daily:**\n\n| Shape | Examples |\n|---|---|\n| change, and put back | a setting, the current folder, the level of the log |\n| take, and release | a file, a connection, a lock, a temporary folder |\n\nIf your code has two lines that must always come together (`start` and `stop`, `open` and `close`), that is a place for a `with`.'),
      `from contextlib import contextmanager

@contextmanager
def careless(config, key, value):
    old = config[key]
    config[key] = value
    yield config
    config[key] = old                          # an error in the block never gets here

@contextmanager
def changed(config, key, value):
    old = config[key]
    config[key] = value
    try:
        yield config
    finally:
        config[key] = old

for tool in (careless, changed):
    config = {"mode": "live", "sender": "shop"}
    with tool(config, "mode", "trial") as inside:
        print(tool.__name__, "| inside:", inside["mode"], end=" ")
    print("| after:", config["mode"], end=" ")
    try:
        with tool(config, "mode", "trial"):
            raise ValueError("a bad line")
    except ValueError:
        print("| after an error:", config["mode"])`,
      B('نسيت `finally` في `with` يحوّل الإعداد إلى «تجربة». وقع خطأ مرة في الليل، فبقي البرنامج في وضع التجربة، ولم تُرسل رسالة واحدة لأسبوع.', 'You forgot the `finally` in a `with` that switches a setting to “trial”. An error came one night, the program stayed in trial mode, and not one message was sent for a week.'), { run: 1 }),
    L(B('الخطأ عند `yield`: أمسكه أو اتركه', 'An error at the `yield`: catch it, or let it go'),
      B('بما أن الخطأ يظهر عند `yield`، تستطيع أن تفرق بين نهايتين: نجاح وفشل. وهذا بالضبط ما تحتاج إليه معاملة قاعدة البيانات:\n\n```\n@contextmanager\ndef transaction(db):\n    db.execute("BEGIN")\n    try:\n        yield db\n    except BaseException:\n        db.execute("ROLLBACK")\n        raise                 # لا تنسها\n    else:\n        db.execute("COMMIT")\n```\n\n- `except`: حدث خطأ. تراجع، ثم **`raise`** ليعرف من نادى.\n- `else`: انتهى الداخل بسلام. ثبّت.\n- `finally`: في الحالتين.\n\n**ماذا لو نسيت `raise`؟** يُبتلع الخطأ: يخرج البرنامج من `with` وكأن كل شيء نجح. وهذا مقصود أحياناً، كأن تجمع الأخطاء في قائمة، لكن لنوع واحد تكتبه بالاسم.\n\nولماذا `BaseException` هنا؟ لأن `Ctrl+C` ليس `Exception`، ويجب أن تتراجع المعاملة معه أيضاً. وهذا من الأماكن القليلة التي يصح فيها، لأنك ترفعه ثانية.\n\n**قاعدة:** لا تكتب `return` ولا `yield` ثانية بعد الخطأ. مولد يعطي مرتين يرفع `RuntimeError: generator didn\'t stop`.',
        'Since the error shows at the `yield`, you can tell two endings apart: success and failure. This is just what a transaction of a database needs:\n\n```\n@contextmanager\ndef transaction(db):\n    db.execute("BEGIN")\n    try:\n        yield db\n    except BaseException:\n        db.execute("ROLLBACK")\n        raise                 # do not forget it\n    else:\n        db.execute("COMMIT")\n```\n\n- `except`: there was an error. Go back, and then **`raise`**, so that the caller knows.\n- `else`: the block ended well. Commit.\n- `finally`: in both cases.\n\n**What if you forget the `raise`?** The error is swallowed: the program leaves the `with` as if all had gone well. Now and then that is what you want, for example to collect errors in a list, but only for one kind that you name.\n\nWhy a `BaseException` here? Because `Ctrl+C` is not an `Exception`, and the transaction has to go back then too. This is one of the few places where it is right, since you raise it again.\n\n**A rule:** no `return` and no second `yield` after the error. A generator that gives twice raises `RuntimeError: generator didn\'t stop`.'),
      `import sqlite3
from contextlib import contextmanager

@contextmanager
def transaction(db):
    db.execute("BEGIN")
    try:
        yield db
    except BaseException:
        db.execute("ROLLBACK")
        raise
    else:
        db.execute("COMMIT")

db = sqlite3.connect(":memory:", autocommit=True)       # autocommit: we write BEGIN and COMMIT ourselves
db.execute("CREATE TABLE stock (item TEXT PRIMARY KEY, pieces INTEGER CHECK (pieces >= 0)) STRICT")
db.executemany("INSERT INTO stock VALUES (?, ?)", [("cup", 5), ("plate", 1)])

def move(item, pieces):
    db.execute("UPDATE stock SET pieces = pieces - ? WHERE item = ?", (pieces, item))

with transaction(db):
    move("cup", 2)
print(db.execute("SELECT * FROM stock").fetchall())

try:
    with transaction(db):
        move("cup", 1)
        move("plate", 3)                                # not enough: the cup has to come back too
except sqlite3.IntegrityError as error:
    print("refused:", error)
print(db.execute("SELECT * FROM stock").fetchall())`,
      B('كتبت `except Exception: db.rollback()` بلا `raise`. الطلب لم يُحفظ، والعميل رأى «تم». اكتشفته بعد أسبوع من شكاوى العملاء.', 'You wrote `except Exception: db.rollback()` without a `raise`. The order was not stored, and the customer saw “done”. You found out a week later, from complaints.'), { run: 1 }),
    L(B('أدوات جاهزة في `contextlib`', 'Ready tools in `contextlib`'),
      B('قبل أن تكتب واحدة، انظر في هذه:\n\n**`suppress(FileNotFoundError)`**: تجاهل هذا النوع من الأخطاء بوضوح. تحل محل أربعة أسطر من `try/except/pass`:\n\n```\nwith suppress(FileNotFoundError):\n    os.remove("report.tmp")\n```\n\nضع فيها **سطراً واحداً**. عند الخطأ يخرج من `with` فوراً، وما بعد السطر لا يعمل.\n\n**`closing(x)`**: تنادي `x.close()` في النهاية، لشيء فيه `close` ولا يعمل مع `with`. وأهم مثال: اتصال `sqlite3`. فـ `with connection:` تثبّت المعاملة **ولا تغلق الاتصال**.\n\n**`redirect_stdout(io.StringIO())`**: ما يُطبع في الداخل يذهب إلى نص. نافعة مع دالة قديمة تطبع ولا تعيد.\n\n**`nullcontext(x)`**: `with` لا تفعل شيئاً. تنفع حين يكون الفتح أحياناً عليك وأحياناً على غيرك:\n\n```\nwith open(path) if path else nullcontext(sys.stdin) as source:\n```\n\nفتُغلق الملف الذي فتحته أنت، ولا تُغلق لوحة المفاتيح.\n\n**ومن خارجها**: `tempfile.TemporaryDirectory()`، و`decimal.localcontext()`، و`threading.Lock()`، كلها تعمل مع `with`.',
        'Before you write one, look at these:\n\n**`suppress(FileNotFoundError)`**: pass over this kind of error, and say so. It takes the place of four lines with `try/except/pass`:\n\n```\nwith suppress(FileNotFoundError):\n    os.remove("report.tmp")\n```\n\nPut **one line** in it. At the error, the `with` is left at once, and what comes after that line does not run.\n\n**`closing(x)`**: calls `x.close()` at the end, for a thing that has a `close` and does not work with `with`. The most important example is a connection of `sqlite3`: a `with connection:` commits the transaction, and **does not close the connection**.\n\n**`redirect_stdout(io.StringIO())`**: what is printed in the block goes into a text. It helps with an old function that prints and returns nothing.\n\n**`nullcontext(x)`**: a `with` that does nothing. It helps when opening is sometimes your job, and sometimes not:\n\n```\nwith open(path) if path else nullcontext(sys.stdin) as source:\n```\n\nSo the file that you opened is closed, and the keyboard is not.\n\n**And from elsewhere**: `tempfile.TemporaryDirectory()`, `decimal.localcontext()` and `threading.Lock()` all work with `with`.'),
      `import io
import os
import sqlite3
import tempfile
from contextlib import closing, nullcontext, redirect_stdout, suppress

with suppress(FileNotFoundError):
    os.remove("not-there.tmp")
    print("this line is never printed")
print("and on we go")

def old_report(total):                         # an old function that prints
    print(f"total: {total}")

with redirect_stdout(io.StringIO()) as printed:
    old_report(90)
print("caught:", repr(printed.getvalue()))

with sqlite3.connect(":memory:") as db:        # commits, and does not close
    db.execute("CREATE TABLE t (n)")
print("still open:", db.execute("SELECT count(*) FROM t").fetchone())
db.close()

with closing(sqlite3.connect(":memory:")) as db:
    db.execute("CREATE TABLE t (n)")
try:
    db.execute("SELECT 1")
except sqlite3.ProgrammingError as error:
    print("closed:", error)

def count_lines(source):
    """source: the path of a file, or lines that are open already."""
    with open(source, encoding="utf-8") if isinstance(source, str) else nullcontext(source) as lines:
        return sum(1 for _ in lines)

with tempfile.TemporaryDirectory() as folder:
    path = os.path.join(folder, "a.txt")
    with open(path, "w", encoding="utf-8") as file:
        file.write("one\\ntwo\\n")
    print(count_lines(path), count_lines(["a", "b", "c"]), "| the folder is there:", os.path.exists(folder))
print("the folder is there:", os.path.exists(folder))`,
      B('كتبت `with suppress(Exception):` حول عشرة أسطر. توقف السطر الثاني عن العمل منذ شهر، والثمانية بعده لم تعمل، ولا أثر في السجل.', 'You wrote `with suppress(Exception):` around ten lines. The second one stopped working a month ago, the eight after it never ran, and there is no trace in the log.'), { run: 1 }),
    L(B('عدد لا تعرفه: `ExitStack`', 'A number that you do not know: `ExitStack`'),
      B('تفتح ملفاً لكل فرع، وعدد الفروع يتغير. لا تستطيع أن تكتب `with a, b, c`. وإن فتحتها في حلقة وفشل الرابع، فمن يغلق الثلاثة؟\n\n```\nwith ExitStack() as stack:\n    files = [stack.enter_context(open(name)) for name in names]\n    ...\n```\n\n`ExitStack` كومة من أعمال النهاية. تضيف إليها وأنت تعمل، وعند الخروج تنفذها **من الأخير إلى الأول**، حتى إن فشل واحد في المنتصف.\n\n- `enter_context(x)`: يدخل `x` ويضيف خروجه.\n- `callback(f, ...)`: أي دالة تُنادى في النهاية. للأشياء التي لا تعرف `with`.\n- `pop_all()`: «نجح كل شيء، لا تنظف». تنقل المسؤولية إلى كومة أخرى تعود بها إلى من ناداك.\n\n**لماذا من الأخير إلى الأول؟** لأن اللاحق يعتمد على السابق: تغلق المؤشر قبل الاتصال، وتحذف الملفات قبل المجلد. وكذلك تفعل `with a, b:`.\n\n**ومتى تستعملها؟** حين يكون العدد من البيانات، أو حين تبني شيئاً على خطوات، وفشل خطوة يعني أن تتراجع عن كل ما قبلها.',
        'You open a file for each branch, and the number of branches changes. You cannot write `with a, b, c`. And if you open them in a loop and the fourth fails, who closes the first three?\n\n```\nwith ExitStack() as stack:\n    files = [stack.enter_context(open(name)) for name in names]\n    ...\n```\n\nAn `ExitStack` is a pile of things to do at the end. You add to it as you work, and on leaving it does them **from the last to the first**, even if one failed in the middle.\n\n- `enter_context(x)`: enters `x`, and adds its exit.\n- `callback(f, ...)`: any function, to be called at the end. It is for things that do not know `with`.\n- `pop_all()`: “all went well, do not clean up”. It moves the duty to another stack, which you hand to your caller.\n\n**Why from the last to the first?** Because the later ones rest on the earlier: you close the cursor before the connection, and remove the files before the folder. A `with a, b:` does the same.\n\n**When do you use it?** When the number comes from the data, or when you build something in steps, and a step that fails means that all before it has to be taken back.'),
      `from contextlib import ExitStack

class Printer:
    def __init__(self, name):
        if name == "broken":
            raise OSError(f"{name}: no answer")
        self.name = name
        print("open ", name)
    def __enter__(self):
        return self
    def __exit__(self, *error):
        print("close", self.name)

def print_all(names):
    with ExitStack() as stack:
        printers = [stack.enter_context(Printer(name)) for name in names]
        print("all", len(printers), "are ready")

print_all(["kitchen", "till"])
try:
    print_all(["kitchen", "till", "broken"])
except OSError as error:
    print("error:", error)

def open_shop(steps):
    """Each step has a way back. If one fails, those before it are taken back, the last one first."""
    with ExitStack() as stack:
        for name, works in steps:
            if not works:
                raise RuntimeError(name)
            stack.callback(print, "  take back", name)
        stack.pop_all()                        # all done: nothing to take back
    return "open"

print(open_shop([("lights", True), ("till", True)]))
try:
    open_shop([("lights", True), ("till", True), ("card machine", False)])
except RuntimeError as error:
    print("failed at:", error)`,
      B('فتحت 300 ملف في قائمة بلا `with`، وفشل الأخير. بقيت كلها مفتوحة حتى أُعيد تشغيل البرنامج، ثم رفض النظام أن يفتح غيرها.', 'You opened 300 files in a list without a `with`, and the last one failed. All of them stayed open until the program was started again, and then the system refused to open more.'), { run: 1 }),
    L(B('مرة واحدة، أو فوق دالة، أو مع `async`', 'Once, on top of a function, or with `async`'),
      B('**ما تصنعه `@contextmanager` يُستعمل مرة.** هو مولد، والمولد يُقرأ مرة. نادِ الدالة من جديد في كل `with`:\n\n```\ntimer = timed("import")\nwith timer: ...\nwith timer: ...      # AttributeError\n```\n\nورسالة الخطأ لا تذكر السبب: `object has no attribute \'args\'`. فإن رأيتها، فابحث عن `with` تستعمل الشيء نفسه مرتين.\n\nوصنف فيه `__enter__` قد يُستعمل مرات، إن لم يحفظ شيئاً من المرة السابقة.\n\n**ويعمل مزخرفاً أيضاً.** الأقواس لازمة:\n\n```\n@timed("import")\ndef import_orders(): ...\n```\n\nوهنا يُصنع واحد جديد **في كل نداء**، فلا مشكلة في التكرار. لكن الدالة لا ترى قيمة `as`، ولا يصح هذا على دالة `async`.\n\n**ومع `async`:** إن كان الفتح أو الإغلاق ينتظر الشبكة:\n\n```\n@asynccontextmanager\nasync def client():\n    c = await connect()\n    try:\n        yield c\n    finally:\n        await c.close()\n\nasync with client() as c: ...\n```\n\nرأيته في FastAPI: دالة `lifespan` ما قبل `yield` فيها يعمل عند بدء الخادم، وما بعدها عند إيقافه.\n\n**دالة أم صنف؟** ابدأ بالدالة. واختر الصنف حين يكون للشيء دوال أخرى يناديها من في الداخل، أو يُستعمل أكثر من مرة.',
        '**What `@contextmanager` makes is used once.** It is a generator, and a generator is read once. Call the function again for each `with`:\n\n```\ntimer = timed("import")\nwith timer: ...\nwith timer: ...      # AttributeError\n```\n\nThe message does not name the cause: `object has no attribute \'args\'`. If you see it, look for a `with` that uses the same thing twice.\n\nA class with an `__enter__` can be used many times, if it keeps nothing from the time before.\n\n**It works as a decorator too.** The brackets are needed:\n\n```\n@timed("import")\ndef import_orders(): ...\n```\n\nHere a new one is made **at each call**, so calling it again is no problem. But the function does not see the value of `as`, and this is not for an `async` function.\n\n**With `async`:** if opening or closing waits for the network:\n\n```\n@asynccontextmanager\nasync def client():\n    c = await connect()\n    try:\n        yield c\n    finally:\n        await c.close()\n\nasync with client() as c: ...\n```\n\nYou saw it in FastAPI: in a `lifespan` function, what is before the `yield` runs when the server starts, and what is after it when the server stops.\n\n**A function, or a class?** Begin with the function. Take a class when the thing has other methods that the block calls, or when it is used more than once.'),
      `import asyncio
from contextlib import asynccontextmanager, contextmanager

@contextmanager
def noted(name):
    print("start", name)
    try:
        yield
    finally:
        print("end  ", name)

once = noted("import")
with once:
    print("  working")
try:
    with once:
        print("  never")
except AttributeError as error:
    print("AttributeError:", error)

@noted("report")
def report(day):
    print("  report of", day)

report("Sunday")
report("Monday")                               # a new one at each call

@asynccontextmanager
async def connection(name):
    await asyncio.sleep(0)                     # stands in for the network
    print("connected to", name)
    try:
        yield name.upper()
    finally:
        await asyncio.sleep(0)
        print("closed", name)

async def main():
    async with connection("bank") as bank:
        print("  asking", bank)

asyncio.run(main())`,
      B('وضعت `@noted("sync")` فوق دالة `async`. ظهرت «البداية» و«النهاية» معاً قبل أن يبدأ العمل: المزخرف أحاط بصنع الـ coroutine، لا بعملها.', 'You put `@noted("sync")` on an `async` function. “Start” and “end” showed together, before the work began: the decorator went around the making of the coroutine, and not around its work.'), { run: 1 })
  ],
  practice: [
    P('اكتب `in_folder(path)`: تغير المجلد الحالي بـ `os.chdir` ثم تعيده. جربها مع خطأ في الداخل.', 'Write `in_folder(path)`: it changes the current folder with `os.chdir`, and puts it back. Try it with an error in the block.', 'المجلد يعود في الحالتين. وفي بايثون 3.11 وما بعده تجدها جاهزة: `contextlib.chdir`.', 'The folder comes back in both cases. From Python 3.11 on there is a ready one: `contextlib.chdir`.'),
    P('ابحث في مشاريعك عن كل `close()` مكتوبة بيدك، وحوّل ما تستطيع إلى `with`.', 'Search your projects for each `close()` that you typed by hand, and turn what you can into a `with`.', 'سطر أقل في كل مكان، ولا إغلاق منسي عند الخطأ.', 'One line less in each place, and no closing that an error makes you forget.'),
    P('احذف `raise` من `transaction` في الدرس، وشغّل المثال. ماذا تغير في الناتج؟', 'Take the `raise` out of `transaction` in the lesson, and run the example. What changed in the output?', 'اختفى سطر `refused`. الجدول سليم، لكن لا أحد يعلم أن العملية فشلت.', 'The line `refused` is gone. The table is right, but nobody knows that the work failed.'),
    P('افتح في `with` واحدة ملفين: `with open(a) as x, open(b, "w") as y:` وانسخ من الأول إلى الثاني بحروف كبيرة.', 'Open two files in one `with`: `with open(a) as x, open(b, "w") as y:`, and copy the first into the second in capital letters.', 'ملف جديد، والاثنان مغلقان: `x.closed` و`y.closed` كلاهما `True`.', 'A new file, and both are closed: `x.closed` and `y.closed` are `True`.'),
    P('اكتب `timed(label, clock)` تعطي قاموساً، وتضع فيه الثواني عند الخروج. واختبرها بساعة مزيفة، بلا انتظار.', 'Write `timed(label, clock)` that gives a dictionary, and puts the seconds into it on leaving. Test it with a false clock, without waiting.', '`with timed("a", clock) as t: ...` ثم `t["seconds"]` بعد الخروج.', '`with timed("a", clock) as t: ...`, and then `t["seconds"]` after the block.'),
    P('اقرأ دالة `lifespan` في مشروعك للأسبوع 21، أو في صفحة FastAPI، واكتب في سطرين: ماذا يعمل قبل `yield` وماذا بعدها؟', 'Read the `lifespan` function of your project from week 21, or on the page of FastAPI, and write two lines: what runs before the `yield`, and what after it?', 'قبلها: فتح القاعدة. بعدها: إغلاقها حين يتوقف الخادم.', 'Before it: opening the database. After it: closing it when the server stops.')
  ],
  drills: [
    D(B('اكتب `changed(config, **new)`: تغير مفاتيح القاموس داخل `with` ثم تعيده **كما كان تماماً**، ولو وقع خطأ، ولو كان المفتاح غير موجود من قبل. قيمة `as` هي القاموس نفسه.', 'Write `changed(config, **new)`: it changes keys of the dictionary inside the `with`, and then puts it back **exactly as it was**, also after an error, and also when a key was not there before. The value of `as` is the dictionary itself.'),
      `from contextlib import contextmanager

@contextmanager
def changed(config, **new):
    config.update(new)
    yield config
    for key in new:
        config[key] = None
`,
      { test: `config = {"mode": "live", "tries": 3}
with changed(config, mode="trial", speed=9) as inside:
    assert inside is config and config == {"mode": "trial", "tries": 3, "speed": 9}
assert config == {"mode": "live", "tries": 3}, f"back to the start, and speed is gone: {config}"
try:
    with changed(config, tries=1):
        raise ValueError("x")
except ValueError:
    pass
else:
    assert False, "the error must get out"
assert config == {"mode": "live", "tries": 3}, "after an error too"
with changed(config, mode="a"):
    with changed(config, mode="b"):
        assert config["mode"] == "b"
    assert config["mode"] == "a", "one inside another"` },
      [B('خذ نسخة قبل التغيير: `before = dict(config)`.', 'Take a copy before the change: `before = dict(config)`.'), B('في `finally`: ‏`config.clear()` ثم `config.update(before)`. القاموس نفسه، بقيمه القديمة.', 'In the `finally`: `config.clear()`, and then `config.update(before)`. It is the same dictionary, with its old values.')],
      `from contextlib import contextmanager

@contextmanager
def changed(config, **new):
    before = dict(config)
    config.update(new)
    try:
        yield config
    finally:
        config.clear()
        config.update(before)
`),
    D(B('ملف يُكتب نصفه أسوأ من ملف قديم. اكتب `replacing(path)`: تعطي ملفاً مفتوحاً للكتابة اسمه `path + ".new"`. عند النجاح يأخذ مكان `path` (`os.replace`)، وعند الخطأ يُحذف الجديد، ويبقى القديم كما هو، ويخرج الخطأ.', 'A file that is half written is worse than an old one. Write `replacing(path)`: it gives an open file for writing, with the name `path + ".new"`. On success it takes the place of `path` (`os.replace`). At an error the new one is removed, the old one stays as it is, and the error gets out.'),
      `import os
from contextlib import contextmanager

@contextmanager
def replacing(path):
    with open(path, "w", encoding="utf-8") as file:
        yield file
`,
      { test: `import tempfile
with tempfile.TemporaryDirectory() as folder:
    path = os.path.join(folder, "prices.txt")
    with replacing(path) as file:
        file.write("tea 5")
        assert not os.path.exists(path), "the real name shows only at the end"
    assert open(path, encoding="utf-8").read() == "tea 5"
    try:
        with replacing(path) as file:
            file.write("half of")
            raise OSError("no more space")
    except OSError as error:
        assert str(error) == "no more space"
    else:
        assert False, "the error must get out"
    assert open(path, encoding="utf-8").read() == "tea 5", "the old file must stay as it was"
    assert os.listdir(folder) == ["prices.txt"], f"nothing is left lying about: {os.listdir(folder)}"
    with replacing(path) as file:
        file.write("tea 6")
    assert open(path, encoding="utf-8").read() == "tea 6"` },
      [B('`with open(new, "w") as file: yield file` داخل `try`. ويجب أن يُغلق الملف **قبل** أن تنقله أو تحذفه.', '`with open(new, "w") as file: yield file` goes into a `try`. The file has to be closed **before** you move or remove it.'), B('`except BaseException`: احذف ثم `raise`. و`else`: ‏`os.replace(new, path)`.', '`except BaseException`: remove, and then `raise`. `else`: `os.replace(new, path)`.')],
      `import os
from contextlib import contextmanager

@contextmanager
def replacing(path):
    new = path + ".new"
    try:
        with open(new, "w", encoding="utf-8") as file:
            yield file
    except BaseException:
        os.remove(new)
        raise
    else:
        os.replace(new, path)
`),
    D(B('اكتب `noting(problems, label)`: خطأ `ValueError` داخل `with` يضاف إلى القائمة بالشكل `"line 3: message"` ويكمل البرنامج. وأي نوع آخر يخرج كما هو.', 'Write `noting(problems, label)`: a `ValueError` inside the `with` is added to the list in the form `"line 3: message"`, and the program goes on. Any other kind gets out as it is.'),
      `from contextlib import contextmanager

@contextmanager
def noting(problems, label):
    try:
        yield
    finally:
        problems.append(label)
`,
      { test: `problems, total = [], 0
for number, text in enumerate(["10", "ten", "5", ""], start=1):
    with noting(problems, f"line {number}"):
        total += int(text)
assert total == 15
assert len(problems) == 2, f"only the lines with an error: {problems}"
assert problems[0].startswith("line 2: invalid literal"), problems[0]
try:
    with noting(problems, "x"):
        raise KeyError("price")
except KeyError:
    pass
else:
    assert False, "a KeyError is a mistake in the code: let it out"
assert len(problems) == 2` },
      [B('`except ValueError as error:` بلا `raise`: هنا الابتلاع مقصود، ولنوع واحد.', '`except ValueError as error:` without a `raise`: here swallowing is what you want, and for one kind only.')],
      `from contextlib import contextmanager

@contextmanager
def noting(problems, label):
    try:
        yield
    except ValueError as error:
        problems.append(f"{label}: {error}")
`),
    D(B('`open_all(names, connect)` تفتح اتصالاً بكل اسم وتعيد القائمة داخل `with`. إن فشل واحد، يجب أن يُغلق ما فُتح قبله (`close()`)، من الأخير إلى الأول. وعند الخروج العادي كذلك.', '`open_all(names, connect)` opens a connection for each name, and gives the list inside the `with`. If one fails, those opened before it must be closed (`close()`), from the last to the first. The same on an ordinary exit.'),
      `from contextlib import ExitStack, contextmanager

@contextmanager
def open_all(names, connect):
    connections = [connect(name) for name in names]
    yield connections
    for connection in connections:
        connection.close()
`,
      { test: `log = []
class Connection:
    def __init__(self, name):
        if name == "down":
            raise ConnectionError(name)
        self.name = name
        log.append("open " + name)
    def close(self):
        log.append("close " + self.name)
with open_all(["a", "b"], Connection) as found:
    assert [c.name for c in found] == ["a", "b"]
    log.append("work")
assert log == ["open a", "open b", "work", "close b", "close a"], log
log.clear()
try:
    with open_all(["a", "b", "down"], Connection):
        log.append("never")
except ConnectionError:
    pass
else:
    assert False, "the error must get out"
assert log == ["open a", "open b", "close b", "close a"], f"close those that were open: {log}"
log.clear()
try:
    with open_all(["a"], Connection):
        raise ValueError("in the block")
except ValueError:
    pass
assert log == ["open a", "close a"]` },
      [B('`with ExitStack() as stack:` حول كل شيء، ومعها `yield`.', '`with ExitStack() as stack:` around everything, with the `yield` in it too.'), B('بعد كل فتح: `stack.callback(connection.close)`.', 'After each opening: `stack.callback(connection.close)`.')],
      `from contextlib import ExitStack, contextmanager

@contextmanager
def open_all(names, connect):
    with ExitStack() as stack:
        connections = []
        for name in names:
            connection = connect(name)
            stack.callback(connection.close)
            connections.append(connection)
        yield connections
`),
    D(B('اكتب `all_or_none(basket)`: ما يُضاف إلى القائمة أو يُحذف منها داخل `with` يثبت إن نجح كله، وتعود القائمة كما كانت إن وقع خطأ. ثم اكتب `add_all(basket, lines)` بها: تضيف كل سطر، وترفع `ValueError("bad line: ...")` لكمية ليست أكبر من صفر.', 'Write `all_or_none(basket)`: what is added to the list or removed from it inside the `with` stays if all of it works, and the list goes back to what it was if there is an error. Then use it in `add_all(basket, lines)`: it adds each line, and raises `ValueError("bad line: ...")` for a quantity that is not above zero.'),
      `from contextlib import contextmanager

@contextmanager
def all_or_none(basket):
    yield basket

def add_all(basket, lines):
    for name, quantity in lines:
        basket.append((name, quantity))
        if quantity <= 0:
            raise ValueError(f"bad line: {name}")
`,
      { test: `basket = [("tea", 1)]
add_all(basket, [("rice", 2), ("milk", 1)])
assert basket == [("tea", 1), ("rice", 2), ("milk", 1)]
same = basket
try:
    add_all(basket, [("salt", 1), ("oil", 0)])
except ValueError as error:
    assert str(error) == "bad line: oil"
else:
    assert False, "a quantity of zero is an error"
assert basket == [("tea", 1), ("rice", 2), ("milk", 1)], f"the salt must go too: {basket}"
assert same is basket and len(same) == 3, "the same list, and not a new one"
try:
    with all_or_none(basket) as inside:
        inside.pop(0)
        inside[1:] = []
        raise RuntimeError
except RuntimeError:
    pass
assert basket == [("tea", 1), ("rice", 2), ("milk", 1)], "what was removed comes back"` },
      [B('`before = list(basket)`، وعند الخطأ `basket[:] = before` ثم `raise`.', '`before = list(basket)`, and at an error `basket[:] = before` and then `raise`.')],
      `from contextlib import contextmanager

@contextmanager
def all_or_none(basket):
    before = list(basket)
    try:
        yield basket
    except BaseException:
        basket[:] = before
        raise

def add_all(basket, lines):
    with all_or_none(basket):
        for name, quantity in lines:
            if quantity <= 0:
                raise ValueError(f"bad line: {name}")
            basket.append((name, quantity))
`)
  ],
  code: [
    C(B('قالب جاهز: معاملة كاملة أو لا شيء (sqlite3)', 'A ready template: all of a transaction, or none of it (sqlite3)'), `from contextlib import contextmanager

@contextmanager
def transaction(db):
    """db: sqlite3.connect(path, autocommit=True)"""
    db.execute("BEGIN IMMEDIATE")
    try:
        yield db
    except BaseException:
        db.execute("ROLLBACK")
        raise
    else:
        db.execute("COMMIT")`),
    C(B('قالب جاهز: زمن أي قطعة من الكود في السجل', 'A ready template: the time of any piece of code, in the log'), `import logging
import time
from contextlib import contextmanager

log = logging.getLogger(__name__)

@contextmanager
def timed(label, clock=time.perf_counter):
    start = clock()
    try:
        yield
    except BaseException as error:
        log.error("%s failed after %.2f s: %s", label, clock() - start, type(error).__name__)
        raise
    log.info("%s took %.2f s", label, clock() - start)`)
  ],
  words: [
    W('resource', 'مورد: شيء تأخذه ويجب أن تعيده', 'Something that you take and have to give back', 'A connection is a resource: close it when you are done.'),
    W('to release', 'أطلق، ترك ما كان يمسكه', 'To let go of what you were holding', 'The with releases the lock, even after an error.'),
    W('suppress', 'أداة تتجاهل نوعاً من الأخطاء بوضوح', 'A tool that passes over one kind of error, and says so', 'Use suppress for a file that may be gone already.'),
    W('ExitStack', 'كومة أعمال تنفذ عند الخروج من الأخير إلى الأول', 'A pile of things to do on leaving, from the last to the first', 'The ExitStack closed all three files.'),
    W('__exit__', 'الدالة التي تعمل عند نهاية with دائماً', 'The method that always runs at the end of a with', 'If __exit__ returns True, the error disappears.'),
    W('guarantee', 'ضمان', 'A firm promise', 'A finally is a guarantee that the line runs.')
  ],
  read: [
    R('contextlib', 'https://docs.python.org/3/library/contextlib.html', 'كل الأدوات في هذا اليوم، ومعها وصفات قصيرة في آخر الصفحة', 'All the tools of today, with short recipes at the end of the page'),
    R('sqlite3: transaction control', 'https://docs.python.org/3/library/sqlite3.html#transaction-control', 'متى تبدأ المعاملة ومتى تثبت، ولماذا نكتب autocommit=True', 'When a transaction begins and is committed, and why we write autocommit=True')
  ],
  challenge: B('خذ مهمة ليلية عندك من عدة خطوات (تنزيل، ثم كتابة، ثم إرسال). اكتبها بـ `ExitStack` بحيث تتراجع كل خطوة إن فشل ما بعدها. ثم أفشل كل خطوة عمداً، وانظر ماذا بقي على القرص.',
    'Take a nightly task of yours with several steps (fetch, write, send). Write it with an `ExitStack`, so that each step is taken back if a later one fails. Then make each step fail on purpose, and see what is left on the disk.'),
  quiz: [
    Q(B('أين يظهر خطأ وقع داخل `with` لدالة عليها `@contextmanager`؟', 'An error happens in the `with` block of a function under `@contextmanager`. Where does it show?'), [B('عند سطر `yield`', 'At the `yield` line'), B('بعد آخر سطر في الدالة', 'After the last line of the function'), B('عند السطر الأول من الدالة', 'At the first line of the function'), B('لا يصل إلى الدالة', 'It never gets to the function')], B('لذلك يكون yield داخل try. ومن دونه لا يعمل ما بعده عند الخطأ.', 'That is why the yield is inside a try. Without it, what comes after does not run when there is an error.')),
    Q(B('أمسكت الخطأ حول `yield` ولم تكتب `raise`. ماذا يرى من كتب `with`؟', 'You caught the error around the `yield`, and wrote no `raise`. What does the writer of the `with` see?'), [B('لا شيء، كأن كل شيء نجح', 'Nothing, as if all had gone well'), B('الخطأ نفسه بعد التنظيف', 'The same error, after the cleaning up'), B('`RuntimeError` بدلاً من الأول', 'A `RuntimeError` in the place of the first'), B('تحذيراً في السجل من بايثون', 'A warning in the log, from Python')], B('الإمساك بلا raise ابتلاع. اجعله لنوع واحد تقصده، أو ارفعه ثانية.', 'Catching without a raise is swallowing. Do it for one kind that you mean, or raise it again.')),
    Q(B('ماذا يطبع هذا؟\n\n```\nfrom contextlib import suppress\n\ndone = []\nwith suppress(KeyError):\n    done.append("a")\n    {}["price"]\n    done.append("b")\ndone.append("c")\nprint(done)\n```', 'What does this print?\n\n```\nfrom contextlib import suppress\n\ndone = []\nwith suppress(KeyError):\n    done.append("a")\n    {}["price"]\n    done.append("b")\ndone.append("c")\nprint(done)\n```'), ["`['a', 'c']`", "`['a', 'b', 'c']`", "`['a']`", "`['c']`"], B('عند الخطأ يُترك باقي الداخل كله، ويكمل البرنامج بعد with.', 'At the error the rest of the block is left, and the program goes on after the with.'), 'from contextlib import suppress\ndone = []\nwith suppress(KeyError):\n    done.append("a")\n    {}["price"]\n    done.append("b")\ndone.append("c")\nprint(done)'),
    Q(B('`with sqlite3.connect("shop.db") as db:` انتهت. ما حال الاتصال؟', 'The block of `with sqlite3.connect("shop.db") as db:` has ended. What about the connection?'), [B('مفتوح، والمعاملة مثبتة', 'Open, and the transaction is committed'), B('مغلق، والمعاملة مثبتة', 'Closed, and the transaction is committed'), B('مغلق، والمعاملة ملغاة', 'Closed, and the transaction is undone'), B('مفتوح، والمعاملة معلقة', 'Open, and the transaction is waiting')], B('هنا with للمعاملة لا للاتصال. للإغلاق: `closing(sqlite3.connect(...))`.', 'Here the with is for the transaction, and not for the connection. To close it: `closing(sqlite3.connect(...))`.'), 'import sqlite3\nwith sqlite3.connect(":memory:") as db: db.execute("create table t(n)"); db.execute("insert into t values(1)")\ntry:\n    db.execute("select 1"); print("Open, and the transaction is committed" if not db.in_transaction else "Open, and the transaction is waiting")\nexcept sqlite3.ProgrammingError: print("Closed")'),
    Q(B('لماذا يغلق `ExitStack` من الأخير إلى الأول؟', 'Why does an `ExitStack` close from the last to the first?'), [B('اللاحق قد يعتمد على السابق', 'The later may rest on the earlier'), B('الأخير يأخذ ذاكرة أكثر دائماً', 'The last one always takes more memory'), B('بايثون يقرأ القوائم من آخرها', 'Python reads lists from the end'), B('كي يعرف أيها فشل', 'So that it knows which one failed')], B('مثل المجلد والملفات التي فيه: تحذف الملفات أولاً ثم المجلد.', 'Think of a folder and the files in it: the files are removed first, and then the folder.')),
    Q(B('`t = timed("a")` من دالة عليها `@contextmanager`، ثم `with t:` مرتين. ماذا يحدث في الثانية؟', '`t = timed("a")` comes from a function under `@contextmanager`. You write `with t:` twice. What happens at the second?'), ['`AttributeError`', '`StopIteration`', B('تعمل كالأولى', 'It works like the first'), B('تعطي زمن الأولى', 'It gives the time of the first')], B('في الداخل مولد انتهى. نادِ `timed("a")` من جديد في كل with.', 'Inside is a generator that is over. Call `timed("a")` again for each with.'), 'from contextlib import contextmanager\n@contextmanager\ndef timed(n): yield\nt = timed("a")\nwith t: pass\ntry:\n    with t: pass\nexcept Exception as e: print(type(e).__name__)'),
    T(B('أكمل السطر الناقص:\n\n```\n@contextmanager\ndef locked(door):\n    door.lock()\n    try:\n        yield door\n    ____:\n        door.unlock()\n```', 'Complete the missing line:\n\n```\n@contextmanager\ndef locked(door):\n    door.lock()\n    try:\n        yield door\n    ____:\n        door.unlock()\n```'), ['finally'], B('تعمل عند النجاح والخطأ معاً، والخطأ يخرج بعدها كما هو.', 'It runs after a success and after an error, and the error then gets out as it is.')),
    T(B('أي أداة في `contextlib` تعطي `with` لا تفعل شيئاً؟', 'Which tool of `contextlib` gives a `with` that does nothing?'), ['nullcontext', 'nullcontext()', 'contextlib.nullcontext'], B('تنفع حين يفتح غيرك الملف أحياناً: لا تغلق ما لم تفتحه.', 'It helps when somebody else has opened the file: do not close what you did not open.')),
    O(B('رتّب ما يحدث حين يقع خطأ داخل `with transaction(db):`.', 'Put in order what happens when there is an error inside `with transaction(db):`.'), [B('`BEGIN`', '`BEGIN`'), B('يعمل ما داخل `with`', 'The block of the `with` runs'), B('يُرفع الخطأ عند `yield`', 'The error is raised at the `yield`'), B('`ROLLBACK`', '`ROLLBACK`'), B('`raise` إلى من نادى', '`raise`, to the caller')], B('ولا COMMIT في هذا الطريق: مكانها else، ولا تعمل إلا عند النجاح.', 'There is no COMMIT on this way: it is in the else, and runs only after a success.'))
  ]
};
