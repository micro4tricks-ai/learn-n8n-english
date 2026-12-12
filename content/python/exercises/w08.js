// Code exercise of Python week 8 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `safe_number(text)`: تعيد الرقم العشري الموجود في النص، وإذا لم يكن النص رقماً تعيد `None` بدلاً من أن يتوقف البرنامج. تقبل أيضاً الفاصلة التي تفصل الآلاف مثل `1,250`.',
  'Write `safe_number(text)`: return the number in the text as a float, or `None` (without crashing) when it is not a number. It also accepts a thousands comma, as in `1,250`.'),
starter: `def safe_number(text):
    return float(text)
`,
check: { test: `assert safe_number("3.5") == 3.5, "3.5"
assert safe_number("1,250") == 1250.0, "1,250 -> 1250.0"
assert safe_number("abc") is None, "abc -> None"
assert safe_number("") is None, "empty -> None"
assert safe_number(None) is None, "None -> None"` },
hints: [B('ضع التحويل داخل `try` والتقط `ValueError`.', 'Put the conversion inside `try` and catch `ValueError`.'), B('القيمة `None` لا تملك `replace`، فالتقط `AttributeError` أيضاً.', '`None` has no `replace`, so catch `AttributeError` too.')],
solution: `def safe_number(text):
    try:
        return float(text.replace(",", ""))
    except (ValueError, AttributeError):
        return None
`
} ];
