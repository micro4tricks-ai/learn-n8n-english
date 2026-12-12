// Code exercise of Python week 43 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اختبارات الخصائص تتحقق من أن `decode(encode(s)) == s` لأي نص. اكتب `encode(s)` التي تعيد قائمة أزواج `(حرف, عدد)` للتكرارات المتتالية، و`decode(pairs)` التي تعكسها.',
  'Property tests check that `decode(encode(s)) == s` for any text. Write `encode(s)` returning a list of `(char, count)` pairs for runs of the same character, and `decode(pairs)` that reverses it.'),
starter: `def encode(s):
    return [(c, 1) for c in s]

def decode(pairs):
    return ""
`,
check: { test: `import random
assert encode("aaab") == [("a", 3), ("b", 1)], str(encode("aaab"))
assert encode("") == [], "empty"
assert encode("abba") == [("a", 1), ("b", 2), ("a", 1)], "runs, not totals"
random.seed(1)
for _ in range(200):
    _s = "".join(random.choice("aab ") for _ in range(random.randint(0, 20)))
    assert decode(encode(_s)) == _s, "round trip failed for " + repr(_s)` },
hints: [B('`itertools.groupby` يجمع الأحرف المتتالية المتشابهة.', '`itertools.groupby` groups equal neighbouring characters.'), B('في `decode`: `"".join(c * n for c, n in pairs)`.', 'In `decode`: `"".join(c * n for c, n in pairs)`.')],
solution: `from itertools import groupby

def encode(s):
    return [(char, len(list(run))) for char, run in groupby(s)]

def decode(pairs):
    return "".join(char * count for char, count in pairs)
`
} ];
