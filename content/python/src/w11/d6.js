// Python week 11, day 6 — review, project (the monthly sales report from CSV and Excel files), test bank.
// Checked 2026-12-29 on Python 3.14 with openpyxl 3.1.5; the solution was run on the data, and its workbook opened and worked out by Excel 16.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تجمع ملفات الفروع في تقرير Excel شهري واحد، وفيه المشاكل بأسمائها ومجموع يثبت أن شيئاً لم يضع، ثم تختبر نفسك.', 'Gather the files of the branches into one monthly Excel report, with the problems named and a total that proves nothing was lost, and then test yourself.'),
  review: [
    B('CSV بالوحدة `csv`، ومعها `newline=""`، و`utf-8-sig` إذا كان Excel سيفتح الملف. وكل قيمة فيه نص.', 'CSV with the `csv` module, with `newline=""`, and `utf-8-sig` if Excel will open the file. Every value in it is a text.'),
    B('في openpyxl: `iter_rows(values_only=True)` تعطي tuples، والعناوين قد تأتي بعد عدة صفوف، و`max_row` لا يدل على عدد البيانات.', 'In openpyxl, `iter_rows(values_only=True)` gives tuples, the header may come after several rows, and `max_row` does not tell you how much data there is.'),
    B('المعادلة ليس لها ناتج حتى يفتح Excel الملف ويحفظه. احسب في بايثون ما يحتاج إليه برنامجك.', 'A formula has no result until Excel opens the file and saves it. Work out in Python what your program needs.'),
    B('اكتب العدد عدداً والتاريخ تاريخاً، ودع `number_format` يعتني بالشكل.', 'Write a number as a number and a date as a date, and let `number_format` take care of the look.'),
    B('`to_number` و`to_date` ترفعان خطأً لما لا تفهمانه، والخطأ يذهب إلى ورقة المشاكل مع رقم الصف.', '`to_number` and `to_date` raise an error for what they do not understand, and the error goes to the problems sheet with its row number.'),
    B('ما قُرئ = ما كُتب + المرفوض + المكرر. إذا لم يتساويا فلا تقرير.', 'What was read = what was written + the refused + the repeated. If they are not equal, there is no report.')
  ],
  project: B('**تقرير المبيعات الشهري** (`sales_report.py`). كل فرع يرسل ملفه بشكله: CSV بفاصلة، أو بفاصلة منقوطة، أو Excel فوق جدوله عنوان. اصنع منها تقريراً واحداً.\n\nالأمر: `python sales_report.py input 2026-11`. واسم الفرع من اسم الملف.\n\nالمطلوب:\n\n1. اقرأ كل ملف `csv` و`xlsx` في المجلد بترتيب ثابت، وتجاوز ملفات القفل. وابحث عن صف العناوين: `order` و`date` و`product` و`qty` و`price`، بأي حالة حروف وأي ترتيب.\n2. `to_number` تقبل `"1,200"` و`"SAR 640"`، و`to_date` تقبل تاريخ Excel وعدد الأيام و`YYYY-MM-DD` و`D/M/YYYY`.\n3. رقم الطلب المكرر في الفرع نفسه يُحسب مرة. وما كان من شهر آخر لا يدخل، لكنه يُعدّ.\n4. مجموع ضبط: إذا ضاع صف يتوقف البرنامج دون تقرير.\n5. الناتج `output/sales_2026-11.xlsx` وفيه أربع أوراق: `Summary` بالنسبة وصف مجموع بالمعادلات، و`Products`، و`Daily`، و`Problems` بالملف ورقم الصف والسبب. وكلها منسقة.\n6. نص من ملف يبدأ بـ `=` يبقى نصاً.\n7. ملخص على الشاشة، ورقم الخروج 1 إذا وُجدت مشكلة. و`--test` يفحص الدوال.',
    '**The monthly sales report** (`sales_report.py`). Each branch sends its file in its own form: a CSV with commas, one with semicolons, or an Excel file with a title above the table. Make one report of them.\n\nThe command: `python sales_report.py input 2026-11`. The name of the branch is the name of the file.\n\nWhat is needed:\n\n1. Read each `csv` and `xlsx` in the folder in a fixed order, and skip lock files. Look for the header row: `order`, `date`, `product`, `qty` and `price`, in any case and any order.\n2. `to_number` accepts `"1,200"` and `"SAR 640"`; `to_date` accepts an Excel date, a number of days, `YYYY-MM-DD` and `D/M/YYYY`.\n3. An order number repeated in the same branch counts once. What belongs to another month stays out, but is counted.\n4. A control total: if a row is lost, the program stops with no report.\n5. The output is `output/sales_2026-11.xlsx` with four sheets: `Summary` with the share and a total row made of formulas, `Products`, `Daily`, and `Problems` with the file, the row number and the reason. All are formatted.\n6. A text from a file that starts with `=` stays a text.\n7. A summary on the screen, and exit code 1 if there was a problem. `--test` checks the functions.'),
  data: `# ----- input/riyadh.csv -----
Order,Date,Product,Qty,Price
1,2026-11-02,Pen,10,12.50
2,03/11/2026,Bag,2,"1,200"
3,2026-11-09,Notebook,5 pcs,15
4,2026-11-15,Bag,1,SAR 640
4,2026-11-15,Bag,1,SAR 640
5,2026-10-31,Pen,4,12.50

# ----- input/abha.csv -----
order;date;product;qty;price
1;2026-11-05;pen;20;12.50
2;soon;Bag;1;640
3;2026-11-20;Notebook;8;15

# ----- input/hail.csv -----
order,date,product,price
1,2026-11-07,Pen,12.50

# ----- make_xlsx.py -----
"""Makes input/jeddah.xlsx, so that the report has a real Excel file to read."""
from datetime import datetime
from openpyxl import Workbook

wb = Workbook()
ws = wb.active
for row in [["Jeddah branch"], [], ["Order", "Date", "Product", "Qty", "Price"],
            [1, datetime(2026, 11, 4), "Bag", 3, 640], [2, 46342, "Pen", 40, 12.5],
            [3, datetime(2026, 11, 18), "=1+1", 1, 9.99], ["Total", None, None, 44, None]]:
    ws.append(row)
ws["C6"].data_type = "s"
wb.save("input/jeddah.xlsx")
print("input/jeddah.xlsx is ready")

# commands
python make_xlsx.py
python sales_report.py input 2026-11
python sales_report.py --test

# expected answers
input/jeddah.xlsx is ready
read 12 = kept 8 + refused 2 + repeated 1 + other month 1
  Riyadh     3 orders     3,165.00 SAR
  Jeddah     3 orders     2,429.99 SAR
  Abha       2 orders       370.00 SAR
  Total      8 orders     5,964.99 SAR
problem: abha.csv row 3: not a date: 'soon'
problem: hail.csv: no header row with date, order, price, product, qty
problem: riyadh.csv row 4: not a number: '5 pcs'
problem: riyadh.csv row 6: order 4 is repeated
written: output/sales_2026-11.xlsx
all tests passed`,
  doneIf: [
    B('الملخص يطابق المتوقع، ورقم الخروج 1.', 'The summary matches the expected one, and the exit code is 1.'),
    B('في Excel: مجموع `Summary` هو 5,964.99 والنسبة 100.0%، ومجموع `Products` و`Daily` هو نفسه.', 'In Excel, the total of `Summary` is 5,964.99 with a share of 100.0%, and the totals of `Products` and `Daily` are the same.'),
    B('تعديل رقم في Excel يغير المجموع والنسب.', 'Changing a number in Excel changes the total and the shares.'),
    B('المنتج `=1+1` يظهر نصاً، ولا يظهر 2.', 'The product `=1+1` shows as a text, and not as 2.'),
    B('ورقة `Problems` فيها أربعة صفوف، وتستطيع بها أن تفتح الملف والصف وتصلحه.', 'The `Problems` sheet has four rows, with which you can open the file at the row and mend it.'),
    B('تشغيله وملف التقرير مفتوح في Excel يعطي رسالة واضحة، لا traceback.', 'Running it while the report is open in Excel gives a clear message, not a traceback.')
  ],
  solution: B('1. `read_table` تخفي الفرق بين CSV وExcel: الاثنان قائمة من القوائم. وكل ما بعدها لا يعرف نوع الملف.\n2. `rows_of` تبحث عن صف العناوين بمقارنة مجموعتين، فلا يهم الترتيب ولا العنوان الذي فوق الجدول.\n3. رقم الصف يُحسب من `enumerate(..., start=at + 2)`: العدّ في Excel من 1، والبيانات تبدأ بعد العناوين.\n4. الأخطاء كلها `ValueError`، فيكفي `except` واحد لكل صف، والرسالة جاهزة للورقة.\n5. `count` يعدّ كل مصير ممكن للصف. وجمعها يجب أن يساوي ما قُرئ.\n6. النسبة معادلة بمرجع ثابت إلى صف المجموع، ومكانه معروف قبل الكتابة: عدد الفروع زائد 2.\n7. `write_sheet` تعرف أي الأعمدة فيها معادلات كتبناها نحن. وكل نص آخر يبدأ بـ `=` يصبح نصاً، حتى لو كان `=CMD()`.\n8. الحفظ في ملف مؤقت ثم `os.replace`. وإذا كان التقرير مفتوحاً تظهر رسالة، ويُحذف المؤقت.',
    '1. `read_table` hides the difference between CSV and Excel: both are a list of lists. Everything after it does not know the kind of the file.\n2. `rows_of` looks for the header row by comparing two sets, so neither the order nor a title above the table matters.\n3. The row number comes from `enumerate(..., start=at + 2)`: Excel counts from 1, and data begins after the header.\n4. All of the errors are `ValueError`, so one `except` for each row is enough, and the message is ready for the sheet.\n5. `count` counts every possible fate of a row. Their sum must equal what was read.\n6. The share is a formula with an absolute reference to the total row, whose place is known before writing: the number of branches plus 2.\n7. `write_sheet` knows which columns hold formulas that we wrote. Any other text that starts with `=` becomes a text, even `=CMD()`.\n8. It saves to a temporary file and then uses `os.replace`. If the report is open, a message shows and the temporary file is removed.'),
  solutionCode: `"""Monthly sales report from the files of the branches (CSV and Excel).

    python sales_report.py input 2026-11     writes output/sales_2026-11.xlsx
    python sales_report.py --test            tests the functions
"""
import csv
import io
import os
import re
import sys
from collections import defaultdict
from datetime import date, datetime, timedelta
from decimal import Decimal
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

NEEDED = {"order", "date", "product", "qty", "price"}
MONEY = '#,##0.00 "SAR"'


# ---------- values ----------
def to_number(v):
    if isinstance(v, (int, float)) and not isinstance(v, bool):
        return Decimal(str(v))
    text = re.sub(r"(?i)sar|[\\s,]", "", str(v or ""))
    if not re.fullmatch(r"-?\\d+(\\.\\d+)?", text):
        raise ValueError(f"not a number: {v!r}")
    return Decimal(text)


def to_date(v):
    if isinstance(v, datetime):
        return v.date()
    if isinstance(v, (int, float)) and 20_000 < v < 80_000:
        return (datetime(1899, 12, 30) + timedelta(days=v)).date()
    for form in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(str(v or "").strip(), form).date()
        except ValueError:
            continue
    raise ValueError(f"not a date: {v!r}")


# ---------- reading ----------
def read_table(path):
    """All rows of the file as lists, whatever its kind."""
    if path.suffix == ".csv":
        text = path.read_text(encoding="utf-8-sig")
        sep = max(",;\\t", key=text.partition("\\n")[0].count)
        return list(csv.reader(io.StringIO(text, newline=""), delimiter=sep))
    return [list(r) for r in load_workbook(path, data_only=True).active.iter_rows(values_only=True)]


def rows_of(table):
    """(row number, dictionary) for each data row under the header; a total row is left out."""
    for at, row in enumerate(table):
        names = [str(v or "").strip().lower() for v in row]
        if NEEDED <= set(names):
            break
    else:
        raise ValueError(f"no header row with {', '.join(sorted(NEEDED))}")
    for number, row in enumerate(table[at + 1:], start=at + 2):
        if all(v in (None, "") for v in row) or str(row[0]).strip().lower() == "total":
            continue
        yield number, dict(zip(names, row))


def convert(raw):
    qty, price = to_number(raw["qty"]), to_number(raw["price"])
    return {"order": str(raw["order"]).strip(), "date": to_date(raw["date"]),
            "product": str(raw["product"]).strip().capitalize(), "amount": qty * price}


def collect(folder, month):
    """The rows of the month, the problems, and the counts for the control total."""
    rows, problems, seen = [], [], set()
    count = defaultdict(int)
    for path in sorted(folder.iterdir()):
        if path.name.startswith("~$") or path.suffix not in {".csv", ".xlsx"}:
            continue
        branch = path.stem.capitalize()
        try:
            table = list(rows_of(read_table(path)))
        except ValueError as e:
            problems.append((path.name, None, str(e)))
            continue
        for number, raw in table:
            count["read"] += 1
            try:
                row = {"branch": branch} | convert(raw)
            except ValueError as e:
                problems.append((path.name, number, str(e)))
                count["refused"] += 1
                continue
            if (branch, row["order"]) in seen:
                problems.append((path.name, number, f"order {row['order']} is repeated"))
                count["repeated"] += 1
                continue
            seen.add((branch, row["order"]))
            if f"{row['date']:%Y-%m}" != month:
                count["other month"] += 1
                continue
            rows.append(row)
            count["kept"] += 1
    if count["read"] != count["kept"] + count["refused"] + count["repeated"] + count["other month"]:
        raise RuntimeError(f"some rows were lost: {dict(count)}")
    return rows, problems, count


def group(rows, name):
    """[(value, number of orders, revenue)], biggest revenue first."""
    orders, revenue = defaultdict(int), defaultdict(Decimal)
    for r in rows:
        orders[r[name]] += 1
        revenue[r[name]] += r["amount"]
    return sorted(((k, orders[k], revenue[k]) for k in orders), key=lambda t: (-t[2], t[0]))


# ---------- writing ----------
def write_sheet(ws, header, rows, formats=None, total=(), formulas=()):
    """total: columns that get a SUM in the last row; formulas: columns that hold formulas of ours."""
    ws.append(header)
    for row in rows:
        ws.append(row)
        for cell in ws[ws.max_row]:
            if cell.data_type == "f" and cell.column not in formulas:
                cell.data_type = "s"                       # a text from a file must not run
    last = ws.max_row
    if total:
        ws.append(["Total"] + [f"=SUM({get_column_letter(i)}2:{get_column_letter(i)}{last})" if i in total else None
                               for i in range(2, len(header) + 1)])
        for cell in ws[last + 1]:
            cell.font = Font(bold=True)
    for i, name in enumerate(header, start=1):
        letter = get_column_letter(i)
        head = ws.cell(row=1, column=i)
        head.font = Font(bold=True, color="FFFFFF")
        head.fill = PatternFill("solid", fgColor="1F6F54")
        head.alignment = Alignment(horizontal="center")
        longest = max(len(str(c.value or "")) for c in ws[letter])
        ws.column_dimensions[letter].width = min(max(longest + 4, 16), 50)
        if formats and i in formats:
            for cell in ws[letter][1:]:
                cell.number_format = formats[i]
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(header))}{last}"


def build(rows, problems):
    wb = Workbook()
    summary = wb.active
    summary.title = "Summary"
    branches = group(rows, "branch")
    end = len(branches) + 2                                # the total row
    write_sheet(summary, ["Branch", "Orders", "Revenue", "Share"],
                [[b, n, amount, f"=C{r}/$C\${end}"] for r, (b, n, amount) in enumerate(branches, start=2)],
                {3: MONEY, 4: "0.0%"}, total=(2, 3, 4), formulas=(4,))
    write_sheet(wb.create_sheet("Products"), ["Product", "Orders", "Revenue"],
                [list(t) for t in group(rows, "product")], {3: MONEY}, total=(2, 3))
    write_sheet(wb.create_sheet("Daily"), ["Date", "Orders", "Revenue"],
                sorted(map(list, group(rows, "date"))), {1: "yyyy-mm-dd", 3: MONEY}, total=(2, 3))
    write_sheet(wb.create_sheet("Problems"), ["File", "Row", "Problem"], [list(p) for p in problems])
    return wb


def save(wb, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name("~tmp_" + path.name)
    wb.save(tmp)
    try:
        os.replace(tmp, path)
    except PermissionError:
        tmp.unlink()
        raise SystemExit(f"{path.name} is open in Excel: close it and run again") from None


# ---------- program ----------
def tests():
    assert to_number("SAR 1,200.50") == Decimal("1200.50") and to_number(0.1) == Decimal("0.1")
    assert to_date(46342) == to_date("16/11/2026") == to_date(datetime(2026, 11, 16, 9)) == date(2026, 11, 16)
    for f, bad in [(to_number, "5 pcs"), (to_number, None), (to_date, "soon"), (to_date, "31/2/2026")]:
        try:
            f(bad)
        except ValueError:
            continue
        raise AssertionError(f"{f.__name__}({bad!r}) did not refuse")
    table = [["Shop"], ["Order", "Date", "Product", "Qty", "Price"], [], [1, "2026-11-01", "pen", 2, 5], ["Total"]]
    [(number, raw)] = rows_of(table)
    assert number == 4 and convert(raw)["amount"] == 10
    rows = [{"branch": "A", "amount": Decimal(5)}, {"branch": "B", "amount": Decimal(9)}, {"branch": "A", "amount": Decimal(1)}]
    assert group(rows, "branch") == [("B", 1, 9), ("A", 2, 6)]
    ws = Workbook().active
    write_sheet(ws, ["Name", "Share"], [["=CMD()", "=1/2"]], formulas=(2,))
    assert [c.data_type for c in ws[2]] == ["s", "f"]
    print("all tests passed")


def main(args):
    if args == ["--test"]:
        return tests()
    if len(args) != 2 or not re.fullmatch(r"\\d{4}-(0[1-9]|1[0-2])", args[1]):
        raise SystemExit("usage: python sales_report.py FOLDER YYYY-MM")
    folder = Path(args[0])
    if not folder.is_dir():
        raise SystemExit(f"no folder named {folder}")
    rows, problems, count = collect(folder, args[1])
    if not rows:
        raise SystemExit(f"no sales in {args[1]}")
    out = Path("output") / f"sales_{args[1]}.xlsx"
    save(build(rows, problems), out)
    print(f"read {count['read']} = kept {count['kept']} + refused {count['refused']}"
          f" + repeated {count['repeated']} + other month {count['other month']}")
    for branch, orders, revenue in group(rows, "branch"):
        print(f"  {branch:<8} {orders:>3} orders {revenue:>12,.2f} SAR")
    print(f"  {'Total':<8} {len(rows):>3} orders {sum(r['amount'] for r in rows):>12,.2f} SAR")
    for name, row, why in problems:
        print(f"problem: {name}{f' row {row}' if row else ''}: {why}")
    print("written:", out.as_posix())
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))`,
  pitfalls: [
    B('قراءة الأعمدة بمكانها، `row[3]`. فرع واحد يضيف عموداً، فتُجمع الأسعار مكان الكميات دون أي خطأ.', 'Reading columns by place, `row[3]`. One branch adds a column, and prices are added in place of quantities with no error at all.'),
    B('تحويل ما لم يُفهم إلى صفر. المجموع ينقص ولا أحد يعرف السبب.', 'Turning what was not understood into zero. The total is short and nobody knows why.'),
    B('جمع صف `Total` الذي كتبه الفرع مع باقي الصفوف، فيتضاعف المبلغ.', 'Adding the `Total` row that the branch wrote to the other rows, which doubles the amount.'),
    B('قراءة التقرير بـ `data_only=True` فور كتابته لإرسال المجموع في رسالة. الناتج `None`.', 'Reading the report with `data_only=True` right after writing it, to send the total in a message. The result is `None`.')
  ],
  test: [
    Q(B('أي سطر يقرأ CSV فيه عناوين إلى قواميس؟', 'Which line reads a CSV with a header into dictionaries?'), ['list(csv.DictReader(f))', 'list(csv.reader(f, header=True))', 'csv.load(f)', 'f.read().split(",")'], B('الأسماء من السطر الأول، وكل صف قاموس من النصوص.', 'The names come from the first line, and each row is a dictionary of texts.')),
    T(B('ما نوع أي قيمة تأتي من `csv.DictReader`؟ اكتب اسم النوع في بايثون.', 'What is the type of any value from `csv.DictReader`? Write the name of the type in Python.'), 'str', B('حتى `12.5` نص. CSV لا يحفظ الأنواع، والتحويل عليك.', 'Even `12.5` is a text. CSV keeps no types, and converting is up to you.')),
    Q(B('كيف تُكتب القيمة `Bag, large` في ملف CSV؟', 'How is the value `Bag, large` written in a CSV file?'), ['"Bag, large"', 'Bag\\, large', '(Bag, large)', 'Bag; large'], B('علامتا الاقتباس تقولان إن الفاصلة جزء من القيمة.', 'The quotes say that the comma is a part of the value.'), 'import csv, io\nf = io.StringIO()\ncsv.writer(f).writerow(["Bag, large"])\nprint(f.getvalue().strip())'),
    Q(B('`DictWriter` رفعت `ValueError: dict contains fields not in fieldnames`. ما الحل إذا كنت تقصد ترك العمود؟', '`DictWriter` raised `ValueError: dict contains fields not in fieldnames`. What is the cure if you mean to leave the column out?'), ['extrasaction="ignore"', 'fieldnames="ignore"', 'restval=None', 'strict=False'], B('ودون قصد، الخطأ مفيد: يخبرك بعمود لم تحسب حسابه.', 'If you did not mean it, the error is useful: it tells you of a column you did not think of.')),
    Q(B('ملف من جهاز آخر، و`DictReader` أعطت عموداً واحداً اسمه `id;name;city`. ما السبب؟', 'A file from another machine: `DictReader` gave one column, named `id;name;city`. Why?'), [B('الفاصل `;` ولم تمرره', 'The separator is `;`, not passed'), B('الملف بترميز قديم', 'The file has an old encoding'), B('السطر الأول ليس عناوين', 'The first line is not a header'), B('الملف محفوظ بشكل `xlsx`', 'The file was saved as `xlsx`')], B('مرر `delimiter=";"`، أو اعرفه من سطر العناوين.', 'Pass `delimiter=";"`, or find it from the header line.')),
    T(B('أي ترميز تكتب به CSV عربياً سيُفتح في Excel؟', 'With which encoding do you write an Arabic CSV that Excel will open?'), ['utf-8-sig', '"utf-8-sig"'], B('يضع علامة في أول الملف يعرف منها Excel أن النص UTF-8.', 'It puts a mark at the start of the file, from which Excel knows the text is UTF-8.')),
    Q(B('صف في CSV أقصر من العناوين. ماذا يحدث مع `DictReader`؟', 'A CSV row is shorter than the header. What happens with `DictReader`?'), [B('القيم الناقصة تصبح `None`', 'The missing values become `None`'), B('يُحذف الصف كله من الناتج', 'The row is left out of the result'), B('يظهر `IndexError`', 'An `IndexError` shows'), B('تتحرك القيم إلى اليمين', 'The values move to the right')], B('لا خطأ يظهر، فالفحص عليك: `None in row.values()`.', 'No error shows, so the check is yours: `None in row.values()`.')),
    Q(B('زائر كتب في خانة الاسم `=HYPERLINK(...)`، وستصدر الأسماء إلى Excel. ما الخطر؟', 'A visitor typed `=HYPERLINK(...)` in the name box, and you will export the names to Excel. What is the danger?'), [B('تعمل معادلة كتبها غريب', 'A formula by a stranger runs'), B('يُرفض الملف كله عند فتحه', 'The file is refused on opening'), B('تُحذف باقي الأسماء', 'The other names are deleted'), B('يتغير ترميز الملف كله', 'The encoding of the file changes')], B('في CSV ضع `\'` قبل النص، وفي openpyxl اجعل `data_type = "s"`.', 'In CSV put a `\'` before the text; in openpyxl set `data_type = "s"`.')),
    Q(B('ما الفرق بين `Workbook()` و`load_workbook(p)`؟', 'What is the difference between `Workbook()` and `load_workbook(p)`?'), [B('الأولى تصنع جديداً، والثانية تفتح موجوداً', 'The first makes a new one, the second opens one'), B('الأولى للقراءة فقط، والثانية للكتابة فقط', 'The first is only for reading, the second for writing'), B('الأولى لملفات CSV، والثانية لملفات Excel', 'The first is for CSV files, the second for Excel'), B('لا فرق بينهما، والثانية هي الاسم القديم للأولى', 'There is none: the second is an old name of the first')], B('ومن يخلط بينهما يحفظ مصنفاً فارغاً فوق ملفه.', 'Whoever mixes them up saves an empty workbook over their file.')),
    T(B('في أي صف من Excel تقع أول بيانات إذا كانت العناوين في الصف 1؟', 'In which Excel row is the first data if the header is in row 1?'), '2', B('لذلك تكتب `min_row=2`، أو `enumerate(rows, start=2)`.', 'So you write `min_row=2`, or `enumerate(rows, start=2)`.')),
    Q(B('أي فحص يعرف الصف الفارغ دون أن يحذف صف أصفار؟', 'Which check finds an empty row without dropping a row of zeros?'), ['all(v is None for v in row)', 'not any(row) or row is None', 'len(row) == 0', 'row == [None]'], B('الصفر قيمة حقيقية، و`any` تعدّه كأنه لا شيء.', 'Zero is a value, and `any` treats it as if it were nothing.'), 'print("all(v is None for v in row)" if not all(v is None for v in (0, 0)) and not any((0, 0)) else "?")'),
    Q(B('المصنف فيه ورقة `Sales`، وكتبت `wb["sales"]`. ماذا يحدث؟', 'The workbook has a sheet `Sales`, and you wrote `wb["sales"]`. What happens?'), ['KeyError', 'None', 'ValueError', 'FileNotFoundError'], B('الاسم حساس لحالة الحروف. اطبع `wb.sheetnames` أولاً.', 'The name is sensitive to case. Print `wb.sheetnames` first.')),
    Q(B('متى تستعمل `read_only=True`؟', 'When do you use `read_only=True`?'), [B('لملف كبير تقرؤه صفاً بعد صف', 'For a big file, read row by row'), B('لتقرأ نواتج المعادلات وحدها فقط', 'To read only formula results'), B('لتمنع زميلك من التعديل', 'To stop a colleague changing it'), B('لفتح ملف له كلمة مرور', 'To open a file with a password')], B('ثم أغلقه بـ `wb.close()`، لأن الملف يبقى مفتوحاً.', 'Then close it with `wb.close()`, as the file stays open.')),
    T(B('خيار `load_workbook` الذي يعطي ناتج المعادلة بدلاً من نصها. اكتب اسمه.', 'The option of `load_workbook` that gives the result of a formula in place of its text. Write its name.'), ['data_only', 'data_only=True'], B('ويعطي `None` إذا لم يحفظ Excel الملف من قبل.', 'It gives `None` if Excel has never saved the file.')),
    Q(B('ملف `prices.xls` من سنة 2004. كيف تقرؤه؟', 'A file `prices.xls` from 2004. How do you read it?'), [B('تحفظه `xlsx` من Excel أولاً', 'Save it as `xlsx` from Excel first'), B('تغير اسمه إلى `prices.xlsx`', 'Rename it to `prices.xlsx`'), B('تفتحه بـ `data_only=True`', 'Open it with `data_only=True`'), B('تقرؤه بالوحدة `csv`', 'Read it with the `csv` module')], B('الشكل القديم مختلف تماماً من الداخل، وتغيير الاسم لا يغيره.', 'The old form is wholly different inside, and a new name does not change that.')),
    Q(B('خلية التاريخ الفارغة وخلية فيها `soon`: ماذا يصلك من openpyxl؟', 'An empty date cell, and one with `soon` in it: what do you get from openpyxl?'), ['None, "soon"', '"", "soon"', 'None, None', '0, "soon"'], B('المكتبة تعطي ما في الخلية، ولا تفحص أن العمود كله تواريخ.', 'The library gives what is in the cell, and does not check that the whole column has dates.')),
    Q(B('أين تظهر القيمة في خلايا `A1:C1` المدمجة؟', 'Where does the value of the merged cells `A1:C1` show?'), ['A1', 'C1', 'B1', 'A1, B1, C1'], B('الأولى فقط، والباقي `None`. لذلك تملأ إلى الأسفل أو إلى الجانب.', 'Only in the first, and the rest are `None`. That is why you fill down, or across.')),
    O(B('رتّب قراءة ورقة كتبها إنسان.', 'Put in order the reading of a sheet made by a person.'), [B('ابحث عن صف العناوين', 'Look for the header row'), B('تجاوز الصفوف الفارغة', 'Skip the empty rows'), B('املأ الخلايا المدمجة', 'Fill the merged cells'), B('توقف عند صف المجموع', 'Stop at the total row'), B('قارن مجموعك به', 'Compare your sum with it')], B('المقارنة الأخيرة فحص مجاني لكل ما سبقها.', 'The last comparison is a free check of all that came before.')),
    Q(B('كيف تعرض `1200.5` هكذا: `1,200.50`، ويبقى عدداً؟', 'How do you show `1200.5` as `1,200.50` and keep it a number?'), ['cell.number_format = "#,##0.00"', 'cell.value = format(x, "#,##0.00")', 'cell.value = str(x)', 'cell.font = "0.00"'], B('التنسيق يغير العرض وحده، و`SUM` تبقى تعمل.', 'The format changes only the look, and `SUM` goes on working.')),
    Q(B('مدير فتح تقريرك فرأى `#####` في عمود الإيراد. ماذا تغير في الكود؟', 'A manager opened your report and saw `#####` in the revenue column. What do you change in the code?'), [B('عرض العمود', 'The width of the column'), B('تنسيق التاريخ', 'The format of the date'), B('ترميز الملف', 'The encoding of the file'), B('لون الخلفية', 'The background colour')], B('`ws.column_dimensions["C"].width` بحسب أطول قيمة.', '`ws.column_dimensions["C"].width`, by the longest value.')),
    T(B('أي قيمة تضعها في `ws.freeze_panes` ليبقى الصف الأول وحده ثابتاً؟', 'Which value do you give `ws.freeze_panes` to keep only the first row in place?'), ['A2', '"A2"'], B('ما فوق الخلية ثابت، ولا يوجد شيء على يسار العمود A.', 'What is above the cell is fixed, and there is nothing to the left of column A.')),
    Q(B('اسم ورقة من بياناتك: `Riyadh/North branch 2026 first quarter`. ما مشكلتاه؟', 'A sheet name from your data: `Riyadh/North branch 2026 first quarter`. What are its two problems?'), [B('فيه `/`، وأطول من 31 حرفاً', 'It has a `/`, and is over 31 characters'), B('فيه مسافات، وفيه أرقام', 'It has spaces, and it has digits'), B('ليس عربياً، ويبدأ بحرف كبير', 'It is not Arabic, and has a capital'), B('فيه سنة، ولا ينتهي بـ `.xlsx`', 'It has a year, and no `.xlsx`')], B('نظفه بدالة، واجعله مختلفاً عن الأسماء المستعملة.', 'Clean it with a function, and make it differ from the names in use.')),
    Q(B('تريد إضافة صف مجموع بعد 20 صف بيانات والعناوين في الصف 1. أي معادلة؟', 'You want a total row after 20 data rows, with the header in row 1. Which formula?'), ['=SUM(C2:C21)', '=SUM(C1:C20)', '=SUM(C2:C20)', '=SUM(C2:C22)'], B('البيانات من 2 إلى 21، والمجموع نفسه في 22.', 'Data goes from 2 to 21, and the total itself is in 22.')),
    Q(B('معادلة النسبة `=C2/C6` نُسخت إلى الصف التالي فأعطت `#DIV/0!`. ما الإصلاح؟', 'The share formula `=C2/C6` was copied to the next row and gave `#DIV/0!`. What is the cure?'), ['=C2/$C$6', '=$C$2/C6', '=C2/C7', '=C2/"C6"'], B('`$` تثبت المجموع، فلا ينزل المرجع مع النسخ.', 'The `$` fixes the total, so the reference does not move down with the copy.')),
    T(B('ما الفاصل بين مدخلات دالة Excel داخل الملف، مهما كانت لغة البرنامج؟', 'What separates the inputs of an Excel function inside the file, whatever the language of the program?'), [',', '","'], B('معادلة فيها `;` من بايثون تجعل Excel يرفض الملف.', 'A formula with `;` from Python makes Excel refuse the file.')),
    Q(B('`=XLOOKUP(...)` من openpyxl تظهر `#NAME?`. ما الناقص؟', '`=XLOOKUP(...)` from openpyxl shows `#NAME?`. What is missing?'), [B('البادئة `_xlfn.`', 'The prefix `_xlfn.`'), B('علامة `$` للمرجع', 'The `$` of the reference'), B('الخيار `data_only`', 'The option `data_only`'), B('اسم الورقة', 'The name of the sheet')], B('الدوال التي أضيفت بعد شكل الملف الأول تُحفظ بهذه البادئة.', 'Functions added after the first form of the file are stored with this prefix.')),
    Q(B('برنامجك يكتب التقرير ثم يرسل المجموع في رسالة. من أين يأخذ المجموع؟', 'Your program writes the report and then sends the total in a message. Where does it take the total from?'), [B('من حساب بايثون نفسه', 'From the sum done in Python'), B('من خلية المجموع بـ `data_only`', 'From the total cell, with `data_only`'), B('من اسم الملف بعد حفظه', 'From the file name after saving'), B('من `ws.max_row`', 'From `ws.max_row`')], B('الخلية فيها معادلة بلا ناتج حتى يفتح Excel الملف.', 'The cell has a formula with no result until Excel opens the file.')),
    Q(B('ما الذي يمثله `46329.5` في عمود تاريخ؟', 'What does `46329.5` stand for in a date column?'), [B('ظهر يوم 3 نوفمبر 2026', 'Noon on 3 November 2026'), B('نصف سنة 2026', 'The middle of the year 2026'), B('مبلغ وُضع في غير عموده', 'An amount in the wrong column'), B('خطأ من نظام Mac', 'A mistake from a Mac')], B('الأيام من 30 ديسمبر 1899، والكسر جزء من اليوم.', 'Days from 30 December 1899, and the fraction is a part of the day.'), null),
    Q(B('كتب موظف `3/11` في Excel بإعدادات أمريكية. ماذا في الخلية؟', 'An employee typed `3/11` in Excel with American settings. What is in the cell?'), [B('11 مارس، دون أي تنبيه', '11 March, with no warning'), B('3 نوفمبر، كما قصد الموظف', '3 November, as the employee meant'), B('النص `3/11` كما هو', 'The text `3/11` as it is'), B('خطأ `#VALUE!`', 'The error `#VALUE!`')], B('تاريخ سليم وخاطئ. اطبع أقدم تاريخ وأحدثه لتراه.', 'A proper date and a wrong one. Print the oldest and newest to see it.')),
    T(B('ما نوع `datetime(2026, 11, 3).date()`؟ اكتب اسم النوع.', 'What is the type of `datetime(2026, 11, 3).date()`? Write the name of the type.'), 'date', B('دون وقت، فتتساوى التواريخ وتصلح مفتاحاً للتجميع.', 'With no time, so dates are equal and serve as a key for grouping.'), null, 'from datetime import datetime\nprint(type(datetime(2026, 11, 3).date()).__name__)'),
    Q(B('خلية المبلغ فيها `(300)` في ملف محاسب. ما القيمة؟', 'An amount cell has `(300)` in the file of an accountant. What is the value?'), ['-300', '300', '0', '3.00'], B('القوسان طريقة المحاسبين لكتابة المبلغ السالب.', 'Brackets are the way accountants write a minus number.')),
    Q(B('خلية الكمية فارغة. ماذا تعيد `to_number`، ومن يقرر الباقي؟', 'The quantity cell is empty. What does `to_number` return, and who decides the rest?'), [B('`None`، وصاحب البيانات يقرر', '`None`; the owner of the data decides'), B('`0`، والدالة قررت وانتهى الأمر', '`0`; the function decided, and that is all'), B('`""`، وExcel يقرر عند الفتح', '`""`; Excel decides on opening it'), B('`1`، لأن كل طلب فيه قطعة', '`1`; each order has a piece')], B('«لم يُكتب شيء» و«صفر» معنيان مختلفان تماماً.', '“Nothing was written” and “zero” are two different meanings.')),
    Q(B('ضريبة مجموع الفاتورة 5.23، ومجموع ضرائب السطور 5.24. من أخطأ؟', 'The VAT of the invoice total is 5.23, and the VAT of the lines adds up to 5.24. Who is wrong?'), [B('لا أحد: مكان التقريب مختلف', 'Nobody: they round at different places'), B('بايثون: لا تصلح لحساب المال', 'Python: it is not fit for sums of money'), B('Excel: لا يعرف ضريبة 15%', 'Excel: it does not know a VAT of 15%'), B('الفاتورة: يجب أن تلغى', 'The invoice: it has to be cancelled')], B('اختر طريقة واحدة مع المحاسب، واكتبها في التقرير.', 'Choose one way with the accountant, and write it in the report.')),
    T(B('أي خيار تقريب في `decimal` يطابق `ROUND` في Excel للأعداد الموجبة؟', 'Which rounding option of `decimal` matches `ROUND` in Excel for positive numbers?'), ['ROUND_HALF_UP', 'decimal.ROUND_HALF_UP'], B('النصف يصعد: 2.5 تصبح 3، لا 2 كما في `round`.', 'A half goes up: 2.5 becomes 3, and not 2 as with `round`.')),
    Q(B('تدمج 30 ملفاً، وملف واحد ينقصه عمود `price`. ما أفضل تصرف؟', 'You merge 30 files, and one lacks the `price` column. What is the best thing to do?'), [B('تكمل دونه وتذكره في المشاكل', 'Go on without it, and name it as a problem'), B('تضع صفراً مكان كل سعر ناقص فيه', 'Go on with a zero in place of each price'), B('تأخذ الأسعار من الملف السابق', 'Take the prices from the file before it'), B('تكمل دونه ولا تقول شيئاً', 'Go on without it, and say nothing')], B('من يقرأ التقرير يجب أن يعرف أن فرعاً غائب عنه.', 'Whoever reads the report must know that a branch is missing from it.')),
    Q(B('لماذا `sorted(folder.iterdir())` وليس `folder.iterdir()` وحدها؟', 'Why `sorted(folder.iterdir())` and not just `folder.iterdir()`?'), [B('ليكون الناتج نفسه في كل مرة', 'So that the result is the same each time'), B('لأن `iterdir` تعطي اسماً واحداً فقط', 'Because `iterdir` alone gives only one name'), B('ليصبح حجم الملفات أصغر', 'To make the files smaller in size'), B('لتتجاوز ملفات القفل', 'To skip the lock files')], B('الترتيب غير مضمون، وهو يحدد أي مكرر يبقى.', 'The order is not guaranteed, and it decides which of the repeats stays.')),
    T(B('قرأت 12 صفاً: 2 مرفوض، و1 مكرر، و1 من شهر آخر. كم صفاً في التقرير؟', 'You read 12 rows: 2 refused, 1 repeated, 1 of another month. How many are in the report?'), '8', B('كل صف له مصير واحد معدود، ومجموعها كلها 12.', 'Each row has one fate that is counted, and they add up to 12.')),
    Q(B('الفرع أرسل ملفه مرتين باسمين مختلفين. ما الذي يمنع حساب المبيعات مرتين؟', 'A branch sent its file twice under two names. What stops the sales from being counted twice?'), [B('مفتاح الصف: الفرع ورقم الطلب', 'The row key: branch and order number'), B('مقارنة أسماء الملفات في المجلد', 'Comparing the names of the files in the folder'), B('ترتيب الملفات حسب الحجم', 'Sorting the files by size'), B('حذف الملف الأحدث دائماً', 'Always deleting the newer file')], B('اسم الملف يتغير، والمفتاح يعرف الصف مهما كان ملفه.', 'Names change; the key knows the row, whatever file it is in.')),
    Q(B('كيف تكتب `VLOOKUP` في بايثون؟', 'How do you write a `VLOOKUP` in Python?'), [B('قاموس بالمفتاح، ثم `get`', 'A dictionary by the key, then `get`'), B('حلقة داخل حلقة على الملفين', 'A loop in a loop over the two files'), B('`split` ثم `join` للملف', '`split` and then `join` of the file'), B('`iter_rows` مع `max_row`', '`iter_rows` with `max_row`')], B('بناء القاموس مرة، ثم كل بحث فوري مهما كبر الملف.', 'The dictionary is built once, and then each search is instant, however big the file.')),
    Q(B('في المطابقة: فاتورة في البنك وليست في النظام. ماذا يعني هذا غالباً؟', 'In a reconciliation, an invoice is in the bank and not in the system. What does it mostly mean?'), [B('دفعة وصلت ولم تُسجل', 'A payment came and was not recorded'), B('دفعة لم تصل إلى البنك بعد', 'A payment has not reached the bank'), B('مبلغ مختلف في القائمتين', 'The amounts differ in the two lists'), B('خطأ في كود المطابقة', 'A mistake in the matching code')], B('والعكس، أي في النظام فقط، دفعة ما زلت تنتظرها.', 'The other way, only in the system, is a payment that you wait for.')),
    O(B('رتّب حفظ التقرير بأمان.', 'Put in order the safe saving of a report.'), [B('قارن مجموع الضبط', 'Compare the control total'), B('احفظ في ملف مؤقت', 'Save to a temporary file'), B('استبدل بـ `os.replace`', 'Replace with `os.replace`'), B('اطبع الاسم والمشاكل', 'Print the name and the problems')], B('لا يرى أحد ملفاً نصف مكتوب، ولا تقريراً لا يتساوى مجموعه.', 'Nobody sees a half-written file, nor a report whose total does not agree.')),
    Q(B('متى يكفي CSV، ولا تحتاج إلى Excel؟', 'When is CSV enough, with no need for Excel?'), [B('عندما يقرأ الملف برنامج آخر', 'When another program reads the file'), B('عندما يريد المدير ألواناً ومعادلات', 'When the manager wants colours and formulas'), B('عندما تحتاج إلى أكثر من ورقة', 'When you need more than one sheet'), B('عندما يطبع الناس الملف', 'When people print the file')], B('CSV أبسط وأسرع ويقرؤه كل نظام، ولا تنسيق فيه.', 'CSV is simpler and faster, every system reads it, and it has no formats.'))
  ]
};
