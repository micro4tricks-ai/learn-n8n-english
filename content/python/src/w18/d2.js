// Python week 18, day 2 — Python and SQL safely: parameters and SQL injection, INSERT, UPDATE and DELETE, transactions with commit and rollback, rows by name, errors and closing.
// Checked 2026-12-29 on Python 3.14 with its own sqlite3.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بايثون و SQL بأمان', 'Python and SQL, safely'),
  goal: B('تمرر القيم إلى SQL دون أن يستطيع أحد أن يغير سؤالك، وتغير البيانات مجموعة واحدة: كلها أو لا شيء، وتقرأ الصفوف بأسماء الأعمدة.',
    'You pass values to SQL so that nobody can change your question, you change data as one group: all of it or none, and you read rows by the names of the columns.'),
  learn: [
    L(B('لا تلصق القيم في السؤال', 'Do not paste values into the question'),
      B('`f"SELECT * FROM users WHERE name = \'{name}\'"` تعمل مع Sara. ثم يكتب أحدهم في خانة الاسم:\n\n```\nx\' OR \'1\'=\'1\n```\n\nفيصير السؤال `WHERE name = \'x\' OR \'1\'=\'1\'`، وهو صحيح لكل صف: خرجت كل البيانات. هذا **SQL injection**، من أقدم الثغرات وما زال يسرق البيانات كل عام. وليس المهاجم وحده يكسرها: `O\'Brien` اسم حقيقي يوقف برنامجك.\n\n**الحل:** اكتب `?` مكان كل قيمة، ومرر القيم وحدها:\n\n```\ndb.execute("SELECT * FROM users WHERE name = ?", (name,))\n```\n\nيصل السؤال والقيم إلى القاعدة منفصلين، فلا تصير القيمة أمراً مهما كُتب فيها. ولاحظ الفاصلة: `(name,)` صف من قيمة واحدة.\n\n**وبالأسماء** حين تكثر القيم: `VALUES (:name, :city)` مع قاموس.\n\n**وما لا يقبله `?`**: اسم جدول أو عمود، و`DESC`. إذا اختار المستخدم عمود الترتيب، فقارن اختياره بقائمة تكتبها أنت، ولا تلصق ما وصل.\n\nوفي n8n الشيء نفسه: `$1` وQuery Parameters في عقدة Postgres.',
        '`f"SELECT * FROM users WHERE name = \'{name}\'"` works with Sara. Then somebody types into the name field:\n\n```\nx\' OR \'1\'=\'1\n```\n\nThe question becomes `WHERE name = \'x\' OR \'1\'=\'1\'`, which is true for each row: all of the data came out. This is **SQL injection**, one of the oldest holes, and it still steals data every year. It is not only an attacker who breaks it: `O\'Brien` is a real name that stops your program.\n\n**The answer:** write a `?` in place of each value, and pass the values apart:\n\n```\ndb.execute("SELECT * FROM users WHERE name = ?", (name,))\n```\n\nThe question and the values reach the database separately, so a value cannot become a command, whatever is written in it. Look at the comma: `(name,)` is a tuple with one value.\n\n**With names**, when there are many values: `VALUES (:name, :city)` with a dictionary.\n\n**What a `?` cannot be**: the name of a table or a column, or `DESC`. If the user chooses the column to sort by, compare the choice with a list that you wrote, and do not paste what came in.\n\nIt is the same in n8n: `$1` and Query Parameters in the Postgres node.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, phone TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)", [("Sara", "055-1"), ("Omar", "055-2"), ("O'Brien", "055-3")])

def bad(name):
    return db.execute(f"SELECT phone FROM users WHERE name = '{name}'").fetchall()

def good(name):
    return db.execute("SELECT phone FROM users WHERE name = ?", (name,)).fetchall()

attack = "x' OR '1'='1"
print("bad :", bad("Sara"), bad(attack))
print("good:", good("Sara"), good(attack), good("O'Brien"))
try:
    bad("O'Brien")
except sqlite3.OperationalError as e:
    print("bad with a real name:", e)

def names(sort):
    columns = {"name": "name", "phone": "phone DESC"}         # the only choices there are
    return [n for (n,) in db.execute(f"SELECT name FROM users ORDER BY {columns[sort]}")]
print(names("phone"))`,
      B('تنظيف القيمة بيدك: `name.replace("\'", "")`. تكسر اسم O\'Brien، وتنسى حالة أخرى. `?` لا تنسى.', 'Cleaning the value by hand: `name.replace("\'", "")`. It breaks the name O\'Brien, and you will forget another case. A `?` does not forget.'), { run: 1 }),
    L(B('إضافة وتعديل وحذف', 'Adding, changing and deleting'),
      B('```\nINSERT INTO products (name, price) VALUES (?, ?)\nUPDATE products SET price = ? WHERE id = ?\nDELETE FROM products WHERE id = ?\n```\n\n**`UPDATE` و`DELETE` بلا `WHERE` تصيب كل الصفوف.** بلا سؤال وبلا تحذير. عادة تحميك: اكتب `SELECT ... WHERE` أولاً، وانظر كم صفاً يعود، ثم غيّر بداية الجملة.\n\nوبعد التنفيذ:\n\n- **`cursor.lastrowid`** رقم الصف الذي أضفته. تحتاج إليه لتربط به أسطر الطلب.\n- **`cursor.rowcount`** كم صفاً تغير. صفر بعد `UPDATE` تعني أن الرقم غير موجود، **ولا خطأ يظهر**. فافحصه.\n- **`RETURNING`** في آخر الجملة تعيد الصف بعد تغييره في السؤال نفسه.\n\n**`executemany`** تأخذ قائمة صفوف. أوضح من حلقة، وأسرع.\n\n**وعدّل بالحساب في القاعدة:** `SET stock = stock - ?` لا «اقرأ ثم اطرح ثم اكتب». فبين القراءة والكتابة قد يبيع غيرك القطعة نفسها.',
        '```\nINSERT INTO products (name, price) VALUES (?, ?)\nUPDATE products SET price = ? WHERE id = ?\nDELETE FROM products WHERE id = ?\n```\n\n**An `UPDATE` or `DELETE` with no `WHERE` hits every row.** There is no question and no warning. A habit protects you: write `SELECT ... WHERE` first, look at how many rows come back, and then change the start of the statement.\n\nAfter it ran:\n\n- **`cursor.lastrowid`** is the number of the row that you added. You need it to tie the lines of an order to it.\n- **`cursor.rowcount`** is how many rows changed. A zero after an `UPDATE` means that there is no such id, **and no error shows**. So check it.\n- **`RETURNING`** at the end of the statement gives back the row after the change, in the same question.\n\n**`executemany`** takes a list of rows. It is clearer than a loop, and faster.\n\n**Change by counting in the database:** `SET stock = stock - ?`, and not “read, then subtract, then write”. Between the reading and the writing somebody else may sell the same piece.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER)")
cursor = db.execute("INSERT INTO products (name, price, stock) VALUES (?, ?, ?)", ("Pen", 5, 100))
print("new id:", cursor.lastrowid)
rows = [{"name": "Bag", "price": 130, "stock": 8}, {"name": "Desk", "price": 1250, "stock": 2}]
print("added:", db.executemany("INSERT INTO products (name, price, stock) VALUES (:name, :price, :stock)", rows).rowcount)

def sell(product_id, quantity):
    """One statement: checks and takes. No time for anyone to get in between."""
    row = db.execute("UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ? RETURNING name, stock",
                     (quantity, product_id, quantity)).fetchone()
    return f"{row[0]}: {row[1]} left" if row else "refused"

print(sell(3, 1), "|", sell(3, 5), "|", sell(99, 1))
print("changed:", db.execute("UPDATE products SET price = 6 WHERE id = 99").rowcount)
print("deleted:", db.execute("DELETE FROM products WHERE price < ?", (100,)).rowcount)
print(db.execute("SELECT name, stock FROM products").fetchall())`,
      B('`UPDATE products SET price = 6` وقد نسيت `WHERE`. كل المنتجات بستة ريالات. ولا تراجع بعد `commit` إلا من نسخة احتياطية.', '`UPDATE products SET price = 6`, and you forgot the `WHERE`. All products cost 6 SAR. After a `commit` there is no way back but a backup.'), { run: 1 }),
    L(B('كلها أو لا شيء: المعاملة', 'All of it or none: a transaction'),
      B('تحويل من حساب إلى حساب: خصم ثم إضافة. إذا توقف البرنامج بينهما ضاع المال. **المعاملة** (transaction) تجمع الخطوتين: تنجحان معاً، أو كأن شيئاً لم يكن.\n\n```\nwith db:\n    db.execute("UPDATE ... balance - ?")\n    db.execute("UPDATE ... balance + ?")\n```\n\n`with db:` تنتهي بلا خطأ: **`commit`**، فيُحفظ كل شيء. وإذا خرج خطأ: **`rollback`**، فيعود كل شيء، والخطأ يخرج إليك.\n\n**اللغز من أمس:** بايثون تفتح معاملة وحدها عند أول `INSERT` أو `UPDATE`. وإذا أغلقت البرنامج بلا `commit`، ضاع ما كتبت. فالجدول بقي، والصفوف اختفت. ولهذا: **كل كتابة داخل `with db:`**.\n\n**والسرعة أيضاً:** كل `commit` ينتظر القرص. ألف إدخال في ألف معاملة بطيء، وفي معاملة واحدة لحظة.\n\n**وما يدخل في معاملة واحدة؟** ما لا معنى لبعضه بلا بعض: الطلب مع أسطره. ولا تضع داخلها اتصالاً بالشبكة: تبقى القاعدة محجوزة لغيرك وأنت تنتظر.',
        'A transfer from one account to another: take, and then add. If the program stops in between, the money is lost. A **transaction** holds the two steps together: both succeed, or it is as if nothing happened.\n\n```\nwith db:\n    db.execute("UPDATE ... balance - ?")\n    db.execute("UPDATE ... balance + ?")\n```\n\n`with db:` ends with no error: a **`commit`**, and all of it is saved. If an error comes out: a **`rollback`**, all of it goes back, and the error comes out to you.\n\n**The riddle of yesterday:** Python opens a transaction by itself at the first `INSERT` or `UPDATE`. If the program closes with no `commit`, what you wrote is lost. So the table stayed, and the rows were gone. This is why **every writing goes inside `with db:`**.\n\n**It is about speed too:** each `commit` waits for the disk. A thousand inserts in a thousand transactions are slow, and in one transaction they take a moment.\n\n**What goes into one transaction?** Things that mean nothing without each other: an order and its lines. Do not put a network call inside: the database stays taken for others while you wait.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INTEGER NOT NULL CHECK (balance >= 0))")
with db:
    db.executemany("INSERT INTO accounts VALUES (?, ?)", [("Sara", 500), ("Omar", 100)])

def transfer(source, target, amount):
    with db:                                             # both steps, or none
        added = db.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, target))
        if added.rowcount == 0:
            raise ValueError(f"no account {target}")
        db.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, source))

def balances():
    return dict(db.execute("SELECT name, balance FROM accounts ORDER BY name"))

transfer("Sara", "Omar", 200)
print(balances())
for source, target, amount in (("Omar", "Sara", 9000), ("Sara", "Nobody", 50)):
    try:
        transfer(source, target, amount)
    except (sqlite3.IntegrityError, ValueError) as e:
        print(type(e).__name__, e, "->", balances())     # Sara did not keep the 9000`,
      B('`except` **داخل** `with db:` تمسك الخطأ وتكمل. لم يخرج شيء من `with`، فحُفظ نصف العمل. امسك الخطأ خارجها.', 'An `except` **inside** the `with db:` that catches the error and goes on. Nothing came out of the `with`, so half of the work was saved. Catch the error outside of it.'), { run: 1 }),
    L(B('صفوف بأسماء', 'Rows with names'),
      B('الصف يأتي `tuple`. و`row[3]` لا تقول شيئاً، وتنكسر إذا أضفت عموداً. اكتب بعد الاتصال:\n\n```\ndb.row_factory = sqlite3.Row\n```\n\nفتقرأ `row["price"]`، وتبقى `row[0]` تعمل، و`dict(row)` قاموس جاهز لـ JSON أو لقالب Jinja2.\n\n**وإلى صنفك:** `Product(**row)` إذا كانت الأعمدة بأسماء الحقول. فيمر كل صف بفحوص `__post_init__`.\n\n**وقراءة الناتج:**\n\n- `fetchone()` صف واحد، أو `None` إذا لم يوجد. **افحص `None` قبل `row["name"]`.**\n- `fetchall()` كلها في الذاكرة.\n- `for row in db.execute(...)` صفاً صفاً، ولو كانت مليوناً.\n\n**ولقيمة واحدة:** `db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]`.\n\n**و`IN` مع قائمة:** لا تقبل `?` واحدة لها. اصنع علامات بعدد القيم: `",".join("?" * len(ids))`. هذه علامات استفهام فقط، فلصقها آمن. والقائمة الفارغة حالة وحدها.',
        'A row comes as a `tuple`. `row[3]` tells you nothing, and breaks when you add a column. Write after you connect:\n\n```\ndb.row_factory = sqlite3.Row\n```\n\nThen you read `row["price"]`, `row[0]` still works, and `dict(row)` is a dictionary that is ready for JSON or for a Jinja2 template.\n\n**Into your own class:** `Product(**row)`, if the columns have the names of the fields. So each row goes through the checks of `__post_init__`.\n\n**Reading the result:**\n\n- `fetchone()` is one row, or `None` if there is none. **Check for `None` before `row["name"]`.**\n- `fetchall()` is all of them, in memory.\n- `for row in db.execute(...)` goes row by row, even if there are a million.\n\n**For a single value:** `db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]`.\n\n**`IN` with a list:** one `?` is not enough for it. Make as many signs as there are values: `",".join("?" * len(ids))`. These are only question marks, so pasting them is safe. The empty list is a case of its own.'),
      `import json
import sqlite3
from dataclasses import dataclass

@dataclass(frozen=True)
class Product:
    id: int
    name: str
    price: int

db = sqlite3.connect(":memory:")
db.row_factory = sqlite3.Row
db.executescript("""CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
INSERT INTO products (name, price) VALUES ('Pen', 5), ('حقيبة', 130), ('Desk', 1250);""")

row = db.execute("SELECT * FROM products WHERE id = ?", (2,)).fetchone()
print(row["name"], row[2], row.keys())
print(json.dumps(dict(row), ensure_ascii=False))
print(Product(**row))

def find(ids):
    if not ids:
        return []
    marks = ",".join("?" * len(ids))
    return [Product(**r) for r in db.execute(f"SELECT * FROM products WHERE id IN ({marks}) ORDER BY id", ids)]

print([p.name for p in find([3, 1])], find([]))
missing = db.execute("SELECT * FROM products WHERE id = 99").fetchone()
print(missing, "not found" if missing is None else missing["name"])`,
      B('`db.execute(...).fetchone()["name"]` لصف قد لا يوجد: `TypeError: \'NoneType\' object is not subscriptable`. الخطأ لا يقول إن الطلب غير موجود. قلها أنت.', '`db.execute(...).fetchone()["name"]` for a row that may not be there: `TypeError: \'NoneType\' object is not subscriptable`. The error does not say that the order does not exist. Say it yourself.'), { run: 1 }),
    L(B('الاتصال والإغلاق والأخطاء', 'Connecting, closing and errors'),
      B('**`with db:` لا تغلق القاعدة.** هي للمعاملة فقط. وللإغلاق:\n\n```\nfrom contextlib import closing\nwith closing(sqlite3.connect("shop.db")) as db:\n    with db:\n        db.execute(...)\n```\n\n**وضع الإعدادات في دالة واحدة** `connect(path)`، فلا يُنسى منها شيء:\n\n- `db.row_factory = sqlite3.Row`\n- `db.execute("PRAGMA foreign_keys = ON")`: SQLite لا تفحص الروابط بين الجداول إلا إذا طلبت، **ومع كل اتصال**. تفهمها في اليوم الرابع.\n\n**والأخطاء ثلاثة تراها كثيراً:**\n\n- `IntegrityError`: خالفت قاعدة في الجدول. قيمة مكررة أو ناقصة. وهذا خطأ في البيانات، فاعرض رسالة مفهومة.\n- `OperationalError`: اسم جدول خاطئ، أو خطأ في SQL، أو `database is locked`.\n- `ProgrammingError`: عدد `?` لا يساوي عدد القيم، أو القاعدة مغلقة.\n\n**وSQL الطويل** في نص بثلاث علامات `"""`، والكلمات الكبيرة في أول كل سطر. يقرؤه من بعدك، وتنسخه إلى أي أداة لتجربه.',
        '**`with db:` does not close the database.** It is only for the transaction. To close it:\n\n```\nfrom contextlib import closing\nwith closing(sqlite3.connect("shop.db")) as db:\n    with db:\n        db.execute(...)\n```\n\n**Put the settings in one function**, `connect(path)`, so that none of them is forgotten:\n\n- `db.row_factory = sqlite3.Row`\n- `db.execute("PRAGMA foreign_keys = ON")`: SQLite does not check the ties between tables unless you ask, **on each connection**. Day 4 explains it.\n\n**There are three errors that you will see a lot:**\n\n- `IntegrityError`: you went against a rule of the table. A value repeats or is missing. This is a mistake in the data, so show a message that people understand.\n- `OperationalError`: a wrong name of a table, a mistake in the SQL, or `database is locked`.\n- `ProgrammingError`: the number of `?` is not the number of values, or the database is closed.\n\n**Long SQL** goes in a text with three quotes, `"""`, with the capital words at the start of each line. Whoever comes after you can read it, and you can copy it into any tool to try it.'),
      `import sqlite3
import tempfile
from contextlib import closing
from pathlib import Path

def connect(path):
    db = sqlite3.connect(path)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db

folder = tempfile.TemporaryDirectory()
path = Path(folder.name) / "shop.db"
with closing(connect(path)) as db, db:                      # closing, and a transaction
    db.execute("CREATE TABLE customers (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE)")
    db.execute("INSERT INTO customers (email) VALUES (?)", ("sara@example.com",))
with closing(connect(path)) as db:
    db.execute("INSERT INTO customers (email) VALUES (?)", ("lost@example.com",))     # no commit
with closing(connect(path)) as db:
    print([row["email"] for row in db.execute("SELECT email FROM customers")])
    for sql, values in (("INSERT INTO customers (email) VALUES (?)", ("sara@example.com",)),
                        ("SELECT * FROM custmers", ()), ("SELECT ?, ?", (1,))):
        try:
            db.execute(sql, values)
        except sqlite3.Error as e:
            print(type(e).__name__, "-", e)
folder.cleanup()`,
      B('`except sqlite3.Error: pass` حول الإدخال. الصف لم يُحفظ ولا يعرف أحد. امسك `IntegrityError` وحدها، وقل ما الذي تكرر.', '`except sqlite3.Error: pass` around the insert. The row was not saved, and nobody knows. Catch only the `IntegrityError`, and say what was repeated.'), { run: 1 })
  ],
  practice: [
    P('ابحث في برامجك عن `execute(f"` و`execute("..." + `. هل فيها قيمة من مستخدم أو ملف؟', 'Look in your programs for `execute(f"` and `execute("..." + `. Is there a value of a user or a file in them?', 'كل واحدة باب مفتوح. استبدل القيمة بـ `?`.', 'Each is an open door. Replace the value with a `?`.'),
    P('جرّب `bad("x\' UNION SELECT name FROM users --")`.', 'Try `bad("x\' UNION SELECT name FROM users --")`.', 'خرجت الأسماء من سؤال عن الهاتف. و`--` تجعل ما بعدها تعليقاً.', 'The names came out of a question about phones. The `--` makes what follows a comment.'),
    P('احذف `with db:` من `transfer` وأعد المثال.', 'Take the `with db:` out of `transfer` and run the example again.', 'أخذت Sara تسعة آلاف لم تخرج من حساب Omar.', 'Sara got nine thousand that did not leave the account of Omar.'),
    P('أدخل 2000 صف في ملف على القرص: مرة `with db:` لكل صف، ومرة للكل. قس الوقت.', 'Insert 2000 rows into a file on the disk: once with a `with db:` for each row, and once for all of them. Take the time.', 'الفرق كبير، ويختلف من قرص إلى قرص. كل `commit` ينتظر القرص.', 'The difference is large, and depends on the disk. Each `commit` waits for the disk.'),
    P('انقل دالة قراءة JSON من مشروع قديم إلى `SELECT` مع `Product(**row)`.', 'Move a function that reads JSON in an old project to a `SELECT` with `Product(**row)`.', 'بقية البرنامج لا تعرف أن المصدر تغير.', 'The rest of the program does not know that the source changed.'),
    P('اكتب `DELETE` لصفوف قديمة، لكن ابدأ بـ `SELECT COUNT(*)` بالشرط نفسه.', 'Write a `DELETE` for old rows, but start with a `SELECT COUNT(*)` with the same condition.', 'العدد غير ما توقعت؟ الشرط خاطئ، ولم يُحذف شيء بعد.', 'The number is not what you expected? The condition is wrong, and nothing is deleted yet.')
  ],
  drills: [
    D(B('أصلح `search(db, text, sort)`: تبحث عن العملاء الذين في اسمهم `text` في أي مكان، بلا أي لصق للقيمة. والعلامتان `%` و`_` في النص تعنيان نفسيهما. و`sort` هي `name` أو `city` فقط، وغيرهما `ValueError`.', 'Repair `search(db, text, sort)`: it finds the customers who have `text` anywhere in their name, with no pasting of the value. The signs `%` and `_` in the text mean themselves. `sort` is only `name` or `city`, and anything else is a `ValueError`.'),
      'def search(db, text, sort="name"):\n    rows = db.execute(f"SELECT name FROM customers WHERE name LIKE \'%{text}%\' ORDER BY {sort}")\n    return [name for (name,) in rows]\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE customers (name TEXT, city TEXT)")\ndb.executemany("INSERT INTO customers VALUES (?, ?)", [("Sara Ali", "Riyadh"), ("Ali Omar", "Abha"), ("O\'Brien", "Jeddah"), ("50% Store", "Taif"), ("A_B", "Hail")])\nassert search(db, "Ali") == ["Ali Omar", "Sara Ali"]\nassert search(db, "a", "city")[0] == "Ali Omar"\nassert search(db, "O\'B") == ["O\'Brien"]\nassert search(db, "%") == ["50% Store"], search(db, "%")\nassert search(db, "_") == ["A_B"], search(db, "_")\nassert search(db, "x\' OR \'1\'=\'1") == []\nfor bad in ("name; DROP TABLE customers", "phone", ""):\n    try:\n        search(db, "a", bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(bad)' },
      [B('`INSTR(name, ?) > 0` لا تعرف `%`، لكنها تفرق بين الكبير والصغير. والأخرى: `LIKE ? ESCAPE \'!\'`.', '`INSTR(name, ?) > 0` knows nothing of `%`, but capitals matter to it. The other way: `LIKE ? ESCAPE \'!\'`.'), B('ضع `!` قبل كل من `!` و`%` و`_`، بدءاً بـ `!` نفسها.', 'Put a `!` before each `!`, `%` and `_`, starting with the `!` itself.')],
      'def search(db, text, sort="name"):\n    if sort not in ("name", "city"):\n        raise ValueError(f"cannot sort by {sort!r}")\n    for sign in "!%_":\n        text = text.replace(sign, "!" + sign)\n    rows = db.execute(f"SELECT name FROM customers WHERE name LIKE ? ESCAPE \'!\' ORDER BY {sort}, name", (f"%{text}%",))\n    return [name for (name,) in rows]\n'),
    D(B('أصلح `rename(db, id, name)` و`remove(db, id)`: كل واحدة تغير صفاً واحداً، وتحفظ، وترفع `KeyError` إذا لم يوجد الرقم. والاسم الفارغ بعد `strip` يرفع `ValueError` قبل أي تغيير.', 'Repair `rename(db, id, name)` and `remove(db, id)`: each changes one row, saves, and raises a `KeyError` if there is no such id. A name that is empty after `strip` raises a `ValueError` before any change.'),
      'def rename(db, id, name):\n    db.execute(f"UPDATE products SET name = \'{name}\'")\n\n\ndef remove(db, id):\n    db.execute("DELETE FROM products WHERE id = ?", (id,))\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT)")\nwith db:\n    db.executemany("INSERT INTO products (name) VALUES (?)", [("Pen",), ("Bag",), ("Cup",)])\nrename(db, 2, " Sara\'s bag ")\nassert not db.in_transaction, "save the change"\nassert db.execute("SELECT name FROM products ORDER BY id").fetchall() == [("Pen",), ("Sara\'s bag",), ("Cup",)]\nremove(db, 1)\nassert not db.in_transaction\nassert db.execute("SELECT id FROM products ORDER BY id").fetchall() == [(2,), (3,)]\nfor work, kind in ((lambda: rename(db, 9, "x"), KeyError), (lambda: remove(db, 9), KeyError), (lambda: rename(db, 2, "  "), ValueError)):\n    try:\n        work()\n    except kind:\n        assert not db.in_transaction\n    else:\n        raise AssertionError(kind)' },
      [B('`with db:` حول التنفيذ، ثم افحص `cursor.rowcount`.', 'A `with db:` around it, and then check `cursor.rowcount`.')],
      'def change(db, sql, values, id):\n    with db:\n        if db.execute(sql, values).rowcount == 0:\n            raise KeyError(id)\n\n\ndef rename(db, id, name):\n    name = name.strip()\n    if not name:\n        raise ValueError("a product needs a name")\n    change(db, "UPDATE products SET name = ? WHERE id = ?", (name, id), id)\n\n\ndef remove(db, id):\n    change(db, "DELETE FROM products WHERE id = ?", (id,), id)\n'),
    D(B('اكتب `place(db, customer, items)`: تضيف صفاً في `orders` وصفاً في `lines` لكل منتج من `items` (قاموس من رقم المنتج إلى الكمية)، وتنقص المخزون، وتعيد رقم الطلب. وإذا لم تكف كمية أو لم يوجد منتج: `ValueError`، ولا يبقى أي أثر.', 'Write `place(db, customer, items)`: it adds a row to `orders`, and a row to `lines` for each product in `items` (a dictionary from the id of a product to a quantity), takes from the stock, and returns the number of the order. If there is not enough, or no such product: a `ValueError`, and no trace is left.'),
      'def place(db, customer, items):\n    order = db.execute("INSERT INTO orders (customer) VALUES (?)", (customer,)).lastrowid\n    for product, quantity in items.items():\n        db.execute("INSERT INTO lines VALUES (?, ?, ?)", (order, product, quantity))\n        db.execute("UPDATE products SET stock = stock - ? WHERE id = ?", (quantity, product))\n    return order\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE products (id INTEGER PRIMARY KEY, stock INTEGER); CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT); CREATE TABLE lines (order_id INTEGER, product_id INTEGER, quantity INTEGER); INSERT INTO products (stock) VALUES (10), (3);")\nstate = lambda: (db.execute("SELECT stock FROM products ORDER BY id").fetchall(), db.execute("SELECT COUNT(*) FROM orders").fetchone()[0], db.execute("SELECT COUNT(*) FROM lines").fetchone()[0])\nassert place(db, "Sara", {1: 4, 2: 3}) == 1\nassert not db.in_transaction and state() == ([(6,), (0,)], 1, 2), state()\nfor bad in ({1: 2, 2: 1}, {1: 1, 77: 1}):\n    try:\n        place(db, "Omar", bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(bad)\n    assert not db.in_transaction and state() == ([(6,), (0,)], 1, 2), state()\nassert place(db, "Huda", {1: 6}) == 2 and state()[0] == [(0,), (0,)]' },
      [B('`WHERE id = ? AND stock >= ?` ثم افحص `rowcount`.', '`WHERE id = ? AND stock >= ?`, and then check the `rowcount`.'), B('ارفع الخطأ داخل `with db:` فيعود كل شيء.', 'Raise the error inside the `with db:`, and all of it goes back.')],
      'def place(db, customer, items):\n    with db:\n        order = db.execute("INSERT INTO orders (customer) VALUES (?)", (customer,)).lastrowid\n        for product, quantity in items.items():\n            taken = db.execute("UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?", (quantity, product, quantity))\n            if taken.rowcount == 0:\n                raise ValueError(f"product {product}: not enough, or not known")\n            db.execute("INSERT INTO lines VALUES (?, ?, ?)", (order, product, quantity))\n    return order\n'),
    D(B('اكتب `load(db, ids)` تعيد قاموساً من الرقم إلى كائن `Product` لكل رقم موجود في `ids`. القائمة قد تكون فارغة، وفيها أرقام مكررة أو غير موجودة. وسؤال واحد فقط إلى القاعدة، ولا سؤال مع القائمة الفارغة.', 'Write `load(db, ids)` that returns a dictionary from the id to a `Product` for each id of `ids` that exists. The list may be empty, and may have ids that repeat or do not exist. Ask the database only once, and not at all with an empty list.'),
      'from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Product:\n    id: int\n    name: str\n    price: int\n\n\ndef load(db, ids):\n    found = {}\n    for id in ids:\n        row = db.execute("SELECT id, name, price FROM products WHERE id = ?", (id,)).fetchone()\n        found[id] = Product(*row)\n    return found\n',
      { test: 'import sqlite3\nreal = sqlite3.connect(":memory:")\nreal.executescript("CREATE TABLE products (id INTEGER PRIMARY KEY, secret TEXT, price INTEGER, name TEXT); INSERT INTO products (secret, price, name) VALUES (\'a\', 5, \'Pen\'), (\'b\', 130, \'Bag\'), (\'c\', 30, \'Cup\');")\nclass Counting:\n    calls = 0\n    def execute(self, *a):\n        self.calls += 1\n        return real.execute(*a)\ndb = Counting()\nassert load(db, []) == {} and db.calls == 0\nassert load(db, [3, 1, 3, 99]) == {1: Product(1, "Pen", 5), 3: Product(3, "Cup", 30)}\nassert db.calls == 1, db.calls\nassert load(db, (i for i in [2])) == {2: Product(2, "Bag", 130)}' },
      [B('`ids = list(set(ids))` أولاً.', '`ids = list(set(ids))` first.'), B('`",".join("?" * len(ids))`', '`",".join("?" * len(ids))`')],
      'from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Product:\n    id: int\n    name: str\n    price: int\n\n\ndef load(db, ids):\n    ids = list(set(ids))\n    if not ids:\n        return {}\n    marks = ",".join("?" * len(ids))\n    rows = db.execute(f"SELECT id, name, price FROM products WHERE id IN ({marks})", ids)\n    return {row[0]: Product(*row) for row in rows}\n'),
    D(B('اكتب `add_all(db, emails)` تضيف كل عنوان في معاملة واحدة، وتعيد `(added, repeated)`: عدد ما أُضيف، وقائمة ما كان موجوداً من قبل أو تكرر في القائمة. وعنوان بلا `@` يوقف كل شيء بـ `ValueError` ولا يُحفظ شيء.', 'Write `add_all(db, emails)` that adds each address in one transaction, and returns `(added, repeated)`: how many were added, and the list of those that were there before or that repeat in the list. An address with no `@` stops everything with a `ValueError`, and nothing is saved.'),
      'def add_all(db, emails):\n    for email in emails:\n        with db:\n            db.execute("INSERT INTO people (email) VALUES (?)", (email,))\n    return len(emails), []\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE people (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE)")\nassert add_all(db, ["a@x.example", "b@x.example", "a@x.example"]) == (2, ["a@x.example"])\nassert not db.in_transaction\ntry:\n    add_all(db, ["c@x.example", "wrong"])\nexcept ValueError:\n    assert not db.in_transaction\nelse:\n    raise AssertionError("no @")\nassert db.execute("SELECT COUNT(*) FROM people").fetchone()[0] == 2, "nothing is saved"\nassert add_all(db, ["b@x.example", "d@x.example"]) == (1, ["b@x.example"])\nassert add_all(db, []) == (0, [])' },
      [B('امسك `sqlite3.IntegrityError` حول الإدخال الواحد، داخل المعاملة.', 'Catch the `sqlite3.IntegrityError` around the single insert, inside the transaction.'), B('هنا المسك في الداخل مقصود: التكرار ليس سبباً للتراجع.', 'Here catching inside is on purpose: a repeat is no reason to go back.')],
      'import sqlite3\n\n\ndef add_all(db, emails):\n    added, repeated = 0, []\n    with db:\n        for email in emails:\n            if "@" not in email:\n                raise ValueError(f"{email!r} is not an address")\n            try:\n                db.execute("INSERT INTO people (email) VALUES (?)", (email,))\n                added += 1\n            except sqlite3.IntegrityError:\n                repeated.append(email)\n    return added, repeated\n')
  ],
  code: [
    C(B('اتصال جاهز لكل مشروع', 'A connection ready for any project'), `import sqlite3
from contextlib import contextmanager

@contextmanager
def database(path):
    """with database("shop.db") as db: ...   saves at the end, goes back on an error, and always closes"""
    db = sqlite3.connect(path, timeout=10)          # waits up to 10 seconds for another writer
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    try:
        with db:
            yield db
    finally:
        db.close()

with database(":memory:") as db:
    db.execute("CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT NOT NULL)")
    db.execute("INSERT INTO notes (text) VALUES (?)", ("it's safe",))
    print(dict(db.execute("SELECT * FROM notes").fetchone()))`),
    C(B('إضافة صف من قاموس', 'Adding a row from a dictionary'), `import sqlite3

COLUMNS = {"customers": ("name", "city", "phone")}          # what may be written, and where

def insert(db, table, data):
    """insert(db, "customers", {"name": "Sara"}) -> the new id. Unknown keys are an error, not a surprise."""
    allowed = COLUMNS[table]
    unknown = set(data) - set(allowed)
    if unknown:
        raise ValueError(f"unknown columns: {', '.join(sorted(unknown))}")
    names = [name for name in allowed if name in data]       # the names come from our list, never from the data
    marks = ", ".join(f":{name}" for name in names)
    with db:
        return db.execute(f"INSERT INTO {table} ({', '.join(names)}) VALUES ({marks})", data).lastrowid

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, phone TEXT)")
print(insert(db, "customers", {"city": "Riyadh", "name": "O'Brien"}))
print(db.execute("SELECT * FROM customers").fetchall())
try:
    insert(db, "customers", {"name": "x", "points) VALUES (1); --": 1})
except ValueError as e:
    print("refused:", e)`)
  ],
  words: [
    W('SQL injection', 'أن يغير نص من المستخدم معنى سؤالك', 'when a text of the user changes the meaning of your question', 'Parameters stop SQL injection.'),
    W('query parameter', 'قيمة تُمرر وحدها مكان `?`', 'a value that is passed apart, in place of a `?`', 'Give the name as a query parameter.'),
    W('transaction', 'خطوات تنجح كلها أو لا يحدث منها شيء', 'steps that all succeed, or none of them happens', 'The order and its lines are one transaction.'),
    W('to commit changes', 'أن تحفظ ما في المعاملة نهائياً', 'to save for good what is in the transaction', 'Commit changes before you close.'),
    W('rollback', 'العودة إلى ما كان قبل المعاملة', 'going back to what was before the transaction', 'An error causes a rollback.'),
    W('integrity error', 'خطأ من القاعدة لأن البيانات تخالف قواعدها', 'an error of the database, as the data goes against its rules', 'A repeated email gives an integrity error.')
  ],
  read: [
    R('Python: sqlite3', 'https://docs.python.org/3/library/sqlite3.html', 'اقرأ Tutorial ثم How-to guides.', 'Read the Tutorial, and then the How-to guides.'),
    R('OWASP: SQL Injection Prevention', 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html', 'Defense Option 1 هو ما تعلمته اليوم.', 'Defense Option 1 is what you learned today.')
  ],
  challenge: B('اكتب محفظة صغيرة على ملف: `add`، و`move` بين حسابين، و`history`. ثم اقتل البرنامج في وسط `move` (ضع `os._exit(1)` بين الخطوتين). افتح الملف من جديد: هل المجموع كما كان؟ جرّب بـ `with db:` وبدونها مع `commit` بعد كل خطوة.',
    'Write a small wallet on a file: `add`, `move` between two accounts, and `history`. Then kill the program in the middle of a `move` (put `os._exit(1)` between the two steps). Open the file again: is the sum what it was? Try it with `with db:`, and without it, with a `commit` after each step.'),
  quiz: [
    Q(B('لماذا `?` لا f-string؟', 'Why a `?` and not an f-string?'), [B('القيمة لا تصير جزءاً من الأمر', 'The value cannot become part of the command'), B('السؤال يصير أقصر وأسهل في القراءة', 'The question gets shorter and easier to read'), B('بايثون لا تسمح بـ f-string مع SQL', 'Python does not allow an f-string with SQL'), B('القاعدة تحول القيم إلى نصوص كبيرة', 'The database turns values into capitals')], B('يصل السؤال والقيمة منفصلين. ويعمل اسم `O\'Brien` أيضاً.', 'The question and the value come separately. The name `O\'Brien` works too.')),
    Q(B('المستخدم يختار عمود الترتيب. كيف تكتبه بأمان؟', 'The user chooses the column to sort by. How do you write it safely?'), [B('تقارن اختياره بقائمة تكتبها أنت', 'Compare the choice with your own list'), B('`ORDER BY ?` مع قيمة المستخدم', '`ORDER BY ?` with the value of the user'), B('تلصقه بعد أن تحذف منه المسافات', 'Paste it after taking the spaces out'), B('تلصقه بين علامتي اقتباس مفردتين', 'Paste it between two single quotes')], B('`ORDER BY ?` ترتب بنص ثابت، أي لا ترتب شيئاً. والأسماء لا تُمرر.', '`ORDER BY ?` sorts by a fixed text, so it sorts nothing. Names cannot be passed.')),
    Q(B('`UPDATE products SET price = 6 WHERE id = 99`، ولا منتج رقمه 99. ما الذي يحدث؟', '`UPDATE products SET price = 6 WHERE id = 99`, and there is no product 99. What happens?'), [B('لا خطأ، و`rowcount` صفر', 'No error, and `rowcount` is 0'), B('`IntegrityError` في الحال', 'An `IntegrityError` at once'), B('يُضاف صف جديد رقمه 99', 'A new row 99 is added'), B('تتغير كل المنتجات', 'All of the products change')], B('صمت كامل. فافحص `rowcount` وقل للمستخدم إن الرقم غير موجود.', 'Complete silence. So check the `rowcount`, and tell the user that there is no such id.')),
    Q(B('كتبت `INSERT` ثم أغلقت القاعدة بلا `commit`. أين الصف؟', 'You wrote an `INSERT`, and closed the database with no `commit`. Where is the row?'), [B('ضاع: عادت المعاملة', 'Lost: the transaction went back'), B('محفوظ: `INSERT` تحفظ وحدها', 'Saved: an `INSERT` saves by itself'), B('محفوظ في ملف مؤقت بجانبه', 'Saved in a temporary file next to it'), B('يُحفظ عند الفتح القادم', 'It is saved at the next opening')], B('بايثون تفتح معاملة عند أول كتابة. ضع كل كتابة داخل `with db:`.', 'Python opens a transaction at the first writing. Put every writing inside a `with db:`.')),
    Q(B('ما الذي **لا** تفعله `with db:`؟', 'What does `with db:` **not** do?'), [B('إغلاق القاعدة في النهاية', 'Close the database at the end'), B('الحفظ إذا لم يقع خطأ', 'Save if there was no error'), B('التراجع إذا خرج خطأ', 'Go back if an error comes out'), B('ترك الخطأ يخرج إليك', 'Let the error come out to you')], B('هي للمعاملة فقط. وللإغلاق `closing(...)` أو `db.close()`.', 'It is only for the transaction. To close there is `closing(...)` or `db.close()`.')),
    Q(B('لماذا `SET stock = stock - 1` أفضل من قراءة الكمية ثم كتابة الناتج؟', 'Why is `SET stock = stock - 1` better than reading the stock and then writing the result?'), [B('لا يدخل أحد بين القراءة والكتابة', 'Nobody gets in between the two steps'), B('الأعداد السالبة تصير مستحيلة تلقائياً', 'Negative numbers become impossible'), B('لا تحتاج إلى `WHERE` في هذه الحالة', 'You need no `WHERE` in this case'), B('تعمل بلا معاملة وبلا حفظ', 'It works with no transaction or saving')], B('برنامجان قرآ 5 معاً، فكتب كل منهما 4: بيعت قطعتان ونقصت واحدة.', 'Two programs read 5 together, and each wrote 4: two were sold, and one was taken off.')),
    T(B('أكمل: `db.execute("SELECT * FROM users WHERE id = ?", (user_id___))`', 'Complete: `db.execute("SELECT * FROM users WHERE id = ?", (user_id___))`'), [',', '(user_id,)', 'user_id,'], B('الفاصلة تجعله صفاً من قيمة واحدة. بدونها قوسان لا معنى لهما.', 'The comma makes it a tuple of one value. Without it, the brackets mean nothing.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\ntry:\n    with db:\n        db.execute("INSERT INTO t VALUES (1)")\n        1 / 0\nexcept ZeroDivisionError:\n    pass\nprint(db.execute("SELECT COUNT(*) FROM t").fetchone()[0])\n```', 'What does this code print?\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\ntry:\n    with db:\n        db.execute("INSERT INTO t VALUES (1)")\n        1 / 0\nexcept ZeroDivisionError:\n    pass\nprint(db.execute("SELECT COUNT(*) FROM t").fetchone()[0])\n```'), ['0'], B('خرج الخطأ من `with db:`، فعادت المعاملة كلها.', 'The error came out of the `with db:`, so the whole transaction went back.'), {}, 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\ntry:\n    with db:\n        db.execute("INSERT INTO t VALUES (1)")\n        1 / 0\nexcept ZeroDivisionError:\n    pass\nprint(db.execute("SELECT COUNT(*) FROM t").fetchone()[0])'),
    O(B('رتّب حذف صفوف قديمة بأمان.', 'Put the safe deletion of old rows in order.'), [B('نسخة احتياطية من الملف', 'A backup of the file'), B('`SELECT COUNT(*)` بالشرط', '`SELECT COUNT(*)` with the condition'), B('النظر: هل العدد معقول؟', 'Looking: does the number make sense?'), B('`DELETE` بالشرط نفسه في `with db:`', '`DELETE` with the same condition in a `with db:`'), B('مقارنة `rowcount` بالعدد', 'Comparing the `rowcount` with the number')], B('الحذف وحده لا رجعة فيه، فكل ما قبله رخيص.', 'Only the deletion cannot be undone, so all that comes before it is cheap.'))
  ]
};
