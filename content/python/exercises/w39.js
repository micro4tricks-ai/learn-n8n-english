// Code exercise of Python week 39 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `scores(expected, predicted, label)` التي تقيّم مصنّفاً: أعد `(precision, recall)` للفئة `label`، كلٌّ مقرب إلى منزلتين، و0 إذا كان المقام صفراً.',
  'Write `scores(expected, predicted, label)` to evaluate a classifier: return `(precision, recall)` for the class `label`, each rounded to 2 places, 0 when the denominator is zero.'),
starter: `def scores(expected, predicted, label):
    right = sum(e == p for e, p in zip(expected, predicted))
    return right / len(expected), right / len(expected)
`,
check: { test: `_e = ["spam", "spam", "ok", "ok", "spam"]
_p = ["spam", "ok", "spam", "ok", "ok"]
assert scores(_e, _p, "spam") == (0.5, 0.33), str(scores(_e, _p, "spam"))
assert scores(_e, _p, "none") == (0, 0), "unknown label"` },
hints: [B('الإيجابي الصحيح: المتوقع والناتج كلاهما `label`.', 'A true positive: both the expected and the predicted are `label`.'), B('`precision` تقسم على عدد ما صنّفه `label`، و`recall` على عدد ما هو `label` فعلاً.', '`precision` divides by how many were predicted `label`, `recall` by how many really are.')],
solution: `def scores(expected, predicted, label):
    tp = sum(e == label and p == label for e, p in zip(expected, predicted))
    said = predicted.count(label)
    real = expected.count(label)
    return (round(tp / said, 2) if said else 0, round(tp / real, 2) if real else 0)
`
} ];
