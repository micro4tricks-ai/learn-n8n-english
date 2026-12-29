// Python week 15, day 6 — review, project (last week's orders as an interactive board in one HTML file: Python puts the data in, JavaScript draws it), test bank.
// Checked 2026-12-29 in Chromium: the 15 checks of the page, search, filters, sorting by mouse and by Enter, sending to a local server on another port (with the same key when sent twice),
// a cut connection, the choices kept after a reload, opening from a file, both languages at 320, 390 and 1100 pixels (no sideways scroll). Not opened on a real phone.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تجعل طلبات الأسبوع الماضي لوحة يبحث فيها المدير ويرتبها ويرسل ما يراه إلى n8n، في ملف واحد يعمل بضغطتين، ثم تختبر نفسك.', 'Turn the orders of last week into a board where the manager searches, sorts and sends what they see to n8n, in one file that opens with a double click, and then test yourself.'),
  review: [
    B('`const` هي الأصل، و`===` دائماً. والقائمة الفارغة صحيحة: اسأل عن `length`.', '`const` is the normal one, and `===` always. An empty list is true: ask for its `length`.'),
    B('`filter` و`map` تعيدان قائمة جديدة. و`sort` تغير القائمة نفسها، وتحتاج إلى دالة تعيد عدداً.', '`filter` and `map` return a new list. `sort` changes the list itself, and needs a function that returns a number.'),
    B('البيانات تدخل الصفحة بـ `textContent`، لا بـ `innerHTML`.', 'Data goes into the page with `textContent`, not with `innerHTML`.'),
    B('الحدث يغير الحالة، و`render()` ترسم من الحالة. ولا أحد غيرها يلمس الصفحة.', 'An event changes the state, and `render()` draws from the state. Nobody else touches the page.'),
    B('`fetch` لا ترفع خطأ مع 404: افحص `response.ok`. وليس لها مهلة: أضف `AbortSignal.timeout`.', '`fetch` raises no error for a 404: check `response.ok`. It has no time limit: add `AbortSignal.timeout`.'),
    B('CORS إذن من الخادم الآخر، ولا مفتاح سري في الصفحة أبداً.', 'CORS is a permission from the other server, and there is never a secret key in the page.')
  ],
  project: B('**لوحة الطلبات** (`board/`). أعجبت المدير لوحة الأسبوع الماضي، ثم سأل: «أين طلبات عمر؟ وكم باعت جدة في أغسطس؟». الصفحة الثابتة لا تجيب.\n\nالأمر: `python board.py`، ومع `ar` بالعربية، ومع عنوان webhook بعده يظهر زر الإرسال. والناتج **ملف واحد** يُرسل بالبريد ويُفتح بضغطتين.\n\nثلاثة ملفات: `board.py` يقرأ ويجمع القطع، و`page.html` القالب، و`app.js` كل ما يتحرك.\n\nالمطلوب:\n\n1. بحث بالعميل أو رقم الطلب، وفلتر للمدينة وآخر للشهر، ومجاميع تتغير معها: المجموع، والعدد، والمتوسط، وأفضل مدينة.\n2. ترتيب بكل عمود بالضغط على عنوانه، بالفأرة وبلوحة المفاتيح، مع `aria-sort`.\n3. البيانات داخل الصفحة نفسها، لأن `fetch` لا تقرأ ملفاً فُتح بضغطتين.\n4. المبالغ تُنقل **بالهللات** أعداداً صحيحة، فلا تظهر كسور عند الجمع.\n5. الاختيارات تبقى بعد إغلاق الصفحة. وإذا اختفت المدينة من بيانات الشهر الجديد، فلا تظهر لوحة فارغة.\n6. زر يرسل ما على الشاشة إلى n8n: يتعطل في أثناء الإرسال، ومعه رقم فريد يبقى نفسه عند إعادة المحاولة، ورسالة واضحة عند الفشل.\n7. لا `innerHTML` في أي مكان. وعميل اسمه `</script><b>Omar` لا يكسر الصفحة.\n8. فحوص لبايثون بـ `--test`، وفحوص للدوال في الصفحة نفسها عند فتحها ومعها `#test`.\n\nابدأ بدالتي `view` و`summary` وفحوصهما، ثم `render`، ثم الأحداث. والإرسال أخيراً.',
    '**The orders board** (`board/`). The manager liked the dashboard of last week, and then asked: “Where are the orders of Omar? How much did Jeddah sell in August?” A fixed page has no answer.\n\nThe command: `python board.py`; with `ar` it is in Arabic, and with a webhook address after that, the send button shows. The output is **one file** that you can send by email and open with a double click.\n\nThree files: `board.py` reads and puts the parts together, `page.html` is the template, and `app.js` is all that moves.\n\nWhat is needed:\n\n1. A search by customer or order number, a filter for the city and one for the month, and sums that change with them: the total, the count, the average and the best city.\n2. Sorting by each column with a press on its heading, by mouse and by keyboard, with `aria-sort`.\n3. The data is inside the page itself, as `fetch` cannot read a file for a page opened with a double click.\n4. Amounts travel **in halalas**, as whole numbers, so no fractions show up in the sums.\n5. The choices stay after the page is closed. If the city is gone from the data of the new month, there is no empty board.\n6. A button that sends what is on the screen to n8n: it is off while sending, carries a unique number that stays the same when you try again, and gives a clear message when it fails.\n7. No `innerHTML` anywhere. A customer named `</script><b>Omar` does not break the page.\n8. Checks for Python with `--test`, and checks for the functions in the page itself, when it is opened with `#test`.\n\nStart with the functions `view` and `summary` and their checks, then `render`, then the events. The sending comes last.'),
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
python board.py
python board.py ar
python board.py --test

# expected answers
10 orders, 3,447.50 SAR
left out: line 9 (order 1005)
wrote out/board-en.html
10 orders, 3,447.50 SAR
left out: line 9 (order 1005)
wrote out/board-ar.html
all tests passed`,
  doneIf: [
    B('الناتج يطابق المتوقع، وفي المتصفح يظهر أسفل `board-en.html#test`: `all 15 checks passed`.', 'The output matches the expected one, and in the browser `board-en.html#test` shows at the bottom: `all 15 checks passed`.'),
    B('اخترت `2026-09` فظهر 1,987.50 وعدد `7 / 10`، وهما رقما الأسبوع الماضي.', 'You chose `2026-09` and got 1,987.50 with `7 / 10`, the same numbers as last week.'),
    B('بحثت عن `omar` فظهر `Omar <b>Adel` كما هو، دون خط عريض.', 'You searched for `omar` and `Omar <b>Adel` shows as it is, with nothing bold.'),
    B('وصلت إلى عنوان `Total` بمفتاح Tab ورتبت بـ Enter، ثم أغلقت الصفحة وفتحتها فبقي الترتيب.', 'You got to the heading `Total` with Tab and sorted with Enter, then closed the page and opened it, and the sorting was still there.'),
    B('أرسلت إلى Webhook في n8n، ثم أوقفت n8n وأرسلت: الرسالة واضحة والزر يعمل من جديد.', 'You sent to a Webhook in n8n, then stopped n8n and sent: the message is clear and the button works again.'),
    B('بعرض 320 لا تمرير أفقي للصفحة، والعربية تبدأ من اليمين.', 'At a width of 320 the page has no sideways scroll, and the Arabic one starts from the right.')
  ],
  solution: B('**حالة واحدة ومدخل واحد.** كل حدث ينادي `change({...})`، وهي تحدث الحالة وتحفظها وترسم. لا سطر آخر يغير `state` بعد البداية.\n\n**البيانات في وسم `<script type="application/json">`.** المتصفح لا ينفذه، والكود يقرؤه بـ `JSON.parse`. و`tojson` في Jinja2 تكتب `<` بصورة `\\u003c`، فلا يستطيع اسم أن يغلق الوسم. أما `app.js` فكودك أنت، فيدخل بـ `Markup` دون تنظيف.\n\n**الهللات.** بايثون يحسب بـ `Decimal`، ثم يحول إلى عدد صحيح. وJavaScript تجمع أعداداً صحيحة وتقسم على 100 عند العرض فقط.\n\n**`restore` لا تثق بما حُفظ.** تأخذ المفاتيح المعروفة من النوع الصحيح، وتسأل البيانات: هل المدينة ما زالت هنا؟ هذا الخطأ لا يظهر إلا بعد شهر، عند المستخدم.\n\n**الرقم الفريد يتغير مع الاختيارات لا مع الضغطة.** فإعادة الإرسال بعد انقطاع تحمل الرقم نفسه، ويتجاهلها n8n إن وصلت الأولى.\n\n**الفحوص في الصفحة** لأن الدوال لا تلمسها: قائمة صغيرة تدخل وقائمة تخرج. ولا تحتاج إلى أداة أخرى.',
    '**One state, and one way in.** Every event calls `change({...})`, which updates the state, saves it and draws. No other line changes `state` after the start.\n\n**The data is in a `<script type="application/json">`.** The browser does not run it, and the code reads it with `JSON.parse`. The `tojson` of Jinja2 writes `<` as `\\u003c`, so no name can close the tag. `app.js` is your own code, so it goes in with `Markup`, not escaped.\n\n**Halalas.** Python works with `Decimal` and then turns the result into a whole number. JavaScript adds whole numbers, and divides by 100 only to show them.\n\n**`restore` does not trust what was saved.** It takes the keys it knows, of the right type, and asks the data: is this city still here? This mistake shows only a month later, in the hands of the user.\n\n**The unique number changes with the choices and not with the press.** So sending again after a cut carries the same number, and n8n passes over it if the first one arrived.\n\n**The checks are in the page**, as the functions do not touch it: a small list goes in and a list comes out. No other tool is needed.'),
  solutionCode: `# ----- board.py -----
"""Writes the orders board: one HTML file with its data, its styles and its code inside.

python board.py                                          writes out/board-en.html
python board.py ar                                       the same page in Arabic
python board.py en http://localhost:5678/webhook/board   with a button that sends the view to n8n
python board.py --test
"""
import csv
import json
import os
import re
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, StrictUndefined
from markupsafe import Markup

HERE = Path(__file__).parent
TEXTS = {
    "en": {"lang": "en", "dir": "ltr", "title": "Orders board", "search": "Search by customer or number", "city": "City",
           "month": "Month", "all": "All", "reset": "Clear", "total": "Total", "count": "Orders", "average": "Average order",
           "best": "Best city", "send": "Send this view", "sending": "Sending…", "sent": "Sent.",
           "failed": "Not sent. Nothing is lost: press again.", "empty": "No order matches. Press “Clear” to see all of them.",
           "skipped": "Lines left out:", "currency": "All amounts are in SAR.",
           "columns": [["order", "Order"], ["date", "Date"], ["customer", "Customer"], ["city", "City"], ["total", "Total"]]},
    "ar": {"lang": "ar", "dir": "rtl", "title": "لوحة الطلبات", "search": "ابحث بالعميل أو الرقم", "city": "المدينة",
           "month": "الشهر", "all": "الكل", "reset": "امسح", "total": "المجموع", "count": "الطلبات", "average": "متوسط الطلب",
           "best": "أفضل مدينة", "send": "أرسل ما تراه", "sending": "يُرسل…", "sent": "أُرسل.",
           "failed": "لم يُرسل. لم يضع شيء: اضغط مرة أخرى.", "empty": "لا طلب يطابق. اضغط «امسح» لترى الكل.",
           "skipped": "أسطر لم تُحسب:", "currency": "كل المبالغ بالريال السعودي.",
           "columns": [["order", "الطلب"], ["date", "التاريخ"], ["customer", "العميل"], ["city", "المدينة"], ["total", "المبلغ"]]},
}


def read_orders(lines):
    """The good orders, with totals in whole halalas, and a short note for each bad line."""
    orders, skipped = [], []
    for number, row in enumerate(csv.DictReader(lines), start=2):
        try:
            total = int(row["qty"]) * Decimal(row["price"]) * 100
            orders.append({"order": row["order"], "date": row["date"], "customer": row["customer"], "city": row["city"], "total": int(total)})
        except (ValueError, InvalidOperation):
            skipped.append(f"line {number} (order {row['order']})")
    return orders, skipped


def build(orders, skipped, lang="en", webhook=""):
    env = Environment(loader=FileSystemLoader(HERE), autoescape=True, undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)
    t = TEXTS[lang]
    app = (HERE / "app.js").read_text(encoding="utf-8")
    data = {"orders": orders, "t": t, "webhook": webhook}
    return env.get_template("page.html").render(t=t, skipped=skipped, data=data, app=Markup(app))   # our own code: not escaped


def data_in(page):
    """The data as the browser will read it."""
    return json.loads(re.search(r'<script type="application/json" id="data">(.*?)</script>', page, re.S).group(1))


def test():
    lines = ["date,order,customer,city,product,qty,price", "2026-09-02,2,</script><b>Omar,R&D,Pen,3,10.10",
             "2026-09-03,3,Sara,Riyadh,Pen,two,10.10"]
    orders, skipped = read_orders(lines)
    assert orders[0]["total"] == 3030 and skipped == ["line 3 (order 3)"]
    for lang in TEXTS:
        page = build(orders, skipped, lang, "http://localhost:5678/webhook/board")
        assert page.count("</script>") == 2, "a name closed the script"
        assert data_in(page)["orders"] == orders and data_in(page)["webhook"].endswith("/board")
        assert "<b>Omar" not in page
        assert "built-in method" not in page, "a text has the name of a dict method, like clear or items"
    assert not re.search(r"innerHTML|document\\.write|eval\\(", (HERE / "app.js").read_text(encoding="utf-8"))
    assert TEXTS["en"].keys() == TEXTS["ar"].keys()
    print("all tests passed")


def main(args):
    if args == ["--test"]:
        return test()
    lang, webhook = (args + ["en", ""][len(args):])[:2]
    if lang not in TEXTS or len(args) > 2 or not re.match(r"https?://|$", webhook):
        raise SystemExit(__doc__)
    with open(HERE / "orders.csv", encoding="utf-8-sig", newline="") as f:
        orders, skipped = read_orders(f)
    path = HERE / "out" / f"board-{lang}.html"
    path.parent.mkdir(exist_ok=True)
    draft = path.with_name(path.name + ".tmp")
    draft.write_text(build(orders, skipped, lang, webhook), encoding="utf-8", newline="\\n")
    os.replace(draft, path)
    print(f"{len(orders)} orders, {sum(o['total'] for o in orders) / 100:,.2f} SAR")
    for note in skipped:
        print("left out:", note)
    print("wrote", path.relative_to(HERE).as_posix())


if __name__ == "__main__":
    main(sys.argv[1:])

# ----- page.html -----
<!doctype html>
<html lang="{{ t.lang }}" dir="{{ t.dir }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ t.title }}</title>
  <style>
    :root { --brand: #2f6f4e; --ink: #26302b; --muted: #5b6660; --line: #d5ddd8; --soft: #eef5f0; }
    *, *::before, *::after { box-sizing: border-box; }
    [hidden] { display: none !important; }
    body { margin: 0 auto; padding: 1rem; max-width: 64rem; font-family: system-ui, sans-serif; line-height: 1.6; color: var(--ink); }
    .tools { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: end; padding: 1rem; background: var(--soft); }
    .tools label { display: grid; flex: 1 1 11rem; }
    input, select, button { font: inherit; padding: 0.45rem 0.7rem; min-height: 2.75rem; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr)); gap: 1rem; margin-block: 1.25rem; }
    .cards dt { color: var(--muted); }
    .cards dd { margin: 0; font-size: 1.5rem; font-weight: 700; overflow-wrap: anywhere; }
    .scroll { overflow-x: auto; }
    table { border-collapse: collapse; width: 100%; }
    th, td { padding: 0.45rem 0.75rem; text-align: start; border-bottom: 1px solid var(--line); white-space: nowrap; }
    th button { padding: 0; border: 0; background: none; font-weight: 700; color: inherit; cursor: pointer; }
    [aria-sort=ascending] button::after { content: " ▲"; }
    [aria-sort=descending] button::after { content: " ▼"; }
    .num { direction: ltr; text-align: right; font-variant-numeric: tabular-nums; }
    #sent { white-space: pre-wrap; }
    footer { color: var(--muted); font-size: 0.85rem; }
    @media print { .tools, #send, #sent { display: none; } }
  </style>
</head>
<body>
  <h1>{{ t.title }}</h1>
  <div class="tools">
    <label>{{ t.search }} <input id="search" type="search" autocomplete="off"></label>
    <label>{{ t.city }} <select id="city"><option value="">{{ t.all }}</option></select></label>
    <label>{{ t.month }} <select id="month"><option value="">{{ t.all }}</option></select></label>
    <button type="button" id="clear">{{ t.reset }}</button>
  </div>
  <dl class="cards">
    <div><dt>{{ t.total }}</dt><dd><bdi id="total"></bdi></dd></div>
    <div><dt>{{ t.count }}</dt><dd><bdi id="count" dir="ltr" role="status"></bdi></dd></div>
    <div><dt>{{ t.average }}</dt><dd><bdi id="average"></bdi></dd></div>
    <div><dt>{{ t.best }}</dt><dd><bdi id="best"></bdi></dd></div>
  </dl>
  <div class="scroll" tabindex="0" role="region" aria-label="{{ t.title }}">
    <table>
      <thead><tr>
{% for field, name in t.columns %}
        <th scope="col"{% if field == "total" %} class="num"{% endif %}><button type="button" data-sort="{{ field }}">{{ name }}</button></th>
{% endfor %}
      </tr></thead>
      <tbody id="rows"></tbody>
    </table>
  </div>
  <p id="empty" hidden>{{ t.empty }}</p>
  <p><button type="button" id="send" hidden>{{ t.send }}</button> <span id="sent" role="status"></span></p>
  <footer>
{% if skipped %}
    <p>{{ t.skipped }} <bdi dir="ltr">{{ skipped|join("; ") }}</bdi></p>
{% endif %}
    <p>{{ t.currency }}</p>
  </footer>
  <script type="application/json" id="data">{{ data|tojson }}</script>
  <script>
{{ app }}
  </script>
</body>
</html>

# ----- app.js -----
"use strict";
const { orders, t, webhook } = JSON.parse(document.querySelector("#data").textContent);
const START = { search: "", city: "", month: "", sort: "date", down: true };
const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sar = (halalas) => money.format(halalas / 100);
const $ = (selector) => document.querySelector(selector);

// ---- data in, data out: nothing here touches the page ----
function compare(a, b) {
  return typeof a === "number" ? a - b : a.localeCompare(b, undefined, { numeric: true });
}

function view(list, state) {
  const text = state.search.trim().toLowerCase();
  const sign = state.down ? -1 : 1;
  return list
    .filter((o) => (!state.city || o.city === state.city) && o.date.startsWith(state.month)
      && \`\${o.order} \${o.customer}\`.toLowerCase().includes(text))
    .sort((a, b) => sign * compare(a[state.sort], b[state.sort]) || compare(a.order, b.order));
}

function summary(rows) {
  const total = rows.reduce((sum, o) => sum + o.total, 0);
  const cities = {};
  for (const o of rows) cities[o.city] = (cities[o.city] ?? 0) + o.total;
  const best = Object.entries(cities).sort((a, b) => b[1] - a[1] || compare(a[0], b[0]))[0];
  return { count: rows.length, total, average: rows.length ? Math.round(total / rows.length) : 0, best: best?.[0] ?? "–" };
}

function press(state, field) {                       // a press on a heading
  const down = state.sort === field ? !state.down : ["date", "total"].includes(field);
  return { ...state, sort: field, down };
}

function restore(text, list) {                       // what was saved, if it still fits this data
  let saved = null;
  try { saved = JSON.parse(text); } catch (error) { /* a broken text: start afresh */ }
  const state = { ...START };
  for (const key of Object.keys(START)) if (typeof saved?.[key] === typeof START[key]) state[key] = saved[key];
  if (!list.some((o) => o.city === state.city)) state.city = "";
  if (!list.some((o) => o.date.slice(0, 7) === state.month)) state.month = "";
  if (!["order", "date", "customer", "city", "total"].includes(state.sort)) state.sort = START.sort;
  return state;
}

// ---- drawing: from the state, in one place ----
let state = { ...START };

function cell(row, text, className = "") {
  const inner = document.createElement("bdi");
  inner.textContent = text;
  const td = row.insertCell();
  td.className = className;
  td.append(inner);
}

function render() {
  const rows = view(orders, state);
  const sums = summary(rows);
  $("#total").textContent = sar(sums.total);
  $("#average").textContent = sar(sums.average);
  $("#best").textContent = sums.best;
  $("#count").textContent = \`\${sums.count} / \${orders.length}\`;
  $("#rows").replaceChildren(...rows.map((o) => {
    const tr = document.createElement("tr");
    cell(tr, o.order); cell(tr, o.date); cell(tr, o.customer); cell(tr, o.city); cell(tr, sar(o.total), "num");
    return tr;
  }));
  $("#empty").hidden = rows.length > 0;
  $("#search").value = state.search;
  $("#city").value = state.city;
  $("#month").value = state.month;
  for (const button of document.querySelectorAll("[data-sort]")) {
    const th = button.closest("th");
    if (button.dataset.sort === state.sort) th.setAttribute("aria-sort", state.down ? "descending" : "ascending");
    else th.removeAttribute("aria-sort");
  }
}

function change(part) {                              // every event comes through here
  state = { ...state, ...part };
  key = crypto.randomUUID();
  $("#sent").textContent = "";
  try { localStorage.setItem("board", JSON.stringify(state)); } catch (error) { /* the page works without it */ }
  render();
}

// ---- sending what is on the screen to n8n ----
let key = crypto.randomUUID();                       // the same key when the same view is sent again

async function send() {
  const rows = view(orders, state);
  const { count, total } = summary(rows);
  const button = $("#send");
  button.disabled = true;
  $("#sent").textContent = t.sending;
  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, city: state.city, month: state.month, search: state.search, count, total: total / 100, orders: rows.map((o) => o.order) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    $("#sent").textContent = t.sent;
  } catch (error) {
    console.error("send failed:", error.name, error.message);
    $("#sent").textContent = t.failed;
  } finally {
    button.disabled = false;
  }
}

// ---- the start ----
function choices(select, values) {
  for (const value of values) select.add(new Option(value, value));
}

function start() {
  choices($("#city"), [...new Set(orders.map((o) => o.city))].sort(compare));
  choices($("#month"), [...new Set(orders.map((o) => o.date.slice(0, 7)))].sort().reverse());
  $("#search").addEventListener("input", (event) => change({ search: event.target.value }));
  $("#city").addEventListener("change", (event) => change({ city: event.target.value }));
  $("#month").addEventListener("change", (event) => change({ month: event.target.value }));
  $("#clear").addEventListener("click", () => change({ search: "", city: "", month: "" }));
  $("thead").addEventListener("click", (event) => {
    const button = event.target.closest("[data-sort]");
    if (button) change(press(state, button.dataset.sort));
  });
  $("#send").hidden = !webhook;
  $("#send").addEventListener("click", send);
  let saved = null;
  try { saved = localStorage.getItem("board"); } catch (error) { /* refused */ }
  state = restore(saved, orders);
  render();
}

// ---- open the page with #test at the end of the address ----
function test() {
  const list = [
    { order: "9", date: "2026-08-02", customer: "Sara", city: "Riyadh", total: 1010 },
    { order: "10", date: "2026-09-01", customer: "Omar <b>", city: "R&D", total: 3000 },
    { order: "11", date: "2026-09-03", customer: "Asara", city: "Riyadh", total: 1010 },
  ];
  const ids = (part) => view(list, { ...START, ...part }).map((o) => o.order).join(" ");
  const checks = [
    ["newest first", ids({}), "11 10 9"],
    ["search", ids({ search: " SARA " }), "11 9"],
    ["search by number", ids({ search: "10" }), "10"],
    ["city and month", ids({ city: "Riyadh", month: "2026-09" }), "11"],
    ["9 before 10", ids({ sort: "order", down: false }), "9 10 11"],
    ["equal totals", ids({ sort: "total", down: true }), "10 9 11"],
    ["the list is as it was", list[0].order, "9"],
    ["sums", summary(list), { count: 3, total: 5020, average: 1673, best: "R&D" }],
    ["no rows", summary([]), { count: 0, total: 0, average: 0, best: "–" }],
    ["press again", press({ ...START }, "date").down, false],
    ["press another", press({ ...START }, "customer").down, false],
    ["saved", restore('{"city":"Riyadh","down":false}', list), { ...START, city: "Riyadh", down: false }],
    ["a city that is gone", restore('{"city":"Abha","month":"2025-01"}', list), START],
    ["broken text", restore("{x", list), START],
    ["money", sar(123456789), "1,234,567.89"],
  ];
  const wrong = checks.filter(([, got, want]) => JSON.stringify(got) !== JSON.stringify(want));
  const lines = wrong.map(([name, got, want]) => \`WRONG \${name}: \${JSON.stringify(got)}, not \${JSON.stringify(want)}\`);
  $("#sent").textContent = lines.join("\\n") || \`all \${checks.length} checks passed\`;
}

start();
if (location.hash === "#test") test();`,
  pitfalls: [
    B('**نص في القالب باسم دالة من دوال القاموس.** سمينا نص الزر `clear`، فظهر على الزر `<built-in method clear of dict…>`، لأن `t.clear` وجدت الدالة قبل المفتاح. ولم تكشفه الفحوص بل النظر إلى الصفحة. الأسماء التي تتجنبها: `clear` و`items` و`keys` و`values` و`get` و`copy` و`update` و`pop`.', '**A text in the template with the name of a dictionary method.** We named the text of the button `clear`, and the button showed `<built-in method clear of dict…>`, as `t.clear` found the method before the key. The checks did not find it; looking at the page did. Names to stay away from: `clear`, `items`, `keys`, `values`, `get`, `copy`, `update` and `pop`.'),
    B('**حساب المجموع من نصوص الجدول.** فيها فواصل وتقريب، وتتغير إذا غيرت الشكل. المجموع من القائمة دائماً.', '**Working out the total from the texts of the table.** They have commas and rounding, and change when you change the look. The total always comes from the list.'),
    B('**حفظ الرقم الفريد في `send`.** تنقطع الشبكة بعد وصول الطلب، فيضغط المستخدم ثانية، ويصل طلبان برقمين مختلفين.', '**Making the unique number in `send`.** The network is cut after the request arrived, the user presses again, and two requests come with two different numbers.'),
    B('**إرسال الملف وفيه عنوان webhook إلى خارج الشركة.** كل من يفتحه يرى العنوان. أرسل نسخة دون عنوان.', '**Sending the file with a webhook address in it outside of the company.** Whoever opens it sees the address. Send a copy without one.')
  ],
  test: [
    Q(B('ما الفرق بين `==` و`===`؟', 'What is the difference between `==` and `===`?'), [B('الأولى تحول الأنواع قبل المقارنة', 'The first turns the types, then compares'), B('الثانية تقارن محتوى القوائم والكائنات', 'The second compares the content of lists'), B('الأولى للأعداد والثانية للنصوص فقط', 'The first is for numbers, the second for text'), B('لا فرق، والثانية أحدث في الكتابة', 'None, the second is a newer form')], B('فتصير `"5" == 5` صحيحة، ويمر خطأ في النوع دون أن تراه.', 'So `"5" == 5` is true, and a mistake in a type goes by unseen.')),
    T(B('ما ناتج `[] ? "yes" : "no"`؟', 'What does `[] ? "yes" : "no"` give?'), ['yes', '"yes"'], B('القائمة الفارغة صحيحة في الشرط، بخلاف بايثون.', 'An empty list is true in a condition, unlike Python.'), null, 'js:console.log([] ? "yes" : "no")'),
    Q(B('`const cart = []; cart.push(5);` ماذا يحدث؟', '`const cart = []; cart.push(5);` What happens?'), [B('تصير القائمة `[5]`', 'The list becomes `[5]`'), B('خطأ لأنها `const`', 'An error, as it is a `const`'), B('تبقى القائمة فارغة', 'The list stays empty'), B('تُنشأ قائمة ثانية', 'A second list is made')], B('`const` تثبت الاسم لا المحتوى. والخطأ يأتي عند `cart = [5]`.', '`const` fixes the name and not the content. The error comes with `cart = [5]`.')),
    Q(B('دالة سهمية: `(p) => { p * 1.15 }`. ماذا تعيد؟', 'An arrow function: `(p) => { p * 1.15 }`. What does it return?'), ['undefined', B('السعر مع الضريبة', 'The price with VAT'), 'null', 'NaN'], B('مع القوسين المعقوفين تحتاج إلى `return`، ودونهما تعيد التعبير وحدها.', 'With braces it needs a `return`; without them it returns the expression by itself.')),
    Q(B('`item.price` نص هو `"100"`. ما ناتج `item.price + 15`؟', '`item.price` is the text `"100"`. What does `item.price + 15` give?'), ['"10015"', '115', 'NaN', B('خطأ في النوع', 'A type error')], B('الجمع مع نص يلصق. حوّل بـ `Number` عند دخول البيانات.', 'Adding to a text sticks them together. Turn it with `Number` when the data comes in.')),
    T(B('ما الدالة التي تفحص أن القيمة هي `NaN`؟ اكتبها كاملة: `Number.___(x)`', 'Which function checks that a value is `NaN`? Complete: `Number.___(x)`'), ['isNaN', 'Number.isNaN', 'isNaN(x)', 'Number.isNaN(x)'], B('لأن `x === NaN` خاطئة دائماً، ولو كانت `x` هي `NaN`.', 'As `x === NaN` is always false, even when `x` is `NaN`.')),
    Q(B('`order.totl` والاسم الصحيح `total`. ماذا يحدث؟', '`order.totl`, and the right name is `total`. What happens?'), [B('`undefined` دون أي خطأ', '`undefined`, with no error'), B('`KeyError` مثل بايثون', 'A `KeyError`, as in Python'), B('يصحح المتصفح الاسم', 'The browser repairs the name'), B('يتوقف الكود في السطر', 'The code stops at the line')], B('والخطأ يظهر بعيداً، حين تستعمل القيمة. ابدأ البحث من الأسماء.', 'The error shows far away, when you use the value. Begin your search with the names.')),

    Q(B('أي سطر يعطي مجموع `total` في قائمة قد تكون فارغة؟', 'Which line gives the sum of `total` in a list that may be empty?'), ['list.reduce((s, o) => s + o.total, 0)', 'list.reduce((s, o) => s + o.total)', 'list.map((o) => o.total).sum()', 'sum(list.map((o) => o.total))'], B('الصفر هو البداية. ودونه ترفع القائمة الفارغة خطأ، ويصير أول عنصر كائناً لا عدداً.', 'The zero is the start. Without it an empty list raises an error, and the first value is an object and not a number.')),
    T(B('ما ناتج `[3, 20, 100].sort()[0]`؟', 'What does `[3, 20, 100].sort()[0]` give?'), ['100'], B('الترتيب نصي: `"100"` ثم `"20"` ثم `"3"`.', 'It sorts as text: `"100"`, then `"20"`, then `"3"`.'), null, 'js:console.log([3, 20, 100].sort()[0])'),
    Q(B('أي دالة ترتب دون أن تغير القائمة الأصلية؟', 'Which function sorts without changing the first list?'), ['toSorted', 'sort', 'sorted', 'reverse'], B('أو انسخ أولاً: `[...list].sort(...)`. أما `sorted` ففي بايثون.', 'Or copy it first: `[...list].sort(...)`. `sorted` is in Python.')),
    Q(B('`const b = { ...a }; b.items.push(1);` هل تغيرت `a.items`؟', '`const b = { ...a }; b.items.push(1);` Did `a.items` change?'), [B('نعم، القائمة نفسها في الاثنين', 'Yes, it is the same list in both'), B('لا، فالنقاط الثلاث تنسخ كل شيء', 'No, the three dots copy everything'), B('لا، لأن `a` معلنة بـ `const`', 'No, as `a` was made with `const`'), B('نعم، لأن `push` تغير كل القوائم', 'Yes, `push` changes all lists')], B('النسخة سطحية. للعمق `structuredClone(a)`.', 'The copy is shallow. For all of it, `structuredClone(a)`.')),
    Q(B('الخصم قد يكون 0 أو غير موجود، والمبدئي 10. ماذا تكتب؟', 'The discount may be 0 or missing, with 10 as the default. What do you write?'), ['o.discount ?? 10', 'o.discount || 10', 'o.discount ? 10 : 0', 'o?.discount && 10'], B('`||` تحول الصفر إلى 10، فيحصل العميل على خصم لم يعطه أحد.', '`||` turns the zero into 10, and the customer gets a discount that nobody gave.')),
    Q(B('عقدة Code أعادت `return $input.all().map(i => i.json.total)`، فرفضتها n8n. لماذا؟', 'A Code node returned `return $input.all().map(i => i.json.total)`, and n8n refused it. Why?'), [B('العناصر أعداد، لا كائنات فيها `json`', 'The items are numbers, not objects with `json`'), B('لا يمكن استعمال `map` داخل العقدة', '`map` cannot be used inside the node'), B('يجب أن تكون النتيجة نص JSON واحداً', 'The result has to be a single JSON text'), B('`$input.all()` لا تعيد قائمة حقيقية', '`$input.all()` does not return a real list')], B('كل عنصر `{ json: { ... } }`: `.map(i => ({ json: { total: i.json.total } }))`.', 'Each item is `{ json: { ... } }`: `.map(i => ({ json: { total: i.json.total } }))`.')),
    T(B('ما الدالة التي تحول نص JSON إلى كائن؟ `JSON.___`', 'Which function turns a JSON text into an object? `JSON.___`'), ['parse', 'JSON.parse', 'parse()', 'JSON.parse()'], B('مثل `json.loads`، وترفع `SyntaxError` مع نص خاطئ.', 'Like `json.loads`; it raises a `SyntaxError` for a wrong text.')),

    Q(B('ماذا تعيد `document.querySelectorAll("tr")` إذا لم توجد صفوف؟', 'What does `document.querySelectorAll("tr")` return if there are no rows?'), [B('مجموعة فارغة طولها 0', 'An empty set, of length 0'), 'null', 'undefined', B('خطأ في السطر نفسه', 'An error in that line')], B('فحلقة `for...of` عليها آمنة. و`querySelector` وحدها هي التي تعيد `null`.', 'So a `for...of` loop over it is safe. It is only `querySelector` that returns `null`.')),
    Q(B('`Cannot read properties of null (reading \'value\')`. أين تبدأ؟', '`Cannot read properties of null (reading \'value\')`. Where do you begin?'), [B('في `querySelector` التي قبل `.value`', 'At the `querySelector` before the `.value`'), B('في الخانة التي لم يكتب فيها أحد', 'At the box that nobody wrote in'), B('في الخادم الذي أعاد قيمة فارغة', 'At the server that returned nothing'), B('في CSS الذي أخفى الخانة', 'At the CSS that hid the box')], B('العنصر لم يوجد: اسم مختلف، أو الكود عمل قبله. والخانة الفارغة تعطي نصاً فارغاً لا خطأ.', 'The element was not found: another name, or the code ran before it. An empty box gives an empty text and no error.')),
    Q(B('أي سطر خطر إذا جاء `name` من نموذج عام؟', 'Which line is dangerous if `name` comes from a public form?'), ['box.innerHTML = "Hi " + name', 'box.textContent = "Hi " + name', 'box.append("Hi ", name)', 'box.title = "Hi " + name'], B('الأول وحده يقرأ النص HTML، فينفذ ما بداخله. و`append` تضيف النص نصاً.', 'Only the first reads the text as HTML, and runs what is in it. `append` adds a text as text.')),
    T(B('ما الدالة التي تحذف كل أبناء العنصر وتضع غيرهم؟ `list.___(...rows)`', 'Which function takes out all of the children of an element and puts in others? `list.___(...rows)`'), ['replaceChildren', 'list.replaceChildren', 'replaceChildren()'], B('خطوة واحدة مكان الحذف ثم الإضافة، ودون قيم تفرغ العنصر.', 'One step in place of taking out and adding, and with no values it empties the element.')),
    Q(B('أين تُحفظ حقيقة «ما الترتيب الآن؟»', 'Where is the truth of “what is the sorting now?” kept?'), [B('في كائن الحالة', 'In the state object'), B('في سهم العنوان', 'In the arrow of the heading'), B('في ترتيب الصفوف', 'In the order of the rows'), B('في `aria-sort`', 'In the `aria-sort`')], B('والباقي يُرسم منها. فلا يختلف السهم عن الصفوف أبداً.', 'All of the others are drawn from it. So the arrow never differs from the rows.')),
    Q(B('السكربت في `<head>`، ويقول إن العنصر `null`. ما أقصر إصلاح؟', 'The script is in the `<head>`, and says that the element is `null`. What is the shortest repair?'), [B('إضافة `defer` إلى الوسم', 'Adding `defer` to the tag'), B('إضافة `async` إلى الوسم', 'Adding `async` to the tag'), B('انتظار ثانية بـ `setTimeout`', 'Waiting a second with `setTimeout`'), B('تكرار السكربت مرتين', 'Putting the script in twice')], B('فينفذ بعد اكتمال الصفحة. و`async` تنفذه حالما يصل، وقد يكون قبل العنصر.', 'It then runs once the page is complete. `async` runs it as soon as it arrives, maybe before the element.')),
    O(B('رتّب بناء جدول من بيانات.', 'Put in order the building of a table from data.'), [B('اختر الصفوف من القائمة حسب الحالة', 'Choose the rows of the list by the state'), B('اصنع `<tr>` لكل صف', 'Make a `<tr>` for each row'), B('ضع نصوص الخلايا بـ `textContent`', 'Put in the texts of the cells with `textContent`'), B('بدّل محتوى `<tbody>` بالصفوف', 'Put the rows in place of what is in the `<tbody>`')], B('التبديل مرة واحدة في الآخر، فلا يرى المستخدم جدولاً نصف مبني.', 'The change is made once at the end, so the user never sees a table that is half built.')),

    Q(B('أي سطر يربط الزر بالدالة `save` ربطاً صحيحاً؟', 'Which line ties the button to the function `save` in the right way?'), ['b.addEventListener("click", save)', 'b.addEventListener("click", save())', 'b.addEventListener("onclick", save)', 'b.click(save)'], B('تمرر الدالة نفسها. والقوسان ينادونها الآن.', 'You pass the function itself. The parentheses call it now.')),
    Q(B('زر داخله أيقونة. الضغط على الأيقونة لا يعمل مع `event.target.dataset.action`. ما الحل؟', 'A button has an icon in it. A press on the icon does not work with `event.target.dataset.action`. What is the answer?'), ['event.target.closest("button")', 'event.target.children[0]', 'document.querySelector("button")', 'event.target.innerHTML'], B('`target` هي الأيقونة، و`closest` تصعد إلى الزر.', 'The `target` is the icon, and `closest` goes up to the button.')),
    Q(B('مربع اختيار غير محدد. ماذا في `Object.fromEntries(new FormData(form))`؟', 'A box is not ticked. What is in `Object.fromEntries(new FormData(form))`?'), [B('المفتاح غير موجود أصلاً', 'The key is not there at all'), B('المفتاح وقيمته `false`', 'The key, with `false`'), B('المفتاح وقيمته `"off"`', 'The key, with `"off"`'), B('المفتاح ونص فارغ', 'The key, with an empty text')], B('كما في نموذج HTML العادي. فاكتب `"urgent" in data`.', 'As in a plain HTML form. So write `"urgent" in data`.')),
    T(B('ما الحدث الذي يأتي مع كل حرف في خانة نص؟', 'Which event comes at every letter in a text box?'), ['input', '"input"', "'input'"], B('أما `change` فتأتي عند الخروج من الخانة.', '`change` comes when you leave the box.')),
    Q(B('بحث يرسل طلباً إلى خادم. لماذا debounce؟', 'A search sends a request to a server. Why debounce?'), [B('ليذهب طلب واحد بعد التوقف عن الكتابة', 'So one request goes when the typing stops'), B('ليصل الجواب أسرع من الطلب العادي', 'So the answer comes back faster'), B('ليمنع المتصفح من خطأ CORS', 'So the browser gives no CORS error'), B('ليبحث الخادم في الحروف الكبيرة أيضاً', 'So the server searches capitals too')], B('كلمة من ثمانية أحرف: طلب واحد لا ثمانية.', 'A word of eight letters: one request and not eight.')),
    Q(B('`localStorage.getItem("x")` في أول زيارة تعيد:', 'On the first visit, `localStorage.getItem("x")` returns:'), ['null', 'undefined', '""', '{}'], B('و`JSON.parse(null)` تعيد `null` أيضاً، فضع بعدها `?? {}`.', '`JSON.parse(null)` also returns `null`, so put a `?? {}` after it.')),
    Q(B('لوحتك تحفظ المدينة المختارة. بعد شهر فتحها المستخدم فوجدها فارغة. ما السبب الأقرب؟', 'Your board keeps the chosen city. A month later the user opens it and it is empty. What is the likely cause?'), [B('المدينة المحفوظة ليست في البيانات الجديدة', 'The saved city is not in the new data'), B('المتصفح يمسح ما حُفظ بعد شهر', 'The browser clears what was saved after a month'), B('ملف CSV الجديد بترميز مختلف', 'The new CSV has another encoding'), B('الشهر الجديد فيه طلبات كثيرة جداً', 'The new month has far too many orders')], B('افحص المحفوظ على البيانات الحالية قبل أن تستعمله.', 'Check what was saved against the data of today before you use it.')),

    Q(B('ماذا يعيد استدعاء دالة `async`؟', 'What does calling an `async` function return?'), [B('وعداً دائماً', 'Always a promise'), B('القيمة بعد `return`', 'The value after `return`'), B('`undefined` حتى تنتهي', '`undefined`, until it ends'), B('خطأ دون `await`', 'An error with no `await`')], B('والقيمة تصل بـ `await`، عند من يناديها أيضاً.', 'The value comes with `await`, for the caller too.')),
    Q(B('الجواب 404، والكود فيه `try` حول `fetch` و`response.json()` فقط. ماذا يظهر للمستخدم؟', 'The answer is a 404, and the code has a `try` around `fetch` and `response.json()` alone. What does the user see?'), [B('بيانات الخطأ كأنها بيانات صحيحة', 'The data of the error, as if it were right'), B('رسالة الخطأ من داخل `catch`', 'The error message from the `catch`'), B('لا شيء، فالصفحة تتوقف عن العمل', 'Nothing, the page stops working'), B('صفحة 404 مكان صفحتك', 'A 404 page in place of yours')], B('إذا كان جسم الجواب JSON فلن يقع خطأ. ينقص `if (!response.ok)`.', 'If the body of the answer is JSON, there is no error at all. The `if (!response.ok)` is missing.')),
    T(B('أكمل لتضع مهلة 8 ثوان: `signal: AbortSignal.timeout(___)`', 'Complete to set a time limit of 8 seconds: `signal: AbortSignal.timeout(___)`'), ['8000', '8_000'], B('الوحدة جزء من ألف من الثانية، بخلاف `requests` التي تأخذ ثواني.', 'The unit is a thousandth of a second, unlike `requests`, which takes seconds.')),
    Q(B('`body: order` دون `JSON.stringify`. ماذا يصل إلى n8n؟', '`body: order` with no `JSON.stringify`. What arrives in n8n?'), ['[object Object]', B('الكائن كاملاً كما هو', 'The whole object as it is'), B('جسم فارغ تماماً', 'A body that is empty'), B('خطأ قبل الإرسال', 'An error before sending')], B('المتصفح يحول الكائن إلى نص بالطريقة الوحيدة التي يعرفها.', 'The browser turns the object into text in the only way it knows.')),
    Q(B('منع CORS صفحتك من قراءة الجواب. هل وصل الطلب إلى الخادم؟', 'CORS stopped your page from reading the answer. Did the request get to the server?'), [B('ربما، فالمنع للقراءة لا للوصول', 'Maybe: it stops the reading, not the arriving'), B('لا أبداً، فالمتصفح يمنع الإرسال', 'Never, the browser stops the sending'), B('نعم دائماً، ومعه جواب ناجح', 'Always, with a good answer'), B('لا، إلا إذا كان الطلب GET', 'No, unless it is a GET')], B('لذلك لا تعتمد على CORS لحماية webhook. ضع فحصاً في المسار نفسه.', 'So do not count on CORS to protect a webhook. Put a check in the workflow itself.')),
    Q(B('ما أصل الصفحة `http://localhost:8000/a/b.html`؟', 'What is the origin of `http://localhost:8000/a/b.html`?'), ['http://localhost:8000', 'http://localhost', 'localhost:8000/a', 'http://localhost:8000/a'], B('البروتوكول والاسم والمنفذ، دون المسار. ولو تغير واحد منها لصار أصلاً آخر.', 'The protocol, the name and the port, with no path. If one of them changes, it is another origin.')),
    Q(B('لماذا وضعنا البيانات داخل الصفحة في المشروع، ولم نطلبها بـ `fetch("orders.json")`؟', 'Why did we put the data inside the page in the project, and not ask for it with `fetch("orders.json")`?'), [B('الملف المفتوح بضغطتين لا يقرأ ملفاً بجانبه', 'A page opened as a file cannot read a file beside it'), B('لأن `fetch` لا تقرأ ملفات JSON من جهازك أبداً', 'As `fetch` never reads JSON files on your computer'), B('لأن البيانات داخل الصفحة تكون أصغر حجماً', 'As data inside a page takes less room'), B('لأن Jinja2 لا يستطيع كتابة ملفات JSON', 'As Jinja2 cannot write JSON files')], B('أصله `null`. ومع خادم محلي تعمل، لكن المدير لن يشغل خادماً.', 'Its origin is `null`. With a local server it works, but the manager will not run a server.')),
    Q(B('عميل اسمه `</script><b>Omar` داخل البيانات. ما الذي يحمي الصفحة؟', 'A customer is named `</script><b>Omar` in the data. What protects the page?'), [B('`tojson` تكتب `<` بصورة `\\u003c`', '`tojson` writes `<` as `\\u003c`'), B('الوسم نوعه `application/json`', 'The tag has the type `application/json`'), B('`JSON.parse` ترفض الوسوم', '`JSON.parse` refuses tags'), B('المتصفح يصلح الوسوم الناقصة', 'The browser repairs broken tags')], B('النوع وحده لا يكفي: قارئ HTML يغلق الوسم عند أول `</script>` يراه.', 'The type alone is not enough: the HTML reader closes the tag at the first `</script>` it sees.')),
    O(B('رتّب ما يحدث عند الضغط على «أرسل» مع شبكة تنقطع مرة.', 'Put in order what happens at a press on “Send”, with a network that is cut once.'), [B('يتعطل الزر ويخرج الطلب برقمه', 'The button goes off, and the request leaves with its number'), B('تنقطع الشبكة ويقع خطأ', 'The network is cut and there is an error'), B('تظهر الرسالة ويعود الزر', 'The message shows and the button is back'), B('يضغط المستخدم فيخرج الرقم نفسه', 'The user presses, and the same number goes out'), B('يحفظ n8n الطلب مرة واحدة', 'n8n keeps the order once')], B('الرقم الثابت هو ما يجعل إعادة المحاولة آمنة.', 'It is the number that stays the same that makes trying again safe.')),
    T(B('أكمل اسم الدالة التي تنتظر الجميع ولا يفشلها واحد: `Promise.___`', 'Complete the name of the function that waits for all, and that one failure does not break: `Promise.___`'), ['allSettled', 'Promise.allSettled', 'allSettled()', 'Promise.allSettled()'], B('ولكل نتيجة `status`، ومعها `value` أو `reason`.', 'Each result has a `status`, with a `value` or a `reason`.')),
    Q(B('لماذا نقلنا المبالغ بالهللات أعداداً صحيحة؟', 'Why did we carry the amounts in halalas, as whole numbers?'), [B('لأن `0.1 + 0.2` ليست 0.3 تماماً', 'As `0.1 + 0.2` is not exactly 0.3'), B('لأن JSON لا يقبل الأعداد العشرية', 'As JSON takes no decimals'), B('لأن الأعداد الصحيحة تُرتب أسرع', 'As whole numbers sort faster'), B('لأن `Intl.NumberFormat` تطلبها', 'As `Intl.NumberFormat` wants them')], B('فيبقى المجموع مطابقاً لبايثون وExcel، وتُقسم على 100 عند العرض فقط.', 'The sum stays the same as in Python and Excel, and is divided by 100 only to be shown.')),
    Q(B('دوال `view` و`summary` تأخذ القائمة ولا تقرأ الصفحة. ما الفائدة الأكبر؟', 'The functions `view` and `summary` are given the list and do not read the page. What is the greatest use of that?'), [B('تُفحص بقائمة صغيرة دون صفحة', 'They can be tested with a small list'), B('تعمل أسرع من غيرها بكثير', 'They run much faster than others'), B('لا تحتاج إلى كلمة `return`', 'They do not need a `return`'), B('يستطيع CSS أن يستعملها', 'CSS can make use of them')], B('بيانات تدخل وبيانات تخرج. وكل خطأ تجده تضيف له سطراً في الفحوص.', 'Data goes in and data comes out. For each mistake you find, you add a line to the checks.'))
  ]
};
