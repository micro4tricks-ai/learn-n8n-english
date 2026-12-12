// Code exercise of Python week 15 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('بيانات n8n تأتي غالباً قائمة عناصر بالشكل `{"json": {...}}`. اكتب الدالة `to_items(records)` التي تغلّف كل قاموس بهذا الشكل، ثم تحوّل القائمة كلها إلى نص JSON.',
  'n8n data usually comes as a list of items shaped like `{"json": {...}}`. Write `to_items(records)` that wraps each dict this way and returns the whole list as JSON text.'),
starter: `import json

def to_items(records):
    return str(records)
`,
check: { test: `import json
_r = to_items([{"name": "Mona", "active": True, "note": None}])
assert json.loads(_r) == [{"json": {"name": "Mona", "active": True, "note": None}}], "valid JSON items: " + _r
assert json.loads(to_items([])) == [], "empty list"` },
hints: [B('ابنِ القائمة أولاً: `[{"json": r} for r in records]`.', 'Build the list first: `[{"json": r} for r in records]`.'), B('الدالة `json.dumps` تحوّل `True` إلى `true` و`None` إلى `null`، أما `str` فلا.', '`json.dumps` turns `True` into `true` and `None` into `null`; `str` does not.')],
solution: `import json

def to_items(records):
    return json.dumps([{"json": r} for r in records])
`
} ];
