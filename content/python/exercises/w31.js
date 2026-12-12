// Code exercise of Python week 31 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('الاستخراج التزايدي: اكتب الدالة `extract_new(rows, watermark)` التي تعيد `(new_rows, new_watermark)`: الصفوف التي `updated` فيها أحدث من العلامة، مرتبة حسب `updated`، والعلامة الجديدة هي أحدث قيمة فيها (أو القديمة إن لم يوجد جديد).',
  'Incremental extraction: write `extract_new(rows, watermark)` returning `(new_rows, new_watermark)`: the rows whose `updated` is newer than the watermark, sorted by `updated`; the new watermark is the newest of them (or the old one when nothing is new).'),
starter: `def extract_new(rows, watermark):
    return rows, watermark
`,
check: { test: `_r = [{"id": 2, "updated": "2026-01-03"}, {"id": 1, "updated": "2026-01-01"}, {"id": 3, "updated": "2026-01-02"}]
_new, _w = extract_new(_r, "2026-01-01")
assert [x["id"] for x in _new] == [3, 2] and _w == "2026-01-03", "newer rows only, sorted"
assert extract_new(_r, _w) == ([], "2026-01-03"), "second run finds nothing"` },
hints: [B('تواريخ ISO تُقارن كنصوص مباشرة.', 'ISO dates compare correctly as text.'), B('بعد الترتيب تكون العلامة الجديدة `new[-1]["updated"]` إن كانت القائمة غير فارغة.', 'After sorting, the new watermark is `new[-1]["updated"]` when the list is not empty.')],
solution: `def extract_new(rows, watermark):
    new = sorted((r for r in rows if r["updated"] > watermark), key=lambda r: r["updated"])
    return new, (new[-1]["updated"] if new else watermark)
`
} ];
