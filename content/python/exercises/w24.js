// Code exercise of Python week 24 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب الدالة `load_settings(env)` التي تقرأ إعدادات التطبيق من قاموس متغيرات البيئة: `DATABASE_URL` إلزامي (وإلا `ValueError` تذكر اسمه)، و`PORT` رقم افتراضيه 8000، و`DEBUG` صحيح فقط إذا كانت قيمته `1` أو `true` بأي حالة أحرف. أعد قاموساً مفاتيحه `database_url` و`port` و`debug`.',
  'Write `load_settings(env)` that reads the app’s settings from a dict of environment variables: `DATABASE_URL` is required (otherwise a `ValueError` naming it), `PORT` is a number, 8000 by default, and `DEBUG` is true only for `1` or `true` in any case. Return a dict with `database_url`, `port` and `debug`.'),
starter: `def load_settings(env):
    return {"database_url": env.get("DATABASE_URL"), "port": env.get("PORT"), "debug": bool(env.get("DEBUG"))}
`,
check: { test: `assert load_settings({"DATABASE_URL": "db"}) == {"database_url": "db", "port": 8000, "debug": False}, "defaults"
assert load_settings({"DATABASE_URL": "db", "PORT": "80", "DEBUG": "TRUE"}) == {"database_url": "db", "port": 80, "debug": True}, "values"
assert load_settings({"DATABASE_URL": "db", "DEBUG": "0"})["debug"] is False, "DEBUG=0 is false"
try:
    load_settings({})
except ValueError as e:
    assert "DATABASE_URL" in str(e), "name the missing variable"
else:
    raise AssertionError("missing DATABASE_URL -> ValueError")` },
hints: [B('كل متغيرات البيئة نصوص، و`bool("0")` صحيحة!', 'Every environment variable is text, and `bool("0")` is true!'), B('`env.get("DEBUG", "").lower() in ("1", "true")`.', '`env.get("DEBUG", "").lower() in ("1", "true")`.')],
solution: `def load_settings(env):
    url = env.get("DATABASE_URL")
    if not url:
        raise ValueError("DATABASE_URL is missing")
    return {"database_url": url,
            "port": int(env.get("PORT", "8000")),
            "debug": env.get("DEBUG", "").lower() in ("1", "true")}
`
} ];
