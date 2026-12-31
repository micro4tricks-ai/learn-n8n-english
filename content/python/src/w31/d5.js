// Python week 31, day 5 — watching a pipeline: one line for each run, the number compared with the same weekday, the age of the data, alerts that people read, stopping or warning.
// Checked 2026-12-31 with Python 3.14.10 here and 3.14.2 in the page; the two ready files with psycopg 3.3.11 on PostgreSQL 16.15 and a local web server that took the messages.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اعرف قبل أن يسألك أحد', 'Know before anybody asks you'),
  goal: B('تعرف كل صباح في نظرة: ماذا عمل، وكم صفاً، وهل البيانات جديدة، وهل العدد معقول. وتصلك رسالة واحدة واضحة حين يستحق الأمر، وصمت في غير ذلك.',
    'Each morning you know at a glance what ran, how many rows there were, whether the data is new, and whether the number is reasonable. You get one clear message when it matters, and silence when it does not.'),
  learn: [
    L(B('سطر لكل تشغيل', 'One line for each run'),
      B('السجل النصي يقول ماذا حدث. لكن حاول أن تسأله: «كم صفاً حمّلنا كل اثنين في الشهرين الماضيين؟» تحتاج إلى **جدول**: سطر لكل تشغيل، فيه اليوم، والبداية والنهاية، والحالة، وكم قُرئ وكم دخل وكم رُفض، والخطأ.\n\nوثلاثة تفاصيل تفرق:\n\n- **اكتب السطر في البداية** بحالة `running`. إن مات البرنامج يبقى الأثر. ومن يكتب في النهاية فقط لا يعرف أبداً بمن لم يصل إليها.\n- **في معاملة وحدها.** إن تراجع العمل، فلا يتراجع خبر فشله معه.\n- **`run_id` في كل صف** كتبه التشغيل. سأل المحاسب: «من أين جاء الطلب 3؟» تجيبه: من تشغيل الأول من يونيو، بهذه النسخة من الكود. وإن كان تشغيل كله خطأ، تجد صفوفه بشرط واحد. هذا اسمه **lineage**: نسب البيانات.\n\nوانظر إلى `run["kept"]`: يُكتب **بعد** الحفظ. لو كُتب قبله لقال السطر الثاني «دخل 1»، ولم يدخل شيء.\n\nوهذه `contextmanager` من الأسبوع 26: مهما حدث في الداخل يُكتب السطر.',
        'A text log says what happened. But try to ask it: “how many rows did we load on each Monday of the last two months?” For that you need a **table**: one line for each run, with the day, the start and the end, the state, how many rows were read, kept and refused, and the error.\n\nThree details make the difference:\n\n- **Write the line at the start**, with the state `running`. If the program dies, a trace is left. Who writes only at the end never learns of those that did not get there.\n- **In a transaction of its own.** If the work is rolled back, the news of its failure is not rolled back with it.\n- **A `run_id` in each row** that the run wrote. The accountant asks: “where did order 3 come from?” You answer: from the run of 1 June, with this version of the code. And if a whole run was wrong, you find its rows with a single condition. This is called **lineage**: the family tree of the data.\n\nLook at the `run["kept"]`: it is written **after** the saving. Written before it, the second line would say “kept 1”, when nothing had gone in.\n\nThis is the `contextmanager` of week 26: whatever happens inside, the line is written.'),
      `import sqlite3
import time
import uuid
from contextlib import contextmanager

db = sqlite3.connect(":memory:")
db.execute("""create table runs (id text primary key, day text not null, started real not null, ended real, state text not null,
              read integer, kept integer, refused integer, error text)""")
db.execute("create table orders (id integer primary key, day text, halalas integer, run_id text not null)")


@contextmanager
def recorded(day):
    """One line for each run, whatever happens. It is written at the start, so a run that dies leaves a trace, too."""
    run = {"id": uuid.uuid4().hex[:8], "read": 0, "kept": 0, "refused": 0}
    with db:
        db.execute("insert into runs (id, day, started, state) values (?, ?, ?, 'running')", (run["id"], day, time.time()))
    state, error = "failed", None
    try:
        yield run
        state = "done"
    except Exception as problem:
        error = f"{type(problem).__name__}: {problem}"
        raise
    finally:
        with db:
            db.execute("update runs set ended = ?, state = ?, read = ?, kept = ?, refused = ?, error = ? where id = ?",
                       (time.time(), state, run["read"], run["kept"], run["refused"], error, run["id"]))


def load(day, rows):
    with recorded(day) as run:
        run["read"] = len(rows)
        good = [(id, day, halalas, run["id"]) for id, halalas in rows if halalas is not None]
        run["refused"] = len(rows) - len(good)
        with db:
            db.executemany("insert into orders values (?, ?, ?, ?)", good)
        run["kept"] = len(good)                            # only now is it true


load("2026-06-01", [(1, 500), (2, None), (3, 700)])
try:
    load("2026-06-02", [(3, 900)])
except sqlite3.IntegrityError:
    pass
for row in db.execute("select day, state, read, kept, refused, error from runs order by started"):
    print(*row)
print(db.execute("select o.id, r.day, r.state from orders o join runs r on r.id = o.run_id where o.id = 3").fetchall(), "<- where order 3 came from")`,
      B('كتب سطر الفشل على الاتصال نفسه، ثم رفع الخطأ. تراجعت المعاملة، وتراجع معها السطر. الجدول يقول إن كل الليالي ناجحة.', 'They wrote the line of the failure on the same connection, and then raised the error. The transaction was rolled back, and the line with it. The table says that all of the nights went well.'), { run: 1 }),
    L(B('هل العدد معقول؟', 'Is the number reasonable?'),
      B('أسوأ الليالي ليست التي تفشل، بل التي **تنجح وتحمّل عُشر البيانات**. الكود أخضر، والتقرير خطأ. والعلاج فحص واحد رخيص: كم صفاً دخل، مقارنة **بالمعتاد**؟\n\nوما المعتاد؟ ليس أمس: الجمعة هادئة، والخميس مزدحم. خذ **اليوم نفسه من الأسبوع** في الأسابيع الستة الماضية. و**الوسيط** لا المتوسط: يوم تخفيضات واحد رفع متوسط الجمعة إلى 227، والوسيط بقي 93.5.\n\nوالحدود واسعة: أقل من النصف، أو أكثر من الضعف. لا تجعلها 10%: ستصلك رسالة كل يوم، وبعد أسبوع لن تقرأ أي رسالة.\n\nوثلاث حالات خاصة:\n\n- **صفر**: توقف دائماً، ولا تحتاج إلى تاريخ لتعرف ذلك.\n- **أقل من ثلاثة أسابيع**: لا تحكم بعد.\n- **مواسم**: رمضان والعيد واليوم الوطني ستطلق التنبيه، وهذا مقبول. جوابك عليه دقيقة. لا تكتب كوداً لكل موسم من البداية.\n\nوالفكرة نفسها لأرقام أخرى: نسبة المرفوض، ونسبة الفارغ في عمود مهم، والمبلغ الكلي.',
        'The worst nights are not those that fail, but those that **work and load a tenth of the data**. The code is green, and the report is wrong. The remedy is one cheap check: how many rows went in, compared with the **usual** number?\n\nAnd what is usual? Not yesterday: a Friday is quiet, and a Thursday is busy. Take **the same weekday** of the last six weeks. And take the **median**, and not the mean: a single day of discounts lifted the mean of the Fridays to 227, and the median stayed at 93.5.\n\nThe limits are wide: less than half, or more than double. Do not make them 10%: you would get a message each day, and after a week you would not read any.\n\nThree special cases:\n\n- **Zero**: always stop. You need no history to know that.\n- **Fewer than three weeks**: do not judge yet.\n- **Seasons**: Ramadan, Eid and the National Day will set off the alert, and that is fine. Your answer takes a minute. Do not begin by writing code for each season.\n\nThe same idea works for other numbers: the share of refused rows, the share of empty values in an important column, and the total amount.'),
      `from datetime import date, timedelta
from statistics import median


def usual(history, day, weeks=6):
    """The middle one of the same weekday in the last weeks. One strange Friday does not move it."""
    counts = [history[d] for n in range(1, weeks + 1) if (d := day - timedelta(weeks=n)) in history]
    return median(counts) if len(counts) >= 3 else None


def volume(history, day, count, low=0.5, high=2.0):
    normal = usual(history, day)
    if count == 0:
        return "STOP: no rows at all"
    if normal is None:
        return "ok (too young to compare)"
    if not low * normal <= count <= high * normal:
        return f"LOOK: {count} rows, and a {day:%A} usually has {normal:.0f}"
    return "ok"


history = {}
for n in range(42):                                        # six weeks: Fridays are quiet
    day = date(2026, 4, 20) + timedelta(days=n)
    history[day] = (90 if day.weekday() == 4 else 400) + n % 5
history[date(2026, 5, 22)] = 900                           # a day of discounts

friday, monday = date(2026, 6, 5), date(2026, 6, 1)
print("a Friday with 95: ", volume(history, friday, 95))
print("a Monday with 95: ", volume(history, monday, 95))
print("a Monday with 390:", volume(history, monday, 390), "|", volume(history, monday, 0))
fridays = [history[friday - timedelta(weeks=n)] for n in range(1, 7)]
print("Fridays:", fridays, "mean", round(sum(fridays) / 6), "median", median(fridays))`,
      B('قارن بأمس. كل سبت ينبّهه لأن الجمعة كانت قليلة. أوقف التنبيه يوم السبت. وفي سبت فعلي انقطع المصدر، فعرف يوم الاثنين.', 'They compared with yesterday. Each Saturday gave an alert, as the Friday had been small. They turned it off for Saturdays. Then on a Saturday the source really was cut off, and they learned it on Monday.'), { run: 1 }),
    L(B('كم عمر البيانات؟', 'How old is the data?'),
      B('الفحصان السابقان يعملان **حين يعمل الخط**. فماذا لو لم يعمل؟ الجدول معطل، أو الخادم مغلق، أو أحد أوقف السطر في `cron` «مؤقتاً». لا خطأ، ولا سطر، ولا رسالة. صمت.\n\nلذلك اسأل من **الخارج**: ما أحدث صف في الجدول الجاهز؟ وكم عمره؟ هذا يمسك كل الأسباب، حتى التي لم تخطر لك. وهو ما يهم القارئ فعلاً: لا يهمه أن الخط نجح، بل أن الأرقام جديدة.\n\nاكتب لكل جدول **وعداً**: كم يُسمح له أن يتأخر، **ومن ينتظره**. الأسعار أربع ساعات، والعملاء أسبوع. واسأل صاحب التقرير ولا تخمّن. وأحياناً تكتشف أن لا أحد ينتظر، فتلغي الجدول.\n\nواليوم 26 ساعة لا 24: ليلة تأخر فيها الخط ساعة ليست حادثاً.\n\nوبرنامج المراقبة **منفصل**، بسطر خاص في الجدول. وإن مات هو أيضاً؟ يرسل كل مرة إشارة «أنا حي» إلى خدمة خارجية، وهي تنبّهك حين تنقطع. عرفت الفكرة في الأسبوع 20.',
        'The two checks so far work **when the pipeline does**. And what if it does not? The schedule is broken, the server is off, or somebody has stopped the line in `cron` “for a while”. There is no error, no line, and no message. There is silence.\n\nSo ask from the **outside**: what is the newest row of the ready table, and how old is it? That catches all causes, even those that you never thought of. It is also what matters to the reader: they do not care that the pipeline worked, but that the numbers are new.\n\nWrite a **promise** for each table: how late it may be, **and who is waiting for it**. Four hours for the prices, and a week for the customers. Ask the owner of the report, and do not guess. Sometimes you find that nobody is waiting, and drop the table.\n\nA day is 26 hours here, and not 24: a night on which the pipeline was an hour late is no accident.\n\nThe program that watches is a **separate** one, with its own line in the schedule. And if that one dies, too? Each time it sends a sign “I am alive” to a service outside, which calls you when the sign does not come. You met this idea in week 20.'),
      `from datetime import datetime, timedelta, timezone

HOUR = timedelta(hours=1)
# table: how old it may be, and who is waiting for it
PROMISES = {"daily": (26 * HOUR, "the sales report"), "rates": (4 * HOUR, "the prices of the shop"), "customers": (8 * 24 * HOUR, "the letters")}


def freshness(newest, now):
    """newest: table -> time of its newest row. Asks the data itself, and not the pipeline."""
    late = []
    for table, (allowed, reader) in PROMISES.items():
        moment = newest.get(table)
        if moment is None:
            late.append(f"{table}: empty. Waiting: {reader}")
        elif now - moment > allowed:
            late.append(f"{table}: {(now - moment) / HOUR:.0f} hours old, {allowed / HOUR:.0f} are allowed. Waiting: {reader}")
        elif moment > now + HOUR:
            late.append(f"{table}: its newest row is from the future, {moment:%d %b %H:%M}")
    return late


now = datetime(2026, 6, 5, 6, 0, tzinfo=timezone.utc)
print(freshness({"daily": now - 5 * HOUR, "rates": now - 1 * HOUR, "customers": now - 100 * HOUR}, now))
print(*freshness({"daily": now - 53 * HOUR, "rates": now + 3 * HOUR}, now), sep="\\n")`,
      B('كان الخط يرسل «نجحت» كل ليلة. توقف الجدول، فلم تصل الرسالة. لم يلاحظ أحد غياب رسالة لا يقرؤها أحد أصلاً، حتى مر أحد عشر يوماً.', 'The pipeline sent an “all went well” each night. The schedule stopped, and so did the message. Nobody noticed that it was missing, as nobody had been reading it, and eleven days went by.'), { run: 1 }),
    L(B('تنبيه يُقرأ', 'An alert that is read'),
      B('الفحص يعمل كل ساعة، والمشكلة مستمرة منذ الليل: ثماني رسائل متطابقة. في الأسبوع الثاني كتمت القناة. وحين وقعت مشكلة حقيقية كانت مكتومة. هذا اسمه **alert fatigue**: تعب التنبيهات، وهو سبب معظم ما يفوت الناس.\n\nالعلاج جدول صغير يتذكر ما قيل:\n\n- **جديد:** رسالة واحدة.\n- **مستمر:** صمت، ثم تذكير بعد يوم.\n- **انتهى:** رسالة قصيرة، فلا يقوم أحد ليصلح ما صلح.\n- **لا شيء:** صمت.\n\nوالرسالة الجيدة فيها أربعة أشياء: **ما** الذي حدث، و**منذ متى**، و**من** ينتظر، و**ماذا أفعل الآن**. والأخير رابط أو رقم صفحة في **runbook**: صفحة قصيرة لكل مشكلة، كتبتها وأنت هادئ، لتقرأها وأنت نصف نائم.\n\nوسؤال لكل تنبيه قبل أن تضيفه: **ماذا سأفعل حين يصل؟** إن كان الجواب «لا شيء»، فهو رقم في صفحة، لا رسالة. وراجعها كل شهر: تنبيه تجاهلته ثلاث مرات تصلحه أو تحذفه.\n\nواحذر ما تضعه في الرسالة: لا أسماء عملاء ولا جوالات. قناة التنبيهات يقرؤها كثيرون، وتحفظها خدمة خارجية.',
        'The check runs each hour, and the problem has been there since the night: eight messages, all the same. In the second week you mute the channel. When a real problem came, it was muted. This is called **alert fatigue**, and it is behind most of what people miss.\n\nThe remedy is a small table that remembers what was said:\n\n- **New:** a single message.\n- **Still there:** silence, and then a reminder after a day.\n- **Over:** a short message, so that nobody gets up to repair what is working again.\n- **Nothing:** silence.\n\nA good message has four things: **what** happened, **since when**, **who** is waiting, and **what do I do now**. The last is a link, or the number of a page in the **runbook**: a short page for each problem, which you wrote while you were calm, so as to read it when you are half asleep.\n\nOne question for each alert before you add it: **what will I do when it comes?** If the answer is “nothing”, then it is a number on a page, and not a message. Go through them each month: an alert that you ignored three times is one to repair or delete.\n\nBe careful with what goes into the message: no names of customers and no phone numbers. Many people read the channel of the alerts, and an outside service keeps it.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table alerts (name text primary key, since integer not null, told integer not null)")


def tell(now, problems, remind_after=24):
    """problems: name -> text. One message for what is new, one when it is over, and a reminder after a day."""
    open_ = {name: (since, told) for name, since, told in db.execute("select name, since, told from alerts")}
    lines = []
    with db:
        for name, text in problems.items():
            if name not in open_:
                db.execute("insert into alerts values (?, ?, ?)", (name, now, now))
                lines.append(f"NEW   {text}")
            elif now - open_[name][1] >= remind_after:
                db.execute("update alerts set told = ? where name = ?", (now, name))
                lines.append(f"STILL {text} (for {now - open_[name][0]} hours)")
        for name in open_.keys() - problems.keys():
            db.execute("delete from alerts where name = ?", (name,))
            lines.append(f"OVER  {name}, after {now - open_[name][0]} hours")
    return "\\n".join(lines)


late = {"daily is late": "daily: 53 hours old. What to do: page 3"}
for hour, problems in [(0, {}), (1, late), (2, late), (3, late), (25, late), (26, {})]:
    message = tell(hour, problems)
    print(f"hour {hour:2}:", message or "(silence)")`,
      B('أرسل الخطأ كاملاً كما هو إلى قناة الفريق: 80 سطراً، وفيها رابط القاعدة بكلمة المرور. أرسل النوع وجملة واحدة، واترك الباقي في السجل.', 'They sent the whole error as it was to the channel of the team: 80 lines, and the address of the database with its password among them. Send the kind and one sentence, and leave the rest in the log.'), { run: 1 }),
    L(B('أوقف، أم حذّر؟', 'Stop, or warn?'),
      B('وجدت مشكلة قبل أن يظهر الجديد. ليست كل مشكلة تستحق أن توقف التقرير:\n\n- **أوقف** (stop) حين يكون الرقم الظاهر **كذباً**: طلب مكرر، ومبلغ سالب، ومجموع لا يطابق. تقرير أمس الصحيح أفضل.\n- **حذّر** (warn) حين ينقص شيء ويبقى الرقم صحيحاً: طلبان بلا اسم عميل، ومدينة جديدة لا نعرفها بعد.\n\nوكل فحص **سؤال SQL يعيد الصفوف السيئة**. فراغ يعني نجاحاً. وفائدة هذا الشكل أن الرسالة تحمل أمثلة: `such as [(2, 2)]`، فتبدأ البحث من صف حقيقي، لا من كلمة «فشل».\n\nوعدد مسموح لكل فحص: خمس مدن مجهولة ليست خبراً، وخمسمئة خبر.\n\n**ومتى تفحص؟** بعد البناء وقبل الظهور: بين بناء الجدول الجديد وتبديله، كما فعلت في اليوم الثالث. فحص بعد الظهور يخبرك أن المدير رأى الخطأ.\n\nوفي الأسبوع القادم تكتب هذه الفحوص بمكتبة، وتتعمق في جودة البيانات نفسها.',
        'You found a problem before the new rows are shown. Not every problem is worth stopping the report:\n\n- **Stop** when the number that people would see is **a lie**: an order that is there twice, an amount below zero, a total that does not match. The right report of yesterday is better.\n- **Warn** when something is missing and the number is still right: two orders without the name of a customer, or a new city that we do not know yet.\n\nEach check is **a question in SQL that returns the bad rows**. Nothing means that it passed. The use of this form is that the message carries examples: `such as [(2, 2)]`. So your search begins at a real row, and not at the word “failed”.\n\nEach check has a number that is allowed: five unknown cities are no news, and five hundred are.\n\n**When do you check?** After building and before showing: between the building of the new table and the changing over, as you did on day three. A check after that tells you that the manager has already seen the mistake.\n\nNext week you write such checks with a library, and go deeper into the quality of the data itself.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
    create table orders (id integer, day text, customer integer, city text, halalas integer);
    insert into orders values (1, '06-01', 10, 'Riyadh', 5000), (2, '06-01', null, 'Abha', 3000), (2, '06-01', 20, 'Abha', 3000), (3, '06-01', 30, 'Atlantis', -5);""")

# name, stop or warn, a question that gives the bad rows, how many are allowed
CHECKS = [
    ("an order is there twice", "stop", "select id, count(*) from orders group by id having count(*) > 1", 0),
    ("an amount below zero", "stop", "select id, halalas from orders where halalas < 0", 0),
    ("no customer", "warn", "select id, day from orders where customer is null", 0),
    ("a city that we do not know", "warn", "select id, city from orders where city not in ('Riyadh', 'Abha', 'Jeddah')", 5),
]


def check():
    stop = False
    for name, level, question, allowed in CHECKS:
        bad = db.execute(question).fetchall()
        if len(bad) > allowed:
            stop = stop or level == "stop"
            print(f"{level.upper()}: {name}: {len(bad)}, such as {bad[:3]}")
    return not stop


if check():
    print("show the new numbers")
else:
    print("keep the numbers of yesterday, and call somebody")`,
      B('جعل كل الفحوص توقف. مدينة جديدة كُتبت بخطأ إملائي أوقفت تقرير المبيعات ثلاثة أيام. فألغى الفحوص كلها، وفي الشهر التالي مر التكرار.', 'They let all of the checks stop the report. A new city with a spelling mistake held up the sales report for three days. So they took all of the checks out, and in the next month the repeats went through.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول ارفع `KeyboardInterrupt` داخل `with recorded(...)`.', 'In the first example, raise a `KeyboardInterrupt` inside a `with recorded(...)`.', 'الحالة `failed`، والخطأ فارغ: `except Exception` لم تمسكه، و`finally` كتبت السطر. «كود جاهز» يمسك `BaseException` ليكتب السبب ثم يرفعه.', 'The state is `failed`, and the error is empty: the `except Exception` did not catch it, and the `finally` wrote the line. The ready code catches a `BaseException`, writes the cause, and raises it again.'),
    P('في المثال الثاني غيّر `median` إلى `mean` (من `statistics` أيضاً).', 'In the second example, change the `median` to a `mean` (also from `statistics`).', 'الجمعة بـ 95 صفاً تصير `LOOK`، لأن المعتاد صار 227. يوم واحد غريب أفسد الحكم ستة أسابيع.', 'The Friday with 95 rows becomes a `LOOK`, as the usual number is now 227. One strange day has spoiled the judgement for six weeks.'),
    P('أضف إلى المثال الثاني فحصاً لنسبة المرفوض: أكثر من ضعف المعتاد.', 'Add a check for the share of refused rows to the second example: more than double the usual one.', 'النسبة، لا العدد: 40 مرفوضاً يوم الجمعة ليست كأربعين يوم الخميس.', 'The share, and not the number: 40 refused rows on a Friday are not like 40 on a Thursday.'),
    P('شغّل المثال الرابع مع مشكلتين، تنتهي إحداهما قبل الأخرى.', 'Run the fourth example with two problems, one of which ends before the other.', 'رسالة لكل حدث، ولا رسالة تكرر ما قيل.', 'One message for each event, and none that repeats what was said.'),
    P('أضف إلى المثال الخامس فحص «العدد أقل من نصف المعتاد»، واختر: يوقف أم يحذّر؟', 'Add the check “fewer than half of the usual rows” to the fifth example, and choose: does it stop, or warn?', 'لا جواب واحد. إن كان التقرير لقرار اليوم فأوقف. وإن كان الناقص يصل بعد ساعة فحذّر. اكتب السبب بجوار الفحص.', 'There is no single answer. If the report is for a decision of today, stop. If the rest comes in an hour, warn. Write the reason beside the check.'),
    P('اكتب أول صفحة من runbook لخط تعرفه: «البيانات متأخرة».', 'Write the first page of a runbook for a pipeline that you know: “the data is late”.', 'خمسة أسطر: أين أنظر أولاً، وأي أمر أشغّل، ومن أخبر، ومتى أتوقف وأتصل بأحد.', 'Five lines: where I look first, which command I run, whom I tell, and when I stop and call somebody.')
  ],
  drills: [
    D(B('اكتب مدير السياق `recorded(runs, day)`: يضيف إلى القائمة `runs` قاموساً `{"day", "state": "running", "kept": 0, "error": None}` ويعطيه. في النهاية الحالة `"done"`، أو `"failed"` ومعها `"نوع الخطأ: نصه"` لأي خطأ حتى `KeyboardInterrupt`. والخطأ يخرج إلى من نادى.', 'Write the context manager `recorded(runs, day)`: it adds a dictionary `{"day", "state": "running", "kept": 0, "error": None}` to the list `runs`, and gives it. At the end the state is `"done"`, or `"failed"` with a `"kind of error: its text"`, for any error, even a `KeyboardInterrupt`. The error goes out to the caller.'),
      `from contextlib import contextmanager

@contextmanager
def recorded(runs, day):
    run = {"day": day, "state": "running", "kept": 0, "error": None}
    yield run
    run["state"] = "done"
    runs.append(run)`,
      { test: `runs = []
with recorded(runs, "06-01") as run:
    assert runs == [{"day": "06-01", "state": "running", "kept": 0, "error": None}], ("the line has to be there from the start", runs)
    run["kept"] = 5
assert runs == [{"day": "06-01", "state": "done", "kept": 5, "error": None}], runs
for error, text in ((ValueError("no city"), "ValueError: no city"), (KeyboardInterrupt(), "KeyboardInterrupt: ")):
    try:
        with recorded(runs, "06-02"):
            raise error
    except BaseException as got:
        assert got is error, got
    else:
        raise AssertionError("the caller has to hear of it")
    assert runs[-1]["state"] == "failed" and runs[-1]["error"].strip() == text.strip(), runs[-1]
assert len(runs) == 3` },
      [B('أضف إلى القائمة قبل `yield`، وضع `yield` داخل `try`.', 'Add to the list before the `yield`, and put the `yield` inside a `try`.'), B('`except BaseException as error:` ثم `raise` وحدها، و`else` للنجاح.', '`except BaseException as error:` and then a bare `raise`, with an `else` for the success.')],
      `from contextlib import contextmanager

@contextmanager
def recorded(runs, day):
    run = {"day": day, "state": "running", "kept": 0, "error": None}
    runs.append(run)
    try:
        yield run
    except BaseException as error:
        run["state"], run["error"] = "failed", f"{type(error).__name__}: {error}"
        raise
    else:
        run["state"] = "done"`),
    D(B('اكتب `judge(history, day, count)`: ‏`history` قاموس `تاريخ: عدد`. المعتاد وسيط اليوم نفسه من الأسبوع في الأسابيع الستة قبل `day`. أعد `"stop"` للصفر، و`"young"` إن كان عندك أقل من 3 أسابيع، و`"low"` لأقل من نصف المعتاد، و`"high"` لأكثر من ضعفه، وإلا `"ok"`.', 'Write `judge(history, day, count)`: `history` is a dictionary `date: number`. The usual number is the median of the same weekday in the six weeks before `day`. Return `"stop"` for a zero, `"young"` if you have fewer than 3 weeks, `"low"` for less than half of the usual, `"high"` for more than double, and else `"ok"`.'),
      `from datetime import date, timedelta

def judge(history, day, count):
    usual = sum(history.values()) / len(history)
    return "low" if count < usual / 2 else "high" if count > usual * 2 else "ok"`,
      { test: `start = date(2026, 3, 2)
history = {start + timedelta(days=n): (100 if (start + timedelta(days=n)).weekday() == 4 else 400) for n in range(91)}
history[date(2026, 5, 22)] = 5000
friday, monday = date(2026, 6, 5), date(2026, 6, 1)
for day, count, want in ((friday, 95, "ok"), (monday, 95, "low"), (monday, 200, "ok"), (monday, 199, "low"), (friday, 200, "ok"), (friday, 201, "high"), (monday, 0, "stop")):
    assert judge(history, day, count) == want, (day, count, judge(history, day, count))
old = {monday - timedelta(weeks=n): 1000 for n in range(7, 20)}
assert judge(old, monday, 5) == "young", "seven weeks ago is too long ago"
assert judge(old | {monday - timedelta(weeks=n): 10 for n in (1, 3, 6)}, monday, 15) == "ok", "three of the six weeks are enough"
assert judge({}, monday, 0) == "stop" and judge({}, monday, 3) == "young"
assert judge(history | {monday: 1}, monday, 390) == "ok", "the day itself does not count"` },
      [B('`[history[d] for n in range(1, 7) if (d := day - timedelta(weeks=n)) in history]`.', '`[history[d] for n in range(1, 7) if (d := day - timedelta(weeks=n)) in history]`.'), B('افحص الصفر أولاً، قبل أن تسأل عن التاريخ.', 'Check for the zero first, before you ask about the history.')],
      `from datetime import date, timedelta
from statistics import median

def judge(history, day, count):
    if count == 0:
        return "stop"
    counts = [history[d] for n in range(1, 7) if (d := day - timedelta(weeks=n)) in history]
    if len(counts) < 3:
        return "young"
    usual = median(counts)
    return "low" if count < usual / 2 else "high" if count > usual * 2 else "ok"`),
    D(B('اكتب `late(newest, promises, now)`: ‏`newest` قاموس `جدول: datetime` أو `None`، و`promises` قاموس `جدول: ساعات مسموحة`. أعد أسماء الجداول المتأخرة، الأكثر تجاوزاً لوعده أولاً. والفارغ أو غير الموجود قبل الجميع (أبجدياً). والحد نفسه ليس تأخراً. والأوقات بمناطق مختلفة.', 'Write `late(newest, promises, now)`: `newest` is a dictionary `table: datetime`, or `None`, and `promises` is `table: hours allowed`. Return the names of the tables that are late, first the one that is furthest beyond its promise. One that is empty or not there comes before all others (in the order of the alphabet). Exactly at the limit is not late. The times are in different zones.'),
      `def late(newest, promises, now):
    return [name for name, moment in newest.items() if (now - moment).seconds / 3600 > promises[name]]`,
      { test: `from datetime import datetime, timedelta, timezone
now = datetime(2026, 6, 5, 6, tzinfo=timezone.utc)
riyadh = timezone(timedelta(hours=3))
def ago(h, zone=timezone.utc): return (now - timedelta(hours=h)).astimezone(zone)
promises = {"daily": 26, "rates": 4, "customers": 192, "stock": 2, "zero": 1}
newest = {"daily": ago(53), "rates": ago(4), "customers": ago(300), "stock": ago(10, riyadh), "zero": None, "old_table": ago(9999)}
assert late(newest, promises, now) == ["zero", "customers", "daily", "stock"], late(newest, promises, now)
assert late({"daily": ago(25, riyadh)}, {"daily": 26}, now) == []
assert late({}, {"b": 1, "a": 1}, now) == ["a", "b"], "a table that is not there is late, too"` },
      [B('مر على `promises`، لا على `newest`: ما لا وجود له يجب أن يظهر.', 'Go through the `promises`, and not through `newest`: what is not there has to show up.'), B('`total_seconds()` لا `seconds`، فالثانية تنسى الأيام.', '`total_seconds()`, and not `seconds`, which forgets the days.')],
      `def late(newest, promises, now):
    empty, over = [], []
    for name, allowed in promises.items():
        moment = newest.get(name)
        if moment is None:
            empty.append(name)
            continue
        beyond = (now - moment).total_seconds() / 3600 - allowed
        if beyond > 0:
            over.append((beyond, name))
    return sorted(empty) + [name for _, name in sorted(over, reverse=True)]`),
    D(B('اكتب `tell(memory, now, problems, remind=24)`: ‏`memory` قاموس تحتفظ به أنت (يبدأ فارغاً)، و`now` ساعة رقماً، و`problems` مجموعة أسماء. أعد قائمة `(النوع، الاسم)` مرتبة: `"new"` أول مرة، و`"still"` كل `remind` ساعة منذ آخر رسالة، و`"over"` حين تختفي. وإن عادت بعد انتهائها فهي `"new"`.', 'Write `tell(memory, now, problems, remind=24)`: `memory` is a dictionary that you keep things in (it begins empty), `now` is an hour as a number, and `problems` is a set of names. Return a sorted list of `(kind, name)`: `"new"` the first time, `"still"` each `remind` hours since the last message, and `"over"` when it is gone. One that comes back after it was over is `"new"`.'),
      `def tell(memory, now, problems, remind=24):
    return sorted(("new", name) for name in problems)`,
      { test: `m = {}
steps = [(0, set(), []), (1, {"late"}, [("new", "late")]), (2, {"late"}, []), (3, {"late", "low"}, [("new", "low")]), (24, {"late", "low"}, []),
         (25, {"late", "low"}, [("still", "late")]), (27, {"late"}, [("over", "low")]), (48, {"late"}, []), (49, {"late"}, [("still", "late")]),
         (50, {"low"}, [("new", "low"), ("over", "late")]), (51, {"low", "late"}, [("new", "late")]), (52, set(), [("over", "late"), ("over", "low")]), (53, set(), [])]
for now, problems, want in steps:
    got = tell(m, now, problems)
    assert got == want, (now, problems, got, want)
assert tell(m, 60, {"x"}, remind=2) == [("new", "x")] and tell(m, 62, {"x"}, remind=2) == [("still", "x")]` },
      [B('احفظ `memory[name] = now` عند كل رسالة، واحذف الاسم عند انتهائه.', 'Keep a `memory[name] = now` with each message, and take the name out when it is over.'), B('لا تحذف من القاموس وأنت تمر عليه: `memory.keys() - problems` مجموعة جديدة.', 'Do not take things out of a dictionary while you go through it: `memory.keys() - problems` is a new set.')],
      `def tell(memory, now, problems, remind=24):
    lines = []
    for name in problems:
        if name not in memory:
            lines.append(("new", name))
            memory[name] = now
        elif now - memory[name] >= remind:
            lines.append(("still", name))
            memory[name] = now
    for name in memory.keys() - problems:
        lines.append(("over", name))
        del memory[name]
    return sorted(lines)`),
    D(B('اكتب `check(db, checks)`: ‏`checks` قائمة `(اسم، "stop" أو "warn"، سؤال SQL يعيد الصفوف السيئة، المسموح)`. أعد `(هل نُظهر الجديد؟، رسائل)`. الرسالة: `"STOP name: 7 such as (1, \'x\')"` بأول صف، والموقفة قبل المحذرة. وسؤال فيه خطأ SQL يُعد موقفاً، ورسالته `"STOP name: the check is broken"`، والباقي يكمل.', 'Write `check(db, checks)`: `checks` is a list of `(name, "stop" or "warn", a question in SQL that returns the bad rows, how many are allowed)`. Return `(do we show the new rows?, messages)`. A message is `"STOP name: 7 such as (1, \'x\')"`, with the first row, and those that stop come before those that warn. A question with an SQL error stops, too, with the message `"STOP name: the check is broken"`, and the others go on.'),
      `def check(db, checks):
    messages = []
    for name, level, question, allowed in checks:
        rows = db.execute(question).fetchall()
        if rows:
            messages.append(f"{level.upper()} {name}: {len(rows)}")
    return not messages, messages`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("create table o (id integer, city text, halalas integer)")
db.executemany("insert into o values (?, ?, ?)", [(1, "Abha", 5), (2, None, 5), (3, None, 5), (4, "x", -1)])
city = ("no city", "warn", "select id from o where city is null order by id", 0)
low = ("below zero", "stop", "select id, city from o where halalas < 0", 0)
assert check(db, [city, low]) == (False, ["STOP below zero: 1 such as (4, 'x')", "WARN no city: 2 such as (2,)"]), check(db, [city, low])
assert check(db, [city]) == (True, ["WARN no city: 2 such as (2,)"]), "a warning does not hold anything up"
assert check(db, [city[:3] + (2,), low[:3] + (1,)]) == (True, []), "as many as are allowed is fine"
got = check(db, [("typo", "warn", "select id from oo", 0), low])
assert got == (False, ["STOP typo: the check is broken", "STOP below zero: 1 such as (4, 'x')"]), ("a check that cannot run has proved nothing", got)
assert check(db, []) == (True, [])` },
      [B('قائمتان: `stop` و`warn`. والنتيجة `not stop, stop + warn`.', 'Two lists, `stop` and `warn`. The result is `not stop, stop + warn`.'), B('`except sqlite3.Error` حول السؤال وحده.', 'An `except sqlite3.Error` around the question alone.')],
      `import sqlite3

def check(db, checks):
    found = {"stop": [], "warn": []}
    for name, level, question, allowed in checks:
        try:
            rows = db.execute(question).fetchall()
        except sqlite3.Error:
            found["stop"].append(f"STOP {name}: the check is broken")
            continue
        if len(rows) > allowed:
            found[level].append(f"{level.upper()} {name}: {len(rows)} such as {rows[0]}")
    return not found["stop"], found["stop"] + found["warn"]`)
  ],
  code: [
    C(B('`runs.py`: سطر لكل تشغيل، ورقمه في كل صف', '`runs.py`: a line for each run, and its id in each row'), `"""runs.py: one line in PostgreSQL for each run. Put its id into every row that the run writes."""
import socket
import uuid
from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import dataclass, field
from datetime import date

import psycopg

SETUP = """
    create table if not exists runs (
        id uuid primary key, pipeline text not null, day date not null, version text not null, host text not null,
        started timestamptz not null default now(), ended timestamptz,
        state text not null default 'running' check (state in ('running', 'done', 'failed', 'lost')),
        rows_read int not null default 0, rows_kept int not null default 0, rows_refused int not null default 0, error text)"""


@dataclass
class Run:
    id: uuid.UUID = field(default_factory=uuid.uuid4)
    read: int = 0
    kept: int = 0
    refused: int = 0


@contextmanager
def recorded(url: str, pipeline: str, day: date, version: str) -> Iterator[Run]:
    """version: the number of the commit, so that you know which rules made these rows."""
    run = Run()
    with psycopg.connect(url, autocommit=True) as conn:                    # its own connection: a rollback of the work does not reach it
        conn.execute("insert into runs (id, pipeline, day, version, host) values (%s, %s, %s, %s, %s)",
                     (run.id, pipeline, day, version, socket.gethostname()))
    state, error = "failed", None
    try:
        yield run
        state = "done"
    except BaseException as problem:                                       # Ctrl+C, too
        error = f"{type(problem).__name__}: {problem}"[:1000]
        raise
    finally:
        with psycopg.connect(url, autocommit=True) as conn:                # a new one: the first may be hours old
            conn.execute("update runs set ended = now(), state = %s, rows_read = %s, rows_kept = %s, rows_refused = %s, error = %s where id = %s",
                         (state, run.read, run.kept, run.refused, error, run.id))`, { show: 1 }),
    C(B('`watch.py`: يسأل من الخارج، ويرسل الجديد فقط', '`watch.py`: asks from outside, and sends only what is new'), `"""watch.py: looks at the results from outside. Give it a line of its own in the schedule, a while after the pipeline should be ready."""
import os
import sys

import httpx
import psycopg

SETUP = "create table if not exists alerts (name text primary key, since timestamptz not null default now(), told timestamptz not null default now())"

QUESTIONS = {                                                              # each gives one row for each problem: (name, text)
    "late": """
        select 'late: ' || pipeline, format('%s: the last good day is %s. See runbook, page 1', pipeline, max(day) filter (where state = 'done'))
        from runs group by pipeline
        having coalesce(max(day) filter (where state = 'done'), '-infinity') < (now() at time zone 'Asia/Riyadh')::date - 1""",
    "stuck": """
        select 'stuck: ' || id, format('%s of %s has been running since %s', pipeline, day, to_char(started at time zone 'Asia/Riyadh', 'DD Mon HH24:MI'))
        from runs where state = 'running' and started < now() - interval '3 hours'""",
    "volume": """
        with good as (select distinct on (pipeline, day) pipeline, day, rows_kept from runs where state = 'done' order by pipeline, day, started desc),
             last as (select distinct on (pipeline) * from good order by pipeline, day desc)
        select 'volume: ' || l.pipeline, format('%s: %s rows on %s, and the usual number for this weekday is %s', l.pipeline, l.rows_kept, l.day, u.usual)
        from last l cross join lateral (
            select percentile_cont(0.5) within group (order by g.rows_kept) as usual, count(*) as weeks from good g
            where g.pipeline = l.pipeline and g.day in (select l.day - 7 * n from generate_series(1, 6) n)) u
        where u.weeks >= 3 and not l.rows_kept between u.usual * 0.5 and u.usual * 2""",
}


def news(conn: psycopg.Connection) -> list[str]:
    """What is new, what is still there after a day, and what is over. Nothing new gives an empty list."""
    problems = dict(row for question in QUESTIONS.values() for row in conn.execute(question).fetchall())
    names = list(problems)
    over = conn.execute("delete from alerts where not name = any(%s) returning name", (names,)).fetchall()
    fresh = conn.execute("insert into alerts (name) select unnest(%s::text[]) on conflict do nothing returning name", (names,)).fetchall()
    still = conn.execute("update alerts set told = now() where told < now() - interval '24 hours' returning name").fetchall()
    return ([f"NEW: {problems[n]}" for (n,) in fresh] + [f"STILL: {problems[n]}" for (n,) in still] + [f"OVER: {n}" for (n,) in over])


def main() -> int:
    with psycopg.connect(os.environ["DATABASE_URL"]) as conn:              # one transaction: if the message does not go out, nothing is noted
        conn.execute(SETUP)
        if lines := news(conn):
            httpx.post(os.environ["ALERT_URL"], json={"text": "\\n".join(lines)}, timeout=20).raise_for_status()
    if url := os.environ.get("HEARTBEAT_URL"):                             # a service that calls you when this sign does not come
        httpx.get(url, timeout=20).raise_for_status()
    return 0


if __name__ == "__main__":
    sys.exit(main())`, { show: 1 })
  ],
  words: [
    W('stale data', 'بيانات قديمة لم تتجدد في وقتها', 'data that is old, because it was not renewed in time', 'The report was built on stale data.'),
    W('data lineage', 'نسب البيانات: من أين جاء كل رقم', 'where each number came from', 'The run_id gives us the data lineage.'),
    W('to mute', 'يكتم التنبيهات فلا تظهر', 'to turn off the messages of a channel', 'He muted the channel after forty messages.'),
    W('stuck', 'عالق: بدأ ولم ينته', 'begun, and not coming to an end', 'The run has been stuck since midnight.'),
    W('false alarm', 'إنذار بلا مشكلة حقيقية', 'an alert without a real problem', 'Three false alarms in a week are too many.'),
    W('reminder', 'تذكير', 'a message about something that was said before', 'The reminder comes after a day.')
  ],
  read: [
    R('Google SRE Book: Monitoring Distributed Systems', 'https://sre.google/sre-book/monitoring-distributed-systems/', 'اقرأ «Symptoms Versus Causes» وما كتبوه عن التنبيهات التي توقظ إنساناً.', 'Read “Symptoms Versus Causes”, and what they write about alerts that wake a person.'),
    R('dbt: Source freshness', 'https://docs.getdbt.com/docs/deploy/source-freshness', 'فكرة عمر البيانات في أداة مشهورة: حد يحذّر، وحد يوقف.', 'The idea of the age of the data in a well-known tool: one limit that warns, and one that stops.')
  ],
  challenge: B('خذ خط أمس وأضف إليه جدول التشغيل، ثم اكسره بخمس طرق: أوقف الجدول، واقطع الشبكة، واجعل المصدر يعطي عُشر الصفوف، وكرر طلباً، واقتل البرنامج في منتصفه. لكل واحدة: ما الذي أخبرك؟ وبعد كم؟ إن لم يخبرك شيء، فهذا هو الفحص الناقص.',
    'Take the pipeline of yesterday, and add the table of runs. Then break it in five ways: stop the schedule, cut off the network, let the source give a tenth of the rows, repeat an order, and kill the program in the middle. For each: what told you, and how long did it take? If nothing did, that is the check you are missing.'),
  quiz: [
    Q(B('متى يُكتب سطر التشغيل أول مرة؟', 'When is the line of a run first written?'), [B('قبل أن يبدأ العمل', 'Before the work begins'), B('بعد أن ينتهي العمل', 'After the work has ended'), B('حين يقع خطأ فقط', 'Only when there is an error'), B('في معاملة العمل نفسها', 'In the transaction of the work')], B('فمن يمت في المنتصف يترك running وراءه. وفي معاملة العمل يتراجع السطر معها.', 'So one that dies in the middle leaves a running behind. In the transaction of the work, the line would be rolled back with it.')),
    Q(B('بماذا تقارن عدد صفوف يوم الجمعة؟', 'What do you compare the number of rows of a Friday with?'), [B('وسيط الجُمع الستة الماضية', 'The median of the last six Fridays'), B('عدد الخميس الذي قبله', 'The number of the Thursday before'), B('متوسط الشهر الماضي كله', 'The mean of all of last month'), B('رقم ثابت مثل 100', 'A fixed number, such as 100')], B('اليوم نفسه لأن الأيام تختلف، والوسيط لأن يوماً غريباً واحداً لا يحركه.', 'The same weekday because the days differ, and the median because one strange day does not move it.')),
    Q(B('أوقف أحد سطر الخط في `cron`. أي فحص يكشف ذلك؟', 'Somebody has stopped the line of the pipeline in `cron`. Which check finds out?'), [B('عمر أحدث صف، من برنامج آخر', 'The age of the newest row, from another program'), B('عدد الصفوف في نهاية الخط', 'The number of rows, at the end of the pipeline'), B('رسالة الخطأ من الخط نفسه', 'The message of the error, from the pipeline itself'), B('فحص التكرار قبل إظهار الجديد', 'The check for repeats, before the new rows are shown')], B('ما في داخل الخط لا يعمل إن لم يعمل الخط. اسأل من الخارج.', 'What is inside the pipeline does not run if the pipeline does not. Ask from outside.')),
    Q(B('المشكلة نفسها مستمرة منذ خمس ساعات، والفحص كل ساعة. كم رسالة؟', 'The same problem has been there for five hours, and the check runs each hour. How many messages?'), [B('واحدة، ثم تذكير بعد يوم', 'One, and a reminder after a day'), B('خمس، ليعرف الجميع أنها مستمرة', 'Five, so that all know it goes on'), B('لا شيء حتى تنتهي', 'None until it is over'), B('واحدة لكل عضو كل ساعة', 'One for each person, each hour')], B('الخامسة لا تضيف خبراً، وتعلّم الناس ألا يقرؤوا.', 'The fifth brings no news, and teaches people not to read.')),
    Q(B('أي مشكلة توقف إظهار التقرير؟', 'Which problem holds up the report?'), [B('طلبات محسوبة مرتين', 'Orders that count twice'), B('طلبان بلا اسم عميل', 'Two orders without a customer'), B('مدينة جديدة لا نعرفها', 'A new city that we do not know'), B('الخط أبطأ من أمس بدقيقة', 'A pipeline that is a minute slower')], B('هنا يصير المجموع كذباً. في الباقي ينقص تفصيل، والمجموع صحيح.', 'Here the total becomes a lie. In the others a detail is missing, and the total is right.')),
    Q(B('لماذا يعيد الفحص الصفوف السيئة، لا `true` أو `false`؟', 'Why does a check return the bad rows, and not `true` or `false`?'), [B('لتبدأ البحث من مثال حقيقي', 'You begin the search at a real example'), B('لأن SQL لا يعرف `true`', 'SQL does not know a `true`'), B('ليُصلحها الفحص بنفسه', 'So that the check can repair them'), B('لأن ذلك أسرع كثيراً', 'It is a lot faster')], B('«فشل الفحص» تبدأ منها من الصفر. أما «الطلب 2 مرتين» فنصف الحل.', 'With “the check failed” you begin from nothing. “Order 2 is there twice” is half of the solution.')),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom statistics import median\nprint(median([90, 95, 900]))\n```', 'What does this print?\n\n```\nfrom statistics import median\nprint(median([90, 95, 900]))\n```'), ['95'], B('الأوسط بعد الترتيب. والمتوسط هنا أكثر من 361.', 'It is the middle one, once they are in order. The mean here is more than 361.'), null, 'from statistics import median\nprint(median([90, 95, 900]))'),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom datetime import timedelta\nprint(timedelta(days=2, hours=5).seconds // 3600)\n```', 'What does this print?\n\n```\nfrom datetime import timedelta\nprint(timedelta(days=2, hours=5).seconds // 3600)\n```'), ['5'], B('الحقل seconds ينسى اليومين. استعمل total_seconds()، وإلا فاتك تأخر يومين.', 'The field seconds forgets the two days. Use total_seconds(), or you miss a delay of two days.'), null, 'from datetime import timedelta\nprint(timedelta(days=2, hours=5).seconds // 3600)'),
    O(B('رتّب ليلة خط يُراقب.', 'Put in order the night of a pipeline that is watched.'), [B('أكتب سطر running', 'Write the line running'), B('أبني الجدول الجديد', 'Build the new table'), B('أفحصه قبل أن يظهر', 'Check it before it is shown'), B('أُظهره وأكتب done', 'Show it, and write done')], B('وبعد ساعة يسأل برنامج آخر: كم عمر أحدث صف؟', 'An hour later another program asks: how old is the newest row?'))
  ]
};
