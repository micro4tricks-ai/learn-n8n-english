// Code exercise of Python week 47 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `summarize(lines)` لسجلات JSON، سطر لكل طلب فيه `status` و`ms`. أعد قاموساً فيه `count`، و`error_rate` (نسبة الحالات 500 فما فوق، مقربة إلى منزلتين)، و`p95` (القيمة في الموضع `ceil(0.95 * count)` بعد الترتيب، والعدّ من 1). تجاهل الأسطر التي ليست JSON.',
  'Write `summarize(lines)` for JSON logs, one request per line with `status` and `ms`. Return a dict with `count`, `error_rate` (the share with status 500 or above, 2 places) and `p95` (the value at position `ceil(0.95 * count)` after sorting, counting from 1). Ignore lines that are not JSON.'),
starter: `import json, math

def summarize(lines):
    return {"count": len(lines), "error_rate": 0, "p95": 0}
`,
check: { test: `import json
_l = [json.dumps({"status": 500 if i in (3, 7) else 200, "ms": i * 10}) for i in range(20, 0, -1)] + ["started up", ""]
assert summarize(_l) == {"count": 20, "error_rate": 0.1, "p95": 190}, str(summarize(_l))
assert summarize([]) == {"count": 0, "error_rate": 0, "p95": 0}, "no requests"` },
hints: [B('اجمع السجلات الصالحة أولاً داخل `try` مع `ValueError`.', 'Collect the valid records first, with `try` and `ValueError`.'), B('`sorted(times)[math.ceil(0.95 * n) - 1]`، وانتبه لحالة القائمة الفارغة.', '`sorted(times)[math.ceil(0.95 * n) - 1]`; mind the empty case.')],
solution: `import json, math

def summarize(lines):
    records = []
    for line in lines:
        try:
            records.append(json.loads(line))
        except ValueError:
            pass
    n = len(records)
    if not n:
        return {"count": 0, "error_rate": 0, "p95": 0}
    times = sorted(r["ms"] for r in records)
    errors = sum(r["status"] >= 500 for r in records)
    return {"count": n, "error_rate": round(errors / n, 2), "p95": times[math.ceil(0.95 * n) - 1]}
`
} ];
