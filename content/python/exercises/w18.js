// Code exercise of Python week 18 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في قاعدة البيانات `db` جدول `orders(customer, amount)`. اكتب الدالة `top_customers(db, minimum)` التي تعيد قائمة `(customer, total)` لمن مجموعه لا يقل عن `minimum`، مرتبة من الأكبر. مرّر القيمة بعلامة `?`.',
  'The database `db` has a table `orders(customer, amount)`. Write `top_customers(db, minimum)` returning a list of `(customer, total)` for totals of at least `minimum`, biggest first. Pass the value with a `?`.'),
starter: `import sqlite3

def top_customers(db, minimum):
    return db.execute("SELECT customer, amount FROM orders").fetchall()
`,
check: { test: `import sqlite3
_db = sqlite3.connect(":memory:")
_db.execute("CREATE TABLE orders(customer TEXT, amount REAL)")
_db.executemany("INSERT INTO orders VALUES (?, ?)", [("Ali", 50), ("Mona", 200), ("Ali", 100), ("Omar", 20)])
assert top_customers(_db, 100) == [("Mona", 200), ("Ali", 150)], str(top_customers(_db, 100))
assert top_customers(_db, 500) == [], "nobody"` },
hints: [B('استخدم `GROUP BY customer` مع `SUM(amount)`.', 'Use `GROUP BY customer` with `SUM(amount)`.'), B('الشرط على المجموع يُكتب بعد `HAVING` وليس `WHERE`.', 'A condition on the sum goes in `HAVING`, not `WHERE`.')],
solution: `import sqlite3

def top_customers(db, minimum):
    sql = """SELECT customer, SUM(amount) AS total FROM orders
             GROUP BY customer HAVING total >= ? ORDER BY total DESC"""
    return db.execute(sql, (minimum,)).fetchall()
`
} ];
