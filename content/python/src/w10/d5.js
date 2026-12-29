// Python week 10, day 5 — messages with several fields, blocks of text, when csv/json/urllib/html tools are right, slow patterns, tokens.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (library/re, urllib.parse, csv).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('من رسالة إلى بيانات، ومتى تترك النمط', 'From a message to data, and when to leave regex'),
  goal: B('تستخرج طلباً كاملاً من نص بريد، وتقول ما الذي نقص، وتختار الأداة الصحيحة عندما لا يكون النمط هو الجواب.',
    'Take a whole order out of the text of an email, say what is missing, and choose the right tool when a pattern is not the answer.'),
  learn: [
    L(B('حقل بعد حقل، لا نمط واحد للرسالة', 'Field by field, not one pattern for the message'),
      B('بريد الطلب فيه رقم وتاريخ وجوال وسطور منتجات. والمبتدئ يكتب نمطاً واحداً يطابق الرسالة كلها. يكفي أن يتغير سطر واحد حتى لا يطابق شيء، ولا تعرف أين المشكلة.\n\nالأقوى: **نمط صغير لكل حقل**، في قاموس.\n\n- كل حقل يُبحث عنه وحده، فترتيب الحقول لا يهم.\n- إذا نقص حقل عرفت **اسمه**.\n- تضيف حقلاً جديداً بسطر واحد.\n\nهذا هو العمل المعتاد على النص **شبه المنظم**: له شكل، لكن الإنسان كتبه أو قالب بريد.\n\nوفرّق بين حقل مطلوب، نقصه يعني رفض الرسالة، وحقل اختياري قيمته `None`.',
        'An order email has a number, a date, a mobile and lines of products. A beginner writes one pattern that matches the whole message. One changed line is enough for nothing to match, and you do not know where the problem is.\n\nStronger: **a small pattern for each field**, in a dictionary.\n\n- Each field is searched by itself, so their order does not matter.\n- If a field is missing, you know its **name**.\n- You add a new field with one line.\n\nThis is the usual work on **semi-structured text**: it has a shape, but a person or an email template wrote it.\n\nTell apart a required field, whose absence means the message is refused, and an optional one, whose value is `None`.'),
      `import re

FIELDS = {
    "order": r"^Order(?: number)?:\\s*(ORD-\\d+)",
    "date": r"^Date:\\s*(\\d{4}-\\d{2}-\\d{2})",
    "mobile": r"^(?:Mobile|Phone):\\s*(05\\d{8})",
    "note": r"^Note:\\s*(.+)",
}
REQUIRED = {"order", "date", "mobile"}

def read_order(text):
    found = {}
    for name, pattern in FIELDS.items():
        m = re.search(pattern, text, flags=re.M | re.I)
        found[name] = m[1] if m else None
    missing = sorted(name for name in REQUIRED if found[name] is None)
    return found, missing

good = """Hello,
Order number: ORD-1042
Phone: 0501234567
Date: 2026-03-09"""
bad = "Order: ORD-1043\\nDate: tomorrow\\nNote: call first"

print(*read_order(good), sep="\\n")
print(*read_order(bad), sep="\\n")`, null, { run: 1 }),
    L(B('سطور متكررة داخل الرسالة', 'Repeated lines inside a message'),
      B('المنتجات سطور لها الشكل نفسه، فهي عمل `finditer` مع `re.M`:\n\n`^\\s*(?P<qty>\\d+)\\s*x\\s*(?P<item>.+?)\\s*@\\s*(?P<price>[\\d.]+)$`\n\nثم **تحقق بالحساب**. إذا كتبت الرسالة مجموعاً فاجمع السطور وقارن. هذا أقوى فحص عندك: نمط تجاوز سطراً، أو سعر قُرئ خطأ، يظهران فوراً في الفرق.\n\nوإذا كان في الملف رسائل كثيرة فقسّمه أولاً على الفاصل بينها، ثم اقرأ كل جزء وحده. لا تسمح لنمط أن يعبر من رسالة إلى التالية.\n\nوتذكّر المبالغ: `Decimal`، لأن المقارنة بالمساواة مع `float` تفشل.',
        'The products are lines of one shape, so they are work for `finditer` with `re.M`:\n\n`^\\s*(?P<qty>\\d+)\\s*x\\s*(?P<item>.+?)\\s*@\\s*(?P<price>[\\d.]+)$`\n\nThen **check with arithmetic**. If the message states a total, add the lines up and compare. It is the strongest check you have: a line that the pattern skipped, or a price read wrongly, shows at once in the difference.\n\nIf a file has many messages, split it first at what separates them, then read each part by itself. Do not let a pattern cross from one message to the next.\n\nRemember that amounts are `Decimal`, because comparing for equality fails with `float`.'),
      `import re
from decimal import Decimal

ITEM = re.compile(r"^\\s*(?P<qty>\\d+)\\s*x\\s*(?P<item>.+?)\\s*@\\s*(?P<price>[\\d.]+)\\s*$", flags=re.M)

def read_items(text):
    items = [m.groupdict() for m in ITEM.finditer(text)]
    total = sum(int(i["qty"]) * Decimal(i["price"]) for i in items)
    stated = re.search(r"^Total:\\s*([\\d.]+)", text, flags=re.M)
    ok = stated is not None and Decimal(stated[1]) == total
    return items, total, ok

mail = """ORD-1042
 3 x Blue pen @ 2.10
 1x Desk lamp @ 89.00
Total: 95.30
---
ORD-1043
 2 x Notebook @ 12.50
 one x Bag @ 120
Total: 145.00"""

for part in mail.split("---"):
    items, total, ok = read_items(part)
    print([(i["qty"], i["item"]) for i in items], total, "ok" if ok else "CHECK: the total differs")`, null, { run: 1 }),
    L(B('متى تترك النمط؟', 'When do you leave regex?'),
      B('بعض الأشكال لها قواعد أكثر مما يظهر، ولها أداة كتبها غيرك واختبرها:\n\n| النص | الأداة | لماذا لا يكفي النمط |\n|---|---|---|\n| JSON | `json` | أقواس داخل أقواس |\n| CSV | `csv` (الأسبوع 11) | فاصلة داخل علامتي اقتباس |\n| HTML | `BeautifulSoup` (الأسبوع 16) | وسوم متداخلة وناقصة |\n| عنوان ويب | `urllib.parse` | ترميز `%20` وترتيب المدخلات |\n| مسار ملف | `pathlib` | فواصل كل نظام |\n| تاريخ معروف الشكل | `datetime.strptime` | تقويم وسنة كبيسة |\n\nوأحياناً تكفي دالة نص: `startswith` و`in` و`split` و`removeprefix` أوضح من نمط يفعل الشيء نفسه.\n\nالقاعدة: النمط للنص الذي **لا توجد له أداة**.',
        'Some forms have more rules than you can see, and a tool that others wrote and tested:\n\n| Text | Tool | Why a pattern is not enough |\n|---|---|---|\n| JSON | `json` | brackets inside brackets |\n| CSV | `csv` (week 11) | a comma between quotes |\n| HTML | `BeautifulSoup` (week 16) | tags nested and missing |\n| a web address | `urllib.parse` | `%20` and the order of the inputs |\n| a file path | `pathlib` | the separators of each system |\n| a date of known form | `datetime.strptime` | a calendar and leap years |\n\nAt times a text method is enough: `startswith`, `in`, `split` and `removeprefix` are clearer than a pattern that does the same.\n\nThe rule: a pattern is for text that **has no tool**.'),
      `import csv
import io
import re
from urllib.parse import parse_qs, urlparse

line = '1042,"Ahmed, Sara",1250'
print("split:", line.split(","))
print("csv:  ", next(csv.reader(io.StringIO(line))))

url = "https://shop.example.com/search?q=blue%20pen&page=2"
print("regex:       ", re.search(r"q=([^&]+)", url)[1])
print("urllib.parse:", parse_qs(urlparse(url).query))

print("INV-2026-7".removeprefix("INV-"), "ORD-1042".startswith("ORD-"))`, null, { run: 1 }),
    L(B('نمط قد يوقف خادمك', 'A pattern that can stop your server'),
      B('عندما لا يطابق النمط، تعود `re` وتجرب كل تقسيم آخر ممكن. وفي بعض الأنماط يتضاعف عدد التقسيمات مع **كل حرف زائد**. هذا هو **الرجوع الكارثي** (catastrophic backtracking).\n\nالشكل الخطر: تكرار داخل تكرار، مثل `(a+)+` أو `(\\w+\\s?)*`، وبعده شيء لا يتحقق. نص من 40 حرفاً يكفي ليعمل البرنامج ساعات. ومهاجم يرسله في خانة بريد فيوقف موقعك. لهذا الهجوم اسم: ReDoS.\n\nالوقاية:\n\n1. لا تكرر ما في داخله تكرار، إلا إذا كان بين التكرارين فاصل إجباري.\n2. استعمل `[^"]*` بدلاً من `.*`.\n3. **ضع حداً لطول المدخل** قبل الفحص: بريد أطول من 254 حرفاً يُرفض مباشرة.\n4. لا تشغّل نمطاً كتبه مستخدم.',
        'When a pattern does not match, `re` goes back and tries every other way to cut the text. In some patterns the number of ways doubles with **each extra character**. This is **catastrophic backtracking**.\n\nThe dangerous shape is a repeat inside a repeat, such as `(a+)+` or `(\\w+\\s?)*`, followed by something that fails. A text of 40 characters is enough to keep a program busy for hours. An attacker sends it in an email box and stops your site. The attack has a name: ReDoS.\n\nHow to prevent it:\n\n1. Do not repeat what has a repeat inside it, unless a required separator stands between the two.\n2. Use `[^"]*` in place of `.*`.\n3. **Limit the length of the input** before the check: an email over 254 characters is refused straight away.\n4. Do not run a pattern written by a user.'),
      `import re
import time

def seconds(pattern, text):
    start = time.perf_counter()
    re.search(pattern, text)
    return time.perf_counter() - start

short, longer = "a" * 14 + "!", "a" * 20 + "!"
slow = seconds(r"^(a+)+$", longer)
print("six more letters made it at least 10 times slower:", slow > 10 * seconds(r"^(a+)+$", short))
print("the same meaning, written safely, is faster:", seconds(r"^a+$", longer) < slow / 10)

def valid_email(text):
    """A first check only; the real proof is a message that arrives."""
    return len(text) <= 254 and re.fullmatch(r"[^@\\s]+@[^@\\s]+\\.[^@\\s.]+", text) is not None

print([valid_email(t) for t in ["sara@example.com", "sara@example", "a b@x.sa", "x" * 300 + "@x.sa"]])`, null, { run: 1 }),
    L(B('قسّم إلى وحدات: tokens', 'Cut into units: tokens'),
      B('أمر مثل `add 3 "blue pen" 2.50` فيه كلمة وعدد ونص بين علامتين. ونمط واحد للأمر كله يصبح ضخماً.\n\nالحل المعروف: قسّم النص إلى **وحدات** (tokens)، لكل منها **نوع**. النمط قائمة بدائل، كل بديل مجموعة مسماة، و`m.lastgroup` تعطيك اسم النوع الذي طابق.\n\nثلاث نقاط مهمة:\n\n1. الترتيب: العدد العشري قبل الصحيح، لأن أول بديل ناجح يُؤخذ.\n2. آخر بديل `(?P<bad>.)` يمسك أي حرف غير مفهوم. دونه **تتجاوزه `finditer` بصمت**.\n3. تجاهل المسافات بعد التعرف عليها.\n\nهكذا تبدأ كل لغة برمجة قراءة الكود، ومنها بايثون.',
        'A command such as `add 3 "blue pen" 2.50` has a word, a number and a text in quotes. One pattern for the whole command grows huge.\n\nThe known solution is to cut the text into units, **tokens**, each with a **kind**. The pattern is a list of choices, each choice a named group, and `m.lastgroup` gives you the name of the kind that matched.\n\nThree points matter:\n\n1. The order: a decimal number before a whole one, because the first choice that works is taken.\n2. A last choice, `(?P<bad>.)`, catches any character that is not understood. Without it, **`finditer` skips it in silence**.\n3. Leave the spaces out after you have recognised them.\n\nThis is how every programming language begins to read code, Python included.'),
      `import re

TOKEN = re.compile(r"""
    (?P<number>\\d+(?:\\.\\d+)?)
  | "(?P<text>[^"]*)"
  | (?P<word>[a-z]+)
  | (?P<space>\\s+)
  | (?P<bad>.)
""", flags=re.X | re.I)

def tokens(line):
    out = []
    for m in TOKEN.finditer(line):
        kind = m.lastgroup
        if kind == "bad":
            raise ValueError(f"cannot read {m[0]!r} at place {m.start()}")
        if kind != "space":
            out.append((kind, m[kind]))
    return out

print(tokens('add 3 "blue pen" 2.50'))
try:
    tokens("add 3 $ pen")
except ValueError as e:
    print(e)`, null, { run: 1 })
  ],
  practice: [
    P('خذ رسالة طلب أو حجز من بريدك، واكتب `FIELDS` لها بأربعة حقول.', 'Take an order or booking message from your mailbox and write `FIELDS` for it with four fields.', 'جرّبها على رسالتين أخريين من المرسل نفسه.', 'Try it on two more messages from the same sender.'),
    P('احذف سطراً من الرسالة وشغّل. هل يقول البرنامج ما الذي نقص؟', 'Remove a line from the message and run it. Does the program say what is missing?', 'اسم الحقل، وليس `AttributeError`.', 'The name of the field, not an `AttributeError`.'),
    P('جرّب نمطك على رسالة فيها طلبان. هل اختلطت الحقول؟', 'Try your pattern on a message with two orders. Did the fields mix?', 'قسّم الرسالة أولاً.', 'Split the message first.'),
    P('حلل رابطاً طويلاً من متجر بـ `urlparse` و`parse_qs`.', 'Take a long address from a shop apart with `urlparse` and `parse_qs`.', 'المدخلات في قاموس، وكل قيمة قائمة.', 'The inputs are in a dictionary, and each value is a list.'),
    P('جرّب `(a+)+$` على 24 حرفاً ثم 26. اضغط `Ctrl+C` إذا طال.', 'Try `(a+)+$` on 24 letters, then 26. Press `Ctrl+C` if it takes long.', 'كل حرف يضاعف الوقت. لا تجرّب 40.', 'Each letter doubles the time. Do not try 40.'),
    P('احذف بديل `bad` من المقسّم، وجرّب `add 3 $ pen`.', 'Remove the choice `bad` from the tokenizer and try `add 3 $ pen`.', 'اختفت `$` دون أي كلمة. هذا هو الخطر.', 'The `$` is gone without a word. That is the danger.')
  ],
  drills: [
    D(B('اكتب `read_message(text)`: تعيد `{"order": ..., "amount": ...}` من سطور مثل `Order: 1042` و`Amount: 99.50 SAR` بأي ترتيب، وترفع `ValueError` فيه **اسم** الحقل الناقص.', 'Write `read_message(text)`: it returns `{"order": ..., "amount": ...}` from lines such as `Order: 1042` and `Amount: 99.50 SAR` in any order, and raises a `ValueError` with the **name** of the missing field.'),
      'import re\n\ndef read_message(text):\n    m = re.search(r"Order: (\\d+)\\nAmount: ([\\d.]+)", text)\n    return {"order": m[1], "amount": m[2]}\n', { test: 'assert read_message("Order: 1042\\nAmount: 99.50 SAR") == {"order": "1042", "amount": "99.50"}\nassert read_message("Hi\\nAmount: 7 SAR\\nthanks\\nOrder: 8") == {"order": "8", "amount": "7"}\ntry:\n    read_message("Order: 5")\nexcept ValueError as e:\n    assert "amount" in str(e), str(e)\nelse:\n    assert False, "a missing field must raise"' },
      [B('قاموس من اسم الحقل إلى نمطه، وحلقة.', 'A dictionary from the field name to its pattern, and a loop.'), B('`if not m: raise ValueError(f"missing: {name}")`', '`if not m: raise ValueError(f"missing: {name}")`')],
      'import re\n\nFIELDS = {"order": r"^Order: (\\d+)", "amount": r"^Amount: ([\\d.]+)"}\n\ndef read_message(text):\n    out = {}\n    for name, pattern in FIELDS.items():\n        m = re.search(pattern, text, flags=re.M)\n        if not m:\n            raise ValueError(f"missing: {name}")\n        out[name] = m[1]\n    return out\n'),
    D(B('اكتب `items(text)`: من سطور مثل `2 x Pen @ 3.50` إلى قائمة `(العدد، الاسم، السعر)` من نوع `int` ونص و`Decimal`. تجاهل السطور الأخرى.', 'Write `items(text)`: from lines such as `2 x Pen @ 3.50` to a list of `(count, name, price)` as an `int`, a text and a `Decimal`. Leave other lines out.'),
      'import re\nfrom decimal import Decimal\n\ndef items(text):\n    return []\n', { test: 'got = items("Order 7\\n2 x Blue pen @ 3.50\\n  1x Bag @ 120\\nTotal: 127.00")\nassert got == [(2, "Blue pen", Decimal("3.50")), (1, "Bag", Decimal("120"))], str(got)\nassert items("") == []' },
      [B('`re.finditer(..., flags=re.M)` مع ثلاث مجموعات.', '`re.finditer(..., flags=re.M)` with three groups.'), B('`r"^\\s*(\\d+)\\s*x\\s*(.+?)\\s*@\\s*([\\d.]+)\\s*$"`', '`r"^\\s*(\\d+)\\s*x\\s*(.+?)\\s*@\\s*([\\d.]+)\\s*$"`')],
      'import re\nfrom decimal import Decimal\n\nITEM = re.compile(r"^\\s*(\\d+)\\s*x\\s*(.+?)\\s*@\\s*([\\d.]+)\\s*$", flags=re.M)\n\ndef items(text):\n    return [(int(m[1]), m[2], Decimal(m[3])) for m in ITEM.finditer(text)]\n'),
    D(B('اكتب `query(url, name)`: قيمة المدخل من رابط، بعد فك `%20`، أو `None`. استعمل الأداة المناسبة.', 'Write `query(url, name)`: the value of an input in an address, with `%20` decoded, or `None`. Use the right tool.'),
      'import re\n\ndef query(url, name):\n    m = re.search(name + r"=(\\w+)", url)\n    return m[1] if m else None\n', { test: 'u = "https://x.example/s?subject=a&q=blue%20pen&page=2#top"\nassert query(u, "q") == "blue pen", str(query(u, "q"))\nassert query(u, "page") == "2"\nassert query(u, "ject") is None\nassert query("https://x.example/", "q") is None' },
      [B('`from urllib.parse import urlparse, parse_qs`', '`from urllib.parse import urlparse, parse_qs`'), B('القيمة قائمة: خذ العنصر الأول إذا وُجد.', 'The value is a list: take the first item if there is one.')],
      'from urllib.parse import parse_qs, urlparse\n\ndef query(url, name):\n    values = parse_qs(urlparse(url).query).get(name)\n    return values[0] if values else None\n'),
    D(B('اكتب `split_orders(text)`: قسّم نصاً طويلاً إلى طلبات، كل طلب يبدأ بسطر أوله `ORD-` وأرقام. أعد قاموساً من الرقم إلى بقية النص دون المسافات حوله.', 'Write `split_orders(text)`: cut a long text into orders, each beginning with a line that starts with `ORD-` and digits. Return a dictionary from the number to the rest of its text, trimmed.'),
      'import re\n\ndef split_orders(text):\n    return {}\n', { test: 'got = split_orders("intro\\nORD-1\\npen\\nbag\\nORD-22\\nsee ORD-1 too\\n")\nassert got == {"ORD-1": "pen\\nbag", "ORD-22": "see ORD-1 too"}, str(got)\nassert split_orders("nothing") == {}' },
      [B('`re.split` مع مجموعة تبقي الرقم في النتيجة.', '`re.split` with a group keeps the number in the result.'), B('`parts = re.split(r"^(ORD-\\d+)$", text, flags=re.M)`، ثم `zip(parts[1::2], parts[2::2])`.', '`parts = re.split(r"^(ORD-\\d+)$", text, flags=re.M)`, then `zip(parts[1::2], parts[2::2])`.')],
      'import re\n\ndef split_orders(text):\n    parts = re.split(r"^(ORD-\\d+)$", text, flags=re.M)\n    return {number: body.strip() for number, body in zip(parts[1::2], parts[2::2])}\n'),
    D(B('اكتب `calc(text)`: قسّم مثل `12 + 3 - 4` إلى أعداد وعلامتي `+` و`-`، واحسب الناتج. أي حرف آخر يرفع `ValueError`. لا تستعمل `eval`.', 'Write `calc(text)`: cut a text such as `12 + 3 - 4` into numbers and the signs `+` and `-`, and work out the result. Any other character raises a `ValueError`. Do not use `eval`.'),
      'import re\n\ndef calc(text):\n    return sum(int(n) for n in re.findall(r"\\d+", text))\n', { test: 'assert calc("12 + 3 - 4") == 11, str(calc("12 + 3 - 4"))\nassert calc("7") == 7\nassert calc("10-20") == -10\nfor bad in ["2 * 3", "5 + x"]:\n    try:\n        calc(bad)\n    except ValueError:\n        pass\n    else:\n        assert False, "accepted: " + bad' },
      [B('افحص الشكل كله أولاً: `r"\\d+(?:[+-]\\d+)*"` بعد حذف المسافات.', 'Check the whole shape first: `r"\\d+(?:[+-]\\d+)*"`, with the spaces removed.'), B('ثم `re.findall(r"[+-]?\\d+", text)`، و`int("-4")` تعمل.', 'Then `re.findall(r"[+-]?\\d+", text)`; `int("-4")` works.')],
      'import re\n\ndef calc(text):\n    text = re.sub(r"\\s+", "", text)\n    if not re.fullmatch(r"\\d+(?:[+-]\\d+)*", text):\n        raise ValueError(f"cannot read {text!r}")\n    return sum(int(n) for n in re.findall(r"[+-]?\\d+", text))\n')
  ],
  code: [
    C(B('قارئ رسائل يقول ما نقص', 'A message reader that says what is missing'),
      `import re

class Unreadable(ValueError):
    """The message lacks something we need."""

FIELDS = {                       # name: (pattern, required, convert)
    "id": (r"^Booking\\s*#?\\s*(\\d+)", True, int),
    "nights": (r"(\\d+)\\s*nights?\\b", True, int),
    "city": (r"^City:\\s*(.+?)\\s*$", True, str.title),
    "guests": (r"(\\d+)\\s*guests?\\b", False, int),
}

def read(text):
    if len(text) > 20_000:
        raise Unreadable("the message is too long")
    out, missing = {}, []
    for name, (pattern, required, convert) in FIELDS.items():
        m = re.search(pattern, text, flags=re.M | re.I)
        if m:
            out[name] = convert(m[1])
        elif required:
            missing.append(name)
        else:
            out[name] = None
    if missing:
        raise Unreadable("missing: " + ", ".join(missing))
    return out

for text in ["Booking #77\\nCity: abha \\n3 nights, 2 guests", "booking 78\\nCity: Taif\\n1 night", "Booking #79\\nsoon"]:
    try:
        print(read(text))
    except Unreadable as e:
        print("for a person to read ->", e)`),
    C(B('أي أداة لهذا النص؟', 'Which tool for this text?'),
      `import csv
import io
import json
import re
from datetime import datetime
from pathlib import PurePosixPath
from urllib.parse import urlparse

print("json    ", json.loads('{"a": {"b": [1, 2]}}')["a"]["b"][1])
print("csv     ", next(csv.reader(io.StringIO('7,"Pens, blue",3'))))
print("url     ", urlparse("https://shop.example.com:8443/a/b?x=1").hostname)
print("path    ", PurePosixPath("/data/2026/report.final.csv").suffix)
print("date    ", datetime.strptime("09 Mar 2026", "%d %b %Y").date())
print("text    ", "Re: invoice".removeprefix("Re: "))
print("regex   ", re.findall(r"[A-Z]{3}-\\d+", "see ABC-7 and XYZ-19 please"))`)
  ],
  words: [
    W('semi-structured text', 'نص له شكل معتاد دون قواعد صارمة', 'text with a usual shape but no strict rules', 'Order: 1042'),
    W('catastrophic backtracking', 'نمط يتضاعف وقته مع كل حرف', 'a pattern whose time doubles with each character', 'r"^(a+)+$"'),
    W('urllib.parse', 'وحدة مدمجة تفكك عناوين الويب', 'a built-in module that takes web addresses apart', 'urlparse(url).query'),
    W('parser', 'كود يحول نصاً إلى بيانات منظمة', 'code that turns text into structured data', 'json.loads(text)'),
    W('lastgroup', 'اسم المجموعة التي طابقت، وهو نوع الوحدة', 'the name of the group that matched, the kind of the unit', 'kind = m.lastgroup'),
    W('tokenize', 'تقسيم نص إلى وحدات لكل منها نوع', 'to cut a text into units, each with a kind', '[("word", "add"), ("number", "3")]'),
    W('lookbehind', 'يشترط ما قبل المكان ولا يأخذه', 'asks for what comes before without taking it', '(?<=ORD-)\\d+')
  ],
  read: [
    R('re: Writing a Tokenizer', 'https://docs.python.org/3/library/re.html#writing-a-tokenizer', 'المثال الرسمي الكامل لتقسيم الكود إلى وحدات.', 'The full official example of cutting code into tokens.'),
    R('urllib.parse', 'https://docs.python.org/3/library/urllib.parse.html', 'اقرأ `urlparse` و`parse_qs` و`quote`.', 'Read `urlparse`, `parse_qs` and `quote`.')
  ],
  challenge: B('اكتب `inbox_orders.py`: مجلد فيه 15 رسالة `.txt` بشكلين مختلفين، والناتج `orders.json` و`review/` فيه الرسائل التي لم تُقرأ مع ملف سبب لكل منها، والمجموع محسوب ومقارن.',
    'Write `inbox_orders.py`: a folder has 15 `.txt` messages in two different shapes. The output is `orders.json`, and a `review/` with the messages that were not read, a reason file for each, and the totals worked out and compared.'),
  quiz: [
    Q(B('لماذا نمط لكل حقل أفضل من نمط واحد للرسالة؟', 'Why is a pattern for each field better than one for the whole message?'), [B('تعرف اسم الحقل الذي نقص', 'You learn which field is missing'), B('يعمل دون استيراد الوحدة `re`', 'It works without the module `re`'), B('يقرأ الصور أيضاً', 'It reads images as well'), B('لا يحتاج إلى أمثلة', 'It needs no examples')], B('والترتيب لا يهم، وتضيف حقلاً جديداً بسطر واحد.', 'And the order does not matter, and a new field is one line.')),
    Q(B('سطر CSV: `7,"Pens, blue",3`. كم عموداً تعطي `split(",")`؟', 'A CSV line: `7,"Pens, blue",3`. How many columns does `split(",")` give?'), ['4', '3', '2', '1'], B('قطعت داخل الاسم. ووحدة `csv` تعطي ثلاثة أعمدة.', 'It cut inside the name. The module `csv` gives three columns.'), 'print(len(\'7,"Pens, blue",3\'.split(",")))'),
    Q(B('أي نمط خطر على مدخل من الإنترنت؟', 'Which pattern is dangerous on input from the internet?'), ['r"^(\\w+)+$"', 'r"^\\w+$"', 'r"^\\w{1,50}$"', 'r"^[^@]+@[^@]+$"'], B('تكرار داخل تكرار دون فاصل بينهما، والوقت يتضاعف مع كل حرف.', 'A repeat inside a repeat with no separator, and the time doubles with each letter.')),
    T(B('أي وحدة مدمجة تفكك `https://x.sa/s?q=blue%20pen` إلى أجزائه؟', 'Which built-in module takes `https://x.sa/s?q=blue%20pen` apart?'), ['urllib.parse', 'urllib'], B('`urlparse` للأجزاء، و`parse_qs` للمدخلات بعد فك `%20`.', '`urlparse` for the parts, and `parse_qs` for the inputs with `%20` decoded.')),
    Q(B('استخرجت ثلاثة منتجات، ومجموعها لا يساوي المجموع المكتوب. ماذا تستنتج؟', 'You took out three products, and their sum is not the stated total. What do you conclude?'), [B('ربما تجاوز النمط سطراً', 'The pattern may have skipped a line'), B('الرسالة سليمة تماماً، فأكمل', 'The message is fully correct, so go on'), B('وحدة `Decimal` أخطأت', 'The module `Decimal` was wrong'), B('الترتيب غير صحيح', 'The order of the lines is wrong')], B('أرسلها إلى المراجعة. فحص المجموع يكشف ما لا يراه النمط.', 'Send it for review. Checking the total finds what the pattern does not see.')),
    Q(B('مقسّم الوحدات دون بديل `bad`. ماذا يحدث لحرف غير معروف؟', 'A tokenizer without the choice `bad`. What happens to an unknown character?'), [B('يُتجاوز بصمت', 'It is skipped in silence'), B('يظهر `ValueError`', 'A `ValueError` shows'), B('يُحسب كلمة', 'It counts as a word'), B('يتوقف البحث عنده', 'The search stops there')], B('`finditer` تبحث عن المطابقة التالية ولا تذكر ما قفزت فوقه.', '`finditer` looks for the next match and does not mention what it jumped over.')),
    T(B('أي خاصية في كائن المطابقة تعطي اسم المجموعة المسماة التي طابقت؟', 'Which attribute of the match object gives the name of the named group that matched?'), ['lastgroup', 'm.lastgroup', '.lastgroup'], B('بها تعرف نوع كل وحدة من مرور واحد على النص.', 'With it you know the kind of each token in one pass over the text.')),
    Q(B('تريد معرفة هل يبدأ النص بـ `ORD-`. ما الأوضح؟', 'You want to know whether a text starts with `ORD-`. What is clearest?'), ['text.startswith("ORD-")', 're.search(r"ORD-", text)', 'text.find("ORD-") > 0', 're.findall(r"^ORD", text)'], B('دالة نص واحدة تقول ما تفعله، ولا تحتاج إلى نمط.', 'One text method says what it does, and no pattern is needed.')),
    O(B('رتّب قراءة ملف فيه رسائل كثيرة.', 'Put in order the reading of a file with many messages.'), [B('قسّم الملف إلى رسائل', 'Split the file into messages'), B('استخرج حقول كل رسالة', 'Take the fields out of each one'), B('حوّل القيم إلى أنواعها', 'Convert the values to their types'), B('قارن المجموع المكتوب', 'Compare with the stated total'), B('افصل ما يحتاج إلى مراجعة', 'Set aside what needs a review')], B('كل رسالة وحدها، حتى لا يأخذ طلب حقلاً من الذي بعده.', 'Each message by itself, so that one order does not take a field from the next.'))
  ]
};
