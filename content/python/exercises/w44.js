// Code exercise of Python week 44 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('امنع هجوم اجتياز المسار. اكتب `safe_path(base, name)`: أعد المسار الكامل `str` إذا بقي داخل المجلد `base`، وإلا ارفع `ValueError`. استخدم `os.path.realpath` و`os.path.commonpath`.',
  'Stop path traversal. Write `safe_path(base, name)`: return the full path as `str` when it stays inside the folder `base`, otherwise raise `ValueError`. Use `os.path.realpath` and `os.path.commonpath`.'),
starter: `import os

def safe_path(base, name):
    return os.path.join(base, name)
`,
check: { test: `import os
import tempfile
_b = os.path.realpath(tempfile.mkdtemp())
assert safe_path(_b, "a.txt") == os.path.join(_b, "a.txt"), "normal file"
assert safe_path(_b, "sub/../a.txt") == os.path.join(_b, "a.txt"), "stays inside"
for _bad in ("../secret", "sub/../../secret", os.path.dirname(_b), "../" + os.path.basename(_b) + "-evil/x"):
    try:
        safe_path(_b, _bad)
    except ValueError:
        pass
    else:
        raise AssertionError("must refuse " + _bad)` },
hints: [B('حُلّ المسارين أولاً بـ `os.path.realpath`.', 'Resolve both paths first with `os.path.realpath`.'), B('مقارنة البداية بـ `startswith` تخدعها مجلدات مثل `base-evil`؛ استخدم `commonpath`.', '`startswith` is fooled by folders such as `base-evil`; use `commonpath`.')],
solution: `import os

def safe_path(base, name):
    root = os.path.realpath(base)
    path = os.path.realpath(os.path.join(root, name))
    if os.path.commonpath([root, path]) != root:
        raise ValueError("outside the folder")
    return path
`
} ];
