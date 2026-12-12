const B = (ar, en) => ({ ar, en });
const P = (code) => B('ماذا يطبع هذا الكود؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: [
      B('يصبح الاستعلام أسرع', 'a faster query'),
      B('خطأ نوع لأن القيمة نص', 'a type error, since the value is text'),
      B('لا مشكلة إذا كان المدخل قصيراً', 'no risk if the input is short')
    ],
    d1q1: ['{}', '$var', '?'],
    d1q2: [
      B('مساحة القرص', 'disk space'),
      B('وقت تنفيذ الاستعلام الثقيل', 'the run time of heavy queries'),
      B('كتابة الـ SQL', 'writing the SQL')
    ],
    d2q0: ['float', 'text', 'real'],
    d2q1: [
      B('يحسب الإجمالي وحده', 'computes the total by itself'),
      B('يحوّل السالب إلى صفر', 'turns a negative into zero'),
      B('ينشئ index على total', 'creates an index on total')
    ],
    d2q2: [
      B('داخل jsonb', 'inside a jsonb field'),
      B('في ملف JSON منفصل', 'in a separate JSON file'),
      B('في عمود text فيه كل البيانات', 'in one text column holding everything')
    ],
    d3q0: [
      B('أسماء أعمدة كـ strings فقط', 'column names as strings only'),
      B('ملفات XML للـ mapping', 'XML mapping files'),
      B('dataclass دون أعمدة', 'dataclasses with no columns')
    ],
    d3q1: [
      B('مشكلة deadlock', 'a deadlock'),
      B('سلوك طبيعي ومثالي', 'normal and ideal behaviour'),
      B('مشكلة connection pool ممتلئ', 'a full connection pool')
    ],
    d3q2: [
      B('لا يوجد commit إطلاقاً', 'never commits'),
      B('commit بعد كل add', 'commits after every add'),
      B('rollback دائماً في النهاية', 'always rolls back at the end')
    ],
    d4q0: [
      B('نسخة من البيانات', 'a copy of the data'),
      B('الـ passwords الخاصة بالقاعدة', 'the database passwords'),
      B('upgrade فقط دون رجوع', 'only upgrade, with no way back')
    ],
    d4q1: [
      B('يكتب rename صحيحاً دائماً', 'always writes a correct rename'),
      B('لا يرى التغيير إطلاقاً', 'does not detect the change at all'),
      B('يتوقف ويسألك ما المقصود', 'stops and asks what you meant')
    ],
    d4q2: [
      B('NOT NULL مباشرة في migration واحدة', 'NOT NULL at once in one migration'),
      B('تنشئ جدولاً جديداً وتحذف القديم', 'create a new table and drop the old one'),
      B('NOT NULL أولاً ثم backfill', 'NOT NULL first, then backfill')
    ],
    d5q0: [
      B('هذا أفضل وضع', 'the ideal plan'),
      B('معناه أن الاستعلام خاطئ', 'the query has a syntax error'),
      B('يحتاج connection pool أكبر', 'a bigger connection pool is needed')
    ],
    d5q1: [
      B('قراءة أبطأ', 'slower reads'),
      B('لا يوجد أي عيب', 'it has no downside'),
      B('يمنع القيم المتكررة دائماً', 'it always forbids duplicates')
    ],
    d5q2: [
      B('INSERT لكل صف ومعه commit', 'one INSERT per row, each committed'),
      B('ORM add واحداً واحداً', 'ORM add, one object at a time'),
      B('UPDATE لكل صف', 'one UPDATE per row')
    ],
    t0: ['f-strings', B('جمع النصوص بـ +', 'string concatenation'), '.format()'],
    t1: [
      B('اتصالاً جديداً دائماً', 'a brand new connection every time'),
      B('cursor دون اتصال', 'a cursor without a connection'),
      B('عدد الاتصالات المفتوحة', 'the number of open connections')
    ],
    t2: ['timestamp', 'text', 'float'],
    t3: [
      B('تعليق في الكود', 'a code comment'),
      B('فحص في الـ frontend', 'a check in the frontend'),
      B('ملف README', 'the README')
    ],
    t4: [
      B('انقطعت الشبكة', 'the network failed'),
      B('الجدول غير موجود', 'the table does not exist'),
      B('الـ SQL فيه خطأ كتابي', 'the SQL has a typo')
    ],
    t5: [
      B('عمود float دون نوع', 'an untyped float column'),
      B('عمود نصي', 'a text column'),
      B('index على رقم عشري', 'an index on a decimal')
    ],
    t6: ['echo=True', 'lazy="select"', 'session.commit()'],
    t7: [
      B('يحذف القاعدة كلها', 'deletes the whole database'),
      B('يُرجع إصدار Python أقدم', 'installs an older Python'),
      B('يأخذ backup من البيانات', 'takes a data backup')
    ],
    t8: [
      B('تشغّله مباشرة', 'run at once'),
      B('تحذفه وتكتب SQL', 'thrown away for raw SQL'),
      B('تشغّله على production أولاً', 'run on production first')
    ],
    t9: [
      B('حذف الصفوف القديمة من الجدول', 'deleting old rows from the table'),
      B('نسخ القاعدة كلها', 'copying the whole database'),
      B('إرجاع الـ migration', 'reverting the migration')
    ],
    t10: [
      B('استعلام أبطأ غالباً', 'a usually slower query'),
      B('خطأ في الاستعلام', 'an error in the query'),
      B('قُرئ الجدول كله', 'the whole table was read')
    ],
    t11: [
      B('نسخ ملف على السيرفر', 'a file copy on the server'),
      B('backup كامل للقاعدة', 'a full database backup'),
      B('نسخ جدول من قاعدة إلى قاعدة أخرى', 'copying a table to another database')
    ]
  },
  test: [
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE users (name TEXT)")\ndb.executemany("INSERT INTO users VALUES (?)", [("sara",), ("omar",)])\nevil = "x\' OR \'1\'=\'1"\na = db.execute(f"SELECT count(*) FROM users WHERE name = \'{evil}\'").fetchone()[0]\nb = db.execute("SELECT count(*) FROM users WHERE name = ?", (evil,)).fetchone()[0]\nprint(a, b)'),
      o: ['2 0', '0 0', '2 2', '0 2'], a: 0,
      why: B('في الـ f-string أصبح المدخل جزءاً من الأمر وجعل الشرط صحيحاً دائماً، لكن الـ placeholder يعامله كنص عادي.', 'In the f-string the input became part of the command and made the condition always true; the placeholder treats it as plain text.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ في sqlite3 لكي يطبع (\'sara\',)؟', "What goes in ____ in sqlite3 so it prints ('sara',)?", 'import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE users (name TEXT)")\ndb.execute("INSERT INTO users VALUES (\'sara\')")\nrow = db.execute("SELECT name FROM users WHERE name = ____", ("sara",)).fetchone()\nprint(row)'),
      o: ['%s', '?', '{}', "'?'"], a: 1,
      why: B('sqlite3 يستخدم ? كـ placeholder (أما psycopg فتستخدم %s)، دون علامات تنصيص حولها.', 'sqlite3 uses ? as its placeholder (psycopg uses %s), with no quotes around it.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE orders (total REAL CHECK (total >= 0))")\nrejected = 0\nfor total in [5, -1, 0]:\n    try:\n        db.execute("INSERT INTO orders VALUES (?)", (total,))\n    except sqlite3.IntegrityError:\n        rejected += 1\nprint(rejected, db.execute("SELECT count(*) FROM orders").fetchone()[0])'),
      o: ['2 1', '0 3', '1 2', '1 3'], a: 2,
      why: B('-1 فقط تكسر القيد؛ 0 مسموح لأن الشرط >= 0.', 'Only -1 breaks the constraint; 0 is allowed because the condition is >= 0.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (x INTEGER)")\ntry:\n    with db:\n        db.execute("INSERT INTO t VALUES (1)")\n        raise ValueError("stop")\nexcept ValueError:\n    pass\nprint(db.execute("SELECT count(*) FROM t").fetchone()[0])'),
      o: ['1', 'None', 'ValueError', '0'], a: 3,
      why: B('with db ينفّذ commit إذا نجح البلوك و rollback إذا حدث خطأ.', 'with db commits when the block succeeds and rolls back when it raises.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE c (phone TEXT UNIQUE)")\ndb.execute("INSERT INTO c VALUES (\'010\')")\ntry:\n    db.execute("INSERT INTO c VALUES (\'010\')")\nexcept sqlite3.Error as e:\n    print(type(e).__name__)'),
      o: ['IntegrityError', 'OperationalError', 'ProgrammingError', 'ValueError'], a: 0,
      why: B('كسر قيد مثل UNIQUE يرمي IntegrityError.', 'Breaking a constraint such as UNIQUE raises IntegrityError.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER)")\nsql = """INSERT INTO stock VALUES (?, ?)\nON CONFLICT(sku) DO UPDATE SET qty = qty + excluded.qty"""\ndb.execute(sql, ("tea", 5))\ndb.execute(sql, ("tea", 3))\nprint(db.execute("SELECT * FROM stock").fetchall())'),
      o: ["[('tea', 5)]", "[('tea', 8)]", "[('tea', 3)]", "[('tea', 5), ('tea', 3)]"], a: 1,
      why: B('الإدخال الثاني يتعارض على sku فيتحول إلى تحديث: 5 + 3 = 8.', 'The second insert conflicts on sku, so it becomes an update: 5 + 3 = 8.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE c (id INTEGER)")\ndb.executemany("INSERT INTO c VALUES (?)", [(1,), (2,), (3,)])\ndb.execute("ALTER TABLE c ADD COLUMN verified INTEGER")\ncount = "SELECT count(*) FROM c WHERE verified IS NULL"\nbefore = db.execute(count).fetchone()[0]\ndb.execute("UPDATE c SET verified = 0 WHERE id <= 2")\nprint(before, db.execute(count).fetchone()[0])'),
      o: ['0 0', '3 0', '3 1', '0 1'], a: 2,
      why: B('العمود الجديد nullable فتبقى الصفوف القديمة NULL حتى تنفّذ backfill لكل الدفعات.', 'The new nullable column is NULL in old rows until every batch is backfilled.')
    },
    {
      q: B('مع psycopg، أيّ سطر يبحث بالمدينة بأمان؟', 'With psycopg, which line searches by city safely?'),
      o: [
        'cur.execute(f"SELECT * FROM o WHERE city = \'{city}\'")',
        'cur.execute("SELECT * FROM o WHERE city = \'" + city + "\'")',
        'cur.execute("SELECT * FROM o WHERE city = %s" % city)',
        'cur.execute("SELECT * FROM o WHERE city = %s", (city,))'
      ], a: 3,
      why: B('يجب أن تُرسل القيمة منفصلة كـ tuple؛ عامل % العادي يلصقها في النص مثل الـ f-string.', 'The value must be sent separately as a tuple; the % operator pastes it into the text like an f-string.')
    },
    {
      q: B('شغّلت EXPLAIN ANALYZE DELETE FROM orders; على PostgreSQL دون transaction. ماذا يحدث؟', 'You run EXPLAIN ANALYZE DELETE FROM orders; on PostgreSQL outside a transaction. What happens?'),
      o: [
        B('تُحذف الصفوف فعلاً', 'the rows are really deleted'),
        B('يعرض الخطة فقط ولا يتغيّر شيء', 'it only shows the plan and changes nothing'),
        B('يرفض Postgres تنفيذ EXPLAIN على DELETE', 'Postgres refuses EXPLAIN on DELETE'),
        B('يحذف صفاً واحداً للتجربة', 'it deletes one row as a sample')
      ], a: 0,
      why: B('ANALYZE ينفّذ الأمر فعلاً. إذا أردت التجربة، ضعه بين BEGIN ثم ROLLBACK.', 'ANALYZE really executes the statement. To try it safely, wrap it in BEGIN and ROLLBACK.')
    },
    {
      q: B('استعلام متكرر: WHERE customer_id = ? AND created_at > ?. أيّ index هو الأنسب؟', 'A frequent query is WHERE customer_id = ? AND created_at > ?. Which index fits best?'),
      o: ['(created_at, total)', '(customer_id, created_at)', '(created_at, customer_id)', '(created_at)'], a: 1,
      why: B('index مركّب يبدأ بعمود المساواة وبعده عمود المدى.', 'A composite index that starts with the equality column and then the range column.')
    },
    {
      q: F('أكمل الأمر الذي يطبّق كل الـ migrations التي لم تُطبَّق بعدُ', 'Complete the command that applies every pending migration', '$ alembic ____'),
      o: ['revision --autogenerate', 'downgrade -1', 'upgrade head', 'history'], a: 2,
      why: B('upgrade head يسير بالترتيب حتى آخر migration.', 'upgrade head runs migrations in order up to the latest one.')
    },
    {
      q: B('Postgres لديه max_connections=100 وأنت تشغّل 4 processes من التطبيق، كل واحدة بـ pool. أيّ max_size أكثر أماناً؟', 'Postgres has max_connections=100 and you run 4 app processes, each with its own pool. Which max_size is safe?'),
      o: ['max_size=100', 'max_size=50', 'max_size=30', 'max_size=20'], a: 3,
      why: B('يُضرب الحد في عدد الـ processes: 4 × 20 = 80 ويبقى مكان للإدارة.', 'The limit is multiplied by the number of processes: 4 × 20 = 80, leaving room for admin access.')
    }
  ]
};
