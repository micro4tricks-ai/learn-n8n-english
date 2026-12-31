// Python week 31, day 3 — transforming: small rules with a table of examples, refused rows that are kept with a reason, a join that must not change the totals, the history of a value, building a ready table beside the old one.
// Checked 2026-12-31 with Python 3.14.10 here and 3.14.2 in the page; the two ready files with psycopg 3.3.11 on PostgreSQL 16.15.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حوّل البيانات دون أن تغيّر الحقيقة', 'Transform the data without changing the truth'),
  goal: B('تحوّل الخام إلى جداول جاهزة، وتعرف مصير كل صف: دخل، أو رُفض ومعه سببه. والمجموع قبل العمل يساوي المجموع بعده.',
    'You turn raw data into ready tables and know what became of each row: it went in, or it was refused with a reason. The total before the work is the same as the total after it.'),
  learn: [
    L(B('قاعدة، ودالة، وجدول أمثلة', 'A rule, a function, and a table of examples'),
      B('كل قاعدة عمل **دالة صغيرة** لا تلمس شبكة ولا قاعدة بيانات: قيمة تدخل، وقيمة تخرج. فتختبرها في لحظة، ومئة مرة.\n\nوبجوارها **جدول أمثلة**: ما يدخل، وما يجب أن يخرج. هذا الجدول ليس اختباراً فقط، بل **اتفاق**. ضعه أمام المحاسب واسأله: «هل هذا صحيح؟» سيقرأه، ولن يقرأ الكود. واكتب من قرر ومتى، كما في `group`.\n\nاختر الأمثلة من **الحدود**:\n\n- قبل الحد مباشرة، وعليه: `99.99` و`100.00`.\n- الفارغ، والصفر، والسالب.\n- ما رأيته فعلاً في البيانات الخام: `"1,250.50 SAR"`.\n\nوكن **صارماً**: القيمة إما مفهومة تماماً وإما `ValueError`. الدالة التي تعيد `0` لما لا تفهمه تكذب: صفر ريال ليس «لا أعرف».\n\nوآخر سطر في المثال: `int(0.29 * 100)` يعطي 28. هللة ضاعت في كل صف، ولا خطأ. لذلك `Decimal`، أو `round` على الأقل.',
        'Each rule of the business is a **small function** that touches no network and no database: a value goes in, and a value comes out. So you can test it in a moment, a hundred times.\n\nBeside it is a **table of examples**: what goes in, and what has to come out. This table is more than a test: it is an **agreement**. Put it in front of the accountant and ask: “is this right?” They will read it, and they would not read the code. Write down who decided it, and when, as in `group`.\n\nTake the examples from the **edges**:\n\n- Just before the limit, and on it: `99.99` and `100.00`.\n- Empty, zero, and negative.\n- What you have really seen in the raw data: `"1,250.50 SAR"`.\n\nAnd be **strict**: a value is either fully understood, or it is a `ValueError`. A function that returns `0` for what it does not understand is lying: zero riyals does not mean “I do not know”.\n\nThe last line of the example: `int(0.29 * 100)` gives 28. A halala is lost in each row, without an error. That is why you use `Decimal`, or at least `round`.'),
      `from decimal import Decimal, InvalidOperation


def halalas(text: str) -> int:
    """'1,250.50 SAR' -> 125050. A text that is no amount is a ValueError."""
    number = text.upper().replace("SAR", "").replace(",", "").strip()
    try:
        amount = Decimal(number)
    except InvalidOperation:
        raise ValueError(f"not an amount: {text!r}") from None
    if not amount.is_finite() or amount < 0 or amount != round(amount, 2):
        raise ValueError(f"not an amount: {text!r}")
    return int(amount * 100)


def group(total: int) -> str:
    """The accountant, 3 June: small is under 100 riyals, large is from 1,000."""
    return "small" if total < 100_00 else "large" if total >= 1000_00 else "medium"


AMOUNTS = [("99.50", 9950), ("1,250.50 SAR", 125050), (" 7 ", 700), ("0", 0), ("0.29", 29)]
REFUSED = ["", "free", "-5", "1.999", "nan"]
GROUPS = [(0, "small"), (99_99, "small"), (100_00, "medium"), (999_99, "medium"), (1000_00, "large")]

for text, expected in AMOUNTS:
    assert halalas(text) == expected, (text, halalas(text))
for text in REFUSED:
    try:
        assert not halalas(text), text
        raise AssertionError(f"{text!r} should be refused")
    except ValueError as error:
        print(error)
for total, expected in GROUPS:
    assert group(total) == expected, (total, group(total))
print(len(AMOUNTS) + len(REFUSED) + len(GROUPS), "examples hold")
print("the easy way: int(0.29 * 100) =", int(0.29 * 100))`,
      B('كتب القاعدة داخل حلقة تقرأ من القاعدة وتكتب فيها. ليجرب حالة واحدة احتاج إلى قاعدة وبيانات وثلاث دقائق. فلم يجرب.', 'They wrote the rule inside a loop that reads from the database and writes to it. To try a single case they needed a database, data, and three minutes. So they did not try.'), { run: 1 }),
    L(B('المرفوض لا يُرمى', 'What is refused is not thrown away'),
      B('صف لا تفهمه. عندك ثلاثة خيارات، اثنان سيئان:\n\n- توقف كل شيء: صف واحد من عشرة آلاف أوقف تقرير الصباح.\n- تجاهله: `except: continue`. ضاع بيع، ولا يعلم أحد.\n- **اعزله** (quarantine): في جدول `refused`، كما وصل، ومعه السبب. والباقي يكمل.\n\nثم ثلاث عادات تجعل العزل نافعاً:\n\n1. **العدد يتساوى:** قُرئ = دخل + رُفض. سطر `assert` واحد.\n2. **حد:** صفان مرفوضان من سبعة نقبلهما هنا. ثمانية من ثمانية تعني أن **الشكل تغيّر**: توقف، ولا تمسح اليوم السابق. وفي العمل الحقيقي اجعل الحد أصغر كثيراً، 1% مثلاً.\n3. **أعد المحاولة من الخام:** أصلحت القاعدة؟ اقرأ اليوم الخام ثانية. دخل ما كان مرفوضاً، ومُحي سجل رفضه.\n\nوتجميع الأسباب (`group by reason`) هو أول ما تنظر إليه في الصباح: سبب واحد جديد بعدد كبير يخبرك بما تغيّر عند المصدر.\n\nولأنك تحفظ الصف الخام، تذكّر من الأسبوع 28: البيانات الشخصية فيه تحتاج إلى صلاحية ومدة، مثل غيرها.',
        'Here is a row that you do not understand. You have three choices, and two of them are bad:\n\n- Stop everything: one row of ten thousand has stopped the report of the morning.\n- Pass over it: `except: continue`. A sale is lost, and nobody knows.\n- **Set it apart** (quarantine): in a table `refused`, as it arrived, with the reason. The rest goes on.\n\nThen three habits make it useful:\n\n1. **The numbers are equal:** read = kept + refused. It is a single `assert`.\n2. **A limit:** two refused rows of seven we accept here. Eight of eight mean that **the form has changed**: stop, and do not wipe out the day that you had. In real work the limit is much smaller, such as 1%.\n3. **Try again from the raw data:** have you put the rule right? Read the raw day again. What was refused went in, and the note of its refusal is gone.\n\nThe reasons in groups (`group by reason`) are the first thing to look at in the morning: one new reason with a large number tells you what has changed at the source.\n\nAs you keep the raw row, remember week 28: personal data in it needs permissions and a time limit, like anywhere else.'),
      `import json
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
    create table orders (id integer primary key, day text not null, halalas integer not null);
    create table refused (day text not null, raw text not null, reason text not null);""")


def rule_1(row):
    return int(row["id"]), round(float(row["total"]) * 100)


def rule_2(row):
    """From 5 June, the shop writes 'free' for a gift."""
    return int(row["id"]), 0 if row["total"] == "free" else round(float(row["total"]) * 100)


def clean(day, rows, rule, most=0.3):
    good, bad = [], []
    for row in rows:
        try:
            id, halalas = rule(row)
            good.append((id, day, halalas))
        except (KeyError, ValueError) as error:
            bad.append((day, json.dumps(row), f"{type(error).__name__}: {error}"))
    assert len(good) + len(bad) == len(rows), "a row has vanished"
    if len(bad) > most * len(rows):
        raise RuntimeError(f"{day}: {len(bad)} of {len(rows)} refused. Has the form changed? The first: {bad[0][2]}")
    with db:
        db.execute("delete from orders where day = ?", (day,))
        db.execute("delete from refused where day = ?", (day,))       # a second try leaves no old refusals behind
        db.executemany("insert into orders values (?, ?, ?)", good)
        db.executemany("insert into refused values (?, ?, ?)", bad)
    return f"{len(rows)} read = {len(good)} kept + {len(bad)} refused"


raw = [{"id": 1, "total": "50"}, {"id": 2, "total": "free"}, {"id": 3, "total": "20.5"}, {"id": 4}, {"id": 5, "total": "9"}, {"id": 6, "total": "3"},
       {"id": 7, "total": "8"}]
print(clean("2026-06-05", raw, rule_1))
for reason, count in db.execute("select reason, count(*) from refused group by reason order by reason"):
    print("   ", count, reason)
print(clean("2026-06-05", raw, rule_2), "<- the rule was put right, and the raw day read again")
try:
    clean("2026-06-06", [{"number": n, "sum": "5"} for n in range(8)], rule_2)
except RuntimeError as error:
    print("stop:", error)`,
      B('كتب المرفوض في ملف السجل فقط. بعد شهر سأل المحاسب عن الفرق، والسجل مُسح، والصفوف ذهبت. الجدول يُسأل بـ SQL، والسجل لا.', 'They wrote what was refused only into the log file. A month later the accountant asked about the difference, the log had been cleaned, and the rows were gone. You can ask a table in SQL, and not a log.'), { run: 1 }),
    L(B('ربط لا يغيّر المجموع', 'A join that does not change the total'),
      B('أخطر خطأ في التحويل لا يظهر خطأً. تربط الطلبات بالعملاء لتعرف المدينة، فيتغير المجموع:\n\n- عميل **مكرر** في جدول العملاء: كل طلباته تُحسب مرتين.\n- عميل **ناقص**: طلباته تختفي مع `join` العادي.\n\nفي المثال كان المجموع 11,000 هللة، وصار 18,000. حدث الخطآن معاً. والأسوأ حين يلغي أحدهما الآخر، فيبدو المجموع معقولاً.\n\nالعلاج قاعدتان وفحص:\n\n1. **المفتاح فريد** في الجدول الذي تربط به. افحصه قبل الربط، أو دع القاعدة تضمنه: `primary key`.\n2. **`left join` مع اسم للمجهول:** `(unknown)` تظهر في التقرير، فيسأل عنها أحد. والسطر المختفي لا يسأل عنه أحد.\n3. **قبل = بعد:** العدد والمجموع معاً. إن اختلفا فلا تكمل.\n\nهذه هي `validate="many_to_one"` التي عرفتها في pandas، لكن داخل القاعدة، حيث لا أحد يفحص عنك.',
        'The most dangerous mistake of a transformation does not look like one. You join the orders to the customers, to learn the city, and the total changes:\n\n- A customer who is **twice** in the table of customers: all their orders count twice.\n- A customer who is **missing**: with a plain `join`, their orders vanish.\n\nIn the example the total was 11,000 halalas, and became 18,000. Both mistakes happened together. It is worse when one hides the other, and the total looks reasonable.\n\nThe remedy is two rules and a check:\n\n1. **The key is unique** in the table that you join to. Check that before the join, or let the database promise it with a `primary key`.\n2. **A `left join`, with a name for the unknown:** an `(unknown)` shows up in the report, so somebody asks about it. Nobody asks about a line that has vanished.\n3. **Before = after:** the number and the sum, both. If they differ, do not go on.\n\nThis is the `validate="many_to_one"` that you know from pandas, but inside the database, where nobody checks it for you.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
    create table orders (id integer primary key, customer integer, halalas integer);
    insert into orders values (1, 10, 5000), (2, 10, 3000), (3, 20, 2000), (4, 99, 1000);
    create table customers (id integer, city text);
    insert into customers values (10, 'Riyadh'), (10, 'riyadh'), (20, 'Abha');        -- 10 is there twice, and 99 is missing""")


def total(sql):
    return db.execute(f"select count(*), sum(halalas) from ({sql})").fetchone()


JOINED = "select o.id, o.halalas, c.city from orders o join customers c on c.id = o.customer"
print("orders:", total("select * from orders"), " joined:", total(JOINED), "<- wrong twice, and nobody was told")


def joined_safely():
    twice = db.execute("select id, count(*) from customers group by id having count(*) > 1").fetchall()
    if twice:
        raise ValueError(f"customers must have one row for each id: {twice}")
    sql = "select o.id, o.halalas, coalesce(c.city, '(unknown)') city from orders o left join customers c on c.id = o.customer"
    before, after = total("select * from orders"), total(sql)
    if before != after:
        raise ValueError(f"before {before}, after {after}")
    return db.execute(f"select city, count(*), sum(halalas) from ({sql}) group by city order by city").fetchall()


try:
    joined_safely()
except ValueError as error:
    print("stop:", error)
db.execute("delete from customers where city = 'riyadh'")
for row in joined_safely():
    print(*row)`,
      B('رأى الصفوف مكررة، فأضاف `select distinct`. اختفى التكرار، واختفى معه طلبان حقيقيان متشابهان. عالج سبب التكرار، لا أثره.', 'They saw repeated rows, and added a `select distinct`. The repeats were gone, and so were two real orders that looked the same. Treat the cause of the repeats, and not the sign of it.'), { run: 1 }),
    L(B('القيمة التي كانت يومها', 'The value as it was on that day'),
      B('سعر الشاي اليوم 15 ريالاً. كم كان مبيع التاسع من يونيو؟ إن كان جدول المنتجات يحمل السعر الحالي فقط، فكل تقرير قديم **يتغير** حين يتغير السعر. وكذلك مدينة العميل، وقسم الموظف، ونسبة العمولة.\n\nاحفظ **كل نسخة ومدتها**: `valid_from` و`valid_to`، والمفتوحة نهايتها فارغة. ولهذا اسم مشهور في الوظائف: **SCD type 2**.\n\nوخطك يبنيها وحده من القائمة اليومية: قارن قائمة اليوم بالنسخ المفتوحة.\n\n- لم يتغير: لا تكتب شيئاً.\n- تغيّر: أغلق القديمة اليوم، وافتح جديدة اليوم.\n- اختفى: أغلقه فقط.\n\nوالفترة **تبدأ وتشمل، وتنتهي ولا تشمل**: `valid_from <= day < valid_to`. فلا يوم بلا سعر، ولا يوم بسعرين.\n\nفي الأسبوع 29 عرفت `merge_asof` لسؤال كهذا في pandas. هنا تعرف من أين يأتي الجدول نفسه. و«كود جاهز» يحمله إلى PostgreSQL، حيث يمنع فهرس فريد نسختين مفتوحتين.\n\n**لا تفعلها لكل عمود.** اسأل: هل سيُسأل أحد «كم كان يومها؟» إن كان الجواب لا، فالقيمة الحالية تكفي.',
        'Tea costs 15 riyals today. What were the sales of 9 June? If the table of products carries only the price of today, each old report **changes** when a price does. It is the same for the city of a customer, the department of an employee, and the rate of a commission.\n\nKeep **each version and its period**: `valid_from` and `valid_to`, and the open one has no end. This has a name that you will meet in jobs: **SCD type 2**.\n\nYour pipeline builds it by itself from the list of each day. Compare the list of today with the versions that are open.\n\n- It did not change: write nothing.\n- It changed: close the old one today, and open a new one today.\n- It vanished: only close it.\n\nA period **includes its start and not its end**: `valid_from <= day < valid_to`. So there is no day without a price, and none with two.\n\nIn week 29 you met `merge_asof` for such a question in pandas. Here you see where the table itself comes from. The ready code has it for PostgreSQL, where a unique index forbids two open versions.\n\n**Do not do it for each column.** Ask: will anybody ever ask “what was it on that day?” If not, the value of today is enough.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""create table price_history (product text not null, halalas integer not null, valid_from text not null, valid_to text,
              check (valid_to is null or valid_from < valid_to), primary key (product, valid_from))""")


def remember(day, prices):
    """Compares the list of today with the versions that are open. Writes only what is different."""
    now = dict(db.execute("select product, halalas from price_history where valid_to is null"))
    with db:
        for product in sorted(now.keys() | prices.keys()):
            if now.get(product) == prices.get(product):
                continue
            if product in now:
                db.execute("update price_history set valid_to = ? where product = ? and valid_to is null", (day, product))
            if product in prices:
                db.execute("insert into price_history values (?, ?, ?, null)", (product, prices[product], day))


remember("2026-06-01", {"tea": 1200, "dates": 3000})
remember("2026-06-02", {"tea": 1200, "dates": 3000})                  # nothing new, so nothing is written
remember("2026-06-10", {"tea": 1500, "dates": 3000, "honey": 9000})
remember("2026-06-20", {"tea": 1500, "honey": 9000})                  # the dates are not sold any more
for row in db.execute("select * from price_history order by product, valid_from"):
    print(*row)

db.execute("create table sales (day text, product text, quantity integer)")
db.executemany("insert into sales values (?, ?, ?)", [("2026-06-09", "tea", 2), ("2026-06-10", "tea", 2), ("2026-06-19", "dates", 1)])
SQL = """select s.day, s.product, s.quantity * p.halalas from sales s left join price_history p
         on p.product = s.product and p.valid_from <= s.day and (p.valid_to is null or s.day < p.valid_to) order by s.day"""
print(db.execute(SQL).fetchall())`,
      B('جعل النهاية يوماً قبل البداية التالية، والمقارنة `between`. نجح مع الأيام. ثم صارت الأسعار تتغير في ساعة محددة، فضاعت مبيعات كل ليلة تغيير.', 'They made the end the day before the next start, and compared with a `between`. It worked with days. Then prices began to change at a certain hour, and the sales of each such night were lost.'), { run: 1 }),
    L(B('ابنِ بجوار القديم، ثم بدّل', 'Build beside the old one, and then change over'),
      B('الجدول الجاهز يقرؤه المدير الآن. لا تمسحه ثم تملأه أمامه: قد يرى نصفه، أو لا شيء.\n\n1. ابنِ جدولاً **جديداً بجواره**.\n2. **قارنه بالمصدر**: كم طلباً؟ كم هللة؟\n3. متطابق؟ بدّل الاسمين، وكل ذلك في معاملة واحدة.\n4. مختلف؟ تراجع. يبقى تقرير أمس، **صحيحاً ومتأخراً**. وهذا أفضل من تقرير اليوم إن كان خطأ.\n\nفي المثال حذف أحدهم الطلبات بلا مدينة. الفحص قال: 4 طلبات في المصدر، و3 في الجاهز. توقف، والقراء لم يشعروا.\n\nوفي PostgreSQL لا تحتاج إلى تبديل الأسماء لجدول صغير: `delete` ثم `insert` في معاملة واحدة، والقراء يرون القديم حتى `commit`. بهذا تبقى الصلاحيات والفهارس. وهو في «كود جاهز».\n\n**ومتى تبني كل شيء من جديد، ومتى اليوم وحده؟** ما دام البناء الكامل يأخذ دقائق، فابنِ كل شيء كل ليلة: لا بقايا، وكل إصلاح يصل إلى الماضي كله. وحين يطول، ابنِ الأيام التي تغيّرت.\n\nوالأدوات المشهورة مثل **dbt** تفعل هذا نفسه: كل جدول جاهز جملة `select` في ملف، ومعه فحوصه، والأداة تبني وترتب.',
        'The manager is reading the ready table right now. Do not wipe it and fill it in front of them: they might see half of it, or nothing.\n\n1. Build a **new table beside it**.\n2. **Compare it with its source**: how many orders? How many halalas?\n3. The same? Change the names, all in one transaction.\n4. Different? Go back. The report of yesterday stays, **right and late**. That is better than a report of today that is wrong.\n\nIn the example somebody dropped the orders without a city. The check said: 4 orders in the source, and 3 in the ready table. It stopped, and the readers noticed nothing.\n\nIn PostgreSQL, a small table needs no change of names: a `delete` and then an `insert` in one transaction, and the readers see the old rows until the `commit`. So the permissions and the indexes stay. It is in the ready code.\n\n**When do you build everything again, and when only the day?** As long as a full build takes minutes, build it all each night: nothing old is left over, and each correction reaches the whole past. When it takes long, build the days that have changed.\n\nWell-known tools such as **dbt** do this same thing: each ready table is a `select` in a file, together with its checks, and the tool builds them in the right order.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
    create table orders (id integer primary key, day text, city text, halalas integer);
    insert into orders values (1, '06-01', 'Riyadh', 5000), (2, '06-01', 'Abha', 3000), (3, '06-02', 'Abha', 2000), (4, '06-02', null, 700);
    create table daily (day text, city text, orders integer, halalas integer, primary key (day, city));
    insert into daily values ('06-01', 'Riyadh', 1, 5000);""")


def rebuild(sql):
    """Builds the new table beside the old one, compares it with its source, and only then changes the names."""
    db.execute("begin")
    try:
        db.execute("create table daily_new (day text, city text not null, orders integer, halalas integer, primary key (day, city))")
        db.execute(f"insert into daily_new {sql}")
        source = db.execute("select count(*), sum(halalas) from orders").fetchone()
        ready = db.execute("select sum(orders), sum(halalas) from daily_new").fetchone()
        if source != ready:
            raise ValueError(f"the orders say {source}, and the ready table says {ready}")
        db.execute("drop table daily")
        db.execute("alter table daily_new rename to daily")
        db.execute("commit")
        return ready
    except Exception:
        db.execute("rollback")
        raise


def show():
    return db.execute("select * from daily order by day, city").fetchall()


try:
    rebuild("select day, city, count(*), sum(halalas) from orders where city is not null group by day, city")
except ValueError as error:
    print("stop:", error)
print("the readers still have the old one:", show())
print(rebuild("select day, coalesce(city, '(unknown)'), count(*), sum(halalas) from orders group by 1, 2"))
print(*show(), sep="\\n")`,
      B('قارن عدد الصفوف في الجاهز بعدد الطلبات، فاختلفا دائماً (الجاهز مجمّع)، فألغى الفحص. قارن **المجاميع**: مجموع العدد، ومجموع المبلغ.', 'They compared the number of rows in the ready table with the number of orders. These always differ, as the ready table is grouped, and so they took the check out. Compare the **sums**: the sum of the counts, and the sum of the amounts.'), { run: 1 })
  ],
  practice: [
    P('أضف إلى المثال الأول مبلغاً مكتوباً `"1.250,50"`، كما يكتبه بعض الأوروبيين.', 'In the first example, add an amount written as `"1.250,50"`, as some Europeans do.', 'يُرفض: صار `1.25050`، وفيه أكثر من منزلتين. لكن `"1.250"` يمر، ويصير ريالاً وربعاً. فهل قصدوا ألفاً؟ اسأل المصدر عن شكله، ولا تخمّن.', 'It is refused: it became `1.25050`, with more than two decimals. But a `"1.250"` passes, as one riyal and a quarter. Did they mean a thousand? Ask the source for its form, and do not guess.'),
    P('احذف سطر `delete from refused` من المثال الثاني، وشغّل اليوم ثلاث مرات.', 'In the second example, remove the line `delete from refused`, and run the day three times.', 'المرفوضات تتضاعف، وتقرير الصباح يخيفك بلا سبب.', 'The refusals pile up, and the report of the morning frightens you for nothing.'),
    P('في المثال الثالث أعد العميل المكرر، واحذف فحص `twice`.', 'In the third example, put the repeated customer back, and take out the check `twice`.', 'يمسكه الفحص الثاني: `before (4, 11000), after (6, 19000)`. الأول يخبرك بالسبب، والثاني يمسك ما لم تتوقعه.', 'The second check catches it: `before (4, 11000), after (6, 19000)`. The first one tells you the cause, and the second catches what you did not expect.'),
    P('في المثال الرابع نادِ `remember("2026-06-20", ...)` ثانية بسعر آخر للشاي.', 'In the fourth example, call `remember("2026-06-20", ...)` again with another price for tea, and then once more with a third one.', 'الأولى تنجح، والثانية `IntegrityError`: فترة تبدأ وتنتهي في اليوم نفسه. «كود جاهز» يحلها: يلغي أولاً ما فعله هذا اليوم.', 'The first works, and the next is an `IntegrityError`: a period that begins and ends on the same day. The ready code solves it: it first takes back what this day had done.'),
    P('غيّر في المثال الخامس طلباً واحداً أثناء البناء، قبل سطر المقارنة.', 'In the fifth example, change one order during the build, before the line that compares.', 'لا يتطابقان، فيتراجع. في PostgreSQL تمنعها `repeatable read`: كل الأسئلة ترى اللحظة نفسها.', 'They do not match, so it goes back. In PostgreSQL, a `repeatable read` prevents this: all the questions see the same moment.'),
    P('خذ تقريراً من عملك، واكتب سؤالين من المصدر يجب أن يساوي جوابهما ما في التقرير.', 'Take a report from your own work, and write two questions to the source whose answers must be the same as in the report.', 'العدد والمجموع. إن لم تستطع كتابتهما فأنت لا تعرف بعد ماذا يقول التقرير.', 'The number and the sum. If you cannot write them, you do not know yet what the report says.')
  ],
  drills: [
    D(B('اكتب `halalas(text)`: تحوّل ما رأيناه في الخام إلى عدد هللات: `"99.5"` و`"1,250.50 SAR"` و`"SAR 20"` و`"١٢٫٥"` (أرقام عربية وفاصلة عشرية عربية `٫`) ومسافات في الأطراف. وغير ذلك `ValueError`: الفارغ، والسالب، و`nan`، وأكثر من منزلتين، و`"1e3"`.', 'Write `halalas(text)`: it turns what we have seen in the raw data into a number of halalas: `"99.5"`, `"1,250.50 SAR"`, `"SAR 20"`, `"\\u0661\\u0662\\u066b\\u0665"` (12.5 in Arabic digits, with the Arabic decimal sign), and spaces at the ends. All else is a `ValueError`: empty, negative, `nan`, more than two decimals, and `"1e3"`.'),
      `def halalas(text):
    return int(float(text.replace("SAR", "").replace(",", "")) * 100)`,
      { test: `GOOD = {"99.5": 9950, "1,250.50 SAR": 125050, "SAR 20": 2000, "\\u0661\\u0662\\u066b\\u0665": 1250, " 7 ": 700, "0": 0, "0.29": 29, "1.10": 110, "12,000,000": 1200000000,
        "sar 3": 300}
for text, want in GOOD.items():
    got = halalas(text)
    assert got == want and type(got) is int, (text, got)
for text in ["", "  ", "SAR", "-5", "nan", "inf", "1.999", "1e3", "free", "1 2", "1.", ".5", "1.2.3", "1_000"]:
    try:
        got = halalas(text)
    except ValueError:
        continue
    raise AssertionError((text, got))` },
      [B('حوّل العلامة `"\\u066b"` إلى نقطة، ثم افحص الشكل كله بتعبير نمطي: `re.fullmatch(r"\\d+(\\.\\d{1,2})?", ...)`.', 'Turn the sign `"\\u066b"` into a point, and then check the whole form with a pattern: `re.fullmatch(r"\\d+(\\.\\d{1,2})?", ...)`.'), B('`\\d` تقبل الأرقام العربية، و`int` و`Decimal` يفهمانها.', '`\\d` accepts Arabic digits, and `int` and `Decimal` understand them.')],
      `import re
from decimal import Decimal

def halalas(text):
    number = text.upper().replace("SAR", "").replace(",", "").replace("\\u066b", ".").strip()
    if not re.fullmatch(r"\\d+(\\.\\d{1,2})?", number):
        raise ValueError(f"not an amount: {text!r}")
    return int(Decimal(number) * 100)`),
    D(B('اكتب `sort_out(rows, rule, most=0.1)`: طبّق `rule` على كل صف. أعد `(good, refused)`، و`refused` قائمة `(row, "نوع الخطأ: نصه")`. اعزل `KeyError` و`ValueError` و`TypeError` فقط، وغيرها خطأ في كودك فليخرج. وإن زاد المرفوض على `most` من العدد: `RuntimeError` فيه أكثر الأسباب تكراراً.', 'Write `sort_out(rows, rule, most=0.1)`: apply `rule` to each row. Return `(good, refused)`, where `refused` is a list of `(row, "kind of error: its text")`. Set apart only `KeyError`, `ValueError` and `TypeError`, as any other is a mistake in your code, and leaves. If more than `most` of the rows are refused, it is a `RuntimeError` with the most common reason in it.'),
      `def sort_out(rows, rule, most=0.1):
    good = []
    for row in rows:
        try:
            good.append(rule(row))
        except Exception:
            continue
    return good, []`,
      { test: `def rule(row): return int(row["id"]), int(row["total"])
rows = [{"id": n, "total": "5"} for n in range(18)] + [{"id": 18, "total": "x"}, {"id": 19}]
good, refused = sort_out(iter(rows), rule)
assert len(good) == 18 and refused == [(rows[18], "ValueError: invalid literal for int() with base 10: 'x'"), (rows[19], "KeyError: 'total'")], refused
assert sort_out([{"id": None, "total": 1}], rule, most=1)[1][0][1].startswith("TypeError: "), "None is bad data, too"
assert sort_out([], rule) == ([], [])
bad = [{"id": 1, "total": "x"}] + [{"id": n} for n in range(5)] + [{"id": n, "total": 1} for n in range(9)]
try:
    sort_out(bad, rule)
except RuntimeError as error:
    assert "KeyError: 'total'" in str(error), error
else:
    raise AssertionError("6 of 15 is too many")
def broken(row): return row.no_such_thing
try:
    sort_out(rows, broken, most=1)
except AttributeError:
    pass
else:
    raise AssertionError("a mistake in the code is not bad data")` },
      [B('`rows` قد تكون مولداً، فلا `len(rows)`: عُدّ `good` و`refused`.', '`rows` may be a generator, so there is no `len(rows)`: count `good` and `refused`.'), B('`Counter(reason for _, reason in refused).most_common(1)`.', '`Counter(reason for _, reason in refused).most_common(1)`.')],
      `from collections import Counter

def sort_out(rows, rule, most=0.1):
    good, refused = [], []
    for row in rows:
        try:
            good.append(rule(row))
        except (KeyError, ValueError, TypeError) as error:
            refused.append((row, f"{type(error).__name__}: {error}"))
    count = len(good) + len(refused)
    if len(refused) > most * count:
        reason, times = Counter(reason for _, reason in refused).most_common(1)[0]
        raise RuntimeError(f"{len(refused)} of {count} refused, and {times} of them: {reason}")
    return good, refused`),
    D(B('اكتب `by_city(orders, customers)`: `orders` قائمة `(id, customer, halalas)`، و`customers` قائمة `(id, city)`. أعد قاموس `مدينة: (العدد، المجموع)`. العميل المجهول تحت `"(unknown)"`. وعميل مكرر بالمدينة نفسها لا بأس به، وبمدينتين مختلفتين: `ValueError` فيه رقمه. والمجموع يجب أن يساوي الطلبات.', 'Write `by_city(orders, customers)`: `orders` is a list of `(id, customer, halalas)`, and `customers` a list of `(id, city)`. Return a dictionary `city: (number, sum)`. An unknown customer goes under `"(unknown)"`. A customer who is twice there with the same city is fine, and with two different cities it is a `ValueError` with the id. The sum has to be that of the orders.'),
      `def by_city(orders, customers):
    result = {}
    for _, customer, halalas in orders:
        for id, city in customers:
            if id == customer:
                count, total = result.get(city, (0, 0))
                result[city] = (count + 1, total + halalas)
    return result`,
      { test: `orders = [(1, 10, 5000), (2, 10, 3000), (3, 20, 2000), (4, 99, 1000), (5, 30, 0)]
customers = [(10, "Riyadh"), (20, "Abha"), (10, "Riyadh"), (30, "Abha"), (40, "Taif")]
got = by_city(orders, customers)
assert got == {"Riyadh": (2, 8000), "Abha": (2, 2000), "(unknown)": (1, 1000)}, got
assert sum(n for n, _ in got.values()) == len(orders)
assert by_city([], customers) == {} and by_city(orders[:1], []) == {"(unknown)": (1, 5000)}
try:
    by_city(orders, customers + [(77, "Taif"), (77, "Jeddah")])
except ValueError as error:
    assert "77" in str(error), error
else:
    raise AssertionError("77 lives in two cities: stop, even though nobody bought")` },
      [B('ابنِ أولاً قاموس `id: city`، وافحص التعارض وأنت تبني.', 'First build a dictionary `id: city`, and check for a conflict while you build it.'), B('`home.setdefault(id, city) != city`: يضيف إن غاب، ويعيد الموجود إن حضر.', '`home.setdefault(id, city) != city`: it adds what is missing, and returns what is there.')],
      `def by_city(orders, customers):
    home = {}
    for id, city in customers:
        if home.setdefault(id, city) != city:
            raise ValueError(f"customer {id} is in {home[id]} and in {city}")
    result = {}
    for _, customer, halalas in orders:
        city = home.get(customer, "(unknown)")
        count, total = result.get(city, (0, 0))
        result[city] = (count + 1, total + halalas)
    return result`),
    D(B('اكتب `remember(history, day, now)`: `history` قائمة قواميس `{"key", "value", "from", "to"}` (المفتوحة `to` فيها `None`)، و`now` قاموس القيم اليوم. أغلق ما تغيّر أو اختفى، وافتح الجديد، وعدّل القائمة نفسها. واليوم نفسه مرتين بقيمة أخرى: صحح النسخة التي فُتحت اليوم، ولا تترك فترة طولها صفر.', 'Write `remember(history, day, now)`: `history` is a list of dictionaries `{"key", "value", "from", "to"}` (an open one has a `to` of `None`), and `now` is a dictionary of the values today. Close what changed or vanished, open what is new, and change the list itself. If the same day comes twice with another value, correct the version that was opened today, and leave no period of length zero.'),
      `def remember(history, day, now):
    for version in history:
        if version["to"] is None and now.get(version["key"]) != version["value"]:
            version["to"] = day
    for key, value in now.items():
        history.append({"key": key, "value": value, "from": day, "to": None})`,
      { test: `def show(h): return sorted((v["key"], v["value"], v["from"], v["to"]) for v in h)
h = []
remember(h, "06-01", {"tea": 12, "dates": 30})
remember(h, "06-02", {"tea": 12, "dates": 30})
assert show(h) == [("dates", 30, "06-01", None), ("tea", 12, "06-01", None)], ("nothing changed, so nothing is written", show(h))
remember(h, "06-10", {"tea": 15, "dates": 30, "honey": 90})
assert show(h) == [("dates", 30, "06-01", None), ("honey", 90, "06-10", None), ("tea", 12, "06-01", "06-10"), ("tea", 15, "06-10", None)], show(h)
remember(h, "06-10", {"tea": 16, "dates": 30, "honey": 90})
assert show(h)[2:] == [("tea", 12, "06-01", "06-10"), ("tea", 16, "06-10", None)], ("the same day again corrects", show(h))
remember(h, "06-10", {"tea": 12, "dates": 30})
assert show(h) == [("dates", 30, "06-01", None), ("tea", 12, "06-01", None)], ("the first list of the day was a mistake: as if it had never come", show(h))
remember(h, "06-20", {"tea": 12})
remember(h, "06-25", {"tea": 12, "dates": 31})
assert show(h) == [("dates", 30, "06-01", "06-20"), ("dates", 31, "06-25", None), ("tea", 12, "06-01", None)], ("back on sale", show(h))` },
      [B('ابدأ بإلغاء ما فعله هذا اليوم: احذف ما بدأ اليوم، وافتح ما أُغلق اليوم. ثم اعمل كأنها أول مرة.', 'Begin by taking back what this day has done: remove what began today, and open what was closed today. Then work as if it were the first time.'), B('لتعديل القائمة نفسها: `history[:] = [...]`.', 'To change the list itself: `history[:] = [...]`.')],
      `def remember(history, day, now):
    history[:] = [v for v in history if v["from"] != day]
    for version in history:
        if version["to"] == day:
            version["to"] = None
    current = {v["key"]: v for v in history if v["to"] is None}
    for key, version in current.items():
        if key not in now or now[key] != version["value"]:
            version["to"] = day
    for key, value in now.items():
        if key not in current or current[key]["value"] != value:
            history.append({"key": key, "value": value, "from": day, "to": None})`),
    D(B('اكتب `rebuild(db, build)`: `build(db)` تملأ الجدول الفارغ `daily_new (day, orders, halalas)` من `orders (id, day, halalas)`. بعدها قارن العدد والمجموع بالمصدر، وبدّله مكان `daily`. إن اختلفا `ValueError`. وفي كل فشل يبقى `daily` القديم، ولا يبقى أثر لـ `daily_new`. الاتصال بـ `isolation_level=None`، فأنت تكتب `begin`.', 'Write `rebuild(db, build)`: `build(db)` fills the empty table `daily_new (day, orders, halalas)` from `orders (id, day, halalas)`. Then compare the number and the sum with the source, and put it in the place of `daily`. If they differ, it is a `ValueError`. After any failure the old `daily` is still there, and nothing is left of `daily_new`. The connection has `isolation_level=None`, so you write the `begin`.'),
      `def rebuild(db, build):
    db.execute("drop table if exists daily")
    db.execute("create table daily_new (day text primary key, orders integer, halalas integer)")
    build(db)
    db.execute("alter table daily_new rename to daily")`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:", isolation_level=None)
db.execute("create table orders (id integer primary key, day text, halalas integer)")
db.execute("create table daily (day text primary key, orders integer, halalas integer)")
db.execute("insert into daily values ('old', 1, 1)")
db.execute("insert into orders values (1, '06-01', 500), (2, '06-01', 300), (3, '06-02', null)")
def build(db, where=""): db.execute(f"insert into daily_new select day, count(*), coalesce(sum(halalas), 0) from orders {where} group by day")
def daily(): return db.execute("select * from daily order by day").fetchall()
def tables(): return [n for (n,) in db.execute("select name from sqlite_master where type = 'table' order by name")]
def fails(kind, build):
    try:
        rebuild(db, build)
    except kind:
        pass
    else:
        raise AssertionError(kind)
    assert daily() == [("old", 1, 1)] and tables() == ["daily", "orders"] and not db.in_transaction, (daily(), tables())
fails(ValueError, lambda db: build(db, "where halalas is not null"))
fails(ValueError, lambda db: db.execute("insert into daily_new values ('06-01', 3, 799)"))
fails(ZeroDivisionError, lambda db: 1 / 0)
rebuild(db, build)
assert daily() == [("06-01", 2, 800), ("06-02", 1, 0)] and tables() == ["daily", "orders"], (daily(), tables())
rebuild(db, build)
db.execute("delete from orders")
rebuild(db, build)
assert daily() == [], "no orders and an empty table are the same, too"` },
      [B('`begin` أولاً، ثم كل شيء داخل `try`، وفي `except`: ‏`rollback` ثم `raise`.', 'First the `begin`, then everything inside a `try`, and in the `except` a `rollback` and a `raise`.'), B('مجموع لا شيء `None`، لا صفر: استعمل `coalesce(sum(...), 0)` في السؤالين.', 'The sum of nothing is `None`, and not zero: use `coalesce(sum(...), 0)` in both questions.')],
      `def rebuild(db, build):
    db.execute("begin")
    try:
        db.execute("create table daily_new (day text primary key, orders integer, halalas integer)")
        build(db)
        source = db.execute("select count(*), coalesce(sum(halalas), 0) from orders").fetchone()
        ready = db.execute("select coalesce(sum(orders), 0), coalesce(sum(halalas), 0) from daily_new").fetchone()
        if source != ready:
            raise ValueError(f"the source says {source}, and the new table says {ready}")
        db.execute("drop table daily")
        db.execute("alter table daily_new rename to daily")
        db.execute("commit")
    except BaseException:
        db.execute("rollback")
        raise`)
  ],
  code: [
    C(B('`history.py`: كل نسخة من السعر ومدتها، في PostgreSQL', '`history.py`: each version of a price and its period, in PostgreSQL'), `"""history.py: keeps each version of a value, with the day on which it began. Run it once a day, after the raw list has come in."""
import datetime as dt

import psycopg

SETUP = """
    create table if not exists price_history (
        product text not null, halalas bigint not null check (halalas >= 0),
        valid_from date not null, valid_to date check (valid_from < valid_to),
        primary key (product, valid_from));
    create unique index if not exists one_open_version on price_history (product) where valid_to is null"""

CLOSE = """
    update price_history h set valid_to = %(day)s where valid_to is null
    and not exists (select from today t where t.product = h.product and t.halalas = h.halalas)"""

OPEN = """
    insert into price_history (product, halalas, valid_from)
    select product, halalas, %(day)s from today t
    where not exists (select from price_history h where h.product = t.product and h.valid_to is null)"""


def remember(conn: psycopg.Connection, day: dt.date, prices: dict[str, int]) -> tuple[int, int]:
    """Gives (closed, opened). The last day may be run again, even with another list. An earlier day is refused."""
    if not prices:
        raise ValueError("an empty list would close every price")
    with conn.transaction():
        conn.execute("lock table price_history in share row exclusive mode")          # one writer at a time, readers go on
        last = conn.execute("select max(greatest(valid_from, valid_to)) from price_history").fetchone()[0]
        if last and day < last:
            raise ValueError(f"{day} is before {last}: rebuild the history from the raw lists instead")
        conn.execute("delete from price_history where valid_from = %s", (day,))        # what an earlier run of this day did
        conn.execute("update price_history set valid_to = null where valid_to = %s", (day,))
        conn.execute("create temp table today (product text primary key, halalas bigint not null) on commit drop")
        with conn.cursor().copy("copy today from stdin") as copy:
            for row in prices.items():
                copy.write_row(row)
        closed = conn.execute(CLOSE, {"day": day}).rowcount
        opened = conn.execute(OPEN, {"day": day}).rowcount
    return closed, opened


# The price on the day of the sale:
#   join price_history p on p.product = s.product and p.valid_from <= s.day and (p.valid_to is null or s.day < p.valid_to)`, { show: 1 }),
    C(B('`ready.py`: جدول جاهز يُبنى ويُقارن ثم يظهر', '`ready.py`: a ready table that is built, compared, and then shown'), `"""ready.py: builds a ready table again from the clean one, and shows it to people only when the totals are the same."""
import psycopg
from psycopg import sql

DAILY = """
    select day, coalesce(city, '(unknown)') as city, count(*) as orders, sum(halalas)::bigint as halalas
    from orders group by 1, 2"""


def rebuild(conn: psycopg.Connection, table: str, select: str, source: str, ready: str) -> int:
    """source and ready are two questions that must have the same answer. "next" is the name of the new rows in ready."""
    name = sql.Identifier(table)
    with conn.transaction():
        conn.execute("set transaction isolation level repeatable read")                # both questions see the same moment
        conn.execute(sql.SQL("create temp table next (like {}) on commit drop").format(name))
        rows = conn.execute("insert into next " + select).rowcount
        want, have = conn.execute(source).fetchone(), conn.execute(ready).fetchone()
        if want != have:
            raise ValueError(f"{table}: the source says {want}, and the new rows say {have}")
        conn.execute(sql.SQL("delete from {}").format(name))                           # readers see the old rows until the commit
        conn.execute(sql.SQL("insert into {} table next").format(name))
    return rows


def rebuild_daily(conn: psycopg.Connection) -> int:
    return rebuild(conn, "daily", DAILY,
                   source="select count(*), coalesce(sum(halalas), 0) from orders",
                   ready="select coalesce(sum(orders), 0), coalesce(sum(halalas), 0) from next")`, { show: 1 })
  ],
  words: [
    W('transformation', 'تحويل البيانات الخام إلى شكل صالح للاستعمال', 'turning raw data into a form that people can use', 'All of the transformations are in SQL.'),
    W('business rule', 'قاعدة عمل: قرار من صاحب العمل لا من المبرمج', 'a decision of the business, and not of the programmer', 'Who decided this business rule?'),
    W('to set aside', 'يضع جانباً ليُنظر فيه لاحقاً', 'to put something apart, to look at it later', 'Two rows were set aside, with their reasons.'),
    W('single source of truth', 'المصدر الواحد الذي يُرجع إليه حين تختلف الأرقام', 'the one place that decides when numbers differ', 'The table of orders is our single source of truth.'),
    W('slowly changing dimension', 'جدول يحفظ نسخ القيمة ومدة كل نسخة', 'a table that keeps the versions of a value and their periods', 'The price is a slowly changing dimension of type 2.'),
    W('to swap', 'يبدّل شيئاً مكان آخر', 'to put one thing in the place of another', 'We build a new table, and then swap the two.')
  ],
  read: [
    R('dbt: How we structure our dbt projects', 'https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview', 'كيف ترتب الفرق ملفات التحويل: من الخام إلى الجاهز، طبقة بعد طبقة.', 'How teams put their transforming files in order: from the raw to the ready, layer after layer.'),
    R('dbt: Snapshots', 'https://docs.getdbt.com/docs/build/snapshots', 'حفظ نسخ القيمة عبر الزمن بأداة مشهورة. قارنه بما كتبت.', 'Keeping the versions of a value over time, with a well-known tool. Compare it with what you wrote.')
  ],
  challenge: B('خذ ملف مبيعات حقيقياً من شهر، ونظّفه بقواعد لكل منها جدول أمثلة. اكتب في النهاية جملة واحدة يفهمها المحاسب: «قرأت كذا، ودخل كذا بمجموع كذا، ورُفض كذا، وأسبابه كذا». ثم اطلب منه أن يقارنها برقمه.',
    'Take a real sales file of one month, and clean it with rules that each have a table of examples. At the end write one sentence that an accountant understands: “I read so many, so many went in with a sum of so much, and so many were refused, for these reasons”. Then ask them to compare it with their own number.'),
  quiz: [
    Q(B('دالة تعيد `0` لمبلغ لم تفهمه. ما الخطر؟', 'A function returns `0` for an amount that it does not understand. What is the danger?'), [B('رقم خطأ يبدو صحيحاً في التقرير', 'A wrong number that looks right in the report'), B('يتوقف البرنامج في منتصف الليل كل يوم', 'The program stops in the middle of the night'), B('القاعدة ترفض الصفر', 'The database refuses a zero'), B('لا خطر، فالصفر محايد', 'None, as a zero changes nothing')], B('صفر ريال معلومة، و«لا أعرف» معلومة أخرى. ارفع ValueError ليُعزل الصف.', 'Zero riyals is one piece of information, and “I do not know” is another. Raise a ValueError, so that the row is set apart.')),
    Q(B('كل صفوف اليوم مرفوضة. ماذا يفعل الخط؟', 'All rows of the day are refused. What does the pipeline do?'), [B('يتوقف ويبقي ما عنده', 'It stops, and keeps what it had'), B('يعزلها كلها ويكمل', 'It sets them all apart, and goes on'), B('يمسح اليوم ويكتب صفراً', 'It wipes the day, and writes a zero'), B('يخفف القاعدة حتى تدخل', 'It relaxes the rule until they go in')], B('هذا ليس صفاً سيئاً، بل شكل تغيّر عند المصدر. يحتاج إلى إنسان.', 'This is not a bad row, but a form that has changed at the source. It needs a person.')),
    Q(B('بعد ربط الطلبات بالعملاء زاد المجموع. ما السبب الأرجح؟', 'After the orders were joined to the customers, the total is larger. What is the likely cause?'), [B('عميل مكرر في جدول العملاء', 'A customer who is there twice'), B('طلبات بلا عميل', 'Orders without a customer'), B('`left join` بدل `join`', 'A `left join` in place of a `join`'), B('فهرس ناقص على الرقم', 'A missing index on the id')], B('كل طلب له يلتقي بصفين فيُحسب مرتين. الناقص ينقص المجموع، ولا يزيده.', 'Each of their orders meets two rows, and counts twice. A missing one makes the total smaller, not larger.')),
    Q(B('لماذا `(unknown)` في التقرير بدل حذف الصف؟', 'Why an `(unknown)` in the report, and not a row that is left out?'), [B('ليبقى المجموع صحيحاً', 'So that the total stays right'), B('لأن `join` لا يعرف الفارغ أبداً', 'Because a `join` cannot leave rows out'), B('ليصير التقرير أطول', 'It makes the report longer'), B('لأن الترتيب يحتاج إليه', 'Sorting needs it')], B('ما يظهر يُصلح. وما يختفي يُكتشف بعد سنة.', 'What can be seen gets repaired. What vanishes is found a year later.')),
    Q(B('تغيّر سعر الشاي اليوم. ماذا يحدث في جدول النسخ؟', 'The price of tea has changed today. What happens in the table of versions?'), [B('تُغلق القديمة وتُفتح جديدة', 'The old one is closed, and a new one opened'), B('يُعدّل السعر في مكانه', 'The price is changed in its place'), B('تُحذف القديمة وتُكتب جديدة', 'The old one is deleted, and a new one written'), B('تُنسخ كل المنتجات بتاريخ اليوم', 'All products are copied with the date of today')], B('فيبقى جواب «كم كان في التاسع من يونيو؟» صحيحاً دائماً.', 'So the answer to “what was it on 9 June?” stays right for ever.')),
    Q(B('الجدول الجديد لا يطابق المصدر. ماذا يرى المدير في الصباح؟', 'The new table does not match its source. What does the manager see in the morning?'), [B('تقرير أمس، ومعك تنبيه', 'The report of yesterday'), B('التقرير الجديد كما هو', 'The new report, with a warning'), B('جدولاً فارغاً', 'An empty table'), B('الاثنين معاً', 'Both of them together')], B('صحيح ومتأخر أفضل من جديد وخطأ. وتنبيهك يجعلك تصلحه قبل أن يسأل.', 'Right and late is better than new and wrong. Your alert lets you repair it before anybody asks.')),
    T(B('ماذا يطبع هذا؟\n\n```\nprint(int(0.29 * 100))\n```', 'What does this print?\n\n```\nprint(int(0.29 * 100))\n```'), ['28'], B('الناتج 28.999999999999996، وint تقص. استعمل Decimal أو round.', 'The result is 28.999999999999996, and int cuts it off. Use Decimal or round.'), null, 'print(int(0.29 * 100))'),
    T(B('أكمل شرط الفترة: ‏`p.valid_from <= s.day and (p.valid_to is null or s.day ____ p.valid_to)`', 'Complete the condition of the period: `p.valid_from <= s.day and (p.valid_to is null or s.day ____ p.valid_to)`'), ['<'], B('النهاية لا تدخل، لأن النسخة التالية تبدأ منها.', 'The end is not included, as the next version begins there.')),
    O(B('رتّب بناء جدول جاهز.', 'Put in order the building of a ready table.'), [B('أبني جدولاً جديداً بجوار القديم', 'Build a new table beside the old one'), B('أقارن العدد والمجموع بالمصدر', 'Compare the number and the sum with the source'), B('أبدّل الجديد مكان القديم', 'Put the new one in the place of the old one'), B('أحفظ المعاملة', 'Commit the transaction')], B('والمقارنة قبل التبديل، فالخطأ لا يصل إلى القراء.', 'The comparison comes before the change, so that a mistake never reaches the readers.'))
  ]
};
