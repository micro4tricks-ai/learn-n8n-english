// Python week 31, day 1 — the shape of a data pipeline: three rooms (raw, clean, ready), raw files that never change, a day that is replaced as a whole, transform before or after loading, and no clock inside.
// Checked 2026-12-31 with Python 3.14.10 here and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('شكل خط البيانات', 'The shape of a data pipeline'),
  goal: B('تقسم العمل الليلي إلى ثلاث غرف واضحة، وتحفظ ما وصل كما هو، وتستطيع إعادة أي يوم مرة أو عشر مرات والناتج واحد.',
    'You divide the work of the night into three clear rooms, keep what arrived as it is, and can run any day once or ten times with the same result.'),
  learn: [
    L(B('ثلاث غرف: خام، ونظيف، وجاهز', 'Three rooms: raw, clean and ready'),
      B('في الأسبوع 20 جعلت تقريراً يعمل وحده. الآن المصدر ليس ملفاً واحداً، بل متجر يعطيك كل ليلة ما تغيّر، ويعتمد على جداولك غيرك. هذا **خط بيانات** (data pipeline). وشكله عند الجميع تقريباً واحد:\n\n1. **خام (raw):** ما أرسله المصدر، حرفاً بحرف. لا تصحح فيه شيئاً.\n2. **نظيف (clean):** سطر لكل طلب، وأنواع تثق بها، وما رُفض مكتوب في مكان آخر مع سببه.\n3. **جاهز (ready):** جداول صغيرة تجيب عن أسئلة الناس: مبيعات كل يوم وكل مدينة.\n\nوبين الغرف دوال: `extract` تملأ الأولى، و`clean` الثانية، و`ready` الثالثة. **كل دالة تقرأ من الغرفة التي قبلها فقط.** فلا تقرير يسأل المتجر، ولا تنظيف يغيّر الخام.\n\nوما الفائدة؟ حين يقول المدير «رقم الثلاثاء خطأ»، تمشي إلى الخلف: أهو خطأ في الجاهز، أم في النظيف، أم أرسله المتجر هكذا؟ في سكربت واحد يفعل كل شيء لا يبقى ما تنظر إليه.\n\nفي المثال أربعة طلبات، واحد منها مبلغه `?`. انظر أين ظهر.',
        'In week 20 you made a report that runs by itself. Now the source is not a single file, but a shop that gives you each night what has changed, and other people depend on your tables. This is a **data pipeline**, and its shape is nearly the same everywhere:\n\n1. **Raw:** what the source sent, letter by letter. Correct nothing in here.\n2. **Clean:** one line for each order, with types that can be trusted. What was refused is written somewhere else, with the reason.\n3. **Ready:** small tables that answer the questions of people: the sales of each day and each city.\n\nBetween the rooms are functions: `extract` fills the first, `clean` the second, `ready` the third. **Each function reads only from the room before it.** So no report asks the shop, and no cleaning changes the raw data.\n\nWhat is the use? When the manager says “the number of Tuesday is wrong”, you walk back: is it wrong in the ready room, or in the clean one, or did the shop send it like that? With one script that does everything, there is nothing left to look at.\n\nIn the example there are four orders, and one has a `?` for its amount. See where it shows up.'),
      `import json
import sqlite3
import tempfile
from pathlib import Path

RAW = Path(tempfile.mkdtemp()) / "raw"
db = sqlite3.connect(":memory:")
db.execute("create table orders (id integer primary key, day text not null, city text not null, halalas integer not null)")
db.execute("create table daily (day text, city text, orders integer, halalas integer, primary key (day, city))")


def extract(day):
    """Room one, raw: exactly what the shop sent. Nothing is corrected here."""
    answer = [{"id": "1", "total": "99.50", "city": " riyadh "}, {"id": "2", "total": "120", "city": "Abha"},
              {"id": "3", "total": "?", "city": "Abha"}, {"id": "4", "total": "15.25", "city": "RIYADH"}]
    path = RAW / day / "orders.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(answer), encoding="utf-8")
    return path


def clean(path, day):
    """Room two, clean: one line for each order, with types that can be trusted."""
    good, refused = [], []
    for row in json.loads(path.read_text(encoding="utf-8")):
        try:
            good.append((int(row["id"]), day, row["city"].strip().title(), round(float(row["total"]) * 100)))
        except ValueError as error:
            refused.append((row["id"], str(error)))
    return good, refused


def ready(day):
    """Room three, ready: small tables that answer the questions of people."""
    db.execute("insert into daily select day, city, count(*), sum(halalas) from orders where day = ? group by day, city", (day,))


day = "2026-06-01"
path = extract(day)
good, refused = clean(path, day)
with db:
    db.executemany("insert into orders values (?, ?, ?, ?)", good)
    ready(day)
print(path.relative_to(RAW.parent).as_posix(), "->", len(good), "clean,", len(refused), "refused:", refused)
for row in db.execute("select * from daily order by city"):
    print(*row)`,
      B('كتب التقرير مباشرة من إجابة المتجر، بلا خام. بعد شهر وجد خطأ في التنظيف، والمتجر لا يعطي إلا آخر أسبوع. ثلاثة أسابيع من الأرقام الخاطئة لا يمكن إصلاحها.', 'They wrote the report straight from the answer of the shop, without a raw room. A month later they found a mistake in the cleaning, and the shop only gives the last week. Three weeks of wrong numbers can never be repaired.'), { run: 1 }),
    L(B('الخام لا يتغير أبداً', 'Raw data never changes'),
      B('الخام دليلك الوحيد على ما وصل. وله أربع قواعد:\n\n- **كما وصل:** احفظ `response.content`، لا القاموس بعد أن قرأته. ففي القراءة والكتابة يضيع شكل الأرقام وترتيب الحقول.\n- **كامل أو غير موجود:** اكتب إلى اسم مؤقت، ثم `os.replace`. لا يرى أحد نصف ملف.\n- **معه ورقة صغيرة:** من أين، ومتى، وكم بايت، وبصمته `sha256`. وتُكتب **آخراً**: وجودها يعني أن الملف اكتمل. لذلك لو انقطع العمل في الصفحة 40 تعرف من أين تكمل.\n- **لا يُكتب فوقه:** ما وُجد لا يُمس. وإن أعاد المصدر اليوم بشكل آخر، فتلك نسخة جديدة في مجلد جديد.\n\nوالمجلدات باليوم: `raw/orders/2026-06-01/page-001.json.gz`. والضغط يوفر كثيراً، لأن JSON يكرر أسماء الحقول: 24 ألف بايت صارت 1,300.\n\n**إلى متى تحفظه؟** ما دمت قد تحتاج إلى إعادة الحساب، وما دام القانون يسمح. فيه أسماء وهواتف: إن طلب عميل حذف بياناته فالخام أيضاً يُنظف. اكتب مدة، مثلاً 13 شهراً، ودالة تحذف ما قبلها.',
        'The raw data is your only proof of what arrived. It has four rules:\n\n- **As it came:** keep the `response.content`, and not the dictionary that you made of it. Reading and writing again loses how numbers were written, and the order of the fields.\n- **Whole, or not there:** write to a temporary name, and then use `os.replace`. Nobody ever sees half a file.\n- **With a small note:** where it is from, when, how many bytes, and its fingerprint, a `sha256`. The note is written **last**: if it is there, the file is complete. So if the work breaks off at page 40, you know where to go on.\n- **Never written over:** what is there stays. If the source sends the day again and it looks different, that is a new version, in a new folder.\n\nThe folders go by day: `raw/orders/2026-06-01/page-001.json.gz`. Compressing saves a lot, as JSON repeats the names of its fields: 24 thousand bytes became 1,300.\n\n**How long do you keep it?** As long as you may have to work something out again, and as long as the law allows. There are names and phone numbers in it: if a customer asks for their data to be deleted, the raw room has to be cleaned, too. Write down a time, such as 13 months, and a function that deletes what is older.'),
      `import gzip
import hashlib
import json
import os
import tempfile
from datetime import datetime, timezone
from pathlib import Path

RAW = Path(tempfile.mkdtemp())


def keep(folder, name, body, source):
    """Writes one answer to the raw room, compressed, with a small note next to it. A file that is there is never changed."""
    path = folder / f"{name}.json.gz"
    note = folder / f"{name}.note.json"
    if note.exists():                                             # the note comes last, so it says: this one is complete
        return path, "kept before"
    folder.mkdir(parents=True, exist_ok=True)
    half = path.with_suffix(".half")
    half.write_bytes(gzip.compress(body, mtime=0))
    os.replace(half, path)                                        # the whole file appears at once, or not at all
    note.write_text(json.dumps({"source": source, "at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
                                "bytes": len(body), "sha256": hashlib.sha256(body).hexdigest()}), encoding="utf-8")
    return path, "new"


def read(path):
    """Gives the body back, and refuses one that is not what arrived."""
    body = gzip.decompress(path.read_bytes())
    note = json.loads(path.with_name(path.name.replace(".json.gz", ".note.json")).read_text(encoding="utf-8"))
    if hashlib.sha256(body).hexdigest() != note["sha256"]:
        raise ValueError(f"{path.name} was changed after it arrived")
    return body


folder = RAW / "orders" / "2026-06-01"
body = json.dumps([{"id": n, "city": "Riyadh", "total": "99.50"} for n in range(500)]).encode()
path, what = keep(folder, "page-001", body, "https://shop.example/api/orders?page=1")
print(what, path.name, f"{len(body):,} bytes, {path.stat().st_size:,} on the disk")
print(keep(folder, "page-001", b"something else", "again")[1], "and still the first one:", len(json.loads(read(path))), "orders")

path.write_bytes(gzip.compress(body.replace(b"99.50", b"99.00")))              # somebody "corrects" a raw file by hand
try:
    read(path)
except ValueError as error:
    print(error)`,
      B('فتح ملفاً خاماً وصحح مبلغاً «واضح الخطأ» بيده. بعد أسبوع أعيد التحميل من المتجر فعاد الرقم القديم، ولا أحد يذكر لماذا كان التقرير مختلفاً. التصحيح مكانه قاعدة في التنظيف.', 'They opened a raw file and corrected an amount that was “clearly wrong” by hand. A week later the day was loaded from the shop again, the old number was back, and nobody remembered why the report had been different. A correction belongs into a rule of the cleaning.'), { run: 1 }),
    L(B('أعد اليوم متى شئت', 'Run the day again, whenever you like'),
      B('سينقطع خطك في منتصف ليلة ما، وسيشغّله أحد ثانية. السؤال الذي يفرق بين خط جيد وسيئ: **ماذا يحدث إن عمل اليوم مرتين؟**\n\nفي المثال دالتان. الأولى تضيف، فتضاعف اليوم. والثانية **تستبدل اليوم كله**: تحذف سطوره وتكتبها، في معاملة واحدة. شغّلها عشر مرات والناتج واحد. وحين يصحح المتجر يومه ويحذف طلباً، يختفي عندك أيضاً. أما `upsert` فتُبقيه.\n\n- **وحدة العمل يوم** (أو ساعة، أو شهر): قطعة تُحذف وتُكتب كاملة.\n- في معاملة واحدة، كي لا يرى التقرير يوماً فارغاً بين الحذف والكتابة.\n- وقبل الحذف تأكد أن عندك ما تكتبه: **إجابة فارغة ليست دائماً يوماً بلا بيع.**\n\nوإن كان الجدول كبيراً جداً فالأيام أقسام (partitions) يُبدّل القسم كله، كما فعلت بملفات Parquet في الأسبوع 29. الفكرة نفسها.\n\nومتى `upsert`؟ حين يصل لك «ما تغيّر» لا «اليوم كله». وهذا درس الغد.',
        'One night your pipeline will break off in the middle, and somebody will start it again. This question tells a good one from a bad one: **what happens if a day runs twice?**\n\nThe example has two functions. The first adds, and so it doubles the day. The second **replaces the whole day**: it deletes its lines and writes them, in one transaction. Run it ten times, and the result is the same. When the shop corrects its day and takes an order back, it goes away with you, too. An upsert would keep it.\n\n- **The unit of work is a day** (or an hour, or a month): a piece that is deleted and written as a whole.\n- In one transaction, so that no report sees an empty day between the deleting and the writing.\n- Before you delete, make sure that you have something to write: **an empty answer is not always a day without sales.**\n\nIf the table is very large, the days are partitions, and a whole partition is exchanged, as you did with the Parquet files of week 29. It is the same idea.\n\nAnd when is it an upsert? When you get “what has changed”, and not “the whole day”. That is the lesson of tomorrow.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table added (day text, city text, halalas integer)")
db.execute("create table replaced (day text, city text, halalas integer)")
arrived = {"2026-06-01": [("Riyadh", 9950), ("Abha", 12000)], "2026-06-02": [("Riyadh", 3000)]}


def load_by_adding(day):
    with db:
        db.executemany("insert into added values (?, ?, ?)", [(day, *row) for row in arrived[day]])


def load_by_replacing(day):
    with db:                                                      # all of the day goes, and all of it comes: in one transaction
        db.execute("delete from replaced where day = ?", (day,))
        db.executemany("insert into replaced values (?, ?, ?)", [(day, *row) for row in arrived[day]])


for load, table in ((load_by_adding, "added"), (load_by_replacing, "replaced")):
    load("2026-06-01")
    load("2026-06-02")
    load("2026-06-01")                                            # the night broke off, so somebody starts it again
    print(table, db.execute(f"select day, count(*), sum(halalas) from {table} group by day").fetchall())

arrived["2026-06-01"].pop()                                       # the shop corrects the day: Abha was a mistake
load_by_replacing("2026-06-01")
print("corrected", db.execute("select day, count(*), sum(halalas) from replaced group by day").fetchall())`,
      B('«لن يشغّله أحد مرتين.» شغّلته الجدولة، ثم ظن الموظف المناوب أنه لم يعمل فشغّله. صار الاثنين أفضل يوم في السنة، واحتفل به الفريق حتى الظهر.', '“Nobody will run it twice.” The schedule ran it, and then the person on duty thought that it had not worked, and ran it again. Monday became the best day of the year, and the team celebrated until noon.'), { run: 1 }),
    L(B('حوّل قبل التحميل أم بعده؟', 'Transform before you load, or after?'),
      B('**ETL**: استخرج، حوّل في بايثون، ثم حمّل النظيف. **ELT**: استخرج، حمّل الخام في القاعدة كما هو، ثم حوّله هناك بـ SQL.\n\nمع قاعدة قوية صار الثاني هو الشائع. في المثال كل سطر خام نص JSON في جدول، والتنظيف `view`: سؤال مكتوب ومحفوظ. فإن وجدت خطأ فيه أصلحت السؤال، وصار كل الماضي صحيحاً، دون أن تطلب شيئاً من المتجر. وحين سأل أحد «كم طلباً كان هدية؟» كان الجواب موجوداً، ولم يخطر ببال أحد أن يحفظ هذا الحقل.\n\n| بايثون | SQL |\n|---|---|\n| قواعد معقدة: هواتف، نصوص، نداء خدمة | ربط، وتجميع، وجداول كبيرة |\n| اختبار كل قاعدة وحدها سهل | أقرب إلى البيانات، فلا تنقلها |\n\nوأكثر الخطوط الحقيقية تخلط: قواعد السطر الواحد في بايثون، والجداول الجاهزة في SQL. لا تجعلها معركة.\n\nوأنت تعرف `->>` من PostgreSQL، وهي نفسها في SQLite. وفي PostgreSQL يكون العمود `jsonb`، والسؤال البطيء `materialized view`، أو جدولاً يُبنى كل ليلة.',
        '**ETL**: extract, transform in Python, and then load what is clean. **ELT**: extract, load the raw data into the database as it is, and then transform it there, with SQL.\n\nWith a strong database, the second has become the usual one. In the example each raw line is a JSON text in a table, and the cleaning is a `view`: a question that is written down and kept. If you find a mistake in it, you correct the question, and all of the past is right, without asking the shop for anything. When somebody asked “how many orders were gifts?”, the answer was there, although nobody had thought of keeping that field.\n\n| Python | SQL |\n|---|---|\n| complicated rules: phones, texts, calling a service | joining, grouping, large tables |\n| each rule is easy to test by itself | close to the data, so you do not move it |\n\nMost real pipelines mix the two: the rules for a single line in Python, and the ready tables in SQL. Do not make a fight of it.\n\nYou know the `->>` from PostgreSQL, and it is the same in SQLite. In PostgreSQL the column is a `jsonb`, and a slow question becomes a `materialized view`, or a table that is built each night.'),
      `import json
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table raw_orders (day text, line integer, body text not null, primary key (day, line))")
answer = [{"id": 1, "total": "99.50", "city": " riyadh "}, {"id": 2, "total": "?", "city": "Abha"}, {"id": 3, "total": "40", "city": "abha"},
          {"id": 4, "total": "10", "city": "Abha", "gift": True}]
with db:
    db.executemany("insert into raw_orders values ('2026-06-01', ?, ?)", [(n, json.dumps(row)) for n, row in enumerate(answer, 1)])

# the transformation is a view: a question that is written down, and can be corrected without asking the shop again
db.execute("""
    create view clean_orders as
    select day, cast(body ->> 'id' as integer) as id, upper(substr(trim(body ->> 'city'), 1, 1)) || lower(substr(trim(body ->> 'city'), 2)) as city,
           cast(round(cast(body ->> 'total' as real) * 100) as integer) as halalas
    from raw_orders
    where body ->> 'total' glob '[0-9]*'""")
print(db.execute("select city, count(*), sum(halalas) from clean_orders group by city").fetchall())

# a month later somebody asks: how many were gifts? The answer was there all the time.
print("gifts:", db.execute("select count(*) from raw_orders where body ->> 'gift'").fetchone()[0])
print("refused:", db.execute("select line, body ->> 'total' from raw_orders where body ->> 'total' not glob '[0-9]*'").fetchall())`,
      B('كتب خمسة `view` فوق بعضها، كل واحد يقرأ الذي تحته. صار التقرير يأخذ ثلاث دقائق كلما فُتح. ما يُقرأ كثيراً يُبنى مرة كل ليلة، ويُحفظ جدولاً.', 'They wrote five views on top of each other, each reading the one below. The report now took three minutes each time that somebody opened it. What is read often is built once a night, and kept as a table.'), { run: 1 }),
    L(B('لا ساعة داخل الخط', 'No clock inside the pipeline'),
      B('ابحث في خطك عن `date.today()`. كل واحدة في الداخل عيب. الدالة الأولى في المثال تجيب عن «أمس»، فلا تستطيع أن تسألها عن الأسبوع الماضي، ولا أن تختبرها، ولا أن تعيد يوماً فاتك.\n\n**اجعل اليوم معاملاً:** `extract(day)`، و`clean(path, day)`، و`ready(day)`. والساعة تُقرأ **مرة واحدة، عند الباب**: في الأمر نفسه.\n\n```\npython night.py                      # yesterday, in Riyadh\npython night.py --day 2026-06-02     # that day, today or next year\n```\n\nوبهذا تحصل على ثلاثة أشياء مجاناً:\n\n- **إعادة الماضي:** (backfill) حلقة على الأيام، بالكود نفسه الذي يعمل كل ليلة. لا سكربت خاص للتاريخ.\n- **اختبار** بيوم ثابت.\n- **تشغيل بعد منتصف الليل** لا يغيّر الجواب: خط بدأ 23:58 وانتهى 00:03 كان سيحسب يومين مختلفين.\n\nواسأل: يوم مَن؟ يوم الرياض. والمتجر يعطي الأوقات بتوقيت UTC. حوّلها مرة واحدة، عند الدخول إلى الغرفة النظيفة، كما في الأسبوع 20.',
        'Search your pipeline for `date.today()`. Each one on the inside is a fault. The first function of the example answers for “yesterday”, so you cannot ask it about last week, cannot test it, and cannot run a day again that you missed.\n\n**Make the day a parameter:** `extract(day)`, `clean(path, day)`, `ready(day)`. The clock is read **once, at the door**: in the command itself.\n\n```\npython night.py                      # yesterday, in Riyadh\npython night.py --day 2026-06-02     # that day, today or next year\n```\n\nWith that you get three things for free:\n\n- **The past again:** this is called a backfill, a loop over the days with the same code that runs each night. No special script for the history.\n- **A test** with a fixed day.\n- **Running past midnight** does not change the answer: a pipeline that began at 23:58 and ended at 00:03 would have worked on two different days.\n\nAnd ask: the day of whom? The day of Riyadh. The shop gives its times in UTC. Turn them around once, on the way into the clean room, as in week 20.'),
      `from datetime import date, timedelta


def report_that_looks_at_the_clock(orders):
    yesterday = date.today() - timedelta(days=1)
    return sum(total for day, total in orders if day == yesterday)


def report(orders, day):
    return sum(total for when, total in orders if when == day)


def days(first, last):
    while first <= last:
        yield first
        first += timedelta(days=1)


orders = [(date(2026, 6, 1), 100), (date(2026, 6, 2), 250), (date(2026, 6, 2), 50), (date(2026, 6, 4), 70)]
print("the first one, for last week:", report_that_looks_at_the_clock(orders))
for day in days(date(2026, 6, 1), date(2026, 6, 4)):
    print(day, report(orders, day))

# the clock is read once, at the very front, in the command:
#   python night.py                      -> day = yesterday in Riyadh
#   python night.py --day 2026-06-02     -> that day, today or next year`,
      B('كان في الخط `today()` في أربعة ملفات. في ليلة تأخر فيها المتجر ساعتين، حُمّل يوم، ونُظّف يوم آخر، والتقرير عن ثالث، ولا رسالة خطأ واحدة.', 'There was a `today()` in four files of the pipeline. In a night when the shop was two hours late, one day was loaded, another was cleaned, and the report was about a third, without a single error.'), { run: 1 })
  ],
  practice: [
    P('ارسم على ورقة خطاً لبيانات تعرفها: ما المصدر؟ ما وحدة العمل؟ وما الجدول الجاهز، ومن يقرأه؟', 'Draw a pipeline on paper for data that you know: what is the source? What is the unit of work? What is the ready table, and who reads it?', 'ثلاث غرف، وسهم واحد بين كل اثنتين. وإن رسمت سهماً يعود إلى الخلف فهناك مشكلة.', 'Three rooms, and a single arrow between each two. If you drew an arrow that goes back, there is a problem.'),
    P('في المثال الأول أضف طلباً رقمه `"abc"`، وآخر بلا `city`.', 'In the first example, add an order with the number `"abc"`, and another without a `city`.', 'الأول يُرفض مع سببه. والثاني يوقف كل شيء: `KeyError`. أضفها إلى `except`.', 'The first is refused with its reason. The second stops everything: a `KeyError`. Add it to the `except`.'),
    P('في المثال الثاني احذف ورقة الصفحة (`.note.json`) وأبقِ الملف، ثم نادِ `keep` ثانية.', 'In the second example, delete the note of the page (the `.note.json`) and keep the file, and then call `keep` again.', '`new`: بلا ورقة يُعد الملف غير مكتمل، فيُكتب من جديد.', '`new`: without a note, the file counts as incomplete, and is written again.'),
    P('شغّل المثال الثالث، ثم اجعل `arrived["2026-06-02"]` قائمة فارغة ونادِ `load_by_replacing` لذلك اليوم.', 'Run the third example, make `arrived["2026-06-02"]` an empty list, and call `load_by_replacing` for that day.', 'اختفى اليوم كله بصمت. قرر ماذا تفعل بإجابة فارغة قبل أن يقررها الكود.', 'The whole day has vanished in silence. Decide what to do with an empty answer, before the code decides it.'),
    P('أصلح `view` في المثال الرابع ليقبل `"1,250.50"` أيضاً.', 'Correct the `view` of the fourth example, so that it also accepts `"1,250.50"`.', '`replace(body ->> \'total\', \',\', \'\')`، ولا سطر واحد من الخام تغيّر.', '`replace(body ->> \'total\', \',\', \'\')`, and not a single raw line has changed.'),
    P('ابحث عن `today(` و`now(` في مشروع من مشاريعك.', 'Search a project of yours for `today(` and `now(`.', 'واحدة عند الباب مقبولة. وكل ما عداها يصير معاملاً.', 'One at the door is fine. Each of the others becomes a parameter.')
  ],
  drills: [
    D(B('اكتب `replace_day(db, day, rows)`: تستبدل سطور اليوم في جدول `sales (day, sku, qty)`، وتعيد `(قبل, بعد)` عدد السطور. إن كانت `rows` فارغة وفي الجدول سطور لذلك اليوم: `ValueError` ولا يتغير شيء. وإن فشل سطر بقي اليوم القديم كما كان.', 'Write `replace_day(db, day, rows)`: it replaces the lines of a day in the table `sales (day, sku, qty)`, and returns `(before, after)`, the numbers of lines. If `rows` is empty and the table has lines for that day, it is a `ValueError`, and nothing changes. If a line fails, the old day stays as it was.'),
      `def replace_day(db, day, rows):
    db.execute("delete from sales where day = ?", (day,))
    db.commit()
    for sku, qty in rows:
        db.execute("insert into sales values (?, ?, ?)", (day, sku, qty))
    db.commit()`,
      { test: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("create table sales (day text, sku text, qty integer not null, primary key (day, sku))")
def table(): return db.execute("select * from sales order by day, sku").fetchall()
assert replace_day(db, "d1", [("A", 1), ("B", 2)]) == (0, 2)
assert replace_day(db, "d2", [("A", 9)]) == (0, 1)
assert replace_day(db, "d1", [("A", 5)]) == (2, 1)
assert table() == [("d1", "A", 5), ("d2", "A", 9)], table()
for rows, error in [([], ValueError), ([("A", 1), ("C", None)], sqlite3.IntegrityError), ([("A", 1), ("A", 2)], sqlite3.IntegrityError)]:
    try:
        replace_day(db, "d1", rows)
    except error:
        pass
    else:
        raise AssertionError(rows)
    assert not db.in_transaction, "leave no open transaction behind"
    assert table() == [("d1", "A", 5), ("d2", "A", 9)], ("the old day is gone", rows, table())
assert replace_day(db, "d3", []) == (0, 0), "a day that was empty may stay empty"` },
      [B('`with db:` تحفظ إن نجح كل ما فيها، وتتراجع إن خرج منها خطأ.', 'A `with db:` saves if everything in it worked, and goes back if an error leaves it.')],
      `def replace_day(db, day, rows):
    rows = list(rows)
    with db:
        before = db.execute("select count(*) from sales where day = ?", (day,)).fetchone()[0]
        if before and not rows:
            raise ValueError(f"{day}: {before} lines are there, and nothing arrived")
        db.execute("delete from sales where day = ?", (day,))
        db.executemany("insert into sales values (?, ?, ?)", [(day, *row) for row in rows])
    return before, len(rows)`),
    D(B('مجلد اليوم فيه صفحات خام: `page-001.json` ومعها `page-001.note.json` إن اكتملت. اكتب `state(folder, pages)`: `(done, missing)`، كقائمتي أرقام مرتبتين، حيث `pages` عدد الصفحات المتوقع. الصفحة تامة إن وُجد الاثنان. وتجاهل أي اسم آخر.', 'The folder of a day has raw pages: `page-001.json`, and with it `page-001.note.json` once it is complete. Write `state(folder, pages)`: `(done, missing)`, two sorted lists of numbers, where `pages` is how many there should be. A page is done if both are there. Leave any other name out.'),
      `from pathlib import Path

def state(folder, pages):
    done = [n for n, path in enumerate(Path(folder).glob("*.json"), 1)]
    return done, []`,
      { test: `import tempfile
folder = Path(tempfile.mkdtemp())
for name in ["page-001.json", "page-001.note.json", "page-002.json", "page-003.note.json", "page-010.json", "page-010.note.json",
             "page-004.half", "readme.json", "readme.note.json", "page-x.json", "page-x.note.json"]:
    (folder / name).write_text("{}")
got = state(folder, 11)
assert got == ([1, 10], [2, 3, 4, 5, 6, 7, 8, 9, 11]), got
assert state(folder, 1) == ([1, 10], []), "more than expected is no error here"
assert state(folder / "not yet", 2) == ([], [1, 2]), "the folder may not be there"` },
      [B('`re.fullmatch(r"page-(\\d+)\\.note\\.json", path.name)`، ثم هل توجد الصفحة نفسها؟', '`re.fullmatch(r"page-(\\d+)\\.note\\.json", path.name)`, and then: is the page itself there?'), B('`glob` على مجلد غير موجود لا تعطي شيئاً، فلا تحتاج إلى شرط.', 'A `glob` of a folder that is not there gives nothing, so you need no condition.')],
      `import re
from pathlib import Path

def state(folder, pages):
    folder, done = Path(folder), []
    for note in folder.glob("page-*.note.json"):
        match = re.fullmatch(r"page-(\\d+)\\.note\\.json", note.name)
        if match and (folder / f"page-{match[1]}.json").exists():
            done.append(int(match[1]))
    return sorted(done), [n for n in range(1, pages + 1) if n not in done]`),
    D(B('اكتب `clean(rows)`: تعيد `(good, refused)`. الجيد `(id, halalas, city)`: الرقم عدد، والمبلغ قد يكون `"1,250.50"` أو `"99 SAR"` أو `12`، ويصير هللات صحيحة، والمدينة بلا مسافات زائدة وبحرف أول كبير. المرفوض `(رقم السطر من 1, السبب)`، والسبب أحد: `no id` و`amount` و`city` بهذا الترتيب. ولا تغيّر `rows`.', 'Write `clean(rows)`: it returns `(good, refused)`. A good one is `(id, halalas, city)`: the id is a number; the amount may be `"1,250.50"`, `"99 SAR"` or `12`, and becomes whole halalas; the city has no extra spaces, and a capital letter at the start. A refused one is `(number of the line from 1, reason)`, and the reason is one of `no id`, `amount`, `city`, checked in this order. Do not change `rows`.'),
      `def clean(rows):
    good = []
    for row in rows:
        row["total"] = float(row["total"])
        good.append((int(row["id"]), int(row["total"] * 100), row["city"].title()))
    return good, []`,
      { test: `rows = [{"id": "7", "total": "1,250.50", "city": "  abu  arish "}, {"id": 8, "total": 12, "city": "ABHA"}, {"total": "5", "city": "Taif"},
        {"id": "9", "total": "?", "city": ""}, {"id": "10", "total": "19.99 SAR", "city": "taif"}, {"id": "11", "total": "5", "city": "  "},
        {"id": "12", "total": "-3", "city": "Taif"}, {"id": "x", "total": "3", "city": "Taif"}, {"id": 13, "total": None, "city": None}, {"id": 14, "total": "1.15", "city": "Hail"}]
before = [dict(row) for row in rows]
good, refused = clean(rows)
assert good == [(7, 125050, "Abu Arish"), (8, 1200, "Abha"), (10, 1999, "Taif"), (14, 115, "Hail")], good
assert refused == [(3, "no id"), (4, "amount"), (6, "city"), (7, "amount"), (8, "no id"), (9, "amount")], refused
assert rows == before, "the raw rows were changed"
assert clean([]) == ([], [])` },
      [B('المال بـ `Decimal`، فـ `int(1.15 * 100)` تعطي 114.', 'Use a `Decimal` for money, as an `int(1.15 * 100)` gives 114.'), B('المدينة: `" ".join(text.split()).title()`.', 'The city: `" ".join(text.split()).title()`.')],
      `from decimal import Decimal, InvalidOperation

def halalas(value):
    try:
        amount = Decimal(str(value).replace(",", "").removesuffix("SAR").strip()) * 100
    except InvalidOperation:
        return None
    return int(amount) if amount.is_finite() and amount >= 0 and amount == int(amount) else None

def clean(rows):
    good, refused = [], []
    for line, row in enumerate(rows, 1):
        number, amount = str(row.get("id", "")), halalas(row.get("total"))
        city = " ".join(str(row.get("city") or "").split()).title()
        if not number.isdecimal():
            refused.append((line, "no id"))
        elif amount is None:
            refused.append((line, "amount"))
        elif not city:
            refused.append((line, "city"))
        else:
            good.append((int(number), amount, city))
    return good, refused`),
    D(B('المكان: جدول `raw_orders (day, body)`، وكل `body` نص JSON فيه `id` و`city` و`items`: قائمة من `{sku, qty, price}` والسعر بالهللات. اكتب `VIEW`: أمر SQL يصنع `view` اسمه `daily` بالأعمدة `day, city, orders, halalas`، بالمدينة بحروف صغيرة بلا مسافات. طلب بلا أصناف يُعد، ومبلغه 0.', 'There is a table `raw_orders (day, body)`, where each `body` is a JSON text with `id`, `city` and `items`: a list of `{sku, qty, price}`, with the price in halalas. Write `VIEW`: an SQL command that makes a view called `daily` with the columns `day, city, orders, halalas`, with the city in small letters and without spaces around it. An order without items counts, with an amount of 0.'),
      `VIEW = """
create view daily as
select day, body ->> 'city' as city, count(*) as orders, 0 as halalas
from raw_orders
group by day, body ->> 'city'
"""`,
      { test: `import json, sqlite3
db = sqlite3.connect(":memory:")
db.execute("create table raw_orders (day text, body text)")
def order(day, id, city, *items): db.execute("insert into raw_orders values (?, ?)", (day, json.dumps({"id": id, "city": city, "items": [dict(zip(("sku", "qty", "price"), i)) for i in items]})))
order("d1", 1, "Abha", ("A", 2, 500), ("B", 1, 250))
order("d1", 2, " ABHA ", ("A", 1, 500))
order("d1", 3, "Taif")
order("d2", 4, "abha", ("C", 3, 100))
db.execute(VIEW)
def daily(): return db.execute("select day, city, orders, halalas from daily order by day, city").fetchall()
assert daily() == [("d1", "abha", 2, 1750), ("d1", "taif", 1, 0), ("d2", "abha", 1, 300)], daily()
order("d2", 5, "abha", ("C", 1, 100))
assert daily()[-1] == ("d2", "abha", 2, 400), "a view follows the raw table"` },
      [B('`json_each(body, \'$.items\')` تعطي سطراً لكل صنف. ومعها `left join ... on true` كي لا يضيع طلب بلا أصناف.', 'A `json_each(body, \'$.items\')` gives one line for each item. Use a `left join ... on true` with it, so that an order without items is not lost.'), B('الطلب ذو الصنفين يصير سطرين: `count(distinct body ->> \'id\')`، و`item.value ->> \'qty\'`.', 'An order with two items becomes two lines: `count(distinct body ->> \'id\')`, and `item.value ->> \'qty\'`.')],
      `VIEW = """
create view daily as
select day, lower(trim(body ->> 'city')) as city, count(distinct body ->> 'id') as orders,
       coalesce(sum((item.value ->> 'qty') * (item.value ->> 'price')), 0) as halalas
from raw_orders left join json_each(body, '$.items') as item on true
group by day, lower(trim(body ->> 'city'))
"""`),
    D(B('اكتب `backfill(run, days)`: تنادي `run(day)` لكل يوم بالترتيب. إن فشل يوم فأكمل ما بعده، وأعد `(done, failed)`: قائمة الأيام، وقاموس من اليوم إلى نص الخطأ. لكن إن فشلت **ثلاثة أيام متتالية** فتوقف، فالمشكلة ليست في اليوم. و`KeyboardInterrupt` تخرج كما هي.', 'Write `backfill(run, days)`: it calls `run(day)` for each day, in order. If a day fails, go on with the next, and return `(done, failed)`: a list of days, and a dictionary from the day to the text of its error. But if **three days in a row** fail, stop, as the problem is not in the day. A `KeyboardInterrupt` leaves as it is.'),
      `def backfill(run, days):
    done, failed = [], {}
    for day in days:
        try:
            run(day)
            done.append(day)
        except:
            failed[day] = "failed"
    return done, failed`,
      { test: `calls = []
def runner(bad, stop=None):
    def run(day):
        calls.append(day)
        if day == stop:
            raise KeyboardInterrupt
        if day in bad:
            raise ValueError(f"no data for {day}")
    return run
assert backfill(runner({2, 4, 5}), range(1, 8)) == ([1, 3, 6, 7], {2: "no data for 2", 4: "no data for 4", 5: "no data for 5"})
calls.clear()
done, failed = backfill(runner(set(range(3, 100))), iter(range(1, 50)))
assert (done, sorted(failed), calls) == ([1, 2], [3, 4, 5], [1, 2, 3, 4, 5]), "the server is down: do not ask 47 times"
try:
    backfill(runner(set(), stop=2), [1, 2, 3])
except KeyboardInterrupt:
    pass
else:
    raise AssertionError("Ctrl+C must stop it")
assert backfill(runner(set()), []) == ([], {})` },
      [B('`except Exception`، لا `except:` وحدها، فالثانية تبتلع Ctrl+C.', 'Write `except Exception`, and not a bare `except:`, which swallows a Ctrl+C.'), B('عدّاد يعود إلى صفر مع كل نجاح.', 'A counter that goes back to zero with each success.')],
      `def backfill(run, days):
    done, failed, in_a_row = [], {}, 0
    for day in days:
        try:
            run(day)
        except Exception as error:
            failed[day] = str(error)
            in_a_row += 1
            if in_a_row == 3:
                break
        else:
            done.append(day)
            in_a_row = 0
    return done, failed`)
  ],
  code: [
    C(B('استبدال يوم كامل في PostgreSQL، حتى لو كبر', 'Replacing a whole day in PostgreSQL, even a large one'), `"""load.py: replaces one day in a live PostgreSQL table. Readers see the old day until the commit, and then the new one."""
from datetime import date

import psycopg


def replace_day(conn: psycopg.Connection, day: date, rows: list[tuple], allow_empty: bool = False) -> tuple[int, int]:
    """rows: (id, city, halalas). Gives (lines before, lines now)."""
    if not rows and not allow_empty:
        raise ValueError(f"{day}: nothing arrived, so the old day stays")
    with conn.transaction():
        # two runs of the same day wait for each other here, and not somewhere in the middle
        conn.execute("select pg_advisory_xact_lock(hashtext('orders'), %s)", (day.toordinal(),))
        before = conn.execute("delete from orders where day = %s", (day,)).rowcount
        with conn.cursor().copy("copy orders (day, id, city, halalas) from stdin") as copy:
            for row in rows:
                copy.write_row((day, *row))
    return before, len(rows)`, { show: 1 }),
    C(B('باب الأمر: يوم واحد، أو مدى من الأيام', 'The door of the command: a day, or a range of days'), `"""night.py: the only place that looks at the clock."""
import argparse
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo


def wanted_days(argv, now=None):
    parser = argparse.ArgumentParser(prog="night.py", description="Loads the orders of a day. Running it again does no harm.")
    parser.add_argument("--day", type=date.fromisoformat, help="only this day, such as 2026-06-01")
    parser.add_argument("--from", dest="first", type=date.fromisoformat, help="from this day until yesterday, or until --to")
    parser.add_argument("--to", dest="last", type=date.fromisoformat)
    args = parser.parse_args(argv)
    if args.day and (args.first or args.last) or args.last and not args.first:
        parser.error("use --day, or --from with --to")

    yesterday = (now or datetime.now(ZoneInfo("Asia/Riyadh"))).date() - timedelta(days=1)
    first, last = args.day or args.first or yesterday, args.day or args.last or yesterday
    if last > yesterday or first > last:
        parser.error(f"{first} to {last}: the last complete day is {yesterday}")
    return [first + timedelta(days=n) for n in range((last - first).days + 1)]


now = datetime(2026, 6, 5, 0, 30, tzinfo=ZoneInfo("Asia/Riyadh"))              # in the program: leave it out
for argv in ([], ["--day", "2026-06-02"], ["--from", "2026-06-02"], ["--from", "2026-05-30", "--to", "2026-06-01"]):
    print(argv, [day.isoformat() for day in wanted_days(argv, now)])`)
  ],
  words: [
    W('data pipeline', 'خط بيانات: خطوات تنقل البيانات وتجهزها وحدها', 'steps that bring data from a source to a table by themselves', 'The data pipeline runs at two in the morning.'),
    W('raw data', 'بيانات خام: كما وصلت من المصدر', 'data just as the source sent it', 'Never correct raw data by hand.'),
    W('downstream', 'ما يأتي بعدك في الخط ويعتمد عليك', 'what comes after you in the pipeline and depends on you', 'Two reports downstream read this table.'),
    W('upstream', 'ما يأتي قبلك في الخط وتعتمد عليه', 'what comes before you in the pipeline', 'The mistake was upstream, in the shop itself.'),
    W('partition', 'قسم من جدول كبير، مثل يوم واحد', 'one part of a large table, such as a single day', 'We replace one partition each night.'),
    W('to reprocess', 'يعيد معالجة بيانات سبق أن عولجت', 'to run data through the pipeline again', 'We reprocessed three weeks from the raw files.')
  ],
  read: [
    R('Google SRE Workbook: Data Processing Pipelines', 'https://sre.google/workbook/data-processing/', 'اقرأ قسم Pipeline Best Practices. وتجاوز أمثلة الشركات الكبيرة.', 'Read the part “Pipeline Best Practices”, and skip the examples of large companies.'),
    R('SQLite: JSON Functions', 'https://www.sqlite.org/json1.html', 'الأقسام عن ->> وjson_each.', 'The parts on ->> and json_each.')
  ],
  challenge: B('ابدأ خطاً حقيقياً: خذ مصدراً عاماً تعرفه (مثل أسعار صرف أو طقس مدينة)، واحفظ خام سبعة أيام، ثم ابنِ منه جدولاً نظيفاً وآخر جاهزاً. احذف الجدولين، وأعد بناءهما من الخام وحده، وقارن.',
    'Start a real pipeline: take a public source that you know (such as exchange rates, or the weather of a city), keep the raw data of seven days, and build a clean table and a ready one from it. Delete both, build them again from the raw data alone, and compare.'),
  quiz: [
    Q(B('لماذا يُحفظ الخام كما وصل؟', 'Why is raw data kept as it came?'), [B('لنعيد الحساب بعد إصلاح خطأ', 'To work it out again after a mistake is fixed'), B('لأن قراءته أسرع من قراءة الجدول', 'Because reading a file is faster than reading a table'), B('ليقرأه المدير مباشرة', 'So that the manager can read it directly'), B('لأن القاعدة لا تقبل JSON', 'Because databases do not accept JSON')], B('المصدر قد لا يعطيك الماضي ثانية. ومعه تصلح التنظيف، وتبني كل شيء من جديد.', 'The source may not give you the past again. With it, you correct the cleaning, and build everything anew.')),
    Q(B('عمل يوم الإثنين مرتين، والمبيعات تضاعفت. ما العلاج في الكود؟', 'Monday ran twice, and the sales are doubled. What is the cure in the code?'), [B('استبدال اليوم كله في معاملة', 'Replace the whole day in one transaction'), B('رسالة تمنع الناس من تشغيله', 'A message that tells people not to run it'), B('حذف المكرر من التقرير كل صباح', 'Remove what is double from the report each morning'), B('تشغيله في وقت متأخر أكثر', 'Run it later in the night')], B('سيعمل مرتين يوماً ما. اجعل المرة الثانية بلا أثر.', 'It will run twice some day. Make the second time harmless.')),
    Q(B('حذفت يوماً لتكتبه من جديد، وجاءت إجابة المتجر فارغة. ما الأفضل؟', 'You are about to delete a day and write it anew, and the answer of the shop is empty. What is best?'), [B('أتوقف قبل الحذف، وأنبّه', 'Stop before the deleting, and say so'), B('أحذف اليوم، فلا بيع فيه', 'Delete the day, as nothing was sold'), B('أكتب صفراً لكل مدينة', 'Write a zero for each city'), B('أنسخ أرقام اليوم السابق', 'Copy the numbers of the day before')], B('الفراغ في الغالب عطل عند المصدر. واليوم القديم أفضل من لا شيء.', 'Emptiness is mostly a fault of the source. The old day is better than nothing.')),
    Q(B('أين تُقرأ الساعة في خط جيد؟', 'Where does a good pipeline read the clock?'), [B('مرة واحدة، في الأمر عند البداية', 'Once, in the command at the start'), B('في كل دالة تحتاج إلى تاريخ اليوم', 'In each function that needs the day'), B('في القاعدة، داخل كل سؤال', 'In the database, in each question'), B('في اسم كل ملف خام فقط', 'Only in the name of each raw file')], B('ثم يمر اليوم معاملاً. فتعيد الماضي وتختبر بالكود نفسه.', 'Then the day travels as a parameter. So you run the past again, and test, with the same code.')),
    Q(B('في ELT، متى يحدث التحويل؟', 'With ELT, when does the transformation happen?'), [B('في القاعدة، بعد تحميل الخام', 'In the database, after the raw data is loaded'), B('في بايثون، قبل التحميل', 'In Python, before the loading'), B('عند المصدر، قبل الإرسال', 'At the source, before it is sent'), B('في التقرير، كلما فتحه أحد', 'In the report, each time that somebody opens it')], B('الحروف بترتيبها: استخرج، حمّل، ثم حوّل. فيبقى الخام في القاعدة وتُسأل عنه أسئلة جديدة.', 'The letters stand in their order: extract, load, and then transform. So the raw data stays in the database, and can be asked new questions.')),
    Q(B('لماذا تُكتب ورقة الملف (`.note.json`) بعد الملف لا قبله؟', 'Why is the note of a file (`.note.json`) written after the file, and not before it?'), [B('وجودها يعني أن الملف اكتمل', 'If it is there, the file is complete'), B('لأنها أصغر من الملف', 'Because it is smaller than the file'), B('ليكون تاريخها أحدث من تاريخه', 'So that its date is newer than that of the file'), B('لأن البصمة تأخذ وقتاً', 'Because the fingerprint takes time')], B('لو انقطع العمل بينهما كان هناك ملف بلا ورقة، ونعرف أنه لا يُوثق به.', 'If the work breaks off between the two, there is a file without a note, and we know not to trust it.')),
    T(B('ماذا يطبع هذا؟\n\n```\ntable = {"d1": [5, 5]}\nfor _ in range(3):\n    table["d1"] = [1, 2]\nprint(sum(table["d1"]))\n```', 'What does this print?\n\n```\ntable = {"d1": [5, 5]}\nfor _ in range(3):\n    table["d1"] = [1, 2]\nprint(sum(table["d1"]))\n```'), ['3'], B('الاستبدال ثلاث مرات مثله مرة واحدة. ولو كانت إضافة لكان 19.', 'Replacing three times is the same as once. With adding it would be 19.'), null, 'table = {"d1": [5, 5]}\nfor _ in range(3):\n    table["d1"] = [1, 2]\nprint(sum(table["d1"]))'),
    T(B('أكمل: الملف الكامل يظهر دفعة واحدة: ‏`os.____(half, path)`', 'Complete it: the whole file appears at once: `os.____(half, path)`'), ['replace'], B('تعمل على Windows ولينكس، وتكتب فوق الموجود. أما os.rename فتفشل على Windows إن وُجد الاسم.', 'It works on Windows and Linux, and writes over what is there. An os.rename fails on Windows if the name exists.')),
    O(B('رتّب رحلة طلب من المتجر إلى المدير.', 'Put the journey of an order in order, from the shop to the manager.'), [B('إجابة المتجر تُحفظ كما هي', 'The answer of the shop is kept as it is'), B('كل سطر يُفحص وتُضبط أنواعه', 'Each line is checked, and gets its types'), B('يُستبدل اليوم في جدول الطلبات', 'The day is replaced in the table of orders'), B('يُبنى مجموع كل مدينة', 'The sum of each city is built')], B('كل خطوة تقرأ من التي قبلها فقط، فتستطيع أن تبدأ من أي منها.', 'Each step reads only from the one before it, so you can begin with any of them.'))
  ]
};
