// Python week 21, day 3 — errors and protection: the right code, a key at the door, dependencies, routers and CORS, the unexpected error, and limits.
// Checked 2026-12-30 with FastAPI 0.165.0 on Python 3.14.10 (the page has 0.136.1; max_body_size needs 0.164 or newer).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الأخطاء والحماية', 'Errors and protection'),
  goal: B('ترد بالرمز الصحيح، ولا تفتح الباب إلا لمن معه مفتاح، ولا يكشف خطأ مفاجئ شيئاً من داخل برنامجك.',
    'You answer with the right code, open the door only to those with a key, and no surprise error shows anything from inside your program.'),
  learn: [
    L(B('خطأ مقصود: `HTTPException`', 'An error on purpose: `HTTPException`'),
      B('الرمز هو ما يبني عليه n8n قراره: يعيد المحاولة أم يتوقف؟ فاختره بعناية:\n\n- **400**: طلب لا معنى له، ولا يصلحه تكراره.\n- **401**: لا أعرفك. **403**: أعرفك، وليس لك هذا.\n- **404**: غير موجود. **409**: يخالف الحال الآن، مثل إلغاء طلب شُحن.\n- **422**: الشكل خطأ، وتكتبه FastAPI وحدها.\n- **429**: طلباتك كثيرة، انتظر.\n- **500**: خطأ في برنامجي أنا. **502** و**503**: خدمة خلفي لا تعمل، فأعد بعد قليل.\n\nو`raise HTTPException(409, "...")` تخرج من أي عمق.\n\n**لكن دوالك القديمة لا تعرف الويب، ولا تعلمها.** دعها ترفع أخطاءها هي، وعرّف FastAPI بها مرة واحدة:\n\n```\n@app.exception_handler(NotAllowed)\ndef not_allowed(request, error):\n    return JSONResponse({"detail": str(error)}, 409)\n```\n\nفتبقى الدالة صالحة للسكربت وللاختبار، ويصير الرمز في مكان واحد.\n\nوالرسالة يقرؤها إنسان في سجل n8n. فاكتب فيها **ما المشكلة وماذا يفعل**: «order 1007 was shipped, so it cannot be cancelled».',
        'The code is what n8n decides by: try again, or stop? So choose it with care:\n\n- **400**: a request that makes no sense, and sending it again does not help.\n- **401**: I do not know you. **403**: I know you, and this is not for you.\n- **404**: not there. **409**: it does not fit the present state, like cancelling an order that was shipped.\n- **422**: the shape is wrong, and FastAPI writes this one by itself.\n- **429**: too many requests, so wait.\n- **500**: a mistake in my own program. **502** and **503**: a service behind me does not work, so try again soon.\n\n`raise HTTPException(409, "...")` gets out from any depth.\n\n**Your old functions know nothing of the web, though, and need not learn it.** Let them raise errors of their own, and tell FastAPI about those once:\n\n```\n@app.exception_handler(NotAllowed)\ndef not_allowed(request, error):\n    return JSONResponse({"detail": str(error)}, 409)\n```\n\nThe function still works in a script and in a test, and the code is in one place.\n\nA person reads the message in the n8n log. So say **what the problem is and what to do**: “order 1007 was shipped, so it cannot be cancelled”.'),
      `from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient

# ----- the shop: no web here -----
class NotAllowed(Exception):
    """The order is there, but its state does not allow this."""

ORDERS = {1006: "new", 1007: "shipped"}

def cancel(number):
    if ORDERS[number] == "shipped":
        raise NotAllowed(f"order {number} was shipped, so it cannot be cancelled: open a return")
    ORDERS[number] = "cancelled"

# ----- the door -----
app = FastAPI()

@app.exception_handler(NotAllowed)
def not_allowed(request, error):
    return JSONResponse({"detail": str(error)}, status_code=409)

@app.post("/orders/{number}/cancel")
def cancel_order(number: int):
    if number not in ORDERS:
        raise HTTPException(404, f"no order {number}")
    cancel(number)
    return {"number": number, "state": ORDERS[number]}

client = TestClient(app)
for number in (1006, 1007, 5, "x"):
    answer = client.post(f"/orders/{number}/cancel")
    print(answer.status_code, str(answer.json())[:95])`,
      B('`return {"error": "not found"}` بدل `raise`. الرمز 200، فتمضي عقد n8n كأن شيئاً لم يحدث.', '`return {"error": "not found"}` in place of a `raise`. The code is 200, so the n8n nodes go on as if nothing had happened.'), { run: 1 }),
    L(B('مفتاح على الباب', 'A key at the door'),
      B('كل من يعرف العنوان يستطيع أن يناديه. والمفتاح نص سري طويل يرسله المنادي في **ترويسة**، لا في العنوان، فالعناوين تُكتب في السجلات.\n\nوالفحص **dependency**: دالة تعمل قبل دالتك.\n\n```\nkey_header = APIKeyHeader(name="X-API-Key", auto_error=False)\n\ndef require_key(key: Annotated[str | None, Depends(key_header)]):\n    if not secrets.compare_digest((key or "").encode(), API_KEY.encode()):\n        raise HTTPException(401, "a valid X-API-Key is needed")\n```\n\nو`APIKeyHeader` تضيف زر **Authorize** في `/docs`.\n\nأربع قواعد:\n\n1. **من البيئة** (الأسبوع 14)، ولا يُكتب في الملف.\n2. **يُصنع ولا يُخترع:** `secrets.token_urlsafe(32)`.\n3. **يُقارن بـ `secrets.compare_digest`** لا بـ `==`. فـ `==` تتوقف عند أول حرف مختلف، ووقتها يكشف كم حرفاً صحيحاً خمنت. و`.encode()` لأنها ترفض نصاً فيه حرف غير إنجليزي.\n4. **إن كان فارغاً فلا يبدأ البرنامج.** من نسي ضبط المتغير صار مفتاحه `""`، ومن لا يرسل شيئاً يدخل!\n\n**والمفتاح يعبر الشبكة كما هو**، فخارج جهازك لا يكون إلا مع HTTPS.',
        'Anyone who knows the address can call it. The key is a long secret text that the caller sends in **a header**, and not in the address, as addresses are written into logs.\n\nThe check is a **dependency**: a function that runs before yours.\n\n```\nkey_header = APIKeyHeader(name="X-API-Key", auto_error=False)\n\ndef require_key(key: Annotated[str | None, Depends(key_header)]):\n    if not secrets.compare_digest((key or "").encode(), API_KEY.encode()):\n        raise HTTPException(401, "a valid X-API-Key is needed")\n```\n\n`APIKeyHeader` adds an **Authorize** button to `/docs`.\n\nFour rules:\n\n1. It comes **from the environment** (week 14), and is never written in the file.\n2. **Make it, do not invent it:** `secrets.token_urlsafe(32)`.\n3. **Compare with `secrets.compare_digest`**, and not with `==`. The `==` stops at the first letter that differs, and its time tells how many letters were guessed right. The `.encode()` is there as it refuses a text with a letter that is not English.\n4. **If it is empty, the program does not start.** Whoever forgot to set the variable has the key `""`, and anyone who sends nothing gets in!\n\n**The key crosses the network as it is**, so outside your computer it needs HTTPS.'),
      `import os
import secrets
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import APIKeyHeader
from fastapi.testclient import TestClient

os.environ["SHOP_API_KEY"] = "demo-key-for-the-lesson"      # in a real program the .env file does this

API_KEY = os.environ.get("SHOP_API_KEY", "")
if len(API_KEY) < 16:
    raise SystemExit("set SHOP_API_KEY to a long secret first")

key_header = APIKeyHeader(name="X-API-Key", auto_error=False)

def require_key(key: Annotated[str | None, Depends(key_header)]):
    if not secrets.compare_digest((key or "").encode(), API_KEY.encode()):
        raise HTTPException(401, "a valid X-API-Key is needed")

app = FastAPI()

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/orders", dependencies=[Depends(require_key)])
def orders():
    return [1006, 1007]

client = TestClient(app)
print("health:", client.get("/health").status_code)
for headers in ({}, {"X-API-Key": ""}, {"X-API-Key": "guess"}, {"x-api-key": API_KEY}):
    answer = client.get("/orders", headers=headers)
    print(answer.status_code, answer.json())
print("a new key has", len(secrets.token_urlsafe(32)), "letters")`,
      B('`if key != os.environ.get("SHOP_API_KEY")`. إن نُسي المتغير صار `None`، ومن لا يرسل ترويسة قيمته `None` أيضاً: يدخل الجميع.', '`if key != os.environ.get("SHOP_API_KEY")`. If the variable is forgotten it is `None`, and whoever sends no header is `None` too: everyone gets in.'), { run: 1 }),
    L(B('`Depends`: ما تحتاج إليه الدالة', '`Depends`: what a function needs'),
      B('المفتاح مثال واحد. وكل ما يتكرر في أول دوالك يصلح dependency: من المنادي؟ وأي صفحة؟ واتصال قاعدة البيانات (اليوم الخامس).\n\n```\ndef page(limit: Annotated[int, Query(ge=1, le=100)] = 20, offset: Annotated[int, Query(ge=0)] = 0):\n    return limit, offset\n\nPage = Annotated[tuple[int, int], Depends(page)]\n\n@app.get("/orders")\ndef orders(page: Page): ...\n```\n\n- متغيراتها تُقرأ من الطلب كمتغيرات أي endpoint، وتظهر في `/docs`.\n- ما تعيده يصل إلى دالتك.\n- **واسم للنوع** `Page = Annotated[...]` يغنيك عن تكرار السطر.\n- وتطلب dependency أخرى، فتبني سلسلة: `editor` تطلب `caller`، و`caller` تطلب المفتاح.\n- وتُنادى **مرة واحدة** في الطلب، مهما طلبها غيرها.\n\n**أين تضعها؟**\n\n- تحتاج إلى نتيجتها: متغير في الدالة.\n- تحتاج إلى فحصها فقط: `dependencies=[Depends(...)]` في المزخرف.\n- لكل شيء: `FastAPI(dependencies=[...])`.\n\nوفي الاختبار تستبدلها بغيرها دون لمس دالتك.',
        'The key is only one example. Whatever repeats at the top of your functions can be a dependency: who is calling? which page? the database connection (day 5).\n\n```\ndef page(limit: Annotated[int, Query(ge=1, le=100)] = 20, offset: Annotated[int, Query(ge=0)] = 0):\n    return limit, offset\n\nPage = Annotated[tuple[int, int], Depends(page)]\n\n@app.get("/orders")\ndef orders(page: Page): ...\n```\n\n- Its parameters are read from the request like those of any endpoint, and show in `/docs`.\n- What it returns gets to your function.\n- **A name for the type**, `Page = Annotated[...]`, saves you from repeating the line.\n- It can ask for another dependency, so you build a chain: `editor` asks for `caller`, and `caller` asks for the key.\n- It is called **once** in a request, no matter how many ask for it.\n\n**Where do you put it?**\n\n- You need its result: a parameter of the function.\n- You need only its check: `dependencies=[Depends(...)]` in the decorator.\n- For everything: `FastAPI(dependencies=[...])`.\n\nIn a test you swap it for another one, without touching your function.'),
      `from hashlib import sha256
from typing import Annotated
from fastapi import Depends, FastAPI, Header, HTTPException, Query
from fastapi.testclient import TestClient

# Two callers, each with a key and rights of its own. Only the hash is kept, so a leaked table opens nothing.
CALLERS = {
    sha256(b"key-of-the-n8n-server").hexdigest(): {"name": "n8n", "rights": {"read", "write"}},
    sha256(b"key-of-the-dashboard").hexdigest(): {"name": "dashboard", "rights": {"read"}},
}

def caller(x_api_key: Annotated[str, Header()] = ""):
    found = CALLERS.get(sha256(x_api_key.encode()).hexdigest())
    if found is None:
        raise HTTPException(401, "a valid X-API-Key is needed")
    return found

def editor(who: Annotated[dict, Depends(caller)]):
    if "write" not in who["rights"]:
        raise HTTPException(403, f"{who['name']} may read, and not write")
    return who

def page(limit: Annotated[int, Query(ge=1, le=100)] = 20, offset: Annotated[int, Query(ge=0)] = 0):
    return limit, offset

Caller = Annotated[dict, Depends(caller)]
Editor = Annotated[dict, Depends(editor)]
Page = Annotated[tuple[int, int], Depends(page)]

app = FastAPI()
ORDERS = list(range(1001, 1031))

@app.get("/orders")
def orders(who: Caller, page: Page):
    limit, offset = page
    return {"for": who["name"], "orders": ORDERS[offset:offset + limit]}

@app.delete("/orders/{number}", status_code=204)
def delete(number: int, who: Editor):
    ORDERS.remove(number)

client = TestClient(app)
n8n, dashboard = {"X-API-Key": "key-of-the-n8n-server"}, {"X-API-Key": "key-of-the-dashboard"}
print(client.get("/orders?limit=3&offset=2", headers=dashboard).json())
print(client.get("/orders?limit=5000", headers=dashboard).status_code)
print(client.delete("/orders/1001").status_code, client.delete("/orders/1001", headers=dashboard).json())
print(client.delete("/orders/1001", headers=n8n).status_code, ORDERS[0])`,
      B('`Depends(caller())` بأقواس. تُنادى مرة واحدة حين يبدأ البرنامج، لا مع كل طلب. مرر الدالة نفسها.', '`Depends(caller())`, with brackets. It is called once when the program starts, and not with each request. Pass the function itself.'), { run: 1 }),
    L(B('تقسيم التطبيق، وCORS', 'Splitting the app, and CORS'),
      B('حين تكبر `main.py` قسمها: لكل موضوع ملف فيه `APIRouter`، وهو تطبيق صغير تضمه إلى الكبير:\n\n```\n# orders.py\nrouter = APIRouter(prefix="/orders", tags=["orders"])\n\n@router.get("")\ndef all_orders(): ...\n\n# main.py\napp.include_router(orders.router, dependencies=[Depends(require_key)])\n```\n\nوالحماية على الـ router كله **أسلم من سطر على كل دالة**، فالدالة التي تضيفها بعد شهر محمية وحدها.\n\n**وCORS** يظهر أول مرة تنادي فيها الـ API من صفحة ويب. المتصفح يمنع صفحة من `https://a.com` من قراءة جواب `https://b.com`، إلا إن سمح الثاني:\n\n```\napp.add_middleware(CORSMiddleware, allow_origins=["https://shop.example"],\n                   allow_methods=["GET", "POST"], allow_headers=["X-API-Key"])\n```\n\nثلاث حقائق:\n\n- **CORS يحمي زوار المتصفح، ولا يحمي خادمك.** فـ `curl` وn8n لا يعرفانه أصلاً. الحماية هي المفتاح.\n- اكتب المواقع بأسمائها. و`"*"` لبيانات عامة فقط.\n- **مفتاح في صفحة ويب ليس سراً**: يراه كل زائر في أدوات المتصفح. فلا تناد من الصفحة ما يحتاج إلى مفتاح، بل اجعل خادمها يناديه.',
        'When `main.py` grows, split it: a file for each subject, with an `APIRouter`, which is a small app that you add to the large one:\n\n```\n# orders.py\nrouter = APIRouter(prefix="/orders", tags=["orders"])\n\n@router.get("")\ndef all_orders(): ...\n\n# main.py\napp.include_router(orders.router, dependencies=[Depends(require_key)])\n```\n\nProtecting the whole router is **safer than a line on each function**, as the function that you add in a month is protected by itself.\n\n**CORS** shows up the first time that you call the API from a web page. The browser stops a page of `https://a.com` from reading an answer of `https://b.com`, unless the second one allows it:\n\n```\napp.add_middleware(CORSMiddleware, allow_origins=["https://shop.example"],\n                   allow_methods=["GET", "POST"], allow_headers=["X-API-Key"])\n```\n\nThree facts:\n\n- **CORS protects the people in the browser, and not your server.** `curl` and n8n know nothing of it. The protection is the key.\n- Write the sites by name. `"*"` is only for public data.\n- **A key in a web page is no secret**: each visitor sees it in the tools of the browser. So never call from the page what needs a key: let its server do the calling.'),
      `from fastapi import APIRouter, Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.testclient import TestClient

def require_key(x_api_key: str = Header("")):
    if x_api_key != "demo":                       # short for the lesson: use compare_digest, as above
        raise HTTPException(401, "a valid X-API-Key is needed")

orders = APIRouter(prefix="/orders", tags=["orders"])

@orders.get("")
def all_orders():
    return [1006, 1007]

@orders.get("/{number}")
def one_order(number: int):
    return {"number": number}

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["https://shop.example"], allow_methods=["GET"], allow_headers=["X-API-Key"])
app.include_router(orders, dependencies=[Depends(require_key)])

@app.get("/health")
def health():
    return {"status": "ok"}

client = TestClient(app)
print([client.get(path).status_code for path in ("/health", "/orders", "/orders/7")])
print(client.get("/orders/7", headers={"X-API-Key": "demo"}).json())

for site in ("https://shop.example", "https://other.example"):
    answer = client.get("/health", headers={"Origin": site})
    print(site, answer.status_code, "allowed for:", answer.headers.get("access-control-allow-origin"))

# before a request with a header of its own, the browser asks first
ask = client.options("/orders", headers={"Origin": "https://shop.example", "Access-Control-Request-Method": "GET", "Access-Control-Request-Headers": "X-API-Key"})
print("the question before:", ask.status_code, ask.headers["access-control-allow-headers"][-9:])`,
      B('الظن أن خطأ CORS خطأ في الشبكة. انظر: الجواب وصل برمزه 200، والمتصفح هو من منع الصفحة من قراءته.', 'Thinking that a CORS error is a network error. Look: the answer came with its 200, and it was the browser that kept the page from reading it.'), { run: 1 }),
    L(B('الخطأ المفاجئ، والحدود', 'The surprise error, and limits'),
      B('ستنسى حالة، ويرتفع `KeyError`. ترد FastAPI بـ 500 ونص `Internal Server Error`، وهذا جيد: **لا تكشف شيئاً**. والتفاصيل في نافذة الخادم.\n\nلكن من جاءه 500 لا يستطيع أن يقول لك أي خطأ هو. فأعطه **رقماً**، واكتب الرقم نفسه في السجل:\n\n```\n@app.exception_handler(Exception)\ndef surprise(request, error):\n    number = secrets.token_hex(4)\n    log.error("error %s in %s", number, request.url.path, exc_info=error)\n    return JSONResponse({"detail": f"internal error {number}"}, 500)\n```\n\n**ولا ترسل `str(error)`** في 500: فيه أسماء جداول ومسارات وأحياناً كلمة سر. ولا تشغل `FastAPI(debug=True)` على خادم.\n\n**وانتبه لـ 422:** جوابها فيه `input`، أي ما أرسله المنادي نفسه. فكلمة سر قصيرة تعود في الجواب وتُكتب في سجل n8n.\n\n**ولكل شيء حد:**\n\n- طول النصوص والقوائم: `max_length` (اليوم الثاني).\n- عدد الصفوف في الجواب: `le=100`.\n- حجم الجسم كله: `FastAPI(max_body_size=1_000_000)` من الإصدار 0.164، والزائد رمزه **413**.\n- عدد الطلبات في الدقيقة: 429 (في القوالب).\n- وقت كل خدمة تناديها: `timeout`.',
        'You will forget a case, and a `KeyError` goes up. FastAPI answers with a 500 and the text `Internal Server Error`, and that is good: **it shows nothing**. The details are in the window of the server.\n\nThe one who got the 500 cannot tell you which error it was, though. So give them **a number**, and write the same number into the log:\n\n```\n@app.exception_handler(Exception)\ndef surprise(request, error):\n    number = secrets.token_hex(4)\n    log.error("error %s in %s", number, request.url.path, exc_info=error)\n    return JSONResponse({"detail": f"internal error {number}"}, 500)\n```\n\n**Do not send `str(error)`** in a 500: it holds names of tables, paths, and at times a password. And do not run `FastAPI(debug=True)` on a server.\n\n**Mind the 422:** its answer has an `input`, which is what the caller sent. So a password that is too short comes back in the answer, and is written into the n8n log.\n\n**Everything has a limit:**\n\n- The length of texts and lists: `max_length` (day 2).\n- The number of rows in an answer: `le=100`.\n- The size of the whole body: `FastAPI(max_body_size=1_000_000)` from version 0.164 on, and what is over it is a **413**.\n- The number of requests in a minute: a 429 (in the templates).\n- The time for each service that you call: a `timeout`.'),
      `import io
import logging
import secrets
from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

log, lines = logging.getLogger("shop"), io.StringIO()
log.addHandler(logging.StreamHandler(lines))
log.propagate = False

app = FastAPI()

@app.exception_handler(Exception)
def surprise(request, error):
    number = secrets.token_hex(4)
    log.error("error %s in %s", number, request.url.path, exc_info=error)
    return JSONResponse({"detail": f"internal error {number}"}, status_code=500)

@app.exception_handler(RequestValidationError)
def wrong_shape(request, error):
    return JSONResponse({"detail": [{"loc": m["loc"], "msg": m["msg"]} for m in error.errors()]}, status_code=422)   # no input

class Login(BaseModel):
    user: str
    password: str = Field(min_length=12)

@app.post("/login")
def login(form: Login):
    return {"user": form.user}

@app.get("/report")
def report():
    return {"total": {"net": 100}["totl"]}          # a mistake of ours

client = TestClient(app, raise_server_exceptions=False)
answer = client.get("/report")
number = answer.json()["detail"].split()[-1]
print(answer.status_code, "| the number is in the log:", number in lines.getvalue())
print("the caller sees totl:", "totl" in answer.text, "| the log shows it:", "KeyError: 'totl'" in lines.getvalue())

answer = client.post("/login", json={"user": "sara", "password": "short-one"})
print(answer.status_code, answer.json(), "| comes back:", "short-one" in answer.text)`,
      B('`except Exception as e: return {"error": str(e)}` في كل دالة. الرمز 200، والتفاصيل عند الغريب، ولا شيء في سجلك.', '`except Exception as e: return {"error": str(e)}` in each function. The code is 200, the details are with a stranger, and there is nothing in your log.'), { run: 1 })
  ],
  practice: [
    P('ضع مفتاحاً على تطبيقك، وافتح `/docs`، واضغط Authorize.', 'Put a key on your app, open `/docs`, and press Authorize.', 'قفل بجانب كل endpoint محمي، ثم ينجح Execute.', 'A lock next to each protected endpoint, and then Execute works.'),
    P('أوقف المتغير من `.env` وشغّل البرنامج.', 'Take the variable out of `.env`, and start the program.', 'يرفض أن يبدأ. وهذا أفضل من باب مفتوح.', 'It refuses to start. That is better than an open door.'),
    P('في n8n أنشئ Credential من نوع Header Auth باسم `X-API-Key` واستعمله في عقدة HTTP Request.', 'In n8n make a credential of the kind Header Auth, named `X-API-Key`, and use it in an HTTP Request node.', 'المفتاح لا يظهر في الـ workflow حين تصدره.', 'The key does not show in the workflow when you export it.'),
    P('ناد الـ API بـ `fetch` من أدوات المتصفح وأنت في موقع آخر، بلا CORS.', 'Call the API with `fetch` from the tools of the browser while on another site, with no CORS.', 'رسالة `blocked by CORS policy`، وفي نافذة خادمك 200.', 'The message `blocked by CORS policy`, and a 200 in the window of your server.'),
    P('اكتب `1 / 0` في endpoint وناده من المتصفح.', 'Write `1 / 0` in an endpoint, and call it from the browser.', 'سطر قصير عندك، والتفاصيل كلها في النافذة السوداء.', 'A short line for you, and all of the details in the black window.'),
    P('ابحث في مشروعك عن `== ` بجانب كلمة key أو token أو secret.', 'Search your project for `== ` next to the words key, token or secret.', 'كل نتيجة تصير `secrets.compare_digest`.', 'Each result becomes a `secrets.compare_digest`.')
  ],
  drills: [
    D(B('دالة `move(number, to)` ترفع `UnknownOrder` و`WrongStep`، ولا تعرف الويب. لا تغيرها. اكتب معالجين يجعلان الأول 404 والثاني 409 بصيغة `{"detail": نص الخطأ}`، و`POST /orders/{number}/move?to=...` تعيد `{"number", "state"}`، و`to` واحدة من `paid` و`shipped` و`done` فقط.', 'A function `move(number, to)` raises `UnknownOrder` and `WrongStep`, and knows nothing of the web. Do not change it. Write two handlers that make the first a 404 and the second a 409, in the shape `{"detail": the text of the error}`, and a `POST /orders/{number}/move?to=...` that returns `{"number", "state"}`, where `to` is only one of `paid`, `shipped` and `done`.'),
      'from fastapi import FastAPI\n\napp = FastAPI()\nSTEPS = ["new", "paid", "shipped", "done"]\nORDERS = {7: "new", 8: "paid"}\n\n\nclass UnknownOrder(Exception):\n    pass\n\n\nclass WrongStep(Exception):\n    pass\n\n\ndef move(number, to):\n    if number not in ORDERS:\n        raise UnknownOrder(f"no order {number}")\n    if STEPS.index(to) != STEPS.index(ORDERS[number]) + 1:\n        raise WrongStep(f"order {number} is {ORDERS[number]}, so it cannot become {to}")\n    ORDERS[number] = to\n\n\n@app.post("/orders/{number}/move")\ndef move_order(number: int, to: str):\n    try:\n        move(number, to)\n    except Exception as error:\n        return {"detail": str(error)}\n    return {"number": number, "state": to}\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app, raise_server_exceptions=False)\ngo = lambda n, to: (lambda a: (a.status_code, a.json()))(c.post(f"/orders/{n}/move", params={"to": to}))\nassert go(7, "paid") == (200, {"number": 7, "state": "paid"}), go(7, "paid")\nassert go(8, "done") == (409, {"detail": "order 8 is paid, so it cannot become done"}), go(8, "done")\nassert go(5, "paid") == (404, {"detail": "no order 5"})\nassert go(7, "new")[0] == 422 and go(7, "lost")[0] == 422\nassert ORDERS == {7: "paid", 8: "paid"}' },
      [B('`@app.exception_handler(UnknownOrder)` فوق دالة تأخذ `(request, error)` وتعيد `JSONResponse(..., status_code=404)`.', '`@app.exception_handler(UnknownOrder)` above a function that takes `(request, error)` and returns a `JSONResponse(..., status_code=404)`.'), B('`to: Literal["paid", "shipped", "done"]`، واحذف `try`.', '`to: Literal["paid", "shipped", "done"]`, and take the `try` out.')],
      'from typing import Literal\n\nfrom fastapi import FastAPI\nfrom fastapi.responses import JSONResponse\n\napp = FastAPI()\nSTEPS = ["new", "paid", "shipped", "done"]\nORDERS = {7: "new", 8: "paid"}\n\n\nclass UnknownOrder(Exception):\n    pass\n\n\nclass WrongStep(Exception):\n    pass\n\n\ndef move(number, to):\n    if number not in ORDERS:\n        raise UnknownOrder(f"no order {number}")\n    if STEPS.index(to) != STEPS.index(ORDERS[number]) + 1:\n        raise WrongStep(f"order {number} is {ORDERS[number]}, so it cannot become {to}")\n    ORDERS[number] = to\n\n\n@app.exception_handler(UnknownOrder)\ndef unknown_order(request, error):\n    return JSONResponse({"detail": str(error)}, status_code=404)\n\n\n@app.exception_handler(WrongStep)\ndef wrong_step(request, error):\n    return JSONResponse({"detail": str(error)}, status_code=409)\n\n\n@app.post("/orders/{number}/move")\ndef move_order(number: int, to: Literal["paid", "shipped", "done"]):\n    move(number, to)\n    return {"number": number, "state": to}\n'),
    D(B('اكتب `make_app(key)`: ترفع `ValueError` إن كان المفتاح أقصر من 16 حرفاً، وتعيد تطبيقاً فيه `GET /health` مفتوحة، و`GET /orders` لا تفتح إلا بالمفتاح في `X-API-Key`، وغيره 401. قارن بـ `secrets.compare_digest`. ومفتاح فيه حروف عربية من المنادي لا يوقع التطبيق في 500.', 'Write `make_app(key)`: it raises a `ValueError` if the key is shorter than 16 letters, and returns an app with an open `GET /health` and a `GET /orders` that opens only for the key in `X-API-Key`, and is a 401 otherwise. Compare with `secrets.compare_digest`. A key from the caller with letters that are not English does not push the app into a 500.'),
      'from fastapi import FastAPI, Header, HTTPException\n\n\ndef make_app(key):\n    app = FastAPI()\n\n    @app.get("/orders")\n    def orders(x_api_key: str | None = Header(None)):\n        if x_api_key != key:\n            raise HTTPException(401)\n        return [1006, 1007]\n\n    return app\n',
      { test: 'from fastapi.testclient import TestClient\nimport secrets\nreal, calls = secrets.compare_digest, []\nsecrets.compare_digest = lambda a, b: calls.append(1) or real(a, b)\nfor weak in ("", "short", "x" * 15, None):\n    try:\n        make_app(weak)\n        ok = False\n    except ValueError:\n        ok = True\n    assert ok, weak\nKEY = "a-long-demo-key-1"\nc = TestClient(make_app(KEY), raise_server_exceptions=False)\nassert c.get("/health").status_code == 200\nassert c.get("/orders", headers={"X-API-Key": KEY}).json() == [1006, 1007]\nfor headers in ({}, {"X-API-Key": ""}, {"X-API-Key": KEY[:-1]}, {"X-API-Key": KEY + "1"}, {"X-API-Key": "مفتاح".encode()}):\n    assert c.get("/orders", headers=headers).status_code == 401, headers\nassert c.get("/orders?x_api_key=" + KEY).status_code == 401\nsecrets.compare_digest = real\nassert calls, "compare with secrets.compare_digest"' },
      [B('`if len(key or "") < 16: raise ValueError(...)` قبل كل شيء.', '`if len(key or "") < 16: raise ValueError(...)` before anything else.'), B('`secrets.compare_digest(x_api_key.encode(), key.encode())`، والقيمة الافتراضية للترويسة `""`.', '`secrets.compare_digest(x_api_key.encode(), key.encode())`, with `""` as the default of the header.')],
      'import secrets\n\nfrom fastapi import Depends, FastAPI, Header, HTTPException\n\n\ndef make_app(key):\n    if len(key or "") < 16:\n        raise ValueError("the key needs 16 letters or more")\n\n    def require_key(x_api_key: str = Header("")):\n        if not secrets.compare_digest(x_api_key.encode(), key.encode()):\n            raise HTTPException(401, "a valid X-API-Key is needed")\n\n    app = FastAPI()\n\n    @app.get("/health")\n    def health():\n        return {"status": "ok"}\n\n    @app.get("/orders", dependencies=[Depends(require_key)])\n    def orders():\n        return [1006, 1007]\n\n    return app\n'),
    D(B('جدول `KEYS` فيه بصمة كل مفتاح (`sha256`) واسم صاحبه وحقوقه. اكتب dependency تجعل `GET /stock` لمن له `read`، و`PUT /stock/{sku}?pieces=` (0 إلى 10000) لمن له `write`. مفتاح مجهول 401، وحق ناقص 403. و`PUT` تعيد `{"sku", "pieces", "by": اسم المنادي}`.', 'The table `KEYS` holds the hash of each key (`sha256`), the name of its owner, and their rights. Write dependencies so that `GET /stock` is for those with `read`, and `PUT /stock/{sku}?pieces=` (0 to 10000) for those with `write`. An unknown key is a 401, and a missing right is a 403. The `PUT` returns `{"sku", "pieces", "by": the name of the caller}`.'),
      'from hashlib import sha256\n\nfrom fastapi import FastAPI, Header\n\napp = FastAPI()\nKEYS = {sha256(b"key-one").hexdigest(): ("n8n", {"read", "write"}), sha256(b"key-two").hexdigest(): ("screen", {"read"})}\nSTOCK = {"PEN": 40}\n\n\n@app.get("/stock")\ndef stock():\n    return STOCK\n\n\n@app.put("/stock/{sku}")\ndef put(sku: str, pieces: int, x_api_key: str = Header("")):\n    STOCK[sku] = pieces\n    return {"sku": sku, "pieces": pieces, "by": x_api_key}\n',
      { test: 'from fastapi.testclient import TestClient\nc = TestClient(app, raise_server_exceptions=False)\none, two = {"X-API-Key": "key-one"}, {"X-API-Key": "key-two"}\nassert c.get("/stock").status_code == 401 and c.get("/stock", headers={"X-API-Key": "key-three"}).status_code == 401\nassert c.get("/stock", headers=one).json() == {"PEN": 40} == c.get("/stock", headers=two).json()\nassert c.put("/stock/PEN?pieces=5").status_code == 401 and c.put("/stock/PEN?pieces=5", headers=two).status_code == 403\nassert STOCK == {"PEN": 40}\na = c.put("/stock/PEN?pieces=5", headers=one)\nassert a.status_code == 200 and a.json() == {"sku": "PEN", "pieces": 5, "by": "n8n"}, a.text\nfor wrong in (-1, 10001):\n    assert c.put(f"/stock/PEN?pieces={wrong}", headers=one).status_code == 422' },
      [B('دالة تصنع dependency: `def need(right): def check(...): ... ; return check`، ثم `Depends(need("write"))`.', 'A function that makes a dependency: `def need(right): def check(...): ... ; return check`, and then `Depends(need("write"))`.'), B('`check` تعيد الاسم، فيصل إلى الدالة: `who: Annotated[str, Depends(need("write"))]`.', '`check` returns the name, so it gets to the function: `who: Annotated[str, Depends(need("write"))]`.')],
      'from hashlib import sha256\nfrom typing import Annotated\n\nfrom fastapi import Depends, FastAPI, Header, HTTPException, Query\n\napp = FastAPI()\nKEYS = {sha256(b"key-one").hexdigest(): ("n8n", {"read", "write"}), sha256(b"key-two").hexdigest(): ("screen", {"read"})}\nSTOCK = {"PEN": 40}\n\n\ndef need(right):\n    def check(x_api_key: Annotated[str, Header()] = ""):\n        name, rights = KEYS.get(sha256(x_api_key.encode()).hexdigest(), (None, set()))\n        if name is None:\n            raise HTTPException(401, "a valid X-API-Key is needed")\n        if right not in rights:\n            raise HTTPException(403, f"{name} has no right to {right}")\n        return name\n    return check\n\n\n@app.get("/stock", dependencies=[Depends(need("read"))])\ndef stock():\n    return STOCK\n\n\n@app.put("/stock/{sku}")\ndef put(sku: str, pieces: Annotated[int, Query(ge=0, le=10_000)], who: Annotated[str, Depends(need("write"))]):\n    STOCK[sku] = pieces\n    return {"sku": sku, "pieces": pieces, "by": who}\n'),
    D(B('قسّم التطبيق: `admin` من نوع `APIRouter` على `/admin` فيه `GET /admin/users` و`DELETE /admin/users/{name}` (204، أو 404)، وكله محمي بـ `require_admin`. و`public` فيه `GET /health`. وأغلق صفحات التوثيق الثلاث. دالة تُضاف إلى `admin` بعد ذلك يجب أن تكون محمية وحدها.', 'Split the app: `admin` is an `APIRouter` on `/admin` with `GET /admin/users` and `DELETE /admin/users/{name}` (a 204, or a 404), and all of it is protected by `require_admin`. `public` has `GET /health`. Close the three pages of the documentation too. A function that is added to `admin` later must be protected by itself.'),
      'from fastapi import APIRouter, FastAPI, Header, HTTPException\n\nUSERS = ["sara", "omar"]\n\n\ndef require_admin(x_admin: str = Header("")):\n    if x_admin != "demo":\n        raise HTTPException(401, "admins only")\n\n\npublic = APIRouter()\nadmin = APIRouter()\n\n\ndef make_app():\n    app = FastAPI()\n    app.include_router(admin)\n    return app\n',
      { test: 'from fastapi.testclient import TestClient\n@admin.get("/later")\ndef later():\n    return "secret"\nc = TestClient(make_app(), raise_server_exceptions=False)\nme = {"X-Admin": "demo"}\nassert c.get("/health").status_code == 200\nfor path in ("/admin/users", "/admin/later"):\n    assert c.get(path).status_code == 401 and c.get(path, headers=me).status_code == 200, path\nassert c.delete("/admin/users/sara").status_code == 401 and USERS == ["sara", "omar"]\na = c.delete("/admin/users/sara", headers=me)\nassert a.status_code == 204 and a.content == b"" and USERS == ["omar"]\nassert c.delete("/admin/users/sara", headers=me).status_code == 404\nassert c.get("/users", headers=me).status_code == 404\nassert [c.get(p).status_code for p in ("/docs", "/redoc", "/openapi.json")] == [404] * 3' },
      [B('`APIRouter(prefix="/admin", dependencies=[Depends(require_admin)])`', '`APIRouter(prefix="/admin", dependencies=[Depends(require_admin)])`'), B('`FastAPI(openapi_url=None)` تغلق الثلاث معاً.', '`FastAPI(openapi_url=None)` closes all three.')],
      'from fastapi import APIRouter, Depends, FastAPI, Header, HTTPException\n\nUSERS = ["sara", "omar"]\n\n\ndef require_admin(x_admin: str = Header("")):\n    if x_admin != "demo":\n        raise HTTPException(401, "admins only")\n\n\npublic = APIRouter()\nadmin = APIRouter(prefix="/admin", dependencies=[Depends(require_admin)])\n\n\n@public.get("/health")\ndef health():\n    return {"status": "ok"}\n\n\n@admin.get("/users")\ndef users():\n    return USERS\n\n\n@admin.delete("/users/{name}", status_code=204)\ndef delete(name: str):\n    if name not in USERS:\n        raise HTTPException(404, f"no user {name}")\n    USERS.remove(name)\n\n\ndef make_app():\n    app = FastAPI(openapi_url=None)\n    app.include_router(public)\n    app.include_router(admin)\n    return app\n'),
    D(B('اكتب `protect(app, log)` تضيف إلى أي تطبيق معالجين: خطأ مفاجئ يعيد 500 و`{"detail": "internal error", "id": رقم من 8 حروف}` وينادي `log(نص)` بنص فيه الرقم والمسار ونوع الخطأ ونصه. و422 بلا `input`: قائمة `{"field": "body.password", "problem": الرسالة}`. و`HTTPException` تبقى كما هي.', 'Write `protect(app, log)`, which adds two handlers to any app. A surprise error returns a 500 and `{"detail": "internal error", "id": a number of 8 letters}`, and calls `log(text)` with a text that holds the number, the path, and the type and text of the error. A 422 has no `input`: it is a list of `{"field": "body.password", "problem": the message}`. An `HTTPException` stays as it is.'),
      'from fastapi.responses import JSONResponse\n\n\ndef protect(app, log):\n    @app.exception_handler(Exception)\n    def surprise(request, error):\n        return JSONResponse({"detail": str(error)}, status_code=500)\n',
      { test: 'from fastapi import FastAPI, HTTPException\nfrom fastapi.testclient import TestClient\nfrom pydantic import BaseModel, Field\nclass Form(BaseModel):\n    password: str = Field(min_length=12)\napp, lines = FastAPI(), []\n@app.get("/boom")\ndef boom():\n    raise RuntimeError("table secret_prices is locked")\n@app.get("/gone")\ndef gone():\n    raise HTTPException(404, "not here")\n@app.post("/form")\ndef form(form: Form):\n    return 1\nprotect(app, lines.append)\nc = TestClient(app, raise_server_exceptions=False)\na, b = c.get("/boom"), c.get("/boom")\nassert a.status_code == 500 and set(a.json()) == {"detail", "id"} and a.json()["detail"] == "internal error", a.text\nassert len(a.json()["id"]) == 8 and a.json()["id"] != b.json()["id"] and "secret" not in a.text\nassert len(lines) == 2 and all(part in lines[0] for part in (a.json()["id"], "/boom", "RuntimeError", "secret_prices")), lines\na = c.post("/form", json={"password": "hello-you"})\nassert a.status_code == 422 and "hello-you" not in a.text, a.text\nassert a.json()["detail"][0]["field"] == "body.password" and "12" in a.json()["detail"][0]["problem"], a.text\nassert c.get("/gone").status_code == 404 and c.get("/gone").json() == {"detail": "not here"} and len(lines) == 2' },
      [B('`secrets.token_hex(4)` ثمانية حروف. و`type(error).__name__` نوع الخطأ.', '`secrets.token_hex(4)` is eight letters. `type(error).__name__` is the type of the error.'), B('`RequestValidationError` من `fastapi.exceptions`، و`".".join(map(str, m["loc"]))`.', '`RequestValidationError` is in `fastapi.exceptions`, and `".".join(map(str, m["loc"]))`.')],
      'import secrets\n\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import JSONResponse\n\n\ndef protect(app, log):\n    @app.exception_handler(Exception)\n    def surprise(request, error):\n        number = secrets.token_hex(4)\n        log(f"error {number} in {request.url.path}: {type(error).__name__}: {error}")\n        return JSONResponse({"detail": "internal error", "id": number}, status_code=500)\n\n    @app.exception_handler(RequestValidationError)\n    def wrong_shape(request, error):\n        detail = [{"field": ".".join(map(str, mistake["loc"])), "problem": mistake["msg"]} for mistake in error.errors()]\n        return JSONResponse({"detail": detail}, status_code=422)\n')
  ],
  code: [
    C(B('حد للطلبات في الدقيقة: 429 مع Retry-After', 'A limit on the requests in a minute: a 429 with Retry-After'), `import math
import time
from collections import deque
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.testclient import TestClient

class Limiter:
    """At most \`limit\` calls in \`seconds\` for each name. It counts inside one process only."""

    def __init__(self, limit, seconds, clock=time.monotonic):
        self.limit, self.seconds, self.clock, self.calls = limit, seconds, clock, {}

    def check(self, name):
        now, calls = self.clock(), self.calls.setdefault(name, deque())
        while calls and now - calls[0] >= self.seconds:
            calls.popleft()
        if len(calls) >= self.limit:
            wait = math.ceil(self.seconds - (now - calls[0]))
            raise HTTPException(429, f"too many requests: wait {wait} seconds", headers={"Retry-After": str(wait)})
        calls.append(now)

now = [0.0]                                            # a clock that the test moves by hand
limiter = Limiter(3, 60, clock=lambda: now[0])

def known_caller(x_api_key: str = Header("")):
    if x_api_key not in ("n8n-key", "screen-key"):     # first the key: strangers never fill the table
        raise HTTPException(401)
    limiter.check(x_api_key)

app = FastAPI(dependencies=[Depends(known_caller)])

@app.get("/orders")
def orders():
    return [1006]

client = TestClient(app)
call = lambda key: client.get("/orders", headers={"X-API-Key": key})
print([call("n8n-key").status_code for _ in range(4)], call("screen-key").status_code)
now[0] = 20
print(call("n8n-key").json(), call("n8n-key").headers["retry-after"])
now[0] = 61
print(call("n8n-key").status_code)`),
    C(B('ملف باسم يرسله المنادي، ولا شيء خارج المجلد', 'A file by the name that the caller sends, and nothing outside the folder'), `import tempfile
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.testclient import TestClient

base = Path(tempfile.mkdtemp())
REPORTS = base / "reports"
REPORTS.mkdir()
(REPORTS / "week-1.csv").write_text("day,total\\n2027-01-04,115\\n", encoding="utf-8")
(base / "passwords.txt").write_text("secret", encoding="utf-8")

app = FastAPI()

@app.get("/reports")
def names():
    return sorted(path.name for path in REPORTS.glob("*.csv"))

@app.get("/reports/{name:path}")
def report(name: str):
    path = (REPORTS / name).resolve()
    if path.parent != REPORTS.resolve() or path.suffix != ".csv" or not path.is_file():
        raise HTTPException(404, "no such report")             # the same answer for "not there" and "not for you"
    return FileResponse(path, filename=path.name)

client = TestClient(app)
print(client.get("/reports").json(), client.get("/reports/week-1.csv").text.split())
for name in ("week-2.csv", "..%2Fpasswords.txt", "%2E%2E%2F%2E%2E%2Fpasswords.txt", "C:%5CWindows%5Cwin.ini"):
    print(name, client.get("/reports/" + name).status_code)`)
  ],
  words: [
    W('dependency injection', 'أن تصل إلى الدالة حاجاتها من الخارج', 'giving a function what it needs from outside', 'The tests use dependency injection to swap the database.'),
    W('unauthorized', 'غير معروف أو بلا إذن', 'not known, or with no permission', 'A 401 means Unauthorized: send your key.'),
    W('policy', 'سياسة: قاعدة تقرر ما يُسمح به', 'a rule that decides what is allowed', 'The CORS policy of the browser blocked the page.'),
    W('to expose', 'يكشف', 'to let others see what was hidden', 'The error message exposed the name of a table.'),
    W('router', 'مجموعة عناوين في ملف واحد', 'a group of addresses in one file', 'The admin router needs a key.'),
    W('to guess', 'يخمن', 'to try without knowing', 'Nobody can guess a key of 43 letters.')
  ],
  read: [
    R('FastAPI: Handling Errors', 'https://fastapi.tiangolo.com/tutorial/handling-errors/', 'المعالجات، وكيف تستعمل المعالج الأصلي مع معالجك.', 'The handlers, and how to use the original one next to your own.'),
    R('OWASP API Security Top 10', 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/', 'اقرأ العناوين العشرة والسطر الأول من كل واحد.', 'Read the ten titles, and the first line of each.')
  ],
  challenge: B('خذ تطبيق اليوم الأول واجعله يجيب عن هذه الأسئلة الخمسة بـ «نعم»: هل يرفض أن يبدأ بلا مفتاح؟ وهل كل عنوان جديد محمي وحده؟ وهل لكل قائمة حد؟ وهل 500 لا يكشف شيئاً؟ وهل تجد خطأ الأمس في السجل برقمه؟',
    'Take the app of day 1, and make it answer “yes” to these five questions: does it refuse to start without a key? is each new address protected by itself? does each list have a limit? does a 500 show nothing? and can you find the error of yesterday in the log by its number?'),
  quiz: [
    Q(B('المفتاح صحيح، لكن صاحبه لا يحق له الحذف. أي رمز؟', 'The key is right, but its owner has no right to delete. Which code?'), ['403', '401', '404', '422'], B('401 تعني: لا أعرفك. و403 تعني: أعرفك، وهذا ليس لك.', 'A 401 means: I do not know you. A 403 means: I know you, and this is not for you.')),
    Q(B('لماذا `secrets.compare_digest` ولا `==`؟', 'Why `secrets.compare_digest`, and not `==`?'), [B('وقتها لا يكشف كم حرفاً صحيحاً', 'Its time does not tell how many letters are right'), B('تشفر المفتاح قبل المقارنة', 'It encrypts the key before the comparison'), B('تتجاهل حالة الحروف والمسافات', 'It ignores capitals and spaces'), B('أسرع من `==` في النصوص الطويلة', 'It is faster than `==` on long texts')], B('`==` تتوقف عند أول اختلاف، فمن يقيس الوقت آلاف المرات يخمن حرفاً حرفاً.', '`==` stops at the first difference, so one who measures the time thousands of times can guess letter by letter.')),
    Q(B('نُسي المتغير، والفحص `if key != os.environ.get("SHOP_API_KEY")`. من يدخل؟', 'The variable was forgotten, and the check is `if key != os.environ.get("SHOP_API_KEY")`. Who gets in?'), [B('كل من لا يرسل مفتاحاً', 'Everyone who sends no key'), B('لا أحد، فالمفتاح فارغ', 'Nobody, as the key is empty'), B('من يرسل كلمة `None`', 'Whoever sends the word `None`'), B('لا أحد، فالبرنامج يتوقف', 'Nobody, as the program stops')], B('`None != None` خطأ، فلا يُرفض. لذلك يرفض البرنامج أن يبدأ بلا مفتاح.', '`None != None` is false, so they are not refused. That is why the program must not start without a key.')),
    Q(B('ضبطت `allow_origins=["https://shop.example"]`. من يُمنع من مناداة الـ API؟', 'You set `allow_origins=["https://shop.example"]`. Who is stopped from calling the API?'), [B('صفحات المواقع الأخرى في المتصفح فقط', 'Only pages of other sites, in a browser'), B('كل جهاز خارج `shop.example`', 'Each computer outside `shop.example`'), B('`curl` وn8n والسكربتات', '`curl`, n8n and scripts'), B('من ليس معه مفتاح صحيح', 'Whoever has no right key')], B('المتصفح هو الذي يطبق CORS. وغيره لا يسأل عنه، فالحماية بالمفتاح.', 'It is the browser that applies CORS. Nothing else asks about it, so the protection is the key.')),
    Q(B('ظهر 500 عند زميل. ماذا يجب أن يرى؟', 'A colleague gets a 500. What should they see?'), [B('جملة قصيرة ورقم الخطأ في سجلك', 'A short line, and the number of the error in your log'), B('نص `str(error)` ليصلحه بنفسه', 'The text of `str(error)`, to repair it themselves'), B('الـ traceback كاملاً ليرسله إليك', 'The whole traceback, to send it to you'), B('رمز 200 مع `{"ok": false}`', 'A 200 with `{"ok": false}`')], B('بالرقم تجد التفاصيل في سجلك في ثانية، والغريب لا يعرف شيئاً عن داخلك.', 'With the number you find the details in your log in a second, and a stranger learns nothing about the inside.')),
    Q(B('أين تضع فحص المفتاح لعشرين endpoint في ملف واحد؟', 'Where do you put the key check for twenty endpoints in one file?'), [B('على الـ router: `dependencies=[...]`', 'On the router: `dependencies=[...]`'), B('سطر في أول كل دالة من العشرين', 'A line at the top of each of the twenty'), B('في `allow_headers` عند CORS', 'In `allow_headers`, with CORS'), B('في نموذج Pydantic لكل طلب', 'In the Pydantic model of each request')], B('فالدالة الحادية والعشرون محمية وحدها، وإن نسيت.', 'So the twenty-first function is protected by itself, even if you forget.')),
    T(B('أي رمز حالة يعني «طلباتك كثيرة، انتظر»؟', 'Which status code means “too many requests, so wait”?'), ['429'], B('ومعه ترويسة `Retry-After` بعدد الثواني، ويفهمها كثير من البرامج.', 'It comes with a `Retry-After` header that says how many seconds, and many programs understand it.')),
    T(B('اكتب ما يوضع في المزخرف ليعمل `require_key` قبل الدالة دون أن تحتاج إلى نتيجته: `@app.get("/x", ____)`', 'Write what goes into the decorator so that `require_key` runs before the function, when you do not need its result: `@app.get("/x", ____)`'), ['dependencies=[Depends(require_key)]', 'dependencies = [Depends(require_key)]'], B('قائمة من `Depends`، والدالة بلا أقواس بعدها.', 'It is a list of `Depends`, and the function has no brackets after it.')),
    O(B('رتّب ما يحدث لـ `DELETE /orders/7` بمفتاح للقراءة فقط.', 'Put in order what happens to `DELETE /orders/7` with a key that may only read.'), [B('يصل الطلب ومعه الترويسة', 'The request comes, with the header'), B('تجد FastAPI العنوان والفعل', 'FastAPI finds the address and the method'), B('`caller` تعرف صاحب المفتاح', '`caller` finds the owner of the key'), B('`editor` لا تجد حق الكتابة', '`editor` does not find the right to write'), B('يخرج 403، ولا تُنادى دالة الحذف', 'A 403 goes out, and the delete function is not called')], B('السلسلة تتوقف عند أول رفض، فلا يصل الطلب إلى دالتك.', 'The chain stops at the first refusal, so the request never gets to your function.'))
  ]
};
