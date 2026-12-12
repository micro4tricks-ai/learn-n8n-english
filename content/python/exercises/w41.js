// Code exercise of Python week 41 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('سلّم من `n` درجة تصعده بخطوة أو خطوتين. اكتب الدالة `ways(n)` التي تعيد عدد الطرق. يجب أن تعمل بسرعة حتى مع `n = 90`، فلا تحسب الحالة نفسها مرتين.',
  'A staircase of `n` steps is climbed one or two steps at a time. Write `ways(n)` returning the number of ways. It must be fast even for `n = 90`, so never compute the same case twice.'),
starter: `from functools import lru_cache

def ways(n):
    return 0
`,
check: { test: `assert [ways(n) for n in (0, 1, 2, 3, 4)] == [1, 1, 2, 3, 5], "small cases"
assert ways(90) == 4660046610375530309, "n = 90"` },
hints: [B('عدد طرق `n` = طرق `n - 1` + طرق `n - 2`.', 'The ways for `n` are those for `n - 1` plus those for `n - 2`.'), B('ضع `@lru_cache(maxsize=None)` فوق الدالة، أو استخدم حلقة بمتغيرين.', 'Put `@lru_cache(maxsize=None)` on the function, or loop with two variables.')],
solution: `def ways(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a
`
} ];
