// Code exercise of Python week 21 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('هذا هو التحقق الذي يؤديه Pydantic في FastAPI. اكتب الدالة `validate_order(data)` التي تعيد `(status, body)`: الحالة 201 مع `{"total": ...}` إذا كان `qty` عدداً صحيحاً موجباً و`price` رقماً موجباً، وإلا 422 مع `{"errors": [...]}` فيها أسماء الحقول الخاطئة.',
  'This is the checking Pydantic does in FastAPI. Write `validate_order(data)` returning `(status, body)`: 201 with `{"total": ...}` when `qty` is a positive integer and `price` a positive number, otherwise 422 with `{"errors": [...]}` naming the bad fields.'),
starter: `def validate_order(data):
    return 201, {"total": data["qty"] * data["price"]}
`,
check: { test: `assert validate_order({"qty": 2, "price": 10}) == (201, {"total": 20}), "valid order"
assert validate_order({"qty": 0, "price": 10}) == (422, {"errors": ["qty"]}), "qty 0"
assert validate_order({"qty": "2", "price": -1}) == (422, {"errors": ["qty", "price"]}), "both wrong"
assert validate_order({}) == (422, {"errors": ["qty", "price"]}), "missing fields"` },
hints: [B('`data.get("qty")` لا ترفع خطأ عند غياب الحقل.', '`data.get("qty")` does not fail when the field is missing.'), B('استخدم `isinstance` للتحقق من النوع قبل المقارنة بالصفر.', 'Use `isinstance` to check the type before comparing with zero.')],
solution: `def validate_order(data):
    errors = []
    qty, price = data.get("qty"), data.get("price")
    if not isinstance(qty, int) or qty <= 0:
        errors.append("qty")
    if not isinstance(price, (int, float)) or price <= 0:
        errors.append("price")
    if errors:
        return 422, {"errors": errors}
    return 201, {"total": qty * price}
`
} ];
