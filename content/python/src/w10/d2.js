// Python week 10, day 2 — groups, named groups, groupdict, finditer, alternation, greedy and lazy, a backreference, findall with groups.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (howto/regex, library/re).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('استخرج الأجزاء: المجموعات', 'Take out the parts: groups'),
  goal: B('تحوّل سطر نص إلى قاموس: التاريخ في مكان، والمبلغ في مكان، والاسم في مكان.',
    'Turn a line of text into a dictionary: the date in one place, the amount in another, the name in a third.'),
  learn: [
    L(B('القوسان يحفظان جزءاً', 'Round brackets keep a part'),
      B('النمط يجد السطر، لكنك تريد **أجزاءه**. ضع كل جزء تريده بين قوسين، وهذه **مجموعة**:\n\n`(\\d{4})-(\\d{2})-(\\d{2})`\n\nوبعد المطابقة:\n\n- `m.group(0)` أو `m[0]`: كل ما طابق.\n- `m[1]` و`m[2]`: الأجزاء بترتيب **القوس المفتوح**.\n- `m.groups()`: كل الأجزاء في tuple، فتفكها إلى متغيرات.\n\nوالمجموعة التي لم تشارك في المطابقة، مثل جزء اختياري غير موجود، قيمتها `None`.\n\nوكل ما يخرج نص. حوّل الأرقام بنفسك.',
        'The pattern finds the line, but you want its **parts**. Put each part you want in round brackets; this is a **group**:\n\n`(\\d{4})-(\\d{2})-(\\d{2})`\n\nAfter a match:\n\n- `m.group(0)` or `m[0]`: all that matched.\n- `m[1]` and `m[2]`: the parts, in the order of the **opening bracket**.\n- `m.groups()`: all the parts in a tuple, ready to unpack.\n\nA group that took no part in the match, such as an optional part that is missing, has the value `None`.\n\nEverything that comes out is text. Convert the numbers yourself.'),
      `import re

m = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", "delivered on 2026-03-09 at noon")
print(m[0], "|", m[1], "|", m.groups())
year, month, day = map(int, m.groups())
print(day, month, year)

PRICE = r"(\\d+)(\\.\\d+)? (SAR|USD)"
for text in ["99 SAR", "12.50 USD"]:
    print(re.search(PRICE, text).groups())`, null, { run: 1 }),
    L(B('سمِّ المجموعات', 'Name the groups'),
      B('`m[4]` لا تقول شيئاً. وإذا أضفت قوساً في البداية تغيرت كل الأرقام.\n\n**المجموعة المسماة**: `(?P<name>...)`. ثم `m["name"]`، والأفضل `m.groupdict()`: قاموس جاهز من سطر النص.\n\nوللسطور الكثيرة: `re.finditer(pattern, text)` تعطيك كائن مطابقة بعد آخر. تختلف عن `findall` في أنك تحتفظ بالأسماء والمكان.\n\nالنتيجة قائمة قواميس، وهي الشكل الذي تعمل عليه كل أدواتك من الأسبوع الخامس: الجمع والتجميع وJSON.',
        '`m[4]` tells you nothing. And if you add a bracket at the start, all the numbers change.\n\nA **named group** is `(?P<name>...)`. Then `m["name"]`, or better `m.groupdict()`: a dictionary, ready, from a line of text.\n\nFor many lines, `re.finditer(pattern, text)` gives you one match object after another. It differs from `findall` in that you keep the names and the position.\n\nThe result is a list of dictionaries, the shape that all your tools from week 5 work on: sums, grouping and JSON.'),
      `import re

LINE = r"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<shop>[\\w ]+): (?P<amount>[\\d.]+) SAR"

text = """2026-03-09 Panda: 145.50 SAR
2026-03-09 Al Noor Books: 60 SAR
note: call the bank
2026-03-11 Panda: 32.25 SAR"""

rows = [m.groupdict() for m in re.finditer(LINE, text)]
for row in rows:
    row["amount"] = float(row["amount"])
    print(row)
print("Panda:", sum(r["amount"] for r in rows if r["shop"] == "Panda"))`, null, { run: 1 }),
    L(B('`findall` تتغير مع الأقواس', '`findall` changes with brackets'),
      B('هذه مفاجأة يقع فيها الجميع:\n\n- دون مجموعات: `findall` تعيد المطابقة كلها.\n- مع مجموعة واحدة: تعيد **ما داخل القوسين فقط**.\n- مع أكثر من واحدة: تعيد tuple لكل مطابقة.\n\nإذا وضعت القوسين للتجميع فقط، كما في `(ab)+` أو `(SAR|USD)`، فقدت بقية النص. الحل قوسان **لا يحفظان**: `(?:...)`. يجمعان ولا يدخلان في النتيجة ولا في الترقيم.\n\nقاعدة: `(?:...)` للتجميع، و`(?P<name>...)` لما تريد أخذه. وهكذا يقرأ غيرك النمط ويعرف قصدك.',
        'This is a surprise that catches everyone:\n\n- With no groups, `findall` returns the whole match.\n- With one group, it returns **only what is inside the brackets**.\n- With more than one, it returns a tuple for each match.\n\nIf you put brackets only to gather things, as in `(ab)+` or `(SAR|USD)`, you lose the rest of the text. The cure is brackets that **do not keep**: `(?:...)`. They gather, and stay out of the result and the numbering.\n\nA rule: `(?:...)` to gather, and `(?P<name>...)` for what you want to take. Then others read the pattern and know what you meant.'),
      `import re

text = "paid 99 SAR, 12.50 USD and 7 SAR"

print(re.findall(r"\\d+(\\.\\d+)? (SAR|USD)", text), "<- where are the amounts?")
print(re.findall(r"\\d+(?:\\.\\d+)? (?:SAR|USD)", text))
print(re.findall(r"(\\d+(?:\\.\\d+)?) (SAR|USD)", text))`, null, { run: 1 }),
    L(B('هذا أو ذاك: `|`', 'This or that: `|`'),
      B('`cat|dog` تطابق أحدهما. والعلامة `|` تأخذ **كل ما على يمينها ويسارها** حتى القوس.\n\nلذلك `Order: \\d+|Invoice: \\d+` معناها نمطان كاملان. وإذا أردت الاختيار في الكلمة وحدها فاكتب `(?:Order|Invoice): \\d+`.\n\nو`re` تجرب البدائل **من اليسار** وتأخذ أول ما ينجح، لا أطول ما ينجح. `Jan|January` تجد `Jan` داخل `January`. ضع الأطول أولاً.\n\nوإذا كانت الكلمات من قائمة فابنِ النمط بالكود، ومرر كل كلمة على `re.escape`. تضع `\\` قبل كل رمز خاص، فلا تتحول `C++` أو `a.b` إلى معنى آخر.',
        '`cat|dog` matches either. The sign `|` takes **everything to its left and right**, up to a bracket.\n\nSo `Order: \\d+|Invoice: \\d+` means two whole patterns. To choose only the word, write `(?:Order|Invoice): \\d+`.\n\n`re` tries the choices **from the left** and takes the first that works, not the longest. `Jan|January` finds `Jan` inside `January`. Put the longest first.\n\nIf the words come from a list, build the pattern in code and pass each word through `re.escape`. It puts a `\\` before each special symbol, so that `C++` or `a.b` does not take on another meaning.'),
      `import re

text = "Order: 17, Invoice: 88, Refund: 5"
print(re.findall(r"Order|Invoice: \\d+", text))
print(re.findall(r"(?:Order|Invoice): \\d+", text))

print(re.findall(r"Jan|January", "January"), re.findall(r"January|Jan", "January"))

skills = ["C++", "Python", "SQL", "Node.js"]
pattern = "|".join(re.escape(s) for s in sorted(skills, key=len, reverse=True))
print(pattern)
print(re.findall(pattern, "I know Python, C++ and NodeXjs"))`, null, { run: 1 }),
    L(B('الطماع والكسول', 'Greedy and lazy'),
      B('`+` و`*` **طماعتان**: تأخذان أكثر ما يمكن ثم تتراجعان إذا لزم. `<.+>` على `<b>hi</b>` تأخذ من أول `<` إلى **آخر** `>`.\n\nأضف `?` بعد الكمية فتصبح **كسولة**: `<.+?>` تأخذ أقل ما يمكن.\n\nوالأفضل غالباً أن تقول ما **لا** تريده: `<[^>]+>` أي كل شيء حتى `>`. أوضح، وأسرع، ولا يتجاوز الحد.\n\nو`\\1` داخل النمط تعني «النص نفسه الذي أخذته المجموعة 1». بها تجد كلمة مكررة: `\\b(\\w+) \\1\\b`.\n\nوأنماط `<...>` هنا للتدريب فقط. ملفات HTML الحقيقية لها أداة أخرى ستأتي في الأسبوع 16.',
        '`+` and `*` are **greedy**: they take as much as they can, then step back if they must. `<.+>` on `<b>hi</b>` takes from the first `<` to the **last** `>`.\n\nAdd a `?` after the quantifier and it becomes **lazy**: `<.+?>` takes as little as it can.\n\nMostly it is better to say what you do **not** want: `<[^>]+>`, everything up to a `>`. It is clearer, faster, and does not run past the limit.\n\n`\\1` inside a pattern means “the same text that group 1 took”. With it you find a repeated word: `\\b(\\w+) \\1\\b`.\n\nThe `<...>` patterns here are only for practice. Real HTML has another tool, which comes in week 16.'),
      `import re

html = "<b>Sale</b> on <i>bags</i>"
print(re.findall(r"<.+>", html))
print(re.findall(r"<.+?>", html))
print(re.findall(r"<[^>]+>", html))

line = 'name="Sara" city="Riyadh"'
print(re.findall(r'"(.+)"', line))
print(re.findall(r'"([^"]+)"', line))
print(dict(re.findall(r'(\\w+)="([^"]*)"', line)))

print(re.findall(r"\\b(\\w+) \\1\\b", "send the the file to to Omar"))`, null, { run: 1 })
  ],
  practice: [
    P('خذ خمسة سطور من سجل عندك، واكتب نمطاً بأسماء: الوقت والمستوى والرسالة.', 'Take five lines from a log of yours and write a pattern with names: time, level and message.', 'خمسة قواميس بـ `m.groupdict()`.', 'Five dictionaries, with `m.groupdict()`.'),
    P('جرّب `re.findall(r"(ab)+", "ababab")`، ثم `(?:ab)+`.', 'Try `re.findall(r"(ab)+", "ababab")`, then `(?:ab)+`.', '`[\'ab\']` ثم `[\'ababab\']`. القوسان الأولان يحفظان آخر تكرار فقط.', '`[\'ab\']`, then `[\'ababab\']`. The first brackets keep only the last repeat.'),
    P('ابحث عن الكلمات المكررة في مقال كتبته، بـ `\\1`.', 'Look for repeated words in an article you wrote, with `\\1`.', 'العين تتجاوز «في في»، والنمط لا يتجاوزها.', 'The eye skips “the the”; the pattern does not.'),
    P('غيّر الترتيب في `January|Jan` وانظر إلى الفرق.', 'Change the order in `January|Jan` and see the difference.', 'أول بديل ينجح هو الذي يُؤخذ.', 'The first choice that works is the one taken.'),
    P('استخرج الاسم والامتداد من أسماء ملفات بنمط، ثم بـ `Path`.', 'Take the name and extension out of file names with a pattern, then with `Path`.', '`Path` أقصر وأصح. النمط ليس الجواب دائماً.', '`Path` is shorter and more correct. A pattern is not always the answer.'),
    P('اكتب نمطاً لأول سطر في بريد طلب، واختبره على ثلاث رسائل حقيقية بعد حذف الأسماء.', 'Write a pattern for the first line of an order email, and test it on three real messages with the names removed.', 'هل اختلف الشكل في واحدة؟ هذا هو الواقع دائماً.', 'Is one of them different? Real life is always like this.')
  ],
  drills: [
    D(B('اكتب `parse(line)`: من `"2026-03-09 Panda 145.50"` إلى `{"date": ..., "shop": ..., "amount": 145.5}`، أو `None` إذا لم يطابق السطر كله. اسم المتجر كلمة واحدة.', 'Write `parse(line)`: from `"2026-03-09 Panda 145.50"` to `{"date": ..., "shop": ..., "amount": 145.5}`, or `None` if the whole line does not fit. The shop is one word.'),
      'import re\n\ndef parse(line):\n    return None\n', { test: 'assert parse("2026-03-09 Panda 145.50") == {"date": "2026-03-09", "shop": "Panda", "amount": 145.5}, str(parse("2026-03-09 Panda 145.50"))\nassert parse("2026-03-11 Jarir 60")["amount"] == 60.0\nassert parse("call the bank") is None\nassert parse("2026-03-09 Panda 145.50 paid") is None' },
      [B('ثلاث مجموعات مسماة و`fullmatch`.', 'Three named groups and `fullmatch`.'), B('`r"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<shop>\\w+) (?P<amount>\\d+(?:\\.\\d+)?)"`', '`r"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<shop>\\w+) (?P<amount>\\d+(?:\\.\\d+)?)"`')],
      'import re\n\nLINE = r"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<shop>\\w+) (?P<amount>\\d+(?:\\.\\d+)?)"\n\ndef parse(line):\n    m = re.fullmatch(LINE, line)\n    if not m:\n        return None\n    row = m.groupdict()\n    row["amount"] = float(row["amount"])\n    return row\n'),
    D(B('أصلح `amounts(text)`: تعيد المبلغ مع العملة كاملاً، مثل `"12.50 USD"`، وليس أجزاء منه.', 'Fix `amounts(text)`: it returns the whole amount with its currency, such as `"12.50 USD"`, not pieces of it.'),
      'import re\n\ndef amounts(text):\n    return re.findall(r"\\d+(\\.\\d+)? (SAR|USD)", text)\n', { test: 'assert amounts("99 SAR, 12.50 USD, 5 EUR") == ["99 SAR", "12.50 USD"], str(amounts("99 SAR, 12.50 USD, 5 EUR"))\nassert amounts("") == []' },
      [B('القوسان للتجميع فقط هنا.', 'The brackets are only for gathering here.'), B('`(?:...)` في المكانين.', '`(?:...)` in both places.')],
      'import re\n\ndef amounts(text):\n    return re.findall(r"\\d+(?:\\.\\d+)? (?:SAR|USD)", text)\n'),
    D(B('اكتب `pairs(text)`: من `color=red; size="XL big"; qty=3` إلى قاموس. القيمة كلمة، أو أي شيء بين علامتي `"`.', 'Write `pairs(text)`: from `color=red; size="XL big"; qty=3` to a dictionary. A value is one word, or anything between two `"` marks.'),
      'import re\n\ndef pairs(text):\n    return dict(re.findall(r"(\\w+)=(\\w+)", text))\n', { test: 'got = pairs(\'color=red; size="XL big"; qty=3\')\nassert got == {"color": "red", "size": "XL big", "qty": "3"}, str(got)\nassert pairs(\'note=""\') == {"note": ""}\nassert pairs("") == {}' },
      [B('بديلان للقيمة: `"([^"]*)"|(\\w+)`.', 'Two choices for the value: `"([^"]*)"|(\\w+)`.'), B('ثلاث مجموعات: الاسم وقيمتان، وإحداهما فارغة: `quoted or plain`.', 'Three groups: the name and two values, one of them empty: `quoted or plain`.')],
      'import re\n\ndef pairs(text):\n    found = re.findall(r\'(\\w+)=(?:"([^"]*)"|(\\w+))\', text)\n    return {name: quoted or plain for name, quoted, plain in found}\n'),
    D(B('اكتب `count_words(text, words)`: كم مرة تظهر كل كلمة من القائمة كلمةً مستقلة، دون فرق بين الحروف. الكلمات قد يكون فيها رموز مثل `node.js`.', 'Write `count_words(text, words)`: how many times each word of the list appears standing by itself, in capital or small letters. Words may hold symbols, such as `node.js`.'),
      'import re\n\ndef count_words(text, words):\n    return {w: len(re.findall(w, text)) for w in words}\n', { test: 'got = count_words("Node.js and nodeXjs, SQL, sql, NoSQL", ["node.js", "sql"])\nassert got == {"node.js": 1, "sql": 2}, str(got)' },
      [B('`re.escape(w)` بين `\\b` و`\\b`.', '`re.escape(w)` between two `\\b`.'), B('وحّد الحروف: `text.lower()` و`w.lower()`.', 'Make the case equal: `text.lower()` and `w.lower()`.')],
      'import re\n\ndef count_words(text, words):\n    text = text.lower()\n    return {w: len(re.findall(r"\\b" + re.escape(w.lower()) + r"\\b", text)) for w in words}\n'),
    D(B('اكتب `doubled(text)`: قائمة الكلمات المكررة مرتين متتاليتين، بحروف صغيرة، حتى لو اختلفت حالة الحروف أو زادت المسافات.', 'Write `doubled(text)`: a list of the words repeated twice in a row, in small letters, even if the case differs or there are extra spaces.'),
      'import re\n\ndef doubled(text):\n    return []\n', { test: 'assert doubled("The the file  is is ready, not this isle") == ["the", "is"], str(doubled("The the file  is is ready, not this isle"))\nassert doubled("one two one") == []' },
      [B('`\\1` تعيد نص المجموعة الأولى.', '`\\1` brings back the text of the first group.'), B('`r"\\b(\\w+)\\s+\\1\\b"` على `text.lower()`.', '`r"\\b(\\w+)\\s+\\1\\b"` on `text.lower()`.')],
      'import re\n\ndef doubled(text):\n    return re.findall(r"\\b(\\w+)\\s+\\1\\b", text.lower())\n')
  ],
  code: [
    C(B('من سجل نصي إلى ملخص', 'From a text log to a summary'),
      `import re
from collections import Counter

LOG = """2026-03-09 03:00:01 INFO  started
2026-03-09 03:00:02 ERROR order=1002 code=503 service busy
2026-03-09 03:00:04 ERROR order=1007 code=404 not found
2026-03-09 03:00:05 ERROR order=1009 code=503 service busy
broken line
2026-03-09 03:00:09 INFO  finished"""

LINE = r"(?P<day>\\S+) (?P<time>\\S+) (?P<level>[A-Z]+)\\s+(?P<message>.+)"

rows, unread = [], []
for text in LOG.splitlines():
    m = re.fullmatch(LINE, text)
    if m:
        rows.append(m.groupdict())
    else:
        unread.append(text)

errors = [r for r in rows if r["level"] == "ERROR"]
codes = Counter(re.search(r"code=(\\d+)", r["message"])[1] for r in errors)
print("lines:", len(rows), "| errors:", len(errors), "| by code:", dict(codes))
print("orders:", [re.search(r"order=(\\d+)", r["message"])[1] for r in errors])
print("not understood:", unread)`),
    C(B('قراءة نمط طويل على أجزاء', 'Build a long pattern from parts'),
      `import re

DATE = r"(?P<date>\\d{4}-\\d{2}-\\d{2})"
NAME = r"(?P<name>[A-Z]\\w+(?: [A-Z]\\w+)*)"
MONEY = r"(?P<amount>\\d[\\d,]*(?:\\.\\d+)?) (?P<currency>SAR|USD)"

PAYMENT = rf"{DATE}: {NAME} paid {MONEY}"

for text in ["2026-03-09: Sara Ahmed paid 1,250.50 SAR",
             "2026-03-10: Omar paid 40 USD",
             "2026-03-11: refund 40 USD"]:
    m = re.fullmatch(PAYMENT, text)
    print(m.groupdict() if m else f"not a payment: {text}")`)
  ],
  words: [
    W('capturing group', 'قوسان يحفظان جزءاً من المطابقة', 'brackets that keep a part of the match', 'r"(\\d{4})-(\\d{2})"'),
    W('named group', 'مجموعة لها اسم بدلاً من رقم', 'a group with a name in place of a number', '(?P<year>\\d{4})'),
    W('match object', 'ما تعيده `search`، وفيه النص والأجزاء والمكان', 'what `search` returns: the text, the parts and the place', 'm.group(), m.start()'),
    W('groupdict()', 'أسماء المجموعات وقيمها في قاموس', 'the names and values of the groups in a dictionary', 'm.groupdict()'),
    W('alternation', 'اختيار بين نمطين أو أكثر', 'a choice between two patterns or more', '(?:SAR|USD)'),
    W('greedy', 'كمية تأخذ أكثر ما يمكن', 'a quantifier that takes as much as it can', '<.+>'),
    W('lazy quantifier', 'كمية تأخذ أقل ما يمكن', 'a quantifier that takes as little as it can', '<.+?>'),
    W('re.finditer()', 'تعطي كائن مطابقة بعد آخر', 'gives one match object after another', 'for m in re.finditer(LINE, text):')
  ],
  read: [
    R('Regular Expression HOWTO: Grouping', 'https://docs.python.org/3/howto/regex.html#grouping', 'المجموعات، ثم المسماة وغير الحافظة.', 'Groups, then the named and the non-capturing ones.'),
    R('regex101', 'https://regex101.com/', 'اختر Python من اليسار، وجرّب أنماط اليوم.', 'Choose Python on the left, and try the patterns of today.')
  ],
  challenge: B('اكتب `bank_sms.py`: عشر رسائل بنكية من عندك (بأرقام مخترعة) في ملف، والناتج جدول: التاريخ والمتجر والمبلغ والعملة، ومجموع كل متجر، وقائمة الرسائل التي لم تُفهم.',
    'Write `bank_sms.py`: ten bank messages like yours (with invented numbers) in a file, and as output a table of date, shop, amount and currency, the total of each shop, and a list of the messages it did not understand.'),
  quiz: [
    Q(B('ما الذي يعيده `re.findall(r"(\\d+) SAR", "5 SAR, 9 SAR")`؟', 'What does `re.findall(r"(\\d+) SAR", "5 SAR, 9 SAR")` return?'), ["['5', '9']", "['5 SAR', '9 SAR']", "[('5',), ('9',)]", "['SAR', 'SAR']"], B('مع مجموعة واحدة تعيد ما داخل القوسين فقط.', 'With one group it returns only what is inside the brackets.'), 'import re\nprint(re.findall(r"(\\d+) SAR", "5 SAR, 9 SAR"))'),
    Q(B('كيف تكتب مجموعة اسمها `city` فيها حروف فقط؟', 'How do you write a group named `city` that holds letters?'), ['(?P<city>[A-Za-z]+)', '(?:city)[A-Za-z]+', '(city=[A-Za-z]+)', '<city>([A-Za-z]+)'], B('تكتب `?P<name>` في أول القوس، ثم النمط بعدها.', '`?P<name>` right after the opening bracket, then the pattern.')),
    T(B('`m = re.search(r"(\\w+)@(\\w+)", "sara@shop")`. ما قيمة `m[2]`؟', '`m = re.search(r"(\\w+)@(\\w+)", "sara@shop")`. What is `m[2]`?'), 'shop', B('الترقيم يبدأ من 1 بترتيب الأقواس، و`m[0]` هي المطابقة كلها.', 'Numbering starts at 1 in the order of the brackets, and `m[0]` is the whole match.'), null, 'import re\nprint(re.search(r"(\\w+)@(\\w+)", "sara@shop")[2])'),
    Q(B('متى تكتب `(?:...)`؟', 'When do you write `(?:...)`?'), [B('للتجميع دون حفظ', 'To gather without keeping'), B('لجزء اختياري دائماً', 'For a part that is optional'), B('للبحث من النهاية', 'To search from the end'), B('لتجاهل حالة الحروف', 'To ignore the case')], B('مثل الاختيار أو التكرار، حين لا تريد الجزء في النتيجة.', 'For a choice or a repeat, when you do not want the part in the result.')),
    Q(B('`<.+>` على `<b>a</b>` تعيد السطر كله. ما أوضح إصلاح؟', '`<.+>` on `<b>a</b>` returns the whole line. What is the clearest fix?'), ['<[^>]+>', '<.*>', '<\\w>', '(<.+>)'], B('«كل شيء عدا `>`» لا يستطيع أن يتجاوز نهاية الوسم.', '“Anything but `>`” cannot run past the end of the tag.')),
    Q(B('النمط `Jan|January` على `January 5`. ماذا يجد؟', 'The pattern `Jan|January` on `January 5`. What does it find?'), ['Jan', 'January', 'January 5', 'None'], B('البدائل تُجرّب من اليسار، وأول ناجح يُؤخذ. ضع الأطول أولاً.', 'The choices are tried from the left, and the first that works is taken. Put the longest first.'), 'import re\nprint(re.search(r"Jan|January", "January 5").group())'),
    T(B('أي دالة في `re` تضع `\\` قبل الرموز الخاصة في كلمة جاءت من مستخدم؟', 'Which function in `re` puts a `\\` before the special symbols of a word that came from a user?'), ['re.escape', 'escape', 're.escape()', 'escape()'], B('دونها تصبح `C++` نمطاً يعني حرف C مكرراً، وكلمة فيها `(` ترفع خطأ.', 'Without it, `C++` becomes a pattern about a repeated C, and a word with a `(` in it raises an error.')),
    Q(B('السطر لم يطابق النمط. ماذا يفعل برنامجك؟', 'A line did not fit the pattern. What does your program do?'), [B('يضعه في قائمة ويعرضها', 'Puts it in a list and shows it'), B('يتجاوزه دون أن يذكره', 'Skips it and says nothing'), B('يتوقف عند أول واحد', 'Stops at the first one'), B('يخمن القيم الناقصة', 'Guesses the missing values')], B('السطر الصامت الضائع قد يكون فاتورة. اعرض العدد دائماً.', 'A line lost in silence may be an invoice. Always show the number.')),
    O(B('رتّب الأجزاء لتطابق `2026-03-09 ERROR disk`، من البداية.', 'Put the parts in order to match `2026-03-09 ERROR disk`, from the start.'), ['(?P<date>\\d{4}-\\d{2}-\\d{2})', '\\s+', '(?P<level>[A-Z]+)', '\\s+(?P<message>.+)'], B('النمط يُقرأ من اليسار مثل النص، جزءاً بعد جزء.', 'A pattern is read from the left like the text, one part after another.'))
  ]
};
