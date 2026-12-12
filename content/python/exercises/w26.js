// Code exercise of Python week 26 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب مدير السياق `transaction(data)` للقاموس `data`: إذا انتهت كتلة `with` بسلام تبقى التغييرات، وإذا حدث استثناء يعود القاموس كما كان ويستمر الاستثناء في الصعود.',
  'Write the context manager `transaction(data)` for a dict: when the `with` block ends normally the changes stay; when it raises, the dict goes back to what it was and the exception keeps going.'),
starter: `from contextlib import contextmanager

@contextmanager
def transaction(data):
    yield data
`,
check: { test: `_d = {"a": 1}
with transaction(_d) as t:
    t["b"] = 2
assert _d == {"a": 1, "b": 2}, "changes stay"
try:
    with transaction(_d) as t:
        t["a"] = 99
        del t["b"]
        raise KeyError("boom")
except KeyError:
    pass
else:
    raise AssertionError("the exception must not be swallowed")
assert _d == {"a": 1, "b": 2}, "rolled back: " + str(_d)` },
hints: [B('خذ نسخة قبل `yield`: `backup = dict(data)`.', 'Take a copy before `yield`: `backup = dict(data)`.'), B('ضع `yield` داخل `try`، وفي `except` أفرغ القاموس `clear()` ثم `update(backup)` ثم `raise`.', 'Put `yield` in `try`; in `except`, `clear()` the dict, `update(backup)` and `raise`.')],
solution: `from contextlib import contextmanager

@contextmanager
def transaction(data):
    backup = dict(data)
    try:
        yield data
    except BaseException:
        data.clear()
        data.update(backup)
        raise
`
} ];
