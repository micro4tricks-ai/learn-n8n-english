// Code exercise of Python week 25 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب المزخرف `retry(times)`: يعيد تنفيذ الدالة عند حدوث استثناء حتى `times` محاولات في المجموع، ويرفع الاستثناء الأخير إذا فشلت كلها، ويحافظ على اسم الدالة.',
  'Write the decorator `retry(times)`: run the function again when it raises, up to `times` attempts in all, raise the last exception when every attempt fails, and keep the function’s name.'),
starter: `from functools import wraps

def retry(times):
    def decorate(func):
        return func
    return decorate
`,
check: { test: `_calls = []
@retry(3)
def flaky():
    _calls.append(1)
    if len(_calls) < 3:
        raise RuntimeError("not yet")
    return "ok"
assert flaky() == "ok" and len(_calls) == 3, "third attempt succeeds"
assert flaky.__name__ == "flaky", "keep the name with @wraps"
_n = []
@retry(2)
def broken():
    _n.append(1)
    raise ValueError("always")
try:
    broken()
except ValueError:
    pass
else:
    raise AssertionError("the last error must be raised")
assert len(_n) == 2, "exactly 2 attempts"` },
hints: [B('داخل `decorate` اكتب دالة `wrapper(*args, **kwargs)` وفوقها `@wraps(func)`.', 'Inside `decorate` write `wrapper(*args, **kwargs)` with `@wraps(func)` on it.'), B('حلقة على `range(times)` فيها `try` و`return`؛ وفي المحاولة الأخيرة استخدم `raise`.', 'Loop over `range(times)` with `try` and `return`; on the last attempt use `raise`.')],
solution: `from functools import wraps

def retry(times):
    def decorate(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try:
                    return func(*args, **kwargs)
                except Exception:
                    if attempt == times - 1:
                        raise
        return wrapper
    return decorate
`
} ];
