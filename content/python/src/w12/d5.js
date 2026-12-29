// Python week 12, day 5 — invoices as PDF: totals with Decimal, reportlab tables, Arabic text, the phase 1 QR of ZATCA (TLV + base64), invoice numbers.
// Checked 2026-12-29 on Python 3.14 with reportlab 5.0.1, arabic-reshaper 3.0.1, python-bidi 0.6.11, qrcode 8.2, and the pages of ZATCA on e-invoicing.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('فواتير PDF بالعربية ورمز QR', 'PDF invoices with Arabic and a QR code'),
  goal: B('تحسب الفاتورة بالهللة، وترسمها في PDF بجدول وعربية سليمة ورمز QR، وتعطي كل طلب رقماً لا يتكرر.',
    'Calculate an invoice to the halala, draw it as a PDF with a table, correct Arabic and a QR code, and give each order a number that never repeats.'),
  learn: [
    L(B('الحساب أولاً، والرسم بعده', 'The numbers first, the drawing after'),
      B('افصل برنامج الفواتير إلى جزأين: دالة **تحسب** وتعيد قاموساً، ودالة **ترسم** ما في القاموس. الأولى تختبرها بـ `assert` في ثانية، والثانية تنظر إليها بعينك.\n\nقواعد الحساب:\n\n- `Decimal` لا `float`، و`ROUND_HALF_UP` لا `round` كما في الأسبوع الماضي.\n- الضريبة 15% **على مجموع الفاتورة**، ثم تقريب واحد. لو قربت ضريبة كل بند ثم جمعت، لاختلف الناتج أحياناً بهللة. اختر طريقة واحدة، واسأل المحاسب، ولا تخلط.\n- كمية صفر أو سعر سالب: ارفض، ولا ترسم.',
        'Split an invoice program into two parts: one function **calculates** and returns a dictionary, and another **draws** what is in the dictionary. You test the first with an `assert` in a second, and look at the second with your own eyes.\n\nThe rules of the numbers:\n\n- `Decimal` and not `float`, and `ROUND_HALF_UP` and not `round`, as last week.\n- VAT of 15% **on the sum of the invoice**, then rounded once. If you round the VAT of each line and then add, the result is sometimes one halala different. Choose one way, ask the accountant, and do not mix.\n- A quantity of zero or a negative price: refuse, and draw nothing.'),
      `from decimal import Decimal, ROUND_HALF_UP

VAT = Decimal("0.15")

def money(x):
    return x.quantize(Decimal("0.01"), ROUND_HALF_UP)

def calculate(lines):
    """lines: [(name, quantity, price before VAT)] -> everything the drawing needs."""
    rows = []
    for name, qty, price in lines:
        qty, price = Decimal(str(qty)), Decimal(str(price))
        if qty <= 0 or price < 0:
            raise ValueError(f"wrong quantity or price: {name}")
        rows.append((name, qty, price, money(qty * price)))
    net = sum((r[3] for r in rows), Decimal(0))
    vat = money(net * VAT)
    return {"rows": rows, "net": net, "vat": vat, "total": net + vat}

inv = calculate([("Printer paper", 10, "18.50"), ("Black ink", 2, "145"), ("Delivery", 1, 25)])
print(inv["net"], inv["vat"], inv["total"])

small = calculate([("a", 1, "1.10"), ("b", 1, "1.10"), ("c", 1, "1.10")])
by_line = sum(money(r[3] * VAT) for r in small["rows"])
print("VAT once:", small["vat"], "| VAT line by line:", by_line)

try:
    calculate([("Returned item", -1, 50)])
except ValueError as e:
    print("refused:", e)`, null, { run: 1 }),
    L(B('جدول في PDF بمكتبة reportlab', 'A table in a PDF with reportlab'),
      B('في اليوم الأول رسمنا أسطراً في أماكن محددة. والفاتورة تحتاج إلى أكثر، فاستعمل طبقة أعلى في المكتبة نفسها:\n\n- `SimpleDocTemplate(path, pagesize=A4)` الوثيقة، وهي تفتح صفحة جديدة عند الحاجة.\n- `Paragraph` فقرة، و`Spacer` فراغ، و`Table` جدول من قائمة صفوف.\n- `doc.build([...])` تضع الأجزاء تحت بعضها.\n\nو`TableStyle` قائمة أوامر، كل أمر له بداية ونهاية: `("ALIGN", (1, 0), (-1, -1), "RIGHT")`. والمكان `(عمود، صف)` بهذا الترتيب، عكس Excel، و`-1` هو الأخير.\n\nو`repeatRows=1` يكرر صف العناوين في كل صفحة. جرّب فاتورة فيها 60 بنداً قبل أن يصنعها عميلك.',
        'On day 1 we drew lines at fixed places. An invoice needs more, so use a higher layer of the same library:\n\n- `SimpleDocTemplate(path, pagesize=A4)` is the document, and it opens a new page when needed.\n- `Paragraph` is a paragraph, `Spacer` is an empty space, and `Table` is a table made from a list of rows.\n- `doc.build([...])` puts the parts one under the other.\n\nA `TableStyle` is a list of commands, each with a start and an end: `("ALIGN", (1, 0), (-1, -1), "RIGHT")`. A place is `(column, row)` in this order, the opposite of Excel, and `-1` is the last one.\n\n`repeatRows=1` repeats the header row on every page. Try an invoice of 60 lines before your customer makes one.'),
      `from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

def draw(path, number, lines):
    styles = getSampleStyleSheet()
    data = [["Item", "Qty", "Price", "Amount"]]
    data += [[name, qty, f"{price:,.2f}", f"{qty * price:,.2f}"] for name, qty, price in lines]
    table = Table(data, colWidths=[80 * mm, 20 * mm, 35 * mm, 35 * mm], repeatRows=1)
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1F4E79")),     # the header row
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("ALIGN", (1, 0), (-1, -1), "RIGHT"),                            # columns 1 to the last
        ("LINEBELOW", (0, 0), (-1, -1), 0.4, colors.lightgrey),
    ]))
    doc = SimpleDocTemplate(path, pagesize=A4, title=f"Invoice {number}", topMargin=20 * mm)
    doc.build([Paragraph(f"Invoice {number}", styles["Title"]), Spacer(1, 6 * mm), table])

draw("short.pdf", "INV-7", [("Printer paper", 10, 18.5), ("Black ink", 2, 145)])
draw("long.pdf", "INV-8", [(f"Item {n}", 1, 5) for n in range(1, 61)])

for path in ("short.pdf", "long.pdf"):
    pages = PdfReader(path).pages
    print(path, len(pages), "page(s) | header on each:", all("Amount" in p.extract_text() for p in pages))

# prints
# short.pdf 1 page(s) | header on each: True
# long.pdf 2 page(s) | header on each: True`),
    L(B('العربية في PDF: ثلاث خطوات', 'Arabic in a PDF: three steps'),
      B('إذا كتبت العربية مباشرة، ترى **مربعات سوداء** أو حروفاً مقطعة معكوسة. لأن reportlab ترسم الحروف كما هي بالترتيب، ولا تصلها. فعليك:\n\n1. **خط فيه عربية**: `pdfmetrics.registerFont(TTFont("Ar", path))`. الخطوط المدمجة مثل Helvetica ليس فيها حرف عربي.\n2. **الأشكال**: `arabic_reshaper.reshape(text)` تختار شكل كل حرف: أول الكلمة أو وسطها أو آخرها.\n3. **الاتجاه**: `get_display(...)` من `bidi.algorithm` تقلب الترتيب للرسم، وتبقي الأرقام والإنجليزية سليمة.\n\nوثلاث ملاحظات:\n\n- النص الطويل: قسمه إلى أسطر **قبل** القلب، وإلا جاء أول الكلام في السطر الأخير.\n- الدالة `missing` تكشف المربعات السوداء قبل أن يراها العميل.\n- النص المستخرج من PDF عربي **لا يوثق به**: قد يأتي معكوساً، أو يسقط منه جزء. لذلك اكتب رقم الفاتورة والمبلغ بأرقام لاتينية منفصلة، وافحص الشكل بعينك.\n\nوالخط ملف له رخصة، فاقرأها قبل أن توزعه مع برنامجك.',
        'If you write Arabic directly you see **black squares**, or letters that are cut apart and in reverse. reportlab draws characters as they are and in order, and does not join them. So you need:\n\n1. **A font that has Arabic**: `pdfmetrics.registerFont(TTFont("Ar", path))`. The built-in fonts such as Helvetica have no Arabic letter.\n2. **The shapes**: `arabic_reshaper.reshape(text)` chooses the form of each letter: at the start, the middle or the end of a word.\n3. **The direction**: `get_display(...)` from `bidi.algorithm` reverses the order for drawing, and keeps numbers and English right.\n\nThree notes:\n\n- Long text: cut it into lines **before** reversing, or the start of the text lands on the last line.\n- The function `missing` finds the black squares before the customer does.\n- Text taken out of an Arabic PDF **is not to be trusted**: it may come reversed, or with a part lost. So write the invoice number and the amount in Latin digits on their own, and check the look with your eyes.\n\nA font is a file with a licence; read it before you give the font out with your program.'),
      `from pathlib import Path
import arabic_reshaper
from bidi.algorithm import get_display
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

FONTS = ["font.ttf",                                               # your own font, next to the program
         "C:/Windows/Fonts/arial.ttf",
         "/System/Library/Fonts/Supplemental/Arial.ttf",
         "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]
path = next((p for p in FONTS if Path(p).exists()), None)
if path is None:
    raise SystemExit("put a font that has Arabic next to the program, named font.ttf")
pdfmetrics.registerFont(TTFont("Ar", path))

def ar(text):
    return get_display(arabic_reshaper.reshape(text))

def missing(text):
    """The characters that the font cannot draw."""
    known = pdfmetrics.getFont("Ar").face.charToGlyph
    return sorted({c for c in ar(text) if ord(c) not in known})

def wrap(text, width, size):
    lines = [""]
    for word in text.split():
        longer = f"{lines[-1]} {word}".strip()
        if lines[-1] and pdfmetrics.stringWidth(ar(longer), "Ar", size) > width:
            lines.append(word)
        else:
            lines[-1] = longer
    return lines

c = canvas.Canvas("arabic.pdf")
c.setFont("Ar", 20)
c.drawRightString(540, 780, ar("فاتورة رقم INV-7 بتاريخ 03/11/2026"))
c.setFont("Ar", 12)
note = "شكراً لتعاملكم معنا. يرجى السداد خلال 14 يوماً من تاريخ الفاتورة، وللاستفسار اتصلوا بقسم الحسابات في أيام العمل."
for i, line in enumerate(wrap(note, 250, 12)):
    c.drawRightString(540, 740 - i * 18, ar(line))
c.save()

print("lines:", len(wrap(note, 250, 12)))
print("missing in the note:", missing(note), "| in a smile:", len(missing("مرحباً 😀")))

# prints
# lines: 2
# missing in the note: [] | in a smile: 1`),
    L(B('رمز QR للفاتورة: TLV ثم base64', 'The QR of an invoice: TLV, then base64'),
      B('كل نص يصبح رمز QR بسطر واحد: `qrcode.make(text).save("qr.png")`. والسؤال هو ما الذي تضعه فيه.\n\nفي السعودية يجب رمز QR على **الفاتورة الضريبية المبسطة**، أي فاتورة البيع للأفراد. ومحتواه في المرحلة الأولى خمس قيم: اسم البائع، ورقمه الضريبي، والوقت، والإجمالي مع الضريبة، ومبلغ الضريبة.\n\nوالصيغة اسمها **TLV**: لكل قيمة بايت لرقمها (Tag)، ثم بايت لطولها (Length)، ثم القيمة (Value). وتوصل القيم الخمس، ثم `base64`.\n\nوالخطأ المشهور: الطول **بالبايتات لا بالحروف**. الحرف العربي في UTF-8 يأخذ بايتين، فمن كتب `len(name)` صنع رمزاً يعمل مع الأسماء الإنجليزية ويفشل مع العربية.\n\nوانتبه: **هذه الفاتورة للتدريب.** المرحلة الثانية تطلب أكثر: ملف XML وتوقيعاً وربطاً بمنصة «فاتورة». فالفواتير الضريبية الحقيقية تصدر من نظام يحقق متطلبات هيئة الزكاة والضريبة والجمارك. وتستعمل ما تعلمته هنا لعروض الأسعار وسندات التسليم والفواتير الداخلية، ولفهم ما في رمز أي فاتورة تصلك.',
        'Any text becomes a QR code in one line: `qrcode.make(text).save("qr.png")`. The question is what you put in it.\n\nIn Saudi Arabia a QR code is required on the **simplified tax invoice**, the one for sales to individuals. In phase one it holds five values: the name of the seller, their VAT number, the time, the total with VAT, and the VAT amount.\n\nThe format is called **TLV**: for each value one byte for its number (Tag), one byte for its length (Length), then the value (Value). The five are joined, then `base64`.\n\nThe famous mistake: the length is **in bytes and not in letters**. An Arabic letter in UTF-8 takes two bytes, so `len(name)` makes a code that works with English names and fails with Arabic ones.\n\nTake care: **this invoice is for training.** Phase two asks for more: an XML file, a signature and a connection to the Fatoora platform. So real tax invoices come from a system that meets the requirements of ZATCA, the Saudi tax authority. What you learn here serves price offers, delivery notes and internal invoices, and lets you understand the code on any invoice that reaches you.'),
      `import base64
from datetime import datetime, timezone

def tlv(tag, value):
    data = value.encode("utf-8")
    if len(data) > 255:
        raise ValueError(f"value {tag} is longer than 255 bytes")
    return bytes([tag, len(data)]) + data                 # the length of the bytes, not of the text

def zatca_qr(seller, vat_number, when, total, vat):
    stamp = when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    values = [seller, vat_number, stamp, f"{total:.2f}", f"{vat:.2f}"]
    return base64.b64encode(b"".join(tlv(i, v) for i, v in enumerate(values, 1))).decode()

def read_qr(text):
    data, out = base64.b64decode(text, validate=True), {}
    while data:
        tag, size = data[0], data[1]
        out[tag] = data[2:2 + size].decode("utf-8")
        data = data[2 + size:]
    return out

when = datetime(2026, 11, 3, 14, 30, tzinfo=timezone.utc)
code = zatca_qr("متجر النور", "300000000000003", when, 575, 75)
print(code)
for tag, value in read_qr(code).items():
    print(tag, value)
print("letters:", len("متجر النور"), "| bytes:", len("متجر النور".encode()))`, null, { run: 1 }),
    L(B('رقم الفاتورة: لا يتكرر ولا يتغير', 'The invoice number: never repeated, never changed'),
      B('أسهل خطأ في برنامج الفواتير أن تعد الملفات في المجلد وتزيد واحداً. احذف ملفاً، فيتكرر رقم.\n\nالطريقة السليمة: ملف `series.json` فيه **آخر رقم**، و**أي طلب أخذ أي رقم**. والنتيجة:\n\n- شغّلت البرنامج مرتين؟ الطلب نفسه يأخذ الرقم نفسه، فلا فاتورتان لطلب واحد.\n- انقطع بين حفظ الرقم والرسم؟ التشغيل التالي يعيد الرسم بالرقم نفسه.\n- سنة جديدة؟ عداد جديد: `INV-2027-0001`.\n\nوالحفظ في ملف مؤقت ثم `os.replace` كما تعلمت. وهذا يكفي برنامجاً واحداً على جهاز واحد. وإذا أصدر شخصان في وقت واحد فتحتاج إلى قاعدة بيانات، وهي في الأسبوع القادم.\n\nوقاعدة المحاسبة: **الفاتورة التي خرجت لا تُعدل ولا تُحذف.** الخطأ يُصحح بإشعار دائن (credit note) له رقمه، يذكر رقم الفاتورة الأصلية.',
        'The easiest mistake in an invoice program is to count the files in the folder and add one. Delete a file and a number repeats.\n\nThe right way: a file `series.json` holds the **last number**, and **which order took which number**. The result:\n\n- You ran the program twice? The same order takes the same number, so there are never two invoices for one order.\n- It broke off between saving the number and drawing? The next run draws again with the same number.\n- A new year? A new counter: `INV-2027-0001`.\n\nSave to a temporary file and then `os.replace`, as you learnt. This is enough for one program on one computer. If two people issue at the same time you need a database, and that comes in month 4.\n\nA rule of accounting: **an invoice that went out is not edited or deleted.** A mistake is corrected by a credit note with its own number, which names the number of the original invoice.'),
      `import json
import os
from pathlib import Path

STATE = Path("series.json")
STATE.unlink(missing_ok=True)                       # start clean for this example

def number_for(order_id, year):
    state = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {"last": {}, "orders": {}}
    if order_id in state["orders"]:
        return state["orders"][order_id]            # the same order, the same number
    count = state["last"].get(str(year), 0) + 1
    number = f"INV-{year}-{count:04d}"
    state["last"][str(year)] = count
    state["orders"][order_id] = number
    tmp = STATE.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, indent=1), encoding="utf-8")
    os.replace(tmp, STATE)
    return number

print(number_for("O-101", 2026), number_for("O-102", 2026))
print("again:", number_for("O-101", 2026))
print("new year:", number_for("O-103", 2027))
print("back to 2026:", number_for("O-104", 2026))
print(json.loads(STATE.read_text(encoding="utf-8"))["last"])`, null, { run: 1 })
  ],
  practice: [
    P('شغّل `calculate` على فاتورة حقيقية عندك وقارن الإجمالي.', 'Run `calculate` on a real invoice of yours and compare the total.', 'إذا اختلفت هللة، فابحث: هل قربوا ضريبة كل بند وحدها؟', 'If it differs by one halala, look: did they round the VAT of each line by itself?'),
    P('شغّل مثال العربية، ثم احذف `ar(...)` من السطر الأول وشغّله.', 'Run the Arabic example, then remove `ar(...)` from the first line and run it.', 'الحروف منفصلة ومعكوسة. أعدها.', 'The letters are apart and reversed. Put it back.'),
    P('اجعل الخط `Helvetica` في سطر عربي وافتح الملف.', 'Set the font of an Arabic line to `Helvetica` and open the file.', 'مربعات سوداء، ولا خطأ من البرنامج. لهذا كتبنا `missing`.', 'Black squares, and no error from the program. This is why we wrote `missing`.'),
    P('اصنع رمز QR من ناتج `zatca_qr` بـ `qrcode.make(code).save("qr.png")` واقرأه بهاتفك.', 'Make a QR code from the result of `zatca_qr` with `qrcode.make(code).save("qr.png")` and read it with your phone.', 'يظهر النص نفسه بحروف base64. فكه بـ `read_qr`.', 'The same base64 text appears. Open it with `read_qr`.'),
    P('اقرأ بهاتفك رمز فاتورة من متجر، ومرر النص إلى `read_qr`.', 'Read the code of a shop invoice with your phone and pass the text to `read_qr`.', 'ترى القيم الخمس، وقد ترى بعدها قيماً أخرى للمرحلة الثانية ليست نصاً، فتفشل `decode`. اطبع أول خمس فقط.', 'You see the five values. After them there may be values of phase two that are not text, where `decode` fails. Print only the first five.'),
    P('احذف `series.json` بعد إصدار ثلاث فواتير، وشغّل من جديد.', 'Delete `series.json` after issuing three invoices, and run again.', 'يبدأ العد من 1 ويتكرر الرقم. هذا الملف يدخل في نسختك الاحتياطية.', 'The count starts from 1 and a number repeats. This file belongs in your backup.')
  ],
  drills: [
    D(B('اكتب `totals(lines, rate="0.15")`: `lines` أزواج `(الكمية، السعر)`. أعد `(الصافي، الضريبة، الإجمالي)` بنوع `Decimal`. قرب كل بند، ثم الضريبة مرة واحدة على المجموع، والنصف إلى الأعلى.', 'Write `totals(lines, rate="0.15")`: `lines` are pairs `(quantity, price)`. Return `(net, vat, total)` as `Decimal`. Round each line, then the VAT once on the sum, with halves going up.'),
      'from decimal import Decimal, ROUND_HALF_UP\n\ndef totals(lines, rate="0.15"):\n    net = sum(q * p for q, p in lines)\n    return net, round(net * 0.15, 2), round(net * 1.15, 2)\n', { test: 'from decimal import Decimal as _D\nassert totals([(10, "18.50"), (2, "145"), (1, 25)]) == (_D("500.00"), _D("75.00"), _D("575.00")), str(totals([(10, "18.50"), (2, "145"), (1, 25)]))\nassert totals([(1, "1.10")] * 3) == (_D("3.30"), _D("0.50"), _D("3.80"))\nassert totals([("0.5", "0.01")]) == (_D("0.01"), _D("0.00"), _D("0.01"))\nassert totals([(1, "100")], rate="0")[2] == _D("100")' },
      [B('حول الكمية والسعر بـ `Decimal(str(x))`.', 'Turn the quantity and price with `Decimal(str(x))`.'), B('`x.quantize(Decimal("0.01"), ROUND_HALF_UP)` في دالة صغيرة.', '`x.quantize(Decimal("0.01"), ROUND_HALF_UP)` in a small function.')],
      'from decimal import Decimal, ROUND_HALF_UP\n\ndef money(x):\n    return x.quantize(Decimal("0.01"), ROUND_HALF_UP)\n\ndef totals(lines, rate="0.15"):\n    net = sum((money(Decimal(str(q)) * Decimal(str(p))) for q, p in lines), Decimal(0))\n    vat = money(net * Decimal(rate))\n    return net, vat, net + vat\n'),
    D(B('اكتب `tlv(tag, value)`: بايت الرقم، ثم بايت الطول **بالبايتات**، ثم القيمة بـ UTF-8. وارفع `ValueError` إذا زادت القيمة على 255 بايتاً.', 'Write `tlv(tag, value)`: the byte of the tag, then the byte of the length **in bytes**, then the value in UTF-8. Raise a `ValueError` if the value is above 255 bytes.'),
      'def tlv(tag, value):\n    return bytes([tag, len(value)]) + value.encode()\n', { test: 'assert tlv(4, "575.00") == b"\\x04\\x06575.00"\nname = chr(0x0646) + chr(0x0648) + chr(0x0631)\nassert tlv(1, name) == b"\\x01\\x06" + name.encode("utf-8"), str(tlv(1, name))\ntry:\n    tlv(1, name * 50)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("300 bytes passed")' },
      [B('حول إلى بايتات أولاً، ثم خذ `len` منها.', 'Turn it to bytes first, then take the `len` of those.'), B('`bytes([300])` ترفع `ValueError` وحدها، لكن رسالة واضحة منك أفضل.', '`bytes([300])` raises a `ValueError` by itself, but a clear message from you is better.')],
      'def tlv(tag, value):\n    data = value.encode("utf-8")\n    if len(data) > 255:\n        raise ValueError(f"value {tag} is longer than 255 bytes")\n    return bytes([tag, len(data)]) + data\n'),
    D(B('اكتب `check_qr(text)`: فك رمز فاتورة وأعد قاموساً `{رقم: قيمة}` لأول خمس قيم. وارفع `ValueError` إذا كان النص ليس base64، أو كان مقطوعاً، أو لا توجد فيه القيم من 1 إلى 5.', 'Write `check_qr(text)`: open the code of an invoice and return a dictionary `{tag: value}` of the first five values. Raise a `ValueError` if the text is not base64, is cut short, or lacks any of the values 1 to 5.'),
      'import base64\n\ndef check_qr(text):\n    data = base64.b64decode(text)\n    return {}\n', { test: 'import base64 as _b\ndef _mk(vals, extra=b""):\n    return _b.b64encode(b"".join(bytes([i, len(v)]) + v for i, v in enumerate(vals, 1)) + extra).decode()\ngood = [b"Al Noor", b"300000000000003", b"2026-11-03T14:30:00Z", b"575.00", b"75.00"]\nassert check_qr(_mk(good)) == {i: v.decode() for i, v in enumerate(good, 1)}\nassert len(check_qr(_mk(good, bytes([6, 3, 255, 254, 253])))) == 5, "phase two values must be skipped"\nfor bad in ("not base64!", _mk(good[:3]), _b.b64encode(bytes([1, 50]) + b"short").decode()):\n    try:\n        check_qr(bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f"passed: {bad}")' },
      [B('`base64.b64decode(text, validate=True)` ترفع خطأ من نوع `ValueError` للنص الخاطئ.', '`base64.b64decode(text, validate=True)` raises a kind of `ValueError` for wrong text.'), B('إذا كانت `len(value) < size` فالنص مقطوع. ولا تفك إلا القيم من 1 إلى 5.', 'If `len(value) < size` the text is cut short. Decode only the values 1 to 5.')],
      'import base64\n\ndef check_qr(text):\n    data, out = base64.b64decode(text, validate=True), {}\n    while len(data) >= 2:\n        tag, size = data[0], data[1]\n        value = data[2:2 + size]\n        if len(value) < size:\n            raise ValueError("the code is cut short")\n        if 1 <= tag <= 5:\n            out[tag] = value.decode("utf-8")\n        data = data[2 + size:]\n    if set(out) != {1, 2, 3, 4, 5}:\n        raise ValueError(f"missing values: {sorted({1, 2, 3, 4, 5} - set(out))}")\n    return out\n'),
    D(B('اكتب `assign(state, order_id, year)`: `state` قاموس فيه `last` و`orders`، وقد يكون فارغاً. أعد رقم الطلب إذا أخذه من قبل، وإلا فالتالي في سنته بصيغة `INV-2026-0001`، وعدّل `state`.', 'Write `assign(state, order_id, year)`: `state` is a dictionary with `last` and `orders`, and may be empty. Return the number of the order if it took one before, or else the next one of its year in the form `INV-2026-0001`, and change `state`.'),
      'def assign(state, order_id, year):\n    return f"INV-{year}-{len(state) + 1:04d}"\n', { test: 's = {}\nassert [assign(s, o, 2026) for o in ("a", "b", "a")] == ["INV-2026-0001", "INV-2026-0002", "INV-2026-0001"], str(s)\nassert assign(s, "c", 2027) == "INV-2027-0001" and assign(s, "d", 2026) == "INV-2026-0003"\nimport json as _j\ns = _j.loads(_j.dumps(s))\nassert assign(s, "e", 2026) == "INV-2026-0004", "keys become text in JSON: use str(year)"\nassert assign(s, "a", 2027) == "INV-2026-0001"' },
      [B('`last = state.setdefault("last", {})`، ومثلها `orders`.', '`last = state.setdefault("last", {})`, and the same for `orders`.'), B('مفاتيح JSON نصوص دائماً، فاستعمل `str(year)`.', 'The keys of JSON are always text, so use `str(year)`.')],
      'def assign(state, order_id, year):\n    last = state.setdefault("last", {})\n    orders = state.setdefault("orders", {})\n    if order_id not in orders:\n        last[str(year)] = last.get(str(year), 0) + 1\n        orders[order_id] = f"INV-{year}-{last[str(year)]:04d}"\n    return orders[order_id]\n'),
    D(B('اكتب `wrap(text, width, measure)`: `measure` دالة تعيد عرض النص. أعد قائمة أسطر لا يزيد عرض أي منها على `width`، دون قطع كلمة. والكلمة الأطول من العرض تأخذ سطراً وحدها.', 'Write `wrap(text, width, measure)`: `measure` is a function that returns the width of a text. Return a list of lines, none wider than `width`, with no word cut. A word wider than the width takes a line by itself.'),
      'def wrap(text, width, measure):\n    return [text]\n', { test: 'assert wrap("pay in 14 days please", 9, len) == ["pay in 14", "days", "please"], str(wrap("pay in 14 days please", 9, len))\nassert wrap("a Constantinople b", 5, len) == ["a", "Constantinople", "b"]\nassert wrap("   ", 5, len) == []\nassert wrap("one two", 70, lambda t: len(t) * 10) == ["one two"]' },
      [B('جرّب إضافة الكلمة إلى السطر الأخير، وقس الناتج.', 'Try the word at the end of the last line, and measure the result.'), B('ابدأ سطراً جديداً فقط إذا كان السطر الحالي غير فارغ والناتج أعرض من المسموح.', 'Start a new line only if the current one is not empty and the result is too wide.')],
      'def wrap(text, width, measure):\n    lines = []\n    for word in text.split():\n        if lines and measure(f"{lines[-1]} {word}") <= width:\n            lines[-1] += " " + word\n        else:\n            lines.append(word)\n    return lines\n')
  ],
  code: [
    C(B('فاتورة كاملة بالعربية والإنجليزية ورمز QR', 'A full invoice in Arabic and English with a QR code'),
      `import base64
import io
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
import arabic_reshaper
import qrcode
from bidi.algorithm import get_display
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Table, TableStyle

FONTS = ["font.ttf", "C:/Windows/Fonts/arial.ttf", "/System/Library/Fonts/Supplemental/Arial.ttf",
         "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]
pdfmetrics.registerFont(TTFont("Ar", next(p for p in FONTS if Path(p).exists())))

def ar(text):
    return get_display(arabic_reshaper.reshape(text))

def money(x):
    return x.quantize(Decimal("0.01"), ROUND_HALF_UP)

def qr_image(values):
    raw = b"".join(bytes([i, len(v.encode())]) + v.encode() for i, v in enumerate(values, 1))
    data = io.BytesIO()
    qrcode.make(base64.b64encode(raw).decode()).save(data, "PNG")
    data.seek(0)
    return ImageReader(data)                                          # no file on the disk

def invoice(path, seller, buyer, number, stamp, lines):
    rows = [(name, qty, Decimal(price), money(qty * Decimal(price))) for name, qty, price in lines]
    net = sum((r[3] for r in rows), Decimal(0))
    vat = money(net * Decimal("0.15"))
    width, height = A4
    left, right = 20 * mm, width - 20 * mm
    c = canvas.Canvas(path, pagesize=A4)
    c.setTitle(f"Invoice {number}")
    c.setFont("Ar", 20)
    c.drawRightString(right, height - 25 * mm, ar("فاتورة"))
    c.drawString(left, height - 25 * mm, "Invoice")
    c.setFont("Ar", 11)
    for i, (arabic, english, value) in enumerate([("الرقم", "Number", number), ("التاريخ", "Date", stamp[:10]),
                                                  ("الرقم الضريبي", "VAT number", seller["vat"])]):
        y = height - (38 + i * 7) * mm
        c.drawRightString(right, y, ar(arabic))
        c.drawString(left, y, f"{english}: {value}")
    c.drawRightString(right, height - 62 * mm, ar(f"البائع: {seller['name']}"))
    c.drawRightString(right, height - 69 * mm, ar(f"العميل: {buyer}"))

    data = [["Amount", "Price", "Qty", ar("الصنف") + " / Item"]]
    data += [[f"{amount:,.2f}", f"{price:,.2f}", qty, ar(name)] for name, qty, price, amount in rows]
    data += [[f"{net:,.2f}", "", "", "Net / " + ar("الصافي")], [f"{vat:,.2f}", "", "", "VAT 15% / " + ar("الضريبة")],
             [f"{net + vat:,.2f}", "", "", "Total SAR / " + ar("الإجمالي")]]
    table = Table(data, colWidths=[35 * mm, 30 * mm, 20 * mm, 85 * mm], rowHeights=8 * mm)
    table.setStyle(TableStyle([("FONT", (0, 0), (-1, -1), "Ar", 10), ("ALIGN", (0, 0), (-1, -1), "RIGHT"),
                               ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#DCE6F1")),
                               ("LINEBELOW", (0, 0), (-1, -1), 0.4, colors.lightgrey),
                               ("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("FONTSIZE", (0, -1), (-1, -1), 12)]))
    _, table_height = table.wrapOn(c, width, height)
    bottom = height - 78 * mm - table_height
    if bottom < 60 * mm:
        raise ValueError("too many lines for one page: use SimpleDocTemplate")
    table.drawOn(c, left, bottom)
    c.drawImage(qr_image([seller["name"], seller["vat"], stamp, f"{net + vat:.2f}", f"{vat:.2f}"]),
                left, bottom - 45 * mm, 38 * mm, 38 * mm)
    c.save()
    return net + vat

total = invoice("INV-2026-0007.pdf", {"name": "متجر النور", "vat": "300000000000003"}, "سارة علي",
                "INV-2026-0007", "2026-11-03T14:30:00Z", [("ورق طابعة", 10, "18.50"), ("حبر أسود", 2, "145"), ("توصيل", 1, "25")])
page = PdfReader("INV-2026-0007.pdf").pages[0]
text = page.extract_text()
print(total, "| number:", "INV-2026-0007" in text, "| total:", "575.00" in text, "| images:", len(page.images))

# prints
# 575.00 | number: True | total: True | images: 1`, {}),
    C(B('ورقة ملصقات QR للأصناف', 'A sheet of QR labels for products'),
      `import io
import qrcode
from pypdf import PdfReader
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

COLS, ROWS, W, H = 3, 8, 65 * mm, 34 * mm                       # measure your own label paper

def labels(path, items):
    """items: [(code, name, price)]; each label holds a QR of the code."""
    c = canvas.Canvas(path, pagesize=A4)
    left, top = (A4[0] - COLS * W) / 2, A4[1] - (A4[1] - ROWS * H) / 2
    for i, (code, name, price) in enumerate(items):
        place = i % (COLS * ROWS)
        if i and place == 0:
            c.showPage()
        row, col = divmod(place, COLS)
        x, y = left + col * W, top - (row + 1) * H
        qr = qrcode.QRCode(border=4, error_correction=qrcode.constants.ERROR_CORRECT_M)     # keep the white border
        qr.add_data(code)
        data = io.BytesIO()
        qr.make_image().save(data, "PNG")
        data.seek(0)
        c.drawImage(ImageReader(data), x + 1 * mm, y + 3 * mm, 28 * mm, 28 * mm)
        c.setFont("Helvetica-Bold", 10)
        c.drawString(x + 31 * mm, y + 22 * mm, name[:16])
        c.setFont("Helvetica", 9)
        c.drawString(x + 31 * mm, y + 15 * mm, code)
        c.drawString(x + 31 * mm, y + 8 * mm, f"{price:,.2f} SAR")
    c.save()

labels("labels.pdf", [(f"P-{n:03d}", f"Item {n}", 10 + n) for n in range(1, 31)])
pages = PdfReader("labels.pdf").pages
print(len(pages), "pages |", [p.extract_text().count("SAR") for p in pages])

# prints
# 2 pages | [24, 6]`, {})
  ],
  words: [
    W('reportlab', 'مكتبة ترسم ملفات PDF', 'a library that draws PDF files', 'pip install reportlab'),
    W('TableStyle', 'أوامر شكل الجدول', 'the commands for the look of a table', '("ALIGN", (1, 0), (-1, -1), "RIGHT")'),
    W('glyph', 'رسم الحرف داخل ملف الخط', 'the drawing of a character inside a font file', 'missing glyph = black square'),
    W('reshape', 'اختيار شكل الحرف العربي حسب مكانه', 'choosing the form of an Arabic letter by its place', 'arabic_reshaper.reshape(text)'),
    W('bidi', 'ترتيب نص فيه عربية وإنجليزية معاً', 'the ordering of text that has Arabic and English together', 'get_display(text)'),
    W('TLV', 'رقم القيمة ثم طولها ثم القيمة', 'the number of a value, its length, then the value', '01 07 "Al Noor"'),
    W('invoice series', 'تسلسل أرقام الفواتير', 'the sequence of invoice numbers', 'INV-2026-0007'),
    W('credit note', 'إشعار يصحح فاتورة خرجت', 'a note that corrects an invoice that went out', 'CN-2026-0002 for INV-2026-0007')
  ],
  read: [
    R('ZATCA: E-Invoicing', 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/What-is-e-invoicing.aspx', 'المصدر الرسمي: أنواع الفواتير والمرحلتان.', 'The official source: the kinds of invoice and the two phases.'),
    R('reportlab: Tables', 'https://docs.reportlab.com/reportlab/userguide/ch7_tables/', 'كل أوامر `TableStyle` مع أمثلة.', 'All the commands of `TableStyle`, with examples.')
  ],
  challenge: B('اكتب `offer.py`: عرض سعر من ملف JSON بشعار شركتك، وبنود طويلة الوصف تلتف في الجدول، ومدة صلاحية، وشروط بالعربية. جرّبه بخمسة بنود وبستين، واطبع الورقتين فعلاً.',
    'Write `offer.py`: a price offer from a JSON file, with your logo, long descriptions that wrap in the table, a date until which it is valid, and terms in Arabic. Try it with five lines and with sixty, and really print both.'),
  quiz: [
    Q(B('لماذا تفصل دالة الحساب عن دالة الرسم؟', 'Why do you keep the calculating function apart from the drawing one?'), [B('لتختبر الأرقام دون فتح PDF', 'To test the numbers without opening a PDF'), B('لأن reportlab لا تقبل `Decimal`', 'Because reportlab does not take `Decimal`'), B('ليصبح ملف PDF أصغر', 'To make the PDF file smaller'), B('لأن الرسم يغير الأرقام', 'Because drawing changes the numbers')], B('الأرقام تُختبر بـ `assert` في ثانية، والشكل يحتاج إلى عينك.', 'Numbers are tested with an `assert` in a second, and the look needs your eyes.')),
    T(B('ثلاثة بنود، كل واحد 1.10. ما ضريبة 15% إذا حُسبت مرة واحدة على المجموع والنصف إلى الأعلى؟', 'Three lines of 1.10 each. What is the 15% VAT if it is taken once on the sum, with halves going up?'), ['0.50', '0.5', '.50'], B('المجموع 3.30 وضريبته 0.495، فتصبح 0.50. ولو قُربت كل ضريبة وحدها لكانت 0.51.', 'The sum is 3.30 and its VAT 0.495, so 0.50. If each VAT was rounded by itself it would be 0.51.')),
    Q(B('في `TableStyle`، ما معنى المكان `(0, -1)`؟', 'In a `TableStyle`, what is the place `(0, -1)`?'), [B('العمود الأول في الصف الأخير', 'The first column of the last row'), B('العمود الأخير في الصف الأول', 'The last column of the first row'), B('الخلية قبل الأولى', 'The cell before the first one'), B('الجدول كله', 'The whole table')], B('الترتيب `(عمود، صف)`، و`-1` هو الأخير كما في القوائم.', 'The order is `(column, row)`, and `-1` is the last one, as in lists.')),
    Q(B('العربية تظهر مربعات سوداء. ما السبب؟', 'The Arabic shows as black squares. What is the cause?'), [B('الخط ليس فيه هذه الحروف', 'The font does not have these letters'), B('النص لم يُقلب للرسم', 'The text was not reversed for drawing'), B('الملف حُفظ دون UTF-8', 'The file was saved without UTF-8'), B('الصفحة أصغر من النص', 'The page is smaller than the text')], B('عدم القلب يعطي حروفاً معكوسة، أما المربع فيعني أن الخط لا يعرف الحرف.', 'Text that was not reversed gives letters in the wrong order; a square means that the font does not know the letter.')),
    O(B('رتّب خطوات كتابة فقرة عربية طويلة في PDF.', 'Put in order the steps of writing a long Arabic paragraph in a PDF.'), [B('سجل خطاً فيه عربية', 'Register a font that has Arabic'), B('قسم النص إلى أسطر بالعرض', 'Cut the text into lines by width'), B('اختر أشكال الحروف بـ `reshape`', 'Choose the letter forms with `reshape`'), B('اقلب الترتيب بـ `get_display`', 'Reverse the order with `get_display`'), B('ارسم كل سطر من اليمين', 'Draw each line from the right')], B('التقسيم قبل القلب، وإلا جاء أول الكلام في السطر الأخير.', 'Cutting comes before reversing, or the start of the text lands on the last line.')),
    Q(B('رمز QR يعمل مع بائع اسمه إنجليزي ويفشل مع اسم عربي. أين الخطأ؟', 'A QR code works for a seller with an English name and fails for an Arabic one. Where is the mistake?'), [B('الطول محسوب بالحروف لا بالبايتات', 'The length was counted in letters, not bytes'), B('رمز QR لا يقبل العربية أصلاً مهما فعلت', 'QR codes never accept Arabic text at all'), B('الاسم يحتاج إلى `get_display` أولاً', 'The name needs `get_display` before that'), B('base64 يحذف الحروف العربية من النص', 'base64 removes the Arabic letters from it')], B('الحرف العربي بايتان في UTF-8، فالقارئ يقف في منتصف الاسم ويضيع ما بعده.', 'An Arabic letter is two bytes in UTF-8, so the reader stops in the middle of the name and loses what follows.')),
    T(B('كم قيمة في رمز QR للمرحلة الأولى من الفوترة الإلكترونية؟', 'How many values are in the QR code of phase one of e-invoicing?'), ['5', 'five'], B('البائع، ورقمه الضريبي، والوقت، والإجمالي مع الضريبة، ومبلغ الضريبة.', 'The seller, their VAT number, the time, the total with VAT, and the VAT amount.')),
    Q(B('كيف تعرف رقم الفاتورة التالي؟', 'How do you know the next invoice number?'), [B('من آخر رقم محفوظ في ملف', 'From the last number saved in a file'), B('من عدد ملفات PDF في المجلد', 'From the number of PDF files in the folder'), B('من رقم عشوائي لا يتكرر غالباً', 'From a random number that rarely repeats'), B('من ترتيب الطلب في ملف اليوم', 'From the place of the order in the file')], B('عدد الملفات ينقص عند الحذف، وترتيب الطلب يتغير، فيتكرر الرقم.', 'The number of files drops after a deletion and the place of an order changes, so a number repeats.')),
    Q(B('أرسلت فاتورة فيها سعر خاطئ. ماذا تفعل؟', 'You sent an invoice with a wrong price. What do you do?'), [B('تصدر إشعاراً دائناً ثم فاتورة صحيحة', 'Issue a credit note, then a right invoice'), B('تعدل ملف PDF وترسله مرة أخرى', 'Edit the PDF file and send it once more'), B('تحذف الفاتورة وتعطي رقمها لغيرها', 'Delete it and give its number to another'), B('تترك الخطأ وتخصمه في الشهر التالي', 'Leave it and take it off next month')], B('المستند الذي خرج يبقى كما هو، والتصحيح مستند جديد يشير إليه.', 'A document that went out stays as it is, and the correction is a new document that points to it.'))
  ]
};
