// Python week 21, day 1 — a first API: what it is for, path and query values, running it, methods and status codes, and an old function behind an address.
// Checked 2026-12-30 with FastAPI 0.165.0 and TestClient on Python 3.14.10; the server was run with uvicorn 0.54. `fastapi dev` is as its documentation says: the fastapi-cli package was not installed here.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أول API', 'A first API'),
  goal: B('تضع دالة بايثون خلف عنوان، فيناديها أي برنامج، وتجربها من صفحة التوثيق التي تُصنع وحدها.',
    'You put a Python function behind an address, so that any program can call it, and try it from the documentation page that makes itself.'),
  learn: [
    L(B('لماذا API؟', 'Why an API?'),
      B('سكربتك يعمل على جهازك، وحين تشغله أنت. أما n8n وصفحة الويب وبرنامج زميلك فلا يستطيعون استيراد ملف بايثون. لكنهم كلهم يعرفون HTTP (الأسبوع 13): يرسلون طلباً إلى عنوان، ويأخذون JSON.\n\n**API تضع دوالك خلف عناوين.** كنت في الأسبوع 13 من يطلب، واليوم أنت من يجيب.\n\nو**FastAPI** مكتبة بايثون لهذا. تكتب دالة عادية، وفوقها سطر يقول أي عنوان يناديها:\n\n```\napp = FastAPI()\n\n@app.get("/vat")\ndef vat(amount: float):\n    return {"vat": amount * 0.15}\n```\n\n- `@app.get("/vat")` **مزخرف**: يسجل الدالة تحت هذه الطريقة وهذا المسار. (كيف يُكتب واحد؟ في الأسبوع 25.)\n- القاموس الذي تعيده يصير JSON وحده.\n- العنوان والطريقة معاً اسمهما **endpoint**.\n\n**ولا تحتاج إلى خادم لتجرب.** `TestClient` ينادي التطبيق مباشرة داخل البرنامج، وبه تعمل أمثلة هذا الأسبوع في الصفحة.',
        'Your script runs on your computer, when you start it. n8n, a web page and a colleague’s program cannot import a Python file. But all of them know HTTP (week 13): they send a request to an address, and take JSON.\n\n**An API puts your functions behind addresses.** In week 13 you were the one who asks, and today you are the one who answers.\n\n**FastAPI** is a Python library for this. You write an ordinary function, and above it a line that says which address calls it:\n\n```\napp = FastAPI()\n\n@app.get("/vat")\ndef vat(amount: float):\n    return {"vat": amount * 0.15}\n```\n\n- `@app.get("/vat")` is a **decorator**: it registers the function under this method and this path. (How do you write one? In week 25.)\n- The dictionary that you return becomes JSON by itself.\n- The path and the method together are called an **endpoint**.\n\n**You need no server to try it.** `TestClient` calls the app directly inside the program, and that is how this week’s examples run in the page.'),
      `from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI(title="Shop tools")

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/vat")
def vat(amount: float):
    tax = round(amount * 0.15, 2)
    return {"amount": amount, "vat": tax, "total": round(amount + tax, 2)}

client = TestClient(app)                             # the caller: in real life n8n, a page or a script
answer = client.get("/vat", params={"amount": 200})
print(answer.status_code, answer.json())
print(answer.headers["content-type"])
print(client.get("/health").json())
print(client.get("/wat").status_code, client.get("/wat").json())`,
      B('`print` بدل `return` في الدالة. يظهر الرقم في نافذة الخادم، والمنادي يأخذ `null`.', 'A `print` in place of the `return`. The number shows in the window of the server, and the caller gets `null`.'), { run: 1 }),
    L(B('المسار والاستعلام', 'The path and the query'),
      B('القيم تأتي من مكانين في العنوان `/orders/1007?lang=ar&limit=5`:\n\n- **المسار** `1007`: أي شيء تريد. تكتبه في المزخرف بين قوسين: `"/orders/{order_id}"`.\n- **الاستعلام** بعد `?`: كيف تريده. وكل متغير في الدالة **ليس في المسار** يُعد استعلاماً.\n\nو**النوع يعمل.** في العنوان كل شيء نص، و`order_id: int` تحوله. وإن لم يصلح النص عاد الرمز **422** مع مكان الخطأ، ودالتك لا تُنادى أصلاً.\n\n- `limit: int = 10` لها قيمة افتراضية، فهي اختيارية.\n- `city: str | None = None` قد لا تأتي.\n- وحدود القيمة بـ `Annotated`:\n\n```\nfrom typing import Annotated\nfrom fastapi import Query\n\nlimit: Annotated[int, Query(ge=1, le=100)] = 10\n```\n\nو`ge` أكبر أو يساوي، و`le` أصغر أو يساوي. **وكل قائمة تعيدها لها حد أعلى**، وإلا طلب أحدهم مليون صف.\n\nو`Annotated` تقول: النوع `int`، ومعه ملاحظة لمن يفهمها. وFastAPI تفهمها.',
        'Values come from two places in the address `/orders/1007?lang=ar&limit=5`:\n\n- **The path**, `1007`: which thing you want. You write it in the decorator in braces: `"/orders/{order_id}"`.\n- **The query**, after the `?`: how you want it. Each parameter of the function that is **not in the path** is taken as a query.\n\n**The type does work.** In an address all is text, and `order_id: int` turns it into a number. If the text does not fit, the code **422** comes back with the place of the mistake, and your function is not even called.\n\n- `limit: int = 10` has a default, so it is optional.\n- `city: str | None = None` may not come.\n- The limits of a value go into `Annotated`:\n\n```\nfrom typing import Annotated\nfrom fastapi import Query\n\nlimit: Annotated[int, Query(ge=1, le=100)] = 10\n```\n\n`ge` is greater or equal, and `le` is less or equal. **Each list that you return has an upper limit**, or somebody asks for a million rows.\n\n`Annotated` says: the type is `int`, and here is a note for whoever understands it. FastAPI does.'),
      `from typing import Annotated
from fastapi import FastAPI, Query
from fastapi.testclient import TestClient

app = FastAPI()
ORDERS = [{"id": 1000 + n, "city": ["Riyadh", "Jeddah"][n % 2], "total": n * 50} for n in range(1, 31)]

@app.get("/orders")
def orders(city: str | None = None, limit: Annotated[int, Query(ge=1, le=100)] = 3):
    found = [order for order in ORDERS if city is None or order["city"] == city]
    return {"count": len(found), "orders": found[:limit]}

@app.get("/orders/{order_id}/total")
def total(order_id: int):
    return next(order["total"] for order in ORDERS if order["id"] == order_id)

client = TestClient(app)
print(client.get("/orders?city=Jeddah&limit=2").json())
print(client.get("/orders/1007/total").json())
for path in ("/orders?limit=1000", "/orders/last/total"):
    answer = client.get(path)
    mistake = answer.json()["detail"][0]
    print(answer.status_code, mistake["loc"], mistake["msg"])`,
      B('`limit: int = 10` بلا حد أعلى. يعمل سنة، ثم يطلب برنامج `limit=9999999` فيمتلئ الخادم.', '`limit: int = 10` with no upper limit. It works for a year, and then a program asks for `limit=9999999`, and the server fills up.'), { run: 1 }),
    L(B('تشغيل الخادم وصفحة التوثيق', 'Running the server, and the documentation page'),
      B('الآن على جهازك. في مجلد المشروع وبيئته (الأسبوع السابع):\n\n```\npython -m pip install "fastapi[standard]"\nfastapi dev main.py\n```\n\nوفي المتصفح:\n\n- `http://127.0.0.1:8000/vat?amount=200` يعطيك الجواب.\n- **`http://127.0.0.1:8000/docs`** صفحة فيها كل عناوينك، تضغط Try it out وتجربها. صُنعت من أسماء دوالك وأنواعها.\n- `/openapi.json` الوصف نفسه لبرنامج آخر.\n\n`fastapi dev` للتطوير: يعيد التشغيل كلما حفظت. و`fastapi run` للخادم الحقيقي. وتحتهما برنامج اسمه **Uvicorn** هو الذي يستقبل الطلبات، وتستطيع أن تشغله وحده: `uvicorn main:app --reload`، أي المتغير `app` في الملف `main.py`.\n\n**`127.0.0.1` جهازك وحده.** لا يصل إليه أحد من الشبكة. و`0.0.0.0` يفتح الباب لكل من يصل إلى جهازك، فلا تستعمله قبل المفتاح (اليوم الثالث).\n\nوالنافذة تبقى مشغولة ما دام الخادم يعمل. افتح أخرى للطلبات، و`Ctrl+C` توقفه.',
        'Now on your own computer. In the folder of the project, with its environment (week 7):\n\n```\npython -m pip install "fastapi[standard]"\nfastapi dev main.py\n```\n\nIn the browser:\n\n- `http://127.0.0.1:8000/vat?amount=200` gives you the answer.\n- **`http://127.0.0.1:8000/docs`** is a page with all of your addresses: press Try it out, and try them. It was made from the names and types of your functions.\n- `/openapi.json` is the same description, for another program.\n\n`fastapi dev` is for writing: it starts again each time you save. `fastapi run` is for the real server. Under both is a program named **Uvicorn** that takes the requests, and you can run it by itself: `uvicorn main:app --reload`, which means the variable `app` in the file `main.py`.\n\n**`127.0.0.1` is your computer alone.** Nobody on the network gets to it. `0.0.0.0` opens the door to everybody who can reach your computer, so do not use it before there is a key (day 3).\n\nThe window stays busy as long as the server runs. Open another for the requests, and stop it with `Ctrl+C`.'),
      `from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI(title="Shop tools", version="1.0")

@app.get("/vat", tags=["money"])
def vat(amount: float, rate: float = 0.15):
    """The VAT of an amount before tax. This text shows on the page /docs."""
    return {"vat": round(amount * rate, 2)}

about = TestClient(app).get("/openapi.json").json()       # what /docs is made from
print(about["info"])
for path, methods in about["paths"].items():
    for method, info in methods.items():
        print(method.upper(), path, "|", info["description"])
        for value in info["parameters"]:
            print("  ", value["name"], value["in"], "needed" if value["required"] else f"default {value['schema']['default']}")`,
      B('ملف مشروعك اسمه `fastapi.py`. فيستورد `from fastapi import FastAPI` ملفك أنت، ويقول إن الاسم غير موجود.', 'Your own file is named `fastapi.py`. So `from fastapi import FastAPI` imports your file, and says that there is no such name.'), { run: 1 }),
    L(B('الطريقة والرمز والترتيب', 'The method, the code and the order'),
      B('**الطريقة تقول ماذا تفعل بالشيء:**\n\n- `GET` تقرأ، ولا تغير شيئاً أبداً. فالمتصفحات والبرامج تعيدها كما تشاء.\n- `POST` تنشئ أو تنفذ عملاً. تعيد **201** حين تنشئ.\n- `PATCH` تعدل جزءاً، و`PUT` تستبدل كله.\n- `DELETE` تحذف، وتعيد عادة **204** بلا نص.\n\nوالعنوان **اسم لا فعل**: `POST /orders`، لا `/createOrder`.\n\n```\n@app.post("/orders", status_code=201)\n```\n\n**والشيء غير الموجود:** ارفع `HTTPException(404, "...")`، ولا تُعد `None` مع 200. البرنامج المنادي ينظر إلى الرمز أولاً.\n\n**والترتيب مهم.** FastAPI تجرب المسارات بترتيب كتابتها. فاكتب `/orders/latest` **قبل** `/orders/{order_id}`، وإلا ظُن `latest` رقماً، وجاءت 422.\n\nوالقائمة في الذاكرة هنا للتعلم وحده: تضيع مع كل تشغيل. وقاعدة البيانات في اليوم الخامس.',
        '**The method says what you do with the thing:**\n\n- `GET` reads, and never changes anything. So browsers and programs repeat it as they like.\n- `POST` creates, or carries out some work. It returns **201** when it created something.\n- `PATCH` changes a part, and `PUT` replaces the whole.\n- `DELETE` removes, and usually returns a **204** with no text.\n\nThe address is **a noun and not a verb**: `POST /orders`, and not `/createOrder`.\n\n```\n@app.post("/orders", status_code=201)\n```\n\n**For a thing that is not there:** raise `HTTPException(404, "...")`, and do not return a `None` with a 200. The calling program looks at the code first.\n\n**The order matters.** FastAPI tries the paths in the order that you wrote them. So write `/orders/latest` **before** `/orders/{order_id}`, or `latest` is taken for a number, and a 422 comes.\n\nThe list in memory here is only for learning: it is lost at each start. The database comes on day 5.'),
      `from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()
notes = {1: "call Sara"}

@app.get("/notes/latest")                            # before the one with braces
def latest():
    return {"id": max(notes), "text": notes[max(notes)]}

@app.get("/notes/{note_id}")
def one(note_id: int):
    if note_id not in notes:
        raise HTTPException(404, f"there is no note {note_id}")
    return {"id": note_id, "text": notes[note_id]}

@app.post("/notes", status_code=201)
def add(text: str):
    notes[max(notes, default=0) + 1] = text
    return latest()

@app.delete("/notes/{note_id}", status_code=204)
def remove(note_id: int):
    if notes.pop(note_id, None) is None:
        raise HTTPException(404, f"there is no note {note_id}")

client = TestClient(app)
for method, path in (("POST", "/notes?text=buy paper"), ("GET", "/notes/latest"), ("DELETE", "/notes/1"), ("DELETE", "/notes/1"), ("GET", "/notes/1"), ("PUT", "/notes")):
    answer = client.request(method, path)
    print(f"{method:<7}{path:<24}{answer.status_code}  {answer.text}")`,
      B('`GET /orders/5/delete`. برنامج يزور الروابط كلها ليفحصها، فيحذف طلباتك واحداً واحداً.', '`GET /orders/5/delete`. A program that visits all links to check them deletes your orders one by one.'), { run: 1 }),
    L(B('دالة قديمة خلف عنوان', 'An old function behind an address'),
      B('لا تكتب العمل داخل الـ endpoint. **الدالة القديمة تبقى كما هي** في ملفها مع اختباراتها، والـ endpoint طبقة رقيقة:\n\n1. تأخذ القيم من الطلب.\n2. تنادي الدالة.\n3. تحول الخطأ المتوقع إلى رمز واضح.\n\n```\nfrom clean import clean_phone\n\n@app.get("/clean/phone")\ndef phone(raw: str):\n    try:\n        return {"phone": clean_phone(raw)}\n    except ValueError as error:\n        raise HTTPException(422, str(error))\n```\n\nفتبقى `clean_phone` صالحة لسكربت، ولجدول، ولاختبار بلا HTTP.\n\n**والخادم ليس سكربتاً يبدأ وينتهي.** يبقى أياماً ويخدم كثيرين معاً. فمتغير عام مثل `current_customer` يختلط بين طلبين. كل ما يخص الطلب يأتي في الطلب، وما يبقى يذهب إلى قاعدة بيانات.\n\nواقرأ الملفات الثابتة (قائمة أسعار) مرة عند البداية، لا في كل طلب.',
        'Do not write the work inside the endpoint. **The old function stays as it is**, in its file and with its tests, and the endpoint is a thin layer:\n\n1. It takes the values from the request.\n2. It calls the function.\n3. It turns an expected error into a clear code.\n\n```\nfrom clean import clean_phone\n\n@app.get("/clean/phone")\ndef phone(raw: str):\n    try:\n        return {"phone": clean_phone(raw)}\n    except ValueError as error:\n        raise HTTPException(422, str(error))\n```\n\nSo `clean_phone` stays good for a script, for a schedule, and for a test with no HTTP.\n\n**A server is not a script that starts and ends.** It stays for days and serves many at once. So a global variable such as `current_customer` gets mixed up between two requests. All that belongs to the request comes in the request, and what has to stay goes to a database.\n\nRead files that do not change (a price list) once at the start, and not in each request.'),
      `import re
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

def clean_phone(raw: str) -> str:                    # the old function: it knows nothing about HTTP
    """A Saudi mobile number in the shape +9665XXXXXXXX."""
    digits = re.sub(r"\\D", "", raw)                   # \\D also keeps ٠١٢ and friends
    digits = "".join(str(int(digit)) for digit in digits)
    match = re.fullmatch(r"(?:00966|966|0)?(5\\d{8})", digits)
    if not match:
        raise ValueError(f"{raw!r} is not a Saudi mobile number")
    return "+966" + match[1]

app = FastAPI()

@app.get("/clean/phone")
def phone(raw: str):
    try:
        return {"phone": clean_phone(raw)}
    except ValueError as error:
        raise HTTPException(422, str(error)) from None

client = TestClient(app)
for raw in ("055 123 4567", "+966-55-123-4567", "00966551234567", "٠٥٥١٢٣٤٥٦٧", "011 234 5678"):
    answer = client.get("/clean/phone", params={"raw": raw})      # params writes + and spaces safely
    print(answer.status_code, answer.json())`,
      B('`/clean/phone?raw=+966551234567` مكتوباً بيدك. علامة `+` في العنوان تعني مسافة، فتصل ناقصة. دع `params` تكتبها `%2B`.', '`/clean/phone?raw=+966551234567`, written by hand. A `+` in an address means a space, so it arrives missing. Let `params` write it as `%2B`.'), { run: 1 })
  ],
  practice: [
    P('على جهازك: `main.py` فيه `/health` و`/vat`. شغّله وافتح `/docs`.', 'On your computer: a `main.py` with `/health` and `/vat`. Run it, and open `/docs`.', 'صفحة فيها العنوانان، وزر Try it out يعمل.', 'A page with both addresses, and a Try it out button that works.'),
    P('غيّر النسبة في الكود واحفظ، ثم أعد الطلب بلا أن تلمس الطرفية.', 'Change the rate in the code and save, and then send the request again without touching the terminal.', 'الجواب تغير وحده: `fastapi dev` أعاد التشغيل.', 'The answer changed by itself: `fastapi dev` started again.'),
    P('ناد الخادم من سكربت آخر بـ `requests.get(..., params=..., timeout=5)`.', 'Call the server from another script with `requests.get(..., params=..., timeout=5)`.', 'الرمز 200 والقاموس. ثم أوقف الخادم وأعد: ما الخطأ؟', 'The code 200 and the dictionary. Then stop the server and do it again: which error?'),
    P('ناده من n8n بعقدة HTTP Request. إن كان n8n على جهازك فالعنوان `http://127.0.0.1:8000/vat`.', 'Call it from n8n with an HTTP Request node. If n8n runs on your computer, the address is `http://127.0.0.1:8000/vat`.', 'العنصر الخارج فيه `vat`. وإن كان n8n في Docker فالعنوان `http://host.docker.internal:8000`.', 'The item that comes out has a `vat`. If n8n is in Docker, the address is `http://host.docker.internal:8000`.'),
    P('اطلب `/vat?amount=abc` في المتصفح، واقرأ JSON كلمة كلمة.', 'Ask for `/vat?amount=abc` in the browser, and read the JSON word by word.', '`loc` تقول أين، و`msg` ماذا، و`input` ما الذي وصل.', '`loc` says where, `msg` what, and `input` what arrived.'),
    P('ضع دالة كتبتها في شهر سابق خلف عنوان، بلا أن تغير فيها حرفاً.', 'Put a function that you wrote in an earlier month behind an address, without changing one letter of it.', 'ملفها كما هو، واختباراتها ما زالت تمر.', 'Its file is as it was, and its tests still pass.')
  ],
  drills: [
    D(B('اكتب تطبيقاً `app` فيه `GET /convert` يأخذ `amount` (رقم) و`rate` (افتراضيه 3.75)، ويعيد `{"usd": amount, "sar": الناتج مقرباً لخانتين}`، و`GET /health` يعيد `{"status": "ok"}`.', 'Write an app `app` with a `GET /convert` that takes an `amount` (a number) and a `rate` (default 3.75), and returns `{"usd": amount, "sar": the result rounded to two places}`, and a `GET /health` that returns `{"status": "ok"}`.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\n\n\n@app.get("/convert")\ndef convert(amount):\n    print(amount * 3.75)\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\nassert c.get("/health").json() == {"status": "ok"}\nassert c.get("/convert?amount=10").json() == {"usd": 10, "sar": 37.5}\nassert c.get("/convert?amount=9.99&rate=3.7").json() == {"usd": 9.99, "sar": 36.96}\nassert c.get("/convert").status_code == 422 and c.get("/convert?amount=ten").status_code == 422' },
      [B('اكتب الأنواع: `amount: float, rate: float = 3.75`.', 'Write the types: `amount: float, rate: float = 3.75`.'), B('`return` لا `print`.', '`return`, and not `print`.')],
      'from fastapi import FastAPI\n\napp = FastAPI()\n\n\n@app.get("/convert")\ndef convert(amount: float, rate: float = 3.75):\n    return {"usd": amount, "sar": round(amount * rate, 2)}\n\n\n@app.get("/health")\ndef health():\n    return {"status": "ok"}\n'),
    D(B('`GET /products` على القائمة `PRODUCTS`: `q` اختيارية تبحث في الاسم بلا حساسية لحالة الحروف، و`max_price` اختيارية، و`limit` من 1 إلى 50 وافتراضيها 10. تعيد القائمة مرتبة بالسعر من الأقل، والقيمة خارج الحدود 422.', 'Write `GET /products` on the list `PRODUCTS`: an optional `q` looks in the name and does not care about letter case, `max_price` is optional, and `limit` goes from 1 to 50 with the default 10. It returns the list sorted by price from the lowest, and a value outside the limits gives a 422.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\nPRODUCTS = [{"name": "Desk lamp", "price": 89}, {"name": "Pen", "price": 5.5}, {"name": "Desk", "price": 1250}]\n\n\n@app.get("/products")\ndef products(limit: int = 10):\n    return PRODUCTS[:limit]\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\nnames = lambda path: [p["name"] for p in c.get(path).json()]\nassert names("/products") == ["Pen", "Desk lamp", "Desk"]\nassert names("/products?q=DESK") == ["Desk lamp", "Desk"]\nassert names("/products?max_price=89") == ["Pen", "Desk lamp"], "89 is allowed"\nassert names("/products?max_price=0") == [], "zero is a limit too"\nassert names("/products?q=desk&limit=1") == ["Desk lamp"]\nfor wrong in ("limit=0", "limit=51", "limit=x", "max_price=x"):\n    assert c.get("/products?" + wrong).status_code == 422, wrong\nassert PRODUCTS[0]["name"] == "Desk lamp", "do not change the list itself"' },
      [B('`q: str = ""` و`max_price: float | None = None`، والفحص بـ `is None`.', '`q: str = ""` and `max_price: float | None = None`, with the check `is None`.'), B('`limit: Annotated[int, Query(ge=1, le=50)] = 10`، و`sorted` لا `sort`.', '`limit: Annotated[int, Query(ge=1, le=50)] = 10`, and `sorted`, not `sort`.')],
      'from typing import Annotated\n\nfrom fastapi import FastAPI, Query\n\napp = FastAPI()\nPRODUCTS = [{"name": "Desk lamp", "price": 89}, {"name": "Pen", "price": 5.5}, {"name": "Desk", "price": 1250}]\n\n\n@app.get("/products")\ndef products(q: str = "", max_price: float | None = None, limit: Annotated[int, Query(ge=1, le=50)] = 10):\n    found = [product for product in PRODUCTS if q.lower() in product["name"].lower() and (max_price is None or product["price"] <= max_price)]\n    return sorted(found, key=lambda product: product["price"])[:limit]\n'),
    D(B('`GET /orders/latest` تعيد 422 في هذا الكود، و`GET /orders/99` تعيد 200 ومعها `null`. أصلح الاثنين: الأحدث صاحب أكبر رقم، والطلب غير الموجود 404 ونصه `no order 99`.', 'In this code `GET /orders/latest` returns a 422, and `GET /orders/99` returns a 200 with a `null`. Repair both: the latest is the one with the greatest number, and an order that is not there is a 404 with the text `no order 99`.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\nORDERS = {7: {"id": 7, "total": 90}, 12: {"id": 12, "total": 45}, 9: {"id": 9, "total": 10}}\n\n\n@app.get("/orders/{order_id}")\ndef one(order_id: int):\n    return ORDERS.get(order_id)\n\n\n@app.get("/orders/latest")\ndef latest():\n    return ORDERS[9]\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\nassert c.get("/orders/latest").json() == {"id": 12, "total": 45}, c.get("/orders/latest").text\nassert c.get("/orders/7").json()["total"] == 90\na = c.get("/orders/99")\nassert a.status_code == 404 and a.json() == {"detail": "no order 99"}, a.text\nassert c.get("/orders/x").status_code == 422' },
      [B('انقل `latest` فوق الدالة التي فيها `{order_id}`.', 'Move `latest` above the function with `{order_id}`.'), B('`raise HTTPException(404, f"no order {order_id}")`', '`raise HTTPException(404, f"no order {order_id}")`')],
      'from fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nORDERS = {7: {"id": 7, "total": 90}, 12: {"id": 12, "total": 45}, 9: {"id": 9, "total": 10}}\n\n\n@app.get("/orders/latest")\ndef latest():\n    return ORDERS[max(ORDERS)]\n\n\n@app.get("/orders/{order_id}")\ndef one(order_id: int):\n    if order_id not in ORDERS:\n        raise HTTPException(404, f"no order {order_id}")\n    return ORDERS[order_id]\n'),
    D(B('دفتر مهام في الذاكرة `TASKS` (قاموس من رقم إلى نص). اكتب: `POST /tasks?text=...` تضيف وتعيد 201 و`{"id", "text"}` (أول رقم 1، ولا يعود رقم حُذف)، و`GET /tasks` تعيد القائمة بترتيب الأرقام، و`DELETE /tasks/{id}` تعيد 204 بلا نص، أو 404. والنص الفارغ أو المسافات وحدها 422.', 'A task book in memory, `TASKS` (a dictionary from a number to a text). Write: `POST /tasks?text=...`, which adds one and returns a 201 with `{"id", "text"}` (the first number is 1, and a number that was deleted never comes back), `GET /tasks`, which returns the list in the order of the numbers, and `DELETE /tasks/{id}`, which returns a 204 with no text, or a 404. An empty text, or only spaces, is a 422.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\nTASKS = {}\n\n\n@app.get("/tasks/add")\ndef add(text: str):\n    TASKS[len(TASKS) + 1] = text\n    return TASKS\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\na = c.post("/tasks", params={"text": "buy paper"})\nassert a.status_code == 201 and a.json() == {"id": 1, "text": "buy paper"}, a.text\nassert c.post("/tasks", params={"text": " call Sara "}).json()["id"] == 2\nassert c.post("/tasks", params={"text": "   "}).status_code == 422 and c.post("/tasks").status_code == 422\na = c.delete("/tasks/2")\nassert a.status_code == 204 and a.text == ""\nassert c.delete("/tasks/2").status_code == 404\nassert c.post("/tasks", params={"text": "third"}).json()["id"] == 3, "the number 2 must not come back"\nassert [t["id"] for t in c.get("/tasks").json()] == [1, 3], c.get("/tasks").text\nassert c.get("/tasks").json()[0] == {"id": 1, "text": "buy paper"}' },
      [B('العداد وحده: `numbers = itertools.count(1)` ثم `next(numbers)`.', 'A counter of its own: `numbers = itertools.count(1)`, and then `next(numbers)`.'), B('`if not text.strip(): raise HTTPException(422, "the text is empty")` قبل أن تأخذ رقماً.', '`if not text.strip(): raise HTTPException(422, "the text is empty")`, before you take a number.')],
      'import itertools\n\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nTASKS = {}\nnumbers = itertools.count(1)\n\n\n@app.post("/tasks", status_code=201)\ndef add(text: str):\n    if not text.strip():\n        raise HTTPException(422, "the text is empty")\n    number = next(numbers)\n    TASKS[number] = text.strip()\n    return {"id": number, "text": TASKS[number]}\n\n\n@app.get("/tasks")\ndef all_tasks():\n    return [{"id": number, "text": TASKS[number]} for number in sorted(TASKS)]\n\n\n@app.delete("/tasks/{number}", status_code=204)\ndef remove(number: int):\n    if TASKS.pop(number, None) is None:\n        raise HTTPException(404, f"no task {number}")\n'),
    D(B('الدالة `split_vat(total, rate)` جاهزة وترفع `ValueError`. ضعها خلف `GET /vat/split?total=115` بلا أن تغير فيها: النسبة افتراضيها 15، والخطأ المتوقع رمز 422 ونصه نص الخطأ. وأي خطأ آخر لا تمسكه.', 'The function `split_vat(total, rate)` is ready, and raises a `ValueError`. Put it behind `GET /vat/split?total=115` without changing it: the default rate is 15, and the expected error is the code 422 with the text of the error. Do not catch any other error.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\n\n\ndef split_vat(total, rate):\n    if total < 0:\n        raise ValueError("the total cannot be negative")\n    net = round(total / (1 + rate / 100), 2)\n    return net, round(total - net, 2)\n\n\n@app.get("/vat/split")\ndef split(total: float):\n    return split_vat(total, 15)\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app)\nassert c.get("/vat/split?total=115").json() == {"net": 100, "vat": 15}, c.get("/vat/split?total=115").text\nassert c.get("/vat/split?total=105&rate=5").json() == {"net": 100, "vat": 5}\na = c.get("/vat/split?total=-1")\nassert a.status_code == 422 and a.json() == {"detail": "the total cannot be negative"}, a.text\nassert split_vat(230, 15) == (200, 30), "the old function stays as it was"\ntry:\n    c.get("/vat/split?total=1&rate=-100")\n    loud = False\nexcept ZeroDivisionError:\n    loud = True\nassert loud, "catch only the ValueError"' },
      [B('`net, vat = split_vat(total, rate)` داخل `try`، ثم أعد قاموساً باسمين.', '`net, vat = split_vat(total, rate)` inside a `try`, and then return a dictionary with two names.'), B('`except ValueError as error: raise HTTPException(422, str(error))`', '`except ValueError as error: raise HTTPException(422, str(error))`')],
      'from fastapi import FastAPI, HTTPException\n\napp = FastAPI()\n\n\ndef split_vat(total, rate):\n    if total < 0:\n        raise ValueError("the total cannot be negative")\n    net = round(total / (1 + rate / 100), 2)\n    return net, round(total - net, 2)\n\n\n@app.get("/vat/split")\ndef split(total: float, rate: float = 15):\n    try:\n        net, vat = split_vat(total, rate)\n    except ValueError as error:\n        raise HTTPException(422, str(error)) from None\n    return {"net": net, "vat": vat}\n')
  ],
  code: [
    C(B('خادم صغير تشغله على جهازك', 'A small server to run on your computer'), `# main.py          run it:  fastapi dev main.py          then open http://127.0.0.1:8000/docs
from typing import Annotated

from fastapi import FastAPI, HTTPException, Query

app = FastAPI(title="Shop tools", version="1.0")
PRICES = {"PEN": 5.5, "PAD": 12, "A4": 18.5}          # read once, at the start


@app.get("/health")
def health():
    """Is the service alive? Schedules and servers ask this."""
    return {"status": "ok"}


@app.get("/prices/{sku}")
def price(sku: str, quantity: Annotated[int, Query(ge=1, le=1000)] = 1):
    """The price of an item, with VAT."""
    if sku.upper() not in PRICES:
        raise HTTPException(404, f"no item {sku}")
    net = PRICES[sku.upper()] * quantity
    return {"sku": sku.upper(), "quantity": quantity, "net": net, "total": round(net * 1.15, 2)}`, {}),
    C(B('مناداة خدمتك من سكربت آخر', 'Calling your service from another script'), `# call.py          the server has to be running in another window
import requests

BASE = "http://127.0.0.1:8000"

try:
    answer = requests.get(f"{BASE}/prices/pen", params={"quantity": 10}, timeout=5)
except requests.ConnectionError:
    raise SystemExit("no answer: is the server running?")
if answer.status_code == 404:
    raise SystemExit(answer.json()["detail"])
answer.raise_for_status()                             # any other bad code is an error here
print(answer.json()["total"])                         # 63.25`, {})
  ],
  words: [
    W('health check', 'عنوان يقول إن الخدمة حية', 'an address that says that a service is alive', 'The server calls the health check each minute.'),
    W('path parameter', 'قيمة داخل المسار', 'a value inside the path', 'In `/orders/7` the path parameter is 7.'),
    W('development server', 'خادم للكتابة يعيد التشغيل كلما حفظت', 'a server for writing code, which restarts on each save', 'Do not open the development server to the internet.'),
    W('interactive docs', 'صفحة توثيق تجرب منها', 'a documentation page where you can try things', 'n8n users can read the interactive docs.'),
    W('thin layer', 'طبقة رقيقة فوق العمل الحقيقي', 'a small part on top of the real work', 'The endpoint is a thin layer over an old function.'),
    W('Uvicorn', 'البرنامج الذي يستقبل الطلبات لتطبيقك', 'the program that takes the requests for your app', 'Uvicorn runs on port 8000.')
  ],
  read: [
    R('FastAPI: First Steps', 'https://fastapi.tiangolo.com/tutorial/first-steps/', 'افتحها مع خادمك وجرّب كل خطوة.', 'Open it beside your server, and try each step.'),
    R('FastAPI: Query Parameters', 'https://fastapi.tiangolo.com/tutorial/query-params/', 'قصيرة، وفيها الاختياري واللازم.', 'It is short, and has the optional and the needed ones.')
  ],
  challenge: B('اختر ثلاث دوال كتبتها في الأشهر الماضية وتستعملها حقاً، وضعها خلف خدمة واحدة. ثم أعط `/docs` لشخص لا يعرف بايثون، واطلب منه أن يستعملها بلا أن تشرح شيئاً.',
    'Take three functions from the past months that you really use, and put them behind one service. Then give `/docs` to someone who does not know Python, and ask them to use it with no word from you.'),
  quiz: [
    Q(B('`def orders(city: str, limit: int = 5)` تحت `@app.get("/orders/{city}")`. من أين تأتي `limit`؟', '`def orders(city: str, limit: int = 5)` stands under `@app.get("/orders/{city}")`. Where does `limit` come from?'), [B('من الاستعلام، بعد علامة `?`', 'From the query, after the `?`'), B('من المسار، بعد اسم المدينة', 'From the path, after the city'), B('من ترويسة اسمها `limit`', 'From a header named `limit`'), B('من جسم الطلب بصيغة JSON', 'From the JSON body')], B('ما ليس في المسار من الأنواع البسيطة يُعد استعلاماً.', 'A simple type that is not in the path is taken as a query.')),
    Q(B('وصل `/orders/abc` والمتغير `order_id: int`. ماذا يحدث؟', '`/orders/abc` arrives, and the parameter is `order_id: int`. What happens?'), [B('422، والدالة لا تُنادى', 'A 422, and the function is not called'), B('404، لأن الطلب غير موجود', 'A 404, as there is no such order'), B('500، لأن `int("abc")` ترفع خطأ', 'A 500, as `int("abc")` raises'), B('200، ومعه `order_id` نصاً', 'A 200, with `order_id` as a text')], B('الفحص عند الباب. ومعه `loc` و`msg` تقولان أين الخطأ وما هو.', 'The check is at the door. `loc` and `msg` say where the mistake is, and what it is.')),
    Q(B('كتبت `/items/{item_id}` ثم تحتها `/items/search`. طلب `/items/search` يعطي 422. لماذا؟', 'You wrote `/items/{item_id}`, and `/items/search` below it. A request for `/items/search` gives a 422. Why?'), [B('المسار الأول طابق قبله', 'The first path matched before it'), B('`search` كلمة محجوزة في FastAPI', '`search` is a reserved word in FastAPI'), B('المسار الثابت يحتاج إلى `POST`', 'A fixed path needs a `POST`'), B('يجب أن ينتهي المسار بعلامة `/`', 'The path has to end with a `/`')], B('المسارات تُجرب بترتيب كتابتها. فالثابت يُكتب قبل الذي فيه أقواس.', 'Paths are tried in the order in which you wrote them. So the fixed one goes before the one with braces.')),
    Q(B('الطلب المطلوب غير موجود. ما الأصح؟', 'The order that was asked for is not there. What is right?'), [B('`raise HTTPException(404, "...")`', '`raise HTTPException(404, "...")`'), B('`return None` والرمز 200', '`return None`, with the code 200'), B('`return {"error": "..."}` والرمز 200', '`return {"error": "..."}`, with the code 200'), B('`raise KeyError("...")` بلا إمساك', '`raise KeyError("...")`, and do not catch it')], B('n8n وكل منادٍ ينظر إلى الرمز أولاً. و200 تعني أن كل شيء بخير.', 'n8n and each other caller look at the code first. A 200 means that all is well.')),
    Q(B('أي عنوان أصح لإلغاء طلب بحذفه؟', 'Which address is right for deleting an order?'), [B('`DELETE /orders/7`', '`DELETE /orders/7`'), B('`GET /orders/7/delete`', '`GET /orders/7/delete`'), B('`POST /deleteOrder?id=7`', '`POST /deleteOrder?id=7`'), B('`GET /orders?delete=7`', '`GET /orders?delete=7`')], B('الاسم في العنوان والفعل في الطريقة. و`GET` لا تغير شيئاً أبداً.', 'The noun is in the address, and the verb in the method. `GET` never changes anything.')),
    Q(B('`fastapi dev` يعمل على `127.0.0.1`. زميلك على الشبكة نفسها يفتح العنوان على جهازه. ماذا يرى؟', '`fastapi dev` runs on `127.0.0.1`. A colleague on the same network opens that address on their computer. What do they see?'), [B('لا شيء، فهو عنوان جهازه هو', 'Nothing: it is their own computer'), B('صفحة `/docs` الخاصة بك', 'Your `/docs` page'), B('طلب كلمة سر من FastAPI', 'FastAPI asks for a password'), B('الجواب نفسه ولكن أبطأ', 'The same answer, but slower')], B('`127.0.0.1` تعني «هذا الجهاز» على كل جهاز.', '`127.0.0.1` means “this computer” on every computer.')),
    T(B('أي مسار تفتحه في المتصفح لترى صفحة التوثيق التفاعلية؟', 'Which path do you open in the browser to see the interactive documentation?'), ['/docs', 'docs', '/docs/', 'http://127.0.0.1:8000/docs', '127.0.0.1:8000/docs'], B('تُصنع من أسماء الدوال وأنواعها ونصوصها، بلا كتابة منك.', 'It is made from the names, types and texts of your functions, with no writing from you.')),
    T(B('أي رمز تعيده عادة حين ينشئ `POST` شيئاً جديداً؟', 'Which code do you usually return when a `POST` creates something new?'), ['201', '201 Created'], B('تكتبه في المزخرف: `@app.post("/orders", status_code=201)`.', 'You write it in the decorator: `@app.post("/orders", status_code=201)`.')),
    O(B('رتّب ما يحدث لطلب `GET /vat?amount=200`.', 'Put in order what happens to a request `GET /vat?amount=200`.'), [B('يستقبله Uvicorn', 'Uvicorn takes it'), B('تجد FastAPI الدالة المسجلة لهذا المسار', 'FastAPI finds the function for this path'), B('تحول `amount` إلى رقم وتفحصه', 'It turns `amount` into a number, and checks it'), B('تنادي دالتك', 'It calls your function'), B('تحول القاموس إلى JSON وترسله', 'It turns the dictionary into JSON, and sends it')], B('الفحص قبل دالتك، فلا يصل إليها إلا ما يصلح.', 'The check comes before your function, so only what fits gets to it.'))
  ]
};
