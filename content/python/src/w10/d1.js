// Python week 10, day 1 — re.search, findall, fullmatch; digits, letters, sets, quantities, anchors; raw strings and the None result.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (howto/regex, library/re; re.prefixmatch is new in 3.15).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أول نمط: صف شكل النص', 'The first pattern: describe the shape'),
  goal: B('تكتب نمطاً يصف شكلاً مثل «ثلاثة أرقام ثم شرطة»، وتبحث به في نص، وتفحص به مدخلاً.',
    'Write a pattern that describes a shape such as “three digits, then a dash”, search a text with it, and check an input with it.'),
  learn: [
    L(B('عندما لا تكفي `in`', 'When `in` is not enough'),
      B('`"1042" in text` تبحث عن رقم تعرفه. لكن كيف تبحث عن **أي** رقم طلب؟ أنت لا تعرف القيمة، وتعرف **الشكل** فقط.\n\n**التعبير النمطي** (regular expression، واختصاره regex) وصف لشكل نص. والوحدة المدمجة اسمها `re`:\n\n- `re.search(pattern, text)`: أول مطابقة، أو `None`.\n- `re.findall(pattern, text)`: كل المطابقات في قائمة.\n\nاكتب النمط دائماً نصاً خاماً `r"..."`. في الأنماط `\\` كثيرة، و`r` تمنع بايثون من تفسيرها قبل أن تصل إلى `re`.\n\nوما تعيده `search` ليس نصاً، بل **كائن مطابقة**: `m.group()` النص الذي وُجد، و`m.start()` مكانه.',
        '`"1042" in text` looks for a number you know. But how do you look for **any** order number? You do not know the value, only its **shape**.\n\nA **regular expression**, regex for short, is a description of the shape of a text. The built-in module is `re`:\n\n- `re.search(pattern, text)`: the first match, or `None`.\n- `re.findall(pattern, text)`: all the matches, in a list.\n\nAlways write a pattern as a raw text, `r"..."`. Patterns have many `\\`, and the `r` stops Python from reading them before they reach `re`.\n\nWhat `search` returns is not a text but a **match object**: `m.group()` is the text it found, and `m.start()` is where.'),
      `import re

text = "Order 1042 shipped, order 1043 waiting, 3 boxes"

m = re.search(r"\\d+", text)
print(m.group(), "at", m.start())

print(re.findall(r"\\d+", text))
print(re.findall(r"\\d\\d\\d\\d", text))
print(re.search(r"\\d+", "no numbers here"))`, null, { run: 1 }),
    L(B('الرموز: حرف واحد من نوع', 'The symbols: one character of a kind'),
      B('كل رمز هنا يطابق **حرفاً واحداً**:\n\n| الرمز | يطابق |\n|---|---|\n| `\\d` | رقماً |\n| `\\w` | حرفاً أو رقماً أو `_` (والعربية أيضاً) |\n| `\\s` | مسافة أو سطراً جديداً |\n| `.` | أي حرف عدا السطر الجديد |\n| `[abc]` | واحداً من هذه |\n| `[A-Z0-9]` | واحداً من هذا المدى |\n| `[^,;]` | أي حرف **عدا** هذه |\n\nوالحرف الكبير عكس الصغير: `\\D` ليس رقماً، و`\\S` ليس مسافة.\n\nوأي حرف آخر يطابق نفسه. لكن `. + * ? ( ) [ ] { } ^ $ | \\` لها معنى خاص. إذا أردت النقطة نفسها فاكتب `\\.`. هذا هو الخطأ الأول عند الجميع: `3.5` كنمط تطابق `3x5` أيضاً.\n\nو`\\d` تطابق الأرقام `٣` و`٤` كذلك. إذا أردت `0` إلى `9` فقط فاكتب `[0-9]`.',
        'Each symbol here matches **one character**:\n\n| Symbol | Matches |\n|---|---|\n| `\\d` | a digit |\n| `\\w` | a letter, a digit or `_` (Arabic letters too) |\n| `\\s` | a space or a new line |\n| `.` | any character but a new line |\n| `[abc]` | one of these |\n| `[A-Z0-9]` | one from this range |\n| `[^,;]` | any character **except** these |\n\nA capital is the opposite of the small letter: `\\D` is not a digit, and `\\S` is not a space.\n\nAny other character matches itself. But `. + * ? ( ) [ ] { } ^ $ | \\` have a special meaning. For a real dot, write `\\.`. This is everyone’s first mistake: `3.5` as a pattern matches `3x5` as well.\n\n`\\d` matches the digits `٣` and `٤` too. For `0` to `9` only, write `[0-9]`.'),
      `import re

text = "Pen 3.50 SAR, box 3x50, code AB-7, code cd-9"

print(re.findall(r"3.50", text), "<- the dot took any character")
print(re.findall(r"3\\.50", text))
print(re.findall(r"[A-Z][A-Z]-\\d", text))
print(re.findall(r"[A-Za-z][A-Za-z]-\\d", text))
print(re.findall(r"[^ ,]+", "Riyadh, Abha"))

arabic_three = "\\u0663"                       # the digit 3 written in Arabic
print(bool(re.search(r"\\d", arabic_three)), bool(re.search(r"[0-9]", arabic_three)))`, null, { run: 1 }),
    L(B('كم مرة؟', 'How many times?'),
      B('علامة **الكمية** تأتي بعد الرمز، وتخص **ما قبلها مباشرة**:\n\n| العلامة | المعنى |\n|---|---|\n| `+` | مرة أو أكثر |\n| `*` | صفر أو أكثر |\n| `?` | مرة أو لا شيء |\n| `{3}` | ثلاث بالضبط |\n| `{2,4}` | من اثنتين إلى أربع |\n\nفمثلاً `\\d{4}-\\d{2}-\\d{2}` تاريخ، و`colou?r` تطابق الكتابتين.\n\nوانتبه إلى `*`: تقبل **لا شيء**. `re.findall(r"\\d*", "a1")` تعيد نصوصاً فارغة أيضاً، لأن «صفر أرقام» موجود في كل مكان. ابدأ بـ `+` إلا إذا كنت تقصد الفراغ.\n\nولتكرار عدة حروف معاً ضعها بين قوسين: `(ab)+`. ودون القوسين `ab+` تكرر `b` وحدها.',
        'A **quantifier** comes after a symbol, and belongs to **what is just before it**:\n\n| Sign | Meaning |\n|---|---|\n| `+` | once or more |\n| `*` | zero or more |\n| `?` | once or not at all |\n| `{3}` | exactly three |\n| `{2,4}` | from two to four |\n\nSo `\\d{4}-\\d{2}-\\d{2}` is a date, and `colou?r` matches both spellings.\n\nTake care with `*`: it accepts **nothing**. `re.findall(r"\\d*", "a1")` returns empty texts as well, because “zero digits” is everywhere. Begin with `+` unless you mean the empty case.\n\nTo repeat several characters together, put them in brackets: `(ab)+`. Without the brackets, `ab+` repeats only the `b`.'),
      `import re

text = "2026-03-09, 26-3-9, 1,250.75 SAR, 99 SAR, colour, color"

print(re.findall(r"\\d{4}-\\d{2}-\\d{2}", text))
print(re.findall(r"\\d{2,4}-\\d{1,2}-\\d{1,2}", text))
print(re.findall(r"colou?r", text))
print(re.findall(r"[\\d,]+\\.?\\d* SAR", text))
print(re.findall(r"\\d*", "a1"), "<- * accepts nothing")`, null, { run: 1 }),
    L(B('أين؟ البداية والنهاية وحد الكلمة', 'Where? The start, the end and a word boundary'),
      B('**المراسي** لا تطابق حرفاً، بل **مكاناً**:\n\n- `^`: بداية النص.\n- `$`: نهايته.\n- `\\b`: **حد كلمة**، أي المكان بين حرف ومسافة أو علامة.\n\n`\\bcat\\b` تجد الكلمة وحدها، ولا تجدها داخل `category`. وتحتاج إليها مع الأرقام كذلك: `\\d{4}` تجد أربعة أرقام **من داخل** رقم أطول، أما `\\b\\d{4}\\b` فلا.\n\nوهنا تظهر أهمية `r`. في النص العادي `"\\b"` حرف تحكم غير مرئي، فلا يعمل النمط ولا يظهر خطأ.',
        '**Anchors** do not match a character but a **place**:\n\n- `^`: the start of the text.\n- `$`: its end.\n- `\\b`: a **word boundary**, the place between a letter and a space or a mark.\n\n`\\bcat\\b` finds the word by itself, and not inside `category`. You need it with numbers too: `\\d{4}` finds four digits **from inside** a longer number, and `\\b\\d{4}\\b` does not.\n\nHere the `r` shows its worth. In an ordinary text, `"\\b"` is an invisible control character, so the pattern does not work and no error shows.'),
      `import re

text = "cat, category, 0501234567, code 7788"

print(re.findall(r"cat", text))
print(re.findall(r"\\bcat\\b", text))
print(re.findall(r"\\d{4}", text), "<- pieces of the mobile")
print(re.findall(r"\\b\\d{4}\\b", text))
print(re.findall("\\bcat\\b", text), "<- forgot the r")

for line in ["ERROR disk full", "no ERROR here"]:
    print(bool(re.search(r"^ERROR", line)), line)`, null, { run: 1 }),
    L(B('افحص المدخل كله: `fullmatch`', 'Check the whole input: `fullmatch`'),
      B('`search` تسأل: هل الشكل موجود **في مكان ما**؟ و`fullmatch` تسأل: هل النص **كله** بهذا الشكل؟\n\nعند فحص مدخل من مستخدم استعمل `fullmatch` دائماً. مع `search` يمر `"abc 0501234567 drop"` على أنه رقم جوال.\n\nولماذا لا تكفي `^...$`؟ لأن `$` تقبل سطراً جديداً في الآخر، فيمر `"1234\\n"`. و`fullmatch` لا تقبله.\n\nوستجد في كود قديم `re.match`: تبحث في **البداية** فقط ولا تهتم بالنهاية. الاسم يخدع الناس، لذلك أضاف بايثون 3.15 اسماً أوضح لها هو `re.prefixmatch`.\n\nوتذكّر: النتيجة قد تكون `None`. و`m.group()` على `None` ترفع `AttributeError`، وهو أشهر خطأ مع هذه الوحدة. افحص `if m:` أولاً.',
        '`search` asks: is the shape **somewhere** in it? `fullmatch` asks: is the **whole** text of this shape?\n\nTo check an input from a user, always use `fullmatch`. With `search`, `"abc 0501234567 drop"` passes as a mobile number.\n\nWhy is `^...$` not enough? Because `$` accepts a new line at the end, so `"1234\\n"` passes. `fullmatch` does not accept it.\n\nIn old code you will find `re.match`: it looks only at the **start** and does not care about the end. The name misleads people, so Python 3.15 added a clearer name for it, `re.prefixmatch`.\n\nRemember: the result may be `None`. `m.group()` on `None` raises an `AttributeError`, the most famous error with this module. Check `if m:` first.'),
      `import re

MOBILE = r"05\\d{8}"

for text in ["0501234567", "abc 0501234567 drop", "050123456", "0501234567\\n"]:
    print(f"{text!r:<24} search: {bool(re.search(MOBILE, text))!s:<6} fullmatch: {bool(re.fullmatch(MOBILE, text))}")

print("with $:", bool(re.search(r"^\\d{4}$", "1234\\n")), "| fullmatch:", bool(re.fullmatch(r"\\d{4}", "1234\\n")))

def order_id(text):
    m = re.search(r"\\bORD-\\d{4}\\b", text)
    return m.group() if m else None

print(order_id("about ORD-1042, please"), order_id("no number"))`, null, { run: 1 })
  ],
  practice: [
    P('افتح regex101.com واختر Python، والصق نصاً ونمطاً من الدرس.', 'Open regex101.com, choose Python, and paste a text and a pattern from the lesson.', 'يلوّن المطابقات، ويشرح كل رمز على اليمين. لا تلصق فيه بيانات عملاء.', 'It colours the matches and explains each symbol on the right. Do not paste client data there.'),
    P('اكتب نمطاً لرمز المنتج: ثلاثة حروف كبيرة، ثم شرطة، ثم أربعة أرقام.', 'Write a pattern for a product code: three capital letters, a dash, then four digits.', '`r"[A-Z]{3}-\\d{4}"`، وجرّبه على رموز خاطئة أيضاً.', '`r"[A-Z]{3}-\\d{4}"`, and try it on wrong codes too.'),
    P('ابحث عن `3.5` في نص فيه `3.5` و`3x5` و`345`. ثم أصلح النمط.', 'Look for `3.5` in a text with `3.5`, `3x5` and `345`. Then fix the pattern.', 'الثلاثة تطابق. الحل `\\.`.', 'All three match. The cure is `\\.`.'),
    P('احذف `r` من نمط فيه `\\b`، وانظر ماذا يحدث.', 'Remove the `r` from a pattern with `\\b`, and see what happens.', 'قائمة فارغة، ولا خطأ. احفظ هذا الشكل.', 'An empty list, and no error. Remember what this looks like.'),
    P('افتح سجلاً عندك، واستخرج كل عناوين `IP` بـ `\\d{1,3}` أربع مرات بينها نقاط.', 'Open a log of yours and take out every `IP` address, with `\\d{1,3}` four times and dots between.', '`r"\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b"`. يقبل `999.1.1.1` كذلك.', '`r"\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b"`. It accepts `999.1.1.1` too.'),
    P('اكتب نمطاً للرقم البريدي (5 أرقام)، وجرّبه على رقم جوال.', 'Write a pattern for a postcode (5 digits), and try it on a mobile number.', 'دون `\\b` يجد قطعتين من الجوال.', 'Without `\\b` it finds two pieces of the mobile.')
  ],
  drills: [
    D(B('اكتب `numbers(text)`: كل الأعداد الصحيحة في النص، من نوع `int`.', 'Write `numbers(text)`: all the whole numbers in the text, as `int`.'),
      'import re\n\ndef numbers(text):\n    return []\n', { test: 'assert numbers("3 pens, 12 boxes and 100 bags") == [3, 12, 100], str(numbers("3 pens, 12 boxes and 100 bags"))\nassert numbers("none") == []' },
      [B('`re.findall(r"\\d+", text)` تعيد نصوصاً.', '`re.findall(r"\\d+", text)` returns texts.'), B('حوّلها بـ `int` في list comprehension.', 'Convert them with `int` in a list comprehension.')],
      'import re\n\ndef numbers(text):\n    return [int(n) for n in re.findall(r"\\d+", text)]\n'),
    D(B('اكتب `is_mobile(text)`: `True` إذا كان النص كله 10 أرقام من `0` إلى `9` تبدأ بـ `05`.', 'Write `is_mobile(text)`: `True` if the whole text is 10 digits from `0` to `9` starting with `05`.'),
      'import re\n\ndef is_mobile(text):\n    return bool(re.search(r"05\\d{8}", text))\n', { test: 'assert is_mobile("0501234567") is True\nfor bad in ["05012345678", "x0501234567", "0601234567", "050123456", "0501234567\\n", "", "050123456\\u0663"]:\n    assert is_mobile(bad) is False, "accepted: " + repr(bad)' },
      [B('النص كله: `fullmatch`.', 'The whole text: `fullmatch`.'), B('`[0-9]` بدلاً من `\\d`، لأن `\\d` تقبل الأرقام العربية.', '`[0-9]` in place of `\\d`, as `\\d` accepts Arabic digits.')],
      'import re\n\ndef is_mobile(text):\n    return bool(re.fullmatch(r"05[0-9]{8}", text))\n'),
    D(B('اكتب `codes(text)`: كل رموز المنتجات بالشكل `AB-123` (حرفان كبيران وثلاثة أرقام) كلمة مستقلة، دون تكرار ومرتبة.', 'Write `codes(text)`: all product codes of the shape `AB-123` (two capital letters and three digits) standing as a word, with no repeats and sorted.'),
      'import re\n\ndef codes(text):\n    return re.findall(r"[A-Z]+-\\d+", text)\n', { test: 'got = codes("ZX-200 and AB-123, again AB-123; not ABC-123, AB-1234 or ab-555")\nassert got == ["AB-123", "ZX-200"], str(got)\nassert codes("") == []' },
      [B('العدد بالضبط `{2}` و`{3}`، والحد `\\b` في الطرفين.', 'Exact counts `{2}` and `{3}`, and a boundary `\\b` at both ends.'), B('`sorted(set(...))`', '`sorted(set(...))`')],
      'import re\n\ndef codes(text):\n    return sorted(set(re.findall(r"\\b[A-Z]{2}-\\d{3}\\b", text)))\n'),
    D(B('اكتب `first_price(text)`: أول مبلغ في النص عدداً عشرياً، أو `None`. المبلغ مثل `12` أو `12.5` أو `1,250.75`.', 'Write `first_price(text)`: the first amount in the text as a float, or `None`. An amount looks like `12`, `12.5` or `1,250.75`.'),
      'import re\n\ndef first_price(text):\n    m = re.search(r"\\d+", text)\n    return float(m.group())\n', { test: 'assert first_price("Total: 1,250.75 SAR") == 1250.75, str(first_price("Total: 1,250.75 SAR"))\nassert first_price("pay 12.") == 12.0\nassert first_price("12.5 or 99") == 12.5\nassert first_price("free") is None' },
      [B('رقم، ثم أرقام وفواصل، ثم جزء عشري اختياري.', 'A digit, then digits and commas, then an optional decimal part.'), B('`r"\\d[\\d,]*(\\.\\d+)?"`، ثم `replace(",", "")`.', '`r"\\d[\\d,]*(\\.\\d+)?"`, then `replace(",", "")`.')],
      'import re\n\ndef first_price(text):\n    m = re.search(r"\\d[\\d,]*(\\.\\d+)?", text)\n    return float(m.group().replace(",", "")) if m else None\n'),
    D(B('اكتب `errors(log)`: السطور التي **تبدأ** بوقت `HH:MM:SS` ثم مسافة ثم `ERROR`.', 'Write `errors(log)`: the lines that **start** with a time `HH:MM:SS`, a space, then `ERROR`.'),
      'import re\n\ndef errors(log):\n    return [line for line in log.splitlines() if "ERROR" in line]\n', { test: 'log = "03:00:01 INFO start\\n03:00:02 ERROR disk\\nretry ERROR 03:00:02 ERROR x\\n03:00:09 INFO no ERROR now\\n03:1:09 ERROR y"\nassert errors(log) == ["03:00:02 ERROR disk"], str(errors(log))' },
      [B('المرساة `^` أول النمط.', 'The anchor `^` goes first.'), B('`r"^\\d{2}:\\d{2}:\\d{2} ERROR\\b"`', '`r"^\\d{2}:\\d{2}:\\d{2} ERROR\\b"`')],
      'import re\n\ndef errors(log):\n    return [line for line in log.splitlines() if re.search(r"^\\d{2}:\\d{2}:\\d{2} ERROR\\b", line)]\n')
  ],
  code: [
    C(B('جرّب نمطاً على أمثلة صحيحة وخاطئة', 'Try a pattern on right and wrong examples'),
      `import re

def try_pattern(pattern, good, bad):
    """A pattern is finished when it also refuses what it should refuse."""
    for text in good:
        if not re.fullmatch(pattern, text):
            print("  should match  :", repr(text))
    for text in bad:
        if re.fullmatch(pattern, text):
            print("  should refuse :", repr(text))

good = ["2026-03-09", "1999-12-31"]
bad = ["2026-3-9", "09-03-2026", "2026-13-01", "2026-03-09 "]

print("first try:")
try_pattern(r"\\d{4}-\\d{2}-\\d{2}", good, bad)
print("second try:")
try_pattern(r"\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])", good, bad)
print("done")`),
    C(B('عدّ الأشكال في ملف نصي', 'Count the shapes in a text file'),
      `import re

SHAPES = {
    "mobiles": r"\\b05\\d{8}\\b",
    "dates": r"\\b\\d{4}-\\d{2}-\\d{2}\\b",
    "amounts": r"\\b\\d[\\d,]*(?:\\.\\d{2})? SAR\\b",
    "order ids": r"\\bORD-\\d{4}\\b",
}

text = """ORD-1042 paid 1,250.00 SAR on 2026-03-09, mobile 0501234567
ORD-1043 waiting, 99 SAR, call 0559876543 before 2026-03-12
ORD-104 is not a full number"""

for name, pattern in SHAPES.items():
    found = re.findall(pattern, text)
    print(f"{name:<10}{len(found)}  {found}")`)
  ],
  words: [
    W('regular expression', 'وصف لشكل نص تبحث به', 'a description of the shape of a text, used to search', 'r"\\d{4}-\\d{2}"'),
    W('re.search()', 'أول مكان يطابق النمط، أو `None`', 'the first place that matches the pattern, or `None`', 're.search(r"\\d+", text)'),
    W('re.findall()', 'كل المطابقات في قائمة', 'all the matches, in a list', 're.findall(r"\\d+", "3 of 12")'),
    W('character class', 'قوس مربع يقبل حرفاً واحداً من مجموعة', 'square brackets that accept one character of a group', '[A-Z0-9]'),
    W('quantifier', 'علامة تقول كم مرة يتكرر ما قبلها', 'a sign that says how many times the thing before it repeats', '+ * ? {3} {2,4}'),
    W('anchor', 'رمز يطابق مكاناً وليس حرفاً', 'a symbol that matches a place, not a character', '^ $ \\b'),
    W('word boundary', 'المكان بين كلمة وما حولها', 'the place between a word and what is around it', 'r"\\bcat\\b"'),
    W('fullmatch', 'تتأكد أن النص كله يطابق النمط', 'checks that the whole text fits the pattern', 're.fullmatch(r"\\d{5}", code)')
  ],
  read: [
    R('Regular Expression HOWTO', 'https://docs.python.org/3/howto/regex.html', 'اقرأ القسم الأول `Simple Patterns` كاملاً.', 'Read all of the first section, `Simple Patterns`.'),
    R('Automate the Boring Stuff: Regular Expressions', 'https://automatetheboringstuff.com/3e/chapter9.html', 'فصل كامل، وفيه جدول بكل الرموز.', 'A whole chapter, with a table of all the symbols.')
  ],
  challenge: B('اكتب `findstr.py`: يأخذ نمطاً واسم ملف من `sys.argv`، ويطبع رقم كل سطر يطابق ومعه السطر، والجزء المطابق بين `[ ]`. والنمط الخاطئ (`re.error`) يعطي رسالة قصيرة.',
    'Write `findstr.py`: it takes a pattern and a file name from `sys.argv` and prints the number of each matching line with the line itself, the matched part between `[ ]`. A wrong pattern (`re.error`) gives a short message.'),
  quiz: [
    Q(B('أي نمط يطابق سعراً مثل `3.50` بالضبط، ولا يطابق `3x50`؟', 'Which pattern matches a price like `3.50` exactly, and not `3x50`?'), ['r"\\d\\.\\d{2}"', 'r"\\d.\\d{2}"', 'r"\\d*\\d{2}"', 'r"[\\d.]"'], B('النقطة وحدها تعني أي حرف، و`\\.` تعني النقطة نفسها.', 'A dot by itself means any character, and `\\.` means the dot itself.')),
    T(B('كم عنصراً تعيد `re.findall(r"\\d{2}", "12345")`؟', 'How many items does `re.findall(r"\\d{2}", "12345")` return?'), '2', B('تجد `12` ثم `34`، ويبقى `5` وحده فلا يكفي.', 'It finds `12`, then `34`; the `5` is left alone and is not enough.'), null, 'import re\nprint(len(re.findall(r"\\d{2}", "12345")))'),
    Q(B('مستخدم يدخل رقم جوال. أي دالة تفحصه؟', 'A user enters a mobile number. Which function checks it?'), ['re.fullmatch', 're.search', 're.findall', 're.match'], B('تتأكد من النص كله. والباقي يقبل كلاماً زائداً حول الرقم أو بعده.', 'It makes sure of the whole text. The others accept extra words around the number or after it.')),
    Q(B('`re.search(r"\\d+", text).group()` رفعت `AttributeError`. لماذا؟', '`re.search(r"\\d+", text).group()` raised an `AttributeError`. Why?'), [B('لا يوجد رقم، فالنتيجة `None`', 'There is no digit, so it gave `None`'), B('النص أطول مما تقبله الوحدة', 'The text is longer than the module takes'), B('الدالة `group` تحتاج إلى رقم', 'The method `group` needs a number'), B('النمط مكتوب بشكل خاطئ', 'The pattern is written wrongly')], B('احفظ النتيجة في `m`، ثم اكتب `if m:` قبل استعمالها.', 'Keep the result in `m`, then write `if m:` before you use it.')),
    Q(B('ماذا تعني `[^,]+`؟', 'What does `[^,]+` mean?'), [B('حرف أو أكثر، ليس فاصلة', 'One or more characters, no comma'), B('فاصلة في بداية النص', 'A comma at the start of the text'), B('فاصلة واحدة أو أكثر متتالية', 'One or more commas in a row'), B('أي نص فيه فاصلة واحدة', 'Any text with one comma in it')], B('داخل القوس المربع `^` تعني «عدا»، وخارجه تعني البداية.', 'Inside square brackets `^` means “except”; outside them it means the start.')),
    T(B('أي رمز تضعه حول `cat` حتى لا تجدها داخل `category`؟', 'Which symbol do you put around `cat` so that it is not found inside `category`?'), ['\\b', 'r"\\b"', '\\b\\b'], B('هذا حد الكلمة: مكان بين حرف وما ليس حرفاً.', 'The word boundary: a place between a letter and something that is not one.')),
    Q(B('لماذا نكتب `r` قبل النمط؟', 'Why do we write an `r` before a pattern?'), [B('لتصل `\\` إلى `re` كما هي', 'So that `\\` reaches `re` as it is'), B('ليصبح البحث في النص أسرع بكثير', 'So that the search runs faster'), B('لأن `re` ترفض غيره', 'Because `re` refuses other texts'), B('لتتجاهل حالة الحروف', 'So that the case of letters is ignored')], B('دونها تصبح `"\\b"` حرف تحكم، ولا يظهر أي خطأ.', 'Without it, `"\\b"` becomes a control character, and no error shows.')),
    Q(B('أي نص لا يطابقه `ab*c` كاملاً؟', 'Which text does `ab*c` not match in full?'), ['acbb', 'ac', 'abc', 'abbbc'], B('العلامة `*` تخص `b` وحدها، وتقبلها صفر مرة أو أكثر.', 'The `*` belongs to the `b` alone, zero times or more.')),
    O(B('رتّب كتابة نمط تثق به.', 'Put in order the writing of a pattern you can trust.'), [B('اكتب أمثلة صحيحة وخاطئة', 'Write right and wrong examples'), B('اكتب نمطاً بسيطاً', 'Write a simple pattern'), B('جرّبه على الصحيحة', 'Try it on the right ones'), B('جرّبه على الخاطئة', 'Try it on the wrong ones'), B('شدّد ما مر بالخطأ', 'Tighten what passed by mistake')], B('النمط الذي لم تجرب عليه ما يجب رفضه يقبل أكثر مما تظن.', 'A pattern you never tried on what it should refuse accepts more than you think.'))
  ]
};
