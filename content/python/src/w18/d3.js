// Python week 18, day 3 — summaries and joins: COUNT, SUM and GROUP BY, HAVING, JOIN and LEFT JOIN, the trap of a join that repeats rows, WITH, dates and window functions.
// Checked 2026-12-29 on Python 3.14 with its own sqlite3.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const DATA = `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, day TEXT, total INTEGER, status TEXT);
INSERT INTO customers (name, city) VALUES ('Sara', 'Riyadh'), ('Omar', 'Jeddah'), ('Huda', 'Riyadh'), ('Sami', NULL);
INSERT INTO orders (customer_id, day, total, status) VALUES
  (1, '2027-01-04', 250, 'paid'), (2, '2027-01-04', 90, 'paid'), (1, '2027-01-20', 400, 'paid'),
  (3, '2027-02-02', 60, 'cancelled'), (2, '2027-02-11', 310, 'paid'), (3, '2027-02-15', 120, 'new');
""")

def ask(sql, *values):
    for row in db.execute(sql, values):
        print("  ", *row)
    print("   --")
`;
module.exports = {
  title: B('الملخصات والربط بين الجداول', 'Summaries, and joining tables'),
  goal: B('تجيب في سؤال واحد عن «كم بعنا في كل مدينة في كل شهر»، وتربط الطلبات بأصحابها، وتعرف الفخ الذي يضاعف المجاميع بصمت.',
    'You answer “how much did we sell in each city in each month” in one question, you tie orders to their owners, and you know the trap that doubles totals with no sound.'),
  learn: [
    L(B('العد والجمع: `GROUP BY`', 'Counting and adding: `GROUP BY`'),
      B('```\nSELECT status, COUNT(*) AS n, SUM(total) AS money\nFROM orders\nGROUP BY status\n```\n\nصف واحد لكل حالة. هذا هو `defaultdict` والحلقة من الأسبوع الخامس في سطر.\n\n**دوال التلخيص**: `COUNT` و`SUM` و`AVG` و`MIN` و`MAX`. وبلا `GROUP BY` تلخص الجدول كله في صف واحد.\n\n**ثلاثة أشكال من العد:**\n\n- `COUNT(*)`: كم صفاً.\n- `COUNT(city)`: كم صفاً **فيه مدينة**، فلا تعد `NULL`.\n- `COUNT(DISTINCT city)`: كم مدينة مختلفة.\n\n**القاعدة:** كل عمود في `SELECT` إما في `GROUP BY` وإما داخل دالة تلخيص. SQLite تسكت إذا خالفتها، وتعطيك قيمة من صف لا تعرفه. وPostgres ترفض.\n\n**و`SUM` لجدول بلا صفوف ناتجها `NULL`** لا صفر. فاكتب `COALESCE(SUM(total), 0)`، وإلا وقع خطأ في بايثون في أول شهر بلا مبيعات.',
        '```\nSELECT status, COUNT(*) AS n, SUM(total) AS money\nFROM orders\nGROUP BY status\n```\n\nThere is one row for each status. This is the `defaultdict` and the loop of week 5 in one line.\n\n**The summary functions**: `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`. With no `GROUP BY` they sum up the whole table in one row.\n\n**Three ways to count:**\n\n- `COUNT(*)`: how many rows.\n- `COUNT(city)`: how many rows **have a city**, so it does not count `NULL`.\n- `COUNT(DISTINCT city)`: how many different cities.\n\n**The rule:** each column in the `SELECT` is either in the `GROUP BY` or inside a summary function. SQLite says nothing if you break it, and gives you a value from a row that you do not know. Postgres refuses.\n\n**The `SUM` of no rows is `NULL`**, and not zero. So write `COALESCE(SUM(total), 0)`, or you get an error in Python in the first month with no sales.'),
      DATA + `
ask("SELECT status, COUNT(*), SUM(total), MAX(day) FROM orders GROUP BY status ORDER BY status")
ask("SELECT COUNT(*), COUNT(city), COUNT(DISTINCT city) FROM customers")
ask("SELECT SUBSTR(day, 1, 7) AS month, SUM(total) FROM orders WHERE status = 'paid' GROUP BY month ORDER BY month")
ask("SELECT SUM(total), COALESCE(SUM(total), 0) FROM orders WHERE day >= '2027-03-01'")`,
      B('`SELECT customer_id, day, SUM(total) FROM orders GROUP BY customer_id`. أي يوم هذا؟ من صف لا تعرفه. اكتب `MAX(day)` أو أضفه إلى `GROUP BY`.', '`SELECT customer_id, day, SUM(total) FROM orders GROUP BY customer_id`. Which day is that? It is from a row that you do not know. Write `MAX(day)`, or add it to the `GROUP BY`.'), { run: 1 }),
    L(B('`WHERE` قبل، و`HAVING` بعد', '`WHERE` before, and `HAVING` after'),
      B('«العملاء الذين اشتروا بأكثر من 300». المجموع لا يوجد إلا بعد التجميع، فلا يعرفه `WHERE`. له **`HAVING`**.\n\nترتيب العمل في القاعدة:\n\n1. `FROM` و`JOIN`: من أين.\n2. `WHERE`: أي الصفوف.\n3. `GROUP BY`: المجموعات.\n4. `HAVING`: أي المجموعات.\n5. `SELECT`: الأعمدة.\n6. `ORDER BY` ثم `LIMIT`.\n\nوإذا كان الشرط على الصف نفسه، فضعه في `WHERE` لا `HAVING`: تقل الصفوف قبل الجمع، ويسهل الفهم.\n\n**والعد بشرط** في السؤال نفسه: `SUM(CASE WHEN status = \'paid\' THEN total ELSE 0 END)`. فتضع المدفوع والملغى في عمودين جنباً إلى جنب. والأقصر: `SUM(total) FILTER (WHERE status = \'paid\')`، وتعمل في SQLite وPostgres.\n\n**فرق مع Postgres:** لا تقبل الاسم القصير في `HAVING`، فتكتب `HAVING SUM(total) > 300`. وهذا يعمل في الاثنتين.',
        '“The customers who bought for more than 300.” The sum exists only after the grouping, so `WHERE` does not know it. **`HAVING`** is for that.\n\nThe order of work in the database:\n\n1. `FROM` and `JOIN`: from where.\n2. `WHERE`: which rows.\n3. `GROUP BY`: the groups.\n4. `HAVING`: which groups.\n5. `SELECT`: the columns.\n6. `ORDER BY`, and then `LIMIT`.\n\nIf the condition is about the row itself, put it in the `WHERE` and not in the `HAVING`: there are fewer rows before the adding, and it is easier to follow.\n\n**Counting with a condition** in the same question: `SUM(CASE WHEN status = \'paid\' THEN total ELSE 0 END)`. So the paid and the cancelled stand in two columns next to each other. The shorter way is `SUM(total) FILTER (WHERE status = \'paid\')`, and it works in SQLite and Postgres.\n\n**A difference with Postgres:** it does not take the short name in a `HAVING`, so you write `HAVING SUM(total) > 300`. That works in both.'),
      DATA + `
ask("""SELECT customer_id, COUNT(*) AS n, SUM(total) AS money
       FROM orders
       WHERE status = 'paid'
       GROUP BY customer_id
       HAVING money > 300
       ORDER BY money DESC""")
ask("""SELECT SUBSTR(day, 1, 7) AS month,
              SUM(total) FILTER (WHERE status = 'paid') AS paid,
              COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled,
              ROUND(AVG(total), 1) AS mean
       FROM orders GROUP BY month ORDER BY month""")
try:
    ask("SELECT customer_id FROM orders WHERE SUM(total) > 300 GROUP BY customer_id")
except sqlite3.OperationalError as e:
    print("error:", e)`,
      B('متوسط المتوسطات: `AVG` لكل مدينة، ثم متوسط الناتج. مدينة فيها طلب واحد تزن مثل مدينة فيها ألف. احسب من الصفوف: `SUM(total) * 1.0 / COUNT(*)`.', 'The mean of the means: an `AVG` for each city, and then the mean of those. A city with one order weighs as much as a city with a thousand. Count from the rows: `SUM(total) * 1.0 / COUNT(*)`.'), { run: 1 }),
    L(B('الربط: `JOIN`', 'Joining: `JOIN`'),
      B('الطلب فيه `customer_id` فقط، والاسم في جدول آخر. اربطهما:\n\n```\nSELECT c.name, o.total\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\n```\n\n`ON` تقول أي صف يناسب أي صف. والاسم القصير `o` و`c` يبين من أين جاء كل عمود، وتحتاج إليه حين يتكرر `id` في الجدولين.\n\n**`JOIN`** تأخذ ما له مقابل في الجهتين. فعميل بلا طلبات لا يظهر.\n\n**`LEFT JOIN`** تأخذ **كل** صفوف الجدول الأول، وتضع `NULL` مكان ما لا مقابل له. بها تجيب عن:\n\n- كم طلباً لكل عميل، **ومنهم من طلباته صفر**؟ واستعمل `COUNT(o.id)` لا `COUNT(*)`، فالصف الفارغ صف.\n- من الذي **لم يطلب قط**؟ `WHERE o.id IS NULL`.\n\n**والفخ:** شرط على الجدول الثاني في `WHERE` يهدم `LEFT JOIN`. `WHERE o.status = \'paid\'` تحذف من لا طلب له، لأن حالته `NULL`. ضع الشرط في `ON`.',
        'An order has only a `customer_id`, and the name is in another table. Tie the two:\n\n```\nSELECT c.name, o.total\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\n```\n\n`ON` says which row fits which row. The short names `o` and `c` show where each column comes from, and you need them when `id` is in both tables.\n\n**`JOIN`** takes what has a match on both sides. So a customer with no orders does not show.\n\n**`LEFT JOIN`** takes **all** the rows of the first table, and puts `NULL` where there is no match. With it you answer:\n\n- How many orders does each customer have, **also those with zero**? Use `COUNT(o.id)` and not `COUNT(*)`, as an empty row is a row.\n- Who has **never ordered**? `WHERE o.id IS NULL`.\n\n**The trap:** a condition on the second table in the `WHERE` breaks the `LEFT JOIN`. `WHERE o.status = \'paid\'` drops those with no order, as their status is `NULL`. Put the condition in the `ON`.'),
      DATA + `
ask("SELECT o.id, c.name, o.total FROM orders AS o JOIN customers AS c ON c.id = o.customer_id WHERE o.total > 200")
ask("""SELECT c.name, COUNT(o.id), COUNT(*)
       FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id
       GROUP BY c.id ORDER BY c.id""")
ask("SELECT c.name FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id WHERE o.id IS NULL")
print("paid only, condition in WHERE, then in ON:")
ask("SELECT c.name, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.status = 'paid' GROUP BY c.id")
ask("SELECT c.name, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid' GROUP BY c.id")`,
      B('نسيان `ON`: كل عميل مع كل طلب. 4 × 6 = 24 صفاً هنا، ومليارات في جدولين كبيرين. إذا زادت الصفوف عما تتوقع فابدأ من هنا.', 'Forgetting the `ON`: each customer with each order. That is 4 × 6 = 24 rows here, and billions with two large tables. When there are more rows than you expect, start here.'), { run: 1 }),
    L(B('الربط الذي يضاعف المجاميع', 'The join that doubles the totals'),
      B('لكل طلب سطر واحد في `orders`، وقد تكون له ثلاثة أسطر في `lines` ودفعتان في `payments`. اربط الثلاثة، فيصير الطلب 3 × 2 = 6 صفوف، و`SUM` تجمع كل دفعة ثلاث مرات.\n\n**لا خطأ يظهر.** رقم كبير جميل في تقرير، والمدير سعيد. هذا أكثر أخطاء التقارير انتشاراً.\n\n**كيف تكشفه؟** قبل أن تجمع، اسأل `COUNT(*)` بعد الربط. هل بقي عدد الطلبات كما كان؟ وقارن المجموع بسؤال بسيط على جدول واحد.\n\n**والحل:** لخص كل جدول وحده أولاً، ثم اربط الملخصات، وفي كل منها صف واحد لكل طلب. و**`WITH`** تعطي كل خطوة اسماً:\n\n```\nWITH paid AS (SELECT order_id, SUM(amount) AS money FROM payments GROUP BY order_id)\nSELECT ... FROM orders LEFT JOIN paid ON paid.order_id = orders.id\n```\n\nاقرأ `WITH` كالمتغيرات في بايثون: خطوة لها اسم، ثم خطوة تستعملها. أوضح من سؤال داخل سؤال داخل سؤال.',
        'Each order has one row in `orders`, but it may have three rows in `lines` and two payments in `payments`. Join all three, and the order becomes 3 × 2 = 6 rows, and `SUM` adds each payment three times.\n\n**No error shows.** There is a nice large number in a report, and the manager is happy. This is the most common mistake in reports.\n\n**How do you find it?** Before you add, ask for a `COUNT(*)` after the join. Is the number of orders what it was? And compare the total with a simple question on one table.\n\n**The answer:** sum up each table alone first, and then join the summaries, which each have one row for each order. **`WITH`** gives each step a name:\n\n```\nWITH paid AS (SELECT order_id, SUM(amount) AS money FROM payments GROUP BY order_id)\nSELECT ... FROM orders LEFT JOIN paid ON paid.order_id = orders.id\n```\n\nRead `WITH` like variables in Python: a step with a name, and then a step that uses it. It is clearer than a question inside a question inside a question.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE lines (order_id INTEGER, name TEXT, amount INTEGER);
CREATE TABLE payments (order_id INTEGER, amount INTEGER);
INSERT INTO lines VALUES (1, 'Pen', 20), (1, 'Bag', 130), (1, 'Cup', 50), (2, 'Desk', 900);
INSERT INTO payments VALUES (1, 100), (1, 100), (2, 500);
""")
wrong = "SELECT SUM(p.amount) FROM lines l JOIN payments p ON p.order_id = l.order_id"
print("wrong:", db.execute(wrong).fetchone()[0], "  right:", db.execute("SELECT SUM(amount) FROM payments").fetchone()[0])

report = """
WITH ordered AS (SELECT order_id, SUM(amount) AS money FROM lines GROUP BY order_id),
     paid    AS (SELECT order_id, SUM(amount) AS money FROM payments GROUP BY order_id)
SELECT ordered.order_id, ordered.money, COALESCE(paid.money, 0), ordered.money - COALESCE(paid.money, 0) AS left_to_pay
FROM ordered LEFT JOIN paid ON paid.order_id = ordered.order_id
ORDER BY left_to_pay DESC
"""
for row in db.execute(report):
    print(row)`,
      B('`SUM(DISTINCT amount)` لإصلاح التكرار. دفعتان متساويتان، مئة ومئة، تصيران مئة واحدة. لخص كل جدول وحده.', '`SUM(DISTINCT amount)` to repair the repeats. Two equal payments, a hundred and a hundred, become one hundred. Sum up each table alone.'), { run: 1 }),
    L(B('التواريخ والمقارنة بما قبله', 'Dates, and comparing with what came before'),
      B('**التاريخ نص `2027-01-04`** يُرتب ويُقارن صحيحاً. والشهر كله:\n\n```\nWHERE day >= \'2027-01-01\' AND day < \'2027-02-01\'\n```\n\n«أصغر من أول الشهر التالي» أسلم من `BETWEEN ... AND \'2027-01-31\'`: فلو صار العمود يوماً وساعة، `2027-01-31 15:00` تخرج من `BETWEEN` بصمت.\n\nو`date(day, \'+7 days\')` و`date(day, \'start of month\')` و`strftime(\'%Y-%m\', day)` من SQLite. وPostgres لها غيرها (`date_trunc`)، فلا تبعثرها في كل مكان.\n\n**دوال النافذة** تعطي كل صف نظرة إلى جيرانه، **دون أن تجمع الصفوف في صف واحد**:\n\n- `SUM(total) OVER (ORDER BY day, id)`: المجموع حتى هذا الصف.\n- `LAG(money) OVER (ORDER BY month)`: قيمة الشهر السابق، للمقارنة.\n- `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY day DESC)`: رقم الصف داخل كل عميل. وخذ رقم 1: **آخر طلب لكل عميل**، سؤال يُطلب كثيراً.\n\nتعمل كلها في Postgres أيضاً. ولا تصلح في `WHERE` مباشرة: ضعها في `WITH` ثم صفّ.',
        '**A date is a text, `2027-01-04`**, that sorts and compares right. A whole month:\n\n```\nWHERE day >= \'2027-01-01\' AND day < \'2027-02-01\'\n```\n\n“Before the first of the next month” is safer than `BETWEEN ... AND \'2027-01-31\'`: if the column gets a day and an hour, `2027-01-31 15:00` falls out of the `BETWEEN` with no sound.\n\n`date(day, \'+7 days\')`, `date(day, \'start of month\')` and `strftime(\'%Y-%m\', day)` belong to SQLite. Postgres has others (`date_trunc`), so do not spread them all over.\n\n**Window functions** give each row a look at its neighbours, **with no gathering of the rows into one**:\n\n- `SUM(total) OVER (ORDER BY day, id)`: the total up to this row.\n- `LAG(money) OVER (ORDER BY month)`: the value of the month before, to compare with.\n- `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY day DESC)`: the number of the row inside each customer. Take number 1: **the last order of each customer**, a question that is asked a lot.\n\nAll of them work in Postgres too. They cannot stand in a `WHERE` directly: put them in a `WITH`, and then filter.'),
      DATA + `
ask("SELECT day, total, SUM(total) OVER (ORDER BY day, id) FROM orders WHERE status = 'paid' ORDER BY day, id")
ask("""WITH months AS (SELECT strftime('%Y-%m', day) AS month, SUM(total) AS money
                       FROM orders WHERE status = 'paid' GROUP BY month)
       SELECT month, money, LAG(money) OVER (ORDER BY month) AS before,
              ROUND(100.0 * money / LAG(money) OVER (ORDER BY month) - 100, 1) AS percent
       FROM months ORDER BY month""")
ask("""WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY day DESC, id DESC) AS place FROM orders)
       SELECT c.name, r.day, r.total FROM ranked AS r JOIN customers AS c ON c.id = r.customer_id
       WHERE r.place = 1 ORDER BY c.name""")
ask("SELECT date('2027-01-31', '+1 day'), date('2027-01-20', 'start of month', '+1 month')")`,
      B('شهر بلا مبيعات لا يظهر صفاً صفره، بل لا يظهر أصلاً، و`LAG` تقارن مارس بيناير. إذا كان ذلك يهم فاصنع جدول الشهور واربطه بـ `LEFT JOIN`.', 'A month with no sales does not show as a row with a zero. It does not show at all, and `LAG` compares March with January. If that matters, make a table of the months and tie it with a `LEFT JOIN`.'), { run: 1 })
  ],
  practice: [
    P('احسب بيدك ناتج السؤال الأول على ورقة قبل أن تشغله.', 'Work out the result of the first question by hand on paper before you run it.', 'ثلاثة صفوف: ملغى وجديد ومدفوع. وإذا اختلفت مع القاعدة فابحث عن السبب.', 'Three rows: cancelled, new and paid. If you and the database disagree, look for the reason.'),
    P('اسأل: كم بعنا (المدفوع فقط) لكل مدينة؟ وأين يذهب من لا مدينة له؟', 'Ask: how much did we sell (only the paid) for each city? Where do those with no city go?', '`JOIN` ثم `GROUP BY c.city`. و`NULL` مجموعة وحدها، سمها بـ `COALESCE`.', '`JOIN`, and then `GROUP BY c.city`. `NULL` is a group of its own; name it with `COALESCE`.'),
    P('احذف `ON c.id = o.customer_id` من المثال وعد الصفوف.', 'Take the `ON c.id = o.customer_id` out of the example, and count the rows.', 'كل طلب مع كل عميل.', 'Each order with each customer.'),
    P('ابحث عن أكبر طلب لكل عميل، لا آخر طلب.', 'Find the largest order of each customer, and not the last.', 'غيّر `ORDER BY` داخل النافذة إلى `total DESC, id`.', 'Change the `ORDER BY` inside the window to `total DESC, id`.'),
    P('خذ تقريراً تكتبه في جدول Excel بيدك، واكتب سؤال SQL الذي ينتجه.', 'Take a report that you make by hand in Excel, and write the SQL question that makes it.', 'الجدول المحوري هناك هو `GROUP BY` هنا.', 'A pivot table there is a `GROUP BY` here.'),
    P('تأكد من كل مجموع في تقريرك بسؤال ثان بلا `JOIN`.', 'Check each total of your report with a second question that has no `JOIN`.', 'رقمان متطابقان من طريقين، أو خطأ وجدته قبل المدير.', 'Two equal numbers from two roads, or a mistake that you found before the manager did.')
  ],
  drills: [
    D(B('اكتب `cities`: لكل مدينة عدد الطلبات المدفوعة ومجموعها، من الأكبر مجموعاً. والعميل بلا مدينة يظهر باسم `unknown`. والمدن التي مجموعها أقل من 100 لا تظهر.', 'Write `cities`: for each city the number of paid orders and their sum, from the greatest sum. A customer with no city shows as `unknown`. Cities with a sum under 100 do not show.'),
      'cities = "SELECT city, COUNT(*), SUM(total) FROM customers GROUP BY city"\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, status TEXT); INSERT INTO customers (name, city) VALUES (\'a\', \'Riyadh\'), (\'b\', \'Riyadh\'), (\'c\', NULL), (\'d\', \'Abha\'), (\'e\', \'Taif\'); INSERT INTO orders (customer_id, total, status) VALUES (1, 100, \'paid\'), (2, 50, \'paid\'), (1, 900, \'new\'), (3, 700, \'paid\'), (4, 99, \'paid\'), (5, 60, \'paid\'), (5, 40, \'paid\');")\nassert db.execute(cities).fetchall() == [("unknown", 1, 700), ("Riyadh", 2, 150), ("Taif", 2, 100)], db.execute(cities).fetchall()' },
      [B('`COALESCE(c.city, \'unknown\') AS city`', '`COALESCE(c.city, \'unknown\') AS city`'), B('المدفوع في `WHERE`، والمجموع في `HAVING`.', 'The paid goes in the `WHERE`, and the sum in the `HAVING`.')],
      'cities = """\nSELECT COALESCE(c.city, \'unknown\') AS place, COUNT(*) AS n, SUM(o.total) AS money\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\nWHERE o.status = \'paid\'\nGROUP BY place\nHAVING money >= 100\nORDER BY money DESC, place\n"""\n'),
    D(B('اكتب `summary`: لكل عميل اسمه، وعدد طلباته، ومجموع **المدفوع** منها، بالاسم. من لا طلبات له يظهر بصفر وصفر، ومن طلباته كلها غير مدفوعة يظهر عددها وصفر.', 'Write `summary`: for each customer the name, the number of orders, and the sum of the **paid** ones, by name. A customer with no orders shows with zero and zero, and one whose orders are all unpaid shows their number and a zero.'),
      'summary = """\nSELECT c.name, COUNT(*), SUM(o.total)\nFROM customers c JOIN orders o ON o.customer_id = c.id\nWHERE o.status = \'paid\'\nGROUP BY c.id\n"""\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, status TEXT); INSERT INTO customers (name) VALUES (\'Sara\'), (\'Omar\'), (\'Huda\'), (\'Sara\'); INSERT INTO orders (customer_id, total, status) VALUES (1, 100, \'paid\'), (1, 50, \'paid\'), (1, 30, \'new\'), (2, 80, \'new\'), (4, 5, \'paid\');")\nrows = db.execute(summary).fetchall()\nassert rows == [("Huda", 0, 0), ("Omar", 1, 0), ("Sara", 3, 150), ("Sara", 1, 5)], rows' },
      [B('`LEFT JOIN` بلا `WHERE`، و`COUNT(o.id)`.', '`LEFT JOIN` with no `WHERE`, and `COUNT(o.id)`.'), B('`COALESCE(SUM(o.total) FILTER (WHERE o.status = \'paid\'), 0)`. والتجميع بالرقم، فالاسم قد يتكرر.', '`COALESCE(SUM(o.total) FILTER (WHERE o.status = \'paid\'), 0)`. Group by the id, as a name may repeat.')],
      'summary = """\nSELECT c.name, COUNT(o.id), COALESCE(SUM(o.total) FILTER (WHERE o.status = \'paid\'), 0)\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nGROUP BY c.id\nORDER BY c.name, c.id\n"""\n'),
    D(B('السؤال `balance` يضاعف المبالغ حين يكون للطلب أكثر من سطر وأكثر من دفعة. أصلحه: لكل طلب رقمه، ومجموع أسطره، ومجموع دفعاته، بالرقم. وطلب بلا دفعات يظهر بصفر.', 'The question `balance` multiplies the amounts when an order has more than one line and more than one payment. Repair it: for each order its number, the sum of its lines, and the sum of its payments, by number. An order with no payments shows with a zero.'),
      'balance = """\nSELECT o.id, SUM(l.amount), SUM(p.amount)\nFROM orders o\nJOIN lines l ON l.order_id = o.id\nJOIN payments p ON p.order_id = o.id\nGROUP BY o.id\n"""\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE orders (id INTEGER PRIMARY KEY); CREATE TABLE lines (order_id INTEGER, amount INTEGER); CREATE TABLE payments (order_id INTEGER, amount INTEGER); INSERT INTO orders VALUES (1), (2), (3); INSERT INTO lines VALUES (1, 20), (1, 20), (1, 60), (2, 900), (3, 5); INSERT INTO payments VALUES (1, 50), (1, 50), (2, 400);")\nrows = db.execute(balance).fetchall()\nassert rows == [(1, 100, 100), (2, 900, 400), (3, 5, 0)], rows' },
      [B('لخص `lines` وحدها و`payments` وحدها في `WITH`.', 'Sum up `lines` alone and `payments` alone in a `WITH`.')],
      'balance = """\nWITH ordered AS (SELECT order_id, SUM(amount) AS money FROM lines GROUP BY order_id),\n     paid AS (SELECT order_id, SUM(amount) AS money FROM payments GROUP BY order_id)\nSELECT o.id, COALESCE(ordered.money, 0), COALESCE(paid.money, 0)\nFROM orders AS o\nLEFT JOIN ordered ON ordered.order_id = o.id\nLEFT JOIN paid ON paid.order_id = o.id\nORDER BY o.id\n"""\n'),
    D(B('اكتب `month_report(db, month)` حيث `month` مثل `2027-01`: تعيد `(count, money)` لكل ما وقع في ذلك الشهر. والعمود `at` فيه يوم وساعة، وآخر ساعة من الشهر تدخل. وشهر بلا طلبات `(0, 0)`. وشهر مكتوب خطأ يرفع `ValueError`.', 'Write `month_report(db, month)`, where `month` is like `2027-01`: it returns `(count, money)` for all that happened in that month. The column `at` has a day and an hour, and the last hour of the month is in. A month with no orders is `(0, 0)`. A month that is written wrong raises a `ValueError`.'),
      'def month_report(db, month):\n    sql = f"SELECT COUNT(*), SUM(total) FROM orders WHERE at BETWEEN \'{month}-01\' AND \'{month}-31\'"\n    return db.execute(sql).fetchone()\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE orders (at TEXT, total INTEGER)")\ndb.executemany("INSERT INTO orders VALUES (?, ?)", [("2027-01-01T00:00", 1), ("2027-01-31T23:59", 10), ("2027-02-01T00:00", 100), ("2026-12-31T23:59", 1000), ("2027-12-31T12:00", 5)])\nassert month_report(db, "2027-01") == (2, 11), month_report(db, "2027-01")\nassert month_report(db, "2027-12") == (1, 5) and month_report(db, "2026-12") == (1, 1000)\nassert month_report(db, "2027-05") == (0, 0)\nfor bad in ("2027-13", "January", "2027-1\' OR 1=1 --"):\n    try:\n        month_report(db, bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(bad)' },
      [B('`date.fromisoformat(month + "-01")` ترفع `ValueError` وحدها.', '`date.fromisoformat(month + "-01")` raises a `ValueError` by itself.'), B('`at >= ? AND at < ?` مع أول الشهر التالي.', '`at >= ? AND at < ?` with the first of the next month.')],
      'from datetime import date\n\n\ndef month_report(db, month):\n    start = date.fromisoformat(month + "-01")\n    end = date(start.year + start.month // 12, start.month % 12 + 1, 1)\n    sql = "SELECT COUNT(*), COALESCE(SUM(total), 0) FROM orders WHERE at >= ? AND at < ?"\n    return db.execute(sql, (start.isoformat(), end.isoformat())).fetchone()\n'),
    D(B('اكتب `best`: أغلى منتجين مبيعاً (بالكمية) في كل قسم: القسم والمنتج والكمية، بالقسم ثم من الأعلى. وعند التساوي بالاسم. والمنتج الذي لم يُبع لا يظهر.', 'Write `best`: the two products that sold most (by quantity) in each section: the section, the product and the quantity, by section and then from the highest. Equal ones go by name. A product that was not sold does not show.'),
      'best = """\nSELECT p.section, p.name, SUM(s.quantity) AS n\nFROM products p JOIN sales s ON s.product_id = p.id\nGROUP BY p.section\nORDER BY n DESC\nLIMIT 2\n"""\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, section TEXT); CREATE TABLE sales (product_id INTEGER, quantity INTEGER); INSERT INTO products (name, section) VALUES (\'Pen\', \'office\'), (\'Desk\', \'office\'), (\'Lamp\', \'office\'), (\'Cup\', \'home\'), (\'Bowl\', \'home\'), (\'Sofa\', \'home\'); INSERT INTO sales VALUES (1, 5), (1, 4), (2, 3), (3, 7), (4, 2), (5, 2);")\nrows = db.execute(best).fetchall()\nassert rows == [("home", "Bowl", 2), ("home", "Cup", 2), ("office", "Pen", 9), ("office", "Lamp", 7)], rows' },
      [B('خطوة `sold` تجمع لكل منتج، ثم خطوة `ranked` ترقم داخل كل قسم.', 'A step `sold` sums for each product, and then a step `ranked` numbers inside each section.'), B('`ROW_NUMBER() OVER (PARTITION BY section ORDER BY n DESC, name)`', '`ROW_NUMBER() OVER (PARTITION BY section ORDER BY n DESC, name)`')],
      'best = """\nWITH sold AS (\n    SELECT p.section, p.name, SUM(s.quantity) AS n\n    FROM products AS p JOIN sales AS s ON s.product_id = p.id\n    GROUP BY p.id\n), ranked AS (\n    SELECT *, ROW_NUMBER() OVER (PARTITION BY section ORDER BY n DESC, name) AS place FROM sold\n)\nSELECT section, name, n FROM ranked WHERE place <= 2 ORDER BY section, place\n"""\n')
  ],
  code: [
    C(B('تقرير شهري لا ينقصه شهر', 'A monthly report with no month missing'), `import sqlite3

SQL = """
WITH RECURSIVE months(month) AS (                          -- a table of months made from nothing
    SELECT date(:first)
    UNION ALL
    SELECT date(month, '+1 month') FROM months WHERE month < date(:last)
), sold AS (
    SELECT date(day, 'start of month') AS month, COUNT(*) AS n, SUM(total) AS money
    FROM orders WHERE status = 'paid' GROUP BY 1
)
SELECT SUBSTR(months.month, 1, 7), COALESCE(n, 0), COALESCE(money, 0),
       COALESCE(money, 0) - LAG(COALESCE(money, 0)) OVER (ORDER BY months.month)
FROM months LEFT JOIN sold ON sold.month = months.month
ORDER BY months.month
"""
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (day TEXT, total INTEGER, status TEXT)")
db.executemany("INSERT INTO orders VALUES (?, ?, ?)", [("2027-01-04", 250, "paid"), ("2027-01-20", 400, "paid"),
               ("2027-02-02", 60, "cancelled"), ("2027-03-11", 310, "paid")])
for month, count, money, change in db.execute(SQL, {"first": "2027-01-01", "last": "2027-04-01"}):
    print(f"{month}  {count:>2} orders {money:>6} SAR  {'' if change is None else f'{change:+}'}".rstrip())`),
    C(B('جدول محوري: الشهور أعمدة', 'A pivot table: the months as columns'), `import sqlite3

def pivot(db, months):
    """One row for each city, one column for each month. The months are values, so they are passed with ?."""
    columns = ", ".join("SUM(total) FILTER (WHERE SUBSTR(day, 1, 7) = ?)" for _ in months)
    sql = f"SELECT city, {columns}, SUM(total) FROM orders GROUP BY city ORDER BY SUM(total) DESC, city"
    return db.execute(sql, months).fetchall()

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (city TEXT, day TEXT, total INTEGER)")
db.executemany("INSERT INTO orders VALUES (?, ?, ?)", [("Riyadh", "2027-01-04", 250), ("Jeddah", "2027-01-09", 90),
               ("Riyadh", "2027-02-01", 400), ("Riyadh", "2027-02-20", 60), ("Abha", "2027-02-11", 310)])
months = ["2027-01", "2027-02"]
print("city".ljust(8), *(m.rjust(8) for m in months), "   total")
for city, *values in pivot(db, months):
    print(city.ljust(8), *(str(v or "-").rjust(8) for v in values))`)
  ],
  words: [
    W('aggregate function', 'دالة تلخص صفوفاً كثيرة في قيمة', 'a function that sums up many rows in one value', '`SUM` is an aggregate function.'),
    W('to group rows', 'أن تجمع الصفوف التي لها القيمة نفسها', 'to bring together the rows that share a value', 'Group rows by city, and then add.'),
    W('inner join', 'ربط يأخذ ما له مقابل في الجدولين فقط', 'a join that takes only what has a match in both tables', 'The inner join left out Sami.'),
    W('left join', 'ربط يحفظ كل صفوف الجدول الأول', 'a join that keeps all rows of the first table', 'Use a left join to see customers with no orders.'),
    W('common table expression', 'خطوة لها اسم في أول السؤال، تكتب بـ `WITH`', 'a step with a name at the start of the question, written with `WITH`', 'A common table expression made the report clear.'),
    W('window function', 'دالة ترى جيران الصف ولا تدمج الصفوف', 'a function that sees the neighbours of a row and does not merge rows', 'A window function gave the running total.')
  ],
  read: [
    R('SQLBolt', 'https://sqlbolt.com/', 'الدروس 6 إلى 12: الربط والتلخيص، مع تمارين في الصفحة.', 'Lessons 6 to 12: joins and summaries, with exercises on the page.'),
    R('SQLite: Window Functions', 'https://www.sqlite.org/windowfunctions.html', 'الجزءان 1 و2 يكفيان.', 'Parts 1 and 2 are enough.')
  ],
  challenge: B('اكتب خمسة أسئلة لصاحب محل عن طلبات هذا الأسبوع، أصعبها يحتاج إلى `WITH` ونافذة. ثم أعطها لشخص آخر مع البيانات، واطلب منه أن يحسب جواباً واحداً بيده في Excel. هل اتفقتما؟',
    'Write five questions of a shop owner about the orders of this week, where the hardest needs a `WITH` and a window. Then give them to someone else with the data, and ask for one answer worked out by hand in Excel. Do you agree?'),
  quiz: [
    Q(B('ما الفرق بين `COUNT(*)` و`COUNT(city)`؟', 'What is the difference between `COUNT(*)` and `COUNT(city)`?'), [B('الثانية لا تعد `NULL`', 'The second does not count `NULL`'), B('الثانية لا تعد المكرر', 'The second does not count repeats'), B('الأولى أبطأ بكثير', 'The first is far slower'), B('لا فرق بينهما أبداً', 'There is never any')], B('ولعدد المدن المختلفة اكتب `COUNT(DISTINCT city)`.', 'For the number of different cities write `COUNT(DISTINCT city)`.')),
    Q(B('أين تكتب شرط «مجموع مشترياته فوق 300»؟', 'Where do you write the condition “bought for more than 300 in total”?'), [B('`HAVING` بعد `GROUP BY`', '`HAVING`, after the `GROUP BY`'), B('`WHERE` قبل `GROUP BY`', '`WHERE`, before the `GROUP BY`'), B('`ORDER BY` في آخر السؤال', '`ORDER BY`, at the end'), B('`ON` داخل الربط', '`ON`, inside the join')], B('`WHERE` ترى الصفوف قبل الجمع، والمجموع لم يوجد بعد.', '`WHERE` sees the rows before the adding, when there is no sum yet.')),
    Q(B('تريد كل العملاء وعدد طلباتهم، ومنهم من لم يطلب. ماذا تكتب؟', 'You want all customers and how many orders each has, also those with none. What do you write?'), [B('`LEFT JOIN` مع `COUNT(o.id)`', '`LEFT JOIN` with `COUNT(o.id)`'), B('`JOIN` مع `COUNT(*)`', '`JOIN` with `COUNT(*)`'), B('`LEFT JOIN` مع `COUNT(*)`', '`LEFT JOIN` with `COUNT(*)`'), B('`JOIN` مع `COUNT(o.id)`', '`JOIN` with `COUNT(o.id)`')], B('`COUNT(*)` تعطي 1 لمن لا طلب له، لأن له صفاً فيه `NULL`.', '`COUNT(*)` gives 1 to those with no order, as they have a row of `NULL`.')),
    Q(B('طلب له 3 أسطر ودفعتان. تربط الثلاثة ثم `SUM(payments.amount)`. ما الناتج؟', 'An order has 3 lines and 2 payments. You join all three, and take `SUM(payments.amount)`. What do you get?'), [B('ثلاثة أضعاف المدفوع', 'Three times what was paid'), B('المدفوع الصحيح', 'What was really paid'), B('ضعفا المدفوع', 'Twice what was paid'), B('خطأ من القاعدة', 'An error from the database')], B('كل دفعة تتكرر مع كل سطر. لخص كل جدول وحده في `WITH` ثم اربط.', 'Each payment repeats with each line. Sum up each table alone in a `WITH`, and then join.')),
    Q(B('`LEFT JOIN orders o ... WHERE o.status = \'paid\'`. أين ذهب من لا طلب له؟', '`LEFT JOIN orders o ... WHERE o.status = \'paid\'`. Where did those with no order go?'), [B('حذفتهم `WHERE` لأنها `NULL`', '`WHERE` dropped them, as it is `NULL`'), B('لم يأخذهم `LEFT JOIN` من البداية', 'The `LEFT JOIN` never took them'), B('هم في آخر الناتج بعد البقية', 'They are at the end of the result'), B('يظهرون بحالة `paid` خطأ', 'They show as `paid` by mistake')], B('انقل الشرط إلى `ON`، فيبقون في الناتج بصفر.', 'Move the condition into the `ON`, and they stay in the result with a zero.')),
    Q(B('ما أسلم شرط لطلبات يناير، والعمود فيه يوم وساعة؟', 'What is the safest condition for the orders of January, when the column has a day and an hour?'), [B('`at >= \'2027-01-01\' AND at < \'2027-02-01\'`', '`at >= \'2027-01-01\' AND at < \'2027-02-01\'`'), B('`at BETWEEN \'2027-01-01\' AND \'2027-01-31\'`', '`at BETWEEN \'2027-01-01\' AND \'2027-01-31\'`'), B('`at > \'2027-01-01\' AND at < \'2027-01-31\'`', '`at > \'2027-01-01\' AND at < \'2027-01-31\'`'), B('`at LIKE \'%-01-%\'`، فهي تأخذ الشهر كله', '`at LIKE \'%-01-%\'`, as it takes the whole month')], B('الثانية تفقد اليوم 31 كله تقريباً، والرابعة تأخذ يناير من كل سنة.', 'The second loses nearly all of the 31st, and the fourth takes the January of each year.')),
    T(B('أي كلمة تعطي خطوة في السؤال اسماً تستعمله بعدها؟', 'Which word gives a step of the question a name that you use after it?'), ['WITH', 'with'], B('كالمتغير في بايثون. واسمها الكامل common table expression.', 'It is like a variable in Python. Its full name is a common table expression.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\nprint(db.execute("SELECT SUM(n) FROM t").fetchone()[0])\n```', 'What does this code print?\n\n```\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\nprint(db.execute("SELECT SUM(n) FROM t").fetchone()[0])\n```'), ['None', 'none'], B('مجموع لا شيء `NULL`. و`COALESCE(SUM(n), 0)` تعطي الصفر.', 'The sum of nothing is `NULL`. `COALESCE(SUM(n), 0)` gives the zero.'), {}, 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (n INTEGER)")\nprint(db.execute("SELECT SUM(n) FROM t").fetchone()[0])'),
    O(B('رتّب ما تعمله القاعدة بالسؤال.', 'Put in order what the database does with a question.'), [B('`FROM` و`JOIN`', '`FROM` and `JOIN`'), B('`WHERE`', '`WHERE`'), B('`GROUP BY`', '`GROUP BY`'), B('`HAVING`', '`HAVING`'), B('`ORDER BY` ثم `LIMIT`', '`ORDER BY`, and then `LIMIT`')], B('ولهذا لا يعرف `WHERE` المجموع، ويعرفه `HAVING`.', 'This is why `WHERE` does not know the sum, and `HAVING` does.'))
  ]
};
