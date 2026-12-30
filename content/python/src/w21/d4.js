// Python week 21, day 4 — n8n and Python in both directions: a batch with a result for each item, long work with a 202 and a callback to a Wait node,
// a signature over the raw body, requests that come twice, and calling other services from an endpoint.
// Checked 2026-12-30 with FastAPI 0.165.0 on Python 3.14.10 (the page has 0.136.1); the n8n steps were run on n8n 2.42.5 against a real server.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('n8n وبايثون في الاتجاهين', 'n8n and Python in both directions'),
  goal: B('ينادي n8n برنامجك بدفعة كاملة، وينادي برنامجك n8n حين ينتهي عمل طويل، ولا يُسجل طلب مرتين مهما أُعيد إرساله.',
    'n8n calls your program with a whole batch, your program calls n8n when a long job is done, and no order is recorded twice, however often it is sent again.'),
  learn: [
    L(B('دفعة واحدة، ونتيجة لكل عنصر', 'One batch, and a result for each item'),
      B('متى تنادي بايثون من n8n بدل Code node؟ حين تحتاج إلى مكتبة (pandas، أو PDF)، أو إلى كود له اختبارات تستعمله عدة workflows.\n\nوعقدة HTTP Request تنادي **مرة لكل عنصر**: 500 جهة اتصال = 500 طلب. فأرسلها معاً:\n\n1. في العقدة: **Settings ثم Execute Once**.\n2. والجسم JSON:\n\n```\n{{ JSON.stringify({ items: $input.all().map(i => i.json) }) }}\n```\n\n3. وبعدها **Split Out** على الحقل `results`، فتعود العناصر عناصر.\n\n**والعنصر الفاسد لا يوقف البقية.** فالجواب 200، ولكل عنصر نتيجته بالترتيب نفسه: `{"row": 1, "ok": false, "problem": "..."}`. ثم عقدة IF على `ok` تفصل الصالح عن غيره.\n\nلذلك يكون نموذج العنصر هنا **متساهلاً** (`phone: str = ""`)، والفحص الدقيق في الدالة. فلو كان صارماً لأسقط سطر واحد الدفعة كلها بـ 422.\n\n**والعنوان:** n8n على جهازك: `http://127.0.0.1:8000`. وn8n في Docker Desktop: `http://host.docker.internal:8000`، لأن `127.0.0.1` داخل الحاوية هو الحاوية نفسها.',
        'When do you call Python from n8n, and not use a Code node? When you need a library (pandas, or PDF), or code that has tests and that many workflows use.\n\nAn HTTP Request node calls **once for each item**: 500 contacts are 500 requests. So send them together:\n\n1. In the node: **Settings, then Execute Once**.\n2. The body, as JSON:\n\n```\n{{ JSON.stringify({ items: $input.all().map(i => i.json) }) }}\n```\n\n3. After it, a **Split Out** on the field `results`, so that the items are items again.\n\n**A bad item does not stop the rest.** The answer is a 200, and each item has its own result, in the same order: `{"row": 1, "ok": false, "problem": "..."}`. Then an IF node on `ok` divides the good from the others.\n\nThat is why the model of an item is **lenient** here (`phone: str = ""`), with the exact check in the function. If it were strict, one line would throw out the whole batch with a 422.\n\n**The address:** for n8n on your computer it is `http://127.0.0.1:8000`. For n8n in Docker Desktop it is `http://host.docker.internal:8000`, as `127.0.0.1` inside the container is the container itself.'),
      `import re
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

class Contact(BaseModel):                       # lenient: the function below decides, item by item
    name: str = Field("", max_length=200)
    phone: str = Field("", max_length=40)

class Batch(BaseModel):
    items: list[Contact] = Field(max_length=500)

def clean_phone(text):
    match = re.fullmatch(r"(?:00966|\\+?966|0)?(5\\d{8})", re.sub(r"[\\s-]", "", text))
    if not match:
        raise ValueError("not a Saudi mobile number")
    return "+966" + match[1]

app = FastAPI()

@app.post("/contacts/clean")
def clean(batch: Batch):
    results = []
    for row, item in enumerate(batch.items):
        try:
            results.append({"row": row, "ok": True, "name": " ".join(item.name.split()), "phone": clean_phone(item.phone)})
        except ValueError as error:
            results.append({"row": row, "ok": False, "name": item.name, "problem": str(error)})
    return {"good": sum(r["ok"] for r in results), "results": results}

client = TestClient(app)
answer = client.post("/contacts/clean", json={"items": [{"name": " Sara   Ali ", "phone": "055 123-4567"}, {"name": "Omar", "phone": "12"}, {"name": "Huda"}]})
print(answer.status_code, "good:", answer.json()["good"])
for result in answer.json()["results"]:
    print(result)`,
      B('الجواب فيه الصالح فقط. فيرسل n8n 500 ويعود 480، ولا أحد يعرف أي عشرين ضاعوا.', 'An answer with only the good ones. n8n sends 500, gets 480 back, and nobody knows which twenty were lost.'), { run: 1 }),
    L(B('عمل طويل: 202 ثم نداء عند الانتهاء', 'Long work: a 202, and a call when it is done'),
      B('تقرير يحتاج إلى أربع دقائق، وn8n ينتظر جواباً حتى تنتهي مهلته. فلا تجعله ينتظر:\n\n1. ترد فوراً **202** ورقم العمل.\n2. تعمل بعد الجواب: `tasks.add_task(الدالة, متغيراتها)`.\n3. وحين تنتهي **تنادي n8n**.\n\nوأفضل عنوان تناديه عقدة **Wait** (الأسبوع 11 في مسار n8n) على **On Webhook Call** والفعل POST. فالعقدة التي قبلها ترسل عنوانها:\n\n```\n{{ JSON.stringify({ month: "2027-01", callback_url: $execution.resumeUrl }) }}\n```\n\nفيكمل الـ workflow نفسه من حيث وقف، وفيه كل بياناته.\n\n**ثلاثة أشياء ظهرت حين جربناه:**\n\n- عمل قصير جداً ينادي **قبل** أن يصل n8n إلى Wait، فيرد 409 `running already`. فأعد بعد نصف ثانية.\n- في الرابط `signature`، ومن عرفه أكمل الـ workflow. فلا تكتبه في السجل.\n- **العنوان جاء من المنادي!** ومن غير فحص يصير خادمك أداة لمناداة أي عنوان داخل شبكتك (اسمها SSRF). فلا تقبل إلا بداية n8n عندك، ومعها `/` الأخيرة، وبلا `..` بعدها.\n\n**وحد `BackgroundTasks`:** العمل في ذاكرة الخادم، فإن أُعيد تشغيله ضاع. لذلك اكتب حال العمل في جدول، وضع في Wait حداً للوقت **Limit Wait Time**.',
        'A report takes four minutes, and n8n waits for an answer until its time runs out. So do not let it wait:\n\n1. Answer at once with a **202** and the number of the job.\n2. Work after the answer: `tasks.add_task(the_function, its_arguments)`.\n3. When it is done, **you call n8n**.\n\nThe best address to call is a **Wait** node (week 11 of the n8n track), set to **On Webhook Call** with the method POST. The node before it sends its address:\n\n```\n{{ JSON.stringify({ month: "2027-01", callback_url: $execution.resumeUrl }) }}\n```\n\nSo the same workflow goes on from where it stopped, with all of its data.\n\n**Three things showed up when we tried it:**\n\n- A very short job calls **before** n8n gets to the Wait, and gets a 409, `running already`. So try again after half a second.\n- The link has a `signature` in it, and whoever knows it can go on with the workflow. So do not write it into the log.\n- **The address came from the caller!** With no check, your server becomes a tool for calling any address inside your network (this is named SSRF). So take only the start of your own n8n, with its last `/`, and no `..` after it.\n\n**The limit of `BackgroundTasks`:** the work is in the memory of the server, so a restart loses it. That is why you write the state of the job into a table, and set a **Limit Wait Time** in the Wait.'),
      `import secrets
from fastapi import BackgroundTasks, FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

N8N = "http://localhost:5678/webhook-waiting/"      # from the settings, and with the last slash
JOBS, sent = {}, []

def tell_n8n(url, body):
    sent.append(body)                               # for real: requests.post(url, json=body, timeout=10, allow_redirects=False)

def make_report(job, month, url):
    try:
        if month == "2027-13":
            raise ValueError("no such month")
        result = {"job": job, "state": "done", "file": f"report-{month}.xlsx"}
    except Exception as error:
        print("log:", job, type(error).__name__, error)
        result = {"job": job, "state": "failed"}    # n8n must hear about a failure too
    JOBS[job] = result
    tell_n8n(url, result)

class ReportIn(BaseModel):
    month: str = Field(pattern=r"^\\d{4}-\\d{2}$")
    callback_url: str = Field(max_length=500)

app = FastAPI()

@app.post("/reports", status_code=202)
def order_report(order: ReportIn, tasks: BackgroundTasks):
    if not order.callback_url.startswith(N8N) or ".." in order.callback_url:
        raise HTTPException(422, "callback_url must be an address of our n8n")
    job = secrets.token_hex(4)
    JOBS[job] = {"job": job, "state": "working"}
    tasks.add_task(make_report, job, order.month, order.callback_url)
    return JOBS[job]

@app.get("/jobs/{job}")
def job_state(job: str):
    if job not in JOBS:
        raise HTTPException(404, "no such job")
    return JOBS[job]

client = TestClient(app)
for month in ("2027-01", "2027-13"):
    answer = client.post("/reports", json={"month": month, "callback_url": N8N + "17?signature=demo"})
    print(answer.status_code, answer.json()["state"], "| now:", client.get("/jobs/" + answer.json()["job"]).json()["state"], "| n8n heard:", sent[-1]["state"])
for url in ("http://localhost:5678@bad.example/webhook-waiting/1", N8N + "../rest/users", "http://169.254.169.254/latest/meta-data/"):
    print(client.post("/reports", json={"month": "2027-01", "callback_url": url}).status_code)`,
      B('عمل يفشل ولا يخبر أحداً. فيبقى الـ workflow في Waiting أياماً. أخبر n8n بالفشل كما تخبره بالنجاح.', 'A job that fails and tells nobody. The workflow stays in Waiting for days. Tell n8n about a failure as you tell it about a success.'), { run: 1 }),
    L(B('هل هو حقاً من يقول؟ التوقيع', 'Is it really them? The signature'),
      B('متجر يرسل إلى endpoint عندك طلباً جديداً. وأي أحد يعرف العنوان يستطيع أن يرسل «طلب مدفوع» مزيفاً. لذلك توقع الخدمات ما ترسله (HMAC، الأسبوع 14):\n\n- المرسل يحسب بصمة من **السر + الوقت + الجسم**، ويرسلها في ترويسة.\n- وأنت تحسبها بالسر نفسه، وتقارن.\n\nوأربعة تفاصيل يخطئ فيها الناس:\n\n1. **البايتات كما وصلت**: `raw = await request.body()`. من قرأ JSON ثم كتبه من جديد غير مسافة، فتغيرت البصمة كلها.\n2. **الفحص قبل القراءة**: لا تفتح JSON قبل أن تتأكد ممن أرسله.\n3. **الوقت داخل البصمة**، وارفض ما عمره فوق خمس دقائق. وإلا أعاد أحدهم إرسال طلب قديم صحيح التوقيع (replay).\n4. `hmac.compare_digest`، لا `==`.\n\n**ومن n8n إليك:** عقدة **Crypto** على HMAC وSHA256 وقيمتها `{{ $json.timestamp }}.{{ $json.text }}`، ثم HTTP Request نوع جسمها **Raw** وفيه النص نفسه `{{ $json.text }}`. ولو اخترت JSON لأُعيدت كتابته.\n\nولكل خدمة صيغتها: اقرأ صفحة webhooks عندها، واتبعها حرفاً بحرف.\n\n**ومتى يكفي المفتاح؟** بين n8n وبرنامجك على الجهاز نفسه يكفي `X-API-Key`. والتوقيع لمن يأتي من الإنترنت.',
        'A shop sends a new order to an endpoint of yours. Anyone who knows the address can send a false “paid order”. So services sign what they send (HMAC, week 14):\n\n- The sender works out a fingerprint of **the secret + the time + the body**, and sends it in a header.\n- You work it out with the same secret, and compare.\n\nFour details that people get wrong:\n\n1. **The bytes as they came**: `raw = await request.body()`. If you read the JSON and write it again, one space changes, and so does the whole fingerprint.\n2. **Check before you read**: do not open the JSON before you know who sent it.\n3. **The time is inside the fingerprint**, and you refuse what is older than five minutes. If not, someone can send an old request again, with its right signature (a replay).\n4. `hmac.compare_digest`, and not `==`.\n\n**From n8n to you:** a **Crypto** node on HMAC and SHA256 with the value `{{ $json.timestamp }}.{{ $json.text }}`, and then an HTTP Request with a body of the type **Raw** that holds the same text, `{{ $json.text }}`. If you choose JSON, it is written again.\n\nEach service has its own way: read its webhooks page, and follow it to the letter.\n\n**When is a key enough?** Between n8n and your program on one computer, an `X-API-Key` is enough. The signature is for what comes from the internet.'),
      `import hashlib
import hmac
import json
import time
from fastapi import FastAPI, HTTPException, Request
from fastapi.testclient import TestClient

SECRET = b"demo-secret-for-the-lesson"

def sign(raw, stamp):
    return hmac.new(SECRET, stamp.encode() + b"." + raw, hashlib.sha256).hexdigest()

app = FastAPI()

@app.post("/hooks/orders")
async def new_order(request: Request):
    raw = await request.body()                                   # first the bytes, as they came
    stamp = request.headers.get("x-timestamp", "")
    if not (stamp.isascii() and stamp.isdigit() and len(stamp) < 12) or abs(time.time() - int(stamp)) > 300:
        raise HTTPException(401, "the time is missing or too old")
    if not hmac.compare_digest(sign(raw, stamp).encode(), request.headers.get("x-signature", "").encode()):
        raise HTTPException(401, "the signature is wrong")
    order = json.loads(raw)                                      # and only now the content
    return {"received": order["number"]}

client = TestClient(app)

def send(raw, stamp, signature):
    answer = client.post("/hooks/orders", content=raw, headers={"X-Timestamp": stamp, "X-Signature": signature})
    return answer.status_code, answer.json()

raw, now = '{"number": 1007,  "customer": "سارة"}'.encode(), str(int(time.time()))      # two spaces, on purpose
print(send(raw, now, sign(raw, now)))
print(send(raw.replace(b"1007", b"9999"), now, sign(raw, now)))
old = str(int(time.time()) - 3600)
print(send(raw, old, sign(raw, old)))
again = json.dumps(json.loads(raw)).encode()                     # read, and written again
print("the same data:", json.loads(again) == json.loads(raw), "| the same signature:", sign(again, now) == sign(raw, now))`,
      B('`def new_order(order: dict)` ثم `json.dumps(order)` للتوقيع. يعمل مع مثالك، ويفشل مع أول اسم عربي أو رقم مثل `5.0`.', '`def new_order(order: dict)`, and then `json.dumps(order)` for the signature. It works on your example, and fails on the first Arabic name or a number like `5.0`.'), { run: 1 }),
    L(B('الطلب الذي يصل مرتين', 'The request that comes twice'),
      B('سجلت الطلب، ثم انقطع الاتصال قبل أن يصل جوابك. وفي n8n خيار **Retry On Fail** مفعل، فيرسله ثانية. والآن عندك طلبان، وعميل غاضب.\n\n`GET` و`PUT` و`DELETE` تكرارها لا يضر. و`POST` يضر، إلا إن جعلته **idempotent**: المرة الثانية تعطي نتيجة الأولى.\n\n**الطريقة:** يرسل المنادي رقماً يميز الطلب، وتجعله أنت `UNIQUE` في الجدول. فقاعدة البيانات هي الحارس:\n\n```\nINSERT INTO orders (reference, ...) VALUES (?, ...) ON CONFLICT (reference) DO NOTHING\n```\n\nثم تنظر إلى `rowcount`: 1 جديد فترد 201، و0 موجود فترد 200 والطلب القديم نفسه.\n\n**ولماذا لا `SELECT` ثم `INSERT`؟** طلبان في اللحظة نفسها يسألان معاً، ولا يجد أي منهما شيئاً، ويُسجل الاثنان.\n\n**ومن أين الرقم؟** من البيانات: رقم الطلب في المتجر. لا من الوقت، ولا من `$execution.id`، فتشغيل الـ workflow من جديد يغيرهما.\n\n**ورقم قديم مع بيانات أخرى؟** هذا خطأ عند المنادي. لا تتجاهله: 409.\n\nوالترويسة المعروفة لهذا الرقم اسمها `Idempotency-Key`، وتطلبها خدمات دفع كثيرة. فأرسلها أنت أيضاً حين تناديها.',
        'You recorded the order, and then the connection dropped before your answer got there. n8n has **Retry On Fail** switched on, so it sends the order again. Now you have two orders, and an angry customer.\n\nTo repeat a `GET`, a `PUT` or a `DELETE` does no harm. To repeat a `POST` does, unless you make it **idempotent**: the second time gives the result of the first.\n\n**How:** the caller sends a number that marks the order, and you make it `UNIQUE` in the table. So the database is the guard:\n\n```\nINSERT INTO orders (reference, ...) VALUES (?, ...) ON CONFLICT (reference) DO NOTHING\n```\n\nThen you look at the `rowcount`: 1 is new, so you answer 201. 0 was there, so you answer 200 with the same old order.\n\n**Why not a `SELECT` and then an `INSERT`?** Two requests at the same moment both ask, neither finds anything, and both are recorded.\n\n**Where does the number come from?** From the data: the order number in the shop. Not from the time, and not from `$execution.id`, as running the workflow again changes both.\n\n**An old number with other data?** That is a mistake of the caller. Do not pass over it: a 409.\n\nThe well-known header for this number is `Idempotency-Key`, and many payment services ask for it. So send it too, when you call them.'),
      `import sqlite3
from fastapi import FastAPI, HTTPException, Response
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

db = sqlite3.connect(":memory:", check_same_thread=False)        # day 5 does this properly
db.row_factory = sqlite3.Row
db.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, reference TEXT NOT NULL UNIQUE, customer TEXT NOT NULL, total INTEGER NOT NULL)")

class OrderIn(BaseModel):
    reference: str = Field(min_length=1, max_length=60)
    customer: str = Field(min_length=1, max_length=80)
    total: int = Field(ge=0, description="in halalas")

app = FastAPI()

@app.post("/orders", status_code=201)
def create(order: OrderIn, response: Response):
    with db:
        new = db.execute("INSERT INTO orders (reference, customer, total) VALUES (?, ?, ?) ON CONFLICT (reference) DO NOTHING",
                         (order.reference, order.customer, order.total)).rowcount == 1
    row = dict(db.execute("SELECT * FROM orders WHERE reference = ?", (order.reference,)).fetchone())
    if not new:
        if (row["customer"], row["total"]) != (order.customer, order.total):
            raise HTTPException(409, f"{order.reference} is there already, with other data")
        response.status_code = 200
    return row

client = TestClient(app)
order = {"reference": "shop-1007", "customer": "Sara", "total": 11500}
for body in (order, order, order | {"total": 99}, order | {"reference": "shop-1008"}):
    answer = client.post("/orders", json=body)
    print(answer.status_code, answer.json())
print("orders in the table:", db.execute("SELECT COUNT(*) FROM orders").fetchone()[0])`,
      B('الرد بـ 409 على التكرار نفسه. فيظن n8n أنه فشل ويوقف الـ workflow، والطلب مسجل. التكرار نجاح: 200.', 'Answering the repeat itself with a 409. n8n thinks that it failed and stops the workflow, while the order is recorded. A repeat is a success: 200.'), { run: 1 }),
    L(B('خادمك ينادي غيره', 'Your server calls others'),
      B('الـ endpoint نفسها تنادي خدمة: سعر صرف، أو شركة شحن. وكل ما تعلمته في الأسبوع 13 صحيح هنا، ويزيد: **بطء غيرك يصير بطأك**.\n\n- **`timeout` دائماً، وأقصر من مهلة من يناديك.** إن كان n8n ينتظر 30 ثانية فانتظر أنت 10.\n- **ترجم الخطأ إلى رمز يفهمه المنادي:**\n\n| ما حدث هناك | رمزك |\n|---|---|\n| انتهت المهلة | 504 |\n| لا اتصال، أو 5xx، أو جواب ليس JSON | 502 |\n| 404 عندهم على رقم أرسله المنادي | 404 |\n| 401 عندهم: مفتاحك أنت خطأ | 502، وسطر في سجلك |\n\nالأخير مهم: لو مررت 401 كما هو لظن المنادي أن **مفتاحه** خطأ.\n\n- **ولا تمرر جسم خطئهم**: قد يكون فيه عنوان داخلي أو مفتاحك.\n- **جلسة واحدة** `requests.Session()` للبرنامج كله توفر وقت فتح الاتصال.\n- وما يُطلب كثيراً ولا يتغير كل دقيقة: احفظه مع وقته.\n\n**والنداء إلى n8n نفسه** من برنامجك: عنوان الـ Webhook بعد النشر `/webhook/...`. أما `/webhook-test/...` فيعمل مرة واحدة وأنت تنظر إلى المحرر.',
        'The endpoint itself calls a service: an exchange rate, or a shipping company. All that you learned in week 13 is true here, and there is more: **when they are slow, you are slow**.\n\n- **Always a `timeout`, and a shorter one than that of your caller.** If n8n waits 30 seconds, you wait 10.\n- **Turn the error into a code that your caller understands:**\n\n| What happened there | Your code |\n|---|---|\n| The time ran out | 504 |\n| No connection, a 5xx, or an answer that is no JSON | 502 |\n| Their 404, about a number that the caller sent | 404 |\n| Their 401: your own key is wrong | 502, and a line in your log |\n\nThe last one matters: if you passed the 401 on, the caller would think that **their** key is wrong.\n\n- **Do not pass on the body of their error**: it may hold an inner address, or your key.\n- **One session**, a `requests.Session()` for the whole program, saves the time of opening a connection.\n- What is asked for often and does not change each minute: keep it, with its time.\n\n**Calling n8n itself** from your program: the address of the Webhook after publishing is `/webhook/...`. The one with `/webhook-test/...` works once, while you look at the editor.'),
      `import requests
from fastapi import Depends, FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()

def shipping():
    return requests.Session()                                    # for real: one for the whole program

@app.get("/parcels/{number}")
def parcel(number: int, session=Depends(shipping)):
    try:
        answer = session.get(f"https://shipping.example/v1/parcels/{number}", timeout=10)
        if answer.status_code == 404:
            raise HTTPException(404, f"the shipping company has no parcel {number}")
        answer.raise_for_status()
        return {"number": number, "state": answer.json()["state"]}
    except requests.Timeout:
        raise HTTPException(504, "the shipping company is too slow: try again soon") from None
    except (requests.RequestException, KeyError) as error:
        print("log:", type(error).__name__, str(error)[:60])
        raise HTTPException(502, "the shipping company does not answer as it should") from None

class Fake:
    """Stands in for the company, so the example needs no internet."""
    def get(self, url, timeout):
        number = int(url.rsplit("/", 1)[1])
        if number == 3:
            raise requests.Timeout("10 seconds")
        answer = requests.Response()
        answer.status_code = {1: 200, 2: 404, 4: 500, 5: 200, 6: 401}[number]
        answer._content = {1: b'{"state": "on the way"}', 5: b"<html>maintenance</html>"}.get(number, b"{}")
        return answer

app.dependency_overrides[shipping] = Fake
client = TestClient(app)
for number in range(1, 7):
    answer = client.get(f"/parcels/{number}")
    print(number, answer.status_code, answer.json())`,
      B('`requests.get(...)` بلا `timeout` داخل endpoint. خدمة واحدة بطيئة تشغل كل خيوط خادمك، فيتوقف عن الرد على الجميع.', '`requests.get(...)` with no `timeout` inside an endpoint. One slow service keeps all the threads of your server busy, and it stops answering everyone.'), { run: 1 })
  ],
  practice: [
    P('شغّل مثال الدفعة بـ `fastapi dev`، وفي n8n ضع عقدة فيها ثلاثة عناصر ثم HTTP Request بـ Execute Once ثم Split Out.', 'Run the batch example with `fastapi dev`, and in n8n put a node with three items, an HTTP Request with Execute Once, and a Split Out.', 'طلب واحد في نافذة الخادم، وثلاثة عناصر بعد Split Out.', 'One request in the window of the server, and three items after the Split Out.'),
    P('أزل Execute Once ونفّذ مرة أخرى.', 'Take Execute Once away, and run it again.', 'ثلاثة طلبات، وفي كل واحد العناصر الثلاثة: تسع نتائج.', 'Three requests, each with all three items: nine results.'),
    P('أرسل إلى `/reports` عنوان `$execution.resumeUrl`، وبعدها عقدة Wait على On Webhook Call والفعل POST.', 'Send `$execution.resumeUrl` to `/reports`, with a Wait node after it, set to On Webhook Call and the method POST.', 'يقف التنفيذ على Waiting، ثم يكمل وحده.', 'The execution stops at Waiting, and then goes on by itself.'),
    P('أوقف الخادم والعمل يجري في الخلفية، ثم شغّله.', 'Stop the server while a job runs in the background, and start it again.', 'ضاع العمل. ولهذا الجدول، والحد في Wait.', 'The job is lost. That is what the table and the limit in the Wait are for.'),
    P('وقّع من n8n بعقدة Crypto وأرسل الجسم Raw. ثم غيّره إلى JSON.', 'Sign in n8n with a Crypto node, and send the body as Raw. Then change it to JSON.', 'الأول 200. والثاني قد يصير 401، فالنص كُتب من جديد.', 'The first is a 200. The second may become a 401, as the text was written again.'),
    P('فعّل Retry On Fail، واجعل الـ endpoint تسجل الطلب ثم ترفع خطأً.', 'Switch on Retry On Fail, and let the endpoint record the order and then raise an error.', 'عدة صفوف لطلب واحد. أضف `reference` وأعد.', 'Several rows for one order. Add the `reference`, and repeat.')
  ],
  drills: [
    D(B('`POST /prices` تأخذ `{"items": [{"sku", "quantity"}]}` حتى 200 عنصر، وتعيد `{"results": [...]}` بالترتيب نفسه: للصالح `{"row", "ok": true, "total"}` مع الضريبة مقرباً، ولغيره `{"row", "ok": false, "problem"}` والمشكلة `unknown item` أو `wrong quantity` (ليست عدداً صحيحاً من 1 إلى 100). عنصر فاسد مهما كان شكله لا يوقف الدفعة.', '`POST /prices` takes `{"items": [{"sku", "quantity"}]}` of up to 200 items, and returns `{"results": [...]}` in the same order: for a good one `{"row", "ok": true, "total"}` with the VAT and rounded, and for the others `{"row", "ok": false, "problem"}`, where the problem is `unknown item` or `wrong quantity` (not a whole number from 1 to 100). A bad item of any shape does not stop the batch.'),
      'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\nPRICES = {"PEN": 5.5, "PAD": 12}\n\n\nclass Item(BaseModel):\n    sku: str\n    quantity: int\n\n\nclass Batch(BaseModel):\n    items: list[Item]\n\n\n@app.post("/prices")\ndef prices(batch: Batch):\n    return {"results": [{"ok": True, "total": PRICES[i.sku] * i.quantity * 1.15} for i in batch.items if i.sku in PRICES]}\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app, raise_server_exceptions=False)\na = c.post("/prices", json={"items": [{"sku": "PEN", "quantity": 2}, {"sku": "CAR", "quantity": 1}, {"sku": "PAD", "quantity": "two"}, {"sku": "PAD"}, {}, {"sku": "PAD", "quantity": 0}, {"sku": "PAD", "quantity": 101}, {"sku": ["PEN"], "quantity": 1}, {"sku": "PAD", "quantity": 1, "note": "x"}]})\nassert a.status_code == 200, a.text\nr = a.json()["results"]\nassert [x["row"] for x in r] == list(range(9)) and [x["ok"] for x in r] == [True] + [False] * 7 + [True], r\nassert r[0] == {"row": 0, "ok": True, "total": 12.65} and r[8]["total"] == 13.8, r\nassert [x.get("problem") for x in r[1:8]] == ["unknown item", "wrong quantity", "wrong quantity", "unknown item", "wrong quantity", "wrong quantity", "unknown item"], r\nassert c.post("/prices", json={"items": [{}] * 201}).status_code == 422 and c.post("/prices", json={"items": []}).json() == {"results": []}' },
      [B('`items: list[dict] = Field(max_length=200)`، وتفحص كل عنصر بيدك.', '`items: list[dict] = Field(max_length=200)`, and you check each item by hand.'), B('`isinstance(sku, str) and sku in PRICES` أولاً، ثم `type(quantity) is int and 1 <= quantity <= 100`.', 'First `isinstance(sku, str) and sku in PRICES`, and then `type(quantity) is int and 1 <= quantity <= 100`.')],
      'from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nPRICES = {"PEN": 5.5, "PAD": 12}\n\n\nclass Batch(BaseModel):\n    items: list[dict] = Field(max_length=200)\n\n\ndef total(item):\n    sku, quantity = item.get("sku"), item.get("quantity")\n    if not isinstance(sku, str) or sku not in PRICES:\n        raise ValueError("unknown item")\n    if type(quantity) is not int or not 1 <= quantity <= 100:      # type(): True is not a quantity\n        raise ValueError("wrong quantity")\n    return round(PRICES[sku] * quantity * 1.15, 2)\n\n\n@app.post("/prices")\ndef prices(batch: Batch):\n    results = []\n    for row, item in enumerate(batch.items):\n        try:\n            results.append({"row": row, "ok": True, "total": total(item)})\n        except ValueError as error:\n            results.append({"row": row, "ok": False, "problem": str(error)})\n    return {"results": results}\n'),
    D(B('اكتب `genuine(secret, raw, headers, now)`: تعيد `True` إن كانت الترويسة `X-Signature` بالصيغة `sha256=<البصمة>`، والبصمة HMAC-SHA256 للوقت ثم نقطة ثم البايتات، والوقت في `X-Timestamp` بفرق 300 ثانية على الأكثر عن `now` في أي اتجاه. أي نقص أو نص غريب يعيد `False` ولا يرفع خطأً. و`headers` قاموس.', 'Write `genuine(secret, raw, headers, now)`: it returns `True` if the header `X-Signature` has the shape `sha256=<fingerprint>`, the fingerprint is the HMAC-SHA256 of the time, a dot and the bytes, and the time in `X-Timestamp` is at most 300 seconds away from `now`, either way. Anything that is missing or strange returns `False`, and raises no error. `headers` is a dictionary.'),
      'import hashlib\nimport hmac\n\n\ndef genuine(secret, raw, headers, now):\n    signature = hmac.new(secret, raw, hashlib.sha256).hexdigest()\n    return headers["X-Signature"] == signature\n',
      { test: 'import hashlib as H, hmac as M\nkey, raw = b"demo", \'{"n": 1,  "c": "سارة"}\'.encode()\ndef made(stamp, body=raw, k=key):\n    return {"X-Timestamp": str(stamp), "X-Signature": "sha256=" + M.new(k, str(stamp).encode() + b"." + body, H.sha256).hexdigest()}\nassert genuine(key, raw, made(1000), 1000) is True and genuine(key, raw, made(1000), 1300) is True and genuine(key, raw, made(1000), 700) is True\nassert genuine(key, raw, made(1000), 1301) is False and genuine(key, raw, made(1000), 699) is False\nassert genuine(key, raw + b" ", made(1000), 1000) is False and genuine(key, raw, made(1000, k=b"other"), 1000) is False\nassert genuine(key, raw, made(1000) | {"X-Timestamp": "1001"}, 1000) is False\nfor wrong in ({}, {"X-Timestamp": "1000"}, {"X-Signature": made(1000)["X-Signature"]}, made(1000) | {"X-Signature": made(1000)["X-Signature"][7:]}, made("soon"), made("١٠٠٠"), made(1000) | {"X-Signature": "sha256=سارة"}, made("")):\n    assert genuine(key, raw, wrong, 1000) is False, wrong' },
      [B('`stamp.isascii() and stamp.isdigit()` قبل `int(stamp)`.', '`stamp.isascii() and stamp.isdigit()` before `int(stamp)`.'), B('قارن بايتات: `hmac.compare_digest(wanted.encode(), given.encode())`.', 'Compare bytes: `hmac.compare_digest(wanted.encode(), given.encode())`.')],
      'import hashlib\nimport hmac\n\n\ndef genuine(secret, raw, headers, now):\n    stamp, given = headers.get("X-Timestamp", ""), headers.get("X-Signature", "")\n    if not (stamp.isascii() and stamp.isdigit() and len(stamp) < 12) or abs(now - int(stamp)) > 300:\n        return False\n    wanted = "sha256=" + hmac.new(secret, stamp.encode() + b"." + raw, hashlib.sha256).hexdigest()\n    return hmac.compare_digest(wanted.encode(), given.encode())\n'),
    D(B('`POST /payments` تأخذ `amount` (من 1) وترويسة `Idempotency-Key` لازمة (من 8 إلى 80 حرفاً)، وتنادي `charge(amount)` **مرة واحدة** لكل مفتاح. الأولى 201 و`{"id", "amount"}`، والتكرار 200 والجواب نفسه، ومبلغ آخر بالمفتاح نفسه 409. وإن رفعت `charge` خطأً فالرمز 502، والمفتاح يصلح لمحاولة جديدة.', '`POST /payments` takes an `amount` (from 1) and a header `Idempotency-Key` that is needed (8 to 80 letters), and calls `charge(amount)` **once** for each key. The first is a 201 with `{"id", "amount"}`, a repeat is a 200 with the same answer, and another amount with the same key is a 409. If `charge` raises an error the code is 502, and the key can be used for a new try.'),
      'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\ncharged = []\n\n\ndef charge(amount):\n    if amount == 666:\n        raise ConnectionError("the bank does not answer")\n    charged.append(amount)\n    return len(charged)\n\n\nclass Payment(BaseModel):\n    amount: int\n\n\n@app.post("/payments")\ndef pay(payment: Payment):\n    return {"id": charge(payment.amount), "amount": payment.amount}\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app, raise_server_exceptions=False)\ndef pay_it(amount, key):\n    a = c.post("/payments", json={"amount": amount}, headers={"Idempotency-Key": key} if key else {})\n    return a.status_code, a.json()\nassert pay_it(100, "order-1007") == (201, {"id": 1, "amount": 100}), pay_it(100, "order-1007")\nassert pay_it(100, "order-1007") == (200, {"id": 1, "amount": 100}) and charged == [100], charged\nassert pay_it(200, "order-1007")[0] == 409 and charged == [100]\nassert pay_it(100, "order-1008") == (201, {"id": 2, "amount": 100})\nassert pay_it(100, None)[0] == 422 and pay_it(100, "short")[0] == 422 and pay_it(0, "order-1009")[0] == 422\nassert pay_it(666, "order-1010")[0] == 502 and charged == [100, 100]\nassert pay_it(5, "order-1010") == (201, {"id": 3, "amount": 5}), "the key works again after a failure"' },
      [B('قاموس `DONE[key] = {"id", "amount"}`، يُكتب **بعد** نجاح `charge`.', 'A dictionary `DONE[key] = {"id", "amount"}`, written **after** `charge` worked.'), B('`idempotency_key: Annotated[str, Header(min_length=8, max_length=80)]`، و`response.status_code = 200` للتكرار.', '`idempotency_key: Annotated[str, Header(min_length=8, max_length=80)]`, and `response.status_code = 200` for a repeat.')],
      'from threading import Lock\nfrom typing import Annotated\n\nfrom fastapi import FastAPI, Header, HTTPException, Response\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\ncharged = []\nDONE, one_at_a_time = {}, Lock()          # for real: a table with a UNIQUE key\n\n\ndef charge(amount):\n    if amount == 666:\n        raise ConnectionError("the bank does not answer")\n    charged.append(amount)\n    return len(charged)\n\n\nclass Payment(BaseModel):\n    amount: int = Field(ge=1)\n\n\n@app.post("/payments", status_code=201)\ndef pay(payment: Payment, response: Response, idempotency_key: Annotated[str, Header(min_length=8, max_length=80)]):\n    with one_at_a_time:\n        if idempotency_key in DONE:\n            old = DONE[idempotency_key]\n            if old["amount"] != payment.amount:\n                raise HTTPException(409, "this key was used for another amount")\n            response.status_code = 200\n            return old\n        try:\n            DONE[idempotency_key] = {"id": charge(payment.amount), "amount": payment.amount}\n        except ConnectionError:\n            raise HTTPException(502, "the bank does not answer: try again") from None\n        return DONE[idempotency_key]\n'),
    D(B('اكتب `call_back(url, body, post, sleep)`: تنادي `post(url, body)` التي تعيد رمز الحالة أو ترفع `ConnectionError`. تعيد `True` عند 2xx. وتعيد المحاولة حتى 5 مرات عند 409 و429 و5xx وانقطاع الاتصال، وتنام بينها 0.5 ثم 1 ثم 2 ثم 4. وأي رمز آخر (404 مثلاً) يعيد `False` فوراً. ولا تنام بعد المحاولة الأخيرة.', 'Write `call_back(url, body, post, sleep)`: it calls `post(url, body)`, which returns a status code or raises a `ConnectionError`. It returns `True` on a 2xx. It tries up to 5 times on a 409, a 429, a 5xx and a lost connection, and sleeps 0.5, 1, 2 and 4 in between. Any other code (a 404, for one) returns `False` at once. It does not sleep after the last try.'),
      'def call_back(url, body, post, sleep):\n    while post(url, body) != 200:\n        sleep(1)\n    return True\n',
      { test: 'def run(*answers):\n    todo, slept, seen = list(answers), [], []\n    def post(url, body):\n        seen.append((url, body))\n        a = todo.pop(0)\n        if a is None:\n            raise ConnectionError("no")\n        return a\n    r = call_back("http://n8n/1", {"a": 1}, post, slept.append)\n    assert all(s == ("http://n8n/1", {"a": 1}) for s in seen)\n    return r, slept, len(seen)\nassert run(200) == (True, [], 1)\nassert run(204) == (True, [], 1)\nassert run(409, 200) == (True, [0.5], 2), run(409, 200)\nassert run(None, 503, 429, 200) == (True, [0.5, 1, 2], 4)\nassert run(404, 200) == (False, [], 1) and run(401) == (False, [], 1)\nassert run(409, 409, 409, 409, 409, 200) == (False, [0.5, 1, 2, 4], 5)\nassert run(None, None, None, None, None) == (False, [0.5, 1, 2, 4], 5)' },
      [B('`for wait in (0.5, 1, 2, 4, None):` خمس محاولات، والأخيرة بلا نوم.', '`for wait in (0.5, 1, 2, 4, None):` is five tries, and the last has no sleep.'), B('ضع رمزاً مثل 503 حين يرتفع `ConnectionError`، فيبقى الفحص واحداً.', 'Use a code like 503 when a `ConnectionError` goes up, so there is only one check.')],
      'def call_back(url, body, post, sleep):\n    for wait in (0.5, 1, 2, 4, None):\n        try:\n            code = post(url, body)\n        except ConnectionError:\n            code = 503\n        if 200 <= code < 300:\n            return True\n        if code not in (409, 429) and code < 500:\n            return False\n        if wait is not None:\n            sleep(wait)\n    return False\n'),
    D(B('`GET /convert?amount=&to=` تنادي `rates()` التي تعيد قاموساً مثل `{"USD": 0.27}`، أو ترفع `TimeoutError` أو `ConnectionError`. تعيد `{"amount", "to", "result"}` مقرباً إلى خانتين. عملة ليست في القاموس 404، وانتهاء المهلة 504، وانقطاع أو جواب ليس قاموساً أو سعر ليس رقماً أكبر من صفر 502. ونص الخطأ الداخلي لا يخرج.', '`GET /convert?amount=&to=` calls `rates()`, which returns a dictionary like `{"USD": 0.27}`, or raises a `TimeoutError` or a `ConnectionError`. It returns `{"amount", "to", "result"}`, rounded to two places. A currency that is not in the dictionary is a 404, a time that ran out is a 504, and a lost connection, an answer that is no dictionary, or a rate that is not a number above zero is a 502. The text of the inner error does not go out.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\n\n\ndef rates():\n    return {"USD": 0.27, "EUR": 0.25}\n\n\n@app.get("/convert")\ndef convert(amount: float, to: str):\n    return {"amount": amount, "to": to, "result": amount * rates()[to]}\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app, raise_server_exceptions=False)\nask = lambda to="USD", amount="100": c.get("/convert", params={"amount": amount, "to": to})\nassert ask().json() == {"amount": 100, "to": "USD", "result": 27.0}, ask().text\nassert ask(amount="9.99").json()["result"] == 2.7 and ask("KWD").status_code == 404 and ask(amount="0").status_code == 422\ndef fail(error):\n    def f():\n        raise error\n    return f\nfor wrong, code in ((fail(TimeoutError("host 10.0.0.5")), 504), (fail(ConnectionError("host 10.0.0.5")), 502), (lambda: ["USD"], 502), (lambda: None, 502), (lambda: {"USD": "0.27"}, 502), (lambda: {"USD": 0}, 502), (lambda: {"USD": None}, 502)):\n    rates = wrong\n    a = ask()\n    assert a.status_code == code and "10.0.0.5" not in a.text and "detail" in a.json(), (code, a.status_code, a.text)' },
      [B('ابدأ بـ `except TimeoutError` قبل `except ConnectionError`، ثم افحص `isinstance(table, dict)`.', 'Start with `except TimeoutError`, before `except ConnectionError`, and then check `isinstance(table, dict)`.'), B('404 حين لا تكون العملة في القاموس، و502 حين تكون وسعرها فاسد.', 'A 404 when the currency is not in the dictionary, and a 502 when it is there with a bad rate.')],
      'from typing import Annotated\n\nfrom fastapi import FastAPI, HTTPException, Query\n\napp = FastAPI()\n\n\ndef rates():\n    return {"USD": 0.27, "EUR": 0.25}\n\n\n@app.get("/convert")\ndef convert(amount: Annotated[float, Query(gt=0, le=1_000_000_000)], to: Annotated[str, Query(max_length=10)]):\n    try:\n        table = rates()\n    except TimeoutError:\n        raise HTTPException(504, "the rates service is too slow: try again soon") from None\n    except ConnectionError:\n        raise HTTPException(502, "the rates service does not answer") from None\n    if not isinstance(table, dict):\n        raise HTTPException(502, "the rates service sent something else")\n    if to not in table:\n        raise HTTPException(404, f"no rate for {to}")\n    rate = table[to]\n    if type(rate) not in (int, float) or not rate > 0:\n        raise HTTPException(502, "the rates service sent a bad rate")\n    return {"amount": amount, "to": to, "result": round(amount * rate, 2)}\n')
  ],
  code: [
    C(B('عقد n8n لهذا الدرس: دفعة، ثم عمل طويل، ثم انتظار', 'The n8n nodes of this lesson: a batch, a long job, and a wait'), `HTTP Request  "Clean contacts"            Settings: Execute Once = on, Retry On Fail = on
  POST http://127.0.0.1:8000/contacts/clean        Body: JSON, Using JSON
  {{ JSON.stringify({ items: $input.all().map(i => i.json) }) }}
      |
Split Out     Field To Split Out: results
      |
IF            {{ $json.ok }} is true
      |
HTTP Request  "Order the report"          Settings: Execute Once = on
  POST http://127.0.0.1:8000/reports
  {{ JSON.stringify({ month: "2027-01", callback_url: $execution.resumeUrl }) }}
      |
Wait          Resume: On Webhook Call     HTTP Method: POST
              Limit Wait Time: on, 30 minutes      <- if the server was restarted, nobody calls
      |
IF            {{ $json.body?.state }} is equal to done
      |  no: a message to you, with {{ $('Order the report').first().json.job }}`, { show: 1 }),
    C(B('سجل أعمال في جدول: لا يضيع مع إعادة التشغيل', 'A table of jobs: a restart does not lose them'), `import secrets
import sqlite3
import time

class Jobs:
    def __init__(self, path):
        self.path = path
        with self.open() as db:
            db.execute("CREATE TABLE IF NOT EXISTS jobs (id TEXT PRIMARY KEY, name TEXT NOT NULL, state TEXT NOT NULL, changed REAL NOT NULL)")
            lost = db.execute("UPDATE jobs SET state = 'lost', changed = ? WHERE state = 'working'", (time.time(),)).rowcount
        db.close()
        self.lost = lost                         # work that a restart cut off: run it again, or tell someone

    def open(self):
        return sqlite3.connect(self.path, timeout=10)

    def write(self, sql, values):
        db = self.open()
        try:
            with db:
                db.execute(sql, values)
        finally:
            db.close()

    def start(self, name):
        job = secrets.token_hex(4)
        self.write("INSERT INTO jobs VALUES (?, ?, 'working', ?)", (job, name, time.time()))
        return job

    def end(self, job, state):
        self.write("UPDATE jobs SET state = ?, changed = ? WHERE id = ?", (state, time.time(), job))

    def state(self, job):
        db = self.open()
        try:
            row = db.execute("SELECT state FROM jobs WHERE id = ?", (job,)).fetchone()
        finally:
            db.close()
        return row and row[0]

jobs = Jobs("jobs-demo.db")
first, second = jobs.start("report 2027-01"), jobs.start("report 2027-02")
jobs.end(first, "done")
print(jobs.state(first), jobs.state(second), jobs.state("nothing"))

jobs = Jobs("jobs-demo.db")                      # as if the server had started again
print("cut off:", jobs.lost > 0, "|", jobs.state(first), jobs.state(second))`)
  ],
  words: [
    W('callback', 'نداء يأتيك حين ينتهي العمل', 'a call that comes to you when the work is done', 'The callback tells n8n that the report is ready.'),
    W('to pretend', 'يتظاهر', 'to act as if something were true', 'A stranger may pretend to be the shop.'),
    W('lenient', 'متساهل', 'not strict', 'The model is lenient, and the function is strict.'),
    W('to tamper with', 'يعبث بـ', 'to change something without permission', 'The signature shows that nobody tampered with the body.'),
    W('fingerprint', 'بصمة', 'a short value that marks one thing only', 'One more space changes the whole fingerprint.'),
    W('gateway', 'بوابة: خادم بينك وبين خادم آخر', 'a server between you and another one', 'A 502 is a bad gateway.')
  ],
  read: [
    R('FastAPI: Background Tasks', 'https://fastapi.tiangolo.com/tutorial/background-tasks/', 'وآخر الصفحة: متى تحتاج إلى أداة أكبر.', 'And the end of the page: when you need a larger tool.'),
    R('n8n: Wait node', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/', 'اقرأ قسم On Webhook Call.', 'Read the section On Webhook Call.')
  ],
  challenge: B('خذ workflow عندك فيه Code node طويلة، وانقلها إلى endpoint لها دفعة ونتيجة لكل عنصر. ثم أوقف الخادم في منتصف التنفيذ: ماذا يرى من يستلم الـ workflow بعدك؟',
    'Take a workflow of yours with a long Code node, and move it into an endpoint with a batch and a result for each item. Then stop the server in the middle of a run: what does the person who takes over the workflow see?'),
  quiz: [
    Q(B('300 عنصر تدخل عقدة HTTP Request بلا أي ضبط. كم طلباً يصل إلى خادمك؟', '300 items go into an HTTP Request node with nothing set. How many requests get to your server?'), ['300', '1', '30', '3'], B('العقدة تعمل مرة لكل عنصر. و`Execute Once` مع `$input.all()` تجمعها في طلب واحد.', 'The node runs once for each item. `Execute Once` with `$input.all()` puts them into one request.')),
    Q(B('دفعة من 500 فيها هاتف واحد خاطئ. ما أفضل جواب؟', 'A batch of 500 has one wrong phone number. What is the best answer?'), [B('200، ولكل عنصر `ok` خاص به', 'A 200, with an `ok` for each item'), B('422 حتى يُصلح العنصر الفاسد', 'A 422, until the bad item is repaired'), B('200، وفيها 499 عنصراً صالحاً', 'A 200, with the 499 good items'), B('500 ونص الخطأ في السجل', 'A 500, with the error in the log')], B('الصالح يمضي في طريقه، والفاسد معروف برقمه وسببه فتصلحه.', 'The good ones go on, and the bad one is known, with its number and its reason.')),
    Q(B('عمل ينتهي في جزء من الثانية ينادي `resumeUrl`، فيرد n8n بـ 409. لماذا؟', 'A job that ends in a fraction of a second calls the `resumeUrl`, and n8n answers with a 409. Why?'), [B('لم يصل التنفيذ إلى Wait بعد', 'The execution is not at the Wait yet'), B('التوقيع في الرابط خاطئ', 'The signature in the link is wrong'), B('انتهى وقت الانتظار في Wait', 'The waiting time of the Wait is over'), B('الـ workflow غير منشور', 'The workflow is not published')], B('التنفيذ ما زال يعمل. أعد المحاولة بعد نصف ثانية فينجح.', 'The execution is still running. Try again after half a second, and it works.')),
    Q(B('لماذا تفحص `callback_url` قبل أن تناديه؟', 'Why do you check the `callback_url` before you call it?'), [B('كي لا ينادي خادمك عناوين داخل شبكتك لغريب', 'So that your server calls no inner addresses for a stranger'), B('كي لا يكون الرابط أطول من اللازم للسجل', 'So that the link is not too long for the log'), B('لأن n8n يرفض الروابط التي فيها توقيع', 'Because n8n refuses links with a signature in them'), B('لأن `requests` لا تقبل `localhost`', 'Because `requests` does not take `localhost`')], B('الخادم يصل إلى ما لا يصل إليه الغريب من الخارج. فلا تناد إلا عنواناً تعرفه.', 'The server can get to what a stranger cannot reach from outside. So call only an address that you know.')),
    Q(B('كيف تحسب التوقيع لتقارنه بما أرسله المتجر؟', 'How do you work out the signature, to compare it with that of the shop?'), [B('على `await request.body()` كما وصل', 'On `await request.body()`, as it came'), B('على `json.dumps(order)` بعد قراءته', 'On `json.dumps(order)`, after reading it'), B('على رقم الطلب والمبلغ فقط', 'On only the order number and the amount'), B('على النموذج بعد فحص Pydantic', 'On the model, after the check of Pydantic')], B('أي إعادة كتابة تغير مسافة أو ترتيباً، فتتغير البصمة كلها.', 'Writing it again changes a space or the order, and with it the whole fingerprint.')),
    Q(B('الطلب نفسه وصل ثانية بسبب Retry On Fail، وهو مسجل. بماذا ترد؟', 'The same order comes again, because of Retry On Fail, and it is recorded. What do you answer?'), [B('200 والطلب المسجل نفسه', 'A 200, with the recorded order'), B('409 لأن الطلب موجود', 'A 409, as the order is there'), B('201 وطلب جديد برقم آخر', 'A 201, with a new order and number'), B('404 حتى يتوقف عن المحاولة', 'A 404, so that it stops trying')], B('المنادي يريد أن يُسجل الطلب، وهو مسجل. فهذا نجاح.', 'The caller wants the order to be recorded, and it is. So this is a success.')),
    T(B('الخدمة التي تناديها لم ترد في الوقت. أي رمز تعيده أنت؟', 'The service that you call did not answer in time. Which code do you return?'), ['504'], B('504 لانتهاء المهلة، و502 لجواب فاسد أو انقطاع. وكلاهما يقول: ليست غلطتك، أعد بعد قليل.', 'A 504 is for a time that ran out, and a 502 for a bad answer or a lost connection. Both say: not your fault, try again soon.')),
    T(B('في Expression ترسلها إلى برنامجك: ما اسم الرابط الذي يكمل عقدة Wait؟', 'In an expression that you send to your program: what is the name of the link that goes on from a Wait node?'), ['$execution.resumeUrl', '{{ $execution.resumeUrl }}', 'execution.resumeUrl', '{{$execution.resumeUrl}}'], B('رابط خاص بهذا التنفيذ، وفيه توقيع. فعامله كأنه سر.', 'It is a link for this one execution, with a signature in it. So treat it as a secret.')),
    O(B('رتّب رحلة تقرير طويل.', 'Put the journey of a long report in order.'), [B('يرسل n8n الشهر و`resumeUrl`', 'n8n sends the month and the `resumeUrl`'), B('يفحص برنامجك العنوان', 'Your program checks the address'), B('يرد 202 ورقم العمل', 'It answers with a 202 and the job number'), B('يقف n8n عند Wait', 'n8n stops at the Wait'), B('ينتهي التقرير في الخلفية', 'The report is finished in the background'), B('ينادي برنامجك الرابط', 'Your program calls the link'), B('يكمل الـ workflow بالنتيجة', 'The workflow goes on with the result')], B('لا أحد ينتظر واتصال مفتوح، ومع ذلك لا تضيع النتيجة.', 'Nobody waits with an open connection, and still the result is not lost.'))
  ]
};
