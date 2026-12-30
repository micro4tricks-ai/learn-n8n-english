// Python week 21, day 5 — an API with a database: a connection for each request, lists with pages and filters, changes that are safe when two come at once,
// def or async def, and tests, start and health.
// Checked 2026-12-30 with FastAPI 0.165.0 on Python 3.14.10, with ten requests at once on a real uvicorn server (the page has 0.136.1).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قاعدة بيانات خلف الـ API، واختباراتها', 'A database behind the API, and its tests'),
  goal: B('تقرأ وتكتب في SQLite من عدة طلبات معاً بلا خطأ ولا بيع زائد، وتختبر كل ذلك في ثانية دون أن تشغل خادماً.',
    'You read and write in SQLite from many requests at once, with no error and nothing sold twice, and you test all of it in a second, without starting a server.'),
  learn: [
    L(B('اتصال لكل طلب', 'A connection for each request'),
      B('في السكربت فتحت اتصالاً واحداً. وفي الخادم تعمل طلبات **معاً**، فلكل طلب اتصاله، يُفتح في أوله ويُغلق في آخره مهما حدث. و`Depends` تفعل هذا مع `yield`:\n\n```\ndef database():\n    db = sqlite3.connect(PATH, timeout=10, check_same_thread=False)\n    try:\n        yield db          # هنا تعمل دالتك\n    finally:\n        db.close()\n\nDb = Annotated[sqlite3.Connection, Depends(database)]\n```\n\n**لماذا `check_same_thread=False`؟** تشغل FastAPI دوال `def` في خيوط، وقد يُفتح الاتصال في خيط ويُستعمل في آخر، فترفضه `sqlite3`. جربناه بدونها: خمسة طلبات متتابعة نجحت كلها، وعشرة معاً **فشل منها ثمانية**. وهي آمنة هنا لأن الاتصال لطلب واحد.\n\n**ومتى تحفظ؟** داخل دالتك، بـ `with db:` (الأسبوع 18). لا بعد `yield`، فما بعدها يعمل **بعد أن يخرج الجواب**: جربناه، ففشل الحفظ والمنادي معه 201.\n\nو`timeout=10`: إن كان غيرك يكتب فانتظر حتى عشر ثوان، بدل `database is locked`.\n\nو`PRAGMA foreign_keys = ON` لكل اتصال جديد، فهي مغلقة في الأصل.',
        'In a script you opened one connection. In a server requests work **at the same time**, so each has its own connection, opened at its start and closed at its end, whatever happens. `Depends` does this with a `yield`:\n\n```\ndef database():\n    db = sqlite3.connect(PATH, timeout=10, check_same_thread=False)\n    try:\n        yield db          # your function works here\n    finally:\n        db.close()\n\nDb = Annotated[sqlite3.Connection, Depends(database)]\n```\n\n**Why `check_same_thread=False`?** FastAPI runs `def` functions in threads, and a connection may be opened in one thread and used in another, which `sqlite3` refuses. We tried without it: five requests in a row all worked, and of ten at once **eight failed**. It is safe here, as the connection belongs to one request.\n\n**When do you save?** Inside your function, with `with db:` (week 18). Not after the `yield`, as what is after it runs **once the answer has gone out**: we tried that, and the saving failed while the caller had a 201.\n\n`timeout=10`: if someone else is writing, wait for up to ten seconds, and do not stop with `database is locked`.\n\n`PRAGMA foreign_keys = ON` for each new connection, as it is off by default.'),
      `import sqlite3
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException
from fastapi.testclient import TestClient

PATH = "shop-day5.db"
setup = sqlite3.connect(PATH)
setup.executescript("""
    DROP TABLE IF EXISTS customers;
    CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE);
""")
setup.close()

opened, closed = [], []

def database():
    db = sqlite3.connect(PATH, timeout=10, check_same_thread=False)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    opened.append(1)
    try:
        yield db
    finally:
        db.close()
        closed.append(1)

Db = Annotated[sqlite3.Connection, Depends(database)]
app = FastAPI()

@app.post("/customers", status_code=201)
def create(name: str, phone: str, db: Db):
    try:
        with db:                                            # saved here, before the answer goes out
            number = db.execute("INSERT INTO customers (name, phone) VALUES (?, ?)", (name, phone)).lastrowid
    except sqlite3.IntegrityError:
        raise HTTPException(409, f"{phone} belongs to a customer already") from None
    return {"id": number, "name": name, "phone": phone}

@app.get("/customers/{number}")
def one(number: int, db: Db):
    row = db.execute("SELECT * FROM customers WHERE id = ?", (number,)).fetchone()
    if row is None:
        raise HTTPException(404, f"no customer {number}")
    return dict(row)

client = TestClient(app)
print(client.post("/customers", params={"name": "Sara", "phone": "+966551234567"}).json())
print(client.post("/customers", params={"name": "Huda", "phone": "+966551234567"}).json())
print(client.get("/customers/1").json(), client.get("/customers/9").status_code)
print("opened", len(opened), "closed", len(closed))`,
      B('اتصال واحد `db = sqlite3.connect(...)` في أول الملف للجميع. طلبان معاً يختلط ما فيهما: `rollback` أحدهما يمحو كتابة الآخر.', 'One `db = sqlite3.connect(...)` at the top of the file, for everyone. Two requests at once get mixed: the `rollback` of one wipes out what the other wrote.'), { run: 1 }),
    L(B('قائمة: بحث وصفحات وترتيب', 'A list: search, pages and order'),
      B('`GET /products` تعيد كل الجدول تعمل اليوم، وتخنق كل شيء حين تصير الصفوف مئة ألف. فالقائمة دائماً:\n\n```\n{"total": 412, "limit": 20, "offset": 40, "items": [...]}\n```\n\n- `total` بسؤال `COUNT(*)` بالشروط نفسها. فيعرف n8n متى يتوقف.\n- **`ORDER BY` دائماً، وآخره `id`**. فبلا ترتيب ثابت يظهر صف في صفحتين ويغيب آخر.\n\nوالشروط تُبنى من قائمة، والقيم في `?` دائماً:\n\n```\nwhere, values = ["1 = 1"], []\nif city:\n    where.append("city = ?")\n    values.append(city)\nsql = f"... WHERE {\' AND \'.join(where)} ..."\n```\n\nما يدخل نص SQL هنا جمل كتبتها **أنت**. وما كتبه المنادي في `values` فقط.\n\n**واسم العمود لا يصلح في `?`.** فلا تضع `sort` في النص، بل اختر من قاموس عندك:\n\n```\nSORTS = {"name": "name, id", "-price": "price DESC, id"}\n```\n\nو`Literal` ترفض غيرها بـ 422.\n\n**والبحث بـ `LIKE`:** `%` و`_` من المنادي لهما معنى. فاهربهما بـ `ESCAPE`، وإلا فمن يبحث عن `50%` يجد كل ما فيه 50.',
        'A `GET /products` that returns the whole table works today, and chokes everything when there are a hundred thousand rows. So a list is always:\n\n```\n{"total": 412, "limit": 20, "offset": 40, "items": [...]}\n```\n\n- The `total` comes from a `COUNT(*)` with the same conditions. So n8n knows when to stop.\n- **Always an `ORDER BY`, with the `id` at its end**. With no fixed order, one row shows up on two pages and another on none.\n\nThe conditions are built from a list, and the values are always in a `?`:\n\n```\nwhere, values = ["1 = 1"], []\nif city:\n    where.append("city = ?")\n    values.append(city)\nsql = f"... WHERE {\' AND \'.join(where)} ..."\n```\n\nWhat goes into the SQL text here is what **you** wrote. What the caller wrote is only in `values`.\n\n**The name of a column cannot be a `?`.** So do not put `sort` into the text: choose from a dictionary of your own:\n\n```\nSORTS = {"name": "name, id", "-price": "price DESC, id"}\n```\n\nA `Literal` refuses anything else with a 422.\n\n**Searching with `LIKE`:** a `%` and a `_` from the caller have a meaning. So escape them with `ESCAPE`, or whoever looks for `50%` finds everything with a 50 in it.'),
      `import sqlite3
from typing import Annotated, Literal
from fastapi import Depends, FastAPI, Query
from fastapi.testclient import TestClient

PATH = "products-day5.db"
setup = sqlite3.connect(PATH)
setup.executescript("DROP TABLE IF EXISTS products; CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, city TEXT, price INTEGER);")
setup.executemany("INSERT INTO products (name, city, price) VALUES (?, ?, ?)",
                  [("Pen 50% off", "Riyadh", 550), ("Pad 50 pages", "Riyadh", 1200), ("Bag", "Jeddah", 13000), ("Pen", "Jeddah", 1100), ("Cap", "Riyadh", 1200)])
setup.commit()
setup.close()

def database():
    db = sqlite3.connect(PATH, check_same_thread=False)
    db.row_factory = sqlite3.Row
    try:
        yield db
    finally:
        db.close()

SORTS = {"name": "name, id", "price": "price, id", "-price": "price DESC, id"}
app = FastAPI()

@app.get("/products")
def products(db: Annotated[sqlite3.Connection, Depends(database)], city: str | None = None,
             search: Annotated[str | None, Query(max_length=50)] = None, sort: Literal["name", "price", "-price"] = "name",
             limit: Annotated[int, Query(ge=1, le=100)] = 20, offset: Annotated[int, Query(ge=0, le=1_000_000)] = 0):
    where, values = ["1 = 1"], []
    if city:
        where.append("city = ?")
        values.append(city)
    if search:
        safe = search.replace("\\\\", "\\\\\\\\").replace("%", "\\\\%").replace("_", "\\\\_")
        where.append("name LIKE ? ESCAPE '\\\\'")
        values.append(f"%{safe}%")
    condition = " AND ".join(where)                  # only texts that are written above
    total = db.execute(f"SELECT COUNT(*) FROM products WHERE {condition}", values).fetchone()[0]
    rows = db.execute(f"SELECT * FROM products WHERE {condition} ORDER BY {SORTS[sort]} LIMIT ? OFFSET ?", [*values, limit, offset])
    return {"total": total, "limit": limit, "offset": offset, "items": [dict(row) for row in rows]}

client = TestClient(app)
def show(**query):
    answer = client.get("/products", params=query)
    print(query, "->", answer.status_code, answer.is_success and (answer.json()["total"], [item["name"] for item in answer.json()["items"]]))
show()
show(sort="-price", limit=2)
show(sort="-price", limit=2, offset=2)
show(city="Riyadh", search="50%")
show(city="x' OR '1'='1")
show(sort="price; DROP TABLE products")
show(limit=100000)`,
      B('`f"... WHERE city = \'{city}\'"`. مدينة فيها `\'` تكسر السؤال، ومن يفهم ذلك يقرأ جدولك كله.', '`f"... WHERE city = \'{city}\'"`. A city with a `\'` in it breaks the query, and someone who knows about it reads your whole table.'), { run: 1 }),
    L(B('التعديل حين يأتي اثنان معاً', 'A change, when two come at once'),
      B('بقيت قطعة واحدة، وطلبان في اللحظة نفسها. الكود الذي يبدو سليماً:\n\n```\npieces = SELECT pieces ...      # كلاهما يقرأ 1\nif pieces >= 1: UPDATE ... SET pieces = 0\n```\n\nفبعتها مرتين. واسم هذا **race condition**. والحل أن يكون **الشرط داخل التعديل نفسه**:\n\n```\nUPDATE stock SET pieces = pieces - ? WHERE sku = ? AND pieces >= ?\n```\n\nو`rowcount` تقول: 1 حُجزت، و0 لا تكفي، فترد 409.\n\nوطلب فيه عدة أصناف: كلها أو لا شيء، داخل `with db:` واحدة. وإن رفعت `HTTPException` في داخلها أُلغي كل ما فيها.\n\n**و`PATCH`** يبني `SET` مما أُرسل فقط:\n\n```\nchanges = patch.model_dump(exclude_unset=True)\nsets = ", ".join(f"{name} = ?" for name in changes)\n```\n\nوالأسماء هنا آمنة **لأنها حقول النموذج**، ومع `extra="forbid"` لا يدخل غيرها. وإن كانت `changes` فارغة فلا تنفذ شيئاً.\n\n**ومن عدّل قبلك؟** موظفان فتحا الصفحة نفسها، والثاني يمحو تعديل الأول دون أن يعلم. فاجعل للصف `version`، يرسلها المعدل، والشرط `WHERE id = ? AND version = ?`، والجواب 409: «تغير الصف، اقرأه من جديد».',
        'One piece is left, and there are two orders at the same moment. The code that looks right:\n\n```\npieces = SELECT pieces ...      # both read 1\nif pieces >= 1: UPDATE ... SET pieces = 0\n```\n\nSo you sold it twice. This is named a **race condition**. The answer is to have **the condition inside the change itself**:\n\n```\nUPDATE stock SET pieces = pieces - ? WHERE sku = ? AND pieces >= ?\n```\n\nThe `rowcount` tells you: 1, it is taken; 0, there is not enough, so you answer 409.\n\nAn order with many items is all or nothing, inside one `with db:`. If you raise an `HTTPException` inside it, all that is in it is undone.\n\n**A `PATCH`** builds its `SET` from only what was sent:\n\n```\nchanges = patch.model_dump(exclude_unset=True)\nsets = ", ".join(f"{name} = ?" for name in changes)\n```\n\nThe names are safe here **because they are the fields of the model**, and with `extra="forbid"` nothing else gets in. If `changes` is empty, run nothing.\n\n**And who made a change before you?** Two workers opened the same page, and the second wipes out the change of the first without knowing. So give the row a `version`, which the one who changes it sends, with the condition `WHERE id = ? AND version = ?`, and a 409 that says: “the row has changed, read it again”.'),
      `import sqlite3
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict, Field

PATH = "stock-day5.db"
setup = sqlite3.connect(PATH)
setup.executescript("""
    DROP TABLE IF EXISTS stock;
    CREATE TABLE stock (sku TEXT PRIMARY KEY, name TEXT NOT NULL, pieces INTEGER NOT NULL CHECK (pieces >= 0), version INTEGER NOT NULL DEFAULT 1);
    INSERT INTO stock (sku, name, pieces) VALUES ('PEN', 'Pen', 5), ('BAG', 'Bag', 1);
""")
setup.close()

def database():
    db = sqlite3.connect(PATH, timeout=10, check_same_thread=False)
    db.row_factory = sqlite3.Row
    try:
        yield db
    finally:
        db.close()

Db = Annotated[sqlite3.Connection, Depends(database)]
app = FastAPI()

class Line(BaseModel):
    sku: str
    quantity: int = Field(ge=1, le=1000)

@app.post("/orders", status_code=201)
def order(lines: Annotated[list[Line], Field(min_length=1, max_length=50)], db: Db):
    with db:                                                     # all of the lines, or none
        for line in lines:
            taken = db.execute("UPDATE stock SET pieces = pieces - ? WHERE sku = ? AND pieces >= ?", (line.quantity, line.sku, line.quantity)).rowcount
            if not taken:
                raise HTTPException(409, f"not enough of {line.sku}")
    return {"lines": len(lines)}

class StockPatch(BaseModel):
    model_config = ConfigDict(extra="forbid")
    version: int
    name: str = Field("", min_length=1, max_length=80)
    pieces: int = Field(0, ge=0, le=1_000_000)

@app.patch("/stock/{sku}")
def change(sku: str, patch: StockPatch, db: Db):
    changes = patch.model_dump(exclude_unset=True, exclude={"version"})
    if changes:
        sets = ", ".join(f"{name} = ?" for name in changes)      # names of the model's fields, and nothing else
        with db:
            done = db.execute(f"UPDATE stock SET {sets}, version = version + 1 WHERE sku = ? AND version = ?", [*changes.values(), sku, patch.version]).rowcount
        if not done:
            raise HTTPException(409, "it is not there, or it has changed: read it again")
    row = db.execute("SELECT * FROM stock WHERE sku = ?", (sku,)).fetchone()
    if row is None:
        raise HTTPException(404, f"no item {sku}")
    return dict(row)

client = TestClient(app)
print(client.post("/orders", json=[{"sku": "PEN", "quantity": 2}, {"sku": "BAG", "quantity": 1}]).status_code)
print(client.post("/orders", json=[{"sku": "PEN", "quantity": 2}, {"sku": "BAG", "quantity": 1}]).json())
print(client.patch("/stock/PEN", json={"version": 1, "name": "Blue pen"}).json())        # the 2 pens came back
print(client.patch("/stock/PEN", json={"version": 1, "pieces": 90}).json())              # someone was faster`,
      B('`raise HTTPException` بعد `with db:` لا داخلها. فتُحفظ الأصناف الأولى ويُرفض الطلب: خرجت من المخزن ولم تُبع.', 'A `raise HTTPException` after the `with db:` and not inside it. The first items are saved and the order is refused: they left the store and were not sold.'), { run: 1 }),
    L(B('`def` أم `async def`؟', '`def` or `async def`?'),
      B('كلاهما يعمل، والفرق يظهر حين يأتي طلبان معاً:\n\n- **`def`**: تعمل في خيط من مجموعة فيها نحو 40. فإن انتظرت فغيرها يعمل.\n- **`async def`**: تعمل كلها في خيط واحد، بالتناوب عند كل `await`. فإن انتظرت **بلا** `await` وقف الخادم كله.\n\nجربنا عشرة طلبات معاً، وفي كل واحد `time.sleep(0.3)`: مع `def` انتهت في 0.36 ثانية، ومع `async def` في 3.2.\n\n**القاعدة:**\n\n- `sqlite3` و`requests` وpandas وقراءة الملفات كلها تنتظر بلا `await`، فاكتب **`def`**. وهي حالك في كل هذا المسار تقريباً.\n- لا تكتب `async def` إلا إن كان **كل** ما تنتظره فيه `await`.\n- وإن احتجت إلى `await request.body()` للتوقيع ثم إلى قاعدة البيانات: `await run_in_threadpool(save, order)` من `fastapi.concurrency`.\n\nوالكود الذي **يحسب** ولا ينتظر (تقرير pandas ضخم) يشغل المعالج، ولا يفيده هذا ولا ذاك: اجعله عملاً في الخلفية، أو زد العمليات (الأسبوع 24).\n\nوالتزامن نفسه له أسبوع كامل: الأسبوع 27.',
        'Both work, and the difference shows when two requests come at once:\n\n- **`def`** runs in a thread, out of a group of about 40. While it waits, others work.\n- **`async def`** functions all run in one thread, taking turns at each `await`. If one waits **with no** `await`, the whole server stands still.\n\nWe tried ten requests at once, each with a `time.sleep(0.3)`: with `def` they were done in 0.36 seconds, and with `async def` in 3.2.\n\n**The rule:**\n\n- `sqlite3`, `requests`, pandas and reading files all wait with no `await`, so write **`def`**. That is your case nearly everywhere in this track.\n- Write `async def` only if **all** that it waits for has an `await`.\n- If you need `await request.body()` for a signature, and then the database: `await run_in_threadpool(save, order)`, from `fastapi.concurrency`.\n\nCode that **computes** and does not wait (a huge pandas report) keeps the processor busy, and neither one helps it: make it a job in the background, or add processes (week 24).\n\nDoing things at the same time has a week of its own: week 27.'),
      `import asyncio
import time

async def wrong(number):
    time.sleep(0.1)                     # waits, and lets nobody else work
    return number

async def right(number):
    await asyncio.sleep(0.1)            # waits, and gives the turn to the others
    return number

async def ten_at_once(work):
    start = time.perf_counter()
    answers = await asyncio.gather(*(work(number) for number in range(10)))
    return len(answers), time.perf_counter() - start

for work in (wrong, right):
    count, seconds = asyncio.run(ten_at_once(work))
    print(f"{work.__name__}: {count} requests in about {seconds:.1f} s")`,
      B('`async def` في كل مكان «لأنها أسرع». طلب بطيء واحد يوقف حتى `/health`، فيظن من يراقب الخادم أنه مات.', '`async def` everywhere, “because it is faster”. One slow request stops even `/health`, and whoever watches the server thinks that it is dead.'), { run: 1 }),
    L(B('البداية، والصحة، والاختبارات', 'Start, health and tests'),
      B('**`make_app(settings)`**: دالة تصنع التطبيق، بدل متغيرات في أول الملف. فللخادم قاعدة بياناته، ولكل اختبار قاعدة جديدة فارغة.\n\n**`lifespan`** لما يحدث مرة عند البداية ومرة عند النهاية:\n\n```\n@asynccontextmanager\nasync def lifespan(app):\n    create_tables(path)       # قبل أول طلب\n    yield\n    print("bye")              # عند الإيقاف\n\napp = FastAPI(lifespan=lifespan)\n```\n\nوفي الاختبار لا تعمل إلا مع `with TestClient(app) as client:`.\n\n**`GET /health`** يسأل قاعدة البيانات سؤالاً صغيراً، ويرد 200 أو **503**. فـ `{"status": "ok"}` ثابتة لا تقول شيئاً: تبقى خضراء والقاعدة محذوفة. وهي مفتوحة بلا مفتاح، فلا تضع فيها تفاصيل.\n\n**وماذا تختبر؟** من الخارج، كما يفعل n8n:\n\n1. الطريق السليم، والصف في القاعدة بعده.\n2. كل رمز خطأ وعدت به: 401 و404 و409 و422.\n3. التكرار: الطلب نفسه مرتين، وصف واحد.\n4. ما لا يخرج: `cost` ليست في الجواب.\n\nو`app.dependency_overrides[shipping] = Fake` تضع بديلاً عن الخدمات الخارجية (اليوم الرابع). وفي الأسبوع القادم تكتبها كلها بـ pytest.',
        '**`make_app(settings)`** is a function that makes the app, in place of variables at the top of the file. So the server has its database, and each test a new and empty one.\n\n**`lifespan`** is for what happens once at the start and once at the end:\n\n```\n@asynccontextmanager\nasync def lifespan(app):\n    create_tables(path)       # before the first request\n    yield\n    print("bye")              # when it stops\n\napp = FastAPI(lifespan=lifespan)\n```\n\nIn a test it runs only with `with TestClient(app) as client:`.\n\n**`GET /health`** asks the database a small question, and answers 200 or **503**. A fixed `{"status": "ok"}` tells you nothing: it stays green while the database is gone. It is open, with no key, so put no details in it.\n\n**What do you test?** From the outside, as n8n does:\n\n1. The good way, and the row in the database after it.\n2. Each error code that you promised: 401, 404, 409 and 422.\n3. The repeat: the same order twice, and one row.\n4. What does not go out: `cost` is not in the answer.\n\n`app.dependency_overrides[shipping] = Fake` puts something in the place of outside services (day 4). Next week you write all of these with pytest.'),
      `import sqlite3
import tempfile
from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

def make_app(path):
    def connect():
        db = sqlite3.connect(path, timeout=5, check_same_thread=False)
        db.row_factory = sqlite3.Row
        return db

    @asynccontextmanager
    async def lifespan(app):
        db = connect()
        db.execute("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT NOT NULL)")
        db.close()
        yield

    app = FastAPI(lifespan=lifespan)

    @app.get("/health")
    def health():
        db = connect()
        try:
            db.execute("SELECT COUNT(*) FROM notes").fetchone()
        except sqlite3.Error:
            raise HTTPException(503, "the database does not answer") from None
        finally:
            db.close()
        return {"status": "ok"}

    @app.post("/notes", status_code=201)
    def add(text: str):
        db = connect()
        try:
            with db:
                return {"id": db.execute("INSERT INTO notes (text) VALUES (?)", (text,)).lastrowid}
        finally:
            db.close()

    return app

def test_each_app_has_its_own_database():
    for _ in range(2):
        with TestClient(make_app(Path(tempfile.mkdtemp()) / "test.db")) as client:
            assert client.post("/notes", params={"text": "hello"}).json() == {"id": 1}

def test_health_tells_the_truth():
    path = Path(tempfile.mkdtemp()) / "test.db"
    with TestClient(make_app(path)) as client:
        assert client.get("/health").status_code == 200
        db = sqlite3.connect(path)
        db.execute("DROP TABLE notes")
        db.close()
        assert client.get("/health").status_code == 503

for name, test in list(globals().items()):
    if name.startswith("test_"):
        test()
        print("passed:", name)`,
      B('اختبارات تعمل على `shop.db` الحقيقية. تنجح مرة، ثم تفشل لأن الصف موجود، ويوماً ما تمحو بيانات عملائك.', 'Tests that work on the real `shop.db`. They pass once, then fail as the row is there, and one day they delete the data of your customers.'), { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول على جهازك، وافتح `/docs`، وأضف عميلين بالهاتف نفسه.', 'Run the first example on your computer, open `/docs`, and add two customers with the same phone.', '201 ثم 409 برسالة تفهمها.', 'A 201, and then a 409 with a message that you understand.'),
    P('أزل `check_same_thread=False` وناد الـ endpoint من n8n بعشرة عناصر دون Batching.', 'Take `check_same_thread=False` away, and call the endpoint from n8n with ten items and no Batching.', 'بعضها 500 وبعضها 200. أصعب الأخطاء ما يظهر أحياناً.', 'Some are a 500 and some a 200. The hardest mistakes are those that show only sometimes.'),
    P('اجعل قائمة منتجاتك بلا `ORDER BY`، ثم أضف صفوفاً وأنت تتنقل بين الصفحات.', 'Leave the `ORDER BY` out of your list of products, and add rows while you go through the pages.', 'قد ترى صفاً مرتين. لا وعد بالترتيب بلا `ORDER BY`.', 'You may see a row twice. With no `ORDER BY`, no order is promised.'),
    P('افتح نافذة بايثون ثانية، ونفذ `BEGIN IMMEDIATE` على القاعدة، ثم أرسل طلب كتابة.', 'Open a second Python window, run `BEGIN IMMEDIATE` on the database, and send a request that writes.', 'ينتظر عشر ثوان ثم `database is locked`. أغلق النافذة الثانية فيمر.', 'It waits ten seconds, and then `database is locked`. Close the second window, and it goes through.'),
    P('ضع `time.sleep(5)` في endpoint من نوع `async def`، ونادها، وافتح `/health` في نافذة أخرى.', 'Put `time.sleep(5)` into an `async def` endpoint, call it, and open `/health` in another window.', '`/health` تنتظر خمس ثوان. غيّرها إلى `def` وأعد.', '`/health` waits for five seconds. Change it to `def`, and repeat.'),
    P('احذف ملف القاعدة والخادم يعمل، ثم افتح `/health`.', 'Delete the database file while the server runs, and open `/health`.', '503. ولو كانت ثابتة لقالت `ok`.', 'A 503. If it were a fixed answer, it would say `ok`.')
  ],
  drills: [
    D(B('أكمل `database()` في هذا التطبيق: اتصال جديد لكل طلب على `PATH`، بصفوف `sqlite3.Row` وبالمفاتيح الأجنبية مفعلة، ويُغلق دائماً حتى حين ترفع الدالة خطأً. ثم اجعل `POST /orders?customer=` تحفظ الطلب وتعيد 201 و`{"id", "customer"}`، وعميل غير موجود 404 (من خطأ المفتاح الأجنبي).', 'Complete `database()` in this app: a new connection to `PATH` for each request, with `sqlite3.Row` rows and foreign keys switched on, that is always closed, also when the function raises an error. Then let `POST /orders?customer=` save the order and return a 201 with `{"id", "customer"}`, and a customer that is not there is a 404 (from the foreign key error).'),
      'import sqlite3\n\nfrom fastapi import Depends, FastAPI\n\nPATH = "drill-day5.db"\nsetup = sqlite3.connect(PATH)\nsetup.executescript("""\n    DROP TABLE IF EXISTS orders; DROP TABLE IF EXISTS customers;\n    CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);\n    CREATE TABLE orders (id INTEGER PRIMARY KEY, customer INTEGER NOT NULL REFERENCES customers (id));\n    INSERT INTO customers VALUES (1, \'Sara\');\n""")\nsetup.close()\napp = FastAPI()\n\n\ndef database():\n    return sqlite3.connect(PATH)\n\n\n@app.post("/orders")\ndef order(customer: int, db=Depends(database)):\n    db.execute("INSERT INTO orders (customer) VALUES (?)", (customer,))\n    return {"customer": customer}\n\n\n@app.get("/boom")\ndef boom(db=Depends(database)):\n    raise RuntimeError(db.execute("SELECT * FROM customers").fetchone()["name"])\n',
      { test: 'from fastapi.testclient import TestClient\nreal, made = sqlite3.connect, []\nclass Watched(sqlite3.Connection):\n    shut = False\n    def close(self):\n        self.shut = True\n        super().close()\ndef connect(*a, **k):\n    made.append(real(*a, **(k | {"factory": Watched})))\n    return made[-1]\nsqlite3.connect = connect\ntry:\n    c = TestClient(app, raise_server_exceptions=False)\n    a, b, e = c.post("/orders?customer=1"), c.post("/orders?customer=9"), c.get("/boom")\nfinally:\n    sqlite3.connect = real\nassert a.status_code == 201 and a.json() == {"id": 1, "customer": 1}, a.text\nassert b.status_code == 404 and e.status_code == 500, (b.status_code, e.status_code)\nassert len(made) == 3 and all(m.shut for m in made), "each request: one connection, and closed"\ndb = real(PATH)\nassert db.execute("SELECT * FROM orders").fetchall() == [(1, 1)], "saved"\ndb.close()' },
      [B('`yield db` داخل `try`، و`db.close()` في `finally`.', '`yield db` inside a `try`, and `db.close()` in the `finally`.'), B('`with db:` حول `INSERT`، و`except sqlite3.IntegrityError` ترفع 404.', '`with db:` around the `INSERT`, and an `except sqlite3.IntegrityError` that raises the 404.')],
      'import sqlite3\n\nfrom fastapi import Depends, FastAPI, HTTPException\n\nPATH = "drill-day5.db"\nsetup = sqlite3.connect(PATH)\nsetup.executescript("""\n    DROP TABLE IF EXISTS orders; DROP TABLE IF EXISTS customers;\n    CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);\n    CREATE TABLE orders (id INTEGER PRIMARY KEY, customer INTEGER NOT NULL REFERENCES customers (id));\n    INSERT INTO customers VALUES (1, \'Sara\');\n""")\nsetup.close()\napp = FastAPI()\n\n\ndef database():\n    db = sqlite3.connect(PATH, timeout=10, check_same_thread=False)\n    try:\n        db.row_factory = sqlite3.Row\n        db.execute("PRAGMA foreign_keys = ON")\n        yield db\n    finally:\n        db.close()\n\n\n@app.post("/orders", status_code=201)\ndef order(customer: int, db=Depends(database)):\n    try:\n        with db:\n            number = db.execute("INSERT INTO orders (customer) VALUES (?)", (customer,)).lastrowid\n    except sqlite3.IntegrityError:\n        raise HTTPException(404, f"no customer {customer}") from None\n    return {"id": number, "customer": customer}\n\n\n@app.get("/boom")\ndef boom(db=Depends(database)):\n    raise RuntimeError(db.execute("SELECT * FROM customers").fetchone()["name"])\n'),
    D(B('اكتب `find(db, search, sort, limit, offset)`: تعيد `{"total", "items"}` من جدول `items(id, name, price)`. البحث جزء من الاسم (`%` و`_` حرفان عاديان، والنص الفارغ أو `None` يعيد الكل). و`sort` واحد من `name` و`price` و`-price` و`-name`، والتساوي يُرتب بـ `id`، وغيرها `ValueError`. و`limit` من 1 إلى 100 و`offset` من 0، وإلا `ValueError`.', 'Write `find(db, search, sort, limit, offset)`: it returns `{"total", "items"}` from the table `items(id, name, price)`. The search is a part of the name (`%` and `_` are common letters, and an empty text or `None` gives all). `sort` is one of `name`, `price`, `-price` and `-name`, with ties in the order of the `id`, and anything else is a `ValueError`. `limit` is from 1 to 100 and `offset` from 0, or it is a `ValueError`.'),
      'def find(db, search, sort, limit, offset):\n    rows = db.execute(f"SELECT * FROM items WHERE name LIKE \'%{search}%\' ORDER BY {sort} LIMIT {limit}").fetchall()\n    return {"total": len(rows), "items": [dict(row) for row in rows]}\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.row_factory = sqlite3.Row\ndb.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)")\ndb.executemany("INSERT INTO items (name, price) VALUES (?, ?)", [("Pen 50%", 5), ("Pad 500", 12), ("a_b", 12), ("O\'Hara cap", 30), ("acb", 5), ("x\\\\y", 1)])\nnames = lambda *a: [i["name"] for i in find(db, *a)["items"]]\nr = find(db, None, "price", 2, 1)\nassert r["total"] == 6 and r["items"] == [{"id": 1, "name": "Pen 50%", "price": 5}, {"id": 5, "name": "acb", "price": 5}], r\nassert names("", "-price", 3, 0) == ["O\'Hara cap", "Pad 500", "a_b"], names("", "-price", 3, 0)\nassert names("50%", "name", 9, 0) == ["Pen 50%"] and names("a_b", "name", 9, 0) == ["a_b"] and names("x\\\\y", "name", 9, 0) == ["x\\\\y"]\nassert names("O\'H", "name", 9, 0) == ["O\'Hara cap"] and find(db, "zzz", "name", 9, 0) == {"total": 0, "items": []}\nassert names(None, "-name", 1, 0) == ["x\\\\y"]\nfor wrong in ((None, "id; DROP TABLE items", 5, 0), (None, "", 5, 0), (None, "name", 0, 0), (None, "name", 101, 0), (None, "name", 5, -1)):\n    try:\n        find(db, *wrong)\n        ok = False\n    except ValueError:\n        ok = True\n    assert ok, wrong' },
      [B('قاموس `SORTS`، و`if sort not in SORTS: raise ValueError`.', 'A dictionary `SORTS`, and `if sort not in SORTS: raise ValueError`.'), B('اهرب الشرطة المائلة أولاً، ثم `%` ثم `_`، و`LIKE ? ESCAPE \'\\\\\'`.', 'Escape the backslash first, then the `%` and the `_`, with `LIKE ? ESCAPE \'\\\\\'`.')],
      'SORTS = {"name": "name, id", "-name": "name DESC, id", "price": "price, id", "-price": "price DESC, id"}\n\n\ndef find(db, search, sort, limit, offset):\n    if sort not in SORTS:\n        raise ValueError(f"sort is one of {\', \'.join(SORTS)}")\n    if not 1 <= limit <= 100 or offset < 0:\n        raise ValueError("limit is from 1 to 100, and offset from 0")\n    safe = (search or "").replace("\\\\", "\\\\\\\\").replace("%", "\\\\%").replace("_", "\\\\_")\n    where, values = "WHERE name LIKE ? ESCAPE \'\\\\\'", [f"%{safe}%"]\n    total = db.execute(f"SELECT COUNT(*) FROM items {where}", values).fetchone()[0]\n    rows = db.execute(f"SELECT * FROM items {where} ORDER BY {SORTS[sort]} LIMIT ? OFFSET ?", [*values, limit, offset])\n    return {"total": total, "items": [dict(row) for row in rows]}\n'),
    D(B('اكتب `reserve(db, lines)`: `lines` قائمة أزواج `(sku, pieces)`. تنقص المخزون كله أو لا شيء، وتعيد `None`. وإن لم يكف أي صنف أو لم يوجد ترفع `Short` وفيه `skus`: كل الأصناف الناقصة لا الأول فقط، بترتيبها وبلا تكرار. والصنف نفسه قد يأتي في سطرين.', 'Write `reserve(db, lines)`, where `lines` is a list of pairs `(sku, pieces)`. It takes all of them from the stock, or nothing, and returns `None`. If any item is not enough or not there, it raises a `Short` with `skus`: all the items that are short and not only the first, in their order and with no repeats. The same item may come in two lines.'),
      'class Short(Exception):\n    def __init__(self, skus):\n        super().__init__(", ".join(skus))\n        self.skus = skus\n\n\ndef reserve(db, lines):\n    for sku, pieces in lines:\n        left = db.execute("SELECT pieces FROM stock WHERE sku = ?", (sku,)).fetchone()[0]\n        if left < pieces:\n            raise Short([sku])\n        db.execute("UPDATE stock SET pieces = ? WHERE sku = ?", (left - pieces, sku))\n    db.commit()\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE stock (sku TEXT PRIMARY KEY, pieces INTEGER CHECK (pieces >= 0))")\ndb.executemany("INSERT INTO stock VALUES (?, ?)", [("PEN", 5), ("PAD", 3), ("BAG", 1)])\ndb.commit()\nnow = lambda: dict(db.execute("SELECT * FROM stock"))\nassert reserve(db, [("PEN", 2), ("BAG", 1)]) is None and now() == {"PEN": 3, "PAD": 3, "BAG": 0}, now()\nassert not db.in_transaction, "saved"\ndef short(lines):\n    try:\n        reserve(db, lines)\n    except Short as e:\n        assert not db.in_transaction, "undone"\n        return e.skus\nassert short([("PEN", 1), ("CAR", 1), ("BAG", 1), ("CAR", 2)]) == ["CAR", "BAG"], "all of them"\nassert now() == {"PEN": 3, "PAD": 3, "BAG": 0}, now()\nassert short([("PAD", 2), ("PAD", 2)]) == ["PAD"] and now()["PAD"] == 3\nassert short([("PAD", 1), ("PAD", 2)]) is None and now()["PAD"] == 0' },
      [B('`UPDATE ... WHERE sku = ? AND pieces >= ?`، و`rowcount == 0` تعني ناقص: أضفه إلى قائمة وأكمل.', '`UPDATE ... WHERE sku = ? AND pieces >= ?`, and `rowcount == 0` means short: add it to a list and go on.'), B('بعد الحلقة، وداخل `with db:`، ارفع `Short` إن كانت القائمة غير فارغة. فيُلغى كل شيء.', 'After the loop, and inside the `with db:`, raise the `Short` if the list is not empty. So all is undone.')],
      'class Short(Exception):\n    def __init__(self, skus):\n        super().__init__(", ".join(skus))\n        self.skus = skus\n\n\ndef reserve(db, lines):\n    with db:                                     # an error inside undoes everything\n        missing = {}\n        for sku, pieces in lines:\n            done = db.execute("UPDATE stock SET pieces = pieces - ? WHERE sku = ? AND pieces >= ?", (pieces, sku, pieces)).rowcount\n            if not done:\n                missing[sku] = True\n        if missing:\n            raise Short(list(missing))\n'),
    D(B('اكتب `update(db, number, changes, version)` على جدول `customers(id, name, city, phone, version)`: `changes` قاموس مما أُرسل. تعدل الأعمدة `name` و`city` و`phone` فقط وتزيد `version` واحداً، وتعيد الصف قاموساً. عمود آخر `ValueError`، ورقم غير موجود `KeyError`، ونسخة قديمة `Changed`. وقاموس فارغ يعيد الصف كما هو ولا يزيد النسخة.', 'Write `update(db, number, changes, version)` for the table `customers(id, name, city, phone, version)`, where `changes` is a dictionary of what was sent. It changes only the columns `name`, `city` and `phone`, adds one to the `version`, and returns the row as a dictionary. Another column is a `ValueError`, a number that is not there a `KeyError`, and an old version a `Changed`. An empty dictionary returns the row as it is, and adds nothing to the version.'),
      'class Changed(Exception):\n    pass\n\n\ndef update(db, number, changes, version):\n    for name, value in changes.items():\n        db.execute(f"UPDATE customers SET {name} = ? WHERE id = ?", (value, number))\n    db.commit()\n',
      { test: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.row_factory = sqlite3.Row\ndb.execute("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, phone TEXT, version INTEGER DEFAULT 1)")\ndb.execute("INSERT INTO customers (name, city, phone) VALUES (\'Sara\', \'Abha\', \'1\'), (\'Omar\', \'Abha\', \'2\')")\ndb.commit()\nassert update(db, 1, {"city": "Riyadh", "phone": None}, 1) == {"id": 1, "name": "Sara", "city": "Riyadh", "phone": None, "version": 2}\nassert not db.in_transaction\nassert update(db, 1, {}, 2)["version"] == 2\ndef error(*a):\n    try:\n        update(db, *a)\n    except (ValueError, KeyError, Changed) as e:\n        return type(e).__name__\nassert error(1, {"name": "X"}, 1) == "Changed", error(1, {"name": "X"}, 1)\nassert error(9, {"name": "X"}, 1) == "KeyError" and error(9, {}, 1) == "KeyError"\nfor column in ("id", "version", "name = \'x\', phone"):\n    assert error(1, {"city": "Jeddah", column: 5}, 2) == "ValueError", column\nassert [tuple(r) for r in db.execute("SELECT * FROM customers")] == [(1, "Sara", "Riyadh", None, 2), (2, "Omar", "Abha", "2", 1)]' },
      [B('`if not changes.keys() <= {"name", "city", "phone"}: raise ValueError` قبل بناء النص.', '`if not changes.keys() <= {"name", "city", "phone"}: raise ValueError`, before you build the text.'), B('`WHERE id = ? AND version = ?`. وإن كانت `rowcount` صفراً فاقرأ الصف: غير موجود أم نسخة أخرى؟', '`WHERE id = ? AND version = ?`. If the `rowcount` is zero, read the row: is it not there, or is it another version?')],
      'class Changed(Exception):\n    pass\n\n\nCOLUMNS = {"name", "city", "phone"}\n\n\ndef update(db, number, changes, version):\n    if not changes.keys() <= COLUMNS:\n        raise ValueError(f"only these can change: {\', \'.join(sorted(COLUMNS))}")\n    done = True\n    if changes:\n        sets = ", ".join(f"{name} = ?" for name in changes)\n        with db:\n            done = db.execute(f"UPDATE customers SET {sets}, version = version + 1 WHERE id = ? AND version = ?", [*changes.values(), number, version]).rowcount\n    row = db.execute("SELECT * FROM customers WHERE id = ?", (number,)).fetchone()\n    if row is None:\n        raise KeyError(number)\n    if not done:\n        raise Changed(f"customer {number} is at version {row[\'version\']} now")\n    return dict(row)\n'),
    D(B('اكتب `make_app(path)`: `lifespan` تنشئ جدول `visits(id, page)`، و`POST /visits?page=` تضيف صفاً وتعيد 201 و`{"id"}`، و`GET /health` تعيد `{"status": "ok", "visits": العدد}`، أو 503 بجملة قصيرة لا تفاصيل فيها إن فشل السؤال. وتشغيل التطبيق مرة ثانية على الملف نفسه لا يمحو شيئاً.', 'Write `make_app(path)`: a `lifespan` creates the table `visits(id, page)`, `POST /visits?page=` adds a row and returns a 201 with `{"id"}`, and `GET /health` returns `{"status": "ok", "visits": the count}`, or a 503 with a short line and no details if the query fails. Starting the app a second time on the same file deletes nothing.'),
      'import sqlite3\n\nfrom fastapi import FastAPI\n\n\ndef make_app(path):\n    app = FastAPI()\n    db = sqlite3.connect(path)\n    db.execute("DROP TABLE IF EXISTS visits")\n    db.execute("CREATE TABLE visits (id INTEGER PRIMARY KEY, page TEXT)")\n\n    @app.get("/health")\n    def health():\n        return {"status": "ok"}\n\n    return app\n',
      { test: 'import os, tempfile\nfrom fastapi.testclient import TestClient\npath = os.path.join(tempfile.mkdtemp(), "v.db")\napp = make_app(path)\nassert not os.path.exists(path), "nothing happens before the start"\nwith TestClient(app, raise_server_exceptions=False) as c:\n    assert c.get("/health").json() == {"status": "ok", "visits": 0}, c.get("/health").text\n    assert c.post("/visits?page=home").status_code == 201 and c.post("/visits?page=home").json() == {"id": 2}\nwith TestClient(make_app(path), raise_server_exceptions=False) as c:\n    assert c.get("/health").json()["visits"] == 2\n    db = sqlite3.connect(path)\n    db.execute("DROP TABLE visits")\n    db.close()\n    a = c.get("/health")\n    assert a.status_code == 503 and "detail" in a.json() and "visits" not in a.text and "table" not in a.text, a.text' },
      [B('`@asynccontextmanager async def lifespan(app):` فيها `CREATE TABLE IF NOT EXISTS` ثم `yield`.', '`@asynccontextmanager async def lifespan(app):` with a `CREATE TABLE IF NOT EXISTS`, and then a `yield`.'), B('`except sqlite3.Error: raise HTTPException(503, ...)`', '`except sqlite3.Error: raise HTTPException(503, ...)`')],
      'import sqlite3\nfrom contextlib import asynccontextmanager, closing\n\nfrom fastapi import FastAPI, HTTPException\n\n\ndef make_app(path):\n    def connect():\n        return closing(sqlite3.connect(path, timeout=10, check_same_thread=False))\n\n    @asynccontextmanager\n    async def lifespan(app):\n        with connect() as db:\n            db.execute("CREATE TABLE IF NOT EXISTS visits (id INTEGER PRIMARY KEY, page TEXT NOT NULL)")\n        yield\n\n    app = FastAPI(lifespan=lifespan)\n\n    @app.post("/visits", status_code=201)\n    def visit(page: str):\n        with connect() as db, db:                # the first closes it, the second saves\n            return {"id": db.execute("INSERT INTO visits (page) VALUES (?)", (page,)).lastrowid}\n\n    @app.get("/health")\n    def health():\n        try:\n            with connect() as db:\n                count = db.execute("SELECT COUNT(*) FROM visits").fetchone()[0]\n        except sqlite3.Error:\n            raise HTTPException(503, "the database does not answer") from None\n        return {"status": "ok", "visits": count}\n\n    return app\n')
  ],
  code: [
    C(B('هيكل ملف واحد لأي API مع قاعدة بيانات', 'The frame of one file, for any API with a database'), `import sqlite3
from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict, Field

SCHEMA = """
CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0);
"""

def connect(path):
    db = sqlite3.connect(path, timeout=10, check_same_thread=False)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db

def database(request: Request):
    db = connect(request.app.state.path)          # the app knows its own file, so tests can have another
    try:
        yield db
    finally:
        db.close()

Db = Annotated[sqlite3.Connection, Depends(database)]

class TaskIn(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    title: str = Field(min_length=1, max_length=200)

class TaskOut(TaskIn):
    id: int
    done: bool

def make_app(path):
    @asynccontextmanager
    async def lifespan(app):
        db = connect(path)
        db.executescript(SCHEMA)
        db.close()
        yield

    app = FastAPI(title="Tasks", version="1.0", lifespan=lifespan)
    app.state.path = path

    @app.post("/tasks", status_code=201, response_model=TaskOut)
    def create(task: TaskIn, db: Db):
        with db:
            number = db.execute("INSERT INTO tasks (title) VALUES (?)", (task.title,)).lastrowid
        return read(number, db)

    @app.get("/tasks/{number}", response_model=TaskOut)
    def read(number: int, db: Db):
        row = db.execute("SELECT * FROM tasks WHERE id = ?", (number,)).fetchone()
        if row is None:
            raise HTTPException(404, f"no task {number}")
        return dict(row)

    @app.post("/tasks/{number}/done", response_model=TaskOut)
    def finish(number: int, db: Db):              # twice does no harm
        with db:
            db.execute("UPDATE tasks SET done = 1 WHERE id = ?", (number,))
        return read(number, db)

    return app

with TestClient(make_app("tasks-demo.db")) as client:
    task = client.post("/tasks", json={"title": "  call Sara "}).json()
    print(task["title"], task["done"], client.post(f"/tasks/{task['id']}/done").json()["done"], client.get("/tasks/999999").status_code)

# for the server, in a file main.py:   app = make_app("tasks.db")   and then:   fastapi dev main.py`),
    C(B('تنزيل جدول كبير CSV دون أن يملأ الذاكرة', 'Downloading a large table as a CSV, without filling the memory'), `import csv
import io
import sqlite3
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.testclient import TestClient

PATH = "export-demo.db"
db = sqlite3.connect(PATH)
db.executescript("DROP TABLE IF EXISTS orders; CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, total INTEGER);")
db.executemany("INSERT INTO orders (customer, total) VALUES (?, ?)", [("سارة", 11500), ("=1+1", 200)] + [("Omar", 100)] * 2998)
db.commit()
db.close()

def safe(value):
    """Excel runs a text that starts like a formula, so put a ' in front of it."""
    return "'" + value if isinstance(value, str) and value[:1] in ("=", "+", "-", "@", "\\t", "\\r") else value

def lines(path):
    db = sqlite3.connect(path, check_same_thread=False)       # opened here: it must live as long as the download
    try:
        rows = db.execute("SELECT id, customer, total FROM orders ORDER BY id")
        yield "\\ufeff"                                         # so that Excel reads the Arabic
        header = [("id", "customer", "total_halalas")]
        while chunk := header or rows.fetchmany(1000):
            text = io.StringIO()
            csv.writer(text).writerows([safe(value) for value in row] for row in chunk)
            yield text.getvalue()
            header = None
    finally:
        db.close()

app = FastAPI()

@app.get("/orders.csv")
def export():
    return StreamingResponse(lines(PATH), media_type="text/csv; charset=utf-8", headers={"Content-Disposition": 'attachment; filename="orders.csv"'})

answer = TestClient(app).get("/orders.csv")
rows = list(csv.reader(io.StringIO(answer.content.decode("utf-8-sig"))))
print(answer.headers["content-type"], len(rows) - 1, "orders")
print(rows[:3])`)
  ],
  words: [
    W('to oversell', 'يبيع أكثر مما عنده', 'to sell more than you have', 'The condition inside the UPDATE stops us from overselling.'),
    W('to reserve', 'يحجز', 'to keep something for someone', 'The order reserves two pens.'),
    W('health check', 'فحص يقول هل الخادم سليم', 'a check that tells if the server is well', 'The health check asks the database a question.'),
    W('to choke', 'يختنق', 'to stop working because of too much', 'The page chokes on a hundred thousand rows.'),
    W('thread pool', 'مجموعة خيوط تنتظر عملاً', 'a group of threads that wait for work', 'A def endpoint runs in the thread pool.'),
    W('to undo', 'يلغي ما فعله', 'to take back what was done', 'An error inside the block undoes every change.')
  ],
  read: [
    R('FastAPI: Dependencies with yield', 'https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/', 'اقرأ متى يعمل ما بعد `yield`.', 'Read when the part after the `yield` runs.'),
    R('FastAPI: Concurrency and async / await', 'https://fastapi.tiangolo.com/async/', 'قسم In a hurry? في أول الصفحة يكفي الآن.', 'The section In a hurry?, at the top of the page, is enough for now.')
  ],
  challenge: B('أضف إلى تطبيقك `GET /changes?after=` تعيد ما تغير بعد رقم معين مرتباً، ليقرأه n8n كل خمس دقائق دون أن يفوته شيء. ما الرقم الذي يحفظه n8n بين المرتين؟ ولماذا لا يكون الوقت؟',
    'Add a `GET /changes?after=` to your app that returns what changed after a certain number, in order, so that n8n reads it every five minutes and misses nothing. Which number does n8n keep between the two runs? And why should it not be the time?'),
  quiz: [
    Q(B('اتصال `sqlite3` من dependency بلا `check_same_thread=False`. ماذا ترى؟', 'A `sqlite3` connection from a dependency, with no `check_same_thread=False`. What do you see?'), [B('ينجح وحده، ويفشل بعضه تحت الضغط', 'It works alone, and some fail under load'), B('يفشل دائماً منذ أول طلب', 'It always fails, from the first request on'), B('ينجح دائماً، فلا فرق بين الحالتين أبداً', 'It always works, so there is no difference'), B('يفشل عند الكتابة فقط', 'It fails only when it writes')], B('حين يكثر الطلب يُفتح الاتصال في خيط ويُستعمل في آخر. فجرّب بعشرة طلبات معاً، لا بواحد.', 'When there are many requests, a connection is opened in one thread and used in another. So try with ten requests at once, and not with one.')),
    Q(B('أين تضع `commit`؟', 'Where do you put the `commit`?'), [B('في الـ endpoint: `with db:` حول الكتابة', 'In the endpoint: `with db:` around the writing'), B('في الـ dependency بعد `yield`', 'In the dependency, after the `yield`'), B('في `lifespan` عند إيقاف الخادم', 'In the `lifespan`, when the server stops'), B('لا حاجة إليها مع `Depends`', 'There is no need for it with `Depends`')], B('ما بعد `yield` يعمل بعد خروج الجواب. فإن فشل الحفظ كان المنادي قد استلم 201.', 'What is after the `yield` runs once the answer has gone out. If the saving fails, the caller already has a 201.')),
    Q(B('بقيت قطعة واحدة، ويأتي طلبان معاً. أي كود لا يبيعها مرتين؟', 'One piece is left, and two orders come at once. Which code does not sell it twice?'), [B('`UPDATE ... WHERE sku = ? AND pieces >= ?`', '`UPDATE ... WHERE sku = ? AND pieces >= ?`'), B('`SELECT pieces` ثم `if` ثم `UPDATE`', 'A `SELECT pieces`, an `if`, and an `UPDATE`'), B('`async def` بدل `def`', '`async def` in place of `def`'), B('`time.sleep` صغيرة قبل `UPDATE`', 'A small `time.sleep` before the `UPDATE`')], B('الشرط والتعديل خطوة واحدة عند قاعدة البيانات، فلا يدخل أحد بينهما.', 'The condition and the change are one step for the database, so nobody gets in between.')),
    Q(B('يريد المنادي أن يختار عمود الترتيب. كيف تضعه في SQL؟', 'The caller wants to choose the column to sort by. How do you put it into the SQL?'), [B('قاموس من الأسماء المسموحة إلى نص SQL كتبته', 'A dictionary, from the allowed names to an SQL text of yours'), B('`ORDER BY ?` والاسم في قائمة القيم', '`ORDER BY ?`, with the name in the list of values'), B('`f"ORDER BY {sort}"` بعد حذف الفاصلة المنقوطة منه', '`f"ORDER BY {sort}"`, after taking the semicolons out of it'), B('`f"ORDER BY \'{sort}\'"` بين علامتي اقتباس', '`f"ORDER BY \'{sort}\'"`, between quotes')], B('`?` للقيم فقط: `ORDER BY ?` ترتب بنص ثابت، أي لا ترتب شيئاً.', 'A `?` is only for values: `ORDER BY ?` sorts by a fixed text, which means that it sorts nothing.')),
    Q(B('endpoint تستعمل `requests` و`sqlite3`. ماذا تكتب؟', 'An endpoint uses `requests` and `sqlite3`. What do you write?'), [B('`def`', '`def`'), B('`async def` بلا `await`', '`async def`, with no `await`'), B('`async def` مع `time.sleep(0)`', '`async def`, with a `time.sleep(0)`'), B('`async def` مع `timeout=10`', '`async def`, with `timeout=10`')], B('كلاهما ينتظر بلا `await`. فمع `def` ينتظر خيط واحد، ومع `async def` ينتظر الخادم كله.', 'Both wait with no `await`. With `def` one thread waits, and with `async def` the whole server does.')),
    Q(B('أي `GET /health` ينبهك حين تضيع قاعدة البيانات؟', 'Which `GET /health` warns you when the database is gone?'), [B('التي تسأل القاعدة، وترد 503 عند الخطأ', 'One that asks the database, and is a 503 on an error'), B('التي تعيد `{"status": "ok"}` دائماً', 'One that always returns `{"status": "ok"}`'), B('التي تعيد 200 مع نص الخطأ', 'One that returns a 200 with the text of the error'), B('التي تعيد وقت بداية الخادم', 'One that returns the time when the server started')], B('من يراقب ينظر إلى الرمز. وجواب ثابت يقول فقط إن بايثون تعمل.', 'What watches you looks at the code. A fixed answer says only that Python is running.')),
    T(B('مع `TestClient`، ماذا تكتب قبل `TestClient(app) as client:` لتعمل `lifespan`؟ كلمة واحدة.', 'With a `TestClient`, what do you write before `TestClient(app) as client:` so that the `lifespan` runs? One word.'), ['with'], B('بدونها لا يبدأ التطبيق ولا ينتهي، فلا تُنشأ الجداول.', 'Without it the app neither starts nor ends, so no tables are created.')),
    T(B('أي خاصية للـ cursor تقول كم صفاً غيّر `UPDATE`؟', 'Which attribute of the cursor says how many rows an `UPDATE` changed?'), ['rowcount', '.rowcount', 'cursor.rowcount'], B('صفر تعني أن الشرط لم ينطبق: غير موجود، أو لا يكفي، أو نسخة قديمة.', 'A zero means that the condition did not hold: not there, not enough, or an old version.')),
    O(B('رتّب حياة طلب كتابة.', 'Put the life of a request that writes in order.'), [B('تفتح `database()` اتصالاً', '`database()` opens a connection'), B('تعمل الدالة داخل `with db:`', 'The function works inside `with db:`'), B('يُحفظ التعديل', 'The change is saved'), B('يخرج الجواب 201', 'The 201 goes out'), B('يُغلق الاتصال في `finally`', 'The connection is closed in the `finally`')], B('الحفظ قبل الجواب، والإغلاق بعده. فمن يستلم 201 يعرف أن الصف موجود.', 'The saving is before the answer, and the closing after it. So whoever gets a 201 knows that the row is there.'))
  ]
};
