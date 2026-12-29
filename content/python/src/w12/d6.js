// Python week 12, day 6 — review, the project of month 3 (orders in; PDF invoices, messages and an Excel list out), test bank.
// Checked 2026-12-29 on Python 3.14 with openpyxl 3.1.5, pypdf 6.14.2, reportlab 5.0.1, arabic-reshaper 3.0.1, python-bidi 0.6.11, qrcode 8.2; the solution was run on the data and its workbook opened in Excel 16.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع الشهر واختبار الأسبوع', 'Review, the month project and weekly test'),
  goal: B('تبني برنامجاً واحداً يحول الطلبات إلى فواتير PDF ورسائل وقائمة Excel، ويمكن تشغيله مرتين دون ضرر، ثم تختبر نفسك.', 'Build one program that turns orders into PDF invoices, messages and an Excel list, and that can run twice with no harm, and then test yourself.'),
  review: [
    B('PDF للطباعة: `pypdf` تقرأ وتدمج، و`reportlab` ترسم. ونص فارغ يعني غالباً صورة تحتاج إلى OCR.', 'PDF is for printing: `pypdf` reads and merges, and `reportlab` draws. An empty text mostly means an image that needs OCR.'),
    B('قالب Word: ابحث عن `{{name}}` في نص الفقرة كلها، لأن Word يقطعها بين عدة runs.', 'A Word template: search for `{{name}}` in the text of the whole paragraph, as Word cuts it between several runs.'),
    B('الصور: `exif_transpose` أولاً، ثم التصغير، ثم الحفظ في مجلد آخر. والأصل لا يُلمس.', 'Images: `exif_transpose` first, then the shrinking, then a save to another folder. The original is never touched.'),
    B('البريد: الوضع المبدئي يكتب `.eml` ولا يرسل. والسجل يُحفظ بعد كل رسالة.', 'Email: by default the program writes `.eml` files and does not send. The log is saved after each message.'),
    B('العربية في PDF: خط فيه عربية، ثم `reshape`، ثم `get_display`، والتقسيم إلى أسطر قبلهما.', 'Arabic in a PDF: a font that has it, then `reshape`, then `get_display`, with the cutting into lines before both.'),
    B('الطلب نفسه يأخذ رقم الفاتورة نفسه دائماً، والفاتورة التي خرجت لا تتغير.', 'The same order always takes the same invoice number, and an invoice that went out does not change.')
  ],
  project: B('**مشروع الشهر الثالث: من الطلبات إلى الفواتير** (`invoicer.py`). متجر عنده ملف عملاء وملف طلبات. اضغط أمراً واحداً، فتخرج فواتير الشهر جاهزة للطباعة والإرسال.\n\nالأمر: `python invoicer.py 2026-11`.\n\nقسم البرنامج إلى أربعة ملفات: `data.py` للقراءة والفحص، و`draw.py` للرسم، و`mail.py` للرسائل، و`invoicer.py` يجمعها.\n\nالمطلوب:\n\n1. اقرأ `customers.csv` و`orders.csv`. الطلب قد يكون في عدة صفوف. و`"SAR 145"` و`"1,250"` أعداد مقبولة.\n2. طلب فيه صف خاطئ واحد **يُرفض كله**، ويظهر سببه. وكذلك عميل غير معروف أو بريد خاطئ.\n3. الأرقام بترتيب التاريخ: `INV-2026-0001`، محفوظة في `state.json` **قبل** الرسم. والتشغيل الثاني لا يصنع أرقاماً جديدة.\n4. طلب تغير مبلغه بعد إصدار فاتورته يذهب إلى المشاكل، ولا تتغير الفاتورة.\n5. الفاتورة PDF بالعربية والإنجليزية ورمز QR، وتقبل أي عدد من البنود. وبعد الرسم اقرأها وتأكد أن فيها الرقم والإجمالي.\n6. الناتج في `out/2026-11`: ملف لكل فاتورة، و`all.pdf` للطباعة، و`invoices.xlsx` بورقتين، ومجلد `outbox` فيه الرسائل.\n7. لا إرسال إلا مع `--send`، ولا رسالة مرتين.\n8. `python invoicer.py --test` يختبر كل ذلك بخادم وهمي.\n\nابدأ بـ `data.py` وحده واطبع ما يعيده. ثم الأرقام، ثم الرسم، ثم البريد في النهاية. والفواتير هنا للتدريب، كما في اليوم الخامس.',
    '**The project of month 3: from orders to invoices** (`invoicer.py`). A shop has a file of customers and a file of orders. One command, and the invoices of the month come out ready to print and send.\n\nThe command: `python invoicer.py 2026-11`.\n\nSplit the program into four files: `data.py` to read and check, `draw.py` to draw, `mail.py` for the messages, and `invoicer.py` that joins them.\n\nWhat is needed:\n\n1. Read `customers.csv` and `orders.csv`. An order may take several rows. `"SAR 145"` and `"1,250"` are accepted numbers.\n2. An order with one wrong row is **refused as a whole**, with its reason shown. The same for an unknown customer or a wrong email.\n3. Numbers go by date: `INV-2026-0001`, saved in `state.json` **before** the drawing. A second run makes no new numbers.\n4. An order whose amount changed after its invoice was issued goes to the problems, and the invoice does not change.\n5. The invoice is a PDF in Arabic and English with a QR code, and takes any number of lines. After drawing, read it and make sure that it has the number and the total.\n6. The output is in `out/2026-11`: a file for each invoice, `all.pdf` for printing, `invoices.xlsx` with two sheets, and a folder `outbox` with the messages.\n7. No sending without `--send`, and no message twice.\n8. `python invoicer.py --test` tests all of this with a fake server.\n\nStart with `data.py` alone and print what it returns. Then the numbers, then the drawing, and the mail at the end. The invoices here are for training, as on day 5.'),
  data: `# ----- config.toml -----
seller = "متجر النور"
vat_number = "300000000000003"
from_email = "billing@example.com"
prefix = "INV"

# ----- input/customers.csv -----
id,name,email
C1,سارة علي,sara@example.com
C2,Omar Hassan,omar@example.com
C3,مؤسسة الأفق,ofuq@example.com
C4,Huda Saleh,huda.example.com

# ----- input/orders.csv -----
order,date,customer,product,qty,price
O-102,2026-11-05 10:15,C2,Notebook,8,11.50
O-101,2026-11-03 14:30,C1,ورق طابعة,10,18.50
O-101,2026-11-03 14:30,C1,حبر أسود,2,SAR 145
O-101,2026-11-03 14:30,C1,توصيل,1,25
O-103,2026-11-09 09:00,C3,Office chair with a high back and arms,3,"1,250"
O-104,2026-11-10 11:00,C9,Pen,5,2
O-105,2026-11-12 16:45,C2,Pen,5,2
O-105,2026-11-12 16:45,C2,Bag,two,640
O-106,2026-11-15 12:00,C4,Pen,5,2
O-107,2026-10-30 12:00,C1,Pen,5,2

# commands
python invoicer.py 2026-11
python invoicer.py --test

# expected answers
2026-11: 3 invoices (3 new), 3 problems, 1 orders of other months
  INV-2026-0001  O-101  sara@example.com      575.00 SAR
  INV-2026-0002  O-102  omar@example.com      105.80 SAR
  INV-2026-0003  O-103  ofuq@example.com    4,312.50 SAR
  problem O-104: unknown customer
  problem O-105: row 9: not a number: 'two'
  problem O-106: wrong email: huda.example.com
  total 4,993.30 SAR
  nothing was sent: look in outbox, then add --send
2026-11: 2 invoices (2 new), 1 problems, 0 orders of other months
  T-2026-0001  B  o@example.com         115.00 SAR
  T-2026-0002  A  a@example.com          75.90 SAR
  problem C: row 63: must be above zero: 'NaN'
  total 190.90 SAR
  sent 1, then the connection broke (test): run again
2026-11: 2 invoices (0 new), 1 problems, 0 orders of other months
  T-2026-0001  B  o@example.com         115.00 SAR
  T-2026-0002  A  a@example.com          75.90 SAR
  problem C: row 63: must be above zero: 'NaN'
  total 190.90 SAR
  sent 1, skipped 1 sent before
2026-11: 1 invoices (1 new), 1 problems, 0 orders of other months
  T-2026-0003  D  o@example.com           1.15 SAR
  problem B: changed after T-2026-0001 went out: it needs a credit note
  total 1.15 SAR
  nothing was sent: look in outbox, then add --send
all tests passed`,
  doneIf: [
    B('الناتج يطابق المتوقع، وفي التشغيل الثاني `(0 new)` بالأرقام نفسها.', 'The output matches the expected one, and a second run says `(0 new)` with the same numbers.'),
    B('فتحت `INV-2026-0001.pdf`: العربية متصلة ومن اليمين، والإجمالي 575.00.', 'You opened `INV-2026-0001.pdf`: the Arabic is joined and runs from the right, and the total is 575.00.'),
    B('قرأت رمز QR بهاتفك، وفككته بـ `read_qr` من اليوم الخامس، فظهرت القيم الخمس.', 'You read the QR code with your phone, opened it with `read_qr` of day 5, and the five values showed.'),
    B('فتحت ملفاً من `outbox`: المستلم صاحب الفاتورة، والمرفق فاتورته.', 'You opened a file from `outbox`: the receiver is the owner of the invoice, and the attachment is their invoice.'),
    B('غيرت سعراً في `O-102` وشغلت: ظهر في المشاكل، وملف PDF القديم كما هو.', 'You changed a price in `O-102` and ran it: it showed among the problems, and the old PDF is as it was.'),
    B('`--test` يطبع في آخره `all tests passed`.', '`--test` prints `all tests passed` at its end.')
  ],
  solution: B('**الترتيب هو الفكرة كلها:** اقرأ، افحص، أعط الأرقام، **احفظ الأرقام**، ارسم، اصنع الرسائل، ثم أرسل. لو انقطع البرنامج في أي مكان، فالتشغيل التالي يكمل بالأرقام نفسها.\n\n**الرفض بالطلب لا بالصف.** لو تجاوزنا الصف الخاطئ في `O-105` وحده، لخرجت فاتورة ناقصة بمبلغ يبدو سليماً. وهذا أخطر من عدم إصدارها.\n\n**`state.json` هو ذاكرة البرنامج:** آخر رقم في كل سنة، ورقم كل طلب ومبلغه، وهل أُرسل. لا نعتمد على وجود ملف PDF لنعرف أن الطلب صدرت فاتورته.\n\n**القراءة بعد الرسم** تكشف قالباً نسي المبلغ. ونبحث عن الأرقام اللاتينية فقط، لأن النص العربي المستخرج لا يوثق به.\n\n**`server` يأتي من الخارج**، فيعمل `run` مع خادم حقيقي أو وهمي دون أي فرق. هكذا اختبرنا انقطاع الاتصال دون أن ينقطع شيء.\n\nوما ليس فيه: إشعارات دائنة، ومستخدمان في وقت واحد، ومتطلبات المرحلة الثانية. الأولان يحتاجان إلى قاعدة بيانات، وتبدأ بها في الشهر القادم.',
    '**The order is the whole idea:** read, check, give the numbers, **save the numbers**, draw, make the messages, then send. If the program breaks off anywhere, the next run goes on with the same numbers.\n\n**An order is refused, not a row.** If we skipped only the wrong row of `O-105`, a short invoice would go out with an amount that looks right. That is worse than not issuing it.\n\n**`state.json` is the memory of the program:** the last number of each year, the number and total of each order, and if it was sent. We do not look for a PDF file to know that an order has its invoice.\n\n**Reading after drawing** finds a layout that forgot the amount. We look only for the Latin digits, as Arabic text taken out of a PDF is not to be trusted.\n\n**The `server` comes from outside**, so `run` works with a real server or a fake one with no difference. That is how we tested a lost connection without losing any.\n\nWhat it does not have: credit notes, two users at the same time, and what phase two asks for. The first two need a database, which you start on next month.'),
  solutionCode: `# ----- data.py -----
"""Reads customers and orders. An order with one bad row is refused as a whole: no half invoices."""
import csv
import re
from datetime import datetime
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP

VAT = Decimal("0.15")
EMAIL = re.compile(r"[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+", re.ASCII)


def money(x):
    return x.quantize(Decimal("0.01"), ROUND_HALF_UP)


def to_number(text):
    clean = re.sub(r"SAR|,|\\s", "", text, flags=re.I)
    try:
        number = Decimal(clean)
    except InvalidOperation:
        raise ValueError(f"not a number: {text!r}") from None
    if not number.is_finite() or number <= 0:
        raise ValueError(f"must be above zero: {text!r}")
    return number


def read_csv(path, columns):
    with open(path, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        lost = set(columns) - set(reader.fieldnames or [])
        if lost:
            raise SystemExit(f"{path.name}: missing columns {', '.join(sorted(lost))}")
        return [{c: (row[c] or "").strip() for c in columns} for row in reader]


def read_orders(folder, month):
    """Returns (good orders by date, problems as (order, text), number of orders of other months)."""
    customers = {r["id"]: r for r in read_csv(folder / "customers.csv", ["id", "name", "email"])}
    orders, problems = {}, {}
    for n, r in enumerate(read_csv(folder / "orders.csv", ["order", "date", "customer", "product", "qty", "price"]), 2):
        order = orders.setdefault(r["order"], {"id": r["order"], "lines": [], "heads": set()})
        order["heads"].add((r["date"], r["customer"]))
        try:
            order["when"] = datetime.strptime(r["date"], "%Y-%m-%d %H:%M")
            qty, price = to_number(r["qty"]), to_number(r["price"])
            if not r["order"] or not r["product"]:
                raise ValueError("the order number or the product is empty")
            order["lines"].append((r["product"], qty, price, money(qty * price)))
        except ValueError as e:
            problems.setdefault(r["order"], f"row {n}: {e}")
    good, other = [], 0
    for key, order in orders.items():
        if "when" in order and order["when"].strftime("%Y-%m") != month:
            other += 1
            problems.pop(key, None)
            continue
        customer = customers.get(next(iter(order["heads"]))[1])
        if key in problems:
            continue
        if len(order["heads"]) > 1:
            problems[key] = "its rows have different dates or customers"
        elif customer is None:
            problems[key] = "unknown customer"
        elif not EMAIL.fullmatch(customer["email"]):
            problems[key] = f"wrong email: {customer['email']}"
        else:
            net = sum((line[3] for line in order["lines"]), Decimal(0))
            vat = money(net * VAT)
            good.append(order | {"customer": customer, "net": net, "vat": vat, "total": net + vat})
    good.sort(key=lambda o: (o["when"], o["id"]))
    return good, sorted(problems.items()), other

# ----- draw.py -----
"""Draws one invoice as a PDF, and checks the file that came out."""
import base64
import io
import os
from datetime import timedelta
from pathlib import Path

import arabic_reshaper
import qrcode
from bidi.algorithm import get_display
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Image, KeepTogether, SimpleDocTemplate, Spacer, Table, TableStyle

FONTS = ["font.ttf", "C:/Windows/Fonts/arial.ttf", "/System/Library/Fonts/Supplemental/Arial.ttf",
         "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]
GREY, BLUE = colors.lightgrey, colors.HexColor("#DCE6F1")


def use_font():
    path = next((p for p in FONTS if Path(p).exists()), None)
    if path is None:
        raise SystemExit("put a font that has Arabic next to the program, named font.ttf")
    pdfmetrics.registerFont(TTFont("Ar", path))


def ar(text):
    shaped = get_display(arabic_reshaper.reshape(text))
    known = pdfmetrics.getFont("Ar").face.charToGlyph
    return "".join(c if ord(c) in known else "?" for c in shaped)


def wrap(text, width, size=10):
    lines = []
    for word in text.split():
        if lines and pdfmetrics.stringWidth(ar(f"{lines[-1]} {word}"), "Ar", size) <= width:
            lines[-1] += " " + word
        else:
            lines.append(word)
    return "\\n".join(ar(line) for line in lines)


def qr(config, order):
    """Phase 1 of ZATCA: five values as TLV, then base64. The time of the order is Saudi time (UTC+3)."""
    stamp = (order["when"] - timedelta(hours=3)).strftime("%Y-%m-%dT%H:%M:%SZ")
    raw = b""
    for tag, value in enumerate([config["seller"], config["vat_number"], stamp, str(order["total"]), str(order["vat"])], 1):
        data = value.encode("utf-8")
        raw += bytes([tag, len(data)]) + data
    picture = io.BytesIO()
    qrcode.make(base64.b64encode(raw).decode()).save(picture, "PNG")
    picture.seek(0)
    return Image(picture, 38 * mm, 38 * mm, hAlign="LEFT")


def table(data, widths, *style, **options):
    t = Table(data, colWidths=[w * mm for w in widths], **options)
    t.setStyle(TableStyle([("FONT", (0, 0), (-1, -1), "Ar", 10, 14), ("ALIGN", (0, 0), (-1, -1), "RIGHT"),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"), *style]))
    return t


def draw(path, config, order):
    customer = order["customer"]["name"]
    head = table([["Invoice", ar("فاتورة")],
                  [f"Number: {order['number']}", ar("الرقم")],
                  [f"Date: {order['when']:%Y-%m-%d}", ar("التاريخ")],
                  [f"VAT number: {config['vat_number']}", ar("الرقم الضريبي")],
                  ["", ar(f"البائع: {config['seller']}")], ["", ar(f"العميل: {customer}")]], [85, 85],
                 ("ALIGN", (0, 0), (0, -1), "LEFT"), ("FONT", (0, 0), (-1, 0), "Ar", 18, 26))
    items = table([["Amount", "Price", "Qty", "Item / " + ar("الصنف")]]
                  + [[f"{amount:,.2f}", f"{price:,.2f}", f"{qty:f}", wrap(name, 78 * mm)] for name, qty, price, amount in order["lines"]],
                  [35, 30, 20, 85], ("BACKGROUND", (0, 0), (-1, 0), BLUE), ("LINEBELOW", (0, 0), (-1, -1), 0.4, GREY), repeatRows=1)
    sums = table([[f"{order['net']:,.2f}", "Net / " + ar("الصافي")], [f"{order['vat']:,.2f}", "VAT 15% / " + ar("الضريبة")],
                  [f"{order['total']:,.2f}", "Total SAR / " + ar("الإجمالي")]], [35, 135], ("FONT", (0, 2), (-1, 2), "Ar", 13, 18))
    tmp = path.with_suffix(".tmp")
    SimpleDocTemplate(str(tmp), pagesize=A4, title=f"Invoice {order['number']}", topMargin=18 * mm).build(
        [head, Spacer(1, 6 * mm), items, KeepTogether([sums, Spacer(1, 6 * mm), qr(config, order)])])
    text = "".join(page.extract_text() for page in PdfReader(tmp).pages)
    if order["number"] not in text or f"{order['total']:,.2f}" not in text:
        raise RuntimeError(f"{path.name}: the number or the total is not in the PDF")
    os.replace(tmp, path)

# ----- mail.py -----
"""Makes the messages, checks them, and sends them only when asked."""
import os
import smtplib
import ssl
from email.message import EmailMessage
from html import escape


def make(config, order, pdf):
    number, total, name = order["number"], f"{order['total']:,.2f}", order["customer"]["name"]
    msg = EmailMessage()
    msg["From"], msg["To"], msg["Subject"] = config["from_email"], order["customer"]["email"], f"Invoice {number}"
    msg.set_content(f"Hello {name},\\n\\nInvoice {number} of {total} SAR is attached.\\n\\n{config['seller']}\\n")
    msg.add_alternative(f"<p>Hello {escape(name)},</p><p>Invoice <b>{number}</b> of <b>{total} SAR</b> is attached.</p>"
                        f"<p>{escape(config['seller'])}</p>", subtype="html")
    msg.add_attachment(pdf.read_bytes(), maintype="application", subtype="pdf", filename=pdf.name)
    return msg


def connect():
    try:
        host, user, password = (os.environ[k] for k in ("SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD"))
    except KeyError as e:
        raise SystemExit(f"set {e.args[0]} in the environment first") from None
    server = smtplib.SMTP_SSL(host, 465, timeout=30, context=ssl.create_default_context())
    server.login(user, password)
    return server


def send_all(messages, server, sent, remember):
    """messages: {order: message}. Calls remember(order) after each success. Returns a line of text."""
    count = 0
    for key, msg in messages.items():
        if key in sent:
            continue
        try:
            server.send_message(msg)
        except smtplib.SMTPRecipientsRefused:
            print(f"  refused by the server: {msg['To']}")
            continue
        except (smtplib.SMTPServerDisconnected, OSError) as e:
            return f"sent {count}, then the connection broke ({e}): run again"
        remember(key)
        count += 1
    return f"sent {count}, skipped {len(messages.keys() & sent)} sent before"

# ----- invoicer.py -----
"""Orders in, invoices out: PDF, messages and an Excel list.

python invoicer.py 2026-11           makes the files, sends nothing
python invoicer.py 2026-11 --send    sends what was not sent before
python invoicer.py --test
"""
import json
import os
import smtplib
import sys
import tempfile
import tomllib
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font
from pypdf import PdfReader, PdfWriter

import mail
from data import read_orders
from draw import draw, use_font


def save_json(path, value):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(value, indent=1), encoding="utf-8")
    os.replace(tmp, path)


def give_numbers(orders, state, prefix):
    """Adds order["number"]; returns (orders to go on with, problems)."""
    good, problems = [], []
    for order in orders:
        old = state["orders"].get(order["id"])
        if old and old["total"] != str(order["total"]):
            problems.append((order["id"], f"changed after {old['number']} went out: it needs a credit note"))
            continue
        if not old:
            year = str(order["when"].year)
            state["last"][year] = state["last"].get(year, 0) + 1
            old = state["orders"][order["id"]] = {"number": f"{prefix}-{year}-{state['last'][year]:04d}",
                                                  "total": str(order["total"]), "sent": False}
        good.append(order | {"number": old["number"]})
    return good, problems


def excel(path, orders, problems):
    wb = Workbook()
    ws = wb.active
    ws.title = "Invoices"
    ws.append(["Number", "Date", "Customer", "Net", "VAT", "Total"])
    for o in orders:
        ws.append([o["number"], o["when"].date(), o["customer"]["name"], o["net"], o["vat"], o["total"]])
        ws.cell(ws.max_row, 3).data_type = "s"                       # a name that starts with "=" stays text
    if orders:
        end = ws.max_row
        ws.append(["Total", None, None] + [f"=SUM({c}2:{c}{end})" for c in "DEF"])
    for row in ws.iter_rows(min_row=2, min_col=4, max_col=6):
        for cell in row:
            cell.number_format = "#,##0.00"
    wrong = wb.create_sheet("Problems")
    wrong.append(["Order", "Problem"])
    for row in problems:
        wrong.append(row)
        for cell in wrong[wrong.max_row]:
            cell.data_type = "s"
    for sheet in (ws, wrong):
        sheet.freeze_panes = "A2"
        for cell in sheet[1]:
            cell.font = Font(bold=True)
        for column, width in zip("ABCDEF", (16, 30 if sheet is wrong else 12, 26, 12, 12, 12)):
            sheet.column_dimensions[column].width = width
    wb.save(path)


def run(folder, month, server=None):
    config = tomllib.loads((folder / "config.toml").read_text(encoding="utf-8"))
    state_file = folder / "state.json"
    state = json.loads(state_file.read_text(encoding="utf-8")) if state_file.exists() else {"last": {}, "orders": {}}
    before = len(state["orders"])
    orders, problems, other = read_orders(folder / "input", month)
    orders, changed = give_numbers(orders, state, config["prefix"])
    problems += changed
    save_json(state_file, state)                                     # the numbers first, the drawing after

    out = folder / "out" / month
    (out / "outbox").mkdir(parents=True, exist_ok=True)
    book, messages = PdfWriter(), {}
    for o in orders:
        pdf = out / f"{o['number']}.pdf"
        if not pdf.exists():                                         # an invoice that went out is never drawn again
            draw(pdf, config, o)
        book.append(pdf)
        messages[o["id"]] = mail.make(config, o, pdf)
        (out / "outbox" / f"{o['number']}.eml").write_bytes(bytes(messages[o["id"]]))
    if orders:
        book.write(out / "all.pdf")
    excel(out / "invoices.xlsx", orders, problems)

    print(f"{month}: {len(orders)} invoices ({len(state['orders']) - before} new), {len(problems)} problems, {other} orders of other months")
    for o in orders:
        print(f"  {o['number']}  {o['id']}  {o['customer']['email']:<18}{o['total']:>10,.2f} SAR")
    for key, text in problems:
        print(f"  problem {key}: {text}")
    print(f"  total {sum(o['total'] for o in orders):,.2f} SAR")
    if server is None:
        print("  nothing was sent: look in outbox, then add --send")
        return
    def remember(key):
        state["orders"][key]["sent"] = True
        save_json(state_file, state)
    sent = {k for k, v in state["orders"].items() if v["sent"]}
    print("  " + mail.send_all(messages, server, sent, remember))


class FakeServer:
    def __init__(self, breaks_after=99):
        self.left, self.box = breaks_after, []

    def send_message(self, msg):
        if not self.left:
            raise smtplib.SMTPServerDisconnected("test")
        self.left -= 1
        self.box.append((msg["To"], [a.get_filename() for a in msg.iter_attachments()]))


def test():
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        (folder / "input").mkdir()
        (folder / "config.toml").write_text('seller = "Al Noor"\\nvat_number = "300000000000003"\\nfrom_email = "b@example.com"\\nprefix = "T"\\n')
        (folder / "input/customers.csv").write_text("id,name,email\\n1,=1+1,a@example.com\\n2,Omar,o@example.com\\n", encoding="utf-8")
        orders = folder / "input/orders.csv"
        head = "order,date,customer,product,qty,price\\n"
        rows = [f"A,2026-11-02 10:00,1,Item {n},1,1.10\\n" for n in range(60)]
        orders.write_text(head + "".join(rows) + "B,2026-11-01 10:00,2,Pen,1,100\\nC,2026-11-01 10:00,2,Pen,NaN,1\\n")
        first, second = FakeServer(breaks_after=1), FakeServer()
        run(folder, "2026-11", first)
        run(folder, "2026-11", second)
        out = folder / "out/2026-11"
        assert first.box == [("o@example.com", ["T-2026-0001.pdf"])], first.box
        assert second.box == [("a@example.com", ["T-2026-0002.pdf"])], second.box
        assert len(PdfReader(out / "T-2026-0002.pdf").pages) > 1 and "75.90" in PdfReader(out / "T-2026-0002.pdf").pages[-1].extract_text()
        old = (out / "T-2026-0001.pdf").read_bytes()
        orders.write_text(head + "B,2026-11-01 10:00,2,Pen,1,200\\nD,2026-11-03 10:00,2,Pen,1,1\\n")
        run(folder, "2026-11")
        assert (out / "T-2026-0001.pdf").read_bytes() == old and (out / "T-2026-0003.pdf").exists()
    print("all tests passed")


if __name__ == "__main__":
    use_font()
    args = sys.argv[1:]
    if args == ["--test"]:
        test()
    elif args and len(args[0]) == 7 and args[1:] in ([], ["--send"]):
        run(Path("."), args[0], mail.connect() if "--send" in args else None)
    else:
        raise SystemExit(__doc__)`,
  pitfalls: [
    B('**رسمت قبل حفظ الأرقام.** انقطع البرنامج، فأخذ طلب آخر رقم فاتورة خرجت. احفظ `state.json` أولاً.', '**You drew before saving the numbers.** The program broke off, and another order took the number of an invoice that was out. Save `state.json` first.'),
    B('**النص الذي يبدو عدداً.** `Decimal("NaN")` مقبولة، فالنص `NaN` في عمود الكمية لا يرفع خطأ وحده. لذلك في `to_number` الفحص `is_finite()`.', '**A text that passes for a number.** `Decimal("NaN")` is accepted, so the text `NaN` in the quantity column raises no error by itself. This is why `to_number` checks `is_finite()`.'),
    B('**تجربة على ملفات العمل.** جرّب في نسخة من المجلد، وإلا أخذت فواتير التجربة أرقاماً من تسلسلك الحقيقي.', '**Trials on the work files.** Try it in a copy of the folder, or your trial invoices take numbers from your real series.'),
    B('**أول إرسال كان إلى العملاء كلهم.** قبل `--send` الأولى: ضع بريدك في كل صفوف `customers.csv` في مجلد التجربة، وانظر إلى ما يصل.', '**The first sending went to all of the customers.** Before your first `--send`: in the trial folder put your own address in each row of `customers.csv`, and look at what arrives.')
  ],
  test: [
    Q(B('ما أول ما تتوقعه إذا أعادت `extract_text()` نصاً فارغاً من عقد ممسوح ضوئياً؟', 'What do you expect first when `extract_text()` returns an empty text from a scanned contract?'), [B('الصفحات صور', 'The pages are images'), B('الملف تالف ولا يفتح', 'The file is damaged'), B('كلمة المرور خاطئة', 'The password is wrong'), B('إصدار pypdf قديم', 'An old version of pypdf')], B('لا يوجد نص يُستخرج. تحتاج إلى OCR، ومراجعة ناتجه.', 'There is no text to take out. You need OCR, and a review of what it gives.')),
    T(B('كم صفحة تأخذ `writer.append("a.pdf", pages=(0, 3))`؟', 'How many pages does `writer.append("a.pdf", pages=(0, 3))` take?'), ['3', 'three'], B('مثل `range(0, 3)`: الصفحات الأولى والثانية والثالثة.', 'Like `range(0, 3)`: the first, second and third pages.')),
    Q(B('دمجت 12 ملفاً. ما الفحص الرخيص بعد الحفظ؟', 'You merged 12 files. What is the cheap check after saving?'), [B('عدد الصفحات يساوي مجموعها', 'The page count equals the sum'), B('حجم الملف أكبر من أول ملف فيها', 'The file is bigger than the first one'), B('اسم الملف ينتهي بـ `.pdf`', 'The name ends with `.pdf`'), B('الملفات الأصلية ما زالت في المجلد', 'The originals are still in the folder')], B('مجموع ضبط بسيط يكشف ملفاً ضاع أو دخل مرتين.', 'A simple control total that finds a file that was lost or taken twice.')),
    Q(B('كتب المستخدم الصفحات `3-1`. ما أفضل رد؟', 'The user typed the pages `3-1`. What is the best answer?'), [B('رسالة: البداية أكبر من النهاية', 'A message: the start is after the end'), B('ملف فارغ، ودون أي رسالة للمستخدم', 'An empty file, with no message to the user'), B('الصفحة الأولى وحدها', 'The first page by itself'), B('كل صفحات الملف احتياطاً', 'All of the pages, to be safe')], B('الإدخال غير واضح، فاسأل بدلاً من أن تخمن.', 'The input is not clear, so ask and do not guess.')),
    Q(B('فاتورة مورد: الصافي 200، والضريبة 30، والإجمالي المقروء 320. ماذا تفعل؟', 'A supplier invoice: net 200, VAT 30, and the total read is 320. What do you do?'), [B('ترسلها إلى قائمة المراجعة', 'Send it to the review list'), B('تصحح الإجمالي إلى 230 وتكمل', 'Correct the total to 230 and go on'), B('تأخذ الإجمالي لأنه الأهم', 'Take the total, as it matters most'), B('تحذف الفاتورة من الجدول', 'Drop the invoice from the table')], B('أحد الثلاثة قُرئ خطأ، ولا تعرف أيها. إنسان ينظر إلى الأصل.', 'One of the three was read wrongly and you do not know which. A person looks at the original.')),
    T(B('أي خاصية في `PdfReader` تعطيك معلومات مثل العنوان والمؤلف؟', 'Which property of `PdfReader` gives you details such as the title and author?'), ['metadata', 'reader.metadata', '.metadata'], B('`reader.metadata.title`، وقد تكون `None` إذا لم يكتبها أحد.', '`reader.metadata.title`, which may be `None` if nobody wrote it.')),
    Q(B('صفحة صُورت بالعرض. أي سطر يصححها؟', 'A page was scanned sideways. Which line puts it right?'), ['page.rotate(90)', 'page.rotate(45)', 'page.turn("left")', 'writer.rotate("a.pdf")'], B('الزاوية من مضاعفات 90 فقط، ثم أضف الصفحة إلى `PdfWriter` واحفظ.', 'The angle is only a multiple of 90. Then add the page to a `PdfWriter` and save.')),

    Q(B('في مستند Word، `Total: ` عادي و`575` عريض في الفقرة نفسها. كم run فيها على الأقل؟', 'In a Word document, `Total: ` is plain and `575` is bold in the same paragraph. How many runs does it have at least?'), ['2', '1', '3', '0'], B('كل run له تنسيق واحد، فتغير التنسيق يعني run جديداً.', 'Each run has one format, so a change of format means a new run.')),
    Q(B('استبدلت `{{total}}` في نص الفقرة ووضعته في أول run. ما الثمن؟', 'You replaced `{{total}}` in the paragraph text and put it in the first run. What is the price?'), [B('تنسيق واحد للفقرة كلها', 'One format for the whole paragraph'), B('ضياع الفقرات التي بعدها في المستند', 'The paragraphs after it in the document are lost'), B('القالب نفسه يتغير على القرص', 'The template itself changes on disk'), B('الأرقام تصبح صوراً', 'The numbers turn into images')], B('لذلك اجعل الفراغ المهم في فقرة وحده أو في خلية.', 'So keep an important blank in a paragraph or a cell of its own.')),
    T(B('أي دالة من `string.Template` تترك الفراغ الناقص كما هو دون خطأ؟', 'Which method of `string.Template` leaves a missing blank as it is, with no error?'), ['safe_substitute', 'safe_substitute()', '.safe_substitute()'], B('مناسبة للمعاينة فقط. للرسائل الحقيقية استعمل `substitute`.', 'It suits a preview only. For real letters use `substitute`.')),
    Q(B('لماذا تفحص كل الصفوف قبل كتابة أول خطاب؟', 'Why do you check all of the rows before writing the first letter?'), [B('حتى لا تتوقف في المنتصف', 'So that you do not stop half way'), B('لأن القالب يُفتح مرة واحدة فقط', 'Because a template opens only once'), B('لأن Word لا يقبل أكثر من مئة', 'Because Word takes no more than 100'), B('ليصبح كل خطاب أصغر حجماً', 'To make each letter smaller in size')], B('ثمانون خطاباً ثم خطأ يعني مجلداً لا تعرف ما الناقص فيه.', 'Eighty letters and then an error leave a folder where you do not know what is missing.')),
    Q(B('فقرة عربية في Word تبدأ من اليسار والنقطة في غير مكانها. ما الناقص؟', 'An Arabic paragraph in Word starts from the left with its full stop in the wrong place. What is missing?'), [B('`w:bidi` للفقرة', '`w:bidi` on the paragraph'), B('`get_display` للنص', '`get_display` on the text'), B('ترميز `utf-8-sig`', 'The encoding `utf-8-sig`'), B('خط أكبر للعنوان', 'A bigger font for the heading')], B('Word يصل الحروف ويرتبها بنفسه، ويحتاج فقط إلى الاتجاه. أما `get_display` فلبرامج الرسم مثل reportlab.', 'Word joins and orders the letters by itself and needs only the direction. `get_display` is for drawing tools such as reportlab.')),
    Q(B('كيف تجعل كل العناوين في التقرير زرقاء، ويغيرها المدير بعدك بسهولة؟', 'How do you make all the headings of a report blue, so that the manager can change them easily later?'), [B('تغير نمط `Heading 1`', 'Change the style `Heading 1`'), B('تلون كل run في كل عنوان', 'Colour each run of each heading'), B('تضع صورة زرقاء خلف العنوان', 'Put a blue image behind them'), B('تكتب العناوين في جدول أزرق', 'Write them in a blue table')], B('النمط مكان واحد، وتغييره يغير كل العناوين.', 'A style is one place, and changing it changes every heading.')),

    T(B('صورة 1600×1200 دخلت `thumbnail((400, 400))`. ما ارتفاعها الآن؟', 'A 1600×1200 image went through `thumbnail((400, 400))`. What is its height now?'), ['300', '300 px', '300px'], B('المقياس 400/1600 = 0.25، و1200 × 0.25 = 300.', 'The scale is 400/1600 = 0.25, and 1200 × 0.25 = 300.')),
    Q(B('صور المنتجات للموقع مربعة، ولا يجوز قطع أي جزء من المنتج. أي دالة؟', 'Product photos for the site are square, and no part of the product may be cut. Which function?'), ['ImageOps.pad', 'ImageOps.fit', 'Image.resize', 'Image.crop'], B('`pad` تضيف لوناً حولها، و`fit` تقطع الأطراف، و`resize` قد تمط.', '`pad` adds colour around it, `fit` cuts the edges, and `resize` may stretch.')),
    Q(B('شعار شفاف حُفظ JPEG بعد `convert("RGB")` فظهرت خلفيته سوداء. لماذا؟', 'A transparent logo was saved as JPEG after `convert("RGB")`, and its background is black. Why?'), [B('ظهر اللون المخفي تحت الشفافية', 'The colour hidden under it showed'), B('JPEG يحول الأبيض إلى أسود دائماً', 'JPEG always turns white into black'), B('الجودة أقل من 60', 'The quality is below 60'), B('الشعار حُفظ مرتين في الملف', 'The logo was saved twice in the file')], B('ضعه على خلفية بيضاء أولاً، والشفافية قناعاً.', 'Put it on a white background first, with its transparency as the mask.')),
    T(B('أي دالة في `ImageOps` تصحح اتجاه صورة الهاتف؟', 'Which function of `ImageOps` corrects the direction of a phone photo?'), ['exif_transpose', 'ImageOps.exif_transpose', 'exif_transpose()'], B('أول سطر بعد الفتح، وتعيد صورة جديدة فخذ ناتجها.', 'It is the first line after opening. It returns a new image, so keep its result.')),
    Q(B('صورة JPEG عندك بجودة 85. تحتاج إلى نسخة أصغر ثم أصغر. من أين تصنع الثانية؟', 'You have a JPEG photo and need a smaller copy, and then a smaller one. What do you make the second from?'), [B('من الأصل', 'From the original'), B('من النسخة الأولى الأصغر', 'From the first smaller copy'), B('من لقطة للشاشة', 'From a screenshot'), B('من نسخة PNG من الأولى', 'From a PNG of the first')], B('كل حفظ JPEG يخسر شيئاً، والخسارة تتراكم.', 'Each JPEG save loses something, and the losses add up.')),
    Q(B('في مجلد 500 صورة ملف نصي اسمه `x.jpg`. ماذا يفعل برنامج جيد؟', 'In a folder of 500 photos there is a text file named `x.jpg`. What does a good program do?'), [B('يسجله ويكمل', 'Notes it and goes on'), B('يتوقف حتى تحذفه بنفسك', 'Stops until you delete it'), B('يحذفه من المجلد', 'Deletes it from the folder'), B('ينسخه مع الصور دون ذكره', 'Copies it with the rest, unmentioned')], B('التقط `UnidentifiedImageError`، واذكر الاسم في التقرير الأخير.', 'Catch the `UnidentifiedImageError`, and name the file in the report at the end.')),
    O(B('رتّب معالجة صورة واحدة من هاتف.', 'Put in order the processing of one photo from a phone.'), [B('افتحها بـ `with`', 'Open it with `with`'), B('صحح اتجاهها', 'Correct its direction'), B('صغرها', 'Shrink it'), B('ضع العلامة المائية', 'Put the watermark on it'), B('احفظها في مجلد آخر', 'Save it to another folder')], B('التصغير بعد الاتجاه لأنهما يغيران العرض والارتفاع، والعلامة بعده لتبقى واضحة.', 'Shrinking comes after the direction, as both change width and height, and the mark comes after so that it stays clear.')),

    Q(B('أي سطر يأتي أولاً عند بناء رسالة فيها HTML ومرفق؟', 'Which line comes first when you build a message with HTML and an attachment?'), ['msg.set_content(text)', 'msg.add_alternative(html, subtype="html")', 'msg.add_attachment(data, ...)', 'server.send_message(msg)'], B('النص العادي أساس الرسالة، ثم البديل HTML، ثم المرفقات.', 'The plain text is the base of the message, then the HTML alternative, then the attachments.')),
    T(B('ما نوع المحتوى (MIME type) لملف PDF؟', 'What is the MIME type of a PDF file?'), ['application/pdf'], B('و`mimetypes.guess_type("a.pdf")` تعيده لك من الاسم.', '`mimetypes.guess_type("a.pdf")` gives it to you from the name.')),
    Q(B('لماذا لا تضع عناوين 200 عميل في `To` لرسالة واحدة؟', 'Why do you not put the addresses of 200 customers in the `To` of one message?'), [B('كل عميل يرى بريد الآخرين', 'Each sees the addresses of the others'), B('`EmailMessage` لا تقبل إلا مستلماً واحداً', '`EmailMessage` accepts only one receiver'), B('المرفق يصل إلى أول عميل فقط', 'Only the first one gets the attachment'), B('الموضوع يختفي من الرسالة', 'The subject vanishes from the message')], B('كشف بيانات العملاء، ومعها فاتورة كل منهم للجميع. رسالة لكل عميل.', 'It exposes customer data, and the invoice of each one to all. One message for each customer.')),
    Q(B('اسم العميل `Ali <b>` في رسالة HTML. ماذا تكتب؟', 'The name of a customer is `Ali <b>` in an HTML message. What do you write?'), ['escape(name)', 'str(name)', 'name.strip()', 'repr(name)'], B('`escape` من الوحدة `html`، فيظهر الاسم كما كُتب ولا يصبح وسماً.', '`escape` from the module `html`, so that the name shows as it was typed and does not become a tag.')),
    Q(B('عندك ملفات `.eml` جاهزة. ما أهم فحص قبل الإرسال؟', 'Your `.eml` files are ready. What is the most important check before sending?'), [B('المستلم هو صاحب الفاتورة المرفقة', 'The receiver owns the attached invoice'), B('عدد الملفات زوجي', 'The number of files is even'), B('أسماء الملفات أقصر من 20 حرفاً', 'The file names are under 20 letters'), B('الموضوع مكتوب بالإنجليزية فقط', 'The subject is only in English')], B('إرسال فاتورة عميل إلى آخر هو الخطأ الذي لا يُصلح باعتذار.', 'Sending the invoice of one customer to another is the mistake that an apology does not mend.')),
    T(B('على المنفذ 465، أي صنف من `smtplib` يفتح اتصالاً مشفراً من البداية؟', 'On port 465, which class of `smtplib` opens a connection that is encrypted from the start?'), ['SMTP_SSL', 'smtplib.SMTP_SSL'], B('أما 587 فيبدأ بـ `SMTP` ثم `starttls` قبل `login`.', 'Port 587 starts with `SMTP` and then `starttls` before `login`.')),
    Q(B('الخادم رفض عنواناً واحداً من 200. ماذا يفعل البرنامج؟', 'The server refused one address of 200. What does the program do?'), [B('يسجله ويرسل الباقي', 'Notes it and sends the rest'), B('يتوقف ويعيد الكل من البداية', 'Stops and sends all from the start'), B('يعيد المحاولة حتى ينجح', 'Tries again until it works'), B('يحذف العميل من الملف', 'Deletes the customer from the file')], B('الرفض دائم ويخص رسالة واحدة. أما انقطاع الاتصال فيوقف الجميع.', 'A refusal is lasting and is about one message. A lost connection stops everything.')),
    Q(B('كتبت سجل الإرسال بعد الحلقة. انقطع البرنامج بعد 50 رسالة. ماذا يحدث في التشغيل التالي؟', 'You write the sent log after the loop. The program broke off after 50 messages. What happens on the next run?'), [B('يصل إلى 50 عميلاً نسخة ثانية', '50 customers get a second copy'), B('يكمل من الرسالة 51 إلى آخر القائمة', 'It goes on from message 51 to the end'), B('يتوقف عند أول رسالة', 'It stops at the first message'), B('لا يرسل شيئاً أبداً', 'It never sends anything')], B('السجل لم يُكتب، فالبرنامج لا يعرف أنه أرسل. احفظ بعد كل رسالة.', 'The log was never written, so the program does not know that it sent. Save after each message.')),
    Q(B('كيف تختبر `send_all` كلها دون إنترنت؟', 'How do you test the whole of `send_all` with no internet?'), [B('تمرر لها كائناً وهمياً فيه `send_message`', 'Pass it a fake object with `send_message`'), B('ترسل إلى عناوين لا وجود لها على الإنترنت', 'Send to addresses that do not exist anywhere'), B('تفصل الشبكة ثم تشغلها وتنتظر الخطأ', 'Unplug the network, run it, wait for the error'), B('تقرأ الكود مرتين', 'Read the code twice')], B('الدالة لا تهتم بنوع الخادم ما دامت فيه الدالة المطلوبة.', 'The function does not care what the server is, as long as it has the method that is needed.')),

    T(B('الصافي 100.10 والضريبة 15%. ما الضريبة بعد التقريب والنصف إلى الأعلى؟', 'The net is 100.10 and the VAT is 15%. What is the VAT after rounding with halves going up?'), ['15.02'], B('100.10 × 0.15 = 15.015، والنصف يصعد مع `ROUND_HALF_UP`.', '100.10 × 0.15 = 15.015, and the half goes up with `ROUND_HALF_UP`.'), null, 'from decimal import Decimal, ROUND_HALF_UP\nprint((Decimal("100.10") * Decimal("0.15")).quantize(Decimal("0.01"), ROUND_HALF_UP))'),
    Q(B('في `Table` من reportlab، ماذا تفعل `repeatRows=1`؟', 'In a reportlab `Table`, what does `repeatRows=1` do?'), [B('تكرر العناوين في كل صفحة', 'Repeats the header on each page'), B('تكتب كل صف مرتين في الجدول', 'Writes each row of the table twice'), B('تسمح بصف واحد فقط في الصفحة', 'Allows one row on a page'), B('تكرر صف المجموع في النهاية', 'Repeats the total row at the end')], B('والجدول ينقسم بين الصفحات وحده مع `SimpleDocTemplate`.', 'The table splits over the pages by itself with `SimpleDocTemplate`.')),
    Q(B('عربية في PDF حروفها متصلة، لكن الجملة الطويلة تبدأ من السطر الأخير. ما الخطأ؟', 'Arabic in a PDF has joined letters, but a long sentence starts from the last line. What is the mistake?'), [B('التقسيم إلى أسطر جاء بعد القلب', 'Lines were cut after the reversing'), B('الخط ليس فيه حروف عربية', 'The font has no Arabic letters in it'), B('الصفحة مقلوبة 180 درجة', 'The page is turned by 180 degrees'), B('`reshape` استُدعيت مرتين', '`reshape` was called twice')], B('قسم النص الأصلي أولاً، ثم مرر كل سطر وحده.', 'Cut the original text first, and then pass each line by itself.')),
    Q(B('اسم البائع 10 حروف عربية بلا مسافات. ما بايت الطول في TLV؟', 'The name of the seller is 10 Arabic letters with no spaces. What is the length byte in TLV?'), ['20', '10', '12', '40'], B('كل حرف عربي بايتان في UTF-8، والطول بالبايتات.', 'Each Arabic letter is two bytes in UTF-8, and the length is in bytes.')),
    Q(B('ما الذي لا يفعله رمز QR الذي صنعته في هذا الأسبوع؟', 'What does the QR code that you made this week not do?'), [B('يحقق متطلبات المرحلة الثانية', 'Meet the needs of phase two'), B('يحمل مبلغ الضريبة', 'Carry the VAT amount'), B('يُقرأ بكاميرا أي هاتف حديث', 'Get read by the camera of a phone'), B('يقبل اسم بائع عربياً', 'Accept an Arabic seller name')], B('المرحلة الثانية تحتاج إلى XML وتوقيع وربط بمنصة «فاتورة».', 'Phase two needs an XML file, a signature and a connection to the Fatoora platform.')),
    Q(B('لماذا يُحفظ رقم الفاتورة في `state.json` قبل رسم PDF؟', 'Why is the invoice number saved in `state.json` before the PDF is drawn?'), [B('حتى لا يأخذه طلب آخر إذا انقطع', 'So no other order takes it after a break'), B('لأن reportlab تقرأ الرقم من هذا الملف مباشرة', 'Because reportlab reads the number straight from that file'), B('لأن JSON أسرع من PDF', 'Because JSON is faster than PDF'), B('حتى يظهر الرقم في اسم المجلد', 'So the number shows in the folder name')], B('التشغيل التالي يجد الرقم محجوزاً للطلب نفسه ويرسمه به.', 'The next run finds the number kept for the same order, and draws with it.')),
    T(B('كم رقماً جديداً يُصدر البرنامج إذا شغلته مرتين على ثلاثة طلبات سليمة؟', 'How many new numbers in all does the program issue if you run it twice on three good orders?'), ['3', 'three'], B('التشغيل الثاني يجد الطلبات الثلاثة في `state.json`، فيطبع `(0 new)`.', 'The second run finds the three orders in `state.json` and prints `(0 new)`.')),
    Q(B('طلب من أربعة صفوف، وكمية أحدها `two`. ماذا يفعل المشروع؟', 'An order has four rows, and the quantity of one is `two`. What does the project do?'), [B('يرفض الطلب كله ويذكر الصف', 'Refuses the whole order and names the row'), B('يصدر فاتورة بثلاثة صفوف فقط', 'Issues an invoice of only three rows'), B('يحول `two` إلى 2 ويكمل', 'Turns `two` into 2 and goes on'), B('يضع صفراً في مكانها ويصدرها', 'Puts a zero in its place and issues it')], B('فاتورة ناقصة تبدو سليمة أخطر من فاتورة لم تصدر.', 'A short invoice that looks right is more dangerous than one that was not issued.')),
    Q(B('المحاسب غيّر سعراً في طلب صدرت فاتورته. ما الذي يجب أن يحدث؟', 'The accountant changed a price in an order that has its invoice. What should happen?'), [B('يظهر في المشاكل ويبقى PDF كما هو', 'It shows as a problem; the PDF stays'), B('يُرسم PDF من جديد بالمبلغ الجديد', 'The PDF is drawn again with the new amount'), B('يأخذ الطلب رقماً ثانياً فوراً', 'The order takes a second number at once'), B('يتجاهل البرنامج التغيير دون ذكره', 'The program ignores it and says nothing')], B('الفاتورة عند العميل. التصحيح بإشعار دائن، وقراره لإنسان.', 'The customer has the invoice. The correction is a credit note, and a person decides on it.')),
    O(B('رتّب عمل برنامج الفواتير.', 'Put in order the work of the invoice program.'), [B('اقرأ وافحص الطلبات', 'Read and check the orders'), B('أعط الأرقام واحفظها', 'Give the numbers and save them'), B('ارسم ملفات PDF', 'Draw the PDF files'), B('اكتب الرسائل في `outbox`', 'Write the messages to `outbox`'), B('أرسل إذا طُلب ذلك', 'Send, if it was asked for')], B('كل خطوة تعتمد على ما قبلها، وما لا رجعة فيه في النهاية.', 'Each step rests on the one before it, and what cannot be undone comes at the end.')),
    Q(B('ماذا يضع البرنامج في `invoices.xlsx` تحت عمود الإجمالي؟', 'What does the program put in `invoices.xlsx` under the total column?'), ['=SUM(F2:F4)', '=SUM(F1:F4)', 'SUM(F2;F4)', '=TOTAL(F)'], B('ثلاث فواتير من الصف 2 إلى 4، والمعادلة تتحدث إذا عدل أحد رقماً.', 'Three invoices from row 2 to 4, and the formula follows if somebody edits a number.')),
    Q(B('لماذا يقرأ البرنامج ملف PDF بعد أن يرسمه؟', 'Why does the program read the PDF after drawing it?'), [B('ليتأكد أن الرقم والإجمالي فيه', 'To make sure the number and total are in it'), B('ليصحح ترتيب الحروف العربية في الصفحة', 'To correct the order of the Arabic letters on the page'), B('ليصغر حجمه قبل الإرسال', 'To make it smaller before sending'), B('لأن pypdf تحتاج إلى فتحه مرتين', 'Because pypdf has to open it twice')], B('فحص آلي رخيص. أما شكل الصفحة فتراه بعينك مرة لكل قالب.', 'A cheap automatic check. The look of the page you see with your own eyes, once for each layout.'))
  ]
};
