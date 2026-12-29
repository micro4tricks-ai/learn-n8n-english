// Python week 18, day 6 — review, a project (the order desk of week 17 on SQLite: migrations, a store with the same agreement, safe saving when two people work, an import with refused rows, reports in SQL that agree with Python), test bank.
// Checked 2026-12-29 on Python 3.14: the tests, the practice run, and by hand: importing a file of week 17, new orders, reports, a backup.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار', 'Review, project and test'),
  goal: B('تنقل مكتب الطلبات إلى قاعدة بيانات حقيقية دون أن تغير صنفه الرئيس، وتضيف تقارير بـ SQL، ثم تختبر نفسك في الأسبوع كله.', 'Move the order desk onto a real database without changing its main class, and add reports in SQL. Then test yourself on the whole week.'),
  review: [
    B('القيم بـ `?` دائماً، والأسماء من قائمة تكتبها أنت.', 'Values always go with a `?`, and names come from a list that you wrote.'),
    B('كل كتابة داخل `with db:`، وما لا معنى لبعضه بلا بعض في معاملة واحدة.', 'Every writing goes in a `with db:`, and things that mean nothing without each other go in one transaction.'),
    B('`NULL` ليست صفراً: `IS NULL`، و`COALESCE`، واسأل عنها مع كل `<>`.', '`NULL` is not a zero: use `IS NULL` and `COALESCE`, and ask about it with each `<>`.'),
    B('لخص كل جدول وحده في `WITH` قبل أن تربط، وإلا تضاعفت المجاميع.', 'Sum up each table alone in a `WITH` before you join, or the totals multiply.'),
    B('القاعدة آخر حارس: `NOT NULL` و`UNIQUE` و`CHECK` ومفاتيح أجنبية مشغلة.', 'The database is the last guard: `NOT NULL`, `UNIQUE`, `CHECK`, and foreign keys that are turned on.'),
    B('شكل القاعدة يتغير بخطوات مرقمة، ومعها نسخة احتياطية جُربت.', 'The shape of the database changes by numbered steps, with a backup that was tried.')
  ],
  project: B('**المشروع: المحل على قاعدة بيانات** (`shop/`). ملف `orders.json` من الأسبوع الماضي يُكتب كله عند كل تغيير، ولا يصلح لشخصين، ولا يجيب عن سؤال. انقله إلى SQLite.\n\nانسخ إلى المجلد أربعة ملفات من مشروع الأسبوع 17 **ولا تغير فيها حرفاً**: `orders.py` و`invoice.py` و`doors.py` و`app.py`. ثم اكتب:\n\n1. **`database.py`**: الاتصال والجداول في خطوتين مرقمتين والنسخ الاحتياطي. والخطوة الثانية فيها **`VIEW`**: سؤال محفوظ باسم، تسأله كأنه جدول. هنا اسمه `totals`، وفيه وحده حساب الخصم والضريبة.\n2. **`sqlite_store.py`**: `SqliteStore` فيه `load()` و`save(orders, unsent)`، بالاتفاق نفسه الذي في `FileStore`. ويكتب ما تغير فقط.\n3. **`reports.py`**: ثلاثة أسئلة: الشهور، والعملاء، والمنتجات.\n4. **`shop.py`**: يجمع القطع، ويضيف الأوامر `import` و`report` و`backup`.\n5. **`test_shop.py`**.\n\n**ثلاث نقاط صعبة:**\n\n- **شخصان معاً.** فتح كل منهما البرنامج، فألغى الأول الطلب، ودفعه الثاني وهو يراه جديداً. اكتب `UPDATE ... WHERE number = ? AND status = ?` بالحالة التي **رأيتها**. صفر صفوف تعني أن غيرك سبقك.\n- **المبلغ من طريقين.** التقرير يحسب بـ SQL، والفاتورة ببايثون. اكتب فحصاً يصنع 120 طلباً عشوائياً ويقارن كل مجموع إلى الهللة.\n- **الملف القديم.** استورد `orders.json`، وارفض الطلب الخاطئ بسببه، ولا تكرر شيئاً إذا شُغل مرتين.\n\nثم جرّبه بيدك: `python shop.py import orders.json`، ثم `new` و`pay` و`report months` و`backup copy.db`.',
    '**The project: the shop on a database** (`shop/`). The `orders.json` of last week is written whole at each change, does not suit two people, and answers no question. Move it to SQLite.\n\nCopy four files of the project of week 17 into the folder, **and do not change a letter in them**: `orders.py`, `invoice.py`, `doors.py` and `app.py`. Then write:\n\n1. **`database.py`**: the connection, the tables in two numbered steps, and the backup. The second step has a **`VIEW`** in it: a question that is saved under a name, and that you ask as if it were a table. Here it is called `totals`, and it alone counts the discount and the tax.\n2. **`sqlite_store.py`**: an `SqliteStore` with a `load()` and a `save(orders, unsent)`, with the same agreement as the `FileStore`. It writes only what changed.\n3. **`reports.py`**: three questions: the months, the customers and the products.\n4. **`shop.py`**: it puts the parts together, and adds the commands `import`, `report` and `backup`.\n5. **`test_shop.py`**.\n\n**Three hard points:**\n\n- **Two people at once.** Both opened the program. The first cancelled the order, and the second paid it, still seeing it as new. Write `UPDATE ... WHERE number = ? AND status = ?` with the status that you **saw**. Zero rows mean that somebody was faster.\n- **The amount from two roads.** The report counts in SQL, and the invoice in Python. Write a test that makes 120 random orders and compares each total to the halala.\n- **The old file.** Import `orders.json`, refuse a wrong order with its reason, and repeat nothing if it runs twice.\n\nThen try it by hand: `python shop.py import orders.json`, then `new`, `pay`, `report months` and `backup copy.db`.'),
  data: `# orders.py: copy the file of week 17 into the same folder
# invoice.py: copy the file of week 17 into the same folder
# doors.py: copy the file of week 17 into the same folder
# app.py: copy the file of week 17 into the same folder

# commands
python test_shop.py
python shop.py --practice

# expected answers
ok test_same_agreement_as_the_old_store
ok test_messages_wait_in_order
ok test_two_people_at_once
ok test_the_database_guards_itself
ok test_sql_and_python_agree_to_the_halala
ok test_import
ok test_an_old_file_is_upgraded_and_backed_up
all tests passed
import 1: 1 added, 0 already there, 1 refused
import 2: 0 added, 1 already there, 1 refused
  order 2 (place 2): OrderError PEN: the quantity must be 1 to 1000, not 0
--- months
month    orders  total     change
2027-01  2       3,037.99  -
2027-02  1       63.25     -2,974.74
--- customers
customer     orders  total     last
Omar & Sons  1       2,874.98  2027-01-31
سارة         2       226.26    2027-02-02
Huda         0       0.00      -
--- products
sku   sold  orders
PEN   15    2
DESK  2     1
BAG   1     1
the same total from Python and from SQL: 3,101.24 SAR True
refused: order 1 was changed by someone else: open it again`,
  doneIf: [
    B('الناتج يطابق المتوقع، وملفات الأسبوع 17 الأربعة كما كانت.', 'The output matches the expected one, and the four files of week 17 are as they were.'),
    B('استوردت `orders.json` الذي صنعته بيدك الأسبوع الماضي، ثم أعدت الاستيراد فلم يتكرر شيء.', 'You imported the `orders.json` that you made by hand last week, and imported it again with nothing repeated.'),
    B('فتحت شاشتين، وغيرت الطلب نفسه من كل منهما، ففهم الثاني من الرسالة ما الذي حدث.', 'You opened two screens and changed the same order from each, and the message told the second one what happened.'),
    B('سألت القاعدة بيدك بـ `python -m sqlite3 shop.db` سؤالاً ليس في التقارير.', 'You asked the database by hand, with `python -m sqlite3 shop.db`, a question that is not in the reports.'),
    B('أخذت نسخة احتياطية، وحذفت `shop.db`، وعدت إلى العمل من النسخة.', 'You took a backup, deleted `shop.db`, and went back to work from the copy.')
  ],
  solution: B('**`OrderDesk` لا تعرف.** تأخذ مخزناً فيه `load` و`save`، وأعطيناها آخر. هذه فائدة الأسبوع الماضي كله في سطر واحد. والفحص الأول يشغل اليوم نفسه على المخزنين ويقارن.\n\n**يكتب ما تغير فقط.** يحفظ المخزن في `known` ما رآه في الملف، ويقارن به. طلب واحد تغير من ألف، فجملة واحدة تُكتب. ولا يُحدث `known` إلا بعد أن تنجح المعاملة.\n\n**شخصان معاً.** الطلب الجديد بـ `INSERT` لا upsert: فإذا أخذ غيرك الرقم رُفض، ولم يُكتب فوق طلبه. والتغيير بشرط الحالة القديمة. اسم هذه الفكرة **القفل المتفائل**: لا تحجز شيئاً، بل اكتشف التعارض عند الحفظ.\n\n**الهللات أعداد صحيحة في SQL.** `(net * 15 + 50) / 100` تقريب صحيح للنصف إلى أعلى بلا `float`، وهو ما تعمله `Money`. والحساب في `VIEW` واحد، فلا يختلف تقريران.\n\n**«مدفوع» متى؟** الشهر هو شهر الدفع، لا شهر الطلب. والملغى بعد الدفع لا يُحسب. قرار كتبناه في أول `reports.py`، لأن من يقرأ التقرير سيسأل.\n\n**وما لم نعمله:** `load` تقرأ كل الطلبات. هذا جيد لآلاف، لا لملايين: حينها تسأل عن الطلب الذي تريده وحده. والرسائل التي كانت تنتظر في الملف القديم لا تُنقل: أرسلها قبل الاستيراد.',
    '**`OrderDesk` does not know.** It takes a store with a `load` and a `save`, and we gave it another one. That is the use of all of last week in one line. The first test runs the same day on both stores, and compares.\n\n**It writes only what changed.** The store keeps in `known` what it saw in the file, and compares with it. If one order of a thousand changed, one statement is written. `known` changes only after the transaction succeeds.\n\n**Two people at once.** A new order goes in with an `INSERT`, and not an upsert: if somebody took the number, it is refused, and does not go over their order. A change has the old status as a condition. The name of this idea is **optimistic locking**: hold nothing, and find the conflict when you save.\n\n**Halalas are whole numbers in SQL.** `(net * 15 + 50) / 100` rounds a half up with no `float`, which is what `Money` does. The counting is in one `VIEW`, so two reports cannot differ.\n\n**“Paid” when?** The month is the month of the payment, and not of the order. An order that was cancelled after it was paid does not count. We wrote this decision at the top of `reports.py`, as whoever reads the report will ask.\n\n**What we did not do:** `load` reads all of the orders. That is fine for thousands and not for millions: then you ask only for the order that you want. Messages that were waiting in the old file are not moved: send them before you import.'),
  solutionCode: `# ----- database.py -----
"""The file of the shop: connecting, the shape of the tables with its history, and backups."""
import sqlite3
from contextlib import closing
from pathlib import Path

MIGRATIONS = [
    [   # 1: the tables
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE CHECK (name <> '')) STRICT",
        """CREATE TABLE orders (
             number INTEGER PRIMARY KEY,
             customer_id INTEGER NOT NULL REFERENCES customers(id),
             discount INTEGER NOT NULL DEFAULT 0 CHECK (discount BETWEEN 0 AND 50),
             status TEXT NOT NULL CHECK (status IN ('new', 'paid', 'shipped', 'delivered', 'cancelled'))) STRICT""",
        """CREATE TABLE lines (
             order_number INTEGER NOT NULL REFERENCES orders(number) ON DELETE CASCADE,
             sku TEXT NOT NULL,
             name TEXT NOT NULL,
             quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 1000),
             halalas INTEGER NOT NULL CHECK (halalas >= 0),
             UNIQUE (order_number, sku)) STRICT""",
        """CREATE TABLE steps (
             id INTEGER PRIMARY KEY,
             order_number INTEGER NOT NULL REFERENCES orders(number) ON DELETE CASCADE,
             at TEXT NOT NULL,
             status TEXT NOT NULL) STRICT""",
        "CREATE TABLE messages (id INTEGER PRIMARY KEY, text TEXT NOT NULL) STRICT",
    ],
    [   # 2: faster questions, and one place that counts a total
        "CREATE INDEX orders_by_customer ON orders (customer_id)",
        "CREATE INDEX steps_by_order ON steps (order_number)",
        "CREATE INDEX steps_by_time ON steps (status, at)",
        """CREATE VIEW totals AS
             WITH sums AS (SELECT order_number AS number, SUM(quantity * halalas) AS subtotal FROM lines GROUP BY order_number),
                  nets AS (SELECT o.number, o.customer_id, o.status, s.subtotal - (s.subtotal * o.discount + 50) / 100 AS net
                           FROM orders AS o JOIN sums AS s ON s.number = o.number)
             SELECT number, customer_id, status, net, net + (net * 15 + 50) / 100 AS total FROM nets""",
    ],
]


def connect(path, steps=MIGRATIONS):
    db = sqlite3.connect(path, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    version = db.execute("PRAGMA user_version").fetchone()[0]
    if version > len(steps):
        db.close()
        raise RuntimeError(f"{path} is from a newer version of the program")
    for number, statements in enumerate(steps[version:], version + 1):
        with db:
            db.execute("BEGIN IMMEDIATE")
            for sql in statements:
                db.execute(sql)
            db.execute(f"PRAGMA user_version = {number}")
    return db


def backup(db, path):
    """A checked copy, also while the program works. Never over an old one."""
    path = Path(path)
    if path.exists():
        raise FileExistsError(path)
    with closing(sqlite3.connect(path)) as target:
        db.backup(target)
        if (result := target.execute("PRAGMA integrity_check").fetchone()[0]) != "ok":
            raise RuntimeError(f"the backup is broken: {result}")
        return target.execute("SELECT COUNT(*) FROM orders").fetchone()[0]

# ----- sqlite_store.py -----
"""SqliteStore: the same load() and save() as the FileStore of week 17, on a database."""
import json
import sqlite3
from decimal import Decimal

from orders import Line, Money, Order, OrderError, Status


class SqliteStore:
    def __init__(self, db):
        self.db = db
        self.known, self.queue = {}, []                     # what we saw in the file at the last load or save

    def load(self):
        orders = {}
        for row in self.db.execute("""SELECT o.number, c.name, o.discount, o.status
                                      FROM orders AS o JOIN customers AS c ON c.id = o.customer_id ORDER BY o.number"""):
            orders[row["number"]] = Order(row["number"], row["name"], discount=row["discount"], status=Status(row["status"]))
        for row in self.db.execute("SELECT * FROM lines ORDER BY rowid"):
            price = Money(Decimal(row["halalas"]) / 100)
            orders[row["order_number"]].lines.append(Line(row["sku"], row["name"], row["quantity"], price))
        for row in self.db.execute("SELECT * FROM steps ORDER BY id"):
            orders[row["order_number"]].history.append((row["at"], row["status"]))
        self.queue = [tuple(row) for row in self.db.execute("SELECT id, text FROM messages ORDER BY id")]
        self.known = {number: order.to_dict() for number, order in orders.items()}
        return orders, [text for _, text in self.queue]

    def save(self, orders, unsent):
        """Writes only what changed, all of it or none."""
        now = {number: order.to_dict() for number, order in orders.items()}
        with self.db:
            for number, data in now.items():
                if number not in self.known:
                    self._add(data)
                elif data != self.known[number]:
                    self._change(data, self.known[number])
            queue = self._messages(unsent)
        self.known, self.queue = now, queue                 # only after the commit

    def _add(self, data):
        self.db.execute("INSERT INTO customers (name) VALUES (?) ON CONFLICT (name) DO NOTHING", (data["customer"],))
        try:
            self.db.execute("""INSERT INTO orders (number, customer_id, discount, status)
                               SELECT :number, id, :discount, :status FROM customers WHERE name = :customer""", data)
        except sqlite3.IntegrityError as e:
            raise OrderError(f"order {data['number']} was not saved ({e}): try again") from None
        self._lines(data)
        self._steps(data, 0)

    def _change(self, data, old):
        changed = self.db.execute("UPDATE orders SET status = ? WHERE number = ? AND status = ?",
                                  (data["status"], data["number"], old["status"]))
        if changed.rowcount == 0:
            raise OrderError(f"order {data['number']} was changed by someone else: open it again")
        if data["lines"] != old["lines"]:
            self.db.execute("DELETE FROM lines WHERE order_number = ?", (data["number"],))
            self._lines(data)
        self._steps(data, len(old["history"]))

    def _lines(self, data):
        self.db.executemany("INSERT INTO lines (order_number, sku, name, quantity, halalas) VALUES (?, ?, ?, ?, ?)",
                            [(data["number"], x["sku"], x["name"], x["quantity"], int(Decimal(x["price"]) * 100)) for x in data["lines"]])

    def _steps(self, data, start):
        self.db.executemany("INSERT INTO steps (order_number, at, status) VALUES (?, ?, ?)",
                            [(data["number"], at, status) for at, status in data["history"][start:]])

    def _messages(self, unsent):
        """The desk takes from the front and adds at the end. Finds how many went, and does the same here."""
        texts = [text for _, text in self.queue]
        gone = next(n for n in range(len(texts) + 1) if texts[n:] == unsent[:len(texts) - n])
        self.db.executemany("DELETE FROM messages WHERE id = ?", [(id,) for id, _ in self.queue[:gone]])
        left = self.queue[gone:]
        for text in unsent[len(left):]:
            left = [*left, (self.db.execute("INSERT INTO messages (text) VALUES (?)", (text,)).lastrowid, text)]
        return left


def import_json(db, text):
    """Brings the orders.json of week 17 in. Returns (added, already there, refused with reasons)."""
    store = SqliteStore(db)
    orders, unsent = store.load()
    added, there, refused = 0, 0, []
    for place, item in enumerate(json.loads(text)["orders"], 1):
        try:
            order = Order.from_dict(item)
        except (OrderError, KeyError, TypeError, ValueError) as e:
            refused.append(f"order {item.get('number', '?')} (place {place}): {type(e).__name__} {e}")
            continue
        if order.number in orders:
            there += 1
        else:
            orders[order.number] = order
            added += 1
    store.save(orders, unsent)
    return added, there, refused

# ----- reports.py -----
"""Three questions of the owner. Only what was paid and not cancelled counts, in the month in which it was paid."""

SALES = """
WITH sales AS (
  SELECT t.number, t.customer_id, t.total, MIN(s.at) AS paid_at
  FROM totals AS t JOIN steps AS s ON s.order_number = t.number AND s.status = 'paid'
  WHERE t.status IN ('paid', 'shipped', 'delivered')
  GROUP BY t.number
)
"""
REPORTS = {
    "months": SALES + """, months AS (
          SELECT SUBSTR(paid_at, 1, 7) AS month, COUNT(*) AS orders, SUM(total) AS money FROM sales GROUP BY month)
        SELECT month, orders, money / 100.0 AS total, (money - LAG(money) OVER (ORDER BY month)) / 100.0 AS change
        FROM months ORDER BY month""",
    "customers": SALES + """
        SELECT c.name AS customer, COUNT(s.number) AS orders, COALESCE(SUM(s.total), 0) / 100.0 AS total,
               SUBSTR(MAX(s.paid_at), 1, 10) AS last
        FROM customers AS c LEFT JOIN sales AS s ON s.customer_id = c.id
        GROUP BY c.id ORDER BY total DESC, customer""",
    "products": SALES + """
        SELECT l.sku, SUM(l.quantity) AS sold, COUNT(*) AS orders
        FROM sales AS s JOIN lines AS l ON l.order_number = s.number
        GROUP BY l.sku ORDER BY sold DESC, l.sku""",
}


def run(db, name):
    """(names of the columns, rows)"""
    cursor = db.execute(REPORTS[name])
    return [column[0] for column in cursor.description], [tuple(row) for row in cursor]


def as_text(db, name):
    names, rows = run(db, name)
    cells = [names] + [["-" if v is None else f"{v:,.2f}" if isinstance(v, float) else str(v) for v in row] for row in rows]
    widths = [max(map(len, column)) for column in zip(*cells)]
    return "\\n".join("  ".join(cell.ljust(w) for cell, w in zip(line, widths)).rstrip() for line in cells)

# ----- shop.py -----
"""The order desk of week 17 on a database.
python shop.py --practice | import orders.json | report months | backup copy.db | and all of app.py: new, pay, ship, list..."""
import os
import sys
from contextlib import closing
from datetime import datetime, timedelta
from pathlib import Path

import app
from database import backup, connect
from doors import Outbox
from orders import OrderError
from reports import REPORTS, as_text
from sqlite_store import SqliteStore, import_json

OLD_FILE = """{"unsent": [], "orders": [
{"number": 1, "customer": "سارة", "discount": 10, "status": "paid", "history": [["2027-01-04T10:00", "paid"]],
 "lines": [{"sku": "PEN", "name": "Pen", "quantity": 5, "price": "5.50"}, {"sku": "BAG", "name": "Bag", "quantity": 1, "price": "130.00"}]},
{"number": 2, "customer": "Omar", "discount": 0, "status": "new", "history": [],
 "lines": [{"sku": "PEN", "name": "Pen", "quantity": 0, "price": "5.50"}]}]}"""


def practice():
    clock = datetime(2027, 1, 30, 9, 0)

    def now():
        nonlocal clock
        clock += timedelta(days=1)
        return clock

    with closing(connect(":memory:")) as db:
        for time in (1, 2):
            added, there, refused = import_json(db, OLD_FILE)
            print(f"import {time}: {added} added, {there} already there, {len(refused)} refused")
        print(" ", *refused)
        desk = app.OrderDesk(SqliteStore(db), Outbox(), now=now)      # not a letter of OrderDesk changed
        for customer, items, steps in (("Omar & Sons", ["DESK:2"], ["pay", "ship"]), ("سارة", ["PEN:10"], ["pay"]),
                                       ("Huda", ["BAG"], ["pay", "cancel"])):
            order = desk.new(customer, items)
            for step in steps:
                desk.step(order.number, step)
        for name in REPORTS:
            print(f"--- {name}\\n{as_text(db, name)}")
        in_sql = db.execute("SELECT SUM(total) FROM totals WHERE status IN ('paid', 'shipped', 'delivered')").fetchone()[0]
        print("the same total from Python and from SQL:", desk.sales(), in_sql == int(desk.sales().amount * 100))
        other = app.OrderDesk(SqliteStore(db), Outbox(), now=now)     # a second person opens the program
        other.step(1, "ship")
        try:
            desk.step(1, "cancel")
        except OrderError as e:
            print("refused:", e)


def main(args):
    sys.stdout.reconfigure(encoding="utf-8")
    if args == ["--practice"]:
        return practice()
    with closing(connect(os.environ.get("SHOP_DB", "shop.db"))) as db:
        match args:
            case ["import", path]:
                added, there, refused = import_json(db, Path(path).read_text(encoding="utf-8"))
                print(f"{added} added, {there} already there, {len(refused)} refused", *refused, sep="\\n")
            case ["report", name] if name in REPORTS:
                print(as_text(db, name))
            case ["backup", path]:
                print(backup(db, path), "orders in", path)
            case [("import" | "report" | "backup"), *_]:
                sys.exit(f"{__doc__}\\nreports: {', '.join(REPORTS)}")
            case _:
                app.main(args, open_store=lambda _: SqliteStore(db))


if __name__ == "__main__":
    main(sys.argv[1:])

# ----- test_shop.py -----
"""python test_shop.py: databases in memory, and one temporary folder."""
import json
import random
import sqlite3
import tempfile
from contextlib import closing
from datetime import datetime, timedelta
from pathlib import Path

from app import OrderDesk
from database import MIGRATIONS, backup, connect
from doors import MemoryStore, Outbox
from orders import OrderError
from reports import run
from shop import OLD_FILE
from sqlite_store import SqliteStore, import_json

NOW = datetime(2027, 1, 4, 9, 30)


def desk(store, box=None, now=lambda: NOW):
    return OrderDesk(store, box or Outbox(), now=now)


def refused(work, word, kind=OrderError):
    try:
        work()
    except kind as e:
        assert word in str(e), e
    else:
        raise AssertionError("it was accepted")


def count(db, table):
    return db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]


def test_same_agreement_as_the_old_store():
    results = []
    for store in (MemoryStore(), SqliteStore(connect(":memory:"))):
        d = desk(store)
        d.new("سارة", ["PEN:3", "BAG"], discount=7)
        d.new("Omar", ["DESK"])
        d.step(1, "pay")
        d.step(1, "ship")
        d.step(2, "cancel")
        orders, unsent = store.load()
        results.append(([order.to_dict() for order in orders.values()], unsent, str(d.sales())))
    assert results[0] == results[1]


def test_messages_wait_in_order():
    db, box = connect(":memory:"), Outbox(fail=3)
    for _ in range(3):
        desk(SqliteStore(db), box).new("Sara", ["PEN"])
    assert box.messages == [] and count(db, "messages") == 3
    desk(SqliteStore(db), box).step(1, "pay")
    assert [m.split()[-1] for m in box.messages] == ["SAR", "SAR", "SAR", "paid"] and count(db, "messages") == 0


def test_two_people_at_once():
    db = connect(":memory:")
    a = desk(SqliteStore(db))
    a.new("Sara", ["PEN"])
    b = desk(SqliteStore(db))
    b.step(1, "cancel")
    refused(lambda: a.step(1, "pay"), "someone else")
    c = desk(SqliteStore(db))
    c.new("Omar", ["BAG"])
    refused(lambda: b.new("Huda", ["BAG"]), "try again")
    assert not db.in_transaction and count(db, "customers") == 2, "nothing is left of Huda"
    orders, _ = SqliteStore(db).load()
    assert [(o.customer, str(o.status)) for o in orders.values()] == [("Sara", "cancelled"), ("Omar", "new")]


def test_the_database_guards_itself():
    db = connect(":memory:")
    desk(SqliteStore(db)).new("Sara", ["PEN"])
    for sql in ("INSERT INTO orders (number, customer_id, status) VALUES (9, 77, 'new')",
                "UPDATE orders SET status = 'piad'", "UPDATE lines SET quantity = 0",
                "UPDATE lines SET halalas = 'cheap'", "DELETE FROM customers"):
        refused(lambda: db.execute(sql), "", sqlite3.IntegrityError)
    with db:
        db.execute("DELETE FROM orders")
    assert count(db, "lines") == count(db, "steps") == 0


def test_sql_and_python_agree_to_the_halala():
    random.seed(18)
    db, clock = connect(":memory:"), [NOW]
    d = desk(SqliteStore(db), now=lambda: clock[0])
    for _ in range(120):
        clock[0] += timedelta(days=random.randint(0, 2), hours=5)
        items = [f"{sku}:{random.randint(1, 9)}" for sku in random.sample(["PEN", "BAG", "DESK"], random.randint(1, 3))]
        order = d.new(random.choice(["Sara", "Omar", "Huda"]), items, discount=random.randint(0, 50))
        for step in random.choice([[], ["pay"], ["pay", "ship"], ["cancel"], ["pay", "cancel"]]):
            d.step(order.number, step)
    in_sql = {row["number"]: row["total"] for row in db.execute("SELECT number, total FROM totals")}
    assert in_sql == {n: int(o.total.amount * 100) for n, o in d.orders.items()}
    for name in ("months", "customers"):
        names, rows = run(db, name)
        assert round(sum(row[names.index("total")] for row in rows) * 100) == int(d.sales().amount * 100), name


def test_import():
    db = connect(":memory:")
    added, there, wrong = import_json(db, OLD_FILE)
    assert (added, there, len(wrong)) == (1, 0, 1) and "quantity" in wrong[0]
    assert import_json(db, OLD_FILE)[:2] == (0, 1)
    old = json.loads(OLD_FILE)["orders"][0]
    assert SqliteStore(db).load()[0][1].to_dict() == old


def test_an_old_file_is_upgraded_and_backed_up():
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "shop.db"
        with closing(connect(path, MIGRATIONS[:1])) as db:                   # the file of the first version
            desk(SqliteStore(db)).new("Sara", ["PEN:2"])
        with closing(connect(path)) as db:
            assert db.execute("PRAGMA user_version").fetchone()[0] == 2
            assert db.execute("SELECT total FROM totals").fetchone()[0] == 1265
            assert backup(db, Path(folder) / "copy.db") == 1
            refused(lambda: backup(db, Path(folder) / "copy.db"), "copy.db", FileExistsError)
        refused(lambda: connect(path, MIGRATIONS[:1]), "newer", RuntimeError)


if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
            print("ok", name)
    print("all tests passed")`,
  pitfalls: [
    B('`save` تحذف كل شيء ثم تكتب كل شيء. تعمل، وتمحو ما كتبه غيرك قبل ثانية.', 'A `save` that deletes everything and then writes everything. It works, and wipes out what somebody else wrote a second ago.'),
    B('حساب الضريبة في كل تقرير من جديد. واحد يقرب كل سطر، وآخر يقرب المجموع، والفرق هللات يبحث عنها المحاسب.', 'Counting the tax again in each report. One rounds each line and another rounds the sum, and the difference is a few halalas that the accountant looks for.'),
    B('`customers` مكررة: `Sara` و`sara` و`Sara ` بمسافة. القاعدة تراهم ثلاثة. نظّف الاسم قبل أن يصل إليها.', 'Repeated `customers`: `Sara`, `sara`, and `Sara ` with a space. For the database they are three. Clean the name before it gets there.'),
    B('تعديل الخطوة 1 في `MIGRATIONS` بعد أن صار عندك `shop.db`. لن تُشغل ثانية. أضف خطوة 3.', 'Changing step 1 of `MIGRATIONS` when you already have a `shop.db`. It will not run again. Add a step 3.')
  ],
  test: [
    Q(B('ما الذي يجعل ملف JSON لا يكفي؟', 'What makes a JSON file not enough?'), [B('يكتب فيه برنامجان', 'Two programs write to it'), B('فيه نصوص عربية كثيرة', 'It has a lot of Arabic text'), B('إعدادات فيها عشرة أسطر', 'It has settings of ten lines'), B('يُقرأ مرة عند البداية', 'It is read once at the start')], B('كل منهما يكتب الملف كله، فيضيع عمل الأول. والقاعدة ترتب الكتّاب.', 'Each writes the whole file, so the work of the first is lost. A database puts the writers in a line.')),
    T(B('أكمل السؤال ليعيد الأغلى أولاً: `SELECT name FROM products ORDER BY price ____`', 'Complete the question so that the dearest comes first: `SELECT name FROM products ORDER BY price ____`'), ['DESC', 'desc'], B('بدونها يكون الترتيب من الأصغر إلى الأكبر، وهو `ASC`.', 'With nothing the order is from the smallest, which is `ASC`.')),
    Q(B('`WHERE city = \'Riyadh\' OR city = \'Jeddah\' AND total > 100`. من يدخل خطأ؟', '`WHERE city = \'Riyadh\' OR city = \'Jeddah\' AND total > 100`. Who gets in by mistake?'), [B('طلبات الرياض الصغيرة', 'Small orders of Riyadh'), B('طلبات جدة الصغيرة', 'Small orders of Jeddah'), B('كل طلبات الدمام الملغاة', 'All orders of Dammam'), B('طلبات بلا مدينة', 'Orders with no city')], B('`AND` تُحسب أولاً، فالشرط على المبلغ لجدة وحدها. استعمل `IN` أو الأقواس.', '`AND` is worked out first, so the condition on the amount is for Jeddah only. Use `IN` or brackets.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\ndb.executemany("INSERT INTO t VALUES (?)", [(1,), (None,), (3,)])\nprint(db.execute("SELECT COUNT(*), COUNT(n) FROM t").fetchone())\n```', 'What does this code print?\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\ndb.executemany("INSERT INTO t VALUES (?)", [(1,), (None,), (3,)])\nprint(db.execute("SELECT COUNT(*), COUNT(n) FROM t").fetchone())\n```'), ['(3, 2)', '(3,2)'], B('`COUNT(n)` لا تعد الصف الذي فيه `NULL`، و`COUNT(*)` تعد كل صف.', '`COUNT(n)` does not count the row that has a `NULL`.'), {}, 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\ndb.executemany("INSERT INTO t VALUES (?)", [(1,), (None,), (3,)])\nprint(db.execute("SELECT COUNT(*), COUNT(n) FROM t").fetchone())'),
    Q(B('كيف تحفظ تاريخاً في SQLite؟', 'How do you keep a date in SQLite?'), [B('نصاً `2027-01-04`', 'As the text `2027-01-04`'), B('نصاً `04/01/2027`', 'As the text `04/01/2027`'), B('في عمود نوعه `DATE`', 'In a column of type `DATE`'), B('ثلاثة أعمدة منفصلة', 'In three separate columns')], B('السنة ثم الشهر ثم اليوم، فترتيب النصوص هو ترتيب الأيام. ولا يوجد نوع للتاريخ.', 'The year, then the month, then the day, so the order of the texts is the order of the days. There is no type for dates.')),
    Q(B('ما الذي تمنعه `STRICT`؟', 'What does `STRICT` stop?'), [B('نصاً في عمود أعداد', 'A text among numbers'), B('صفين متطابقين تماماً', 'Two rows that are the same'), B('سؤالاً بلا `WHERE`', 'A question with no `WHERE`'), B('الكتابة من برنامج آخر', 'Writing from another program')], B('وبدونها تقبل SQLite أي شيء في أي عمود تقريباً.', 'With no `STRICT`, SQLite takes nearly anything in any column.')),
    Q(B('اسم المستخدم `x\' OR \'1\'=\'1` وصل إلى `WHERE name = ?`. ما الذي يعود؟', 'The user name `x\' OR \'1\'=\'1` reached `WHERE name = ?`. What comes back?'), [B('لا شيء على الإطلاق', 'Nothing: nobody has that name'), B('كل صفوف الجدول بلا استثناء', 'All of the rows of the table'), B('خطأ في كتابة جملة SQL', 'A syntax error in the SQL'), B('الصف الأول فقط من الجدول', 'Only the first row of the table')], B('مع `?` هو نص يُقارن به لا أكثر، مهما كان فيه.', 'With a `?` it is a text to compare with, whatever is in it.')),
    T(B('أي علامة تكتب مكان كل قيمة في `db.execute`؟', 'Which sign do you write in place of each value in `db.execute`?'), ['?'], B('وفي psycopg مع Postgres هي `%s`، وفي n8n هي `$1`.', 'In psycopg with Postgres it is `%s`, and in n8n it is `$1`.')),
    Q(B('`DELETE FROM orders` بلا `WHERE` داخل `with db:`. كيف تنقذ البيانات؟', '`DELETE FROM orders` with no `WHERE`, inside a `with db:`. How do you save the data?'), [B('ارفع خطأ قبل نهاية `with`', 'Raise an error inside the `with`'), B('أغلق البرنامج بعد نهاية `with`', 'Close the program after it ends'), B('اكتب `db.commit()` في الحال', 'Write `db.commit()` at once'), B('أعد تشغيل الجملة بشرط', 'Run it again with a condition')], B('ما دامت المعاملة مفتوحة فالتراجع ممكن. وبعد `commit` لا يبقى إلا النسخة الاحتياطية.', 'While the transaction is open you can go back. After the `commit` only the backup is left.')),
    Q(B('كيف تعرف أن `UPDATE` لم تجد الصف؟', 'How do you know that an `UPDATE` did not find the row?'), [B('`rowcount` يساوي صفراً', '`rowcount` is zero'), B('يقع `IntegrityError`', 'There is an `IntegrityError`'), B('`lastrowid` تعيد `None`', '`lastrowid` is `None`'), B('`fetchone()` ترفع خطأ', '`fetchone()` raises an error')], B('لا خطأ يظهر. فافحصه، وقل للمستخدم إن الرقم غير موجود.', 'No error shows. So check it, and tell the user.')),
    Q(B('طلب وأسطره في معاملتين. توقف البرنامج بينهما. ما الذي بقي؟', 'An order and its lines are in two transactions. The program stopped in between. What is left?'), [B('طلب بلا أسطر', 'An order with no lines'), B('أسطر بلا طلب', 'Lines with no order'), B('الاثنان كاملان', 'Both of them, complete'), B('لا شيء منهما', 'Neither of them')], B('ما لا معنى لبعضه بلا بعض في معاملة واحدة.', 'Things that mean nothing without each other go in one transaction.')),
    T(B('ما الكلمة الإنجليزية للعودة عن كل ما في المعاملة؟', 'What is the word for undoing all that is in a transaction?'), ['rollback', 'ROLLBACK', 'roll back'], B('تحدث وحدها إذا خرج خطأ من `with db:`، والخطأ يصل إليك.', 'It happens by itself when an error comes out of a `with db:`.')),
    Q(B('كيف تقرأ `row["name"]` بدل `row[1]`؟', 'How do you read `row["name"]` in place of `row[1]`?'), [B('`db.row_factory = sqlite3.Row`', '`db.row_factory = sqlite3.Row`'), B('`SELECT name AS "name"`', '`SELECT name AS "name"`'), B('`db.execute(...).fetchdict()`', '`db.execute(...).fetchdict()`'), B('`sqlite3.connect(path, dict=True)`', '`sqlite3.connect(path, dict=True)`')], B('و`dict(row)` بعدها قاموس، و`Product(**row)` كائن.', 'After that `dict(row)` is a dictionary, and `Product(**row)` is an object.')),
    Q(B('كم صفاً يعيد `JOIN` بلا `ON` بين 4 عملاء و6 طلبات؟', 'How many rows does a `JOIN` with no `ON` return, for 4 customers and 6 orders?'), [B('24', '24'), B('10', '10'), B('6', '6'), B('4', '4')], B('كل عميل مع كل طلب. إذا زادت الصفوف عما تتوقع فابحث عن `ON`.', 'Each customer with each order. When there are more rows than you expect, look for the `ON`.'), 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE a (x); CREATE TABLE b (y); INSERT INTO a VALUES (1), (2), (3), (4); INSERT INTO b VALUES (1), (2), (3), (4), (5), (6);")\nprint(db.execute("SELECT COUNT(*) FROM a JOIN b").fetchone()[0])'),
    Q(B('أي سؤال يجد من لم يطلب قط؟', 'Which question finds those who never ordered?'), [B('`LEFT JOIN ... WHERE o.id IS NULL`', '`LEFT JOIN ... WHERE o.id IS NULL`'), B('`JOIN ... WHERE o.id IS NULL`', '`JOIN ... WHERE o.id IS NULL`'), B('`LEFT JOIN ... WHERE o.id = NULL`', '`LEFT JOIN ... WHERE o.id = NULL`'), B('`JOIN ... GROUP BY c.id HAVING COUNT(*) = 0`', '`JOIN ... GROUP BY c.id HAVING COUNT(*) = 0`')], B('`JOIN` يحذفهم قبل أن يصل الشرط، و`= NULL` لا تجد أحداً.', 'A `JOIN` drops them before the condition is reached, and `= NULL` finds nobody.')),
    T(B('أي كلمة تصفي المجموعات بعد `GROUP BY`؟', 'Which word filters the groups after a `GROUP BY`?'), ['HAVING', 'having'], B('و`WHERE` تصفي الصفوف قبل أن تُجمع في مجموعات.', '`WHERE` filters the rows before it.')),
    Q(B('مجموع التقرير ضعف مجموع الدفعات. أول ما تشك فيه؟', 'The total of a report is twice the sum of the payments. What do you suspect first?'), [B('ربط يكرر الصفوف قبل الجمع', 'A join that repeats rows'), B('تقريب خاطئ في الكسور العشرية', 'A wrong rounding of the fractions'), B('صفوف فيها `NULL` في المبلغ', 'Rows that have a `NULL` as the amount'), B('ترتيب خاطئ في `ORDER BY`', 'A wrong order in the `ORDER BY`')], B('جدولان فيهما صفوف كثيرة للطلب نفسه. لخص كلاً منهما وحده أولاً.', 'Two tables that have many rows for the same order. Sum up each of them alone first.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE t (n INTEGER); INSERT INTO t VALUES (5), (1), (3);")\nprint([r[0] for r in db.execute("SELECT SUM(n) OVER (ORDER BY n) FROM t ORDER BY n")])\n```', 'What does this code print?\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE t (n INTEGER); INSERT INTO t VALUES (5), (1), (3);")\nprint([r[0] for r in db.execute("SELECT SUM(n) OVER (ORDER BY n) FROM t ORDER BY n")])\n```'), ['[1, 4, 9]', '[1,4,9]', '1, 4, 9'], B('مجموع متراكم: كل صف يرى ما قبله، ولا يندمج صف في آخر.', 'A running total: each row sees those before it, and no row merges into another.'), {}, 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE t (n INTEGER); INSERT INTO t VALUES (5), (1), (3);")\nprint([r[0] for r in db.execute("SELECT SUM(n) OVER (ORDER BY n) FROM t ORDER BY n")])'),
    Q(B('تريد آخر طلب لكل عميل. ما الأداة؟', 'You want the last order of each customer. Which tool?'), [B('`ROW_NUMBER()` داخل كل عميل', '`ROW_NUMBER()` for each one'), B('`ORDER BY day DESC LIMIT 1`', '`ORDER BY day DESC LIMIT 1`'), B('`SELECT DISTINCT customer_id`', '`SELECT DISTINCT customer_id`'), B('`GROUP BY day` ثم `MAX(id)`', '`GROUP BY day`, and then `MAX(id)`')], B('`PARTITION BY customer_id ORDER BY day DESC`، ثم خذ رقم 1 من كل عميل.', '`PARTITION BY customer_id ORDER BY day DESC`, and then take number 1 of each customer.')),
    Q(B('مدينة العميل مكتوبة في كل طلب. ما الضرر؟', 'The city of a customer is written in each order. What is the harm?'), [B('يتغير في مكان دون آخر', 'It may change in one place only'), B('SQLite ترفض تكرار النصوص', 'SQLite refuses texts that repeat'), B('الربط بين الجداول يتوقف', 'Joining the tables stops working'), B('لا ضرر، والقراءة أسهل دائماً', 'None, and reading is always easier')], B('كل معلومة في مكان واحد. والاستثناء ما يجب أن يبقى كما كان يوم البيع.', 'Each fact in one place. The exception is what has to stay as it was on the day of the sale.')),
    Q(B('أي عمود أنسب مفتاحاً أساسياً للعميل؟', 'Which column suits best as the primary key of a customer?'), [B('رقم `id` لا معنى له', 'An `id` that means nothing'), B('رقم هاتفه المحمول', 'The mobile phone number'), B('بريده الإلكتروني', 'The email address'), B('اسمه الكامل كما في الهوية', 'The full name as in the ID card')], B('الهاتف والبريد يتغيران، والاسم يتكرر. اجعل البريد `UNIQUE` إن أردت.', 'A phone and an email change, and a name repeats. Make the email `UNIQUE` if you like.')),
    T(B('أكمل: `PRAGMA ____________ = ON` لتفحص SQLite الروابط بين الجداول.', 'Complete: `PRAGMA ____________ = ON`, so that SQLite checks the ties between tables.'), ['foreign_keys', 'FOREIGN_KEYS'], B('مع كل اتصال من جديد، فمكانها دالة `connect`.', 'It is needed again on each connection, so its place is the `connect` function.')),
    Q(B('`CHECK (quantity > 0)` وأدخلت `NULL`. ما الذي يحدث؟', '`CHECK (quantity > 0)`, and you insert a `NULL`. What happens?'), [B('يُقبل: الجواب «لا أعرف»', 'It is taken: the answer is “unknown”'), B('يُرفض بخطأ `CHECK`', 'It is refused by the `CHECK`'), B('يتحول إلى صفر', 'It becomes a zero'), B('يتحول إلى القيمة البديلة 1', 'It becomes the default value, 1')], B('`CHECK` ترفض «لا» فقط. فاكتب `NOT NULL` معها.', 'A `CHECK` refuses only a “no”. So write a `NOT NULL` with it.'), 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (q INTEGER CHECK (q > 0))")\ndb.execute("INSERT INTO t VALUES (NULL)")\nprint("It is taken: the answer is “unknown”")'),
    Q(B('`WHERE SUBSTR(day, 1, 7) = \'2027-01\'` بطيء مع أن على `day` فهرساً. لماذا؟', '`WHERE SUBSTR(day, 1, 7) = \'2027-01\'` is slow, although `day` has an index. Why?'), [B('الدالة تعطل الفهرس', 'The function stops the index'), B('الفهارس لا تعمل مع النصوص', 'Indexes do not work with texts'), B('الشهر الأول فيه صفوف أكثر', 'The first month has more rows'), B('يجب أن يكون الفهرس `UNIQUE`', 'The index has to be `UNIQUE`')], B('اكتب مدى: `day >= \'2027-01-01\' AND day < \'2027-02-01\'`.', 'Write a range: `day >= \'2027-01-01\' AND day < \'2027-02-01\'`.')),
    Q(B('أي عمود تفهرسه أولاً؟', 'Which column do you index first?'), [B('`orders.customer_id`، للربط', '`orders.customer_id`, for joins'), B('`orders.id`، وهو المفتاح الأساسي', '`orders.id`, which is the primary key'), B('`orders.notes`، وهو نص طويل', '`orders.notes`, which is a long text'), B('كل الأعمدة، فالسرعة مطلوبة', 'All of the columns, for speed')], B('المفتاح الأساسي مفهرس من البداية. والأجنبي لا يُفهرس وحده.', 'The primary key has an index from the start. A foreign key does not get one by itself.')),
    Q(B('ما الذي تحتاج إليه `ON CONFLICT (sku)` لتعمل؟', 'What does `ON CONFLICT (sku)` need in order to work?'), [B('`UNIQUE` أو مفتاحاً على `sku`', 'A `UNIQUE` or a key on `sku`'), B('فهرساً عادياً على العمود `sku`', 'A plain index on `sku`'), B('`NOT NULL` على كل الأعمدة', '`NOT NULL` on all columns'), B('جدولاً فيه صفوف من قبل', 'A table that already has rows')], B('منه تعرف القاعدة أن الصف موجود، فتحدثه بدل أن تضيفه.', 'This is how the database knows that the row is there.')),
    T(B('ما الكلمة الإنجليزية لجملة تضيف الصف أو تحدثه إذا كان موجوداً؟', 'What is the word for a statement that adds a row, or updates it if it is there?'), ['upsert', 'UPSERT'], B('ولأن تشغيلها مرتين لا يضر، تصلح لكل مزامنة ليلية.', 'Because running it twice does no harm, it suits every nightly sync.')),
    Q(B('خرج برنامجك إلى الناس وتحتاج إلى عمود جديد. ما الصحيح؟', 'Your program is out with people, and you need a new column. What is right?'), [B('خطوة جديدة في آخر `MIGRATIONS`', 'A new step at the end of `MIGRATIONS`'), B('تعديل `CREATE TABLE` في الخطوة 1', 'Changing the `CREATE TABLE` in step 1'), B('أن يحذفوا الملف ويبدؤوا من جديد', 'They delete the file and start again'), B('جدول جديد بلا أي ربط بالقديم', 'A new table with no tie to the old')], B('من وصل إلى الخطوة 1 لن يشغلها ثانية. و`user_version` تعرف أين وصل كل ملف.', 'Those who got past step 1 will not run it again. `user_version` knows how far each file got.')),
    Q(B('لماذا `BEGIN` مكتوبة بيدك في الترقية؟', 'Why is the `BEGIN` written by hand in a migration?'), [B('بايثون لا تفتحها قبل `CREATE`', 'Python opens none before a `CREATE`'), B('`with db:` لا تعمل بلا `BEGIN`', '`with db:` does not work without it'), B('`CREATE` ممنوعة خارج معاملة', '`CREATE` is forbidden outside one'), B('لتعمل الخطوات أسرع قليلاً', 'So that the steps run a bit faster')], B('بدونها تبقى الجداول التي صُنعت قبل الخطأ، فلا هي نسخة 1 ولا 2.', 'Without it the tables made before the error stay, and the file is neither version 1 nor version 2.')),
    Q(B('لماذا فتحنا `Decimal` من النص عند تحميل CSV؟', 'Why did we make the `Decimal` from the text when we loaded the CSV?'), [B('`float` يضيع هللة أحياناً', 'A `float` loses a halala at times'), B('`Decimal` أسرع من `float`', 'A `Decimal` is faster than a `float`'), B('SQLite لا تقبل `float`', 'SQLite does not take a `float`'), B('CSV لا يحمل كسوراً', 'A CSV cannot hold fractions')], B('`int(4.35 * 100)` هي 434، لا 435 التي تتوقعها.', '`int(4.35 * 100)` is 434, and not the 435 that you expect.')),
    Q(B('ما أسلم طريقة لنسخ `shop.db` والبرنامج يعمل؟', 'What is the safest way to copy `shop.db` while the program runs?'), [B('`db.backup(target)`', '`db.backup(target)`'), B('`shutil.copy("shop.db", ...)`', '`shutil.copy("shop.db", ...)`'), B('نسخ ولصق من المجلد', 'Copy and paste in the folder'), B('`SELECT *` إلى ملف نصي', '`SELECT *` into a text file')], B('ثم `PRAGMA integrity_check` على النسخة، وعد الصفوف.', 'Then a `PRAGMA integrity_check` on the copy, and a count of the rows.')),
    Q(B('معاملة فيها `requests.get` لكل صف. ما الذي يراه غيرك؟', 'A transaction has a `requests.get` for each row. What do others see?'), [B('`database is locked`', '`database is locked`'), B('صفوفاً نصف مكتوبة', 'Rows that are half written'), B('جدولاً فارغاً', 'An empty table'), B('لا يلاحظ أحد شيئاً أبداً', 'Nobody notices anything')], B('الكاتب واحد في اللحظة. اجلب كل شيء أولاً، ثم افتح المعاملة.', 'There is one writer at a time. Fetch everything first, and then open the transaction.')),
    Q(B('ما الذي **لا** تحتاج إلى تعلمه من جديد في Postgres؟', 'What do you **not** have to learn again in Postgres?'), [B('`JOIN` و`GROUP BY`', '`JOIN` and `GROUP BY`'), B('الصلاحيات والمستخدمون', 'Permissions and users'), B('أنواع التاريخ والمال', 'The types for dates and money'), B('تشغيل الخادم ومراقبته', 'Running the server')], B('SQL نفسها تقريباً. والجديد هو الخادم والصلاحيات والأنواع الحقيقية.', 'It is nearly the same SQL. What is new is the server, the permissions and the real types.')),
    Q(B('فتح شخصان الطلب. كيف تكتشف أن الأول غيره قبل الثاني؟', 'Two people opened an order. How do you find out that the first changed it before the second?'), [B('`UPDATE` بشرط الحالة التي رأيتها', 'An `UPDATE` with the status you saw'), B('قراءة الطلب مرتين قبل عرضه عليهما', 'Reading it twice before you show it to them'), B('`with db:` وحدها تكفي لذلك', 'A `with db:` alone is enough'), B('فهرس `UNIQUE` على الحالة', 'A `UNIQUE` index on the status')], B('صفر صفوف تعني أن الحالة لم تعد كما رأيتها. قل له أن يفتح الطلب من جديد.', 'Zero rows mean that the status is no longer the one you saw. Tell them to open the order again.')),
    Q(B('لماذا الطلب الجديد `INSERT` لا upsert؟', 'Why is a new order an `INSERT`, and not an upsert?'), [B('upsert تكتب فوق طلب غيرك', 'An upsert may overwrite an order'), B('upsert لا تعمل مع المفاتيح', 'An upsert does not work with keys'), B('`INSERT` لا تفشل أبداً', 'An `INSERT` never fails'), B('upsert لا تدخل في معاملة', 'An upsert cannot be in a transaction')], B('رقم مأخوذ يعني أن شخصاً آخر سبقك. الرفض هنا هو الصحيح.', 'A number that is taken means that somebody was faster. Refusing is right here.')),
    Q(B('ما `VIEW`؟', 'What is a `VIEW`?'), [B('سؤال محفوظ باسم، تسأله كجدول', 'A saved question, asked like a table'), B('نسخة من الجدول تُحدث كل ليلة', 'A copy of a table, renewed each night'), B('جدول لا يستطيع أحد أن يقرأه', 'A table that nobody can read'), B('شاشة تعرض القاعدة في المتصفح', 'A screen that shows the database')], B('يُحسب عند كل سؤال، فهو جديد دائماً. وحساب الضريبة فيه مرة واحدة.', 'It is counted at each question, so it is always fresh. The tax is counted in it, and nowhere else.')),
    T(B('ما ناتج هذا الكود؟ (تقريب النصف إلى أعلى بأعداد صحيحة)\n\n```\nnet = 1150\nprint((net * 15 + 50) // 100)\n```', 'What does this code print? (rounding a half up, with whole numbers)\n\n```\nnet = 1150\nprint((net * 15 + 50) // 100)\n```'), ['173'], B('172.5 هللة تصير 173، بلا `float` وبلا خطأ فيه.', '172.5 halalas become 173, with no `float`.'), {}, 'net = 1150\nprint((net * 15 + 50) // 100)'),
    Q(B('وصل ملف فيه 5000 صف، و4000 منها مرفوضة. ما الصحيح؟', 'A file of 5000 rows came, and 4000 of them were refused. What is right?'), [B('لا تحمل شيئاً، وأخبر من أرسله', 'Load nothing, and tell the sender'), B('تحميل الألف الصحيحة وإكمال العمل', 'Load the good thousand and go on'), B('تحويل القيم الخاطئة إلى `NULL`', 'Turn the wrong values into `NULL`'), B('إعادة المحاولة بعد عشر دقائق', 'Try again after ten minutes')], B('المشكلة في الملف كله: عمود تغير مكانه، أو شكل تاريخ آخر.', 'The trouble is in the whole file: a column moved, or the dates have another shape.')),
    Q(B('أين تعمل فحوص المشروع؟', 'Where do the tests of the project run?'), [B('على قاعدة جديدة في الذاكرة', 'On a new database in memory'), B('على `shop.db` التي يعمل عليها المحل', 'On the `shop.db` that the shop works on'), B('على خادم Postgres بعيد', 'On a Postgres server far away'), B('على ملف JSON قديم', 'On an old JSON file')], B('لأن المخزن يأخذ `db` من الخارج. لا خطر على بيانات أحد، ولا فحص يؤثر في آخر.', 'That works as the store takes the `db` from outside. Nobody’s data is in danger, and no test touches another.')),
    O(B('رتّب نقل برنامج من ملف JSON إلى قاعدة بيانات.', 'Put in order the moving of a program from a JSON file to a database.'), [B('تصميم الجداول وقواعدها', 'Design the tables and their rules'), B('مخزن جديد بالاتفاق نفسه، مع فحوصه', 'A new store with the same agreement, and its tests'), B('استيراد نسخة من البيانات القديمة', 'Import a copy of the old data'), B('مقارنة العدد والمجموع بين الاثنين', 'Compare the count and the total of the two'), B('التحول إلى الجديد، وحفظ القديم', 'Switch to the new one, and keep the old')], B('ولا تحذف الملف القديم حتى يمر شهر على الجديد.', 'Do not delete the old file until the new one has worked for a month.')),
    O(B('رتّب ما تعمله `save` في المشروع.', 'Put in order what `save` does in the project.'), [B('تحويل الطلبات إلى قواميس', 'Turn the orders into dictionaries'), B('فتح معاملة', 'Open a transaction'), B('كتابة الجديد والمتغير فقط', 'Write only the new and the changed'), B('الحفظ: كله أو لا شيء', 'Commit: all of it or none'), B('تذكر ما صار في الملف', 'Remember what is now in the file')], B('إذا فشلت المعاملة بقي `known` كما كان، فلا يظن البرنامج أنه حفظ.', 'If the transaction fails, `known` stays as it was, so the program does not think that it saved.'))
  ]
};
