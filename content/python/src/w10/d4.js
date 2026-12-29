// Python week 10, day 4 — normalising: Saudi mobiles, Arabic-Indic digits, dates in several forms, amounts, Arabic letters for search, Unicode forms.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (str.translate, unicodedata). The Arabic letters in the code are sample data.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نظف بيانات حقيقية، والعربية منها', 'Clean real data, Arabic included'),
  goal: B('تحوّل الجوال والتاريخ والمبلغ إلى شكل واحد مهما كُتبت، وتجعل «أحمد» و«احمد» يتطابقان في البحث.',
    'Turn mobiles, dates and amounts into one form however they were typed, and make two spellings of an Arabic name match in a search.'),
  learn: [
    L(B('شكل واحد للجوال', 'One form for a mobile'),
      B('الناس يكتبون الرقم نفسه بعشر طرق: `050 123 4567` و`+966-50-123-4567` و`00966501234567`. إذا خزنتها كما هي، فالعميل الواحد يصبح ثلاثة.\n\n**التوحيد** (normalisation): دالة تأخذ أي كتابة وتعيد شكلاً واحداً، أو `None` إذا لم يكن رقماً صحيحاً.\n\nالخطة أسهل من نمط واحد ضخم:\n\n1. احذف كل ما ليس رقماً: `re.sub(r"\\D", "", text)`.\n2. احذف رمز البلد أو الصفر من البداية.\n3. تأكد من الباقي بـ `fullmatch`: `5` ثم 8 أرقام.\n4. أعد شكلاً واحداً، مثل `+9665XXXXXXXX`.\n\nوخزّن الشكل الموحد، واحتفظ بالأصل في عمود آخر إذا كان مصدره إنساناً.',
        'People write the same number in ten ways: `050 123 4567`, `+966-50-123-4567`, `00966501234567`. If you store them as they are, one customer becomes three.\n\n**Normalisation**: a function that takes any spelling and returns one form, or `None` if it is not a correct number.\n\nThe plan is easier than one huge pattern:\n\n1. Remove all that is not a digit: `re.sub(r"\\D", "", text)`.\n2. Remove the country code or the zero from the start.\n3. Check the rest with `fullmatch`: a `5`, then 8 digits.\n4. Return one form, such as `+9665XXXXXXXX`.\n\nStore the normal form, and keep the original in another column if it came from a person.'),
      `import re

def mobile(text):
    digits = re.sub(r"\\D", "", str(text))
    digits = re.sub(r"^(?:00966|966|0)", "", digits)
    return "+966" + digits if re.fullmatch(r"5[0-9]{8}", digits) else None

for text in ["050 123 4567", "+966-50-123-4567", "00966501234567", "501234567", "0112345678", "05012345"]:
    print(f"{text:<18}", mobile(text))

typed = ["0501234567", "+966 50 123 4567", "966501234567"]
print("customers:", len(set(typed)), "->", len({mobile(t) for t in typed}))`, null, { run: 1 }),
    L(B('الأرقام العربية والفارسية', 'Arabic and Persian digits'),
      B('`٠١٢٣٤٥٦٧٨٩` أرقام يكتبها الجوال العربي. و`int("٤٢")` تعمل في بايثون! لكن `[0-9]` لا تطابقها، والمقارنة `"٤٢" == "42"` خاطئة، وأنظمة كثيرة ترفضها.\n\nحوّلها في **أول** خطوة، قبل أي فحص:\n\n`DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")` ثم `text.translate(DIGITS)`.\n\n`str.maketrans` تصنع **جدولاً** حرفاً مقابل حرف، و**`translate`** تطبقه على النص في مرور واحد، أسرع وأوضح من عشر `replace`.\n\nوالأرقام الفارسية `۰۱۲۳۴۵۶۷۸۹` حروف أخرى، وبعضها يبدو مطابقاً للعين. أضفها إلى الجدول. وأضف الفاصلة العشرية العربية `٫` وفاصلة الآلاف `٬`.',
        '`٠١٢٣٤٥٦٧٨٩` are the digits that an Arabic phone types. `int("٤٢")` works in Python! But `[0-9]` does not match them, the comparison `"٤٢" == "42"` is false, and many systems refuse them.\n\nConvert them in the **first** step, before any check:\n\n`DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")`, then `text.translate(DIGITS)`.\n\n`str.maketrans` makes a **table**, one character for another, and **`translate`** applies it to the text in one pass, faster and clearer than ten `replace` calls.\n\nThe Persian digits `۰۱۲۳۴۵۶۷۸۹` are other characters, and some look the same to the eye. Add them to the table. Add the Arabic decimal mark `٫` and the thousands mark `٬` too.'),
      `import re

DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹٫٬", "01234567890123456789.,")

text = "٠٥٠١٢٣٤٥٦٧"
print(text == "0501234567", bool(re.fullmatch(r"05[0-9]{8}", text)), int("٤٢") + 1)

clean = text.translate(DIGITS)
print(clean, bool(re.fullmatch(r"05[0-9]{8}", clean)))
print("١٬٢٥٠٫٧٥".translate(DIGITS), "|", "۴۵۶".translate(DIGITS))`, null, { run: 1 }),
    L(B('التاريخ: جرّب الأشكال بالترتيب', 'Dates: try the forms in order'),
      B('اكتب قائمة أزواج: نمط، وكيف يُرتب ناتجه. جرّبها واحداً بعد آخر، وأول مطابق يفوز. والناتج دائماً `YYYY-MM-DD`، وهو شكل **ISO 8601** الذي يفهمه كل نظام.\n\nوالنمط يفحص الشكل فقط. `2026-02-31` شكله صحيح ولا وجود له. لذلك مرر الأجزاء إلى `date(y, m, d)` من وحدة `datetime`، فترفع `ValueError` إذا كان التاريخ مستحيلاً.\n\nوحالة لا يحلها أي كود: `03/04/2026`. ثالث أبريل أم رابع مارس؟ في السعودية اليوم أولاً، وفي أمريكا الشهر. اسأل صاحب الملف مرة واحدة واكتب الجواب في الكود. لا تخمّن من الأرقام.',
        'Write a list of pairs: a pattern, and how its result is ordered. Try them one after another, and the first match wins. The result is always `YYYY-MM-DD`, the **ISO 8601** form that every system understands.\n\nA pattern checks only the shape. `2026-02-31` has the right shape and does not exist. So pass the parts to `date(y, m, d)` from the module `datetime`, which raises a `ValueError` if the date is impossible.\n\nOne case that no code can solve: `03/04/2026`. The third of April or the fourth of March? In Saudi Arabia the day comes first, and in America the month. Ask the owner of the file once and write the answer in the code. Do not guess from the numbers.'),
      `import re
from datetime import date

FORMS = [
    (re.compile(r"(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})"), (1, 2, 3)),     # year first
    (re.compile(r"(\\d{1,2})[-/.](\\d{1,2})[-/.](\\d{4})"), (3, 2, 1)),     # day first, as our client writes
]
DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")

def iso_date(text):
    text = text.strip().translate(DIGITS)
    for pattern, order in FORMS:
        m = pattern.fullmatch(text)
        if m:
            try:
                return date(*(int(m[i]) for i in order)).isoformat()
            except ValueError:
                return None
    return None

for text in ["2026-03-09", "9/3/2026", "09.03.2026", "٩/٣/٢٠٢٦", "2026-02-31", "March 9"]:
    print(f"{text:<12}", iso_date(text))`, null, { run: 1 }),
    L(B('المبلغ من أي شكل', 'An amount in any form'),
      B('`1,250.75 SAR` و`SAR 1250.75` و`١٬٢٥٠٫٧٥ ر.س` و`1250,75`. المطلوب عدد واحد من نوع `Decimal`، كما تعلمت في الأسبوع الثاني، لأن `float` لا تصلح للمال.\n\nالخطوات: وحّد الأرقام، ثم استخرج أول جزء فيه أرقام وفواصل، ثم قرر: هل الفاصلة للآلاف أم للكسر؟\n\nقاعدة تعمل في أكثر الملفات: فاصلة بعدها **ثلاثة أرقام** هي للآلاف، وتُحذف. وفاصلة واحدة في الآخر بعدها رقم أو رقمان هي للكسر.\n\nوإذا لم تعرف فأعد `None`، وضع السطر في قائمة المراجعة. مبلغ خاطئ يمر بصمت أسوأ من سطر يراجعه إنسان.\n\nوانتبه إلى الإشارة: `-50` و`(50)` في المحاسبة كلاهما سالب.',
        '`1,250.75 SAR`, `SAR 1250.75`, `١٬٢٥٠٫٧٥`, `1250,75`. You want one number, a `Decimal` as you learned in week 2, because `float` is not fit for money.\n\nThe steps: make the digits equal, take out the first part with digits and commas, then decide: is the comma for thousands or for the fraction?\n\nA rule that works in most files: a comma with **three digits** after it is for thousands, and goes. A single comma at the end with one or two digits after it is for the fraction.\n\nIf you do not know, return `None` and put the line in a review list. A wrong amount that passes in silence is worse than a line that a person checks.\n\nMind the sign: `-50` and `(50)` are both negative in accounting.'),
      `import re
from decimal import Decimal

DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩٫٬", "0123456789.,")

def amount(text):
    text = text.translate(DIGITS)
    m = re.search(r"\\d[\\d.,]*", text)
    if not m:
        return None
    number = m[0].rstrip(".,")
    if re.fullmatch(r"\\d+,\\d{1,2}", number):                    # 1250,75
        number = number.replace(",", ".")
    elif re.fullmatch(r"\\d{1,3}(?:,\\d{3})*(?:\\.\\d+)?|\\d+(?:\\.\\d+)?", number):
        number = number.replace(",", "")
    else:
        return None                                             # do not guess
    before = text[:m.start()].rstrip()
    return -Decimal(number) if before.endswith(("-", "(")) else Decimal(number)

for text in ["1,250.75 SAR", "SAR 1250.75", "١٬٢٥٠٫٧٥ ر.س", "1250,75", "(50)", "1,25,0", "free"]:
    print(f"{text:<14}", amount(text))`, null, { run: 1 }),
    L(B('العربية: وحّد للبحث لا للعرض', 'Arabic: normalise to search, not to show'),
      B('`أحمد` و`احمد` و`أَحْمَد` شخص واحد عند القارئ، وثلاثة نصوص عند بايثون. وللبحث والمقارنة اصنع **مفتاحاً** موحداً:\n\n- احذف **التشكيل** (`diacritics`) والتطويل `ـ`.\n- `أ إ آ ٱ` ← `ا`، و`ى` ← `ي`، و`ة` ← `ه`.\n- وحّد المسافات، و`casefold` للإنجليزية.\n\nقبل ذلك استدع `unicodedata.normalize("NFKC", text)`: الحرف نفسه قد يُخزن بأكثر من طريقة، والنص المنسوخ من PDF فيه حروف خاصة بشكلها في أول الكلمة ووسطها.\n\n**ولا تحفظ المفتاح مكان الاسم.** المفتاح للمقارنة فقط. والاسم يُعرض كما كتبه صاحبه. `هدى` و`هدي` قد يكونان شخصين، فالمفتاح يقول «ربما»، والإنسان يقرر.',
        '`أحمد`, `احمد` and `أَحْمَد` are one person to a reader, and three texts to Python. To search and compare, make a normal **key**:\n\n- Remove the **diacritics** (the small vowel marks) and the stretching mark `ـ`.\n- `أ إ آ ٱ` become `ا`, `ى` becomes `ي`, and `ة` becomes `ه`.\n- Make the spaces equal, and use `casefold` for English.\n\nBefore that, call `unicodedata.normalize("NFKC", text)`: the same letter may be stored in more than one way, and a text copied from a PDF has special letters for the start and middle of a word.\n\n**Do not store the key in place of the name.** The key is only for comparing. The name is shown as its owner wrote it. `هدى` and `هدي` may be two people, so the key says “perhaps”, and a person decides.'),
      `import re
import unicodedata

LETTERS = str.maketrans("أإآٱىة", "اااايه")
MARKS = re.compile(r"[\\u064B-\\u0652\\u0670\\u0640]")          # vowel marks and the stretching mark

def search_key(text):
    """For comparing only; keep the original name to show."""
    text = unicodedata.normalize("NFKC", text)
    text = MARKS.sub("", text).translate(LETTERS)
    return re.sub(r"\\s+", " ", text).strip().casefold()

names = ["أحمد", "احمد", "أَحْمَد", "أحـــمد"]
print("different texts:", len(set(names)), "| different keys:", len({search_key(n) for n in names}))
print(search_key("  مكتبة   النور ") == search_key("مكتبه النور"))

customers = ["سارة العتيبي", "أحمد الغامدي", "هدى القحطاني"]
wanted = search_key("ساره")
print([c for c in customers if wanted in search_key(c)])
print(search_key("\\ufeb3\\ufe8e\\ufead\\ufe93") == wanted, "<- letters as copied from a PDF")`, null, { run: 1 })
  ],
  practice: [
    P('اكتب عشر كتابات لرقم جوال مخترع، ومررها على `mobile`.', 'Write ten spellings of an invented mobile number and pass them through `mobile`.', 'عشرة نواتج متطابقة. وأي `None` سببه حالة لم تحسبها.', 'Ten equal results. Any `None` comes from a case you did not think of.'),
    P('خذ عمود تواريخ من ملف حقيقي، واطبع ما أعاد `None` فقط.', 'Take a column of dates from a real file and print only what gave `None`.', 'القائمة تخبرك بالشكل القادم الذي تضيفه.', 'The list tells you which form to add next.'),
    P('ابحث عن اسم عربي في قائمة بالمطابقة المباشرة، ثم بـ `search_key`.', 'Look for an Arabic name in a list by direct comparison, then with `search_key`.', 'الثانية تجد كل الكتابات.', 'The second finds every spelling.'),
    P('جرّب `len("é")` مع الحرف الواحد، ثم `len("e\\u0301")`، ثم بعد `normalize("NFC", ...)`.', 'Try `len("é")` with the single character, then `len("e\\u0301")`, then after `normalize("NFC", ...)`.', '1 ثم 2 ثم 1. الشكل نفسه على الشاشة.', '1, then 2, then 1. The same shape on the screen.'),
    P('اكتب قائمة بالكلمات التي يختلف الناس في كتابتها في بياناتك، مثل أسماء المدن.', 'Write a list of the words that people spell differently in your data, such as city names.', 'قاموس: `{"jeddah": "Jeddah", "jedda": "Jeddah", "جده": "Jeddah"}`، ومفاتيحه من `search_key`.', 'A dictionary: `{"jeddah": "Jeddah", "jedda": "Jeddah", "جده": "Jeddah"}`, with its keys from `search_key`.'),
    P('اختبر `amount` على مبالغ من فاتورة حقيقية، ثم أضف حالة لا تعمل إلى الاختبارات.', 'Test `amount` on the amounts of a real invoice, then add a case that fails to your tests.', 'اكتب الاختبار قبل الإصلاح، كما في الأسبوع الثامن.', 'Write the test before the fix, as in week 8.')
  ],
  drills: [
    D(B('اكتب `mobile(text)`: أي كتابة لجوال سعودي إلى `+9665XXXXXXXX`، ويشمل ذلك الأرقام `٠-٩`، وإلا `None`.', 'Write `mobile(text)`: any spelling of a Saudi mobile to `+9665XXXXXXXX`, the digits `٠-٩` included, else `None`.'),
      'import re\n\ndef mobile(text):\n    digits = re.sub(r"\\D", "", text)\n    return "+966" + digits[1:]\n', { test: 'for t in ["0501234567", "050-123-4567", "+966 50 123 4567", "00966501234567", "501234567", "٠٥٠١٢٣٤٥٦٧"]:\n    assert mobile(t) == "+966501234567", t + " -> " + str(mobile(t))\nfor t in ["", "0112345678", "05012345678", "050123456", "call me"]:\n    assert mobile(t) is None, t + " -> " + str(mobile(t))' },
      [B('`translate` أولاً، ثم احذف ما ليس رقماً، ثم المقدمة.', '`translate` first, then remove what is not a digit, then the prefix.'), B('`re.sub(r"^(?:00966|966|0)", "", digits)`، ثم `fullmatch(r"5\\d{8}")`.', '`re.sub(r"^(?:00966|966|0)", "", digits)`, then `fullmatch(r"5\\d{8}")`.')],
      'import re\n\nDIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")\n\ndef mobile(text):\n    digits = re.sub(r"\\D", "", text.translate(DIGITS))\n    digits = re.sub(r"^(?:00966|966|0)", "", digits)\n    return "+966" + digits if re.fullmatch(r"5\\d{8}", digits) else None\n'),
    D(B('اكتب `iso(text)`: تقبل `YYYY-MM-DD` و`D/M/YYYY` و`D-M-YYYY`، وتعيد شكل ISO، أو `None` إذا كان الشكل غير معروف أو التاريخ مستحيلاً.', 'Write `iso(text)`: it accepts `YYYY-MM-DD`, `D/M/YYYY` and `D-M-YYYY` and returns the ISO form, or `None` if the form is unknown or the date is impossible.'),
      'import re\nfrom datetime import date\n\ndef iso(text):\n    return text\n', { test: 'assert iso("2026-03-09") == "2026-03-09"\nassert iso("9/3/2026") == "2026-03-09", str(iso("9/3/2026"))\nassert iso(" 09-03-2026 ") == "2026-03-09"\nfor bad in ["31/2/2026", "2026-13-01", "9/3/26", "soon", ""]:\n    assert iso(bad) is None, bad + " -> " + str(iso(bad))' },
      [B('نمطان: السنة أولاً، أو السنة آخراً.', 'Two patterns: the year first, or the year last.'), B('`date(y, m, d).isoformat()` داخل `try`، و`except ValueError: return None`.', '`date(y, m, d).isoformat()` in a `try`, with `except ValueError: return None`.')],
      'import re\nfrom datetime import date\n\ndef iso(text):\n    text = text.strip()\n    m = re.fullmatch(r"(\\d{4})-(\\d{1,2})-(\\d{1,2})", text)\n    if m:\n        y, mo, d = map(int, m.groups())\n    else:\n        m = re.fullmatch(r"(\\d{1,2})[/-](\\d{1,2})[/-](\\d{4})", text)\n        if not m:\n            return None\n        d, mo, y = map(int, m.groups())\n    try:\n        return date(y, mo, d).isoformat()\n    except ValueError:\n        return None\n'),
    D(B('اكتب `key(text)`: مفتاح بحث يحذف التشكيل والتطويل، ويوحد `أإآ` و`ى` و`ة` والمسافات وحالة الحروف الإنجليزية.', 'Write `key(text)`: a search key that removes the vowel marks and the stretching mark, and makes `أإآ`, `ى`, `ة`, the spaces and the case of English letters equal.'),
      'import re\n\ndef key(text):\n    return text.strip().lower()\n', { test: 'same = [("أَحْمَد", "احمد"), ("سارة", "ساره"), ("هدى", "هدي"), ("محـــمد", "محمد"), ("إدارة  الفروع", "اداره الفروع"), ("Al  NOOR ", "al noor")]\nfor a, b in same:\n    assert key(a) == key(b), a + " / " + b\nassert key("سعد") != key("سعيد")' },
      [B('`re.sub(r"[\\u064B-\\u0652\\u0640]", "", text)` للتشكيل والتطويل.', '`re.sub(r"[\\u064B-\\u0652\\u0640]", "", text)` for the vowel marks and the stretching mark.'), B('`str.maketrans("أإآىة", "ااايه")`', '`str.maketrans("أإآىة", "ااايه")`')],
      'import re\n\nLETTERS = str.maketrans("أإآىة", "ااايه")\n\ndef key(text):\n    text = re.sub(r"[\\u064B-\\u0652\\u0640]", "", text).translate(LETTERS)\n    return re.sub(r"\\s+", " ", text).strip().lower()\n'),
    D(B('اكتب `amount(text)` من نوع `Decimal`: تقبل `1,250.75` و`٩٩٫٥` وعملة قبلها أو بعدها، وتعيد `None` إذا لم يوجد رقم.', 'Write `amount(text)`, a `Decimal`: it accepts `1,250.75`, `٩٩٫٥` and a currency before or after, and returns `None` if there is no number.'),
      'import re\nfrom decimal import Decimal\n\ndef amount(text):\n    return Decimal(text)\n', { test: 'for t, want in [("1,250.75 SAR", "1250.75"), ("SAR 40", "40"), ("٩٩٫٥ ر.س", "99.5"), ("total: 1,000,000", "1000000")]:\n    assert amount(t) == Decimal(want), t + " -> " + str(amount(t))\nassert amount("free") is None' },
      [B('الجدول فيه `٫` أيضاً، وتقابلها `.`.', 'The table has `٫` as well, which becomes `.`.'), B('`r"\\d[\\d,]*(?:\\.\\d+)?"`، ثم احذف الفواصل.', '`r"\\d[\\d,]*(?:\\.\\d+)?"`, then remove the commas.')],
      'import re\nfrom decimal import Decimal\n\nDIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩٫٬", "0123456789.,")\n\ndef amount(text):\n    m = re.search(r"\\d[\\d,]*(?:\\.\\d+)?", text.translate(DIGITS))\n    return Decimal(m[0].replace(",", "")) if m else None\n'),
    D(B('اكتب `merge(rows)`: كل صف `(الاسم، الجوال)`. ادمج الصفوف التي لها الجوال نفسه بعد التوحيد، وأبقِ أول اسم. الناتج قاموس `{الجوال الموحد: الاسم}`، دون الأرقام الخاطئة.', 'Write `merge(rows)`: each row is `(name, mobile)`. Merge rows with the same mobile once normalised, and keep the first name. The result is a dictionary `{normal mobile: name}`, without wrong numbers.'),
      'import re\n\ndef merge(rows):\n    return {mobile: name for name, mobile in rows}\n', { test: 'got = merge([("Sara", "0501234567"), ("Omar", "0559876543"), ("SARA A.", "+966 50 123 4567"), ("Ali", "12345")])\nassert got == {"+966501234567": "Sara", "+966559876543": "Omar"}, str(got)' },
      [B('دالة `mobile` صغيرة، ثم `setdefault` لتبقي الأول.', 'A small `mobile` function, then `setdefault` to keep the first.'), B('`if m: out.setdefault(m, name)`', '`if m: out.setdefault(m, name)`')],
      'import re\n\ndef mobile(text):\n    digits = re.sub(r"^(?:00966|966|0)", "", re.sub(r"\\D", "", text))\n    return "+966" + digits if re.fullmatch(r"5\\d{8}", digits) else None\n\ndef merge(rows):\n    out = {}\n    for name, text in rows:\n        m = mobile(text)\n        if m:\n            out.setdefault(m, name)\n    return out\n')
  ],
  code: [
    C(B('وحدة تنظيف تنسخها إلى مشاريعك', 'A cleaning module to copy into your projects'),
      `import re
import unicodedata

DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹٫٬", "01234567890123456789.,")
LETTERS = str.maketrans("أإآٱىة", "اااايه")
MARKS = re.compile(r"[\\u064B-\\u0652\\u0670\\u0640]")
HIDDEN = re.compile(r"[\\u200b-\\u200f\\u202a-\\u202e\\u2066-\\u2069\\ufeff]")    # invisible, from WhatsApp and Word

def tidy(text):
    """For showing and storing: the same letters, without hidden ones or extra spaces."""
    return re.sub(r"\\s+", " ", HIDDEN.sub("", text)).strip()

def search_key(text):
    """For comparing only."""
    text = unicodedata.normalize("NFKC", tidy(text)).translate(DIGITS)
    return MARKS.sub("", text).translate(LETTERS).casefold()

copied = "\\u200fمكتبة  النور\\u200e "
print(len(copied), "->", len(tidy(copied)))
print(copied == "مكتبة النور", tidy(copied) == "مكتبة النور")
print(search_key("شقّة ١٢") == search_key("شقه 12"))`),
    C(B('تقرير جودة لعمود بيانات', 'A quality report for a column of data'),
      `import re
from collections import Counter

def shape(text):
    """0501234567 -> 9999999999 and Ali-7 -> Aaa-9: the shape without the value."""
    text = re.sub(r"[0-9]", "9", text)
    text = re.sub(r"[A-Z]", "A", text)
    return re.sub(r"[a-z]", "a", text)

column = ["0501234567", "0559876543", "+966 501234567", "050-123-4567", "0531112222", "n/a", "", "05012345"]
shapes = Counter(shape(v) or "(empty)" for v in column)
for s, n in shapes.most_common():
    example = next(v for v in column if (shape(v) or "(empty)") == s)
    print(f"{n}  {s:<16} e.g. {example!r}")`)
  ],
  words: [
    W('normalization', 'تحويل كل الكتابات إلى شكل واحد', 'turning every spelling into one form', 'mobile("050 123 4567")'),
    W('str.maketrans', 'تصنع جدولاً: هذا الحرف يصبح ذاك', 'makes a table: this character becomes that one', 'str.maketrans("ab", "xy")'),
    W('str.translate', 'تطبق جدول الحروف على النص كله', 'applies a table of characters to the whole text', 'text.translate(DIGITS)'),
    W('Arabic-Indic digits', 'الأرقام `٠` إلى `٩` كما تُكتب بالعربية', 'the digits `٠` to `٩`, as written in Arabic', 'int("٤٢")'),
    W('ISO date', 'تاريخ بشكل السنة ثم الشهر ثم اليوم', 'a date as year, month, day', '2026-03-09'),
    W('diacritics', 'علامات التشكيل فوق الحروف وتحتها', 'small marks above and below letters', '\\u064B-\\u0652'),
    W('unicodedata', 'وحدة مدمجة توحد أشكال الحرف الواحد', 'a built-in module that joins the forms of one letter', 'unicodedata.normalize("NFKC", text)'),
    W('search key', 'نص موحد للمقارنة، لا للعرض', 'a normal text for comparing, not for showing', 'search_key("Al NOOR")')
  ],
  read: [
    R('Unicode HOWTO', 'https://docs.python.org/3/howto/unicode.html', 'اقرأ `Comparing Strings` عن أشكال الحرف الواحد.', 'Read `Comparing Strings`, on the forms of one letter.'),
    R('str.maketrans', 'https://docs.python.org/3/library/stdtypes.html#str.maketrans', 'الأشكال الثلاثة للمدخلات، ومنها حذف حروف.', 'The three forms of input, one of which deletes characters.')
  ],
  challenge: B('اكتب `cities.py`: يوحد أسماء المدن من ملف فيه كل الكتابات (`جدة` و`جده` و`Jedda` و`jeddah`)، ويخرج قائمة بما لم يعرفه مع عدد مرات ظهوره، فتضيفه إلى القاموس وتعيد التشغيل.',
    'Write `cities.py`: it makes city names equal from a file with every spelling (`جدة`, `جده`, `Jedda`, `jeddah`), and gives a list of what it did not know with how often each appears, so that you add it to the dictionary and run again.'),
  quiz: [
    Q(B('ما أول خطوة في توحيد رقم جوال كتبه إنسان؟', 'What is the first step in normalising a mobile that a person typed?'), [B('توحيد الأرقام وحذف ما ليس رقماً', 'Make digits equal, drop the rest'), B('إضافة `+966` في أول الرقم دائماً', 'Always add `+966` at the start'), B('رفض أي رقم فيه مسافة', 'Refuse any number with a space'), B('أخذ أول عشرة حروف منه', 'Take its first ten characters')], B('بعدها يبقى عدد قليل من الأشكال: بالصفر أو برمز البلد أو دونهما.', 'After it only a few shapes are left: with the zero, with the country code, or with neither.')),
    Q(B('كتب عميل `٠٥٠١٢٣٤٥٦٧` فرفضه `05[0-9]{8}`. ما الحل؟', 'A customer typed `٠٥٠١٢٣٤٥٦٧` and `05[0-9]{8}` refused it. What is the cure?'), [B('`translate` قبل الفحص', '`translate` before the check'), B('`strip` ثم `lower` قبل الفحص', '`strip` before the check'), B('`re.I` مع النمط', '`re.I` with the pattern'), B('`int` بدلاً من النمط', '`int` in place of the pattern')], B('`int` تقرأ الرقم لكنها تحذف الصفر من أوله. والجدول يبقي كل خانة.', '`int` reads the number but drops its first zero. The table keeps every digit.')),
    T(B('ما ناتج `"a1b2".translate(str.maketrans("12", "xy"))`؟', 'What does `"a1b2".translate(str.maketrans("12", "xy"))` give?'), 'axby', B('كل حرف من الأول يقابله حرف في المكان نفسه من الثاني.', 'Each character of the first has its partner at the same place in the second.'), null, 'print("a1b2".translate(str.maketrans("12", "xy")))'),
    Q(B('النمط `\\d{4}-\\d{2}-\\d{2}` قبل `2026-02-31`. كيف ترفضه؟', 'The pattern `\\d{4}-\\d{2}-\\d{2}` accepted `2026-02-31`. How do you refuse it?'), [B('تمرر الأجزاء إلى `date`', 'Pass the parts to `date`'), B('تكتب نمطاً أطول لكل شهر', 'Write a longer pattern for months'), B('تستعمل `fullmatch`', 'Use `fullmatch` for the text'), B('تضيف العلم `re.M`', 'Add the flag `re.M`')], B('النمط يعرف الشكل، والتقويم تعرفه `datetime`، ومنه السنة الكبيسة.', 'The pattern knows the shape; `datetime` knows the calendar, leap years included.')),
    Q(B('ملف فيه `03/04/2026` ولا تعرف أيهما الشهر. ماذا تفعل؟', 'A file has `03/04/2026` and you do not know which is the month. What do you do?'), [B('تسأل صاحب الملف', 'Ask the owner of the file'), B('تختار اليوم أولاً دائماً', 'Always take the day first'), B('تختار الأصغر شهراً', 'Take the smaller as the month'), B('تحذف هذه السطور', 'Delete such lines')], B('الخطأ هنا لا يظهر: كلا الاختيارين تاريخ صحيح.', 'The mistake would not show: both choices are correct dates.')),
    Q(B('لماذا لا تحفظ مفتاح البحث مكان اسم العميل؟', 'Why do you not store the search key in place of the name of the customer?'), [B('يغير كتابة الاسم على صاحبه', 'It changes how they write their name'), B('المفتاح أطول من الاسم الأصلي', 'The key is always longer than the name'), B('المفتاح لا يُحفظ في ملف', 'A key cannot be saved to a file'), B('البحث به أبطأ من الاسم', 'Searching with it is slower')], B('احفظ الاثنين: الاسم للعرض، والمفتاح للمقارنة.', 'Store both: the name to show, and the key to compare.')),
    Q(B('اسمان متطابقان على الشاشة، و`==` تعيد `False`. ما السبب المحتمل؟', 'Two names look the same on the screen, and `==` gives `False`. What is a likely cause?'), [B('حرف مخفي أو شكل آخر للحرف', 'A hidden character or another form'), B('أحد النصين طويل جداً على المقارنة', 'One of the texts is too long to compare'), B('بايثون لا تقارن العربية', 'Python does not compare Arabic'), B('الخط مختلف في الشاشة', 'The font on the screen differs')], B('اطبع `ascii(text)` لترى ما لا تراه العين، ثم نظف بـ `normalize`.', 'Print `ascii(text)` to see what the eye does not, then clean with `normalize`.')),
    T(B('مبلغ لا تعرف الدالة كيف تقرؤه. ماذا تعيد بدلاً من التخمين؟ اكتب القيمة.', 'An amount that the function cannot read. What does it return in place of a guess? Write the value.'), 'None', B('ثم يذهب السطر إلى قائمة يراجعها إنسان بنفسه.', 'Then the line goes to a list that a person reviews.')),
    O(B('رتّب خطوات قراءة `١٬٢٥٠٫٧٥ ر.س` عدداً.', 'Put in order the steps to read `١٬٢٥٠٫٧٥` with a currency as a number.'), [B('وحّد الأرقام والفواصل بـ `translate`', 'Make digits and marks equal with `translate`'), B('استخرج الجزء الرقمي بنمط', 'Take the number part out with a pattern'), B('احذف فواصل الآلاف', 'Remove the thousands marks'), B('حوّله إلى `Decimal`', 'Turn it into a `Decimal`')], B('التوحيد أولاً حتى يكفي نمط واحد لكل الكتابات.', 'Making them equal comes first, so that one pattern is enough for every spelling.'))
  ]
};
