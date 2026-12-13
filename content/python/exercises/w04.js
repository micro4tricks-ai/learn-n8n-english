// Code exercise of Python week 4 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('من قائمة الدرجات `scores` أنشئ قائمة `passed` فيها الدرجات التي لا تقل عن 50، مرتبة من الأكبر إلى الأصغر. لا تغيّر القائمة الأصلية.',
  'From the list `scores`, make a list `passed` with the scores of 50 or more, sorted from high to low. Do not change the original list.'),
starter: `scores = [72, 45, 90, 50, 38, 66]
passed = []
`,
check: { test: `assert passed == [90, 72, 66, 50], "passed = " + str(passed)
assert scores == [72, 45, 90, 50, 38, 66], "scores must stay unchanged"` },
hints: [B('استخدم list comprehension مع شرط `if`.', 'Use a list comprehension with an `if`.'), B('الدالة `sorted(..., reverse=True)` تعيد قائمة جديدة مرتبة تنازلياً.', '`sorted(..., reverse=True)` returns a new list, high to low.')],
solution: `scores = [72, 45, 90, 50, 38, 66]
passed = sorted([s for s in scores if s >= 50], reverse=True)
`
} ];
