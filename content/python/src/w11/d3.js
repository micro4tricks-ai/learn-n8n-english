// Python week 11, day 3 — writing xlsx: append, styles, number formats, widths, freeze, filter, right-to-left, totals row, a chart, safe saving.
// Checked 2026-12-29 on Python 3.14 with openpyxl 3.1.5; the files were opened in Excel 16; "# prints" blocks come from real runs.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كتابة تقرير Excel منسق', 'Writing a formatted Excel report'),
  goal: B('تكتب تقريراً يقرؤه المدير دون أن يلمسه: عناوين واضحة، وأعمدة بعرض مناسب، ومبالغ مقروءة، وصف مجموع، واتجاه عربي.',
    'Write a report that a manager reads without touching it: clear headers, columns of the right width, readable amounts, a total row, and right-to-left when needed.'),
  learn: [
    L(B('كتابة الصفوف', 'Writing the rows'),
      B('`Workbook()` يصنع مصنفاً في الذاكرة وفيه ورقة واحدة هي `wb.active`. ولا يوجد ملف على القرص قبل `wb.save(path)`.\n\n- `ws.append([...])` تضيف صفاً في آخر الورقة.\n- `ws["E1"] = "Total"` أو `ws.cell(row=1, column=5, value="Total")` لخلية بعينها. والعدّ من 1، لا من 0.\n- `wb.create_sheet("Abha")` ورقة جديدة.\n\nو`append` تقبل القيم البسيطة: أعداداً، ونصوصاً، وتواريخ، و`Decimal`، و`None`. أما قائمة داخل خلية فترفع `ValueError`: حولها إلى نص بـ `", ".join(...)`.\n\nواسم الورقة له قواعد: لا يزيد على 31 حرفاً، ولا يحتوي على `\\ / * ? : [ ]`.',
        '`Workbook()` makes a workbook in memory with one sheet, `wb.active`. There is no file on the disk before `wb.save(path)`.\n\n- `ws.append([...])` adds a row at the end of the sheet.\n- `ws["E1"] = "Total"` or `ws.cell(row=1, column=5, value="Total")` for one cell. Counting starts from 1, not from 0.\n- `wb.create_sheet("Abha")` is a new sheet.\n\n`append` takes simple values: numbers, texts, dates, `Decimal` and `None`. A list inside a cell raises `ValueError`: turn it into a text with `", ".join(...)`.\n\nA sheet name has rules: no more than 31 characters, and none of `\\ / * ? : [ ]`.'),
      `from openpyxl import Workbook

sales = [
    {"city": "Riyadh", "orders": 42, "revenue": 128500.5, "tags": ["pens", "bags"]},
    {"city": "Jeddah", "orders": 18, "revenue": 40210, "tags": ["bags"]},
    {"city": "Abha", "orders": 7, "revenue": 9950, "tags": []},
]
wb = Workbook()
ws = wb.active
ws.title = "Report"
ws.append(["City", "Orders", "Revenue", "Share", "Items"])
total = sum(r["revenue"] for r in sales)
for r in sales:
    ws.append([r["city"], r["orders"], r["revenue"], r["revenue"] / total, ", ".join(r["tags"])])
wb.save("report.xlsx")
print(ws.dimensions, wb.sheetnames)

try:
    ws.append(["Hail", ["pens"]])
except ValueError as e:
    print("ValueError:", e)
try:
    wb.create_sheet("Riyadh/Jeddah")
except ValueError as e:
    print("ValueError:", e)

# prints
# A1:E4 ['Report']
# ValueError: Cannot convert ['pens'] to Excel
# ValueError: Invalid character / found in sheet title`),
    L(B('التنسيق: شكل الخلية وشكل العدد', 'Formats: the look of a cell and of a number'),
      B('التنسيق كائنات تضعها على الخلية:\n\n- `cell.font = Font(bold=True, color="FFFFFF")`\n- `cell.fill = PatternFill("solid", fgColor="1F6F54")`\n- `cell.alignment = Alignment(horizontal="center", wrap_text=True)`\n\nو**تنسيق العدد** أهمها، لأنه يغير ما يُعرض ولا يغير القيمة:\n\n| القيمة | `number_format` | يظهر |\n|---|---|---|\n| 128500.5 | `#,##0.00` | 128,500.50 |\n| 0.153 | `0.0%` | 15.3% |\n| 3 نوفمبر | `yyyy-mm-dd` | 2026-11-03 |\n\nفلا تكتب `f"{x:,.2f} SAR"` في خلية: أصبحت نصاً، و`SUM` في Excel تتجاهل النصوص بصمت. اكتب العدد، وضع العملة في التنسيق: `#,##0.00 "SAR"`.\n\nوالتنسيق لكل خلية وحدها، فاكتب دالة واحدة تنسق أي جدول.',
        'Formats are objects that you put on a cell:\n\n- `cell.font = Font(bold=True, color="FFFFFF")`\n- `cell.fill = PatternFill("solid", fgColor="1F6F54")`\n- `cell.alignment = Alignment(horizontal="center", wrap_text=True)`\n\nThe **number format** matters most, as it changes what is shown and not the value:\n\n| Value | `number_format` | Shows |\n|---|---|---|\n| 128500.5 | `#,##0.00` | 128,500.50 |\n| 0.153 | `0.0%` | 15.3% |\n| 3 November | `yyyy-mm-dd` | 2026-11-03 |\n\nSo do not write `f"{x:,.2f} SAR"` in a cell: it became a text, and `SUM` in Excel skips texts in silence. Write the number, and put the currency in the format: `#,##0.00 "SAR"`.\n\nA format is set cell by cell, so write one function that formats any table.'),
      `from openpyxl import load_workbook
from openpyxl.styles import Alignment, Font, PatternFill

HEAD_FONT = Font(bold=True, color="FFFFFF")
HEAD_FILL = PatternFill("solid", fgColor="1F6F54")

def style_header(ws):
    for cell in ws[1]:
        cell.font = HEAD_FONT
        cell.fill = HEAD_FILL
        cell.alignment = Alignment(horizontal="center", vertical="center")

def format_column(ws, letter, number_format):
    for cell in ws[letter][1:]:                 # from row 2 down
        cell.number_format = number_format

wb = load_workbook("report.xlsx")
ws = wb["Report"]
style_header(ws)
format_column(ws, "C", '#,##0.00 "SAR"')
format_column(ws, "D", "0.0%")
wb.save("report.xlsx")
print(ws["C2"].value, "|", ws["C2"].number_format, "|", ws["D2"].number_format)

# prints
# 128500.5 | #,##0.00 "SAR" | 0.0%`),
    L(B('ورقة مريحة للقراءة والطباعة', 'A sheet that is easy to read and print'),
      B('أربعة سطور تفرق بين ملف خام وتقرير:\n\n- `ws.freeze_panes = "A2"`: العناوين تبقى ظاهرة عند النزول. والمعنى: كل ما فوق `A2` وعلى يسارها ثابت.\n- `ws.auto_filter.ref = ws.dimensions`: أسهم التصفية فوق الأعمدة.\n- `ws.column_dimensions["A"].width = 18`: العرض بعدد الحروف تقريباً. ولا يوجد «عرض تلقائي» في المكتبة، فاحسبه من أطول قيمة، مع حد أعلى. وإذا ضاق العمود على عدد ظهر `####`.\n- `ws.sheet_view.rightToLeft = True`: العمود A على اليمين، للتقارير العربية.\n\nوللطباعة: `ws.print_title_rows = "1:1"` تكرر العناوين في كل صفحة، و`ws.page_setup.orientation = "landscape"` للعرض.',
        'Four lines separate a raw file from a report:\n\n- `ws.freeze_panes = "A2"`: the header stays in view when you scroll. It means that all above `A2` and to its left is fixed.\n- `ws.auto_filter.ref = ws.dimensions`: filter arrows above the columns.\n- `ws.column_dimensions["A"].width = 18`: the width in characters, more or less. The library has no “automatic width”, so work it out from the longest value, with a limit. A column too narrow for a number shows `####`.\n- `ws.sheet_view.rightToLeft = True`: column A is on the right, for Arabic reports.\n\nFor printing: `ws.print_title_rows = "1:1"` repeats the header on each page, and `ws.page_setup.orientation = "landscape"` turns the page.'),
      `from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

def fit_columns(ws, low=8, high=40):
    for i, column in enumerate(ws.iter_cols(values_only=True), start=1):
        longest = max(len(f"{v:,.2f}" if isinstance(v, float) else str(v or "")) for v in column)
        ws.column_dimensions[get_column_letter(i)].width = min(max(longest + 3, low), high)

wb = load_workbook("report.xlsx")
ws = wb["Report"]
fit_columns(ws)
ws.column_dimensions["C"].width += 4                 # room for the currency
ws.freeze_panes = "A2"
ws.auto_filter.ref = ws.dimensions
ws.print_title_rows = "1:1"
ws.page_setup.orientation = "landscape"
wb.save("report.xlsx")
print({k: d.width for k, d in ws.column_dimensions.items()})
print(ws.freeze_panes, ws.auto_filter.ref)

# prints
# {'A': 9.0, 'B': 9.0, 'C': 17.0, 'D': 8.0, 'E': 13.0}
# A2 A1:E4`),
    L(B('صف المجموع وحروف الأعمدة', 'The total row, and column letters'),
      B('صف المجموع في تقرير سيعدله الناس يكون **معادلة**، لا عدداً ثابتاً: إذا صحح المدير سطراً تغير المجموع.\n\n`=SUM(C2:C4)` تحتاج إلى حرف العمود وآخر صف. ولا تكتبهما بيدك:\n\n- `get_column_letter(3)` تعطي `C`، و`get_column_letter(28)` تعطي `AB`.\n- `ws.max_row` بعد آخر `append` هو آخر صف بيانات. **احفظه في متغير قبل** أن تضيف صف المجموع، وإلا دخل المجموع في نفسه.\n\nوبعد Z تأتي AA ثم AB. هذا عدّ بأساس 26 دون صفر، وستكتبه بنفسك في التدريب.\n\nوالمعادلة لا تُحسب إلا عندما يفتح Excel الملف. فإذا احتاج برنامجك إلى المجموع، فاحسبه في بايثون أيضاً.',
        'In a report that people will edit, the total row is a **formula** and not a fixed number: if the manager corrects a line, the total changes.\n\n`=SUM(C2:C4)` needs the letter of the column and the last row. Do not write them by hand:\n\n- `get_column_letter(3)` gives `C`, and `get_column_letter(28)` gives `AB`.\n- `ws.max_row` after the last `append` is the last data row. **Keep it in a variable before** you add the total row, or the total would include itself.\n\nAfter Z come AA and AB. This is counting in base 26 with no zero, and you will write it yourself in the drills.\n\nA formula is worked out only when Excel opens the file. If your program needs the total, work it out in Python too.'),
      `from openpyxl import load_workbook
from openpyxl.styles import Border, Font, Side
from openpyxl.utils import get_column_letter

def add_total_row(ws, columns, label="Total"):
    last = ws.max_row                                # before the new row
    ws.cell(row=last + 1, column=1, value=label)
    for col in columns:
        letter = get_column_letter(col)
        cell = ws.cell(row=last + 1, column=col, value=f"=SUM({letter}2:{letter}{last})")
        cell.number_format = ws.cell(row=last, column=col).number_format
    for cell in ws[last + 1]:
        cell.font = Font(bold=True)
        cell.border = Border(top=Side(style="thin"))

wb = load_workbook("report.xlsx")
ws = wb["Report"]
add_total_row(ws, [2, 3, 4])
wb.save("report_total.xlsx")
print([c.value for c in ws[ws.max_row]])
print(get_column_letter(26), get_column_letter(27), get_column_letter(28), get_column_letter(703))

# prints
# ['Total', '=SUM(B2:B4)', '=SUM(C2:C4)', '=SUM(D2:D4)', None]
# Z AA AB AAA`),
    L(B('لا تفسد ملف أحد', 'Do not spoil anybody’s file'),
      B('- **اكتب ملفاً جديداً**، وفي اسمه التاريخ. ملف المصدر للقراءة فقط.\n- **إذا كان الملف مفتوحاً في Excel** على Windows، رفعت `save` الخطأ `PermissionError`. قل للمستخدم ماذا يفعل، أو احفظ باسم آخر.\n- **إذا كان عليك أن تعدل ملفاً موجوداً** فخذ نسخة أولاً. المكتبة لا تقرأ كل ما في ملف Excel: الأشكال المرسومة مثلاً تضيع عند الحفظ. ووحدات الماكرو في `xlsm` تضيع إلا مع `keep_vba=True`.\n- **احفظ في ملف مؤقت ثم `os.replace`** كما تعلمت في الأسبوع التاسع، فلا يرى أحد ملفاً نصف مكتوب.\n- **نص من مستخدم يبدأ بـ `=`** تكتبه المكتبة معادلة. اجعله نصاً: `cell.data_type = "s"`. وهذا أنظف من علامة `\'` التي استعملتها مع CSV.',
        '- **Write a new file**, with the date in its name. The source file is only for reading.\n- **If the file is open in Excel** on Windows, `save` raises `PermissionError`. Tell the user what to do, or save under another name.\n- **If you must change an existing file**, take a copy first. The library does not read everything in an Excel file: drawn shapes, for one, are lost on saving. Macros in an `xlsm` are lost unless you pass `keep_vba=True`.\n- **Save to a temporary file and then `os.replace`**, as you learned in week 9, so that nobody sees a half-written file.\n- **A text from a user that starts with `=`** is written as a formula. Make it a text: `cell.data_type = "s"`. This is cleaner than the `\'` that you used with CSV.'),
      `import os
from pathlib import Path
from openpyxl import Workbook, load_workbook

def save_book(wb, path):
    """All or nothing; returns the name that was really used."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name("~tmp_" + path.name)
    wb.save(tmp)
    for n in range(1, 10):
        target = path if n == 1 else path.with_stem(f"{path.stem} ({n})")
        try:
            os.replace(tmp, target)
            return target
        except PermissionError:                      # open in Excel: try the next name
            continue
    raise PermissionError(f"close {path.name} in Excel and run again")

wb = Workbook()
ws = wb.active
ws.append(["Customer"])
ws.append(["=1+1"])
ws["A2"].data_type = "s"                             # a name, not a formula
print(save_book(wb, "out/customers_2026-11.xlsx").as_posix())
cell = load_workbook("out/customers_2026-11.xlsx").active["A2"]
print(cell.value, cell.data_type)
print([p.name for p in Path("out").iterdir()])

# prints
# out/customers_2026-11.xlsx
# =1+1 s
# ['customers_2026-11.xlsx']`)
  ],
  practice: [
    P('شغّل الأمثلة الأربعة الأولى، وافتح `report_total.xlsx`.', 'Run the first four examples and open `report_total.xlsx`.', 'المجموع 178,660.50 SAR، والنسبة 100.0%، والعناوين ثابتة.', 'The total is 178,660.50 SAR, the share is 100.0%, and the header stays in place.'),
    P('غيّر إيراد `Abha` في Excel.', 'Change the revenue of `Abha` in Excel.', 'يتغير المجموع، ولا تتغير النسبة: كتبتها عدداً لا معادلة. غداً تصلحها.', 'The total changes and the share does not: you wrote it as a number and not a formula. Tomorrow you mend that.'),
    P('اكتب المبالغ نصوصاً بـ `f"{x:,.2f}"`، وانظر إلى صف المجموع.', 'Write the amounts as texts with `f"{x:,.2f}"` and look at the total row.', 'صفر. `SUM` لا تجمع النصوص، ولا تظهر رسالة.', 'Zero. `SUM` does not add texts, and no message shows.'),
    P('اترك الملف مفتوحاً في Excel على Windows، وشغّل برنامج الحفظ مرة ثانية.', 'Leave the file open in Excel on Windows and run the saving program again.', '`wb.save` وحدها ترفع `PermissionError`. و`save_book` تكتب ملفاً باسم فيه `(2)`.', '`wb.save` alone raises `PermissionError`. `save_book` writes a file with `(2)` in its name.'),
    P('اصنع التقرير نفسه بالعربية: عناوين عربية و`rightToLeft`.', 'Make the same report in Arabic: Arabic headers and `rightToLeft`.', 'العمود A على اليمين، وتجميد العناوين يعمل كما كان.', 'Column A is on the right, and the frozen header works as before.'),
    P('اعرض «معاينة الطباعة» لجدول من 200 صف.', 'Open the print preview of a table of 200 rows.', 'العناوين تتكرر في كل صفحة بسبب `print_title_rows`.', 'The header repeats on each page, thanks to `print_title_rows`.')
  ],
  drills: [
    D(B('اكتب `letters(n)`: رقم العمود إلى حروفه، دون مكتبة. `1` هو `A`، و`26` هو `Z`، و`27` هو `AA`.', 'Write `letters(n)`: a column number to its letters, with no library. `1` is `A`, `26` is `Z` and `27` is `AA`.'),
      'def letters(n):\n    return chr(64 + n)\n', { test: 'for n, want in [(1, "A"), (26, "Z"), (27, "AA"), (28, "AB"), (52, "AZ"), (53, "BA"), (702, "ZZ"), (703, "AAA")]:\n    assert letters(n) == want, f"{n} -> {letters(n)}"' },
      [B('لا يوجد صفر هنا، لذلك اطرح 1 قبل القسمة.', 'There is no zero here, so take 1 away before dividing.'), B('`n, r = divmod(n - 1, 26)`، ثم ضع `chr(65 + r)` في أول النص.', '`n, r = divmod(n - 1, 26)`, then put `chr(65 + r)` at the front of the text.')],
      'def letters(n):\n    out = ""\n    while n:\n        n, r = divmod(n - 1, 26)\n        out = chr(65 + r) + out\n    return out\n'),
    D(B('اكتب `widths(rows, high)`: عرض كل عمود هو طول أطول قيمة فيه زائد 2، ولا يزيد على `high`. `None` طولها صفر.', 'Write `widths(rows, high)`: the width of each column is the length of its longest value plus 2, and no more than `high`. `None` has length zero.'),
      'def widths(rows, high):\n    return [len(str(v)) for v in rows[0]]\n', { test: 'got = widths([("City", "Note"), ("Riyadh", None), ("Abha", "x" * 90), (0, 5)], 40)\nassert got == [8, 40], str(got)\nassert widths([(None,), (None,)], 40) == [2]' },
      [B('`zip(*rows)` تعطي الأعمدة.', '`zip(*rows)` gives the columns.'), B('الصفر قيمة: `"" if v is None else str(v)`.', 'Zero is a value: `"" if v is None else str(v)`.')],
      'def widths(rows, high):\n    return [min(max(len("" if v is None else str(v)) for v in column) + 2, high) for column in zip(*rows)]\n'),
    D(B('اكتب `sheet_name(text, used)`: ضع `-` مكان كل واحد من `\\ / * ? : [ ]`، وخذ 31 حرفاً، و`Sheet` إذا بقي فارغاً. وإذا كان الاسم في `used` (بأي حالة حروف) فأضف ` (2)` ثم ` (3)`، والطول لا يزيد على 31. وأضف الاسم الناتج إلى `used`.', 'Write `sheet_name(text, used)`: put `-` in place of each of `\\ / * ? : [ ]`, take 31 characters, and use `Sheet` if nothing is left. If the name is in `used` (in any case), add ` (2)`, then ` (3)`, with a length no more than 31. Add the resulting name to `used`.'),
      'import re\n\ndef sheet_name(text, used):\n    used.append(text)\n    return text\n', { test: 'used = []\nassert sheet_name("Riyadh/North", used) == "Riyadh-North", str(used)\nassert sheet_name("riyadh/north", used) == "riyadh-north (2)", str(used)\nassert sheet_name("  ", used) == "Sheet"\nlong = [sheet_name("B" * 50, used) for _ in range(3)]\nassert [len(n) for n in long] == [31, 31, 31] and long[2].endswith(" (3)"), str(long)' },
      [B('اقطع الاسم بحسب طول اللاحقة: `base[:31 - len(tail)] + tail`.', 'Cut the name by the length of the ending: `base[:31 - len(tail)] + tail`.'), B('قارن بـ `name.lower() in [u.lower() for u in used]`.', 'Compare with `name.lower() in [u.lower() for u in used]`.')],
      'import re\n\ndef sheet_name(text, used):\n    base = re.sub(r"[\\\\/*?:\\[\\]]", "-", text).strip()[:31] or "Sheet"\n    name, n = base, 1\n    while name.lower() in [u.lower() for u in used]:\n        n += 1\n        tail = f" ({n})"\n        name = base[:31 - len(tail)] + tail\n    used.append(name)\n    return name\n'),
    D(B('اكتب `total_row(rows, numeric)`: الصف الأول عناوين، والبيانات تبدأ من صف Excel رقم 2. أعد صف المجموع: `Total` في الأول، ومعادلة `=SUM(...)` في كل عمود رقمه في `numeric` (من 1)، و`None` في الباقي. الأعمدة حتى `Z`.', 'Write `total_row(rows, numeric)`: the first row is the header, and data starts at Excel row 2. Return the total row: `Total` first, a `=SUM(...)` formula in each column whose number is in `numeric` (from 1), and `None` in the others. Columns go up to `Z`.'),
      'def total_row(rows, numeric):\n    return ["Total"]\n', { test: 'rows = [["City", "Tel", "Qty", "Sum"], ["Abha", "05", 2, 10], ["Hail", "05", 1, 7]]\ngot = total_row(rows, {3, 4})\nassert got == ["Total", None, "=SUM(C2:C3)", "=SUM(D2:D3)"], str(got)' },
      [B('آخر صف في Excel هو `len(rows)`، لأن العنوان هو الصف 1.', 'The last row in Excel is `len(rows)`, as the header is row 1.'), B('`chr(64 + i)` تعطي الحرف حتى 26.', '`chr(64 + i)` gives the letter up to 26.')],
      'def total_row(rows, numeric):\n    out = ["Total"]\n    for i in range(2, len(rows[0]) + 1):\n        c = chr(64 + i)\n        out.append(f"=SUM({c}2:{c}{len(rows)})" if i in numeric else None)\n    return out\n'),
    D(B('اكتب `cell_value(v)`: ما يصلح لخلية. القائمة وtuple والمجموعة نص مفصول بـ `, ` والمجموعة مرتبة، والقاموس نص `k=v` مفصول بـ `; `، والباقي كما هو.', 'Write `cell_value(v)`: what suits a cell. A list, tuple or set becomes a text joined with `, ` (a set is sorted), a dictionary becomes `k=v` texts joined with `; `, and anything else stays as it is.'),
      'def cell_value(v):\n    return str(v)\n', { test: 'assert cell_value(["a", 2]) == "a, 2"\nassert cell_value({"b", "a"}) == "a, b"\nassert cell_value({"x": 1, "y": None}) == "x=1; y=None"\nassert cell_value(5) == 5 and cell_value(None) is None and cell_value("t") == "t"\nassert cell_value([]) == ""' },
      [B('`isinstance(v, (list, tuple))` تفحص نوعين معاً.', '`isinstance(v, (list, tuple))` checks two types together.'), B('`", ".join(map(str, v))` تحول العناصر إلى نصوص أولاً.', '`", ".join(map(str, v))` turns the items into texts first.')],
      'def cell_value(v):\n    if isinstance(v, set):\n        v = sorted(v)\n    if isinstance(v, (list, tuple)):\n        return ", ".join(map(str, v))\n    if isinstance(v, dict):\n        return "; ".join(f"{k}={x}" for k, x in v.items())\n    return v\n')
  ],
  code: [
    C(B('دالة واحدة: من قائمة قواميس إلى ورقة جاهزة', 'One function: from a list of dictionaries to a finished sheet'),
      `from datetime import date
from decimal import Decimal
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

def write_table(ws, rows, formats=None, rtl=False):
    """rows: dictionaries with the same keys; formats: {"revenue": "#,##0.00"}."""
    formats = formats or {}
    names = list(rows[0])
    ws.append([n.replace("_", " ").capitalize() for n in names])
    for r in rows:
        ws.append([r[n] for n in names])
        for cell in ws[ws.max_row]:
            if cell.data_type == "f":                       # a text that starts with "="
                cell.data_type = "s"
    for i, name in enumerate(names, start=1):
        letter = get_column_letter(i)
        head = ws.cell(row=1, column=i)
        head.font = Font(bold=True, color="FFFFFF")
        head.fill = PatternFill("solid", fgColor="1F6F54")
        head.alignment = Alignment(horizontal="center")
        longest = max(len(str(c.value or "")) for c in ws[letter])
        ws.column_dimensions[letter].width = min(max(longest + 4, 10), 40)
        kind = "yyyy-mm-dd" if isinstance(rows[0][name], date) else formats.get(name)
        for cell in ws[letter][1:]:
            if kind:
                cell.number_format = kind
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    ws.sheet_view.rightToLeft = rtl

wb = Workbook()
write_table(wb.active, [
    {"day": date(2026, 11, 3), "customer": "Sara", "net_amount": Decimal("1250.50")},
    {"day": date(2026, 11, 4), "customer": "=2+2", "net_amount": Decimal("90")},
], formats={"net_amount": '#,##0.00 "SAR"'})
wb.save("table.xlsx")
for row in wb.active.iter_rows():
    print([(c.value, c.number_format) for c in row if c.row > 1])

# prints
# []
# [(datetime.date(2026, 11, 3), 'yyyy-mm-dd'), ('Sara', 'General'), (Decimal('1250.50'), '#,##0.00 "SAR"')]
# [(datetime.date(2026, 11, 4), 'yyyy-mm-dd'), ('=2+2', 'General'), (Decimal('90'), '#,##0.00 "SAR"')]`, {}),
    C(B('رسم بياني داخل الورقة', 'A chart inside the sheet'),
      `from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference

wb = Workbook()
ws = wb.active
for row in [["City", "Revenue"], ["Riyadh", 128500], ["Jeddah", 40210], ["Abha", 9950]]:
    ws.append(row)

chart = BarChart()
chart.type = "bar"                                          # lying bars: long names stay readable
chart.title = "Revenue by city (SAR)"
chart.legend = None                                         # one series needs no legend
chart.add_data(Reference(ws, min_col=2, min_row=1, max_row=4), titles_from_data=True)
chart.set_categories(Reference(ws, min_col=1, min_row=2, max_row=4))
ws.add_chart(chart, "D2")
wb.save("chart.xlsx")
print("charts:", len(ws._charts))

# prints
# charts: 1`, {})
  ],
  words: [
    W('number format', 'كيف يظهر العدد، والقيمة لا تتغير', 'how a number is shown, with the value unchanged', '#,##0.00'),
    W('PatternFill', 'لون خلفية الخلية', 'the background colour of a cell', 'PatternFill("solid", fgColor="1F6F54")'),
    W('freeze panes', 'تثبيت صفوف أو أعمدة عند التمرير', 'keeping rows or columns in place while scrolling', 'ws.freeze_panes = "A2"'),
    W('auto filter', 'أسهم فوق الأعمدة لإظهار بعض الصفوف', 'arrows above the columns for showing some of the rows', 'ws.auto_filter.ref = ws.dimensions'),
    W('column_dimensions', 'خصائص الأعمدة، ومنها العرض', 'the settings of the columns, the width among them', 'ws.column_dimensions["A"].width = 18'),
    W('column letter', 'اسم العمود في Excel بعد تحويله من رقم', 'the name of a column in Excel, made from its number', 'get_column_letter(28)'),
    W('total row', 'آخر صف، وفيه مجموع كل عمود', 'the last row, with the sum of each column', '=SUM(C2:C4)'),
    W('macro', 'برنامج صغير محفوظ داخل ملف `xlsm`', 'a small program saved inside an `xlsm` file', 'load_workbook(p, keep_vba=True)')
  ],
  read: [
    R('openpyxl: Working with styles', 'https://openpyxl.readthedocs.io/en/stable/styles.html', 'كل خيارات الخط واللون والحدود، مع أمثلة.', 'Every option of font, colour and border, with examples.'),
    R('openpyxl: Bar and Column Charts', 'https://openpyxl.readthedocs.io/en/stable/charts/bar.html', 'أنواع الأعمدة وصور لكل نوع.', 'The kinds of bar charts, with a picture of each.')
  ],
  challenge: B('اكتب `price_list.py`: يقرأ CSV فيه المنتجات والأصناف، ويخرج مصنفاً فيه ورقة لكل صنف، وأول ورقة فهرس فيه اسم كل ورقة وعدد منتجاتها، مع رابط ينقلك إليها (`cell.hyperlink = "#\'Pens\'!A1"`).',
    'Write `price_list.py`: it reads a CSV of products and categories and gives a workbook with a sheet for each category. The first sheet is an index with the name of each sheet, its number of products, and a link that takes you there (`cell.hyperlink = "#\'Pens\'!A1"`).'),
  quiz: [
    Q(B('كتبت المبلغ `f"{x:,.2f} SAR"` في الخلية، وصف `SUM` أعطى صفراً. لماذا؟', 'You wrote the amount as `f"{x:,.2f} SAR"` in the cell, and the `SUM` row gave zero. Why?'), [B('الخلية نص، و`SUM` تتجاهله', 'The cell is a text, and `SUM` skips it'), B('`SUM` لا تعمل مع الريال السعودي', '`SUM` does not work with that currency'), B('العمود ضيق على العدد', 'The column is too narrow for the number'), B('الفاصلة تقسم العدد إلى عددين', 'The comma splits it into two numbers')], B('اكتب العدد كما هو، وضع الفواصل والعملة في `number_format`.', 'Write the plain number, and put the commas and currency in `number_format`.')),
    T(B('اكتب تنسيق العدد الذي يعرض `0.153` هكذا: `15.3%`.', 'Write the number format that shows `0.153` as `15.3%`.'), ['0.0%', '"0.0%"'], B('علامة النسبة تضرب في مئة عند العرض، والقيمة تبقى 0.153.', 'The percent sign multiplies by a hundred when showing; the value stays 0.153.')),
    Q(B('ماذا تفعل `ws.freeze_panes = "B2"`؟', 'What does `ws.freeze_panes = "B2"` do?'), [B('تثبت الصف 1 والعمود A', 'Fixes row 1 and column A'), B('تثبت الخلية B2 وحدها', 'Fixes the cell B2 alone'), B('تمنع تعديل الصف الثاني', 'Stops changes to row 2'), B('تثبت العمود B والصف 2', 'Fixes column B and row 2')], B('كل ما فوق الخلية وما على يسارها يبقى ظاهراً عند التمرير.', 'Everything above the cell and to its left stays in view while scrolling.')),
    Q(B('العمود يعرض `########`. ما المشكلة؟', 'A column shows `########`. What is the matter?'), [B('العرض لا يكفي العدد', 'It is too narrow for the number'), B('في الخلية معادلة خاطئة', 'The cell has a wrong formula'), B('القيمة أكبر من حد Excel', 'The value is above the limit of Excel'), B('الملف محمي بكلمة مرور', 'The file has a password')], B('زد `width`. القيمة سليمة، والعرض وحده هو السبب.', 'Raise `width`. The value is fine, and only the width is the cause.')),
    T(B('ما ناتج `get_column_letter(27)`؟', 'What does `get_column_letter(27)` give?'), ['AA', '"AA"'], B('بعد Z يبدأ حرفان: AA ثم AB، كما يعدّ Excel أعمدته.', 'After Z come two letters: AA and then AB, as Excel counts its columns.')),
    Q(B('لماذا تحفظ `ws.max_row` في متغير قبل إضافة صف المجموع؟', 'Why do you keep `ws.max_row` in a variable before adding the total row?'), [B('لأنه يزيد، فيدخل المجموع في نفسه', 'It grows, and the total would include itself'), B('لأنه يصبح صفراً بعد أول `append` جديدة', 'It becomes zero after the first new `append`'), B('لأن قراءته مرتين ترفع خطأً', 'Reading it twice raises an error'), B('لأن Excel يعدّ الصفوف من الصفر', 'Excel counts its rows from zero')], B('معادلة تجمع خليتها نفسها تظهر في Excel تحذير مرجع دائري.', 'A formula that adds its own cell gives a circular reference warning in Excel.')),
    Q(B('`wb.save(...)` رفعت `PermissionError` على Windows. ما أول ما تفحصه؟', '`wb.save(...)` raised `PermissionError` on Windows. What do you check first?'), [B('هل الملف مفتوح في Excel؟', 'Is the file open in Excel?'), B('هل بايثون من آخر إصدار؟', 'Is Python the latest version?'), B('هل في الورقة أكثر من ألف صف؟', 'Has the sheet over a thousand rows?'), B('هل الاسم مكتوب بالإنجليزية؟', 'Is the name in English?')], B('Excel يقفل الملف المفتوح. أغلقه، أو احفظ باسم آخر.', 'Excel locks a file that is open. Close it, or save under another name.')),
    Q(B('عليك أن تضيف ورقة إلى ملف المدير. ما أسلم طريقة؟', 'You have to add a sheet to the manager’s file. What is the safest way?'), [B('تعدل نسخة، وتترك الأصل', 'Change a copy, and leave the original'), B('تحفظ فوق الأصل مباشرة', 'Save straight over the original file'), B('تحذف الأصل ثم تكتب الجديد', 'Delete the original, then write the new'), B('تكتب فوقه وهو مفتوح عنده', 'Write over it while they have it open')], B('المكتبة لا تقرأ كل ما في الملف، وما لم تقرأه يضيع عند الحفظ.', 'The library does not read all that is in a file, and what it did not read is lost on saving.')),
    O(B('رتّب كتابة تقرير من البداية.', 'Put in order the writing of a report from the start.'), [B('اكتب العناوين', 'Write the header'), B('أضف صفوف البيانات', 'Add the data rows'), B('أضف صف المجموع', 'Add the total row'), B('نسق الأعداد واضبط العرض', 'Format the numbers and set the widths'), B('احفظ باسم فيه التاريخ', 'Save under a name with the date')], B('التنسيق بعد البيانات، لأن العرض يُحسب من أطول قيمة.', 'Formatting comes after the data, as the width is worked out from the longest value.'))
  ]
};
