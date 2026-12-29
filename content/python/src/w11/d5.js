// Python week 11, day 5 — merging a folder of Excel and CSV files, control totals, splitting by a column, lookup tables, reconciling two lists.
// Checked 2026-12-29 on Python 3.14 with openpyxl 3.1.5; "# prints" blocks come from real runs.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('دمج ملفات الفروع وتقسيمها ومطابقتها', 'Merging, splitting and matching files'),
  goal: B('تجمع عشرات الملفات في جدول واحد وتثبت أن شيئاً لم يضع، وتقسم جدولاً إلى ملف لكل فرع، وتطابق كشف البنك مع نظامك.',
    'Gather dozens of files into one table and prove that nothing was lost, split a table into a file for each branch, and match the bank statement with your system.'),
  learn: [
    L(B('دمج مجلد كامل', 'Merging a whole folder'),
      B('كل شهر يرسل كل فرع ملفه، ويقضي موظف يوماً في النسخ واللصق. البرنامج:\n\n1. مرّ على الملفات **بترتيب ثابت**: `sorted(folder.iterdir())`.\n2. تجاوز ما يبدأ بـ `~$`: هذا **ملف قفل** يصنعه Excel ما دام الملف مفتوحاً، وليس ملفاً حقيقياً.\n3. افحص أعمدة كل ملف. إذا نقص عمود فسجّل الملف كله في المشاكل ولا تخمن.\n4. أضف لكل صف **عمود المصدر**: اسم الملف ورقم الصف. دونه لا تعرف من أين جاء الرقم الغريب.\n\nواقرأ كل الأشكال بدالة واحدة تعطي القواميس نفسها: `xlsx` بـ openpyxl، و`csv` بالوحدة المدمجة. فلا يعرف باقي البرنامج من أين جاء الصف.',
        'Every month each branch sends its file, and somebody spends a day copying and pasting. The program:\n\n1. Goes over the files in **a fixed order**: `sorted(folder.iterdir())`.\n2. Skips what starts with `~$`: this is a **lock file** that Excel makes while a file is open, and not a real file.\n3. Checks the columns of each file. If one is missing, put the whole file in the list of problems and do not guess.\n4. Adds a **source column** to each row: the file name and the row number. Without it you do not know where the strange number came from.\n\nRead every form with one function that gives the same dictionaries: `xlsx` with openpyxl, and `csv` with the built-in module. Then the rest of the program does not know where a row came from.'),
      `import csv
from pathlib import Path
from openpyxl import Workbook, load_workbook

inbox = Path("inbox")
inbox.mkdir(exist_ok=True)
for name, rows in {"riyadh": [["ID", "Amount"], [1, 120], [2, 80]], "abha": [["id", "amount"], [3, 45]],
                   "hail": [["id", "price"], [4, 10]]}.items():
    wb = Workbook()
    for row in rows:
        wb.active.append(row)
    wb.save(inbox / f"{name}.xlsx")
(inbox / "taif.csv").write_text("id,amount\\n5,60\\n", encoding="utf-8")
(inbox / "~$riyadh.xlsx").write_bytes(b"lock")

def read_rows(path):
    if path.suffix == ".csv":
        with open(path, newline="", encoding="utf-8-sig") as f:
            table = list(csv.reader(f))
    else:
        table = [list(r) for r in load_workbook(path, data_only=True).active.iter_rows(values_only=True)]
    names = [str(n or "").strip().lower() for n in table[0]]
    return names, [dict(zip(names, r)) | {"source": f"{path.name}:{i}"} for i, r in enumerate(table[1:], start=2)]

merged, problems = [], []
for path in sorted(inbox.iterdir()):
    if path.name.startswith("~$") or path.suffix not in {".xlsx", ".csv"}:
        continue
    names, rows = read_rows(path)
    missing = {"id", "amount"} - set(names)
    if missing:
        problems.append(f"{path.name}: no column {sorted(missing)}")
        continue
    merged += rows

for r in merged:
    print(r)
print(problems)

# prints
# {'id': 3, 'amount': 45, 'source': 'abha.xlsx:2'}
# {'id': 1, 'amount': 120, 'source': 'riyadh.xlsx:2'}
# {'id': 2, 'amount': 80, 'source': 'riyadh.xlsx:3'}
# {'id': '5', 'amount': '60', 'source': 'taif.csv:2'}
# ["hail.xlsx: no column ['amount']"]`),
    L(B('مجموع الضبط: أثبت أن شيئاً لم يضع', 'A control total: prove that nothing was lost'),
      B('كيف تعرف أن الدمج سليم؟ لا بالنظر إلى أول عشرة صفوف، بل بعدد يجب أن يتساوى:\n\n- **الصفوف:** ما قُرئ = ما كُتب + ما رُفض + المكرر المحذوف.\n- **المبلغ:** مجموع كل ملف وحده، ثم جمعها، يساوي مجموع الجدول المدمج مع ما استُبعد.\n\nهذا هو **مجموع الضبط** (control total)، ويستعمله المحاسبون منذ زمن طويل. ثلاثة سطور في البرنامج، وتكشف الصف الضائع فوراً.\n\nوإذا لم يتساويا فأوقف البرنامج بـ `raise`، ولا تكتب تقريراً. تقرير متأخر خير من تقرير خاطئ.\n\nوالمكرر: الفرع يرسل ملفه مرتين كثيراً. حدد **مفتاحاً** يعرف الصف، مثل الفرع ورقم الطلب معاً، وأبقِ الأول وسجّل الثاني.',
        'How do you know that the merge is right? Not by looking at the first ten rows, but with a number that must be equal:\n\n- **Rows:** what was read = what was written + what was refused + the repeats that were removed.\n- **Amount:** the total of each file by itself, added up, equals the total of the merged table with what was left out.\n\nThis is a **control total**, and accountants have used it for a long time. It is three lines in the program, and it shows a lost row at once.\n\nIf the two are not equal, stop the program with `raise` and write no report. A late report is better than a wrong one.\n\nAs for repeats: a branch often sends its file twice. Choose a **key** that identifies a row, such as the branch and the order number together; keep the first and note the second.'),
      `from decimal import Decimal

files = {
    "riyadh.xlsx": [("R", 1, "120.00"), ("R", 2, "80.50"), ("R", 3, "oops")],
    "riyadh (1).xlsx": [("R", 1, "120.00"), ("R", 2, "80.50")],         # sent twice
    "abha.xlsx": [("A", 1, "45.00")],
}
rows, seen, repeated, refused, n_read = [], {}, [], [], 0
for name, table in files.items():
    for branch, order, amount in table:
        n_read += 1
        key = (branch, order)
        try:
            value = Decimal(amount)
        except ArithmeticError:
            refused.append((name, key, amount))
            continue
        if key in seen:
            repeated.append((name, key, "first in " + seen[key]))
            continue
        seen[key] = name
        rows.append((branch, order, value))

if n_read != len(rows) + len(repeated) + len(refused):
    raise RuntimeError("some rows were lost: no report")
print(f"read {n_read} = kept {len(rows)} + repeated {len(repeated)} + refused {len(refused)}")
print("total:", sum(r[2] for r in rows))
print(repeated)
print(refused)`, null, { run: 1 }),
    L(B('التقسيم: ملف لكل فرع', 'Splitting: a file for each branch'),
      B('العكس: جدول واحد، وكل مدير فرع يستلم صفوفه وحدها.\n\n1. اجمع الصفوف في `defaultdict(list)` بقيمة العمود.\n2. لكل مجموعة ملف باسمها، بعد حذف الحروف التي لا تصلح في اسم ملف، كما في الأسبوع التاسع.\n3. قارن: مجموع صفوف الملفات يساوي صفوف الأصل.\n\nوانتبه إلى قيمة العمود نفسها: `"Abha"` و`"abha "` ملفان لفرع واحد. وحّد المفتاح أولاً، كما في الأسبوع العاشر. والقيمة الفارغة لها ملف باسم `unknown`، ولا تُحذف.\n\nوهنا خطر حقيقي: ملف يصل إلى المدير الخطأ فيه رواتب فرع آخر. لذلك افتح كل ملف بعد كتابته، وتأكد أن فيه قيمة واحدة فقط في ذلك العمود.',
        'The other way round: one table, and each branch manager receives only their own rows.\n\n1. Gather the rows in a `defaultdict(list)` by the value of the column.\n2. Each group gets a file with its name, after removing the characters that do not suit a file name, as in week 9.\n3. Compare: the rows of all the files equal the rows of the original.\n\nTake care with the value itself: `"Abha"` and `"abha "` are two files for one branch. Make the key normal first, as in week 10. An empty value gets a file named `unknown`, and is not dropped.\n\nThere is a real danger here: a file that reaches the wrong manager with the salaries of another branch. So open each file after writing it, and make sure that it has only one value in that column.'),
      `import csv
import re
from collections import defaultdict
from pathlib import Path

rows = [{"city": "Riyadh", "id": 1}, {"city": "Abha", "id": 2}, {"city": "abha ", "id": 3},
        {"city": "Hail/North", "id": 4}, {"city": "", "id": 5}]

def key_of(text):
    return re.sub(r"\\s+", " ", text).strip().casefold()

groups = defaultdict(list)
for r in rows:
    groups[key_of(r["city"]) or "unknown"].append(r)

out = Path("by_city")
out.mkdir(exist_ok=True)
for name, group in sorted(groups.items()):
    path = out / (re.sub(r'[\\\\/:*?"<>|]+', "-", name) + ".csv")
    with open(path, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(group)
    with open(path, newline="", encoding="utf-8-sig") as f:         # read it back
        back = list(csv.DictReader(f))
    assert len({key_of(r["city"]) for r in back}) == 1, f"mixed file: {path}"
    print(path.name, len(back))
print("all rows?", sum(map(len, groups.values())) == len(rows))`, null, { run: 1 }),
    L(B('بديل VLOOKUP: جدول بحث في قاموس', 'In place of VLOOKUP: a lookup table in a dictionary'),
      B('عندك ملف طلبات فيه رقم العميل، وملف عملاء فيه الاسم والمدينة. في Excel تستعمل `VLOOKUP`. وفي بايثون:\n\n1. اصنع قاموساً من الملف الصغير: `customers = {r["id"]: r for r in ...}`.\n2. مرّ على الكبير، وخذ منه بـ `customers.get(order["customer"])`.\n\nوثلاثة أشياء تفسد النتيجة بصمت:\n\n- **نوع المفتاح.** `"17"` من CSV و`17` من Excel لا يتساويان. حوّل الاثنين إلى شكل واحد، نص نظيف مثلاً.\n- **مفتاح مكرر** في الملف الصغير: القاموس يبقي الأخير ولا يخبرك. افحص الطول.\n- **مفتاح غير موجود:** لا تترك الصف. ضع قيمة واضحة، وسجّل المفتاح. وعدد غير الموجود أول رقم تنظر إليه.',
        'You have an orders file with a customer number, and a customers file with the name and city. In Excel you use `VLOOKUP`. In Python:\n\n1. Make a dictionary of the small file: `customers = {r["id"]: r for r in ...}`.\n2. Go over the big one, and take from it with `customers.get(order["customer"])`.\n\nThree things spoil the result in silence:\n\n- **The type of the key.** `"17"` from a CSV and `17` from Excel are not equal. Turn both into one form, a clean text for example.\n- **A repeated key** in the small file: the dictionary keeps the last and tells you nothing. Check the length.\n- **A key that is not there:** do not drop the row. Put a clear value and note the key. The count of those not found is the first number you look at.'),
      `customers = [{"id": 17, "name": "Sara", "city": "Abha"}, {"id": 18.0, "name": "Omar", "city": "Hail"},
             {"id": "019", "name": "Huda", "city": "Taif"}]
orders = [{"order": 1, "customer": "17"}, {"order": 2, "customer": "18 "}, {"order": 3, "customer": 55},
          {"order": 4, "customer": "019"}]

def clean_id(v):
    """17, 17.0 and ' 17 ' are the same; '019' keeps its zero."""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).strip()

table = {clean_id(c["id"]): c for c in customers}
if len(table) != len(customers):
    raise ValueError("a customer number is repeated")

unknown = []
for o in orders:
    c = table.get(clean_id(o["customer"]))
    if c is None:
        unknown.append(o["customer"])
    o["city"] = c["city"] if c else "?"
    print(o)
print("not found:", unknown)`, null, { run: 1 }),
    L(B('المطابقة: ما في النظام وما في البنك', 'Reconciling: the system and the bank'),
      B('أكثر عمل يومي في قسم المحاسبة: قائمتان يجب أن تتطابقا. **المطابقة** (reconciliation) تعطي أربع مجموعات:\n\n- موجود في الاثنين بالمبلغ نفسه.\n- موجود في الاثنين **بمبلغ مختلف**.\n- في النظام فقط: دفعة لم تصل بعد.\n- في البنك فقط: دفعة لم يسجلها أحد.\n\nوالمفاتيح مجموعات، فالعمليات جاهزة من الأسبوع الخامس: `a.keys() & b.keys()` للمشترك، و`a.keys() - b.keys()` لما في الأول وحده.\n\nوالمبالغ `Decimal`، والفرق المسموح تحدده أنت، مثل هللة واحدة. واعرض الفروق أولاً، لا الصفوف السليمة: من يقرأ التقرير يبحث عن العمل المتبقي.\n\nوعندما تصبح الجداول أكبر وأكثر، ستفعل هذا كله بـ `pandas` في الأسبوع التاسع عشر. والأفكار هي نفسها.',
        'The most common daily work in an accounts department: two lists that should match. A **reconciliation** gives four groups:\n\n- In both, with the same amount.\n- In both, with **a different amount**.\n- Only in the system: a payment that has not arrived yet.\n- Only in the bank: a payment that nobody recorded.\n\nThe keys are sets, so the operations are ready from week 5: `a.keys() & b.keys()` for what is shared, `a.keys() - b.keys()` for what is only in the first.\n\nAmounts are `Decimal`, and you decide on the allowed difference, one halala for example. Show the differences first and not the good rows: whoever reads the report is looking for the work that is left.\n\nWhen the tables become bigger and more, you will do all this with `pandas` in week 19. The ideas are the same.'),
      `from decimal import Decimal

system = {"INV-1": Decimal("1150.00"), "INV-2": Decimal("575.00"), "INV-3": Decimal("92.00"), "INV-4": Decimal("230.00")}
bank = {"INV-1": Decimal("1150.00"), "INV-2": Decimal("557.00"), "INV-4": Decimal("229.99"), "INV-9": Decimal("40.00")}

def reconcile(a, b, allowed=Decimal("0.01")):
    both = a.keys() & b.keys()
    return {
        "different": {k: b[k] - a[k] for k in sorted(both) if abs(a[k] - b[k]) > allowed},
        "only in the system": {k: a[k] for k in sorted(a.keys() - b.keys())},
        "only in the bank": {k: b[k] for k in sorted(b.keys() - a.keys())},
        "matched": sum(abs(a[k] - b[k]) <= allowed for k in both),
    }

result = reconcile(system, bank)
for name in ("different", "only in the system", "only in the bank"):
    print(name)
    for key, amount in result[name].items():
        print(f"   {key}  {amount:>9}")
print("matched:", result["matched"])`, null, { run: 1 })
  ],
  practice: [
    P('شغّل مثال الدمج، ثم افتح `inbox/abha.xlsx` في Excel وانظر إلى المجلد.', 'Run the merging example, then open `inbox/abha.xlsx` in Excel and look at the folder.', 'على Windows يظهر ملف مخفي اسمه `~$abha.xlsx`، ويختفي عند الإغلاق.', 'On Windows a hidden file named `~$abha.xlsx` appears, and goes when you close.'),
    P('احذف سطراً من مثال مجموع الضبط يضيف إلى `refused`، وشغّله.', 'In the control total example, remove the line that adds to `refused`, and run it.', '`RuntimeError: some rows were lost`. الفحص كشف خطأ في الكود، لا في البيانات.', '`RuntimeError: some rows were lost`. The check found a mistake in the code, not in the data.'),
    P('اكتب جدولاً من ملفاتك الحقيقية المتشابهة، واسأل: ما المفتاح الذي يعرف الصف؟', 'Take similar files of yours and ask: which key identifies a row?', 'قد تحتاج إلى عمودين معاً. رقم الطلب وحده يتكرر بين الفروع.', 'You may need two columns together. An order number alone repeats between branches.'),
    P('غيّر رقم عميل في المثال الرابع إلى `17.0` نصاً.', 'In the fourth example, change a customer number to the text `17.0`.', 'لا يوجد. قرر: هل تقبله `clean_id`؟ واكتب اختباراً للقرار.', 'It is not found. Decide whether `clean_id` accepts it, and write a test for the decision.'),
    P('أضف إلى `reconcile` حالة رقم فاتورة ظهر مرتين في كشف البنك.', 'Add to `reconcile` the case of an invoice number that shows twice in the bank statement.', 'القاموس يخفي الأولى. اجمع بـ `defaultdict` أو سجّل المكرر قبل بناء القاموس.', 'The dictionary hides the first. Add them with a `defaultdict`, or note the repeats before building the dictionary.'),
    P('اكتب الجدول المدمج في مصنف: ورقة `All`، وورقة `Problems`.', 'Write the merged table to a workbook: a sheet `All` and a sheet `Problems`.', 'استعمل `write_table` من اليوم الثالث. هذا نصف مشروع الغد.', 'Use `write_table` from day 3. This is half of tomorrow’s project.')
  ],
  drills: [
    D(B('اكتب `merge(files, needed)`: `files` قاموس من اسم الملف إلى قائمة قواميس. أعد `(الصفوف ومعها "source" باسم الملف، أسماء الملفات التي ينقصها عمود)`. تجاوز ما يبدأ بـ `~$`، والترتيب بالاسم. لا تغير الصفوف الأصلية.', 'Write `merge(files, needed)`: `files` is a dictionary from a file name to a list of dictionaries. Return `(the rows with "source" set to the file name, the names of the files that lack a column)`. Skip what starts with `~$`, and go in the order of names. Do not change the original rows.'),
      'def merge(files, needed):\n    rows = []\n    for name, table in files.items():\n        rows += table\n    return rows, []\n', { test: 'files = {"b.xlsx": [{"id": 1, "amount": 5}], "a.csv": [{"id": 2, "amount": 6}], "~$b.xlsx": [{"id": 0, "amount": 0}], "c.csv": [{"id": 3}]}\nrows, bad = merge(files, {"id", "amount"})\nassert rows == [{"id": 2, "amount": 6, "source": "a.csv"}, {"id": 1, "amount": 5, "source": "b.xlsx"}], str(rows)\nassert bad == ["c.csv"], str(bad)\nassert "source" not in files["b.xlsx"][0], "the original row was changed"' },
      [B('`set(needed) <= set(table[0])` تفحص الأعمدة من أول صف.', '`set(needed) <= set(table[0])` checks the columns from the first row.'), B('`r | {"source": name}` تعطي قاموساً جديداً.', '`r | {"source": name}` gives a new dictionary.')],
      'def merge(files, needed):\n    rows, bad = [], []\n    for name in sorted(files):\n        if name.startswith("~$"):\n            continue\n        table = files[name]\n        if table and not set(needed) <= set(table[0]):\n            bad.append(name)\n            continue\n        rows += [r | {"source": name} for r in table]\n    return rows, bad\n'),
    D(B('اكتب `unique(rows, key)`: `key` قائمة أعمدة. أعد `(الصفوف بأول ظهور لكل مفتاح، عدد المكرر)`.', 'Write `unique(rows, key)`: `key` is a list of columns. Return `(the rows at the first appearance of each key, the number of repeats)`.'),
      'def unique(rows, key):\n    return rows, 0\n', { test: 'rows = [{"b": "R", "n": 1, "x": 1}, {"b": "A", "n": 1, "x": 2}, {"b": "R", "n": 1, "x": 3}]\ngot = unique(rows, ["b", "n"])\nassert got == ([rows[0], rows[1]], 1), str(got)\nassert unique(rows, ["n"])[1] == 2' },
      [B('المفتاح `tuple(r[c] for c in key)`، لأن القائمة لا توضع في مجموعة.', 'The key is `tuple(r[c] for c in key)`, as a list cannot go in a set.'), B('مجموعة `seen` لما ظهر من قبل.', 'A `seen` set for what came before.')],
      'def unique(rows, key):\n    seen, out = set(), []\n    for r in rows:\n        k = tuple(r[c] for c in key)\n        if k not in seen:\n            seen.add(k)\n            out.append(r)\n    return out, len(rows) - len(out)\n'),
    D(B('اكتب `split_by(rows, column)`: قاموس من اسم ملف آمن إلى صفوفه. وحّد القيمة بـ `strip` و`casefold`، وضع `-` مكان أي حرف من `\\ / : * ? " < > |`، و`unknown` للفارغ أو `None`.', 'Write `split_by(rows, column)`: a dictionary from a safe file name to its rows. Make the value normal with `strip` and `casefold`, put `-` in place of any of `\\ / : * ? " < > |`, and use `unknown` for an empty value or `None`.'),
      'def split_by(rows, column):\n    out = {}\n    for r in rows:\n        out.setdefault(r[column], []).append(r)\n    return out\n', { test: 'rows = [{"c": "Abha", "n": 1}, {"c": " abha", "n": 2}, {"c": "Hail/N", "n": 3}, {"c": None, "n": 4}, {"c": " ", "n": 5}]\ngot = {k: [r["n"] for r in v] for k, v in split_by(rows, "c").items()}\nassert got == {"abha": [1, 2], "hail-n": [3], "unknown": [4, 5]}, str(got)' },
      [B('`str(r[column] or "").strip().casefold()`', '`str(r[column] or "").strip().casefold()`'), B('`re.sub(r\'[\\\\/:*?"<>|]\', "-", name) or "unknown"`', '`re.sub(r\'[\\\\/:*?"<>|]\', "-", name) or "unknown"`')],
      'import re\n\ndef split_by(rows, column):\n    out = {}\n    for r in rows:\n        name = str(r[column] or "").strip().casefold()\n        name = re.sub(r\'[\\\\/:*?"<>|]\', "-", name) or "unknown"\n        out.setdefault(name, []).append(r)\n    return out\n'),
    D(B('اكتب `add_city(orders, customers)`: كل طلب فيه `customer`، وكل عميل فيه `id` و`city`. قارن المفاتيح نصوصاً نظيفة. أعد `(طلبات جديدة فيها "city" أو "?"، قائمة الأرقام غير الموجودة)`. وارفع `ValueError` إذا تكرر `id`.', 'Write `add_city(orders, customers)`: each order has `customer`, and each customer has `id` and `city`. Compare the keys as clean texts. Return `(new orders with "city" or "?", the list of numbers not found)`. Raise `ValueError` if an `id` is repeated.'),
      'def add_city(orders, customers):\n    table = {c["id"]: c["city"] for c in customers}\n    return [o | {"city": table[o["customer"]]} for o in orders], []\n', { test: 'cs = [{"id": 17, "city": "Abha"}, {"id": "18", "city": "Hail"}]\ngot = add_city([{"customer": "17 "}, {"customer": 18}, {"customer": 5}], cs)\nassert got == ([{"customer": "17 ", "city": "Abha"}, {"customer": 18, "city": "Hail"}, {"customer": 5, "city": "?"}], [5]), str(got)\ntry:\n    add_city([], cs + [{"id": "17", "city": "Taif"}])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("a repeated id passed")' },
      [B('`str(v).strip()` للمفتاح في الجهتين.', '`str(v).strip()` for the key on both sides.'), B('إذا كان `len(table) != len(customers)` فهناك مكرر.', 'If `len(table) != len(customers)`, something is repeated.')],
      'def add_city(orders, customers):\n    key = lambda v: str(v).strip()\n    table = {key(c["id"]): c["city"] for c in customers}\n    if len(table) != len(customers):\n        raise ValueError("a customer id is repeated")\n    out, unknown = [], []\n    for o in orders:\n        city = table.get(key(o["customer"]))\n        if city is None:\n            unknown.append(o["customer"])\n        out.append(o | {"city": city or "?"})\n    return out, unknown\n'),
    D(B('اكتب `reconcile(a, b, allowed)`: قاموسان من رقم الفاتورة إلى المبلغ. أعد `(المختلف {رقم: b - a}، في a فقط، في b فقط)`، والأخيران قائمتان مرتبتان.', 'Write `reconcile(a, b, allowed)`: two dictionaries from an invoice number to an amount. Return `(what differs {number: b - a}, only in a, only in b)`, the last two as sorted lists.'),
      'def reconcile(a, b, allowed):\n    return {}, [], []\n', { test: 'from decimal import Decimal as _D\na = {"1": _D("10"), "2": _D("20"), "3": _D("5"), "7": _D("1")}\nb = {"1": _D("10.01"), "2": _D("25"), "9": _D("4")}\ngot = reconcile(a, b, _D("0.01"))\nassert got == ({"2": _D("5")}, ["3", "7"], ["9"]), str(got)' },
      [B('`a.keys() & b.keys()` للمشترك.', '`a.keys() & b.keys()` for what is shared.'), B('`abs(a[k] - b[k]) > allowed`', '`abs(a[k] - b[k]) > allowed`')],
      'def reconcile(a, b, allowed):\n    different = {k: b[k] - a[k] for k in a.keys() & b.keys() if abs(a[k] - b[k]) > allowed}\n    return different, sorted(a.keys() - b.keys()), sorted(b.keys() - a.keys())\n')
  ],
  code: [
    C(B('كشف الملف الذي أُرسل مرتين باسم آخر', 'Find a file that was sent twice under another name'),
      `import csv
import hashlib
from pathlib import Path

box = Path("sent")
box.mkdir(exist_ok=True)
(box / "abha.csv").write_text("id,amount\\n1,45\\n2,60\\n", encoding="utf-8")
(box / "abha final.csv").write_text("id,amount\\n2,60\\n1,45\\n", encoding="utf-8")      # other order, same rows
(box / "hail.csv").write_text("id,amount\\n1,45\\n", encoding="utf-8")

def fingerprint(path):
    """Of the rows, not of the bytes: the order of rows and the saving program do not matter."""
    with open(path, newline="", encoding="utf-8-sig") as f:
        rows = sorted(tuple(v.strip() for v in row) for row in csv.reader(f) if any(row))
    return hashlib.sha256(repr(rows).encode()).hexdigest()

first = {}
for path in sorted(box.glob("*.csv")):
    key = fingerprint(path)
    if key in first:
        print(f"{path.name} has the same rows as {first[key]}")
    else:
        first[key] = path.name
print("different files:", list(first.values()))`),
    C(B('ورقة لكل فرع في مصنف واحد، مع فحص المجموع', 'A sheet for each branch in one workbook, with a check of the total'),
      `from collections import defaultdict
from openpyxl import Workbook, load_workbook

rows = [("Riyadh", 1, 120), ("Abha", 2, 45), ("Riyadh", 3, 80), ("Hail", 4, 10)]
groups = defaultdict(list)
for city, order, amount in rows:
    groups[city].append((order, amount))

wb = Workbook()
wb.remove(wb.active)                                  # the empty first sheet
for city in sorted(groups):
    ws = wb.create_sheet(city[:31])
    ws.append(["Order", "Amount"])
    for row in groups[city]:
        ws.append(row)
    ws.freeze_panes = "A2"
wb.save("branches.xlsx")

back = load_workbook("branches.xlsx")
total = sum(amount for ws in back for _, amount in ws.iter_rows(min_row=2, values_only=True))
print(back.sheetnames, "total", total, "right?", total == sum(r[2] for r in rows))

# prints
# ['Abha', 'Hail', 'Riyadh'] total 255 right? True`, {})
  ],
  words: [
    W('merge files', 'جمع صفوف ملفات كثيرة في جدول واحد', 'gathering the rows of many files into one table', 'merged += rows'),
    W('Excel lock file', 'ملف يبدأ بـ `~$` يصنعه Excel ما دام الملف مفتوحاً', 'a file that starts with `~$`, made by Excel while a file is open', '~$riyadh.xlsx'),
    W('source column', 'عمود يقول من أين جاء الصف', 'a column that says where the row came from', 'riyadh.xlsx:14'),
    W('control total', 'عدد يجب أن يتساوى قبل العمل وبعده', 'a number that must be equal before and after the work', 'read 6 = kept 3 + repeated 2 + refused 1'),
    W('split by column', 'ملف أو ورقة لكل قيمة في عمود', 'a file or a sheet for each value of a column', 'groups[r["city"]].append(r)'),
    W('lookup table', 'قاموس تأخذ منه بيانات ناقصة بمفتاح', 'a dictionary from which you take missing data by a key', 'table.get(order["customer"])'),
    W('VLOOKUP', 'دالة Excel التي تبحث عن قيمة في جدول آخر', 'the Excel function that looks a value up in another table', '=VLOOKUP(A2, C2:D9, 2, FALSE)'),
    W('reconciliation', 'مقارنة قائمتين لمعرفة ما لا يتطابق', 'comparing two lists to find what does not match', 'system.keys() - bank.keys()')
  ],
  read: [
    R('Automate the Boring Stuff: Excel', 'https://automatetheboringstuff.com/3e/chapter14.html', 'فصل كامل عن openpyxl، وفيه مشاريع جمع وتعديل.', 'A whole chapter on openpyxl, with projects that gather and update.'),
    R('Automate the Boring Stuff: CSV', 'https://automatetheboringstuff.com/3e/chapter18.html', 'مشروع حذف العناوين من ملفات كثيرة، ثم حله بنفسك.', 'The project that removes the header from many files; then solve it yourself.')
  ],
  challenge: B('اكتب `bank_match.py system.xlsx bank.csv`: يطابق برقم الفاتورة، ثم يحاول في الباقي بالمبلغ والتاريخ بفرق يومين على الأكثر، ويضع هذه في ورقة «احتمالات» يؤكدها إنسان.',
    'Write `bank_match.py system.xlsx bank.csv`: it matches by invoice number, then tries the rest by amount and date within two days, and puts those in a “Possible” sheet for a person to confirm.'),
  quiz: [
    Q(B('في المجلد ملف `~$abha.xlsx`. ما هو؟', 'There is a file `~$abha.xlsx` in the folder. What is it?'), [B('ملف قفل، لأن الملف مفتوح', 'A lock file, as the file is open'), B('نسخة احتياطية من الملف القديم', 'A backup copy of the older file'), B('ملف تالف يجب إصلاحه', 'A damaged file to be repaired'), B('ملف الشهر الماضي', 'The file of last month')], B('ليس مصنفاً، وقراءته ترفع خطأً. تجاوز كل اسم يبدأ بـ `~$`.', 'It is not a workbook, and reading it raises an error. Skip each name that starts with `~$`.')),
    Q(B('لماذا تضيف عمود المصدر عند الدمج؟', 'Why do you add a source column when merging?'), [B('لتعود إلى أصل أي رقم غريب', 'To trace any strange number back'), B('لأن `append` تحتاج إلى عمود زائد', 'Because `append` needs one more column'), B('ليصبح الملف أسرع في الفتح', 'To make the file open faster'), B('لتمنع تكرار أسماء الأعمدة', 'To stop column names repeating')], B('بعد شهر يسأل أحد عن صف واحد من آلاف. الاسم ورقم الصف يجيبان في ثانية.', 'In a month somebody asks about one row out of thousands. The name and row number answer in a second.')),
    T(B('قرأت 500 صف، ورفضت 12، وحذفت 8 مكررة. كم صفاً يجب أن تكتب؟', 'You read 500 rows, refused 12 and removed 8 repeats. How many rows must you write?'), '480', B('500 = 480 + 12 + 8. إذا اختلف العدد فتوقف قبل كتابة التقرير.', '500 = 480 + 12 + 8. If the number differs, stop before writing the report.')),
    Q(B('مجموع الضبط لا يتساوى. ماذا يفعل البرنامج؟', 'The control total is not equal. What does the program do?'), [B('يتوقف ولا يكتب تقريراً', 'Stops, and writes no report'), B('يكتب التقرير مع ملاحظة صغيرة', 'Writes the report with a small note'), B('يضيف صفاً بالفرق', 'Adds a row with the difference'), B('يعيد المحاولة حتى يتساوى', 'Tries again until it is equal')], B('تقرير خاطئ يُبنى عليه قرار، ثم يصعب سحبه.', 'Decisions are made on a wrong report, and it is hard to take back.')),
    Q(B('رقم الطلب 1 موجود في كل فرع. ما المفتاح الصحيح لكشف المكرر؟', 'Order number 1 exists in every branch. What is the right key to find repeats?'), ['(branch, order)', 'order', 'amount', '(order, amount)'], B('المفتاح يجب أن يعرف صفاً واحداً في كل الملفات معاً.', 'The key must identify one row across all of the files together.')),
    Q(B('`table.get(17)` أعطت `None` والعميل 17 موجود، من ملف CSV. لماذا؟', '`table.get(17)` gave `None`, and customer 17 is there, from a CSV file. Why?'), [B('المفتاح نص `"17"`', 'The key is the text `"17"`'), B('القاموس مرتب ترتيباً آخر', 'The dictionary has another order'), B('`get` تبدأ العدّ من الصفر', '`get` starts counting from zero'), B('CSV لا يحفظ أرقام العملاء', 'CSV does not store such numbers')], B('CSV يعطي نصوصاً دائماً. حوّل المفتاحين إلى شكل واحد.', 'CSV always gives texts. Turn both keys into one form.')),
    Q(B('عميل مكرر في ملف العملاء بمدينتين. ماذا يفعل القاموس وحده؟', 'A customer is in the customers file twice, with two cities. What does the dictionary do by itself?'), [B('يبقي الأخير دون تنبيه', 'Keeps the last, with no warning'), B('يبقي الاثنين في قائمة واحدة', 'Keeps the two in one list'), B('يرفع `KeyError` عند البناء', 'Raises a `KeyError` when built'), B('يبقي الأول ويترك الثاني', 'Keeps the first, leaves the second')], B('قارن `len(table)` بعدد الصفوف، فتعرف المكرر قبل أن تستعمله.', 'Compare `len(table)` with the number of rows, and you know of repeats before you use it.'), null),
    T(B('`a` و`b` قاموسان. اكتب التعبير الذي يعطي المفاتيح الموجودة في `a` وحده.', '`a` and `b` are dictionaries. Write the expression that gives the keys found only in `a`.'), ['a.keys() - b.keys()', 'set(a) - set(b)', 'a.keys() - b', 'set(a) - b.keys()', 'set(a).difference(b)'], B('`keys()` تعمل مثل المجموعة، ومعها `&` و`-` و`|`.', '`keys()` works like a set, with `&`, `-` and `|`.'), { sp: 0 }),
    O(B('رتّب برنامج دمج ملفات الفروع.', 'Put in order the program that merges the branch files.'), [B('اجمع أسماء الملفات بترتيب ثابت', 'Gather the file names in a fixed order'), B('افحص أعمدة كل ملف', 'Check the columns of each file'), B('حوّل القيم واعزل ما لم يُفهم', 'Convert the values and set aside what is not understood'), B('احذف المكرر بالمفتاح', 'Remove repeats by the key'), B('قارن مجموع الضبط', 'Compare the control total'), B('اكتب التقرير', 'Write the report')], B('التقرير آخر خطوة، ولا يُكتب إلا بعد أن يتساوى المجموع.', 'The report is the last step, written only after the totals are equal.'))
  ]
};
