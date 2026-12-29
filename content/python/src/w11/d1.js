// Python week 11, day 1 — the csv module: reader, DictReader, types, DictWriter, separators, broken rows, formula injection.
// Checked 2026-12-29 on Python 3.14, docs.python.org (csv) and the OWASP page on CSV injection.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('CSV بشكل صحيح', 'CSV done right'),
  goal: B('تقرأ ملف CSV وتكتبه بالوحدة `csv`، وتحول القيم إلى أنواعها، وتكشف الصفوف المكسورة، وتخرج ملفاً يفتحه Excel سليماً.',
    'Read and write a CSV file with the `csv` module, turn values into their types, catch broken rows, and produce a file that Excel opens correctly.'),
  learn: [
    L(B('لماذا لا يكفي `split(",")`؟', 'Why is `split(",")` not enough?'),
      B('**CSV** ملف نصي: كل سطر صف، وبين القيم فاصلة. كل برنامج محاسبة ومتجر يصدّر به بياناته.\n\nيبدو سهلاً، ثم تصل قيمة فيها فاصلة: `Pen, blue`. لذلك توضع القيمة بين علامتي اقتباس: `"Pen, blue"`. وإذا كان في القيمة علامة اقتباس كُتبت مرتين. وقد يكون داخلها سطر جديد أيضاً.\n\n`split(",")` لا تعرف هذا كله. أما الوحدة المدمجة `csv` فتعرفه:\n\n- `csv.reader(f)` تعطيك كل صف قائمة نصوص.\n- افتح الملف بـ `newline=""` دائماً، حتى تتولى الوحدة نهايات السطور بنفسها.',
        '**CSV** is a text file: each line is a row, with a comma between the values. Every shop and accounting program exports its data in it.\n\nIt looks easy, until a value with a comma arrives: `Pen, blue`. So the value goes inside quotes: `"Pen, blue"`. A quote inside a value is written twice. There may even be a new line inside a value.\n\n`split(",")` knows none of this. The built-in module `csv` does:\n\n- `csv.reader(f)` gives you each row as a list of texts.\n- Always open the file with `newline=""`, so that the module takes care of line endings itself.'),
      `import csv
from pathlib import Path

Path("items.csv").write_text('''id,name,price
1,"Pen, blue",3.50
2,"Screen 24"" wide",640
3,"Bag
(two sizes)",120
''', encoding="utf-8")

line = Path("items.csv").read_text(encoding="utf-8").splitlines()[1]
print("split:", line.split(","))

with open("items.csv", newline="", encoding="utf-8") as f:
    for row in csv.reader(f):
        print(len(row), row)`, null, { run: 1 }),
    L(B('`DictReader`: القيمة باسم عمودها', '`DictReader`: a value by the name of its column'),
      B('`row[2]` تنكسر عندما يضيف أحد عموداً في الوسط. لذلك استعمل `csv.DictReader(f)`: تأخذ الأسماء من السطر الأول، وتعطي كل صف قاموساً.\n\nو`reader.fieldnames` قائمة الأعمدة. افحصها قبل أن تبدأ: عمود ناقص الآن خير من `KeyError` في الصف 4000.\n\nوتذكّر: **كل القيم نصوص**. `"40" + "2"` تعطي `402`. حوّل كل صف مرة واحدة، في دالة واحدة، فور قراءته:\n\n- المال: `Decimal(row["price"])`.\n- العدد: `int(row["qty"])`.\n- الرموز والجوالات والأصفار في أول الرقم: اتركها نصاً. `int("007")` تضيع الصفرين.',
        '`row[2]` breaks when somebody adds a column in the middle. So use `csv.DictReader(f)`: it takes the names from the first line and gives each row as a dictionary.\n\n`reader.fieldnames` is the list of columns. Check it before you start: a missing column now is better than a `KeyError` at row 4000.\n\nRemember that **every value is a text**. `"40" + "2"` gives `402`. Convert each row once, in one function, as soon as it is read:\n\n- Money: `Decimal(row["price"])`.\n- A count: `int(row["qty"])`.\n- Codes, mobiles and anything with leading zeros: leave them as text. `int("007")` loses the two zeros.'),
      `import csv
from decimal import Decimal
from pathlib import Path

Path("sales.csv").write_text("""code,city,qty,price
007,Riyadh,3,12.50
019,Jeddah,1,640
007,Abha,10,12.50
""", encoding="utf-8")

NEEDED = {"code", "city", "qty", "price"}

def convert(row):
    return {"code": row["code"], "city": row["city"].strip(),
            "qty": int(row["qty"]), "price": Decimal(row["price"])}

with open("sales.csv", newline="", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    missing = NEEDED - set(reader.fieldnames or [])
    if missing:
        raise SystemExit(f"columns missing: {sorted(missing)}")
    rows = [convert(r) for r in reader]

print(rows[0])
print("total:", sum(r["qty"] * r["price"] for r in rows))`, null, { run: 1 }),
    L(B('الكتابة: ملف يفتحه Excel سليماً', 'Writing: a file that Excel opens correctly'),
      B('`csv.DictWriter(f, fieldnames=[...])` تكتب قواميس، و`fieldnames` تحدد الأعمدة وترتيبها:\n\n1. `w.writeheader()` لسطر الأسماء.\n2. `w.writerows(rows)` للصفوف.\n\nأربعة تفاصيل تفرق بين ملف سليم وملف يعود إليك بشكوى:\n\n- `newline=""`: دونها يظهر سطر فارغ بعد كل صف على Windows.\n- `encoding="utf-8-sig"`: ليعرف Excel أن النص UTF-8، وإلا ظهرت العربية رموزاً.\n- مفتاح ليس في `fieldnames` يرفع `ValueError`. مرر `extrasaction="ignore"` إذا كنت تقصد تركه.\n- مفتاح ناقص يُكتب فارغاً. و`restval="-"` تضع قيمة أخرى.\n\nو`None` تُكتب خانة فارغة، ثم تعود عند القراءة نصاً فارغاً `""`.',
        '`csv.DictWriter(f, fieldnames=[...])` writes dictionaries, and `fieldnames` sets the columns and their order:\n\n1. `w.writeheader()` for the line of names.\n2. `w.writerows(rows)` for the rows.\n\nFour details separate a good file from one that comes back with a complaint:\n\n- `newline=""`: without it an empty line shows after each row on Windows.\n- `encoding="utf-8-sig"`: so that Excel knows the text is UTF-8; otherwise Arabic shows as symbols.\n- A key that is not in `fieldnames` raises `ValueError`. Pass `extrasaction="ignore"` if you mean to leave it out.\n- A missing key is written empty. `restval="-"` puts another value.\n\n`None` is written as an empty cell, and comes back when read as an empty text `""`.'),
      `import csv

rows = [
    {"name": "Sara", "city": "جدة", "note": "VIP, pays cash", "secret": "x1"},
    {"name": "Omar", "city": "أبها", "note": None, "secret": "x2"},
    {"name": "Huda", "city": "حائل", "secret": "x3"},
]
with open("customers.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=["name", "city", "note"], extrasaction="ignore", restval="-")
    w.writeheader()
    w.writerows(rows)

with open("customers.csv", newline="", encoding="utf-8-sig") as f:
    print(f.read())

try:
    with open("wrong.csv", "w", newline="", encoding="utf-8") as f:
        csv.DictWriter(f, fieldnames=["name"]).writerow(rows[0])
except ValueError as e:
    print("ValueError:", e)`, null, { run: 1 }),
    L(B('فاصل آخر، وصفوف مكسورة', 'Another separator, and broken rows'),
      B('كثير من نسخ Excel تصدّر بالفاصل `;` بدلاً من `,`، حسب إعدادات اللغة في الجهاز. وبعض الأنظمة تستعمل `\\t`. مرر `delimiter=";"`.\n\nوإذا كان الملف يأتي بأشكال مختلفة، خمّن من **سطر العناوين** وحده: الفاصل هو الأكثر ظهوراً فيه. وتوجد `csv.Sniffer()` لهذا الغرض، لكنها تخمن من الحروف وقد تخطئ في ملف قصير، فأعطها الفواصل الممكنة: `sniff(sample, delimiters=",;\\t")`.\n\nأما الصف المكسور فلا يرفع خطأً. `DictReader` تكتفي بعلامة:\n\n- صف أطول من العناوين: القيم الزائدة في قائمة تحت المفتاح `None`.\n- صف أقصر: القيم الناقصة `None`.\n\nفافحص الاثنين، وسجّل `reader.line_num` لتعرف مكانه في الملف.',
        'Many copies of Excel export with `;` as the separator in place of `,`, depending on the language settings of the machine. Some systems use `\\t`. Pass `delimiter=";"`.\n\nIf the file comes in different forms, guess from the **header line** alone: the separator is the one that shows most in it. There is `csv.Sniffer()` for this, but it guesses from the characters and may be wrong on a short file, so give it the possible ones: `sniff(sample, delimiters=",;\\t")`.\n\nA broken row raises no error. `DictReader` only leaves a sign:\n\n- A row longer than the header: the extra values are in a list under the key `None`.\n- A shorter row: the missing values are `None`.\n\nSo check both, and note `reader.line_num` to know its place in the file.'),
      `import csv
import io

text = "id;name;city\\n1;Sara;Jeddah\\n2;Omar\\n3;Huda;Abha;Hail\\n4;Ali;Riyadh\\n"

header = text.splitlines()[0]
sep = max(",;\\t", key=header.count)
print("separator:", repr(sep))

good, broken = [], []
reader = csv.DictReader(io.StringIO(text), delimiter=sep)
for row in reader:
    if None in row or None in row.values():
        broken.append((reader.line_num, row))
    else:
        good.append(row)

print("good  :", [r["name"] for r in good])
for line, row in broken:
    print("line", line, row)`, null, { run: 1 }),
    L(B('ملف كبير، وقيمة تصبح معادلة', 'A big file, and a value that becomes a formula'),
      B('**ملف كبير.** القارئ يعطيك صفاً واحداً في كل مرة. احسب وأنت تمر، ولا تضع مليون صف في قائمة: تبقى الذاكرة ثابتة.\n\n**حقن المعادلات** (CSV injection). إذا بدأت قيمة بـ `=` أو `+` أو `-` أو `@` فإن Excel يشغلها معادلة. فلو كتب زائر في خانة الاسم `=HYPERLINK(...)`، ثم صدّرت القائمة لزميلك، فقد فتح معادلة كتبها غريب.\n\nالقاعدة: أي نص كتبه مستخدم، وسيُفتح في Excel، ضع قبله علامة `\'` إذا بدأ بأحد هذه الرموز. والأعداد التي حسبها برنامجك لا تحتاج إلى ذلك.\n\nولا تفعلها في ملف يقرؤه برنامج آخر، لأن العلامة تصبح جزءاً من القيمة. وتبقى حماية للملفات البسيطة، لا ضماناً كاملاً، كما تقول OWASP نفسها.',
        '**A big file.** The reader gives you one row at a time. Work things out as you pass, and do not put a million rows in a list: memory stays level.\n\n**CSV injection.** If a value starts with `=`, `+`, `-` or `@`, Excel runs it as a formula. If a visitor typed `=HYPERLINK(...)` in the name box and you exported the list for a colleague, they have opened a formula written by a stranger.\n\nThe rule: for any text typed by a user that will be opened in Excel, put a `\'` before it if it starts with one of these symbols. Numbers that your program worked out do not need it.\n\nDo not do it in a file that another program reads, as the mark becomes part of the value. It is a protection for simple files and not a full guarantee, as OWASP itself says.'),
      `import csv
import io
from collections import defaultdict

RISKY = ("=", "+", "-", "@", "\\t", "\\r")

def safe(value):
    """Texts from people, for a file that will be opened in Excel."""
    return "'" + value if isinstance(value, str) and value.startswith(RISKY) else value

for v in ["Sara", '=HYPERLINK("http://bad.example")', "+966501234567", -5, "-5"]:
    print(repr(v), "->", repr(safe(v)))

def big_file(n):
    yield "city,amount\\n"
    for i in range(n):
        yield f"{('Riyadh', 'Jeddah')[i % 2]},{i % 10}\\n"

totals = defaultdict(int)
for row in csv.DictReader(big_file(50_000)):        # one row in memory at a time
    totals[row["city"]] += int(row["amount"])
print(dict(totals))`, null, { run: 1 })
  ],
  practice: [
    P('صدّر جدولاً من Excel أو Google Sheets بشكل CSV، وافتحه في محرر الكود.', 'Export a table from Excel or Google Sheets as CSV and open it in your code editor.', 'ترى الفاصل المستعمل، وهل القيم التي فيها فاصلة محاطة بعلامات.', 'You see which separator is used, and whether values with a comma are in quotes.'),
    P('اكتب ملفاً فيه أسماء عربية مرة بـ `utf-8` ومرة بـ `utf-8-sig`، وافتح الاثنين في Excel بالنقر المزدوج.', 'Write a file with Arabic names once with `utf-8` and once with `utf-8-sig`, and open both in Excel with a double click.', 'الثاني سليم دائماً. والأول قد يظهر رموزاً، حسب إعدادات الجهاز.', 'The second is always right. The first may show symbols, depending on the settings of the machine.'),
    P('احذف `newline=""` من كود الكتابة على Windows، وانظر إلى الملف.', 'On Windows, remove `newline=""` from the writing code and look at the file.', 'سطر فارغ بين كل صفين. أعدها بعد التجربة.', 'An empty line between each two rows. Put it back after the trial.'),
    P('اقرأ `csv.reader` لـ `["a,\\"b,c\\""]`، ثم جرّب `split(",")` على النص نفسه.', 'Read `["a,\\"b,c\\""]` with `csv.reader`, then try `split(",")` on the same text.', 'القارئ يعطي قيمتين، و`split` تعطي ثلاثاً.', 'The reader gives two values, `split` gives three.', "[['a', 'b,c']]"),
    P('أضف إلى مثال المبيعات صفاً كميته `three`، واجعل البرنامج يذكر رقم السطر ويكمل.', 'Add a row with the quantity `three` to the sales example, and make the program name the line number and go on.', '`try/except ValueError` حول `convert`، والسطر في قائمة المرفوض.', '`try/except ValueError` around `convert`, and the line goes to a list of the refused.'),
    P('افتح ملفاً كبيراً عندك، واحسب عدد صفوفه بـ `sum(1 for _ in reader)`.', 'Open a big file of yours and count its rows with `sum(1 for _ in reader)`.', 'العدد دون العنوان، والذاكرة لا تزيد.', 'The count without the header, and memory does not grow.')
  ],
  drills: [
    D(B('اكتب `parse(text)`: تأخذ نص CSV له سطر عناوين، وتعيد قائمة قواميس.', 'Write `parse(text)`: it takes the text of a CSV with a header line and returns a list of dictionaries.'),
      'def parse(text):\n    lines = text.splitlines()\n    names = lines[0].split(",")\n    return [dict(zip(names, l.split(","))) for l in lines[1:]]\n', { test: 'got = parse(\'id,name\\n1,"Pen, blue"\\n2,"A ""big"" bag"\\n\')\nassert got == [{"id": "1", "name": "Pen, blue"}, {"id": "2", "name": \'A "big" bag\'}], str(got)' },
      [B('`csv.DictReader` تقبل أي شيء يعطي سطوراً، ومنه `io.StringIO(text)`.', '`csv.DictReader` accepts anything that gives lines, `io.StringIO(text)` among them.'), B('`return list(csv.DictReader(io.StringIO(text)))`', '`return list(csv.DictReader(io.StringIO(text)))`')],
      'import csv\nimport io\n\ndef parse(text):\n    return list(csv.DictReader(io.StringIO(text)))\n'),
    D(B('اكتب `totals(text)`: مجموع `amount` لكل `city` من نص CSV، من نوع `Decimal`.', 'Write `totals(text)`: the sum of `amount` for each `city` from a CSV text, as `Decimal`.'),
      'import csv\nimport io\nfrom decimal import Decimal\n\ndef totals(text):\n    out = {}\n    for row in csv.DictReader(io.StringIO(text)):\n        out[row["city"]] = row["amount"]\n    return out\n', { test: 'got = totals("city,amount\\nAbha,0.10\\nHail,5\\nAbha,0.20\\n")\nassert got == {"Abha": Decimal("0.30"), "Hail": Decimal("5")}, str(got)' },
      [B('القيمة نص، فحوّلها قبل الجمع.', 'The value is a text, so convert it before adding.'), B('`out[c] = out.get(c, Decimal(0)) + Decimal(row["amount"])`', '`out[c] = out.get(c, Decimal(0)) + Decimal(row["amount"])`')],
      'import csv\nimport io\nfrom decimal import Decimal\n\ndef totals(text):\n    out = {}\n    for row in csv.DictReader(io.StringIO(text)):\n        c = row["city"]\n        out[c] = out.get(c, Decimal(0)) + Decimal(row["amount"])\n    return out\n'),
    D(B('اكتب `to_csv(rows, columns)`: تعيد نص CSV لهذه الأعمدة بهذا الترتيب، وتتجاهل المفاتيح الأخرى، ونهاية كل سطر `\\n`.', 'Write `to_csv(rows, columns)`: it returns the CSV text of these columns in this order, ignores other keys, and ends each line with `\\n`.'),
      'import csv\nimport io\n\ndef to_csv(rows, columns):\n    out = io.StringIO()\n    return out.getvalue()\n', { test: 'got = to_csv([{"b": "x,y", "a": 1, "z": 0}, {"a": 2}], ["a", "b"])\nassert got == \'a,b\\n1,"x,y"\\n2,\\n\', repr(got)' },
      [B('`DictWriter` فيها `extrasaction="ignore"` و`lineterminator="\\n"`.', '`DictWriter` has `extrasaction="ignore"` and `lineterminator="\\n"`.'), B('لا تنس `writeheader()` قبل `writerows(rows)`.', 'Do not forget `writeheader()` before `writerows(rows)`.')],
      'import csv\nimport io\n\ndef to_csv(rows, columns):\n    out = io.StringIO()\n    w = csv.DictWriter(out, fieldnames=columns, extrasaction="ignore", lineterminator="\\n")\n    w.writeheader()\n    w.writerows(rows)\n    return out.getvalue()\n'),
    D(B('اكتب `read_any(text)`: تعرف الفاصل من سطر العناوين (`,` أو `;` أو tab)، وتعيد `(الصفوف السليمة، أرقام سطور المكسورة)`.', 'Write `read_any(text)`: it finds the separator from the header line (`,`, `;` or tab) and returns `(good rows, line numbers of the broken ones)`.'),
      'import csv\nimport io\n\ndef read_any(text):\n    return list(csv.DictReader(io.StringIO(text))), []\n', { test: 'good, bad = read_any("id;city\\n1;Abha\\n2\\n3;Hail;x\\n4;Taif\\n")\nassert [g["city"] for g in good] == ["Abha", "Taif"], str(good)\nassert bad == [3, 4], str(bad)\nassert read_any("a\\tb\\n1\\t2\\n") == ([{"a": "1", "b": "2"}], [])' },
      [B('`sep = max(",;\\t", key=header.count)`', '`sep = max(",;\\t", key=header.count)`'), B('المكسور: `None in row or None in row.values()`، ورقمه `reader.line_num`.', 'A broken one: `None in row or None in row.values()`; its number is `reader.line_num`.')],
      'import csv\nimport io\n\ndef read_any(text):\n    header = text.splitlines()[0]\n    sep = max(",;\\t", key=header.count)\n    good, bad = [], []\n    reader = csv.DictReader(io.StringIO(text), delimiter=sep)\n    for row in reader:\n        if None in row or None in row.values():\n            bad.append(reader.line_num)\n        else:\n            good.append(row)\n    return good, bad\n'),
    D(B('اكتب `safe_row(row)`: قاموس جديد، وفيه علامة `\'` قبل كل **نص** يبدأ بـ `=` أو `+` أو `-` أو `@`. الأعداد تبقى كما هي.', 'Write `safe_row(row)`: a new dictionary, with a `\'` before each **text** that starts with `=`, `+`, `-` or `@`. Numbers stay as they are.'),
      'def safe_row(row):\n    return {k: "\'" + str(v) for k, v in row.items()}\n', { test: 'row = {"name": "=1+1", "tel": "+966", "n": -5, "city": "Abha", "at": "@x", "none": None}\ngot = safe_row(row)\nassert got == {"name": "\'=1+1", "tel": "\'+966", "n": -5, "city": "Abha", "at": "\'@x", "none": None}, str(got)\nassert row["name"] == "=1+1", "the row that came in was changed"' },
      [B('`startswith` تقبل tuple من البدايات.', '`startswith` accepts a tuple of beginnings.'), B('`isinstance(v, str) and v.startswith(("=", "+", "-", "@"))`', '`isinstance(v, str) and v.startswith(("=", "+", "-", "@"))`')],
      'def safe_row(row):\n    risky = ("=", "+", "-", "@")\n    return {k: "\'" + v if isinstance(v, str) and v.startswith(risky) else v for k, v in row.items()}\n')
  ],
  code: [
    C(B('قراءة أي CSV: ترميز وفاصل وأعمدة مطلوبة', 'Read any CSV: encoding, separator and needed columns'),
      `import csv
import io
from pathlib import Path

def read_csv(path, needed=()):
    """Rows as dictionaries, with '_line'; broken rows as (line, reason)."""
    raw = Path(path).read_bytes()
    for enc in ("utf-8-sig", "cp1256"):
        try:
            text = raw.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    header = text.partition("\\n")[0]
    reader = csv.DictReader(io.StringIO(text, newline=""), delimiter=max(",;\\t", key=header.count))
    reader.fieldnames = [(n or "").strip().lower() for n in reader.fieldnames or []]
    missing = set(needed) - set(reader.fieldnames)
    if missing:
        raise ValueError(f"{path}: columns missing: {', '.join(sorted(missing))}")
    rows, broken = [], []
    for row in reader:
        if None in row:
            broken.append((reader.line_num, "too many values"))
        elif None in row.values():
            broken.append((reader.line_num, "too few values"))
        else:
            rows.append({k: v.strip() for k, v in row.items()} | {"_line": reader.line_num})
    return rows, broken

Path("branch.csv").write_text("ID ; City\\n1; Abha\\n2\\n3; Taif\\n", encoding="utf-8-sig")
print(read_csv("branch.csv", needed=["id", "city"]))
try:
    read_csv("branch.csv", needed=["id", "amount"])
except ValueError as e:
    print(e)`),
    C(B('تصفية ملف إلى ملف جديد، صفاً بعد صف', 'Filter a file into a new one, row by row'),
      `import csv
from pathlib import Path

Path("orders.csv").write_text("id,status,total\\n1,paid,1200\\n2,new,90\\n3,paid,3100\\n", encoding="utf-8")

kept = 0
with (open("orders.csv", newline="", encoding="utf-8-sig") as src,
      open("paid.csv", "w", newline="", encoding="utf-8-sig") as dst):
    reader = csv.DictReader(src)
    writer = csv.DictWriter(dst, fieldnames=reader.fieldnames)
    writer.writeheader()
    for row in reader:                      # works for ten rows and for ten million
        if row["status"] == "paid":
            writer.writerow(row)
            kept += 1
print("kept", kept)
print(Path("paid.csv").read_text(encoding="utf-8-sig"))`)
  ],
  words: [
    W('CSV', 'ملف نصي: كل سطر صف، وبين القيم فاصلة', 'a text file: each line a row, with commas between the values', 'id,city'),
    W('DictReader', 'تعطي كل صف قاموساً بأسماء الأعمدة', 'gives each row as a dictionary with the column names', 'csv.DictReader(f)'),
    W('DictWriter', 'تكتب قواميس صفوفاً، بأعمدة تحددها', 'writes dictionaries as rows, in the columns that you set', 'csv.DictWriter(f, fieldnames=cols)'),
    W('delimiter', 'الحرف الفاصل بين القيم', 'the character between the values', 'delimiter=";"'),
    W('quoting', 'وضع القيمة بين علامتي اقتباس لأن فيها فاصلاً', 'putting a value in quotes because it has a separator in it', '"Pen, blue"'),
    W('fieldnames', 'أسماء الأعمدة بترتيبها', 'the names of the columns, in order', 'reader.fieldnames'),
    W('csv.Sniffer', 'تخمن فاصل الملف من عينة منه', 'guesses the separator of a file from a sample', 'csv.Sniffer().sniff(sample)'),
    W('CSV injection', 'نص كتبه مستخدم يشغله Excel معادلة', 'a text typed by a user that Excel runs as a formula', '=HYPERLINK(...)')
  ],
  read: [
    R('csv', 'https://docs.python.org/3/library/csv.html', 'اقرأ `DictReader` و`DictWriter` والأمثلة في آخر الصفحة.', 'Read `DictReader`, `DictWriter` and the examples at the end of the page.'),
    R('OWASP: CSV Injection', 'https://owasp.org/www-community/attacks/CSV_Injection', 'صفحة قصيرة: كيف يحدث، وماذا تفعل، وحدود الحل.', 'A short page: how it happens, what to do, and the limits of the cure.')
  ],
  challenge: B('اكتب `csv_diff.py old.csv new.csv id`: يقارن نسختين من قائمة أسعار بمفتاح `id`، ويطبع ما أضيف، وما حُذف، وما تغير سعره مع القديم والجديد.',
    'Write `csv_diff.py old.csv new.csv id`: it compares two copies of a price list by the key `id`, and prints what was added, what was removed, and what changed in price with the old and the new.'),
  quiz: [
    Q(B('لماذا تفشل `line.split(",")` مع `1,"Pen, blue",3`؟', 'Why does `line.split(",")` fail with `1,"Pen, blue",3`?'), [B('تقطع داخل علامتي الاقتباس', 'It cuts inside the quotes'), B('لا تعمل مع الأعداد في السطر', 'It does not work with numbers'), B('تحذف المسافة بعد الفاصلة', 'It removes the space after a comma'), B('تعيد نصاً وليس قائمة', 'It returns a text and not a list')], B('الناتج أربع قطع بدلاً من ثلاث قيم، والسعر في غير مكانه.', 'The result is four pieces in place of three values, with the price in the wrong place.')),
    T(B('كم قيمة تعطي `csv.reader` لهذا السطر: `a,"b,c",d`؟', 'How many values does `csv.reader` give for this line: `a,"b,c",d`?'), '3', B('الفاصلة داخل علامتي الاقتباس جزء من القيمة.', 'The comma inside the quotes is a part of the value.'), null, 'import csv\nprint(len(next(csv.reader([\'a,"b,c",d\']))))'),
    Q(B('`row["qty"] * 2` أعطت `33` والكمية 3. ما السبب؟', '`row["qty"] * 2` gave `33` and the quantity is 3. Why?'), [B('القيمة نص لم يُحوّل', 'The value is a text, not yet converted'), B('القيمة ضُربت في 11', 'The value was multiplied by 11'), B('العمود مكرر في الملف مرتين', 'The column is in the file twice'), B('`DictReader` جمعت صفين معاً', '`DictReader` joined two rows together')], B('CSV لا يعرف الأنواع. حوّل بـ `int` أو `Decimal` فور القراءة.', 'CSV knows no types. Convert with `int` or `Decimal` as soon as you read.')),
    Q(B('أي عمود **لا** تحوله إلى `int`؟', 'Which column do you **not** turn into `int`?'), [B('الرقم البريدي والجوال', 'The postcode and the mobile'), B('عدد القطع في الطلب', 'The number of pieces in an order'), B('سنة إصدار الفاتورة', 'The year of the invoice'), B('عدد أيام التأخير', 'The number of days of delay')], B('أرقام لا تُجمع هي رموز، والصفر في أولها يضيع.', 'Digits that are never added are codes, and a leading zero would be lost.')),
    Q(B('ملفك يظهر على Windows وفيه سطر فارغ بعد كل صف. ما الناقص؟', 'On Windows your file shows an empty line after each row. What is missing?'), [B('`newline=""` عند الفتح', '`newline=""` when opening'), B('`encoding="utf-8-sig"`', '`encoding="utf-8-sig"`'), B('`writeheader()` في البداية', '`writeheader()` at the start'), B('`f.close()` في آخر الكود', '`f.close()` at the end of the code')], B('الوحدة تكتب نهاية السطر بنفسها، ودون هذا الخيار تُضاف مرة ثانية.', 'The module writes the line ending itself, and without this option it is added again.')),
    Q(B('فتح زميلك ملفك في Excel فرأى `Ø¬Ø¯Ø©` بدلاً من `جدة`. ما الحل؟', 'A colleague opened your file in Excel and saw `Ø¬Ø¯Ø©` where a city should be. What is the cure?'), ['encoding="utf-8-sig"', 'delimiter=";"', 'encoding="ascii"', 'errors="ignore"'], B('العلامة في أول الملف تخبر Excel أن الترميز UTF-8.', 'The mark at the start of the file tells Excel that the encoding is UTF-8.')),
    T(B('صف فيه قيم أكثر من العناوين. تحت أي مفتاح تضعها `DictReader`؟', 'A row has more values than the header. Under which key does `DictReader` put them?'), 'None', B('ولا يظهر خطأ، فافحص `None in row` بنفسك في كل صف.', 'No error shows, so check `None in row` yourself for each row.'), null, 'import csv\nprint(list(next(csv.DictReader(["a", "1,2"])))[-1])'),
    Q(B('عميل كتب اسمه `=1+1` في نموذج موقعك، وستصدر القائمة إلى Excel. ماذا تفعل؟', 'A customer typed the name `=1+1` in the form of your site, and you will export the list to Excel. What do you do?'), [B('تضع `\'` قبل النص', 'Put a `\'` before the text'), B('تحسب الناتج وتكتب `2`', 'Work it out and write `2`'), B('تكتبه كما هو دون تغيير', 'Write it as it is, unchanged'), B('تضع الملف كله في zip', 'Put the whole file in a zip')], B('النص الذي يبدأ بـ `=` يعمل معادلة عند من يفتح الملف.', 'A text that starts with `=` works as a formula for whoever opens the file.')),
    O(B('رتّب قراءة ملف CSV وصلك من فرع.', 'Put in order the reading of a CSV file sent by a branch.'), [B('افتحه بـ `newline=""` والترميز', 'Open it with `newline=""` and the encoding'), B('افحص أسماء الأعمدة', 'Check the names of the columns'), B('اعزل الصفوف المكسورة', 'Set the broken rows aside'), B('حوّل القيم إلى أنواعها', 'Turn the values into their types'), B('احسب', 'Work out the sums')], B('كل خطوة تمنع خطأً كان سيظهر في الخطوة التي بعدها.', 'Each step stops a mistake that would show in the one after it.'))
  ]
};
