// Python week 18, day 4 — designing tables: one table for each thing, keys and foreign keys, constraints, a table in the middle, indexes and EXPLAIN QUERY PLAN, upsert, migrations with user_version.
// Checked 2026-12-29 on Python 3.14 with its own sqlite3.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تصميم الجداول', 'Designing tables'),
  goal: B('تقسم بياناتك إلى جداول لا تتكرر فيها معلومة، ترفض وحدها ما لا يصح، وتجيب بسرعة، وتستطيع أن تغير شكلها بعد أن يستعملها الناس.',
    'You split your data into tables where no fact is repeated, that refuse by themselves what is not right, that answer fast, and whose shape you can change after people use them.'),
  learn: [
    L(B('لكل شيء جدول', 'A table for each thing'),
      B('جدول واحد كبير يشبه Excel: في كل سطر طلب، ومعه اسم العميل ومدينته وهاتفه. انتقلت Sara إلى جدة: تعدل أربعين سطراً، وتنسى اثنين، فصار لها مدينتان.\n\n**القاعدة:** كل معلومة في مكان واحد. اسأل: ما **الأشياء** عندي؟ عملاء، ومنتجات، وطلبات. لكل شيء جدول، ولكل صف **مفتاح أساسي** `id`، والربط بالأرقام:\n\n- الطلب **له** عميل واحد: عمود `customer_id` في `orders`.\n- الطلب فيه منتجات كثيرة، والمنتج في طلبات كثيرة: **جدول في الوسط** `lines`، فيه `order_id` و`product_id` والكمية.\n\nولا تجعل البريد أو الهاتف مفتاحاً، فالناس يغيرونه. رقم بلا معنى لا يحتاج أحد إلى تغييره.\n\n**وليس كل تشابه تكراراً.** السعر في `lines` مع أنه في `products`: لأنه **سعر يوم البيع**. غداً يرتفع سعر المنتج، ولا يجوز أن تتغير فاتورة الأمس. اسأل: إذا تغيرت هنا، فهل يجب أن تتغير هناك؟\n\nوقائمة في خلية، `"PEN,BAG,CUP"`، علامة على جدول ناقص.',
        'One large table looks like Excel: each line is an order, with the name of the customer, the city and the phone. Sara moved to Jeddah: you change forty lines and forget two, and now Sara has two cities.\n\n**The rule:** each fact in one place. Ask: what **things** do I have? Customers, products and orders. Each thing has a table, each row has a **primary key**, `id`, and they are tied by the numbers:\n\n- An order **has** one customer: a `customer_id` column in `orders`.\n- An order has many products, and a product is in many orders: a **table in the middle**, `lines`, with an `order_id`, a `product_id` and the quantity.\n\nDo not make the email or the phone the key, as people change them. Nobody ever needs to change a number that means nothing.\n\n**Not all that looks alike is a repeat.** The price is in `lines` although it is in `products`: it is **the price on the day of the sale**. Tomorrow the price of the product goes up, and the invoice of yesterday must not change. Ask: if it changes here, must it change there?\n\nA list in one cell, `"PEN,BAG,CUP"`, is a sign of a missing table.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, day TEXT NOT NULL);
CREATE TABLE lines     (order_id INTEGER NOT NULL, product_id INTEGER NOT NULL,
                        quantity INTEGER NOT NULL, price INTEGER NOT NULL,      -- the price of that day
                        PRIMARY KEY (order_id, product_id));
INSERT INTO customers (name, city) VALUES ('Sara', 'Riyadh');
INSERT INTO products (name, price) VALUES ('Pen', 5), ('Bag', 130);
INSERT INTO orders (customer_id, day) VALUES (1, '2027-01-04'), (1, '2027-01-20');
INSERT INTO lines SELECT 1, id, 2, price FROM products;
INSERT INTO lines SELECT 2, id, 1, price FROM products WHERE name = 'Bag';
UPDATE customers SET city = 'Jeddah' WHERE id = 1;          -- one place
UPDATE products SET price = 150 WHERE name = 'Bag';
""")
for row in db.execute("""SELECT o.id, c.name, c.city, SUM(l.quantity * l.price)
                         FROM orders o JOIN customers c ON c.id = o.customer_id JOIN lines l ON l.order_id = o.id
                         GROUP BY o.id"""):
    print(row)                                              # the old orders kept their old price`,
      B('أعمدة `product1` و`product2` و`product3`. وماذا عن المنتج الرابع؟ وكيف تسأل: كم بعنا من القلم؟ جدول في الوسط يحل الاثنين.', 'Columns `product1`, `product2` and `product3`. What about a fourth product? And how do you ask how many pens were sold? A table in the middle solves both.'), { run: 1 }),
    L(B('قواعد تحرسها القاعدة', 'Rules that the database guards'),
      B('فحوص بايثون جيدة، لكن غداً يكتب في القاعدة برنامج آخر، أو n8n، أو أنت بيدك. القاعدة آخر حارس:\n\n- **`NOT NULL`**: مطلوب.\n- **`UNIQUE`**: لا يتكرر، كالبريد. و`UNIQUE (shop, number)` لعمودين معاً.\n- **`CHECK (quantity > 0)`**: أي شرط على الصف. و`CHECK (status IN (\'new\', \'paid\'))`.\n- **`DEFAULT`**: قيمة إذا لم تُكتب.\n- **`REFERENCES customers(id)`**: **مفتاح أجنبي**. لا طلب لعميل غير موجود، ولا حذف لعميل له طلبات.\n\n**مع SQLite لا تعمل المفاتيح الأجنبية إلا إذا شغلتها، وفي كل اتصال:** `PRAGMA foreign_keys = ON`. وينساها أكثر الناس. ضعها في دالة `connect`.\n\n**وماذا عند الحذف؟** `ON DELETE CASCADE` تحذف التابع معه: أسطر الطلب مع الطلب، فلا معنى لها وحدها. أما العميل وطلباته فلا: اترك المنع، وأضف عمود `active` بدل الحذف.\n\nواكتب القاعدة حين تكون صحيحة **دائماً**. فـ «الهاتف عشرة أرقام» تنكسر مع أول عميل من بلد آخر.',
        'The checks in Python are good, but tomorrow another program writes to the database, or n8n, or you by hand. The database is the last guard:\n\n- **`NOT NULL`**: it must be there.\n- **`UNIQUE`**: it does not repeat, like an email. `UNIQUE (shop, number)` is for two columns together.\n- **`CHECK (quantity > 0)`**: any condition on the row. Also `CHECK (status IN (\'new\', \'paid\'))`.\n- **`DEFAULT`**: a value when none is written.\n- **`REFERENCES customers(id)`**: a **foreign key**. There is no order for a customer who does not exist, and a customer with orders cannot be deleted.\n\n**With SQLite foreign keys work only if you turn them on, in each connection:** `PRAGMA foreign_keys = ON`. Most people forget. Put it in your `connect` function.\n\n**And when something is deleted?** `ON DELETE CASCADE` deletes what belongs to it: the lines of an order go with the order, as they mean nothing alone. But not a customer and the orders: leave it refused, and add a column `active` in place of deleting.\n\nWrite a rule when it is **always** true. “A phone has ten digits” breaks with the first customer from another country.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'paid', 'cancelled'))
);
CREATE TABLE lines (
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  sku TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, sku)
);
INSERT INTO customers (email) VALUES ('sara@example.com');
INSERT INTO orders (customer_id) VALUES (1);
INSERT INTO lines VALUES (1, 'PEN', 3), (1, 'BAG', 1);
""")
for sql in ("INSERT INTO customers (email) VALUES ('sara@example.com')",
            "INSERT INTO orders (customer_id) VALUES (77)",
            "INSERT INTO orders (customer_id, status) VALUES (1, 'piad')",
            "INSERT INTO lines VALUES (1, 'CUP', 0)",
            "INSERT INTO lines VALUES (1, 'PEN', 5)",
            "DELETE FROM customers WHERE id = 1"):
    try:
        db.execute(sql)
        print("taken:", sql)
    except sqlite3.IntegrityError as e:
        print(e)
db.execute("DELETE FROM orders WHERE id = 1")
print("lines left:", db.execute("SELECT COUNT(*) FROM lines").fetchone()[0])`,
      B('`REFERENCES` مكتوبة و`PRAGMA` منسية. تظن أن القاعدة تحرسك، وهي تقبل طلباً لعميل رقمه 77. جرّب إدخالاً خاطئاً في فحوصك.', '`REFERENCES` is written and the `PRAGMA` is forgotten. You think that the database guards you, and it takes an order for customer 77. Try a wrong insert in your tests.'), { run: 1 }),
    L(B('الفهرس: من كل الصفوف إلى الصف', 'An index: from all rows to the row'),
      B('كتاب من 900 صفحة بلا فهرس: تقرؤه كله لتجد كلمة. هكذا تفعل القاعدة مع `WHERE customer_id = 7`: تمر على الجدول كله (**scan**). والفهرس يأخذها إلى الصفوف مباشرة (**search**):\n\n```\nCREATE INDEX orders_by_customer ON orders (customer_id)\n```\n\n**اسأل القاعدة كيف ستعمل:** ضع `EXPLAIN QUERY PLAN` قبل السؤال. `SCAN` تعني الجدول كله، و`SEARCH ... USING INDEX` تعني الفهرس.\n\n**ما الذي يُفهرس؟** ما تبحث به وتربط به كثيراً: المفاتيح الأجنبية أولاً (SQLite وPostgres لا تفهرسانها وحدهما)، ثم عمود التاريخ. و`PRIMARY KEY` و`UNIQUE` لهما فهرس من البداية.\n\n**وعمودان معاً** `(customer_id, day)`: كدليل الهاتف، باللقب ثم الاسم. ينفع لمن يسأل عن العميل، أو عن العميل واليوم، ولا ينفع لمن يسأل عن اليوم وحده.\n\n**وله ثمن:** كل إضافة تحدث كل الفهارس، والملف يكبر. فلا تفهرس كل عمود. قس أولاً، ثم أضف.\n\n**ودالة حول العمود تعطل الفهرس:** `WHERE SUBSTR(day, 1, 7) = \'2027-01\'` تمر على الكل. و`day >= ... AND day < ...` تستعمله.',
        'A book of 900 pages with no index: you read all of it to find a word. That is what the database does with `WHERE customer_id = 7`: it goes over the whole table (a **scan**). An index takes it to the rows directly (a **search**):\n\n```\nCREATE INDEX orders_by_customer ON orders (customer_id)\n```\n\n**Ask the database how it will work:** put `EXPLAIN QUERY PLAN` before the question. `SCAN` means the whole table, and `SEARCH ... USING INDEX` means the index.\n\n**What gets an index?** What you often search and join by: foreign keys first (neither SQLite nor Postgres makes an index for them by itself), and then the date column. A `PRIMARY KEY` and a `UNIQUE` have one from the start.\n\n**Two columns together**, `(customer_id, day)`: like a phone book, by family name and then by first name. It helps whoever asks for the customer, or for the customer and the day, and does not help whoever asks for the day alone.\n\n**It has a price:** each insert updates all of the indexes, and the file grows. So do not index every column. Measure first, and then add.\n\n**A function around the column stops the index:** `WHERE SUBSTR(day, 1, 7) = \'2027-01\'` goes over all of it. `day >= ... AND day < ...` uses it.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, day TEXT, total INTEGER)")
db.executemany("INSERT INTO orders (customer_id, day, total) VALUES (?, ?, ?)",
               ((i * 7 % 500, f"2027-{i % 12 + 1:02}-{i % 28 + 1:02}", i % 900) for i in range(20_000)))

def plan(sql):
    print(f"{db.execute('EXPLAIN QUERY PLAN ' + sql).fetchone()[3]:<70}", sql[36:])

QUESTIONS = ["SELECT SUM(total) FROM orders WHERE customer_id = 7",
             "SELECT SUM(total) FROM orders WHERE customer_id = 7 AND day >= '2027-06-01'",
             "SELECT SUM(total) FROM orders WHERE day >= '2027-06-01'",
             "SELECT SUM(total) FROM orders WHERE id = 7"]
for sql in QUESTIONS:
    plan(sql)
db.execute("CREATE INDEX orders_by_customer_day ON orders (customer_id, day)")
print()
for sql in QUESTIONS:
    plan(sql)`,
      B('فهرس لكل عمود «للسرعة». الأسئلة لا تستعمل أكثرها، وكل إدخال يكتب في عشرة أماكن. انظر في `EXPLAIN QUERY PLAN` هل يُستعمل.', 'An index on each column “for speed”. The questions do not use most of them, and each insert writes in ten places. Look in `EXPLAIN QUERY PLAN` whether it is used.'), { run: 1 }),
    L(B('أضفه أو حدّثه: upsert', 'Add it or update it: an upsert'),
      B('كل ليلة يصل ملف المنتجات من المورد: فيه الجديد، وما تغير سعره، وما لم يتغير. «هل هو موجود؟ إذن عدّل، وإلا فأضف» سؤالان، وبينهما قد يدخل غيرك. جملة واحدة تكفي:\n\n```\nINSERT INTO products (sku, name, price) VALUES (?, ?, ?)\nON CONFLICT (sku) DO UPDATE\nSET name = excluded.name, price = excluded.price\n```\n\n**`excluded`** هو الصف الذي حاولت إضافته. و`ON CONFLICT` تحتاج إلى `UNIQUE` أو مفتاح على العمود، فمنه تعرف القاعدة أنه موجود.\n\n- `DO NOTHING`: اتركه كما هو.\n- `DO UPDATE ... WHERE price <> excluded.price`: فقط إذا تغير، فيكون `rowcount` عدد ما تغير حقاً.\n\n**وتشغيلها مرتين لا يضر.** هذه الصفة اسمها **idempotent**، ورأيتها في n8n: أعد المحاولة بلا خوف.\n\n**تجنب `INSERT OR REPLACE`**: تحذف الصف القديم وتضيف جديداً. فيتغير `id`، وتضيع الأعمدة التي لم تكتبها، وتُحذف التوابع مع `CASCADE`.\n\nالجملة نفسها تعمل في Postgres، وعقدتها في n8n لها عملية اسمها Insert or Update.',
        'Each night the file of the supplier comes: it has new products, some with a new price, and some that did not change. “Is it there? Then change it, or else add it” is two questions, and somebody may get in between. One statement is enough:\n\n```\nINSERT INTO products (sku, name, price) VALUES (?, ?, ?)\nON CONFLICT (sku) DO UPDATE\nSET name = excluded.name, price = excluded.price\n```\n\n**`excluded`** is the row that you tried to add. `ON CONFLICT` needs a `UNIQUE` or a key on the column, as this is how the database knows that it is there.\n\n- `DO NOTHING`: leave it as it is.\n- `DO UPDATE ... WHERE price <> excluded.price`: only if it changed, so that `rowcount` is the number that really changed.\n\n**Running it twice does no harm.** This is called **idempotent**, and you saw it in n8n: try again with no fear.\n\n**Keep away from `INSERT OR REPLACE`**: it deletes the old row and adds a new one. So the `id` changes, the columns that you did not write are lost, and what belongs to it is deleted with a `CASCADE`.\n\nThe same statement works in Postgres, and its node in n8n has an operation called Insert or Update.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, sku TEXT NOT NULL UNIQUE, name TEXT, price INTEGER, note TEXT)")

def sync(rows):
    """Returns how many rows are new or changed. A second run with the same file returns 0."""
    with db:
        return db.executemany("""
            INSERT INTO products (sku, name, price) VALUES (?, ?, ?)
            ON CONFLICT (sku) DO UPDATE SET name = excluded.name, price = excluded.price
            WHERE name IS NOT excluded.name OR price IS NOT excluded.price""", rows).rowcount

monday = [("PEN", "Pen", 5), ("BAG", "Bag", 130)]
print(sync(monday), sync(monday))
db.execute("UPDATE products SET note = 'best seller' WHERE sku = 'BAG'")
print(sync([("PEN", "Pen", 5), ("BAG", "Bag", 145), ("CUP", "Cup", 30)]))
print(db.execute("SELECT * FROM products").fetchall())
db.execute("INSERT OR REPLACE INTO products (sku, name, price) VALUES ('BAG', 'Bag', 150)")
print("after REPLACE:", db.execute("SELECT * FROM products WHERE sku = 'BAG'").fetchone())`,
      B('upsert بلا `WHERE` ثم رسالة «تغير 5000 منتج» كل ليلة، ولم يتغير إلا ثلاثة. اكتب متى يعد تغييراً.', 'An upsert with no `WHERE`, and then a message “5000 products changed” each night, when only three did. Say what counts as a change.'), { run: 1 }),
    L(B('تغيير الشكل بعد أن يعمل: الترقيات', 'Changing the shape while it is in use: migrations'),
      B('برنامجك عند ثلاثة أشخاص، وتحتاج إلى عمود `phone`. لا تقل لهم «احذفوا الملف». الحل **ترقيات** (migrations): قائمة خطوات مرقمة، ولا تُعدل خطوة خرجت إلى الناس، بل تُضاف بعدها أخرى.\n\nوالقاعدة تعرف أين وصلت: `PRAGMA user_version` رقم في الملف نفسه، يبدأ من صفر. عند كل فتح: شغّل ما بعد الرقم.\n\n```\nMIGRATIONS = [\n    ["CREATE TABLE customers (...)"],\n    ["ALTER TABLE customers ADD COLUMN phone TEXT"],\n]\n```\n\n**ثلاثة شروط:**\n\n- **كل خطوة معاملة واحدة مع رقمها.** إذا فشلت عاد كل شيء. اكتب `BEGIN` بنفسك، فبايثون لا تفتح معاملة قبل `CREATE` و`ALTER`. ولا تستعمل `executescript` هنا: تحفظ ما قبلها فوراً.\n- **نسخة احتياطية قبلها.**\n- **جرّبها على نسخة من بيانات حقيقية**، لا على قاعدة فارغة. `NOT NULL` بلا `DEFAULT` تنجح على الفارغة وتفشل عندهم.\n\nو`ALTER TABLE` في SQLite تضيف عموداً وتعيد تسميته وتحذفه. ولتغيير قاعدة على عمود: اصنع جدولاً جديداً، وانقل إليه، واحذف القديم، وأعد التسمية. وأطفئ `PRAGMA foreign_keys` قبل المعاملة، وإلا حذفت `DROP TABLE` التوابع مع `CASCADE`، ثم شغلها وافحص بـ `PRAGMA foreign_key_check`.\n\nوللمشاريع الكبيرة أدوات تعمل هذا: Alembic مع SQLAlchemy. والفكرة هي نفسها.',
        'Three people have your program, and you need a `phone` column. Do not tell them “delete the file”. The answer is **migrations**: a list of numbered steps, where a step that went out to people is never changed; another one is added after it.\n\nThe database knows how far it got: `PRAGMA user_version` is a number in the file itself, and starts at zero. At each opening: run what comes after the number.\n\n```\nMIGRATIONS = [\n    ["CREATE TABLE customers (...)"],\n    ["ALTER TABLE customers ADD COLUMN phone TEXT"],\n]\n```\n\n**Three conditions:**\n\n- **Each step is one transaction, together with its number.** If it fails, all of it goes back. Write the `BEGIN` yourself, as Python opens no transaction before a `CREATE` or an `ALTER`. Do not use `executescript` here: it saves at once what came before it.\n- **A backup before it.**\n- **Try it on a copy of real data**, and not on an empty database. A `NOT NULL` with no `DEFAULT` passes on an empty one, and fails at their place.\n\n`ALTER TABLE` in SQLite adds a column, renames it and drops it. To change a rule on a column: make a new table, move the rows into it, drop the old one, and rename. Turn `PRAGMA foreign_keys` off before the transaction, or the `DROP TABLE` deletes what belongs to it with a `CASCADE`. Then turn it on again, and check with `PRAGMA foreign_key_check`.\n\nLarge projects have tools that do this: Alembic with SQLAlchemy. The idea is the same.'),
      `import sqlite3

MIGRATIONS = [
    ["CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL)"],
    ["ALTER TABLE customers ADD COLUMN city TEXT NOT NULL DEFAULT ''"],
    ["CREATE TABLE new_customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL CHECK (name <> ''), city TEXT)",
     "INSERT INTO new_customers SELECT id, name, NULLIF(city, '') FROM customers",
     "DROP TABLE customers",
     "ALTER TABLE new_customers RENAME TO customers"],
]

def migrate(db, steps=MIGRATIONS):
    version = db.execute("PRAGMA user_version").fetchone()[0]
    if version > len(steps):
        raise RuntimeError("this file is from a newer version of the program")
    for number, statements in enumerate(steps[version:], version + 1):
        with db:
            db.execute("BEGIN")
            for sql in statements:
                db.execute(sql)
            db.execute(f"PRAGMA user_version = {number}")
        print("now at version", number)

db = sqlite3.connect(":memory:")
migrate(db, MIGRATIONS[:1])                                 # the first version, out with people
with db:
    db.execute("INSERT INTO customers (name) VALUES ('Sara')")
migrate(db)                                                 # they open the new program
migrate(db)                                                 # nothing left to do
print(db.execute("SELECT * FROM customers").fetchall())
try:
    migrate(db, MIGRATIONS + [["ALTER TABLE customers ADD COLUMN phone TEXT", "OOPS"]])
except sqlite3.OperationalError as e:
    print(e, "-> version", db.execute("PRAGMA user_version").fetchone()[0], [c[1] for c in db.execute("PRAGMA table_info(customers)")])`,
      B('تعديل الخطوة الأولى لأن «العمود ناقص فيها». من ثبّت البرنامج من قبل لن يشغلها ثانية، فصار عندك شكلان للقاعدة ولا تدري.', 'Changing the first step because “it lacks a column”. Those who installed before will not run it again, so there are now two shapes of the database, and you do not know it.'), { run: 1 })
  ],
  practice: [
    P('ارسم على ورقة جداول لشيء تعرفه: مكتبة، أو صيانة، أو ناد. ضع سهماً من كل مفتاح أجنبي.', 'Draw on paper the tables for something that you know: a library, repairs or a club. Put an arrow from each foreign key.', 'كل «كثير إلى كثير» يحتاج إلى جدول في الوسط.', 'Each “many to many” needs a table in the middle.'),
    P('احذف `PRAGMA foreign_keys = ON` من المثال الثاني وشغّل.', 'Delete `PRAGMA foreign_keys = ON` from the second example and run it.', 'دخل طلب العميل 77، وحُذف العميل، وبقي سطران بلا طلب.', 'The order of customer 77 got in, the customer was deleted, and two lines stayed with no order.'),
    P('أضف فهرساً على `day` وأعد `EXPLAIN QUERY PLAN` للسؤال الثالث.', 'Add an index on `day`, and run `EXPLAIN QUERY PLAN` for the third question again.', 'صار `SEARCH`. ثم ضع `SUBSTR` حول `day` وسيعود `SCAN`.', 'It became `SEARCH`. Then put a `SUBSTR` around `day`, and the `SCAN` comes back.'),
    P('أضف خطوة رابعة إلى `MIGRATIONS`: جدول `orders` بمفتاح أجنبي.', 'Add a fourth step to `MIGRATIONS`: a table `orders` with a foreign key.', 'تعمل هي وحدها على القاعدة التي وصلت إلى 3.', 'It alone runs on the database that got to 3.'),
    P('شغّل `sync` بملف ليس فيه `PEN`. هل حُذف القلم؟', 'Run `sync` with a file that has no `PEN`. Was the pen deleted?', 'لا. والغائب يحتاج إلى قرار: وقف، أو حذف، أو سؤال. لا تحذف بصمت.', 'No. What is missing needs a decision: stop selling it, delete it, or ask. Do not delete with no sound.'),
    P('افتح قاعدة أي برنامج عندك بـ `describe` من اليوم الأول. ما المفاتيح والفهارس فيها؟', 'Open the database of any program of yours with the `describe` of day 1. Which keys and indexes does it have?', 'اعمل على نسخة من الملف، لا على الأصل.', 'Work on a copy of the file, and not on the original.')
  ],
  drills: [
    D(B('اكتب `SCHEMA` لمدرسة: `students` (اسم مطلوب)، و`courses` (اسم مطلوب لا يتكرر)، و`marks` في الوسط: طالب ومادة ودرجة من 0 إلى 100، ولا يتكرر الطالب في المادة نفسها. وحذف الطالب يحذف درجاته، وحذف مادة فيها درجات ممنوع.', 'Write the `SCHEMA` of a school: `students` (the name must be there), `courses` (the name must be there and does not repeat), and `marks` in the middle: a student, a course and a mark of 0 to 100, with no student twice in the same course. Deleting a student deletes the marks, and deleting a course that has marks is refused.'),
      'SCHEMA = """\nCREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE marks (student_id INTEGER, course_id INTEGER, mark INTEGER);\n"""\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("PRAGMA foreign_keys = ON")\ndb.executescript(SCHEMA)\ndb.executescript("INSERT INTO students (name) VALUES (\'Sara\'), (\'Omar\'); INSERT INTO courses (name) VALUES (\'Python\'), (\'SQL\'); INSERT INTO marks (student_id, course_id, mark) VALUES (1, 1, 0), (1, 2, 100), (2, 1, 60);")\nfor bad in ("INSERT INTO students (name) VALUES (NULL)", "INSERT INTO courses (name) VALUES (\'SQL\')", "INSERT INTO marks (student_id, course_id, mark) VALUES (1, 1, 50)", "INSERT INTO marks (student_id, course_id, mark) VALUES (2, 2, 101)", "INSERT INTO marks (student_id, course_id, mark) VALUES (2, 2, -1)", "INSERT INTO marks (student_id, course_id, mark) VALUES (2, 2, NULL)", "INSERT INTO marks (student_id, course_id, mark) VALUES (9, 2, 5)", "INSERT INTO marks (student_id, course_id, mark) VALUES (NULL, 2, 5)", "DELETE FROM courses WHERE id = 1"):\n    try:\n        db.execute(bad)\n    except sqlite3.IntegrityError:\n        pass\n    else:\n        raise AssertionError("accepted: " + bad)\ndb.execute("DELETE FROM students WHERE id = 1")\nassert db.execute("SELECT student_id, mark FROM marks").fetchall() == [(2, 60)]' },
      [B('`REFERENCES students(id) ON DELETE CASCADE`', '`REFERENCES students(id) ON DELETE CASCADE`'), B('`NULL` تمر من `CHECK`! أضف `NOT NULL` أيضاً.', 'A `NULL` gets through a `CHECK`! Add a `NOT NULL` too.')],
      'SCHEMA = """\nCREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE marks (\n  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,\n  course_id INTEGER NOT NULL REFERENCES courses(id),\n  mark INTEGER NOT NULL CHECK (mark BETWEEN 0 AND 100),\n  PRIMARY KEY (student_id, course_id)\n);\n"""\n'),
    D(B('الجدول `flat` فيه كل شيء في صف: `customer` و`city` و`product` و`price`. اكتب `split(db)` تملأ `customers(id, name, city)` بلا تكرار، و`orders(id, customer_id, product, price)` من `flat` بترتيبه، بجمل SQL لا بحلقات. العميل يُعرف باسمه ومدينته معاً.', 'The table `flat` has everything in one row: `customer`, `city`, `product` and `price`. Write `split(db)` that fills `customers(id, name, city)` with no repeats, and `orders(id, customer_id, product, price)` from `flat` in its order, with SQL statements and no loops. A customer is known by the name and the city together.'),
      'def split(db):\n    with db:\n        db.execute("INSERT INTO customers (name, city) SELECT customer, city FROM flat")\n',
      { test: 'import sqlite3\nreal = sqlite3.connect(":memory:")\nreal.executescript("CREATE TABLE flat (customer TEXT, city TEXT, product TEXT, price INTEGER); CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, product TEXT, price INTEGER); INSERT INTO flat VALUES (\'Sara\', \'Riyadh\', \'Pen\', 5), (\'Omar\', \'Abha\', \'Bag\', 130), (\'Sara\', \'Riyadh\', \'Cup\', 30), (\'Sara\', \'Jeddah\', \'Pen\', 6), (\'Omar\', NULL, \'Box\', 9);")\nsplit(real)\nassert not real.in_transaction\nassert real.execute("SELECT COUNT(*) FROM customers").fetchone()[0] == 4, real.execute("SELECT * FROM customers").fetchall()\nrows = real.execute("SELECT o.id, c.name, c.city, o.product, o.price FROM orders o JOIN customers c ON c.id = o.customer_id ORDER BY o.id").fetchall()\nassert rows == [(1, "Sara", "Riyadh", "Pen", 5), (2, "Omar", "Abha", "Bag", 130), (3, "Sara", "Riyadh", "Cup", 30), (4, "Sara", "Jeddah", "Pen", 6), (5, "Omar", None, "Box", 9)], rows' },
      [B('`SELECT DISTINCT customer, city`', '`SELECT DISTINCT customer, city`'), B('للمقارنة مع `NULL` اكتب `c.city IS f.city` لا `=`. والترتيب بـ `f.rowid`.', 'To compare with a `NULL` write `c.city IS f.city`, and not `=`. Order by `f.rowid`.')],
      'def split(db):\n    with db:\n        db.execute("INSERT INTO customers (name, city) SELECT DISTINCT customer, city FROM flat")\n        db.execute("""\n            INSERT INTO orders (customer_id, product, price)\n            SELECT c.id, f.product, f.price\n            FROM flat AS f JOIN customers AS c ON c.name = f.customer AND c.city IS f.city\n            ORDER BY f.rowid""")\n'),
    D(B('السؤال `slow` صحيح لكنه يمر على الجدول كله. اكتب `index` (جملة `CREATE INDEX` واحدة) و`fast` (السؤال معدلاً) فيعودان بالناتج نفسه مع `SEARCH ... USING` لا `SCAN`.', 'The question `slow` is right, but goes over the whole table. Write `index` (a single `CREATE INDEX`) and `fast` (the question, changed), so that the result is the same with `SEARCH ... USING` and no `SCAN`.'),
      'slow = "SELECT id FROM orders WHERE city = \'Abha\' AND SUBSTR(day, 1, 7) = \'2027-02\' ORDER BY id"\n\nindex = "CREATE INDEX by_total ON orders (total)"\nfast = slow\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, city TEXT, day TEXT, total INTEGER)")\ncities = ["Abha", "Riyadh", "Jeddah"]\ndb.executemany("INSERT INTO orders (city, day, total) VALUES (?, ?, ?)", [(cities[i % 3], f"2027-{i % 4 + 1:02}-{i % 28 + 1:02}", i) for i in range(600)])\nwant = db.execute(slow).fetchall()\ndb.execute(index)\nassert db.execute(fast).fetchall() == want and len(want) == 50, len(want)\nplan = " ".join(r[3] for r in db.execute("EXPLAIN QUERY PLAN " + fast))\nassert "SEARCH" in plan and "SCAN" not in plan, plan\nassert "city=?" in plan and "day>?" in plan, "use both columns of the index: " + plan' },
      [B('المدينة أولاً لأنها تساوي، ثم اليوم لأنه مدى.', 'The city comes first, as it is an equal, and then the day, as it is a range.'), B('`day >= \'2027-02-01\' AND day < \'2027-03-01\'`', '`day >= \'2027-02-01\' AND day < \'2027-03-01\'`')],
      'slow = "SELECT id FROM orders WHERE city = \'Abha\' AND SUBSTR(day, 1, 7) = \'2027-02\' ORDER BY id"\n\nindex = "CREATE INDEX by_city_day ON orders (city, day)"\nfast = "SELECT id FROM orders WHERE city = \'Abha\' AND day >= \'2027-02-01\' AND day < \'2027-03-01\' ORDER BY id"\n'),
    D(B('اكتب `sync(db, rows)`، وكل صف قاموس فيه `sku` و`price` و`stock`: تضيف الجديد، وتحدث ما تغير، وتجعل `active` صفراً لكل منتج ليس في `rows` (وواحداً لما عاد). وتعيد عدد الجديد أو المتغير، دون عد من أوقفته. وقائمة فارغة ترفع `ValueError` ولا توقف شيئاً.', 'Write `sync(db, rows)`, where each row is a dictionary with a `sku`, a `price` and a `stock`: it adds the new, updates what changed, and sets `active` to 0 for each product that is not in `rows` (and to 1 for what came back). It returns the number of new or changed ones, not counting those that it stopped. An empty list raises a `ValueError` and stops nothing.'),
      'def sync(db, rows):\n    for row in rows:\n        db.execute("INSERT OR REPLACE INTO products (sku, price, stock) VALUES (:sku, :price, :stock)", row)\n    return len(rows)\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, sku TEXT NOT NULL UNIQUE, price INTEGER, stock INTEGER, active INTEGER NOT NULL DEFAULT 1, note TEXT)")\nr = lambda sku, price, stock: {"sku": sku, "price": price, "stock": stock}\nassert sync(db, [r("PEN", 5, 10), r("BAG", 130, 2)]) == 2\nassert not db.in_transaction\nwith db: db.execute("UPDATE products SET note = \'keep\'")\nassert sync(db, [r("PEN", 5, 10), r("BAG", 130, 2)]) == 0\nassert sync(db, [r("PEN", 6, 10), r("CUP", 30, 1)]) == 2\nq = "SELECT id, sku, price, stock, active, note FROM products ORDER BY id"\nassert db.execute(q).fetchall() == [(1, "PEN", 6, 10, 1, "keep"), (2, "BAG", 130, 2, 0, "keep"), (3, "CUP", 30, 1, 1, None)], db.execute(q).fetchall()\ntry:\n    sync(db, [])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("an empty file must not stop everything")\nassert db.execute("SELECT SUM(active) FROM products").fetchone()[0] == 2\nassert sync(db, [r("BAG", 130, 2), r("PEN", 6, 10), r("CUP", 30, 1)]) == 1 and db.execute("SELECT SUM(active) FROM products").fetchone()[0] == 3' },
      [B('في `DO UPDATE` ضع `active = 1`، وأضف `OR active = 0` إلى شرط التغيير.', 'Put `active = 1` in the `DO UPDATE`, and add `OR active = 0` to the condition of a change.'), B('ثم `UPDATE ... SET active = 0 WHERE sku NOT IN (?, ?...)`.', 'Then `UPDATE ... SET active = 0 WHERE sku NOT IN (?, ?...)`.')],
      'def sync(db, rows):\n    if not rows:\n        raise ValueError("an empty file is a mistake, not a shop with no products")\n    with db:\n        changed = db.executemany("""\n            INSERT INTO products (sku, price, stock) VALUES (:sku, :price, :stock)\n            ON CONFLICT (sku) DO UPDATE SET price = excluded.price, stock = excluded.stock, active = 1\n            WHERE price IS NOT excluded.price OR stock IS NOT excluded.stock OR active = 0""", rows).rowcount\n        marks = ",".join("?" * len(rows))\n        db.execute(f"UPDATE products SET active = 0 WHERE active = 1 AND sku NOT IN ({marks})", [row["sku"] for row in rows])\n    return changed\n'),
    D(B('أصلح `migrate(db, steps)`: كل خطوة قائمة جمل. تشغل ما بعد `user_version` فقط، وكل خطوة مع رقمها في معاملة واحدة. وإذا فشلت خطوة يبقى ما قبلها ولا يبقى منها شيء، والخطأ يخرج. وتعيد عدد الخطوات التي شغلتها. وملف أحدث من البرنامج يرفع `RuntimeError`.', 'Repair `migrate(db, steps)`: each step is a list of statements. It runs only what comes after the `user_version`, and each step with its number in one transaction. If a step fails, those before it stay, nothing of it stays, and the error comes out. It returns how many steps it ran. A file newer than the program raises a `RuntimeError`.'),
      'def migrate(db, steps):\n    for statements in steps:\n        for sql in statements:\n            db.execute(sql)\n    db.execute(f"PRAGMA user_version = {len(steps)}")\n    return len(steps)\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\nversion = lambda: db.execute("PRAGMA user_version").fetchone()[0]\ncolumns = lambda: [c[1] for c in db.execute("PRAGMA table_info(t)")]\nsteps = [["CREATE TABLE t (a INTEGER)", "INSERT INTO t VALUES (1)"], ["ALTER TABLE t ADD COLUMN b TEXT"]]\nassert migrate(db, steps[:1]) == 1 and version() == 1\nassert migrate(db, steps) == 1 and version() == 2 and columns() == ["a", "b"]\nassert migrate(db, steps) == 0 and db.execute("SELECT COUNT(*) FROM t").fetchone()[0] == 1\nbad = steps + [["ALTER TABLE t ADD COLUMN c TEXT"], ["ALTER TABLE t ADD COLUMN d TEXT", "UPDATE t SET a = 9", "WRONG"]]\ntry:\n    migrate(db, bad)\nexcept sqlite3.OperationalError:\n    pass\nelse:\n    raise AssertionError("the error must come out")\nassert version() == 3 and columns() == ["a", "b", "c"], (version(), columns())\nassert db.execute("SELECT a FROM t").fetchone()[0] == 1 and not db.in_transaction\ntry:\n    migrate(db, steps)\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError("the file is newer")' },
      [B('`with db:` ثم `db.execute("BEGIN")` في داخلها.', 'A `with db:`, and then a `db.execute("BEGIN")` inside it.'), B('`steps[version:]`', '`steps[version:]`')],
      'def migrate(db, steps):\n    version = db.execute("PRAGMA user_version").fetchone()[0]\n    if version > len(steps):\n        raise RuntimeError("this file is from a newer version of the program")\n    for number, statements in enumerate(steps[version:], version + 1):\n        with db:\n            db.execute("BEGIN")\n            for sql in statements:\n                db.execute(sql)\n            db.execute(f"PRAGMA user_version = {number}")\n    return len(steps) - version\n')
  ],
  code: [
    C(B('جداول محل كاملة', 'The complete tables of a shop'), `import sqlite3

SCHEMA = """
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL CHECK (name <> ''),
  phone TEXT UNIQUE,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
) STRICT;
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  halalas INTEGER NOT NULL CHECK (halalas >= 0)
) STRICT;
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'paid', 'shipped', 'delivered', 'cancelled'))
) STRICT;
CREATE TABLE lines (
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  halalas INTEGER NOT NULL CHECK (halalas >= 0),
  PRIMARY KEY (order_id, product_id)
) STRICT;
CREATE INDEX orders_by_customer ON orders (customer_id, at);
CREATE INDEX orders_by_time ON orders (at);
CREATE INDEX lines_by_product ON lines (product_id);
"""
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript(SCHEMA)
print([name for (name,) in db.execute("SELECT name FROM sqlite_master WHERE sql IS NOT NULL ORDER BY type DESC, name")])`),
    C(B('هل كل المفاتيح الأجنبية مفهرسة؟', 'Does every foreign key have an index?'), `import sqlite3

def missing_indexes(db):
    """Foreign keys whose column is not the first one of any index: joins and deletes go over the whole table."""
    missing = []
    tables = [name for (name,) in db.execute("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")]
    for table in tables:
        first = {db.execute(f'PRAGMA index_info("{index[1]}")').fetchone()[2] for index in db.execute(f'PRAGMA index_list("{table}")').fetchall()}
        first |= {column[1] for column in db.execute(f'PRAGMA table_info("{table}")') if column[5] == 1}
        missing += [f"{table}.{key[3]}" for key in db.execute(f'PRAGMA foreign_key_list("{table}")') if key[3] not in first]
    return sorted(missing)

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id));
CREATE TABLE lines (order_id INTEGER REFERENCES orders(id), product_id INTEGER, PRIMARY KEY (order_id, product_id));
""")
print(missing_indexes(db))
db.execute("CREATE INDEX orders_by_customer ON orders (customer_id)")
print(missing_indexes(db))`)
  ],
  words: [
    W('primary key', 'رقم أو قيمة تميز كل صف، ولا تتكرر', 'a number or value that marks each row and never repeats', 'The primary key is `id`.'),
    W('foreign key', 'عمود يشير إلى صف في جدول آخر', 'a column that points to a row in another table', 'The foreign key `customer_id` points to the customer.'),
    W('table constraint', 'قاعدة ترفض بها القاعدة ما لا يصح', 'a rule by which the database refuses what is not right', 'A table constraint stops a quantity of zero.'),
    W('database index', 'فهرس يصل بالقاعدة إلى الصفوف مباشرة', 'a list that takes the database straight to the rows', 'Add a database index on `customer_id`.'),
    W('upsert', 'أضف الصف، أو حدّثه إن كان موجوداً', 'add the row, or update it if it is there', 'An upsert can run every night.'),
    W('migration', 'خطوة مرقمة تغير شكل القاعدة', 'a numbered step that changes the shape of the database', 'The new column came in migration 2.')
  ],
  read: [
    R('SQLite: Foreign Key Support', 'https://www.sqlite.org/foreignkeys.html', 'الأجزاء 1 إلى 3: ما هي، وتشغيلها، والفهرس الذي تحتاج إليه.', 'Parts 1 to 3: what they are, turning them on, and the index that they need.'),
    R('Use The Index, Luke', 'https://use-the-index-luke.com/', 'كتاب مجاني على الموقع. ابدأ بـ Anatomy of an Index.', 'A free book on the site. Start with Anatomy of an Index.')
  ],
  challenge: B('خذ ملف Excel حقيقياً من عملك (بعد حذف الأسماء)، وصمم له الجداول، ثم اكتب `split` تنقله إليها. كم معلومة كانت تتكرر؟ وكم صفاً رفضته القواعد؟ كل صف مرفوض خطأ كان في ملفك ولم تعرف به.',
    'Take a real Excel file of your work (after you delete the names), design its tables, and write a `split` that moves it into them. How many facts were repeated? How many rows did the rules refuse? Each refused row is a mistake that was in your file, and you did not know.'),
  quiz: [
    Q(B('لماذا السعر في `lines` مع أنه في `products`؟', 'Why is the price in `lines` although it is in `products`?'), [B('هو سعر يوم البيع، ولا يتغير بعده', 'It is the price of that day'), B('ليكون الجمع أسرع بلا ربط الجداول', 'So that adding is faster with no join'), B('لأن SQLite لا تربط أكثر من جدولين', 'As SQLite joins at most two tables'), B('نسخة احتياطية إذا حُذف المنتج', 'As a backup if the product is deleted')], B('معلومتان مختلفتان لهما الاسم نفسه: السعر الآن، والسعر حين بيع.', 'They are two different facts with the same name: the price now, and the price when it was sold.')),
    Q(B('طالب في مواد كثيرة، ومادة فيها طلاب كثيرون. كيف تربط؟', 'A student is in many courses, and a course has many students. How do you tie them?'), [B('جدول في الوسط فيه المفتاحان', 'A table in the middle with both keys'), B('عمود `courses` فيه الأرقام بفواصل', 'A `courses` column with ids and commas'), B('أعمدة `course1` إلى `course9`', 'Columns `course1` to `course9`'), B('جدول لكل طالب باسمه', 'A table for each student')], B('ومفتاحه العمودان معاً، فلا يتكرر الطالب في المادة. وفيه مكان للدرجة.', 'Its key is the two columns together, so no student is twice in a course. It has room for the mark too.')),
    Q(B('كتبت `REFERENCES customers(id)`، ودخل طلب لعميل غير موجود في SQLite. ما السبب؟', 'You wrote `REFERENCES customers(id)`, and SQLite took an order for a customer who does not exist. Why?'), [B('لم تشغل `PRAGMA foreign_keys`', '`PRAGMA foreign_keys` is off'), B('SQLite لا تعرف المفاتيح الأجنبية', 'SQLite does not know foreign keys'), B('نسيت الفهرس على العمود', 'You forgot the index on the column'), B('الجدولان في الملف نفسه', 'The two tables are in one file')], B('وهي لكل اتصال، لا للملف. مكانها دالة `connect`.', 'It is for each connection, and not for the file. Its place is your `connect` function.')),
    Q(B('`EXPLAIN QUERY PLAN` تقول `SCAN orders`. ما معناها؟', '`EXPLAIN QUERY PLAN` says `SCAN orders`. What does it mean?'), [B('تمر على كل صفوف الجدول', 'It goes over all of the rows'), B('تستعمل الفهرس على الجدول', 'It uses the index of the table'), B('الجدول فيه خطأ يجب إصلاحه', 'The table has a fault to repair'), B('السؤال لن يعيد أي صف', 'The question will return no row')], B('لا بأس بها في جدول صغير. وفي جدول كبير ابحث عن فهرس على عمود الشرط.', 'That is fine for a small table. For a large one, look for an index on the column of the condition.')),
    Q(B('فهرس على `(customer_id, day)`. أي سؤال لا ينفعه؟', 'There is an index on `(customer_id, day)`. Which question does it not help?'), [B('`WHERE day = ?`', '`WHERE day = ?`'), B('`WHERE customer_id = ?`', '`WHERE customer_id = ?`'), B('`WHERE customer_id = ? AND day = ?`', '`WHERE customer_id = ? AND day = ?`'), B('`WHERE customer_id = ? ORDER BY day`', '`WHERE customer_id = ? ORDER BY day`')], B('كدليل هاتف مرتب باللقب: لا ينفع إذا عرفت الاسم الأول فقط.', 'It is like a phone book sorted by family name: no help if you know only the first name.')),
    Q(B('لماذا تتجنب `INSERT OR REPLACE`؟', 'Why keep away from `INSERT OR REPLACE`?'), [B('تحذف الصف القديم أولاً', 'It deletes the old row first'), B('لا تعمل إلا مع جدول فارغ', 'It works only with an empty table'), B('تترك الصف القديم كما هو', 'It leaves the old row as it is'), B('أبطأ من سؤالين منفصلين', 'It is slower than two questions')], B('فيتغير `id`، وتضيع الأعمدة التي لم تكتبها. استعمل `ON CONFLICT ... DO UPDATE`.', 'So the `id` changes, and the columns that you did not write are lost. Use `ON CONFLICT ... DO UPDATE`.')),
    T(B('في `DO UPDATE SET price = ___.price`، ما اسم الصف الذي حاولت إضافته؟', 'In `DO UPDATE SET price = ___.price`, what is the name of the row that you tried to add?'), ['excluded', 'EXCLUDED'], B('هو الصف الذي استُبعد لأن مفتاحه موجود من قبل.', 'It is the row that was left out because its key is already there.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (k TEXT UNIQUE, n INTEGER)")\nfor n in (1, 5, 3):\n    db.execute("INSERT INTO t VALUES (\'a\', ?) ON CONFLICT (k) DO UPDATE SET n = n + excluded.n", (n,))\nprint(db.execute("SELECT n FROM t").fetchone()[0])\n```', 'What does this code print?\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (k TEXT UNIQUE, n INTEGER)")\nfor n in (1, 5, 3):\n    db.execute("INSERT INTO t VALUES (\'a\', ?) ON CONFLICT (k) DO UPDATE SET n = n + excluded.n", (n,))\nprint(db.execute("SELECT n FROM t").fetchone()[0])\n```'), ['9'], B('`n` هي القديمة و`excluded.n` هي القادمة. عداد في جملة واحدة.', '`n` is the old one and `excluded.n` is the one that came. It is a counter in one statement.'), {}, 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (k TEXT UNIQUE, n INTEGER)")\nfor n in (1, 5, 3):\n    db.execute("INSERT INTO t VALUES (\'a\', ?) ON CONFLICT (k) DO UPDATE SET n = n + excluded.n", (n,))\nprint(db.execute("SELECT n FROM t").fetchone()[0])'),
    O(B('رتّب إضافة عمود إلى قاعدة يستعملها الناس.', 'Put in order the adding of a column to a database that people use.'), [B('كتابة خطوة جديدة في آخر القائمة', 'Write a new step at the end of the list'), B('تجربتها على نسخة من بيانات حقيقية', 'Try it on a copy of real data'), B('نسخة احتياطية من قاعدتهم', 'Take a backup of their database'), B('تشغيل الخطوة مع رقمها في معاملة', 'Run the step and its number in a transaction'), B('التأكد من الرقم وعدد الصفوف', 'Check the number and the count of rows')], B('ولا تُعدل خطوة قديمة أبداً: من شغلها لن يشغلها ثانية.', 'An old step is never changed: those who ran it will not run it again.'))
  ]
};
