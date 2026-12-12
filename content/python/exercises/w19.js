// Code exercise of Python week 19 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('قبل pandas افهم فكرة `groupby`. اكتب الدالة `group_mean(rows, key, value)`: تأخذ قائمة قواميس وتعيد متوسط `value` لكل قيمة من `key`، وتتجاهل الصفوف التي قيمتها `None`.',
  'Before pandas, understand `groupby`. Write `group_mean(rows, key, value)`: take a list of dicts and return the mean of `value` for each `key`, skipping rows whose value is `None`.'),
starter: `def group_mean(rows, key, value):
    return {}
`,
check: { test: `_rows = [{"c": "a", "v": 10}, {"c": "b", "v": 5}, {"c": "a", "v": 20}, {"c": "b", "v": None}]
assert group_mean(_rows, "c", "v") == {"a": 15, "b": 5}, str(group_mean(_rows, "c", "v"))
assert group_mean([], "c", "v") == {}, "empty"` },
hints: [B('اجمع أولاً قائمة قيم لكل مجموعة: `groups.setdefault(k, []).append(v)`.', 'First collect a list of values per group: `groups.setdefault(k, []).append(v)`.'), B('ثم المتوسط `sum(v) / len(v)` لكل قائمة.', 'Then take `sum(v) / len(v)` of each list.')],
solution: `def group_mean(rows, key, value):
    groups = {}
    for row in rows:
        if row[value] is not None:
            groups.setdefault(row[key], []).append(row[value])
    return {name: sum(v) / len(v) for name, v in groups.items()}
`
} ];
