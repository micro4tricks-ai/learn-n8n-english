// Python week 35, day 1 — a large app that stays clear: the work apart from the door, settings that are checked before anything starts, what lives as long as the app and as long as a request, one table of errors, and a clock that a test can set.
// Checked 2027-01-01 with Python 3.14.10 and FastAPI 0.165.0 and 0.170.9 / Starlette 1.11.2 / Pydantic 2.14.4, and in the page with FastAPI 0.136.1. pydantic-settings is described and not run here: fastapi[standard] brings it.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تطبيق كبير وواضح', 'A large app that stays clear'),
  goal: B('تفصل العمل عن الويب، وتفحص الإعدادات قبل أن يبدأ الخادم، وتعرف ماذا يعيش مع التطبيق وماذا مع الطلب، وتعيد كل خطأ بشكل واحد، وتختبر قاعدة «لا رسائل في الليل» عند الظهر.',
    'You keep the work apart from the web, check the settings before the server starts, know what lives as long as the app and what as long as a request, send each error in the same shape, and test the rule “no messages at night” at noon.'),
  learn: [
    L(B('العمل بعيداً عن الباب', 'The work, apart from the door'),
      B('هذا الأسبوع تبني **مكتب توصيل**: المتاجر تُدخل طروداً، والمكتب يضعها في سيارات، والسيارات تقول ماذا حدث لكل طرد. ولهذا العمل أكثر من باب: الويب، وعامل في الخلفية، وسكربت تشغّله في الليل لتُصلح شيئاً. فأين تكتب القاعدة «طرد سُلّم لا يخرج مرة ثانية»؟\n\nإن كتبتها في دالة المسار فلن يعرفها إلا الويب. فاقسم التطبيق:\n\n- **الباب** (`app.py`): يقرأ الطلب، وينادي العمل، ويعيد الجواب. بضعة أسطر لكل دالة.\n- **العمل** (`desk.py`)، واسمه **service layer**: القواعد والخطوات. لا يستورد FastAPI، ولا يعرف ما هو `409`.\n- **قاعدة البيانات**: الجداول وقيودها.\n\nسؤال سريع لكل سطر: هل يبقى صحيحاً لو ناداه سكربت؟ إن كان نعم فمكانه العمل.\n\nو**مصنع التطبيق** (app factory) دالة تبني التطبيق وتعيده: `create_app(desk)`. فكل اختبار يأخذ تطبيقاً جديداً بمكتب جديد، ولا يُفتح شيء لمجرد `import`.\n\nولا تبدأ بهذا في تطبيق من ثلاثة مسارات. ابدأ به حين يظهر الباب الثاني.',
        'This week you build a **delivery desk**: shops bring parcels, the desk puts them into vans, and the vans say what became of each one. This work has more than one door: the web, a worker in the background, and a script that you run at night to put something right. So where do you write the rule “a parcel that was delivered does not go out again”?\n\nIf it is in the function of the route, only the web knows it. So divide the app:\n\n- **The door** (`app.py`): it reads the request, calls the work, and returns the answer. A few lines for each function.\n- **The work** (`desk.py`), which is called the **service layer**: the rules and the steps. It does not import FastAPI, and does not know what a `409` is.\n- **The database**: the tables and their constraints.\n\nA quick question for each line: would it still be right if a script called it? If yes, it belongs to the work.\n\nAn **app factory** is a function that builds the app and returns it: `create_app(desk)`. So each test gets a new app with a new desk, and nothing is opened just because of an `import`.\n\nDo not begin like this with an app of three routes. Begin when the second door appears.'),
      `from dataclasses import dataclass
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient

# ----- desk.py: the work. Not a word about the web -----
class WrongState(Exception): ...

@dataclass
class Parcel:
    number: int
    city: str
    state: str = "waiting"

class Desk:
    def __init__(self):
        self.parcels = {7: Parcel(7, "Jeddah"), 8: Parcel(8, "Abha", "delivered")}

    def send_out(self, number, van):
        parcel = self.parcels[number]
        if parcel.state != "waiting":
            raise WrongState(f"parcel {number} is {parcel.state}, so no van can take it")
        parcel.state = f"in van {van}"
        return parcel

# ----- app.py: the door. Each function is three lines long -----
def create_app(desk):
    app = FastAPI()

    @app.exception_handler(WrongState)
    def wrong_state(request, error):
        return JSONResponse({"detail": str(error)}, 409)

    @app.post("/parcels/{number}/van/{van}")
    def send_out(number: int, van: int):
        return desk.send_out(number, van)

    return app

# A script, a worker and the web use the same work:
desk = Desk()
print("script:", desk.send_out(7, van=3))
web = TestClient(create_app(Desk()))                  # a second app, with a desk of its own
print("web:   ", web.post("/parcels/7/van/3").json())
print("web:   ", web.post("/parcels/8/van/3").status_code, web.post("/parcels/8/van/3").json())`,
      B('كُتبت القاعدة «لا استرداد بعد 14 يوماً» داخل مسار الويب. بعد شهر أضاف زميل سكربتاً يقرأ الطلبات من Excel، فمرّ 60 استرداداً قديماً. لم يخطئ الزميل: لا شيء قال له إن القاعدة هناك.', 'The rule “no refund after 14 days” was written inside a route. A month later a colleague added a script that reads the requests from Excel, and 60 old refunds went through. The colleague made no mistake: nothing said that the rule was there.'), { run: 1 }),
    L(B('الإعدادات: كل الأخطاء دفعة واحدة', 'Settings: all mistakes at once'),
      B('ما يختلف بين جهازك والخادم لا يُكتب في الكود: مكان القاعدة، والسر، ومدة الدخول. كلها تأتي من متغيرات البيئة. والخطأ الشائع ليس في قراءتها، بل في **وقت** قراءتها: `os.environ["KEY"]` في وسط دالة لا ينكسر عند النشر، بل بعد ساعات، مع أول زبون يصل إليها.\n\n**اقرأها كلها مرة واحدة عند البداية، وافحصها، ولا تبدأ إن كان فيها خطأ.**\n\nفي المثال نموذج Pydantic واحد:\n\n- النص `"600"` يصير عدداً، و`"24h"` يُرفض.\n- الحدود مكتوبة: سر من 32 حرفاً على الأقل، ومدة لا تزيد على ساعة.\n- كل الأخطاء تظهر **معاً**، فلا تنشر ثلاث مرات لتصلح ثلاثة.\n- `SecretStr` يُطبع نجوماً، و`hide_input_in_errors` يمنع القيمة من الظهور في رسالة الخطأ. السجل يقرؤه كثيرون.\n- `frozen`: لا أحد يغيّرها في منتصف اليوم.\n- `extra="forbid"`: اسم يبدأ بـ `DESK_` ولا نعرفه خطأ أيضاً. بلا هذا يمر `DESK_ACESS_SECONDS` بلا كلمة، وتعمل القيمة الأصلية، ولا يعرف أحد.\n\nومكتبة **pydantic-settings** تعطيك هذا جاهزاً: `class Settings(BaseSettings)` مع `env_prefix="DESK_"`، وتقرأ ملف `.env` أيضاً، وهي تأتي مع `fastapi[standard]`. كتبناها هنا في بضعة أسطر لترى أن الفكرة في **متى**، لا في المكتبة.',
        'What differs between your computer and the server is not written in the code: where the database is, the secret, how long a pass lasts. All of it comes from environment variables. The common mistake is not in how you read them, but **when**: an `os.environ["KEY"]` in the middle of a function does not break at the release. It breaks hours later, with the first customer who gets there.\n\n**Read all of them once, at the start, check them, and do not start if something is wrong.**\n\nIn the example this is one Pydantic model:\n\n- The text `"600"` becomes a number, and `"24h"` is refused.\n- The limits are written down: a secret of at least 32 characters, and a pass of at most one hour.\n- All of the mistakes appear **together**, so you do not release three times to repair three.\n- A `SecretStr` is printed as stars, and `hide_input_in_errors` keeps the value out of the error message. Many people read a log.\n- `frozen`: nobody changes them in the middle of the day.\n- `extra="forbid"`: a name with `DESK_` that we do not know is a mistake, too. Without it a `DESK_ACESS_SECONDS` says nothing, the default is used, and nobody finds out.\n\nThe library **pydantic-settings** gives you this ready to use: `class Settings(BaseSettings)` with `env_prefix="DESK_"`. It reads a `.env` file as well, and comes with `fastapi[standard]`. We wrote it in a few lines here, so that you see that the point is **when**, and not the library.'),
      `from pydantic import BaseModel, ConfigDict, Field, SecretStr, ValidationError

class Settings(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid", hide_input_in_errors=True)
    database: str
    token_secret: SecretStr = Field(min_length=32)
    access_seconds: int = Field(900, ge=1, le=3600)

    @classmethod
    def load(cls, env):
        return cls.model_validate({name.removeprefix("DESK_").lower(): value for name, value in env.items()
                                   if name.startswith("DESK_") and value.strip()})

# The night of the release: one name with a letter missing, one value that is too short, and one in hours
try:
    Settings.load({"PATH": "/bin", "DESK_DATABSE": "desk.sqlite", "DESK_TOKEN_SECRET": "secret123", "DESK_ACCESS_SECONDS": "24h"})
except ValidationError as error:
    for line in error.errors():
        print(f"DESK_{line['loc'][0].upper()}: {line['msg']}")

good = Settings.load({"DESK_DATABASE": "desk.sqlite", "DESK_TOKEN_SECRET": "x" * 43, "DESK_ACCESS_SECONDS": "600"})
print(good)
print(good.access_seconds + 60, len(good.token_secret.get_secret_value()))`,
      B('نُشر الإصدار يوم الخميس، ونُسي متغير واحد: مفتاح بوابة الدفع. فُتحت الصفحات كلها بلا خطأ. وأول من عرف كان زبوناً ضغط «ادفع» يوم الجمعة.', 'A version was released on a Thursday, and one variable was forgotten: the key of the payment service. All of the pages opened without an error. The first to find out was a customer who pressed “pay” on Friday.'), { run: 1 }),
    L(B('ما يعيش مع التطبيق، وما يعيش مع الطلب', 'What lives with the app, and what with a request'),
      B('في الخادم عمران مختلفان:\n\n- **عمر التطبيق:** مجمع اتصالات مثلاً. يُفتح مرة عند البداية، ويُغلق عند الإيقاف. مكانه **lifespan**: دالة فيها `yield` واحد، ما قبله بداية وما بعده نهاية.\n- **عمر الطلب:** اتصال واحد. يُؤخذ لكل طلب، ويُعاد بعده. مكانه تبعية فيها `yield`، داخل `try … finally`.\n\nاتبع ترتيب الأسطر المطبوعة: التطبيق صُنع ولا شيء مفتوح. ثم `START`. ثم لكل طلب: أخذ، وعمل، وإعادة. **وحتى حين انكسر الطلب الثاني عاد الاتصال**، وهذا عمل `finally`.\n\nوأربع ملاحظات من الواقع:\n\n- مع أربعة عمال لـ uvicorn تعمل البداية **أربع مرات، وفي اللحظة نفسها**. فليكن فيها ما يحتمل التكرار فقط: `CREATE TABLE IF NOT EXISTS` نعم، وبريد «بدأنا العمل» لا. وحين شغّلنا أربعة برامج معاً على ملف جديد سمع بعضها `database is locked` رغم المهلة: لذلك تعيد `connect` في `database.py` المحاولة.\n- في الاختبار لا تعمل إلا مع `with TestClient(app)`. بلا `with` لا بداية ولا نهاية.\n- التبعية تبقى مفتوحة **حتى ينتهي إرسال الجواب**. في جواب عادي لا تشعر بذلك. وفي بث يدوم ساعات (اليوم الرابع) يبقى الاتصال محجوزاً ساعات. و`Depends(database, scope="function")` تعيده قبل الإرسال.\n- منذ FastAPI 0.166 تستطيع أن تكتب المجمع نفسه تبعية: `Depends(pool, scope="lifespan")` تُفتح مرة واحدة عند البداية. وفي نسخة أقدم تُفتح مع كل طلب **بلا أي خطأ**، فانظر إلى نسختك أولاً.',
        'In a server there are two lengths of life:\n\n- **As long as the app:** a pool of connections, for example. It is opened once at the start, and closed at the stop. Its place is the **lifespan**: a function with one `yield`. What stands before it is the start, and what stands after it is the end.\n- **As long as a request:** one connection. It is taken for each request, and given back after it. Its place is a dependency with a `yield`, inside `try … finally`.\n\nFollow the printed lines in order: the app is made, and nothing is open. Then `START`. Then for each request: take, work, give back. **Even when the second request broke, the connection came back**, and that is the work of `finally`.\n\nFour things from real life:\n\n- With four uvicorn workers, the start runs **four times, and at the same moment**. So it may contain only what can be done again: `CREATE TABLE IF NOT EXISTS` yes, and a mail “we have started” no. When we started four programs at once on a new file, some of them heard `database is locked` in spite of the timeout: that is why `connect` in `database.py` tries again.\n- In a test it runs only with `with TestClient(app)`. Without the `with` there is no start and no end.\n- A dependency stays open **until the whole answer is sent**. With an ordinary answer you do not feel that. With a stream that goes on for hours (day 4), the connection is taken for hours. `Depends(database, scope="function")` gives it back before the sending.\n- Since FastAPI 0.166 you can write the pool itself as a dependency: `Depends(pool, scope="lifespan")` is opened once, at the start. In an older version it is opened for each request, **without any error**, so look at your version first.'),
      `from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI, Request
from fastapi.testclient import TestClient

@asynccontextmanager
async def lifespan(app):
    print("START  the pool of connections opens")
    app.state.pool = ["connection 1", "connection 2"]
    yield                                             # the server works here, for days
    print("STOP   the pool closes")

def database(request: Request):
    connection = request.app.state.pool.pop()
    print("  take ", connection)
    try:
        yield connection
    finally:
        request.app.state.pool.append(connection)
        print("  back ", connection)

Database = Annotated[str, Depends(database)]
app = FastAPI(lifespan=lifespan)

@app.get("/parcels/{number}")
def parcel(number: int, db: Database):
    print("  work  with", db)
    return {"number": number, "left": 100 // number}

print("the app is made, and nothing is open")
with TestClient(app, raise_server_exceptions=False) as web:
    print(web.get("/parcels/7").json())
    print(web.get("/parcels/0").status_code, "and the connection is back all the same")`,
      B('أُخذ الاتصال بلا `finally`. كل خطأ كان يأكل اتصالاً، ولم يلاحظ أحد. ومع العشرين توقف الموقع كله، وآخر سطر في السجل كان عن شيء لا علاقة له بالأمر.', 'The connection was taken without a `finally`. Each error ate one of them, and nobody noticed. At the twentieth the whole site stood still, and the last line in the log was about something else.'), { run: 1 }),
    L(B('مكان واحد يعرف رموز HTTP', 'One place that knows the HTTP codes'),
      B('في الأسبوع 21 كتبت معالجاً لخطأ واحد. في تطبيق كبير عندك ثلاثون خطأً، فلا تكتب ثلاثين معالجاً، ولا تضع `HTTPException(409)` داخل العمل.\n\n**الأخطاء شجرة.** ‏`Problem` أب لكل ما يفهمه المنادي، وتحته `NotThere` و`NotAllowed` و`WrongState`. وجدول واحد، `CODES`، يقول أي رمز لأي نوع. والنوع الجديد يرث رمز أبيه: `AlreadyPaid` لم يحتج إلى أي سطر.\n\n**والجواب بشكل واحد دائماً.** لهذا الشكل معيار اسمه **problem details** (RFC 9457)، ونوعه `application/problem+json`: ‏`status` و`title` للبرنامج، و`detail` للإنسان، وتزيد ما يلزمك. هنا زدنا `fields`. وشكل `422` الأصلي في FastAPI مختلف، فحوّلناه أيضاً: من يكتب الواجهة يكتب قراءة واحدة.\n\n**وما لم تتوقعه** له المعالج الأخير: الحقيقة كلها في سجلك، وجملة مهذبة للخارج. في المثال بقي `KeyError 3` عندنا.\n\nوسؤال عن كل رسالة: هل يعرف القارئ ماذا يفعل بعدها؟ «الطرد 2 مدفوع. افتح مرتجعاً بدلاً منه» أفضل من «حالة غير صالحة».',
        'In week 21 you wrote a handler for one error. In a large app there are thirty. Do not write thirty handlers, and do not put an `HTTPException(409)` into the work.\n\n**The errors are a tree.** `Problem` is the parent of all that the caller can understand, and below it there are `NotThere`, `NotAllowed` and `WrongState`. One table, `CODES`, says which code belongs to which kind. A new kind gets the code of its parent: `AlreadyPaid` did not need a single line.\n\n**And the answer always has the same shape.** There is a standard for it, called **problem details** (RFC 9457), with the type `application/problem+json`: the `status` and the `title` are for a program, the `detail` is for a person, and you add what you need. Here we added `fields`. The `422` of FastAPI has another shape by default, so we changed that one, too: whoever writes the front end has to read one shape.\n\n**What you did not expect** goes to the last handler: the whole truth into your log, and a polite sentence to the outside. In the example the `KeyError 3` stayed with us.\n\nA question for each message: does the reader know what to do next? “Parcel 2 is paid. Open a return in its place.” is better than “invalid state”.'),
      `from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient
from http import HTTPStatus
from pydantic import BaseModel, Field

class Problem(Exception): ...
class NotThere(Problem): ...
class NotAllowed(Problem): ...
class WrongState(Problem): ...
class AlreadyPaid(WrongState): ...                    # new last week, and it needs no line below
CODES = {NotThere: 404, NotAllowed: 403, WrongState: 409}

def answer(status, detail, **more):
    return JSONResponse({"title": HTTPStatus(status).phrase, "status": status, "detail": detail, **more}, status, media_type="application/problem+json")

app = FastAPI()

@app.exception_handler(Problem)
def ours(request, error):
    return answer(next((code for kind, code in CODES.items() if isinstance(error, kind)), 400), str(error))

@app.exception_handler(RequestValidationError)
def wrong_shape(request, error):
    return answer(422, "Some fields are not right.", fields={".".join(map(str, line["loc"][1:])): line["msg"] for line in error.errors()})

@app.exception_handler(Exception)
def not_expected(request, error):
    print("  log:", type(error).__name__, error)      # the real thing stays here
    return answer(500, "This is a mistake on our side. It has been written down.")

class New(BaseModel):
    city: str = Field(min_length=2)
    grams: int = Field(gt=0)

@app.post("/parcels")
def create(new: New):
    return {"number": 9}

@app.get("/parcels/{number}")
def one(number: int):
    if number == 1: raise NotThere("There is no parcel 1.")
    if number == 2: raise AlreadyPaid("Parcel 2 is paid. Open a return in its place.")
    return {"boxes": {7: 1}[number]}                  # 3 is not expected

web = TestClient(app, raise_server_exceptions=False)
for reply in (web.get("/parcels/1"), web.get("/parcels/2"), web.post("/parcels", json={"city": "J", "grams": "many"}), web.get("/parcels/3")):
    print(reply.json())`,
      B('كل مبرمج أعاد الخطأ بشكله: `error`، و`message`، و`msg`، ونصاً بلا JSON. كتب فريق الواجهة 14 حالة. وفي الخامسة عشرة رأى الزبون على الشاشة كلمة `undefined`.', 'Each programmer sent errors in a shape of their own: `error`, `message`, `msg`, and a text without JSON. The people of the front end wrote 14 cases. At the fifteenth, the customer saw the word `undefined` on the screen.'), { run: 1 }),
    L(B('الساعة ضيف، والبريد ضيف', 'The clock is a guest, and so is the mail'),
      B('كيف تختبر «لا رسائل بعد التاسعة مساءً»؟ لن تنتظر حتى التاسعة، ولن ترسل رسالة حقيقية.\n\nاجعل كل ما هو **خارج برنامجك** تبعية: الساعة، ومرسل الرسائل، والطابعة، والأرقام العشوائية. الدالة تطلبها ولا تصنعها. وفي الاختبار تبدّلها بسطر:\n\n`app.dependency_overrides[now] = lambda: …`\n\nوالمفتاح هنا هو **الدالة نفسها**، لا اسمها.\n\nفي المثال جرّبنا أربع ساعات في لحظة، و«الدفتر» يحفظ ما كان سيُرسل. انظر إلى الساعات المختارة: 07 و08 و20 و21. الأخطاء تسكن عند الحدود، لا في الثالثة ظهراً.\n\nوعادتان:\n\n- امسح التبديل بعد كل اختبار (`clear()`)، وإلا أخذ الاختبار التالي ساعتك.\n- **بدّل الأطراف، لا القلب.** القواعد والصلاحيات وقاعدة البيانات تبقى حقيقية. من يضع قاموساً مكان قاعدة البيانات يختبر القاموس.',
        'How do you test “no messages after nine in the evening”? You will not wait until nine, and you will not send a real message.\n\nMake a dependency of everything that is **outside of your program**: the clock, the service that sends messages, the printer, random numbers. The function asks for them, and does not make them. In a test you replace one with a line:\n\n`app.dependency_overrides[now] = lambda: …`\n\nThe key is **the function itself**, and not its name.\n\nIn the example we try four hours in a moment, and the “notebook” keeps what would have been sent. Look at the hours we chose: 07, 08, 20 and 21. Mistakes live at the edges, and not at three in the afternoon.\n\nTwo habits:\n\n- Clear the overrides after each test (`clear()`), or the next one gets your clock.\n- **Replace the edges, and not the heart.** The rules, the permissions and the database stay real. Whoever puts a dictionary in the place of the database tests the dictionary.'),
      `from datetime import datetime, timedelta, timezone
from typing import Annotated
from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient

# ----- the app -----
def now() -> datetime:
    return datetime.now(timezone.utc)

class TextMessages:
    def send(self, phone, text):
        raise RuntimeError("this would cost money and wake somebody up")

def messages() -> TextMessages:
    return TextMessages()

app = FastAPI()

@app.post("/parcels/{number}/late")
def late(number: int, at: Annotated[datetime, Depends(now)], sms: Annotated[TextMessages, Depends(messages)]):
    if not 8 <= (at + timedelta(hours=3)).hour < 21:  # Riyadh
        return {"sent": False, "why": "not at night"}
    sms.send("0500000000", f"Parcel {number} comes tomorrow.")
    return {"sent": True}

# ----- the tests -----
class Notebook:
    def __init__(self):
        self.sent = []
    def send(self, phone, text):
        self.sent.append(text)

notebook = Notebook()
app.dependency_overrides[messages] = lambda: notebook
web = TestClient(app)
for hour in (4, 5, 17, 18):
    app.dependency_overrides[now] = lambda: datetime(2027, 1, 5, hour, 0, tzinfo=timezone.utc)
    print(f"{hour + 3:02}:00 in Riyadh:", web.post("/parcels/7/late").json())
print(notebook.sent)
app.dependency_overrides.clear()                      # or the next test gets this clock, too
print(len(app.dependency_overrides), "left over")`,
      B('أرسلت الاختبارات رسائل حقيقية إلى 300 زبون في الثانية صباحاً. كان مرسل الرسائل يُصنع داخل الدالة، والمفتاح الحقيقي في ملف `.env` على الجهاز نفسه.', 'The tests sent real messages to 300 customers at two in the morning. The sender was made inside the function, and the real key was in the `.env` file of the same computer.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول أضف قاعدة: السيارة 9 في الصيانة ولا تأخذ طرداً. أين كتبتها؟', 'In the first example, add a rule: van 9 is being repaired, and takes no parcel. Where did you write it?', 'سطران في `Desk.send_out`. السكربت والويب يعرفانها معاً، و`create_app` لم يُلمس.', 'Two lines in `Desk.send_out`. The script and the web both know it, and `create_app` was not touched.'),
    P('في المثال الثاني احذف `hide_input_in_errors=True`، واطبع `error` نفسه بدل الحلقة.', 'In the second example, delete `hide_input_in_errors=True`, and print the `error` itself in place of the loop.', 'يظهر `input_value=\'secret123\'` كاملاً. هذا السطر كان سيذهب إلى سجل يقرؤه عشرة أشخاص.', 'You see `input_value=\'secret123\'` in full. This line would have gone into a log that ten people read.'),
    P('في المثال الثالث اجعل التبعية بلا `try` و`finally`، ثم اطلب `/parcels/0` ثلاث مرات.', 'In the third example, take the `try` and the `finally` out of the dependency, and then ask for `/parcels/0` three times.', 'أول خطأين يأكلان الاتصالين. والثالث ينكسر في `pop` قبل أن يصل إلى عملك: الخطأ الآن يظهر في مكان بريء.', 'The first two errors eat the two connections. The third breaks in the `pop`, before it gets to your work: now the error shows up in an innocent place.'),
    P('في المثال الثالث ضع `web = TestClient(app, raise_server_exceptions=False)` بدل `with`.', 'In the third example, write `web = TestClient(app, raise_server_exceptions=False)` in place of the `with`.', 'لا `START`، وكل طلب `500`: لا يوجد `app.state.pool` أصلاً. تذكّر هذا حين «يعمل الخادم ولا تعمل الاختبارات».', 'There is no `START`, and each request is a `500`: there is no `app.state.pool` at all. Remember it when “the server works and the tests do not”.'),
    P('انسخ `settings.py` إلى مشروع هذا الأسبوع، وشغّله بلا متغيرات: `python settings.py`.', 'Copy `settings.py` into the project of this week, and run it without any variables: `python settings.py`.', 'سطران يسميان `DESK_DATABASE` و`DESK_TOKEN_SECRET`، ورمز خروج 2. لا traceback: من يقرأ هذا في الثالثة صباحاً يحتاج إلى اسم المتغير فقط.', 'Two lines with the names `DESK_DATABASE` and `DESK_TOKEN_SECRET`, and the exit code 2. There is no traceback: whoever reads this at three in the morning needs only the name of the variable.'),
    P('في المثال الخامس أضف: لا رسائل يوم الجمعة قبل الواحدة ظهراً. أي أوقات ستجرب؟', 'In the fifth example, add this: no messages on Friday before one in the afternoon. Which times will you try?', 'الجمعة 12:59 والجمعة 13:00، والخميس 12:59 لتتأكد أنك لم تكسر بقية الأيام. والجمعة في الرياض، لا في UTC.', 'Friday 12:59 and Friday 13:00, and Thursday 12:59, to be sure that the other days still work. And it is Friday in Riyadh, not in UTC.')
  ],
  drills: [
    D(B('القاعدة هنا داخل المسار. انقلها: اكتب `class Orders` فيها `cancel(number)`، ترفع `NotThere` لرقم غير موجود و`WrongState` لطلب حالته ليست `"new"`، وإلا تجعل الحالة `"cancelled"` وتعيد الطلب. و`create_app(orders)` تعيد تطبيقاً فيه `POST /orders/{number}/cancel`، ويحوّل الخطأين إلى `404` و`409` مع `{"detail": النص}`. ولا كلمة عن HTTP داخل `Orders`.', 'Here the rule is inside the route. Move it: write a `class Orders` with `cancel(number)`, which raises `NotThere` for a number that does not exist and `WrongState` for an order whose state is not `"new"`. Else it makes the state `"cancelled"` and returns the order. `create_app(orders)` returns an app with `POST /orders/{number}/cancel` that turns the two errors into `404` and `409` with `{"detail": the text}`. No word about HTTP inside `Orders`.'),
      `from fastapi import FastAPI, HTTPException

class NotThere(Exception): ...
class WrongState(Exception): ...

orders = {1: {"state": "new"}, 2: {"state": "sent"}}
app = FastAPI()

@app.post("/orders/{number}/cancel")
def cancel(number: int):
    if number not in orders:
        raise HTTPException(404, "There is no such order.")
    if orders[number]["state"] != "new":
        raise HTTPException(409, "It is too late.")
    orders[number]["state"] = "cancelled"
    return orders[number]`,
      { test: `from fastapi.testclient import TestClient
desk = Orders({1: {"state": "new"}, 2: {"state": "sent"}, 3: {"state": "new"}})
assert desk.cancel(1) == {"state": "cancelled"}, "a script can call it"
for number, kind in ((1, WrongState), (2, WrongState), (9, NotThere)):
    try:
        desk.cancel(number)
        raise AssertionError(f"order {number} was cancelled")
    except kind as error:
        assert str(error), "the error needs a text"
assert not any("HTTP" in name for name in Orders.cancel.__code__.co_names), "no word about HTTP in the work"
one, two = TestClient(create_app(desk)), TestClient(create_app(Orders({3: {"state": "sent"}})))
assert [one.post(f"/orders/{n}/cancel").status_code for n in (3, 3, 9)] == [200, 409, 404]
assert two.post("/orders/3/cancel").status_code == 409 and two.post("/orders/3/cancel").json()["detail"]` },
      [B('`Orders.__init__(self, orders)` يحفظ القاموس. و`cancel` ترفع خطأك أنت.', '`Orders.__init__(self, orders)` keeps the dictionary. And `cancel` raises errors of your own.'), B('داخل `create_app`: معالج لكل خطأ بـ `@app.exception_handler(NotThere)`، يعيد `JSONResponse`.', 'Inside `create_app`: a handler for each error with `@app.exception_handler(NotThere)`, which returns a `JSONResponse`.')],
      `from fastapi import FastAPI
from fastapi.responses import JSONResponse

class NotThere(Exception): ...
class WrongState(Exception): ...

class Orders:
    def __init__(self, orders):
        self.orders = orders

    def cancel(self, number):
        if number not in self.orders:
            raise NotThere(f"There is no order {number}.")
        order = self.orders[number]
        if order["state"] != "new":
            raise WrongState(f"Order {number} is {order['state']}.")
        order["state"] = "cancelled"
        return order

def create_app(orders):
    app = FastAPI()

    @app.exception_handler(NotThere)
    def not_there(request, error):
        return JSONResponse({"detail": str(error)}, 404)

    @app.exception_handler(WrongState)
    def wrong_state(request, error):
        return JSONResponse({"detail": str(error)}, 409)

    @app.post("/orders/{number}/cancel")
    def cancel(number: int):
        return orders.cancel(number)

    return app`),
    D(B('اكتب `load(env, spec)`. ‏`spec` قاموس من الاسم إلى `(النوع، القيمة الأصلية)`، والنوع `int` أو `str`، و`None` تعني: مطلوب. القيمة الفارغة أو المسافات كأنها غير موجودة. أعد `(values, errors)`: ‏`values` بالأنواع الصحيحة، و`errors` قائمة بأسماء **كل** المتغيرات الناقصة أو الخاطئة، بترتيب `spec`.', 'Write `load(env, spec)`. The `spec` is a dictionary from a name to `(type, default)`. The type is `int` or `str`, and `None` means: required. An empty value, or one of spaces, counts as missing. Return `(values, errors)`: the `values` have the right types, and `errors` is a list with the names of **all** variables that are missing or wrong, in the order of `spec`.'),
      `def load(env, spec):
    values = {}
    for name, (kind, default) in spec.items():
        values[name] = kind(env[name])
    return values, []`,
      { test: `spec = {"DATABASE": (str, None), "SECRET": (str, None), "SECONDS": (int, 900), "PORT": (int, None)}
assert load({"DATABASE": "a.db", "SECRET": "s", "PORT": " 8000 "}, spec) == ({"DATABASE": "a.db", "SECRET": "s", "SECONDS": 900, "PORT": 8000}, [])
assert load({"SECRET": "  ", "SECONDS": "24h", "PORT": "80"}, spec)[1] == ["DATABASE", "SECRET", "SECONDS"], "all of them at once"
assert load({"PATH": "/bin"}, {"SECONDS": (int, 900)}) == ({"SECONDS": 900}, [])
assert load({"SECONDS": ""}, {"SECONDS": (int, 900)}) == ({"SECONDS": 900}, []), "empty is missing, and there is a default"
assert load({"SECONDS": "0"}, {"SECONDS": (int, 900)}) == ({"SECONDS": 0}, []), "0 is a value"` },
      [B('`text = env.get(name, "").strip()` ثم ثلاث حالات.', '`text = env.get(name, "").strip()`, and then there are three cases.'), B('حوّل داخل `try`، وعند `ValueError` أضف الاسم وأكمل الحلقة.', 'Convert inside a `try`. At a `ValueError`, add the name and go on with the loop.')],
      `def load(env, spec):
    values, errors = {}, []
    for name, (kind, default) in spec.items():
        text = env.get(name, "").strip()
        if not text:
            if default is None:
                errors.append(name)
            else:
                values[name] = default
            continue
        try:
            values[name] = kind(text)
        except ValueError:
            errors.append(name)
    return values, errors`),
    D(B('اكتب `class Pool` تأخذ قائمة اتصالات. ‏`with pool.take() as c:` يعطي اتصالاً لا يستعمله أحد، ويعيده **مهما حدث**. وإن لم يبق شيء ارفع `Busy` فوراً. و`len(pool)` عدد الباقي.', 'Write a `class Pool` that takes a list of connections. `with pool.take() as c:` gives one that nobody else is using, and puts it back **whatever happens**. If none is left, raise `Busy` at once. `len(pool)` is how many are left.'),
      `class Busy(Exception): ...

class Pool:
    def __init__(self, connections):
        self.free = list(connections)

    def take(self):
        return self.free.pop()`,
      { test: `pool = Pool(["a", "b"])
with pool.take() as one:
    with pool.take() as two:
        assert {one, two} == {"a", "b"} and len(pool) == 0
        try:
            with pool.take():
                raise AssertionError("a third one?")
        except Busy:
            pass
    assert len(pool) == 1
for _ in range(5):
    try:
        with pool.take():
            raise ZeroDivisionError
    except ZeroDivisionError:
        pass
assert len(pool) == 2, "five errors, and nothing is lost"
try:
    with pool.take() as c:
        raise KeyError(c)
except KeyError as error:
    assert error.args[0] in "ab"
def early():
    with pool.take() as c:
        return c
assert early() in "ab" and len(pool) == 2` },
      [B('`from contextlib import contextmanager`، ثم دالة فيها `yield` واحد.', '`from contextlib import contextmanager`, and then a function with one `yield`.'), B('افحص `self.free` قبل `try`: من لم يأخذ شيئاً لا يعيد شيئاً.', 'Look at `self.free` before the `try`: whoever has taken nothing gives nothing back.')],
      `from contextlib import contextmanager

class Busy(Exception): ...

class Pool:
    def __init__(self, connections):
        self.free = list(connections)

    def __len__(self):
        return len(self.free)

    @contextmanager
    def take(self):
        if not self.free:
            raise Busy("all connections are in use")
        connection = self.free.pop()
        try:
            yield connection
        finally:
            self.free.append(connection)`),
    D(B('في المثال، `next(… isinstance …)` يأخذ أول نوع **في الجدول**. فلو كان الأب والابن معاً في الجدول لقرر الترتيب. اكتب `code_for(error, codes, default=500)`: يعيد رمز **أقرب** نوع إلى الخطأ، مهما كان ترتيب القاموس.', 'In the example, `next(… isinstance …)` takes the first kind **in the table**. If a parent and its child are both in there, the order decides. Write `code_for(error, codes, default=500)`: it returns the code of the **nearest** kind, whatever the order of the dictionary is.'),
      `def code_for(error, codes, default=500):
    return next((code for kind, code in codes.items() if isinstance(error, kind)), default)`,
      { test: `class Problem(Exception): ...
class WrongState(Problem): ...
class AlreadyPaid(WrongState): ...
class Gone(Problem): ...
codes = {Problem: 400, WrongState: 409, Gone: 410}
assert code_for(WrongState("x"), codes) == 409, "its own code, and not that of the parent"
assert code_for(AlreadyPaid("x"), codes) == 409 and code_for(Gone("x"), codes) == 410
assert code_for(Problem("x"), codes) == 400 and code_for(KeyError("x"), codes) == 500
assert code_for(WrongState("x"), dict(reversed(codes.items()))) == 409
assert code_for(ValueError("x"), {Exception: 418}) == 418 and code_for(ValueError(), {}, default=503) == 503` },
      [B('`type(error).__mro__` قائمة الأنواع من الأقرب إلى الأبعد.', '`type(error).__mro__` is the list of the kinds, from the nearest to the furthest.'), B('أول نوع فيها له رمز هو الجواب.', 'The first kind in it that has a code is the answer.')],
      `def code_for(error, codes, default=500):
    return next((codes[kind] for kind in type(error).__mro__ if kind in codes), default)`),
    D(B('اكتب `instead(app, changes)` لتُستعمل مع `with`: تضع `changes` في `app.dependency_overrides`، وعند الخروج يعود القاموس **كما كان قبلها تماماً**، ولو انكسر الاختبار. وقد تكون واحدة داخل أخرى.', 'Write `instead(app, changes)`, to be used with `with`: it puts the `changes` into `app.dependency_overrides`. At the end the dictionary is **exactly as it was before**, even if the test has broken. One of them may stand inside another.'),
      `from contextlib import contextmanager

@contextmanager
def instead(app, changes):
    app.dependency_overrides.update(changes)
    yield
    app.dependency_overrides.clear()`,
      { test: `from typing import Annotated
from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient
def hour(): return 12
def name(): return "real"
app = FastAPI()
@app.get("/")
def both(h: Annotated[int, Depends(hour)], n: Annotated[str, Depends(name)]): return [h, n]
web = TestClient(app)
ask = lambda: web.get("/").json()
with instead(app, {hour: lambda: 21}):
    assert ask() == [21, "real"]
    with instead(app, {name: lambda: "test", hour: lambda: 7}):
        assert ask() == [7, "test"]
    assert ask() == [21, "real"], "the outer one is still there"
assert ask() == [12, "real"]
try:
    with instead(app, {hour: lambda: 3}):
        raise KeyError
except KeyError:
    pass
assert ask() == [12, "real"] and app.dependency_overrides == {}, "a broken test leaves nothing behind"` },
      [B('احفظ نسخة قبل التغيير: `dict(app.dependency_overrides)`', 'Keep a copy before you change it: `dict(app.dependency_overrides)`'), B('في `finally`: امسح القاموس نفسه، ثم أعد إليه النسخة.', 'In the `finally`: clear that same dictionary, and put the copy back into it.')],
      `from contextlib import contextmanager

@contextmanager
def instead(app, changes):
    before = dict(app.dependency_overrides)
    app.dependency_overrides.update(changes)
    try:
        yield
    finally:
        app.dependency_overrides.clear()
        app.dependency_overrides.update(before)`)
  ],
  code: [
    C(B('`settings.py`: يُفحص قبل أن يبدأ أي شيء', '`settings.py`: checked before anything starts'), `"""settings.py: all that may differ between your computer and the server. Read once, checked before anything starts."""
import os
import sys
from collections.abc import Mapping
from pathlib import Path

from pydantic import BaseModel, ConfigDict, Field, SecretStr, ValidationError


class Settings(BaseModel):
    model_config = ConfigDict(frozen=True, extra="forbid", hide_input_in_errors=True)
    database: Path
    token_secret: SecretStr = Field(min_length=32)                 # python -c "import secrets; print(secrets.token_urlsafe(32))"
    access_seconds: int = Field(900, ge=1, le=3600)
    refresh_days: int = Field(30, ge=1, le=90)
    printer: str = "http://127.0.0.1:8419"                         # the service that prints the labels (day 6)
    proxies: str = ""                                              # addresses that may tell us who the visitor is (day 5)

    @classmethod
    def load(cls, env: Mapping[str, str] = os.environ) -> "Settings":
        """DESK_TOKEN_SECRET becomes token_secret. An empty value counts as missing, and a name that we do not know is a mistake, too."""
        return cls.model_validate({name.removeprefix("DESK_").lower(): value for name, value in env.items() if name.startswith("DESK_") and value.strip()})


def load_or_stop() -> Settings:
    try:
        return Settings.load()
    except ValidationError as error:
        for line in error.errors():
            print(f"DESK_{str(line['loc'][0]).upper()}: {line['msg']}", file=sys.stderr)
        raise SystemExit(2) from None


if __name__ == "__main__":
    print(load_or_stop())`, { show: 1 }),
    C(B('`problems.py`: أخطاؤنا، والمكان الوحيد الذي يعرف رموزها', '`problems.py`: our errors, and the one place that knows their codes'), `"""problems.py: what can go wrong, in words of our own, and the one place that knows its HTTP codes."""
import logging
from http import HTTPStatus

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

log = logging.getLogger("desk")


class Problem(Exception):
    """Something that the caller can understand. The text is for a person."""


class NotThere(Problem): ...
class NotKnown(Problem): ...                                       # who are you?
class NotAllowed(Problem): ...                                     # I know you, and this is not for you
class WrongState(Problem): ...                                     # it does not fit what is there now


CODES = {NotThere: 404, NotKnown: 401, NotAllowed: 403, WrongState: 409}


def answer(request: Request, status: int, detail: str, **more: object) -> JSONResponse:
    """The same shape for each error (RFC 9457). A program reads \`status\` and \`title\`, and a person reads \`detail\`."""
    number = getattr(request.state, "id", "-")                     # the number of this request (day 5)
    headers = {"X-Request-ID": number} | ({"WWW-Authenticate": "Bearer"} if status == 401 else {})
    return JSONResponse({"title": HTTPStatus(status).phrase, "status": status, "detail": detail, "request": number, **more}, status, headers, media_type="application/problem+json")


def install(app: FastAPI) -> None:
    @app.exception_handler(Problem)
    def ours(request: Request, error: Problem) -> JSONResponse:
        return answer(request, next((code for kind, code in CODES.items() if isinstance(error, kind)), 400), str(error))

    @app.exception_handler(HTTPException)
    def from_the_framework(request: Request, error: HTTPException) -> JSONResponse:
        return answer(request, error.status_code, str(error.detail))

    @app.exception_handler(RequestValidationError)
    def wrong_shape(request: Request, error: RequestValidationError) -> JSONResponse:
        fields = {".".join(str(part) for part in line["loc"][1:]) or "body": line["msg"] for line in error.errors()}
        return answer(request, 422, "Some fields are not right.", fields=fields)

    @app.exception_handler(Exception)
    def not_expected(request: Request, error: Exception) -> JSONResponse:
        log.error("request %s broke", getattr(request.state, "id", "-"), exc_info=error)
        return answer(request, 500, "This is a mistake on our side. It has been written down.")`, { show: 1 }),
    C(B('`database.py`: اتصال يناسب الخادم، ومعاملة تبدأ بالقفل', '`database.py`: a connection for a server, and a transaction that begins with the lock'), `"""database.py: a connection to SQLite as a server needs it, and a transaction that begins with the lock."""
import sqlite3
import time
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path


def connect(path: Path | str) -> sqlite3.Connection:
    db = sqlite3.connect(path, timeout=10, isolation_level=None, check_same_thread=False)    # FastAPI may open and use it in two threads, one after the other
    db.row_factory = sqlite3.Row
    db.executescript("PRAGMA synchronous = NORMAL; PRAGMA foreign_keys = ON;")
    for turn in range(100):                                        # on a new file, this changes the file itself. If four programs start at the same moment, three hear “locked” at once, whatever the timeout says
        try:
            db.execute("PRAGMA journal_mode = WAL")
            break
        except sqlite3.OperationalError:
            if turn == 99:
                raise
            time.sleep(0.05)
    return db


@contextmanager
def transaction(db: sqlite3.Connection) -> Iterator[sqlite3.Connection]:
    """All of it, or none of it. IMMEDIATE takes the lock now, so that what we read stays true until we write."""
    db.execute("BEGIN IMMEDIATE")
    try:
        yield db
    except BaseException:
        db.execute("ROLLBACK")
        raise
    db.execute("COMMIT")`, { show: 1 })
  ],
  words: [
    W('service layer', 'القواعد والخطوات، بلا كلمة عن الويب', 'the rules and the steps, without a word about the web', 'The rule is in the service layer, so the script knows it too.'),
    W('app factory', 'دالة تبني التطبيق وتعيده', 'a function that builds the app and returns it', 'The app factory gives each test a new app.'),
    W('lifespan', 'ما يعمل مرة عند بداية الخادم ومرة عند إيقافه', 'what runs once when the server starts and once when it stops', 'The pool is opened in the lifespan.'),
    W('pydantic-settings', 'مكتبة تقرأ الإعدادات من البيئة وتفحصها', 'a library that reads settings from the environment and checks them', 'With pydantic-settings a wrong number stops the start.'),
    W('dependency_overrides', 'قاموس يضع في الاختبار بديلاً مكان تبعية', 'a dictionary that puts a replacement in the place of a dependency', 'We set the clock with dependency_overrides.'),
    W('problem details', 'شكل معياري لأخطاء واجهات HTTP', 'a standard shape for the errors of an HTTP API', 'Each error of ours is sent as problem details.')
  ],
  read: [
    R('FastAPI: Settings and Environment Variables', 'https://fastapi.tiangolo.com/advanced/settings/', 'الطريقة الجاهزة بمكتبة pydantic-settings، مع تبديلها في الاختبار.', 'The ready-made way with pydantic-settings, and how to replace it in a test.'),
    R('RFC 9457: Problem Details for HTTP APIs', 'https://www.rfc-editor.org/rfc/rfc9457.html', 'اقرأ القسم 3 فقط: خمسة حقول، ومثال قصير لكل شيء.', 'Read only section 3: five fields, and a short example for each.')
  ],
  challenge: B('افتح تطبيقك من الأسبوع 21. اختر أهم قاعدة فيه، وانقلها إلى ملف لا يستورد FastAPI، ثم نادها من سكربت من ثلاثة أسطر. كم سطراً بقي في دالة المسار؟ وما الذي منعك في أول محاولة؟',
    'Open your app of week 21. Take the most important rule in it, move it into a file that does not import FastAPI, and then call it from a script of three lines. How many lines are left in the function of the route? And what stopped you at the first try?'),
  quiz: [
    Q(B('القاعدة: «لا استرداد بعد 14 يوماً». الاسترداد يأتي من الويب ومن سكربت. أين تكتبها؟', 'The rule: “no refund after 14 days”. Refunds come from the web and from a script. Where do you write it?'), [B('في دالة الاسترداد نفسها', 'In the refund function itself'), B('في دالة المسار `/refunds`', 'In the function of the route `/refunds`'), B('في صفحة الواجهة قبل الإرسال', 'In the page, before it is sent'), B('في السكربت وفي المسار معاً', 'In the script, and in the route as well')], B('كل باب ينادي الدالة نفسها، فلا باب بلا قاعدة. والنسختان تفترقان عند أول تعديل.', 'Each door calls that same function, so there is no door without the rule. Two copies part at the first change.')),
    Q(B('ماذا تكسب من `create_app()` بدل `app = FastAPI()` في أول الملف؟', 'What do you gain from `create_app()` in place of an `app = FastAPI()` at the top of a file?'), [B('تطبيق جديد لكل اختبار', 'A new app for each test'), B('مسارات تجيب أسرع', 'Routes that answer faster'), B('خادم لا يحتاج إلى uvicorn', 'A server that does not need uvicorn'), B('توثيق أدق في `/docs`', 'More exact documentation in `/docs`')], B('تعطيه إعدادات الاختبار وقاعدته، ولا يحدث شيء لمجرد `import`. أما السرعة والتوثيق فكما هما.', 'You give it the settings and the database of the test, and nothing happens just because of an `import`. Speed and documentation stay as they are.')),
    Q(B('متى يجب أن تعرف أن متغير بيئة ناقص؟', 'When should you find out that an environment variable is missing?'), [B('قبل أن يقبل الخادم أول طلب', 'Before the server takes its first request'), B('حين يصل إليه أول زبون', 'When the first customer gets to it'), B('حين تقرأ السجل آخر الأسبوع', 'When you read the log at the end of the week'), B('حين يفشل الطلب ثلاث مرات', 'When a request has failed three times')], B('خادم لا يبدأ يراه من ينشر، في الدقيقة نفسها. وخادم بدأ ناقصاً يراه الزبون.', 'A server that does not start is seen by whoever releases it, in the same minute. A server that starts with something missing is seen by a customer.')),
    Q(B('لماذا `finally` في تبعية الاتصال؟', 'Why is there a `finally` in the dependency of the connection?'), [B('ليعود الاتصال بعد الأخطاء أيضاً', 'So that it comes back after errors, too'), B('ليعمل الطلب التالي أسرع', 'So that the next request is faster'), B('ليُحفظ ما كُتب في القاعدة', 'So that what was written is saved'), B('ليُخفى الخطأ عن المنادي', 'So that the error is hidden from the caller')], B('بلا `finally` يأخذ كل خطأ اتصالاً ولا يعيده، حتى يفرغ المجمع. والحفظ عمل المعاملة، لا الإعادة.', 'Without it each error takes a connection and does not return it, until the pool is empty. Saving is the work of the transaction.')),
    Q(B('انكسر الخادم بـ `KeyError: \'vat\'`. ماذا يقرأ المنادي؟', 'The server broke with a `KeyError: \'vat\'`. What does the caller read?'), [B('أن الخطأ عندنا، ورقم الطلب', 'That it is our mistake, and a number'), B('نص الخطأ كما هو، ليساعدنا', 'The text of the error, to help us'), B('`200` مع قائمة فارغة', 'A `200` with an empty list'), B('السطر والملف الذي انكسر', 'The line and the file that broke')], B('الحقيقة كلها في السجل مع الرقم نفسه. والخارج لا يستفيد من `KeyError`، وقد يستفيد منه من يبحث عن ثغرة.', 'The whole truth is in the log, with the same number. A `KeyError` is of no use to the outside, except to somebody who looks for a weak point.')),
    Q(B('تختبر «لا رسائل في الليل». ماذا تبدّل بـ `dependency_overrides`؟', 'You test “no messages at night”. What do you replace with `dependency_overrides`?'), [B('الساعة ومرسل الرسائل', 'The clock, and the sender'), B('قاعدة البيانات بقاموس', 'The database, by a dictionary'), B('الدالة التي فيها القاعدة', 'The function with the rule'), B('فحص الصلاحيات كله', 'All checks of permissions')], B('الأطراف التي هي خارج برنامجك. ما عداها هو ما تريد أن تعرف أنه يعمل.', 'The edges, which are outside of your program. All the rest is what you want to know about.')),
    T(B('يعمل uvicorn بأربعة عمال (`--workers 4`). كم مرة يعمل ما قبل `yield` في `lifespan`؟', 'uvicorn runs with four workers (`--workers 4`). How many times does the part before the `yield` in the `lifespan` run?'), ['4', 'four', '4 times'], B('كل عامل عملية مستقلة، لها تطبيقها وبدايتها. لذلك لا ترسل من هنا بريداً ولا تحذف ملفاً.', 'Each worker is a process of its own, with its own app and its own start. So do not send a mail from here, and do not delete a file.')),
    T(B('`CODES = {NotThere: 404, WrongState: 409}`، و`class AlreadyPaid(WrongState)`. رُفع `AlreadyPaid`. أي رمز يعود؟', '`CODES = {NotThere: 404, WrongState: 409}`, and `class AlreadyPaid(WrongState)`. An `AlreadyPaid` is raised. Which code goes out?'), ['409', '409 Conflict'], B('هو نوع من `WrongState`، فيأخذ رمزه. لهذا تصنع شجرة: النوع الجديد يعمل بلا سطر في الجدول.', 'It is a kind of `WrongState`, and gets its code. That is why you make a tree: a new kind works without a line in the table.'), null, 'class Problem(Exception): ...\nclass NotThere(Problem): ...\nclass WrongState(Problem): ...\nclass AlreadyPaid(WrongState): ...\nprint(next(c for k, c in {NotThere: 404, WrongState: 409}.items() if isinstance(AlreadyPaid(), k)))'),
    O(B('رتّب ما يحدث في يوم خادم، من بدايته.', 'Put what happens in the day of a server in order, from its start.'), [B('تُقرأ الإعدادات وتُفحص', 'The settings are read and checked'), B('يعمل ما قبل `yield` في `lifespan`', 'The part before the `yield` in the `lifespan` runs'), B('تأخذ التبعية اتصالاً لطلب', 'A dependency takes a connection for a request'), B('يعود الاتصال بعد الجواب', 'The connection comes back after the answer'), B('يُغلق المجمع عند الإيقاف', 'The pool is closed at the stop')], B('الخارج يحيط بالداخل: الإعدادات أولاً، ثم عمر التطبيق، وداخله أعمار الطلبات واحداً بعد آخر.', 'The outer goes around the inner: first the settings, then the life of the app, and inside it the lives of the requests, one after the other.'))
  ]
};
