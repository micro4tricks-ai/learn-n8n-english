// modules.html: what happens inside a database, and what it means for your queries
// (type «module», assets/js/modules.js). Every example runs on SQLite from Python.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'dbinside', order: 16, kind: 'ls', type: 'module',
  title: T('داخل قاعدة البيانات', 'Inside the database'),
  nav: T('داخل القاعدة', 'Inside the database'),
  desc: T('بعد أن تعلمت SQL: لماذا هذا الاستعلام بطيء؟ ولماذا لا يُستخدم الفهرس؟ وكيف تضيع عملية بيع عندما يشتري اثنان معاً؟ نفتح الغطاء وننظر، بأمثلة SQLite تعمل على جهازك، مع ما يختلف في PostgreSQL.',
    'After you have learned SQL: why is this query slow? Why is the index not used? How does a sale disappear when two people buy at once? We lift the lid and look, with SQLite examples that run on your PC, and a note wherever PostgreSQL differs.'),
  items: [
    C(['القاعدة تقرأ صفحات، لا صفوفاً', 'A database reads pages, not rows'],
      ['الجدول ملف مقطّع إلى **صفحات** متساوية (4 كيلوبايت في SQLite، و8 في PostgreSQL). لا يوجد «اقرأ صفاً واحداً»: تُقرأ الصفحة كلها. فالاستعلام السريع هو الذي يلمس صفحات قليلة.\n\nوينتج عن ذلك:\n\n- الصف العريض يعني صفحات أكثر. لا تضع نصوصاً طويلة وملفات في جدول تمر عليه كثيراً.\n- اطلب الأعمدة التي تحتاج إليها، لا `*`.\n- التشغيل الثاني أسرع لأن الصفحات بقيت في الذاكرة. لذلك قارن **عدد الصفوف أو الصفحات** لا الثواني وحدها.\n- الحذف لا يصغّر الملف: الصفحات تُترك لاستخدام لاحق. `VACUUM` في SQLite يعيد البناء، فاستخدمه في ساعة هادئة وعند الحاجة فقط.',
       'A table is a file cut into equal **pages** (4 KB in SQLite, 8 KB in PostgreSQL). There is no «read one row»: a whole page is read. So a fast query is one that touches few pages.\n\nWhat follows:\n\n- A wide row means more pages. Do not keep long texts and files in a table that you scan often.\n- Ask for the columns you need, not `*`.\n- The second run is faster because the pages stayed in memory. So compare **rows or pages**, not only seconds.\n- Deleting does not shrink the file: the pages are kept for later use. `VACUUM` in SQLite rebuilds it; use it in a quiet hour, and only when you need the space.'],
      [{ run: 'py', code: R`import os, sqlite3, tempfile
with tempfile.TemporaryDirectory() as box:
    db = sqlite3.connect(os.path.join(box, "shop.db"), isolation_level=None)
    def size(when):
        pages, free = (db.execute(f"PRAGMA {p}").fetchone()[0] for p in ("page_count", "freelist_count"))
        print(f"{when:14} {'big' if pages > 100 else 'small'} file, {'many' if free > 100 else 'no'} empty pages")

    db.execute("CREATE TABLE readings(id INTEGER PRIMARY KEY, note TEXT)")
    db.execute("BEGIN")
    db.executemany("INSERT INTO readings(note) VALUES (?)", [("x" * 100,)] * 10_000)
    db.execute("COMMIT")
    size("after insert:")
    db.execute("DELETE FROM readings WHERE id <= 9000"); size("after delete:")
    db.execute("VACUUM");                                size("after VACUUM:")
    db.close()`, out: 'after insert:  big file, no empty pages\nafter delete:  big file, many empty pages\nafter VACUUM:  small file, no empty pages' }]),
    C(['الفهرس نسخة ثانية مرتبة', 'An index is a second copy, in order'],
      ['الفهرس شجرة عريضة قصيرة (B-tree): كل صفحة تشير إلى مئات الصفحات، فثلاث خطوات تصل إلى صف واحد بين ملايين. وأسفلها مرتب، لذلك تخدم الشجرة نفسها: المساواة، والنطاق، و `ORDER BY`، وبداية النص. ولا تخدم البحث في **وسط** النص.\n\nوالثمن: كل إضافة أو تعديل يكتب في الفهرس أيضاً. ثمانية فهارس تعني تسع كتابات.\n\nاسأل القاعدة كيف ستنفذ، ولا تخمّن: `EXPLAIN QUERY PLAN` في SQLite. الكلمتان المهمتان: `SCAN` تعني مررت على الكل، و `SEARCH` تعني قفزت إلى المكان.',
       'An index is a wide, shallow tree (a B-tree): each page points to hundreds of pages, so three steps reach one row among millions. Its bottom level is in order, so the same tree serves equality, a range, `ORDER BY` and the beginning of a text. It does not serve a search in the **middle** of a text.\n\nThe price: every insert or update writes to the index too. Eight indexes mean nine writes.\n\nAsk the database how it will run the query; do not guess: `EXPLAIN QUERY PLAN` in SQLite. Two words matter: `SCAN` means it went through everything, `SEARCH` means it jumped to the place.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE readings(id INTEGER PRIMARY KEY, meter INTEGER, day INTEGER, litres INTEGER)")
db.executemany("INSERT INTO readings(meter, day, litres) VALUES (?, ?, ?)", [(m, d, m + d) for d in range(100) for m in range(100)])

def plan(where):
    return db.execute("EXPLAIN QUERY PLAN SELECT litres FROM readings WHERE " + where).fetchone()[3]

print("before:", plan("meter = 7"))
db.execute("CREATE INDEX by_meter ON readings(meter)")
print("after: ", plan("meter = 7"))`, out: 'before: SCAN readings\nafter:  SEARCH readings USING INDEX by_meter (meter=?)' }]),
    C(['ترتيب الأعمدة في الفهرس هو كل شيء', 'The order of columns in an index is everything'],
      ['فهرس على `(meter, day)` مثل دليل هاتف مرتب بالعائلة ثم بالاسم. يخدم «كل عائلة س»، و«عائلة س من حرف ص». ولا يخدم «كل من اسمه أحمد».\n\n**القاعدة:** الأعمدة التي تختبرها بـ `=` أولاً، ثم عمود **واحد** للنطاق أو الترتيب.\n\nوثلاث أفكار تكمل الصورة:\n\n- **الانتقائية:** الفهرس ينفع عندما يُبقي الشرط نسبة صغيرة. «الحالة = مغلق» على 95% من الجدول: المرور الكامل أصح.\n- **الجزئي:** للقيمة النادرة وحدها: `CREATE INDEX ... WHERE status = \'open\'`. صغير وسريع.\n- **المغطّي (covering):** إذا كان في الفهرس كل ما يطلبه الاستعلام فلا حاجة إلى الجدول. لاستعلام واحد ساخن، لا لكل شيء.',
       'An index on `(meter, day)` is like a phone book sorted by family name and then by first name. It serves «the whole family X» and «family X from letter Y on». It does not serve «everyone called Ahmed».\n\n**The rule:** columns tested with `=` first, then **one** column for a range or for sorting.\n\nThree ideas complete the picture:\n\n- **Selectivity:** an index helps when the condition keeps a small share. For «status = closed» on 95% of the table, going through it all is right.\n- **Partial:** for the rare value only: `CREATE INDEX ... WHERE status = \'open\'`. Small and fast.\n- **Covering:** if the index holds everything the query asks for, the table is not needed. For one hot query, not for everything.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE readings(id INTEGER PRIMARY KEY, meter INTEGER, day INTEGER, litres INTEGER)")
def plan(where):
    return db.execute("EXPLAIN QUERY PLAN SELECT litres FROM readings WHERE " + where).fetchone()[3].split("(")[0].strip()

db.execute("CREATE INDEX meter_day ON readings(meter, day)")
for where in ("meter = 7", "meter = 7 AND day > 90", "day > 90"):
    print(f"{where:24} {plan(where)}")

db.execute("DROP INDEX meter_day")
db.execute("CREATE INDEX meter_day_litres ON readings(meter, day, litres)")
print(f"{'with litres in it':24} {plan('meter = 7')}")`, out: 'meter = 7                SEARCH readings USING INDEX meter_day\nmeter = 7 AND day > 90   SEARCH readings USING INDEX meter_day\nday > 90                 SCAN readings\nwith litres in it        SEARCH readings USING COVERING INDEX meter_day_litres' }]),
    C(['شرط يُخفي الفهرس', 'A condition that hides the index'],
      ['الفهرس موجود ولا يُستخدم؟ انظر إلى الشرط:\n\n| مكتوب هكذا | المشكلة | اكتب |\n|---|---|---|\n| `substr(day, 1, 7) = \'2026-03\'` | دالة على العمود | `day >= \'2026-03-01\' AND day < \'2026-04-01\'` |\n| `name LIKE \'%علي%\'` | البداية مجهولة | فهرس نص كامل (FTS) |\n| `phone = 5012345` والعمود نص | نوع آخر | `phone = \'5012345\'` |\n| `lower(email) = ...` | دالة | فهرس على التعبير نفسه: `ON users(lower(email))` |\n\nلاحظ النطاق: **من بداية الشهر، وأقل من بداية التالي**. لا تكتب `<= \'2026-03-31\'`، فستضيع ساعات آخر يوم إذا كان في العمود وقت.',
       'The index is there and is not used? Look at the condition:\n\n| Written like this | The trouble | Write |\n|---|---|---|\n| `substr(day, 1, 7) = \'2026-03\'` | a function on the column | `day >= \'2026-03-01\' AND day < \'2026-04-01\'` |\n| `name LIKE \'%ali%\'` | the beginning is unknown | a full-text index (FTS) |\n| `phone = 5012345`, and the column is text | another type | `phone = \'5012345\'` |\n| `lower(email) = ...` | a function | an index on the expression itself: `ON users(lower(email))` |\n\nNotice the range: **from the start of the month, and before the start of the next**. Do not write `<= \'2026-03-31\'`: you lose the hours of the last day if the column holds a time.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""CREATE TABLE orders(id INTEGER PRIMARY KEY, day TEXT, email TEXT);
                    CREATE INDEX by_day ON orders(day);""")
def plan(where):
    return db.execute("EXPLAIN QUERY PLAN SELECT * FROM orders WHERE " + where).fetchone()[3].split(" ")[0]

print("function on the column:", plan("substr(day, 1, 7) = '2026-03'"))
print("a range:               ", plan("day >= '2026-03-01' AND day < '2026-04-01'"))
print("lower(email), no index:", plan("lower(email) = 'a@example.com'"))
db.execute("CREATE INDEX by_email ON orders(lower(email))")
print("index on lower(email): ", plan("lower(email) = 'a@example.com'"))`, out: 'function on the column: SCAN\na range:                SEARCH\nlower(email), no index: SCAN\nindex on lower(email):  SEARCH' }]),
    C(['طريقة للاستعلام البطيء', 'A method for a slow query'],
      ['1. رتّب بـ**المجموع**: عدد المرات × المدة. استعلام 20 ميلي ثانية يُنفَّذ مليون مرة أهم من تقرير شهري يأخذ دقيقة.\n2. **يعمل أم ينتظر؟** إذا كان ينتظر قفلاً، فابحث عمن يمسكه، ولا ينفع فهرس.\n3. اقرأ الخطة ببيانات حقيقية وحجم حقيقي. في PostgreSQL: `EXPLAIN (ANALYZE, BUFFERS)`. إذا كان الفرق بين الصفوف **المتوقعة** والفعلية عشرة أضعاف، فشغّل `ANALYZE` لتحديث الإحصاءات.\n4. غيّر **شيئاً واحداً**.\n5. قارن الصفوف أو الصفحات، واكتب ما قبل وما بعد.\n\nتحذير: `EXPLAIN ANALYZE` في PostgreSQL **ينفّذ** الأمر فعلاً، حتى `DELETE`. ضعه داخل معاملة ثم `ROLLBACK`.\n\nوالمثال يبيّن الخطوة الأولى: الأبطأ ليس الأهم.',
       '1. Rank by **total**: how many times × how long. A 20 millisecond query that runs a million times matters more than a monthly report that takes a minute.\n2. **Working or waiting?** If it is waiting for a lock, find who holds it; no index will help.\n3. Read the plan with real data and real volume. In PostgreSQL: `EXPLAIN (ANALYZE, BUFFERS)`. If the **expected** and the real rows differ ten times, run `ANALYZE` to refresh the statistics.\n4. Change **one thing**.\n5. Compare rows or pages, and write down before and after.\n\nA warning: `EXPLAIN ANALYZE` in PostgreSQL really **runs** the statement, even a `DELETE`. Put it inside a transaction and then `ROLLBACK`.\n\nThe example shows the first step: the slowest is not the most important.'],
      [{ run: 'py', code: R`queries = [("monthly report", 1, 60_000), ("find customer", 1_000_000, 20), ("save order", 5_000, 45)]   # name, calls, ms
total = sum(calls * ms for _, calls, ms in queries)
for name, calls, ms in sorted(queries, key=lambda q: -q[1] * q[2]):
    print(f"{name:15} {ms:>6} ms each  {calls * ms / total:7.2%} of all database time")`, out: 'find customer       20 ms each   98.60% of all database time\nsave order          45 ms each    1.11% of all database time\nmonthly report   60000 ms each    0.30% of all database time' }]),
    C(['كيف تربط القاعدة جدولين؟', 'How does the database join two tables?'],
      ['ثلاث طرق، تختار القاعدة إحداها:\n\n- **حلقة متداخلة:** لكل صف من الأول، ابحث في الثاني. ممتازة عندما يكون الأول قليلاً **وفي الثاني فهرس**. دون الفهرس هي كارثة.\n- **Hash:** ابنِ قاموساً من الأصغر، ومرّر الأكبر عليه. لجدولين كبيرين.\n- **دمج:** امشِ في قائمتين مرتبتين معاً.\n\nالعمود الذي يربط الجدولين (المفتاح الأجنبي) لا تضع له أغلب القواعد فهرساً وحدها. وفي SQLite أيضاً لا يُفرَض المفتاح الأجنبي حتى تشغّله لكل اتصال: `PRAGMA foreign_keys = ON`.\n\n**القاعدة:** فهرس لكل مفتاح أجنبي في الجدول «الكثير».',
       'There are three ways, and the database picks one:\n\n- **Nested loop:** for each row of the first, search the second. Excellent when the first is small **and the second has an index**. Without the index it is a disaster.\n- **Hash:** build a dictionary from the smaller one and pass the larger over it. For two large tables.\n- **Merge:** walk along two sorted lists together.\n\nMost databases do not index the column that joins the tables (the foreign key) by themselves. And in SQLite a foreign key is not enforced until you switch it on for each connection: `PRAGMA foreign_keys = ON`.\n\n**The rule:** an index for every foreign key on the «many» side.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""PRAGMA automatic_index = OFF;
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE tickets(id INTEGER PRIMARY KEY, customer_id INTEGER, title TEXT);""")
def plan():
    rows = db.execute("""EXPLAIN QUERY PLAN SELECT c.name, t.title FROM customers c
                         CROSS JOIN tickets t ON t.customer_id = c.id WHERE c.id < 20""").fetchall()
    return " | ".join(r[3].split(" (")[0] for r in rows)
print("no index:  ", plan())
db.execute("CREATE INDEX t_customer ON tickets(customer_id)")
print("with index:", plan())`, out: 'no index:   SEARCH c USING INTEGER PRIMARY KEY | SCAN t\nwith index: SEARCH c USING INTEGER PRIMARY KEY | SEARCH t USING INDEX t_customer' }]),
    C(['«تم الحفظ» تعني: كُتب في السجل', '«Saved» means: written in the log'],
      ['عند `COMMIT` لا تُكتب صفحات الجدول. تُضاف التغييرات إلى نهاية ملف سجل (write-ahead log) وننتظر القرص مرة، ثم تُنقل إلى الجدول لاحقاً. وبعد انقطاع الكهرباء يُعاد السجل، فلا يضيع ما قيل لك إنه حُفظ.\n\nلذلك:\n\n- `COMMIT` لكل صف = انتظار للقرص لكل صف. استيراد 50 ألف صف يأخذ دقائق طويلة، وبمعاملة لكل ألف صف يأخذ ثوانيَ.\n- معاملة مفتوحة ساعات تمنع التنظيف وتكبّر الملف.\n- نسخ ملف SQLite والبرنامج يعمل قد يفوّت ما في ملف `-wal`. استخدم دالة النسخ من القاعدة نفسها.\n\nوعائلة أخرى من القواعد (log-structured) تكتب ملفات مرتبة لا تتغير، ثم تدمجها: ممتازة لسيل من الكتابة، مثل قراءات العدادات، وأبطأ في القراءة.',
       'At `COMMIT` the pages of the table are not written. The changes are added to the end of a log file (write-ahead log), we wait for the disk once, and they are moved to the table later. After a power cut the log is replayed, so what you were told was saved is not lost.\n\nSo:\n\n- A `COMMIT` for each row = a wait for the disk for each row. Importing 50 thousand rows takes many minutes; with a transaction for every thousand it takes seconds.\n- A transaction left open for hours holds back the clean-up and makes the file grow.\n- Copying a SQLite file while the program runs may miss what is in the `-wal` file. Use the database’s own backup function.\n\nAnother family of databases (log-structured) writes sorted files that never change and merges them later: excellent for a flood of writes, such as meter readings, and slower to read.'],
      [{ run: 'py', code: R`import os, sqlite3, tempfile, time
with tempfile.TemporaryDirectory() as box:
    db = sqlite3.connect(os.path.join(box, "a.db"), isolation_level=None)
    db.execute("CREATE TABLE t(n INTEGER)")
    start = time.perf_counter()
    for n in range(100): db.execute("INSERT INTO t VALUES (?)", (n,))             # 100 commits
    one_by_one = time.perf_counter() - start
    start = time.perf_counter()
    db.execute("BEGIN")
    db.executemany("INSERT INTO t VALUES (?)", ((n,) for n in range(100)))        # 1 commit
    db.execute("COMMIT")
    together = time.perf_counter() - start
    print("one commit for all is more than 5 times faster:", one_by_one > 5 * together)
    copy = sqlite3.connect(":memory:"); db.backup(copy)
    print("the copy:", copy.execute("SELECT count(*) FROM t").fetchone()[0], "rows,", copy.execute("PRAGMA integrity_check").fetchone()[0])
    db.close()`, out: 'one commit for all is more than 5 times faster: True\nthe copy: 200 rows, ok' }]),
    C(['بيعت القطعة مرتين: التحديث الضائع', 'The part was sold twice: the lost update'],
      ['في المخزون 5. اثنان يقرآن 5 في اللحظة نفسها، وكل منهما يطرح واحداً في Python ويكتب 4. بيعت قطعتان والرقم 4.\n\nالعلاج أن تطرح **داخل القاعدة** بشرط: `UPDATE parts SET stock = stock - 1 WHERE id = ? AND stock > 0`، ثم تتأكد أن صفاً واحداً تغيّر. إذا كان الجواب صفراً فقد نفد.\n\nوإذا كان عليك أن تقرأ ثم تقرر ثم تكتب، فاقفل الصف: `SELECT ... FOR UPDATE` في PostgreSQL، أو `BEGIN IMMEDIATE` في SQLite.',
       'There are 5 in stock. Two people read 5 at the same moment, each subtracts one in Python and writes 4. Two parts were sold and the number is 4.\n\nThe cure is to subtract **inside the database**, with a condition: `UPDATE parts SET stock = stock - 1 WHERE id = ? AND stock > 0`, and then check that one row changed. If the answer is zero, it is sold out.\n\nIf you must read, then decide, then write, lock the row: `SELECT ... FOR UPDATE` in PostgreSQL, or `BEGIN IMMEDIATE` in SQLite.'],
      [{ run: 'py', code: R`import os, sqlite3, tempfile
with tempfile.TemporaryDirectory() as box:
    mona, omar = (sqlite3.connect(os.path.join(box, "shop.db"), isolation_level=None) for _ in range(2))
    mona.execute("CREATE TABLE parts(id INTEGER PRIMARY KEY, stock INTEGER)")
    stock = lambda: mona.execute("SELECT stock FROM parts").fetchone()[0]

    mona.execute("INSERT INTO parts VALUES (1, 5)")
    a, b = stock(), omar.execute("SELECT stock FROM parts").fetchone()[0]      # both read 5
    mona.execute("UPDATE parts SET stock = ?", (a - 1,))
    omar.execute("UPDATE parts SET stock = ?", (b - 1,))
    print("two sales, subtracted in Python:", stock())

    mona.execute("UPDATE parts SET stock = 1")
    sell = "UPDATE parts SET stock = stock - 1 WHERE id = 1 AND stock > 0"
    print("one left, two buyers:", mona.execute(sell).rowcount, omar.execute(sell).rowcount, "| stock:", stock())
    mona.close(); omar.close()`, out: 'two sales, subtracted in Python: 4\none left, two buyers: 1 0 | stock: 0' }]),
    C(['العزل: ما المفاجآت التي تقبلها؟', 'Isolation: which surprises do you accept?'],
      ['عندما تعمل معاملتان معاً، لكل مفاجأة اسم:\n\n| المفاجأة | ما يحدث | يمنعها |\n|---|---|---|\n| قراءة قذرة | رأيت شيئاً لم يُحفظ | `READ COMMITTED` |\n| قراءة لا تتكرر | الصف نفسه تغيّر بين قراءتين | `REPEATABLE READ` |\n| شبح | الشرط نفسه أعاد صفوفاً جديدة | `SERIALIZABLE` |\n| انحراف الكتابة | كل واحد فحص القاعدة وحده، ومعاً كسراها | `SERIALIZABLE` فقط |\n\nمثال الأخير: «يجب أن يبقى طبيب مناوب واحد». اثنان يريان اثنين، وكل منهما يخرج نفسه، فلا يبقى أحد.\n\nابقَ على الوضع الافتراضي (`READ COMMITTED` في PostgreSQL)، وارفعه فقط حيث توجد قاعدة تشمل أكثر من صف، **مع إعادة المعاملة كلها** إذا ألغتها القاعدة.\n\nوالمثال يعرض الوجه الجميل: القارئ يرى صورة ثابتة والكاتب يكتب، دون أن ينتظر أحدهما الآخر.',
       'When two transactions run together, each surprise has a name:\n\n| The surprise | What happens | Prevented by |\n|---|---|---|\n| dirty read | you saw something that was never saved | `READ COMMITTED` |\n| non-repeatable read | the same row changed between two reads | `REPEATABLE READ` |\n| phantom | the same condition returned new rows | `SERIALIZABLE` |\n| write skew | each checked the rule alone, and together they broke it | only `SERIALIZABLE` |\n\nAn example of the last one: «one doctor must stay on duty». Two see two, each takes themselves off, and nobody is left.\n\nStay with the default (`READ COMMITTED` in PostgreSQL) and raise it only where a rule covers more than one row, **with a retry of the whole transaction** if the database cancels it.\n\nThe example shows the good side: the reader sees a steady picture while the writer writes, and neither waits for the other.'],
      [{ run: 'py', code: R`import os, sqlite3, tempfile
with tempfile.TemporaryDirectory() as box:
    reader, writer = (sqlite3.connect(os.path.join(box, "a.db"), isolation_level=None) for _ in range(2))
    writer.execute("PRAGMA journal_mode = WAL")
    writer.execute("CREATE TABLE orders(id INTEGER PRIMARY KEY)")
    writer.executemany("INSERT INTO orders VALUES (?)", [(1,), (2,), (3,)])
    count = lambda: reader.execute("SELECT count(*) FROM orders").fetchone()[0]

    reader.execute("BEGIN")
    print("the report starts:      ", count())
    writer.execute("INSERT INTO orders VALUES (4)")
    print("somebody saved an order:", count(), "<- the same picture until the report ends")
    reader.execute("COMMIT")
    print("the next report:        ", count())
    reader.close(); writer.close()`, out: 'the report starts:       3\nsomebody saved an order: 3 <- the same picture until the report ends\nthe next report:         4' }]),
    C(['قفل متبادل: الجميع بالترتيب نفسه', 'A deadlock: everybody in the same order'],
      ['منى تمسك الصف 1 وتريد 2، وعمر يمسك 2 ويريد 1. لا أحد يتحرك. القاعدة تكتشف ذلك وتلغي واحداً. القليل من هذا طبيعي.\n\nأربع عادات تمنع أغلبه:\n\n1. المس الصفوف **بالترتيب نفسه** دائماً (رتّب الأرقام قبل التحديث).\n2. معاملات قصيرة.\n3. لا تنادِ خدمة خارجية داخل معاملة: قفل ينتظر الإنترنت.\n4. إذا أُلغيت المعاملة فأعدها **كلها**، لا الأمر الأخير.\n\nوفي SQLite كاتب واحد في كل مرة، فالخطأ المعتاد هو `database is locked`: بدأت معاملة بالقراءة ثم أرادت الكتابة. اكتب `BEGIN IMMEDIATE` عندما تعرف أنك ستكتب.',
       'Mona holds row 1 and wants 2; Omar holds 2 and wants 1. Nobody moves. The database notices and cancels one of them. A few of these are normal.\n\nFour habits prevent most:\n\n1. Always touch rows **in the same order** (sort the numbers before you update).\n2. Short transactions.\n3. No call to an outside service inside a transaction: that is a lock waiting for the internet.\n4. If a transaction is cancelled, repeat **all of it**, not the last statement.\n\nSQLite has one writer at a time, so the usual error is `database is locked`: a transaction began by reading and then wanted to write. Write `BEGIN IMMEDIATE` when you know that you will write.'],
      [{ run: 'py', code: R`from itertools import permutations

def stuck(first, second):
    # each one takes the first lock, then asks for the second: do they wait for each other?
    return first[0] != second[0] and first[1] == second[0] and second[1] == first[0]

print("any order:  mona 1,2 and omar 2,1 stuck?", stuck((1, 2), (2, 1)))
print("sorted:     stuck?", any(stuck(tuple(sorted(a)), tuple(sorted(b))) for a in permutations((1, 2)) for b in permutations((1, 2))))`, out: 'any order:  mona 1,2 and omar 2,1 stuck? True\nsorted:     stuck? False' }]),
    C(['دوال النافذة: رقم بجانب كل صف', 'Window functions: a number beside every row'],
      ['`GROUP BY` يدمج الصفوف. ودالة النافذة تحسب على المجموعة **وتترك الصفوف كما هي**. `PARTITION BY` هي المجموعة، و `ORDER BY` داخل `OVER` هو الترتيب فيها.\n\nأربعة أسئلة تتكرر في كل مكتب:\n\n- آخر سجل لكل عميل: `ROW_NUMBER` ثم خذ 1.\n- التغير عن المرة السابقة: `LAG`.\n- المجموع التراكمي: `SUM(...) OVER (ORDER BY ...)`.\n- النسبة من المجموع: `x * 100.0 / SUM(x) OVER ()`.\n\n**فخ التساوي:** إذا تساوى صفان في الترتيب جمعهما الوضع الافتراضي معاً. اكتب دائماً `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` وأضف عموداً فريداً إلى الترتيب. وللترشيح على ناتج النافذة ضعها في استعلام داخلي.',
       '`GROUP BY` merges the rows. A window function calculates over the group **and leaves the rows as they are**. `PARTITION BY` is the group; `ORDER BY` inside `OVER` is the order within it.\n\nFour questions come up in every office:\n\n- the latest record of each customer: `ROW_NUMBER`, then take 1;\n- the change since last time: `LAG`;\n- a running total: `SUM(...) OVER (ORDER BY ...)`;\n- a share of the total: `x * 100.0 / SUM(x) OVER ()`.\n\n**The trap of ties:** when two rows are equal in the order, the default adds them together. Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` and add a unique column to the order. To filter on the result of a window, put it in an inner query.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""CREATE TABLE readings(id INTEGER PRIMARY KEY, meter TEXT, day INTEGER, total INTEGER);
INSERT INTO readings(meter, day, total) VALUES ('A',1,100),('A',2,130),('A',3,190),('B',1,50),('B',3,75);
CREATE TABLE sales(id INTEGER PRIMARY KEY, day INTEGER, amount INTEGER);
INSERT INTO sales(day, amount) VALUES (1,10),(2,20),(2,30);""")

print("latest reading, and the use since the one before:")
for row in db.execute("""WITH r AS (SELECT meter, day, total,
           total - LAG(total) OVER (PARTITION BY meter ORDER BY day) AS used,
           ROW_NUMBER()       OVER (PARTITION BY meter ORDER BY day DESC) AS newest FROM readings)
         SELECT meter, day, used FROM r WHERE newest = 1"""): print(" ", *row)

one = lambda over: [r[0] for r in db.execute(f"SELECT SUM(amount) OVER ({over}) FROM sales ORDER BY day, id")]
print("running total, default:", one("ORDER BY day"))
print("running total, ROWS:   ", one("ORDER BY day, id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW"))`, out: 'latest reading, and the use since the one before:\n  A 3 60\n  B 3 25\nrunning total, default: [10, 60, 60]\nrunning total, ROWS:    [10, 30, 60]' }]),
    C(['خمس عبارات SQL تختصر عليك الكود', 'Five pieces of SQL that save you code'],
      ['- `NOT EXISTS` بدل `NOT IN`: قيمة `NULL` واحدة في القائمة تجعل `NOT IN` لا يعيد **شيئاً**.\n- `count(*) FILTER (WHERE ...)`: عدة أعداد في مرور واحد.\n- `WITH RECURSIVE`: تقويم أيام، أو شجرة أقسام. به ترى الأيام التي **لا** مبيعات فيها.\n- `EXCEPT`: ما الموجود في هذا الجدول وليس في ذاك؟ ممتاز للتأكد بعد النقل.\n- `INSERT ... RETURNING id`: الرقم الجديد دون استعلام ثانٍ.\n\nوللتقارير الثقيلة على ملايين الصفوف: لا تحمّل قاعدة التطبيق. نسخة ليلية بصيغة Parquet يقرؤها DuckDB تقرأ **الأعمدة المطلوبة فقط**.',
       '- `NOT EXISTS` instead of `NOT IN`: a single `NULL` in the list makes `NOT IN` return **nothing**.\n- `count(*) FILTER (WHERE ...)`: several counts in one pass.\n- `WITH RECURSIVE`: a calendar of days, or a tree of departments. With it you see the days that had **no** sales.\n- `EXCEPT`: what is in this table and not in that one? Excellent for checking after a move.\n- `INSERT ... RETURNING id`: the new number without a second query.\n\nFor heavy reports over millions of rows: do not load the application’s database. A nightly copy in Parquet, read by DuckDB, reads **only the columns you ask for**.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO customers VALUES (1,'Mona'),(2,'Omar'),(3,'Sara');
CREATE TABLE tickets(customer_id INTEGER, day INTEGER, state TEXT);
INSERT INTO tickets VALUES (1,1,'open'),(NULL,3,'closed'),(1,3,'closed');""")
rows = lambda sql: [r[0] if len(r) == 1 else r for r in db.execute(sql)]

print("NOT IN:    ", rows("SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM tickets)"))
print("NOT EXISTS:", rows("SELECT name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM tickets t WHERE t.customer_id = c.id)"))
print("in one pass:", rows("SELECT count(*), count(*) FILTER (WHERE state = 'open') FROM tickets"))
print("every day:  ", rows("""WITH RECURSIVE days(d) AS (SELECT 1 UNION ALL SELECT d + 1 FROM days WHERE d < 4)
                             SELECT d, count(t.day) FROM days LEFT JOIN tickets t ON t.day = d GROUP BY d"""))`, out: 'NOT IN:     []\nNOT EXISTS: [\'Omar\', \'Sara\']\nin one pass: [(3, 1)]\nevery day:   [(1, 1), (2, 0), (3, 2), (4, 0)]' }])
  ],
  mistakes: [
    C(['«حسّنّا» القاعدة فأصبحت الكتابة بطيئة', 'We «optimised», and writing became slow'],
      ['ثمانية فهارس على جدول واحد. اعرضها، واحذف ما لا يُستخدم، وما هو **بداية** فهرس آخر: فهرس `(meter)` زائد إذا وُجد `(meter, day)`.',
       'Eight indexes on one table. List them, and remove those that are never used and those that are the **beginning** of another: an index on `(meter)` is unnecessary if `(meter, day)` exists.']),
    C(['مال محفوظ كعدد عشري', 'Money stored as a decimal fraction'],
      ['`0.1 + 0.2` لا تساوي `0.3` في النوع العشري الثنائي. احفظ الهللات كعدد صحيح، أو استخدم `NUMERIC` في PostgreSQL.',
       '`0.1 + 0.2` is not `0.3` in binary fractions. Store halalas as a whole number, or use `NUMERIC` in PostgreSQL.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
print(db.execute("SELECT 0.1 + 0.2 = 0.3, 10 + 20 = 30").fetchone())`, out: '(0, 1)' }]),
    C(['علامة «محذوف» ينساها استعلام واحد', 'A «deleted» flag that one query forgets'],
      ['كل استعلام يجب أن يتذكر `WHERE deleted = 0`، وواحد ينسى فيظهر العميل المحذوف في التقرير. اصنع `VIEW` باسم `active_customers` واقرأ منه، أو انقل المحذوف إلى جدول آخر.',
       'Every query must remember `WHERE deleted = 0`, and one forgets, so the deleted customer appears in the report. Make a `VIEW` called `active_customers` and read from it, or move deleted rows to another table.']),
    C(['نسخة (replica) بدل نسخة احتياطية', 'A replica in place of a backup'],
      ['النسخة المتزامنة تنسخ الخطأ أيضاً: `DELETE` بلا `WHERE` يصل إليها خلال ثانية. الاحتياطية ملف من الأمس، جُرّب استرجاعه: عُدّت الصفوف، وقورن آخر تاريخ، وكُتب الوقت الذي استغرقه.',
       'A replica copies the mistake too: a `DELETE` without `WHERE` reaches it in a second. A backup is a file from yesterday whose restore was tried: rows counted, newest date compared, and the time it took written down.'])
  ],
  tasks: [
    K(['عندك `SELECT title FROM tickets WHERE branch = ? AND state = \'open\' ORDER BY opened_at DESC LIMIT 20`، والمفتوح 2% من الجدول. ما أفضل فهرس؟', 'You have `SELECT title FROM tickets WHERE branch = ? AND state = \'open\' ORDER BY opened_at DESC LIMIT 20`, and 2% of the table is open. What is the best index?'],
      ['فهرس جزئي: المساواة أولاً (الفرع)، ثم عمود الترتيب، ولا نضع إلا المفتوح. وتأكد من الخطة: لا `SCAN` ولا `USE TEMP B-TREE`، أي لا ترتيب إضافي.', 'A partial index: the equality first (the branch), then the column for sorting, holding only the open ones. Check the plan: no `SCAN`, and no `USE TEMP B-TREE`, which means no extra sort.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tickets(id INTEGER PRIMARY KEY, branch INTEGER, state TEXT, opened_at TEXT, title TEXT)")
def plan(): return [r[3].split(" (")[0] for r in db.execute("""EXPLAIN QUERY PLAN SELECT title FROM tickets
    WHERE branch = 3 AND state = 'open' ORDER BY opened_at DESC LIMIT 20""")]
print("before:", plan())
db.execute("CREATE INDEX open_by_branch ON tickets(branch, opened_at) WHERE state = 'open'")
print("after: ", plan())`, out: 'before: [\'SCAN tickets\', \'USE TEMP B-TREE FOR ORDER BY\']\nafter:  [\'SEARCH tickets USING INDEX open_by_branch\']' }]),
    K(['اكتب استعلاماً يعرض لكل فرع: عدد التذاكر، ونسبتها من كل الشركة.', 'Write a query that shows, for each branch, the number of tickets and its share of the whole company.'],
      ['الدالة `SUM(count(*)) OVER ()` تجمع نتائج `GROUP BY` نفسها، لأن النافذة تعمل بعده. ولاحظ `100.0`: قسمة الأعداد الصحيحة تعطي صفراً.', '`SUM(count(*)) OVER ()` adds up the results of the `GROUP BY` itself, because the window works after it. Notice `100.0`: dividing whole numbers gives zero.'],
      [{ run: 'py', code: R`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tickets(branch TEXT)")
db.executemany("INSERT INTO tickets VALUES (?)", [("Riyadh",)] * 6 + [("Jeddah",)] * 3 + [("Abha",)])
for row in db.execute("""SELECT branch, count(*), round(100.0 * count(*) / SUM(count(*)) OVER (), 1)
                         FROM tickets GROUP BY branch ORDER BY 2 DESC"""): print(*row)`, out: 'Riyadh 6 60.0\nJeddah 3 30.0\nAbha 1 10.0' }]),
    K(['قاعدة العمل: «لا يزيد عدد المسجلين في الدورة على 20». اثنان يسجلان في اللحظة نفسها والعدد 19. كيف تمنع 21؟', 'The rule: «no more than 20 people in a course». Two people sign up at the same moment and the count is 19. How do you prevent 21?'],
      ['هذا «انحراف الكتابة»: كل واحد عدّ 19 وأضاف صفاً مختلفاً. حلول من الأبسط:\n\n1. عمود `seats_left` في جدول الدورات، و `UPDATE courses SET seats_left = seats_left - 1 WHERE id = ? AND seats_left > 0`، ثم أضف المسجل في المعاملة نفسها إذا تغيّر صف واحد.\n2. اقفل صف الدورة أولاً (`FOR UPDATE`) ثم عدّ ثم أضف.\n3. `SERIALIZABLE` مع إعادة المعاملة.\n\nالأول يكفي في أغلب الحالات، ويعمل في كل القواعد.',
       'This is «write skew»: each counted 19 and added a different row. Solutions, simplest first:\n\n1. A column `seats_left` in the courses table, and `UPDATE courses SET seats_left = seats_left - 1 WHERE id = ? AND seats_left > 0`; then add the person in the same transaction if one row changed.\n2. Lock the course’s row first (`FOR UPDATE`), then count, then add.\n3. `SERIALIZABLE`, with a retry of the transaction.\n\nThe first is enough in most cases and works in every database.']),
    K(['كيف تثبت أن نسختك الاحتياطية تعمل؟ اكتب خمس خطوات.', 'How do you prove that your backup works? Write five steps.'],
      ['1. استرجعها في **مكان آخر**، لا فوق الأصل.\n2. فحص السلامة (`PRAGMA integrity_check`، أو اكتمال `pg_restore` بلا أخطاء).\n3. عدّ صفوف كل جدول وقارن.\n4. قارن أحدث تاريخ: كم ساعة ستضيع في الواقع؟\n5. شغّل تقريراً حقيقياً واحداً، واكتب **كم استغرق الاسترجاع كله**. هذا الرقم هو وقت توقفك يوم الحادث.\n\nكرّرها كل شهر، وضع تاريخ آخر تجربة في مكان يراه الجميع.',
       '1. Restore it **somewhere else**, not over the original.\n2. An integrity check (`PRAGMA integrity_check`, or a `pg_restore` that ends with no errors).\n3. Count the rows of each table and compare.\n4. Compare the newest date: how many hours would really be lost?\n5. Run one real report, and write down **how long the whole restore took**. That number is your stop on the day of the accident.\n\nRepeat it every month, and put the date of the last try where everybody sees it.'])
  ],
  quiz: [
    Q(['فهرس على `(city, day)`. أي شرط لا يستفيد منه؟', 'An index on `(city, day)`. Which condition gets no help from it?'],
      ["city = 'Riyadh'", "day = '2026-03-01'", "city = 'Riyadh' AND day > '2026-03-01'"], 1,
      ['الأول في الترتيب هو المدينة. اليوم وحده مبعثر بين كل المدن.', 'The city comes first in the order. The day alone is scattered across all cities.']),
    Q(['أي كلمة في خطة SQLite تعني أنه مرّ على الجدول كله؟', 'Which word in a SQLite plan means that it went through the whole table?'],
      ['SEARCH', 'SCAN', 'COVERING'], 1,
      ['وليست خطأ دائماً: إذا كان الشرط يعيد أغلب الصفوف فهي الصحيحة.', 'It is not always wrong: when the condition returns most of the rows, it is the right choice.']),
    Q(['استعلام «عملاء بلا تذاكر» بـ `NOT IN` لا يعيد شيئاً. لماذا؟', 'The query «customers with no tickets» uses `NOT IN` and returns nothing. Why?'],
      [['لا يوجد عملاء كهؤلاء', 'There are no such customers'], ['في القائمة قيمة NULL', 'There is a NULL in the list'], ['ينقص فهرس', 'An index is missing']], 1,
      ['المقارنة مع NULL ليست صحيحة ولا خاطئة. استخدم `NOT EXISTS`.', 'Comparing with NULL is neither true nor false. Use `NOT EXISTS`.']),
    Q(['استيراد 50 ألف صف يأخذ عشرين دقيقة. أول ما تجرب؟', 'Importing 50,000 rows takes twenty minutes. What do you try first?'],
      [['معاملة واحدة لكل ألف صف', 'One transaction for every thousand rows'], ['فهرس جديد', 'A new index'], ['خادم أكبر', 'A bigger server']], 0,
      ['كل COMMIT ينتظر القرص. والفهرس الجديد يبطئ الإضافة.', 'Every COMMIT waits for the disk. A new index slows inserts down.']),
    Q(['ما الأضمن لخصم قطعة من المخزون؟', 'What is the safest way to take one item from stock?'],
      [['اقرأ، اطرح في الكود، اكتب', 'Read, subtract in the code, write'], ['`UPDATE` واحد بشرط `stock > 0`', 'A single `UPDATE` with `stock > 0`'], ['انتظر ثانية ثم اكتب', 'Wait a second, then write']], 1,
      ['القراءة والكتابة في أمر واحد، فلا يدخل أحد بينهما.', 'The read and the write are one statement, so nobody gets in between.']),
    Q(['`EXPLAIN ANALYZE DELETE FROM old_orders` في PostgreSQL. ماذا يحدث؟', '`EXPLAIN ANALYZE DELETE FROM old_orders` in PostgreSQL. What happens?'],
      [['يعرض الخطة فقط', 'It only shows the plan'], ['يحذف الصفوف فعلاً', 'It really deletes the rows'], ['خطأ', 'An error']], 1,
      ['كلمة ANALYZE تعني نفّذ وقِس.', 'The word ANALYZE means run it and measure.'])
  ],
  weeks: [['n8n', 13, 3], ['python', 18, 2], ['python', 30, 3], ['js', 33, 2], ['n8n', 43, 3]],
  links: [
    { t: 'SQLite: Query planning', url: 'https://www.sqlite.org/queryplanner.html' },
    { t: 'SQLite: Window functions', url: 'https://www.sqlite.org/windowfunctions.html' },
    { t: 'PostgreSQL: Using EXPLAIN', url: 'https://www.postgresql.org/docs/current/using-explain.html' },
    { t: 'PostgreSQL: Transaction isolation', url: 'https://www.postgresql.org/docs/current/transaction-iso.html' },
    { t: 'Use The Index, Luke (free)', url: 'https://use-the-index-luke.com/' },
    { t: 'DuckDB documentation', url: 'https://duckdb.org/docs/stable/' }
  ]
});
})();
