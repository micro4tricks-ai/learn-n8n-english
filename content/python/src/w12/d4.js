// Python week 12, day 4 — email with the standard library: EmailMessage, HTML and attachments, .eml files for trials, smtplib with TLS, sending many safely.
// Checked 2026-12-29 on Python 3.14, docs.python.org (email.message, smtplib) and the help pages of Google on app passwords and sending limits.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('البريد من بايثون', 'Email from Python'),
  goal: B('تبني رسالة فيها نص وHTML ومرفق، وتراها قبل أن ترسلها، وترسلها باتصال آمن، ولا يستلم عميل الرسالة مرتين.',
    'Build a message with text, HTML and an attachment, see it before you send it, send it over a safe connection, and never let a customer receive it twice.'),
  learn: [
    L(B('بناء الرسالة', 'Building the message'),
      B('كل ما تحتاج إليه مدمج في بايثون. البناء بـ `EmailMessage`، والإرسال خطوة أخرى منفصلة عنه.\n\n- العناوين مثل القاموس: `msg["Subject"]` و`msg["From"]` و`msg["To"]`.\n- `msg.set_content("...")` النص العادي. ابدأ به دائماً.\n- `msg.add_alternative(html, subtype="html")` نسخة HTML. برنامج البريد يعرض ما يستطيع.\n- `msg.add_attachment(data, maintype=..., subtype=..., filename=...)` مرفق، والبيانات بايتات.\n\nو**نوع المحتوى** (MIME type) يخبر المستلم ما هذا: `application/pdf` أو `image/png`. و`mimetypes.guess_type("a.pdf")` تعرفه من الاسم.\n\nوالترتيب مهم: النص، ثم HTML، ثم المرفقات.',
        'All that you need is built into Python. You build with `EmailMessage`; sending is another step, separate from it.\n\n- Headers are like a dictionary: `msg["Subject"]`, `msg["From"]` and `msg["To"]`.\n- `msg.set_content("...")` is the plain text. Always start with it.\n- `msg.add_alternative(html, subtype="html")` is an HTML version. The mail program shows what it can.\n- `msg.add_attachment(data, maintype=..., subtype=..., filename=...)` is an attachment, with its data as bytes.\n\nThe **MIME type** tells the receiver what a thing is: `application/pdf` or `image/png`. `mimetypes.guess_type("a.pdf")` knows it from the name.\n\nThe order matters: the text, then the HTML, then the attachments.'),
      `import mimetypes
from email.message import EmailMessage
from pathlib import Path

Path("INV-7.pdf").write_bytes(b"%PDF-1.4 a trial file")            # stands for a real invoice

def attach(msg, path):
    kind, _ = mimetypes.guess_type(path.name)
    main, sub = (kind or "application/octet-stream").split("/")     # the general type for unknown files
    msg.add_attachment(path.read_bytes(), maintype=main, subtype=sub, filename=path.name)

msg = EmailMessage()
msg["Subject"] = "Your invoice INV-7"
msg["From"] = "Al Noor Shop <billing@example.com>"
msg["To"] = "sara@example.com"
msg.set_content("Dear Sara,\\n\\nYour invoice of 1,150.00 SAR is attached.\\n")
msg.add_alternative("<p>Dear Sara,</p><p>Your invoice of <b>1,150.00 SAR</b> is attached.</p>", subtype="html")
attach(msg, Path("INV-7.pdf"))

for part in msg.walk():
    print(part.get_content_type(), part.get_filename() or "")
print("size:", len(bytes(msg)), "bytes")`, null, { run: 1 }),
    L(B('أسماء عربية، وبيانات لا تثق بها', 'Arabic names, and data you do not trust'),
      B('العربية تعمل في الموضوع والنص واسم المرفق دون أي عمل منك: المكتبة ترمزها، وبرنامج البريد يفكها.\n\nأما القيم التي تأتي من الناس فلها ثلاثة أخطار:\n\n- **الاسم داخل HTML.** استعمل `html.escape(name)`، وإلا أصبح `<b>` في اسم أحدهم جزءاً من رسالتك.\n- **سطر جديد في عنوان.** لو كُتب الاسم `Sara\\nBcc: x@y.com` ودخل في الموضوع، لأضاف مستلماً خفياً. هذا **حقن العناوين** (header injection)، و`EmailMessage` ترفضه بـ `ValueError`. لا تبنِ الرسالة نصاً بيدك.\n- **بريد خاطئ.** افحص شكله، لكن الشكل السليم لا يعني أن الصندوق موجود. الجواب الوحيد هو رسالة تأكيد.\n\nو`Address("سارة", "sara", "example.com")` تكتب الاسم والعنوان معاً بشكل سليم.',
        'Arabic works in the subject, the text and the name of an attachment with no work from you: the library encodes it and the mail program decodes it.\n\nValues that come from people carry three dangers:\n\n- **A name inside HTML.** Use `html.escape(name)`, or a `<b>` in somebody’s name becomes a part of your message.\n- **A new line in a header.** If a name was typed as `Sara\\nBcc: x@y.com` and went into the subject, it would add a hidden receiver. This is **header injection**, and `EmailMessage` refuses it with a `ValueError`. Never build the message as text by hand.\n- **A wrong address.** Check its shape, but a right shape does not mean that the mailbox exists. The only answer is a confirmation message.\n\n`Address("Sara", "sara", "example.com")` writes the name and the address together in the right form.'),
      `from email.headerregistry import Address
from email.message import EmailMessage
from html import escape

def invoice_mail(name, user, domain, number, total):
    msg = EmailMessage()
    msg["Subject"] = f"فاتورة {number} - {name}"
    msg["From"] = Address("متجر النور", "billing", "example.com")
    msg["To"] = Address(name, user, domain)
    msg.set_content(f"مرحباً {name}،\\nالمبلغ المطلوب {total} ريال.\\n")
    msg.add_alternative(f'<div dir="rtl"><p>مرحباً {escape(name)}،</p><p>المبلغ المطلوب <b>{total}</b> ريال.</p></div>', subtype="html")
    return msg

msg = invoice_mail("سارة", "sara", "example.com", "INV-7", "1,150.00")
print(msg["Subject"], "|", msg["To"].addresses[0].addr_spec)
print("on the wire:", msg.as_string().splitlines()[0][:40], "...")

html = invoice_mail("<b>Omar</b>", "omar", "example.com", "INV-8", "92.00").get_body(("html",)).get_content()
print("escaped:", "&lt;b&gt;Omar" in html)

try:
    invoice_mail("Sara\\nBcc: thief@example.net", "sara", "example.com", "INV-9", "1")
except ValueError as e:
    print("refused:", e)`, null, { run: 1 }),
    L(B('انظر إليها قبل أن ترسلها: ملف eml', 'See it before you send it: the eml file'),
      B('أول رسالة ترسلها إلى 200 عميل لا يمكن سحبها. لذلك **الوضع المبدئي لبرنامجك لا يرسل**.\n\nاكتب الرسالة في ملف `.eml`: `path.write_bytes(bytes(msg))`. تفتحه بالنقر المزدوج في Outlook أو Thunderbird، وتراها كما سيراها العميل.\n\nوتستطيع قراءته من بايثون أيضاً: `message_from_bytes(data, policy=policy.default)`. دون `policy` تصلك نسخة قديمة من الكائن لا تعرف `get_body`. وبهذا تفحص الملفات بنفسك:\n\n- هل بقيت `{{` أو `$` في أي نص؟\n- هل لكل رسالة مرفق واحد، واسمه فيه رقم الفاتورة نفسه الذي في الموضوع؟\n- هل المستلم هو صاحب الفاتورة؟\n\nالفحص الأخير يمنع أسوأ خطأ: فاتورة عميل عند عميل آخر.',
        'The first message that you send to 200 customers cannot be taken back. So **by default your program does not send**.\n\nWrite the message to an `.eml` file: `path.write_bytes(bytes(msg))`. You open it with a double click in Outlook or Thunderbird, and see it as the customer will.\n\nYou can read it from Python too: `message_from_bytes(data, policy=policy.default)`. Without the `policy` you get an old kind of object that does not know `get_body`. With this you check the files yourself:\n\n- Did a `{{` or a `$` stay in any text?\n- Does each message have one attachment, whose name has the same invoice number as the subject?\n- Is the receiver the owner of the invoice?\n\nThe last check stops the worst mistake: the invoice of one customer reaching another.'),
      `import re
from email import message_from_bytes, policy
from email.message import EmailMessage
from pathlib import Path

out = Path("outbox")
out.mkdir(exist_ok=True)
for old in out.glob("*.eml"):
    old.unlink()

for number, to, text, file in [("INV-7", "sara@example.com", "Dear Sara, 1,150.00 SAR.", "INV-7.pdf"),
                               ("INV-8", "omar@example.com", "Dear {{name}}, 92.00 SAR.", "INV-7.pdf")]:
    msg = EmailMessage()
    msg["Subject"], msg["From"], msg["To"] = f"Your invoice {number}", "billing@example.com", to
    msg.set_content(text)
    msg.add_attachment(b"%PDF", maintype="application", subtype="pdf", filename=file)
    (out / f"{number}.eml").write_bytes(bytes(msg))

def problems(path):
    msg = message_from_bytes(path.read_bytes(), policy=policy.default)
    found = []
    if re.search(r"\\{\\{|\\$\\w", msg.get_body(("plain",)).get_content()):
        found.append("a blank was not filled")
    number = msg["Subject"].split()[-1]
    files = [a.get_filename() for a in msg.iter_attachments()]
    if files != [number + ".pdf"]:
        found.append(f"attachment {files} for {number}")
    return found

for path in sorted(out.glob("*.eml")):
    print(path.name, problems(path) or "ok")`, null, { run: 1 }),
    L(B('الإرسال باتصال آمن', 'Sending over a safe connection'),
      B('**SMTP** هو بروتوكول إرسال البريد، والوحدة `smtplib`:\n\n- المنفذ 465: `smtplib.SMTP_SSL(host, 465, context=...)`، مشفر من البداية.\n- المنفذ 587: `smtplib.SMTP(host, 587)`، ثم `starttls(context=...)` **قبل** `login`.\n\nو`ssl.create_default_context()` تتأكد أنك تتصل بالخادم الحقيقي.\n\n**كلمة المرور.** لا تكتبها في الكود، بل في متغير بيئة أو `.env` خارج Git كما في الأسبوع السابع. وكلمة حسابك العادية لا تعمل غالباً. مع Gmail تحتاج إلى **كلمة مرور للتطبيق**، ولا تُنشأ إلا بعد تفعيل التحقق بخطوتين. وGoogle نفسها تقول إنها غير مستحسنة عندما يوجد بديل. وفي الشركات اسأل مسؤول البريد: كثير منها يمنع هذه الطريقة ويعطيك خدمة إرسال لها مفتاح API.\n\nوالمثال لا يرسل شيئاً ما لم تكتب `--send`. شغّله على جهازك كما هو.',
        '**SMTP** is the protocol for sending mail, and the module is `smtplib`:\n\n- Port 465: `smtplib.SMTP_SSL(host, 465, context=...)`, encrypted from the start.\n- Port 587: `smtplib.SMTP(host, 587)`, then `starttls(context=...)` **before** `login`.\n\n`ssl.create_default_context()` makes sure that you are talking to the real server.\n\n**The password.** Never write it in the code; it goes in an environment variable or in a `.env` outside Git, as in week 7. The ordinary password of your account mostly does not work. With Gmail you need an **app password**, which can be made only after two-step verification is on. Google itself says that these are not recommended where there is another way. In a company, ask whoever runs the mail: many forbid this way and give you a sending service with an API key.\n\nThe example sends nothing unless you type `--send`. Run it on your computer as it is.'),
      `import os
import smtplib
import ssl
import sys
from email.message import EmailMessage

def connect():
    """An open, encrypted connection; the settings come from the environment."""
    try:
        host, user, password = (os.environ[k] for k in ("SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD"))
    except KeyError as e:
        raise SystemExit(f"set {e.args[0]} in the environment or in .env") from None
    server = smtplib.SMTP_SSL(host, 465, timeout=30, context=ssl.create_default_context())
    try:
        server.login(user, password)
    except smtplib.SMTPAuthenticationError:
        server.close()
        raise SystemExit("the server refused the login: is it an app password?") from None
    return server

def deliver(messages, send=False):
    if not send:
        for m in messages:
            print("DRY RUN:", m["To"], "|", m["Subject"])
        return
    with connect() as server:                     # one connection for all of them
        for m in messages:
            server.send_message(m)
            print("sent:", m["To"])

msg = EmailMessage()
msg["Subject"], msg["From"], msg["To"] = "Test from Python", "me@example.com", "me@example.com"
msg.set_content("It works.")
deliver([msg], send="--send" in sys.argv)

# prints
# DRY RUN: me@example.com | Test from Python`),
    L(B('مئتا رسالة: ولا واحدة مرتين', 'Two hundred messages, and none twice'),
      B('انقطع الاتصال بعد الرسالة 120. إذا شغّلت البرنامج من جديد، فهل يستلم 120 عميلاً رسالة ثانية؟\n\n**سجل الإرسال** يمنع ذلك: بعد كل رسالة ناجحة اكتب مفتاحها في `sent.json` فوراً، وفي أول البرنامج تجاوز ما في السجل.\n\nوقواعد أخرى للإرسال الكثير:\n\n- **رسالة لكل عميل.** لو وضعت كل العناوين في `To` لكشفت بريد كل عميل للآخرين.\n- **خطأ مؤقت أم دائم؟** `SMTPRecipientsRefused` لعنوان مرفوض: سجله وأكمل. و`SMTPServerDisconnected`: توقف، والتشغيل التالي يكمل من مكانه.\n- **حد يومي.** حساب Gmail الشخصي يتوقف عند نحو 500 رسالة في اليوم. وللأعداد الكبيرة استعمل خدمة مخصصة.\n- **النطاق.** الرسائل من عنوان شركتك تحتاج إلى إعدادات SPF وDKIM وDMARC عند مسؤول النطاق، وإلا وصلت إلى الرسائل المزعجة.\n- **رسالة ينتظرها العميل**، مثل فاتورته. أما الإعلانات فلها قواعد موافقة وإلغاء اشتراك.\n\nوالخادم هنا كائن وهمي نصنعه، وهكذا تختبر البرنامج كله دون إنترنت.',
        'The connection broke after message 120. If you run the program again, do 120 customers get a second message?\n\nA **sent log** stops that: after each message that succeeds, write its key to `sent.json` at once, and at the start of the program skip what is in the log.\n\nMore rules for sending many:\n\n- **One message for each customer.** If you put every address in `To`, you show the email of each customer to the others.\n- **A passing error or a lasting one?** `SMTPRecipientsRefused` is for a refused address: note it and go on. With `SMTPServerDisconnected`, stop; the next run continues from its place.\n- **A daily limit.** A personal Gmail account stops at about 500 messages a day. For big numbers use a service made for it.\n- **The domain.** Messages from the address of your company need the settings SPF, DKIM and DMARC from whoever runs the domain, or they land in spam.\n- **A message that the customer expects**, such as their invoice. Advertising has rules of consent and unsubscribing.\n\nThe server here is a fake object that we make; this is how you test the whole program with no internet.'),
      `import json
import os
import smtplib
from email.message import EmailMessage
from pathlib import Path

LOG = Path("sent.json")
LOG.unlink(missing_ok=True)                        # start clean for this example

class FakeServer:
    """Behaves like smtplib.SMTP for a test: refuses one address and breaks after some messages."""
    def __init__(self, breaks_after):
        self.box, self.left = [], breaks_after
    def send_message(self, msg):
        if "wrong" in msg["To"]:
            raise smtplib.SMTPRecipientsRefused({msg["To"]: (550, b"no such user")})
        if self.left == 0:
            raise smtplib.SMTPServerDisconnected("connection lost")
        self.left -= 1
        self.box.append(msg["To"])

def send_all(messages, server):
    """messages: {key: EmailMessage}. Safe to run again."""
    log = json.loads(LOG.read_text(encoding="utf-8")) if LOG.exists() else {}
    for key, msg in messages.items():
        if key in log:
            continue
        try:
            server.send_message(msg)
        except smtplib.SMTPRecipientsRefused:
            log[key] = "refused"
        except smtplib.SMTPServerDisconnected:
            return f"stopped at {key}: run again"
        else:
            log[key] = "sent"
        tmp = LOG.with_suffix(".tmp")
        tmp.write_text(json.dumps(log), encoding="utf-8")      # after each one, not at the end
        os.replace(tmp, LOG)
    return "finished"

messages = {}
for number, to in [("INV-1", "sara"), ("INV-2", "wrong"), ("INV-3", "omar"), ("INV-4", "huda")]:
    m = messages[number] = EmailMessage()
    m["Subject"], m["From"], m["To"] = f"Invoice {number}", "billing@example.com", f"{to}@example.com"
    m.set_content("Your invoice.")

first, second = FakeServer(breaks_after=2), FakeServer(breaks_after=99)
print(send_all(messages, first), first.box)
print(send_all(messages, second), second.box)
print(LOG.read_text(encoding="utf-8"))`, null, { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول، واطبع `msg.as_string()`.', 'Run the first example and print `msg.as_string()`.', 'هذا ما يسافر في الشبكة: عناوين، ثم أجزاء بينها حدود، والمرفق بـ base64.', 'This is what travels over the network: headers, then parts with borders between them, and the attachment in base64.'),
    P('اكتب رسالة بـ `.eml` على جهازك وافتحها بالنقر المزدوج.', 'Write a message as an `.eml` on your computer and open it with a double click.', 'تظهر في برنامج البريد كما ستظهر للعميل، ولم يُرسل شيء.', 'It shows in your mail program as it will to the customer, and nothing was sent.'),
    P('شغّل مثال الإرسال دون `--send`، ثم مع `--send` ودون أي إعدادات.', 'Run the sending example without `--send`, then with `--send` and no settings.', '`DRY RUN`، ثم `set SMTP_HOST in the environment or in .env`.', '`DRY RUN`, then `set SMTP_HOST in the environment or in .env`.'),
    P('إذا كان عندك حساب بريد للتجارب، فأرسل رسالة واحدة إلى نفسك.', 'If you have a mail account for trials, send one message to yourself.', 'ابدأ بنفسك دائماً. والإعدادات في `.env`، و`.env` في `.gitignore`.', 'Always start with yourself. The settings go in `.env`, and `.env` in `.gitignore`.'),
    P('في المثال الأخير، انقل كتابة السجل إلى ما بعد الحلقة.', 'In the last example, move the writing of the log to after the loop.', 'التشغيل الثاني يرسل `INV-1` مرة أخرى. أعدها إلى مكانها.', 'The second run sends `INV-1` again. Put it back in its place.'),
    P('اكتب فحصاً يقارن بريد المستلم بصاحب الفاتورة في ملف العملاء.', 'Write a check that compares the address of the receiver with the owner of the invoice in the customers file.', 'هذا أهم فحص في مشروع الغد.', 'This is the most important check of the project on day 6.')
  ],
  drills: [
    D(B('اكتب `build(to, number, total, pdf)`: رسالة `EmailMessage` من `billing@example.com`، موضوعها `Invoice INV-7`، ونصها فيه المبلغ، ومرفقها `INV-7.pdf` من نوع `application/pdf`.', 'Write `build(to, number, total, pdf)`: an `EmailMessage` from `billing@example.com` with the subject `Invoice INV-7`, a text that has the total, and an attachment `INV-7.pdf` of the type `application/pdf`.'),
      'from email.message import EmailMessage\n\ndef build(to, number, total, pdf):\n    msg = EmailMessage()\n    msg["To"] = to\n    return msg\n', { test: 'm = build("sara@example.com", "INV-7", "1,150.00", b"%PDF-x")\nassert m["To"] == "sara@example.com" and m["From"] == "billing@example.com" and m["Subject"] == "Invoice INV-7", str(m.items())\nassert "1,150.00" in m.get_body(("plain",)).get_content()\n[a] = m.iter_attachments()\nassert (a.get_filename(), a.get_content_type(), a.get_content()) == ("INV-7.pdf", "application/pdf", b"%PDF-x")' },
      [B('`set_content` قبل `add_attachment`.', '`set_content` comes before `add_attachment`.'), B('`msg.add_attachment(pdf, maintype="application", subtype="pdf", filename=f"{number}.pdf")`', '`msg.add_attachment(pdf, maintype="application", subtype="pdf", filename=f"{number}.pdf")`')],
      'from email.message import EmailMessage\n\ndef build(to, number, total, pdf):\n    msg = EmailMessage()\n    msg["From"] = "billing@example.com"\n    msg["To"] = to\n    msg["Subject"] = f"Invoice {number}"\n    msg.set_content(f"The total is {total} SAR.")\n    msg.add_attachment(pdf, maintype="application", subtype="pdf", filename=f"{number}.pdf")\n    return msg\n'),
    D(B('اكتب `html_table(rows)`: من قائمة `(الاسم، المبلغ)` نص HTML: `<table>` وفي كل صف `<tr><td>الاسم</td><td>المبلغ</td></tr>`. الأسماء من الناس، فاستعمل `escape`.', 'Write `html_table(rows)`: from a list of `(name, amount)` an HTML text: a `<table>` with a `<tr><td>name</td><td>amount</td></tr>` for each row. The names come from people, so use `escape`.'),
      'def html_table(rows):\n    return "".join(f"<tr><td>{n}</td><td>{a}</td></tr>" for n, a in rows)\n', { test: 'got = html_table([("Pen & Co", 5), ("<script>", "7.50")])\nassert got == "<table><tr><td>Pen &amp; Co</td><td>5</td></tr><tr><td>&lt;script&gt;</td><td>7.50</td></tr></table>", got\nassert html_table([]) == "<table></table>"' },
      [B('`from html import escape`', '`from html import escape`'), B('`escape(str(a))`، لأن المبلغ قد يكون عدداً.', '`escape(str(a))`, as the amount may be a number.')],
      'from html import escape\n\ndef html_table(rows):\n    body = "".join(f"<tr><td>{escape(str(n))}</td><td>{escape(str(a))}</td></tr>" for n, a in rows)\n    return f"<table>{body}</table>"\n'),
    D(B('اكتب `send_all(items, send, log)`: `items` قاموس `{مفتاح: رسالة}`، و`send` دالة، و`log` مجموعة المرسل من قبل. تجاوز ما في السجل، وأضف المفتاح **بعد** كل نجاح. وإذا رفعت `send` الخطأ `ConnectionError` فتوقف. أعد عدد ما أُرسل الآن.', 'Write `send_all(items, send, log)`: `items` is a dictionary `{key: message}`, `send` is a function, and `log` is the set of what was sent before. Skip what is in the log, and add the key **after** each success. If `send` raises `ConnectionError`, stop. Return how many were sent now.'),
      'def send_all(items, send, log):\n    for key, msg in items.items():\n        log.add(key)\n        send(msg)\n    return len(items)\n', { test: 'box, log = [], {"a"}\ndef flaky(m):\n    if m == "C":\n        raise ConnectionError\n    box.append(m)\nitems = {"a": "A", "b": "B", "c": "C", "d": "D"}\nassert send_all(items, flaky, log) == 1 and box == ["B"] and log == {"a", "b"}, f"{box} {log}"\nassert send_all(items, box.append, log) == 2 and box == ["B", "C", "D"], str(box)\nassert send_all(items, box.append, log) == 0' },
      [B('الإضافة إلى السجل بعد `send`، لا قبلها.', 'Add to the log after `send`, not before it.'), B('`try: send(msg)` ثم `except ConnectionError: break`.', '`try: send(msg)`, then `except ConnectionError: break`.')],
      'def send_all(items, send, log):\n    count = 0\n    for key, msg in items.items():\n        if key in log:\n            continue\n        try:\n            send(msg)\n        except ConnectionError:\n            break\n        log.add(key)\n        count += 1\n    return count\n'),
    D(B('اكتب `check(msg, owners)`: `owners` قاموس `{رقم الفاتورة: البريد}`، والموضوع `Invoice INV-7`. أعد قائمة المشاكل: `"receiver"` إذا كان المستلم ليس صاحب الفاتورة، و`"attachment"` إذا لم يوجد مرفق واحد اسمه الرقم مع `.pdf`، و`"blank"` إذا بقيت `{{` في النص.', 'Write `check(msg, owners)`: `owners` is `{invoice number: email}`, and the subject is `Invoice INV-7`. Return a list of problems: `"receiver"` if the receiver is not the owner of the invoice, `"attachment"` if there is not exactly one attachment, named by the number with `.pdf`, and `"blank"` if a `{{` is left in the text.'),
      'def check(msg, owners):\n    return []\n', { test: 'from email.message import EmailMessage as _E\ndef mk(to, number, text, *files):\n    m = _E(); m["To"] = to; m["Subject"] = "Invoice " + number; m.set_content(text)\n    for f in files:\n        m.add_attachment(b"x", maintype="application", subtype="pdf", filename=f)\n    return m\nowners = {"INV-7": "sara@example.com", "INV-8": "omar@example.com"}\nassert check(mk("Sara@Example.com", "INV-7", "hi", "INV-7.pdf"), owners) == []\nassert check(mk("omar@example.com", "INV-7", "hi {{name}}", "INV-8.pdf"), owners) == ["receiver", "attachment", "blank"]\nassert check(mk("omar@example.com", "INV-8", "hi"), owners) == ["attachment"]\nassert check(mk("omar@example.com", "INV-9", "hi", "INV-9.pdf"), owners) == ["receiver"]' },
      [B('حالة الحروف لا تهم في البريد عملياً: قارن بـ `casefold()`.', 'In practice the case of an email does not matter: compare with `casefold()`.'), B('`[a.get_filename() for a in msg.iter_attachments()] != [number + ".pdf"]`', '`[a.get_filename() for a in msg.iter_attachments()] != [number + ".pdf"]`')],
      'def check(msg, owners):\n    number = msg["Subject"].split()[-1]\n    found = []\n    if str(msg["To"]).casefold() != owners.get(number, "").casefold():\n        found.append("receiver")\n    if [a.get_filename() for a in msg.iter_attachments()] != [number + ".pdf"]:\n        found.append("attachment")\n    if "{{" in msg.get_body(("plain",)).get_content():\n        found.append("blank")\n    return found\n'),
    D(B('اكتب `batches(keys, per_day)`: لإرسال كثير بحد يومي. أعد قائمة قوائم، كل واحدة ليوم، دون تكرار المفاتيح وبترتيبها.', 'Write `batches(keys, per_day)`: for sending many with a daily limit. Return a list of lists, one for each day, with no repeated keys and in their order.'),
      'def batches(keys, per_day):\n    return [keys]\n', { test: 'assert batches(["a", "b", "a", "c", "d", "e"], 2) == [["a", "b"], ["c", "d"], ["e"]]\nassert batches([], 2) == []\ntry:\n    batches(["a"], 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("a limit of 0 passed")' },
      [B('`list(dict.fromkeys(keys))` تحذف المكرر وتبقي الترتيب.', '`list(dict.fromkeys(keys))` removes repeats and keeps the order.'), B('ارفع `ValueError` إذا كان الحد أقل من 1، ثم قطّع القائمة بـ `range` خطوته `per_day`.', 'Raise a `ValueError` if the limit is below 1, then cut the list with a `range` whose step is `per_day`.')],
      'def batches(keys, per_day):\n    if per_day < 1:\n        raise ValueError("the limit must be 1 or more")\n    keys = list(dict.fromkeys(keys))\n    return [keys[i:i + per_day] for i in range(0, len(keys), per_day)]\n')
  ],
  code: [
    C(B('وحدة بريد تنسخها: قالب ومرفقات ومعاينة', 'A mail module to copy: template, attachments and preview'),
      `import mimetypes
from email.message import EmailMessage
from html import escape
from pathlib import Path
from string import Template

PLAIN = Template("Dear $name,\\n\\nInvoice $number of $total SAR is attached.\\n\\nAl Noor Shop\\n")
HTML = Template("<p>Dear $name,</p><p>Invoice <b>$number</b> of <b>$total SAR</b> is attached.</p><p>Al Noor Shop</p>")

def make(sender, to, subject, values, files=()):
    msg = EmailMessage()
    msg["From"], msg["To"], msg["Subject"] = sender, to, subject
    msg.set_content(PLAIN.substitute(values))                                      # KeyError if a value is missing
    msg.add_alternative(HTML.substitute({k: escape(str(v)) for k, v in values.items()}), subtype="html")
    for path in map(Path, files):
        main, sub = (mimetypes.guess_type(path.name)[0] or "application/octet-stream").split("/")
        msg.add_attachment(path.read_bytes(), maintype=main, subtype=sub, filename=path.name)
    return msg

def preview(msg, folder="outbox"):
    path = Path(folder) / (msg["Subject"].split()[-1] + ".eml")
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(bytes(msg))
    return path

Path("INV-20.pdf").write_bytes(b"%PDF-1.4")
msg = make("billing@example.com", "sara@example.com", "Invoice INV-20",
           {"name": "Sara & Co", "number": "INV-20", "total": "1,150.00"}, ["INV-20.pdf"])
print(preview(msg).as_posix())
print(msg.get_body(("html",)).get_content().strip())
print([a.get_content_type() for a in msg.iter_attachments()])`),
    C(B('قراءة رسائل محفوظة وأخذ مرفقاتها', 'Read saved messages and take their attachments'),
      `import re
from email import message_from_bytes, policy
from email.message import EmailMessage
from pathlib import Path

inbox, files = Path("received"), Path("attachments")
inbox.mkdir(exist_ok=True)
files.mkdir(exist_ok=True)
trial = EmailMessage()                                              # stands for a message saved from Outlook
trial["From"], trial["Subject"] = "Supplier <sales@example.org>", "Price list"
trial.set_content("Attached.")
trial.add_attachment(b"id,price\\n1,5\\n", maintype="text", subtype="csv", filename="../../prices.csv")
trial.add_attachment(b"MZ", maintype="application", subtype="octet-stream", filename="open_me.exe")
(inbox / "1.eml").write_bytes(bytes(trial))

ALLOWED = {".pdf", ".csv", ".xlsx"}
for path in sorted(inbox.glob("*.eml")):
    msg = message_from_bytes(path.read_bytes(), policy=policy.default)
    print(msg["From"].addresses[0].addr_spec, "|", msg["Subject"])
    for a in msg.iter_attachments():
        name = re.sub(r"[^\\w.-]", "_", Path(a.get_filename() or "file").name)     # only the name: no "../"
        if Path(name).suffix.lower() not in ALLOWED:
            print("   skipped:", name)
            continue
        (files / name).write_bytes(a.get_payload(decode=True))
        print("   saved:", name)`)
  ],
  words: [
    W('EmailMessage', 'كائن الرسالة: عناوين ونص ومرفقات', 'the object of a message: headers, text and attachments', 'msg["Subject"] = "Invoice"'),
    W('MIME type', 'اسم نوع المحتوى', 'the name of a kind of content', 'application/pdf'),
    W('attachment', 'ملف مرفق مع الرسالة', 'a file that goes with the message', 'msg.add_attachment(data, ...)'),
    W('SMTP', 'بروتوكول إرسال البريد', 'the protocol for sending mail', 'smtplib.SMTP_SSL(host, 465)'),
    W('app password', 'كلمة مرور لبرنامج واحد، تلغيها وحدها', 'a password for one program, which you can cancel by itself', 'SMTP_PASSWORD=...'),
    W('header injection', 'سطر جديد في قيمة يضيف عنواناً لم تقصده', 'a new line in a value that adds a header you did not mean', 'Sara\\nBcc: ...'),
    W('eml file', 'رسالة كاملة محفوظة في ملف', 'a whole message saved in a file', 'outbox/INV-7.eml'),
    W('sent log', 'سجل ما أُرسل حتى لا يُرسل مرتين', 'a record of what was sent, so that it is not sent twice', 'sent.json')
  ],
  read: [
    R('email: Examples', 'https://docs.python.org/3/library/email.examples.html', 'أمثلة رسمية قصيرة: مرفقات وHTML وقراءة رسالة.', 'Short official examples: attachments, HTML, and reading a message.'),
    R('smtplib', 'https://docs.python.org/3/library/smtplib.html', 'اقرأ قائمة الأخطاء ومعنى كل واحد.', 'Read the list of errors and what each one means.')
  ],
  challenge: B('اكتب `remind.py`: يقرأ الفواتير المتأخرة من Excel، ويصنع رسالة تذكير لكل عميل فيها جدول بفواتيره كلها، لا رسالة لكل فاتورة. ويكتبها في `outbox`، ومعها ملخص، وسجل يمنع التذكير مرتين في أسبوع.',
    'Write `remind.py`: it reads the overdue invoices from Excel and makes one reminder for each customer with a table of all their invoices, not a message for each invoice. It writes them to `outbox` with a summary, and a log that stops two reminders in one week.'),
  quiz: [
    Q(B('لماذا تضيف نصاً عادياً مع نسخة HTML؟', 'Why do you add a plain text together with the HTML version?'), [B('لمن لا يعرض برنامجه HTML', 'For programs that do not show HTML'), B('لأن HTML لا يقبل العربية', 'Because HTML does not take Arabic'), B('ليصبح حجم الرسالة أصغر', 'To make the message smaller'), B('لأن المرفقات تحتاج إليه', 'Because attachments need it')], B('وهو مفيد لقارئات الشاشة أيضاً، وغيابه يرفع احتمال التصنيف بريداً مزعجاً.', 'It serves screen readers too, and lacking it makes the message look more like spam.')),
    T(B('أي دالة من الوحدة `html` تجعل اسم عميل آمناً داخل HTML؟', 'Which function of the module `html` makes a customer name safe inside HTML?'), ['escape', 'html.escape', 'escape()'], B('تحول `<` إلى `&lt;` و`&` إلى `&amp;`، فتظهر حروفاً لا وسوماً.', 'It turns `<` into `&lt;` and `&` into `&amp;`, so they show as characters and not tags.')),
    Q(B('عميل كتب اسمه `Sara\\nBcc: x@y.com`. ماذا يمنع `EmailMessage`؟', 'A customer typed the name `Sara\\nBcc: x@y.com`. What does `EmailMessage` stop?'), [B('إضافة مستلم خفي', 'A hidden receiver being added'), B('كتابة اسم بالإنجليزية', 'A name written in English'), B('إرسال الرسالة مرتين', 'The message being sent twice'), B('وصول الرسالة متأخرة', 'The message arriving late')], B('ترفع `ValueError` لأي سطر جديد في عنوان. بناء الرسالة نصاً لا يحميك.', 'It raises a `ValueError` for any new line in a header. Building the message as text does not protect you.')),
    Q(B('ما أول شيء يفعله برنامج إرسال جديد عند تشغيله دون خيارات؟', 'What is the first thing a new sending program does when run with no options?'), [B('يكتب ملفات `.eml` ولا يرسل', 'Writes `.eml` files and does not send'), B('يرسل إلى أول عميل في القائمة فقط', 'Sends only to the first customer'), B('يرسل إلى الجميع مع نسخة لك', 'Sends to all, with a copy to you'), B('يسأل عن كلمة المرور', 'Asks for the password')], B('الإرسال لا يُسحب، فاجعله يحتاج إلى خيار صريح مثل `--send`.', 'Sending cannot be undone, so make it need a clear option such as `--send`.')),
    Q(B('على المنفذ 587، ما الذي يجب أن يسبق `login`؟', 'On port 587, what must come before `login`?'), ['starttls()', 'quit()', 'send_message()', 'close()'], B('الاتصال يبدأ غير مشفر، ودونها تسافر كلمة المرور مكشوفة أو يرفضها الخادم.', 'The connection starts without encryption; with no `starttls` the password travels open, or the server refuses it.')),
    Q(B('أين تضع كلمة مرور SMTP؟', 'Where do you put the SMTP password?'), [B('في `.env` خارج Git', 'In a `.env` outside Git'), B('في أول ملف الكود', 'At the top of the code file'), B('في اسم المتغير نفسه', 'In the name of the variable'), B('في ملف `README.md`', 'In the file `README.md`')], B('كل من يرى المستودع يرى ما فيه، والتاريخ في Git لا ينسى.', 'Whoever sees the repository sees what is in it, and the history of Git does not forget.')),
    Q(B('انقطع الإرسال بعد 120 من 200. ما الذي يجعل التشغيل الثاني آمناً؟', 'Sending broke off after 120 of 200. What makes the second run safe?'), [B('سجل يُكتب بعد كل رسالة', 'A log written after each message'), B('سجل يُكتب في آخر البرنامج', 'A log written when the program ends'), B('ترتيب العملاء أبجدياً', 'Sorting the customers by name'), B('انتظار ثانية بين كل رسالتين', 'Waiting a second between messages')], B('السجل الذي يُكتب في النهاية لا يُكتب أبداً إذا انقطع البرنامج.', 'A log that is written at the end is never written if the program breaks off.')),
    T(B('أي خطأ من `smtplib` يعني أن الخادم رفض المستلم؟', 'Which error of `smtplib` means that the server refused the receiver?'), ['SMTPRecipientsRefused', 'smtplib.SMTPRecipientsRefused'], B('سجل العنوان وأكمل الباقي، فالمشكلة في رسالة واحدة.', 'Note the address and go on with the rest; the problem is in one message.')),
    O(B('رتّب إرسال فواتير الشهر.', 'Put in order the sending of the invoices of a month.'), [B('ابنِ الرسائل واكتبها ملفات', 'Build the messages and write them to files'), B('افحص المستلم والمرفق في كل ملف', 'Check the receiver and attachment in each file'), B('أرسل واحدة إلى نفسك', 'Send one to yourself'), B('أرسل الباقي مع سجل', 'Send the rest with a log'), B('راجع العناوين المرفوضة', 'Review the refused addresses')], B('كل خطوة قبل الإرسال يمكن الرجوع عنها، والإرسال نفسه لا رجعة فيه.', 'Every step before sending can be undone, and sending itself cannot.'))
  ]
};
