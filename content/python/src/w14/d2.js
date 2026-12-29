// Python week 14, day 2 — tables and forms: a sound table, fields and labels, checks in the browser, what a form really sends, receiving it in Python or n8n.
// Checked 2026-12-29: form_server.py received a real form sent from Chromium (urlencoded, a repeated field, an unticked box, Arabic text); the previews were seen in Chromium.
// Measured in Chromium: type="number" keeps the first zero of 0500000001 in the box and drops the + of +966…; reloading after a 200 sent the order again each time, after a 303 never.
// In the preview frame a submit button does nothing (sandbox), so the preview uses a type="button" with reportValidity().
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الجداول والنماذج', 'Tables and forms'),
  goal: B('تعرض البيانات في جدول سليم، وتبني نموذجاً يفحص المدخلات، وتستقبل ما يرسله في بايثون أو n8n، وأنت تعرف بالضبط ما الذي وصل.',
    'Show data in a sound table, build a form that checks what is entered, and receive what it sends in Python or n8n, knowing exactly what arrived.'),
  learn: [
    L(B('جدول سليم', 'A sound table'),
      B('الجدول صفوف، والصف خلايا:\n\n- `<caption>` عنوان الجدول.\n- `<thead>` صف العناوين، و`<tbody>` البيانات، و`<tfoot>` المجموع.\n- `<tr>` صف، و`<td>` خلية بيانات، و`<th>` خلية عنوان.\n- `scope="col"` تقول إن العنوان لعموده، و`scope="row"` لصفه. فيقرأ قارئ الشاشة «جدة، الإيراد، 7,730».\n- `colspan="2"` خلية تأخذ مكان عمودين.\n\n**الجدول للبيانات التي لها صفوف وأعمدة فقط.** ترتيب أجزاء الصفحة عمل CSS في اليوم الرابع.\n\nفي الأسبوع 16 ستقرأ جداول الآخرين. و`thead` و`tbody` تجعل ذلك سطرين بدل عشرين.',
        'A table is rows, and a row is cells:\n\n- `<caption>` is the title of the table.\n- `<thead>` is the row of headings, `<tbody>` the data, `<tfoot>` the total.\n- `<tr>` is a row, `<td>` a cell of data, `<th>` a cell of heading.\n- `scope="col"` says that the heading is for its column, and `scope="row"` for its row. So a screen reader says “Jeddah, revenue, 7,730”.\n- `colspan="2"` is a cell that takes the place of two columns.\n\n**A table is only for data that has rows and columns.** Arranging the parts of a page is the work of CSS on day 4.\n\nIn week 16 you will read the tables of others. With a `thead` and a `tbody` that takes two lines and not twenty.'),
      `<table border="1" cellpadding="6">
  <caption>Revenue by city, September</caption>
  <thead>
    <tr><th scope="col">City</th><th scope="col">Orders</th><th scope="col">Revenue (SAR)</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Riyadh</th><td>42</td><td>12,850.50</td></tr>
    <tr><th scope="row">Jeddah</th><td>25</td><td>7,730.00</td></tr>
    <tr><th scope="row">Abha</th><td>18</td><td>4,010.50</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>85</td><td>24,591.00</td></tr>
  </tfoot>
</table>`,
      B('`border` و`cellpadding` خصائص قديمة، وضعناها لترى الخطوط اليوم فقط. من الغد التنسيق كله في CSS.', '`border` and `cellpadding` are old attributes, here only so that you see the lines today. From tomorrow all of the styling is in CSS.'),
      { run: 'html' }),
    L(B('حقول النموذج', 'The fields of a form'),
      B('لكل حقل ثلاثة أشياء:\n\n- `name`: الاسم الذي تصل به القيمة. **حقل بلا `name` لا يُرسل أبداً.**\n- `id`: ليرتبط به الاسم الظاهر.\n- `<label for="...">`: الاسم الظاهر، وقيمة `for` هي `id` الحقل. الضغط عليه ينقل المؤشر إلى الحقل.\n\nأنواع مهمة:\n\n| الحقل | الفائدة |\n|---|---|\n| `type="email"` | يفحص الشكل، ويظهر `@` في لوحة الهاتف |\n| `type="tel"` | لوحة أرقام، دون أي فحص |\n| `type="number"` | مع `min` و`max` و`step` |\n| `type="date"` | تقويم، والقيمة دائماً `2026-09-30` |\n| `type="checkbox"` | نعم أو لا |\n| `type="radio"` | واحد من مجموعة لها `name` واحد |\n| `<select>` | قائمة، والقيمة في `value` كل `<option>` |\n| `<textarea>` | نص طويل |\n| `type="hidden"` | لا يظهر، ويستطيع الزائر تغييره |\n\nالجوال والرقم الضريبي نصوص، لا أعداد: `type="number"` لا يقبل `+` في `+966`، ويزيد الرقم إذا ضغط الزائر السهم، وأي تحويل إلى عدد يحذف الصفر الأول.',
        'Each field has three things:\n\n- `name`: the name under which the value arrives. **A field with no `name` is never sent.**\n- `id`: for the visible name to be tied to it.\n- `<label for="...">`: the visible name; the value of `for` is the `id` of the field. Pressing it takes the cursor to the field.\n\nKinds that matter:\n\n| the field | what it gives |\n|---|---|\n| `type="email"` | checks the form, and shows `@` on a phone keyboard |\n| `type="tel"` | a keyboard of digits, with no check at all |\n| `type="number"` | with `min`, `max` and `step` |\n| `type="date"` | a calendar; the value is always like `2026-09-30` |\n| `type="checkbox"` | yes or no |\n| `type="radio"` | one of a group that shares one `name` |\n| `<select>` | a list; the value is in the `value` of each `<option>` |\n| `<textarea>` | a long text |\n| `type="hidden"` | not shown, and the visitor can change it |\n\nA mobile number and a VAT number are text, not numbers: `type="number"` does not take the `+` of `+966`, goes up by one if the visitor presses an arrow, and anything that turns it into a number loses the first zero.'),
      `<form id="order">
  <p><label for="name">Name</label><br>
     <input id="name" name="name" required maxlength="80" autocomplete="name"></p>
  <p><label for="mobile">Mobile</label><br>
     <input id="mobile" name="mobile" type="tel" required pattern="05[0-9]{8}" title="10 digits that start with 05"></p>
  <p><label for="city">City</label><br>
     <select id="city" name="city" required>
       <option value="">Choose…</option>
       <option value="RUH">Riyadh</option>
       <option value="JED">Jeddah</option>
     </select></p>
  <p><label for="qty">Quantity</label><br>
     <input id="qty" name="qty" type="number" min="1" max="20" value="1" required></p>
  <p><label><input type="checkbox" name="gift" value="yes"> Gift wrap</label></p>
  <button type="button" onclick="document.getElementById('result').textContent =
    this.form.reportValidity() ? 'All fields are right.' : 'Something is missing.'">Check</button>
  <p id="result"></p>
</form>`,
      B('`placeholder` بدل `<label>`. النص الباهت يختفي عند أول حرف، فينسى الزائر ما المطلوب.', 'A `placeholder` in place of a `<label>`. The pale text goes away with the first letter, and the visitor forgets what was asked.'),
      { run: 'html' }),
    L(B('ماذا يرسل النموذج فعلاً؟', 'What does a form really send?'),
      B('`<form action="العنوان" method="post">`. وعند الضغط على زر الإرسال يجمع المتصفح الحقول التي لها `name` في نص واحد، بالترميز نفسه الذي رأيته في الروابط:\n\n```\nname=Sara+Ahmed&mobile=0500000001&qty=2\n```\n\nونوعه `application/x-www-form-urlencoded`، **وليس JSON**. ولذلك:\n\n- كل القيم نصوص. حتى الكمية `"2"`.\n- مربع الاختيار غير المعلّم **لا يصل أبداً**. لا يصل `no`، بل لا يصل شيء.\n- الحقل الفارغ يصل بنص فارغ.\n- الاسم قد يتكرر: ثلاثة مربعات لها `name="topic"` تصل ثلاث مرات.\n- `method="get"` يضع كل شيء في الرابط، وهذا يصلح للبحث، ولا يصلح لبيانات شخصية.\n- رفع ملف يحتاج إلى `enctype="multipart/form-data"`.\n\n`parse_qs` تفك هذا النص، وتعيد قائمة لكل اسم. ومع `keep_blank_values=True` لا تضيع الحقول الفارغة.',
        '`<form action="the address" method="post">`. When the send button is pressed, the browser gathers the fields that have a `name` into one text, with the same encoding that you saw in URLs:\n\n```\nname=Sara+Ahmed&mobile=0500000001&qty=2\n```\n\nIts type is `application/x-www-form-urlencoded`, and **not JSON**. So:\n\n- All of the values are text. Even the quantity is `"2"`.\n- A box that is not ticked **never arrives**. You do not get `no`, you get nothing.\n- An empty field arrives as an empty text.\n- A name may repeat: three boxes with `name="topic"` arrive three times.\n- `method="get"` puts everything in the URL, which suits a search and does not suit personal data.\n- Sending a file needs `enctype="multipart/form-data"`.\n\n`parse_qs` opens this text and returns a list for each name. With `keep_blank_values=True` the empty fields are not lost.'),
      `from urllib.parse import parse_qs

body = "name=Sara+Ahmed&mobile=0500000001&city=RUH&qty=2&topic=offers&topic=news&note="

print(parse_qs(body))
print()

form = parse_qs(body, keep_blank_values=True)
first = lambda key, default="": form.get(key, [default])[0].strip()

print("name  ", repr(first("name")))
print("qty   ", repr(first("qty")), "→", int(first("qty")) + 1)
print("note  ", repr(first("note")))
print("topics", form.get("topic", []))
print("gift  ", "gift" in form)`,
      B('`form["gift"]` لمربع لم يُعلّم. يعمل عندما تجرب أنت، ويقع بـ `KeyError` مع أول زبون. استعمل `in` أو `get`.', '`form["gift"]` for a box that was not ticked. It works when you try it, and fails with a `KeyError` at the first customer. Use `in` or `get`.'),
      { run: 1 }),
    L(B('استقبال النموذج', 'Receiving the form'),
      B('هذا خادم صغير يستقبل النموذج على جهازك. احفظه `form_server.py` وشغله، ثم افتح `http://127.0.0.1:8101`:\n\n- `GET` يعرض الصفحة.\n- `POST` يستقبل، ويفحص، ثم يرد بـ `303` إلى صفحة الشكر. دون ذلك يعيد تحديث الصفحة إرسال الطلب، فيصير طلبان.\n- الجسم يُقرأ بطول `Content-Length`، **بعد أن ترفض الكبير جداً**.\n\nفي العمل الحقيقي يستقبل النموذج واحد من ثلاثة:\n\n1. **n8n Webhook:** ضع Production URL في `action`. تصل الحقول في `$json.body.name`، ومربعات الاختيار كما رأيت.\n2. **n8n Form Trigger:** يبني النموذج نفسه، دون أن تكتب HTML.\n3. **إطار ويب** في بايثون مثل FastAPI، وهو في الأسبوع 21. لا تضع هذا الخادم الصغير على الإنترنت: صُنع للتجربة على جهازك.',
        'This is a small server that receives the form on your computer. Save it as `form_server.py`, run it, and open `http://127.0.0.1:8101`:\n\n- `GET` shows the page.\n- `POST` receives, checks, and then answers with a `303` to the thank-you page. Without that, reloading the page sends the order again, and there are two.\n- The body is read by the length in `Content-Length`, **after refusing one that is too big**.\n\nIn real work one of three receives the form:\n\n1. **An n8n Webhook:** put the Production URL in `action`. The fields arrive in `$json.body.name`, and the boxes as you saw.\n2. **An n8n Form Trigger:** it builds the form itself, with no HTML from you.\n3. **A web framework** in Python such as FastAPI, which is in week 21. Do not put this small server on the internet: it is made for trying things on your own computer.'),
      `"""form_server.py: receives one form on this computer. Stop it with Ctrl+C."""
import re
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs

FORM = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Order</title></head><body>
<h1>Order</h1>
<form action="/order" method="post">
  <p><label for="n">Name</label> <input id="n" name="name" required></p>
  <p><label for="m">Mobile</label> <input id="m" name="mobile" type="tel" required></p>
  <p><label><input type="checkbox" name="topic" value="offers"> Offers</label>
     <label><input type="checkbox" name="topic" value="news"> News</label></p>
  <button>Send</button>
</form></body></html>"""


def check(form):
    """The clean order and its problems. The browser may have checked; we check again."""
    first = lambda key: form.get(key, [""])[0].strip()
    order = {"name": first("name")[:80], "mobile": first("mobile"), "topics": form.get("topic", [])}
    problems = []
    if not order["name"]:
        problems.append("name is empty")
    if not re.fullmatch(r"05[0-9]{8}", order["mobile"]):
        problems.append("mobile is 10 digits that start with 05")
    return order, problems


class Handler(BaseHTTPRequestHandler):
    def reply(self, status, page, **headers):
        body = page.encode("utf-8")
        self.send_response(status)
        for name, value in ({"Content-Type": "text/html; charset=utf-8", "Content-Length": len(body)} | headers).items():
            self.send_header(name, str(value))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.reply(200, "<h1>Thank you</h1>" if self.path == "/thanks" else FORM)

    def do_POST(self):
        size = int(self.headers.get("Content-Length") or 0)
        if size > 10_000:
            self.close_connection = True
            return self.reply(413, "too big")
        raw = self.rfile.read(size).decode("utf-8", "replace")
        print("type:", self.headers.get("Content-Type"))
        print("body:", raw)
        order, problems = check(parse_qs(raw, keep_blank_values=True))
        if problems:
            return self.reply(422, "<h1>Not sent</h1><p>" + "; ".join(problems) + "</p>")
        print("order:", order)
        self.reply(303, "", Location="/thanks")


if __name__ == "__main__":
    print("open http://127.0.0.1:8101")
    HTTPServer(("127.0.0.1", 8101), Handler).serve_forever()`,
      B('رابط Test URL من n8n في نموذج منشور. يعمل فقط وأنت تضغط Listen، ثم يضيع كل طلب بعد ذلك. ضع Production URL وانشر سير العمل.', 'The Test URL of n8n in a form that is live. It works only while you press Listen, and each order after that is lost. Put the Production URL, and publish the workflow.'),
      { show: 1 }),
    L(B('الفحص مرتين', 'Checking twice'),
      B('`required` و`pattern` و`min` تساعد الزائر: يعرف خطأه فوراً. لكنها **ليست حماية**. أي برنامج يستطيع أن يرسل إلى العنوان مباشرة، دون أن يفتح صفحتك. فالفحص الحقيقي عند من يستقبل.\n\nماذا يفحص المستقبل؟\n\n1. الموجود والناقص.\n2. الشكل: الجوال والبريد والتاريخ.\n3. الحدود: كمية بين 1 و20، ونص لا يزيد على طول معين.\n4. القيمة من قائمة: المدينة واحدة مما عرضت.\n5. **السعر لا يأتي من النموذج أبداً.** يأتي رقم المنتج، والسعر من بياناتك أنت. الحقل المخفي يغيره أي زائر من F12 في ثانية.\n\nوأعد **كل** المشكلات مرة واحدة، لا الأولى فقط، ومعها اسم الحقل.',
        '`required`, `pattern` and `min` help the visitor, who learns of a mistake at once. But they are **no protection**. Any program can send to the address directly, without opening your page. So the real check is where the data is received.\n\nWhat does the receiver check?\n\n1. What is there and what is missing.\n2. The form: mobile, email, date.\n3. The limits: a quantity from 1 to 20, a text no longer than a certain length.\n4. A value from a list: the city is one of those you offered.\n5. **The price never comes from the form.** The number of the product comes, and the price is from your own data. A hidden field can be changed by any visitor with F12 in a second.\n\nAnd return **all** of the problems at once and not only the first, each with the name of its field.'),
      `import re

PRICES = {"P1": 130.00, "P2": 12.50}
CITIES = {"RUH", "JED", "AHB"}


def check_order(form):
    """form: {name: text}. Returns (order, problems); the order is None if there is any problem."""
    problems = {}
    get = lambda key: form.get(key, "").strip()
    if not 2 <= len(get("name")) <= 80:
        problems["name"] = "from 2 to 80 letters"
    if not re.fullmatch(r"05[0-9]{8}", get("mobile")):
        problems["mobile"] = "10 digits that start with 05"
    if get("city") not in CITIES:
        problems["city"] = "choose from the list"
    if get("product") not in PRICES:
        problems["product"] = "no such product"
    qty = int(get("qty")) if re.fullmatch(r"[0-9]{1,3}", get("qty")) else 0
    if not 1 <= qty <= 20:
        problems["qty"] = "from 1 to 20"
    if problems:
        return None, problems
    return {"name": get("name"), "mobile": get("mobile"), "city": get("city"), "product": get("product"),
            "qty": qty, "total": round(PRICES[get("product")] * qty, 2)}, {}


good = {"name": " Sara Ahmed ", "mobile": "0500000001", "city": "RUH", "product": "P1", "qty": "2", "price": "1"}
bad = {"name": "S", "mobile": "+966500000001", "city": "Paris", "product": "P1", "qty": "-3"}

for form in (good, bad):
    order, problems = check_order(form)
    print(order or problems)`,
      B('أن تصدق `price` لأنها في حقل `hidden`. المثال أرسل `price=1`، والمجموع بقي 260 لأن الكود لم ينظر إليها أصلاً.', 'Trusting `price` because it is in a `hidden` field. The example sent `price=1`, and the total is still 260, as the code never looks at it.'),
      { run: 1 })
  ],
  practice: [
    P('حوّل تقريراً من الأسبوع 11 إلى جدول HTML بـ `caption` و`thead` و`tbody` و`tfoot`، ومرره على `Checker` من أمس.', 'Turn a report of week 11 into an HTML table with a `caption`, `thead`, `tbody` and `tfoot`, and pass it through yesterday’s `Checker`.',
      'الجدول في المتصفح، والمجموع في آخره، و`no problems`.', 'The table in the browser with its total at the end, and `no problems`.'),
    P('في معاينة نموذج الدرس الثاني، اضغط Check والحقول فارغة، ثم بجوال `123`، ثم بكل شيء سليم.', 'In the preview of the form of lesson 2, press Check with the fields empty, then with the mobile `123`, then with everything right.',
      'المتصفح يقف عند أول حقل خاطئ برسالة، ومع الجوال تظهر جملة `title`. ثم `All fields are right.`', 'The browser stops at the first wrong field with a message, and for the mobile it shows the sentence in `title`. Then `All fields are right.`'),
    P('شغّل `form_server.py`، وافتح `http://127.0.0.1:8101`، وأرسل النموذج بمربعين معلّمين، ثم دون أي مربع.', 'Run `form_server.py`, open `http://127.0.0.1:8101`, and send the form with both boxes ticked, then with none.',
      'في النافذة `topic=offers&topic=news` في الأولى، ولا أثر لـ `topic` في الثانية.', 'In the window `topic=offers&topic=news` the first time, and no trace of `topic` the second.'),
    P('اكتب الاسم بالعربية في النموذج، وأرسله، واقرأ سطر `body:` ثم سطر `order:`.', 'Write the name in Arabic in the form, send it, and read the line `body:` and then the line `order:`.',
      'في الأول رموز مثل `%D8%B3`، وفي الثاني الاسم كما كتبته.', 'Codes such as `%D8%B3` in the first, and the name as you wrote it in the second.'),
    P('افتح F12 على النموذج، واحذف `required` من حقل الجوال بنقرتين عليه، ثم أرسل بجوال خاطئ.', 'Open F12 on the form, delete the `required` of the mobile field by double-clicking it, and send with a wrong mobile.',
      '`Not sent` مع `mobile is 10 digits that start with 05`: الخادم رفض ما تركه المتصفح.', '`Not sent` with `mobile is 10 digits that start with 05`: the server refused what the browser let through.'),
    P('أرسل النموذج، ثم حدّث صفحة الشكر ثلاث مرات. ثم غيّر `303` إلى `200` في الكود وجرب مرة أخرى.', 'Send the form, then reload the thank-you page three times. Then change the `303` to `200` in the code and try again.',
      'مع `303` يصل الطلب مرة واحدة. ومع `200` يسألك المتصفح عن إعادة الإرسال، ويتكرر الطلب إذا وافقت.', 'With the `303` the order arrives once. With the `200` the browser asks about sending again, and the order repeats if you agree.')
  ],
  drills: [
    D(B('اكتب في `form` نموذجاً يرسل بـ `post` إلى `/contact`، وفيه ثلاثة حقول: `name` نص مطلوب، و`email` من نوع البريد ومطلوب، و`message` من نوع `<textarea>`. لكل حقل `<label>` مرتبط به بـ `for` و`id`، ثم زر للإرسال.', 'Write in `form` a form that sends with `post` to `/contact`, with three fields: `name`, a required text; `email`, of the email type and required; and `message`, a `<textarea>`. Each field has a `<label>` tied to it with `for` and `id`. Then a button to send.'),
      'form = """\n<form>\n  Name <input>\n</form>\n"""\n',
      { test: 'from html.parser import HTMLParser as _H\nclass _P(_H):\n    def __init__(s): super().__init__(); s.f = {}; s.ids = {}; s.labels = []; s.form = {}; s.btn = 0\n    def handle_starttag(s, t, a):\n        a = dict(a)\n        if t == "form": s.form = a\n        if t in ("input", "textarea") and a.get("name"): s.f[a["name"]] = (t, a)\n        if t == "label": s.labels.append(a.get("for"))\n        if t == "button" and a.get("type", "submit") == "submit": s.btn += 1\np = _P(); p.feed(form)\nassert (p.form.get("method") or "").lower() == "post" and p.form.get("action") == "/contact", "method and action of the form"\nfor n in ("name", "email", "message"):\n    assert n in p.f, f"no field with the name {n}"\n    assert p.f[n][1].get("id") and p.f[n][1]["id"] in p.labels, f"the label of {n}: its for is the id of the field"\nassert "required" in p.f["name"][1] and "required" in p.f["email"][1], "required"\nassert p.f["email"][1].get("type") == "email", "the type of email"\nassert p.f["message"][0] == "textarea", "message is a textarea"\nassert p.btn == 1, "one button that sends"' },
      [B('`<label for="e">Email</label> <input id="e" name="email" type="email" required>`', '`<label for="e">Email</label> <input id="e" name="email" type="email" required>`'), B('`<textarea>` لها وسم إغلاق، و`<button>` دون `type` يرسل.', 'A `<textarea>` has a closing tag, and a `<button>` with no `type` sends.')],
      'form = """\n<form action="/contact" method="post">\n  <label for="n">Name</label> <input id="n" name="name" required>\n  <label for="e">Email</label> <input id="e" name="email" type="email" required>\n  <label for="m">Message</label> <textarea id="m" name="message" rows="4"></textarea>\n  <button>Send</button>\n</form>\n"""\n'),
    D(B('اكتب `read_form(body, lists=())`: تفك نص النموذج إلى قاموس. كل اسم قيمته نص واحد منظف من المسافات (الأخير إذا تكرر)، إلا الأسماء في `lists` فقيمتها قائمة، فارغة إذا لم تصل. والحقل الفارغ يبقى بنص فارغ.', 'Write `read_form(body, lists=())`: it opens the text of a form into a dictionary. Each name has one text with the spaces around it removed (the last one if it repeats), except the names in `lists`, whose value is a list, empty if nothing arrived. An empty field stays as an empty text.'),
      'from urllib.parse import parse_qs\n\ndef read_form(body, lists=()):\n    return parse_qs(body)\n',
      { test: 'assert read_form("name=+Sara+Ahmed+&qty=2&note=") == {"name": "Sara Ahmed", "qty": "2", "note": ""}, str(read_form("name=+Sara+Ahmed+&qty=2&note="))\nassert read_form("a=1&a=2") == {"a": "2"}\nassert read_form("topic=x&topic=y&a=1", ["topic", "size"]) == {"topic": ["x", "y"], "a": "1", "size": []}\nassert read_form("q=a%26b%3D1") == {"q": "a&b=1"}\nassert read_form("") == {}' },
      [B('`parse_qs(body, keep_blank_values=True)`', '`parse_qs(body, keep_blank_values=True)`'), B('أضف أسماء `lists` التي لم تصل في النهاية: `setdefault(name, [])`.', 'Add the names of `lists` that did not arrive at the end: `setdefault(name, [])`.')],
      'from urllib.parse import parse_qs\n\ndef read_form(body, lists=()):\n    raw = parse_qs(body, keep_blank_values=True)\n    form = {k: v if k in lists else v[-1].strip() for k, v in raw.items()}\n    for name in lists:\n        form.setdefault(name, [])\n    return form\n'),
    D(B('اكتب `options(cities, chosen=None)`: `cities` قاموس `{"RUH": "Riyadh"}`. أعد نص `<option value="RUH">Riyadh</option>` لكل مدينة مرتبة بالاسم الظاهر، كل واحدة في سطر، وللمختارة `selected` هكذا: `<option value="RUH" selected>`. ونظف الأسماء بـ `html.escape`.', 'Write `options(cities, chosen=None)`: `cities` is a dictionary `{"RUH": "Riyadh"}`. Return the text `<option value="RUH">Riyadh</option>` for each city, sorted by the visible name and each on its own line, with `selected` for the chosen one, like this: `<option value="RUH" selected>`. Clean the names with `html.escape`.'),
      'import html\n\ndef options(cities, chosen=None):\n    return ""\n',
      { test: 'c = {"RUH": "Riyadh", "JED": "Jeddah", "AHB": "Abha & Khamis"}\ngot = options(c, "JED")\nwant = \'<option value="AHB">Abha &amp; Khamis</option>\\n<option value="JED" selected>Jeddah</option>\\n<option value="RUH">Riyadh</option>\'\nassert got == want, "got:\\n" + got\nassert "selected" not in options(c) and "selected" not in options(c, "XXX")\nassert options({}) == ""' },
      [B('`sorted(cities.items(), key=lambda pair: pair[1])`', '`sorted(cities.items(), key=lambda pair: pair[1])`'), B('`mark = " selected" if code == chosen else ""`', '`mark = " selected" if code == chosen else ""`')],
      'import html\n\ndef options(cities, chosen=None):\n    lines = []\n    for code, name in sorted(cities.items(), key=lambda pair: pair[1]):\n        mark = " selected" if code == chosen else ""\n        lines.append(f\'<option value="{html.escape(code)}"{mark}>{html.escape(name)}</option>\')\n    return "\\n".join(lines)\n'),
    D(B('اكتب `check_booking(form, today)`: `form` قاموس نصوص. أعد قاموس المشكلات بأسماء الحقول: `"date": "bad date"` إذا لم يكن `date` تاريخاً مثل `2026-10-05`، أو `"date": "in the past"` إذا كان قبل `today`، و`"people": "from 1 to 8"` إذا لم يكن عدداً صحيحاً في هذا المدى، و`"terms": "not accepted"` إذا لم يوجد `terms`. الفارغ يعني سليماً. و`today` من نوع `date`.', 'Write `check_booking(form, today)`: `form` is a dictionary of texts. Return a dictionary of problems by field name: `"date": "bad date"` if `date` is not a date like `2026-10-05`, or `"date": "in the past"` if it is before `today`; `"people": "from 1 to 8"` if it is not a whole number in that range; `"terms": "not accepted"` if there is no `terms`. An empty one means all is right. `today` is a `date`.'),
      'from datetime import date\n\ndef check_booking(form, today):\n    return {}\n',
      { test: 'from datetime import date as _d\nt = _d(2026, 10, 1)\nok = {"date": "2026-10-05", "people": "4", "terms": "yes"}\nassert check_booking(ok, t) == {} and check_booking(ok | {"date": "2026-10-01"}, t) == {}\nassert check_booking({"date": "05/10/2026", "people": "9"}, t) == {"date": "bad date", "people": "from 1 to 8", "terms": "not accepted"}, str(check_booking({"date": "05/10/2026", "people": "9"}, t))\nassert check_booking(ok | {"date": "2026-09-30"}, t) == {"date": "in the past"}\nassert check_booking({}, t) == {"date": "bad date", "people": "from 1 to 8", "terms": "not accepted"}\nfor p in ("0", "", "two", "2.5", "-1"):\n    assert check_booking(ok | {"people": p}, t) == {"people": "from 1 to 8"}, p' },
      [B('`date.fromisoformat(text)` ترفع `ValueError` للنص الخاطئ والفارغ.', '`date.fromisoformat(text)` raises a `ValueError` for a wrong text and for an empty one.'), B('`form.get("people", "")` ثم `text.isdigit()` قبل `int`.', '`form.get("people", "")`, then `text.isdigit()` before the `int`.')],
      'from datetime import date\n\ndef check_booking(form, today):\n    problems = {}\n    try:\n        if date.fromisoformat(form.get("date", "")) < today:\n            problems["date"] = "in the past"\n    except ValueError:\n        problems["date"] = "bad date"\n    people = form.get("people", "")\n    if not (people.isdigit() and 1 <= int(people) <= 8):\n        problems["people"] = "from 1 to 8"\n    if "terms" not in form:\n        problems["terms"] = "not accepted"\n    return problems\n'),
    D(B('اكتب الصنف `TableReader(HTMLParser)`: بعد `feed` تكون `rows` قائمة صفوف، كل صف قائمة نصوص خلاياه (`td` و`th`) منظفة من المسافات الزائدة. والصف الفارغ لا يُحسب.', 'Write the class `TableReader(HTMLParser)`: after `feed`, `rows` is a list of rows, each a list of the texts of its cells (`td` and `th`) with no extra spaces. An empty row does not count.'),
      'from html.parser import HTMLParser\n\nclass TableReader(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.rows = []\n',
      { test: 't = TableReader()\nt.feed("""<table><caption>Sales</caption><thead><tr><th>City</th><th>Total</th></tr></thead>\n<tbody><tr><td> Riyadh </td><td><b>12</b>,850</td></tr><tr></tr>\n<tr><td>R&amp;D</td><td></td></tr></tbody></table><p>after</p>""")\nassert t.rows == [["City", "Total"], ["Riyadh", "12,850"], ["R&D", ""]], str(t.rows)' },
      [B('`tr` تضيف صفاً فارغاً، و`td` تضيف خلية فارغة `""`، والنص يُجمع في آخر خلية وأنت داخلها.', 'A `tr` adds an empty row, a `td` adds an empty cell `""`, and text is added to the last cell while you are inside it.'), B('عند `</tr>` احذف الصف إذا بقي فارغاً.', 'At `</tr>` remove the row if it is still empty.')],
      'from html.parser import HTMLParser\n\nclass TableReader(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.rows, self.inside = [], False\n\n    def handle_starttag(self, tag, attrs):\n        if tag == "tr":\n            self.rows.append([])\n        if tag in ("td", "th"):\n            self.rows[-1].append("")\n            self.inside = True\n\n    def handle_data(self, data):\n        if self.inside:\n            self.rows[-1][-1] += data\n\n    def handle_endtag(self, tag):\n        if tag in ("td", "th"):\n            self.rows[-1][-1] = " ".join(self.rows[-1][-1].split())\n            self.inside = False\n        if tag == "tr" and not self.rows[-1]:\n            self.rows.pop()\n')
  ],
  code: [
    C(B('نموذج تواصل يرسل إلى n8n', 'A contact form that sends to n8n'), `<form action="https://YOUR-N8N/webhook/contact" method="post">
  <p><label for="name">Your name</label>
     <input id="name" name="name" required maxlength="80" autocomplete="name"></p>
  <p><label for="email">Email</label>
     <input id="email" name="email" type="email" required autocomplete="email"></p>
  <p><label for="message">Message</label>
     <textarea id="message" name="message" rows="5" required maxlength="1000"></textarea></p>
  <p><label><input type="checkbox" name="agree" value="yes" required>
     I agree that you answer me by email</label></p>
  <input type="hidden" name="source" value="contact-page">
  <button>Send</button>
</form>`, { lang: 'html' }),
    C(B('قائمة قواميس ← جدول كامل بمجموع', 'A list of dictionaries → a full table with a total'), `import html


def table(rows, columns, caption, total=None):
    """columns: {key: heading}; total: the key of a column of numbers to add up."""
    esc = lambda value: html.escape(f"{value:,.2f}" if isinstance(value, float) else str(value))
    keys = list(columns)
    out = [f"<table>\\n  <caption>{esc(caption)}</caption>\\n  <thead>\\n    <tr>"
           + "".join(f'<th scope="col">{esc(h)}</th>' for h in columns.values()) + "</tr>\\n  </thead>\\n  <tbody>"]
    for row in rows:
        out.append("    <tr>" + "".join(f"<td>{esc(row.get(k, ''))}</td>" for k in keys) + "</tr>")
    out.append("  </tbody>")
    if total:
        amount = float(sum(row[total] for row in rows))
        cells = [f"<td>{esc(amount)}</td>" if k == total else "<td></td>" for k in keys[1:]]
        out.append('  <tfoot>\\n    <tr><th scope="row">Total</th>' + "".join(cells) + "</tr>\\n  </tfoot>")
    return "\\n".join(out + ["</table>"])


sales = [{"city": "Riyadh", "orders": 42, "revenue": 12850.5}, {"city": "Abha & Khamis", "orders": 18, "revenue": 4010.5}]
print(table(sales, {"city": "City", "orders": "Orders", "revenue": "Revenue"}, "Sales", total="revenue"))`)
  ],
  words: [
    W('form', 'مجموعة حقول يملؤها الزائر ثم تُرسل معاً', 'a group of fields that a visitor fills in and that are sent together', 'The form asks for a name and a mobile.'),
    W('label', 'الاسم الظاهر للحقل، مرتبط به', 'the visible name of a field, tied to it', '<label for="city">City</label>'),
    W('checkbox', 'مربع يعلّمه الزائر أو يتركه', 'a box that the visitor ticks or leaves', 'An unticked checkbox sends nothing.'),
    W('submit', 'يرسل النموذج', 'to send a form', 'She submitted the form twice.'),
    W('URL-encoded', 'بترميز الروابط: أسماء وقيم بينها `&` و`=`', 'in the encoding of URLs: names and values with `&` and `=` between them', 'name=Sara+Ahmed&qty=2 is URL-encoded.'),
    W('hidden field', 'حقل لا يظهر، ويصل مع النموذج، ويمكن تغييره', 'a field that is not shown, arrives with the form, and can be changed', 'Never put a price in a hidden field.'),
    W('caption', 'عنوان الجدول أو الصورة', 'the title of a table or an image', 'The caption says “Revenue by city”.')
  ],
  read: [
    R('MDN: Your first form', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form', 'نموذج كامل خطوة خطوة، ثم ما يُرسل منه.', 'A full form step by step, and then what is sent from it.'),
    R('MDN: HTML table basics', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics', 'الصفوف والعناوين والخلايا المدمجة.', 'Rows, headings and joined cells.')
  ],
  challenge: B('وسّع `form_server.py`: يحفظ كل طلب سليم سطراً في `orders.csv` بوقته، ويعرض في `/orders` جدولاً بكل الطلبات بدالة `table`. وإذا أعاد الخادم النموذج بسبب خطأ، فاعرضه بما كتبه الزائر ورسالة بجانب كل حقل خاطئ، ولا تجعله يكتب كل شيء من جديد.',
    'Extend `form_server.py`: it keeps each good order as a line in `orders.csv` with its time, and shows at `/orders` a table of all of them with the function `table`. When the server returns the form because of a mistake, show it with what the visitor wrote and a message next to each wrong field, and do not make them write everything again.'),
  quiz: [
    Q(B('حقل ملأه الزائر ولم يصل إلى الخادم أبداً، والباقي وصل. ما الناقص في الحقل؟', 'A visitor filled in a field, and it never reached the server, though the others did. What is missing in the field?'), ['name', 'id', 'value', 'placeholder'], B('المتصفح يرسل الحقول التي لها `name` فقط. و`id` للربط بالاسم الظاهر والتنسيق.', 'The browser sends only the fields that have a `name`. The `id` is for the label and for styles.')),
    Q(B('مربع «هدية» لم يعلّمه الزائر. ماذا يصل؟', 'The visitor did not tick the box “gift”. What arrives?'), [B('لا شيء عنه', 'Nothing about it'), 'gift=unchecked', 'gift=false', 'gift='], B('غياب الحقل هو معنى «لا». فاسأل `"gift" in form`.', 'The absence of the field is what “no” looks like. So ask `"gift" in form`.')),
    Q(B('ما نوع حقل رقم الجوال `0500000001`؟', 'What is the type of a field for the mobile number `0500000001`?'), ['tel', 'number', 'text-number', 'date'], B('`number` لا يقبل `+966`، ويقبل `1e5`، ويتغير بالسهم. و`tel` يظهر لوحة الأرقام ويبقي النص.', '`number` refuses the `+` of `+966`, takes `1e5`, and changes with an arrow key. `tel` shows the digits keyboard and keeps the text.')),
    Q(B('لماذا يفحص الخادم ما فحصه المتصفح؟', 'Why does the server check what the browser has checked?'), [B('الطلب قد يصل دون الصفحة', 'A request may come without the page'), B('المتصفح يخطئ في نصف المرات', 'The browser is wrong half the time'), B('الخادم أسرع في الفحص', 'The server is faster at checking'), B('الفحص الأول يضيع عند الإرسال', 'The first check is lost in sending')], B('أي برنامج يرسل إلى العنوان مباشرة، وأي زائر يحذف `required` من F12.', 'Any program can send to the address directly, and any visitor can delete `required` with F12.')),
    Q(B('الخادم استقبل الطلب وحفظه. بماذا يرد حتى لا يتكرر عند تحديث الصفحة؟', 'The server received the order and kept it. What does it answer, so that a reload does not repeat it?'), [B('303 إلى صفحة الشكر', 'A 303 to the thank-you page'), B('200 وفيه صفحة الشكر', 'A 200 with the thank-you page'), B('404 بعد الحفظ', 'A 404 after keeping it'), B('500 مع رقم الطلب', 'A 500 with the order number')], B('المتصفح يذهب بـ GET إلى صفحة أخرى، وتحديثها لا يرسل النموذج.', 'The browser goes with a GET to another page, and reloading that does not send the form.')),
    Q(B('أي مكان تأخذ منه سعر المنتج عند استقبال النموذج؟', 'Where do you take the price of the product from, when the form arrives?'), [B('من بياناتك، برقم المنتج', 'From your data, by product number'), B('من حقل `price` المخفي', 'From the hidden field `price`'), B('من نص الصفحة نفسها', 'From the text of the page'), B('من حقل للقراءة فقط', 'From a read-only field')], B('كل ما في الصفحة يستطيع الزائر تغييره، والمخفي منه أيضاً.', 'A visitor can change everything in the page, the hidden parts included.')),
    T(B('ما القيمة التي يعيدها `parse_qs("a=1&a=2")["a"]`؟', 'What value does `parse_qs("a=1&a=2")["a"]` return?'), ["['1', '2']", '["1", "2"]'], B('قائمة نصوص دائماً، لأن الاسم قد يتكرر. والقيم ليست أعداداً.', 'Always a list of texts, as a name may repeat. And the values are not numbers.'), { sp: 0 }, 'from urllib.parse import parse_qs; print(parse_qs("a=1&a=2")["a"])'),
    T(B('الحقل `<input id="city" name="town">`. ما قيمة `for` في الـ `label`؟', 'The field is `<input id="city" name="town">`. What is the value of `for` in its `label`?'), ['city'], B('الربط بـ `id` دائماً. و`name` لما يصل إلى الخادم.', 'The tie is always by the `id`. The `name` is for what reaches the server.')),
    O(B('رتّب رحلة النموذج.', 'Put in order the journey of a form.'), [B('المتصفح يفحص الحقول', 'The browser checks the fields'), B('يجمعها في نص مرمز', 'It gathers them into an encoded text'), B('يرسلها بـ POST', 'It sends them with a POST'), B('الخادم يفحص مرة أخرى', 'The server checks again'), B('يحفظ الطلب', 'It keeps the order'), B('يرد بـ 303', 'It answers with a 303')], B('الحفظ بعد الفحص الثاني، والتحويل في النهاية يمنع التكرار.', 'The keeping comes after the second check, and the redirect at the end prevents a repeat.'))
  ]
};
