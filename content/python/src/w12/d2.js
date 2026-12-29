// Python week 12, day 2 — Word with python-docx: paragraphs and runs, tables, templates with split placeholders, one letter for each customer, Arabic.
// Checked 2026-12-29 on Python 3.14 with python-docx 1.2.0; the files were opened in Word 16.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('Word: تقارير ورسائل من قالب', 'Word: reports, and letters from a template'),
  goal: B('تكتب مستند Word منسقاً، وتحول أي قائمة إلى جدول، وتملأ قالباً صممه غيرك لكل عميل، وتتأكد أن خانة لم تبق فارغة.',
    'Write a formatted Word document, turn any list into a table, fill a template that somebody else designed for each customer, and make sure that no blank was left.'),
  learn: [
    L(B('مستند من الصفر', 'A document from nothing'),
      B('المكتبة اسمها عند التثبيت `python-docx`، وعند الاستيراد `docx`.\n\n- `doc = Document()` مستند جديد، و`doc.save("report.docx")` يحفظه.\n- `doc.add_heading("Title", level=1)` عنوان بمستوى.\n- `doc.add_paragraph("...", style="List Bullet")` فقرة، بنمط من أنماط Word.\n- `doc.add_picture("logo.png", width=Cm(3))` صورة.\n\nوالفقرة مكونة من قطع اسمها **runs**. كل قطعة لها تنسيقها:\n\n```\np = doc.add_paragraph("Total: ")\np.add_run("1,150 SAR").bold = True\n```\n\nاستعمل **الأنماط** (styles) بدلاً من تلوين كل فقرة بيدك: من يستلم الملف يغير شكل كل العناوين مرة واحدة، ويصنع Word فهرساً منها.\n\nوالمكتبة تعمل مع `docx` فقط. ملف `doc` القديم احفظه من Word بالشكل الجديد أولاً.',
        'The library is called `python-docx` when you install it, and `docx` when you import it.\n\n- `doc = Document()` is a new document, and `doc.save("report.docx")` saves it.\n- `doc.add_heading("Title", level=1)` is a heading with a level.\n- `doc.add_paragraph("...", style="List Bullet")` is a paragraph in one of the styles of Word.\n- `doc.add_picture("logo.png", width=Cm(3))` is a picture.\n\nA paragraph is made of pieces called **runs**. Each run has its own format:\n\n```\np = doc.add_paragraph("Total: ")\np.add_run("1,150 SAR").bold = True\n```\n\nUse **styles** and do not colour each paragraph by hand: whoever receives the file changes the look of all the headings at once, and Word makes a table of contents from them.\n\nThe library works only with `docx`. Save an old `doc` file from Word in the new form first.'),
      `from docx import Document
from docx.shared import Pt, RGBColor

doc = Document()
doc.styles["Normal"].font.name = "Arial"
doc.styles["Normal"].font.size = Pt(11)

doc.add_heading("Sales report, November 2026", level=1)
p = doc.add_paragraph("Total revenue: ")
run = p.add_run("178,660.50 SAR")
run.bold = True
run.font.color.rgb = RGBColor(0x1F, 0x6F, 0x54)
doc.add_heading("To do", level=2)
for task in ["Call the Hail branch", "Send the invoices"]:
    doc.add_paragraph(task, style="List Bullet")
doc.save("report.docx")

for p in Document("report.docx").paragraphs:
    print(f"{p.style.name:<12} {[r.text for r in p.runs]}")

# prints
# Heading 1    ['Sales report, November 2026']
# Normal       ['Total revenue: ', '178,660.50 SAR']
# Heading 2    ['To do']
# List Bullet  ['Call the Hail branch']
# List Bullet  ['Send the invoices']`),
    L(B('جدول من أي قائمة', 'A table from any list'),
      B('`doc.add_table(rows=1, cols=3)` تصنع جدولاً فيه صف العناوين، ثم `table.add_row().cells` لكل سجل. و`table.style = "Table Grid"` يضع الحدود: دون نمط لا يظهر أي خط.\n\nثلاثة تفاصيل:\n\n- الخلية تقبل نصاً فقط: `cell.text = f"{x:,.2f}"`. هنا التنسيق نص، بخلاف Excel، لأن Word لا يحسب.\n- الأعداد إلى اليمين حتى تقع المنازل تحت بعضها.\n- **تكرار العناوين** في كل صفحة للجدول الطويل يحتاج إلى خاصية ليست في واجهة المكتبة، فنضيفها إلى XML مباشرة. انسخ الدالة كما هي.\n\nولماذا XML؟ ملف `docx` هو zip فيه ملفات XML، مثل xlsx. والمكتبة تفتح لك هذا الباب بـ `_tr` و`_p` و`_tc` عندما لا تكفي واجهتها.',
        '`doc.add_table(rows=1, cols=3)` makes a table with the header row, then `table.add_row().cells` for each record. `table.style = "Table Grid"` puts the borders in: with no style no line shows.\n\nThree details:\n\n- A cell takes only text: `cell.text = f"{x:,.2f}"`. Here the format is text, unlike Excel, as Word does no sums.\n- Numbers go to the right, so that the digits stand under each other.\n- **Repeating the header** on each page of a long table needs a setting that the library does not offer, so we add it to the XML directly. Copy the function as it is.\n\nWhy XML? A `docx` file is a zip with XML files in it, like an xlsx. The library opens this door for you, with `_tr`, `_p` and `_tc`, for when its own functions are not enough.'),
      `from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement

def add_table(doc, rows, numeric=()):
    """rows: dictionaries with the same keys."""
    names = list(rows[0])
    table = doc.add_table(rows=1, cols=len(names))
    table.style = "Table Grid"
    for cell, name in zip(table.rows[0].cells, names):
        cell.text = ""
        cell.paragraphs[0].add_run(name.capitalize()).bold = True
    table.rows[0]._tr.get_or_add_trPr().append(OxmlElement("w:tblHeader"))      # repeat on each page
    for r in rows:
        for cell, name in zip(table.add_row().cells, names):
            cell.text = f"{r[name]:,.2f}" if name in numeric else str(r[name])
            if name in numeric:
                cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.RIGHT
    return table

doc = Document()
doc.add_heading("Branches", level=1)
add_table(doc, [{"city": "Riyadh", "orders": 42, "revenue": 128500.5},
                {"city": "Abha", "orders": 7, "revenue": 9950}], numeric={"revenue"})
doc.save("table.docx")
for row in Document("table.docx").tables[0].rows:
    print([c.text for c in row.cells])

# prints
# ['City', 'Orders', 'Revenue']
# ['Riyadh', '42', '128,500.50']
# ['Abha', '7', '9,950.00']`),
    L(B('ملء قالب، والفخ الذي يقع فيه الجميع', 'Filling a template, and the trap that catches everybody'),
      B('الطريقة الأفضل للعقود والرسائل: يصمم صاحب العمل المستند في Word، ويضع خانات مثل `{{name}}`. والبرنامج يبدلها ويحفظ نسخة.\n\n**الفخ:** Word يقسم النص إلى runs كما يشاء، بسبب تصحيح إملائي أو توقف في الكتابة. فقد تكون `{{name}}` ثلاث قطع: `{{na` و`me` و`}}`. والبحث في كل run وحده لا يجدها، ولا يظهر خطأ، ويصل العقد إلى العميل وفيه `{{name}}`.\n\nالحل: ابحث في `p.text`، وهو نص الفقرة كلها. فإذا وجدت خانة فضع النص الجديد في أول run، وفرغ الباقي. الثمن: الفقرة كلها تأخذ تنسيق أول قطعة. لذلك اجعل الخانة المهمة في فقرة وحدها، أو في خلية جدول.\n\nولا تنس أن الخانات قد تكون في الجداول، وفي رأس الصفحة وتذييلها.',
        'The best way for contracts and letters: the owner of the work designs the document in Word and puts in blanks such as `{{name}}`. The program replaces them and saves a copy.\n\n**The trap:** Word cuts text into runs as it likes, because of a spelling correction or a pause in the typing. So `{{name}}` may be three pieces: `{{na`, `me` and `}}`. Searching in each run by itself does not find it, no error shows, and the contract reaches the customer with `{{name}}` in it.\n\nThe cure: search in `p.text`, the text of the whole paragraph. When you find a blank, put the new text in the first run and empty the rest. The price is that the whole paragraph takes the format of its first piece. So keep an important blank in a paragraph of its own, or in a table cell.\n\nDo not forget that blanks may be in tables, and in the header and footer of the page.'),
      `import re
from docx import Document

BLANK = re.compile(r"\\{\\{\\s*(\\w+)\\s*\\}\\}")

doc = Document()                                    # stands for a template that a person typed in Word
p = doc.add_paragraph("Dear ")
for piece in ["{{na", "me", "}}", ","]:
    p.add_run(piece)
doc.add_paragraph("Your invoice {{number}} of {{ amount }} SAR is due on {{day}}.")
doc.add_table(rows=1, cols=2).rows[0].cells[1].text = "{{number}}"
doc.sections[0].footer.paragraphs[0].text = "Sent to {{name}}"
doc.save("template.docx")

def paragraphs(doc):
    """Every paragraph: in the body, in tables, and in the header and footer."""
    yield from doc.paragraphs
    for table in doc.tables:
        for row in table.rows:
            for cell in row.cells:
                yield from cell.paragraphs
    for section in doc.sections:
        yield from section.header.paragraphs
        yield from section.footer.paragraphs

def fill(template, values, out):
    doc = Document(template)
    missing = set()
    for p in paragraphs(doc):
        if not BLANK.search(p.text):
            continue
        missing |= set(BLANK.findall(p.text)) - values.keys()
        new = BLANK.sub(lambda m: str(values.get(m[1], m[0])), p.text)
        p.runs[0].text = new
        for run in p.runs[1:]:
            run.text = ""
    if missing:
        raise ValueError(f"no value for {sorted(missing)}")        # before saving
    doc.save(out)

naive = Document("template.docx").paragraphs[0]
print("in one run?", any("{{name}}" in r.text for r in naive.runs), "| in the paragraph?", "{{name}}" in naive.text)
fill("template.docx", {"name": "Sara", "number": "INV-7", "amount": "1,150.00", "day": "2026-12-01"}, "sara.docx")
print([p.text for p in paragraphs(Document("sara.docx")) if p.text])
try:
    fill("template.docx", {"name": "Omar"}, "omar.docx")
except ValueError as e:
    print("ValueError:", e)

# prints
# in one run? False | in the paragraph? True
# ['Dear Sara,', 'Your invoice INV-7 of 1,150.00 SAR is due on 2026-12-01.', 'INV-7', 'Sent to Sara']
# ValueError: no value for ['amount', 'day', 'number']`),
    L(B('رسالة لكل عميل', 'A letter for each customer'),
      B('الآن حلقة: جدول عملاء من CSV أو Excel، وقالب واحد، ومستند لكل صف.\n\nما يفرق بين تجربة وأداة تستعمل كل شهر:\n\n- **افحص القيم قبل أن تكتب أي ملف.** إذا كان صف واحد ينقصه المبلغ، فلا تكتشف ذلك بعد 80 رسالة.\n- **نسق القيم في مكان واحد:** المبلغ `1,150.00`، والتاريخ بالشكل المتفق عليه. القالب لا يعرف التنسيق.\n- **اسم ملف آمن** فيه رقم العميل، لأن الأسماء تتكرر.\n- **تقرير في النهاية:** كم كُتب، وما لم يُكتب ولماذا.\n\nوالمثال هنا يعمل بنص عادي و`string.Template` المدمجة، لأن الأفكار هي نفسها. `substitute` ترفع `KeyError` إذا نقصت قيمة، و`safe_substitute` تترك الخانة كما هي بصمت: استعملها للمعاينة فقط.',
        'Now a loop: a table of customers from CSV or Excel, one template, and a document for each row.\n\nWhat separates a trial from a tool that is used every month:\n\n- **Check the values before you write any file.** If one row lacks its amount, do not find that out after 80 letters.\n- **Format the values in one place:** the amount as `1,150.00`, the date in the agreed form. The template knows nothing of formats.\n- **A safe file name** with the customer number, as names repeat.\n- **A report at the end:** how many were written, and what was not and why.\n\nThe example here works with plain text and the built-in `string.Template`, as the ideas are the same. `substitute` raises a `KeyError` if a value is missing, and `safe_substitute` leaves the blank as it is, in silence: use that one only for a preview.'),
      `import re
from datetime import date
from decimal import Decimal, InvalidOperation
from pathlib import Path
from string import Template

letter = Template("Dear $name,\\nInvoice $number of $amount SAR is due on $day.\\n")
rows = [
    {"id": "17", "name": "Sara Ali", "number": "INV-7", "amount": "1150", "due": "2026-12-01"},
    {"id": "18", "name": "Omar/Hail", "number": "INV-8", "amount": "", "due": "2026-12-01"},
    {"id": "19", "name": "Sara Ali", "number": "INV-9", "amount": "92.5", "due": "2026-12-03"},
]

def values_of(row):
    """Checked and formatted; ValueError with the name of the field."""
    try:
        amount = f"{Decimal(row['amount']):,.2f}"
    except InvalidOperation:
        raise ValueError(f"amount is {row['amount']!r}") from None
    day = date.fromisoformat(row["due"])
    return {"name": row["name"], "number": row["number"], "amount": amount, "day": f"{day:%d %B %Y}"}

ready, refused = [], []
for row in rows:                                    # first pass: check everything
    try:
        name = re.sub(r"[^\\w-]+", "_", f"{row['id']}_{row['name']}") + ".txt"
        ready.append((name, values_of(row)))
    except ValueError as e:
        refused.append((row["id"], str(e)))

out = Path("letters")
out.mkdir(exist_ok=True)
for name, values in ready:                          # second pass: write
    (out / name).write_text(letter.substitute(values), encoding="utf-8")
print("written:", [name for name, _ in ready])
print("refused:", refused)
print((out / ready[0][0]).read_text(encoding="utf-8"))
print(letter.safe_substitute(name="Huda"))`, null, { run: 1 }),
    L(B('مستند عربي', 'An Arabic document'),
      B('نص عربي في مستند جديد يظهر، لكن الفقرة تبدأ من اليسار، والنقطة في آخر الجملة تقفز إلى الجهة الأخرى. تحتاج إلى خاصيتين في XML:\n\n- `w:bidi` على **الفقرة**: اتجاهها من اليمين إلى اليسار.\n- `w:rtl` على كل **run**: ليأخذ الخط والحجم الخاصين بالعربية.\n\nوللجدول `w:bidiVisual`: العمود الأول على اليمين.\n\nوالطريقة الأسهل من هذا كله: **صمم القالب بالعربية في Word نفسه**. الاتجاه والخط محفوظان فيه، وبرنامجك يبدل الخانات فقط. اكتب مستنداً عربياً من الصفر فقط عندما لا يوجد قالب.\n\nوفي الحالتين افتح أول ملف بعينك قبل أن ترسل المئة.',
        'Arabic text shows in a new document, but the paragraph starts from the left, and the full stop jumps to the other side. You need two settings in the XML:\n\n- `w:bidi` on the **paragraph**: its direction is right to left.\n- `w:rtl` on each **run**: so that it takes the font and size meant for Arabic.\n\nFor a table there is `w:bidiVisual`: the first column is on the right.\n\nThere is an easier way than all of this: **design the template in Arabic in Word itself**. The direction and font are saved in it, and your program only replaces the blanks. Write an Arabic document from nothing only when there is no template.\n\nIn both cases, open the first file and look at it before you send the hundred.'),
      `from docx import Document
from docx.oxml import OxmlElement
from docx.shared import Pt

def rtl(paragraph):
    """Right-to-left paragraph; call it after the runs were added."""
    paragraph._p.get_or_add_pPr().append(OxmlElement("w:bidi"))
    for run in paragraph.runs:
        run._r.get_or_add_rPr().append(OxmlElement("w:rtl"))
    return paragraph

doc = Document()
rtl(doc.add_heading("فاتورة رقم 7", level=1))
rtl(doc.add_paragraph("السيدة سارة، المبلغ المطلوب 1,150.00 ريال."))
table = doc.add_table(rows=2, cols=2)
table.style = "Table Grid"
table._tbl.tblPr.append(OxmlElement("w:bidiVisual"))
for cell, text in zip([c for row in table.rows for c in row.cells], ["الصنف", "المبلغ", "حقيبة", "1,000.00"]):
    cell.text = text
    rtl(cell.paragraphs[0])
doc.save("arabic.docx")

xml = Document("arabic.docx").paragraphs[1]._p.xml
print("bidi" in xml, "w:rtl" in xml, len(Document("arabic.docx").tables))

# prints
# True True 1`)
  ],
  practice: [
    P('شغّل المثال الأول وافتح `report.docx`، ثم غيّر نمط `Heading 1` في Word.', 'Run the first example, open `report.docx`, then change the style `Heading 1` in Word.', 'كل العناوين من هذا المستوى تتغير معاً.', 'All the headings of this level change together.'),
    P('غيّر امتداد نسخة من `report.docx` إلى `.zip` وافتحها.', 'Change the ending of a copy of `report.docx` to `.zip` and open it.', 'ملفات XML، ومنها `word/document.xml` وفيه نصك.', 'XML files, one of them `word/document.xml`, with your text in it.'),
    P('اصنع قالباً في Word بيدك فيه `{{name}}` و`{{amount}}`، واطبع runs كل فقرة.', 'Make a template in Word by hand with `{{name}}` and `{{amount}}`, and print the runs of each paragraph.', 'قد تجد الخانة مقسمة. عدّل حرفاً في وسطها وجرّب مرة ثانية.', 'You may find a blank cut in pieces. Change a letter in the middle of one and try again.'),
    P('ضع خانة داخل جملة نصفها غامق، ثم املأ القالب.', 'Put a blank in a sentence that is half bold, then fill the template.', 'الجملة كلها أخذت تنسيق أول قطعة. انقل الخانة إلى خلية وحدها.', 'The whole sentence took the format of the first piece. Move the blank to a cell of its own.'),
    P('اصنع القالب نفسه بالعربية في Word، واملأه بدالة `fill`.', 'Make the same template in Arabic in Word and fill it with `fill`.', 'الاتجاه سليم دون `rtl()`، لأنه محفوظ في القالب.', 'The direction is right without `rtl()`, as it is saved in the template.'),
    P('أضف 60 صفاً إلى جدول `add_table` وانظر إلى الصفحة الثانية.', 'Add 60 rows to the table of `add_table` and look at the second page.', 'صف العناوين يظهر في أول كل صفحة.', 'The header row shows at the top of each page.')
  ],
  drills: [
    D(B('اكتب `fill(text, values)`: يبدل كل `{{ name }}`، بمسافات أو دونها. وإذا نقصت قيم فارفع `ValueError` فيها كل الأسماء الناقصة مرتبة، لا أولها فقط.', 'Write `fill(text, values)`: it replaces each `{{ name }}`, with spaces or without. If values are missing, raise a `ValueError` with all of the missing names sorted, and not only the first.'),
      'def fill(text, values):\n    for k, v in values.items():\n        text = text.replace("{{" + k + "}}", v)\n    return text\n', { test: 'assert fill("Dear {{name}}, {{ total }} SAR {{name}}", {"name": "Sara", "total": 5}) == "Dear Sara, 5 SAR Sara"\ntry:\n    fill("{{b}} {{a}} {{c}}", {"c": 1})\nexcept ValueError as e:\n    assert "a" in str(e) and "b" in str(e) and str(e).index("a") >= 0, str(e)\nelse:\n    raise AssertionError("missing values passed")\nassert fill("no blanks", {}) == "no blanks"' },
      [B('`re.findall(r"\\{\\{\\s*(\\w+)\\s*\\}\\}", text)` تعطي أسماء الخانات.', '`re.findall(r"\\{\\{\\s*(\\w+)\\s*\\}\\}", text)` gives the names of the blanks.'), B('`sorted(set(names) - values.keys())`، ثم `re.sub` بدالة.', '`sorted(set(names) - values.keys())`, then `re.sub` with a function.')],
      'import re\n\nBLANK = re.compile(r"\\{\\{\\s*(\\w+)\\s*\\}\\}")\n\ndef fill(text, values):\n    missing = sorted(set(BLANK.findall(text)) - values.keys())\n    if missing:\n        raise ValueError(f"no value for {missing}")\n    return BLANK.sub(lambda m: str(values[m[1]]), text)\n'),
    D(B('الفقرة هنا قائمة نصوص هي runs. اكتب `fill_runs(runs, values)`: إذا كان في الفقرة كلها خانة، فالنص الجديد في الأول والباقي نصوص فارغة. وإذا لم توجد خانة فالقائمة كما هي.', 'A paragraph here is a list of texts, its runs. Write `fill_runs(runs, values)`: if the whole paragraph has a blank, the new text goes in the first and the rest become empty texts. If there is no blank, the list stays as it is.'),
      'def fill_runs(runs, values):\n    return [r.replace("{{name}}", values["name"]) for r in runs]\n', { test: 'assert fill_runs(["Dear ", "{{na", "me", "}}", "!"], {"name": "Sara"}) == ["Dear Sara!", "", "", "", ""]\nassert fill_runs(["No ", "blank"], {"name": "Sara"}) == ["No ", "blank"]\nassert fill_runs([], {}) == []' },
      [B('`"".join(runs)` هو نص الفقرة.', '`"".join(runs)` is the text of the paragraph.'), B('`[new] + [""] * (len(runs) - 1)`', '`[new] + [""] * (len(runs) - 1)`')],
      'import re\n\ndef fill_runs(runs, values):\n    text = "".join(runs)\n    new = re.sub(r"\\{\\{\\s*(\\w+)\\s*\\}\\}", lambda m: str(values[m[1]]), text)\n    if new == text:\n        return runs\n    return [new] + [""] * (len(runs) - 1)\n'),
    D(B('اكتب `leftovers(paragraphs)`: قائمة نصوص الفقرات بعد الملء. أعد كل ما يشبه خانة بقيت: `{{...}}`، وأيضاً `{{` أو `}}` وحدها، مع رقم الفقرة من 1.', 'Write `leftovers(paragraphs)`: a list of paragraph texts after filling. Return all that looks like a blank that stayed: `{{...}}`, and also a lone `{{` or `}}`, with the paragraph number from 1.'),
      'def leftovers(paragraphs):\n    return []\n', { test: 'got = leftovers(["Dear Sara", "Total {{amount}} {{ vat }}", "cut {{day", "end }}", "{one}"])\nassert got == [(2, "{{amount}}"), (2, "{{ vat }}"), (3, "{{"), (4, "}}")], str(got)' },
      [B('ضع الشكل الكامل أولاً في البدائل: `\\{\\{.*?\\}\\}|\\{\\{|\\}\\}`.', 'Put the full form first among the choices: `\\{\\{.*?\\}\\}|\\{\\{|\\}\\}`.'), B('`enumerate(paragraphs, start=1)` مع `re.findall`.', '`enumerate(paragraphs, start=1)` with `re.findall`.')],
      'import re\n\ndef leftovers(paragraphs):\n    return [(n, m) for n, text in enumerate(paragraphs, start=1)\n            for m in re.findall(r"\\{\\{.*?\\}\\}|\\{\\{|\\}\\}", text)]\n'),
    D(B('اكتب `outline(items)`: قائمة `(المستوى، العنوان)` كما تأتي من `Heading 1` و`Heading 2`. أعد أسطراً مرقمة: `1 Sales` و`1.1 Riyadh` و`2 Costs`.', 'Write `outline(items)`: a list of `(level, title)`, as they come from `Heading 1` and `Heading 2`. Return numbered lines: `1 Sales`, `1.1 Riyadh`, `2 Costs`.'),
      'def outline(items):\n    return [title for level, title in items]\n', { test: 'got = outline([(1, "Sales"), (2, "Riyadh"), (2, "Abha"), (3, "Pens"), (1, "Costs"), (2, "Rent")])\nassert got == ["1 Sales", "1.1 Riyadh", "1.2 Abha", "1.2.1 Pens", "2 Costs", "2.1 Rent"], str(got)' },
      [B('احتفظ بقائمة عدادات، واحد لكل مستوى.', 'Keep a list of counters, one for each level.'), B('عند عنوان بمستوى `n`: اقطع القائمة إلى `n`، وأكملها بأصفار، ثم زد الأخير.', 'At a heading of level `n`: cut the list to `n`, fill it up with zeros, then add one to the last.')],
      'def outline(items):\n    count, out = [], []\n    for level, title in items:\n        count = (count + [0] * level)[:level]\n        count[-1] += 1\n        out.append(".".join(map(str, count)) + " " + title)\n    return out\n'),
    D(B('اكتب `check_rows(rows)`: كل صف فيه `id` و`amount` و`email`. أعد `(السليمة، المشاكل)`. المشاكل قائمة `(id، قائمة أسماء الحقول الخاطئة)`: المبلغ يجب أن يكون عدداً موجباً، والبريد فيه `@` واحدة وبعدها نقطة.', 'Write `check_rows(rows)`: each row has `id`, `amount` and `email`. Return `(the good, the problems)`. The problems are a list of `(id, list of the wrong field names)`: the amount must be a positive number, and the email has one `@` with a dot after it.'),
      'def check_rows(rows):\n    return rows, []\n', { test: 'rows = [{"id": 1, "amount": "50.5", "email": "a@example.com"}, {"id": 2, "amount": "", "email": "a@b"}, {"id": 3, "amount": "-4", "email": "x@example.com"}]\ngood, bad = check_rows(rows)\nassert good == [rows[0]], str(good)\nassert bad == [(2, ["amount", "email"]), (3, ["amount"])], str(bad)' },
      [B('اجمع كل الأخطاء في الصف قبل أن تنتقل إلى الذي بعده.', 'Gather all the errors of a row before you go on to the next.'), B('`re.fullmatch(r"\\d+(\\.\\d+)?", amount)` ترفض الفارغ والسالب، ثم افحص أنه ليس صفراً.', '`re.fullmatch(r"\\d+(\\.\\d+)?", amount)` refuses empty and minus; then check that it is not zero.')],
      'import re\n\ndef check_rows(rows):\n    good, bad = [], []\n    for r in rows:\n        wrong = []\n        if not re.fullmatch(r"\\d+(\\.\\d+)?", r["amount"]) or float(r["amount"]) == 0:\n            wrong.append("amount")\n        if not re.fullmatch(r"[^@\\s]+@[^@\\s]+\\.[^@\\s]+", r["email"]):\n            wrong.append("email")\n        if wrong:\n            bad.append((r["id"], wrong))\n        else:\n            good.append(r)\n    return good, bad\n')
  ],
  code: [
    C(B('معرفة خانات أي قالب قبل ملئه', 'Know the blanks of any template before filling it'),
      `import re
import sys
from docx import Document

def blanks(path):
    """Where each blank is: body, table, header or footer. Blanks cut into pieces are found too."""
    doc = Document(path)
    parts = [("body", doc.paragraphs)]
    parts += [("table", c.paragraphs) for t in doc.tables for row in t.rows for c in row.cells]
    for s in doc.sections:
        parts += [("header", s.header.paragraphs), ("footer", s.footer.paragraphs)]
    found = {}
    for place, ps in parts:
        for p in ps:
            for name in re.findall(r"\\{\\{\\s*(\\w+)\\s*\\}\\}", p.text):
                whole = any(re.search(r"\\{\\{\\s*" + name + r"\\s*\\}\\}", r.text) for r in p.runs)
                found.setdefault(name, []).append(place if whole else place + " (cut into runs)")
    return found

for name, places in blanks(sys.argv[1] if len(sys.argv) > 1 else "template.docx").items():
    print(f"{name:<8} {', '.join(places)}")

# prints
# name     body (cut into runs), footer
# number   body, table
# amount   body
# day      body`, {}),
    C(B('من Word إلى نص عادي، ومعه الجداول', 'From Word to plain text, with its tables'),
      `from docx import Document
from docx.table import Table

def to_text(path):
    lines = []
    for block in Document(path).iter_inner_content():          # paragraphs and tables, in their real order
        if isinstance(block, Table):
            lines += [" | ".join(c.text.strip() for c in row.cells) for row in block.rows]
        elif block.text.strip():
            level = block.style.name.removeprefix("Heading ")
            lines.append("#" * int(level) + " " + block.text if level.isdigit() else block.text)
    return "\\n".join(lines)

print(to_text("report.docx"))
print(to_text("table.docx"))

# prints
# # Sales report, November 2026
# Total revenue: 178,660.50 SAR
# ## To do
# Call the Hail branch
# Send the invoices
# # Branches
# City | Orders | Revenue
# Riyadh | 42 | 128,500.50
# Abha | 7 | 9,950.00`, {})
  ],
  words: [
    W('python-docx', 'مكتبة تكتب ملفات `docx` وتقرؤها', 'a library that writes and reads `docx` files', 'from docx import Document'),
    W('paragraph', 'فقرة واحدة، وفيها قطعة أو أكثر', 'one paragraph, with one piece or more in it', 'doc.add_paragraph("...")'),
    W('run', 'قطعة من الفقرة لها تنسيق واحد', 'a piece of a paragraph with one format', 'p.add_run("1,150 SAR")'),
    W('paragraph style', 'تنسيق له اسم، تغيره مرة لكل المستند', 'a format with a name, changed once for the whole document', 'style="List Bullet"'),
    W('placeholder tag', 'خانة في القالب يبدلها البرنامج', 'a blank in a template that the program replaces', '{{name}}'),
    W('mail merge', 'مستند لكل صف في جدول من قالب واحد', 'a document for each row of a table, from one template', 'fill("letter.docx", row, out)'),
    W('string.Template', 'قالب نصي مدمج، وخاناته تبدأ بـ `$`', 'a built-in text template; its blanks start with `$`', 'Template("Dear $name")'),
    W('footer', 'النص المكرر في أسفل كل صفحة', 'the text repeated at the bottom of each page', 'doc.sections[0].footer')
  ],
  read: [
    R('python-docx: Quickstart', 'https://python-docx.readthedocs.io/en/latest/user/quickstart.html', 'كل الأساسيات في صفحة واحدة.', 'All the basics on one page.'),
    R('python-docx: Understanding Styles', 'https://python-docx.readthedocs.io/en/latest/user/styles-understanding.html', 'لماذا لا يظهر نمط غير موجود في الملف.', 'Why a style that is not in the file does not show.')
  ],
  challenge: B('اكتب `letters.py template.docx customers.xlsx`: يفحص أن كل خانة في القالب لها عمود في الجدول، ثم يفحص كل الصفوف، ثم يكتب رسالة لكل عميل، ويعيد فتح كل رسالة ليتأكد أن `{{` غير موجودة.',
    'Write `letters.py template.docx customers.xlsx`: it checks that each blank of the template has a column in the table, then checks all of the rows, then writes a letter for each customer, and opens each letter again to make sure that there is no `{{` in it.'),
  quiz: [
    T(B('المكتبة تُثبت باسم `python-docx`. اكتب سطر استيراد `Document` منها.', 'The library is installed as `python-docx`. Write the line that imports `Document` from it.'), ['from docx import Document'], B('اسم التثبيت واسم الاستيراد قد يختلفان، مثل `Pillow` و`PIL`.', 'The install name and the import name may differ, as with `Pillow` and `PIL`.')),
    Q(B('ما الـ run في فقرة Word؟', 'What is a run in a Word paragraph?'), [B('قطعة لها تنسيق واحد', 'A piece with one format'), B('سطر واحد على الشاشة', 'One line on the screen'), B('كلمة واحدة دائماً', 'Always one word'), B('تشغيل واحد للبرنامج', 'One start of the program')], B('الفقرة قطع متتالية، وكل قطعة لها خط ولون وسمك.', 'A paragraph is made of pieces, each with its font, colour and weight.')),
    Q(B('استبدلت `{{name}}` في كل run، وبقيت في بعض الملفات. لماذا؟', 'You replaced `{{name}}` in each run, and in some files it stayed. Why?'), [B('الخانة مقسمة بين عدة runs', 'The blank is cut between several runs'), B('`replace` تعمل مرة واحدة في الملف', '`replace` works once in a file'), B('Word يحمي الأقواس المزدوجة', 'Word protects double brackets'), B('الملف محفوظ بترميز قديم', 'The file has an old encoding')], B('ابحث في `p.text`، نص الفقرة كلها، ثم ضع الناتج في أول قطعة.', 'Search `p.text`, the text of the whole paragraph, then put the result in the first piece.')),
    Q(B('جدول من `add_table` يظهر بلا خطوط. ما الناقص؟', 'A table from `add_table` shows with no lines. What is missing?'), ['table.style = "Table Grid"', 'table.borders = True', 'doc.add_grid(table)', 'table.show()'], B('دون نمط، الجدول موجود والحدود غير ظاهرة.', 'With no style, the table is there and its borders do not show.')),
    Q(B('كيف تعرض مبلغاً في خلية جدول Word؟', 'How do you show an amount in the cell of a Word table?'), [B('نصاً منسقاً: `f"{x:,.2f}"`', 'As formatted text: `f"{x:,.2f}"`'), B('عدداً مع `number_format`', 'As a number with `number_format`'), B('معادلة تبدأ بـ `=`', 'As a formula that starts with `=`'), B('`Decimal` كما هو في `cell`', 'As a plain `Decimal` in `cell`')], B('`cell.text` تقبل النص فقط، وWord لا يحسب مثل Excel.', '`cell.text` takes only text, and Word does no sums as Excel does.')),
    T(B('أي دالة في `string.Template` ترفع خطأً عندما تنقص قيمة؟', 'Which method of `string.Template` raises an error when a value is missing?'), ['substitute', 'substitute()'], B('أما `safe_substitute` فتترك الخانة، وقد تصل إلى العميل.', '`safe_substitute` leaves the blank in, and it may reach the customer.')),
    Q(B('أسهل طريقة لعقد عربي منسق؟', 'What is the easiest way to a formatted contract in Arabic?'), [B('قالب من Word تملأ خاناته', 'A template from Word, with its blanks filled'), B('كتابة كل فقرة بـ XML', 'Writing each paragraph in XML by hand'), B('صورة للعقد داخل المستند', 'A picture of the contract in the document'), B('مستند جديد بلا اتجاه', 'A new document with no direction set')], B('الاتجاه والخط والشعار محفوظة في القالب، وبرنامجك يبدل النص فقط.', 'The direction, font and logo are saved in the template; your program only changes the text.')),
    Q(B('القالب فيه خانة في تذييل الصفحة، و`doc.paragraphs` لم تجدها. لماذا؟', 'The template has a blank in the footer, and `doc.paragraphs` did not find it. Why?'), [B('تعطي فقرات الجسم فقط', 'It gives only the paragraphs of the body'), B('التذييل صورة لا نص فيها', 'A footer is an image with no text'), B('التذييل يُكتب عند الطباعة', 'A footer is written when printing'), B('تعطي أول صفحة فقط', 'It gives only the first page of all')], B('الجداول أيضاً ليست فيها. مرّ على الجسم والجداول والأقسام.', 'Tables are not in it either. Go over the body, the tables and the sections.')),
    O(B('رتّب إصدار 80 رسالة من قالب.', 'Put in order the making of 80 letters from a template.'), [B('طابق خانات القالب مع أعمدة الجدول', 'Match the template blanks with the table columns'), B('افحص كل الصفوف', 'Check all of the rows'), B('اكتب رسالة واحدة وافتحها بعينك', 'Write one letter and look at it'), B('اكتب الباقي', 'Write the rest'), B('ابحث عن `{{` في الملفات الناتجة', 'Search the results for `{{`')], B('كل فحص أرخص من الذي بعده، وآخرها يمنع ملفاً ناقصاً من الخروج.', 'Each check is cheaper than the one after it, and the last stops an unfinished file from going out.'))
  ]
};
