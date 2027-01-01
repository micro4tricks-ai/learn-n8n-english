// Python week 44, day 3 — a file and a link from outside: count while you read, small outside and giant inside, what a file really is, small values that turn everything over, and a link that leads into your own network.
// Checked 2027-01-01 with Python 3.14.10 (expat 2.9.0) here and in the page; photos.py with Pillow 13.0.0 and fetch.py with httpx 0.29.0, ten tests and one real page. xml.html and tarfile.html read on docs.python.org.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ملف ورابط من الخارج', 'A file and a link from outside'),
  goal: B('تقبل ملفاً من غريب ولا يمتلئ خادمك، وتعرف ما هو حقاً، ولا تقلبك قيمة صغيرة مثل `NaN`، وتحضر رابطاً بلا أن يصل خادمك إلى داخل شبكتك.',
        'You take a file from a stranger and your server does not fill up, you know what it really is, no small value like `NaN` turns you over, and you get a link without letting your server walk into your own network.'),
  learn: [
    L(B('عُدّ وأنت تقرأ', 'Count while you read'),
      B('العميل يرسل صورة للإرجاع، والحد مليون بايت. كتب وكيل برمجي الفحص هكذا:\n\n```python\nif int(headers["content-length"]) > limit:\n    raise TooLarge\ndata = body.read()\n```\n\nالمثال يجرّبه بثلاثة مرسلين. الثالث **يقول** 100 بايت، و**يرسل** 32 مليوناً:\n\n```\ntrusting  says       100  sends 32,000,000  took 32,000,000\ncounting  says       100  sends 32,000,000  refused: stopped after 960,000 bytes\n```\n\nالرقم في العنوان كتبه المرسل. هو مفيد لترفض بسرعة من يقول الحقيقة، لكنه ليس حماية.\n\n**الطريقة:** اقرأ قطعة قطعة، وعُدّ، وتوقف **قبل** أن تضيف القطعة التي تتجاوز الحد. الذاكرة لا تزيد على الحد أبداً، مهما أرسل الآخر. عشرون طلباً كهذا في وقت واحد كانت توقف الخادم من الطريقة الأولى.\n\n**في FastAPI** ‏`UploadFile` تكتب الملف الكبير على القرص، لا في الذاكرة. لكنها لا توقفه: القرص يمتلئ. ضع الحد في مكانين:\n\n- عند الباب الخارجي، في الـ proxy: سطر `request_body` في Caddy، أو `client_max_body_size` في nginx. يرفض قبل أن يصل شيء إلى Python.\n- وفي الكود، لأن البرنامج قد يعمل يوماً بلا proxy.\n\n**والحد ليس للحجم فقط.** ضع رقماً لكل شيء يزيده غيرك: عدد الملفات، وعدد الأسطر في القائمة، وطول الاسم، ووقت الطلب. السؤال واحد: من يختار هذا الرقم؟ إذا كان الجواب «من أرسل»، فضع فوقه رقماً من عندك.',
        'A customer sends a photo for a return, and the limit is a million bytes. A coding agent wrote the check like this:\n\n```python\nif int(headers["content-length"]) > limit:\n    raise TooLarge\ndata = body.read()\n```\n\nThe example tries it with three senders. The third **says** 100 bytes, and **sends** 32 million:\n\n```\ntrusting  says       100  sends 32,000,000  took 32,000,000\ncounting  says       100  sends 32,000,000  refused: stopped after 960,000 bytes\n```\n\nThe number in the header was written by the sender. It helps you to refuse quickly those who tell the truth, but it protects nothing.\n\n**How to do it:** read piece by piece, count, and stop **before** you add the piece that goes over the limit. The memory never holds more than the limit, whatever the other side sends. Twenty such requests at once would have stopped the server with the first way.\n\n**In FastAPI** `UploadFile` writes a large file to the disk, and not into memory. But it does not stop it: the disk gets full. Put the limit at two places:\n\n- at the outer door, in the proxy: `request_body` in Caddy, or `client_max_body_size` in nginx. It refuses before anything reaches Python.\n- and in the code, as one day the program may run without a proxy.\n\n**And a limit is not only for the size.** Put a number on everything that others can make larger: how many files, how many lines in a list, how long a name, how long a request. The question is always: who chooses this number? If the answer is “the one who sent it”, put a number of yours above it.'),
      `class TooLarge(Exception):
    pass

def sender(promised, chunks):         # what a stranger says, and what a stranger sends
    return {"content-length": str(promised)}, (b"x" * 64_000 for _ in range(chunks))

in_memory = 0

def trusting(headers, body, limit):
    global in_memory
    if int(headers["content-length"]) > limit:
        raise TooLarge("they said so themselves")
    data = b"".join(body)             # all of it, and only then we look
    in_memory = max(in_memory, len(data))
    return len(data)

def counting(headers, body, limit):
    global in_memory
    got = bytearray()
    for chunk in body:
        if len(got) + len(chunk) > limit:
            raise TooLarge(f"stopped after {len(got):,} bytes")
        got += chunk
        in_memory = max(in_memory, len(got))
    return len(got)

LIMIT = 1_000_000
for name, way in (("trusting", trusting), ("counting", counting)):
    for promised, chunks in ((640_000, 10), (9_000_000, 140), (100, 500)):
        in_memory = 0
        try:
            result = f"took {way(*sender(promised, chunks), LIMIT):,}"
        except TooLarge as error:
            result = f"refused: {error}"
        print(f"{name}  says {promised:>9,}  sends {chunks * 64_000:>10,}  {result:34} in memory {in_memory:>10,}")`,
      B('كان الحد 10 ميجابايت لكل صورة، ولم يكن لعدد الصور حد. طلب واحد حمل 4,000 صورة صغيرة، كل واحدة ضمن الحد، وأكلت المعالجة المعالج ساعة.', 'The limit was 10 megabytes for each photo, and there was none for the number of photos. A single request brought 4,000 small ones, each within the limit, and working on them took the processor for an hour.'), { run: 1 }),
    L(B('صغير من الخارج، ضخم من الداخل', 'Small outside, and giant inside'),
      B('يرسل المورّد فواتيره في ملف zip. في المثال ثلاثة صناديق:\n\n```\ninvoices  came as      298 bytes   ok: 2 files, 17,600 bytes\none huge  came as   58,449 bytes   refused: more than 5,000,000 bytes, in jan.csv\nmany      came as  279,802 bytes   refused: 3000 files\n```\n\nالثاني وصل بـ 58 كيلوبايت فقط، وفي داخله 60 ميجابايت من الأصفار. لو كانت الأصفار 60 جيجابايت، لكان الملف ما زال أصغر من صورة واحدة عالية الجودة. هذه **قنبلة ضغط**. والحد عند الباب لا يراها، لأنه يعدّ ما وصل.\n\n**عُدّ ما يخرج، لا ما يدخل:**\n\n- `f.read(left + 1)`: تطلب بايتاً واحداً أكثر من المسموح، ولا تطلب أبداً الملف كله. إذا جاء ذلك البايت، فالملف كبير.\n- المجموع لكل الأرشيف، لا لكل ملف. وإلا فمئة ملف كل منها تحت الحد.\n- و`info.file_size` مكتوب في الأرشيف نفسه، بيد من صنعه. مفيد للرفض السريع، مثل الرقم في الدرس الأول.\n\n**وصورة أيضاً أرشيف.** جرّبت صورة PNG بيضاء من 20,000 × 20,000: حجمها 48 كيلوبايت، وفكّها يحتاج إلى أكثر من جيجابايت كامل من الذاكرة. ‏Pillow ترفضها من تلقاء نفسها، لكن ضع أنت حداً أصغر (القالب الأول).\n\n**والأسماء داخل الأرشيف من الخارج أيضاً.** ‏`../../app.py` داخل أرشيف هو درس الأمس من باب آخر:\n\n| الأداة | ماذا تفعل بـ `..` |\n|---|---|\n| `zipfile`, `extractall` | تحذف `..` و`/` من الاسم، وتفك داخل المجلد |\n| `tarfile`, `extractall` | ترفض ما يخرج. هذا هو العادي منذ Python 3.14. في الأقدم اكتب `filter="data"` |\n\nالأسلم لا هذا ولا ذاك: اقرأ المحتوى كما في المثال، واحفظه باسم من عندك.',
        'A supplier sends the invoices in a zip file. The example has three boxes:\n\n```\ninvoices  came as      298 bytes   ok: 2 files, 17,600 bytes\none huge  came as   58,449 bytes   refused: more than 5,000,000 bytes, in jan.csv\nmany      came as  279,802 bytes   refused: 3000 files\n```\n\nThe second arrived with only 58 kilobytes, and has 60 megabytes of zeros in it. A box with ten times as much would still be smaller than a single good photo. This is a **zip bomb**. And the limit at the door does not see it, as that counts what has arrived.\n\n**Count what comes out, and not what goes in:**\n\n- `f.read(left + 1)`: you ask for a single byte more than allowed, and never for the whole file. If that byte comes, the file is too large.\n- the sum is for the whole archive, and not for each file. If not, there are a hundred files that are all below the limit.\n- and `info.file_size` stands in the archive itself, written by whoever made it. It helps to refuse quickly, like the number in lesson one.\n\n**And a picture is an archive as well.** I tried a white PNG of 20,000 × 20,000: it has 48 kilobytes, and unpacked as a colour picture it takes more than a gigabyte of memory. Pillow refuses it by itself, but set a smaller limit of your own (the first template).\n\n**And the names in an archive come from outside too.** `../../app.py` inside an archive is the lesson of yesterday, through another door:\n\n| The tool | What it does with `..` |\n|---|---|\n| `zipfile`, `extractall` | takes `..` and `/` out of the name, and unpacks inside of the folder |\n| `tarfile`, `extractall` | refuses what leaves. This is the usual since Python 3.14. In older ones write `filter="data"` |\n\nAnd safer than both: read what is in it, as in the example, and store it under a name of yours.'),
      `import io, zipfile

def pack(files):
    box = io.BytesIO()
    with zipfile.ZipFile(box, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files.items():
            z.writestr(name, data)
    return box.getvalue()

class Refused(Exception):
    pass

def unpack(data, most_files=50, most_bytes=5_000_000):
    out, total = {}, 0
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        if len(z.infolist()) > most_files:
            raise Refused(f"{len(z.infolist())} files")
        for info in z.infolist():
            if info.is_dir():
                continue
            with z.open(info) as f:
                got = f.read(most_bytes - total + 1)     # one more than allowed, and never all of it
            total += len(got)
            if total > most_bytes:
                raise Refused(f"more than {most_bytes:,} bytes, in {info.filename}")
            out[info.filename] = got
    return out

BOXES = {
    "invoices": pack({"jan.csv": b"1041;75.00\\n" * 900, "feb.csv": b"1077;30.00\\n" * 700}),
    "one huge": pack({"jan.csv": b"0" * 60_000_000}),
    "many": pack({f"{n}.txt": b"" for n in range(3000)}),
}
for name, data in BOXES.items():
    try:
        files = unpack(data)
        result = f"ok: {len(files)} files, {sum(map(len, files.values())):,} bytes"
    except Refused as error:
        result = f"refused: {error}"
    print(f"{name:9} came as {len(data):>8,} bytes   {result}")`,
      B('فُحص كل ملف وحده، والحد 5 ميجابايت. جاء أرشيف فيه أرشيف فيه أرشيف، والخدمة «ذكية» تفك كل zip تجده. لا تفك ما بداخل الداخل: مرة واحدة، والباقي يُرفض.', 'Each file was checked by itself, with a limit of 5 megabytes. Then came an archive in an archive in an archive, and the service was “clever” and unpacked each zip that it found. Do not unpack what is inside the inside: once, and the rest is refused.'), { run: 1 }),
    L(B('ما هذا الملف حقاً؟', 'What is this file really?'),
      B('ثلاثة يجيبون عن هذا السؤال، واثنان منهم يكرران ما قاله المرسل:\n\n| من تسأل | من كتب الجواب؟ |\n|---|---|\n| الامتداد، `.jpg` | المرسل |\n| `Content-Type` من المتصفح | المرسل |\n| أول بايتات الملف | الملف نفسه |\n\nفي المثال `photo.jpg` تمر من الفحصين الأولين، وفي داخلها صفحة HTML. إذا حفظتها كما هي وعرضها خادمك، فقد يفتحها المتصفح صفحة **من موقعك أنت**، ومعها ما يعرفه عن زوارك.\n\n**وأول البايتات لا تكفي وحدها أيضاً.** ملف قد يبدأ كصورة ويكمل كشيء آخر. لذلك الخطوة الحقيقية مع الصور: **ارسمها من جديد**. افتحها بـ Pillow، وانقل النقاط إلى صورة فارغة، واحفظ تلك. ما يخرج صورة لأنك أنت صنعتها، ولا يبقى مما كان فيها شيء.\n\nوتربح شيئاً آخر لم يطلبه أحد: صورة الهاتف فيها **مكان** التقاطها، بدقة أمتار، ونوع الجهاز والوقت. عميل يصوّر كوباً مكسوراً في مطبخه لا يريد أن ينشر عنوان بيته. الرسم من جديد يمحو هذا كله. جرّبته: اسم الكاميرا كان في الملف الأول، وليس في الثاني.\n\n**و`.svg` ليست صورة هنا.** هي نص يمكن أن يحمل برنامجاً. لا تقبلها من الخارج.\n\n**وما لا تستطيع رسمه من جديد**، مثل PDF من عميل:\n\n- احفظه خارج مجلد الموقع، باسم من عندك.\n- أعطه للمتصفح تنزيلاً: `Content-Disposition: attachment`، ومعه `X-Content-Type-Options: nosniff`، كي لا يخمّن المتصفح نوعاً آخر.\n- والأفضل من نطاق آخر، لا علاقة له بملفات تعريف الدخول (cookies) عندك.',
        'Three can answer this question, and two of them only repeat what the sender has said:\n\n| Whom you ask | Who wrote the answer? |\n|---|---|\n| the ending, `.jpg` | the sender |\n| the `Content-Type` from the browser | the sender |\n| the first bytes of the file | the file itself |\n\nIn the example `photo.jpg` passes the first two checks, and there is an HTML page inside. If you store it as it is and your server shows it, a browser may open it as a page **of your own site**, with all that it knows about your visitors.\n\n**And the first bytes are not enough by themselves either.** A file can begin as a picture and go on as something else. So with photos the real step is: **draw it anew**. Open it with Pillow, move the points into an empty picture, and store that one. What comes out is a picture because you made it, and nothing is left of what else was in there.\n\nAnd you win something that nobody asked for: the photo of a phone holds the **place** where it was taken, within a few metres, and the kind of phone and the time. A customer who takes a picture of a broken cup in the kitchen does not want to publish the address. Drawing it anew wipes all of this out. I tried it: the name of the camera was in the first file, and is not in the second.\n\n**And an `.svg` is no picture here.** It is a text that can carry a program. Do not take it from outside.\n\n**And what you cannot draw anew**, like a PDF by a customer:\n\n- store it outside of the folder of the website, under a name of yours.\n- give it to the browser as a download: `Content-Disposition: attachment`, and with it `X-Content-Type-Options: nosniff`, so that the browser does not guess another kind.\n- and best from another domain, which has nothing to do with your cookies.'),
      `KINDS = [  # how a file of this kind begins
    (b"\\xff\\xd8\\xff", "jpg"), (b"\\x89PNG\\r\\n\\x1a\\n", "png"), (b"%PDF-", "pdf"), (b"PK\\x03\\x04", "zip or office"),
]
WANTED = {"jpg", "png"}

def kind(data):
    for start, name in KINDS:
        if data.startswith(start):
            return name
    return "unknown"

FILES = {  # the name, what the browser said, and how it really begins
    "return-7.jpg": ("image/jpeg", b"\\xff\\xd8\\xff\\xe0" + b"..."),
    "return-8.JPG": ("image/png", b"\\x89PNG\\r\\n\\x1a\\n" + b"..."),
    "photo.jpg": ("image/jpeg", b"<html><script>hello()</script>"),
    "picture.svg": ("image/svg+xml", b"<svg><script>hello()</script></svg>"),
    "prices.jpg": ("image/jpeg", b"PK\\x03\\x04" + b"..."),
}
print(f"{'name':14} {'by the name':12} {'by the browser':15} {'by the bytes':14} we do")
for name, (said, data) in FILES.items():
    real = kind(data)
    by_name = "yes" if name.lower().endswith((".jpg", ".png")) else "no"
    by_browser = "yes" if said in ("image/jpeg", "image/png") else "no"
    print(f"{name:14} {by_name:12} {by_browser:15} {real:14} {'keep as .' + real if real in WANTED else 'refuse'}")`,
      B('عرض المتجر صور الإرجاع في لوحة الموظفين كما أرسلها العملاء. إحداها كانت HTML، وعملت داخل اللوحة بحساب سارة. من يستطيع أن يكتب ملفاً يراه موظف، يستطيع أن يجلس مكانه.', 'The shop showed the photos of returns on the page of the staff, just as the customers had sent them. One of them was HTML, and ran on that page with the account of Sara. Whoever can write a file that the staff will open can sit in their chair.'), { run: 1 }),
    L(B('قيمة صغيرة تقلب كل شيء', 'A small value that turns everything over'),
      B('الموظف يردّ حتى 1,000 ريال بلا سؤال هدى. والمبلغ يصل في JSON. الفحص: إذا كان أكبر من الحد أو أصغر من الصفر، فارفض. ثم وصل `NaN`:\n\n```\namount     careless  careful\n5000       refused   refused\n-5         refused   refused\nNaN        allowed   refused\n```\n\n‏`NaN` تعني «ليس رقماً»، وهي **رقم** عند Python، و`json.loads` تقبلها. وكل مقارنة معها `False`: ليست أكبر من 1,000، وليست أصغر من صفر. فمرّت. ثم دخلت مجموع اليوم، فصار المجموع كله `nan`.\n\n**اكتب متى تقبل، لا متى ترفض:** ‏`if 0 < amount <= LIMIT`. ما لا تفهمه يقع خارجها وحده. هذه القاعدة نفسها من اليوم الأول: الشك يعني لا. ‏Pydantic بـ `Field(gt=0, le=1000)` ترفضها أيضاً. لكن حقلاً من نوع `float` **بلا حدود** يقبلها، فأعط كل رقم حدّين.\n\n**وأخوات لها، كلها صغيرة عند الوصول:**\n\n| ما يصل | ما يحدث |\n|---|---|\n| XML من 581 حرفاً | يريد أن يصير عشرة مليارات حرف |\n| `[` مئتي ألف مرة | `RecursionError`، وهي **ليست** `ValueError` |\n| رقم من 5,000 خانة | ترفضه Python وحدها بـ `ValueError` |\n| 22 حرفاً ونمط سيئ | ثلث ثانية، وأربعة أضعاف مع كل حرفين |\n\n**حيلة XML قديمة** واسمها «مليار ضحكة»: كل كلمة تعني عشراً من التي قبلها. ‏Python الحديثة ترفضها، لأن مكتبة expat فيها تعدّ. التوثيق يقول: من 2.7.2 فصاعداً. اطبع `pyexpat.EXPAT_VERSION`. فإذا قرأت نصيحة تقول «استعمل defusedxml دائماً»، فاعرف أن أكبر سبب لها أُصلح.\n\n**والنمط السيئ** تعرفه من الأسبوع العاشر: تكرار داخل تكرار. الجديد علاج بحرف واحد، منذ Python 3.11: ‏`\\w++` بعلامتين تأخذ ولا تعيد، فلا يبقى ما يجرّبه المحرك. انظر إلى العمود الثاني في المثال.\n\n**القاعدة لكل هذه:** حد للطول قبل أن تقرأ المعنى، وحدّان لكل رقم، ووقت لكل طلب.',
        'A person of the staff may give back up to 1,000 riyals without asking Huda. The amount arrives as JSON. The check: if it is more than the limit or less than zero, refuse. Then a `NaN` arrived:\n\n```\namount     careless  careful\n5000       refused   refused\n-5         refused   refused\nNaN        allowed   refused\n```\n\n`NaN` means “not a number”. For Python it **is** a number, and `json.loads` takes it. And each comparison with it is `False`: it is not more than 1,000, and it is not less than zero. So it passed. Then it went into the sum of the day, and the whole sum became `nan`.\n\n**Write when you accept, and not when you refuse:** `if 0 < amount <= LIMIT`. What you do not understand falls outside by itself. This is the same rule as on day one: a doubt means no. Pydantic with `Field(gt=0, le=1000)` refuses it as well. But a field of the type `float` **without limits** takes it, so give each number two limits.\n\n**And it has sisters, which are all small when they arrive:**\n\n| What arrives | What happens |\n|---|---|\n| XML of 581 letters | it wants to become ten thousand million letters |\n| a `[` two hundred thousand times | a `RecursionError`, and this is **no** `ValueError` |\n| a number of 5,000 digits | Python refuses it by itself with a `ValueError` |\n| 22 letters and a bad pattern | a third of a second, and four times that with each two letters |\n\n**The trick with XML is old**, and its name is “billion laughs”: each word means ten of the one before it. A modern Python refuses it, as the library expat in it counts. The documentation says: from 2.7.2 on. Print `pyexpat.EXPAT_VERSION`. So if you read the advice “always use defusedxml”, know that the largest reason for it was repaired.\n\n**And the bad pattern** you know from week ten: a repetition inside of a repetition. What is new is a cure with a single character, since Python 3.11: `\\w++` with two signs takes, and does not give back, so nothing is left for the engine to try. Look at the second column of the example.\n\n**The rule for all of these:** a limit for the length before you read the meaning, two limits for each number, and a time for each request.'),
      `import json, math, re, time
from pyexpat import EXPAT_VERSION
import xml.etree.ElementTree as ET

LIMIT = 1000                          # riyals that a person may give back without asking Huda

def careless(amount):
    return "refused" if amount > LIMIT or amount < 0 else "allowed"

def careful(amount):
    return "allowed" if 0 < amount <= LIMIT else "refused"

print("amount     careless  careful")
for text in ("250", "5000", "-5", "NaN", "Infinity", "0"):
    amount = json.loads(text)         # json.loads takes all of these
    print(f"{text:10} {careless(amount):9} {careful(amount)}")

paid = [75.0, 30.0, math.nan]
print("the sum of the day:", sum(paid))

box = '<!DOCTYPE x [<!ENTITY a0 "' + "ha" * 50 + '">'
for n in range(1, 9):
    box += f'<!ENTITY a{n} "' + f"&a{n - 1};" * 10 + '">'
box += "]><x>&a8;</x>"
print(f"\\nXML of {len(box)} letters wants to become {100 * 10 ** 8:,}   ({EXPAT_VERSION})")
try:
    print(len(ET.fromstring(box).text))
except ET.ParseError as error:
    print("refused:", str(error)[:50])

print("\\nletters   (\\\\w+ ?)+   (\\\\w++ ?)+")
for n in (18, 20, 22):
    text, took = "a" * n + "!", []    # fits almost, and then it does not
    for pattern in (r"(\\w+ ?)+", r"(\\w++ ?)+"):
        start = time.perf_counter()
        re.fullmatch(pattern, text)
        took.append(time.perf_counter() - start)
    print(f"{n:7} {took[0]:10.4f} {took[1]:11.4f}")`,
      B('كان الحد يُفحص في الصفحة بـ `max="1000"`، وفي الخدمة بـ `if amount > 1000`. وفي نوع الحقل: `float`. ثلاثة أماكن، ولم يسأل أحدها ماذا يحدث مع شيء ليس رقماً.', 'The limit was checked on the page with `max="1000"`, and in the service with `if amount > 1000`. And the type of the field was `float`. Three places, and none of them asked what happens with something that is no number.'), { run: 1 }),
    L(B('رابط يقود إلى داخل بيتك', 'A link that leads into your own house'),
      B('يلصق المورّد رابط صورة، وخادمك يحضرها. أنت ترى صفحة في الإنترنت. لكن من الذي يمشي إلى الرابط؟ **خادمك**، وهو يقف داخل شبكتك، خلف كل الأبواب:\n\n- `http://localhost:5678`: ‏n8n، بلا كلمة مرور من الداخل.\n- `http://169.254.169.254/`: عند كثير من شركات السحابة يعطي هذا العنوان مفاتيح الخادم نفسه.\n- `http://10.0.0.5/`: طابعة، أو قاعدة بيانات، أو جهاز لا يُحدَّث.\n\nفي الأسبوع 21 قبلت عناوين n8n وحدها. هذا ما زال الأفضل: **قائمة بالأسماء المسموحة**. والباقي لمن يجب أن يقبل أي رابط.\n\nالمثال فيه ستة أسماء:\n\n```\nlater.example   93.184.216.34    10.0.0.5  <- inside! 93.184.216.34\nsix.example     refused\nshared.example  refused\n```\n\n1. **افحص العنوان، لا الاسم.** ‏`sly.example` اسم عادي، وصاحبه كتب له `127.0.0.1`.\n2. **اسأل `is_global`، لا `is_private`.** ‏`100.64.0.9` من شبكة داخلية مشتركة، و`is_private` تقول عنه `False`.\n3. **`::ffff:10.0.0.5`** هو `10.0.0.5` بملابس IPv6. اخلعها أولاً. وله ملابس أخرى: `64:ff9b::a00:5` هو العنوان نفسه، و`is_global` تقول عنه `True`! لذلك لا يقبل القالب من IPv6 إلا ما يقع في `2000::/3`، وفيه كل العناوين العامة.\n4. **`later.example` هو الأصعب.** عند الفحص أعطى عنواناً عاماً، وبعد ثانية أعطى `10.0.0.5`. المكتبة تسأل مرة **ثانية** حين تتصل. اسم هذا DNS rebinding. العلاج: اتصل **بالعنوان الذي فحصته**، لا بالاسم من جديد.\n5. **وإعادة التوجيه رابط جديد.** صفحة عامة تجيب «اذهب إلى localhost». لا `follow_redirects=True`: خذ العنوان الجديد، وافحصه من أوله.\n\nالقالب الثاني، `fetch.py`، يفعل الخمسة مع httpx، والشهادة تُفحص للاسم كما يجب. ويرفض الجواب المضغوط: بضعة آلاف بايت قد تصير غيغابايت حين تُفتح.\n\n**وجدار آخر خلف الكود:** خادم يحضر الروابط ولا يستطيع أن يصل إلى الشبكة الداخلية أصلاً. إذا نسي الكود شيئاً، فلا يوجد ما يصل إليه.',
        'A supplier pastes the link to a picture, and your server gets it. You see a page on the internet. But who walks to that link? **Your server**, and it stands inside of your network, behind all the doors:\n\n- `http://localhost:5678`: n8n, as it looks from the inside.\n- `http://169.254.169.254/`: with many cloud companies this address gives out the keys of the server itself.\n- `http://10.0.0.5/`: a printer, a database, or a machine that nobody updates.\n\nIn week 21 you only took addresses of n8n. That is still the best: **a list of allowed names**. And the rest is for those who have to take any link.\n\nThere are six names in the example:\n\n```\nlater.example   93.184.216.34    10.0.0.5  <- inside! 93.184.216.34\nsix.example     refused\nshared.example  refused\n```\n\n1. **Check the address, and not the name.** `sly.example` is a usual name, and its owner wrote `127.0.0.1` for it.\n2. **Ask `is_global`, and not `is_private`.** `100.64.0.9` belongs to a shared inner network, and `is_private` says `False` for it.\n3. **`::ffff:10.0.0.5`** is `10.0.0.5` in the clothes of IPv6. Take them off first. And it has other clothes: `64:ff9b::a00:5` is the same address, and `is_global` says `True` for it! So of IPv6 the template only takes what lies in `2000::/3`, where all the public addresses are.\n4. **`later.example` is the hardest.** At the check it gave a public address, and a second later it gave `10.0.0.5`. The library asks **once more** when it connects. This is named DNS rebinding. The cure: connect **to the address that you have checked**, and not to the name again.\n5. **And a redirect is a new link.** A public page answers “go to localhost”. So no `follow_redirects=True`: take the new address, and check it from the beginning.\n\nThe second template, `fetch.py`, does all five with httpx, and the certificate is still checked for the name, as it should be. It also refuses a compressed answer: a few thousand bytes can become gigabytes when they are opened.\n\n**And there is another wall behind the code:** a server that gets links, and cannot reach the inner network at all. If the code forgets something, there is nothing for it to reach.'),
      `from ipaddress import ip_address
from urllib.parse import urlsplit

ANSWERS = {  # what the name service says, the first time and the second time
    "images.supplier.example": ["93.184.216.34", "93.184.216.34"],
    "sly.example": ["127.0.0.1", "127.0.0.1"],
    "later.example": ["93.184.216.34", "10.0.0.5"],
    "cloud.example": ["169.254.169.254"] * 2,
    "six.example": ["::ffff:10.0.0.5"] * 2,
    "shared.example": ["100.64.0.9"] * 2,
}
asked = {}

def resolve(host):
    asked[host] = asked.get(host, -1) + 1
    return ANSWERS[host][asked[host]]

def check(url):
    parts = urlsplit(url)
    if parts.scheme != "https" or parts.username or parts.port not in (None, 443):
        return None
    address = ip_address(resolve(parts.hostname))
    address = getattr(address, "ipv4_mapped", None) or address
    return address if address.is_global else None

print(f"{'host':26} {'check':16} asks again      connects to what was checked")
for host in ANSWERS:
    asked.clear()
    good = check(f"https://{host}/photo.jpg")
    if good is None:
        print(f"{host:26} refused")
        continue
    again = resolve(host)             # a usual client asks a second time
    print(f"{host:26} {good!s:16} {again + ('  <- inside!' if not ip_address(again).is_global else ''):15} {good}")

print("\\nis_private of 100.64.0.9:", ip_address("100.64.0.9").is_private, "  is_global:", ip_address("100.64.0.9").is_global)`,
      B('كانت ميزة «معاينة الرابط» في المحادثة بريئة جداً، فلم يضعها أحد في قائمة الأبواب. أرسل أحدهم رابطاً إلى لوحة n8n الداخلية، وظهر عنوان الصفحة في المعاينة. كل مكان يحضر فيه خادمك شيئاً من أجل غيره هو باب.', 'The “preview of a link” in the chat was so innocent that nobody put it into the list of doors. Somebody sent a link to the inner page of n8n, and the title of that page appeared in the preview. Each place where your server gets something for others is a door.'), { run: 1 })
  ],
  practice: [
    P('أين يقبل برنامجك ملفاً؟ اكتب لكل مكان: حد الحجم، وحد العدد، وأين يُفحص كل منهما.', 'Where does your program take a file? Write for each place: the limit for the size, the limit for the number, and where each is checked.', 'إذا كان الفحص في JavaScript فقط، فلا يوجد فحص.', 'If the check is only in JavaScript, there is none.'),
    P('في `c2.py` غيّر `most_bytes` إلى `17_600`. هل يُقبل `invoices`؟ و`17_599`؟', 'In `c2.py` change `most_bytes` to `17_600`. Is `invoices` taken? And with `17_599`?', 'الأول نعم والثاني لا. لهذا `+ 1` و`>`: الحد نفسه مسموح.', 'The first yes, and the second no. That is what the `+ 1` and the `>` are for: the limit itself is allowed.'),
    P('افتح صورة من هاتفك بـ Pillow واطبع `dict(img.getexif())`. ماذا تعرف الصورة عنك؟', 'Open a photo from your phone with Pillow, and print `dict(img.getexif())`. What does the photo know about you?', 'نوع الهاتف والوقت. والرقم 34853 هو المكان، إذا كان موجوداً.', 'The kind of phone and the time. And the number 34853 is the place, if it is there.'),
    P('في `c4.py` أضف `24` إلى الأعداد. كم صار الوقت؟ لا تجرّب 30.', 'In `c4.py` add `24` to the numbers. How long does it take now? Do not try 30.', 'نحو أربعة أضعاف 22. عند 30 تنتظر دقائق.', 'About four times as long as 22. With 30 you wait for minutes.'),
    P('ابحث في أنماط مشروعك عن `+` أو `*` بعد قوس فيه `+` أو `*`.', 'Look in the patterns of your project for a `+` or a `*` after a bracket that has a `+` or a `*` in it.', 'جرّب كل واحد بنص من 25 حرفاً يكاد يطابق.', 'Try each of them with a text of 25 letters that almost fits.'),
    P('في `c5.py` أضف اسماً يعطي عنوانين، الأول عام والثاني `10.0.0.5`، وافحص **كل** العناوين. ماذا تقول؟', 'In `c5.py` add a name that has two addresses, the first public and the second `10.0.0.5`, and check **all** of them. What do you say?', 'مرفوض: عنوان داخلي واحد يكفي. هكذا يفعل `fetch.py` أيضاً.', 'Refused: a single inner address is enough. This is what `fetch.py` does as well.')
  ],
  drills: [
    D(B('اكتب `read_limited(chunks, limit)`. ‏`chunks` تعطي قطع bytes، وقد لا تنتهي. أعط كل البايتات إذا لم تزد على `limit`، وإلا `ValueError`. الحد نفسه مسموح. لا تطلب قطعة أخرى بعد أن تعرف أنها كثيرة، ولا تحتفظ أبداً بأكثر من `limit` بايت.', 'Write `read_limited(chunks, limit)`. `chunks` gives pieces of bytes, and may never end. Give all the bytes if they are not more than `limit`, and otherwise a `ValueError`. The limit itself is allowed. Do not ask for another piece when you know that it is too much, and never keep more than `limit` bytes.'),
      `def read_limited(chunks, limit):
    data = b"".join(chunks)
    if len(data) > limit:
        raise ValueError("too large")
    return data`,
      { test: `taken = []
def endless():
    while True:
        taken.append(1)
        if len(taken) > 1000: raise SystemExit("it goes on reading")
        yield b"x" * 10
try: read_limited(endless(), 95); raise SystemExit("ValueError was expected")
except ValueError: pass
assert len(taken) == 10, f"{len(taken)} pieces were taken, and the tenth is the one too much"
assert read_limited([b"abc", b"", b"de"], 5) == b"abcde" and read_limited([], 0) == b"" and read_limited(iter([b""]), 0) == b""
assert type(read_limited([b"a"], 1)) is bytes
for chunks, limit in (([b"abc", b"def"], 5), ([b"x"], 0), ([b"x" * 50], 49)):
    try: read_limited(chunks, limit); raise SystemExit("ValueError was expected")
    except ValueError: pass` },
      [B('`got = bytearray()` وحلقة. قارن `len(got) + len(chunk)` بالحد **قبل** الإضافة.', '`got = bytearray()` and a loop. Compare `len(got) + len(chunk)` with the limit **before** you add.'), B('في النهاية `bytes(got)`.', 'At the end `bytes(got)`.')],
      `def read_limited(chunks, limit):
    got = bytearray()
    for chunk in chunks:
        if len(got) + len(chunk) > limit:
            raise ValueError(f"more than {limit} bytes")
        got += chunk
    return bytes(got)`),
    D(B('اكتب `unpack(data, most_files, most_bytes)` لبايتات ملف zip. أعط `{name: bytes}` للملفات، بلا المجلدات. ارمِ `ValueError` إذا زاد عدد الملفات (بلا المجلدات)، أو زاد **مجموع** البايتات بعد الفك، أو كان في اسم جزء `..`، أو بدأ بـ `/`، أو كان فيه `\\\\`، أو تساوى اسمان بلا فرق الحروف الكبيرة (`A.csv` و`a.csv`). وإذا لم تكن البايتات zip، فـ `ValueError` أيضاً. لا تثق بـ `file_size`، ولا تقرأ ملفاً كاملاً بلا حد.', 'Write `unpack(data, most_files, most_bytes)` for the bytes of a zip file. Give `{name: bytes}` for the files, without the folders. Raise a `ValueError` if there are too many files (folders do not count), if the **sum** of the unpacked bytes is too large, if a name has a part `..`, begins with `/` or has a `\\\\` in it, or if two names are equal when capitals do not count (`A.csv` and `a.csv`). And if the bytes are no zip file, give a `ValueError` as well. Do not trust `file_size`, and never read a whole file without a limit.'),
      `import io
import zipfile

def unpack(data, most_files, most_bytes):
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        return {name: z.read(name) for name in z.namelist()}`,
      { test: `import io, zipfile
def pack(*files):
    box = io.BytesIO()
    with zipfile.ZipFile(box, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files: z.writestr(name, data)
    return box.getvalue()
def no(data, files=10, size=1000, why=""):
    try: unpack(data, files, size)
    except ValueError: return
    raise SystemExit(f"{why} was allowed")
good = pack(("2027/", b""), ("2027/jan.csv", b"abc"), ("feb..csv", b"de"))
assert unpack(good, 2, 5) == {"2027/jan.csv": b"abc", "feb..csv": b"de"}, "folders do not count, and the limits themselves are allowed"
no(good, 1, 5, "one file too many"); no(good, 2, 4, "one byte too many")
no(pack(*[(f"{n}.txt", b"x" * 300) for n in range(4)]), why="the sum of four files")
for name in ("../x", "a/../x", "/etc/x", "..\\\\x", "a/.."): no(pack((name, b"x")), why=name)
no(pack(("A.csv", b"1"), ("a.csv", b"2")), why="A.csv and a.csv"); no(b"no zip at all", why="no zip")
reads = []
real = zipfile.ZipExtFile.read
def watched(self, n=-1): reads.append(n); return real(self, n)
zipfile.ZipExtFile.read = watched
try: no(pack(("big", b"0" * 3_000_000)), why="the bomb")
finally: zipfile.ZipExtFile.read = real
assert reads and all(n is not None and 0 <= n <= 1001 for n in reads), f"read was called with {reads[:3]}"` },
      [B('`with z.open(info) as f: got = f.read(most_bytes - total + 1)`.', '`with z.open(info) as f: got = f.read(most_bytes - total + 1)`.'), B('`zipfile.BadZipFile` ليست `ValueError`، فحوّلها. و`".." in name.split("/")` لا تخلط `feb..csv` مع `..`.', '`zipfile.BadZipFile` is no `ValueError`, so turn it into one. And `".." in name.split("/")` does not take `feb..csv` for a `..`.')],
      `import io
import zipfile

def unpack(data, most_files, most_bytes):
    try:
        z = zipfile.ZipFile(io.BytesIO(data))
    except zipfile.BadZipFile as error:
        raise ValueError("this is no zip file") from error
    out, seen, total = {}, set(), 0
    with z:
        files = [info for info in z.infolist() if not info.is_dir()]
        if len(files) > most_files:
            raise ValueError("too many files")
        for info in files:
            name = info.filename
            if name.startswith("/") or "\\\\" in info.orig_filename or ".." in name.split("/") or name.lower() in seen:
                raise ValueError(f"a strange name: {name!r}")
            seen.add(name.lower())
            with z.open(info) as f:
                got = f.read(most_bytes - total + 1)
            total += len(got)
            if total > most_bytes:
                raise ValueError("too large")
            out[name] = got
    return out`),
    D(B('اكتب `kind(data)`: تعطي `"jpg"` أو `"png"` أو `"webp"` أو `"pdf"` حسب أول البايتات، وإلا `None`. ‏jpg تبدأ بـ `FF D8 FF`. ‏png بـ `89 50 4E 47 0D 0A 1A 0A`. ‏pdf بـ `%PDF-`. و webp بـ `RIFF`، ثم أربعة بايتات للطول (أي شيء)، ثم `WEBP`. ملف أقصر من بدايته: `None`. لا تقبل مسافة أو سطراً قبل البداية.', 'Write `kind(data)`: it gives `"jpg"`, `"png"`, `"webp"` or `"pdf"` by the first bytes, and otherwise `None`. A jpg begins with `FF D8 FF`. A png with `89 50 4E 47 0D 0A 1A 0A`. A pdf with `%PDF-`. And a webp with `RIFF`, then four bytes for the length (anything), and then `WEBP`. A file that is shorter than its beginning: `None`. Take no space and no line before the beginning.'),
      `def kind(data):
    if b"PNG" in data[:20]:
        return "png"
    if b"JFIF" in data[:20]:
        return "jpg"`,
      { test: `assert kind(b"\\xff\\xd8\\xff\\xe1 Exif") == "jpg", "photos of phones have no JFIF"
assert kind(b"\\x89PNG\\r\\n\\x1a\\n....") == "png" and kind(b"%PDF-1.7 ...") == "pdf"
assert kind(b"RIFF\\x24\\x00\\x00\\x00WEBPVP8 ") == "webp" and kind(b"RIFF\\x24\\x00\\x00\\x00WAVEfmt ") is None, "a sound begins with RIFF as well"
assert kind(b"<svg>PNG</svg>") is None and kind(b"") is None and kind(b"\\x89PNG") is None and kind(b"\\xff\\xd8") is None
assert kind(b"\\n%PDF-1.7") is None and kind(b"GIF89a") is None and kind(b"RIFFWEBP") is None
assert kind(bytearray(b"%PDF-1.4")) == "pdf"` },
      [B('قاموس `{بداية: اسم}` و`data.startswith(start)`.', 'A dictionary `{beginning: name}` and `data.startswith(start)`.'), B('لـ webp: ‏`data[:4] == b"RIFF" and data[8:12] == b"WEBP"`.', 'For webp: `data[:4] == b"RIFF" and data[8:12] == b"WEBP"`.')],
      `STARTS = {b"\\xff\\xd8\\xff": "jpg", b"\\x89PNG\\r\\n\\x1a\\n": "png", b"%PDF-": "pdf"}

def kind(data):
    for start, name in STARTS.items():
        if data.startswith(start):
            return name
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    return None`),
    D(B('اكتب `tags(text)`: كلمات (`\\\\w+`) بينها **فاصلة واحدة**، وحول كل كلمة مسافات كما تشاء. أعط قائمة الكلمات، أو `None` إذا لم يكن النص كله هكذا. نص فارغ أو مسافات فقط: `[]`. فاصلة في الأول أو الآخر، أو اثنتان متتاليتان، أو كلمتان بلا فاصلة: `None`. النمط في البداية صحيح تقريباً، لكنه لا ينتهي مع نص طويل يكاد يطابق. يجب أن يكفي طول 100,000 حرف أقل من ثانية.', 'Write `tags(text)`: words (`\\\\w+`) with **one comma** between them, and spaces around each word as you like. Give the list of the words, or `None` if the text as a whole is not like that. An empty text, or spaces only: `[]`. A comma at the beginning or the end, two commas in a row, or two words without a comma: `None`. The pattern that you start with is almost right, but never ends with a long text that almost fits. A text of 100,000 letters has to take less than a second.'),
      `import re

def tags(text):
    if re.fullmatch(r"(\\s*\\w+\\s*,?)+", text):
        return re.findall(r"\\w+", text)`,
      { test: `assert tags("coffee, grinder ,gift") == ["coffee", "grinder", "gift"] and tags("  coffee  ") == ["coffee"]
assert tags("") == [] and tags("   ") == []
for bad in ("coffee,", ",coffee", "a,,b", "a b", "a, b c", "a;b", ",", "a, ,b", "a!"):
    assert tags(bad) is None, bad
assert tags("\\u0642\\u0647\\u0648\\u0629, \\u0643\\u0648\\u0628") == ["\\u0642\\u0647\\u0648\\u0629", "\\u0643\\u0648\\u0628"]
import time
start = time.perf_counter()
assert tags("a" * 100_000 + "!") is None and tags("a " * 50_000 + "!") is None and tags("a," * 50_000) is None
assert len(tags("a, " * 50_000 + "b")) == 50_001 and tags("a" + " " * 100_000 + "!") is None
assert time.perf_counter() - start < 5, "still slow"` },
      [B('لا تحتاج إلى نمط واحد للكل: `text.split(",")`، ثم `strip()` لكل جزء.', 'You do not need one pattern for all of it: `text.split(",")`, and then `strip()` for each part.'), B('كل جزء يجب أن يطابق `re.fullmatch(r"\\w+", part)`. والنص الفارغ حالة وحدها في البداية.', 'Each part has to match `re.fullmatch(r"\\w+", part)`. And the empty text is a case by itself at the beginning.')],
      `import re

def tags(text):
    if not text.strip():
        return []
    parts = [part.strip() for part in text.split(",")]
    return parts if all(re.fullmatch(r"\\w+", part) for part in parts) else None`),
    D(B('اكتب `target(url, resolve, hosts=None)`: تعطي `(host, address)` للاتصال، أو `None`. الشروط: `https`، واسم موجود، وبلا اسم مستخدم، والمنفذ غائب أو 443. وإذا أُعطيت `hosts` فيجب أن يكون الاسم فيها، وإلا لا يُسأل عنه أصلاً. ‏`resolve(host)` تعطي قائمة عناوين، أو ترمي `OSError`. **كل** العناوين يجب أن تكون `is_global`، بعد خلع `ipv4_mapped`. ‏`address` هو أول عنوان كما أعطته `resolve`. وتُسأل `resolve` مرة واحدة على الأكثر. قائمة فارغة: `None`.', 'Write `target(url, resolve, hosts=None)`: it gives `(host, address)` to connect to, or `None`. The conditions: `https`, there is a host, no user name, and the port is absent or 443. If `hosts` is given, the host has to be in it, and otherwise it is not even looked up. `resolve(host)` gives a list of addresses, or raises an `OSError`. **All** addresses have to be `is_global`, after `ipv4_mapped` was taken off. `address` is the first one, as `resolve` gave it. And `resolve` is asked once at most. An empty list: `None`.'),
      `from ipaddress import ip_address
from urllib.parse import urlsplit

def target(url, resolve, hosts=None):
    host = urlsplit(url).hostname
    if ip_address(resolve(host)[0]).is_private:
        return None
    return host, resolve(host)[0]`,
      { test: `BOOK = {"good.example": ["93.184.216.34", "2606:2800:220:1::1"], "mixed.example": ["93.184.216.34", "10.0.0.5"], "sly.example": ["127.0.0.1"],
        "shared.example": ["100.64.0.9"], "six.example": ["::ffff:10.0.0.5"], "fine.example": ["::ffff:93.184.216.34"], "cloud.example": ["169.254.169.254"], "none.example": [], "zero.example": ["0.0.0.0"]}
asked = []
def resolve(host):
    asked.append(host)
    if host not in BOOK: raise OSError("unknown")
    return BOOK[host]
assert target("https://good.example/a.jpg?x=1", resolve) == ("good.example", "93.184.216.34") and asked == ["good.example"], "resolve is asked once"
assert target("https://GOOD.example:443/", resolve) == ("good.example", "93.184.216.34") and target("https://fine.example", resolve) == ("fine.example", "::ffff:93.184.216.34")
for host in ("mixed", "sly", "shared", "six", "cloud", "none", "zero", "unknown"):
    assert target(f"https://{host}.example/", resolve) is None, host
asked.clear()
for url in ("http://good.example/", "https://good.example:8443/", "https://u:p@good.example/", "https:///x", "file:///etc/passwd", "", "https://good.example@sly.example/"):
    assert target(url, resolve) is None, url
assert target("https://good.example/", resolve, hosts=["other.example"]) is None and asked == [], "no question is needed for these"
assert target("https://good.example/", resolve, hosts=["good.example"])[0] == "good.example"` },
      [B('كل الفحوص على `urlsplit(url)` أولاً، وبعدها فقط `resolve` داخل `try`.', 'First all the checks on `urlsplit(url)`, and only then `resolve`, inside of a `try`.'), B('`address = ip_address(text)`، ثم `getattr(address, "ipv4_mapped", None) or address`، ثم `.is_global`.', '`address = ip_address(text)`, then `getattr(address, "ipv4_mapped", None) or address`, and then `.is_global`.')],
      `from ipaddress import ip_address
from urllib.parse import urlsplit

def outside(text):
    address = ip_address(text)
    return (getattr(address, "ipv4_mapped", None) or address).is_global

def target(url, resolve, hosts=None):
    parts = urlsplit(url)
    if parts.scheme != "https" or not parts.hostname or parts.username is not None or parts.port not in (None, 443):
        return None
    if hosts is not None and parts.hostname not in hosts:
        return None
    try:
        addresses = resolve(parts.hostname)
    except OSError:
        return None
    if not addresses or not all(outside(one) for one in addresses):
        return None
    return parts.hostname, addresses[0]`)
  ],
  code: [
    C(B('`photos.py`: صورة غريب تصير صورة من عندنا (`uv add pillow`)', '`photos.py`: a photo by a stranger becomes one of ours (`uv add pillow`)'), `# photos.py
"""A photo from a stranger becomes a photo of ours: counted, decoded, drawn anew, with a name that we chose."""
import io
import secrets
from pathlib import Path
from PIL import Image, ImageOps, UnidentifiedImageError

MOST_BYTES = 8_000_000
MOST_PIXELS = 50_000_000            # 50 megapixels: a small file can hold far more than that
LONGEST_SIDE = 1600
KINDS = ("JPEG", "PNG", "WEBP")     # no SVG (it is a program), and nothing else


class Refused(Exception):
    """The text can be shown to the customer."""


def read_counted(chunks, most=MOST_BYTES):
    got = bytearray()
    for chunk in chunks:
        if len(got) + len(chunk) > most:
            raise Refused(f"the photo is larger than {most // 1_000_000} MB")
        got += chunk
    return bytes(got)


def keep_photo(chunks, folder):
    """Gives the name on the disk. What the customer called the photo is not needed here."""
    data = read_counted(chunks)
    try:
        with Image.open(io.BytesIO(data), formats=KINDS) as photo:     # looks at the bytes, not at the name
            if photo.width * photo.height > MOST_PIXELS:               # known before anything is unpacked
                raise Refused("the photo has too many pixels")
            photo = ImageOps.exif_transpose(photo)                     # turn it, before the data about it goes
            photo.thumbnail((LONGEST_SIDE, LONGEST_SIDE))
            clean = Image.new("RGB", photo.size, "white")
            rgba = photo.convert("RGBA")
            clean.paste(rgba, mask=rgba.getchannel("A"))               # only the picture: no place, no camera
    except UnidentifiedImageError:
        raise Refused("this is not a photo (jpg, png or webp)") from None
    except Image.DecompressionBombError:
        raise Refused("the photo has too many pixels") from None
    except (OSError, ValueError, SyntaxError):
        raise Refused("the photo is damaged") from None
    name = secrets.token_hex(16) + ".jpg"
    clean.save(Path(folder) / name, "JPEG", quality=85)
    return name`, { show: 1 }),
    C(B('`fetch.py`: إحضار رابط بلا الوصول إلى الداخل (`uv add httpx`)', '`fetch.py`: get a link without reaching the inside (`uv add httpx`)'), `# fetch.py
"""Get a picture from a link that somebody sent, without reaching anything inside our own network."""
import socket
from ipaddress import ip_address, ip_network
from urllib.parse import urljoin, urlsplit
import httpx


PUBLIC_V6 = ip_network("2000::/3")        # all public IPv6 addresses are in here. The others can hide an inner IPv4 address


class Refused(Exception):
    pass


def resolve(host):
    return {row[4][0] for row in socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)}


def outside(address):
    address = ip_address(address)
    address = getattr(address, "ipv4_mapped", None) or address
    return address.is_global and not address.is_multicast and (address.version == 4 or address in PUBLIC_V6)


def checked(url, hosts=None):
    """Gives (host, address, path). \`hosts\` is a list of names that are allowed: use it whenever you can."""
    parts = urlsplit(url)
    if parts.scheme != "https" or not parts.hostname or parts.username or parts.port not in (None, 443):
        raise Refused("only https, without a name, a password or a port")
    if hosts is not None and parts.hostname not in hosts:
        raise Refused(f"{parts.hostname} is not in the list")
    try:
        addresses = resolve(parts.hostname)
    except OSError:
        raise Refused(f"{parts.hostname} is not known") from None
    if not addresses or not all(map(outside, addresses)):
        raise Refused(f"{parts.hostname} leads inside")
    return parts.hostname, sorted(addresses, key=lambda a: ":" in a)[0], parts._replace(scheme="", netloc="").geturl() or "/"


def fetch(url, hosts=None, most_bytes=8_000_000, hops=3, transport=None):
    with httpx.Client(timeout=10, follow_redirects=False, trust_env=False, transport=transport) as client:
        for _ in range(hops + 1):
            host, address, path = checked(url, hosts)
            place = f"[{address}]" if ":" in address else address
            request = client.build_request("GET", f"https://{place}{path}", headers={"Host": host, "Accept-Encoding": "identity"},
                                           extensions={"sni_hostname": host})      # the certificate is for the name
            answer = client.send(request, stream=True)
            try:
                if answer.is_redirect:
                    url = urljoin(f"https://{host}{path}", answer.headers["location"])
                    continue                                                       # and it is checked again
                answer.raise_for_status()
                if answer.headers.get("content-encoding", "identity") != "identity":
                    raise Refused("compressed: a few bytes could become gigabytes")
                got = bytearray()
                for chunk in answer.iter_raw():
                    if len(got) + len(chunk) > most_bytes:
                        raise Refused("too large")
                    got += chunk
                return bytes(got)
            finally:
                answer.close()
    raise Refused("too many redirects")`, { show: 1 })
  ],
  words: [
    W('zip bomb', 'ملف صغير يصير ضخماً حين تفكه', 'a small file that becomes giant when you unpack it', 'The box of 58 kilobytes was a zip bomb.'),
    W('magic bytes', 'أول بايتات الملف، وهي تقول نوعه الحقيقي', 'the first bytes of a file, which tell its real kind', 'We look at the magic bytes, and not at the name.'),
    W('to re-encode', 'أن ترسم الصورة من جديد وتحفظها أنت', 'to draw a picture anew and store it yourself', 'We re-encode each photo, and the place is gone.'),
    W('billion laughs', 'ملف XML صغير، كل كلمة فيه تعني عشراً من التي قبلها', 'a small XML file in which each word means ten of the one before it', 'A modern expat refuses the billion laughs by itself.'),
    W('SSRF', 'أن يجعل شخص خادمك يطلب عنواناً في داخل شبكتك', 'when somebody makes your server ask an address inside of your network', 'The preview of links was open to SSRF.'),
    W('DNS rebinding', 'اسم يعطي عنواناً عند الفحص، وعنواناً آخر عند الاتصال', 'a name that gives one address at the check, and another one when you connect', 'We connect to the checked address, so DNS rebinding does nothing.')
  ],
  read: [
    R('OWASP Cheat Sheet: File Upload', 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html', 'اقرأ القائمة القصيرة في الأعلى، وضع علامة على ما يفعله برنامجك.', 'Read the short list at the top, and tick what your program does.'),
    R('Python docs: xml, security', 'https://docs.python.org/3/library/xml.html', 'ماذا تقول عن Expat 2.7.2؟ وما الذي بقي خطيراً؟', 'What does it say about Expat 2.7.2? And what is still dangerous?')
  ],
  challenge: B('اصنع مجلداً اسمه `bad_files` فيه عشرة ملفات تصنعها بنفسك: صورة عادية من هاتفك، وPNG من 15,000 × 15,000 نقطة بيضاء، وملف نصي اسمه `photo.jpg`، وSVG، وملف فارغ، وصورة قصصت نصفها، وGIF، وzip فيه 20 ميجابايت من الأصفار، وPDF، وصورة شفافة. اكتب أولاً ما تتوقعه لكل ملف، ثم مرّر العشرة على `photos.py`. يجب أن تبقى اثنتان فقط، بلا مكان ولا اسم جهاز، وأن يكون سبب كل رفض جملة يفهمها عميل.',
        'Make a folder `bad_files` with ten files that you build yourself: a usual photo from your phone, a PNG of 15,000 × 15,000 white points, a text file named `photo.jpg`, an SVG, an empty file, a photo of which you cut off one half, a GIF, a zip with 20 megabytes of zeros, a PDF, and a transparent picture. First write down what you expect for each of them, and then send all ten through `photos.py`. Only two may be left, without a place and without the name of a device, and the reason for each refusal has to be a sentence that a customer understands.'),
  quiz: [
    Q(B('العنوان يقول `Content-Length: 100`. ماذا تعرف؟', 'The header says `Content-Length: 100`. What do you know?'), [
      B('ما كتبه المرسل فقط', 'only what the sender wrote'),
      B('أن الجسم مئة بايت على الأكثر', 'that the body has a hundred bytes at most'),
      B('أن الخادم عدّها قبل أن تصل إليك', 'that the server counted them for you'),
      B('أن الملف ليس مضغوطاً', 'that the file is not packed')
    ], B('رقم من الخارج. استعمله لترفض بسرعة، وعُدّ أنت ما يصل فعلاً.', 'It is a number from outside. Use it to refuse quickly, and count for yourself what really arrives.')),
    T(B('الحد 100، والقطع من 40. كم بقي في الذاكرة؟ اكتب ما يطبعه الكود.\n\n```python\nlimit, got = 100, 0\nfor chunk in [40, 40, 40, 40]:\n    if got + chunk > limit:\n        break\n    got += chunk\nprint(got)\n```', 'The limit is 100, and each piece has 40. How much is kept in memory? Write what the code prints.\n\n```python\nlimit, got = 100, 0\nfor chunk in [40, 40, 40, 40]:\n    if got + chunk > limit:\n        break\n    got += chunk\nprint(got)\n```'), ['80'], B('القطعة الثالثة كانت ستجعلها 120، فتوقف قبل أن يضيفها. والرابعة لم تُطلب.', 'The third piece would have made it 120, so it stopped before adding it. And nobody asked for the fourth.'), {}, `limit, got = 100, 0
for chunk in [40, 40, 40, 40]:
    if got + chunk > limit:
        break
    got += chunk
print(got)`),
    Q(B('ملف zip من 50 كيلوبايت. كيف تحمي نفسك من محتواه؟', 'A zip file has 50 kilobytes. How do you protect yourself from what is in it?'), [
      B('أعدّ البايتات التي تخرج منه', 'I count the bytes that come out of it'),
      B('أرفض كل zip أكبر من ميجابايت', 'I refuse each zip above a megabyte'),
      B('أجمع `file_size` لكل الملفات', 'I add up `file_size` of all files'),
      B('أفكه أولاً، ثم أقيس المجلد', 'I unpack it first, and then measure the folder')
    ], B('حجمه صغير أصلاً، و`file_size` كتبها من صنع الملف. وبعد الفك يكون القرص قد امتلأ.', 'It is small anyway, and `file_size` was written by whoever made it. And after you have unpacked it, the disk is already full.')),
    Q(B('لماذا ترسم صورة العميل من جديد بدل حفظها كما هي؟', 'Why do you draw the photo of a customer anew, and do not store it as it is?'), [
      B('لا يبقى فيها إلا النقاط التي تُرى', 'only the points that you can see are left'),
      B('تصير أصغر فيقل ثمن القرص', 'it gets smaller, and the disk costs less'),
      B('تصير أوضح على شاشات الموظفين', 'it looks sharper on the screens of the staff'),
      B('لا يقبل المتصفح صور الهواتف', 'browsers do not take photos from phones')
    ], B('يذهب المكان ونوع الهاتف، ويذهب أي شيء مخبأ خلف الصورة. والحجم ربح جانبي.', 'The place and the kind of phone go, and so does anything hidden behind the picture. The smaller size is an extra.')),
    T(B('عنوان من شبكة داخلية مشتركة. اكتب ما يطبعه الكود.\n\n```python\nfrom ipaddress import ip_address\na = ip_address("100.64.0.9")\nprint(a.is_private, a.is_global)\n```', 'An address of a shared inner network. Write what the code prints.\n\n```python\nfrom ipaddress import ip_address\na = ip_address("100.64.0.9")\nprint(a.is_private, a.is_global)\n```'), ['False False'], B('ليس «خاصاً» بالاسم، وليس عاماً أيضاً. من يسأل `is_private` يدعه يمر، فاسأل `is_global`.', 'It is not “private” by name, and it is not public either. Whoever asks `is_private` lets it pass, so ask `is_global`.'), { cs: 1 }, `from ipaddress import ip_address
a = ip_address("100.64.0.9")
print(a.is_private, a.is_global)`),
    Q(B('أي نمط خطير مع نص طويل يكاد يطابق؟', 'Which pattern is dangerous with a long text that almost fits?'), [
      B('`(\\w+ ?)+`', '`(\\w+ ?)+`'),
      B('`\\w+( \\w+)*`', '`\\w+( \\w+)*`'),
      B('`[a-z ]{1,100}`', '`[a-z ]{1,100}`'),
      B('`(\\w++ ?)+`', '`(\\w++ ?)+`')
    ], B('فيه تكرار داخل تكرار، والمسافة بينهما ليست واجبة. الأخرى لها طريقة واحدة لكل نص، أو لا تعيد ما أخذته.', 'It has a repetition inside of a repetition, and the space between them is not a must. The others have one way for each text, or do not give back what they took.')),
    T(B('مبلغ وصل في JSON. اكتب ما يطبعه الكود.\n\n```python\nimport json\namount = json.loads("NaN")\nprint("refused" if amount > 1000 or amount < 0 else "allowed")\n```', 'An amount that arrived as JSON. Write what the code prints.\n\n```python\nimport json\namount = json.loads("NaN")\nprint("refused" if amount > 1000 or amount < 0 else "allowed")\n```'), ['allowed'], B('كل مقارنة مع `NaN` تعطي `False`، فلم يمسكها أي شرط. اكتب متى تقبل: `0 < amount <= 1000`.', 'Each comparison with `NaN` gives `False`, so neither condition caught it. Write when you accept: `0 < amount <= 1000`.'), {}, `import json
amount = json.loads("NaN")
print("refused" if amount > 1000 or amount < 0 else "allowed")`),
    Q(B('فحصت عنوان الرابط، وهو عام. ثم كتبت `httpx.get(url)`. ماذا بقي؟', 'You checked the address of a link, and it is public. Then you wrote `httpx.get(url)`. What is left?'), [
      B('تسأل المكتبة عنه ثانية', 'the library looks it up again'),
      B('الاتصال لا يستعمل الشهادة', 'the connection does not use the certificate'),
      B('لا شيء، فالعنوان قد فُحص', 'nothing, as the address was checked'),
      B('المكتبة تتبع كل إعادة توجيه', 'the library follows each redirect')
    ], B('بين السؤالين قد يتغير الجواب إلى عنوان داخلي. اتصل بالعنوان الذي فحصته. و`httpx` لا تتبع إعادة التوجيه إلا إذا طلبت منها.', 'Between the two questions the answer can change to an inner address. Connect to the one that you checked. And `httpx` only follows redirects if you ask it to.')),
    O(B('رتّب ما تفعله بصورة من عميل:', 'Put it in order: what you do with a photo by a customer.'), [
      B('اقرأها قطعة قطعة، وتوقف عند الحد', 'read it piece by piece, and stop at the limit'),
      B('افحص أول البايتات', 'check the first bytes'),
      B('افحص عدد النقاط قبل الفك', 'check the number of points, before you unpack it'),
      B('ارسمها من جديد', 'draw it anew'),
      B('احفظها باسم عشوائي من عندك', 'store it under a name of yours, by chance')
    ], B('كل خطوة أغلى من التي قبلها، فالرفض يأتي مبكراً ورخيصاً.', 'Each step costs more than the one before it, so a refusal comes early, and is cheap.'))
  ]
};
