// JavaScript week 33 — databases from Node: SQL and Postgres.
// node:sqlite (built into Node 22.5+/24) runs the SQL examples; Postgres code is shown.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const S = { lang: 'js' };
const T = { lang: 'text' };
const N = (files, more) => Object.assign(files ? { node: 1, files } : { node: 1 }, more || {});
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => Array.isArray(x) ? B(x[0], x[1]) : x), a, why });
const SETUP = 'import { DatabaseSync } from "node:sqlite";\nconst db = new DatabaseSync(":memory:");\nconst rows = r => r.map(x => ({ ...x }));\n';
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('قواعد البيانات من Node: SQL وPostgres', 'Databases from Node: SQL and Postgres'),
  goal: B('تخزّن بيانات أتمتتك في قاعدة حقيقية بدلاً من ملفات JSON: SQL من الأساسيات إلى الـ joins والتجميع، الاستعلامات الآمنة، القيود والـ transactions والـ upsert، Postgres من Node بـ pool، والـ migrations والـ ORM — بأمثلة SQLite تعمل فعلاً.',
          'Store your automation data in a real database instead of JSON files: SQL from the basics to joins and aggregation, safe queries, constraints, transactions and upserts, Postgres from Node with a pool, and migrations and ORMs — with SQLite examples that really run.'),
  days: [
    { title: B('SQL من Node', 'SQL from Node'),
      goal: B('تنشئ جداول وتكتب وتقرأ بأمان.', 'Create tables, write and read safely.'),
      learn: [
        L(B('أول جدول', 'The first table'),
          B('**database** علائقية = **table** بأعمدة لها أنواع، ولكل صف **primary key**. **sql** هي لغة التعامل معها. في Node 24 **sqlite** مدمج (`node:sqlite`) — قاعدة في ملف واحد أو في الذاكرة، ممتازة للتعلم والأدوات الصغيرة. ونفس SQL تقريباً يعمل على Postgres.', 'A relational **database** = each **table** has typed columns, and every row has a **primary key**. **sql** is the language for working with it. Node 24 has **sqlite** built in (`node:sqlite`) — a database in one file or in memory, great for learning and small tools. And nearly the same SQL works on Postgres.'),
          SETUP + 'db.exec(`\n  CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    phone TEXT,\n    city TEXT\n  );\n`);\nconst insert = db.prepare("INSERT INTO customers (name, phone, city) VALUES (?, ?, ?)");\nfor (const c of [["Sara", "+201001234567", "Cairo"], ["Omar", "+201112223334", "Giza"], ["Mona", null, "Cairo"]]) insert.run(...c);\nconsole.log(rows(db.prepare("SELECT id, name, city FROM customers WHERE city = ? ORDER BY name").all("Cairo")));\nconsole.log("count:", db.prepare("SELECT COUNT(*) AS n FROM customers").get().n);', N()),
        L(B('SELECT', 'SELECT'),
          B('**select** يقرأ: الأعمدة، `FROM` الجدول، `WHERE` الشرط، `ORDER BY` الترتيب، `LIMIT/OFFSET` الصفحات. تنفّذ القاعدة الفلترة والترتيب أسرع بكثير من JS — أحضر ما تحتاجه فقط بدلاً من الجدول كله.', '**select** reads: the columns, `FROM` the table, `WHERE` the condition, `ORDER BY` the order, `LIMIT/OFFSET` the pages. The database filters and sorts far faster than JS — fetch only what you need, not the whole table.'),
          SETUP + 'db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, total REAL, status TEXT, created TEXT)");\nconst ins = db.prepare("INSERT INTO orders (customer, total, status, created) VALUES (?, ?, ?, ?)");\n[["Sara", 250, "paid", "2026-10-01"], ["Omar", 90.5, "new", "2026-10-02"], ["Mona", 1200, "paid", "2026-10-02"], ["Sara", 45, "shipped", "2026-10-03"], ["Ali", 610, "paid", "2026-10-03"]].forEach(o => ins.run(...o));\nconsole.log(rows(db.prepare(`\n  SELECT id, customer, total FROM orders\n  WHERE status = ? AND total >= ?\n  ORDER BY total DESC\n  LIMIT 2`).all("paid", 200)));\nconsole.log(rows(db.prepare("SELECT customer, total FROM orders WHERE customer LIKE ? ORDER BY created").all("S%")));', N()),
        L(B('الاستعلامات الآمنة', 'Safe queries'),
          B('**sql injection**: إذا بنيت الاستعلام بدمج النصوص (`"... WHERE name = \'" + input + "\'"`)، يستطيع أحدهم أن يكتب `\' OR \'1\'=\'1` ويرى كل البيانات — أو يحذفها. الحل الوحيد: **parameterized query** (`?` أو `$1`) — تُرسل القيمة وحدها ويستحيل تفسيرها كـ SQL. يريك المثال الفرق:', '**sql injection**: if you build a query by joining strings (`"... WHERE name = \'" + input + "\'"`), someone types `\' OR \'1\'=\'1` and sees all the data — or deletes it. The only fix: a **parameterized query** (`?` or `$1`) — the value is sent separately and can never be read as SQL. The example shows the difference:'),
          SETUP + 'db.exec("CREATE TABLE users (name TEXT, secret TEXT)");\ndb.exec("INSERT INTO users VALUES (\'sara\', \'s-111\'), (\'omar\', \'o-222\')");\nconst input = "nobody\' OR \'1\'=\'1";\nconst unsafe = db.prepare("SELECT name, secret FROM users WHERE name = \'" + input + "\'").all();\nconsole.log("✗ string-built query leaked", unsafe.length, "rows");\nconst safe = db.prepare("SELECT name, secret FROM users WHERE name = ?").all(input);\nconsole.log("✓ parameterized query returned", safe.length, "rows");', N())
      ],
      practice: [
        B('أنشئ جدول products واملأه بـ 10 صفوف.', 'Create a products table and fill it with 10 rows.'),
        B('اكتب 5 استعلامات SELECT بشروط مختلفة.', 'Write 5 SELECT queries with different conditions.'),
        B('شغّل مثال الحقن وافهم لماذا حدث.', 'Run the injection example and understand why it happened.'),
        B('احفظ القاعدة في ملف orders.db بدلاً من الذاكرة.', 'Save the database to orders.db instead of memory.')
      ],
      words: [
        W('sql', 'لغة التعامل مع قواعد البيانات', 'the language for working with databases', 'Write the report in SQL.'),
        W('table', 'جدول صفوف وأعمدة في القاعدة', 'a table of rows and columns in a database', 'The orders table has 5 columns.'),
        W('primary key', 'معرّف فريد لكل صف', 'a unique identifier for each row', 'id is the primary key.'),
        W('sqlite', 'قاعدة بيانات في ملف واحد', 'a database in a single file', 'node:sqlite needs no server.'),
        W('select', 'أمر قراءة البيانات', 'the command for reading data', 'SELECT only the columns you need.'),
        W('sql injection', 'حقن أوامر SQL عبر مدخلات', 'injecting SQL commands through input', 'String-built queries invite SQL injection.'),
        W('parameterized query', 'استعلام بقيم منفصلة ? أو $1', 'a query with separate values, ? or $1', 'Always use a parameterized query.')
      ],
      read: [{ lib: 'SQLBolt', what: B('حُلّ الدروس 1–6.', 'Do lessons 1–6.') }, { t: 'Node.js: SQLite', url: 'https://nodejs.org/api/sqlite.html', what: B('اقرأ DatabaseSync وStatementSync.', 'Read DatabaseSync and StatementSync.') }, { t: B('وحدة مشتركة: SQL', 'Shared module: SQL'), url: 'modules.html#sql', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('حوّل state.json وملفات الطلبات في مشروع الشهر الرابع إلى قاعدة SQLite: جداول orders وcustomers، إدخال بـ prepared statements، واستعلامات التقارير كلها SQL.', 'Move the month 4 project’s state.json and order files into an SQLite database: orders and customers tables, inserts with prepared statements, and every report query in SQL.'),
      quiz: [
        Q(B('أمان مدخلات المستخدم في SQL:', 'Safe user input in SQL:'), [['parameterized query', 'a parameterized query'], ['replace للعلامات', 'replacing quotes'], ['base64', 'base64']], 0, B('الوحيد.', 'The only way.')),
        Q(B('أحضر أعلى 10 طلبات:', 'Get the top 10 orders:'), ['ORDER BY total DESC LIMIT 10', 'WHERE TOP 10', 'GROUP BY 10'], 0, B('ترتيب وحد.', 'Order and limit.')),
        Q(B('primary key:', 'A primary key:'), [['فريد لكل صف', 'unique per row'], ['يمكن أن يتكرر', 'may repeat'], ['اختياري دائماً', 'always optional']], 0, B('هوية.', 'Identity.'))
      ] },

    { title: B('الربط والتجميع والفهارس', 'Joins, aggregation and indexes'),
      goal: B('تجيب عن أسئلة العمل بسطر SQL.', 'Answer business questions with one SQL statement.'),
      learn: [
        L(B('JOIN', 'JOIN'),
          B('تُقسَّم البيانات على جداول (عملاء، طلبات) حتى لا تتكرر، و**foreign key** (`orders.customer_id`) يربطها. `JOIN` يجمعها وقت القراءة. `LEFT JOIN` يحضر كل العملاء حتى من ليس لهم طلبات (بـ NULL).', 'Data is split across tables (customers, orders) to avoid duplication, and a **foreign key** (`orders.customer_id`) links them. `JOIN` combines them when reading. `LEFT JOIN` returns every customer, even those without orders (with NULL).'),
          SETUP + 'db.exec(`\n  CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\n  CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), total REAL, status TEXT);\n  INSERT INTO customers VALUES (1, \'Sara\', \'Cairo\'), (2, \'Omar\', \'Giza\'), (3, \'Mona\', \'Cairo\');\n  INSERT INTO orders (customer_id, total, status) VALUES (1, 250, \'paid\'), (1, 45, \'shipped\'), (2, 90.5, \'new\');\n`);\nconsole.log(rows(db.prepare(`\n  SELECT o.id, c.name, c.city, o.total FROM orders o\n  JOIN customers c ON c.id = o.customer_id\n  ORDER BY o.id`).all()));\nconsole.log(rows(db.prepare(`\n  SELECT c.name, COUNT(o.id) AS orders FROM customers c\n  LEFT JOIN orders o ON o.customer_id = c.id\n  GROUP BY c.id ORDER BY c.name`).all()));', N()),
        L(B('التجميع', 'Aggregation'),
          B('`GROUP BY` مع `COUNT` و`SUM` و`AVG` و`MIN/MAX` = تقرير كامل في استعلام: المبيعات حسب المدينة، أفضل 5 عملاء، الإيراد اليومي. و**having** يفلتر **بعد** التجميع (`HAVING SUM(total) > 1000`)، وWHERE قبله.', '`GROUP BY` with `COUNT`, `SUM`, `AVG` and `MIN/MAX` = a full report in one query: sales by city, the top 5 customers, daily revenue. And **having** filters **after** grouping (`HAVING SUM(total) > 1000`), WHERE before it.'),
          SETUP + 'db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, city TEXT, day TEXT, total REAL, status TEXT)");\nconst ins = db.prepare("INSERT INTO orders (city, day, total, status) VALUES (?, ?, ?, ?)");\nconst cities = ["Cairo", "Giza", "Alex"];\nfor (let i = 0; i < 30; i++) ins.run(cities[i % 3], `2026-10-0${1 + (i % 3)}`, 50 + ((i * 37) % 400), i % 5 === 0 ? "cancelled" : "paid");\nconsole.log(rows(db.prepare(`\n  SELECT city, COUNT(*) AS orders, ROUND(SUM(total), 2) AS revenue, ROUND(AVG(total), 1) AS avg\n  FROM orders\n  WHERE status = \'paid\'\n  GROUP BY city\n  HAVING SUM(total) > 2000\n  ORDER BY revenue DESC`).all()));', N()),
        L(B('الفهارس', 'Indexes'),
          B('**db index** على عمود تبحث به كثيراً (`customer_id`، `created`، `phone`) = مثل فهرس الكتاب: تذهب القاعدة إلى الصف مباشرة بدلاً من قراءة الجدول كله. `EXPLAIN QUERY PLAN` (أو `EXPLAIN ANALYZE` في Postgres) يخبرك هل استخدمت فهرساً أم «SCAN». الفهرس يسرّع القراءة ويبطّئ الكتابة قليلاً.', 'A **db index** on a column you search often (`customer_id`, `created`, `phone`) = like a book’s index: the database goes straight to the row instead of reading the whole table. `EXPLAIN QUERY PLAN` (or `EXPLAIN ANALYZE` in Postgres) tells you whether an index was used or a «SCAN». Indexes speed reads and slightly slow writes.'),
          SETUP + 'db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, phone TEXT, total REAL)");\nconst ins = db.prepare("INSERT INTO orders (phone, total) VALUES (?, ?)");\ndb.exec("BEGIN"); for (let i = 0; i < 100_000; i++) ins.run(`+2010${String(i).padStart(8, "0")}`, i % 500); db.exec("COMMIT");\nconst q = db.prepare("SELECT COUNT(*) AS n FROM orders WHERE phone = ?");\nconst plan = () => db.prepare("EXPLAIN QUERY PLAN SELECT * FROM orders WHERE phone = ?").all("x").map(r => r.detail).join(" ");\nlet t = performance.now(); for (let i = 0; i < 200; i++) q.get(`+2010${String(i * 400).padStart(8, "0")}`);\nconsole.log("no index:  ", plan(), "→", Math.round(performance.now() - t), "ms for 200 lookups");\ndb.exec("CREATE INDEX idx_orders_phone ON orders(phone)");\nt = performance.now(); for (let i = 0; i < 200; i++) q.get(`+2010${String(i * 400).padStart(8, "0")}`);\nconsole.log("with index:", plan(), "→", Math.round(performance.now() - t), "ms for 200 lookups");', N())
      ],
      practice: [
        B('اكتب JOIN بين الطلبات والعملاء والمنتجات.', 'Write a JOIN across orders, customers and products.'),
        B('اعمل تقرير إيراد يومي بـ GROUP BY.', 'Build a daily revenue report with GROUP BY.'),
        B('ابحث عن العملاء الذين إجماليهم > 1000 بـ HAVING.', 'Find customers whose total exceeds 1000 with HAVING.'),
        B('قارن EXPLAIN قبل وبعد فهرس.', 'Compare EXPLAIN before and after an index.')
      ],
      words: [
        W('foreign key', 'عمود يشير إلى صف في جدول آخر', 'a column pointing to a row in another table', 'customer_id is a foreign key.'),
        W('left join', 'ربط يرجع كل صفوف الجدول الأيسر', 'a join keeping every row of the left table', 'LEFT JOIN shows customers with no orders.'),
        W('having', 'فلترة بعد التجميع', 'filtering after grouping', 'HAVING SUM(total) > 1000.'),
        W('db index', 'فهرس يسرّع البحث في عمود', 'an index speeding up searches on a column', 'Add a db index on phone.'),
        W('explain', 'عرض خطة تنفيذ الاستعلام', 'showing how a query will run', 'EXPLAIN shows a full scan.'),
        W('aggregate function', 'دالة تجمع صفوفاً في قيمة', 'a function combining rows into one value', 'SUM is an aggregate function.')
      ],
      read: [{ lib: 'SQLBolt', what: B('حُلّ الدروس 6–12.', 'Do lessons 6–12.') }, { t: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/', what: B('اقرأ Anatomy of an Index.', 'Read Anatomy of an Index.') }],
      challenge: B('اكتب 6 تقارير SQL لمتجرك (إيراد يومي، حسب المدينة، أفضل 5 عملاء، منتجات لم تُبَع، عملاء بطلب واحد، متوسط السلة) وأضف الفهارس التي يقول EXPLAIN إنها مطلوبة.', 'Write 6 SQL reports for your shop (daily revenue, by city, top 5 customers, unsold products, one-order customers, average basket) and add the indexes EXPLAIN says they need.'),
      quiz: [
        Q(B('ظهور العملاء دون طلبات:', 'Customers without orders appear with:'), ['LEFT JOIN', 'JOIN', 'WHERE'], 0, B('NULL.', 'NULL.')),
        Q(B('فلتر على SUM:', 'A filter on SUM:'), ['HAVING', 'WHERE', 'ORDER BY'], 0, B('بعد التجميع.', 'After grouping.')),
        Q(B('بحث بطيء برقم الهاتف:', 'Slow lookups by phone:'), [['فهرس على phone', 'an index on phone'], ['جدول آخر', 'another table'], ['JS loop', 'a JS loop']], 0, B('index.', 'Index.'))
      ] },

    { title: B('القيود والـ transactions', 'Constraints and transactions'),
      goal: B('القاعدة نفسها تمنع البيانات الخاطئة وتحمي العمليات.', 'The database itself blocks bad data and protects operations.'),
      learn: [
        L(B('القيود', 'Constraints'),
          B('**constraint** = قاعدة تفرضها قاعدة البيانات مهما كان الكود: `NOT NULL`، **unique constraint** (رقم هاتف لا يتكرر)، **check constraint** (`total >= 0`)، وforeign key (طلب لعميل موجود). آخر خط دفاع — حتى لو كان في الكود bug، لا تدخل البيانات الخاطئة.', 'A **constraint** = a rule the database enforces whatever the code does: `NOT NULL`, a **unique constraint** (no repeated phone), a **check constraint** (`total >= 0`), and a foreign key (an order for an existing customer). The last line of defence — even with a bug in the code, bad data does not get in.'),
          SETUP + 'db.exec("PRAGMA foreign_keys = ON");\ndb.exec(`\n  CREATE TABLE customers (id INTEGER PRIMARY KEY, phone TEXT NOT NULL UNIQUE);\n  CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id), total REAL CHECK (total >= 0));\n  INSERT INTO customers (phone) VALUES (\'+201001234567\');\n`);\nconst tryIt = (label, sql) => { try { db.exec(sql); console.log("✓", label); } catch (e) { console.log("✗", label, "→", e.message); } };\ntryIt("duplicate phone", "INSERT INTO customers (phone) VALUES (\'+201001234567\')");\ntryIt("negative total", "INSERT INTO orders (customer_id, total) VALUES (1, -5)");\ntryIt("unknown customer", "INSERT INTO orders (customer_id, total) VALUES (99, 10)");\ntryIt("valid order", "INSERT INTO orders (customer_id, total) VALUES (1, 250)");', N()),
        L(B('transactions', 'Transactions'),
          B('**transaction**: مجموعة عمليات إما أن تتم كلها أو لا تتم أي واحدة. مثال: إنشاء طلب = إدخال الطلب + بنوده + إنقاص المخزون. إذا فشلت الثالثة (المخزون غير كافٍ)، يعيد **rollback** كل شيء — لا يوجد طلب نصف مسجّل.', 'A **transaction**: a group of operations that all happen or none do. Example: creating an order = insert the order + its lines + reduce stock. If the third fails (not enough stock), a **rollback** undoes everything — no half-recorded order.'),
          SETUP + 'db.exec(`\n  CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER CHECK (qty >= 0));\n  CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT);\n  CREATE TABLE lines (order_id INTEGER, sku TEXT, qty INTEGER);\n  INSERT INTO stock VALUES (\'A1\', 5), (\'B2\', 1);\n`);\nfunction placeOrder(customer, items) {\n  db.exec("BEGIN");\n  try {\n    const { lastInsertRowid: id } = db.prepare("INSERT INTO orders (customer) VALUES (?)").run(customer);\n    for (const { sku, qty } of items) {\n      db.prepare("INSERT INTO lines VALUES (?, ?, ?)").run(id, sku, qty);\n      db.prepare("UPDATE stock SET qty = qty - ? WHERE sku = ?").run(qty, sku);   // CHECK fails if stock < 0\n    }\n    db.exec("COMMIT");\n    return `order ${id} placed`;\n  } catch (e) {\n    db.exec("ROLLBACK");\n    return `rolled back: ${e.message}`;\n  }\n}\nconsole.log(placeOrder("Sara", [{ sku: "A1", qty: 2 }, { sku: "B2", qty: 1 }]));\nconsole.log(placeOrder("Omar", [{ sku: "A1", qty: 1 }, { sku: "B2", qty: 1 }]));\nconsole.log("orders:", db.prepare("SELECT COUNT(*) n FROM orders").get().n, "| stock:", rows(db.prepare("SELECT * FROM stock").all()));', N()),
        L(B('upsert', 'Upsert'),
          B('**upsert** = أضف إذا لم يكن موجوداً، وحدّث إذا كان موجوداً — في أمر واحد: `INSERT … ON CONFLICT (key) DO UPDATE`. هذا الحل المثالي للـ webhooks المتكررة (أسبوع 18): الحدث نفسه مرتين = صف واحد محدّث، لا صفان. idempotency على مستوى القاعدة.', 'An **upsert** = insert if missing, update if present — in one statement: `INSERT … ON CONFLICT (key) DO UPDATE`. The perfect fit for repeated webhooks (week 18): the same event twice = one updated row, not two. Idempotency at the database level.'),
          SETUP + 'db.exec("CREATE TABLE shop_orders (external_id TEXT PRIMARY KEY, status TEXT, total REAL, updated TEXT)");\nconst upsert = db.prepare(`\n  INSERT INTO shop_orders (external_id, status, total, updated) VALUES (?, ?, ?, ?)\n  ON CONFLICT (external_id) DO UPDATE SET status = excluded.status, total = excluded.total, updated = excluded.updated`);\nconst webhooks = [\n  ["SHOP-1042", "pending", 250, "10:00"],\n  ["SHOP-1042", "pending", 250, "10:00"],        // a duplicate delivery\n  ["SHOP-1043", "paid", 90.5, "10:02"],\n  ["SHOP-1042", "paid", 250, "10:05"],           // a later status change\n];\nfor (const w of webhooks) upsert.run(...w);\nconsole.log(rows(db.prepare("SELECT * FROM shop_orders ORDER BY external_id").all()));', N())
      ],
      practice: [
        B('أضف UNIQUE وCHECK لجداولك وجرّب بيانات خاطئة.', 'Add UNIQUE and CHECK to your tables and try bad data.'),
        B('أنشئ placeOrder بـ transaction.', 'Write placeOrder with a transaction.'),
        B('اجعل مستقبِل الـ webhook يستخدم upsert.', 'Make the webhook receiver use an upsert.'),
        B('فعّل foreign_keys وجرّب طلباً لعميل غير موجود.', 'Enable foreign_keys and try an order for a missing customer.')
      ],
      words: [
        W('constraint', 'قاعدة تفرضها قاعدة البيانات على البيانات', 'a rule the database enforces on data', 'A constraint rejected the negative total.'),
        W('unique constraint', 'منع تكرار قيمة في عمود', 'preventing repeated values in a column', 'Add a unique constraint on phone.'),
        W('check constraint', 'شرط على قيمة العمود', 'a condition on a column’s value', 'CHECK (total >= 0) is a check constraint.'),
        W('transaction', 'عمليات إما كلها أو لا واحدة', 'operations that all happen or none do', 'Wrap the order in a transaction.'),
        W('rollback', 'إلغاء كل عمليات الـ transaction', 'undoing every operation in a transaction', 'The stock error caused a rollback.'),
        W('upsert', 'أضف أو حدّث في أمر واحد', 'insert or update in one statement', 'An upsert absorbs duplicate webhooks.'),
        W('on conflict', 'جزء SQL يحدد التصرف عند التكرار', 'the SQL clause deciding what to do on a clash', 'ON CONFLICT DO UPDATE refreshes the row.')
      ],
      read: [{ t: 'SQLite: UPSERT', url: 'https://www.sqlite.org/lang_upsert.html', what: B('اقرأ الأمثلة.', 'Read the examples.') }, { lib: 'PostgreSQL Tutorial (official)', what: B('اقرأ Transactions وForeign Keys.', 'Read Transactions and Foreign Keys.') }],
      challenge: B('أنشئ «قلب المتجر» في SQLite: customers (رقم هاتف UNIQUE)، products (سعر CHECK)، stock، orders، lines بـ foreign keys؛ placeOrder بـ transaction؛ وupsert للطلبات القادمة من webhooks — واختبر كل قيد بـ node:test.', 'Build the «shop core» in SQLite: customers (UNIQUE phone), products (CHECK price), stock, orders and lines with foreign keys; placeOrder in a transaction; and an upsert for webhook orders — testing every constraint with node:test.'),
      quiz: [
        Q(B('آخر خط دفاع ضد البيانات الخاطئة:', 'The last line of defence against bad data:'), ['constraints', 'CSS', 'README'], 0, B('في القاعدة.', 'In the database.')),
        Q(B('فشلت الخطوة التالية في transaction:', 'Step three fails in a transaction:'), [['rollback لكل شيء', 'roll everything back'], ['تبقى الأوليان', 'the first two stay'], ['خطأ في القاعدة', 'a database crash']], 0, B('كله أو لا شيء.', 'All or nothing.')),
        Q(B('الـ webhook نفسه مرتين:', 'The same webhook twice:'), ['ON CONFLICT DO UPDATE', B('صفان', 'two rows'), 'DELETE'], 0, B('upsert.', 'Upsert.'))
      ] },

    { title: B('Postgres من Node', 'Postgres from Node'),
      goal: B('تعمل على قاعدة إنتاج حقيقية بأمان وكفاءة.', 'Work with a real production database safely and efficiently.'),
      learn: [
        L(B('node-postgres وpool', 'node-postgres and a pool'),
          B('للإنتاج: **postgres** (قاعدة خادم قوية، يستخدمها n8n نفسه). **node-postgres** (`pg`) بـ **connection pool**: اتصالات جاهزة يُعاد استخدامها بدلاً من فتح اتصال لكل طلب. والرابط في **database_url** من .env. والـ parameters بـ `$1, $2`.', 'For production: **postgres** (a powerful server database; n8n itself uses it). **node-postgres** (`pg`) with a **connection pool**: ready connections reused instead of opening one per request. The URL lives in **database_url** in .env. Parameters use `$1, $2`.'),
          'import pg from "pg";\nexport const pool = new pg.Pool({\n  connectionString: process.env.DATABASE_URL,      // postgres://user:pass@host:5432/shop\n  max: 10,                                          // up to 10 connections\n  idleTimeoutMillis: 30_000,\n  ssl: process.env.PGSSL === "off" ? false : { rejectUnauthorized: true },\n});\n\nexport async function ordersByStatus(status, limit = 50) {\n  const { rows } = await pool.query(\n    "SELECT id, customer_id, total, created_at FROM orders WHERE status = $1 ORDER BY created_at DESC LIMIT $2",\n    [status, limit],\n  );\n  return rows;\n}', S),
        L(B('transactions في Postgres', 'Transactions in Postgres'),
          B('تحتاج الـ transaction إلى **الاتصال نفسه** لكل الأوامر: `const client = await pool.connect()`، وBEGIN/COMMIT/ROLLBACK، و`client.release()` في finally — وإلا ينفد الـ pool. و**jsonb** في Postgres يخزّن JSON (جسم الـ webhook الأصلي مثلاً) وتستطيع الاستعلام داخله.', 'A transaction needs **the same connection** for every statement: `const client = await pool.connect()`, BEGIN/COMMIT/ROLLBACK, and `client.release()` in finally — or the pool runs dry. And **jsonb** in Postgres stores JSON (the original webhook body, say) that you can query inside.'),
          'export async function saveWebhook(event) {\n  const client = await pool.connect();\n  try {\n    await client.query("BEGIN");\n    await client.query(\n      `INSERT INTO webhook_events (event_id, type, payload) VALUES ($1, $2, $3)\n       ON CONFLICT (event_id) DO NOTHING`,\n      [event.id, event.type, event],                 // payload is a jsonb column\n    );\n    await client.query(\n      `INSERT INTO orders (external_id, status, total) VALUES ($1, $2, $3)\n       ON CONFLICT (external_id) DO UPDATE SET status = EXCLUDED.status, total = EXCLUDED.total`,\n      [event.data.id, event.data.status, event.data.total],\n    );\n    await client.query("COMMIT");\n  } catch (e) {\n    await client.query("ROLLBACK");\n    throw e;\n  } finally {\n    client.release();                                // always give it back\n  }\n}\n// later: SELECT payload->>\'type\', payload->\'data\'->>\'total\' FROM webhook_events WHERE payload @> \'{"type":"order.paid"}\';', S),
        L(B('أخطاء شائعة', 'Common mistakes'),
          B('**n+1 query**: loop ينفّذ استعلاماً لكل طلب ليحضر عميله = 1000 استعلام. الحل: JOIN واحد أو `WHERE id = ANY($1)`. وأيضاً: لا تنسَ `release()`، ولا تفتح pool جديداً في كل طلب، وضع timeout للاستعلامات، ولا تطبع DATABASE_URL في السجل (فيه كلمة السر).', 'The **n+1 query**: a loop querying once per order to fetch its customer = 1000 queries. The fix: one JOIN or `WHERE id = ANY($1)`. Also: never forget `release()`, never create a new pool per request, set query timeouts, and never log DATABASE_URL (it contains the password).'),
          SETUP + 'db.exec("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL)");\nconst ic = db.prepare("INSERT INTO customers (id, name) VALUES (?, ?)"), io = db.prepare("INSERT INTO orders (customer_id, total) VALUES (?, ?)");\nfor (let i = 1; i <= 300; i++) ic.run(i, "C" + i);\nfor (let i = 0; i < 3000; i++) io.run(1 + (i % 300), i % 100);\nlet queries = 0;\nconst q = (sql, ...p) => { queries++; return db.prepare(sql).all(...p); };\n\nconst orders = q("SELECT * FROM orders");\nfor (const o of orders) o.customer = q("SELECT name FROM customers WHERE id = ?", o.customer_id)[0].name;   // N+1\nconsole.log("loop:", queries, "queries");\n\nqueries = 0;\nconst joined = q("SELECT o.*, c.name AS customer FROM orders o JOIN customers c ON c.id = o.customer_id");\nconsole.log("join:", queries, "query,", joined.length, "rows — same result:", joined[5].customer === orders[5].customer);', N())
      ],
      practice: [
        B('أنشئ قاعدة Postgres مجانية (Neon أو Supabase) وجرّب الاتصال.', 'Create a free Postgres database (Neon or Supabase) and connect.'),
        B('اكتب ordersByStatus بـ pool وparameters.', 'Write ordersByStatus with a pool and parameters.'),
        B('أنشئ saveWebhook بـ transaction وrelease.', 'Write saveWebhook with a transaction and release.'),
        B('اكتشف N+1 في كود عندك وأصلحه بـ JOIN.', 'Find an N+1 in your code and fix it with a JOIN.')
      ],
      words: [
        W('postgres', 'قاعدة بيانات خادم قوية ومفتوحة المصدر', 'a powerful open-source server database', 'n8n stores its data in Postgres.'),
        W('node-postgres', 'مكتبة pg للاتصال بـ Postgres من Node', 'the pg library for Postgres from Node', 'node-postgres uses $1 parameters.'),
        W('connection pool', 'اتصالات جاهزة يُعاد استخدامها', 'ready connections that are reused', 'The connection pool holds 10 clients.'),
        W('database_url', 'رابط الاتصال بالقاعدة في متغير بيئة', 'the database connection string in an env var', 'Never log DATABASE_URL.'),
        W('jsonb', 'نوع Postgres لتخزين JSON والاستعلام فيه', 'a Postgres type storing queryable JSON', 'Keep the raw webhook in jsonb.'),
        W('n+1 query', 'استعلام لكل عنصر بدلاً من استعلام واحد', 'one query per item instead of one query', 'The N+1 query made the page slow.')
      ],
      read: [{ lib: 'node-postgres', what: B('اقرأ Pooling وTransactions.', 'Read Pooling and Transactions.') }, { t: 'PostgreSQL: JSON types', url: 'https://www.postgresql.org/docs/current/datatype-json.html', what: B('اقرأ jsonb Containment.', 'Read jsonb Containment.') }],
      challenge: B('انقل «بوابة الطلبات» من الذاكرة إلى Postgres: pool، جداول بقيود، webhook_events بـ jsonb وupsert، استعلامات دون N+1، timeout، وintegration tests على قاعدة اختبار (Docker postgres).', 'Move the «orders gateway» from memory to Postgres: a pool, constrained tables, webhook_events with jsonb and upserts, queries without N+1, timeouts, and integration tests against a test database (Docker postgres).'),
      quiz: [
        Q(B('parameters في pg:', 'Parameters in pg:'), ['$1, $2', '?, ?', ':name'], 0, B('Postgres.', 'Postgres.')),
        Q(B('pool.connect() من غير release:', 'pool.connect() without release:'), [['ينفد الـ pool ويتعلق', 'the pool runs dry and hangs'], ['عادي', 'fine'], ['أسرع', 'faster']], 0, B('finally.', 'finally.')),
        Q(B('1000 طلب ولكل واحد استعلام عن عميله:', '1000 orders, one query each for its customer:'), [['N+1 → JOIN', 'N+1 → use a JOIN'], ['كل شيء جيد', 'fine'], ['أسرع طريقة', 'the fastest way']], 0, B('استعلام واحد.', 'One query.'))
      ] },

    { title: B('الـ migrations والـ ORM', 'Migrations and ORMs'),
      goal: B('تغيّر شكل القاعدة بأمان وتعمل بأنواع.', 'Change the database shape safely and work with types.'),
      learn: [
        L(B('migrations', 'Migrations'),
          B('**migration** = ملف SQL مرقّم يغيّر شكل القاعدة (`003_add_phone_index.sql`). يُحفظ في Git ويُطبَّق بالترتيب على كل بيئة (جهازك، الاختبار، الإنتاج) — وهناك جدول يسجّل ما طُبِّق. لا أحد يعدّل الإنتاج بيده. هذا المثال runner صغير حقيقي:', 'A **migration** = a numbered SQL file changing the database shape (`003_add_phone_index.sql`). Kept in Git and applied in order to every environment (your machine, tests, production) — with a table recording what was applied. Nobody edits production by hand. This example is a small real runner:'),
          'import { DatabaseSync } from "node:sqlite";\nimport { readdirSync, readFileSync } from "node:fs";\nconst db = new DatabaseSync("shop.db");\ndb.exec("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TEXT)");\nfunction migrate() {\n  const done = new Set(db.prepare("SELECT name FROM schema_migrations").all().map(r => r.name));\n  for (const file of readdirSync("migrations").filter(f => f.endsWith(".sql")).sort()) {\n    if (done.has(file)) continue;\n    db.exec("BEGIN");\n    try {\n      db.exec(readFileSync(`migrations/${file}`, "utf8"));\n      db.prepare("INSERT INTO schema_migrations VALUES (?, ?)").run(file, new Date().toISOString());\n      db.exec("COMMIT");\n      console.log("applied", file);\n    } catch (e) { db.exec("ROLLBACK"); throw new Error(`${file}: ${e.message}`); }\n  }\n}\nmigrate();\nmigrate();                                           // second run: nothing to do\nconsole.log(db.prepare("PRAGMA table_info(customers)").all().map(c => c.name).join(", "));', N({
            'migrations/001_customers.sql': 'CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);\n',
            'migrations/002_orders.sql': 'CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), total REAL CHECK (total >= 0));\n',
            'migrations/003_customer_phone.sql': 'ALTER TABLE customers ADD COLUMN phone TEXT;\nCREATE UNIQUE INDEX idx_customers_phone ON customers(phone);\n'
          })),
        L(B('ORM وquery builder', 'ORMs and query builders'),
          B('**orm** أو **query builder** (Drizzle، Kysely، Prisma) يعطيك أنواع TypeScript من شكل القاعدة: `db.select().from(orders).where(eq(orders.status, "paid"))` — يكمل المحرر أسماء الأعمدة ويرفض tsc الخطأ. **drizzle** قريب من SQL وخفيف. لكن افهم SQL أولاً — الأداة ليست بديلاً عن الفهم.', 'An **orm** or **query builder** (Drizzle, Kysely, Prisma) gives you TypeScript types from the database shape: `db.select().from(orders).where(eq(orders.status, "paid"))` — the editor completes column names and tsc rejects mistakes. **drizzle** stays close to SQL and is light. But learn SQL first — the tool is no substitute for understanding.'),
          'import { pgTable, serial, text, numeric, timestamp } from "drizzle-orm/pg-core";\nimport { eq, desc } from "drizzle-orm";\n\nexport const orders = pgTable("orders", {\n  id: serial("id").primaryKey(),\n  externalId: text("external_id").notNull().unique(),\n  status: text("status", { enum: ["new", "paid", "shipped"] }).notNull(),\n  total: numeric("total", { precision: 10, scale: 2 }).notNull(),\n  createdAt: timestamp("created_at").defaultNow(),\n});\n\nconst paid = await db.select().from(orders).where(eq(orders.status, "paid")).orderBy(desc(orders.createdAt)).limit(20);\n// paid: { id: number; externalId: string; status: "new" | "paid" | "shipped"; … }[]', S),
        L(B('النسخ الاحتياطي والبيئات', 'Backups and environments'),
          B('**backup** يومي آلي (`pg_dump` أو خدمة الاستضافة)، و**جرّب الاسترجاع** — النسخة التي لم يجرّب أحد استرجاعها ليست نسخة. وقاعدة لكل بيئة (dev، test، prod) بـ DATABASE_URL مختلف، ولا تختبر على الإنتاج أبداً. وبيانات العملاء الحقيقية مكانها الإنتاج فقط.', 'A daily automatic **backup** (`pg_dump` or the host’s service), and **test the restore** — a backup nobody has restored is not a backup. One database per environment (dev, test, prod) with different DATABASE_URLs, and never test on production. Real customer data belongs in production only.'),
          '# nightly (cron or an n8n Execute Command)\npg_dump "$DATABASE_URL" --format=custom --file="backups/shop-$(date +%F).dump"\nfind backups -name "*.dump" -mtime +14 -delete\n\n# monthly restore drill into a scratch database\ncreatedb shop_restore_test\npg_restore --dbname=shop_restore_test backups/shop-2026-10-04.dump\npsql shop_restore_test -c "SELECT COUNT(*) FROM orders;"', T)
      ],
      practice: [
        B('أنشئ 3 migrations لمشروعك وشغّل الـ runner.', 'Write 3 migrations for your project and run the runner.'),
        B('أضف عموداً جديداً بـ migration لا بيدك.', 'Add a new column through a migration, not by hand.'),
        B('اكتب جدول Drizzle واستعلام بأنواع.', 'Write a Drizzle table and a typed query.'),
        B('أنشئ backup واسترجعه في قاعدة تجريبية.', 'Make a backup and restore it into a test database.')
      ],
      words: [
        W('migration', 'ملف مرقّم يغيّر شكل القاعدة', 'a numbered file changing the database shape', 'Add the column in a migration.'),
        W('orm', 'أداة تربط جداول القاعدة بكائنات الكود', 'a tool mapping tables to code objects', 'An ORM gives typed queries.'),
        W('query builder', 'أداة لبناء SQL بدوال وأنواع', 'a tool building SQL with functions and types', 'Kysely is a query builder.'),
        W('drizzle', 'ORM خفيف قريب من SQL لـ TypeScript', 'a light SQL-like ORM for TypeScript', 'Drizzle infers the row type.'),
        W('backup', 'نسخة احتياطية من البيانات', 'a safety copy of the data', 'Test restoring the backup.'),
        W('schema_migrations', 'جدول يسجّل الـ migrations المطبَّقة', 'a table recording applied migrations', 'schema_migrations lists 003.')
      ],
      read: [{ lib: 'Drizzle ORM', what: B('اقرأ Get started وMigrations.', 'Read Get started and Migrations.') }, { t: 'PostgreSQL: pg_dump', url: 'https://www.postgresql.org/docs/current/app-pgdump.html', what: B('اقرأ Examples.', 'Read Examples.') }],
      challenge: B('اجعل «بوابة الطلبات» تعمل بـ migrations (مجلد مرقّم + runner أو Drizzle Kit)، وDrizzle بأنواع في الاستعلامات، وbackup ليلي من n8n يحذف الأقدم من 14 يوماً، وتجربة استرجاع موثّقة في README.', 'Run the «orders gateway» on migrations (a numbered folder + a runner or Drizzle Kit), with typed Drizzle queries, a nightly backup from n8n deleting copies older than 14 days, and a documented restore drill in the README.'),
      quiz: [
        Q(B('عمود جديد في الإنتاج:', 'A new column in production:'), [['migration في Git', 'a migration in Git'], ['تعديل يدوي', 'a manual edit'], ['حذف الجدول', 'drop the table']], 0, B('كل البيئات.', 'Every environment.')),
        Q(B('runner شغّل migration مرتين:', 'A runner applying a migration twice:'), [['لا يحدث؛ schema_migrations', 'cannot happen; schema_migrations'], ['عادي', 'normal'], ['مطلوب', 'required']], 0, B('مرة واحدة فقط.', 'Once.')),
        Q(B('backup لم يجرّب أحد استرجاعه:', 'A backup nobody has restored:'), [['غير مضمون', 'is not trustworthy'], ['تكفي', 'is enough'], ['أفضل', 'is better']], 0, B('جرّب.', 'Test it.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('خدمة Node بقاعدة بيانات بمستوى إنتاج.', 'A Node service with a production-level database.'),
      review: [
        B('SQL: CREATE وINSERT وSELECT وWHERE وORDER وLIMIT.', 'SQL: CREATE, INSERT, SELECT, WHERE, ORDER and LIMIT.'),
        B('parameterized queries ضد الحقن، دائماً.', 'Parameterized queries against injection, always.'),
        B('JOIN وGROUP BY وHAVING والفهارس وEXPLAIN.', 'JOIN, GROUP BY, HAVING, indexes and EXPLAIN.'),
        B('القيود والـ transactions والـ upsert.', 'Constraints, transactions and upserts.'),
        B('Postgres بـ pool وjsonb، وN+1، والـ migrations، وDrizzle، والـ backups.', 'Postgres with a pool and jsonb, N+1, migrations, Drizzle and backups.')
      ],
      project: B('ابنِ «قاعدة عمليات المتجر»: Postgres (أو SQLite محلياً) بـ migrations (customers، products، stock، orders، lines، webhook_events jsonb)؛ قيود UNIQUE/CHECK/FK؛ placeOrder بـ transaction؛ webhook upsert؛ 6 تقارير SQL بفهارس متحقق منها بـ EXPLAIN؛ endpoints في بوابة الطلبات تستخدمها (دون N+1)؛ Drizzle بأنواع؛ integration tests على قاعدة اختبار؛ وbackup ليلي من n8n بتجربة استرجاع.', 'Build the «shop operations database»: Postgres (or SQLite locally) with migrations (customers, products, stock, orders, lines, jsonb webhook_events); UNIQUE/CHECK/FK constraints; placeOrder in a transaction; webhook upserts; 6 SQL reports with EXPLAIN-verified indexes; orders-gateway endpoints using them (no N+1); typed Drizzle; integration tests on a test database; and a nightly backup from n8n with a restore drill.'),
      test: [
        Q(B('primary key:', 'A primary key:'), [['معرّف فريد', 'a unique identifier'], ['عمود اختياري', 'an optional column'], ['فهرس نصي', 'a text index']], 0, B('هوية.', 'Identity.')),
        Q(B('"WHERE name = \'" + input + "\'":', '"WHERE name = \'" + input + "\'":'), ['SQL injection', B('آمن', 'safe'), B('أسرع', 'faster')], 0, B('parameters.', 'Parameters.')),
        Q(B('عملاء بطلباتهم:', 'Customers with their orders:'), ['JOIN', 'UNION', 'LIMIT'], 0, B('ربط.', 'Linking.')),
        Q(B('الإيراد حسب المدينة:', 'Revenue by city:'), ['GROUP BY city + SUM', 'ORDER BY city', 'DISTINCT city'], 0, B('تجميع.', 'Aggregation.')),
        Q(B('WHERE مقابل HAVING:', 'WHERE vs HAVING:'), [['قبل/بعد التجميع', 'before/after grouping'], ['نفس الشيء', 'the same'], ['HAVING قبل', 'HAVING first']], 0, B('ترتيب.', 'Order.')),
        Q(B('يقول EXPLAIN إنه SCAN على جدول كبير:', 'EXPLAIN shows a SCAN on a big table:'), [['فكّر في فهرس', 'consider an index'], ['كل شيء جيد', 'fine'], ['احذف الجدول', 'drop the table']], 0, B('بطء.', 'Slowness.')),
        Q(B('رقم هاتف لا يتكرر:', 'A phone that never repeats:'), ['UNIQUE', 'CHECK', 'DEFAULT'], 0, B('قيد.', 'A constraint.')),
        Q(B('طلب + بنود + مخزون:', 'Order + lines + stock:'), ['transaction', B('3 أوامر منفصلة', '3 separate statements'), 'VIEW'], 0, B('كله أو لا شيء.', 'All or nothing.')),
        Q(B('webhook متكرر:', 'A repeated webhook:'), ['upsert (ON CONFLICT)', 'INSERT', 'DELETE + INSERT'], 0, B('idempotent.', 'Idempotent.')),
        Q(B('اتصال لكل طلب في الخادم:', 'A connection per request on the server:'), [['لا؛ connection pool', 'no; a connection pool'], ['نعم', 'yes'], ['أحيانًا', 'sometimes']], 0, B('إعادة استخدام.', 'Reuse.')),
        Q(B('loop باستعلام لكل عنصر:', 'A loop with one query per item:'), ['N+1', 'JOIN', 'index'], 0, B('بطيء.', 'Slow.')),
        Q(B('تغيير شكل القاعدة:', 'Changing the database shape:'), [['migration مرقّمة', 'a numbered migration'], ['تعديل يدوي', 'a manual edit'], ['ملف Excel', 'an Excel file']], 0, B('Git.', 'Git.'))
      ] }
  ]
};
