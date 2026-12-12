// Code exercise of Python week 48 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('مشروع صغير كامل: اكتب `invoice_report(csv_text, db)`: اقرأ CSV أعمدته `invoice,customer,amount`، وتجاهل الصفوف التي مبلغها ليس رقماً موجباً، وأدخل السليم في جدول `invoices(invoice TEXT PRIMARY KEY, customer TEXT, amount REAL)` دون تكرار رقم الفاتورة، ثم أعد قاموساً `عميل -> مجموع` من قاعدة البيانات. تشغيلها مرتين لا يغيّر النتيجة.',
  'A small complete project: write `invoice_report(csv_text, db)`: read CSV with the columns `invoice,customer,amount`, skip rows whose amount is not a positive number, insert the good ones into `invoices(invoice TEXT PRIMARY KEY, customer TEXT, amount REAL)` without repeating an invoice number, then return a dict `customer -> total` from the database. Running it twice changes nothing.'),
starter: `import csv, io, sqlite3

def invoice_report(csv_text, db):
    db.execute("CREATE TABLE IF NOT EXISTS invoices(invoice TEXT PRIMARY KEY, customer TEXT, amount REAL)")
    return {}
`,
check: { test: `import sqlite3
_db = sqlite3.connect(":memory:")
_t = "invoice,customer,amount\\nF1,Mona,100\\nF2,Ali,abc\\nF3,Ali,40\\nF1,Mona,100\\nF4,Mona,-5\\nF5,Mona,20\\n"
_want = {"Ali": 40.0, "Mona": 120.0}
assert invoice_report(_t, _db) == _want, str(invoice_report(_t, _db))
assert invoice_report(_t, _db) == _want, "idempotent"
assert _db.execute("SELECT COUNT(*) FROM invoices").fetchone()[0] == 3, "3 rows stored"` },
hints: [B('`INSERT OR IGNORE` يتجاهل رقم الفاتورة المكرر.', '`INSERT OR IGNORE` skips a repeated invoice number.'), B('النتيجة من `SELECT customer, SUM(amount) FROM invoices GROUP BY customer`، ثم `dict(...)`.', 'The result comes from `SELECT customer, SUM(amount) FROM invoices GROUP BY customer`, then `dict(...)`.')],
solution: `import csv, io, sqlite3

def invoice_report(csv_text, db):
    db.execute("CREATE TABLE IF NOT EXISTS invoices(invoice TEXT PRIMARY KEY, customer TEXT, amount REAL)")
    with db:
        for row in csv.DictReader(io.StringIO(csv_text)):
            try:
                amount = float(row["amount"])
            except ValueError:
                continue
            if amount > 0:
                db.execute("INSERT OR IGNORE INTO invoices VALUES (?, ?, ?)", (row["invoice"], row["customer"], amount))
    return dict(db.execute("SELECT customer, SUM(amount) FROM invoices GROUP BY customer"))
`
} ];
