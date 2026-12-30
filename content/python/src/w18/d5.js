// Python week 18, day 5 — files in and out, and the life of a database: loading a CSV with a list of refused rows, reports to CSV, JSON and Excel, backups, several writers, tests in memory, and when to move to Postgres.
// Checked 2026-12-29 on Python 3.14 with its own sqlite3 and openpyxl 3.1.5; the two-writers example was run by hand. The Postgres notes follow its manual and were not run here.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من الملفات وإليها، وحياة القاعدة', 'In from files, out to files, and the life of a database'),
  goal: B('تحمل ملفاً وسخاً إلى القاعدة وتعرف ما رُفض ولماذا، وتخرج تقارير يفتحها غيرك، وتحفظ نسخاً تعمل حقاً، وتعرف متى تنتقل إلى Postgres.',
    'You load a dirty file into the database and know what was refused and why, you give out reports that others can open, you keep backups that really work, and you know when to move to Postgres.'),
  learn: [
    L(B('من CSV إلى القاعدة', 'From CSV into the database'),
      B('كل ما تعلمته في الأسبوع العاشر يعود: الملف وسخ، والقاعدة صارمة. والطريق:\n\n1. **اقرأ** بـ `DictReader`، صفاً صفاً.\n2. **نظّف** كل صف في دالة واحدة `clean(row)`: ترتب المسافات، وتحول السعر إلى هللات، والتاريخ إلى `2027-01-04`، أو ترفع `ValueError` فيها السبب.\n3. **افصل**: ما نجح في قائمة، وما فشل في قائمة أخرى مع رقم سطره وسببه.\n4. **قرر**: إذا زاد المرفوض على الحد، فالمشكلة في الملف كله. لا تحمل شيئاً.\n5. **أدخل** كل الناجح في معاملة واحدة، بـ upsert ليصلح التشغيل الثاني.\n6. **أخبر**: كم دخل، وكم رُفض، وأين.\n\nولماذا لا توقف الملف كله لأجل صف واحد؟ لأن أحداً لن يصلح ملفاً فيه 5000 صف قبل أن يعمل. ولماذا لا تتجاهل المرفوض؟ لأنه بيع ضاع من التقرير.\n\nو`executemany` تقبل مولداً أيضاً، فملف من مليون صف لا يحتاج إلى الذاكرة.',
        'All that you learned in week 10 comes back: the file is dirty, and the database is strict. The road:\n\n1. **Read** with a `DictReader`, row by row.\n2. **Clean** each row in one function, `clean(row)`: it puts the spaces right, turns the price into halalas and the date into `2027-01-04`, or raises a `ValueError` with the reason.\n3. **Separate**: those that passed in one list, and those that failed in another, with the line number and the reason.\n4. **Decide**: if too many are refused, the trouble is in the whole file. Load nothing.\n5. **Insert** all the good ones in one transaction, with an upsert so that a second run is fine.\n6. **Tell**: how many got in, how many were refused, and where.\n\nWhy not stop the whole file for one row? Because nobody will repair a file of 5000 rows before work can go on. And why not ignore the refused ones? Because each is a sale that is lost from the report.\n\n`executemany` takes a generator too, so a file of a million rows does not need the memory.'),
      `import csv
import io
import sqlite3
from datetime import datetime
from decimal import Decimal, InvalidOperation

FILE = """number,date,customer,total
7,04/01/2027, Sara ,"1,250.50"
8,05/01/2027,Omar,90
9,31/02/2027,Huda,40
10,06/01/2027,,12
11,06/01/2027,Sami,free
"""

def clean(row):
    name = " ".join(row["customer"].split())
    if not name:
        raise ValueError("no customer")
    day = datetime.strptime(row["date"], "%d/%m/%Y").date().isoformat()
    try:
        halalas = int((Decimal(row["total"].replace(",", "")) * 100).to_integral_value())
    except InvalidOperation:
        raise ValueError(f"{row['total']!r} is not an amount") from None
    return int(row["number"]), day, name, halalas

def load(db, file, most_refused=0.7):
    good, refused = [], []
    reader = csv.DictReader(file)
    for row in reader:
        try:
            good.append(clean(row))
        except ValueError as e:
            refused.append(f"line {reader.line_num}: {e}")
    if len(refused) > most_refused * (len(good) + len(refused)):
        raise ValueError(f"{len(refused)} rows refused, so nothing was loaded: {refused[0]}")
    with db:
        db.executemany("""INSERT INTO orders VALUES (?, ?, ?, ?) ON CONFLICT (number)
                          DO UPDATE SET day = excluded.day, customer = excluded.customer, halalas = excluded.halalas""", good)
    return len(good), refused

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (number INTEGER PRIMARY KEY, day TEXT NOT NULL, customer TEXT NOT NULL, halalas INTEGER NOT NULL)")
for _ in range(2):                                     # the second time changes nothing
    count, refused = load(db, io.StringIO(FILE))
print(count, "loaded;", *refused, sep="\\n  ")
print(db.execute("SELECT * FROM orders").fetchall())`,
      B('`int(float("1250.35") * 100)` تعطي 125034. هللة ضاعت، وسيبحث المحاسب عنها يوماً. من النص إلى `Decimal` ثم إلى الهللات.', '`int(float("1250.35") * 100)` gives 125034. A halala is lost, and the accountant will look for it for a day. Go from the text to a `Decimal`, and then to halalas.'), { run: 1 }),
    L(B('من القاعدة إلى الناس', 'From the database to people'),
      B('لا أحد يفتح `shop.db`. الناس يريدون Excel، والبرامج تريد JSON.\n\n- **أسماء الأعمدة** تأتي من السؤال: `[c[0] for c in cursor.description]`. فاكتب `AS` بأسماء يفهمها القارئ، ويصلح الكود لكل تقرير.\n- **CSV لـ Excel**: افتح الملف بـ `encoding="utf-8-sig"` و`newline=""`، وإلا ظهرت العربية رموزاً (الأسبوع العاشر).\n- **Excel**: `openpyxl`، بعنوان ثابت وعرض مناسب (الأسبوع 11).\n- **JSON**: `[dict(row) for row in ...]` مع `sqlite3.Row`.\n\n**والمبلغ:** في القاعدة هللات. حوّله مرة واحدة، في السؤال `halalas / 100.0 AS total`، أو عند الكتابة. ومن نسيها أرسل تقريراً مبيعاته مئة ضعف.\n\n**والسؤال في ملفه:** ضع كل تقرير في `reports/monthly.sql` واقرأه بـ `read_text()`. يراجعه من يعرف SQL ولا يعرف بايثون، وتجربه في أي أداة.\n\nواكتب في التقرير متى صُنع وعن أي مدة، فالورقة تعيش بعد اليوم.',
        'Nobody opens `shop.db`. People want Excel, and programs want JSON.\n\n- **The names of the columns** come from the question: `[c[0] for c in cursor.description]`. So write `AS` with names that the reader understands, and the code works for every report.\n- **A CSV for Excel**: open the file with `encoding="utf-8-sig"` and `newline=""`, or Arabic shows as strange signs (week 10).\n- **Excel**: `openpyxl`, with a fixed heading and a fitting width (week 11).\n- **JSON**: `[dict(row) for row in ...]` with `sqlite3.Row`.\n\n**The amount:** the database has halalas. Convert once, in the question, `halalas / 100.0 AS total`, or when you write. Whoever forgets it sends out a report with a hundred times the sales.\n\n**The question in its own file:** put each report in `reports/monthly.sql`, and read it with `read_text()`. Someone who knows SQL and no Python can check it, and you can try it in any tool.\n\nWrite in the report when it was made and for which time, as a paper lives on after today.'),
      `import csv
import io
import json
import sqlite3

db = sqlite3.connect(":memory:")
db.row_factory = sqlite3.Row
db.executescript("""CREATE TABLE orders (id INTEGER PRIMARY KEY, day TEXT, customer TEXT, halalas INTEGER);
INSERT INTO orders (day, customer, halalas) VALUES ('2027-01-04', 'سارة', 125050), ('2027-01-05', 'Omar, Sons', 9000);""")

REPORT = "SELECT day AS date, customer, halalas / 100.0 AS total_sar FROM orders WHERE day >= ? ORDER BY day"

def to_csv(db, sql, values, file):
    cursor = db.execute(sql, values)
    writer = csv.writer(file)
    writer.writerow(column[0] for column in cursor.description)
    writer.writerows(cursor)                             # row by row, also for a million

def to_json(db, sql, values):
    return json.dumps([dict(row) for row in db.execute(sql, values)], ensure_ascii=False)

page = io.StringIO(newline="")                           # on disk: open("report.csv", "w", encoding="utf-8-sig", newline="")
to_csv(db, REPORT, ("2027-01-01",), page)
print(page.getvalue().replace("\\r", ""))
print(to_json(db, REPORT, ("2027-01-05",)))`,
      B('`print(rows)` ثم نسخ الناتج إلى Excel. تنكسر الأسماء التي فيها فاصلة، ويضيع الصفر من أول رقم الهاتف. دع `csv` تكتب.', '`print(rows)`, and then copying the result into Excel. Names with a comma break, and the zero at the start of a phone number is lost. Let `csv` do the writing.'), { run: 1 }),
    L(B('نسخة احتياطية تعمل', 'A backup that works'),
      B('قاعدة SQLite ملف واحد، فلماذا لا ننسخه؟ لأن أحداً قد يكتب فيه وأنت تنسخ، فتخرج نسخة نصفها قديم ونصفها جديد. ومعه أحياناً ملفان بجانبه (`-wal` و`-journal`) فيهما آخر ما كُتب.\n\n**الطريق الصحيح:**\n\n```\nwith closing(sqlite3.connect("backup.db")) as target:\n    db.backup(target)\n```\n\nأو جملة واحدة: `VACUUM INTO \'backup.db\'`. كلاهما يعمل والبرنامج مفتوح.\n\n**ونسخة لم تجرب فتحها ليست نسخة:**\n\n- `PRAGMA integrity_check` تعيد `ok`.\n- عدد الصفوف معقول.\n- ومرة في الشهر: افتح البرنامج على النسخة.\n\n**وثلاث عادات:** اسم فيه التاريخ، ومكان آخر غير الجهاز نفسه، وحذف القديم بعد عدد تختاره. ونسخة قبل كل ترقية وقبل كل تحميل كبير.\n\nوالنسخة فيها كل بيانات عملائك. فمكانها محمي مثل الأصل.',
        'An SQLite database is one file, so why not copy it? Because someone may write to it while you copy, and you get a copy that is half old and half new. Sometimes there are two files next to it (`-wal` and `-journal`) with the last things that were written.\n\n**The right way:**\n\n```\nwith closing(sqlite3.connect("backup.db")) as target:\n    db.backup(target)\n```\n\nOr in one statement: `VACUUM INTO \'backup.db\'`. Both work while the program is open.\n\n**A backup that you never tried to open is no backup:**\n\n- `PRAGMA integrity_check` returns `ok`.\n- The number of rows makes sense.\n- Once a month: open the program on the copy.\n\n**Three habits:** a name with the date in it, a place other than the same computer, and deleting the old ones after a number that you choose. And a backup before each migration, and before each large load.\n\nThe backup holds all the data of your customers. So its place is guarded like the original.'),
      `import sqlite3
import tempfile
from contextlib import closing
from datetime import datetime
from pathlib import Path

def backup(db, folder, now=datetime.now, keep=3):
    """A checked copy with the time in its name. The oldest ones go."""
    folder = Path(folder)
    path = folder / f"shop-{now():%Y-%m-%d-%H%M%S}.db"
    with closing(sqlite3.connect(path)) as target:
        db.backup(target)
        result = target.execute("PRAGMA integrity_check").fetchone()[0]
    if result != "ok":
        path.unlink()
        raise RuntimeError(f"the backup is broken: {result}")
    for old in sorted(folder.glob("shop-*.db"))[:-keep]:
        old.unlink()
    return path

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, total INTEGER)")
with tempfile.TemporaryDirectory() as folder:
    for day in range(1, 6):
        with db:
            db.execute("INSERT INTO orders (total) VALUES (?)", (day * 100,))
        last = backup(db, folder, now=lambda: datetime(2027, 1, day, 23))
    print([p.name for p in sorted(Path(folder).iterdir())])
    with closing(sqlite3.connect(last)) as copy:
        print(copy.execute("SELECT COUNT(*), SUM(total) FROM orders").fetchone())`,
      B('نسخ تلقائية منذ سنة، ويوم الحاجة: الملفات كلها حجمها صفر. جرّب الاستعادة اليوم، لا يوم المصيبة.', 'Automatic backups for a year, and on the day of need all of the files have a size of zero. Try to restore today, and not on the bad day.'), { run: 1 }),
    L(B('حين يكتب اثنان معاً', 'When two write at once'),
      B('SQLite تسمح لكثيرين بالقراءة، ول**كاتب واحد** في اللحظة. والثاني ينتظر، ثم يرى `database is locked`.\n\n**ما الذي تفعله؟**\n\n- **`sqlite3.connect(path, timeout=10)`**: انتظر حتى عشر ثوان. القيمة البديلة خمس.\n- **معاملات قصيرة**: اجلب من الشبكة أولاً، ثم افتح المعاملة واكتب. معاملة فيها انتظار تحجز الجميع.\n- **`PRAGMA journal_mode = WAL`** مرة واحدة للملف: فلا يوقف الكاتب القارئين ولا يوقفونه. مناسب لموقع صغير مع برنامج يكتب.\n- **لا تضع الملف على مجلد مشترك في الشبكة** ليكتب فيه أكثر من جهاز. القفل لا يعمل هناك كما يجب، وقد يتلف الملف.\n\nوهذا يكفي لأكثر مما يظن الناس: برنامج واحد يكتب مئات المرات في الثانية، وموقع صغير يقرأ منه.\n\nجرّب المثال على جهازك: اتصالان في برنامج واحد يكفيان لترى القفل.',
        'SQLite lets many read, and **one writer** at a time. The second waits, and then sees `database is locked`.\n\n**What do you do?**\n\n- **`sqlite3.connect(path, timeout=10)`**: wait for up to ten seconds. The default is five.\n- **Short transactions**: fetch from the network first, and then open the transaction and write. A transaction with waiting in it holds everyone up.\n- **`PRAGMA journal_mode = WAL`**, once for the file: the writer does not stop the readers, and they do not stop the writer. It suits a small website next to a program that writes.\n- **Do not put the file on a shared network folder** for several computers to write to. Locking does not work there as it should, and the file may be damaged.\n\nThis is enough for more than people think: one program that writes hundreds of times a second, and a small website that reads from it.\n\nTry the example on your computer: two connections in one program are enough to see the lock.'),
      `import sqlite3
from pathlib import Path

path = Path("two_writers.db")
path.unlink(missing_ok=True)
a = sqlite3.connect(path, timeout=0.2)
b = sqlite3.connect(path, timeout=0.2)
print(a.execute("PRAGMA journal_mode = WAL").fetchone()[0])          # wal
with a:
    a.execute("CREATE TABLE notes (text TEXT)")

a.execute("INSERT INTO notes VALUES ('from a')")                     # a transaction is open, not saved
print("b reads:", b.execute("SELECT COUNT(*) FROM notes").fetchone()[0])   # b reads: 0
try:
    b.execute("INSERT INTO notes VALUES ('from b')")
except sqlite3.OperationalError as e:
    print("b writes:", e)                                            # b writes: database is locked
a.commit()
with b:
    b.execute("INSERT INTO notes VALUES ('from b')")                 # now it is free
print("b reads:", b.execute("SELECT COUNT(*) FROM notes").fetchone()[0])   # b reads: 2
a.close(); b.close()
for name in path.parent.glob("two_writers.db*"):
    name.unlink()`,
      B('معاملة تفتح، ثم `requests.get` لكل صف، ثم `commit` بعد دقيقتين. كل من يكتب ينتظر الموقع البعيد. اجمع أولاً، ثم اكتب.', 'A transaction opens, then there is a `requests.get` for each row, and a `commit` two minutes later. Everyone who writes waits for that far site. Gather first, and then write.'), {}),
    L(B('الفحوص، ومتى Postgres؟', 'Tests, and when is it time for Postgres?'),
      B('**الفحوص على `:memory:`**: قاعدة جديدة لكل فحص في لحظة، بالجداول نفسها. فاجعل كل دالة تأخذ `db` من الخارج، ولا تفتح `shop.db` في داخلها.\n\n**ابق على SQLite** إذا كان برنامج واحد يكتب، على جهاز واحد. أدوات المكتب، والبرامج المجدولة، والمواقع الصغيرة، وتطبيقات الهاتف.\n\n**وانتقل إلى PostgreSQL** إذا:\n\n- كتبت برامج كثيرة من أجهزة مختلفة.\n- احتجت إلى صلاحيات: هذا يقرأ فقط، وذاك لا يرى الرواتب.\n- تعمل مع n8n في أكثر من نسخة، أو مع فريق.\n\n**وما تعلمته ينتقل كله تقريباً**: `SELECT` و`JOIN` و`WITH` والنوافذ وupsert والمعاملات. وما يختلف: أنواع حقيقية (`date` و`numeric` و`boolean`)، والعلامة في مكتبة psycopg هي `%s` بدل `?`، والأعمدة لا تقبل نوعاً آخر أبداً.\n\n**وماذا عن ORM؟** SQLAlchemy تكتب SQL عنك وتعطيك كائنات. مفيدة في مشروع كبير. لكن من لا يفهم السؤال الذي كتبته لا يستطيع أن يصلحه. فابدأ من هنا.',
        '**Tests on `:memory:`**: a new database for each test in a moment, with the same tables. So let each function take the `db` from outside, and never open `shop.db` inside it.\n\n**Stay with SQLite** if one program writes, on one computer. That is office tools, scheduled programs, small websites and phone apps.\n\n**Move to PostgreSQL** if:\n\n- Many programs write from different computers.\n- You need permissions: this one only reads, and that one does not see the salaries.\n- You run n8n in more than one copy, or work with a team.\n\n**Nearly all that you learned moves with you**: `SELECT`, `JOIN`, `WITH`, windows, upserts and transactions. What differs: real types (`date`, `numeric` and `boolean`), the sign in the psycopg library is `%s` in place of `?`, and columns never take another type.\n\n**What about an ORM?** SQLAlchemy writes the SQL for you, and gives you objects. It is useful in a large project. But whoever does not understand the question that it wrote cannot repair it. So start here.'),
      `import sqlite3

SCHEMA = "CREATE TABLE stock (sku TEXT PRIMARY KEY, quantity INTEGER NOT NULL CHECK (quantity >= 0)) STRICT"

def take(db, sku, quantity):
    """The function under test: it gets the database from outside."""
    with db:
        if db.execute("UPDATE stock SET quantity = quantity - ? WHERE sku = ?", (quantity, sku)).rowcount == 0:
            raise KeyError(sku)

def fresh(**stock):
    db = sqlite3.connect(":memory:")
    db.execute(SCHEMA)
    with db:
        db.executemany("INSERT INTO stock VALUES (?, ?)", stock.items())
    return db

def test_take():
    db = fresh(PEN=5)
    take(db, "PEN", 5)
    assert db.execute("SELECT quantity FROM stock").fetchone()[0] == 0

def test_never_below_zero():
    db = fresh(PEN=5)
    try:
        take(db, "PEN", 6)
    except sqlite3.IntegrityError:
        assert db.execute("SELECT quantity FROM stock").fetchone()[0] == 5
    else:
        raise AssertionError("went below zero")

def test_unknown_product():
    try:
        take(fresh(), "CUP", 1)
    except KeyError:
        return
    raise AssertionError("no error")

for test in (test_take, test_never_below_zero, test_unknown_product):
    test()
    print("ok", test.__name__)`,
      B('الفحوص تعمل على `shop.db` الحقيقية «لأنها موجودة». أول فحص فيه `DELETE` يحذف طلبات عملائك.', 'Tests that run on the real `shop.db` “because it is there”. The first test with a `DELETE` in it deletes the orders of your customers.'), { run: 1 })
  ],
  practice: [
    P('أضف إلى `FILE` سطراً رقمه 7 من جديد بمبلغ آخر. ما الذي بقي؟', 'Add another line with number 7 and another amount to `FILE`. Which one stays?', 'الأخير، بصمت. هل هذا ما تريد؟ أم يجب أن يظهر رقم مكرر في المرفوض؟', 'The last one, with no sound. Is that what you want? Or should a repeated number be among the refused?'),
    P('اجعل الحد `most_refused=0.1` وشغّل.', 'Set the limit to `most_refused=0.1` and run it.', 'لم يدخل شيء، والرسالة تذكر أول سبب.', 'Nothing got in, and the message names the first reason.'),
    P('شغّل مثال الكاتبين على جهازك، ثم اجعل `timeout=5`.', 'Run the example with two writers on your computer, and then set `timeout=5`.', 'ينتظر خمس ثوان ثم يفشل، لأن `a` لن يحفظ أبداً في البرنامج نفسه.', 'It waits five seconds and then fails, as `a` never saves in the same program.'),
    P('خذ نسخة بـ `backup` ثم احذف جدولاً من الأصل. أعد البيانات من النسخة.', 'Take a copy with `backup`, and then drop a table of the original. Bring the data back from the copy.', 'استبدل الملف بالنسخة والبرنامج مغلق. اكتب الخطوات في ملف README.', 'Put the copy in the place of the file while the program is closed. Write the steps in a README.'),
    P('اكتب تقرير الأمس في `reports/today.sql` واقرأه بـ `Path(...).read_text()`.', 'Write the report of yesterday in `reports/today.sql`, and read it with `Path(...).read_text()`.', 'جرّبه أيضاً بـ `python -m sqlite3 shop.db` بنسخ الجملة.', 'Try it also with `python -m sqlite3 shop.db`, by pasting the statement.'),
    P('إذا كان عندك n8n على جهازك، أضف عقدة Postgres وانظر إلى عملياتها دون أن تتصل.', 'If you have n8n on your computer, add a Postgres node and look at its operations, with no connection.', 'Execute Query فيها Query Parameters، وInsert or Update هي upsert أمس.', 'Execute Query has Query Parameters, and Insert or Update is the upsert of yesterday.')
  ],
  drills: [
    D(B('اكتب `halalas(text)` تحول نص المبلغ إلى هللات عدداً صحيحاً: `"1,250.29"` و`"SAR 12.5"` و`"90"`. وترفع `ValueError` لما ليس مبلغاً، وللسالب، ولما فيه أكثر من رقمين بعد الفاصلة.', 'Write `halalas(text)` that turns the text of an amount into halalas as a whole number: `"1,250.29"`, `"SAR 12.5"` and `"90"`. It raises a `ValueError` for what is not an amount, for a negative one, and for more than two digits after the point.'),
      'def halalas(text):\n    return int(float(text) * 100)\n',
      { test: 'for text, want in (("1,250.29", 125029), ("SAR 12.5", 1250), ("90", 9000), (" 0.07 SAR ", 7), ("0", 0), ("4.35", 435), ("1,000,000", 100000000)):\n    got = halalas(text)\n    assert got == want and type(got) is int, (text, got)\nfor bad in ("", "free", "-5", "1.234", "nan", "inf", "1 2"):\n    try:\n        halalas(bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(bad)' },
      [B('`Decimal` من النص، لا من `float`. و`InvalidOperation` ليست `ValueError`.', 'A `Decimal` from the text, and not from a `float`. An `InvalidOperation` is not a `ValueError`.'), B('تعبير منتظم يفحص الشكل كله: `\\d+(\\.\\d{1,2})?`', 'A regular expression checks the whole shape: `\\d+(\\.\\d{1,2})?`')],
      'import re\nfrom decimal import Decimal\n\n\ndef halalas(text):\n    number = text.replace("SAR", "").replace(",", "").strip()\n    if not re.fullmatch(r"[0-9]+(\\.[0-9]{1,2})?", number):\n        raise ValueError(f"{text!r} is not an amount")\n    return int(Decimal(number) * 100)\n'),
    D(B('اكتب `load(db, text)`: `text` ملف CSV فيه `sku,quantity`. تجمع الكميات المتكررة للصنف نفسه، وتضيفها إلى جدول `stock(sku, quantity)`: تزيد على الموجود، وتضيف الجديد. وتعيد `(rows, refused)`: عدد الأسطر المقبولة، وأرقام الأسطر المرفوضة (صنف فارغ أو كمية ليست عدداً موجباً). والسطر الأول من البيانات رقمه 2.', 'Write `load(db, text)`: `text` is a CSV with `sku,quantity`. It adds up quantities that repeat for the same item, and puts them into the table `stock(sku, quantity)`: it adds to what is there, and inserts the new. It returns `(rows, refused)`: how many lines were taken, and the numbers of the refused lines (an empty item, or a quantity that is not a positive whole number). The first line of data is line 2.'),
      'import csv\nimport io\n\n\ndef load(db, text):\n    for row in csv.DictReader(io.StringIO(text)):\n        db.execute("INSERT INTO stock VALUES (?, ?)", (row["sku"], int(row["quantity"])))\n    return 0, []\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (sku TEXT PRIMARY KEY, quantity INTEGER NOT NULL)")\nwith db: db.execute("INSERT INTO stock VALUES (\'PEN\', 10)")\ngot = load(db, "sku,quantity\\nPEN,5\\n BAG ,2\\n,4\\nCUP,x\\nPEN,1\\nBAG,-3\\nBAG,0\\n")\nassert got == (3, [4, 5, 7, 8]), got\nassert not db.in_transaction\nassert dict(db.execute("SELECT * FROM stock")) == {"PEN": 16, "BAG": 2}\nassert load(db, "sku,quantity\\n") == (0, [])\nassert load(db, "sku,quantity\\nBOX\\n") == (0, [2]), "a short line has None"' },
      [B('`DO UPDATE SET quantity = quantity + excluded.quantity` تجمع المكرر أيضاً.', '`DO UPDATE SET quantity = quantity + excluded.quantity` adds up the repeats too.'), B('`(row["sku"] or "").strip()`، و`isdecimal()` للكمية.', '`(row["sku"] or "").strip()`, and `isdecimal()` for the quantity.')],
      'import csv\nimport io\n\n\ndef load(db, text):\n    good, refused = [], []\n    reader = csv.DictReader(io.StringIO(text))\n    for row in reader:\n        sku, quantity = (row["sku"] or "").strip(), (row["quantity"] or "").strip()\n        if sku and quantity.isdecimal() and int(quantity) > 0:\n            good.append((sku, int(quantity)))\n        else:\n            refused.append(reader.line_num)\n    with db:\n        db.executemany("INSERT INTO stock VALUES (?, ?) ON CONFLICT (sku) DO UPDATE SET quantity = quantity + excluded.quantity", good)\n    return len(good), refused\n'),
    D(B('اكتب `export(db, sql, values=())` تعيد نص CSV لأي سؤال: السطر الأول أسماء الأعمدة، و`NULL` خلية فارغة، والأسطر تنتهي بـ `\\n`. والنص الذي يبدأ بـ `=` أو `+` أو `@` أو `-` يسبقه `\'` كي لا يحسبه Excel معادلة، أما الأرقام فتبقى كما هي.', 'Write `export(db, sql, values=())` that returns a CSV text for any question: the first line has the names of the columns, a `NULL` is an empty cell, and lines end with `\\n`. A text that starts with `=`, `+`, `@` or `-` gets a `\'` before it, so that Excel does not take it as a formula, and numbers stay as they are.'),
      'def export(db, sql, values=()):\n    lines = []\n    for row in db.execute(sql, values):\n        lines.append(",".join(str(v) for v in row))\n    return "\\n".join(lines)\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE t (id INTEGER, name TEXT, amount INTEGER); INSERT INTO t VALUES (1, \'Omar, Sons\', -5), (2, \'=1+1\', NULL), (3, \'say \\"hi\\"\', 7), (4, \'@sum\', 0), (5, \'-x\', 1);")\ngot = export(db, "SELECT id AS number, name, amount FROM t WHERE id >= ? ORDER BY id", (1,))\nassert got == \'number,name,amount\\n1,"Omar, Sons",-5\\n2,\\\'=1+1,\\n3,"say ""hi""",7\\n4,\\\'@sum,0\\n5,\\\'-x,1\\n\', repr(got)\nassert export(db, "SELECT id, name FROM t WHERE id > 99") == "id,name\\n"' },
      [B('`csv.writer(file, lineterminator="\\n")`', '`csv.writer(file, lineterminator="\\n")`'), B('`isinstance(value, str) and value.startswith(("=", "+", "-", "@"))`', '`isinstance(value, str) and value.startswith(("=", "+", "-", "@"))`')],
      'import csv\nimport io\n\n\ndef safe(value):\n    if isinstance(value, str) and value.startswith(("=", "+", "-", "@")):\n        return "\'" + value\n    return value\n\n\ndef export(db, sql, values=()):\n    cursor = db.execute(sql, values)\n    page = io.StringIO()\n    writer = csv.writer(page, lineterminator="\\n")\n    writer.writerow(column[0] for column in cursor.description)\n    writer.writerows([safe(value) for value in row] for row in cursor)\n    return page.getvalue()\n'),
    D(B('أصلح `snapshot(db)`: تعيد قاعدة جديدة في الذاكرة فيها كل ما **حُفظ** في `db`، مستقلة عنها. وإذا كانت في `db` معاملة مفتوحة ترفع `RuntimeError`. و`same(a, b)` تقول هل القاعدتان متطابقتان في الجداول والصفوف.', 'Repair `snapshot(db)`: it returns a new database in memory with all that was **saved** in `db`, and separate from it. If `db` has an open transaction, it raises a `RuntimeError`. `same(a, b)` says whether two databases have the same tables and rows.'),
      'def snapshot(db):\n    return db\n\n\ndef same(a, b):\n    return a is b\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\nwith db:\n    db.execute("CREATE TABLE t (id INTEGER PRIMARY KEY, x TEXT)")\n    db.execute("INSERT INTO t (x) VALUES (\'it\'\'s\')")\ncopy = snapshot(db)\nassert copy is not db and same(db, copy)\ndb.execute("INSERT INTO t (x) VALUES (\'new\')")\ntry:\n    snapshot(db)\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError("a transaction is open")\ndb.commit()\nassert not same(db, copy) and copy.execute("SELECT COUNT(*) FROM t").fetchone()[0] == 1\ndb.execute("DELETE FROM t WHERE id = 2"); db.commit()\nassert same(db, copy)\ncopy.execute("ALTER TABLE t ADD COLUMN y TEXT")\nassert not same(db, copy)' },
      [B('`db.in_transaction` و`db.backup(target)`.', '`db.in_transaction` and `db.backup(target)`.'), B('`list(db.iterdump())` تعطي القاعدة كلها جمل SQL. قارن قائمتين.', '`list(db.iterdump())` gives the whole database as SQL statements. Compare two lists.')],
      'import sqlite3\n\n\ndef snapshot(db):\n    if db.in_transaction:\n        raise RuntimeError("save or undo first")\n    target = sqlite3.connect(":memory:")\n    db.backup(target)\n    return target\n\n\ndef same(a, b):\n    return list(a.iterdump()) == list(b.iterdump())\n'),
    D(B('اكتب `retry(work, tries=3, sleep=...)`: تنادي `work()`، وإذا وقع `sqlite3.OperationalError` فيه كلمة `locked` تنتظر ثم تعيد: 0.1 ثم 0.2 ثم 0.4 ثانية. وبعد آخر محاولة يخرج الخطأ. وأي خطأ آخر يخرج في الحال.', 'Write `retry(work, tries=3, sleep=...)`: it calls `work()`, and on a `sqlite3.OperationalError` with the word `locked` it waits and tries again: 0.1, then 0.2, then 0.4 seconds. After the last try the error comes out. Any other error comes out at once.'),
      'import sqlite3\nimport time\n\n\ndef retry(work, tries=3, sleep=time.sleep):\n    try:\n        return work()\n    except Exception:\n        return work()\n',
      { test: 'def failing(errors, value="done"):\n    left = list(errors)\n    def work():\n        work.calls += 1\n        if left:\n            raise left.pop(0)\n        return value\n    work.calls = 0\n    return work\nlocked = lambda: sqlite3.OperationalError("database is locked")\nwaits = []\nw = failing([locked(), locked()])\nassert retry(w, sleep=waits.append) == "done" and waits == [0.1, 0.2] and w.calls == 3, (waits, w.calls)\nw = failing([locked()] * 9); waits.clear()\ntry:\n    retry(w, tries=4, sleep=waits.append)\nexcept sqlite3.OperationalError:\n    assert w.calls == 4 and waits == [0.1, 0.2, 0.4], (w.calls, waits)\nelse:\n    raise AssertionError("must give up")\nfor error in (sqlite3.OperationalError("no such table: x"), sqlite3.IntegrityError("locked name"), KeyError("k")):\n    w = failing([error]); waits.clear()\n    try:\n        retry(w, sleep=waits.append)\n    except type(error):\n        assert w.calls == 1 and waits == []\n    else:\n        raise AssertionError(error)\nassert retry(failing([], None), sleep=waits.append) is None' },
      [B('`if "locked" not in str(e) or number == tries - 1: raise`', '`if "locked" not in str(e) or number == tries - 1: raise`'), B('`sleep(0.1 * 2 ** number)`', '`sleep(0.1 * 2 ** number)`')],
      'import sqlite3\nimport time\n\n\ndef retry(work, tries=3, sleep=time.sleep):\n    for number in range(tries):\n        try:\n            return work()\n        except sqlite3.OperationalError as e:\n            if "locked" not in str(e) or number == tries - 1:\n                raise\n            sleep(0.1 * 2 ** number)\n')
  ],
  code: [
    C(B('أي سؤال إلى ملف Excel', 'Any question into an Excel file'), `import sqlite3

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font

def to_excel(db, sheets, path):
    """sheets: {"name of the sheet": "SELECT ..."}. The headings are the names of the columns."""
    book = Workbook()
    book.remove(book.active)
    for title, sql in sheets.items():
        sheet = book.create_sheet(title)
        cursor = db.execute(sql)
        sheet.append([column[0] for column in cursor.description])
        for row in cursor:
            sheet.append(row)
        for cells in sheet.columns:
            sheet.column_dimensions[cells[0].column_letter].width = 2 + max(len(str(c.value or "")) for c in cells)
            cells[0].font = Font(bold=True)
        sheet.freeze_panes = "A2"
    book.save(path)

db = sqlite3.connect(":memory:")
db.executescript("""CREATE TABLE orders (city TEXT, halalas INTEGER);
INSERT INTO orders VALUES ('الرياض', 125050), ('Jeddah', 9000), ('Jeddah', 4000);""")
to_excel(db, {"Cities": "SELECT city, COUNT(*) AS orders, SUM(halalas) / 100.0 AS total FROM orders GROUP BY city ORDER BY total DESC",
              "All": "SELECT city, halalas / 100.0 AS total FROM orders"}, "report.xlsx")
book = load_workbook("report.xlsx")
print(book.sheetnames, [[cell.value for cell in row] for row in book["Cities"]])`, {}),
    C(B('فحص صحة القاعدة كل صباح', 'A health check of the database each morning'), `import sqlite3

def health(db, checks):
    """Returns a list of troubles. Each check is a question that should return no rows."""
    troubles = []
    if (result := db.execute("PRAGMA integrity_check").fetchone()[0]) != "ok":
        troubles.append(f"the file is damaged: {result}")
    troubles += [f"{table} row {row} points to nothing in {parent}"
                 for table, row, parent, _ in db.execute("PRAGMA foreign_key_check")]
    for name, sql in checks.items():
        if rows := db.execute(sql).fetchall():
            troubles.append(f"{name}: {len(rows)}, for example {rows[0]}")
    return troubles

CHECKS = {
    "paid orders with no lines": "SELECT id FROM orders WHERE status = 'paid' AND id NOT IN (SELECT order_id FROM lines)",
    "orders from the future": "SELECT id, day FROM orders WHERE day > date('now', '+1 day')",
}
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders (id INTEGER PRIMARY KEY, day TEXT, status TEXT);
CREATE TABLE lines (order_id INTEGER REFERENCES orders(id), sku TEXT);
INSERT INTO orders VALUES (1, '2026-01-04', 'paid'), (2, '2026-01-05', 'paid');
INSERT INTO lines VALUES (1, 'PEN'), (99, 'BAG');
""")
print(*health(db, CHECKS), sep="\\n")`)
  ],
  words: [
    W('bulk load', 'إدخال صفوف كثيرة مرة واحدة', 'putting in many rows at one time', 'The bulk load took one transaction.'),
    W('rejected row', 'صف لم يقبله الفحص، يُحفظ مع سببه', 'a row that a check did not take, kept with its reason', 'There were three rejected rows in the file.'),
    W('to restore', 'أن تعيد البيانات من نسخة احتياطية', 'to bring data back from a backup', 'We restore a backup once a month to test it.'),
    W('database lock', 'حجز مؤقت يمنع غيرك من الكتابة', 'a short hold that stops others from writing', 'A long transaction keeps the database lock.'),
    W('PostgreSQL', 'قاعدة بيانات مجانية بخادم، لكثير من البرامج معاً', 'a free database with a server, for many programs at once', 'n8n can keep its data in PostgreSQL.'),
    W('ORM', 'مكتبة تحول الصفوف إلى كائنات وتكتب SQL عنك', 'a library that turns rows into objects and writes the SQL for you', 'SQLAlchemy is an ORM.')
  ],
  read: [
    R('SQLite: Appropriate Uses', 'https://www.sqlite.org/whentouse.html', 'متى تكفي ومتى لا، من أصحابها.', 'When it is enough and when it is not, by its makers.'),
    R('PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html', 'الدليل الرسمي. اقرأ الفصل 2 وقارنه بما تعلمت.', 'The official manual. Read chapter 2, and compare it with what you learned.')
  ],
  challenge: B('خذ ملف CSV حقيقياً (مصروفات بنك أو قائمة منتجات)، واكتب له `load` بقائمة مرفوضات، وتقريراً في Excel من سؤالين، ونسخة احتياطية قبل كل تحميل. ثم شغّل التحميل مرتين، وتأكد أن المجموع لم يتغير.',
    'Take a real CSV file (bank expenses or a list of products), and write for it a `load` with a list of the refused, an Excel report from two questions, and a backup before each load. Then run the load twice, and make sure that the total did not change.'),
  quiz: [
    Q(B('3 صفوف خاطئة من 5000. ما أفضل تصرف؟', '3 rows of 5000 are wrong. What is best?'), [B('تحميل الصحيح، وإظهار الثلاثة', 'Load the good ones, report the three'), B('رفض الملف كله حتى يُصلح في مصدره', 'Refuse the whole file until it is repaired'), B('تحميل الكل ووضع أصفار مكان الخطأ', 'Load all, with zeros in the wrong places'), B('تحميل الصحيح وترك الثلاثة بصمت', 'Load the good ones and skip the rest')], B('العمل يستمر، ولا يضيع شيء دون علمك. وإذا كثر المرفوض فارفض الملف.', 'The work goes on, and nothing is lost without your knowing. If many are refused, refuse the file.')),
    Q(B('لماذا لا تنسخ ملف القاعدة وهي مفتوحة؟', 'Why not copy the file of a database that is open?'), [B('قد يُكتب فيها أثناء النسخ', 'It may be written to while you copy'), B('ويندوز يمنع نسخ ملفات القواعد', 'Windows forbids copying such files'), B('النسخ يحذف الفهارس من الملف', 'Copying drops the indexes'), B('النسخة تصير للقراءة فقط', 'The copy can only be read')], B('`db.backup(target)` أو `VACUUM INTO` تعطيان نسخة سليمة والبرنامج يعمل.', '`db.backup(target)` or `VACUUM INTO` give a sound copy while the program runs.')),
    Q(B('ما الذي يجعل النسخة الاحتياطية نسخة حقاً؟', 'What makes a backup a real backup?'), [B('أنك استعدت منها مرة بنجاح', 'You once restored from it with success'), B('أن حجمها يساوي حجم الأصل', 'It has the same size as the original'), B('أنها في المجلد نفسه مع الأصل', 'It is in the same folder as the original'), B('أن اسمها فيه تاريخ اليوم والساعة', 'Its name has the day and the hour')], B('وما عدا ذلك أمل. افتحها وعد الصفوف، وجرّب البرنامج عليها.', 'All else is hope. Open it, count the rows, and try the program on it.')),
    Q(B('`database is locked` يظهر أحياناً. ما أول ما تفحصه؟', '`database is locked` shows at times. What do you check first?'), [B('معاملة طويلة مفتوحة', 'A long transaction that waits'), B('كلمة مرور القاعدة', 'The password of the database'), B('حجم الملف على القرص', 'The size of the file on the disk'), B('عدد الجداول في القاعدة', 'The number of tables')], B('شبكة داخل معاملة تحجز الجميع. اجلب أولاً ثم اكتب، وزد `timeout`.', 'A network call in a transaction holds everyone up. Fetch first, then write, and raise the `timeout`.')),
    Q(B('أي حالة تدعو إلى Postgres؟', 'Which case calls for Postgres?'), [B('خمسة أجهزة تكتب في القاعدة نفسها', 'Five computers write to one database'), B('جدول فيه مئة ألف صف على جهازك', 'A table of 100,000 rows on your computer'), B('تقرير فيه `JOIN` بين أربعة جداول', 'A report with a `JOIN` of four tables'), B('برنامج مجدول يعمل كل ليلة وحده', 'A scheduled program that runs each night')], B('SQLite تحمل ملايين الصفوف. ما يغلبها كثرة الكتّاب من أجهزة مختلفة.', 'SQLite carries millions of rows. What is too much for it is many writers from different computers.')),
    Q(B('أين تعمل الفحوص؟', 'Where do the tests run?'), [B('على `:memory:` جديدة لكل فحص', 'On a new `:memory:` for each test'), B('على `shop.db` بعد نسخة منها', 'On `shop.db`, after a backup'), B('على قاعدة واحدة لكل الفحوص', 'On one database for all tests'), B('على قاعدة العميل ليلاً', 'On the customer’s database at night')], B('سريعة، ولا يؤثر فحص في آخر، ولا خطر على بيانات أحد.', 'It is fast, no test touches another, and nobody’s data is in danger.')),
    T(B('أي ترميز تكتبه في `open` ليفتح Excel ملف CSV عربياً صحيحاً؟', 'Which encoding do you write in `open` so that Excel opens an Arabic CSV right?'), ['utf-8-sig', 'utf_8_sig', 'utf8-sig'], B('العلامة الصغيرة في أول الملف تخبر Excel أنه UTF-8.', 'The small mark at the start of the file tells Excel that it is UTF-8.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nprint(int(4.35 * 100))\n```', 'What does this code print?\n\n```\nprint(int(4.35 * 100))\n```'), ['434'], B('`4.35 * 100` هي 434.99999999999994. ولهذا `Decimal` من النص.', '`4.35 * 100` is 434.99999999999994. This is why you use a `Decimal` from the text.'), {}, 'print(int(4.35 * 100))'),
    O(B('رتّب تحميل ملف جديد.', 'Put the loading of a new file in order.'), [B('نسخة احتياطية من القاعدة', 'A backup of the database'), B('تنظيف كل صف أو رفضه بسبب', 'Clean each row, or refuse it with a reason'), B('فحص نسبة المرفوض', 'Check how many are refused'), B('إدخال الصحيح في معاملة واحدة', 'Insert the good ones in one transaction'), B('تقرير: كم دخل، وما رُفض', 'A report: how many got in, and what was refused')], B('والقاعدة لا تتغير أبداً حتى الخطوة الرابعة.', 'The database does not change until the fourth step.'))
  ]
};
