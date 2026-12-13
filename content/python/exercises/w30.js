// Code exercise of Python week 30 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('الجدول `stock(sku TEXT PRIMARY KEY, qty INTEGER)`. اكتب الدالة `add_stock(db, rows)`: لكل `(sku, qty)` أضف الصف، وإذا كان موجوداً فاجمع الكمية على القديمة، وكل ذلك في معاملة واحدة: إذا كانت أي كمية سالبة فارفع `ValueError` ولا يُحفظ شيء.',
  'The table is `stock(sku TEXT PRIMARY KEY, qty INTEGER)`. Write `add_stock(db, rows)`: insert each `(sku, qty)`, adding to the old quantity when it exists, all in one transaction: if any quantity is negative raise `ValueError` and save nothing.'),
starter: `import sqlite3

def add_stock(db, rows):
    for sku, qty in rows:
        db.execute("INSERT INTO stock VALUES (?, ?)", (sku, qty))
    db.commit()
`,
check: { test: `import sqlite3
_db = sqlite3.connect(":memory:")
_db.execute("CREATE TABLE stock(sku TEXT PRIMARY KEY, qty INTEGER)")
add_stock(_db, [("a", 5), ("b", 2)])
add_stock(_db, [("a", 3)])
assert _db.execute("SELECT * FROM stock ORDER BY sku").fetchall() == [("a", 8), ("b", 2)], "upsert"
try:
    add_stock(_db, [("c", 1), ("a", -1)])
except ValueError:
    pass
else:
    raise AssertionError("negative -> ValueError")
_db.rollback()
assert _db.execute("SELECT * FROM stock ORDER BY sku").fetchall() == [("a", 8), ("b", 2)], "nothing saved"` },
hints: [B('الصيغة: `INSERT ... ON CONFLICT(sku) DO UPDATE SET qty = qty + excluded.qty`.', 'The form is `INSERT ... ON CONFLICT(sku) DO UPDATE SET qty = qty + excluded.qty`.'), B('استخدم `with db:` فتُلغى المعاملة تلقائياً عند الاستثناء.', 'Use `with db:`; the transaction rolls back by itself on an exception.')],
solution: `import sqlite3

def add_stock(db, rows):
    with db:
        for sku, qty in rows:
            if qty < 0:
                raise ValueError("negative quantity")
            db.execute("INSERT INTO stock VALUES (?, ?) "
                       "ON CONFLICT(sku) DO UPDATE SET qty = qty + excluded.qty", (sku, qty))
`
} ];
