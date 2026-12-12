// Code exercise of Python week 22 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في الدالة `median` أخطاء لا تظهر مع كل المدخلات. أصلحها: لا تعدّل القائمة الأصلية، ومع العدد الزوجي تعيد متوسط القيمتين في الوسط، ومع القائمة الفارغة ترفع `ValueError`.',
  'The function `median` has bugs that some inputs hide. Fix it: do not change the original list, average the two middle values for an even count, and raise `ValueError` for an empty list.'),
starter: `def median(numbers: list[float]) -> float:
    numbers.sort()
    return numbers[len(numbers) // 2]
`,
check: { test: `_n = [3, 1, 2]
assert median(_n) == 2, "odd count"
assert _n == [3, 1, 2], "the original list must not change"
assert median([4, 1, 3, 2]) == 2.5, "even count"
try:
    median([])
except ValueError:
    pass
else:
    raise AssertionError("empty list -> ValueError")` },
hints: [B('`sorted(numbers)` تعيد نسخة مرتبة.', '`sorted(numbers)` returns a sorted copy.'), B('إذا كان `len % 2 == 0` فخذ متوسط العنصرين `mid - 1` و`mid`.', 'When `len % 2 == 0`, average the items at `mid - 1` and `mid`.')],
solution: `def median(numbers: list[float]) -> float:
    if not numbers:
        raise ValueError("empty list")
    ordered = sorted(numbers)
    mid = len(ordered) // 2
    if len(ordered) % 2:
        return ordered[mid]
    return (ordered[mid - 1] + ordered[mid]) / 2
`
} ];
