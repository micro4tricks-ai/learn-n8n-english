// Python week 10, day 6 — review, project (a cleaner for a messy customer list in two languages), test bank.
// Checked 2026-12-29 on Python 3.14; the solution was run on the list of the data and with --test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تنظف قائمة عملاء فوضوية بالعربية والإنجليزية، وتقول سبب رفض كل سطر، ثم تختبر نفسك.', 'Clean a messy customer list in Arabic and English, give the reason for each refused line, and then test yourself.'),
  review: [
    B('اكتب النمط نصاً خاماً `r"..."`، وافحص المدخل كله بـ `fullmatch`، وتذكّر أن النتيجة قد تكون `None`.', 'Write the pattern as a raw text `r"..."`, check a whole input with `fullmatch`, and remember that the result may be `None`.'),
    B('`(?P<name>...)` لما تريد أخذه، و`(?:...)` للتجميع فقط. ومع الأقواس تتغير نتيجة `findall`.', '`(?P<name>...)` for what you want to take, `(?:...)` only to gather. Brackets change the result of `findall`.'),
    B('`re.sub` تقبل دالة تعيد نصاً. ومرر الأعلام بالاسم: `flags=re.I`.', '`re.sub` accepts a function that returns a text. Pass flags by name: `flags=re.I`.'),
    B('وحّد أولاً: الأرقام، ثم الفواصل، ثم افحص. واحفظ مفتاح البحث بجوار الاسم، لا مكانه.', 'Normalise first: the digits, then the marks, then check. Keep the search key next to the name, not in its place.'),
    B('نمط لكل حقل، ومجموع تقارنه، وقائمة لما لم يُفهم. لا يضيع سطر بصمت.', 'A pattern for each field, a total to compare, and a list of what was not understood. No line is lost in silence.'),
    B('JSON وCSV وHTML والروابط لها أدواتها. وتجنب تكراراً داخل تكرار.', 'JSON, CSV, HTML and web addresses have their own tools. Avoid a repeat inside a repeat.')
  ],
  project: B('**منظف قائمة العملاء** (`clean_customers.py`). متجر جمع عملاءه في ملف نصي كتبه خمسة أشخاص، كل بطريقته. اجعله بيانات يمكن الاعتماد عليها.\n\nشكل السطر: الاسم، ثم الجوال، ثم البريد، ثم تاريخ التسجيل، ثم المدينة. والفاصل `;` أو `|`.\n\nالمطلوب:\n\n1. دالة لكل حقل: `clean_mobile` و`clean_email` و`clean_date` و`clean_city`. تعيد القيمة الموحدة، أو ترفع `BadLine` برسالة فيها ما وصل.\n2. الجوال يصبح `+9665XXXXXXXX`، ويقبل الأرقام العربية. والتاريخ يصبح ISO، واليوم أولاً في الشكل القصير.\n3. البريد اختياري: `-` تعني لا يوجد. والمدينة تُوحد من قاموس كتابات، وغير المعروفة تبقى كما هي وتظهر في التقرير.\n4. الجوال نفسه يعني العميل نفسه: يبقى الاسم الأول، ويُملأ البريد الناقص، ويُحفظ أقدم تاريخ.\n5. الناتج `customers_clean.json` و`rejected.txt` فيه رقم السطر والسبب والنص الأصلي، بكتابة آمنة.\n6. ملخص على الشاشة، ورقم الخروج 1 إذا رُفض شيء.\n7. `--test` يفحص كل دالة على كتابات صحيحة وخاطئة.',
    '**The customer list cleaner** (`clean_customers.py`). A shop gathered its customers in a text file typed by five people, each in their own way. Turn it into data you can rely on.\n\nThe form of a line is the name, the mobile, the email, the date they joined, then the city. The separator is `;` or `|`.\n\nWhat is needed:\n\n1. A function for each field: `clean_mobile`, `clean_email`, `clean_date` and `clean_city`. It returns the normal value, or raises `BadLine` with a message that has what came.\n2. A mobile becomes `+9665XXXXXXXX`, and Arabic digits are accepted. A date becomes ISO, with the day first in the short form.\n3. The email is optional: `-` means there is none. The city is made normal from a dictionary of spellings; an unknown one stays as it is and shows in the report.\n4. The same mobile means the same customer: the first name stays, a missing email is filled in, and the oldest date is kept.\n5. The output is `customers_clean.json`, and a `rejected.txt` with the line number, the reason and the original text, both written safely.\n6. A summary on the screen, and exit code 1 if anything was refused.\n7. `--test` checks each function on right and wrong spellings.'),
  data: `# ----- customers.txt -----
# name ; mobile ; email ; joined ; city
Sara Ahmed ; 0501234567 ; Sara.Ahmed@Example.com ; 2026-01-15 ; Riyadh
عمر   الغامدي ; ٠٥٥٩٨٧٦٥٤٣ ; - ; ٣/٢/٢٠٢٦ ; جده
Huda Ali | +966 53 111 2222 | huda@example.com | 9.3.2026 | JEDDA
سارة أحمد ; 00966501234567 ; - ; 02/01/2026 ; الرياض
Ali Omar ; 0544443333 ; ali@example ; 2026-02-10 ; Abha
Noura Saad ; 0112345678 ; noura@example.com ; 2026-02-11 ; Abha
Majed Nasser ; 0533332222 ; majed@example.com ; 31/02/2026 ; Riyadh
Reem Khalid ; 0522221111 ; reem @example.com ; 12/3/2026 ; أبْها
عمر الغامدي ; +966559876543 ; omar@example.com ; 05-02-2026 ; Jeddah
Fahad Saleh ; 0566667777 ; - ; 2026/03/20 ; Hail
Lama Yousef ; 0577778888 ; lama@example.com

# commands
python clean_customers.py customers.txt
python clean_customers.py --test

# expected answers
clean     5
repeated  2
rejected  4

By city
  2  Jeddah
  1  Abha
  1  Hail   <- not in the list of cities
  1  Riyadh

Rejected
  line 6: bad email 'ali@example'
  line 7: bad mobile '0112345678'
  line 8: bad date '31/02/2026'
  line 12: 5 parts are needed, got 3
all tests passed`,
  doneIf: [
    B('الملخص يطابق المتوقع، ورقم الخروج 1.', 'The summary matches the expected one, and the exit code is 1.'),
    B('في `customers_clean.json` خمسة عملاء، والعربية فيه مقروءة وليست `\\u0633`.', '`customers_clean.json` has five customers, and Arabic in it is readable, not `\\u0633`.'),
    B('عميل السطرين 3 و10 له بريد واحد وأقدم تاريخ من الاثنين.', 'The customer of lines 3 and 10 has one email and the older of the two dates.'),
    B('كل سطر مرفوض موجود في `rejected.txt` بنصه الأصلي حتى يصححه إنسان.', 'Each refused line is in `rejected.txt` with its original text, for a person to correct.'),
    B('ملف فيه عملاء سليمون فقط يعطي رقم الخروج 0.', 'A file with only good customers gives exit code 0.'),
    B('إضافة كتابة جديدة لمدينة تحتاج إلى كلمة واحدة في `CITIES`، ولا تغيير في الدوال.', 'A new spelling of a city needs one word in `CITIES`, and no change in the functions.')
  ],
  solution: B('1. الترتيب ثابت في كل دالة: وحّد، ثم افحص بـ `fullmatch`، ثم أعد شكلاً واحداً أو ارفع `BadLine`.\n2. `clean_mobile` لا تستعمل نمطاً ضخماً: تحذف ما ليس رقماً، ثم المقدمة، فيبقى فحص واحد قصير.\n3. النمط يعرف شكل التاريخ، و`date(...)` يعرف التقويم. لذلك يُرفض 31 فبراير.\n4. مفاتيح المدن تُحسب بـ `search_key` نفسها التي نبحث بها، فتتطابق `أبْها` و`أبها` و`ابها`.\n5. الاسم يمر على `tidy` فقط، ولا يُستبدل بمفتاح البحث أبداً.\n6. القاموس بمفتاح الجوال الموحد يجعل كشف المكرر سطراً واحداً.\n7. `utf-8-sig` تقرأ الملف من Excel ومن غيره. وملف بترميز قديم يعطي رسالة، لا traceback.\n8. الخطأ يحمل ما وصل بـ `{text!r}`، فيرى صاحب الملف المشكلة دون أن يفتحه.',
    '1. The order is the same in each function: normalise, check with `fullmatch`, then return one form or raise `BadLine`.\n2. `clean_mobile` uses no huge pattern: it removes what is not a digit, then the prefix, and one short check is left.\n3. The pattern knows the shape of a date, and `date(...)` knows the calendar. So 31 February is refused.\n4. The city keys are worked out by the same `search_key` that we search with, so `أبْها`, `أبها` and `ابها` all match.\n5. A name goes only through `tidy`, and is never replaced by its search key.\n6. A dictionary keyed by the normal mobile makes finding repeats a single line.\n7. `utf-8-sig` reads a file from Excel and from elsewhere. A file in an old encoding gives a message, not a traceback.\n8. The error carries what came, with `{text!r}`, so the owner of the file sees the problem without opening it.'),
  solutionCode: `"""clean_customers.py - turn a messy customer list into clean data.

    python clean_customers.py customers.txt      writes customers_clean.json and rejected.txt
    python clean_customers.py --test

A line is: name ; mobile ; email ; joined ; city     (; or | between the parts)
"""
import json
import os
import re
import sys
import unicodedata
from collections import Counter
from datetime import date
from pathlib import Path

DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")
LETTERS = str.maketrans("أإآٱىة", "اااايه")
MARKS = re.compile(r"[\\u064B-\\u0652\\u0670\\u0640]")                               # vowel and stretching marks
HIDDEN = re.compile(r"[\\u200b-\\u200f\\u202a-\\u202e\\u2066-\\u2069\\ufeff]")          # invisible characters
EMAIL = re.compile(r"[^@\\s]+@[^@\\s]+\\.[^@\\s.]+")
SEPARATOR = re.compile(r"\\s*[;|]\\s*")
DATES = [
    (re.compile(r"(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})"), (1, 2, 3)),              # year first
    (re.compile(r"(\\d{1,2})[-/.](\\d{1,2})[-/.](\\d{4})"), (3, 2, 1)),              # day first: agreed with the shop
]
CITIES = {
    "Riyadh": ["riyadh", "الرياض", "رياض"],
    "Jeddah": ["jeddah", "jedda", "جدة"],
    "Abha": ["abha", "أبها"],
}


class BadLine(ValueError):
    """The line cannot be used; the message says why."""


# ---------- cleaning: text in, value out ----------

def tidy(text):
    """The same letters, without hidden characters or extra spaces."""
    return re.sub(r"\\s+", " ", HIDDEN.sub("", text)).strip()


def search_key(text):
    """For comparing only, never for showing."""
    text = unicodedata.normalize("NFKC", tidy(text))
    return MARKS.sub("", text).translate(LETTERS).casefold()


CITY_KEYS = {search_key(spelling): city for city, spellings in CITIES.items() for spelling in spellings}


def clean_mobile(text):
    digits = re.sub(r"\\D", "", text.translate(DIGITS))
    digits = re.sub(r"^(?:00966|966|0)", "", digits)
    if not re.fullmatch(r"5\\d{8}", digits):
        raise BadLine(f"bad mobile {text!r}")
    return "+966" + digits


def clean_email(text):
    text = re.sub(r"\\s", "", text).lower()
    if not text or text == "-":
        return None                                      # an email is optional
    if len(text) > 254 or not EMAIL.fullmatch(text):
        raise BadLine(f"bad email {text!r}")
    return text


def clean_date(text):
    text = text.translate(DIGITS)
    for pattern, order in DATES:
        m = pattern.fullmatch(text)
        if m:
            try:
                return date(*(int(m[i]) for i in order)).isoformat()
            except ValueError:
                break
    raise BadLine(f"bad date {text!r}")


def clean_city(text):
    """The agreed name, or the text as it is when we do not know it."""
    return CITY_KEYS.get(search_key(text), tidy(text))


def read_line(line):
    parts = SEPARATOR.split(tidy(line))
    if len(parts) != 5:
        raise BadLine(f"5 parts are needed, got {len(parts)}")
    name, mobile, email, joined, city = parts
    if not name:
        raise BadLine("no name")
    return {"name": name, "mobile": clean_mobile(mobile), "email": clean_email(email),
            "joined": clean_date(joined), "city": clean_city(city)}


# ---------- the whole list ----------

def clean(lines):
    """Return (customers, rejected, number of repeats). The mobile decides who is who."""
    customers, rejected, repeats = {}, [], 0
    for n, line in enumerate(lines, 1):
        if not tidy(line) or line.startswith("#"):
            continue
        try:
            row = read_line(line)
        except BadLine as e:
            rejected.append((n, str(e), tidy(line)))
            continue
        old = customers.get(row["mobile"])
        if old is None:
            customers[row["mobile"]] = row
            continue
        repeats += 1
        old["email"] = old["email"] or row["email"]      # keep the first, fill what it lacks
        old["joined"] = min(old["joined"], row["joined"])
    return list(customers.values()), rejected, repeats


def report(customers, rejected, repeats):
    lines = [f"clean     {len(customers)}", f"repeated  {repeats}", f"rejected  {len(rejected)}", "", "By city"]
    for city, n in sorted(Counter(c["city"] for c in customers).items(), key=lambda row: (-row[1], row[0])):
        lines.append(f"  {n}  {city}" + ("" if city in CITIES else "   <- not in the list of cities"))
    lines += ["", "Rejected"] + [f"  line {n}: {why}" for n, why, _ in rejected]
    return "\\n".join(lines)


def save(path, text):
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    os.replace(tmp, path)


def tests():
    for text in ["0501234567", "050 123-4567", "+966 501234567", "00966501234567", "٠٥٠١٢٣٤٥٦٧"]:
        assert clean_mobile(text) == "+966501234567", text
    assert clean_email(" Sara @Example.COM ") == "sara@example.com"
    assert clean_email("-") is None
    assert [clean_date(t) for t in ["2026-3-9", "09/03/2026", "٩.٣.٢٠٢٦"]] == ["2026-03-09"] * 3
    assert [clean_city(t) for t in ["JEDDA", "جده", "أبها", "Hail"]] == ["Jeddah", "Jeddah", "Abha", "Hail"]
    assert search_key("أَحْمَد") == search_key("احمد")
    for function, bad in [(clean_mobile, "0112345678"), (clean_email, "sara@shop"), (clean_date, "31/2/2026"), (read_line, "a;b")]:
        try:
            function(bad)
        except BadLine:
            pass
        else:
            raise AssertionError(f"accepted {bad!r}")
    rows, rejected, repeats = clean(["A;0501234567;-;1/2/2026;abha", "B|+966501234567|b@x.sa|1/1/2026|abha", "", "bad"])
    assert (len(rows), len(rejected), repeats) == (1, 1, 1)
    assert rows[0] == {"name": "A", "mobile": "+966501234567", "email": "b@x.sa", "joined": "2026-01-01", "city": "Abha"}
    assert clean([]) == ([], [], 0)
    print("all tests passed")
    return 0


def main(args):
    if args == ["--test"]:
        return tests()
    if len(args) != 1 or args[0].startswith("-"):
        print("Usage: python clean_customers.py customers.txt | --test")
        return 2
    source = Path(args[0])
    try:
        lines = source.read_text(encoding="utf-8-sig").splitlines()
    except FileNotFoundError:
        print(f"Not found: {source.resolve()}")
        return 2
    except UnicodeDecodeError:
        print(f"{source.name} is not UTF-8. Save it again as UTF-8, or read it with cp1256.")
        return 2
    customers, rejected, repeats = clean(lines)
    save(source.with_name("customers_clean.json"), json.dumps(customers, ensure_ascii=False, indent=2) + "\\n")
    save(source.with_name("rejected.txt"), "".join(f"line {n}: {why}\\n    {line}\\n" for n, why, line in rejected))
    print(report(customers, rejected, repeats))
    return 1 if rejected else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))`,
  pitfalls: [
    B('كتابة نمط واحد للسطر كله. حقل واحد خاطئ يرفض السطر، ولا تعرف أي حقل هو.', 'Writing one pattern for the whole line. One wrong field refuses the line, and you do not know which field it was.'),
    B('حذف التشكيل والهمزات من الاسم المحفوظ نفسه. هذا للمفتاح فقط، والاسم ملك صاحبه.', 'Removing vowel marks and hamzas from the stored name itself. That is for the key only; the name belongs to its owner.'),
    B('تخمين ترتيب اليوم والشهر من الأرقام. اسأل مرة، واكتب الاتفاق تعليقاً في الكود.', 'Guessing the order of day and month from the numbers. Ask once, and write the agreement as a comment in the code.'),
    B('تجاوز السطور الخاطئة بـ `continue` دون تسجيل. المتجر سيظن أن العدد كامل.', 'Skipping wrong lines with `continue` and no record. The shop will think that the count is complete.')
  ],
  test: [
    Q(B('أي نمط يطابق رمزاً مثل `AB-1234` كاملاً؟', 'Which pattern matches a code like `AB-1234` in full?'), ['[A-Z]{2}-\\d{4}', '[A-Z]-\\d{4,}', '[A-Z0-9]{2}-\\d{2,4}', '[AB]-[1234]+'], B('حرفان كبيران، ثم شرطة، ثم أربعة أرقام بالضبط.', 'Two capital letters, a dash, then exactly four digits.')),
    T(B('ما ناتج `re.findall(r"\\d+", "a12b3")`؟ اكتب القائمة.', 'What does `re.findall(r"\\d+", "a12b3")` give? Write the list.'), ["['12', '3']", '["12", "3"]'], B('نصوص وليست أعداداً، وكل مجموعة أرقام متصلة عنصر واحد.', 'Texts, not numbers, and each run of digits is one item.'), { sp: 0 }, 'import re\nprint(re.findall(r"\\d+", "a12b3"))'),
    Q(B('ما الفرق بين `[abc]` و`(abc)`؟', 'What is the difference between `[abc]` and `(abc)`?'), [B('الأول حرف واحد، والثاني الثلاثة معاً', 'The first is one character, the second all three'), B('الأول للأرقام، والثاني للحروف فقط', 'The first is for digits, the second for letters only'), B('الأول أسرع، والمعنى نفسه تماماً', 'The first is faster, with exactly the same meaning'), B('الأول يحفظ جزءاً، والثاني لا يحفظ', 'The first keeps a part, and the second keeps nothing')], B('القوس المربع اختيار من مجموعة حروف، والقوس العادي تجميع وحفظ.', 'Square brackets choose from a set of characters; round ones gather and keep.')),
    Q(B('`re.search(r"a.c", text)`: أي نص **لا** يطابق؟', '`re.search(r"a.c", text)`: which text does **not** match?'), ['ac', 'abc', 'a.c', 'a c'], B('النقطة تحتاج إلى حرف واحد بالضبط بين الاثنين.', 'The dot needs exactly one character between the two.')),
    T(B('اكتب النمط القصير الذي يعني «رقم أو أكثر»:', 'Write the short pattern that means “one digit or more”:'), ['\\d+', 'r"\\d+"', '[0-9]+'], B('`\\d` للرقم، و`+` لمرة أو أكثر. أما `*` فتقبل لا شيء.', '`\\d` for a digit, and `+` for once or more. `*` would accept nothing at all.')),
    Q(B('فحصت رقماً بريدياً بـ `re.match(r"\\d{5}", code)` فمر `"12345678"`. لماذا؟', 'You checked a postcode with `re.match(r"\\d{5}", code)` and `"12345678"` passed. Why?'), [B('`match` لا تنظر إلى النهاية', '`match` does not look at the end'), B('`{5}` تعني خمسة على الأقل', '`{5}` means at least five digits'), B('`\\d` تقبل أي عدد من الأرقام', '`\\d` takes any number of digits'), B('النص يحتاج إلى `strip` أولاً', 'The text needs a `strip` first')], B('استعمل `fullmatch`. وإذا قصدت البداية وحدها فاسمها الأوضح في 3.15 هو `prefixmatch`.', 'Use `fullmatch`; if you mean only the start, its clearer name in 3.15 is `prefixmatch`.')),
    Q(B('`"\\bcat\\b"` دون `r` لا تجد شيئاً. ماذا أصبحت `\\b`؟', '`"\\bcat\\b"` without the `r` finds nothing. What did `\\b` become?'), [B('حرف تحكم غير مرئي', 'An invisible control character'), B('مسافة عادية في النص', 'An ordinary space between two words'), B('الحرف `b` وحده', 'The letter `b` by itself'), B('سطراً جديداً', 'A new line in the text')], B('بايثون فسرتها قبل أن تصل إلى `re`، ودون أي خطأ.', 'Python read it before it reached `re`, and with no error at all.')),
    T(B('كم مطابقة لـ `\\bto\\b` في `"to go to town today"`؟', 'How many matches does `\\bto\\b` have in `"to go to town today"`?'), '2', B('`town` و`today` تبدآن بالحرفين، لكن لا حد كلمة بعدهما.', '`town` and `today` start with the two letters, but no word boundary follows.'), null, 'import re\nprint(len(re.findall(r"\\bto\\b", "to go to town today")))'),
    Q(B('كيف تأخذ التاريخ من `m` والمجموعة اسمها `date`؟', 'How do you take the date from `m` when the group is named `date`?'), ['m["date"]', 'm.date', 'm.group[date]', 'm.groups("date")'], B('مثل القاموس، أو `m.group("date")`، أو `m.groupdict()` للكل.', 'Like a dictionary, or `m.group("date")`, or `m.groupdict()` for all of them.')),
    Q(B('`re.findall(r"(SAR|USD) \\d+", "SAR 5, USD 7")` تعيد ماذا؟', 'What does `re.findall(r"(SAR|USD) \\d+", "SAR 5, USD 7")` return?'), ["['SAR', 'USD']", "['SAR 5', 'USD 7']", "['5', '7']", "[('SAR', '5'), ('USD', '7')]"], B('مجموعة واحدة، إذن ما بداخلها فقط. اكتب `(?:SAR|USD)` لتأخذ الكل.', 'One group, so only what is in it. Write `(?:SAR|USD)` to get it all.'), 'import re\nprint(re.findall(r"(SAR|USD) \\d+", "SAR 5, USD 7"))'),
    Q(B('مجموعة اختيارية لم تشارك في المطابقة. ما قيمتها في `m[2]`؟', 'An optional group took no part in the match. What is its value in `m[2]`?'), ['None', '""', '0', 'IndexError'], B('لذلك افحصها قبل أن تستدعي عليها دالة نص.', 'So check it before you call a text method on it.'), 'import re\nprint(re.search(r"(\\d+)(\\.\\d+)?", "5")[2])'),
    T(B('أي حرف تضعه بعد `+` لتصبح كسولة؟', 'Which character do you put after `+` to make it lazy?'), ['?', '"?"'], B('`.+?` تأخذ أقل ما يكفي للمطابقة، بدلاً من أكثر ما يمكن.', '`.+?` takes the least that is enough to match, in place of the most.')),
    Q(B('كلمة بحث كتبها مستخدم هي `C++`. ماذا تفعل قبل وضعها في نمط؟', 'A search word typed by a user is `C++`. What do you do before you put it in a pattern?'), ['re.escape(word)', 'word.strip()', 're.compile(word)', 'word.lower()'], B('تضع `\\` قبل كل رمز خاص، فتُقرأ الكلمة كما هي.', 'It puts a `\\` before each special symbol, so the word is read as it is.')),
    Q(B('أي نمط يجد ما بين علامتي الاقتباس دون أن يتجاوز النهاية؟', 'Which pattern finds what is between quotes without running past the end?'), ['"([^"]*)"', '"(.*)"', '"(.+)"', '"(\\S+)"'], B('«أي حرف عدا العلامة» يتوقف عند أول علامة حتماً.', '“Any character but the quote” is sure to stop at the first quote.')),
    T(B('ما ناتج `re.sub(r"\\d", "#", "a1b22")`؟', 'What does `re.sub(r"\\d", "#", "a1b22")` give?'), 'a#b##', B('يُستبدل كل رقم وحده، لأن النمط ليس فيه `+` بعد `\\d`.', 'Each digit by itself, because the pattern has no `+`.'), null, 'import re\nprint(re.sub(r"\\d", "#", "a1b22"))'),
    Q(B('ما الذي تعيده `re.subn` ولا تعيده `re.sub`؟', 'What does `re.subn` return that `re.sub` does not?'), [B('عدد ما استُبدل', 'The number of replacements'), B('النص الأصلي كما كان', 'The original text as it was'), B('قائمة بكل ما طابق', 'A list of all that matched'), B('مكان أول مطابقة', 'The place of the first match')], B('صفر معناه أن النمط لم يجد شيئاً، ومن المفيد أن تراه.', 'Zero means that the pattern found nothing, and that is worth seeing.')),
    Q(B('الاستبدال بدالة: ماذا تستقبل الدالة؟', 'Replacing with a function: what does the function receive?'), [B('كائن المطابقة', 'The match object'), B('النص كله قبل الاستبدال', 'The whole text'), B('رقم المطابقة', 'The number of the match'), B('النمط نفسه', 'The pattern itself')], B('ومنه تأخذ `m[0]` أو أي مجموعة، ثم تعيد نصاً.', 'From it you take `m[0]` or any group, and then return a text.')),
    Q(B('سجل من 100 سطر، وتريد السطور التي تبدأ بـ `ERROR`. أي سطر صحيح؟', 'A log of 100 lines, and you want the lines that start with `ERROR`. Which is right?'), ['re.findall(r"^ERROR.*$", log, flags=re.M)', 're.findall(r"^ERROR.*$", log)', 're.findall(r"ERROR.*", log, flags=re.S)', 're.fullmatch(r"^ERROR.*$", log, flags=re.X)'], B('مع `re.M` تعمل `^` و`$` عند كل سطر. ومع `re.S` تأخذ النقطة كل ما بعدها.', 'With `re.M`, `^` and `$` work at each line. With `re.S`, the dot would take all that follows.')),
    T(B('أي علم يسمح بمسافات وتعليقات داخل النمط؟ اكتبه مثل `re.I`.', 'Which flag allows spaces and comments inside a pattern? Write it like `re.I`.'), ['re.X', 're.VERBOSE'], B('ومعه تكتب المسافة الحقيقية `[ ]` أو `\\s`.', 'With it, you write a real space as `[ ]` or `\\s`.')),
    Q(B('`re.split(r"[,;]", "a,b;;c")` كم عنصراً تعطي؟', 'How many items does `re.split(r"[,;]", "a,b;;c")` give?'), ['4', '3', '5', '2'], B('بين الفاصلتين المتتاليتين نص فارغ، فاحذفه بعد التقسيم.', 'Between the two separators in a row there is an empty text; drop it after the split.'), 'import re\nprint(len(re.split(r"[,;]", "a,b;;c")))'),
    Q(B('ما الذي يطابقه `\\d+(?= SAR)` في `"40 SAR"`؟', 'What does `\\d+(?= SAR)` match in `"40 SAR"`?'), ['40', '40 SAR', 'SAR', '0 SAR'], B('النظر إلى الأمام يشترط العملة ولا يأخذها.', 'The lookahead asks for the currency and does not take it.'), 'import re\nprint(re.search(r"\\d+(?= SAR)", "40 SAR")[0])'),
    Q(B('سترسل سجلاً إلى شركة دعم. ما الخطوة التي لا تُترك؟', 'You are about to send a log to a support company. Which step is never left out?'), [B('إخفاء البيانات ثم البحث عن بقاياها', 'Redact the data, then look for leftovers'), B('ضغط الملف حتى يصل إليهم أسرع بكثير', 'Zip the file so that it arrives much sooner'), B('ترتيب السطور حسب الوقت', 'Sort the lines by their time'), B('ترجمة الرسائل إلى الإنجليزية', 'Translate the messages into English')], B('الجوالات والبريد والمفاتيح لا تعود بعد أن تخرج من عندك.', 'Mobiles, emails and keys do not come back once they have left you.')),
    O(B('رتّب توحيد رقم جوال كتبه عميل.', 'Put in order the normalising of a mobile typed by a customer.'), [B('حوّل الأرقام العربية', 'Convert the Arabic digits'), B('احذف ما ليس رقماً', 'Remove what is not a digit'), B('احذف رمز البلد أو الصفر', 'Remove the country code or the zero'), B('افحص الباقي بـ `fullmatch`', 'Check the rest with `fullmatch`'), B('أضف `+966` وأعد الناتج', 'Add `+966` and return it')], B('الفحص بعد التنظيف، حتى يكفي نمط واحد قصير.', 'The check comes after the cleaning, so that one short pattern is enough.')),
    Q(B('`\\d` تطابق `٣`، ونظام الدفع يرفضها. ما الأصح؟', '`\\d` matches `٣`, and the payment system refuses it. What is right?'), [B('`translate` ثم `[0-9]`', '`translate`, then `[0-9]`'), B('`\\w` بدلاً من `\\d`', '`\\w` in place of `\\d`'), B('`re.I` مع النمط', '`re.I` with the pattern'), B('`strip` ثم `\\d`', '`strip`, then `\\d`')], B('حوّل الأرقام إلى شكل واحد، ثم افحص بما لا يقبل غيره.', 'Turn the digits into one form, then check with what accepts nothing else.')),
    T(B('أي دالة تصنع الجدول الذي تستعمله `translate`؟', 'Which function makes the table that `translate` uses?'), ['str.maketrans', 'maketrans', 'str.maketrans()', 'maketrans()'], B('تأخذ نصين لهما الطول نفسه: الحروف القديمة، ثم الجديدة.', 'It takes two texts of the same length: from, and to.')),
    Q(B('لماذا تمرر أجزاء التاريخ إلى `date(...)` بعد أن طابق النمط؟', 'Why do you pass the parts of a date to `date(...)` after the pattern matched?'), [B('لترفض يوماً لا وجود له', 'To refuse a day that does not exist'), B('لتغير لغة الشهر في الناتج', 'To change the language of the month'), B('لأن النمط يعيد أعداداً', 'Because the pattern returns numbers'), B('لتقبل أشكالاً أكثر للتاريخ', 'To accept more forms of a date')], B('31 فبراير له شكل صحيح، والتقويم وحده يرفضه.', '31 February has the right shape; only the calendar refuses it.')),
    Q(B('`أحمد` و`احمد` في قائمتين. كيف تقارنهما؟', '`أحمد` and `احمد` are in two lists. How do you compare them?'), ['search_key(a) == search_key(b)', 'a.strip().lower() == b.strip().lower()', 'a in b or b in a', 'sorted(a) == sorted(b)'], B('المفتاح يوحد الهمزة والتشكيل، ويبقى كل اسم كما كُتب.', 'The key makes the hamza and vowel marks equal, and each name stays as typed.')),
    Q(B('توحيد `ى` إلى `ي` جعل `هدى` و`هدي` متطابقتين. ماذا تفعل بالنتيجة؟', 'Turning `ى` into `ي` made `هدى` and `هدي` equal. What do you do with the result?'), [B('تعرضها احتمالاً يؤكده إنسان', 'Show it as a possible match for a person'), B('تدمج العميلين فوراً في سجل واحد', 'Merge the two customers into one record at once'), B('تحذف أحد الاسمين', 'Delete one of the two names'), B('توقف البحث بالمفتاح', 'Stop searching by the key')], B('المفتاح يوسع البحث، والجوال أو رقم العميل هو الذي يحسم.', 'The key widens the search; the mobile or customer number settles it.')),
    Q(B('نص منسوخ من واتساب يبدو سليماً ولا يساوي النص نفسه. ما أول ما تفعله؟', 'A text copied from WhatsApp looks right and does not equal the same text. What do you do first?'), ['print(ascii(text))', 'print(text.upper())', 'print(len(text) > 0)', 'print(text, text)'], B('تظهر الحروف المخفية مثل `\\u200f` برموزها، فتعرف ما تحذفه.', 'Hidden characters such as `\\u200f` show as codes, so you know what to remove.')),
    T(B('أي شكل للتاريخ يفهمه كل نظام؟ اكتب 9 مارس 2026 به.', 'Which date form does every system understand? Write 9 March 2026 in it.'), ['2026-03-09'], B('ISO 8601: السنة ثم الشهر ثم اليوم، مع الأصفار.', 'ISO 8601: the year, the month, then the day, with the zeros.')),
    Q(B('مبلغ مكتوب `1.250,75` من مورد أوروبي، ودالتك تتوقع `1,250.75`. ما الأسلم؟', 'An amount is written `1.250,75` by a European supplier, and your function expects `1,250.75`. What is safest?'), [B('ترفضه وتضيف شكله باختبار', 'Refuse it, then add its form with a test'), B('تحذف كل النقاط والفواصل من النص', 'Remove all of the dots and commas from it'), B('تأخذ ما قبل أول نقطة', 'Take what is before the first dot'), B('تضربه في مئة دائماً', 'Always multiply it by a hundred')], B('حذف الجميع يعطي 125075. والتخمين في المال خطأ لا يراه أحد.', 'Removing them all gives 125075. A guess about money is a mistake nobody sees.')),
    Q(B('رسالة طلب ينقصها التاريخ. ماذا تقول الدالة الجيدة؟', 'An order message lacks its date. What does a good function say?'), ['missing: date', 'AttributeError: group', 'bad message', 'None'], B('اسم الحقل الناقص هو أول ما يحتاج إليه من يصلح.', 'The name of the missing field is the first thing that whoever fixes it needs.')),
    Q(B('أي شكل تقرؤه بنمط، ولا توجد له أداة جاهزة؟', 'Which form do you read with a pattern, as no ready tool exists?'), [B('سطر سجل كتبه برنامجك القديم', 'A log line written by your old program'), B('رد وصل من خدمة ويب بشكل JSON', 'An answer from a web service, as JSON'), B('صفحة ويب فيها جدول أسعار', 'A web page with a table of prices'), B('ملف CSV من برنامج محاسبة', 'A CSV file from an accounting program')], B('الثلاثة الأخرى لها وحدات تعرف كل قواعدها.', 'The other three have modules that know all of their rules.')),
    T(B('أي دالة في `urllib.parse` تعيد قاموساً من مدخلات الرابط؟', 'Which function of `urllib.parse` returns a dictionary of the inputs in an address?'), ['parse_qs', 'parse_qs()', 'urllib.parse.parse_qs'], B('وكل قيمة فيه قائمة، لأن المدخل الواحد قد يتكرر.', 'Each value is a list, because an input may be repeated.')),
    Q(B('لماذا `(\\w+\\s?)*$` خطر على صفحة تسجيل؟', 'Why is `(\\w+\\s?)*$` dangerous on a sign-up page?'), [B('نص قصير خبيث يشغل الخادم طويلاً', 'A short, nasty text keeps the server busy'), B('يقبل كلمات المرور القصيرة والضعيفة', 'It accepts passwords that are too short'), B('يكشف أسماء المستخدمين', 'It gives away the names of the users'), B('لا يعمل مع الأسماء العربية', 'It does not work with Arabic names')], B('تكرار داخل تكرار، فيتضاعف عدد المحاولات مع كل حرف.', 'A repeat inside a repeat: the number of tries doubles with each letter.')),
    Q(B('ما أبسط حماية من نص طويل مقصود؟', 'What is the simplest protection from a long text sent on purpose?'), [B('حد للطول قبل النمط', 'A limit on length before the pattern'), B('علم `re.I` مع النمط', 'The flag `re.I` with the pattern'), B('طباعة النص في السجل', 'Printing the whole text to the log'), B('تشغيل النمط مرتين', 'Running the pattern twice')], B('البريد لا يتجاوز 254 حرفاً، فارفض الأطول قبل أي فحص.', 'An email is no longer than 254 characters, so refuse a longer one before any check.')),
    Q(B('جمعت سطور الطلب 340، والمكتوب 390. ماذا يفعل البرنامج؟', 'The order lines add up to 340, and the stated total is 390. What does the program do?'), [B('يضع الطلب للمراجعة مع الفرق', 'Sets the order aside with the difference'), B('يأخذ المجموع المكتوب ويكمل العمل', 'Takes the stated total and goes on as usual'), B('يأخذ مجموع السطور ويكمل', 'Takes the sum of the lines and goes on'), B('يأخذ متوسط الرقمين', 'Takes the middle of the two numbers')], B('سطر لم يُقرأ بقيمة 50 هو السبب الغالب، والإنسان يراه في ثانية.', 'A line of 50 that was not read is the likely cause, and a person sees it in a second.')),
    Q(B('في مقسّم الوحدات، لماذا يأتي `\\d+\\.\\d+` قبل `\\d+`؟', 'In a tokenizer, why does `\\d+\\.\\d+` come before `\\d+`?'), [B('أول بديل ناجح هو الذي يُؤخذ', 'The first choice that works is taken'), B('الأطول يعمل أسرع من الأقصر', 'A longer one runs faster than a shorter'), B('بايثون ترتبها أبجدياً', 'Python puts them in alphabetical order'), B('العدد العشري أكثر استعمالاً', 'Decimal numbers are used more often')], B('لو جاء الصحيح أولاً لأصبحت `2.50` ثلاث وحدات.', 'If the whole number came first, `2.50` would become three units.')),
    O(B('رتّب بناء منظف بيانات من الصفر.', 'Put in order the building of a data cleaner from nothing.'), [B('انظر إلى الأشكال الموجودة فعلاً', 'Look at the shapes that really exist'), B('اتفق مع صاحب البيانات على القواعد', 'Agree on the rules with the owner of the data'), B('اكتب دالة واختباراً لكل حقل', 'Write a function and a test for each field'), B('شغّله على الملف كله', 'Run it on the whole file'), B('راجع المرفوض وأضف ما ينقص', 'Review the refused and add what is missing')], B('ما يُرفض في كل مرة يعلمك الشكل التالي الذي تضيفه.', 'What is refused each time teaches you the next shape.')),
    Q(B('كيف تعرف أن نمطك جاهز؟', 'How do you know that your pattern is ready?'), [B('يقبل الصحيح ويرفض الخاطئ في أمثلتك', 'It takes the right examples and refuses the wrong'), B('يعمل على أول مثال جربته عليه بلا خطأ', 'It works on the first example that you tried it on'), B('طوله أكثر من خمسين حرفاً', 'It is more than fifty characters in length'), B('لا يفهمه أحد في الفريق غيرك', 'Nobody on the team but you can understand it')], B('أمثلة الرفض هي التي تكشف نمطاً متساهلاً.', 'The examples to refuse are what gives away a pattern that is too loose.')),
    T(B('`"ORD-77".removeprefix("ORD-")` تعطي ماذا؟', 'What does `"ORD-77".removeprefix("ORD-")` give?'), '77', B('دالة نص بسيطة تكفي هنا، ولا حاجة إلى نمط.', 'A text method is enough here, and there is no need for a pattern.'), null, 'print("ORD-77".removeprefix("ORD-"))'),
    Q(B('نمط طويل يعمل، ولا يفهمه أحد. ما أول تحسين؟', 'A long pattern works, and nobody understands it. What is the first improvement?'), [B('كتابته بـ `re.X` مع تعليقات واسم', 'Write it with `re.X`, comments and a name'), B('حذف نصفه وتجربة الباقي على مثال', 'Delete half of it and try the rest on an example'), B('نقله إلى آخر الملف', 'Move it to the end of the file'), B('جعله كله مجموعات بأرقام', 'Make all of it numbered groups')], B('السلوك نفسه، ويصبح قابلاً للمراجعة والتعديل.', 'The same behaviour, and now it can be reviewed and changed.'))
  ]
};
