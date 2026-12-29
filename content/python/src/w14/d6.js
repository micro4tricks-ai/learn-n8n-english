// Python week 14, day 6 — review, project (a sales dashboard of one month as one HTML file, in English and in Arabic), test bank.
// Checked 2026-12-29 on Python 3.14 with Jinja2 3.1.6; the page was seen in Chromium at 320, 390, 700 and 1100 pixels in both languages (no sideways scroll,
// the digits of the amounts line up) and printed to PDF. Not opened on a real phone.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تبني لوحة مبيعات يكتبها برنامجك في ملف واحد، تعمل على الحاسوب والهاتف والورق، وبالعربية والإنجليزية، ثم تختبر نفسك.', 'Build a sales dashboard that your program writes as one file, which works on a computer, a phone and paper, in Arabic and in English, and then test yourself.'),
  review: [
    B('الهيكل: `doctype`، ثم `lang` و`dir`، ثم `charset` و`viewport` و`<title>`، ثم المحتوى بوسوم لها معنى.', 'The skeleton: `doctype`, then `lang` and `dir`, then `charset`, `viewport` and `<title>`, and then the content in tags with a meaning.'),
    B('الحقل يصل باسمه `name`، والمربع الفارغ لا يصل، والخادم يفحص كل شيء مرة أخرى.', 'A field arrives by its `name`, an unticked box does not arrive, and the server checks everything again.'),
    B('الأقوى يفوز: `id` ثم `class` ثم الوسم. وعند التساوي المكتوب أخيراً.', 'The stronger wins: `id`, then `class`, then the tag. If they are equal, the one written last.'),
    B('flex لاتجاه واحد، وgrid للأعمدة. و`repeat(auto-fill, minmax(12rem, 1fr))` تناسب كل الشاشات.', 'flex for one direction, grid for columns. `repeat(auto-fill, minmax(12rem, 1fr))` fits every screen.'),
    B('`start` و`end` بدل اليسار واليمين، إلا عمود الأرقام فهو على اليمين في اللغتين.', '`start` and `end` in place of left and right, except a column of numbers, which is on the right in both languages.'),
    B('كل قيمة تدخل الصفحة تُنظف: `html.escape`، أو Jinja2 مع `autoescape=True` و`StrictUndefined`.', 'Every value that goes into a page is escaped: `html.escape`, or Jinja2 with `autoescape=True` and `StrictUndefined`.')
  ],
  project: B('**لوحة المبيعات** (`dashboard/`). كل أول شهر يريد المدير صفحة واحدة يفتحها على هاتفه أو يطبعها. البيانات في `orders.csv`.\n\nالأمر: `python dashboard.py 2026-09`، ومع `ar` في آخره تخرج الصفحة نفسها بالعربية.\n\nملفان: `dashboard.py` للحساب، و`page.html` قالب Jinja2 للشكل. والناتج ملف واحد فيه تنسيقه، بلا ملفات أخرى، فيُرسل كما هو.\n\nالمطلوب:\n\n1. أربع بطاقات: الإيراد ومعه التغير عن الشهر السابق، وعدد الطلبات، ومتوسط الطلب، وأفضل مدينة ومعها نصيبها.\n2. أشرطة الإيراد لكل مدينة من الأكبر إلى الأصغر، من CSS وحده.\n3. جدول طلبات الشهر داخل صندوق يتحرك وحده على الهاتف.\n4. السطر الذي لا تُقرأ كميته أو سعره لا يوقف البرنامج، **ولا يُخفى**: يُكتب رقمه أسفل الصفحة وفي الناتج.\n5. النصوص الظاهرة في قاموس لكل لغة، والقالب واحد.\n6. كل القيم منظفة. في البيانات عميل اسمه `Omar <b>Adel`، ومدينة `Abha & Khamis`.\n7. لا تمرير أفقي بعرض 320، وتُطبع على A4 دون صف مقسوم.\n8. `--test`: الأرقام، وشهر بلا مبيعات، وشهر يناير الذي قبله ديسمبر من السنة الماضية، والوسوم كلها مغلقة.\n\nابدأ بدالة `view` واختبرها، قبل أن تكتب سطراً من HTML.',
    '**The sales dashboard** (`dashboard/`). At the start of each month the manager wants one page to open on a phone or to print. The data is in `orders.csv`.\n\nThe command: `python dashboard.py 2026-09`; with `ar` at the end, the same page comes out in Arabic.\n\nTwo files: `dashboard.py` for the sums, and `page.html`, a Jinja2 template, for the look. The output is one file with its styles inside and no other files, so it is sent as it is.\n\nWhat is needed:\n\n1. Four cards: the revenue with the change on the month before, the number of orders, the average order, and the best city with its share.\n2. Bars of the revenue of each city, from the biggest to the smallest, in CSS alone.\n3. A table of the orders of the month, in a box that moves on its own on a phone.\n4. A line whose quantity or price cannot be read does not stop the program, **and is not hidden**: its number is written at the bottom of the page and in the output.\n5. The visible texts are in a dictionary for each language, with one template.\n6. Every value is escaped. The data has a customer named `Omar <b>Adel`, and a city `Abha & Khamis`.\n7. No sideways scroll at a width of 320, and it prints on A4 with no row split.\n8. `--test`: the numbers, a month with no sales, a January whose month before is December of last year, and that all tags are closed.\n\nStart with the function `view` and test it, before you write a line of HTML.'),
  data: `# ----- orders.csv -----
date,order,customer,city,product,qty,price
2026-08-04,981,Sara Ahmed,Riyadh,Backpack,4,130.00
2026-08-11,984,Hassan & Sons,Jeddah,Paper A4,20,18.50
2026-08-23,990,Mona Khalid,Riyadh,Desk lamp,6,95.00
2026-09-01,1001,Sara Ahmed,Riyadh,Backpack,2,130.00
2026-09-02,1002,Omar <b>Adel,Jeddah,Notebook,10,12.50
2026-09-06,1003,Hassan & Sons,Abha & Khamis,Paper A4,15,18.50
2026-09-07,1004,Mona Khalid,Riyadh,Desk lamp,3,95.00
2026-09-13,1005,Sara Ahmed,Riyadh,Notebook,x,12.50
2026-09-14,1006,Laila Nasser,Jeddah,Backpack,3,130.00
2026-09-20,1007,Hassan & Sons,Riyadh,Paper A4,30,18.50
2026-09-27,1008,Omar <b>Adel,Hail,Desk lamp,1,95.00

# commands
python dashboard.py 2026-09
python dashboard.py 2026-09 ar
python dashboard.py --test

# expected answers
Revenue         1,987.50  +36.1% on the month before
Orders                 7
Average order     283.93
Best city         Riyadh  55% of all revenue
left out: line 9 (order 1005)
wrote out/dashboard-en.html
Revenue         1,987.50  +36.1% on the month before
Orders                 7
Average order     283.93
Best city         Riyadh  55% of all revenue
left out: line 9 (order 1005)
wrote out/dashboard-ar.html
all tests passed`,
  doneIf: [
    B('الناتج يطابق المتوقع، والسطر 9 مذكور في الصفحة وفي النافذة.', 'The output matches the expected one, and line 9 is mentioned in the page and in the window.'),
    B('الاسم `Omar <b>Adel` ظاهر كما هو، ولا شيء بعده عريض.', 'The name `Omar <b>Adel` shows as it is, with nothing bold after it.'),
    B('بعرض 320 من F12 لا يوجد تمرير أفقي للصفحة، والجدول يتحرك وحده.', 'At a width of 320 in F12 the page has no sideways scroll, and the table moves on its own.'),
    B('في الصفحة العربية تبدأ الأشرطة من اليمين، وتصطف خانات المبالغ تحت بعضها.', 'In the Arabic page the bars start from the right, and the digits of the amounts line up under one another.'),
    B('طبعتها PDF: الأشرطة ظاهرة، ولا صف مقسوم.', 'You printed it to PDF: the bars are there, and no row is split.'),
    B('غيّرت اسماً في القالب إلى اسم خاطئ، فوقف البرنامج وذكره، وبقيت الصفحة القديمة.', 'You changed a name in the template to a wrong one: the program stopped and gave it, and the old page is still there.')
  ],
  solution: B('**الحساب في `view` وحدها.** تعيد أعداداً ونصوصاً جاهزة، والقالب لا يجمع شيئاً. فاختبار الأرقام لا يحتاج إلى HTML.\n\n**القالب واحد للغتين.** `t` قاموس النصوص، و`dir` تأتي من اللغة. وكل التنسيق بـ `inline-start`، إلا `.num` فاتجاهها `ltr` ومكانها اليمين، لأن العدد يُكتب من اليسار في اللغتين.\n\n**`<bdi>` حول ما جاء من البيانات:** الأسماء قد تكون بالعربية أو الإنجليزية، ولا نريد أن يغير اسم ترتيب ما بجانبه. و`dir="ltr"` للتاريخ والنسبة.\n\n**السطر السيئ يُذكر.** الإيراد دونه أقل من الحقيقة، ومن يقرأ الصفحة يجب أن يعرف ذلك.\n\n**`{% else %}` في الحلقة** تعمل عندما تكون القائمة فارغة، فلا يظهر قسم فارغ بلا تفسير. والقسمة على الصفر محمية في ثلاثة أماكن: المتوسط، والنسبة، والشريط.\n\n**الملف يُكتب مؤقتاً ثم يُستبدل**، والقالب يُملأ كاملاً قبل ذلك، فالخطأ فيه لا يمس الصفحة القديمة.',
    '**The sums are in `view` alone.** It returns numbers and texts that are ready, and the template adds nothing up. So testing the numbers needs no HTML.\n\n**One template for both languages.** `t` is the dictionary of texts, and `dir` comes from the language. All of the styles use `inline-start`, except `.num`, whose direction is `ltr` and whose place is the right, as a number is written from the left in both languages.\n\n**A `<bdi>` around what came from the data:** names may be in Arabic or in English, and we do not want a name to change the order of what is next to it. The `dir="ltr"` is for dates and percentages.\n\n**The bad line is mentioned.** The revenue without it is lower than the truth, and the reader of the page has to know.\n\n**The `{% else %}` of the loop** works when the list is empty, so there is no empty part with no explanation. Division by zero is guarded in three places: the average, the share and the bar.\n\n**The file is written as a draft and then replaced**, and the template is filled in full before that, so a mistake in it does not touch the old page.'),
  solutionCode: `# ----- dashboard.py -----
"""Writes the sales dashboard of one month as a single HTML file.

python dashboard.py 2026-09         writes out/dashboard-en.html
python dashboard.py 2026-09 ar      the same page in Arabic
python dashboard.py --test
"""
import csv
import os
import re
import sys
from collections import defaultdict
from decimal import Decimal, InvalidOperation
from html.parser import HTMLParser
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, StrictUndefined

HERE = Path(__file__).parent
LABELS = {
    "en": {"title": "Sales", "revenue": "Revenue", "count": "Orders", "average": "Average order", "best": "Best city",
           "before": "on the month before", "of_all": "of all revenue", "cities": "Revenue by city", "orders": "Orders of the month",
           "columns": ["Order", "Date", "Customer", "City", "Total"], "nothing": "No sales this month.",
           "skipped": "Lines left out:", "currency": "All amounts are in SAR."},
    "ar": {"title": "المبيعات", "revenue": "الإيراد", "count": "الطلبات", "average": "متوسط الطلب", "best": "أفضل مدينة",
           "before": "عن الشهر السابق", "of_all": "من كل الإيراد", "cities": "الإيراد حسب المدينة", "orders": "طلبات الشهر",
           "columns": ["الطلب", "التاريخ", "العميل", "المدينة", "المبلغ"], "nothing": "لا مبيعات في هذا الشهر.",
           "skipped": "أسطر لم تُحسب:", "currency": "كل المبالغ بالريال السعودي."},
}


def money(value):
    return f"{value:,.2f}"


def read_orders(lines):
    """The good orders, and a short note for each bad line."""
    orders, skipped = [], []
    for number, row in enumerate(csv.DictReader(lines), start=2):
        try:
            total = int(row["qty"]) * Decimal(row["price"])
            orders.append({"order": row["order"], "date": row["date"], "customer": row["customer"], "city": row["city"], "total": total})
        except (ValueError, InvalidOperation):
            skipped.append(f"line {number} (order {row['order']})")
    return orders, skipped


def month_before(month):
    year, number = map(int, month.split("-"))
    return f"{year - 1}-12" if number == 1 else f"{year}-{number - 1:02}"


def view(orders, month, t):
    """All the sums that the page needs. The template adds nothing up."""
    now = [o for o in orders if o["date"].startswith(month)]
    total = sum((o["total"] for o in now), Decimal(0))
    before = sum((o["total"] for o in orders if o["date"].startswith(month_before(month))), Decimal(0))
    by_city = defaultdict(Decimal)
    for o in now:
        by_city[o["city"]] += o["total"]
    ranked = sorted(by_city.items(), key=lambda pair: (-pair[1], pair[0]))
    top = ranked[0][1] if ranked and ranked[0][1] else Decimal(1)
    cards = [
        {"name": t["revenue"], "value": money(total), "note": f"{(total - before) / before:+.1%}" if before else "", "words": t["before"]},
        {"name": t["count"], "value": str(len(now)), "note": "", "words": ""},
        {"name": t["average"], "value": money(total / len(now)) if now else "–", "note": "", "words": ""},
        {"name": t["best"], "value": ranked[0][0] if ranked else "–",
         "note": f"{ranked[0][1] / total:.0%}" if total else "", "words": t["of_all"]},
    ]
    return {"month": month, "cards": cards, "orders": now, "cities": [(name, f"{value / top:.1%}", value) for name, value in ranked]}


def build(orders, skipped, month, lang):
    env = Environment(loader=FileSystemLoader(HERE), autoescape=True, undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)
    env.filters["money"] = money
    t = LABELS[lang]
    return env.get_template("page.html").render(lang=lang, t=t, skipped=skipped, **view(orders, month, t))


def write_page(path, text):
    path.parent.mkdir(exist_ok=True)
    draft = path.with_name(path.name + ".tmp")
    draft.write_text(text, encoding="utf-8", newline="\\n")
    os.replace(draft, path)


class Tags(HTMLParser):
    """Counts the tags, and finds what is not closed in the right order."""
    def __init__(self):
        super().__init__()
        self.count, self.open, self.wrong = defaultdict(int), [], []

    def handle_starttag(self, tag, attrs):
        self.count[tag] += 1
        if tag != "meta":
            self.open.append(tag)

    def handle_endtag(self, tag):
        if not self.open or self.open.pop() != tag:
            self.wrong.append(tag)


def test():
    lines = ["date,order,customer,city,product,qty,price", "2026-12-30,1,A,Riyadh,Pen,2,10.00", "2027-01-02,2,<b>Omar,R&D,Pen,3,10.00",
             "2027-01-03,3,Sara,Riyadh,Pen,1,10.10", "2027-01-04,4,Sara,Riyadh,Pen,two,10.10"]
    orders, skipped = read_orders(lines)
    assert skipped == ["line 5 (order 4)"] and month_before("2027-01") == "2026-12" and month_before("2026-10") == "2026-09"
    data = view(orders, "2027-01", LABELS["en"])
    assert [c["value"] for c in data["cards"]] == ["40.10", "2", "20.05", "R&D"] and data["cards"][0]["note"] == "+100.5%"
    assert data["cities"] == [("R&D", "100.0%", Decimal("30.00")), ("Riyadh", "33.7%", Decimal("10.10"))]
    for lang, month in [("en", "2027-01"), ("ar", "2027-01"), ("en", "2030-05")]:
        page = build(orders, skipped, month, lang)
        tags = Tags()
        tags.feed(page)
        assert not tags.wrong and not tags.open, f"not closed: {tags.wrong or tags.open}"
        assert tags.count["b"] == 0, "a name became a tag"
        assert ('dir="rtl"' in page) == (lang == "ar")
        assert not re.search(r"(margin|padding|border)-(left|right)", page), "left or right breaks the Arabic page"
        assert ("&lt;b&gt;Omar" in page) == (month == "2027-01") and (LABELS[lang]["nothing"] in page) == (month == "2030-05")
    print("all tests passed")


def main(args):
    if args == ["--test"]:
        return test()
    if not args or not re.fullmatch(r"\\d{4}-(0[1-9]|1[0-2])", args[0]) or len(args) > 2 or args[-1] not in (args[0], *LABELS):
        raise SystemExit(__doc__)
    month, lang = args[0], args[1] if len(args) == 2 else "en"
    with open(HERE / "orders.csv", encoding="utf-8-sig", newline="") as f:
        orders, skipped = read_orders(f)
    path = HERE / "out" / f"dashboard-{lang}.html"
    write_page(path, build(orders, skipped, month, lang))
    for card in view(orders, month, LABELS["en"])["cards"]:
        print(f"{card['name']:<14}{card['value']:>10}  {card['note']} {card['words'] if card['note'] else ''}".rstrip())
    for note in skipped:
        print("left out:", note)
    print("wrote", path.relative_to(HERE).as_posix())


if __name__ == "__main__":
    main(sys.argv[1:])

# ----- page.html -----
<!doctype html>
<html lang="{{ lang }}" dir="{{ 'rtl' if lang == 'ar' else 'ltr' }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ t.title }} {{ month }}</title>
  <style>
    :root { --brand: #2f6f4e; --ink: #26302b; --muted: #5b6660; --line: #d5ddd8; --soft: #eef5f0; }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0 auto; padding: 1rem; max-width: 64rem; font-family: system-ui, sans-serif; line-height: 1.6; color: var(--ink); }
    h1, h2 { line-height: 1.25; }
    h2 { font-size: 1.15rem; margin-block: 2rem 0.5rem; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr)); gap: 1rem; margin: 0; }
    .card { padding: 1rem; background: var(--soft); border-inline-start: 4px solid var(--brand); break-inside: avoid; }
    .card dt { color: var(--muted); }
    .card dd { margin: 0; font-size: 1.6rem; font-weight: 700; overflow-wrap: anywhere; }
    .card small { display: block; font-size: 0.85rem; font-weight: 400; color: var(--muted); }
    .bars { display: grid; grid-template-columns: max-content minmax(3rem, 1fr) max-content; gap: 0.4rem 0.8rem; align-items: center; }
    .bar { block-size: 1.1rem; inline-size: var(--v); min-inline-size: 2px; background: var(--brand); print-color-adjust: exact; }
    .scroll { overflow-x: auto; }
    table { border-collapse: collapse; width: 100%; }
    th, td { padding: 0.45rem 0.75rem; text-align: start; border-bottom: 1px solid var(--line); white-space: nowrap; }
    .num { direction: ltr; text-align: right; font-variant-numeric: tabular-nums; }
    footer { margin-top: 2rem; font-size: 0.85rem; color: var(--muted); }
    @page { size: A4; margin: 15mm; }
    @media print { body { padding: 0; font-size: 10.5pt; } tr { break-inside: avoid; } h2 { break-after: avoid; } }
  </style>
</head>
<body>
  <header>
    <h1>{{ t.title }} <bdi dir="ltr">{{ month }}</bdi></h1>
  </header>
  <main>
    <dl class="cards">
{% for card in cards %}
      <div class="card"><dt>{{ card.name }}</dt><dd><bdi>{{ card.value }}</bdi>{% if card.note %}<small><bdi dir="ltr">{{ card.note }}</bdi> {{ card.words }}</small>{% endif %}</dd></div>
{% endfor %}
    </dl>

    <section>
      <h2>{{ t.cities }}</h2>
      <div class="bars">
{% for name, share, value in cities %}
        <bdi>{{ name }}</bdi><div class="bar" style="--v: {{ share }}"></div><span class="num">{{ value|money }}</span>
{% else %}
        <p>{{ t.nothing }}</p>
{% endfor %}
      </div>
    </section>

    <section>
      <h2>{{ t.orders }}</h2>
      <div class="scroll" tabindex="0" role="region" aria-label="{{ t.orders }}">
        <table>
          <thead><tr>{% for name in t.columns %}<th scope="col"{% if loop.last %} class="num"{% endif %}>{{ name }}</th>{% endfor %}</tr></thead>
          <tbody>
{% for o in orders %}
            <tr><td>{{ o.order }}</td><td><bdi dir="ltr">{{ o.date }}</bdi></td><td><bdi>{{ o.customer }}</bdi></td><td><bdi>{{ o.city }}</bdi></td><td class="num">{{ o.total|money }}</td></tr>
{% endfor %}
          </tbody>
        </table>
      </div>
    </section>
  </main>
  <footer>
{% if skipped %}
    <p>{{ t.skipped }} <bdi dir="ltr">{{ skipped|join("; ") }}</bdi></p>
{% endif %}
    <p>{{ t.currency }}</p>
  </footer>
</body>
</html>`,
  pitfalls: [
    B('**الأرقام في وسط القالب.** `{{ orders|sum(attribute="total") }}` تعمل، ثم يختلف الرقم عن Excel ولا تستطيع أن تختبره. احسب في بايثون.', '**Sums in the template.** `{{ orders|sum(attribute="total") }}` works, and then the number differs from Excel and you cannot test it. Do the sums in Python.'),
    B('**قالبان، واحد لكل لغة.** بعد أسبوعين يصلح أحدهما ويُنسى الآخر. قالب واحد وقاموسان.', '**Two templates, one for each language.** Two weeks later one gets a fix and the other is forgotten. One template and two dictionaries.'),
    B('**التجربة ببيانات جميلة فقط.** جرّب شهراً فارغاً، واسماً طويلاً، ومدينة واحدة، ومبلغاً بالملايين.', '**Trying only with nice data.** Try an empty month, a long name, a single city, and an amount in the millions.'),
    B('**تنسيق من موقع آخر.** رابط لخط أو CSS من الإنترنت يعني أن الصفحة تنكسر دون اتصال. الملف الواحد يحمل كل شيء.', '**Styles from another site.** A link to a font or CSS on the internet means that the page breaks with no connection. A single file carries everything.')
  ],
  test: [
    Q(B('ما أول سطر في أي صفحة HTML حديثة؟', 'What is the first line of any modern HTML page?'), ['<!doctype html>', '<html lang="en">', '<meta charset="utf-8">', '<head>'], B('دونه يعود المتصفح إلى قواعد قديمة في حساب الأحجام.', 'Without it the browser goes back to old rules for working out sizes.')),
    Q(B('تقرير عربي تظهر حروفه رموزاً غريبة عند بعض الناس. ما أول ما تفحصه؟', 'An Arabic report shows strange symbols for some people. What do you check first?'), ['<meta charset="utf-8">', '<html dir="rtl">', '<title>', '<meta name="viewport">'], B('الملف محفوظ UTF-8، والمتصفح يحتاج إلى أن يعرف ذلك ولا يخمن.', 'The file is saved as UTF-8, and the browser needs to be told and not to guess.')),
    T(B('كم `<h1>` تضع في الصفحة عادة؟ اكتب رقماً.', 'How many `<h1>` do you normally put in a page? Write a number.'), ['1', 'one'], B('عنوان الصفحة واحد، والأقسام `<h2>`، وما داخلها `<h3>`.', 'A page has one title; its sections are `<h2>` and what is inside them `<h3>`.')),
    Q(B('صورة رسم بياني في تقريرك. أي وصف `alt` أفضل؟', 'An image of a chart in your report. Which `alt` is the best?'), [B('الرياض باعت ضعف جدة في سبتمبر', 'Riyadh sold twice as much as Jeddah'), B('صورة لرسم بياني بأعمدة ملونة', 'An image of a chart with coloured bars'), 'chart-final-2.png', B('رسم', 'Chart')], B('الوصف يقول ما تقوله الصورة لمن يراها، لا شكلها.', 'The description says what the image tells those who see it, not what it looks like.')),
    Q(B('أي وسم حول المحتوى الأساسي، مرة واحدة في الصفحة؟', 'Which tag goes around the main content, once in a page?'), ['<main>', '<section>', '<div>', '<article>'], B('قارئ الشاشة يقفز إليه مباشرة، وبرنامجك في الأسبوع 16 يبدأ منه.', 'A screen reader jumps straight to it, and your program of week 16 starts from it.')),
    Q(B('`<section>` أم `<div>` لصندوق غرضه التنسيق فقط؟', '`<section>` or `<div>`, for a box that is there only for styling?'), ['<div>', '<section>', '<article>', '<aside>'], B('القسم له عنوان ومعنى. وما لا معنى له `<div>`.', 'A section has a heading and a meaning. What has no meaning is a `<div>`.')),
    Q(B('كيف ترى الصفحة كما فهمها المتصفح بعد أن أصلح أخطاءك؟', 'How do you see the page as the browser understood it, after it repaired your mistakes?'), [B('F12 ثم Elements', 'F12, then Elements'), B('Ctrl+U ثم المصدر', 'Ctrl+U, the source'), B('الملف في المحرر', 'The file in the editor'), B('F12 ثم Network', 'F12, then Network')], B('المصدر يعرض ما أرسلته أنت، وElements يعرض النتيجة بعد الإصلاح.', 'The source shows what you sent, and Elements the result after the repair.')),

    Q(B('أي خاصية تربط الاسم الظاهر بالحقل؟', 'Which attribute ties the visible name to its field?'), [B('`for` بقيمة `id` الحقل', '`for`, with the field’s `id`'), B('`name` بقيمة `id` الحقل', '`name`, with the field’s `id`'), B('`for` بقيمة `name` الحقل', '`for`, with the field’s `name`'), B('`title` بنص الاسم', '`title`, with the text')], B('فيعمل الضغط على الاسم، ويقرؤه قارئ الشاشة مع الحقل.', 'So pressing the name works, and a screen reader reads it with the field.')),
    Q(B('وصلت `qty=2` من نموذج. ما نوع القيمة بعد `parse_qs`؟', '`qty=2` arrived from a form. What is the type of the value after `parse_qs`?'), [B('قائمة فيها نص', 'A list with a text'), B('عدد صحيح', 'A whole number'), B('نص وحده', 'A text alone'), B('قاموس فيه عدد', 'A dictionary with a number')], B('`["2"]`. خذ الأول، ثم افحصه، ثم حوّله إلى عدد.', '`["2"]`. Take the first, check it, and then turn it into a number.')),
    T(B('ما الفعل الذي يستعمله نموذج يرسل بيانات شخصية؟ `get` أم `post`؟', 'Which method does a form use to send personal data, `get` or `post`?'), ['post'], B('مع `get` تظهر البيانات في الرابط وفي سجل المتصفح والخادم.', 'With `get` the data shows in the URL, in the history of the browser and in the log of the server.')),
    Q(B('حقل مخفي فيه `discount=0`. زائر أرسل `discount=90`. كيف؟', 'A hidden field has `discount=0`. A visitor sent `discount=90`. How?'), [B('غيّره من F12 قبل الإرسال', 'Changed it with F12 before sending'), B('اخترق الخادم وغيّر القاعدة', 'Broke into the server'), B('المتصفح أخطأ في الترميز', 'The browser encoded it wrongly'), B('أرسل النموذج مرات كثيرة', 'Sent the form many times')], B('كل ما في الصفحة بيد الزائر. فالخصم يُحسب عندك، ولا يأتي من النموذج.', 'All that is in the page is in the hands of the visitor. So the discount is worked out on your side.')),
    Q(B('أي نوع حقل لتاريخ التسليم، وبأي شكل تصل قيمته؟', 'Which type of field is for a delivery date, and in which form does its value arrive?'), ['date, 2026-10-05', 'date, 05/10/2026', 'text, 2026-10-05', 'number, 20261005'], B('الشكل المرسل ثابت مهما كان ما يعرضه المتصفح، و`date.fromisoformat` تقرؤه.', 'The form that is sent is fixed whatever the browser shows, and `date.fromisoformat` reads it.')),
    Q(B('ما الذي تعيده للزائر عندما يخطئ في ثلاثة حقول؟', 'What do you return to a visitor who got three fields wrong?'), [B('الأخطاء الثلاثة مع أسمائها', 'All three mistakes, by name'), B('الخطأ الأول فقط ثم الثاني', 'The first, and then the next'), B('رسالة عامة: بيانات خاطئة', 'A general “wrong data”'), B('صفحة فارغة ليبدأ من جديد', 'An empty page to start over')], B('ومعها ما كتبه، فلا يعيد كل شيء ولا يكتشف الأخطاء واحداً واحداً.', 'With what they wrote, so they neither write it all again nor find the mistakes one by one.')),
    O(B('رتّب ما يفعله الخادم بنموذج.', 'Put in order what the server does with a form.'), [B('يرفض الجسم الكبير جداً', 'It refuses a body that is too big'), B('يفك الترميز', 'It opens the encoding'), B('يفحص كل حقل', 'It checks each field'), B('يحسب السعر من بياناته', 'It works out the price from its own data'), B('يحفظ الطلب', 'It keeps the order')], B('لا يُحفظ شيء قبل الفحص، ولا يأتي السعر من النموذج.', 'Nothing is kept before the check, and no price comes from the form.')),

    T(B('اكتب محدداً يختار كل عنصر له `class="late"`.', 'Write a selector that picks each element with `class="late"`.'), ['.late', '*.late'], B('النقطة للـ `class`، والعلامة `#` للـ `id`.', 'The dot is for a `class`, and the `#` for an `id`.')),
    Q(B('`.a .b` و`.a.b`: ما الفرق؟', '`.a .b` and `.a.b`: what is the difference?'), [B('الأول `.b` داخل `.a`، والثاني عنصر واحد', 'The first is `.b` inside `.a`, the second one element'), B('الأول عنصر واحد، والثاني `.b` داخل `.a`', 'The first is one element, the second `.b` inside `.a`'), B('لا فرق، والمسافة للقراءة فقط في CSS', 'None, a space is only for reading in CSS'), B('الأول للوسوم، والثاني للخصائص', 'The first is for tags, the second for attributes')], B('المسافة في المحدد لها معنى، وهو «في داخله».', 'A space in a selector has a meaning: “inside it”.')),
    Q(B('أي محدد هو الأقوى؟', 'Which selector is the strongest?'), ['#menu', '.menu .item.open', 'nav ul li a', 'a:hover'], B('`id` واحد أقوى من أي عدد من `class`، و`class` أقوى من أي عدد من الوسوم.', 'One `id` is stronger than any number of classes, and one class than any number of tags.')),
    Q(B('اللون لم يتغير، والقاعدة مشطوبة في Styles. ما معنى ذلك؟', 'The colour did not change, and the rule is struck through in Styles. What does it mean?'), [B('قاعدة أقوى غلبتها', 'A stronger rule beat it'), B('المحدد لم يصب العنصر', 'The selector missed it'), B('الملف لم يُحمّل', 'The file did not load'), B('اللون خاطئ دائماً', 'The colour is always wrong')], B('المشطوبة أصابت العنصر وخسرت. ابحث عن الفائزة فوقها.', 'A rule struck through did reach the element and lost. Look for the winner above it.')),
    T(B('`padding: 10px` و`width: 200px` و`border: 0` مع `box-sizing: border-box`. كم بكسلاً عرض الصندوق؟', '`padding: 10px`, `width: 200px` and `border: 0`, with `box-sizing: border-box`. How many pixels wide is the box?'), ['200', '200px'], B('العرض يشمل الفراغ والحد. والمحتوى يبقى له 180.', 'The width includes the padding and the border. 180 is left for the content.')),
    Q(B('فقرتان، لكل واحدة `margin: 20px 0`. كم الفراغ بينهما؟', 'Two paragraphs, each with `margin: 20px 0`. How much space is between them?'), ['20px', '40px', '10px', '0'], B('الهوامش العمودية تندمج، ويبقى الأكبر منهما.', 'Vertical margins join, and the bigger of the two stays.')),
    Q(B('كيف تغير لون التقرير كله من سطر واحد؟', 'How do you change the colour of a whole report from one line?'), [B('متغير في `:root` وتستعمله بـ `var()`', 'A variable in `:root`, used with `var()`'), B('`!important` على لون العنوان الأول', 'An `!important` on the colour of the title'), B('`style="..."` على كل عنصر في الصفحة', 'A `style="..."` on every element'), B('البحث والاستبدال في الملف كل مرة', 'Search and replace in the file each time')], B('`--brand: #2f6f4e;` مرة واحدة، و`var(--brand)` حيث تريد.', '`--brand: #2f6f4e;` once, and `var(--brand)` wherever you want it.')),
    Q(B('التباين بين النص وخلفيته 2.8 إلى 1. ماذا تفعل؟', 'The contrast between a text and its background is 2.8 to 1. What do you do?'), [B('تغمق النص حتى 4.5 أو أكثر', 'Darken the text to 4.5 or more'), B('تترك اللون، فالرقم جيد', 'Leave it, the number is good'), B('تكبر الخط درجة واحدة فقط', 'Make the font one step bigger'), B('تضيف ظلاً خفيفاً للنص', 'Add a light shadow to it')], B('4.5 هو الحد الأدنى للنص العادي في معيار WCAG.', '4.5 is the least for normal text in the WCAG standard.')),

    Q(B('شريط علوي: الاسم في أوله، والمستخدم في آخره. ما الأسهل؟', 'A top bar: the name at its start, the user at its end. What is the easiest?'), ['display: flex; justify-content: space-between', 'display: block; text-align: justify', 'position: absolute; right: 0', 'display: grid; gap: 100%'], B('flex لاتجاه واحد، والمكان الزائد يذهب بين الاثنين.', 'flex is for one direction, and the spare room goes between the two.')),
    T(B('أي وحدة في grid تعني «جزء من المكان الباقي»؟', 'Which unit in grid means “a share of the room that is left”?'), ['fr', '1fr'], B('`200px 1fr 2fr`: عمود ثابت، ثم ثلث الباقي، ثم ثلثاه.', '`200px 1fr 2fr`: a fixed column, then a third of the rest, then two thirds of it.')),
    Q(B('جدول من عشرة أعمدة على الهاتف. ما الأفضل؟', 'A table of ten columns on a phone. What is best?'), [B('صندوق حوله له `overflow-x: auto`', 'A box around it with `overflow-x: auto`'), B('خط حجمه 5 بكسل ليتسع كله', 'A font of 5 pixels, so that it all fits'), B('منع تكبير الصفحة على الهاتف', 'Forbidding zoom on the phone'), B('`width: 100%` على كل عمود', '`width: 100%` on each column')], B('الجدول يتحرك وحده، والصفحة ثابتة، والخط يُقرأ.', 'The table moves alone, the page stays, and the text can be read.')),
    Q(B('ما معنى `@media (min-width: 48rem) { ... }`؟', 'What does `@media (min-width: 48rem) { ... }` mean?'), [B('قواعد لشاشة عرضها 48rem أو أكثر', 'Rules for a width of 48rem or more'), B('قواعد لشاشة أضيق من 48rem', 'Rules for a width under 48rem'), B('أقل عرض تصغر إليه الصفحة', 'The least width that the page takes'), B('قواعد للطباعة على ورق عريض', 'Rules for printing on wide paper')], B('تبدأ بالهاتف خارج الشرط، ثم تضيف للأوسع داخله.', 'You start with the phone outside the condition, and add for the wider screen inside it.')),
    Q(B('حوّلت التقرير إلى العربية، والحد الملون بقي على اليسار. ما السبب؟', 'You turned the report to Arabic, and the coloured border stayed on the left. Why?'), [B('كتبت `border-left`', 'You wrote `border-left`'), B('نسيت `lang="ar"`', 'You forgot `lang="ar"`'), B('المتصفح لا يدعم العربية', 'The browser lacks Arabic'), B('الحد يحتاج إلى `<bdi>`', 'The border needs a `<bdi>`')], B('`border-inline-start` تتبع الاتجاه، و`border-left` لا تتبع شيئاً.', '`border-inline-start` follows the direction, and `border-left` follows nothing.')),
    Q(B('أين تكون الأرقام في عمود المبالغ في الصفحة العربية؟', 'Where are the numbers in a column of amounts, in an Arabic page?'), [B('على يمين الخلية، كالإنجليزية', 'On the right of the cell, as in English'), B('على يسارها، لأن الاتجاه تغير', 'On its left, since the direction changed'), B('في وسطها، لتناسب اللغتين', 'In its middle, to suit both languages'), B('حيث يضعها `text-align: end`', 'Where `text-align: end` puts them')], B('العدد يُكتب من اليسار في اللغتين، فلا تصطف الآحاد إلا على اليمين.', 'A number is written from the left in both languages, so units line up only on the right.')),
    Q(B('عنصر عرضه `inline-size: 40%` في صفحة عربية. من أي جهة يبدأ؟', 'An element with `inline-size: 40%` in an Arabic page. From which side does it start?'), [B('من اليمين', 'From the right'), B('من اليسار', 'From the left'), B('من الوسط', 'From the middle'), B('من الأعلى', 'From the top')], B('يبدأ من بداية السطر، وهي اليمين في `rtl`.', 'It starts from the start of the line, which is the right in `rtl`.')),

    Q(B('اسم عميل هو `<script>...`. ظهر في التقرير كما هو نصاً. ماذا حدث؟', 'The name of a customer is `<script>...`. It shows in the report as plain text. What happened?'), [B('القيمة نُظفت، وهذا صحيح', 'The value was escaped, which is right'), B('المتصفح منع الكود وحده', 'The browser blocked the code itself'), B('الكود نُفذ ثم ظهر', 'The code ran and was then shown'), B('الملف تلف عند الحفظ', 'The file was damaged in saving')], B('الرموز `&lt;` تُعرض ولا تُنفذ. ولو اختفى الاسم لكان الكود قد عمل.', 'The signs `&lt;` are shown and not run. Had the name vanished, the code would have run.')),
    T(B('أي دالة في وحدة `html` تنظف النص؟', 'Which function of the module `html` makes a text safe for a page?'), ['escape', 'html.escape', 'escape()', 'html.escape()'], B('تحول `<` و`>` و`&` وعلامتي التنصيص. وعكسها `unescape`.', 'It turns `<`, `>`, `&` and both quotation marks. Its opposite is `unescape`.')),
    Q(B('زبون كتب في حقل موقعه `javascript:alert(1)`. ماذا يفعل `escape` به؟', 'A customer wrote `javascript:alert(1)` in the field for a website. What does `escape` do to it?'), [B('لا شيء، فافحص بداية الرابط', 'Nothing, so check how the URL starts'), B('يحذف الكلمة من أول الرابط', 'It removes the word at the start'), B('يحوله إلى رابط `https` سليم', 'It makes it a sound `https` URL'), B('يرفع خطأ لأنه رابط خطير', 'It raises an error, as it is dangerous')], B('ليس فيه رمز من رموز HTML. اسمح فقط بما يبدأ بـ `http` أو `https` أو `mailto`.', 'It has none of the signs of HTML. Allow only what starts with `http`, `https` or `mailto`.')),
    Q(B('أي سطر تبدأ به كل مشروع Jinja2 يكتب HTML؟', 'With which line do you start every Jinja2 project that writes HTML?'), ['Environment(autoescape=True, undefined=StrictUndefined)', 'Environment(autoescape=False, undefined=Undefined)', 'Environment(select_autoescape, trim_blocks=True)', 'Environment(safe=True, strict=True)'], B('الإعدادان مغلقان في الأصل، وغيابهما لا يظهر في التجربة.', 'Both are off to begin with, and nothing shows that they are missing when you try it.')),
    Q(B('كيف تمر على القائمة في Jinja2 وتعرض رسالة إذا كانت فارغة؟', 'How do you go over a list in Jinja2, and show a message if it is empty?'), ['{% for %} ... {% else %} ... {% endfor %}', '{% for %} ... {% empty %} ... {% endfor %}', '{{ for }} ... {{ none }} ... {{ end }}', '{% while %} ... {% else %} ... {% end %}'], B('`else` في الحلقة تعمل عندما لا يوجد عنصر واحد.', 'The `else` of the loop works when there is not a single item.')),
    Q(B('أين تحسب مجموع الشهر الذي يظهر في الصفحة؟', 'Where do you work out the total of the month that shows in the page?'), [B('في دالة بايثون لها اختبار', 'In a Python function with a test'), B('في القالب بحلقة ومتغير', 'In the template, with a loop'), B('في CSS بـ `calc()`', 'In CSS, with `calc()`'), B('في Excel ثم تنسخه بيدك', 'In Excel, copied by hand')], B('القالب للشكل. والرقم الذي لا يُختبر سيخطئ يوماً دون أن تعرف.', 'The template is for the look. A number that is not tested will be wrong one day without you knowing.')),
    T(B('أي وسم من وسوم الجدول يتكرر وحده أعلى كل صفحة مطبوعة؟', 'Which tag of a table repeats by itself at the top of each printed page?'), ['thead', '<thead>'], B('لذلك ضع صف العناوين داخله، لا في أول `<tbody>`.', 'So put the row of headings inside it, and not at the start of the `<tbody>`.')),
    Q(B('ما الذي تكتبه حتى لا ينقسم صف الجدول بين صفحتين عند الطباعة؟', 'What do you write so that a table row is not split over two pages in print?'), ['break-inside: avoid', 'overflow: hidden', 'position: sticky', 'display: none'], B('تُكتب على `tr`، ومثلها على البطاقات والصور.', 'You write it on the `tr`, and on the cards as well.')),
    Q(B('لماذا ترسل في البريد نسخة نصية مع HTML؟', 'Why do you send a text version in an email along with the HTML?'), [B('بعض البرامج والقراء لا يعرضون HTML', 'Some programs and readers do not show HTML'), B('النص يصل أسرع من HTML بكثير', 'Text arrives much faster than HTML'), B('القانون يمنع إرسال HTML وحده', 'The law forbids HTML on its own'), B('حتى تعمل الأزرار داخل الرسالة', 'So that buttons work in the message')], B('وتظهر أيضاً في الإشعار وعلى الساعة. وغيابها قد يضر بتصنيف الرسالة.', 'It also shows in a notification and on a watch. Its absence may count against the message.')),
    Q(B('سطر في الملف كميته `x`. ما التصرف الأفضل في لوحة شهرية؟', 'A line of the file has the quantity `x`. What is best in a monthly dashboard?'), [B('تتركه وتذكره في الصفحة', 'Leave it out, and say so in the page'), B('تحسبه بكمية صفر بصمت', 'Count it as zero, in silence'), B('توقف التقرير كله دائماً', 'Always stop the whole report'), B('تضع كمية 1 لأنها الأغلب', 'Use 1, as that is the most usual')], B('المدير يرى أن الرقم ناقص سطراً، ويستطيع أن يصلح الملف.', 'The manager sees that a line is missing from the number, and can fix the file.')),
    Q(B('لماذا التقرير ملف واحد فيه CSS بدل ملفين؟', 'Why is the report one file with its CSS inside, and not two?'), [B('يُرسل ويُفتح دون أن ينقصه شيء', 'It is sent and opened with nothing missing'), B('المتصفح لا يقرأ ملف CSS خارجي', 'A browser cannot read an outside CSS file'), B('الملف الواحد يُنظف وحده', 'One file is escaped by itself'), B('CSS الخارجي لا يعمل بالعربية', 'Outside CSS does not work in Arabic')], B('ولموقع من صفحات كثيرة العكس أفضل: ملف واحد مشترك للتنسيق.', 'For a site of many pages the opposite is better: one shared file of styles.')),
    O(B('رتّب عملك على لوحة جديدة.', 'Put in order your work on a new dashboard.'), [B('اكتب دالة الحساب واختبرها', 'Write the function of the sums and test it'), B('اكتب القالب بوسوم سليمة', 'Write the template with sound tags'), B('نسقه للهاتف ثم للشاشة الأوسع', 'Style it for a phone and then for a wider screen'), B('جرّبه بالعربية', 'Try it in Arabic'), B('اطبعه PDF', 'Print it to PDF')], B('الأرقام أولاً، لأن صفحة جميلة برقم خاطئ أسوأ من صفحة قبيحة.', 'The numbers come first, as a good-looking page with a wrong number is worse than an ugly one.'))
  ]
};
