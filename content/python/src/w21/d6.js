// Python week 21, day 6 — review, the project (tools_api: a protected FastAPI service with a database, called by n8n and calling it back), test bank.
// Checked 2026-12-30 on Python 3.14.10 with FastAPI 0.165.0: the tests, thirty orders at once on a real uvicorn server, and the workflow below on n8n 2.42.5, run twice.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الأسبوع: خدمة أدوات لـ n8n', 'The week project: a tools service for n8n'),
  goal: B('تبني خدمة حقيقية يناديها n8n وتناديه: تنظف جهات الاتصال، وتسجل الطلبات مرة واحدة، وتصنع تقريراً في الخلفية. ثم تختبر نفسك.', 'Build a real service that n8n calls, and that calls n8n: it cleans contacts, records each order once, and makes a report in the background. Then test yourself.'),
  review: [
    B('النموذج يفحص الشكل، والـ endpoint يفحص الحال، وقاعدة البيانات هي الحارس الأخير.', 'The model checks the shape, the endpoint checks the state, and the database is the last guard.'),
    B('الرموز قرار لمن ينادي: 4xx لا تُعد كما هي، و5xx و429 و409 من Wait أعدها بعد قليل.', 'A code is a decision for the caller: a 4xx is not worth sending again as it is, and a 5xx, a 429, and a 409 from a Wait are, after a while.'),
    B('المفتاح من البيئة، ويُقارن بـ `compare_digest`، والبرنامج لا يبدأ بدونه.', 'The key comes from the environment, is compared with `compare_digest`, and the program does not start without it.'),
    B('ما قد يصل مرتين له رقم `UNIQUE`. والشرط داخل `UPDATE` نفسها.', 'What may come twice has a `UNIQUE` number. The condition is inside the `UPDATE` itself.'),
    B('العمل الطويل: 202، ثم نداء إلى Wait، وفي الفشل أيضاً.', 'Long work is a 202, and then a call to the Wait node, after a failure too.'),
    B('`def` لما ينتظر بلا `await`، واتصال لكل طلب، والحفظ قبل الجواب.', '`def` for what waits with no `await`, a connection for each request, and the saving before the answer.')
  ],
  project: B('**المشروع: `tools_api/`**، خدمة أدوات خلف workflows المتجر. وهي أول برنامج لك يعمل طوال الوقت ويعتمد عليه غيره.\n\nسبعة ملفات صغيرة، لكل واحد عمل:\n\n1. **`settings.py`**: يقرأ `.env` ثم البيئة، ويرفض أن يبدأ بمفتاح ضعيف. وتشغيله وحده يصنع `.env` بسرين جديدين.\n2. **`store.py`**: العمل كله بلا ويب: تنظيف جهات الاتصال، والطلب مع المخزون، والتقرير، وجدول الأعمال.\n3. **`api.py`**: الباب: النماذج، والمفتاح، والتوقيع، والرموز. و`make_app(settings, post, sleep)`.\n4. **`main.py`**: سطر واحد: `app = make_app(load())`.\n5. **`seed.py`**: ثلاثة منتجات للبداية.\n6. **`test_api.py`**: لكل اختبار قاعدة بيانات له، ولا شيء يخرج من جهازك.\n7. **`workflow.json`**: عقد n8n، وتجدها في البيانات.\n\nوالعناوين:\n\n| العنوان | العمل |\n|---|---|\n| `POST /contacts/clean` | دفعة حتى 500، ونتيجة لكل عنصر |\n| `POST /orders` | 201، والتكرار 200، والنقص 409 |\n| `GET /orders/{reference}` | طلب واحد |\n| `POST /reports` | 202، ثم نداء إلى عقدة Wait |\n| `GET /jobs/{job}` | حال العمل |\n| `POST /hooks/shop` | طلب من المتجر، بتوقيع لا بمفتاح |\n| `GET /health` | مفتوح، ويسأل القاعدة |\n\n**القواعد:**\n\n- السعر من جدولك، لا من الطلب. والمال أعداد صحيحة بالهللة.\n- الطلب كله يُحفظ أو لا شيء، والمخزون معه.\n- `callback_url` لا تكون إلا عنوان Wait في n8n عندك.\n- الخطأ المفاجئ له رقم في السجل، ولا يكشف شيئاً.\n\nوحين تمر الاختبارات: شغّل الخادم بـ `fastapi dev main.py`، والصق `workflow.json` في صفحة workflow فارغة في n8n. وفي عقد HTTP الثلاث اختر Credential من نوع Header Auth، اسمها `X-API-Key` وقيمتها من `.env`. ونفّذ **مرتين**: الثانية لا تضيف طلباً.',
    '**The project: `tools_api/`**, a service of tools behind the workflows of the shop. It is your first program that runs all the time, with others depending on it.\n\nSeven small files, each with one job:\n\n1. **`settings.py`** reads `.env` and then the environment, and refuses to start with a weak key. Run by itself, it makes an `.env` with two new secrets.\n2. **`store.py`**: all of the work, with no web: cleaning contacts, the order with the stock, the report, and the table of jobs.\n3. **`api.py`**: the door: the models, the key, the signature and the codes. And `make_app(settings, post, sleep)`.\n4. **`main.py`**: one line, `app = make_app(load())`.\n5. **`seed.py`**: three products to begin with.\n6. **`test_api.py`**: each test has a database of its own, and nothing leaves your computer.\n7. **`workflow.json`**: the n8n nodes, which you find in the data.\n\nThe addresses:\n\n| Address | Work |\n|---|---|\n| `POST /contacts/clean` | a batch of up to 500, with a result for each item |\n| `POST /orders` | a 201, a repeat is a 200, not enough is a 409 |\n| `GET /orders/{reference}` | one order |\n| `POST /reports` | a 202, and then a call to a Wait node |\n| `GET /jobs/{job}` | the state of a job |\n| `POST /hooks/shop` | an order from the shop, with a signature and no key |\n| `GET /health` | open, and it asks the database |\n\n**The rules:**\n\n- The price comes from your table, and not from the order. Money is whole numbers, in halalas.\n- The whole order is saved with its stock, or nothing is.\n- A `callback_url` can only be the address of a Wait node in your own n8n.\n- A surprise error has a number in the log, and shows nothing.\n\nWhen the tests pass: start the server with `fastapi dev main.py`, and paste `workflow.json` into the page of an empty workflow in n8n. In the three HTTP nodes choose a credential of the kind Header Auth, with the name `X-API-Key` and the value from `.env`. Run it **twice**: the second run adds no order.'),
  data: `# ----- workflow.json -----
{
"name": "Tools: new orders and a report",
"settings": {"executionOrder":"v1"},
"nodes": [
{"id":"start","name":"Start","type":"n8n-nodes-base.manualTrigger","typeVersion":1,"position":[0,300],"parameters":{}},
{"id":"new-orders","name":"New orders","type":"n8n-nodes-base.code","typeVersion":2,"position":[220,300],"parameters":{"jsCode":"return [\\n  { reference: 'shop-2001', customer: ' Sara   Ali', phone: '055 123-4567', lines: [{ sku: 'PEN', quantity: 2 }, { sku: 'PAD', quantity: 1 }] },\\n  { reference: 'shop-2002', customer: 'Omar', phone: '12', lines: [{ sku: 'PEN', quantity: 1 }] },\\n  { reference: 'shop-2003', customer: 'Huda', phone: '+966 55 987 6543', lines: [{ sku: 'BAG', quantity: 1 }] },\\n].map(json => ({ json }));"}},
{"id":"clean","name":"Clean","type":"n8n-nodes-base.httpRequest","typeVersion":4.2,"position":[440,300],"parameters":{"method":"POST","url":"http://127.0.0.1:8000/contacts/clean","authentication":"genericCredentialType","genericAuthType":"httpHeaderAuth","sendBody":true,"specifyBody":"json","jsonBody":"={{ JSON.stringify({ items: $input.all().map(i => ({ name: i.json.customer, phone: i.json.phone })) }) }}","options":{"timeout":15000}},"executeOnce":true,"retryOnFail":true,"maxTries":3,"waitBetweenTries":1000},
{"id":"split-out","name":"Split Out","type":"n8n-nodes-base.splitOut","typeVersion":1,"position":[660,300],"parameters":{"fieldToSplitOut":"results","options":{}}},
{"id":"good-","name":"Good?","type":"n8n-nodes-base.if","typeVersion":2.2,"position":[880,300],"parameters":{"conditions":{"options":{"caseSensitive":true,"leftValue":"","typeValidation":"strict","version":2},"conditions":[{"id":"ok","leftValue":"={{ $json.ok }}","rightValue":"","operator":{"type":"boolean","operation":"true","singleValue":true}}],"combinator":"and"},"options":{}}},
{"id":"save-the-order","name":"Save the order","type":"n8n-nodes-base.httpRequest","typeVersion":4.2,"position":[1100,200],"parameters":{"method":"POST","url":"http://127.0.0.1:8000/orders","authentication":"genericCredentialType","genericAuthType":"httpHeaderAuth","sendBody":true,"specifyBody":"json","jsonBody":"={{ JSON.stringify({ reference: $('New orders').all()[$json.row].json.reference, customer: $json.name, phone: $json.phone, lines: $('New orders').all()[$json.row].json.lines }) }}","options":{"timeout":15000}},"retryOnFail":true,"maxTries":3,"waitBetweenTries":1000},
{"id":"tell-a-person","name":"Tell a person","type":"n8n-nodes-base.noOp","typeVersion":1,"position":[1100,420],"parameters":{}},
{"id":"order-the-report","name":"Order the report","type":"n8n-nodes-base.httpRequest","typeVersion":4.2,"position":[1320,200],"parameters":{"method":"POST","url":"http://127.0.0.1:8000/reports","authentication":"genericCredentialType","genericAuthType":"httpHeaderAuth","sendBody":true,"specifyBody":"json","jsonBody":"={{ JSON.stringify({ month: $json.day.slice(0, 7), callback_url: $execution.resumeUrl }) }}","options":{"timeout":15000}},"executeOnce":true},
{"id":"wait","name":"Wait","type":"n8n-nodes-base.wait","typeVersion":1.1,"position":[1540,200],"parameters":{"resume":"webhook","httpMethod":"POST","limitWaitTime":true,"resumeAmount":30,"resumeUnit":"minutes","options":{}},"webhookId":"tools-report"},
{"id":"report","name":"Report","type":"n8n-nodes-base.set","typeVersion":3.4,"position":[1760,200],"parameters":{"assignments":{"assignments":[{"id":"s","name":"state","type":"string","value":"={{ $json.body?.state ?? 'nobody called' }}"},{"id":"r","name":"report","type":"object","value":"={{ $json.body?.report ?? {} }}"}]},"options":{}}}
],
"connections": {"Start":{"main":[[{"node":"New orders","type":"main","index":0}]]},"New orders":{"main":[[{"node":"Clean","type":"main","index":0}]]},"Clean":{"main":[[{"node":"Split Out","type":"main","index":0}]]},"Split Out":{"main":[[{"node":"Good?","type":"main","index":0}]]},"Good?":{"main":[[{"node":"Save the order","type":"main","index":0}],[{"node":"Tell a person","type":"main","index":0}]]},"Save the order":{"main":[[{"node":"Order the report","type":"main","index":0}]]},"Order the report":{"main":[[{"node":"Wait","type":"main","index":0}]]},"Wait":{"main":[[{"node":"Report","type":"main","index":0}]]}}
}

# commands
python settings.py
python settings.py
python seed.py
python test_api.py

# expected answers
.env is written, with two new secrets: keep it out of Git
.env is there already: nothing was changed
3 products are ready
ok  every tool needs the key
ok  weak settings stop the program
ok  a bad contact does not stop the others
ok  an order is saved with vat
ok  the same order twice is one order
ok  all of an order or nothing
ok  the wrong shape is refused
ok  a report comes back to the wait node
ok  a report goes to no other address
ok  a failed job is told too
ok  a job that was cut off is known
ok  only the shop can sign
ok  a surprise shows nothing
ok  health asks the database
14 tests passed`,
  doneIf: [
    B('الناتج يطابق المتوقع، والاختبارات الأربعة عشر تمر، ولا يتغير `tools.db` بعد الاختبارات.', 'The output matches the expected one, the fourteen tests pass, and `tools.db` does not change after the tests.'),
    B('جرّبت كل عنوان من `/docs` بعد زر Authorize، ورأيت 401 بدونه.', 'You tried each address from `/docs` after the Authorize button, and saw a 401 without it.'),
    B('نفّذت الـ workflow مرتين: 201 في الأولى و200 في الثانية، وعدد الطلبات في القاعدة لم يزد.', 'You ran the workflow twice: a 201 the first time and a 200 the second, with no more orders in the database.'),
    B('وقف التنفيذ عند Wait ثم أكمل وحده، وفي عقدة Report أرقام الشهر.', 'The run stopped at the Wait and went on by itself, with the numbers of the month in the Report node.'),
    B('كسرت شيئاً عمداً (حذفت الشرط من `UPDATE` مثلاً) فسقط اختبار، ثم أعدته.', 'You broke something on purpose (you took the condition out of the `UPDATE`, for one) and a test failed, and then you put it back.'),
    B('`.env` و`tools.db` في `.gitignore`، ولا مفتاح في أي ملف آخر.', '`.env` and `tools.db` are in `.gitignore`, and no other file holds a key.')
  ],
  solution: B('الحل أدناه جُرّب كما هو: الاختبارات، ثم خادم حقيقي جاءه ثلاثون طلباً معاً بالرقم نفسه (201 واحدة و29 مرة 200)، وثلاثون طلباً على آخر حقيبة (201 واحدة و29 مرة 409)، ثم الـ workflow في n8n مرتين.\n\n**اقرأه بهذا الترتيب:** `make_app` في آخر `api.py`، ثم `create_order` في `store.py`، ثم الاختبارات.\n\nلاحظ:\n\n- `INSERT` أول جملة في `create_order`. فمن يأتي ثانياً بالرقم نفسه ينتظر الأول، ثم يجد طلبه.\n- `test_every_tool_needs_the_key` تقرأ العناوين من `/openapi.json` نفسها. فالعنوان الذي تضيفه غداً بلا حماية يسقطها وحده.\n- `post` و`sleep` تدخلان إلى `make_app` من الخارج، فلا ينتظر اختبار ولا ينادي n8n.\n- يحتاج `max_body_size` إلى FastAPI 0.164 أو أحدث.\n\nما ليس فيه: تشغيله على خادم خارج جهازك مع HTTPS. هذا في الأسبوع 24، وحتى ذلك الوقت لا تفتح منفذه للإنترنت.',
    'The solution below was tried as it is: the tests, then a real server that got thirty orders at once with the same number (one 201, and 29 times a 200), thirty orders for the last bag (one 201, and 29 times a 409), and then the workflow in n8n, twice.\n\n**Read it in this order:** `make_app` at the end of `api.py`, then `create_order` in `store.py`, and then the tests.\n\nNotice:\n\n- The `INSERT` is the first statement of `create_order`. So whoever comes second with the same number waits for the first, and then finds the order.\n- `test_every_tool_needs_the_key` reads the addresses from `/openapi.json` itself. So an address that you add tomorrow with no protection makes it fail, all by itself.\n- `post` and `sleep` come into `make_app` from outside, so no test waits, and none calls n8n.\n- `max_body_size` needs FastAPI 0.164 or newer.\n\nWhat is not in it: running it on a server outside your computer, with HTTPS. That is week 24, and until then do not open its port to the internet.'),
  solutionCode: `# ----- settings.py -----
"""The settings, from the file .env and the environment. The program does not start with a weak one."""
import os
import secrets
from pathlib import Path

from pydantic import BaseModel, Field, SecretStr, ValidationError

HERE = Path(__file__).resolve().parent
ENV = HERE / ".env"
PREFIX = "TOOLS_"


class Settings(BaseModel):
    api_key: SecretStr = Field(min_length=32)               # n8n sends it in X-API-Key
    shop_secret: SecretStr = Field(min_length=32)           # the shop signs with it
    n8n: str = Field("http://localhost:5678/webhook-waiting/", pattern=r"^https?://[^/@\\s]+/webhook-waiting/$")
    database: str = str(HERE / "tools.db")


def read_env(path):
    lines = path.read_text(encoding="utf-8").splitlines() if path.exists() else []
    pairs = (line.split("=", 1) for line in lines if "=" in line and not line.lstrip().startswith("#"))
    return {name.strip(): value.strip() for name, value in pairs}


def load(environment=None):
    values = {**read_env(ENV), **os.environ} if environment is None else environment
    ours = {name.removeprefix(PREFIX).lower(): value for name, value in values.items() if name.startswith(PREFIX)}
    try:
        return Settings.model_validate(ours)
    except ValidationError as error:
        names = ", ".join(PREFIX + str(mistake["loc"][0]).upper() for mistake in error.errors())
        raise SystemExit(f"check these settings in .env: {names}") from None      # the name, and never the value


if __name__ == "__main__":
    if ENV.exists():
        print(".env is there already: nothing was changed")
    else:
        ENV.write_text(f"{PREFIX}API_KEY={secrets.token_urlsafe(32)}\\n{PREFIX}SHOP_SECRET={secrets.token_urlsafe(32)}\\n", encoding="utf-8")
        print(".env is written, with two new secrets: keep it out of Git")

# ----- store.py -----
"""The work: contacts, orders, reports and jobs. It knows nothing of the web."""
import hashlib
import json
import re
import secrets
import sqlite3
from contextlib import closing
from datetime import datetime, timedelta, timezone

RIYADH = timezone(timedelta(hours=3))                       # Saudi Arabia has no summer time
SCHEMA = """
CREATE TABLE IF NOT EXISTS products (sku TEXT PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL CHECK (price >= 0),
                                     pieces INTEGER NOT NULL CHECK (pieces >= 0));
CREATE TABLE IF NOT EXISTS orders   (id INTEGER PRIMARY KEY, reference TEXT NOT NULL UNIQUE, fingerprint TEXT NOT NULL, day TEXT NOT NULL,
                                     customer TEXT NOT NULL, phone TEXT NOT NULL, net INTEGER NOT NULL, vat INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS lines    (order_id INTEGER NOT NULL REFERENCES orders (id), sku TEXT NOT NULL REFERENCES products (sku),
                                     quantity INTEGER NOT NULL CHECK (quantity > 0), price INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS jobs     (id TEXT PRIMARY KEY, name TEXT NOT NULL, state TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS orders_day ON orders (day);
"""


class NotAllowed(Exception):
    """The request is well formed, but the state of the shop does not allow it."""


def connect(path):
    db = sqlite3.connect(path, timeout=10, check_same_thread=False)      # one request, one connection
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def prepare(path):
    with closing(connect(path)) as db, db:
        db.executescript(SCHEMA)
        return db.execute("UPDATE jobs SET state = 'lost' WHERE state = 'working'").rowcount


def today():
    return datetime.now(RIYADH).date().isoformat()


def clean_phone(text):
    match = re.fullmatch(r"(?:00966|\\+?966|0)?(5\\d{8})", re.sub(r"[\\s-]", "", text), flags=re.ASCII)
    if not match:
        raise ValueError("not a Saudi mobile number")
    return "+966" + match[1]


def clean_contacts(items):
    results = []
    for row, item in enumerate(items):
        name = " ".join(item["name"].split())
        try:
            if not name:
                raise ValueError("the name is empty")
            results.append({"row": row, "ok": True, "name": name, "phone": clean_phone(item["phone"])})
        except ValueError as error:
            results.append({"row": row, "ok": False, "name": name, "problem": str(error)})
    return results


def create_order(db, order, day):
    """(the order, is it new?). The whole order is saved, or nothing is."""
    fingerprint = hashlib.sha256(json.dumps(order, sort_keys=True).encode()).hexdigest()
    with db:
        done = db.execute("INSERT INTO orders (reference, fingerprint, day, customer, phone, net, vat) VALUES (?, ?, ?, ?, ?, 0, 0) ON CONFLICT (reference) DO NOTHING",
                          (order["reference"], fingerprint, day, order["customer"], order["phone"]))
        if not done.rowcount:
            old = read_order(db, order["reference"])
            if old.pop("fingerprint") != fingerprint:
                raise NotAllowed(f"order {order['reference']} is there already, with other data")
            return old, False
        number, net, short = done.lastrowid, 0, []
        for line in order["lines"]:
            taken = db.execute("UPDATE products SET pieces = pieces - ? WHERE sku = ? AND pieces >= ? RETURNING price", (line["quantity"], line["sku"], line["quantity"])).fetchall()
            if not taken:
                short.append(line["sku"])
                continue
            net += taken[0]["price"] * line["quantity"]
            db.execute("INSERT INTO lines VALUES (?, ?, ?, ?)", (number, line["sku"], line["quantity"], taken[0]["price"]))
        if short:
            raise NotAllowed("not there, or not enough: " + ", ".join(dict.fromkeys(short)))      # undoes everything above
        db.execute("UPDATE orders SET net = ?, vat = ? WHERE id = ?", (net, (net * 15 + 50) // 100, number))
    new = read_order(db, order["reference"])
    del new["fingerprint"]
    return new, True


def read_order(db, reference):
    row = db.execute("SELECT id, reference, fingerprint, day, customer, phone, net, vat, net + vat AS total FROM orders WHERE reference = ?", (reference,)).fetchone()
    return dict(row) if row else None


def report(db, month):
    row = db.execute("SELECT COUNT(*) AS orders, COALESCE(SUM(net), 0) AS net, COALESCE(SUM(vat), 0) AS vat FROM orders WHERE day LIKE ? || '-%'", (month,)).fetchone()
    top = db.execute("""SELECT p.name, SUM(l.quantity) AS pieces FROM lines l JOIN orders o ON o.id = l.order_id JOIN products p ON p.sku = l.sku
                        WHERE o.day LIKE ? || '-%' GROUP BY p.sku ORDER BY pieces DESC, p.sku LIMIT 3""", (month,))
    return {"month": month, **dict(row), "top": [dict(line) for line in top]}


def start_job(db, name):
    job = secrets.token_hex(8)
    with db:
        db.execute("INSERT INTO jobs VALUES (?, ?, 'working')", (job, name))
    return job


def end_job(db, job, state):
    with db:
        db.execute("UPDATE jobs SET state = ? WHERE id = ?", (state, job))


def read_job(db, job):
    row = db.execute("SELECT id, name, state FROM jobs WHERE id = ?", (job,)).fetchone()
    return dict(row) if row else None

# ----- api.py -----
"""The door: addresses, the key, the signature and the codes. The work itself is in store.py."""
import hashlib
import hmac
import logging
import re
import secrets
import time
from contextlib import asynccontextmanager, closing
from typing import Annotated

import requests
from fastapi import APIRouter, BackgroundTasks, Depends, FastAPI, HTTPException, Path, Request, Response
from fastapi.concurrency import run_in_threadpool
from fastapi.responses import JSONResponse
from fastapi.security import APIKeyHeader
from pydantic import BaseModel, ConfigDict, Field, ValidationError, field_validator

import store

log = logging.getLogger("tools")


# ---------- what comes in, and what goes out ----------
class Contact(BaseModel):                                    # lenient: store.py decides, item by item
    name: str = Field("", max_length=200)
    phone: str = Field("", max_length=40)


class Contacts(BaseModel):
    items: list[Contact] = Field(max_length=500)


class Strict(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class Line(Strict):
    sku: str = Field(min_length=1, max_length=40)
    quantity: int = Field(ge=1, le=1000)


class OrderIn(Strict):
    reference: str = Field(pattern=r"^[A-Za-z0-9_-]{1,60}$")
    customer: str = Field(min_length=1, max_length=120)
    phone: str = Field(max_length=40)
    lines: list[Line] = Field(min_length=1, max_length=50)

    @field_validator("phone")
    @classmethod
    def saudi_mobile(cls, value):
        return store.clean_phone(value)


class OrderOut(BaseModel):
    id: int
    reference: str
    day: str
    customer: str
    phone: str
    net: int = Field(description="in halalas, like vat and total")
    vat: int
    total: int


class ReportIn(Strict):
    month: str = Field(pattern=r"^20\\d\\d-(0[1-9]|1[0-2])$")
    callback_url: str = Field(max_length=500)


# ---------- what the functions need ----------
def database(request: Request):
    db = store.connect(request.app.state.settings.database)
    try:
        yield db
    finally:
        db.close()


def require_key(request: Request, key: Annotated[str | None, Depends(APIKeyHeader(name="X-API-Key", auto_error=False))]):
    if not secrets.compare_digest((key or "").encode(), request.app.state.settings.api_key.get_secret_value().encode()):
        raise HTTPException(401, "a valid X-API-Key is needed")


Db = Annotated[store.sqlite3.Connection, Depends(database)]
tools = APIRouter(dependencies=[Depends(require_key)])       # everything on it needs the key
public = APIRouter()


# ---------- n8n calls these ----------
@tools.post("/contacts/clean")
def clean(contacts: Contacts):
    results = store.clean_contacts([contact.model_dump() for contact in contacts.items])
    return {"good": sum(result["ok"] for result in results), "results": results}


@tools.post("/orders", status_code=201, response_model=OrderOut)
def create(order: OrderIn, db: Db, response: Response):
    saved, new = store.create_order(db, order.model_dump(), store.today())
    response.status_code = 201 if new else 200
    return saved


@tools.get("/orders/{reference}", response_model=OrderOut)
def read(reference: Annotated[str, Path(max_length=60)], db: Db):
    order = store.read_order(db, reference)
    if order is None:
        raise HTTPException(404, f"no order {reference}")
    return order


@tools.post("/reports", status_code=202)
def order_report(wanted: ReportIn, db: Db, tasks: BackgroundTasks, request: Request):
    if not re.fullmatch(re.escape(request.app.state.settings.n8n) + r"[\\w-]+(\\?[\\w=&-]+)?", wanted.callback_url, flags=re.ASCII):      # no other host, and no ".."
        raise HTTPException(422, "callback_url must be the resume address of our n8n")
    job = store.start_job(db, f"report {wanted.month}")
    tasks.add_task(make_report, request.app.state, job, wanted.month, wanted.callback_url)
    return {"job": job, "state": "working"}


@tools.get("/jobs/{job}")
def job_state(job: str, db: Db):
    found = store.read_job(db, job)
    if found is None:
        raise HTTPException(404, "no such job")
    return found


def make_report(state, job, month, url):
    """Runs after the answer. n8n hears about a failure too."""
    with closing(store.connect(state.settings.database)) as db:
        try:
            body = {"job": job, "state": "done", "report": store.report(db, month)}
        except Exception:
            log.exception("job %s failed", job)
            body = {"job": job, "state": "failed"}
        told = call_back(url, body, state.post, state.sleep)
        store.end_job(db, job, body["state"] if told else "nobody was told")
    if not told:
        log.error("job %s: n8n did not take the call", job)          # not the address: its signature is a secret


def post_json(url, body):
    try:
        return requests.post(url, json=body, timeout=10, allow_redirects=False).status_code
    except requests.RequestException:
        return 503


def call_back(url, body, post, sleep):
    for wait in (0.5, 1, 2, 4, None):
        code = post(url, body)
        if 200 <= code < 300:
            return True
        if code not in (409, 429) and code < 500:                    # 409: n8n has not reached its Wait yet
            return False
        if wait is not None:
            sleep(wait)
    return False


# ---------- the shop calls this one, and signs ----------
@public.post("/hooks/shop", status_code=201)
async def shop_order(request: Request, response: Response):
    raw, stamp = await request.body(), request.headers.get("x-timestamp", "")
    if not (stamp.isascii() and stamp.isdigit() and len(stamp) < 12) or abs(time.time() - int(stamp)) > 300:
        raise HTTPException(401, "the time is missing or too old")
    settings = request.app.state.settings
    right = hmac.new(settings.shop_secret.get_secret_value().encode(), stamp.encode() + b"." + raw, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(right.encode(), request.headers.get("x-signature", "").encode()):
        raise HTTPException(401, "the signature is wrong")
    try:
        order = OrderIn.model_validate_json(raw)
    except ValidationError as error:
        raise HTTPException(422, [{"loc": mistake["loc"], "msg": mistake["msg"]} for mistake in error.errors()]) from None

    def save():
        with closing(store.connect(settings.database)) as db:
            return store.create_order(db, order.model_dump(), store.today())
    _, new = await run_in_threadpool(save)                           # SQLite waits with no await
    response.status_code = 201 if new else 200
    return {"received": order.reference}


@public.get("/health")
def health(db: Db):
    try:
        db.execute("SELECT COUNT(*) FROM jobs").fetchone()
    except store.sqlite3.Error:
        raise HTTPException(503, "the database does not answer") from None
    return {"status": "ok"}


# ---------- the app ----------
def not_allowed(request, error):
    return JSONResponse({"detail": str(error)}, status_code=409)


def surprise(request, error):
    number = secrets.token_hex(4)
    log.error("error %s in %s", number, request.url.path, exc_info=error)
    return JSONResponse({"detail": "internal error", "id": number}, status_code=500)


def make_app(settings, post=post_json, sleep=time.sleep):
    @asynccontextmanager
    async def lifespan(app):
        lost = store.prepare(settings.database)
        if lost:
            log.warning("%s jobs were cut off by the last stop", lost)
        yield

    app = FastAPI(title="Tools for n8n", version="1.0", lifespan=lifespan, max_body_size=1_000_000,
                  exception_handlers={store.NotAllowed: not_allowed, Exception: surprise})
    app.state.settings, app.state.post, app.state.sleep = settings, post, sleep
    app.include_router(public)
    app.include_router(tools)
    return app

# ----- main.py -----
"""fastapi dev main.py"""
from api import make_app
from settings import load

app = make_app(load())

# ----- seed.py -----
"""Three products to begin with. Running it again sets their prices and pieces back."""
from contextlib import closing

import store
from settings import load

PRODUCTS = [("PEN", "Blue pen", 550, 100), ("PAD", "Note pad", 1200, 40), ("BAG", "School bag", 13000, 2)]

path = load().database
store.prepare(path)
with closing(store.connect(path)) as db, db:
    db.executemany("INSERT INTO products VALUES (?, ?, ?, ?) ON CONFLICT (sku) DO UPDATE SET price = excluded.price, pieces = excluded.pieces", PRODUCTS)
    print(db.execute("SELECT COUNT(*) FROM products").fetchone()[0], "products are ready")

# ----- test_api.py -----
"""python test_api.py — each test has a database of its own, and nothing leaves this computer."""
import hashlib
import hmac
import json
import logging
import sqlite3
import tempfile
import time
from contextlib import contextmanager
from pathlib import Path

from fastapi.testclient import TestClient

import store
from api import make_app
from settings import Settings, load

KEY, SECRET, N8N = "k" * 40, "s" * 40, "http://localhost:5678/webhook-waiting/"
ORDER = {"reference": "shop-1007", "customer": "Sara", "phone": "055 123-4567", "lines": [{"sku": "PEN", "quantity": 2}, {"sku": "BAG", "quantity": 1}]}


@contextmanager
def server(codes=()):
    """A client with the key, the calls that n8n would get, and the path of the database."""
    path, calls, codes = str(Path(tempfile.mkdtemp()) / "test.db"), [], list(codes)

    def post(url, body):
        calls.append((url, body))
        return codes.pop(0) if codes else 200
    app = make_app(Settings(api_key=KEY, shop_secret=SECRET, database=path), post=post, sleep=lambda seconds: calls.append(seconds))
    with TestClient(app, headers={"X-API-Key": KEY}, raise_server_exceptions=False) as client:
        db = store.connect(path)
        with db:
            db.executemany("INSERT INTO products VALUES (?, ?, ?, ?)", [("PEN", "Blue pen", 550, 10), ("BAG", "School bag", 13000, 1)])
        db.close()
        yield client, calls, path


def ask(path, sql):
    db = sqlite3.connect(path)
    rows = db.execute(sql).fetchall()
    db.close()
    return rows


def signed(body, secret=SECRET, stamp=None):
    raw, stamp = json.dumps(body, ensure_ascii=False).encode(), str(stamp or int(time.time()))
    return {"content": raw, "headers": {"X-Timestamp": stamp, "X-Signature": hmac.new(secret.encode(), stamp.encode() + b"." + raw, hashlib.sha256).hexdigest()}}


def test_every_tool_needs_the_key():
    with server() as (client, _, _):
        paths = client.get("/openapi.json").json()["paths"]
        open_ones = []
        for path, methods in paths.items():
            for method in methods:
                if client.request(method, path.replace("{", "").replace("}", ""), headers={"X-API-Key": "wrong"}).status_code != 401:
                    open_ones.append(path)
        assert open_ones == ["/health"], open_ones


def test_weak_settings_stop_the_program():
    for wrong in ({}, {"TOOLS_API_KEY": "", "TOOLS_SHOP_SECRET": SECRET}, {"TOOLS_API_KEY": KEY, "TOOLS_SHOP_SECRET": SECRET, "TOOLS_N8N": "http://localhost:5678"}):
        try:
            load(wrong)
        except SystemExit as stop:
            assert "TOOLS_" in str(stop) and KEY not in str(stop)
        else:
            raise AssertionError(wrong)


def test_a_bad_contact_does_not_stop_the_others():
    with server() as (client, _, _):
        answer = client.post("/contacts/clean", json={"items": [{"name": " Sara  Ali", "phone": "0551234567"}, {"name": "Omar", "phone": "12"}, {}]})
        assert answer.status_code == 200 and answer.json()["good"] == 1
        assert [(r["row"], r["ok"]) for r in answer.json()["results"]] == [(0, True), (1, False), (2, False)]
        assert client.post("/contacts/clean", json={"items": [{}] * 501}).status_code == 422


def test_an_order_is_saved_with_vat():
    with server() as (client, _, path):
        answer = client.post("/orders", json=ORDER)
        assert answer.status_code == 201 and answer.json()["phone"] == "+966551234567"
        assert (answer.json()["net"], answer.json()["vat"], answer.json()["total"]) == (14100, 2115, 16215)
        assert "fingerprint" not in client.get("/orders/shop-1007").json() and client.get("/orders/none").status_code == 404
        assert ask(path, "SELECT sku, pieces FROM products ORDER BY sku") == [("BAG", 0), ("PEN", 8)]


def test_the_same_order_twice_is_one_order():
    with server() as (client, _, path):
        first, second = client.post("/orders", json=ORDER), client.post("/orders", json=ORDER)
        assert (first.status_code, second.status_code) == (201, 200) and first.json() == second.json()
        assert client.post("/orders", json=ORDER | {"customer": "Omar"}).status_code == 409
        assert ask(path, "SELECT COUNT(*), (SELECT pieces FROM products WHERE sku = 'PEN') FROM orders") == [(1, 8)]


def test_all_of_an_order_or_nothing():
    with server() as (client, _, path):
        answer = client.post("/orders", json=ORDER | {"lines": [{"sku": "PEN", "quantity": 3}, {"sku": "BAG", "quantity": 2}, {"sku": "CAR", "quantity": 1}]})
        assert answer.status_code == 409 and answer.json()["detail"].endswith("BAG, CAR")
        assert ask(path, "SELECT (SELECT COUNT(*) FROM orders), (SELECT COUNT(*) FROM lines), (SELECT pieces FROM products WHERE sku = 'PEN')") == [(0, 0, 10)]
        assert client.post("/orders", json=ORDER).status_code == 201, "the reference is free again"


def test_the_wrong_shape_is_refused():
    with server() as (client, _, path):
        for change in ({"phone": "12"}, {"lines": []}, {"lines": [{"sku": "PEN", "quantity": 0}]}, {"reference": "a b"}, {"totl": 5}, {"customer": "  "}):
            assert client.post("/orders", json=ORDER | change).status_code == 422, change
        assert client.post("/orders", content=b"[" + b"1," * 600_000 + b"1]").status_code == 413
        assert ask(path, "SELECT COUNT(*) FROM orders") == [(0,)]


def test_a_report_comes_back_to_the_wait_node():
    with server(codes=[409, 200]) as (client, calls, _):
        client.post("/orders", json=ORDER)
        answer = client.post("/reports", json={"month": store.today()[:7], "callback_url": N8N + "17?signature=demo"})
        assert answer.status_code == 202 and answer.json()["state"] == "working"
        assert calls[1] == 0.5 and calls[0] == calls[2] and calls[0][0] == N8N + "17?signature=demo"
        body = calls[2][1]
        assert body["state"] == "done" and body["report"]["net"] == 14100 and body["report"]["top"][0] == {"name": "Blue pen", "pieces": 2}
        assert client.get("/jobs/" + answer.json()["job"]).json()["state"] == "done"


def test_a_report_goes_to_no_other_address():
    with server() as (client, calls, _):
        for url in ("http://bad.example/webhook-waiting/1", "http://localhost:5678@bad.example/webhook-waiting/1", N8N + "../rest/users", "http://localhost:5678/webhook/other", "http://169.254.169.254/"):
            assert client.post("/reports", json={"month": "2027-01", "callback_url": url}).status_code == 422, url
        assert calls == []


def test_a_failed_job_is_told_too():
    with server() as (client, calls, path):
        ask(path, "DROP TABLE lines")
        job = client.post("/reports", json={"month": "2027-01", "callback_url": N8N + "1"}).json()["job"]
        assert calls == [(N8N + "1", {"job": job, "state": "failed"})] and client.get(f"/jobs/{job}").json()["state"] == "failed"


def test_a_job_that_was_cut_off_is_known():
    with server() as (client, _, path):
        db = store.connect(path)
        job = store.start_job(db, "report 2027-01")
        db.close()
        assert store.prepare(path) == 1 and client.get(f"/jobs/{job}").json()["state"] == "lost"


def test_only_the_shop_can_sign():
    with server() as (client, _, path):
        order = ORDER | {"customer": "سارة"}
        for wrong in (signed(order, secret="other"), signed(order, stamp=int(time.time()) - 301), {"content": signed(order)["content"]},
                      signed(order) | {"content": signed(order | {"customer": "Omar"})["content"]}):
            assert client.post("/hooks/shop", **wrong).status_code == 401
        assert ask(path, "SELECT COUNT(*) FROM orders") == [(0,)]
        assert [client.post("/hooks/shop", **signed(order)).status_code for _ in range(2)] == [201, 200]
        assert client.post("/hooks/shop", **signed({"reference": "x"})).status_code == 422
        assert ask(path, "SELECT customer FROM orders") == [("سارة",)]


def test_a_surprise_shows_nothing():
    with server() as (client, _, path):
        ask(path, "DROP TABLE lines")
        answer = client.post("/orders", json=ORDER)
        assert answer.status_code == 500 and set(answer.json()) == {"detail", "id"} and "lines" not in answer.text
        assert ask(path, "SELECT COUNT(*) FROM orders") == [(0,)]


def test_health_asks_the_database():
    with server() as (client, _, path):
        assert client.get("/health", headers={"X-API-Key": ""}).status_code == 200
        ask(path, "DROP TABLE jobs")
        assert client.get("/health").status_code == 503


if __name__ == "__main__":
    logging.disable(logging.CRITICAL)
    tests = [test for name, test in list(globals().items()) if name.startswith("test_")]
    for test in tests:
        test()
        print("ok ", test.__name__[5:].replace("_", " "))
    print(len(tests), "tests passed")`,
  pitfalls: [
    B('السعر يأتي من n8n لأنه «يعرفه». فمن يعدل العقدة يبيع الحقيبة بريال. السعر من جدولك أنت.', 'The price comes from n8n, “as it knows it”. Whoever edits the node sells the bag for one riyal. The price comes from your own table.'),
    B('`127.0.0.1` في عقدة HTTP وn8n في Docker: `ECONNREFUSED`. العنوان عندها `host.docker.internal`، وضع في `.env` السطر `TOOLS_N8N` بالعنوان الذي يظهر في `resumeUrl`.', '`127.0.0.1` in an HTTP node with n8n in Docker: `ECONNREFUSED`. The address is `host.docker.internal` then, and `.env` needs a line `TOOLS_N8N` with the address that shows in the `resumeUrl`.'),
    B('الـ `reference` من `$execution.id` أو الوقت. فكل تشغيل رقم جديد، والتكرار يمر. خذه من رقم الطلب في المتجر.', 'A `reference` made from `$execution.id` or the time. Each run has a new number, and the repeat gets through. Take it from the order number of the shop.'),
    B('خطأ 409 `running already` في نافذة n8n مع التقارير السريعة. ليس عطلاً: ناداه برنامجك قبل أن يصل إلى Wait، ثم أعاد فنجح.', 'A 409, `running already`, in the n8n window with fast reports. Nothing is broken: your program called before it got to the Wait, tried again, and it worked.')
  ],
  test: [
    Q(B('ما الذي يعطيك إياه الـ API ولا يعطيك إياه Code node في n8n؟', 'What does an API give you that a Code node in n8n does not?'), [B('كود له اختبارات تستعمله عدة workflows', 'Code with tests, for many workflows'), B('إمكان كتابة شرط وحلقة', 'The chance to write a condition and a loop'), B('قراءة كل عناصر العقدة السابقة معاً', 'Reading the items of the node before'), B('العمل دون أي خادم يعمل', 'Working with no server running')], B('والمكتبات أيضاً. والثمن أن عندك خادماً يجب أن يبقى عاملاً.', 'And libraries too. The price is that you have a server which must keep running.')),
    Q(B('`GET /orders/{number}` والدالة فيها `number: int`، والطلب `/orders/abc`. ماذا يعود؟', '`GET /orders/{number}`, with `number: int` in the function, and the request is `/orders/abc`. What comes back?'), ['422', '404', '500', '400'], B('النوع يُفحص قبل دالتك، والجواب يقول أين الخطأ.', 'The type is checked before your function, and the answer says where the mistake is.')),
    Q(B('كتبت `/orders/{number}` ثم تحتها `/orders/latest`. ماذا يحدث لـ `/orders/latest`؟', 'You wrote `/orders/{number}`, and below it `/orders/latest`. What happens to `/orders/latest`?'), [B('تأخذها الأولى، فتعود 422', 'The first one takes it, so it is a 422'), B('تأخذها الثانية، فهي أدق', 'The second one takes it, as it is more exact'), B('تعمل الاثنتان بالترتيب', 'Both run, one after the other'), B('لا يبدأ الخادم بسبب التكرار', 'The server does not start, because of the repeat')], B('أول عنوان يطابق يفوز. فاكتب الثابت قبل المتغير.', 'The first address that fits wins. So write the fixed one before the one with a parameter.')),
    Q(B('متغير في الدالة ليس في العنوان ونوعه `int = 20`. من أين تأخذه FastAPI؟', 'A parameter of the function is not in the address, and its type is `int = 20`. Where does FastAPI take it from?'), [B('من الاستعلام: `?limit=50`', 'From the query: `?limit=50`'), B('من جسم الطلب بصيغة JSON', 'From the body of the request, as JSON'), B('من ترويسة بالاسم نفسه', 'From a header with the same name'), B('من ملف الإعدادات `.env`', 'From the settings file `.env`')], B('البسيط من الاستعلام، والنموذج من الجسم، والترويسة تحتاج إلى `Header`.', 'What is simple comes from the query, a model from the body, and a header needs `Header`.')),
    Q(B('أي أمر تشغل به الخادم وأنت تكتب؟', 'Which command runs the server while you write?'), ['`fastapi dev main.py`', '`fastapi run main.py`', '`python main.py --dev`', '`pip run main.py`'], B('`dev` تعيد التشغيل مع كل حفظ، وتسمع على جهازك فقط. و`run` للخادم.', '`dev` starts again at each save, and listens on your computer only. `run` is for the server.')),
    Q(B('حقل `customer: str` والطلب بدونه. وحقل `note: str = ""` والطلب بدونه. ماذا يحدث؟', 'There is a field `customer: str` and a field `note: str = ""`, and the request has neither. What happens?'), [B('خطأ واحد: `customer`', 'One mistake: `customer`'), B('خطآن: `customer` و`note`', 'Two mistakes: `customer` and `note`'), B('لا خطأ، والاثنان فارغان', 'No mistake, and both are empty'), B('خطأ واحد: `note`', 'One mistake: `note`')], B('ما له قيمة افتراضية اختياري، وما ليس له لازم.', 'What has a default is optional, and what has none is needed.')),
    Q(B('أرسل أحدهم `quantitty` بدل `quantity` الاختيارية، ولم ينتبه أحد. ما الذي كان سيكشفه؟', 'Someone sent `quantitty` in place of the optional `quantity`, and nobody noticed. What would have caught it?'), ['`extra="forbid"`', '`strict=True`', '`response_model`', '`exclude_unset=True`'], B('الأصل أن الحقول الزائدة تُهمل بصمت، فلا يعلم أحد بالخطأ.', 'By default extra fields are left out in silence.')),
    Q(B('`Field(gt=0, decimal_places=2)` على `Decimal`، والقيمة `"1.999"`. ماذا يحدث؟', '`Field(gt=0, decimal_places=2)` on a `Decimal`, with the value `"1.999"`. What happens?'), [B('تُرفض', 'It is refused'), B('تصير `2.00`', 'It becomes `2.00`'), B('تصير `1.99`', 'It becomes `1.99`'), B('تصير `float`', 'It becomes a `float`')], B('الحد يفحص القيمة ولا يقربها. والتقريب قرارك أنت.', 'The limit checks, and does not round. Rounding is your own decision.'), 'from decimal import Decimal\nfrom pydantic import BaseModel, Field\nclass A(BaseModel):\n    x: Decimal = Field(gt=0, decimal_places=2)\ntry:\n    print(A(x="1.999"))\nexcept ValueError:\n    print("It is refused")'),
    Q(B('`@field_validator` ينقصه `return value`. ما النتيجة؟', 'A `@field_validator` has no `return value`. What is the result?'), [B('الحقل `None` دائماً، بلا خطأ', 'The field is always `None`, with no error'), B('خطأ عند تشغيل الخادم', 'An error when the server starts'), B('القيمة الأصلية بلا تنظيف', 'The first value comes back, not cleaned'), B('422 لكل طلب', 'A 422 for each request')], B('ما يعيده الفاحص هو القيمة الجديدة، ودالة بلا `return` تعيد `None`.', 'What the validator returns is the new value, and a function with no `return` returns `None`.')),
    Q(B('القاعدة: `end` بعد `start`. أين تكتبها؟', 'The rule: the `end` is after the `start`. Where do you write it?'), ['`@model_validator(mode="after")`', '`Field(gt="start")`', '`@field_validator("start")`', '`Literal["start", "end"]`'], B('القاعدة تجمع حقلين، فتحتاج إلى النموذج كله بعد فحص حقوله.', 'The rule is about two fields, so it needs the whole model, after its fields were checked.')),
    Q(B('لماذا نموذج للخروج غير نموذج الدخول؟', 'Why is there a model for the way out that differs from the one for the way in?'), [B('كي لا يخرج عمود لم تقصده، مثل `cost`', 'So that no column goes out that you did not mean to send, like `cost`'), B('لأن FastAPI تمنع استعمال نموذج مرتين', 'Because FastAPI does not let you use a model twice'), B('كي يكون الجواب أسرع من الطلب دائماً', 'So that the answer always comes back faster than the request did'), B('لأن `GET` لا تقبل النماذج أصلاً', 'Because a `GET` takes no models at all')], B('النموذج عند الخروج مصفاة: يحذف كل ما ليس فيه.', 'The model on the way out drops everything that is not in it.')),
    Q(B('`PATCH` جاءها `{"phone": null}`. ماذا تعطي `model_dump(exclude_unset=True)`؟', 'A `PATCH` gets `{"phone": null}`. What does `model_dump(exclude_unset=True)` give?'), ["`{'phone': None}`", '`{}`', "`{'phone': ''}`", "`{'name': None, 'phone': None}`"], B('أُرسل الحقل، فهو في الناتج وإن كانت قيمته `None`: يريد مسحه.', 'The field was sent, so it is in the result even as a `None`: they want to clear it.'), 'from pydantic import BaseModel\nclass P(BaseModel):\n    name: str | None = None\n    phone: str | None = None\nprint(P.model_validate_json(\'{"phone": null}\').model_dump(exclude_unset=True))'),
    Q(B('طلب إلغاء لطلب شُحن بالفعل. أي رمز؟', 'A request to cancel an order that was already shipped. Which code?'), ['409', '404', '422', '500'], B('الشكل صحيح والطلب موجود، لكن حاله لا تسمح.', 'The shape is right and the order is there, but its state does not allow it.')),
    Q(B('`return {"error": "not found"}` من endpoint. ماذا يرى n8n؟', 'An endpoint does `return {"error": "not found"}`. What does n8n see?'), [B('200، فيمضي كأنه نجح', 'A 200, so it goes on as if it worked'), B('404، فيوقف العقدة', 'A 404, so it stops the node'), B('500، فيعيد المحاولة', 'A 500, so it tries again after a while'), B('لا شيء، فينتظر', 'Nothing, so it waits')], B('الرمز هو ما ينظر إليه، لا كلمة في الجسم. فاستعمل `raise HTTPException(404, ...)`.', 'It looks at the code, and not at a word in the body. So use `raise HTTPException(404, ...)`.')),
    Q(B('دالة `cancel()` القديمة ترفع `NotAllowed`، ولا تريد أن تعرف الويب. كيف تصير 409؟', 'Your old function `cancel()` raises `NotAllowed`, and should know nothing of the web. How does it become a 409?'), ['`@app.exception_handler(NotAllowed)`', '`@app.get(NotAllowed, status_code=409)`', '`Depends(NotAllowed)`', '`response_model=NotAllowed`'], B('معالج واحد لكل التطبيق، والدالة تبقى صالحة للسكربت.', 'One handler for the whole app, and the function still works in a script.')),
    Q(B('أين يرسل المنادي المفتاح؟', 'Where does the caller send the key?'), [B('في ترويسة مثل `X-API-Key`', 'In a header, like `X-API-Key`'), B('في العنوان: `?key=...`', 'In the address: `?key=...`'), B('في اسم الـ workflow', 'In the name of the workflow'), B('في رسالة الخطأ', 'In the error message')], B('العناوين تُكتب في سجلات كل خادم في الطريق، والترويسات لا تُكتب عادة.', 'Addresses are written into the logs of each server on the way, and headers normally are not.')),
    Q(B('ماذا يفعل برنامجك حين يكون `TOOLS_API_KEY` فارغاً؟', 'What does your program do when `TOOLS_API_KEY` is empty?'), [B('يرفض أن يبدأ، ويسمي المتغير', 'It refuses to start, and names the variable'), B('يبدأ، ويقبل كل الطلبات', 'It starts, and takes all requests'), B('يبدأ بمفتاح `demo` مؤقتاً', 'It starts with the key `demo` for now'), B('يبدأ، ويطبع المفتاح في السجل', 'It starts, and prints the key in the log')], B('خطأ ظاهر عند البداية خير من باب مفتوح لا يلاحظه أحد.', 'An error that you see at the start is better than an open door that nobody notices.')),
    Q(B('لماذا تُحفظ بصمة المفتاح `sha256` في الجدول ولا يُحفظ المفتاح نفسه؟', 'Why does the table hold the `sha256` of a key, and not the key itself?'), [B('من يقرأ الجدول لا يستطيع أن يدخل به', 'Whoever reads the table cannot get in with it'), B('البصمة أقصر، فالجدول أصغر حجماً', 'The hash is shorter, so the table is smaller'), B('المقارنة لا تعمل على النصوص الطويلة', 'A comparison does not work on long texts'), B('كي يسترجع المستخدم مفتاحه إن نسيه', 'So that a user who forgot the key gets it back')], B('البصمة لا تعود إلى أصلها. ومن نسي مفتاحه يأخذ جديداً.', 'A hash does not go back to what it was made from. Whoever forgot the key gets a new one.')),
    Q(B('`dependencies=[Depends(check())]`. ما الخطأ؟', '`dependencies=[Depends(check())]`. What is wrong?'), [B('الأقواس: تُنادى مرة عند البداية', 'The brackets: it is called once, at the start'), B('القائمة: لا تقبل إلا دالة بلا قائمة', 'The list: only a function with no list is taken'), B('الاسم: يجب أن يبدأ بـ `require_`', 'The name: it must start with `require_`'), B('المكان: لا تعمل إلا في `FastAPI()`', 'The place: it works only in `FastAPI()`')], B('تمرر الدالة نفسها، وFastAPI تناديها مع كل طلب.', 'You pass the function itself, and FastAPI calls it with each request.')),
    Q(B('صفحة ويب في المتصفح تقول `blocked by CORS policy`، و`curl` يعمل. لماذا؟', 'A web page in the browser says `blocked by CORS policy`, and `curl` works. Why?'), [B('المتصفح وحده يطبق CORS', 'Only the browser applies CORS'), B('`curl` يرسل مفتاحاً آخر', '`curl` sends another key'), B('الخادم يرفض المتصفحات', 'The server refuses browsers'), B('الصفحة على HTTPS والخادم متوقف', 'The page is on HTTPS, and the server is down')], B('الجواب وصل، والمتصفح منع الصفحة من قراءته لأن الخادم لم يسمح لموقعها.', 'The answer came, and the browser kept the page from reading it, as the server had not allowed its site.')),
    Q(B('خطأ مفاجئ في دالتك. ما الذي لا يجوز أن يخرج إلى المنادي؟', 'There is a surprise error in your function. What must not go out to the caller?'), [B('نص الخطأ وفيه اسم الجدول', 'The text of the error, with the name of a table'), B('الرمز 500', 'The code 500'), B('رقم الخطأ في السجل', 'The number that the error has in your log'), B('جملة `internal error`', 'The line `internal error`')], B('كل اسم من الداخل يساعد من يبحث عن ثغرة، ولا يساعد زميلك.', 'Each name from the inside helps someone who looks for a hole, and does not help your colleague.')),
    Q(B('جواب 422 الأصلي في FastAPI فيه حقل قد يعيد كلمة سر إلى السجل. ما هو؟', 'The first 422 answer of FastAPI has a field that may bring a password back into a log. Which one?'), ['`input`', '`loc`', '`msg`', '`type`'], B('`input` هو ما أرسله المنادي كما هو، ومنه كلمة السر.', 'The `input` is what the caller sent, as it was.'), 'from pydantic import BaseModel, Field\nclass A(BaseModel):\n    p: str = Field(min_length=9)\ntry:\n    A(p="short")\nexcept ValueError as e:\n    print(next(k for k, v in e.errors()[0].items() if v == "short"))'),
    Q(B('ماذا تكتب في جسم HTTP Request ليذهب كل العناصر في طلب واحد؟', 'What do you write in the body of an HTTP Request so that all items go in one request?'), ['`{{ JSON.stringify({ items: $input.all().map(i => i.json) }) }}`', '`{{ JSON.stringify({ items: $json.items.map(i => i.json) }) }}`', '`{{ JSON.stringify({ items: $input.first().json }) }}`', '`{{ $input.all().map(i => JSON.stringify(i.json)) }}`'], B('ومعها Execute Once في إعدادات العقدة، وإلا أُرسلت الدفعة كلها مع كل عنصر.', 'Together with Execute Once in the settings of the node, or the whole batch goes out with each item.')),
    Q(B('لماذا في كل نتيجة `row`؟', 'Why does each result have a `row`?'), [B('ليُعرف أي عنصر أصلي هي له', 'To know which of the first items it belongs to'), B('لأن JSON لا يحفظ ترتيب القوائم', 'Because JSON does not keep the order of lists'), B('ليعد n8n الطلبات الناجحة', 'So that n8n counts the requests that worked'), B('لأن Split Out تطلبها بالاسم', 'Because Split Out asks for it by name')], B('بعد IF يبقى بعض العناصر فقط، والرقم يصلها ببياناتها الأولى.', 'After the IF only some items are left, and the number links each to its first data.')),
    Q(B('n8n في Docker Desktop وخادمك على الجهاز نفسه. ما العنوان؟', 'n8n is in Docker Desktop, and your server is on the same computer. What is the address?'), ['`http://host.docker.internal:8000`', '`http://127.0.0.1:8000`', '`http://docker.localhost.internal:80`', '`http://n8n:8000`'], B('`127.0.0.1` داخل الحاوية هو الحاوية نفسها، لا جهازك.', '`127.0.0.1` inside the container is the container itself, and not your computer.')),
    Q(B('متى ترد بـ 202؟', 'When do you answer with a 202?'), [B('قبلت العمل، ولم ينته بعد', 'You took the work, and it is not done yet'), B('أنشأت شيئاً جديداً', 'You made something new'), B('الطلب مكرر ولا جديد', 'The request is a repeat, with nothing new'), B('حذفت الشيء ولا جسم للجواب', 'You deleted the thing, and the answer has no body')], B('ومعها رقم العمل، ثم نداء حين ينتهي. و201 للجديد، و204 لما لا جسم له.', 'It comes with the number of the job, and a call when it is done. A 201 is for something new, and a 204 for no body.')),
    Q(B('عمل في `BackgroundTasks` وأُعيد تشغيل الخادم في منتصفه. ماذا يحدث؟', 'A job is in `BackgroundTasks`, and the server is restarted in the middle of it. What happens?'), [B('يضيع، ولا يخبر أحداً', 'It is lost, and tells nobody'), B('يكمل من حيث وقف', 'It goes on from where it stopped'), B('يبدأ من جديد وحده', 'It starts again by itself'), B('ينقله n8n إلى خادم آخر', 'n8n moves it to another server')], B('هو في ذاكرة الخادم. لذلك جدول الأعمال، والحد في عقدة Wait.', 'It is in the memory of the server. That is why there is a table of jobs, and a limit in the Wait node.')),
    Q(B('فشل صنع التقرير. ماذا تفعل الدالة؟', 'Making the report failed. What does the function do?'), [B('تنادي n8n بحال `failed`', 'It calls n8n, with the state `failed`'), B('تنتهي بصمت، ففي السجل ما يكفي', 'It ends in silence, as the log is enough'), B('ترد على الطلب الأول بـ 500', 'It answers the first request with a 500'), B('ترسل تقرير الشهر الماضي', 'It sends the report of last month')], B('الجواب 202 خرج من زمان، والـ workflow ينتظر. فلا يعرف بالفشل إلا منك.', 'The 202 went out long ago, and the workflow is waiting. It can only learn of the failure from you.')),
    Q(B('لماذا الوقت داخل ما يُوقع؟', 'Why is the time inside of what is signed?'), [B('كي لا يُرسل طلب قديم صحيح التوقيع ثانية', 'So that an old request with a right signature is not sent again'), B('كي يعرف المتجر سرعة خادمك في الرد', 'So that the shop knows how fast your server answers'), B('لأن SHA256 تحتاج إلى رقم في أولها', 'Because SHA256 needs a number at its start'), B('كي يُرتب الطلب في جدول الطلبات', 'So that the order is sorted in the table of orders')], B('ترفض ما عمره فوق خمس دقائق، ولا يستطيع أحد تغيير الوقت دون أن تفسد البصمة.', 'You refuse what is older than five minutes, and nobody can change the time without breaking the fingerprint.')),
    Q(B('طلب واحد كرره n8n ثلاث مرات. كيف تضمن صفاً واحداً حتى لو جاءت معاً؟', 'n8n sent one order three times. How do you make sure of one row, even if they come together?'), [B('عمود `UNIQUE` و`ON CONFLICT DO NOTHING`', 'A `UNIQUE` column, and `ON CONFLICT DO NOTHING`'), B('`SELECT` ثم `INSERT` إن لم يوجد', 'A `SELECT`, and an `INSERT` if it is not there'), B('إيقاف Retry On Fail في n8n', 'Switching off Retry On Fail in n8n'), B('انتظار ثانية قبل كل `INSERT`', 'Waiting a second before each `INSERT`')], B('قاعدة البيانات وحدها ترى الجميع. وبين `SELECT` و`INSERT` وقت يكفي لغيرك.', 'Only the database sees everyone. Between a `SELECT` and an `INSERT` there is time enough for someone else.')),
    Q(B('شركة الشحن ردت بـ 401 لأن مفتاحك عندها انتهى. بماذا ترد أنت على n8n؟', 'The shipping company answered with a 401, as your key with them ran out. What do you answer to n8n?'), [B('502، والسبب في سجلك', 'A 502, with the reason in your log'), B('401 كما جاء من الشركة', 'A 401, as it came from the company'), B('200 مع `{"state": null}`', 'A 200, with `{"state": null}`'), B('404 لأن الشحنة لم تُعرف', 'A 404, as the parcel is not known')], B('لو مررت 401 لبحث صاحب n8n عن الخطأ في مفتاحه هو.', 'If you passed the 401 on, the owner of the n8n would look for the mistake in their own key.')),
    Q(B('عشرة طلبات معاً إلى endpoint من نوع `async def` فيها `time.sleep(0.3)`. كم تأخذ تقريباً؟', 'Ten requests at once go to an `async def` endpoint with a `time.sleep(0.3)`. How long do they take, more or less?'), [B('3 ثوان', '3 seconds'), B('0.3 ثانية', '0.3 seconds'), B('30 ثانية', '30 seconds'), B('0.03 ثانية', '0.03 seconds')], B('تنتظر واحداً بعد الآخر، فلا `await` يعطي الدور لغيرها. ومع `def` تأخذ نحو 0.3.', 'They wait one after the other, as no `await` gives the turn to the rest. With `def` it is about 0.3.')),
    Q(B('`raise HTTPException(409)` داخل `with db:` بعد تعديلين. ماذا يبقى في القاعدة؟', 'There is a `raise HTTPException(409)` inside a `with db:`, after two changes. What stays in the database?'), [B('لا شيء من التعديلين', 'Neither of the changes'), B('التعديلان معاً', 'Both changes'), B('التعديل الأول فقط', 'Only the first change'), B('التعديل الأخير فقط', 'Only the last change')], B('أي خطأ يخرج من `with db:` يلغي كل ما في داخلها.', 'Any error that leaves the `with db:` undoes all that is inside it.'), 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (x)")\ntry:\n    with db:\n        db.execute("INSERT INTO t VALUES (1)")\n        db.execute("INSERT INTO t VALUES (2)")\n        raise RuntimeError\nexcept RuntimeError:\n    pass\nn = db.execute("SELECT COUNT(*) FROM t").fetchone()[0]\nprint({0: "Neither of the changes", 1: "one", 2: "Both changes"}[n])'),
    Q(B('قائمة بلا `ORDER BY` مع `LIMIT` و`OFFSET`. ما المشكلة؟', 'A list has a `LIMIT` and an `OFFSET`, and no `ORDER BY`. What is the problem?'), [B('قد يظهر صف في صفحتين ويغيب آخر', 'A row may be on two pages, and another on none'), B('`OFFSET` لا تعمل، فتعود الصفحة الأولى', 'The `OFFSET` does not work, so page one comes back'), B('يعود الجدول كله مهما كان `LIMIT`', 'The whole table comes back, whatever the `LIMIT`'), B('ترفض SQLite السؤال بخطأ في الصيغة', 'SQLite refuses the query with a syntax error')], B('بلا ترتيب لا وعد من قاعدة البيانات. واجعل `id` في آخر الترتيب.', 'With no order, the database promises nothing. And put the `id` at the end of the order.')),
    T(B('أي عنوان يفتح صفحة التوثيق التي تجرب منها كل endpoint؟ اكتبه من أول `/`.', 'Which address opens the documentation page, where you can try each endpoint? Write it, starting with the `/`.'), ['/docs', '/docs/'], B('تُبنى من أنواعك ونماذجك وحدها، و`/openapi.json` هو أصلها.', 'It is built from your types and models by itself, and `/openapi.json` is what it comes from.')),
    T(B('أي دالة من مكتبة `secrets` تصنع مفتاحاً طويلاً يصلح في ترويسة؟ اكتب اسمها.', 'Which function of the library `secrets` makes a long key that fits into a header? Write its name.'), ['token_urlsafe', 'secrets.token_urlsafe', 'token_urlsafe(32)', 'secrets.token_urlsafe(32)', 'secrets.token_urlsafe()', 'token_hex', 'secrets.token_hex', 'secrets.token_hex(32)'], B('ولا تخترع مفتاحاً بيدك، فما يخطر لك يخطر لغيرك أيضاً.', 'Do not invent a key by hand: what comes to your mind comes to that of others.')),
    T(B('اكتب السطر الذي يقرأ الجسم كما وصل، بايتاً بايتاً، في `async def hook(request: Request)`.', 'Write the line that reads the body as it came, byte for byte, in `async def hook(request: Request)`.'), ['await request.body()', 'raw = await request.body()', 'body = await request.body()'], B('ثم تحسب التوقيع على هذه البايتات قبل أن تفتح JSON.', 'Then you work out the signature on it, before you open the JSON.')),
    T(B('أي كلمة في الـ dependency تسلم الاتصال إلى دالتك ثم تعود لتغلقه؟', 'Which word in a dependency hands the connection to your function, and then comes back to close it?'), ['yield'], B('ما قبلها يعمل قبل دالتك، وما في `finally` بعد خروج الجواب.', 'What is before it runs before your function, and what is in the `finally` runs once the answer has gone out.')),
    T(B('أي رمز حالة يعني أن الجسم أكبر من الحد؟', 'Which status code means that the body is over the limit?'), ['413'], B('`FastAPI(max_body_size=...)` ترد به قبل أن تمتلئ الذاكرة.', '`FastAPI(max_body_size=...)` answers with it before the memory fills up.')),
    T(B('أي رمز يعيده `/health` حين لا تجيب قاعدة البيانات؟', 'Which code does `/health` return when the database does not answer?'), ['503'], B('الخدمة غير متاحة الآن. ومن يراقب ينظر إلى الرمز لا إلى النص.', 'The service is not available now. What watches you looks at the code, and not at the text.')),
    O(B('رتّب ما يحدث لـ `POST /orders` سليم.', 'Put in order what happens to a good `POST /orders`.'), [B('يُفحص المفتاح', 'The key is checked'), B('يُفحص الجسم بالنموذج', 'The body is checked by the model'), B('يُحجز الرقم في جدول الطلبات', 'The number is taken in the orders table'), B('ينقص المخزون بشرط', 'The stock goes down, with a condition'), B('يُحفظ كل شيء معاً', 'Everything is saved together'), B('يخرج الجواب 201', 'The 201 goes out')], B('كل فحص أرخص مما بعده، والحفظ قبل الجواب دائماً.', 'Each check is cheaper than the next one, and the saving is always before the answer.')),
    O(B('رتّب فحص طلب موقع من المتجر.', 'Put in order the check of a signed request from the shop.'), [B('تقرأ البايتات كما وصلت', 'Read the bytes as they came'), B('تفحص أن الوقت حديث', 'Check that the time is recent'), B('تحسب البصمة بالسر', 'Work out the fingerprint with the secret'), B('تقارن بـ `compare_digest`', 'Compare with `compare_digest`'), B('تفتح JSON وتفحصه', 'Open the JSON, and check it'), B('تحفظ الطلب', 'Save the order')], B('لا تفتح ما وصلك قبل أن تتأكد ممن أرسله إليك.', 'Open nothing before you know who sent it.')),
    O(B('رتّب بناء خدمة جديدة من الداخل إلى الخارج.', 'Put the building of a new service in order, from the inside out.'), [B('دوال العمل بلا ويب', 'The working functions, with no web'), B('الجداول وقيودها', 'The tables and their limits'), B('نماذج الدخول والخروج', 'The models for the way in and out'), B('العناوين والرموز', 'The addresses and the codes'), B('المفتاح والحدود', 'The key and the limits'), B('الربط مع n8n', 'The link to n8n')], B('ما في الداخل تختبره وحده، فإذا وصلت إلى n8n كان ما تحته سليماً.', 'You can test the inside by itself, so when you get to n8n, what is under it already works.'))
  ]
};
