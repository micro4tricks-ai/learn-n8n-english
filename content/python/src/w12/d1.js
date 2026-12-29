// Python week 12, day 1 — PDF with pypdf: reading text, its limits, merging, splitting, rotating, passwords, page ranges, fields from invoices.
// Checked 2026-12-29 on Python 3.14 with pypdf 6.14.2 and reportlab 5.0.1 (the 7.x changelog of pypdf changes none of the calls used here).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ملفات PDF: قراءة ودمج وتقسيم', 'PDF files: reading, merging and splitting'),
  goal: B('تستخرج نص PDF وتعرف متى لا يوجد نص أصلاً، وتدمج الملفات وتقسمها، وتأخذ رقم الفاتورة ومبلغها من عشرات الملفات.',
    'Take the text out of a PDF and know when there is no text at all, merge and split files, and take the number and amount of an invoice from dozens of files.'),
  learn: [
    L(B('ما الذي في ملف PDF؟', 'What is inside a PDF?'),
      B('PDF صُمم **للطباعة**: فيه «ارسم هذه الحروف في هذا المكان»، وليس فيه «هذا عنوان» أو «هذا جدول». لذلك يخرج النص بلا ترتيب مضمون، والجدول يخرج سطوراً.\n\nالمكتبات في هذا الأسبوع، ثبّتها مرة واحدة في بيئة المشروع:\n\n```\npython -m pip install pypdf reportlab python-docx Pillow qrcode arabic-reshaper python-bidi\n```\n\n- `PdfReader("file.pdf")` يفتح الملف.\n- `len(reader.pages)` عدد الصفحات.\n- `reader.pages[0].extract_text()` نص الصفحة الأولى. العدّ من صفر.\n- `reader.metadata.title` العنوان إذا كُتب.\n\nوالمثال يصنع ملفي تجربة بـ `reportlab`، التي ستصدر بها الفواتير في اليوم الخامس. شغّل أمثلة هذا اليوم على جهازك بالترتيب وفي مجلد واحد، إلا ما له زر تشغيل.',
        'PDF was made **for printing**: it says “draw these letters at this place”, and not “this is a heading” or “this is a table”. So the text comes out with no guaranteed order, and a table comes out as lines.\n\nThe libraries of this week; install them once in the environment of the project:\n\n```\npython -m pip install pypdf reportlab python-docx Pillow qrcode arabic-reshaper python-bidi\n```\n\n- `PdfReader("file.pdf")` opens the file.\n- `len(reader.pages)` is the number of pages.\n- `reader.pages[0].extract_text()` is the text of the first page. Counting starts at zero.\n- `reader.metadata.title` is the title, if one was written.\n\nThe example makes two trial files with `reportlab`, with which you will issue invoices on day 5. Run the examples of this day on your computer, in order and in one folder, except for those with a run button.'),
      `from pathlib import Path
from pypdf import PdfReader
from reportlab.pdfgen import canvas

def make_pdf(path, pages, title=""):
    """pages: a list of pages, each one a list of lines."""
    c = canvas.Canvas(str(path))
    c.setTitle(title)
    for lines in pages:
        for i, line in enumerate(lines):
            c.drawString(60, 780 - i * 20, line)
        c.showPage()
    c.save()

Path("pdf").mkdir(exist_ok=True)
make_pdf("pdf/INV-7.pdf", [["Invoice No: INV-7", "Date: 03/11/2026", "Total: 1,150.00 SAR"], ["Terms", "Pay in 14 days"]], "Invoice 7")
make_pdf("pdf/INV-8.pdf", [["Invoice # INV-8", "Date: 05/11/2026", "Total due 92.00 SAR"]], "Invoice 8")

reader = PdfReader("pdf/INV-7.pdf")
print(len(reader.pages), "pages |", reader.metadata.title)
print(reader.pages[0].extract_text())

# prints
# 2 pages | Invoice 7
# Invoice No: INV-7
# Date: 03/11/2026
# Total: 1,150.00 SAR`),
    L(B('عندما لا يوجد نص', 'When there is no text'),
      B('ورقة مرت على الماسح الضوئي (scanner) هي **صورة** داخل PDF. تراها على الشاشة كلاماً، و`extract_text()` تعيد نصاً فارغاً. لا يوجد خطأ، فافحص بنفسك.\n\nلقراءة الصورة تحتاج إلى **OCR**: برنامج يتعرف على الحروف من شكلها، ويخطئ أحياناً. لذلك نتيجته تحتاج إلى مراجعة، والمبالغ منها بخاصة.\n\nوالعربية حالة خاصة: بعض الملفات تحفظ أشكال الحروف بدلاً من الحروف، فيخرج النص مقلوباً أو مقطعاً. جرّب ملفاً حقيقياً قبل أن تعد أحداً بنتيجة.\n\nوثلاثة ملفات أخرى ستقابلها:\n\n- **ملف له كلمة مرور:** `reader.is_encrypted`، ثم `reader.decrypt("...")`. افتح فقط ما يحق لك.\n- **ملف تالف** أو صفحة خطأ حُفظت باسم `.pdf`: `PdfReadError`.\n- **ملف فارغ:** `EmptyFileError`، وهو أيضاً نوع من `PdfReadError`.',
        'A paper that went through a scanner is an **image** inside a PDF. On the screen you see words, and `extract_text()` returns an empty text. There is no error, so check it yourself.\n\nTo read an image you need **OCR**: a program that knows letters by their shape, and is sometimes wrong. So its result needs a review, the amounts above all.\n\nArabic is a special case: some files store the shapes of letters in place of the letters, and the text comes out reversed or cut. Try a real file before you promise anybody a result.\n\nThree more files that you will meet:\n\n- **A file with a password:** `reader.is_encrypted`, then `reader.decrypt("...")`. Open only what you have a right to.\n- **A damaged file**, or an error page saved with the name `.pdf`: a `PdfReadError`.\n- **An empty file:** an `EmptyFileError`, which is also a kind of `PdfReadError`.'),
      `import logging
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from pypdf.errors import PdfReadError
from reportlab.pdfgen import canvas

logging.getLogger("pypdf").setLevel(logging.CRITICAL)      # we print our own messages

c = canvas.Canvas("pdf/scan.pdf")                           # stands for a scanned page: a drawing, no letters
c.rect(60, 700, 200, 80)
c.save()
w = PdfWriter(clone_from="pdf/INV-8.pdf")
w.encrypt("open-me")
w.write("pdf/locked.pdf")
Path("pdf/broken.pdf").write_text("<html>404</html>", encoding="utf-8")
Path("pdf/empty.pdf").write_bytes(b"")

def read_text(path, password=None):
    try:
        reader = PdfReader(path)
    except PdfReadError as e:
        return None, f"cannot be read ({type(e).__name__})"
    if reader.is_encrypted and not (password and reader.decrypt(password)):
        return None, "needs a password"
    text = "\\n".join(page.extract_text() for page in reader.pages)
    return (text, "ok") if text.strip() else (None, "no text: scanned, needs OCR")

for path in sorted(Path("pdf").glob("*.pdf"), key=lambda p: p.name.lower()):
    text, state = read_text(path)
    print(f"{path.name:<11} {state}")
print(read_text("pdf/locked.pdf", "open-me")[1])

# prints
# broken.pdf  cannot be read (PdfStreamError)
# empty.pdf   cannot be read (EmptyFileError)
# INV-7.pdf   ok
# INV-8.pdf   ok
# locked.pdf  needs a password
# scan.pdf    no text: scanned, needs OCR
# ok`),
    L(B('دمج وتقسيم وتدوير', 'Merging, splitting and rotating'),
      B('`PdfWriter()` يجمع صفحات من أي مكان، ثم يكتبها في ملف جديد. والأصول لا تتغير.\n\n- `writer.append("a.pdf")` كل الصفحات.\n- `writer.append("a.pdf", pages=(0, 3))` من الأولى إلى الثالثة، كما في `range`.\n- `writer.append("a.pdf", pages=[0, 4])` صفحات تختارها.\n- `writer.add_page(reader.pages[i])` صفحة واحدة.\n- `page.rotate(90)` لصفحة مُسحت وهي مائلة، والزاوية من مضاعفات 90.\n\nورتّب الملفات قبل الدمج بترتيب **الأعداد**: الترتيب الأبجدي يضع `INV-10` قبل `INV-7`. خذ العدد من الاسم واجعله مفتاح الترتيب.\n\nوبعد الكتابة افتح الناتج وعدّ صفحاته: يجب أن يساوي مجموع صفحات الأصول. هذا هو مجموع الضبط نفسه من الأسبوع الماضي.',
        '`PdfWriter()` gathers pages from anywhere and writes them to a new file. The originals do not change.\n\n- `writer.append("a.pdf")` takes all of the pages.\n- `writer.append("a.pdf", pages=(0, 3))` takes the first to the third, as in `range`.\n- `writer.append("a.pdf", pages=[0, 4])` takes the pages you choose.\n- `writer.add_page(reader.pages[i])` takes one page.\n- `page.rotate(90)` is for a page that was scanned sideways; the angle is a multiple of 90.\n\nBefore merging, sort the files by **number**: alphabetical order puts `INV-10` before `INV-7`. Take the number out of the name and make it the sorting key.\n\nAfter writing, open the result and count its pages: they must equal the pages of the originals added up. This is the same control total as last week.'),
      `import re
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas

box = Path("invoices")
box.mkdir(exist_ok=True)
for n in (7, 8, 10):
    c = canvas.Canvas(str(box / f"INV-{n}.pdf"))
    for page in range(n - 6 if n < 10 else 1):
        c.drawString(60, 780, f"INV-{n} page {page + 1}")
        c.showPage()
    c.save()

def by_number(path):
    return [int(part) if part.isdigit() else part for part in re.split(r"(\\d+)", path.stem)]

files = sorted(box.glob("INV-*.pdf"), key=by_number)
print("text order  :", sorted(f.name for f in files))
print("number order:", [f.name for f in files])

writer = PdfWriter()
for f in files:
    writer.append(f)
writer.write("month.pdf")
expected = sum(len(PdfReader(f).pages) for f in files)
print("pages:", len(PdfReader("month.pdf").pages), "expected:", expected)

part = PdfWriter()
part.append("month.pdf", pages=[0, 3])                 # the first and the fourth
part.pages[1].rotate(90)
part.write("part.pdf")
for page in PdfReader("part.pdf").pages:
    print(page.extract_text().strip(), "| rotation", page.rotation)

# prints
# text order  : ['INV-10.pdf', 'INV-7.pdf', 'INV-8.pdf']
# number order: ['INV-7.pdf', 'INV-8.pdf', 'INV-10.pdf']
# pages: 4 expected: 4
# INV-7 page 1 | rotation 0
# INV-10 page 1 | rotation 90`),
    L(B('«صفحات 1-3 و7»: من كلام إلى قائمة', '“Pages 1-3 and 7”: from words to a list'),
      B('مستخدم برنامجك يكتب `1-3,7` كما في نافذة الطباعة. وأنت تحتاج إلى `[0, 1, 2, 6]`، لأن المكتبة تعدّ من صفر.\n\nافحص كل شيء **قبل** أن تفتح الملف:\n\n- هل كل جزء عدد أو مدى؟ `fullmatch` من الأسبوع العاشر.\n- هل البداية أكبر من النهاية؟\n- هل الصفحة موجودة؟ الحد من `len(reader.pages)`.\n\nوالرسالة بأرقام المستخدم، لا بأرقامك: «الصفحة 9 غير موجودة، والملف 8 صفحات».\n\nوالتكرار: `dict.fromkeys(pages)` تحذف المكرر وتبقي ترتيب المستخدم، فقد يقصد أن تأتي الصفحة 7 أولاً.\n\nهذه الدالة تعمل دون أي مكتبة، فجرّبها هنا.',
        'The user of your program types `1-3,7`, as in a print window. You need `[0, 1, 2, 6]`, as the library counts from zero.\n\nCheck everything **before** you touch the pages:\n\n- Is each part a number or a range? `fullmatch` from week 10.\n- Is the start bigger than the end?\n- Does the page exist? The limit comes from `len(reader.pages)`.\n\nThe message uses the numbers of the user and not yours: “there is no page 9; the file has 8 pages”.\n\nAs for repeats, `dict.fromkeys(pages)` removes them and keeps the order of the user, who may mean page 7 to come first.\n\nThis function needs no library, so try it here.'),
      `import re

def parse_pages(text, count):
    """'1-3,7' -> [0, 1, 2, 6]; count is the number of pages in the file."""
    pages = []
    for part in text.replace(" ", "").split(","):
        m = re.fullmatch(r"(\\d+)(?:-(\\d+))?", part)
        if not m:
            raise ValueError(f"write pages like 1-3,7 and not {part!r}")
        first, last = int(m[1]), int(m[2] or m[1])
        if first > last:
            raise ValueError(f"{part}: the start is after the end")
        if first < 1 or last > count:
            raise ValueError(f"{part}: the file has pages 1 to {count}")
        pages += range(first - 1, last)
    return list(dict.fromkeys(pages))

for text in ["1-3,7", "7, 1-2, 2", "5", "6-9", "3-1", "1,,2", "all"]:
    try:
        print(f"{text!r:<12}", parse_pages(text, 8))
    except ValueError as e:
        print(f"{text!r:<12} ValueError: {e}")`, null, { run: 1 }),
    L(B('من مئة فاتورة إلى جدول', 'From a hundred invoices to a table'),
      B('الطلب الحقيقي: مورد أرسل مئات الفواتير PDF، والمحاسب يريد رقم كل فاتورة وتاريخها ومبلغها في Excel.\n\nالخطة من الأسبوع العاشر: نمط لكل حقل، ونص الصفحة من `extract_text()`:\n\n- اكتب الأنماط على **النص المستخرج فعلاً**، لا على ما تراه في الصفحة. اطبعه أولاً.\n- اسمح بما يتغير: `Invoice No:` و`Invoice #`.\n- الفاتورة التي ينقصها حقل تذهب إلى قائمة المراجعة مع اسم الحقل. لا تخمن مبلغاً.\n- افحص العلاقة إذا أمكن: الصافي مع الضريبة يساوي الإجمالي.\n\nوكل مورد له شكله، فاجعل الأنماط في قاموس لكل مورد. وإذا كان المورد يرسل Excel أو يفتح لك API، فخذها منه: قراءة PDF هي الحل الأخير.',
        'The real request: a supplier sent hundreds of PDF invoices, and the accountant wants the number, date and amount of each in Excel.\n\nThe plan is from week 10: a pattern for each field, and the page text from `extract_text()`:\n\n- Write the patterns on **the text that really came out**, and not on what you see on the page. Print it first.\n- Allow for what changes: `Invoice No:` and `Invoice #`.\n- An invoice that lacks a field goes to the review list with the name of the field. Never guess an amount.\n- Check a relation if there is one: the net and the VAT equal the total.\n\nEach supplier has its own form, so keep the patterns in a dictionary for each supplier. If the supplier sends Excel or opens an API for you, take it from there: reading PDFs is the last resort.'),
      `import re
from decimal import Decimal

texts = {                                             # what extract_text() gave for each file
    "INV-7.pdf": "Invoice No: INV-7\\nDate: 03/11/2026\\nNet 1,000.00\\nVAT 150.00\\nTotal: 1,150.00 SAR",
    "INV-8.pdf": "Invoice # INV-8\\nDate: 05/11/2026\\nNet 80.00\\nVAT 12.00\\nTotal due 92.00 SAR",
    "INV-9.pdf": "Invoice # INV-9\\nDate: 06/11/2026\\nNet 100.00\\nVAT 15.00\\nTotal: 151.00 SAR",
    "scan.pdf": "",
    "offer.pdf": "Price offer\\nDate: 07/11/2026\\nTotal: 400.00 SAR",
}
AMOUNT = r"([\\d,]+\\.\\d\\d)"
FIELDS = {
    "number": r"Invoice\\s*(?:No\\.?:?|#)\\s*([A-Z]+-\\d+)",
    "date": r"Date:\\s*(\\d\\d/\\d\\d/\\d{4})",
    "net": r"Net\\s+" + AMOUNT, "vat": r"VAT\\s+" + AMOUNT, "total": r"Total(?: due)?:?\\s+" + AMOUNT,
}

rows, review = [], []
for name, text in texts.items():
    found = {f: re.search(p, text) for f, p in FIELDS.items()}
    missing = [f for f, m in found.items() if m is None]
    if missing:
        review.append((name, "no text" if not text.strip() else "missing: " + ", ".join(missing)))
        continue
    row = {f: m[1] for f, m in found.items()}
    for f in ("net", "vat", "total"):
        row[f] = Decimal(row[f].replace(",", ""))
    if row["net"] + row["vat"] != row["total"]:
        review.append((name, f"{row['net']} + {row['vat']} is not {row['total']}"))
        continue
    rows.append(row)

for r in rows:
    print(r["number"], r["date"], r["total"])
print("review:")
for name, why in review:
    print("  ", name, "-", why)`, null, { run: 1 })
  ],
  practice: [
    P('اطبع نص أول صفحة من ثلاثة ملفات PDF عندك: فاتورة، وكتاب، وورقة ممسوحة.', 'Print the first page text of three PDFs of yours: an invoice, a book, and a scanned paper.', 'الثالث فارغ غالباً. وفي الأول انظر إلى ترتيب السطور.', 'The third is mostly empty. In the first, look at the order of the lines.'),
    P('ادمج ملفين من المثال، ثم افتح الناتج في قارئ PDF.', 'Merge two files of the example, then open the result in a PDF reader.', 'الصفحات بترتيب `append`.', 'The pages are in the order of the `append` calls.'),
    P('اكتب `keep.py file.pdf 1-3,7 out.pdf` بـ `parse_pages` و`PdfWriter`.', 'Write `keep.py file.pdf 1-3,7 out.pdf` with `parse_pages` and `PdfWriter`.', '`writer.append(path, pages=[...])` تأخذ القائمة مباشرة.', '`writer.append(path, pages=[...])` takes the list directly.'),
    P('احذف `sorted(..., key=by_number)` وادمج `INV-7` إلى `INV-12`.', 'Remove `sorted(..., key=by_number)` and merge `INV-7` to `INV-12`.', '`INV-10` يأتي قبل `INV-7`. المحاسب سيلاحظ.', '`INV-10` comes before `INV-7`. The accountant will notice.'),
    P('أضف إلى الأنماط مورداً ثانياً يكتب `Tax invoice 2026/114`.', 'Add to the patterns a second supplier that writes `Tax invoice 2026/114`.', 'قاموس أنماط لكل مورد، والمورد يُعرف من كلمة ثابتة في النص.', 'A dictionary of patterns for each supplier, known by a fixed word in the text.'),
    P('اكتب ناتج الفواتير في Excel بدالة `write_table` من الأسبوع الماضي.', 'Write the result of the invoices to Excel with last week’s `write_table`.', 'ورقة للفواتير، وورقة للمراجعة.', 'One sheet for the invoices and one for the review.')
  ],
  drills: [
    D(B('اكتب `parse_pages(text, count)`: `"1-3,7"` تصبح `[0, 1, 2, 6]`. المكرر مرة واحدة بترتيب المستخدم، و`ValueError` لأي جزء خاطئ أو خارج الملف.', 'Write `parse_pages(text, count)`: `"1-3,7"` becomes `[0, 1, 2, 6]`. A repeat counts once, in the order of the user, and any wrong part or page outside the file raises `ValueError`.'),
      'def parse_pages(text, count):\n    return [int(p) for p in text.split(",")]\n', { test: 'assert parse_pages("1-3,7", 8) == [0, 1, 2, 6]\nassert parse_pages("7, 1-2, 2", 8) == [6, 0, 1]\nassert parse_pages("8", 8) == [7]\nfor bad in ["0", "9", "6-9", "3-1", "a", "", "1,,2", "1-2-3"]:\n    try:\n        got = parse_pages(bad, 8)\n    except ValueError:\n        continue\n    raise AssertionError(f"{bad!r} gave {got}")' },
      [B('`re.fullmatch(r"(\\d+)(?:-(\\d+))?", part)`، والنهاية `m[2] or m[1]`.', '`re.fullmatch(r"(\\d+)(?:-(\\d+))?", part)`, with the end as `m[2] or m[1]`.'), B('`range(first - 1, last)`، ثم `list(dict.fromkeys(pages))`.', '`range(first - 1, last)`, then `list(dict.fromkeys(pages))`.')],
      'import re\n\ndef parse_pages(text, count):\n    pages = []\n    for part in text.replace(" ", "").split(","):\n        m = re.fullmatch(r"(\\d+)(?:-(\\d+))?", part)\n        if not m:\n            raise ValueError(f"wrong part: {part!r}")\n        first, last = int(m[1]), int(m[2] or m[1])\n        if not 1 <= first <= last <= count:\n            raise ValueError(f"outside 1 to {count}: {part}")\n        pages += range(first - 1, last)\n    return list(dict.fromkeys(pages))\n'),
    D(B('اكتب `natural(names)`: رتّب أسماء الملفات بالأعداد التي فيها، فيأتي `INV-7` قبل `INV-10`.', 'Write `natural(names)`: sort file names by the numbers in them, so that `INV-7` comes before `INV-10`.'),
      'def natural(names):\n    return sorted(names)\n', { test: 'got = natural(["INV-10.pdf", "INV-7.pdf", "INV-7b.pdf", "INV-100.pdf", "A-2.pdf"])\nassert got == ["A-2.pdf", "INV-7.pdf", "INV-7b.pdf", "INV-10.pdf", "INV-100.pdf"], str(got)' },
      [B('`re.split(r"(\\d+)", name)` تفصل الأعداد عن النص وتبقيها.', '`re.split(r"(\\d+)", name)` separates numbers from text and keeps them.'), B('حوّل القطع التي هي أعداد إلى `int`، والقائمة تُقارن قطعة بقطعة.', 'Turn the pieces that are digits into `int`; lists are compared piece by piece.')],
      'import re\n\ndef natural(names):\n    return sorted(names, key=lambda n: [int(p) if p.isdigit() else p for p in re.split(r"(\\d+)", n)])\n'),
    D(B('اكتب `fields(text)`: من نص فاتورة `{"number": ..., "total": Decimal}`. الرقم بعد `Invoice No:` أو `Invoice #`، والمبلغ بعد `Total` أو `Total due`. وإذا نقص حقل فارفع `ValueError` برسالة فيها اسمه.', 'Write `fields(text)`: from the text of an invoice, `{"number": ..., "total": Decimal}`. The number comes after `Invoice No:` or `Invoice #`, and the amount after `Total` or `Total due`. If a field is missing, raise `ValueError` with its name in the message.'),
      'import re\nfrom decimal import Decimal\n\ndef fields(text):\n    return {"number": re.search(r"INV-\\d+", text)[0], "total": Decimal("0")}\n', { test: 'assert fields("Invoice No: INV-7\\nTotal: 1,150.00 SAR") == {"number": "INV-7", "total": Decimal("1150.00")}\nassert fields("Invoice # INV-8\\nSubtotal 80.00\\nTotal due 92.00") == {"number": "INV-8", "total": Decimal("92.00")}\nfor text, name in [("Invoice # INV-8", "total"), ("Total: 5.00", "number"), ("", "number")]:\n    try:\n        fields(text)\n    except ValueError as e:\n        assert name in str(e), str(e)\n        continue\n    raise AssertionError(repr(text) + " passed")' },
      [B('`Subtotal` فيها `total`. حرف `T` الكبير أو `\\b` يفرقان بينهما.', '`Subtotal` has `total` in it. The capital `T`, or `\\b`, tells them apart.'), B('`r"\\bTotal(?: due)?:?\\s+([\\d,]+\\.\\d\\d)"`', '`r"\\bTotal(?: due)?:?\\s+([\\d,]+\\.\\d\\d)"`')],
      'import re\nfrom decimal import Decimal\n\nPATTERNS = {"number": r"Invoice\\s*(?:No:|#)\\s*([A-Z]+-\\d+)", "total": r"\\bTotal(?: due)?:?\\s+([\\d,]+\\.\\d\\d)"}\n\ndef fields(text):\n    out = {}\n    for name, pattern in PATTERNS.items():\n        m = re.search(pattern, text)\n        if m is None:\n            raise ValueError(f"missing: {name}")\n        out[name] = m[1]\n    out["total"] = Decimal(out["total"].replace(",", ""))\n    return out\n'),
    D(B('اكتب `split_plan(count, size)`: لتقسيم ملف إلى أجزاء من `size` صفحات. أعد أزواج `(البداية، النهاية)` كما تأخذها `pages=(0, 3)`.', 'Write `split_plan(count, size)`: for splitting a file into parts of `size` pages. Return pairs `(start, end)`, as `pages=(0, 3)` takes them.'),
      'def split_plan(count, size):\n    return [(0, count)]\n', { test: 'assert split_plan(10, 4) == [(0, 4), (4, 8), (8, 10)], str(split_plan(10, 4))\nassert split_plan(4, 4) == [(0, 4)]\nassert split_plan(0, 4) == []\nassert split_plan(3, 1) == [(0, 1), (1, 2), (2, 3)]' },
      [B('`range(0, count, size)` تعطي البدايات.', '`range(0, count, size)` gives the starts.'), B('النهاية `min(start + size, count)`.', 'The end is `min(start + size, count)`.')],
      'def split_plan(count, size):\n    return [(start, min(start + size, count)) for start in range(0, count, size)]\n'),
    D(B('اكتب `triage(texts)`: قاموس من اسم الملف إلى نص صفحاته (قائمة). أعد قاموساً: `"text"` إذا كان في كل الصفحات نص، و`"scan"` إذا لم يوجد في أي صفحة، و`"mixed"` فيما عدا ذلك. المسافات وحدها ليست نصاً.', 'Write `triage(texts)`: a dictionary from a file name to the texts of its pages (a list). Return a dictionary: `"text"` if every page has text, `"scan"` if none has, and `"mixed"` otherwise. Spaces alone are not text.'),
      'def triage(texts):\n    return {name: "text" for name in texts}\n', { test: 'got = triage({"a": ["x", "y"], "b": ["", "  \\n"], "c": ["x", ""], "d": []})\nassert got == {"a": "text", "b": "scan", "c": "mixed", "d": "scan"}, str(got)' },
      [B('`any` أولاً: إذا لم يوجد نص فهو `scan`، ومنه الملف بلا صفحات.', '`any` first: with no text it is a `scan`, a file with no pages included.'), B('`has = [bool(p.strip()) for p in pages]`', '`has = [bool(p.strip()) for p in pages]`')],
      'def triage(texts):\n    out = {}\n    for name, pages in texts.items():\n        has = [bool(p.strip()) for p in pages]\n        out[name] = "scan" if not any(has) else "text" if all(has) else "mixed"\n    return out\n')
  ],
  code: [
    C(B('ختم رقم الصفحة على ملف مدموج', 'Stamp page numbers on a merged file'),
      `import io
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas

def number_pages(src, dst):
    writer = PdfWriter(clone_from=src)
    total = len(writer.pages)
    for i, page in enumerate(writer.pages, start=1):
        width, height = float(page.mediabox.width), float(page.mediabox.height)
        buffer = io.BytesIO()                               # a one-page PDF in memory
        c = canvas.Canvas(buffer, pagesize=(width, height))
        c.setFont("Helvetica", 9)
        c.drawCentredString(width / 2, 20, f"{i} / {total}")
        c.save()
        page.merge_page(PdfReader(buffer).pages[0])         # put it on top
    writer.write(dst)

number_pages("month.pdf", "month_numbered.pdf")
for page in PdfReader("month_numbered.pdf").pages:
    print(page.extract_text().split("\\n"))

# prints
# ['INV-7 page 1', '1 / 4', '']
# ['INV-8 page 1', '2 / 4', '']
# ['INV-8 page 2', '3 / 4', '']
# ['INV-10 page 1', '4 / 4', '']`, {}),
    C(B('البحث عن كلمة في كل ملفات PDF', 'Search for a word in every PDF'),
      `import logging
import sys
from pathlib import Path
from pypdf import PdfReader
from pypdf.errors import PyPdfError

logging.getLogger("pypdf").setLevel(logging.CRITICAL)

def search(folder, word):
    unread = []
    for path in sorted(Path(folder).rglob("*.pdf")):
        try:
            for number, page in enumerate(PdfReader(path).pages, start=1):
                for line in page.extract_text().splitlines():
                    if word.casefold() in line.casefold():
                        print(f"{path.name}, page {number}: {line.strip()}")
        except PyPdfError as e:                             # damaged, empty or with a password
            unread.append(f"{path.name} ({type(e).__name__})")
    print("not read:", ", ".join(unread) or "none")

search(sys.argv[2] if len(sys.argv) > 2 else "pdf", sys.argv[1] if len(sys.argv) > 1 else "total")

# prints
# INV-7.pdf, page 1: Total: 1,150.00 SAR
# INV-8.pdf, page 1: Total due 92.00 SAR
# not read: broken.pdf (PdfStreamError), empty.pdf (EmptyFileError), locked.pdf (FileNotDecryptedError)`, {})
  ],
  words: [
    W('PDF', 'ملف صُمم ليظهر ويُطبع بالشكل نفسه في كل جهاز', 'a file made to look and print the same on every machine', 'invoice.pdf'),
    W('pypdf', 'مكتبة تقرأ ملفات PDF وتدمجها وتقسمها', 'a library that reads, merges and splits PDF files', 'from pypdf import PdfReader'),
    W('extract_text', 'تعيد النص الموجود في الصفحة، إن وُجد', 'returns the text that is in the page, if there is any', 'page.extract_text()'),
    W('OCR', 'التعرف على الحروف من صورتها', 'knowing letters from an image of them', 'scan.pdf -> text'),
    W('PdfWriter', 'يجمع الصفحات ويكتبها في ملف جديد', 'gathers pages and writes them to a new file', 'writer.append("a.pdf")'),
    W('page range', 'صفحات يكتبها المستخدم بشكل قصير', 'pages that a user types in a short form', '1-3,7'),
    W('natural sort', 'ترتيب يعرف أن 7 قبل 10', 'an order that knows 7 comes before 10', 'INV-7, INV-10'),
    W('document metadata', 'بيانات عن الملف نفسه: العنوان والكاتب والتاريخ', 'data about the file itself: title, author, date', 'reader.metadata.title')
  ],
  read: [
    R('pypdf: Extract Text', 'https://pypdf.readthedocs.io/en/stable/user/extract-text.html', 'اقرأ القسم الذي يشرح لماذا استخراج النص صعب.', 'Read the part that explains why extracting text is hard.'),
    R('pypdf: Merging PDF files', 'https://pypdf.readthedocs.io/en/stable/user/merging-pdfs.html', 'كل طرق الدمج، مع أمثلة قصيرة.', 'Every way of merging, with short examples.')
  ],
  challenge: B('اكتب `inbox_sort.py`: يقرأ كل PDF في مجلد، ويعرف نوعه من كلماته (فاتورة، عرض سعر، كشف حساب)، وينقله إلى مجلد نوعه باسم فيه الرقم والتاريخ. وما لم يُعرف يبقى مكانه مع سببه في ملف نصي.',
    'Write `inbox_sort.py`: it reads each PDF in a folder, knows its kind from its words (invoice, price offer, statement), and moves it to the folder of its kind with a name that has the number and the date. What is not known stays in its place, with the reason in a text file.'),
  quiz: [
    Q(B('`extract_text()` أعادت نصاً فارغاً، والصفحة فيها كلام تراه. لماذا؟', '`extract_text()` returned an empty text, and you see words on the page. Why?'), [B('الصفحة صورة من ماسح ضوئي', 'The page is an image from a scanner'), B('الملف كبير جداً على المكتبة', 'The file is too big for the library'), B('النص مكتوب بخط كبير', 'The text is written in a big font'), B('الصفحة هي الأولى، والعدّ من واحد', 'It is the first page, counted from one')], B('لا حروف في الملف، بل نقاط ملونة. تحتاج إلى OCR ثم مراجعة.', 'There are no letters in the file, only coloured dots. You need OCR and then a review.')),
    T(B('اكتب التعبير الذي يعطي الصفحة الأولى من `reader`.', 'Write the expression that gives the first page of `reader`.'), ['reader.pages[0]', 'reader.get_page(0)'], B('الصفحات قائمة تبدأ من صفر، مثل كل قوائم بايثون.', 'The pages are a list that starts from zero, like every list in Python.'), { sp: 0 }),
    Q(B('كيف تأخذ الصفحات من 1 إلى 3 من `a.pdf` عند الدمج؟', 'How do you take pages 1 to 3 of `a.pdf` when merging?'), ['w.append("a.pdf", pages=(0, 3))', 'w.append("a.pdf", pages=(1, 3))', 'w.append("a.pdf", pages="1-3")', 'w.append("a.pdf")[1:3]'], B('كما في `range`: البداية من صفر، والنهاية لا تدخل.', 'As in `range`: the start is from zero and the end is not included.')),
    Q(B('`sorted` وضعت `INV-10.pdf` قبل `INV-7.pdf`. ما السبب؟', '`sorted` put `INV-10.pdf` before `INV-7.pdf`. Why?'), [B('تقارن الحروف: `1` قبل `7`', 'It compares characters: `1` before `7`'), B('ترتب حسب تاريخ إنشاء الملف', 'It sorts by the date the file was made'), B('ترتب من الأكبر إلى الأصغر', 'It sorts from the biggest down'), B('حجم الملف الأول أصغر', 'The first file is smaller in size')], B('خذ العدد من الاسم واجعله `int` في مفتاح الترتيب.', 'Take the number out of the name and make it an `int` in the sorting key.')),
    Q(B('مستخدم كتب الصفحات `6-9` والملف 8 صفحات. ما أفضل رد؟', 'A user typed pages `6-9` and the file has 8. What is the best answer?'), [B('رسالة: الملف من 1 إلى 8', 'A message: the file has 1 to 8'), B('تأخذ 6 إلى 8 ولا تقول شيئاً', 'Take 6 to 8 and say nothing'), B('خطأ `IndexError` من المكتبة', 'An `IndexError` from the library'), B('تكرر الصفحة الأخيرة مرتين', 'Repeat the last page twice')], B('ربما فتح الملف الخطأ. الصمت يخفي ذلك عنه.', 'They may have opened the wrong file. Silence would hide that from them.')),
    T(B('ما الخاصية في `PdfReader` التي تخبرك أن الملف له كلمة مرور؟', 'Which property of `PdfReader` tells you that a file has a password?'), ['is_encrypted', 'reader.is_encrypted'], B('ثم `decrypt("...")`، وتعيد صفراً إذا كانت الكلمة خاطئة.', 'Then `decrypt("...")`, which returns zero if the password is wrong.')),
    Q(B('كتبت النمط على ما تراه في الصفحة، ولم يطابق. ما أول خطوة؟', 'You wrote the pattern by what you see on the page, and it did not match. What is the first step?'), [B('تطبع ناتج `extract_text()`', 'Print the result of `extract_text()`'), B('تكبر حجم الخط في الملف', 'Make the font of the file bigger'), B('تضيف `re.I` إلى النمط', 'Add `re.I` to the pattern'), B('تحول الملف إلى صورة', 'Turn the file into an image')], B('الترتيب والمسافات في النص المستخرج تختلف عن الشكل المطبوع.', 'The order and the spaces of the extracted text differ from the printed look.')),
    Q(B('الصافي 100 والضريبة 15 والإجمالي المقروء 151. ماذا تفعل؟', 'The net is 100, the VAT 15, and the total read is 151. What do you do?'), [B('تضع الفاتورة في المراجعة', 'Put the invoice in the review list'), B('تصحح الإجمالي إلى 115 بنفسك', 'Correct the total to 115 yourself'), B('تأخذ 151 لأنه المكتوب', 'Take 151, as it is what is written'), B('تحذف الفاتورة من الجدول', 'Delete the invoice from the table')], B('رقم واحد من الثلاثة قُرئ خطأً، ولا تعرف أيها.', 'One of the three was read wrongly, and you do not know which.')),
    O(B('رتّب استخراج بيانات من فواتير PDF.', 'Put in order the taking of data from PDF invoices.'), [B('اطبع النص المستخرج من عينة', 'Print the extracted text of a sample'), B('اكتب نمطاً لكل حقل', 'Write a pattern for each field'), B('شغّله على كل الملفات', 'Run it on all of the files'), B('افحص الصافي والضريبة والإجمالي', 'Check the net, VAT and total'), B('راجع ما لم يُقرأ', 'Review what was not read')], B('العينة أولاً، لأن النمط يُكتب على ما خرج فعلاً.', 'The sample comes first, as a pattern is written on what really came out.'))
  ]
};
