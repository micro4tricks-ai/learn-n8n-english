// Python week 10, day 3 — re.sub with group references and with a function, re.split, flags, compile, verbose patterns, redaction, lookahead.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (howto/regex, library/re).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('استبدل وقسّم واكتب نمطاً مقروءاً', 'Replace, split and write a readable pattern'),
  goal: B('تعيد ترتيب نص كامل في سطر واحد، وتخفي البيانات الشخصية، وتكتب نمطاً طويلاً يفهمه غيرك.',
    'Rearrange a whole text in one line, hide personal data, and write a long pattern that others understand.'),
  learn: [
    L(B('`re.sub`: ابحث واستبدل بالشكل', '`re.sub`: find and replace by shape'),
      B('`text.replace("a", "b")` تستبدل كلمة تعرفها. و`re.sub(pattern, new, text)` تستبدل كل ما له **الشكل**.\n\nوفي النص الجديد تستطيع أن تعيد أجزاء المطابقة: `\\1` أو `\\g<name>`. بها تقلب التاريخ من `09/03/2026` إلى `2026-03-09` في ملف كامل.\n\nوالأصل لا يتغير: النصوص ثابتة كما تعلمت، فاحفظ الناتج.\n\nو`count=1` تستبدل الأول فقط. و`re.subn` تعيد النص **وعدد** ما استُبدل، وهو رقم يستحق أن تطبعه: صفر يعني أن النمط لم يطابق شيئاً.\n\nوأشهر استعمال: `re.sub(r"\\s+", " ", text).strip()` توحّد كل المسافات.',
        '`text.replace("a", "b")` replaces a word you know. `re.sub(pattern, new, text)` replaces everything of a **shape**.\n\nIn the new text you can bring back parts of the match: `\\1` or `\\g<name>`. With them you turn the date `09/03/2026` into `2026-03-09` in a whole file.\n\nThe original does not change: texts are immutable, as you learned, so keep the result.\n\n`count=1` replaces only the first. `re.subn` returns the text **and the number** of replacements, a number worth printing: zero means that the pattern matched nothing.\n\nThe most famous use is `re.sub(r"\\s+", " ", text).strip()`, which makes all the spaces equal.'),
      `import re

text = "from 09/03/2026   to 15/04/2026"
print(re.sub(r"(\\d{2})/(\\d{2})/(\\d{4})", r"\\3-\\2-\\1", text))
print(re.sub(r"\\s+", " ", "  too   many \\n spaces ").strip())
print(re.sub(r"(?P<first>\\w+) (?P<last>\\w+)", r"\\g<last>, \\g<first>", "Sara Ahmed"))

new, n = re.subn(r"\\bcolour\\b", "color", "colour and colours, colour")
print(new, "|", n, "replaced")
print(text, "<- the original is as it was")`, null, { run: 1 }),
    L(B('استبدل بدالة', 'Replace with a function'),
      B('أحياناً يعتمد الجديد على حساب: ضاعف كل سعر، أو أخفِ جزءاً من كل رقم. مرر **دالة** بدلاً من النص. تستدعيها `re.sub` لكل مطابقة، وتعطيها كائن المطابقة `m`، وتضع ما تعيده.\n\nثلاثة شروط:\n\n1. الدالة تأخذ مدخلاً واحداً.\n2. تعيد **نصاً**. إذا أعدت رقماً ظهر `TypeError`.\n3. إذا أردت إبقاء المطابقة كما هي فأعد `m[0]`.\n\nهذا يفتح باباً واسعاً: قالب فيه `{name}` تملؤه من قاموس، أو ترميز رسالة، أو **إخفاء** (redaction) البيانات الشخصية قبل إرسال سجل إلى أحد.',
        'Sometimes the new text depends on a calculation: double each price, or hide part of each number. Pass a **function** in place of the text. `re.sub` calls it for each match, gives it the match object `m`, and puts in what it returns.\n\nThree conditions:\n\n1. The function takes one input.\n2. It returns a **text**. If you return a number, you get a `TypeError`.\n3. To keep a match as it is, return `m[0]`.\n\nThis opens a wide door: a template with `{name}` that you fill from a dictionary, or the **redaction** of personal data before you send a log to anyone.'),
      `import re

def add_vat(m):
    return f"{float(m[1].replace(',', '')) * 1.15:,.2f} SAR"

print(re.sub(r"(\\d[\\d,]*(?:\\.\\d+)?) SAR", add_vat, "Desk 1,200 SAR, chair 350.40 SAR"))

def redact(text):
    text = re.sub(r"\\b(05\\d)\\d{4}(\\d{3})\\b", r"\\1****\\2", text)
    return re.sub(r"\\b(\\w)[\\w.]*@", r"\\1***@", text)

print(redact("Sara, 0501234567, sara.ahmed@example.com, order 1042"))

values = {"name": "Omar", "total": "99.00"}
template = "Dear {name}, you owe {total} by {date}."
print(re.sub(r"\\{(\\w+)\\}", lambda m: values.get(m[1], m[0]), template))`, null, { run: 1 }),
    L(B('`re.split`: أكثر من فاصل', '`re.split`: more than one separator'),
      B('`split(",")` تعرف فاصلاً واحداً. وما يكتبه الناس فيه فاصلة وفاصلة منقوطة وسطر جديد وشرطة مائلة معاً.\n\n`re.split(r"\\s*[,;|/]\\s*", text)` تقسم عند أي منها، وتأكل المسافات حولها.\n\nملاحظتان:\n\n- الفواصل المتتالية تعطي نصاً فارغاً بينها. نظّف بـ `[p for p in parts if p]`.\n- إذا كان في النمط **مجموعة** دخل الفاصل نفسه في النتيجة. مفيد أحياناً، ومفاجئ غالباً. استعمل `(?:...)`.\n\nوالفاصلة العربية `،` حرف آخر غير `,`، فأضفها إلى القائمة إذا كانت بياناتك عربية.',
        '`split(",")` knows one separator. What people type has a comma, a semicolon, a new line and a slash all together.\n\n`re.split(r"\\s*[,;|/]\\s*", text)` cuts at any of them, and eats the spaces around.\n\nTwo notes:\n\n- Separators in a row give an empty text between them. Clean up with `[p for p in parts if p]`.\n- If the pattern has a **group**, the separator itself goes into the result. Useful at times, and mostly a surprise. Use `(?:...)`.\n\nThe Arabic comma `،` is another character than `,`, so add it to the list if your data is in Arabic.'),
      `import re

text = "Riyadh, Jeddah;Abha | Taif / Tabuk,,Hail"
parts = re.split(r"\\s*[,;|/]\\s*", text)
print(parts)
print([p for p in parts if p])

print(re.split(r"(\\+|-)", "10+5-3"), "<- a group keeps the separator")
print(re.split(r"\\n\\s*\\n", "first part\\nstill first\\n\\nsecond part"))
print(re.split(r":\\s*", "note: call at 10: urgent", maxsplit=1))`, null, { run: 1 }),
    L(B('الأعلام والتجهيز المسبق', 'Flags and compiling'),
      B('**العَلَم** (flag) يغير سلوك النمط كله:\n\n| العلم | ماذا يغير |\n|---|---|\n| `re.I` | لا فرق بين الكبير والصغير |\n| `re.M` | `^` و`$` لكل **سطر**، وليس للنص كله |\n| `re.S` | النقطة تطابق السطر الجديد أيضاً |\n| `re.X` | يسمح بمسافات وتعليقات داخل النمط |\n\nوتجمعها بـ `|`: `re.I | re.M`. مررها بالاسم `flags=` دائماً. في `re.sub(p, new, text, re.I)` المدخل الرابع هو `count`، فيُفهم العلم على أنه عدد.\n\nو`re.compile(pattern)` تعيد نمطاً جاهزاً له الدوال نفسها: `P.search(text)` و`P.sub(new, text)`. اكتبه ثابتاً في أول الملف باسم واضح. والفائدة الأولى الوضوح، والسرعة فرق صغير لأن بايثون تتذكر آخر الأنماط.',
        'A **flag** changes the behaviour of the whole pattern:\n\n| Flag | What it changes |\n|---|---|\n| `re.I` | capital and small letters are equal |\n| `re.M` | `^` and `$` work for each **line**, not the whole text |\n| `re.S` | the dot matches a new line too |\n| `re.X` | allows spaces and comments inside the pattern |\n\nYou join them with `|`: `re.I | re.M`. Always pass them by name, `flags=`. In `re.sub(p, new, text, re.I)` the fourth input is `count`, so the flag is read as a number.\n\n`re.compile(pattern)` returns a ready pattern with the same methods: `P.search(text)` and `P.sub(new, text)`. Write it as a constant at the top of the file, with a clear name. The first gain is clarity; the gain in speed is small, as Python remembers recent patterns.'),
      `import re

log = "Error one\\nINFO two\\nERROR three"
print(re.findall(r"^error.*$", log))
print(re.findall(r"^error.*$", log, flags=re.I))
print(re.findall(r"^error.*$", log, flags=re.I | re.M))

NOTE = re.compile(r"<note>(.*?)</note>", flags=re.S)
print(NOTE.findall("<note>line 1\\nline 2</note>"))

text = "a A a A a A"
print(re.sub(r"a", "x", text, flags=re.I), "|", re.sub(r"a", "x", text, count=2))`, null, { run: 1 }),
    L(B('نمط يقرؤه غيرك، ونظرة إلى الأمام', 'A pattern others can read, and a look ahead'),
      B('نمط من 60 حرفاً لغز بعد أسبوع. مع `re.X` (واسمه الكامل `re.VERBOSE`) تكتبه على سطور مع تعليقات. وبايثون تتجاهل المسافات والسطور داخله.\n\nانتبه: المسافة الحقيقية تكتبها `\\ ` أو `[ ]` أو `\\s`، والعلامة `#` تكتبها `\\#`.\n\n**النظر إلى الأمام** `(?=...)` يشترط ما يأتي بعد المكان **دون أن يأخذه**. و`(?!...)` يشترط ألا يأتي. مثالان مفيدان:\n\n- `\\d+(?= SAR)`: الرقم الذي بعده العملة، والناتج الرقم وحده.\n- `(?=.*\\d)(?=.*[A-Z]).{8,}`: كلمة فيها رقم وحرف كبير، بأي ترتيب.\n\nو`(?<=...)` ينظر إلى الخلف: `(?<=ORD-)\\d+`.\n\nلا تبالغ. إذا صار النمط ذكياً جداً فسطران من بايثون أوضح.',
        'A pattern of 60 characters is a puzzle a week later. With `re.X` (its full name is `re.VERBOSE`) you write it over several lines with comments. Python ignores the spaces and new lines in it.\n\nTake care: you write a real space as `\\ `, `[ ]` or `\\s`, and the sign `#` as `\\#`.\n\nA **lookahead**, `(?=...)`, asks for what comes after the place **without taking it**. `(?!...)` asks that it does not come. Two useful examples:\n\n- `\\d+(?= SAR)`: the number that has the currency after it, and you get the number alone.\n- `(?=.*\\d)(?=.*[A-Z]).{8,}`: a word with a digit and a capital letter, in any order.\n\n`(?<=...)` looks back: `(?<=ORD-)\\d+`.\n\nDo not overdo it. If the pattern becomes too clever, two lines of Python are clearer.'),
      `import re

MOBILE = re.compile(r"""
    (?: \\+966 | 00966 | 0 )   # country code or the leading zero
    (5 \\d)                    # operator
    [ -]?                     # an optional space or dash
    (\\d{3}) [ -]? (\\d{4})     # the rest
""", flags=re.VERBOSE)

for text in ["0501234567", "+966 501234567", "+966501234567", "050 123-4567"]:
    m = MOBILE.fullmatch(text)
    print(f"{text:<16}", "0" + "".join(m.groups()) if m else "no match")

print(re.findall(r"\\d+(?= SAR)", "5 pens, 40 SAR, 7 SAR"))
print(re.findall(r"(?<=ORD-)\\d+", "ORD-1042 and INV-7"))
STRONG = re.compile(r"(?=.*\\d)(?=.*[A-Z]).{8,}")
print([bool(STRONG.fullmatch(p)) for p in ["Sunflower7", "sunflower7", "Sun7"]])`, null, { run: 1 })
  ],
  practice: [
    P('اقلب كل التواريخ في ملف من `DD/MM/YYYY` إلى `YYYY-MM-DD`، واطبع العدد بـ `subn`.', 'Turn all dates of a file from `DD/MM/YYYY` into `YYYY-MM-DD`, and print the number with `subn`.', 'هل العدد كما تتوقع؟ وماذا عن `9/3/2026`؟', 'Is the number what you expect? What about `9/3/2026`?'),
    P('اكتب `redact` لسجل عندك: جوالات وبريد وأرقام هوية (10 أرقام تبدأ بـ 1 أو 2).', 'Write a `redact` for a log of yours: mobiles, emails and ID numbers (10 digits starting with 1 or 2).', 'ابحث في الناتج عن أي رقم من 10 خانات. يجب ألا تجد شيئاً.', 'Search the result for any 10-digit number. You should find none.'),
    P('اكتب `re.sub(r"a", "x", "A a A", re.I)`، ثم بـ `flags=re.I`.', 'Write `re.sub(r"a", "x", "A a A", re.I)`, then with `flags=re.I`.', 'الأولى تفهم `re.I` على أنه عدد. وبايثون الحديثة تحذرك من ذلك.', 'The first reads `re.I` as a count. Recent Python warns you about it.'),
    P('قسّم قائمة أسماء كتبها شخص بفواصل عربية وإنجليزية وكلمة `and`.', 'Split a list of names that someone typed with commas and the word `and`.', '`r"\\s*(?:[,;]|\\band\\b)\\s*"`، ثم احذف الفارغ.', '`r"\\s*(?:[,;]|\\band\\b)\\s*"`, then drop the empty ones.'),
    P('خذ أطول نمط كتبته هذا الأسبوع واكتبه من جديد بـ `re.X` مع تعليق لكل سطر.', 'Take the longest pattern you wrote this week and write it again with `re.X` and a comment on each line.', 'النتيجة نفسها على الأمثلة نفسها.', 'The same results on the same examples.'),
    P('اكتب فحص كلمة مرور بالنظر إلى الأمام، ثم بثلاثة سطور `any(...)`. أيهما أوضح؟', 'Write a password check with lookaheads, then with three lines of `any(...)`. Which is clearer?', 'الثانية تستطيع أن تقول للمستخدم ما الذي ينقص.', 'The second can tell the user what is missing.')
  ],
  drills: [
    D(B('اكتب `iso_dates(text)`: تحوّل كل `D/M/YYYY` (رقم أو رقمان لليوم والشهر) إلى `YYYY-MM-DD` مع الأصفار.', 'Write `iso_dates(text)`: it turns every `D/M/YYYY` (one or two digits for the day and month) into `YYYY-MM-DD`, with the zeros.'),
      'import re\n\ndef iso_dates(text):\n    return re.sub(r"(\\d+)/(\\d+)/(\\d+)", r"\\3-\\2-\\1", text)\n', { test: 'assert iso_dates("from 9/3/2026 to 15/04/2026") == "from 2026-03-09 to 2026-04-15", iso_dates("from 9/3/2026 to 15/04/2026")\nassert iso_dates("ratio 1/2") == "ratio 1/2"' },
      [B('تحتاج إلى حساب الأصفار، إذن مرر دالة.', 'You need to work the zeros out, so pass a function.'), B('`lambda m: f"{m[3]}-{int(m[2]):02d}-{int(m[1]):02d}"`', '`lambda m: f"{m[3]}-{int(m[2]):02d}-{int(m[1]):02d}"`')],
      'import re\n\ndef iso_dates(text):\n    return re.sub(r"\\b(\\d{1,2})/(\\d{1,2})/(\\d{4})\\b",\n                  lambda m: f"{m[3]}-{int(m[2]):02d}-{int(m[1]):02d}", text)\n'),
    D(B('اكتب `redact(text)`: الجوال `05XXXXXXXX` يصبح `05******` ومعه آخر رقمين، والبريد يصبح `[email]`.', 'Write `redact(text)`: a mobile `05XXXXXXXX` becomes `05******` plus its last two digits, and an email becomes `[email]`.'),
      'import re\n\ndef redact(text):\n    return text\n', { test: 'got = redact("Sara 0501234567 sara.a@shop.example.com order 1234567890")\nassert got == "Sara 05******67 [email] order 1234567890", got\nassert redact("nothing") == "nothing"' },
      [B('استبدالان، واحد بعد الآخر.', 'Two replacements, one after the other.'), B('`r"\\b05\\d{6}(\\d{2})\\b"` ← `r"05******\\1"`، ثم `r"[\\w.+-]+@[\\w.-]+\\w"`.', '`r"\\b05\\d{6}(\\d{2})\\b"` to `r"05******\\1"`, then `r"[\\w.+-]+@[\\w.-]+\\w"`.')],
      'import re\n\ndef redact(text):\n    text = re.sub(r"\\b05\\d{6}(\\d{2})\\b", r"05******\\1", text)\n    return re.sub(r"[\\w.+-]+@[\\w.-]+\\w", "[email]", text)\n'),
    D(B('اكتب `fill(template, values)`: تملأ `{name}` من القاموس، وترفع `KeyError` إذا كان الاسم غير موجود.', 'Write `fill(template, values)`: it fills `{name}` from the dictionary, and raises a `KeyError` if the name is not there.'),
      'import re\n\ndef fill(template, values):\n    return template\n', { test: 'assert fill("Dear {name}, pay {total}.", {"name": "Sara", "total": 99}) == "Dear Sara, pay 99."\nassert fill("{a}{a}", {"a": "x"}) == "xx"\ntry:\n    fill("Dear {who}", {"name": "Sara"})\nexcept KeyError:\n    pass\nelse:\n    assert False, "a missing name must raise KeyError"' },
      [B('النمط `r"\\{(\\w+)\\}"`، والجديد دالة.', 'The pattern is `r"\\{(\\w+)\\}"`, and the new text is a function.'), B('الدالة تعيد نصاً: `str(values[m[1]])`.', 'The function returns a text: `str(values[m[1]])`.')],
      'import re\n\ndef fill(template, values):\n    return re.sub(r"\\{(\\w+)\\}", lambda m: str(values[m[1]]), template)\n'),
    D(B('اكتب `names(text)`: تقسم على `,` أو `;` أو `/` أو سطر جديد أو كلمة `and`، وتنظف المسافات وتحذف الفارغ.', 'Write `names(text)`: it splits at `,`, `;`, `/`, a new line or the word `and`, trims the spaces and drops the empty ones.'),
      'import re\n\ndef names(text):\n    return text.split(",")\n', { test: 'got = names("Sara, Omar ;Huda and Ali\\nAndy/ Sandy,,")\nassert got == ["Sara", "Omar", "Huda", "Ali", "Andy", "Sandy"], str(got)\nassert names("") == []' },
      [B('كلمة `and` وحدها فقط: `\\band\\b`، حتى لا تكسر `Sandy`.', 'Only the word `and` by itself: `\\band\\b`, so that `Sandy` is not broken.'), B('`re.split(r"[,;/\\n]|\\band\\b", text)`، ثم `strip`.', '`re.split(r"[,;/\\n]|\\band\\b", text)`, then `strip`.')],
      'import re\n\ndef names(text):\n    return [p.strip() for p in re.split(r"[,;/\\n]|\\band\\b", text) if p.strip()]\n'),
    D(B('اكتب `headings(text)`: عناوين Markdown في النص (سطر يبدأ بـ `#` إلى `###` ثم مسافة) قائمة `(المستوى، العنوان)`.', 'Write `headings(text)`: the Markdown headings of a text (a line that starts with `#` to `###`, then a space) as a list of `(level, title)`.'),
      'import re\n\ndef headings(text):\n    return re.findall(r"^(#+) (.+)$", text)\n', { test: 'got = headings("# Title\\ntext # not\\n## Part one\\n#### too deep\\n### Notes")\nassert got == [(1, "Title"), (2, "Part one"), (3, "Notes")], str(got)' },
      [B('`re.M` لتعمل `^` و`$` مع كل سطر.', '`re.M`, so that `^` and `$` work on each line.'), B('`r"^(#{1,3}) (.+)$"`، والمستوى `len(m[0])`.', '`r"^(#{1,3}) (.+)$"`, and the level is the `len` of the first group.')],
      'import re\n\ndef headings(text):\n    return [(len(marks), title) for marks, title in re.findall(r"^(#{1,3}) (.+)$", text, flags=re.M)]\n')
  ],
  code: [
    C(B('منظف نص: خطوات صغيرة مرتبة', 'A text cleaner: small steps in order'),
      `import re

STEPS = [
    ("spaces", r"[ \\t]{2,}", " "),
    ("space before a mark", r" +([,.;:!?])", r"\\1"),
    ("no space after a comma", r",(?=[A-Za-z])", ", "),
    ("three empty lines", r"\\n{3,}", "\\n\\n"),
    ("repeated word", r"\\b(\\w+) \\1\\b", r"\\1"),
]

def clean(text):
    """Return the clean text and what was changed."""
    report = {}
    for name, pattern, new in STEPS:
        text, n = re.subn(pattern, new, text)
        if n:
            report[name] = n
    return text.strip(), report

text, report = clean("Dear  Sara ,your order is is ready .\\n\\n\\n\\nThank   you !")
print(text)
print(report)`),
    C(B('إخفاء البيانات قبل إرسال سجل', 'Hide the data before you send a log'),
      `import re

RULES = {
    "email": re.compile(r"[\\w.+-]+@[\\w.-]+\\w"),
    "mobile": re.compile(r"(?:\\+966|00966|0)5\\d{8}\\b"),
    "iban": re.compile(r"\\bSA\\d{22}\\b"),
    "secret": re.compile(r"(?<=token=)\\S+|(?<=password=)\\S+", flags=re.I),
}

def redact(text):
    counts = {}
    for name, pattern in RULES.items():
        text, n = pattern.subn(f"[{name}]", text)
        if n:
            counts[name] = n
    return text, counts

line = "sara@example.com +966501234567 token=ab12 iban SA0380000000608010167519 order 1042"
print(*redact(line), sep="\\n")`)
  ],
  words: [
    W('re.sub()', 'تستبدل كل ما يطابق النمط', 'replaces all that matches the pattern', 're.sub(r"\\s+", " ", text)'),
    W('backreference', 'يعيد نص مجموعة سابقة', 'brings back the text of an earlier group', 'r"\\3-\\2-\\1"'),
    W('re.split()', 'تقسم النص عند كل ما يطابق النمط', 'splits a text wherever the pattern matches', 're.split(r"[,;]", text)'),
    W('regex flag', 'خيار يغير سلوك النمط كله', 'an option that changes the whole pattern', 'flags=re.I | re.M'),
    W('re.compile()', 'تعيد نمطاً جاهزاً تستعمله كثيراً', 'returns a ready pattern to use many times', 'P = re.compile(r"\\d+")'),
    W('verbose regex', 'نمط على عدة سطور مع تعليقات', 'a pattern over several lines, with comments', 're.compile("""...""", re.VERBOSE)'),
    W('redaction', 'إخفاء البيانات الحساسة في نص', 'hiding sensitive data in a text', '050****567'),
    W('lookahead', 'يشترط ما يأتي بعد المكان ولا يأخذه', 'asks for what comes next without taking it', '\\d+(?= SAR)')
  ],
  read: [
    R('Regular Expression HOWTO: Modifying Strings', 'https://docs.python.org/3/howto/regex.html#modifying-strings', 'الاستبدال والتقسيم مع أمثلة قصيرة.', 'Replacing and splitting, with short examples.'),
    R('re: Flags', 'https://docs.python.org/3/library/re.html#flags', 'كل الأعلام. اقرأ `MULTILINE` و`VERBOSE`.', 'All the flags. Read `MULTILINE` and `VERBOSE`.')
  ],
  challenge: B('اكتب `redact_file.py`: يقرأ سجلاً سطراً سطراً ويكتب نسخة باسم `*.safe.log` دون بيانات شخصية، ويطبع عدد ما أخفاه من كل نوع، ويرفض الكتابة فوق الأصل، وله `--test` بعشرة أمثلة.',
    'Write `redact_file.py`: it reads a log line by line and writes a copy named `*.safe.log` with no personal data, prints how many of each kind it hid, refuses to write over the original, and has a `--test` with ten examples.'),
  quiz: [
    T(B('ما ناتج `re.sub(r"(\\w+)-(\\w+)", r"\\2 \\1", "left-right")`؟', 'What does `re.sub(r"(\\w+)-(\\w+)", r"\\2 \\1", "left-right")` give?'), 'right left', B('المجموعة الثانية أولاً ثم الأولى، والشرطة لم تُكتب في الجديد.', 'The second group first and then the first; the dash is not written in the new text.'), null, 'import re\nprint(re.sub(r"(\\w+)-(\\w+)", r"\\2 \\1", "left-right"))'),
    Q(B('كتبت `re.sub(r"a", "x", text, re.I)` ولم يعمل العلم. لماذا؟', 'You wrote `re.sub(r"a", "x", text, re.I)` and the flag did not work. Why?'), [B('المدخل الرابع هو `count`', 'The fourth input is `count`'), B('العلم `re.I` يعمل مع البحث فقط', 'The flag `re.I` is only for searching'), B('يجب أن يأتي العلم أولاً', 'The flag has to come first'), B('الدالة `sub` بلا أعلام', 'The function `sub` has no flags')], B('اكتب `flags=re.I` بالاسم، فلا يختلط بالعدد.', 'Write `flags=re.I` by name, so that it is not taken for a count.')),
    Q(B('دالة الاستبدال أعادت `m[1] * 2` بعد تحويله إلى `int`، فظهر `TypeError`. ما الإصلاح؟', 'The replacing function returned `int(m[1]) * 2` and a `TypeError` showed. What is the fix?'), ['return str(int(m[1]) * 2)', 'return m[1] * 2', 'return int(m[1] * 2)', 'print(int(m[1]) * 2)'], B('الناتج يجب أن يكون نصاً. والسطر الثاني يكرر النص: `"5"` تصبح `"55"`.', 'The result has to be a text. The second line repeats the text: `"5"` becomes `"55"`.')),
    Q(B('أي سطر يقسم `"a, b;c"` إلى ثلاثة عناصر نظيفة؟', 'Which line splits `"a, b;c"` into three clean items?'), ['re.split(r"\\s*[,;]\\s*", s)', 're.split(r"([,;])", s)', 's.split(",;")', 's.split(", ").split(";")'], B('أي من الفاصلين مع المسافات حوله. والثانية تضع الفواصل في النتيجة.', 'Either separator, with the spaces around it. The second puts the separators into the result.')),
    Q(B('`^ERROR` لا تجد إلا أول سطر في سجل طويل. ما الذي ينقص؟', '`^ERROR` finds only the first line of a long log. What is missing?'), ['re.M', 're.I', 're.S', 're.X'], B('دون `re.M` تعني `^` بداية النص كله، وليس بداية كل سطر.', 'Without `re.M`, `^` means the start of the whole text, not of each line.')),
    T(B('كم رقماً تجد `re.findall(r"\\d+(?= SAR)", "5 pens, 40 SAR, 7 USD")`؟ اكتب ما تجده.', 'What does `re.findall(r"\\d+(?= SAR)", "5 pens, 40 SAR, 7 USD")` find? Write the number.'), ['40', "['40']"], B('الرقم الذي بعده ` SAR` فقط، والعملة لا تدخل في الناتج.', 'Only the number with ` SAR` after it, and the currency is not part of the result.'), null, 'import re\nprint(re.findall(r"\\d+(?= SAR)", "5 pens, 40 SAR, 7 USD")[0])'),
    Q(B('مع `re.X` لم يطابق النمط نصاً فيه مسافة. لماذا؟', 'With `re.X`, a pattern did not match a text with a space in it. Why?'), [B('المسافة في النمط تُتجاهل', 'The space in the pattern is ignored'), B('العلم `re.X` يحذف المسافات من النص', 'The flag `re.X` removes spaces in the text'), B('العلم يحتاج إلى `re.compile`', 'The flag needs `re.compile`'), B('النمط أطول من سطر واحد', 'The pattern is longer than one line')], B('اكتب المسافة `[ ]` أو `\\s`، أو ضع `\\` قبلها.', 'Write it as `[ ]` or `\\s`, or put a `\\` before it.')),
    Q(B('متى تترك النظر إلى الأمام وتكتب بايثون عادية؟', 'When do you leave lookaheads and write ordinary Python?'), [B('عندما تريد أن تقول ما الذي نقص', 'To say what is missing'), B('عندما يكون النص كله بالحروف العربية', 'If the text is in Arabic'), B('عندما تستعمل `fullmatch`', 'If you use `fullmatch`'), B('عندما يكون النص قصيراً', 'If the text is short')], B('النمط يجيب بنعم أو لا. وثلاثة شروط منفصلة تعطي ثلاث رسائل واضحة.', 'A pattern answers yes or no. Three separate checks give three clear messages.')),
    O(B('رتّب خطوات إخفاء البيانات في ملف.', 'Put the steps of redacting a file in order.'), [B('اكتب أمثلة لكل نوع بيانات', 'Write examples of each kind of data'), B('اكتب نمطاً لكل نوع', 'Write a pattern for each kind'), B('اكتب الناتج في ملف جديد', 'Write the result to a new file'), B('ابحث في الناتج عن بقايا', 'Search the result for leftovers'), B('أرسل الملف الجديد', 'Send the new file')], B('البحث عن البقايا هو الخطوة التي ينساها الناس، وهي الأهم.', 'Looking for leftovers is the step people forget, and it matters most.'))
  ]
};
