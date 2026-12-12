// Code exercise of Python week 29 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('قلّد `merge` في pandas مع التحقق. اكتب الدالة `left_join(orders, customers)`: أضف لكل طلب اسم العميل `name` حسب `customer_id` (أو `None` إن لم يوجد). إذا تكرر `id` في جدول العملاء فارفع `ValueError`.',
  'Mimic a checked pandas `merge`. Write `left_join(orders, customers)`: add the customer’s `name` to each order by `customer_id` (`None` when unknown). Raise `ValueError` when an `id` repeats in the customers table.'),
starter: `def left_join(orders, customers):
    return orders
`,
check: { test: `_o = [{"id": 1, "customer_id": 7}, {"id": 2, "customer_id": 8}]
_c = [{"id": 7, "name": "Mona"}]
assert left_join(_o, _c) == [{"id": 1, "customer_id": 7, "name": "Mona"}, {"id": 2, "customer_id": 8, "name": None}], "left join"
assert _o[0] == {"id": 1, "customer_id": 7}, "do not change the input rows"
try:
    left_join(_o, _c + _c)
except ValueError:
    pass
else:
    raise AssertionError("duplicate customer id -> ValueError")` },
hints: [B('ابنِ قاموساً `id -> name`، وافحص التكرار أثناء بنائه.', 'Build an `id -> name` dict and check for repeats while building it.'), B('أنشئ صفاً جديداً: `{**order, "name": names.get(order["customer_id"])}`.', 'Make a new row: `{**order, "name": names.get(order["customer_id"])}`.')],
solution: `def left_join(orders, customers):
    names = {}
    for c in customers:
        if c["id"] in names:
            raise ValueError("duplicate id")
        names[c["id"]] = c["name"]
    return [{**o, "name": names.get(o["customer_id"])} for o in orders]
`
} ];
