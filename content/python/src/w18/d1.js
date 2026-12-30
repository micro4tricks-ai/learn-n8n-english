// Python week 18, day 1 — a first database: why a database, tables and types, SELECT with columns and WHERE, NULL, ORDER BY and LIMIT, text search and small calculations.
// Checked 2026-12-29 on Python 3.14 with its own sqlite3.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قاعدة بيانات أولى وسؤال أول', 'A first database and a first question'),
  goal: B('تعرف متى يكفي ملف ومتى تحتاج إلى قاعدة بيانات، وتصنع جدولاً، وتسأله بـ `SELECT` عن الصفوف التي تريدها بالترتيب الذي تريده.',
    'You know when a file is enough and when you need a database, you make a table, and you ask it with `SELECT` for the rows that you want in the order that you want.'),
  learn: [
    L(B('لماذا لا يكفي ملف JSON؟', 'Why is a JSON file not enough?'),
      B('حفظت الأسبوع الماضي الطلبات في `orders.json`. وهذا جيد لشخص واحد ومئات الصفوف. ثم يأتي يوم:\n\n- **تفتح الملف كله لتقرأ طلباً واحداً**، وتكتبه كله لتغير كلمة.\n- **يكتب برنامجان معاً** فيضيع عمل أحدهما.\n- **يدخل طلب بلا عميل**، ولا يعترض الملف.\n- **تسأل**: كم بعنا في يناير في الرياض؟ فتكتب حلقة لكل سؤال.\n\n**قاعدة البيانات** تحل الأربعة: تقرأ الصف الذي تريده وحده، وترتب من يكتب، وترفض ما يخالف قواعدك، وتجيب عن أسئلتك بلغة واحدة: **SQL**.\n\nو**SQLite** قاعدة كاملة في ملف واحد، بلا خادم ولا تثبيت، وتأتي مع بايثون: `import sqlite3`. هي في هاتفك ومتصفحك الآن. وn8n نفسه يحفظ فيها ما دمت لم تختر Postgres.\n\nومتى يكفي ملف؟ إعدادات، أو ناتج تقرؤه مرة، أو بيانات صغيرة يكتبها برنامج واحد.',
        'Last week you kept the orders in `orders.json`. That is good for one person and hundreds of rows. Then a day comes when:\n\n- **You open the whole file to read one order**, and write all of it to change one word.\n- **Two programs write at once**, and the work of one is lost.\n- **An order with no customer gets in**, and the file does not object.\n- **You ask**: how much did we sell in January in Riyadh? So you write a loop for every question.\n\nA **database** solves all four: it reads only the row that you want, puts those who write in a line, refuses what is against your rules, and answers your questions in one language: **SQL**.\n\n**SQLite** is a complete database in one file, with no server and nothing to install, and it comes with Python: `import sqlite3`. It is in your phone and your browser now. n8n itself keeps its data in it, as long as you did not choose Postgres.\n\nWhen is a file enough? For settings, for a result that you read once, or for small data that one program writes.'),
      `import sqlite3

db = sqlite3.connect(":memory:")              # in memory, for trials. "shop.db" would be a file on disk
db.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER)")
db.execute("INSERT INTO products (name, price, stock) VALUES ('Pen', 5, 120)")
db.execute("INSERT INTO products (name, price, stock) VALUES ('Bag', 130, 8), ('Desk', 1250, 0)")

for row in db.execute("SELECT * FROM products"):
    print(row)
print(db.execute("SELECT name FROM products WHERE stock = 0").fetchall())
db.close()`,
      B('قاعدة بيانات لكل شيء، حتى لعشرة أسطر من الإعدادات. ملف TOML تفتحه بيدك أفضل لها.', 'A database for everything, even for ten lines of settings. A TOML file that you open by hand is better for them.'), { run: 1 }),
    L(B('جدول وأعمدة وأنواع', 'A table, columns and types'),
      B('الجدول صفوف كلها بالشكل نفسه. وتكتب الشكل مرة:\n\n```\nCREATE TABLE products (\n  id    INTEGER PRIMARY KEY,\n  name  TEXT NOT NULL,\n  price INTEGER NOT NULL\n)\n```\n\n- **`INTEGER PRIMARY KEY`**: رقم لا يتكرر، تعطيه القاعدة وحدها إذا لم تكتبه.\n- **الأنواع في SQLite**: `INTEGER` و`REAL` (عشري) و`TEXT` و`BLOB` (بايتات). لا نوع للتاريخ: احفظه نصاً `2027-01-04`، فيُرتب صحيحاً. ولا نوع لنعم ولا: 1 و0.\n- **`NOT NULL`**: لا يُقبل صف بلا هذه القيمة.\n\n**المال:** لا يوجد `Decimal` في SQLite، و`REAL` فيه خطأ `0.1 + 0.2`. احفظ **الهللات عدداً صحيحاً**: 12.50 ريالاً هي `1250`. واقسم على مئة عند العرض فقط.\n\n**مفاجأة:** SQLite متساهلة. تقبل `\'cheap\'` في عمود `INTEGER` ولا تشتكي! أضف `STRICT` في آخر التعريف: `CREATE TABLE ... ( ... ) STRICT`، فترفضه. وPostgres ترفضه دائماً.\n\nوالكلمات الكبيرة عادة لتسهيل القراءة: `select` و`SELECT` سواء.',
        'A table is rows that all have the same shape. You write the shape once:\n\n```\nCREATE TABLE products (\n  id    INTEGER PRIMARY KEY,\n  name  TEXT NOT NULL,\n  price INTEGER NOT NULL\n)\n```\n\n- **`INTEGER PRIMARY KEY`**: a number that does not repeat. The database gives it by itself if you do not write it.\n- **The types in SQLite**: `INTEGER`, `REAL` (with a fraction), `TEXT` and `BLOB` (bytes). There is no type for a date: keep it as a text, `2027-01-04`, and it sorts right. There is none for yes and no: use 1 and 0.\n- **`NOT NULL`**: no row is taken without this value.\n\n**Money:** SQLite has no `Decimal`, and `REAL` has the error of `0.1 + 0.2`. Keep the **halalas as a whole number**: 12.50 SAR is `1250`. Divide by a hundred only when you show it.\n\n**A surprise:** SQLite is easy-going. It takes `\'cheap\'` in an `INTEGER` column with no complaint! Add `STRICT` at the end of the definition, `CREATE TABLE ... ( ... ) STRICT`, and it refuses. Postgres always refuses.\n\nThe capital letters are a habit that makes reading easier: `select` and `SELECT` are the same.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE easy (id INTEGER PRIMARY KEY, price INTEGER)")
db.execute("INSERT INTO easy (price) VALUES ('cheap'), ('12')")
print(db.execute("SELECT price, typeof(price) FROM easy").fetchall())      # a text got in

db.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, halalas INTEGER NOT NULL) STRICT")
for values in ("('Pen', 550)", "('Bag', 'cheap')", "(NULL, 100)"):
    try:
        db.execute(f"INSERT INTO products (name, halalas) VALUES {values}")
        print("taken  ", values)
    except sqlite3.IntegrityError as e:
        print("refused", values, "->", e)

total = db.execute("SELECT halalas * 3 FROM products").fetchone()[0]
print(total, "halalas =", f"{total / 100:.2f} SAR")
print(0.1 + 0.2 == 0.3, 10 + 20 == 30)                                     # why whole numbers`,
      B('حفظ السعر نصاً `"1,250 SAR"`. لا يُجمع ولا يُقارن، و`"9"` أكبر من `"10"` في ترتيب النصوص. نظّف قبل الحفظ.', 'Keeping a price as the text `"1,250 SAR"`. It cannot be added or compared, and `"9"` is greater than `"10"` in the order of texts. Clean before you save.'), { run: 1 }),
    L(B('السؤال: `SELECT` و`WHERE`', 'The question: `SELECT` and `WHERE`'),
      B('```\nSELECT name, stock      -- which columns\nFROM products           -- which table\nWHERE stock < 10        -- which rows\n```\n\nSQL تصف **ما تريد**، لا كيف تجده. لا حلقة ولا `if`.\n\nالشروط:\n\n- `=` واحدة للمقارنة، لا `==`. و`<>` لـ «لا يساوي».\n- `AND` و`OR` و`NOT`. و`AND` تُحسب قبل `OR`، فضع الأقواس: `(city = \'Riyadh\' OR city = \'Jeddah\') AND total > 100`.\n- `IN (\'Riyadh\', \'Jeddah\')` أقصر من `OR` كثيرة.\n- `BETWEEN 10 AND 20` تشمل الطرفين.\n- `LIKE \'Pro%\'`: يبدأ بـ Pro. و`%` أي شيء، و`_` حرف واحد.\n\n**النصوص بعلامة اقتباس مفردة**: `\'Riyadh\'`. أما المزدوجة `"Riyadh"` فهي لأسماء الأعمدة، وSQLite قد تقبلها خطأ فتقارن بشيء آخر.\n\nو`SELECT *` جيدة وأنت تجرّب. وفي البرنامج اكتب الأعمدة بأسمائها، فإضافة عمود غداً لا تغير ما يصل إليك.',
        '```\nSELECT name, stock      -- which columns\nFROM products           -- which table\nWHERE stock < 10        -- which rows\n```\n\nSQL describes **what you want**, and not how to find it. There is no loop and no `if`.\n\nThe conditions:\n\n- One `=` compares, and not `==`. `<>` is “not equal”.\n- `AND`, `OR` and `NOT`. `AND` is worked out before `OR`, so use brackets: `(city = \'Riyadh\' OR city = \'Jeddah\') AND total > 100`.\n- `IN (\'Riyadh\', \'Jeddah\')` is shorter than many `OR`.\n- `BETWEEN 10 AND 20` has both ends in it.\n- `LIKE \'Pro%\'`: starts with Pro. `%` is anything, and `_` is one letter.\n\n**Texts take single quotes**: `\'Riyadh\'`. Double quotes, `"Riyadh"`, are for the names of columns, and SQLite may take them by mistake and compare with something else.\n\n`SELECT *` is good while you try things. In a program write the columns by name, so that a new column tomorrow does not change what you get.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, city TEXT, total INTEGER, status TEXT);
INSERT INTO orders (customer, city, total, status) VALUES
  ('Sara', 'Riyadh', 250, 'paid'), ('Omar', 'Jeddah', 90, 'new'), ('Huda', 'Riyadh', 40, 'paid'),
  ('Khalid', 'Dammam', 700, 'cancelled'), ('Sami', 'Jeddah', 310, 'paid');
""")

def ask(sql):
    print(sql, "\\n   ", db.execute(sql).fetchall())

ask("SELECT customer, total FROM orders WHERE status = 'paid' AND total > 100")
ask("SELECT customer FROM orders WHERE city = 'Riyadh' OR city = 'Jeddah' AND total > 100")
ask("SELECT customer FROM orders WHERE city IN ('Riyadh', 'Jeddah') AND total > 100")
ask("SELECT customer FROM orders WHERE customer LIKE 'Sa%'")
ask("SELECT id FROM orders WHERE total BETWEEN 90 AND 250 AND status <> 'cancelled'")`,
      B('خلط `AND` و`OR` بلا أقواس، كما في السؤال الثاني: دخلت Huda بمبلغ 40. لم يظهر خطأ، والجواب غير ما قصدت.', 'Mixing `AND` and `OR` with no brackets, as in the second question: Huda got in with an amount of 40. There was no error, and the answer is not what you meant.'), { run: 1 }),
    L(B('`NULL`: لا نعرف', '`NULL`: we do not know'),
      B('`NULL` ليست صفراً ولا نصاً فارغاً. معناها **قيمة غير معروفة**. وهي في بايثون `None`.\n\nوأي مقارنة معها جوابها «لا أعرف»، حتى `NULL = NULL`. و`WHERE` تأخذ «نعم» فقط:\n\n- `phone = NULL` لا تجد أحداً. اكتب **`phone IS NULL`** أو `IS NOT NULL`.\n- `city <> \'Riyadh\'` **لا تجد** من لا مدينة له! فنحن لا نعرف هل هو من الرياض. إذا أردتهم فأضف `OR city IS NULL`.\n- `price * 2` مع سعر مجهول ناتجها `NULL`.\n\n**`COALESCE(phone, \'no phone\')`** تعيد أول قيمة ليست `NULL`. مثل `phone or "no phone"` في بايثون، لكن الصفر والنص الفارغ يبقيان كما هما.\n\n**والقرار عند التصميم:** هل يجوز أن تكون القيمة مجهولة؟ إذا كان الجواب لا، فاكتب `NOT NULL` ولا تترك الباب مفتوحاً. و`NULL` في عمود «عدد القطع» تعني غالباً أن أحداً نسي.',
        '`NULL` is not zero, and not an empty text. It means **a value that is not known**. In Python it is `None`.\n\nAny comparison with it has the answer “I do not know”, even `NULL = NULL`. `WHERE` takes only a “yes”:\n\n- `phone = NULL` finds nobody. Write **`phone IS NULL`** or `IS NOT NULL`.\n- `city <> \'Riyadh\'` does **not** find a person with no city! We do not know whether they are from Riyadh. If you want them, add `OR city IS NULL`.\n- `price * 2` with an unknown price gives `NULL`.\n\n**`COALESCE(phone, \'no phone\')`** returns the first value that is not `NULL`. It is like `phone or "no phone"` in Python, but a zero and an empty text stay as they are.\n\n**Decide when you design:** may the value be unknown? If the answer is no, write `NOT NULL`, and do not leave the door open. A `NULL` in a column of “how many pieces” mostly means that somebody forgot.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (name TEXT NOT NULL, city TEXT, phone TEXT);
INSERT INTO customers VALUES ('Sara', 'Riyadh', '055'), ('Omar', NULL, NULL), ('Huda', 'Jeddah', '');
""")

def ask(where):
    names = [name for (name,) in db.execute(f"SELECT name FROM customers WHERE {where}")]
    print(f"{where:<40} {names}")

ask("phone = NULL")
ask("phone IS NULL")
ask("city <> 'Riyadh'")
ask("city <> 'Riyadh' OR city IS NULL")
ask("NOT (city = 'Riyadh')")
print(db.execute("SELECT name, COALESCE(phone, 'no phone') FROM customers").fetchall())
print(db.execute("SELECT NULL = NULL, NULL + 1, NULL IS NULL").fetchone())`,
      B('تقرير «كل العملاء خارج الرياض» يفقد كل من لم نكتب مدينته، ولا يلاحظ أحد. مع كل `<>` اسأل: وماذا عن `NULL`؟', 'A report of “all customers outside Riyadh” loses everyone whose city we did not write, and nobody notices. With each `<>` ask: and what about `NULL`?'), { run: 1 }),
    L(B('الترتيب والحد والحساب', 'Order, limit and small sums'),
      B('- **`ORDER BY total DESC`** من الأكبر. و`ORDER BY city, total DESC`: بالمدينة، ثم المبلغ داخل كل مدينة.\n- **بلا `ORDER BY` لا ترتيب مضمون.** قد يأتي بترتيب الإدخال اليوم، وبغيره غداً.\n- **`LIMIT 10`** أول عشرة. و`LIMIT 10 OFFSET 20` الصفحة الثالثة.\n- **رتّب بشيء لا يتساوى**: `ORDER BY total DESC, id`. وإلا فصفان بالمبلغ نفسه قد يتبادلان مكانيهما، فيظهر أحدهما في صفحتين ويضيع الآخر.\n\nوتحسب داخل السؤال وتسمي الناتج بـ `AS`:\n\n```\nSELECT name, price * stock AS worth FROM products\n```\n\n**تنبيه القسمة:** `5 / 2` في SQL هي `2`، لأن الاثنين صحيحان. اكتب `5 / 2.0`.\n\n**ودوال مفيدة**: `ROUND(x, 2)` و`UPPER` و`LENGTH` و`SUBSTR(text, 1, 7)` (يبدأ العد من 1!) و`||` لوصل النصوص. و`DISTINCT` بعد `SELECT` تحذف المكرر.\n\nو`CASE WHEN total >= 300 THEN \'big\' ELSE \'small\' END` هي `if` داخل السؤال.',
        '- **`ORDER BY total DESC`** starts with the greatest. `ORDER BY city, total DESC` goes by the city, and then by the amount inside each city.\n- **With no `ORDER BY` no order is promised.** It may come in the order of entry today, and in another one tomorrow.\n- **`LIMIT 10`** is the first ten. `LIMIT 10 OFFSET 20` is the third page.\n- **Sort by something with no equals**: `ORDER BY total DESC, id`. If not, two rows with the same amount may change places, so that one shows on two pages and the other is lost.\n\nYou can count inside the question, and give the result a name with `AS`:\n\n```\nSELECT name, price * stock AS worth FROM products\n```\n\n**Watch the division:** `5 / 2` in SQL is `2`, as both are whole numbers. Write `5 / 2.0`.\n\n**Useful functions**: `ROUND(x, 2)`, `UPPER`, `LENGTH`, `SUBSTR(text, 1, 7)` (it counts from 1!), and `||` to join texts. `DISTINCT` after `SELECT` drops the repeats.\n\n`CASE WHEN total >= 300 THEN \'big\' ELSE \'small\' END` is an `if` inside the question.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, city TEXT, price INTEGER, stock INTEGER);
INSERT INTO products (name, city, price, stock) VALUES
  ('Pen', 'Riyadh', 5, 120), ('Bag', 'Jeddah', 130, 8), ('Desk', 'Riyadh', 1250, 3), ('Lamp', 'Jeddah', 130, 5);
""")

def ask(sql):
    for row in db.execute(sql):
        print("  ", row)
    print()

ask("SELECT name, price * stock AS worth FROM products ORDER BY worth DESC LIMIT 2")
ask("SELECT city, name FROM products ORDER BY city, price DESC, id")
ask("SELECT DISTINCT city FROM products ORDER BY city")
ask("SELECT name, CASE WHEN stock < 5 THEN 'order now' WHEN stock < 10 THEN 'soon' ELSE 'fine' END FROM products")
ask("SELECT 5 / 2, 5 / 2.0, SUBSTR('2027-01-04', 1, 7), 'SAR ' || 130")`,
      B('`rows = db.execute("SELECT * FROM orders").fetchall()` ثم الترتيب والتصفية في بايثون. تنقل مليون صف لتأخذ عشرة. دع القاعدة تعمل عملها.', '`rows = db.execute("SELECT * FROM orders").fetchall()`, and then sorting and filtering in Python. You move a million rows to take ten. Let the database do its job.'), { run: 1 })
  ],
  practice: [
    P('غيّر `":memory:"` إلى `"shop.db"` على جهازك، وشغّل المثال الأول مرتين.', 'Change `":memory:"` to `"shop.db"` on your computer, and run the first example twice.', 'في المرة الثانية: `table products already exists`. الجدول باقٍ في الملف. والصفوف؟ غداً تعرف لماذا اختفت.', 'The second time: `table products already exists`. The table stayed in the file. And the rows? Tomorrow you learn why they are gone.'),
    P('افتح قاعدتك بـ `python -m sqlite3 shop.db`، أو بعارض SQLite في VS Code، واكتب `SELECT 1 + 1;`', 'Open your database with `python -m sqlite3 shop.db`, or an SQLite viewer in VS Code, and type `SELECT 1 + 1;`', 'بايثون فيها شاشة SQL صغيرة. اخرج منها بـ `.quit`.', 'Python has a small SQL screen in it. Leave it with `.quit`.'),
    P('اكتب `WHERE status = "paid"` بعلامتين مزدوجتين، ثم `WHERE status = "statsu"`.', 'Write `WHERE status = "paid"` with double quotes, and then `WHERE status = "statsu"`.', 'تعمل الأولى بالصدفة، والثانية لا تشتكي من اسم خاطئ. استعمل المفردة دائماً.', 'The first works by luck, and the second does not complain about a wrong name. Always use single quotes.'),
    P('اسأل عن العملاء الذين هاتفهم مجهول **أو** فارغ.', 'Ask for the customers whose phone is unknown **or** empty.', '`phone IS NULL OR phone = \'\'`، أو `COALESCE(phone, \'\') = \'\'`.', '`phone IS NULL OR phone = \'\'`, or `COALESCE(phone, \'\') = \'\'`.'),
    P('اكتب ثلاثة أسئلة يسألها صاحب محل عن طلباته، ثم حوّل كل واحد إلى `SELECT`.', 'Write three questions that a shop owner asks about the orders, and turn each into a `SELECT`.', 'ابدأ بـ `FROM`، ثم `WHERE`، ثم الأعمدة. هذا أسهل من الترتيب المكتوب.', 'Start with `FROM`, then `WHERE`, and then the columns. That is easier than the written order.'),
    P('احذف `, id` من ترتيب فيه مبلغان متساويان. هل تغير شيء؟', 'Take `, id` away from a sort with two equal amounts. Did anything change?', 'قد لا يتغير اليوم. وهذا هو الخطر: يعمل حتى لا يعمل.', 'Maybe not today. That is the danger: it works until it does not.')
  ],
  drills: [
    D(B('أكمل الأسئلة الثلاثة في القاموس `sql`: `cheap` أسماء المنتجات الأرخص من 100 والمتوفرة، بالسعر من الأرخص. و`top` اسم أغلى منتجين. و`empty` أسماء ما نفد أو لا نعرف كميته، بالاسم.', 'Complete the three questions in the dictionary `sql`: `cheap` is the names of the products under 100 that are in stock, from the cheapest. `top` is the names of the two dearest. `empty` is the names of those that ran out, or whose stock is not known, by name.'),
      'sql = {\n    "cheap": "SELECT name FROM products",\n    "top": "SELECT name FROM products",\n    "empty": "SELECT name FROM products WHERE stock = 0",\n}\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER); INSERT INTO products (name, price, stock) VALUES (\'Pen\', 5, 9), (\'Cup\', 30, 0), (\'Bag\', 130, 4), (\'Desk\', 900, NULL), (\'Book\', 40, 2), (\'Clip\', 1, 7), (\'Box\', 100, 7);")\ndef run(name):\n    return [r[0] for r in db.execute(sql[name])]\nassert run("cheap") == ["Clip", "Pen", "Book"], run("cheap")\nassert run("top") == ["Desk", "Bag"], run("top")\nassert run("empty") == ["Cup", "Desk"], run("empty")' },
      [B('`WHERE price < 100 AND stock > 0 ORDER BY price`', '`WHERE price < 100 AND stock > 0 ORDER BY price`'), B('`stock IS NULL` للمجهول.', '`stock IS NULL` for the unknown.')],
      'sql = {\n    "cheap": "SELECT name FROM products WHERE price < 100 AND stock > 0 ORDER BY price, id",\n    "top": "SELECT name FROM products ORDER BY price DESC, id LIMIT 2",\n    "empty": "SELECT name FROM products WHERE stock = 0 OR stock IS NULL ORDER BY name",\n}\n'),
    D(B('اكتب `create(db)` تصنع الجدول `customers`: `id` مفتاح، و`name` نص لا يقبل الفراغ من القيمة، و`city` نص قد يكون مجهولاً، و`points` عدد صحيح مطلوب قيمته البديلة 0. والجدول صارم: يرفض نصاً في `points`.', 'Write `create(db)` that makes the table `customers`: `id` is a key, `name` is a text that must be there, `city` is a text that may be unknown, and `points` is a whole number that must be there, with 0 as its default. The table is strict: it refuses a text in `points`.'),
      'def create(db):\n    db.execute("CREATE TABLE customers (id, name, city, points)")\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ncreate(db)\ndb.execute("INSERT INTO customers (name) VALUES (\'Sara\')")\ndb.execute("INSERT INTO customers (name, city, points) VALUES (\'Omar\', \'Jeddah\', 5)")\nassert db.execute("SELECT id, name, city, points FROM customers ORDER BY id").fetchall() == [(1, "Sara", None, 0), (2, "Omar", "Jeddah", 5)]\nfor bad in ("(NULL, 1)", "(\'Huda\', \'many\')", "(\'Huda\', NULL)"):\n    try:\n        db.execute("INSERT INTO customers (name, points) VALUES " + bad)\n    except sqlite3.IntegrityError:\n        pass\n    else:\n        raise AssertionError("accepted: " + bad)' },
      [B('`points INTEGER NOT NULL DEFAULT 0`', '`points INTEGER NOT NULL DEFAULT 0`'), B('`STRICT` بعد القوس الأخير.', '`STRICT` goes after the last bracket.')],
      'def create(db):\n    db.execute("""CREATE TABLE customers (\n        id INTEGER PRIMARY KEY,\n        name TEXT NOT NULL,\n        city TEXT,\n        points INTEGER NOT NULL DEFAULT 0\n    ) STRICT""")\n'),
    D(B('أصلح الأسئلة الثلاثة، فكل واحد فيه خطأ لا يظهر: `wanted` طلبات الرياض أو جدة فوق 100. و`others` من ليس من الرياض، ومنهم من لا نعرف مدينته. و`half` نصف المبلغ دون أن يضيع الكسر.', 'Repair the three questions, as each has a mistake that does not show: `wanted` is the orders of Riyadh or Jeddah over 100. `others` is those who are not from Riyadh, and those whose city we do not know are among them. `half` is half of the total, with no fraction lost.'),
      'wanted = "SELECT id FROM orders WHERE city = \'Riyadh\' OR city = \'Jeddah\' AND total > 100 ORDER BY id"\nothers = "SELECT id FROM orders WHERE city <> \'Riyadh\' ORDER BY id"\nhalf = "SELECT total / 2 FROM orders ORDER BY id"\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE orders (id INTEGER PRIMARY KEY, city TEXT, total INTEGER); INSERT INTO orders (city, total) VALUES (\'Riyadh\', 45), (\'Riyadh\', 201), (\'Jeddah\', 150), (NULL, 500), (\'Dammam\', 300), (\'Jeddah\', 99);")\nrun = lambda q: [r[0] for r in db.execute(q)]\nassert run(wanted) == [2, 3], run(wanted)\nassert run(others) == [3, 4, 5, 6], run(others)\nassert run(half) == [22.5, 100.5, 75.0, 250.0, 150.0, 49.5], run(half)' },
      [B('`IN (...)` تغني عن الأقواس.', '`IN (...)` saves you the brackets.'), B('`total / 2.0`', '`total / 2.0`')],
      'wanted = "SELECT id FROM orders WHERE city IN (\'Riyadh\', \'Jeddah\') AND total > 100 ORDER BY id"\nothers = "SELECT id FROM orders WHERE city <> \'Riyadh\' OR city IS NULL ORDER BY id"\nhalf = "SELECT total / 2.0 FROM orders ORDER BY id"\n'),
    D(B('اكتب سؤالاً واحداً `report` يعيد لكل طلب: `id`، والمبلغ بالريال من الهللات برقمين نصاً (`printf(\'%.2f\', ...)`)، و`size`: ‏`big` من 500 ريال، و`medium` من 100، وإلا `small`، والشهر `2027-01` من `day`. والأحدث أولاً، ثم الأكبر رقماً.', 'Write one question, `report`, that returns for each order: the `id`, the amount in SAR from the halalas with two digits as a text (`printf(\'%.2f\', ...)`), a `size`: `big` from 500 SAR, `medium` from 100, or else `small`, and the month `2027-01` out of `day`. The newest comes first, and then the greatest id.'),
      'report = "SELECT id, halalas, day FROM orders"\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE orders (id INTEGER PRIMARY KEY, halalas INTEGER, day TEXT); INSERT INTO orders (halalas, day) VALUES (50000, \'2027-01-04\'), (1250, \'2027-02-01\'), (10000, \'2027-01-04\'), (9999, \'2026-12-31\');")\nrows = db.execute(report).fetchall()\nassert rows == [(2, "12.50", "small", "2027-02"), (3, "100.00", "medium", "2027-01"), (1, "500.00", "big", "2027-01"), (4, "99.99", "small", "2026-12")], rows' },
      [B('`printf(\'%.2f\', halalas / 100.0)`', '`printf(\'%.2f\', halalas / 100.0)`'), B('`SUBSTR(day, 1, 7)`، و`ORDER BY day DESC, id DESC`', '`SUBSTR(day, 1, 7)`, and `ORDER BY day DESC, id DESC`')],
      'report = """\nSELECT id,\n       printf(\'%.2f\', halalas / 100.0) AS amount,\n       CASE WHEN halalas >= 50000 THEN \'big\' WHEN halalas >= 10000 THEN \'medium\' ELSE \'small\' END AS size,\n       SUBSTR(day, 1, 7) AS month\nFROM orders\nORDER BY day DESC, id DESC\n"""\n'),
    D(B('اكتب `page(db, number, size=3)` تعيد أسماء صفحة من جدول `products` بالسعر من الأعلى، والصفحة الأولى رقمها 1. ولا يتكرر منتج في صفحتين ولو تساوت الأسعار. والصفحة التي بعد الأخيرة قائمة فارغة.', 'Write `page(db, number, size=3)` that returns the names on one page of the table `products`, by price from the highest, where the first page is number 1. No product shows on two pages, even when prices are equal. A page after the last one is an empty list.'),
      'def page(db, number, size=3):\n    rows = db.execute(f"SELECT name FROM products LIMIT {size} OFFSET {number}")\n    return [name for (name,) in rows]\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)")\nfor i, price in enumerate([5, 9, 5, 5, 20, 5, 9], 1):\n    db.execute(f"INSERT INTO products VALUES ({i}, \'p{i}\', {price})")\nassert page(db, 1) == ["p5", "p2", "p7"], page(db, 1)\nassert page(db, 2) == ["p1", "p3", "p4"], page(db, 2)\nassert page(db, 3) == ["p6"] and page(db, 4) == []\nassert page(db, 2, 2) == ["p7", "p1"]' },
      [B('`OFFSET (number - 1) * size`', '`OFFSET (number - 1) * size`'), B('`ORDER BY price DESC, id`', '`ORDER BY price DESC, id`')],
      'def page(db, number, size=3):\n    skip = (number - 1) * size\n    rows = db.execute(f"SELECT name FROM products ORDER BY price DESC, id LIMIT {size} OFFSET {skip}")\n    return [name for (name,) in rows]\n')
  ],
  code: [
    C(B('شاشة صغيرة لتجربة SQL', 'A small screen to try SQL'), `import sqlite3

def show(db, sql):
    """Runs a question and prints it as a table with the names of the columns."""
    cursor = db.execute(sql)
    if cursor.description is None:                      # not a question: CREATE, INSERT...
        return print("done,", cursor.rowcount, "rows")
    names = [column[0] for column in cursor.description]
    rows = [["NULL" if v is None else str(v) for v in row] for row in cursor]
    widths = [max(map(len, column)) for column in zip(names, *rows)]
    for line in [names, ["-" * w for w in widths], *rows]:
        print("  ".join(cell.ljust(w) for cell, w in zip(line, widths)).rstrip())
    print(f"({len(rows)} rows)")

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)")
show(db, "INSERT INTO products (name, price) VALUES ('Pen', 5), ('Bag', 130), ('Gift', NULL)")
show(db, "SELECT name, price, price * 2 AS double FROM products ORDER BY price DESC")`),
    C(B('ما في هذه القاعدة؟', 'What is in this database?'), `import sqlite3

def describe(db):
    """The tables of any SQLite database, their columns, and how many rows they have."""
    tables = db.execute("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").fetchall()
    for (table,) in tables:
        count = db.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0]    # the name comes from the database itself
        print(f"{table} ({count} rows)")
        for _, name, kind, required, default, key in db.execute(f'PRAGMA table_info("{table}")'):
            notes = ["key"] * bool(key) + ["required"] * bool(required) + [f"default {default}"] * (default is not None)
            print(f"   {name:<10} {kind:<8} {', '.join(notes)}".rstrip())

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, total INTEGER NOT NULL DEFAULT 0, day TEXT);
INSERT INTO customers (name) VALUES ('Sara'), ('Omar');
""")
describe(db)`)
  ],
  words: [
    W('database', 'مكان منظم للبيانات تسأله وتغير فيه بأمان', 'an ordered place for data that you can ask and change safely', 'The orders are kept in a database.'),
    W('SQL', 'اللغة التي تسأل بها قواعد البيانات', 'the language in which you ask databases', 'Ask it in SQL.'),
    W('table column', 'صفة واحدة لكل الصفوف، لها اسم ونوع', 'one attribute of all the rows, with a name and a type', 'The table column `price` holds whole numbers.'),
    W('SQL query', 'سؤال مكتوب بلغة SQL', 'a question written in SQL', 'This SQL query returns two rows.'),
    W('unknown value', 'قيمة لم يكتبها أحد، وهي `NULL` في الجدول', 'a value that nobody wrote; it is `NULL` in the table', 'An unknown value is not a zero.'),
    W('strict table', 'جدول يرفض قيمة من نوع آخر', 'a table that refuses a value of another type', 'A strict table keeps text out of `price`.')
  ],
  read: [
    R('SQLite: SELECT', 'https://www.sqlite.org/lang_select.html', 'للرجوع إليها. الرسم في أولها خريطة الجملة كلها.', 'For looking things up. The picture at the top is a map of the whole statement.'),
    R('SQLite: Datatypes', 'https://www.sqlite.org/datatype3.html', 'الجزءان 1 و2: الأنواع القليلة ولا نوع للتاريخ.', 'Parts 1 and 2: the few types, and that there is none for dates.')
  ],
  challenge: B('خذ أي ملف CSV عندك. اكتب له على ورقة: ما الجدول؟ ما الأعمدة وأنواعها؟ أيها `NOT NULL`؟ وأي عمود لا يتكرر؟ ثم اكتب `CREATE TABLE` وأدخل خمسة صفوف بيدك، واسأل ثلاثة أسئلة.',
    'Take any CSV file of yours. Write for it on paper: what is the table? What are the columns and their types? Which are `NOT NULL`? Which column does not repeat? Then write the `CREATE TABLE`, put in five rows by hand, and ask three questions.'),
  quiz: [
    Q(B('أي حالة تكفيها ملفات JSON أو TOML؟', 'Which case is fine with a JSON or TOML file?'), [B('إعدادات برنامج واحد', 'The settings of one program'), B('طلبات يكتبها ثلاثة موظفين معاً', 'Orders that three people write at once'), B('مليون قراءة من أجهزة القياس', 'A million readings from sensors'), B('مبيعات تسأل عنها كل يوم سؤالاً', 'Sales that you ask about each day')], B('صغيرة، ويكتبها واحد، وتُقرأ كلها. والبقية تحتاج إلى قاعدة.', 'They are small, one program writes them, and they are read whole. The others need a database.')),
    Q(B('كيف تحفظ 12.50 ريالاً في SQLite؟', 'How do you keep 12.50 SAR in SQLite?'), [B('`1250` عدداً صحيحاً', '`1250` as a whole number'), B('`12.5` في عمود `REAL`', '`12.5` in a `REAL` column'), B('`"12.50 SAR"` نصاً', '`"12.50 SAR"` as a text'), B('`12` و`50` في صفين', '`12` and `50` in two rows')], B('الهللات أعداد صحيحة تُجمع بلا خطأ. و`REAL` فيه خطأ `0.1 + 0.2`.', 'Halalas are whole numbers that add up with no error. `REAL` has the error of `0.1 + 0.2`.')),
    Q(B('`WHERE city <> \'Riyadh\'` لا تعيد عميلاً مدينته `NULL`. لماذا؟', '`WHERE city <> \'Riyadh\'` does not return a customer whose city is `NULL`. Why?'), [B('الجواب مع `NULL` «لا أعرف»، لا «نعم»', 'With `NULL` the answer is “unknown”'), B('SQLite تعد `NULL` مثل النص `Riyadh` تماماً', 'SQLite treats `NULL` like the text `Riyadh`'), B('الصفوف التي فيها `NULL` لا تُحفظ في الجدول', 'Rows that have a `NULL` are not saved at all'), B('يجب أن تكتب `!=` لا `<>` في هذه الحالة', 'You must write `!=` and not `<>` in this case')], B('أضف `OR city IS NULL` إذا أردتهم في الناتج.', 'Add `OR city IS NULL` if you want them in the result.')),
    Q(B('سؤال بلا `ORDER BY` جاء مرتباً بالرقم. ما الذي تستنتجه؟', 'A query with no `ORDER BY` came sorted by id. What do you conclude?'), [B('لا شيء: الترتيب غير مضمون', 'Nothing: the order is not promised'), B('القاعدة ترتب بالمفتاح دائماً', 'A database always sorts by the key'), B('الجدول محفوظ مرتباً إلى الأبد', 'The table is stored sorted for ever'), B('`ORDER BY` لا فائدة منها هنا', 'An `ORDER BY` is of no use here')], B('فهرس جديد أو نسخة جديدة قد يغيران الترتيب. إذا كان يهمك فاكتبه.', 'A new index or a new version can change the order. If it matters to you, write it.')),
    Q(B('ما أثر `STRICT` في آخر `CREATE TABLE`؟', 'What does `STRICT` at the end of a `CREATE TABLE` do?'), [B('يرفض قيمة من نوع آخر', 'It refuses a value of another type'), B('يمنع حذف الجدول', 'It stops the table from being deleted'), B('يجعل كل الأعمدة مطلوبة', 'It makes all of the columns required'), B('يمنع تكرار الصفوف', 'It stops rows from repeating')], B('بدونه تقبل SQLite النص `cheap` في عمود أعداد.', 'With no `STRICT`, SQLite takes the text `cheap` in a column of numbers.')),
    T(B('أكمل: `SELECT name FROM customers WHERE phone ___ NULL` لمن لا نعرف هاتفه.', 'Complete: `SELECT name FROM customers WHERE phone ___ NULL`, for those whose phone we do not know.'), ['IS', 'is'], B('`= NULL` لا تجد أحداً، حتى من هاتفه `NULL`.', '`= NULL` finds nobody, even those whose phone is `NULL`.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\nprint(db.execute("SELECT 7 / 2").fetchone()[0])\n```', 'What does this code print?\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\nprint(db.execute("SELECT 7 / 2").fetchone()[0])\n```'), ['3'], B('قسمة عددين صحيحين في SQL صحيحة. اكتب `7 / 2.0`.', 'Dividing two whole numbers in SQL gives a whole number. Write `7 / 2.0`.'), {}, 'import sqlite3\ndb = sqlite3.connect(":memory:")\nprint(db.execute("SELECT 7 / 2").fetchone()[0])'),
    T(B('أي كلمة تأخذ أول عشرة صفوف فقط؟ اكتبها بالإنجليزية.', 'Which word takes only the first ten rows?'), ['LIMIT', 'limit', 'LIMIT 10', 'limit 10'], B('ومعها `ORDER BY` دائماً، وإلا فأي عشرة هي؟', 'Always together with an `ORDER BY`. If not, which ten are they?')),
    O(B('رتّب أجزاء السؤال كما تُكتب.', 'Put the parts of a query in the order in which they are written.'), [B('`SELECT name, price`', '`SELECT name, price`'), B('`FROM products`', '`FROM products`'), B('`WHERE stock > 0`', '`WHERE stock > 0`'), B('`ORDER BY price DESC, id`', '`ORDER BY price DESC, id`'), B('`LIMIT 10`', '`LIMIT 10`')], B('أي ترتيب آخر خطأ في الكتابة. وأنت تفكر، ابدأ بـ `FROM`.', 'Any other order is a syntax error. While you think, start with `FROM`.'))
  ]
};
