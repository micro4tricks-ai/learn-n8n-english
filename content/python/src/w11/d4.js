// Python week 11, day 4 — formulas from Python, computing in Python or in Excel, dates and serial numbers, numbers typed as text, floats and rounding.
// Checked 2026-12-29 on Python 3.14 with openpyxl 3.1.5; every formula was opened and worked out by Excel 16.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('معادلات وتواريخ وأعداد مكتوبة نصاً', 'Formulas, dates, and numbers typed as text'),
  goal: B('تضع معادلات سليمة من بايثون، وتعرف متى تحسب أنت ومتى يحسب Excel، وتحول أي تاريخ أو مبلغ كتبه إنسان إلى قيمة صحيحة.',
    'Put correct formulas from Python, know when you do the sum and when Excel does, and turn any date or amount typed by a person into a right value.'),
  learn: [
    L(B('معادلة من بايثون', 'A formula from Python'),
      B('المعادلة نص يبدأ بـ `=`: `ws["D2"] = "=B2*C2"`. ولكل صف معادلته، فاستعمل رقم الصف: `f"=B{r}*C{r}"`.\n\n**المرجع الثابت** (absolute reference) فيه `$`: `$D$5` لا يتغير إذا نسخ أحد المعادلة إلى صف آخر. تحتاج إليه في «النسبة من المجموع».\n\nثلاث قواعد جربناها في Excel نفسه:\n\n- اسم الدالة **بالإنجليزية**، والفاصل بين مدخلاتها **فاصلة** `,`، حتى لو كان Excel عندك بالعربية. معادلة فيها `;` تجعل Excel يرفض فتح الملف.\n- الدوال الأحدث تحتاج إلى بادئة: `_xlfn.XLOOKUP(...)`. ودونها يظهر `#NAME?`.\n- لا تترك `#N/A` و`#DIV/0!` لمن يقرأ التقرير: `=IFERROR(B2/C2, 0)`، إذا كان الصفر معنى صحيحاً هنا.',
        'A formula is a text that starts with `=`: `ws["D2"] = "=B2*C2"`. Each row has its own, so use the row number: `f"=B{r}*C{r}"`.\n\nAn **absolute reference** has `$` in it: `$D$5` does not change when somebody copies the formula to another row. You need it for a “share of the total”.\n\nThree rules that we tried in Excel itself:\n\n- The function name is **in English**, and what separates its inputs is a **comma** `,`, even if your Excel is in Arabic. A formula with `;` makes Excel refuse to open the file.\n- Newer functions need a prefix: `_xlfn.XLOOKUP(...)`. Without it `#NAME?` shows.\n- Do not leave `#N/A` and `#DIV/0!` for whoever reads the report: `=IFERROR(B2/C2, 0)`, if zero is a right meaning here.'),
      `from openpyxl import Workbook

items = [("Pen", 4, 7.5), ("Bag", 1, 650), ("Notebook", 10, 12)]
wb = Workbook()
ws = wb.active
ws.append(["Item", "Qty", "Price", "Total", "Share"])
last = len(items) + 1                          # the row of the last item
for r, (name, qty, price) in enumerate(items, start=2):
    ws.append([name, qty, price, f"=B{r}*C{r}", f"=D{r}/$D\${last + 1}"])
    ws.cell(row=r, column=5).number_format = "0.0%"
ws.append(["Total", None, None, f"=SUM(D2:D{last})"])
wb.save("formulas.xlsx")

for row in ws.iter_rows(min_row=2, values_only=True):
    print(row)

# prints
# ('Pen', 4, 7.5, '=B2*C2', '=D2/$D$5')
# ('Bag', 1, 650, '=B3*C3', '=D3/$D$5')
# ('Notebook', 10, 12, '=B4*C4', '=D4/$D$5')
# ('Total', None, None, '=SUM(D2:D4)', None)
# in Excel: 30, 650, 120, total 800, shares 3.8%, 81.3%, 15.0%`),
    L(B('من يحسب: بايثون أم Excel؟', 'Who does the sum: Python or Excel?'),
      B('| الحالة | اكتب |\n|---|---|\n| سيعدل الناس الأعداد في الملف | معادلة |\n| تقرير نهائي للقراءة | القيمة |\n| برنامج آخر سيقرأ الملف قبل أن يفتحه Excel | القيمة |\n| برنامجك نفسه يحتاج إلى الناتج، لرسالة أو لتنبيه | القيمة |\n\nوالسبب أن ملفاً كتبته openpyxl فيه نص المعادلة فقط. الناتج يظهر عندما يفتح Excel الملف، وتضيفه عند الحفظ. وقبل ذلك تقرأ `None`.\n\nوأفضل ما في الاثنين: احسب المجموع في بايثون، واكتبه معادلة في الملف، وضع **خلية فحص** تقارن الاثنين. إذا كُسر شيء رآه أول من يفتح التقرير.',
        '| The case | Write |\n|---|---|\n| people will change the numbers in the file | a formula |\n| a final report, for reading | the value |\n| another program reads the file before Excel opens it | the value |\n| your own program needs the result, for a message or a warning | the value |\n\nThe reason is that a file written by openpyxl has only the text of the formula. The result shows when Excel opens the file, and is added when it saves. Before that you read `None`.\n\nThe best of both: work the total out in Python, write it as a formula in the file, and add a **check cell** that compares the two. If something breaks, the first person to open the report sees it.'),
      `from decimal import Decimal
from openpyxl import Workbook, load_workbook

amounts = [Decimal("120.10"), Decimal("80.20"), Decimal("49.70")]
total = sum(amounts)                                     # for the message and for the check

wb = Workbook()
ws = wb.active
ws.append(["Amount"])
for a in amounts:
    ws.append([a])
last = ws.max_row
ws.append([f"=SUM(A2:A{last})"])
ws[f"B{last + 1}"] = f'=IF(ABS(A{last + 1}-{total})<0.005,"OK","CHECK THE DATA")'
wb.save("checked.xlsx")

print("message:", f"today's total is {total} SAR")
print("in the file:", load_workbook("checked.xlsx").active["A5"].value)
print("read back  :", load_workbook("checked.xlsx", data_only=True).active["A5"].value)

# prints
# message: today's total is 250.00 SAR
# in the file: =SUM(A2:A4)
# read back  : None
# in Excel: A5 is 250 and B5 is OK`),
    L(B('التاريخ: ثلاثة أشكال لعمود واحد', 'Dates: three shapes in one column'),
      B('داخل الملف، التاريخ **عدد أيام** (serial date): 46329 هو 3 نوفمبر 2026، والكسر هو الوقت، فنصف يوم ظهراً. والتنسيق وحده هو الذي يجعله يظهر تاريخاً.\n\nلذلك قد يصلك العمود الواحد بثلاثة أشكال:\n\n1. `datetime`: خلية تاريخ سليمة.\n2. عدد مثل `46329`: ضاع التنسيق، أو جاء من CSV.\n3. نص مثل `"3/11/2026"`: كتبه إنسان في خلية نصية.\n\nللثاني: `datetime(1899, 12, 30) + timedelta(days=n)`. وللثالث `strptime` بأشكال **تتفق عليها**، واليوم أولاً عندنا.\n\nوانتبه إلى الأول أيضاً: إذا كُتب `3/11` في Excel بإعدادات أمريكية فهو 11 مارس، والخلية تاريخ سليم وخاطئ. اطبع أقدم تاريخ وأحدثه بعد القراءة، فالخطأ يظهر هناك.',
        'Inside the file a date is a **number of days** (a serial date): 46329 is 3 November 2026, and the fraction is the time, so half a day is noon. Only the format makes it show as a date.\n\nSo one column may reach you in three shapes:\n\n1. A `datetime`: a proper date cell.\n2. A number such as `46329`: the format was lost, or it came from a CSV.\n3. A text such as `"3/11/2026"`: a person typed it into a text cell.\n\nFor the second: `datetime(1899, 12, 30) + timedelta(days=n)`. For the third, `strptime` with forms that you **agree on**, with the day first here.\n\nTake care with the first one too: `3/11` typed in Excel with American settings is 11 March, and the cell is a date that is proper and wrong. Print the oldest and newest date after reading; the mistake shows there.'),
      `from datetime import date, datetime, timedelta

FORMS = ("%Y-%m-%d", "%d/%m/%Y", "%d-%m-%Y", "%d %b %Y")

def to_date(v):
    if isinstance(v, datetime):                     # before date: a datetime is a date too
        return v.date()
    if isinstance(v, date):
        return v
    if isinstance(v, (int, float)) and not isinstance(v, bool) and 20_000 < v < 80_000:
        return (datetime(1899, 12, 30) + timedelta(days=v)).date()
    for form in FORMS:
        try:
            return datetime.strptime(str(v).strip(), form).date()
        except ValueError:
            continue
    raise ValueError(f"not a date: {v!r}")

column = [datetime(2026, 11, 3, 14, 5), 46330, "5/11/2026", " 2026-11-06 ", "7 Nov 2026", 46333.75, "soon", 12]
good = []
for v in column:
    try:
        good.append(to_date(v))
        print(repr(v), "->", good[-1])
    except ValueError as e:
        print(e)
print("from", min(good), "to", max(good))`, null, { run: 1 }),
    L(B('عدد كتبه إنسان', 'A number typed by a person'),
      B('في أي ملف من الناس تجد في عمود المبلغ: `"1,200"` و`" 450 "` و`"SAR 99"` و`"٢٥٠"` و`"-"` للصفر، و`"(300)"` وهي طريقة المحاسبين لكتابة سالب 300.\n\nاكتب دالة واحدة `to_number` تعرفها كلها، ومعها قاعدتان:\n\n- **الفارغ ليس صفراً.** `None` تعني «لم يكتب أحد شيئاً». وهل تُحسب صفراً؟ هذا قرار صاحب البيانات، لا قرار الدالة.\n- **ما لم يُفهم يرفع خطأً**، ولا يعود صفراً. الصفر يختفي في المجموع، والخطأ يصل إلى قائمة المراجعة.\n\nوللمال `Decimal(str(v))`: الخلية العددية تصل `float`، و`str` تعطي أقصر كتابة لها، فتعود `0.1` وليس `0.1000000000000000055…`.',
        'In any file from people the amount column has `"1,200"`, `" 450 "`, `"SAR 99"`, `"٢٥٠"`, `"-"` for zero, and `"(300)"`, which is how accountants write minus 300.\n\nWrite one function, `to_number`, that knows them all, with two rules:\n\n- **Empty is not zero.** `None` means that nobody wrote anything. Does it count as zero? That is a decision for the owner of the data, not for the function.\n- **What is not understood raises an error**, and does not come back as zero. A zero disappears in the total; an error reaches the review list.\n\nFor money use `Decimal(str(v))`: a number cell arrives as a `float`, and `str` gives its shortest spelling, so `0.1` comes back and not `0.1000000000000000055…`.'),
      `import re
from decimal import Decimal

DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩٫٬", "0123456789.,")

def to_number(v):
    """Decimal, or None for an empty cell; ValueError for what it cannot read."""
    if v is None or isinstance(v, str) and not v.strip():
        return None
    if isinstance(v, bool):
        raise ValueError(f"not a number: {v!r}")
    if isinstance(v, (int, float, Decimal)):
        return Decimal(str(v))
    text = v.translate(DIGITS).strip()
    if text in {"-", "–"}:
        return Decimal(0)
    negative = text.startswith("(") and text.endswith(")")
    text = re.sub(r"(?i)sar|sr|ر\\.?\\s?س\\.?|[()\\s,]", "", text)
    if not re.fullmatch(r"-?\\d+(\\.\\d+)?", text):
        raise ValueError(f"not a number: {v!r}")
    return -Decimal(text) if negative else Decimal(text)

for v in ["1,200", " 450 ", "SAR 99.50", "٢٥٠ ر.س", "-", "(300)", 0.1, None, "5 pcs", "#N/A"]:
    try:
        print(repr(v), "->", to_number(v))
    except ValueError as e:
        print("review:", e)`, null, { run: 1 }),
    L(B('هللة ناقصة: التقريب', 'A missing halala: rounding'),
      B('سؤال يتكرر: «لماذا يختلف مجموعك عن Excel بهللة؟». له سببان.\n\n**1. قاعدة التقريب.** `ROUND` في Excel تقرب النصف بعيداً عن الصفر: 2.5 تصبح 3. و`round` في بايثون تقربه إلى الرقم **الزوجي**: 2.5 تصبح 2. للمال استعمل `Decimal` مع `ROUND_HALF_UP`، فتطابق Excel.\n\n**2. أين قربت؟** تقريب ضريبة كل سطر ثم الجمع لا يساوي جمع السطور ثم تقريب الضريبة. اختر طريقة واحدة، واسأل المحاسب، واكتبها في التقرير.\n\nوهناك سبب ثالث: `number_format` يعرض منزلتين ولا يقرب القيمة. الخلية `10.005` تظهر `10.01` وتُجمع `10.005`. إذا كان المطلوب مبلغاً يُدفع، فقرب القيمة نفسها قبل كتابتها.',
        'A question that keeps coming: “why does your total differ from Excel by one halala?”. It has two causes.\n\n**1. The rounding rule.** `ROUND` in Excel takes a half away from zero: 2.5 becomes 3. `round` in Python takes it to the **even** digit: 2.5 becomes 2. For money use `Decimal` with `ROUND_HALF_UP`, which matches Excel.\n\n**2. Where did you round?** Rounding the VAT of each line and then adding is not the same as adding the lines and then rounding the VAT. Choose one way, ask the accountant, and write it in the report.\n\nThere is a third cause: `number_format` shows two decimals and does not round the value. The cell `10.005` shows as `10.01` and is added as `10.005`. If it is an amount to be paid, round the value itself before you write it.'),
      `from decimal import Decimal, ROUND_HALF_UP

def money(x):
    return Decimal(str(x)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

print("round(2.5) =", round(2.5), "| ROUND in Excel = 3")
print("round(0.125, 2) =", round(0.125, 2), "| money(0.125) =", money(0.125))

VAT = Decimal("0.15")
prices = [Decimal("9.99"), Decimal("4.99"), Decimal("19.90")]
by_line = sum(money(p * VAT) for p in prices)
at_end = money(sum(prices) * VAT)
print("VAT line by line:", by_line)
print("VAT at the end  :", at_end)
print("difference      :", by_line - at_end)`, null, { run: 1 })
  ],
  practice: [
    P('افتح `formulas.xlsx` في Excel وغيّر كمية القلم إلى 40.', 'Open `formulas.xlsx` in Excel and change the quantity of the pen to 40.', 'المجموع 1070، وكل النسب تتغير معه.', 'The total is 1070, and every share changes with it.'),
    P('ضع `$` في غير مكانه: `=D2/D5`، وانسخ المعادلة إلى الأسفل في Excel.', 'Leave the `$` out: `=D2/D5`, and copy the formula down in Excel.', '`#DIV/0!` في الصف الثاني، لأن المرجع نزل إلى `D6` الفارغة.', '`#DIV/0!` in the next row, as the reference moved down to `D6`, which is empty.'),
    P('اكتب `=SUM(A2;A4)` من بايثون وافتح الملف في Excel. ثم أصلحها.', 'Write `=SUM(A2;A4)` from Python and open the file in Excel. Then mend it.', 'Excel يعرض رسالة أن في الملف مشكلة. الفاصلة العادية هي الحل.', 'Excel says that there is a problem with the file. An ordinary comma is the cure.'),
    P('اكتب تاريخاً في Excel، ثم غيّر تنسيق الخلية إلى «عام».', 'Type a date in Excel, then change the format of the cell to “General”.', 'يظهر عدد مثل 46329. القيمة نفسها، والعرض فقط تغير.', 'A number such as 46329 shows. It is the same value, and only the look changed.'),
    P('أضف إلى `to_number` حالة النسبة: `"15%"` تصبح `0.15`.', 'Add the percent case to `to_number`: `"15%"` becomes `0.15`.', 'اختبرها، وتأكد أن الحالات القديمة ما زالت تعمل.', 'Test it, and make sure that the old cases still work.'),
    P('خذ فاتورة حقيقية، واحسب ضريبتها بالطريقتين.', 'Take a real invoice and work out its VAT in the two ways.', 'إحداهما تطابق الفاتورة. هذه هي طريقة من أصدرها.', 'One of them matches the invoice. That is the way of whoever issued it.')
  ],
  drills: [
    D(B('اكتب `from_serial(n)`: عدد Excel إلى `datetime`، ومعه الوقت. `46329.5` هو ظهر 3 نوفمبر 2026.', 'Write `from_serial(n)`: an Excel number to a `datetime`, with the time. `46329.5` is noon on 3 November 2026.'),
      'from datetime import datetime, timedelta\n\ndef from_serial(n):\n    return datetime(1900, 1, 1) + timedelta(days=n)\n', { test: 'assert from_serial(46329) == datetime(2026, 11, 3), str(from_serial(46329))\nassert from_serial(46329.5) == datetime(2026, 11, 3, 12)\nassert from_serial(45658) == datetime(2025, 1, 1)' },
      [B('نقطة البداية ليست أول يوم في 1900.', 'The starting point is not the first day of 1900.'), B('`datetime(1899, 12, 30)`', '`datetime(1899, 12, 30)`')],
      'from datetime import datetime, timedelta\n\ndef from_serial(n):\n    return datetime(1899, 12, 30) + timedelta(days=n)\n'),
    D(B('اكتب `to_date(v)`: تقبل `datetime` و`date` وعدداً بين 20000 و80000، ونصاً بشكل `YYYY-MM-DD` أو `D/M/YYYY`. تعيد `date`، وترفع `ValueError` لغير ذلك.', 'Write `to_date(v)`: it accepts a `datetime`, a `date`, a number between 20000 and 80000, and a text as `YYYY-MM-DD` or `D/M/YYYY`. It returns a `date` and raises `ValueError` for anything else.'),
      'from datetime import date, datetime, timedelta\n\ndef to_date(v):\n    return datetime.strptime(str(v), "%Y-%m-%d").date()\n', { test: 'want = date(2026, 11, 3)\nfor v in [datetime(2026, 11, 3, 9, 30), want, 46329, 46329.9, "2026-11-03", " 3/11/2026 "]:\n    got = to_date(v)\n    assert got == want and type(got) is date, f"{v!r} -> {got!r}"\nfor bad in ["31/2/2026", "", None, 5, True, "11/2026"]:\n    try:\n        got = to_date(bad)\n    except ValueError:\n        continue\n    raise AssertionError(f"{bad!r} gave {got!r}")' },
      [B('افحص `datetime` قبل `date`، لأن كل `datetime` هو `date` أيضاً.', 'Check `datetime` before `date`, as each `datetime` is a `date` too.'), B('حلقة على الشكلين مع `try/except ValueError: continue`، ثم `raise ValueError`.', 'A loop over the two forms with `try/except ValueError: continue`, and then `raise ValueError`.')],
      'from datetime import date, datetime, timedelta\n\ndef to_date(v):\n    if isinstance(v, datetime):\n        return v.date()\n    if isinstance(v, date):\n        return v\n    if isinstance(v, (int, float)) and 20000 < v < 80000:\n        return (datetime(1899, 12, 30) + timedelta(days=v)).date()\n    for form in ("%Y-%m-%d", "%d/%m/%Y"):\n        try:\n            return datetime.strptime(str(v).strip(), form).date()\n        except ValueError:\n            continue\n    raise ValueError(f"not a date: {v!r}")\n'),
    D(B('اكتب `to_number(v)` من نوع `Decimal`: عدد، أو نص فيه `,` ومسافات و`SAR`، أو `(300)` للسالب، أو `-` للصفر. الفارغ `None`، وما لم يُفهم `ValueError`.', 'Write `to_number(v)`, a `Decimal`: a number, or a text with `,`, spaces and `SAR`, or `(300)` for a minus, or `-` for zero. Empty gives `None`, and what is not understood raises `ValueError`.'),
      'import re\nfrom decimal import Decimal\n\ndef to_number(v):\n    return Decimal(re.sub(r"[^0-9.]", "", str(v)) or 0)\n', { test: 'for v, want in [("1,200", "1200"), (" 450 ", "450"), ("SAR 99.5", "99.5"), ("(300)", "-300"), ("-", "0"), (0.1, "0.1"), (7, "7"), ("-5", "-5")]:\n    assert to_number(v) == Decimal(want), f"{v!r} -> {to_number(v)!r}"\nassert to_number(None) is None and to_number("  ") is None\nfor bad in ["5 pcs", "#N/A", "1.2.3"]:\n    try:\n        got = to_number(bad)\n    except ValueError:\n        continue\n    raise AssertionError(f"{bad!r} gave {got!r}")' },
      [B('احذف ما تعرفه فقط (`SAR` والفواصل والمسافات والأقواس)، ثم افحص الباقي بـ `fullmatch`.', 'Remove only what you know (`SAR`, commas, spaces, brackets), then check the rest with `fullmatch`.'), B('`Decimal("1.2.3")` ترفع `InvalidOperation` وليس `ValueError`، فافحص قبلها.', '`Decimal("1.2.3")` raises `InvalidOperation` and not `ValueError`, so check before it.')],
      'import re\nfrom decimal import Decimal\n\ndef to_number(v):\n    if v is None or isinstance(v, str) and not v.strip():\n        return None\n    if isinstance(v, (int, float)):\n        return Decimal(str(v))\n    text = v.strip()\n    if text == "-":\n        return Decimal(0)\n    negative = text.startswith("(") and text.endswith(")")\n    text = re.sub(r"(?i)sar|[()\\s,]", "", text)\n    if not re.fullmatch(r"-?\\d+(\\.\\d+)?", text):\n        raise ValueError(f"not a number: {v!r}")\n    return -Decimal(text) if negative else Decimal(text)\n'),
    D(B('اكتب `share_formulas(n)`: قائمة معادلات النسبة لـ `n` صفوف تبدأ من الصف 2، والقيم في العمود `B`، والمجموع في الصف الذي بعدها بمرجع ثابت.', 'Write `share_formulas(n)`: a list of the share formulas for `n` rows starting at row 2, with the values in column `B` and the total in the row after them, as an absolute reference.'),
      'def share_formulas(n):\n    return [f"=B{r}/B{n}" for r in range(n)]\n', { test: 'assert share_formulas(3) == ["=B2/$B$5", "=B3/$B$5", "=B4/$B$5"], str(share_formulas(3))\nassert share_formulas(0) == []' },
      [B('صف المجموع هو `n + 2`.', 'The total row is `n + 2`.'), B('`f"=B{r}/$B${n + 2}"` لكل `r` من 2.', '`f"=B{r}/$B${n + 2}"` for each `r` from 2.')],
      'def share_formulas(n):\n    return [f"=B{r}/$B${n + 2}" for r in range(2, n + 2)]\n'),
    D(B('اكتب `vat_two_ways(prices)`: أسعار نصية. أعد `(الضريبة مقربة لكل سطر ثم مجموعة، الضريبة على المجموع مقربة مرة)`، بنسبة 15% وتقريب مثل Excel.', 'Write `vat_two_ways(prices)`: prices as texts. Return `(VAT rounded for each line and then added, VAT of the sum rounded once)`, at 15% and rounding like Excel.'),
      'def vat_two_ways(prices):\n    total = sum(float(p) for p in prices)\n    return round(total * 0.15, 2), round(total * 0.15, 2)\n', { test: 'from decimal import Decimal as _D\ngot = vat_two_ways(["0.10", "0.10", "0.10"])\nassert got == (_D("0.06"), _D("0.05")), str(got)\nassert vat_two_ways(["100"]) == (_D("15.00"), _D("15.00"))' },
      [B('`quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`', '`quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`'), B('0.10 × 0.15 = 0.015، وتصبح 0.02 في كل سطر.', '0.10 × 0.15 = 0.015, which becomes 0.02 on each line.')],
      'from decimal import Decimal, ROUND_HALF_UP\n\ndef money(x):\n    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)\n\ndef vat_two_ways(prices):\n    values = [Decimal(p) for p in prices]\n    vat = Decimal("0.15")\n    return sum(money(v * vat) for v in values), money(sum(values) * vat)\n')
  ],
  code: [
    C(B('قراءة ورقة مع قائمة بما لم يُفهم', 'Read a sheet with a list of what was not understood'),
      `from datetime import date, datetime
from decimal import Decimal, InvalidOperation

def number(v):
    try:
        return Decimal(str(v).replace(",", "").strip())
    except InvalidOperation:
        raise ValueError(f"not a number: {v!r}") from None

def day(v):
    return v.date() if isinstance(v, datetime) else datetime.strptime(str(v).strip(), "%d/%m/%Y").date()

COLUMNS = {"date": day, "city": str.strip, "amount": number}

def convert(rows):
    """rows: dictionaries with '_row'. Gives the clean rows and the problems with their place in Excel."""
    clean, problems = [], []
    for r in rows:
        out = {}
        for name, f in COLUMNS.items():
            try:
                out[name] = f(r[name])
            except (ValueError, TypeError) as e:
                problems.append((r["_row"], name, str(e)))
        if len(out) == len(COLUMNS):
            clean.append(out)
    return clean, problems

clean, problems = convert([
    {"_row": 2, "date": datetime(2026, 11, 3), "city": " Abha ", "amount": "1,200"},
    {"_row": 3, "date": "4/11/2026", "city": "Hail", "amount": 90.5},
    {"_row": 4, "date": "next week", "city": "Taif", "amount": "5 pcs"},
])
print(clean)
for row, name, why in problems:
    print(f"row {row}, column {name}: {why}")`),
    C(B('قائمة اختيار وتلوين تلقائي في الملف', 'A choice list and automatic colour in the file'),
      `from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

wb = Workbook()
ws = wb.active
ws.append(["Order", "Status", "Days late"])
for row in [[101, "new", 0], [102, "paid", 12], [103, "new", 3]]:
    ws.append(row)

status = DataValidation(type="list", formula1='"new,paid,cancelled"', showErrorMessage=True)
ws.add_data_validation(status)
status.add("B2:B500")                                       # people choose, and cannot mistype

red = PatternFill("solid", bgColor="FFC7CE")
ws.conditional_formatting.add("C2:C500", CellIsRule(operator="greaterThan", formula=["7"], fill=red))
wb.save("form.xlsx")
print("saved with", len(ws.data_validations.dataValidation), "list and", len(ws.conditional_formatting), "rule")

# prints
# saved with 1 list and 1 rule`, {})
  ],
  words: [
    W('formula', 'نص يبدأ بـ `=` ويحسبه Excel', 'a text that starts with `=` and that Excel works out', '=B2*C2'),
    W('absolute reference', 'مرجع لا يتغير عند نسخ المعادلة', 'a reference that does not change when the formula is copied', '$D$6'),
    W('IFERROR', 'قيمة بديلة إذا فشلت المعادلة', 'another value for when the formula fails', '=IFERROR(B2/C2, 0)'),
    W('serial date', 'التاريخ كما يحفظه Excel: عدد أيام', 'a date as Excel stores it: a number of days', '46329'),
    W('strptime', 'تحول نصاً إلى تاريخ بشكل تحدده', 'turns a text into a date, by a form that you give', 'datetime.strptime("3/11/2026", "%d/%m/%Y")'),
    W('quantize', 'تقريب `Decimal` إلى منازل محددة', 'rounding a `Decimal` to a set number of places', 'x.quantize(Decimal("0.01"))'),
    W('data validation', 'قائمة أو شرط يمنع كتابة قيمة خاطئة في خلية', 'a list or rule that stops a wrong value from being typed in a cell', 'DataValidation(type="list", ...)'),
    W('conditional formatting', 'لون يظهر عندما يتحقق شرط', 'a colour that shows when a condition is true', 'CellIsRule(operator="greaterThan", ...)')
  ],
  read: [
    R('openpyxl: Simple Formulae', 'https://openpyxl.readthedocs.io/en/stable/simple_formulae.html', 'قصيرة: كتابة المعادلات، والبادئة `_xlfn.` للدوال الأحدث.', 'Short: writing formulas, and the prefix `_xlfn.` for newer functions.'),
    R('openpyxl: Dates and Times', 'https://openpyxl.readthedocs.io/en/stable/datetime.html', 'كيف يحفظ Excel التاريخ، ولماذا توجد نقطتا بداية.', 'How Excel stores dates, and why there are two starting points.')
  ],
  challenge: B('اكتب `invoice_check.py`: يقرأ مصنف فواتير فيه الصافي والضريبة والإجمالي كما كتبها الناس، ويعيد حساب كل فاتورة بالطريقتين، ويكتب ورقة `Check` فيها كل فاتورة لا تطابق أياً منهما مع الفرق.',
    'Write `invoice_check.py`: it reads a workbook of invoices with the net, VAT and total as people typed them, works each one out again in the two ways, and writes a `Check` sheet with every invoice that matches neither, with the difference.'),
  quiz: [
    T(B('اكتب المرجع الثابت للخلية D6 في معادلة.', 'Write the absolute reference to the cell D6 in a formula.'), ['$D$6'], B('علامة قبل العمود وعلامة قبل الصف، فلا يتغير أي منهما عند النسخ.', 'One sign before the column and one before the row, so neither changes when copied.')),
    Q(B('كتبت `=SUM(A2;A4)` من بايثون، وExcel عندك بالعربية. ماذا يحدث؟', 'You wrote `=SUM(A2;A4)` from Python. What happens in Excel?'), [B('يرفض Excel فتح الملف', 'Excel refuses to open the file'), B('تعمل، لأن هذا فاصل جهازك', 'It works, as your machine uses that mark'), B('تُحسب الخلية A2 فقط', 'Only the cell A2 is counted'), B('تتحول الفاصلة تلقائياً', 'The mark is changed for you')], B('داخل الملف، الفاصل دائماً `,` والأسماء بالإنجليزية، مهما كانت لغة البرنامج.', 'Inside the file the mark is always `,` and names are in English, whatever the language of the program.')),
    Q(B('برنامج آخر سيقرأ تقريرك فور كتابته، قبل أن يفتحه أحد. ماذا تكتب في خلية المجموع؟', 'Another program will read your report as soon as it is written, before anybody opens it. What do you write in the total cell?'), [B('القيمة محسوبة في بايثون', 'The value, worked out in Python'), B('معادلة `=SUM(...)` كالعادة', 'A `=SUM(...)` formula, as usual'), B('المعادلة مع `data_only=True`', 'A formula with `data_only=True`'), B('تترك الخلية فارغة للبرنامج', 'Nothing: leave the cell empty')], B('المعادلة ليس لها ناتج في الملف حتى يفتحه Excel ويحفظه.', 'A formula has no result in the file until Excel opens it and saves it.')),
    Q(B('عمود التاريخ فيه `46329`. ما هذا؟', 'The date column has `46329`. What is it?'), [B('تاريخ فقد تنسيقه', 'A date that lost its format'), B('رقم طلب كُتب في غير عموده', 'An order number in the wrong column'), B('عدد الثواني من 1970', 'The seconds since 1970'), B('خطأ في قراءة الملف', 'A mistake in reading the file')], B('عدد أيام من 30 ديسمبر 1899: هو 3 نوفمبر 2026.', 'A number of days from 30 December 1899: it is 3 November 2026.')),
    Q(B('`to_number("5 pcs")`: ما أفضل ما تفعله الدالة؟', '`to_number("5 pcs")`: what is the best thing for the function to do?'), [B('ترفع `ValueError`', 'Raise a `ValueError`'), B('تعيد صفراً وتكمل', 'Return zero and go on'), B('تعيد `5` دون أن تقول', 'Return `5` and say nothing'), B('تعيد النص كما هو', 'Return the text as it is')], B('الصفر يختفي في المجموع. والخطأ يصل إلى من يستطيع إصلاحه.', 'A zero disappears in the total. An error reaches somebody who can mend it.')),
    T(B('ما ناتج `round(2.5)` في بايثون؟', 'What does `round(2.5)` give in Python?'), '2', B('إلى الرقم الزوجي الأقرب. أما `ROUND` في Excel فتعطي 3.', 'To the nearest even number. `ROUND` in Excel gives 3 instead.'), null, 'print(round(2.5))'),
    Q(B('لماذا `Decimal(str(v))` وليس `Decimal(v)` لقيمة من خلية؟', 'Why `Decimal(str(v))` and not `Decimal(v)` for a value from a cell?'), [B('القيمة `float`، و`str` تعطي `0.1` نفسها', 'It is a `float`, and `str` gives plain `0.1`'), B('لأن `Decimal` لا تقبل غير النصوص أبداً', 'Because `Decimal` takes nothing but texts'), B('لأن `str` تحذف الفواصل من العدد', 'Because `str` removes the commas in it'), B('لأن الخلية تعيد نصاً دائماً', 'Because a cell always gives a text')], B('`Decimal(0.1)` تحمل خطأ التمثيل الثنائي كله، بعشرات المنازل.', '`Decimal(0.1)` carries the whole error of the binary form, with dozens of places.')),
    Q(B('الخلية تعرض `10.01` والقيمة فيها `10.005`. بأي قيمة تدخل في `SUM`؟', 'The cell shows `10.01` and holds `10.005`. Which value goes into `SUM`?'), ['10.005', '10.01', '10', '10.00'], B('التنسيق للعرض فقط. قرب القيمة نفسها إذا كانت مبلغاً يُدفع.', 'The format is only for show. Round the value itself if it is an amount to pay.')),
    O(B('رتّب فحوص `to_date(v)` من الأول إلى الأخير.', 'Put the checks of `to_date(v)` in order, first to last.'), [B('هل هي `datetime`؟ خذ `.date()`', 'Is it a `datetime`? Take `.date()`'), B('هل هي `date`؟ أعدها', 'Is it a `date`? Return it'), B('هل هي عدد أيام معقول؟', 'Is it a sensible number of days?'), B('هل تطابق أحد الأشكال المتفق عليها؟', 'Does it match one of the agreed forms?'), B('ارفع `ValueError`', 'Raise a `ValueError`')], B('كل `datetime` هو `date` أيضاً، فلو سبق الثاني لبقي الوقت في القيمة.', 'Every `datetime` is a `date` too; if the second came first, the time would stay in the value.'))
  ]
};
