// Code exercise of Python week 45 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في خط النشر يُحدَّد رقم الإصدار من رسائل الالتزامات. اكتب `bump(version, commits)`: إذا كان في أي رسالة `BREAKING` يزيد الرقم الأول، وإلا إذا بدأت رسالة بـ `feat:` يزيد الأوسط، وإلا يزيد الأخير. الأرقام التي على يمين المزاد تصير صفراً.',
  'A release pipeline picks the version from the commit messages. Write `bump(version, commits)`: any message containing `BREAKING` raises the first number, else one starting with `feat:` raises the middle one, else the last one. Numbers to the right of the raised one become zero.'),
starter: `def bump(version, commits):
    major, minor, patch = version.split(".")
    return version
`,
check: { test: `assert bump("1.4.2", ["fix: typo"]) == "1.4.3", "patch"
assert bump("1.4.2", ["fix: a", "feat: b"]) == "1.5.0", "minor"
assert bump("1.4.2", ["feat: b", "refactor!: BREAKING change"]) == "2.0.0", "major"
assert bump("0.9.9", []) == "0.9.10", "numbers, not text"` },
hints: [B('حوّل الأجزاء إلى أعداد بـ `int` قبل الزيادة.', 'Turn the parts into numbers with `int` before adding.'), B('استخدم `any(...)` للبحث في كل الرسائل.', 'Use `any(...)` to look through the messages.')],
solution: `def bump(version, commits):
    major, minor, patch = (int(p) for p in version.split("."))
    if any("BREAKING" in c for c in commits):
        return f"{major + 1}.0.0"
    if any(c.startswith("feat:") for c in commits):
        return f"{major}.{minor + 1}.0"
    return f"{major}.{minor}.{patch + 1}"
`
} ];
