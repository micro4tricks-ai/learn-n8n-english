// Code exercise of Python week 32 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `quality_gate(rows)` التي تعيد `(good, quarantine)`. الصف سليم إذا كان `email` يحوي `@`، و`amount` رقماً غير سالب، و`id` لم يظهر من قبل. أضف إلى كل صف مرفوض المفتاح `reasons`: قائمة بأسماء الحقول الخاطئة بهذا الترتيب `id` ثم `email` ثم `amount`.',
  'Write `quality_gate(rows)` returning `(good, quarantine)`. A row is good when `email` contains `@`, `amount` is a number that is not negative, and `id` has not appeared before. Give each rejected row a `reasons` list naming the bad fields in the order `id`, `email`, `amount`.'),
starter: `def quality_gate(rows):
    return rows, []
`,
check: { test: `_r = [{"id": 1, "email": "a@x.com", "amount": 5}, {"id": 1, "email": "b@x.com", "amount": 1}, {"id": 2, "email": "bad", "amount": -3}, {"id": 3, "email": "c@x.com", "amount": "7"}]
_g, _q = quality_gate(_r)
assert _g == [_r[0]], "one good row"
assert [x["reasons"] for x in _q] == [["id"], ["email", "amount"], ["amount"]], str(_q)
assert len(_g) + len(_q) == len(_r), "no row is lost"` },
hints: [B('احتفظ بمجموعة `seen` للمعرفات.', 'Keep a `seen` set of ids.'), B('اجمع الأسباب في قائمة، وإذا كانت فارغة فالصف سليم.', 'Collect the reasons in a list; an empty list means the row is good.')],
solution: `def quality_gate(rows):
    good, quarantine, seen = [], [], set()
    for row in rows:
        reasons = []
        if row["id"] in seen:
            reasons.append("id")
        seen.add(row["id"])
        if "@" not in row["email"]:
            reasons.append("email")
        if not isinstance(row["amount"], (int, float)) or row["amount"] < 0:
            reasons.append("amount")
        if reasons:
            quarantine.append({**row, "reasons": reasons})
        else:
            good.append(row)
    return good, quarantine
`
} ];
