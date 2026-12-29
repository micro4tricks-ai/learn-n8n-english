// Python week 11, day 2 — reading xlsx with openpyxl: workbook, sheet, cell, iter_rows, value types, options of load_workbook, messy sheets.
// Checked 2026-12-29 on Python 3.14 with openpyxl 3.1.5; the outputs in the "# prints" blocks come from real runs.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قراءة Excel بـ openpyxl', 'Reading Excel with openpyxl'),
  goal: B('تفتح ملف xlsx، وتختار الورقة، وتحول صفوفها إلى قواميس، وتتعامل مع العناوين المتأخرة والخلايا المدمجة وصفوف المجموع.',
    'Open an xlsx file, choose the sheet, turn its rows into dictionaries, and deal with late headers, merged cells and total rows.'),
  learn: [
    L(B('المصنف والورقة والخلية', 'Workbook, sheet and cell'),
      B('ملف `xlsx` **مصنف** (workbook)، فيه **أوراق** (worksheets)، وفي كل ورقة خلايا لها عنوان مثل `B2`: العمود B والصف 2.\n\nالمكتبة هي `openpyxl`. ثبّتها في بيئة مشروعك كما تعلمت في الأسبوع السابع:\n\n```\npython -m pip install openpyxl\n```\n\nوهي **لا تعمل في مشغل هذه الصفحة**. شغّل أمثلة هذا الأسبوع التي ليس لها زر تشغيل على جهازك، كلها في مجلد واحد وبالترتيب. وتحت كل مثال ما يطبعه، فقارن.\n\nوالمثال الأول يصنع ملف تجربة. هذه عادة جيدة: تجرب على بيانات تعرفها، لا على ملف العمل الحقيقي.',
        'An `xlsx` file is a **workbook**. It has **worksheets**, and each sheet has cells with an address such as `B2`: column B, row 2.\n\nThe library is `openpyxl`. Install it in the environment of your project, as you learned in week 7:\n\n```\npython -m pip install openpyxl\n```\n\nIt **does not work in the runner of this page**. Run the examples of this week that have no run button on your own computer, all in one folder and in order. Below each example is what it prints, so compare.\n\nThe first example makes a trial file. This is a good habit: you try things on data you know, and not on the real work file.'),
      `from datetime import date
from openpyxl import Workbook, load_workbook

wb = Workbook()
ws = wb.active
ws.title = "Sales"
ws.append(["Date", "City", "Qty", "Price", "Paid"])
ws.append([date(2026, 11, 3), "Riyadh", 3, 12.5, True])
ws.append([date(2026, 11, 4), "Jeddah", 1, 640, False])
ws.append([None, None, None, None, None])
ws.append([date(2026, 11, 5), "Abha", 10, 12.5, True])
wb.create_sheet("Notes")["A1"] = "Prices without VAT"
wb.save("shop.xlsx")

wb = load_workbook("shop.xlsx")
print(wb.sheetnames)
ws = wb["Sales"]
print(ws["B2"].value, ws.cell(row=3, column=3).value)
print("rows:", ws.max_row, "columns:", ws.max_column)
try:
    wb["sales"]
except KeyError as e:
    print(e)

# prints
# ['Sales', 'Notes']
# Riyadh 1
# rows: 5 columns: 5
# 'Worksheet sales does not exist.'`),
    L(B('من صفوف إلى قواميس', 'From rows to dictionaries'),
      B('`ws.iter_rows(values_only=True)` تعطي كل صف tuple من القيم. ودون `values_only` تعطي كائنات خلايا، وتحتاج إليها فقط إذا أردت التنسيق أو العنوان.\n\nالخطة نفسها في كل مرة:\n\n1. خذ الصف الأول: هو أسماء الأعمدة. نظفها بـ `strip().lower()`.\n2. لكل صف بعده: إذا كان فارغاً كله فتجاوزه.\n3. `dict(zip(names, row))`.\n\nولماذا الصفوف الفارغة؟ `max_row` هو آخر صف **لمسه أحد**، ولو بتنسيق فقط. قد يكون في الملف 40 صفاً و`max_row` يساوي 1000.\n\nوصيغة الفحص `all(v is None for v in row)`، لا `not any(row)`: الثانية تحذف صفاً كل قيمه صفر.',
        '`ws.iter_rows(values_only=True)` gives each row as a tuple of values. Without `values_only` it gives cell objects, which you need only for the format or the address.\n\nThe plan is the same every time:\n\n1. Take the first row: these are the column names. Clean them with `strip().lower()`.\n2. For each row after it: if all of it is empty, skip it.\n3. `dict(zip(names, row))`.\n\nWhy empty rows? `max_row` is the last row that **somebody touched**, even only with a format. A file may have 40 rows and a `max_row` of 1000.\n\nThe check is `all(v is None for v in row)`, not `not any(row)`: the second would drop a row whose values are all zero.'),
      `from openpyxl import load_workbook

def sheet_rows(ws):
    """Each row that is not empty, as a dictionary; '_row' is its number in Excel."""
    rows = ws.iter_rows(values_only=True)
    names = [str(n or "").strip().lower() for n in next(rows)]
    for number, row in enumerate(rows, start=2):
        if all(v is None for v in row):
            continue
        yield dict(zip(names, row)) | {"_row": number}

ws = load_workbook("shop.xlsx")["Sales"]
rows = list(sheet_rows(ws))
print(rows[0])
print([r["_row"] for r in rows])
print("total:", sum(r["qty"] * r["price"] for r in rows))

# prints
# {'date': datetime.datetime(2026, 11, 3, 0, 0), 'city': 'Riyadh', 'qty': 3, 'price': 12.5, 'paid': True, '_row': 2}
# [2, 3, 5]
# total: 802.5`),
    L(B('ما أنواع القيم التي تصلك؟', 'Which types of value reach you?'),
      B('بخلاف CSV، الخلية لها نوع:\n\n| في Excel | في بايثون |\n|---|---|\n| عدد | `int` أو `float` |\n| تاريخ | `datetime` |\n| نص | `str` |\n| صح أو خطأ | `bool` |\n| فارغة | `None` |\n| خطأ معادلة | النص `#N/A` أو `#DIV/0!` |\n\nالمشكلة أن **الإنسان** يكتب ما يشاء: `"5 pcs"` في عمود الكمية، و`"3/11/2026"` نصاً في عمود التاريخ. فالعمود الواحد يصلك بأنواع مختلفة.\n\nلذلك ابدأ بأي ملف جديد بإحصاء الأنواع في كل عمود. في ثانية تعرف أين المشكلة.\n\nوالتاريخ يصل `datetime` ومعه الوقت `00:00`، حتى لو كتبته `date`. خذ `.date()`.',
        'Unlike CSV, a cell has a type:\n\n| In Excel | In Python |\n|---|---|\n| a number | `int` or `float` |\n| a date | `datetime` |\n| text | `str` |\n| true or false | `bool` |\n| empty | `None` |\n| a formula error | the text `#N/A` or `#DIV/0!` |\n\nThe trouble is that **people** type what they like: `"5 pcs"` in the quantity column, and `"3/11/2026"` as text in the date column. So one column reaches you with several types.\n\nThat is why you begin any new file by counting the types in each column. In a second you know where the problem is.\n\nA date arrives as a `datetime` with the time `00:00`, even if you wrote it as a `date`. Take `.date()`.'),
      `from collections import Counter, defaultdict
from datetime import datetime
from openpyxl import Workbook, load_workbook

wb = Workbook()
ws = wb.active
for row in [["Date", "Qty", "Code"], [datetime(2026, 11, 3), 3, "007"], ["4/11/2026", "5 pcs", 19],
            [datetime(2026, 11, 5), 2.0, "021"], [None, "#N/A", "007"]]:
    ws.append(row)
wb.save("typed.xlsx")

rows = load_workbook("typed.xlsx").active.iter_rows(values_only=True)
names = next(rows)
types = defaultdict(Counter)
for row in rows:
    for name, value in zip(names, row):
        types[name][type(value).__name__] += 1
for name, count in types.items():
    print(name, dict(count))

# prints
# Date {'datetime': 2, 'str': 1, 'NoneType': 1}
# Qty {'int': 2, 'str': 2}
# Code {'str': 3, 'int': 1}`),
    L(B('خيارات `load_workbook` وحدودها', 'The options of `load_workbook`, and its limits'),
      B('- `data_only=True`: يعطي **ناتج** المعادلة كما حفظه Excel آخر مرة. ودونها يصلك نص المعادلة `=B2*C2`.\n- `read_only=True`: يقرأ صفاً بعد صف، للملفات الكبيرة. أغلقه في النهاية بـ `wb.close()`، لأن الملف يبقى مفتوحاً.\n\nوانتبه: `data_only` لا يحسب شيئاً. ملف كتبه بايثون ولم يفتحه Excel بعد **ليس فيه نواتج**، فتصلك `None`.\n\nوما لا تفتحه المكتبة:\n\n| الملف | ما يحدث |\n|---|---|\n| `.xls` القديم | `InvalidFileException`: افتحه في Excel واحفظه `xlsx` |\n| ملف نصي غُيّر اسمه إلى `.xlsx` | `BadZipFile`، لأن xlsx ملف مضغوط |\n| ملف بكلمة مرور لفتحه | `BadZipFile` أيضاً: احفظ نسخة دونها |',
        '- `data_only=True`: gives the **result** of a formula as Excel last saved it. Without it you get the text of the formula, `=B2*C2`.\n- `read_only=True`: reads row by row, for big files. Close it at the end with `wb.close()`, as the file stays open.\n\nTake care: `data_only` works nothing out. A file written by Python and not yet opened by Excel **has no results in it**, so you get `None`.\n\nWhat the library does not open:\n\n| The file | What happens |\n|---|---|\n| an old `.xls` | `InvalidFileException`: open it in Excel and save it as `xlsx` |\n| a text file renamed to `.xlsx` | `BadZipFile`, because an xlsx is a zip file |\n| a file with a password to open | `BadZipFile` as well: save a copy without it |'),
      `from pathlib import Path
from zipfile import BadZipFile
from openpyxl import Workbook, load_workbook
from openpyxl.utils.exceptions import InvalidFileException

wb = Workbook()
wb.active.append([4, 7.5, "=A1*B1"])
wb.save("formula.xlsx")
print(load_workbook("formula.xlsx").active["C1"].value)
print(load_workbook("formula.xlsx", data_only=True).active["C1"].value)

Path("fake.xlsx").write_text("id,name", encoding="utf-8")
Path("old.xls").write_bytes(b"")

def open_book(path):
    try:
        return load_workbook(path, data_only=True)
    except InvalidFileException:
        return f"{path}: save it as .xlsx first"
    except BadZipFile:
        return f"{path}: not a real xlsx, or it has a password"

print(open_book("old.xls"))
print(open_book("fake.xlsx"))

# prints
# =A1*B1
# None
# old.xls: save it as .xlsx first
# fake.xlsx: not a real xlsx, or it has a password`),
    L(B('أوراق كتبها الناس', 'Sheets made by people'),
      B('الملف الحقيقي فيه شعار وعنوان فوق الجدول، وخلايا مدمجة، وصف مجموع في آخره. وهذه حلولها، وتعمل على الصفوف بعد قراءتها:\n\n- **العناوين متأخرة:** ابحث عن أول صف فيه كل الأعمدة التي تحتاج إليها.\n- **خلايا مدمجة:** القيمة في الخلية الأولى فقط، والباقي `None`. **املأ إلى الأسفل**: خذ آخر قيمة رأيتها.\n- **صف المجموع:** توقف عنده أو تجاوزه، وإلا حسبت كل شيء مرتين. وقارن مجموعك به: هذا فحص مجاني.\n\nهذا المثال يعمل في الصفحة، لأن `iter_rows(values_only=True)` لا تعطي غير هذا الشكل: صفوف من tuples.\n\nوابدأ دائماً بفتح الملف بعينك ومعرفة أي ورقة تقرأ. ومن الأوراق ما هو مخفي: `ws.sheet_state`.',
        'A real file has a logo and a title above the table, merged cells, and a total row at the end. Here are the cures; they work on the rows after they are read:\n\n- **The header is late:** look for the first row that has all of the columns you need.\n- **Merged cells:** the value is only in the first cell and the rest are `None`. **Fill down**: take the last value that you saw.\n- **The total row:** stop at it or skip it, or you would count everything twice. And compare your total with it: that is a free check.\n\nThis example runs in the page, because `iter_rows(values_only=True)` gives nothing but this shape: rows of tuples.\n\nAlways begin by opening the file yourself and learning which sheet to read. Some sheets are hidden: `ws.sheet_state`.'),
      `rows = [                                       # what iter_rows(values_only=True) gave
    ("Al Noor shop", None, None),
    (None, None, None),
    ("City", "Item", "Amount"),
    ("Riyadh", "Pens", 120),
    (None, "Bags", 300),                       # City is merged with the cell above
    ("Abha", "Pens", 80),
    ("Total", None, 500),
]

def read_table(rows, needed):
    rows = iter(rows)
    for row in rows:
        names = [str(v or "").strip().lower() for v in row]
        if set(needed) <= set(names):
            break
    else:
        raise ValueError(f"no row has the columns {sorted(needed)}")
    table, total, last = [], None, None
    for row in rows:
        r = dict(zip(names, row))
        if str(r["city"] or "").strip().lower() == "total":
            total = r["amount"]
            break
        r["city"] = last = r["city"] or last
        table.append(r)
    return table, total

table, total = read_table(rows, {"city", "amount"})
for r in table:
    print(r)
print("same total?", sum(r["amount"] for r in table) == total)`, null, { run: 1 })
  ],
  practice: [
    P('ثبّت `openpyxl` في بيئة المشروع، ثم اطبع `openpyxl.__version__`.', 'Install `openpyxl` in the environment of the project, then print `openpyxl.__version__`.', '3.1.5 أو أحدث.', '3.1.5 or newer.'),
    P('شغّل المثال الأول، وافتح `shop.xlsx` في Excel أو LibreOffice أو Google Sheets.', 'Run the first example and open `shop.xlsx` in Excel, LibreOffice or Google Sheets.', 'ورقتان: `Sales` و`Notes`، والصف الرابع فارغ.', 'Two sheets, `Sales` and `Notes`, and the fourth row is empty.'),
    P('خذ ملف Excel حقيقياً، **انسخه**، ثم اطبع `sheetnames` وأول ثلاثة صفوف من كل ورقة.', 'Take a real Excel file, **copy it**, then print `sheetnames` and the first three rows of each sheet.', '`iter_rows(max_row=3, values_only=True)`. تعرف الآن أين تبدأ العناوين.', '`iter_rows(max_row=3, values_only=True)`. Now you know where the header begins.'),
    P('شغّل إحصاء الأنواع على الملف نفسه.', 'Run the type count on the same file.', 'أي عمود فيه `str` و`int` معاً يحتاج إلى تنظيف. ستكتبه في اليوم الرابع.', 'Any column with both `str` and `int` needs cleaning. You will write it on day 4.'),
    P('افتح `formula.xlsx` في Excel، واحفظه، ثم اقرأه بـ `data_only=True`.', 'Open `formula.xlsx` in Excel, save it, then read it with `data_only=True`.', '30 بدلاً من `None`، لأن Excel حسب الناتج وحفظه.', '30 in place of `None`, as Excel worked out the result and saved it.'),
    P('أخفِ ورقة في Excel، واطبع `ws.sheet_state` لكل ورقة.', 'Hide a sheet in Excel and print `ws.sheet_state` for each sheet.', '`hidden` للمخفية و`visible` للباقي. وبايثون تقرأ الاثنتين.', '`hidden` for that one and `visible` for the rest. Python reads both.')
  ],
  drills: [
    D(B('الصفوف هنا كما تعطيها `iter_rows(values_only=True)`. اكتب `to_dicts(rows)`: الصف الأول أسماء، نظفها بـ `strip` و`lower`، وتجاوز الصفوف التي كل قيمها `None`.', 'The rows are as `iter_rows(values_only=True)` gives them. Write `to_dicts(rows)`: the first row has the names, cleaned with `strip` and `lower`; skip rows in which every value is `None`.'),
      'def to_dicts(rows):\n    return [dict(zip(rows[0], r)) for r in rows[1:] if any(r)]\n', { test: 'got = to_dicts([(" City ", "Qty"), ("Abha", 2), (None, None), ("Hail", 0), (0, 0)])\nassert got == [{"city": "Abha", "qty": 2}, {"city": "Hail", "qty": 0}, {"city": 0, "qty": 0}], str(got)' },
      [B('الصف `(0, 0)` ليس فارغاً. استعمل `is None`.', 'The row `(0, 0)` is not empty. Use `is None`.'), B('`if not all(v is None for v in r)`', '`if not all(v is None for v in r)`')],
      'def to_dicts(rows):\n    names = [str(n or "").strip().lower() for n in rows[0]]\n    return [dict(zip(names, r)) for r in rows[1:] if not all(v is None for v in r)]\n'),
    D(B('اكتب `header_at(rows, needed)`: مكان أول صف فيه كل الأسماء المطلوبة، بأي حالة حروف، أو `-1`.', 'Write `header_at(rows, needed)`: the place of the first row that has all of the needed names, in any case, or `-1`.'),
      'def header_at(rows, needed):\n    return 0\n', { test: 'rows = [("Report", None, None), (None, None, None), ("City", " AMOUNT ", 5), ("city", "amount", "x")]\nassert header_at(rows, {"city", "amount"}) == 2, str(header_at(rows, {"city", "amount"}))\nassert header_at(rows, {"price"}) == -1\nassert header_at([], {"a"}) == -1' },
      [B('حوّل كل قيمة إلى نص نظيف قبل المقارنة.', 'Turn each value into a clean text before comparing.'), B('`set(needed) <= names` تعني: كل المطلوب موجود.', '`set(needed) <= names` means that everything needed is there.')],
      'def header_at(rows, needed):\n    for i, row in enumerate(rows):\n        names = {str(v or "").strip().lower() for v in row}\n        if set(needed) <= names:\n            return i\n    return -1\n'),
    D(B('اكتب `fill_down(rows, col)`: تعيد صفوفاً جديدة، وفيها كل `None` في العمود رقم `col` أخذت آخر قيمة فوقها.', 'Write `fill_down(rows, col)`: it returns new rows in which each `None` in column number `col` has taken the last value above it.'),
      'def fill_down(rows, col):\n    return [tuple(r) for r in rows]\n', { test: 'rows = [("Riyadh", 1), (None, 2), (None, None), ("Abha", 4), (None, 5)]\ngot = fill_down(rows, 0)\nassert got == [("Riyadh", 1), ("Riyadh", 2), ("Riyadh", None), ("Abha", 4), ("Abha", 5)], str(got)\nassert fill_down([(None, 1)], 0) == [(None, 1)]' },
      [B('احتفظ بـ `last` خارج الحلقة.', 'Keep `last` outside the loop.'), B('`r = list(row)`، ثم غيّر الخانة، ثم `tuple(r)`.', '`r = list(row)`, change the place, then `tuple(r)`.')],
      'def fill_down(rows, col):\n    out, last = [], None\n    for row in rows:\n        r = list(row)\n        if r[col] is None:\n            r[col] = last\n        last = r[col]\n        out.append(tuple(r))\n    return out\n'),
    D(B('اكتب `type_report(rows)`: لكل عمود قاموس فيه عدد كل نوع. الصف الأول أسماء. الناتج: `{"qty": {"int": 2, "str": 1}}`.', 'Write `type_report(rows)`: for each column, a dictionary with the count of each type. The first row has the names. The result: `{"qty": {"int": 2, "str": 1}}`.'),
      'def type_report(rows):\n    return {}\n', { test: 'got = type_report([("qty", "note"), (1, None), (2, "x"), ("3 pcs", None)])\nassert {k: dict(v) for k, v in got.items()} == {"qty": {"int": 2, "str": 1}, "note": {"NoneType": 2, "str": 1}}, str(got)' },
      [B('`zip(*rows[1:])` تعطي الأعمدة بدلاً من الصفوف.', '`zip(*rows[1:])` gives columns in place of rows.'), B('`Counter(type(v).__name__ for v in column)`', '`Counter(type(v).__name__ for v in column)`')],
      'from collections import Counter\n\ndef type_report(rows):\n    return {name: Counter(type(v).__name__ for v in column)\n            for name, column in zip(rows[0], zip(*rows[1:]))}\n'),
    D(B('اكتب `split_total(rows)`: آخر الصفوف قد يكون `("Total", المجموع)`. أعد `(الصفوف دون المجموع، هل المجموع صحيح)`. إذا لم يوجد صف مجموع فالثانية `None`.', 'Write `split_total(rows)`: the last row may be `("Total", the sum)`. Return `(rows without the total, is the total right)`. If there is no total row, the second is `None`.'),
      'def split_total(rows):\n    return rows, None\n', { test: 'assert split_total([("Abha", 2), ("Hail", 3), (" TOTAL ", 5)]) == ([("Abha", 2), ("Hail", 3)], True)\nassert split_total([("Abha", 2), ("Total", 5)]) == ([("Abha", 2)], False)\nassert split_total([("Abha", 2)]) == ([("Abha", 2)], None)\nassert split_total([]) == ([], None)' },
      [B('افحص أن القائمة ليست فارغة قبل `rows[-1]`.', 'Check that the list is not empty before `rows[-1]`.'), B('`sum(r[1] for r in body) == rows[-1][1]`', '`sum(r[1] for r in body) == rows[-1][1]`')],
      'def split_total(rows):\n    if not rows or str(rows[-1][0] or "").strip().lower() != "total":\n        return rows, None\n    body = rows[:-1]\n    return body, sum(r[1] for r in body) == rows[-1][1]\n')
  ],
  code: [
    C(B('لمحة عن أي مصنف: ماذا فيه قبل أن تكتب كوداً؟', 'A look at any workbook: what is in it before you write code?'),
      `import sys
from openpyxl import load_workbook

def look(path, rows=3):
    wb = load_workbook(path, data_only=True)
    for ws in wb.worksheets:
        state = "" if ws.sheet_state == "visible" else f"  [{ws.sheet_state}]"
        merged = f"  merged: {len(ws.merged_cells.ranges)}" if ws.merged_cells.ranges else ""
        print(f"{ws.title}: {ws.max_row} rows x {ws.max_column} columns{state}{merged}")
        for row in ws.iter_rows(max_row=rows, values_only=True):
            print("   ", [str(v)[:20] for v in row if v is not None])

look(sys.argv[1] if len(sys.argv) > 1 else "shop.xlsx")

# prints
# Sales: 5 rows x 5 columns
#     ['Date', 'City', 'Qty', 'Price', 'Paid']
#     ['2026-11-03 00:00:00', 'Riyadh', '3', '12.5', 'True']
#     ['2026-11-04 00:00:00', 'Jeddah', '1', '640', 'False']
# Notes: 1 rows x 1 columns
#     ['Prices without VAT']
#     []
#     []`, {}),
    C(B('ملف كبير: صف بعد صف مع إغلاقه', 'A big file: row by row, closed at the end'),
      `from collections import defaultdict
from contextlib import closing
from openpyxl import Workbook, load_workbook

big = Workbook(write_only=True)                     # writes row by row too
ws = big.create_sheet("Data")
ws.append(["city", "amount"])
for i in range(20_000):
    ws.append([("Riyadh", "Jeddah", "Abha")[i % 3], i % 7])
big.save("big.xlsx")

totals = defaultdict(int)
with closing(load_workbook("big.xlsx", read_only=True)) as wb:
    for city, amount in wb["Data"].iter_rows(min_row=2, values_only=True):
        totals[city] += amount
print(dict(totals))

# prints
# {'Riyadh': 20001, 'Jeddah': 19997, 'Abha': 19999}`, {})
  ],
  words: [
    W('openpyxl', 'مكتبة تقرأ وتكتب ملفات xlsx دون برنامج Excel', 'a library that reads and writes xlsx files without the Excel program', 'from openpyxl import load_workbook'),
    W('workbook', 'ملف Excel كاملاً، وفيه الأوراق', 'a whole Excel file, with its sheets', 'wb = load_workbook("shop.xlsx")'),
    W('worksheet', 'ورقة واحدة داخل المصنف', 'one sheet inside the workbook', 'ws = wb["Sales"]'),
    W('cell', 'خانة واحدة لها عنوان وقيمة وتنسيق', 'one box with an address, a value and a format', 'ws["B2"].value'),
    W('iter_rows', 'تمر على الصفوف، وتعطي القيم مع `values_only`', 'goes over the rows; gives plain values with `values_only`', 'ws.iter_rows(min_row=2, values_only=True)'),
    W('data_only', 'خيار يعطي ناتج المعادلة المحفوظ بدلاً من نصها', 'an option that gives the saved result of a formula in place of its text', 'load_workbook(p, data_only=True)'),
    W('merged cells', 'خلايا ضُمت معاً، والقيمة في أولها فقط', 'cells joined together, with the value only in the first', 'ws.merged_cells.ranges'),
    W('fill down', 'وضع آخر قيمة ظهرت في الخانات الفارغة تحتها', 'putting the last value seen into the empty places below it', 'last = row["city"] or last')
  ],
  read: [
    R('openpyxl: Tutorial', 'https://openpyxl.readthedocs.io/en/stable/tutorial.html', 'اقرأ `Playing with data` و`Loading from a file`.', 'Read `Playing with data` and `Loading from a file`.'),
    R('openpyxl: Optimised Modes', 'https://openpyxl.readthedocs.io/en/stable/optimized.html', 'القراءة والكتابة صفاً بعد صف، ولماذا تغلق الملف.', 'Reading and writing row by row, and why you close the file.')
  ],
  challenge: B('اكتب `xlsx_to_csv.py ملف.xlsx`: يحول كل ورقة ظاهرة إلى ملف CSV باسمها بترميز `utf-8-sig`، والتواريخ بشكل ISO، ويتجاوز الصفوف الفارغة، ويطبع عدد الصفوف في كل ملف.',
    'Write `xlsx_to_csv.py file.xlsx`: it turns each visible sheet into a CSV file with its name, in `utf-8-sig`, with dates in ISO form, skips empty rows, and prints the number of rows in each file.'),
  quiz: [
    T(B('أي دالة في `openpyxl` تفتح ملفاً موجوداً؟', 'Which function of `openpyxl` opens an existing file?'), ['load_workbook', 'load_workbook()', 'openpyxl.load_workbook'], B('أما `Workbook()` فتصنع مصنفاً جديداً فارغاً.', '`Workbook()` makes a new, empty workbook instead.')),
    Q(B('`load_workbook(p, data_only=True)` أعطت `None` لخلية فيها معادلة. لماذا؟', '`load_workbook(p, data_only=True)` gave `None` for a cell with a formula. Why?'), [B('لم يفتح Excel الملف ويحسبه بعد', 'Excel has not opened and worked it out'), B('المعادلات لا تُقرأ في بايثون أبداً', 'Formulas are never read in Python'), B('المعادلة تحتاج إلى `read_only`', 'The formula needs `read_only`'), B('اسم الورقة غير صحيح في الكود', 'The sheet name in the code is wrong')], B('المكتبة لا تحسب. هي تعيد آخر ناتج حفظه Excel، ولا ناتج هنا.', 'The library works nothing out. It returns the last result Excel saved, and there is none.')),
    Q(B('`max_row` يساوي 1000 والجدول 40 صفاً. ما التفسير؟', '`max_row` is 1000 and the table has 40 rows. What explains it?'), [B('خلايا فارغة لها تنسيق', 'Empty cells that have a format'), B('المكتبة تقرأ ألف صف دائماً', 'The library always reads 1000 rows'), B('الملف تالف ويحتاج إلى إصلاح', 'The file is damaged'), B('الأوراق كلها محسوبة معاً', 'All of the sheets are counted')], B('لذلك تتجاوز الصفوف التي كل قيمها `None` بدلاً من الثقة بالعدد.', 'So you skip rows whose values are all `None`, and do not trust the number.')),
    Q(B('كتبت `date(2026, 11, 3)` في خلية وقرأتها. ماذا يعود؟', 'You wrote `date(2026, 11, 3)` in a cell and read it back. What comes?'), ['datetime(2026, 11, 3)', 'date(2026, 11, 3)', '"2026-11-03 00:00:00"', '46329'], B('المكتبة تعيد `datetime` دائماً لخلية التاريخ، فخذ منها `.date()`.', 'The library always gives a `datetime` for a date cell, so take `.date()` of it.')),
    Q(B('مدينة كُتبت في خلية مدمجة على ثلاثة صفوف. ماذا تقرأ؟', 'A city is written in a cell merged over three rows. What do you read?'), [B('القيمة ثم `None` مرتين', 'The value, then `None` twice'), B('القيمة ثلاث مرات', 'The value three times'), B('خطأ عند قراءة الورقة', 'An error when reading the sheet'), B('صفاً واحداً بدلاً من ثلاثة', 'One row in place of three')], B('الحل أن تملأ إلى الأسفل: خذ آخر قيمة رأيتها.', 'The cure is to fill down: take the last value that you saw.')),
    T(B('ما الخيار الذي يجعل `iter_rows` تعطي القيم مباشرة، لا كائنات الخلايا؟', 'Which option makes `iter_rows` give plain values, not cell objects?'), ['values_only', 'values_only=True'], B('ودونه تكتب `cell.value` لكل خانة، وتصل إلى التنسيق أيضاً.', 'Without it you write `cell.value` for each box, and can reach the format too.')),
    Q(B('ملف اسمه `data.xlsx` يرفع `BadZipFile`. ما الاحتمال الأول؟', 'A file named `data.xlsx` raises `BadZipFile`. What is the first possibility?'), [B('ملف CSV غُيّر اسمه', 'A CSV file that was renamed'), B('الملف مفتوح في Excel', 'The file is open in Excel'), B('فيه أكثر من ورقة', 'It has more than one sheet'), B('نسخة بايثون قديمة', 'The Python version is old')], B('الامتداد اسم فقط. افتح الملف في محرر نصوص وسترى.', 'The ending is only a name. Open the file in a text editor and you will see.')),
    Q(B('كيف تستفيد من صف `Total` في آخر الجدول؟', 'What use do you make of the `Total` row at the end of a table?'), [B('تقارنه بمجموعك، ولا تجمعه', 'Compare it with your sum, do not add it'), B('تجمعه مع باقي الصفوف كلها', 'Add it together with the other rows'), B('تأخذه وتترك قراءة الصفوف', 'Take it and leave the rows unread'), B('تحذفه من الملف الأصلي', 'Delete it from the original file')], B('إذا اختلف المجموعان ففي قراءتك صف ضائع أو قيمة لم تُفهم.', 'If the two differ, your reading lost a row or misread a value.')),
    O(B('رتّب ما تفعله مع ملف Excel تراه لأول مرة.', 'Put in order what you do with an Excel file you see for the first time.'), [B('خذ نسخة منه', 'Take a copy of it'), B('اطبع الأوراق وأول الصفوف', 'Print the sheets and the first rows'), B('حدد صف العناوين', 'Find the header row'), B('أحصِ الأنواع في كل عمود', 'Count the types in each column'), B('اكتب كود القراءة', 'Write the reading code')], B('الكود يأتي أخيراً، بعد أن عرفت شكل الملف كما هو.', 'The code comes last, once you know the real shape of the file.'))
  ]
};
