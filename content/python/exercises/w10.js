// Code exercise of Python week 10 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `find_phones(text)`: تعيد قائمة أرقام الهواتف المصرية المحمولة في النص (11 رقماً تبدأ بـ `010` أو `011` أو `012` أو `015`). قد توجد مسافات أو شرطات داخل الرقم، فاحذفها من الناتج.',
  'Write `find_phones(text)`: return the Egyptian mobile numbers in the text (11 digits starting with `010`, `011`, `012` or `015`). A number may contain spaces or dashes; remove them in the result.'),
starter: `import re

def find_phones(text):
    return []
`,
check: { test: `assert find_phones("Call 01012345678 or 012-3456-7890.") == ["01012345678", "01234567890"], "two numbers"
assert find_phones("Order 01312345678 and 123456") == [], "no mobile numbers"
assert find_phones("WhatsApp: 015 1111 2222") == ["01511112222"], "spaces"` },
hints: [B('النمط `01[0125]` يطابق بداية الرقم.', 'The pattern `01[0125]` matches the start of a number.'), B('بعدها ثمانية أرقام، قبل كل منها مسافة أو شرطة اختيارية: `(?:[ -]?\\d){8}`.', 'Then eight digits, each with an optional space or dash before it: `(?:[ -]?\\d){8}`.')],
solution: `import re

def find_phones(text):
    found = re.findall(r"01[0125](?:[ -]?\\d){8}", text)
    return [re.sub(r"[ -]", "", number) for number in found]
`
} ];
