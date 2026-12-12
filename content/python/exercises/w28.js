// Code exercise of Python week 28 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `newest(versions)` التي تعيد أحدث إصدار من قائمة مثل `["1.9.0", "1.10.2"]`. المقارنة بالأرقام لا بالنصوص.',
  'Write `newest(versions)` returning the latest version from a list such as `["1.9.0", "1.10.2"]`. Compare numbers, not text.'),
starter: `def newest(versions):
    return max(versions)
`,
check: { test: `assert newest(["1.9.0", "1.10.2", "1.2.11"]) == "1.10.2", "1.10 is newer than 1.9"
assert newest(["2.0.0", "10.0.0"]) == "10.0.0", "10 > 2"
assert newest(["0.1.0"]) == "0.1.0", "single"` },
hints: [B('الدالة `max` تقبل `key=`.', '`max` accepts `key=`.'), B('حوّل كل إصدار إلى صف أرقام: `tuple(int(p) for p in v.split("."))`.', 'Turn each version into a tuple of numbers: `tuple(int(p) for p in v.split("."))`.')],
solution: `def newest(versions):
    return max(versions, key=lambda v: tuple(int(p) for p in v.split(".")))
`
} ];
