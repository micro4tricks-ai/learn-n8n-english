// Code exercise of Python week 42 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('استبدل سلسلة `if` بنمط الاستراتيجية: عرّف القاموس `SHIPPING` من اسم الطريقة إلى دالة تأخذ الوزن: `standard` تكلف `20 + 2 * weight`، و`express` تكلف `50 + 5 * weight`، و`pickup` مجانية. ثم اكتب `cost(method, weight)` التي ترفع `ValueError` للطريقة المجهولة.',
  'Replace a chain of `if` with the strategy pattern: define the dict `SHIPPING` from method name to a function of the weight: `standard` costs `20 + 2 * weight`, `express` `50 + 5 * weight`, `pickup` is free. Then write `cost(method, weight)` that raises `ValueError` for an unknown method.'),
starter: `SHIPPING = {}

def cost(method, weight):
    return 0
`,
check: { test: `assert sorted(SHIPPING) == ["express", "pickup", "standard"], "three strategies"
assert (cost("standard", 5), cost("express", 5), cost("pickup", 5)) == (30, 75, 0), "prices"
SHIPPING["drone"] = lambda w: 99
assert cost("drone", 1) == 99, "a new strategy must work without changing cost()"
try:
    cost("ship", 1)
except ValueError:
    pass
else:
    raise AssertionError("unknown method -> ValueError")` },
hints: [B('القيم دوال: `"standard": lambda w: 20 + 2 * w`.', 'The values are functions: `"standard": lambda w: 20 + 2 * w`.'), B('`cost` تبحث في القاموس فقط: لا `if` لكل طريقة.', '`cost` only looks up the dict: no `if` per method.')],
solution: `SHIPPING = {
    "standard": lambda w: 20 + 2 * w,
    "express": lambda w: 50 + 5 * w,
    "pickup": lambda w: 0,
}

def cost(method, weight):
    if method not in SHIPPING:
        raise ValueError("unknown method: " + method)
    return SHIPPING[method](weight)
`
} ];
