// Code exercise of Python week 7 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `days_between(a, b)` التي تأخذ تاريخين بالشكل `2026-01-31` وتعيد عدد الأيام بينهما (موجباً دائماً). استخدم مكتبة `datetime`.',
  'Write `days_between(a, b)`: it takes two dates written like `2026-01-31` and returns the number of days between them (never negative). Use the `datetime` module.'),
starter: `from datetime import date

def days_between(a, b):
    pass
`,
check: { test: `assert days_between("2026-01-01", "2026-01-31") == 30, "January -> 30"
assert days_between("2026-03-01", "2026-02-01") == 28, "order must not matter"
assert days_between("2028-02-28", "2028-03-01") == 2, "2028 is a leap year"` },
hints: [B('`date.fromisoformat("2026-01-31")` تحوّل النص إلى تاريخ.', '`date.fromisoformat("2026-01-31")` turns the text into a date.'), B('طرح تاريخين يعطي فرقاً له الخاصية `.days`، و`abs` تزيل الإشارة السالبة.', 'Subtracting two dates gives a difference with `.days`; `abs` drops the minus sign.')],
solution: `from datetime import date

def days_between(a, b):
    return abs((date.fromisoformat(b) - date.fromisoformat(a)).days)
`
} ];
