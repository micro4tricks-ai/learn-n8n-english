// Code exercise of Python week 33 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في أتمتة المتصفح تنتظر حتى يصبح العنصر جاهزاً. اكتب الدالة `wait_until(check, attempts, pause)`: تستدعي `check()` حتى تعيد قيمة صادقة فتعيدها، وتستدعي `pause()` بين كل محاولتين، وبعد `attempts` محاولات ترفع `TimeoutError`.',
  'In browser automation you wait until an element is ready. Write `wait_until(check, attempts, pause)`: call `check()` until it returns a truthy value and return it, calling `pause()` between attempts, and raise `TimeoutError` after `attempts` attempts.'),
starter: `def wait_until(check, attempts, pause):
    return check()
`,
check: { test: `_values = iter([None, "", "button"])
_p = []
assert wait_until(lambda: next(_values), 5, lambda: _p.append(1)) == "button", "returns the value"
assert len(_p) == 2, "pause only between attempts"
_p.clear()
try:
    wait_until(lambda: False, 3, lambda: _p.append(1))
except TimeoutError:
    pass
else:
    raise AssertionError("TimeoutError expected")
assert len(_p) == 2, "3 attempts, 2 pauses"` },
hints: [B('حلقة `for i in range(attempts)`، وارجع بمجرد أن تكون النتيجة صادقة.', 'Loop `for i in range(attempts)` and return as soon as the result is truthy.'), B('لا تنتظر بعد المحاولة الأخيرة: `if i < attempts - 1: pause()`.', 'Do not pause after the last attempt: `if i < attempts - 1: pause()`.')],
solution: `def wait_until(check, attempts, pause):
    for i in range(attempts):
        value = check()
        if value:
            return value
        if i < attempts - 1:
            pause()
    raise TimeoutError("element not ready")
`
} ];
