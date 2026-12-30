// Python week 20, day 6 — review, the month 5 project (a monthly sales report that makes and sends itself: figures, two charts, a page, a workbook, an email, a lock, a state file and a command), test bank.
// Checked 2026-12-30 on Python 3.14 with pandas 3.0.6, matplotlib 3.11.2 and openpyxl 3.1.5: the tests, the commands below, and report.html looked at in a browser, wide and narrow. No email was sent: SMTP was not tried here.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر: التقرير الذي يصنع نفسه', 'The month project: the report that makes itself'),
  goal: B('تجمع الشهر الخامس كله في أمر واحد يعمل أول كل شهر: يحسب، ويرسم، ويكتب الصفحة وملف Excel والرسالة، ولا يرسل شيئاً مرتين. ثم تختبر نفسك.', 'Put the whole fifth month into one command that runs on the first of each month: it counts, draws, writes the page, the workbook and the message, and sends nothing twice. Then test yourself.'),
  review: [
    B('عنوان الرسم هو النتيجة، والأعمدة تبدأ من الصفر، ولون واحد قوي.', 'The title of a chart is the finding, bars start from zero, and one colour is strong.'),
    B('الشهر مدى نصف مفتوح: `start <= day < end`. و«اليوم» يأتي من منطقة زمنية معلومة ويُمرر إلى الدوال.', 'A month is a half open span: `start <= day < end`. “Today” comes from a known time zone, and is handed to the functions.'),
    B('الخيارات تُفحص عند الباب بـ `type` و`choices`. والرموز: 0 نجاح، و1 فشل العمل، و2 خطأ في الكتابة.', 'Options are checked at the door with `type` and `choices`. The codes: 0 is success, 1 is failed work, and 2 is a mistake in the command.'),
    B('المسارات من `Path(__file__).resolve().parent`، لا من المجلد الحالي.', 'Paths start from `Path(__file__).resolve().parent`, and not from the current folder.'),
    B('علامة الإنجاز بعد العمل، والقفل حوله، وما فات يُلحق من ملف الحالة.', 'The done mark comes after the work, the lock goes around it, and what was missed is caught up from the state file.'),
    B('الصمت ليس نجاحاً: شيء آخر يفحص أن النبضة جاءت.', 'Silence is not success: something else checks that the heartbeat came.')
  ],
  project: B('**المشروع: التقرير الشهري** (`monthly/`). في أول كل شهر يصل إلى المدير بريد فيه سطر النتيجة ورسمان، ومعه ملف Excel. ولا أحد يفعل شيئاً بيده.\n\nالبيانات هي `orders.csv` الذي أخرجه مشروع الأسبوع الماضي في `year/out`. انسخه إلى المجلد. واكتب ستة ملفات صغيرة، لكل واحد عمل:\n\n1. **`figures.py`**: الأرقام فقط. `shift("2027-01", -1)` و`load` و`figures(orders, month)` و`sentences(f)`. لا ساعة فيه ولا طباعة. والشهر الذي لا بيانات له في الاتجاه **فارغ، لا صفر**.\n2. **`charts.py`**: رسمان يعودان `bytes`: اثنا عشر شهراً والشهر المطلوب بلون قوي، والمنتجات مرتبة. والعنوان نتيجة تُحسب من الأرقام.\n3. **`build.py`**: ثلاثة ملفات في `out/2026-12`: صفحة `report.html` في ملف واحد، و`report.xlsx` بأربع أوراق، و`message.eml` فيها الرسمان بـ `cid` وملف Excel مرفقاً.\n4. **`state.py`**: قفل `only_one`، وملف ما أُرسل `sent.json` يُكتب كاملاً أو لا يُكتب، و`waiting` تعيد الشهور التي تنتظر.\n5. **`report.py`**: الأمر، وفيه `build` و`all` و`status`، وخيار `--today` للتجربة، و`--dry-run`، وسجل يدور، ورموز خروج.\n6. **`test_report.py`**: كل فحص في مجلد مؤقت، ولا شيء يُرسل منه.\n\n**قواعد الأمان:**\n- بلا `SMTP_HOST` في البيئة تذهب الرسالة إلى مجلد `out/outbox`، فتفتحها وتراها. ابقَ على هذا حتى ترضى عنها.\n- شهر أُرسل لا يُرسل ثانية.\n- إن فشل شهر لم يُعلَّم، والتشغيل التالي يعيده.\n- ملف حالة تالف يوقف البرنامج. التخمين هنا معناه إرسال مكرر.\n\nوبعد أن تمر الفحوص، اكتب `run.bat` أو سطر cron من درس أمس، واضبط الجدول **بيدك**.',
    '**The project: the monthly report** (`monthly/`). On the first of each month the manager gets an email with the finding in one line and two charts, and with it an Excel file. Nobody does anything by hand.\n\nThe data is the `orders.csv` that last week’s project wrote into `year/out`. Copy it into the folder. Write six small files, each with one job:\n\n1. **`figures.py`**: only the numbers. `shift("2027-01", -1)`, `load`, `figures(orders, month)` and `sentences(f)`. It has no clock and prints nothing. In the trend a month with no data is **empty, and not zero**.\n2. **`charts.py`**: two charts that come back as `bytes`: twelve months with the wanted one in a strong colour, and the products in order. The title is a finding that is worked out from the numbers.\n3. **`build.py`**: three files in `out/2026-12`: a page `report.html` in one file, a `report.xlsx` with four sheets, and a `message.eml` with the two charts by `cid` and the workbook attached.\n4. **`state.py`**: a lock `only_one`, a file of what was sent, `sent.json`, that is written whole or not at all, and `waiting`, which returns the months that are waiting.\n5. **`report.py`**: the command, with `build`, `all` and `status`, an option `--today` for trying, a `--dry-run`, a log that rotates, and exit codes.\n6. **`test_report.py`**: each test works in a folder of its own, and nothing is sent from it.\n\n**The safety rules:**\n- With no `SMTP_HOST` in the environment the message goes to the folder `out/outbox`, where you open it and see it. Stay with that until you are happy with it.\n- A month that was sent is not sent again.\n- If a month fails, it is not marked, and the next run does it again.\n- A broken state file stops the program. To guess here means to send twice.\n\nWhen the tests pass, write the `run.bat` or the cron line of yesterday’s lesson, and set the schedule **by hand**.'),
  data: `# orders.csv: copy the file year/out/orders.csv of week 19 into the folder

# commands
python test_report.py
python report.py build 2026-12
python report.py all --dry-run --today 2027-01-01
python report.py all --today 2027-01-01
python report.py all --today 2027-01-04
python report.py status --today 2027-02-03

# expected answers
ok test_the_numbers
ok test_months
ok test_the_three_files
ok test_all_catches_up_and_never_sends_twice
ok test_a_failure_marks_nothing
ok test_one_at_a_time
ok test_the_command
all tests passed
would make and send 2026-12
2026-12: put in the outbox
nothing is waiting
sent: 2026-12
waiting: 2027-01`,
  doneIf: [
    B('الناتج يطابق المتوقع، وتشغيل `all` مرتين لم يضع في الصندوق إلا رسالة واحدة.', 'The output matches the expected one, and running `all` twice put only one message into the outbox.'),
    B('فتحت `message.eml` في برنامج البريد ورأيت الرسمين داخل الرسالة والملف مرفقاً.', 'You opened `message.eml` in your email program, and saw the two charts inside the message and the file attached.'),
    B('فتحت `report.html` على الهاتف وفهمت النتيجة في خمس ثوانٍ.', 'You opened `report.html` on a phone, and understood the finding in five seconds.'),
    B('شغّلت الأمر من مجلد آخر بمسار كامل، فعمل كما هو.', 'You ran the command from another folder with a full path, and it worked the same.'),
    B('حذفت أسطر ديسمبر من `orders.csv` وشغلت `all`: رمز 1، وسطر واضح، ولا علامة. ثم أعدتها فأصلح التشغيل التالي نفسه.', 'You removed the December lines from `orders.csv` and ran `all`: the code 1, a clear line, and no mark. Then you put them back, and the next run repaired itself.'),
    B('المهمة المجدولة عملت مرة والشاشة مقفلة، وظهرت في `report.log`.', 'The scheduled task ran once with the screen locked, and it shows in `report.log`.')
  ],
  solution: B('**الأرقام بعيدة عن كل شيء.** `figures.py` لا تعرف التاريخ ولا الملفات ولا البريد، فتُفحص بسبعة أسطر من البيانات. والجمل تُكتب مرة واحدة في `sentences`، فتقول الصفحة والرسالة والملف الشيء نفسه.\n\n**فارغ لا صفر.** `reindex(span)` تضع كل الشهور الاثني عشر، وما لا بيانات له يبقى `NaN`، ويكتب الرسم `no data`. لو ملأناه بصفر لقال الرسم إن المتجر لم يبع شيئاً.\n\n**«الآن» يُقرأ مرة واحدة** في `main` بتوقيت الرياض، ثم يصير `args.last` ويمشي إلى كل مكان. و`--today` تجعل يناير يأتي متى شئت.\n\n**لا يُرسل مرتين.** العلامة تُكتب بعد الإرسال، وبـ `os.replace` فلا يبقى نصف ملف. وداخل القفل نقرأ الحالة مرة ثانية، فقد يكون تشغيل آخر أنهى الشهر بين سؤالنا ودخولنا.\n\n**وماذا يبقى؟** إن انقطعت الكهرباء بين الإرسال والعلامة وصلت الرسالة مرتين. لا يمنع هذا تماماً أي برنامج. لذلك للرسالة `Message-ID` ثابت لكل شهر، فيستطيع برنامج البريد أن يعرف النسخة.\n\n**الأخطاء المتوقعة سطر، والباقي ضجيج.** نمسك `OSError` و`ValueError` و`KeyError` ونكتب تفاصيلها في السجل. وغيرها خطأ في الكود، فنتركه يظهر كاملاً.\n\n**لماذا `Agg`؟** لأن الجدول بلا شاشة. وبدونها قد تحاول `matplotlib` أن تفتح نافذة.',
    '**The numbers stay away from everything.** `figures.py` knows no date, no files and no email, so seven lines of data are enough to test it. The sentences are written once, in `sentences`, so the page, the message and the workbook say the same thing.\n\n**Empty, and not zero.** `reindex(span)` puts in all twelve months, one with no data stays a `NaN`, and the chart writes `no data`. If we filled it with a zero, the chart would say that the shop sold nothing.\n\n**“Now” is read once**, in `main`, by Riyadh time. Then it becomes `args.last` and goes everywhere from there. `--today` makes January come whenever you like.\n\n**It never sends twice.** The mark is written after the sending, and with `os.replace`, so there is never half a file. Inside the lock we read the state a second time, as another run may have finished the month between our question and our coming in.\n\n**What is left?** If the power is cut between the sending and the mark, the message comes twice. No program can prevent that completely. This is why the message has a fixed `Message-ID` for each month, so that an email program can tell that it is a copy.\n\n**An error that we expect is one line, and the rest is loud.** We catch `OSError`, `ValueError` and `KeyError`, and write their details to the log. Anything else is a mistake in the code, and we let it show in full.\n\n**Why `Agg`?** Because a schedule has no screen. Without it, `matplotlib` may try to open a window.'),
  solutionCode: `# ----- figures.py -----
"""The numbers of one month. No clock, no files written, no printing: easy to test."""
import pandas as pd

COLUMNS = ["date", "order", "customer", "city", "product", "qty", "price"]


def shift(month, by):
    """shift("2027-01", -1) is "2026-12"."""
    year, number = map(int, month.split("-"))
    months = year * 12 + number - 1 + by
    return f"{months // 12}-{months % 12 + 1:02}"


def load(path):
    orders = pd.read_csv(path)
    if missing := [name for name in COLUMNS if name not in orders.columns]:
        raise ValueError(f"{path}: no column {', '.join(missing)}")
    orders["date"] = pd.to_datetime(orders["date"], format="%Y-%m-%d")
    orders["month"] = orders["date"].dt.strftime("%Y-%m")
    orders["total"] = (orders["qty"] * orders["price"]).round(2)
    return orders


def shares(orders, column):
    out = orders.groupby(column, as_index=False).agg(orders=("order", "size"), sales=("total", "sum"))
    out["share"] = (out["sales"] / out["sales"].sum() * 100).round(1)
    return out.sort_values("sales", ascending=False).reset_index(drop=True)


def figures(orders, month):
    """All that the report says about a month, in one dictionary."""
    mine = orders[orders["month"] == month]
    if mine.empty:
        raise ValueError(f"there are no orders in {month}")
    span = [shift(month, back) for back in range(-11, 1)]
    trend = orders.groupby("month")["total"].sum().reindex(span)          # a month with no data stays empty: it is not zero
    sales, before = trend.iloc[-1], trend.iloc[-2]
    return {
        "month": month, "sales": round(float(sales), 2), "orders": len(mine), "customers": mine["customer"].nunique(),
        "before": None if pd.isna(before) else round(float(before), 2),
        "change": None if pd.isna(before) or before <= 0 else round(float(sales / before - 1) * 100, 1),
        "trend": trend, "products": shares(mine, "product"), "cities": shares(mine, "city"),
        "last_day": mine["date"].max().date(), "rows": mine[COLUMNS + ["total"]].sort_values("order"),
    }


def sentences(f):
    """The finding first. The email, the page and the workbook all use these same lines."""
    if f["change"] is None:
        compared = "there is no month before it to compare with"
    elif f["change"] == 0:
        compared = "the same as the month before"
    else:
        compared = f"{abs(f['change'])}% {'more' if f['change'] > 0 else 'less'} than the month before ({f['before']:,.2f})"
    top, city = f["products"].iloc[0], f["cities"].iloc[0]
    return [
        f"Sales of {f['sales']:,.2f} SAR, {compared}.",
        f"{f['orders']} orders from {f['customers']} customers.",
        f"{top['product']} brought the most: {top['sales']:,.2f} SAR, {top['share']}% of the sales.",
        f"{city['city']} is the first city, with {city['share']}%.",
        f"The data goes up to {f['last_day']:%d %B %Y}.",
    ]

# ----- charts.py -----
"""Two charts as PNG bytes. The title says the finding, and only one colour is strong."""
import io

import matplotlib

matplotlib.use("Agg")                       # no window: in a schedule there is no screen
import matplotlib.pyplot as plt

LOOK = {"figure.dpi": 110, "savefig.bbox": "tight", "font.size": 10, "axes.spines.top": False, "axes.spines.right": False,
        "axes.titlelocation": "left", "axes.titleweight": "bold", "axes.axisbelow": True}
MAIN, REST = "#0b63ce", "#b8c4d0"


def save(fig):
    box = io.BytesIO()
    fig.savefig(box, format="png")
    plt.close(fig)
    return box.getvalue()


def trend_chart(f):
    trend = f["trend"] / 1000
    with plt.rc_context(LOOK):
        fig, ax = plt.subplots(figsize=(7, 2.6))
        bars = ax.bar([month[5:] for month in trend.index], trend.fillna(0), color=[REST] * (len(trend) - 1) + [MAIN])
        ax.bar_label(bars, ["no data" if value != value else f"{value:.1f}" for value in trend], padding=2, fontsize=8)
        how = f"Sales {'rose' if f['change'] > 0 else 'fell'} {abs(f['change'])}% to" if f["change"] else "Sales of"
        ax.set_title(f"{how} {f['sales'] / 1000:.1f} thousand SAR", pad=12)
        ax.set_ylabel("Thousand SAR")
        return save(fig)


def product_chart(f):
    items = f["products"].iloc[::-1]
    with plt.rc_context(LOOK):
        fig, ax = plt.subplots(figsize=(7, 0.6 + 0.35 * len(items)))
        bars = ax.barh(items["product"], items["sales"], color=[REST] * (len(items) - 1) + [MAIN])
        ax.bar_label(bars, [f"{sales:,.0f}  ({share}%)" for sales, share in zip(items["sales"], items["share"])], padding=4, fontsize=9)
        ax.set_title(f"{items.iloc[-1]['product']} brought the most (SAR)")
        ax.set_xticks([])
        ax.spines["bottom"].set_visible(False)
        ax.margins(x=0.18)
        return save(fig)

# ----- build.py -----
"""The files of a month: report.html (one file, opens anywhere), report.xlsx, and message.eml."""
import base64
from email.message import EmailMessage
from html import escape

import pandas as pd

from charts import product_chart, trend_chart
from figures import sentences

STYLE = "body{font:16px/1.6 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem}img{max-width:100%}td,th{padding:.2rem .8rem;text-align:start}td+td,th+th{text-align:end}"
PERCENT = {"share": "share %"}


def table(frame):
    head = "".join(f"<th>{escape(name.title())}</th>" for name in frame.columns)
    lines = ("".join(f"<td>{escape(f'{value:,.2f}' if isinstance(value, float) else str(value))}</td>" for value in row) for row in frame.itertuples(index=False))
    return f"<table><tr>{head}</tr>" + "".join(f"<tr>{line}</tr>" for line in lines) + "</table>"


def html(f, trend_src, product_src):
    first, *rest = sentences(f)
    points = "".join(f"<li>{escape(line)}</li>" for line in rest)
    return (f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
            f"<title>Sales of {f['month']}</title><style>{STYLE}</style><h1>Sales of {f['month']}</h1><p><b>{escape(first)}</b></p><ul>{points}</ul>"
            f'<img src="{trend_src}" alt="{escape(first)}"><img src="{product_src}" alt="{escape(rest[1])}">'
            f"<h2>Products</h2>{table(f['products'].rename(columns=PERCENT))}<h2>Cities</h2>{table(f['cities'].rename(columns=PERCENT))}</html>")


def workbook(f, path):
    with pd.ExcelWriter(path, engine="openpyxl") as writer:
        pd.DataFrame({f"Sales of {f['month']}": sentences(f)}).to_excel(writer, sheet_name="Summary", index=False)
        for name, frame in (("Products", f["products"]), ("Cities", f["cities"]), ("Orders", f["rows"].assign(date=f["rows"]["date"].dt.date))):
            frame.to_excel(writer, sheet_name=name, index=False)
        for sheet in writer.sheets.values():
            sheet.freeze_panes = "A2"
            for column in sheet.columns:
                sheet.column_dimensions[column[0].column_letter].width = 2 + max(len(str(cell.value)) for cell in column)
                for cell in column[1:]:
                    if isinstance(cell.value, float):
                        cell.number_format = "#,##0.00"


def message(f, trend, products, xlsx, sender, people):
    mail = EmailMessage()
    mail["Subject"] = f"Sales of {f['month']}: {f['sales']:,.0f} SAR"
    mail["From"], mail["To"] = sender, ", ".join(people)
    mail["Message-ID"] = f"<sales-{f['month']}@{sender.split('@')[1]}>"           # the same month, the same message
    mail.set_content("\\n".join(sentences(f)) + "\\n\\nThe orders are in the attached workbook.\\n")
    mail.add_alternative(html(f, "cid:trend", "cid:products"), subtype="html")
    body = mail.get_payload()[1]
    body.add_related(trend, "image", "png", cid="<trend>")
    body.add_related(products, "image", "png", cid="<products>")
    mail.add_attachment(xlsx.read_bytes(), "application", "vnd.openxmlformats-officedocument.spreadsheetml.sheet", filename=f"sales-{f['month']}.xlsx")
    return mail


def build(f, folder, sender, people):
    """Writes the three files. Running it again writes them again, and nothing else happens."""
    folder.mkdir(parents=True, exist_ok=True)
    trend, products = trend_chart(f), product_chart(f)
    inside = ["data:image/png;base64," + base64.b64encode(picture).decode() for picture in (trend, products)]
    (folder / "report.html").write_text(html(f, *inside), encoding="utf-8")
    workbook(f, folder / "report.xlsx")
    (folder / "message.eml").write_bytes(bytes(message(f, trend, products, folder / "report.xlsx", sender, people)))
    return folder

# ----- state.py -----
"""What was done before, and one run at a time."""
import json
import os
import time
from contextlib import contextmanager

from figures import shift


class Busy(Exception):
    pass


@contextmanager
def only_one(path, dead_after=2 * 3600):
    """with only_one(path): a second run raises Busy. A lock older than two hours is from a run that died."""
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and time.time() - path.stat().st_mtime > dead_after:
        path.unlink()
    try:
        path.open("x").close()
    except FileExistsError:
        raise Busy(f"another run is working (or died): {path}") from None
    try:
        yield
    finally:
        path.unlink(missing_ok=True)


def read_sent(path):
    """month -> when it was sent. A broken file stops the program: to guess here is to send twice."""
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}


def mark_sent(path, month, when):
    sent = read_sent(path) | {month: when}
    new = path.with_suffix(".new")
    new.write_text(json.dumps(sent, indent=1), encoding="utf-8")
    os.replace(new, path)                   # all of the new file or all of the old one, and never a half


def waiting(sent, last, limit=6):
    """The months that nobody sent, from the one after the last sent up to \`last\`."""
    if not sent:
        return [last]
    month, out = shift(max(sent), 1), []
    while month <= last:
        out.append(month)
        month = shift(month, 1)
    if len(out) > limit:
        raise ValueError(f"{len(out)} months are waiting since {max(sent)}: look at the state file first")
    return out

# ----- report.py -----
"""The monthly sales report.

python report.py build [2026-12]        make the files of a month (last month, if none is given)
python report.py all --dry-run          what would be made and sent now?
python report.py all                    make and send every month that is waiting: this is the line for the schedule
python report.py status                 what was sent, and what is waiting
"""
import argparse
import logging
import os
import smtplib
import ssl
import sys
from datetime import date, datetime, timedelta, timezone
from logging.handlers import RotatingFileHandler
from pathlib import Path

from build import build
from figures import figures, load, shift
from state import Busy, mark_sent, only_one, read_sent, waiting

BASE = Path(__file__).resolve().parent      # not the current folder: a schedule starts somewhere else
RIYADH = timezone(timedelta(hours=3))
log = logging.getLogger("report")


def month(text):
    try:
        return datetime.strptime(text, "%Y-%m").strftime("%Y-%m")
    except ValueError:
        raise argparse.ArgumentTypeError(f"{text!r} is not a month like 2026-12") from None


def build_parser():
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--data", type=Path, default=BASE / "orders.csv", help="the orders (default: orders.csv beside the program)")
    common.add_argument("--out", type=Path, default=BASE / "out", help="the folder for the files, the log and the state")
    common.add_argument("--today", type=date.fromisoformat, default=None, help="work as if it were this day, to try it: 2027-01-01")
    parser = argparse.ArgumentParser(prog="report", description="The monthly sales report.")
    commands = parser.add_subparsers(dest="command", required=True, metavar="COMMAND")

    one = commands.add_parser("build", parents=[common], help="make the files of a month, and send nothing")
    one.add_argument("month", nargs="?", type=month, help="like 2026-12 (default: last month)")
    one.set_defaults(run=do_build)
    every = commands.add_parser("all", parents=[common], help="make and send the months that are waiting")
    every.add_argument("--dry-run", action="store_true", help="say what would be done, and do nothing")
    every.set_defaults(run=do_all)
    commands.add_parser("status", parents=[common], help="what was sent, and what is waiting").set_defaults(run=do_status)
    return parser


def make(orders, wanted, args):
    people = os.environ.get("REPORT_TO", "manager@example.com").split(",")
    folder = build(figures(orders, wanted), args.out / wanted, os.environ.get("REPORT_FROM", "reports@example.com"), people)
    log.info("made %s: %s", wanted, ", ".join(sorted(path.name for path in folder.iterdir())))
    return folder / "message.eml"


def deliver(eml, args):
    """With SMTP_HOST the message goes out. Without it, it goes to the folder outbox, where you can open it."""
    if host := os.environ.get("SMTP_HOST"):
        from email import message_from_bytes, policy
        with smtplib.SMTP_SSL(host, timeout=30, context=ssl.create_default_context()) as server:     # it checks who the server is
            server.login(os.environ["SMTP_USER"], os.environ["SMTP_PASSWORD"])
            server.send_message(message_from_bytes(eml.read_bytes(), policy=policy.SMTP))
        return "sent"
    outbox = args.out / "outbox"
    outbox.mkdir(exist_ok=True)
    (outbox / f"{eml.parent.name}.eml").write_bytes(eml.read_bytes())
    return "put in the outbox"


def do_build(args):
    make(load(args.data), args.month or args.last, args)


def do_all(args):
    state = args.out / "sent.json"
    months = waiting(read_sent(state), args.last)
    if not months:
        print("nothing is waiting")
    if args.dry_run:
        for wanted in months:
            print(f"would make and send {wanted}")
        return
    with only_one(args.out / "report.lock"):
        for wanted in months:
            if wanted in read_sent(state):              # the run before us did it while we were starting
                continue
            how = deliver(make(load(args.data), wanted, args), args)
            mark_sent(state, wanted, f"{datetime.now(RIYADH):%Y-%m-%d %H:%M}")     # after the work, and not before it
            log.info("%s: %s", wanted, how)
            print(f"{wanted}: {how}")


def do_status(args):
    sent = read_sent(args.out / "sent.json")
    print("sent:", ", ".join(sorted(sent)) or "nothing yet")
    print("waiting:", ", ".join(waiting(sent, args.last)) or "nothing")


def main(argv=None):
    args = build_parser().parse_args(argv)
    args.last = shift(f"{args.today or datetime.now(RIYADH).date():%Y-%m}", -1)
    args.out.mkdir(parents=True, exist_ok=True)
    handler = RotatingFileHandler(args.out / "report.log", maxBytes=200_000, backupCount=3, encoding="utf-8")
    handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
    log.setLevel(logging.INFO)
    log.addHandler(handler)
    try:
        args.run(args)
        return 0
    except Busy as error:
        log.warning("%s", error)
        print(f"report: {error}", file=sys.stderr)
        return 1
    except (OSError, ValueError, KeyError) as error:    # smtplib's errors are OSErrors too
        log.exception("failed")
        print(f"report: {type(error).__name__}: {error} (more in {args.out / 'report.log'})", file=sys.stderr)
        return 1
    finally:
        log.removeHandler(handler)
        handler.close()


if __name__ == "__main__":
    sys.exit(main())

# ----- test_report.py -----
"""python test_report.py      Each test works in a folder of its own, and never sends anything."""
import contextlib
import io
import json
import os
import tempfile
from datetime import date
from email import message_from_bytes, policy
from pathlib import Path

import pandas as pd

import report
from figures import figures, load, sentences, shift
from state import Busy, only_one, waiting

HEAD = "date,order,customer,city,product,qty,price\\n"
ROWS = ["2026-10-31,1,C1,Riyadh,Pen,10,10", "2026-11-01,2,C1,Riyadh,Desk,1,300", "2026-11-30,3,C2,Abha,Pen,10,10",
        "2026-12-01,4,C1,Riyadh,Desk,1,300", "2026-12-15,5,C3,<b>Jeddah</b>,Pen,3,10", "2026-12-31,6,C1,Riyadh,Pen,-1,10", "2027-01-01,7,C1,Abha,Pen,99,10"]


def folder_with(rows=ROWS):
    box = tempfile.TemporaryDirectory()
    Path(box.name, "orders.csv").write_text(HEAD + "\\n".join(rows) + "\\n", encoding="utf-8")
    return box


def call(folder, line, today="2027-01-04"):
    """(exit code, stdout, stderr) of one run of the command."""
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        try:
            code = report.main([*line.split(), "--data", f"{folder}/orders.csv", "--out", f"{folder}/out", "--today", today])
        except SystemExit as stop:
            code = stop.code
    return code, out.getvalue(), err.getvalue()


def test_the_numbers():
    with folder_with() as folder:
        f = figures(load(f"{folder}/orders.csv"), "2026-12")
    assert (f["sales"], f["orders"], f["customers"], f["before"], f["change"]) == (320, 3, 2, 400, -20.0)
    assert f["products"]["sales"].sum() == f["cities"]["sales"].sum() == f["sales"]
    assert list(f["trend"].index)[0] == "2026-01" and pd.isna(f["trend"]["2026-05"])            # empty, and not zero
    assert "20.0% less" in sentences(f)[0]


def test_months():
    assert (shift("2027-01", -1), shift("2026-12", 1), shift("2027-03", -12)) == ("2026-12", "2027-01", "2026-03")
    assert waiting({}, "2026-12") == ["2026-12"] and waiting({"2026-12": ""}, "2026-12") == []
    assert waiting({"2026-09": "", "2026-10": ""}, "2026-12") == ["2026-11", "2026-12"]


def test_the_three_files():
    with folder_with() as folder:
        assert call(folder, "build 2026-12")[0] == 0
        made = Path(folder, "out", "2026-12")
        page = (made / "report.html").read_text(encoding="utf-8")
        assert page.count("data:image/png;base64,") == 2 and "http" not in page and "<b>Jeddah" not in page
        book = pd.read_excel(made / "report.xlsx", sheet_name=None)
        assert list(book) == ["Summary", "Products", "Cities", "Orders"] and book["Orders"]["total"].sum() == 320
        mail = message_from_bytes((made / "message.eml").read_bytes(), policy=policy.default)
        ids = {part["Content-ID"] for part in mail.walk() if part.get_content_type() == "image/png"}
        text = mail.get_body(["html"]).get_content()
        assert ids == {"<trend>", "<products>"} and "cid:trend" in text and "cid:products" in text
        assert [part.get_filename() for part in mail.iter_attachments()] == ["sales-2026-12.xlsx"]
        assert not Path(folder, "out", "sent.json").exists()                                    # build sends nothing


def test_all_catches_up_and_never_sends_twice():
    with folder_with() as folder:
        assert call(folder, "all", "2026-11-02")[1] == "2026-10: put in the outbox\\n"
        assert call(folder, "all --dry-run")[1] == "would make and send 2026-11\\nwould make and send 2026-12\\n"
        assert len(list(Path(folder, "out", "outbox").iterdir())) == 1                          # the dry run did nothing
        assert call(folder, "all")[0] == 0 and len(list(Path(folder, "out", "outbox").iterdir())) == 3
        assert call(folder, "all") == (0, "nothing is waiting\\n", "")
        assert "sent: 2026-10, 2026-11, 2026-12\\nwaiting: nothing" in call(folder, "status")[1]


def test_a_failure_marks_nothing():
    with folder_with(ROWS[:3]) as folder:                                                       # nothing came for December
        code, out, err = call(folder, "all")
        assert code == 1 and "no orders in 2026-12" in err and not Path(folder, "out", "sent.json").exists()
        assert "Traceback" in Path(folder, "out", "report.log").read_text(encoding="utf-8")
        assert not Path(folder, "out", "report.lock").exists()                                  # the lock is free again
        Path(folder, "orders.csv").write_text(HEAD + "\\n".join(ROWS), encoding="utf-8")
        assert call(folder, "all")[1] == "2026-12: put in the outbox\\n"                         # the next run repairs it


def test_one_at_a_time():
    with folder_with() as folder:
        lock = Path(folder, "out", "report.lock")
        with only_one(lock):
            code, out, err = call(folder, "all")
            assert code == 1 and "another run" in err and lock.exists()                         # and it left our lock alone
        lock.write_text("")
        os.utime(lock, (0, 0))                                                                  # from a run that died long ago
        assert call(folder, "all")[0] == 0 and not lock.exists()


def test_the_command():
    with folder_with() as folder:
        for wrong in ("build 2026-13", "send", "", "all --today soon"):
            assert call(folder, wrong)[0] == 2, wrong
        home = os.getcwd()
        os.chdir(tempfile.gettempdir())                                                         # as a schedule does
        try:
            assert report.build_parser().parse_args(["status"]).data == Path(report.__file__).resolve().parent / "orders.csv"
        finally:
            os.chdir(home)
        Path(folder, "out").mkdir(exist_ok=True)
        Path(folder, "out", "sent.json").write_text("{half")
        assert call(folder, "all")[0] == 1                                                      # it stops, and does not guess


if __name__ == "__main__":
    os.environ.pop("SMTP_HOST", None)                                                           # nothing goes out from a test
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
            print("ok", name)
    print("all tests passed")`,
  pitfalls: [
    B('تقرير صُنع في أول الشهر وملف أحد الفروع لم يصل. الأرقام صحيحة لما وصل، والمدير يقرؤها كأنها كاملة. لذلك في التقرير سطر: البيانات حتى أي يوم.', 'A report made on the first, when the file of one branch has not come. The numbers are right for what came, and the manager reads them as complete. This is why the report has a line that says up to which day the data goes.'),
    B('تجربة البريد على عنوان المدير. اجعل `REPORT_TO` عنوانك أنت حتى تنتهي.', 'Trying the email on the manager’s address. Let `REPORT_TO` be your own address until you are done.'),
    B('حذف `sent.json` لتجربة سريعة ثم نسيانه. جرّب بـ `--out` في مجلد آخر، ولا تلمس الحالة الحقيقية.', 'Deleting `sent.json` for a quick try, and forgetting it. Try with an `--out` in another folder, and do not touch the real state.'),
    B('وضع `out/` في Git. فيه أرقام المبيعات وعناوين الناس. أضفه إلى `.gitignore`.', 'Putting `out/` into Git. It has the sales numbers and people’s addresses in it. Add it to `.gitignore`.')
  ],
  test: [
    Q(B('مبيعات 24 شهراً متتالياً لفرع واحد. أي رسم؟', 'The sales of one branch over 24 months in a row. Which chart?'), [B('خط', 'A line'), B('دائرة', 'A pie'), B('نقاط مبعثرة', 'A scatter'), B('مدرج تكراري', 'A histogram')], B('الزمن المتصل خط: العين تتبع الاتجاه. والدائرة لأجزاء قليلة من كل واحد.', 'Time that goes on is a line, as the eye follows the direction. A pie is for a few parts of one whole.')),
    Q(B('ماذا تفعل `fig.savefig(..., bbox_inches="tight")`؟', 'What does `fig.savefig(..., bbox_inches="tight")` do?'), [B('تضبط الحواف حول كل ما رُسم', 'It fits the edges around all that was drawn'), B('تصغر الملف بحذف الألوان الزائدة', 'It makes the file smaller by dropping colours'), B('تقرب الأعمدة بعضها من بعض', 'It moves the bars closer to each other'), B('تمنع تداخل النصوص على المحور', 'It keeps the texts of an axis apart')], B('بدونها قد تُقص الأسماء الطويلة عند حافة الصورة.', 'Without it, long names may be cut off at the edge of the picture.')),
    Q(B('لماذا تكتب `matplotlib.use("Agg")` في برنامج مجدول؟', 'Why do you write `matplotlib.use("Agg")` in a scheduled program?'), [B('ليرسم إلى ملف بلا شاشة', 'To draw into a file with no screen'), B('ليرسم أسرع على المعالج الرسومي', 'To draw faster on the graphics card'), B('لتظهر الحروف العربية متصلة', 'To make Arabic letters join'), B('ليحفظ الصورة بحجم أصغر', 'To save a smaller picture')], B('الخادم ليس فيه نافذة تُفتح. و`Agg` يرسم في الذاكرة ثم يحفظ.', 'A server has no window to open. `Agg` draws in memory, and then saves.')),
    Q(B('محور الأعمدة يبدأ من 90 في رسم أرسله زميلك. ماذا تقول له؟', 'The axis of the bars starts from 90 in a chart that a colleague sent. What do you say?'), [B('ابدأه من الصفر، فالطول هو الرقم', 'Start it from zero: length is the number'), B('اكتب في العنوان أن المحور مقصوص', 'Write in the title that the axis is cut'), B('ابدأه من 95 ليظهر الفرق أكثر', 'Start it from 95, to show the gap better'), B('لا شيء، فالأرقام على المحور صحيحة', 'Nothing, as the numbers on it are right')], B('العين تقارن أطوالاً. ولفرق صغير استعمل خطاً أو اكتب الفرق نفسه رقماً.', 'The eye compares lengths. For a small difference use a line, or write the difference itself as a number.')),
    Q(B('رسم بلونين: أحمر للخسارة وأخضر للربح. ما مشكلته؟', 'A chart has two colours: red for a loss, and green for a profit. What is its problem?'), [B('بعض الناس لا يفرق بينهما', 'Some people cannot tell them apart'), B('الأحمر لا يُطبع بالأبيض والأسود', 'Red cannot be printed in black and white'), B('لونان أقل من اللازم لرسم واحد', 'Two colours are too few for one chart'), B('الأخضر يظهر أكبر من الأحمر', 'Green looks larger than red')], B('نحو رجل من كل اثني عشر. أضف علامة أو كلمة، أو استعمل الأزرق والبرتقالي.', 'About one man in twelve. Add a sign or a word, or use blue and orange.')),
    Q(B('أين تضع الصورة لتظهر داخل رسالة البريد في أكثر البرامج؟', 'Where do you put a picture so that most email programs show it inside the message?'), [B('جزء مرتبط ومعه `cid:` في `src`', 'A related part, and a `cid:` address'), B('نص `data:` طويل في `src` مباشرة', 'A long `data:` text directly in the `src`'), B('مسار الملف على جهازك في `src`', 'The path on your computer in the `src`'), B('مرفق عادي واسمه مكتوب في النص', 'A plain attachment that the text names')], B('`add_related(png, "image", "png", cid="<sales>")`. وفي صفحة الويب `data:` مناسبة.', '`add_related(png, "image", "png", cid="<sales>")`. In a web page a `data:` is fine.')),
    Q(B('رسم الأشهر، وشهر بلا بيانات. ماذا ترسم مكانه؟', 'In a chart of months, one month has no data. What do you draw in its place?'), [B('فراغاً ومعه «لا بيانات»', 'A gap, with the words “no data”'), B('عموداً ارتفاعه صفر بلا كتابة', 'A bar with the height zero, and no words'), B('متوسط الشهرين حوله', 'The mean of the two months around it'), B('لا شيء، وتقرب الشهور من بعضها', 'Nothing, and the other months close up')], B('الصفر خبر: لم نبع شيئاً. والفراغ خبر آخر: لا نعرف.', 'A zero is news: we sold nothing. A gap is other news: we do not know.')),
    Q(B('التقرير يُعرض على شاشة هاتف. ما الذي تفعله بالرسم؟', 'The report will be read on a phone. What do you do with the chart?'), [B('أعمدة نائمة وأسماء قليلة وخط أكبر', 'Flat bars, few names, larger text'), B('دقة أعلى للصورة نفسها كما هي', 'The same picture with a higher resolution'), B('الرسم نفسه مقلوباً على جانبه', 'The same chart, turned on its side'), B('كل الرسوم في صورة واحدة عريضة', 'All charts together in one wide picture')], B('الدقة لا تكبر الكلام: الصورة العريضة تُصغر كلها على الهاتف.', 'A higher resolution does not make the words larger: a wide picture shrinks as a whole on a phone.')),
    Q(B('`df.plot()` أعادت `ax`. كيف تحفظ الصورة؟', '`df.plot()` returned an `ax`. How do you save the picture?'), [B('`ax.figure.savefig("a.png")`', '`ax.figure.savefig("a.png")`'), B('`ax.savefig("a.png", fig=True)`', '`ax.savefig("a.png", fig=True)`'), B('`df.plot.savefig("a.png")`', '`df.plot.savefig("a.png")`'), B('`ax.to_png("a.png")`', '`ax.to_png("a.png")`')], B('الحفظ عمل الصورة كلها `fig`، وكل `ax` يعرف صورته.', 'Saving is done by the whole figure, and each `ax` knows its own figure.')),
    Q(B('فاتورة مستحقة بعد 30 يوماً من 15 ديسمبر 2026. ما التاريخ؟', 'An invoice is due 30 days after 15 December 2026. What is the date?'), [B('`2027-01-14`', '`2027-01-14`'), B('`2027-01-15`', '`2027-01-15`'), B('`2027-01-13`', '`2027-01-13`'), B('`2026-12-45`', '`2026-12-45`')], B('ديسمبر 31 يوماً. و`timedelta(days=30)` تحسبها، ولا تجمعها أنت.', 'December has 31 days. `timedelta(days=30)` works it out, so you do not add it up yourself.'), 'from datetime import date, timedelta\nprint(date(2026, 12, 15) + timedelta(days=30))'),
    Q(B('لماذا الشرط `start <= day < end` أفضل من `day <= آخر يوم`؟', 'Why is `start <= day < end` better than `day <= the last day`?'), [B('لا يفقد ساعات اليوم الأخير', 'It does not lose the hours of the last day'), B('أسرع في قواعد البيانات الكبيرة', 'It is faster in large databases'), B('يعمل ولو كان التاريخ نصاً عربياً', 'It works even if the date is an Arabic text'), B('يشمل اليوم الأول من الشهر التالي', 'It takes in the first day of the next month')], B('طلب في 31 يناير الساعة 23:45 أكبر من `2027-01-31` لكنه أصغر من `2027-02-01`.', 'An order on 31 January at 23:45 is greater than `2027-01-31`, and less than `2027-02-01`.')),
    Q(B('كيف تجد آخر يوم من الشهر السابق ليوم `today`؟', 'How do you find the last day of the month before `today`?'), [B('`today.replace(day=1) - timedelta(days=1)`', '`today.replace(day=1) - timedelta(days=1)`'), B('`today - timedelta(days=30)`', '`today - timedelta(days=30)`'), B('`today.replace(month=today.month - 1)`', '`today.replace(month=today.month - 1)`'), B('`today.replace(day=31) - timedelta(days=31)`', '`today.replace(day=31) - timedelta(days=31)`')], B('أول الشهر موجود دائماً، واليوم الذي قبله هو المطلوب مهما كان طول الشهر.', 'The first of the month is always there, and the day before it is the one you want, however long that month is.')),
    Q(B('طرح تاريخ واعٍ من تاريخ ساذج. ماذا يحدث؟', 'You take a naive datetime from an aware one. What happens?'), [B('`TypeError`', '`TypeError`'), B('فرق بتوقيت UTC', 'The difference, in UTC'), B('فرق ينقصه ثلاث ساعات', 'A difference that is three hours short'), B('`timedelta(0)`', '`timedelta(0)`')], B('بايثون لا يخمن المنطقة. أعط كل وقت منطقته عند دخوله.', 'Python does not guess the zone. Give each time its zone when it comes in.'), 'from datetime import datetime, timezone\ntry:\n    datetime.now(timezone.utc) - datetime(2027, 1, 1)\nexcept TypeError:\n    print("TypeError")'),
    Q(B('أين تخزن وقت الطلب وكيف تعرضه؟', 'How do you store the time of an order, and how do you show it?'), [B('تخزنه UTC وتعرضه بتوقيت القارئ', 'Store it in UTC, and show it in the reader’s time'), B('تخزنه بتوقيت الخادم وتعرضه كما هو', 'Store it in the time of the server, and show it as it is'), B('تخزن اليوم فقط وتترك الساعة', 'Store the day only, and leave out the hour'), B('تخزنه نصاً كما كتبه المستخدم', 'Store it as the text that the user wrote')], B('UTC لا يتغير بالصيف ولا بنقل الخادم. والتحويل عند العرض فقط.', 'UTC does not change in summer, or when the server moves. You only convert it when you show it.')),
    Q(B('دالة `overdue(invoices)` تقرأ `date.today()` في داخلها. ما المشكلة؟', 'A function `overdue(invoices)` reads `date.today()` inside. What is the problem?'), [B('لا تستطيع اختبار يوم آخر', 'You cannot test another day'), B('تصير بطيئة مع كثرة الفواتير', 'It gets slow with many invoices'), B('لا تعمل يوم الجمعة والسبت', 'It does not work on Friday and Saturday'), B('تعيد دائماً يوم أول تشغيل', 'It always returns the day of the first run')], B('مرر `today` إليها. فتجرب السنة كلها في لحظة، وتعيد تقرير شهر قديم.', 'Hand `today` to it. Then you try a whole year in a moment, and can make the report of an old month again.')),
    Q(B('تقيس كم استغرق العمل. أي ساعة؟', 'You measure how long the work took. Which clock?'), [B('`time.perf_counter()`', '`time.perf_counter()`'), B('`datetime.now().time()`', '`datetime.now().time()`'), B('`time.time()`', '`time.time()`'), B('`date.today()`', '`date.today()`')], B('ساعة الحائط قد تُضبط أثناء القياس، فيظهر زمن سالب.', 'The clock on the wall may be set while you measure, and then you see a negative time.')),
    Q(B('`parser.add_argument("month")` و`parser.add_argument("--month")`. ما الفرق؟', '`parser.add_argument("month")` and `parser.add_argument("--month")`. What is the difference?'), [B('الأول لازم، والثاني اختياري', 'The first is needed, and the second optional'), B('الأول نص، والثاني علامة بلا قيمة', 'The first is a text, and the second a flag with no value'), B('الأول للأوامر الفرعية، والثاني للأمر الرئيسي', 'The first is for subcommands, and the second for the main one'), B('لا فرق، والشرطتان للزينة في المساعدة', 'None: the dashes are only for show in the help')], B('والاثنان يصلان في `args.month`، والفرق في طريقة كتابتهما فقط.', 'Both arrive in `args.month`, and the difference is only in how the user writes them.')),
    Q(B('`--format` يقبل `html` و`xlsx` فقط. ماذا تكتب؟', '`--format` takes only `html` and `xlsx`. What do you write?'), [B('`choices=["html", "xlsx"]`', '`choices=["html", "xlsx"]`'), B('`type=["html", "xlsx"]`', '`type=["html", "xlsx"]`'), B('`nargs=["html", "xlsx"]`', '`nargs=["html", "xlsx"]`'), B('`default=["html", "xlsx"]`', '`default=["html", "xlsx"]`')], B('وتظهر القائمة في المساعدة وفي رسالة الخطأ وحدها.', 'The list also shows in the help and in the error message, by itself.')),
    Q(B('دالة `type=` خاصة بك رفضت النص. ماذا ترفع لتظهر رسالتك؟', 'Your own `type=` function refuses a text. What do you raise so that your message shows?'), [B('`argparse.ArgumentTypeError`', '`argparse.ArgumentTypeError`'), B('`argparse.SUPPRESS`', '`argparse.SUPPRESS`'), B('`argparse.HelpFormatter`', '`argparse.HelpFormatter`'), B('`argparse.Namespace`', '`argparse.Namespace`')], B('`ValueError` تُقبل أيضاً، لكن المستخدم يرى رسالة عامة بلا شرحك.', 'A `ValueError` is taken as well, but the user sees a general message without your words.')),
    Q(B('فحص يجمع خيارين: `--from` بعد `--to`. أين تكتبه؟', 'A check on two options together: the `--from` is after the `--to`. Where do you write it?'), [B('بعد `parse_args`، ومعه `parser.error`', 'After `parse_args`, with `parser.error`'), B('في `type=` للخيار الأول منهما', 'In the `type=` of the first of them'), B('في `choices=` للخيار الثاني', 'In the `choices=` of the second'), B('في `help=`، والمستخدم ينتبه', 'In the `help=`, and the user takes care')], B('`type` ترى قيمة واحدة. و`parser.error` تكتب الرسالة وتخرج بالرمز 2.', '`type` sees only one value. `parser.error` writes the message and leaves with the code 2.')),
    Q(B('ماذا تفعل `make.set_defaults(run=do_make)`؟', 'What does `make.set_defaults(run=do_make)` do?'), [B('تربط الأمر الفرعي بدالته', 'It ties the subcommand to its function'), B('تشغل الدالة حين يُبنى الـ parser', 'It runs the function while the parser is built'), B('تجعل `make` الأمر الافتراضي', 'It makes `make` the default command'), B('تضيف خياراً اسمه `--run`', 'It adds an option named `--run`')], B('ثم `args.run(args)` سطر واحد لكل الأوامر.', 'Then `args.run(args)` is one line for all of the commands.')),
    Q(B('`--dry-run` تقول: سأحذف 3 ملفات. والتشغيل الحقيقي حذف 5. ما الخطأ في الكود؟', '`--dry-run` says: I would delete 3 files. The real run deleted 5. What is wrong in the code?'), [B('كل واحد يحسب قائمته بطريقته', 'Each of them works out its own list'), B('`--dry-run` لا تصلح مع الحذف', '`--dry-run` is no use with deleting'), B('يجب أن تكون `--dry-run` هي الأصل', 'The `--dry-run` has to be the default'), B('الملفان الزائدان محميان من الحذف', 'The two others are protected files')], B('قائمة واحدة تُحسب مرة، ثم تُطبع أو تُنفذ.', 'There is one list, worked out once, and then it is printed or carried out.')),
    Q(B('أي مكان يغلب غيره؟', 'Which place wins over the others?'), [B('الخيار المكتوب في الأمر', 'The option written in the command'), B('متغير البيئة على الجهاز', 'The environment variable'), B('السطر في ملف الإعدادات', 'The line in the settings file'), B('القيمة الافتراضية في الكود', 'The default value in the code')], B('الأقرب إلى المستخدم وإلى هذه المرة. والافتراضي أضعفها.', 'What is closest to the user and to this one time. The default is the weakest.')),
    Q(B('`python export.py > orders.csv` أعطى ملفاً أول سطر فيه `reading...`. ما الإصلاح؟', '`python export.py > orders.csv` gave a file whose first line is `reading...`. What is the repair?'), [B('اكتب الرسائل على `stderr`', 'Write the messages to `stderr`'), B('احذف السطر الأول بعد الحفظ', 'Delete the first line after saving'), B('اكتب الرسائل بعد البيانات', 'Write the messages after the data'), B('استعمل `>>` بدل `>`', 'Use `>>` in place of `>`')], B('`>` تأخذ `stdout` وحدها. فالرسائل تبقى على الشاشة والملف نظيف.', '`>` takes only `stdout`. So the messages stay on the screen, and the file is clean.')),
    Q(B('ما معنى `*/10 8-16 * * *`؟', 'What does `*/10 8-16 * * *` mean?'), [B('كل عشر دقائق من 08:00 إلى 16:50', 'Each ten minutes, from 08:00 to 16:50'), B('كل عشر ساعات من يوم 8 إلى 16', 'Each ten hours, from the 8th to the 16th'), B('الدقيقة العاشرة من كل ساعة 8 إلى 16', 'Minute ten of each hour from 8 to 16'), B('عشر مرات بين 08:00 و16:00', 'Ten times between 08:00 and 16:00')], B('الساعة 16 داخلة في المدى، فآخر مرة هي 16:50، لا 16:00.', 'The hour 16 is included in the range, so the last time is 16:50, and not 16:00.')),
    Q(B('كتبت `0 8 1 * 5` وتريد: أول الشهر إن كان جمعة. ماذا يحدث؟', 'You wrote `0 8 1 * 5`, and want: the first of the month if it is a Friday. What happens?'), [B('يعمل أول الشهر، ويعمل كل جمعة أيضاً', 'It runs on the first, and also on each Friday'), B('يعمل أول الشهر إن كان جمعة فقط', 'It only runs on a first that is a Friday'), B('يعمل في أول جمعة من كل شهر', 'It runs on the first Friday of each month'), B('لا يعمل، لأن السطر غير مقبول', 'It does not run, as the line is not accepted')], B('الحقلان معاً «أو». فاكتب `0 8 1 * *` وافحص اليوم في البرنامج.', 'The two fields together mean “or”. So write `0 8 1 * *`, and check the day in the program.')),
    Q(B('Last Run Result في Task Scheduler يعرض `0x1`. ما الخطوة التالية؟', 'Last Run Result in Task Scheduler shows `0x1`. What do you do next?'), [B('تقرأ سجل البرنامج', 'Read the log of the program'), B('تحذف المهمة وتنشئها من جديد', 'Delete the task, and make it again'), B('تزيد ساعة بين التشغيلين', 'Put an hour more between the runs'), B('لا شيء، فالواحد معناه نجاح', 'Nothing, as one means success')], B('المهمة بدأت والبرنامج خرج بالرمز 1. السبب مكتوب في سجله هو.', 'The task started, and the program left with the code 1. The reason is in its own log.')),
    Q(B('وجدت `report.lock` من أمس، ولا شيء يعمل. ما الذي حدث غالباً؟', 'You find a `report.lock` from yesterday, and nothing is running. What probably happened?'), [B('مات تشغيل قبل أن يصل إلى `finally`', 'A run died before it got to its `finally`'), B('التشغيل نجح، والقفل علامة على ذلك', 'The run worked, and the lock is a sign of it'), B('تشغيلان صنعا الملف في اللحظة نفسها', 'Two runs made the file in the same moment'), B('الجدول يصنع القفل قبل موعده بيوم', 'The schedule makes the lock a day early')], B('انقطاع كهرباء أو إغلاق بالقوة. لذلك يُعد القفل القديم ميتاً بعد مدة.', 'A power cut, or a program closed by force. This is why an old lock counts as dead after a while.')),
    Q(B('متى تكتب أن ديسمبر أُرسل؟', 'When do you write that December was sent?'), [B('بعد أن يقبل خادم البريد الرسالة', 'After the mail server has taken the message'), B('قبل الاتصال بخادم البريد مباشرة', 'Just before you connect to the mail server'), B('في أول البرنامج مع أخذ القفل', 'At the start, together with the lock'), B('في الشهر التالي بعد أن يرد المدير', 'In the next month, after the manager answers')], B('علامة قبل العمل تعني شهراً ضائعاً إن انقطع الاتصال في الوسط.', 'A mark before the work means a lost month if the connection breaks in the middle.')),
    Q(B('لماذا تكتب `sent.json` إلى ملف جديد ثم `os.replace`؟', 'Why do you write `sent.json` into a new file, and then use `os.replace`?'), [B('كي لا يبقى نصف ملف إن انقطع العمل', 'So that no half file stays if the work is cut'), B('كي يحتفظ بكل النسخ القديمة منه', 'So that all of its old copies are kept'), B('لأن `write_text` لا تكتب فوق ملف', 'As `write_text` cannot write over a file'), B('ليصير الملف للقراءة فقط بعد ذلك', 'So that the file can only be read after it')], B('إما القديم كاملاً وإما الجديد كاملاً. والملف التالف هنا معناه إرسال مكرر.', 'You have all of the old one, or all of the new one. A broken file here means that things are sent twice.')),
    Q(B('خمسة تقارير في حلقة، وفشل الثاني. ما الأصح؟', 'There are five reports in a loop, and the second fails. What is right?'), [B('يكمل الباقي، ثم يخرج بالرمز 1', 'Do the others, and then leave with the code 1'), B('يقف عند الثاني، ويخرج بالرمز 0', 'Stop at the second, and leave with the code 0'), B('يعيد الثاني بلا توقف حتى ينجح', 'Repeat the second with no end, until it works'), B('يكمل الباقي، ويخرج بالرمز 0', 'Do the others, and leave with the code 0')], B('لا يعاقب المدير الرابع بخطأ الثاني، ولا يختفي الفشل.', 'The fourth manager does not suffer for the mistake of the second, and the failure does not hide.')),
    T(B('أي دالة في `ax` ترسم أعمدة نائمة؟ اكتب اسمها.', 'Which method of `ax` draws bars that lie down? Write its name.'), ['barh', 'barh()', 'ax.barh', 'ax.barh()', '.barh()'], B('مناسبة للأسماء الطويلة، والأول في الأسفل ما لم تقلب المحور.', 'It is right for long names. The first is at the bottom unless you turn the axis around.')),
    T(B('أي سطر يغلق الصورة `fig` ويحرر ذاكرتها؟', 'Which line closes the figure `fig`, and frees its memory?'), ['plt.close(fig)', 'plt.close(fig);', 'close(fig)', 'plt.close()', 'plt.close("all")'], B('تكتبه بعد كل حفظ في برنامج يرسم كثيراً، وإلا كبرت ذاكرته.', 'You write it after each save, in a program that draws many charts.')),
    T(B('كم يوماً في فبراير 2028؟', 'How many days are there in February 2028?'), ['29', '29 days'], B('2028 كبيسة. و`calendar.monthrange(2028, 2)[1]` تعرف ذلك.', '2028 is a leap year. `calendar.monthrange(2028, 2)[1]` knows that.'), {}, 'import calendar\nprint(calendar.monthrange(2028, 2)[1])'),
    T(B('ماذا يطبع هذا؟\n\n```\nprint(date(2027, 1, 4) - date(2026, 12, 28) > timedelta(days=7))\n```', 'What does this print?\n\n```\nprint(date(2027, 1, 4) - date(2026, 12, 28) > timedelta(days=7))\n```'), ['False'], B('الفرق سبعة أيام تماماً، و`>` تطلب أكثر من سبعة.', 'The difference is exactly seven days, and that is not more than seven.'), {}, 'from datetime import date, timedelta\nprint(date(2027, 1, 4) - date(2026, 12, 28) > timedelta(days=7))'),
    T(B('الطلب `2027-01-31T22:00:00+00:00`. ما تاريخه في الرياض؟ اكتبه مثل `2027-01-31`.', 'An order has the time `2027-01-31T22:00:00+00:00`. What is its date in Riyadh? Write it like `2027-01-31`.'), ['2027-02-01'], B('الرياض تسبق بثلاث ساعات، فهي الواحدة صباح أول فبراير.', 'Riyadh is three hours ahead, so it is one in the morning of the first of February.'), {}, 'from datetime import datetime, timedelta, timezone\nprint(datetime.fromisoformat("2027-01-31T22:00:00+00:00").astimezone(timezone(timedelta(hours=3))).date())'),
    T(B('أي قيمة لـ `action` تجعل `--verbose` علامة بلا قيمة؟', 'Which value of `action` makes `--verbose` a flag with no value?'), ['store_true', '"store_true"', "'store_true'", 'action="store_true"'], B('القيمة `True` إن كُتبت العلامة في الأمر، و`False` إن لم تُكتب.', 'The value is `True` if the flag is written, and `False` if it is not.')),
    T(B('أي خيار تضيفه `argparse` وحدها إلى كل برنامج؟', 'Which option does `argparse` add by itself to each program?'), ['--help', '-h', 'help', '-h, --help', '--help, -h'], B('تُكتب صفحتها من نصوص `help` و`description` التي أعطيتها أنت.', 'It is written from the `help` and `description` texts that you gave.')),
    T(B('اكتب بلغة cron: كل يوم أحد الساعة 07:30.', 'Write in cron: each Sunday at 07:30.'), ['30 7 * * 0', '30 07 * * 0', '30 7 * * 7', '30 07 * * 7', '30 7 * * SUN', '30 7 * * sun', '30 07 * * SUN'], B('الدقيقة، ثم الساعة، ثم نجمتان، والأحد 0 (وأكثر الأنظمة تقبل 7).', 'The minute, the hour, two stars, and Sunday is 0 (most systems take 7 as well).')),
    T(B('أي وضع في `open` يصنع الملف ويفشل إن كان موجوداً؟ حرف واحد.', 'Which mode of `open` makes a file, and fails if it is there? One letter.'), ['x', '"x"', "'x'"], B('الفحص والصنع خطوة واحدة، فلا يدخل بينهما تشغيل آخر.', 'Checking and making are one step, so no other run can come in between.')),
    T(B('ما الاستثناء الذي يرفعه `path.open("x")` إن كان الملف موجوداً؟', 'Which exception does `path.open("x")` raise if the file is there?'), ['FileExistsError'], B('تمسكه وتكتب سطراً واضحاً: تشغيل آخر ما زال يعمل.', 'You catch it, and say that another run is still working.'), {}, 'import tempfile, pathlib\nwith tempfile.TemporaryDirectory() as d:\n    p = pathlib.Path(d, "a")\n    p.touch()\n    try:\n        p.open("x")\n    except OSError as error:\n        print(type(error).__name__)'),
    O(B('رتّب ما يحدث في `report.py all` لشهر واحد.', 'Put in order what `report.py all` does for one month.'), [B('أخذ القفل', 'Take the lock'), B('حساب الأرقام', 'Work out the numbers'), B('رسم وكتابة الملفات الثلاثة', 'Draw, and write the three files'), B('تسليم الرسالة', 'Hand over the message'), B('كتابة الشهر في `sent.json`', 'Write the month into `sent.json`'), B('ترك القفل', 'Let go of the lock')], B('ما يصل إلى الناس قبل الأخير، والعلامة بعده مباشرة.', 'What reaches people comes near the end, and the mark right after it.')),
    O(B('برنامج يعمل بيدك ولا يعمل في الجدول. رتّب التشخيص.', 'A program works by hand, and not in the schedule. Put the search for the fault in order.'), [B('هل بدأت المهمة أصلاً؟', 'Did the task start at all?'), B('ما رمز الخروج؟', 'What is the exit code?'), B('ماذا في السجل؟', 'What is in the log?'), B('شغّل الأمر نفسه من مجلد آخر', 'Run the same command from another folder'), B('أصلح المسار وشغّل المهمة بيدك', 'Repair the path, and start the task by hand')], B('من الخارج إلى الداخل، وكل سؤال يخبرك هل تكمل أم تقف.', 'From the outside to the inside, and each answer tells you whether to go on.'))
  ]
};
